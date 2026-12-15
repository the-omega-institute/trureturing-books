# Chapter 2 Eliminating the Third Point C: Self-Referential Basis and Inner-Product Projection

> *"In truth, point $C$ is not a given input, but the projection of a compatibility point — for a single definite quantum state can determine only a line, whereas it takes a family of quantum states to correspond to an area."*

At the close of [Chapter 1](ch01-measurement.md), we liberated the single qubit from complex column vectors with two components (four real coordinates) and restored it to what it truly is: a real unit arrow $\vv{a}$ on the two-sphere $S^2 \subset \mathbb{R}^3$. Now we confront the central quantitative law of quantum mechanics: when a prepared state $\vv{a}$ meets a probing direction $\vv{b}$, why does the detector report agreement with probability equal to the squared cosine of the Hilbert-space half-angle $\cos^2(\theta/2)$ — or equivalently $\frac{1 + \cos\theta}{2}$ on the Bloch sphere?

In conventional textbooks, Born's rule ($p = |\langle\phi\mid\psi\rangle|^2$) arrives like a tablet carried down from the mountain: an independent statistical postulate bolted onto linear algebra because "experiments happen to match the modulus squared." In this chapter we take Occam's razor to the redundant "third point $C$" and show that Born's rule is no external patch — it is the **canonical basis-free trace pairing induced by pairwise inner-product projection and Pythagorean norm conservation** (with [@thm-born-probability-skeleton] establishing **sufficiency** of the trace pairing for the probability axioms, while **uniqueness** under effect additivity is given in finite dimension by [@thm-busch-effect-density] at the end of the chapter; finite-complex projection uniqueness for $N\ge3$ is [@thm-gleason-finite-projection], and broader scopes are delineated in [@rem-gleason-literature]).

::: {.figure src="ch02-overview"}
**Figure 2.** The chapter at a glance. Panel I: the grey dashed external vertical axis $C$ is struck out; the cyan arrow $A$ is its own axis, and the amber arrow $B$ is a single angle $\theta$ away from it. Panel II: the perpendicular from the amber $\vv{b}$ onto the cyan line of $\vv{a}$ lands at the foot $C$; the thick cyan segment is the shadow $\vv{c}$ and the dashed magenta segment is the perpendicular remainder. Panel III: $\lvert 0\rangle$ and $\lvert 1\rangle$, $180^\circ$ apart on the Bloch sphere, are only $90^\circ$ apart in Hilbert space.
:::

## 2.1 The Measurement Basis Under Occam's Razor {#sec-ch02-1}

Why do calculations of transition probabilities between two arbitrary states feel so clunky to beginners? Because habit bows before the idol of an **external third point $C$**: students first pick an arbitrary laboratory basis $C = \{\lvert 0\rangle, \lvert 1\rangle\}$ unrelated to the problem, expand state $A$ relative to $C$ via some unitary $U_A\lvert 0\rangle$, expand probe $B$ relative to $C$ via another unitary $U_B\lvert 0\rangle$, and finally multiply the two coordinate matrices back together as $U_B^* U_A$. That is like measuring the angle between two pencils lying on your desk by first surveying the latitude and longitude of each pencil relative to the Greenwich Royal Observatory!

Raise Occam's razor and **cut out the third point $C$**.

Compare the two routes on a concrete classroom calculation. Suppose two arrows lie on the same meridian of the sphere: state $A$ tilted at $\theta_A = 60^\circ$ from the laboratory ceiling, and probe $B$ tilted at $\theta_B = 120^\circ$ from the laboratory ceiling.

::: {.figure src="ch02-cut-c"}
**The same pair of arrows: two angles, or one.** On the left, the grey dashed ceiling $Z$ plays the third point $C$: the cyan $A$ is $60^\circ$ from it and the amber $B$ is $120^\circ$ from it, and both angles must be turned into coordinates and multiplied out. On the right, the ceiling is gone and the cyan $A$ is its own axis: $B$ is a single angle $\theta = 60^\circ$ away, giving the weight $\cos^2 30^\circ = \frac{3}{4}$, the same number as on the left.
:::

- **The redundant Point-$C$ coordinate detour**: Treating the ceiling as an external $Z$ axis, you first write $\lvert\psi_A\rangle = \binom{\cos 30^\circ}{\sin 30^\circ} = \binom{\sqrt{3}/2}{1/2}$, next write $\lvert\psi_B\rangle = \binom{\cos 60^\circ}{\sin 60^\circ} = \binom{1/2}{\sqrt{3}/2}$, multiply four components to get $\langle\psi_B\mid\psi_A\rangle = \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} = \frac{\sqrt{3}}{2}$, and square to obtain $\frac{3}{4}$ — and if azimuthal angles $\phi_A, \phi_B$ are nonzero as well, eight trigonometric products and complex exponentials flood the page!
- **The zero-redundancy self-referential shortcut**: What does the ceiling have to do with these two arrows? When only a known premise state $A$ and a target state $B$ exist, what deserves to serve as the principal axis? **State $A$ itself!** Align your zero-degree reference directly along $A$; then $B$ sits at the single intrinsic angle $\theta = 120^\circ - 60^\circ = 60^\circ$, and half a second of mental arithmetic gives $\cos^2(60^\circ/2) = \cos^2 30^\circ = \frac{3}{4}$!

In finite-dimensional matrix algebra, which operation natively erases every trace of an external basis $C$? Literally the **matrix trace** ($\Tr X = \sum_i X_{ii}$). By cyclicity, $\Tr(U^{-1} X U) = \Tr(X U U^{-1}) = \Tr(X)$ for every invertible basis change $U$: twist the external scaffolding $C$ however you please, and the trace pairing $\Tr(\rho P)$ between a state $\rho$ and a projector $P$ never flickers! Zero-redundancy comparison between $\rho$ and $P$ is therefore naturally expressed via the canonical basis-free trace pairing.

::: {.viz src="pairwise-shutter" preset="turn" height="500"}
**Turn both arrows together and the weight stays put.** The cyan $A$ and the amber $B$ are the pair of the worked example above, one angle $\theta = 60^\circ$ apart; the dashed cyan line is the weight $\frac{3}{4}$, and the thin curve is the share of passes $k/N$ against the number of shots (log scale), jumpy at first and closing in on the line as the shots add up. Before each shot $A$ and $B$ turn a little together about the violet axis; the dashed paths are where the tips have been, and the grey dashed arrows are the pair as it started. The angle stays $60^\circ$, and with the same random numbers the counted curve is exactly the one the pair gives without turning. A sampling demonstration; for the weight see [@thm-rank-one-born-pairing].
:::

::: {.definition #def-born-probability title="Finite-Dimensional Born Trace Weight" lean="D5/S3/Quantum/FiniteDimensional.bornProbability"}
Let $n$ be a finite index type. For any complex square matrices $\rho, P \in M_n(\mathbb{C})$, the **Born trace weight** assigned by $\rho$ to $P$ (`bornProbability rho P` in Lean) is the trace of their matrix product:

$$
\operatorname{bornProbability}(\rho, P) = \Tr(\rho P) \in \mathbb{C}.
$$
:::

At the level of [@def-born-probability], $\Tr(\rho P)$ has codomain $\mathbb{C}$. Why does it automatically shed its imaginary part and land in $[0, 1]$ as an additive, normalized real probability whenever $\rho$ is a valid density state (positive semidefinite of trace $1$) and $P$ is a valid yes/no shutter (self-adjoint and idempotent)? The next theorem establishes this complete probability skeleton.

::: {.theorem #thm-born-probability-skeleton title="Probability-Measure Skeleton of Born Trace Pairing" lean="D5/S3/Quantum/FiniteDimensional.born_probability_skeleton"}
Let $n$ be a finite index type with decidable equality, and let $\rho \in M_n(\mathbb{C})$ be a positive semidefinite matrix with $\Tr(\rho) = 1$. Then the functional of [@def-born-probability] satisfies:

1. **Normalization**: $\operatorname{bornProbability}(\rho, I) = 1$;
2. **Finite additivity**: for all matrices $P, Q \in M_n(\mathbb{C})$,

   $$
   \operatorname{bornProbability}(\rho, P + Q) = \operatorname{bornProbability}(\rho, P) + \operatorname{bornProbability}(\rho, Q);
   $$

3. **Real nonnegativity on projections**: for every matrix $P \in M_n(\mathbb{C})$ satisfying self-adjointness $P^* = P$ and idempotence $P^2 = P$, we have in the complex partial order

   $$
   0 \le \operatorname{bornProbability}(\rho, P),
   $$

   meaning $\Tr(\rho P)$ has zero imaginary part and nonnegative real part.
:::

::: proof
Property 1 follows from $\rho I = \rho$ and $\Tr(\rho) = 1$. Property 2 follows from distributivity $\rho(P + Q) = \rho P + \rho Q$ and linearity of the trace. Property 3 rests on the interplay between idempotence $P = P^2$, self-adjointness $P^* = P$, and trace cyclicity:

$$
\Tr(\rho P) = \Tr(\rho P^2) = \Tr(\rho P P^*) = \Tr(P^* \rho P) = \Tr(P \rho P^*).
$$

Because $\rho$ is positive semidefinite, $\langle v, P \rho P^* v\rangle = \langle P^* v, \rho(P^* v)\rangle \ge 0$ for every $v \in \mathbb{C}^n$, so the sandwich compression $P \rho P^*$ is positive semidefinite (`PosSemidef.mul_mul_conjTranspose_same` in Lean). Every diagonal entry of a positive semidefinite matrix is real and nonnegative, hence so is its trace. Combined with properties 1 and 2 applied to the complementary projector $I - P$, this also bounds $\Tr(\rho P) = 1 - \Tr(\rho(I - P)) \le 1$. The full proof is checked by the Lean kernel.
:::

Watch how property 3 works under the hood: simply because a sharp shutter obeys the idempotent law $P = P^2 = P P^*$ ("asking the same question twice gives the same answer"), the seemingly asymmetric one-sided product $\rho P$ cycles inside the trace into the symmetric positive compression $P \rho P^*$! Sharp projective measurements yield real, nonnegative probabilities directly from this self-adjoint idempotent sandwich structure.

Two quick $2\times 2$ counterexamples illustrate why property 3 of [@thm-born-probability-skeleton] requires both $P^* = P$ and $P^2 = P$ as sufficient conditions for sharp projectors:

- **Drop self-adjointness ($P^* \neq P$)**: Take the oblique idempotent $Q = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ ($Q^2 = Q$, $Q^* \neq Q$) against the $+Y$ state $\rho_{+Y} = \frac{1}{2}\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}$; the trace immediately acquires a nonzero imaginary part:

  $$
  \Tr(\rho_{+Y} Q) = \frac{1 + i}{2} \notin \mathbb{R}!
  $$

- **Drop idempotence without maintaining positivity ($P^2 \neq P$)**: Take the self-adjoint Pauli reflection $Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ ($Z^* = Z$, $Z^2 = I \neq Z$) against the south-pole state $\rho_1 = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$; the trace plunges below zero:

  $$
  \Tr(\rho_1 Z) = -1 < 0!
  $$

::: {.remark #rem-povm-effect-converse-literature title="Effect Bounds, Extreme Projections, and Repeatability of a Chosen Instrument"}
**Explanatory applications of existing results.** Probability bounds, sharpness, and post-measurement repeatability are three distinct matters. The arguments below use the original trace-positivity, pure-state trace-pairing, and conditional-state theorems and Mathlib's extreme-point theorem, with classical literature sources identified separately; the whole remark does not correspond to a single frozen theorem.

First take an arbitrary finite complex matrix $E \in M_n(\mathbb{C})$, and let $\mathcal D_n$ consist of all actual density matrices: positive semidefinite matrices with $\Tr\rho=1$. Then

$$
\bigl(\forall\rho\in\mathcal D_n,\ \Tr(\rho E)\in[0,1]\subset\mathbb R\bigr)
\quad\Longleftrightarrow\quad 0\le E\le I.
$$

The left side requires **the complex trace itself to be real and in the closed interval**; the right side requires both $E$ and $I-E$ to be positive semidefinite. Hermiticity of $E$ is not a premise. Nor must the dimension be nonzero: an empty coordinate space has no density matrix of trace $1$, making the left side vacuous, while both matrices on the right are the unique empty matrix and are positive semidefinite. For example, when $n>0$, the fair-coin effect $E = \frac{1}{2}I$ is not idempotent, since $E^2 = \frac{1}{4}I \neq E$, yet gives $\Tr(\rho E) = \frac{1}{2}$ for every density state (see also [@rem-gleason-literature]).

From effect bounds to probability bounds, apply the original [`Matrix.PosSemidef.trace_mul_nonneg`](lean:D5/S3/Quantum/QuantumChannels/PositiveFilterTransposeRefutation.Matrix.PosSemidef.trace_mul_nonneg) to $\rho,E$ and to $\rho,I-E$. It gives nonnegativity of the actual complex traces. The latter trace equals $1-\Tr(\rho E)$, yielding reality and both bounds. The declaration's source records its Physlib provenance and adaptations.

Conversely, normalize any nonzero complex vector $x$ as $u=x/\norm{x}$ using the **Euclidean Hilbert norm**. The original [`rankOneDensity`](lean:D5/S3/Quantum/PureState/PureStateHandshake.rankOneDensity) is the outer product $uu^*$; Mathlib's `Matrix.posSemidef_vecMulVec_self_star` supplies positivity, and `Matrix.trace_vecMulVec` with $u^*u=1$ gives trace $1$. The final conjunct of [`pure_state_handshake`](lean:D5/S3/Quantum/PureState/PureStateHandshake.pure_state_handshake) gives $u^*Eu=\Tr(Euu^*)$; trace commutation then applies the all-density hypothesis to this actual pure state. The upper bound likewise gives $u^*(I-E)u=1-u^*Eu\ge0$. Multiplying back by the nonnegative real scalar $\norm{x}^2$ makes both quadratic forms real and nonnegative for every $x$; the zero vector gives zero directly. The supremum norm on bare coordinate functions cannot replace the Euclidean norm here.

The pinned Mathlib's [`LinearMap.isPositive_iff_complex`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/InnerProductSpace/Positive.lean#L79) recovers positive operators from these conditions on all quadratic forms, and [`Matrix.isPositive_toEuclideanLin_iff`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/InnerProductSpace/Positive.lean#L211) yields positive semidefinite $E$ and $I-E$. Hermiticity is thus a conclusion. The first interface places the operator in the first inner-product slot; conjugate symmetry and reality of the quadratic form allow the slots to be exchanged. This derivation assumes no equivalence between density testing and ray testing, and needs no extra continuity or convexity premise.

Testing only $\operatorname{Re}\Tr(\rho E)$ would make the criterion false: when $n>0$, $E=(\frac12+i)I$ gives real part $\frac12$ for every density state but is not Hermitian, hence is not an effect. For the classical positivity characterization, see Watrous, *The Theory of Quantum Information*, [author's PDF](https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=28), §1.1.2, printed page 20 / PDF page 28, items 4 and 5 (all quadratic forms and all positive-matrix trace pairings). Here that standard criterion is applied to a fixed $E$ and $I-E$; it differs from [@thm-busch-effect-density], which represents an entire effect-probability function by a density matrix. It also neither specifies a measurement instrument nor derives the matrix model from a classical ontology.

The order in the effect interval $\mathcal{E}_n = \{E \in M_n(\mathbb{C}) : 0 \le E \le I\}$ is the operator order: $A \le B$ means that $B-A$ is self-adjoint and positive semidefinite, or equivalently that every complex vector $x$ satisfies $x^*(B-A)x \ge 0$. An effect is therefore already self-adjoint, with all its eigenvalues in $[0,1]$. Use the operator norm on Euclidean space $\mathbb{C}^n$: for nonnegative $E$, $\norm{E} \le 1$ is equivalent to $E \le I$, since in positive dimension this norm is the largest eigenvalue. Thus the effect interval is precisely the intersection of the nonnegative cone with the closed unit ball for this norm; this identification does not permit an arbitrary substitution of an entrywise norm or another matrix norm.

A matrix $P$ is an **extreme point** of $\mathcal{E}_n$ if $P \in \mathcal{E}_n$ and, for every $A,B \in \mathcal{E}_n$ and every real $0<t<1$, the identity $P=tA+(1-t)B$ forces $A=B=P$. The matrices and vectors remain complex; only the mixing weights are real. The extreme points in this real convex sense are exactly the **sharp projective effects**, characterized by $P^*=P$ and $P^2=P$. They include $0$, $I$, and orthogonal projections of every intermediate rank. In dimension zero the interval contains only the unique zero matrix, and the characterization still holds.

Both directions have a concrete explanation. If $E$ is an effect, so are $E^2$ and $2E-E^2$: their eigenvalues are $\lambda^2$ and $2\lambda-\lambda^2$, which, whenever $0\le\lambda\le1$, both lie in $[0,1]$. The identity $E=\frac{1}{2}E^2+\frac{1}{2}(2E-E^2)$, when $E$ is extreme, therefore forces $E^2=E$. Conversely, a self-adjoint idempotent $P$ has an orthonormal eigenbasis in which every eigenvalue satisfies $\lambda^2=\lambda$, hence is $0$ or $1$; thus $P$ is an effect. Suppose $P=tA+(1-t)B$ for effects $A,B$ and $0<t<1$. For $x\in\ker P$, the nonnegative numbers $x^*Ax$ and $x^*Bx$ have a positively weighted sum equal to zero, so both vanish and hence $Ax=Bx=0$. Here a zero quadratic form for a positive semidefinite matrix puts the vector in its kernel, as is immediate in an orthonormal eigenbasis with nonnegative eigenvalues. For $x\in\operatorname{ran}P$, apply the same argument to $I-P=t(I-A)+(1-t)(I-B)$ to obtain $Ax=Bx=x$. The kernel and range form an orthogonal direct sum of the whole space, so $A=B=P$.

The extremality clause directly reuses the pinned upstream dependency Mathlib's [extreme-point theorem](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/CStarAlgebra/Extreme.lean#L27), named `isStarProjection_iff_mem_extremePoints_setOfPred_nonneg_inter_unitClosedBall`. It gives this equivalence in the more general setting of complex C\*-algebras; the file cites Sakai's *C\*-algebras and W\*-algebras*. The matrix interfaces are the [complex matrix C\*-algebra instance with the operator norm](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/CStarAlgebra/Matrix.lean#L304), the [positive semidefinite order in `MatrixOrder`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/Matrix/Order.lean#L44), and the [norm/order equivalence for nonnegative elements](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/CStarAlgebra/ContinuousFunctionalCalculus/Order.lean#L247). The matrix star operation is [conjugate transpose](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/Matrix/ConjTranspose.lean#L418), and the two conditions in [`IsStarProjection`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Algebra/Star/StarProjection.lean#L24) are precisely self-adjointness and idempotence. This is an application and explanation of an existing upstream result, not a new original extremality theorem, and it does not turn the whole remark into a frozen theorem of this book.

Post-measurement repeatability requires a chosen instrument. Take a finite complete family of mutually orthogonal self-adjoint projections $P_j$, as in the original [`IsRecordMeasurement`](lean:D5/S3/Observer/Conditioning.IsRecordMeasurement), and an actual positive semidefinite input of trace $1$, denoted by $\rho$. Write $w_j(\tau)=\Tr(\tau P_j)$, require $w_k(\rho)\ne0$ for the selected outcome $k$, and use this book's Lüders update [`conditionalState`](lean:D5/S3/Observer/Conditioning.conditionalState):

$$
\begin{aligned}
\sigma&=w_k(\rho)^{-1}P_k\rho P_k,\\
\sigma P_k&=\sigma,\qquad \sigma P_j=0\quad(j\ne k),\\
w_k(\sigma)&=1,\qquad w_j(\sigma)=0\quad(j\ne k).
\end{aligned}
$$

The original [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState) directly guarantees that this $\sigma$ is positive semidefinite with trace $1$. The middle line follows by expanding that same conditional state: right multiplication by $P_k$ uses $P_k^2=P_k$, while right multiplication by another $P_j$ uses $P_kP_j=0$. Taking traces gives the last line. Thus $\sigma$ is the actual output of the selected branch, not an arbitrary separately supplied state. Mixed inputs and degenerate projections are allowed. A zero-weight outcome cannot be normalized this way; the definition's totalized zero inverse does not give it a conditional state of trace $1$.

For the literature correspondence, see Lüders, *Concerning the state-change due to the measurement process*, [Kirkpatrick's English translation](https://arxiv.org/pdf/quant-ph/0403007v2), §2, equations (2a)–(3) and (7): equation (7) is the unnormalized selected branch $P_k\rho P_k$, here divided by its own nonzero trace. Section 3, equations (9)–(10), expresses certainty through sequential branches and vanishing alternative weights. This application concerns **immediate repetition with the same instrument and the same projective measurement, with no intervening evolution**. Effects determine outcome probabilities without specifying the post-measurement state, and effect extremality does not uniquely select the Lüders instrument. The extreme-point theorem for the effect interval itself states neither the all-density-state trace converse above nor this selected-branch repeatability; idempotence of the unread-state map is a further distinct statement.
:::

Immediate repetition of the projective measurement gives the same result. For a general binary effect, repeated readouts provide information about the probabilities on the effect's spectrum. Suppose the known effect $E$ has distinct eigenvalues $\lambda_0<\cdots<\lambda_{r-1}$, with spectral projections $P_j$. Fix the Lüders branches $\sqrt E$ and $\sqrt{I-E}$ and apply them $N$ times to one input, with no intervening dynamics. Write $p_j=\Tr(\rho P_j)$. The number $k$ of successes has distribution
$$
q_k=\sum_{j=0}^{r-1}\binom Nk\lambda_j^k(1-\lambda_j)^{N-k}p_j.
$$
The two branches commute. Every outcome string with $k$ successes has the same probability, so summing over those strings gives the formula.[^binary-luders-repeated-measurement]

::: {.theorem #thm-binary-luders-informative-length title="First informative count length" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersCountRecovery.informative_length"}
The count law uniquely determines every population vector exactly when $N+1\ge r$. If $N+1<r$, two populations with disjoint supports give the same law. A scalar effect has just one spectral value, so zero uses suffice.
:::

::: proof
The degree-$N$ Bernstein basis spans the polynomials of degree at most $N$. The count vector therefore determines the first $N+1$ power moments. The Vandermonde matrix for the $r$ distinct nodes recovers the population once $N+1\ge r$. For $N+1<r$, Lagrange interpolation shows that the weights $1/\prod_{i\ne j}(\lambda_j-\lambda_i)$ annihilate these moments. Their sum is zero. Their positive and negative parts, normalized separately, give the two disjoint populations. The full proof is checked by the Lean kernel.
:::

For two probability vectors $p,q$, use the total variation distance $d_{\mathrm{TV}}(p,q)=\frac12\sum_k|p_k-q_k|$. This convention applies to both the count laws and the spectral populations.

::: {.theorem #thm-binary-luders-inverse-modulus title="Sharp amplification of count-law error" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersCountRecovery.inverse_gain_and_modulus D5/S3/Quantum/Measurement/Instruments/BinaryLudersAdjacentGain.inverse_gain_eq_adjacent_max"}
Write $B$ for the count matrix at $N=r-1$ and $C=B^{-1}$. When $r\ge2$, let $S_k=\sum_j|C_{jk}|$. The optimal total-variation amplification from the count law to the spectral populations is
$$
A=\frac12\max_{0\le k<r-1}(S_k+S_{k+1}).
$$
If two count laws differ by at most $\varepsilon$, their populations can differ by at most $\min(1,A\varepsilon)$. A pair of inputs attains this bound for each nonnegative $\varepsilon$.
:::

::: proof
The inverse preserves sums. The total-variation unit ball on the zero-sum subspace is the convex hull of differences of coordinate vectors. The inverse gain is therefore the greatest distance between two inverse columns. The column norms form a log-concave sequence, so the largest adjacent sum dominates every two-column sum. Corresponding entries in adjacent columns have nonpositive products, which makes their distance exactly half the adjacent norm sum. Normalizing the positive and negative parts of a maximizing column difference gives a population pair at distance one with count-law distance $1/A$. Interpolating between these populations attains the bound at each budget. The full proof is checked by the Lean kernel.
:::

::: {.proposition #prop-binary-luders-inverse-entries title="Signed and absolute inverse entries" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersInverseCoefficients.inverse_entries"}
Take $N=r-1$. The algebraic count matrix is $B_{kj}=\binom Nk\lambda_j^k(1-\lambda_j)^{N-k}$ for strictly increasing real nodes. Its inverse satisfies
$$
C_{jk}=
\frac{[x^k]\prod_{i\ne j}\bigl((1-\lambda_i)x-\lambda_i\bigr)}
     {\binom Nk\prod_{i\ne j}(\lambda_j-\lambda_i)}.
$$
For the spectrum of an effect, all nodes lie in $[0,1]$. Then the absolute entries satisfy
$$
|C_{jk}|=
\frac{[x^k]\prod_{i\ne j}\bigl(\lambda_i+(1-\lambda_i)x\bigr)}
     {\binom Nk\prod_{i\ne j}|\lambda_j-\lambda_i|}.
$$
Here $[x^k]$ reads the coefficient of $x^k$. Summing over $j$ yields the $S_k$ used in the sharp bound.
:::

::: proof
For a node $\lambda_j$, the Lagrange polynomial with value one at $\lambda_j$ and zero at the other nodes has denominator $\prod_{i\ne j}(\lambda_j-\lambda_i)$. Express it in the degree-$N$ Bernstein basis. Under the substitution $u=x/(1+x)$, multiplying by $(1+x)^N$ sends the $k$-th Bernstein polynomial to $\binom Nk x^k$. The numerator becomes $\prod_{i\ne j}((1-\lambda_i)x-\lambda_i)$. This gives the signed entry for real nodes. On the unit interval the terms contributing to a fixed coefficient have the same sign, so taking absolute values replaces the minus signs in the factors by plus signs. The full proof is checked by the Lean kernel.
:::

The coefficient calculation uses Bernstein–Vandermonde inversion. Allen and Kirby give exact inversion formulas for the transpose of the count matrix.[^binary-luders-bernstein-inverse]

::: {.corollary #cor-binary-luders-small-spectrum title="Closed formulas for two and three spectral values" lean="D5/S3/Quantum/Measurement/Instruments/BinaryLudersSmallSpectrumGain.two_value_gain D5/S3/Quantum/Measurement/Instruments/BinaryLudersSmallSpectrumGain.three_value_gain"}
With two eigenvalues $a<b$, $A=1/(b-a)$. With three eigenvalues $a<b<c$,
$$
A=\frac{1+|a+c-1|}{2(b-a)(c-b)}.
$$
:::

::: proof
With two nodes, the single adjacent column distance is the reciprocal gap. With three nodes, the coefficient formula gives adjacent distances with common denominator $2(b-a)(c-b)$ and numerators $a+c$ and $2-a-c$. Their maximum has numerator $1+|a+c-1|$. The full proof is checked by the Lean kernel.
:::

Unique recovery can still amplify errors. Small spectral gaps can increase that amplification.

[^binary-luders-repeated-measurement]: Erkka Haapasalo, Teiko Heinosaari, and Yui Kuramochi, *Saturation of repeated quantum measurements*, J. Phys. A 49 (2016), 33LT01, §6.2, Eq. (25) and the proof of Theorem 2. [Paper](https://doi.org/10.1088/1751-8113/49/33/33LT01) · [Full text](https://arxiv.org/pdf/1603.04271#page=10)

[^binary-luders-bernstein-inverse]: Larry Allen, Robert C. Kirby, *Structured inversion of the Bernstein–Vandermonde matrix*, Corollary 2.2 and Theorem 2.8. [arXiv:2005.03251](https://arxiv.org/html/2005.03251v1#S2.Thmtheorem2).

## 2.2 What Is "Point C" Really? {#sec-ch02-2}

Once the external coordinate origin $C$ has been shaved away, an instructive puzzle remains: why, whenever we sketch the inner product of two unit vectors $\vv{a}$ and $\vv{b}$ on a blackboard, does our chalk still naturally label a third point $C$ — namely, the **foot of the perpendicular** dropped from the tip of $\vv{b}$ onto the line of $\vv{a}$?

Here lies the decisive turn from external metaphysics to relational geometry: **the true "point $C$" was never an independent third judge standing outside $A$ and $B$; it is the endogenous compatibility shadow cast by $B$ onto $A$!**

Take the unit vector $\vv{a}$ as principal axis. Orthogonal projection of the unit vector $\vv{b}$ onto $\vv{a}$ produces the vector

$$
\vv{c} = (\vv{a} \cdot \vv{b})\,\vv{a} = (\cos\theta)\,\vv{a}.
$$

Observe that $\vv{c}$ possesses zero degrees of freedom independent of $\vv{a}$ and $\vv{b}$: its direction is borrowed wholly from $\vv{a}$, and its signed length $\vv{a} \cdot \vv{b} = \cos\theta$ measures purely how compatible $\vv{b}$ is with $\vv{a}$ (**compatibility** in our controlled glossary). Meanwhile, the perpendicular rejection vector rising from the foot $\vv{c}$ to the tip of $\vv{b}$,

$$
\vv{b}_\perp = \vv{b} - \vv{c} = \vv{b} - (\vv{a} \cdot \vv{b})\,\vv{a},
$$

satisfies $\vv{a} \cdot \vv{b}_\perp = \vv{a}\cdot\vv{b} - (\vv{a}\cdot\vv{b})(\vv{a}\cdot\vv{a}) = 0$ with squared norm $\norm{\vv{b}_\perp}^2 = 1 - \cos^2\theta = \sin^2\theta$ (in Part II, Chapter 5, we will recognize this $\sin\theta$ rejection leg as the generator of the oriented bivector area $\vv{a} \wedge \vv{b}$). "Point $C$" is born on the spot from the encounter of $A$ and $B$. The error of classical coordinate thinking was never drawing the foot of a perpendicular — it was mistaking that relational shadow for an absolute stage existing prior to the actors!

::: {.figure src="ch02-shadow"}
**"Point $C$" is the shadow of $\vv{b}$ on $\vv{a}$.** The amber unit arrow $\vv{b}$ makes an angle $\theta$ with the cyan line of $\vv{a}$ ($50^\circ$ in the drawing); the perpendicular from its tip lands at the foot marked $C$. The thick cyan segment from the origin to $C$ is $\vv{c} = (\vv{a}\cdot\vv{b})\vv{a}$, of length $\cos\theta$; the dashed magenta segment from $C$ to the tip is $\vv{b}_\perp = \vv{b} - \vv{c}$, of length $\sin\theta$, at a right angle to $\vv{a}$.
:::

This also resolves the dimensional question posed in our opening epigraph about lines versus areas. A single pure state $A$ fixes only a one-dimensional ray $\vv{a}$. Even two non-collinear states $A$ and $B$ together span only a **planar wedge sector** inside the flat disc of their great circle (whose oriented bivector area $\vv{a} \wedge \vv{b}$ drives planar gate rotations in Part II, Chapter 5); on the spherical shell $S^2$ itself, the geodesic arc joining $A$ and $B$ remains a one-dimensional curve enclosing **zero spherical-triangle surface area** ($\Omega = 0$). A genuine **spherical surface area (solid angle $\Omega$)** emerges only when an external reference axis $C$ (such as the laboratory pole $\lvert 0\rangle$) or a third non-coplanar state direction is introduced so that three non-coplanar rays enclose a spherical triangle on $S^2$ (whose intrinsic multi-state geometry is governed by the Gram matrix in Part III, Chapter 10). That is why dragging an external axis $\lvert 0\rangle$ into a purely pairwise measurement manufactures spurious spherical-triangle phase area out of thin air!

> Seek no third judge outside the two arrows: when the first serves as ruler for the second, the shadow cast upon the ruler is itself the third point.

Let us verify how this squared projection shadow appears in arbitrary finite dimension $\mathbb{C}^n$. When a pure state is represented by the rank-one outer product $\rho = \psi\psi^* = \lvert\psi\rangle\langle\psi\rvert$ and outcome branch $k$ is represented by the rank-one projector $P_k = \phi\phi^* = \lvert\phi\rangle\langle\phi\rvert$ (`Matrix.vecMulVec u (star u)` in Lean, with branch weight [`recordWeight`](lean:D5/S3/Observer/Conditioning.recordWeight) defined as `recordWeight P rho k := bornProbability rho (P k)`), what does the coordinate-free trace $\Tr(\rho P_k)$ evaluate to?

The physical case above takes $\phi,\psi$ to be unit vectors; the algebraic identity below requires only the two outer-product equalities and also allows unnormalized and zero vectors.

::: {.theorem #thm-born-modulus-square title="Squared-Modulus Reduction of Record Weights for Outer-Product Matrices" lean="D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction"}
Let $n$ be a finite index type, $\kappa$ an outcome index type, $P : \kappa \to M_n(\mathbb{C})$ a family of matrices, $\rho \in M_n(\mathbb{C})$, $k \in \kappa$, and $\phi, \psi \in \mathbb{C}^n$ arbitrary vectors. If the matrices $P_k$ and $\rho$ satisfy

$$
P_k = \phi\phi^* = \lvert\phi\rangle\langle\phi\rvert, \qquad \rho = \psi\psi^* = \lvert\psi\rangle\langle\psi\rvert,
$$

then the record weight reduces to the squared norm of the complex inner product $\langle\phi\mid\psi\rangle = \phi^* \cdot \psi$ (coerced from $\mathbb{R}$ into $\mathbb{C}$):

$$
\operatorname{recordWeight}(P, \rho, k) = \norm{\langle\phi\mid\psi\rangle}^2.
$$
:::

::: proof
Substitute $P_k = \lvert\phi\rangle\langle\phi\rvert$ and $\rho = \lvert\psi\rangle\langle\psi\rvert$ into $\operatorname{recordWeight}(P, \rho, k) = \Tr(\rho P_k)$. Multiplying the two rank-one outer products (`Matrix.vecMulVec_mul_vecMulVec`) contracts the adjacent bra $\langle\psi\rvert$ and ket $\lvert\phi\rangle$ into the scalar $\langle\psi\mid\phi\rangle$:

$$
\rho P_k = \bigl(\lvert\psi\rangle\langle\psi\rvert\bigr)\bigl(\lvert\phi\rangle\langle\phi\rvert\bigr) = \langle\psi\mid\phi\rangle\,\lvert\psi\rangle\langle\phi\rvert.
$$

Taking the trace of the remaining outer product $\lvert\psi\rangle\langle\phi\rvert$ (`Matrix.trace_vecMulVec`) yields the reverse overlap $\Tr(\lvert\psi\rangle\langle\phi\rvert) = \langle\phi\mid\psi\rangle$. Because $\langle\psi\mid\phi\rangle = \overline{\langle\phi\mid\psi\rangle}$, their product is the conjugate square

$$
\Tr(\rho P_k) = \overline{\langle\phi\mid\psi\rangle}\,\langle\phi\mid\psi\rangle = \norm{\langle\phi\mid\psi\rangle}^2.
$$

The full proof is checked by the Lean kernel.
:::

Notice the clarity of [@thm-born-modulus-square]. In ket notation, multiplying an amplitude $\langle\phi\mid\psi\rangle$ by its complex conjugate $\overline{\langle\phi\mid\psi\rangle}$ often looks like an ad hoc trick invented to force a complex number to become real and positive. In the zero-redundancy projector picture, the "forward projection" $\langle\phi\mid\psi\rangle$ and the "return projection" $\langle\psi\mid\phi\rangle$ are simply the two halves of the closed trace loop $\Tr(\rho P_k)$!

Gauge geometry confirms why a bare open overlap $\langle\phi\mid\psi\rangle$ can never be an observable by itself: if Alice re-phases $\lvert\psi'\rangle = e^{i\alpha}\lvert\psi\rangle$ and Bob independently re-phases $\lvert\phi'\rangle = e^{i\beta}\lvert\phi\rangle$, the physical rays of [Chapter 1](ch01-measurement.md) do not budge ($\rho' = \rho$, $P_k' = P_k$), yet the one-way overlap picks up an arbitrary gauge artifact $\langle\phi'\mid\psi'\rangle = e^{i(\alpha - \beta)}\langle\phi\mid\psi\rangle$! Only by closing the round-trip loop $\lvert\psi\rangle \to \lvert\phi\rangle \to \lvert\psi\rangle$ do the outgoing phase $e^{+i(\alpha - \beta)}$ and returning phase $e^{-i(\alpha - \beta)}$ cancel identically:

$$
\langle\psi'\mid\phi'\rangle\langle\phi'\mid\psi'\rangle = e^{-i(\alpha-\beta)}e^{+i(\alpha-\beta)}\norm{\langle\phi\mid\psi\rangle}^2 = \Tr(\rho P_k).
$$

(And here is a preview worth savoring: when the round trip visits *three* rays $\psi \to \phi \to \chi \to \psi$ enclosing an oriented geodesic triangle on $S^2$, with nonzero overlaps between adjacent states, the argument of the three-point Bargmann trace $\Tr(P_\psi P_\chi P_\phi)$ equals $-\Omega/2$ modulo $2\pi$ under the spin-up and orientation conventions of [Part III, Chapter 10](ch10-gram-geometry-and-order.md#sec-spherical-order-and-berry) — the **geometric Berry phase**!)

## 2.3 The Purely Geometric Origin of Born's Rule {#sec-ch02-3}

Now place the single branch $P_k$ inside a complete family of mutually orthogonal record channels $\{P_j\}_{j \in \kappa}$ (`IsRecordMeasurement P`, formalized via [`IsRecordMeasurement`](lean:D5/S3/Observer/Conditioning.IsRecordMeasurement) and studied in full in [Chapter 3](ch03-projectors-and-duality.md)), satisfying $P_j^* = P_j$, $P_j^2 = P_j$, $P_j P_l = 0$ ($j \neq l$), and $\sum_{j \in \kappa} P_j = I$. Before the observer reads which detector clicked, the post-measurement ensemble is the unread state $\operatorname{unreadState}(P, \rho) = \sum_j P_j \rho P_j$; upon reading outcome $j$ with nonzero weight, the state updates to the normalized [`conditionalState`](lean:D5/S3/Observer/Conditioning.conditionalState) $\rho_{|j} = \operatorname{recordWeight}(P, \rho, j)^{-1} P_j \rho P_j$.

The next theorem unifies the squared transition modulus, the basis-free trace pairing, and the conditional ensemble decomposition in a single statement.

::: {.theorem #thm-rank-one-born-pairing title="Born Pairing and Conditional Ensemble for a Rank-One Branch of a Record Measurement" lean="D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight"}
Let $n$ and $\kappa$ be finite index types (with decidable equality on $n$), let $P : \kappa \to M_n(\mathbb{C})$ be a complete orthogonal record measurement (`IsRecordMeasurement P`), and let $\rho \in M_n(\mathbb{C})$ be positive semidefinite with $\Tr(\rho) = 1$. For a branch $k \in \kappa$ and vectors $\phi, \psi \in \mathbb{C}^n$, if $P_k = \lvert\phi\rangle\langle\phi\rvert$ and $\rho = \lvert\psi\rangle\langle\psi\rvert$, then all three identities hold:

1. **Squared-modulus reduction**: $\operatorname{recordWeight}(P, \rho, k) = \norm{\langle\phi\mid\psi\rangle}^2$;
2. **State–projection trace pairing**: $\operatorname{recordWeight}(P, \rho, k) = \Tr(\rho P_k)$;
3. **Weighted conditional ensemble identity**:

   $$
   \operatorname{unreadState}(P, \rho) = \sum_{j \in \kappa} \operatorname{recordWeight}(P, \rho, j)\,\operatorname{conditionalState}(P, \rho, j).
   $$

:::

::: proof
Claim 1 applies [@thm-born-modulus-square] directly; claim 2 unfolds `recordWeight` and `bornProbability` by reflexivity; claim 3 checks each summand $j \in \kappa$ by cases on $w_j = \operatorname{recordWeight}(P, \rho, j)$. When $w_j \neq 0$, scalar cancellation gives $w_j \cdot (w_j^{-1} P_j \rho P_j) = P_j \rho P_j$. When $w_j = 0$, the positive semidefinite matrix $P_j \rho P_j$ has trace $\Tr(P_j \rho P_j) = \Tr(\rho P_j) = w_j = 0$, which forces $P_j \rho P_j = 0$, so $0 \cdot \operatorname{conditionalState}(P, \rho, j) = 0 = P_j \rho P_j$ holds in this case as well. Summing over $j \in \kappa$ recovers $\operatorname{unreadState}(P, \rho)$. The full proof is checked by the Lean kernel.
:::

Let us check all three clauses of [@thm-rank-one-born-pairing] by hand on a skewed single-qubit pure state. Prepare the $60^\circ$-tilted state $\lvert\psi\rangle = \binom{\sqrt{3}/2}{1/2}$, whose outer-product density matrix is

$$
\rho = \lvert\psi\rangle\langle\psi\rvert = \begin{pmatrix} 3/4 & \sqrt{3}/4 \\ \sqrt{3}/4 & 1/4 \end{pmatrix} \qquad \bigl(\Tr\rho = \tfrac{3}{4} + \tfrac{1}{4} = 1\bigr),
$$

and probe it with the complete orthogonal East and West $X$-basis shutters $P_+ = \lvert +\rangle\langle +\rvert = \frac{1}{2}\bigl(\begin{smallmatrix} 1 & 1 \\ 1 & 1 \end{smallmatrix}\bigr)$ and $P_- = \lvert -\rangle\langle -\rvert = \frac{1}{2}\bigl(\begin{smallmatrix} 1 & -1 \\ -1 & 1 \end{smallmatrix}\bigr)$:

1. **Verifying clauses 1 and 2 (modulus squared equals trace pairing)**: The inner product $\langle +\mid\psi\rangle = \frac{\sqrt{3} + 1}{2\sqrt{2}}$ has squared modulus $\frac{4 + 2\sqrt{3}}{8} = \frac{2 + \sqrt{3}}{4}$; directly taking the matrix product trace gives $\Tr(\rho P_+) = \frac{1}{2}\bigl(\frac{3}{4} + \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} + \frac{1}{4}\bigr) = \frac{2 + \sqrt{3}}{4}$! Likewise $w_- = \Tr(\rho P_-) = \frac{2 - \sqrt{3}}{4}$, with $w_+ + w_- = 1$.
2. **Verifying clause 3 (unread state as weighted conditional mixture)**: The two normalized conditioned states are $\rho_{|+} = P_+$ and $\rho_{|-} = P_-$. Weighting them by $w_+$ and $w_-$ leaves off-diagonal coherence $\frac{w_+ - w_-}{2} = \frac{\sqrt{3}}{4}$ and levels the diagonals to $\frac{w_+ + w_-}{2} = \frac{1}{2}$:

   $$
   \operatorname{unreadState}(P, \rho) = w_+ P_+ + w_- P_- = \begin{pmatrix} 1/2 & \sqrt{3}/4 \\ \sqrt{3}/4 & 1/2 \end{pmatrix} = P_+ \rho P_+ + P_- \rho P_-!
   $$

Pause now to ask the deeper question every thoughtful student eventually asks: **why must nature weight orthogonal branches by the *second* power ($L^2$ norm squared) of the projection length, rather than the first power $|\cos(\theta/2)|$ or the fourth power $\cos^4(\theta/2)$?**

Glance back at the parallelogram and Pythagorean law of [Chapter 1](ch01-measurement.md) ([@thm-parallelogram-norm-law]): the answer has been sitting in Euclidean geometry for twenty-five centuries! When a unit state vector $\lvert\psi\rangle$ ($\norm{\psi} = 1$) is resolved into an aligned component $\cos(\theta/2)$ and a perpendicular component $\sin(\theta/2)$ across two orthogonal measurement ports, which power sums to $1$ at every angle?

- First powers give $\cos(\theta/2) + \sin(\theta/2) = \sqrt{2} \approx 1.414 \neq 1$ at $\theta = 90^\circ$, creating $41\%$ excess probability out of thin air;
- Fourth powers give $\cos^4(\theta/2) + \sin^4(\theta/2) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2} \neq 1$ at $\theta = 90^\circ$, losing half of reality;
- **Only the second power** satisfies $\cos^2(\theta/2) + \sin^2(\theta/2) \equiv 1$ identically for every angle $\theta$!

**Born's rule unites Pythagoras's theorem with the canonical basis-free trace pairing.** Among power-law candidates $|\langle\phi\mid\psi\rangle|^p$ of the projection overlap, conservation of total weight $1$ across orthogonal channels singles out the exponent $p = 2$; at the general operator level, [@thm-born-probability-skeleton] establishes **sufficiency** (that $\Tr(\rho P)$ satisfies normalization, additivity, and nonnegativity), whereas ruling out arbitrary non-Born assignments across all frames or effects (**uniqueness**) requires the cross-basis frame- or effect-additivity hypotheses (uniqueness on effects in finite dimension is [@thm-busch-effect-density] below; uniqueness on the finite-complex projection lattice is [@thm-gleason-finite-projection], with broader scopes in [@rem-gleason-literature]).

Quadratic weighting also leaves a direct algebraic fingerprint in multi-path interference: Rafael Sorkin's (1994) hierarchy of multi-slit interference terms. Whenever three pairwise disjoint branch sets $A, B, C$ recombine at a detector, quadratic weights generate pairwise interference cross-terms while forcing the **third-order interference remainder** $I_3$ to vanish identically. Check this first by hand on the simplest three-slit example: take pairwise disjoint singletons $A = \{a\}$, $B = \{b\}$, $C = \{c\}$ with unit amplitude $v \equiv 1$ on each slit. Under quadratic weighting, all three slits open give $(1 + 1 + 1)^2 = 9$, each two-slit pair gives $(1 + 1)^2 = 4$, and each single slit gives $1^2 = 1$, so the alternating inclusion–exclusion sum cancels to zero:

$$
I_3 = 9 - 4 - 4 - 4 + 1 + 1 + 1 = 0.
$$

(By contrast, a fourth-power candidate $\bigl\lvert\sum_{x \in S} v(x)\bigr\rvert^4$ on the same unit amplitudes yields $3^4 - 3 \times 2^4 + 3 \times 1^4 = 81 - 48 + 3 = 36 \neq 0$, immediately producing nonzero third-order interference.) In the Lean module `Quantum/SorkinThirdOrder`, this cancellation is proved at the purely ring-theoretic level without assuming real order or complex analysis: for any branch index type $\alpha$ with decidable equality (`DecidableEq α`) and any commutative star ring $R$ (`CommRing R`, `StarRing R`, writing $r \mapsto r^*$ for the ring endomorphism `starRingEnd R`), the quadratic amplitude weight of $v : \alpha \to R$ on a finite subset $A : \operatorname{Finset}\alpha$ is defined by

$$
\operatorname{amplitudeWeight}(v, A) := \left(\sum_{x \in A} v(x)\right)\left(\sum_{x \in A} v(x)\right)^*.
$$

When $R = \mathbb{C}$ with standard complex conjugation, $\operatorname{amplitudeWeight}(v, A)$ is precisely the squared modulus $\bigl\lvert\sum_{x \in A} v(x)\bigr\rvert^2$ of the finite amplitude sum.

::: {.theorem #thm-sorkin-quadratic-cancellation title="Third-Order Cancellation of Quadratic Amplitude Weights" lean="D5/S3/Quantum/SorkinThirdOrder.sorkin_third_order_cancellation"}
Let $\alpha$ be a type with decidable equality and let $R$ be a commutative ring equipped with a star-ring structure. For any amplitude map $v : \alpha \to R$ and any pairwise disjoint finite subsets $A, B, C : \operatorname{Finset}\alpha$ (satisfying $\operatorname{Disjoint} A\,B$, $\operatorname{Disjoint} A\,C$, and $\operatorname{Disjoint} B\,C$),

$$
\begin{aligned}
&\operatorname{amplitudeWeight}(v, A \cup B \cup C) - \operatorname{amplitudeWeight}(v, A \cup B) - \operatorname{amplitudeWeight}(v, A \cup C) - \operatorname{amplitudeWeight}(v, B \cup C) \\
&\qquad + \operatorname{amplitudeWeight}(v, A) + \operatorname{amplitudeWeight}(v, B) + \operatorname{amplitudeWeight}(v, C) = 0.
\end{aligned}
$$
:::

::: proof
By the pairwise disjointness hypotheses $\operatorname{Disjoint} A\,B$, $\operatorname{Disjoint} A\,C$, and $\operatorname{Disjoint} B\,C$ (whence $A \cup B$ is also disjoint from $C$), finite sums over disjoint unions split additively into sums of subset sums: writing $S_A = \sum_{x \in A} v(x)$, $S_B = \sum_{x \in B} v(x)$, and $S_C = \sum_{x \in C} v(x)$, the union sums become $S_A + S_B + S_C$ together with $S_A + S_B$, $S_A + S_C$, and $S_B + S_C$. Since `starRingEnd R` is an additive ring endomorphism, the starred factors split identically into $S_A^* + S_B^* + S_C^*$ and the corresponding two-term sums. Expanding all seven products in the commutative ring $R$, each diagonal square $S_X S_X^*$ ($X \in \{A, B, C\}$) appears with coefficient $1 - 1 - 1 + 1 = 0$, and each cross-term $S_X S_Y^*$ or $S_Y S_X^*$ ($X \neq Y$) appears with coefficient $1 - 1 = 0$, leaving $0 \in R$. The full proof is checked by the Lean kernel.
:::

Two epistemic boundaries govern [@thm-sorkin-quadratic-cancellation]: first, it is a ring-valued algebraic identity over an arbitrary commutative star ring $R$, whose signature assumes neither real nonnegativity, probability normalization, nor absence of physical boundary cross-talk between experimental slits; second, it proves the forward implication that quadratic weights on pairwise disjoint branch sets force $I_3 = 0$, and **cannot** be inverted by itself to deduce uniqueness of the Born rule from $I_3 = 0$ alone.

::: {.film src="three-slits-pairwise"}
**Three slits, only pairs interfere (2 min 30 s).** At one point of the screen each open slit sends an arrow, and the weight is the squared length of their sum; multiplying the sum by its own conjugate gives nine tiles: three on the diagonal, each belonging to one slit, and six that mix two slits, with no tile holding all three. The seven-term combination counts each diagonal tile $1 - 2 + 1$ and each mixed tile $1 - 1$: with arrows $60^\circ$ apart, $4 - 3 - 1 - 3 + 1 + 1 + 1 = 0$; with all three arrows equal to $1$, $9 - 4 - 4 - 4 + 1 + 1 + 1 = 0$; and as the detector slides across the whole screen, the third-order term stays at zero. The square comes from the modulus-square reduction for a pure state on a one-line shutter ([@thm-born-modulus-square]), and the seven-term cancellation is [@thm-sorkin-quadratic-cancellation]; a fourth power would leave $81 - 48 + 3 = 36$, while $I_3 = 0$ alone does not single out the Born rule. The slits are a schematic far-field model with arrows of equal length, and every number in the film is computed on screen.
:::

Let us now combine [@prop-qubit-bloch-core] and [@thm-rank-one-born-pairing] to fulfill the promise made at the end of Chapter 1 and resolve the factor-of-two relation between the Bloch sphere angle $\theta$ and the Hilbert-space half-angle $\theta/2$.

::: {.figure src="ch02-half-angle"}
**Half a turn on the sphere is a quarter turn in Hilbert space.** On the left, going along the sphere from the north pole $\vv{a}$ to the south pole takes $\theta$ from $0^\circ$ to $180^\circ$; on the right, going from $\lvert\phi\rangle$ to the orthogonal $\lvert\phi_\perp\rangle$ takes $\theta/2$ from $0^\circ$ to $90^\circ$. The five cyan points on each side are the five rows of the table below, and the cyan numbers on the right are the weights $\cos^2(\theta/2)$: $1$, $\frac{3}{4}$, $\frac{1}{2}$, $\frac{1}{4}$, $0$. The amber arrows on both sides point to the row $\theta = 120^\circ$.
:::

::: {.example #ex-bloch-half-angle title="Deriving the Bloch Half-Angle Law: Why Antipodal Means Orthogonal"}
Let a single qubit be prepared along the real unit vector $\vv{a} = (a_0, a_1, a_2) \in S^2$ and probed along the real unit vector $\vv{b} = (b_0, b_1, b_2) \in S^2$ at spatial angle $\theta \in [0, \pi]$, so that their Euclidean dot product is $\vv{a} \cdot \vv{b} = a_0 b_0 + a_1 b_1 + a_2 b_2 = \cos\theta$.

By [@prop-qubit-bloch-core], their rank-one projectors are $\rho_{\vv{a}} = \frac{1}{2}(I + B(\vv{a}))$ and $P_{\vv{b}} = \frac{1}{2}(I + B(\vv{b}))$. Without touching a single complex ket, evaluate the trace pairing $\Tr(\rho_{\vv{a}} P_{\vv{b}})$ of [@thm-rank-one-born-pairing]:

$$
\Tr(\rho_{\vv{a}} P_{\vv{b}}) = \frac{1}{4}\Tr\bigl(I + B(\vv{a}) + B(\vv{b}) + B(\vv{a})B(\vv{b})\bigr).
$$

Here $\Tr(I) = 2$, while the diagonal entries $a_2$ and $-a_2$ in [@prop-qubit-bloch-core] give $\Tr(B(\vv{a})) = \Tr(B(\vv{b})) = 0$. Computing the two diagonal entries of $B(\vv{a})B(\vv{b})$ directly gives

$$
\begin{aligned}
\bigl(B(\vv{a})B(\vv{b})\bigr)_{00} &= a_2 b_2 + (a_0 - i a_1)(b_0 + i b_1) = (a_0 b_0 + a_1 b_1 + a_2 b_2) + i(a_0 b_1 - a_1 b_0), \\
\bigl(B(\vv{a})B(\vv{b})\bigr)_{11} &= (a_0 + i a_1)(b_0 - i b_1) + (-a_2)(-b_2) = (a_0 b_0 + a_1 b_1 + a_2 b_2) - i(a_0 b_1 - a_1 b_0).
\end{aligned}
$$

When we add the two diagonal entries to form the trace, the imaginary cross-product terms $\pm i(a_0 b_1 - a_1 b_0)$ cancel identically, leaving $2(\vv{a} \cdot \vv{b})$! Substituting this back and applying the half-angle identity $1 + \cos\theta = 2\cos^2(\theta/2)$ yields

$$
\Tr(\rho_{\vv{a}} P_{\vv{b}}) = \frac{1}{4}\bigl(2 + 0 + 0 + 2\,\vv{a}\cdot\vv{b}\bigr) = \frac{1 + \vv{a}\cdot\vv{b}}{2} = \frac{1 + \cos\theta}{2} = \cos^2\Bigl(\frac{\theta}{2}\Bigr).
$$

Every piece of the puzzle clicks into place:

1. **Collinear alignment ($\theta = 0^\circ$)**: $\vv{a} \cdot \vv{b} = +1$, giving probability $\frac{1 + 1}{2} = 1$ (certain passage);

2. **Spatial orthogonality ($\theta = 90^\circ$, e.g., North $\lvert 0\rangle$ tested along East $\lvert +\rangle$)**: $\vv{a} \cdot \vv{b} = 0$, zero directional bias, giving the fair-coin midpoint $\frac{1 + 0}{2} = \frac{1}{2}$;

::: {.viz src="pairwise-shutter" preset="right" height="500"}
**Case 2, the $90^\circ$ angle, counted with the shutter.** The amber $B$ is perpendicular to the cyan $A$, the cyan stretch is exactly half the diameter, and the weight is $\frac{1}{2}$. The white curve wobbles around $\frac{1}{2}$ more than at $60^\circ$ and the pale band is at its widest, yet it narrows all the way.
:::

3. **Spatial opposition ($\theta = 180^\circ$, e.g., North $\lvert 0\rangle$ tested along South $\lvert 1\rangle$)**: in three-dimensional space, two opposite outcomes point antipodally ($\theta = 180^\circ$, $\cos 180^\circ = -1$), whereas in probability and inner-product geometry, mutual exclusion requires zero overlap ($\cos 90^\circ = 0$). The affine rescaling $x \mapsto \frac{1 + x}{2}$ maps $[-1, +1]$ onto $[0, 1]$, which trigonometrically halves $\theta$ into $\cos^2(\theta/2)$!

For ready reference in later chapters, the benchmark angles across both pictures are collected below:

| Bloch Angle $\theta$ | Hilbert Half-Angle $\theta/2$ | Compatibility $\vv{a}\cdot\vv{b} = \cos\theta$ | Born Weight $\Tr(\rho_{\vv{a}} P_{\vv{b}}) = \cos^2(\theta/2)$ | Geometric Reading |
| :---: | :---: | :---: | :---: | :--- |
| $0^\circ$ | $0^\circ$ | $+1$ | $1$ | Collinear alignment; deterministic passage |
| $60^\circ$ | $30^\circ$ | $+1/2$ | $3/4$ | Acute alignment (classic Bell-test angle) |
| $90^\circ$ | $45^\circ$ | $0$ | $1/2$ | Orthogonal equator; unbiased $50:50$ split |
| $120^\circ$ | $60^\circ$ | $-1/2$ | $1/4$ | Obtuse opposition (symmetric trine angle) |
| $180^\circ$ | $90^\circ$ | $-1$ | $0$ | Antipodal on $S^2$ $\leftrightarrow$ orthogonal in $\mathbb{C}^2$ |
:::

The table above goes angle by angle. Ask a different question: if the direction of the target state $\vv{b}$ is random, uniformly distributed on the sphere, how is the compatibility weight $p = \cos^2\frac{\theta}{2}$ distributed? Intuition may guess that it favours the middle, or the two ends. Neither is right.

::: {.example #ex-uniform-born-weight title="The Born Weight in a Random Direction Is Uniformly Distributed: Archimedes' Hat-Box Theorem"}
The single-qubit part of this example is an elementary computation, and the higher-dimensional overlap density formula is a **literature result, not formalized in this book**.

**The hat-box theorem.** On the unit sphere, the band of points with height in $[z,\ z + \mathrm{d}z]$ has circumference $2\pi\sin\theta$ and width $\mathrm{d}\theta = \mathrm{d}z / \sin\theta$ along a meridian, hence area $2\pi\,\mathrm{d}z$, independent of latitude. So for a uniformly random point of the sphere, the height $z = \cos\theta$ is uniformly distributed on $[-1, 1]$.

**The Born weight.** Take the known state $\vv{a}$ to be the north pole. The half-angle formula gives $p = \cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2} = \frac{1 + z}{2}$, an affine function of $z$, and therefore

$$
p \ \text{is uniform on}\ [0, 1], \qquad \mathbb{E}[p] = \frac{1}{2}, \qquad \operatorname{Var}[p] = \frac{1}{12}, \qquad \Pr[p \ge t] = 1 - t .
$$

| condition | equivalent range of the angle | probability |
| :---: | :---: | :---: |
| $p \ge \frac{1}{2}$ | $\theta \le 90^\circ$ | $\frac{1}{2}$ |
| $p \ge \frac{3}{4}$ | $\theta \le 60^\circ$ | $\frac{1}{4}$ |
| $p \ge 0.9$ | $\theta \le 36.87^\circ$ | $0.1$ |
| $p \ge \frac{2 + \sqrt{3}}{4} \approx 0.933$ | $\theta \le 30^\circ$ | $\frac{2 - \sqrt{3}}{4} \approx 0.067$ |

**Numerical check.** With one million uniformly random directions: sample mean $0.5001$, sample variance $0.08323$ ($\frac{1}{12} \approx 0.08333$); the frequencies of $p$ falling in $[0, 0.1)$, $[0.25, 0.75)$, $[0.9, 1]$ are $0.0996$, $0.5009$, $0.1004$.

**Comparison with higher dimensions.** For a uniformly random pure state in a $d$-dimensional Hilbert space, its overlap weight with a fixed state satisfies $\Pr[p > t] = (1 - t)^{d-1}$, with mean $\frac{1}{d}$. For $d = 2$ this is the uniform distribution above; for $d = 4$, $\Pr[p > \frac{1}{2}] = \frac{1}{8}$; for $d = 16$, $\Pr[p > \frac{1}{2}] = 2^{-15} \approx 3\times10^{-5}$. A simulation with four hundred thousand samples gives means $0.5000$, $0.2498$, $0.0626$, in agreement with $\frac{1}{d}$.
:::

::: {.figure src="ch02-hatbox"}
**For a random direction, the Born weight is uniform on $[0, 1]$.** With the known state $\vv{a}$ at the north pole, four cyan circles of latitude cut the sphere into five zones of equal height; each has the same area as the band of the grey dashed hat box at the same height, $2\pi \times 0.4$. The dashed cyan lines carry each latitude straight across to the weight scale on the right, where $p = \frac{1 + z}{2}$ turns the five zones into five intervals of length $\frac{1}{5}$ (the single-qubit part of [@ex-uniform-born-weight], an elementary computation).
:::

The single qubit is the only "fair" case: point in an arbitrary direction, and the compatibility weight is equally likely to take any value between $0$ and $1$. Once the dimension is large, a randomly chosen direction is, with overwhelming probability, nearly orthogonal to the reference state. The equatorial concentration and the barren plateaus discussed in [Chapter 12](ch12-measurement-computation-and-gradients.md) start from this fact.

::: {.viz src="pairwise-shutter" preset="random" height="500"}
**On random directions the weights flatten out.** For each shot the amber $B$ takes a fresh uniformly random direction on the sphere; the grey dots are the directions so far. On the right their weights $p$ are counted in ten bins: ragged at first, flatter as they fill, each bin closing in on the dashed cyan line at $\frac{1}{10}$ (the single-qubit part of [@ex-uniform-born-weight], a sampling demonstration).
:::

So far we have always run in the forward direction: first a state $\rho$ and a shutter $P$ are given, then the weight $\Tr(\rho P)$ is computed. Now turn the question around. Suppose all we have is a family of **probes**, each a pure-state direction that can be confirmed with certainty, together with pairwise measurement itself. Can these alone split the reading of an arbitrary detector into mutually exclusive "confirmations"? And do the probes that come out line up, of their own accord, into a complete record measurement like the one in [@thm-rank-one-born-pairing]?

The key notion is **least confirmation**. For each probe $p$, among all nonnegative readings that pass $p$ with certainty and never exceed $1$ on any probe, take the stingiest one and call it $e_p$. On a qubit, $e_p(q) = \Tr(pq) = \frac{1 + \cos\theta}{2}$ (checked by hand in [@ex-qubit-confirmation-peel] below) is exactly the table of [@ex-bloch-half-angle]: $p$ is used to measure $q$, the two arrows and nothing else, with no third party as referee. The next definition carries this structure over to an arbitrary real vector space.

::: {.definition #def-confirmation-system title="Positivity on Probes and Confirmation Systems" lean="D5/S3/Quantum/Foundation/LeastConfirmationGeneration.Positive D5/S3/Quantum/Foundation/LeastConfirmationGeneration.ConfirmationSystem"}
Let $A$ be a real vector space and $P \subseteq A$ an arbitrary set of **probes**. A linear functional $f : A \to \mathbb{R}$ is **positive on $P$** (`Positive P f` in Lean) if $f(p) \ge 0$ for every $p \in P$. A **confirmation system** on $P$ (`ConfirmationSystem P`) consists of the following seven items:

1. a linear functional $u : A \to \mathbb{R}$, the unit (`unit`);
2. normalization (`normalized`): $u(p) = 1$ for every $p \in P$;
3. for each $p \in P$, a linear functional $e_p : A \to \mathbb{R}$, the confirming effect of $p$ (`effect`);
4. properness (`proper`): $0 \le e_p(q) \le 1$ for all $p, q \in P$;
5. confirmation (`confirms`): $e_p(p) = 1$ for every $p \in P$;
6. leastness (`least`): for every $p \in P$ and every linear functional $f$, if $f$ is positive on $P$, $f(q) \le 1$ for all $q \in P$, and $f(p) = 1$, then $e_p(q) \le f(q)$ for all $q \in P$;
7. maximum attainment (`maximum`): for every linear functional $f$ that is positive on $P$ and not identically zero, there is $p \in P$ with $f(p) > 0$ and $f(q) \le f(p)$ for all $q \in P$.
:::

The first five items are bookkeeping: $u$ gives every probe total mass $1$, and $e_p$ is a proper reading that passes $p$ with certainty. The content sits in the last two. Leastness says that $e_p$ gives no probe any more weight than it must: any other proper reading that passes $p$ with certainty gives every probe at least as much as $e_p$ does. Maximum attainment says that every nonzero positive reading attains its largest value at some probe; Lean makes it a field of the structure, an assumption rather than a consequence of compactness. A one-line manual derivation shows that this field forces $P$ to span $A$: otherwise a nonzero functional vanishing on $P$ would be positive on $P$, yet no probe would give it a positive value.

::: {.theorem #thm-positive-dual-generation title="Least Confirmations Generate the Positive Dual" lean="D5/S3/Quantum/Foundation/LeastConfirmationGeneration.positive_dual_generation"}
Let $A$ be a finite-dimensional real vector space, $P \subseteq A$, and fix a confirmation system on $P$ ([@def-confirmation-system]) with unit $u$ and confirming effects $p \mapsto e_p$. If a linear functional $f : A \to \mathbb{R}$ is positive on $P$, then there is a finite list $(m_1, p_1), \dots, (m_\ell, p_\ell)$ (with $\ell \ge 0$, $m_i \in \mathbb{R}$, $p_i \in P$) such that:

1. $m_i > 0$ for every $i$;
2. $f = \sum_{i=1}^{\ell} m_i\, e_{p_i}$;
3. for all $i < j$, $e_{p_j}(p_i) = 0$ and $e_{p_i}(p_j) = 0$;
4. $\sum_{i=1}^{\ell} e_{p_i}(q) \le u(q)$ for every $q \in P$;
5. $\ell \le \dim A$;
6. if $f = u$, then $m_i = 1$ for every $i$.
:::

::: proof
The proof peels $f$ layer by layer. If $f = 0$, take the empty list. Otherwise maximum attainment yields a probe $p$ at which $f$ is largest; put $m = f(p) > 0$. The functional $m^{-1}f$ is positive on $P$, at most $1$ there, and equal to $1$ at $p$, so leastness gives $e_p \le m^{-1}f$ on $P$; hence the remainder $r = f - m\,e_p$ is still positive on $P$, and $r(p) = 0$. Let $Z(f)$ be the subspace spanned by the probes that $f$ sends to zero ([`zeroSpan`](lean:D5/S3/Quantum/Foundation/LeastConfirmationGeneration.zeroSpan) in Lean). If a probe $x$ has $f(x) = 0$, then $0 \le r(x) = -m\,e_p(x) \le 0$, so $Z(f) \subseteq Z(r)$; and $p \in Z(r)$ lies outside $Z(f)$, because $Z(f) \subseteq \ker f$ while $f(p) = m > 0$. Each layer therefore raises the dimension of $Z$ by at least one; strong induction on $\dim A - \dim Z(f)$ stops the peeling after at most $\dim A$ layers and delivers the expansion together with the length bound. The remainder $r$ of each layer is the positively weighted sum of the later layers, every term is nonnegative on probes, and $r(p) = 0$, so every effect peeled later vanishes on every probe peeled earlier: $e_{p_j}(p_i) = 0$ for $i < j$. The reverse direction comes from leastness: if $e_q(p) = 0$, the functional $u - e_q$ is positive on $P$, at most $1$ there, and equal to $1$ at $p$, so $e_p(q) \le u(q) - e_q(q) = 0$, and since $e_p(q) \ge 0$, $e_p(q) = 0$. The sum bound is an induction on the list: the sum $t$ of the tail lies between $0$ and $1$ on $P$ and vanishes at the head probe $a$, so $u - t$ meets the hypotheses of leastness and gives $e_a(q) + t(q) \le 1 = u(q)$. Finally, exclusion in both directions gives $\bigl(\sum_j m_j e_{p_j}\bigr)(p_i) = m_i$; when $f = u$ the left side is $u(p_i) = 1$, so $m_i = 1$. The full proof is checked by the Lean kernel.
:::

Start with the most transparent model, an $n$-sided die (a manual derivation). Take $A = \mathbb{R}^n$, the probes the standard basis vectors $\delta_1, \dots, \delta_n$ ("face $k$ comes up for certain"), the unit $u(x) = x_1 + \cdots + x_n$, and the confirming effects the coordinate readings $e_{\delta_k}(x) = x_k$. All seven items can be read off at a glance: $e_{\delta_k}(\delta_j)$ is $1$ for $j = k$ and $0$ otherwise; if $f$ is nonnegative on the probes and $f(\delta_k) = 1$, then $f(\delta_j) \ge 0 = e_{\delta_k}(\delta_j)$ for $j \ne k$, which is leastness; a nonzero positive reading $f(x) = c_1 x_1 + \cdots + c_n x_n$ has coefficients $c_j = f(\delta_j) \ge 0$, not all zero, and the largest one is the maximum. The coordinate readings are linearly independent, and mutual exclusion rules out repeated probes, so the expansion that [@thm-positive-dual-generation] provides can only be the split into coordinates; the peeling in its proof takes the terms off one at a time, largest coefficient first. For instance, with $n = 3$ and $f(x) = 0.5\,x_1 + 0.3\,x_3$ the peeling gives $0.5\,e_{\delta_1} + 0.3\,e_{\delta_3}$, two layers, within $\dim A = 3$. A die has only $n$ probes, so there is no suspense. The probes of a qubit cover the whole sphere, and which of them get peeled off is for the reading itself to choose.

::: {.example #ex-qubit-confirmation-peel title="Peeling on the Bloch Sphere: The Spectral Decomposition of an Unsharp Effect"}
This example is a **manual derivation**: that a qubit satisfies the seven items of [@def-confirmation-system], and each layer of the peeling below, are computed with the matrices of this chapter; they are not the content of the cited Lean declarations.

**The instance.** Take $A$ to be the real vector space of Hermitian $2\times 2$ matrices (basis $I, \sigma_X, \sigma_Y, \sigma_Z$, so $\dim A = 4$), the probes all pure-state projectors $\rho_{\vv{a}} = \frac{1}{2}(I + B(\vv{a}))$ with $\vv{a} \in S^2$, the unit $u = \Tr$, and the confirming effects $e_p(X) = \Tr(pX)$, so that $e_{\rho_{\vv{a}}}(\rho_{\vv{b}}) = \frac{1 + \vv{a}\cdot\vv{b}}{2}$. Normalization, properness and confirmation hold at once: $\Tr p = 1$, $0 \le \Tr(pq) \le 1$, $\Tr(pp) = \Tr p = 1$. Every linear functional on $A$ can be written uniquely as $f(X) = \Tr(FX)$ with $F$ Hermitian; positivity on the probes means $F \ge 0$, and being at most $1$ on the probes means $F \le I$. If moreover $f(p) = 1$ with $p = \lvert\psi\rangle\langle\psi\rvert$, then $\langle\psi\rvert(I - F)\lvert\psi\rangle = 0$ with $I - F \ge 0$, which forces $F\lvert\psi\rangle = \lvert\psi\rangle$; hence $F = p + \lambda(I - p)$ with $0 \le \lambda \le 1$, and $f(q) \ge \Tr(pq) = e_p(q)$. That is leastness. Maximum attainment comes from an eigenvector of the largest eigenvalue $\lambda_{\max} > 0$ of $F$, since $f(\lvert\phi\rangle\langle\phi\rvert) = \langle\phi\rvert F\lvert\phi\rangle \le \lambda_{\max}$.

**An unsharp detector.** Let the click effect of a detector be

$$
E = \begin{pmatrix} 3/5 & 1/5 \\ 1/5 & 3/10 \end{pmatrix} = 0.45\,I + 0.2\,\sigma_X + 0.15\,\sigma_Z ,
$$

so the reading $f(q) = \Tr(Eq)$ is the probability that the pure state $q$ makes it click. Substituting $\rho_{\vv{a}}$ gives

$$
\begin{aligned}
f(\rho_{\vv{a}}) &= 0.45 + 0.2\,a_0 + 0.15\,a_2 \\
&= 0.45 + 0.25\,\vv{a}\cdot\vv{s}, \qquad \vv{s} = (0.8,\ 0,\ 0.6).
\end{aligned}
$$

On the sphere, $f$ is a "height function" tilted towards $\vv{s}$: brightest at $\vv{s}$ (polar angle $\arccos 0.6 \approx 53.13^\circ$), darkest at the antipode $-\vv{s}$.

**First layer.** The maximum sits at the pure state $p_1 = \lvert\psi_1\rangle\langle\psi_1\rvert$ belonging to $\vv{s}$, with $\lvert\psi_1\rangle = \frac{1}{\sqrt{5}}\binom{2}{1}$, and the weight is $m_1 = f(p_1) = 0.7$. Peel it off:

$$
\begin{aligned}
E - 0.7\,p_1 &= \begin{pmatrix} 3/5 & 1/5 \\ 1/5 & 3/10 \end{pmatrix} - \frac{7}{10}\begin{pmatrix} 4/5 & 2/5 \\ 2/5 & 1/5 \end{pmatrix} \\
&= \begin{pmatrix} 1/25 & -2/25 \\ -2/25 & 4/25 \end{pmatrix} = 0.2\,p_2 ,
\end{aligned}
$$

where $p_2 = \lvert\psi_2\rangle\langle\psi_2\rvert$ with $\lvert\psi_2\rangle = \frac{1}{\sqrt{5}}\binom{-1}{2}$, whose Bloch vector is $-\vv{s}$. The remainder $r_1 = f - 0.7\,e_{p_1}$ is still nonnegative and vanishes only at $p_1$. Since $f$ is at least $0.2$ on every pure state, the probes it sends to zero span $\{0\}$; the probes $r_1$ sends to zero span the line $\operatorname{span}\{p_1\}$. The dimension has gone from $0$ to $1$.

**Second layer.** The maximum of $r_1$ sits at $p_2$ with weight $m_2 = 0.2$; the remainder is zero, the probes sent to zero by the zero functional span all of $A$ (dimension $4$), and the peeling ends:

$$
\begin{aligned}
f &= 0.7\,e_{p_1} + 0.2\,e_{p_2}, \\
E &= 0.7\,p_1 + 0.2\,p_2 .
\end{aligned}
$$

| pure-state probe $q$ | Bloch vector | $f(q) = \Tr(Eq)$ | $e_{p_1}(q)$ | remainder $r_1(q)$ |
| :---: | :---: | :---: | :---: | :---: |
| $\lvert 0\rangle$ | $(0, 0, 1)$ | $0.6$ | $0.8$ | $0.04$ |
| $\lvert 1\rangle$ | $(0, 0, -1)$ | $0.3$ | $0.2$ | $0.16$ |
| $\lvert +\rangle$ | $(1, 0, 0)$ | $0.65$ | $0.9$ | $0.02$ |
| $\lvert +i\rangle$ | $(0, 1, 0)$ | $0.45$ | $0.5$ | $0.1$ |
| $\lvert\psi_1\rangle$ | $(0.8, 0, 0.6)$ | $0.7$ | $1$ | $0$ |
| $\lvert\psi_2\rangle$ | $(-0.8, 0, -0.6)$ | $0.2$ | $0$ | $0.2$ |

**Checking the six conclusions of the theorem.** The weights $0.7, 0.2$ are positive; $e_{p_2}(p_1) = e_{p_1}(p_2) = \Tr(p_1 p_2) = 0$ (antipodal Bloch vectors); $e_{p_1}(q) + e_{p_2}(q) = \Tr\bigl((p_1 + p_2)q\bigr) = \Tr q = 1 = u(q)$, so the sum bound holds with equality; the length is $2 \le \dim A = 4$. If the reading is the unit $f = \Tr$ instead, every pure state attains the maximum $1$ and the peeling may start at any $p$: $\Tr = e_p + e_{I - p}$ with both weights equal to $1$, that is, $I = p + (I - p)$ — a complete record measurement, along any axis whatever.
:::

The outcome of the peeling is precisely the spectral decomposition of $E$: the two probes are its eigendirections and the two weights its eigenvalues. Yet the peeling itself solves no eigenvalue equation and needs no external basis $\{\lvert 0\rangle, \lvert 1\rangle\}$ (the matrices above are written out only as a check). The first probe is the brightest direction of the reading, the second the brightest direction of the remainder, and every step is a pairwise measurement.

::: {.figure src="ch02-peel"}
**The brightest direction of the reading is the first probe.** Both Bloch spheres are seen from the side, and the brighter the cyan, the larger the reading. The left one is $f(\rho_{\vv{a}}) = 0.45 + 0.25\,\vv{a}\cdot\vv{s}$: brightest at $\vv{s} = (0.8, 0, 0.6)$, where the amber dot is the first probe $p_1$ with weight $0.7$, and darkest at the antipode $-\vv{s}$, at $0.2$. The right one is the remainder $r_1$ after peeling off $0.7\,e_{p_1}$: zero at $\vv{s}$ and brightest now at $-\vv{s}$, where the amber dot is $p_2$ with weight $0.2$, so that $E = 0.7\,p_1 + 0.2\,p_2$. The example is a hand computation ([@ex-qubit-confirmation-peel]); the decomposition it mirrors is [@thm-positive-dual-generation].
:::

> Do not erect coordinates before you measure: the brightest direction of a reading is the axis the reading chooses for itself.

Three boundaries need to be drawn. First, the length bound of [@thm-positive-dual-generation] is $\dim A$, which is $4$ for a qubit. Only two layers appear because $\mathbb{C}^2$ holds at most two mutually orthogonal unit vectors ($\Tr(p_i p_j) = 0$ means $\langle\psi_i\mid\psi_j\rangle = 0$); this sharper bound of $2$ is a manual observation about the example, not a conclusion of the theorem. Second, that a qubit satisfies the seven items is the manual derivation above; the header of the cited Lean file states that the application to a compact normalized base and the state-side spectral bridge are separate mathematical obligations, outside this theorem. Third, the theorem decomposes readings that are positive on probes; it answers "what is a reading made of", and it does not assert that every additive probability assignment takes the trace-pairing form. That uniqueness question is answered for effects in finite dimension by [@thm-busch-effect-density] below; the finite-complex projection case is [@thm-gleason-finite-projection], with broader scopes in [@rem-gleason-literature].

**The converse question: must a reading be a trace pairing?** The theorems above say that, given a density matrix $\rho$, the trace pairing $E \mapsto \Tr(\rho E)$ is a legitimate probability assignment. The converse asks: if an instrument reports a probability $p(E)$ for every effect $E$, and these probabilities are additive, must a $\rho$ be hiding behind the instrument? If additivity is required only on projections, the answer in dimension two is no (see [@rem-gleason-literature]). Once additivity is extended to effects, the answer in finite dimension is yes, and it is frozen.

::: {.theorem #thm-busch-effect-density title="Busch's Theorem in Finite Dimension: Additive Probabilities on Effects Are Trace Pairings" lean="D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_trace_unique"}
Let $d$ be a finite index set, let $M_d(\mathbb{C})$ be the set of $d \times d$ complex matrices, ordered by positive semidefiniteness ($X \le Y$ means that $Y - X$ is positive semidefinite), and let $I$ be the identity matrix. A matrix $E$ with $0 \le E \le I$ is called an **effect**.

1. If $\rho, \sigma \in M_d(\mathbb{C})$ satisfy $\Tr(\rho E) = \Tr(\sigma E)$ for every effect $E$, then $\rho = \sigma$.
2. Let $p : M_d(\mathbb{C}) \to \mathbb{R}$ satisfy: $p(E) \ge 0$ for every effect $E$; $p(E + F) = p(E) + p(F)$ for all positive semidefinite $E, F$ with $E + F \le I$; and $p(I) = 1$. Then there is a unique $\rho \in M_d(\mathbb{C})$ that is positive semidefinite, has $\Tr\rho = 1$, and satisfies $\Tr(\rho E) = p(E)$ for every effect $E$.
:::

::: proof
Claim 1: effects span all matrices. Every positive semidefinite matrix becomes an effect after scaling down; every self-adjoint matrix is a difference of two positive semidefinite matrices (positive part minus negative part); every matrix can be written $H_1 + iH_2$ with $H_1, H_2$ self-adjoint. So two trace pairings that agree on effects agree on all matrices, and inserting the matrix units one by one gives $\rho = \sigma$.

Existence in Claim 2 takes four steps, and the first three use only nonnegativity and finite additivity.

(1) Real multiples. From $p(0) = p(0 + 0) = 2p(0)$ we get $p(0) = 0$; for $A \le B$, $p(B) = p(A) + p(B - A) \ge p(A)$, so $p$ is monotone on effects. Cutting an effect $E$ into $n$ pieces $E/n$, additivity gives $p\bigl(\tfrac{m}{n}E\bigr) = \tfrac{m}{n}\,p(E)$ for $m \le n$. For a real $t \in [0, 1]$, squeezing $t$ between rationals on both sides, monotonicity forces $p(tE) = t\,p(E)$. No continuity is assumed: monotonicity together with rational homogeneity pays for it.

(2) Out to the positive cone. For a positive semidefinite $X$, take $c = \lVert X\rVert + 1$; then $X/c$ is an effect, and we set $f(X) = c\,p(X/c)$. By (1), replacing $c$ by any larger number does not change the result. Hence $f$ is nonnegative, additive and positively homogeneous on the positive semidefinite cone, and agrees with $p$ on effects.

(3) Out to all matrices. Write a self-adjoint $H$ as positive part minus negative part, $H^+ - H^-$, and set $g(H) = f(H^+) - f(H^-)$; if four positive semidefinite matrices satisfy $A - B = C - D$, then $A + D = C + B$, so $g$ is real linear. Then $L(X) = g(\operatorname{Re} X) + i\,g(\operatorname{Im} X)$, with $\operatorname{Re} X$ and $\operatorname{Im} X$ the self-adjoint real and imaginary parts of $X$, is a complex linear functional that is nonnegative on positive semidefinite matrices and equals $p$ on effects.

(4) Reading off $\rho$. Lean views $L$ as a positive map into $1 \times 1$ matrices and takes the value of its dual map at $1$ as $\rho$, so that $\Tr(\rho X) = L(X)$ for every $X$; the dual of a positive map is positive, so $\rho$ is positive semidefinite; and $\Tr\rho = L(I) = p(I) = 1$. Uniqueness is Claim 1. The full proof is checked by the Lean kernel.
:::

Two remarks. First, $p$ is defined on all matrices, but the hypotheses and the conclusion use only its values on effects; its values elsewhere are unconstrained. Second, the theorem asks for neither countable additivity nor continuity: in finite dimension, finite additivity together with nonnegativity is enough.

::: {.example #ex-qubit-busch-reconstruction title="Three Readings Determine a Qubit Density Matrix; Why the Hemisphere Frame Function Fails"}
On a qubit, every projection $P_{\vv{n}} = \frac{1}{2}\bigl(I + \vv{n}\cdot\vv{\sigma}\bigr)$ ($\vv{n}$ a unit vector) is an effect. Suppose an instrument satisfies the three hypotheses of [@thm-busch-effect-density] and reports, on the positive projections of the three coordinate axes,

$$
p(P_{+x}) = 0.8, \qquad p(P_{+y}) = 0.5, \qquad p(P_{+z}) = 0.65 .
$$

The theorem guarantees a density matrix $\rho$ with $p(E) = \Tr(\rho E)$. Writing $\rho = \frac{1}{2}\bigl(I + \vv{r}\cdot\vv{\sigma}\bigr)$, the identities $\Tr\sigma_k = 0$ and $\Tr(\sigma_j\sigma_k) = 2\delta_{jk}$ give $\Tr(\rho P_{\vv{n}}) = \frac{1}{2}\bigl(1 + \vv{r}\cdot\vv{n}\bigr)$ (a manual derivation), so $r_k = 2p(P_{+k}) - 1$:

$$
\vv{r} = (0.6,\ 0,\ 0.3), \qquad
\rho = \begin{pmatrix} 0.65 & 0.3 \\ 0.3 & 0.35 \end{pmatrix}.
$$

$\lvert\vv{r}\rvert = 0.6708 \le 1$; the eigenvalues of $\rho$, $0.8354$ and $0.1646$, are nonnegative, and the trace is $1$.

Once $\rho$ is known, the instrument's reading of every effect is fixed. Take

$$
E = \tfrac{1}{2}P_{+x} + \tfrac{1}{2}P_{+z} = \begin{pmatrix} 0.75 & 0.25 \\ 0.25 & 0.25 \end{pmatrix},
$$

whose eigenvalues $\frac{1}{2} \pm \frac{\sqrt{2}}{4}$, that is $0.8536$ and $0.1464$, show that it is an effect; $\Tr(\rho E) = 0.725 = \frac{1}{2}(0.8 + 0.65)$. The same $E$ also splits along its own eigenaxis $\vv{n} = (1, 0, 1)/\sqrt{2}$:

$$
E = \Bigl(\tfrac{1}{2} + \tfrac{\sqrt{2}}{4}\Bigr) P_{\vv{n}} + \Bigl(\tfrac{1}{2} - \tfrac{\sqrt{2}}{4}\Bigr) P_{-\vv{n}} .
$$

Here $p(P_{\vv{n}}) = \frac{1}{2}\bigl(1 + \vv{r}\cdot\vv{n}\bigr) \approx 0.8182$ and $p(P_{-\vv{n}}) \approx 0.1818$. Using the unrounded values, both splittings give $29/40 = 0.725$ exactly.

The hemisphere frame function cannot do this. Let $f(P_{\vv{n}}) = 1$ if $\vv{n}$ lies in the northern hemisphere ($n_z > 0$; on the equator decide by $n_x > 0$, then by $n_y > 0$), and $f(P_{\vv{n}}) = 0$ otherwise. Every antipodal pair satisfies $f(P_{\vv{n}}) + f(P_{-\vv{n}}) = 1$, so $f$ is a legitimate frame function on projections. If some $p$ satisfying the hypotheses of the theorem agreed with $f$ on projections, the theorem would make $p$ a trace pairing, hence linear on effects, and the two splittings above would have to give the same $p(E)$. But the first gives $\frac{1}{2}\bigl(f(P_{+x}) + f(P_{+z})\bigr) = \frac{1}{2}(1 + 1) = 1$ and the second $0.8536 \times 1 + 0.1464 \times 0 = 0.8536$. The contradiction shows that $f$ does not extend to an additive probability on effects: effects tie different measurement axes together, which the two-dimensional projection lattice cannot do.
:::

::: {.figure src="ch02-hemisphere"}
**A hemisphere frame function, lawful on projections, contradicts itself on effects.** On the cyan northern hemisphere $f = 1$, on the dark southern one $f = 0$. The same effect $E = \frac{1}{2}P_{+x} + \frac{1}{2}P_{+z}$ split along $+x$ and $+z$ gives $\frac{1}{2}(1 + 1) = 1$, and split along its own eigenaxis $\pm\vv{n}$ gives $0.8536 \times 1 + 0.1464 \times 0 = 0.8536$; the magenta line marks that the two differ. This is the hand counterexample of [@ex-qubit-busch-reconstruction]: it shows why the premise of [@thm-busch-effect-density], additivity on effects, cannot be weakened to additivity on projections, and is not itself a theorem.
:::

> A projection asks only "yes or no"; an effect can also ask "how much". Once "how much" can be asked, the trace pairing is the only way left to write a probability.

Once the dimension rises from $2$ to a finite complex dimension $N \ge 3$, distinct orthonormal frames share common rank-one projection axes, tying different measurement bases together even without non-projective effects. For instance, at $N = 3$ with $\rho = \operatorname{diag}(1/2, 1/3, 1/6)$, the three standard rank-one star projections read $\operatorname{Re}\operatorname{Tr}(\rho P_{e_k}) = 1/2, 1/3, 1/6$ (summing to $1$), while rotating within the first two coordinates to $v = (1, 1, 0)/\sqrt{2}$ yields a rank-one star projection $P_v = v v^*$ still orthogonal to $P_{e_3}$ with reading $\operatorname{Re}\operatorname{Tr}(\rho P_v) = \frac{1}{2}(1/2 + 1/3) = 5/12$. The next theorem proves that in finite complex dimension $N \ge 3$, any single assignment that is nonnegative, unit-normalized, and orthogonally additive across all star projections is uniquely represented by a density matrix:

::: {.theorem #thm-gleason-finite-projection title="Finite-Complex Gleason Representation for Projection Assignments" lean="D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation"}
Let $N$ be a finite natural number with $3 \le N$. Let $p : M_N(\mathbb{C}) \to \mathbb{R}$ be a real-valued function on all complex matrices such that $p(P) \ge 0$ for every star projection $P$ ($P^* = P$ and $P^2 = P$), $p(I) = 1$, and $p(P + Q) = p(P) + p(Q)$ whenever star projections $P,Q$ satisfy $PQ = 0$. Then there is a unique $\rho \in M_N(\mathbb{C})$ that is positive semidefinite, has $\operatorname{Tr}(\rho) = 1$, and satisfies

$$
p(P) = \operatorname{Re}\operatorname{Tr}(\rho P)
$$

for every star projection $P$. The hypotheses constrain $p$ only on star projections; they do not extend its values on arbitrary effects or other matrices to an additive function. Two-dimensional projection lattices, real coefficient spaces, infinite-dimensional spaces, and additivity on all effects remain separate boundaries.
:::

::: proof
Starting from the four fields of `ProjectionPackage N` (the real-valued map `p` on all complex matrices, star-projection nonnegativity `nonneg`, identity normalization `total_one`, and binary orthogonal additivity `additive` on star projections), the proof proceeds in four stages. First, sending each unit vector $u \in \mathbb{C}^N$ to its rank-one star-projection reading $u \mapsto p(u u^*)$ combines `nonneg`, `total_one`, and `additive` to assemble a frame-consistent unit-vector valuation summing to $1$ on every orthonormal frame. Second, the proved three-dimensional real `coreLemma` (fully discharged inside the public theorem for $3 \le N$, with no external unproved hypothesis left open) combines with complex-to-real subspace reduction to lift that valuation to a Hermitian quadratic form on $\mathbb{C}^N$, from which `polarMatrix` extracts a Hermitian matrix $\rho \in M_N(\mathbb{C})$ satisfying $p(P_u) = \operatorname{Re}\operatorname{Tr}(\rho P_u)$ on every rank-one star projection $P_u = u u^*$ (matching `((ρ * P).trace).re` in Lean, keeping the matrix product order `ρ * P` and real part without assuming $\rho P$ is self-adjoint or $\rho$ commutes with $P$). Third, nonnegativity `nonneg` on rank-one projections yields `ρ.PosSemidef`, summing over an orthonormal basis via `additive` and `total_one` gives $\operatorname{Tr}(\rho) = 1$, and decomposing any star projection $P$ (`IsStarProjection P`) into pairwise orthogonal rank-one star projections extends $p(P) = \operatorname{Re}\operatorname{Tr}(\rho P)$ via `additive` to all star projections. Finally, the unique-existence quantifier `∃!` asserts uniqueness of the density matrix $\rho$ representing all star projections: any positive-semidefinite unit-trace matrix $\rho'$ matching `((ρ' * P).trace).re` on all star projections agrees with $\rho$ on every rank-one star projection $u u^*$, induces the same Hermitian quadratic form, and therefore equals $\rho$ by polarization, whereas the total function $p$ remains unconstrained outside the set of star projections. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-gleason-literature title="Broader Literature Boundaries for Gleason and Busch"}
[@thm-gleason-finite-projection] freezes the finite-complex $N\ge3$ projection-domain Gleason representation in the Lean kernel, while [@thm-born-probability-skeleton] and [@thm-sorkin-quadratic-cancellation] establish the forward **sufficiency** direction from a density matrix and the vanishing of third-order interference $I_3 = 0$ for quadratic weights (which does not invert by itself to uniqueness). The broader scalar-field, domain, and dimensional ranges below remain literature boundaries; the finite-dimensional effect case is frozen as [@thm-busch-effect-density]:

- **Broader Gleason literature** (A. M. Gleason, *Measures on the closed subspaces of a Hilbert space*, J. Math. Mech. **6**, 885–893, 1957): On separable real or complex Hilbert spaces of dimension at least $3$, the closed-subspace (orthogonal-projection) result covers spaces beyond the finite-complex declaration above; **the projection-only conclusion fails in dimension $2$**, because each two-dimensional orthonormal basis consists solely of an antipodal pair $\{P_{\vv{n}}, P_{-\vv{n}}\}$ sharing no common rank-one projectors with other bases, so non-Born frame functions on $S^2$ satisfying $\mu(P_{\vv{n}}) + \mu(P_{-\vv{n}}) = 1$ exist.
- **Busch's theorem** (P. Busch, *Quantum states and generalized observables: A simple proof of Gleason's theorem*, Phys. Rev. Lett. **91**, 120403, 2003): Extending additivity from sharp projections to positive POVM effects ($0 \le E_i \le I$ with $\mu(\sum_i E_i) = \sum_i \mu(E_i)$ whenever $\sum_i E_i \le I$) restores uniqueness for **all $\dim\mathcal{H} \ge 2$** (including a single qubit, $\dim\mathcal{H} = 2$): every generalized probability measure has the form $E \mapsto \Tr(\rho E)$ for a unique density operator $\rho$. The finite-dimensional case is frozen as [@thm-busch-effect-density], which asks only for finite additivity; what remains a literature result is the form on infinite-dimensional Hilbert spaces, where countable additivity is required.

Our pinned repository focuses on constructive finite-dimensional matrix reductions ([@thm-born-probability-skeleton], [@thm-born-modulus-square], [@thm-rank-one-born-pairing], and [@thm-sorkin-quadratic-cancellation]) and freezes the structural decomposition by least confirmations [@thm-positive-dual-generation], the finite-complex projection Gleason theorem [@thm-gleason-finite-projection], and Busch's theorem in finite dimension, [@thm-busch-effect-density] (which return in [Chapter 28 §28.3](ch32-s03-axioms-as-corollaries.md#sec-ch32-6-2) [@cor-ch32-quantum-postulates-core] and [Appendix E §E.5](appendix-e-s05-quantum-postulates.md#sec-appe-quantum) as the operational bridge `H5` promoting pairwise comparison to the Born-rule corollary in finite dimensions); the broader real- and infinite-dimensional Gleason forms and Busch's theorem in infinite dimension are cited from the classical literature and are not claimed in the book's Lean verification ledger.
:::

::: {.viz src="pairwise-shutter" height="560"}
The full lab: drag the amber $B$ or the cyan $A$ and watch the cyan stretch and the weight change together while the share of passes follows; draw new random numbers and the curve changes while the dashed cyan line does not; “both turn together” and “a random direction each shot” are in the left column.
:::

Having eliminated the external third point $C$ and derived $\cos^2(\theta/2) = \frac{1 + \cos\theta}{2}$ from pure trace geometry, we now turn the spotlight onto the ruler itself — the **idempotent projector** $P^2 = P$ that appeared in every theorem of this chapter. Why do "detecting a particle," "naming a logical concept," and "experiencing a tick of classical linear time" all reduce to the single equation $P^2 = P$? Let us step into [Chapter 3](ch03-projectors-and-duality.md).
