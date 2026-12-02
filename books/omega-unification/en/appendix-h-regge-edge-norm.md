# The squared-edge inner product and the transverse traceless residue {#ou-regge-tt-edge-norm}

`MODEL` Use spectral rotation of the signed Euclidean Hessian to define the bare Gaussian. Its pole residue depends on the inner product on squared-edge-length perturbations.

`CERT` At the same nonzero Euclidean momentum direction, two conserved transverse traceless stresses give the same signed Einstein coefficient after division by their squared metric norms. With equal weights on the fifteen squared-edge coordinates, the ratios of rotated to signed residues are $35\sqrt{69}/276$ and $1$.

`ARGUED` Among positive diagonal inner products invariant under all $240$ lattice point symmetries, only the short-to-long edge weight ratio $3:1$ preserves the signed residue for every conserved traceless Euclidean stress. This test uses the five-dimensional transverse traceless space at fixed Euclidean momentum. The two Lorentzian helicities above come from the pole on the null cone. With the three-to-one weights, the twenty-five local sectional curvature readings have a Gaussian scaling limit that is positive under ordinary Euclidean time reflection. Its Weyl tensor sees the two massless helicities, and its Ricci tensor detects a further massless scalar. The coefficient of the added trace–trace term is one third of the signed Einstein pole prefactor. [Stress residues and the curvature scaling limit](appendix-h-regge-edge-norm.md#ou-regge-tt-edge-norm) `ARGUED` At fixed lattice spacing the exchange of coordinates one and two fixes the entire spatial hyperplane $n=x_1-x_2=0$ pointwise. In the infinite-volume Gaussian of the spectrally rotated bare Regge action there is a real, conserved linear combination of finitely many squared-edge lengths whose covariance with its reflection is strictly negative. Both endpoints of every contributing edge lie in the three positive-time layers $1\le n\le3$. This holds with equal weights and with the short-to-long weight ratio $3:1$. The source probes a tangential momentum of order the inverse lattice spacing. The positive curvature limit above probes fixed physical momenta as the spacing tends to zero. [Construction of the three-layer source and bounds on its reflection form](appendix-h-regge-edge-norm.md#ou-regge-geometric-three-layer)

`MODEL` Use the background metric $g=I-\mathbf1\mathbf1^{\mathsf T}/5$. For numerical residues take $K=-D^2(S_R/\sqrt5)$ with $S_R=\sum_f A_f\delta_f$. Using $-D^2S_R$ divides both the signed and rotated residues below by $\sqrt5$, giving the same ratios. A positive diagonal matrix $W$ specifies the inner product on the fifteen squared-edge perturbations. In raw edge coordinates the spectrally rotated covariance is

$$
C_W=W^{-1/2}|W^{-1/2}KW^{-1/2}|^+W^{-1/2}.
$$

Let $U:h\mapsto(e^{\mathsf T}he)_e$ send a symmetric metric variation to its squared-length variations. Take $r\downarrow0$ along $k=r k_0$ and write $K_2(k_0)$ for the quadratic coefficient of the midpoint Fourier symbol. At the flat background five gapped directions are separated from the metric directions. Their mixing starts at $O(r^2)$, so the projector onto the ten-dimensional low-frequency cluster changes by only $O(r^2)$. The leading metric form is determined by $B=U^*K_2(k_0)U$ with inner product $D=U^*WU$. Flipping the negative generalized eigenvalue on the line $Bq=\lambda Dq$ adds the following amount to the signed residue for a conserved stress functional $s$.

$$
-\frac{2|s^*q|^2}{\lambda\,q^*Dq}.
$$

**Testing two stresses.** Set $W=I$ and $k_0=(1,0,0,0)$. The contravariant stresses $T_A,T_B$ both have zero first row and column. In the remaining three-dimensional block $T_A$ has ones on the diagonal and twos off the diagonal, while $T_B=\operatorname{diag}(1,-1,0)$. Both satisfy $Tk_0=0$ and $\operatorname{tr}(gT)=0$. Their squared metric norms $\operatorname{tr}(gTgT)$ are $6,6/5$, respectively. Edge sources supported on single and double steps perpendicular to the momentum realize both stresses with exact conservation at each $r$. `CERT` The characteristic polynomial of the ten-dimensional slow operator is proportional to $\lambda^4(8\lambda-1)^2(20\lambda-1)^2(880\lambda^2+8\lambda-5)$. Substituting the negative root above changes the two coefficients of $r^{-2}$ from $60,12$ to $175\sqrt{69}/23,12$. After division by the respective squared metric norms the original coefficients are both $10$.

**Why three to one?** The five short steps are the regular simplex generators $v_i$. The ten long steps are $v_i+v_j$, up to orientation. The point symmetries act transitively on each orbit, so up to common scale every invariant positive diagonal inner product assigns weight $w>0$ to short edges and one to long edges. With $a_i=k\cdot v_i$ we have $\sum_i a_i=0$. Expanding gives

$$
w\sum_i a_i^4+\sum_{i<j}(a_i+a_j)^4
=3\bigl(\sum_i a_i^2\bigr)^2+(w-3)\sum_i a_i^4 .
$$

Since $\sum_i a_i^2=|k|_g^2$, polarization at $w=3$ gives $D(h,h)=2h:h+(\operatorname{tr}_g h)^2$. At fixed nonzero momentum, after quotienting by the four displacements, both this inner product and the Fierz–Pauli form have $O(3)$ symmetry. The five-dimensional transverse traceless space is positive and the one-dimensional transverse trace space is negative. Spectral rotation flips only the trace direction, giving every conserved traceless stress its signed residue.

Conversely take $k_0=(1,0,0,0)$ again and project $g-k_0k_0^{\mathsf T}/|k_0|_g^2$ onto the complement of the displacements in the $D$ inner product. Call the result $v$. If every traceless conserved stress annihilates the unique negative line, that line on the quotient must be the trace direction, so $Bv$ and $Dv$ must be collinear. Their nonzero two-row minors are $\pm2(w-3)(2w+9)/[25(w+3)]$, leaving $w=3$ as the only positive solution. At fixed lattice spacing the two vector symmetry sectors producing the negative site-reflection pairing are positive modulo displacements. Within those blocks the conserved-source covariance equals the signed inverse, so the counterexample persists for every $w>0$. This lattice site reflection also acts on spatial directions. [Residues, fourth moment and uniqueness minors](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296330009) · [Finite-spacing vector source](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159)

**The free curvature field in the scaling limit.** `ARGUED` In the three-dimensional transverse space decompose a conserved stress into its trace and traceless part. At weight ratio $3:1$ the scalar sign reverses. In the action normalization specified above this gives

$$
\frac{20}{|k|_g^2}\left[T:T-\tfrac16|\operatorname{tr}T|^2\right]
=\frac{20}{|k|_g^2}\left[T:T-\tfrac12|\operatorname{tr}T|^2\right]
+\frac{20}{3|k|_g^2}|\operatorname{tr}T|^2.
$$

Here $T:T$ is the squared metric norm and the trace uses $g$. The last term is the covariance of the conformal fluctuation $h_{ij}=g_{ij}\phi$ with massless scalar weight $20/3$.

`ARGUED` Let $q_a$ be the squared-length perturbation of the edge of step $a$, indexed by its starting vertex. With $T_a$ the shift by $a$, put $D_a=T_a-1$ and $q_{-a}=T_{-a}q_a$. Let $L(k)$ collect the midpoint Fourier rows of the unhalved linearized sectional hinge combinations $L_{ab}=D_aD_bq_{a+b}-D_{a+b}(D_bq_a+D_aq_b)$, one per plane. Use $(a,b)=(v_i,v_j)$ for the orbit of ten planes and $(a,b)=(v_i,v_j+v_k)$ for the orbit of fifteen planes, with distinct indices. Each term contains two difference factors, so the midpoint rows are uniformly $O(|k|^2)$ in all fifteen edge coordinates. On metric modes $r^{-2}L(rp)$ tends to twice the corresponding linearized Riemann section. Divide the rows by two and apply the fixed least-squares left inverse of the rank-twenty sectional evaluation map to recover the full linearized Riemann tensor. For the unhalved rows the rescaled covariance is $r^{-2}L(rp)C_W(rp)L(rp)^*$ inside the rescaled momentum cell and zero outside. Fixed positive edge weights preserve the optical gap and the order of the six acoustic eigenvalues by equivalence of norms. At each nonzero momentum the signed Hessian has exactly the four displacement zero modes. On any compact part of the centered cell disjoint from zero, its nonzero spectrum is bounded away from zero by continuity. [Full-torus spectral certificate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159) The uniform bounds $\|L(k)\|\le c_1|k|^2$ and $\|C_W(k)\|\le c_2/|k|^2$ on the centered cell bound the rescaled covariance by $c_3|p|^2$. Dominated convergence against Schwartz test functions now gives the infinite-volume distributional limit, and Wick's rule gives its Gaussian moments. An individual hinge can respond to massive nonmetric modes already at order zero. [Twenty-five sectional readings and reconstruction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295665770) · [Difference stencil](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295502058)

`ARGUED` Take the ordinary Euclidean time reflection fixing the spatial hyperplane pointwise. By the adjoint linearized Riemann operator, a smooth curvature smearing supported strictly at positive time gives a conserved stress with the same support. Align spatial axis three with a nonzero momentum $\mathbf p$ and put $E=|\mathbf p|$. Between times $t$ and $-u$, the scalar kernel is $e^{-E(t+u)}/(2E)$. Evaluate the Laplace-transformed stress at $p_0=iE$. Conservation gives $T^{3\nu}=-iT^{0\nu}$. The time-index reflection signs cancel the longitudinal and temporal components, leaving the nonnegative density

$$
\frac{20}{2E}\left[\tfrac12|T^{11}-T^{22}|^2
+2|T^{12}|^2+\tfrac13|T^{11}+T^{22}|^2\right].
$$

This proves reflection positivity for the positive-time curvature Gaussian. The first two amplitudes rotate at twice the transverse angle and occur in the transverse traceless electric Weyl components with nonzero on-shell factor $E^2/2$. The conformal scalar has vanishing Weyl tensor and nonzero on-shell Ricci curvature proportional to $p_\mu p_\nu\phi$. In the conserved-source pole, the coefficient of the added trace–trace term is $1/3$ of the signed Einstein pole prefactor. These coefficients describe the specified free field. `OPEN` An interaction selecting this prescription and a universal coupling to matter remain open. [Scaling argument, reflection form and six-component check](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296371675)

## A geometric time reflection at fixed lattice spacing {#ou-regge-geometric-three-layer}

On the flat four-dimensional chain triangulation with metric $g=I-\mathbf1\mathbf1^{\mathsf T}/5$, the exchange $\Theta(x_1,x_2,x_3,x_4)=(x_2,x_1,x_3,x_4)$ reverses the orthogonal normal to the hyperplane $n=x_1-x_2=0$ and fixes each of its points. Let $z_j$ translate by $e_j$, let $z_S=\prod_{j\in S}z_j$, and write $q_S$ for the perturbation of the squared length of the edge from a vertex to its translate by $\sum_{j\in S}e_j$. With $R=\{1,2,3\}$ take

$$
J=\prod_{j\in R}(z_j-1)q_R
 -(z_R-1)\sum_{i\in R}\prod_{j\in R\setminus\{i\}}(z_j-1)q_{\{i\}} .
$$

A vertex displacement changes $q_S$ by $(z_S-1)\sum_{i\in S}\xi_i$, where the scalar displacement components $\xi_i$ absorb the common factor of two. Both terms in the variation of $J$ therefore cancel. The exchange fixes $J$. In the first term each translation uses a subset of $R$ and the edge step has zero normal component. In each singleton term the product of differences omits the singleton coordinate and the extra shift $z_R$ has zero normal component. Thus every edge endpoint lies in $-1\le n\le1$. The translate $z_1^2 J$ puts them all in $1\le n\le3$.

Fix the tangential character $(z_1z_2,z_3,z_4)=(-1,1,-1)$ and parametrize the normal circle by $z_1=iX,\ z_2=i/X,\ X=e^{it}$. On it $J=2(z_1-1)(z_2-1)q_{\{3\}}$ with squared multiplier $16u$, where $u=\cos^2 t$. The translation and its mirror give the real phase factor $\cos(4t)$. Write $K=-D^2(S_R/\sqrt5)$ for the signed bare Hessian and $D_w$ for the diagonal norm with short and long weights $w,1$. At $z_3=1$ the third coordinate-edge source annihilates every displacement. Its resolvent $F(\lambda,u)=[(K-\lambda D_w)^{-1}]_{\{3\},\{3\}}=P(\lambda,u)/Q(\lambda,u)$ has removable value $F(0,u)=3(u-105)/(2(2u-195))$. The full inertia gives one negative eigenvalue $\lambda_-$. Replacing its inverse by its absolute value changes the third-edge covariance to

$$
C_w(u)=F(0,u)+\frac{2P(\lambda_-,u)}{\lambda_-\,\partial_\lambda Q(\lambda_-,u)} .
$$

Exchanging coordinates one and two permutes the edge indices, fixes the third coordinate edge, and preserves $D_w$. Thus the characteristic polynomials of $D_w^{-1}K$ and of its principal submatrix with the third coordinate edge deleted are invariant under $X\mapsto X^{-1}$. On the unit circle the character satisfies $z(-X)=\overline{z(X^{-1})}$, so the real-space Hessian coefficients, which are real, give $K(-X)=\overline{K(X^{-1})}$. Both matrices are similar to Hermitian matrices there, making the coefficients of both characteristic polynomials real. Together, conjugacy and inversion give invariance under $X\mapsto-X$. The normal coordinates of a simplex chain are either zero and one or zero and minus one, so each entry has Laurent powers from minus one to one. The determinant has Laurent powers of absolute value at most fifteen. The two symmetries make each coefficient a polynomial of degree at most seven in $u=(X+X^{-1})^2/4$. Eight distinct exact values of $u$ determine both polynomials.

`CERT` For each of $w=1$ and $w=3$, interval evaluation brackets $\lambda_-$ in $(-1/2,-1/8)$ and verifies that the reduced denominator satisfies $\partial_\lambda Q(\lambda_-,u)\ne0$ throughout the circle. Averaging $16u\cos(4t)C_w(u)$ on $0\le t\le\pi/2$ with 4,096 outward-rounded intervals encloses the central-circle pairing in $(-0.125,-0.105)$ for $w=1$ and $(-0.064,-0.047)$ for $w=3$. Using $-D^2 S_R$ divides both pairings by $\sqrt5$. [One-simplex Hessian](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-regge-flat-cell.py) · [Exact resolvent and interval integration](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296920356)

`ARGUED` For either tested weight, obtain a finite-support source by translating $z_1^2 J$ along the three tangent directions using the polynomial $H_m=c_m[(1-z_1z_2)(1+z_3)(1-z_4)]^m$. Choose $c_m>0$ so that $|H_m|^2$ has integral one on the tangential torus with normalized Haar measure. The normal integral is continuous near the selected character, since its circle avoids the zero momentum. The four-dimensional infrared bound makes this integral absolutely integrable over tangential characters. The squared filters concentrate at the chosen character with exponentially decaying uniform tails outside any fixed neighbourhood. Thus the reflection pairing of $H_m z_1^2J$ converges to the corresponding negative central value. At every sufficiently large finite order it is strictly negative. All coefficients are real, vertex-displacement conservation holds, and tangential translation keeps both edge endpoints in the same three layers. [Full inertia and infrared estimate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159)

`CERT` / `ARGUED` **Weight dependence of the three-layer source.** Across all diagonal weights $w>0$, the central-circle pairing has exactly two simple zeros $w_1\in(0.0205,0.0206)$ and $w_2\in(10180,10200)$; it is strictly negative on $(w_1,w_2)$ and strictly positive on $(0,w_1)\cup(w_2,\infty)$. The invariant edge norms on the fifteen squared-length coordinates have two symmetric multiplicity matrices on the trivial and standard summands and one scalar on the five-dimensional summand, and their pull-back preserves every transverse traceless signed residue precisely when the two traceless metric eigenvalues agree. In the base-vertex Fourier convention, short weight $1/100$ and long block $I+(897/100)\Pi_4$ satisfy this condition and yield $I(W)>1.8$, where $\Pi_4$ projects onto the standard summand of the unordered pairs; averaging its long-edge block over all $240$ lattice point symmetries with the base-shift phases $W_{ij}z_i^{s_i}z_j^{-s_j}$ preserves the zero-momentum pull-back and still yields $I(W_{\mathrm{av}})>1.3$. [#5745](https://github.com/the-omega-institute/trureturing-books/issues/5745#issuecomment-7342709878)

## Sharp nonreal-frequency error bounds for the transverse traceless channels {#ou-regge-tt-nonreal-bound}

To test for equal residues in the two transverse traceless (TT) channels, fix a mirror and a transverse direction. At each scale, suppose $G(w)=\gamma E(-1+\gamma w)$ consists of a reflection-even contact term affine in squared frequency, hence affine in $w$, and a spectral term $\int_{[0,\infty)}\gamma\,d\nu(u)/(1-u+\gamma uw)$, where $\gamma\downarrow0$ and $\nu$ is a finite positive semidefinite matrix measure. For $u>0$, set $x=(1-u)/(\gamma u)$. Let $L$ interpolate $G$ at $\pm3i$. For $f_x(w)=1/(x+w)$, the directed difference $(\delta_0 f)(a,b)=f(b)-f(a)$ from $-3i$ to $3i$, divided by $6i$, gives the slope $-1/(x^2+9)$. The interpolant of $f_x$ is therefore $(x-w)/(x^2+9)$. [The degree-zero coboundary in §9.2 of *OMEGA Mathematics*](https://github.com/the-omega-institute/trureturing-books/blob/af3f5e04e7c13c6cad271f0374e5ada7c871e6f4/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L70)

Subtracting $L$ removes the affine term and the constant contribution from $u=0$. The kernel calculation gives

$$
H(w)=\frac{G(w)-L(w)}{w^2+9}=\int_{\mathbb R}\frac{d\rho(x)}{x+w},
$$

where $\rho$ is obtained by weighting $d\nu$ on $u>0$ by $1/[u(x^2+9)]$ and pushing it forward to $x$. The weight is positive and tends to zero as $u\downarrow0$ at each fixed scale. Write $-isH(-is)=R_s+iI_s$ with $R_s,I_s$ Hermitian. The kernel of $R_2-R_1$ is $3x^2/[(1+x^2)(4+x^2)]$. The exact identity

$$
H(w)-R_1/w+I_1=-\frac{1+w^2}{w}\int_{\mathbb R}\frac{x\,d\rho(x)}{(x+w)(1+x^2)}
$$

and Cauchy–Schwarz give a quantitative error bound. At each nonreal frequency $w$, the operator norm on the left is at most $C(w)\sqrt{\operatorname{tr}R_1\,\operatorname{tr}(R_2-R_1)}$, where the least constant valid at every scale is

$$
 C(w)=\frac{|1+w^2|}{\sqrt{3}\,|w|}
       \frac{|w+2i|+|w-2i|}{2|\Im w|}.
$$

To compute it, write $w=a+ih$. Dividing the modulus of the error kernel by the geometric mean of the two reading kernels gives $|1+w^2|\sqrt{x^2+4}/(\sqrt{3}|w|\,|x+w|)$ for $x\ne0$. At zero the error kernel vanishes. Positivity bounds the operator norm of the integral by the integral of the modulus against the trace measure. Cauchy–Schwarz applied to the two reading kernels then gives the bound. The ratio $\sqrt{x^2+4}/|x+w|$ is the stretch of $M=\left(\begin{smallmatrix}1&-a/h\\0&2/h\end{smallmatrix}\right)$ on the vector $(x+a,h)$, which it maps to $(x,2)$. These directions are dense in the real projective line. The trace and determinant of $M^{\mathsf T}M$ give the largest singular value $(|w+2i|+|w-2i|)/(2|h|)$.

Every finite nonzero $x$ supplies a sharpness witness whenever $1+\gamma x>0$. Place mass $u(x^2+9)Q$ at $u=(1+\gamma x)^{-1}$ for a rank-one orthogonal projector $Q$. The filtered atom has unit trace and realizes the ratio for that direction. Consequently the optimal bound on a nonempty compact set of nonreal frequencies uses the maximum of $C$ there. On the imaginary axis the squared stretch is $(x^2+4)/(x^2+h^2)$. For $0<|h|<2$ with $|h|\ne1$, take nonzero $x\to0$. For $|h|>2$, take $x\to+\infty$. At $|h|=2$ every admissible nonzero single rank-one atom attains equality. At $w=\pm i$ the error vanishes identically.

`ARGUED` **Arbitrary reading scales.** Extending the $(1,2)$ bound above to arbitrary scales $0<s_1<s_2$ and any nonreal frequency $w$, the scale-corrected predictor $R_{s_1}/w-I_{s_1}/s_1$ has sharp scale-universal constant $\frac{|s_1^2+w^2|}{|w|s_1\sqrt{s_2^2-s_1^2}}\frac{|w+i s_2|+|w-i s_2|}{2|\mathrm{Im}\,w|}$ against $\sqrt{\mathrm{tr}\,R_{s_1}\,\mathrm{tr}(R_{s_2}-R_{s_1})}$, whereas the unscaled form with $+I_{s_1}$ has infinite constant for $s_1\ne1$. For fixed $s_1$ the constant decreases strictly in $s_2$ and approaches its infimum $|s_1^2+w^2|/(|w|s_1|\mathrm{Im}\,w|)$ as $s_2\to\infty$, apart from the finite-scale zero-error exceptions $w=\pm i s_1$. Adding a second-reading term $\kappa(R_{s_2}-R_{s_1})$ strictly lowers the constant precisely when $\mathrm{Re}\,w\ne0$ or $|\mathrm{Im}\,w|>s_2$ (away from $w=\pm i s_1$). [#5745](https://github.com/the-omega-institute/trureturing-books/issues/5745#issuecomment-7342709878)
