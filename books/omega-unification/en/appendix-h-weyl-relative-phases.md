# H.6 Smooth Relative Phases of Source-Free Weyl Candidates {#sec-ou-apph-weyl-relative-phases}

What freedom remains between two smooth real Weyl candidates whose weighted readings agree at every point
and every identical observer, when both satisfy the same source-free self-dual equation?
On each connected component of the nonzero locus, the answer is a unique smooth circle-valued relative phase.
It satisfies both a real scalar condition on the quadratic invariant and a real annihilator condition on its
logarithmic derivative. The annihilator is zero at every nonzero type other than N, and is exactly the principal
null covector line at type N. Variation of the phase is therefore controlled by integrability on type-N regions,
global periods and boundary matching.

The mechanism first uses [H.5's pointwise extraction and uniqueness](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-extraction-duality),
then applies a product rule to the additionally stipulated field equation. The complete written argument below
(`ARGUED`) includes every nonzero Petrov type, zero boundaries and actual smooth field examples.
The Lorentzian background and source-free equation are additional hypotheses; a candidate need not be the curvature
of the background metric.

## H.6.1 Background, Readings and the Exact Comparison {#sec-ou-apph-weyl-smooth-comparison}

Let $(M,g)$ be a smooth oriented and time-oriented Lorentz four-manifold of signature $(-+++)$, with
Levi-Civita connection $\nabla$. All fields below are smooth. A real Weyl candidate satisfies

$$
\begin{aligned}
 C_{abcd}&=-C_{bacd}=-C_{abdc}=C_{cdab},\\
 C_{abcd}+C_{acdb}+C_{adbc}&=0,\qquad g^{ac}C_{abcd}=0.
\end{aligned}
$$

The Hodge operator acts on the first antisymmetric pair; the Weyl identities make the left and right duals equal.
Retain [H.4.1's convention](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-conventions): in an oriented
orthonormal tetrad with future first vector, $\varepsilon_{0123}=-1$,
$(*A)_{ab}=\varepsilon_{abcd}A^{cd}/2$, $*^2=-1$, and
$\epsilon_{ijk}=\varepsilon_{ijk0}$, so $\epsilon_{123}=1$.
Changing orientation conjugates the self-dual quantities and reverses the phase parameter consistently. Put

$$
\begin{aligned}
 W&=C-i*C, & E_{ab}(u)&=C_{acbd}u^cu^d,\\
 B_{ab}(u)&=(*C)_{acbd}u^cu^d, & Q(u)&=E(u)-iB(u),\\
 I=I_C&=\operatorname{tr}Q^2, & J=J_C&=\operatorname{tr}Q^3.
\end{aligned}
$$

These $I,J$ are H.4's $I_{\rm tr},J_{\rm tr}$, rather than separately normalized binary-quartic invariants.
Use the same quarter-normalized Bel–Robinson tensor and labelled reading:

$$
\begin{aligned}
 T_{C,abcd}&=\tfrac14\left(C_a{}^e{}_c{}^fC_{bedf}
                  +(*C)_a{}^e{}_c{}^f(*C)_{bedf}\right),\\
 \kappa_{C,p}(u)&=\frac{T_{C,p}(u,u,u,u)}{252}
                    +\frac{\operatorname{Re}I_C(p)}{1440},\\
 \kappa_{C,p}(u)&=\frac{17\|E\|^2+3\|B\|^2}{10080}.
\end{aligned}
$$

Here $u$ ranges over the future unit timelike vectors in $T_pM$. Equality always compares the same $p,u$,
with tangent spaces, metric and orientations already identified; observers are not relabelled.
The additional field equation in this section is exactly

$$
 \nabla^aW_{abcd}=0.
 \tag{R1}
$$

Suppose $C$ satisfies (R1), and let $D$ be any smooth real Weyl candidate on the same background.
Write $Z=\{C=0\}$, $\Omega=M\setminus Z$, and $U(1)=\{z\in\mathbb C:|z|=1\}$.
The exact comparison is the equivalence of the following two conditions:

1. $D$ also satisfies (R1), and the profiles agree at every point and every identical observer label.
2. $D=0$ on $Z$, and on each connected open component $U$ of $\Omega$ there is a smooth $z:U\to U(1)$ with

$$
\begin{aligned}
 W_D=D-i*D&=zW,\\
 \operatorname{Re}((z^2-1)I_C)&=0,\\
 \alpha^aW_{abcd}&=0,\qquad \alpha=-iz^{-1}dz.
\end{aligned}
 \tag{R2}
$$

The phase $z$ is unique and globally defined on $U$ as a smooth circle-valued function; a global real argument
is not required. Its $\alpha$ is a real closed one-form. Conversely, any smooth circle-valued $z$ satisfying
the two constraints in (R2) makes $D=\operatorname{Re}(zW)$ a nowhere-zero real Weyl candidate on $U$,
satisfying (R1) and preserving the entire labelled profile. At each $p\in\Omega$ the real annihilator is exactly

$$
 \mathcal K_p=\{\beta\in T_p^*M:\beta^aW_{abcd}=0\}
 =\begin{cases}
 \{0\},&\mathrm{I,II,D,III},\\
 \mathbb R\ell^\flat,&\mathrm{N},
 \end{cases}
 \tag{R3}
$$

where $\ell$ spans the real principal null direction of the type-N candidate.
This includes both exceptional type-I classes, $I=0,J\ne0$ and $J=0,I\ne0$, without dividing by any invariant.

The equivalence on all of $M$ already assumes that $D$ is smooth there.
If it is constructed as $\operatorname{Re}(zW)$ only on $\Omega$, smooth extension across $Z$ must be checked
separately. Even when both fields extend smoothly, their relative phase need not extend continuously to $Z$.
If $\Omega$ is empty, the conclusion is simply $D=0$; there is no unique phase on a zero field.

## H.6.2 Pointwise Dependencies and a Self-Dual Basis {#sec-ou-apph-weyl-phase-algebra}

The pointwise inputs have complete public proofs in the preceding sections.
[H.4.7, Eq. (40)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction) constructs a unique
real algebraic Weyl tensor from every real symmetric trace-free pair $E,B$, checking the Bianchi and Ricci identities.
In particular $E=B=0$ if and only if $C=0$.
[H.5.2, Eq. (36)](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-extraction-duality) uses the quartic polynomial
on the open timelike cone, polarization and the trace $g^{ab}g_{(ab}g_{cd)}=2g_{cd}$ to prove that equality of
the complete labelled profiles is equivalent to $T_D=T_C$ and $\operatorname{Re}I_D=\operatorname{Re}I_C$.

For nonzero tensors, [H.5.3, Eqs. (F2)–(F4) and its five-case table](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input)
give Ferrando–Sáez's (FR) all-class uniqueness, the full convention translation and the domain match:
FR's self-dual double form is $W/2$, its operator is $-\mathscr W$ below,
$a_{\rm FR}=I$, $b_{\rm FR}=-J$, and its BR tensor is precisely $T_C$ here.
The BR operator traces are $\operatorname{Tr}\mathscr T^2=|I|^2$ and
$\operatorname{Tr}\mathscr T^3=|J|^2$, including Jordan blocks. Types N and III are separated by operator
nilpotence, rather than by vanishing traces alone. That table covers $IJ\ne0$, N, III and both exceptional
type-I classes explicitly. [H.5.4's complete U1/U2 proof](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-uniform-uniqueness)
also verifies the same uniqueness without invariant denominators, using $T_C(k,k,k,k)=|p_Q(z)|^2$, the five
invertible quartic coefficients and their coefficient outer product, with the signs and constants matched.
The input here is uniqueness of the BR preimage among already admitted real Weyl tensors; no general reconstruction
of an arbitrary rank-four tensor is repeated.

[H.5.2, Eqs. (37)–(38)](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-extraction-duality) and
[H.5.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-phase) also prove the
real algebraic admissibility of $*C$, real-linear independence of $C,*C$, all phase coincidences and the converse.
Their concrete form needed here is

$$
\begin{aligned}
 D=aC+b*C&\ \Longrightarrow
 W_D=(a+ib)W,\quad Q_D=(a+ib)Q;\\
 a^2+b^2=1&\ \Longrightarrow
 T_D=T_C,\quad I_D=(a+ib)^2I_C.
\end{aligned}
 \tag{R4}
$$

The annihilator proof also needs an explicit self-dual basis.
In an observer-adapted tetrad with dual coframe $\theta^\mu$, first introduce the raw matrix
$H_{ij}=\epsilon_{jkl}C_{i0kl}/2$ to fix the magnetic sign.
Epsilon inversion gives $C_{i0kl}=\epsilon_{klm}H_{im}$. The mixed Ricci equations
$\sum_{k,m}\epsilon_{kjm}H_{km}=0$ kill exactly its antisymmetric part; the Bianchi identity with distinct spatial
indices gives $\operatorname{tr}H=0$. Left duality and pair interchange then give $B_{ij}=H_{ji}=H_{ij}$,
consistent with H.4.7's reconstruction. Applying Hodge duality to that reconstruction yields

$$
\begin{aligned}
 (*C)_{i0j0}&=B_{ij},\\
 (*C)_{i0kl}&=-\epsilon_{klm}E_{im},\\
 (*C)_{ijkl}&=-\epsilon_{ijm}\epsilon_{kln}B_{mn}.
\end{aligned}
$$

Since $B$ is trace-free, the last expression equals the four delta terms in the reconstruction.
Thus duality corresponds exactly to $(E,B)\mapsto(B,-E)$. Its pair interchange symmetry is preserved,
and the right dual, being the pair transpose of the left dual, agrees with it. Define

$$
 F_i=\theta^0\wedge\theta^i-i*(\theta^0\wedge\theta^i).
$$

For cyclic $(i,j,k)$, direct calculation gives

$$
\begin{aligned}
 *(\theta^0\wedge\theta^i)&=\theta^j\wedge\theta^k,&
 *(\theta^j\wedge\theta^k)&=-\theta^0\wedge\theta^i,\\
 *F_i&=iF_i,&F_i^{ab}F_{j,ab}&=-4\delta_{ij}.
\end{aligned}
$$

Self-duality gives $F_{jk}=-i\epsilon_{jki}F_{0i}$, so the three entries $F_{0i}$ determine a self-dual form.
The $F_i$ therefore form a basis of the three-dimensional complex self-dual space, with nondegenerate bilinear
metric $G(F,H)=-F^{ab}H_{ab}/4$. The real reconstruction now gives

$$
\begin{aligned}
 W_{abcd}&=\sum_{i,j}Q_{ij}F_{i,ab}F_{j,cd},\\
 \mathscr W(F)_{ab}&=-\tfrac14W_{ab}{}^{cd}F_{cd}.
\end{aligned}
 \tag{R5}
$$

The $i0j0$ entries on both sides are $Q_{ij}$, the $i0kl$ entries are $i\epsilon_{klm}Q_{im}$, and the spatial
entries are $-\epsilon_{ijm}\epsilon_{kln}Q_{mn}$; these determine the whole double form.
The basis pairing shows that the matrix of $\mathscr W$ is $Q$. A change of tetrad changes the basis of the same
intrinsic operator, so $I,J$ are intrinsic and smooth. Its characteristic polynomial is

$$
 \det(x\operatorname{Id}-Q)=x^3-\tfrac12Ix-\tfrac13J.
$$

Indeed the eigenvalues sum to zero, their pairwise product sum is $-I/2$, and their product is $J/3$, including
coincident roots. The Petrov conventions are those of H.4.4 and FR §2.1: type I has three distinct eigenvalues;
II and D have $(-2\lambda,\lambda,\lambda)$, $\lambda\ne0$, with minimal polynomials
$(x+2\lambda)(x-\lambda)^2$ and $(x+2\lambda)(x-\lambda)$, respectively.
Types N, III and O have minimal polynomials $x^2,x^3,x$, respectively.

## H.6.3 The Real Annihilator in Every Type {#sec-ou-apph-weyl-real-annihilator}

Work at one Lorentzian point and let $v=\beta^\sharp$ be real.
For each fixed second pair, the first pair of $W$ is a self-dual two-form.
If $v$ is nonzero timelike, choose a tetrad making it a nonzero multiple of $e_0$. Then

$$
 (\iota_{e_0}F_1,\iota_{e_0}F_2,\iota_{e_0}F_3)
 =(\theta^1,\theta^2,\theta^3).
$$

If it is spacelike, make it a nonzero multiple of $e_3$. Then

$$
 (\iota_{e_3}F_1,\iota_{e_3}F_2,\iota_{e_3}F_3)
 =(i\theta^2,-i\theta^1,-\theta^0).
$$

In either case the three images are complex-linearly independent; sign and nonzero scale do not affect the kernel.
Contraction by a real non-null vector is therefore injective on self-dual two-forms.
If such a vector annihilated $W$, every first-pair form would vanish, giving $W=0$.

For a nonzero null vector, its line can be put at $v=e_0+e_3$. The contractions are, term by term,

$$
\begin{aligned}
 \iota_vF_1&=\theta^1+i\theta^2,\\
 \iota_vF_2&=\theta^2-i\theta^1=-i(\theta^1+i\theta^2),\\
 \iota_vF_3&=\theta^3-\theta^0.
\end{aligned}
$$

Thus $\iota_v\sum c_jF_j=0$ exactly when $c_1-ic_2=0,c_3=0$. Its kernel is the complex line spanned by

$$
 L=F_1-iF_2=(\theta^0-\theta^3)\wedge(\theta^1-i\theta^2)=l\wedge m.
 \tag{R6}
$$

Here $l$ is real, $m$ is complex, $l^2=m^2=l\cdot m=l\cdot\bar m=0$, and $m\cdot\bar m=2$.
In particular $L\ne0$, $*L=iL$, $L^{ab}L_{ab}=0$, and $\iota_vL=0$.

Suppose a nonzero real vector annihilates nonzero $W$. It must be null.
Applying the computed kernel to each fixed second pair gives $W_{abcd}=L_{ab}S_{cd}$.
Pair interchange gives $L_{ab}S_{cd}=L_{cd}S_{ab}$. Choosing any pair with $L_{ab}\ne0$ forces

$$
 W=\lambda L\otimes L,\qquad \lambda\in\mathbb C\setminus\{0\}.
 \tag{R7}
$$

Its self-dual operator has rank one and square zero because $L^{ab}L_{ab}=0$.
Its minimal polynomial is exactly $x^2$, so it is type N.

The converse must cover every type N, rather than just the representative (R6).
A nonzero self-adjoint operator $A=\mathscr W$ with minimal polynomial $x^2$ has
$\operatorname{im}A\subset\ker A$. In dimension three, $2\operatorname{rank}A\le3$, so its rank is one.
Write $A(F)=\eta(F)L$. Self-adjointness for the nondegenerate bilinear metric gives
$\eta(F)G(L,H)=\eta(H)G(F,L)$. Choose $H$ with $G(L,H)\ne0$.
Then $\eta$ is a nonzero scalar multiple of $G(L,\cdot)$, giving the tensor form (R7).
Its square being zero forces $G(L,L)=0$.

For any such nonzero null self-dual bivector write $L=\sum c_jF_j$, $c=a+ib$, $a,b\in\mathbb R^3$.
Its nullity $\sum c_j^2=0$ is equivalent to

$$
 |a|=|b|>0,\qquad a\cdot b=0.
$$

If either real or imaginary part vanished, zero Euclidean square would force both to vanish, proving the strict
inequality. Choose the oriented spatial basis $a/|a|,b/|a|$ and their cross product. In this tetrad

$$
 L=|a|(F_1+iF_2),\qquad
 F_1+iF_2=(\theta^0+\theta^3)\wedge(\theta^1+i\theta^2).
$$

Its real contraction kernel is $\mathbb R(e_0-e_3)$, proving existence of a real null annihilator for every type N.
There are no other real directions: in (R6), $\iota_wL=l(w)m-m(w)l$.
The complex one-forms $l,m$ are independent, so this vanishes exactly when $l(w)=m(w)=0$.
For real $w$, these equations are $w^0-w^3=w^1=w^2=0$, giving $\mathbb R(e_0+e_3)$;
the plus-sign form reverses the sign of $w^3$. Since $\lambda L\ne0$ in (R7), annihilating $W$ is equivalent
to annihilating $L$. This is precisely the principal null line of the type-N canonical square in
[FR §3.5, `w-can-N`](https://arxiv.org/abs/1010.1123v1).
Both directions and the unique real line in (R3) are proved. Every nonzero candidate not of form (R7) has zero
real annihilator, including both exceptional type-I classes and type III, without a trace-based guess.

## H.6.4 From Pointwise Phases to Smooth Fields {#sec-ou-apph-weyl-smooth-phase-proof}

Suppose the profiles agree. Where $C=0$, the positive weighted reading and H.4.7's reconstruction give $D=0$.
Where $C\ne0$, H.5.2's extraction gives $T_D=T_C\ne0$.
All-class uniqueness in H.5.3–H.5.5 and (R4) give a unique unit complex number $z$ with $W_D=zW$.
Uniqueness follows from real-linear independence of $C,*C$.

This pointwise phase is automatically smooth, even through changes of nonzero Petrov type.
In a local real frame choose a nonzero complex component $W_A$ and shrink the neighborhood so it stays nonzero.
There

$$
 z=\frac{(W_D)_A}{W_A}.
$$

Numerator and denominator are smooth. Pointwise uniqueness makes the ratio independent of the selected component
and frame, and the local ratios agree on overlaps. They therefore glue to a smooth circle-valued function on all
of $\Omega$, in particular globally on every $U$. No invariant denominator, global frame or spin structure is used.
Since $I_D=z^2I_C$, the remaining profile condition is exactly the real scalar condition in (R2).

A smooth circle-valued map locally takes values in an open arc and has a smooth real argument $z=e^{i\theta}$.
Thus $\alpha=-iz^{-1}dz=d\theta$ locally, proving that it is a global real closed one-form and $dz=iz\alpha$.
The product rule directly in the tensor equation gives

$$
 \nabla^a(W_D)_{abcd}
 =z\nabla^aW_{abcd}+iz\alpha^aW_{abcd}
 =iz\alpha^aW_{abcd}.
 \tag{R8}
$$

If both fields are source-free, this proves the real annihilator condition and hence necessity.
Conversely write $z=a+ib$, with $a,b$ real smooth and $a^2+b^2=1$.
Then $D=\operatorname{Re}(zW)=aC+b*C$ is a real Weyl candidate by the algebraic admissibility proved in H.4.7
and H.5.5. Equations (R4), (R8) give its self-dual field equation, and independence makes it nowhere zero.
Finally $T_D=T_C$, $I_D=z^2I_C$ and the scalar constraint give equality of the entire profile by H.5.2.
This proves sufficiency on $U$.

For the global equivalence, $D$ is already assumed smooth on $M$.
It is identically zero on $\operatorname{int}Z$, while its equation holds on $\Omega$ by (R8).
The union $\Omega\cup\operatorname{int}Z$ is dense: every point of $Z\setminus\operatorname{int}Z$ is a limit
of points in $\Omega$. The smooth divergence of $W_D$ is continuous, so it vanishes at the boundary too.
Both profiles are zero on $Z$. Thus smooth extension of the fields is required, rather than extension of $z$.
The two fields have the same zero set. At nonzero points $Q_D=zQ_C$ preserves eigenvalue multiplicities and
Jordan-block sizes, so their Petrov types agree pointwise without choosing a canonical frame smoothly through a
type change.

## H.6.5 Where a Phase Can Vary and Which Constants Are Allowed {#sec-ou-apph-weyl-phase-rigidity}

Fix a connected component $U\subset\Omega$ and set
$N=\{p\in U:C(p)\text{ has type N}\}$, $V=\operatorname{int}_U N$.
On this nonzero domain type N is exactly $\mathscr W^2=0$, so $N$ is relatively closed and its complement is open.
Equation (R3) first gives $\alpha=0$ off $N$; in fact

$$
 \alpha=0\quad\text{on }U\setminus V.
 \tag{R9}
$$

If $\alpha(p)\ne0$, a nonzero component remains nonzero throughout a neighborhood.
Equation (R3) forces that whole neighborhood to be type N, so $p\in V$.
This also gives the smooth matching condition at type boundaries.
If non-N points are dense, in particular if every point is non-N, continuity makes $\alpha$ zero everywhere,
and hence $dz=0$. A connected manifold is path connected; differentiating along every piecewise smooth path
shows that $z$ is constant. More generally $z$ is constant on every connected open region where $\alpha=0$,
including each connected component of the non-N set. One non-N point gives local constancy, rather than constancy
throughout $U$; H.6.8 gives a connected field example exhibiting this distinction.

On a type-N open region the principal covector line is smooth. Regard the real and imaginary parts of
$\beta\mapsto\beta^aW_{abcd}$ as a smooth real bundle map. Its kernel has constant dimension one.
A nonzero matrix minor allows the remaining components to be solved smoothly in terms of one free component,
giving local smooth generators; uniqueness of the kernel identifies overlaps.
A global generator can also be chosen: choose a smooth future timelike field $H$, take the future principal
null vector and normalize it by $-g(\ell,H)=1$. The normalized local choices agree.
Such an $H$ exists by a partition of unity because the future timelike cone is convex.
The line condition itself needs none of these choices, nor a generator extending across changes of Petrov type.
For a local nonvanishing real generator $l$ on $V$, the allowed logarithmic derivatives are exactly

$$
 \alpha=f l,\qquad f\text{ real and smooth},\qquad d(f l)=0.
 \tag{R10}
$$

Rescaling $l$ by a nonvanishing real function and inversely rescaling $f$ leaves the condition unchanged.
Type N has $I=0$ because its operator square is zero, so the scalar condition is automatic there;
on a mixed domain it must still be checked at every point.

On any connected open nonzero region $R$ where the phase is constant, define the actual real span

$$
 S_R=\operatorname{span}_{\mathbb R}\{I_C(p):p\in R\}\subset\mathbb C.
$$

The Petrov type need not be fixed on $R$. The complete set of constant phases preserving the entire profile is

$$
 \mathcal A_R=\{z\in U(1):\operatorname{Re}((z^2-1)w)=0\ \text{for every }w\in S_R\}.
 \tag{R11}
$$

A constant phase also preserves the field equation because its derivative is zero. The alternatives are:

| $\dim_{\mathbb R}S_R$ | All allowed constant phases |
| --- | --- |
| $0$ | $U(1)$ |
| $1$, generator $A=a+ib=|A|e^{i\phi}\ne0$ | $\{\pm1,\ \pm e^{-i\phi}\}=\{\pm1,\ \pm\bar A/|A|\}$ |
| $2$ | $\{1,-1\}$ |

For the proof, real-linearity in $w$ allows $I_C(R)$ to be replaced by its span.
In dimension one put $z=e^{i\theta}$. The condition is equivalent to

$$
 \cos(2\theta+\phi)=\cos\phi
 \quad\Longleftrightarrow\quad \sin\theta\sin(\theta+\phi)=0.
$$

Thus $\theta\in\pi\mathbb Z\cup(-\phi+\pi\mathbb Z)$.
The two families coincide exactly when $b=0$, leaving two elements.
If $a=0,b\ne0$, the set is $\{\pm1,\pm i\}$; if $ab\ne0$, its second pair is neither $\pm1$ nor $\pm i$.
Replacing $A$ by a nonzero real multiple changes $\phi$ only modulo $\pi$ and leaves the set unchanged.
In dimension two put $c=z^2-1$. The pairing $\operatorname{Re}(cw)$ is nondegenerate: vanishing at $w=1,i$
forces both parts of $c$ to vanish. Hence $z^2=1$.
Dimension zero imposes no restriction. This proves necessity and sufficiency, including points where $I_C=0$.

The nonzero tensor family $C_\theta$ still has exact period $2\pi$ by H.5.5's independence argument.
The profile family retaining all $p,u$ on $R$ is constant if $S_R=0$; otherwise its periods are exactly
$\pi\mathbb Z$. One nonzero value $A=|A|e^{i\phi}$ already requires a period $\delta$ to satisfy
$\cos(2\theta+2\delta+\phi)=\cos(2\theta+\phi)$ for every $\theta$, forcing $e^{2i\delta}=1$.
These shifts conversely preserve every profile.
The reflected phase pair in (R11) is a coincidence with the profile at $\theta=0$, not an additional period
of the whole family.

## H.6.6 Local Null Integrability and Global Periods {#sec-ou-apph-weyl-phase-integrability}

Expanding (R10) gives $df\wedge l+f\,dl=0$. Wedge with $l$ to obtain

$$
 f\,l\wedge dl=0.
$$

The twist obstruction is $l\wedge dl\ne0$; its vanishing is unchanged by nonzero real rescaling of $l$.
At a point with nonzero twist, $f=0$. If such points are dense in a type-N region, then $\alpha=0$ throughout.
A nonzero phase derivative at one point requires a whole neighborhood with $l\wedge dl=0$;
vanishing twist at a single point does not suffice.

On a sufficiently small neighborhood where $l\ne0$ and $l\wedge dl=0$ identically, coordinates exist with
$l=h\,ds$, $h\ne0$, $ds\ne0$. Here is the complete local integrability argument.
Choose coordinates with nonzero $dt$ coefficient and write
$l=a(dt-\sum_{i=1}^3b_i dx^i)$, $a\ne0$.
The fields $X_i=\partial_{x^i}+b_i\partial_t$ span $\ker l$.
Evaluating $l\wedge dl=0$ on $(\partial_t,X_i,X_j)$ gives $dl(X_i,X_j)=0$, and hence $l([X_i,X_j])=0$.
But

$$
 [X_i,X_j]=(\partial_i b_j-\partial_j b_i
          +b_i\partial_t b_j-b_j\partial_t b_i)\partial_t.
$$

Since $l(\partial_t)\ne0$, these brackets vanish.
The local flows commute: the derivative of the pull-back of $X_j$ along the $X_i$ flow is the pull-back of
$[X_i,X_j]$, hence zero; invariance and uniqueness of local flows give commutation.
Apply the three flows, with parameters $x^1,x^2,x^3$, to the transverse curve $(0,0,0,s)$.
At the base point the differential has the independent columns $X_1,X_2,X_3,\partial_t$, so the inverse function
theorem gives a local coordinate chart. Its first three coordinate tangent vectors lie in $\ker l$.
Thus $l=h\,ds$, and nonvanishing of $l$ gives $h\ne0$.

In a small product coordinate box of this kind, closedness is exactly

$$
\begin{aligned}
 d(fh)\wedge ds=0&\quad\Longleftrightarrow\quad fh=F(s),\\
 z&=z_0e^{iH(s)},\qquad H'(s)=F(s).
\end{aligned}
$$

Indeed the three other coordinate derivatives vanish and every coordinate plaque is connected, so $fh$ depends
only on $s$. Every displayed phase is allowed on a type-N box.
Conversely, if an allowed $\alpha$ is everywhere nonzero on a small neighborhood, a local argument gives
$d\theta=f l$ with $f\ne0$; taking $s=\theta$ yields the same form directly.
Thus $d(fl)=0$ is the exact local condition, twist supplies its obstruction, and the coordinate form describes
all local freedom where that obstruction vanishes on a neighborhood.
This concerns phases of a given source-free field, rather than existence of arbitrary type-N fields on arbitrary
metrics.

Globally on connected $U$, a smooth real one-form $\alpha$ is $-iz^{-1}dz$ if and only if

$$
 d\alpha=0,\qquad \int_\gamma\alpha\in2\pi\mathbb Z
 \quad\text{for every closed piecewise smooth loop }\gamma.
 \tag{R12}
$$

For necessity, choose local arguments along finitely many subintervals of a loop.
Consecutive arguments differ by integer multiples of $2\pi$, so their total increment does too;
local exactness gives closedness. For sufficiency fix $p_0,z_0$ and define

$$
 z(p)=z_0\exp\left(i\int_{p_0}^p\alpha\right).
 \tag{R13}
$$

Two paths differ by a closed loop, so (R12) makes the exponential path independent.
Closedness supplies smooth local potentials: in a star-shaped chart centered at $q$,
$H(x)=\int_0^1\alpha_{q+t(x-q)}(x-q)\,dt$ satisfies $dH=\alpha$.
Differentiating under the finite integral and using $\partial_i\alpha_j=\partial_j\alpha_i$ makes the integrand
$\frac{d}{dt}[t\alpha_i(q+t(x-q))]$, whose integral gives the asserted derivative.
Hence (R13) is smooth with logarithmic derivative $\alpha$.
The ratio of any two solutions has zero derivative, so they differ by a constant unit factor.

The complete global prescription on a mixed domain is therefore to choose a smooth real $\alpha$ belonging
pointwise to $\mathcal K_p$ and satisfying (R12), form $z$ by (R13), and retain exactly those base factors $z_0$
for which $\operatorname{Re}((z(p)^2-1)I_C(p))=0$ everywhere.
Equation (R2) proves necessity and sufficiency and includes the smooth boundary matching (R9).
On an entirely type-N domain the scalar condition is automatic, so (R10) locally and (R12) globally are the
whole restriction.

A given $z$ has a global real lift $z=e^{i\theta}$ if and only if every period of $\alpha$ is zero,
rather than merely an integer multiple of $2\pi$.
Necessity is $\alpha=d\theta$; for sufficiency the path integral in (R13) is itself a path-independent real
function when all periods vanish, and adding a real argument of $z_0$ gives $\theta$.
Simply connected domains admit such a lift: local potentials and subdivision of a contracting disk give zero
integral around every contractible loop. The flat quotient below realizes nonzero integral periods.

## H.6.7 Flat Type-N Fields, Winding and Zero Boundaries {#sec-ou-apph-weyl-null-field-examples}

On $\mathbb R^4$ take coordinates $(t,x,y,r)$ and set

$$
 g=-dt^2+dx^2+dy^2+dr^2,\qquad u=t-r,\quad v=t+r.
$$

Here $u,v$ are null coordinates; an observer will be denoted by $q$.
The time orientation is $\partial_t$, the volume form is $-dt\wedge dx\wedge dy\wedge dr$, and the connection
coefficients vanish. Put $l=du$, $m=dx-i\,dy$, $L=l\wedge m$, $W_0=L\otimes L$.
Explicitly,

$$
\begin{aligned}
 F_1&=dt\wedge dx-i\,dy\wedge dr,\\
 F_2&=dt\wedge dy-i\,dr\wedge dx,\\
 L&=F_1-iF_2=(dt-dr)\wedge(dx-i\,dy),\qquad *L=iL.
\end{aligned}
$$

The pairings are $l^2=m^2=l\cdot m=l\cdot\bar m=0$, $m\cdot\bar m=2$.
For any smooth complex function $F$ of the real variable $u$, define

$$
 W_F=F(u)W_0,\qquad C_F=\operatorname{Re}W_F.
 \tag{R14}
$$

These are actual Weyl candidates. Both pair antisymmetries and pair interchange hold directly.
Since $L$ is simple, $L_{a[b}L_{cd]}=0$; alternatively expand
$(l_am_b-m_al_b)(l_cm_d-m_cl_d)$ and cancel the cyclic terms in pairs.
The Ricci contraction is

$$
 g^{ac}L_{ab}L_{cd}
 =l^2m_bm_d-(l\cdot m)(m_bl_d+l_bm_d)+m^2l_bl_d=0.
$$

Because $*\bar W_F=-i\bar W_F$, taking the real part gives exactly $C_F-i*C_F=W_F$.
The source-free equation holds for every $F$, since

$$
\begin{aligned}
 \partial^a(W_F)_{abcd}&=F'(u)(du)^aL_{ab}L_{cd}=0,\\
 (du)^aL_{ab}&=l^2m_b-(l\cdot m)l_b=0.
\end{aligned}
 \tag{R15}
$$

Where $F\ne0$, the matrix in (R5) is $Q_F=Faa^{\mathsf T}$ with
$a=(1,-i,0)^{\mathsf T}$, $a\cdot a=0$.
It is nonzero with square zero, hence type N with $I=J=0$.
Its real annihilator is $\mathbb R\,du$, and its principal future null vector is $\partial_t+\partial_r$.
Direct contraction of $L$ also requires $w^t-w^r=w^x=w^y=0$, checking that line again.

The exact normalization is

$$
\begin{aligned}
 T_{C_F}&=|F(u)|^2(du)^{\otimes4},\\
 \kappa_{C_F}(q)&=\frac{|F(u)|^2(du(q))^4}{252}.
\end{aligned}
 \tag{R16}
$$

For the constant, $L_a{}^e\bar L_{be}=2l_al_b$ and
[FR, Eq. (2)](https://arxiv.org/abs/1010.1123v1), with $\widehat{\mathcal W}=W/2$, reads
$T_{abcd}=W_a{}^e{}_c{}^f\bar W_{bedf}/4$.
Substitution gives $4|F|^2l_al_bl_cl_d/4$.
At $q=\partial_t$, $\|E\|^2=\|B\|^2=2|F|^2$, independently checking the quarter normalization.
A timelike vector cannot be orthogonal to a nonzero null covector, so the reading is strictly positive where
$F\ne0$. Within this family, equality of the entire profiles is exactly $|F|=|G|$ at every point:
sufficiency follows from (R16), and necessity by taking $q=\partial_t$.

First take $F=1$, $G=e^{ih(u)}$ for any smooth real $h$, for example $h(u)=u$.
Both fields are everywhere nonzero and source-free with the same profile.
Their unique relative phase is $z=e^{ih(u)}$, with $\alpha=h'(u)du$; it varies whenever $e^{ih}$ does.
These nonzero candidates are not the curvature of the flat metric itself.

**A circle-valued phase need not have a real lift.** Fix $L_*>0$ and quotient by the infinite cyclic group
generated by the translation

$$
 (t,x,y,r)\longmapsto(t+L_*/2,x,y,r-L_*/2).
$$

In null coordinates this is $u\mapsto u+L_*$, with $v,x,y$ fixed.
The action is free and properly discontinuous: a compact set has bounded $u$ and meets only finitely many of its
translates. The quotient is the smooth manifold $(\mathbb R/L_*\mathbb Z)\times\mathbb R^3$.
Every translation has identity derivative, so the metric, orientation, $\partial_t$ and the parallel tensors
$du,dv,dx,dy,L,W_0$ all descend.
The quotient metric is $-(du\otimes dv+dv\otimes du)/2+dx^2+dy^2$, flat and Lorentzian, and
$\partial_t$ remains a global future unit timelike field.
The quotient has closed null curves; only orientation and time orientation are required here, with no additional
causality assumption.

On the cover, $W_C=W_0$, $W_D=e^{2\pi iu/L_*}W_0$ are translation invariant, so descend to smooth nowhere-zero
source-free fields on the quotient. Their invariants vanish and their profiles agree by (R16).
The map $z=e^{2\pi iu/L_*}$ is globally circle valued although $u$ is only a circle coordinate, and
$\alpha=(2\pi/L_*)du$ is a global one-form.
The loop $u\in[0,L_*]$ with other coordinates fixed has integral $2\pi$.
A global $z=e^{i\theta}$ would make $\alpha=d\theta$ have zero integral, a contradiction.

**The fields can extend smoothly through zero while the phase cannot.** On the original $\mathbb R^4$, take

$$
 F(u)=\begin{cases}e^{-1/u^2},&u>0,\\0,&u\le0,\end{cases}
 \qquad
 G(u)=\begin{cases}e^{-1/u^2+i/u},&u>0,\\0,&u\le0.\end{cases}
$$

Both are smooth and flat at zero. The needed derivative estimate is as follows.
For $0<u\le1$, their $n$-th derivatives are their displayed exponentials times polynomials in $u^{-1}$ of
degree at most $3n$. Inductively, differentiating the polynomial raises degree by at most one, and differentiating
the exponential multiplies by $2u^{-3}$ or $2u^{-3}-iu^{-2}$.
Thus for every nonnegative integer $k$,

$$
 |F^{(n)}(u)|+|G^{(n)}(u)|\le A_nu^{-3n}e^{-1/u^2}=o(u^k).
$$

For the last limit put $y=1/u$, choose $2N>3n+k$, and use the exponential-series bound
$e^{y^2}\ge y^{2N}/N!$ to get $y^{3n+k}e^{-y^2}\le N!y^{3n+k-2N}\to0$.
Every derivative extends continuously by zero; choosing $k=1$ makes its difference quotient at zero vanish.
Induction proves smoothness of all orders of the piecewise functions.
The two fields in (R14) are consequently smooth on all of space, source-free by (R15), and zero on $u\le0$.
Their profiles agree everywhere because $|F|=|G|$, while the unique phase on the connected nonzero locus $u>0$
is $e^{i/u}$.
Along $u_n=(2\pi n)^{-1}$ it is $1$, and along $\tilde u_n=(2\pi n+\pi)^{-1}$ it is $-1$.
Holding the other null and transverse coordinates fixed shows that it has no limit at any point of the boundary
$u=0$.

Constants on distinct nonzero components need not agree either.
Take $F(u)=e^{-1/u^2}$ for $u\ne0$, $F(0)=0$, and set $G=c_+F$ for $u>0$, $G=c_-F$ for $u<0$, $G(0)=0$,
with arbitrary $c_\pm\in U(1)$.
The same estimate on each side proves smoothness and flatness, and (R15)–(R16) verify the equations and profiles.
The two relative constants can differ.
These zero-boundary behaviors preserve nonzero pointwise uniqueness and do not alter BL's reconstruction hypotheses.

## H.6.8 Connected Type Changes and Exceptional Controls {#sec-ou-apph-weyl-mixed-field-examples}

To test why a single non-N point does not give global rigidity, introduce the opposite null direction:

$$
 K=F_1+iF_2=dv\wedge(dx+i\,dy),\qquad W_1=K\otimes K.
$$

The preceding component computations with $v,K$ give its algebraic Weyl symmetries, self-duality, real principal
line $\mathbb R\,dv$, and the source-free equation for every smooth amplitude depending on $v$.
Let $g(v)=0$ for $v\le0$, $g(v)=e^{-1/v^2}$ for $v>0$, and let $h(u)$ be the same real flat function.
Work on the open domain

$$
 U=\{u<0\}\cup\{v<0\},\qquad
 W_C=W_0+g(v)W_1,\quad z=e^{ih(u)},\quad W_D=zW_C.
 \tag{R17}
$$

The half-spaces have nonempty connected intersection, so $U$ is connected.
The tensors $W_0,W_1$ are linearly independent and the first amplitude is $1$, so $C$ is nowhere zero.
Both summands are separately source-free. For $D$ the additional divergence term is

$$
 izh'(u)(du)^a\bigl((W_0)_{abcd}+g(v)(W_1)_{abcd}\bigr)=0.
$$

The first contraction vanishes; the other coefficient $h'(u)g(v)$ is zero because $h'=0$ for $u\le0$, while
$u>0$ in $U$ forces $v<0$. This verifies the same equation for $D$ directly.
Put $a=(1,-i,0)^{\mathsf T}$, $b=(1,i,0)^{\mathsf T}$. Then

$$
\begin{aligned}
 Q_C&=aa^{\mathsf T}+g(v)bb^{\mathsf T},\\
 a^2=b^2&=0,\quad a\cdot b=2,\\
 I_C&=8g(v),\qquad J_C=0.
\end{aligned}
 \tag{R18}
$$

Indeed $Q_Ca=2gb$, $Q_Cb=2a$, $Q_Ce_3=0$, giving characteristic polynomial $x(x^2-4g)$.
For $v>0$ the three roots are distinct and the type is I; for $v\le0$ it is N.
Where $g\ne0$ in $U$ one has $u<0$, hence $z=1$; where $g=0$ one has $I_C=0$.
The scalar constraint therefore holds everywhere, and duality invariance of BR gives equality of the entire
labelled profiles. The phase varies on $\{u>0,v<0\}$ but is constant on the type-I part, explicitly ruling out
global rigidity from a single point.

The same computation realizes a two-dimensional invariant span without changing type.
On all of flat space take $W_C=W_0+e^{iv}W_1$.
Both summands are source-free, the field is nowhere zero and type I everywhere, and (R18) gives
$I_C=8e^{iv}$, $J_C=0$.
The values at $v=0,\pi/2$ span $\mathbb C$ over $\mathbb R$.
Its source-free equal-profile comparisons therefore have exactly the two constant phases $z=\pm1$.

Finally, actual constant fields give controls for every constant-phase alternative.
In the flat tetrad, any constant complex symmetric trace-free matrix $Q$ has constant real symmetric trace-free
$E=\operatorname{Re}Q$, $B=-\operatorname{Im}Q$.
H.4.7 constructs a constant real Weyl candidate, and its self-dual components in (R5) are constant, so its
divergence is zero. Take $\omega=-1/2+i\sqrt3/2$. Then

$$
 Q_Z=\operatorname{diag}(1,\omega,\omega^2),\qquad I=0,\quad J=3.
$$

Its three distinct eigenvalues give nonnilpotent type I.
The identities $1+\omega+\omega^2=0$, $\omega^3=1$ verify the displayed traces.
At $\partial_t$, $\|E\|^2=\|B\|^2=3/2$, so $\rho=3/4$, $\kappa=1/336$.
Every constant unit phase preserves equation and profile, but (R3) excludes any nonconstant phase on a connected
nonzero domain. The other exceptional type-I matrix $Q=\operatorname{diag}(1,-1,0)$ has three distinct eigenvalues,
$I=2$, $J=0$, and exactly the allowed constants $\pm1$.

Nonreal one-dimensional spans are also realized by constant source-free fields:
take $Q_\gamma=e^{i\gamma}\operatorname{diag}(1,-1,0)$.
Then $I=2e^{2i\gamma}$, $J=0$, with exactly the allowed phases $\{\pm1,\pm e^{-2i\gamma}\}$.
For $\gamma=\pi/4$ these are $\{\pm1,\pm i\}$; for $\gamma=\pi/8$ they are
$\{\pm1,\pm e^{-i\pi/4}\}$, giving four distinct real tensors.
At $\gamma=0$ the two pairs coincide. Thus zero span, a real line, a nonreal line and a two-dimensional span
all have actual smooth source-free representatives.

For a type-III control put $c=(1,i,0)^{\mathsf T}$, $d=(0,0,1)^{\mathsf T}$, and

$$
 Q_{III}=cd^{\mathsf T}+dc^{\mathsf T}
 =\begin{pmatrix}0&0&1\\0&0&i\\1&i&0\end{pmatrix}.
$$

Since $c^2=c\cdot d=0$, $d^2=1$, one has $Q_{III}^2=cc^{\mathsf T}\ne0$, $Q_{III}^3=0$.
Its minimal polynomial is $x^3$, so it is type III with $I=J=0$.
At $\partial_t$, $\|E\|^2=\|B\|^2=2$, giving $\rho=1$, $\kappa=1/252$.
Its entire circle of constant phases is allowed, but every smooth source-free equal-profile phase on a connected
nonzero domain is still constant.
These controls distinguish zero quadratic trace from a nonzero real annihilator; the uniform reason is H.6.3,
rather than the finite examples.

## H.6.9 The Scope of Differential Reconstruction and Sources {#sec-ou-apph-weyl-relative-phase-sources}

Bergqvist–Lankinen (BL) study reconstruction of a candidate satisfying a field equation from a tensor.
[Their §3, `th:evenindexRainich`](https://arxiv.org/abs/gr-qc/0405004v2) requires an even-rank symmetric spinor
factorization $T=\Phi\bar\Phi$, $\nabla\cdot T=0$, and the explicit condition $T\cdot T\ne0$.
The rank-four `cor:d4` in §4 retains factorization, divergence and nonzero contraction;
`cor:Rai4`, `cor:Rai4s` combine these with the algebraic Rainich identity in `th:RaiBR`.
Their differential one-form divides by $T\cdot T$; local closedness supplies a phase potential on a suitable
small neighborhood. H.6.6 distinguishes this local integrability from a global real lift by its period conditions.

BL's expression $CC+*C*C$ in `th:RaiBR` and `cor:Rai4` is $4T_C$ here.
This constant scaling changes neither divergence-freeness, nonzero self-contraction nor the quotient defining
the differential one-form. Complete symmetry and H.5.3, Eq. (F4), give

$$
 T_C\cdot T_C=\operatorname{Tr}\mathscr T_C^2=|I_C|^2,\qquad
 (4T_C)\cdot(4T_C)=16|I_C|^2.
$$

The nonzero denominator therefore requires exactly nonzero quadratic trace; it does not merely exclude nilpotent
Petrov classes. For example, H.6.8's constant type-I $Q_Z$ has $T\cdot T=0$, $J=3\ne0$,
and FR §5.5 expressly includes this class.
BL's section title mentioning I, II and D, and its subsequent prose associating zero contraction with III or N,
cannot replace the displayed nonzero-denominator hypothesis.
The present comparison starts with two already source-free candidates and uses (R8) and the uniform real
annihilator to handle these cases, without extending BL's reconstruction to zero denominators.

The whole proof uses the tensor equation (R1) directly, without a differential spinor equivalence or global spin
structure. BL's quoted Bell–Szekeres actual-curvature identification results are not inputs here.
The nonzero candidates on a flat background explicitly distinguish candidates from metric curvature.
This comparison derives neither the background nor (R1) from RH or native orthogonality, nor universal coupling
or an actual metric reconstruction.
[H.5.7's volume interpretation](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-conditional-volume) still
requires its independent geometric hypotheses and the small-scale limit at each fixed observer before comparing
observers; no additional volume result is asserted here.
The book retains **4/4 model witnesses and 0/4 first-principles derivations**.

- **FR.** Joan Josep Ferrando and Juan Antonio Sáez, *Obtaining the Weyl tensor from the Bel–Robinson tensor*,
  General Relativity and Gravitation **42** (2010), 1469–1490,
  [10.1007/s10714-009-0921-8](https://doi.org/10.1007/s10714-009-0921-8),
  [arXiv:1010.1123v1](https://arxiv.org/abs/1010.1123v1).
  Eqs. (1)–(2) and §2.2 support the quarter normalization, complete symmetry, trace-freeness and eigenvalue relation;
  §2.1 gives the operator classification; §3.5, `w-can-N`, gives the type-N square;
  §§5.1–5.5 give established uniqueness in all nonzero classes; Appendix A.2 gives operator action.
  Full convention and class matching, and the direct U1/U2 proof, are in H.5.3 and H.5.4 respectively.
- **BL.** G. Bergqvist and P. Lankinen, *Algebraic and differential Rainich conditions for symmetric trace-free
  tensors of higher rank*, [arXiv:gr-qc/0405004v2](https://arxiv.org/abs/gr-qc/0405004v2).
  The comparison uses §3, `th:evenindexRainich`, and §4, `th:RaiBR`, `cor:d4`, `cor:Rai4`, `cor:Rai4s`,
  retaining their factorization, divergence, algebraic and nonzero-contraction hypotheses.
  It does not use the subsequently quoted actual-curvature identification results.
