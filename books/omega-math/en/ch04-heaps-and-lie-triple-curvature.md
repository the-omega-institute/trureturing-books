# Chapter 4 Origin-Free Heaps, Lie Triple Curvature, and Signed Spinor Double Covers

> *"What a curved sphere rejects is never algebraic rigor, but the flat obsession with a privileged origin and parallelogram addition; once binary addition yields to origin-free ternary transport, and unsigned overlap yields to the signed spinor cover, curvature and spin cease to be coordinate patches and emerge as the native skeleton of algebra itself."*

How many independent reading directions and how many states does a noncommutative comparison structure satisfying Laws I and II require? Among **all finite nonempty rational models whose operations stay entirely within the carrier**, this chapter gives exact answers: the full Gram matrix has rational rank at least $5$, the carrier has at least $6$ points, the matching-image readout on the permutation group $S_3$ attains both bounds, and up to isomorphism nothing else does. Lean verifies all of these. The eight symmetries of a square also attain rank $5$ (hand derivation), so minimum rank does not select a unique carrier. This comparison turns "minimal" into a mathematical question with explicit quantifiers, attainment, and equality cases; the complete argument is in the [finite closed comparison](#sec-ch04-finite-closed-comparison). Here $S_3$ is the six-element group, distinct from the three-sphere $S^3$ used later.

In Volume I ([Chapter 1](ch01-axiom-omega-and-cic.md) through [Chapter 3](ch03-canonical-ternion-manifold.md)), we built a zero-axiom, infinity-free, transcendental-free arithmetic from bare CIC using homogeneous projective pairs and canonical integer quaternions. Yet the moment one tries to do algebra directly on this curved three-dimensional carrier, two habits inherited from flat linear algebra break down. First, vector addition $\mathbf{a} + \mathbf{b}$ silently presupposes a privileged origin $\mathbf{0}$ and flat tangent superposition: adding two points on the unit sphere immediately pierces the shell unless the angle between them is exactly $120^\circ$. Second, the projective reading on integer quaternions identifies $p$ and $-p$. It therefore loses the $720^\circ$ period of a signed spinor.

This chapter resolves both obstructions and lays the nonlinear rational foundation of Volume II. We abolish origin-dependent flat addition in favor of origin-free heaps and their anchored group decompositions, together with the unique displacement formula that converts readings between base points, in which the order of multiplication matters; we pass from first-order commutators to the second-order "relation of relations"—the Lie triple system bracket—locking its three algebraic axioms (antisymmetry, Jacobi/Bianchi, and ternary derivation) and constant unit sectional curvature $K \equiv +1$ via zero-axiom kernel theorems in `OmegaInit` and `OmegaMath` without Christoffel symbols or charts; we establish the exact algebraic separation between projective ray feature rank $10$ and signed primitive Pythagorean spinor (`PythSpinor`) feature rank $5$, certifying the five-square form of the signed spinor kernel, the Pythagorean norm closure of the stereographic Cayley lift, the universal quadratic kernel bridge, and the six-beat $720^\circ$ double-cover orbit witness of `g120_spin` as zero-axiom kernel theorems; and we close with zero-axiom kernel theorems on the spinor ray kernel and the Hopf projection for quaternions over any commutative ring and on the bilateral two-point homogeneity of rational unit spinors, and by writing down integer bilateral rotors that turn one nonzero integer quaternion into any other of the same length that is not its antipode.

## 4.1 Abolishing Flat Addition: Origin-Free Heaps and Anchored Groups

In flat Euclidean space $\mathbb{R}^n$, binary addition $\mathbf{a} + \mathbf{b}$ is treated as primitive. Yet without first pinning down an external origin $\mathbf{0}$, the sum $\mathbf{a} + \mathbf{b}$ has no geometric meaning: moving the origin by $\mathbf{t}$ moves the sum point of the same two points by $-\mathbf{t}$. Only combinations whose coefficients sum to $1$ are independent of the choice of origin. If the coefficients may only be $\pm1$, two points can never reach the sum $1$; at least three are needed, and with exactly three the only choice, up to relabeling the points, is $\mathbf{a} - \mathbf{b} + \mathbf{c}$. It extracts the relative displacement from $\mathbf{b}$ to $\mathbf{a}$ and transports it onto $\mathbf{c}$.

On a curved noncommutative three-sphere, flat subtraction and addition disappear, replaced by the **origin-free heap** (or torsor) developed by H. Prüfer (1924), R. Baer (1929), and J. Certaine (1943). Without any external base point, the primitive operation is ternary comparison transport $[\mathbf{a}, \mathbf{b}, \mathbf{c}]$: taking $\mathbf{b}$ as a local relay bridge, it transfers the curved relation of $\mathbf{a}$ relative to $\mathbf{b}$ losslessly onto $\mathbf{c}$.

::: {.definition #def-ch04-origin-free-heap title="Origin-Free Heap and Ternary Comparison Structure"}
Let $\mathcal{M}$ be a nonempty set. A ternary operation $[-, -, -] : \mathcal{M}^3 \to \mathcal{M}$ is a **heap** operation if it satisfies the left and right Mal'cev cancellation laws and outer associativity for all $x, y, z, u, v \in \mathcal{M}$:

$$
[x, x, z] = z, \qquad [x, z, z] = x, \qquad \bigl[[x, y, z],\, u,\, v\bigr] = \bigl[x,\, y,\, [z, u, v]\bigr].
$$

If $\mathcal{M}$ is further equipped with a symmetric map $\kappa : \mathcal{M}^2 \to \mathbb{R}$ satisfying extensional separation $\kappa(x, y) = 1 \iff x = y$, nonnegativity $\kappa(x, y) \ge 0$, bilateral transport invariance $\kappa([x, u, v], [y, u, v]) = \kappa([u, v, x], [u, v, y]) = \kappa(x, y)$, and Gram positive semidefiniteness $\sum_{i,j} c_i c_j \kappa(x_i, x_j) \ge 0$ for all finite tuples and real coefficients, then $(\mathcal{M}, [-, -, -], \kappa)$ is called a **ternary comparison structure**.
:::

The ternary comparison structure in this definition corresponds to the frozen Lean structure [`TernaryComparison`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison). The cancellation laws, outer associativity, and every requirement on the readout agree item by item, except that the Lean structure does not require the carrier to be nonempty. It is built on Mathlib with real-valued readouts, and its frozen record lists the three axioms `propext`, `Classical.choice`, and `Quot.sound`.

This ternary syntax eliminates every privilege attached to an identity element $\mathbf{1}$: all points of $\mathcal{M}$ stand on equal footing. Only when an observer designates a temporary anchor $o \in \mathcal{M}$ does the heap induce an ordinary group `groupAt o`, in which both the ternary operation and iterated heap reflections collapse into exact algebraic identities. This step uses only Law I and no readout, so the theorem below does not need the real-valued structure above. Both cited declarations concern a ternary operation on an arbitrary type, where equality may be replaced by any equivalence relation that the operation respects, and both have the axiom record `[]` in the strict backend and in the official one.

::: {.theorem #thm-ch04-anchored-heap-and-reflection title="Anchored Group Decomposition and Iterated Heap Reflection Powers" lean="D5/S3/Algebra/Heap/AnchoredGroup.anchored_group_laws D5/S3/Algebra/Heap/ReflectionAndFolding.reflection_iff_powers"}
Let a ternary operation $[-, -, -]$ on $\mathcal{M}$ satisfy both cancellation laws and outer associativity of [@def-ch04-origin-free-heap]. No readout is required. Choose any anchor $o \in \mathcal{M}$ and define $x \star_o z := [x, o, z]$ and $x^{-1_o} := [o, x, o]$.

1. **Anchored group decomposition** ([`anchored_group_laws`](lean:D5/S3/Algebra/Heap/AnchoredGroup.anchored_group_laws)): $(\mathcal{M}, \star_o, o)$ is a group with identity $o$ (denoted `groupAt o`), and for all $x, y, z \in \mathcal{M}$,

   $$
   [x, y, z] = x \star_o y^{-1_o} \star_o z.
   $$

2. **Iterated reflection is equivalent to anchored powers** ([`reflection_iff_powers`](lean:D5/S3/Algebra/Heap/ReflectionAndFolding.reflection_iff_powers)): for any $a, b \in \mathcal{M}$ and any sequence $x : \mathbb{N} \to \mathcal{M}$, with powers taken in the anchored group `groupAt a`,

   $$
   \bigl(x_0 = a,\quad x_1 = b,\quad \forall\, n \in \mathbb{N},\; x_{n+2} = [x_{n+1}, x_n, x_{n+1}]\bigr) \iff \bigl(\forall\, n \in \mathbb{N},\; x_n = b^n\bigr).
   $$
:::

::: {.proof}
First verify the group axioms for `groupAt o`: identity laws are $[o, o, z] = z$ and $[x, o, o] = x$; associativity is outer associativity $[[x, o, y], o, z] = [x, o, [y, o, z]]$; right and left inverses follow from

$$
x \star_o x^{-1_o} = \bigl[x, o, [o, x, o]\bigr] = \bigl[[x, o, o], x, o\bigr] = [x, x, o] = o,
$$

$$
x^{-1_o} \star_o x = \bigl[[o, x, o], o, x\bigr] = \bigl[o, x, [o, o, x]\bigr] = [o, x, x] = o.
$$

The anchored decomposition follows immediately:

$$
x \star_o y^{-1_o} \star_o z = \bigl[x, o, [[o, y, o], o, z]\bigr] = \bigl[x, o, [o, y, [o, o, z]]\bigr] = \bigl[x, o, [o, y, z]\bigr] = \bigl[[x, o, o], y, z\bigr] = [x, y, z].
$$

For part 2, induct on $n$ in `groupAt a`: $x_0 = a = b^0$ and $x_1 = b = b^1$; assuming the claim for $n$ and $n + 1$, part 1 yields

$$
x_{n+2} = [x_{n+1}, x_n, x_{n+1}] = b^{n+1} \star_a (b^n)^{-1_a} \star_a b^{n+1} = b^{n+2}.
$$

Conversely, if $x_n = b^n$ for all $n$, then $x_0 = a$ and $x_1 = b$, and the same line read from right to left is the recurrence. The full proof is checked by the Lean kernel.
:::

The anchored decomposition says that every base point computes the same ternary transport. Now ask the converse question. Two observers each keep a base point of their own. How do their readings of one point convert into each other? Take a group $G$ with the heap $[x,y,z]=xy^{-1}z$. The observer at $p$ reads the point $x$ as $f_p(x):=p^{-1}x$, so that the observer's own position reads as the identity. The observer at $q$ reads $f_q(x)=q^{-1}x$. Move the point from $x$ to $xa$ by a right translation, and require $q$ to read at the new position what $p$ read at the old one. From $q^{-1}xa=p^{-1}x$, the displacement can only be $a=f_q(x)^{-1}f_p(x)$.

::: {.example #ex-ch04-base-change-s3 title="Changing Base Points in the Permutations of Three Letters, Where Order Matters"}
Compose permutations in $S_3$ from right to left, and take $p=e$, $q=(12)$, and $x=(23)$. The two readings are $f_p(x)=(23)$ and $f_q(x)=(12)(23)=(123)$.

1. **The correct order**: $a=f_q(x)^{-1}f_p(x)=(132)(23)=(13)$ moves the point to $xa=(23)(13)=(123)$. There $f_q(xa)=(12)(123)=(23)$, which is $f_p(x)$.
2. **The order reversed**: $f_p(x)f_q(x)^{-1}=(23)(132)=(12)$ moves the point to $(23)(12)=(132)$, where the reading is $(12)(132)=(13)\ne(23)$.
3. **The displacement depends on the point**: for $x=(13)$, $f_q(x)=(12)(13)=(132)$ and the displacement becomes $(123)(13)=(23)$.
:::

The recipe does not require the group to act on itself. Below, $X$ may be any type and may contain many orbits.

::: {.theorem #thm-ch04-base-change-transfer title="Unique Displacement, Composition, and Round Trip Between Readings" lean="D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_unique D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_comp D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_equivariant D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_reverse"}
Let $A$ be a group, not assumed commutative, with identity $e$. Let $X$ be any type and $(x,a)\mapsto x\cdot a$ any map $X\times A\to X$. Call a map $f:X\to A$ a **reading** if $f(x\cdot a)=f(x)a$ for all $x\in X$ and $a\in A$. For arbitrary maps $f,g:X\to A$ put

$$
T_{f\to g}(x):=x\cdot\bigl(g(x)^{-1}f(x)\bigr).
$$

1. **Unique displacement** ([`transfer_unique`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_unique)): if $g$ is a reading and $f$ is any map, then for all $x\in X$ and $a\in A$,

   $$
   g(x\cdot a)=f(x)\iff a=g(x)^{-1}f(x)\iff x\cdot a=T_{f\to g}(x).
   $$

The next three parts also assume $(x\cdot a)\cdot b=x\cdot(ab)$ for all $x,a,b$. They do not assume $x\cdot e=x$.

2. **Composition** ([`transfer_comp`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_comp)): if $g,h$ are readings and $f$ is any map, then $T_{g\to h}\bigl(T_{f\to g}(x)\bigr)=T_{f\to h}(x)$.
3. **Equivariance** ([`transfer_equivariant`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_equivariant)): if $f,g$ are readings, then $T_{f\to g}(x)\cdot a=T_{f\to g}(x\cdot a)$.
4. **Round trip** ([`transfer_reverse`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_reverse)): if $f,g$ are readings, then $T_{g\to f}\bigl(T_{f\to g}(x)\bigr)=x\cdot e$.
:::

::: {.proof}
Since $g(x\cdot a)=g(x)a$, solving $g(x)a=f(x)$ in the group gives part 1. Each of the other parts compares the readings of its two sides and then identifies the endpoints by the uniqueness in part 1. The full proof is checked by the Lean kernel.
:::

Taking $a=g(x)^{-1}f(x)$ in part 1 gives $g\bigl(T_{f\to g}(x)\bigr)=f(x)$ ([`transfer_reads`](lean:D5/S3/FiniteGroups/HeapDiscrepancy/OrbitReadingTransport.transfer_reads)). Back in the heap above, $T_{f_p\to f_q}(x)=x(q^{-1}x)^{-1}(p^{-1}x)=qp^{-1}x=[q,p,x]$ (hand derivation). The ternary transport is itself the change of base point. For every ternary operation satisfying Law I, $x\mapsto[q,p,x]$ is an isomorphism from `groupAt p` to `groupAt q` with inverse $x\mapsto[p,q,x]$, so the round trip becomes $[p,q,[q,p,x]]=x$. Composition becomes $[r,q,[q,p,x]]=[r,p,x]$, in which the relay $q$ cancels ([`left_change_isomorphism`](lean:D5/S3/Algebra/Heap/AnchoredGroup.left_change_isomorphism)). The right displacement is $x^{-1}(qp^{-1})x$. In a commutative group it equals $qp^{-1}$ everywhere; without commutativity it can vary with $x$, as in the example.

A displacement also needs a starting point. When $X$ has several orbits, the reading $f(x)$ gives only the position within an orbit. Moving back along $f(x)^{-1}$ to the point that reads as the identity records the orbit as well. Take two copies of $S_3$, one blue and one red, with a reading that ignores color. A blue $x$ returns to the blue identity and a red $x$ to the red one, and each has a unique description as a starting point plus a displacement.

::: {.theorem #thm-ch04-fixed-reading-coordinates title="An Identity-Reading Origin and a Displacement Form Unique Coordinates" lean="D5/S3/FiniteGroups/HeapDiscrepancy/FixedReadingCoordinates.fixed_coordinates_iff"}
Keep $A$, $X$, and the map $(x,a)\mapsto x\cdot a$ of [@thm-ch04-base-change-transfer]. Assume $(x\cdot a)\cdot b=x\cdot(ab)$ throughout, let $f:X\to A$ be a reading, and put $o_f(x):=x\cdot f(x)^{-1}$. Then for all $x,z\in X$ and $a\in A$,

$$
\bigl(z\cdot e=z,\quad f(z)=e,\quad z\cdot a=x\cdot e\bigr)
\iff
\bigl(z=o_f(x),\quad a=f(x)\bigr).
$$
:::

If the identity moves no point, so that $x\cdot e=x$, this equivalence says that $x\mapsto(o_f(x),f(x))$ is a bijection from $X$ onto the pairs of an identity-reading point and a group element (hand derivation). In the heap of a single group, $o_{f_p}(x)=p$, so the origin is the observer's own position. The strict records of the declarations on base changes and unique coordinates in this subsection use only `OmegaInit` and `OmegaMath` with axioms `[]`. Their official records use `Init` and `OmegaMath`, again with axioms `[]`. The two declarations of [@thm-ch04-anchored-heap-and-reflection] belong to the same zero-axiom layer.

### 4.1.1 The Finite Closed Comparison: Class, Question, and Exact Answer {#sec-ch04-finite-closed-comparison}

First fix the comparison class. Let $\mathcal C_{\mathrm{fin}}$ contain **every** finite nonempty set $M$ equipped with total maps $[-,-,-]:M^3\to M$ and $\kappa:M^2\to\mathbb Q$ such that the ternary operation satisfies both cancellation laws and outer associativity in [@def-ch04-origin-free-heap] for all variables. Require the reading to satisfy symmetry, $\kappa(x,y)=1\iff x=y$, nonnegativity, and bilateral transport invariance for all points:

$$
\kappa([x,u,v],[y,u,v])=\kappa([u,v,x],[u,v,y])=\kappa(x,y).
$$

Require a pair with reading zero and, for **every** finite sample $x_1,\ldots,x_m$ (including repetitions) and **all** $c_1,\ldots,c_m\in\mathbb Q$, require $\sum_{i,j}c_ic_j\kappa(x_i,x_j)\ge0$. Finally require an actual witness $[x,y,z]\ne[z,y,x]$. This is the finite rational class defined by Laws I and II together with noncommutativity; no minimum from Law III is assumed. Every operation stays in this same $M$, unlike a finite height horizon that expands when an operation leaves it.

Put $n=|M|$, index every point exactly once in $A=(\kappa(x,y))_{x,y\in M}$, and define $r=\operatorname{rank}_{\mathbb Q}A$. Separation gives unit diagonal, and weights $(1,-1)$ give $2-2\kappa(x,y)\ge0$, so all readings lie in $[0,1]$. On a fixed finite carrier the finite reading set has a minimum: if that minimum were $m_0>0$, no reading could be below $m_0/2$. Thus approaching zero arbitrarily closely is equivalent here to attaining zero.

**Finite comparison result.** Over the whole class $\mathcal C_{\mathrm{fin}}$, $\min r=5$ and $\min n=6$, with one object attaining $(r,n)=(5,6)$. The common attainer is unique up to an isomorphism preserving both the heap and the reading:

$$
M=S_3,\qquad [g,h,k]=gh^{-1}k,\qquad
\kappa_6(g,h)=\frac{\#\operatorname{Fix}(g^{-1}h)}{3}.
$$

Each of the four parts has a frozen declaration: $r\ge5$ ([`comparison_rank_ge_five`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.comparison_rank_ge_five)), $n\ge6$ ([`comparison_points_ge_six`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.comparison_points_ge_six)), the fact that $S_3$ with $\kappa_6$ satisfies every requirement and has rank exactly $5$ ([`three_letter_comparison`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.three_letter_comparison)), and uniqueness of the common attainer ([`minimal_comparison_unique`](lean:D5/S3/Quantum/AURICOmega/FiniteComparison/MinimalComparison.minimal_comparison_unique)). The rank in the declarations is the least number $m$ of terms needed to write the reading as $\sum_{k<m}f_k(x)g_k(y)$. It equals $\operatorname{rank}_{\mathbb Q}A$ by linear algebra. The declarations assume less than membership in $\mathcal C_{\mathrm{fin}}$. The bound $n\ge6$ uses no reading at all, only the three heap identities and one instance of $[x,y,z]\ne[z,y,x]$. Neither $r\ge5$ nor uniqueness needs Gram positivity. For $r\ge5$ even normalization, the zero reading, and nonnegativity can be relaxed: it is enough that $\kappa(x,y)=\kappa(x,x)$ only for $x=y$ and that $\sum_x\kappa(x,y)\ne0$ for at least one $y$. All four declarations have the axioms `[]` in the strict backend, and the official backend records `propext`.

Rank $r=5$ alone is not unique: below we construct and check an eight-point attainer (hand derivation). The following subsections give the written arguments behind these results, together with the parts outside the declarations, namely the eight-point object and all parameters of the six-point readings. They proceed from the heap–group correspondence to the full Gram quotient algebra, separate the constant direction from the noncommutative directions, and then establish attainment and the complete six-point readout classification. The rank measures the reading matrix, not physical dimension, coordinate count, or memory bits.

### 4.1.2 From an Arbitrary Heap to a Conjugacy-Invariant Group Reading

[@thm-ch04-anchored-heap-and-reflection] uses only Law I, so it applies directly to this rational class. Choose any $o\in M$ and set $xy=[x,o,y]$, $e=o$, and $x^{-1}=[o,x,o]$. This gives a group $G$ on the **same** finite set, with $[x,y,z]=xy^{-1}z$. An abelian group allows every outer-slot exchange. Conversely, any noncommuting $x,z$ give $[x,e,z]=xz\ne zx=[z,e,x]$. Thus actual outer-slot noncommutativity is exactly nonabelianness of $G$ ([`outer_order_matters_iff`](lean:D5/S3/Algebra/Heap/AnchoredGroup.outer_order_matters_iff)). In the other direction, the formula $xy^{-1}z$ on any group satisfies both cancellations, and both outer-associativity expressions equal $xy^{-1}zu^{-1}v$. Together, for a given anchor $o$, a ternary operation satisfies Law I exactly when it is $xy^{-1}z$ in some group with identity $o$ ([`heap_laws_iff_group`](lean:D5/S3/Algebra/Heap/AnchoredGroup.heap_laws_iff_group)). Both declarations hold on arbitrary types, finite or not, with the axiom record `[]` in both backends.

The two transports are simultaneous right multiplication by $u^{-1}v$ and simultaneous left multiplication by $uv^{-1}$, with multipliers ranging over the whole group. Set $f(g)=\kappa(e,g)$. Left invariance, symmetry, and right invariance give, respectively,

$$
\kappa(g,h)=f(g^{-1}h),\qquad
f(g^{-1})=f(g),\qquad f(a^{-1}ga)=f(g).
$$

The last identity follows directly from $\kappa(e,a^{-1}ga)=\kappa(a,ga)=\kappa(e,g)$. Hence $f(e)=1$, $0\le f(g)<1$ for $g\ne e$, and $f(g)=0$ for at least one $g\ne e$.

Rational positivity of the full matrix already includes every finite-sample test. For a sample with repetitions, combine weights at each point as $b_x=\sum_{i:x_i=x}c_i$; its quadratic form is exactly $b^{\mathsf T}Ab$. The converse takes the full-point sample. This proves a complete converse to the reduction: any finite nonabelian group and rational $f$ satisfying these value conditions, inversion symmetry, conjugacy invariance, zero-reaching, and rational positivity of $A_{g,h}=f(g^{-1}h)$ give an object of $\mathcal C_{\mathrm{fin}}$. Left invariance follows from $(ag)^{-1}(ah)=g^{-1}h$, right invariance from $(ga)^{-1}(ha)=a^{-1}g^{-1}ha$, and arbitrary-sample positivity from combining weights. No group family or representation dimension has been selected.

### 4.1.3 Why Every Finite Noncommutative Object Has Rank at Least Five

For a bound covering the whole class, the arbitrary reading must itself produce a space carrying multiplication. Take the rational group algebra $V=\mathbb Q[G]$, the $n$-dimensional space with group elements as basis and group multiplication extended bilinearly. Define

$$
\left(\sum_g a_g g\right)^*=\sum_g a_g g^{-1},\qquad
\tau\left(\sum_g a_g g\right)=\sum_g a_g f(g),\qquad
B(a,b)=\tau(a^*b).
$$

The group identity $(gh)^{-1}=h^{-1}g^{-1}$ extends bilinearly to $(ab)^*=b^*a^*$, and taking inverses twice gives $(a^*)^*=a$. Inversion symmetry gives $\tau(a^*)=\tau(a)$. Since $gh$ and $hg$ are conjugate, $f(gh)=f(hg)$, and bilinear expansion gives $\tau(ab)=\tau(ba)$. The identity $\tau(a^*b)=\tau((a^*b)^*)=\tau(b^*a)$ proves symmetry of $B$; its matrix in the group basis is exactly $A$, and it is nonnegative on every rational vector.

Let $N=\{a:B(a,b)=0\text{ for every }b\in V\}$ be its radical. Here $B(a,a)=0$ is equivalent to $a\in N$: if $B(a,b)\ne0$, then

$$
B(b+ta,b+ta)=B(b,b)+2tB(a,b)
$$

equals $-1$ at the rational value $t=-(B(b,b)+1)/(2B(a,b))$, a contradiction. Left and right multiplication by any group element preserve $B$ and are invertible, so they preserve $N$. Linear extension makes $N$ a two-sided ideal. Also $B(a^*,a^*)=\tau(aa^*)=\tau(a^*a)=B(a,a)$, so $N^*=N$, and $\tau(a)=B(1,a)$ gives $\tau(N)=0$.

The quotient algebra $E=V/N$ therefore inherits multiplication, the anti-involution, and the trace $\tau$, with

$$
\dim_{\mathbb Q}E=r,\qquad
\langle a,b\rangle=\tau(a^*b),\qquad
\langle a,a\rangle>0\quad(a\ne0).
$$

The dimension formula is rank–nullity, since $N=\ker A$. The identity survives because $B(1,1)=1$. Distinct group elements also remain distinct: for $g\ne h$, $B(g-h,g-h)=2(1-\kappa(g,h))>0$. Consequently the nonabelian group $G$ embeds faithfully in $E$, making $E$ noncommutative.

Finiteness now supplies an unavoidable constant direction. Set

$$
p_0=\frac1n\sum_{g\in G}g.
$$

Left and right multiplication permute all group elements, so $gp_0=p_0g=p_0$, $p_0^*=p_0$, and $p_0^2=p_0$. Nonnegative readings and $f(e)=1$ give $\tau(p_0)=n^{-1}\sum_g f(g)\ge1/n>0$, so its image $p$ in the quotient is nonzero. It is a central self-adjoint idempotent, and $pE=\mathbb Qp$: for $a=\sum_g a_gg$, $pa=(\sum_g a_g)p$. Hence

$$
E=\mathbb Qp\oplus D,\qquad D=(1-p)E,\qquad
r=1+\dim_{\mathbb Q}D.
$$

The intersection is zero, as multiplication by $p$ shows, and cross products vanish. The algebra $D$ has self-adjoint identity $t=1-p$ and retains the anti-involution and positive trace form. If $D$ were commutative, so would $E$ be. Thus $D$ is noncommutative.

**The four-dimensional obstruction.** Any noncommutative unital rational algebra with this positive trace form and anti-involution has dimension at least four. To prove it, decompose the algebra orthogonally into $S=\{a:a^*=a\}$ and $K=\{a:a^*=-a\}$. The components are $(a+a^*)/2$ and $(a-a^*)/2$. For $s\in S,k\in K$, $\tau(sk)=\tau((sk)^*)=-\tau(ks)=-\tau(sk)$, which proves orthogonality. The identity $t$ lies in $S$. If all homogeneous pairs commuted, bilinear expansion would make the whole algebra commutative. Choose homogeneous $a,b$ with $c=ab-ba\ne0$.

- If $a,b\in S$, then $t,a,b$ are independent: a dependence would express one nonscalar element as a combination of the other and the identity, forcing commutation. The nonzero $c\in K$ gives a fourth independent element.
- If $a,b\in K$, then $a,b$ are independent, $c\in K$, and cyclicity gives $\langle c,a\rangle=-\tau((ab-ba)a)=0$ and $\langle c,b\rangle=-\tau((ab-ba)b)=0$. Positivity puts $c$ outside their span, and $t\in S$ supplies a fourth direction.
- If $a=h\in S,b=k\in K$, then $c=hk-kh\in S$, $\langle c,t\rangle=\tau(c)=0$, and $\langle c,h\rangle=\tau(hkh-kh^2)=0$. The elements $t,h$ are independent, since a scalar $h$ would commute with $k$. Positivity puts the nonzero $c$ outside their span, and nonzero $k\in K$ supplies the fourth direction. Reversing a mixed pair only changes the commutator's sign.

These exhaust the homogeneous pairs and prove the obstruction. Applied to $D$, it gives $r\ge1+4=5$ for **every** object of $\mathcal C_{\mathrm{fin}}$. Equality $r=5$ requires a one-dimensional constant ideal and a four-dimensional noncommutative algebra with positive trace form; this necessary structure is not a classification of all attaining groups and kernels. The entire lower bound takes place over $\mathbb Q$, with no real completion, spectral classification, or numerical rank. Zero-reaching was not needed for the lower bound, but remains a condition that every attainer must satisfy.

### 4.1.4 A Six-Point Common Attainer and the Cardinality Bound

Take all six permutations in $S_3$, composed from right to left. Let $P_g e_i=e_{g(i)}$ be their rational permutation matrices, so $P_gP_h=P_{gh}$ and $P_g^{\mathsf T}=P_{g^{-1}}$. Define

$$
\kappa_6(g,h)=\frac13\operatorname{Tr}(P_g^{\mathsf T}P_h)
=\frac{\#\{i:g(i)=h(i)\}}3.
$$

This count is symmetric, rational, and nonnegative. It is one exactly when all three images agree, equivalently $g=h$. For distinct points the reading is $1/3$ when the difference is a transposition and zero when it is a 3-cycle; in particular $\kappa_6(e,(123))=0$. Simultaneous left multiplication relabels outputs, and simultaneous right multiplication permutes inputs, so both transports preserve the reading for all slots. Every finite rationally weighted sample satisfies

$$
\sum_{i,j}c_ic_j\kappa_6(g_i,g_j)
=\frac13\sum_{a,b=1}^3\left(\sum_i c_i(P_{g_i})_{ab}\right)^2\ge0.
$$

The group–heap correspondence gives Law I. Actual outer-slot failure is witnessed by $[(12),e,(23)]=(123)\ne(132)=[(23),e,(12)]$. This checks every Law-I/II condition on the entire closed carrier.

The six feature matrices span at most five rational dimensions. Indeed, the sum of the three even-permutation matrices and the sum of the three transposition matrices both equal the all-ones matrix $J$. In the first sum each letter visits every image once; in the second, exactly one transposition fixes each diagonal position and exactly one exchanges each off-diagonal pair. Thus

$$
P_e+P_{(123)}+P_{(132)}-P_{(12)}-P_{(13)}-P_{(23)}=0.
$$

The sum of squares also shows that the Gram nullspace is exactly the kernel of the rational map $(a_g)\mapsto\sum_g a_gP_g$. Hence the Gram rank is the feature-span dimension. The all-class lower bound supplies the reverse inequality, so this object has exactly $r=5,n=6$.

The cardinality bound also starts from an arbitrary object. Left cosets of a finite subgroup are either disjoint or equal, and multiplication by a representative is a bijection from the subgroup to its coset. Thus subgroup orders divide group orders. A group of prime order is generated by any nonidentity element, so groups of orders one, two, three, and five are abelian. A group of order four is cyclic if it contains an element of order four. Otherwise every element squares to the identity, and $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$ proves commutativity. There is therefore no nonabelian group with fewer than six points. The heap correspondence gives $n\ge6$, and the six-point construction attains both componentwise bounds.

We can also identify the underlying heap completely when $n=6$. Let $G$ be nonabelian of order six. Element orders divide six, and no element can have order six. If none had order three, every element would be self-inverse and the group would again be abelian. Choose $a$ of order three. The subgroup $H=\{e,a,a^2\}$ has index two. For $s\notin H$, its left and right cosets both equal $G\setminus H$, so $H$ is normal and $s^2\in H$. If conjugation by $s$ fixed $a$, the generators $a,s$ would commute and make the whole group abelian. Thus $sas^{-1}=a^{-1}$. Write $s^2=a^k$. Since $s$ fixes its own square, $a^k=a^{-k}$, forcing $k=0\pmod3$ and $s^2=e$. The six elements have unique forms $a^is^j$, with multiplication

$$
(a^is^j)(a^ks^\ell)=a^{i+(-1)^jk}s^{j+\ell},
\qquad i,k\pmod3,\quad j,\ell\pmod2.
$$

The permutations $a_0=(123),s_0=(12)$ have the same relations and six distinct normal forms. Hence $a^is^j\mapsto a_0^is_0^j$ is a bijective group homomorphism and preserves $xy^{-1}z$. Every six-point object's underlying heap is therefore the heap of $S_3$. Conversely, given an isomorphism $F$ between group heaps, put $b=F(e)$. Setting the middle slot to $e$ shows that $g\mapsto b^{-1}F(g)$ preserves multiplication, so the assertion does not depend on the chosen anchor.

### 4.1.5 All Six-Point Readouts, PSD Boundaries, and the Unique Common Minimum

On $S_3$, the correspondence makes every reading depend on $f(e)=1$, a common value $u$ at the three transpositions, and a common value $v$ at the two 3-cycles. Conjugation relabels the two letters moved by a transposition, and the two 3-cycles are inverses. Necessarily $u,v\in\mathbb Q$ and $0\le u,v<1$; zero-reaching is exactly $u=0$ or $v=0$.

Index the three even permutations first and then the three odd ones. With $J$ the three-by-three all-ones matrix, the full matrix is

$$
A=\begin{pmatrix}B&uJ\\uJ&B\end{pmatrix},\qquad
B=(1-v)I_3+vJ.
$$

On the four-dimensional rational space of vectors summing to zero in each block, $A$ acts by $1-v$. The remaining rational directions $(\mathbf1,\mathbf1)$ and $(\mathbf1,-\mathbf1)$ have eigenvalues $1+2v+3u$ and $1+2v-3u$. These spaces are mutually orthogonal and sum to $\mathbb Q^6$. Every direction has a nonzero rational test vector, proving both necessity and sufficiency: under the stated value conditions, positive semidefiniteness is exactly

$$
3u\le1+2v.
$$

This also gives the full rank boundary. Since $1-v>0$ and $1+2v+3u>0$, equality $3u=1+2v$ gives rank five, while strict inequality gives rank six. Together with zero-reaching, the **entire admissible rational parameter set** is

$$
\{(0,v):0\le v<1,\ v\in\mathbb Q\}
\ \cup
\{(u,0):0\le u\le1/3,\ u\in\mathbb Q\}.
$$

The converse has also been checked: each parameter pair defines an inversion-symmetric, conjugacy-invariant $f$ satisfying the value and zero conditions. The matrix decomposition proves full-point positivity, combining weights gives every sample, and the group correspondence gives all transport laws and noncommutativity. There are no additional omitted conditions.

If the rank is five, then $u=(1+2v)/3\ge1/3>0$, so zero-reaching forces $v=0$ and then $u=1/3$. Conversely, this endpoint is precisely the already constructed $\kappa_6$, of rank five. This proves uniqueness of the common minimum $(r,n)=(5,6)$ up to a heap-and-reading isomorphism. Every other admissible six-point reading has rank six.

The excluded boundary cannot be restored by taking a limit. To see the degeneration explicitly, temporarily drop separation for rational parameters in the closed square $0\le u,v\le1$. The same decomposition gives PSD exactly when $3u\le1+2v$, and the rank is

$$
1+\mathbf1_{\{1+2v-3u>0\}}+4\mathbf1_{\{v<1\}}.
$$

At $v=1,0\le u<1$ the rank is two, and at $u=v=1$ it is one. But $v=1$ makes distinct even permutations read one against each other, violating separation immediately. Even $(u,v)=(0,1)$, which still reaches zero, is inadmissible. The edge $u=1,v<1$ violates positivity. Thus five is not a numerical optimum obtained by overlooking a lower-rank boundary.

### 4.1.6 An Eight-Point Attainer and the Boundary Between Model Classes

Take rational matrices

$$
R=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
T=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
G_8=\{R^iT^j:0\le i<4,\ 0\le j<2\}.
$$

Direct multiplication gives $R^4=I$, $R^2=-I$, $T^2=I$, and $TR=R^{-1}T$. Hence

$$
(R^iT^j)(R^kT^\ell)=R^{i+(-1)^jk}T^{j+\ell},
$$

with exponents reduced modulo four and two. Products stay in the set, and the inverse is $R^{-(-1)^ji}T^j$. The matrices are exactly the eight distinct elements $\pm I,\pm R,\pm T,\pm RT$. Matrix associativity supplies the group law, and every element is orthogonal. Since $RT=-TR\ne TR$, the square-symmetry heap $[X,Y,Z]=XY^{-1}Z$ is actually noncommutative.

Define $\kappa_8(X,Y)=1/2+\operatorname{Tr}(X^{\mathsf T}Y)/4$. The difference $X^{\mathsf T}Y\in G_8$ has trace $2$ at $I$, $-2$ at $-I$, and zero at the other six elements. Thus the reading takes exactly $1,0,1/2$, is rational, symmetric, and nonnegative, equals one exactly when $X=Y$, and reaches zero at $(I,-I)$. Orthogonality and cyclicity of trace give

$$
\operatorname{Tr}((UX)^{\mathsf T}(UY))=\operatorname{Tr}(X^{\mathsf T}Y),\qquad
\operatorname{Tr}((XV)^{\mathsf T}(YV))=\operatorname{Tr}(X^{\mathsf T}Y),
$$

so both transports preserve the reading for every parameter choice. Every finite rationally weighted sample satisfies

$$
\sum_{i,j}c_ic_j\kappa_8(X_i,X_j)
=\frac12\left(\sum_i c_i\right)^2
+\frac14\sum_{a,b=1}^2\left(\sum_i c_i(X_i)_{ab}\right)^2\ge0.
$$

The group formula gives all of Law I, and $[R,I,T]=RT\ne TR=[T,I,R]$ gives outer-slot failure, so every condition holds. We can also compute the rank independently and exactly. The features are $(1,X)\in\mathbb Q\oplus M_2(\mathbb Q)$. Adding and subtracting the features of $X,-X$ produces $(2,0)$ and $(0,2X)$. The four matrices $I,R,T,RT$ are independent because

$$
aI+bR+cT+dRT=
\begin{pmatrix}a+c&-b+d\\b+d&a-c\end{pmatrix}=0
\quad\Longrightarrow\quad a=b=c=d=0.
$$

The features therefore span the entire five-dimensional space. The strictly positive inner product in the sum-of-squares formula makes the Gram kernel exactly the kernel of the feature-sum map, giving $r=5$. There is no bijection between six and eight points, hence no heap isomorphism between these attainers. Minimum rank alone cannot select a unique carrier. No classification of all rank-five groups and readings is needed here.

This finite result must be distinguished from the [model hypotheses in §39.1.2 of The Geometric Intuition of Quantum Computing](https://github.com/the-omega-institute/trureturing-books/blob/7bde7d73335f7835c7cd8569aec0afb5157bab29/books/quantum-geometry/en/ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2). That specified real-valued comparison class additionally requires chain connectedness and reading completeness; the rank-five uniqueness of the full unit-quaternion $S^3$ model uses those hypotheses. A nontrivial finite separated carrier has a positive gap $\delta=\min_{x\ne y}(1-\kappa(x,y))>0$. At $\varepsilon=\delta/2$, consecutive readings greater than $1-\varepsilon$ force consecutive points to be equal. Thus a nontrivial finite carrier is not chain connected. Its reading-Cauchy sequences are eventually constant, so it is reading complete; completeness cannot replace the missing chain-connectedness hypothesis. These finite attainers neither instantiate nor refute that conditional uniqueness result.

The finite average $p_0$ is essential to this lower-bound proof, which does not transfer directly to infinite or continuous carriers or growing horizons. Minimization in Law III over an unspecified model class, and the full unification question, still require their own comparison class and additional conditions. Classical RH is unused in this argument. Native left and right isometries preserve these readings exactly; that fact supplies no universal linear-error law or physical-spacetime interpretation. A finite algebraic carrier also does not itself provide execution of sixty-four native letters, guards, history, scheduling, a physical clock, control, or a readout mechanism.

### 4.1.7 Reflection Powers and Digit Encodings

Encoding a heap in digits gives two ways to compute its fourth point. Take a two-bit word $(u,b)$, with the low bit first, and read it as $W(u,b)=u+2b$. Set $x=z=(1,0)$ and $y=(0,0)$. Bitwise XOR gives $h=x\oplus y\oplus z=(0,0)$. The integer readings give $W(x)+W(z)=2$ and $W(y)+W(h)=0$, which differ modulo $4$. Changing the low-bit weight to $2$ makes the left side $4$, so the same triple now passes. Which changes of weight preserve the outcome for every triple?

Let $u=(u_0,\ldots,u_{m-1})$ be a word of $m\ge 0$ low bits, and let $b$ be the high bit. Fix a switch $f:\{0,1\}^m\to\{0,1\}$ that flips the high bit when $f(u)=1$. For an integer offset $c$ and integers $a_i$, read the word modulo $2^{m+1}$ as

$$
W_{a,c,f}(u,b)=c+\sum_{i<m}2^i(2a_i+1)u_i+2^m\bigl(b\oplus f(u)\bigr).
$$

Write $W_0=W_{0,0,f}$. Both readings apply the same switch to a given low word.

::: {.theorem #thm-ch04-weighted-digit-heap-agreement title="Odd Multipliers Preserve Pointwise Heap Agreement" lean="D5/S3/FiniteGroups/HeapDiscrepancy/OddWeightDigits.agreement_iff"}
For every $m,a,c,f$ as above and every three words $x,y,z$, let $h=x\oplus y\oplus z$ be their bitwise XOR. With $W=W_{a,c,f}$, the following two congruences modulo $2^{m+1}$ are equivalent.

$$
\begin{aligned}
W(x)+W(z)&\equiv W(y)+W(h),\\
W_0(x)+W_0(z)&\equiv W_0(y)+W_0(h).
\end{aligned}
$$
:::

::: {.proof}
The offset $c$ cancels. At low bit $i$, the difference $x_i+z_i-y_i-h_i$ is $0$ or $\pm2$. If the first nonzero difference occurs at $i<m-1$, its weighted contribution contains exactly $i+1$ factors of $2$. Every higher contribution, including the switch term, is divisible by $2^{i+2}$. Both readings therefore fail the test. If all these differences vanish, the last low bit contributes $0$ or $\pm 2^m(2a_{m-1}+1)$, which depends only on the multiplier's parity modulo $2^{m+1}$. The switch contributes the same term to both readings. When $m=0$, the low sum is empty and only the switch term remains after cancellation. The full proof is checked by the Lean kernel.
:::

::: {.corollary #cor-ch04-weighted-digit-heap-score title="Agreement Counts on a Finite Sample" lean="D5/S3/FiniteGroups/HeapDiscrepancy/OddWeightDigits.score_eq"}
Fix $m,a,c,f$ as above and take any finite sample of ordered triples of words. Repetitions are allowed, and a repeated triple is counted as often as it occurs. The number of entries that pass the heap agreement test under $W_{a,c,f}$ equals the number that pass under $W_0$. The sample may be empty, may contain a single triple, or may contain every ordered triple once.
:::

::: {.proof}
By [@thm-ch04-weighted-digit-heap-agreement], both tests give the same answer on each triple of the sample. Counting entry by entry therefore gives the same number. The full proof is checked by the Lean kernel.
:::

Part 2 of [@thm-ch04-anchored-heap-and-reflection] gives an exact power orbit $b^0,b^1,b^2,\dots$ from the recurrence $x_{n+1}=[x_n,x_{n-1},x_n]$, without coordinates, angles, derivatives, or an external origin. In the unit-quaternion sphere model it also gives equally spaced steps along one great circle. Three levels must be distinguished here. Signed rational unit quaternions satisfy the heap identities strictly under $[a,b,c]=a\bar bc$, signs included ([`signed_group_and_heap_laws`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/SignedGroup.signed_group_and_heap_laws), with axioms `[]` in the strict backend and `propext` in the official one). The same formula computes projective classes in `ProjTernion`, where cancellation and outer associativity are understood as ray equivalence (see [@thm-ch03-quaternion-norm-and-heap-laws]). Unnormalized nonzero integer representatives only guarantee that the product remains nonzero: integer arithmetic gives $\lVert\mathbf a\bar{\mathbf b}\mathbf c\rVert^2=\lVert\mathbf a\rVert^2\lVert\mathbf b\rVert^2\lVert\mathbf c\rVert^2\ge1$, which does not turn equivalence of representatives into equality.

On the signed unit layer, $\mathbf i=(0,1,0,0)$, $\mathbf j=(0,0,1,0)$, and $\mathbf1=(1,0,0,0)$ give $[\mathbf i,\mathbf1,\mathbf j]=+\mathbf k\ne-\mathbf k=[\mathbf j,\mathbf1,\mathbf i]$. The projective layer identifies these two outputs, so this triple does not witness projective noncommutativity. There take $a=1+\mathbf i,c=1+\mathbf j$ instead: the two integer outputs are $(1,1,1,1)$ and $(1,1,1,-1)$, which are not nonzero scalar multiples and therefore define different projective classes (see [@thm-ch03-phalf-qhalf-noncommutative]). Origin-freedom and noncommutativity have exact meanings on both layers, with different equality relations.

The power law also tells us when an attitude error grows with the number of reflections (hand derivation). Let $A,B\in\mathrm{SO}(3)$ be the two initial readings and compute every subsequent reflection exactly. For $n\ge1$ the output is $(BA^{-1})^{n-1}B$. If a common frame offset multiplies both initial readings on the left by $H$, the output is multiplied on the left by $H$ just once. Its angular error is independent of $n$. Now take $A=I$ and let $B$ be a rotation through $E$ about a fixed axis. Give the two initial readings angular offsets of $-\delta$ and $+\delta$ about that axis. The signed error at the output is $(2n-1)\delta$, which equals the shortest rotation angle as long as $(2n-1)\delta\le\pi$. Left and right multiplication and inversion preserve rotation distance. Counting the $n$ copies of $B$ and the $n-1$ copies of $A^{-1}$ therefore gives the same upper bound for arbitrary initial errors of at most $\delta$ each. The same recurrence thus preserves a common frame offset and accumulates opposing axial errors.

## 4.2 From First-Order Commutators to Lie Triple Curvature

We now specialize to the unit-quaternion model. Its rational tangent directions at the identity form the three-dimensional pure imaginary space $\operatorname{Im}\mathbb{H}(\mathbb{Q})\cong\mathbb Q^3$, transported to any base point by left multiplication. The differential-geometric interpretation uses the real unit-quaternion group's tangent space and its rational directions. An arbitrary heap, especially a finite heap, does not thereby acquire a three-dimensional tangent space. Multiplying two pure imaginary elements $\mathbf{u}, \mathbf{v} \in \mathbb{Q}^3$ fuses their symmetric inner product with their antisymmetric cross product:

$$
\mathbf{u}\mathbf{v} = -\langle\mathbf{u}, \mathbf{v}\rangle\,\mathbf{1} + \mathbf{u} \times \mathbf{v}.
$$

Pure imaginary vectors are not closed under ordinary multiplication because the scalar part $-\langle\mathbf{u}, \mathbf{v}\rangle$ escapes the tangent space. Taking the antisymmetric difference cancels the scalar part identically and yields the closed **first-order commutator**:

$$
[\mathbf{u}, \mathbf{v}] := \mathbf{u}\mathbf{v} - \mathbf{v}\mathbf{u} = 2(\mathbf{u} \times \mathbf{v}) \in \mathbb{Q}^3.
$$

Geometrically, $[\mathbf{u}, \mathbf{v}]$ is strictly orthogonal to both $\mathbf{u}$ and $\mathbf{v}$ ($\langle[\mathbf{u}, \mathbf{v}], \mathbf{u}\rangle = \langle[\mathbf{u}, \mathbf{v}], \mathbf{v}\rangle = 0$), encoding the oriented third-axis area relation generated by reversing the order of two non-collinear directions. Yet a single first-order commutator records only the bivector twist between $\mathbf{u}$ and $\mathbf{v}$; it has not yet acted back on a third tangent vector $\mathbf{w}$.

Comparing the first-order relation $[\mathbf{u}, \mathbf{v}]$ once more with a third direction $\mathbf{w}$—forming a second-order **"relation of relations"**—directly produces the **Lie triple system bracket** of É. Cartan (1926) and N. Jacobson (1949).

::: {.definition #def-ch04-lie-triple-bracket title="Lie Triple System Curvature Bracket"}
On the three-dimensional rational tangent space $\mathbb{Q}^3$ with standard inner product $\langle\cdot, \cdot\rangle$ and cross product $\times$, define the ternary bracket $\{\cdot, \cdot, \cdot\} : (\mathbb{Q}^3)^3 \to \mathbb{Q}^3$ as the normalized iterated commutator:

$$
\{\mathbf{u}, \mathbf{v}, \mathbf{w}\} := \frac{1}{4}\bigl[[\mathbf{u}, \mathbf{v}],\, \mathbf{w}\bigr] = (\mathbf{u} \times \mathbf{v}) \times \mathbf{w} = \langle\mathbf{u}, \mathbf{w}\rangle\,\mathbf{v} - \langle\mathbf{v}, \mathbf{w}\rangle\,\mathbf{u}.
$$
:::

The cited D5 declarations record `strict_omega.axioms: []`. Pure imaginary tangent directions are represented by integer three-vectors `Vec3` ($\mathbb{Z}^3$), with the first-order commutator written `commutator u v` $= 2(\mathbf{u} \times \mathbf{v})$ and the Lie triple bracket defined purely polynomially by `lieTriple u v w` $:= \langle\mathbf{u}, \mathbf{w}\rangle\mathbf{v} - \langle\mathbf{v}, \mathbf{w}\rangle\mathbf{u}$. Without a single analytic or real-number axiom, all three Cartan–Jacobson axioms defining a Lie triple system close directly in bare CIC.

::: {.theorem #thm-ch04-lie-triple-axioms title="Lie Triple System Axioms for the Curvature Bracket" lean="D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_antisymm D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_jacobi D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_derivation"}
The cited D5 declarations record `strict_omega.axioms: []`. Write $\{\mathbf{u}, \mathbf{v}, \mathbf{w}\} := \operatorname{lieTriple}(\mathbf{u}, \mathbf{v}, \mathbf{w}) = \langle\mathbf{u}, \mathbf{w}\rangle\,\mathbf{v} - \langle\mathbf{v}, \mathbf{w}\rangle\,\mathbf{u}$ on the integer three-vector carrier `Vec3`. Then for all $\mathbf{x}, \mathbf{y}, \mathbf{u}, \mathbf{v}, \mathbf{w} : \mathrm{Vec3}$, three exact identities hold unconditionally:

1. **Antisymmetry in the first two slots** ([`lieTriple_antisymm`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_antisymm)):

   $$
   \{\mathbf{u}, \mathbf{v}, \mathbf{w}\} = -\{\mathbf{v}, \mathbf{u}, \mathbf{w}\}.
   $$

2. **Cyclic Jacobi–Bianchi identity** ([`lieTriple_jacobi`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_jacobi)):

   $$
   \{\mathbf{u}, \mathbf{v}, \mathbf{w}\} + \{\mathbf{v}, \mathbf{w}, \mathbf{u}\} + \{\mathbf{w}, \mathbf{u}, \mathbf{v}\} = \mathbf{0}.
   $$

3. **Ternary derivation law** ([`lieTriple_derivation`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_derivation)):

   $$
   \bigl\{\mathbf{x}, \mathbf{y}, \{\mathbf{u}, \mathbf{v}, \mathbf{w}\}\bigr\}
   = \bigl\{\{\mathbf{x}, \mathbf{y}, \mathbf{u}\}, \mathbf{v}, \mathbf{w}\bigr\}
   + \bigl\{\mathbf{u}, \{\mathbf{x}, \mathbf{y}, \mathbf{v}\}, \mathbf{w}\bigr\}
   + \bigl\{\mathbf{u}, \mathbf{v}, \{\mathbf{x}, \mathbf{y}, \mathbf{w}\}\bigr\}.
   $$
:::

::: {.proof}
Geometrically, fixing $(\mathbf{x}, \mathbf{y})$ defines the linear endomorphism $D_{\mathbf{x}, \mathbf{y}}(\mathbf{w}) := \{\mathbf{x}, \mathbf{y}, \mathbf{w}\}$, which is skew-symmetric with respect to the inner product because $\langle D_{\mathbf{x}, \mathbf{y}}\mathbf{a}, \mathbf{b}\rangle = \langle\mathbf{x}, \mathbf{a}\rangle\langle\mathbf{y}, \mathbf{b}\rangle - \langle\mathbf{y}, \mathbf{a}\rangle\langle\mathbf{x}, \mathbf{b}\rangle = -\langle\mathbf{a}, D_{\mathbf{x}, \mathbf{y}}\mathbf{b}\rangle$; hence $D_{\mathbf{x}, \mathbf{y}} \in \mathfrak{so}(3)$ preserves the inner product infinitesimally and acts as a derivation on every bracket built from it. Inside the zero-axiom `OmegaMath` kernel, all three identities are certified componentwise by multivariate integer polynomial normalization (`PolyVec` and `Expr.sound`) reducing to `Eq.refl`, with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

This purely polynomial bracket reproduces the bi-invariant Riemannian curvature tensor of the unit three-sphere verbatim (manual derivation): on $S^3 \cong \mathrm{SU}(2)$, the bi-invariant Levi-Civita connection on left-invariant vector fields is $\nabla_X Y = \frac{1}{2}[X, Y]$. Under the convention $R(X, Y)Z := \nabla_{[X, Y]}Z - [\nabla_X, \nabla_Y]Z$, expanding and applying the Jacobi identity $-[X, [Y, Z]] + [Y, [X, Z]] = -[[X, Y], Z]$ gives

$$
R(X, Y)Z = \frac{1}{2}\bigl[[X, Y], Z\bigr] - \frac{1}{4}\bigl[X, [Y, Z]\bigr] + \frac{1}{4}\bigl[Y, [X, Z]\bigr] = \frac{1}{4}\bigl[[X, Y], Z\bigr] = \{X, Y, Z\}.
$$

Under the opposite sign convention also common in differential geometry, $R_{\mathrm{alt}}(X, Y)Z := [\nabla_X, \nabla_Y]Z - \nabla_{[X, Y]}Z = -\{X, Y, Z\}$, the sectional curvature numerator swaps the last two arguments and reverses sign: $\langle R_{\mathrm{alt}}(X, Y)Y, X\rangle = -\langle\{X, Y, Y\}, X\rangle = \langle\{X, Y, X\}, Y\rangle$. The next zero-axiom theorem locks both contraction signs on `Vec3` and certifies exact unit sectional curvature $K \equiv +1$ on every nondegenerate rational two-plane in `RatVec3` without charts or Christoffel symbols.

::: {.theorem #thm-ch04-lie-triple-sectional-curvature title="Constant Unit Sectional Curvature and Reversed-Slot Sign Law" lean="D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_curvature_reversed D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_ratio"}
The cited D5 declarations record `strict_omega.axioms: []`. Define the integer squared Gram area $\operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v}) := \langle\mathbf{u}, \mathbf{u}\rangle\langle\mathbf{v}, \mathbf{v}\rangle - \langle\mathbf{u}, \mathbf{v}\rangle^2 \in \mathbb{Z}$ for $\mathbf{u}, \mathbf{v} : \mathrm{Vec3}$. For rational three-vectors `u, v : RatVec3` with integer numerators `u.num, v.num : Vec3` and strictly positive denominators `u.den, v.den`, define in `Omega.IntRatio` the squared Gram area $\operatorname{rationalGramAreaSq}(\mathbf{u}, \mathbf{v})$ and curvature numerator $\operatorname{rationalCurvatureNumerator}(\mathbf{u}, \mathbf{v}) := \langle\{\mathbf{u}.\mathrm{num}, \mathbf{v}.\mathrm{num}, \mathbf{u}.\mathrm{num}\}, \mathbf{v}.\mathrm{num}\rangle / (u.\mathrm{den}\cdot v.\mathrm{den})^2$ over the shared denominator $(u.\mathrm{den}\cdot v.\mathrm{den})^2$. Then three exact laws hold unconditionally:

1. **Positive unit sectional curvature contraction** ([`lieTriple_unit_sectional_curvature`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature)): for all $\mathbf{u}, \mathbf{v} : \mathrm{Vec3}$,

   $$
   \bigl\langle\{\mathbf{u}, \mathbf{v}, \mathbf{u}\},\, \mathbf{v}\bigr\rangle = \operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v}).
   $$

2. **Reversed-slot sign negation** ([`lieTriple_sectional_curvature_reversed`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_curvature_reversed)): for all $\mathbf{u}, \mathbf{v} : \mathrm{Vec3}$,

   $$
   \bigl\langle\{\mathbf{u}, \mathbf{v}, \mathbf{v}\},\, \mathbf{u}\bigr\rangle = -\operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v}).
   $$

3. **Constant unit sectional curvature on every nondegenerate rational plane** ([`lieTriple_sectional_ratio`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_sectional_ratio)): for all `u, v : RatVec3` satisfying $\operatorname{gramAreaSq}(u.\mathrm{num}, v.\mathrm{num}) \neq 0$, under `Omega.IntRatio.Equivalent`,

   $$
   \operatorname{rationalCurvatureNumerator}(\mathbf{u}, \mathbf{v}) \cdot \bigl(\operatorname{rationalGramAreaSq}(\mathbf{u}, \mathbf{v})\bigr)^{-1} \;\equiv\; 1.
   $$
:::

::: {.proof}
Expanding the bracket directly gives $\langle\{\mathbf{u}, \mathbf{v}, \mathbf{u}\}, \mathbf{v}\rangle = \langle\langle\mathbf{u}, \mathbf{u}\rangle\mathbf{v} - \langle\mathbf{v}, \mathbf{u}\rangle\mathbf{u},\, \mathbf{v}\rangle = \langle\mathbf{u}, \mathbf{u}\rangle\langle\mathbf{v}, \mathbf{v}\rangle - \langle\mathbf{u}, \mathbf{v}\rangle^2 = \operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v})$, while swapping the last two slots gives $\langle\{\mathbf{u}, \mathbf{v}, \mathbf{v}\}, \mathbf{u}\rangle = \langle\mathbf{u}, \mathbf{v}\rangle^2 - \langle\mathbf{v}, \mathbf{v}\rangle\langle\mathbf{u}, \mathbf{u}\rangle = -\operatorname{gramAreaSq}(\mathbf{u}, \mathbf{v})$; both integer identities close in one step by multivariate polynomial normalization (`Expr.sound` and `Eq.refl`). For part 3, both the curvature contraction and the squared Gram area are quadratic in each input and share the strictly positive denominator $(u.\mathrm{den}\cdot v.\mathrm{den})^2$; substituting part 1 identifies the numerator of `rationalCurvatureNumerator u v` with `gramAreaSq u.num v.num`, and the nondegeneracy hypothesis $\operatorname{gramAreaSq}(u.\mathrm{num}, v.\mathrm{num}) \neq 0$ triggers `IntRatio.mul_inv_cancel` to conclude equivalence with $1$ in `Omega.IntRatio.Equivalent` with zero axioms. The full proof is checked by the Lean kernel.
:::

Geometrically, setting $\mathbf{w} = \mathbf{u}$ produces $\{\mathbf{u}, \mathbf{v}, \mathbf{u}\} = \lVert\mathbf{u}\rVert^2\mathbf{v} - \langle\mathbf{u}, \mathbf{v}\rangle\mathbf{u}$, projecting out the component collinear with $\mathbf{u}$ to isolate the pure transverse geodesic deflection; the next example audits [@thm-ch04-lie-triple-axioms] and [@thm-ch04-lie-triple-sectional-curvature] explicitly on two non-orthogonal integer vectors.

::: {.example #ex-ch04-lie-triple-sectional-curvature title="Purely Rational Hand Check of the Lie Triple Bracket and K = +1"}
Take two non-orthogonal integer tangent vectors $\mathbf{u} = (1, 1, 0)$ and $\mathbf{v} = (1, 0, 2)$ in $\mathbb{Q}^3$, together with a test vector $\mathbf{w} = (0, 1, 1)$:

1. **First-order commutator**: $\mathbf{u} \times \mathbf{v} = (2, -2, -1)$, so $[\mathbf{u}, \mathbf{v}] = (4, -4, -2)$, which satisfies $\langle[\mathbf{u}, \mathbf{v}], \mathbf{u}\rangle = 4 - 4 = 0$ and $\langle[\mathbf{u}, \mathbf{v}], \mathbf{v}\rangle = 4 - 4 = 0$.
2. **Second-order Lie triple bracket**: from $\langle\mathbf{u}, \mathbf{w}\rangle = 1$ and $\langle\mathbf{v}, \mathbf{w}\rangle = 2$,

   $$
   \{\mathbf{u}, \mathbf{v}, \mathbf{w}\} = 1\cdot(1, 0, 2) - 2\cdot(1, 1, 0) = (-1, -2, 2),
   $$

   matching direct cross multiplication $(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = (2, -2, -1)\times(0, 1, 1) = (-1, -2, 2)$ entry by entry.
3. **Algebraic Bianchi cancellation**: computing $\{\mathbf{v}, \mathbf{w}, \mathbf{u}\} = 1\cdot(0, 1, 1) - 1\cdot(1, 0, 2) = (-1, 1, -1)$ and $\{\mathbf{w}, \mathbf{u}, \mathbf{v}\} = 2\cdot(1, 1, 0) - 1\cdot(0, 1, 1) = (2, 1, -1)$, the cyclic sum is $(-1-1+2, -2+1+1, 2-1-1) = (0, 0, 0)$.
4. **Rational sectional curvature**: $\{\mathbf{u}, \mathbf{v}, \mathbf{u}\} = 2(1, 0, 2) - 1(1, 1, 0) = (1, -1, 4)$, whose inner product with $\mathbf{v}$ is $1 + 0 + 8 = 9$, while the squared area is $\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2 - \langle\mathbf{u}, \mathbf{v}\rangle^2 = 2\cdot 5 - 1^2 = 9$; their ratio is identically $K(\mathbf{u}, \mathbf{v}) = \frac{9}{9} = 1$, with neither charts nor Christoffel symbols anywhere in sight.
:::

The commutator records the area of a small loop. Why does area appear first, rather than the sum of the steps? Going around once makes the steps cancel end to end. Integers alone can test this, without a limit. Among the integer points of four-dimensional space take a sequence on one sphere, $n_i=b+gv_i$, where the base $b$ and the offsets $v_i$ are integer quaternions, the step size $g$ is an integer, and $\lVert n_i\rVert^2=M$ for $0\le i\le\ell$, with $\ell\ge1$. Encode the step from $n_i$ to $n_{i+1}$ as the factor $F_i:=M+\bar n_{i+1}n_i$, with later steps multiplied on the left. Since $\bar n_in_i=M$,

$$
F_i=2M+g\,(\bar v_{i+1}-\bar v_i)\,n_i .
$$

With $M$ held fixed, the coefficient of $g$ in the product is therefore $(2M)^{\ell-1}$ times the sum of the offset differences, with the common right factor $b$. This is $(2M)^{\ell-1}(\bar v_\ell-\bar v_0)\,b$, which vanishes when the loop closes (hand derivation).

::: {.theorem #thm-ch04-closed-word-congruence title="First-Order Terms of a Closed Word Cancel, Leaving a Multiple of the Squared Step" lean="D5/S3/Quantum/AURICOmega/ClosedNormalWordCongruence.closed_normal_word_congruence"}
Let $b$ be an integer quaternion, $g\in\mathbb Z$, $M,\ell\in\mathbb N$, let $v_0,v_1,\dots$ be a sequence of integer quaternions, and put $n_i:=b+gv_i$. Assume $\lVert n_i\rVert^2=M$ for $0\le i\le\ell$ and $v_\ell=v_0$. Write $F_i:=M+\bar n_{i+1}n_i$ and form the following product, with $W=1$ when $\ell=0$:

$$
W:=F_{\ell-1}\cdots F_1F_0 .
$$

Then there is an integer quaternion $\rho$ with

$$
W=(2M)^\ell+g^2\rho .
$$
:::

::: {.example #ex-ch04-closed-word-triangle title="Integer Accounts of the Three-Step Loop i, j, k"}
Take $b=1$, $g=3$, and offsets $\mathbf i,\mathbf j,\mathbf k,\mathbf i$. The points $1+3\mathbf i$, $1+3\mathbf j$, $1+3\mathbf k$, and $1+3\mathbf i$ all have squared norm $M=10$, so $2M=20$. Multiply step by step:

| Step | Factor $F_i$ | Running product | Its imaginary part mod $9$ |
| :---: | :---: | :---: | :---: |
| $\mathbf i\to\mathbf j$ | $(11,3,-3,9)$ | $(11,3,-3,9)$ | $(3,6,0)$ |
| $\mathbf j\to\mathbf k$ | $(11,9,3,-3)$ | $(130,150,-90,30)$ | $(6,0,3)$ |
| $\mathbf k\to\mathbf i$ | $(11,-3,9,3)$ | $(2600,1800,720,-360)$ | $(0,0,0)$ |

Partway around, the imaginary parts are divisible only by $3$. The closing step makes all of them divisible by $9$. The scalar part agrees as well: $2600-20^3=-5400=9\cdot(-600)$. Hence $\rho=(-600,200,80,-40)$.
:::

The imaginary part of the remainder is the turning left by the loop. Traversing the same loop backward replaces each factor by its conjugate, and the product becomes $\bar W=(2600,-1800,-720,360)$ with every imaginary component reversed. Scalars commute with all quaternions, so the commutator of $W$ with any integer quaternion $u$ is $[W,u]=g^2[\rho,u]$ (hand derivation). Its size comes from the same area formula as before. Writing $\operatorname{Im}$ for the imaginary part, all integer quaternions $r,u,v$ satisfy ([`commutator_imaginary_gram`](lean:D5/S3/Quantum/AURICOmega/RegisteredNormalProbeGram.commutator_imaginary_gram))

$$
\bigl\langle[r,u],[r,v]\bigr\rangle
=4\Bigl(\lVert\operatorname{Im}r\rVert^2\langle\operatorname{Im}u,\operatorname{Im}v\rangle
-\langle\operatorname{Im}r,\operatorname{Im}u\rangle\langle\operatorname{Im}r,\operatorname{Im}v\rangle\Bigr).
$$

For $u=v$ the right side is $4\operatorname{gramAreaSq}(\operatorname{Im}r,\operatorname{Im}u)$, the squared area of part 1 of [@thm-ch04-lie-triple-sectional-curvature]. In the example with $u=\mathbf i$, $[W,\mathbf i]=(0,0,-720,-1440)$ has squared norm $2592000$, and $4g^4\operatorname{gramAreaSq}\bigl((200,80,-40),(1,0,0)\bigr)=4\cdot81\cdot8000=2592000$. The strict records of both declarations have axioms `[]`. Their official records list `propext`, and the theorem badge reads the official record.

## 4.3 Exact Separation of Projective Rank 10 and Signed Spinor Rank 5

Moving from the local tangent space back to the global spherical carrier reveals a sharp structural split inside zero-axiom rational geometry: **the projective ray carrier `ProjTernion` has feature rank $10$, whereas the signed double-cover spinor carrier preserving $720^\circ$ sign memory has feature rank exactly $5$.** Understanding this exact factor of two clarifies how canonical integer rays from [Chapter 3](ch03-canonical-ternion-manifold.md) relate to the minimal-rank lock of the mother axiom.

### 4.3.1 The Projective Ray Kernel and Its 10×10 Gram Witness

For nonzero rational quadruples $p, q \in \mathbb{Q}^4 \setminus \{\mathbf{0}\}$ modulo nonzero scaling (hence modulo $p \sim -p$), the rational projective fidelity is

$$
\kappa_{\mathrm{proj}}(p, q) := \frac{\langle p, q\rangle^2}{\lVert p\rVert^2\,\lVert q\rVert^2} \in \mathbb{Q} \cap [0, 1].
$$

To determine its exact feature rank, assign to each nonzero ray its rank-one symmetric orthogonal projector $P(p) := \frac{p p^\top}{\lVert p\rVert^2} \in \operatorname{Sym}_4(\mathbb{Q})$. Expanding the matrix trace gives a linear feature representation:

$$
\kappa_{\mathrm{proj}}(p, q) = \operatorname{Tr}\bigl(P(p)\,P(q)\bigr).
$$

The rational symmetric-matrix space $\operatorname{Sym}_4(\mathbb{Q})$ has $4$ diagonal slots and $\binom{4}{2}=6$ off-diagonal slots, hence rational dimension $4+6=10$. The trace pairing $\operatorname{Tr}(AB)$ is strictly positive definite: $\operatorname{Tr}(A^2)=\sum_{i,j}A_{ij}^2>0$ for every nonzero symmetric $A$. The Gram quadratic form is the squared norm of the feature sum, so its nullspace equals the kernel of the feature-sum map. Consequently every finite ray family satisfies $\operatorname{rank}_{\mathbb Q}(G^{\mathrm{proj}})\le10$.

This bound is attained explicitly by ten integer rays: the four coordinate axes $e_1,e_2,e_3,e_4$ and the six pairwise diagonals $e_i+e_j$ ($1\le i<j\le4$). To simplify the determinant calculation, temporarily use the real space $\operatorname{Sym}_4(\mathbb R)$ with orthonormal basis $\{E_{ii}\}_{i=1}^4\cup\{(E_{ij}+E_{ji})/\sqrt2\}_{i<j}$. This basis, containing $\sqrt2$, is not a rational basis; the projectors $P(p)$ themselves remain rational. The first four projectors are $E_{11},E_{22},E_{33},E_{44}$, while the remaining six take the form

$$
P(e_i + e_j) = \frac{1}{2}E_{ii} + \frac{1}{2}E_{jj} + \frac{1}{\sqrt{2}}\cdot\frac{E_{ij} + E_{ji}}{\sqrt{2}}.
$$

Collecting these ten coordinate columns forms the block upper-triangular matrix $M = \bigl(\begin{smallmatrix} I_4 & A \\ 0 & 2^{-1/2} I_6 \end{smallmatrix}\bigr)$. The leading principal minors of $G^{\mathrm{proj}}_{10} = M^\top M$ are simply the squared leading minors of $M$, namely $1, 1, 1, 1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}, \frac{1}{32}, \frac{1}{64}$, yielding the exact positive determinant

$$
\det G^{\mathrm{proj}}_{10} = (\det M)^2 = \left(\frac{1}{8}\right)^2 = \frac{1}{64} > 0.
$$

The matrix $G^{\mathrm{proj}}_{10}$ is still rational. Any rational matrix has the same rank over $\mathbb Q$ and $\mathbb R$, because rank is the size of a largest nonzero minor, and a rational determinant is zero over one field exactly when it is zero over the other. Thus the real orthonormal-basis calculation proves rational rank ten as well. Independence can also be checked directly in the rational basis $E_{ii},E_{ij}+E_{ji}$.

Appending an eleventh ray $p_{11} = (1, 1, 1, 1)$ satisfies the exact rational linear relation $P(p_{11}) = \frac{1}{2}\sum_{1 \le i < j \le 4} P(e_i + e_j) - \frac{1}{2}\sum_{i=1}^4 P(e_i)$, forcing $\det G^{\mathrm{proj}}_{11} = 0$. The projective ray kernel of `ProjTernion` therefore has exact feature rank $10$. The frozen declaration allows different functions on the two sides: on nonzero integer quadruples, $\kappa_{\mathrm{proj}}(p,q)$ is a sum $\sum_k f_k(p)g_k(q)$ of $m$ products of rational-valued functions exactly when $m\ge10$ ([`projective_fidelity_rank_ten`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.projective_fidelity_rank_ten), with axioms `[]` in the strict backend and `propext` in the official one). The trace formula above, which uses the same projector coordinates on both sides, and the values of the Gram determinants are hand derivations. The corresponding result on the real carrier is also verified in Lean: on real unit quaternions modulo $\pm1$, the reading $\langle x,y\rangle^2$ is an inner product of $r$-dimensional Euclidean features if and only if $r\ge10$ ([`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)).

### 4.3.2 Primitive Pythagorean Spinors, Stereographic Cayley Lift, and Rank 5

The projective kernel has rank $10$ because $\kappa_{\mathrm{proj}}$ is quadratic in the inner product and reads $p$ and $-p$ as one ray. The signed reading on $S^3(\mathbb{Q})$ keeps the two antipodes distinct and has rank $5$. Rational unit spinors double-cover the rotations that admit rational unit lifts. A Pythagorean spinor stores a numerator and positive denominator so that arithmetic on this layer stays integral.

::: {.definition #def-ch04-pyth-spinor-and-bridge title="Primitive Pythagorean Spinors PythSpinor, Stereographic Cayley Lift, and Quadratic Bridge"}
1. **Carrier `PythSpinor`**: the set of signed integer quintuples

   $$
   (w, x, y, z;\, r) \in \mathbb{Z}^4 \times \mathbb{Z}_{>0}, \qquad w^2 + x^2 + y^2 + z^2 = r^2, \qquad \gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert, r) = 1.
   $$

   Each quintuple uniquely encodes the signed rational unit quaternion $v = \frac{1}{r}(w, x, y, z) \in S^3(\mathbb{Q})$, strictly separating $(p;\, r)$ from its antipode $(-p;\, r)$ while keeping $r > 0$. The carrier is closed under quaternion multiplication, conjugation, and heap transport $[a, b, c] = a\bar{b}c$ followed by division by the five-entry positive greatest common divisor.
2. **Stereographic Cayley lift $\Phi$**: for any nonzero integer quadruple $(a, b, c, d) \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$ with $s := b^2 + c^2 + d^2$, define

   $$
   \Phi(a, b, c, d) := \operatorname{reduce}\bigl(a^2 - s,\; 2ab,\; 2ac,\; 2ad;\; a^2 + s\bigr) \in \mathrm{PythSpinor},
   $$

   where $\operatorname{reduce}$ divides all five entries by their positive greatest common divisor.
3. **Signed spinor kernel and quadratic bridge**: for $u_1 = (p_1;\, r_1)$ and $u_2 = (p_2;\, r_2)$ in `PythSpinor`, define

   $$
   \kappa_{\mathrm{spin}}(u_1, u_2) := \frac{r_1 r_2 + \langle p_1, p_2\rangle}{2 r_1 r_2} \in \mathbb{Q} \cap [0, 1].
   $$
:::

The polynomial identity $(a^2 - s)^2 + 4a^2(b^2 + c^2 + d^2) = (a^2 - s)^2 + 4a^2 s = (a^2 + s)^2$ guarantees that every image $\Phi(a, b, c, d)$ lies on $S^3(\mathbb{Q})$. Conversely, any spinor $(w, x, y, z;\, r)$ other than the south pole $(-1, 0, 0, 0;\, 1)$ has $r + w > 0$; feeding $(a, b, c, d) = (r + w, x, y, z)$ gives $s = r^2 - w^2 = (r - w)(r + w)$, hence $a^2 - s = 2w(r + w)$ and $a^2 + s = 2r(r + w)$, which reduces back to $(w, x, y, z;\, r)$. Every nonzero input with $a = 0$ maps to the south pole $(-1, 0, 0, 0;\, 1)$, so $\Phi$ surjects onto all of $S^3(\mathbb{Q})$ ([`cayley_lift_surjective`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CayleyLiftFibers.cayley_lift_surjective)). It is also known exactly when two nonzero inputs give the same spinor: when they lie on one rational ray, or when both have $a=0$ ([`cayley_lift_fibers`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CayleyLiftFibers.cayley_lift_fibers)). The two declarations compare spinors by the unit quaternions they represent and do not require lowest terms. Their axioms are `[]` in the strict backend, and the official backend records `propext`.

Writing $v_i = p_i / r_i \in S^3(\mathbb{Q})$, the signed spinor kernel is immediately a linear inner product in five-dimensional rational space $\mathbb{Q}^5$:

$$
\kappa_{\mathrm{spin}}(u_1, u_2) = \frac{1}{2}\bigl\langle (1, v_1),\, (1, v_2)\bigr\rangle_{\mathbb{Q}^5}.
$$

Let $(1, v_i)$ be row $i$ of a matrix $V$. The Gram matrix of any finite family of spinors is then $\frac{1}{2}VV^{\top}$. Since $V$ has only five columns, the rank of every such Gram matrix is at most **$5$**. This number cannot be lowered either: on all rational unit spinors, $\kappa_{\mathrm{spin}}$ is a sum of $m$ products of rational-valued functions exactly when $m\ge5$ ([`signed_fidelity_rank_five`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.signed_fidelity_rank_five), with axioms `[]` in the strict backend and `propext` in the official one). For the five-dimensional feature representation of the same reading on all real unit quaternions, see [`quaternionModel_hasFeatureRank_five`](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_hasFeatureRank_five).

The same factorization turns every weighted energy into a sum of squares. Take the three spinors $\mathbf 1, -\mathbf 1, \mathbf i$ with weights $1, 1, -2$. Adding pair by pair, the diagonal gives $1 + 1 + 4 = 6$, the reading between $\pm\mathbf 1$ is $0$, and each of them reads $\frac{1}{2}$ against $\mathbf i$, so those two pairs contribute $-4$ in total. The energy is $2$. The sum of squares needs only five totals: the weights, the scalar parts, the $\mathbf j$ parts and the $\mathbf k$ parts all add to $0$, and the $\mathbf i$ parts add to $-2$, giving $\frac{1}{2}(-2)^2 = 2$. Now split the weight of $\mathbf i$ into $-1$ on each of $\pm\mathbf i$. All five totals vanish, and so does the energy. Nonzero weights can produce zero energy, but never negative energy.

::: {.theorem #thm-ch04-spinor-five-squares title="Five Squares, Nonnegative Gram Energy, and Six Rational Coordinates of the Signed Spinor Kernel" lean="D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_five_squares D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_gram_nonnegative D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.feature_dot_eq_kappa_spin"}
Here a `PythSpinor` consists of an integer quaternion numerator $\mathbf{p}$ and a positive integer radius $r$ with $\lVert\mathbf{p}\rVert^2 = r^2$; it need not be in lowest terms. For $u = (\mathbf{p};\, r)$ write $(w_u, x_u, y_u, z_u) := \mathbf{p}/r$.

1. **Five squares** ([`kappa_spin_five_squares`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_five_squares)): for all $u, t : \mathrm{PythSpinor}$,

   $$
   \kappa_{\mathrm{spin}}(u, t) = K(u, t) := \frac{1}{2}\bigl(1 + w_u w_t + x_u x_t + y_u y_t + z_u z_t\bigr);
   $$

   and for every sequence of spinors $u_0, u_1, \dots$, all rational weights $c_0, c_1, \dots$ and every $n \in \mathbb{N}$, with all sums over $0 \le i, j < n$,

   $$
   \sum_{i, j} c_i c_j K(u_i, u_j) = \frac{1}{2}\left[\Bigl(\sum_i c_i\Bigr)^2 + \Bigl(\sum_i c_i w_{u_i}\Bigr)^2 + \Bigl(\sum_i c_i x_{u_i}\Bigr)^2 + \Bigl(\sum_i c_i y_{u_i}\Bigr)^2 + \Bigl(\sum_i c_i z_{u_i}\Bigr)^2\right].
   $$

2. **Nonnegative energy** ([`kappa_spin_gram_nonnegative`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.kappa_spin_gram_nonnegative)): for the same arbitrary $u_i$, $c_i$ and $n$,

   $$
   \sum_{i, j} c_i c_j\, \kappa_{\mathrm{spin}}(u_i, u_j) \ge 0.
   $$

3. **Six rational coordinates** ([`feature_dot_eq_kappa_spin`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.feature_dot_eq_kappa_spin)): set

   $$
   F(u) := \Bigl(\tfrac{1}{2},\, \tfrac{1}{2},\, \tfrac{w_u + x_u}{2},\, \tfrac{w_u - x_u}{2},\, \tfrac{y_u + z_u}{2},\, \tfrac{y_u - z_u}{2}\Bigr) \in \mathbb{Q}^6.
   $$

   Then the ordinary dot product satisfies $F(u) \cdot F(t) = \kappa_{\mathrm{spin}}(u, t)$ for all $u, t : \mathrm{PythSpinor}$.
:::

::: {.proof}
Substituting $\mathbf{p}/r$ gives the first formula of part 1. The kernel $K$ is half a sum of five products, and the weighted double sum of each product is the square of one total. This gives the second formula, and the energy is therefore nonnegative. Part 3 uses $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$ and $\frac{a + b}{2}\cdot\frac{c + d}{2} + \frac{a - b}{2}\cdot\frac{c - d}{2} = \frac{1}{2}(ac + bd)$. The full proof is checked by the Lean kernel.
:::

Part 3 removes the factor $\frac{1}{2}$ in front of the five-dimensional formula at the cost of one more coordinate, and that cost cannot be avoided (hand derivation). If some map $f:\mathrm{PythSpinor}\to\mathbb{Q}^5$ gave $\kappa_{\mathrm{spin}}(u, t) = f(u)\cdot f(t)$ for all $u, t$, the Gram determinant of any five spinors would be the square of a rational number. The five spinors of [@ex-ch04-rank10-rank5-and-720-orbit] have determinant $\frac{1}{32}$, which is not a rational square. Fewer coordinates reduce to five by padding with zeros. Six is therefore the least number of coordinates when both spinors use the same rational coordinate map and the ordinary dot product gives the reading for all $u, t$. Five coordinates suffice under each of three relaxations: with different maps on the two sides, take $\frac{1}{2}(1, v)$ and $(1, v)$; with real coordinates, take $\frac{1}{\sqrt2}(1, v)$ on both sides; with a weighted dot product, the five-dimensional formula itself serves. The feature rank is still $5$. The strict records of these three declarations use only `OmegaInit` and `OmegaMath` with axioms `[]`. Their official records list `propext`, and the theorem badge reads the official record.

Now turn to the projective layer. Because $p_i \cdot p_i = r_i^2$, the linear rescale $2\kappa_{\mathrm{spin}}(u_1, u_2) - 1 = \frac{\langle p_1, p_2\rangle}{r_1 r_2}$ squares directly to the projective kernel without square roots, establishing the **universal quadratic kernel bridge**:

$$
\kappa_{\mathrm{proj}}(p_1, p_2) = \frac{\langle p_1, p_2\rangle^2}{r_1^2 r_2^2} = \bigl(2\kappa_{\mathrm{spin}}(u_1, u_2) - 1\bigr)^2.
$$

When $u_2 = -u_1$, the signed spinor kernel drops cleanly to $\kappa_{\mathrm{spin}} = 0$, whereas the quadratic bridge maps it to $(2\cdot 0 - 1)^2 = 1$, explaining algebraically why the projective quotient merges antipodal spinors.

Neither the norm closure of the stereographic Cayley lift nor the universal quadratic kernel bridge requires a single real-analytic postulate: inside the zero-axiom library `OmegaMath`, formalizing `PythSpinor` as a signed integer quintuple $(\mathbf{p};\, r)$ carrying a strictly positive radius and the Pythagorean norm certificate (without needing GCD coprimality inside the underlying structure), the next two zero-axiom frozen theorems lock both identities directly in bare CIC:

::: {.theorem #thm-ch04-pythspinor-lift-and-quadratic-bridge title="Pythagorean Norm Closure of the Stereographic Cayley Lift and the Universal Quadratic Kernel Bridge" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lift_normSq D5/S3/Quantum/AURICOmega/OmegaTernionHeap.quadratic_kernel"}
Inside the zero-axiom library `OmegaMath` (relying solely on `OmegaInit` and `OmegaMath`, with zero axioms), represent a signed Pythagorean spinor $p = (\mathbf{p};\, r_p) : \mathrm{PythSpinor}$ by an integer quaternion numerator $\mathbf{p} = p.\mathrm{num} : \mathrm{Quaternion}$, a strictly positive natural radius $r_p = p.\mathrm{radius} \in \mathbb{N}_{>0}$, and the norm certificate $\lVert\mathbf{p}\rVert^2 = r_p^2$. For arbitrary integers $a, b, c, d \in \mathbb{Z}$, set $s := b^2 + c^2 + d^2$ and define the unreduced stereographic Cayley numerator and natural radius

$$
\operatorname{liftNum}(a, b, c, d) \;:=\; \bigl(a^2 - s,\; 2ab,\; 2ac,\; 2ad\bigr), \qquad \operatorname{liftRadius}(a, b, c, d) \;:=\; \lvert a\rvert^2 + \lvert b\rvert^2 + \lvert c\rvert^2 + \lvert d\rvert^2 \;\in\; \mathbb{N}.
$$

For $p = (\mathbf{p};\, r_p)$ and $q = (\mathbf{q};\, r_q) : \mathrm{PythSpinor}$, define the `Omega.IntRatio`-valued signed spinor kernel $\kappa_{\mathrm{spin}}(p, q) := \operatorname{IntRatio.value}\bigl(r_p r_q + \langle\mathbf{p}, \mathbf{q}\rangle,\, 2 r_p r_q\bigr)$ and projective ray kernel $\kappa_{\mathrm{proj}}(p, q) := \kappa(\mathbf{p}, \mathbf{q}) = \operatorname{IntRatio.value}\bigl(\langle\mathbf{p}, \mathbf{q}\rangle^2,\, \lVert\mathbf{p}\rVert^2\lVert\mathbf{q}\rVert^2\bigr)$. Then both identities hold unconditionally:

1. **Pythagorean norm closure of the stereographic Cayley lift** ([`lift_normSq`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lift_normSq)): for all $a, b, c, d \in \mathbb{Z}$, identically in $\mathbb{N}$,

   $$
   \bigl\lVert\operatorname{liftNum}(a, b, c, d)\bigr\rVert^2 \;=\; \bigl(\operatorname{liftRadius}(a, b, c, d)\bigr)^2.
   $$

2. **Universal quadratic kernel bridge** ([`quadratic_kernel`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.quadratic_kernel)): for all $p, q : \mathrm{PythSpinor}$, in `Omega.IntRatio.Equivalent`,

   $$
   \kappa_{\mathrm{proj}}(p, q) \;\equiv\; \bigl(2\,\kappa_{\mathrm{spin}}(p, q) - 1\bigr)^2.
   $$
:::

::: {.proof}
For part 1, factoring the three imaginary squares yields $(2ab)^2 + (2ac)^2 + (2ad)^2 = 4a^2(b^2 + c^2 + d^2) = 4a^2 s$, and integer polynomial normalization proves $(a^2 - s)^2 + 4a^2 s = (a^2 + s)^2$; because the squared absolute value of every integer casts to its square in $\mathbb{Z}$, injectivity of `Int.ofNat` transfers the equality to $\lVert\operatorname{liftNum}(a, b, c, d)\rVert^2 = (\operatorname{liftRadius}(a, b, c, d))^2$ in $\mathbb{N}$. For part 2, put $r := r_p r_q > 0$ and $d := \langle\mathbf{p}, \mathbf{q}\rangle$: doubling $\kappa_{\mathrm{spin}}(p, q) = (r + d)/(2r)$ and subtracting $1 = 2r/(2r)$ cancels the common factor $2$ in `IntRatio.Equivalent` to give $2\kappa_{\mathrm{spin}}(p, q) - 1 \equiv d/r$. Substituting the Pythagorean certificates $\lVert\mathbf{p}\rVert^2 = r_p^2$ and $\lVert\mathbf{q}\rVert^2 = r_q^2$ gives $\lVert\mathbf{p}\rVert^2\lVert\mathbf{q}\rVert^2 = (r_p r_q)^2 = r^2$, hence $\kappa_{\mathrm{proj}}(p, q) = d^2/r^2 = (d/r)^2 \equiv (2\kappa_{\mathrm{spin}}(p, q) - 1)^2$. This declaration depends solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

In particular, whenever $(a, b, c, d)$ is nonzero, $\operatorname{liftRadius}(a, b, c, d)$ is strictly positive, so part 1 of [@thm-ch04-pythspinor-lift-and-quadratic-bridge] guarantees directly that the stereographic Cayley lift $\Phi(a, b, c, d)$ lands identically on $S^3(\mathbb{Q})$, while part 2 links the signed rank-$5$ spinor kernel to the projective rank-$10$ ray kernel without touching a single classical axiom.

The stereographic Cayley lift also accommodates the closed words of Section 4.2. There $W$ has integer coordinates, but its length is often not an integer. For example, $\lVert W\rVert^2=10648000$ is not a perfect square, so normalizing $W$ would introduce a square root. Traversing the loop twice avoids this. For every nonzero $W$ in [@thm-ch04-closed-word-congruence], the lift of its four coordinates has, before reduction, numerator exactly $W^2$ and radius exactly $\lVert W\rVert^2$, and there is an integer quaternion $\rho'$ with $W^2=\lVert W\rVert^2+g^2\rho'$ ([`repeated_closed_normal_word`](lean:D5/S3/Quantum/AURICOmega/RepeatedClosedNormalWord.repeated_closed_normal_word), with strict axioms `[]` and `propext` in the official record). In the example, $W=40\,(65,45,18,-9)$ reduces to the primitive spinor $(359,1170,468,-234;\,1331)$, where $359-1331=-972$ and the three imaginary parts are all divisible by $g^2=9$.

::: {.example #ex-ch04-rank10-rank5-and-720-orbit title="Rank-5 Spinor Gram Witness (det = 1/32) and the Six-Beat 720° Orbit of $g_{120}$"}
Exact integer arithmetic verifies both the rank-$5$ ceiling of `PythSpinor` and its $720^\circ$ double-cover periodicity:

1. **Five lifted spinors attaining rank $5$ ($\det G^{\mathrm{spin}}_5 = \frac{1}{32}$)**: applying $\Phi$ to $(1,0,0,0)$, $(1,1,0,0)$, $(1,0,1,0)$, $(1,0,0,1)$, and $(3,1,1,1)$ produces the four coordinate unit spinors $u_1 = (1,0,0,0;\,1)$, $u_2 = (0,1,0,0;\,1)$, $u_3 = (0,0,1,0;\,1)$, $u_4 = (0,0,0,1;\,1)$ together with $u_5 = \operatorname{reduce}(6,6,6,6;\,12) = (1,1,1,1;\,2)$. Form the $5 \times 5$ matrix $V$ with rows $(1, v_i)$:

   $$
   V = \begin{pmatrix} 1 & 1 & 0 & 0 & 0 \\ 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 & 1 \\ 1 & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} \end{pmatrix}.
   $$

   Subtracting half the sum of the first four rows from the fifth reduces the last row to $(-1, 0, 0, 0, 0)$, giving $\det V = -1$. Hence $G^{\mathrm{spin}}_5 = \frac{1}{2} V V^\top$ has determinant

   $$
   \det G^{\mathrm{spin}}_5 = \frac{(\det V)^2}{2^5} = \frac{1}{32} > 0,
   $$

   with leading principal minors $1,\; \frac{3}{4},\; \frac{1}{2},\; \frac{5}{16},\; \frac{1}{32}$. Appending a sixth lifted spinor $u_6 = \Phi(1, 1, 1, 1) = (-1, 1, 1, 1;\, 2)$ satisfies $(1, v_6) = \frac{1}{2}\bigl(-(1, v_1) + (1, v_2) + (1, v_3) + (1, v_4)\bigr)$, forcing $\det G^{\mathrm{spin}}_6 = 0$.
2. **The six-beat $720^\circ$ orbit of `g120_spin = (1, 1, 1, 1; 2)`**: starting from $e = (1, 0, 0, 0;\, 1)$ and $g = (1, 1, 1, 1;\, 2)$, repeated primitive multiplication yields $\kappa_{\mathrm{spin}}(e, g^n) = \frac{r_n + w_n}{2 r_n}$ and $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$:

| Beat $n$ | Spatial angle | `PythSpinor` power $g^n$ | Signed kernel $\kappa_{\mathrm{spin}}(e, g^n)$ | Projective kernel $\kappa_{\mathrm{proj}}(e, g^n)$ |
| :---: | :---: | :---: | :---: | :---: |
| $1$ | $120^\circ$ | $(1, 1, 1, 1;\, 2)$ | $\frac{3}{4}$ | $\frac{1}{4}$ |
| $2$ | $240^\circ$ | $(-1, 1, 1, 1;\, 2)$ | $\frac{1}{4}$ | $\frac{1}{4}$ |
| $3$ | $360^\circ$ | $(-1, 0, 0, 0;\, 1)$ | $0$ | $1$ |
| $4$ | $480^\circ$ | $(-1, -1, -1, -1;\, 2)$ | $\frac{1}{4}$ | $\frac{1}{4}$ |
| $5$ | $600^\circ$ | $(1, -1, -1, -1;\, 2)$ | $\frac{3}{4}$ | $\frac{1}{4}$ |
| $6$ | $720^\circ$ | $(1, 0, 0, 0;\, 1)$ | $1$ | $1$ |

At beat $3$ (a full $360^\circ$ spatial rotation), the projective kernel already reads $\kappa_{\mathrm{proj}} = 1$, whereas `PythSpinor` lands at the antipode $(-1, 0, 0, 0;\, 1)$ with $\kappa_{\mathrm{spin}} = 0$. Only at beat $6$ ($720^\circ$) does the signed spinor orbit close back onto $+1$, tracing the exact rational sequence $\frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$.
:::

Moreover, all six signed homogeneous spinor beats of `g120_spin = (1, 1, 1, 1; 2)` in item 2 above, together with the antipodal zero readout $\kappa_{\mathrm{spin}}(e, g^3) \equiv 0$ at beat $3$ and exact closure $\kappa_{\mathrm{spin}}(e, g^6) \equiv 1$ at beat $6$, are certified verbatim as the zero-axiom witness `PythSpinor.SixBeatOrbit` frozen in `OmegaInit` and `OmegaMath`:

::: {.theorem #thm-ch04-g120-spin-six-beat-orbit title="Six-Beat Signed Spinor Double-Cover Orbit Witness" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit"}
Inside the zero-axiom library `OmegaMath` (relying solely on `OmegaInit` and `OmegaMath`, with zero axioms), write $p \sim_{\mathrm{spin}} q$ for the signed homogeneous equivalence `PythSpinor.Equivalent` ($r_q\,\mathbf{p} = r_p\,\mathbf{q}$, which keeps $+p$ and $-p$ strictly distinct because $r_p, r_q > 0$). Let $e := (1, 0, 0, 0;\, 1)$ (`one`), $-e := (-1, 0, 0, 0;\, 1)$ (`antipode`), and $g := (1, 1, 1, 1;\, 2)$ (`g120_spin`), with recursive powers $g^0 := e$ and $g^{n+1} := g^n \cdot g$ (`g120_spin.pow n`). Then all eight conjuncts of `PythSpinor.SixBeatOrbit` hold simultaneously:

1. the six signed homogeneous spinor powers satisfy

   $$
   \begin{aligned}
   g^1 &\sim_{\mathrm{spin}} (1, 1, 1, 1;\, 2), & g^2 &\sim_{\mathrm{spin}} (-1, 1, 1, 1;\, 2), & g^3 &\sim_{\mathrm{spin}} (-1, 0, 0, 0;\, 1), \\
   g^4 &\sim_{\mathrm{spin}} (-1, -1, -1, -1;\, 2), & g^5 &\sim_{\mathrm{spin}} (1, -1, -1, -1;\, 2), & g^6 &\sim_{\mathrm{spin}} (1, 0, 0, 0;\, 1);
   \end{aligned}
   $$

2. the signed spinor kernel readouts at beat $3$ ($360^\circ$ antipode) and beat $6$ ($720^\circ$ closure) satisfy, in `Omega.IntRatio.Equivalent`,

   $$
   \kappa_{\mathrm{spin}}(e, g^3) \;\equiv\; 0, \qquad \kappa_{\mathrm{spin}}(e, g^6) \;\equiv\; 1.
   $$
:::

::: {.proof}
Iterating unreduced `PythSpinor.mul` yields the six exact representatives $(1, 1, 1, 1;\, 2)$, $(-2, 2, 2, 2;\, 4)$, $(-8, 0, 0, 0;\, 8)$, $(-8, -8, -8, -8;\, 16)$, $(16, -16, -16, -16;\, 32)$, and $(64, 0, 0, 0;\, 64)$. Cross-multiplying by the positive radii reduces all six `PythSpinor.Equivalent` equations definitionally by `Eq.refl`. Evaluating $\kappa_{\mathrm{spin}}(e, p) = \operatorname{IntRatio.value}(r_p + w_p,\, 2 r_p)$ gives $\frac{8 + (-8)}{16} = \frac{0}{16} \equiv 0$ at beat $3$ and $\frac{64 + 64}{128} = \frac{128}{128} \equiv 1$ at beat $6$; since both denominators are strictly positive, both equivalences hold in `Omega.IntRatio.Equivalent` with zero axioms. This declaration depends solely on `OmegaInit` and `OmegaMath` with empty transitive axiom closure. The full proof is checked by the Lean kernel.
:::

The static figure below contrasts the rank-$5$ linear spinor layer `PythSpinor` against the rank-$10$ projective ray kernel, plotting the full six-beat $720^\circ$ double-cover orbit of `g120_spin = (1, 1, 1, 1; 2)` alongside the quadratic kernel bridge.

::: {.figure src="ch04-pythspinor-720-orbit"}
**Signed rank-$5$ `PythSpinor` versus projective rank-$10$ ray quotients and the six-beat $720^\circ$ double-cover orbit.** The figure traces `g120_spin = (1, 1, 1, 1; 2)` across all six beats with $\kappa_{\mathrm{spin}} = \frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$, hitting the antipode $(-1, 0, 0, 0;\, 1)$ at beat $3$ ($360^\circ$) while the quadratic kernel bridge $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$ already collapses back to $1$; the proofs are in [@thm-ch04-pythspinor-lift-and-quadratic-bridge] and the exact arithmetic table in [@ex-ch04-rank10-rank5-and-720-orbit].
:::

## 4.4 The Spinor Ray Kernel, Hopf Projection, and Bilateral Homogeneity

The rational structures above link directly to complex two-component spinors, the Hopf map onto the Bloch sphere, and the full bilateral symmetry of $S^3$, and `PythSpinor` need not first be embedded into the continuous unit quaternion group. The next frozen theorem locks all three bridges inside the kernel. Parts 1 and 2 are polynomial identities over an arbitrary commutative ring, with no division by $2$ and no unit norm. Part 3 concerns rational unit spinors. All four declarations have the axioms `[]` in the strict backend. In the official backend the declarations of parts 1 and 2 record `[]`, and the one of part 3 records `propext`.

::: {.theorem #thm-ch04-ray-kernel-hopf-and-homogeneity title="Spinor Born Weight, Hopf Inner Product, and Bilateral Two-Point Homogeneity" lean="D5/S3/Quantum/Algebra/Comparison/RingRayKernel.ray_kernel_eq_spinor_pairing D5/S3/Quantum/Algebra/Comparison/RingRayKernel.spinor_projection_laws D5/S3/Quantum/Algebra/Comparison/RingRayKernel.two_ray_kernel_eq_hopf D5/S3/Quantum/AURICOmega/RationalSpinor/TwoSidedMotion.kappa_spin_eq_iff_motion"}
Let $\mathcal{A}$ be any commutative ring (with carrier in the lowest universe, `Type` in Lean), let $\mathbb{H}(\mathcal{A})$ be the quaternions with coordinates in $\mathcal{A}$, let $\langle -, -\rangle$ be the coordinate dot product, and put $\lVert x\rVert^2 = \langle x, x\rangle$. Define the Hopf image $h(x) := x\,\mathbf{i}\,\bar{x}$, the two-term ray kernel

$$
R(x, y) := \langle x, y\rangle^2 + \langle x, y\,\mathbf{i}\rangle^2,
$$

and the spinor $s(q_0 + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k}) := (q_0 + q_1\hat{\mathbf{i}},\; -q_2 + q_3\hat{\mathbf{i}})$, whose two components are complex numbers with real and imaginary parts in $\mathcal{A}$ ($\hat{\mathbf{i}}^2 = -1$). Write $P_v := v v^*$ without dividing by the squared norm.

1. **Spinor pairing and projections** ([`ray_kernel_eq_spinor_pairing`](lean:D5/S3/Quantum/Algebra/Comparison/RingRayKernel.ray_kernel_eq_spinor_pairing), [`spinor_projection_laws`](lean:D5/S3/Quantum/Algebra/Comparison/RingRayKernel.spinor_projection_laws)): for all $x, y \in \mathbb{H}(\mathcal{A})$, $s(x\,\mathbf{i}) = \hat{\mathbf{i}}\,s(x)$. The matrix $P_{s(x)}$ is Hermitian with $\operatorname{Tr} P_{s(x)} = \lVert x\rVert^2$ and $P_{s(x)}^2 = \lVert x\rVert^2 P_{s(x)}$, and

   $$
   R(x, y) = \lvert\langle s(x), s(y)\rangle\rvert^2 = \operatorname{Tr}(P_{s(x)} P_{s(y)}).
   $$

2. **Hopf inner-product identity** ([`two_ray_kernel_eq_hopf`](lean:D5/S3/Quantum/Algebra/Comparison/RingRayKernel.two_ray_kernel_eq_hopf)): for all $x, y \in \mathbb{H}(\mathcal{A})$, $h(x)$ is a pure quaternion with $\lVert h(x)\rVert^2 = \lVert x\rVert^4$, and

   $$
   2R(x, y) = \lVert x\rVert^2\lVert y\rVert^2 + \langle h(x), h(y)\rangle.
   $$

3. **Bilateral two-point homogeneity of rational unit spinors** ([`kappa_spin_eq_iff_motion`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/TwoSidedMotion.kappa_spin_eq_iff_motion)): for any rational unit quaternions $x, y, x', y'$ (represented as `PythSpinor`), $\kappa_{\mathrm{spin}}(x, y) = \kappa_{\mathrm{spin}}(x', y')$ if and only if there are integer quaternions $p, q$ and a nonzero integer $c$ with $\lVert p\rVert^2\lVert q\rVert^2 = c^2$ such that the bilateral motion $z \mapsto \frac{1}{c}\,p z q$ carries $x$ to $x'$ and $y$ to $y'$:

   $$
   \frac{1}{c}\,p x q = x', \qquad \frac{1}{c}\,p y q = y'.
   $$
:::

::: {.proof}
Parts 1 and 2 are polynomial identities in the coordinates. Componentwise expansion proves them from the laws of a commutative ring alone. For part 3, set $u := y\bar{x}$ and $u' := y'\bar{x}'$. Equal readings give $\operatorname{Re}(u) = \langle x, y\rangle = \langle x', y'\rangle = \operatorname{Re}(u')$. Both $u$ and $u'$ have norm one, so their imaginary parts have equal length, and some nonzero integer quaternion $p$ satisfies $p u = u' p$. Let $q$ be $\bar{x}\,\bar{p}\,x'$ with denominators cleared. Then $p x q$ is a multiple of $x'$ and $p y q$ is a multiple of $y'$ by the same integer $c$. The converse follows from $\langle p x q, p y q\rangle = \lVert p\rVert^2\lVert q\rVert^2\langle x, y\rangle$. The full proof is checked by the Lean kernel.
:::

With $\lVert x\rVert = \lVert y\rVert = 1$, dividing part 2 by $2$ gives the spherical form $R(x, y) = \frac{1 + \langle h(x), h(y)\rangle}{2}$. On the real unit quaternion group $\mathrm{Sp}(1) = \{q \in \mathbb{H} : \lVert q\rVert = 1\}$, write $\kappa(x, y) := \frac{1 + \langle x, y\rangle}{2}$ for the spinor reading, so that $R(x, y) = (2\kappa(x, y) - 1)^2 + (2\kappa(x, y\,\mathbf{i}) - 1)^2$. Further frozen theorems hold on this real carrier. The Bloch vector of the rank-one projector $P_{s(x)}$ equals $\bigl(h(x)_{\mathbf{k}},\, h(x)_{\mathbf{j}},\, h(x)_{\mathbf{i}}\bigr)$, and the ray kernel equals the Born pairing weight $\operatorname{Tr}(P_{s(y)} P_{s(x)})$ ([`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)). If $\kappa(x, y) = \kappa(x', y')$, there are unit quaternions $p, q \in \mathrm{Sp}(1)$ with $p x q = x'$ and $p y q = y'$ ([`exists_mul_mul_eq_of_kappa_eq`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.exists_mul_mul_eq_of_kappa_eq)), and conversely every bilateral translation $z \mapsto pzq$ preserves $\kappa$ ([`kappa_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionTwoPointHomogeneity.kappa_mul_mul)). On rational unit spinors and on real unit quaternions alike, the value of the reading therefore completely classifies the orbits of point pairs under bilateral motions. The four declarations on the real carrier are built on Mathlib. The frozen records of the first two list `propext`, `Classical.choice`, and `Quot.sound`. The records of the last two have no axiom measurement, so these three standard axioms serve only as the permitted upper bound.

The integer factors $p, q$ of the rational case cannot always be replaced by rational unit quaternions. The product of their squared norms is a perfect square, but the single squared norms need not be (hand derivation). Take $x = x' = \mathbf 1$, $y = \frac{1}{5}(3 + 4\mathbf{i})$, and $y' = \frac{3}{5} + \frac{4}{15}(\mathbf{i} + 2\mathbf{j} + 2\mathbf{k})$. Both readings are $\frac{4}{5}$, and $p = 2 - \mathbf{j} + \mathbf{k}$, $q = \bar{p}$, $c = 6$ carry $(x, y)$ to $(x', y')$. Suppose rational unit quaternions $p, q$ also satisfied $pxq = x'$ and $pyq = y'$. The first equation gives $q = \bar{p}$, and the second requires $p$ to rotate $\mathbf{i}$ to $\frac{1}{3}(\mathbf{i} + 2\mathbf{j} + 2\mathbf{k})$. Every rational quaternion doing so has the form $(2 - \mathbf{j} + \mathbf{k})(\lambda + \mu\mathbf{i})$, with squared norm $6(\lambda^2 + \mu^2)$. If this were $1$, then $6 = (6\lambda)^2 + (6\mu)^2$, but $6$ is not a sum of two rational squares. Among real unit quaternions $p = (2 - \mathbf{j} + \mathbf{k})/\sqrt{6}$ works.

On rational unit spinors the bilateral action can be carried out directly on the six coordinates of [@thm-ch04-spinor-five-squares]. Given any $h \in \mathbb{Q}^6$, keep the first two coordinates. Recover a rational quaternion $q$ from the last four by taking the sum and difference of each pair, replace $q$ by $a q \bar b$, and write it back as half the sum and half the difference of each pair. Call this operation $A_{a, b}$. For all $a, b, u : \mathrm{PythSpinor}$ and all $h, h' \in \mathbb{Q}^6$ ([`bilateral_action_preserves_dot`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/FeatureGram.bilateral_action_preserves_dot)),

$$
A_{a, b}F(u) = F(a u \bar b), \qquad A_{a, b}h \cdot A_{a, b}h' = h \cdot h' .
$$

For example, $a = \mathbf i$ and $b = \mathbf j$ send $u = \mathbf 1$ to $-\mathbf k$. The coordinates change from $\bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}, 0, 0\bigr)$ to $\bigl(\frac{1}{2}, \frac{1}{2}, 0, 0, -\frac{1}{2}, \frac{1}{2}\bigr)$, and each vector has dot product $1$ with itself. The second identity holds for all rational six-vectors, including those that are not coordinates of a spinor. Together with part 3 of [@thm-ch04-spinor-five-squares], the two identities give $\kappa_{\mathrm{spin}}(a u \bar b, a t \bar b) = \kappa_{\mathrm{spin}}(u, t)$. This invariance also has its own declaration, [`kappa_spin_two_sided_invariant`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/TwoSidedMotion.kappa_spin_two_sided_invariant), in which the right factor is any rational unit spinor. The strict records of both declarations have axioms `[]`, and their official records list `propext`. They concern rational spinors only and stand beside `kappa_mul_mul` on the real carrier.

Explore the stereographic Cayley lift $\Phi(a, b, c, d)$ and the full six-beat $720^\circ$ double-cover orbit of `g120_spin = (1, 1, 1, 1; 2)` ([@thm-ch04-g120-spin-six-beat-orbit]) live in the interactive card below: tune the integer inputs $(a, b, c, d)$ to watch every lifted spinor satisfy $w^2 + x^2 + y^2 + z^2 = r^2$ identically, then step beat by beat through $g^n$ to see $\kappa_{\mathrm{spin}}$ drop to $0$ at beat $3$ ($360^\circ$) even as the quadratic bridge $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$ snaps back to $1$, closing genuinely at beat $6$ ($720^\circ$).

::: {.viz src="ternion-cayley-lab" preset="pythspinor-720-double-cover" height="520"}
**Interactive stereographic Cayley lift $\Phi(a, b, c, d)$ and six-beat $720^\circ$ orbit of `g120_spin = (1, 1, 1, 1; 2)`.** Vary integer inputs $(a, b, c, d)$ to verify exact Pythagorean closure on $S^3(\mathbb{Q})$, and step along `g120_spin` to compare the signed spinor kernel sequence $\kappa_{\mathrm{spin}} = \frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$ against the quadratic projective bridge $\kappa_{\mathrm{proj}} = (2\kappa_{\mathrm{spin}} - 1)^2$; the proofs are in [@thm-ch04-pythspinor-lift-and-quadratic-bridge] and the worked orbit table in [@ex-ch04-rank10-rank5-and-720-orbit].
:::

Two-point homogeneity asserts only that some bilateral motion moves the pair of points and gives no formula for its factors. To turn one integer quaternion $n$ toward another integer quaternion $p$, the rotor can be written down outright, with integer numerators and a single integer denominator $D$. Provided $D\ne0$, when the two have equal length it carries $n$ exactly to $p$. Otherwise the image of $n$ differs from $p$ by an exact remainder along $n+p$. Two mirrors suffice. Reflect first in the hyperplane perpendicular to $n$, then in the hyperplane perpendicular to $n+p$. Together the reflections form a rotation in the plane spanned by $n$ and $n+p$, through twice the angle between them; if the two are collinear, the result is the identity. When $n$ and $p$ have equal length, $n+p$ bisects their angle, so the rotation carries $n$ exactly to $p$. Assume $n\ne0$ and $n+p\ne0$. In quaternions the two reflections become $q\mapsto(n+p)\,\bar n\,q\,\bar n\,(n+p)/D$ with $D=\lVert n\rVert^2\lVert n+p\rVert^2$ (hand derivation). The left and right factors are $L$ and $\Lambda$ below.

::: {.theorem #thm-ch04-integer-normal-rotor title="Integer Bilateral Rotors: Isometry, Endpoint Defect, and Tangent Directions" lean="D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_factor_norms D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_dot D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal_defect D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_tangent_dot"}
For arbitrary integer quaternions $n,p$ put

$$
\begin{aligned}
L&:=\lVert n\rVert^2+p\bar n,\qquad \Lambda:=\lVert n\rVert^2+\bar np,\\
D&:=\lVert n\rVert^2\bigl(\lVert n\rVert^2+2\langle n,p\rangle+\lVert p\rVert^2\bigr),\qquad N(q):=L\,q\,\Lambda .
\end{aligned}
$$

Then for all integer quaternions $q,r$:

1. **Factor norms** ([`rotor_factor_norms`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_factor_norms)): $\lVert L\rVert^2=\lVert \Lambda\rVert^2=D$.
2. **Inner products scale by $D^2$** ([`rotor_dot`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_dot)): $\langle N(q),N(r)\rangle=D^2\langle q,r\rangle$.
3. **Exact endpoint defect** ([`rotor_normal_defect`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal_defect)):

   $$
   N(n)=D\,p+\lVert n\rVert^2\bigl(\lVert n\rVert^2-\lVert p\rVert^2\bigr)(n+p).
   $$

4. **Tangent directions** ([`rotor_tangent_dot`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_tangent_dot)): if $\lVert n\rVert^2=\lVert p\rVert^2$ and $D\ne0$, then $\langle p,N(q)\rangle=D\langle n,q\rangle$.
:::

::: {.proof}
Here $L=(n+p)\bar n$ and $\Lambda=\bar n(n+p)$, so multiplicativity of the squared norm gives the first two parts. Put $m=n+p$. Then $N(n)=\lVert n\rVert^2\,m\bar nm$, and substituting $m\bar nm=2\langle m,n\rangle m-\lVert m\rVert^2n$ and $2\langle m,n\rangle=\lVert m\rVert^2+\lVert n\rVert^2-\lVert p\rVert^2$ gives part 3. For equal lengths $N(n)=Dp$; taking one vector in part 2 to be $n$ and cancelling $D$ gives part 4. The full proof is checked by the Lean kernel.
:::

For equal lengths the defect in part 3 vanishes and $N(n)=D\,p$ ([`rotor_normal`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal)). The value $D=0$ occurs exactly when $n=0$ or $p=-n$. In the second case infinitely many planes turn $n$ into its antipode, and the formula has no way to choose one. When $D\ne0$, the map $q\mapsto N(q)/D$ is an isometry with rational coefficients, and for equal lengths it carries tangent directions at $n$ to tangent directions at $p$ (hand derivation).

::: {.example #ex-ch04-integer-normal-rotor title="Turning (2,1,0,0) into (0,1,2,0), Then a Pair of Unequal Length"}
1. **Equal lengths**: for $n=(2,1,0,0)$ and $p=(0,1,2,0)$, both squared norms are $5$ and $\langle n,p\rangle=1$, so $D=5(5+2+5)=60$. Direct multiplication gives $L=(6,2,4,2)$ and $\Lambda=(6,2,4,-2)$, each of squared norm $36+4+16+4=60$, and $N(n)=(0,60,120,0)=60\,p$. Normalizing $L$ or $\Lambda$ alone means dividing by the irrational $\sqrt{60}$. The two sides together divide only by $60$.
2. **Tangent directions**: $q=(1,-2,0,0)$ is orthogonal to $n$, and $N(q)=(100,-80,40,0)$ has inner product $-80+80=0$ with $p$. Its squared norm is $18000=60^2\cdot5$, so lengths scale by the same factor. The direction $\mathbf k$, perpendicular to both $n$ and $p$, stays fixed: $N(\mathbf k)=60\,\mathbf k$.
3. **Unequal lengths**: for $n=(1,0,0,0)$ and $p=(1,1,1,0)$, the squared norms are $1$ and $3$, and $D=6$. Here $N(n)=(2,4,4,0)=6p+1\cdot(1-3)(2,1,1,0)$. Dividing by $6$ gives $\bigl(\frac13,\frac23,\frac23,0\bigr)$, still of unit length but not in the direction of $p$. The unit vector along $p$ involves $\sqrt3$, and no rational isometry reaches it.
:::

The factor $\Lambda$ is conjugate to the single-step factor of Section 4.2: for the step from $n$ to $p$, $\bar \Lambda=\lVert n\rVert^2+\bar pn$. A closed word there multiplies such rotor factors along the loop. The axiom records of these five declarations match those of the two in Section 4.2: `[]` in the strict backend and `propext` in the official backend. They move a single integer vector, alongside the homogeneity theorem for pairs of points above, and each result stands on its own.

::: {.remark #rem-ch04-double-cover-summary title="Three Nested Kernels and Bridge to Chapter 5"}
The signed kernel $\kappa_{\mathrm{spin}}=(1+\langle v_1,v_2\rangle)/2$ distinguishes $+v$ from $-v$ and has rank $5$ on rational unit spinors. The squared kernel $\kappa_{\mathrm{proj}}=(2\kappa_{\mathrm{spin}}-1)^2$ identifies the rays of the spinors and extends to all rational projective rotations, with rank $10$. The Hopf identity of this section holds for quaternions over any commutative ring. On real unit quaternions, summing the two phase-shifted squares gives the Hopf–Born kernel on $S^2$. Bilateral two-point homogeneity is stated with integer factors on rational unit spinors and can use unit factors on real unit quaternions. Chapter 5 stays with rational coordinates to develop the ordinary Cayley chart and the dual-chart product for rational unit spinors. See [Chapter 5](ch05-rational-cayley-rotations.md).
:::

Finally, the short film below retraces the chapter's route: from origin-free ternary transport, through Lie triple curvature and the separation of rank $10$ from rank $5$, to the $720^\circ$ double cover and the Hopf projection.

::: {.film src="addition-without-an-origin"}
**Flat addition needs an origin, the ternary bracket $[a, b, c] = a\bar{b}c$ does not, and its reflection walk traces the six-beat $720^\circ$ orbit (2 min 45 s).** On a flat grid, the magenta point $a + b$ measured from a hopping amber origin $O$ moves with it, while the cyan point $a - b + c = (1, 4)$ stays put; $\lvert i + j\rvert^2 = 2$ pokes out of the unit circle, $[1 + i, 1 + j, k] = (1, -1, -1, 1)$ has squared norm $4 = 2 \cdot 2 \cdot 1$, and $[i, 1, j] = k$ while $[j, 1, i] = -k$ (computed on screen); the green label is the anchored decomposition of [@thm-ch04-anchored-heap-and-reflection]. For $\mathbf{u} = (1, 1, 0)$, $\mathbf{v} = (1, 0, 2)$, $\mathbf{w} = (0, 1, 1)$, the magenta $\frac{1}{2}[\mathbf{u}, \mathbf{v}]$ is perpendicular to both, the amber $\{\mathbf{u}, \mathbf{v}, \mathbf{w}\} = (-1, -2, 2)$, the cyclic sum vanishes, and $\langle\{\mathbf{u}, \mathbf{v}, \mathbf{u}\}, \mathbf{v}\rangle = 9$ equals the squared area ([@ex-ch04-lie-triple-sectional-curvature]); the green labels are the Bianchi identity of [@thm-ch04-lie-triple-axioms] and $K \equiv 1$ from [@thm-ch04-lie-triple-sectional-curvature]. The cyan tile matrix gives $\det G^{\mathrm{proj}}_{10} = \frac{1}{64}$, the magenta one $\det G^{\mathrm{spin}}_5 = \frac{1}{32}$, and the amber eleventh ray and sixth spinor send the determinants to zero (computed on screen); the green label is the quadratic kernel bridge of [@thm-ch04-pythspinor-lift-and-quadratic-bridge]. On a great circle the reflection walk $x_{n+2} = [x_{n+1}, x_n, x_{n+1}]$ runs from $e$ through $g = (1, 1, 1, 1;\, 2)$ to $g^0, \dots, g^6$, with the magenta antipode $x_3 = (-1, 0, 0, 0;\, 1)$; a cube turns $120^\circ$ per beat about its diagonal while magenta bars $\kappa_{\mathrm{spin}} = \frac{3}{4}, \frac{1}{4}, 0, \frac{1}{4}, \frac{3}{4}, 1$ stand beside cyan bars $\kappa_{\mathrm{proj}} = \frac{1}{4}, \frac{1}{4}, 1, \frac{1}{4}, \frac{1}{4}, 1$ ([@ex-ch04-rank10-rank5-and-720-orbit]); the green labels are the reflection power law of [@thm-ch04-anchored-heap-and-reflection] and [@thm-ch04-g120-spin-six-beat-orbit]. Finally, on real unit quaternions the ray kernel of $e$ and $g$ is $\frac{1}{2}$ both ways, the Hopf images $i$ and the amber $j$ are perpendicular, and $p = i$, $q = -i$ carry $(e, g)$ onto $(e, \frac{1}{2}(1, 1, -1, -1))$ (computed on screen); the green labels are [@thm-ch04-ray-kernel-hopf-and-homogeneity], and "no point is special" is a reading of homogeneity (violet). For [@thm-ch04-anchored-heap-and-reflection] and [@thm-ch04-ray-kernel-hopf-and-homogeneity], the green labels `anchored_group_laws`, `reflection_iff_powers` and `two_ray_kernel_eq_hopf` on screen are the declarations cited by the two boxes; for two-point homogeneity on real unit quaternions the screen shows `exists_mul_mul_eq_of_kappa_eq`, which is built on Mathlib.
:::
