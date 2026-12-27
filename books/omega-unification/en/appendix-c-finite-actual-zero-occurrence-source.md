# A Finite Actual Source for the Full Zero-Occurrence Law

<a id="ou-finite-actual-main"></a>

For every fixed positive computable width, the full signed analytic-multiplicity law in [C] admits an effective finite dyadic approximation with a deterministic bound on every actual draw. We construct the approximation from certified lower bounds on finite-prefix probabilities, complete its missing dyadic mass at one valid occurrence, and prove its error on the entire label/enclosure/source-return/retained-memory/spectator instrument. The resulting error enters the existing actual-to-ideal process budget in [L]. The original law, exact samplers, score, and Li target remain those of [C] and [L].

The argument is an `ARGUED` written proof in the local classical source model below, for which authors and reviewers are responsible. Classical RH uses the book's existing [frozen declaration][RH]; the other analytic dependencies retain [C]'s stated citation scope. Mathematical fresh fair bits, local replacement, absence of future environmental feedback, and the consumer's remaining apparatus certificates are explicit `MODEL` premises. The effective construction is a mathematical algorithm and proof, rather than a report of executed numerical, software or kernel validation. Physical instantiation and the overall unification problem remain outside the completed result.

## 1. Inputs, interface, and theorem

<a id="ou-finite-actual-setting"></a>

References [C] and [L] mean the book's current *Exact Sampling and Costs of Zero Occurrences* and *Conditional Li Scores and Reusable Memory*; precise locators are in [Section 8](#ou-finite-actual-references). We use exactly [C, §1]'s classical RH location statement for the actual zeta function, its completed theta representation, original paired-Hadamard normalization, gamma facts, and multiplicity-sensitive counting statement. Write $\xi$ for that actual entire Riemann completion, [C, (6)–(7)]. In particular, these are premises about the actual analytic function, rather than an arbitrary proposed sequence of roots. We reuse the deductions of [C, §§2–3]: the total rank-enclosure algorithm, the positive computable normalizer, computable probabilities, and normalized finite-prefix masses. No premise of root simplicity or a root-equality decision procedure is added. We use $\mathbb N_+=\{1,2,\ldots\}$, and for countable probability laws $u,v$ use $\operatorname{TV}(u,v)=\tfrac12\sum_o|u_o-v_o|$.

Let

$$
\mathcal O=\{+1,-1\}\times\mathbb N_+,
\qquad o_{2k-1}=(+,k),\quad o_{2k}=(-,k).
$$

The positive ordinates $\gamma_k$ are in nondecreasing order with analytic multiplicity. Put $\gamma_{(\sigma,k)}=\sigma\gamma_k$. For a fixed real $b>0$, the unchanged full original law is

$$
p_b(o)=\frac{A_b}{b^2+\gamma_o^2},\qquad
A_b=\frac b{Z_b(0)}>0,\qquad
Z_b(0)=\frac{\xi'(1/2+b)}{\xi(1/2+b)},\qquad
\sum_{o\in\mathcal O}p_b(o)=1.                         \tag{A1}
$$

Every atom is positive, the support is infinite, and every rank exists. A *valid width description* is a finite ordinary deterministic program $N_b$ that, on every integer $j\geq0$, halts with a rational $b_j$ satisfying $|b_j-b|\leq2^{-j}$, for the same fixed $b>0$. Totality, name correctness, and positive width are promises, not tests performed by the construction. Its other inputs are a rational $0<\varepsilon<1$ and an integer $m\geq0$. Each execution of $N_b$, including all its local computation and output, is charged.

Fix the ordinary deterministic realization of [C]'s rank algorithm once, using its prescribed finite-witness ordering, and fix its rational nearest-integer tie rule as in [C, §6], choosing the smaller integer at a tie. For $o=(\sigma,k)$, let $\mathsf R_m(o)$ be exactly the following record from that section. It consists of the sign and Elias gamma code of $k$, followed by the Elias gamma code of $r+1$, where the rank algorithm is run at precision $m+3$, $c_k$ is the midpoint of its returned positive-height interval, and $r$ is the nearest integer to $2^{m+2}c_k$ under the fixed tie rule. The precision $m$ is fixed common input, so it needs no per-call header. Its decoded enclosure is

$$
E_m(\sigma,k)=
\sigma\left[\frac{r-1}{2^{m+2}},\frac{r+1}{2^{m+2}}\right],               \tag{A2}
$$

with the endpoints ordered after multiplication by the sign. The declared per-call released interface is the exact label together with this same compact record; one may encode the pair by $\mathsf R_m$, since its label field is self-delimiting and exact. Separate fields, if used, are deterministic copies of those fields. No completion-branch flag, random tape, search trace, decoder trace, or other per-call source record is released. Equal heights at different ranks retain distinct labels and record blocks.

Here and below, a retained system includes every classical or quantum input, history, reference, apparatus memory, random-source state, or bath that can feed back, and any spectator correlated with them. The source's immutable table and fixed setup certificate are common constant data in the actual and ideal models, retained once. All its other writable state is a finite private register $S$, with a specified ready configuration $\eta_S$. This includes coin cells, comparison/control cells, work tapes and head positions. The fresh output buffer is a separate register $F$, initially in a product ready state $\eta_F$ independent of every other system. Its final output is retained, rather than being a private cell erased at return.

The admitted operation model is finite ordinary local classical work/output, fresh fair-bit preparation, and explicit local reset/replacement channels. Each acts as the identity on every other retained quantum or memory system. A fresh bit is the classical state $(|0\rangle\langle0|+|1\rangle\langle1|)/2$, independent of all existing systems, rather than an unspecified physical random generator. A cell reset replaces that cell by its designated blank state and traces its old state; every discarded environment is subject to an explicit no-future-feedback condition. The output is inaccessible until the fixed completion boundary. The accessible source clock is the discrete native clock of these local operations. Section 4 proves that its completion time is the same finite constant on every bit branch. An implementation exposing other timing or environmental information needs a certificate on that enlarged interface.

<a id="ou-finite-actual-result"></a>

**Main result (`ARGUED` written proof).** Under the preceding premises, for **every** $b>0$, **every** supplied finite ordinary total correct name program $N_b$ for that width, **every** rational $0<\varepsilon<1$, and **every** fixed integer $m\geq0$, one deterministic preprocessing procedure terminates and produces the following data and conclusions.

1. It produces a normalized finite-support dyadic law $q$ on valid labels, the matching records $\mathsf R_m(o)$ on its support, and a finite certificate of a rational bound

   $$
   0<e_{\rm src}<\varepsilon,
   \qquad \operatorname{TV}(q,p_b)\leq e_{\rm src}.          \tag{A3}
   $$

   Every actual draw returns a valid label and its canonical enclosure. Its law is $q$; it has no failed or discarded runs.

2. Suppose, at invocation, the private source, fresh output buffer and as-yet unrequested mathematical coins have the product state

   $$
   \eta_S\otimes\eta_F\otimes\sigma_{DZ}\otimes\tau_{\rm fresh},         \tag{A4}
   $$

   where $D$ comprises the entire other retained input, $Z$ is any additional spectator, $\sigma_{DZ}$ is arbitrary and may be arbitrarily correlated within $DZ$, and $\tau_{\rm fresh}$ gives independent fair bits, independent of $SFDZ$. The fixed classical setup data are identical in both models and can be included as an additional pure constant factor in (A4). Then the actual source is a completely positive trace-preserving (CPTP) instrument with output law $q$, returns **all** of $S$ in $\eta_S$ independent of its full output and $DZ$, and leaves $DZ$ unchanged. The ideal instrument has the same interface and return state, with law $p_b$. On this inserted domain, their half completely bounded trace-norm distance, including arbitrary spectators, equals $\operatorname{TV}(q,p_b)$ and is at most $e_{\rm src}<\varepsilon$. This statement includes countable ideal classical output and arbitrary trace-class retained/spectator inputs, as proved in Section 5. Fresh conditional coins, a new independent product ready output buffer at each call, and the returned source-ready state provide the invocation invariant.

3. In the specified local machine presentation of Section 4, preprocessing outputs an effective deterministic all-branch native draw cap $B_{\rm src}<\infty$, finite immutable table/code and live workspace bounds, and a finite record length cap $L_{\rm rec}$ for actual outputs. The draw clock has one fixed release time $B_{\rm src}$. Let $P_{\rm pre}<\infty$ be the entire preprocessing execution in that local presentation, including name runs, analytic searches, certificates, all table and record creation, cap construction, copying/loading, fixed-certificate output and cleanup. For any fixed finite $K\geq0$, setup followed by $K$ invocations uses at most

   $$
   P_{\rm pre}+K B_{\rm src}                              \tag{A5}
   $$

   native source steps, with the storage bounds in Section 4. Execution is paid once where incurred. Neither a bound known before the terminating searches nor any efficient uniform bound over valid names, widths, or precisions is asserted.

4. A finite real *actual source-charge* conclusion follows if those actually executed setup/draw/output/reset/randomness primitives have the upper charges specified in Section 6. For example, a pathwise upper comparison

   $$
   C^{\rm act}_{\rm src}\leq C_0+\kappa_{\rm pre}P_{\rm pre}
                 +\kappa_{\rm run}K B_{\rm src},            \tag{A6}
   $$

   with finite constants uniform over the admitted actual histories and branches, implies finite actual expected source charge. No reverse clock-domination inequality implies this upper conclusion. The other five-charge apparatus obligations, including exact nominal $J$, phase production, controlled operations/readout, calibration, counters and reference acquisition/return, remain the separate contracts of [C] and [L].

5. For a specified deterministic finite-horizon Li comparator $Q$, with the original $p_b$, original nominal harmonic weights, score and estimator of [L], substitute this actual source at each occurrence-source slot. Subject to the **other** complete-process hypotheses listed in Section 7, its change contributes at most $e_{\rm src}$ **once per occurrence invocation** to [L]'s actual-to-$Q$ error budget $\Delta$ in (22)–(24). Equations (25)–(27), their confidence transfer, and the adaptive-versus-iid distinctions then give precisely the bounds in Section 7. The change does not enter the comparator's intrinsic calibration bias a second time. No original-law conditional calibration for the changed actual process is inferred.

These are one source theorem and a conditional application of the existing Li theorem. The arithmetic part applies without a $J$ lottery and also at $b=1/2$. A source cap does not furnish a primitive cap for the rest of the Li apparatus.

## 2. A terminating dyadic construction

<a id="ou-finite-actual-dyadic"></a>

Write $p_i=p_b(o_i)$. We first explain precisely what the invoked source computations supply. [C, §2.4, (21)–(22)] gives finite certified rank enclosures of every requested accuracy, uniformly in rank. It counts actual analytic multiplicities by the argument principle on certified zero-free boundaries and never tests root equality. [C, §3.1, (23)–(24)] obtains a positive lower bound on $b$ by searching for $b_j-2^{-j}>0$, evaluates the entire completion at $1/2+b$, and obtains a positive normalizer using (A1). Its divisions follow strict nonzero lower-bound searches. The completion's removable value at $b=1/2$ is handled by the entire representation, without testing that equality. With the supplied total $N_b$, these are ordinary terminating finite computations for every individual request. Their elementary evaluations and contour verifiers are the finite rational ones in [C, §§2.1–2.3].

Consequently, for each requested rational accuracy, we can obtain rational intervals $[\ell_i,u_i]$ containing $p_i$, together with their finite evaluation/count/arithmetic witnesses. Name correctness remains the admitted promise: a finite transcript certifies executions and consequent interval bounds under that promise, not the semantic totality of the input program. Certificate checking consists of checking those finite computations and rational inequalities under the cited analytic premises. It uses no zero-tail constant or mean-runtime assertion.

For stages $s=1,2,\ldots$, set $N=2s$. At that stage compute intervals of width at most $2^{-s}/N$ for all $p_1,\ldots,p_N$. Set

$$
\alpha_i=\max(0,\ell_i),\qquad a_s=\sum_{i=1}^{2s}\alpha_i.
$$

Then

$$
0\leq\alpha_i\leq p_i,
\quad 0\leq p_i-\alpha_i\leq u_i-\ell_i,
\quad a_s\geq M_s-2^{-s},
\quad M_s=\sum_{i=1}^{2s}p_i\uparrow1.                 \tag{A7}
$$

For the middle inequality, if $\ell_i\geq0$ it follows by subtracting $\ell_i$; if $\ell_i<0$, then $p_i\leq u_i\leq u_i-\ell_i$. Normalization in (A1) gives the last limit. Accept the first stage satisfying the strict rational test

$$
a_s>1-\varepsilon/2.                                    \tag{A8}
$$

Every stage is finite. Since the lower bound in (A7) tends to one, a stage passes (A8). Equality in (A8) makes the stage fail and advances the search, so equality introduces no nontermination at a stage. Termination uses normalization, rather than an effective constant hidden in an asymptotic zero count.

Keep the accepted even $N=2s$ and its $\alpha_i$. Choose an integer $d\geq1$ by the terminating rational search

$$
N2^{-d}<\varepsilon/2.
$$

Define integers and dyadic subprobabilities

$$
n_i=\lfloor2^d\alpha_i\rfloor,\quad r_i=2^{-d}n_i\ (1\leq i\leq N),
\quad r_i=0\ (i>N),\quad s_r=\sum_{i=1}^{N}r_i,
\quad e_{\rm src}=1-s_r.                                \tag{A9}
$$

The floor is a finite rational/integer operation, including when $2^d\alpha_i$ is an integer. Because $0\leq\alpha_i-r_i<2^{-d}$,

$$
1>\sum_{i=1}^Np_i\geq s_r
>a_s-N2^{-d}>1-\varepsilon.                              \tag{A10}
$$

The first strict inequality holds because infinitely many positive atoms remain outside this finite prefix. Thus $0<e_{\rm src}<\varepsilon$; all the strict slack asserted here has a specified source. In particular,

$$
n_0=2^d-\sum_{i=1}^{N}n_i
$$

is a positive integer. Complete the dyadic law at the fixed valid label $o_1=(+,1)$:

$$
q_1=2^{-d}(n_1+n_0),\qquad
q_i=2^{-d}n_i\quad(2\leq i\leq N),\qquad
q_i=0\quad(i>N).                                        \tag{A11}
$$

All entries are nonnegative and sum exactly to one. This completion is a separately defined change of law. It is neither the original law conditioned on the prefix nor a rejection rule. There is no attempt that can fail: the completion mass is just another portion of $q_1$, without an exported flag.

For a complete error proof set $f_i=p_i-r_i$ on the entire countable alphabet, with $r_i=0$ outside the prefix. Then $f_i\geq0$ and, by absolutely convergent nonnegative summation,

$$
\sum_i f_i=1-s_r=e_{\rm src}.
$$

For $i\ne1$, $p_i-q_i=f_i\geq0$, while

$$
q_1-p_1=e_{\rm src}-f_1=\sum_{i\ne1}f_i\geq0.
$$

It follows, with total variation normalized by one half, that

$$
\operatorname{TV}(q,p_b)
=\tfrac12\sum_i|q_i-p_i|
=\sum_{i\ne1}f_i
=e_{\rm src}-(p_1-r_1)\leq e_{\rm src}<\varepsilon.        \tag{A12}
$$

The omitted original tail makes the sum in (A12) positive. Equality in its upper bound is possible only if $r_1=p_1$; this is not tested or needed. The finite certificate reports the rational upper bound $e_{\rm src}$, not an unevaluated claim that the exact TV has been computed. All signed labels and all multiplicity slots still have their original meanings. Some finite-prefix dyadic entries may be zero; this does not change the interface or the proof.

## 3. Canonical records and the fixed setup certificate

<a id="ou-finite-actual-records"></a>

For each of the finitely many $i\leq N$, compute $\mathsf R_m(o_i)$ by the fixed [C, §6] procedure. Opposite signs can reuse the same deterministic positive-height computation, with that computation charged once if actually reused. To check (A2) explicitly, let $h_m=2^{m+2}$. The rank interval has width at most $2^{-(m+3)}$, so its midpoint satisfies

$$
|\gamma_k-c_k|\leq2^{-(m+4)}.
$$

Nearest-integer rounding, including a rational tie, gives $|c_k-r/h_m|\leq1/(2h_m)=2^{-(m+3)}$. Hence

$$
|\gamma_k-r/h_m|
\leq2^{-(m+4)}+2^{-(m+3)}
<2^{-(m+2)}=1/h_m.                                    \tag{A13}
$$

This proves inclusion in (A2). The interval width is $2/h_m=2^{-(m+1)}\leq2^{-m}$, also at $m=0$. The positive midpoint gives $r\geq0$, so $r+1$ is a valid positive integer code. For the negative sign, multiplying the interval and reversing endpoints preserves inclusion and width. An enclosure may cross zero; its exact sign/rank label remains the signed nonzero occurrence. No extra sign or simplicity inference is taken from the enclosure endpoints.

The Elias gamma code of $k$ has length $2\ell(k)-1$, where $\ell(k)=1+\lfloor\log_2 k\rfloor$. With one sign bit and the code of $r+1$, the record length is exactly

$$
\ell_i^{\rm rec}=2\ell(k)+2\ell(r+1)-1
$$

for this fixed-precision combined encoding. It is finite and computable after the record computation. Let

$$
L_{\rm rec}=\max_{1\leq i\leq N}\ell_i^{\rm rec}.          \tag{A14}
$$

If a transport uses two explicit fields instead, use their fixed finite framing/copy lengths in this maximum; both models use that identical deterministic encoding. The discussion below uses the combined word. The same total map $o\mapsto\mathsf R_m(o)$ is defined on **all** original labels for the ideal instrument. Only its finite-prefix values are tabled for the actual machine. Thus the comparison matches records as well as occurrence probabilities; it does not replace an ideal analytic height by a different per-call proxy.

Retain once a finite setup object $\mathsf C$. It contains the finite input descriptions, accepted stage and probability enclosure witnesses, the rational data and comparisons in (A8)–(A10), $N,d,n_i,n_0,e_{\rm src}$, all finite-prefix records and their successful rank/count/rounding witnesses, the serialized draw table, and the machine-bound certificate of Section 4. In particular a finite rational check directly verifies $0<n_0/2^d=e_{\rm src}<\varepsilon$. A certificate may retain finite execution witnesses for the relevant name runs and analytic subcomputations. Every such witness is finite; finite traces can be checked step by step without deciding a program's future totality. The inequalities concerning the full analytic law are consequences of the accepted interval witnesses and [C]'s normalization/full-support theorems under the admitted premises.

Creating, copying, storing and outputting this object costs preprocessing work. It is not a per-call analytic certificate and is not reissued on each draw. In **both** compared models it is the identical fixed classical object, even though the ideal source uses $p_b$. It contains no random setup state and no unknown Li coefficient. The entire setup computation and its elapsed native time are deterministic for the fixed finite inputs; if that time is observable, it is the same common constant in both models. Private unsuccessful search data need not be retained, and the preprocessing cleanup erases them. If a realization retains such deterministic data, they must be incorporated in the common fixed object and their storage paid. Random or feedback-capable extra records are not covered by this option.

## 4. A local machine, its fixed release schedule, and all source work

<a id="ou-finite-actual-native"></a>

### 4.1 The native presentation

<a id="ou-finite-actual-machine"></a>

Fix a finite-alphabet, fixed-finite-number-of-tapes ordinary local machine presentation. A primitive acts on boundedly many adjacent tape cells with head moves in $\{-1,0,1\}$, requests one fresh bit, emits/writes one output symbol, resets one cell, or completes the call. Finite control changes are included. A presentation allowing a bounded combination of these actions is expanded into a fixed finite number of such primitives; the clock throughout is the expanded one. Blank, boundary and separator symbols belong to a fixed finite alphabet. There is no unbounded integer, word, real, table-lookup, or output primitive. Ordinary finite strings encode integers, rationals and programs. Loading a finite string takes local writes and moves.

The immutable draw table has one row for each $i=1,\ldots,N$. Let $u_i=2^dq_i$ be its nonnegative integer weights and

$$
C_0=0,\qquad C_i=\sum_{j=1}^{i}u_j,\qquad C_N=2^d.
$$

Store in row $i$ the two thresholds $C_{i-1},C_i$, each in exactly $d+1$ binary cells, and its canonical record word followed by blanks to exactly $L_{\rm rec}$ cells. Separators are fixed. A header gives the finite lengths and fixed traversal templates. It can include unary length templates for runtime loops; constructing them is charged, regardless of their inefficiency. Call the exact number of serialized table cells $T_{\rm tab}$. For example, encoding the header integers by gamma codes and adding unary templates of total length at most a fixed multiple of $N+d+L_{\rm rec}+1$ gives

$$
T_{\rm tab}\leq c_1(N+d+L_{\rm rec}+1)
 +N\bigl(2(d+1)+L_{\rm rec}+3\bigr),                     \tag{A15}
$$

for a fixed coding constant $c_1$. Header gamma-code lengths are bounded by a fixed multiple of their positive integer arguments, so they are absorbed here. This is a bound on cells over a fixed alphabet, convertible to bits by a fixed factor. $\mathsf C$'s analytic witnesses have their own, separately paid length; they are not bounded by (A15).

Use the following fixed scan program, with all Boolean operations implemented by their finite truth tables. Start with a new independent product ready output buffer, and initialize/reset its finite coin/comparison cells and that buffer, counting this work in the call. Read **exactly** $d$ fresh bits and store their $d$-bit integer $V\in\{0,\ldots,2^d-1\}$; a leading zero permits comparison to $d+1$-bit thresholds. Visit every row in order. For each threshold, scan all $d+1$ columns, from most significant to least, updating the three-valued comparison state; no scan ends early after a first differing digit. Explicitly, initialize that state to equality, keep a previous strict comparison unchanged, and at equality replace it by the comparison of the current pair of bits. This is a finite truth table, including the equal-bit case. Compute the row selection bit

$$
z_i=\mathbf1_{\{C_{i-1}\leq V<C_i\}}.                    \tag{A16}
$$

Scan all $L_{\rm rec}$ padded record cells and all corresponding output-buffer cells. At each column replace the buffer symbol by the row symbol if $z_i=1$, and otherwise preserve its old symbol. Perform the same reads, local writes and head returns on both branches. Return each scanned head along the full specified segment; then advance to the next row. Exactly one $z_i$ is one, since the nondecreasing thresholds partition $[0,2^d)$; repeated thresholds simply give an empty row. Thus the final buffer is exactly that row's canonical word with a blank tail.

After the last row erase the coin register, comparison cells, masks and any auxiliary traversal workspace; restore **every** private head and the table head to its origin and the control to its ready state. Retain the output buffer as the new record. A buffer head belongs to the interface machinery and is also returned to its fixed position. Its blank tail is a deterministic encoding convention for the same word, not a random extra record. Handoff changes access to the already written buffer at a counted completion transition; it does not copy an unbounded word. A native output channel writes/emits only one alphabet symbol per charged step. Previously released records belong to the retained process and are never revisited by this source. New blank output capacity and its initialization for the next call are counted at that next call. No old record is overwritten or substituted for a fresh draw. If a particular storage transport requires further copying of released records, those copying steps must additionally be charged; they are not an implicit free action of the source port.

Here is why this specifies ordinary finite local operations and a fixed clock. A fixed Boolean truth table on finitely many alphabet symbols can be executed by reading those symbols into finite control, writing the designated result, and making the prescribed moves. Pad its finitely many control branches with local idle operations to the largest branch length. The resulting number of local transitions is constant, independent of the symbols. Comparisons use precisely $d+1$ repetitions of such a cell update. Masks change symbols but not the traversal. All loops terminate on fixed structural separators or templates, which are immutable and independent of the random bits. Reading bits, scans, full head returns, and cleanup have fixed traversal lengths. No branch based on $V$, a selected row, or a record length changes the number of loop iterations; record rows are all padded. A reset writes/replaces a single cell and is counted just as a local write. A fixed finite control table implements this description, with constant-length expansions of its cell operations. This gives one ordinary scan program, rather than a unit-cost operation on a whole word.

### 4.2 Computing a native cap without a runtime oracle

<a id="ou-finite-actual-cap"></a>

For clarity, an extremely expensive but effective cap computation suffices. After constructing the finite table, enumerate all $2^d$ binary words $v$ of length $d$. Interpret the fixed scan program's local transition table on each word, providing its next bit from that word whenever requested. This is finite step-by-step simulation of an explicitly specified ordinary machine, not a host call to an exact sampler. The preceding loop argument proves termination on every word, including all reset, output-buffer writes, head returns and completion operations. For each simulation compute its complete step count $t(v)$, maximum private tape extent and output length.

The fixed traversal proof gives

$$
t(v)=t(v')\quad\hbox{for all }v,v'\in\{0,1\}^{d}.
$$

The finite simulations can also witness that equality. Define

$$
B_{\rm src}=\max_v t(v),\qquad
W_{\rm src}=\max_v\{\hbox{total private writable cells visited in that run}\}.
                                                               \tag{A17}
$$

Both are effective finite integers produced by preprocessing. The workspace bound includes every coin, decoder and traversal cell; immutable table/code and the returned output have been counted separately. We choose the direct fixed finite-control scan machine specified in Section 4.1, with the constant-length local expansions there; (A17) counts exactly its native transitions. Its finite description can be constructed by expanding each of the specified finite truth tables and padding its finitely many symbol branches, then joining the fixed scanning/return loops. Creating and loading that description are preprocessing operations. There is no uncharged interpretation of an unbounded instruction or whole word. No exact sampler, analytic search, or name execution occurs inside a draw.

The source clock releases no partial word or timing-dependent flag. The buffer is private to the call interface while it is being written; at the completion boundary it becomes the retained output. Thus every actual branch releases the complete word at the same native time $B_{\rm src}$, and the record and constant completion time are the whole observable source output. This standard completed-output convention is part of the declared interface; public observation of intermediate tape cells is a different instrument. The comparator uses the same boundary and a constant clock register $|B_{\rm src}\rangle\langle B_{\rm src}|$. The ideal countable-output channel is a mathematical source operation at that boundary. This assigns no bounded-time ordinary implementation to its infinite-support law: [C, §6]'s impossibility of such an exact native cap remains in force. In particular, we are not comparing the actual clock to the variable native runtime transcript of [C]'s exact sampler. The fixed schedule here covers the admitted accessible native elapsed time; physical wall clocks or other side channels require their own matching certificate.

The actual integer $V$ is uniform and independent of the retained input by the fresh-bit premise. Precisely $C_i-C_{i-1}=u_i$ of its $2^d$ values satisfy (A16). Therefore the output law is (A11). The table can contain zero-weight rows, and the program still executes its full finite schedule. No stochastic termination or favorable branch is used in (A17).

### 4.3 Entire preprocessing and reuse

<a id="ou-finite-actual-setup"></a>

Preprocessing is a single ordinary deterministic computation on the finite input descriptions. It loads those descriptions, executes the positive-width and analytic normalization searches from [C], executes all stages up to (A8), carries out (A9)–(A11), computes all required canonical records and their witnesses, constructs the immutable table, and performs the finite native simulations (A17). It serializes the setup object and draw program/configuration, copies/loads their immutable storage, outputs the retained fixed certificate once, initializes the ready work configuration, and resets its remaining writable setup workspace. Each operation is ordinary local digit arithmetic, simulation, copying, output, or reset; all executions of a subroutine and all failed search candidates are included. Initializing a large blank work region or constructing a unary template is actual work, not a free allocation. A finite program text can specify the fixed algorithms, but none of its executed data construction is free.

Every search and subroutine used here is total on the promised domain. Finite branch enumeration terminates because the draw program was proved total on every one of its finitely many words. Compiling/copying the fixed local description and finite table, computing maxima, constructing the cap certificate, printing a finite object and resetting a finite visited region all terminate. There is no circular cap definition: the draw program depends on $N,d$, the threshold table and records, not on a proposed bound for its own runtime. Its finite runs determine (A17); later serializing that bound costs setup steps, not additional uncounted draw steps. The setup certificate can contain their finite traces, with their creation/storage/copy cost included.

Define $P_{\rm pre}$ to be the **entire actual number of native local transitions of this deterministic preprocessing**, through its final cleanup and handoff. This definition counts rather than ignores bound construction and output: it is the runtime of the whole constructor, not the sum of its analytically interesting subroutines. It is finite for each promised input. It is an effective integer-valued runtime function on that promise domain: interpreting the constructor transition by transition until completion and counting gives its value. No value is needed in advance to run it. The statement does not presume a decision that an arbitrary input program is total or a computable deadline valid for all finite programs. If a runtime tally or execution trace is actually produced, its production belongs to the constructor, hence to this definition of $P_{\rm pre}$. It is unnecessary to print a self-referential claim that a tally already includes its own final printing; (A5) uses the full external mathematical native count, including those final operations.

Let $W_{\rm pre}$ be the peak number of writable cells visited by that whole terminating constructor and $C_{\rm fix}$ the total serialized immutable program/table/certificate/input size retained after setup. Both are finite; the complete finite execution determines them effectively, just as for the runtime. Any finite branch-simulation traces retained in $\mathsf C$ count in $C_{\rm fix}$. The peak setup storage is bounded by its actual visited-cell count together with its produced output, rather than by a spurious compact-record bound on analytic witnesses. No uniform small growth rate for any of these quantities is asserted.

For $K$ calls, execute preprocessing once and invoke the ready scan program $K$ times, each with fresh conditional bits and a new output register. Each invocation includes its own initialization, bits, digit comparisons, table traversal, output writes, completion and reset. Thus the sum of executed source steps is (A5), with equality if every branch uses exactly the fixed schedule and all $K$ calls are made. Retaining the source outputs costs at most $K L_{\rm rec}$ word cells, plus the fixed encoding convention; $K$ output-register descriptors or framing, if used, add their finite local representation and are included in the corresponding output/cap definition. Source storage during this execution is bounded by

$$
C_{\rm fix}+W_{\rm src}+K(L_{\rm rec}+c_2)
$$

for a fixed per-record framing convention $c_2$; include $W_{\rm pre}$ when bounding the whole setup/execution peak. A separate adaptive controller's transcript and non-source memories are not replaced by this source storage estimate. Copying one occurrence across a batch or using it for many phase copies does not incur another occurrence execution. If the source is never needed, setup may be omitted; if it is nevertheless performed, its $P_{\rm pre}$ and fixed storage remain chargeable, including at $K=0$.

This construction is deliberately indifferent to efficiency. Substituting even a very slow but total name program, including [C]'s exceptional computable width, still gives finite preprocessing and finite actual draw bounds. Totality supplies termination of each finite request and of the overall searches; it does not supply a practical deadline, a speedup, or finite expected runtime for an exact original-law draw.

## 5. The full source instrument and its norm certificate

<a id="ou-finite-actual-instrument"></a>

### 5.1 Domain, independence, and the actual instrument

<a id="ou-finite-actual-domain"></a>

Let $\mathcal H_D$ be the Hilbert space of **all** other retained input systems and let $\mathcal H_Z$ be any spectator Hilbert space. Classical registers are represented by their specified orthogonal bases; a countable classical alphabet uses $\ell^2$ of that alphabet. Quantum correlations within $DZ$, including correlations between history, reference, apparatus, random-source memory and spectators, are unrestricted. Inputs are trace-class operators on these Hilbert spaces. The proof below also works for nonseparable Hilbert spaces: a trace-class operator has at most countably many nonzero singular values and is supported between separable subspaces, so no uncountable summation is required. No dimension bound on the spectator will be used.

For each $o$, write $a_o=(o,\mathsf R_m(o))$ for the declared released outcome; the combined encoding has the same meaning. Let $\mathcal A=\{a_o:o\in\mathcal O\}$. This is countable, and its elements are distinct because they include the exact label. The source private ready configuration is a single classical basis state $|s_0\rangle$, with $\eta_S=|s_0\rangle\langle s_0|$. The fixed program, table and certificate are read-only throughout calls. Their one retained copy is part of the unchanged setup/retained systems; a call neither creates nor appends another certificate. It can be represented by a fixed basis factor $|\mathsf C\rangle$ within those systems. Any accessible completion clock has the same fixed value in both instruments, as in Section 4.2. These constants carry no branch information and do not alter the norm calculation below.

The invocation assumption is exactly (A4). Equivalently, at a reached classical history $h$, the entire retained conditional quantum state is some arbitrary $\sigma_{DZ,h}$, the private source is in the independent ready state, the new output buffer is independently product ready, and every new bit preparation is product and fair conditional on that entire state and the previously requested bits. A pre-supplied fresh $d$-bit word has the equivalent product density

$$
2^{-d}\sum_{v\in\{0,1\}^d}|v\rangle\langle v|
$$

independent of the retained state. This word is not a retained reusable generator. Fresh-bit preparation is a stipulated channel, with no hidden generator state feeding later invocations. Any physical device or reused pseudorandom state proposed in its place must meet a separate joint certificate including that state. The new output buffer is also a fixed product input resource: the effective channel formulas below have already substituted its $\eta_F$ input. They make no native execution assertion for an arbitrary correlated buffer input. The buffer initialization work in Section 4 is still counted.

Each finite classical update of the source is a legitimate completely positive map on its register, acting identically on $DZ$. A deterministic classical function $f$ has, for example, the trace-preserving quantum extension with Kraus operators $|f(x)\rangle\langle x|$, indexed by the classical input basis. Its lost input information is in the discarded environment of that extension. Reset of a single cell $E$ has Kraus operators $|0\rangle\langle x|$ and obeys, on every joint input,

$$
(\operatorname{id}_A\otimes\mathcal R_0)(\omega_{AE})
=\operatorname{Tr}_E(\omega_{AE})\otimes|0\rangle\langle0|_E.       \tag{A18}
$$

To check this, expand $\omega_{AE}=\sum_{x,y}\omega_{xy}\otimes|x\rangle\langle y|$. Reset kills the $x\ne y$ terms and sends each diagonal matrix unit to $|0\rangle\langle0|$; summing the remaining coefficients gives the partial trace. This is valid with arbitrary $A$, not just an uncorrelated cell. The same argument applies repeatedly to all finite private cells and finite classical control registers.

All environments traced in these mathematical channels are declared unavailable to every future operation, controller, spectator access and fresh-bit preparation. If any such environment can return or influence future coins, it belongs in the retained domain and this discard construction is inapplicable without a further return certificate. Equation (A18) resets the selected subsystem; it does not return a different correlated bath. The cost of executing the admitted reset primitives was included in Sections 4 and 6. This is a channel/reset model, not a reversible closed-apparatus or free-bath assertion.

On a bit word $v$, the local program returns $a_{o_{i(v)}}$ and restores every private cell, head and control state to the same $s_0$. It neither reads nor acts on $DZ$. Since exactly $2^dq_i$ words select row $i$, after substituting the fresh-bit and buffer resources, the actual insertion/return instrument on an arbitrary retained input $X$ is

$$
(\widehat{\mathcal G}\circ\mathcal I_{\eta_S})(X)
=\sum_{o}q_o\,|a_o\rangle\langle a_o|\otimes X\otimes\eta_S,
\qquad \mathcal I_{\eta_S}(X)=X\otimes\eta_S.                \tag{A19}
$$

This formula includes a general spectator by replacing $X$ with an operator on $DZ$. It holds first on states by independence and the finite classical branch calculation, then on arbitrary trace-class inputs by linearity. One can define the actual channel on all finite private input states by its explicit entry replacements and subsequent local operations; in particular, the extension

$$
\widehat{\mathcal G}(Y_{DS})
=\sum_oq_o |a_o\rangle\langle a_o|\otimes
       \operatorname{Tr}_S(Y_{DS})\otimes\eta_S              \qquad\text{(A20)}
$$

is CPTP. Only its inserted ready-state restriction is used for the native execution and the consumer comparison. It resets the declared finite private register, not any other retained memory. The interface apparatus and initial head positions in the native machine start in the stated ready configuration; the comparison does not promise a native recovery protocol for an unmodeled machine configuration.

Each retained output record is excluded from the private reset. Source return in (A19) is joint independence from that record and the entire retained input, not merely the equality of a source marginal. After arbitrary subsequent operations on retained systems, leaving the read-only data and ready source untouched, the ready state stays product. At the next invocation new bits are conditionally fresh and a new output buffer is independently product ready, by the same admitted resources. Induction therefore gives the invocation invariant for every finite sequence, including adaptive use of all previous records. Its conditional output kernel is $q_o$ at every reached history with this invariant. At positive-probability discrete histories this follows by ordinary conditioning; in the almost-everywhere kernel formulation it holds on a common full-measure set for all countably many labels. A null-history version can be specified by the same source channel, without asserting an empirical fact on an unreached apparatus history.

### 5.2 The ideal channel and the countable-output argument

<a id="ou-finite-actual-norm"></a>

Define the full original-law ideal instrument by

$$
\mathcal G_p(X)=\sum_{o\in\mathcal O}
       p_b(o)|a_o\rangle\langle a_o|\otimes X.              \tag{A21}
$$

It produces the original occurrence and its deterministic canonical record, and has no other source record. It is the proper normalized probability-preparation channel for that original law. Its ideal definition neither truncates [C]'s exact sampler nor assumes a finite mean or deterministic native implementation. Applying $\mathcal I_{\eta_S}$ to its output gives the same returned source factor as in (A19).

We prove all convergence and norm facts needed for (A21) explicitly. Let $X$ be any trace-class operator on the full retained/spectator space $\mathcal H_D\otimes\mathcal H_Z$. For each $o$, define an isometry

$$
J_o x=|a_o\rangle\otimes x\otimes|s_0\rangle.
$$

The ranges of different $J_o$ are orthogonal. For an isometry $J$, $JXJ^*$ has the same nonzero singular values as $X$: its squared modulus is $JX^*XJ^*$ on the range of $J$, zero on the orthogonal complement, whose positive square root is $J|X|J^*$. Hence

$$
\|JXJ^*\|_1=\|X\|_1.                                    \tag{A22}
$$

For a finite set $F$ and scalar coefficients $c_o$, the operator
$Y_F=\sum_{o\in F}c_oJ_oXJ_o^*$ is a direct sum on these orthogonal ranges. Squaring its modulus gives the direct sum of $|c_o|^2X^*X$; taking the positive square root gives the direct sum of $|c_o||X|$. Additivity of trace on a finite orthogonal direct sum therefore gives

$$
\|Y_F\|_1=\sum_{o\in F}|c_o|\,\|X\|_1.                  \tag{A23}
$$

If $\sum_o|c_o|<\infty$, finite partial sums are Cauchy in trace norm, since the norm of a difference is the corresponding finite tail in (A23). The trace-class space is complete, so they have a trace-norm limit $Y$, independent of the exhaustion. Moreover $|\|Y_F\|_1-\|Y\|_1|\leq\|Y_F-Y\|_1$, and passage to the limit in (A23) gives

$$
\left\|\sum_o c_oJ_oXJ_o^*\right\|_1
=\left(\sum_o|c_o|\right)\|X\|_1.                        \tag{A24}
$$

This limit can also be constructed without presuming trace-class completeness: write a singular-value expansion $X=\sum_js_j|u_j\rangle\langle v_j|$, where the two families are orthonormal, $s_j>0$, and $\sum_js_j=\|X\|_1$. The double rank-one series

$$
Y=\sum_{o,j}c_os_j|J_ou_j\rangle\langle J_ov_j|
$$

is absolutely convergent in operator norm because the sum of its term norms is
$(\sum_o|c_o|)(\sum_js_j)<\infty$. The input vectors $J_ov_j$ and output vectors $J_ou_j$ are each orthonormal across the pair $(o,j)$. Direct multiplication therefore makes $Y^*Y$ diagonal with eigenvalues $|c_o|^2s_j^2$ on those input vectors and zero on their orthogonal complement. Its positive square root has eigenvalues $|c_o|s_j$, so its trace is the finite nonnegative double sum $\sum_{o,j}|c_o|s_j$. This proves that $Y$ is trace class and gives (A24); restricting to any omitted set of indices gives the same formula for its tail, proving trace-norm convergence and order independence. A finite-rank or zero $X$ is included by the finite or empty expansion.

This is the required block/tensor statement for an arbitrary, possibly nonpositive, trace-class $X$. In particular the singular values of $(\sum_oc_o|a_o\rangle\langle a_o|)\otimes X$ are $|c_o|s_j(X)$, with their summation justified above. The returned ready factor is rank one with trace one. The single fixed setup certificate is passed unchanged as part of the retained input, not appended per call. If one explicitly includes an accessible constant clock reading, tensoring both outputs with $|B_{\rm src}\rangle\langle B_{\rm src}|$ is another isometry of precisely the form (A22), so the norm remains the same. This is the already counted fixed completion schedule, not an extra branch record or repeated setup output. A mixed additional memory state is part of $X$, so no restriction on such a memory is hidden in the pure ready/clock factors. The argument works directly at every ancillary dimension and with infinite-dimensional trace-class spectators; it is not an appeal to finite-dimensional reference stabilization followed by an unchecked limit.

For $c_o=p_b(o)$, the coefficients are nonnegative and sum to one. Equation (A24) proves absolute trace-norm convergence and boundedness of (A21), and that its output has trace $\operatorname{Tr}X$. At every amplification, a positive input gives positive blocks and positive trace-norm partial sums; their limit is positive because the positive cone is closed in trace norm. Thus (A21) is completely positive and trace preserving on the declared trace-class domain. Its individual outcome map is completely positive and trace nonincreasing; their countable sum is the channel just established. These facts also hold for (A19), which has finite support. They establish genuine CPTP instruments with countable ideal outcomes, not just scalar probability vectors.

Subtract the two inserted channels. For every ancillary spectator and arbitrary trace-class $X$, (A24), now with $c_o=q_o-p_b(o)$, yields

$$
\left\|\bigl[(\widehat{\mathcal G}\mathcal I_{\eta_S}
       -\mathcal I_{\eta_S}\mathcal G_p)\otimes\operatorname{id}_Z\bigr]\,(X)\right\|_1
=\left(\sum_o|q_o-p_b(o)|\right)\|X\|_1.                 \tag{A25}
$$

The coefficient series is absolutely summable, bounded by two. Define the completely bounded trace norm here by the supremum of this trace-norm ratio over unit trace-class inputs and ancillary Hilbert spaces. On finite-dimensional domains this is the ordinary diamond norm: [W, Definition 3.43 and Theorem 3.46] establish the equivalent reference-stabilized definition. Equation (A25) itself proves the upper bound for **every** allowed spectator, including countably infinite classical history and arbitrary quantum memory. Taking any trace-one positive input gives the matching lower bound. Therefore

$$
\frac12\left\|\widehat{\mathcal G}\mathcal I_{\eta_S}
       -\mathcal I_{\eta_S}\mathcal G_p\right\|_\diamond
=\frac12\sum_o|q_o-p_b(o)|
=\operatorname{TV}(q,p_b)\leq e_{\rm src}<\varepsilon.      \tag{A26}
$$

The equality is an instrument result on the full stated domain. It relies on the matching record map, identical returned state, identity action on all other systems, complete initial independence and legal discard semantics. A source that released additional branch flags, retained correlated workspace, reused one previously drawn occurrence, or interacted with a returning bath would not have (A19), and (A12) alone would not certify it.

## 6. What finite native execution proves about actual charges

<a id="ou-finite-actual-charges"></a>

Native step, bit, table, workspace and output counts are distinct from real apparatus charges. To obtain a finite *actual* source-charge statement, assign every actually executed source action to an account exactly once. Such actions include the ordinary width-name computation, analytic certification, failed search candidates, table and cap construction, finite simulations, certificate storage/output, input/table loading, coin acquisition/preparation, runtime digit operations, all output/completion actions and workspace replacement. Reuse avoids repeated execution of a table computation; it does not make the one executed construction free.

A sufficient upper-cost premise is (A6). Another sufficient formulation gives a finite upper charge $\kappa_{\rm pre}$ for each preprocessing native transition, a finite $\kappa_{\rm run}$ for every actual runtime transition uniformly over all allowed retained histories and bit branches, and a finite setup/storage/reuse charge $C_0$ covering every separately charged action that is not already paid by those transitions. For a vector of accounts, impose these upper bounds on each claimed component or on their nonnegative sum. Output, reset and random-bit primitives must be among the covered actions, and any per-cell storage maintenance over the chosen finite experiment must also be covered if it is claimed. Since the fully executed counts are (A5), summing the supplied upper charges proves (A6) and

$$
\mathbb E C^{\rm act}_{\rm src}
\leq C_0+\kappa_{\rm pre}P_{\rm pre}
       +\kappa_{\rm run}K B_{\rm src}<\infty.               \tag{A27}
$$

One may instead supply action-dependent finite upper charges and sum them over this finite execution/branch tree; a uniform finite upper bound across the admitted actual histories, or an integrable actual-history bound, is still needed for an expected-charge assertion over varying histories. Pointwise finiteness of a history-dependent charge does not by itself give finite expectation. None of these real upper-charge premises follows from ordinary computability.

The negative result in [C, §7.2] uses an inequality of the opposite purpose,

$$
T_M\leq\beta+\alpha(C_{\rm sample}+C_{\rm occ}+C_{\rm init}),
\quad \alpha>0,
$$

to infer infinite charged expectation from infinite exact-sampler mean time at its constructed width. Even a finite upper bound on $T_M$ in that inequality would give no upper bound on the charges. It cannot prove (A27). Here the finite source conclusion follows from actual **upper** charges for the changed finite operation. It has no implication for the original exact sampler's mean at that width.

If the source's local mathematical actions are the actions paid by $C_{\rm sample}$ and $C_{\rm occ}$, the above conclusion covers precisely those paid source actions, plus separately executed initialization. It does not supply the producer's $C_{\rm select}$, apparatus $C_{\rm cal}$, reference acquisition/maintenance/return $C_{\rm reference}$, or any additional analytic/physical record certificate demanded by a different interface. Fair preparation and replacement were assumed mathematical operations; their physical realization and upper real charges are additional premises. There is consequently no unconditional five-charge apparatus-cost conclusion or physical speed comparison.

For future actual-cost calculations in the changed process, [C, (34)–(36)] must be evaluated with the **actual** law and actual histories. For example, if the separate exact nominal $J$ lottery is fresh conditional on the full reached history and occurrence randomness, let $w_j$ be its unchanged weights and let $c_a(h,o,j)$ be the actual conditional expected nonnegative charge. Then the source invocation invariant and conditional Tonelli give

$$
\mathbb E_{P_{\rm act}}\sum_{a=1}^{K} C_a
=\sum_{a=1}^{K}\int\sum_{o,j}q_o w_j c_a(h,o,j)
                 \,d(P_{\rm act})_{H_{a-1}}(h),            \tag{A28}
$$

with one-time costs added where incurred. This identity permits infinite values and is not an upper bound by itself. Zero-weight terms are defined to contribute zero without conditioning by division on a null event. If that actual $J$ contract is absent, its actual joint kernel replaces $q_ow_j$. An original-law ideal integral cannot be used for this actual cost. A small global TV error cannot transfer an unbounded cost without an additional boundedness or integrability argument.

## 7. Application of the existing finite-horizon Li transfer

<a id="ou-finite-actual-li"></a>

### 7.1 The fixed comparator and the remaining premises

<a id="ou-finite-actual-comparator"></a>

Fix the consumer parameters $n\geq1,b>0,t\geq2$, the same $A=A_b$, and a deterministic finite batch count $K\geq1$. Put, exactly as in [L, (2), (6), (8)],

$$
\delta=b^2-1/4,\quad a_0=n+2\delta,\quad
a_j=2(n-j)\ (1\leq j<n),\quad a_n=-2\delta,\quad
I_n=\{j\in\{1,\ldots,n\}:a_j\ne0\},
$$

and, for $I_n\ne\varnothing$, fix the original nominal table $0<v_j\leq1$ and define

$$
\begin{aligned}
S_n&=\sum_{I_n}|a_j|,\qquad
T_v=\sum_{I_n}|a_j|/v_j,\qquad w_j=|a_j|/(v_jT_v),\\
g=g_t&=\begin{cases}
\frac14\sqrt{1-2^{1-t}},&t\text{ odd},\\
\frac18(1+\sqrt{1-2^{2-t}}),&t\text{ even},
\end{cases}\qquad 0<g<1/4,\\
c&=ga_0/(2A),\qquad R=T_v/(4A),\\
X_k&=c+\frac{T_v\operatorname{sgn}(a_{J_k})}{2A}(U_k-1/2),\qquad
\widehat\lambda_K=\frac1{gK}\sum_{k=1}^K X_k.             \tag{A29}
\end{aligned}
$$

Here $U_k$ is the original postguess correctness bit and $\lambda_n=\sum_o(1-\cos(n\theta_o))$, with $\theta_o=2\arctan(1/(2\gamma_o))$ and $C_j(o)=\cos(j\theta_o)$, is the original real signed-occurrence Li target. These are definitions of the unchanged consumer, not new estimators or unknown answers used as input. In particular $X_k\in\{c-R,c+R\}$ on every scored run.

Specify a comparator process $Q$ with the original conditional occurrence law $p_b$, the same canonical source record $\mathsf R_m$, and the supplied nominal $J$ lottery. It uses the chosen fixed horizon and a specified policy $\Pi$, defined on every permitted control history. Choose and state whether its **complete batches** are iid or whether it instead satisfies [L]'s adaptive conditional calibration budget. It includes every preparation, setting/attenuation coin, within-batch common rotor, equal-prior route, fixed detector and fair tie, true route, postguess $U,J$, score and retained control/readout/production record. Intrinsic phase/readout approximation in this comparator belongs in its [L, (9)] calibration/bias budget. If the consumer needs phase tolerance $\delta_\phi$, choose $m$ with $2^{-m}\leq\delta_\phi/128$; (A13) supplies the required mathematical height accuracy. For an arbitrary previously fixed $m$, the source theorem still holds, while that particular consumer use needs its own adequate precision premise.

Explicitly, the adaptive calibration referred to here is [L]'s original one **for $Q$**: at almost every reached prebatch history $h$, its conditional joint draw is $p_ow_j$, and the actual correctness within that specified comparator has
$q^Q_{k,j}(o,h)=\Pr_Q(U_k=1\mid h,o,j)$,
$y^Q_{k,j}=(q^Q_{k,j}-1/2)/(gv_j)$, with predictable certified
$|y^Q_{k,j}-C_j(o)|\leq e^Q_{k,j}(o,h)$. Its bias budget is exactly

$$
\mathfrak b_k(h)=\frac1{2A}\sum_{I_n}|a_j|\sum_op_o e^Q_{k,j}(o,h),
$$

and [L, (10)] gives
$|\mathbb E_Q[X_k\mid h]/g-\lambda_n|\leq\mathfrak b_k(h)$.
The conditional guarantees are at positive-probability discrete histories and almost everywhere for the chosen conditional kernels; null histories have only the usual version convention. The iid alternative retains the separately proved unconditional bias and iid complete-batch premises of [L, (20)], without requiring deterministic predictable drift. No part of this paragraph asserts these original-law hypotheses for the changed actual source.

Let $P_{\rm act}$ use the same $\Pi$ on its **own** actual history, and use the finite source of this theorem at the designated occurrence calls. For applying [L, (22)–(24)], the additional hypotheses are as follows.

* The entire chosen abstract process has a deterministic finite slot cap $L_{\rm proc}$. Slots are defined at every permitted history, with bounded words padded as required. An occurrence source is one whole-instrument slot with the interface proved above. Its actual expansion is $B_{\rm src}$ native steps, paid separately. The slot cap for the remaining operations is a supplied contract, not a consequence of the source theorem.
* All extra reused memory $R_{\rm mem}$, including every reference, generator state and bath that can feed back, is included in the [L] insertion $\mathcal I_\eta$; systems deliberately retained by the comparator and all relevant spectators are explicit ideal input/output systems. For the source-ready component, $\eta=\eta_S\otimes\eta_{\rm other}$ has the product factor required by (A4). The actual private source factor starts **exactly** in the independent ready configuration in (A4), each new output buffer is independently product ready, and every non-source actual or ideal operation leaves that private factor and the immutable source data untouched. The remaining actual input may have arbitrary correlations and is constrained by the usual full initial distance $e_0$ to $\mathcal I_\eta(\sigma_0^Q)$. Take this initialization point after the common deterministic setup; equivalently, include that identical setup channel before it, with zero comparison error and its full executed cost charged. Initial closeness by itself is not substituted for exact source initialization. This ownership condition and the proved exact source return preserve the actual invocation invariant and native cap even after imperfect non-source uses of other memory. Fresh mathematical coins in source invocations have the stipulated independent preparation semantics on this complete domain. No excluded environment can feed back.
* At every non-source slot $a$ and ideal-reached history $h$, the actual and ideal CPTP maps satisfy exactly [L, (22)] with a declared error $e_a^{\rm other}(h)$. The maps are defined at every permitted history and include the full retained records and all memory action. The history-dependent errors have the finite summed expectations used below, or a deterministic uniform summed upper bound. An exact operation is assigned zero error only with a full joint equality on this domain. Correct classical marginals, or a producer certificate alone, cannot replace these hypotheses for $J$, readout, rotors/routes/ties, scoring or reference action.
* The actual scorer uses the same nominal coefficients and active support, binary correctness records and score function on every run, as required in [L]. All runs and all of the original experiment's records are retained. Any implementation deviating from the specified instrument must include that deviation in a full slot certificate. No failure filtering or conditioning on successful source or producer events is allowed.

These are the existing process premises with the occurrence-source slot now instantiated. The source operation acts identically on $\eta_{\rm other}$ and all other retained systems, so (A26) applies even when those systems have arbitrary correlations with ideal inputs or spectators. It gives the required insertion/return error on the full free retained domain. It does not assert that actual extra memory remains product after imperfect non-source slots; [L]'s hybrid argument does not require that assertion.

### 7.2 Error aggregation on exactly this process

<a id="ou-finite-actual-error-budget"></a>

Let $\mathcal S$ be the set of designated source slots. If every one is used, set its error to $e_{\rm src}$. If a history-dependent policy skips an occurrence, use an identity source slot on that history and error zero there; write $\chi_a(h)\in\{0,1\}$ for the request indicator. A fixed deterministic upper bound $K_{\rm src}$ on the number of actual or ideal requests is enough for the uniform bound; in the ordinary nonconstant $K$-batch consumer there is one request per batch and $K_{\rm src}=K$.

For (22), the source error is the bound on the **whole** instrument from (A26), with all fixed data and the constant clock factor included. The changed occurrence kernel contributes to the actual-to-$Q$ insertion/return budget, not to $Q$'s calibration $e_{k,j}$, attenuation error $\nu_j$, or the intrinsic phase/readout bias a second time. Each occurrence is acquired once and persists through its batch; using its record in many copies or controlled calls is subsequent processing, not another source error.

Thus [L, (23)–(24)] gives

$$
\begin{aligned}
\operatorname{TV}(P_{\rm act},Q)&\leq\Delta,\\
\Delta&=\min\left(1,
 e_0+e_{\rm src}\sum_{a\in\mathcal S}\mathbb E_Q\chi_a(H_{a-1})
 +\sum_{a\notin\mathcal S}\mathbb E_Qe_a^{\rm other}(H_{a-1})\right)\\
&\leq\min\left(1,e_0+K_{\rm src}e_{\rm src}+E_{\rm other}\right)
\quad\text{if }\sum_{a\notin\mathcal S}\mathbb E_Qe_a^{\rm other}\leq E_{\rm other}.
                                                               \tag{A30}
\end{aligned}
$$

The expectations here are under the comparator, exactly as in [L]. If several source configurations are separately authorized, each would need its own preprocessing and proved bound at its invocation; no such extension is needed for the fixed $b,m,q$ theorem here. A deterministic $K_{\rm src}$ and a common $e_{\rm src}$ require no independence of the rest of the errors.

In particular, for a fixed $K_{\rm src}\geq1$ and rational desired source contribution $0<\rho<1$, choose the input $\varepsilon\leq\rho/K_{\rm src}$. The construction then gives $K_{\rm src}e_{\rm src}<\rho$ by its strict certificate. This finite choice uses no unknown target or mean. At $K_{\rm src}=0$, the source contribution is zero and no such division is used.

To make the passage to the supplied hybrid fully explicit, its induction compares the actual joint state to $\mathcal I_\eta$ of the ideal one. Applying the same actual channel to the two preceding states contracts their trace distance. For a Hermitian trace-class difference, this contraction follows by writing its positive and negative parts and using positivity and preservation of their traces; the sum of their traces bounds the norm of their images. The second comparison uses the slot's insertion/return bound on the ideal-inserted input, including its spectators. At a countable classical history, the differences are orthogonal blocks. Their norms sum: each block is bounded by $2Q(h)e_a(h)$, and $e_a\leq1$ may always be imposed for state distances, so the sum is absolutely summable. Formula (A24), or its version with different trace-class blocks proved by the same direct-sum square-root calculation, licenses the countable sum. Induction gives (23), and measurement/data processing gives (24). This is the [L] proof with a certified source slot, not a new concentration argument. It does not assume that the actual history distribution equals $Q$'s, that actual memory is freshly product after an imperfect operation, or that conditional errors are independent.

This comparison uses the same detector secrecy as the source experiment: occurrence/harmonic/preparation records and true route are retained for the controller or scorer as prescribed, but not leaked to the fixed detector. The detector guesses before the true route is compared with the guess to form $U$, and before the retained $J$ is used for scoring. Retention in the joint analysis is not a new detector input.

### 7.3 Existing bounded-loss, confidence, and risk conclusions

<a id="ou-finite-actual-risk"></a>

Keep [L, (5)] with the original law and target. It gives

$$
\left|\lambda_n-\frac{a_0}{2A}\right|\leq\frac{S_n}{2A}.
$$

Since every actual and ideal score transcript still has endpoints $c\pm R$,

$$
|\widehat\lambda_K-\lambda_n|
\leq L_{\rm loss}:=\frac Rg+\frac{S_n}{2A}.               \tag{A31}
$$

This bound holds on all retained runs, without any original-law assertion for the actual source. Applying [L, (25)–(26)] to the unchanged squared loss gives

$$
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
\leq\mathbb E_Q(\widehat\lambda_K-\lambda_n)^2
       +\Delta L_{\rm loss}^2.                            \tag{A32}
$$

More generally, every event's probability changes by at most $\Delta$, and every measurable loss in $[0,C]$ has expectation changed by at most $C\Delta$. These are precisely [L]'s bounded-loss/TV consequences; no concentration theorem is added.

If $Q$ is **adaptive**, with [L]'s actual-history calibration applied to $Q$ and a deterministic horizon budget $K^{-1}\sum_k\mathfrak b_k\leq\mathfrak b_*$, reuse (16) and (18). In particular,

$$
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
\leq\left(\mathfrak b_*+\frac{R}{g\sqrt K}\right)^2
          +\Delta L_{\rm loss}^2.                         \tag{A33}
$$

If $Q$ instead has **iid complete batches**, mean $\mu_Q=\mathbb E_QX_1$, and bias bound $|\mu_Q/g-\lambda_n|\leq\mathfrak b_0$, use [L, (20), (27)]:

$$
\begin{aligned}
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
&\leq\left(\frac{\mu_Q}{g}-\lambda_n\right)^2
    +\frac{R^2-(\mu_Q-c)^2}{g^2K}+\Delta L_{\rm loss}^2\\
&\leq\mathfrak b_0^2
    +\frac{R^2-(\mu_Q-c)^2}{g^2K}+\Delta L_{\rm loss}^2.
                                                               \tag{A34}
\end{aligned}
$$

Only the comparator needs iid complete batches for this transfer; closeness does not assert actual independence. An adaptive comparator's predictable later drift can correlate with earlier noise, so (A34) is not substituted for (A33) without the extra iid or cancellation premises of [L]. The endpoint variance equals $R^2$ exactly when the corresponding mean is $c$, as in [L, (12)]; approximation of the source imposes no new equality case.

For confidence, if $\Delta<\alpha<1$, apply the appropriate comparator bound with failure level $\alpha-\Delta$. For the adaptive deterministic budget, this gives actual failure probability at most $\alpha$ at radius

$$
\mathfrak b_*+\frac Rg
\sqrt{\frac{2\log(2/(\alpha-\Delta))}{K}}.                \tag{A35}
$$

For an iid calibrated comparator, replace $\mathfrak b_*$ by its unconditional bias bound $\mathfrak b_0$, exactly as in [L, (28)]. One can alternatively transfer any already established comparator confidence event by adding $\Delta$ to its failure probability. At $\Delta\geq\alpha$, the displayed confidence prescription is unavailable; TV and (A32) remain valid. All these bounds use the error certificate for this **same fixed horizon and policy**. Increasing $K$ also changes (A30), and no stopping-time or simultaneous-all-horizons assertion follows. If a policy-uniform result is claimed, all non-source contracts and budgets must hold for every policy in that declared class; the source bound (A26) alone is uniform in its retained input.

The actual conditional mean generally averages the source record with $q$, not with $p_b$. When the separate nominal $J$ contract is exact, it is

$$
\mathbb E_{P_{\rm act}}[X_k\mid h]
=\sum_{o,j}q_ow_j\,
       \mathbb E_{P_{\rm act}}[X_k\mid h,o,j],             \tag{A36}
$$

with the usual version convention on zero-weight events. Inserting $q$ into [L]'s original importance/Fejer identity would change that identity; we have not done so. Global (A30) also gives no uniform posterior-history guarantee: [L, (29)] retains its possible $2\Delta/P_{\rm act}(H)$ amplification on a rare conditioning event. Direct actual-history $p_b$-calibration is not a consequence of this finite approximation, even though the actual source itself has the exactly fresh conditional $q$ kernel in this model.

### 7.4 Logical and native costs, support, and boundaries

<a id="ou-finite-actual-boundaries"></a>

The source's native contribution is $P_{\rm pre}+K_{\rm src}B_{\rm src}$, with one setup and one execution per requested occurrence. This is not a native cap for exact nominal $J$, phase preparation, controlled calls, counter updates, readout output coins, calibration, reference return or the full process. Some existing exact nondyadic lotteries have no deterministic fair-bit cap. Using an abstract occurrence slot in (22) is legitimate here because (A26) supplies its complete instrument certificate; it must not be interpreted as a single unit-cost actual native primitive. Conversely, expanding the ideal original-law sampler into boundedly many native bit slots would contradict [C, §6] and is unnecessary for the channel comparison. If all remaining actual operations separately have a total deterministic cap $B_{\rm other}$ on this horizon, including their setup and records where incurred, the full actual count is at most $P_{\rm pre}+K_{\rm src}B_{\rm src}+B_{\rm other}$. Such an additional cap is not supplied here.

The pathwise logical count identities and caps of [L, (36)] still hold when the corresponding actual schedule obeys them. Here $N_j$ is its original fixed readout copy count, and $P_k(o,h)$ is the actual selected number of controlled producer calls per copy in that batch. Their expectations use the changed actual history and source law. For example, if the actual $J$ law is the separately fresh exact nominal one, the copy count is still $K\overline N$ in expectation, where $\overline N=\sum_jw_jN_j$; if the actual selection $P_k(o,h)$ is independent of $j$ as required for that factorization, the exact actual call expectation is

$$
\mathbb E_{P_{\rm act}}N_{\rm calls}
=\overline N\sum_{k=1}^{K}\mathbb E_{P_{\rm act}}
       \left[\sum_oq_oP_k(o,H_{k-1})\right].               \tag{A37}
$$

If selection depends on $j$, the inner expression is instead
$\sum_{o,j}q_ow_jN_jP_{k,j}(o,h)$, without that factorization. If only process TV is known, a common transcript function $F$ satisfying $0\leq F\leq F_{\max}<\infty$ obeys
$|\mathbb E_{P_{\rm act}}F-\mathbb E_QF|\leq F_{\max}\Delta$.
Thus the source's bounded-total transfer is available for bounded logical totals such as those with a supplied producer cap, but not automatically for unbounded physical cost. Formula (A28) remains the actual charge integral.

All nominal and boundary conventions are preserved.

* At $n=1,b=1/2$, $I_n$ is empty. The original identity gives $\lambda_1=1/(2A)$; use constant $X=g/(2A)$ and no occurrence/$J$/phase/native-guess draw for that estimator. The nonconstant $R>0$ formulas are unnecessary. The source theorem itself still holds at this width. No source setup charge is incurred if it is not executed.
* At $t=1$, $g_1=0$. Use the zero native score for the zero native target, never divide by $g_1$, and do not assert a Li estimator from that zero-gain procedure. No occurrence sampling is needed for that zero-score use.
* At $n=1,b\ne1/2$, the sole active harmonic is order one. At $b=1/2,n\geq2$, omit exactly the zero top coefficient. Active visibilities remain strictly positive; a zero nominal visibility cannot be inverted. These are mathematical case statements and retain the supplied exact nominal support/lottery interface or separately provided case information. The source construction does not decide $b=1/2$, test an arbitrary real coefficient for equality to zero, or implement that nominal $J$ oracle for free.
* $K=1$ is covered by the existing risk formulas, with no adaptive cross term. $K=0$ gives a source-resource statement if setup is chosen, but no averaging estimator or statistical claim. A skipped call uses no source error; no-draw constant/zero uses have no changed occurrence budget.
* A zero ideal conditional target does not make individual payoffs or biased actual means zero. The original signed $C_j$, detector secrecy, equal-prior route, common within-batch rotor, fair tie, postguess truth and all-run retention remain as specified. No absolute-value score, reclassification after observing a phase, or postselection is introduced.
* A phase-zero limit at infinite height is not a finite occurrence or a completion outcome. Completion uses the actual finite label $(+,1)$ with its true canonical record. All repetitions at a height remain analytic-multiplicity labels. No new zero, equality or simplicity premise is hidden in the finite table.
* The positive-radius floor and positive finite precision budgets of the existing producer/readout still have their stated scope. Radius zero, a floor tending to zero without the required uniform certificate, zero angular tolerance or zero readout tolerance do not acquire coverage from this source construction.

The old exact protocol's statement that its sampler is never truncated retains its original scope. The new operation has its own law, native realization and error budget. All infinite sums used here were either the normalized nonnegative law, the absolutely summable block series in Section 5, or the nonnegative actual-cost integrals; there is no unproved limit passing from a finite actual law to an exact original-law apparatus.

## 8. References, hypothesis matching, and written evidence

<a id="ou-finite-actual-references"></a>

**[C]** The book's [*Exact Sampling and Costs of Zero Occurrences*](appendix-c-effective-zero-occurrence-sampling.md). [Section 1, (6)–(11)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises), gives the actual completion/normalization/counting premises and distinguishes convergence from an effective zero-tail oracle. [Sections 2.1–2.4, (12)–(22)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-analytic), give total actual analytic evaluation, origin/contour nonvanishing, integer counts and ordered analytic-multiplicity enclosures. [Section 3.1, (23)–(24)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-prefixes), gives named probabilities and a terminating normalized-prefix search; its positive-width promise and charged ordinary-name specialization match our inputs. [Section 6](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records) supplies exactly the compact sign/rank/nearest-dyadic enclosure record used in (A2) and the infinite-support exact-cap obstruction. [Section 7.2, (34)–(36)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral), supplies the nonnegative actual-cost integral and the direction of the negative charging argument. [Section 7.3](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-native-time) and [Section 8](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-kernel) distinguish ordinary native time, fixed classical descriptions, conditional fresh source kernels and the separately supplied nominal lottery. We neither reprove their exact-sampling claims nor use their entropy bounds as a runtime estimate. The [fixed quantum basis topic](appendix-c-fixed-basis-zero-occurrence-sampling.md) has its own width $b_{\mathrm Q}$, model and complete proof.

**[RH]** The existing frozen result in the book's [*Riemann Zero Spectrum*, Section 3.1](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), declaration `D5/S3/Zeros/GRH.riemannHypothesis`. It supplies the critical-line location of the actual nontrivial zeta zeros. The new finite source and norm certificate remain written deductions; they do not inherit that declaration's kernel-verification status.

**[L]** The book's [*Conditional Li Scores and Reusable Memory*](appendix-g-conditional-li-history.md). [Equations (1)–(8)](appendix-g-conditional-li-history.md#conditional-li-score) give the original signed law, Fejer identity, detector and fixed nominal score; [equations (9)–(12)](appendix-g-conditional-li-history.md#conditional-li-calibration) give actual-history calibration, drift and endpoint identities. [Equations (16), (18)](appendix-g-conditional-li-history.md#conditional-li-risk) and [iid equations (20)–(21)](appendix-g-conditional-li-history.md#conditional-li-iid) distinguish general adaptive risk/confidence from iid complete-batch risk. The [complete-process paragraph and (22)–(24)](appendix-g-conditional-li-history.md#conditional-li-process) require the full retained-record/memory/spectator insertion-return certificate and finite slot cap: precisely the conditions instantiated or left as explicit premises in Section 7. The same section's (25)–(27), confidence clause (28), and conditional limitation (29) give the transfers used in (A31)–(A36). The [resource equations (36)–(38) and boundaries](appendix-g-conditional-li-history.md#conditional-li-costs) retain the logical/actual-cost distinction and nominal support/equality cases. This page supplies the occurrence slot, not the remaining apparatus certificates.

**[G]** The book's [*Finite Li Estimation and Phase Access*](appendix-g-finite-li-phase-access.md): its [fixed-radius resource account](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score), [native phase preparation obligation](appendix-g-finite-li-phase-access.md#the-native-phase-preparation-obligation), and [joint-operation/reset boundary](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-coherent-source-boundary). The passages used distinguish copy/call/counter/table/coin/reference costs, the fixed-source phase boundary, and exact nominal/zero-score boundaries. No fixed-loop or quantum-source proof not given here is used as a new premise; producer/readout hypotheses remain the [L] consumer contracts individually stated in Section 7.

**[W]** John Watrous, *The Theory of Quantum Information*, [primary Chapter 3](https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf): Corollary 3.40 and (3.241), printed p. 168 (trace-norm contraction for positive trace-preserving maps); Definition 3.43, (3.256), pp. 170–171 (completely bounded trace norm); Proposition 3.44(2), p. 171 (channel norm one); Lemma 3.45 and Theorem 3.46, pp. 172–173, especially (3.265) (spectator stabilization); and Proposition 3.48, p. 174, (3.272)–(3.275) (composition and channel-difference accumulation). Each original statement assumes complex Euclidean, hence finite-dimensional, spaces. We cite their finite-dimensional norm convention and composition interpretation. Equations (A22)–(A26) directly prove the needed infinite-dimensional/countable-output extension for the particular tensor-with-a-classical-law instruments here. The countable-history hybrid is [L]'s argument with the absolute block convergence supplied here; no broader quantum-source theorem is imported.

The new written conclusions are the finite dyadic construction and certificate, the matched full source instrument and countable block norm identity, the finite native source cap and complete source accounting, and their conditional insertion into the existing Li transfer. RH and the analytic sources retain their respective evidence status. Physical freshness/reset, actual real-charge upper bounds and the other Li apparatus certificates remain exactly the explicit premises above.

[C]: appendix-c-effective-zero-occurrence-sampling.md
[L]: appendix-g-conditional-li-history.md
[G]: appendix-g-finite-li-phase-access.md
[RH]: ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh
[W]: https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf
