# 24.1 Discrete Contraction Must Stabilize: The Finite Contracting Update Theorem {#sec-ch24-1}

In [Chapter 21](ch21-diagonalization-and-escape.md), a diagonal driven by a fixed-point-free `twist` escapes the given catalog, whereas some feedback updates settle at a fixed point. What additional conditions guarantee stability?

First compare two different stabilization mechanisms. On $[0,1]$, the derivative bound $|\cos'\theta|=|\sin\theta|\le\sin1<1$ makes $\cos$ contract distances between any two points, and iteration converges to a unique fixed point. A finite-set update instead requires only **that no candidates be added**: $U : \mathcal{P}(X)\to\mathcal{P}(X)$ satisfies $U(A)\subseteq A$ for every $A\subseteq X$. This pruning condition concerns order rather than metric contraction; it does not even require $U$ to preserve inclusion between arbitrary pairs of sets. Finiteness makes the pruning stop.

In the Lean module `D5/S1/FixedPoints/FiniteContractingStability`, we establish this discrete stabilization law. Note carefully every hypothesis retained in the theorem box — finiteness of the ambient type (`[Finite X]`), pointwise subset contraction (`hU : ∀ A, U A ⊆ A`), and the recursive update equation (`hS : ∀ n, S (n + 1) = U (S n)`) — together with both parts of its conclusion: eventual stabilization by step $N \le |S_0|$ *and* the cardinality bound on the set of all strict changes across time (attained when each step deletes exactly one element until the set is empty; manual derivation).

::: {.theorem #thm-finite-contracting-updates-stabilize title="Stabilization and Strict-Change Bound for Contracting Set Updates on Finite Spaces" lean="D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize"}
Let $X$ be a finite type (`[Finite X]`), let $U : \operatorname{Set} X \to \operatorname{Set} X$ be a set update operator, and let $S : \mathbb{N} \to \operatorname{Set} X$ be a sequence of subsets satisfying:

1. **Pointwise contraction (`hU`)**: for every subset $A \subseteq X$, $U(A) \subseteq A$;
2. **Recursive update dynamics (`hS`)**: for every $n \in \mathbb{N}$, $S(n + 1) = U(S(n))$.

Then both statements hold (writing `.ncard` for natural-number set cardinality):

1. **Eventual stabilization within $|S(0)|$ steps**: there exists a stabilization index $N \le (S(0)).\mathrm{ncard}$ such that for all $n \ge N$,

   $$
   S(n) = S(N) \qquad \bigl(\text{in particular, } U(S(N)) = S(N+1) = S(N)\bigr)\,;
   $$

2. **Upper bound on the number of strict changes**: the number of steps at which the set changes strictly is bounded by the initial cardinality:

   $$
   \bigl\{\, n \in \mathbb{N} \;\big|\; S(n + 1) \neq S(n) \,\bigr\}.\mathrm{ncard} \;\le\; (S(0)).\mathrm{ncard}.
   $$
:::

::: proof
Combining `hS` and `hU` shows $S(n+1) = U(S(n)) \subseteq S(n)$ for every $n \in \mathbb{N}$, so the set sequence $S$ is antitone (`Antitone S`) and its natural-number cardinality sequence $n \mapsto (S(n)).\mathrm{ncard}$ is antitone as well. Whenever two consecutive cardinalities agree, $(S(n)).\mathrm{ncard} = (S(n+1)).\mathrm{ncard}$, equality of cardinalities for a finite subset $S(n+1) \subseteq S(n)$ forces set equality $S(n+1) = S(n)$ (`Set.eq_of_subset_of_ncard_le`); applying $U$ and `hS` then gives $S(n+2) = U(S(n+1)) = U(S(n)) = S(n+1)$, locking all subsequent sets and cardinalities. Applying Mathlib's `Nat.stabilises_of_antitone` to the cardinality sequence yields $N \le (S(0)).\mathrm{ncard}$ with $S(n) = S(N)$ for all $n \ge N$ (claim 1). For claim 2, any index $n$ with $S(n+1) \neq S(n)$ must satisfy $n < N$ (since $n \ge N$ implies $S(n+1) = S(N) = S(n)$), embedding $\{n \in \mathbb{N} \mid S(n+1) \neq S(n)\}$ into $\operatorname{Set.Iio}(N) = \{0, \dots, N-1\}$, whose cardinality is $N \le (S(0)).\mathrm{ncard}$. The full proof is checked by the Lean kernel.
:::

[@thm-finite-contracting-updates-stabilize] gives a discrete foundation for finite candidate pruning: its update rule reaches $U(S_N)=S_N$ in at most $|S_0|$ steps. The stable set can depend on the initial set and can be empty. For example, $U(A)=A$ makes every set a fixed point, whereas $U(A)=\varnothing$ deletes all candidates; both satisfy the hypothesis. A unique or nonempty self-consistent core therefore requires additional assumptions.

::: {.figure src="ch24-three-stops"}
**They all stop, but not necessarily at the same place.** All three rows start from $S_0 = \{0, 1, 2\}$ and apply the update once per step to the right until two neighbours agree; the box where a row stops is outlined in cyan, and the small loop says one more step gives it again. Row one is the text's example, 'drop the largest element above $0$', stopping at $\{0\}$; row two, $U(A) = A$, stops at once at $\{0, 1, 2\}$; row three, $U(A) = \varnothing$, stops at the empty set. All three meet the hypotheses of [@thm-finite-contracting-updates-stabilize] and stop within $|S_0| = 3$ steps.
:::

## Fair schedules for several pruning rules {#sec-fair-pruning-schedules}

A pruning process can alternate several rules. Each rule $U_r$ only deletes elements and preserves inclusion. Thus $U_r(A)\subseteq A$, and $A\subseteq D$ implies $U_r(A)\subseteq U_r(D)$. The state $A_n$ is the set after $n$ calls. A schedule is fair when every rule is called at arbitrarily late times.

::: {.theorem #thm-fair-pruning-core title="Fair pruning reaches the greatest common fixed subset" lean="D5/S1/FixedPoints/FairPruningStabilization.fair_stabilizes_at_core"}
Let the ambient set be finite. Every fair schedule for a nonempty finite indexed family of monotone deletion rules eventually stabilizes at the greatest common fixed subset $C$ of $A_0$. In particular,
$$
C=\bigcup\{F\subseteq A_0 : U_r(F)=F \text{ for every rule } r\}.
$$
:::

::: {.proof #pf-fair-pruning-core}
Every common fixed subset of $A_0$ survives each update by monotonicity. The decreasing sequence of sets has only finitely many strict decreases, so it has a constant tail. Fairness makes every rule act on the tail value and hence fix it. The tail value is therefore the greatest common fixed subset. It is nonempty exactly when $A_0$ contains a nonempty common fixed subset.
:::

::: {.theorem #thm-fair-pruning-sharp-time title="Sharp call counts for bounded-gap pruning" lean="D5/S1/FixedPoints/FairPruningStabilization.exact_stabilization_time"}
Suppose each window of $B$ consecutive calls includes every one of the $m$ rule labels. Such a schedule exists exactly when $B\ge m$. Put $d=|A_0\setminus C|$. The sharp uniform maximum number of calls to first reach $C$ is $d$ when $m=1$ and $Bd$ when $2\le m\le B$.
:::

::: {.proof #pf-fair-pruning-sharp-time}
A window of $B$ calls starting before first arrival must contain a strict deletion. If its state stayed constant, every rule would fix that state. There are only $d$ elements to remove, so $Bd$ calls suffice. With one rule, any unchanged call already certifies stability, and $d$ calls suffice.

To attain the bound, order the disposable elements and let one rule delete the least one present. Retaining a disposable element requires a smaller one to be present, and that condition persists when the input grows. The rule is therefore monotone. For multiple labels, let the other rules act as identities. Repeat a period of $B$ calls containing every rule, with the deleting rule appearing only in the last position. Each length-$B$ window sees all labels, and the $d$-th deleting call lands at time $Bd$. A single label calls the deleting rule every time and attains $d$.
:::

Apt’s chaotic iteration theorem identifies the stable core in the reverse inclusion order. The bound above counts the calls between strict changes as well. Under fairness alone, even a single required deletion can follow an arbitrarily long initial run of identity calls. [Apt, *The Essence of Constraint Propagation*, Theorem 7 and Corollary 8](https://ir.cwi.nl/pub/17342/17342A.pdf)
