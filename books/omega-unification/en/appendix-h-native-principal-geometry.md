# A sharp obstruction to a common metric for coordinate plaquettes and five-step Weyl fields {#sec-ou-apph-native-principal-geometry}

Can the [gauge–Higgs action](appendix-h-native-higgs-positive-weight.md#thm-ou-apph-native-higgs-positive-weight) of [1], the [three light Weyl branches](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null) of [2, §H.4.2] and the [flat Regge lattice](ch10-regge-gravity-and-spin2.md#sec-ch10-spin2-reflection-shear) of [4, §10.2] use one Euclidean metric in their leading derivative terms? **No.** The Weyl and Regge terms agree. Two transverse color fields with the same wave covector have identical plaquette costs, yet their costs in that metric differ by a factor of five. This discrepancy persists for every choice of six positive plaquette stiffnesses. Even after optimal rescaling, the worst relative error in the metric cost is at least $2/3$. Equal stiffnesses attain this bound.

The distinction matters for a common action. A trace on a complete Weyl generation fixes relative costs of *internal* generators [1, §2.4], [6]. The contraction between spacetime planes is a separate part of the action. The [free metric and species count](ch07-s02-lattice-weyl-and-taste-matching.md) are known [2, 3]. Here we compare their metric with the gauge contraction on the quotient by gauge transformations, using the constitutive viewpoint of [7] and distinguishing the coordinate and physical frames as in [8, 9]. The calculation uses exact transports of smooth fields, with fixed bare parameters, before integration over the fields.

## 1. Metric test and main result {#sec-ou-apph-native-principal-result}

Use coordinate-chain positions $x=hm$ with spacing $h$ and lattice site $m$. Write $e_i$ for the four coordinate vectors and $e^i$ for the dual covectors. In component columns put $s=(1,1,1,1)^{\mathsf T}$ and $J=ss^{\mathsf T}$. The declared tangent metric, its dual on covectors and the metric volume element are

$$
 g=I-J/5,\qquad G=g^{-1}=I+J,\qquad
 dV_g=\sqrt{\det g}\,d^4x=d^4x/\sqrt5 .
 \tag{1}
$$

Indeed $J^2=4J$, and $g$ has eigenvalue $1/5$ on the diagonal and $1$ on its three-dimensional complement.

For a positive definite symmetric **cometric** $M$ (the inverse tangent metric), put $q_M(k)=k^{\mathsf T}Mk$. A scalar uses $q_M$. A two-component Weyl symbol in orthonormal spin frames has determinant proportional to $q_M$. A gauge potential has covector amplitude $a$ in each internal direction. For $k\ne0$ the amplitude is taken modulo $a\mapsto a+\lambda k$. Write $F=k\wedge a$, with $F_{ij}=k_i a_j-k_j a_i$. The metric cost and the coordinate-plaquette cost on this quotient are

$$
\begin{aligned}
 E_M(k,a)&=q_M(k)q_M(a)-(k^{\mathsf T}Ma)^2
          =F^{\mathsf T}(\Lambda^2 M)F,\\
 W_w(k,a)&=\sum_{i<j}w_{ij}F_{ij}^2,\qquad w_{ij}=w_{ji}>0 .
\end{aligned}
\tag{2}
$$

Here $\Lambda^2 M$ is the matrix of two-row, two-column minors of $M$ in the basis $e^i\wedge e^j$, $i<j$. The Gram determinant of $M^{1/2}k,M^{1/2}a$ gives the first line. We use real amplitudes, or the Hermitian extension for Fourier coefficients.

We compare the highest derivative terms of each kinetic block with their stated spacing factors. A **common metric** must give all the physical principal forms in one coordinate system. It induces $E_M$ on each massless gauge direction, the Clifford contraction in (B5) in a frame for $M$, and the tensor in (C1) with inverse metric $M$. Constant densities and positive sector factors can be absorbed in the normalizations. A local linear change of field components acts at a point by a constant invertible matrix and must induce a map of the physical classes. It cannot depend on momentum. In Euclidean signature equality of the empty real characteristic sets away from zero would say nothing about this test.

::: {.theorem #thm-ou-apph-native-principal-geometry title="Common-metric obstruction for coordinate plaquettes and five-step Weyl fields" status="written-proof" proof="pf-ou-apph-native-principal-geometry" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4470"}

Let $D=\mathbb C^3\oplus\mathbb C^2$ carry the defining action of $S(U(3)\times U(2))$. Take the independent Haar and round unit-column measure with prescribed positive radii, the profile, cutoffs and finite real $p=\alpha\beta\ge63$ of (A1)–(A2), and the original ordered five-step overlap at mass $139/40$ on $D^*\oplus\Lambda^2D\oplus\mathbf1$ of (B1). Refine periodic boxes as in Appendix A about the identity connection and a parallel unit column. Allow any common real spin boundary signs. Use the flat squared-edge geometry and the long-wave metric block of [4] as specified in Appendix C.

1. At the three centers with all four momentum coordinates equal to $\theta=0,2\pi/5,-2\pi/5$, respectively, the projected light maps have the same chirality and the same cometric $G$. Their first derivative coefficients, in the normalization $D_{\rm ov}=1+\chi\operatorname{sign}H$ of (B1), are

   $$
   z_\theta=\frac{\cos\theta}{5\cos\theta-61/40}.
   \tag{3}
   $$

   The gauge derivative form is $W_w$ with $w_{ij}=1$. The unit-column derivatives contract with $I$ and mix with the broken gauge components as in (A6)–(A8).

2. No common metric exists, even with one shared invertible real linear change of coordinates and constant invertible local field and coupling normalizations. For any six finite positive scalar weights on the existing plaquette **action terms**, define

   $$
   m_w=\min_{k\wedge a\ne0}\frac{W_w(k,a)}{E_G(k,a)},\qquad
   M_w=\max_{k\wedge a\ne0}\frac{W_w(k,a)}{E_G(k,a)} .
   $$

   Then $0<m_w\le M_w<\infty$ and

   $$
   \frac{M_w}{m_w}\ge5,
   \qquad
   \frac{M_w}{m_w}=5\quad\Longleftrightarrow\quad
   \exists\,w>0\quad\forall\,i<j,\quad w_{ij}=w .
   \tag{4}
   $$

3. The gauge derivative form alone admits a metric exactly when

   $$
   w_{12}w_{34}=w_{13}w_{24}=w_{14}w_{23}.
   \tag{5}
   $$

   Its cometric is then diagonal in the chain coordinates, unique up to scale. The same criterion follows from requiring a metric square for the reduced characteristic polynomial, or just requiring that every additional complex null mode occur on a single metric cone. Section 3 determines the mixed plane terms required for full agreement with $G$.

:::

::: {.proof #pf-ou-apph-native-principal-geometry}

The proof follows Auric and Lexa, *Omega Unification*, [original English text, §1, Theorem, §§2–4 and Appendices A–C](https://github.com/the-omega-institute/trureturing-books/blob/d2fc2f2dbcbfcec0629edf8b638fc4384377668b/books/omega-unification/en/appendix-h-native-principal-geometry.md#L7-L570).

The theorem concerns smooth tests and their principal symbols. Appendix A keeps the different powers of $h$ in the actual action. Appendix B passes through the spectral sign on sampled profiles. Those two derivations already suffice for the obstruction. Appendix C identifies the same target metric from the squared lengths and the signed conserved-source pole. The comparison uses the indicated kinetic blocks, without adding any mixed gauge–gravity term.

## 2. Proof on physical polarizations {#sec-ou-apph-native-principal-polarizations}

### 2.1 What a change of variables can do {#sec-ou-apph-native-principal-transformations}

In $y=Lx$ coordinates, $k$ and $a$ become $L^{-\mathsf T}k,L^{-\mathsf T}a$, the cometric becomes $LML^{\mathsf T}$, the tangent metric becomes $L^{-\mathsf T}M^{-1}L^{-1}$ and $d^4x=|\det L|^{-1}d^4y$. In particular the two-form $F$ transforms by the exterior square of the covector map. The same pullback undoes the coordinate change for every sector. It preserves the range of the ratios in (4) up to an overall normalization. This local tensor comparison permits arbitrary $L\in GL(4,\mathbb R)$, whether or not $L$ preserves a particular torus lattice.

For example, take $L=E=g^{1/2}$ as in Appendix B. In these orthonormal Regge coordinates the Weyl and Regge cometrics become $EGE^{\mathsf T}=I$. The original gauge and unit-column cometrics become $E I E^{\mathsf T}=I-J/5$, now acting on the new **covectors**. A density cannot remove this difference. In fact the four-dimensional metric gauge density $(\det M)^{-1/2}E_M$ is unchanged even by $M\mapsto cM$ for $c>0$, since the two factors scale by $c^{-2}$ and $c^2$.

The three light symbol determinants per internal slot are $z_\theta^2 q_G(k)$ by (B5). Arbitrary constant invertible complex changes on the independent rows and columns, even mixing branches and internal slots, multiply the full symbol determinant by a nonzero constant. Its momentum dependence is $q_G(k)^{48}$, from $3\cdot16$ two-component blocks. A common positive $q_M$ must therefore be proportional to $q_G$, by taking positive roots on real $k\ne0$ and polarizing. After removing the common Fourier factor, the real matrix of a complex linear map has determinant equal to the squared modulus of its complex determinant, since its complexification splits into the map and its conjugate. Thus even real changes of the doubled components give the same conclusion. A change of orthonormal spin frame leaves the metric intact. Reversing orientation changes the handedness convention simultaneously.

For each unbroken internal direction (A8) gives precisely the space of potentials modulo $\mathbb R k$. It contains the color sector for every $k\ne0$. The kernel of $W_w(k,\cdot)$ before taking the quotient is exactly $\mathbb R k$, since all squares have positive coefficients and $k\wedge a=0$ forces $a$ proportional to $k$. The metric cost has the same kernel. For a space $U$ of internal components with a positive inner product the kernel is $k\otimes U$. A constant linear map of potentials inducing an invertible map of these quotients for every $k$ must take $k\otimes U$ onto $k\otimes U'$ after the common coordinate change has been undone. Testing $e^i$ gives a map $B_i$ on each internal copy. Testing $e^i+e^j$ gives $B_i=B_j$. Thus the map is $I\otimes B$. On a fixed internal line it changes the cost by a constant. This argument also applies to the derivative part for all gauge components.

Before removing the unit-column tangent, grade (A6) by the number of differences, keeping $h^{-2}$ as a coefficient. The two-difference symbol has the potential block above and a positive tangent block proportional to $|k|^2 I_3$, with $k$ replaced by $\widehat k$ on the lattice. Its kernel is $(k\otimes U,0)$ in the homogeneous comparison. A constant congruence between such block forms must send the potential space into itself by the preceding argument. Any remaining tangent-to-potential block must lie in every potential kernel, by vanishing of the mixed second-order block and invertibility on potentials. Their intersection is zero.

One can check this restriction directly on the **mixed gauge orbits**, before even comparing costs. By (A5)–(A8) the infinitesimal orbit at a frequency has amplitudes $(-\mathrm{i}k\otimes\lambda,\mathcal B\lambda)$, with the map $\mathcal B$ onto the three real tangent components, complexified in Fourier space. Use primes for a second description with the same gauge content. Suppose a constant invertible block matrix

$$
 \begin{pmatrix}A&C\\D_0&E_0\end{pmatrix}
$$

on potentials and tangents maps each such orbit onto the corresponding primed orbit. At $k$ and $-k$ the target potential parts both lie in $k\otimes U'$. Adding them gives $2C\mathcal B\lambda$ in that space for every $k$, hence $C=0$. Subtraction gives $A=I\otimes B$ by the basis test above. At $k\ne0$ the primed parameter must then be $B\lambda$. Comparing tangent parts at opposite frequencies gives $D_0=0$ and $E_0\mathcal B=\mathcal B' B$. In particular $B$ takes $\ker\mathcal B$ onto $\ker\mathcal B'$. This also works for (A6) with the midpoint phases of (A8), by taking opposite frequencies with one or two nonzero components of $\widehat k$.

In the aligned variables of (A8), the zero-momentum mass form likewise singles out the unbroken space by its kernel. This gives the same test without counting an extra physical Higgs scalar. The fixed-frequency expansion (A7) contains a finite edge correction involving derivatives of the broken potential. It vanishes identically on the unbroken test. Section 3.1 gives a further rank argument independent of the splitting of the principal symbols.

The same comparison can be made with conserved sources. In one unbroken direction, pair a vector $j$ with $a$ by $j^{\mathsf T}a$. This descends to the quotient exactly when $k^{\mathsf T}j=0$. The response of the metric matrix in (12) to such a source is represented by $a=M^{-1}j/q_M(k)$, as direct multiplication shows. Its inverse quadratic form is therefore

$$
 R_M(k,j)=\frac{j^{\mathsf T}M^{-1}j}{q_M(k)} .
$$

For $W_w$ take the inverse on the same quotient, denoted by $R_w$ on its dual. At each nonzero real $k$ choose a basis of the quotient orthonormal for $E_G$ and diagonalizing $W_w$. If the positive diagonal entries are $\lambda_1,\lambda_2,\lambda_3$, then in the dual basis $R_G$ is the identity and $R_w$ has entries $1/\lambda_i$. Thus the extreme nonzero-source ratios $R_w/R_G$ over all $k$ are $1/M_w$ and $1/m_w$. This basis choice computes invariants at each $k$. The field maps in the equivalence test remain constant. These inverses describe the linearized unbroken Hessian with its overall coefficient removed.

### 2.2 A sharp bound for all directions {#sec-ou-apph-native-principal-bound}

Let $|F|^2=\sum_{i<j}F_{ij}^2$ and $(\iota_s F)_j=\sum_i F_{ij}$, extending the entries antisymmetrically. Expanding (2) with $G=I+J$ gives

$$
\begin{aligned}
 E_G&=|F|^2+|\iota_s F|^2,\\
 \frac{E_G}{|F|^2}&=1+|\operatorname{proj}_{\Pi}s|^2,
 \qquad \Pi=\operatorname{span}\{k,a\}.
\end{aligned}
\tag{6}
$$

The projection uses the coordinate Euclidean product to identify the columns. Indeed any nonzero simple $F$ is a multiple of $u\wedge v$ for an orthonormal basis $u,v$ of $\Pi$, and contraction gives the same multiple of $(s\cdot u)v-(s\cdot v)u$. The extreme ratios $1,5$ occur exactly for $\Pi\subset s^\perp$ and $s\in\Pi$, respectively. At fixed $k\ne0$ choose $a\perp k$ in its class and put $s_\perp=s-(s\cdot k)k/|k|^2$. Then

$$
 E_G(k,a)=q_G(k)|a|^2+|k|^2(s_\perp\cdot a)^2 .
$$

On that three-space the relative eigenvalues against $E_I$ are $q_G(k)/|k|^2$ twice and $5$ once, since $|s_\perp|^2=4-(s\cdot k)^2/|k|^2$. All three coincide exactly for $k$ parallel to $s$. The scalar symbols satisfy $q_G(k)=q_I(k)$ exactly for $k\perp s$, where the three relative eigenvalues are $1,1,5$. When $F=0$ both forms vanish and the ratio is undefined.

The extrema in (4) exist by restricting to orthonormal pairs, a compact set, and $W_w$ lies between the least and greatest weights times $|F|^2$. For real $k$ and complex amplitudes with a common internal inner product, both Hermitian costs sum the real costs of the real and imaginary components in an orthonormal internal basis. The ratio is a weighted average of the nonzero components' ratios with weights proportional to their metric costs, omitting pure gradients. Thus the bounds are the same, with equality precisely when every contributing component attains the same extreme.

For each pair $i<j$ take the following covector and two polarizations, writing $s$ also for the column of ones in the dual basis,

$$
 k=e^i-e^j,\qquad a_+=s,\qquad a_-=2(e^i+e^j)-s .
 \tag{7}
$$

Both are transverse for $I$ and $G$. Their $ij$ component of $F$ is $2$, the four components joining the pair to its complement have modulus $1$, and the complementary component $F_{rl}$ vanishes, where $\{r,l\}$ is the complementary pair. With $T_w=\sum_{m<n}w_{mn}$ the two costs are

$$
 W_w(k,a_\pm)=D_{ij}:=T_w+3w_{ij}-w_{rl},
 \qquad E_G(k,a_+)=40,\qquad E_G(k,a_-)=8 .
 \tag{8}
$$

Consequently $M_w\ge D_{ij}/8$ and $m_w\le D_{ij}/40$ for every pair. Equality in (4) forces both bounds to be equalities for every pair. All $D_{ij}$ must agree. Comparing complementary pairs first gives $w_{ij}=w_{rl}$ and then $D_{ij}=T_w+2w_{ij}$ forces equal weights. Conversely for common weight $w$, (6) gives $m_w=w/5$ and $M_w=w$, with the equality planes specified there. This proves (4). The two plaquette costs in (8) remain equal under any common scalar rescaling of the weights, so even a sequence of such normalized diagonal costs cannot converge on every polarization to a nonzero multiple of $E_G$.

If the two internal inner products differ, diagonalize the plaquette inner product in an orthonormal basis for the metric one, with positive eigenvalues $d_j$. The same averaging gives overall extrema $m_w\min_j d_j$ and $M_w\max_j d_j$, attained on single internal directions. The ratio is at least $M_w/m_w$, with equality precisely for proportional internal products.

For a single internal direction, rescale $W_w$ by a common factor $\lambda>0$. The smallest possible worst relative error $|\lambda W_w/E_G-1|$ is

$$
 \min_{\lambda>0}\max\{|\lambda m_w-1|,|\lambda M_w-1|\}
 =\frac{M_w-m_w}{M_w+m_w}\ge\frac23 .
$$

The maximum is attained at an endpoint by convexity. The unique minimizing scale $\lambda=2/(M_w+m_w)$ balances the decreasing error $1-\lambda m_w$ against the increasing error $\lambda M_w-1$. By (4) the value $2/3$ occurs only for equal weights and then $\lambda w=5/3$ in the units of (2). This optimizing scale depends on the chosen reference normalization and gives no gauge coupling prediction.

### 2.3 Exact periodic fields realizing the test {#sec-ou-apph-native-principal-periodic}

Take all periods $2\pi$, $h=2\pi/N$, $N$ a growing multiple of five, and $(i,j)=(1,2)$ in (7). The Hermitian color generator $X=\operatorname{diag}(1,-1,0,0,0)/\sqrt8$ has $\|X\|_{\mathcal R}=1$ in (A3). For either choice set

$$
 A(x)=tX\cos(x_1-x_2)\,a_\pm,\qquad n(x)=n_*=(0,1)^{\mathsf T}
 \tag{9}
$$

with fixed real $t\ne0$. Transport on every link is the exponential of $i$ times the exact line integral of $A$. All transports commute, have trivial weak block and satisfy the determinant constraint. Thus every edge mismatch vanishes. The plaquette exponent is $iX$ times the signed flux of $-t\sin(x_1-x_2)k\wedge a_\pm$. The flux is bounded by $2|t|h^2$, and so is the defect, by $|e^{iu}-1|\le |u|$ on each eigenvalue and $\|X\|_{\mathcal R}=1$. Both configurations therefore have positive-density neighborhoods for all sufficiently large $N$.

The two configurations are distinct even modulo finite gauge transformations. Base the $12$ and $13$ loops at $x=(h,0,0,0)$. For $0<h<\pi/2$, the sine is positive in the interior of each square. The two nonzero fluxes have the same sign for $a_+$ and opposite signs for $a_-$. For sufficiently small $h$ the principal matrix logarithms of the two holonomies in $D$ are exactly $iX$ times these fluxes. The trace of their product has opposite signs on the two configurations since $\operatorname{Tr}_D X^2>0$. This trace is invariant under simultaneous conjugation at $x$.

At each plaquette the two fluxes agree up to sign. Inversion preserves the exact defect, so the original bosonic actions agree at every such refinement, also with separate plane weights. The limiting gauge costs are both $t^2\kappa_G(2\pi)^4 D_{12}/4$ by (A4) and the mean of $\sin^2$. A metric contraction with $G$ replaces $D_{12}$ by $40$ and $8$ up to one common normalization. This realizes (8) within the original support, with the same Higgs background and the same fermion operator prescription.

## 3. Which six stiffnesses come from a metric? {#sec-ou-apph-native-principal-stiffnesses}

### 3.1 The reduced characteristic polynomial {#sec-ou-apph-native-principal-characteristic}

Hehl and Obukhov [7, §§9–12] start with a local linear constitutive relation in four-dimensional premetric electrodynamics. In their source-free Hadamard analysis the field strength is continuous and the jump amplitude $f$ of its first derivatives satisfies $k\wedge f=0$, hence $f=k\wedge a$. Removing the freedom to add a multiple of $k$ to $a$ leads to a quartic Fresnel equation, insensitive to the axion term. They impose absence of vacuum birefringence to obtain a double light cone and relate Lorentzian signature to the relative signs of the induction laws. Here we have a real symmetric Euclidean action Hessian. We derive the quartic and its square criterion directly.

Let $L_w(k)$ be the matrix of $W_w(k,\cdot)$. Its entries and its adjugate (the transposed cofactor matrix) satisfy

$$
\begin{aligned}
 (L_w)_{ii}&=\sum_{j\ne i}w_{ij}k_j^2,\qquad
 (L_w)_{ij}=-w_{ij}k_i k_j\quad(i\ne j),\\
 \operatorname{adj}L_w(k)&=\Phi_w(k)\,kk^{\mathsf T}.
\end{aligned}
\tag{10}
$$

For real $k\ne0$ the kernel and symmetry give the second line with a positive scalar, since the other three eigenvalues are positive. To see its polynomial content, flip any one coordinate of $k$. This conjugates $L_w$ by the same sign matrix, so every diagonal cofactor is even in each coordinate. The $i$th such cofactor vanishes at $k_i=0$ because the remaining three-coordinate block then kills the remaining $k$. It is divisible by $k_i^2$. The resulting homogeneous quartics agree wherever all coordinates are nonzero, hence identically. This proves (10) also at zero and by polynomial extension over $\mathbb C$. In an orthonormal basis of $k^\perp$ for real $k\ne0$ the determinant of the restricted form is $|k|^2\Phi_w(k)$. The extra factor comes from the length of the kernel vector in (10).

On the plane of $k_i,k_j$, with complementary indices $r,s'$ and both other components zero, (10) gives

$$
 \Phi_w(k)=w_{ij}
 (w_{ir}k_i^2+w_{jr}k_j^2)
 (w_{is'}k_i^2+w_{js'}k_j^2).
 \tag{11}
$$

Indeed the $ij$ block is the outer product of $(k_j,-k_i)$ with itself times $w_{ij}$, and the other two eigenvalues are the two displayed factors. These six restrictions determine the whole quartic, since only $k_i^4$ and $k_i^2k_j^2$ can occur. In particular no directions are lost at a vanishing component.

For a metric,

$$
 L_M^{\rm met}=q_M M-(Mk)(Mk)^{\mathsf T},\qquad
 \operatorname{adj}L_M^{\rm met}=(\det M)\,q_M^2\,kk^{\mathsf T}.
 \tag{12}
$$

Factor $M^{1/2}$ on both sides of $q_M I-uu^{\mathsf T}$, $u=M^{1/2}k$. The middle adjugate is $q_M^2 uu^{\mathsf T}$ from the three eigenvalues $q_M$ on $u^\perp$. The adjugate of $B^{\mathsf T}LB$ is $(\det B)^2 B^{-1}(\operatorname{adj}L)B^{-\mathsf T}$ for invertible $B$, first by the inverse formula for nonsingular $L$, then by continuity. This proves (12) and gives the covariance of (10) under a common basis change, up to a constant density.

A fixed gauge chart gives a useful check. Fix a coordinate Euclidean unit vector $v$ and represent each class by $a(v)=0$ where $k(v)\ne0$. If $P_v$ has orthonormal columns spanning that hyperplane, the last cofactor in the basis $[P_v,v]$ gives

$$
 \det(P_v^{\mathsf T}L_wP_v)=k(v)^2\Phi_w(k).
$$

A constant invertible change of the three components of the representative multiplies this determinant by a nonzero constant. Even if a metric chart uses a different normal $v'$, proportionality on the common open set implies a polynomial identity everywhere. The real zeros away from the origin are exactly the chart hyperplanes, by positivity. Thus $v'$ is parallel to $v$ and cancellation forces $\Phi_w$ proportional to $q_M^2$. For several identical spacetime copies with positive internal form the determinants acquire the corresponding powers and a constant internal factor. Taking positive roots gives the same test.

If $\Phi_w$ is proportional to $q_M^2$, its evenness and $q_M>0$ for real $k\ne0$ force $q_M$ itself to be invariant under each sign flip. Hence $M$ is diagonal. The product in (11) is a square up to scale precisely when

$$
 w_{ir}w_{js'}=w_{is'}w_{jr}.
$$

Indeed its discriminant as a binary quadratic in $k_i^2,k_j^2$, after removing $w_{ij}$, is the square of the difference of those two products. Together these conditions give (5). Conversely set

$$
 r_1=\sqrt{w_{12}w_{13}/w_{23}},\qquad r_i=w_{1i}/r_1\quad(i=2,3,4).
$$

Then $r_2r_3=w_{23}$ by definition, $r_2r_4=w_{14}w_{23}/w_{13}=w_{24}$ and $r_3r_4=w_{14}w_{23}/w_{12}=w_{34}$ by (5). Thus $W_w=E_{\operatorname{diag}(r_i)}$ on the entire quotient. Formula (12) and positivity identify the cometric up to scale. Matching also the unit-column derivative contraction $I$ would require all $r_i$ equal. No diagonal cometric is proportional to $G$ in (1).

Ranks alone also suffice. Complexify the polynomial matrices bilinearly. For a nonzero complex covector the rank of $L_w$ drops below three exactly at $\Phi_w=0$, since the adjugate contains all order-three minors. The kernel modulo $\mathbb C k$ has dimension $3-\operatorname{rank} L_w$. This description works even at $k^{\mathsf T}k=0$, where the gauge line lies in its own orthogonal complement.

Suppose all such rank drops lie on $q_M=0$. For each pair $i,j$, take $k=e^i+\mathrm{i}t e^j$ with $t>0$ and $t^2$ equal to $w_{ir}/w_{jr}$ or $w_{is'}/w_{js'}$. Either choice makes (11) vanish. The $ij$ block has rank one even at $t=1$, and each vanishing complementary factor supplies one more null direction beyond the gauge line. On the other hand,

$$
 q_M(e^i+\mathrm{i}t e^j)=M_{ii}-t^2M_{jj}+2\mathrm{i}t M_{ij}.
$$

Thus $M_{ij}=0$ and both ratios must equal $M_{ii}/M_{jj}$. This gives (5) again. Conversely (5) gives the full metric form and hence its rank locus by (12). In particular, for the required cometric $G$ take

$$
 k=(1,i t,0,0)^{\mathsf T},\qquad
 t=\sqrt{w_{13}/w_{23}},\qquad q_G(k)=2(1-t^2)+2it\ne0,
 \tag{13}
$$

Then (11) vanishes, whereas (12) has rank-one adjugate for $M=G$. For equal weights both complementary factors vanish and there are two extra null directions. This is a polynomial test of an identity required for all real covectors. The physical real fields are (9).

Constant invertible changes of field and equation bases preserve rank, including after complexification. In a direct sum the generic ranks add. A loss of rank in one block cannot be offset by another block exceeding its generic rank, since every larger minor vanishing on real covectors vanishes identically. For common metric symbols at $q_M\ne0$ the gauge rank is three per copy, each scalar and Weyl symbol has full rank and the metric perturbation has just its displacement kernel (Appendix C, in a frame for that metric).

Even if the assembled symbols are compared without preserving the displayed blocks, the Weyl determinant forces a loss of rank everywhere on the nonzero complex cone $q_G=0$. Write $\sigma(k)$ for the full Weyl symbol. Pairing the independent row at $-k$ with the column at $k$ in one alternating form with off-diagonal blocks $\sigma(k),-\sigma(k)^{\mathsf T}$ gives twice its rank. Taking the gauge quotient removes only universal null directions. For $k\ne0$ the gradient line always has dimension one, and the displacement map $v\mapsto kv^{\mathsf T}+vk^{\mathsf T}$ is injective even over $\mathbb C$, by inspecting a row with $k_i\ne0$ starting with its diagonal entry.

Thus a common $q_M$ would have to vanish on $q_G=0$. In coordinates making $G=I$, evaluation on $e^i\pm \mathrm{i} e^j$ forces each pair of diagonal entries of the transformed $M$ to agree and each off-diagonal entry to vanish. Hence again $M$ is proportional to $G$, contradicting (13). This argument is about the homogeneous principal blocks. No comparison of orders via a momentum-dependent transformation is allowed.

Writing the gauge equations in field strengths gives the same test. Define $D_k a=k\wedge a$, and let $C$ be the matrix of the quadratic form on two-forms. The field-strength equations are

$$
 k\wedge F=0,\qquad D_k^{\mathsf T} C F=0 .
$$

The second equation pairs $CF$ with every variation $k\wedge b$. For $k\ne0$, contraction of the first equation with any vector $v$ satisfying $k(v)=1$ gives $F=k\wedge\iota_v F$. Thus the solution space is isomorphic to $\ker(D_k^{\mathsf T} C D_k)/\mathbb C k$ after complexification, via $[a]\mapsto D_k a$. For diagonal $C$ with entries $w_{ij}$ this is exactly the rank test of (10).

Even an invertible constant map of strengths preserving the constrained spaces for every $k$ cannot rescale different coordinate planes independently. The intersection of the spaces for $e^i,e^j$ is the $ij$ slot with its internal copies. Testing $(e^i+e^j)\wedge e^l$ for distinct indices identifies the internal maps on the $il$ and $jl$ slots, hence on all slots. A different isometry chosen separately at each momentum would change the test.

### 3.2 Agreement at one covector {#sec-ou-apph-native-principal-covector}

Fix a real $k\ne0$ and ask when $W_w(k,\cdot)=\lambda E_G(k,\cdot)$ for *every* polarization at this one $k$, for some $\lambda>0$. Both forms descend to the quotient, so equality there is equivalent to equality of their matrices on all representatives. Write $u=\sum_i k_i$.

* If all components are nonzero, the exact test is

  $$
   \frac{w_{ij}}{\lambda}
    =1+\frac{u(k_i+k_j)-|k|^2}{k_i k_j}\qquad(i<j).
  $$

  These are the off-diagonal entries of (10) and (12) equated. They suffice because their matrix difference is then diagonal and kills $k$.

* If two components vanish, the corresponding off-diagonal entry is zero in (10) and $\lambda|k|^2$ in the scaled metric matrix. This precludes equality, also when three vanish.
* If just $k_l=0$, its off-diagonal equations require $u k_i=|k|^2$ for every $i\ne l$. The three remaining components must be equal, say to $b\ne0$. Then $q_G(k)=12b^2$. The off-diagonal equations among them require $w_{ij}=4\lambda$ for $i,j\ne l$, $i<j$. The $ll$ entry requires $\sum_{i\ne l}w_{il}=15\lambda$, since $2q_G(k)-u^2=15b^2$. These conditions suffice by the same diagonal argument on the three nonzero components.

This allows accidental agreement even for unequal weights. Condition (4) quantifies the obstruction to extending any such agreement to every covector with one normalization.

### 3.3 What an equality on the quotient would require {#sec-ou-apph-native-principal-couplings}

Suppose a symmetric bilinear form on two-forms has the same values on every $k\wedge a$ as $\lambda\Lambda^2G$ with $\lambda>0$ including any constant density. Let $B$ be their difference. Polarizing in $a$ gives $B(u\wedge v,u\wedge z)=0$. Polarizing in $u$ shows that
$B(u\wedge v,w\wedge z)$ changes sign under interchange of its first and third arguments. It already changes sign in the first and last pairs. These three transpositions generate all permutations. Thus it is alternating in four arguments and in dimension four

$$
 B(F,F')=\tau\,\frac{F\wedge F'}{dx^1\wedge dx^2\wedge dx^3\wedge dx^4}
 \tag{14}
$$

for a real constant $\tau$. Conversely (14) vanishes on every pair sharing $k$. With internal indices one can polarize using independent amplitudes in two internal directions. The same argument applies to each block, with a symmetric matrix of constants in (14) by pair exchange.

In the ordered slots $ij,il$ with distinct indices, the required metric entry is $\lambda(G_{ii}G_{jl}-G_{il}G_{ji})=\lambda$ using matrix entries of the cometric. The diagonal entries are $3\lambda$ and disjoint entries vanish for the metric part. Reversing a slot changes the corresponding sign. Equation (14) can affect only disjoint slots. Thus couplings between planes sharing an index in (6) are necessary for agreement on the quotient, even allowing this invisible term. Independent scalar factors cannot generate them. The same spacetime metric would require mixed coordinate derivatives in a unit-column kinetic term. These are necessary tensor conditions. Construction and positivity of a different lattice law remain open.

Multiplying a plaquette density by a field-independent positive constant cancels in normalization. Weighting its negative logarithm changes its stiffness as in (A4). The comparison concerns the latter operation and makes no reflection-positivity assertion for arbitrary changed powers. A zero weight gives zero cost to the nonzero polarization $k=e^i,a=e^j$ on that plane. A negative weight makes its cost negative. Neither can give a positive nondegenerate metric. Vanishing sector factors, singular coordinate or field maps and infinite stiffness constraints are outside the equivalence. At $k=0$ all homogeneous derivative symbols vanish. There is no gradient line to remove and no inverse at the pole.

## 4. Physical scope {#sec-ou-apph-native-principal-scope}

**Two comparisons with hyperdiamond fermions.** Creutz [8] expands a chiral action for two Dirac species with $1/2<C<1$ and $B\ne0$ around $\cos\widetilde p=C$, $\widetilde p>0$. His three signed momentum sums have coefficient $C$ and his all-plus sum has coefficient $B\sin\widetilde p$. The four sign rows are orthogonal of squared length four, with last row $s^{\mathsf T}$. Thus the Gram matrix of the change to physical momenta is

$$
 4C^2 I+\big((B\sin\widetilde p)^2-C^2\big)J .
$$

For $B=C/\sin\widetilde p$ the axes are orthogonal and he discusses the ordinary Wilson plaquette action. His symmetric arrangement of zeros uses $\widetilde p=\pi/5$ and $B=\sqrt5\cot\widetilde p$, giving $4C^2 G$. The same momentum geometry can therefore occur with a different fermion content.

Bedaque, Buchoff, Tiburzi and Walker-Loud [9, §§II–IV] use five unit bonds of mutual product $-1/4$. The first four have Gram matrix $5g/4$. Subtracting the fifth bond from each gives the translations of the two sublattices, whose Gram matrix has diagonal $5/2$ and off-diagonal $5/4$, hence equals $5G/4$. Their hopping action invariant under even permutations has extra poles, and they examine how additional hoppings break cyclic symmetry in the minimally doubled comparison. Here the chain steps have Gram matrix $g$. The dual vectors emerge in (B3)–(B5) because the fifth transport is an ordered inverse product.

For the five-step overlap at zero flux [3, lines 758–771, 854–864], the original translation characters distinguish the central branch from the conjugate pair, and the dispersions split at second and third order. The full free operators can be matched through order $K\ge1$ by **changing** kinetic and Wilson terms with range at most $2\lceil K/3\rceil$ in elementary translations before polar normalization. We retain (B1). Neither the free matching construction nor the common first-order geometry implies a particular gauge contraction or a symmetry exchanging three interacting generations.

The finite-volume Wilson gap and coordinate reflection inequality of [1] concern the specified support and bosonic tests. The restricted reflection obstruction of [5, §6] concerns the thermal $5^4$ box, strict halves, the specified product and constant spin exchange. It gives no continuum metric criterion. The argument above uses neither a reflection lift nor a fermion vacuum inverse. It is a written proof in ordinary real and complex analysis. No kernel verification is asserted. The comparison with prior work is confined to the passages cited here. Access limits left the recent arXiv, zbMATH and Google Scholar searches incomplete. They give no evidence about priority or absence of related results.

RH is supplied as the critical-line location $\rho=1/2+i\gamma_\rho$ of nontrivial zeta zeros. Counting with analytic multiplicity, isolation and explicit-formula estimates need separate premises. Neither RH nor an arithmetic clock enters this proof. The model's common internal trace prescription leaves the spacetime test (2) to be checked independently.

The obstruction rules out reading a common principal geometry directly from these bare terms. To infer one after integration would require a defined common measure and control of the renormalized two-point functions, their gauge identities, relative kinetic tensors and residues in the same scaling limit. This calculation determines no renormalization-group flow towards or away from such a limit. The single-action standard without post hoc fitting remains **4/4 MODEL, 0/4 first principles** [1, §3], [10]. All four requirements remain open.

1. Derive the gauge couplings, heavy thresholds, absolute mass unit, Higgs potential and mass, and $v/M_P\sim10^{-17}$ from the same action, with continuum matching, higher loops and Planck-scale gravitational corrections.
2. Select exactly three interacting chiral generations, control mirror decoupling and construct a strictly local gauge-invariant four-dimensional measure with a doubler-free continuum limit.
3. In the same vacuum derive transferable Yukawa matrices, CKM and PMNS mixing, CP laws and the neutrino mass operator with heavy-sector feedback. Decide all-order ultraviolet vanishing of dimension-six coefficients such as that of $qqq\ell/M_P^2$ and predict the proton lifetime.
4. Derive four-dimensional Lorentzian diffeomorphism-covariant propagation of massless helicities $\pm2$ and Newton normalization from deficits and common-clock loads. Obtain positive $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ without assuming a cosmic horizon, controlling the electroweak potential and cutoff sensitivity.

## Appendix A. Exact transports and the gauge–Higgs Hessian {#sec-ou-apph-native-principal-hessian}

### A.1 The law and its domain {#sec-ou-apph-native-principal-law}

Use the group $\mathcal G=S(U(3)\times U(2))$, $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$ and $\mathcal R=D^*\oplus\Lambda^2D$. On a fixed rectangular torus of commensurate periods $b_i>0$ use spacings $h\downarrow0$ with $N_i=b_i/h$ integral and at least five. Real covectors in a local principal symbol are unrestricted. Even the directions of the periodic frequencies $(2\pi n_i/b_i)_i$, $n_i\in\mathbb Z$, are dense on the unit sphere by rounding large multiples of any direction in these units.

For arbitrary target periods $b_i$ one can instead take $N_i=\lfloor b_i/h\rfloor$ on sufficiently fine boxes of periods $b_i(h)=hN_i$, and pull the data back along $x_i\mapsto b_i x_i/b_i(h)$, including the covector factors for the connection. Use the actual periods in each formula before taking limits, especially in the divergent term of (A7) and the wrap in (B2). The scale factors and Jacobian tend to one, all fixed-order derivative bounds remain uniform, and each fixed Fourier label has frequency tending to its target. Thus the local symbols and leading normalized integrals below have the same limits.

A positive link $U_{x,i}$ takes the fiber at $x+he_i$ to that at $x$, with inverse on reversal. Its weak block is $B_{x,i}$. Prescribe any $r_x>0$ and write $\phi_x=r_x n_x$, $n_x\in S^3\subset W$. A site transformation $k_x\in\mathcal G$ sends the link to $k_x U_{x,i}k_{x+he_i}^{-1}$ and the column to $W(k_x)n_x$. Use independent probability Haar measures on positive links and independent round probabilities for the full $n_x$, with product $d\lambda$. Let $\epsilon_{x,ij}=\|\mathcal R(U_{\square_{ij}})-I\|_{\rm HS}$ for the boundary in order $i,j,-i,-j$, and $d_{x,i}=\|n_x-B_{x,i}n_{x+he_i}\|$. The Hilbert–Schmidt norm uses the unnormalized trace.

Both defects are gauge invariant by endpoint cancellation and unitarity. A relative phase $\psi$ on one ray costs a distance $2|\sin(\psi/2)|$. To compare with the Hopf fibers in [11], identify $n=(z_1,z_2)^{\mathsf T}$ with the unit quaternion $q=z_1+\mathbf j z_2$ using the complex axis $\mathbf i$. Common phase on $n$ gives right multiplication of $q$ by $e^{\mathbf i\psi}$ and leaves $q\mathbf i\bar q$ unchanged. Equivalently, $n$ and $e^{i\psi}n$ have equal projectors $nn^\dagger$. The edge with identity transport distinguishes them unless $\psi=0\bmod 2\pi$. The radii are absent from these defects, including when they vary from site to site. A zero radius would leave the direction undefined.

For the precise cutoffs of [1, (5)–(8)], take $\vartheta_5=-\sum_{i=1}^4\vartheta_i$, $\bar u=\frac15\sum_{j=1}^5\sin\vartheta_j$ and define

$$
\begin{aligned}
 c_0^2&=\min_{\vartheta\in\mathbb T^4}
 \left[(61/40-\textstyle\sum_{j=1}^5\cos\vartheta_j)^2+
 \textstyle\sum_{j=1}^5(\sin\vartheta_j-\bar u)^2\right],\\
 0<c&\le c_0,\qquad N_*=\lceil32\pi/c\rceil,\qquad g_0=c/2,\\
 0<a_0&\le c/(48N_*),\qquad 0<d\le g_0/8 .
\end{aligned}
\tag{A1}
$$

Here $a_0$ denotes the plaquette cutoff called $a$ in [1]. Set $L_0=4\cdot63$, $u(v)=v-\log(1+v)$, $C_0=u(L_0)$ and $w_\nu(v)=(1-u(v)/C_0)_+^\nu$ for $v\ge0$, where $y_+=\max(y,0)$. Take finite $\alpha,\beta>0$ and $p=\alpha\beta\ge63$. The original law is

$$
\begin{aligned}
 e^{-\beta S}&=\prod_{x,i<j}w_p(L_0\epsilon_{x,ij}/a_0)
                 \prod_{x,i}w_p(L_0 d_{x,i}/d),\\
 d\mu_p&=Z_p^{-1}e^{-\beta S}\,d\lambda,\qquad
 Z_p=\int e^{-\beta S}\,d\lambda .
\end{aligned}
\tag{A2}
$$

Each unoriented coordinate square is counted once. The six factors per site use the same profile, with no fifth-direction plaquettes. Write $S_G,S_H$ for the sums of negative logarithms at $\nu=\alpha$. At $\nu=p$ these sums give $\beta S_G,\beta S_H$, and the normalized negative log density relative to $d\lambda$ adds $\log Z_p$. Below we give formulas for either choice using

$$
 \kappa_G=\frac{\nu L_0^2}{C_0 a_0^2},\qquad
 \kappa_H=\frac{\nu L_0^2}{C_0 d^2}.
$$

For the bare action $\kappa_G=\kappa_{\rm arc}$ and for the density $\kappa_G=\kappa_{\rm eff}$. In the weighted comparison only a plaquette negative logarithm is multiplied by $w_{ij}$, equivalently replacing its power $\nu$ by $\nu w_{ij}$ with support unchanged. The effective power may then fall below the proved sufficient bound for reflections through links. The edge factors always retain their original power.

The strict domain is $\epsilon_{x,ij}<a_0$ and $d_{x,i}<d$ everywhere, since $u$ increases on $v>0$. The identity links and constant $n_*=(0,1)^{\mathsf T}$ are in it. The product reference measure has full support, so $Z_p>0$ and the support is the closure of that domain. At or above a cutoff the action is infinite, even at an attainable boundary point. Substitution of zero cutoffs or zero powers is excluded. The bosonic reflection result of [1] for the original (A2) covers coordinate reflections on the closed-half algebra of links and directions, with crossing links integrated. Direct reflection of $\phi$ requires reflection-symmetric radii.

We use [1, Theorem 1, (13)–(14)] with exactly (A1), the indicated box sizes, the ordered fifth path and common signs of (B1). It gives $1/1000<c_0\le1/40$ and absolute Wilson gap $>g_0$ on both charged blocks throughout the support. The free singlet has gap at least $c_0$. For clarity, the original alignment path of [1, (4)] uses

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},
 \qquad B'=S(n_x)^\dagger B_{x,i} S(n_{x+he_i}),\\
 B_\tau'&=\exp\big(\tau\log S(B'n_*)\big)\operatorname{diag}(\det B',1)
\end{aligned}
$$

for $0\le\tau\le1$, with the color block fixed. Here $S(z)\in SU(2)$ takes $n_*$ to the full unit column $z$. The mismatch bound $\|B'n_*-n_*\|\le d<2$ excludes the antipode and permits the principal logarithm. The endpoints fix $n_*$ at $\tau=0$ and give $B'$ at $\tau=1$, since $S(B'n_*)^\dagger B'$ fixes $n_*$ and has determinant $\det B'$. The path gap exceeds $g_0-4d(1+\sqrt{1-d^2/4})>0$, also when $8d=g_0$ since $d>0$. Only the input gap is needed in (B4).

### A.2 Smooth fields and the two normalizations {#sec-ou-apph-native-principal-transports}

Work in a periodic frame on the trivial bundle. Use Hermitian block-diagonal $X$ of total trace zero as generators, with $iX$ in the Lie algebra. Write $X_{\mathcal R}$ for the Hermitian generator on $\mathcal R$. For eigenvalues $x_l$ of $X$ on $D$,

$$
 \|X\|_{\mathcal R}^2=\operatorname{Tr}X_{\mathcal R}^2
 =\sum_l x_l^2+\sum_{l<n}(x_l+x_n)^2
 =4\operatorname{Tr}_D X^2 .
 \tag{A3}
$$

The dual negates and the exterior square adds weights. Each square occurs four times in the pair sum and the cross terms total $-\sum_l x_l^2$. Polarization gives the real internal product. As in [1, (15)–(17)], a fundamental color or weak generator of trace square $1/2$ gives $2$, while $Y=\operatorname{diag}(-2,-2,-2,3,3)/6$ gives $10/3$. The sterile slot contributes zero. There is no spin or branch multiplicity in (A2).

For smooth periodic $A_i(x)$ of this Hermitian type put $\nabla_i=\partial_i+iA_i$ in the relevant representation and $\mathcal F_{ij}=\partial_i A_j-\partial_j A_i+i[A_i,A_j]$, so $[\nabla_i,\nabla_j]=i\mathcal F_{ij}$. The exact link is the value $U(h)$ at length $h$ of the solution with $U(0)=I$, $U'(v)=U(v)iA_i(x+ve_i)$. It stays block diagonal. Differentiating $UU^\dagger$ and $\det U$ gives zero in both cases by Hermiticity and zero total trace, so $U(h)\in\mathcal G$.

Differentiating $U(v)f(x+ve_i)$ gives $U(v)\nabla_i f(x+ve_i)$. Iteration yields the transported Taylor expansion through second order with terms $f,h\nabla_i f,h^2\nabla_i^2 f/2$ and uniform error $O(h^3)$ on fixed smooth profiles. Reversal uses $-h$. Multiplying the four expansions, the first-order terms cancel and the second-order term is $h^2[\nabla_i,\nabla_j]$. This calculation uses sections at the correct translated base points. On a constant section it gives the plaquette matrix. Hence

$$
 \epsilon_{x,ij}^2=h^4\|\mathcal F_{ij}(x)\|_{\mathcal R}^2+O(h^5),
 \qquad d_{x,i}^2=h^2\|\nabla_i^W n(x)\|^2+O(h^3).
$$

All errors are uniform by compactness and the fixed finite path lengths. Thus every fixed smooth pair lies strictly inside both cutoffs on fine enough boxes.

At defect $\delta$ and cutoff $b>0$ the negative logarithm is $\nu L_0^2\delta^2/(2C_0 b^2)+O(\delta^3)$, since $u(v)=v^2/2+O(v^3)$. The radial first derivative vanishes at zero and its quotient by the radius tends to the second derivative there, giving a genuine Hessian. The cubic term in the norm need not have a third derivative at the origin. Denote the two sums at power $\nu$ by $S_{G,h}^{(\nu)},S_{H,h}^{(\nu)}$. Riemann summation with $h^4\sum_x\to\int d^4x$ yields

$$
\begin{aligned}
 S_{G,h}^{(\nu)}
 &\longrightarrow \frac{\kappa_G}{2}
  \int \sum_{i<j} w_{ij}\|\mathcal F_{ij}\|_{\mathcal R}^2\,d^4x,\\
 h^2 S_{H,h}^{(\nu)}
 &\longrightarrow \frac{\kappa_H}{2}
  \int \sum_i\|\nabla_i^W n\|^2\,d^4x .
\end{aligned}
\tag{A4}
$$

The summed errors in these normalizations are $O(h)$ or smaller. With respect to $dV_g$ in (1) the two integrands acquire the common factor $\sqrt5$. A factor from volume cannot introduce terms between different planes. With parameters fixed, the original edge action diverges as $h^{-2}$ when its limiting integral is positive. If the integral vanishes, smoothness forces parallelism everywhere and exact transport gives zero edge cost at every spacing. The factor $h^2$ in the second line extracts its leading coefficient while leaving (A2) unchanged.

The gauge limit vanishes exactly for $\mathcal F=0$ by (A3) and strict positivity of the weights. In that case the exact coordinate transports commute as shifts on smooth sections. Indeed if $T_i(v)$ denotes transport over a continuous length $v$ followed by evaluation at the translated point, it is the flow with generator $\nabla_i$ by the link equation and concatenation. The derivative of $T_i(v)\nabla_j T_i(-v)$ is $T_i(v)[\nabla_i,\nabla_j]T_i(-v)=0$. Hence $T_i(v)$ commutes with $\nabla_j$ and by the same differentiation with $T_j(u)$ for every length $u$. The elementary plaquettes are therefore identity at every spacing, even when some noncontractible loops have nontrivial holonomy.

### A.3 Amplitudes, mixing and the actual quotient {#sec-ou-apph-native-principal-quotient}

Choose $n_*=(0,1)^{\mathsf T}$ by a constant weak rotation. Scale the connection to $tA$ for real amplitude $t$. For a smooth field $\xi$ in the three-dimensional real tangent space

$$
 \mathcal T=\{\xi\in W:\Re(n_*^\dagger\xi)=0\}
$$

use $n_t=(n_*+t\xi)/\sqrt{1+t^2\|\xi\|^2}$. In particular $i n_*$ is retained. Define

$$
\begin{aligned}
 \mathcal B X&=iX_W n_*,&
 R_i&=\partial_i\xi+\mathcal B A_i,\\
 A_i^h(x)&=\int_0^1 A_i(x+uhe_i)\,du,&
 \Delta_i f(x)&=\frac{f(x+he_i)-f(x)}h .
\end{aligned}
\tag{A5}
$$

Write $[t^2]$ for half the second derivative at zero, taken at each fixed $h$. Differentiating the transport equation gives $\dot U_{x,i}=ihA_i^h(x)$ there. The first variations of the plaquette and the column difference are $ih^2(\Delta_i A_j^h-\Delta_j A_i^h)$ in $D$ and $-h(\Delta_i\xi+\mathcal B A_i^h)$ in $W$. The background defects vanish, so only these first variations enter the Hessian. With $\int_h f=h^4\sum_x f(x)$, the exact coefficients are

$$
\begin{aligned}
 {}[t^2]S_{G,h}^{(\nu)}
  &=\frac{\kappa_G}{2}\int_h\sum_{i<j}w_{ij}
       \|\Delta_i A_j^h-\Delta_j A_i^h\|_{\mathcal R}^2,\\
 {}[t^2]S_{H,h}^{(\nu)}
  &=\frac{\kappa_H}{2h^2}\int_h\sum_i
       \|\Delta_i\xi+\mathcal B A_i^h\|^2 .
\end{aligned}
\tag{A6}
$$

For the unrestricted lattice Hessian $A_i^h$ can equally be any link tangent divided by $ih$ at the identity. For exact smooth links the curl in (A6) is the square average of $\partial_i A_j-\partial_j A_i$ by integration on the two pairs of opposite sides. The edge vector is the segment average of $R_i$. Thus the first line converges to the first integral of (A4) with the linear curl, and the second, multiplied by $h^2$, converges to $\frac{\kappa_H}{2}\int\sum_i\|R_i\|^2\,d^4x$. These give the same coefficients as expanding the two limiting expressions of (A4) at $t=0$. This separate calculation avoids differentiation of an unproved uniform limit.

The two **normalized** limits are also joint in spacing and amplitude. For fixed smooth $A,\xi$, write $S_{G,h}^{(\nu)}(t),S_{H,h}^{(\nu)}(t)$ for the costs at $tA,n_t$. With constants uniform for $0<|t|\le t_0$ and small $h$,

$$
\begin{aligned}
 t^{-2} S_{G,h}^{(\nu)}(t)
 &=\frac{\kappa_G}{2}\int\sum_{i<j}w_{ij}
   \|\partial_i A_j-\partial_j A_i\|_{\mathcal R}^2\,d^4x+O(h+|t|),\\
 h^2 t^{-2} S_{H,h}^{(\nu)}(t)
 &=\frac{\kappa_H}{2}\int\sum_i\|R_i\|^2\,d^4x+O(h+|t|).
\end{aligned}
$$

Indeed the second-order Taylor remainder of the plaquette matrix in A.2 is $O(h^3|t|)$. It vanishes at $t=0$ and its $t$ derivative is $O(h^3)$, since the mixed derivatives through three in segment length and one in $t$ are bounded by smoothness of the transport equation on a compact parameter interval. The curvature of $tA$ is $t$ times the linear curl plus $O(t^2)$. Likewise the transported column difference is $-ht R_i+O(h^2|t|+ht^2)$ by the first-order expansion with its differentiated remainder. Squaring, applying the radial expansion and summing proves both estimates without dividing by a field norm. For example, if $t/h\to u$ is finite, the gauge cost tends to zero and the edge cost tends to $u^2$ times the second integral including its coefficient. The unscaled edge cost at fixed amplitude still obeys (A4).

In particular the edge coefficient contains $\|\partial_i\xi\|^2$, $2\Re\langle\partial_i\xi,\mathcal B A_i\rangle$ and $\|\mathcal B A_i\|^2$, of derivative orders two, one and zero. Their common prefactor grows as $h^{-2}$. The bounded correction for the prescribed smooth sampling is given by

$$
 [t^2]S_{H,h}^{(\nu)}
 =\frac{\kappa_H}{2h^2}\int\sum_i\|R_i\|^2\,d^4x
 -\frac{\kappa_H}{24}\int\sum_i\|\partial_i R_i\|^2\,d^4x+o(1).
 \tag{A7}
$$

Indeed on a segment centered at $y$ the average of $\|R_i\|^2$ minus the squared norm of the average of $R_i$ is $h^2\|\partial_i R_i(y)\|^2/12+O(h^3)$, by Taylor expansion and the second moment of the centered segment. The sum of the segment averages integrates exactly in that direction. In each remaining periodic coordinate the quadrature error is $O(h^4)$ for smooth data. To see this, integrate over centered cells. The second derivative term is $h^2/24$ times a quadrature sum of the second derivative, itself $O(h^2)$ since its integral is zero and the centered rule is second order. The remainder after summation is of fourth order by the uniform fourth derivative bound. Applying the estimate in successive coordinates proves (A7). It is a Hessian expansion, with no subtraction from the action. In particular no edge correction survives when every $R_i$ is zero.

Let $\mathfrak u=\ker\mathcal B$ and let $\mathfrak b$ be its orthogonal complement for (A3) in the real 12-dimensional generator space. The traceless Hermitian weak block with diagonal $v,-v$ and upper entry $z$ maps to $(iz,-iv)^{\mathsf T}$, so $\mathcal B$ is onto and the dimensions are nine and three. Write $J_{\mathcal B}=(\mathcal B|_{\mathfrak b})^{-1}$. A site transformation $\exp(it\lambda_x)$ acts on the tangents by

$$
 A_i^h\mapsto A_i^h-\Delta_i\lambda,\qquad
 \xi\mapsto\xi+\mathcal B\lambda .
$$

Choose $\lambda=-J_{\mathcal B}\xi$ on the orbit. The aligned broken potential is $C_i^h=(A_i^h)_{\mathfrak b}+\Delta_i J_{\mathcal B}\xi$. The residual freedom acts on $U_i^h=(A_i^h)_{\mathfrak u}$ by subtracting $\Delta_i\lambda_{\mathfrak u}$. This describes the infinitesimal gauge quotient. The curls are unchanged because differences commute. The derivative in this choice of representative is a gauge transformation, with no new field equivalence in the metric test. The stabilizer of the background consists of constant group elements fixing $n_*$, since fixing every identity link makes neighboring transformations equal. Its adjoint action preserves the internal product and both subspaces. It cannot identify the configurations distinguished in §2.3.

Take Fourier coefficients of the **real** generator and tangent components in orthonormal real bases and extend their real inner products to Hermitian products on the complexifications. For each character $e^{ik\cdot x}$ choose $-\pi<hk_i\le\pi$. Write link amplitudes at $x+he_i/2$ and plaquette amplitudes at square centers. Factoring out these phases makes $\Delta_i$ multiplication by $i\widehat k_i$ with $\widehat k_i=2\sin(hk_i/2)/h$. Changing a representative by $2\pi/h$ changes the corresponding midpoint signs consistently. By Fourier orthogonality the contribution per character to (A6) on the quotient, divided by the box volume, is

$$
 \frac{\kappa_G}{2}
  \bigl(W_w(\widehat k,U^h)+W_w(\widehat k,C^h)\bigr)
 +\frac{\kappa_H}{2h^2}\sum_i\|\mathcal B C_i^h\|^2 .
 \tag{A8}
$$

Here $W_w$ sums over the internal basis. For $\widehat k\ne0$, $U^h$ is taken modulo $\widehat k\otimes\mathfrak u$ with complexification understood. The broken components retain their longitudinal amplitudes, controlled by the mass term. In the normalization (A3) the squared singular values of $\mathcal B$ on $\mathfrak b$ are $1/8,1/8,1/5$. An off-diagonal weak entry $z$ costs $8|z|^2$. With last diagonal entry $v$, the diagonal cost is minimized by setting the other four to $-v/4$, giving $5v^2$. The minimum-norm preimages for the two real components of $z$ and for $v$ are orthogonal. The mass coefficients relative to the gauge coefficient are thus these three squared singular values times $\kappa_H/(\kappa_G h^2)$. For $w_{ij}=1$ the transverse derivative eigenvalue is $|\widehat k|^2$ and the longitudinal one is zero. For general positive weights (2) still has just the longitudinal derivative kernel and is positive on the three-dimensional quotient. This Euclidean off-shell count is distinct from a Lorentzian on-shell helicity count.

At the trivial character all unbroken constant amplitudes have zero quadratic cost and no periodic infinitesimal gradient removes them. The broken mass term remains positive. At nontrivial characters the total cost is zero precisely for zero broken amplitude and a pure unbroken gradient. The growth of the broken mass makes a fixed-momentum limit different from sorting derivative orders at a fixed cutoff. The obstruction uses the mass-free sector even if the broken block is omitted from the comparison.

In the smooth limit $\widehat k\to k$ at each fixed frequency. The link average of a single smooth mode adds the factor $\sin(hk_i/2)/(hk_i/2)$ relative to midpoint sampling, equal to one at $k_i=0$ by its limit. It sends the components of a longitudinal polarization $k$ exactly to $\widehat k$. For (9) the two sampled polarizations, apart from the common amplitude, are $(b_h,b_h,\pm1,\pm1)^{\mathsf T}$ with $b_h=2\sin(h/2)/h$. Since $\widehat k=b_h(1,-1,0,0)^{\mathsf T}$ for the positive frequency, both are transverse at each spacing for $I$ and $G$ and have nonzero curl. The negative frequency gives the same test.

## Appendix B. The three projected Weyl symbols {#sec-ou-apph-native-principal-weyl}

### B.1 Operator and sources {#sec-ou-apph-native-principal-sources-operator}

Take $R_{16}=\mathcal R\oplus\mathbf1$ with free sterile slot. In the four-spin space use the Pauli matrices $X,Y,Z$ in their usual order. Put $E=I-(1-1/\sqrt5)J/4$ and $\gamma(u)=\sum_{i=1}^4\gamma_i u_i$. The exact data from [2, §H.4.2], with rectangular extension [1, (2)–(3)], are

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4=-Z\otimes Z,\\
 v_i&=\gamma(E e_i)\quad(i\le4),\qquad v_5=-\sum_{i=1}^4v_i,\\
 (T_i f)(x)&=\eta_i^{\mathbf1_{m_i=N_i-1}}R_{16}(U_{x,i})f(x+he_i),
 \qquad x=hm,\quad \eta_i=\pm1,\quad i\le4,\\
 T_5&=(T_1T_2T_3T_4)^\dagger,\\
 H&=\frac{61}{40}\chi+\sum_{j=1}^5
       \left(\frac{\chi(v_j-I)}2 T_j+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad D_{\rm ov}=1+\chi\varepsilon,\\
 P&=(1+\varepsilon)/2,\quad Q=(1+\chi)/2,\quad S_-=1-Q .
\end{aligned}
\tag{B1}
$$

Here $61/40=5-139/40$, and spin operators commute with shifts. The common wrap signs occur in the ordered product too. Bosonic links carry no spin signs. With counting measure the shifts are unitary. Equivalently use the norm $\|f\|_h^2=h^4\sum_x\|f(x)\|^2$ by the isometry sending a sampled profile to $h^2 f$ in counting measure.

Light columns lie in $P$ and independent rows in $Q^*$. In orthonormal column frames $p_P,q_Q$ the kinetic matrix is $q_Q^\dagger D_{\rm ov}p_P$. The identity $D_{\rm ov}P=Q D_{\rm ov}=2QP$ follows by multiplication. Column nulls are $P\cap S_-$ and adjoint row nulls $Q\cap(1-P)$, using projectors for their images. In singular frames a zero row or column variable occurs in no kinetic factor, hence requires a source insertion for nonzero Grassmann integration. We do not exchange the two projections or divide by the vacuum.

On the charged blocks the relative line is $\det Q\otimes(\det P)^*$. Keep the phase of [1, §2.6] with the path and gaps in A.1. In the order $D^*,\Lambda^2D$, keep the paired unit volumes at the parallel endpoint, transport the positive volume along the projectors $P_\tau$ by $\dot K_\tau=[\dot P_\tau,P_\tau]K_\tau$, $K_0=I$, and take its complex linear dual with the fixed $Q$ volume before undoing the alignment. This fixes a volume on the relative line, leaving the kinetic map above unchanged. The phase and volume-uniform current estimates in [12] supply no bound on an inverse of the massless map.

At identity links the Fourier angles obey $e^{iN_i\vartheta_i}=\eta_i$ and $\vartheta_5=-\sum_{i\le4}\vartheta_i$. Anticommutation gives $H=\chi(b+if)$ with $b=61/40-\sum_j\cos\vartheta_j$ and $f=\sum_j v_j\sin\vartheta_j$. Since $E^2=g$ and the five vectors have Gram matrix $(\delta_{jl}-1/5)$, $H^2=(b^2+|f|^2)I$, where $|f|^2=\sum_j(\sin\vartheta_j-\bar u)^2$. Thus $D_{\rm ov}=1+(b+if)/\sqrt{b^2+|f|^2}$. The Hermitian $f$ squares to $|f|^2 I$, so a null vector requires $f=0,b<0$, and the whole momentum block then vanishes. The traceless $H$ has two eigenvalues of each sign, so the light map on this momentum has two rows and two columns per slot. It is invertible when $D_{\rm ov}$ is.

We use the free classification of [2, §H.4.2], [3, §7.2.2]. To check its hypotheses, $139/40$ lies strictly between $(25-5\sqrt5)/4$ and $7/2$ since $50\sqrt5>111$ and $139<140$. At $f=0$ the sines coincide. For the common principal angle $\omega\in[-\pi/2,\pi/2]$ with $l$ supplementary choices, closure gives $(5-2l)\omega+l\pi=0\bmod 2\pi$. For $l\ge2$ the cosine sum $(5-2l)\cos\omega$ is at most one and for $l=1$ it is $3/2$ since $\omega=\pm\pi/3$. Only $l=0$ gives the three light centers of (3). At each center put $c_\theta=\cos\theta$, $\mu_\theta=5c_\theta-61/40>0$. Then $H=-\mu_\theta\chi$, $P=S_-$, and there are two light column and two row nulls per internal slot when this momentum occurs. At zero angle $\mu_0=139/40$. At the other two $c_\theta=(\sqrt5-1)/4$ and $\mu_\theta=(50\sqrt5-111)/40$. In particular $z_0=40/139$ and $z_+=z_-=10(\sqrt5-1)/(50\sqrt5-111)$. The gap is for $H$, even at these zeros of $D_{\rm ov}$.

On the smooth fields alone one can also see stability of the splitting directly. With $C_A$ bounding the four generator norms in $R_{16}$, integration of the unitary transport equation gives $\|T_i-T_i^{\rm free}\|\le h C_A$. Telescoping the inverse product gives $4h C_A$ for the fifth shift. Each hopping coefficient in (B1) has norm at most one since $v_j^2=4I/5$. Thus $\|H-H^{\rm free}\|\le16h C_A$ and $\|H u\|\ge(c_0-16h C_A)\|u\|$, also along the scaling of $A$ from zero to its given value. For fine enough boxes the positive rank stays equal to the free rank along this path, although the nullity of the light map need not stay fixed.

### B.2 Exact links near a center {#sec-ou-apph-native-principal-centers}

Modulate a smooth spinor profile by

$$
 (\mathcal J_{\theta,h}f)(hm)=e^{i\theta\sum_i m_i}f(hm),
 \qquad
 f(x+b_i e_i)=\eta_i e^{-iN_i\theta} f(x).
 \tag{B2}
$$

On refinements with $5\mid N_i$ the residual signs are just $\eta_i$. On other boxes take each fixed residue class modulo five, so that the residual phases are fixed. There are finitely many such classes. This describes arbitrary common signs without asserting exact zero momenta on every box. A center is present precisely when all residual phases are one. For $\theta=0$ this requires periodic signs, and at the other centers it also requires $5\mid N_i$ for every $i$. One may arrange these divisibilities for all commensurate periods. The local symbol below is independent of the residual boundary condition.

After removing the modulation, $T_i$ contributes $e^{i\theta}$ times the covariant Taylor series in A.2 and $T_i^\dagger$ contributes its inverse phase with $-h$. Use $\nabla$ on $R_{16}$, put $D_i=\nabla_i$, $D_5=-\sum_{i=1}^4\nabla_i$ and $\mathcal C=\sum_{i<j\le4}[\nabla_i,\nabla_j]$. In this paragraph these expressions act on fixed smooth inputs. Since $e^{-4i\theta}=e^{i\theta}$,

$$
\begin{aligned}
 T_5&:\ e^{i\theta}
 \left[I+hD_5+\tfrac{h^2}{2}(D_5^2-\mathcal C)\right]+O(h^3),\\
 T_5^\dagger&:\ e^{-i\theta}
 \left[I-hD_5+\tfrac{h^2}{2}(D_5^2+\mathcal C)\right]+O(h^3).
\end{aligned}
\tag{B3}
$$

For the forward product the ordered second derivatives are $\sum_i\nabla_i^2/2+\sum_{i<j}\nabla_i\nabla_j$. Reversing the order gives $\nabla_j\nabla_i$ in the cross terms, proving the signs in (B3). Taylor remainders for these finite products are uniform by differentiating the smooth transported profile along the segments, with all translated points on the same compact torus. No straight fifth link is assumed.

By $\chi v_j=-v_j\chi$,

$$
 \chi H=\frac{61}{40}I-\frac12\sum_j(T_j+T_j^\dagger)
                 +\frac12\sum_j v_j(T_j-T_j^\dagger).
$$

The first derivative of the Wilson scalar part is $-i\sin\theta\sum_jD_j=0$. The second-order coefficient is $-c_\theta\sum_jD_j^2/2+i\sin\theta\,\mathcal C/2$. In the spin part the constant $i\sin\theta\sum_j v_j$ vanishes. Its first derivative is $c_\theta\mathscr D$ with

$$
 \mathscr D=\sum_{i=1}^4(v_i-v_5)\nabla_i
            =\sum_{i=1}^4\gamma(E^{-\mathsf T}e^i)\nabla_i .
$$

Indeed the coefficient matrix is $E(I+J)=E g^{-1}=E^{-\mathsf T}$. Its determinant is $\sqrt5>0$. The spin part at order two is $i\sin\theta\sum_j v_jD_j^2/2-c_\theta v_5\mathcal C/2$. The ordered curvature thus cannot contribute at first order.

### B.3 Passing through the sign and taking the pairing {#sec-ou-apph-native-principal-projection}

Suppress the subscripts on $\mathcal J$. In the sampled norm the preceding expansions give

$$
\begin{aligned}
 H\mathcal J f
  &=\mathcal J(-\mu_\theta\chi f+h c_\theta\chi\mathscr D f)+O_h(h^2),\\
 (H^2-\mu_\theta^2 I)\mathcal J f&=O_h(h^2),\\
 D_{\rm ov}\mathcal J f&=h z_\theta\mathcal J\mathscr D f+O_h(h^2),\\
 P\mathcal J f&=\mathcal J S_- f+
       \tfrac{h z_\theta}{2}\mathcal J\chi\mathscr D f+O_h(h^2).
\end{aligned}
\tag{B4}
$$

Here $O_h(h^j)$ means a vector of norm $\le C_f h^j$ in $\|\cdot\|_h$, uniformly for fine boxes with fixed smooth profiles. To obtain the second line apply the first to the two smooth output profiles. The shifts have norm one, so $H$ is uniformly bounded and the error stays of order two. The linear cross term vanishes by $\chi\mathscr D=-\mathscr D\chi$. For $x\ge g_0^2$ the function $x^{-1/2}$ has derivative bounded in modulus by $1/(2g_0^3)$. Also $\mu_\theta\ge c_0$. Diagonalizing $H^2$ therefore bounds

$$
 \|((H^2)^{-1/2}-\mu_\theta^{-1})\mathcal J f\|_h
 \le (2g_0^3)^{-1}\|(H^2-\mu_\theta^2 I)\mathcal J f\|_h .
$$

This scalar comparison to a fixed number suffices for $\varepsilon=H(H^2)^{-1/2}$ and proves the last two lines. It uses no Taylor expansion in operator norm about a constant symbol on the whole Brillouin zone.

For $S_- f=f$ take the exact projected column $P\mathcal J f$, and for $Qb=b$ the row $(\mathcal J b)^\dagger$. Equations (B1) and (B4) give

$$
\begin{aligned}
 h^{-1}D_{\rm ov}P\mathcal J f
 &=z_\theta\mathcal J\mathscr D f+O_h(h),\\
 \sigma_\theta(k)&=i z_\theta Q\gamma(E^{-\mathsf T}k)|_{S_-},\\
 \sigma_\theta(k)^\dagger\sigma_\theta(k)&=z_\theta^2 q_G(k) I_2 .
\end{aligned}
 \tag{B5}
$$

Indeed $\mathscr D f$ lies in $Q$ and Clifford squaring gives the last equality for real $k$. In the tensor-product basis with $Z=\operatorname{diag}(1,-1)$ take the two $S_-$ vectors in order $00,11$ and $Q$ vectors $01,10$. The matrix of $Q\gamma(u)|_{S_-}$ has rows $(u_3+iu_4,u_1-iu_2)$ and $(u_1+iu_2,-u_3+iu_4)$. Its determinant is $-|u|^2$ for real $u$. Multiplication by $i z_\theta$ gives the determinant used in §2.1, which extends polynomially to complex covectors. All $z_\theta$ are positive and the oriented frame is the same. In particular the two conjugate centers do not reverse this chirality.

With the sampled pairing the limit of $\langle\mathcal J b,h^{-1}D_{\rm ov}P\mathcal J f\rangle_h$ is $z_\theta\int b^\dagger\mathscr D f\,d^4x$, by Cauchy–Schwarz and Riemann sums. Equivalently, in the unscaled counting action use $h^{3/2}$ on each sampled row and column, since $h^3=h^4/h$. In metric volume the coefficient is $\sqrt5 z_\theta$ by (1). If unit coefficient is desired in $dV_g$, the equal row and column factors in counting measure are $h^{3/2}(\sqrt5 z_\theta)^{-1/2}$. These scalar choices leave the frame and connection in $\mathscr D$ unchanged.

Cross terms between distinct centers tend to zero. After (B4) the leading sum along each line in the first coordinate has phase ratio $\zeta=e^{i(\theta-\theta')}\ne1$. Multiplying $\sum_{m=0}^{N-1}\zeta^m u_m$ by $1-\zeta$ leaves two endpoint terms and the sum of $\zeta^m(u_m-u_{m-1})$ for $1\le m<N$. The smooth profile products $u_m$ are uniformly bounded and the differences are $O(h)$, so the line sum is bounded. The remaining three sums and $h^4$ give $O(h)$. In the sampled norm, for any fixed finite collection of smooth negative-chirality inputs orthonormal within each branch in $L^2(d^4x)$, the projected column Gram matrix tends to the identity by the same argument and $P\mathcal J f=\mathcal J f+O_h(h)$. Its inverse square root then tends to the identity, so orthonormalizing these tests has no effect on the limit. These are smooth-profile estimates, with no all-mode convergence, determinant limit or inverse bound for the massless operator implied.

## Appendix C. The Regge frame and the signed kinetic block {#sec-ou-apph-native-principal-regge}

The flat Freudenthal–Kuhn triangulation of [4, §10.2] subdivides a coordinate cell into the 24 possible orders of four coordinate steps, with zero deficits. Its 15 unoriented edge types have representatives $e=\sum_{i\in I} e_i$ for nonempty $I\subset\{1,2,3,4\}$. For $l=|I|$ their squared lengths are $h^2(l-l^2/5)$. The fifth generator $-s$ closes the four steps. In an orthonormal frame the five steps divided by $h$ are $Ee_i$ and $-Es$, with mutual products $\delta_{ij}-1/5$. Thus the map to physical positions is $y=Ex$ and $k^{\mathsf T}x=(E^{-\mathsf T}k)^{\mathsf T}y$. The unit cell has metric volume $h^4/\sqrt5$. These facts identify the dual contraction in (B5) directly from the edge lengths. A primitive slicing, for example by $g(e_i-e_j,x)$, chooses a covector and cannot change this duality.

For the normalization of the propagating block we use the long-wave result of [4, §10.2.1] as input. In unit chain coordinates take $S_R=\sum_f A_f\delta_f$ (area times deficit), $K=-D^2(S_R/\sqrt5)$ in squared lengths, midpoint Fourier phases, and metric perturbations $H_{ij}=H_{ji}$ inducing $\delta q_e=e^{\mathsf T}He$. Here $H$ is a metric perturbation, distinct from the Wilson matrix in Appendix B. Five nonmetric combinations are gapped at zero and their Schur correction starts at order four in momentum. On the ten metric directions the leading signed Hessian, with the indicated gauge term added, is

$$
\begin{aligned}
 \mathcal D_k(H)&=H Gk-\tfrac12 k\operatorname{tr}_g H,\\
 K^{(2)}(k)[H,H]+\frac{2}{20}\|\mathcal D_k(H)\|_G^2
 &=\frac{q_G(k)}{20}
   \left(H:H-\tfrac12(\operatorname{tr}_g H)^2\right).
\end{aligned}
\tag{C1}
$$

The colon contracts both indices using the background metric, here $H:H=\operatorname{tr}(GHGH)$, $\operatorname{tr}_g H=\operatorname{tr}(GH)$, and $\|u\|_G^2=u^{\mathsf T}Gu$. We display real quadratic forms, with bilinear extension for polynomial rank tests. The gauge-fixed form is indefinite for real $k\ne0$. The parenthesis in (C1) equals $-4$ for $H=g$, and on transverse traceless tensors the surviving contraction is $q_G(k)(H:H)/20$.

For $H_v=kv^{\mathsf T}+vk^{\mathsf T}$, $\mathcal D_k(H_v)=q_G(k)v$ and
$H:H_v-\frac12\operatorname{tr}_g H\operatorname{tr}_g H_v=2v^{\mathsf T}G\mathcal D_k(H)$. Substitution in the polarization of (C1) gives $K^{(2)}(k)[H,H_v]=0$. Conversely, if $H$ lies in the kernel and $q_G(k)\ne0$, subtract $H_v$ with $v=\mathcal D_k(H)/q_G(k)$. The result is still in the kernel and now satisfies $\mathcal D_k=0$, so it annihilates the gauge-fixed form as well. That form is nondegenerate since trace reversal $H\mapsto H-\frac12 g\operatorname{tr}_g H$ squares to the identity in dimension four. This proves the rank statement used after (13).

For the pole in [4] take bounded conserved edge sources at $-k,k$ and denote their restrictions to the metric perturbations by $T,S$. For instance midpoint coefficients $t_e$ give $T=\sum_e t_e\,ee^{\mathsf T}$ with pairing $\operatorname{tr}(TH)$. Here $T:S=\operatorname{tr}(gTgS)$ and $\operatorname{tr}_g T=\operatorname{tr}(gT)$ for contravariant stresses. Conservation means annihilating vertex displacements. A displacement of amplitude $u$ changes the squared length of $e$ by $4\mathrm{i}\sin(k^{\mathsf T}e/2)g(e,u)$ after factoring out the midpoint phase, by taking the endpoint difference. Consequently $\sum_e t_e\sin(k^{\mathsf T}e/2)e=0$, hence $Tk=O(|k|^3)$ for bounded coefficients and likewise for $S$. The leading stresses therefore annihilate $H_v$. Trace reversal inverts the tensor in (C1) with the dual pairing, so the unit-spacing pole of [4] is

$$
 \frac{20}{q_G(k)}
 \left(T:S-\tfrac12\operatorname{tr}_g T\,\operatorname{tr}_g S\right)+O(1)
 \tag{C2}
$$

as real $k\to0$, $k\ne0$. Replacing $T$ by its projection transverse to $k$ on both indices changes it by $O(|k|^2)$ since $Tk=O(|k|^3)$, so this distinction affects only the bounded part. This signed comparison assumes no positivity of a full Euclidean gravity integral.

For fixed coordinate frequency $k$ use the dimensionless momentum $hk$ and squared-length variation $h^2 e^{\mathsf T}He$ at each midpoint. Multiplying all squared lengths by $h^2$ multiplies each area by $h^2$ and leaves each angle invariant. Thus the physical signed Hessian evaluated on these rescaled variations is $h^2$ times the unit Hessian. The second-order momentum term gives another $h^2$, exactly the cell factor for $d^4x$. A Taylor coefficient uses half that Hessian. The order-four Schur correction is $O(h^2)$ after summation for fixed frequency, also for fixed finite sums of modes by Fourier orthogonality.

For the bare restriction to metric perturbations we can pass directly to arbitrary smooth $H(x)$. Write $H_e(x)=e^{\mathsf T}H(x)e$ and let $K_{ef}(r)$ be the unit Hessian coefficients between edge types $e,f$ in cells separated by $r\in\mathbb Z^4$. Only finitely many shifts occur because each hinge uses the simplices incident on it. With $\rho=r+(f-e)/2$, the rescaled form is

$$
 h^{-2}\sum_{e,f,r}K_{ef}(r)
 \int_h H_e(x+he/2)\,H_f(x+he/2+h\rho).
$$

Replace each shifted quadrature by the integral in $y=x+he/2$ using the uniform $O(h^4)$ estimate of A.3. Expand $H_f(y+h\rho)$ through order two with uniform remainder $O(h^3)$. The moments of the shifts are precisely the Taylor coefficients of the midpoint symbol with factors $\exp(\mathrm{i}k^{\mathsf T}\rho)$, on substituting $k=-\mathrm{i}\partial$. Its metric block has zero constant and linear terms and quadratic part $K^{(2)}$ by [4]. Thus the limit is the integral of the bilinear pairing of $H$ with $K^{(2)}(-\mathrm{i}\partial)H$ in $d^4x$, with error $O(h)$. This argument uses no Schur inverse at large momenta. The two helicities obtained in [4] after Lorentzian continuation for conserved sources belong to that linear calculation.

:::

## Sources {#sec-ou-apph-native-principal-references}

The numbered book passages below refer to the English sources at the linked revisions.

1. Auric and Lexa, *Omega Unification*, Appendix H, [A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md), Theorem 1, §§2.1–2.6 and §3.
2. *Omega Unification*, [H.4.2, the five-step Weyl map and sources](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-h16-common-sources.md#L172-L265).
3. *Omega Unification*, Chapter 7, [free mass window](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L45-L66), [taste matching](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L758-L771) and [species table](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L854-L864).
4. *Omega Unification*, [§§10.2–10.2.1, flat block and conserved-source pole](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch10-regge-gravity-and-spin2.md#L228-L257), [primitive slices](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch10-regge-gravity-and-spin2.md#L318-L324) and [chain generators](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-a-regge-stability.md#L58-L77).
5. *Omega Unification*, Appendix H, [§6, scope of the restricted Weyl reflection obstruction](https://github.com/the-omega-institute/trureturing-books/blob/229555be54f238f5135ffa44a705d971a42aa961/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md#L379-L405).
6. Auric, *The Geometric Intuition of Quantum Computing*, [§§33.9.1–2, the master connection and full-generation trace postulate](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L24-L96).
7. F. W. Hehl and Y. N. Obukhov, [Spacetime metric from local and linear electrodynamics: a new axiomatic scheme](https://arxiv.org/abs/gr-qc/0508024), §§9–12. [DOI](https://doi.org/10.1007/3-540-34523-x_7).
8. M. Creutz, [Four-dimensional graphene and chiral fermions](https://arxiv.org/abs/0712.1201), expansion at the positive zero and discussion of orthogonal axes. [DOI](https://doi.org/10.1088/1126-6708/2008/04/017).
9. P. F. Bedaque, M. I. Buchoff, B. C. Tiburzi and A. Walker-Loud, [Search for Fermion Actions on Hyperdiamond Lattices](https://arxiv.org/abs/0804.1145), §§II–IV. [DOI](https://doi.org/10.1103/PhysRevD.78.017502).
10. *Omega Unification*, [§15.1, the four-question standard and arithmetic scope](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L23).
11. *The Geometric Intuition of Quantum Computing*, [§38.18.1, a single Hopf reading and its circle fibers](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L1-L80).
12. *Omega Unification*, Appendix H, [Higgs phase on the Weyl line](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md#L330-L334) and [scope of current locality](https://github.com/the-omega-institute/trureturing-books/blob/f2d3f55208a4efa126fdc743c3dde50e4829e824/books/omega-unification/en/appendix-h-native-higgs-current-locality.md#L425-L427).
