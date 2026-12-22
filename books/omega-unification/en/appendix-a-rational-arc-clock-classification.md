# Rational Arc-Body States and Matched Clocks

The waist frame and its regular geometric controls are defined in the boundary transport appendix. [Closed controls away from the waist](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls) Two ways to measure arcs will be compared below. We first use three fixed axes to read two endpoints on a common meridian, then vary the arc length with a single reference.

## Which exact rational rotations share an ordered clock? {#ou-rational-ordered-clock-classification}

`ARGUED` Fix an odd integer $G>1$, and let $R$ be the rationals with denominators coprime to $G$. Register waist normal $i$ and express tangent spinors in the left frame there. Use acute minor normal arcs whose vertices are congruent to $i$ modulo $G$ and have both rational unit normals and rational registered body rays. The projective spinors of closed words belong to the group $H_G$ with representatives $1+t$, $t\in G^2R^3$ imaginary. Conversely, every target in $H_G$ with meridian displacement angle $O(h)$ is realized exactly inside $|s|\le h$, with bounded total length and leg count. Let $K_G$ consist of rotations with a rational unit lift congruent to $1$ modulo $G^2$. A fixed finite menu with a common bound on the $O(h)$ meridian displacement can share its ordered actual lengths and ordered overlap clock if and only if $Q_jQ_*^{-1}\in K_G$ for every entry, relative to one reference entry $Q_*$.

Translate the normal sphere by $\bar i$ for the left frame, so its base is $1$. Write the normal vertices as $n_j=1+G\Delta_j$. The edge factor $(1+\bar n_{j+1}n_j)/2$ equals $1+G(\Delta_j-\Delta_{j+1})/2$ modulo $G^2$, because unit norm gives $G(\Delta_j+\bar\Delta_j)=0$ in that quotient. The first-order terms cancel around the word, so its full lifted product is $1$ modulo $G^2$. Its scalar part is a unit in $R$. Each factor contributes squared norm $(1+n_j\cdot n_{j+1})/2$. Equal ordered overlaps therefore give equal squared norms for the lifted products. A relative product with the inverse reference is a rational unit lift in the stated congruence.

For exact realization, write $n(x)=(1+x)/(1-x)$ with $x$ imaginary. The triangle $1,n(x),n(y),1$ has the lifted factor, up to a scalar,

$$
(1+y)(1+\overline{n(y)}n(x))(1-x)=2(1+x\cdot y+x\times y).
$$

Thus $x\cdot y=0$ and $x\times y=t$ realize the target. To impose both rationality conditions, write an ambient normal as $(d,W)$ with $c=|W|$. The affine body-ray coordinate is $(c+d)W/[c(c-d)]$. A rational normal in the regular belt gives a rational body ray exactly when $c$ is rational. In the left frame this holds with $c=1$ for a horizontal parameter $x$, and with $c=(1-b^2)/(1+b^2)$ for a small pure meridian parameter $x=be$. These are the two vertex types needed below.

For a general target $1+ue+v$, $v\perp e$, multiply on the right by $1-ue$. Projectively this factors the target into $(1+w)(1+ue)$, with $w=(v-uve)/(1+u^2)$ horizontal. Both factors inherit the congruence. The meridian displacement bounds $|w|$ by $O(h)$, since the waist factor fixes $e$. Split either angle into a fixed number of sufficiently small rotations on its own axis by approximating a real fractional root within its rational congruence class and taking the exact final factor. For a small waist factor choose $x$ horizontal along a coordinate axis with $|x/G|^2$ a unit in $R$, and set $y=-x\times(ue)/|x|^2$. Then $x,y\in GR^3$ and $x\times y=ue$. For a mixed factor choose $y=be$, $b/G$ a unit in $R$, and $x=(e\times w)/b$. Then $x\times y=w$ and both parameters belong to $GR^3$. Choose $|b|$ near $|w|$ divided by a fixed short horizontal length. The latitude of the vertices is then $O(|w|)$, and bounded normalization of the chord between them keeps each minor arc in the collar when the mixed-angle coefficient is sufficiently small. These triangles have the two rational vertex types and a uniform length bound.

To match the clock exactly, take a relative unit lift $u\equiv1\pmod {G^2}$. Factor it into boundedly many small rational unit lifts in the same congruence. Remove a rational waist lift close to its normalized axial component, approximate small real fractional roots in the unit congruence class, and use exact final factors. Stereographic parameters in $G^2R^3$ give the required unit lifts. Each small factor $w$ can be written $zv$ with $v,z\equiv1\pmod {G^2}$ and both $|v_\perp/G^2|^2,|z_\perp/G^2|^2$ units in $R$. For each $p\mid G$, split $b=w_\perp/G^2\pmod p$ as $a+(b-a)$ with both squared norms nonzero. Over an anisotropic plane avoid $a=0,b$. Over a split plane choose each of its two null coordinates outside $0$ and the corresponding coordinate of $b$. Prescribe these residues for $v$ through its stereographic parameters and choose it close to $1$ over the reals. Then $z=wv^{-1}$ has the complementary residues and remains small.

The square root of such a factor $r$ has projective vector $t=\operatorname{Im}(r)/(1+\operatorname{Re}(r))$. Realize it by the rational triangles above to obtain a loop $P$. Reflect through the plane perpendicular to $b=e\times(t_\perp/G^2)$ in the waist tangent frame. The reflection has entries in $R$, fixes $i$ and the meridian, and preserves the body metric. Since it fixes $t$ and reverses tangent orientation, it conjugates the transport to its inverse. The reflected path $P^*$ retains both rationality conditions and the normal congruence. Begin $P$ with a short neutral waist retrace along $b$ and end with one along $a=t_\perp/G^2$. Then $P$ and $P^*$ have opposite initial tangents and the same final tangent perpendicular to both. After the common reference path, run $P$ first in every block. Run $P$ again in the selected blocks and $P^*$ elsewhere. Their ordered overlaps, actual leg lengths and signed meridional histories agree at common speed. The middle joins of both choices are actual right angles, and their exit tangents agree. Every unsigned junction angle agrees, including joins between blocks, while the registered transports can differ.

For example, for $G=15$ take a coordinate axis $a$, let $x=9/(25m)$ with $m$ coprime to $15$, and use the rational unit lift $(1+xa)/(1-xa)$. It gives $+1$ modulo $9$ and $-1$ modulo $25$, so both choices of global sign fail one of the two tests for $K_{15}$. The rotation belongs to $H_{15}$ and tends to identity as $m$ grows. It can be realized separately in an arbitrarily thin collar, yet it and the identity cannot share the same ordered clock under these normal congruences.

### How closely does a large measured angle constrain each loop clock? {#ou-arc-clock-near-equal-loop-costs}

`MODEL` In the [finite triangle scan](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget), allow real leg angles and independently orientable loop normals. Requiring rational cosines additionally forces $e^{-T/(2K)}\in\mathbb Q$ at a fixed total time. Write $r_i=-\log\cos a_i$, $s_i=-\log\cos b_i$ for the two legs. The loop costs $L_i=2K(r_i+s_i)$. Put $X=T/(4K)$, $x_i=L_i/(4K)$, $v_i=(r_i-s_i)/2$, and $\mu=X/N$ for $N\ge2$. Thus $\sum_i x_i=X$ and $|v_i|\le x_i$. With $\psi(x)=f(4Kx)=\arctan(\sinh x)$, suppose $S=N\psi(\mu)\le\pi$. If the measured principal angle guarantees $A\ge S-\epsilon$, then the cost and imbalance $(x,v)$ of any one loop obey
$$
 \arccos\frac{\cosh v}{\cosh x}+(N-1)\psi\!\left(\frac{X-x}{N-1}\right)\ge S-\epsilon.
$$
The first term is that loop's spherical excess. The second is the largest angle sum allowed for the other loops by concavity. Both terms are attained together when we keep the prescribed legs, give the other loops equal costs and equal legs, and align the normals. The sum is at most $S\le\pi$. The displayed region is therefore sharp for a measured lower bound, with zero-length legs understood by closure. [Leg clocks and spherical excess](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

`ARGUED` The same measurement bounds all the deviations by
$$
 \sum_i\left[\frac{(x_i-\mu)^2(x_i+2\mu)}{6\cosh^2 X}
      +\frac{v_i^2}{2\sinh x_i}\right]\le\epsilon ,
$$
where the second summand is zero when $x_i=0$. Since $-\psi''(x)=\sinh(x)/\cosh^2(x)\ge x/\cosh^2 X$ on $[0,X]$, the function $\psi(x)+x^3/(6\cosh^2 X)$ is concave. Its tangent at $\mu$ gives the first term after summation. For the leg term, write $\Phi_i$ for the loop angle. Then $(\cosh v_i-1)/\cosh x_i=\cos\Phi_i-\cos \psi(x_i)\le(\psi(x_i)-\Phi_i)\tanh x_i$. Use $\cosh v_i-1\ge v_i^2/2$ and add both losses, using $A\le\sum_i\Phi_i$.

At small total time with fixed even $N$, choose balanced, aligned loops of alternating cost $x_i=(1\pm c)\mu$ for fixed $0<c<1$. The expansion $\psi(x)=x-x^3/6+O(x^5)$ gives $S-A=Nc^2\mu^3/2+O(N\mu^5)$. Thus $A/S\to1$ can coexist with a fixed fractional error in every loop's time. In fact $N^{-1}\sum_i[(x_i-\mu)/\mu]^2\le 3\cosh^2(X)\epsilon/(N\mu^3)$. The mean squared relative cost error tends to zero if $\epsilon=o(N\mu^3)$ and $X$ stays bounded. Above the principal-angle cap, $S>\pi$, even exact $A=\pi$ allows unequal loop costs. A small unequal perturbation of equal costs keeps $\sum_i \psi(x_i)>\pi$, and varying the leg ratios with aligned normals brings the sum continuously down to $\pi$.

`CERT` For $K=1$, $N=3$, $T=12$ and $\epsilon=0.001$ radian, the sharp endpoints for each loop cost are approximately $3.79225810$ and $4.20811941$. They are obtained by setting $v=0$ in the first inequality and bisecting on each side of $x=1$. Under $T(u)=-K\log\cos u$, the two outgoing arcs cost $Kr$ and $Ks$. The reversed direct arc costs $K(r+s)$, giving a full loop cost of $2K(r+s)$. The outgoing leg readings differ by $K|r-s|=2K|v|$. If the chosen loop costs exactly $4$, its two leg durations differ by at most $2\operatorname{arcosh}[\cosh(1)\cos(\psi(1)-0.001)]$, approximately $0.09693177$.

The [orientation-loss bound](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-loop-orientation-loss) controls the remaining loss from unequal loop normals.

### Which identifications survive substitution in the rational coordinate circles? {#ou-rational-coordinate-circle-normal-core}

`ARGUED` Let $G$ be the rational unit quaternions, $K$ the subgroup generated by the three rational coordinate circles, and $gK$ the observed class. Which of the original identifications survive if equivalent states must be interchangeable in every slot? The identity class must be a normal subgroup contained in $K$. The largest such subgroup is the intersection $\bigcap_{g\in G}gKg^{-1}$, and here it equals $\{1,-1\}$. Let $x$ belong to the intersection and let $D$ be its least common coordinate denominator. Repeatedly conjugate by $r=(1+2i+2j)/3$ and by $s=(1+2i+2k)/3$. For either choice of $t$, the coordinate denominators of $t^{-n}xt^n$ divide $D3^{2n}$. Membership in $K$ makes them coprime to $3$, so they all divide $D$. There are only finitely many such grid points on the unit sphere. Two conjugates coincide, making $x$ commute with a positive power of $t$. To find the axis of that power, put $U_n=3^n(t^n+t^{-n})$. Since $t+t^{-1}=2/3$, we have $U_0=U_1=2$ and $U_{n+2}=2U_{n+1}-9U_n$. Thus $U_n\equiv2^n\pmod3$ for $n\ge1$. A real positive power would be $\pm1$ and make $U_n$ divisible by $3$. The two powers therefore have nonzero imaginary parts along $i+j$ and $i+k$, respectively. A quaternion commuting with both must be real, since commutation requires the imaginary cross product to vanish. Conversely both central signs lie in $K$. Identifying $x$ with $-x$ in $G/\{\pm1\}$ gives the coarsest refinement of the original observations compatible with substitution. [Core calculation and rational examples](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366483900)

### Which rational observation classes must merge for ternary transport? {#ou-rational-coordinate-circle-normal-closure}

`ARGUED` If the original observation classes may merge, the smallest normal subgroup containing the three rational coordinate circles is specified exactly by odd denominators and a modulo-four condition, and the quotient is $A_4$. This gives the finest composable coarsening for [D.7’s ternary-descent question](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent). The proof computes the dyadic local group, uses the Margulis–Platonov theorem proved by Segev–Seitz to return to the abstract rational group, and supplies rational representatives for all twelve classes. This is a written argument, not formalized in this book; the cited theorem supplies precisely the normal-subgroup step stated below.

#### Signed carrier and exact result {#ou-rational-circle-closure-statement}

Let

$$
D=(-1,-1)_{\mathbb Q}
 =\mathbb Q\langle i,j\rangle/(i^2=j^2=-1,\ ij=-ji),
\qquad k=ij.
$$

For $q=a+bi+cj+dk$, write

$$
\bar q=a-bi-cj-dk,
\qquad \nu(q)=q\bar q=a^2+b^2+c^2+d^2.
$$

Conjugation satisfies $\overline{qr}=\bar r\bar q$. Since $r\bar r=\nu(r)$ is scalar, this gives $\nu(qr)=q(r\bar r)\bar q=\nu(q)\nu(r)$. A norm-one element therefore has inverse $\bar q$. Set

$$
G=\mathrm{SL}_1(D)(\mathbb Q)=\{q\in D:\nu(q)=1\},
\qquad
T_e=\{a+be:a,b\in\mathbb Q,\ a^2+b^2=1\}
\quad(e=i,j,k),
$$

and let $K=\langle T_i,T_j,T_k\rangle$. Throughout, groups and cosets are signed: $q$ and $-q$ are initially different elements. Write

$$
M=\langle\!\langle K\rangle\!\rangle_G
$$

for the abstract normal closure, meaning the subgroup of finite products of conjugates of elements of $K$ and their inverses. No closure in a topology occurs in this definition.

Let $\mathbb Z_{(2)}=\{a/b:a,b\in\mathbb Z,\ b\text{ odd}\}$. Its reduction modulo four uses the inverse of the odd denominator in $\mathbb Z/4\mathbb Z$. Let

$$
Q_8=\{\pm1,\pm i,\pm j,\pm k\},
\qquad
N=\{q\in G:q\in\mathbb Z_{(2)}^4,\ q\bmod4\in Q_8\bmod4\}.
\tag{C1}
$$

The assertion is

$$
M=N,\qquad G/N\simeq V_4\rtimes C_3\simeq A_4,
\tag{C2}
$$

where the generator of $C_3$ cyclically permutes the three nonidentity elements of $V_4$. The quotient map is surjective on rational elements, not merely on a local completion.

Put

$$
u=\frac{1+i+j+k}{2},\qquad c=uN.
\tag{C3}
$$

For each sign triple $\sigma\in\{\pm1\}^3$, the native trigram is

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},
$$

and the native bilateral gate with label $(\sigma,\tau)$ is

$$
H_{\sigma,\tau}(q)=u_\sigma q u_\tau^{-1}.
\tag{C4}
$$

There are four trigrams in class $c$, four in class $c^{-1}$, and exactly sixteen of the 64 labels induce each of the four distinct maps

$$
F_{a,b}(x)=c^a x c^{-b},\qquad a,b\in\{1,-1\}.
\tag{C5}
$$

These maps generate a faithful $C_3\times C_3$ action on $G/N$, with one orbit of size three and one of size nine.

#### The normal-subgroup theorem and its hypotheses {#ou-rational-circle-closure-mp}

The published theorem used here is the following specialization of the Margulis–Platonov statement, with no finite-index assumption on the normal subgroup.

**Margulis–Platonov for $\mathrm{SL}_{1,D}$.** Let $F$ be an algebraic number field and $D_F$ a finite-dimensional central division algebra over $F$. Let $\mathbf G=\mathrm{SL}_{1,D_F}$, and let $S$ be the finite set of nonarchimedean places $v$ at which $\mathbf G$ is $F_v$-anisotropic. For the diagonal map

$$
\delta:\mathbf G(F)\longrightarrow\prod_{v\in S}\mathbf G(F_v),
$$

every noncentral abstract normal subgroup $L\triangleleft\mathbf G(F)$ is $\delta^{-1}(W)$ for an open normal subgroup $W$ of that product. For $S=\varnothing$, the target is the trivial group.

Yoav Segev and Gary M. Seitz, *Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*, *Pacific Journal of Mathematics* **202**(1) (2002), pp. 125–225, [10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125), states the full MP assertion on p. 125 and proves the $\mathrm{SL}_{1,D_F}$ case in Theorem 2 on p. 126. [Publisher text](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf). This established theorem supplies the normal-subgroup step; the specific modulo-four kernel and quotient are derived below.

Here $F=\mathbb Q$. The algebra $D$ is central of dimension four: commuting with both $i$ and $j$ forces an element to be scalar. It is a division algebra, because $\nu(q)>0$ for every nonzero rational $q$, giving the inverse $\bar q/\nu(q)$. It has degree two. Over an algebraic closure it is the matrix algebra of size two, so its norm-one algebraic group is an inner form of $\mathrm{SL}_2$, hence is absolutely almost simple and simply connected, of type $A_1$.

We check the local anisotropic set rather than assuming it from the notation of the quaternion algebra. At $2$, an isotropic nonzero four-square vector could be scaled to four 2-adic integers with at least one odd coordinate. Its zero squared sum modulo four would force all four coordinates to be odd. Their squared sum is then four modulo eight, a contradiction. Thus the norm over $\mathbb Q_2$ is anisotropic and $D\otimes\mathbb Q_2$ is a division algebra.

At an odd prime $p$, the sets of residues $\{x^2\}$ and $\{-1-y^2\}$ each have $(p+1)/2$ elements, so they intersect. In a solution of $x^2+y^2=-1\bmod p$, at least one of $x,y$ is nonzero. The corresponding derivative $2x$ or $2y$ is a unit. Fix the other variable. For the resulting polynomial $f$, if $f(x_n)\equiv0\bmod p^n$, choose the unique digit $a_n\bmod p$ with $f(x_n)/p^n+f'(x_n)a_n\equiv0\bmod p$, and put $x_{n+1}=x_n+p^na_n$. The derivative remains a unit and Taylor expansion gives $f(x_{n+1})\equiv0\bmod p^{n+1}$. The differences have $p$-adic norm at most $p^{-n}$, so the corrections converge in the complete ring $\mathbb Z_p$; polynomial continuity gives an exact root. For these lifted $x,y$, the matrices

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},
\qquad
j\longmapsto\begin{pmatrix}x&y\\y&-x\end{pmatrix}
$$

satisfy $i^2=j^2=-I$ and $ij=-ji$. They give the split quaternion algebra. Indeed $I$ is scalar, $i$ is nonzero skew-symmetric, and $j,ij$ form a basis of the symmetric traceless matrices: their coefficient determinant is $-(x^2+y^2)=1$. These four matrices are linearly independent. Hence $D\otimes\mathbb Q_p\simeq M_2(\mathbb Q_p)$, and its norm-one group is the isotropic group $\mathrm{SL}_2(\mathbb Q_p)$.

For completeness, the equivalence between quaternion division and anisotropy of its norm-one group has no odd-residue-characteristic restriction. A split algebra supplies the diagonal split torus in $\mathrm{SL}_2$. Conversely, over any of the infinite characteristic-zero fields in use here, a nontrivial split torus in a degree-two norm-one group would supply an element with two distinct reduced eigenvalues $t,t^{-1}\in F$, $t\ne\pm1$. Indeed its two weights after splitting the algebra are nonzero opposite characters; a split torus has these character values in $F$, and a point can be chosen outside the finite sets where either value is $\pm1$. The reduced characteristic identity $(q-t)(q-t^{-1})=0$ is impossible in a division algebra: it would force $q=t$ or $q=t^{-1}$, with norm $t^2$ or $t^{-2}$, each different from one. This explains the anisotropy conclusion at $2$. The real place is anisotropic by positivity of the norm, but it is excluded from the nonarchimedean set in the theorem. Consequently the relevant set is exactly

$$
S=\{2\}.
\tag{C6}
$$

The subgroup $M$ is normal by its definition and noncentral because it contains $i$, which does not commute with $j\in G$. Thus the theorem applies to $M\triangleleft G$ and gives

$$
M=G\cap W
\quad\text{for some open normal }W\triangleleft G_2,
\qquad
G_2=\{q\in D\otimes\mathbb Q_2:\nu(q)=1\}.
\tag{C7}
$$

An open subgroup of a topological group is closed: its complement is the union of its other open cosets. This closedness, together with the specific local calculation that follows, is the global step needed in (C2).

#### The local subgroup at two {#ou-rational-circle-closure-local}

In $D\otimes\mathbb Q_2$, let $\mathcal L=\mathbb Z_2[1,i,j,k]$, and set

$$
H_2=G_2\cap\mathcal L,
\qquad
J_2=\{q\in H_2:q\bmod4\in Q_8\bmod4\}.
\tag{C8}
$$

The ring $\mathcal L$ is closed under multiplication and conjugation. Thus $H_2$ is a subgroup. It is closed, and so is $J_2$, because congruences modulo four are closed conditions. The subscript denotes a local subgroup, not reduction modulo two.

##### Three cosets of the integral-coordinate group

Every $q\in G_2$ is either in $H_2$, or has the form

$$
q=(a+bi+cj+dk)/2,
\qquad a,b,c,d\in\mathbb Z_2\text{ all odd}.
\tag{C9}
$$

Indeed, if $q$ is nonintegral, choose the smallest positive integer $m$ for which $2^m q$ is integral. Its coordinate squares sum to $2^{2m}$, and at least one coordinate is odd. Reduction modulo four forces all four to be odd. Their squared sum is four modulo eight, so $m=1$. This proves (C9) and excludes all larger negative coordinate valuations.

The element $u$ has norm $(1+1+1+1)/4=1$. Writing $v=i+j+k$, one has $v^2=-3$, whence

$$
u^2=(-1+i+j+k)/2,\qquad u^3=-1.
\tag{C10}
$$

Direct multiplication gives $uiu^{-1}=j$, $uju^{-1}=k$, and $uku^{-1}=i$. In particular $u$ normalizes $H_2$.

For a half-integral $q$ as in (C9), the four coordinate numerators of $u^{-1}q$, with common denominator four, are

$$
a+b+c+d,\quad b-a+c-d,\quad c-a+d-b,\quad d-a+b-c.
$$

All are congruent modulo four: each difference from the first is minus twice a sum of two odd coordinates. For $uq$, the four numerators are

$$
a-b-c-d,\quad a+b+d-c,\quad a+c+b-d,\quad a+d+c-b,
$$

again all congruent modulo four. The first numerator in each list is even, and their sum is $2a\equiv2\bmod4$. Exactly one list is divisible by four throughout. Exactly one of $u^{-1}q,uq$ therefore lies in $H_2$. Since $u^{-1}=-u^2$ and $-1\in H_2$, this proves

$$
G_2=H_2\ \sqcup\ uH_2\ \sqcup\ u^2H_2.
\tag{C11}
$$

The cosets are distinct: $u,u^2\notin H_2$, and $u^{-1}u^2=u\notin H_2$. Together with the normalization already proved, (C11) gives $H_2\triangleleft G_2$, of index three. The same parity argument for rational coordinates gives the published [three-class calculation for rational quadrant paths](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes); here it is used at its local scope.

##### The four classes inside $H_2$

Let $\rho_4:\mathcal L\to\mathcal L/4\mathcal L$ denote reduction; the bar in $\bar q$ continues to mean quaternion conjugation. Define the four-element set

$$
\mathcal B=\{1,\ 1+2(i+j),\ 1+2(j+k),\ 1+2(k+i)\}\subset\mathcal L/4\mathcal L.
\tag{C12}
$$

It is a group isomorphic to $V_4$. Products add the coefficients of twice the imaginary coordinates modulo four, because all cross terms have a factor four. Thus it is the additive group

$$
E=\{(\epsilon_i,\epsilon_j,\epsilon_k)\in\mathbb F_2^3:
\epsilon_i+\epsilon_j+\epsilon_k=0\}.
\tag{C13}
$$

Every element of $\mathcal B$ commutes with $Q_8\bmod4$: conjugating by a coordinate unit changes only signs of imaginary coordinates, and $2=-2\bmod4$. Also $\mathcal B\cap(Q_8\bmod4)=\{1\}$.

For $h\in H_2$, the norm equation modulo four says that exactly one coordinate is odd. Left multiplication by a unique member of $Q_8$ moves it to the scalar position and makes it $1\bmod4$. The other coordinates are even. The norm equation modulo eight then says that zero or two of those imaginary coordinates are $2\bmod4$. Consequently

$$
\rho_4(h)\in(Q_8\bmod4)\mathcal B.
\tag{C14}
$$

The factorization on the right is unique, since the two groups commute and have trivial intersection. In particular $Q_8\bmod4$ is normal in the reduction of $H_2$. It follows that $J_2\triangleleft H_2$.

All four factors in (C12) actually occur, with rational lifts. Take

$$
w=\frac{-1+2j-2k}{3}.
\tag{C15}
$$

Its norm is $(1+4+4)/9=1$, and its residue is $1+2(j+k)$, since $3^{-1}=3\bmod4$. The conjugates $uwu^{-1}$ and $u^2wu^{-2}$ have the other two nonzero residues in (C12). Thus (C14) identifies

$$
H_2/J_2\simeq\mathcal B\simeq E\simeq V_4.
\tag{C16}
$$

Conjugation by $u$ preserves $Q_8\bmod4$ and cycles the three nonidentity elements of $\mathcal B$. Thus it normalizes $J_2$. Equation (C11) now proves $J_2\triangleleft G_2$. In the quotient $uJ_2$ has order three by (C10), and it is nontrivial by nonintegrality. It gives a complement to (C16). We obtain

$$
G_2/J_2\simeq E\rtimes_\alpha\mathbb Z/3\mathbb Z,
\qquad
\alpha(\epsilon_i,\epsilon_j,\epsilon_k)
 =(\epsilon_k,\epsilon_i,\epsilon_j).
\tag{C17}
$$

Here and below the group law in these coordinates is

$$
(v,t)(z,s)=(v+\alpha^t z,t+s).
\tag{C18}
$$

This group has twelve elements. It is $A_4$: send $wJ_2$, $uwu^{-1}J_2$, and $u^2wu^{-2}J_2$ respectively to $(12)(34)$, $(13)(24)$, and $(14)(23)$, and send $uJ_2$ to $(234)$. The latter conjugation cycles the three displayed double transpositions in exactly that order. This identifies the displayed semidirect products and hence gives an isomorphism.

##### The exact local closure of the coordinate-circle group {#ou-rational-circle-closure-approximation}

First $K\subset J_2$. For a rational coordinate-circle element, clear denominators to a primitive integer equation $A^2+B^2=C^2$, $C>0$. An even $C$ would force both $A,B$ even modulo four, contradicting primitivity. For odd $C$, exactly one of $A,B$ is odd. Reduction modulo eight forces the other to be divisible by four. Its residue modulo four is therefore one of $\pm1,\pm e$. This includes the cases of a zero coordinate and the poles $\pm1,\pm e$. The reductions of all generators lie in $Q_8\bmod4$, so their finite products lie in $J_2$.

We next prove that every $x\in J_2$ is a 2-adic limit of finite products in $K$. Choose $g_2\in Q_8\subset K$ with $g_2\equiv x\bmod4$. Suppose inductively that $g_r\in K$ and $g_r\equiv x\bmod2^r$, $r\ge2$. The residual has the form

$$
g_r^{-1}x=1+2^r z,\qquad z\in\mathcal L.
$$

Its norm equation is

$$
\operatorname{Re}z=-2^{r-1}\nu(z).
\tag{C19}
$$

Since $r\ge2$, the scalar coordinate of $z$ is even. Thus its next digit can have arbitrary imaginary bits but has zero scalar bit. For $e=i,j,k$, put $t_r=2^{r-1}$ and use the rational circle element

$$
C_{e,r}=\frac{1-t_r^2+2t_r e}{1+t_r^2}\in T_e.
$$

Its norm is one by $(1-t^2)^2+4t^2=(1+t^2)^2$; its denominator is odd; and

$$
C_{e,r}\equiv1+2^r e\pmod{2^{r+1}}.
\tag{C20}
$$

Indeed, its scalar part differs from one by $-2t_r^2/(1+t_r^2)$, of valuation $2r-1\ge r+1$, and its imaginary part is $2^r/(1+2^{2r-2})\equiv2^r\bmod2^{r+1}$. The initial case $r=2$ satisfies these same bounds, with scalar valuation three.

Choose $\epsilon_e\in\{0,1\}$ to match the three imaginary bits of $z\bmod2$, and set

$$
g_{r+1}=g_r C_{i,r}^{\epsilon_i}C_{j,r}^{\epsilon_j}C_{k,r}^{\epsilon_k}.
$$

Products of two correction terms have valuation at least $2r\ge r+1$. Equations (C19)–(C20) therefore give $g_{r+1}\equiv x\bmod2^{r+1}$. Every $g_r$ is a finite rational word in the three circles, and $x-g_r\in2^r\mathcal L$. In the maximum coordinate 2-adic norm this difference is at most $2^{-r}$, so $g_r\to x$. As $J_2$ is closed and contains $K$, we have proved the exact local statement

$$
\overline K^{\,G_2}=J_2.
\tag{C21}
$$

The sequence in this argument is used to establish (C21). It is not asserted that an infinite word is an element of the abstract group $K$, or that a limit of rational elements is rational.

#### Both global inclusions and rational surjectivity {#ou-rational-circle-closure-global}

The rational points of $J_2$ are exactly the set $N$ in (C1), because $\mathbb Q\cap\mathbb Z_2=\mathbb Z_{(2)}$ and the two reductions modulo four agree. Since $J_2\triangleleft G_2$, its inverse image $N\triangleleft G$. The local-closure argument proved $K\subset N$. The defining minimality of the normal closure gives the first inclusion

$$
M\subseteq N.
\tag{C22}
$$

For the other inclusion, use (C7). The closed subgroup $W$ contains $M$, hence contains $K$ and its local closure $J_2$ from (C21). Therefore

$$
N=G\cap J_2\subseteq G\cap W=M.
\tag{C23}
$$

Equations (C22)–(C23) prove $M=N$ as abstract rational groups. The use of (C7) is essential to this proof: the congruence approximations alone establish only (C21), and no finite collection, or even the collection of all finite images by itself, was substituted for (C23).

Restriction of the local quotient map gives an injective homomorphism $G/N\hookrightarrow G_2/J_2$. It is surjective by explicit rational representatives. The four representatives

$$
1,\quad w,\quad uwu^{-1},\quad u^2wu^{-2}
$$

give all four elements of $E$ in (C17). Multiplying them on the right by $1,u,u^2$ gives twelve rational norm-one representatives, one for each pair $(v,t)\in E\times\mathbb Z/3\mathbb Z$. Their distinctness in the quotient follows from their different $E$-coordinates or their different cosets in (C11). This proves rational surjectivity and (C2).

An explicit version of the quotient map is available from the proof. For $q\in G$, choose the unique $t\in\{0,1,2\}$ with $h=qu^{-t}\in H_2$. Factor $\rho_4(h)=a b$ uniquely in $(Q_8\bmod4)\mathcal B$, and identify $b$ with $v\in E$. Then $qN\mapsto(v,t)$. Equation (C18) follows from conjugation by $u$, so this description includes the multiplication, not just twelve labels.

This proof gives no bound or algorithm for the length of a finite expression in conjugates of circle elements. The existence of such an expression is the abstract equality just proved; the digit-by-digit local approximation does not itself produce that finite expression.

#### The universal property, normal core, and larger pure-unit group {#ou-rational-circle-closure-universal}

Equip $G$ with its heap operation $[x,y,z]=xy^{-1}z$. Its cancellation and ternary associativity follow directly from group cancellation and associativity. A heap congruence is an equivalence relation for which this ternary operation is independent of the representatives in every slot.

For any such congruence, let $L$ be the class of $1$. The identities $[a,1,b]=ab$ and $[1,a,1]=a^{-1}$ show that $L$ is a subgroup. If $a\sim1$, applying the operation first to form $ga\sim g$, and then to $[ga,g,1]$, gives $gag^{-1}\sim1$. Thus $L\triangleleft G$. Moreover $x\sim y$ implies $[1,x,y]=x^{-1}y\sim1$; the converse follows from $[x,1,x^{-1}y]=y\sim[x,1,1]=x$. Therefore the class of $x$ is exactly $xL$. Conversely every normal subgroup gives a heap congruence by quotient-group operations.

The [native observation relation](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent) has classes $qK$. A heap congruence coarsens it exactly when $K\subseteq L$. Every such normal $L$ contains $N=\langle\!\langle K\rangle\!\rangle_G$. Hence $G/N$ is the **finest ternary-composable coarsening** of the native relation. For every such $L$, the map $qN\mapsto qL$ is the unique factor map commuting with the quotient maps and preserving the heap operation. Equivalently, every heap map out of $G$ constant on the $qK$ classes factors uniquely through $G/N$: use the image of $1$ as a temporary origin to turn it into a group homomorphism, whose kernel is a normal subgroup containing $K$.

This is different from the [normal-core result above](#ou-rational-coordinate-circle-normal-core). That result is

$$
\operatorname{core}_G(K)=\bigcap_{g\in G}gKg^{-1}=\{1,-1\}.
$$

It gives the **coarsest ternary-composable refinement** of the native observations, by retaining states modulo the central sign. The refinement uses the largest normal subgroup contained in $K$; the present coarsening uses the smallest normal subgroup containing $K$. The natural surjections are

$$
G/\{\pm1\}\longrightarrow G/K\longrightarrow G/N,
$$

where $G/K$ is an observation set carrying a native gate action, without a well-defined unrestricted heap operation. Its failure of normality and the normal-core theorem are existing results, reused here. For example, the published witness $r=(1+2i+2j)/3$ satisfies $r^{-1}ir=(i+8j+4k)/9\notin K$, because every member of $K$ has denominator prime to three. That conjugate belongs to $N$, as normality now requires. Thus equality $K=N$ is neither used nor asserted.

There is another distinct subgroup in the current source. To avoid its local reuse of the letter $K$, denote by $R$ the subgroup generated by **all** rational pure norm-one quaternions. The published [three-class labels](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes) and [rational-quadrant components](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components) identify $R=G\cap H_2$, of index three. They concern finite paths of rational quadrants, with arbitrary rational pure units as steps. They do not identify the normal closure of the three coordinate circles. The distinction is strict here: $w=((i+2j+2k)/3)i$ is a product of two rational pure units, so $w\in R$, whereas its residue in (C15) is not in $Q_8\bmod4$, so $w\notin N$. Also $u\notin R$. The current result is consistent with, and more selective than, that published three-class label:

$$
K\subsetneq N\subsetneq R\subsetneq G,
\qquad G/R\simeq C_3,
\qquad R/N\simeq V_4.
$$

The assertion about $R$ is reused at its published written-proof scope; the proof of (C2) is independent of it. The three-integral subgroup, finite images modulo $3^n$, general rational rays, and the real completion also retain their separate definitions; none replaces $G,K,N$ here. [Carrier comparison in D.7](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)

A rational change of observation frame need not preserve this fixed twelve-class partition. [Rational Observer Frames and a Common Heap Quotient](appendix-a-rational-observer-frames.md#ou-rational-observer-frames) constructs the covariant quotients for all nonzero rational conjugators and proves that a heap congruence coarsening every frame partition has this $G/R\simeq C_3$ as its finest choice. Pointwise frame invariance is a further requirement.

#### The actual native action on the twelve classes {#ou-rational-circle-closure-native-action}

The [native trigram and Hurwitz definitions](https://github.com/the-omega-institute/trureturing-books/blob/8634470f75e67e59592e372cb20e6600b242f4ad/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) suffice to determine the restriction of the quotient. The group

$$
\mathcal H=\langle Q_8,u\rangle=Q_8\sqcup Q_8u\sqcup Q_8u^2
$$

has 24 elements, since $u$ normalizes $Q_8$, $u^3=-1\in Q_8$, and the three cosets are distinct. These are the signed Hurwitz units: the eight axial units and sixteen half-integral units. It has the published quotient $\mathcal H/Q_8\simeq C_3$. Here $\mathcal H\cap N=Q_8$, because its other sixteen elements have half-integral coordinates. Thus its image in $G/N$ is exactly $C=\langle c\rangle$, with $c$ of order three.

The four positive-scalar trigrams in $Q_8u$ are

$$
u,\quad -iu=\frac{1-i+j-k}{2},\quad
-ju=\frac{1-i-j+k}{2},\quad
-ku=\frac{1+i-j-k}{2}.
$$

Their sign products $\sigma_1\sigma_2\sigma_3$ are $+1$, and their images are $c$. Taking inverses negates all three imaginary signs and gives precisely the other four trigrams, of sign product $-1$, all with image $c^{-1}$. This proves the four/four split without a numerical enumeration.

Normality of $N$ makes every bilateral action (C4) well-defined on its cosets. Its induced map is (C5). Choosing one of four left trigrams in a prescribed nonzero $C_3$ class and one of four right trigrams in a prescribed nonzero class gives exactly sixteen labels for each pair $(a,b)$.

For arbitrary $r,s\in\mathbb Z/3\mathbb Z$, write $F_{r,s}(x)=c^rxc^{-s}$. The composition law is

$$
F_{r,s}\circ F_{t,z}=F_{r+t,s+z}.
\tag{C24}
$$

In the normal form (C18) its action is explicitly

$$
F_{r,s}(v,t)=(\alpha^r v,t+r-s).
\tag{C25}
$$

For $v=0$, this is transitive on the three elements of $C$. For nonzero $v$, the three values $\alpha^r v$ are distinct and exhaust $E\setminus\{0\}$; after $r$ is chosen, varying $s$ gives all three second coordinates. Thus the other nine elements form one orbit, and there is a unique pair $(r,s)$ taking any specified point of that orbit to any other. In particular this action is faithful. The four maps in (C5) are distinct, and the two pairs $(1,1),(1,-1)$ already generate $(\mathbb Z/3\mathbb Z)^2$, since their determinant is $-2=1\bmod3$. This proves every asserted action and orbit count.

The whole quotient heap is noncommutative. For nonzero $v=wN\in E$, one has

$$
[c,1,v]=cv\ne vc=[v,1,c],
$$

because $\alpha v\ne v$. This verifies the order-sensitive existence clause of Law III on the whole abstract quotient.

Nevertheless, (C24) shows that the native **transformations** commute. A word with successive images $(a_1,b_1),\ldots,(a_m,b_m)$ acts as $F_{\sum a_j,\sum b_j}$, with sums modulo three, regardless of the word order. Starting at $1N$, it stays in $C$ and ends at $c^{\sum a_j-\sum b_j}$. The nine-point orbit also loses native word ordering, by the same transformation identity. This erasure already follows from the published Hurwitz/$Q_8$ facts: once $Q_8$ is killed, all native factors lie in the same cyclic subgroup on each side. It is reused here, not presented as a separate discovery. Noncommutativity of arbitrary heap inputs in $A_4$ does not restore the lost ordering of these particular operators.

#### Readouts, dense fibers, and ordered-sewing limits {#ou-rational-circle-closure-readouts}

The classification supplies [D.7’s ternary descent](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent) with its global coarsening and exact information loss. The normal-core refinement supplies the other direction when more information is to be retained. These twelve arithmetic classes differ from the twelve projective Hurwitz rays: on the 24 signed Hurwitz units the present quotient retains just three classes.

The signed AXIOM-Ω kernel on this carrier is

$$
\kappa_\Omega(q,r)=\frac{1+\operatorname{Re}(\bar q r)}2.
$$

It does not descend to $G/N$. Indeed $i\in T_i\subset N$, so $1N=iN$, but $\kappa_\Omega(1,1)=1$ and $\kappa_\Omega(1,i)=1/2$. Any function of the two quotient classes would have to give the same reading for these two pairs. Thus no inherited faithful fidelity, Gram model, or rank-five reconstruction follows from this quotient. A separately selected kernel would be additional data with its own obligations.

Each quotient fiber is dense for the real chord topology. Here is the density argument and its limiting scope. The rational parametrization

$$
C_e(t)=\frac{1-t^2+2te}{1+t^2},\qquad t\in\mathbb Q,
$$

is dense in the real $e$-circle: its continuous real parametrization covers that circle except $-1$, and rational parameters approximate every real parameter; the missing point $-1$ is itself in $T_e$. The real coordinate circles generate all of $S^3$. Explicitly, write $q=a+bj$, $a,b\in\mathbb C_i$, $|a|^2+|b|^2=1$. Choose $\beta\in[0,\pi/2]$ with $\cos\beta=|a|$ and $\sin\beta=|b|$, and choose $\alpha,\gamma$ so that $\alpha+\gamma$ and $\alpha-\gamma$ match the phases of the nonzero $a,b$, respectively. Then

$$
q=e^{i\alpha}(\cos\beta+j\sin\beta)e^{i\gamma}.
$$

If $a$ or $b$ vanishes, its phase is arbitrary, and the same factorization holds. Approximating the three circle factors by rational ones and using continuity of finite multiplication proves density of $K$ in $S^3$. Consequently every $qN\supset qK$ is dense in $S^3$, and also dense in the subspace $G$.

Let $f:G\to Y$ be continuous for the real chord topology, with $Y$ a metric space, and suppose it is constant on each $qN$. Fix one fiber. For any $y\in G$, choose a sequence of its points converging to $y$. Its constant $f$-value converges to $f(y)$, so uniqueness of limits gives the same value at every $y$. Thus every such $f$ is constant. The same reasoning applies to a continuous two-point readout factoring through $(G/N)^2$, since products of dense fibers are dense. There is no nonconstant continuous quotient readout and no positive uniform chord separation between distinct classes. This uses the already published real density of $K$, not a new physical noise estimate.

For ordered sewing, retain the [complete twelve-reference observations](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) and the required central-sign information. The twelve-reference record is injective on the projective carrier $D^\times/\mathbb Q^\times$; it can be decoded, multiplied in projective order, and re-encoded. Restricted to rational norm-one spinors, its classes are the central-sign pairs. General rational rays need not have a rational norm-one representative, so those two carriers are not identified here. Full Hopf rotation readings still identify $P$ and $-P$; the published signed scalar comparison above $1/2$, or a continuous lift fixed at the identity along an interval, supplies the required sign choice at its stated scope.

D.7’s ordered-sewing argument requires full ordered interval readings, a bi-invariant chord metric, and an all-subinterval defect bound of the form $Lh^q$, $q>1$. It takes limits in the complete real unit-spinor sphere (or the corresponding lifted pair), not in the incomplete rational group. Its refinement error is bounded by $2^q\zeta(q)Lh\delta^{q-1}$, which tends to zero because $q>1$. These hypotheses cannot be supplied by a twelve-element discontinuous arithmetic label. In particular the present quotient is not asserted to commute with a sewing limit, and a sewn real limit need not be rational. Existing full signed/projective/sign-resolved readouts remain the appropriate records for that test; no replacement or new sewing theorem is proposed here.

The algebra above uses no RH statement or zero sampling. The cited RH theorem retains its arithmetic role; preparation, a metric, and physical clock calibration each require their own inputs. Heap noncommutativity supplies neither full Law III minimality nor rank-five reconstruction, a physical scale, a coupling constant, or a selection principle connecting this algebra to physics.

### How many observed classes can two rational rotations reach? {#ou-rational-coordinate-circle-free-orbits}

`ARGUED` Let the subgroup $K$ generated by the three rational coordinate circles define the observation classes $gK$ in the rational unit quaternions $G$, and act by left multiplication. How many observations can two rotations and their inverses reach in at most $n$ moves? Choose $a=(1+2i+2j)/3$ and $b=(1+2i-2j)/3$. From every starting class the count is $2\cdot3^n-1$. Once adjacent inverse moves have been cancelled, distinct paths have distinct endpoints. To see how denominators record the path length, reduce the quaternion numerators of $a,a^{-1},b,b^{-1}$ modulo $3$. The matrices $i\mapsto\left(\begin{smallmatrix}0&1\\2&0\end{smallmatrix}\right)$ and $j\mapsto\left(\begin{smallmatrix}1&1\\1&2\end{smallmatrix}\right)$ satisfy the quaternion relations. The images of the four numerators are the lines spanned by $(1,2),(1,0),(1,1),(0,1)$, respectively. The kernel of each is the image of its inverse letter. Along a reduced word the rank-one product keeps the image of the first letter and the kernel of the last. Its numerator therefore has a coordinate prime to $3$, giving least common denominator $3^m$ at length $m$.

At a starting class $gK$ the stabilizer is $gKg^{-1}$. If $3$ occurs to exponent $d$ in the least common denominator of $g$, it occurs to exponent at most $2d$ throughout the stabilizer because the denominators in $K$ are prime to $3$. Write a nonempty reduced word as $vuv^{-1}$ with $u$ nonempty and cyclically reduced. Its $t$th power has denominator exponent $2|v|+t|u|$, which grows without bound. Thus the word cannot fix $gK$. The sphere of radius $m\ge1$ about any starting class contains $4\cdot3^{m-1}$ observations. Summing these spheres and adding the starting class gives the count. [Matrices modulo three and path counts](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366873194)

`ARGUED` From one starting class the four moves explore just one tree of degree four. Consider $p=7$. The three coordinate circles have denominators prime to $7$ because $A^2+B^2\equiv0\bmod7$ forces both residues to vanish. The four letters are integral at $7$ as well. Multiplying on either side and then applying the inverse shows that $d_7(g)=v_7(\operatorname{den}(g))$ is constant on each double coset $\langle a,b\rangle gK$. Set $P=2+3i+6j$. Its norm is $49$ and its trace is $4$, so $P^m\equiv4^{m-1}P\bmod7$ is nonzero for $m\ge1$. Thus $(P/7)^m$ has label $m$. The countable graph consists of infinitely many trees. Every $p\equiv3\bmod4$ with $p\ne3$ gives such a component invariant. The four-square theorem gives an integral quaternion $\alpha$ of norm $p$ with nonzero scalar coordinate $h$. Then $0<h^2<p$ and the scalar part $2h^2-p$ of $\alpha^2$ is a unit modulo $p$. Applying the same power recurrence to the numerator of $\alpha^2/p$ realizes any desired label at $p$ while preserving integrality at the other primes. Multiplying the corresponding powers for finitely many distinct primes realizes every finitely supported label vector. [Component labels and integer checks](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367983953)

`ARGUED` How many conjugations can a noncentral state withstand before a factor of $3$ appears in its denominator? Write $x=(A+Bi+Cj+Ek)/D$ in least positive common denominator, assume $3\nmid D$, and put $s=\min(v_3(B),v_3(C),v_3(E))$ with $v_3(0)=+\infty$. Among words of at most $n$ letters,
$$
\max_{|w|\le n}v_3\!\left(\operatorname{den}(w^{-1}xw)\right)=\max(0,2n-s).
$$
Conjugation fixes the scalar part, and each letter and its inverse have denominator $3$, giving the upper bound. To attain it, divide the imaginary numerator by its common factor $3^s$. The remaining pure quaternion reduces to a nonzero traceless matrix $Y$ modulo $3$, since the displayed representation sends $1,i,j,k$ to four linearly independent matrices. Choose an image line $L$ that $Y$ does not preserve. Such a line exists because a nonscalar matrix of size two preserves at most two lines. Let $P$ be the numerator matrix of the corresponding letter and $Q$ that of its inverse. Both have rank one and trace $2$, so $P^n=2^{n-1}P$ and $Q^n=2^{n-1}Q$, while $\ker Q=L=\operatorname{im}P$. Hence $Q^nYP^n\ne0$ for all $n\ge1$. Repeating this one letter attains the bound at every depth. For a uniform reduced word of length exactly $n$, the probability of attaining the bound has a geometric interpretation. Let $r$ count the nonzero coordinates modulo three of the primitive imaginary part. When $2n>s$, this probability is $1,1/2,3/4$ for $r=1,2,3$, respectively. Write $w=t_1\cdots t_n$. Each letter numerator is a rank-one column times a row. Avoiding inverse neighbors keeps each intervening row-column product nonzero, so the whole numerator $P$ has rank one and image $L_{t_1}$. Thus $\operatorname{adj}(P)YP\ne0$ exactly when $Y$ fails to preserve this first line. The characteristic polynomial $\lambda^2+u^2+v^2+z^2$ gives zero, two and one invariant lines in the three cases. Each first letter admits $3^{n-1}$ reduced continuations. The same probabilities therefore describe simultaneous attainment at every depth $2n>s$ along a uniform infinite nonbacktracking path. [First-letter counts on reduced paths](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368519395) The earliest detectable factor of $3$ therefore takes exactly $\lfloor s/2\rfloor+1$ moves and certifies that the conjugate lies outside $K$. For $h=3^s$, the state $((1-h^2)+2h\,i)/(1+h^2)$ belongs to the first coordinate circle and exhibits arbitrarily long delays. [Shortest detection time and integer checks](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367620290)

The same path also reveals how far its denominator exponent $e(w)$ falls below the maximum $E=2n-s>0$. Fix $1\le m\le E$. First take the integral pure quaternion $Y_{\mathbb Z}=(Dx-A)/3^s$. In $\mathbb Z/3^m\mathbb Z$ choose the unique root $z^2=-2$ with $z\equiv1\pmod3$. Represent the quaternion units by $i=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$, $j=\left(\begin{smallmatrix}1&z\\z&-1\end{smallmatrix}\right)$ and $k_{\mathbb H}=ij$. Write $Y$ for the matrix of $Y_{\mathbb Z}$ in this representation. Let $L$ be the image of the matrix of the numerator product $P_k$ of the first $k=\lceil m/2\rceil$ letters. Then $E-e(w)\ge m$ exactly when $Y L\subseteq L$. Indeed, $P_k$ has a unit entry and its determinant $3^{2k}$ vanishes modulo $3^m$, so its image is a free rank-one direct summand. Extending a reduced word gives an image contained in $L$ and still nonzero modulo three. The extended image is therefore $L$, which is also the kernel of $\operatorname{adj}(P_n)$.

The state $x=(-17+6i+6j)/19$ shows exactly how many initial letters matter. Let $J$ count the initial run of $a^{\pm1}$. These letters commute with $x$. Any nonempty suffix starts with $b^{\pm1}$ and attains its own maximum, giving $e(w)=\max(0,2(n-J)-1)$. For a uniform reduced word, $\Pr(J=0)=1/2$, $\Pr(J=j)=3^{-j}$ for $1\le j<n$, and $\Pr(J=n)=1/(2\cdot3^{n-1})$. The words $a^n$ and $a^{k-1}b^{n-k+1}$ share their first $k-1$ letters but have deficits $2n-1$ and $2k-2$. One fewer letter therefore cannot decide this threshold in general. [Proof modulo prime powers and integer examples](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369162795)

Along an infinite path the compatible image lines define a single $3$-adic line $\ell$. If two paths separate after $j$ common letters, their suffixes have distinct first directions modulo three. Applying the common numerator to primitive column representatives makes the determinant of the pair divisible by exactly $3^{2j}$, so the paths are distinct modulo $3^{2j+1}$. Let $M$ be the largest modulus exponent for which $Y$ still preserves the line, taking $M=0$ if preservation fails at the first level. When $\ell$ is an eigenline, all levels are preserved and the denominator exponent stays zero. At most two paths have this property. On every other path $e(w_n)=\max(0,2n-s-M)$ at every depth. A uniform nonbacktracking path therefore almost surely enters slope-two growth with a fixed deficit.

A square congruence bounds the tail of that deficit. Put $N=u^2+v^2+z^2$, and let $R_m$ count the roots of $t^2\equiv-N\pmod{3^m}$. Since $Y$ is nonscalar modulo three, one may choose a basis $(v_0,Yv_0)$, in which the invariant lines are precisely the columns $(t,1)$ for these roots. Distinct prefixes of $\lceil m/2\rceil$ letters are already distinct at this modulus, giving $\Pr(M\ge m)\le R_m/(4\cdot3^{\lceil m/2\rceil-1})$. The $i+j$ example attains every bound and has $\mathbb E M=3/2$. Replacing the imaginary numerator by $6j+6k$ while keeping the same scalar part and denominator preserves the sum of squares. Two initial lines are invariant modulo three, but none is invariant modulo nine. Here $M$ takes the values zero and one with equal probability. [Invariant-line counts and the two tail laws](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369422679)

## A stronger integer gap on the ordinary rational normal chart {#ou-app-rational-normal-chart-integer-gap}

`ARGUED` Use a common positive denominator $D$ for the three ordinary rational chart registrations. Each integer normal has form $a=(Y-X,b)$, with $X,Y$ positive integers, $X^2+Y^2=D^2$ and $b\cdot b=(X+Y)^2$ in two or three transverse coordinates. Its squared norm is $N=2D^2$. For distinct, pairwise acute normal vertices $a,b_0,c$, put $U=a\cdot b_0$, $V=b_0\cdot c$, $W=a\cdot c$, $P=UV$, $R=NW$. The folded reading sums the legwise-reset normal logarithmic clocks $-\log(U/N)-\log(V/N)$. Subtracting the direct clock $-\log(W/N)$ gives exactly $\log(R/P)$. All three overlaps lie between 1 and $N-1$. [Normal logarithmic clock and reset convention](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`ARGUED` The formal integer mixed-Gram gap allows the extreme pattern $U=V=N-1,W=N-2$ on a general integer shell. The ordinary body chart excludes that pattern. The first coordinates of all registered normals have parity $D$. If that pattern occurred, $a-b_0$ and $c-b_0$ would have squared norms two and mutual dot zero. Their first coordinates must vanish by parity. In at most three transverse coordinates, two vectors supported on exactly two coordinates with entries $\pm1$ and mutual dot zero must share their support. A signed coordinate permutation puts them at $(1,1,0),(1,-1,0)$. Equal norms force the first two transverse coordinates of $b_0$ to be $(-1,0)$ in this permutation. Its remaining transverse coordinate $z$ would then give the integer transverse length $m=X+Y$ with $m^2-z^2=1$. Factoring forces $m=1$, contradicting $m>D$. [Mixed-Gram gap on a general integer shell](appendix-a-rational-orthogonal-gates.md#thm-ou-integer-clock-products)

`ARGUED` Let $t=\lceil2\sqrt{N-1}\rceil$ and $Q=\lfloor(2N-t)^2/4\rfloor$. If $|P-R|=1$, put $i=N-U$, $j=N-V$. Then $ij\equiv\pm1\pmod N$. The excluded corner is the only possibility with $ij=1$. Hence $ij\ge N-1$ and $i+j\ge t$. The arithmetic mean bound gives $4P\le(2N-i-j)^2\le(2N-t)^2$, so $P\le Q$. If $|P-R|\ge2$, write $N=2h$, $h\ge4$. The bound $t\le h+2$ gives $(2N-t)^2-2(N-1)^2\ge h(h-4)+2\ge2$. Since an integer square is 0 or 1 modulo 4, $2Q>(N-1)^2\ge P$. In all cases $P\ne R$ gives

$$
Q|P-R|\ge\min(P,R),\qquad
|\log(R/P)|\ge\log(1+1/Q).
$$

Here $Q\le(N-\sqrt{N-1})^2$, strengthening the unconstrained shell bound.

`ARGUED` In the ordinary rational chart with three transverse coordinates, take a positive integer $D$ and an integer $m>1$ with $m^2=2D^2-1$, and take integers $r,s$ with $2m-1=r^2+s^2$. The first equation makes $m$ odd, so $X=(m-1)/2,Y=(m+1)/2$ are positive Pythagorean legs. Take $b_0=(1,0,0,m)$, $a=(1,r,s,m-1)$ and $c=(1,-s,r,m-1)$. The three transverse vectors have length $m$. Substitution gives $U=V=N-m$, $W=N-2m+1$ and $t=2m$. Hence $P=Q=(N-m)^2$ and $R=P+1$, attaining the integer bound. This denominator convention uses ordinary rational normalized chart data. The rational projective waist examples can have irrational normalized spinor coordinates and require their own denominator convention.

<a id="ou-app-rational-normal-chart-fixed-witnesses"></a>

`CERT` The four fixed inputs $(D,m,r,s)$ are $(5,7,2,3)$, $(29,41,0,9)$, $(169,239,6,21)$ and $(985,1393,9,52)$. Form the normals above and take their integer dot products to check $UV=Q$, $NW=Q+1$ and, respectively, $Q=1849,2692881,3235675689,3759942049249$. At $D=5$, $X=3,Y=4$ and the normals are $(1,2,3,6),(1,0,0,7),(1,-3,2,6)$. They give $N=50,U=V=43,W=37$ and hence $R/P=1850/1849$. [Original example and construction at the fixed commit](https://github.com/the-omega-institute/trureturing-books/blob/dfb6ed10849cab6ae5ab057f68e966aaf98d6588/books/omega-unification/en/ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-orthogonal-normal-chart-integer-gap)

## Memory readings on an unknown common meridian {#ou-actual-body-memory-axes}

`MODEL` Use the [endpoint preparation for the reflection quotient](appendix-g-arc-body-reflection-quotient.md#ou-actual-body-global-hopf-quotient), with radial parameter $m(t)=1/(1+t^2)$ at slope $t$. How should we choose the reading axes if all we know about the endpoints' directions is that they share a meridian? Allow an unknown rotation of the entire frame relative to the instrument. The meridian direction $e$ can then be any unit imaginary vector. Equivalently, translate the anchor and both endpoints on the right by the same unit quaternion. This rotates the imaginary parts of both relative rotors together. Measure the endpoints separately before taking the disk quotient. Keep the endpoint and axis labels, but record only the smaller of the memory share and its complement at each reading. Given $p=m(n)$ and the observed data, we seek $q=m(u_n)$ without using the second slope as an input.

`ARGUED` Axis $w$ selects the memory plane $\operatorname{span}_{\mathbb R}\{1,w\}$. Projecting the relative spinor $\sqrt p+e\sqrt{1-p}$ onto the orthogonal complement gives energy $(1-p)t_w$, where $t_w=1-(e\cdot w)^2$. Set $f(x)=\min(x,1-x)$. The two readings are

$$
X_w=f((1-p)t_w),\qquad Y_w=f((1-q)t_w).
$$

Put $T(x)=\bar h xh$ with $h=(1+i+j+k)/2$. First use $w=i,j,k$. This amounts to applying the identity, $T$ and $T^2$ before reading the same window. For $0\le p,q\le1/4$, put $E=\max_w|Y_w-X_w|$ and choose any maximizing axis $w_*$. Then

$$
\begin{aligned}
E&=|p-q|\max_w t_w,\\
\tfrac23|p-q|&\le E\le |p-q|,\\
q&=p+(1-p)\frac{Y_{w_*}-X_{w_*}}{1-X_{w_*}}.
\end{aligned}
$$

Indeed, the three $t_w$ sum to $2$. When $t_w\ge2/3$, both inputs to $f$ are at least $1/2$, so $Y_w-X_w=(q-p)t_w$. On the remaining axes the $1$-Lipschitz bound on $f$ gives $|Y_w-X_w|\le |p-q|t_w$. If $p\ne q$, every maximizing axis therefore has $1-X_{w_*}=(1-p)t_{w_*}$. If $p=q$, the recovery formula holds directly. An absolute error of at most $\varepsilon$ per reading changes $E$ by at most $2\varepsilon$.

**Why do two fixed axes fail?** Take any distinct $p,q\in[0,1/4]$. If both axes have $t_w=1/(2-p-q)$, the inputs to $f$ on each axis sum to $1$. The data are identical to those obtained by repeating the first endpoint. Such a direction always exists. Choose the signs of the axes to make their angle at most a right angle. The unit bisector has projection at least $1/\sqrt2$ on each axis. Rotate it toward a common normal until both projections equal $\sqrt{1-1/(2-p-q)}$. This comparison concerns real axes fixed in advance.

**Where do the arithmetic slopes fall?** At $n=3$, $p=1/10$ but $q=16/41$. In the body-diagonal direction above, all three $Y_w$ equal $50/123$. Replacing $q$ by $9/82$ leaves all three reports unchanged while the Gram determinant changes from $49/410$ to $(9-\sqrt{73})^2/820$. The alternative real slope $\sqrt{73}/3$ tests the scope of inversion from an unknown real slope.

For $n\ge4$, $u_n\ge u_4=15/8$, so $p,q<1/4$. The angle subtraction formula in the reflection section recovers $D_n$ from $p,q$. We can also use the maximum change $E_n$ directly. Angle subtraction gives

$$
|p-q|=\sqrt{D_n}\,\frac{n+u_n}{\sqrt{1+n^2}\sqrt{1+u_n^2}}.
$$

An elementary integer bound puts this fraction on the scale $1/n$. For $0\le j<n$, $n\binom{n-1}{j}$ divides $L_n$. Each prime power $d$ in the factorial ratio contributes $\lfloor n/d\rfloor-\lfloor j/d\rfloor-\lfloor(n-1-j)/d\rfloor$ to the exponent of its prime. This is $0$ or $1$ and vanishes for $d>n$. Taking the largest binomial coefficient gives $L_n\ge2^{n-1}$, hence $u_n\ge b/2\ge(n-1)/2$. The fraction is therefore at least $1/\sqrt{1+n^2}$ and at most $1/n+1/u_n$.

Thus $n^5 E_n^2$ and $n^3D_n$ bound each other up to constant factors. Even if the common direction varies with $n$, the [written criterion of §15.5.1](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1) is equivalent to the existence of positive integers $C,N$ such that $n^5 E_n^2\le C h_n^4$ for every $n\ge\max(4,N)$. The preparation on a common meridian and the calibration of the axes remain model inputs.

**What if the endpoints can rotate independently?** For any $p,q\in[0,1/2]$, put $c=1/4+(p+q)/2$. The two triples of memory shares along the orthogonal axes can be

$$
(1/2+p-q,c,c),\qquad (1/2+q-p,c,c).
$$

The first triple has entries at least $p$ and sum $1+2p$. Subtracting $p$ from each entry and dividing by $1-p$ gives the squared coordinates of a unit direction. The same construction works for $q$ in the second triple. The first entries are complementary and the others agree, so all three axes give identical readings. Even the arithmetic defect $D_4=1/17$ can disappear in this comparison.

## What can a single reference recover by varying the arc length? {#ou-pure-axis-angle-scan-details-derivation}

`MODEL / ARGUED` Use the ordered axes $i,j$ or $j,i$, the split fraction $t=s/\pi$, and the [folded exponential preparation](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-order-comparison) with conditional density $k_0\cosh(k_0(1-t))/\sinh k_0$, $k_0=\pi A/\gamma$, for the zero-clock application. Calibrate the detector to the unit quaternion $k$. Take one shot per newly prepared endpoint. Use the same split law at each angular length $L$. Either order of the legs gives the population hit probability $F(L)=\mathbb E[\sin^2(Lt)\sin^2(L(1-t))]$. The exact curve on any open interval of small angular lengths determines the entire law of the unordered split $v=|2t-1|$. Interchanging $t$ and $1-t$ preserves the hit probability on every trial.

Write $\phi(u)=\mathbb E\cos(uv)$. Product-to-sum gives

$$
8F(L)=1+\phi(2L)-4\cos L\,\phi(L)+2\cos^2 L.
$$

Since $0\le v\le1$, this identity extends $F$ to an entire function. At $L=n\pi$, let $b_n=(-1)^n\phi(n\pi)=\mathbb E\cos(2\pi nt)$. The recurrence $4b_n=3-8F(n\pi)+b_{2n}$ leaves a remainder $b_{2^Jn}/4^J$ of magnitude at most $4^{-J}$ after $J$ iterations. This gives every Chebyshev moment of $\cos(\pi v)$, determining the law of $v$. The calculation uses continuation of the exact curve outside the measured interval. For this folded exponential clock, conditional on $x=A/\gamma$, the $n$th cosine mean is $x^2/(x^2+4n^2)$. For bounded $x$, the values $b_n$ give $G(y)=\mathbb E[yx^2/(1+yx^2)]$ at $y=1/(4n^2)$. Analyticity near zero determines all moments of $x^2$. For $S_2=\sum_{\gamma>0}\gamma^{-2}$ counting multiplicities, each positive zero has weight $\gamma^{-2}/S_2$. The atom at $x=A/\gamma$ has mass $m_\gamma x^2/(S_2 A^2)$. With the calibrated scale $A=S_2^{-1/2}$, dividing this mass by $x^2$ gives the multiplicity. Recovering absolute heights requires $A$.

The preceding two-reference protocol recovers the same $z^2$ from contrasts at a fixed length. The forward endpoint against $U=(1+i+j+k)/2$ has hit probability $[\cos(Lv)+\sin L]^2/4$. Its population curve $P$ also recovers $\phi(L)$ through $P(L)-P(-L)=\sin L\,\phi(L)$ after exact continuation. For either leg order, the calibrated $k$ reference has conditional hit probability $z^2$, the square of the fourth quaternion coordinate. The strict Omega witness checks the readings against $U$ for the integer representatives of the rational endpoints. The inversion and stability bounds for a continuum of lengths follow from the analytic arguments here. [Two-reference identity](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-quartic-readout) · [Integer witness](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/native-axis-order/OmegaAxisRayReadout.lean)

### How many arc lengths identify an unordered split law with at most two atoms? {#ou-two-atom-angle-scan-details-derivation}

`MODEL / ARGUED` Record one exact population hit probability at each setting. Over all laws of $v=|2t-1|$ supported on at most two points, three settings are necessary and sufficient in the worst case. For the point mass at either endpoint, one positive-length reading suffices because the kernel attains its strict extrema there. The lengths $h,2h,3h$ work for every $0<h\le\pi/6$. The atoms may lie at the endpoints or merge, and a weight may vanish. The single-trial kernel is $f_L(v)=[\cos(Lv)-\cos L]^2/4$, so the reading is $F(L)=\mathbb E[f_L(v)]$.

Fix the first length $0<L_1\le\pi/2$ and a point $v_0\in(0,1)$. Since $f_{L_1}$ is strictly decreasing, every pair $0<v_1<v_0<v_2<1$ can match the first reading of $\delta_{v_0}$. Assign probability

$$
w=\frac{f_{L_1}(v_0)-f_{L_1}(v_2)}{f_{L_1}(v_1)-f_{L_1}(v_2)}
$$

to $v_1$ and $1-w$ to $v_2$, with $0<w<1$. Draw a small circle inside the open rectangle of pairs $(v_1,v_2)$. Even if the second length depends on the first reading, it is fixed throughout the circle. Over a half turn, the difference between the second readings at opposite points varies continuously from its original value to its negative, so it must vanish somewhere. Those opposite points have different supports, giving two distinct two-atom laws with both readings equal.

Three settings can distinguish the laws because their difference involves at most four nodes. Put $c=\cos h$, $r=\cos(hv)-c$, $A_h=12c^2-3$, and $B_h=12c$. The double- and triple-angle formulas give $4f_h=r^2$, $f_{2h}=r^2(2c+r)^2$, and $4f_{3h}=r^2(A_h+B_hr+4r^2)^2$. Elimination with the constant row gives the following basis for the same function space.

$$
1,\quad r^2,\quad r^3(4c+r),\quad
r^4(B_h^2+2A_h+8B_hr+16r^2).
$$

In a nonzero linear combination, the coefficients of degrees five and six have the same sign or both vanish. Since $A_h,B_h,c>0$, the degree-four coefficient is a positive linear combination of the degree-three and degree-five coefficients. The nonzero coefficients from degrees three through six thus change sign at most once. Including the quadratic and constant terms gives at most three changes. If the constant term vanishes, there are at most two sign changes, with $r=0$ counted separately. Descartes' rule of signs therefore rules out four distinct nonnegative roots. Since $v\mapsto r$ is one-to-one on $[0,1]$, evaluation at any four nodes gives an invertible matrix. If there are fewer nodes, add distinct nodes with zero difference weights. Normalization and agreement at the three settings force every difference weight to vanish.

**An exact two-setting collision.** `CERT` Take $\tan(h/2)=1/5$ and choose the four $v_i$ by $\tan(hv_i/2)=1/6,1/8,1/10,1/20$ in that order. Then $c=12/13$ and the $r_i$ are $11/481,3/65,75/1313,375/5213$. Form a three-row matrix with columns $(1,f_h(v_i),f_{2h}(v_i))^\mathsf{T}$. Multiply the determinant after deleting column $i$ by $(-1)^{i-1}$. This gives a null vector with signs $(+,-,+,-)$. Normalize its positive and negative parts separately to probability laws. The common readings at the first two settings are $1527238469484421875/2234896353345811446668$ and $933734857394839336875/94424370928860533621723$. At $3h$, subtract the reading of the law from the positive weights from that of the law from the negative weights. The difference is

$$
\frac{190559574614466183527362483200}{16310816009917370184700191934356599}>0.
$$

The readings can also be computed using integer legs. At length $h$ the real and imaginary coordinates of the four leg pairs are $((31,1),(29,11))$, $((41,3),(3,1))$, $((51,5),(49,15))$, and $((101,15),(99,25))$. The imaginary parts lie on the $i$ and $j$ axes, respectively. At length $mh$ raise each leg to the $m$th power. Divide the square of the fourth coordinate of their product by its squared norm.

### How do two labelled references recover the orientation of the split? {#ou-signed-reference-angle-scan-details-derivation}

`MODEL / ARGUED` Work in the same fixed frame. Let $u=2t-1$ and use $\sigma=\pm1$ to label the product order of $Q_\sigma=(w,x,y,\sigma z)$. Exchanging the leg lengths reverses $d=x-y=\sin(Lu)$ and preserves $z=[\cos(Lu)-\cos L]/2$. Take $P_\pm=(0,1,-1,\pm1)$. With ray fidelity $\kappa(p,q)=(p\cdot q)^2/(\|p\|^2\|q\|^2)$, the two squared overlaps are $(d+\sigma z)^2/3$ and $(d-\sigma z)^2/3$. Their difference singles out the cross term.

$$
\begin{aligned}
D&=\tfrac34\bigl(\kappa(P_+,Q_\sigma)-\kappa(P_-,Q_\sigma)\bigr)
   =\sigma K_L(u), \\
K_L(u)&=zd=\frac{\sin(2Lu)-2\cos L\sin(Lu)}4.
\end{aligned}
$$

In forward order, the sign of $D$ tells which labelled leg is longer. The equal split and both endpoint splits give zero. Reversing the product order also changes the sign of $D$. Multiplying an integer representative by any nonzero integer, including reversing its overall sign, preserves all three ray readings. Use the identity in the middle slot of the ternary transport of Law I. Exchanging the outer slots flips the fourth coordinate, an instance of the order sensitivity in Law III. For rational rays the fidelity is the rational-valued readout of Law II. At real arc lengths we use the same normalized squared overlap with values in $\mathbb R$. For instance, at $t=1/2$ and $L=\pi/4$ each signed reference has fidelity $\sin^4(\pi/8)/3=1/8-\sqrt2/12$. [*OMEGA MATH* §1.3](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/omega-math/en/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)

`CERT` In the six-prime gate encoding, divisibility of the address $N$ by $2,3,5,7,11,13$ sets the left and right sign triples in that order, with a positive sign for divisibility. Double both Hurwitz half-units to obtain integer rotors $S,T$. The gate sends an integer input $X$ to $SX\bar T/4$. On the common input $X=(0,-1,1,1)$, address $30030$ produces $P_+$ and address $14$ produces $-P_-$. Address $10$ on input $1$ produces $k$. At $t=1/3$ and $L=3\arctan(1/4)$, the integer legs $(4,1,0,0)$ and $(15,0,8,0)$ multiply to $(60,15,32,8)$, a representative of $Q_+$. The two fidelities are $27/4913$ and $625/14739$, giving $D=-8/289$ and a pure-$k$ hit probability of $64/4913$. Switching to $t=2/3$ or reversing the order alone gives $D=8/289$ with the same pure-$k$ reading. The addresses prepare the reference rays here. The signal endpoints in the scan are specified by the two real angular legs. [*Quantum Geometry* §38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

Let $\mu$ be the law of $u$, set $R(u)=-u$, and write $\mu^\pm=(\mu\pm R_*\mu)/2$. Hold $\mu$ fixed across settings and enforce forward order. The exact pure-$k$ curve determines the even component $\mu^+$, and the population contrast $\int K_L\,d\mu$ determines the odd component $\mu^-$ in the interior. Indeed, $K_L$ is odd under reflection and vanishes identically at $u=\pm1$. Its integral is entire in $L$, so exact values on any nonempty open interval determine every Taylor coefficient at zero.

For $n\ge1$ the coefficient of $L^{2n+1}$ is an odd polynomial in $u$ that vanishes at $\pm1$. Expanding sine and cosine gives the leading coefficient of $u^{2n+1}$ as $(-1)^n(2^{2n}-1)/(2(2n+1)!)$. The polynomial is thus $u(1-u^2)$ times a polynomial in $u^2$ of degree exactly $n-1$. Successive elimination of lower-degree terms gives all moments of the pushforward of the signed measure $u(1-u^2)\mu^-$ by $u\mapsto u^2$. Polynomial density on the compact interval $[0,1]$ determines that pushforward. The weighted measure is even, so each half-axis receives half of the lifted measure. Dividing by the nonzero weight on $0<|u|<1$ recovers the odd component there. Its mass at the center is zero by oddness. Together the curves determine the full interior law and the total mass at the two ends. For instance, $\delta_{-1}$ and $\delta_1$ both give two identically zero curves.

If the conditional order bias $\beta(u)=\mathbb E[\sigma\mid u]$ is fixed across the scan, the second channel gives the interior restriction of $(\beta\mu)^-$. For known $\beta$, use $(\beta\mu)^-=\beta_{\mathrm e}\mu^-+\beta_{\mathrm o}\mu^+$ to subtract the known term and divide wherever the even part satisfies $\beta_{\mathrm e}\ne0$. Fairly randomizing the order gives zero contrast. With unknown bias, put masses $(3/4,1/4)$ on a pair of interior mirror points and take $\beta=1/2$, or use masses $(5/8,3/8)$ and $\beta=1$. The two laws have the same even component and weighted odd component, so their entire scans agree.

For short arcs, $K_L(u)=L^3u(1-u^2)/4+O(L^5)$ uniformly on $[-1,1]$. With absolute errors $|\epsilon_+|,|\epsilon_-|$ in the two reference readings, the absolute error in $D$ is at most $3(|\epsilon_+|+|\epsilon_-|)/4$. Estimating the cubic coefficient by $D/L^3$ multiplies the reading error by $L^{-3}$ and adds an $O(L^2)$ finite-length bias.

In the folded exponential preparation of this section, each actual positive zero ordinate $\gamma$ gives the strictly decreasing density $\lambda_\gamma\cosh(\lambda_\gamma(1-t))/\sinh\lambda_\gamma$ of $t$, with $\lambda_\gamma=\pi A/\gamma>0$. For $0<L\le\pi/2$, $K_L(2t-1)$ is odd about the midpoint and strictly negative for $0<t<1/2$. Pairing $t$ with $1-t$ in the integral makes the forward population contrast strictly negative. The fixed inverse-square mixture preserves the sign and has no endpoint atoms. The classical Riemann theorem cited here supplies the critical-line location. The prescribed preparation and ray fidelity give the sign. The arithmetic calibration in this section evaluates $H(z)$ through the logarithmic derivative of $\xi$ and the prime-power series. The local smoothed prime readout uses the explicit formula for the chosen test function, including its pole and archimedean terms. Converting $L$ into measured time requires a calibration of arc-length ratios and speeds. [@thm-ou-ch03-imported-rh] · [Prime-power calibration](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-prime-calibration) · [Local prime-power readout](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

### How precisely must two split laws be measured to distinguish them? {#ou-pure-axis-scan-stability-details-derivation}

Take $v=j/N$, drawing $j$ from the fair $\operatorname{Bin}(N,1/2)$ conditioned on even or odd parity. In the cost $|v-v'|$ the transport distance $W_1$ is $1/N$. Indeed the cumulative mass difference through grid point $j/N$ is $(-1)^j\binom{N-1}{j}/2^{N-1}$ for $0\le j<N$. Its absolute integral over the grid is $1/N$. The two characteristic functions differ by $2^{1-N}(1-e^{iu/N})^N$. Putting the real part into the product-to-sum identity for $F$ bounds the hit-probability difference over $0\le L\le\ell\le\pi/2$ by $(1/4+2^{-N})(\ell/N)^N$. For $N=16$ the laws are $1/16$ apart while the hit probabilities differ by less than $2\times10^{-17}$ throughout the accessible angular range. For unrestricted split laws, the bound decays faster than every inverse power of $N$, excluding any uniform positive Hölder bound of $W_1$ in terms of the sup error of $F$ on this interval.

If actual positive zero ordinates may be reweighted at fixed clock rate $A$, there is also no uniform positive Hölder bound on the transport distance between ratio laws, with cost $|x-x'|$, in terms of the sup error of $F$ on the same interval. Choose $N+2$ actual heights. Assemble their conditional moments $1,\mathbb E[v^2\mid x],\ldots,\mathbb E[v^{2N}\mid x]$ as columns of a matrix. The positive and negative parts of a nonzero null vector normalize to probabilities with disjoint supports. The cosine Taylor remainder bounds the difference of their hit probabilities throughout the interval by $[(2\ell)^{2N+2}+4\ell^{2N+2}]/[4(2N+2)!]$. By the $O(\log T)$ remainder of the Riemann–von Mangoldt count, a sufficiently large fixed $D$ gives an ordinate in every sufficiently high $(T,T+D]$. Choose one in each interval $(3Dj,3Dj+D]$ for $j=N,\ldots,2N+1$. The heights are $O(N)$ and at least $2D$ apart. The ratio laws thus have $W_1\ge c_A/N^2$, while every fixed positive power of the factorial bound decays faster. This comparison allows freely reweighted frequencies. The book's full inverse-square clock prescribes all its weights. [Scale inversion and precision proofs](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324551132)

## Half-step errors on integral orbits and their Hopf readouts {#ou-native-half-step-pell-and-hopf-details}

**Cross-shell half-steps and orbits.** `MODEL` Fix the ordered quaternion frame $(1,i,j,k)$ and write $S(n)$ for the integer quaternions of squared norm $n$. A native bilateral gate takes $h_a,h_b\in\{(1,\pm1,\pm1,\pm1)\}$ and divides the four coordinates of $h_a q\bar h_b$ by four when all four divisions are exact. For comparisons across shells, take $Hq=(1+i)q$ along the $i$-axis.

`CERT` Exact enumeration of the 64 gate matrices above gives 32 integral matrices and 32 whose entries are all $\pm1/2$. Taking the group closures of the 32 integral matrices and all 64 matrices gives groups $G,J$ of orders $96,288$. The first contains left multiplication by $i$, and $HGH^{-1}\subseteq J$. The second preserves the same-parity sublattice of the even-coordinate-sum lattice and permutes the three nonzero quotient classes transitively. The replay uses these 64 gate matrices, the five generators $2e_1,2e_2,2e_3,2e_4,(1,1,1,1)$ of the same-parity sublattice, and representatives of the three parity classes. [Gate matrices, group closure and parity checks at comment body lines 60–63 and 93–116](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369382990)

`ARGUED` For $q\in S(p)$ with $p>3$ prime, the coordinate sum is odd, so only the integral gates are legal. On $S(2p)$ the sum is even, so all gates are legal. Iteration preserves the squared norm, and the inverse of each generator in a finite group can be realized by a positive power. Thus the two certified groups $G,J$ are the respective native word groups. Expanding gives $Hq=(w-x,w+x,y-z,y+z)=q+iq$ with $q\cdot iq=0$. Hence $Hq\in S(2p)$ and the squared normalized inner product is $\kappa(q,Hq)=1/2$. A second step gives $H^2q=2iq\in S(4p)$, so $\kappa(q,H^2q)=0$. Cancelling the common factor two gives $iq\in S(p)$ in the same orbit as $q$, since left multiplication by $i$ belongs to $G$.

`ARGUED` On $S(2p)$ exactly two coordinates are odd. Identifying the pair of odd positions with its complement gives three sections corresponding to the three nonzero quotient classes above. The section with $w\equiv x,\ y\equiv z\pmod2$ is exactly $HS(p)$, and the inverse of $H$ on it is $H^{\mathsf T}/2$. By the replay above, $J$ acts transitively on the three sections, and $HGH^{-1}$ preserves the first and has order $96$. The stabilizer of the first has order $288/3=96$ and hence equals $HGH^{-1}$. Thus $H$ induces a bijection between the two orbit sets. An orbit of $s$ signed integer points on $S(p)$ corresponds to an orbit of $3s$ signed integer points on $S(2p)$, with exactly $s$ in each section. [Group closure, sections and the inverse map](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369382990)

`CERT` The [classification of prime-shell endpoints](ch15-s05-s02-prime-octant-records.md#ou-prime-shell-gate-orbits) gives three signed orbits on $S(13)$. Enumerating all 336 signed points on $S(26)$ gives corresponding orbit sizes $144,96,96$. [Integer replay on both shells at comment body lines 79–90 and 119–128](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369382990)

**Precision of the two-plane readout.** `MODEL` On the known prime shell $S(p)$ with $p>3$, read the projective direction in each of the complementary coordinate planes $(w,x)$ and $(y,z)$. Each plane reports its null flag exactly. Each non-null direction can independently incur an angular error of at most $\varepsilon$.

`ARGUED` If different orbits yield exact reports with matching null flags, let $\delta_p$ be the minimum distance over such pairs. The distance takes the larger of the two projective angles, with a shared null channel contributing zero. The triangle inequality gives disjoint closed error regions for distinct orbits when $2\varepsilon<\delta_p$. When $2\varepsilon\ge\delta_p$, take a pair attaining the minimum and use a shortest-arc midpoint on each non-null channel. Both states can give this report, so guaranteed identification for every input holds exactly when $2\varepsilon<\delta_p$. [Angular distance and threshold argument](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369458099)

`CERT` Group all 112 signed points on $S(13)$ and all 352 on $S(43)$ by their integral-gate orbits. Comparing every pair of reports from distinct orbits with matching null flags on each shell gives $\sin^2\delta_{13}=1/2$ and $\sin^2\delta_{43}=1/1025$. On $S(43)$, the states $(5,4,1,1)$ and $(4,3,3,3)$ belong to different orbits. Their second directions coincide. Their first-plane vectors have determinant $-1$ and squared lengths $41$ and $25$, attaining the minimum distance $\delta_{43}$. [Exact angular distances and integer replay at comment body lines 39–86 and 90–100](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369458099)

We now fix a single integer shell and ask how close a native word can bring its endpoint fidelity to $1/2$.

**Approximating a half-step on an integral orbit.** `ARGUED` For a native word that passes the mod-$4$ test at every step, its integer initial and final states $X,Y$ have the same squared norm $N$. Each gate has two unit factors after normalization, and [quaternion squared norms multiply](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul). Writing $D=X\cdot Y$ gives

$$
\left|\kappa(X,Y)-\frac12\right|=\frac{|2D^2-N^2|}{2N^2}\ \ge\ \frac1{2N^2}.
$$

The numerator is a nonzero integer since $N>0$ and $\sqrt2$ is irrational. This bound holds for every word length from a fixed integer seed.

The lower bound is attained for infinitely many squared norms. Take the word $(1,26)$, which acts by $(w,x,y,z)\mapsto(x,w,z,y)$ and preserves the integer lattice at each step. For positive integers $p,q$ satisfying $p^2-2q^2=1$, let $X=(p,q,q,0)$. Then $Y=(q,p,0,q)$, $N=p^2+2q^2$ and $D=2pq$. The identity

$$
N^2-2D^2=(p^2-2q^2)^2=1
$$

gives error exactly $1/(2N^2)$. Starting at $(p,q)=(3,2)$, the update $(p,q)\mapsto(3p+4q,2p+3q)$ preserves the Pell equation and primitivity while $N$ grows without bound. Each seed uses the same two instructions.

A two-coordinate seed $X=a+bj$ gives a word with integral prefixes that approaches a half-step. Use the two gates with matching left and right trigrams $(+,-,-)$ and $(+,-,+)$, in that order, with addresses $14,910$. Direct quaternion multiplication gives $a+bj\mapsto a+bk\mapsto a-bj$. Both mod-$4$ tests pass. Here $N=a^2+b^2$ and $D=a^2-b^2$. The gap numerator factors as $|(D-2ab)(D+2ab)|$. Both factors are nonzero integers, and the larger absolute value is $|D|+2|ab|\ge N$, so the error in this seed family is at least $1/(2N)$.

Starting at $(a,b)=(2,1)$, iterate $(a,b)\mapsto(2a+b,a)$. Coprimality is preserved, and $D-2ab$ changes sign while its absolute value stays one. Since $D^2+4a^2b^2=N^2$,

$$
N\left|\kappa(X,Y)-\frac12\right|\ \longrightarrow\ \frac1{\sqrt2}.
$$

On any sequence in this seed family with $\kappa\to1/2$, both $|D|/N$ and $2|ab|/N$ tend to $1/\sqrt2$. The smaller factor has absolute value at least one, so the limiting constant is optimal. The optimal $N^{-1}$ order is for this fixed word and two-coordinate family. At the intermediate state the two segment fidelities are both $a^4/N^2$, while the unit tangents at the join pointing toward the starting and ending points have inner product $-b^2/(2a^2+b^2)$. The two-segment path thus has its own geometric readings as the endpoint comparison approaches a half-step.

**Hopf readouts of the half-step error.** `ARGUED` For the attaining family with word $(1,26)$, express both outputs in the common initial frame. The actual relative rotor is $r=\bar X Y/N=(D+i+Dk)/N$. For an oriented unit imaginary probe $e$, report the vector $H_e(r)=re\bar r$. Given a second unit rotor $u$, write $\bar u r=a+b$ with imaginary part $b$. Conjugation preserves the norm, so $\|H_e(r)-H_e(u)\|^2=4(\|b\|^2-(b\cdot e)^2)$. With a calibrated ideal axis $k$, take $u=(1+k)/\sqrt2$. Then $b=(i-j)/(\sqrt2 N)$, giving chords $\sqrt2/N,\sqrt2/N,2/N$ for $i,j,k$ and joint Euclidean chord $\sqrt6/N$ for $(i,k)$. Recording only $H_e(r)\cdot e$ gives deviations from the ideal of $1/N^2,-1/N^2,-2/N^2$ on the three axes.

If the ideal is specified only by fidelity $1/2$, its single-probe image is exactly the hemisphere $e\cdot z\ge0$. Write $u=w+v$ with imaginary part $v$. Then $H_e(u)\cdot e=2w^2-1+2(v\cdot e)^2$. Along the fiber of a report $z$, right rotation about $e$ varies the scalar component sinusoidally with amplitude $\sqrt{(1+e\cdot z)/2}$. Thus every direction in the hemisphere is attained with $w^2=1/2$. The actual reports on $i$ and $k$ each lie in the hemisphere. Axis $j$ gives an optimal single-probe separation because it minimizes $H_e(r)\cdot e$ at $-N^{-2}$. Its nearest point in the hemisphere is the normalized equatorial projection, at chord distance

$$
L_N=\sqrt{2\bigl(1-\sqrt{1-N^{-4}}\bigr)}\sim N^{-2}.
$$

With $(i,k)$ and one shared ideal rotor, the minimum joint chord also equals $L_N$. Its square is $4(\|b\|^2+b_j^2)$. Writing $r=w+v$, the absolute overlap with an ideal rotor is at most $(w+\|v\|)/\sqrt2$, attained by $u=(1+v/\|v\|)/\sqrt2$. Here $b$ is parallel to $v$ and $b_j=0$, attaining the bound. If each report may move within a closed ball in the ambient Euclidean space, guaranteed discrimination holds exactly when twice the error radius is strictly below the corresponding minimum chord. At equality the midpoint of the nearest reports is common to both candidates.

**Axis calibration and probe choice.** `ARGUED` With only the $k$ probe, suppose the ideal half-step axis $n$ makes an angle at most $\phi\in[0,\pi/2]$ with $k$. Its reports fill the spherical cap of polar radius $\beta=\arccos(\cos^2\phi)$. Indeed $u=(1+n)/\sqrt2$ gives $H_k(u)=n(n\cdot k)+n\times k$, with polar cosine $(n\cdot k)^2$. Rotating $n$ about $k$ at a fixed tilt sweeps the corresponding latitude. The actual report has polar angle $\alpha=2\arcsin(1/N)$. The shortest chord to the cap stays on its meridian and has length

$$
2\sin\!\left(\frac{\max(0,\alpha-\beta)}2\right).
$$

The first noiseless collision occurs at $\phi=\arcsin(\sqrt2/N)$. For $\phi=\gamma/N$ with fixed $\gamma\ge0$, the chord times $N$ tends to $\max(0,2-\sqrt2\gamma)$.

If the ideal axis is unknown and the two real orthogonal probes may be chosen for the specified actual endpoint, the largest minimum joint chord is $\sqrt2 L_N$. Write $r=w+v$, $s=\|v\|$, and $m=v/s$. For any probe pair with common unit normal $\ell$, the coaxial ideal rotor $(1+m)/\sqrt2$ makes the squared joint chord at most $8\|b\|^2=2L_N^2$. To attain this bound, choose $\ell=m$. For any ideal axis $n$, put $t=n\cdot m$. The expressions $a=(w+st)/\sqrt2$ and $b\cdot m=(s-wt)/\sqrt2$ give one quarter of the squared joint chord as

$$
1+\frac{s^2-w^2}{2}(1-t^2)-2ws t.
$$

Since $s>w>0$, the minimum occurs at $t=1$. One attaining pair is $j$ and $(Di-k)/\sqrt{1+D^2}$. These probes are chosen for the seed. For closed Euclidean error balls, the collision radius again equals half the corresponding minimum chord.

## Which positive scalar inputs admit both quarter-turn orders? {#ou-registered-quarter-turn-integer-words}

`MODEL` In the tangent frame of the rational right corner $t=m/n$, take primitive Gaussian legs $U=1+i$, $V=1+j$, $X=n+mi$, $Y=n+mj$, with $0<m<n$ coprime and $S=n^2+m^2$. A forward letter multiplies the integer quaternion state on the right. An inverse letter multiplies by the conjugate and divides by the squared norm, checking divisibility in all four coordinates. For a current state $\psi$, integer numerator $G$, positive denominator $p$ and next integer state $z$, one step means $\psi G=pz$. [The original integer right-step relation](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean#L25)

`ARGUED` In execution order the words are $A=U^{-1}VU$ and $B=Y^{-1}X^{-1}UVU^{-1}XY$. Their rational multipliers are $1-k$ and $1+v_B$. Indeed $UVU^{-1}=1+k$. Write $a=(n^2-m^2)/S$ and $b=2mn/S$. Under conjugation by $Y^{-1}X^{-1}$, the inverse $i$-axis turn sends $k$ to $b\,j+a\,k$ and the inverse $j$-axis turn sends this to $v_B=-ab\,i+b\,j+a^2k$. These right multipliers represent positive quarter turns about $v_A=-k$ and $v_B$ in the [registered tangent frame](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-signed-ordinate-quarter-turns). A nonzero spin representative $Q$ acts on a pure quaternion $u$ by $u\mapsto QuQ^{-1}$.

From a positive scalar state $D$, all prefixes in both $AB$ and $BA$ are integral exactly when $\operatorname{lcm}(2,S^2)$ divides $D$. The first prefix of $A$ has denominator two. The second prefix of $B$ has primitive numerator $(n^2,-mn,-mn,-m^2)$ and denominator $S^2$. Coprimality of $m,n$ gives $\gcd(n^2,m^2)=1$, so these prefixes force both divisibilities. Conversely suppose that $\operatorname{lcm}(2,S^2)\mid D$. All coordinates of the initial state are even, so $A$ executes from $D$. Since $S^2\mid D$, the first two letters of $B$ execute. The middle $UVU^{-1}$ has integral forward prefixes and full product $1+k$, and both remaining letters are integral. For $AB$, the final multiplier $1-k$ of $A$ gives an integer left factor on every subsequent prefix. For $BA$, the endpoint of $B$ on $D$ is

$$
\frac{D}{S^2}\bigl(S^2,-2mn(n^2-m^2),2mnS,(n^2-m^2)^2\bigr).
$$

When $S$ is odd, $D$ is even and $D/S^2$ is even. When $S$ is even both $m,n$ are odd and all four components inside the parentheses are even. Thus the first inverse in $A$ succeeds in both cases. For all these slopes, quaternion multiplication gives $D(AB-BA)=2Db(i+aj)$. Both endpoints have scalar part $D(1+a^2)>0$ and squared norm $4D^2$. Since $b>0$, their rays differ. At $t=1/2$ the minimum is $50$ and the endpoints of $AB,BA$ are $(68,16,64,-32)$ and $(68,-64,16,-32)$. Their squared norms are both $10{,}000$ and their rays differ. This minimum is for the two written words on scalar inputs. [Derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343998917) · [Integer replay on all 1,259 reduced slopes with denominator at most 64](https://github.com/the-omega-institute/trureturing-experiments/blob/5867565c1a1bb6768ff9ca7882c54875d938d82a/experiments/ch39-omega-research/replay/native-axis-order/registered-quarter-turn-guards.py) Run `python3 registered-quarter-turn-guards.py --max-denominator 64` from the program’s directory to check all 1,259 slopes.

## Recovering relative signed spin with one axial reading per pair {#ou-axial-paired-signed-spin}

`MODEL` Use a common registered waist tangent frame, with unit meridian $e$. Let $E$ project quaternions to the real plane $\operatorname{span}(1,e)$. Two repeatable routes give signed unit lifts $g_A,g_B$. Prepare $X=g_A m$ and $Y=g_B m$ on each paired trial with the same right phase $m=\exp(\kappa\tau\gamma e)$ for the zero $\rho=1/2+i\gamma$. The frozen critical-line input supplies this form of $\rho$ and the mark $m$ is unit. This preparation requires a common exposure and a signed coherent reference. Its law may depend on the preceding history. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Coherent prime-power calibration](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

`ARGUED` Write $r=g_A\bar g_B$. Pointwise, $X\overline{EY}=rY\overline{EY}$. Let $N$ and $D$ be the means of the two sides before multiplication by $r$, namely of $X\overline{EY}$ and $Y\overline{EY}$. Then

$$
N=rD,\qquad \Re D=\mathbb E|EY|^2.
$$

If the axial second moment is bounded below by $a>0$, $ND^{-1}$ gives the full relative lift, including its central sign. For bounded-length returns in a collar of width $h$, the transverse component of $g_B$ is $O(h)$. Right multiplication by $m$ preserves both the axial plane and its orthogonal complement, so $|EY|^2=1-O(h^2)$ on every trial. The cancellation takes place before averaging over the retained zero.

For a signed binary measurement with expectation $\Re(cq)$, use four calibrated controls. Take the identity, a fixed small axial rotation, and two rotations of angles comparable to $h$ around independent transverse axes. Choose rational unit Cayley lifts in the plus congruence class. In the ordered clock construction above, a small selected lift $r_0$ is the square of either unit lift of $1+r_0$, and the reflected root path has the inverse signed lift. The chosen blocks therefore give $r_0$ and the neutral blocks give $+1$ on the common ordered clock. The four real rows have an inverse of norm $O(h^{-1})$. The first two recover the axial coordinates with a bounded inverse. Selecting a row uniformly and multiplying the signed outcome by its inverse column and the number of rows gives an unbiased full-quaternion estimate bounded by $C/h$, or an unbiased axial estimate bounded by $C$ when using only the first two rows.

The four controls admit an explicit 18-leg menu. For a desired Cayley parameter $t$ along one coordinate axis, choose a horizontal coordinate unit $z_0$ perpendicular to it. Pick a small fixed $\lambda\in GR$ with $\lambda/G$ a unit in $R$, and set $p=\lambda z_0$, $q=-p\times t/\lambda^2$. Here $p,q\in GR^3$, $p\cdot q=0$ and $p\times q=t$. The triangle through $n(p),n(q)$ realizes the signed lift of $1+t$ with positive real part. Its reflection in the plane perpendicular to $z_0$ replaces $p$ by $-p$ and keeps $q$, giving the inverse lift. Use one six-leg block per nonidentity control, choosing either two passes of the triangle or the triangle and its reflection. All four settings use the same three first passes and the same ordered clocks in the second passes. The mixed triangle's nonzero latitude is $O(|t|/\lambda)$, so a sufficiently small transverse coefficient of $h$ keeps its whole block in the collar. The fixed 64 addresses can select among these schedules. The exact bilateral factors are those of the rational normal vertices.

For $N$, multiply a full estimate from the first route by the conjugate of an axial estimate from the second. For $D$, take both estimates from the second route. Each product needs conditionally independent reads under the same prepared phase. Choose between these two products independently at each trial and weight by the inverse assignment probability, or use independent copies at the same exposure. Each product is bounded by $C/h$. Bounded martingale concentration gives coordinate errors $O(h^{-1}\sqrt{\log(1/\delta)/n})$ after $n$ trials with failure probability at most $\delta$. This also covers a changing history when the relative route lift stays fixed and the average conditional axial second moment remains at least $a$. When both estimation errors are below $a/2$, the ratio satisfies

$$
|\widehat N\widehat D^{-1}-r|\le\frac{2}{a}\bigl(|\widehat N-N|+|\widehat D-D|\bigr).
$$

In the axial RH preparation, $a$ can be fixed as $h$ decreases, giving $O(h^{-2}\varepsilon^{-2}\log(1/\delta))$ trials for signed-spin error $\varepsilon$. If the arms receive different axial phases $m_A,m_B$, write $z=Eg_B$. Then the pointwise denominator is $g_B\bar z$ and the numerator is $g_A m_A\bar m_B\bar z$. With the same retained weights in the two means, the exact mean ratio is $g_A\mathbb E[m_A\bar m_B]\bar g_B$. The bias in quaternion norm is $|\mathbb E[m_A\bar m_B]-1|$. Its vanishing requires equality of the signed phases almost surely under the retained weighting, because $1-\Re(m_A\bar m_B)$ is nonnegative and vanishes only at phase agreement. This includes agreement modulo the period of a retained ordinate.

### Reading an endpoint sign from a cycle of projectors {#ou-projector-cycle-signed-clock}

Represent the ray of each real unit spinor $q_i$ by $P_i=q_iq_i^{\mathsf T}$. Expanding the ordered matrix product gives

$$
\operatorname{tr}(P_{i_0}\cdots P_{i_m})
=\left(\prod_{k=0}^{m-1}\langle q_{i_k},q_{i_{k+1}}\rangle\right)
\langle q_{i_m},q_{i_0}\rangle.
$$

Each vertex sign occurs twice, so the trace is unchanged by flipping any spinor. Choose the lift with positive edges along a calibrated tree of nonzero overlaps. The choice at the root leaves one overall sign. If the apparatus reads the ordered cycle trace, dividing by the calibrated path product gives the signed closing chord in this lift. A zero overlap on the path removes its ability to distinguish the chord sign.

With exact path overlaps and trace error at most $\varepsilon$, division amplifies the error to $\varepsilon/A$, where $A$ is the product of absolute path overlaps. When every available path has the same trace error bound, the path maximizing $A$ is a shortest path with edge costs $-\log|\langle q_i,q_j\rangle|$. A reported trace of absolute value greater than $\varepsilon$ confines the true trace to one sign.

For two acute legs of lengths $a,b$ in the positive lift, the feasible signed direct overlaps fill $[\cos(a+b),\cos(a-b)]$. A positive absolute overlap $r$ admits both signs exactly when $r\le-\cos(a+b)$. If the direct projective clock agrees with the segmented clock, then $r=\cos a\cos b$. The signs give tangent inner products $0$ and $2\cot a\cot b$, with the second feasible exactly when $2\cot a\cot b\le1$. For equal legs the critical angle is $\arccos(1/\sqrt3)$.

For example, take both legs of length $\pi/3$. Two routes can give signed direct overlaps $+1/4$ and $-1/4$. The segmented clock and direct projective clock agree on both routes, and the three-projector traces are $+1/16$ and $-1/16$. With trace error strictly below $1/16$ in the same units, the two report intervals are disjoint and the right-angled route can be identified.

## Divisor tests under a finite height limit {#ou-hurwitz-height-cap-proof}

`MODEL / ARGUED` Let $I_X$ be the squarefree products in the height experiment and put $w(n)=2^{\omega(n)}$. For a signed difference $\mu$ of two input laws, set $F(t)=\sum_{n\in I_X:t\mid n}\mu(n)$, so $F(1)=0$. The inverse is $(JF)(s)=\sum_{s\mid t}(-1)^{\omega(t/s)}F(t)$, since the divisor family is closed downward. Fixing the common unit and observer seed turns all feasible prefixes into nested divisibility requirements. Subtracting successive survival masses and counting the terminal cell gives the chain formula from the one-run experiment. Any divisibility chain $t_1\mid\cdots\mid t_j$ is realized using the successive scalar instructions $1/t_1,t_1/t_2,\ldots,t_{j-1}/t_j$. Thus the largest half-variation of $0,F(t_1),\ldots,F(t_j),0$, denoted $D(F)$, equals the optimal transcript distance. In particular $|F(t)|\le D(F)$. [One-run model and the height cap](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-cap)

For disjoint laws $\|JF\|_1=2$. Each term $F(t)$ can contribute to $w(t)$ divisors. Hence $2\le D(F)(A_b(X)-1)$, since $F(1)$ is the total signed mass and vanishes. For the opposite bound take the antichain $\mathcal A=I_X\cap(X/p_*,X]$ with total weight $W$. Given $t\in\mathcal A$ chosen with probability $w(t)/W$, the even and odd subset laws give equal survival mass at any proper subproduct by toggling a spare factor. The difference at $t$ is $(-1)^{\omega(t)}2/W$. A chain meets at most one of these nonzero entries, and scalar division by any member attains distance $2/W$. This also applies to any nonempty antichain of nontrivial products.

The exact inverse norm is the weighted width of the underlying downset $D$. Give each support $S$ weight $2^{|S|}$ and let $W(D)$ be the maximum weight of an antichain. For the operator norm let $F$ be any real function on $D$, with its value at the empty support free. The two zeros appended to a chain lie outside $D$. Start at the first of them and assume $D(F)\le1$. For a chain ending at $T$, its total positive increment minus its total negative decrement is $F(T)$. Thus the separate maxima $P(T)$ and $N(T)$ of these two totals also satisfy $P(T)-N(T)=F(T)$. Both functions increase under inclusion. Closing the chain back to zero bounds each by one. Thresholding $P$ and $N$ at the same uniform point of $[0,1]$ represents $F$ as an average of differences of upper-set indicators. Convexity of the inverse norm reduces the bound to one such difference. Its positive and negative sets are each order-convex (they contain every interval between their members), and no member of one sign is comparable with a member of the other.

Treat the supports of each sign separately. For a support $S$, form one copy $(S,R)$ per subset $R\subseteq S$. Each coordinate may be absent, present unmarked, or present marked. Order absence below either kind of presence, leaving the two kinds of presence incomparable. The copies of an order-convex set of supports form an order-convex set under this order. The copy $(S,R)$ contributes $(-1)^{|S|-|R|}F(S)$ to the inverse coordinate $R$. Process the coordinates in a fixed order. When two surviving copies differ only in the current coordinate, with one absent and one present unmarked, delete both. They have opposite signs at the same $R$.

To see what remains, fix a prefix of processed coordinates. Before treating the next coordinate, the remaining set in this prefix is order-convex and unchanged under interchanging the two kinds of presence in any unprocessed coordinate. Denote its absent slice by $A$ and each of its present slices by $B$. After deletion the three slices are $A\setminus B$, $B\setminus A$ and $B$. They are still order-convex. Indeed, if $x\le y\le z$ with $x,z\in A\setminus B$ and $y\in B$, the unmarked-present copy of $x$ lies between the absent copy of $x$ and the unmarked-present copy of $y$. This would put $x$ in $B$. If $x,z\in B\setminus A$ and $y\in A$, the absent copy of $z$ lies between the absent copy of $y$ and the unmarked-present copy of $z$, forcing $z\in A$. Convexity of $A$ and $B$ accounts for the other cases. Moreover an absent survivor at $x$ cannot lie below a present survivor at $y$. For $x\le y$ the original unmarked-present copy of $y$ would force the unmarked-present copy of $x$, so $x$ would have been paired. Later coordinates retain their marking symmetry. Inducting on prefixes now shows that two final survivors cannot be comparable, since their first differing coordinate would have to go from absence to presence. The survivors of opposite signs are also incomparable.

The strict Lean experiment proves this last combinatorial step in arbitrary finite dimension. For a cell invariant under erasing the marks and convex on order intervals, `Omega.MarkedCancellation.remainingAntichain` says that two comparable survivors are equal. A fresh-kernel replay on the strict OmegaInit backend of this root and the four roots for residual slice convexity, cross-slice incomparability, marking symmetry and joining fiber antichains covered 62 transitive declarations with zero axioms. The inverse norm, probability normalization and height limit use the written arguments here. [Loning, trureturing-experiments, `OmegaMarkedCancellation.lean`, theorem `remainingAntichain`](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkedCancellation.lean#L150) · [Five replay roots and kernel entry point](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkedCancellation.lean)

Choose one binary mark for each prime and use it on every support. Among the survivors of either sign, `selectedSupports` proves that comparable canonical supports selected by this assignment are equal, under the interval convexity and marking invariance used above. The opposite signs have incomparable supports. For a decorated copy with $k$ present coordinates out of $n$, `completionCount` and `indicatorSelects` count the assignments selecting it. Each absent coordinate doubles the count and each present coordinate fixes its mark, giving $2^{n-k}$ assignments. A fresh-kernel replay on the strict OmegaInit backend of these three roots covers 110 transitive declarations with zero axioms. [Loning, trureturing-experiments, `OmegaConsistentMarks.lean`, projection and completion counts](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/OmegaConsistentMarks.lean) · [Three replay roots](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/ReplayConsistentMarks.lean) · [Projection replay result](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331368960)

For any finite list of decorated copies, sum the selected weights over all $2^n$ assignments. Each listed copy contributes $2^k2^{n-k}=2^n$, counting repetitions with multiplicity. Thus the sum equals $2^n$ times the list length. The strict theorems `sumSelectedWeight` and `lengthLeOfSelectedWeight` give this identity and its consequence that a uniform bound on the selected weight bounds the length. Their two-root replay on the strict OmegaInit backend covers 161 transitive declarations with zero axioms. Here list each survivor once. For a given assignment there is at most one selected decoration per support, and their supports form an antichain in $D$. Their combined weight is at most $W(D)$, giving the same bound on the number of survivors. The signed cancellations then yield $\|JF\|_1\le W(D)$. [Loning, trureturing-experiments, `OmegaMarkAveraging.lean`, finite identity and length bound](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkAveraging.lean) · [Two replay roots](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkAveraging.lean) · [Averaging replay result](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331614787)

For equality, set $F(S)=(-1)^{|S|}$ on a maximum-weight antichain and zero elsewhere. Each chain sees at most one nonzero entry, while the terms at any inverse coordinate $R$ all have sign $(-1)^{|R|}$. Thus $\|JF\|_1=W(D)$. As soon as $D$ contains a nonempty support, a singleton of weight two beats the empty support of weight one, so a maximizing antichain omits the empty support. Then $F(\varnothing)=0$ and the positive and negative inverse masses each total $W(D)/2$. Normalizing yields two disjoint laws at distance $2/W(D)$. The constraint $F(\varnothing)=0$ is the zero total mass condition. Excluding the baseline height from the preparations would impose the additional constraint $(JF)(\varnothing)=0$. For example, on one prime $p$, the values $F(\varnothing)=0$ and $F(\{p\})=-1$ yield inverse masses $(JF)(\varnothing)=1$ and $(JF)(\{p\})=-1$. A one-point family admits no disjoint pair. [General downset theorem and pairing argument](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330586350)

`ARGUED` To exclude the baseline, form all $f=\mathrm{1}_U-\mathrm{1}_V$ for upper sets omitting the empty support. Write $z_f=(Jf)(\varnothing)$ and let $v_f$ collect the remaining inverse coordinates. The exact norm is the largest $\ell^1$ norm of $v_f$ with $z_f=0$, or of $((-z_g)v_f+z_fv_g)/(z_f-z_g)$ with $z_f>0>z_g$. Indeed the chain unit ball at $F(\varnothing)=0$ is the convex hull of these upper-set differences. Intersecting with $(JF)(\varnothing)=0$ gives the individual points and the two-point mixtures in the formula. Denote the maximum by $W^\varnothing(D)$. For at least two nonempty supports, the optimal transcript distance is $2/W^\varnothing(D)$.

### Exponent downsets with repeated prime factors {#ou-hurwitz-height-power-proof}

`MODEL` Fix distinct primes $b,p_1,\ldots,p_k\equiv1\pmod4$. Let the allowed exponent vectors form a finite nonempty downset $B\subseteq\mathbb Z_{\ge0}^k$ in coordinate order, including $x=0$. For example, a bound on $d=b\prod_i p_i^{x_i}$ defines such a downset. At total half-angle $\pi/4$, prepare the common-shell vector $2d^2u$, where the Hurwitz unit $u$ is fixed or sampled independently of $x$ from the same law in both populations. The two populations can have arbitrary joint exponent laws $P,Q$ on $B$. With an independent random seed, the observer chooses labelled nonzero rational quaternion right multipliers using the normalized Hopf images and past guard outcomes. A guard passes when all four resulting coordinates are integers. The run ends at the first failure or at a voluntary stop. The instruction set includes scalar division. [Common-shell first-failure experiment](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-stopped-height-parity) · [Single-step determinism of the four-coordinate guard](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic)

`ARGUED` Fix $u$ and the seed. Along the path of successes the formal state after step $j$ is $d^2v_j$, with $v_j=2uC_1\cdots C_j$ for the chosen multipliers $C_i$. The reading $q\mathbf i\bar q/\|q\|^2$ is invariant under positive scaling, so the instructions and readings on this path are fixed. Let $L_j$ be the least common multiple of all reduced coordinate denominators through step $j$. The prefix passes exactly when $L_j\mid d^2$. At $p_i$ this requires $x_i\ge s_{j,i}=\lceil v_{p_i}(L_j)/2\rceil$. All other primes test the common factor $b^2$. The feasible $s_j$ are nondecreasing. For example, multiplying by $1/13$ three times makes the threshold on the exponent of $13$ take the successive values $1,1,2$. Using $1/13^2$ raises the threshold by one at each step because the coordinate gcd of $2u$ is $1$ or $2$. [Geometric setup for the normalized Hopf projection and quaternion guards](https://github.com/the-omega-institute/trureturing-books/blob/2d8e1fa9c58ec55882ff80e066bf8cb1e608b9fc/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

Put $\mu=P-Q$ and $F(s)=\sum_{x\in B,\ x\ge s}\mu(x)$. The signed mass of each first-failure outcome is the difference of consecutive $F$ values. The terminal record takes the $F$ value at the last feasible prefix. Let $D(F)$ be the maximum half-variation of the chain values with a zero at each end. Refining a chain can only increase its variation, and averaging over the common unit and seed preserves the upper bound. Conversely, follow a saturated chain by multiplying by $1/p_i^2$ whenever coordinate $i$ increases. This realizes the same chain for every unit. The stopping indices reveal the corresponding differences, so the best record distance is exactly $D(F)$. The finite argument uses the homogeneity of the image and exact divisibility. Readouts from actual zeros and comparisons of physical time require their own preparation or calibration.

Write $|x|=\sum_i x_i$ for rank and extend $F$ by zero outside $B$. Taking adjacent differences and telescoping along each coordinate gives the upper Möbius inversion

$$
(JF)(x)=\sum_{\varepsilon\in\{0,1\}^k}(-1)^{|\varepsilon|}F(x+\varepsilon)=\mu(x).
$$

The column at $y$ contributes at positions $x=y-\varepsilon$. There are two marks at each positive coordinate and one at each zero, so the absolute column weight is $w(y)=2^{\#\{i:y_i>0\}}$. Let $W(B)$ be the maximum total weight of an antichain, a collection of pairwise incomparable exponent vectors. Use the common threshold construction above. Along any chain ending at $y$, the accumulated rise minus the accumulated fall is $F(y)$. Their respective maxima $U(y),V(y)$ therefore satisfy $U-V=F$. Extending chains makes both nondecreasing, and closing them back to zero bounds both by $D(F)$. Integrating $\mathbf 1_{U>t}-\mathbf 1_{V>t}$ over $[0,D(F)]$ gives $F$. At each threshold call this difference of upper-set indicators $g$. Each sign class contains every order interval between its members, and opposite signs are incomparable.

For each support point $y$ of a given sign, list the copies $(y,\varepsilon)$ with legal marks $\varepsilon\le y$. Process the coordinates in a fixed order. In coordinate $i$, delete both members of a surviving pair that agrees in all other exponents and marks and has $(a,0)$ and $(a+1,1)$ in coordinate $i$. A given copy can be in at most one such pair. Their contributions have opposite signs at the same inverse position $y-\varepsilon$.

Fix a prefix of processed exponents and marks, and let $A_a$ be the slice of remaining coordinates at current exponent $a$. By induction the surviving support is order-convex in the unprocessed coordinates and allows every legal unprocessed mark. After cancellation, the slices with current marks $0$ and $1$ are $A_a\setminus A_{a+1}$ and $A_a\setminus A_{a-1}$, respectively, with the second slice available only at $a\ge1$. These slices are still order-convex. If a point between two members of the first difference lies in $A_{a+1}$, lift its current exponent by one. The interval from the original lower endpoint to this lifted point forces the lower endpoint's remaining coordinates into $A_{a+1}$. For the second difference, lowering the intermediate point and using the upper endpoint gives the corresponding contradiction. Pairing leaves all legal later marks available, which closes the induction.

Choose one binary mark per coordinate and use it wherever that coordinate has positive exponent. At zero use the sole legal mark. If two selected supports of the same sign are comparable, take their first differing coordinate, with exponents $a<a'$. Their prefixes agree before this coordinate is processed. With common mark $0$, raising the smaller support's current exponent by one stays inside the original order interval, so its copy was paired. With common mark $1$, lowering the larger support by one gives a partner, including when $a=0$. Opposite signs were already incomparable. Each common assignment therefore selects an antichain.

For a uniformly random assignment, each surviving copy is selected with probability $1/w(y)$. The expected weight of the selected antichain equals the number of surviving copies and is at most $W(B)$. The inverse absolute mass is bounded by this number. Integrating over the thresholds gives $\|JF\|_1\le W(B)D(F)$. If $B$ contains at least two points, any nonzero point has weight at least two, so a maximum-weight antichain $\mathcal A$ omits the origin. Set $F(y)=(-1)^{|y|}$ on $\mathcal A$ and zero elsewhere. Then $D(F)=1$, and at each inverse position $x$ all contributions have sign $(-1)^{|x|}$. Hence $\|JF\|_1=W(B)$. Its total signed mass is $F(0)=0$, so dividing the positive and negative parts by $W(B)/2$ gives disjoint height laws whose best record distance is $2/W(B)$. For arbitrary laws the lower bound follows from $\|JF\|_1=2\,\mathrm{TV}(P,Q)$. With just one allowed state the record distance is zero, and there is no disjoint pair.

### The heaviest rank of a full exponent box {#ou-hurwitz-height-power-box}

In the full box $B=\prod_i\{0,\ldots,m_i\}$, the total weight $c_r$ at rank $r$ is the coefficient of $t^r$ in $\prod_i(1+2\sum_{a=1}^{m_i}t^a)$. To prove $W(B)=\max_r c_r$, construct a random saturated chain that samples each rank in proportion to $w(y)$. A chain hits an antichain at most once, giving $\sum_{y\in\mathcal A}w(y)/c_{|y|}\le1$. This bounds its total weight, and a whole rank attains the bound.

The coordinate weight sequences $(1,2,\ldots,2)$ have contiguous support and are log-concave. Finite convolution preserves both properties. For log-concavity, form the Toeplitz matrix $T_{ab}=f(b-a)$ of a sequence $f$ extended by zero. Each two-by-two minor is nonnegative. If the off-diagonal product is positive, the two diagonal indices are between the off-diagonal indices, and multiplying the nonincreasing adjacent ratios compares the products. If the off-diagonal product vanishes, the inequality holds directly. Matrix multiplication gives convolution. The two-by-two Cauchy–Binet formula preserves nonnegative minors and in particular gives adjacent log-concavity for the convolution.

Sampling rank $r$ by weight gives first-coordinate mass at $a$ proportional to $w_1(a)H(r-a)$, where $w_1(0)=1$, $w_1(a)=2$ for $1\le a\le m_1$, and $H$ is the convolution of the remaining coordinate weights. Call the first coordinates of the two ranks $X_r,X_{r+1}$. On the common support, the ratio $\Pr(X_{r+1}=a)/\Pr(X_r=a)$ is nondecreasing in $a$, by the ratios $H(r+1-a)/H(r-a)$. The shifted ratio $\Pr(X_{r+1}=a+1)/\Pr(X_r=a)$ is nonincreasing by the ratios $w_1(a+1)/w_1(a)$. In the first comparison the support endpoints can only move right. In the second, shifting the new rank left by one makes the endpoints move left or stay fixed. Each probability ratio thus crosses $1$ at most once, and the zeros outside the shared support follow the same ordering. This gives the stochastic order $X_r\le_{\mathrm{st}}X_{r+1}\le_{\mathrm{st}}X_r+1$. Using the same uniform quantile makes the first coordinate stay fixed or increase by one.

When the first coordinate stays fixed, the conditional rank of the remaining coordinates increases by one, so apply the same coupling recursively. When the first coordinate increases by one, the remaining rank stays fixed, so use a single weighted sample for both. With one coordinate, rank fixes the coordinate and the recursion ends. Starting at zero and using these adjacent-rank couplings as transitions gives the desired chain.

For a box with at least two points, this width also gives the inverse $\ell^1$ diameter of the indicators of downsets containing the origin. Each difference of two such indicators has at most one nonzero interval on any chain, so $D(F)\le1$. For a heaviest rank $r>0$, the downsets $\{|y|\le r\}$ and $\{|y|\le r-1\}$ differ by the rank indicator, attaining $c_r$.

Take $b=5$ and the five repeatable primes $13,17,29,37,41$. The table follows by starting with $c^{(0)}_r=\mathbf 1_{r=0}$ and iterating $c^{(j)}_r=c^{(j-1)}_r+2\sum_{a=1}^{m_j}c^{(j-1)}_{r-a}$, with out-of-range coefficients set to zero.

| Common cap | Heaviest rank $r$ | $c_{r-1},c_r,c_{r+1}$ | Each signed part's mass | Minimum best record distance |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 6 | $592,720,640$ | 360 | $1/360$ |
| 3 | 9 | $2720,2800,2432$ | 1400 | $1/1400$ |

The integer matching method below gives an independent check. Connect the left vertex for $x$ to the right vertex for $y$ whenever $x<y$, using vertex capacities $w$ on both sides. The two total weights are $3125$ and $16807$, and the maximum flows are $2405$ and $14007$, respectively. Subtracting gives the widths in the table. [Finite calculations for both five-prime boxes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330868214)

To reproduce the two preparations, take $F=\mathbf 1_{|y|=r}$. At each $x$, count the $\varepsilon\in\{0,1\}^5$ with $x+\varepsilon$ in the box and $|x+\varepsilon|=r$, then multiply the count by $(-1)^{r-|x|}$ to obtain $(JF)(x)$. Normalize its positive part and the magnitude of its negative part by the masses in the table. When the scalar instructions follow a maximal chain from the origin to the top of the full box, the survival probability under $P$ minus that under $Q$ is $2/c_r$ after step $r$ and zero after every other step. Thus the first-failure differences at steps $r$ and $r+1$ are $-2/c_r$ and $+2/c_r$, respectively. The scalar instructions reproduce this distance step by step. If the schedule instead stops voluntarily after passing step $r$, the positive difference appears in the voluntary-stop record. If the schedule calls for a voluntary stop before step $r$, the two record laws agree.

A product cap uses $W(B)$. For example, take optional primes $13,17,29,1009$, cap their exponents at $1$, and require $d/b\le6409$. The allowed supports are all subsets of the first three primes and the singleton $1009$. The heaviest whole rank has weight $12$, while the three pair products and $1009$ form an antichain of weight $14$. The three-coordinate box has width $12$, and the isolated $1009$ adds two, giving $W(B)=14$. The minimum best record distance is $1/7$.

### Height caps for squarefree products {#ou-hurwitz-squarefree-height-count}

For a family with no triple and at least one vertex, $2/W(D)$ reduces to $1/(2e+v_0)$, where $e$ counts edges and $v_0$ counts isolated vertices. For $b=5$ this graph case covers $13\le X<6409$ and gives $1/615$ at $X=6408$. [Loning, trureturing-experiments, `hurwitz-height-cap.py`, module entry point `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-height-cap.py)

The weight count admits an elementary error estimate. Let $\chi_{-4}$ be the nonprincipal Dirichlet character modulo four and write $z_p=p^{-s}$. Its Dirichlet series is $\zeta(s)L(s,\chi_{-4})G_b(s)$, where

$$
G_b(s)=(1-z_2)(1-z_b)^2
\prod_{p\equiv1\ (4),\ p\ne b}(1-3z_p^2+2z_p^3)
\prod_{p\equiv3\ (4)}(1-z_p^2).
$$

The coefficients $g(d)$ of $G_b$ satisfy $\sum_d |g(d)|d^{-\sigma}<\infty$ for $\sigma>1/2$, and $G_b(1)>0$ by the positive convergent product. The coefficient of $\zeta L$ is $r_2(n)/4$, where $r_2$ counts ordered, signed representations by two squares. Counting unit squares at the boundary of a disk gives $\sum_{n\le y}r_2(n)/4=(\pi/4)y+O(\sqrt y)$. In convolution, the disk error costs $O(\sqrt X\sum_{d\le X}|g(d)|/\sqrt d)$ and the main-term tail costs $O(X\sum_{d>X}|g(d)|/d)$. Both are $O_{b,\sigma}(X^\sigma)$ for $1/2<\sigma<1$. Thus $A_b(X)=C_bX+O_{b,\varepsilon}(X^{1/2+\varepsilon})$, $C_b=(\pi/4)G_b(1)>0$. The crude endpoint ratio is $p_*/(p_*-1)$. [NIST Digital Library of Mathematical Functions, §27.13, Jacobi's identity (27.13.7)](https://dlmf.nist.gov/27.13.E7)

For any fixed baseline $b$ the normalized widths actually converge. For an integer $q>1$, restrict the supports to products $X/q<n\le X$, and write $W_q(X)$ for their weighted width. Deleting everything else costs at most $A_b(X/q)$ in weight. Comparable products in the retained band have quotient strictly less than $q$, so their prime factors at least $q$ coincide. Partition the band by this common large-prime part $m$. Inside a block write $n=md$ with $d$ ranging over products of eligible primes below $q$. Define $g_q(t)$ as the maximum weight on an antichain of such $d$ in $(t/q,t]$, with value zero for an empty band. Distinct blocks contain no comparable elements, so their optimal weights add.

$$
W_q(X)=\sum_m 2^{\omega(m)}g_q(X/m),\qquad
L_q=\lim_{X\to\infty}\frac{W_q(X)}{C_bX}
=\prod_{p<q,\ p\ \mathrm{eligible}}(1+2/p)^{-1}\sum_t\frac{\Delta g_q(t)}{t}.
$$

The jump sum is finite. It follows from the height count with the finitely many primes below $q$ removed, by expanding $g_q$ in indicators of thresholds. Thus $L_q$ bounds the normalized liminf of $W(D_X)$ from below, and $L_q+1/q$ bounds its limsup from above. Since $q$ can be arbitrarily large, the limit $\kappa_b$ exists and $0\le\kappa_b-L_q\le1/q$. It is positive because all products in the top band $(X/p_*,X]$ are incomparable, with normalized weight tending to $1-1/p_*$. Together with the exact inverse norm this proves $X d_b(X)\to2/(C_b\kappa_b)$.

For $b=5$ and $X\ge13$, write $M(X)=W(D_X)$, so $d_5(X)=2/M(X)$. Let $P$ comprise the eligible primes below $q$, $B$ their subset products, and $c(t)$ the unrestricted width of $B\cap[1,t]$. The inverse-norm theorem identifies $c(t)$ with the largest inverse mass at local chain norm at most one, with the local bottom free. It corresponds to the value $F(m)$ in a block with large-prime part $m$. Write $g(t)=g_q(t)$ for the width on $B\cap(t/q,t]$. The band antichains give the lower bound. Restricting any global antichain to each whole block gives the upper bound. Thus $\sum_m w(m)g(X/m)\le M(X)\le\sum_m w(m)c(X/m)$. For either step function $h=g,c$, the jump formula above gives coefficient $K\sum_v\Delta h(v)/v$ in units of $C_5X$, with $K=\prod_{p\in P}p/(p+2)$. The breakpoints lie in $B$ for $c$ and $B\cup qB$ for $g$. The strict lower edge $t/q$ is excluded.

| $P$ | $q$ | Upper coefficient from $c$ | Lower coefficient from $g$ | Ratio of endpoints |
| --- | ---: | ---: | ---: | ---: |
| $13,17,29,37$ | 41 | $319108/344565$ | $2164/2337$ | $3270857/3270345$ |
| $13,17,29,37,41$ | 53 | $1524604/1646255$ | $13988/15105$ | $60603009/60599513$ |

Taking reciprocals in $d_5=2/M$ converts the upper coefficient into the lower distance bound. At the first allowed triple the four-prime bounds coincide at $M(6409)=1230$. At $X=9061$ they give $1728\le M(9061)\le1732$. All 183 feasible pairs and the 500 primes belonging to no feasible pair form an antichain of weight $4\cdot183+2\cdot500=1732$, attaining the upper bound. [Four-prime enumeration and finite bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329584537) · [Loning, trureturing-experiments, `hurwitz-four-prime-cap.py`, module entry point `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-four-prime-cap.py)

On five labelled coordinates a separate finite enumeration found equality between the local inverse norm and the unrestricted maximum antichain weight on all 7,581 downsets, including the empty one. The 210 representatives under permutations cover all 7,581. The band restriction matters even for this finite computation. At $t=11713$ the unrestricted weight and local norm are 40, while the band weight is 36. [Five-prime proof and exact coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329705241) · [Loning, trureturing-experiments, C++17 `hurwitz-five-prime-cap.cpp`, `main`](https://github.com/the-omega-institute/trureturing-experiments/blob/94609f50a9e496341fed76c5ae51edc64d875634/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-five-prime-cap.cpp)

For $b=5$, take $q=97$ and the nine eligible primes $13,17,29,37,41,53,61,73,89$ below it. The combined grid $B\cup97B$ contains 1,024 distinct cutoffs. To find a local weighted width, replace each support $S$ by $2^{|S|}$ incomparable copies, putting all copies of a strict subface below all copies of the larger face. Dilworth's theorem and bipartite matching give the width as the total weight minus the largest matching. Compressing equal copies gives vertex capacities $2^{|S|}$ with inclusion edges of sufficient capacity. The resulting exact endpoints for $\kappa_5$ are $88731700/95812041$ and $9833118193676/10617727404375$. Using $q=90$ instead gives lower endpoint $14359588/15505425$. [R. P. Dilworth, *A Decomposition Theorem for Partially Ordered Sets* (1950)](https://doi.org/10.2307/1969503) · [Loning, trureturing-experiments, C++17 `hurwitz-antichain-width.cpp`, `main`](https://github.com/the-omega-institute/trureturing-experiments/blob/f638cb55a4f51e622d6b7700a2f103c2112dd44f/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-antichain-width.cpp)

`CERT` With $q=53$, the same exact matching calculation gives $\kappa_{13}\in[5932/7049,5819540/6914271]$ and $\kappa_{17}\in[932/1113,14516/17329]$. Both calculations use the strict lower edge of the band.

### How fast does the height law approach its limit? {#ou-hurwitz-height-rate-proof}

Write $W_b(X)=W(D_X)$ and $K_b=C_b\kappa_b>0$. The two limits above follow from the same bound, uniform in the cutoff used to form the prime blocks. Take an integer $q\ge2$. Let $E$ be the eligible primes below $q$, and write $n=ms$ with $s$ supported on $E$ and $m$ free of $E$. For $t=X/m$, let $h(t)$ be the full local width on $s\le t$ and $g(t)$ the band width on $t/q<s\le t$. The sums $S_H(X)=\sum_m w(m)H(X/m)$, for $H=g,h$, bracket $W_b(X)$. Restoring the removed elements of a block increases its width by at most their weight. Thus $0\le S_h(X)-S_g(X)\le A_b(X/q)$. For each fixed $q$ the limiting coefficients $k_H(q)=\lim_{Y\to\infty}S_H(Y)/Y$ bracket $K_b$ and differ by at most $C_b/q$. This holds for every integer $q$.

Let $R_E(t)=\sum_{m\le t}w(m)$ over the rough factors just defined. Its Dirichlet series is $\zeta(z)L(z,\chi_{-4})G_E(z)$. With $v=p^{-z}$, the factors of $G_E$ are $1-v$ at $2$, $1-v^2$ at the primes $3\bmod4$, $(1-v)^2$ at $b$ and the primes of $E$, and $1-3v^2+2v^3$ at the remaining split primes. Write $G_E(z)=\sum_n a_E(n)n^{-z}$. For $3/4\le\sigma<1$ the absolute coefficient sum satisfies

$$
M_E(\sigma)=\sum_n |a_E(n)|n^{-\sigma}
\ll_b \prod_{p\in E}(1+p^{-\sigma})^2 .
$$

The unrestricted local factors away from $2,b$ contribute a bounded product because their absolute norms are $1+O(p^{-3/2})$. Convolve with the preceding count $\sum_{j\le y}(1*\chi_{-4})(j)=(\pi/4)y+O(\sqrt y)$. For $t\ge1$, the square-root error and the omitted tail of the linear term cost at most a constant times $t^\sigma M_E(\sigma)$. Indeed $\sqrt{t/d}\le(t/d)^\sigma$ for $d\le t$, and $t/d\le(t/d)^\sigma$ for $d>t$. Hence $R_E(t)=C_Et+O_b(M_E(\sigma)t^\sigma)$ with $C_E=C_b\prod_{p\in E}(1+2/p)^{-1}$. This also holds for $0<t<1$, where $R_E(t)=0$ and $C_E\le C_b$.

Inserting or removing one smooth divisor $s$ changes a local width by at most $w(s)$. The candidate cutoffs are $s$ and $qs$. Counting simultaneous changes by the triangle inequality gives $\sum_u|\Delta H(u)|u^{-\sigma}\le 2\prod_{p\in E}(1+2p^{-\sigma})$. The finite jump expansion gives $S_H(X)=\sum_u\Delta H(u)R_E(X/u)$, and its linear coefficient is $k_H(q)=C_E\sum_u\Delta H(u)/u$. Insert the uniform rough-count error and use the gap between the limiting coefficients. With $\ell=\log X$ and $\delta=1-\sigma$ this gives

$$
\left|W_b(X)/X-K_b\right|
\ll_b q^{-1}+\exp\!\left(-\delta\ell+4\sum_{p\in E}p^{-1+\delta}\right).
$$

Set $Q=\sqrt{\ell\log\ell/2}$, $q=\lfloor e^Q\rfloor$, $V=\log q$, and $\delta=Q/\ell+1/Q$. For large $X$, $\sigma=1-\delta\ge3/4$ and $T=\delta V=\tfrac12\log\ell+1+o(1)$. Partial summation with Chebyshev’s estimate $\pi(y)\ll y/\log y$ gives

$$
\sum_{p<q}p^{-1+\delta}\ll e^T/V+
\int_{\log 2}^V e^{\delta v}\,\frac{dv}{v}
\ll \log V+e^T/T .
$$

Below $1/\delta$ the integrand is at most $e/v$. Above it, substitute $y=\delta v$ and split at $T/2$. The two parts are $O(e^{T/2}\log T)$ and $O(e^T/T)$. Consequently the prime sum is $O(\log\ell+\sqrt{\ell}/\log\ell)=o(\ell/Q)$. Now $\delta\ell=Q+\ell/Q$ and $1/q=O(e^{-Q})$, giving $W_b(X)/X=K_b+O_b(e^{-Q})$. Positivity of $K_b$ and $d_b(X)=2/W_b(X)$ give the same rate for $Xd_b(X)$ about $2/K_b$. The optimal error and the existence of a fixed-power saving for this width remain open. [Derivation of the convergence rate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331646880)

`ARGUED` The band exit jump at $qs$ carries the factor $q^{-\sigma}$, giving a total variation bound $(1+q^{-\sigma})\prod_{p\in E}(1+2p^{-\sigma})$. With $T=\delta\log q=(\log\ell+\log\log\ell)/2$, the prime cost is of order at most $\ell/\log q$. Balancing that cost and the band gap gives $W_b(X)/X=K_b+O_b(\exp[-\sqrt{\ell((\log\ell+\log\log\ell)/2-B)}])$ for a fixed sufficiently large $B$ and $\ell=\log X$. The gain is in the second-order term of the exponent.

The strict edge of the band is visible with $b=5$ and $q=20$. Its smooth products are $1,13,17,221$. At $X=4419.5$ the lower sum, the upper sum and the full width are all $852$. At $X=4420$ the condition $X/q<s$ removes $s=221$ from the block $m=1$. The lower sum falls to $848$, while the upper sum and the full width are still $852$.

## The cube-root residue and the obstruction at one quarter {#ou-hurwitz-height-heat-proof}

`MODEL / ARGUED` For the exponentially weighted height count write $\chi=\chi_{-4}$ and $\beta(s)=L(s,\chi)$. The book's imported zero-location statements put the nontrivial zeta zeros and the zeros of Dirichlet $L$-functions in the open critical strip on $\Re s=1/2$. They also give nonvanishing on $\Re s>1/2$, with the principal-character exception at $s=1$. The official Mathlib freeze for these inputs lists `Classical.choice`, `Quot.sound` and `propext`. The factorization and estimates below are written deductions. [Formal inputs in §3.1](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Quantified statements](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/D5/S3/Zeros/GRH/Statements.lean#L20) · [Official freeze](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

For $\Re s>1$ the Dirichlet series of the weights is $D(s)=\prod_{p\equiv1\ (4),\ p\ne5}(1+2p^{-s})$. Put $z=p^{-s}$, $d_p(z)=1+2z$ for those primes, and $d_p(z)=1$ otherwise. Matching the Euler factors gives

$$
D(s)=\frac{\zeta(s)\beta(s)\zeta(3s)\beta(3s)}{\zeta(2s)^2\beta(2s)}G(s),\qquad
G_p(s)=d_p(z)\frac{(1-z)(1-\chi(p)z)(1-z^3)(1-\chi(p)z^3)}{(1-z^2)^2(1-\chi(p)z^2)}.
$$

At a retained split prime $G_p=1+O(z^4)$, and at an inert prime $G_p=(1-z^6)/(1-z^4)$. The displayed local rule also includes 2 and 5. Thus $G=\prod_pG_p$ converges locally absolutely in $\Re s>1/4$ and is positive at real $s>1/4$. The denominator has no zeros in this half-plane. Its zeta pole at $s=1/2$ contributes a zero. The simple poles of $D$ there are at $1$ and $1/3$. Mellin inversion with the kernel $e^{-x}$ multiplies their residues by $\Gamma(1)=1$ and $\Gamma(1/3)$, respectively. The first residue is $C_5$ from the height count, and the second coefficient is

$$
B_5=\frac{\Gamma(1/3)\zeta(1/3)\beta(1/3)\beta(1)G(1/3)}{3\zeta(2/3)^2\beta(2/3)}<0 .
$$

The alternating series for beta is positive at the positive real arguments here. The alternating eta series gives $\zeta(1/3)<0$. The factor $1/3$ comes from the pole of $\zeta(3s)$. Move the inversion line from $\Re s>1$ to $\sigma$ with $1/4<\sigma<1/3$. For large $|t|$, the reciprocals of zeta and beta are polynomially bounded on each fixed vertical strip to the right of $1/2$. To see this, take an analytic logarithm on a disk centered at $2+it$, keeping its left boundary inside the zero-free half-plane and choosing its center value from the absolutely convergent Euler product. Polynomial growth bounds the real part by $O(\log(2+|t|))$. The Borel–Carathéodory inequality on a smaller concentric disk gives the same bound for the logarithm's modulus, uniformly up to the required line. Farther right, absolute convergence suffices. The exponential vertical decay of $\Gamma$ now bounds the shifted integral by $O_\sigma(X^\sigma)$. Taking $\sigma$ sufficiently close to $1/4$ gives the stated remainder. [Smoothed count and the two-scale prediction](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-heat)

For a finite set $P$ of retained split primes, remove their weights before shifting the contour by setting $d_p(z)=1$ at each $p\in P$ in the local rule for $G_p$. This cancels the removed Euler factors $1+2p^{-s}$ at the level of the product, including their complex zeros, and the finitely many altered factors are holomorphic for $\Re s>1/4$. The same shift now applies to the upper and lower finite-block estimates of inverse mass. Write $V_h(Y)=\sum_m a(m)h(Y/m)$, with $m$ avoiding $P$, and $h$ one of the nonzero nonnegative step functions in the height proof. A jump $\Delta h(v)$ contributes $\Delta h(v)e^{-mv/X}$ to $X^{-1}\int_0^\infty e^{-Y/X}V_h(Y)\,dY$ for each $m$, before multiplication by $a(m)$. At either residue $j\in\{1,1/3\}$ the coefficient for the full count is consequently multiplied by

$$
\frac{\sum_v\Delta h(v)v^{-j}}{\prod_{p\in P}(1+2p^{-j})}.
$$

The numerator equals $j\int_0^\infty h(t)t^{-j-1}\,dt>0$ by partial summation. Both exponentially averaged five-prime estimates inherit a negative cube-root term. Their linear coefficients differ, so these estimates leave the subleading coefficient of the true optimum undetermined. [Finite block estimates](#ou-hurwitz-height-cap-proof)

For the sharp obstruction, the coefficient of $z^4$ in $G_p$ is $-3$ at retained split primes and $+1$ at inert primes. Extracting $\zeta(4s)^{-1}\beta(4s)^{-2}$ cancels these coefficients, leaving an Euler product whose generic factors are $1+O(p^{-5s})$, locally absolutely convergent for $\Re s>1/5$. Fix a nonreal zeta zero $\rho$ and put $s_0=\rho/2$, so $\Re s_0=1/4$. The zeta and beta factors at $s_0$ and $3s_0$ are nonzero by the open-strip zero-location statements, and those at $4s_0$ are nonzero on the nonreal part of $\Re s=1$. The remaining finite and generic local factors are nonzero at $s_0$. In particular $1+2p^{-s_0}=0$ would force $p^{1/4}=2$, or $p=16$. The absolutely convergent product is therefore nonzero there. The zero of $\zeta(2s)$ yields a pole of order at least two in $\Gamma(s)D(s)$ at $s_0$.

For $\Re s>1$, the Mellin transform $\int_0^\infty S(X)X^{-s-1}\,dX$ equals $\Gamma(s)D(s)$. The part with $X<1$ is entire by exponential decay. Over $X\ge1$ the two explicit power terms continue to rational functions regular at $s_0$. If the remaining integrand came from an error bounded by $O(X^{1/4})$, its transform at $s=s_0+\delta$ would grow at most as $O(1/\delta)$ for real $\delta\downarrow0$. This contradicts the pole of order at least two. [Full argument and Euler factors](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329942427)

`ARGUED` For any eligible prime $b$, changing the baseline gives $C_b=7bC_5/(5(b+2))$ and $B_b=(1+2\cdot5^{-1/3})B_5/(1+2b^{-1/3})<0$. If $P$ is a finite set of retained split primes, excising it multiplies each residue at $j=1,1/3$ by $\prod_{p\in P}(1+2p^{-j})^{-1}$. Under the pinned zero-location inputs above, take any nontrivial zero $\rho$ of $\zeta$ and put $s_0=\rho/2$, so $\Re s_0=1/4$. For primes $p$ and positive integers $j$, the factors $1\pm p^{-js_0}$ are nonzero since $|p^{-js_0}|<1$. The split-prime factor $1+2p^{-s_0}$ is nonzero because $p^{1/4}\ne2$. Thus the pole of order at least two persists for every baseline and finite excision, and the smoothed weighted count has a remainder that cannot be $O(X^{1/4})$.

## Signed cycle traces under removal of right joins {#ou-projector-cycle-right-join-coarsening}

Let an ordered cycle of unit rays have projectors $P_j=q_jq_j^{\mathsf T}$ and at least three vertices. The trace is the cyclic product of adjacent lift overlaps, including the wrap. Assume all of them are nonzero. Write $\tau=\operatorname{tr}(P_0\cdots P_{n-1})$ and $\tau_{\setminus i}$ for the trace after deleting $P_i$. For the second equality assume both incident leg angles lie in $(0,\pi/2)$. Cancelling the unaffected factors gives

$$
\frac{\tau_{\setminus i}}{\tau}
=\frac{q_{i-1}\cdot q_{i+1}}{(q_{i-1}\cdot q_i)(q_i\cdot q_{i+1})}
=1-\tan\alpha_i\,\tan\beta_i\,t_i .
$$

In the last expression the two neighboring lifts have acute overlap angles $\alpha_i,\beta_i$ with $q_i$, and $t_i$ is the dot product of the forward arrival and departure unit tangents. Write $q_{i-1}=\cos\alpha_i\,q_i-\sin\alpha_i\,u$ and $q_{i+1}=\cos\beta_i\,q_i+\sin\beta_i\,v$. The endpoint dot product is $\cos\alpha_i\cos\beta_i-\sin\alpha_i\sin\beta_i\,u\cdot v$. With both angles positive, erasure preserves the signed trace exactly when the join is right. If either angle is zero, erasure still preserves the trace and that leg has no unit tangent.

For several mutually nonconsecutive deletions, the overall factor is the product of the local factors. All right joins preserve it. Nonzero defects can compensate in the aggregate. For example, take $q_0\cdot q_2=1/2$. Choose $q_1$ with both overlaps $\sqrt{2/5}$ with $q_0,q_2$, and $q_3$ with both overlaps $\sqrt{5/8}$ with them. Both choices fit the unit sphere because each squared overlap is less than the squared bisector reading $3/4$. The factors after deleting $q_1,q_3$ are $5/4$ and $4/5$. The cycle traces coincide and neither erased join is right.

An exact eight-leg negative return on the norm-eleven native orbit alternates overlaps $1/2$ and $7/11$. Its gap-two overlaps are the product $7/22$ in the coherent lift. The signed trace of the fine cycle and of either four-vertex alternate-endpoint cycle is $-(7/22)^4=-2401/234256$. The signed integer lifts on squared norm $44$ run through $(2,2,6,0)$, $(5,-3,3,-1)$, $(1,-3,3,-5)$, $(0,-6,-2,-2)$, $(0,-6,2,2)$, $(1,-3,-3,5)$, $(5,-3,-3,1)$, $(2,2,-6,0)$ and $(-2,-2,-6,0)$. The two-address words in execution order are $(1,15015),(3,66),(3,30030),(1,33),(6,10010),(1,55),(2,5005),(2,110)$. The addresses use the six-prime convention of [Quantum Geometry §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates).

For a calibrated single deletion, ratio error $\delta$ implies $t_i$ error at most $\delta/(\tan\alpha_i\tan\beta_i)$. The [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) writes a zero at positive height as $1/2+i\gamma$. If both angles use the Cayley calibration of that same zero, the inverse factor is asymptotic to $\gamma^2$. A cycle of $O(\gamma)$ legs at that angle has $|\tau|=(\cos\alpha_i)^n\to1$. Local recovery can therefore be ill-conditioned even with an order-one signed trace.

To infer several local defects, put $\lambda_i=\tan\alpha_i\tan\beta_i\in(0,1)$ at each marked join and assume the marked three-vertex blocks are pairwise vertex-disjoint. Taking the real log of a positive ratio for a deletion subset $S$ gives $\sum_{i\in S}\log(1-\lambda_i t_i)$. For fixed subsets the resulting real linear system has the zero-one incidence matrix of the subsets. When the prescribed angles are below $\pi/4$, the local defects can vary independently. At each marked join use the same reference center, choose the two tangents freely, and attach the two neighboring points at their prescribed angles. Successive three-point blocks can be connected by acute edges because their endpoints lie within $\pi/4$ of the reference center. On this family, identifying all defects from the ratios alone is equivalent to full column rank. Singleton reports attain the resulting minimum of one report per marked join.

## A common integral shell for a prescribed rational route {#ou-rational-route-integral-shell}

Take rational unit quaternions $h_0=1,h_1,\ldots,h_m$ describing the cumulative right increments of a route. Let $D$ be their least common coordinate denominator and $D_0$ its odd part. An integer realization consists of $Q_j=Q_0h_j$ with integer coordinates and common squared norm $N>0$. If $h_m=\pm1$, the signed return is retained.

A rational unit quaternion with an even reduced denominator must have four odd numerators, by reducing the norm equation modulo four. Their squares sum to four modulo eight, so the denominator has only one factor of two. Consequently every $D_0h_j$ belongs to the Hurwitz order $H$. The conditions $Qh_j\in H$ define a left ideal $I$ containing $D_0H$. Since $H$ is norm-Euclidean, write $I=HG$, and put $N_H=|G|^2$. The determinant of right multiplication gives $[H:I]=N_H^2$. The index divides $D_0^4$, so $N_H$ is odd.

If $D$ is odd, the minimum integer norm is $N_H$. A half-integral generator $g/2$ becomes integral after left multiplication by the Hurwitz half-unit with numerator congruent to $\overline g$ modulo four. Each image then belongs to $H$ and has odd coordinate denominators, hence is integral. There are eight integer minimum routes from the eight integral units. A half-integral unit times an integral odd-norm quaternion has half-integral coordinates, as seen from the odd sum of its coordinates modulo two.

If $D$ is even, $N\ge2N_H$ for any integer route. Indeed $D$ divides $N$ by $h_j=\overline Q_0Q_j/N$, and $N$ is a multiple of the odd $N_H$. This bound is attained by left multiplication of all $G h_j$ by $1+i$, which sends all Hurwitz integers into the integer lattice. Every norm-two quaternion of $H$ is integral with even coordinate sum and has the same property. All 24 such multipliers give the minimum integer routes.

Every route in the integer lattice is a common left multiple of the Hurwitz generator route. A primitive integer route exists precisely when $Ih_j$ is not contained in $pH$ for every vertex and odd prime $p$ with $p^2\mid N_H$. Containment forces $p$ to divide that vertex for every realization. Conversely the multipliers of norm one or two used at the minimum are invertible modulo odd primes. The integer minimum has 2-adic valuation at most one, so two cannot divide all four coordinates at any vertex. When the test holds, the least primitive norm equals the integer minimum. In the odd-denominator case, the coordinate gcd of each integral $Gh_j$ gives the exact divisor forced at that vertex.

In a fixed integral basis of $H$, stack the matrices of right multiplication by $D_0h_j$ into an integer matrix with four columns. The $h_0$ block is $D_0I$. Let the four nonzero Smith factors be $s_r$. The realization constraints are the kernel of the stacked map modulo $D_0$. Hence

$$
N_H = \sqrt{\prod_{r=1}^4 \frac{D_0}{\gcd(D_0,s_r)}}.
$$

The same diagonalization gives a basis of $I$. The primitivity test at a vertex checks whether all four images of those basis vectors are divisible by $p$ after right multiplication by $h_j$.

For instance let $h=(3+4\mathbf j)/5$. The prescribed cumulative increments $(1,h,h^2,1)$ have $D=25$. The route starting at $3-4\mathbf j$ has squared norm $25$ and an interior vertex equal to $5$. It attains the lower bound $D$, so that interior factor of five is forced in every realization. Individual steps can still admit primitive pairs. For the two cumulative increments consisting of the identity and a half-integral Hurwitz unit, $N_H=1$ and the primitive integer minimum is two. Reachability under a selected finite gate family requires its orbit information. [Quantum Geometry §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates)
