# Chapter 19 Closed 4096 and Throat-42 Coinduction: Finite Witnesses for Five Pillars of Traditional Mathematics

> *"Can traditional mathematics be reconstructed using this closed 4096?"*
>
> — *Geometric Intuition of Quantum Computing*, [§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)

The six volumes have done without completed infinity, transcendental constants and hidden axioms, and they have left chapters from which logic, arithmetic, the real numbers, topology and calculus can each be taken up again. With that journey behind us, this is the moment to look back at traditional mathematics and ask: how large is what remains? The six chapters of this Continuation press the question to its end. Can we fix a carrier small enough to print in a single table, add one stream that unfolds on demand, and have logic, arithmetic, the real numbers, topology and calculus each leave behind a witness that a reader can check by hand?

The carrier comes from the companion volume, *Geometric Intuition of Quantum Computing*, [§38.58](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md) and [§38.59](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md): a single 12-bit binary word, with only $2^{12}=4096$ possible values. This chapter explains how the word computes, how the stream unfolds, how the five witnesses divide the work and where they stop. The results for each pillar and their arguments are left to the five chapters that follow.

## 19.1 Is One Word Plus One Stream Enough? {#sec-om-appd-question}

Start with the word alone. Given 4096 values and a closed operation, every product can be computed and every instance of associativity can be checked. Nothing hides behind an "and so on". The price is just as plain. There is no largest natural number, and the rational brackets around $\sqrt2$ have no last step, so neither fits in a finite table.

Now add a stream: each step emits a piece of the result and hands over the place from which to continue. Integers may then be as long as we like and intervals as narrow as we like, while the data in hand at any moment stay finite. One condition is easy to miss: **the state handed over cannot itself be confined to a 12-bit word.** With only $n$ possible states, the process stops or enters a cycle within $n$ steps, and from then on its output repeats. A repeating sequence of nested intervals must be constant, and if its widths also tend to zero, it has shrunk to a single rational point. In other words, when intervals are emitted level by level, a finite-state generator can write only rational numbers (frozen declaration [`finite_states_iff_rational`](lean:D5/S3/Analysis/IntervalStreams/FiniteStateStreams.finite_states_iff_rational), explained in [Chapter 22](ch22-pell-interval-streams.md#sec-om-appd-stream-class)), and $\sqrt2$ has to be written by a state that can keep growing. Emitting the partial quotients of a continued fraction instead does not avoid this. For $\sqrt2=[1;2,2,\dots]$ two states suffice, but turning the partial quotients into intervals still requires storing ever longer integers. The 12-bit word is a brick, not the house.

So the answer has a definite shape. One word plus one stream, together with the operations each pillar brings of its own, holds the part of the five pillars that is finite and decidable, together with the part that a finite program can generate piece by piece. It cannot hold completed uncountable objects, and it does not try to. [Section 19.5](#sec-om-appd-demarcation) draws the line item by item.

## 19.2 The Carrier: Three Axes, Four Numbers, One Composition {#sec-om-appd-carrier}

Cut the 12-bit word in the middle. Call the high six bits $a$ and the low six bits $b$, and split each into three 2-bit symbols, one for each coordinate axis. A 2-bit symbol is exactly enough to write the four-element field

$$
\mathbb F_4=\{0,1,\omega,\omega+1\}\quad\text{(encoded in this order as }0,1,2,3\text{)},\qquad \omega^2=\omega+1.
$$

In this encoding addition is bitwise exclusive or, written $\oplus$ (frozen declaration [`addition_is_bitwise`](lean:D5/S3/Algebra/FourElementField.addition_is_bitwise)). Under multiplication $\odot_4$ the three nonzero elements form a cyclic group of order three. Apart from the trivial products with $0$ and $1$, it is enough to remember $2\odot_4 2=3$, $2\odot_4 3=1$ and $3\odot_4 3=2$. The two operations satisfy all the laws of a field, and $a\odot_4 a\odot_4 a=1$ holds exactly when $a\ne0$ (frozen declaration [`field_laws`](lean:D5/S3/Algebra/FourElementField.field_laws)). The integer $x=x_1+4x_2+16x_3$ stands for the vector $(x_1,x_2,x_3)\in\mathbb F_4^3$. Both $\oplus$ and $\odot_4$ act axis by axis, with no carry from one axis to another.

::: {.definition #def-om-appd-carrier title="The Closed 4096 Transformation Monoid" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.act D5/S3/Algebra/AxiswiseAffineIdempotents.comp"}
For $a,b\in\{0,\dots,63\}$, write the integer $H=64a+b\in\{0,\dots,4095\}$ as $(a,b)$, and let it act on $\{0,\dots,63\}\cong\mathbb F_4^3$ by

$$
T_{(a,b)}(x)=(a\odot_4 x)\oplus b .
$$

The composition of two words is

$$
(a,b)\star(c,d)=\bigl(a\odot_4 c,\;(a\odot_4 d)\oplus b\bigr),
$$

which applies the word on the right first and the word on the left second. Write $\mathcal M_{4096}=(\{0,\dots,4095\},\star)$. Its identity element is $(21,0)=1344$.
:::

The action and the composition in the box are the cited frozen definitions `act` and `comp`, taken with three axes and coefficient ring $\mathbb F_4$. There the set of axes and the ring are arbitrary; the integer code and the identity $1344$ are supplied by this book. The two definitions are built on Mathlib, have no strict-side record and are not counted as axiom-free; their rows list no axioms. The case of three axes and $\mathbb F_4$ is also written out in the strict library: the frozen declarations of the two laws above and the three below use only `OmegaInit` and `OmegaMath`, with the strict axiom record `[]`.

Three facts behind the definition need checking. First, composition really is one action after the other: distributivity gives $a\odot_4\bigl((c\odot_4 x)\oplus d\bigr)\oplus b=\bigl((a\odot_4 c)\odot_4 x\bigr)\oplus(a\odot_4 d)\oplus b$, hence $T_{(a,b)\star(c,d)}=T_{(a,b)}\circ T_{(c,d)}$; composition is associative, and the identity element leaves every word unchanged from either side (frozen declaration [`monoid_of_actions`](lean:D5/S3/Algebra/ThreeAxisWords.monoid_of_actions)). The same composition law for any set of axes and any ring is the frozen declaration [`act_comp`](lean:D5/S3/Algebra/AxiswiseAffineIdempotents.act_comp), which is built on Mathlib and whose row lists `propext` and `Quot.sound`. Second, different words give different maps: $T_{(a,b)}(0)=b$ and $T_{(a,b)}(21)\oplus T_{(a,b)}(0)=a$, so two test points recover the whole word (frozen declaration [`word_determined_by_two_values`](lean:D5/S3/Algebra/ThreeAxisWords.word_determined_by_two_values)). Third, the code misses nothing and repeats nothing: two words have the same code only if they are equal, every natural number below $4096$ is the code of a word, and the identity element has the code $1344$ (frozen declaration [`codes_below_4096`](lean:D5/S3/Algebra/ThreeAxisWords.codes_below_4096)). Expanding one axis at a time also shows (manual derivation) that $\mathcal M_{4096}$ is the direct product of three copies of the monoid of affine maps on one axis. It may be written $(\mathbb F_4\rtimes\mathbb F_4)^3$, where the translations use the addition of $\mathbb F_4$ and the multipliers use its multiplication. Because a multiplier may be zero, this is a monoid and not a group.

::: {.example #ex-om-appd-word-by-hand title="Two Words Taken Apart Digit by Digit (NUM)"}
Take $H=2730$. It equals $64\cdot42+42$, or $101010\,101010$ in binary, so $a=b=42=(2,2,2)$: on every axis, multiply by $2$ and then exclusive-or with $2$. Applied to $42=(2,2,2)$, each axis gives $(2\odot_4 2)\oplus 2=3\oplus 2=1$. Therefore $T_{2730}(42)=(1,1,1)=21$.

Take $K=1282=64\cdot20+2$. Here $a=20=(0,1,1)$ and $b=2=(2,0,0)$: the first axis is overwritten with $2$ whatever it held, and the other two are left alone. For example, $39=(3,1,2)$ goes to $(2,1,2)=38$. A second application leaves $38$ unchanged, because $K\star K=K$. A word of this kind is a projection.

Composing the two words in the two possible orders gives different results:

$$
K\star H=1282\star2730=(40,42)=2602,\qquad
H\star K=2730\star1282=(40,41)=2601 .
$$

To check this from $39$: $T_{2730}(39)=19$ and $T_{1282}(19)=18=T_{2602}(39)$. In the other order, $T_{1282}(39)=38$ and $T_{2730}(38)=17=T_{2601}(39)$.
:::

Taken axis by axis, the two orders differ only on the first axis. The word $1282$ rewrites it to $2$ whatever it was: applied last, it leaves $2$ there; applied first, its $2$ is then turned into $1$ by $2730$.

::: {.viz src="omega-word-stream-lab" preset="swap-two-words" height="520"}
**One starting point, two words, and the order decides where it lands.** The upper row applies $H=2730$ and then $K=1282$; the lower row reverses them. Each block of squares shows the three axes, with the lit square giving the value on that axis. From $39$ the upper row lands on $18$ and the lower on $17$. The two cyan axes agree and the magenta first axis differs (`NUM`, [@ex-om-appd-word-by-hand]). Click a digit of a word to change $a$ or $b$, or a square to move the starting point.
:::

The lowest 64 words $(0,x)$ have a useful property: $(a,b)\star(0,x)=\bigl(0,T_{(a,b)}(x)\bigr)$. The datum $x$ is itself a word, and applying an operation to it is the same computation as composing two words. The companion volume reads this as data and operation sharing one form. Here it is simply the case $c=0$ of the formula above.

The film below starts at $39$, works through both orders digit by digit, and then folds two words into one.

::: {.film src="two-orders-two-landings"}
**The same two words, and changing the order changes the landing.** The film cuts $39$, $2730$ and $1282$ into two-bit symbols on three axes and then computes axis by axis: with $2730$ first the landing is $18$, and with $1282$ first it is $17$. The last two axes, in cyan, land alike in both orders. Only the magenta first axis differs, because a $2$ written last stays, while a $2$ written first is turned into $1$. The closing part multiplies out $a\odot_4\bigl((c\odot_4 x)\oplus d\bigr)\oplus b$ to reach the composition formula of [@def-om-appd-carrier], and computes $2602$ and $2601$. The numbers in the film are computed on screen (`NUM`), and the expansion of the formula is a manual derivation.
:::

One convention should be fixed now. Later chapters use other operations on the same set $\{0,\dots,4095\}$ or on part of it, namely the negation $\kappa_6$ with bitwise AND and bitwise OR on six-bit words, addition and multiplication modulo $2730$, and bitwise exclusive or on twelve edges. They share an encoding with $\star$, but they are different algebras. "The same carrier" means the same collection of code words. It does not mean that all five pillars are derived from $\star$.

## 19.3 The Throat and the Stream: A Finite Program That Emits the Next Piece on Demand {#sec-om-appd-throat-stream}

In [§38.56](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s56-layerless-timeless-coinductive-ontology-and-finite-window-projections.md), the companion volume singles out $42$ (binary $101010$) among 64 addresses as the entrance to the next level and calls it the **throat**. The other 63 addresses are leaves that unfold no further. Choosing $42$ as the throat is a modeling convention. As a functor this reads $F(X)=\mathbf{63}\sqcup X_{42}$, where the subscript records the address at which $X$ is attached and has no effect on the set itself.

This functor points the way but emits nothing. To make it write digits or intervals, we give every step a payload and merge the 63 leaves into a single stop marker.

::: {.definition #def-om-appd-throat-coalgebra title="Payload Throat Endofunctor and Pointed Coalgebras (MODEL)"}
Let $O$ be a set of payloads and let $\mathbf1=\{*\}$. The **payload throat endofunctor** is defined on sets by

$$
F_O(X)=O\times(\mathbf1\sqcup X_{42}).
$$

A **pointed $F_O$-coalgebra** is a triple $(S,s_0,\gamma)$, where $S$ is a set of states, $s_0\in S$ is the initial state and $\gamma\colon S\to F_O(S)$ is the transition. If $\gamma(s)=(o,*)$, it emits $o$ and stops. If $\gamma(s)=(o,s')$, it emits $o$ and takes $s'$ as the next state. Applying $\gamma$ repeatedly from $s_0$ produces a finite or infinite sequence of payloads, called the **readout**.

The Continuation uses only **effective** coalgebras: the elements of $S$ and $O$ have finite encodings, and $\gamma$ is a computable function defined everywhere.
:::

The word "coalgebra" sounds abstract, but only two things are involved: a program $\gamma$ that can be written down in full and a starting datum $s_0$. It differs from an inductive definition in direction. Induction builds upward from a least element. Coinduction unfolds outward from a state, and the user decides how far to go.

::: {.example #ex-om-appd-limb-unfolding title="Splitting 8255 into Two Pieces (NUM)"}
Take $S=\mathbb Z_{\ge0}$ and $O=\{0,\dots,2729\}$. Let $\gamma(N)$ emit $N\bmod2730$. If $\lfloor N/2730\rfloor=0$ it stops, and otherwise this quotient becomes the next state. Start from $8255=3\cdot2730+65$. The first step emits $65$ and hands over the state $3$. The second step emits $3$ and stops. The readout is $(65,3)$, and $65+3\cdot2730=8255$.
:::

Replace $\gamma$ by the rule "emit the interval between two adjacent Pell fractions and hand over the next pair of integers", and a stream that never stops closes in on $\sqrt2$. In both cases the program and the state at any moment are finite, while the number of steps has no upper bound. Here "infinite" means only that another step is always possible, which is potential infinity.

This reading has a boundary that must be respected. In classical set theory, if coalgebras need not be effective, all possible readouts together also form a set, the union of the nonempty finite sequences and the infinite sequences over $O$. As soon as $O$ has two elements, that set is uncountable. The Continuation does not treat the totality as an object. It handles pointed effective coalgebras one at a time. There are only countably many programs, but no procedure decides which of them are total and have the properties we need, so every stream must carry its own proof.

## 19.4 A Map of the Five Pillars {#sec-om-appd-pillar-map}

With carrier and stream in place, each pillar takes what it needs. The table lists the central witness of each chapter that follows and the chapters of the six volumes it continues.

| Pillar | Finite witness | Tools used | Chapter | Continues |
| :--- | :--- | :--- | :--- | :--- |
| **Logic and sets** | Exactly $5^3=125$ words satisfy $P\star P=P$, and they correspond one to one with the axis-parallel affine subspaces of $\mathbb F_4^3$. Eight of them form a Boolean algebra isomorphic to the power set of a three-element set | The composition $\star$ of [Section 19.2](#sec-om-appd-carrier) | [Idempotent projections and the Boolean core](ch20-idempotent-projections-and-boolean-kernel.md#sec-om-appd-idempotent-logic) | [Chapter 1](ch01-axiom-omega-and-cic.md) |
| **Arithmetic and number theory** | $2730=2\cdot3\cdot5\cdot7\cdot13$. Addition and multiplication modulo $2730$ split into five residue channels with no carry between them, and larger integers unfold limb by limb | Code words $0$ to $2729$ and the terminating streams of [Section 19.3](#sec-om-appd-throat-stream) | [The five-prime residue ring modulo 2730 and limb streams](ch21-crt-2730-and-limb-streams.md#sec-om-appd-crt-2730) | [Chapter 13](ch13-computable-arithmetic-horizon.md), [Chapter 14](ch14-adelic-closure-and-hurwitz-primes.md) |
| **Constructive real numbers** | Since $p_k^2-2q_k^2=(-1)^{k+1}$, the intervals between adjacent Pell fractions tighten at every step around $\sqrt2$ | The non-terminating streams of [Section 19.3](#sec-om-appd-throat-stream) | [Pell interval streams and computable reals](ch22-pell-interval-streams.md#sec-om-appd-pell-streams) | [Chapter 12](ch12-algebraic-extensions-and-schur-positivity.md), [Chapter 13](ch13-computable-arithmetic-horizon.md) |
| **Geometry and topology** | A multiplication on integer pairs gives the rational circle group, and the octahedral cochains $2^6\to2^{12}\to2^8$ detect whether there is a loop that cannot be filled in | Homogeneous integer pairs and bitwise exclusive or on twelve edges | [The rational circle group and octahedral mod-2 cochains](ch23-rational-circle-and-octahedral-cochains.md#sec-om-appd-circle-and-cochains) | [Chapter 2](ch02-homogeneous-projective-line.md), [Chapter 9](ch09-telescoping-stokes-and-arc-manifold.md) |
| **Calculus** | Substituting $x+\eta$ in a ring where $\eta^3=0$ reads off $P$, $P'$ and the divided second derivative $P^{[2]}$ in one evaluation | Any commutative ring with identity, including $\mathbb F_4$ | [Divided-power derivatives in nilpotent jet rings](ch24-divided-power-jets.md#sec-om-appd-divided-power-jets) | [Chapter 7](ch07-second-order-jet-calculus.md) |

The "tools used" column shows that the five chapters do not lean equally on the 12-bit word. Chapter 20 takes all its 12-bit assertions from $\mathcal M_{4096}$, states its theorems for general rings, and ends with $\kappa_6$ and the bitwise operations, a separate calculus on six-bit words. It should be read first. Chapter 21 switches to arithmetic modulo $2730$ on the same code words and uses a stream for the first time. Chapter 22 lets the stream run without stopping and reads best directly after Chapter 21. In Chapter 23, the rational circle group does not depend on the three chapters before it and continues Chapter 2, while the cochain complex returns to the 4096 code words with exclusive or on edges as the operation. Chapter 24 asks nothing special of its ring. When the ring is $\mathbb F_4$, it comes back to the four numbers of [Section 19.2](#sec-om-appd-carrier): $\mathbb F_4[\eta]/(\eta^3)$ has exactly $4^3=64$ elements, so one jet fits into six bits.

::: {.figure src="ch19-five-pillar-map"}
**One word and one stream, and each pillar takes what it needs.** Top left is the 12-bit word of [@def-om-appd-carrier]. Its halves $a$ and $b$ each have three axes of two bits, which gives $2^{12}=4096$ values in all. Top right is the throat stream of [@def-om-appd-throat-coalgebra] (`MODEL`), which emits a piece at each step and hands over the next state. The cyan rail runs from the word to Chapters 20, 21 and 23, and the violet rail runs from the stream to Chapters 21 and 22. In Chapter 23 only the cochain half is tied to the word. The dashed cyan link to Chapter 24 holds only when the ring is $\mathbb F_4$.
:::

Two echoes between the chapters are worth watching for. The idempotent words of Chapter 20 and the Chinese remainder basis of Chapter 21 both solve $e^2=e$. The former cut out subspaces, and the latter cut out prime channels. The Pell norm of Chapter 22 and the circle group of Chapter 23 both advance by the multiplicativity of a quadratic form, which is $p^2-2q^2$ in one case and $p^2+q^2$ in the other. Readers interested in a single branch can go straight to its chapter after [Section 19.2](#sec-om-appd-carrier) or [Section 19.3](#sec-om-appd-throat-stream).

## 19.5 The Six-Tuple Model and Its Boundary with ZFC {#sec-om-appd-demarcation}

The five witnesses can be gathered under one name. This is classification, not inference. Setting them side by side yields no conclusion that an individual chapter has not argued for.

::: {.definition #def-om-appd-six-tuple title="The Six-Tuple Model on Closed 4096 and Throat 42 (MODEL)"}
The five-pillar reconstruction model is the six-tuple

$$
\mathfrak F_{4096}=\Bigl((\mathcal E_{125},\mathcal B_8,\kappa_6),\;(\mathbb Z/2730\mathbb Z,\Phi,\gamma_{\mathrm{limb}}),\;\mathcal S^{\mathrm{real}}_{42},\;(\mathbb{QP}^1,\odot,C),\;(C^\bullet(\mathcal O;\mathbb F_2),d_0,d_1,d_1^{\mathrm{wh}}),\;R[\eta]/(\eta^3)\Bigr),
$$

with the following components:

1. $\mathcal E_{125}$ is the set of idempotents of $\mathcal M_{4096}$, $\mathcal B_8=\{(a,0)\colon a_i\in\{0,1\}\}$ is the eight-element Boolean algebra inside it, and $\kappa_6$ is the involution on 6-bit words that, on the two bits of each axis, exchanges `00` with `11` and fixes `01` and `10`;
2. $\Phi$ is the residue isomorphism from $\mathbb Z/2730\mathbb Z$ to $\mathbb Z/2\times\mathbb Z/3\times\mathbb Z/5\times\mathbb Z/7\times\mathbb Z/13$, and $\gamma_{\mathrm{limb}}$ is the remainder-and-quotient coalgebra on $\mathbb Z_{\ge0}$;
3. $\mathcal S^{\mathrm{real}}_{42}$ is the family of effective pointed coalgebras whose payloads are rational closed intervals and whose readouts never stop, where the $k$-th interval $I_k$ satisfies $I_{k+1}\subseteq I_k$ and has width at most $2^{-k}$;
4. $C([p:q])=\bigl(\frac{q^2-p^2}{p^2+q^2},\frac{2pq}{p^2+q^2}\bigr)$ is the Cayley map from $\mathbb{QP}^1$ to the rational unit circle $S^1(\mathbb Q)$, and $[p_1:q_1]\odot[p_2:q_2]=[p_1q_2+q_1p_2:q_1q_2-p_1p_2]$;
5. $C^\bullet(\mathcal O;\mathbb F_2)$ is the mod-2 cochain complex of the regular octahedron, and $d_1^{\mathrm{wh}}$ is the coboundary after a pair of opposite faces has been removed;
6. $R[\eta]/(\eta^3)$ is the second-order jet ring over an effectively represented commutative ring $R$ with identity.
:::

Item 4 follows the notation of [Chapter 2](ch02-homogeneous-projective-line.md#sec-ch02-circle-multiplication). The companion volume writes the same operation and map as $\boxplus$ and $\Psi_{\mathrm{Cay}}$. Item 6 follows the terminology of [Chapter 7](ch07-second-order-jet-calculus.md). The companion volume calls this ring "third-order nilpotent" because $\eta^3=0$. Chapter 7 calls it "second-order" because terms are kept up to $\eta^2$. The ring is the same.

Before setting the six-tuple beside classical set theory, ZFC, we should say what is being compared. Every object above exists in ZFC, and the two sides agree on every finite computation about them. They differ only in which objects are admitted. ZFC accepts completed infinite sets and their power sets. The model accepts only finite data and the programs that generate them piece by piece. Accordingly, $\mathbb Z_{\ge0}$, $\mathbb{QP}^1$ and $\mathcal S^{\mathrm{real}}_{42}$ in the six-tuple are read as types of finitely encoded objects. We use one object at a time and never require a finished list. This is a reading (`MODEL`). It neither eliminates the natural numbers nor refutes completed infinity. The table records, branch by branch, what the witness covers and what is explicitly left outside.

| Branch | Usual route in ZFC | Witness in the Continuation | What it covers | What is left outside |
| :--- | :--- | :--- | :--- | :--- |
| **Logic and sets** | First-order logic with separation, which takes subsets of a given set by a property | 125 idempotent words and the Boolean algebra $\mathcal B_8$ | Finite propositional operations on three axes, with a subspace and the operation that extracts it written as one word | Quantifiers and general set constructions, the 288 oblique lines and 72 oblique planes of $\mathbb F_4^3$, and a consequence relation that respects the negation of $\mathcal B_8$, $\kappa_6$ and $\star$ together |
| **Natural numbers and arithmetic** | The axiom of infinity supplies a completed $\omega$ | The five-channel ring modulo $2730$ and limb expansion | Addition, subtraction and multiplication modulo $2730$ without carries between channels, and a finite base-$2730$ expansion of every nonnegative integer | Carries between limbs, overflow and comparison of size, which need separate work, and the natural numbers as a completed object, since they serve only as a type of states |
| **Real numbers** | Dedekind cuts or Cauchy sequences give an uncountable $\mathbb R$ | Streams of rational intervals with a modulus of convergence, with $\sqrt2$ as the example | Exactly the computable real numbers | Noncomputable reals such as Chaitin's $\Omega$ and the limit of a Specker sequence, and a general decision procedure for equality of two streams |
| **Geometry and topology** | Manifolds, arc length and angle, usually with $\sin$, $\cos$ and $\pi$ | The rational circle group and octahedral mod-2 cochains | Exact closure of rotations at rational points, and complete counts of first cohomology for the sphere and the annulus, determined for every coefficient group on bipyramid triangulations | Arc length and angles with irrational coordinates, such as $60^\circ$, together with general manifolds and the integral cohomology of surfaces other than bipyramids |
| **Calculus** | $\varepsilon$–$\delta$ limits on $\mathbb R$ | One evaluation in $R[\eta]/(\eta^3)$ | Polynomials, and rational expressions whose denominator is invertible at the point | General continuous or differentiable functions, and the integration theory that recovers a function from its derivative |
| **Higher nonconstructive objects** | Iterated power sets and the full axiom of choice | No counterpart is provided | By definition the model admits only effectively encoded objects | Uncountable power sets and the nonmeasurable sets used in the Banach–Tarski decomposition |

Three entries deserve a further word.

**"Exactly the computable reals" depends on widths tending to zero.** A computable sequence of nested intervals with widths at most $2^{-k}$ determines a unique real number, and the endpoints of $I_k$ compute it to any required precision. Conversely, if $x$ is computable, choose rationals $r_k$ with $\lvert x-r_k\rvert\le2^{-k-1}$ and put $I_k=\bigcap_{j\le k}[r_j-2^{-j-1},\,r_j+2^{-j-1}]$. This is a stream of the required kind (manual derivation). The bound $2^{-k}$ is only a uniform way of writing. Whenever the widths of computable nested rational intervals tend to zero, a term-by-term search finds, for every $k$, a level $f(k)$ whose width is at most $2^{-k}$, and taking the level $\max(f(0),\dots,f(k))$ as the new level $k$ gives this bound (the frozen declaration [`sampling_reaches_dyadic_rate`](lean:D5/S3/Analysis/IntervalStreams/DyadicLevelShifts.sampling_reaches_dyadic_rate) proves this step for a given $f$). What cannot be dropped is that the widths tend to zero. Specker constructed a computable, monotone, bounded sequence of rationals whose limit is not computable. Pair it with a fixed upper bound and the resulting intervals are still computable and still nested, but their widths stay above a positive number. What the model excludes is that limit, not the sequence of rationals.

**"No carries" holds only inside one limb.** Modulo $2730$ the five channels do not interfere, but what they return is a residue. The sum $777+2026=2803$ has gone once around, and the channels retain only $73$. These residues alone cannot tell whether the sum is $73$ or $2803$. Reconstructing a summand as an integer and comparing, $73<777$, shows that one turn was made. Otherwise the carry must be stored separately during the addition.

**The last row is a choice, not a refutation.** The model does not prove that uncountable sets fail to exist or that the axiom of choice is inconsistent. It simply leaves such objects out of its domain. As with the one-way shadow functor of [Chapter 18](ch18-zero-axiom-kernel-and-shadow-bridge.md), classical analysis remains available in the outer layer.

## 19.6 Evidence Tiers and Sources {#sec-om-appd-evidence}

The five chapters that follow mix evidence of different strengths. Their places in the six tiers of [Appendix B.2](appendix-b.md#sec-om-appb-epistemic-ledger) are as follows.

::: {.remark #rem-om-appd-evidence-and-literature title="Evidence Tiers and Literature (Manual Derivation, NUM, MODEL and Literature Results)"}
**Evidence tiers.**

- **Frozen Lean theorems.** A theorem box or inline reference with a Lean link rests on the linked frozen declaration and claims nothing beyond it. Its axiom status is settled by the records of its declaration row and is not changed by its inclusion in the Continuation. A declaration whose strict side records `strict_omega.axioms: []` belongs to Tier 1. The others are built on Mathlib and are not counted as axiom-free: where the row records official `axioms`, they lie within the three standard ones, and where that field is absent, the three standard axioms are only a permitted upper bound. The ledger of Appendix B counts the declarations of the Continuation by the same rule as those of the six volumes and places those built on Mathlib in Tier 3. The frozen theorems and definitions cited in the Continuation are all listed, with their axiom records, in the [Continuation index of Appendix A](appendix-a.md#sec-om-appa-continuation-index).
- **Manual derivations and literature results (Tier 4).** The arguments in this chapter about the direct product decomposition and computable reals, and the passages marked "manual derivation" in every chapter, are argued in full within the Continuation. They are the responsibility of the author and reviewers and are not counted as Lean verification. Passages marked "literature result" rest on the sources cited.
- **Exact arithmetic (Tier 5, `NUM`).** Examples and counts marked `NUM` involve only integers, fractions and finite sets, and can be recomputed line by line or enumerated case by case. A finite enumeration speaks only for the cases it covers.
- **Models and open problems (Tier 6).** [@def-om-appd-throat-coalgebra], [@def-om-appd-six-tuple] and readings such as "throat", "potential infinity" and "data as operation" are `MODEL`. The questions in [@prob-om-appd-open-frontiers] are `OPEN`.

**Literature.** None of the classical results behind the pillars originates in this book.

- **Set theory and choice.** E. Zermelo, "Untersuchungen über die Grundlagen der Mengenlehre. I" (*Math. Ann.* **65**, 261–281, 1908, [10.1007/BF01449999](https://doi.org/10.1007/BF01449999)); A. Fraenkel, "Zu den Grundlagen der Cantor-Zermeloschen Mengenlehre" (*Math. Ann.* **86**, 230–237, 1922, [10.1007/BF01457986](https://doi.org/10.1007/BF01457986)); S. Banach and A. Tarski, "Sur la décomposition des ensembles de points en parties respectivement congruentes" (*Fund. Math.* **6**, 244–277, 1924, [10.4064/fm-6-1-244-277](https://doi.org/10.4064/fm-6-1-244-277)).
- **Boolean algebra and many-valued logic.** G. Boole, *An Investigation of the Laws of Thought* (1854, [10.5962/bhl.title.29413](https://doi.org/10.5962/bhl.title.29413)); M. H. Stone, "The theory of representations for Boolean algebras" (*Trans. Amer. Math. Soc.* **40**, 37–111, 1936, [10.1090/S0002-9947-1936-1501865-8](https://doi.org/10.1090/S0002-9947-1936-1501865-8)); J. M. Dunn, "Intuitive semantics for first-degree entailments and 'coupled trees'" (*Philos. Stud.* **29**, 149–168, 1976, [10.1007/BF00373152](https://doi.org/10.1007/BF00373152)); N. D. Belnap, "A useful four-valued logic" (in *Modern Uses of Multiple-Valued Logic*, 5–37, 1977, [10.1007/978-94-010-1161-7_2](https://doi.org/10.1007/978-94-010-1161-7_2)); G. Priest, "The logic of paradox" (*J. Philos. Logic* **8**, 219–241, 1979, [10.1007/BF00258428](https://doi.org/10.1007/BF00258428)).
- **Congruences and potential infinity.** *Sunzi Suanjing*, Book III, Problem 26; C. F. Gauss, *Disquisitiones Arithmeticae* (1801, Article 36, [10.5479/sil.324926.39088000932822](https://doi.org/10.5479/sil.324926.39088000932822)), and his letter to H. C. Schumacher of 12 July 1831 (*Briefwechsel zwischen C. F. Gauss und H. C. Schumacher*, ed. C. A. F. Peters, vol. 2, no. 396, Altona, 1860).
- **Coalgebra.** J. J. M. M. Rutten, "Universal coalgebra: a theory of systems" (*Theoret. Comput. Sci.* **249**, 3–80, 2000, [10.1016/S0304-3975(00)00056-6](https://doi.org/10.1016/S0304-3975%2800%2900056-6)).
- **Computable and constructive analysis.** A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem" (*Proc. London Math. Soc.* (2) **42**, 230–265, 1936, [10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230)); E. Specker, "Nicht konstruktiv beweisbare Sätze der Analysis" (*J. Symb. Logic* **14**, 145–158, 1949, [10.2307/2267043](https://doi.org/10.2307/2267043)); E. Bishop, *Foundations of Constructive Analysis* (1967); G. J. Chaitin, "A theory of program size formally identical to information theory" (*J. ACM* **22**, 329–340, 1975, [10.1145/321892.321894](https://doi.org/10.1145/321892.321894)).
- **Rational geometry and cohomology.** A. Cayley, "Sur quelques propriétés des déterminants gauches" (*J. Reine Angew. Math.* **32**, 119–123, 1846, [10.1515/crll.1846.32.119](https://doi.org/10.1515/crll.1846.32.119)); N. J. Wildberger, *Divine Proportions* (2005); H. Poincaré, "Analysis Situs" (*J. Éc. Polytech.* (2) **1**, 1895); J. W. Alexander, "On the chains of a complex and their duals" (*Proc. Natl. Acad. Sci. USA* **21**, 509–511, 1935, [10.1073/pnas.21.8.509](https://doi.org/10.1073/pnas.21.8.509)); A. N. Hirani, *Discrete Exterior Calculus* (Ph.D. thesis, California Institute of Technology, 2003, [10.7907/ZHY8-V329](https://doi.org/10.7907/ZHY8-V329)).
- **Divided-power derivatives and nilpotent jets.** H. Hasse and F. K. Schmidt, "Noch eine Begründung der Theorie der höheren Differentialquotienten in einem algebraischen Funktionenkörper einer Unbestimmten" (*J. Reine Angew. Math.* **177**, 215–237, 1937, [10.1515/crll.1937.177.215](https://doi.org/10.1515/crll.1937.177.215)); A. Weil, "Théorie des points proches sur les variétés différentiables" (in *Géométrie différentielle*, Colloques Internationaux du CNRS **52**, 111–117, Strasbourg, 1953); A. Kock, *Synthetic Differential Geometry* (second edition, 2006, [10.1017/CBO9780511550812](https://doi.org/10.1017/CBO9780511550812)).
:::

## 19.7 Three Directions That Remain Open {#sec-om-appd-open}

The entries in the last column of the table are not all equally distant. Some have known answers that have yet to be connected to the 12-bit word. Some are blocked by a known obstruction. Only the rest are questions, so each item below first sets aside what is already known.

::: {.problem #prob-om-appd-open-frontiers title="Oblique Subspaces and Consequence, Internal Analysis on Interval Streams, and Convergence Bounds for Jet Grids (OPEN)"}
1. **Oblique subspaces, consequence and power objects.** If the axes are allowed to mix and the multiplier becomes a $3\times3$ matrix over $\mathbb F_4$, a transformation occupies $18+6=24$ bits, and every nonempty affine subspace is the image of some idempotent affine map. The cost is that the projection is no longer unique, and even when two images meet, a product need not give their intersection: $Q(x)=(x_1+x_2,\,0,\,0)$ and $R(x)=(0,\,x_1+x_2,\,0)$ are both idempotent, their images meet only at the origin, and yet the image of $Q\circ R$ is the whole first axis (manual derivation). For axiswise idempotents it is otherwise: when the images meet, the product gives exactly their intersection (see [Chapter 20](ch20-idempotent-projections-and-boolean-kernel.md#sec-om-appd-idempotent-logic)). The lattice of linear subspaces of $\mathbb F_4^3$ has no orthocomplementation (put dimension $3$ into [@thm-om-appd-orthocomplement-classification], as explained after this problem), so the orthomodular structure of quantum logic cannot be carried over unchanged. On the four states of one axis, Belnap's definition supplies a consequence relation that reduces to the classical one on `00` and `11`. The open questions are whether composition of words together with one uniform negation, in $\mathcal M_{4096}$ or a coupled extension, can realize intersections and sums of oblique subspaces (the image of a product always lies inside the image of its leftmost factor, so composing two given projections cannot produce their sum unless one image contains the other, and in that case the sum is simply the larger image and needs no composition; the join of $\mathcal B_8$ is likewise obtained through negation), with the negation of $\mathcal B_8$, the negation $\kappa_6$ and the composition $\star$ all respecting one consequence relation, and what kind of power objects the category assembled from effective throat coalgebras has, obtained without borrowing ambient power sets. The classical construction of the effective topos (J. M. E. Hyland, "The effective topos", in *The L. E. J. Brouwer Centenary Symposium*, 165–216, 1982, [10.1016/S0049-237X(09)70129-6](https://doi.org/10.1016/S0049-237X%2809%2970129-6)) is the benchmark for comparison, not the answer.
2. **Internal analysis on interval streams.** Arithmetic on computable reals, including inversion away from zero, is standard in computable analysis. Addition, multiplication and inversion away from zero on rational interval streams now have frozen theorems, all of which are stated directly on streams, express equivalence by overlapping at every level, and take no quotient of streams: the versions for general ordered rings and fields are built on Mathlib, and the versions for rational endpoints use only `OmegaInit` and `OmegaMath`, with no axiom in the strict record, and the levels to read when a result is re-indexed to the required rate are proved in the same strict library (see [Chapter 22](ch22-pell-interval-streams.md#sec-om-appd-stream-arithmetic)). What remains is to carry the re-indexed operations onto $\mathcal S^{\mathrm{real}}_{42}$ inside this strict library, and to develop integration and spectral theory there internally, using only streams and the relation of overlapping at every level, with formal proofs. Convergence theorems must carry explicit moduli: Specker's example shows that monotonicity and boundedness alone do not yield a computable limit. On the topological side, the first integral cohomology of the fixed annulus is simply $\mathbb Z$. Reduction modulo $2$ gives $\mathbb F_2$, and subdivision does not change the result. The unsettled case is the limit when every level opens new holes, so that the space itself changes with the level.
3. **Jet grids and continuum equations.** [Chapter 8](ch08-dfinite-jets-and-cayley-unification.md) already supplies exponential, trigonometric and Cayley jets, with their formal composition, in jet rings of arbitrary order. What remains is to couple formal jets to interval streams carrying effective error bounds, giving a calculus of differentiation closed under computable elementary and special functions. For partial differential equations, stability and convergence of linear difference schemes have a classical theory (P. D. Lax and R. D. Richtmyer, "Survey of the stability of linear finite difference equations", *Comm. Pure Appl. Math.* **9**, 267–293, 1956, [10.1002/cpa.3160090206](https://doi.org/10.1002/cpa.3160090206)). Whether particular schemes built from grids over $R[\eta]/(\eta^3)$ admit explicit error bounds for wave equations, and especially for nonlinear curvature flows, remains to be proved.
:::

Item 1 says that the lattice of linear subspaces of $\mathbb F_4^3$ has no orthocomplementation. An orthocomplementation is an inclusion-reversing involution $U\mapsto U^\perp$ with $U\cap U^\perp=0$ and $U+U^\perp=V$, where $V$ is the whole space. When there are only finitely many scalars, the question of which spaces have one is completely settled.

::: {.theorem #thm-om-appd-orthocomplement-classification title="Existence of Orthocomplements over a Finite Division Ring" lean="D5/S3/Geometry/FiniteGeometry/SubspaceOrthocomplements.exists_orthocomplement_iff"}
Let $K$ be a finite division ring and let $V$ be a vector space over $K$, not assumed finite-dimensional. The lattice of subspaces of $V$ has a map $U\mapsto U^\perp$ such that

1. $U\subseteq W$ implies $W^\perp\subseteq U^\perp$;
2. $(U^\perp)^\perp=U$;
3. $U\cap U^\perp=0$ and $U+U^\perp=V$,

if and only if $\dim V\le1$, or $\dim V=2$ and $\lvert K\rvert$ is odd.
:::

::: {.proof}
In dimension above $2$ there is always a one-dimensional subspace $U\subseteq U^\perp$, which contradicts part 3. In dimension $2$ the map $U\mapsto U^\perp$ pairs off the $\lvert K\rvert+1$ one-dimensional subspaces and leaves none in place, so $\lvert K\rvert+1$ is even. Conversely, when their number is even, pair them off in any way and exchange $0$ with $V$ to obtain the required map. In dimension at most $1$, exchanging $0$ with $V$ is enough. The full proof is checked by the Lean kernel.
:::

Now take $K=\mathbb F_4$ (manual derivation). The space $\mathbb F_4^3$ has dimension $3$ and therefore no orthocomplementation. Neither has $\mathbb F_4^2$, because $4$ is even.

Above dimension $2$ the obstruction is not specific to orthocomplements. Whenever $K$ is finite and $\dim V>2$, every anti-automorphism of the lattice of subspaces, meaning an invertible map $U\mapsto U^\perp$ that reverses inclusion together with its inverse, has a one-dimensional subspace $U\subseteq U^\perp$. It need not be an involution, and it need not send subspaces to complements ([`exists_self_orthogonal`](lean:D5/S3/Geometry/FiniteGeometry/SubspaceOrthocomplements.exists_self_orthogonal)).

In dimension three, if $U\mapsto U^\perp$ is also an involution, such subspaces can be counted. In a finite projective plane of order $n$ every line carries $n+1$ points, and the order is at least $2$. The $21$ one-dimensional and $21$ two-dimensional subspaces of $\mathbb F_4^3$ are the points and lines of a projective plane of order four. A **polarity** of a plane sends points to lines in such a way that whenever $p$ lies on the image of $q$, $q$ also lies on the image of $p$. A point that lies on its own image is called an **absolute point**.

::: {.theorem #thm-om-appd-polarity-absolute-points title="The Number of Absolute Points of a Polarity" lean="D5/S3/Geometry/FiniteGeometry/PolarityAbsolutePoints.absolute_point_count"}
Let $n$ be the order of a finite projective plane. Let $\varphi$ send every point to a line so that, for any two points $p,q$, $p\in\varphi(q)$ implies $q\in\varphi(p)$. Let $N$ be the number of points $p$ with $p\in\varphi(p)$.

1. If $n$ is not a perfect square, then $N=n+1$.
2. If $n=s^2$ for a natural number $s$, then $N=s^2+1+2ks$ for some natural number $k$ with $2k+s\le s^2$.
:::

::: {.proof}
Compute one trace. Symmetry forces $\varphi$ to be a bijection. Put $A_{pq}=1$ if $p\in\varphi(q)$ and $0$ otherwise. Then $A$ is symmetric and $A^2=nI+J$, where $J$ is the all-ones matrix. The eigenvalue of $A$ on the all-ones vector is $n+1$, and on vectors orthogonal to it the only possible eigenvalues are $\pm\sqrt n$. Their multiplicities add up to the even number $n^2+n$, so they differ by an even number $2k$, and $N=\operatorname{tr}A=n+1+2k\sqrt n$ for an integer $k$. If $\sqrt n$ is irrational, $k$ must be $0$. If $n=s^2$, counting absolute points line by line bounds $k$ from both sides. The full proof is checked by the Lean kernel.
:::

Every polarity therefore has at least $n+1$ absolute points. In the plane of $\mathbb F_4^3$ we have $n=4$ and $s=2$, and the condition $2k+2\le4$ leaves only $k=0,1$, so there are either $5$ or $9$ absolute points (manual derivation). Both numbers occur (manual derivation, also enumerated over all $21$ points, `NUM`). For the polarity given by $x_1y_1+x_2y_2+x_3y_3=0$, absolute points satisfy $x_1^2+x_2^2+x_3^2=(x_1+x_2+x_3)^2=0$, and these are exactly the $5$ points of one line. For the polarity given by $x_1y_1^2+x_2y_2^2+x_3y_3^2=0$, absolute points satisfy $x_1^3+x_2^3+x_3^3=0$. Every nonzero element has cube $1$, so exactly two coordinates are nonzero, which gives $3\cdot3=9$ points.

Without symmetry a congruence still survives. Let $\varphi$ and $\psi$ both send points to lines so that $p\in\varphi(q)$ implies $q\in\psi(p)$. Such a $\varphi$ is called a **correlation**. The number $a$ of its absolute points satisfies $n\mid(a-1)^2$ ([`correlation_absolute_point_count`](lean:D5/S3/Geometry/FiniteGeometry/PolarityAbsolutePoints.correlation_absolute_point_count)). Since $n\ge2$ does not divide $1$, $a$ cannot be $0$. For $n=4$ the congruence says only that $a$ is odd (manual derivation).

The four declarations cited in this section are built on Mathlib. Their frozen records list the axioms `propext`, `Classical.choice` and `Quot.sound`, so they are not counted as axiom-free. What they formalize is classical (literature result). For absolute points, P. Dembowski, [*Finite Geometries*](https://link.springer.com/book/10.1007/978-3-642-85820-6) (Springer, 1968, Section 3.3, pp. 151–153), credits the congruence above and the general count $n+1+2r\sqrt n$ for polarities, with an integer $r\ge0$, to R. W. Ball ("Dualities of finite projective planes", *Duke Math. J.* **15**, 929–940, 1948) and to Hoffman, Newman, Straus and Taussky (1956). According to the same section, R. Baer first proved that a polarity has at least $n+1$ absolute points, and exactly $n+1$ when $n$ is not a perfect square ("Polarities in finite projective planes", *Bull. Amer. Math. Soc.* **52**, 77–93, 1946, [10.1090/S0002-9904-1946-08506-7](https://doi.org/10.1090/S0002-9904-1946-08506-7)). The upper bound $n\sqrt n+1$ in square order is credited to M. Seib ("Unitäre Polaritäten endlicher projektiver Ebenen", *Arch. Math.* **21**, 103–112, 1970, [10.1007/BF01220887](https://doi.org/10.1007/BF01220887)) by A. Bishnoi, S. Mattheus and J. Schillewaert, "Minimal multiple blocking sets" ([arXiv:1703.07843v3](https://arxiv.org/abs/1703.07843v3)).

For lattices of subspaces, Theorem 2.10 of C. Herrmann and M. S. Roddy ("Proatomic modular ortholattices: Representation and equational theory", [arXiv:1501.02477v1](https://arxiv.org/abs/1501.02477v1)) describes all finite modular ortholattices, and which finite-dimensional spaces have an orthocomplementation can be derived from it. The authors credit the description to Baer and to G. Birkhoff and J. von Neumann.

As for the one-dimensional subspace $U\subseteq U^\perp$ that every anti-automorphism has, the three-dimensional case says that every correlation of a finite projective plane has an absolute point (Dembowski, Section 3.3, result 1). In higher finite dimension it is a special case of a theorem on spherical buildings by A. Devillers, J. Parkinson and H. Van Maldeghem ("Automorphisms and opposition in twin buildings", [arXiv:1203.6172v1](https://arxiv.org/abs/1203.6172v1), Theorem 1.2 and the abstract). The proof of the cited declaration reduces directly to a three-dimensional subspace.

All three directions start from the same boundary. Finite data can be checked completely, and generating rules can be executed step by step, but the passage from a rule to its limit needs a proof of its own. The five chapters that follow set out to make the first two secure, and the first of them begins with the simplest equation, $P\star P=P$.
