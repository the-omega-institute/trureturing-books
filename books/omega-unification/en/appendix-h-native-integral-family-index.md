# Integral family index of the ordered native five-step kernel {#sec-ou-apph-native-integral-family-index}

Do the three free cones of [Chapter 7.2](ch07-s02-lattice-weyl-and-taste-matching.md) give a three-copy topological response for the actual light source spaces of [H.4.2](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null), even in nontrivial compact families? For the unchanged ordered mass-$139/40$ kernel, the answer is an integral bundle identity, with one gap and one threshold for each fixed family. With the oriented spin convention specified below, it is

$$
 [Q_N]-[P_N]=-3\operatorname{Ind}_{\mathbb C}(D_E^+).
 \tag{1}
$$

The original site contribution is retained exactly:

$$
 \begin{aligned}
 V_N&=\bigoplus_{x\in X_N} E|_{B\times\{x\}},\\
 [Q_N]&=2[V_N],\\
 [P_N]&=2[V_N]+3\operatorname{Ind}_{\mathbb C}(D_E^+).
 \end{aligned}
 \tag{2}
$$

Tensoring each summand with its fixed scalar boundary line is understood in this display. This does not change the site classes over $B$. In particular, $V_N$ is not assumed trivial. The integer in (1) is $-3$ for the standard oriented spin grading; it is $+3$ if the continuum positive chirality is instead defined to be the book's printed $\chi$. Section 7 derives both conventions and checks the printed scalar sign.

## 1. Data, conventions, and exact statement

First use the ordered coordinate torus $T=\mathbb R^4/\mathbb Z^4$, with coordinate orientation $dx_1\wedge dx_2\wedge dx_3\wedge dx_4>0$. A fixed flat metric need not make the coordinate basis orthonormal. The index is unchanged by a deformation through positive flat metrics, as explained below. Section 7.5 covers a general period lattice with the original coordinate directions held fixed; it does not replace those directions by a different lattice basis. If the prescribed orientation is opposite to this coordinate orientation, the right side of (1) changes sign when the continuum index is expressed using that prescribed orientation.

Let $B$ be a compact finite CW complex of dimension at most two, and let $E\to B\times T$ be a finite-rank Hermitian vector bundle. The vertical smooth structure and its regularity mean the following: in a finite collection of local bundle charts, transition maps and the vertical connection matrices are smooth in the torus variables and continuous in $b\in B$ in their vertical $C^\infty$ topologies. In particular all their vertical derivatives on smaller closed charts are uniformly bounded. There is no differentiability requirement in the parameter direction. This is the usual meaning of a continuous smooth family of Hermitian connections on a bundle over $B\times T$, and is the regularity used in the ordinary families theorem cited in Section 6. No bound is required to be uniform over different compact families.

Fix one common scalar spin/boundary character $\eta:\mathbb Z^4\to U(1)$. It can be realized by a fixed flat Hermitian line $L_\eta\to T$. Replace $E$ by $E\otimes L_\eta$ in the transport and Dirac constructions below. The line is independent of $b$; keeping it in the notation or placing its holonomies on wrapping edges gives the same operators. Signs $\eta_i=\pm1$ are included. We write $E$ in formulas after this convention is imposed.

For $N\ge1$, put $a=1/N$ and $X_N=a\mathbb Z^4/\mathbb Z^4$. On the bundle $V_N\to B$ in (2) define the unitary shifts by reverse parallel transport along the original coordinate edges:

$$
 (T_{j,N}u)(x)=U(x,x+ae_j)u(x+ae_j),\qquad j=1,2,3,4.
 \tag{3}
$$

Here $U(x,y):E_{(b,y)}\to E_{(b,x)}$ is the connection's parallel transport from $y$ to $x$. All seams include the fixed boundary character. Set, in precisely this order,

$$
 T_{5,N}=(T_{1,N}T_{2,N}T_{3,N}T_{4,N})^*.
 \tag{4}
$$

Use the usual Pauli matrices $X,Y,Z$, and define

$$
 \begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
   &=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4
       =\operatorname{diag}(-1,1,1,-1),\\
 A&=I_4-\frac{1-1/\sqrt5}{4}J_4,\\
 v_j&=\sum_{\mu=1}^4\gamma_\mu A_{\mu j}\quad(j\le4),\qquad
 v_5=-\sum_{j=1}^4 v_j.
 \end{aligned}
 \tag{5}
$$

Here $J_4$ has every entry equal to one. On $\mathbb C^4\otimes V_N$ let

$$
 H_N=\frac{61}{40}\chi\otimes I+
 \sum_{j=1}^5\left(\frac{\chi(v_j-I)}2\otimes T_{j,N}
                        +\left(\frac{\chi(v_j-I)}2\otimes T_{j,N}\right)^*\right).
 \tag{6}
$$

Thus the mass is exactly $139/40$, since $5-139/40=61/40$. Where $H_N$ is invertible put

$$
 P_N=\frac{1+\operatorname{sign}H_N}{2},\qquad
 Q_N=\frac{1+\chi}{2}\otimes I_{V_N}.
 \tag{7}
$$

The letters $P_N,Q_N$ also denote the range bundles. The actual light map has columns $P_N$, rows $Q_N^*$, and in local orthonormal frames is $D_L=2q^*p$. The class under comparison is exactly $[Q_N]-[P_N]$. It is the negative of the Fredholm index convention for the finite map $2Q_NP_N:P_N\to Q_N$; no exchange of those two conventions is made.

For the continuum convention first give the coordinate torus the auxiliary metric making its ordered coordinate basis orthonormal. Put

$$
 c_j=-\chi\gamma_j,\qquad \Gamma=-\chi,
 \qquad D_E=\sum_{j=1}^4 c_j\nabla_j.
 \tag{8}
$$

Each $c_j$ is skew-adjoint, $c_jc_k+c_kc_j=-2\delta_{jk}$, and $\Gamma$ anticommutes with every $c_j$. Moreover

$$
 c_1c_2c_3c_4=\chi,\qquad
 i^{4/2}c_1c_2c_3c_4=-\chi=\Gamma.
 \tag{9}
$$

Consequently $\Gamma$ is the standard oriented complex spin grading in this Clifford convention. Define $D_E^+$ to be $D_E:S_{\Gamma,+}\otimes E\to S_{\Gamma,-}\otimes E$; its index is kernel minus cokernel. The operators act on the fixed common spin/boundary character above. For any other fixed positive flat metric use an oriented orthonormal frame and the corresponding Dirac family. A path of positive definite metric matrices gives a continuous elliptic homotopy between these families, so their integral family indices agree. This permits applying an ordinary theorem stated for the standard metric without changing the native shifts or the native kernel.

More precisely, each chiral operator is the Fredholm map from the vertical Sobolev $H^1$ space to the vertical $L^2$ space. The bundle and connection regularity above makes these a continuous family of Fredholm operators on the corresponding Sobolev Hilbert bundles, equivalently the continuous bounded-transform family of the self-adjoint Dirac operators. Its analytic index is the integral $K^0(B)$ class defined by finite-dimensional stabilization of that Fredholm family. It does not require the kernels themselves to have constant dimension. Ellipticity on the compact torus gives the Fredholm property, and the usual continuous elliptic-family homotopy invariance applies to the metric path just described.

::: {.theorem #thm-ou-apph-native-integral-family-index title="Integral family index of the ordered native five-step kernel" status="written-proof" proof="pf-ou-apph-native-integral-family-index" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4567"}
For every family just specified there are an integer $N_0$ and a number $g>0$, independent of $b\in B$, such that for every integer $N\ge N_0$ with $5\mid N$:

1. $H_N(b)$ is invertible for every $b$, and $|H_N(b)|\ge gI$.
2. Equations (1) and (2) hold in integral $K^0(B)$, including its torsion.
3. These equations are natural under continuous parameter pullback and unitary gauge isomorphisms of the bundle and connection data.

In fact, in the standard coordinate presentation the proof works on all sufficiently large integers $N$, so it requires no compatibility condition beyond the requested $5\mid N$, and no favorable subsequence. For a general original period lattice see Section 7.5. There is no global-frame assumption for $E$, its spatial restrictions, or the site bundles over $B$.
:::

::: {.proof #pf-ou-apph-native-integral-family-index}

## 2. Established tools used, with their roles

The proof uses the following standard facts, in addition to the explicitly stated ordinary Wilson theorem in Section 6.

* Serre–Swan identifies complex bundles over a compact space with projections over its function algebra. Continuous functional calculus commutes with unital *-homomorphisms.
* For a C*-algebra extension $0\to I\to A\to A/I\to0$, exactness gives $\ker(K_0(A)\to K_0(A/I))=\operatorname{im}K_0(I)$. Also $K_0(\bigoplus_n A_n)=\bigoplus_n K_0(A_n)$, where the algebra direct sum is the norm-null direct sum. Neither assertion requires $K_0(\prod A_n)=\prod K_0(A_n)$.
* $S^4$ is 3-connected. On a CW complex of dimension four, homotopy classes of maps to $S^4$ are classified by $H^4(-;\mathbb Z)$. This follows by extending maps and homotopies cell by cell: there is no obstruction below dimension four and the dimension-four obstruction has coefficient $\pi_4(S^4)=\mathbb Z$. On the oriented four-torus this class is its degree.
* By Bott periodicity, $\widetilde K^0(S^4)\cong\mathbb Z$. A degree-$r$ self-map of $S^4$ acts on this group by multiplication by $r$. One can see the latter assertion directly by representing a degree-$r$, $r>0$, map by pinch to $r$ spheres followed by their fold; reduced cohomology theories add the $r$ pullbacks. A degree-minus-one map changes the sign.

The quotient-algebra treatment of almost commuting unitaries and the six-term exact-sequence method are established tools, not a new families-index theorem; compare Kubota [K], Sections 3.2–3.3. We give the needed bundle-valued argument rather than assuming the site bundles are trivial or using an identification of a tensor product with a product of algebras.

## 3. The exact native free symbol and its integral class

For commuting $t_j=e^{i\theta_j}$, $j\le4$, put

$$
 t_5=(t_1t_2t_3t_4)^{-1},\qquad
 \theta_5=-\sum_{j=1}^4\theta_j\pmod{2\pi}.
 \tag{10}
$$

Expanding the adjoint in (6), using $(\chi v_j)^*=-\chi v_j$, gives its exact commuting Laurent symbol

$$
 h(\theta)=\chi\bigl(b(\theta)+if(\theta)\bigr),\qquad
 b=\frac{61}{40}-\sum_{j=1}^5\cos\theta_j,
 \qquad f=\sum_{j=1}^5 v_j\sin\theta_j.
 \tag{11}
$$

Write $f=\sum_{\mu=1}^4\gamma_\mu F_\mu$, with $F\in\mathbb R^4$. The five matrices

$$
 a_0=\chi,\qquad a_\mu=i\chi\gamma_\mu\quad(1\le\mu\le4)
 \tag{12}
$$

are Hermitian, traceless, pairwise anticommuting involutions. Thus

$$
 h=b a_0+\sum_\mu F_\mu a_\mu,\qquad
 h^2=(b^2+|F|^2)I.
 \tag{13}
$$

We prove that the right side is everywhere strictly positive and compute the relevant degree without a numerical calculation.

The matrix $A$ has eigenvalues $1,1,1,1/\sqrt5$; hence it is invertible. Since $v_5=-\sum_{j\le4}v_j$, equation $F=0$ is equivalent to

$$
 \sin\theta_1=\sin\theta_2=\cdots=\sin\theta_5.
 \tag{14}
$$

Choose $t\in[-\pi/2,\pi/2]$ with this common sine. Each of the five angles is $t$ or $\pi-t$ modulo $2\pi$. Let $k$ be the number of second choices. The product constraint and cosine sum give

$$
 (5-2k)t+k\pi=0\pmod{2\pi},\qquad
 \sum_j\cos\theta_j=(5-2k)\cos t.
 \tag{15}
$$

If $k\ge2$, the sum is at most one. If $k=1$, the constraint forces $t=\pm\pi/3$, and the sum is $3/2$. In both cases $b>0$, with $b\ge1/40$ in the second case. If $k=0$, the possibilities are precisely $t=0,\pm2\pi/5$, and the sum is $5$ or $5(\sqrt5-1)/4$. Both exceed $61/40$: the second difference is $(50\sqrt5-111)/40>0$. Thus $b<0$ at exactly these three zeros. The choices $t=\pm\pi/2$ satisfy no product constraint, so no ambiguity at the endpoints adds a zero. This exhausts (14).

In particular $b$ and $F$ never vanish simultaneously. Set

$$
 \delta=\min_{\theta\in\mathbb T^4}\sqrt{b(\theta)^2+|F(\theta)|^2}>0.
 \tag{16}
$$

Existence and positivity follow from compactness and the preceding exhaustive calculation. Since $h$ is traceless and satisfies (13), its positive eigenspace has rank two at every momentum. Define

$$
 n(\theta)=\frac{(b(\theta),F(\theta))}{\sqrt{b(\theta)^2+|F(\theta)|^2}}
          :\mathbb T^4\to S^4,
 \qquad p(\theta)=\frac{1+h(\theta)/|h(\theta)|}{2}.
 \tag{17}
$$

Use the boundary orientation on $S^4\subset\mathbb R^5$, whose ambient coordinates have order $(b,F_1,F_2,F_3,F_4)$. At the south pole $(-1,0,0,0,0)$, the chart $(F_1,F_2,F_3,F_4)$ has negative orientation, since the outward normal is $-e_0$. The three preimages of this pole are

$$
 \theta_1=\theta_2=\theta_3=\theta_4=t,
 \qquad t=0,\;2\pi/5,\;-2\pi/5.
 \tag{18}
$$

Let $c=\cos t>0$ at any one of them. Differentiating the exact expression

$$
 F=A\bigl((\sin\theta_j)_{j=1}^4-\sin\theta_5\,\mathbf1\bigr)
 \tag{19}
$$

and using $d\theta_5=-\sum_jd\theta_j$ gives

$$
 dF=cA(I_4+J_4)d\theta,\qquad
 \det\bigl(cA(I_4+J_4)\bigr)=\sqrt5\,c^4>0.
 \tag{20}
$$

Normalization in (17) divides this derivative at the pole by the positive number $|b|$, and so preserves its sign. The south pole is a regular value. Each preimage contributes minus one, whence

$$
 \deg n=-3.
 \tag{21}
$$

For comparison only, on the same four-coordinate momentum torus and the same spin matrices define the ordinary mass-one reference symbol

$$
 h_W(\theta)=\chi\left(3-\sum_{j=1}^4\cos\theta_j
                         +i\sum_{j=1}^4\gamma_j\sin\theta_j\right).
 \tag{22}
$$

This is not a modification of (6). It is a separate reference used to evaluate a class already computed for (6). Its scalar and kinetic coefficients never vanish together: when every sine is zero, its scalar is $-1+2r$, where $r$ counts angles equal to $\pi$. Its positive bundle also has rank two. Its normalized coefficient map $n_W:\mathbb T^4\to S^4$ has the south pole as a regular value with the single preimage $\theta=0$. The kinetic derivative there is $I_4$, so the same orientation calculation gives

$$
 \deg n_W=-1.
 \tag{23}
$$

To pass from degrees to the integral $K$-class, define on $S^4$

$$
 p_S(x)=\frac{1+\sum_{\mu=0}^4 x_\mu a_\mu}{2},\qquad
 q=\frac{1+\chi}{2},\qquad
 \alpha=[p_S]-[q]\in\widetilde K^0(S^4).
 \tag{24}
$$

The rank is two and $p_S$ at the north pole is $q$. We have $p=n^*p_S$ and $p_W=n_W^*p_S$. Let $g:S^4\to S^4$ be a degree-three self-map. By (21), (23), and the dimension-four homotopy classification, $n$ is homotopic to $g\circ n_W$. Reduced $K$-theory and the degree action on $\widetilde K^0(S^4)$ therefore give

$$
 [p]-[q]=n^*\alpha=n_W^*g^*\alpha
                   =3n_W^*\alpha=3([p_W]-[q])
           \quad\hbox{in }K^0(\mathbb T^4).
 \tag{25}
$$

Equivalently,

$$
 [p]+4[\mathbf1]=3[p_W].
 \tag{26}
$$

This is an integral identity. It was obtained from sphere homotopies and reduced $K$-theory, not from a Chern-character comparison on the parameter space. In particular it includes the assertion that no lower-degree momentum class has been omitted. An absolute choice of sign for a Bott generator was unnecessary for (25); the relative degree was calculated with the actual printed Clifford matrices.

For clarity, the dimension-four homotopy statement used here has no hidden assumption on lower torus cells. The map from $S^4$ to its fourth Postnikov stage $K(\mathbb Z,4)$ induces the classification on any four-dimensional CW domain, because all its lower homotopy groups vanish and its fourth homotopy group is $\mathbb Z$. Thus equality of degrees on the four-torus gives equality of homotopy classes of the full maps, not just equality after rationalization. The pinch construction for $g$ then acts additively on the full reduced complex $K$-class.

## 4. Uniformly almost commuting shifts on the original site bundles

Let

$$
 \mathcal A_N=\Gamma\bigl(B,\operatorname{End}(V_N)\bigr)
 \tag{27}
$$

with its operator norm, the supremum over $b$. If the coefficient rank is zero on a component of $B$, every assertion there is the zero-class assertion; discard that component for this argument and restore it afterward. On the remaining components $\mathcal A_N$ is unital. All shifts in (3) are elements of this algebra; no choice of global site frames is involved.

The curvature is bounded uniformly over the compact family. Parallel transports around a coordinate square of side $a$ differ from the identity by at most its area times the supremum of the curvature on that square. This estimate follows by varying one side of the transport across the square: the derivative is the integral of curvature conjugated by unitary transports, so integration in the second coordinate bounds the norm by the area times the curvature bound. It holds across coordinate seams by using the bundle identifications there. The fixed scalar flat line adds no curvature.

The two paths in $T_{i,N}T_{j,N}$ and $T_{j,N}T_{i,N}$ traverse the two sides of exactly this square. Multiplying their difference by unitary inverse transports identifies it with the plaquette error. Consequently, for a finite constant $C_E$ independent of $N,b$,

$$
 \epsilon_N:=\max_{i<j}\|[T_{i,N},T_{j,N}]\|_{\mathcal A_N}
                   \le C_E N^{-2}\longrightarrow0.
 \tag{28}
$$

The same bound holds for a commutator with either unitary replaced by its inverse, by multiplication on the two sides by those inverses.

Use all integers $N\ge1$, and form the C*-algebras below. The product $\mathcal A$ and quotient $\mathcal D$ are unital; the infinite norm-null direct-sum ideal $\mathcal I$ is nonunital.

$$
 \mathcal A=\prod_N\mathcal A_N,\qquad
 \mathcal I=\bigoplus_N\mathcal A_N
      =\{(a_N):\|a_N\|\to0\},\qquad
 \mathcal D=\mathcal A/\mathcal I.
 \tag{29}
$$

Write $\pi:\mathcal A\to\mathcal D$ for the quotient. By (28) the four unitaries

$$
 u_j=\pi((T_{j,N})_N)
 \tag{30}
$$

commute exactly. The universal property of continuous functions on the four-torus supplies a unital *-homomorphism

$$
 \Phi:C(\mathbb T^4)\longrightarrow\mathcal D,
 \qquad \Phi(t_j)=u_j.
 \tag{31}
$$

It also acts on matrices. Crucially,

$$
 \pi((T_{5,N})_N)=(u_1u_2u_3u_4)^*.
 \tag{32}
$$

Thus the exact, unsymmetrized word in (4), including its reversed adjoint order, has the required image. There is no need to alter it even at finite $N$. If one instead writes a Laurent expression in fixed normal order, each finite word reordering differs by a finite sum of adjacent commutators, whose norm tends to zero by (28). This justifies the same image without asserting exact commutation on the original grid.

The bounded sequence $(H_N)_N\in M_4(\mathcal A)$ consequently satisfies

$$
 \pi((H_N)_N)=\Phi(h).
 \tag{33}
$$

Since $h$ is invertible and $|h|\ge\delta$ by (16), its image is invertible. This proves a common fine-grid gap in the norm over the entire family.

Choose a continuous scalar function $\varphi$ equal to one on $[-\delta/2,\delta/2]$ and zero outside $(-\delta,\delta)$. All $H_N$ have a common norm bound, since (6) has a fixed finite number of fixed-norm coefficients and unitary shifts. Functional calculus in the product and quotient, (33), and $\varphi(h)=0$ give

$$
 \pi((\varphi(H_N))_N)=\varphi(\Phi(h))=\Phi(\varphi(h))=0.
 \tag{34}
$$

Hence $\|\varphi(H_N)\|_{M_4(\mathcal A_N)}\to0$. If for arbitrarily large $N$ there were a $b\in B$ and a spectral value of $H_N(b)$ in $[-\delta/2,\delta/2]$, this norm would be at least one. This is impossible. Thus for every sufficiently large integer $N$, every $b\in B$,

$$
 |H_N(b)|>\delta I/2.
 \tag{35}
$$

In particular one may use $g=\delta/2$ in the theorem. Although the threshold depends on the family, the lower bound is a fixed positive free-symbol bound after that threshold.

The same argument applies to (22) evaluated on the original four shifts:

$$
 H_{W,N}=\chi\left(3I-\sum_{j=1}^4\frac{T_{j,N}+T_{j,N}^*}{2}
                      +\sum_{j=1}^4\gamma_j\frac{T_{j,N}-T_{j,N}^*}{2}\right).
 \tag{36}
$$

For all sufficiently large $N$, this is gapped over all $B$, and its positive spectral projection $P_{W,N}$ is continuous. Continuous functional calculus with functions equal to the positive spectral step on these uniformly gapped spectra shows that the images of the projection sequences are respectively $\Phi(p)$, $\Phi(p_W)$, and the constant $\Phi(q)$.

## 5. Transfer to exact integral classes, including all site fibres

Remove the finite initial set preceding both gap thresholds, retaining every integer in the remaining tail. This is only a way to form projection sequences on their domains of definition. It is not a restriction to a favorable subsequence. Continue using (29) for this tail.

In $K_0(\mathcal A)$, define

$$
 x=[(P_N)_N]+4[1_{\mathcal A}]-3[(P_{W,N})_N].
 \tag{37}
$$

Equation (26), applied by $\Phi_*$, says exactly $\pi_*(x)=0$. Exactness for (29) therefore supplies $y\in K_0(\mathcal I)$ with $x=\iota_*(y)$. Since $K_0(\mathcal I)=\bigoplus_NK_0(\mathcal A_N)$, $y$ has only finitely many nonzero coordinates. Applying the coordinate evaluation homomorphisms to $x$ proves

$$
 [P_N]+4[1_{\mathcal A_N}]=3[P_{W,N}]
               \quad\hbox{in }K_0(\mathcal A_N)
 \tag{38}
$$

for every sufficiently large integer $N$. This conclusion uses exactness and finite support, not an unproved interchange of $K$-theory with products or tensor products.

A projection in $M_k(\mathcal A_N)$ acts on $V_N^{\oplus k}$, and its image is an actual bundle over $B$. Passing to its range defines the usual Morita map to $K^0(B)$. Under this map

$$
 [1_{\mathcal A_N}]\longmapsto[V_N],\qquad
 [q]\longmapsto2[V_N]=[Q_N].
 \tag{39}
$$

No trivialization has been used. Equation (38) becomes

$$
 [P_N]+4[V_N]=3[P_{W,N}],
 \quad\hbox{or equivalently}\quad
 [P_N]-2[V_N]=3([P_{W,N}]-2[V_N])
                \quad\hbox{in }K^0(B).
 \tag{40}
$$

This is the exact native-to-reference comparison. The auxiliary $4[V_N]$ in its unreduced form is retained as a bundle class. It represents stable comparison algebra and does not add physical variables to (6). There is no mesh-refinement step or insertion of physical heavy layers in this proof.

This argument works for arbitrary torsion in $K^0(B)$: every operation above is an integral group homomorphism and exactness is integral. In particular it is not a check of ranks, traces, curvature forms, or parameter-sphere pairings.

For an optional expression of the original site term, fix any $x_0\in T$. Parallel transport along a chosen path from $x_0$ to each $x\in X_N$ gives a continuous unitary isomorphism of the corresponding bundles over $B$. Alternatively the two restriction maps $B\to B\times T$ are homotopic. It follows that

$$
 [V_N]=N^4[E|_{B\times\{x_0\}}].
 \tag{41}
$$

This is an equality of possibly nontrivial bundle classes. It does not turn $E|_{B\times\{x_0\}}$ into a trivial vector space, nor provide a global spatial frame for $E$.

## 6. The credited ordinary continuum comparison and its exact application

Here is the existing result used to complete (40). Kubota [K], Definition 1.3, Remark 1.5, and Theorem 5.1(1), state the following ordinary Wilson families theorem, in the vector-bundle notation appropriate here. Let $E\to X\times T$ be a Hermitian bundle with a smooth family of unitary connections, with compact parameter space $X$. Let $U_{j,N}$ be forward transport shifts, and let $c_j$ be skew-adjoint Clifford generators with spin grading $\Gamma$. For $0<m<2$ put

$$
 K_N=\sum_{j=1}^4c_j\frac{U_{j,N}-U_{j,N}^*}{2}
      +\Gamma\left(\sum_{j=1}^4\left(\frac{U_{j,N}+U_{j,N}^*}{2}-I\right)+mI\right).
 \tag{42}
$$

Then for every sufficiently large integer $N$, the family is invertible and

$$
 [\operatorname{Ran}\mathbf1_{(0,\infty)}(K_N)]
       -[S_{\Gamma,+}\otimes V_N]
       =\operatorname{Ind}_{\mathbb C}(D_E^+)
             \quad\hbox{in }K^0(X).
 \tag{43}
$$

In the source's physical units $K_N=a(D_W^{a,E}+m\Gamma/a)$. Multiplication by $a>0$ does not change its positive projection. This is the cut-off-scale mass assertion in Theorem 5.1(1), not its distinct constant physical mass assertion. The subtractand in (43) is the actual positive grading bundle, not its numerical rank. Section 5.1 allows $E$ over the full product and does not assume its restriction to a site is trivial. Its phrase "smooth family" is used with compact $X$, as continuous vertical smooth data; no smooth structure or derivatives on $X$ are invoked.

The source's family theorem is the dependence used here. Its higher-index and almost-monodromy interpretation is in Sections 2–4; it is not being replaced by Adams's integrated Chern characters or by the scalar statement of a continuum limit. This proof also does not rely on the product/tensor-product identification printed in its discussion: the native transfer was proved using the product of the actual endomorphism algebras in Sections 4–5.

In arXiv:2009.03570v1, the family displays in Section 5.1 mix $m$ with $m/a$, omit $\Gamma$ in one invertibility display, and use quotient-image notation where a finite-coordinate operator is needed. Equations (42)–(44) state the operative finite-operator conventions matched to Definition 1.3, Remark 1.5 and Theorem 5.1(1); the defective displays are not used literally as premises.

To check every convention in the application, take

$$
 X=B,\qquad U_{j,N}=T_{j,N}^*,\qquad
 c_j=-\chi\gamma_j,\qquad\Gamma=-\chi,\qquad m=1.
 \tag{44}
$$

The forward shift in [K, (1.2)] is the direct sum of transports $E_x\to E_{x+ae_j}$; as an operator on site sections it is exactly $T_{j,N}^*$. The Clifford and grading relations were checked in (8)–(9). Substitution in (42), without any limiting expansion, gives

$$
 \begin{aligned}
 K_N
 &=\sum_j(-\chi\gamma_j)\frac{T_{j,N}^*-T_{j,N}}2
       -\chi\left(\sum_j\frac{T_{j,N}+T_{j,N}^*}{2}-4I+I\right)\\
 &=\chi\left(3I-\sum_j\frac{T_{j,N}+T_{j,N}^*}{2}
                   +\sum_j\gamma_j\frac{T_{j,N}-T_{j,N}^*}{2}\right)
   =H_{W,N}.
 \end{aligned}
 \tag{45}
$$

Its positive grading bundle is $S_{-\chi,+}\otimes V_N\cong V_N^{\oplus2}$. This has the same class as $Q_N=S_{\chi,+}\otimes V_N\cong V_N^{\oplus2}$; a fixed spin matrix $\gamma_1$ exchanges the two chiral spaces and gives an isomorphism tensored with the identity on the site bundle. Therefore (43) is exactly

$$
 [P_{W,N}]-2[V_N]=\operatorname{Ind}_{\mathbb C}(D_E^+).
 \tag{46}
$$

All hypotheses match: the torus and character are fixed, the coefficient bundle is allowed to be nontrivial over the full product, $B$ is compact, the vertical smooth data have the required continuous uniform regularity, and $m=1\in(0,2)$. A fixed flat character is included by the coefficient line $L_\eta$. An arbitrary fixed positive flat metric is handled by the index-preserving metric homotopy specified in Section 1. Nothing in (43) changes (4), (5), or (6).

Combining (40) with (46) yields

$$
 [P_N]-2[V_N]=3\operatorname{Ind}_{\mathbb C}(D_E^+).
 \tag{47}
$$

Since $[Q_N]=2[V_N]$, this is precisely (1)–(2). Choose $N_0$ larger than the finitely many exceptional integers in (35), (38), and (43). Every integer $N\ge N_0$ works, and hence every such integer divisible by five works. This completes the proof of the class identity and its common fine-spacing threshold in the standard coordinate presentation.

## 7. Sign, naturality, coefficients, and boundaries of the result

### 7.1 Printed chirality and the scalar sign

The chirality in the printed rows of the light map is $\chi$; the oriented spin grading in (8)–(9) is $\Gamma=-\chi$. This distinction, the use of forward shifts in (42), and the positive rather than negative spectral projection are all needed for the sign in (1).

For a direct comparison to a physics convention, let $\mathcal D_E=\sum_j\gamma_j\nabla_j$, an anti-self-adjoint operator, and let $\mathcal D_{E,\chi}^+$ mean its positive-$\chi$-to-negative-$\chi$ component. Equation (8) is $D_E=-\chi\mathcal D_E$. Its domain of positive $\Gamma$ is the negative-$\chi$ space, and on the target positive-$\chi$ space the prefactor $-\chi$ is the nonzero scalar minus one. It has the index of $\mathcal D_{E,\chi}^-$, which is the negative of the index of $\mathcal D_{E,\chi}^+$, because the two components are adjoints up to sign. The same argument holds for family indices, using the adjoint identity in integral $K^0(B)$. Thus (1) equivalently reads

$$
 [Q_N]-[P_N]=+3\operatorname{Ind}_{\mathbb C}(\mathcal D_{E,\chi}^+).
 \tag{48}
$$

For the usual oriented spin convention (8), the flat torus has $\widehat A=1$. A unitary line with integral curvature/flux class $c_1=\sum_{i<j}C_{ij}\,dx_i\wedge dx_j$ therefore has

$$
 \operatorname{Ind}_{\mathbb C}(D_E^+)
   =\int_T \frac12 c_1^2
   =C_{12}C_{34}-C_{13}C_{24}+C_{14}C_{23}
   =\operatorname{Pf}(C).
 \tag{49}
$$

For the Clifford sign, $\operatorname{tr}(\Gamma c_1c_2c_3c_4)=-4$. This is consistent with the standard oriented spin index normalization in (49): if $F=2\pi i\sum C_{ij}dx_i\wedge dx_j$, its four-form is $-\operatorname{Pf}(F_{ij})/(4\pi^2)=\operatorname{Pf}(C)$. Reversing the sign convention for the line's first Chern class has no effect on its square. Accordingly (1) specializes to

$$
 I=-3\operatorname{Pf}(C).
 \tag{50}
$$

This agrees with the book's printed scalar law on its constant-Abelian smooth-flux domain. That agreement is a check of conventions, not a premise used to prove (25), (40), or the family identity. Reversing the given spatial orientation while holding the ordered native kernel fixed reverses the continuum oriented index and hence reverses its displayed multiplier; (50) is in the printed coordinate orientation.

### 7.2 Naturality

For a continuous parameter map $f:B'\to B$, pullback carries $V_N,T_{j,N},T_{5,N},H_N,P_N,Q_N$ to precisely the constructions from $f^*E$, since parallel transport is defined separately on each vertical fibre. Spectral functional calculus commutes with that pullback. The same $N_0$ and gap bound work on the pullback, because every norm bound is inherited from $B$. The continuum analytic family index is natural under pullback. Thus (1), (2), and (40) commute with $f^*$.

A unitary gauge isomorphism $g:E\to E'$ that intertwines the connection data induces $G_N=\bigoplus_xg_x:V_N\to V_N'$. Endpoint cancellation gives $T_{j,N}'=G_NT_{j,N}G_N^{-1}$. Multiplying in the prescribed order gives the same identity for $T_{5,N}$, then for $H_N,P_N,Q_N$. The corresponding continuum operators are intertwined as well. All the class identities are therefore invariant and natural under these isomorphisms. At no step are local gauge patches treated as a global frame.

### 7.3 The actual $G_6$ coefficients and the retained sterile block

Let a principal $G_6=S(U(3)\times U(2))$ family on $B\times T$ have defining rank-five bundle $D=C\oplus V$, with ranks three and two and $\det D\cong\mathbf1$. Here $D$ is the defining bundle denoted $D_5$ in H.4.1. Apply the theorem separately to the actual associated bundles

$$
 E_{\bar5}=D^*,\qquad E_{10}=\Lambda^2D,
 \qquad E_s=\mathbf1.
 \tag{51}
$$

The induced connections are unitary and have the required vertical regularity. Their finite direct sum has a common threshold, the maximum of the three thresholds. Species are preserved by all the shifts, including (4), so the total kernel and projectors are the corresponding direct sums. In particular

$$
 [Q_{R,N}]-[P_{R,N}]
 =-3\left(\operatorname{Ind}D_{D^*}^+
          +\operatorname{Ind}D_{\Lambda^2D}^+
          +\operatorname{Ind}D_{\mathbf1}^+\right),
 \quad R=D^*\oplus\Lambda^2D\oplus\mathbf1.
 \tag{52}
$$

The sterile term has zero family index, but the sterile modes have not been removed. For this block the coefficient and boundary character are independent of $b$, and its free positive spectral bundle is a constant bundle over $B$ of rank $2N^4$ in the standard coordinate presentation, by the gapped rank-two free symbol at every momentum. Its $Q$ bundle has exactly the same rank and is constant. Thus its class difference is zero while the full sterile operator is retained. Equivalently the flat continuum spin Dirac index of the trivial coefficient is zero: periodic spin has equal chiral kernels, and a nontrivial scalar character removes both constant kernels. This proves the sterile assertion without assigning it a fictitious gauge charge or changing its stencil.

For any of these blocks, the original site term remains $2\sum_x[E_R|_{B\times\{x\}}]$. It cancels in (1), rather than being set to its rank. Nontrivial site restrictions and their torsion are therefore included even for actual $G_6$ families.

### 7.4 Equality, limiting, and quantifier issues

The proof never uses a continuum limit of a numerical index, followed by rounding an integer. The only limit is the norm-null commutator limit (28), taken in the norm of global sections over the entire compact family. The quotient construction and exactness turn that limit into exact equality for every sufficiently large grid. This also proves why one common threshold exists, including for a family with nontrivial site bundles.

The free mass is strictly inside its gapped region: (15) verifies a strictly nonzero scalar at every kinetic zero. No assertion is made at a mass-window endpoint or a zero of the native kernel. The theorem imposes no no-zero-mode condition on the light map $D_L$; its row and column nullities may jump, and the projection bundle identity remains valid. Neither extra null pairs nor the sterile block are deleted. All statements concern the fixed torus and each fixed compact family, not a bound uniform in volume, connection size, all admissible links, or all families.

### 7.5 General compatible period lattices, with the original directions fixed

If the original presentation is $T_\Lambda=\mathbb R^4/\Lambda$ with original directions $e_1,\ldots,e_4$, the compatible coordinate grid is

$$
 X_N=(N^{-1}\mathbb Z^4)/\Lambda,
 \qquad N\Lambda\subset\mathbb Z^4.
 \tag{53}
$$

This paragraph applies whenever such grids exist; if an ordered period basis was the original coordinate convention, the standard presentation already applies. The existence of one integer satisfying (53) implies that the entries of a period basis are rational. Let $L$ be the least common multiple of their denominators in lowest terms. Then (53) is equivalent to $L\mid N$, by checking each basis entry. This condition is already required for the original grid to exist.

Write $N=LM$. The positive scaling $y=Lx$ identifies $T_\Lambda$ with $T_{L\Lambda}$ and sends every original edge $x\to x+e_j/N$ to $y\to y+e_j/M$. Since $L\Lambda\subset\mathbb Z^4$, there is a finite covering

$$
 p:T_{L\Lambda}\longrightarrow \mathbb R^4/\mathbb Z^4.
 \tag{54}
$$

Let $\bar E$ be $E$, including its boundary line, in the scaled coordinates. On the standard torus take the Hermitian coefficient bundle $F=p_*\bar E$, whose fibre is the direct sum over the finitely many sheets, with the connection induced by parallel transport of the sheets. It is a continuous vertically smooth family with all the same types of uniform regularity. The site bundle on the standard $M$ grid with coefficient $F$ is canonically the direct sum over all sites of the scaled original grid. Indeed

$$
 \bigoplus_{y\in M^{-1}\mathbb Z^4/\mathbb Z^4}
        \ \bigoplus_{z\in p^{-1}(y)}\bar E_z
 =\bigoplus_{z\in M^{-1}\mathbb Z^4/(L\Lambda)}\bar E_z.
 \tag{55}
$$

Every coordinate transport on the left is exactly the coordinate transport on the right after this relabeling. The ordered product of four shifts and its adjoint are therefore intertwined exactly, not approximately. Consequently the native kernel, $P$, $Q$, and their original site bundles are exactly the same operators and bundles in this presentation.

Collecting continuum sections sheet by sheet gives the corresponding unitary between the continuum spaces for $\bar E$ and $F$; their coordinate Dirac operators intertwine. The positive scaling from $x$ to $y$ multiplies a Dirac operator by a positive constant after unitary identification, which preserves its family index. Thus

$$
 \operatorname{Ind}(D_F^+)=\operatorname{Ind}(D_{\bar E}^+)
                         =\operatorname{Ind}(D_E^+).
 \tag{56}
$$

These are integral equalities obtained by intertwiners; there is no division by the covering degree, which would lose torsion information. Apply the already proved theorem to $F$ on every sufficiently large integer $M$. The proof above did not need $5\mid M$, so it proves the result on every sufficiently large original compatible $N$ satisfying $5\mid N$, even if $M=N/L$ is not divisible by five. This imposes no additional cofinal condition. On this general grid, (41) reads $[V_N]=|X_N|[E|_{B\times\{x_0\}}]$.

For an actual $G_6$ coefficient, push forward each already formed associated bundle $D^*$, $\Lambda^2D$, and $\mathbf1$ separately for this argument. No claim that taking an exterior square commutes with $p_*$ is used. Fixed scalar boundary holonomy on $T_\Lambda$ is included in $\bar E$ and hence in its induced transport; it need not become a scalar holonomy on the smaller torus. The theorem for general coefficient bundles permits exactly this induced bundle. This completes the general-period and original-direction interpretation of the theorem.
:::

## 8. Source spaces, attribution, and physical meaning {#sec-ou-apph-native-family-meaning}

The class in (1) is the virtual source imbalance of H.4.2, with columns in $P_N$ and rows in $Q_N^*$. Its determinant is the relative Weyl line $\det Q_N\otimes(\det P_N)^*$ of [H.4.5](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes). Thus the integral identity supplies the topological three-copy response at that interface, including torsion and nontrivial site bundles.

Chapter 7 already supplies the native free mass window, scalar constant-Abelian smooth-flux law, finite-range all-order jet constructions, shell-lift measure work, and ordinary compact-family/refinement comparison. No jet modification or shell-lifted nineteen-layer operator is used in (6). Aoki et al. [A] establish ordinary Wilson/continuum comparison and discuss family data and limitations. Adams [AdF] constructs overlap families and integrated Chern charges on parameter spheres; [AdC] concerns the scalar classical continuum limit. Yamashita [Y, Theorem 3.1] has target $K^0(\mathrm{pt})$. These results alone do not identify the torsion-sensitive native class over $B$. Kubota [K] supplies the ordinary integral families theorem and the universal-symbol/almost-representation framework. Here the additional comparison is (25)–(40) for the unchanged native symbol and ordered word, retaining the original site bundles. Generic families index theory and Bott periodicity retain their established attribution.

This topological response does not supply exact source-functional factorization, three separately local taste fields, equality of phases or all insertions, an interacting positive measure, volume-uniform measure-current locality, a global unit section over the full admissible link space, a selected action or Higgs domain, mirror decoupling, or physical uniqueness of three generations. The ordinary Wilson determinant section and the Higgs/Kato construction have not thereby been transferred to the full native gauge domain. The native five-step kernel, the shell-lifted nineteen-layer construction, and three independent physical copies remain distinct objects.

The Riemann hypothesis is unused, and no general linear-error or projection-equivalence axiom is invoked. The full obligations remain Q1: a common action, gauge and heavy thresholds, absolute units, and the Higgs hierarchy; Q2: exactly three interacting chiral generations with a positive, local, gauge-invariant, doubler-free four-dimensional continuum measure and mirror decoupling; Q3: the same vacuum for flavor, neutrinos, proton stability, and $c_6$; Q4: Lorentzian helicity two, Newton's constant, and dark energy. The balance remains **4/4 MODEL, 0/4 first principles**; the unification problem remains open.

## References

**[K]** Yosuke Kubota, *The index theorem of lattice Wilson–Dirac operators via higher index theory*, [arXiv:2009.03570v1](https://arxiv.org/html/2009.03570v1). Definition 1.3 and Remark 1.5 fix the operator, mass scaling and positive-projection subtractand; Sections 2.2–2.3 fix site fibers and transport; Sections 3.2–3.3 give the universal-symbol and quotient framework; Theorem 5.1(1) supplies (43), with the convention qualification in Section 6 above.

**[A]** Shoto Aoki, Hidenori Fukaya, Mikio Furuta, Shinichiroh Matsuo, Tetsuya Onogi and Satoshi Yamaguchi, *The index of lattice Dirac operators and K-theory*, [arXiv:2407.17708v2](https://arxiv.org/html/2407.17708v2), ordinary Wilson comparison and Appendix A family data.

**[AdF]** David H. Adams, *Families index theory for Overlap lattice Dirac operator. I*, [arXiv:hep-lat/0109019v4](https://arxiv.org/html/hep-lat/0109019v4), overlap families and integrated Chern charges.

**[AdC]** David H. Adams, *On the continuum limit of fermionic topological charge in lattice gauge theory*, [arXiv:hep-lat/0009026v1](https://arxiv.org/html/hep-lat/0009026v1), scalar ordinary Wilson continuum comparison.

**[Y]** Mayuko Yamashita, *A lattice version of the Atiyah–Singer index theorem*, [arXiv:2007.06239v3](https://arxiv.org/html/2007.06239v3), Theorem 3.1, general symbols with scalar $K^0(\mathrm{pt})$ target.

**[AS]** M. F. Atiyah and I. M. Singer, *The Index of Elliptic Operators: IV*, Annals of Mathematics 93 (1971), 119–138, [doi:10.2307/1970756](https://doi.org/10.2307/1970756), continuum families index, naturality and homotopy invariance. Its flat-torus scalar formula is (49); the native comparison uses integral $K$-theory rather than that formula alone.
