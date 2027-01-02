# Appendix H Finite-Horizon Observers, Prediction Depth, Solenoid Memory, and History Ledgers {#sec-appendix-h}

Across [Chapter 35](ch36-hyperbolic-steps-and-quotienting-reincarnation.md) (especially generator quotienting, logarithmic-charge conservation [@thm-solenoid-log-charge], and unit-modulus characterization [@thm-solenoid-zero-charge] in [Section 35.4](ch36-s03-quotienting-generators.md), together with the golden projective-defect multiplier [@thm-golden-projective-multiplier] in [Section 35.5](ch36-s04-padic-table-expansion.md)), [Section 36.6](ch38-s05-escape-ledger-and-entropy.md) (the observer escape ledger [@thm-ch38-escape-pairs-and-structural-novelty], the readout–permutation update commutator [@thm-observer-read-update-commutator], and modular recovery uniqueness for bounded integer power traces [@thm-bounded-power-trace-crt]), and the [Coda](coda.md), three seemingly distinct threads—geometry, arithmetic, and information—repeatedly converge on the same structural tension: **When an observer inspects the world only through a coarse readout window, how much internal structure is locked down by finite-horizon future observations, what deeper fiber phases remain invisible beneath identical visible projections, and how does adjoining a history ledger strictly contract the indistinguishable kernel?**

This appendix distills that tension into a single transparent algebraic question: *Given a carrier state type $X$, a deterministic update map $F : X \to X$, and a coarse readout $q : X \to B$, how does the head of the complete future itinerary recover the current readout unconditionally, how does the finite-horizon equivalence kernel stabilize at a precisely defined completion depth on finite state spaces, how does every memory map $r : X \to M$ supporting readout and update factorization map uniquely from its actual range to the minimal predictive completion quotient, how do equal-projection lifts on the universal solenoid form an additive hidden-fiber transition cocycle, and how does intersecting a public readout kernel with an additive history-ledger kernel govern hidden-state recovery?*

Following the strict three-tier epistemic contract of [Appendix E](appendix-e.md) (verification boundaries in [Appendix C](appendix-c.md)), all five flagship theorems below correspond directly to kernel-checked Lean 4 theorems at the pinned commit. Companion finite-state hand calculations and the five-step unified instantiation on the universal solenoid in Section H.6 are explicitly labeled as **manual derivations**; conceptual bridges across modules are never misrepresented as automatic implications without explicit maps, nor are algebraic kernel inclusions inflated into thermodynamic arrows of time or algorithmic complexity bounds.

Sections H.7 to H.11 add five manually derived technical proofs, serving in turn [Section 38.5](ch39-s13-single-cosmic-field-and-indra-net.md), [Section 38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md), [Section 39.20](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md), [Section 38.2](ch39-s02-relations-as-entities.md) and [Section 39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md); they are not among the five Lean theorems above.

---

## H.1 Head of the Complete Future Itinerary and Current-Readout Recovery {#sec-appendix-h-1}

Begin at the most elementary step: at $n = 0$ the system occupies an underlying state $x \in X$; iterating the deterministic update $F : X \to X$ carries $x$ to $F^{[n]}(x)$ while the observer sees only the coarse output $q\bigl(F^{[n]}(x)\bigr) \in B$. Define the **complete future itinerary** and **itinerary head** by

$$
\operatorname{completeItinerary}(F, q)(x) \;:=\; \bigl(n \mapsto q\bigl(F^{[n]}(x)\bigr)\bigr) \in B^{\mathbb{N}}, \qquad
\operatorname{itineraryHead}(u) \;:=\; u(0) \quad (u : \mathbb{N} \to B).
$$

A two-state flip calculation fixes both the identity and its boundary (manual derivation): on $X = \{0, 1\}$ with $F(0) = 1,\, F(1) = 0$, the identity readout $q = \mathrm{id}_X$ sends $0 \mapsto (0, 1, 0, 1, \dots)$ and $1 \mapsto (1, 0, 1, 0, \dots)$, whose $0$-th entry recovers $q(0) = 0$ and $q(1) = 1$; under the constant readout $q_0 \equiv 0$, both trajectories collapse to $(0, 0, 0, \dots)$, so taking the head still recovers $q_0(x) = 0$ identically yet **never** recovers the underlying state $x$. Theorem [`recover_current_readout`](lean:D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout) establishes this universal composition identity for arbitrary types:

::: {.theorem #thm-apph-current-readout title="Current Readout from the Complete Itinerary" lean="D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout"}
Let $X$ and $B$ be arbitrary types, let $F : X \to X$ be an update map, and let $q : X \to B$ be a readout map. Then the functional composition identity holds:

$$
q \;=\; \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q).
$$
:::

::: proof
Evaluating the right-hand side at any $x \in X$ yields $\operatorname{completeItinerary}(F, q)(x)(0) = q\bigl(F^{[0]}(x)\bigr) = q(x)$, since the zero-fold iterate $F^{[0]}$ is the identity map on $X$. The full proof is checked by the Lean kernel.
:::

Epistemic boundary: [@thm-apph-current-readout] holds for arbitrary types $X$ and $B$ with neither noise nor statistical estimation. It proves that the complete-itinerary kernel refines the instantaneous readout kernel, $\ker(\operatorname{completeItinerary}(F, q)) \le \ker(q)$, and must never be inverted into the claim that $q(x)$ alone recovers the future itinerary or internal state $x$.

---

## H.2 Finite-State Prediction Horizons and Stabilization at Completion Depth {#sec-appendix-h-2}

Because a single snapshot at $n = 0$ generally merges states whose futures eventually diverge, an observer naturally looks $m$ steps ahead. When the state space is finite, must the observer inspect infinitely many future steps to separate every pair of predictively distinguishable states, or does the finite-horizon partition freeze at a finite depth?

A three-state delay chain reveals the exact mechanism by hand (manual derivation). Take $Y = \{0, 1, 2\}$ with deterministic update $\tau : Y \to Y$ and binary readout $q : Y \to \{0, 1\}$ defined by

$$
\tau(0) = 1, \quad \tau(1) = 2, \quad \tau(2) = 2; \qquad q(0) = 0, \quad q(1) = 0, \quad q(2) = 1.
$$

Writing out the complete future readout trajectories of the three states gives

$$
\begin{aligned}
\operatorname{completeItinerary}(\tau, q)(0) &= (0, 0, 1, 1, 1, \dots), \\
\operatorname{completeItinerary}(\tau, q)(1) &= (0, 1, 1, 1, 1, \dots), \\
\operatorname{completeItinerary}(\tau, q)(2) &= (1, 1, 1, 1, 1, \dots).
\end{aligned}
$$

Compare the equivalence partitions induced at horizons $m = 0$ and $m = 1$:

1. **Zero-step horizon ($m = 0$, inspecting $k = 0$ only, i.e., $1$ sample)**: The readout words are $(0)$, $(0)$, and $(1)$. State $2$ is already separated from $\{0, 1\}$, whereas states $0$ and $1$ both output $0$ and remain glued together in the ambiguous fiber $\{0, 1\}$;
2. **One-step horizon ($m = 1$, inspecting $k \in \{0, 1\}$, i.e., $m + 1 = 2$ samples)**: The readout prefixes become $(0, 0)$, $(0, 1)$, and $(1, 1)$. States $0$ and $1$ split apart at $k = 1$ ($\tau(0) = 1$ still reads $0$, while $\tau(1) = 2$ reads $1$), refining the partition into the three singletons $\{\{0\}, \{1\}, \{2\}\}$—already identical to the infinite-itinerary kernel! Extending the horizon to any $m \ge 1$ produces no further refinement.

To state the general theorem faithfully, we fix four objects:

- **Finite-horizon readout word**: For arbitrary types $Y, O$, maps $\tau : Y \to Y$ and $q : Y \to O$, and horizon index $m \in \mathbb{N}$,

  $$
  \operatorname{futureReadoutWord}(\tau, q, m)(y) \;:=\; \bigl(k \mapsto q\bigl(\tau^{[k]}(y)\bigr)\bigr) \quad (0 \le k \le m).
  $$

  Note carefully that $0 \le k \le m$ collects **$m + 1$ readout samples** ($m = 0$ corresponds to the single current readout);
- **Finite-horizon equivalence kernel**: Defined as the equivalence relation $\operatorname{finiteHorizonKernel}(\tau, q, m) := \ker\bigl(\operatorname{futureReadoutWord}(\tau, q, m)\bigr)$ on $Y$;
- **Pairwise distinguishing time**: Using classical choice, for each pair $(y, y') \in Y \times Y$ whose complete itineraries differ at some step, select a distinguishing time $\operatorname{distinguishingTime}(\tau, q, y, y') \in \mathbb{N}$ (nonconstructive choice, not necessarily the minimal step); otherwise set it to $0$;
- **Completion depth**: When $Y$ is finite, take the maximum over all ordered pairs in $Y \times Y$:

  $$
  \operatorname{completionDepth}(\tau, q) \;:=\; \max_{(y, y') \in Y \times Y} \operatorname{distinguishingTime}(\tau, q, y, y').
  $$

Theorem [`finite_horizon_stabilizes_at_completionDepth`](lean:D5/S3/ObserverMemory/RefinementClosure/FiniteHorizonKernelRecurrence.finite_horizon_stabilizes_at_completionDepth) proves that on any finite state space, the finite-horizon kernel at completion depth equals the full infinite-itinerary kernel:

::: {.theorem #thm-apph-finite-horizon-stability title="Finite-State Prediction-Horizon Stabilization" lean="D5/S3/ObserverMemory/RefinementClosure/FiniteHorizonKernelRecurrence.finite_horizon_stabilizes_at_completionDepth"}
Let $Y$ be a finite type and $O$ an arbitrary type, let $\tau : Y \to Y$ be an update map, and let $q : Y \to O$ be a readout map. Then, as equivalence relations on $Y$,

$$
\operatorname{finiteHorizonKernel}\bigl(\tau, q, \operatorname{completionDepth}(\tau, q)\bigr) \;=\; \ker\bigl(\operatorname{completeItinerary}(\tau, q)\bigr).
$$
:::

::: proof
Equal complete itineraries trivially agree on all indices $0 \le k \le D := \operatorname{completionDepth}(\tau, q)$. Conversely, suppose $y, y' \in Y$ have identical readout words through horizon $D$ yet distinct complete itineraries. Then their chosen distinguishing witness $t_* := \operatorname{distinguishingTime}(\tau, q, y, y')$ satisfies $q(\tau^{[t_*]}(y)) \neq q(\tau^{[t_*]}(y'))$; by finiteness of $Y$ and the definition of $D$, $t_* \le D$, contradicting equality on $0 \le k \le D$. The full proof is checked by the Lean kernel.
:::

Finiteness caveat: finiteness of $Y$ is strictly indispensable. On the countably infinite countdown chain $Y = \mathbb{N}$ with $\tau(0) = 0$, $\tau(n + 1) = n$, and zero-detector readout $q(0) = 1$, $q(n + 1) = 0$ (manual derivation), state $n$ first outputs $1$ at step $n$; for any fixed finite horizon $m \in \mathbb{N}$, states $m + 1$ and $m + 2$ share the all-zero word $(0, 0, \dots, 0)$ across $0 \le k \le m$, so no finite horizon ever stabilizes to the infinite-itinerary kernel. Likewise, completion depth is defined nonconstructively via classical choice and carries neither probabilistic/entropic hypotheses nor any physical clock-time bound.

---

## H.3 Universal Factorization into the Predictive Completion Quotient {#sec-appendix-h-3}

Returning to an arbitrary (not necessarily finite) state carrier $X$: whenever two states $x, x' \in X$ generate identical infinite readout sequences $\operatorname{completeItinerary}(F, q)(x) = \operatorname{completeItinerary}(F, q)(x')$, distinguishing between $x$ and $x'$ adds zero predictive power for future readouts. Quotienting $X$ by complete-itinerary equivalence yields the **predictive completion quotient** together with its canonical projection:

$$
\operatorname{CompletedState}(F, q) \;:=\; X / \ker\bigl(\operatorname{completeItinerary}(F, q)\bigr), \qquad
\operatorname{completionProjection}(F, q) : X \to \operatorname{CompletedState}(F, q),\quad x \longmapsto [x].
$$

What makes an internal memory map $r : X \to M$ predictively valid? Exactly two algebraic closure conditions: (1) **readout factorization**, requiring a map $\mathrm{factor} : M \to B$ with $q = \mathrm{factor} \circ r$; and (2) **update factorization**, requiring an autonomous memory transition $\mathrm{induced} : M \to M$ with $r \circ F = \mathrm{induced} \circ r$.

To see why the resulting universal map is defined specifically on the actual image $\operatorname{im}(r)$ and why it need **not** be injective when memory is redundant, compare three candidate memories on a four-state carrier (manual derivation). Set $X' = \{0_L, 0_R, 1, 2\}$ with $F'(0_L) = F'(0_R) = 1$, $F'(1) = 2$, $F'(2) = 2$, and $q'(0_L) = q'(0_R) = q'(1) = 0$, $q'(2) = 1$. Since $0_L$ and $0_R$ share the complete itinerary $(0, 0, 1, 1, \dots)$, $\operatorname{CompletedState}(F', q')$ consists of exactly three equivalence classes $[0_L] = [0_R]$, $[1]$, and $[2]$:

1. **Faithful minimal memory**: Take $M_1 = \{s_0, s_1, s_2\}$ with $r_1(0_L) = r_1(0_R) = s_0$, $r_1(1) = s_1$, $r_1(2) = s_2$. Both factorizations hold, and the unique map $\theta_1 : \operatorname{im}(r_1) \to \operatorname{CompletedState}(F', q')$ is a bijection;
2. **Redundant memory with an unreachable codomain label**: Take the five-element codomain $M_2 = \{a_0, b_0, c_1, d_2, u_{\mathrm{idle}}\}$ with $r_2(0_L) = a_0$, $r_2(0_R) = b_0$, $r_2(1) = c_1$, $r_2(2) = d_2$, induced update $a_0, b_0 \mapsto c_1 \mapsto d_2 \mapsto d_2$ and $u_{\mathrm{idle}} \mapsto u_{\mathrm{idle}}$, and readout factor $a_0, b_0, c_1 \mapsto 0$ and $d_2, u_{\mathrm{idle}} \mapsto 1$. Both factorizations hold! Observe two critical subtleties: (i) because $u_{\mathrm{idle}} \notin \operatorname{im}(r_2)$ is never hit by $r_2$, $r_2$ places no constraint on $u_{\mathrm{idle}}$, which is why uniqueness holds on $\operatorname{im}(r_2) = \{a_0, b_0, c_1, d_2\}$ rather than all of $M_2$; (ii) on $\operatorname{im}(r_2)$, $\theta_2(a_0) = \theta_2(b_0) = [0_L]$ is **not injective**, because $r_2$ retains the predictively irrelevant split $a_0 \neq b_0$ that $\theta_2$ collapses onto the minimal quotient;
3. **Invalid over-coarsened memory**: Take $M_3 = \{m_{01}, m_2\}$ with $r_3(0_L) = r_3(0_R) = r_3(1) = m_{01}$ and $r_3(2) = m_2$. Instantaneous readout still factors ($m_{01} \mapsto 0,\, m_2 \mapsto 1$), but $r_3(F'(0_L)) = r_3(1) = m_{01} \neq m_2 = r_3(2) = r_3(F'(1))$ violates update factorization. No factorization into $\operatorname{CompletedState}(F', q')$ exists here either, because $r_3(0_L) = r_3(1)$ while the complete itineraries $(0, 0, 1, \dots)$ and $(0, 1, 1, \dots)$ differ; in general such a map exists if and only if $\ker(r) \le \ker(\operatorname{completeItinerary}(F, q))$, for which the two factorizations together are sufficient but not necessary.

Writing $\operatorname{im}(r) := \{m \in M \mid \exists x \in X,\; r(x) = m\}$ and $\tilde{r} : X \to \operatorname{im}(r)$ for the canonical surjection $x \mapsto r(x)$, theorem [`predictive_memory_minimal_quotient`](lean:D5/S3/ObserverMemory/RefinementClosure/PredictiveMemoryMinimalQuotient.predictive_memory_minimal_quotient) establishes the universal property of the predictive completion quotient:

::: {.theorem #thm-apph-predictive-minimal-quotient title="Minimal Memory Factor of the Predictive Completion Quotient" lean="D5/S3/ObserverMemory/RefinementClosure/PredictiveMemoryMinimalQuotient.predictive_memory_minimal_quotient"}
Let $X, B, M$ be arbitrary types, let $F : X \to X$ be an update map, let $q : X \to B$ be a readout map, and let $r : X \to M$ be a memory map satisfying:

1. **Readout factorization**: there exists $\mathrm{factor} : M \to B$ such that $q = \mathrm{factor} \circ r$;
2. **Update factorization**: there exists $\mathrm{induced} : M \to M$ such that $r \circ F = \mathrm{induced} \circ r$.

Then there exists a **unique** map $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$ such that

$$
\operatorname{completionProjection}(F, q) \;=\; \theta \circ \tilde{r}.
$$
:::

::: proof
Induction on $n \in \mathbb{N}$ using update factorization gives $r(F^{[n]}(x)) = \mathrm{induced}^{[n]}(r(x))$, and post-composing with $\mathrm{factor}$ gives $q(F^{[n]}(x)) = \mathrm{factor}(\mathrm{induced}^{[n]}(r(x)))$. Hence $r(x) = r(x')$ implies equal complete itineraries, i.e., $\ker(r) \le \ker(\operatorname{completeItinerary}(F, q))$. Because $\tilde{r} : X \to \operatorname{im}(r)$ is surjective with kernel $\ker(r)$, the canonical projection is constant on its fibers and descends uniquely to $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$. The full proof is checked by the Lean kernel.
:::

Epistemic boundary: [@thm-apph-predictive-minimal-quotient] requires no finiteness on $X, B, M$ and expresses a quotient universal property rather than a state-minimization complexity bound. Above all, uniqueness of $\theta$ on $\operatorname{im}(r)$ neither makes $\theta$ injective nor certifies that $r$ is already minimal; redundant memories are expressly permitted and collapse uniquely onto $\operatorname{CompletedState}(F, q)$.

---

## H.4 Hidden-Fiber Transition Cocycle for Equal-Projection Lifts on the Universal Solenoid {#sec-appendix-h-4}

Whereas Theorems [@thm-apph-current-readout]–[@thm-apph-predictive-minimal-quotient] characterize how predictively indistinguishable states collapse onto a minimal visible quotient, we now step **inside the fiber** of a projection to ask: what algebraic structure relates distinct underlying lifts that project to the exact same visible phase?

In [Section 35.4](ch36-s03-quotienting-generators.md), nonvanishing complex-power threads of zero logarithmic charge ([@thm-solenoid-log-charge], [@thm-solenoid-zero-charge]) have unit modulus at every level. Their pure-phase additive counterpart is the **universal solenoid** $\operatorname{UniversalSolenoid}$: indexed by positive natural numbers $\mathbb{N}_+$ and valued in the unit-period additive circle $\operatorname{AddCircle}(1) := \mathbb{R}/\mathbb{Z}$, it is the subgroup of divisibility-compatible phase threads

$$
\operatorname{UniversalSolenoid} \;:=\; \bigl\{\theta : \mathbb{N}_+ \to \operatorname{AddCircle}(1) \;\colon\; \forall m, n \in \mathbb{N}_+,\; n \cdot \theta_{mn} = \theta_m\bigr\},
$$

inheriting coordinatewise addition, negation, and zero from $\mathbb{N}_+ \to \operatorname{AddCircle}(1)$. Two canonical operations accompany this group:

- **Visible base-circle projection** $\operatorname{projection} : \operatorname{UniversalSolenoid} \to_+ \operatorname{AddCircle}(1)$, extracting the level-$1$ coordinate $\theta \mapsto \theta_1$;
- **Real-line flow** $\operatorname{realFlow}$: for any $t \in \mathbb{R}$, $\operatorname{realFlow}(t)$ assigns to each $m \in \mathbb{N}_+$ the residue class of $t / m$ in $\mathbb{R}/\mathbb{Z}$, satisfying $n \cdot (t/(mn)) = t/m$ across all levels.

Inspecting two integer-time flow elements by hand immediately exposes the hidden fiber (manual derivation). Set $k := \operatorname{realFlow}(1)$ and $l := \operatorname{realFlow}(2)$, and read off their coordinates in $\operatorname{AddCircle}(1) = \mathbb{R}/\mathbb{Z}$:

$$
\begin{aligned}
k = \operatorname{realFlow}(1) &: \quad k_1 = \Bigl[\frac{1}{1}\Bigr] = 0, \quad k_2 = \Bigl[\frac{1}{2}\Bigr] = \frac{1}{2} \neq 0, \quad k_3 = \Bigl[\frac{1}{3}\Bigr], \quad k_6 = \Bigl[\frac{1}{6}\Bigr]; \\
l = \operatorname{realFlow}(2) &: \quad l_1 = \Bigl[\frac{2}{1}\Bigr] = 0, \quad l_2 = \Bigl[\frac{2}{2}\Bigr] = 0, \quad l_3 = \Bigl[\frac{2}{3}\Bigr] \neq 0.
\end{aligned}
$$

At the visible level $m = 1$, $\operatorname{projection}(k) = k_1 = 0$: after one full revolution around the base circle, an observer watching only level $1$ sees zero net displacement. Yet on the double-cover coordinate $m = 2$, $k_2 = \frac{1}{2}$ sits half a turn away from the identity! Choosing three constant lifts $s_\alpha(u) = 0$, $s_\beta(u) = k$, and $s_\gamma(u) = k + l = \operatorname{realFlow}(3)$ over any parameter set $U$, all three have visible projection $0$, while their unique pairwise differences in $\ker(\operatorname{projection})$ are $k_{\alpha\beta} = k$, $k_{\beta\gamma} = l$, and $k_{\alpha\gamma} = k + l$, closing as $k_{\alpha\gamma} = k_{\alpha\beta} + k_{\beta\gamma}$.

Theorem [`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle) establishes unique hidden-fiber differences and the additive transition cocycle law for any three equal-projection lift families over an arbitrary type $U$:

::: {.theorem #thm-apph-hidden-fiber-cocycle title="Hidden-Fiber Cocycle for Equal-Projection Lifts" lean="D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle"}
Let $U$ be an arbitrary type, and let $s_\alpha, s_\beta, s_\gamma : U \to \operatorname{UniversalSolenoid}$ be three families of solenoid elements satisfying equal visible circle projections:

$$
\operatorname{projection} \circ s_\alpha \;=\; \operatorname{projection} \circ s_\beta \;=\; \operatorname{projection} \circ s_\gamma.
$$

Then there exist three difference maps $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma} : U \to \operatorname{UniversalSolenoid}$ simultaneously satisfying all four clauses below:

1. **Unique $(\alpha, \beta)$ kernel-fiber difference**: For all $u \in U$, $\operatorname{projection}(k_{\alpha\beta}(u)) = 0$ and $s_\beta(u) = s_\alpha(u) + k_{\alpha\beta}(u)$, uniquely among all maps with these pointwise properties;
2. **Unique $(\beta, \gamma)$ kernel-fiber difference**: For all $u \in U$, $\operatorname{projection}(k_{\beta\gamma}(u)) = 0$ and $s_\gamma(u) = s_\beta(u) + k_{\beta\gamma}(u)$, uniquely;
3. **Unique $(\alpha, \gamma)$ kernel-fiber difference**: For all $u \in U$, $\operatorname{projection}(k_{\alpha\gamma}(u)) = 0$ and $s_\gamma(u) = s_\alpha(u) + k_{\alpha\gamma}(u)$, uniquely;
4. **Pointwise additive transition cocycle**: For all $u \in U$,

   $$
   k_{\alpha\gamma}(u) \;=\; k_{\alpha\beta}(u) + k_{\beta\gamma}(u).
   $$
:::

::: proof
In the abelian additive group $\operatorname{UniversalSolenoid}$, set $k_{\alpha\beta}(u) := s_\beta(u) - s_\alpha(u)$, $k_{\beta\gamma}(u) := s_\gamma(u) - s_\beta(u)$, and $k_{\alpha\gamma}(u) := s_\gamma(u) - s_\alpha(u)$. Because $\operatorname{projection}$ is a group homomorphism, each difference lies pointwise in $\ker(\operatorname{projection})$; group cancellation gives the additive lift equations and uniqueness; and canceling $-s_\beta(u) + s_\beta(u) = 0$ yields the cocycle law. The full proof is checked by the Lean kernel.
:::

Epistemic boundary: The parameter type $U$ carries no topology or continuity assumption; each hidden difference $k_{\alpha\beta}(u)$ is a compatible $\mathbb{N}_+$-indexed thread in $\ker(\operatorname{projection})$ rather than an arbitrary real angle difference. Crucially, [@thm-apph-hidden-fiber-cocycle] asserts only that differences of equal-projection lifts lie in $\ker(\operatorname{projection})$ and obey the cocycle law; hidden solenoid threads **cannot** be reconstructed from the visible circle projection alone because this kernel is nontrivial: the elements $\operatorname{realFlow}(n)$ ($n \in \mathbb{Z}$) all project to $0$ and are pairwise distinct (a difference $\operatorname{realFlow}(d)$ vanishes only if every $m$ divides $d$), so every thread $x$ shares its projection with infinitely many $x + \operatorname{realFlow}(n)$ (manual derivation). Nor may one assert that an arbitrary predictive completion quotient $\operatorname{CompletedState}(F, q)$ automatically forms a solenoid.

---

## H.5 Additive Kernel Criterion for Public Recovery with a History Ledger {#sec-appendix-h-5}

Since visible projections alone cannot resolve nontrivial kernel fibers, when does adjoining an additive **history ledger** allow hidden information to be recovered from public data, and how does the ledger constrain the subgroup of undetectable hidden shifts even when full recovery is not yet achieved?

A planar integer-lattice calculation illustrates both regimes cleanly (manual derivation). Set $\mathrm{Control} = \mathbb{Z}^2$ and $\mathrm{Public} = \mathrm{Hidden} = \mathrm{Ledger} = \mathbb{Z}$, with additive homomorphisms

$$
H(x, y) = x, \qquad K(x, y) = y.
$$

Here $\ker H = \{0\} \times \mathbb{Z}$ whereas $\ker K = \mathbb{Z} \times \{0\}$. Because $(0, 1) \in \ker H$ has $K(0, 1) = 1 \neq 0$, the inclusion $\ker H \le \ker K$ fails—the hidden image of the public blind spot is $K(\ker H) = \mathbb{Z} \neq \{0\}$—so no map from the public value $x$ can recover $y$. Now adjoin an additive ledger homomorphism $L$:

- Choosing the complementary ledger $L(x, y) = y$ shrinks the joint kernel to $\ker H \cap \ker L = \{(0, 0)\}$, collapsing the undetectable hidden image to $\{0\}$ and restoring full recovery;
- Choosing a parity ledger $L_{\mathrm{par}} : \mathbb{Z}^2 \to_+ \mathbb{Z}/2\mathbb{Z}$, $L_{\mathrm{par}}(x, y) = y \bmod 2$, shrinks the joint kernel from $\{0\} \times \mathbb{Z}$ to $\{0\} \times 2\mathbb{Z}$, reducing the undetectable hidden-shift subgroup from $\mathbb{Z}$ to $2\mathbb{Z} \le \mathbb{Z}$—strictly smaller, though not yet trivial.

Theorem [`public_recovery_criterion`](lean:D5/S3/Observer/Agency/PublicRecoveryCriterion.public_recovery_criterion) formulates this exact criterion for four general (not necessarily commutative) additive groups and additive homomorphisms. Writing $\operatorname{im}(H)$ for the range subgroup, $\widetilde{H} : \mathrm{Control} \to_+ \operatorname{im}(H)$ for the range-restricted surjection, and $K(S)$ for the image of a subgroup $S$ under $K$:

::: {.theorem #thm-apph-ledger-recovery-kernel title="Kernel Criterion for Public Recovery with a History Ledger" lean="D5/S3/Observer/Agency/PublicRecoveryCriterion.public_recovery_criterion"}
Let $\mathrm{Control}, \mathrm{Public}, \mathrm{Hidden}, \mathrm{Ledger}$ be four (not necessarily commutative) additive groups, and let

$$
H : \mathrm{Control} \to_+ \mathrm{Public}, \qquad K : \mathrm{Control} \to_+ \mathrm{Hidden}, \qquad L : \mathrm{Control} \to_+ \mathrm{Ledger}
$$

be additive group homomorphisms. Then all four statements below hold:

1. **Equivalence between homomorphic recovery from the public range and kernel inclusion**:

   $$
   \bigl(\exists\,\mathrm{recover} : \operatorname{im}(H) \to_+ \mathrm{Hidden},\; K = \mathrm{recover} \circ \widetilde{H}\bigr) \;\Longleftrightarrow\; \ker H \le \ker K;
   $$

2. **Equivalence between kernel inclusion and triviality of the undetectable hidden subgroup**:

   $$
   \ker H \le \ker K \;\Longleftrightarrow\; K(\ker H) = \{0\};
   $$

3. **Equivalence between triviality of the undetectable hidden subgroup and homomorphic recovery**:

   $$
   K(\ker H) = \{0\} \;\Longleftrightarrow\; \bigl(\exists\,\mathrm{recover} : \operatorname{im}(H) \to_+ \mathrm{Hidden},\; K = \mathrm{recover} \circ \widetilde{H}\bigr);
   $$

4. **Monotonic contraction of the undetectable hidden subgroup under an added ledger**:

   $$
   K(\ker H \cap \ker L) \;\le\; K(\ker H).
   $$
:::

::: proof
For Clause 1, if $K = \mathrm{recover} \circ \widetilde{H}$, then any $c \in \ker H$ gives $K(c) = \mathrm{recover}(0) = 0$, so $\ker H \le \ker K$; conversely, if $\ker H \le \ker K$, then $H(c_1) = H(c_2)$ puts $-c_1 + c_2 \in \ker H \le \ker K$ and forces $K(c_1) = K(c_2)$, so $\mathrm{recover}(H(c)) := K(c)$ is a well-defined additive homomorphism. Clause 2 holds because $K(\ker H) = \{0\}$ says verbatim that $K(c) = 0$ for all $c \in \ker H$. Clause 3 chains Clauses 2 and 1. Clause 4 follows by monotonicity of subgroup images from $\ker H \cap \ker L \le \ker H$. The full proof is checked by the Lean kernel.
:::

Epistemic boundary: [@thm-apph-ledger-recovery-kernel] operates purely on four additive groups and additive homomorphisms (with $\mathrm{recover}$ itself restricted to additive homomorphisms on $\operatorname{im}(H)$), carrying no norm, entropy functional, or dynamical clock. Compare [Section 36.6](ch38-s05-escape-ledger-and-entropy.md): [@thm-ch38-escape-pairs-and-structural-novelty] tracks off-diagonal escape pairs across finite set partitions, whereas [@thm-bounded-power-trace-crt] resolves modular-kernel ambiguity $M\mathbb{Z}$ via an external strict amplitude bound $\lvert\operatorname{powerTrace}(A, j)\rvert < B$ with $2B < M$. Clause 4 guarantees monotonic subgroup contraction when adjoining $L$, never that an arbitrary ledger achieves full recovery ($\{0\}$) or derives thermodynamic irreversibility.

---

## H.6 Unified Solenoid Synthesis and Epistemic Boundary Audit {#sec-appendix-h-6}

The five theorems of Sections H.1–H.5 reside in separate modules—trajectory head evaluation, finite-state horizon refinement, minimal predictive quotient universality, universal-solenoid transition cocycles, and additive-group recovery kernels—linked by the shared structural principle of kernel factorization rather than by automatic cross-module implication. To watch all five theorems interlock on **one concrete mathematical system** while keeping every hypothesis boundary razor-sharp, we carry out the following explicit five-step instantiation on the universal solenoid:

::: {.example #ex-apph-unified-solenoid title="Unified Walkthrough on UniversalSolenoid: Inversion Update, Four-State Predictive Memory, Hidden Cocycle, and Level-2 Ledger (Manual Derivation)"}
**Manual derivation (explicit joint instantiation of [@thm-apph-current-readout]–[@thm-apph-ledger-recovery-kernel]; not an additional frozen declaration).** Take the underlying state space to be the uncountable compact abelian group $X := \operatorname{UniversalSolenoid}$, and write $\pi := \operatorname{projection} : X \to_+ \operatorname{AddCircle}(1)$ for the visible level-$1$ circle phase ($\pi(x) = x_1$). Equip $X$ with the following deterministic update and semicircle binary readout:

- **Inversion update $F : X \to X$**: Define $F(x) := -x$. Since group negation is an involution, $F^{[2]}(x) = -(-x) = x$, i.e., $F^2 = \mathrm{id}_X$;
- **Semicircle binary readout $q : X \to \{0, 1\}$**: Representing each phase $\pi(x) \in \operatorname{AddCircle}(1) = \mathbb{R}/\mathbb{Z}$ by its unique canonical representative $t(\pi(x)) \in [0, 1)$, set

  $$
  q(x) \;:=\; \begin{cases} 1, & \text{if } t(\pi(x)) \in [0, 1/2), \\ 0, & \text{if } t(\pi(x)) \in [1/2, 1). \end{cases}
  $$

We trace all five stages on this single system:

1. **Current-readout head recovery (instantiating [@thm-apph-current-readout])**:
   Because $F^2 = \mathrm{id}_X$, for every solenoid state $x \in X$ the complete future binary itinerary alternates with period dividing $2$:

   $$
   \operatorname{completeItinerary}(F, q)(x) \;=\; \bigl(q(x),\, q(-x),\, q(x),\, q(-x),\, \dots\bigr),
   $$

   whose $n = 0$ head recovers $q(x)$.
2. **One-step horizon stabilization on the finite four-state quotient $Y = \{0, 1\}^2$ (instantiating [@thm-apph-finite-horizon-stability])**:
   Define the two-bit memory map $r : X \to Y := \{0, 1\}^2$ by $r(x) := \bigl(q(x),\, q(-x)\bigr)$, and equip the finite four-state carrier $Y = \{0, 1\}^2$ ($\lvert Y\rvert = 4$) with coordinate-swap update $\tau(a, b) := (b, a)$ and first-coordinate readout $\bar{q}(a, b) := a$. Verify first that $r$ surjects onto all four binary pairs on $\operatorname{UniversalSolenoid}$:
   - At $x^{(1,1)} = \operatorname{realFlow}(0) = 0$: $t(\pi(0)) = 0 \in [0, 1/2)$ and $t(\pi(-0)) = 0 \in [0, 1/2)$, giving $r(x^{(1,1)}) = (1, 1)$;
   - At $x^{(0,0)} = \operatorname{realFlow}(1/2)$: $t(\pi(x^{(0,0)})) = 1/2 \in [1/2, 1)$ and $-1/2 \equiv 1/2 \pmod 1$, giving $r(x^{(0,0)}) = (0, 0)$;
   - At $x^{(1,0)} = \operatorname{realFlow}(1/4)$: $t = 1/4 \in [0, 1/2)$ while $t(\pi(-x^{(1,0)})) = 3/4 \in [1/2, 1)$, giving $r(x^{(1,0)}) = (1, 0)$;
   - At $x^{(0,1)} = \operatorname{realFlow}(3/4)$: $t = 3/4 \in [1/2, 1)$ while $t(\pi(-x^{(0,1)})) = 1/4 \in [0, 1/2)$, giving $r(x^{(0,1)}) = (0, 1)$.

   Observe the exact cardinality boundary: **what satisfies finiteness here is the four-state readout quotient $Y = \{0, 1\}^2$, whereas the underlying universal solenoid $X$ remains infinite!** On $(Y, \tau, \bar{q})$, zero-step horizon $m = 0$ splits $Y$ only into $\{(1,1),(1,0)\}$ and $\{(0,0),(0,1)\}$; advancing one step to $m = 1$ (two samples $k = 0, 1$) yields four distinct two-bit words $(1,1), (1,0), (0,1), (0,0)$ that determine the entire infinite periodic future, stabilizing to the complete-itinerary kernel at $\operatorname{completionDepth}(\tau, \bar{q})$.
3. **Unique factorization through $r$ into the predictive completion quotient (instantiating [@thm-apph-predictive-minimal-quotient])**:
   On $X$, $q(x) = \bar{q}(r(x))$ satisfies readout factorization and $r(F(x)) = (q(-x), q(x)) = \tau(r(x))$ satisfies update factorization (via $-(-x) = x$). By [@thm-apph-predictive-minimal-quotient], there exists a unique map $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$ with $\operatorname{completionProjection}(F, q) = \theta \circ \tilde{r}$. Since Step 2 established $\operatorname{im}(r) = \{0, 1\}^2$ with four pairwise distinct alternating trajectories, $\theta$ identifies $\operatorname{CompletedState}(F, q)$ bijectively with those $4$ predictive classes.
4. **Hidden-fiber transition cocycle inside a single predictive class (instantiating [@thm-apph-hidden-fiber-cocycle])**:
   Select the nonzero projection-kernel elements $k := \operatorname{realFlow}(1)$ and $l := \operatorname{realFlow}(2)$, and over $U = X$ consider the three lifts

   $$
   s_\alpha(x) = x, \qquad s_\beta(x) = x + k, \qquad s_\gamma(x) = x + k + l.
   $$

   Since $\pi(k) = 0$ and $\pi(l) = 0$, all three share identical visible phases both before and after inversion: $\pi(s_\alpha(x)) = \pi(s_\beta(x)) = \pi(s_\gamma(x)) = \pi(x)$ and $\pi(-s_\bullet(x)) = -\pi(x)$. Under $(F, q)$, $x$, $x + k$, and $x + k + l$ therefore produce the **exact same infinite binary readout itinerary** and merge into a single point of $\operatorname{CompletedState}(F, q)$. Inside the underlying solenoid fiber, however, [@thm-apph-hidden-fiber-cocycle] locks their unique hidden transition differences $k_{\alpha\beta}(x) = k$, $k_{\beta\gamma}(x) = l$, and $k_{\alpha\gamma}(x) = k + l = \operatorname{realFlow}(3)$, obeying $k_{\alpha\gamma}(x) = k_{\alpha\beta}(x) + k_{\beta\gamma}(x)$ while carrying nontrivial deeper thread phases ($k_2 = 1/2$, $l_3 = 2/3$).
5. **Strict kernel contraction—without full recovery—under a level-2 history ledger (instantiating [@thm-apph-ledger-recovery-kernel])**:
   Finally, instantiate the four additive groups as

   $$
   \mathrm{Control} = \mathrm{Hidden} := \operatorname{UniversalSolenoid}, \qquad \mathrm{Public} = \mathrm{Ledger} := \operatorname{AddCircle}(1),
   $$

   with public homomorphism $H(x) := \pi(x) = x_1$, target hidden homomorphism $K(x) := x$ ($\mathrm{id}_X$), and level-$2$ history-ledger homomorphism $L(x) := x_2$:
   - **Before adjoining the ledger**: $k = \operatorname{realFlow}(1)$ has $H(k) = k_1 = 0$ yet $K(k) = k \neq 0$ (since $k_2 = 1/2 \neq 0$), so $k \in \ker H \setminus \ker K$ prevents full solenoid recovery from $H$ alone;
   - **After adjoining the level-$2$ ledger $L(x) = x_2$**: Because $L(k) = k_2 = 1/2 \neq 0$, $k$ is expelled from $\ker H \cap \ker L$, strictly shrinking the undetectable subgroup: $K(\ker H \cap \ker L) \subsetneq K(\ker H)$;
   - **Why full recovery still fails**: Inspect the doubled shift $2k = k + k = \operatorname{realFlow}(2) = l$ across levels $1, 2, 3$:

     $$
     (2k)_1 = \Bigl[\frac{2}{1}\Bigr] = 0 \;\Longrightarrow\; 2k \in \ker H, \qquad (2k)_2 = \Bigl[\frac{2}{2}\Bigr] = 0 \;\Longrightarrow\; 2k \in \ker L,
     $$

     yet at level $3$,

     $$
     (2k)_3 = \Bigl[\frac{2}{3}\Bigr] = \frac{2}{3} \neq 0 \in \operatorname{AddCircle}(1) \;\Longrightarrow\; K(2k) = 2k \neq 0!
     $$

     Hence $0 \neq 2k \in K(\ker H \cap \ker L)$, so the joint blind spot remains nontrivial ($\neq \{0\}$)! More generally, any single fixed-level coordinate ledger $L_m(x) = x_m$ vanishes on $\operatorname{realFlow}(m)$ at both level $1$ and level $m$ ($[m/1] = [m/m] = 0$) while leaving a nonzero residue $\bigl[\frac{m}{m+1}\bigr] \neq 0$ at level $m + 1$. In pure group-theoretic miniature, **a finite-level ledger can genuinely contract the indistinguishable kernel, yet a single-level one leaves a residual blind spot in deeper fibers awaiting the next stage of table expansion.**
:::

The exact hypotheses, verified conclusions, and non-extrapolation guardrails for all five kernel-verified theorems of Appendix H are consolidated in the master audit table below:

::: {.remark #rem-apph-epistemic-audit title="Master Scope and Epistemic Boundary Audit for the Five Formalized Theorems of Appendix H"}
**Formal Scope and Anti-Overclaiming Ledger.**

| Theorem & Kernel Declaration | Exact Type & Algebraic Hypotheses | Verified Mathematical Conclusion | Strict Non-Extrapolation Boundary |
| :--- | :--- | :--- | :--- |
| [@thm-apph-current-readout] ([`recover_current_readout`](lean:D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout)) | Arbitrary types $X, B$ and maps $F : X \to X$, $q : X \to B$ (no finiteness assumed) | Functional identity $q = \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q)$ | Never claim that instantaneous readout $q(x)$ alone recovers the future itinerary or internal state $x$; involves neither noise nor statistical estimation |
| [@thm-apph-finite-horizon-stability] ([`finite_horizon_stabilizes_at_completionDepth`](lean:D5/S3/ObserverMemory/RefinementClosure/FiniteHorizonKernelRecurrence.finite_horizon_stabilizes_at_completionDepth)) | Finite state type $Y$ and arbitrary output type $O$; horizon $m$ samples $0 \le k \le m$ ($m + 1$ readings) | At $m = \operatorname{completionDepth}(\tau, q)$, finite-horizon equivalence equals $\ker(\operatorname{completeItinerary}(\tau, q))$ | Never drop finiteness of $Y$ for infinite state spaces, or treat the nonconstructive completion depth as a physical clock bound |
| [@thm-apph-predictive-minimal-quotient] ([`predictive_memory_minimal_quotient`](lean:D5/S3/ObserverMemory/RefinementClosure/PredictiveMemoryMinimalQuotient.predictive_memory_minimal_quotient)) | Arbitrary types $X, B, M$; memory $r : X \to M$ satisfying both readout and update factorization | Unique map $\theta : \operatorname{im}(r) \to \operatorname{CompletedState}(F, q)$ factoring the canonical projection | $\theta$ is defined on $\operatorname{im}(r)$ rather than all of $M$; never claim $\theta$ must be injective, that $r$ is minimal, or that automaton complexity is bounded |
| [@thm-apph-hidden-fiber-cocycle] ([`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle)) | Arbitrary parameter type $U$; three lifts $s_\alpha, s_\beta, s_\gamma : U \to \operatorname{UniversalSolenoid}$ with equal base projection | Unique differences $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma}$ in $\ker(\operatorname{projection})$ obeying $k_{\alpha\gamma}(u) = k_{\alpha\beta}(u) + k_{\beta\gamma}(u)$ | No continuity hypothesis on $U$; differences are $\mathbb{N}_+$-indexed threads rather than single real angles; never claim base projection recovers hidden threads or that arbitrary predictive quotients are solenoids |
| [@thm-apph-ledger-recovery-kernel] ([`public_recovery_criterion`](lean:D5/S3/Observer/Agency/PublicRecoveryCriterion.public_recovery_criterion)) | Four additive groups and three additive homomorphisms $H, K, L$ (no commutativity, norm, or measure assumed) | Range homomorphic recovery $\Longleftrightarrow \ker H \le \ker K \Longleftrightarrow K(\ker H) = \{0\}$, and $K(\ker H \cap \ker L) \le K(\ker H)$ | Never claim an arbitrary history ledger achieves full recovery ($2k \neq 0$ still escapes in [@ex-apph-unified-solenoid]), or that subgroup kernel inclusion alone derives thermodynamic irreversibility |
:::

Stepping back across the five-rung algebraic ladder—from head recovery ([@thm-apph-current-readout]), finite-state horizon stabilization ([@thm-apph-finite-horizon-stability]), and minimal predictive quotient universality ([@thm-apph-predictive-minimal-quotient]) to hidden solenoid cocycles ([@thm-apph-hidden-fiber-cocycle]) and history-ledger kernel criteria ([@thm-apph-ledger-recovery-kernel])—the exact mathematical skeleton of finite-horizon observation stands plain: on the visible predictive side, quotienting compresses all future-equivalent states losslessly onto a minimal memory kernel; on the hidden-fiber side, each added history ledger replaces the blind-spot subgroup $\ker H$ by $\ker H \cap \ker L$, never enlarging it and shrinking it strictly if and only if $\ker H \not\le \ker L$ (the ledger separates at least one pair of states with equal public readout), while deeper unrecorded fiber phases remain honestly registered as transition cocycle differences along the frontier between what is known and what still escapes.

---

## H.7 Sharp Bound, Continuity in the Data, and Exponential Criterion for the Cosine Iteration at Arbitrary Tilt {#sec-appendix-h-7}

This section proves three facts about the inter-reflection equation of [§38.5.2](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-13-2): the uniform error bound cannot be improved, the modulus of continuity of the fixed point in the data is optimal, and on a finite net there is a necessary and sufficient condition for exponential convergence (manual derivation).

Let $C(\mathrm{Net}, \mathbb{R})$ be the space of bounded continuous real functions on the net $\mathrm{Net}$ with the supremum norm. The tilt $\eta$ is one of its elements, the map $\mathcal{K} : C(\mathrm{Net}, \mathbb{R}) \to C(\mathrm{Net}, \mathbb{R})$ does not increase distances, and $\mathcal{T}_\eta\Psi := \cos(\mathcal{K}\Psi + \eta)$. Put $D_1 = 2$ and $D_{n+1} = 2\sin\frac{D_n}{2}$. If $\lvert u - v\rvert \le d$, then $\lvert\cos u - \cos v\rvert \le \varphi(d) := 2\sin\bigl(\tfrac12\min(d, \pi)\bigr)$; §38.5.2 deduces that $\mathcal{T}_\eta$ has exactly one fixed point $\Psi^*_\eta$ and that $\lVert\mathcal{T}_\eta^n\Psi - \Psi^*_\eta\rVert_\infty \le D_n \le \sqrt{12/(n+2)}$ for every initial state and every $n \ge 1$. Below, the error means the left-hand side.

The bound $D_n$ cannot be improved. On the finite net $\{0, 1, \dots, n\}$ take the shift kernel $(\mathcal{K}\Psi)(0) = \Psi(0)$, $(\mathcal{K}\Psi)(j) = \Psi(j-1)$, with $\eta_1 = 0$ and every other $\eta_j = -\tfrac{\pi}{2}$; the fixed point is $p_0 = 0$, $p_1 = 1$, $p_{j+1} = \sin p_j$ for $j \ge 1$. Starting from $\Psi(0) = \pi$ and $\Psi(j) = p_j$ for $j \ge 1$, station $n$ reads exactly $-p_n$ after $n$ steps, so the error is $2p_n = D_n$. Since $D_n \sim \sqrt{12/n}$, no exponential rate holds uniformly over all tilts; at zero tilt with $\mathcal{K}$ an averaging operator, the contraction factor $\sin 1$ of [§38.5.2](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-13-2) is far stronger.

The fixed point depends continuously on the data. Let the fixed points $\Psi^*, \Psi'^*$ of $(\mathcal{K}, \eta)$ and $(\mathcal{K}', \eta')$ lie at distance $d$, and put $\delta = \lVert(\mathcal{K}\Psi'^* + \eta) - (\mathcal{K}'\Psi'^* + \eta')\rVert_\infty$ (which is $\lVert\eta - \eta'\rVert_\infty$ when the kernels agree). The cosine inequality above gives $d \le \varphi(d + \delta)$, that is $\delta \ge 2\arcsin\frac d2 - d$, hence $d \le (24\delta)^{1/3}$. The identity kernel on a one-point net attains the first inequality, so neither the exponent $\tfrac13$ nor the constant $24$ can be improved.

When is convergence still exponential? Let the net be finite and $\mathcal{K}$ a row-stochastic matrix, with an edge $x \to y$ whenever $\mathcal{K}_{xy} > 0$; a closed communicating class is a set of stations that reach one another along edges and from which no edge leaves. Call a closed communicating class $C$ **coherent** if $\cos\eta$ vanishes everywhere on $C$ and, with $\sigma = -\sin\eta \in \{\pm1\}$, the product of $\sigma$ over all stations but the last of a walk in $C$ depends only on the two endpoints and the number of steps. **There are $c$ and $q < 1$, independent of the initial state, that bound the error by $c\,q^n$ for every $n \ge 1$ if and only if no closed communicating class is coherent.** In particular convergence is exponential whenever $\lVert\eta\rVert_\infty < \tfrac{\pi}{2}$; and if all entries of $\mathcal{K}$ are positive, the only exceptions are $\eta \equiv \tfrac{\pi}{2}$ and $\eta \equiv -\tfrac{\pi}{2}$ modulo $2\pi$ (the whole net is then the only class, and the sign product $\sigma_x\sigma_z$ of a two-step walk $x \to z \to y$ must not depend on $z$, so $\sigma$ is constant).

Suppose first that no class is coherent. The derivative at the fixed point is $A = \operatorname{diag}(s)\mathcal{K}$ with $s = -\sin(\mathcal{K}\Psi^*_\eta + \eta)$, so $s_x^2 = 1 - \Psi^*_\eta(x)^2$. If $Af = \lambda f$ with $\lvert\lambda\rvert = 1$, then at the stations where $\lvert f\rvert$ is maximal the triangle inequality is an equality throughout, so $\lvert s_x\rvert = 1$ and $f(y) = \lambda s_x f(x)$ along every edge $x \to y$. These stations contain a closed communicating class, on which $\Psi^*_\eta = \cos\eta = 0$ and $s = \sigma$; the sign product then depends only on endpoints and length, so the class is coherent, a contradiction. Hence $A$ has spectral radius below $1$, and since the uniform bound $D_n \to 0$ brings all initial states into one fixed neighbourhood of the fixed point after the same number of steps, an exponential rate follows. Conversely, let $C$ be coherent. Functions vanishing on $C$ are mapped to functions vanishing on $C$, so $\Psi^*_\eta|_C = 0$. Choose one representative in each cyclic class of $C$ and let $f_N(y)$ be the sign product of an $N$-step walk from a representative to $y$ (defined everywhere for large $N$, the starting cyclic class being determined by $y$ and $N$). Every edge $x \to y$ satisfies $f_N(y) = \sigma_x f_{N-1}(x)$, and on $C$ one has $\cos(u + \eta_x) = \sigma_x\sin u$, so $\Psi|_C = r f_N$ with $0 < r \le 1$ becomes $(\sin r) f_{N-1}$ after one step. For given $n$ take $N$ large enough; the error after $n$ steps is then at least the $n$-fold iterated sine of $r$, about $\sqrt{3/n}$, slower than any exponential. Finiteness cannot be dropped: on the positive integers $\{1, 2, 3, \dots\}$ with the identity kernel and $\eta_j = -\tfrac{\pi}{2} + \tfrac1j$ no class is coherent, yet the rates at the individual stations tend to $1$.

---

## H.8 Sizes of Finite Closed Ray Sets and the Pairwise Reading Criterion {#sec-appendix-h-8}

This section proves, for [§38.13.1](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md#sec-ch38-13-1), the size theorem for finite observer carriers and the pairwise reading criterion (manual derivation).

For rays $x, y, z \in \mathbb{QP}^3$ of nonzero rational quaternions take $[x, y, z] = x y^{-1} z$ and the ray reading $\kappa_{\mathrm{ray}}(x, y) = \dfrac{\langle x, y\rangle^2}{\lVert x\rVert^2\lVert y\rVert^2}$, both coordinate by coordinate on $(\mathbb{QP}^3)^K$; a set is **closed** if it is closed under $[\cdot, \cdot, \cdot]$. The claims are:

- a nonempty finite closed set $\mathcal{S} \subset (\mathbb{QP}^3)^K$ has size dividing $24^K$, and every coordinate reading is one of $0, \tfrac14, \tfrac12, \tfrac34, 1$; every positive divisor of $24^K$ occurs;
- for any nonempty $F \subset (\mathbb{QP}^3)^K$, the closed set generated by $F$ is finite **if and only if** all coordinate readings between two states of $F$ are among these five values.

Start with $K = 1$. For $o \in \mathcal{S}$ the set $H = o^{-1}\mathcal{S}$ contains $1$, is closed under multiplication and finite, hence is a subgroup of the projective quaternion group, and $\kappa_{\mathrm{ray}}(ox, oy) = \kappa_{\mathrm{ray}}(x, y)$. Conjugation by $g$ on the three-dimensional space of pure quaternions has trace $\chi(g) = 4\kappa_{\mathrm{ray}}(1, g) - 1$. Finite order makes $\chi(g)$ both rational and an algebraic integer, so $\chi(g) \in \{-1, 0, 1, 2\}$ for $g \ne 1$, which leaves the five readings. For every $k$ the sum $\sum_{g \in H}\chi(g)^k$ is a multiple of $\lvert H\rvert$ (namely $\lvert H\rvert$ times the dimension of the invariants in a tensor power), and so is $\sum_{g \in H}(\chi + 1)\chi(\chi - 1)(\chi - 2)$; only $g = 1$ contributes, giving $4\cdot3\cdot2\cdot1 = 24$. For general $K$ project to each coordinate: $H$ lies in the product of its projections. The ray sets $\{i\}$, $\{1{+}i{+}j{+}k\}$, $\{1{+}i\}$, $\{3{+}i{+}j{+}k\}$, $\{1{+}i, j\}$, $\{1{+}i{+}j{+}k, i\}$, $\{1{+}i, 1{+}j\}$ generate groups of orders $2, 3, 4, 6, 8, 12, 24$; together with the trivial group and direct products they give every divisor of $24^K$.

This already gives necessity of the pairwise test: if the generated closed set is finite, any two of its states have readings among the five values. For sufficiency, argue again coordinate by coordinate, first for finite $F$. Fix a rational representative of each ray and put $a_{xy} = 2\langle x, y\rangle/\lVert y\rVert^2$, so that $a_{xy}a_{yx} = 4\kappa_{\mathrm{ray}}(x, y) \in \mathbb{Z}$. A cyclic product $a_{x_1x_2}a_{x_2x_3}\cdots a_{x_lx_1}$ equals the product taken in the reverse direction, so it is a rational number whose square is an integer, hence an integer. Starting from a fixed $x_0$, the vectors $a_{x_0x_1}\cdots a_{x_{l-1}x_l}\,x_l$ therefore span a lattice in each connected block (joining $x$ and $y$ when $\langle x, y\rangle \ne 0$; multiplying a coefficient by the nonzero product along one fixed return path makes it an integer, so denominators are bounded), and the reflections $s_x$ in the rays of $F$ preserve it. A group preserving a lattice and a positive definite length is finite; this is the crystallographic criterion for reflection groups. Now $s_xs_y(z) = \dfrac{\lVert y\rVert^2}{\lVert x\rVert^2}\,(xy^{-1})\,z\,(y^{-1}x)$, so the left factors $xy^{-1}$ generate a finite group in the projective quaternion group, and the closed set generated by $F$ is one of its cosets, with at most $24$ elements. If $F$ were infinite, applying this to its finite subsets would give $\lvert F\rvert \le 24$, a contradiction.

---

## H.9 Longest Periods of Linear Two-Frame Maps and the Two-Belt Splitting of Ring Shifts {#sec-appendix-h-9}

This section proves two results of [§39.20](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md) on linear two-frame evolution: when the period ceiling $2^{d+1}-1$ for $d$ axes is reached, and when the two-frame shift on a ring splits into two independent conveyor belts.

Both parts work over $\mathbb F_2$; $\oplus$ is bitwise XOR, and also denotes the pointwise sum of maps. For a binary $d\times d$ matrix $A$, $T_A(\mathbf p,\mathbf n)=(\mathbf n,\mathbf p\oplus A\mathbf n)$ is an invertible linear map on $\mathbb F_2^{2d}$ with $T_A^{-1}(\mathbf p,\mathbf n)=(\mathbf n\oplus A\mathbf p,\mathbf p)$.

**The period ceiling.** Every square matrix $A$ admits an invertible symmetric $B$ with $BA=A^{\mathsf T}B$ (O. Taussky and H. Zassenhaus, "On the similarity transformation between a matrix and its transpose", *Pacific J. Math.* **9** (1959), 893–896, Theorem 1, [DOI](https://doi.org/10.2140/pjm.1959.9.893), `literature result`). So $T_A$ preserves the nondegenerate alternating form $\omega\bigl((\mathbf p,\mathbf n),(\mathbf p',\mathbf n')\bigr)=\mathbf p^{\mathsf T}B\mathbf n'+\mathbf n^{\mathsf T}B\mathbf p'$ on $\mathbb F_2^{2d}$, and by P. Spiga's determination of the largest element orders of the finite symplectic groups in characteristic $2$ its order is at most $2^{d+1}-1$ (`literature result`, not formalized in this book; *Comm. Algebra* **43**, 1417–1434, 2015, [arXiv:1302.0359](https://arxiv.org/abs/1302.0359), Theorem 1.1 and Lemma 2.3). The claim is that some $A$ has a state of period $2^{d+1}-1$ if and only if $d+1$ is a power of $2$ (`manual derivation`, using only the literature results just cited).

For sufficiency, let $d+1=2^k$. For each $m=1,2,4,\dots,2^{k-1}$ choose $\lambda$ of order $2^m+1$; then $\zeta=\lambda+\lambda^{-1}$ has degree $m$ over $\mathbb F_2$. Let $A$ be the direct sum of the companion matrices of the minimal polynomials of these $\zeta$, which has size $1+2+\cdots+2^{k-1}=d$. The numbers $2^m+1$ are pairwise coprime and multiply to $2^{2^k}-1=2^{d+1}-1$. On the block of degree $m$, $\lambda$ has degree $2m$ over $\mathbb F_2$, which is the dimension of the block. So the block has no proper invariant subspace and every nonzero state in it has period $2^m+1$. A state with every component nonzero therefore has the product as its period.

For necessity, suppose some state has period $2^{d+1}-1$. This period is then the order of the map $T_A$. Because the order is odd, $T_A$ is semisimple, and so is $T_A\oplus T_A^{-1}$, which applies $A$ to both frames at once. Hence $A$ is semisimple. An irreducible component of $A$ of degree $m$ gives an eigenvalue $\lambda$ of $T_A$ with $\lambda+\lambda^{-1}=\zeta\in\mathbb F_{2^m}^\times$, and the order of $\lambda$ divides $2^m-1$ or $2^m+1$. There is no zero component, because $T_A$ only exchanges the two frames there and has order $2$. So the order of $T_A$ is the least common multiple of the orders of the $\lambda$, and for the first kind the order of $\lambda$ is less than $2^m$.

Sort the degrees $m$ of the second kind by the exponent $v$ of $2$ in $m$. Within a class the numbers $2^m+1$ share a common factor of at least $3$, so the order is at most $2^d\prod_v(1+2^{-m_v})$, where $m_v$ is the least degree in class $v$. Let $k$ be the least index for which $m_k=2^k$ fails, and put $u=2^{-2^k}$. The first $k$ factors multiply to $2(1-u)$, and $d\ge2^k-1$.

If there is no other class, then $2^{d+1}u\le1$ and $d+1=2^k$. If there is another class, class $k$, when present, has $m_k\ge3\cdot2^k$ and a factor of at most $1+u^3$, and the factors of all higher classes multiply to less than $1/(1-u^2)$. The product is therefore at most $2(1-u)(1+u^3)/(1-u^2)=2(1-u+u^2)$, so $2^{d+1}u(1-u)\le1$ and $d\le2^k$. But degrees in the other classes are at least $2^{k+1}$, so $d\ge2^k-1+2^{k+1}$, a contradiction.

**The two-belt splitting on a ring (`manual derivation`).** Take a ring of $N$ cells, let $S$ be the one-sided cyclic shift $(S\mathbf v)_i=v_{i+1}$, and put $T=T_S$, that is, $T(\mathbf p,\mathbf n)=(\mathbf n,\mathbf p\oplus S\mathbf n)$. The claim is that an $\mathbb F_2$-linear change of coordinates turns $T$ into two belts, the even-weight words of length $N$ and of length $N+2$, each advancing by one slot per tick, if and only if $N=2^m-1$, and that every one-bit state then has least period exactly $N(N+2)=4^m-1$.

Let $S$ act on both frames at once. Then $S=T\oplus T^{-1}$, and $S^N=1$ gives $g_N(T)=0$ with $g_N(x)=(x^2+1)^N+x^N$. The span of the orbit of a one-bit state is invariant under $T$ and $T^{-1}$, and therefore under $S$. Since $S$ permutes the one-bit states within a frame cyclically and $T(\mathbf v,\mathbf 0)=(\mathbf 0,\mathbf v)$ links the two frames, it is the whole $2N$-dimensional space. So $g_N$ is both the minimal and the characteristic polynomial of $T$, and the period of a one-bit state equals the order of $T$.

On even-weight words of length $L$, the rotation has minimal and characteristic polynomial $b_L=(x^L+1)/(x+1)$. Over $\mathbb F_2$, $(x+1)^2g_N=(x^2+1)^{N+1}+x^{N+2}+x^N$ equals $(x^N+1)(x^{N+2}+1)$ if and only if $(x^2+1)^{N+1}=x^{2N+2}+1$, that is, if and only if $N+1$ is a power of $2$. So the splitting requires $N=2^m-1$.

Conversely, $N$ is then odd, $b_N$ and $b_{N+2}$ are coprime, and the direct sum of the two belts is also generated by one vector with minimal polynomial $g_N$, so it is conjugate to $T$. Its order is the product of the coprime numbers $N$ and $N+2$. That the order divides $4^m-1$ is also verified in Lean, using only that $S$ is invertible and $S^{2^m}=S$ ([`transition_pow_eq_one_of_isUnit`](lean:D5/S1/Recurrence/Periodic/SecondOrderCharTwoPeriod.transition_pow_eq_one_of_isUnit)).

---

## H.10 The Level at Which Golden Readouts Separate Two Numbers {#sec-appendix-h-golden-readout-levels}

The readout $\lfloor\varphi^l x\rfloor$ of level $l$ shows only which cell $[m/\varphi^l,(m+1)/\varphi^l)$ contains $x$. How many levels must an observer with finitely many readouts consult before two numbers are sure to part? This section proves the statements made after the golden-readout figure in [§38.2](ch39-s02-relations-as-entities.md) (`manual derivation`). Here $\varphi=(1+\sqrt5)/2$, and $L_n$ are the Lucas numbers: $L_0=2$, $L_1=1$, $L_{n+1}=L_n+L_{n-1}$. The claims are:

- let $0\le a<b$. If $\varphi^l(b-a)\ge1$, level $l$ separates the two numbers; for no $l$ can the constant $1$ be lowered, even if all earlier levels are used as well;
- if moreover $b<1$ and $b\ge\varphi^{-l}$, then $\varphi^l(b-a)\ge\varphi^2/3$ already guarantees that level $l$ or some earlier level separates them; $\varphi^2/3$ is the smallest constant that works for every $l$ at once;
- levels $0$ through $N$ produce exactly $1+\sum_{l=1}^{N}\lfloor\varphi^l\rfloor=L_{N+2}-2-\lfloor N/2\rfloor$ distinct readout strings on $[0,1)$;
- at the scale $\lambda^3=\lambda^2+1$ ($\lambda=1.4655\ldots$, the scale at which $S=\{1,3\}$ refines exactly; see [@rem-ch38-exact-refinement-of-nested-grids]) the constant of the previous item returns to $1$: for every $C<1$ there are $l$ and $0\le a<b<1$ with $b\ge\lambda^{-l}$ and $\lambda^l(b-a)\ge C$ such that none of the levels $0$ through $l$ separates the two numbers. At a $g$-th root of $\varphi$ ($g\ge2$) it is again $\varphi^2/3$; at a $g$-th root of $\lambda$ it is again $1$. At the real root $\rho=1.3247\ldots$ of $\rho^3=\rho+1$, where both $\{2,3\}$ and $\{1,5\}$ refine exactly, and at a $g$-th root of $\rho$ it is $1$ as well.

Rescale so that a cell of level $l$ has length $1$. The boundaries of levels $0$ through $l$ become the numbers $m\varphi^j$ ($0\le j\le l$, $m\ge 1$), and $[0,1)$ becomes $[0,\varphi^l)$. Any $m\varphi^j$ below $\varphi^l$ has $j<l$, so within this range all $j\ge 0$ may be allowed. Boundaries with different $j$ never coincide, because nonzero integer powers of $\varphi$ are irrational. Two numbers that no level up to $l$ separates lie in one half-open interval between consecutive boundaries. Taking integer parts shows that a difference of at least one cell is separated by level $l$ itself; taking $a=0$ and letting $b$ approach $\varphi^{-l}$ from below shows that the constant $1$ cannot be lowered.

*Upper bound.* Let $n\ge 1$. Rayleigh (1894, §92a) states that for irrational $0<x<1$ exactly one number of the form $m/x$ or $m/(1-x)$ lies between any two consecutive positive integers. With $x=1/\varphi$ we have $1-x=1/\varphi^2$, so $(n,n+1)$ contains exactly one $c=m\varphi^i$ with $i\in\{1,2\}$. Let $t$ be the distance from $c$ to the nearer endpoint $p\in\{n,n+1\}$, and put $\beta=1/(3\varphi^2)$, so that $1-\beta=\varphi^2/3$. If $t\ge\beta$, every piece has length at most $1-\beta$. Suppose $t<\beta$, and let $F_1=F_2=1$ start the Fibonacci numbers. For $j\ge i$ of the same parity as $i$, the identity $\varphi^{-j}=(-1)^{j+1}(F_j\varphi-F_{j+1})$ gives $\varphi^{-j}-F_j\varphi^{-i}\in\mathbb{Z}$, hence $p+F_j\varphi^{j-i}(c-p)$ is an integer multiple of $\varphi^j$. These points lie on the same side of $p$ as $c$, at distances $r_jt$ with $r_j=F_j\varphi^{j-i}$, and the successive ratios $r_{j+2}/r_j=\varphi^2F_{j+2}/F_j$ exceed $1$ and are at most $3\varphi^2$. Let $J$ be the largest index with $r_Jt<1$; then $r_Jt\ge\beta$. The piece from $p$ to $c$ is shorter than $\beta$, each piece between successive points is shorter than $1-\beta$, and the last piece has length at most $1-\beta$. All lengths lie in $\mathbb{Z}[\varphi]$, whereas $\varphi^2/3=(1+\varphi)/3$ does not, so every piece is strictly shorter than $\varphi^2/3$. The condition $b\ge\varphi^{-l}$ excludes the first cell, at $0$, and the claim follows.

*The constant is the smallest.* Let $M\equiv 6\pmod 8$. Modulo $3$ the Lucas numbers have period $8$, namely $2,1,0,1,1,2,0,2$, so $3\mid L_M$. Put $n+1=L_M/3$ and $l=M-2$; then $n+1<\varphi^l$. For $0\le j<M$ we have $L_M\varphi^{-j}=L_{M-j}-(-1)^j\varphi^{j-M}+\varphi^{-M-j}$. If $j\ge 1$ and some $m\varphi^j$ lies in $(n,n+1)$, then $j\le M-3$, and its distance $s$ to $n+1$ is $\varphi^j$ times the fractional part of $L_M\varphi^{-j}/3$. If $3\nmid L_{M-j}$, that fractional part is at least $(1-\varphi^{-3})/3>0.254$, and $s<1$ forces $j\le 2$. If $3\mid L_{M-j}$, then $j$ is a multiple of $4$ and $M-j\ge 6$, the fractional part exceeds $0.98$, and $s>1$, a contradiction. For $j=2$, $L_{M-2}\equiv 1\pmod 3$ gives $s=\frac{\varphi^2}{3}(1-\sqrt5\,\varphi^{-M})$; since $(n,n+1)$ contains only one boundary with $j\in\{1,2\}$, this is its only boundary. So a gap of length $s$ remains just to the left of $n+1$, and letting $M\to\infty$ shows that $\varphi^2/3$ cannot be lowered.

*The number of readout strings.* Every readout is nondecreasing in $x$, so different cells give different strings. The interior of $[0,1)$ contains no boundary of level $0$ and $\lfloor\varphi^l\rfloor$ boundaries of each level $l\ge 1$, all distinct, so levels $0$ through $N$ give $1+\sum_{l=1}^{N}\lfloor\varphi^l\rfloor$ strings. From $L_l=\varphi^l+(-1/\varphi)^l$ we get $\lfloor\varphi^l\rfloor=L_l$ for odd $l$ and $\lfloor\varphi^l\rfloor=L_l-1$ for even $l\ge 2$, and $\sum_{l=1}^{N}L_l=L_{N+2}-3$ yields $L_{N+2}-2-\lfloor N/2\rfloor$. The sequence is OEIS A020956 (at index $N+1$).

*The scale of $\{1,3\}$.* Let $\lambda>1$ satisfy $\lambda^3=\lambda^2+1$ and put $u=1/\lambda$, so that $u^3=1-u$. The polynomial $z^3+z-1$ has no rational root, so $1,u,u^2$ are linearly independent over $\mathbb{Q}$. As in the golden case, rescale so that a cell of level $l$ has length $1$; the boundaries of levels $0$ through $l$ are then the points of $X=\{m\lambda^t: m\ge1,\ t\ge0\}$ below $\lambda^l$. It suffices to prove that for every $0<\varepsilon<u^2$ there are arbitrarily large integers $n$ for which $(n+\varepsilon,n+1)$ contains no point of $X$. Then choose $l$ with $\lambda^l>n+1$ and put $a=(n+\varepsilon)/\lambda^l$ and $b=(n+1-\varepsilon)/\lambda^l$: the two numbers share a cell at each of the levels $0$ through $l$, while $\lambda^l(b-a)=1-2\varepsilon$. Below, $\{\cdot\}$ denotes the fractional part.

*The test at each level.* Write $u^t=a_t+b_tu+c_tu^2$ with integers $a_t,b_t,c_t$. From $u^3=1-u$ one gets $(a_{t+1},b_{t+1},c_{t+1})=(c_t,\ a_t-c_t,\ b_t)$, so for $t=2,\dots,8$ the pairs $(b_t,c_t)$ are $(0,1)$, $(-1,0)$, $(1,-1)$, $(1,1)$, $(-2,1)$, $(0,-2)$, $(3,0)$, and among $t\le 8$ only $t=0,1,3,8$ have $c_t=0$. For an integer $n\ge1$ put $x=\{nu\}$ and $y=\{nu^2\}$; then $nu^t$ and $b_tx+c_ty$ differ by an integer. Let $t\ge1$. The cell $(n,n+1)$ contains a multiple of $\lambda^t$ exactly when some integer $m$ satisfies $nu^t<m<nu^t+u^t$, that is, when $\{nu^t\}>1-u^t$; there is at most one such multiple, and its distance from $n$ is $\lambda^t(1-\{nu^t\})$.

*Lemma: $c_t=0$ exactly when $t\in\{0,1,3,8\}$.* From $u^8=-2+3u=1+3(u-1)$ one gets $u^{r+8s}=\sum_{k}\binom{s}{k}3^k\,u^r(u-1)^k$. Let $d_{r,k}$ be the coefficient of $u^2$ when $u^r(u-1)^k$ is expanded in $1,u,u^2$. Then $c_{r+8s}=\sum_k\binom{s}{k}3^kd_{r,k}$, and in particular $c_{r+8s}\equiv c_r\pmod 3$. For $r=2,4,5,6,7$ the values $c_r=1,-1,1,1,-2$ are not divisible by $3$, so $c_{r+8s}\ne0$. For $r=1,3$ one has $d_{r,0}=0$, $d_{1,1}=1$ and $d_{3,1}=-1$; with $\binom{s}{k}=\frac{s}{k}\binom{s-1}{k-1}$ this gives

$$
c_{r+8s}=3s\Bigl[d_{r,1}+\sum_{k\ge2}\frac{3^{k-1}}{k}\binom{s-1}{k-1}d_{r,k}\Bigr].
$$

For $k\ge2$ the fraction $3^{k-1}/k$ in lowest terms has a numerator divisible by $3$ and a denominator not divisible by $3$, so for $s\ge1$ the bracket is $\pm1$ plus a rational number of the same kind and is not zero: $c_{r+8s}$ vanishes only for $s=0$. For $r=0$ one has $d_{0,0}=d_{0,1}=0$ and $d_{0,2}=1$, and $(u-1)^3=2u-3u^2$ gives $d_{0,3}=-3$; with $\binom{s}{k}=\frac{s(s-1)}{k(k-1)}\binom{s-2}{k-2}$ this gives

$$
c_{8s}=\frac{9s(s-1)}{2}\Bigl[1-3(s-2)+\sum_{k\ge4}\frac{2\cdot3^{k-2}}{k(k-1)}\binom{s-2}{k-2}d_{0,k}\Bigr].
$$

For $k\ge4$ the fraction $\frac{2\cdot3^{k-2}}{k(k-1)}$ in lowest terms again has a numerator divisible by $3$ and a denominator not divisible by $3$, so for $s\ge2$ the bracket is not zero: $c_{8s}$ vanishes only for $s=0,1$.

*A single boundary, at the left end.* Put $\delta=\varepsilon u^3$, so that $\delta<u^5$. Let the integer $n$ satisfy $0<x<\delta$. Level $1$: $\{nu\}=x<u^3=1-u$, so the cell contains no multiple of $\lambda$. Level $3$: $\{nu^3\}=\{n-nu\}=1-x>1-u^3$, so the cell contains one multiple of $\lambda^3$, at distance $\lambda^3x<\varepsilon$ from $n$. Level $8$: $\{nu^8\}=\{3x\}=3x<3u^3=1-u^8$, so there is none. Every other level $t\ge2$ has $c_t\ne0$. On the strip $\{(x,y)\in[0,1)^2: 0<x<\delta\}$ let $W_t$ be the set of points with $\{b_tx+c_ty\}>1-u^t$. For fixed $x$ the map $y\mapsto\{c_ty+b_tx\}$ preserves length on the circle, so the section of $W_t$ at this $x$ has length $u^t$. The section of $W_2$ is $(1-u^2,1)$. The section $(1-u^5-x,\,1-x)$ of $W_5$ lies inside it, because $x<u^3=u^2-u^5$; the section of $W_6$ is given by $\{y-2x\}>1-u^6$ and lies inside it except for a part contained in $[0,2x)$. Hence the set $G$ of points of the strip that belong to no $W_t$ ($t\ge2$, $t\ne3,8$) has a section at $x$ of length at least

$$
1-u^2-2x-u^4-u^7-\sum_{t\ge9}u^t=u^5-2x .
$$

Here $\sum_{t\ge9}u^t=u^9/(1-u)=u^6$, and reducing every power to $1,u,u^2$ by $u^3=1-u$ gives $1-u^2-u^4-u^6-u^7=u^5$. So the area of $G$ is at least $\delta(u^5-\delta)>0$.

*Picking the integers.* The set $G_T\supseteq G$ defined with the $W_t$ for $t<T$ only is a finite union of polygons. Since $1,u,u^2$ are linearly independent, the points $(\{nu\},\{nu^2\})$ are uniformly distributed in $[0,1)^2$ by the equidistribution theorem of Weyl (1916), so at least $\bigl(\delta(u^5-\delta)-o(1)\bigr)N$ of the integers $n\le N$ fall into $G_T$. On the other hand each $m\lambda^t$ not exceeding $N+1$ lies in at most one cell, so at most $\sum_{t\ge T}(N+1)u^t=(N+1)u^{T-3}$ of the integers $n\le N$ have a boundary of some level $t\ge T$ in their cell. Choose $T$ with $u^{T-3}<\delta(u^5-\delta)/2$. Then, as $N$ grows, more and more integers $n$ satisfy $0<x<\delta$ and have no boundary in their cell other than that multiple of $\lambda^3$. For such $n$ the interval $(n+\varepsilon,n+1)$ contains no point of $X$, which proves the claim. For example, $(894,895)$ contains the single boundary $284\lambda^3=894.0033\ldots$, and $(41653,41654)$ contains the single boundary $13232\lambda^3=41653.00004\ldots$ (a computer-assisted proof: two programs that share no code decide every level with rational interval bounds).

*The $g$-th roots of $\varphi$.* Let $g\ge2$ and $\beta=\varphi^{1/g}$ (so $S=\{g,2g\}$); the constant is again exactly $\varphi^2/3$. The boundaries include all boundaries of the golden case, so the constant is at most $\varphi^2/3$. Conversely, fix $0<\sigma<\varphi^2/3$. It suffices to find an integer $w\ge2$ for which $(w-\sigma,w)$ contains no point $m\beta^t$ ($m,t\ge1$): then choose $l$ with $\beta^l>w$ and, for small $\eta>0$, put $a=(w-\sigma+\eta)/\beta^l$ and $b=(w-\eta)/\beta^l$; we have $\beta^{-l}\le b<1$, none of the levels $0$ through $l$ separates the two numbers, and $\beta^l(b-a)=\sigma-2\eta$.

*The test at each level.* Write $t=gk+r$ with $0\le r<g$, where $k\ge1$ if $r=0$ and $k\ge0$ if $r\ge1$. Since $\sigma\beta^{-t}<1$, the interval $(w-\sigma,w)$ contains a multiple of $\beta^t$ exactly when $0<\{w\beta^{-t}\}<\sigma\beta^{-t}$. From $\varphi^{-k}=(-1)^k(F_{k-1}-F_k/\varphi)$ ($F_{-1}=1$, $F_0=0$) we get $\{w\beta^{-t}\}=\{(-1)^k(F_{k-1}A_r-F_k\Psi_r)\}$, where $A_r=\{w\beta^{-r}\}$ and $\Psi_r=\{w\beta^{-r}/\varphi\}$, and $A_0=0$. For $0<s<\varphi^2/3$ let $Z(s)$ be the set of $\theta\in[0,1)$ with $\{(-1)^{k+1}F_k\theta\}\notin(0,s\varphi^{-k})$ for all $k\ge1$, and let $E(s)$ be the set of $(A,\Psi)\in[0,1)^2$ with $\{(-1)^k(F_{k-1}A-F_k\Psi)\}\notin(0,s\varphi^{-k})$ for all $k\ge0$. So $w$ is suitable exactly when the point $P_w=(\Psi_0,A_1,\Psi_1,\dots,A_{g-1},\Psi_{g-1})$ lies in $G=Z(\sigma)\times\prod_{r=1}^{g-1}E(\sigma\beta^{-r})$.

*Picking the integers.* First consider the degree $h\le g$ of $\beta$ over $\mathbb{Q}(\varphi)$. The roots of its minimal polynomial are all roots of $z^g=\varphi$ and have absolute value $\beta$, so the absolute value of the constant term, $y=\beta^h=\varphi^{h/g}$, belongs to $\mathbb{Q}(\varphi)$. Here $y$ is an algebraic integer, $1<y\le\varphi$, and $y^g=\varphi^h$ shows that its conjugate is $\pm1/y$, so $y+1/y$ or $y-1/y$ is an integer. The former lies in $(2,\sqrt5]$ and is not an integer; the latter lies in $(0,1]$ and is an integer only for $y=\varphi$. Hence $h=g$, and therefore $1,1/\varphi,\beta^{-r},\beta^{-r}/\varphi$ ($1\le r<g$) are linearly independent over $\mathbb{Q}$. By the equidistribution theorem of Weyl (1916) the points $P_w$ are uniformly distributed in $[0,1)^{2g-1}$. The set $G_T\supseteq G$ defined by the conditions with $t<T$ only is made up of finitely many polytopes, so at least $(|G|-o(1))N$ of the integers $w\le N$ fall into $G_T$, where $|G|$ is the measure of $G$. On the other hand each $m\beta^t$ lies in at most one interval $(w-\sigma,w)$, so at most $N\sum_{t\ge T}\beta^{-t}$ of the integers $w\le N$ meet a boundary of some level $t\ge T$. If $|G|>0$, choose $T$ so that this sum is less than $|G|/2$; then a positive proportion of the integers $w$ is suitable. It remains to prove that $Z(s)$ and $E(s)$ have positive measure.

*$Z(s)$ has positive measure.* At $\theta=\frac23$ the number $\{(-1)^{k+1}2F_k/3\}$ is $0$ when $4\mid k$ and is $\frac13$ or $\frac23$ otherwise; it is $\frac23$ for $k=1$ and $\frac13$ for $k=2$. Put $\delta=\min(\frac13-s/\varphi^2,\,0.009)$ and $\theta=\frac23+u$ with $0<u<\delta$. For $k=1$ the fractional part is $\frac23+u>s/\varphi$, and for $k=2$ it is $\frac13-u>s/\varphi^2$. Let $k\ge3$ with $F_k\delta\le0.12$: if $4\mid k$ the fractional part is $1-F_ku\ge0.88$, and otherwise it stays within $0.12$ of $\frac13$ or $\frac23$; in both cases it exceeds $0.21>s\varphi^{-3}$, and the condition holds. Let $K$ be the least index with $F_K\delta>0.12$; since $13\times0.009<0.12$, we have $K\ge8$. For $k\ge K$, as $u$ runs through $(0,\delta)$ the number $F_ku$ runs through an interval of length $F_k\delta$, which meets at most $F_k\delta+2$ integer translates of the forbidden interval of length $s\varphi^{-k}$, so the set of $u$ violating the condition has measure at most $(\delta+2/F_k)s\varphi^{-k}$. From $\varphi^{k-2}\le F_k\le\varphi^{k-1}$ we get $\varphi^{1-K}<\delta/0.12$, and the sum over $k\ge K$ is less than $(1+2/0.12)\,s\varphi^{2-K}\delta<0.86\,\delta$. So $Z(s)$ has measure greater than $0.14\,\delta$.

*$E(s)$ has positive measure.* Take $s<s'<\varphi^2/3$, $\theta\in Z(s')$ and $0<\alpha<s'-s$, and consider the point $(A,\Psi)=(1-\alpha,\theta-\alpha/\varphi)$, with $\Psi$ taken modulo $1$. For $k=0$ the fractional part is $1-\alpha>s$. For $k\ge1$ put $f=\{(-1)^{k+1}F_k\theta\}$; the fractional part equals $\{f-\alpha\varphi^{-k}\}$. If $f=0$ it is $1-\alpha\varphi^{-k}>s\varphi^{-k}$; otherwise $f\ge s'\varphi^{-k}$ and it is $f-\alpha\varphi^{-k}>s\varphi^{-k}$. So the point belongs to $E(s)$. The map $(\alpha,\theta)\mapsto(A,\Psi)$ is injective and preserves area, so the measure of $E(s)$ is at least $(s'-s)$ times that of $Z(s')$, which is positive. This proves the claim. For example, for $\beta=\sqrt\varphi$ there is a gap of length $0.872677\ldots$ just to the left of $w=6323053$ (a computer-assisted proof: two programs that share no code, one with interval arithmetic and one with integer arithmetic, decide every level).

*The $g$-th roots of $\lambda$.* Let $g\ge2$ and $\beta=\lambda^{1/g}$ (so $S=\{g,3g\}$); the constant is again $1$. A difference of one cell always suffices. For the converse it is enough to show that for every $0<\varepsilon<u^2$ there are integers $n\ge1$ for which $(n+\varepsilon,n+1)$ contains no point $m\beta^t$ ($m,t\ge1$); then $l$ with $\beta^l>n+1$ and $a$, $b$ are chosen as for $\lambda$. Put $v=1/\beta$, so that $v^g=u$, and write $t=gk+r$ with $0\le r<g$. Since $\beta^t=\lambda^k\beta^r$, the boundaries of the levels $t\equiv r\pmod g$ in $(n,n+1)$ are $\beta^r$ times the points of $X$ in $(nv^r,(n+1)v^r)$; for $r\ge1$ the integers in that interval ($k=0$) count as well.

*One residue class at a time.* Write $G(\varepsilon)$ for the set $G$ constructed above for the given $\varepsilon$. If $(\{nu\},\{nu^2\})\in G(\varepsilon)$, then $(n+\varepsilon,n+1)$ contains no boundary of a level $t\equiv0$; this is the case of $\lambda$. For $1\le r<g$ put $p=\lfloor nv^r\rfloor$ and $\tau=\{nv^r\}$. If $(\{pu\},\{pu^2\})\in G(\varepsilon v^r)$ and $0<\tau<1-v^r$, then $p\ge1$, and $(v^r(n+\varepsilon),v^r(n+1))=(p+\tau+\varepsilon v^r,\,p+\tau+v^r)$ lies in $(p+\varepsilon v^r,p+1)$, which contains no point of $X$; so $(n+\varepsilon,n+1)$ contains no boundary of a level $t\equiv r$. Since $nv^ru^k=pu^k+\tau u^k$, this condition says that $Q_r=(\{nv^r\},\{nv^ru\},\{nv^ru^2\})$ lies in the image $E_r$ of $G(\varepsilon v^r)\times(0,1-v^r)$ under $(x,y,\tau)\mapsto(\tau,\,x+\tau u,\,y+\tau u^2)$, taken modulo $1$. This map is injective and preserves volume, so the volume of $E_r$ is $1-v^r$ times the area of $G(\varepsilon v^r)$, which is positive.

*The degree of $\beta$.* Let $h\le g$ be the degree of $\beta$ over $\mathbb{Q}(\lambda)$. The roots of its minimal polynomial are all roots of $z^g=\lambda$ and have absolute value $\beta$, so the absolute value $\beta^h$ of the constant term belongs to $\mathbb{Q}(\lambda)$, and so does $\eta=\beta^d$ with $d=\gcd(h,g)$. Since $\beta$ is a root of $z^d-\eta$, we have $h\le d$, hence $h=d$ divides $g$. Suppose $h<g$. Then $\eta=\lambda^{h/g}$ satisfies $1<\eta\le\sqrt\lambda<1.25$. The polynomial $z^3-z^2-1$ has only one real root, because its local maximum, at $z=0$, is negative; so the two other conjugates of $\lambda$ are complex, of equal absolute value $\lambda^{-1/2}<1$, and the two corresponding images $\eta',\eta''$ of $\eta$ also have absolute value less than $1$. The product $(\eta-1)(\eta'-1)(\eta''-1)$ is the norm of a nonzero algebraic integer, hence a nonzero integer, but its absolute value is less than $4(\eta-1)<1$, a contradiction. Hence $h=g$, and $\beta$ has degree $3g$ over $\mathbb{Q}$. So $v$ has degree $3g$ as well, and $1,v,\dots,v^{3g-1}$ are linearly independent over $\mathbb{Q}$.

*Picking the integers.* The coordinates of $P_n=(\{nu\},\{nu^2\},Q_1,\dots,Q_{g-1})$ are the fractional parts of $nv^e$ for $e=1,\dots,3g-1$, each exponent exactly once, so by the equidistribution theorem of Weyl (1916) the points $P_n$ are uniformly distributed in $[0,1)^{3g-1}$. Let $\mu>0$ be the product of the area of $G(\varepsilon)$ and the volumes of the $E_r$. Replacing each set $G$ by the corresponding $G_T$ gives a set made up of finitely many polytopes, of volume at least $\mu$, so at least $(\mu-o(1))N$ of the integers $n\le N$ have $P_n$ in it, and for these no level $t<gT$ has a boundary in $(n+\varepsilon,n+1)$. Each $m\beta^t$ lies in at most one cell, so at most $(N+1)\sum_{t\ge gT}v^t$ of the integers $n\le N$ have a boundary of some level $t\ge gT$ in their cell. Choose $T$ so that this sum is less than $\mu/2$; then a positive proportion of the integers $n$ is suitable, which proves the claim. For example, for $\beta=\sqrt\lambda$ the cell $(1493441,1493442)$ contains an uncut stretch of length $0.999711\ldots$ (a computer-assisted proof: two programs that share no code, one with exact fractions and one with integer arithmetic, decide every level).

*The plastic scale.* Let $\rho>1$ satisfy $\rho^3=\rho+1$ ($\rho=1.3247\ldots$) and put $u=1/\rho$, so that $u^2+u^3=1$; since $z^5+z-1=(z^2-z+1)(z^3+z^2-1)$, also $u+u^5=1$, so both $\{2,3\}$ and $\{1,5\}$ refine exactly at this scale. Here too the constant is $1$. The polynomial $f(z)=z^3+z^2-1$ has no rational root, so $1,u,u^2$ are linearly independent over $\mathbb{Q}$; the other two roots of $f$ are complex conjugates $\alpha,\bar\alpha$ with $\alpha=-\frac{1+u}{2}+is$, $s=0.7448\ldots$, and $\lvert\alpha\rvert^2=1/u$. Rescaling as in the case of $\lambda$, it suffices to prove that for every $0<\varepsilon<\frac12$ there are arbitrarily large integers $n$ for which the closed interval $[n+\varepsilon,n+1-\varepsilon]$ contains no point of $X=\{m\rho^t: m\ge1,\ t\ge0\}$; then take $\rho^l>n+1$, $a=(n+\varepsilon)/\rho^l$ and $b=(n+1-\varepsilon)/\rho^l$, so that $\rho^l(b-a)=1-2\varepsilon$. Unlike the case of $\lambda$, a cell cannot be left with a single boundary: Rayleigh's statement with $x=u^2$ and with $x=u$ gives every cell $(n,n+1)$ exactly one boundary of level $2$ or $3$ and exactly one of level $1$ or $5$. In the cells sought, all boundaries stay close to the two ends and none lies in the middle.

*The test at each level.* Write $u^t=a_t+b_tu+c_tu^2$ with integers $a_t,b_t,c_t$; this holds for every integer $t$, because $u^{-1}=u+u^2$. From $u^3=1-u^2$ one gets $(a_{t+1},b_{t+1},c_{t+1})=(c_t,\ a_t,\ b_t-c_t)$, so $b_{t+2}=c_t$. As in the case of $\lambda$, put $x=\{nu\}$, $y=\{nu^2\}$ and $\theta_t=\{b_tx+c_ty\}$; for $t\ge1$ the cell $(n,n+1)$ contains a multiple of $\rho^t$ exactly when $\theta_t>1-u^t$, there is at most one such multiple, and its distance from $n$ is $\rho^t(1-\theta_t)$. Let $E=\{1,2,3,5,7,14,16\}$; for $t\in E$ the pairs $(b_t,c_t)$ are $(1,0)$, $(0,1)$, $(0,-1)$, $(-1,0)$, $(0,2)$, $(4,0)$, $(0,-7)$.

*Lemma: for $t\ge0$, $c_t=0$ exactly when $t\in\{0,1,5,14\}$.* Hence $b_t=0$ exactly when $t\in\{0,2,3,7,16\}$ (since $b_0=0$, $b_1=1$ and $b_t=c_{t-2}$), and $E$ is precisely the set of levels $t\ge1$ with $b_tc_t=0$. The proof is that of the lemma for $\lambda$, with $u^8$ replaced by $u^{13}=4-3u-3u^2=1+3w$, where $w=1-u-u^2$. Let $d_{r,k}$ be the coefficient of $u^2$ in $u^rw^k$; then $c_{r+13s}=\sum_k\binom sk3^kd_{r,k}$ and $c_{r+13s}\equiv c_r\pmod3$. For $r=0,\dots,12$ the values $c_r$ are $0,0,1,-1,1,0,-1,2,-2,1,1,-3,4$, and only $r=0,1,5,11$ give multiples of $3$. For the class of $11$ use the base $r=-2$ instead: $u^{-2}=1+u$, so $c_{-2}=0$. For $r=0,5,-2$ one has $d_{r,0}=0$, and $w$, $u^5w=2-2u-u^2$ and $u^{-2}w=-u^2$ give $d_{r,1}=-1$; the formula for $c_{r+8s}$ above, with $8$ replaced by $13$, shows that $c_{r+13s}\ne0$ for $s\ge1$. For $r=1$ one has $uw=u-1$, $uw^2=-2+2u+u^2$ and $uw^3=-4+3u+3u^2$, that is, $d_{1,0}=d_{1,1}=0$, $d_{1,2}=1$ and $d_{1,3}=3$, so

$$
c_{1+13s}=\frac{9s(s-1)}{2}\Bigl[1+3(s-2)+\sum_{k\ge4}\frac{2\cdot3^{k-2}}{k(k-1)}\binom{s-2}{k-2}d_{1,k}\Bigr],
$$

and for the same reason as before the bracket is not zero for $s\ge2$: the only zeros in this class are $t=1,14$.

*The endpoint levels in a corner of $P$.* Take the point $P=(1-u,0)$ of the torus $[0,1)^2$, let $0<\eta\le\frac1{30}$, and let $R_\eta$ be the corner of the points $(x,y)=(1-u+\xi,\,1+\zeta)$ with $-\eta<\xi,\zeta<0$. At level $1$, $\theta_1=1-u+\xi<1-u$; at level $3$, $\theta_3=\lvert\zeta\rvert<u^2=1-u^3$; at level $14$, $\theta_{14}=1-u^{14}+4\xi$ (by $c_{14}=0$); at level $16$, $\theta_{16}=7\lvert\zeta\rvert<1-u^{16}$: these four levels have no boundary in the cell. At levels $2$ and $7$ the values of $\theta$ are $1-\lvert\zeta\rvert$ and $1-2\lvert\zeta\rvert$, each giving one boundary, at distance $\rho^2\lvert\zeta\rvert$ and $2\rho^7\lvert\zeta\rvert$ from $n$; at level $5$, $\theta_5=u+\lvert\xi\rvert$ gives one boundary, at distance $\rho^5\lvert\xi\rvert$ from $n+1$ (by $1-u=u^5$). So if no other level has a boundary, the longest uncut stretch of the cell is $1-2\rho^7\lvert\zeta\rvert-\rho^5\lvert\xi\rvert$.

*No other level reaches $P$.* Let $t\ge1$ with $t\notin E$. At $P$ one has $\theta_t=\{-b_tu\}=1-\{b_tu\}$, which lies in the closed interval $[1-u^t,1]$ exactly when $\{b_tu\}\le u^t$. Since $b_tu$ is irrational and $\{b_tu\}=u^t$ would force $c_t=0$, it suffices to exclude $\gamma_1=b_tu-m\in(0,u^t)$ for an integer $m$. Among $t\le5$ only $t=4$ remains, where $b_4=1$ and $u>u^4$. Let $t\ge6$; then $\gamma_2=u^t-\gamma_1=a_t+m+c_tu^2$ lies in $(0,u^t)$ as well. Replace $u$ by $\alpha$ and let $X,Y$ be the images of $\gamma_1,\gamma_2$, so that $X+Y=\alpha^t$. The norms of $\gamma_1,\gamma_2$ are $\gamma_1\lvert X\rvert^2$ and $\gamma_2\lvert Y\rvert^2$, both positive integers, so

$$
u^t=\gamma_1+\gamma_2\ge\frac{1}{\min(\lvert X\rvert,\lvert Y\rvert)^2}.
$$

On the other hand $c_t=\sum_r r^t/f'(r)$, the sum running over the three roots $r$ of $f$, so $b_t=Au^t+B\alpha^t+\bar B\bar\alpha^t$ with $A=1/(u^3(3u+2))$ and $B=1/(\alpha^3(3\alpha+2))$. Put $v=\alpha-u$. Then $X=b_tv+\gamma_1$, and

$$
\frac{X}{\alpha^t}=vB+v\bar B\Bigl(\frac{\bar\alpha}{\alpha}\Bigr)^t+e,\qquad \lvert e\rvert\le\frac{\lvert v\rvert Au^t+\gamma_1}{\lvert\alpha\rvert^t}<(\lvert v\rvert A+1)\,u^{3t/2}\le(\lvert v\rvert A+1)\,u^9<0.1575 .
$$

From $f'(\alpha)=v(\alpha-\bar\alpha)$ one gets $vB=1/(2is\alpha^2)$, whose real part is exactly $\frac12$. Write $vB=\frac12-i\kappa$ with $\kappa=0.0822\ldots$, and $R=\lvert vB\rvert=u/(2s)=0.5067\ldots$, so that $R^2=\frac14+\kappa^2$. Hence $vB+v\bar B(\bar\alpha/\alpha)^t$ lies on the circle with centre $vB$ through $0$ and $1$, and every point $z$ of this circle satisfies $\min(\lvert z\rvert,\lvert1-z\rvert)\le\sqrt{2R(R+\kappa)}=0.7726\ldots$. Since $Y/\alpha^t=1-X/\alpha^t$, this gives $\min(\lvert X\rvert,\lvert Y\rvert)<0.931\,\lvert\alpha\rvert^t$, and the inequality above becomes $u^t>u^t/0.931^2$, a contradiction. So $\theta_t(P)$ has a positive distance $d_t$ from $[1-u^t,1]$. Let $\lVert\cdot\rVert$ denote the distance to the nearest integer and take $m=\lfloor b_tu\rfloor$. Then $1-\{b_tu\}\ge\lVert b_tu\rVert$, and $\{b_tu\}-u^t=-(a_t+m+c_tu^2)$ is the distance from $c_tu^2$ to the integer $-(a_t+m)$, so $d_t\ge\min(\lVert b_tu\rVert,\lVert c_tu^2\rVert)$.

*Good points near $P$.* By Roth's theorem (1955), each of the cubic irrationals $u$ and $u^2$ has only finitely many rational approximations $p/q$ closer to it than $q^{-5/2}$, so there is a constant $c_*>0$ with $\lVert qu\rVert\ge c_*\lvert q\rvert^{-3/2}$ and $\lVert qu^2\rVert\ge c_*\lvert q\rvert^{-3/2}$ for all integers $q\ne0$, and hence $d_t\ge c_*M_t^{-3/2}$ with $M_t=\max(\lvert b_t\rvert,\lvert c_t\rvert)$. By the closed form, $M_t\le C_b\lvert\alpha\rvert^t$ with $C_b=(A+2\lvert B\rvert)/u=1.4703\ldots$. On $R_\eta$, $\theta_t$ differs from $\theta_t(P)$ modulo $1$ by less than $(\lvert b_t\rvert+\lvert c_t\rvert)\eta\le2M_t\eta$. So a level $t\notin E$ can have a boundary at some point of $R_\eta$ only if $2M_t\eta>d_t\ge c_*M_t^{-3/2}$, which happens only for $t>t_\eta$, where $t_\eta\to\infty$ as $\eta\to0$. Let $H_t$ be the set of points of $R_\eta$ with $\theta_t>1-u^t$. For fixed $\zeta$, the values of $\xi$ in an interval of length $\eta$ with $\theta_t>1-u^t$ form a set of length at most $u^t(\lvert b_t\rvert\eta+1)/\lvert b_t\rvert$, because $b_t\xi$ runs through an interval of length $\lvert b_t\rvert\eta$, which meets the windows, repeated with period $1$ and each of length $u^t$, in length at most $u^t(\lvert b_t\rvert\eta+1)$. Integrating over $\zeta$, and then exchanging the roles of the two coordinates, gives $\lvert H_t\rvert\le\eta^2u^t+\eta u^t/M_t$. With $1/(M_t\eta)<2M_t^{3/2}/c_*$ and $u^t\lvert\alpha\rvert^{3t/2}=u^{t/4}$,

$$
\frac{1}{\eta^2}\sum_{t>t_\eta,\ t\notin E}\lvert H_t\rvert\le\Bigl(1+\frac{2C_b^{3/2}}{c_*}\Bigr)\sum_{t>t_\eta}u^{t/4},
$$

and the right side tends to $0$ as $\eta\to0$. So for small enough $\eta$ the set $G$ of points of $R_\eta$ in no $H_t$ has area at least $\eta^2/2$. Roth's theorem gives no value for $c_*$, so the proof does not say how small $\eta$ must be.

*Picking the integers.* Take also $\eta\le\varepsilon/(2\rho^7)$. As in the case of $\lambda$, the set $G_T\supseteq G$ defined with the levels $t<T$ only is a finite union of polygons, so by the theorem of Weyl (1916) at least $(\eta^2/2-o(1))N$ of the integers $n\le N$ have their point $(x,y)$ in $G_T$, while at most $(N+1)u^T/(1-u)$ of them have a boundary of some level $t\ge T$ in their cell. Choose $T>16$ with $u^T/(1-u)<\eta^2/4$. Then a positive proportion of the integers $n$ have no boundary of a level $t\notin E$ in their cell, while the levels of $E$ cut the cell only at $n+\rho^2\lvert\zeta\rvert$ and $n+2\rho^7\lvert\zeta\rvert$, both below $n+\varepsilon$, and at $n+1-\rho^5\lvert\xi\rvert$, above $n+1-\varepsilon$. For such $n$ the interval $[n+\varepsilon,n+1-\varepsilon]$ contains no point of $X$, which proves the claim. For example, the cells $(3567740,3567741)$ and $(675298253,675298254)$ both lie in this corner, each contains only the three boundaries of levels $2$, $7$ and $5$, and their longest uncut stretches, $0.996612\ldots$ and $0.999901\ldots$, both equal $1-2\rho^7\lvert\zeta\rvert-\rho^5\lvert\xi\rvert$ (a computer-assisted proof: two programs that share no code decide every level exactly).

*The $g$-th roots of $\rho$.* Let $g\ge2$ and $\beta=\rho^{1/g}$ (so $S=\{2g,3g\}$ or $\{g,5g\}$); the constant is again $1$. The proof follows the argument above for the $g$-th roots of $\lambda$, with $\rho$ in place of $\lambda$ and three further changes. First, for $0<\varepsilon<\frac12$ the interval is the closed interval $[n+\varepsilon,n+1-\varepsilon]$, $G(\varepsilon)$ is the set $G$ constructed above for $\rho$ (it depends on $\varepsilon$), and $G_T$ is taken as above with $T>16$. Second, for $1\le r<g$ the condition becomes $(\{pu\},\{pu^2\})\in G(\varepsilon v^r)$ and $0<\tau<1-v^r$: then $[v^r(n+\varepsilon),v^r(n+1-\varepsilon)]=[p+\tau+\varepsilon v^r,\,p+\tau+v^r-\varepsilon v^r]$ lies in $[p+\varepsilon v^r,\,p+1-\varepsilon v^r]$, which contains no point of $X$. Third, in the computation of the degree of $\beta$, the other two conjugates of $\rho$ are $1/\alpha$ and $1/\bar\alpha$, both of absolute value $\rho^{-1/2}<1$ because $\lvert\alpha\rvert^2=1/u$, and $1<\eta\le\sqrt\rho<1.16$; this gives the same contradiction, so $\beta$ has degree $3g$ over $\mathbb{Q}$.

*The other scales.* For the remaining scales with exact refinement the constant is undetermined.

References: Rayleigh, J. W. S. 1894. *The Theory of Sound*. 2nd ed. Vol. 1. London: Macmillan, §92a, p. 123. Beatty, S. 1926. "Problem 3173." *American Mathematical Monthly* 33 (3): 159. [doi:10.2307/2300153](https://doi.org/10.2307/2300153). OEIS Foundation. "A020956." *The On-Line Encyclopedia of Integer Sequences*. [oeis.org/A020956](https://oeis.org/A020956). Weyl, H. 1916. "Über die Gleichverteilung von Zahlen mod. Eins." *Mathematische Annalen* 77 (3): 313–352. [doi:10.1007/BF01475864](https://doi.org/10.1007/BF01475864). Roth, K. F. 1955. "Rational Approximations to Algebraic Numbers." *Mathematika* 2 (1): 1–20. [doi:10.1112/S0025579300000644](https://doi.org/10.1112/S0025579300000644).

## H.11 Autonomous Projections of Rotation-Invariant Diffusions and Their Equilibrium Laws {#sec-appendix-h-autonomous-projection}

This section proves the classification used in [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-projected-diffusion-memory): when some, but not all, coordinates of a rotation-invariant diffusion are watched, it says when those coordinates predict their own future (manual derivation).

**Setting.** Take integers $1\le k<d$, $Px=(x_1,\dots,x_k)$, $r=|x|$, and the diffusion generator

$$
Lf=c(r)\,x\cdot\nabla f+\tfrac12\sum_{i,j}\bigl[a(r)\delta_{ij}+b(r)x_ix_j\bigr]\partial_i\partial_jf .
$$

The drift $c(r)x$ and the covariance $\Sigma=a(r)I+b(r)xx^{\mathsf T}$ are continuous on $\mathbb R^d$, and $\Sigma$ is positive definite everywhere. Let $X$ be a time-homogeneous stationary Markov process with continuous paths and equilibrium law $\pi$, such that $\varphi(X_t)-\varphi(X_0)-\int_0^tL\varphi(X_s)\,ds$ is a martingale for every $\varphi\in C_c^\infty(\mathbb R^d)$. Assume that $\pi$ is rotation-invariant, or that it has a density that is positive almost everywhere. Write $T_tg(x)=\mathbb E[g(X_t)\mid X_0=x]$. The claim is that the following two statements are equivalent:

1. for all $t>0$ and all bounded measurable $g$, $T_t(g\circ P)$ depends almost everywhere on $Px$ only;
2. There exist constants $a_0>0$, $b_0\ge0$, $2c_0<b_0$ such that $a(r)=a_0$ for $r\ge0$, and $b(r)=b_0$, $c(r)=c_0$ for $r>0$. The values $b(0),c(0)$ are arbitrary: they multiply $xx^{\mathsf T}$ and $x$ at $x=0$ and hence do not affect the generator. Use the constant representatives, denoted by $a=a_0$, $b=b_0$, $c=c_0$ below. In addition, $\pi$ is the Gaussian law $N(0,\sigma^2I)$ with $\sigma^2=a/(-2c)$ when $b=0$, and the Student law with density proportional to $(a+br^2)^{-(n+d)/2}$ and $n=1-2c/b$ degrees of freedom when $b>0$.

Every triple of constant representatives satisfying the inequalities in 2 occurs, and condition 2 does not mention $k$, so if one projection evolves autonomously then orthogonal projections of every rank do. When $X$ is reversible, statement 1 is also equivalent to $PX$ being a Markov process in its own history, by the three-time identity in [@rem-ch39-projected-diffusion-memory].

**The radial law.** First let $\pi$ be rotation-invariant. Let $m$ be the distribution of $|x|$ on $(0,\infty)$, $A=a+br^2$ and $\beta=cr+(d-1)a/(2r)$. For radial $\varphi$ we have $L\varphi=\tfrac12A\varphi''+\beta\varphi'$. Stationarity, $\int L\varphi\,d\pi=0$, gives $\tfrac12(Am)'-\beta m=C_0$ in the sense of distributions, with $C_0$ constant. So $Am$ has locally bounded variation, $m$ has a locally bounded density, and $v=Am$ is locally Lipschitz. A radial $\varphi\in C_c^\infty(\mathbb R^d)$ equal to one near the origin yields $C_0=0$. Hence $v'=(2\beta/A)v$, and $v$ is either identically zero or positive everywhere. If it were zero, $\pi$ would sit at the origin, but then $\int L\varphi\,d\pi=\tfrac12\Sigma(0):\nabla^2\varphi(0)$ would not vanish for all $\varphi$. So away from the origin $\pi$ has a density $p$ that is positive everywhere, with $v$ proportional to $Ar^{d-1}p$. Under either assumption on $\pi$, every $\pi$-null set is Lebesgue-null.

**From statement 1 to constant coefficient representatives.** For $\pi$-almost every starting point $x$ the processes above are martingales under the conditional law $\mathbb P_x$ for all $\varphi$ at once, because a countable dense family of $\varphi$ suffices. Let $\tau$ be the first time at unit distance from $x$. Take test functions equal to $|w-x|^2$ and $|w-x|^4$ on that unit ball, where $L|w-x|^2\le C$ and $L|w-x|^4\le C|w-x|^2$. Then

$$
\mathbb E_x|X_{t\wedge\tau}-x|^2\le Ct,\qquad
\mathbb P_x(\tau\le t)\le\mathbb E_x|X_{t\wedge\tau}-x|^4\le\tfrac12C^2t^2 .
$$

Let $f\in C_c^\infty(\mathbb R^k)$ and $F=f\circ P$, and let $\widetilde F\in C_c^\infty(\mathbb R^d)$ equal $F$ on the ball. Along a path the two can differ only if $\tau\le t$, so $T_tF(x)-F(x)-\mathbb E_x\int_0^tL\widetilde F(X_s)\,ds=O(t^2)$, and dividing by $t$ and letting $t\to0$ gives the limit $LF(x)$. Taking the limit along $t=1/j$, statement 1 makes $LF$ depend almost everywhere on $y=Px$ only.

Let $f$ equal $y_1$ and then $y_1^2$ on $|y|<1$. The first choice gives $c(r)y_1$, and the second, after subtracting $2c(r)y_1^2$, gives $a(r)+b(r)y_1^2$; for $|y|<1$ both depend almost everywhere on $y$ only. By Fubini's theorem, for almost every $y$ the radius $r$ takes almost all values in $(|y|,\infty)$ as the hidden coordinates vary; this is where $k<d$ enters. Taking $y_1\ne0$ and $y\to0$ shows that $c$ is constant on positive radii. Subtracting the readings at two points $y$ with different $y_1^2$ shows that $b$, and then $a$, is constant for $r$ larger than both lengths; now let both points tend to zero. These almost-everywhere equalities extend to all $r>0$: since $d\ge2$, writing $x=re_1$ gives $a(r)=\Sigma_{22}(re_1)$, $b(r)=(\Sigma_{11}(re_1)-\Sigma_{22}(re_1))/r^2$ and $c(r)=(c(r)x)_1/r$, which are continuous for $r>0$ by the field hypotheses. Continuity of $\Sigma_{22}$ at the origin gives $a(0)=a_0$. The terms $b(0)xx^{\mathsf T}$ and $c(0)x$ vanish at $x=0$, so neither value is constrained. Taking their constant representatives gives exactly the same $L$ everywhere. Positive definiteness gives $a_0>0$ and $b_0\ge0$. The step works for $k=1$ as well.

**Origin boundary example (manual derivation).** Set $a(r)=1$ for all radii, $b(r)=0$ and $c(r)=-1$ for $r>0$, but set $b(0)=7$ and $c(0)=5$. The effective covariance is $I$ and the effective drift is $-x$ even at $x=0$. This is the same generator as the constant-representative Ornstein–Uhlenbeck diffusion, whose stationary Gaussian law is $N(0,\tfrac12 I)$ and whose coordinate projections are autonomous, as the linear equation below shows. The raw scalar functions $b,c$ in this example are not constant. This boundary distinction is about identifiability of coefficients, not a new claim of formal verification of the diffusion classification.

**Solving for the equilibrium law.** Keep $\pi$ rotation-invariant. Using the constant representatives, $v'=(2\beta/A)v$ becomes $(a+br^2)p'=(2c-(d+1)b)\,r\,p$, whose solutions are proportional to $e^{cr^2/a}$ ($b=0$) or $(a+br^2)^{-(n+d)/2}$ ($b>0$, $n=1-2c/b$). The first is integrable exactly when $c<0$ and the second exactly when $n>0$; together this says $2c<b$. The same equation shows that the probability current $cxp-\tfrac12\operatorname{div}(\Sigma p)$ vanishes everywhere, so integration by parts gives $\int L\varphi\,p\,dx=0$. If $\pi$ had an additional mass $m_0$ at the origin, then $\tfrac12m_0\,\Sigma(0):\nabla^2\varphi(0)=0$ for all $\varphi$, so $m_0=0$.

**The linear equation.** Let $a>0$, $b\ge0$, $2c<b$ be constants and take the Itô equation $dX=cX\,dt+\sqrt a\,dW+\sqrt b\,X\,dB$, with $B$ a one-dimensional Brownian motion independent of $W$. Its generator is $L$ and its solution is

$$
X_t=E_tx+M_t,\qquad E_t=e^{(c-b/2)t+\sqrt b\,B_t},\qquad M_t=\sqrt a\int_0^t\frac{E_t}{E_s}\,dW_s .
$$

Given $B$, $M_t$ is a Gaussian vector with covariance $a\int_0^t(E_t/E_s)^2ds\,I$, and this integral has the same distribution as $V_t=\int_0^tE_u^2du$. Since $t^{-1}\log E_t\to c-b/2<0$, we have $E_t\to0$ and $V_\infty<\infty$. From every starting point $X_t$ therefore converges in law to the distribution $\nu$ of $\sqrt{aV_\infty}\,G$, with $G$ an independent standard Gaussian vector. The law $\nu$ is rotation-invariant and is invariant under the semigroup $S_t\varphi(x)=\mathbb E\,\varphi(E_tx+M_t)$ of the equation, and the Itô formula gives $S_t\varphi-\varphi=\int_0^tS_sL\varphi\,ds$ for $\varphi\in C_c^\infty$. Integrating against $\nu$ yields $\int L\varphi\,d\nu=0$, so by the previous paragraph $\nu$ is the law in statement 2. The projection $PX$ satisfies the $k$-dimensional equation of the same form, and $S_t(g\circ P)(x)=\mathbb E\,g(E_tPx+PM_t)$ depends on $Px$ only.

**Uniqueness of the process for constant coefficient representatives.** Let $\varphi\in C_c^\infty(\mathbb R^d)$ be supported in $|x|\le K$ and $u_t=S_t\varphi$. Differentiating under the expectation gives $\nabla u_t=\mathbb E[E_t\nabla\varphi(X_t)]$, and similarly for second derivatives. All moments of $E_t$ are finite, and $|E_tx|\le K+|M_t|$ wherever $\varphi(X_t)\ne0$. Hence $u_t$, $\nabla u_t$, $\nabla^2u_t$, $x\cdot\nabla u_t$ and $\sum x_ix_j\partial_i\partial_ju_t$ are bounded in $x$, uniformly for $t$ in finite intervals, and the Itô formula applied to $u_t$, together with $S_hu_t=u_{t+h}$, gives $\partial_tu_t=Lu_t$. Take cut-offs $\chi_R(x)=\chi(|x|/R)$ with $\chi$ smooth, equal to one on $[0,1]$ and zero beyond $2$. Then $L(u_t\chi_R)-\chi_RLu_t$ is bounded uniformly in $R$ and vanishes for $|x|<R$.

Two conclusions follow. First, for any solution of the martingale problem for $L$ started at $x$, the derivative of $\mathbb E_x[u_{t-s}(X_s)]$ with respect to $s\in[0,t]$ is $\mathbb E_x[(\partial_su_{t-s}+Lu_{t-s})(X_s)]=0$, so $\mathbb E_x\varphi(X_t)=S_t\varphi(x)$, that is, $T_t=S_t$. Statement 2 therefore implies statement 1. Second, for any stationary probability $\pi$, letting $R\to\infty$ gives $\int Lu_t\,d\pi=0$, so $\int S_t\varphi\,d\pi$ does not depend on $t$, and letting $t\to\infty$ gives $\int\varphi\,d\pi=\int\varphi\,d\nu$. The stationary law is unique.

The process with equilibrium law $\nu$ is also reversible, so it meets all the conditions of §39.2. The probability current vanishes, so for smooth $g,h$, at least one of them compactly supported, $\int g\,Lh\,d\nu=-\tfrac12\int\nabla g\cdot\Sigma\nabla h\,d\nu$. Take $\varphi,\psi\in C_c^\infty(\mathbb R^d)$ and $0\le s\le t$, and put $u=S_s\varphi$, $w=S_{t-s}\psi$. Then $\int(w\,Lu-u\,Lw)\chi_R\,d\nu=-\tfrac12\int(w\,\Sigma\nabla u-u\,\Sigma\nabla w)\cdot\nabla\chi_R\,d\nu$. By the bounds above the right side is at most a constant times $\nu(|x|>R)$, which tends to zero as $R\to\infty$. Hence $\int S_s\varphi\,S_{t-s}\psi\,d\nu$ does not depend on $s$, and comparing $s=0$ with $s=t$ gives $\int\varphi\,S_t\psi\,d\nu=\int\psi\,S_t\varphi\,d\nu$.

It remains to treat a $\pi$ with an almost everywhere positive density that is not assumed rotation-invariant. The constant coefficient representatives were already obtained, and $L$ commutes with rotations, so the average of $\pi$ over the orthogonal group is again stationary, and it is rotation-invariant. This gives $2c<b$, and uniqueness of the stationary law gives $\pi=\nu$. This completes the proof.

**Moments.** One coordinate of a Student law has a density of order $|y|^{-n-1}$ at infinity, so its absolute moment of order $q$ is finite if and only if $q<n$. If all moments of one coordinate are finite, then $b=0$ and the equilibrium law is Gaussian. For $n>4$ one has $\mu_4/\mu_2^2=3(n-2)/(n-4)>3$.
