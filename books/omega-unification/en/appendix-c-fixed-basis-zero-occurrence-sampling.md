# Infinite Expected Native Time for Exact Sampling with a Fixed Quantum Basis

<a id="ou-fixed-basis-main"></a>

Can a finite quantum program sample the original signed, analytic-multiplicity-sensitive Poisson law of the zeta zeros exactly in finite expected native time? Under the actual-zero and normalization dependencies of the [ordinary sampling topic][A], we construct a computable width $b_{\mathrm Q}\in[5/4,7/4]$ at which every exact sampler in the autonomous local classical-control model with gates $H,P_8,\mathrm{CNOT}$, defined below, has infinite expected native time. The assertion covers each individual program and every injective finite-word encoding it realizes. Nevertheless an almost-surely halting exact sampler exists at this width, with the inherited finite expected fair-bit and compact-record bounds. The new step is a total finite-horizon Born-mass calculation for every description, followed by an exclusion construction using its own native clock; no quantum-to-classical expected-time simulation is used.

The complete argument below is an `ARGUED` written deduction, for which authors and reviewers are responsible; the machine operations and clock are a declared `MODEL`. Classical RH is used at the scope of the existing frozen input in [A]. Sections 7–9 give the conditions for applying the result to native apparatus, joint phase sources, and actual costs.

## 1. The law, the model, and the result

<a id="ou-fixed-basis-setting"></a>

### 1.1 The analytic dependencies and the original law

<a id="ou-fixed-basis-analytic"></a>

Write $\mathbb N=\{0,1,\ldots\}$ and $\mathbb N_+=\{1,2,\ldots\}$. We use the following written results from [*Exact Sampling and Costs of Zero Occurrences*][A]. Their analytic premise is the frozen classical RH statement identified in [A, §1], together with that section's completion, theta, paired-Hadamard normalization, and multiplicity-sensitive counting identities. These premises are retained at their stated scopes.

* For the actual completion $\xi(s)=\tfrac12s(s-1)\Gamma(s/2)\pi^{-s/2}\zeta(s)$, [A, §§2.1–2.4, (7), (17)–(22)] proves total compact evaluation and a total algorithm returning rational closed enclosures of width at most $2^{-m}$ for the $k$-th positive ordinate $\gamma_k$, uniformly in $k\geq1,m\geq0$. RH guarantees that these are the actual analytic zeros, ordered with all analytic multiplicities. In particular $\gamma_1>0$, compact sets contain finitely many occurrences, and the distinct positive heights are unbounded. No simplicity, root-equality, multiplicity-decision, or arbitrary-endpoint counting oracle is assumed. The complete construction is accessible through [compact evaluation](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-evaluation), [zero identification](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-origin), [certified counts](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-counts), and [rank refinement](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks).
* The occurrence alphabet is $\mathcal O=\{-1,+1\}\times\mathbb N_+$, and $\gamma_{(\sigma,k)}=\sigma\gamma_k$. Distinct ranks are distinct occurrences even at a repeated height. For every real $b>0$, [A, §§1,3.1, (8), (11), (23), (24)] gives

  $$
  \begin{aligned}
  Z_b(0)&=\sum_{o\in\mathcal O}\frac{b}{b^2+\gamma_o^2}
       =\frac{\xi'(1/2+b)}{\xi(1/2+b)}>0,\\
  A_b&=\frac b{Z_b(0)},\qquad
  p_b(o)=\frac{A_b}{b^2+\gamma_o^2},\qquad \sum_o p_b(o)=1.
  \end{aligned}\tag{1}
  $$

  All sums include both signs and every analytic multiplicity slot. Also $\sum_o(1+\gamma_o^2)^{-1}<\infty$. Uniformly relative to a Cauchy name of a positive $b$, these results compute $A_b$, every $p_b(o)$, and a finite signed prefix of mass greater than $1-\epsilon$ for every rational $0<\epsilon<1$. A Cauchy name returns a rational $b_m$ with $|b_m-b|\leq2^{-m}$. The positive-width promise is essential to the terminating divisions in [A, §3.1]. The [probability-name and prefix proof](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-prefixes) includes these divisions and the removable central points.
* For every such named positive width, [A, §§4–6, (24), (27)–(30)] supplies an [exact fair-bit interval sampler](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-sampler). Every deterministic stage terminates, it halts almost surely, and its requested-bit count $B$ obeys

  $$
  H(p_b)\leq\mathbb E B\leq H(p_b)+7<\infty,
  \qquad H(p_b)=\sum_o p_b(o)\log_2(1/p_b(o)).
  \tag{2}
  $$

  The entropy and logarithmic moments used here are finite by the [complete moment argument](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-moments) in [A, §5]. [A, Section 6] supplies the particular canonical occurrence code and compact enclosure records recalled in Section 6 below. No expected running-time estimate accompanies these terminating deterministic stages.

These dependencies refer to the complete written actual-family construction. In particular, the effective prefix certificate comes from positivity and normalization, not an effective constant extracted from the asymptotic counting error. The separate ordinary-machine width $b_*$ of [A, §7.3] is left unchanged; this page constructs its own witness and asserts no relation between the two numbers.

### 1.2 Autonomous local classical control and quantum data

<a id="ou-fixed-basis-machine"></a>

Here is the precise model $\mathrm Q$. A description is finite binary text specifying finitely many classical states, $r\geq1$ work tapes, $u\geq1$ append-only output channels, finite nonempty alphabets for these tapes and channels, a blank work symbol, a designated label channel, and a finite transition table. Work tapes have cells indexed by $\mathbb Z$ and one head each. There is also one quantum head, at a site of $\mathbb Z$, and a three-valued classical outcome latch $\ell\in\{\bot,0,1\}$. The quantum sites have classical occupancy flags; an occupied site carries one qubit. The active sites at any finite time form a finite set. Their joint state can be coherent and entangled.

The one-qubit space is $\mathbb C^2$ with ordered basis $|0\rangle=(1,0)^{\mathsf T}$, $|1\rangle=(0,1)^{\mathsf T}$; a finite active set has the corresponding tensor-product space. Here $i^2=-1$, a star denotes conjugate transpose, and $\operatorname{Tr}$ is the finite matrix trace. The tensor-factor order is increasing site index.

Initially all work cells are blank, all classical and quantum heads are at zero, all output channels are empty, the latch is $\bot$, the classical state is the designated start state, and no quantum site is occupied. The program text and finite control are the only supplied data. In particular there is no supplied quantum state, random tape, external input, real-parameter name oracle, clock input, or runtime advice. Finite ordinary constants, finite tables, and code for a total Cauchy name may be compiled into the finite program; executing them and writing or copying their digits use the transitions below.

The tapes specify unbounded potential workspace, with finitely many active cells at every finite time. Initially only the finitely many scanned origin cells and the heads need be present. Entering a previously unused classical cell makes a fixed blank cell available as part of the charged local move; this supplies no data. Output grows only by charged single-symbol emission, and quantum space grows only by charged allocation. Thus the initial program, controller, and blank active workspace are finite resources, and there is no preallocated quantum register.

A table key consists of the current state, the latch, and the tuple of currently scanned classical work symbols. Its instruction specifies one of the following actions and a next classical state. Each executed action costs one native tick.

1. A classical local operation rewrites the scanned cell of one specified work tape and moves that head by $-1$, $0$, or $+1$. An idle control transition is also allowed. A separate classical latch-clear operation sets the latch to $\bot$. Each of these operations costs its own tick. Reading the scanned tuple and updating finite control are part of the chosen tick; the number of locally read cells is the fixed finite $r$ of the description.
2. An output operation appends one specified symbol to one specified output channel. There is no instruction to emit or copy an unbounded word.
3. A quantum-head move changes its position by $-1$, $0$, or $+1$. There is no indirect or arbitrary-distance quantum address instruction.
4. At the head site, an allocation puts a new product $|0\rangle$ at an empty site. At an occupied site, reset replaces that qubit by product $|0\rangle$, and discard removes it. Each is a separate charged action. Reset means tracing out the old factor and tensoring a fresh $|0\rangle\langle0|$ at that site; it is not conditioning on an outcome.
5. $H$ or $P_8$ acts on the occupied head site, where

   $$
   H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
   P_8=\begin{pmatrix}1&0\\0&(1+i)/\sqrt2\end{pmatrix}.
   \tag{3}
   $$

   CNOT acts on the two occupied adjacent sites at the head and immediately to its right. A finite orientation bit selects which is control: in that order its action is $|a,b\rangle\mapsto|a,a\mathbin\oplus b\rangle$, or the reversed-control version. All other tensor factors are untouched.
6. A computational-basis measurement at the occupied head site has outcomes $a=0,1$, projects with $|a\rangle\langle a|$ on that factor, and writes $a$ into the latch in the same charged measurement tick. Copying the outcome to work or output takes further charged actions. Subsequent classical control may read the latch. No instruction postselects or retries for free.
7. HALT completes the execution, charging one tick. All label and auxiliary output written before it is part of that execution. After completion outputs are frozen. A trap is an absorbing noncompletion state.

An operation with a false occupancy precondition enters the trap, spending its tick. Reading occupancy for these local precondition checks is included in that action, with no measurement of amplitudes. There is no other quantum operation or amplitude-dependent branch. Gates in (3) are unitary: $H^*H=I$, $|(1+i)/\sqrt2|=1$, and CNOT is a permutation. Thus their specified local semantics are exact. These are the matrices identified in [B, (1), (2), §2]. Approximate universality in [B, §3] is not an exact enlargement of this palette.

For complete syntactic conventions, encode a natural number $n$ by $1^n0$; encode a finite list by its length followed by its entries, and a binary word by its length followed by its bits. Indices begin at zero. In order, the description header contains the state count $S\geq1$, work-tape count $r\geq1$, output-channel count $u\geq1$, start-state index, label-channel index, the $r$ positive work-alphabet sizes, the $u$ positive output-alphabet sizes, and the number of table entries. Work symbol zero is blank. Each entry then contains a state index, a latch index, the $r$ scanned-symbol indices, an action tag, its operands, and a next-state index. Latch indices $0,1,2$ mean $\bot,0,1$, respectively. Action tags $0,\ldots,12$, in order, mean idle, work, emit, quantum-head move, allocate, reset, discard, $H$, $P_8$, CNOT, measure, HALT, latch-clear. Their operands are, respectively: none; tape/symbol/move; channel/symbol; move; none; none; none; none; none; orientation; none; none; none. Move indices $0,1,2$ mean $-1,0,+1$; CNOT orientation zero means head-site control and one means right-site control. These fixed arities, the header counts, and the entry count determine every field boundary. The next-state index is required to be valid even for HALT, where it is ignored. All actions except measurement and latch-clear retain the latch.

The description must end at the end of its last field. Nonpositive required counts, inconsistent indices, unknown tags, incomplete fields, duplicate keys, and trailing text make the whole description malformed. A missing table key enters the trap when encountered. This is a terminating interpretation of every finite binary string: it is finite decoding and finite range checking, with no semantic program-validity test. An entirely malformed description denotes a fixed binary-output machine starting in the trap. Fix increasing numeric orders for finite indices and length-then-lexicographic order for binary strings.

This domain enumerates finite tables, not the class of total computable gate-name functions. A controller that computes an address, a gate schedule, another program, or its own description must do so on its local tapes. Its simulation of any subprogram consists of these same charged transitions. A purported nonterminating routine is never invoked as a host routine by the finite-horizon analysis.

Let $T_{\mathrm Q}$ be the number of native ticks through the first HALT, and put $T_{\mathrm Q}=\infty$ on every noncompletion path, including null paths. At horizon $t$, there have been at most $t$ allocations and measurements, at most $t$ emitted symbols in total, and at most $t$ local moves of any head. Thus all finite-horizon configurations and quantum matrices have finite, effectively bounded sizes. Initialization, deterministic digit operations, addressing and moves, gates, measurements and their latch records, output, reset/discard, and halting have all been charged. This is a mathematical sequential clock.

Write $W$ for the final word on the label channel when completion occurs. For any fixed injective map $e:\mathcal O\to\Sigma^*$, where $\Sigma$ is that channel's finite alphabet, an **exact full-law sampler at $b$** completes almost surely and satisfies

$$
\Pr\{W=e(o)\}=p_b(o)\quad(o\in\mathcal O),\qquad
\Pr\{W\in e(\mathcal O)\}=1.
\tag{4}
$$

The map need not be computable for the obstruction: it is a fixed realized correspondence between occurrences and finite words. No decoder or conversion cost is silently imposed. Auxiliary records can use other channels, and all work through their completion remains in $T_{\mathrm Q}$.

On the probability-one event in (4), let $O$ be the unique occurrence with $W=e(O)$. It may be assigned any fixed occurrence on the null complement. This defines the random occurrence used in the cost statements without assuming an executable decoder.

<a id="ou-fixed-basis-result"></a>

**Main result (`ARGUED`).** With precisely the analytic dependencies of §1.1, there is a real $b_{\mathrm Q}\in[5/4,7/4]$ with the explicit total Cauchy name in §5 such that every individual description in model $\mathrm Q$, and every realized injective finite-word encoding for which it satisfies (4) at this width, obeys

$$
\mathbb E T_{\mathrm Q}=\infty.
\tag{5}
$$

For every description, valid or invalid, every finite label word, and every finite native horizon, its Born completion mass is totally computable as an exact element of $\mathbb Q(\sqrt2)$, uniformly with certified rational errors. Ordinary local fair-bit machines embed exactly with description-dependent constant native overhead. Consequently there is an autonomous exact sampler at $b_{\mathrm Q}$ satisfying (2), and with finite expected canonical occurrence-code and fixed-precision compact-enclosure length. The actual-cost implication of (5) holds under the actual domination premises of §7. A conditional continuation inherits the obstruction only under the complete legal finite-expected preparation and exact conditional-law premises of §8.

The proof first establishes finite-horizon Born masses for all descriptions, then uses two actual probabilities and a full-series modulus to exclude every program, encoding-word pair, and proposed mean bound. A computable limit retains all the closed exclusions. Section 6 establishes a sampler at this same width; Sections 7–8 connect the result to actual costs and complete conditional states.

## 2. Total Born masses in native finite time

<a id="ou-fixed-basis-born"></a>

### 2.1 Exact data and approximation

<a id="ou-fixed-basis-field"></a>

All matrices below are finite matrices with entries represented in

$$
K=\{a+b\sqrt2+i(c+d\sqrt2):a,b,c,d\in\mathbb Q\}.
\tag{6}
$$

A rational has its usual signed-integer numerator and positive-integer denominator, reduced if desired; hence (6) is finite exact data. The representation is unique: irrationality of $\sqrt2$ follows from the parity contradiction in a reduced fraction whose square is two, and real and imaginary parts then each have the unique basis $1,\sqrt2$.

For real pairs the multiplication rule is

$$
(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2.
\tag{7}
$$

Complex addition, multiplication using $i^2=-1$, and conjugation use finitely many such rational operations. These prove closure, without a general algebraic-number parser. If a field description is wanted, a nonzero real pair has inverse $(a-b\sqrt2)/(a^2-2b^2)$; its denominator is nonzero unless the pair was zero, by irrationality. For a nonzero complex element, conjugation divided by its positive real norm square and this real-pair inverse gives its inverse. The finite-horizon procedure itself uses no such division by branch masses.

The entries of $H,P_8$ are in $K$, because $1/\sqrt2=\sqrt2/2$. CNOT, the measurement projectors, and the $|0\rangle\langle0|$ matrix have entries zero or one. Tensor placement and permutations of finite tensor coordinates also have entries zero or one. These coordinate permutations are matrix bookkeeping, not additional instructions or free physical relocation of qubits. All ensuing matrix additions and products can therefore be done exactly in (6).

A real result in $K$ has the form $a+b\sqrt2$: uniqueness makes its two imaginary coefficients exactly zero. To approximate it within any positive rational error $\epsilon$, bisect the rational bracket $[1,2]$ for $\sqrt2$, deciding each midpoint comparison by its rational square. After $N$ bisections the bracket has width $2^{-N}$. Choose $N$ with $|b|2^{-N}\leq\epsilon$, and substitute the midpoint (or either endpoint). If $b=0$ the rational answer is exact. This terminates and gives a rational with error at most $\epsilon$. The same rule works coordinatewise for finitely many real answers, with a prescribed sup-norm error. In particular finite-horizon masses are not being assumed dyadic; the irrational coefficient is retained until a specified error is requested.

### 2.2 Branch matrices, including zero branches

<a id="ou-fixed-basis-branches"></a>

Order occupied sites increasingly to index their tensor factors. At a classical branch keep an unnormalized positive semidefinite matrix $R$ on those factors. At the empty initial configuration this is the scalar $1$. For each primitive the following linear updates specify the full semantics:

$$
\begin{array}{ll}
\text{gate }U:&R\longmapsto URU^*,\\
\text{outcome }a\text{ of a measurement}:&R\longmapsto E_aRE_a,\\
\text{discard at site }q:&R\longmapsto\operatorname{Tr}_qR,\\
\text{allocate at an empty site}:&R\longmapsto R\otimes|0\rangle\langle0|,\\
\text{reset at }q:&R\longmapsto(\operatorname{Tr}_qR)\otimes|0\rangle\langle0|.
\end{array}
\tag{8}
$$

Tensor insertions are reordered to the increasing-site convention. Here $E_a$ is the projector on value $a$ at the measured factor, tensored with identity on all others. Classical actions, head moves, output, and trapping do not change $R$. The partial trace is an explicit sum of two appropriate matrix entries for each entry of the smaller matrix, so it too is a finite operation in $K$.

These maps preserve positivity. For $URU^*$ and $E_aRE_a$ this follows by evaluating quadratic forms; for a partial trace its quadratic form at $v$ is $\sum_{a=0}^1(v\otimes e_a)^*R(v\otimes e_a)\geq0$; tensoring product $|0\rangle\langle0|$ preserves positivity as well. The deterministic quantum maps preserve trace, and

$$
\operatorname{Tr}(E_0RE_0)+\operatorname{Tr}(E_1RE_1)=\operatorname{Tr}R.
\tag{9}
$$

The first statements use cyclicity of finite matrix trace and the definitions of partial trace and tensor product; (9) uses $E_0+E_1=I$ and $E_a^2=E_a$. Thus the child traces at a measurement are nonnegative and sum to the parent trace. If the parent mass is $w=\operatorname{Tr}R>0$, its normalized state is $R/w$, and outcome $a$ has conditional probability $\operatorname{Tr}(E_aRE_a)/w$. If that outcome's trace is positive, its conditional state is $E_aRE_a/\operatorname{Tr}(E_aRE_a)$. There is no required conditional state on a zero-mass outcome. These are the instrument rules of [W, §2.3, (2.255)–(2.262)], with $M_a=E_a$; discarding is [W, §2.1.3, (2.30)–(2.33)].

The calculation never divides in this way. It keeps both measurement children, even if one is zero. A positive semidefinite matrix of trace zero is zero: its nonnegative diagonal entries must all vanish, and positivity of quadratic forms on every span of two basis vectors forces the off-diagonal entries to vanish. Every map in (8) sends zero to zero. A zero child may have any subsequent finite classical computation specified by the table; its matrix remains zero. Neither an impossible recorded outcome nor its subsequent nontermination creates a partial mass procedure. This use of trace as reached mass is also precisely the unnormalized convention of [S, Convention 3.3 and §3.7].

To make measurability explicit, at every time extend halted nodes by a formal absorbing node and trapped nodes by their nonhalting self-loop. Start with the half-open interval $[0,1)$. Give a deterministic child the parent's interval. At a measurement split the interval into two consecutive half-open intervals, outcome zero first, of lengths equal to the children's traces. A zero-trace child gets the empty interval. Equations (8)–(9) ensure consistency at every finite depth. Uniform Lebesgue measure on this interval therefore realizes the consistent Born path probabilities; this is a construction of the probability space, not a uniform-real instruction available to the program. Each event of a given finite classical branch is measurable with probability its trace. Events $\{T_{\mathrm Q}\leq t,W=\chi\}$ are finite unions of such intervals, and the first-completion time and eventual word events are measurable by countable unions. Null noncompletion paths retain time infinity by definition.

### 2.3 The uniform finite-horizon procedure and its correspondence

<a id="ou-fixed-basis-horizon"></a>

Given any finite description text $D$, finite word $\chi$, and $t\in\mathbb N$, parse $D$ with the total rules of §1.2. Unfold exactly $t$ native ticks, keeping the finite classical configuration, output words, occupied-site list, and matrix (6) at each node. At a measurement make both children using (8); otherwise use the single specified successor. A halted node remains formally absorbed with its original completion time; it is counted once, not once per later tick. At depth $t$ sum the traces of the absorbed nodes with word $\chi$. Denote the result by

$$
q_{D,\chi}(t)=\Pr_D\{T_{\mathrm Q}\leq t,W=\chi\}.
\tag{10}
$$

If $\chi$ is outside the channel alphabet its mass is zero. At $t=0$ no HALT tick has occurred, so its mass is zero as well.

There are at most $2^t$ nodes at any depth and at most $t$ live qubits per branch. Every matrix has finite dimension at most $2^t$. The description's finite number of work heads touches only finitely many cells in $[-t,t]$; the quantum operations access only the head site and its adjacent right site, within a finite interval. Exact rational arithmetic on each finite matrix terminates. Every table lookup is finite, and only the prescribed number of candidate transitions is interpreted. Consequently this procedure is total for **every** syntactic candidate, including a trap, a program that never halts, a program that waits on a nonterminating subroutine, and a program containing the very construction used in §5. None is executed to completion as a host subroutine.

Induction on the depth proves that each stored matrix is the unnormalized Born state of that entire classical branch: the initial scalar is correct; deterministic updates give (8); and the two measured updates have exactly the Born masses by (9). Different recorded branches are alternatives, while coherence within each quantum matrix is preserved. Their probabilities are therefore added without discarding entanglement or introducing interference between distinct classical records. Summing precisely the completed matching branches proves equality (10), not an approximation to a different instrument or time convention. Its value lies in $K\cap\mathbb R=\mathbb Q(\sqrt2)$. Section 2.1 converts it, totally and uniformly, to a rational with any requested absolute error. The evaluation may require very large classical work; its running time is never compared in expectation with the simulated $T_{\mathrm Q}$.

Suppose a candidate really has final word probability $P_\chi$, completes almost surely, and $\mathbb E T_{\mathrm Q}\leq C$ for some positive integer $C$. For $t\geq1$, event inclusion and the native Markov inequality give

$$
0\leq P_\chi-q_{D,\chi}(t)
\leq\Pr_D\{T_{\mathrm Q}>t\}
\leq\frac C t.
\tag{11}
$$

Indeed $\mathbf1_{\{T_{\mathrm Q}>t\}}\leq T_{\mathrm Q}/t$ pointwise, with extended values on noncompletion. This uses native ticks directly. The truth of the guessed bound $C$, almost-sure completion, and the final law will never be tested by the construction.

## 3. Two actual probabilities distinguish widths, with a full-series modulus

<a id="ou-fixed-basis-modulus"></a>

We instantiate the separation mechanism of [A, §7.3, (44)–(50)] on the actual law (1). Search over $k,m$ using the total rank-enclosure algorithm until rational closed enclosures certify a positive lower endpoint for $\gamma_1$ and a strict gap between its upper endpoint and the lower endpoint for $\gamma_k$. Such a finite witness exists because $\gamma_1>0$ and distinct heights are unbounded. Fix the first witness in the chosen enumeration and put

$$
\begin{aligned}
x&=\gamma_1<y=\gamma_{k_\dagger},\qquad u=x^2<v=y^2,\\
o_0&=(+,1),\qquad o_1=(+,k_\dagger),\\
\Pi(b)&=(p_b(o_0),p_b(o_1)).
\end{aligned}
\tag{12}
$$

All these heights are actual named occurrences; the search does not presume that ranks one and two differ. Both coordinates of $\Pi$ are positive and uniformly computable from a positive-width name, by §1.1.

For $0<b<c$, the common normalizer cancels in the ratios, giving

$$
\begin{aligned}
\frac{p_b(o_0)}{p_b(o_1)}&=\frac{b^2+v}{b^2+u},\\
\frac{b^2+v}{b^2+u}-\frac{c^2+v}{c^2+u}
&=\frac{(v-u)(c^2-b^2)}{(b^2+u)(c^2+u)}>0.
\end{aligned}
\tag{13}
$$

Thus distinct positive widths give distinct probability pairs. For any distinct positive rationals $r_0,r_1$, compute coordinate enclosures of $\Pi(r_0),\Pi(r_1)$ of widths at most $2^{-n}$, for $n=0,1,\ldots$. For each coordinate take the maximum of zero and the two ordered gaps between its intervals; let $g_n$ be the maximum of these two coordinate gaps. When $g_n>0$, set $d=g_n/2$ and stop. Because the vectors differ and enclosure widths tend to zero, this search terminates, and

$$
0<d<\|\Pi(r_0)-\Pi(r_1)\|_\infty.
\tag{14}
$$

The strict inequality holds even if a gap is exactly the true coordinate difference, because it was divided by two. Every comparison in this search is rational.

We also need a modulus for the entire law, rather than a finite truncation. Define

$$
f_o(b)=(b^2+\gamma_o^2)^{-1},\qquad W(b)=\sum_o f_o(b).
$$

From (1), $Z_b(0)=bW(b)$, so $A_b=1/W(b)$ and $p_b(o)=f_o(b)/W(b)$. On $[1,2]$,

$$
\begin{aligned}
0<f_o(b)&\leq(1+\gamma_o^2)^{-1},\\
|f'_o(b)|&=\frac{2b}{b^2+\gamma_o^2}f_o(b)\leq2f_o(b).
\end{aligned}
\tag{15}
$$

The first majorant is summable by §1.1, including both signs and all multiplicities; twice it majorizes the derivatives. Thus the original series and the derivative series converge uniformly. For completeness, finite partial sums obey the fundamental theorem of calculus on each subinterval of $[1,2]$. Uniform convergence of the sums gives their endpoint limits, and uniform derivative convergence permits passing the limit inside those finite-interval integrals. The derivative limit is continuous, so the limiting integral identity proves $W\in C^1$, with $W'=\sum_o f'_o$. This also proves $|W'|\leq2W$. Since $W>0$,

$$
\begin{aligned}
|p'_b(o)|&\leq\frac{|f'_o|}W+\frac{f_o|W'|}{W^2}
\leq4p_b(o)\leq4,\\
\|\Pi(b)-\Pi(c)\|_\infty&\leq4|b-c|\quad(b,c\in[1,2]).
\end{aligned}
\tag{16}
$$

The last inequality follows by integration, including the boundary points. No effective zero-tail constant is required for this explicit modulus.

## 4. A total closed exclusion with both approximation errors charged

<a id="ou-fixed-basis-exclusion"></a>

Enumerate all tuples

$$
(D,\chi_0,\chi_1,C),\qquad C\in\mathbb N_+,\quad \chi_0\ne\chi_1,
\tag{17}
$$

where $D$ is any binary description text and the words belong to its parsed label alphabet (the default binary alphabet for an entirely malformed text). A tuple code is the binary-word code of $D$, followed by two length-prefixed lists of symbol indices for $\chi_0,\chi_1$, and the unary natural-number code of $C$; no trailing text is allowed. This uses the finite codes of §1.2 even for nonbinary output alphabets and empty words. Scan finite binary strings in length-then-lexicographic order and accept these tuple codes with their decidable syntactic conditions. This is an infinite effective list, since even one trap and two fixed words give infinitely many positive bounds. Every description, two distinct actual output words, and positive integer bound occur at a finite position. No correctness, totality, output-law, or finite-mean condition filters this list.

Here is the exclusion operation. Its inputs are a nondegenerate rational closed interval $J=[a,c]\subset[1,2]$, one tuple (17), and a positive integer stage $s$. Put

$$
r_0=a+(c-a)/3,\qquad r_1=a+2(c-a)/3.
\tag{18}
$$

Compute $d>0$ by (14), and obtain rational vectors $z_0,z_1$ with

$$
\|z_i-\Pi(r_i)\|_\infty\leq d/16.
\tag{19}
$$

Midpoints of coordinate enclosures of width at most $d/8$ suffice. These calls are at positive rational widths, so all the actual-probability algorithms meet their domain promise. Choose

$$
t=\lfloor32C/d\rfloor+1,\qquad C/t<d/32.
\tag{20}
$$

By §2 compute the exact two Born masses $q_j=q_{D,\chi_j}(t)$, and then a rational vector $\widehat q$ with

$$
q=(q_0,q_1),\qquad \|\widehat q-q\|_\infty\leq d/32.
\tag{21}
$$

Equation (21) uses exactly the data representation and certified rational approximation of §2.1, not a dyadic-superoperator assumption for another basis.

At least one rational test

$$
\|z_i-\widehat q\|_\infty>d/4\qquad(i=0,1)
\tag{22}
$$

passes. Otherwise the triangle inequality would give

$$
\|\Pi(r_0)-\Pi(r_1)\|_\infty
\leq d/16+d/4+d/4+d/16=5d/8<d,
$$

contradicting (14). The shared $\widehat q$ cancels in this existence argument. Choose the first passing index, (0) before (1), and put

$$
\rho=\min\{(c-a)/12,\ d/128,\ 2^{-(s+2)}\}>0,
\qquad J'=[r_i-\rho,r_i+\rho].
\tag{23}
$$

The center is at least $(c-a)/3$ from the boundary of $J$. Hence $J'$ is a nondegenerate rational closed interval strictly inside $J$, with diameter at most $2^{-(s+1)}$. For every $b\in J'$, including its endpoints, (16), (19), (21), and (22) give

$$
\begin{aligned}
\|\Pi(b)-q\|_\infty
&\geq\|z_i-\widehat q\|_\infty
      -\|z_i-\Pi(r_i)\|_\infty\\
&\quad-\|\Pi(r_i)-\Pi(b)\|_\infty
      -\|\widehat q-q\|_\infty\\
&>d/4-d/16-4\rho-d/32\\
&\geq d/8>C/t.
\end{aligned}
\tag{24}
$$

Here $4\rho\leq d/32$. The center-probability error, Born-mass error, radius variation, and native-time tail have each been explicitly bounded. If the machine were an almost-surely completing exact sampler at such a $b$, encoding $o_j$ as $\chi_j$, with $\mathbb E T_{\mathrm Q}\leq C$, then (11) would instead imply $\|\Pi(b)-q\|_\infty\leq C/t$. Thus the entire closed interval $J'$ excludes this combination of sampler, realized word pair, and bound.

The operation is total even if every semantic guess in the tuple is false. The distinct-rational search terminates by (13)–(14); probability evaluation terminates by the inherited positive-width results; the finite-horizon tree and (21) terminate for any description; and at least one finite rational test (22) passes. Equality in a test is failure of that test, and the other still passes. Neither a true mean bound nor any candidate halting fact is needed to find $J'$. The strict inequality in (24), with a radius bound valid on the closed interval, is what will preserve the exclusion at the limit.

## 5. The new computable limit and the all-program contradiction

<a id="ou-fixed-basis-width"></a>

Write the list (17) as $(D_s,\chi_{s,0},\chi_{s,1},C_s)$, $s\geq1$, and start from

$$
J_0=[5/4,7/4]
\tag{25}
$$

At stage $s$, apply the total operation (18)–(23) to $J_{s-1}$ and the $s$-th tuple, obtaining $J_s=[a_s,c_s]$. Every stage terminates; every interval is nondegenerate and closed, lies strictly inside its predecessor, and satisfies

$$
\operatorname{diam}J_s\leq2^{-(s+1)}\quad(s\geq0).
\tag{26}
$$

At $s=0$ the diameter is exactly $1/2$. Define

$$
b_{\mathrm Q}=\sup_{s\geq0}a_s.
\tag{27}
$$

The lower endpoints are nondecreasing and bounded. For each $s$, $c_s$ bounds all $a_r$: use nesting if $r\geq s$, and $a_r\leq a_s\leq c_s$ if $r<s$. Consequently $a_s\leq b_{\mathrm Q}\leq c_s$ for every $s$. By (26) no two distinct numbers belong to all these intervals. Their intersection is therefore exactly $\{b_{\mathrm Q}\}$, and (25) gives the required width range.

Here is a total Cauchy-name program as a mathematical algorithm. On input $m\in\mathbb N$, return the midpoint of $J_0$ if $m=0$. Otherwise perform the terminating actual-height witness search (12), enumerate the first $m$ tuples (17), perform exactly the first $m$ exclusion stages, and return the rational midpoint $b_m$ of $J_m$. All analytic enclosures use the fixed total algorithms of [A, §§2–3]; select first successful finite certificates in length-then-lexicographic order, as in that source's §7.3. For requests of a rational tolerance, use the least integer dyadic precision at least as fine as the tolerance. All other rational arithmetic, coordinate maxima, midpoint choices, bisection, floors, and first passing tests have been specified above. Thus this is a finite description with fixed subroutines, not an oracle specification. Its error is explicitly

$$
|b_m-b_{\mathrm Q}|\leq\tfrac12\operatorname{diam}J_m
\leq2^{-(m+2)}\leq2^{-m}.
\tag{28}
$$

In particular the convergence rate is part of the name, and no finite-mean or efficient running-time claim for the name is made.

Suppose a particular eligible sampler $D$ at $b_{\mathrm Q}$, with a particular injective encoding $e$, had finite expected native time. Its two actual finite words $\chi_j=e(o_j)$ are distinct, even if some other occurrences have equal heights. Choose an integer $C\geq1$ with $C\geq\mathbb E T_{\mathrm Q}$. Tuple $(D,\chi_0,\chi_1,C)$ appears at some finite stage $s$. But $b_{\mathrm Q}\in J_s$, and (24) contradicts (11). This proves (5) universally over individual eligible programs and every realized injective finite-word encoding. No requirement of correctness at another width has been imposed. There is no enumeration of the infinite map $e$, and no charge for decoding it is needed.

A program containing this very name, a finite optimized alternative name, finite certificates, constants, or a cache is already among the finite texts. There is no recursive call to such a program from the constructor's total mass subroutine: §2.3 interprets only finitely many of its native transitions, even when those transitions begin to compute an exclusion stage. The constructor's unbounded searches are its own proved-terminating analytic and rational-separation searches at rational widths. Thus self-containing candidates create neither a circular termination assumption nor an omitted case. Closed exclusions, rather than exclusions at the rational centers alone, justify the final limiting contradiction.

## 6. Exact ordinary inclusion and non-vacuity at this same width

<a id="ou-fixed-basis-embedding"></a>

Consider the ordinary autonomous local fair-bit model of [A, §7.3]: finite alphabets, finitely many work tapes and outputs, initially blank work and outputs, local deterministic transitions, one fresh fair bit per request, single-symbol emissions, and charged halt. Let its completion clock be $T_M$. Its only random input is an independent fair-bit sequence.

Compile its finite control into model $\mathrm Q$, using matching classical tapes and channels. A deterministic ordinary transition touches only its description's fixed finite collection of scanned cells and bounded local moves. Save the scanned tuple in finite control, then perform its rewrites and moves in a bounded sequence of model $\mathrm Q$ local actions. The number of such actions is bounded by a constant depending on that finite ordinary description; no digit string or input-dependent word is processed in one action. A single-symbol output and halt are copied directly. Any finite constants or name code remain finite program code, with each executed digit operation charged.

Replace a fair-bit request by four ticks at quantum site zero:

$$
\operatorname{allocate}|0\rangle,\quad H,\quad
\operatorname{measure}_{\{0,1\}},\quad \operatorname{discard}.
\tag{29}
$$

The discard transition reads the latch and enters the ordinary continuation state corresponding to that bit. No quantum-head move is needed. There is no live qubit before or after the macro. Its two outcomes each have probability $1/2$, independent of the prior classical history, since its allocated qubit is product $|0\rangle$ and the macro's quantum input is fixed. Induction therefore gives the same probabilities for every finite requested-bit word as for the ordinary fair tape. It also gives the same output words and all ordinary computations conditional on those bits.

There are finite constants $k_M\geq1,d_M\geq0$ such that, under this common bit-path correspondence,

$$
T_M\leq T_{\mathrm Q}\leq k_M T_M+d_M,
\tag{30}
$$

on completion, with both times infinite on noncompletion. The lower inequality follows because each ordinary transition takes at least one tick; the upper one follows by summing the bounded macros, including any finite initial control setup. Equation (30) is a constant-overhead embedding with exact law correspondence. It asserts no reverse expected-time simulation of a general quantum program. In particular an exponential or polynomial classical evaluation cost for §2 cannot be substituted into (30).

Now substitute the total name (28) for the named width in the inherited sampler of §1.1, and inline its total actual-zero, normalization, and prefix subroutines. The resulting ordinary program has a finite description, every deterministic stage terminates, and it samples exactly $p_{b_{\mathrm Q}}$ almost surely by [A, §4]. Apply (29)–(30). This is an eligible exact quantum-model sampler at the newly constructed width, and its number $B$ of macros, equivalently its inherited fair-bit requests, satisfies (2). That entropy bound concerns this particular effective sampler's fair randomness consumption; it is not a lower bound on the number of arbitrary Born measurements in every quantum program.

For precision about the finite record claim, put $\ell(k)=1+\lfloor\log_2k\rfloor$. The inherited code is one sign bit followed by the Elias gamma code of $k$; it has length $2\ell(k)\leq2+2\log_2k$, and keeps every multiplicity rank separate. This expected length is finite by the logarithmic moments in [A, §5]. At a fixed integer $m\geq0$, the deterministic compact record of [A, §6] adds a signed rational height enclosure of width at most $2^{-m}$, using length

$$
O\bigl(m+1+\log(2+k)+\log(2+\gamma_k)\bigr).
\tag{31}
$$

To recall its exact convention, take the interval for $\gamma_k$ from [A, (22)], with nonnegative endpoints and width at most $2^{-(m+3)}$, let $c>0$ be its midpoint, set $d=2^{m+2}$, and choose the nearest integer $r\geq0$ to $dc$, taking the smaller integer at a rational tie. Then

$$
|\gamma_k-r/d|\leq2^{-(m+4)}+2^{-(m+3)}
<2^{-(m+2)}=1/d.
$$

Thus $[(r-1)/d,(r+1)/d]$ is an enclosure of width $2^{-(m+1)}\leq2^{-m}$. Reverse endpoints after multiplication by a negative sign. Self-delimiting codes for $r+1$ and, if needed, $m+1$ produce (31), since $r+1\leq2^{m+2}(\gamma_k+1)+2$. All these deterministic computations terminate, and their expected printed length is finite at fixed $m$. They can occupy an auxiliary channel while the canonical label remains the designated word.

Neither full printed contour certificates, live search workspace, nor arbitrary retained transcripts are covered by (31). Their costs have not been inferred from the compact length bound. For the compiled sampler with just the canonical label, or with this fixed-precision compact auxiliary record, let $L$ be the total number of emitted symbols and $D_{\mathrm{det}}$ the number of remaining classical deterministic ticks, including initialization and halt. Its only quantum operations are the four-tick macros, so

$$
\begin{aligned}
T_{\mathrm Q}&=D_{\mathrm{det}}+4B+L,\\
\mathbb EB&<\infty,\qquad \mathbb EL<\infty,\\
\mathbb ET_{\mathrm Q}&=\mathbb ED_{\mathrm{det}}=\infty.
\end{aligned}
\tag{32}
$$

Nonnegative additivity and (5) prove the last equality. It is the all-program exclusion, not an intentionally slowed choice of width name, that proves the infinite mean. Positive mass at every occurrence also rules out a deterministic output-length or time cap: boundedly many output symbols give finitely many words over a finite alphabet. Finite expected compact length and almost-sure completion are compatible with this fact.

## 7. The actual native-cost implication

<a id="ou-fixed-basis-costs"></a>

Let $D$ be an actual eligible realization of the full-law draw at $b_{\mathrm Q}$, started as in §1.2 and timed through complete label and required auxiliary outputs. Let $C_{\mathrm{sample}},C_{\mathrm{occ}},C_{\mathrm{init}}$ be nonnegative extended actual charges. They refer, respectively, to the actual randomness and probability/analytic computations, occurrence and requested record acquisition, and initialization not already included in the other categories. Suppose that for fixed finite $\alpha>0$ and finite $\beta\geq0$,

$$
T_{\mathrm Q}\leq\beta+\alpha(C_{\mathrm{sample}}+C_{\mathrm{occ}}+C_{\mathrm{init}})
\quad\text{almost surely},
\tag{33}
$$

then

$$
\mathbb E(C_{\mathrm{sample}}+C_{\mathrm{occ}}+C_{\mathrm{init}})=\infty.
\tag{34}
$$

Otherwise expectation in (33) would contradict (5). If initialization is already paid by the first two categories, or has finite separate expectation, then $\mathbb E(C_{\mathrm{sample}}+C_{\mathrm{occ}})=\infty$.

Actual conditional expected profiles suffice without pathwise domination. Because every $p_{b_{\mathrm Q}}(o)>0$, define $\tau(o)=\mathbb E[T_{\mathrm Q}\mid O=o]$ and $c_r(o)=\mathbb E[C_r\mid O=o]$. If

$$
\tau(o)\leq\beta+\alpha\bigl(c_{\mathrm{sample}}(o)+c_{\mathrm{occ}}(o)+c_{\mathrm{init}}(o)\bigr)
\quad(o\in\mathcal O),
\tag{35}
$$

then the same conclusion follows from

$$
\mathbb ET_{\mathrm Q}=\sum_o p_{b_{\mathrm Q}}(o)\tau(o)=\infty
\tag{36}
$$

These are identities and inequalities for nonnegative extended quantities; conditional Tonelli justifies them with no integrability presupposed. In particular $\mathbb EC=\sum_o p(o)\mathbb E[C\mid O=o]=\int_0^\infty\Pr(C>s)\,ds$, the exact cost identity of [A, §7.2, (34)]. An upper bound on a different program, an ideal kernel, or a count of logical calls is not (33) or (35).

The account must pay for this execution once. Acquiring an occurrence is not automatically charged again for each mixed copy or controlled use, and a certified reusable table or reference follows its stated reuse contract. Conversely a finite program containing an ordinary table does not make its executed copying or initialization free. Full record printing is charged when it occurs; compact expected length does not bound its analytic generation time. These conventions are exactly the acquisition/runtime categories of [A, §7.2] and the two direct consumers [F] and [L]. The theorem adds a sufficient obstruction to their actual integrability requirement when the actual native-time domination is supplied.

## 8. Legally initialized conditional continuations and actual histories

<a id="ou-fixed-basis-histories"></a>

### 8.1 The preparation condition and its consequence

<a id="ou-fixed-basis-preparation"></a>

Fix a reached finite classical history $h$ with positive probability. Condition on this history in the actual process. Its relevant retained quantum systems have a conditional density matrix $\rho_h$, possibly entangled, rather than an assignment of classical values to noncommuting observables. The following are the precise premises for applying the theorem to a continuation.

* The complete continuation state consists of a specified finite classical configuration, finite occupied quantum sites with their joint conditional state, and the required interfaces to all retained systems that can influence the draw. A fresh designated label channel is empty. The subsequent draw is a fixed finite controller with only model $\mathrm Q$ operations on this state. No external advice, phase source, unmodeled random source, or additional hidden state is supplied during it.
* There is an autonomous model $\mathrm Q$ preparation program $A_h$, starting from the blank state of §1.2, which prepares exactly this complete continuation input state and its classical configuration, including the relevant correlations. It signals readiness by an internal control state rather than global HALT, completes that preparation almost surely, and has finite expected charged preparation time. Loading the finite history or classical configuration, addressing, and any rejection trials are included. The preparation need not provide a classical description of $\rho_h$.
* Under the actual conditional input state at $h$, the continuation completes almost surely with exactly the full law $p_{b_{\mathrm Q}}$ in a realized injective finite-word encoding. Its quantum transition law and native clock are those of the model. Denote this actual continuation time by $T_h$.

Compose $A_h$ with the continuation, identifying their finite classical control and tape interfaces with finite charged setup if necessary. This is an autonomous finite-description model $\mathrm Q$ program from the blank state. Equality of the complete prepared input state gives equality of all subsequent Born branch probabilities and native-time distributions: this follows by iterating the linear maps (8) together with the same classical table. In particular its final occurrence law is exactly $p_{b_{\mathrm Q}}$. If $\mathbb E[T_h\mid h]$ were finite, its complete expected time would be the finite preparation mean plus that finite conditional continuation mean and finite handoff work. This contradicts (5). Therefore

$$
\mathbb E[T_h\mid h]=\infty.
\tag{37}
$$

This argument does not hardwire arbitrary retained quantum states as classical data. A finite classical configuration by itself is legally loadable in finite deterministic time, but the quantum preparation is an additional hypothesis. A state may fail to be exactly preparable by this gate basis, may depend on an external source, or may have been obtained by an initialization of infinite expected cost. None of those cases is licensed by this continuation argument. A hypothetical preparer's cost used in this reduction is not an extra bill for an actual execution in which that preparation was not performed.

There is a useful sufficient preparation case. Suppose the complete conditional input at $h$ is obtained by a bounded finite prefix of a model $\mathrm Q$ program from its legal blank state, conditional on a decidable finite classical event $E_h$ of positive probability $\pi_h>0$, with the classical interface fixed as required above. All relevant retained systems are included in that prefix. A bounded prefix can be unrolled into finite classical control recording its step count, head positions, and occupancy flags: all their ranges are finite at the prescribed horizon. This finite control executes the same local quantum actions and retains the same measurement outcomes. A simulated trap or early halt is recorded as such up to the prefix boundary, rather than invoking an illegal action in the replay controller. This gives the same bounded-prefix instrument.

Replay that instrument from a clean state and check $E_h$. On failure, visit the finitely many possibly used sites, discard exactly those flagged occupied, erase the bounded classical workspace by charged local operations, clear the latch with its charged classical action, and return all heads and the replay control to their initial positions. Then repeat. Prefix outputs can be stored on private work tapes during these trials; on success any required fixed prior records are copied to their interfaces with finite charged work. The draw's label channel stays empty until the continuation. The bounded horizon bounds every accessed site, work cell, temporary output length, and head displacement. The event test also has a finite table on the finite set of possible bounded-prefix histories; that table can be incorporated in the replay's finite control. Cleanup and a trial consequently have a finite deterministic tick bound $D_h$.

Each fresh trial starts with the same blank product state and finite control, so its success probability is $\pi_h$, independently of previous failures. The expected trial count is $\sum_{n\geq0}(1-\pi_h)^n=1/\pi_h$, finite, also at $\pi_h=1$ when the first trial always succeeds. The expected preparation time is at most $D_h/\pi_h$, plus finite success-interface work. The prepared success state is exactly the prefix's conditional joint state: each trial's successful branch instrument is the original prefix restricted to $E_h$, and summing the unsuccessful-trial probabilities multiplies it by $1/\pi_h$. No knowledge of the numerical value of $\pi_h$ is needed by the program. This proves legal finite-mean preparation for this case, including coherent retained data and coarse events yielding mixtures. It is charged rejection sampling, not a free postselection instruction. A zero-probability event has no such assertion.

### 8.2 Cost profiles and the full actual-history integral

<a id="ou-fixed-basis-history-integral"></a>

For any history satisfying §8.1, actual domination of $T_h$ by the charges in (33), conditionally on $h$, implies infinite conditional expected charge by (37). Here the constants may depend on that fixed history, with $0<\alpha(h)<\infty$ and $0\leq\beta(h)<\infty$. Any actual initialization charge is counted where it is incurred, and already paid initialization is not counted a second time. Actual conditional-profile domination as in (35) also suffices. No bound for a nominal implementation can replace the profile of this actual continuation.

For the direct consumer, let the deterministic batch horizon be $K\in\mathbb N_+$, let $H_{a-1}$ be the full actual prebatch classical history, and let $O_a,J_a$ be its occurrence and nominal harmonic label, the latter in the consumer's fixed finite index set. Write $\kappa_a(h,o,j)$ for their actual joint conditional kernel. The exact source contract at a qualifying history is

$$
\Pr\{O_a=o,J_a=j\mid H_{a-1}=h\}=p_{b_{\mathrm Q}}(o)w_j,
\tag{38}
$$

with the source's exact nominal weights $w_j\geq0$, $\sum_jw_j=1$. For nonnegative actual charges $C_a$, define $c_a(h,o,j)=\mathbb E[C_a\mid h,O_a=o,J_a=j]$ on positive conditional-mass events. Conditional Tonelli and the tower property give

$$
\mathbb E\sum_{a=1}^K C_a
=\sum_{a=1}^K\int\sum_{o,j}\kappa_a(h,o,j)c_a(h,o,j)\,dP_{H_{a-1}}(h).
\tag{39}
$$

At each history where (38) holds, the inner sum in (39) is exactly $\sum_{o,j}p_{b_{\mathrm Q}}(o)w_jc_a(h,o,j)$. If (38) holds almost everywhere, this is the full original-law integral in [A, (35)–(36)]. If it holds on only part of the history space, the actual $\kappa_a$ is retained elsewhere. At $w_j=0$ under (38), one may assign the corresponding conditional profile any value and interpret its weighted contribution as zero; the same convention applies to any zero actual kernel weight. No division or source-law claim at such a null event is required.

For an eligible occurrence-source continuation and its time $T_h$, one may also condition its time profile on an independently supplied $J$ and use (38): if $\tau_h(o,j)=\mathbb E[T_h\mid h,O=o,J=j]$ is dominated by the sum of the actual charge profiles with finite $\beta(h)$ and positive finite $\alpha(h)$, summing the inequality with weights $p_{b_{\mathrm Q}}(o)w_j$ proves the conditional expected charge infinite. This merely refines the expectation of the same eligible occurrence execution. It does not make an external lottery used as an unmodeled control input legal; if the continuation depends on such input, its full legal preparation and source premises must first be established.

A positive-probability discrete qualifying history already makes the corresponding batch expectation infinite. More generally a measurable set of qualifying histories of positive probability does so, since the inner nonnegative cost in (39) is infinite there; an almost-everywhere qualifying premise is a sufficient special case. It is unnecessary to have a uniform bound on the preparation means in §8.1 to prove the pointwise contradiction (37). Conversely, finite preparation means or finite upper profiles separately at every history do not by themselves bound their integrated mean. At null histories regular conditional distributions have only the usual version convention, with no apparatus conclusion. Finite classical records form a countable state space in this model; more general actual histories retain the standard almost-everywhere kernel qualification rather than a claim at every point.

For a batch conclusion the domination account is assigned to that batch's actual execution. A genuinely one-time initialization charge incurred elsewhere is added once at its own time of incurrence; if it is used in a larger domination account, that larger account, rather than the batch charge alone, receives the infinite-expectation conclusion. Certified reuse never duplicates such a charge in (39).

To see one source of (38) already supplied by [A, §8.1], use the embedded ordinary sampler of §6, separately initialized, with fresh independent fair bits conditional on the complete reached classical history and all relevant retained memory. For quantum memory this means product fresh randomness with its entire conditional quantum state. The macros (29) implement that mathematical fresh-bit source from product zero allocations. Conditional probabilities of every finite halting bit cylinder equal their ordinary fair-cylinder masses; conditional monotone convergence gives the same occurrence law $p_{b_{\mathrm Q}}$ and conditional almost-sure completion. An independent exact nominal $J$ lottery with the source's stronger conditional independence then gives (38). This verifies the mathematical occurrence part of that example. Physical freshness, apparatus reset, and joint spectator action still require their actual implementation certificates.

A saved sample does not satisfy this premise just because its unconditional distribution is correct. For example, draw $O_*\sim p_{b_{\mathrm Q}}$ once and reuse it after it has been recorded. At a reached history specifying $O_*=o$, the reused label has conditional mass one at $o$, whereas $p_{b_{\mathrm Q}}(o)<1$ because all other occurrences have positive mass. Hence its correct marginal cannot supply (38) at that history. Certified reuse of an acquired record and a fresh full-law occurrence draw have their respective actual contracts and charges.

## 9. Consumer boundaries and status

<a id="ou-fixed-basis-consumers"></a>

The theorem applies to full occurrence draws that actually satisfy its model and domination hypotheses. The acquisition/runtime consumer of [A, §7.2, (36)], [F, fixed-radius resource account], and [L, (36)–(38)] also retains $C_{\mathrm{select}},C_{\mathrm{cal}},C_{\mathrm{reference}}$, one-time costs, and certified reuse. Other nonnegative charges cannot cancel an infinite term furnished above. A finite logical producer cap, however, counts a different resource from $T_{\mathrm Q}$. Treating an entire occurrence kernel as one logical slot still needs its own full joint operation certificate; expanding the sampler to primitive ticks has no deterministic finite cap.

In particular the exact fixed-basis mass calculation supplies neither a calibrated algebraic-probability readout table nor occurrence-dependent exact phase access. For the source phase $\theta_o=2\arctan(1/(2\gamma_o))$, its native quaternion preparation or repeatable phase-source operation, shared-rotor conditional tensor copies, reset, joint reference return, and retained-memory/spectator comparison retain precisely the separate contracts identified in the passages of [F] and [L]. Scalar probabilities, including exact conditional ones, do not certify the full joint instrument or diamond-domain comparison [L, (22)]. Approximate universality of the basis cannot supply missing exact phases, arbitrary algebraic primitives, quantum advice, or a free real source.

The no-draw cases are unchanged. Write $g=g_{t_{\mathrm{probe}}}$ for the calibrated native gain of [A, §8.2], retaining $g_1=0$. At native probe parameter $t_{\mathrm{probe}}=1$, the source's zero-score estimator needs no occurrence sampling. At harmonic order $n=1,b=1/2$, the active harmonic set is empty and the constant score is $g/(2A_b)$, with no lottery or occurrence draw for that estimator. At $n=1,b\ne1/2$ only order one is active; at $b=1/2,n\geq2$ the truly zero top coefficient is omitted. These are the source's mathematical case statements, not algorithms deciding equality from an arbitrary width name or deciding the zero support of a named lottery. Our constructed width belongs to $[5/4,7/4]$, but no-draw choices still incur no sampling charge simply by invoking this theorem. A high-height phase-zero limit is not an added finite occurrence or a discarded branch of the law.

For a prescribed computable width, this construction gives no finite-expected-time classification. It gives no claim for a different clock, arbitrary exact-real operations, arbitrary algebraic gate palettes, uncharged preexisting quantum states, or physical apparatus. Its conclusion is a complete written deduction for the specified model, conditional on the precisely identified actual-family analytic dependencies. No new RH proof, kernel validation, independent review, physical instantiation, or completion of the overall unification problem is asserted here.

## References and the passages used

<a id="ou-fixed-basis-references"></a>

**[A]** The book's [*Exact Sampling and Costs of Zero Occurrences*](appendix-c-effective-zero-occurrence-sampling.md). [Sections 1–3](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises) establish the analytic input, actual-rank computation, normalization, and named probabilities; [Sections 4–6](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-sampler) establish the total-stage sampler, entropy/moments, and particular compact records; [Section 7.3](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-native-time) supplies the ordinary-machine result and the two-atom/full-series estimates instantiated here; [Section 7.2](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral) and [Section 8](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-kernel) specify actual charging and conditional source/consumer scope. The imported classical RH declaration is [D5/S3/Zeros/GRH.riemannHypothesis](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh), identified in that source's Section 1 and references. This page uses those written dependencies and does not assert a new verification of the RH formalization or its cited analytic primary results.

**[B]** P. Oscar Boykin, Tal Mor, Matthew Pulver, Vwani Roychowdhury, and Farrokh Vatan, *On Universal and Fault-Tolerant Quantum Computing*, [arXiv:quant-ph/9906054v1](https://arxiv.org/pdf/quant-ph/9906054v1), (1), (2), Section 2, and the opening of Section 3, printed pp. 2–4. These passages specify CNOT, $\sigma_z^{1/4}=\operatorname{diag}(1,e^{i\pi/4})$, and $H$, and describe density/approximation as the meaning of universality. Only the fixed matrices and this approximation qualification are used; no exact equivalence to another basis or general compilation theorem is imported.

**[S]** Peter Selinger, *Towards a Quantum Programming Language*, [author PDF](https://www.mathstat.dal.ca/~selinger/papers/qpl.pdf), Introduction, Convention 3.3, and Section 3.7, printed pp. 1–2, 10, 12–13. The passages provide the classical-control/quantum-data convention and the rule that the trace of an unnormalized branch density matrix is its total reached probability. This page defines its own finite local syntax and clock; the paper's broader language and arbitrary-unitary simplification are not adopted.

**[W]** John Watrous, *The Theory of Quantum Information*, [Chapter 2](https://cs.uwaterloo.ca/~watrous/TQI/TQI.2.pdf), Section 2.1.3, (2.30)–(2.33), printed p. 68, and Section 2.3, (2.255)–(2.262), printed pp. 111–113. The former is the partial-trace rule, and the latter gives outcome probabilities $\operatorname{Tr}\Phi_a(\rho)$, conditional states on positive-probability outcomes, and instrument composition. The allowed local maps are proved explicitly in (8)–(9); arbitrary instruments are not new machine primitives.

**[F]** The book's [*Finite Li Estimation and Phase Access*](appendix-g-finite-li-phase-access.md): its [fixed-radius resource account](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score), [native phase preparation obligation](appendix-g-finite-li-phase-access.md#the-native-phase-preparation-obligation), and [joint-operation and reset boundary](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-coherent-source-boundary). The passages used distinguish logical calls, compact versus full records, calibration and actual clocks, native occurrence-dependent phase access, and reset/joint-reference obligations.

**[L]** The book's [*Conditional Li Scores and Reusable Memory*](appendix-g-conditional-li-history.md): the [complete-process comparison (22)](appendix-g-conditional-li-history.md#conditional-li-process), [actual resource expectations (36)–(38)](appendix-g-conditional-li-history.md#conditional-li-costs), and the exact consumer contracts retained individually in [A, Section 8]. The former includes the complete retained-memory/spectator comparison; the latter retains actual-law resource expectations, initialization, and reuse. No conditional-risk or process-comparison proof is replaced here.

[A]: appendix-c-effective-zero-occurrence-sampling.md
[B]: https://arxiv.org/pdf/quant-ph/9906054v1
[S]: https://www.mathstat.dal.ca/~selinger/papers/qpl.pdf
[W]: https://cs.uwaterloo.ca/~watrous/TQI/TQI.2.pdf
[F]: appendix-g-finite-li-phase-access.md
[L]: appendix-g-conditional-li-history.md
