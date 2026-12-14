# 14.3 Logical Recovery from Orthogonal Syndromes {#sec-orthogonal-syndrome-recovery}

Once environmental errors kick an encoded logical state $\rho \in M_d(\mathbb{C})$ into distinct error channels, how does recovery strip away the error matrix $\sigma$ and restore $\rho$ intact?

Geometrically, the mechanism relies on **mutually orthogonal syndrome subspaces** (Figure 14, Panel II). Let $s$, $n$, and $d$ be finite index sets for syndromes, physical space, and logical code space, and let $S_i \in M_{n \times d}(\mathbb{C})$ ($i \in s$) be a family of isometric embeddings satisfying the orthogonal-syndrome condition:

$$
\forall i, j : s,\qquad S_i^* S_j = \begin{cases} I_d & \text{if } i = j, \\ 0 & \text{if } i \neq j. \end{cases}
$$

Each $S_i$ isometrically embeds the $d$-dimensional logical space into the $i$-th syndrome subspace ($S_i^* S_i = I_d$), while distinct syndrome subspaces are strictly orthogonal ($S_i^* S_j = 0$ for $i \neq j$).

::: {.viz src="syndrome-decoding" preset="rooms" height="500"}
**An error moves the state, whole, into another room.** Below, the eight basis states fall into four rooms $S_j = E_jV$ ($E \in \{I, X_1, X_2, X_3\}$) according to the readings of the two checks. The middle qubit flips and both lights go on; the two cyan bars of $\alpha\lvert 000\rangle + \beta\lvert 111\rangle$ move unchanged into room $(-1,-1)$, onto $\lvert 010\rangle$ and $\lvert 101\rangle$, and the other three rooms stay empty.
:::

For any syndrome coefficient matrix $\sigma \in M_s(\mathbb{C})$ and any logical matrix $\rho \in M_d(\mathbb{C})$, the **syndrome encoding map** is

$$
\mathrm{syndromeEncoding}(S, \sigma, \rho) = \sum_{j \in s} \sum_{k \in s} \sigma_{jk}\, S_j \rho S_k^* \in M_n(\mathbb{C}),
$$

and the **syndrome decoding map** is

$$
\mathrm{syndromeDecoding}(S, \mathrm{state}) = \sum_{i \in s} S_i^* \,\mathrm{state}\, S_i \in M_d(\mathbb{C}).
$$

The next proposition proves that decoding any syndrome-encoded state collapses all cross-syndrome terms and returns $\Tr(\sigma) \bullet \rho$.

::: {.proposition #prop-orthogonal-syndrome-recovery title="Exact Logical Recovery from Orthogonal Syndrome Subspaces" lean="D5/S3/Quantum/Recovery/OrthogonalSyndromeDecoding.orthogonal_syndrome_recovery"}
Let $s, n, d$ be finite index sets, and let $S_i \in M_{n \times d}(\mathbb{C})$ ($i \in s$) satisfy $S_i^* S_j = \delta_{ij} I_d$. Then for every complex matrix $\sigma \in M_s(\mathbb{C})$ and every complex matrix $\rho \in M_d(\mathbb{C})$,

$$
\mathrm{syndromeDecoding}\bigl(S,\, \mathrm{syndromeEncoding}(S, \sigma, \rho)\bigr) = \Tr(\sigma)\,\rho.
$$
:::

::: proof
Expanding the composition gives $\sum_{i,j,k} \sigma_{jk}(S_i^* S_j)\rho(S_k^* S_i)$; by $S_i^* S_j = \delta_{ij} I_d$ and $S_k^* S_i = \delta_{ik} I_d$, only the diagonal terms $j = k = i$ survive, summing to $\bigl(\sum_i \sigma_{ii}\bigr)\rho = \Tr(\sigma)\rho$. The full proof is checked by the Lean kernel.
:::

::: {.figure src="ch14-trace-survives"}
**After decoding, only the diagonal of $\sigma$ survives.** At the top is the $4\times 4$ noise matrix $\sigma$: the four cyan diagonal cells take the values $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}$ from step four of [@ex-repetition-code-syndrome], and the other twelve, the magenta cross-room coherences, are all struck out. The diagonal adds up to $\Tr\sigma = 1$, and decoding outputs $1 \cdot \rho = \rho$ ([@prop-orthogonal-syndrome-recovery]). With non-zero coherences, a numerical check on the three-qubit code returns the same $\rho$.
:::

Two important domain boundaries apply to [@prop-orthogonal-syndrome-recovery]:

1. **No positivity, unit-trace, or diagonality assumption on $\sigma$ or $\rho$**: The identity holds for **arbitrary** complex matrices $\sigma \in M_s(\mathbb{C})$ and $\rho \in M_d(\mathbb{C})$. In particular, off-diagonal coherent error superpositions $\sigma_{jk}$ ($j \neq k$) between distinct syndrome subspaces are automatically annihilated by $S_i^* S_j = \delta_{ij}I_d$ and $S_k^* S_i = \delta_{ik}I_d$, and when $\Tr(\sigma) = 1$, exact unscaled recovery $\mathrm{syndromeDecoding}(S, \mathrm{syndromeEncoding}(S, \sigma, \rho)) = \rho$ follows as a special case.

::: {.viz src="syndrome-decoding" preset="mix" height="500"}
**Four branches each come back and add up to the state.** Take $\sigma = \operatorname{diag}\bigl(\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}\bigr)$ (step 4 of [@ex-repetition-code-syndrome]) and $\rho = \lvert +\rangle\langle +\rvert$: four branches, no error and a flip of the first, second or third qubit, each cyan bar as wide as its weight and each branch in its own room. Decoding pulls every branch back into the code space, where they line up side by side into one whole bar that fills the dashed outline exactly: $\Tr(\sigma)\,\rho = \rho$, which is [@prop-orthogonal-syndrome-recovery].
:::

2. **Algebraic decoding on the syndrome support versus a globally trace-preserving channel**: $\mathrm{syndromeDecoding}(S, \cdot) = \sum_{i \in s} S_i^* (\cdot) S_i$ is an algebraic recovery formula on the direct sum $\bigoplus_{i \in s} \operatorname{range}(S_i)$. Whenever $|s|d < n$ so that $\sum_{i \in s} S_i S_i^* \neq I_n$, one cannot unconditionally claim that $\{S_i^*\}_{i \in s}$ alone defines a trace-preserving (CPTP) channel on the entire physical space $M_n(\mathbb{C})$; a full physical channel requires completing the Kraus operators on the orthogonal complement $I_n - \sum_{i \in s} S_i S_i^*$.

### Logical coherence compatible with a syndrome distribution {#sec-repetition-syndrome-inverse}

In the three-qubit repetition code, a single flip and its complementary double flip share a syndrome. If each physical qubit undergoes an $X$ rotation, their amplitudes enter the same decoded branch. The syndrome probabilities determine the squared norm of each branch. To ask what they tell us about logical coherence, we can characterize every decoded channel compatible with those four probabilities.

::: {.theorem #thm-repetition-syndrome-inverse title="Logical channels compatible with three-qubit repetition syndromes" lean="D5/S3/Quantum/Recovery/Repetition/InverseCompatibility.decoded_round_iff_inverseCases"}
Encode $\lvert 0\rangle,\lvert 1\rangle$ as $\lvert 000\rangle,\lvert 111\rangle$. Apply the three independent rotations $e^{-i\theta_j X/2}$, with $\theta_j\in[-\pi/2,\pi/2]$, and correct the minimum-weight representative in each syndrome. Write $s_{12},s_{23}\in\{1,-1\}$ for the two parity check outcomes and set $m_{12}=\mathbb E s_{12}$, $m_{23}=\mathbb E s_{23}$, and $m_{13}=\mathbb E(s_{12}s_{23})$. The probabilities are independent of the logical input.

Call $(\tau,\kappa)$ compatible with the three moments if one choice of the angles gives these moments and the unconditional decoded channel
$$
\rho\longmapsto \frac{1+\tau}{2}\rho+\frac{1-\tau}{2}X\rho X+i\kappa[X,\rho],
\qquad [X,\rho]=X\rho-\rho X.
$$
The exact compatibility conditions are as follows.

- If all three moments are positive, put $x_i=\sqrt{m_{ij}m_{ik}/m_{jk}}$ for $\{i,j,k\}=\{1,2,3\}$. Compatibility holds exactly when all $x_i\le 1$, $\tau=(x_1+x_2+x_3-x_1x_2x_3)/2$, and $16\kappa^2=\prod_i(1-x_i^2)$.
- If exactly one moment equals $a>0$ and the other two are zero, or if all three are zero and $a=0$, the exact conditions are
  $$
  0\le a\le1,\qquad \sqrt a\le\tau\le(1+a)/2,\qquad
  16\kappa^2+4\tau^2=(1+a)^2.
  $$
- All other moment triples, including any with exactly two positive entries, are impossible.

Every compatible pair is attained by some triple of angles.
:::

::: proof
The four branches pair a minimum-weight flip pattern with its complement. The two amplitudes in each pair have a relative phase of $\pm i$ whenever both are nonzero. The cross term cancels in the branch probability and contributes to the commutator in the decoded channel. Writing $x_j=\cos\theta_j$ gives $m_{ij}=x_ix_j$ and $\kappa=-\prod_j\sin\theta_j/4$. When all moments are positive, the three products determine all three $x_j$. Otherwise one $x_j$ vanishes. The other two have product $a$ and sum $2\tau$, so they must be the roots $\tau\pm\sqrt{\tau^2-a}$. The stated interval for $\tau$ puts both roots in $[0,1]$. Reversing the sign of one angle preserves all syndrome probabilities and reverses the sign of $\kappa$. The full proof is checked by the Lean kernel.
:::

For instance, $(\pi/2,\pi/2,\pi/2)$, $(\pi/2,\pi/2,-\pi/2)$, and $(0,\pi/2,\pi/2)$ all give the uniform syndrome distribution. Their $(\tau,\kappa)$ are $(0,-1/4)$, $(0,1/4)$, and $(1/2,0)$, respectively.

Huang, Doherty, and Flammia give the forward channel calculation for nonuniform coherent rotations in § III C of their study of error correction with coherent noise. [Huang–Doherty–Flammia](https://arxiv.org/abs/1805.08227)

**What the complete syndrome law determines at odd length**

Take $n=2r+1\ge3$ physical qubits, encode $|b\rangle$ as $|b^n\rangle$, apply the independent rotations $e^{-i\theta_i X/2}$ with $|\theta_i|\le\pi/2$, and use the minimum-weight correction. Let $s_j\in\{1,-1\}$ be the measured parity between sites $j$ and $j+1$. Write
$$
x_i=\cos\theta_i,\qquad
m_{ij}=\mathbb E\left[\prod_{h=i}^{j-1}s_h\right],\qquad
b_n=\frac{\binom{2r}{r}}{2^{2r}}.
$$
Use the same $(\tau,\kappa)$ channel coordinates as in the three-qubit theorem. The majority expectation $T_n(x)$ is the expected sign of $\sum_i Z_i$ for independent signs $Z_i$ of means $x_i$.

::: {.theorem #thm-odd-repetition-pair-inverse title="Logical channels compatible with odd repetition syndromes" lean="D5/S3/Quantum/Recovery/Repetition/OddInverse.positive_triangle_channel_iff D5/S3/Quantum/Recovery/Repetition/OddInverse.sparse_channel_iff D5/S3/Quantum/Recovery/Repetition/OddSyndromeLaw.pair_moment_path D5/S3/Quantum/Recovery/Repetition/OddRound.decoded_round_normal"}
The pair moments are $m_{ij}=x_ix_j$. If three sites have all three pair moments positive, recover $x_i=\sqrt{m_{ij}m_{ik}/m_{jk}}$ at one of them and use its ratios to obtain every other cosine. Check every resulting value and product against $0\le x_i\le1$ and the observed moments. The compatible values are then
$$
\tau=T_n(x),\qquad \kappa=\pm\frac{b_n}{2}\prod_i\sqrt{1-x_i^2}.
$$
The two choices coincide when a cosine equals one. When a single pair moment is positive, write its value as $a$. When every pair moment is zero, set $a=0$. In these two cases the exact channel set for $0\le a\le1$ is
$$
2b_n\sqrt a\le\tau\le b_n(1+a),\qquad
\tau^2+4\kappa^2=b_n^2(1+a)^2.
$$
Every point is attained. Other pair data are incompatible.
:::

The physical parity outcome groups a flip subset $E$ with its complement. The smaller subset's logical Kraus operator is $a_EI+a_{E^c}X$, where $a_E$ is the product of its single-site flip and no-flip amplitudes. The relative factor is purely imaginary, so its squared norm as an operator is $|a_E|^2+|a_{E^c}|^2$ times the identity. The total channel's commutator coefficient is $-(b_n/2)\prod_i\sin\theta_i$, obtained by summing the alternating binomial coefficients over the smaller representatives. In the sparse cases only two cosines $u,v$ can be nonzero. An odd majority has only odd-degree terms in its bias polynomial. Its linear coefficient is the probability $b_n$ that the other $2r$ fair signs tie. Thus $\tau=b_n(u+v)$ and $a=uv$. Solving the quadratic with these sum and product data gives roots in $[0,1]$ throughout the displayed arc.

::: {.theorem #thm-odd-repetition-full-law title="Full-law consistency and the five-qubit uniform law" lean="D5/S3/Quantum/Recovery/Repetition/OddInverse.syndrome_channel_iff D5/S3/Quantum/Recovery/Repetition/OddInverse.uniform_channel_iff D5/S3/Quantum/Recovery/Repetition/OddSyndromeLaw.perturbed_law_counterexample"}
Each even subset $i_1<\cdots<i_{2k}$ defines a syndrome character using the disjoint paths from $i_{2j-1}$ to $i_{2j}$. In the model its expected character is $\prod_j m_{i_{2j-1},i_{2j}}$. All such identities, together with pair feasibility, characterize membership in the model.

For $n=5$ the uniform law permits $(0,3/16)$, $(0,-3/16)$, and $(3/8,0)$. The first two use boundary rotations at all five sites with opposite signs of their product of sines. The third sets one angle to zero. By contrast, the positive normalized law $2^{-4}(1+s_1s_3/2)$ has the same zero pair moments but gives $s_1s_3$ mean $1/2$, where the model requires $m_{12}m_{34}=0$.
:::

The signs $Z_i$ push forward to the measured parities $Z_iZ_{i+1}$, so these character expectations are products of the endpoint means. The characters form a complete Walsh basis for laws on the syndrome bits.

Huang, Doherty, and Flammia derive forward logical channels for nonuniform coherent rotations. Wagner et al. use syndrome correlations and Fourier moments to identify binary or Pauli error parameters. The closed-boundary result here classifies the signed logical coherence together with the logical flip probability. [Forward channel](https://arxiv.org/pdf/1805.08227) · [Binary inversion](https://arxiv.org/pdf/2010.02243#page=6) · [Pauli moment identifiability](https://arxiv.org/pdf/2107.14252#page=12)

**How much the measured syndrome reveals about the logical state**

Keep the repetition encoding and independent rotations, now with $n\ge2$ and arbitrary real angles. Write $P_\rho(s)$ for the probability of the adjacent $ZZ$ outcomes $s=(s_1,\ldots,s_{n-1})$ on a logical density matrix $\rho$, before correction. Let $q_\theta(s)$ be the law of $(Z_iZ_{i+1})_{i=1}^{n-1}$ for independent signs $Z_i$ with means $\cos\theta_i$. For even $n$, put $\chi(s)=\prod_{j=1}^{n/2}s_{2j-1}$, the product of the measured checks on disjoint adjacent pairs.

::: {.theorem #thm-repetition-syndrome-born-law title="The measured syndrome law at odd and even length" lean="D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_odd D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_even"}
If $n$ is odd, $P_\rho(s)=q_\theta(s)$ for every logical input. If $n$ is even,
$$
P_\rho(s)=q_\theta(s)+\frac{(-1)^{n/2}}{2^{n-1}}\,\chi(s)
\left(\prod_{i=1}^n\sin\theta_i\right)\operatorname{Tr}(\rho X).
$$
:::

::: {.proof #pf-repetition-syndrome-born-law}
Fix one computational word in the syndrome, with set of ones $E$. The first bit and all the adjacent checks determine the word, so there are exactly two words in the outcome, $E$ and $E^c$. Let $a_E$ be the product of the local factors $-i\sin(\theta_i/2)$ on $E$ and $\cos(\theta_i/2)$ elsewhere. Restricting the rotated encoding to the two words gives the matrix $a_E I+a_{E^c}X$. Its squared norm against $\rho$ yields the two squared amplitudes and the interference term $2\operatorname{Re}(\overline{a_E}a_{E^c})\operatorname{Tr}(\rho X)$. The two squares give $q_\theta(s)$.

Multiplying the local interference factors gives $\overline{a_E}a_{E^c}=(-i)^n(-1)^{|E|}2^{-n}\prod_i\sin\theta_i$. Its real part vanishes at odd length. At even length every site occurs once in the disjoint pairs, so $(-1)^{|E|}=\chi(s)$ and the phase is real. This gives the signed correction. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-repetition-syndrome-total-variation title="One measured parity preserves the full syndrome distance" lean="D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_odd D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_even_tv D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.chi_preserves_tv D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.x_eigenstates_even_tv"}
For two logical inputs at the same angles, the total variation distance $d_{\mathrm{TV}}(P_\rho,P_\sigma)=\tfrac12\sum_s|P_\rho(s)-P_\sigma(s)|$ is zero at odd length. At even length,
$$
d_{\mathrm{TV}}(P_\rho,P_\sigma)
=\tfrac12\left|\prod_i\sin\theta_i\right|
\left|\operatorname{Tr}(\rho X)-\operatorname{Tr}(\sigma X)\right|.
$$
The two laws induced by the one-bit measurement record $\chi(s)$ have the same distance as the full laws. The distance between the two logical $X$ eigenstates is $\left|\prod_i\sin\theta_i\right|$ at even length.
:::

::: {.proof #pf-repetition-syndrome-total-variation}
Subtracting the laws cancels $q_\theta$. At even length the remaining mass difference is one constant times $\chi(s)$. Each of the $2^{n-1}$ absolute differences is identical, which cancels the corresponding denominator. Within either sign class the differences all have the same sign or vanish, so summing them before taking the absolute value gives the same answer. The $X$ eigenstates have expectations $+1$ and $-1$. The full proof is checked by the Lean kernel.
:::

With two sites the interference coefficient at outcome $s_1$ is $-s_1\sin\theta_1\sin\theta_2/2$. If all angles are $\pi/2$ at even length, the two $X$ eigenstates give opposite values of $\chi$ with certainty. If any $\sin\theta_i$ vanishes, the syndrome laws agree for all inputs. The forward calculations of Huang, Doherty, and Flammia contain the complementary branch amplitudes for uniform and nonuniform rotations. The result here gives the distance between the measured laws and its exact preservation by the product of the disjoint check signs. [Huang–Doherty–Flammia, Eqs. (34)–(37)](https://arxiv.org/pdf/1805.08227#page=10)

The distance compares two preparations through the same measurement. A different question arises when the full record will be used later. Can a reader of the single parity bit sample the full record with exactly the same law, using one rule for every logical state?

::: {.theorem #thm-repetition-syndrome-parity-reconstruction title="When one measured parity reconstructs the full syndrome law" lean="D5/S3/Quantum/Recovery/Repetition/SyndromeParityReconstruction.reconstruct_iff D5/S3/Quantum/Recovery/Repetition/SyndromeParityReconstruction.reconstruct_length_two"}
Fix the rotation angles and the repetition measurement above. A stochastic reconstruction assigns a probability distribution of full syndromes to each measured sign of $\chi$. It must reproduce the full measured law for every logical density matrix. For even $n\ge4$, such a reconstruction exists exactly when at least one $\sin\theta_i$ vanishes or at most one $\cos\theta_i$ is nonzero. At $n=2$, a reconstruction exists for every angle pair.
:::

::: {.proof #pf-repetition-syndrome-parity-reconstruction}
With nonzero interference, subtract the full-law reconstruction equations for the two logical $X$ eigenstates. If $M$ is the number of outcomes in either parity class, the difference of the two stochastic output distributions at $s$ is $\chi(s)/M$. Summing over the positive class gives one. The two distributions are nonnegative and each sums to one, so each is supported on its own class and uniform there. Their reconstruction works precisely when the baseline is constant on each parity class.

The sign product for any two sites is a function of the syndrome. Flipping one of those sites and a third site preserves $\chi$ and reverses the two-site product. A baseline constant within each class must give the product zero expectation. Under the independent site law the expectation equals $\cos\theta_i\cos\theta_j$. Hence at most one cosine can be nonzero. Conversely, with at most one nonzero cosine, adding the weights of each word and its complement cancels the only possible linear term and makes the baseline uniform. When the interference vanishes, both stochastic outputs can use the common syndrome law. At two sites the measured parity identifies the single adjacent check. The full proof is checked by the Lean kernel.
:::

At four sites, take cosines $(3/5,3/5,0,0)$ and sines $(4/5,4/5,1,1)$. Each parity class has four outcomes and total baseline mass $1/2$. A word whose first two signs differ gives a syndrome with baseline mass $2/25$. At this syndrome the matching decoder row must exceed the opposite row by $1/4$, and their average must be $2/25$. Solving these two equations forces the opposite row entry to be $2/25-1/8=-9/200$, which violates nonnegativity. This example gives an exact failure of reconstruction even though the parity preserves the full total variation distance.

Orthogonal syndromes are the clearest coordinate form: they assume the coefficient matrix is diagonal in advance. The frozen source also gives a finite rectangular construction without that assumption. Its input errors are $n\times d$ matrices, while the recovery operators are $d\times n$ matrices, so the result crosses the physical/logical dimension boundary explicitly.

::: {.theorem #thm-finite-kraus-recovery-sufficiency title="Finite Rectangular Kraus Scalar Products Give an Actual Recovery" lean="D5/S3/Quantum/Recovery/FiniteKrausReversibility.scalar_products_construct_left_inverse"}
Let $s, n, d$ be finite index sets with nonempty logical space ($v \in d$), and let $E_a \in M_{n \times d}(\mathbb{C})$ ($a \in s$) and $c \in M_s(\mathbb{C})$ satisfy

$$
\sum_{a \in s} E_a^* E_a = I_d, \qquad E_a^* E_b = c_{ab} I_d \quad (a, b \in s).
$$

Then there exist a finite $r \in \mathbb{N}$ and a recovery Kraus family $A_b \in M_{d \times n}(\mathbb{C})$ ($b = 0, \dots, r-1$) normalized over the full physical space ($\sum_b A_b^* A_b = I_n$) such that, for every complex logical matrix $X \in M_d(\mathbb{C})$,

$$
\sum_{b=0}^{r-1} A_b \left(\sum_{a \in s} E_a X E_a^*\right) A_b^* = X.
$$
:::

::: proof
The witness $v \in d$ exhibits $c$ as a Gram matrix (hence positive semidefinite), and Hermitian spectral decomposition rotates $E$ into orthogonal branches; discarding zero-eigenvalue branches, normalizing positive ones by $\sqrt{\lambda}$, and appending complementary reset rows on the unused orthogonal complement yields a normalized recovery family on all of $M_n(\mathbb{C})$. The full proof is checked by the Lean kernel.
:::

This sufficiency result extends [@prop-orthogonal-syndrome-recovery] by diagonalizing arbitrary off-diagonal coherence in $c$, discarding zero spectral weights explicitly, and completing the recovery family on the physical orthogonal complement (while remaining restricted to finite Kraus families and supplying no recovery-time or robustness bound). Conversely, the **necessity** of this scalar condition flows from the rigidity of Kraus representations of the identity channel ([`identity_kraus_scalar`](lean:D5/S3/Quantum/Recovery/KrausLeftInverseNecessity.identity_kraus_scalar)): whenever a recovery family $A_b$ inverts $E_a$ on every logical matrix $X$, every composed Kraus operator $A_b E_a$ must be a scalar multiple of the logical identity, immediately forcing $E_a^* E_b = c_{ab} I_d$.

**Ordinary encoding notation (paper derivation, not a new Lean specialization check).** Let the physical and logical dimensions $n$ and $d$ be finite positive integers, and let the error index set $s$ be finite. Let $V\in M_{n\times d}(\mathbb{C})$ satisfy $V^*V=I_d$, let the physical error family $(E_i)_{i\in s}$ have $E_i\in M_n(\mathbb{C})$ satisfying $\sum_iE_i^*E_i=I_n$, and put $F_i=E_iV\in M_{n\times d}(\mathbb{C})$. If the logical Knill–Laflamme condition is

$$
V^*E_i^*E_jV=\alpha_{ij}I_d,
$$

the two premises transport exactly to the rectangular theorem:

$$
F_i^*F_j=V^*E_i^*E_jV=\alpha_{ij}I_d,
\qquad
\sum_iF_i^*F_i=V^*\left(\sum_iE_i^*E_i\right)V=V^*V=I_d.
$$

Choose any logical index $v\in\{1,\ldots,d\}$ as the nonempty witness. The theorem then gives a finite $r$ and a recovery family $(A_t)_{t\in\mathrm{Fin}\,r}$ with $A_t\in M_{d\times n}(\mathbb{C})$ and $\sum_t A_t^*A_t=I_n$, such that, for every complex matrix $X\in M_d(\mathbb{C})$,

$$
\sum_tA_t\left(\sum_iE_iVXV^*E_i^*\right)A_t^*=X.
$$

The parenthesized term is the physical $n\times n$ output; after the $A_t$ sandwich, $X$ is the logical $d\times d$ output. The two boundaries must not be conflated into an identity on the physical space.
