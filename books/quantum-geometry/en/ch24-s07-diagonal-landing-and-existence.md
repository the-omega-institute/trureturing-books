# 24.7 Where the Chase Stops: A Diagonal Landing Is a Fixed Point, and Existence Without Contraction {#sec-ch24-7}

The chapter opened with a question: how can the chase of "spheres beyond spheres" from [Chapter 21](ch21-diagonalization-and-escape.md) ever come to a halt? The preceding sections answered one special case by contraction ($\cos$ squeezes the interval smaller and smaller) and another by enumeration ($1 + 1/x$ and its conjugate $1/(1+x)$ are the only two live binary fractional maps). The general self-referential reading of $\psi = \psi(\psi)$ requires an explicit premise: **if a listing captures its twisted diagonal, the self-application value at the landing address is a fixed point of the twist**. This conditional statement, independent of any particular function, is the Lean lemma below.

The setting has only three ingredients: a set of addresses $A$, a set of values $Y$, and a **listing** $g : A \to A \to Y$, which assigns to each address $a$ a row $g\ a : A \to Y$. Take in addition a **twist** $f : Y \to Y$. Twisting the diagonal $a \mapsto g\ a\ a$ of the listing pointwise yields a new row $a \mapsto f(g\ a\ a)$. Every escape phenomenon of Chapter 21 comes from one question: is this twisted diagonal one of the rows already in the listing?

::: {.definition #def-twisted-diagonal-escape title="Twisted Diagonal and Escape" lean="D5/S0/Diagonal/EscapeCount.diagonal D5/S0/Diagonal/EscapeCount.IsEscaped"}
Let $A$ and $Y$ be arbitrary types, $f : Y \to Y$, and $g : A \to A \to Y$.

1. The **twisted diagonal** [`diagonal`](lean:D5/S0/Diagonal/EscapeCount.diagonal) $f\ g : A \to Y$ is defined as $a \mapsto f(g\ a\ a)$;
2. The listing $g$ is **escaped** by $f$ ([`IsEscaped`](lean:D5/S0/Diagonal/EscapeCount.IsEscaped) $f\ g$) if $\operatorname{diagonal} f\ g \notin \operatorname{Set.range} g$, that is, if no address $a$ satisfies $g\ a = \operatorname{diagonal} f\ g$.
:::

When a listing is not escaped, some row $g\ a_0$ equals the twisted diagonal. Below we say that the listing **captures** its own twisted diagonal, and we call $a_0$ the **landing address**.

::: {.lemma #lem-diagonal-landing-fixed title="The Self-Application Value at a Diagonal Landing Is a Fixed Point of the Twist" lean="D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed"}
Let $f : Y \to Y$, $g : A \to A \to Y$, and $a_0 \in A$. If

$$
g\ a_0 \;=\; \operatorname{diagonal} f\ g,
$$

then

$$
f(g\ a_0\ a_0) \;=\; g\ a_0\ a_0 .
$$
:::

::: proof
Evaluating the functional equality $g\ a_0 = \operatorname{diagonal} f\ g$ at $a_0$ yields $g\ a_0\ a_0 = f(g\ a_0\ a_0)$ directly. The full proof is checked by the Lean kernel.
:::

The proof is one line long, yet it is the skeleton of $\psi = \psi(\psi)$. Write $\psi := g\ a_0$; it is a row of the listing, itself a function on addresses. Read the address $a_0$ as the name $\ulcorner\psi\urcorner$ of this very row. Then $g\ a_0\ a_0 = \psi(\ulcorner\psi\urcorner)$ is "$\psi$ applied to its own name", and [@lem-diagonal-landing-fixed] states that

$$
f\bigl(\psi(\ulcorner\psi\urcorner)\bigr) \;=\; \psi(\ulcorner\psi\urcorner).
$$

The twist $f$ cannot move this value. The $\psi = \psi(\psi)$ of the book's title is the aphoristic form of this lemma: the row captured by its own listing takes, at its own name, a value that the twist leaves invariant.

The full picture of escape and capture is given by the next theorem. Note that it imposes no finiteness requirement on $A$ or $Y$.

::: {.theorem #thm-self-application-fragment-package title="The Self-Application Fragment: Diagonal Formula, Characterization of Escape, Universal Escape for Fixed-Point-Free Twists, and Necessity of the Hypothesis" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
Let $A$ and $Y$ be arbitrary types, $f : Y \to Y$, and $g : A \to A \to Y$. All four of the following hold:

1. For every $a \in A$: $\operatorname{diagonal} f\ g\ a = f(g\ a\ a)$;
2. $\operatorname{IsEscaped} f\ g \iff \operatorname{diagonal} f\ g \notin \operatorname{Set.range} g$;
3. If $f$ has no fixed point ($f(y) \neq y$ for every $y \in Y$), then $\operatorname{IsEscaped} f\ h$ for every listing $h : A \to A \to Y$;
4. There exist $f_0 : \mathrm{Bool} \to \mathrm{Bool}$ and $g_0 : \mathrm{Unit} \to \mathrm{Unit} \to \mathrm{Bool}$ such that $\neg\operatorname{IsEscaped} f_0\ g_0$.
:::

::: proof
The first two claims hold directly by unfolding the definitions. For claim 3, if a listing $h$ captured its twisted diagonal, [@lem-diagonal-landing-fixed] would produce a fixed point of $f$, contradicting fixed-point-freeness. For claim 4, taking $f_0$ to be the identity and $g_0$ to be constantly $\mathrm{true}$ gives a listing whose twisted diagonal is its sole row. The full proof is checked by the Lean kernel.
:::

Claim 3 of [@thm-self-application-fragment-package] is the skeleton of Cantor's diagonal argument, the same mechanism that lies behind [@thm-complete-diagonal-not-continuous] of Chapter 21 (stated there in the framework of surjective decoder catalogs); claim 4 shows that the hypothesis "no fixed point" cannot be dropped. Placing claim 3 next to [@lem-diagonal-landing-fixed] answers the opening question of this chapter:

- when the twist has no fixed point, the chase never stops, and every listing is escaped;
- once the chase stops, the value that the stopping row takes at its own address is a fixed point of the twist.

Conversely, as soon as the twist $f$ has a fixed point $y^*$ and $A$ is nonempty, the listing that is constantly $y^*$ captures its own twisted diagonal (this step is a manual verification by direct substitution). Take $f = \cos$ and $Y = \mathbb{R}$: for any real-valued listing that captures its own cosine-twisted diagonal, the self-application value at the landing address satisfies the cosine fixed-point equation $\cos y = y$ (for its classical real-analytic properties, see [@rem-banach-dottie-hairy-ball-literature]).

In the finite case, the shares of escape and capture can be counted exactly.

::: {.proposition #prop-escaped-listing-card title="Exact Count of Escaped Finite Listings" lean="D5/S0/Diagonal/EscapeCount.escaped_listing_card"}
Let $A$ and $Y$ be finite types (`[Fintype A]`, `[Fintype Y]`) and $f : Y \to Y$. The number of listings escaped by $f$ is

$$
\operatorname{Nat.card}\bigl\{\, g : A \to A \to Y \;\big|\; \operatorname{IsEscaped} f\ g \,\bigr\} \;=\; \Bigl(\lvert Y\rvert^{\lvert A\rvert} - \operatorname{Nat.card}\{\, y : Y \mid f(y) = y \,\}\Bigr)^{\lvert A\rvert},
$$

where $\lvert A\rvert = \operatorname{Fintype.card} A$, $\lvert Y\rvert = \operatorname{Fintype.card} Y$, and the subtraction on the right is subtraction of natural numbers.
:::

::: proof
First treat the case of empty $A$, where both sides equal $1$. For nonempty $A$, split a listing into its diagonal $X : A \to Y$ and the remaining entries of each row. With the diagonal $X$ fixed, the escape condition is independent row by row: if $f(X(a)) \neq X(a)$, row $a$ already differs from the twisted diagonal at position $a$, and its remaining $\lvert A\rvert - 1$ entries are free, giving $\lvert Y\rvert^{\lvert A\rvert - 1}$ choices; if $X(a)$ is a fixed point of $f$, the single choice in which the remaining entries all coincide with the twisted diagonal must be excluded, giving $\lvert Y\rvert^{\lvert A\rvert - 1} - 1$ choices. Summing over all values of $X(a)$, each row contributes $\lvert Y\rvert^{\lvert A\rvert} - k$, where $k$ is the number of fixed points of $f$; multiplying over the rows gives the claim. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-three-by-three-capture-escape title="Capture and Escape on a 3×3 Listing: One Table, Two Twists"}
Take $A = Y = \{0, 1, 2\}$ and the listing $g$ with rows

$$
g\ 0 = (0, 1, 2), \qquad g\ 1 = (1, 2, 2), \qquad g\ 2 = (2, 2, 2),
$$

whose diagonal is $(g\ 0\ 0,\ g\ 1\ 1,\ g\ 2\ 2) = (0, 2, 2)$.

**A twist with a fixed point.** Take $f_1 : 0 \mapsto 1,\ 1 \mapsto 2,\ 2 \mapsto 2$, with the unique fixed point $2$. The twisted diagonal is $(f_1(0), f_1(2), f_1(2)) = (1, 2, 2) = g\ 1$: the listing captures its own twisted diagonal at the landing address $a_0 = 1$. The self-application value there, $g\ 1\ 1 = 2$, is exactly the fixed point of $f_1$, in agreement with [@lem-diagonal-landing-fixed].

**A twist without fixed points.** Take the cycle $f_2 : 0 \mapsto 1,\ 1 \mapsto 2,\ 2 \mapsto 0$. The twisted diagonal is $(f_2(0), f_2(2), f_2(2)) = (1, 0, 0)$, which differs from $g\ 0$, $g\ 1$, $g\ 2$ at positions $0, 1, 2$ respectively and is therefore not a row: the listing is escaped, in agreement with claim 3 of [@thm-self-application-fragment-package].

**Counting.** For $\lvert A\rvert = \lvert Y\rvert = 3$ there are $3^9 = 19683$ listings in total. By [@prop-escaped-listing-card]: for $f_2$ (no fixed point) the escaped ones number $(27 - 0)^3 = 19683$, that is, all of them; for $f_1$ (one fixed point) $(27 - 1)^3 = 17576$ are escaped and $19683 - 17576 = 2107$ are captured, about $10.7\%$; for the identity (three fixed points) $(27 - 3)^3 = 13824$ are escaped. All three numbers were confirmed by exhaustive enumeration of the $19683$ listings.
:::

::: {.figure src="ch24-diagonal-landing"}
**One table, two twists: one lands back in the table, the other escapes it.** Both panels show the listing $g$ of the example above, with the three diagonal cells outlined and the twisted diagonal underneath. Left, with $f_1$: the twisted diagonal $(1, 2, 2)$ is exactly row $1$ (cyan), and the circled value $2$ at the landing spot is the fixed point of $f_1$ ([@lem-diagonal-landing-fixed]). Right, with the fixed-point-free cycle $f_2$: the twisted diagonal $(1, 0, 0)$, in magenta, differs from every row at that row's diagonal cell (crossed), so it is no row at all (claim 3 of [@thm-self-application-fragment-package]).
:::

The diagonal mechanism shows that the place where the chase stops must be a fixed point, but it does not guarantee that the twist has one. Where does existence come from? Section 24.4 used contraction. There is an entirely different route that needs no contraction constant at all, only continuity and a stage without holes.

::: {.theorem #thm-brouwer-standard-simplex title="Brouwer's Fixed-Point Theorem on the Standard Simplex" lean="D5/S3/Geometry/FixedPoint/Brouwer.Brouwer"}
Let $n$ be a positive natural number (`n : ℕ+`) and let $\Delta = \operatorname{stdSimplex}\ \mathbb{R}\ (\operatorname{Fin} n)$ be the standard simplex, the set of all functions $x : \operatorname{Fin} n \to \mathbb{R}$ with $x_i \ge 0$ for every $i$ and $\sum_i x_i = 1$, with the subspace topology. If $f : \Delta \to \Delta$ is continuous (`hf : Continuous f`), then there exists $x \in \Delta$ with

$$
f(x) = x .
$$
:::

::: proof
The proof is combinatorial. For each positive integer $l$, take the lattice points of the simplex whose coordinates have denominator $l$, and give each lattice point $x$ a colour: a coordinate $i$ with $x_i \le f(x)_i$ (such an $i$ exists because the coordinates of both points sum to $1$). A Scarf-type combinatorial lemma provides, for each $l$, a small cluster of lattice points together with a colour set $C$; any two points of the cluster differ by less than $2(n+1)$ in each lattice coordinate, so the diameter of the cluster tends to zero as $l \to \infty$. Only finitely many colour sets are possible, so one may pass to a subsequence along which $C$ is constant; by compactness of the simplex a further subsequence converges to a limit point $z$. At the limit, the coordinates outside $C$ satisfy $z_i = 0$ and the coordinates in $C$ sum to $1$; by continuity of $f$, $f(z)_i \ge z_i$ for every $i \in C$, hence $\sum_{i \in C} f(z)_i \ge 1$. Since the coordinates of $f(z)$ are nonnegative and sum to $1$, $f(z)_i = 0$ outside $C$ and the coordinates agree inside $C$, that is, $f(z) = z$. The full proof is checked by the Lean kernel.
:::

The standard simplex is not an abstract solid: it is the set of all probability distributions over $n$ record outcomes, the place where the diagonal of a density matrix lives after the pinching of [Chapter 4](ch04-decoherence.md). [@thm-brouwer-standard-simplex] therefore says that every continuous update rule for record probabilities has a self-consistent distribution, one that is still itself after the update.

Take $n = 2$; the simplex is the segment $\{(p, 1 - p) \mid p \in [0, 1]\}$. Since $\cos p \in [\cos 1, 1] \subset [0, 1]$ for $p \in [0, 1]$, the map $(p, 1 - p) \mapsto (\cos p, 1 - \cos p)$ is a continuous map of this segment into itself, and [@thm-brouwer-standard-simplex] yields $p \in [0, 1]$ with $\cos p = p$. (Substituting $\cos$ into the theorem is a manual remark of this book, not a frozen declaration.) So the **existence** of the cosine fixed point can be obtained without any contraction; what contraction supplies are two other things: **uniqueness**, and the **rate of convergence** computed in Section 24.5.

The two mechanisms divide the work, and the diagonal adds a third piece. A continuous self-map of the standard simplex has a fixed point; a contraction self-map of a nonempty complete metric space also gives uniqueness and convergence of iteration. If a listing captures its twisted diagonal, the value of the landing row at its own name is fixed by the twist. This last conclusion retains the capture hypothesis and does not guarantee capture for an arbitrary listing.

::: {.film src="sphere-beyond-spheres"}
**Spheres beyond spheres: the diagonal escape and the cosine fixed point (2:31).** The film plays the whole chase through: flipping the diagonal of a list gives a string that escapes the list; in the four-address catalog it splits an old fiber, and raised as a new axis at right angles it turns two pieces into three ([@cor-complete-diagonal-topological-settlement]); seen from outside, the closed shadow circle is an open helix. The chase stops only where a list catches its own twisted diagonal, and there the landing value is a fixed point of the twist ([@lem-diagonal-landing-fixed]); with cosine as the twist, the cobweb from $1$ radian closes in on the one positive solution $\theta^* \approx 0.739$ ([@thm-dottie-rational-inverse-endpoint]).
:::

---

## 24.7.1 Summary of Part VI: From Spheres Beyond Spheres to $\psi = \psi(\psi)$ {#summary-of-part-vi-from-spheres-beyond-spheres-to-ψψψ--ready-to-forge-the-mechanical-canon}

Across the four chapters of Part VI, anchored by Lean-verified theorems alongside explicit literature and open boundaries, mathematical logic, prime spectral theory, Diophantine norm locks, and self-referential fixed points come under one geometric roof:

- **[Chapter 21](ch21-diagonalization-and-escape.md)** proved that any complete decoder catalog yields a relative semantic diagonal that is discontinuous in the latent partition topology, has a nonempty separation deficit, and forces strict observation-topology refinement ([@thm-complete-diagonal-not-continuous]–[@cor-complete-diagonal-topological-settlement]), and established the exponential-series factorial remainder bound and the positive cosine lower bound on finite-record channel recovery error ([@lem-exp-tail-le], [@thm-finite-record-cosine-obstruction]), paired with classical analytic-remainder and hairy-ball remarks ([@rem-lagrange-taylor-remainder-literature], [@rem-hairy-ball-adams-literature]);
- **[Chapter 22](ch22-primes-euler-products-and-zeros.md)** established primes as the orthogonal basis of arithmetic, proving on $\operatorname{Re}(s) > 1$ the residue at $s = 1$, Dirichlet series, Euler product, and their equality ([@lem-riemann-zeta-residue-one]–[@cor-dirichlet-sum-eq-euler-product]) together with torus density of prime-clock phases ([@thm-prime-log-independence], [@thm-torus-power-orbit-closure]), then bridged $\xi$-reflection symmetry, the Cayley critical-line criterion, the Prime Number Theorem with error term, and Robin-inequality violations from off-line zeros ([@thm-xi-reading-entire-reflection]–[@thm-off-line-zero-robin-violation]), while stating the classical Riemann Hypothesis and Dirichlet GRH as frozen theorems ([@conj-riemann-hypothesis]) and placing the open boundary at ERH for general number fields and the Grand RH for automorphic $L$-functions;
- **[Chapter 23](ch23-diophantine-definability.md)** linked Pythagorean Pell seams, silver-slope best approximation, prime duality, elliptic-curve tori, and quadratic norm–trace projections, proving Eisenstein shear invariance ($\Delta = -3$) and the Golden Pell trace–norm identity ($\Delta = +5$) ([@thm-qform-eq-eisnorm]–[@prop-pell-form-eq-four-mul-norm]) while delineating first-order definability over $\mathbb{Q}$ from the open existential problem $\mathrm{H10}(\mathbb{Q})$ ([@rem-diophantine-z-in-q-literature]);
- **[Chapter 24](ch24-cosine-fixed-points-and-self-reference.md)** proved finite contracting set stabilization ([@thm-finite-contracting-updates-stabilize]), context-relative interpretation fixed points and contextual non-uniqueness ([@lem-conceptual-equivalence-stability-fixed-point], [@prop-context-parameters-distinct-fixed-points]), the four fates of binary fractional maps and uniqueness of the golden fixed point ([@cor-golden-fixed-point-unique], [@thm-self-application-four-fates], [@lem-golden-inverse-branch-fixed-point], [@prop-pentagon-golden-cosines]), global convergence and the asymptotic error ratio of cosine iteration ([@thm-dottie-iterate-tendsto]), irrational-rotation equidistribution ([@lem-irrational-rotation-equidistribution]), the rational inverse-series endpoint and arcsine binomial kernel ([@thm-dottie-rational-inverse-endpoint], [@lem-arcsin-binomial-kernel]), and diagonal landing as a fixed point, finite escape counting, and Brouwer's theorem on the standard simplex ([@lem-diagonal-landing-fixed]–[@thm-brouwer-standard-simplex]), converging — alongside classical transcendence remarks and Schanuel's conjecture ([@rem-banach-dottie-hairy-ball-literature], [@conj-schanuel-dottie]) — onto $\cos\theta^* = \theta^*$ and $\psi = \psi(\psi)$.

With Parts I–VI carrying us from pairwise comparison to the self-referential origin, we now enter **Part VII (*Foundations*, [Chapter 25](ch29-timeless-causality-and-gram-space.md)–[Chapter 28](ch32-unified-field-and-meta-unification.md))**, establishing timeless Gram causality, the field-versus-line complexity horizon, five-tier fairness, and the zero-background comparison axiom; **Parts VIII–X**, the **Coda**, and the executable geometric engines and frozen-kernel tour in [**Forge and Sanctuary**](sanctuary.md) complete the monograph from there.

::: {.viz src="dottie-fibonacci-spirals" height="580"}
**Dottie and Fibonacci Twin Spirals: full interactive lab.** Three scenes share one step rail $k = 0 \dots 20$: Twin ($\cos\theta$, $1/(1+x)$, or both overlaid, with draggable start $x_0$), Squares (whole path or follow-and-zoom), and Angle (inward-radial tangent angles and additive vs. Pythagorean conservation). Global cosine convergence is formalized in [@thm-dottie-iterate-tendsto], derivatives, inward-radial tangent angles, and conservation laws are literature results ([@rem-dottie-fibonacci-spiral-literature]), Clifford turns, continuous logarithmic-spiral interpolation, and dual-spiral roles are this book's geometric model, and green badges mark the five frozen Lean theorems.
:::
