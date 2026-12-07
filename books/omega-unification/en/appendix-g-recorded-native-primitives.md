# Recorded Native Projections and Finite Compilation

The question is whether independently addressed Hurwitz gates, local replacement, and a genuine nondestructive singlet/triplet measurement
can realize the **recorded** joint projector operation required by the
[fixed-loop phase producer](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary). Under the tensor-port and memory assumptions specified below, the answer is affirmative to every positive accuracy on every finite
horizon. The construction preserves the three-dimensional branch, works on arbitrary data entangled with arbitrary spectators, returns all
reusable private state jointly, retains unsuccessful trials, and has a deterministic cap. It uses no universality theorem as a channel
implementation lemma. Its elementary ingredients are Bell analysis, offline preparation of a CNOT resource, exact Clifford injection, and
capped walks using one explicitly prepared phase state.

The argument has status `ARGUED / MODEL`: the written proof establishes the conditional conclusion, while identification of physical native operations
with the tensor channels below is a MODEL premise. In particular, the scalar singlet click formula in the source does not establish the
nondestructive instrument premise. No endogenous physical port, RH proof, kernel verification, or unification completion is asserted.

## 1. The statement and the model

<a id="recorded-native-section-1"></a>

Use $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$, and $Z=\operatorname{diag}(1,-1)$, with $\Pi_c=|c\rangle\langle c|$. The operator norm is $\|\cdot\|$; the trace norm is $\|\cdot\|_1$. Trace distance is
$D(\rho,\sigma)=\frac12\|\rho-\sigma\|_1$. The diamond norm is the supremum of the induced trace norm after tensoring an arbitrary identity spectator; the estimates below are
proved for every trace-class input operator on that extended space. Write

$$
 \tau_\theta=\frac{1}{2}\begin{pmatrix}1&e^{-i\theta}\\e^{i\theta}&1\end{pmatrix},\qquad
 d_{\mathbb T}(x,y)=\min_{k\in\mathbb Z}|x-y-k|,\qquad
 d_{\rm ang}(a,b)=2\pi d_{\mathbb T}(a/(2\pi),b/(2\pi)).
$$

The channel norm convention throughout is half the diamond norm. Classical records mean orthogonal basis registers dephased in that basis.
Tensor products with an untouched spectator are implicit in displayed local operations, and will be justified explicitly in the norm proof.

All qubits are copies of the complex space $\mathbb C^2$, with a declared common classical Pauli frame $X,Y,Z$. For each instance, a finite collection of
numbered tensor ports of at least the size (38) is supplied before execution, in addition to its external ports. This is a conditional
finite-capacity requirement per instance; a single fixed device is not asserted to have unlimited ports. A spectator $F$ can include old
records, other data, and an arbitrary Hilbert space. Native operations act as the identity on every unaddressed factor, including $F$.

The following are the complete operational MODEL premises used here.

1. On any selected port one can apply the **left** channels of

   $$
   g_1=(1+i+j+k)/2,\qquad g_2=(1+i+j-k)/2,
   $$

   where the complex representation sends $i,j,k$ to $-iX,-iY,-iZ$. These are independently addressed one-qubit unitary channels. There is no controlled
   version of these operations in the premise.
2. On any selected pair of distinct allocated ports one can apply, and record the outcome of, exactly the instrument

   <a id="recorded-native-equation-1"></a>

   $$
   D\longmapsto |s\rangle\langle s|\otimes S D S+
      |t\rangle\langle t|\otimes T D T,
   \quad S=|\Psi^-\rangle\langle\Psi^-|,
   \quad |\Psi^-\rangle=(|01\rangle-|10\rangle)/\sqrt2,
   \quad T=I-S.                                      \tag{1}
   $$

   The triplet outcome is the single Lüders operation $D\mapsto TDT$. It contains no extra measurement or leakage that distinguishes vectors within
   that subspace. Both quantum ports survive this measurement. Pair selection is unrestricted within this finite allocated set; an adjacency
   restriction would require another routing theorem and is not assumed away later.
3. A selected local port admits replacement
   $\mathcal R_0(D)=\operatorname{Tr}(D)|0\rangle\langle0|$.
   Classical finite registers admit ordinary finite computation, outcome latching, address selection, copying a classical record, and
   resetting working bits. These operations do not coherently control an unknown quantum register. Port addressing changes the selected
   tensor factor, not the quantum state by an uncharged SWAP.
4. Each native invocation has the stated channel independently of discarded apparatus. Fresh environments start in product states. A
   discarded environment is permanently excluded from all later feedback. All reused quantum or classical device memory must be in the private
   state specified below, or satisfy the joint error certificate in §8. The reference here is an ideal **classical frame**, not a quantum
   reference whose marginal is being tacitly reused. The fixed program and compiled table are read-only classical constants. All other
   controller memory is reset at the end.

Exact native channels are the mathematical model for the main theorem. Conditional upper bounds on their time, charge, and storage cost are
additional numerical assumptions in §8, rather than consequences of (1). No arbitrary rotation, Pauli analyzer, Clifford, CNOT, controlled
projector, target joint READ, or arbitrary joint unitary is a primitive.

Here is the fixed producer family. Put

$$
 v=(i+j+k)/\sqrt3,\quad q(s)=e^{sv},\quad 0\le s\le2\pi,
 \quad J=2\pi/\sqrt3,
$$

<a id="recorded-native-equation-2"></a>

$$
 G=(X+Y+Z)/\sqrt3,\quad R(s)=e^{-isG},\quad
 P_0=(I+X)/2,\quad P(s)=R(s)P_0R(s)^\dagger,\quad Q(s)=I-P(s).
                                                               \tag{2}
$$

The curve in (2), including both projected traversals, is fixed throughout. For integers $M\ge1,m\ge0$, the exact list is

<a id="recorded-native-equation-3"></a>

$$
 h=2\pi/M,\quad N=mM,\quad s_a=h[1+((a-1)\bmod M)],\quad P_a=P(s_a),\quad 1\le a\le N.                 \tag{3}
$$

More generally the theorem permits a finite concatenation of lists (3) on the same pair. Its number of projector operations is denoted $H$.
Finite repeated calls on distinct pairs follow by the joint hybrid and product statements in §6. The schedule is classical and fixed before
it touches external quantum data. A finite classical choice of schedules, with the original choice retained, is also allowed by applying the
theorem in each classical block.

For a signal projector $P$, with $Q=I-P$, define on control $C$ and signal $S_0$ (the symbol $S_0$ denotes a port, whereas $S$ in (1) denotes the
singlet projector)

$$
 B_P=|1\rangle\langle1|_C\otimes Q,\qquad A_P=I-B_P,
$$

<a id="recorded-native-equation-4"></a>

$$
 \mathcal J_P(D)=|0\rangle\langle0|_b\otimes A_P D A_P+
                  |1\rangle\langle1|_b\otimes B_P D B_P.           \tag{4}
$$

Let $\mathcal J_{\boldsymbol P}$ be the chronological composition of these instruments, retaining the entire coarse word $b$. Its output data ports are fixed,
declared physical addresses, the same ones occupied by the input. Private teleportation addresses do not change this interface.

**Conditional recorded-channel conclusion.** Given a rational $e>0$ and a finite schedule (3), there is a terminating deterministic
preprocessing algorithm and a bounded adaptive native protocol $\widehat{\mathcal J}$ with the following properties. Let $e_0=\min(e,1)$. All measurement outcomes,
including preparation failures, are retained in a finite classical auxiliary history $a$; the intended singlet/triplet test of each target
operation is its coarse record $b$, not part of $a$. There is an explicitly defined, input-independent probability distribution $\pi(a)$,
including abort histories, and an ideal extension

<a id="recorded-native-equation-5"></a>

$$
 \mathcal E(D)=\sum_a\pi(a)|a\rangle\langle a|\otimes
                    \mathcal J_{\boldsymbol P}(D)\otimes\eta_{\rm priv}.       \tag{5}
$$

The private ready state $\eta_{\rm priv}$ is the joint product of all private zero ports, all zero working bits, and the unchanged program/table
constants. The actual output has exactly these same factors and addresses, and

<a id="recorded-native-equation-6"></a>

$$
 \tfrac12\|\widehat{\mathcal J}\circ\mathcal I_{\rm priv}-
                  \mathcal E\|_\diamond\le e_0/2\le e,
 \qquad \mathcal I_{\rm priv}(D)=D\otimes\eta_{\rm priv}.             \tag{6}
$$

The diamond norm includes all records, the returned private state, and every spectator. On abort, the data output is the normalized
replacement $|00\rangle\langle00|$ at the fixed addresses (tensor the appropriate spectator marginal and the retained measured records), not an omitted or
renormalized run. Prefix records already obtained are kept and missing coarse records are set to zero. Sections 5–7 give the whole
instrument on abort and explicit finite native/controller/storage functions. An additional summed native implementation error $u$ gives the
bound $e_0/2+u$.

For $H=0$, the protocol is the identity on the data, has the unique empty history and coarse word, uses no resource port or native operation,
and returns the existing private ready state. Unused private allocation can be omitted. Parsing and clearing a supplied finite classical
schedule, when needed to determine this case, are charged by the empty-case functions in §7.1. Positive error is essential to the general
finite compilation assertion.

The proof follows its dependencies: §§2–3 on this page derive the exact instruments and byproducts, and §4 proves effective finite
compilation and a capped walk.
[The complete protocol and resource ledger](appendix-g-recorded-native-protocol.md#recorded-native-section-5), §§5–8, specify the bounded protocol and record extension, prove (6), and derive resource bounds.
[The producer and consumer interface](appendix-g-recorded-native-producer.md#recorded-native-section-9), §§9–10, match the phase, score, limits, and sources. The three pages share equation numbers (1)–(75).

## 2. Exact operations derived from the native model

<a id="recorded-native-section-2"></a>

All vector identities in this section are linear identities on the data vector. Thus replacing scalar amplitudes by spectator vectors proves
the same statements for entangled inputs. Global scalar phases of an entire branch disappear from its CP map; no phase of just one control
arm is discarded. The Bell, parity, offline-resource, and injection mechanisms follow Freedman–Hastings–Shokrian Zini, *Symmetry Protected
Quantum Computation*, [arXiv:2105.04649v3](https://arxiv.org/abs/2105.04649v3), Section 1, Lemmas 1–6 and Remarks 1–5; the full identities and finite caps needed here are derived below.
[Section 10](appendix-g-recorded-native-producer.md#recorded-native-section-10) matches its hypotheses and those of Rudolph–Virmani to this model.

### 2.1 Pauli words, standards, and a destructive analyzer

<a id="recorded-native-section-2-1"></a>

Quaternion multiplication gives

<a id="recorded-native-equation-7"></a>

$$
 g_2g_1=i,\qquad g_1g_2=j,\qquad (g_2g_1)(g_1g_2)=k,\qquad g_r^3=-1.
                                                               \tag{7}
$$

Consequently $X,Y,Z$, as channels, cost at most respectively 2, 2, 4 native left letters; $XZ$ costs at most 6. A literal inverse
$g_r^{-1}=g_r^5$ uses five positive letters. Products act rightmost first. The adjoint action of $g_1$ sends Bloch coordinates $(x,y,z)$ to $(z,x,y)$, since it is
rotation through $2\pi/3$ around $(1,1,1)$. Reset followed by $g_1$ prepares $|+\rangle$; reset followed by $g_1^2$ prepares
$|Y+\rangle=(|0\rangle+i|1\rangle)/\sqrt2$. These preparations each have a native derivation.

We first obtain a destructive $Z$ measurement, not a nondestructive analyzer grant. On a qubit $d$ and a reset standard $r=|0\rangle$, perform (1). If
the first result is triplet, apply $Z_d$ and perform (1) again. Either singlet result means odd $Z_dZ_r$; two triplet results mean even. Then reset
both measured ports. On input $|0\rangle_d|0\rangle_r$, only the two-triplet history occurs. On input $|1\rangle_d|0\rangle_r$, the first-singlet and triplet-then-singlet histories
each have probability $1/2$. Their remaining pair states are fixed Bell states. For a vector $|0\rangle u_F+|1\rangle v_F$, the reduced spectator operations are
therefore

<a id="recorded-native-equation-8"></a>

$$
 u_Fu_F^\dagger\quad\hbox{for even},\qquad
 \tfrac12v_Fv_F^\dagger,\ \tfrac12v_Fv_F^\dagger\quad\hbox{for the two odd refinements}.              \tag{8}
$$

No cross term survives between different outcomes. This proves the exact destructive $Z$ instrument on every spectator. The odd refinement
is a fair extra bit, conditional on the coarse result; it must be logged. Zero-probability outcomes contribute zero maps.

For destructive $X$ measurement first apply $g_1^{-1}$; for destructive $Y$ first apply $g_1^{-2}$. Their pulled-back $Z$ effects are $X$ and $Y$. The
longest additional word has five letters. A destructive Pauli measurement consequently uses at most 9 native letters, 2 singlet/triplet
measurements, and 3 local replacements (standard initialization and the two measured ports' final resets). Destructive $Z$ needs only 4
letters. The standard is reused only after this reset.

### 2.2 Bell analysis and clean parity branches

<a id="recorded-native-section-2-2"></a>

Write the four Bell states as

$$
 \Psi^-=(01-10)/\sqrt2,\quad \Psi^+=(01+10)/\sqrt2,
 \quad \Phi^+=(00+11)/\sqrt2,\quad \Phi^-=(00-11)/\sqrt2.
$$

Perform (1); after a triplet apply $Z$ on the first port and test again; after another triplet apply $X$ on that port and test again. The
first singlet identifies successively the original states $\Psi^-,\Psi^+,\Phi^+$; three triplets identify $\Phi^-$. Indeed $Z$ exchanges $\Psi^-$ and $\Psi^+$, and $XZ$ sends
$\Phi^+$ to a scalar multiple of $\Psi^-$. The first two eliminated one-dimensional projectors are orthogonal, and the last complement is
one-dimensional. Thus each history has a Kraus operator

<a id="recorded-native-equation-9"></a>

$$
 U_j|\beta_j\rangle\langle\beta_j|                 \tag{9}
$$

with a known local Pauli $U_j$ on the measured pair. It is a full Bell measurement on the original input, even though the surviving measured
pair has been rotated. We always reset that pair after using its outcome. The analyzer costs at most 6 native letters, 3 tests, and 2 final
replacements.

The complete label map for subsequent corrections is: native histories $s,ts,tts,ttt$ identify respectively
$\beta_{11}=\Psi^-,\beta_{10}=\Psi^+,\beta_{00}=\Phi^+,\beta_{01}=\Phi^-$, up to scalar signs in the vector representatives. This fixes every $(u,v)$ used in (14),(15), including the final triplet branch.

A different use of the first two tests gives a **clean** parity branch. Perform a test, and, on triplet, apply $Z_d$, test again, and, on a
second triplet, undo $Z_d$. Its successful Kraus operator is

<a id="recorded-native-equation-10"></a>

$$
 Z_d T Z_d T=(I-|\Psi^+\rangle\langle\Psi^+|)(I-|\Psi^-\rangle\langle\Psi^-|)
           =(I+Z_dZ_r)/2.                         \tag{10}
$$

It costs at most 8 letters and 2 tests. Every other history is an explicitly detected failure. Replacing both $Z_d$ operations by $X_d$ gives

<a id="recorded-native-equation-11"></a>

$$
 X_d T X_d T=(I+X_dX_r)/2,                         \tag{11}
$$

because $X_d\Psi^-$ is $\Phi^-$ up to sign; both eliminated Bell states have $XX=-1$. This costs at most 4 letters and 2 tests. We use these clean branches
**only offline**. The negative parity has not been asserted to preserve an unknown data subspace.

### 2.3 The offline CNOT resource and all its corrections

<a id="recorded-native-section-2-3"></a>

For arbitrary two-qubit data $d,t$, introduce $a=|+\rangle$, take the clean branches (10) on $d,a$, then (11) on $a,t$, and finally measure $a$
destructively in $Z$, with outcome $u$. On a computational basis vector of $d$, direct multiplication gives

<a id="recorded-native-equation-12"></a>

$$
 (\langle u|_a P^{at}_{XX,+}P^{da}_{ZZ,+})
          (|c\rangle_d|+\rangle_a|\psi\rangle_t)
  =\frac{1}{2\sqrt2}|c\rangle_d X_t^{c\mathbin\oplus u}|\psi\rangle_t.
                                                               \tag{12}
$$

Applying $X_t^u$ makes the right side $(2\sqrt2)^{-1}{\rm CNOT}_{d\to t}|c,\psi\rangle$. Both $u$ branches have probability $1/8$, independently of arbitrary joint data. Their sum is $1/4$.
Equation (8) also describes every refinement of the final destructive readout, with scalar amplitudes multiplying (12). This derivation does
not assume a CNOT.

Prepare two singlets by resetting two pairs to $|01\rangle$ and keeping their singlet outcomes. Each succeeds with probability $1/2$. Applying $Y$ to
one half changes a singlet to $\Phi^+$ up to phase. Denote the pairs by $c,e$ and $d,f$. Apply (12) to $e,f$. When it succeeds, its retained four-port
state is precisely

<a id="recorded-native-equation-13"></a>

$$
 |\Gamma\rangle_{cdef}=(I_{cd}\otimes {\rm CNOT}_{e\to f})
                  |\Phi^+\rangle_{ce}|\Phi^+\rangle_{df}.        \tag{13}
$$

An entire resource attempt succeeds with probability
$(1/2)^2(1/4)=1/16$. All failures concern expendable ports. Reset every port involved before starting a new attempt. No unknown external data is exposed to
this rejection procedure.

For completeness the teleportation identity underlying its online use is

<a id="recorded-native-equation-14"></a>

$$
 (\langle\beta_{uv}|_{ab}\otimes I_c)
       (|\psi\rangle_a|\Phi^+\rangle_{bc})
       =\frac{1}{2}X^uZ^v|\psi\rangle_c                 \tag{14}
$$

up to a known scalar sign, where
$\beta_{uv}=(I\otimes X^uZ^v)\Phi^+$. Transposition changes only an irrelevant sign for these real Paulis. Expanding $|\psi\rangle=|0\rangle u+|1\rangle v$ proves (14) with arbitrary spectator vectors.
Measuring two data inputs with the two input halves $c,d$ in (13) therefore gives
$(1/4){\rm CNOT}(X^{u_1}Z^{v_1}\otimes X^{u_2}Z^{v_2})|\psi\rangle$.
All 16 Bell-outcome pairs have probability $1/16$, independent of the data. Conjugation by CNOT sends

$$
 X_c\mapsto X_eX_f,\quad Z_c\mapsto Z_e,
 \quad X_t\mapsto X_f,\quad Z_t\mapsto Z_eZ_f.
$$

Thus a correction with exponents

<a id="recorded-native-equation-15"></a>

$$
 (u_e,v_e,u_f,v_f)=(u_1,\ v_1\oplus v_2,\ u_1\oplus u_2,\ v_2)    \tag{15}
$$

removes the byproduct, with adjoints/order differing at most by a scalar sign. Equation (15) is applied by local words (7). The outputs
occupy **resource ports $e,f$**, and a controller updates its two wire addresses accordingly. All four measured ports are reset. Two Bell
analyzers and the corrections cost at most 24 letters, 6 tests, and 4 replacements; resource preparation is a separate cost. This realizes
CNOT exactly on every input/spectator when a resource (13) is available.

## 3. Exact Clifford and phase injection

<a id="recorded-native-section-3"></a>

Using (13)–(15), CNOT is now a derived operation. If its control is the data and its target is a freshly prepared $|Y+\rangle$, destructive $Z$
readout of the target gives data Kraus operators

$$
 2^{-1/2}\operatorname{diag}(1,i),\qquad
 2^{-1/2}\operatorname{diag}(i,1).
$$

On the second result apply $Z$. The two corrected maps are scalar multiples of $S_c=\operatorname{diag}(1,i)$, each of squared scalar modulus $1/2$. The refinements in
(8) add only their stated scalar factors. Here $S_c$ is a derived Clifford, distinct from the singlet projector $S$.

In the reverse-control circuit, with $|Y+\rangle$ the CNOT control and the unknown data its target, destructive $X$ measurement of the control gives

$$
 (I+iX)/2,
 \qquad (I-iX)/2.
$$

Apply $X$ in the latter branch. Both corrected branches are scalar multiples of
$E_x=(I+iX)/\sqrt2$, with probability $1/2$. Consequently

<a id="recorded-native-equation-16"></a>

$$
 H_c=Z S_c E_x S_c Z
       =\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}       \tag{16}
$$

is exact, up to a scalar phase of an entire branch. It uses three derived CNOTs and three $|Y+\rangle$ standards. Rightmost operations execute first.
This proves, rather than grants, every Hadamard and phase Clifford used below.

A non-Clifford state is obtained without a CNOT. Start with $|0\rangle|+\rangle$. Its triplet projection followed by an $X=+1$ measurement on the second port
gives on the first port the unnormalized vector

$$
 (3|0\rangle+|1\rangle)/4.
$$

Its joint probability is $5/8$. Reset failed trials. The normalized successful state has Bloch vector $(3/5,0,4/5)$. Apply $g_1$, obtaining

<a id="recorded-native-equation-17"></a>

$$
 |A\rangle=\frac{|0\rangle+z|1\rangle}{\sqrt2},\qquad
 z=(4+3i)/5=e^{i\alpha}.                            \tag{17}
$$

There is no continuous-angle operation here. One native letter effects the last transformation.

CNOT from unknown data to (17), followed by destructive $Z$ measurement of the ancilla, has data Kraus operators

<a id="recorded-native-equation-18"></a>

$$
 2^{-1/2}D(z),\qquad 2^{-1/2}zD(z)^{-1},
 \quad D(z)=\operatorname{diag}(1,z).                \tag{18}
$$

Both outcomes have probability $1/2$ for every data/spectator input. They apply exponent steps $+1,-1$ respectively. The Bell outcomes in their
CNOT and the refinements of their destructive readout have the independent/conditional scalar laws already proved. Their physical output is
the current CNOT output data port. The measured ancilla output is reset.

All Clifford-injection histories are input-independent and implement the same Clifford after correction. All phase-injection histories
implement the indicated signed power exactly, with input-independent step probabilities. These claims concern the **joint instrument**, not
a marginal probability calculation.

## 4. A finite certified local compiler and a capped phase walk

<a id="recorded-native-section-4"></a>

### 4.1 A quantitative covering bound used only in preprocessing

<a id="recorded-native-section-4-1"></a>

The number $\alpha/(2\pi)$ in (17) is irrational. If $z^q=1$ for some positive integer $q$, set $x=z+z^{-1}=8/5$. The polynomials
$F_0(x)=2,F_1(x)=x,F_{r+1}(x)=xF_r(x)-F_{r-1}(x)$
have integer coefficients, and $F_q(x)-2$ is monic for $q\ge1$. The reduced rational number $8/5$ cannot be its root: multiplying a monic equation of
degree $q$ by $5^q$ would make $5$ divide $8^q$. This contradiction proves the assertion.

For $0<d\le1/8$, define integers

<a id="recorded-native-equation-19"></a>

$$
 q_d=\lceil100/d\rceil,\qquad
 K_d=q_d(7\,5^{q_d}+1).                             \tag{19}
$$

The first $K_d+1$ powers of $z$ form a circle net of angular radius less than $d/12$. To prove this, partition the unit interval into $q_d$ half-open
intervals and place in them the $q_d+1$ residues of $r\alpha/(2\pi)$, $0\le r\le q_d$. A difference gives an integer $1\le q\le q_d$ with nonzero signed shortest angle $\beta$
satisfying $|\beta|<2\pi/q_d$. The coordinates of $z^q$ have denominator $5^q$, so, since $z^q\ne1$,

$$
 |\beta|\ge |z^q-1|\ge5^{-q}\ge5^{-q_d}.
$$

The points $e^{ik\beta}$, $0\le k\le\lfloor2\pi/|\beta|\rfloor$, wind once in the appropriate direction and have every gap at most $|\beta|$, including the final gap. Their original
exponents are $kq<7q_d5^{q_d}<K_d$. Since $2\pi<7$, their gaps are less than $7d/100<d/12$. This proves the claimed net, with nonnegative exponents, without a real equality
decision.

The projective single-qubit unitary group is covered by

<a id="recorded-native-equation-20"></a>

$$
 D(e^{ia})H_cD(e^{ib})H_cD(e^{ic}).                  \tag{20}
$$

Indeed its matrix is

$$
 \frac{1}{2}\begin{pmatrix}
 1+e^{ib}&(1-e^{ib})e^{ic}\\
 e^{ia}(1-e^{ib})&e^{i(a+c)}(1+e^{ib})
 \end{pmatrix}.
$$

After removing the scalar $e^{ib/2}$, the diagonal entries have magnitude $|\cos(b/2)|$ and the off-diagonal entries magnitude $|\sin(b/2)|$. For an arbitrary unitary
choose $b\in[0,\pi]$ from the magnitude of its upper-left entry. When both magnitudes are nonzero, its upper-left phase fixes the overall scalar and
its two off-diagonal phases fix $a,c$; orthogonality of its columns forces the remaining lower-right entry. If the sine vanishes, only the sum
$a+c$ is needed to set the diagonal phase. If the cosine vanishes, the two off-diagonal phases can be set separately. These also cover the
boundary cases of (20).

Replacing each angle in (20) by a net angle in (19) changes each diagonal unitary in operator norm by less than $d/12$. Telescoping three
factors changes (20), up to a scalar phase, by less than $d/4$. Its conjugation of $P_0$ therefore changes the projector in operator norm by
less than $d/2$. Thus for every $P(s)$ there are $0\le n,k,l\le K_d$ such that

<a id="recorded-native-equation-21"></a>

$$
 U_s=D(z)^n H_c D(z)^k H_c D(z)^l,
 \quad \|U_sP_0U_s^\dagger-P(s)\|<d/2.              \tag{21}
$$

The covering proof is not an assumed continuous control.

### 4.2 Strict rational certification and its termination

<a id="recorded-native-section-4-2"></a>

For $H\ge1$ put

<a id="recorded-native-equation-22"></a>

$$
 d=e_0/(8H),\quad K=K_d,\quad
 p_0=\min\{p\in\mathbb N:2^{-p}\le d/128\}.          \tag{22}
$$

For each distinct required sample, at stage $t=0,1,\ldots,K$, enumerate the triples $0\le n,k,l\le t$ in lexicographic order. Compute the candidate projector in (21)
**exactly** over the Gaussian rationals: two Hadamards cancel their $\sqrt2$ denominators and $z$ is Gaussian rational. Compute an interval
enclosure of every real and imaginary entry of the target $P(s)$, of radius at most $2^{-(p_0+t+10)}$. Accept the first triple for which the rational sum of
squared upper bounds on the eight real entry differences is strictly below $d^2$. This certifies the Frobenius norm, and hence the operator
norm, to be less than $d$.

There is a finite rational algorithm for the enclosures, with a useful closed formula that makes its error accounting explicit. Write
$u=\cos(2s)$, $w=\sin(2s)$. Rodrigues' formula for (2) gives the Bloch vector

$$
 n_x=(1+2u)/3,\qquad n_y=(1-u)/3+w/\sqrt3,\qquad
 n_z=(1-u)/3-w/\sqrt3,\qquad P(s)=(I+n_xX+n_yY+n_zZ)/2.
$$

Here $2s=4\pi r/M$ has absolute value less than 13. At requested entry radius $2^{-p}$, use $N_p=2^{p+110}$ terms of the alternating series
$4\sum_{r=0}^{N_p}(-1)^r/(2r+1)$ for $\pi$, $p+110$ bisections of $[1,2]$ for $\sqrt3$, and degree $N_p$ Taylor polynomials for sine and cosine, all with rational interval endpoints. The
first two errors are below $2^{-(p+100)}$. For the Taylor tails, successive absolute terms have ratio at most $1/2$ beyond degree 26. Also
$n!\ge\lfloor n/2\rfloor^{\lceil n/2\rceil}$, so for these degrees $13^n/n!\le2^{-n}$; twice the first omitted term is below $2^{-(p+100)}$. The input interval for $2s$ has radius at most
$4\,2^{-(p+100)}$ and remains inside $[-13,13]$. The sum of the absolute derivatives of either Taylor polynomial there is at most $e^{13}<3^{13}<2^{21}$. Evaluating its powers
by interval arithmetic therefore adds at most $2^{23}2^{-(p+100)}$ from this input radius, with the same bound obtainable by summing the interval widths
term by term. Inversion on the square-root interval has derivative at most one since that interval lies in $[1,2]$. The displayed Bloch
formulas then multiply these errors by less than 16. Thus every complex matrix-entry radius is below $2^{28}2^{-(p+100)}<2^{-p}$. This derives both the enclosure
and its finite caps; no uncertified numerical root or trigonometric oracle is used.

At stage $K$, the witness (21) has Frobenius error less than $d/\sqrt2$: the difference of two rank-one two-dimensional projectors is Hermitian and
traceless, with eigenvalues $\lambda,-\lambda$, so its Frobenius norm is $\sqrt2$ times its operator norm. The enclosure allowance adds at most
$2\sqrt8\,2^{-(p_0+K+10)}<d/32$, using the diameter bound twice the entry radius. It is therefore strictly accepted. Thus the search terminates by its explicit stage
cap $K$, including all unsuccessful tests. There is no decision of equality between a true phase and a grid boundary. Return the accepted
$(n_s,k_s,l_s)$, with all entries at most $K$. Its inverse is the exact reversed word

<a id="recorded-native-equation-23"></a>

$$
 U_s^\dagger=D(z)^{-l_s}H_cD(z)^{-k_s}H_cD(z)^{-n_s}.             \tag{23}
$$

The target list is still (3); the compiled projector $\widetilde P_s=U_sP_0U_s^\dagger$ is its certified approximation, not a redefinition of the ideal list.

### 4.3 The all-branch cap for a prescribed signed power

<a id="recorded-native-section-4-3"></a>

To implement $D(z)^n$ for an integer $n$, run (18), adding its actual signed exponent step to a counter initially zero, and stop on first
reaching $n$. For negative $n$ this same counter stops at the negative target; the probability proof uses its reflected counter with
positive target $|n|$. If one stores the reflected counter in the implementation instead, its stopping target must be $|n|$. Thus the actual
accumulated exponent is always $n$, including for (23). For $n=0$ use the identity, with no state (17), measurement, or counter walk. After a
nonzero cap exhaustion declare failure, keeping every result. There is no postselection on external experiments.

Here is an explicit tail bound. A fair simple walk $S_r$ starting at zero satisfies, for $n\ge1$ and $T=2m$,

<a id="recorded-native-equation-24"></a>

$$
 \Pr(\tau_n>T)=\Pr(-n\le S_T<n)
       \le \frac{2n+1}{\sqrt{m+1}}.                 \tag{24}
$$

Reflection at the first hit of $n$ bijects paths ending below $n$ that hit it with paths ending above $n$. Hence the hit probability is
$\Pr(S_T\ge n)+\Pr(S_T>n)$; symmetry proves the equality in (24). The largest atom of $S_{2m}$ is

$$
 \frac{\binom{2m}{m}}{2^{2m}}=\prod_{r=1}^m\frac{2r-1}{2r}
                 \le(m+1)^{-1/2},
$$

since $((2r-1)/(2r))^2\le r/(r+1)$, equivalently $-3r+1\le0$. The interval in (24) has at most $2n+1$ possible integer sites. This proves the inequality, including $m=0$.

Define

<a id="recorded-native-equation-25"></a>

$$
 q=\frac{e_0}{8(6H+1)},\quad
 T=2\left\lceil\left(\frac{2K+1}{q}\right)^2\right\rceil.         \tag{25}
$$

Every nonzero signed power in (21),(23), whose absolute exponent is at most $K$, fails with probability strictly less than $q$. On every
successful history its entire Kraus operator, including all corrected teleportations and readout refinements, is a scalar times exactly
$D(z)^n$. The scalar distribution is independent of arbitrary data and spectators by (18). This proves both the cap and the auxiliary-history
assertion that an expected-time statement would not supply.

These exact branches and finite caps now define the
[complete protocol, joint-error proof, and resource ledger](appendix-g-recorded-native-protocol.md#recorded-native-section-5).
