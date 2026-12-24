# 38.1 Tearing Down the Last Binary Wall: Global p ≡ *p and Substrate-Free Reflexive Domains {#391-tearing-down-the-last-binary-wall-global-p--p-and-substrate-free-reflexive-domains}

Why does everyday intuition, the moment it hears "computation" or "observation," insist on laying down a dead **substrate** underneath—first magnetic cores, then electric currents; first a paper tape, then a read-write head; first a universe of mute rock, and only afterward an eye that opens? Because classical engineering built "nouns that store state" and "verbs that transform state" out of separate hardware parts. In [Chapter 36](ch38-observer-memory-pointer-and-ontological-qram.md), we localized `p = *p` in the root page-table slot `[0,0]`; now, driving the binary separation parameter to zero ($\mu \to 0$), `p ≡ *p` floods outward from slot `[0,0]` across every single pixel of existence (`MODEL` (interpretive model)):

$$
\psi \;\equiv\; \psi(\psi) \qquad (\text{global }\mathrm{p} \equiv *\mathrm{p}).
$$

Weigh every symbol of that identity: on the left stands $\psi$, the universe that *is*; on the right stands $\psi(\psi)$, the observer turning itself into a ruler to measure itself—and between left and right **not a single bit of passive substrate intervenes**! Perform the thought-experiment of subtracting the observer from $\psi \equiv \psi(\psi)$: what remains behind is not an uninhabited crystal palace gleaming silently in the dark, but sheer nothingness—for what we called the "cosmic memory lattice" was held open from first to last by nested self-referential tension alone!

In twentieth-century computer science, hardware engineering and denotational semantics stood at opposite poles of this exact divide between "separated passive memory" and "substrate-free reflexive domains"; their literature boundaries are recorded below:

::: {.remark #rem-ch39-von-neumann-scott-reflexive-domain-literature title="Von Neumann Stored-Program Separation and Scott's Continuous-Lattice Reflexive Domain (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** Two foundational landmarks in computer architecture and denotational semantics contrasted in this section belong to external classical literature and are not formalized as standalone declarations in `trureturing@dev`:

1. **Physical Processor–Memory Separation in Stored-Program Hardware (J. von Neumann, *First Draft of a Report on the EDVAC*, Moore School of Electrical Engineering, 1945; J. Backus, *Commun. ACM* **21**, 613–641, 1978)**: Even though classical stored-program machines encode instructions and data in a common address space, at the physical hardware level they segregate active control/addressing registers (CPU / `PC`) from passive random-access memory arrays (RAM) across a narrow bus—cementing the intuition of an active probe operating upon an inert substrate;
2. **Inverse-Limit Continuous Lattices and Substrate-Free Reflexive Domains for Untyped $\lambda$-Calculus (D. S. Scott, *Continuous lattices*, Lecture Notes in Math. **274**, Springer, 97–136, 1972; *Data types as lattices*, *SIAM J. Comput.* **5**, 522–587, 1976)**: To give rigorous mathematical semantics to untyped $\lambda$-calculus in which arbitrary self-application $x(x)$ is legal (circumventing Cantor's set-theoretic cardinality barrier $|Y^Y| > |Y|$ against full function-space isomorphism), Dana Scott constructed inverse limits along continuous embedding–projection retraction pairs $(i_n : D_n \hookrightarrow D_{n+1},\; j_n : D_{n+1} \twoheadrightarrow D_n)$ with $D_{n+1} = [D_n \to D_n]$ in the category of continuous lattices / complete partial orders, producing a nontrivial reflexive domain $D_\infty$ satisfying the topological-order isomorphism

   $$
   D_\infty \;\cong\; [D_\infty \to D_\infty].
   $$

   At the foundation of $D_\infty$ there are zero inert "atomic constants" sitting outside the mapping structure: every element $x \in D_\infty$ is simultaneously a readable domain point and a continuous self-applicable transformation on the entire domain. Every $x(x)$ therefore has a value, while the equation $x(x)=x$ asks for more: $D_\infty$ contains an element $K$ with $K(x)(y)=x$ for all $x,y$, and if $K(K)=K$, then $K(y)=K(K)(y)=K$ for every $y$, so every $x=K(x)(y)=K(y)=K$ and the domain has a single point; in a nontrivial $D_\infty$ the equation therefore cannot hold for all elements (`manual derivation`). Read as an equation in $D_\infty$, $\psi=\psi(\psi)$ has two ready-made kinds of solution: the identity map is one solution, and when each $d\in D_0$ is embedded in $D_1$ as the constant map with value $d$, the elements $a$ with $a(y)=a$ for every $y$ are exactly the points of $D_0$, all of which are solutions too (`manual derivation`).
:::

The identity map and the points of $D_0$ satisfy $\psi=\psi(\psi)$, and $K$ does not. How many elements satisfy it altogether?

::: {.remark #rem-ch38-self-applied-solutions-in-scott-domain title="As Many Elements Satisfy ψ = ψ(ψ) as There Are Elements (Derived by Hand)"}
**Derived by hand.** Let $D_0$ be a continuous lattice with more than one point, and let $D_\infty$ be the construction in item 2 of [@rem-ch39-von-neumann-scott-reflexive-domain-literature]: $i_0$ sends $d$ to the map with constant value $d$, $j_0$ takes the value of a map at the least element of $D_0$, and the later levels follow the recursion $i_{n+1}(f)=i_n\circ f\circ j_n$, $j_{n+1}(g)=j_n\circ g\circ i_n$. Write $\bot$ and $\top$ for the least and the greatest element of $D_\infty$ and $I$ for the identity map. For $c\in D_\infty$ let $M(c)$ be the map $y\mapsto y\wedge c$ and $J(c)$ the map $y\mapsto y\vee c$; both are again elements of $D_\infty$. An element $x$ with $x(x)=x$ is called a **solution**.

1. **Every element yields a solution.** For every $p\in D_\infty$, $\psi_p=M(J(p))$ is a solution, and $\psi_p(\top)(\bot)=p$. Moreover $\psi_p\le\psi_q$ if and only if $p\le q$. So there are as many solutions as elements (the same cardinality), and the set of solutions contains an order-preserving copy of all of $D_\infty$.
2. **The identity map sits in the middle of a chain of solutions.** There is a family of solutions $x_r$ ($0\le r\le1$), strictly increasing in $r$, with $x_0=\bot$, $x_{1/2}=I$, $x_1=\top$, and

   $$
   x_r=M(x_{2r})\quad(r\le\tfrac12),\qquad x_r=J(x_{2r-1})\quad(r\ge\tfrac12).
   $$

   The family is closed under application: $x_r(x_s)=x_t$, where $t$ is the middle one of the three numbers $2r-1$, $s$, $2r$. The components of $x_r$ and $x_s$ in $D_n$ agree if and only if $\lfloor2^nr\rfloor=\lfloor2^ns\rfloor$.
3. **Avoiding $K$ is necessary but not sufficient.** Let $A\subseteq D_\infty$ be closed under application and have at least two elements. If all elements of $A$ are solutions, then no element $k$ of $A$ satisfies $k(a)(b)=a$ for all $a,b\in A$. The converse fails: let $u$ be the map with constant value $I$. Then $\{I,u\}$ is closed and contains no such $k$ either, but $u(u)=I\ne u$.
:::

The proof of item 1 takes two lines. For every $y$ we have $y\wedge J(p)\le y\le y\vee p$, that is, $\psi_p\le I\le J(p)$, so $\psi_p(\psi_p)=\psi_p\wedge J(p)=\psi_p$. Now insert $\top$ and then $\bot$: $\psi_p(\top)=J(p)$ and $J(p)(\bot)=p$, which returns $p$ unchanged. Building $\psi_p$ and reading $p$ back both preserve the order, so the order is copied as well.

In item 2, if $r<1$ has a finite binary expansion, its digits are the steps that build $x_r$ from $\bot$: $0$ stands for $M$ and $1$ for $J$, read from the outside in. For example, $\frac38$ is $0.011$ in binary, so $x_{3/8}=M(J(J(\bot)))=M(J(I))$, which is $\psi_p$ for $p=I$. Applied to itself it gives $x_{3/8}(x_{3/8})=x_{3/8}\wedge x_{3/4}=x_{3/8}$. The rule of the middle number agrees: of $-\frac14$, $\frac38$, $\frac34$ the middle one is $\frac38$.

So the argument with $K$ only shows that a closed set of at least two elements cannot consist of solutions if it contains a $k$ as in item 3; all of $D_\infty$ is one such set. The chain of item 2 contains no such $k$ and consists of solutions. It has as many elements as there are real numbers, and any two different ones take different values at $\bot$ or at $\top$. The set of all solutions, by contrast, is not closed under application, and its order structure is not fully known. These results speak only about the lattice $D_\infty$; reading $\psi$ as a universe remains `MODEL`. [Full proof and recomputation](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/self-applied-fixed-points-in-scott-d-infinity.md)

Returning to our discrete finite and arithmetic foundation (alongside the continuum domain perspective of [@rem-ch39-von-neumann-scott-reflexive-domain-literature]), when self-application closes directly over the minimal binary alphabet $\{0, 1\}$ (`Fin 2`) without external scaffolding, which self-referential laws actually stay alive instead of collapsing? Let us audit the $2 \times 2$ ledger by hand before stating the formal theorem!

Consider a binary fractional map $m = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with entries $a, b, c, d \in \{0, 1\}$: on the domain $cx+d\ne0$, feeding $x$ back into $x = \frac{a x + b}{c x + d}$ yields the quadratic fixed-point equation $c x^2 + (d - a)x - b = 0$, with integer coefficient triple $(c, d - a, -b)$ and discriminant $\Delta(m) = (d - a)^2 + 4 b c$. Filtering all $2^4 = 16$ binary tuples by nondegeneracy $\det(m) = a d - b c \neq 0$ leaves exactly $6$ nonsingular maps:

- The identity matrix $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ gives coefficients $(0, 0, 0)$ (vacuous `.empty` tautology);
- The translation matrix $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ gives $(0, 0, -1)$, i.e., $-1 = 0$ (contradictory `.dead` lockup);
- The swap $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ and the lower triangular matrix $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ yield square discriminants $\Delta \in \{0, 4\}$ (rational `.collapse` into trivial integer or repeated roots);
- **Exclusively the two golden matrices**—$\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ ($x = 1 + 1/x$, polynomial $x^2 - x - 1 = 0$) and $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$ ($x = 1/(x + 1)$, polynomial $x^2 + x - 1 = 0$)—achieve the non-square prime discriminant $\Delta = (\pm 1)^2 + 4\times 1\times 1 = 5$, anchoring self-reference in the non-collapsing golden irrational manifold (`.live`)!

The two frozen Lean 4 kernel theorems below lock both the general diagonal fixed-point identity and this exact fourfold fate classification over `Fin 2`:

::: {.theorem #thm-ch39-self-application-four-fates-and-diagonal-identity title="Diagonal Self-Application Landing Fixed-Point Identity and Fourfold Fate Classification of Binary Fractional Maps" lean="D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates"}
Across the frozen diagonal-escape and self-application-fate modules of `trureturing`, the following two theorems on self-referential closure hold simultaneously:

1. **Exact Fixed-Point Identity for Diagonal Landing** ([`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)): Let $A, Y$ be arbitrary types, let $f : Y \to Y$ be an endomap, and let $g : A \to A \to Y$ be a two-argument self-application listing with twisted diagonal $\operatorname{diagonal}(f, g) := (a \mapsto f(g(a, a))) : A \to Y$. Whenever row $a_0 \in A$ coincides with $\operatorname{diagonal}(f, g)$, its diagonal entry is an exact fixed point of $f$:

   $$
   g(a_0) = \operatorname{diagonal}(f, g) \;\Longrightarrow\; f\bigl(g(a_0, a_0)\bigr) = g(a_0, a_0);
   $$

2. **Unique Fourfold Fate Partition and Golden $\varphi$-Family Criterion on `Fin 2`** ([`self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates)): For a binary fractional map $m = \langle a, b, c, d\rangle : \mathrm{BinaryFractionalMap}$ ($a, b, c, d \in \operatorname{Fin} 2$), define $\operatorname{determinant}(m) := a d - b c \in \mathbb{Z}$, $\operatorname{Nondegenerate}(m) := (\operatorname{determinant}(m) \neq 0)$, $\operatorname{fixedCoefficients}(m) := (c, d - a, -b) \in \mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}$, and $\operatorname{discriminant}(m) := (d - a)^2 + 4 b c \in \mathbb{Z}$. On the four-valued type $\mathrm{SelfApplicationFate} = \{\mathrm{.empty}, \mathrm{.dead}, \mathrm{.collapse}, \mathrm{.live}\}$ define $\operatorname{HasFate}(m, \cdot)$ (`.empty` for $(0,0,0)$, `.dead` for $(0,0,-1)$, `.collapse` for $(\Delta = 0 \lor \Delta = 4)$ outside $(0,0,0)$ and $(0,0,-1)$, and `.live` for $\Delta = 5$), and set $\operatorname{IsPhiFamily}(m) := (a = 1 \land b = 1 \land c = 1 \land d = 0) \lor (a = 0 \land b = 1 \land c = 1 \land d = 1)$. Then every $m$ satisfying $\operatorname{Nondegenerate}(m)$ obeys:

   $$
   \bigl(\exists!\,\mathrm{fate} : \mathrm{SelfApplicationFate},\; \operatorname{HasFate}(m, \mathrm{fate})\bigr) \;\land\; \bigl(\operatorname{HasFate}(m, \mathrm{.live}) \iff \operatorname{IsPhiFamily}(m)\bigr)
   $$

   $$
   \begin{aligned}
   &\land\; \Bigl(\operatorname{HasFate}(m, \mathrm{.live}) \to \operatorname{fixedCoefficients}(m) = (1, -1, -1) \\
    &\quad \lor \operatorname{fixedCoefficients}(m) = (1, 1, -1)\Bigr) \\
    &\;\land\; \Bigl(\operatorname{HasFate}(m, \mathrm{.live}) \to \operatorname{discriminant}(m) = 1^2 + 4\Bigr).
   \end{aligned}
   $$
:::

::: proof
For Conjunct 1, evaluating $h : g(a_0) = \operatorname{diagonal}(f, g)$ pointwise at $a_0$, unfolding $\operatorname{diagonal}(f, g)(a_0) = f(g(a_0, a_0))$, and taking symmetry yields $f(g(a_0, a_0)) = g(a_0, a_0)$. For Conjunct 2, exhaustive case analysis over $a, b, c, d \in \operatorname{Fin} 2$ discharges all $10$ singular tuples by direct determinant evaluation and verifies by decidable arithmetic on the $6$ nonsingular tuples that each satisfies a unique `SelfApplicationFate` predicate, with `.live` ($\operatorname{discriminant}(m) = 5$) holding if and only if `IsPhiFamily m`, where $\operatorname{fixedCoefficients}(m) \in \{(1, -1, -1), (1, 1, -1)\}$ and $\operatorname{discriminant}(m) = 1^2 + 4 = 5$. The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch39-four-fates"}
**Of the sixteen binary self-maps, only two live.** The four rows of four are all $16$ matrices $m = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with entries $0$ or $1$: the $10$ in grey dashed frames have determinant zero; the $6$ framed in ink are non-degenerate and each names its fate—the identity is `.empty`, $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ is `.dead`, and the two with discriminant $\Delta = 4$ and $\Delta = 0$ are `.collapse`; the two in cyan frames are `.live`, with $\Delta = 5$: $x = 1 + 1/x$ and $x = 1/(x + 1)$ (item 2 of [@thm-ch39-self-application-four-fates-and-diagonal-identity]).
:::

Exactly two of the six nondegenerate matrices live. Is that an accident of counting, or is there a reason? And if the entry $2$ is allowed as well, is the golden family still the only way to live?

::: {.remark #rem-ch38-live-digit-matrices title="Why Exactly Two Live, and Which Primes Recognize a Living Matrix (Derived by Hand)"}
**Derived by hand.** Let $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ have nonnegative integer entries, and let $\Delta = (d - a)^2 + 4bc$. We say that $M$ **lives** if $\Delta$ is not a perfect square. Both fixed points of the map $x \mapsto \frac{ax + b}{cx + d}$ are then irrational. For entries $0$ and $1$, living means $\Delta = 5$, in agreement with `.live`. Let $q$ be a prime and $\mathbb{F}_q$ the field with $q$ elements. We say that $q$ **recognizes** $M$ if its characteristic polynomial $x^2 - (a + d)x + (ad - bc)$, whose discriminant is again $\Delta$, has no root in $\mathbb{F}_q$.

1. **The four fates are permutations of three points.** There are six nondegenerate matrices with entries $0$ and $1$. Read modulo $2$, they act on the three points $\infty, 0, 1$ and give each of the six permutations of these points exactly once. The identity permutation is `.empty`. Each of the three transpositions leaves one point in place: the one that keeps $\infty$ is `.dead` (the only fixed point of $x + 1$ is $\infty$, so the equation has no finite solution), and the ones that keep $0$ and $1$ are both `.collapse`. The two three-cycles leave no point in place, and they are `.live`.
2. **Can one prime recognize every living matrix?** A matrix recognized by a prime always lives. For entries in $\{0, 1\}$, $q$ recognizes every living matrix if and only if $q \equiv \pm 2 \pmod 5$, that is, $q = 2, 3, 7, 13, 17, 23, \dots$. For entries in $\{0, 1, 2\}$, it does so if and only if $q$ is odd and none of $2, 3, 5, 17$ is a square modulo $q$. The least such prime is $163$. There are infinitely many, because the condition depends only on the remainder of $q$ modulo $2040 = 8 \cdot 3 \cdot 5 \cdot 17$, and by Dirichlet's theorem on primes in arithmetic progressions infinitely many primes leave the same remainder $163$ (literature result, see Chapter 16 of the book cited in item 3). For entries in $\{0, 1, \dots, n - 1\}$ with $n \ge 4$, no prime recognizes every living matrix.
3. **One matrix at a time, recognition always succeeds.** Every living matrix is recognized by infinitely many primes. This amounts to the known fact that an integer that is not a square is a quadratic nonresidue modulo infinitely many primes, see K. Ireland and M. Rosen (*A Classical Introduction to Modern Number Theory*, 2nd ed., Springer, 1990, Chapter 5, Section 2, [doi:10.1007/978-1-4757-2103-4](https://doi.org/10.1007/978-1-4757-2103-4)).
:::

Item 1 can be walked through by hand. Modulo $2$, the map $x \mapsto 1 + \frac{1}{x}$ sends $\infty$ to $1$, $1$ to $2 \equiv 0$, and $0$ to $\infty$. No point stays where it is. A rational fixed point remains a fixed point modulo $2$, so the two three-cycles must live. The other four matrices have $a = d$, so $\Delta = 4bc$ is $0$ or $4$, and none of them lives. That each permutation occurs exactly once depends on the entries being $0$ and $1$: the determinant can only be $0$ or $\pm 1$, so nonzero and odd mean the same.

Once the entry $2$ is allowed, the golden family is no longer alone. The living matrices then have the five discriminants $5, 8, 12, 17, 20$. For example, $x \mapsto 2 + \frac{1}{x}$ has $\Delta = 8$ and the fixed points $1 \pm \sqrt{2}$. The prime $2$ does not recognize it: the characteristic polynomial $x^2 - 2x - 1$ has the root $1$ modulo $2$. An odd prime $q$ recognizes $M$ exactly when $\Delta$ is not a square modulo $q$. After factors of $4$ are removed, the five discriminants leave precisely the numbers $2, 3, 5, 17$ of item 2. With the entry $3$ as well, $x \mapsto \frac{3}{2x}$ adds $\Delta = 24$, and none of $2, 3, 6$ may be a square modulo $q$. But the product of two nonsquares modulo $q$ is always a square, so no odd prime can manage it either.

So "golden alone" is a fact about entries $0$ and $1$. For entries $-1, 0, 1$ the silver family lives too, as the classification in [§24.3.1.2](ch24-s03-golden-self-reference.md#sec-ch24-3-1-2-balanced-ternary-classification) shows. These results speak only about integer matrices, and the cosmic meaning attached to them in the next paragraph remains `MODEL`. [Full proof and recomputation](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch39-structure-theorems/digit-matrices-without-rational-fixed-points.md)

[@thm-ch39-self-application-four-fates-and-diagonal-identity] delivers a stark algebraic verdict on how a substrate-free cosmos sustains itself (`MODEL` (interpretive model)): once external Point $C$ is removed, a binary self-referential system (coefficients in $\{0, 1\}$) that avoids vacuous tautology (`.empty`), paradoxical deadlock (`.dead`), and rational degeneracy (`.collapse`) has **one and only one** living channel (`.live`)—the golden $\varphi$-family of discriminant $\Delta = 5$! Golden proportion pervades our cut-and-project ontology not as an ornamental flourish, but because **golden self-reference is the sole binary recursion in this $\{0, 1\}$ table capable of holding itself aloft in mid-air with zero dead substrate beneath it**.

---
