# Chapter 1 Quantum as Pairwise Measurement: From Static Noun to Relational Verb

> *"What on earth is a quantum, or a quantum gate? Though I study them day in and day out, I still do not understand them."*
>
> *"I truly do not understand — all I can grasp right now is that a quantum state is a vector on a sphere, and derive everything from there."*

If all the conceptual fog bequeathed by twentieth-century physics had to be condensed into a single word, that word would be "**quantum**" read as a static noun. The instant the word is spoken, the mind conjures up tiny pellets of energy, pre-packaged grains of sand rattling inside an invisible sack — as if the microscopic world were a warehouse of miniature Lego bricks and the task of physics were merely to read off the private serial numbers stamped onto each brick before we look.

In classical Chinese, the classical term *liàng* preserves an older wisdom through two distinct tones. Spoken in the falling fourth tone (**liàng**), it is a completed noun: a discrete share, a ration, a counted packet. Spoken in the rising second tone (**liáng**), it is a living verb between two things: to measure, to gauge, to lay one rod alongside another and test their alignment.

This chapter takes our first step in breaking metaphysical illusions. Combining geometric pictures with theorems verified in the Lean kernel, we develop the author's interpretation: **first comes the relational verb of two states measuring one another (*liáng*); only afterward appears the discrete click on the detector screen (*liàng*).** Every celebrated "paradox" of introductory quantum mechanics begins the moment we invert cause and effect, projecting the outcome of a relational act backward in time and hardening it into the private possession of an isolated thing.

::: {.figure src="ch01-overview"}
**Figure 1.** The chapter at a glance. Panel I: the cyan angle $\theta$ between two arrows $x$ and $y$; the grey dashed external frame $C$ behind them is struck out, since the angle does not need it. Panel II: the cyan arrow $A$ serves as the ruler, the amber arrow $B$ opens an angle $\theta$ with it, and an ideal two-outcome reading lands only at the two ends of $A$'s line, $+1$ and $-1$. Panel III: the amber $\alpha$ and $\beta$ in two complex planes on the left are four real numbers; the Bloch sphere on the right carries a single amber arrow and two angles $\theta$ and $\phi$.
:::

## 1.1 One Is Too Few, Three Is Redundant {#sec-ch01-1}

Begin with the simplest possible thought experiment. Wipe away the laboratory bench, the Earth, the fixed stars, and every sheet of graph paper in your pocket, leaving only an utterly homogeneous, isotropic void. Into that void, place **one** directed arrow $A$.

Now ask: at what angle does $A$ point? Is it "spin up" or "spin down"? Is it in a "definite state" or a "superposition"?

Geometrically, the question is nonsense. In an empty isotropic space devoid of any second reference, a solitary arrow points neither north nor east, neither straight nor askew. "**One is too few**" — an isolated monad cannot even define a direction, let alone carry an observable physical state. Metaphysics loves to ask what a "thing-in-itself" looks like before anything else encounters it; geometry replies that without a partner to compare against, a lone arrow has nothing to say.

How does direction come into being? Introduce a **second** arrow $B$. The instant two arrows meet, however the surrounding void may tumble as a whole, the relative angle $\theta$ spanned between them becomes an invariant, coordinate-free geometric fact.

Yet right here, Cartesian habit commits the opposite sin. Faced with two arrows $A$ and $B$, standard textbooks immediately summon an imaginary **third reference point $C$** from outside the system: an external origin equipped with three coordinate axes $(x, y, z)$, assigning three numbers $(a_1, a_2, a_3)$ to $A$ and three numbers $(b_1, b_2, b_3)$ to $B$ — as though $A$ and $B$ could not interact physically without first registering their addresses with an external notary $C$.

"**Three is redundant**" — that smuggled-in external coordinate frame is the breeding ground of gauge redundancy and formal clutter (in [Chapter 28 §28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison), cutting away this external third point $C$ in favor of pure pairwise comparison is elevated into the book's root **Zero-Background Axiom of Comparison $\mathcal{A}_0$**, [@def-ch32-axiom-of-comparison]). To see that two vectors need no outside origin $C$ to determine their mutual geometry, look at the foundational norm identity of any inner-product space: the parallelogram law.

::: {.theorem #thm-parallelogram-norm-law title="Parallelogram Norm Law in Real Inner-Product Spaces" lean="D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law"}
Let $E$ be any real inner-product space. For all vectors $x, y \in E$,

$$
\norm{x + y}^2 + \norm{x - y}^2 = 2\bigl(\norm{x}^2 + \norm{y}^2\bigr).
$$
:::

::: proof
In a real inner-product space $E$, squared norm is given by self-pairing, $\norm{u}^2 = \langle u, u\rangle$. Expanding the two diagonals by bilinearity and symmetry of the real inner product gives

$$
\begin{aligned}
\norm{x + y}^2 &= \norm{x}^2 + 2\langle x, y\rangle + \norm{y}^2, \\
\norm{x - y}^2 &= \norm{x}^2 - 2\langle x, y\rangle + \norm{y}^2.
\end{aligned}
$$

Adding the two equations cancels the opposite interference cross-terms $+2\langle x, y\rangle$ and $-2\langle x, y\rangle$, leaving $2(\norm{x}^2 + \norm{y}^2)$. The Lean declaration [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law) establishes this universal identity directly on `InnerProductSpace ℝ E`. The full proof is checked by the Lean kernel.
:::

Pause over the physical meaning of the two expansions inside the proof of [@thm-parallelogram-norm-law]. Adding the two diagonals cancels the cross-term $\langle x, y\rangle$ and conserves the total squared-norm budget. Conversely, **subtracting** the second line from the first locks down the inner product directly from the contrast between constructive and destructive superposition (the polarization identity), without a single external coordinate axis in sight:

$$
\langle x, y\rangle = \frac{1}{4}\bigl(\norm{x + y}^2 - \norm{x - y}^2\bigr).
$$

In coherent optical interference, an experimentalist needs no cosmic protractor floating in absolute space: for real amplitudes, the difference of the unnormalized squared norms is four times the inner product; for complex amplitudes, it gives $4\operatorname{Re}\langle x,y\rangle$, and recovering the full complex inner product requires additional relative-phase settings. In a balanced lossless two-port device with a chosen port-phase convention, the output amplitudes are $(x+y)/\sqrt{2}$ and $(x-y)/\sqrt{2}$. The actual intensities $I_\pm=\norm{x\pm y}^2/2$ therefore satisfy $I_++I_-=\norm{x}^2+\norm{y}^2$ and $I_+-I_-=2\operatorname{Re}\langle x,y\rangle$.

Check this on a concrete numerical example. Suppose two unit real vectors $\norm{x} = \norm{y} = 1$ enter this device in a windowless room where no external axes are marked. The ports register $I_+=3/2$ and $I_-=1/2$, with total output $2$ equal to total input $1+1$. The corresponding unnormalized squared norms are $\norm{x+y}^2=3$ and $\norm{x-y}^2=1$. First verify [@thm-parallelogram-norm-law]: $3 + 1 = 4 = 2(1^2 + 1^2)$; then use the polarization identity to extract their inner-product overlap:

$$
\langle x, y\rangle = \frac{3 - 1}{4} = \frac{1}{2} = \cos 60^\circ!
$$

::: {.figure src="ch01-parallelogram"}
**With no axes drawn, the two diagonals read off the angle.** Two unit arrows $x$ and $y$ open at $60^\circ$: the solid cyan line is the long diagonal $x + y$, with $\norm{x + y}^2 = 3$; the dashed cyan line is the short diagonal $x - y$, with $\norm{x - y}^2 = 1$. Their sum is $4 = 2(1^2 + 1^2)$ ([@thm-parallelogram-norm-law]); a quarter of their difference is $\frac{1}{2} = \cos 60^\circ$.
:::

Without drawing a single coordinate axis, the $60^\circ$ inclination between $x$ and $y$ steps straight out of the port contrast. Two states meeting in the dark carry their own ruler; every third reference frame $C$ is scaffolding waiting to be dismantled ([Chapter 2](ch02-born-rule.md)).

> One monad alone is mute; three points breed coordinate mirages; two arrows meeting in the dark suffice to measure the world.

## 1.2 From Measuring (liáng) to Discrete Quanta (liàng) {#sec-ch01-2}

Following this picture of continuous geometric angles between two arrows, why do counters produce discrete records, while the ideal two-outcome spin measurement considered here reports only $+1$ or $-1$?

Picture a mechanical device after Feynman's heart. On a bench spins a smooth, continuous flywheel whose rim can point at any angle around the $360^\circ$ circle. Your probe, however, is a **one-dimensional two-way sorting shutter** — like a Stern–Gerlach magnet splitting a beam along a single vertical axis $\vv{e}_3$ into an upper port ($+1$) and a lower port ($-1$). Every trial forced through that narrow slit must exit through either the upper channel or the lower channel.

::: {.figure src="ch01-shutter"}
**A continuous direction leaves a two-outcome shutter as one of two records.** The wheel on the left is ticked all the way round, and the amber arrow can stop at any angle; the shutter in the middle splits along $\vv{e}_3$ into an upper and a lower channel; on the right there are only two cyan dots, $+1$ for the upper channel and $-1$ for the lower. A schematic.
:::

When you **measure** (*liáng*) a continuous wheel through a one-dimensional binary shutter, the readout necessarily emerges in discrete **quanta** (*liàng*). Discreteness at the exit port does not mean the wheel was secretly a bag of pre-labeled $+1$ and $-1$ marbles before it hit the slit; **a discrete quantum is the echo left when continuous spherical geometry is forced through a one-dimensional idempotent slit.**

::: {.viz src="pairwise-shutter" preset="clicks" height="500"}
**The arrow may point anywhere; the shutter reports only the two ends.** The amber $B$ is $70^\circ$ from the cyan $A$; each shot lands at one end of $A$'s diameter, $+1$ “pass” at $A$ and $-1$ “fail” at the far end. The row of squares at the top right is shot by shot, solid cyan for a pass and hollow grey for a fail; which shot passes cannot be foretold. A sampling demonstration.
:::

Suppose we make the further assumption that prior to measurement the system carries an omniscient hidden ledger $\chi$ assigning a definite complex value $\chi(A)$ to every complex matrix $A$, preserving the identity, addition, complex scalar multiplication, and multiplication on all matrices, including products of noncommuting matrices. What happens then?

No philosophical debate is needed to test that hypothesis — three lines of $2\times 2$ matrix arithmetic shatter it completely. Inside the qubit matrix algebra $M_2(\mathbb{C})$ ([`QubitMatrix`](lean:D5/S3/Quantum/FiniteDimensional.QubitMatrix) in Lean), examine the two fundamental orthogonal shutters, the Pauli bit-flip matrix $X$ and phase-flip matrix $Z$:

$$
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.
$$

Let us first record the five exact algebraic properties of this Weyl pair.

::: {.lemma #lem-qubit-weyl-star title="Anticommutation, Self-Adjointness, and Involution of Pauli X and Z" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star"}
For the $2\times 2$ complex matrices $X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ and $Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, writing $A^*$ for the conjugate transpose and $I$ for the $2\times 2$ identity matrix, all five identities hold:

$$
ZX = -XZ, \qquad X^* = X, \qquad Z^* = Z, \qquad X^2 = I, \qquad Z^2 = I.
$$
:::

::: proof
Direct $2\times 2$ multiplication gives

$$
ZX = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \qquad
XZ = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = -ZX.
$$

Because both $X$ and $Z$ have real entries symmetric across the main diagonal, conjugate transposition leaves each invariant ($X^* = X$, $Z^* = Z$), and squaring either yields $X^2 = Z^2 = I$. Lean verifies each conjunct by finite case analysis over indices in `Fin 2`. The full proof is checked by the Lean kernel.
:::

Look closely at the minus sign in $ZX = -XZ$. Geometrically there is nothing spooky about it: reflecting a real plane vector across a horizontal line ($Z$) and then across a $45^\circ$ diagonal ($X$) gives a counterclockwise $90^\circ$ rotation $XZ$; reversing the order gives a clockwise $90^\circ$ rotation $ZX$. They differ by $180^\circ$, the ordinary real-plane half-turn $-I$. Yet the moment one tries to flatten those geometric operations into a numerical ledger $\chi : M_2(\mathbb{C}) \to \mathbb{C}$ preserving all algebraic operations, that minus sign triggers an immediate collapse.

::: {.figure src="ch01-reflections"}
**The same two mirrors in the other order turn the other way.** Both drawings have the horizontal $Z$ mirror and the $X$ mirror on the $45^\circ$ diagonal; the amber arrow $v$ starts at $20^\circ$, and the dashed arrow is where the first mirror sends it. On the left, $Z$ then $X$: the violet arc turns $+90^\circ$, counter-clockwise ($XZ$). On the right, $X$ then $Z$: the violet arc turns $-90^\circ$, clockwise ($ZX$). The two results differ by $180^\circ$, which is $ZX = -XZ$ ([@lem-qubit-weyl-star]).
:::

::: {.theorem #thm-qubit-no-character title="The Qubit Matrix Algebra Admits No Algebraic Character" lean="D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character"}
The type of unital $\mathbb{C}$-algebra homomorphisms from the $2\times 2$ complex matrix algebra $M_2(\mathbb{C})$ to $\mathbb{C}$ is empty; that is, there exists no map $\chi : M_2(\mathbb{C}) \to \mathbb{C}$ preserving the identity matrix, addition, scalar multiplication, and matrix multiplication.
:::

::: proof
Suppose such a unital $\mathbb{C}$-algebra homomorphism $\chi$ existed. Applying $\chi$ to the anticommutation identity $ZX = -XZ$ from [@lem-qubit-weyl-star] and using commutativity of multiplication in $\mathbb{C}$ yields

$$
\chi(X)\chi(Z) = \chi(Z)\chi(X) = \chi(ZX) = \chi(-XZ) = -\chi(X)\chi(Z).
$$

Any complex number equal to its own negation is zero, so $\chi(X)\chi(Z) = 0$, forcing either $\chi(X) = 0$ or $\chi(Z) = 0$. On the other hand, applying $\chi$ to $X^2 = I$ and $Z^2 = I$ gives

$$
\chi(X)^2 = \chi(X^2) = \chi(I) = 1, \qquad \chi(Z)^2 = \chi(Z^2) = \chi(I) = 1.
$$

In either case ($\chi(X) = 0$ or $\chi(Z) = 0$), substitution yields the contradiction $0 = 1$. Hence no such character exists. The full proof is checked by the Lean kernel.
:::

[@thm-qubit-no-character] marks a sharp algebraic boundary: **noncommuting geometric actions cannot be compressed into a unital static numerical table preserving addition, complex scalar multiplication, and multiplication on all matrices.** This global algebra-homomorphism requirement is stronger than imposing valuation rules only on compatible observables; it neither excludes all hidden-variable models nor independently establishes the chapter's ontological interpretation.

One might still ask for a weaker refuge: even if no global valuation assigns numbers to *all* matrices at once, could a nonzero state vector $\psi \neq 0$ simultaneously possess a definite $X$-reading $x$ and a definite $Z$-reading $z$? The next corollary closes that door too.

::: {.corollary #cor-pauli-no-common-eigenvector title="Pauli X and Z Share No Nonzero Common Eigenvector" lean="D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector"}
Let $\psi = (\psi_0, \psi_1) \in \mathbb{C}^2$ and $x, z \in \mathbb{C}$. If $X\psi = x\psi$ and $Z\psi = z\psi$, then $\psi = 0$.
:::

::: proof
Writing out $X\psi = x\psi$ and $Z\psi = z\psi$ component by component gives four scalar equations:

$$
\psi_1 = x\psi_0, \qquad \psi_0 = x\psi_1, \qquad \psi_0 = z\psi_0, \qquad -\psi_1 = z\psi_1.
$$

Suppose $\psi_0 \neq 0$. Then the second equation forces $\psi_1 \neq 0$ (otherwise $\psi_0 = x \cdot 0 = 0$), while cancelling $\psi_0 \neq 0$ in the third equation gives $z = 1$. Substituting $z = 1$ into the fourth equation yields $-\psi_1 = \psi_1$, hence $\psi_1 = 0$, a contradiction. Therefore $\psi_0 = 0$, and the first equation immediately gives $\psi_1 = x \cdot 0 = 0$, so $\psi = 0$. The full proof is checked by the Lean kernel.
:::

Geometrically, [@cor-pauli-no-common-eigenvector] is transparent: for nonzero pure states, the $Z$ eigenstates correspond to the north and south Bloch poles ($\pm\vv{e}_3$), while the $X$ eigenstates correspond to the east and west poles ($\pm\vv{e}_1$). These pairs have no point in common. The sole solution $\psi=0$ of the linear equations is the Hilbert-space zero vector, which has no pure-state Bloch image; it is not the maximally mixed state at the Bloch-ball origin. The absence of a nonzero common eigenvector expresses the incompatibility of these two ideal measurements.

Read together, the two results sink an answer sheet twice, first for all matrices at once and then for a single state:

::: {.film src="no-common-answer"}
**X and Z share no answer (2 min 10 s).** The violet answer sheet is an analogy: it writes a number in advance against every $2\times 2$ complex matrix and keeps $1$, sums, multiples and products. $X$ and $Z$ both square to the identity, so each answer can only be $+1$ or $-1$; swapping their order brings out a minus sign, $ZX = -XZ$ ([@lem-qubit-weyl-star]). The four sign rows are filled in one by one, and in every row the cyan $xz$ differs from the white $-xz$, so no row fits; the general statement is [@thm-qubit-no-character]. On the Bloch sphere the cyan $Z$ poles sit north and south, the white $X$ poles east and west, and the amber state touring the four poles, wherever it stops, is sure of only one answer ([@cor-pauli-no-common-eigenvector]); the zero vector is no state, nor the maximally mixed state at the centre. The four-row table, the two products in which $X$ swaps the entries, and the pole positions are computed on screen; the theorem rules out one global table that keeps every product, not every hidden-variable model, and "answers made in the meeting" is the book's interpretation.
:::

## 1.3 Farewell to Complex Column Vectors {#sec-ch01-3}

If the geometric stage of a single qubit's pure states is an ordinary unit sphere $S^2$ in three-dimensional real space, why does nearly every textbook open by handing students an abstract two-component complex column vector

$$
\lvert\psi\rangle = \begin{pmatrix} \alpha \\ \beta \end{pmatrix} \in \mathbb{C}^2, \qquad \alpha = a + bi,\quad \beta = c + di \quad (a, b, c, d \in \mathbb{R})?
$$

Let us audit the real degrees of freedom honestly. At first glance, $(\alpha, \beta)$ carries $4$ real numbers $(a, b, c, d) \in \mathbb{R}^4$ — one dimension more than three-dimensional space! Yet two layers of pure bookkeeping redundancy are hiding inside those four numbers:

::: {.remark #rem-pure-ray-literature title="Pure-State Rays and the Hopf Phase Quotient"}
**Literature provenance and an application of existing results.** For the classical background, see [Hopf map](https://mathworld.wolfram.com/HopfMap.html). We now turn the picture of “normalize, then remove the common phase” into an actual map between spheres and explain how existing results establish the quotient homeomorphism.

Directional comparison does not depend on how long we draw the arrow. Rename the complex coordinates above as $(a,b)=(\alpha,\beta)$ and write $\operatorname{normSq}(z)=\operatorname{Re}(z)^2+\operatorname{Im}(z)^2=|z|^2$. Normalization leaves the three-dimensional unit sphere in four-dimensional Euclidean space; the target is the two-dimensional unit sphere in three-dimensional Euclidean space:

$$
\begin{aligned}
S^3&=\{(a,b)\in\mathbb{C}^2:\operatorname{normSq}(a)+\operatorname{normSq}(b)=1\},\\
S^2&=\{q=(q_0,q_1,q_2)\in\mathbb{R}^3:q_0^2+q_1^2+q_2^2=1\}.
\end{aligned}
$$

Both carry the subspace topologies inherited from the usual Euclidean topologies. The equation for $S^3$ requires the sum of the two squared complex moduli to be $1$; it does not require each component to have modulus $1$. Take the Hopf map

$$
H(a,b)=\bigl(2\operatorname{Re}(\bar a b),\;2\operatorname{Im}(\bar a b),\;
\operatorname{normSq}(a)-\operatorname{normSq}(b)\bigr).
$$

Its image lies in $S^2$: the first two squared coordinates sum to $4|a|^2|b|^2$, and adding the third gives $(|a|^2+|b|^2)^2=1$. This is exactly the unit-spinor Bloch image treated in `NumericalRange` by the existing [`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm). The matrix is $P_v=vv^*$, where $v=(a,b)$: its off-diagonal entry is $a\bar b$, and the minus sign in the imaginary coordinate of `bloch` gives precisely the positive sign $2\operatorname{Im}(\bar a b)$ used here.

Every sphere point has a preimage as well. For $q\in S^2$ with $q_2\ne-1$, set

$$
\begin{aligned}
p&=\sqrt{\frac{1+q_2}{2}}>0,\\
a&=p,\qquad b=\frac{q_0+iq_1}{2p}.
\end{aligned}
$$

Since $q_0^2+q_1^2=1-q_2^2$, we have $|b|^2=(1-q_2)/2$, so $(a,b)\in S^3$ and $H(a,b)=q$. At the south pole $q=(0,0,-1)$, take $(a,b)=(0,1)$; the formula above already gives $(1,0)$ at the north pole. This reuses the original square-root construction and pole split in [`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective), covering the whole sphere.

We must specify exactly what is being removed. Let $U(1)=\{c\in\mathbb{C}:\norm{c}=1\}$ and define on $S^3$

$$
\begin{aligned}
(a,b)\sim(a',b')\quad\Longleftrightarrow\quad
&\exists c\in\mathbb{C},\quad\norm{c}=1,\\
&a=ca',\qquad b=cb'.
\end{aligned}
$$

The **same** complex number $c$ must multiply both components: it turns both arrows together and preserves their relative phase. Substitution gives $H(cv)=H(v)$. Conversely, $H(v)=H(w)$ forces $v\sim w$. The matrices $P_v$ and $P_w$ are Hermitian with trace $1$; the reconstruction identity in `bloch_geometry_of_isHermitian` expresses each through `blochMatrix` with the same trace and Bloch coordinates, so $P_v=P_w$. Regarding the normalized coordinates as `Ket (Fin 2)`, the existing `MState.PhaseEquiv_iff_pure_eq` (equivalently, `MState.pure_eq_pure_iff`) identifies equality of these pure-state matrices with exactly the common unit-complex phase relation above. Thus the fibers of $H$ are precisely these phase circles, rather than merely containing them.

Finally, give $S^3/U(1)$ the **quotient topology**: for $\pi:S^3\to S^3/U(1)$, a set $O$ is open exactly when $\pi^{-1}(O)$ is open in $S^3$. Each real coordinate of $H$ is a quadratic polynomial in four real variables, so $H$ is continuous. Phase invariance therefore induces a continuous map $\bar H([v])=H(v)$. The exact fibers give injectivity, and the construction covering both poles gives surjectivity. Inverse continuity still needs a reason; bijectivity alone does not establish a homeomorphism. The sphere $S^3$ is compact, its continuous quotient image $S^3/U(1)$ is compact, and the Euclidean subspace $S^2$ is Hausdorff. Every closed subset of the quotient is therefore compact, its image under $\bar H$ is compact, and that image is closed in $S^2$. This proves continuity of $\bar H^{-1}$. The very same representative formula consequently gives

$$
\bar H:S^3/U(1)\simeq_{\mathrm{top}}S^2,\qquad\bar H([(a,b)])=H(a,b).
$$

This step applies the existing result for a compact domain and a Hausdorff codomain; see Mathlib's [`Continuous.homeoOfEquivCompactToT2`](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Topology/Homeomorph/Lemmas.lean#L474). Intuitively, normalization leaves three real parameters, and removing the common phase circle leaves two independent angles on a sphere. The concrete map, exact fibers, and continuity in both directions make that picture precise.

Standard quantum mechanics interprets normalized representatives of the same ray as the same pure state, with identical measurement probabilities. The mathematical identification of the quotient does not derive this physical convention. The homeomorphism here assigns a sphere point to each phase class; it does not choose a gauge representative within that class or by itself prove the absence of a continuous global section. The quotient of all nonzero vectors by nonzero complex scaling, classification of phase-invariant polynomials, and state-preparation or compression protocols each require further arguments.
:::

The description of pure states as rays is a standard quantum-mechanical convention. The following algebraic theorem characterizes unitaries preserving rays; it does not derive that physical convention from algebra. We examine complex matrices over an arbitrary finite index type and the complex subspaces spanned by vectors.

::: {.definition #def-preserves-ray title="Ray Preservation" lean="D5/S3/Quantum/Foundation/RayPhaseRigidity.PreservesRay"}
Let $\iota$ be a finite index type with decidable equality, $A \in M_\iota(\mathbb{C})$ a complex square matrix, and $x : \iota \to \mathbb{C}$ a vector. We say that $A$ **preserves the ray of $x$** (`PreservesRay A x`) if the image $Ax$ lies in the complex subspace spanned by $x$ (one-dimensional for $x\neq0$, zero-dimensional for $x=0$):

$$
Ax \in \operatorname{span}_{\mathbb{C}}\{x\},
$$

meaning there exists $d \in \mathbb{C}$ with $Ax = dx$ (which holds automatically at $x = 0$).
:::

If a unitary matrix $A$ merely preserves the isolated coordinate rays $\{e_i\}_{i \in \iota}$, it can still multiply different coordinate axes by independent phases $e^{i\gamma_i}$, tilting superposition directions. Remarkably, we do not even need to test *all* rays in $\mathbb{C}^\iota$ to lock those phases together: confirming that $A$ preserves every ray in a family of superposition rays whose nonzero supports form a connected overlap graph ([`RaySupportConnected`](lean:D5/S3/Quantum/Foundation/RayPhaseRigidity.RaySupportConnected), meaning any two indices $i, j \in \iota$ are joined by a finite chain of test vectors each simultaneously nonzero on consecutive indices) forces $A$ to be a single global phase multiple of the identity!

::: {.theorem #thm-ray-phase-rigidity title="Unitary Global-Phase Rigidity from Connected Ray Tests" lean="D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests"}
Let $\iota$ be any finite index type with decidable equality (including the empty type), let $A \in U(\iota, \mathbb{C})$ be a unitary matrix, and let $T \subseteq (\iota \to \mathbb{C})$ be a set of test vectors. Suppose:

1. For every coordinate index $i \in \iota$, $A$ preserves the ray of the standard basis vector $e_i$ ($1$ at $i$ and $0$ elsewhere);
2. For every test vector $x \in T$, $A$ preserves the ray of $x$;
3. The test family $T$ is support-connected (for all $i, j \in \iota$, $i$ and $j$ are linked by the reflexive-transitive closure of the overlap relation $\exists x \in T,\; x_i \neq 0 \land x_j \neq 0$).

Then there exists a complex scalar $c \in \mathbb{C}$ with $\norm{c} = 1$ such that $A = cI$.
:::

::: proof
If $\iota$ is empty, $M_\iota(\mathbb{C})$ is a singleton and $c = 1$ works trivially. When $\iota$ is nonempty, condition 1 implies $Ae_j = d_j e_j$ for each $j \in \iota$, so every off-diagonal entry $A_{ij}$ ($i \neq j$) vanishes and $A$ is diagonal. Next, whenever $x \in T$ satisfies $x_i \neq 0$ and $x_j \neq 0$, condition 2 provides $d \in \mathbb{C}$ with $Ax = dx$; comparing components $i$ and $j$ gives $A_{ii} x_i = d x_i$ and $A_{jj} x_j = d x_j$, and cancelling the nonzero scalars $x_i, x_j$ yields $A_{ii} = d = A_{jj}$. Inducting along the finite overlap chain of condition 3 equates all diagonal entries to a single constant $c$, giving $A = cI$. Finally, unitarity $A^* A = I$ evaluated at any diagonal entry gives $\bar{c}c = 1$, hence $\norm{c} = 1$. The full proof is checked by the Lean kernel.
:::

Notice also the operational economy built into [@thm-ray-phase-rigidity]: no single test vector needs full support across all coordinates, nor do we need a continuum of rays. In an $N$-mode optical network with $N\ge1$, after confirming that the unitary preserves all $N$ coordinate rays, we need only additionally confirm preservation of the rays of $N - 1$ sparse nearest-neighbor superpositions

$$
T = \bigl\{\, e_0 + e_1,\; e_1 + e_2,\; \dots,\; e_{N-2} + e_{N-1} \,\bigr\}
$$

chain consecutive modes together ($A_{00} = A_{11} = \cdots = A_{N-1,N-1} = c$) and banish every relative phase twist. Conversely, if the overlap graph breaks into disconnected islands (as under a superselection rule forbidding coherent superpositions between two sectors), independent phases $c_1 \neq c_2$ on the two islands become physically undetectable across any allowed ray test — confirming once again that **without pairwise overlapping comparison, even relative phase has no physical meaning.**

::: {.figure src="ch01-phase-chain"}
**Clasp neighbours pairwise and the phases lock into one.** In the top row the six dials are the phases of a diagonal unitary $A$ on six modes, and the five cyan edges are the test rays $e_i + e_{i+1}$, linking the six modes into one chain; every pointer points the same way: $A = cI$ ([@thm-ray-phase-rigidity]). In the bottom row the edge between modes $2$ and $3$ is missing, and the two islands point two different ways, $c_2 \neq c_1$, while the four remaining tests still pass; this is a hand counterexample in which the theorem's connectivity premise fails, not part of the theorem.
:::

**How much phase difference can the chain hide?** Keep the assumption that the unitary preserves every coordinate ray exactly. Take $N+1$ coordinate phases $z_0,\dots,z_N$ of modulus one along a chain with $N$ edges. For the normalized adjacent superposition $(e_j+e_{j+1})/\sqrt{2}$, measure the probability of failing to return to its ray.

::: {.theorem #thm-phase-chain-loss-range title="All attainable chain losses at fixed endpoints" lean="D5/S3/Quantum/Foundation/PhaseRigidity/PhaseChainObservable.balanced_failure_of_coordinate_tests D5/S3/Quantum/Foundation/PhaseRigidity/PhaseChainObservable.phase_chain_image"}
The failure probability on edge $j$ is $1-|\frac{z_j+z_{j+1}}{2}|^2=|z_j-z_{j+1}|^2/4$. Let $E$ be the sum of these probabilities, let $\theta\in[0,\pi]$ be the principal angle between the two endpoint phases, and put $C_N(t)=N\sin^2(t/(2N))$. For fixed endpoints and $N\ge1$, the attainable values of $E$ form the whole closed interval

$$
[C_N(\theta),\ N-C_N(\theta')],\qquad
\theta'=\begin{cases}\theta,&N\text{ even},\\ \pi-\theta,&N\text{ odd}.\end{cases}
$$
:::

::: proof
The overlap on one edge is the mean of its two phases. The absolute principal edge angles sum to at least $\theta$. If the sum exceeds $\theta$, scale the absolute angles by $\theta$ divided by their sum. Since $\sin^2(t/2)$ increases on $[0,\pi]$, this can only reduce the cost. At most one reduced angle exceeds $\pi/2$. The sum of that angle and any other is at most $\pi$, so the cosine addition formula shows that averaging the pair cannot increase the cost. Both averaged angles are at most $\pi/2$. On $[0,\pi/2]$ convexity then gives the minimum at equal increments. A shortest circular arc split into equal parts attains it, and with one edge the loss is fixed directly. Multiplying phase $j$ by $(-1)^j$ replaces each edge probability $p$ by $1-p$ and changes the last endpoint precisely when $N$ is odd. This gives the upper endpoint. The intermediate phases can move continuously between the two attaining configurations while the endpoints stay fixed, so every intermediate loss occurs. The full proof is checked by the Lean kernel.
:::

::: {.corollary #cor-phase-chain-loss-budget title="Sharp endpoint error from a chain loss budget" lean="D5/S3/Quantum/Foundation/PhaseRigidity/PhaseChainObservable.sharp_budget_attainment"}
For $B\ge0$, among all $N$-edge chains with $E\le B$ the greatest endpoint infidelity $|z_0-z_N|^2/4$ is zero when $N=0$. When $N>0$, it is

$$
\sin^2\!\left(N\arcsin\sqrt{\frac{\min\{B,C_N(\pi)\}}{N}}\right).
$$
:::

::: proof
With zero edges the two ends coincide. For positive $N$, the lower endpoint $C_N(\theta)$ increases on $[0,\pi]$. Invert it there, capping $B$ at $C_N(\pi)$, and take equal increments for the resulting angle. The full proof is checked by the Lean kernel.
:::

The equal-increment minimum is the same cosine energy as in the classical Josephson ring.[^phase-chain-cosine-minimum] Here the alternating sign gives the opposite bound for the normalized ray tests. At $B=0$, all phases agree and the chain recovers the exact rigidity test in the figure.

[^phase-chain-cosine-minimum]: Gianluca Rastelli, Ioan M. Pop, and Frank W. J. Hekking, *Quantum phase-slips in Josephson junction rings*, Phys. Rev. B 87 (2013), 174513, §III.2, Eqs. (5)–(8). [Paper](https://doi.org/10.1103/PhysRevB.87.174513) · [Full text](https://arxiv.org/html/1201.0539#S3.SS2)

Within the standard pure-state ray description, [@thm-ray-phase-rigidity] characterizes the unitary freedom preserving these rays. For normalized $\lvert\psi\rangle$, replacing the column vector by its rank-one projector $\rho = \lvert\psi\rangle\langle\psi\rvert$ annihilates global phase automatically: for $c\in U(1)$, $(c\lvert\psi\rangle)(\bar{c}\langle\psi\rvert) = |c|^2 \lvert\psi\rangle\langle\psi\rvert = \lvert\psi\rangle\langle\psi\rvert$.

Better still, for a single qubit, the traceless directional part of every such $2\times 2$ Hermitian matrix corresponds bijectively to an ordinary real vector $\vv{a} = (a_0, a_1, a_2) \in \mathbb{R}^3$. With the three Pauli matrices

$$
\sigma_X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad
\sigma_Y = i XZ = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \qquad
\sigma_Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},
$$

the Lean module `QubitBloch` defines the Bloch linear combination [`B`](lean:D5/S3/Quantum/Measurement/Bloch/QubitBloch.B) of $a = (a_0, a_1, a_2) \in \mathbb{R}^3$ by $B(a) = a_0 \sigma_X + a_1 \sigma_Y + a_2 \sigma_Z$.

::: {.proposition #prop-qubit-bloch-core title="Explicit Matrix Form of the Real Qubit Bloch Map" lean="D5/S3/Quantum/Measurement/Bloch/QubitBloch.B_formula_core"}
For every real vector $a = (a_0, a_1, a_2) \in \mathbb{R}^3$, the Bloch combination $B(a) = a_0 \sigma_X + a_1 \sigma_Y + a_2 \sigma_Z$ equals the explicit $2\times 2$ complex matrix

$$
B(a) = \begin{pmatrix} a_2 & a_0 - i a_1 \\ a_0 + i a_1 & -a_2 \end{pmatrix}.
$$
:::

::: proof
Summing $a_0 \sigma_X = \begin{pmatrix} 0 & a_0 \\ a_0 & 0 \end{pmatrix}$, $a_1 \sigma_Y = \begin{pmatrix} 0 & -i a_1 \\ i a_1 & 0 \end{pmatrix}$, and $a_2 \sigma_Z = \begin{pmatrix} a_2 & 0 \\ 0 & -a_2 \end{pmatrix}$ entry by entry across the four positions of `Fin 2 × Fin 2` yields the stated matrix. The full proof is checked by the Lean kernel.
:::

For physical states, first restrict to $\norm{\vv{a}}\le1$; adding the identity to $B(\vv{a})$ and dividing the whole matrix by $2$ then gives a density matrix, with eigenvalues $(1\pm\norm{\vv{a}})/2$. Lean's helper [`scalarB`](lean:D5/S3/Quantum/Measurement/Bloch/QubitBloch.scalarB) is $\operatorname{scalarB}(t,a)=tI+B(a)$, so here we use $\frac12\operatorname{scalarB}(1,a)$. In the following pure-state discussion, take $\norm{\vv{a}}=1$: every normalized pure-qubit projector $\lvert\psi\rangle\langle\psi\rvert$ corresponds to a **real unit vector** $\vv{a} = (a_0, a_1, a_2) \in S^2$ ($a_0^2 + a_1^2 + a_2^2 = 1$):

$$
\rho_{\vv{a}} = \frac{1}{2}\bigl(I + B(\vv{a})\bigr) = \frac{1}{2}\begin{pmatrix} 1 + a_2 & a_0 - i a_1 \\ a_0 + i a_1 & 1 - a_2 \end{pmatrix}.
$$

Everything opaque in the $2\times 2$ matrix suddenly turns visual: the diagonal entries $\frac{1 \pm a_2}{2}$ are the two $Z$-measurement probabilities determined by the vertical height $a_2$, while the off-diagonal pair $\frac{a_0 \mp i a_1}{2}$ encodes its horizontal shadow in the equatorial plane $(\vv{e}_1, \vv{e}_2)$! Let us work through the six cardinal poles by hand to cement this dictionary once and for all.

::: {.figure src="ch01-two-writings"}
**One state, written two ways.** On the left, the amber arrows in two complex planes are $\alpha = \cos 30^\circ$ and $\beta = e^{i\,70^\circ}\sin 30^\circ$, four real numbers in all; the dashed arrows are both multiplied by the same global phase $e^{i\gamma}$. On the right, the Bloch sphere carries a single amber arrow $\vv{a}$, $\theta = 60^\circ$ from the north pole at azimuth $\phi = 70^\circ$: the solid and the dashed writing both name this arrow.
:::

::: {.example #ex-bloch-six-poles title="Explicit Calculation of the Six Cardinal Bloch Poles and Phase Cancellation"}
For polar angle $\theta \in [0, \pi]$ and azimuthal angle $\phi \in [0, 2\pi)$, multiply the normalized column vector $\lvert\psi(\theta, \phi)\rangle = \begin{pmatrix} \cos(\theta/2) \\ e^{i\phi}\sin(\theta/2) \end{pmatrix}$ by an arbitrary global phase $e^{i\gamma}$ ($\gamma \in \mathbb{R}$). Forming the outer product cancels $e^{i\gamma} e^{-i\gamma} = 1$ on the spot:

$$
\begin{aligned}
\bigl(e^{i\gamma}\lvert\psi\rangle\bigr)\bigl(e^{-i\gamma}\langle\psi\rvert\bigr)
&= \begin{pmatrix} \cos^2(\theta/2) & e^{-i\phi}\cos(\theta/2)\sin(\theta/2) \\ e^{i\phi}\cos(\theta/2)\sin(\theta/2) & \sin^2(\theta/2) \end{pmatrix} \\
&= \frac{1}{2}\begin{pmatrix} 1 + \cos\theta & \sin\theta\cos\phi - i\sin\theta\sin\phi \\ \sin\theta\cos\phi + i\sin\theta\sin\phi & 1 - \cos\theta \end{pmatrix}.
\end{aligned}
$$

Substituting $B(\vv{a})$ from [@prop-qubit-bloch-core] into the preceding definition $\rho_{\vv{a}}=\frac{1}{2}(I+B(\vv{a}))$ and matching entries reads off the ordinary spherical unit vector $\vv{a} = (\sin\theta\cos\phi,\, \sin\theta\sin\phi,\, \cos\theta) \in S^2$. The six cardinal poles form three antipodal pairs along mutually orthogonal axes; each antipodal pair represents orthogonal Hilbert-space states:

| Unit Direction $\vv{a} \in S^2$ | Standard Ket (up to $e^{i\gamma}$) | Projector $\rho_{\vv{a}} = \frac{1}{2}(I + B(\vv{a}))$ | Geometric Location |
| :---: | :---: | :---: | :--- |
| $+\vv{e}_3 = (0, 0, 1)$ | $\lvert 0\rangle = \binom{1}{0}$ | $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ | North pole ($+Z$) |
| $-\vv{e}_3 = (0, 0, -1)$ | $\lvert 1\rangle = \binom{0}{1}$ | $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ | South pole ($-Z$) |
| $+\vv{e}_1 = (1, 0, 0)$ | $\lvert +\rangle = \frac{1}{\sqrt{2}}\binom{1}{1}$ | $\frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ | East pole ($+X$) |
| $-\vv{e}_1 = (-1, 0, 0)$ | $\lvert -\rangle = \frac{1}{\sqrt{2}}\binom{1}{-1}$ | $\frac{1}{2}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$ | West pole ($-X$) |
| $+\vv{e}_2 = (0, 1, 0)$ | $\lvert +i\rangle = \frac{1}{\sqrt{2}}\binom{1}{i}$ | $\frac{1}{2}\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}$ | Front/Y pole ($+Y$) |
| $-\vv{e}_2 = (0, -1, 0)$ | $\lvert -i\rangle = \frac{1}{\sqrt{2}}\binom{1}{-i}$ | $\frac{1}{2}\begin{pmatrix} 1 & i \\ -i & 1 \end{pmatrix}$ | Back/Y pole ($-Y$) |

Notice the most revealing geometric clue in this table: $\lvert 0\rangle$ and $\lvert 1\rangle$, which are orthogonal in Hilbert space ($\langle 0\mid 1\rangle = 0$, $90^\circ$), do not sit at right angles on the Bloch sphere — they sit at **opposite poles**, North $+\vv{e}_3$ and South $-\vv{e}_3$, separated by $\theta = 180^\circ$! Why is the Hilbert-space angle $\theta/2$ half the physical angle $\theta$ on the sphere? That famous factor of one-half is a direct consequence of zero-redundancy inner-product projection, as the next chapter will reveal.
:::

::: {.viz src="qubit-geometry" preset="poles" height="500"}
**The six poles: two orthogonal states are antipodal on the sphere.** The six poles are three antipodal pairs: $\lvert 0\rangle$ and $\lvert 1\rangle$ at the north and south poles, $\lvert\pm\rangle$ at $\pm\vv{e}_1$, $\lvert\pm i\rangle$ at $\pm\vv{e}_2$. The cyan $A$ sits at the north pole $\lvert 0\rangle$ and the amber $B$ stops due east at $\lvert +\rangle$, $90^\circ$ away; the top left reads the two diagonal entries $\frac{1 \pm b_2}{2}$ of $B$'s projection matrix, both $\frac{1}{2}$ here ([@prop-qubit-bloch-core]). Drag $B$ to the south pole $\lvert 1\rangle$: the angle becomes $180^\circ$ and the diagonal entries become $0$ and $1$.
:::

With this, our first conceptual housecleaning is complete: there are no isolated "quantum pellets" floating in a void, only directional rays encountering and measuring one another on a sphere; and there are no ghostly four-parameter complex column vectors, within the scope of single-qubit pure states, only real unit arrows $\vv{a} \in S^2$ stripped of normalization and global-phase redundancy (in [Chapter 28 §28.1–§28.3](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison) and [Appendix E](appendix-e.md), we will distill measurement and state evolution, under bridge hypotheses, all the way down to the Zero-Background Axiom of Comparison $\mathcal{A}_0$ and single-instruction primitive $\mathrm{CMP}(\mathbf{A},\mathbf{B})$). When two such real arrows $\vv{a}$ and $\vv{b}$ meet face to face, how do they compute transition probabilities directly without borrowing any external coordinate frame? Let us open the door to [Chapter 2](ch02-born-rule.md).
