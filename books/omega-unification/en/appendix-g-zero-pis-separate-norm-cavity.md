# Finite Matrix Certificates for the Separate Zero π S Norm

## Convergent finite-matrix bounds for the separate norm {#ou-hopf-localized-separate-cavity}

Use the separate graph of the matched zero $\pi S$ routes, on the $54$ bases with all $672$ directed labels, keeping the signed cumulative products on the two arms. Denote its adjacency norm by $\eta$. We give convergent upper and lower certificates using finite restrictions of the A coordinate and the full covering tree of the B incidence graph. The certificates use the [two-height arithmetic](appendix-g-zero-pis-signed-pointer.md#ou-hopf-finite-joint-height-windows) and the [positive-strip estimates](appendix-g-zero-pis-turn-height-samples.md#ou-hopf-exact-tree-level-gap).

For a lower bound on $\eta$, compress the two independent trees to weighted nonbacktracking suffixes of depths five and six. At each endpoint and for each outgoing direction the squared predecessor weights sum to at most one, so normalizing them gives isometric extensions of the suffix spaces. The induced positive compression has one tensor-product block per native label. Applying the two factors separately, rounding downward in the integer action on a nonnegative vector and summing the integer Rayleigh numerator gives $5167435034102337277187/424760028795037808768>12.1655397961$ on $15005568$ suffix-pair states. This lower bound is for the full separate carrier.

### Localization of the A coordinate

Write $U$ for the normalized cumulative A product from the initial vertex $x_*$ to the current vertex $x$. Use the points $p_T=U^{-1}o_T$ and $p_C=P^{-1}o_C$, where $P=L_x^{-1}UL_{x_*}$ is the complex matrix in the earlier vertex gauges. A native A step is $U\mapsto uU$. Since each factor has determinant one and its quaternion coordinates have denominator dividing two, the dyadic displacement of a step is at most two. Its complex gauged displacement is below $7/2$. Neither point depends on the B coordinate.

For integer $M\ge8$ fix an end of each geometric space. On the dyadic tree, use the unit counting-measure kernel on the ray toward that end with weights $\sqrt{2/(M+1)}\sin(\pi(i-2)/(M+1))$ at offsets $i=3,\ldots,M+2$. Rays from points at distance at most two have a common tail, and their noncommon initial segments have weight zero. The kernels are translates on the common tail by at most two offsets. The sine recurrence and the triangle inequality bound their squared difference by $(2\pi/(M+1))^2$.

In hyperbolic three-space put the fixed end at infinity in upper half space. At point $(v,y)$ use
$$
\xi_{v,y}(u,t)=\pi^{-1/2} f_M(\log(t/y))\,\mathbf 1_{|u-v|\le t},
\qquad
f_M(s)=\sqrt{2/M}\sin(\pi(s-M)/M)
$$
for $M\le s\le2M$, with $f_M=0$ outside. This kernel has norm one for hyperbolic volume $t^{-3}\,du\,dt$ and is supported at distance at most $2M+1$ from $(v,y)$. Points at distance at most four have log-height difference at most four and horizontal separation at most $e^4 y'$ in the coordinates of the second point. Translating $f_M$ in log-height costs at most $4\pi/M$ in norm. At height $t$ the symmetric difference of the two horizontal disks has area at most $4\pi t\,|v-v'|$, so changing their centers costs at most $2e^{(4-M)/2}$ in norm. Consequently the squared edge defect of the tensor of the two unit kernels is bounded by the rational number
$$
\varepsilon_M=\left(\frac{44}{7(M+1)}\right)^2+
 \left(\frac{88}{7M}+2^{1-\lfloor(M-4)/2\rfloor}\right)^2 .
$$

For a nonnegative finite test $f$, multiply its values by the kernels at each common parameter point. Integrating the squared norms gives $\|f\|^2$. Integrating their adjacency forms differs from the original form by at most $14\varepsilon_M\|f\|^2$, by expanding the squared kernel differences and using maximum labelled degree $28$.

Each localized test uses A points of dyadic diameter at most $2M+4$ and complex diameter at most $4M+2$. Choose a support state of base $(x_0,z_0)$ with cumulative products $U_0,V_0$. Right translation to $UU_0^{-1},VV_0^{-1}$ sends the test into the separate carrier starting at $(x_0,z_0)$. Its dyadic displacement equals the distance of the two inverse points. Its gauged complex matrix is $PP_0^{-1}=L_x^{-1}UU_0^{-1}L_{x_0}$, whose displacement equals the complex inverse-point distance. Thus only a finite A window is required, and the B coordinate has no cutoff.

Let $q_M$ be the maximum, over the initial base family, of the induced norms on A products with dyadic displacement at most $D=2M+4$ and gauged complex hyperbolic cosine at most $B_M=3^{4M+2}$. These windows include every translated support just described. They also are subgraphs of separate carriers with norm $\eta$. The averaging identity gives
$$
q_M\le\eta\le q_M+14\varepsilon_M.
$$

### Exact finite enumeration and rational star certificates

Let $k=\lfloor D/2\rfloor+1$. An A product $g$ has norm one and dyadic matrix minimum valuation at least $-\lfloor D/2\rfloor$, and inversion of the split formula loses at most one power of two. The degree-one dyadic bound gives the same denominator bound, and all odd places are integral. Hence $2^kg\in\mathbb Z[t]^4$. Its real coordinate bound before scaling is one, and its complex coordinate bound is $16\sqrt{B_M}$ by the gauges. Cubic interpolation confines the twelve integer coefficients of $2^kg$ to absolute value at most $24\cdot 2^k\lceil\sqrt{B_M}\rceil$. The norm-one and two displacement inequalities can be tested exactly. To select occurring signed endpoints, remove a fixed path from the new initial A base to the endpoint and apply the signed based-loop membership test. The membership test conjugates back to the fixed reference base and checks the integral-place conditions and the signed loop group's finite residue classes. Independent scheduling gives every B cumulative coordinate over each retained A slice.

For each even B type $z$, make its site fiber the finite list of retained A states. An odd B type $j$ has a symmetric integer adjacency block $M_j$ over its incident site fibers. Include same-even moves in their proper diagonal blocks. The full induced carrier is this block system lifted to the B incidence covering tree.

For each oriented incidence $j\to z$ choose a symmetric rational matrix $C_{jz}$ on the parent fiber. Let $R$ denote the other fibers in the star $j$. At threshold $\lambda$ check the finite positive-definiteness conditions
$$
\begin{pmatrix}
\lambda I_R-M_{RR}-\operatorname{diag}_{y\in R}\big(\sum_{k\sim y,k\ne j}C_{ky}\big)&-M_{Rz}\\
-M_{zR}&C_{jz}-M_{zz}
\end{pmatrix}\succ0,\qquad
\lambda I_z-\sum_{j\sim z}C_{jz}\succ0 .
$$
All matrix entries refer to the specified star. Orient the B tree from any root site and sum the first forms over every star touching a finite support, together with the root form from the second inequality. Every nonroot fiber receives one $\lambda I$ term. Each child message occurs once with each sign and cancels, including the root messages. The remaining form is $\lambda I$ minus the exact induced adjacency. Positive definiteness therefore proves the norm upper bound since the adjacency is entrywise nonnegative and symmetric.

These rational conditions are sufficient at every threshold above the induced norm $q$. In fact choose $q<\lambda_0<\lambda$. The exact branch resolvent at $\lambda_0$ gives each message by adding the retained diagonal block to the cross term through $(\lambda_0 I-\text{branch adjacency})^{-1}$. Branch norms are at most $q$ because they delete nonnegative adjacency entries. Disjoint branches give the displayed block inequalities at $\lambda_0$ with zero retained Schur complements, positive definite eliminated blocks and positive definite root residuals. If $d_B$ is the largest incidence degree of a B site, add $\delta I$ to each message for $0<\delta<(\lambda-\lambda_0)/(d_B+1)$ while raising the spectral parameter to $\lambda$. The blocks and root residuals become strictly positive definite. Rational approximations preserve these finitely many strict inequalities, without assuming the original messages themselves are positive semidefinite. Thus exact rational upper certificates exist at every rational threshold above $q$. Finite rational Rayleigh tests give lower bounds tending to $q$.

The companion arithmetic check verifies the rational localization constants and the matrix test on the finite-base B-only control, including all $20$ directed incidence blocks and six root matrices. The convergence theorem itself follows from the kernel estimate, arithmetic finiteness and the all-threshold positive-definiteness argument above. It supplies a convergent norm computation for the separate carrier; the actual relative essential-spectrum comparison remains open.

### A complete finite signed example

Anchor A at $52$ with product one. Retain every signed endpoint with $d_T(o_T,Uo_T)=0$ and raw complex squared quaternion norm $\sum_i |U_i(\tau)|^2\le3$. Keep the full B incidence tree. The raw cap defines this example independently of the endpoint gauges used in the convergence bound. Write $q=2U$. There are $43$ individual triples satisfying the real and complex coordinate bounds. Pair them by their sum of squares in the cubic field and match complementary pairs with total squared norm $4$. Restoring the coordinate order and checking the quadratic dyadic marker gives $312$ signed arithmetic candidates. The endpoint test then gives $360$ states, twenty at each A vertex. At the degree-one place, $U$ itself may have half-integral coordinates. The integrality test applies after removing the fixed endpoint path.

The full lift has $1080$ typed fiber vertices and $2688$ directed labelled moves before unfolding B. Projection onto these fiber vertices partitions the covering-tree operator into invariant parts, since every edge stays within its projected connected component. Distinct components with the same matrices at each odd star and the same even-site indices use the same rational certificate. There are nine nonzero matrix families. Strict positivity at $127/20$ proves an upper bound for their operator norms. An integer vector on a B ball of radius five in double steps, including all same-even-site moves, gives a Rayleigh quotient of $546139859764249279/90176679906342799$. The induced norm $q_{0,3}$ of this complete slice satisfies
$$
6.056331<q_{0,3}<6.35 .
$$
This evaluation gives a lower bound on $\eta$ and bounds the norm of the specified slice from both sides.

### Exact reduction by simultaneous equitable partitions

Partition each even fiber into cells. For each odd star $j$ require the number of labelled neighbors in a cell $d$ of any vertex in a cell $c$ to be constant over $c$, and write this number as $K_j(c,d)$. If $n_c$ is the size of $c$, symmetry gives $n_cK_j(c,d)=n_dK_j(d,c)$. The map from each cell coordinate to the normalized constant vector on its cell is an isometry, and it intertwines the star with the symmetric quotient entries $\sqrt{K_j(c,d)K_j(d,c)}$. For the reverse estimate, apply Cauchy–Schwarz to the sum of products over the labelled edges between two cells. The contribution in absolute value is at most $\sqrt{K_j(c,d)K_j(d,c)}$ times the two restricted $\ell^2$ norms. Summing over stars gives equality of operator norms over the same B covering tree.

Let $D$ be the diagonal matrix of cell sizes on the appropriate fiber or star. Changing from normalized vectors to cell constants puts the norm form in weight $D$ and the star adjacency form in the symmetric integer matrix $DK_j$. The matrix criteria use $\lambda D$ and $DK_j$ in place of $\lambda I$ and $M_j$, by congruence with the square roots of the cell sizes. The partition can be found by refining even-site colors with labeled row counts separately for every odd star.

For the same raw cap $3$, expand the dyadic radius to $2$. This window has $3528$ signed A states, $10584$ typed fiber vertices and $32256$ directed moves. The largest projected component goes from $4520$ vertices to $538$ cells, with largest star reduced from $3728$ to $442$. A positive end weight on the B tree gives an exact upper bound less than $5.565$ for the smaller components. For the large component, rational cavity messages give $26$ strict matrix tests at $99/10$. The full integer replay checks strict diagonal dominance with positive diagonals after each rational congruence. The lower certificate uses the finite B ball of radius four in double steps, with the cell-size weights, and has exact Rayleigh quotient $1999146647071470578/213271658806401121$. Thus the complete larger slice satisfies
$$
9.373709<q_{2,3}<9.9 .
$$

At dyadic radius four and the same raw complex cap, integer-square pairing followed by the signed endpoint test gives $22248$ A states, with $66744$ typed fiber vertices and $107520$ directed moves. The largest projected component reduces from $7552$ vertices to $916$ equitable cells. The greatest reduced star has $752$ cells. For an upper bound, use a positive function of the B Busemann height and its first two directions, evaluated on all continuations of those directions. This preserves the odd star of every move. The rational row-ratio replay across all $26$ nonzero matrix families gives $2397686548282567/233322636169600$ as an upper bound. An integer vector on a B ball of radius four in double steps gives Rayleigh quotient $27859505262985568879/2924003383491489417$ on $581248$ reduced vertices. The smaller $25$ families have maximum Schur bound $232871452502919/28482520691600<10$. For the $916$-cell family use rational matrix cavity messages at $\lambda=10$. All $6$ root and $20$ retained-parent forms are strictly positive: an integer congruence of each form has positive diagonal entries exceeding the sum of the absolute off-diagonal entries in its row. The congruence is nonsingular because its output is positive definite. The messages cancel along the full B incidence tree, and a common positive margin exists over the finite form list. Thus $9.527863<q_{4,3}<10$.

### A conjugacy coordinate for lower certificates

There is also an exact exhaustion for lower bounds using one fixed noncentral A loop $\alpha$ at $52$. Two A endpoints with the same base have identical coordinates $U\alpha U^{-1}$ precisely when their products differ by a right factor in the centralizer of $\alpha$ in the based A loop group. This centralizer lies in the multiplicative group of the quadratic field $K(\alpha)$ and is abelian. The resulting auxiliary quotient, retaining the B coordinate and every native label, has norm $\eta$. Fiber norms give one inequality by Cauchy–Schwarz, and spreading finite tests over a Følner set of the centralizer gives the other. Each quotient label takes a fixed group translation between chosen representatives, so finitely many such translations control the finite test.

Use the path $(52,37,53,49,52)$ for $\alpha$. Its exact signed product is noncentral and its quadratic dyadic action is hyperbolic. In particular, the conjugacy coordinate also describes the orbit of either fixed end of $\alpha$. A subgroup fixing one end acts in an upper triangular group, where its commutator has trace two and determinant one. In the quaternion division algebra a norm-one element with trace two is the identity. The end stabilizer is therefore abelian and equals the centralizer, which fixes both ends of a hyperbolic element. Left transport of the conjugacy coordinate is exact multiplication and inversion in the cubic quaternion algebra.

Enumerating native A paths by length and increasing the complete finite B balls exhausts this quotient. A smaller valid trial space uses vectors constant within each B distance and even type, for each conjugacy coordinate. Counting oriented odd stars from their nearest even parent gives the exact multiplicities, including same-even-site boundary moves. With A path cutoff five and B radius twelve in double steps, the replay verifies $426$ A coordinates and $15420$ trial variables, giving $\eta>9.870330016$. The radial trial is a lower certificate for the full norm; convergence follows for the exhaustion by unrestricted finite balls.

### The spherical limit of the actual signed graph

Use fixed signed spanning paths to put every native base into the reference gauges. The based A and B groups act on the reference variable by $g\mapsto u g v^{-1}$. For a fixed seed $g_0$, the subgroup $K=\{k\in B:g_0kg_0^{-1}\in A\}$ has index $1056$. Write $B=\bigsqcup_i r_i K$ and $\phi(k)=g_0kg_0^{-1}$. Every reference state is uniquely $a g_0r_i^{-1}$ with $a\in A$. If $v r_i=r_jk$, the new coordinates are $(u a\phi(k)^{-1},j)$. The marker is $a_v b_0$, where $b_0=(g_0)_v o$ and the subscript $v$ denotes the quadratic dyadic embedding. The change to reference markers affects the measured height by a bounded amount. The original complex cap in each sheet and base remains a multiplication projection.

The simultaneous dyadic and complex image of $A$ is a uniform lattice. Indeed the full arithmetic group acts transitively on the even dyadic vertices by distance-two descent, $A$ has finite index in it, and each tree vertex stabilizer is a uniform complex lattice. The complex projection of $A$ is dense. If it were discrete, its uniform vertex stabilizer would have finite index, contrary to the infinite dyadic orbit. The nonzero Lie algebra of the closure is invariant under the adjoint action of that uniform lattice. Real Borel density and simplicity then give the entire Lie algebra. Thus the dyadic factor acts ergodically on the product quotient, and Howe–Moore matrix coefficient decay gives mixing there.

For a fixed angular cylinder the dyadic sector in an exact distant shell is left invariant under a compact open pointwise ball stabilizer and right invariant under the compact marker stabilizer. A periodized-bump lattice count can therefore smooth in these subgroups without thickening the shell. Smoothed complex windows approximate the original windows since each complex cap boundary and every fixed native translate have Haar measure zero. The count normalized by $4^{-n}$ at shell radius $n$ tends, on the allowed parity, to a fixed positive multiple of visual measure times complex Haar measure for each sheet and base. Native transitions are deterministic, so this count also gives the directed edge averages, with both caps and every signed label. A radial test with amplitude $4^{-n/2}$ contributes the factor $4^{-\beta/2}$ for a Busemann height change $\beta$. Take the shell radius to infinity first with fixed radial width, then let sine cutoffs on the allowed parity have width tending to infinity.

With this factor the limiting operator is a cap compression of a finite matrix of unitary translations. The visual representation is normalized induction from the amenable local Borel, hence weakly contained in the dyadic regular representation. Two-sided complex Haar translation is weakly contained in the regular representation of the product of two complex factors. Indeed Plancherel decomposes the two-sided action into tempered representations tensored with their contragredients. The product comparison restricts to the closed discrete group $A\times K$ embedded by $(a,k)\mapsto(a_v,a_{\mathbb C},\phi(k)_{\mathbb C})$. The group $\phi(K)$ fixes $b_0$, so its complex image is discrete. For the regular comparison the coordinates $(a,k',i)$ are unitarily relabeled as $(a,r_i k')$, which sends every labelled update to the separate adjacency. Thus the full spherical limit and its original complex cap compression both have norm at most $\eta$. This controls limits of fixed angular and complex profiles. The norm of escaping vectors whose profiles vary with the shell remains open.

The shell limit also gives all spectral moments of any fixed compactly supported profile, normalized by its norm. For a fixed power expand into the finitely many labelled words, and for a cap require that every intermediate vertex stays in that cap. Their transformed cap boundaries are Haar-null. The exact counted shell law yields each word term with its total half-density and the sine overlap at its fixed radial shift. First sending radius and then width to infinity gives precisely the moments of the corresponding spherical operator. Uniform bounds on the spectral supports then give weak convergence. In particular for every $\lambda>\eta$ the squared overlap of the normalized shell profile with the actual spectral projection onto $|x|\ge\lambda$ tends to zero in this iterated limit.

### The large-complex exterior and the root return rate

Write $r$ for the actual complex displacement, $H$ for the signed graph, and $b=\|H\|$. Large complex displacement supplies both complex boundary directions simultaneously. In the reference sheet coordinates, put $z=a_{\mathbb C}$ and $p=a_vb_0$. For a native move $z'=u_{\mathbb C}z\phi(k)_{\mathbb C}^{-1}$, the point $z'o_{\mathbb H}$ is a bounded distance from $u_{\mathbb C}z o_{\mathbb H}$, and $(z')^{-1}o_{\mathbb H}$ is a bounded distance from $\phi(k)_{\mathbb C}z^{-1}o_{\mathbb H}$. Both distances are bounded uniformly over the finite labels. At large $r$ the two complex points tend to their visual boundaries, and bounded hyperbolic perturbations have visual error tending uniformly to zero.

The compact three-boundary action of $A\times K$ is topologically amenable. The first two factors are the dyadic and complex boundaries for the closed discrete diagonal $A$, and the third is the complex boundary for the discrete $\phi(K)$. In each case the ambient parabolic stabilizers are amenable. Extend a finite-support continuous Reiter probability field from these boundaries to the two closed complex visual compactifications, and integrate its tree variable against the visual measure at $p$. The exact transformation of that visual measure and the two bounded complex perturbations give arbitrarily small uniform Reiter defect $\delta$ on all sufficiently large complex sources. In the embedding $\delta_a\mapsto\delta_a\otimes\sqrt{m_a}$ the compressed edge weights are at least $1-\delta/2$ times the actual weights. Fell absorption and the same finite-sheet identification give norm $\eta$ for the amplified operator. Hence the exterior norm has upper limit at most $\eta$, with no restriction on the shapes of its tests.

For the reverse bound and a count at the root, localize a separate test by unit sine kernels on the two inverse-point trees and the log-height disk kernel in the complex factor. At scale $M$ the squared edge defect is $O(M^{-2})$ and the three support diameters are $O(M)$. After right translations the proper cocompact product actions bound the word lengths by $O(M)$. Fixed native schedules for the finitely many pure-arm generators turn these into native path lengths $O(M)$, with a bounded connecting cost between bases. Thus there are separate tests of quotient $\eta-O(M^{-2})$ in native radius $O(M)$. Push them to the actual graph by taking the square root of their squared mass in each fiber of the labelled cover. This preserves the norm and cannot decrease the energy by Cauchy–Schwarz for each label. Moving the center to large complex displacement puts the entire test outside any prescribed complex radius. It follows that $\lim_{R\to\infty}\|H_{r\ge R}\|=\eta$.

At the given root $o$ a pushed test $f$ of unit norm, radius $s=O(M)$ and quotient $\rho$ satisfies $(H^s+H^{s+1})\delta_o\ge f$ by reversible padding. Positivity and the spectral theorem give $C_n=(H^{2n})_{oo}\ge\rho^{2(n-s)}/(1+b)^2$ for $n\ge s$. With $M$ of order $n^{1/3}$ this proves $C_n\ge\eta^{2n}\exp(-O(n^{1/3}))$. The bound gives the equal-elapsed assertion $S$ when $b=\eta$. If $b>\|H\|_{\rm ess}$, the isolated top eigenvalue has a positive root atom and also gives $S$.

A cosine–sine square partition across a complex radial band of width $W$ has energy error $O(W^{-2})$, since each native edge shifts $r$ by a bounded amount. Outside finite sets, one part is in a fixed complex cap and the other in the controlled complex exterior. Together with the lower bounds from compression, this proves
$$
\|H\|_{\rm ess}=\max\{\eta,\sup_R\|H_{r\le R}\|_{\rm ess}\}.
$$
The remaining $S$ case $b=\|H\|_{\rm ess}>\eta$ therefore depends on actual bounded-complex cap tails.

### Uniform norm bounds for explicit complex caps

For every actual native walk that stays in a raw cap $\cosh r\le C$, each contiguous subword satisfies $|d_U-d_V|\le2\operatorname{arcosh} C$. Here $d_U$ and $d_V$ are the complex displacements of its two total arm products. This follows by writing its endpoint update as $g'=UgV^{-1}$ and using the triangle inequality on $V=g'^{-1}Ug$ and $U=g'Vg^{-1}$. The replay tests all suffixes at each extension. It evaluates the raw squared quaternion norms in the quadratic span of $1,t,t^2$, with $t^3+2t=1$ and rational endpoint bounds for $t$. Uncertain displacement comparisons retain their words.

Let $M_k$ count the surviving projected words of length $k$ between the $54$ bases. Each word is a partial bijection between its actual source and target fibers. Applying Cauchy–Schwarz to each word and then summing bounds the quadratic form of $H_C^k$ by that of $M_k$ on the vector of the fiber norms. Thus $\|H_C\|^k\le\|M_k\|$. The exact $k=3$ replays for raw caps $C=5/2,3,4$ retain $41464,43632,62104$ projected words, respectively. Integer leading principal minors give the corresponding strict norm bounds $10,51/5,57/5$, all below $\eta$.

At raw cap $C=6$ the four-step replay retains $944924$ words and proves $\|H_C\|<3041/250<\eta$.

In the finite vertex gauges, for $\cosh r_C\le23849/10000$ the one-step interval replay retains exactly the same $464$ labels as in the raw cap $209/100$. The exact projected matrix bound gives $\|H_{\rm cap}\|<2733/250$. These comparisons control the full induced operators at the specified caps, including tests that vary with dyadic height.

A longer walk can be screened using the last two labels as its state. Retain an overlapping transition only if every contiguous subword of length at most three passes the same necessary cap inequality. For raw $C=8$ the exact transfer matrix $T$ has $11632$ ordered two-label states and $104716$ retained transitions, including the original multiplicities. An integer witness $w>0$ has $50Tw<607w$. Every actual path is represented by these overlapping transitions. If $c=\max_i(Tw)_i/w_i$, each state has at most $(\max w/\min w)c^n$ continuations of length $n$. The initial two moves cost at most a fixed degree factor. The resulting row bound on $H_C^n$, followed by $n$th roots, gives $\|H_C\|\le c<607/50<\eta$.

The same certificate has an exact equitable quotient. Refine states by their vectors of outgoing transition counts to each current cell until these vectors agree within cells. For a cell-constant positive vector, the full row action then equals the quotient row action, so a strict positive row certificate lifts to every original state. The raw $C=8$ automaton reduces from $11632$ states to $1107$ cells with $11352$ nonzero quotient entries. The replay checks the original transition hash, all cell counts and the lifted integer row inequalities.

For raw $C=12$, retain the last three labels and screen every contiguous subword of length at most four. The automaton has $120480$ retained states and $1459424$ transitions. Exact outgoing equitable refinement gives $11476$ cells and reproduces the original transition hash. The strictly positive integer row certificate at $243/20$ lifts to all original states. The same all-length path bound proves $\|H_C\|<243/20=12.15<\eta$ on this larger actual cap.

For raw $C=14$, use the last four labels and apply the same contiguous-subword displacement test through length five. The replay checks $1578356$ states and $17592472$ transitions, then verifies every row of the exact outgoing equitable partition with $64695$ cells and $760987$ quotient arcs counted with multiplicity. The strictly positive integer witness at $3041/250$ has minimum row margin $3994101460500$. The all-length walk estimate gives $\|H_C\|<3041/250<\eta$ throughout this raw cap.

At raw $C=15$ the same memory-four replay verifies $1637196$ states, $18385820$ transitions and $68928$ equitable cells. The positive integer row certificate has minimum margin $7386054605000$ at $60827/5000$. Hence $\|H_C\|<60827/5000<\eta$, using the separate lower bound above.

### Joint displacement constraints on one word

The two-end gap test is exact when only those two endpoints are constrained. For compact-factor decompositions $U=k_1 a(u)k_2$ and $V=l_1a(v)l_2$, where $a(s)=\operatorname{diag}(e^{s/2},e^{-s/2})$, the choice $Z=k_2^{-1}a((v-u)/2)l_2$ places both $Z$ and $UZV^{-1}$ at radius $|u-v|/2$. The triangle inequality proves that no choice yields a smaller maximum radius.

More than two endpoints can impose strictly stronger constraints. Write the real coordinates of a complex matrix $Z$ as $x$, let $x^{\mathsf T}D x=\operatorname{Re}\det Z$, and let $Q_j$ be the squared Frobenius form after the $j$th prefix. A cap $C$ requires $x^{\mathsf T}D x=1$ and $x^{\mathsf T}Q_jx\le2C$ for every prefix. Nonnegative rational weights $w_j$ summing to one with $\sum_j w_jQ_j-2CD\succ0$ therefore exclude the word. At raw $C=10$ a genuine seven-step native word passes all $28$ contiguous subword gap tests. The weights $(427752,0,193952,74667,254814,0,0,48815)/10^6$ nevertheless exclude it. The replay verifies the label sequence, the two-end tests and all eight outward interval elimination pivots. This gives a strictly stronger word rejection at this cap.

The joint test also removes a transition from the four-label-memory automaton at raw $C=16$. The replayed five-step native word passes all $15$ pairwise gap tests. Its six prefix weights $(544412,126565,0,0,182788,146235)/10^6$ make $\sum_j w_jQ_j-32D$ positive definite. Outward interval elimination certifies all eight pivots above $1.07965$. This verifies an exact additional pruning rule for that transition; an operator norm certificate for the whole $C=16$ cap remains open.

### Sharing the sixth moment between the two filters

In the positive-tail calculation, write $p$ for the sixth moment, $p_-=n^2/m$ for its lower bound and $p_+$ for its first-return upper bound. The ordinary cubic evaluation kernel has squared norm smaller than its upper bound by $\alpha^2(p_+-p)$, where $\alpha$ is its leading coefficient. The weighted quadratic Gram bound differs from the actual squared norm under $1-z^2/E$ by $\beta^2(p-p_-)/E$, where $\beta$ is the quadratic leading coefficient. If $t_7=T_7(17/16)$ and $d_7=D_7(17/16)$, the combined squared-norm bound improves by at least $(p_+-p_-)\min(t_7^2\alpha^2,d_7^2\beta^2/E)$. The value on the positive tail still has the same lower bound. Equivalently if the old inverse-tail denominator is $K$ and this joint loss is $\Delta$, the new one is $K^2/(K-\Delta)$. The exact replay over $67342$ moment pairs gives a minimum greater than $2474$. With the same $h\ge55$ and threshold $17\eta/16$, every finite induced region of at most $2474$ vertices is certified.

One can also tune the weighted quadratic to $p_+$ so its variance denominator is $D_+=r_4-r_2^2/r_0-(p_+-p_-)/E$. If $D_+>0$, let $\beta_+$ be the retuned quadratic coefficient. Decreasing the actual moment from $p_+$ increases the weighted contribution by at most $d_7^2\beta_+^2(p_+-p)/E$, while the ordinary cubic contribution decreases by $t_7^2\alpha^2(p_+-p)$. The upper-endpoint norm bound is therefore uniform when $t_7^2\alpha^2\ge d_7^2\beta_+^2/E$. Use the earlier joint bound otherwise. This condition holds on $65304$ of the exact moment pairs. The new minimum denominator is strictly between $2482$ and $2483$, certifying all finite induced regions of at most $2482$ vertices at the same height and threshold.

### Localizing the separate norm in the finite-window filter

Three-interval localization improves the actual high-height finite-window capacity from 2482 to 2523. Keep eta as the separate norm, distinct from the actual norm b. The inherited exact bounds place eta in the union of [24331/2000,1217/100], [1217/100,123/10], and [123/10,207482/15625]. On an interval [a,b], use ell=17a/16 and E=b^2 in the inherited degree-ten Gram filters, but retain z/eta in their Chebyshev factors. Thus ell<=17eta/16 and 1-z^2/eta^2<=1-z^2/E on the transferred law; the Gram and positive-ray inequalities keep the required directions. The upper-sixth-endpoint filter is used only after its exact derivative/positive-determinant test, otherwise the conservative common-sixth or quadratic filter applies.

Each interval has 67342 relaxed feasible moment pairs; the endpoint-eligible counts are respectively 58613, 59715, and 65330. The uniform minimum denominator is K*=34591875020077712187688699009518067582750976247262822229429220003705881/13709507833628257181727424206589815230130357796864000000000000000000, so 2523<K*<2524. Consequently every finite actual induced Y, with arbitrary holes and parallel multiplicities retained, h(v)>=55 throughout and |Y|<=2523, satisfies ||H_Y||<17eta/16: the positive-tail projection has trace at most |Y|/K*<1 and hence rank zero. This supplies no arbitrary-size cap-tail estimate and does not solve the original S premise. Attribution: the native profiles, loss envelopes and filter identities are inherited; the three-interval localization and 2523 calculation are the cited worker's increment. The owner replay reruns both implementations in isolated temporary storage and checks their exact stable receipts.

### Integer residual counts in the finite-window filter

The finite-window bound at threshold $17\eta/16$ increases to $2549$ vertices at height at least $55$. Let $Q$ be the actual adjacency with the root removed, let $a$ be its incident multiplicity column, and put $g=Qa$. For an induced window extend its corresponding $Q'$ and $a'$ by zero and put $b=Q'a'$. Then $0\le b_i\le g_i$ with integer entries, and $\|Q'b\|^2\le\|Qb\|^2$ by entrywise nonnegativity. If every first neighbor remains, $b_i\in\{0,g_i\}$ since each second-layer vertex either retains all its edges to that first layer or is removed.

On the support of $g$ take $K=Q^2$ and $r_i=(Kg)_i/g_i$. Expanding squares gives
$$
g^{\mathsf T}Kg-b^{\mathsf T}Kb
=\sum_i r_i(g_i^2-b_i^2)+\sum_{i<j}K_{ij}g_ig_j(b_i/g_i-b_j/g_j)^2.
$$
Keep the nonnegative pair terms incident to one center. At a fixed deficit $D=\|g\|^2-\|b\|^2$, minimize the retained expression over all integer residuals, imposing the binary restriction only when the first layer is complete. Conditioning on the center value makes the costs additive in the remaining coordinates; min-plus convolution over their integer deficits gives the exact minimum. Take the ceiling and the maximum with the inherited first-neighbor loss, since both constrain the same sixth moment. This improves the four native bases with worst profile $(30,1244,85420)$. For example, at deficit $64$ their former loss bound $2144$ increases to $2739$, or $3520$ with the full first layer.

Use the resulting sixth-moment upper bounds in the degree-ten filters on the four closed anchor intervals with endpoints $24331/2000$, $12167/1000$, $1217/100$, $123/10$, and $207482/15625$. Both replay implementations scan $67342$ feasible pairs per interval. They verify all $9960$ rational integer or binary loss minima and $72900$ native matrix entries. The global filter denominator satisfies $2549<K_*<2550$, so the positive spectral projection at $17\eta/16$ has trace at most $|Y|/K_*<1$ for every such induced window $Y$ with $|Y|\le2549$. Nonnegative symmetric adjacency has norm equal to its upper spectral edge, hence $\|H_Y\|<17\eta/16$. The argument allows holes and keeps signed states and label multiplicities. Arbitrary-size escaping tests and the remaining case of $S$ remain open.

### Quantitative norm and spectral localization in the complex exterior

For the signed adjacency $H$ with complex displacement $r$, the induced exterior satisfies
$$
\eta\le \|H_{r\ge R}\|\le\eta(1+C/R^2)
$$
for all sufficiently large $R$. The lower bound is the translated labelled-cover test above. For the upper bound, use the same exact finite-sheet update $a'=ua\phi(k)^{-1}$. Put $p=a_vb_0$ and $z=a_{\mathbb C}$. Since $\phi(K)$ fixes $b_0$, the marker updates exactly to $u_vp$.

On $X=T\times\mathbb H^3$, take a cocompactness radius $L_0$ for an $A$ orbit with base $x_0$. Normalize the weights $(L_0+1-d(x,gx_0))_+$ over $g\in A$ to give a probability $\kappa_x$. Their sum is at least one. Properness and cocompactness bound the number of nonzero terms uniformly, counting the finite stabilizer. The normalized field is equivariant and Lipschitz in $\ell^1$ at distances at most one.

Set $\ell=d(o,zo)$ and let $\gamma_z$ be the unit-speed segment joining these endpoints. Average $\kappa_{(p,\gamma_z(t))}$ against $f_\ell(t)^2\,dt$, where $f_\ell(t)=\ell^{-1/2}f(t/\ell)$ and $f$ is the nonnegative unit sine supported on $[1/4,3/4]$. Denote this probability by $m_a$. For a native edge, the endpoints of $\gamma_{z'}$ and $u_{\mathbb C}\gamma_z$ are at uniformly bounded distances, as are the differences of their lengths. Their middle points are exponentially close after a bounded shift of the segment parameter. Indeed, put the first line on the hyperboloid axis. The other endpoints have axial coordinates $s_0=O(1)$ and $s_1=\ell+O(1)$, uniformly bounded transverse coordinates $w_j$, and light-cone coordinates $c_j e^{\pm s_j}$ with $c_j=\sqrt{1+|w_j|^2}$. The point at parameter $t$ on the other segment has endpoint coefficients $\sinh(\ell'-t)/\sinh\ell'$ and $\sinh t/\sinh\ell'$. For $\ell'/8\le t\le7\ell'/8$ these give transverse size $O(e^{-\ell'/8})$ and axial coordinate $t+(s_0+s_1-\ell'+\log(c_1/c_0))/2+O(e^{-\ell'/4})$. Both shifted sine supports lie in this range for large $\ell$.

The corresponding tree coordinates agree exactly. The bounded time shift and length change cost $O(\ell^{-1})$ in the $L^2$ distance between the time-density square roots, by time differentiation and dilation of the fixed $H^1$ sine. At each time, the squared Hellinger difference between the conditional probabilities is at most their $\ell^1$ difference, hence $O(e^{-\ell'/8})$. The triangle inequality and contraction of Hellinger distance under taking a marginal now give $\|\sqrt{m_{a'}}-\sqrt{u_*m_a}\|_2^2=O(\ell^{-2})$.

Amplify each update by $g\mapsto ug$ on an extra copy of $A$. In the coordinates $(g,b=g^{-1}a)$ the update is $(ug,b\phi(k)^{-1})$. On each coset $h\phi(K)$ write $b=h\phi(x)^{-1}$, giving the left regular updates $(g,x)\mapsto(ug,kx)$. With the original finite sheet transitions the amplified norm is therefore exactly $\eta$. Compression by $\delta_a\mapsto\delta_a\otimes\sqrt{m_a}$ multiplies each exterior edge by an affinity at least $1-O(R^{-2})$, since $\ell-r$ is uniformly bounded. For nonnegative test vectors this dominates the corresponding fraction of the exterior form. Nonnegative symmetric adjacency has norm given by its supremum on nonnegative test vectors, which proves the upper bound.

The rate also localizes the whole spectral subspace in operator norm. Let $J=H$ or $-H$, $E=\mathbf1_{[\lambda,\infty)}(J)$, $P=\mathbf1_{r\ge R}$, $A_R=PJP$ on the exterior, $B=J|_{\operatorname{ran}E}$, $X=P|_{\operatorname{ran}E}$ and $C_R=PJ(1-P)|_{\operatorname{ran}E}$. For $\lambda>a=\|A_R\|$ one has $XB=A_RX+C_R$ and
$$
X=\int_0^\infty e^{tA_R}C_Re^{-tB}\,dt.
$$
This follows by differentiating $e^{tA_R}Xe^{-tB}$ and using norm convergence at infinity. Let $L$ bound the radial displacement of one edge and $D$ bound the absolute row sum. Conjugate $A_R$ by the bounded weight $e^{\alpha\min(M,r-R)}$. The Hermitian part increases by at most $D(\cosh(\alpha L)-1)$ in norm, by the symmetric absolute row bound. The similarly weighted $C_R$ has norm at most $De^{\alpha L}$ because it lands within distance $L$ of the cutoff. The semigroup energy estimate in the integral gives, uniformly for $M\ge s$,
$$
\|\mathbf1_{r\ge R+s}E\|
\le \min\left(1,\frac{De^{\alpha L-\alpha s}}{\lambda-a-D(\cosh(\alpha L)-1)}\right)
$$
whenever the denominator is positive. For $\lambda\ge\eta+\delta$, take $R=O(\delta^{-1/2})$ so that $a\le\eta+\delta/2$. For $0<\delta\le4D$ and $L>0$, choose $\alpha=L^{-1}\sqrt{\delta/(4D)}$. Then the denominator is at least $\delta/4$. Combining the positive and negative spectral subspaces costs at most $\sqrt2$ in the bound. If $L=0$, no edges cross the radial cutoff. These estimates control escape in complex displacement. The bounded-complex, high-dyadic essential edge remains open.

### A joint-prefix certificate at raw cap $31/2$

For the induced actual adjacency with $\cosh r\le31/2$, the four-label-memory transfer retains only words passing the necessary pairwise displacement bounds. A fifth label makes six prefixes including the identity. With $Q_j$ the squared Frobenius forms of their update maps and $D$ the real determinant form, remove a transition if one of the nonnegative rational weight vectors of sum one gives $\sum_j w_jQ_j-31D\succ0$. This contradicts all six required cap inequalities on a determinant-one starting matrix. The native generator uses approximate tests to select candidates and removes an edge only after outward interval positivity verifies the full form. Uncertain tests retain the transition.

The completed generation checks $19008488$ pairwise-admissible transitions and removes $401957$ by joint tests. The remaining $18606531$ transitions on $1683448$ states have an exact outgoing equitable quotient with $175819$ cells and $2052281$ quotient arcs. The sealed replay verifies every quotient row with arbitrary-precision integers. The minimum positive margin is $2897703290000$ at the bound $60827/5000$. Equitable lifting and the all-length walk estimate give $\|H_{\cosh r\le31/2}\|<60827/5000<\eta$. The full generation and the sealed integer row replay were both collected at exit zero.

### Coupling the basewise spectral bounds

For each native base $i$, retain the minimum filter denominator $k_i$ from the preceding four interval scans for its moment profile. For the spectral projection $P_\lambda$ onto $[\lambda,\infty)$, where $\lambda=17\eta/16$, this gives $P_\lambda(v,v)\le1/k_i$ at every $v$ of base $i$ and height at least $55$. Build the base transition matrix $A$ by counting all $672$ labelled edges over the $54$ bases, with their multiplicities.

Suppose positive weights $w_i$ satisfy $\sum_j A_{ij}w_j/w_i\le s+tk_i$ with $t>0$. The weighted Schur inequality on the induced region $Y$ gives $\langle f,H_Yf\rangle\le\sum_v(s+tk_{i(v)})|f(v)|^2$. It follows by expanding the nonnegative edge terms $H(v,w)w_{i(v)}w_{i(w)}|f(v)/w_{i(v)}-f(w)/w_{i(w)}|^2$ for unordered distinct vertices and extending $f$ by zero outside $Y$. If $u$ is a unit vector in $\operatorname{ran}P_\lambda$, then $|u(v)|^2\le\|P_\lambda\delta_v\|^2\le1/k_{i(v)}$. Thus $\lambda\le\langle u,H_Yu\rangle\le s+t|Y|$. If $s+t|Y|<\lambda$, the positive spectral projection vanishes. For finite $Y$, the norm is therefore strictly below $\lambda$, since the adjacency is symmetric and nonnegative.

The exact replay uses $s=255250889/500000000$, $t=1/300$ and $\ell=413627/32000<\lambda$. It verifies all $54$ weighted inequalities for the actual base matrix and checks the profile-to-base indices against the prior scans. The margin is $\ell-s-3724t=1506479/750000000>0$. Thus every finite induced actual region with at most $3724$ vertices and all heights at least $55$ has norm strictly below $17\eta/16$. The estimate allows arbitrary holes, parallel multiplicities and distinct signed antipodes. The original assertion $S$ for the bounded-complex escaping edge remains open.

### Propagating Perron bounds before the Schur estimate

Let a finite induced window $Y$ have heights at least $55$ throughout and suppose its adjacency has norm $\sigma\ge17\eta/16$. Take a nonnegative unit eigenvector $u$ at the upper spectral edge $\sigma$. Let $\ell=413627/32000<17\eta/16$. For the preceding base denominators $k_i$, choose rational $q_i>0$ with $q_i^2 k_i\ge1$, so $u(v)\le q_i$ at every vertex of type $i$. The eigenvector equation yields
$$
\ell u(v)\le\sigma u(v)\le\sum_j A_{ij}q_j.
$$
Hence $u(v)\le r_i=\min(q_i,\ell^{-1}\sum_j A_{ij}q_j)$. Missing neighbors contribute zero. This refinement applies to the selected eigenvector because it uses its eigenvector equation.

The replay uses $q_i=(1+\lfloor\sqrt{\lfloor D^2/k_i\rfloor}\rfloor)/D$ with $D=10^{24}$. One propagation step lowers $16$ of the $54$ bounds. With $k'_i=1/r_i^2$, the exact affine Schur witness has $t=1/310$ and $s=10271786637303/12500000000000$. The preceding energy identity applied to $u$ gives $\sigma\le s+t\sum_v k'_{i(v)}u(v)^2\le s+t|Y|$. The exact margin $\ell-s-3752t=339067368607/387500000000000$ is positive. Therefore every such window on at most $3752$ vertices has norm strictly below $17\eta/16$. The native replay checks all $54$ outward square-root bounds, propagation expressions and weighted inequalities. The finite-window restriction is still necessary for this conclusion, and the bounded-complex escaping case of $S$ remains open.

### Exponential approximation by complex caps

Let $H_R$ be the compression to $r\le R$, $b=\|H\|$ and $\nu=\|H\|_{\rm ess}$. If $b>\eta$, then $0\le b-\|H_R\|=O(e^{-2\alpha R})$ for some $\alpha>0$. If $\nu>\eta$, then $0\le\nu-\|H_R\|_{\rm ess}=O(e^{-2\alpha R})$, with possibly different constants. The cap can still be infinite in the tree coordinate.

Set $\beta=b$ or $\nu$ and choose a fixed $\eta<\lambda<\beta$. For $J=H$ or $-H$ the preceding localization bound gives $\|\mathbf1_{r>R}\mathbf1_{[\lambda,\infty)}(J)\|\le t_R$ with $t_R=O(e^{-\alpha R})$. Choose $0<\varepsilon<\beta-\lambda$. For a unit vector $u$ in the spectral subspace of $J$ on $[\beta-\varepsilon,\beta+\varepsilon]$, put $w=\mathbf1_{r>R}u$ and $v=u-w$. Since $\|(\beta-J)u\|\le\varepsilon$, direct expansion gives
$$
\langle v,(\beta-J)v\rangle\le\varepsilon(1+2t_R)+(\beta+b)t_R^2,
\qquad \|v\|^2\ge1-t_R^2.
$$
When $\beta=b$, one sign $J$ has $b$ in its spectrum, giving a nonzero spectral subspace for every $\varepsilon$. Its cap vectors give $b-\|H_R\|\le2bt_R^2/(1-t_R^2)$ by letting $\varepsilon$ decrease to zero. When $\beta=\nu$, choose the sign whose upper essential edge is $\nu$. Each such spectral subspace has infinite dimension. The cap projection is bounded below on it for $t_R<1$, so its image is an infinite-dimensional closed subspace. The essential variational principle and the same bound give $\nu-\|H_R\|_{\rm ess}\le(\nu+b)t_R^2/(1-t_R^2)$. Essential norm cannot increase under compression because compact approximants compress to compact operators. Both estimates are uniform as $\varepsilon$ decreases with $R$ fixed, since the localization threshold $\lambda$ is fixed.

### Raising the complementary filter order at higher markers

Let $Y$ be an actual finite induced window, let $h(v)\ge55$ on $Y$, and set $x=17/16$. The signed movement labels give a nonnegative adjacency with their original multiplicities. Define
$$
d(v)=\left\lfloor\frac{1000h(v)-1031}{5376}\right\rfloor-10,\qquad
B_d=\frac{T_{7+d}(x)}{T_7(x)}.
$$
Let $d_*(v)$ be the smallest $d$ among $v$ and its retained neighbors. With
$$
C_* = \frac{1209347769934261}{322273750000},
$$
the condition $\sum_{v\in Y}B_{d_*(v)}^{-2}<C_*$ gives $\|H_Y\|<17\eta/16$.

The available root moments agree with the matching separate-carrier law through twice the degree $10+d(v)$. In an accepted degree-ten filter write $y=z/\eta$ and
$$
P_k(z)=A(z)T_k(y)+B(z)(y^2-1)U_{k-1}(y),\qquad k\in\{7,8\}.
$$
Here the coefficient polynomials $A,B$ are those of the accepted seed branch and are nonnegative on $z\ge x\eta$. The companion polynomial $Q_k=A U_{k-1}+B T_k$ gives the identity $P_k^2+(1-y^2)Q_k^2=A^2+(1-y^2)B^2$. On $[-\eta,\eta]$ this provides the same upper bound on the squared norm for $k+d$ with $A,B$ fixed. On $y=\cosh\theta\ge x$, the tail ratios of the two terms are $\cosh(d\theta)+\tanh(k\theta)\sinh(d\theta)$ and $\cosh(d\theta)+\coth(k\theta)\sinh(d\theta)$. Both are at least $B_d$ by $k\ge7$, $\theta\ge\operatorname{arcosh}(x)$ and $\coth\ge\tanh$. Nonnegativity of the coefficients therefore multiplies the seed projection denominator by at least $B_d^2$.

For a nonnegative unit top eigenvector $u$ at $\sigma\ge17\eta/16$, the outward seed bounds now give $u(v)\le q_i/B_{d(v)}$ at type $i$. The eigenvector equation gives $u(v)\le r_i/B_{d_*(v)}$, with $r_i=\min(q_i,\ell^{-1}\sum_j A_{ij}q_j)$ and $\ell$ the lower threshold of the applicable interval in $\eta$. The Schur rows on the full labelled type matrix bound $\sigma$ by $s+t\sum_v r_i^{-2}u(v)^2$. This is at most $s+t\sum_v B_{d_*(v)}^{-2}$. The minimum of $(\ell-s)/t$ over the six certified intervals is $C_*$. The calculation preserves holes in $Y$ because missing neighbors give no term. For an infinite induced region satisfying the same cost criterion, finite exhaustion gives the non-strict spectral bound.

When all heights are at least $55,61,66,98$, the corresponding exact sufficient capacities are $3752,7527,15156,1028444$. For a bound using heights alone, replace $d_*(v)$ by $\max(0,\lfloor(1000(h(v)-1)-1031)/5376\rfloor-10)$, using the native edge height jump at most one. The exact replay checks the six interval witnesses, fourteen height rows and a mixed-height test. Applying the cost criterion to the actual unrestricted escaping tail still requires a bound on that tail's cost.

### Spectral rank and growth of the retained height levels

The same seed certificates give a shape-sensitive rank bound. Fix the interval containing $\eta$, its constants $\ell,s,t$, and its type weights $w_i$. For a finite induced window $Y$ define the exact retained weighted row sum $c_Y(v)=\sum_{w\in Y}H(v,w)w_{i(w)}/w_{i(v)}$. Starting from $a_0(v)=q_{i(v)}/B_{d(v)}$, set
$$
a_{m+1}(v)=\min\left(a_m(v),\ell^{-1}\sum_{w\in Y}H(v,w)a_m(w)\right).
$$
Let $\Lambda=17\eta/16$ and take an orthonormal basis of eigenvectors of $H_Y$ at eigenvalues at least $\Lambda$. Write $U(v)$ for the vector of their values at $v$. Its squared norm is the diagonal of that spectral projection, so $\|U(v)\|\le a_0(v)$. The eigenvector equations give $\ell\|U(v)\|\le\sum_{w\in Y}H(v,w)\|U(w)\|$. Thus $\|U(v)\|\le a_m(v)$ for every $m$. Apply the weighted Schur inequality to each basis vector and sum to obtain
$$
\operatorname{rank}E_{[\Lambda,\infty)}(H_Y)(\Lambda-s)
\le\sum_{v\in Y}(c_Y(v)-s)_+a_m(v)^2.
$$

For the lower tail, use the reflected complementary filter. Its norm majorant is the reflection of $A^2+(1-y^2)B^2$, of degree at most six. The transferred root moments of degrees one, three and five vanish, so this reflection has the same integral. The lower-tail projection therefore has the same initial amplitude bound, and the vector eigenfunction equation uses the absolute eigenvalues. Absolute weighted Schur gives the displayed rank bound also for $E_{(-\infty,-\Lambda]}(H_Y)$.

For $m\ge1$ the cost at a vertex is at most $tB_{d_*(v)}^{-2}$. Indeed $a_m(v)\le r_i/B_{d_*(v)}$ and $c_Y(v)-s\le t/r_i^2$. Deleting vertices lowers both the retained row and the propagated amplitude at each remaining vertex. If an infinite induced region has finite total cost for some fixed $m$, all its finite compressions have uniformly bounded ranks on either tail. For any $\epsilon>0$, approximate a finite-dimensional spectral subspace above $\Lambda+\epsilon$, or below $-\Lambda-\epsilon$, by finitely supported vectors and use the min–max principle. The same bounds then hold for the corresponding full-region ranks. In particular its essential spectrum lies in $[-\Lambda,\Lambda]$.

A simpler growth criterion works at a variable threshold. For $h\ge55$ put $L(h)=\lfloor(1000h-1031)/5376\rfloor$. For any $\gamma>\eta$, apply the even polynomial $T_{L(h)}(z/\eta)^2$ and the same moment equality. The root diagonal of $E_{\{|z|\ge\gamma\}}$ is at most $4e^{-2L(h)\operatorname{arcosh}(\gamma/\eta)}$. This uses the even polynomial directly. Let $n_h$ count the vertices at height $h$ in an induced region and assume each height level is finite. Write $\delta=\limsup_{h\to\infty}h^{-1}\log\max(1,n_h)$. For $2\operatorname{arcosh}(\gamma/\eta)>5376\delta/1000$, these bounds sum to a finite trace bound uniform over finite compressions. Removing the finitely many lower levels and applying min–max as above gives
$$
\|H_Y\|_{\mathrm{ess}}\le\eta\cosh\left(\frac{5376}{2000}\delta\right).
$$
Subexponential growth of the retained height levels therefore suffices for the upper edge $\eta$. This is a consequence of the inherited diagonal projection profile with the improved height cutoff. A growth bound of this strength for the unrestricted actual cap remains open.
