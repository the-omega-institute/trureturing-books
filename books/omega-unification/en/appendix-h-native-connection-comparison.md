# Quantitative comparison of native connections and fixed characters {#sec-ou-apph-native-connection-comparison}

An equivariant line isomorphism does not automatically have a local connection difference. We first choose a finite-range gapped auxiliary path on the compact free-symbol parameter space, then evaluate it on the original four shifts. This gives an isometry from the ordinary relative determinant cube to the native line, with quantitative control of the actual connection difference. The same estimates control transport between any two fixed common characters. Both comparisons are dependencies of the [absolute native current](appendix-h-native-absolute-current.md).

## 1. Original data, connections, and quantitative statements

Keep all data of Section 1 of the [uniform admissible domain](appendix-h-native-uniform-admissible-line.md): an arbitrary full-rank subgroup $\Lambda\subset\mathbb Z^4$, $\Gamma=\mathbb Z^4/\Lambda$, $G=S(U(3)\times U(2))$, $K=G^\Gamma$, and any fixed common character $\eta:\Lambda\to U(1)$. Put

$$
 D=\mathbb C^3\oplus\mathbb C^2,\qquad
 E=D^*\oplus\Lambda^2D\oplus\mathbf1=R_{16},\qquad
 V=\ell^2_\eta(\Gamma,E).
$$

The site action is $(\rho(k)f)(x)=E(k_x)f(x)$. Links transport from $x+e_i$ to $x$, and

$$
 (T_if)(x)=E(U_i(x))f(x+e_i),\qquad T_5=(T_1T_2T_3T_4)^*.
 \tag{1}
$$

Retain the original $\gamma_i,\chi,A,v_j$ and mass $139/40$, and define

$$
 H_N=\frac{61}{40}\chi\otimes I+
 \sum_{j=1}^5\left(\frac{\chi(v_j-I)}2\otimes T_j+
                 \left(\frac{\chi(v_j-I)}2\otimes T_j\right)^*\right),
 \tag{2}
$$

$$
 H_o=\chi\left(3I-\sum_{j=1}^4\frac{T_j+T_j^*}{2}
                   +\sum_{j=1}^4\gamma_j\frac{T_j-T_j^*}{2}\right).
 \tag{3}
$$

The ordinary operator is a reference, not a replacement for the native endpoint. Set $P_r=\mathbf1_{(0,\infty)}(H_r)$ for $r=N,o$, $Q=(1+\chi)/2\otimes I_V$, and use the actual relative-dual lines

$$
 L_r=\det Q\otimes(\det P_r)^*,\qquad \nabla_r.
 \tag{4}
$$

The connections are induced by the projection connections. Determinants are top complex exterior powers, with $\det0=\mathbb C$ and fixed wedge orders. For the original coordinate plaquettes use the strict open domain

$$
 S_D=\sum_{i<j}\max_x\|I-D(U_{ij}(x))\|,\qquad X_\sigma=\{S_D<\sigma\}.
 \tag{5}
$$

A single-link direction $\alpha=(e,X_\alpha)$ means $U_e\mapsto e^{sX_\alpha}U_e$, with $\|dD(X_\alpha)\|\le1$. Its vector field is $D_\alpha$ and its support $S_\alpha$ is the endpoint set. Derivatives retain their fixed generators and order. Let $\tau(S_1,\ldots,S_n)$ be the least number of edges in a connected subgraph containing all endpoints in the original coordinate quotient graph. Self-loops and identified endpoints add no distance; different positive coordinate edges remain independent variables even if their endpoints agree.

::: {.theorem #thm-ou-apph-native-connection-comparison title="A local connection comparison between the native line and the ordinary cube" status="written-proof" proof="pf-ou-apph-native-connection-comparison" repository="https://github.com/the-omega-institute/trureturing-books" source="Native connection comparison, Theorem 1, Sections 1–7" request="https://github.com/the-omega-institute/trureturing-requests/issues/4618"}
There is one $\sigma>0$, independent of $\Gamma,\Lambda,\eta,U$ and component, such that on the entire $X_\sigma$ there are a smooth full-site-equivariant unitary isomorphism and a real links-only one-form

$$
 \Phi:L_o^{\otimes3}\longrightarrow L_N,\qquad
 \Phi^*\nabla_N=\nabla_o^{(3)}+ia.
 \tag{6}
$$

The endpoints have uniform gaps. There are finite constants $C_1,C_n,C_{\rm far}$, a rate $\mu>0$, and a fixed integer $R\ge1$, independent of all those variables, such that

$$
 |a(D_\alpha)|\le C_1,\qquad
 |D_{\alpha_n}\cdots D_{\alpha_2}a(D_{\alpha_1})|
 \le C_ne^{-\mu\tau(S_{\alpha_1},\ldots,S_{\alpha_n})}\quad(n\ge2).
 \tag{7}
$$

These are full mixed, contact, repeated-link, and wrapping derivatives. For $U,U'\in X_\sigma$, let $S$ be the endpoints of all differing links and $D_0=d(S_\alpha,S)$. Then

$$
 |a_{U'}(D_\alpha)-a_U(D_\alpha)|
 \le C_{\rm far}e^{-2\mu(D_0-2R)_+}.
 \tag{8}
$$

The difference is zero for empty $S$. No admissible connecting path is required. The isomorphism obeys the Ward, curvature, and every gauge-identified return identities in Section 7. It applies to every component, stabilizer, associated site bundle, and Borel bundle, retaining integral torsion information.
:::

## 2. The integral free-symbol input

::: {.proof #pf-ou-apph-native-connection-comparison}

[Section 3 of the uniform-domain proof](appendix-h-native-uniform-admissible-line.md) contains the complete free calculation with the same spin convention and word order. Its equations (13)–(20) give a positive $\delta$, rank-two positive projections $p_N,p_o$, and

$$
 |h_N|\ge\delta,\qquad |h_o|\ge1,\qquad
 [p_N]+4[1]=3[p_o]\quad\text{in }K_0(C(\mathbb T^4)).
 \tag{9}
$$

The three and one south-pole preimages give degrees $-3,-1$; four-dimensional cell extension and the degree action on the Bott group give the integral identity. We use that identity, not rational Chern-character cancellation, and assume no locality of an existing smooth ordinary section.

## 3. One fixed finite Laurent-polynomial path

By the group-completion definition of $K_0$ for stable homotopy classes of finite matrix projections, (9) supplies a common projection $r$, finite zero padding, and a stable projection homotopy. Adjoin $1-r$ at both endpoints. The self-adjoint unitary

$$
 W(r)=\begin{pmatrix}r&1-r\\1-r&-r\end{pmatrix}
$$

conjugates $r\oplus(1-r)$ to $I\oplus0$ and is joined to the identity by $\exp(i\pi s(1-W(r))/2)$. Conjugating at both ends and concatenating gives fixed finite integers $r_0,N$, with $N\ge r_0+12$, and a projection path whose endpoints are

$$
 e_0=p_o^{\oplus3}\oplus I_{r_0}\oplus0_{N-12-r_0},\qquad
 e_1=p_N\oplus I_{r_0+4}\oplus0_{N-8-r_0}.
 \tag{10}
$$

This choice is made on the compact free torus before any lattice is selected. Set

$$
 F_0=h_o^{\oplus3}\oplus I_{r_0}\oplus(-I)_{N-12-r_0},\qquad
 F_1=h_N\oplus I_{r_0+4}\oplus(-I)_{N-8-r_0}.
 \tag{11}
$$

Flatten $F_0$ along $(1-s)F_0+s\operatorname{sign}F_0$, follow $2e_t-I$, and unflatten to $F_1$. Flattening preserves every eigenvalue sign and a gap of at least $\min(\delta,1)$. The resulting continuous self-adjoint path $F$ is uniformly gapped on $[0,1]\times\mathbb T^4$.

Convolve in the four angles with product Fejér kernels, then approximate each of the finitely many Fourier time coefficients by Bernstein polynomials. Both approximations are uniform and preserve self-adjointness. Indeed, with normalized circle measure, $m^{-1}|\sum_{j=0}^{m-1}e^{ijs}|^2$ has integral one and is at most $1/(m\sin^2(a/2))$ outside $|s|<a$. Splitting the error into the small coordinate cube, controlled by uniform continuity, and its complement proves convergence uniformly in the compact parameters. The Bernstein weights sum to one, their mean of $j/m$ is $t$, and their variance is at most $1/(4m)$. Their total weight at distance at least $a$ from $t$ is therefore at most $1/(4ma^2)$; the same split proves uniform time convergence. Real weights preserve adjoint Fourier pairing.

For an approximation $\widetilde F$ within $\varepsilon$, set

$$
 G(t)=\widetilde F(t)+(1-t)(F_0-\widetilde F(0))
                         +t(F_1-\widetilde F(1)).
$$

Its error is at most $2\varepsilon$, its endpoints are exact, and

$$
 G(t,z)=\sum_{n\in\mathcal F}G_n(t)z^n,\qquad G_{-n}=G_n^*.
 \tag{12}
$$

Choose $2\varepsilon$ less than half the gap of $F$. The inequality $\|Gv\|\ge\|Fv\|-\|(G-F)v\|$ gives a fixed free gap $b>0$. Permanently fix this finite approximation; no approximation limit remains in the lattice construction.

Specify a star-preserving evaluation. If the first nonzero component of $n$ is positive, set $w_n(u)=u_1^{n_1}\cdots u_4^{n_4}$, and set $w_{-n}=w_n^*$, $w_0=I$. Define

$$
 \widehat G_t(u)=\sum_{n\in\mathcal F}G_n(t)\otimes w_n(u).
 \tag{13}
$$

In particular $w_{(1,1,1,1)}=u_1u_2u_3u_4$, so its negative exponent gives exactly the prescribed fifth word. The evaluated endpoints are exactly (11), not approximations to them.

There is a universal $\varepsilon_0>0$, valid in every unital C*-algebra, such that

$$
 \max_{i<j}\|[u_i,u_j]\|<\varepsilon_0
 \ \Longrightarrow\ |\widehat G_t(u)|\ge b/2\quad(0\le t\le1).
 \tag{14}
$$

Otherwise choose counterexamples with commutators tending to zero and times $t_m$, and pass to $t_m\to t_*$. In $\prod B_m/\bigoplus B_m$ the four image unitaries commute and define a unital star homomorphism from $C(\mathbb T^4)$. The finite formula and coefficient convergence identify the operator sequence's image with the image of $G(t_*)$. Choose a continuous function equal to one on $[-b/2,b/2]$ and zero outside $(-b,b)$. Functional calculus in the quotient makes its coordinate norms tend to zero, while each counterexample gives norm at least one. This contradiction proves (14). Boundedness comes from the finite coefficient bound in (12); no identification of the $K_0$ of a product is used.

For the original shifts,

$$
 \|[T_i,T_j]\|=\max_x\|I-E(U_{ij}(x))\|
 \le2\max_x\|I-D(U_{ij}(x))\|.
 \tag{15}
$$

Duality preserves defect norms, the exterior square restricts the tensor square with at most twice the defect, and the sterile block has zero defect. The two lifted plaquette paths have identical scalar boundary factors. Thus (15) holds for short cycles, skew cycles, and arbitrary complex characters, as proved in Section 5 of the uniform-domain source.

Choose $0<\sigma\le\min(\sigma_U,\varepsilon_0/4)$ once. Put $\mathcal H_t=\widehat G_t(T)$, $\Pi_t=\mathbf1_{(0,\infty)}(\mathcal H_t)$, and $g=b/2$. Equation (14) gives gap $g$ on the entire $[0,1]\times X_\sigma$. Let a fixed $R\ge1$ bound all word lengths. This is a finite-range, smooth, covariant auxiliary operator path in the original graph, with

$$
 \Pi_0=P_o^{\oplus3}\oplus I_{V^{r_0}}\oplus0,\qquad
 \Pi_1=P_N\oplus I_{V^{r_0+4}}\oplus0.
 \tag{16}
$$

The auxiliary blocks construct a map between the original lines and add no physical fields. The path is not an interpolation between two link fields.

## 4. The isometry and actual connection difference

Use the common reference $\mathcal M_t=\det(V^{\oplus(r_0+6)})\otimes(\det\Pi_t)^*$. A fixed positive-chirality spin basis identifies $Q\simeq V^{\oplus2}$, so (16) gives natural connection-preserving identifications

$$
 \mathcal M_0\simeq(\det V)^6\otimes(\det P_o)^{-3}=L_o^3,
 \qquad \mathcal M_1\simeq(\det V)^2\otimes(\det P_N)^{-1}=L_N.
 \tag{17}
$$

The actual site bundle $V$ is retained. Determinant factors cancel by evaluation of a line and its dual, without a site-vector frame. Solve

$$
 \dot K_t=[\dot\Pi_t,\Pi_t]K_t,\qquad K_0=I.
 \tag{18}
$$

The identities $\Pi\dot\Pi\Pi=0$ and $[[\dot\Pi,\Pi],\Pi]=\dot\Pi$ show that the generator is skew-Hermitian and $K_t$ is unitary and parallel on the positive range. The common gap gives a common resolvent contour. Picard iteration on the finite interval has a factorial majorant, and every fixed parameter derivative converges uniformly on compact neighborhoods. Thus the solution is smooth. Conjugation and uniqueness prove full site covariance without freeness. Transport the dual determinant, fix the reference, and use (17) to obtain $\Phi$.

For a local orthonormal frame $Z$ of $\Pi$, the connection on $\det\Pi$ is $\operatorname{Tr}(Z^*dZ)$. Differentiate, insert $1=\Pi+(1-\Pi)$, and use $dZ^*Z=-Z^*dZ$ and $(1-\Pi)dZ=d\Pi Z$. The internal-$\Pi$ part is a traced commutator; the remaining part gives

$$
 F_{\det\Pi}(A,B)=\operatorname{Tr}\Pi[(A\Pi),(B\Pi)].
 \tag{19}
$$

The transported frame of (18) has zero time component. The dual determinant reverses the curvature sign, so integrating the mixed curvature gives

$$
 \Phi^*\nabla_N=\nabla_o^{(3)}+ia,\qquad
 ia(A)=-\int_0^1\operatorname{Tr}\Pi_t[\dot\Pi_t,A\Pi_t]dt.
 \tag{20}
$$

The trace is purely imaginary, hence $a$ is real. The sign follows from the relative dual and the ordinary-to-native path orientation. Constant blocks add no endpoint connection term. The formula depends on links alone and is invariant under pullback by a fixed site gauge transformation.

## 5. Uniform estimates at every fixed ordered response order

Set $M=\sum_n\sup_t\|G_n(t)\|$ and $M_t=\sum_n\sup_t\|\dot G_n(t)\|$. A unit defining generator has norm at most two on $E$. An ordered derivative of a word of length at most $R$ has at most $R^j$ terms, each of norm at most $2^j$, even when a word visits one physical link repeatedly. Therefore

$$
 \|D^j\mathcal H_t\|\le B_j=(2R)^jM,\qquad
 \|D^j\dot{\mathcal H}_t\|\le B_j^t=(2R)^jM_t.
 \tag{21}
$$

A factor differentiated at $\alpha$ is supported on both matrix sides in $N_R(S_\alpha)$. A nonzero factor with several labels comes from a word visiting all their links; all endpoints lie in this neighborhood of any chosen anchor link. A radius-$R$ ball is the image of an integer-coordinate ball and has at most $(2R+1)^4$ sites. Including all $16N$ internal components, a single-link neighborhood projection has rank at most

$$
 r_*=32N(2R+1)^4.
$$

For a real 1-Lipschitz function $f$ on the quotient graph set $W_f=e^{\mu f}$, where

$$
 \mu=R^{-1}\log(1+g/(4M))>0.
$$

Each word has endpoint distance at most $R$, so

$$
 \|W_f\mathcal H_tW_f^{-1}-\mathcal H_t\|\le g/4,
 \quad\|W_fD^j\mathcal H_tW_f^{-1}\|\le e^{\mu R}B_j,
 \quad\|W_fD^j\dot{\mathcal H}_tW_f^{-1}\|\le e^{\mu R}B_j^t.
 \tag{22}
$$

Take the counterclockwise rectangle $\mathcal C$ with real range $[g/2,M+g/2]$ and imaginary range $[-g/2,g/2]$. It encloses the positive spectrum, remains at distance at least $g/2$ from all spectrum, and has normalized length $h=|\mathcal C|/(2\pi)=(M+g)/\pi$. For $R_z=(z-\mathcal H_t)^{-1}$ the unweighted bound is $2/g$. The Neumann perturbation in (22) is at most $1/2$, giving

$$
 \|W_fR_zW_f^{-1}\|\le R_*=4/g,\qquad
 \Pi_t=(2\pi i)^{-1}\oint_{\mathcal C}R_zdz,
 \qquad D_\alpha R_z=R_z(D_\alpha\mathcal H_t)R_z.
 \tag{23}
$$

The contour formula follows on eigenvectors and works in a neighborhood of every admissible field, so any fixed derivative passes under the integral. Product rules retain each derivative label exactly once and preserve order within every term. Neither derivatives nor insertions are commuted at contacts.

If $\|W_fBW_f^{-1}\|\le b_B$ for every such $f$, choose $f=d(\cdot,C)$ to get

$$
 \|1_AB1_C\|\le b_Be^{-\mu d(A,C)}.
 \tag{24}
$$

In a cyclic trace with localized insertions $A_j$ on $N_j$ separated by products $B_j$, insert support projections and restrict the trace to its first neighborhood. This gives

$$
 |\operatorname{Tr}(A_1B_1\cdots A_pB_p)|
 \le r_*\prod_j\|A_j\|\prod_j b_{B_j}
 e^{-\mu\sum_jd(N_j,N_{j+1})},\quad N_{p+1}=N_1.
$$

An empty intervening product either has overlapping supports or makes the term zero. Each insertion has a nonempty label group, so $p\le n$. Choose shortest paths between consecutive neighborhoods and connect their entering and leaving points and labeled endpoints to one anchor endpoint inside each neighborhood. Each internal segment has length at most $R+1$; there are at most two points per label and two more per neighborhood. Hence

$$
 \tau\le\sum_jd(N_j,N_{j+1})+4n(R+1).
 \tag{25}
$$

Each of the two commutator terms in (20) initially has three contours, five resolvents, one time insertion, and one localized field insertion. After $n-1$ further ordered derivatives it has at most $n+4$ resolvents and $n+1$ Hamiltonian insertions, with at least one localized insertion. Absorb an unlabeled time insertion into an intervening product. At derivative step $j$ at most $2j+5$ factors can be differentiated, so sufficient constants are

$$
 N_n=2\prod_{j=1}^{n-1}(2j+5),\qquad
 Z_n=\max\{1,R_*,e^{\mu R}B_j,e^{\mu R}B_j^t:0\le j\le n\},
$$

$$
 C_n=N_nr_*\max(1,h)^3Z_n^{2n+5}e^{4\mu n(R+1)}.
 \tag{26}
$$

The empty product covers $n=1$. The three contours, unit time interval, and (24)–(26) prove (7). The rank bound is on the support of finite-range Hamiltonian derivatives, not on derivatives of the projection.

## 6. Finite distant changes without a connecting path

The differences $\mathcal H_t'-\mathcal H_t$ and $\dot{\mathcal H}_t'-\dot{\mathcal H}_t$ are supported on both matrix sides in $N_R(S)$ and have norms at most $2M,2M_t$, independently of the number of differing links. If $D_0>2R$, then $D_\alpha\mathcal H_t'=D_\alpha\mathcal H_t$. Telescope each product in (20), using the exact identity

$$
 R_z'-R_z=R_z'(\mathcal H_t'-\mathcal H_t)R_z.
 \tag{27}
$$

Every term retains the first localized insertion and acquires a difference insertion on $N_R(S)$. Each of the two arcs of the cyclic trace gives $e^{-\mu d(N_R(S_\alpha),N_R(S))}$. Only the first neighborhood's rank enters, with no bound on the size of $S$. The five resolvents and time insertion in each original trace produce at most twelve terms, with at most nine factors after (27). Set

$$
 Z_f=\max\{1,R_*,e^{\mu R}M_t,B_1,2M,2M_t\},\qquad
 C_{\rm far}=2C_1+12r_*\max(1,h)^3Z_f^9.
$$

This proves (8). For $D_0\le2R$ use $2C_1$; for empty $S$ the formulas coincide. Only individual gaps of the two fields are used, even if they belong to different admissible components.

## 7. Ward identities, curvature, and every gauge-identified return

For a site Lie element $\xi$, $\xi^\#U_{xy}=\xi_xU_{xy}-U_{xy}\xi_y$. Differentiating orthonormal columns along the orbit gives relative connection coefficient $\operatorname{Tr}((Q-P)\rho_*(\xi))$. Equivariance of (6) yields

$$
 ia(\xi^\#)=\operatorname{Tr}((Q-P_N)\rho_*(\xi))
                 -3\operatorname{Tr}((Q-P_o)\rho_*(\xi)).
 \tag{28}
$$

The left side is the sum over positive links of $ia_{xy}(\xi_x-\operatorname{Ad}_{U_{xy}}\xi_y)$. Site-supported $\xi$ give each individual Ward identity, including infinitesimal stabilizers. Invariance of the form is not horizontality: its vertical value is (28). Taking curvature gives

$$
 i\,da(A,B)=-\operatorname{Tr}P_N[(AP_N),(BP_N)]
              +3\operatorname{Tr}P_o[(AP_o),(BP_o)],
 \tag{29}
$$

where $da(A,B)=A(a(B))-B(a(A))-a([A,B])$, including noncommuting contact directions.

Let $c:U\to kU$ be any piecewise-smooth path and $V_{r,c}$ the Kato transport of the original $P_r$. Set

$$
 D_r(c,k)=\det(1-P_r(U)+P_r(U)\rho(k)^{-1}V_{r,c}),\qquad
 N_Q(k)=\det(\rho(k)^{-1}|_{\operatorname{Ran}Q}),\qquad
 h_r=N_Q/D_r.
$$

The denominator is the determinant on the initial positive space and the identity on its complement. Dualization gives its reciprocal, and the reference gives $N_Q$. The scalar parallel equation for (6) is $\dot f=-ia(\dot c)f$; endpoint equivariance therefore gives

$$
 h_N(c,k)=h_o(c,k)^3e^{-i\int_c a}.
 \tag{30}
$$

At every site $\det D^*=1$, $\det\Lambda^2D=(\det D)^4=1$, and the sterile factor is neutral. Thus $N_Q=1$ and

$$
 e^{-i\int_c a}=D_o(c,k)^3/D_N(c,k).
 \tag{31}
$$

Smooth-segment transports compose. No contraction of $c$ was used, so noncontractible loops and constant paths closed by arbitrary stabilizers are included. Every finite-word, resolvent, transport, and determinant map is equivariant before descent. They therefore give actual line isomorphisms on associated site bundles and $EK\times_KX_\sigma$, including torsion. A principal-bundle connection permits horizontal evaluation in families; (28) ensures compatibility under changes of local site frame.

This proves the first theorem. The strict admissible domain excludes the gap-closing boundary. Finite constants apply when contacts or endpoint identifications make tree length zero. The only limits choose a finite approximation on the compact free space and a uniform threshold by contradiction; they are not thermodynamic or continuum limits.
:::

## 8. Local transport between fixed common characters

Now add a subscript $\eta$ only to the ordinary operator (3), and denote its line, connection, and return by $L_{o,\eta},\nabla_{o,\eta},h_{o,\eta}$.

::: {.theorem #thm-ou-apph-fixed-character-connection title="Local connection transport for arbitrary fixed common characters" status="written-proof" proof="pf-ou-apph-fixed-character-connection" repository="https://github.com/the-omega-institute/trureturing-books" source="Fixed-character connection comparison, Theorem 2, Section 8" request="https://github.com/the-omega-institute/trureturing-requests/issues/4619"}
One $\sigma>0$ works for all original quotient graphs and every pair $\eta_0,\eta_1$. There is a smooth full-site-equivariant unitary isomorphism

$$
 \Psi_{10}:L_{o,\eta_0}\longrightarrow L_{o,\eta_1},\qquad
 \Psi_{10}^*\nabla_{o,\eta_1}=\nabla_{o,\eta_0}+ia_{10}.
 \tag{32}
$$

The real links-only form $a_{10}$ satisfies (7) with constants independent of both characters, and its finite-change estimate is

$$
 |a_{10,U'}(D_\alpha)-a_{10,U}(D_\alpha)|
 \le C_{\rm far}e^{-2\mu d(S_\alpha,S)}.
 \tag{33}
$$

The difference is zero for empty $S$. Under the fixed-space identifications of the proof, its exact identities are

$$
 \begin{aligned}
 ia_{10}(\xi^\#)&=\operatorname{Tr}((Q-P_1)\rho_*(\xi))
                    -\operatorname{Tr}((Q-P_0)\rho_*(\xi)),\\
 i\,da_{10}(A,B)&=-\operatorname{Tr}P_1[(AP_1),(BP_1)]
                   +\operatorname{Tr}P_0[(AP_0),(BP_0)],\\
 e^{-i\int_c a_{10}}&=h_{o,\eta_1}(c,k)/h_{o,\eta_0}(c,k).
 \end{aligned}
 \tag{34}
$$

The last equality holds for every gauge-identified path. All stabilizers, site bundles, Borel bundles, and integral torsion information are retained.
:::

::: {.proof #pf-ou-apph-fixed-character-connection}
Choose an integral basis $\lambda_j$ of $\Lambda$, choose arguments $b_j$ of the ratio character on this basis, and solve the invertible real system $\theta\cdot\lambda_j=b_j$. Reduce each component modulo $2\pi$ to $[-\pi,\pi]$. Integrality of the basis preserves the required exponentials, so

$$
 e^{i\theta\cdot\lambda}=\eta_1(\lambda)/\eta_0(\lambda),\qquad |\theta_i|\le\pi.
 \tag{35}
$$

Set $\eta_t(\lambda)=\eta_0(\lambda)e^{it\theta\cdot\lambda}$. Multiplication by $e^{it\theta\cdot x}$ gives a link-independent unitary $F_t:V_{\eta_0}\to V_{\eta_t}$ commuting with site and spin actions. On the fixed initial space,

$$
 F_t^{-1}T_i^{\eta_t}F_t=e^{it\theta_i}T_i^{\eta_0}=:u_i(t).
 \tag{36}
$$

Insert these shifts into (3) to obtain $\mathcal H_t$. Scalar phases do not change commutator norms. For the ordinary free symbol put $r_i=1-\cos\varphi_i$; then $h_o^2=(1+2\sum_{i<j}r_ir_j)I\ge I$. The product/norm-null-sum quotient and continuous-cutoff argument of (14) gives a universal near-commutation threshold $\varepsilon_g>0$ for gap $g=1/2$. Choose $\sigma\le\varepsilon_g/4$ and intersect once with the first theorem's threshold. This choice is independent of derivative order and characters.

The path is nearest-neighbor, with coefficient bounds $M=11,M_t=8\pi$, since $|\theta_i|\le\pi$. Equation (21) with $R=1$ gives $B_j=2^jM,B_j^t=2^jM_t$. Here a Hamiltonian insertion with several field labels vanishes unless all labels belong to the same independent link, and both matrix sides lie directly in its endpoint support. Edges with coincident endpoints are still independent. Repeated derivatives of an inverse link retain ordered products of fixed represented generators.

Thus Section 5 applies with $\mu=\log(1+g/(4M))$ and one-link support rank $r=128$. Connecting the cyclic supports requires just one extra edge per group, giving $\tau\le\sum_jd(S_j,S_{j+1})+n$. Replace the last factor in (26) by $e^{\mu n}$. In Section 6 the differences are supported directly on $S$ on both sides. At positive distance the localized derivative is unchanged and the two propagation arcs give (33); at zero distance use $2C_1$. No interpolating link field occurs.

Solve (18) for $\Pi_t=\mathbf1_{(0,\infty)}(\mathcal H_t)$, transport the dual determinant, and apply $F_1$ to both endpoint determinant factors to obtain $\Psi_{10}$. Since $F_1$ is link-independent, it adds no field connection term. Section 4 gives exactly

$$
 ia_{10}(A)=-\int_0^1\operatorname{Tr}\Pi_t[\dot\Pi_t,A\Pi_t]dt.
 \tag{37}
$$

The frame, curvature, and endpoint-equivariance arguments of (28)–(30) give (34), without contracting a loop and including elements in disconnected stabilizers. Associated-bundle naturality again holds before descent. No smooth choice of $\theta$ over the whole character torus is needed: existence for each fixed pair with uniform bounds suffices.
:::

## 9. Transferring currents and global phases

If $s_o^{(3)}$ is a unit of the ordinary cube satisfying every quantitative and return requirement, then $s_N=\Phi s_o^{(3)}$ and $j_N=j_o^{(3)}+a$. Conversely use $\Phi^{-1}$ and subtract $a$. Triangle inequalities transfer (7)–(8), while (28)–(31) transfer every exact identity. Fixed-character transport similarly gives $j_{o,\eta}=j_{o,1}+a_{\eta,1}$. An ordinary one-copy absolute unit suffices for the cube, but an arbitrary cube unit need not admit an ordinary cube root.

Indeed, for an existing ordinary global unit $s_0$, write $s_o^{(3)}=f s_0^{\otimes3}$. A compatible root requires $g^3=f$. On each component this is equivalent to divisibility by three of the winding of $f$ on every closed curve. Necessity follows by cubing; sufficiency follows by pathwise phase lifting and division by three. Local logarithms give smoothness. Since $K$ is connected, $g(kU)/g(U)$ is a continuous cube root of one equal to one at the identity, so the root is equivariant. Dividing a current by three without checking these periods can leave a cube-root-of-unity return discrepancy. The [next page](appendix-h-native-absolute-current.md) constructs an absolute one-copy section directly and takes no such root.

All estimates retain the actual endpoint projections and light maps $2QP$. No light determinant is divided out, so zero modes and extra null pairs remain allowed. There is no Higgs choice, gauge slice, or selected fine-grid family. Existence of the finite auxiliary path and threshold asserts no effective numerical constants. RH is unused in both comparisons.
