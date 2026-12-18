# 19.5 Open-boundary matrix product states: three-site marginal recovery and intrinsic genericity {#sec-open-boundary-mps-recovery}

Whereas the width-three bridge graph bounds the entanglement rank transmissible across a fixed bottleneck cut, one-dimensional **homogeneous open-boundary matrix product states** (MPS) of bond dimension $2$ address the dual inverse problem: **when does a single contiguous three-site unnormalized marginal matrix uniquely determine the global many-body state up to a single global unit-modulus phase $z$ ($\|z\| = 1$)?**

Following the Lean formalization, write `Bond := Matrix (Fin 2) (Fin 2) ℂ` for $2\times 2$ virtual bond matrices and `Word n := Fin n → Fin 2` for length-$n$ qubit words. Given site matrices $a_0, a_1 \in \mathrm{Bond}$ and open-boundary vectors $b_0, b_1 \in \mathbb{C}^2$, the open-boundary MPS amplitude and state family are

$$
\operatorname{mpsState}(n, a_0, a_1, b_0, b_1)(w) := b_0 \cdot_{\mathrm{v}} \Bigl(\Bigl(\prod_{j \in \mathrm{Fin}\,n} a_{w(j)}\Bigr) *_{\mathrm{v}} b_1\Bigr), \qquad \operatorname{openBoundaryMPS}(n) := \bigl\{\psi \;\big|\; \exists a_0, a_1, b_0, b_1,\; \psi = \operatorname{mpsState}(n, a_0, a_1, b_0, b_1)\bigr\},
$$

where $\cdot_{\mathrm{v}}$ denotes the unconjugated bilinear `dotProduct`. Splitting a chain of length $k + m$ into its first $k$ sites and remaining $m$ sites defines the flattened matrix $\operatorname{amplitudeColumns}(k, m, \psi)_{u, b} := \psi(\operatorname{append}(u, b))$ and the **unnormalized** $k$-site prefix marginal

$$
\operatorname{rawPrefix}(k, m, \psi) := \operatorname{amplitudeColumns}(k, m, \psi)\,\bigl(\operatorname{amplitudeColumns}(k, m, \psi)\bigr)^* \in M_{\mathrm{Word}\,k}(\mathbb{C}).
$$

Two concrete hand checks anchor the definitions. First, on a $3$-site chain with commuting diagonal matrices $a_0 = I_2$, $a_1 = \operatorname{diag}(1, 2)$ and boundary vectors $b_0 = b_1 = (1, 1)^T$, the word $w = 010$ has amplitude $(1, 1)\cdot \operatorname{diag}(1, 2)(1, 1)^T = 1 + 2 = 3$; multiplying $\psi$ by $i$ leaves $\psi\psi^*$ and every $\operatorname{rawPrefix}$ unchanged since $i\overline{i} = 1$, illustrating why a global unit phase is invisible to unnormalized marginals. Second, at the minimal tail length $m = 2$ needed for interior windows (total chain length $3 + m = 5$, spanning $2^5 = 32$ complex amplitudes), $\operatorname{rawPrefix}(3, 2, \psi)$ is an $8\times 8$ Hermitian positive-semidefinite matrix, while leaving $p = 1$ site on the left and $q = 1$ site on the right ($p + q = 2$) produces the $8\times 8$ unnormalized interior marginal $\operatorname{rawInterior}(1, 3, 1, \psi)$ on the middle three sites $\{1, 2, 3\}$.

To isolate nondegenerate chains, define for any pair $A : \mathrm{Fin}\,2 \to \mathrm{Bond}$ the transfer map $\operatorname{transfer}(A)(X) := \sum_{i \in \mathrm{Fin}\,2} A_i X A_i^*$ and dual transfer map $\operatorname{dualTransfer}(A)(X) := \sum_{i \in \mathrm{Fin}\,2} A_i^* X A_i$. From a three-site slice $t : \mathrm{Word}\,3 \to \mathbb{C}$, minor and adjugate polynomials construct the rational canonical core $\operatorname{canonicalCore}(t) : \mathrm{Fin}\,2 \to \mathrm{Bond}$ guarded by the denominator polynomial `chartPoly : MvPolynomial (Word 3) ℂ`. A state $\psi : \mathrm{Word}\,(3 + m) \to \mathbb{C}$ satisfies `ObservableChart m ψ` when there exists a probe vector $v : \mathrm{Word}\,3 \to \mathbb{C}$ such that, setting $t := \operatorname{rawPrefix}(3, m, \psi) *_{\mathrm{v}} v$, both $\operatorname{eval}_t(\mathrm{chartPoly}) \neq 0$ and $\operatorname{transfer}(\operatorname{canonicalCore}(t))$ is injective on $M_2(\mathbb{C})$.

The diagonal example requires a distinction between the transfer maps of the given and reconstructed cores. Set $D=\operatorname{diag}(1,2)$. The transfer map $X\mapsto X+DXD$ of the given core $(I_2,D)$ multiplies the matrix units $E_{11},E_{12},E_{21},E_{22}$ by $2,3,3,5$, respectively, so it is invertible. The observable chart tests injectivity of $\operatorname{transfer}(\operatorname{canonicalCore}(t))$ and also requires $\operatorname{eval}_t(\mathrm{chartPoly})\ne0$. The amplitude depends only on the number of ones in the word, making the three-site state $\psi$ permutation symmetric. Every $t=(\psi\psi^*)v$ is proportional to $\psi$, so $t_{001}=t_{010}=t_{100}$. In the three-by-three determinant `minorPoly`, the first column is $(t_{000},t_{010},t_{100})^T$ and the third is $-(t_{000},t_{001},t_{010})^T$. These columns are negatives of each other, giving $\operatorname{eval}_t(\mathrm{chartPoly})=0$ for every $v$. The chart condition fails here. On this three-site chain, however, the first three sites comprise the entire state, and $\psi\psi^*$ determines $\psi$ up to a unit phase.

::: {.theorem #thm-mps-observable-phase-recovery title="MPS State Recovery up to Global Phase in an Observable Chart" lean="D5/S3/Quantum/TensorNetworks/OpenBoundaryMPSDensityRecovery.observable_chart_phase_recovery"}
Let $m \in \mathbb{N}$, and let $\psi, \varphi : \mathrm{Word}\,(3 + m) \to \mathbb{C}$ belong to $\operatorname{openBoundaryMPS}(3 + m)$ with $\operatorname{ObservableChart}(m, \psi)$. Then their unnormalized three-site prefix marginals agree if and only if $\varphi$ and $\psi$ differ by a unit-modulus complex phase:

$$
\operatorname{rawPrefix}(3, m, \varphi) = \operatorname{rawPrefix}(3, m, \psi) \iff \exists z \in \mathbb{C},\; \|z\| = 1 \;\land\; \varphi = z \cdot \psi.
$$

:::

::: proof
If $\varphi = z \cdot \psi$ with $\|z\| = 1$, then $\operatorname{amplitudeColumns}(3, m, \varphi) = z\,\operatorname{amplitudeColumns}(3, m, \psi)$, so $z\overline{z} = \|z\|^2 = 1$ cancels in $\operatorname{rawPrefix}(3, m, \varphi) = \operatorname{rawPrefix}(3, m, \psi)$. Conversely, assume $\operatorname{rawPrefix}(3, m, \varphi) = \operatorname{rawPrefix}(3, m, \psi)$ and choose $v$ witnessing $\operatorname{ObservableChart}(m, \psi)$. Both states produce the identical slice $t = \operatorname{rawPrefix}(3, m, \psi) *_{\mathrm{v}} v$ with $\operatorname{eval}_t(\mathrm{chartPoly}) \neq 0$ (avoiding zero-denominator rational junk values) and injective $\operatorname{transfer}(\operatorname{canonicalCore}(t))$. Using $t$, put both representations into the same gauge with a common canonical core and left boundary. Injectivity of the prefix map and of the $m$-fold iterated transfer map then gives equality of the right-boundary outer products. The right-boundary vectors differ by a unit phase, which carries through the amplitude formula to give $\varphi=z\psi$. The full proof is checked by the Lean kernel.
:::

Is such local recoverability rare or generic inside $\operatorname{openBoundaryMPS}(3 + m)$? Whenever $m \ge 2$ (total chain length $3 + m \ge 5$, accommodating at least $p \ge 1$ left boundary site and $q \ge 1$ right boundary site with $p + q = m$), tracing out the left $p$ sites and right $q$ sites defines the unnormalized interior three-site marginal $\operatorname{rawInterior}(p, 3, q, \cdot) \in M_{\mathrm{Word}\,3}(\mathbb{C})$. Writing $\mathrm{ObsIndex} := \mathrm{Word}\,3 \times \mathrm{Word}\,3$, the predicate `intrinsicInteriorRecovery m` asserts that there exists a nonzero real multivariable polynomial $R \in \mathrm{MvPolynomial}\,(\mathrm{ObsIndex} \oplus \mathrm{ObsIndex})\,\mathbb{R}$ (in the real and imaginary parts of $\operatorname{rawPrefix}(3, m, \psi)$) whose nonvanishing locus $\operatorname{actualPrincipalLocus}(m, R)$ inside the subtype $\operatorname{openBoundaryMPS}(3 + m)$ (equipped with the subspace topology) is **nonempty**, **open** (`IsOpen`), **dense** (`Dense`), and **invariant under unit-modulus phases**; furthermore, for every $\psi$ in $\operatorname{actualPrincipalLocus}(m, R)$, its $13$-coordinate real quotient invariant $x$ and canonical parameter $\theta = \operatorname{positiveRepresentative}(x)$ satisfy simultaneously: (i) $\sigma(x) > 0$ and $\psi = z \cdot \operatorname{state}(3 + m, \theta)$ for some $\|z\| = 1$; (ii) $\operatorname{TwoSiteSpanning}(\operatorname{core}(\theta))$ (the four products $A_i A_j$ span $M_2(\mathbb{C})$) and injectivity of $\operatorname{transfer}(\operatorname{core}(\theta))$; (iii) for every $k \ge 1$, the $k$-step iterated left and right $2\times 2$ boundary Gram matrices under $\operatorname{dualTransfer}(\operatorname{core}(\theta))$ and $\operatorname{transfer}(\operatorname{core}(\theta))$ are strictly positive definite (`PosDef`); and (iv) for every interior split $p \ge 1, q \ge 1, p + q = m$ (with index cast $\mathrm{cast}_h : \mathrm{Word}\,((p + 3) + q) \to \mathrm{Word}\,(3 + m)$) and every $\varphi \in \operatorname{openBoundaryMPS}(3 + m)$,

$$
\operatorname{rawInterior}(p, 3, q, \varphi \circ \mathrm{cast}_h) = \operatorname{rawInterior}(p, 3, q, \psi \circ \mathrm{cast}_h) \iff \exists z \in \mathbb{C},\; \|z\| = 1 \;\land\; \varphi = z \cdot \psi.
$$

::: {.theorem #thm-mps-generic-interior-recovery title="Intrinsic Genericity of Interior MPS Recovery" lean="D5/S3/Quantum/TensorNetworks/OpenBoundaryMPSInteriorGenericity.intrinsic_interior_recovery"}
For every natural number $m \in \mathbb{N}$ satisfying $2 \le m$ (total chain length $3 + m \ge 5$), $\operatorname{intrinsicInteriorRecovery}(m)$ holds: there exists a nonzero real polynomial $R \neq 0$ in the real and imaginary coordinates of the three-site prefix marginal whose principal nonvanishing locus in $\operatorname{openBoundaryMPS}(3 + m)$ is nonempty, open, dense, and unit-phase invariant, and on which every state admits canonical positive-representative reconstruction, two-site spanning, an injective transfer map, positive-definite iterated boundary Gram matrices, and state recovery up to a global unit phase inside $\operatorname{openBoundaryMPS}(3 + m)$ from any contiguous interior three-site unnormalized marginal ($p \ge 1, q \ge 1, p + q = m$).
:::

::: proof
Fix $m \ge 2$. The formalization packages two-site spanning, transfer injectivity, the quotient-chart positivity $\sigma(x) > 0$, and positive-definite boundary propagation into a single real polynomial $R$ evaluated on the real and imaginary entries of $\operatorname{rawPrefix}(3, m, \psi)$, and exhibits an explicit nondegenerate bond-dimension-$2$ witness to certify $R \neq 0$ and nonemptiness of $\operatorname{actualPrincipalLocus}(m, R)$. Continuity of $\psi \mapsto \operatorname{rawPrefix}(3, m, \psi)$ makes the nonvanishing locus open in the subspace topology, while real-analytic line perturbations from any parameter tuple toward the explicit witness have only isolated zeros and establish density in $\operatorname{openBoundaryMPS}(3 + m)$. At every $\psi$ in this locus, properties (ii) and (iii) ensure full-rank positive-definite left ($p \ge 1$) and right ($q \ge 1$) boundary Gram matrices, allowing $\operatorname{rawInterior}(p, 3, q, \psi \circ \mathrm{cast}_h)$ to determine the canonical gauge invariants and lock any $\varphi \in \operatorname{openBoundaryMPS}(3 + m)$ sharing that interior marginal to $z \cdot \psi$ with $\|z\| = 1$. The full proof is checked by the Lean kernel.
:::

The chart and principal locus refer to unnormalized density matrices. Their trace records the squared norm of the input amplitude. Openness and density describe the topology of the state family.

**Exact recovery with arbitrarily close marginal data.** The GHZ example uses the repeated bond matrices $E_{11}$ and $E_{22}$. The only nonzero amplitudes sit at the two constant words. Tracing out even one site multiplies the off-diagonal term by $\langle 1\mid 0\rangle=0$, so every proper subsystem sees the same mixture. Write $\sigma_n=(|0^n\rangle\langle 0^n|+|1^n\rangle\langle 1^n|)/2$.

::: {.theorem #thm-mps-ghz-identical-marginals title="Orthogonal GHZ States Have Identical Proper Marginals" lean="D5/S3/Quantum/TensorNetworks/OpenBoundaryMPSNoiseInstability.ghz_dark"}
For every $n\ge 1$, the two unit GHZ states $G_\pm=(|0^n\rangle\pm|1^n\rangle)/\sqrt{2}$ lie in the homogeneous open-boundary bond-dimension-$2$ MPS family. Their pure densities are at trace distance $1$. For every proper subset $S$ of the sites, each density has the same reduction to $S$ as $\sigma_n$.
:::

::: proof
Use the left boundary $(1,1)$ and the two right boundaries $(1,\pm1)^{\mathsf T}/\sqrt{2}$. Orthogonality gives trace distance $1$. In the partial trace, one omitted coordinate suffices to erase both cross terms. The full proof is checked by the Lean kernel.
:::

Let $\mathcal M_n^1$ be the unit-norm part of the same MPS family and let $U_R=\operatorname{actualPrincipalLocus}(m,R)$ for $n=3+m$. Define $V_R=\{\psi\in\mathcal M_n^1:c\psi\in U_R\text{ for some }c>0\}$. In the bond representation, multiplying the left boundary by $c$ multiplies the entire amplitude by $c$. The three-site marginal scales by $c^2$.

::: {.theorem #thm-mps-normalized-interior-recovery title="Exact Interior Recovery on a Dense Unit-Norm Locus" lean="D5/S3/Quantum/TensorNetworks/OpenBoundaryMPSNoiseInstability.normalized_interior_recovery"}
For every $m\ge 2$, there is a nonzero real polynomial $R$ in the prefix marginal coordinates with $U_R$ nonempty. The set $V_R$ is relatively open and dense in $\mathcal M_{3+m}^1$ and invariant under unit phases. For $\psi\in V_R$, any contiguous interior three-site block with $p,q\ge1$ and $p+q=m$, and any $\varphi$ in the full homogeneous open-boundary bond-dimension-$2$ MPS family, the two raw block marginals agree if and only if $\varphi=z\psi$ for some $|z|=1$.
:::

::: proof
Normalize the nonzero points of $U_R$ to obtain density. For openness, take the union over $c>0$ of the inverse images of $U_R$ under $\psi\mapsto c\psi$. Phase invariance comes from $U_R$. To apply [@thm-mps-generic-interior-recovery], scale both states by the same positive witness $c$, then divide out that factor. Equality of the raw marginals also forces the competitor to have unit norm, since the trace is its squared norm. The full proof is checked by the Lean kernel.
:::

Write $\mathcal R(\rho)$ for the real and imaginary entries of every proper reduced density matrix of $\rho$. Use the maximum absolute coordinate difference as the data distance. Write $\rho_\psi=|\psi\rangle\langle\psi|$ and let $D$ denote half the trace norm of a density difference.

::: {.theorem #thm-mps-no-uniform-recovery title="Orthogonal States Arbitrarily Close in Proper Marginal Data" lean="D5/S3/Quantum/TensorNetworks/OpenBoundaryMPSNoiseInstability.orthogonal_near_dark"}
Fix $m\in\mathbb N$ and a real polynomial $R$ in the prefix marginal coordinates for which $U_R$ is nonempty. Set $n=3+m$. For every $\varepsilon>0$, there are orthogonal $\psi,\varphi\in V_R$ with $D(\rho_\psi,\rho_\varphi)=1$. Both $\mathcal R(\rho_\psi)$ and $\mathcal R(\rho_\varphi)$ are within $\varepsilon$ of $\mathcal R(\sigma_n)$, and their mutual data distance is less than $\varepsilon$. There is an estimate at trace distance $1/2$ from each target. Every global density estimate $\widehat\rho$ satisfies
$$
\max\{D(\rho_\psi,\widehat\rho),D(\rho_\varphi,\widehat\rho)\}\ge \tfrac12 .
$$
:::

::: proof
Fix the common bond matrices and left boundary, and let $F$ send the right boundary $r\in\mathbb C^2$ to the chain amplitude. With $K=F^\dagger F$, the boundary $J\overline{Kr}$, where $J(x_1,x_2)=(-x_2,x_1)$, gives an exactly orthogonal amplitude. At the GHZ parameters, $K=I$ and this operation exchanges the two signs up to phase. Where $K$ is invertible, the operation covers every right boundary with the common parameters fixed. The two conditions of belonging to $U_R$ are therefore nonzero real polynomial conditions on the parameters. Their simultaneous nonvanishing locus is dense. Choose parameters on it near the GHZ pair and normalize. Continuity brings both data sets within $\varepsilon/2$ of the common datum. The trace-distance triangle inequality gives the bound for every estimate. The density midpoint attains the bound for both targets because each difference is half their density difference. The full proof is checked by the Lean kernel.
:::

For the locus in [@thm-mps-normalized-interior-recovery], exact inversion is unique up to phase, yet no uniform modulus of continuity controls global trace error from proper marginal errors. At any positive noise tolerance, the single observation $\mathcal R(\sigma_n)$ is compatible with two generic inputs at trace distance one. At fixed chain length, equivalence of norms on the finite marginal data space also gives arbitrarily small errors in the maximum of the individual marginal trace distances.

The two GHZ signs give the same proper-subsystem data. The computational-basis readouts of pairs can still tell us how much of the chain lies outside the two constant words. Let $n\ge2$ and set $C=\operatorname{span}\{|0^n\rangle,|1^n\rangle\}$. Give each pair of sites $i<j$ a weight $w_{ij}\ge0$, and write $e=\sum_{i<j}w_{ij}\Pr_\rho[X_i\ne X_j]$ for the observed disagreement. Here $X_i$ is the computational-basis bit. For two sites, the pair readout uses the whole system. Let $q$ be the probability of a nonconstant word and let $d_C(\rho)$ be the minimum trace distance to a density matrix supported on $C$. We use $D(\rho,\sigma)=\tfrac12\|\rho-\sigma\|_1$.

::: {.theorem #thm-ghz-pair-marginal-joint-range title="Exact Range of Pair Disagreement, Leakage and Trace Distance" lean="D5/S3/Quantum/TensorNetworks/GHZPairMarginalStability.disagreement_eq_pairMarginals D5/S3/Quantum/TensorNetworks/GHZPairMarginalStability.disagreement_eq_zero_iff D5/S3/Quantum/TensorNetworks/GHZPairMarginalStability.exists_cutExtrema D5/S3/Quantum/TensorNetworks/GHZPairMarginalStability.exists_nearestDistance D5/S3/Quantum/TensorNetworks/GHZPairMarginalStability.exact_joint_region"}
The weight of a cut is the sum of the weights across it. Let $m$ and $M$ be the least and greatest weights of nontrivial cuts. Over all $n$-qubit density matrices, the exact attainable region for the triple $(e,q,d_C(\rho))$ is

$$
0\le q\le1,\qquad mq\le e\le Mq,\qquad q\le d_C(\rho)\le\sqrt q.
$$

The states with $e=0$ are exactly those supported on words that agree at the endpoints of every positive-weight edge. If the positive-weight graph is connected, these are the density matrices supported on $C$.
:::

::: proof
Each word splits the sites into zeros and ones. Its weighted disagreement is the corresponding cut weight, so taking the mean gives $mq\le e\le Mq$. At zero disagreement every word with positive probability agrees on all positive-weight edges. Positivity makes the rows and columns of zero-probability words vanish. The test for membership in $C$ gives the distance lower bound $q$. For $0<q<1$, project a purification onto $C$ on the system factor and normalize. Its distance from the original purification is $\sqrt q$, and the partial trace can only decrease the distance. At $q=1$ the supports are orthogonal. For the converse with $q>0$, use the two extremal cuts to form a unit vector outside $C$ with mean cut weight $e/q$. Pair it with a constant word, with diagonal probabilities $1-q,q$ and real off-diagonal entry $\sqrt{d^2-q^2}$. The resulting two-dimensional density matrix is positive semidefinite. Compress every comparison state to that plane and send the omitted mass to the constant word. This gives the matching trace distance $d$. At $q=0$ take a constant word.

The full proof is checked by the Lean kernel.
:::

::: {.corollary #cor-ghz-pair-marginal-budget title="Sharp Error Bounds under a Disagreement Budget" lean="D5/S3/Quantum/TensorNetworks/GHZPairMarginalStability.sharp_budget"}
Suppose $e\le\varepsilon$ with $\varepsilon\ge0$. If $m>0$, set $p=\min(1,\varepsilon/m)$. If $m=0$, set $p=1$. Then $q\le p$ and $d_C(\rho)\le\sqrt p$. One density matrix attains both bounds simultaneously.
:::

::: proof
The minimum cut weight bounds the leakage allowed by the budget. The joint region gives simultaneous equality at $(e,q,d)=(mp,p,\sqrt p)$. The two-dimensional density block then has determinant $p-d^2=0$ and rank one. It is the coherent superposition of a minimum-cut word and a constant word with probabilities $p$ and $1-p$.

The full proof is checked by the Lean kernel.
:::

The bound controls distance to a support subspace. Within that subspace, the GHZ example above shows the remaining ambiguity in the relative phase from proper marginals.

Across the width-three bridge network and one-dimensional homogeneous bond-dimension-$2$ open-boundary MPS chains, we have seen how cuts and marginal data constrain a network: under the ordered cone hypotheses, the bridge has maximal attainable rank $\min(ad, bc)$ ([@thm-bridge-quantum-maxflow-mincut]); on the observable chart, an unnormalized three-site prefix marginal determines the pure MPS state up to a single global unit phase ([@thm-mps-observable-phase-recovery]), while for chain lengths at least $5$ the same recovery holds on the principal locus from any contiguous interior three-site unnormalized marginal ([@thm-mps-generic-interior-recovery]). The recovery locus contains orthogonal pairs with arbitrarily close proper marginal data ([@thm-mps-no-uniform-recovery]). Rank saturation does not guarantee entropy saturation, as [@ex-bridge-two-five-flat-spectrum] shows exactly. Assuming in the model considered next that entanglement entropy has reached the bound given by the logarithm of the cut capacity remains a separate scenario assumption, and is not equivalent to thermal equilibrium. We now turn to circuit depth and gate count: what rigorous limits constrain them, and where do those results end and conjectures about holographic complexity begin? See [Chapter 20](ch20-complexity-and-spacetime.md), the closing chapter of Part V.

::: {.viz src="layered-network-cut" height="560"}
The full laboratory of the layered network and its cut: drag one or two intervals along the boundary and watch the magenta minimal cut thread through the network, counting the bonds it severs. The network is a schematic model and the counts are computed by the page; the RT formula and the MERA analogy are literature results, not formalized in this book, and green is reserved for [@prop-bridge-flow-cut-bound].
:::
