# P.3 Signed Fourier records and address dereferencing {#sec-ch38-s01-s03-signed-fourier-records}

**Signed overlaps: from address profiles to ordered complex coefficient certificates.** The preceding physical-profiles discussion used four real coordinates to describe address distinguishability for $q(v)\in[0,1]$. We now retain the actual loaded labels and use three complex Fourier coordinates, extending the local overlap parameter to the closed interval $[-1/2,1]$. We study complex superpositions of these records, membership of the vacuum in their synthesis range, and an ordered kernel list given by a specified recursion. Both endpoints are essential.

We retain from [@def-ch38-profile-routers] the labels $Q=\{W,0,1\}$, head-first addresses $A_0=\{()\}$ and $A_{n+1}=\operatorname{Bool}\times A_n$, and internal router positions $I_0=\varnothing$ and $I_{n+1}=\{\mathrm{root}\}\sqcup(\operatorname{Bool}\times I_n)$, where child position $(b,v)$ uses $b=0,1$ for left and right (when used as labels, $0,1$ denote the corresponding encoded labels in $Q$).

As before, let $L_n=\operatorname{load}(n,n)$ and let $T$ project a system configuration to its tree, writing $\lambda_{a,\beta}(v)=\bigl(T(L_n(\operatorname{loading}(n,a,\beta,0)))\bigr)_v$ for the actual router labels after complete sequential loading (including the $W$ labels off the selected path). Although these labels are independent of the external bus, we retain arbitrary $\beta\in Q$ throughout, including the waiting label $W$.

::: {.definition #def-ch38-signed-fourier-records title="Three Fourier Coordinates and Complex Coefficient Spaces" lean="D5/S3/Quantum/Routing/HannSignedCertificate.omega D5/S3/Quantum/Routing/HannSignedCertificate.labelIndex D5/S3/Quantum/Routing/HannSignedCertificate.localRecord D5/S3/Quantum/Routing/HannSignedCertificate.Environment D5/S3/Quantum/Routing/HannSignedCertificate.Coeff"}
Set $\omega=\exp(2\pi\mathrm i/3)$ and $j(W)=0$, $j(0)=1$, $j(1)=2$, with integer exponents. For $r\in[-1/2,1]$ and $s\in Q$, define

$$
f_{r,s}=\left(
\sqrt{\frac{1+2r}{3}},\quad
\sqrt{\frac{1-r}{3}}\,\omega^{j(s)},\quad
\sqrt{\frac{1-r}{3}}\,\omega^{-j(s)}
\right)\in\mathbb C^3.
$$

The three coordinates are indexed in order by $\{0,1,2\}$; every square root is the nonnegative real square root, and the record coordinates are generally complex. Write the environment index set and complex coefficient space as

$$
\mathcal F_n=I_n\to\{0,1,2\},\qquad
\mathcal C_n=A_n\to\mathbb C.
$$

The record space is $\mathcal F_n\to\mathbb C$; we distinguish $\mathcal F_n$ from the four-coordinate environment index set $\mathcal E_n$ above.
:::

::: {.definition #def-ch38-signed-synthesis title="Common Subtree Restrictions, Actual Records, and Synthesis" lean="D5/S3/Quantum/Routing/HannSignedCertificate.restrict D5/S3/Quantum/Routing/HannSignedCertificate.childEnvironment D5/S3/Quantum/Routing/HannSignedCertificate.record D5/S3/Quantum/Routing/HannSignedCertificate.vacuumRecord D5/S3/Quantum/Routing/HannSignedCertificate.synthesis D5/S3/Quantum/Routing/HannSignedCertificate.embed"}
Fix one arbitrary heterogeneous real assignment $q:I_n\to\mathbb R$, with $-1/2\le q(v)\le1$ at every position. For arbitrary $a\in A_n$, $\beta\in Q$, and $e\in\mathcal F_n$, define the actual record, the all-wait vacuum record, and the complex linear synthesis map by

$$
\begin{aligned}
\widehat R_{n,q,\beta,a}(e)
&=\prod_{v\in I_n}f_{q(v),\lambda_{a,\beta}(v)}(e(v)),\\
V_{n,q}(e)&=\prod_{v\in I_n}f_{q(v),W}(e(v)),\\
(S_{n,q,\beta}x)(e)
&=\sum_{a\in A_n}x(a)\widehat R_{n,q,\beta,a}(e),
\qquad x\in\mathcal C_n.
\end{aligned}
$$

At depth $n+1$, the root parameter is $r=q(\mathrm{root})$, and for $b\in\{0,1\}$ the child assignment and environment coordinates are given by the restrictions $q_b(v)=q(b,v)$ and $e_b(v)=e(b,v)$. Each further descent takes the same restriction, so every input at every prefix comes from the same $q$. Tensor coordinates below follow the order root, left subtree, right subtree.

Define zero extension $J_b:\mathcal C_n\to\mathcal C_{n+1}$ by

$$
(J_bx)(c,a)=
\begin{cases}x(a),&c=b,\\0,&c\ne b.\end{cases}
$$

At depth $0$ there are no routers, and both $A_0$ and $\mathcal F_0$ have one element. Every empty product is $1$, so both the actual record and the vacuum record are the unit function, and $S_{0,q,\beta}x=x(())$.
:::

::: {.definition #def-ch38-signed-recursion title="The Prescribed Recursion for Dimension Data, an Ordered Kernel List, and a Preferred Vacuum Representative" lean="D5/S3/Quantum/Routing/HannSignedCertificate.Output D5/S3/Quantum/Routing/HannSignedCertificate.Output.flag D5/S3/Quantum/Routing/HannSignedCertificate.inherited D5/S3/Quantum/Routing/HannSignedCertificate.step D5/S3/Quantum/Routing/HannSignedCertificate.outputs"}
The recursive output $(d,K,U)$ comprises a dimension $d\in\mathbb N$, an ordered list $K$ of vectors in $\mathcal C_n$, and an optional vacuum representative $U\in\mathcal C_n\sqcup\{\varnothing\}$. The Boolean flag $t$ is true when $U$ gives a representative $u\in\mathcal C_n$ and false when $U=\varnothing$. The rules select a representative $U$ without claiming uniqueness; the list $K$ is also distinct from the scalar kernel function of the homogeneous case.

At the leaf (depth $0$), the output is

$$
d=1,\qquad K=[],\qquad
U=\delta_{()},\qquad t=\mathrm{true},
\qquad \delta_{()}(())=1.
$$

At depth $n+1$, first recurse on $q_0,q_1$ to obtain $(d_0,K_0,U_0,t_0)$ and $(d_1,K_1,U_1,t_1)$. Set

$$
H=\operatorname{map}(J_0,K_0)\mathbin{+\!+}\operatorname{map}(J_1,K_1),
$$

where $+\!+$ denotes order-preserving list concatenation. The root parameter $r=q(\mathrm{root})\in[-1/2,1]$ determines

$$
d=\begin{cases}
d_0+d_1,&r<1,\\
d_0+d_1-\mathbf 1_{t_0\land t_1},&r=1.
\end{cases}
$$

The indicator $\mathbf 1_{t_0\land t_1}$ is $1$ when both child flags are true and $0$ otherwise; below, $2^n-d$ uses truncated natural subtraction $\max(a-b,0)$. The ordered-list rule is

$$
K=\begin{cases}
H\mathbin{+\!+}[J_0u_0-J_1u_1],
&r=1,\ U_0=u_0,\ U_1=u_1,\\
H,&\text{otherwise},
\end{cases}
$$

appending this single difference vector at the end only at the upper endpoint when both child vacuum representatives exist, with no elimination, reordering, rescaling, or deduplication. All branches for the representative and flag are

$$
\begin{array}{c|c|c}
\text{root parameter and child condition}&U&t\\ \hline
r=-1/2,\ U_0=u_0,\ U_1=u_1
&-J_0u_0-J_1u_1&\mathrm{true}\\
r=-1/2,\ \text{at least one child representative is absent}
&\varnothing&\mathrm{false}\\
-1/2<r<1&\varnothing&\mathrm{false}\\
r=1,\ U_0=u_0
&J_0u_0&\mathrm{true}\\
r=1,\ U_0=\varnothing,\ U_1=u_1
&J_1u_1&\mathrm{true}\\
r=1,\ U_0=U_1=\varnothing
&\varnothing&\mathrm{false}
\end{array}
$$

Consequently, $t=t_0\land t_1$ at the lower endpoint, $t=\mathrm{false}$ in the interior, and $t=t_0\lor t_1$ at the upper endpoint (with the left representative preferred when both exist, and both minus signs required at the lower endpoint). Each child output has $d_b>0$, so subtracting $1$ at the upper endpoint never underflows.
:::

::: {.definition #def-ch38-signed-gram-orientations title="Standard and Density Orientations of the Complex Gram Matrix" lean="D5/S3/Quantum/Routing/HannSignedCertificate.recordMatrix D5/S3/Quantum/Routing/HannSignedCertificate.standardGram D5/S3/Quantum/Routing/HannSignedCertificate.densityGram"}
Fix $n,q,\beta$ and suppress these subscripts on records and maps. Matrix $M$ has environment rows and address columns: $M(e,a)=\widehat R_a(e)$, so $Mx=Sx$. Define

$$
\begin{aligned}
G^{\mathrm{std}}&=M^{\mathrm H}M,\\
G^{\mathrm{std}}(a,b)&=\sum_{e\in\mathcal F_n}\overline{\widehat R_a(e)}\,\widehat R_b(e),\\
G^{\mathrm{den}}(a,b)&=\sum_{e\in\mathcal F_n}\widehat R_a(e)\,\overline{\widehat R_b(e)}.
\end{aligned}
$$

Here $M^{\mathrm H}$ is the conjugate transpose. In general these two orientations are entrywise conjugates. Below, a product of real local overlaps proves their equality in this setting; only then do we apply the standard Gram kernel and rank identities to the density orientation.
:::

::: {.theorem #thm-ch38-signed-coefficient-event title="The Complete Signed Coefficient and Gram Certificate for Actual Loaded Records" lean="D5/S3/Quantum/Routing/HannSignedCertificate.signed_event"}
For every natural depth $n\ge0$ and every real assignment $q:I_n\to\mathbb R$, assume

$$
\forall v\in I_n,\qquad -\frac12\le q(v)\le1.
$$

For every external qutrit bus label $\beta\in Q$, take the actual records and the prescribed recursive output $(d,K,U,t)$ above, with $m=|K|$ and ordered entries $K_0,\dots,K_{m-1}$. The following assertions hold simultaneously.

1. The complex dimension of the synthesis range is $\dim_{\mathbb C}\operatorname{range}S=d$.
2. The ordered kernel list has length $|K|=2^n-d$ (using truncated natural subtraction).
3. Vacuum membership holds in both directions: $V_{n,q}\in\operatorname{range}S\ \Longleftrightarrow\ t=\mathrm{true}$. In particular, $t=\mathrm{false}$ (equivalently $U=\varnothing$) means that the vacuum does not belong to the synthesis range.
4. Whenever $U$ gives a representative $u\in\mathcal C_n$, $Su=V_{n,q}$.
5. For every complex coefficient vector $x\in\mathcal C_n$,

   $$
   Sx=0\quad\Longleftrightarrow\quad
   \exists!\,\alpha_0,\dots,\alpha_{m-1}\in\mathbb C,\qquad
   x=\sum_{i=0}^{m-1}\alpha_i K_i.
   $$

   Uniqueness applies across all complex coefficients indexed by this ordered list.
6. For all $a,b\in A_n$, the standard Gram entry is determined by the actual loaded labels:

   $$
   G^{\mathrm{std}}(a,b)=
   \left(\prod_{v\in I_n}
   \begin{cases}
   1,&\lambda_{a,\beta}(v)=\lambda_{b,\beta}(v),\\
   q(v),&\lambda_{a,\beta}(v)\ne\lambda_{b,\beta}(v)
   \end{cases}\right)\in\mathbb R\subset\mathbb C.
   $$

7. The density and standard orientations agree: $G^{\mathrm{den}}=G^{\mathrm{std}}$.
8. As linear maps on the complex address coefficient space $\mathcal C_n$, $\ker(G^{\mathrm{den}}\cdot)=\ker S$.
9. The density-orientation matrix has complex rank $\operatorname{rank}_{\mathbb C}G^{\mathrm{den}}=d$.
:::

::: proof
Proceed by induction on the actual tree, always restricting the same assignment $q$. From $\omega^3=1$ and $1+\omega+\omega^2=0$ follow the endpoint identities $f_{1,s}=f_{1,W}$ and $f_{-1/2,W}=-f_{-1/2,0}-f_{-1/2,1}$. At depth $n+1$, records and vacuum factor in root–left–right order as $Sx=f_{r,0}\otimes(S_0x_0)\otimes V_1+f_{r,1}\otimes V_0\otimes(S_1x_1)$ and $V_{n+1,q}=f_{r,W}\otimes V_0\otimes V_1$; choosing coordinate $1$ at nodes with $q(v)=-1/2$ and coordinate $0$ elsewhere produces a nonvanishing vacuum coordinate, enabling factor cancellation in subtree equations.

Treat kernel and vacuum together via $Sx=cV_{n+1,q}$ ($c\in\mathbb C$). When $r<1$, local coordinates $1,2$ force $S_0x_0=-cV_0$ and $S_1x_1=-cV_1$, while coordinate $0$ forces $c=0$ if $r\ne-1/2$; thus the inherited list $H$ spans the full kernel ($c=0$), and vacuum membership ($c=1$) occurs only at $r=-1/2$ with both child representatives present (realized by $-J_0u_0-J_1u_1$). When $r=1$, the three local records coincide and the equation reduces to $S_0x_0=zV_0$, $S_1x_1=(c-z)V_1$, with $z$ or $c-z$ forced to zero if the corresponding child lacks a vacuum preimage; hence $c=1$ holds iff $t_0\lor t_1$ (validating left preference), while $c=0$ appends $z(J_0u_0-J_1u_1)$ when both representatives exist, remaining complex linearly independent because applying $S_0$ to the left component annihilates $H$ while returning $V_0\ne0$ on the difference vector. Combining the leaf base case with rank–nullity gives assertions 1–5.

Finally, across $[-1/2,1]$, the local inner product $\sum_{i=0}^2\overline{f_{r,s}(i)}\,f_{r,t}(i)$ equals $1$ for $s=t$ and $r$ for $s\ne t$; interchanging finite sums and products writes $G^{\mathrm{std}}(a,b)$ as a product of real overlaps, yielding $G^{\mathrm{den}}=\overline{G^{\mathrm{std}}}=G^{\mathrm{std}}$ and, via $G^{\mathrm{std}}=M^{\mathrm H}M$, assertions 8–9. The full proof is checked by the Lean kernel.
:::

Depth zero is fully included: $d=1$, $K=[]$, $t=\mathrm{true}$, $S$ is the one-dimensional identity, $V=1$, and both Gram matrices are $(1)$ with rank $1$ (the empty sum expands to the zero vector). At any deeper prefix, successively restricting the original $q$ to that subtree gives another instance of the same statement without positive-depth, homogeneous-parameter, or Boolean-bus assumptions. The lower endpoint changes vacuum membership without appending a kernel vector; the upper endpoint appends one kernel vector and subtracts one dimension only when both child vacua can be synthesized.

The connection to physical profiles passes through overlaps. On the common range $q(v)\in[0,1]$, the preceding four-coordinate real records $\sqrt{q(v)}e_*+\sqrt{1-q(v)}e_s$ also have local overlap $1$ for equal labels and $q(v)$ for distinct labels, so their actual loaded-record Gram entries equal the corresponding real product here. The two constructions have different environments and coordinates; this comparison neither identifies their coordinates nor extends the preceding physical output conclusions directly to the signed interval.

The kernel in this theorem is throughout the kernel of synthesis on complex address coefficients. No signed-interval theorem for noisy output or post-loading continuation is supplied here, nor a kernel on a Schur operator space, a Choi rank, or a claim about computational efficiency or hardware performance; nor does it add proof to the subsequent ontology and observer interpretive model.

::: {.theorem #thm-ch38-hann-uniform-original-section title="Uniform original-leaf sections for the actual signed Hann records" lean="D5/S3/Quantum/Routing/HannUniformSection.binary_conformal_kernel D5/S3/Quantum/Routing/HannUniformSection.zero_certificate D5/S3/Quantum/Routing/HannUniformSection.uniform_section"}
Fix a finite depth $n$, a heterogeneous router assignment $q : I_n \to \mathbb{R}$, and an external qutrit bus $\beta\in Q$, with

$$
-\frac12 \le q(v) \le 1
$$

for every router node $v$. Define the real section $\mathcal S(n,q,\beta)$ as the set of real numbers $z$ for which there exists a probability distribution $p$ on the original leaf addresses $a\in A_n$ ($p(a)\ge0$, $\sum_a p(a)=1$) such that the actual signed Hann records synthesize to a real multiple of the vacuum record:

$$
\sum_{a\in A_n} p(a)\,\widehat R_{n,q,\beta,a}
= z\,V_{n,q}.
$$

Then all of the following hold.

1. For every kernel vector of the nodewise real linear constraints (made of original leaf coordinates and node coordinates) whose leaf coordinates are nonnegative and not all zero, there is a same-kernel certificate whose leaf coordinates are not all zero and are $0$ or $1$ and whose node coordinates are $0$, $1$, or $-1$; its nonzero leaf coordinates stay inside the original positive support, its nonzero node coordinates keep the original node signs, and its root coordinate has the same sign as the original root coordinate (including zero).
2. If one such probability distribution $p$ realizes $z=0$, there is a nonempty subset $S$ of original leaves, every one of whose probabilities is strictly positive, such that
   $$
   \sum_{a\in S}\widehat R_{n,q,\beta,a}=0.
   $$
   Thus zero may be an interior point of the section; it need not be an endpoint.
3. $\mathcal S(n,q,\beta)$ is either empty or a closed interval $[l,r]$, and both endpoints are attained by uniform distributions on original leaves. More precisely, for each endpoint there are a nonempty finite subset $S\subseteq A_n$ and $e\in\{-1,0,1\}$ such that
   $$
   \sum_{a\in S}\widehat R_{n,q,\beta,a}=e\,V_{n,q},
   \qquad z=\frac{e}{|S|},
   $$
   with $1\le |S|\le 2^n$; the two endpoints may use different subsets.

This is a theorem about the finite-depth real probability model of the stated signed Hann records. It does not interpret signed records as physical quantum channels, and it supplies no hardware, algorithmic-complexity, or running-time claim; nor does every feasible probability distribution become uniform. The full proof is checked by the Lean kernel.
:::

Viewed alongside [@rem-ch38-qram-page-wootters-literature] and [§36.2](ch38-s01-static-qram.md), separating the dynamic pointer register from the static memory array immediately yields two structural interpretive-model consequences:

1. **Why the Global Memory Array Is Timelessly $P = NP$ While Any Finite Pointer Must Step Sequentially via `ptr++`**:
   On the ontological memory side, the entire array $\bigl\{\lvert\Phi(x)\rangle_{\mathrm{mem}}\bigr\}_{x \in \mathbb{Z}^6}$ is already laid out simultaneously across every lattice address in an order-independent, $P = NP$-like static crystal (the name $P = NP$ is borrowed here; see §36.5; [Chapter 25](ch29-timeless-causality-and-gram-space.md) [@thm-ch29-gram-rigidity-and-pell] and [Chapter 26](ch30-fields-lines-eth-and-navier-stokes.md)). Yet every physical observer pointer inside the crystal is bounded by a finite register bit-width and a finite memory window $M < \infty$, facing the open finite-observer complexity firewall under standard computation ([@conj-p-neq-np]), and must advance step by step via `ptr++` along causally compatible addresses without degenerate lockup (local Gram elliptope volume conditions are recorded in [§25.1.4](ch29-s03-timeless-gram-causality.md#sec-coda-finite-observer-time-field) [@thm-ch29-gram-rigidity-and-pell]). **What mortals experience as "the passage of time" is simply the scan frame rate of `ptr++` stepping across an unmoving crystal.**

2. **Why "Observation via Known Data" Manifests Locally as Decoherence**:
   In the pointer-addressing model, an observer's already-committed historical data acts as a locked high-order virtual-address **bitmask**. Executing a dereference `*ptr` couples the address register reversibly to the target memory cell via a controlled address-copy unitary $U_{\mathrm{copy}}$. Expand the explicit $4 \times 4$ block matrix ledger by hand: take two single-qubit target states $\rho = \begin{pmatrix} p & c \\ \bar{c} & 1-p \end{pmatrix}$ and $\sigma = \begin{pmatrix} p & c' \\ \bar{c}' & 1-p \end{pmatrix}$ sharing identical diagonal populations $p, 1-p$ but distinct off-diagonal coherence $c \neq c'$, paired with the blank address-record projector $E_{00} = \lvert 0\rangle\langle 0\rvert$ (where $E_{ab} := \lvert a\rangle\langle b\rvert$ for $a, b \in \{0, 1\}$). Under the controlled address-flip permutation $U_{\mathrm{copy}} = E_{00} \otimes I_2 + E_{11} \otimes \sigma_x$, the blank embedding and address-tagged joint state read explicitly:

   $$
   B(\rho) \;=\; \begin{pmatrix} p E_{00} & c E_{00} \\ \bar{c} E_{00} & (1-p) E_{00} \end{pmatrix}, \qquad
   R_{\mathrm{addr}}(\rho) \;=\; U_{\mathrm{copy}} B(\rho) U_{\mathrm{copy}}^\dagger \;=\; \begin{pmatrix} p E_{00} & c E_{01} \\ \bar{c} E_{10} & (1-p) E_{11} \end{pmatrix}.
   $$

   On the right, not a shred of the off-diagonal coherence amplitude $c$ has vanished—it has merely shifted from the diagonal record block $E_{00}$ onto the off-diagonal cross-block $E_{01}$! Globally, $R_{\mathrm{addr}}(\rho) \neq R_{\mathrm{addr}}(\sigma)$ remain strictly distinct; yet the moment the local readout ignores the address-record register in its $90^\circ$ orthogonal blind zone (tracing over the second factor via $\operatorname{Tr}_{\mathrm{env}}(E_{ab}) = \delta_{ab}$), the cross-blocks $\operatorname{Tr}_{\mathrm{env}}(E_{01}) = \operatorname{Tr}_{\mathrm{env}}(E_{10}) = 0$ drop out and both local readouts collapse to the identical diagonal matrix $\operatorname{diag}(p, 1-p)$!

This exact mechanism—reversible address-tag writing, reduced marginal coincidence, impossibility of local decoding, and lossless global adjoint reversal—is established by the formal theorem below:

::: {.theorem #thm-ch38-copied-address-dereference-and-access-defect title="Copied-Address Dereferencing, Marginal Coincidence, and Canonical Record Access Defect" lean="D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.reduced_irreversibility_is_canonical_record_access_defect"}
Let $\rho, \sigma \in M_2(\mathbb{C})$ be any two single-qubit matrices with identical diagonal populations ($\rho_{00} = \sigma_{00}$ and $\rho_{11} = \sigma_{11}$) and distinct off-diagonal coherence ($\exists i \neq j,\; \rho_{ij} \neq \sigma_{ij}$). Inside the joint space $M_2(\mathbb{C}) \otimes M_2(\mathbb{C}) \cong M_4(\mathbb{C})$, let $U_{\mathrm{copy}}$ denote the controlled address-copy permutation matrix, write $B(\tau) := \tau \otimes E_{00}$ for the blank-record joint embedding, write $R_{\mathrm{addr}}(\tau)$ for the canonical address-tagged joint state (equal to the prior controlled record state by [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior)), and let $\operatorname{Tr}_{\mathrm{env}}$ denote the partial trace over the address record. Then $U_{\mathrm{copy}} \in U(4)$ is unitary, and all three statements below hold simultaneously:

1. **Forward Unitary Address Tagging and Global Distinctness**: Controlled address copying maps both blank-record inputs reversibly to their canonical address-tagged joint states, which remain strictly distinct globally:

   $$
   U_{\mathrm{copy}} B(\rho) U_{\mathrm{copy}}^\dagger = R_{\mathrm{addr}}(\rho), \quad U_{\mathrm{copy}} B(\sigma) U_{\mathrm{copy}}^\dagger = R_{\mathrm{addr}}(\sigma), \quad R_{\mathrm{addr}}(\rho) \neq R_{\mathrm{addr}}(\sigma);
   $$

2. **Reduced Marginal Coincidence and Impossibility of Local Decoding**: Tracing out the address record yields identical reduced states, so no reduced-state decoder $\mathcal{R} : M_2(\mathbb{C}) \to M_4(\mathbb{C})$ can recover both joint records from the local dereferenced readout alone:

   $$
   \operatorname{Tr}_{\mathrm{env}}\bigl(R_{\mathrm{addr}}(\rho)\bigr) = \operatorname{Tr}_{\mathrm{env}}\bigl(R_{\mathrm{addr}}(\sigma)\bigr),
   $$

   $$
   \neg\,\exists\,\mathcal{R} : M_2(\mathbb{C}) \to M_4(\mathbb{C}), \quad \mathcal{R}\bigl(\operatorname{Tr}_{\mathrm{env}}(R_{\mathrm{addr}}(\rho))\bigr) = R_{\mathrm{addr}}(\rho) \;\land\; \mathcal{R}\bigl(\operatorname{Tr}_{\mathrm{env}}(R_{\mathrm{addr}}(\sigma))\bigr) = R_{\mathrm{addr}}(\sigma);
   $$

3. **Lossless Global Adjoint Restoration Under Retained Record Access**: Retaining coherent access to the address record restores both blank-record inputs without loss under the adjoint coupling $U_{\mathrm{copy}}^\dagger$:

   $$
   U_{\mathrm{copy}}^\dagger R_{\mathrm{addr}}(\rho) U_{\mathrm{copy}} = B(\rho), \qquad U_{\mathrm{copy}}^\dagger R_{\mathrm{addr}}(\sigma) U_{\mathrm{copy}} = B(\sigma).
   $$
:::

::: proof
Block matrix evaluation verifies $U_{\mathrm{copy}} \in U(4)$ and the forward identities $U_{\mathrm{copy}} B(\tau) U_{\mathrm{copy}}^\dagger = R_{\mathrm{addr}}(\tau)$, with [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior) identifying the canonical copied-address record entrywise with the explicit controlled-copy joint matrix. Because $\exists i \neq j,\; \rho_{ij} \neq \sigma_{ij}$, the off-diagonal address-tagged blocks differ, proving $R_{\mathrm{addr}}(\rho) \neq R_{\mathrm{addr}}(\sigma)$. Tracing over the second factor drops the mismatched off-diagonal address blocks and retains only the equal diagonal entries, yielding $\operatorname{Tr}_{\mathrm{env}}(R_{\mathrm{addr}}(\rho)) = \operatorname{Tr}_{\mathrm{env}}(R_{\mathrm{addr}}(\sigma))$ and ruling out any single-valued local recovery map $\mathcal{R}$. Finally, unitarity $U_{\mathrm{copy}}^\dagger U_{\mathrm{copy}} = I$ restores $B(\rho)$ and $B(\sigma)$ under adjoint evolution. The full proof is checked by the Lean kernel.
:::

[@thm-ch38-copied-address-dereference-and-access-defect] dispels, in this interpretive model, the metaphysical fog around "mysterious wave-packet collapse" once and for all (it is a minimal two-qubit instance of decoherence and does not resolve the measurement problem of why a single outcome occurs): **dereferencing `*ptr` never destroys a single bit of coherence inside the universe's ontological memory; apparent local irreversibility arises solely because a bounded pointer reads out one masked address branch while leaving the complementary orthogonal branches outside its local register access!**
