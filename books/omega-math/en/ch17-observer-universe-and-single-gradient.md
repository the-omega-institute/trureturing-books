# Chapter 17 The Observer as Universe, Structural Time, and Static-Canvas Memory Splits

> *“When everything an observer can receive is defined inside the observer, time becomes the monotone rational growth of internal structural information; the mountain and time itself are an immutable holographic canvas, and only the legless ternion sphere rolls down the single fidelity gradient.”*

Chapter 16 established the non-Abelian spinor instruction set $\Omega$-FRACTRAN without external memory arrays or flag-prime overhead. Extending the same removal of the external third point from single instructions to the self-contained agent as a whole, this chapter lifts the perspective to the observer-as-universe synthesis while maintaining strict epistemic separation: every ontological and physical-architectural synthesis below is explicitly marked **`MODEL`**, cleanly set apart from the frozen **`LEAN ✓`** declarations (the nonexistence of a universally correct predictor under strategic response, the public predictor supplied by a fixed point of the reaction, the recovery criterion for archive clocks with the optimal length bound for a witness, the bounded-length and uniform error criteria, the correctness of the search for ambiguous archives, the optimal estimate for a single archive, the least uniform error radius, the refutation of the claim that agreement on each single action bounds the error, finite-dimensional Krylov growth and permanent stability, and zero-mutation reversible QRAM routing) and exact algebraic **`hand derivations`**.

## 17.1 The Port-Free Observer Pentad and Rational Structural Time {#sec-om-ch17-observer-pentad-and-structural-time}

Conventional cybernetics and machine learning model an agent as an open-loop transition map $f : \mathcal{I}_{\mathrm{ext}} \times S \to S \times \mathcal{O}_{\mathrm{ext}}$ wired to exterior input and output ports. Once every state and signal the observer can ever receive, measure, or deduce is enclosed inside its own carrier, the exterior box becomes redundant scaffolding.

::: {.definition #def-om-ch17-observer-pentad title="Self-Contained Observer Pentad and Rational Structural Time"}
Within $\mathbf{Math}_\Omega$ and $\mathrm{AXIOM}\text{-}\Omega$, a **port-free self-contained observer** (`MODEL`) is the quintuple

$$
\mathfrak{O} \;=\; \bigl(\mathcal{S},\; [-,-,-],\; \kappa,\; \mathcal{K}_0,\; \Phi_\varepsilon\bigr),
$$

possessing no exterior I/O channel and no background real clock:

1. **Closed receivable totality $\mathcal{S}$**: the totality of all modalities coupleable to the observer, with empty topological boundary $\partial\mathcal{S} = \emptyset$;
2. **Origin-free ternary comparison and rational fidelity $[-,-,-], \kappa$**: internal heap transport and symmetric rational fidelity $\kappa : \mathcal{S}\times\mathcal{S} \to \mathbb{Q}\cap[0,1]$;
3. **Order-`0` structural core $\mathcal{K}_0 = (V(\mathcal{K}_0), E(\mathcal{K}_0))$**: the explicit directed relation DAG of already-verified ternary closures (the observer's crystallized knowledge and identity);
4. **Order-`1/2` internal latent horizon $\mathcal{H}_{1/2}(\mathcal{K}_0) := \mathcal{S} \setminus V(\mathcal{K}_0)$**: uncrystallized states lying inside $\mathfrak{O}$ that appear from the first-person vantage of $\mathcal{K}_0$ as the "incoming external world";
5. **Port-free crystallization operator $\Phi_\varepsilon : \mathfrak{O} \to \mathfrak{O}$**: an intrinsic endomorphism scanning $\mathcal{H}_{1/2}$ within rational threshold $\varepsilon \in \mathbb{Q}_+$ and welding newly closed relations into $\mathcal{K}_0$ via `1 ↦ 0'`.

Given a pairwise orthogonal nonzero rational basis $\{u_1, \dots, u_r\}$ of the current core, subtract its projection from a nonzero candidate $x$ to obtain the orthogonal residual $x_\perp = x - \sum_{j=1}^r \frac{\langle x, u_j\rangle}{\langle u_j, u_j\rangle} u_j$, define the radical-free **rational Schur innovation** $\Delta\mathcal{I}_{\mathrm{Schur}} := \frac{\langle x_\perp, x_\perp\rangle}{\langle x, x\rangle} \in \mathbb{Q}\cap[0,1]$. In the finite comparison graph keep the old vertices and edges at each step. To count cycles, forget edge directions. If there are $c$ connected components, then $b_1=|E|-|V|+c$. The increment $\Delta b_1$ is a nonnegative integer since graph inclusion preserves the old cycle space. The observer's **rational structural time** starts at $\tau_0=0$ and is given by

$$
\tau(\mathfrak{O}) \;\equiv\; \sum_{\mathrm{step}} \bigl(\Delta\mathcal{I}_{\mathrm{Schur}} + \Delta b_1\bigr) \;\in\; \mathbb{Q}_{\ge 0}.
$$
:::

Two structural consequences follow immediately (`MODEL`). First, **tautological idle loops generate zero time**: replaying $[x, x, x] = x$ on a stored state or rescanning an old comparison in $\mathcal{K}_0$ yields $x_\perp = 0$ and $\Delta b_1 = 0$, hence **$\Delta\tau \equiv 0$**; structural time advances only when genuine new structure crystallizes. Second, **the observer is the universe ($\mathfrak{O} \equiv \mathcal{U}_\Omega$)**: every state capable of inducing a nontrivial readout already belongs to $\mathcal{S}$, and under the faithful comparison quotient collapsing zero-response ghosts the exterior complement vanishes, leaving self-contained monadic universes interacting strictly through shared $\kappa$-preserving substructures.

### 17.1.1 Self-Referential Prediction and Fixed Points {#sec-om-ch17-self-referential-prediction}

The second consequence raises a question of self-reference. Without an exterior port, an observer's predictions about itself can only be stored inside $\mathcal{S}$, where the party being predicted can read them (`MODEL`). Can a prediction still come true if the action is chosen after reading it? Start with just two actions, $0$ and $1$. Once $y$ is announced, the predicted party follows a fixed reaction rule $\rho$ and performs $\rho(y)$, so the announcement is correct when $\rho(y) = y$. There are four such rules, and all of them fit in one table (`hand derivation`):

| Reaction rule $\rho$ | Action after announcing $0$ | Action after announcing $1$ | Correct announcements |
| :--- | :---: | :---: | :---: |
| Comply | $0$ | $1$ | $0$, $1$ |
| Always $0$ | $0$ | $0$ | $0$ |
| Always $1$ | $1$ | $1$ | $1$ |
| Do the opposite | $1$ | $0$ | none |

Only doing the opposite defeats every announcement. It is also the only one of the four rules without a fixed point, and it is the same operation as the flip in the table that precedes [@thm-ch13-relative-diagonal-escape]. With many states, not every state has to do the opposite. It is enough that each predictor meets one state that does:

::: {.theorem #thm-om-ch17-strategic-response-obstruction title="No Universally Correct Predictor Under Strategic Response" lean="D5/S0/Diagonal/Feedback/StrategicResponseObstruction.strategic_response_precludes_universal_predictor"}
Let $X$ and $Y$ be arbitrary types, let $\tau : Y \to Y$, and let $R : (X \to Y) \to X \to Y$, where $R(p)(x)$ is the response at state $x$ once the predictor $p : X \to Y$ is given. Suppose that:

1. for every $y \in Y$, $\tau(y) \ne y$;
2. for every predictor $p : X \to Y$, there exists $x \in X$ with $R(p)(x) = \tau(p(x))$.

Then there is no predictor $p : X \to Y$ such that $R(p)(x) = p(x)$ for every $x \in X$.
:::

::: {.proof}
If $p$ were correct everywhere, the state $x$ supplied by the second hypothesis would give $\tau(p(x)) = R(p)(x) = p(x)$, contradicting the first. The full proof is checked by the Lean kernel.
:::

For example, take two states, of which the first complies and the second does the opposite. Write each predictor as its pair of values at the two states. The four predictors $(0,0)$, $(0,1)$, $(1,0)$ and $(1,1)$ lead to the actual actions $(0,1)$, $(0,0)$, $(1,1)$ and $(1,0)$, respectively, and each one fails at the second state (`hand derivation`). If every state uses the same rule $\rho$, the actual action is $\rho(p(s))$. In that case, as soon as the state space is nonempty and $\rho$ has no fixed point, no predictor $p$ is correct at every state (frozen declaration [`no_correct_public_predictor`](lean:D5/S3/ConceptDynamics/Prediction/PublicPredictionDiagonal.no_correct_public_predictor), the case $R(p)(s) = \rho(p(s))$ and $\tau = \rho$ of the theorem above). In the other direction, a single fixed point suffices for a correct prediction:

::: {.theorem #thm-om-ch17-public-prediction-fixed-point title="A Fixed Point of the Reaction Gives a Universally Correct Public Predictor" lean="D5/S3/ConceptDynamics/Prediction/PublicPredictionDiagonal.exists_correct_public_predictor_of_fixed_point"}
Let $S$ and $A$ be arbitrary types, let $\rho : A \to A$, and let $a \in A$ satisfy $\rho(a) = a$. Then there exists a predictor $p : S \to A$ such that, for every $s \in S$,

$$
p(s) = \rho(p(s)).
$$

:::

::: {.proof}
Take the constant predictor with value $a$. The full proof is checked by the Lean kernel.
:::

Together, the two directions show that when $S$ is nonempty and all states share the reaction rule $\rho$, a universally correct public predictor exists if and only if $\rho$ has a fixed point. The universally correct predictors are exactly the functions whose values are all fixed points of $\rho$ (`hand derivation`). Publication alone is no obstruction. The obstruction comes from the way the response depends on the prediction, however simple or complicated the predicted behavior may be: if the response ignores the prediction, so that $R(p)$ is always the same function $f$, then $p = f$ is correct everywhere (`hand derivation`); if the response does depend on the prediction but the shared rule $\rho$ has a fixed point, the theorem above still supplies a universally correct predictor. The three frozen declarations above use only `OmegaInit` on the strict backend and only `Init` on the official backend, and both backends record the axiom list `[]`. They speak only about functions. Reading the predictor and the predicted party as one observer belongs to `MODEL`.

### 17.1.2 Can an Archive Recover the Clock? {#sec-om-ch17-archive-clock-recovery}

Return now to time, the subject of the first consequence. If two executions leave the same archive, can a reader tell whether they accumulated the same structural time? First consider a finite model. If each structural increment depends only on the current state and action, and the rational increments share a denominator, they can be expressed as integer costs. The question is then whether the same record of actions and readings can carry different total costs. If the initial states also agree, it cannot. In a deterministic system where every action is legal everywhere, the initial state and the action sequence determine the whole state orbit. If the state also carries a history that starts empty and appends the current action at each step, the history at step $n$ consists of exactly the first $n$ terms of the action sequence (frozen declaration [`event_sequence_determines_orbit_and_history`](lean:D5/S0/History/EventOrbitData.event_sequence_determines_orbit_and_history), which uses only `OmegaInit` and `OmegaMath` on the strict backend, with axiom list `[]`). Equal orbits have equal costs at every step, and when actions are legal only at some states, the same step-by-step argument applies along legal executions (`hand derivation`). Ambiguity can therefore come only from different initial states. How can we tell whether different allowed initial states do cause it?

::: {.theorem #thm-om-ch17-archive-clock-recovery title="Archive Clock Recovery and a Finite Bound on Ambiguity" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.exact_recovery_iff_equal_costs D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.exact_recovery_iff_reachable_steps D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.exact_recovery_or_shortest_ambiguity"}
Take a deterministic system and a list of allowed initial states; the states, actions, and readings may form infinite sets. At each state, each action is either illegal or gives a successor state and a reading, and it has an integer cost. The archive records the action and reading at each step. A replay of an archive from a state succeeds if every action is legal and every reading agrees with the record, and the clock then returns the sum of the costs. Two executions are synchronized if they use the same action word, both are legal at every step, and their readings agree at every step. A recovery function reads the archive alone: whenever the archive replays successfully from some allowed initial state, the function returns the total cost of that replay.

1. A recovery function exists if and only if any two successful replays of one archive from allowed initial states have equal total costs. This item assumes nothing about the function that compares readings.
2. Let the comparison of readings decide equality. A recovery function exists if and only if, for every state pair reachable along a synchronized path from two allowed initial states, whenever the same action is legal on both sides and yields the same reading, its two costs agree.
3. Let the comparisons of states and of readings decide equality, let one list contain every action, and let another list, of length $n$, contain every state. If no recovery function exists, then some archive of length $L$ replays successfully from two allowed initial states with different total costs, where $1 \le L \le n(n-1)/2$, and no shorter archive has this property. Conversely, if such an archive exists, there is no recovery function.
:::

::: {.proof}
A recovery function returns one value for one archive, so two successful replays of it have equal costs. Conversely, replay the given archive from the allowed initial states in turn and return the cost of the first success. The total-cost difference is the sum of the differences at the single steps: equal costs at every step force the sum to vanish, and comparing consecutive prefixes gives equality at each step. Item 3 comes from a breadth-first search over pairs of distinct states. Once both executions reach the same state, their later costs always agree and need no further check; $n$ states form only $n(n-1)/2$ unordered pairs of distinct states, and each is examined at most once. Either the search meets a first action with unequal costs, which gives a shortest witness, or it exhausts all reachable pairs of distinct states, and the condition of item 2 holds. The full proof is checked by the Lean kernel.
:::

With a finite transition table, the condition in item 2 can be checked directly (the search steps and examples below are `hand derivations`; [@thm-om-ch17-archive-mismatch-search] states what the results of the search mean). Form an unordered pair from any two distinct allowed initial states, start a breadth-first search from these pairs, and try each action at each pair. Once both executions reach the same state, their later costs always agree, so pairs with equal states need not be enqueued. When an action is legal on both sides and gives equal readings, compare its two costs. If they agree, enqueue the successor pair if it has yet to be visited, recording its predecessor and the action. If they differ, reconstruct the action word from the predecessor records and append the current action. Every recorded edge had equal costs, so the totals first differ at that final step. If the queue empties, every synchronized edge leaving a reachable pair of distinct states has been checked and the archive clock can be recovered.

Suppose the same action loops at two allowed initial states. It gives reading $0$ in both states and costs $0$ in one and $1$ in the other. One step produces identical archives and different totals. The successor is the initial pair, which was marked as visited when the queue was initialized. The cost comparison catches this witness. The visited mark only determines whether to enqueue the successor again.

Omitting an action can also change the length of the witness found by the search. Take three states numbered 0, 1, and 2, with allowed starts 0 and 1 and all readings zero. Action a sends the three states to 0, 2, and 2, at costs 0, 0, and 1, respectively. Action b leaves every state in place and costs one at state 1 and zero elsewhere. A search that only tries a finds equal costs on the first step and totals of 0 and 1 after the second. With b included, the search finds the same difference in one step by applying b at the initial pair. To certify recovery for the whole system when the queue empties, seed every pair of distinct allowed initial states and check the full action set at each pair. If the scan budget runs out with pairs still queued, recovery remains undecided.

Even with three states, ambiguity can require visiting every pair of distinct states. Take another system with allowed starts 0 and 1 and reading zero on every legal step. Action a is legal only at 0 and 1 and sends them to 0 and 2, respectively. Action b is legal only at 0 and 2 and sends them to 1 and 2. Both actions cost zero. Action c is legal only at 1 and 2, leaves each state in place, and costs 0 and 1, respectively. From the two distinct starts, a common nonempty word has to begin with a. The only possible second action is b, and c becomes legal on both sides at the third step. The one- and two-step archives have equal costs from both starts, while the three-step archive gives totals 0 and 1.

This example checks $\{0,1\}$, $\{0,2\}$, and $\{1,2\}$ in turn, which are all the pairs of distinct states among three. In general, $n$ states form only $n(n-1)/2$ unordered pairs of distinct states, and each is enqueued at most once, so the number of scans has a bound known in advance. When the search stops, what does each possible result tell us?

::: {.theorem #thm-om-ch17-archive-mismatch-search title="Correctness, Minimality, and Scan Budget of the Search for Ambiguous Archives" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.returned_mismatch_replays D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.returned_mismatch_shortest D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.exhausted_replays_agree D5/S3/ObserverMemory/Algorithms/ArchiveClock/MismatchSearch.pair_budget_suffices"}
At each state, let each action either be illegal or give a successor state and a reading, and let it have an integer cost. States, readings, and costs are each compared by a Boolean function. Run the breadth-first search above from a list of allowed initial states, trying the actions of a given list in order at each pair and scanning at most $m$ pairs. The search has three possible results: it returns an archive with the list positions of two initial states, it reports an empty queue, or it reports that pairs remain queued after $m$ scans.

1. Let the comparisons of readings and of costs decide equality. If the search returns an archive, that archive replays from both recorded initial states with different total costs, and its length is at least $1$ and at most $m$. The action list may be incomplete.
2. Let all three comparisons decide equality, and let the action list contain every action. If the search returns an archive, no shorter archive replays from two allowed initial states with different total costs.
3. Assume the hypotheses of item 2. If the search reports an empty queue, then for an archive of any length, successful replays from any two allowed initial states have equal total costs.
4. Let the comparison of states decide equality, and let a list of length $n$ contain every state. If $m\ge n(n-1)/2$, the search does not report that pairs remain queued after $m$ scans.
:::

::: {.proof}
Each queued pair carries the actions and readings that led to it, and the two costs agree at every recorded step. The first action with unequal costs therefore gives a genuine witness. Breadth-first order dequeues records from shorter to longer, so with every action listed the first witness is shortest. When the queue empties, every synchronized edge leaving a reachable pair of distinct states has equal costs, and costs agree automatically once the executions meet. The queued pairs of distinct states are unordered and never repeated, so there are at most $n(n-1)/2$ of them. The full proof is checked by the Lean kernel.
:::

Item 1 covers the search that tries only action a. The two-step archive it returns is a genuine witness, but item 2 does not apply because action b is missing. The three-state example returns its witness only on the third scan and uses the whole budget of item 4. Together, items 1, 3, and 4 also show where the length bound in item 3 of [@thm-om-ch17-archive-clock-recovery] comes from. Take $m=n(n-1)/2$, list every state and action, and let all three comparisons decide equality. If the clock cannot be recovered, the search can neither run out of budget nor report an empty queue, so it returns a witness of length at most $n(n-1)/2$.

For every $n\ge2$ this bound cannot be lowered, even with five fixed actions: there is always a clock with exactly $n$ states, a single reading, and these five actions whose shortest ambiguous archive has length exactly $n(n-1)/2$ (frozen declaration [`five_actions_attain_length_bound`](lean:D5/S3/ObserverMemory/Algorithms/ArchiveClock/ExactRecovery.five_actions_attain_length_bound)). If the number of actions may grow with $n$, a clock that attains the bound is easier to see (`hand derivation`). Take $m=n(n-1)/2$ actions, list all $m$ pairs of distinct states, and let the $k$th action be legal only at the two states of the $k$th pair. For $k<m$ it sends these two states at zero cost to the two states of pair $k+1$, respectively. The $m$th action leaves each of its two states in place, at costs 0 and 1. All readings are the same, and the allowed starts are the two states of the first pair. When the two executions are at the $k$th pair, only the $k$th action is legal on both sides. A common archive must therefore take the actions in order, and the first ambiguity appears exactly at step $m$. The three-state example is the case $n=3$.

The declarations cited for the two theorems of this subsection and for the construction with five actions use only `OmegaInit` and `OmegaMath` on the strict backend, with axiom list `[]`. On the official backend, the declarations for items 2, 3, and 4 of the search theorem record `[]`, and all the others record `propext`.

### 17.1.3 The Least Error When Recovery Fails {#sec-om-ch17-archive-clock-least-error}

When the clock cannot be recovered, we can still ask for the smallest possible error of an estimate. Fix one archive, replay it from every allowed initial state, and call the total cost of each successful replay compatible. If there are compatible costs, let $\ell$ be the least and $u$ the greatest, set $r=\lceil(u-\ell)/2\rceil$, and return the estimate $\ell+r$ with radius $r$. If there are none, return no estimate. For compatible costs 0 and 3, for example, the estimate is 2 and the radius is 2. Radius 1 is too small, since it can cover two costs only if they differ by at most 2.

::: {.theorem #thm-om-ch17-single-archive-estimate title="The Optimal Integer Estimate for a Single Archive" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.archive_estimate_optimal D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.no_estimate_excludes_replays"}
Take transitions, integer costs, a comparison of readings, and a list of allowed initial states, and fix one archive.

1. If the computation above returns an integer $e$ and a natural number $r$, then $e$ is within $r$ of every compatible cost. For any integer $e'$ and natural number $r'$, if $e'$ is within $r'$ of every compatible cost, then $r\le r'$.
2. If the computation above returns no estimate, the archive has no compatible cost.
:::

::: {.proof}
Take the least and greatest compatible costs. A radius that covers both is at least half their difference, and the midpoint rounded up attains that half after rounding. The full proof is checked by the Lean kernel.
:::

Together, the two items show that whenever the archive has a compatible cost, the computation returns an estimate, and its error is the least possible. The converse holds as well: the computation returns an estimate if and only if the archive has a compatible cost (frozen declaration [`estimate_returned_iff_replay_exists`](lean:D5/S3/ObserverMemory/Algorithms/ArchiveClock/FiniteHorizonEstimate.estimate_returned_iff_replay_exists)). These three declarations use only `OmegaInit` and `OmegaMath` on the strict backend, with axiom list `[]`, and record `propext` on the official backend.

For a single estimating function that serves every archive up to a given length, compare the compatible costs archive by archive. There is an exact condition for such a function to exist; the cited declaration has the same axiom record as the three above.

::: {.theorem #thm-om-ch17-archive-clock-finite-horizon title="Archive Clock Error Through a Given Length" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/FiniteHorizonEstimate.horizon_radius_iff"}
Fix a deterministic system, a list of allowed initial states, and nonnegative integers $h$ and $r$; the states, actions, and readings may form infinite sets, and nothing is assumed about the function that compares readings. There is an integer-valued function of the archive alone that, for every archive of length at most $h$, lies within $r$ of the total cost of every successful replay from an allowed initial state if and only if, whenever one archive of length at most $h$ replays successfully from two allowed initial states, the first total cost minus the second is at most $2r$.
:::

::: {.proof}
The same archive receives the same estimate, so the difference between the two totals is at most $2r$. Conversely, fix an archive that occurs. Take any compatible total and subtract $2r$ to get a lower bound for every compatible total. These totals are integers, so they have a least element. Adding $r$ to that minimum gives an estimate within $r$ of every compatible total. The full proof is checked by the Lean kernel.
:::

To cover archives of every length with one radius, we also have to ask whether the cost difference can accumulate each time the same loop is traversed. A reachable loop that adds a fixed nonzero difference rules out any finite uniform error bound. Once such loops are excluded, it is enough to check archives of bounded length, and the number of reachable pairs of distinct states controls that length.

::: {.theorem #thm-om-ch17-weighted-archive-clock-radius title="Uniform Error Criterion for Archive Clocks" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.uniform_radius_iff_pair_cover D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.uniform_radius_iff"}
Take transitions, integer costs, and a list of allowed initial states. Let the comparison of readings decide equality, and let any two states be equal or different. For nonnegative integers $r$ and $L$, consider the following two conditions.

1. At every ordered pair reachable by a synchronized path from two allowed starts, every synchronized path that returns each execution to its own starting state has equal total costs on the two sides.
2. For every archive of length at most $L$ that replays from two allowed starts, the absolute difference between the two total costs is at most $2r$.

Suppose that a list of $L$ state pairs contains every ordered pair of distinct states reachable by a synchronized path from two allowed starts. Then one integer-valued function of the archive estimates the total cost within $r$ on every legal execution from an allowed start if and only if conditions 1 and 2 both hold.

If a list of length $n$ contains every state, the same equivalence holds with $L=n(n-1)$.
:::

::: {.proof}
The same archive gets the same estimate, so any two compatible totals differ by at most $2r$. A reachable loop with a nonzero cost difference can be repeated until the absolute difference exceeds any fixed bound. If every such loop contributes zero, a segment between repeated pairs of distinct states can be deleted while preserving the cost difference. Once the two executions meet, their remaining costs agree and that suffix can be dropped. The path that remains visits each reachable pair of distinct states at most once, so archives of length at most $L$ suffice. There are at most $n(n-1)$ ordered pairs of distinct states in all. For each archive with a legal replay, the smallest compatible total plus $r$ covers every compatible total. The full proof is checked by the Lean kernel.
:::

Both declarations use only `OmegaInit` and `OmegaMath` on the strict backend, with axiom list `[]`, and record `propext` on the official backend. The same is true of the corollary below.

Classically, the hypothesis on the equality of states always holds, and a comparison that decides equality of readings always exists (`hand derivation`). Listing the two hypotheses, as a constructive statement does, therefore does not narrow the range of systems that the criterion covers. The declarations, however, are stated for a given comparison, and the equivalence can fail if that comparison is not required to decide equality. The reason is that a replay in the declarations checks readings with the given comparison, and the error bound applies to every successful replay, while a synchronized path requires the two readings to be equal. Only when the comparison decides equality are the replays of an archive exactly the legal executions that actually leave it. Allow both states of a two-state system as starts, and let one action loop at each of them, with readings 0 and 1 and costs 0 and 1. Let the comparison declare any two readings equal. The two readings differ, so no nonempty synchronized path leaves a pair of distinct states. Two executions in the same state have equal costs, so condition 1 holds. The two ordered pairs of distinct states give $L=2$, and with $r=1$ condition 2 holds as well. Yet under this comparison every archive of length $k$ replays from both states with a cost difference of $k$, so no single radius works for all $k$. If the actual readings are checked instead, the two nonempty executions leave different archives, the readings tell the two sides apart, and the total cost can be recovered exactly (`hand derivation`).

The criterion only tells us whether a given radius suffices. What is the least one? Under the hypotheses of the criterion, when condition 1 holds, it is enough to compare archives of length at most $L$. If the set of actions is finite and the list of allowed starts is nonempty, only finitely many such archives replay from those starts, and the cost difference has a greatest value (`hand derivation`). Suppose that value is 5. Radius 2 allows a difference of only 4, while radius 3 allows 6, so the least uniform radius is 3. The general case follows. It takes the existence of a greatest difference $D$ as a hypothesis.

::: {.corollary #cor-om-ch17-least-archive-clock-radius title="The Least Uniform Error Radius of an Archive Clock" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UniformRadius.least_uniform_radius_iff"}
Keep the hypotheses of [@thm-om-ch17-weighted-archive-clock-radius] on the comparison of readings and the equality of states. Let a list of length $n$ contain every state, and let condition 1 hold. Let $D$ be a natural number such that, for every archive of length at most $n(n-1)$, the total costs of its replays from two allowed starts differ by at most $D$ in absolute value, and some such archive attains the difference $D$. Then for every nonnegative integer $r$, an integer-valued function of the archive with error at most $r$ exists if and only if

$$
r\ge\left\lceil\frac D2\right\rceil.
$$

:::

Finding the least radius therefore takes two steps: check that every reachable synchronized loop has equal costs on the two sides, then find the greatest cost difference within a bounded length. The small examples in the next subsection show what goes wrong when the loop check misses combinations of actions or the archives examined are too short.

### 17.1.4 Which Loops and Archives Determine the Error {#sec-om-ch17-archive-clock-loops}

From here to the Krylov theorem below, the examples and general bounds are `hand derivations` except where a theorem is cited. The attached Omega Math links point to Lean sources at fixed revisions of a separate repository and do not count toward this book's `LEAN ✓` results.

Checking each action separately can miss a cost gap caused by alternating actions. Label both the states and the actions 0 and 1, and allow either start. Each action swaps the states and gives the same reading. A step costs 2 when the action matches the current state and 1 otherwise. Repeating either action twice returns each execution to its start with total cost 3. Taking action 0 followed by action 1 also returns each execution to its start. The execution from state 0 costs 4, and the execution from state 1 costs 2. Repeating that pair adds 2 to the gap each time. The two executions produce the same archive, so there is no finite uniform error radius.

Is it enough to check costs one action at a time to conclude that the error is finite? This clock shows that it is not.

::: {.theorem #thm-om-ch17-unary-agreement-refutation title="Cost Agreement on Each Single Action Does Not Bound the Error" lean="D5/S3/ObserverMemory/Algorithms/ArchiveClock/UnaryAgreementRefutation.unary_agreement_does_not_bound_error"}
The following claim is **false**. Let states, actions, and readings all range over $\{0,1\}$, let both states be allowed starts, and let the comparison of readings decide equality. If a clock satisfies

1. every step costs $1$ or $2$;
2. repeating either action twice is legal from either state, gives reading $0$ both times, returns to the original state, and has total cost $3$;
3. taking action $0$ and then action $1$ is legal from state $0$ and from state $1$, gives reading $0$ at both steps, and returns each execution to its own start, and the total cost from state $0$ exceeds that from state $1$ by $2$;

then there are a natural number $r$ and an integer-valued function of the archive that estimates the total cost within $r$ on every legal execution from an allowed start.
:::

::: {.proof}
Take the clock of the previous paragraph with constant reading $0$. It satisfies all three hypotheses. Repeating the two steps of hypothesis 3 $k$ times gives one archive whose two total costs differ by $2k$, which exceeds the difference that any fixed radius allows. The full proof is checked by the Lean kernel.
:::

Hypothesis 3 writes the gap caused by mixed actions into the claim, so the refutation records that gap as well. Without hypothesis 3 the claim is stronger, so it is false too: checking that costs agree on each action separately does not guarantee a finite uniform error. The declaration uses only `OmegaInit` and `OmegaMath` on the strict backend, with axiom list `[]`, and records `propext` on the official backend.

Changing the readings gives the same clock a finite error radius. Let action 0 always report 0, and let action 1 report the state just before it acts. The executions from the two starts are always in different states, so an archive containing action 1 has at most one compatible replay. An archive containing only action 0 still admits both starts. Every two steps add the same cost to both replays, and the totals differ by 1 at odd lengths. The compatible totals therefore differ by at most 1, and the one-step archive attains 1. The least uniform integer radius is 1. [Omega Math's periodic criterion for matching readings](https://github.com/the-omega-institute/omegamath/blob/6ad6e683c248af08f17738c9c9b5327f4e6ac439/src/OmegaMath/Computability/ArchiveClockMatchingPeriod.lean#L119)

Reachability also determines which loops affect the error bound. Take three states and allow only 0 and 1 as starts. The sole action always gives the same reading. It sends 0 and 1 to 0 and leaves 2 fixed. Its costs at 0, 1, and 2 are 0, 1, and 2, respectively. The two executions from the allowed starts meet on the first step. The empty archive has total cost 0, and every nonempty archive produced by the machine has compatible totals 0 and 1, so the least uniform integer radius is 1. Starting instead from 0 and 2, each application of the action widens the cost gap by 2. Synchronized replays from the allowed starts never reach the pair (0, 2).

A longer archive can determine the worst-case error. Take two states, 0 and 1, and allow both as starts. Both actions are legal everywhere and always give the same reading. Action a swaps the states and costs 1 at state 0 and 0 at state 1. Action b sends both states to 0 and costs 0 at state 0 and 2 at state 1. On archives of at most one step, an integer estimate can always stay within 1 of the true total. Applying a and then b gives totals of 3 and 0 from the two starts, so any integer estimate is off by at least 2 on one execution.

An error of 2 suffices for archives of any length. Each consecutive pair of a actions cancels its cost difference, so the prefix before the first b contributes a gap of at most 1. The first b can add at most 2 to the gap and brings the two executions to the same state. The two totals for any archive therefore differ by at most 3, and rounding their midpoint up gives an estimate within 2 of both. The two-step example visits both orderings of the same pair of distinct states before b merges them.

For a four-state clock, let the same action give a constant reading and move the state along $3\to2\to1\to0\to0$. The costs of leaving states 0, 1, 2, and 3 are 1, 3, 3, and 4, respectively, and the allowed starts are 1, 2, and 3. Of the 12 ordered pairs of distinct states, synchronized replays from the allowed starts reach 10. The two missing pairs are $(0,3)$ and $(3,0)$. The number $L$ in [@thm-om-ch17-weighted-archive-clock-radius] can therefore be taken as 12 or as 10. From any one initial pair, at most three pairs of distinct states occur before the executions meet. Starting at $(3,1)$ visits $(2,0)$ and $(1,0)$ before reaching $(0,0)$.

For archives of length 0, 1, 2, and 3, the spreads between the largest and smallest compatible total costs are 0, 1, 3, and 5. After three steps every execution is at state 0, so each further step adds 1 to every total. For each archive, rounding the midpoint of the compatible extremes up gives an estimate with error at most 3. The three-step totals from states 3 and 1 are 10 and 5, so radius 2 cannot cover both. This is the least radius that [@cor-om-ch17-least-archive-clock-radius] gives for $D=5$.

The three bounds are close in this four-state example. Extend the countdown clock to states $0,\ldots,2d$, with $d\ge1$, and allow every even state as a start. The sole action always gives the same reading. It decreases a positive state by one and leaves zero fixed. A step costs 2 exactly when it starts at zero. The full graph contains $2d(2d+1)$ ordered pairs of distinct states. While both entries are positive, they have the same parity. Every ordered pair of distinct positive even states is an allowed start. Every ordered pair of distinct positive odd states is one step from the corresponding next even states. This gives $2d(d-1)$ reachable pairs with two positive entries. Zero can also pair with every positive state in either order, adding $4d$ pairs. The reachable set thus contains $2d(d+1)$ pairs of distinct states.

From any one initial pair the executions meet within $2d$ steps. The start $(0,2d)$ visits exactly $2d$ distinct pairs before meeting. For the seven-state clock the three bounds are $42$, $24$, and $6$. The first two count all ordered pairs of distinct states and the reachable ones, and either can serve as $L$ in [@thm-om-ch17-weighted-archive-clock-radius]. The third comes from the number of steps before the executions meet, and that theorem does not provide it. Comparing the extremes on all reachable pairs, raising the allowed length from five to six increases the maximum difference at $(0,6)$ from 10 to 12. Allowing a seventh step leaves the extremes unchanged at every pair because the executions have already met by step six.

From state $x$, a replay of length $n$ has total cost $2\max(n-x,0)$. Starts 0 and $2d$ realize the extremes, which differ by $2\min(n,2d)$. Their integer midpoint supplies an estimate, so the least uniform radius for the seven-state clock is 6. The six-step totals at the extremes are 12 and 0. Every shorter archive admits a radius below 6.

Short archives can underestimate the error even when two cycles have the same mean cost. Let the single action advance around two disjoint cycles and give the same reading at every step. The allowed starts are the first states of the two cycles. The successive step costs are $(18,20,20,20,2)$ on the left and $(20,20,20,20,0,16)$ on the right. Each cycle has mean cost 16. Subtracting 16 per step makes the running totals cycle through $(0,2,6,10,14)$ on the left and $(0,4,8,12,16,0)$ on the right. Comparing the two totals at each length through step nine gives an absolute difference of at most 2, so radius 1 suffices for those archives.

At step ten, the left execution returns to its start and the adjusted total on the right reaches 16. The actual totals are 160 and 176, forcing a uniform radius of at least 8. Both adjusted totals always lie between 0 and 16, so their absolute difference is at most 16 at every length. Radius 8 therefore suffices.

For cycles of four and six steps, take the successive costs to be (5, 5, 9, 1) and (7, 3, 7, 3, 3, 7). Again, the starts are the first states of the cycles and the sole action gives the same reading everywhere. Both cycles have mean cost 5. Subtracting the right total from the left gives the gaps 0, −2, 0, 2, 0, 2, 0, 2, 0, −2, 0, and 6 at steps 0 through 11. Radius 1 therefore suffices through step ten. At step eleven, the totals are 59 and 53 for the same archive, so every estimate misses at least one total by 3 or more. At step twelve, both cycles return to their starts with total cost 60. The cost gap repeats every twelve steps, so the midpoint gives an estimate of radius 3 for archives of every length. [Finite-cycle construction](https://github.com/the-omega-institute/omegamath/blob/bb7ed7fb665a1a0964598522effc5cdd2d50d59e/src/OmegaMath/Computability/ArchiveClockScaledTwoThree.lean#L125)

The observed comparisons already bound the gap at step eleven. Number each cycle’s positions from zero and subtract the common cost of 5 per step. Step eleven compares left position 3 with right position 5. The comparisons at steps seven, one, and five trace a path through left 3, right 1, left 1, and right 5. Adding the gaps along this path cancels the two intermediate totals. Each observed gap has magnitude at most 2, so the endpoint gap is at most 6. In this example all three directed gaps are 2, attaining the bound. [Shortest paths in the observed phase graph](https://github.com/the-omega-institute/omegamath/blob/940119b3d6654f95e1b9e0b07d8ffcc7dc19f8eb/src/OmegaMath/Computability/ArchiveClockObservedPhaseGraph.lean)

Both cycles start with total cost zero, so their positions numbered 0 can share a vertex in the phase graph. For periods 2 and 3, step four compares left 0 with right 1. Step three already compared left 1 with right 0, and step one compared left 1 with right 1. With a shared vertex, those two edges turn an absolute gap bound of 2 at steps zero through three into a bound of 4 at step four. Take step costs (3, 7) and (1, 9, 5), both with mean 5. The signed gaps at steps zero through five are 0, 2, 0, −2, 4, and −2, and the sequence repeats from step six. The totals at step four are 20 and 16, attaining the gap of 4. The action always gives the same reading, so the least uniform radius is 2.

Fixing the mean can give different bounds in the two directions. The left clock costs 2 per step. The right clock has a three-step cycle with positive integer costs totaling 6. Suppose the absolute gap after step two is at most 1. The first two right-hand costs then sum to between 3 and 5. Since the second step costs at least 1, the first costs at most 4 and at least 1. At step one, the largest left-minus-right gap is 1, attained by right-hand costs (1, 2, 3). The largest right-minus-left gap is 2, attained by (4, 1, 1). Both cycles meet the two-step observation bound. [Directional error bound at a fixed mean](https://github.com/the-omega-institute/omegamath/blob/b7fff7a2423e9c80971830bc9624a7cdb8b963bd/src/OmegaMath/Computability/ArchiveClockFixedRate.lean)

When comparing the extreme cost differences at consecutive lengths, also check the pairs reached by synchronized replays. Take four states again. The sole action gives a constant reading, follows $0\to1\to2\to1$, and leaves 3 fixed. The allowed starts are 0 and 3. Each step costs 1, except that leaving 2 costs 4. From $(0,3)$, the extreme differences are 0 and 3 for archives of length at most 3, and the same extremes hold at length at most 4. From $(1,3)$, reached after one step, the maximum grows from 3 to 6. Each circuit $1\to2\to1$ adds 3 to the difference while the other execution stays at 3, so there is no finite uniform radius.

The mean cost also determines when the observation bound is attainable. Let the left clock cost a positive integer $m$ per step and the right clock have a two-step cycle with total cost $2m$. If the absolute gap after one step is at most $C$, the left-minus-right gap is at most $C$ and at most $m-1$, since the first right-hand step costs at least 1. Set $a=\min(C,m-1)$. Right-hand costs $m-a$ and $m+a$ attain the gap $a$. In this example the common mean must reach $C+1$ for the gap to attain the full allowance $C$.

For arbitrary periods, merge the two initial phases and let $C$ be the shortest path weight between the query phases using only observation edges. If the denominator of the common mean divides both periods and the mean is at least $C+1$, the signed gap can attain $C$. Clip both sequences of cumulative corrections to the same interval of width $C$. Clipping can only reduce absolute differences at observed ticks, and it leaves the query values at the interval endpoints. Each step of the common baseline adds at least $C+1$. The change in the correction between adjacent steps leaves at least 1 of that cost. [Omega Math formalization](https://github.com/the-omega-institute/omegamath/blob/e9d588a56b41d5b22bb4c7c321d9c2276e844c0a/src/OmegaMath/Computability/ArchiveClockFixedRate.lean#L486)

If a positive integer $d$ divides both periods, write the common mean as $1+e/d$ with $e$ a nonnegative integer. The exact signed bound lies between $\min(e,C)$ and $C$, so a mean of $1+C/d$ suffices to attain the observation bound. For periods $d$ and $2d$ with a constant observation allowance $C$, the lower bound is exact at step one. Let $a=\min(e,C)$ and start with cost 1 at every step. Add $a$ to step 1 of the left cycle and to steps $d+1$ and $2d$ of the right cycle. Then add $e-a$ to both clocks at the first step of every block of length $d$. These equal additions cancel, leaving a cumulative gap of $a$ at every tick from 1 to $2d-1$. The left cycle has total excess cost $e$, which also bounds its first-step advantage. [Omega Math's rational-mean bound](https://github.com/the-omega-institute/omegamath/blob/64592eac0129509c70505c350438799f855fc5b8/src/OmegaMath/Computability/ArchiveClockFixedRate.lean#L1028)

Let $g$ be the greatest common divisor of the two periods. Multiplying the observation weights by $d$ lets us assign weight $e$ to every cycle edge. Observation edges preserve the phase index modulo $g$, while each cycle edge decreases that residue by 1. At a single tick, the two endpoints have the same residue. A path that uses cycle edges must use at least $g$ of them, giving weight at least $ge$. The shortest path using only observation edges has weight $dC$, so the observation bound is attainable whenever $ge\ge dC$. The condition is exact in the worst case. Take periods 4 and 6 and require equal totals through tick seven except at ticks three and seven, which each allow an absolute gap of 5. At tick seven the observation bound is 5, and the path through the shared origin uses exactly two cycle edges. Raising the common mean from 3 to $7/2$ raises the maximum left-minus-right gap at tick seven from 4 to 5. The step costs (1, 6, 6, 1) and (1, 6, 6, 1, 1, 6) attain 5 at mean $7/2$. [Omega Math saturation threshold](https://github.com/the-omega-institute/omegamath/blob/62e499005ee4fbd28723f000e79851f90800f6cc/src/OmegaMath/Computability/ArchiveClockGcdSaturation.lean#L231)

Raising the common mean from 1 to 2 can increase the largest left-minus-right gap at a given tick by 3. Take periods 2 and 3 and allow an absolute gap of 5 at ticks zero through three. At mean 1, every step costs 1, so the gap at tick five is zero. At mean 2, the left clock has completed two cycles and taken one more step. Its total is at most 11 because each cycle costs 4 and its first step costs at most 3. The right clock has completed one cycle and taken two more steps, for a total of at least 8. The left costs (3, 1) and the right costs (1, 1, 4) give absolute gaps of 0, 2, 2, and 1 at the observed ticks. They attain a left-minus-right gap of 3 at tick five.

The same observation bound can have different critical means in the two directions. Swapping the clocks gives the threshold for the opposite direction. At or above the larger critical mean, each direction can attain the observation bound. Take periods 2 and 4 with absolute gap allowances $(0,2,1,1)$ at ticks 0 through 3. The observation path weight for tick one is 2. At mean 1, every step costs 1. At mean $3/2$, right-hand costs $(3,1,1,1)$ and left-hand costs $(1,2)$ attain a right-minus-left gap of 2 at the first tick. The left cycle then totals 3, so its first step costs at most 2 and its first-step advantage is at most 1. At mean 2, left-hand costs $(3,1)$ and right-hand costs $(1,2,3,2)$ give a left-minus-right gap of 2. Both attaining pairs satisfy the allowances at ticks two and three. The common mean comes in increments of $1/2$, so the critical means are $3/2$ for right-minus-left and 2 for left-minus-right. [Lean program for thresholds from observations](https://github.com/the-omega-institute/omegamath/blob/0483b2f81843113d4d5f0fa2612dd5318a1344d2/src/OmegaMath/Computability/ArchiveClockObservationThreshold.lean#L232) · [Critical means in both directions](https://github.com/the-omega-institute/omegamath/blob/32fceafd88c93df8381ff905121084b7d40de349/src/OmegaMath/Computability/ArchiveClockBidirectional.lean#L125)

### 17.1.5 Growth and Plateaus in the Linear Model {#sec-om-ch17-linear-growth-and-stability}

In the linear model, a fixed evolution and observation give a tower of growing subspaces. The next theorems bound its growth and characterize when a plateau persists. Both cited declarations are built on Mathlib, and their frozen records list the axioms `propext`, `Classical.choice`, and `Quot.sound`.

::: {.theorem #thm-om-ch17-krylov-growth-and-stability title="Strict Growth Bound and Permanent Stability of Observable Krylov Subspaces" lean="D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently"}
Let $V$ and $Y$ be finite-dimensional inner-product spaces over $\mathbb{k} \in \{\mathbb{R}, \mathbb{C}\}$, let $T : V \to_{\mathbb{k}} V$ and $C : V \to_{\mathbb{k}} Y$ be linear maps, and write $\mathcal{K}_m := \operatorname{observableKrylov}(T, C, m)$ for the $m$-th observable Krylov subspace. Then:

1. **Strict growth bound**: the cardinality of strict inclusion steps satisfies

   $$
   \operatorname{encard}\bigl\{m \in \mathbb{N} \;\big\vert\; \mathcal{K}_m < \mathcal{K}_{m+1}\bigr\} \;\le\; \dim_{\mathbb{k}} V - \dim_{\mathbb{k}} \operatorname{ran}(C);
   $$

2. **Permanent stability**: if $\mathcal{K}_m = \mathcal{K}_{m+1}$ at some stage $m \in \mathbb{N}$, then $\mathcal{K}_{m+r} = \mathcal{K}_m$ for every $r \in \mathbb{N}$.
:::

::: {.proof}
Because the chain $\mathcal{K}_m$ is monotone with integer dimensions and starts at $\dim \mathcal{K}_0 = \dim \operatorname{ran}(C^*) = \dim \operatorname{ran}(C)$, each strict inclusion increases dimension by at least $1$, bounding the total number of strict steps by the codimension $\dim V - \dim \operatorname{ran}(C)$. Once $\mathcal{K}_m = \mathcal{K}_{m+1}$, invariance under $T^*$ follows and induction on $k$ places every generator $(T^*)^k C^* y$ inside $\mathcal{K}_m$, locking all subsequent stages. The full proof is checked by the Lean kernel.
:::

When each positive Schur innovation enlarges the span, a $d$-dimensional carrier starting from rank $r$ allows at most $d-r$ such steps. Permanent stability after one stagnant step applies when the successive spans are exactly the Krylov tower of one fixed pair $(T,C)$. Without that condition it can fail. For example, $T=I$ on $\mathbb R^2$ and $C(x,y)=x$ give the constant tower $\operatorname{span}(e_1)$, yet an independent crystallization rule can accept $e_2$ with Schur innovation $1$. Once the span fills the carrier, further time increments can only come from new comparison cycles.

## 17.2 Static Holographic Canvas, Legless Ternion Sphere, and the Memory Split Law {#sec-om-ch17-static-canvas-and-memory-split}

Once $\mathcal{S}$ has no exterior port, the classical intuition of "what moves" inverts completely (`MODEL`): **the totality $\mathcal{S}$ is a strictly static holographic canvas** (echoing the timeless Wheeler–DeWitt constraint $\hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle = 0$). Neither mountains nor a river of time flow past; only the observer's focus cursor rolls down the single rational fidelity gradient $\nabla\kappa$. Having no exterior floor to brace against ($\partial\mathcal{S} = \emptyset$), this focus behaves as a **legless ternion sphere**: it cannot apply external thrust to halt its longitudinal descent (structural time), yet remains completely free to steer its transverse rational yaw $u \in \mathbb{Q}$, selecting which valley of crystallized relations it traverses across the static canvas.

Zero-mutation query access over a static memory array is anchored by the frozen reversible routing theorem. The four declarations cited use only `OmegaInit` and `OmegaMath` on the strict backend, and the axiom record is `[]` on both sides.

::: {.theorem #thm-om-ch17-reversible-qram title="Correctness of Reversible Zero-Mutation Routing Queries on a Static Array" lean="D5/S3/Quantum/Routing/GroupValuedQuery.route_reaches_addressed_leaf D5/S3/Quantum/Routing/GroupValuedQuery.query_effect D5/S3/Quantum/Routing/GroupValuedQuery.query_reversible D5/S3/Quantum/Routing/GroupValuedQuery.amplitude_action"}
Take the reversible binary routing network of depth $n \in \mathbb{N}$. Let $G$ be any group, written additively but not necessarily commutative, and let $D : \mathrm{Address}\,n \to G$ be the static table. All four statements hold simultaneously:

1. **One-hot leaf routing**: for all $a, i : \mathrm{Address}\,n$ and $e : \mathrm{Bool}$, `leaf n (route n a (clean n e)) i = if i = a then e else false`;
2. **General wire readout**: for every wire state $w$ and register $r \in G$, `query n D (a, w, r) = (a, w, r + readAmount n D (route n a w))`, where `readAmount` adds the table entries at the set leaves in the order of the addresses; the query `unquery`, which subtracts the same entries in the opposite order, and `query` undo each other on every state;
3. **Clean zero-mutation query**: `query n D (a, clean n true, r) = (a, clean n true, r + D a)`, leaving the static array $D$, address $a$, and clean workspace `clean n true` completely unmodified; with the enable bit `false`, `query n D (a, clean n false, r) = (a, clean n false, r)`;
4. **Reversible coherent action on amplitudes**: let $\psi$ assign to every state $(a, w, r)$ an amplitude in an arbitrary type; a query moves the amplitude of each state to its image, and $Q\psi$ denotes the resulting function. The action of `unquery` and $Q$ undo each other pointwise, and on the clean workspace `clean n true` (written $\mathrm{clean}$ below) $(Q\psi)(a, \mathrm{clean}, r) = \psi(a, \mathrm{clean}, r - D(a))$; if $\psi$ has one constant value off the clean workspace, such as $0$ for complex amplitudes, then so does $Q\psi$.
:::

::: {.proof}
Induction on tree depth $n$ establishes one-hot leaf activation; controlled addition at the leaves writes the reading into the register, and running the routing gates in reverse (uncomputation) restores every routing wire, while the static table $D$ serves only as control data and is never written. Every step has an inverse, so the query is a bijection of the set of states; amplitudes move along with the states, which gives item 4. The full proof is checked by the Lean kernel.
:::

When $G$ is a finite commutative group with decidable equality and the amplitudes are complex, this action is also a unitary matrix: $Q := \mathrm{queryMatrix}\,n\,D$ satisfies $Q^{\mathsf{H}} Q = Q Q^{\mathsf{H}} = 1$ and $Q *_{\mathrm{v}} \mathrm{initialized}(n, \psi) = \mathrm{initialized}(n, \lambda s \mapsto \psi(s_1, s_2 - D(s_1)))$ for every $\psi : \mathrm{Address}\,n \times G \to \mathbb{C}$. This is the frozen declaration [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness), which is built on Mathlib; its frozen record carries no axiom measurement, so the three standard axioms are only a permitted upper bound.

If the underlying canvas carries no intrinsic labels distinguishing "seconds" from "meters," how does spacetime split into time and space? Through the observer's finite-capacity **memory window $\mathcal{W}_M$** (`MODEL` paired with exact orthogonal algebra `hand derivation`). Against the orthogonal projection pair $(P_{\mathcal{W}_M}, P_{\mathcal{W}_M^\perp}) = (P_{\mathcal{W}_M}, I - P_{\mathcal{W}_M})$, each unit-budget comparison step splits orthogonally into internal temporal overwrite and external spatial shift:

$$
\kappa_{\mathrm{time}} \;+\; \kappa_{\mathrm{space}} \;\equiv\; 1, \qquad \kappa_{\mathrm{time}} := \|P_{\mathcal{W}_M}\psi\|^2 = \frac{(\Delta\tau_{\mathrm{mem}})^2}{\Delta t^2}, \qquad \kappa_{\mathrm{space}} := \|P_{\mathcal{W}_M^\perp}\psi\|^2 = \frac{\Delta x^2}{\Delta t^2}.
$$

- **In-window share $\kappa_{\mathrm{time}}$ (temporal overwrite)**: the component coherent with existing memory registers that updates internal self-history, experienced as proper time $\Delta\tau_{\mathrm{mem}}$;
- **Out-of-window residual $\kappa_{\mathrm{space}}$ (spatial shift)**: the orthogonal component overflowing $\mathcal{W}_M$ into $\mathcal{W}_M^\perp$, externalized as spatial displacement $\Delta x$.

Writing the positive-definite budget conservation as $(\Delta\tau_{\mathrm{mem}})^2 + \Delta x^2 = \Delta t^2$ and transposing $+\Delta x^2$ to read off the remaining proper-time budget produces **the Minkowski minus sign directly**:

$$
(\Delta\tau_{\mathrm{mem}})^2 \;=\; \Delta t^2 - \Delta x^2.
$$

With a rational half-tangent parameter $u \in \mathbb{Q} \cap [0, 1)$, both the circular memory split and the hyperbolic Lorentz factors rationalize simultaneously with zero square roots (`hand derivation`):

$$
v = \frac{2u}{1+u^2}, \qquad \frac{\Delta\tau_{\mathrm{mem}}}{\Delta t} = \frac{1-u^2}{1+u^2}, \qquad \gamma = \frac{1+u^2}{1-u^2}, \qquad \gamma v = \frac{2u}{1-u^2}, \qquad \gamma^2 - (\gamma v)^2 \equiv 1.
$$

Scanning memory capacity $M = \dim\mathcal{W}_M$ across its three regimes (`MODEL`) separates: $M = 0$ (massless photon limit, $\kappa_{\mathrm{time}} = 0, \kappa_{\mathrm{space}} = 1$, proper time frozen), $1 \le M < M_\Omega$ (massive finite observers sharing time and space, where spatial rest spends the full budget refreshing internal identity as rest energy), and $M = M_\Omega$ (the full totality with $\mathcal{W}_{M_\Omega}^\perp = \{0\}$, $\kappa_{\mathrm{time}} = 1, \kappa_{\mathrm{space}} = 0$, leaving no exterior space).

The memory projection uses $\Delta\tau_{\mathrm{mem}}$ for its proper-time readout. The structural clock $\tau$ of §17.1 uses the innovations and cycles of the comparison graph. The figure shows both readouts.

::: {.figure src="ch17-observer-memory-split"}
**Memory projection and the structural clock.** Left, the unit step has in-window and out-of-window legs of lengths $4/5$ and $3/5$. Right, the seed replay is flat, the first comparison edge adds no cycle, and the second new state closes a triangle. The dashed line repeats only the seed.
:::

## 17.3 Single-Gradient Unification of Physics and Geodesic Intelligence {#sec-om-ch17-single-gradient-unification}

On the rational ternion sphere, substituting $\kappa = \frac{1 + \cos\Delta\theta}{2}$ and rational spread $s := 1 - \kappa \in \mathbb{Q}\cap[0,1]$ converts the trigonometric versine step action $1 - \cos\Delta\theta$ identically into the **cumulative rational spread action**:

$$
\mathcal{S}_\Omega \;=\; 2\sum_{t=1}^N s_t \;=\; 2\sum_{t=1}^N (1 - \kappa_t) \;\in\; \mathbb{Q}_{\ge 0}.
$$

Explicitly labeled as an integrative **`MODEL`** synthesis, minimizing $\mathcal{S}_\Omega$—rolling along the single rational fidelity gradient $\nabla\kappa$—unifies five domains under one rational algebra:

1. **Geodesic fall and inertial motion**: for a fixed total turn $0 < \Theta < \pi$ with all steps in the same direction, evening out any two unequal steps strictly lowers the action, which forces free motion to take equal fidelities $\kappa_1 = \dots = \kappa_N$ and follow the origin-free heap recurrence $x_{t+1} = [x_t, x_{t-1}, x_t]$ (`hand derivation`; the recurrence stays rational when started from two rational neighbors, whereas the equal-division points between two given rational endpoints need not be rational); in static Schwarzschild spacetime, at the instant a freely falling body is released from rest, its spatial acceleration $\frac{d^2 x^i}{d\tau^2} = \frac{1}{2}g^{ij}\partial_j g_{00}(c\,dt/d\tau)^2$ is given by the spatial gradient of the temporal metric budget $g_{00}$, matching the $\mathcal{W}_M^\perp$ projection of $\nabla\kappa$.
2. **Rational Weinberg trace ratio $3/8$**: on one complete chiral Weyl fermion generation $\mathcal{H}_{\mathrm{Weyl}}$ under a uniform unitary-invariant arc-trace stiffness postulate (`MODEL`; the ratio depends on complete-generation content and equal trace weights), color count $N_c = 3$ with quark charges $(+\frac{2}{3}, -\frac{1}{3})$ yields exact rational traces $\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2) = 2$ and $\operatorname{Tr}_{\mathrm{Weyl}}(Q^2) = 2\bigl(1 + 3(\frac{4}{9} + \frac{1}{9})\bigr) = \frac{16}{3}$ (the case $N_c = 3$ of the frozen theorem [`weyl_traces_quantized`](lean:D5/S3/Quantum/Gauge/GeneralColorChiralAnomalyRigidity4D.weyl_traces_quantized), which is built on Mathlib with recorded axioms `propext`, `Classical.choice`, and `Quot.sound`), locking the bare mixing ratio to

   $$
   \sin^2\theta_W(\mu_{\mathrm{arc}}) \;=\; \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)} \;=\; \frac{2}{16/3} \;=\; \frac{3}{8}.
   $$

3. **$N \ge 5$ overconstraint tension and geometric gravity**: in three dimensions, $N \ge 3$ points carry $\binom{N}{2}$ pairwise constraints (in general position, exactly $3N - 6$ of them independent) against $3N - 6$ rigid Euclidean degrees of freedom, yielding the exact combinatorial overconstraint excess (`hand derivation`):

   $$
   \Delta E(N) \;=\; \binom{N}{2} - (3N - 6) \;=\; \frac{(N - 3)(N - 4)}{2}.
   $$

   Up to a tetrahedron ($N = 3, 4$), $\Delta E(N) = 0$ and, in general position, realizable distances carry no redundancy; beginning at $N = 5$, the excess $\Delta E(5) = 1$, $\Delta E(6) = 3, \dots > 0$ lets the complete-graph truss carry at least $\Delta E(N)$ dimensions of self-stress. Target distances that can be realized together in $\mathbb{R}^3$, such as those of five actual points, still close flatly with zero tension; those that cannot necessarily leave irreducible geometric tension (`hand derivation`), interpreted here as the discrete seed of gravitational curvature (`MODEL`).
4. **Quantum five postulates in rational projective coordinates**: pure states are classes of homogeneous projective ternion rays $\mathbb{QP}^3$ modulo right multiplication by phases $a + b\mathbf{i}$ (lifted to `PythSpinor` for $720^\circ$ spinor sign memory), Born weights are the radical-free two-term ratios $\kappa(p, q) + \kappa(p, q\mathbf{i}) = \frac{\langle p, q\rangle^2 + \langle p, q\mathbf{i}\rangle^2}{\|p\|^2\|q\|^2} \in \mathbb{Q}\cap[0,1]$ (the numerator is the ray kernel $R(p, q)$ of [@thm-ch04-ray-kernel-hopf-and-homogeneity]), for which the single term $\kappa(p, q) = \frac{\langle p, q\rangle^2}{\|p\|^2\|q\|^2}$ is a lower bound ($p = 1$ and $q = \mathbf{i}$ differ only by a phase, so their Born weight is $1$ while $\kappa(p, q) = 0$), unitary evolution is norm-preserving integer spinor multiplication, composite systems juxtapose multi-field tensor factors, and record stabilization corresponds to idempotent pinching once $1 - \kappa \le \varepsilon_{\mathrm{self}}$.
5. **Normalization-free Ternion Field Transformer (TFT)**: replacing floating-point `Softmax` exponentials and square-root `LayerNorm` with exact rational fidelity scoring $\kappa(q_i, k_j) \in \mathbb{Q}\cap[0,1]$ and norm-preserving Cayley/heap rotor transport on $(\mathbb{QP}^3)^K$, where longitudinal `KV-Cache` slots and transverse rotor channels trade off along the exact memory split $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$ while forward inference follows minimal cumulative spread $\mathcal{S}_\Omega$.

::: {.example #ex-om-ch17-quantitative-audit title="Quantitative Audit: Structural Time, Rational Lorentz Split, and Overconstraint Excess"}
We verify all three rational benchmark computations by hand (`hand derivation`):

1. **The three-beat structural clock.** Start with the seed $e_0=(1,0,0,0)$ and no edges. Beat $1$ repeats the seed, giving $\Delta\mathcal I_{\mathrm{Schur}}=\Delta b_1=0$. Beat $2$ adds $h_1=(1,1,0,0)$ and the comparison $e_0\to h_1$. The residual is $(0,1,0,0)$, so $\Delta\mathcal I_{\mathrm{Schur}}=1/2$. The graph remains a tree and $\tau_2=1/2$. Beat $3$ adds $h_2=(1,0,1,0)$ and the comparisons $e_0\to h_2$ and $h_1\to h_2$. The residual is $(0,0,1,0)$, again giving $1/2$. The underlying triangle has $b_1=3-3+1=1$, so $\tau_3=1/2+1/2+1=2$. The directed graph is acyclic. The lab takes the quaternion product $h_1h_2=(1,1,1,1)$ as a separate candidate at beat $4$.
2. **Rational memory split and hyperbolic identity**: at $u = \frac{1}{3}$, $v = \frac{3}{5}$ and $\frac{\Delta\tau_{\mathrm{mem}}}{\Delta t} = \frac{4}{5}$, giving $\kappa_{\mathrm{time}} = \frac{16}{25}$ and $\kappa_{\mathrm{space}} = \frac{9}{25}$ ($\frac{16}{25} + \frac{9}{25} = 1$); transposition gives $(\gamma, \gamma v) = (\frac{5}{4}, \frac{3}{4})$ with $(\frac{5}{4})^2 - (\frac{3}{4})^2 = \frac{25-9}{16} = 1$.
3. **Overconstraint excess and Weinberg trace ratio**: $\Delta E(3) = 0$, $\Delta E(4) = 0$, $\Delta E(5) = \frac{2 \times 1}{2} = 1$, $\Delta E(6) = \frac{3 \times 2}{2} = 3$, and $\frac{2}{16/3} = \frac{6}{16} = \frac{3}{8}$.
:::

::: {.remark #rem-om-ch17-epistemic-and-open-boundaries title="Epistemic Stratification and Open Problem Boundaries"}
This chapter maintains strict separation across evidence tiers: [@thm-om-ch17-strategic-response-obstruction], [@thm-om-ch17-public-prediction-fixed-point], [@thm-om-ch17-archive-clock-recovery], [@thm-om-ch17-archive-mismatch-search], [@thm-om-ch17-single-archive-estimate], [@thm-om-ch17-archive-clock-finite-horizon], [@thm-om-ch17-weighted-archive-clock-radius], [@cor-om-ch17-least-archive-clock-radius], [@thm-om-ch17-unary-agreement-refutation], [@thm-om-ch17-krylov-growth-and-stability], and [@thm-om-ch17-reversible-qram] are frozen **`LEAN ✓`** declarations on `trureturing@dev`, and the cited frozen declaration [`weyl_traces_quantized`](lean:D5/S3/Quantum/Gauge/GeneralColorChiralAnomalyRigidity4D.weyl_traces_quantized) supplies the one-generation traces $2$ and $\frac{16}{3}$ and hence the ratio $\frac{3}{8}$; orthogonal transposition, rational Lorentz parametrization, and $\Delta E(N)$ are exact **`hand derivations`**; the port-free observer pentad $\mathfrak{O} \equiv \mathcal{U}_\Omega$, static-canvas gravity reading (connecting to the Wheeler–DeWitt constraint $\hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle = 0$, B. S. DeWitt, *Phys. Rev.* **160**, 1113, 1967; D. N. Page & W. K. Wootters, *Phys. Rev. D* **27**, 2885, 1983), uniform trace-stiffness postulate, and TFT architecture are **`MODEL`**. Deriving the full $3+1$-dimensional Lorentzian Einstein field equations and black-hole horizon unitarity from discrete ternary comparisons and finite memory splits remains explicitly **`OPEN`**.
:::

::: {.film src="the-observer-as-the-universe"}
**An observer without ports, whose time is new structure and whose space is the share outside its memory window (2 min 58 s).** A box with input and output ports closes into the violet port-free observer pentad; the residuals and cycles of the comparison graph's three beats give structural time $\tau = 0, \tfrac{1}{2}, 2$. The Krylov dimensions $1, 2, 3, 4, 4$ of a cyclic shift on $\mathbb{Q}^4$ meet the green ceiling, and the zero-write query reads $D(a) = 4$ from a sample depth-$2$ table ([@thm-om-ch17-krylov-growth-and-stability], [@thm-om-ch17-reversible-qram]). At $u = \tfrac{1}{3}$ the unit step splits into a cyan $4/5$ and a magenta $3/5$, with shares $\tfrac{16}{25} + \tfrac{9}{25} = 1$, $\gamma = \tfrac{5}{4}$ and $\gamma v = \tfrac{3}{4}$; the bar chart gives $\Delta E(N) = 0, 0, 1, 3, 6, 10$ and the trace ratio is $\tfrac{3}{8}$. All numbers are computed on screen (`hand derivation`); the observer as universe, the still canvas and the equal-weight trace postulate are violet `MODEL`, and deriving the Einstein field equations and horizon unitarity is red `OPEN`.
:::

Explore all four rational quantities of the chapter together in the interactive lab card below: choose the rational half-tangent parameter $u$ or slide the rational share $\kappa_{\mathrm{time}} = P/Q$ to track $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$ and $\gamma^2 - (\gamma v)^2 \equiv 1$, inspect the exact one-generation Weinberg trace ratio $\frac{3}{8}$, vary node count $N$ to watch the overconstraint excess $\Delta E(N) = \frac{(N-3)(N-4)}{2}$ ignite at $N = 5$, and step through the monotone rational growth of structural time $\tau$.

::: {.viz src="adelic-arithmetic-observer-lab" preset="static-canvas-memory-split" height="520"}
**Static-canvas memory split and single-gradient unification lab card (`static-canvas-memory-split`).** Choose the rational half-tangent parameter $u \in \{0, \frac{1}{5}, \frac{1}{3}, \frac{1}{2}, \frac{2}{3}\}$ or slide the rational share $\kappa_{\mathrm{time}} = P/Q$ to verify the orthogonal memory split $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$ and radical-free Lorentz identity $\gamma^2 - (\gamma v)^2 \equiv 1$ live, alongside the exact fermion trace ratio $\sin^2\theta_W = \frac{3}{8}$, the three-dimensional overconstraint excess $\Delta E(N) = \frac{(N-3)(N-4)}{2}$ jumping from $0$ to $1$ at $N = 5$, and the three-beat monotone trajectory of structural time $\tau = 0 \to \frac{1}{2} \to 2$ ([@def-om-ch17-observer-pentad], [@ex-om-ch17-quantitative-audit]; orthogonal algebra and counts are exact `hand derivations`, the physical and observer synthesis is marked `MODEL`, and finite Krylov saturation plus zero-mutation routing are anchored by [@thm-om-ch17-krylov-growth-and-stability] and [@thm-om-ch17-reversible-qram]).
:::

With the mathematics, computation, and observer model in place, the next chapter turns to Lean 4 replay of selected strict library closures and paired D5 evidence, then returns to the four-mode workbench.
