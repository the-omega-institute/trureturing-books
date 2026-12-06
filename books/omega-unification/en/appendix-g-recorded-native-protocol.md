# Recorded Native Protocol, Joint Error, and Resource Ledger

Starting from the MODEL premises and [finite compiler](appendix-g-recorded-native-primitives.md#recorded-native-section-1), this page specifies the complete protocol, fixed physical outputs, all records, and joint-error
proof required for (6), then derives resource and cost bounds for every branch. Its status is `ARGUED / MODEL`. Sections 5–8 continue the equation
numbering of the preceding page.

## 5. Complete protocol, fixed outputs, and normalized abort behavior

<a id="recorded-native-section-5"></a>

### 5.1 The resource budget is fixed before data is touched

<a id="recorded-native-section-5-1"></a>

For each target operation there are two occurrences of a word (21) or (23), hence at most six walks, four Hadamards within these words, and
four other Hadamards in the conjugation described below. Thus there are eight Hadamards and two direct CNOTs per target in the specified
implementation. Do not cancel these Hadamards even when neighboring powers vanish; their execution ensures the address property in §5.3. Let
$w\le6H$ be twice the total number of nonzero entries among the three exponents for each of the $H$ table occurrences. Zero powers have no walk.
Define the integer budgets

$$
 A=wT,\qquad Y_0=24H,\qquad G_0=26H+A,\qquad D_0=G_0+A,
$$

<a id="recorded-native-equation-26"></a>

$$
 R_0=\left\lceil\frac{128(D_0+2)}{e_0}\right\rceil.              \tag{26}
$$

Here $A$ counts phase states (17); $Y_0$ counts $|Y+\rangle$ injection standards; $G_0$ counts CNOT resources, since per target the eight Hadamards use
24 CNOTs, there are two direct CNOTs, and each phase step uses one more. In particular $G_0\le H(26+6T)$. These are upper budgets, including walks that
run to their cap. If $w=0$, take $A=0$ and execute no phase-state factory or phase walk. A resource kind with zero demand has an empty product
and no failure event. Do not reuse a consumed resource as though it remained in (13) or (17).

Before accessing external data, prepare $G_0$ separate resources (13) and $A$ separate resources (17). Each slot gets at most $R_0$ complete
attempts, resetting after failure and storing its first success. If a slot has no success, abort the whole call. Skipped slots/trials have
explicit skip markers; they are not unrecorded failures. Preparing all upper-budget resources, even when fewer are ultimately used, is
permitted and paid here.

An attempt succeeds with probability at least $1/16$. For any $R$,

<a id="recorded-native-equation-27"></a>

$$
 (1-1/16)^R\le \frac{1}{1+R/16}=\frac{16}{R+16}.                 \tag{27}
$$

This follows from $(1-x)^{-R}\ge1+Rx$, obtained by expanding $(1+x/(1-x))^R$. Thus the union probability of exhaustion of any of these slots, and of the two final
Bell-pair slots below, is strictly less than $e_0/8$. Conditional restart probabilities have the same bound because resets give fresh product
ports and there is no environment feedback.

### 5.2 The central singlet test is the required rank-one test

<a id="recorded-native-section-5-2"></a>

For the current two logical data wires and the table entry $U_s$, set

<a id="recorded-native-equation-28"></a>

$$
 V_s={\rm CNOT}_{C\to S_0}(H_c\otimes I)(I\otimes H_cU_s^\dagger).
                                                               \tag{28}
$$

Execute the words on the right first, then perform the native test (1) on the two current data addresses, then execute $V_s^\dagger$. The latter uses
(23) in the opposite order where appropriate. Every phase power uses its cap (25). Clifford injections use (16). The logical wire addresses
are updated after every derived CNOT according to (15).

The elementary Bell transform ${\rm CNOT}(H_c\otimes I)$ sends $|11\rangle$ to $\Psi^-$. Also $H_c$ sends the $-1$ eigenvector of $X$ to $|1\rangle$. Therefore

<a id="recorded-native-equation-29"></a>

$$
 V_s\bigl(|1\rangle_C\otimes U_s|-x\rangle\bigr)=|\Psi^-\rangle,
 \quad V_s^\dagger S V_s=B_{\widetilde P_s},
 \quad V_s^\dagger T V_s=A_{\widetilde P_s}.          \tag{29}
$$

Label the singlet coarse result $b=1$, the single non-refined triplet result $b=0$. On all successful auxiliary histories, the **whole**
corrected operation is consequently exactly $\mathcal J_{\widetilde P_s}$. In particular, conjugating the triplet gives the full rank-three projector in (29); it does
not produce three outcomes. For $|u\rangle,|v\rangle$ in that complement its branch maps $|u\rangle\langle v|$ to itself. Equations (28),(29) also preserve arbitrary
off-diagonal control blocks. This is the particular joint READ derived here, not an assumption in the model.

The central coarse outcome never controls the resource preparation, walk stopping rule, or correction circuit. It is simply retained. The
same schedule and table implement the entire chronological target word.

### 5.3 Transfer back to the declared physical ports

<a id="recorded-native-section-5-3"></a>

For a nonempty call, after the first Hadamard on each input wire its old physical port has been consumed in a Bell analyzer and reset. All
derived CNOT outputs are fresh resource output ports, disjoint from the original two addresses. These original addresses are never selected
as intermediate resource outputs.

On completing all target operations successfully, prepare a Bell pair between the original control output port and one private leg, and
another between the original signal output port and a second private leg. Each preparation is reset to $|01\rangle$, test for singlet, transform the
singlet by a local $Y$, with at most $R_0$ attempts. Both fixed ports are empty at this point, so these operations do not touch the current
data. Their per-attempt success probability is $1/2$. Teleport each current data wire using its private leg and its corresponding fixed output
port, applying the Pauli from (14) there. Reset the two measured ports in each teleportation. These operations implement the identity
channel, including every spectator, at the declared physical output addresses. Their Bell results are fair and data-independent. No physical
routing or address relabeling is being substituted for this transfer.

### 5.4 All aborts and all private factors

<a id="recorded-native-section-5-4"></a>

Abort on an exhausted resource slot, exhausted phase walk, or exhausted final Bell-pair slot. Retain every measured native result, the
failure location/status, all address changes determined from it, and all already obtained coarse results. Fill not-yet-obtained coarse
results with zero and skipped auxiliary slots with their skip marker. On abort, trace/reset **every** current data or resource port and
prepare $|00\rangle$ on the original two output ports. On success reset every private port, including unused stored resources, scratch standards, old
data addresses, and the final transfer legs. Copy all required classical logs into the output record register before clearing the private
working registers. The immutable table/program returns unchanged.

These instructions specify a finite quantum instrument on a fixed output space for every possible native outcome. More formally, for a full
native history $h$, let $K_h$ be the product of its addressed native Kraus operators, including the reset Kraus operators
$|0\rangle\langle0|,|0\rangle\langle1|$ and the prescribed corrections. Classical coarse graining sums the reset-environment Kraus indices, not their amplitudes. Output the
corresponding log label. A successful history uses the circuit above. A failed history uses, after its measured prefix, the
trace-and-prepare channel on all live data and private ports just specified. At any adaptive node, summing its children's Kraus effects
equals its parent's effect because each test, replacement, and conditional unitary is trace preserving after its results are summed.
Induction from the leaves proves $\sum_h K_h^\dagger K_h=I$. This is a normalized CPTP map; no external run is removed. Already retained records remain correlated
with the spectator as prescribed by the measured prefix.

Private quantum replacement is jointly decoupling: if $\omega_{FE}=\sum_{i,j}\omega_{ij}\otimes|i\rangle\langle j|$,

<a id="recorded-native-equation-30"></a>

$$
 (\operatorname{id}_F\otimes\mathcal R_0)(\omega)=
             \operatorname{Tr}_E\omega\otimes|0\rangle\langle0|. \tag{30}
$$

Applying (30) to every private port returns their **joint** product ready state, independent of all data, logs, and spectators, on success
and abort alike. Clearing a classical working register after copying its retained classical values has the identical trace-and-prepare
property. The private list consists of the four ports of every unused/consumed CNOT resource, every phase-state port, every $Y+$ standard,
preparation ancillas, the destructive analyzer standard, final transfer legs, temporary logical data ports, address map, counters, status
workspace, and log-copy workspace. Consumed resource output ports carrying current data are reset only after the final transfer, or in abort
cleanup. No data port is prematurely declared ready.

Apparatus environments are outside this returned list only under the permanent no-feedback premise. Their restoration is not claimed. A
physical reference, controller, or bath that is reused instead belongs on the list and needs (30) or the certificate in §8.

## 6. The joint record and arbitrary-spectator estimate

<a id="recorded-native-section-6"></a>

Delete only the central test bits from a full measured history and call what remains $a$. Retain those deleted bits, in their original time
order, as $b$. The auxiliary register includes native outcomes inside every Bell analysis, parity attempt, destructive analyzer, phase walk,
final transfer, and failed preparation, as well as skip/status information. Derived outcome names and addresses are deterministic functions
of these records and the fixed program; storing them as well is an isometric classical extension, not an omitted source of error.

There is an explicit finite probability process for $a$. Offline trials use their exact prepared states and instrument (1), with the stated
restart and cap rules. Online Bell pairs of outcomes have probability $1/16$ by (14),(15); Clifford-injection outcomes have probability $1/2$;
phase steps have probability $1/2$; destructive readout refinements have the conditional probabilities in (8). Final pair preparations use
fresh states and their singlet success probability $1/2$. All these probabilities are independent of external input. For offline branches
whose intermediate probabilities have not been given a short scalar expression, compute their state by the finite products of the explicit
matrices (1),(7) and normalize only positive-mass internal preparation branches. Their probabilities are exact rational numbers; zero-mass
branches are assigned mass zero and are never divided by. This is a terminating, fully specified definition of $\pi(a)$, and it can be evaluated
by finite rational matrix arithmetic if desired. Evaluating the entire exponentially large distribution is unnecessary for execution.

The central test bits may be data-correlated, as they should be. They are never used to choose or stop any auxiliary procedure. The
identities in §§2–4 imply that, conditional on any past central results, every subsequent auxiliary branching probability has the same
input-independent scalar law. This holds even when the central test has entangled the current data with an old record. Consequently the
marginal probability of $a$ is precisely $\pi(a)$, for every external input, and sums to one. In every good history all phase walks hit their
specified powers and all resources/transfers succeed. Conditional on such a history, the normalized data-and-coarse-record channel is
exactly $\mathcal J_{\widetilde{\boldsymbol P}}$, independent of $a$. Conditional on a bad auxiliary history of positive mass it is a normalized CPTP channel $\mathcal F_a$ defined by the
abort instrument in §5.4. Therefore the **whole** actual channel is

<a id="recorded-native-equation-31"></a>

$$
 \widehat{\mathcal J}(D\otimes\eta_{\rm priv})=
  \sum_{a\ {\rm good}}\pi(a)|a\rangle\langle a|\otimes
               \mathcal J_{\widetilde{\boldsymbol P}}(D)\otimes\eta_{\rm priv}
 +\sum_{a\ {\rm bad}}\pi(a)|a\rangle\langle a|\otimes
               \mathcal F_a(D)\otimes\eta_{\rm priv}.             \tag{31}
$$

That a positive-mass conditional channel is trace preserving follows also from its effect $\pi(a)I$, proved by the scalar branching identities.
This is not a claim that the coarse record is independent of the data. Formula (5) uses this very same $\pi$, including its failure statuses,
while applying the ideal target instrument in every history. On a bad history the ideal coarse word need not equal the actual padded word.
Their discrepancy is charged below.

There are at most $6H$ walks. Conditional union bounds, (24)–(27), give

<a id="recorded-native-equation-32"></a>

$$
 p_{\rm bad}< e_0/8+6Hq<e_0/4.                    \tag{32}
$$

The two final Bell-pair slots were included in the first term. No independence between failures is needed for this union bound; their
conditional bounds suffice.

For a pair of signal projectors define the coherent recording isometry

$$
 W_P=|0\rangle_b\otimes A_P+|1\rangle_b\otimes B_P.
$$

Since $A_P+B_P=I$ and $A_PB_P=0$, it is an isometry. Dephasing its record gives (4). If $\Delta=B_P-B_{P'}$, then

<a id="recorded-native-equation-33"></a>

$$
 \|W_P-W_{P'}\|=\sqrt2\|\Delta\|=\sqrt2\|P-P'\|.               \tag{33}
$$

For any trace-class $X$, on the input with any spectator,

<a id="recorded-native-equation-34"></a>

$$
 \|W_PXW_P^\dagger-W_{P'}XW_{P'}^\dagger\|_1
 \le2\|W_P-W_{P'}\|\,\|X\|_1,                  \tag{34}
$$

by splitting the difference into two terms and using
$\|AXB\|_1\le\|A\|\|X\|_1\|B\|$. Dephasing is contractive. A finite Kraus CPTP map is completely trace-norm contractive: its adjoint has the form
$Y\mapsto V^\dagger(Y\otimes I)V$ for an isometry $V$, so has operator norm at most one; trace duality proves the assertion, also after adding a spectator. Thus (33),(34)
prove

<a id="recorded-native-equation-35"></a>

$$
 \tfrac12\|\mathcal J_P-\mathcal J_{P'}\|_\diamond
       \le\sqrt2\|P-P'\|.                         \tag{35}
$$

This estimate includes the coarse record itself. Tensoring old records, composing later operations, and retaining untouched spectators
preserve its bound. Telescoping the $H$ chronological steps gives

<a id="recorded-native-equation-36"></a>

$$
 \tfrac12\|\mathcal J_{\widetilde{\boldsymbol P}}-
                  \mathcal J_{\boldsymbol P}\|_\diamond
          <H\sqrt2d<e_0/4.                         \tag{36}
$$

The half-diamond distance between two normalized channels is at most one, by the same complete contraction and the triangle inequality.
Apply this on each bad block of (31), use (36) on each good block, and sum their classical block norms. The result is

<a id="recorded-native-equation-37"></a>

$$
 \tfrac12\|\widehat{\mathcal J}\circ\mathcal I_{\rm priv}
                         -\mathcal E\|_\diamond
 \le (1-p_{\rm bad})H\sqrt2d+p_{\rm bad}<e_0/2,                  \tag{37}
$$

which proves (6). In particular the bad probability has not been divided out. All successful auxiliary histories are independent of input
and of the intended coarse outcome; the latter correlation is exactly (4). Failed-history records can have their measured-prefix
correlations, which (31),(37) retain and charge.

For an infinite-dimensional spectator, the same estimate follows directly from (34) and trace duality for bounded operators. Alternatively
approximate an arbitrary trace-class input by finite sums of rank-one operators. Each vector in a finite-dimensional data space tensored
with a spectator has finite Schmidt rank, so those sums lie in a finite-dimensional spectator subspace. The finite-dimensional bounds apply
there; complete contraction passes them to the trace-norm limit. This also proves extension to old quantum/classical records without any
finite-rank assumption on their actual state.

The reached private-state invariant is exact in this model: after every complete call, good or bad, it is $\eta_{\rm priv}$, jointly product with all
outputs. The table is unchanged and each working bit and port has been reset. A succession of calls therefore satisfies the same domain
premise without assuming that a correct reference marginal implies decoupling. For $r$ calls with tolerances $e_i$, arbitrary entangled
inputs, and retained earlier records, the same hybrid gives total half-diamond error at most $\sum_i e_i/2$. Fresh known preparations on product inputs
with fresh environments instead give an actual tensor product of the individual finite-protocol output states; these two distinct facts will
be used separately in §9.

## 7. Explicit deterministic resource, preprocessing, and controller bounds

<a id="recorded-native-section-7"></a>

These bounds are deliberately large. They certify finite all-branch payment, not an efficiency claim. A native letter means one addressed
$g_1$ or $g_2$ channel; a test means (1), and a replacement means one local $\mathcal R_0$. Readout latches and classical work are charged separately
below.

### 7.1 Derivation of the quantum macro bounds

<a id="recorded-native-section-7-1"></a>

The following upper bounds follow from the actual operations already derived; early failures use fewer operations.

| Operation | Native letters | Tests | Replacements |
|---|---:|---:|---:|
| Destructive $Z$, including standard and cleanup | 4 | 2 | 3 |
| Destructive $X$ or $Y$, including standard and cleanup | 9 | 2 | 3 |
| Bell analysis, with its two measured ports reset | 6 | 3 | 2 |
| Clean $ZZ=+1$ attempt | 8 | 2 | 0 |
| Clean $XX=+1$ attempt | 4 | 2 | 0 |
| One complete offline CNOT-resource attempt | 32 | 8 | 16 |
| One complete phase-state attempt (17) | 16 | 4 | 8 |
| A derived online CNOT, resource supplied | 24 | 6 | 4 |
| One final Bell-pair preparation attempt | 8 | 2 | 8 |
| One final identity teleport, pair supplied | 12 | 3 | 2 |

Here is the arithmetic for the nontrivial rows. A CNOT-resource attempt initializes five ports (two pairs and the parity ancilla). Two $X$
operations preparing $01$ cost four letters, two $Y$ conversions cost four, and preparing the parity ancilla $+$ costs one. Its clean parity
steps cost eight and four. Its final destructive $Z$ costs four, and the correction in (12) costs two. The sum is 27, bounded by 32. The
tests number $2+2+2+2=8$. Initialization costs five replacements, the destructive analyzer at most three, and failure cleanup of its six ports
(including the analyzer standard) at most six: total at most 14, bounded by 16. A successful attempt leaves four ports stored and the
scratch ports ready. No additional hidden Bell preparation is used.

For (17), two initial replacements, one letter to prepare $+$, a triplet test, a destructive $X$ costing nine letters and two tests, and the
final $g_1$ cost at most 11 letters and three tests. Including the destructive readout's three replacements and cleanup of the three involved
ports costs at most eight replacements. The displayed 16/4/8 bound pays every branch.

An online CNOT uses two Bell analyses (12 letters, six tests, four replacements) and two local Paulis (at most 12 further letters). A final
Bell-pair attempt uses two initialization replacements, $X$ (two letters), one test, $Y$ (two letters), and at most two cleanup
replacements. Its table row allows eight replacements and two tests. One identity teleport uses a Bell analysis plus a Pauli correction,
giving 12/3/2. These deliberately slack rows are derived upper bounds, not imported numerical constants.

To count injections without double counting CNOTs, a phase step (18) adds only its destructive $Z$ cost 4/2/3 to its already counted CNOT.
Each of the $Y_0$ Clifford injections adds at most two preparation letters, nine analyzer letters, four correction letters, two tests, and
four replacements, hence 15/2/4. The eight Hadamards per target each add two outer $Z$'s in (16), hence 64 letters per target beyond their
three injections. There is one central test per target.

Allocate

<a id="recorded-native-equation-38"></a>

$$
 Q_{\rm priv}=4G_0+A+Y_0+16                            \tag{38}
$$

private qubits, besides the two external data ports. Four per CNOT resource, one per stored phase state, and one per possible Clifford
standard cover all stored and eventual current-data ports. The sixteen extra ports cover a shared parity ancilla, a destructive analyzer
standard, the second port in a phase-state trial, final-transfer legs, and scratch ports, with slack. Stored-resource ports become current
data only after their own resource is consumed; no resource is used twice. The measured old data ports are reset. This allocation is
independent of outcomes. The two external ports are not in (38). They are separately used by the final transfer or abort replacement.

With the budgets (26), the full all-branch counts can be taken as

<a id="recorded-native-equation-39"></a>

$$
\begin{aligned}
 N_g={}&R_0(32G_0+16A+16)+24G_0+4A+15Y_0+64H+24,\\
 N_s={}&R_0(8G_0+4A+4)+6G_0+2A+2Y_0+H+6,\\
 N_r={}&R_0(16G_0+8A+16)+4G_0+3A+4Y_0+4+2Q_{\rm priv}+2.
\end{aligned}                                                       \tag{39}
$$

The terms with $R_0$ pay every capped offline attempt and both capped final-pair preparations. The final 24/6/4 pay the two final teleports.
$2Q_{\rm priv}+2$ pays one initial preparation of every private port and the final cleanup of every private port, plus the two external abort
replacements. It is safe even when an earlier macro already reset the same port. Unused resources are still paid and reset. A call with
$H=0$ uses the separate zero convention in the theorem, rather than evaluating these unnecessary budgets. If parsing is required in that case,
allocate $S_{\rm empty}=10(\ell_{\rm in}+1)^2$ classical bits and $C_{\rm empty}=1000(\ell_{\rm in}+1)^3$ bit operations, including their initialization and clearing. Reading the finite input and
multiplying/summing its encoded integers involves at most $\ell_{\rm in}+1$ integer operations on at most $2(\ell_{\rm in}+1)$ bits; schoolbook arithmetic and two
workspace scans fit these bounds. Its quantum counts and quantum private allocation are zero. No unnecessary name-reader or resource factory
is invoked for an already empty request.

### 7.2 An explicit bound for all compiler searches

<a id="recorded-native-section-7-2"></a>

For this paragraph let $M_{\rm tab}$ be the sum of the sample-table sizes over the nonempty loop lists in the call, permitting duplicates; it is a
finite upper bound on the number of required distinct sample entries. Let $\ell_{\rm in}$ be the bit length of the finite rational/integer schedule,
tolerance, and other supplied finite classical parameters. No infinite real name is silently counted as a finite input.

Use the compiler in §4.2 with naive rational arithmetic and unreduced fractions if desired. Put

$$
 p_*=p_0+K+256,\quad L_*=2^{p_*+10},\quad
 B_*=2^{8p_*+100}(1+\ell_{\rm in}+M_{\rm tab})^4,
$$

<a id="recorded-native-equation-40"></a>

$$
 V_{\rm pre}=1000(M_{\rm tab}+1)(K+1)^4(L_*+1)(p_*+1),
 \qquad C_{\rm pre}=10V_{\rm pre}(B_*+1)^3.          \tag{40}
$$

These are finite integer functions, determined before external data access. They bound rational-operation count, bit size, and elementary
bit-operation count respectively as follows.

The compiled table is a paid, data-independent setup constant in the ready interface of (5),(6). It can be supplied as that finite design
input, or generated by this preprocessing before the ready interface is used; in the latter case its computation, initialization, workspace
clearing, and storage are all charged here. Its initial and returned ROM contents are identical. Every other preprocessing work bit is
cleared. If external quantum data is already present, setup acts as its identity and its holding time is charged. Alternatively one can
recompute the table for each call and clear its ROM afterwards, taking the ROM-zero state as ready; the same counts (40)–(42) cover that
computation and clearing, and the proof (31) is unchanged because all compiler outputs are deterministic functions of the fixed design.
There is no data-dependent setup memory excluded from the return statement.

There are at most $\sum_{t=0}^K(t+1)^3\le(K+1)^4$ tested triples per table entry. Computing all powers through stage $K$ needs at most $K$ Gaussian multiplications per
entry. Each fixed two-by-two matrix product uses eight complex multiplications and four complex additions, hence fewer than 100 real
rational operations; the finite conjugation and entry tests use fewer than 1000. An interval target evaluation uses at most a fixed 1000
operations per series term/bisection plus its fixed matrix operations. Its degrees and bisections are bounded by $L_*$ and $p_*$, by the
explicit caps in §4.2. This gives the operation bound $V_{\rm pre}$, including failed searches and comparisons.

For bit size, an unreduced arctangent sum of $L_*$ terms has denominator bit length at most $L_*\lceil\log_2(2L_*+1)\rceil$, plus the same order of numerator bits. An
unreduced sine or cosine Taylor sum, with that rational input, has at most $L_*$ summands; the sum of their power/factorial denominator
lengths is bounded by a constant times $L_*^3(p_*+\ell_{\rm in}+M_{\rm tab}+1)^2$. Bisection and the fixed interval/Bloch operations multiply this bound by a fixed constant,
bounded by $2^{40}$ using fewer than forty successive endpoint operations along any dependency chain in the displayed Bloch formulas and the
certificate (including sequential summation of its eight squared terms). Candidate unitary entries have denominators dividing $2\,5^{3K}$, their
projector entries have denominators dividing $8\,5^{6K}$, and their squared entry terms have denominators dividing $64\,5^{12K}$. Their bit lengths before
combination with the target enclosure are less than $100(K+1)$; the fixed endpoint combinations are covered by the same constant. All these bounds
are smaller than $B_*$. For example $L_*^3=2^{3p_*+30}$; the spare $5p_*+70$ exponent in $B_*$ dominates $2^{40}$ and the remaining polynomials, using $p_*\ge256$ and
$p_*+\ell_{\rm in}+M_{\rm tab}+1\le(p_*+1)(\ell_{\rm in}+M_{\rm tab}+1)$. Long multiplication, comparison, addition, and long division on integers of at most $B_*$ bits each cost at most $10(B_*+1)^3$ elementary bit
operations. The same bound covers sign/endpoint bookkeeping and the finite integer computations of the caps in (25),(26),(38)–(42), which
take fewer than 1000 additional long-arithmetic operations. This proves (40) as an actual finite preprocessing charge, including
certification. It makes no assertion that anyone ran this enormous compiler for a numerical instance during preparation of this proof.

If a supplied classical certificate/name is executed before constructing the finite schedule, it is subject to §9.3, not absorbed into
$\ell_{\rm in}$ as a zero-cost oracle.

### 7.3 Runtime control, records, addressing, and storage

<a id="recorded-native-section-7-3"></a>

For $x\ge1$ write $\ell(x)=\lceil\log_2(x+1)\rceil$. Define

<a id="recorded-native-equation-41"></a>

$$
\begin{aligned}
 V={}&N_g+N_s+N_r+R_0(G_0+A+2)+G_0+A+Y_0+H+6HT+1,\\
 W={}&\ell_{\rm in}+3(M_{\rm tab}+1)\ell(K+1)
      +(H+1)\ell(M_{\rm tab}+1)+(Q_{\rm priv}+1)\ell(Q_{\rm priv}+1)\\
    &+10(V+1)\ell(V+Q_{\rm priv}+K+2)+100,\\
 C_{\rm run}={}&1000(V+1)(W+1)^2,\qquad
 N_{\rm addr}=2N_g+2N_s+N_r.                       \tag{41}
\end{aligned}
$$

A direct interpreter of §§4–5 fits these bounds. It stores the three exponents per table entry, sample indices for the finite schedule, the
logical-to-physical port map, resource/trial counters, a walk counter between $-T$ and $T$, and success/skip flags. Every native test
contributes one retained bit; all its higher-level result names and address changes are computable from those bits. Allocate at most a fixed
ten words of length $\ell(V+Q_{\rm priv}+K+2)$ per executed primitive/trial/walk step to store these records and counters, which is the last large term of $W$. The
table, schedule, and port map account for the preceding terms. Port indices refer to the entire finite address space, so two further
external addresses can be included in the slack. These are overallocations, not compression assumptions about random histories.

At most $V$ macro/primitive/trial/step dispatches occur. Each dispatch uses a fixed finite list of counter operations, table/map loads, XOR
corrections, comparisons, record latches/copies, and pointer updates; the lists in §§2–5 require fewer than 100 such operations. Binary
addition/comparison and a table search/address update on the allocated $W$ bits cost at most $10(W+1)^2$ bit operations by a sequential scan. Thus
$C_{\rm run}$ covers dispatch, all classical addressing, latching, copying **all** output records, and clearing every private working bit; an
initialization/clearing scan is included by the extra unit in $V+1$. There are at most $N_{\rm addr}$ physical selections if each one-port action loads
at most two addresses and each test loads two. No uncharged qubit routing occurs; the actual quantum output transfer is already in (39). The
interpreter is total: invalid counter/address/record encodings use the same normalized abort cleanup rather than an undefined quantum
action. Range checks are among these comparisons. Such encodings do not occur in the exact model; this convention also makes the optional
imperfect-controller channels in §8 well defined.

Classical storage can be bounded by $B_*+W+C_{\rm pre}$ bits during preprocessing if every rational-operation workspace is separately retained, and by $W$
bits online. This intentionally simple upper bound even permits retaining then clearing every intermediate preprocessing bit. Charge their
initialization, storage, and cleanup as at most $2(B_*+W+C_{\rm pre})$ extra classical bit writes, and set

<a id="recorded-native-equation-42"></a>

$$
 C_{\rm cl}=C_{\rm pre}+C_{\rm run}+2(B_*+W+C_{\rm pre}),\quad
 S_{\rm cl}=B_*+W+C_{\rm pre}.                     \tag{42}
$$

The fixed table/program is retained as its declared ready constant; all other stored intermediate values are erased. The explicit error test
can run and resources can be prepared before external data arrives; charging external data holding throughout that time is a valid larger
bound if it has already arrived.

Equations (19),(22),(25),(26),(38)–(42) are elementary finite functions of the finite design input. They bound every branch, including
failed attempts, preprocessing comparisons, readout, unused states, logs, and private cleanup. They do not use an expectation, an unbounded
restart, or an unpriced real-number oracle.

## 8. Actual clocks, upper charges, and imperfect returned devices

<a id="recorded-native-section-8"></a>

A logical count becomes an actual upper time only under upper comparisons for **every executed action**. Suppose the chosen implementation
supplies finite upper elapsed times $\tau_g,\tau_s,\tau_l,\tau_r,\tau_a,\tau_b$ for, respectively, a native letter, the nondestructive quantum part of a test, its readout/latch, a
replacement, a physical address selection, and an elementary classical bit operation (including classical erasure). Include all
initialization, bath access, internal apparatus restoration, and any necessary routing in those upper comparisons, rather than assigning
them zero cost. Let $T_{\rm fr}$ be a finite upper time for establishing/certifying the declared frame/native operation assumptions, when this is an
actual executed procedure. A supplied classical name-reader has its separately bounded cost $T_{\rm name}$ from §9.3. Then one valid sequential upper
time is

<a id="recorded-native-equation-43"></a>

$$
 T_{\rm native}\le T_{\rm fr}+T_{\rm name}
      +N_g\tau_g+N_s(\tau_s+\tau_l)+N_r\tau_r
      +N_{\rm addr}\tau_a+C_{\rm cl}\tau_b.          \tag{43}
$$

Classical selection arithmetic, if not already in the finite design input, is an additional finite term as described in §9.3. An
implementation with storage refresh, transport delays, or outcome-dependent latency must include their deterministic maxima in these times
or add their own bounded actions/counts. They are not justified by an expected latency. Preprocessing and initialization are charged even if
external input arrives only afterwards.

For any additive nonnegative physical charge, assume upper charges $c_g,c_s,c_l,c_r,c_a,c_b$ for the same actions, upper frame/name/selector/scaffold charges
$C_{\rm fr},C_{\rm name},C_{\rm select},C_{\rm scaffold}$, and upper holding rates $h_q,h_c$ per quantum port and classical bit per actual unit time. The following is then an upper comparison, with
$S_{\rm cl}$ from (42):

<a id="recorded-native-equation-44"></a>

$$
 C_{\rm total}\le C_{\rm fr}+C_{\rm name}+C_{\rm select}+C_{\rm scaffold}
   +c_gN_g+(c_s+c_l)N_s+c_rN_r+c_aN_{\rm addr}+c_bC_{\rm cl}
   +[h_q(Q_{\rm priv}+2)+h_cS_{\rm cl}]T_{\rm hold}.              \tag{44}
$$

Here $T_{\rm hold}$ can be the full upper time (43) plus separately executed source/consumer time; this overpays memory that has already been freed.
For a batch with retained output copies/records, add those ports/bits and their retention time. If the clock permits serial implementation,
this gives finite actual-clock functions. Without such upper comparisons, (39)–(42) remain finite logical counts only. Landauer's lower heat
bound on erasure has the opposite inequality and proves none of (43),(44). The source's scalar click law likewise supplies no missing upper
comparison or calibration procedure.

If a native device is approximate, include its record and **all reused device-memory factors** in its actual channel
$\widehat{\mathcal G}_r$. Algorithm ports, including entangled resource ports and scratch qubits, are arguments of this channel on their full tensor domain; they
are not incorrectly required to be in their entry ready state at an intermediate gate. Let $\eta$ denote the ready state of additional reused
device memory alone. A sufficient invocation certificate is

<a id="recorded-native-equation-45"></a>

$$
 \tfrac12\|\widehat{\mathcal G}_r\circ\mathcal I_\eta
               -\mathcal I_\eta\circ\mathcal G_r\|_\diamond
                  \le u_r.                         \tag{45}
$$

The ideal $\mathcal G_r$ here includes its readout/reset when needed. The domain is the full external/spectator space with the stated private ready
state. All classical corrections/addressing must either be exact in the MODEL or have corresponding certificates in this sum. Initial
readiness contributes its own error. A non-ready reference may instead be used only with a proved closed reached-domain invariant including
its full correlations; no such alternative is assumed here.

Successive triangle inequalities and complete contraction give an additional error at most the deterministic sum of all invoked $u_r$, bounded
using their all-branch maxima and counts, including failed trials and cleanup. Adaptive branches are direct classical blocks of one
instrument, so an invocation's uniform certificate applies on each reachable classical block; the sum bound follows either from the block
decomposition or by padding with identity invocations. The hybrid may compare actual off-ready inputs to ideal ready ones: earlier
discrepancies are contracted by later actual CPTP maps, and (45) is used on the ideal ready intermediate state. It therefore does not
require an unjustified assumption that the actual reference is exactly ready after an imperfect call. Marginal reference accuracy alone
would not suffice for (45).

This error extension presupposes the same finite invocation skeleton and per-action upper bounds, as does the actual clock comparison. In
the principal MODEL the classical controller is exact. One may implement its capped loops as a finite padded sequence of invocation slots
with classical branch/skip conditions; then approximation changes those slot channels, not their number. If a different physical controller
can execute extra unbounded iterations after an error, a channel-distance certificate by itself supplies no elapsed-time cap for it, and
(43),(44) are not asserted for that controller without its independent finite scheduling bound. The state-error theorem is not a liveness or
hardware fault-tolerance theorem.

For example, if a positive tolerance $e_0/2$ is reserved for implementation imperfections, take a uniform per-action error at most
$e_0/[2(N_g+N_s+N_r+N_{\rm addr}+C_{\rm cl}+1)]$, with initial error included in the extra unit. The sum with (37) is at most $e_0$. This is a conditional numerical design requirement. A
finite procedure actually establishing these hardware certificates needs its own upper time/charge, included in $T_{\rm fr},C_{\rm fr}$ or explicit extra terms.
No hardware certification has been performed or inferred in this mathematical proof.

The next page applies the recorded certificate to
[producer substitution, radius margins, and the full original-law score](appendix-g-recorded-native-producer.md#recorded-native-section-9).
