# 13.2 Bell States: Central Marginals and Shared Correlations {#sec-bell-local-zero}

Let us now zoom in on the Bell pure state $\mathrm{bellVector} = \lvert\Phi^+\rangle = \frac{1}{\sqrt{2}}(\lvert 00\rangle + \lvert 11\rangle)$ and its density matrix $\mathrm{bellDensity} = \lvert\Phi^+\rangle\langle\Phi^+\rvert$ from [@thm-local-correlation-sectors].

If a classical observer believes that "a whole is nothing more than the sum of its local parts," then hearing that a two-qubit system is in a globally pure, rank-one, idempotent state ($\rho^2 = \rho$) would lead them to expect each individual qubit to point along some definite pure direction on its own Bloch sphere. The next lemma establishes the exact opposite via seven matrix conjuncts: when the two qubits are maximally interwoven into the Bell state, each local marginal collapses all the way to the center of the ball!

::: {.lemma #lemma-bell-mixed-marginal title="The Bell Pure State Has a Maximally Mixed Marginal" lean="D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal"}
For the two-qubit Bell pure state $\lvert\Phi^+\rangle = \frac{1}{\sqrt{2}}(\lvert 00\rangle + \lvert 11\rangle)$ and its $4\times 4$ density matrix $\rho_{\Phi^+} = \lvert\Phi^+\rangle\langle\Phi^+\rvert$, all seven properties hold:

1. **Unit vector normalization**: $\langle\Phi^+\mid\Phi^+\rangle = 1$;
2. **Global positive semidefiniteness**: $\rho_{\Phi^+} \succeq 0$;
3. **Global unit trace**: $\Tr(\rho_{\Phi^+}) = 1$;
4. **Global rank one**: $\operatorname{rank}(\rho_{\Phi^+}) = 1$;
5. **Global projective idempotence**: $\rho_{\Phi^+}^2 = \rho_{\Phi^+}$;
6. **Maximally mixed marginal upon tracing out the second factor**: $\Tr_2(\rho_{\Phi^+}) = \frac{1}{2}I_2$;
7. **Strict non-idempotence of the reduced marginal**: $\bigl(\Tr_2(\rho_{\Phi^+})\bigr)^2 \neq \Tr_2(\rho_{\Phi^+})$.
:::

::: proof
$\lvert\Phi^+\rangle$ takes value $1/\sqrt{2}$ on $(0,0)$ and $(1,1)$ alone, so it is a unit vector and its outer product $\rho_{\Phi^+}$ is positive semidefinite, trace-one, rank-one, and idempotent (properties 1–5). Summing over the second qubit yields $1/2$ on both diagonal entries and $0$ off the diagonal since no shared second index supports both $(0,a)$ and $(1,a)$, giving $\Tr_2(\rho_{\Phi^+}) = \frac{1}{2}I_2$ with square $\frac{1}{4}I_2 \neq \frac{1}{2}I_2$ (properties 6–7). The full proof is checked by the Lean kernel.
:::

Measured against the criterion of [Chapter 3](ch03-projectors-and-duality.md) ("existence as an idempotent line $P^2 = P$"), properties 5 and 7 of [@lemma-bell-mixed-marginal] form a striking contrast (Figure 13, Panel II):

- Globally in $4\times 4$ space, $\mathrm{bellDensity}^2 = \mathrm{bellDensity}$ holds strictly — the pair is an uncompromising rank-one idempotent projector;
- Locally in $2\times 2$ space, $(\frac{1}{2}I_2)^2 = \frac{1}{4}I_2 \neq \frac{1}{2}I_2$ — Alice's local Bloch vector $\vv{r} = \vv{0}$ and Bob's local Bloch vector $\vv{s} = \vv{0}$ both vanish at the center of $S^2$!

Where did the global purity go? Expanding $\rho_{\Phi^+} = \mathrm{bellDensity}$ in the four Pauli sectors tells the whole story:

$$
\rho_{\Phi^+} = \frac{1}{4}\bigl(I_2 \otimes I_2 + \sigma_X \otimes \sigma_X - \sigma_Y \otimes \sigma_Y + \sigma_Z \otimes \sigma_Z\bigr).
$$

Every local coefficient along $\sigma_i \otimes I_2$ and $I_2 \otimes \sigma_j$ is $0$, while inside the $9$-dimensional correlation sector $\sigma_i \otimes \sigma_j$, the three diagonal cells $(X,X)$, $(Y,Y)$, and $(Z,Z)$ carry unit correlation entries $+1$, $-1$, and $+1$, forming the correlation matrix $T_{\Phi^+} = \operatorname{diag}(+1, -1, +1)$!

When applying [@lemma-bell-mixed-marginal], two precise boundaries must be respected:

1. **Distinguishing the frozen triplet $\lvert\Phi^+\rangle$ from the singlet $\lvert\Psi^-\rangle$**: The declaration [@lemma-bell-mixed-marginal] is proved for the triplet Bell state $\mathrm{bellVector} = \lvert\Phi^+\rangle = \frac{1}{\sqrt{2}}(\lvert 00\rangle + \lvert 11\rangle)$, whose correlation tensor is $T_{\Phi^+} = \operatorname{diag}(+1, -1, +1)$ (because $\sigma_Y \otimes \sigma_Y$ contains two factors of $-i$ whose product $(-i)^2 = -1$ gives a minus sign on $\lvert 00\rangle \leftrightarrow \lvert 11\rangle$). By contrast, since $i\sigma_Y\lvert 0\rangle = -\lvert 1\rangle$ and $i\sigma_Y\lvert 1\rangle = \lvert 0\rangle$, the antisymmetric singlet state obeys the exact vector identity $\lvert\Psi^-\rangle = \frac{1}{\sqrt{2}}(\lvert 01\rangle - \lvert 10\rangle) = \bigl(I_2 \otimes (-i\sigma_Y)\bigr)\lvert\Phi^+\rangle = (i\sigma_Y \otimes I_2)\lvert\Phi^+\rangle$ (whereas $(I_2 \otimes i\sigma_Y)\lvert\Phi^+\rangle = -\lvert\Psi^-\rangle$ differs by a global $-1$ phase while yielding the same density matrix $\rho_{\Psi^-}$), and has Pauli decomposition

   $$
   \rho_{\Psi^-} = \frac{1}{4}\bigl(I_2 \otimes I_2 - \sigma_X \otimes \sigma_X - \sigma_Y \otimes \sigma_Y - \sigma_Z \otimes \sigma_Z\bigr), \qquad T_{\Psi^-} = -I_3 = \operatorname{diag}(-1, -1, -1).
   $$

   While $\lvert\Psi^-\rangle$ exhibits isotropic anti-correlation $\langle(\vv{n}\cdot\vv{\sigma})\otimes(\vv{n}\cdot\vv{\sigma})\rangle_{\Psi^-} = -1$ along every shared axis $\vv{n} \in S^2$, $\lvert\Phi^+\rangle$ exhibits positive correlation $+1$ along every shared axis in the real $(Z, X)$ meridian plane ($n_y = 0$) and $-1$ along the $Y$ axis. The Pauli signs of $\lvert\Phi^+\rangle$ and $\lvert\Psi^-\rangle$ are converted into one another by the local rotation $-i\sigma_Y = \sigma_X \sigma_Z$ on Bob's qubit (or $i\sigma_Y = \sigma_Z \sigma_X$ on Alice's qubit) and must never be conflated.
2. **A vanishing local Bloch line ($\frac{1}{2}I_2$) does not by itself imply entanglement for arbitrary states**: Only when the global state is already known to be **pure** ($\operatorname{rank}\rho = 1$, $\Tr(\rho^2) = 1$) does a maximally mixed marginal $\frac{1}{2}I_2$ certify maximal two-qubit entanglement. For general mixed states — such as $\mathrm{classicalCorrelatedDensity} = \frac{1}{4}(I_4 + \sigma_Z \otimes \sigma_Z)$ ($T = \operatorname{diag}(0,0,1)$) in [@thm-local-correlation-sectors] or the completely maximally mixed state $\frac{1}{4}I_4$ ($T = 0$) — the local marginals are also $\frac{1}{2}I_2$ without any entanglement whatsoever.

Alongside partial traces, applying **partial transposition** on the first factor of a two-term Kronecker sum exposes the algebraic rigidity of Bell-type superpositions through matrix-rank doubling. Check first the $2\times 1$ column example corresponding to the unnormalized Bell vector $\lvert 00\rangle + \lvert 11\rangle$: take $m_1 = m_2 = 2$, $n_1 = n_2 = 1$, and $A_1 = B_1 = \binom{1}{0}$, $A_2 = B_2 = \binom{0}{1}$, so that both pairs $(A_1, A_2)$ and $(B_1, B_2)$ are linearly independent over $\mathbb{C}$. Their two-term sum $\operatorname{tensorSum}(A_1, A_2, B_1, B_2) = A_1 \otimes_{\mathrm{K}} B_1 + A_2 \otimes_{\mathrm{K}} B_2$ is the $4\times 1$ column $(1, 0, 0, 1)^T$ of rank $1$, whereas applying the ordinary matrix transpose to the first factor gives $\operatorname{partialTranspose}(A_1, A_2, B_1, B_2) = A_1^T \otimes_{\mathrm{K}} B_1 + A_2^T \otimes_{\mathrm{K}} B_2 = \bigl(\begin{smallmatrix} 1 & 0 \\ 0 & 1 \end{smallmatrix}\bigr) = I_2$ of rank $2 = 2 \cdot 1$. Comparing block concatenations, stacking vertically yields $\operatorname{fromRows}(A_1, A_2) = (1, 0, 0, 1)^T$ of rank $\operatorname{vRank}(A_1, A_2) = 1$, while concatenating horizontally yields $\operatorname{fromCols}(A_1, A_2) = I_2$ of rank $\operatorname{hRank}(A_1, A_2) = 2 = 2\,\operatorname{vRank}(A_1, A_2)$ (and identically for $B_1, B_2$).

More generally, for arbitrary natural-number dimensions $m_1, n_1, m_2, n_2 \in \mathbb{N}$ and rectangular complex matrices $A_1, A_2 \in M_{m_1 \times n_1}(\mathbb{C})$, $B_1, B_2 \in M_{m_2 \times n_2}(\mathbb{C})$, define $\operatorname{tensorSum}(A_1, A_2, B_1, B_2) := A_1 \otimes_{\mathrm{K}} B_1 + A_2 \otimes_{\mathrm{K}} B_2$, $\operatorname{partialTranspose}(A_1, A_2, B_1, B_2) := \operatorname{tensorSum}(A_1^T, A_2^T, B_1, B_2)$, the horizontal block rank $\operatorname{hRank}(X_1, X_2) := \operatorname{rank}\bigl(\operatorname{fromCols}(X_1, X_2)\bigr) \in \mathbb{N}$, and the vertical block rank $\operatorname{vRank}(X_1, X_2) := \operatorname{rank}\bigl(\operatorname{fromRows}(X_1, X_2)\bigr) \in \mathbb{N}$. The classification theorem below characterizes when partial transposition achieves the extremal factor-of-two rank saturation.

::: {.theorem #thm-partial-transpose-rank-saturation title="Partial-Transpose Rank Saturation for Two-Term Tensor Sums" lean="D5/S3/Quantum/Entanglement/PartialTransposeSaturation/Classification.result"}
Let $m_1, n_1, m_2, n_2 \in \mathbb{N}$, and let $A_1, A_2 \in M_{m_1 \times n_1}(\mathbb{C})$ and $B_1, B_2 \in M_{m_2 \times n_2}(\mathbb{C})$ each be linearly independent over $\mathbb{C}$. Then the rank of the partial transpose equals twice the rank of the two-term tensor sum if and only if both pairs simultaneously double in vertical block rank or simultaneously double in horizontal block rank:

$$
\begin{aligned}
&\operatorname{rank}\bigl(\operatorname{partialTranspose}(A_1, A_2, B_1, B_2)\bigr) = 2\,\operatorname{rank}\bigl(\operatorname{tensorSum}(A_1, A_2, B_1, B_2)\bigr) \\
\iff\;& \bigl(\operatorname{vRank}(A_1, A_2) = 2\,\operatorname{hRank}(A_1, A_2) \;\land\; \operatorname{vRank}(B_1, B_2) = 2\,\operatorname{hRank}(B_1, B_2)\bigr) \\
&\lor\; \bigl(\operatorname{hRank}(A_1, A_2) = 2\,\operatorname{vRank}(A_1, A_2) \;\land\; \operatorname{hRank}(B_1, B_2) = 2\,\operatorname{vRank}(B_1, B_2)\bigr).
\end{aligned}
$$
:::

::: proof
Under linear independence, the rank of the two-term Kronecker sum is determined by the horizontal and vertical block ranks $\operatorname{hRank}$ and $\operatorname{vRank}$ of both pairs, while ordinary transposition on the first factor swaps $\operatorname{hRank}$ and $\operatorname{vRank}$ of $(A_1, A_2)$. Partial-transpose rank is at most twice the original rank, with equality precisely when the summands collapse along columns (or rows) before transposition and form a zero-intersection direct sum afterward, yielding the two symmetric branches above. The full proof is checked by the Lean kernel.
:::

Mind the exact scope of [@thm-partial-transpose-rank-saturation]: the dimensions $m_1, n_1, m_2, n_2 \in \mathbb{N}$ are arbitrary rectangular matrix sizes (not restricted to square density matrices), `partialTranspose` applies the **ordinary transpose** $A_i^T$ (not the conjugate transpose $A_i^*$) on the first factor, and $\operatorname{rank}$ is $\mathbb{N}$-valued; moreover, $\mathbb{C}$-linear independence of both pairs and the restriction to two-term tensor sums are essential hypotheses, so the result does not extrapolate to sums of three or more Kronecker terms, general mixed-state Peres–Horodecki PPT separability, or a direct CHSH-violation test from matrix rank alone.

## 13.2.1 Bell-Diagonal Geometry, Pure-State Conservation, and Rank Saturation {#sec-ch13-2-1-bell-tetrahedron-pythagorean-pt-rank}

Above, [@lemma-bell-mixed-marginal] and [@thm-partial-transpose-rank-saturation] established the central marginal of the Bell state and the rank-doubling classification for two-term tensor sums. Pursuing these two results raises four quantitative questions: on the Bell-diagonal tetrahedron of central-marginal states (with marginal $\frac{1}{2}I_2$), what three-dimensional Euclidean volume fractions are separable, entangled yet CHSH-local, and CHSH-violating; what conservation law links local Bloch length, correlation tensor, and entanglement for every two-qubit pure state; why is each hypothesis of [@thm-partial-transpose-rank-saturation] sharp; and how do partial-transpose rank transitions compare with maximal CHSH values across canonical states? We answer these four questions in turn.

### 13.2.1.1 Bell-Diagonal Tetrahedron, Octahedron, and CHSH Volume {#sec-ch13-2-1-1-bell-tetrahedron-octahedron-chsh-volume}

Consider the diagonal-correlation states with vanishing local Bloch vectors, $\rho(\mathbf{t}) = \frac{1}{4}\bigl(I_4 + \sum_{j=1}^3 t_j\,\sigma_j \otimes \sigma_j\bigr)$, where $\mathbf{t} = (t_1, t_2, t_3) \in \mathbb{R}^3$ and $\sigma_1, \sigma_2, \sigma_3$ denote the Pauli matrices $\sigma_X, \sigma_Y, \sigma_Z$. In the Bell basis $(\lvert\Phi^+\rangle, \lvert\Phi^-\rangle, \lvert\Psi^+\rangle, \lvert\Psi^-\rangle)$, the state $\rho(\mathbf{t})$ diagonalizes into the four linear eigenvalues $\lambda_v = \frac{1 + v \cdot \mathbf{t}}{4}$ indexed by the sign vertices $v_{\Phi^+} = (1, -1, 1)$, $v_{\Phi^-} = (-1, 1, 1)$, $v_{\Psi^+} = (1, 1, -1)$, and $v_{\Psi^-} = (-1, -1, -1)$. Because $\sum_v v = 0$ and $\sum_v v v^T = 4I_3$, these four eigenvalues are barycentric coordinates on the regular tetrahedron $\mathcal{T} := \{\mathbf{t} \in \mathbb{R}^3 \mid \forall v,\; 1 + v \cdot \mathbf{t} \ge 0\}$; the simplex determinant has absolute value $16$, giving Euclidean volume $\operatorname{Vol}(\mathcal{T}) = \frac{8}{3}$.

Taking the partial transpose $\rho(\mathbf{t})^{T_A}$ on the first qubit uses $\sigma_Y^T = -\sigma_Y$ to reflect the coordinates to $(t_1, -t_2, t_3)$ and map the eigenvalue multiset $\{\lambda_v\}$ to $\{\frac{1}{2} - \lambda_v\}$. The eight face inequalities of $\mathcal{T}$ and the reflected tetrahedron $\mathcal{T}^{T_A}$ exhaust all sign choices $\pm t_1 \pm t_2 \pm t_3 \le 1$, so their intersection is precisely the regular octahedron $\mathcal{O} := \{\mathbf{t} \in \mathbb{R}^3 \mid |t_1| + |t_2| + |t_3| \le 1\}$, of volume $8 \cdot \frac{1}{6} = \frac{4}{3}$, or exactly $\frac{1}{2}$ of $\mathcal{T}$. Each axis vertex $\pm e_j$ is an equal mixture of product eigenstates, so convexity together with the two-qubit PPT criterion (A. Peres, *Separability Criterion for Density Matrices*, *Phys. Rev. Lett.* **77**(8), 1996, pp. 1413–1415, Eqs. (3), (6), [10.1103/PhysRevLett.77.1413](https://doi.org/10.1103/PhysRevLett.77.1413); R. Horodecki & M. Horodecki, *Information-theoretic aspects of inseparability of mixed states*, *Phys. Rev. A* **54**(3), 1996, pp. 1838–1843, §§IV–V, [10.1103/PhysRevA.54.1838](https://doi.org/10.1103/PhysRevA.54.1838); M. Horodecki, P. Horodecki & R. Horodecki, *Separability of mixed states: necessary and sufficient conditions*, *Phys. Lett. A* **223**(1–2), 1996, pp. 1–8, Theorem 3, [10.1016/S0375-9601(96)00706-2](https://doi.org/10.1016/S0375-9601%2896%2900706-2)) shows that $\rho(\mathbf{t})$ is separable if and only if $\mathbf{t} \in \mathcal{O}$.

The complement $\mathcal{T} \setminus \mathcal{O}$ splits into four congruent corner tetrahedra cut off by $\lambda_v > \frac{1}{2}$, each homothetic at linear scale $\frac{1}{2}$ to $\mathcal{T}$ and therefore of volume $\frac{1}{3}$. Across $\mathcal{T}$, the least partial-transpose eigenvalue is $\lambda_{\min}(\rho^{T_A}) = \frac{1}{2} - \lambda_{\max}$, so at most one eigenvalue is negative and the negativity equals $\mathcal{N}(\rho) = \max(0, \lambda_{\max} - \frac{1}{2})$. Because the spin flip $\widetilde{\rho} = (\sigma_Y \otimes \sigma_Y)\bar{\rho}(\sigma_Y \otimes \sigma_Y)$ fixes each Bell projector, Wootters' matrix is $R = \sqrt{\sqrt{\rho}\,\widetilde{\rho}\,\sqrt{\rho}} = \rho$ (W. K. Wootters, *Entanglement of Formation of an Arbitrary State of Two Qubits*, *Phys. Rev. Lett.* **80**(10), 1998, pp. 2245–2248, Eqs. (4)–(5), (9)–(10), [10.1103/PhysRevLett.80.2245](https://doi.org/10.1103/PhysRevLett.80.2245)), yielding the exact linear concurrence law $C(\rho) = 2\mathcal{N}(\rho) = \max(0, 2\lambda_{\max} - 1)$.

We next overlay the two-setting spin CHSH test on $\mathcal{T}$ (the operator-algebraic CHSH derivation follows in [§13.3–§13.4](ch13-s03-chsh-commutator-area.md); below, "CHSH-local" always means $S_{\max} \le 2$ for this two-setting spin test, as distinct from general projective local hidden-variable models). By the Horodecki criterion (R. Horodecki, P. Horodecki & M. Horodecki, *Violating Bell inequality by mixed spin-½ states: necessary and sufficient condition*, *Phys. Lett. A* **200**(5), 1995, pp. 340–344, [10.1016/0375-9601(95)00214-N](https://doi.org/10.1016/0375-9601%2895%2900214-N)), the maximal spin CHSH expectation of any two-qubit state is $S_{\max}(\rho) = 2\sqrt{M(\rho)}$, where $M(\rho)$ sums the two largest eigenvalues of $T^T T$; for Bell-diagonal states, letting $t_{(1)}, t_{(2)}$ denote the two coordinates of largest absolute value gives $M(\mathbf{t}) = t_{(1)}^2 + t_{(2)}^2$. Throughout $\mathcal{O}$ we have $M(\mathbf{t}) \le (\sum_{j=1}^3 |t_j|)^2 \le 1$, confining violation strictly to the four entangled corners. In the $\Phi^+$ corner, write $\mathbf{t} = (x, -y, z)$ in the ordered sector $x \ge y \ge z \ge 0$: among the four face bounds, $1 - x - y + z \ge 0$ lies below the other three by $2(x + y)$, $2(x - z)$, and $2(y - z)$, giving the sole active lower bound $z \ge x + y - 1$; violation $x^2 + y^2 > 1$ forces $x + y > 1$, so for each $x \in (1/\sqrt{2}, 1]$ and $y \in (\sqrt{1 - x^2}, x]$, the coordinate $z$ sweeps an interval of length $1 - x$, namely $[x + y - 1, y]$. Since coordinate permutations and paired sign flips preserve both the tetrahedron $\mathcal{T}$ and the CHSH condition, multiplying by $4$ corners and $6$ coordinate permutations yields the closed form:

$$
\begin{aligned}
\lambda_{\Phi^\pm} &= \frac{1 \pm t_1 \mp t_2 + t_3}{4}, \qquad \lambda_{\Psi^\pm} = \frac{1 \pm t_1 \pm t_2 - t_3}{4}, \qquad \lambda_{\min}\bigl(\rho^{T_A}\bigr) = \frac{1}{2} - \lambda_{\max}, \\
C(\rho) &= 2\mathcal{N}(\rho) = \max\bigl(0,\, 2\lambda_{\max} - 1\bigr), \qquad \frac{\operatorname{Vol}(\mathcal{O})}{\operatorname{Vol}(\mathcal{T})} = \frac{4/3}{8/3} = \frac{1}{2}, \\
V_{\mathrm{CHSH}} &= 24 \int_{1/\sqrt{2}}^{1} \int_{\sqrt{1 - x^2}}^{x} (1 - x)\,dy\,dx = 4 + 4\sqrt{2} - 3\pi.
\end{aligned}
$$

Dividing the total violating volume $V_{\mathrm{CHSH}} = 4 + 4\sqrt{2} - 3\pi \approx 0.232076$ (each corner cap has volume $1 + \sqrt{2} - \frac{3\pi}{4} \approx 0.058019$) by $\frac{8}{3}$ splits $\mathcal{T}$ into three exact Euclidean fractions: $\frac{1}{2}$ ($0.500000$) separable, $\frac{9\pi}{8} - 1 - \frac{3\sqrt{2}}{2} \approx 0.412971$ entangled yet CHSH-local, and $\frac{3}{2} + \frac{3\sqrt{2}}{2} - \frac{9\pi}{8} \approx 0.087029$ CHSH-violating—so over four-fifths of the entangled Bell-diagonal volume satisfies every spin CHSH inequality.

The volume fraction above is the upper tail at the classical threshold. Raising the threshold keeps the same four corners and moves the circular boundary inside each ordered sector.

::: {.theorem #thm-bell-diagonal-chsh-tetrahedron-tail title="The Upper Tail of the Bell-Diagonal CHSH Score" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/TetrahedronTail.volumeTail_exact D5/S3/Quantum/Entanglement/BellDiagonalCHSH/TetrahedronTail.volumeTail_cubic_limit"}
Give $\mathcal T$ normalized three-dimensional Euclidean volume and put $X=S_{\max}/2$. For $1\le b\le\sqrt2$, write $F(b)=\Pr(X>b)$ and $q=\sqrt{b^2-1}$. Then
$$
\begin{aligned}
F(b)
&=9\int_{b/\sqrt2}^{1}(1-x)\bigl(x-\sqrt{b^2-x^2}\bigr)\,dx\\
&=\frac32+\frac{3b^3}{\sqrt2}
-\frac32(2b^2+1)q
-\frac92 b^2\left(\arcsin\frac1b-\frac\pi4\right).
\end{aligned}
$$
Thus $F(1)=\frac32+\frac{3\sqrt2}{2}-\frac{9\pi}{8}$ and $F(\sqrt2)=0$. The upper tail vanishes cubically at the Tsirelson endpoint.
$$
\lim_{b\uparrow\sqrt2}\frac{F(b)}{(2-b^2)^3}=\frac3{64}.
$$
Equivalently, a positive score tolerance $d$ gives $\Pr(2\sqrt2-S_{\max}<d)\sim\frac{3\sqrt2}{32}d^3$ as $d\downarrow0$.
:::

::: {.proof #pf-bell-diagonal-chsh-tetrahedron-tail}
On the ordered sector from above, the strict condition $x^2+y^2>b^2\ge1$ still forces $x+y>1$. The face $z=x+y-1$ and the ordering plane $z=y$ give a vertical length of $1-x$. At fixed $x$ the admissible $y$ interval runs from the circle at $\sqrt{b^2-x^2}$ to the line $y=x$. It has positive length for $b/\sqrt2<x\le1$. The $24$ sectors meet along sets of volume zero. Dividing by the total volume $8/3$ gives the factor $9$. The semicircle antiderivative and the substitution $u=b^2-x^2$ evaluate the two square-root terms.

For the endpoint put $a=b/\sqrt2$ and $s=\sqrt{b^2-x^2}$. On $[a,1]$ one has $x-s=2(x-a)(x+a)/(x+s)$. The ratio $(x+a)/(x+s)$ lies between $1$ and $(1+a)/(a+\sqrt{b^2-1})$, whose limit is $1$. Since $\int_a^1(1-x)(x-a)\,dx=(1-a)^3/6$, this gives $F(b)\sim3(1-a)^3$. Now $2-b^2=2(1-a)(1+a)$. The equivalent score-tolerance formula uses $b=\sqrt2-d/2$.

The full proof is checked by the Lean kernel.
:::

At the lower end of the score distribution, the sublevel solid is the intersection of three orthogonal cylinders. It touches the tetrahedron at four face centers. The faces cut off positive volume as soon as the radius exceeds this threshold.

::: {.theorem #thm-bell-diagonal-chsh-first-clipping title="First contact with the Bell tetrahedron" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/FirstClipping.cylinderSolid_subset_tetrahedron_iff D5/S3/Quantum/Entanglement/BellDiagonalCHSH/FirstClipping.volumeCDF_eq_uncut_sub_loss D5/S3/Quantum/Entanglement/BellDiagonalCHSH/FirstClipping.volumeCDF_through_contact D5/S3/Quantum/Entanglement/BellDiagonalCHSH/FirstClipping.clippingLoss_exact D5/S3/Quantum/Entanglement/BellDiagonalCHSH/FirstClipping.clippingLoss_cubic_limit"}
Give the Bell-diagonal tetrahedron $\mathcal T$ normalized Euclidean volume. Put $X=S_{\max}/2$, $G(b)=\Pr(X\le b)$, and $b_0=\sqrt2/3$. The unrestricted sublevel solid $C_b=\{\boldsymbol t\in\mathbb R^3:t_i^2+t_j^2\le b^2\text{ for }i<j\}$ is contained in $\mathcal T$ exactly when $b\le b_0$ for nonnegative $b$. For nonnegative $b$, the cumulative law is exactly the uncut cubic if and only if $b\le b_0$.
$$
G(b)=3(2-\sqrt2)b^3.
$$
The volume $D(b)$ of $C_b\setminus\mathcal T$, divided by $8/3$, equals $3(2-\sqrt2)b^3-G(b)$ for every $b\ge0$. Put $c=b/\sqrt2$ and $\delta=3c-1$. For $b_0\le b\le1$, let $u_b=(1+2\sqrt{5b^2-1})/5$. Then
$$
D(b)=\frac{\delta^3}{4}+9\int_c^{u_b}\left(\sqrt{b^2-x^2}-\frac{1-x}{2}\right)^2dx.
$$
As $b\downarrow b_0$ from above, $D(b)/\delta^3\to1$.
:::

::: {.proof #pf-bell-diagonal-chsh-first-clipping}
Adding the three cylinder inequalities bounds the Euclidean radius by $\sqrt{3/2}\,b$. Each face functional reaches its maximum $3c$ at the corresponding signed diagonal. Split the solid into the cube $[-c,c]^3$ and six regions where a single signed coordinate exceeds $c$. The transverse sections in those regions are squares, giving unrestricted volume $8(2-\sqrt2)b^3$. Above contact, choose $r$ with $1/3<r<c$. A small open ball around $(r,r,r)$ remains in the solid and lies beyond a tetrahedron face, so the lost volume is strictly positive.

For $b\le1$ the four exterior caps are disjoint. Each clips a simplex from the cube and triangular sections from three adjacent regions. The simplex term contributes $\delta^3/4$ after normalization. For a triangular section at $x=c+h$, the unsquared height in the integral is $(\delta-h)/2$ minus a nonnegative correction bounded by a constant times $h^2$ near contact. The squared positive height is bounded above by the square of the linear height on $0\le h\le\delta$. For small positive $\delta$, shifting the end of this linear profile to $\delta-16\delta^2$ gives a lower bound on the square. The two normalized integrals squeeze the protrusion term between $3(\delta-16\delta^2)^3/4$ and $3\delta^3/4$. At $b=1$ the cumulative law meets the upper-tail formula by complementation.

The full proof is checked by the Lean kernel.
:::

Sampling within the separable octahedron resolves the distribution of CHSH scores below the classical threshold. With normalized Euclidean volume, let $G_{\mathcal O}(b)=\Pr(X\le b\mid\boldsymbol t\in\mathcal O)$, where $X=S_{\max}/2$.

::: {.theorem #thm-separable-bell-octahedron-chsh-distribution title="The CHSH score distribution within the separable Bell octahedron" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Octahedron.volume_octahedron D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Octahedron.octahedronCDF_outside D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Octahedron.adjacentVolume_exact D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Octahedron.octahedronCDF_balance D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Octahedron.octahedronCDF_cubic_limit"}
The octahedron $\mathcal O=\{\boldsymbol t:\sum_i|t_i|\le1\}$ has volume $4/3$. For real thresholds, $G_{\mathcal O}(b)=0$ exactly when $b\le0$, and $G_{\mathcal O}(b)=1$ exactly when $b\ge1$. For $0\le b\le1$, let $\beta=1/\sqrt2$ and let $D_{\mathcal T}(b)$ be the normalized volume loss in the preceding tetrahedral law. Then
$$
G_{\mathcal O}(b)=6(2-\sqrt2)b^3-4D_{\mathcal T}(b)+9B(b).
$$
Here $B(b)$ is the volume common to one pair of adjacent exterior caps inside the cylinder intersection with parameter $b$. The cylinder bounds depend on $b^2$. For every real $b$, $B(b)>0$ exactly when $|b|>\beta$, and $B(b)=0$ exactly when $|b|\le\beta$. For $\beta\le b\le1$,
$$
B(b)=4\int_\beta^b(\sqrt2\,u-1)\sqrt{b^2-u^2}\,du.
$$
As $b$ tends to $1$ from below, $\bigl(1-G_{\mathcal O}(b)\bigr)/(1-b)^3\to3$.
:::

::: {.proof #pf-separable-bell-octahedron-chsh-distribution}
The octahedron is the intersection of the physical tetrahedron and its central reflection. Each tetrahedron has four faces. For $0\le b\le1$, the strict exterior caps from a single tetrahedron are disjoint, so at most two caps contain any given point. The twelve adjacent pairs from the two tetrahedra have equal volume and start to overlap for $b>1/\sqrt2$. Across $z=0$, the overlap requires $x+y>1+|z|$. In the coordinate $u=(x+y)/\sqrt2$, its sections for $\beta<u<b$ are rectangles of side lengths $2\sqrt{b^2-u^2}$ and $2(\sqrt2\,u-1)$. Here $x,y\le1$ and the overlap inequality gives $|z|<\min(x,y)$, so the other two cylinder bounds follow from $x^2+y^2\le b^2$. Inclusion–exclusion subtracts both tetrahedral losses and adds back the twelve overlaps. The tetrahedron has twice the volume of the octahedron, so the two losses contribute $4D_{\mathcal T}(b)$ after normalization. The twelve overlaps contribute $12B(b)/(4/3)=9B(b)$. By [@thm-bell-diagonal-chsh-first-clipping], the tetrahedral loss first becomes positive above $\sqrt2/3$. The overlap correction enters above $\beta$. For $\beta<b\le1$, the integrand is positive in the interior of the integration interval. Larger radii include the unit-radius overlap. Evenness gives the criterion for all real $b$.

The score is nonnegative and vanishes only at the origin, a set of zero volume. Each pair norm is at most $|x|+|y|+|z|$, which is at most $1$ on $\mathcal O$. For $b>0$, a small ball about the origin gives the sublevel positive volume. For $b<1$, an interior point on an axis has score above $b$ with a neighborhood of positive volume still above the threshold.

For $7/8\le b<1$, having a largest coordinate magnitude above $b$ implies $X>b$, which in turn forces that magnitude above $b-4(1-b)^2$. Indeed, if the largest magnitude is $a$, the runner-up is at most $1-a$. The inequality $X^2\le a^2+(1-a)^2$ and $X\le\sqrt2\,a$ give $a>1/2$ and $2a(1-a)<1-b^2$, hence $1-a<2(1-b)$. Since $b>a$ implies $b+a>1$ in this range, $X>b$ then gives $b-a<(1-a)^2/(b+a)<4(1-b)^2$. The case $a\ge b$ already satisfies the lower bound. The six axial caps have diamond sections. Integrating their areas gives probability $3(1-s)^3$ that the largest magnitude exceeds $s$, for $1/2\le s\le1$. The two thresholds squeeze the score tail to the stated limit.

The full proof is checked by the Lean kernel.
:::

Along the main diagonal $\mathbf{t} = (-p, -p, -p)$, the Werner family $\rho_W(p) = (1 - p)\frac{I_4}{4} + p\lvert\Psi^-\rangle\langle\Psi^-\rvert$ (R. F. Werner, *Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model*, *Phys. Rev. A* **40**(8), 1989, pp. 4277–4281, [10.1103/PhysRevA.40.4277](https://doi.org/10.1103/PhysRevA.40.4277); and Peres 1996, Eqs. (7)–(8)) condenses this layering into a one-dimensional slice. This family is physical on $[-\frac{1}{3}, 1]$ and separable on $[-\frac{1}{3}, \frac{1}{3}]$; since $M(\rho_W(p)) = 2p^2$, CHSH violation occurs exactly when $p > \frac{1}{\sqrt{2}} \approx 0.707107$, leaving a gap of width $\frac{1}{\sqrt{2}} - \frac{1}{3} \approx 0.373773$ on the entangled CHSH-local interval $(\frac{1}{3}, \frac{1}{\sqrt{2}}]$.

Pure integer comparisons $2 \cdot 7^2 = 98 < 100 = 10^2$ and $2 \cdot 5^2 = 50 > 49 = 7^2$ bracket this threshold between $p = \frac{7}{10}$ ($M = \frac{49}{50}$, $S_{\max} = \frac{7\sqrt{2}}{5} \approx 1.979899 < 2$, yet $C = \frac{11}{20}$) and $p = \frac{5}{7}$ ($M = \frac{50}{49}$, $S_{\max} = \frac{10\sqrt{2}}{7} \approx 2.020305 > 2$). The table below pairs the continuum fractions (rounded to six decimal places) with finite integer-grid censuses at denominators $N = 12, 24$ (boundaries assigned to the non-strict regions):

| Region | Continuum fraction | Rounded | $N = 12$ (of $5225$) | $N = 24$ (of $39249$) |
| :----------------------- | :-------------------- | -------------: | -----------------: | ---------------------: |
| Separable ($\mathcal{O}$) | $\frac{1}{2}$ | $0.500000$ | $2625$ | $19649$ |
| Entangled ($S_{\max} \le 2$) | $\frac{9\pi}{8} - 1 - \frac{3\sqrt{2}}{2}$ | $0.412971$ | $1900$ | $15416$ |
| Violating ($S_{\max} > 2$) | $\frac{3}{2} + \frac{3\sqrt{2}}{2} - \frac{9\pi}{8}$ | $0.087029$ | $700$ | $4184$ |

The Horodecki criterion gives $\beta$ as the square root of the sum of the two largest squared correlations. The theorem evaluates that spectral score on the Bell-diagonal slice.

::: {.theorem #thm-bell-diagonal-chsh-slice-distribution title="The Fixed-Concurrence Distribution of the Bell-Diagonal CHSH Score" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/CornerTransport.signed_slice_iff D5/S3/Quantum/Entanglement/BellDiagonalCHSH/CornerTransport.cdf_eq_intrinsic D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Distribution.cdf_exact"}
**CHSH at fixed concurrence.** Fix $0<c<1$ and choose one Bell corner. In the $\Phi^+$ corner write $\mathbf t=(x,-y,z)$. The distinguished Bell weight is $(1+c)/2$ and the remaining three weights are $(x-c)/2$, $(y-c)/2$, and $(z-c)/2$, up to their order. The level slice is the triangle $x,y,z\ge c$, $x+y+z=1+2c$. Give it normalized Euclidean area. Write $\beta=S_{\max}/2$ for the optimal spin CHSH score divided by two.

Put $A=\sqrt{2}(1+2c)/3$, $B=(1+c)/\sqrt{2}$, and $U=\sqrt{1+c^2}$. The fraction with $\beta\le R$ is zero for $R\le A$ and one for $R\ge U$. For $A<R<U$, set $k=(9A+\sqrt{10R^2-9A^2})/10$, $m=\min(B,R)$, and

$$
J_R(u)=\tfrac12\left(u\sqrt{R^2-u^2}+R^2\arcsin(u/R)\right).
$$

The fraction is

$$
\frac{12}{(1-c)^2}\left(\frac32(k-A)^2+J_R(m)-J_R(k)\right).
$$
:::

To obtain the area, divide the slice into the six coordinate orders. Their boundary ties have zero area. In the sector $x\ge y\ge z$, use $u=(x+y)/\sqrt2$ and $v=(x-y)/\sqrt2$. The sector becomes the triangle $A\le u\le B$, $0\le v\le3(u-A)$, and $\beta^2=u^2+v^2$. The cap $\beta\le R$ cuts out the part inside a disk. Its vertical height follows the straight side from $A$ to $k$ and the circular arc from $k$ to $m$. The projected sector area is $(1-c)^2/12$. The common factor from projection to induced area cancels in the ratio.

::: {.theorem #thm-bell-diagonal-chsh-slice-violation title="Growth and Endpoint Limits of the CHSH-Violating Area Fraction" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Violation.violation_strictMono D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Violation.violation_saturated D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Violation.threshold_sublevel D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Violation.violation_half D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Endpoints.violation_quartic_limit D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Endpoints.violation_saturation_limit"}
Let $P(c)$ be the fraction with $\beta>1$. It increases strictly up to $c_*=(3/\sqrt{2}-1)/2$, where the remaining nonviolating state is the centroid, a set of zero area. At small positive concurrence, $P(c)\sim 3c^4/4$. As $c$ approaches $c_*$ from below, $1-P(c)\sim16(c_*-c)^2/(1-c_*)^2$. The fraction is $1$ for $c_*\le c<1$. At $c=1/2$ it is exactly $21/5-24\arctan(1/7)$.
:::

The book's total violating volume follows by integrating $4(1-c)^2P(c)$ over the positive concurrence levels. The weight comes from the area of each slice times the spacing of its plane and the four congruent corners.

::: {.theorem #thm-bell-diagonal-chsh-slice-second-moment title="Mean of the squared half-score at fixed concurrence" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/Moment.score_second_moment"}
Let $0\le c<1$. Set $D_c=\{(x,y):x,y,z\ge c,\ z=1+2c-x-y\}$ and $Q(x,y,z)=\max(x^2+y^2,y^2+z^2,z^2+x^2)$. Then
$$
\frac{\displaystyle\int_{D_c}Q(x,y,1+2c-x-y)\,dx\,dy}{\operatorname{area}(D_c)}=\frac{19c^2+22c+13}{27}.
$$
:::

::: {.proof #pf-bell-diagonal-chsh-slice-second-moment}
In the projected triangle put $t=1-c$ and write the three coordinates as $c+u_i$, where $u_i\ge0$ and $\sum_i u_i=t$. Let $m=\min_i u_i$. The squared score is the sum of the three squares minus $(c+m)^2$. Requiring $u_1>s$ leaves a translated triangle of scale $t-s$. Requiring $m>s$ leaves one of scale $t-3s$. Their area fractions are $(1-s/t)^2$ and $(1-3s/t)^2$ up to their respective support endpoints. Integrating these tails gives $\mathbb E[u_1^2]=t^2/6$, $\mathbb E[m]=t/9$ and $\mathbb E[m^2]=t^2/54$. By symmetry $\mathbb E[u_1]=t/3$. Substitution yields $2c^2+(16/9)ct+(13/27)t^2$, which is the stated polynomial. The Lean proof integrates the squared radius over one of the six ordered sectors.

The full proof is checked by the Lean kernel.
:::

**Direct derivation.** For $0<c<1$, the four corner triangles have equal area, and coordinate reflections preserve $Q$. In each triangle intrinsic area is $\sqrt3$ times projected area. The factor cancels when we normalize. Thus for Bell-diagonal states of concurrence $c$ sampled uniformly by intrinsic area, $\mathbb E[(S_{\max}/2)^2\mid C=c]$ equals the displayed ratio. Setting $c=0$ gives the mean $13/27$ on a limiting triangular face. Under uniform volume on the Bell tetrahedron, the event $C=0$ is the separable octahedron, so its conditional measure is the octahedron's normalized volume. Taking $c\uparrow1$ in the polynomial gives the limit $2$. The triangular side length is proportional to $1-c$, so the slice contracts to the four Bell vertices, each with squared half-score $2$.

The same projected coordinates also give the mean squared half-score under uniform volume sampling.

::: {.theorem #thm-bell-diagonal-chsh-volume-second-moments title="Volume means of the squared CHSH half-score for Bell-diagonal states" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/VolumeMoment.octahedron_score_second_moment D5/S3/Quantum/Entanglement/BellDiagonalCHSH/VolumeMoment.tetrahedron_score_second_moment"}
Let $Q$ be the squared CHSH half-score defined above. Three-dimensional Lebesgue volume in Bell-diagonal correlation coordinates gives
$$
\frac{\displaystyle\int_{\mathcal O}Q\,dV}{\operatorname{vol}(\mathcal O)}=\frac{13}{45},
\qquad
\frac{\displaystyle\int_{\mathcal T}Q\,dV}{\operatorname{vol}(\mathcal T)}=\frac{47}{90}.
$$
:::

::: {.proof #pf-bell-diagonal-chsh-volume-second-moments}
In one nonnegative octant of the separable octahedron let $s=x+y+z$. The map $(s,x,y)\mapsto(x,y,s-x-y)$ has determinant $1$. At fixed $s$ the projected triangle is the zero-concurrence chart dilated by $s$. Its area and $Q$ each contribute a factor $s^2$, so its score integral is $(13/54)s^4$. Integrating over $0\le s\le1$ gives $13/270$. Reflections identify the eight octants and give the octahedron integral $52/135$.

The tetrahedron also has four positive-concurrence corners. In each corner $s=1+2c$. Multiply $ds=2\,dc$ by the projected area $(1-c)^2/2$ and the area mean in [@thm-bell-diagonal-chsh-slice-second-moment]. Integrating over $0<c<1$ gives a contribution of $34/135$ per corner. Adding the separable region gives $188/135$ for the whole tetrahedron. Dividing by the corresponding volumes $4/3$ and $8/3$ yields the two means.

The full proof is checked by the Lean kernel.
:::

Uniform volume also lets us ask how the score changes after imposing a concurrence threshold. Write $A_a=\{t\in\mathcal T:C(t)>a\}$ and let $V$ denote three-dimensional Lebesgue volume in the correlation coordinates.

::: {.theorem #thm-bell-diagonal-chsh-concurrence-tail title="Concurrence tail volume and conditional squared CHSH half-score" lean="D5/S3/Quantum/Entanglement/BellDiagonalCHSH/ConcurrenceTail.concurrenceTail_volume_normalized D5/S3/Quantum/Entanglement/BellDiagonalCHSH/ConcurrenceTail.concurrenceTail_score_second_moment"}
Sample uniformly by volume from the Bell tetrahedron. For every real threshold $a$,
$$
\frac{V(A_a)}{V(\mathcal T)}=\begin{cases}
1 & a<0,\\
(1-a)^3/2 & 0\le a<1,\\
0 & a\ge1 .
\end{cases}
$$
For $a<1$ the event has positive volume and
$$
\frac{\displaystyle\int_{A_a} Q\,dV}{V(A_a)}
=\begin{cases}
47/90 & a<0,\\
(19a^2+37a+34)/45 & 0\le a<1 .
\end{cases}
$$
:::

::: {.proof #pf-bell-diagonal-chsh-concurrence-tail}
For $0\le a<1$, the inequality $C>a$ holds exactly when a Bell weight exceeds $(1+a)/2$. The four weights sum to $1$, so the four caps are disjoint. In each cap the reflected section coordinates are $(x,y,1+2c-x-y)$, where $c=C$. The projected area $(1-c)^2/2$ and the absolute Jacobian $2$ give the per-cap volume element $(1-c)^2\,dc$. Integrating over $a<c<1$ gives volume $(1-a)^3/3$ per cap. Weight the same volume element by the slice mean in [@thm-bell-diagonal-chsh-slice-second-moment] to obtain the squared half-score integral $(1-a)^3(19a^2+37a+34)/135$ per cap. The four equal contributions cancel when forming the conditional mean.

A negative threshold keeps the entire tetrahedron and gives the ambient mean in [@thm-bell-diagonal-chsh-volume-second-moments]. Concurrence is at most $1$, so the event is empty for $a\ge1$. The full proof is checked by the Lean kernel.
:::

At $a=0$, the strict cut removes the entire separable octahedron and leaves half the total volume. The mean squared half-score jumps from $47/90$ to $34/45$. As $a$ approaches $1$ from below, the conditional mean tends to $2$. At and above $1$ the conditioning volume is zero and the conditional mean is undefined.

### 13.2.1.2 Pure-State Pythagorean Lock and Rational Families {#sec-ch13-2-1-2-pure-state-pythagorean-lock}

Turn now to an arbitrary normalized two-qubit pure state $\lvert\psi\rangle = \sum_{i,j=0}^1 c_{ij}\lvert ij\rangle$, arranged as the $2 \times 2$ amplitude matrix $A = (c_{ij})$ with $\|A\|_F^2 = 1$. Summing over the second or first index gives the reduced marginals $\rho_A = A A^*$ and $\rho_B = A^T \overline{A}$: both have trace $1$ and determinant $|\det A|^2$, hence the same two-point spectrum $\frac{1 \pm \sqrt{1 - C^2}}{2}$, where $C(\psi) := 2|\det A| = 2|c_{00}c_{11} - c_{01}c_{10}| \in [0, 1]$ is the pure-state concurrence (Wootters 1998, Eq. (7)). Comparing with the single-qubit Bloch determinant $\det\rho_A = \frac{1 - \|\vv{r}\|^2}{4}$ shows that both local Bloch lengths coincide and satisfy the exact Pythagorean lock $\|\vv{r}\|^2 + C(\psi)^2 = 1$; combining this with the Pauli orthogonality identity $4\Tr(\rho^2) = 1 + \|\vv{r}\|^2 + \|\vv{s}\|^2 + \|T\|_F^2 = 4$ locks the squared Frobenius norm of the correlation sector to $\|T\|_F^2 = 1 + 2C(\psi)^2$.

This conservation law also explains the sharp contrast between pure and mixed states under CHSH tests. Applying the singular value decomposition of $A$, local unitaries take $\lvert\psi\rangle$ to $u\lvert 00\rangle + v\lvert 11\rangle$ ($u, v \ge 0$, $u^2 + v^2 = 1$, $C = 2uv$), whose correlation tensor is diagonal, $\operatorname{diag}(C, -C, 1)$. Since local unitaries induce real orthogonal rotations on Pauli coordinates and preserve singular values, every two-qubit pure state has correlation tensor $T$ with singular values $(1, C, C)$ and $T^T T$ eigenvalues $(1, C^2, C^2)$, giving $S_{\max}(\psi) = 2\sqrt{1 + C(\psi)^2}$—the exact form of Gisin's theorem (N. Gisin, *Bell's inequality holds for all non-product states*, *Phys. Lett. A* **154**(5–6), 1991, pp. 201–202, [10.1016/0375-9601(91)90805-I](https://doi.org/10.1016/0375-9601%2891%2990805-I)): every entangled two-qubit pure state ($C > 0$) violates CHSH. At the same time, the second boundary of [@lemma-bell-mixed-marginal] becomes transparent: for mixed states, a positive purity deficit $1 - \Tr(\rho^2) = \frac{3 - (\|\vv{r}\|^2 + \|\vv{s}\|^2 + \|T\|_F^2)}{4} > 0$ breaks the total-budget-$3$ lock, permitting $\vv{r} = \vv{s} = \vv{0}$ without entanglement.

$$
\begin{aligned}
\|\vv{r}\|^2 &= \|\vv{s}\|^2 = 1 - C(\psi)^2, \qquad \|\vv{r}\|^2 + C(\psi)^2 = 1, \qquad \|T\|_F^2 = 1 + 2C(\psi)^2, \\
\|\vv{r}\|^2 &+ \|\vv{s}\|^2 + \|T\|_F^2 = 3, \qquad S_{\max}(\psi) = 2\sqrt{1 + C(\psi)^2}.
\end{aligned}
$$

Choosing nonzero integer pairs $(a, b)$ and setting $d := a^2 + b^2 > 0$ defines the rational pure-state family $\lvert\psi_{a,b}\rangle$. Its scaled density $d\,\rho_{a,b}$ is nonzero only on the $(00, 11)$ principal block $\bigl(\begin{smallmatrix} a^2 & ab \\ ab & b^2 \end{smallmatrix}\bigr)$, and partial transposition (PT) shifts the $ab$ entries to the $(01, 10)$ block. Consequently, the density entries, common Bloch length $\|\vv{r}\|$, concurrence $C$, correlation norm squared $\|T\|_F^2$, PT spectrum, and $S_{\max}^2$ are all exact rationals (with $\|\vv{r}\|$ and $C$ forming Pythagorean-triple ratios, while $S_{\max}$ itself is generally irrational):

$$
\begin{aligned}
\lvert\psi_{a,b}\rangle &:= \frac{a\lvert 00\rangle + b\lvert 11\rangle}{\sqrt{d}}, \qquad \|\vv{r}\| = \frac{|a^2 - b^2|}{d}, \qquad C = \frac{2|ab|}{d} \qquad (d := a^2 + b^2 > 0), \\
\operatorname{spec}\bigl(\rho_{a,b}^{T_A}\bigr) &= \left(\frac{a^2}{d},\; \frac{b^2}{d},\; +\frac{ab}{d},\; -\frac{ab}{d}\right), \qquad S_{\max}^2 = 4\bigl(1 + C^2\bigr).
\end{aligned}
$$

The table below lists five integer witnesses, where for $(2, 1)$, $(3, 2)$, $(4, 3)$, and $(1, 1)$ the values of $S_{\max}$ rounded to six decimal places are $2.561250$, $2.721816$, $2.772436$, and $2.828427$:

| $(a, b)$ | Common $\|\vv{r}\|$ | Concurrence $C$ | $\|T\|_F^2$ | PT spectrum | $S_{\max}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(1, 0)$ | $1$ | $0$ | $1$ | $1, 0, 0, 0$ | $2$ |
| $(2, 1)$ | $3/5$ | $4/5$ | $57/25$ | $4/5, 1/5, \pm 2/5$ | $2\sqrt{41}/5$ |
| $(3, 2)$ | $5/13$ | $12/13$ | $457/169$ | $9/13, 4/13, \pm 6/13$ | $2\sqrt{313}/13$ |
| $(4, 3)$ | $7/25$ | $24/25$ | $1777/625$ | $16/25, 9/25, \pm 12/25$ | $2\sqrt{1201}/25$ |
| $(1, 1)$ | $0$ | $1$ | $3$ | $1/2, 1/2, \pm 1/2$ | $2\sqrt{2}$ |

### 13.2.1.3 Partial-Transpose Rank Branches and Hypothesis Sharpness {#sec-ch13-2-1-3-partial-transpose-rank-witnesses}

Return now to [@thm-partial-transpose-rank-saturation] and inspect the rank mechanics of two-term tensor sums through finite integer and Gaussian-integer matrix witnesses. Write the two-term sum, its ordinary first-factor partial transpose, and the vertical and horizontal block ranks on both factors as:

$$
\begin{aligned}
S &:= A_1 \otimes_{\mathrm{K}} B_1 + A_2 \otimes_{\mathrm{K}} B_2, \qquad S^{T_1} := A_1^T \otimes_{\mathrm{K}} B_1 + A_2^T \otimes_{\mathrm{K}} B_2, \\
(v_A, h_A) &:= \bigl(\operatorname{vRank}(A_1, A_2),\, \operatorname{hRank}(A_1, A_2)\bigr), \qquad (v_B, h_B) := \bigl(\operatorname{vRank}(B_1, B_2),\, \operatorname{hRank}(B_1, B_2)\bigr).
\end{aligned}
$$

The one-sided formulas in the upstream proof show that when $v_B = 2h_B$, we have $\operatorname{rank} S = h_A h_B$ and $\operatorname{rank} S^{T_1} = v_A h_B$; dually, when $h_B = 2v_B$, they equal $v_A v_B$ and $h_A v_B$. Thus matching H branches ($h = 2v$) double rank not only on $2 \times 1$ columns ($1 \to 2$) but also at higher rank on stacked $4 \times 2$ identity blocks $A_1 = B_1 = \binom{I_2}{0_2}$, $A_2 = B_2 = \binom{0_2}{I_2}$ ($4 \to 8$); matching V branches ($v = 2h$) double rank on $1 \times 2$ rows ($1 \to 2$); and opposing H/V branches ($2 \times 1$ columns against $1 \times 2$ rows) halve the rank from $2$ to $1$.

Each remaining hypothesis of [@thm-partial-transpose-rank-saturation] is likewise sharp. First, if either pair is linearly dependent, the sum collapses to one Kronecker product whose rank is preserved by ordinary partial transpose; the four nonzero dependent factors $A_1 = \binom{2}{0}$, $A_2 = \binom{1}{0}$, $B_1 = \binom{1}{0}$, and $B_2 = \binom{-2}{0}$ yield $S = S^{T_1} = 0$, making $0 = 2 \cdot 0$ hold while both pairs have $(v, h) = (1, 1)$ and falsify both classification branches. Second, the two-term restriction cannot be relaxed: for any $k \ge 1$, the sum $\sum_{j=1}^k e_j \otimes_{\mathrm{K}} e_j$ ($e_j \in \mathbb{C}^{k \times 1}$) has rank $1$ while its partial transpose is the rank-$k$ identity $I_k$ (for instance, $k = 3$ gives $1 \to 3$), and the four-term Bell density expansion $2\rho_{\Phi^+} = \sum_{i,j=0}^1 E_{ij} \otimes_{\mathrm{K}} E_{ij}$ jumps from rank $1$ to the rank-$4$ swap matrix.

Third, the first factor must undergo ordinary transposition $A_i^T$ rather than conjugate transposition $A_i^*$. On the $\mathbb{C}$-linearly independent $2 \times 2$ Gaussian-integer diagonal matrices $A_1 = I_2$, $A_2 = \operatorname{diag}(i, 2i)$, $B_1 = \operatorname{diag}(1, 2)$, and $B_2 = i I_2$, ordinary partial transpose gives $\operatorname{diag}(0, 1, -1, 0)$ of rank $2$, whereas conjugate partial transpose gives $\operatorname{diag}(2, 3, 3, 4)$ of rank $4$ (the sparse choice $A_1 = B_1 = I_2$, $A_2 = B_2 = \operatorname{diag}(i, 0)$ already separates ranks $3$ and $4$). Moreover, $2 \times 2$ is minimal: if either independent pair consists of column vectors or row covectors, an invertible basis change sends it to the first two standard columns or rows, reducing the transformed rank to the horizontal or vertical block rank of the other pair, which is invariant under entrywise conjugation; scalar pairs cannot be linearly independent. The table below collects seven finite witnesses (writing $e_1 = \binom{1}{0}$ and $e_2 = \binom{0}{1}$):

| Matrix witness | $(v_A, h_A)$ | $(v_B, h_B)$ | $\operatorname{rank} S \to \operatorname{rank} S^{T_1}$ | Conj. PT rank |
| :----------------------------------------- | :---------: | :---------: | :-----------------: | :---------------: |
| H minimal columns ($e_1, e_2$) | $(1, 2)$ | $(1, 2)$ | $1 \to 2$ | $2$ |
| H stacked blocks ($4 \times 2$) | $(2, 4)$ | $(2, 4)$ | $4 \to 8$ | $8$ |
| V minimal rows ($e_1^T, e_2^T$) | $(2, 1)$ | $(2, 1)$ | $1 \to 2$ | $2$ |
| H/V mismatch (columns, rows) | $(1, 2)$ | $(2, 1)$ | $2 \to 1$ | $1$ |
| Dependent zero sum ($2e_1, e_1$; $e_1, -2e_1$) | $(1, 1)$ | $(1, 1)$ | $0 \to 0$ | $0$ |
| Complex sparse ($I_2, \operatorname{diag}(i, 0)$) | $(2, 2)$ | $(2, 2)$ | $3 \to 3$ | $4$ |
| Rank doubles ($I_2, \operatorname{diag}(i, 2i)$) | $(2, 2)$ | $(2, 2)$ | $2 \to 2$ | $4$ |

### 13.2.1.4 Eight-State Comparison and Bridge to CHSH {#sec-ch13-2-1-4-eight-state-comparison-and-chsh-bridge}

Writing $\rho_{\mathrm{cl}} := \mathrm{classicalCorrelatedDensity} = \frac{1}{4}(I_4 + \sigma_Z \otimes \sigma_Z)$ for the classical mixture of [@thm-local-correlation-sectors], placing all of these measures in one eight-state table separates central marginals, partial-transpose rank changes, entanglement, and CHSH violation cleanly. Every row satisfies $\|\vv{r}\| = \|\vv{s}\|$ and $\mathcal{N} = C/2$: the octahedron-face Werner state $\rho_W(1/3)$ has full rank $4$ yet drops to rank $3$ under partial transpose while remaining separable ($S_{\max} = \frac{2\sqrt{2}}{3} \approx 0.942809$); the entangled Werner states $\rho_W(1/2)$ ($S_{\max} = \sqrt{2} \approx 1.414214$) and $\rho_W(7/10)$ ($S_{\max} = \frac{7\sqrt{2}}{5} \approx 1.979899$) acquire a negative partial-transpose eigenvalue and keep rank $4 \to 4$ without crossing the classical CHSH bound $2$; in this table only the two rows $\lvert\psi_{2,1}\rangle$ and $\lvert\Phi^+\rangle$ exhibit both the $1 \to 4$ rank jump and $S_{\max} > 2$:

| State | $\|\vv{r}\|$ | $\Tr\rho^2$ | $\|T\|_F^2$ | $C$ | $\lambda_{\min}(\rho^{T_A})$ | Rank | $S_{\max}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\lvert 00\rangle$ | $1$ | $1$ | $1$ | $0$ | $0$ | $1 \to 1$ | $2$ |
| $\rho_{\mathrm{cl}}$ | $0$ | $1/2$ | $1$ | $0$ | $0$ | $2 \to 2$ | $2$ |
| $I_4/4$ | $0$ | $1/4$ | $0$ | $0$ | $1/4$ | $4 \to 4$ | $0$ |
| $\rho_W(1/3)$ | $0$ | $1/3$ | $1/3$ | $0$ | $0$ | $4 \to 3$ | $2\sqrt{2}/3$ |
| $\rho_W(1/2)$ | $0$ | $7/16$ | $3/4$ | $1/4$ | $-1/8$ | $4 \to 4$ | $\sqrt{2}$ |
| $\rho_W(7/10)$ | $0$ | $247/400$ | $147/100$ | $11/20$ | $-11/40$ | $4 \to 4$ | $7\sqrt{2}/5$ |
| $\lvert\psi_{2,1}\rangle$ | $3/5$ | $1$ | $57/25$ | $4/5$ | $-2/5$ | $1 \to 4$ | $2\sqrt{41}/5$ |
| $\lvert\Phi^+\rangle$ | $0$ | $1$ | $3$ | $1$ | $-1/2$ | $1 \to 4$ | $2\sqrt{2}$ |

**Evidence boundary.** The evidence for the whole-volume CHSH tail and its endpoint limit is recorded in [@thm-bell-diagonal-chsh-tetrahedron-tail]. The same tail at $b=1$ gives the violating volume fraction above. The conditional distribution and cubic upper tail on the separable octahedron are checked in [@thm-separable-bell-octahedron-chsh-distribution]. The fixed-concurrence distribution and violation fraction have their own Lean citations in [@thm-bell-diagonal-chsh-slice-distribution] and [@thm-bell-diagonal-chsh-slice-violation]. The mean of the squared half-score at fixed concurrence is checked in [@thm-bell-diagonal-chsh-slice-second-moment]. The uniform-volume means are checked in [@thm-bell-diagonal-chsh-volume-second-moments]. The concurrence tail volume and its conditional mean are checked in [@thm-bell-diagonal-chsh-concurrence-tail]. The separable volume ratio, pure-state Pythagorean conservation law, rational witness tables, and partial-transpose rank sharpness examples use the written arguments and sources cited above.

This quantifies how central marginals, correlation tensors, and partial-transpose ranks layer separable, entangled CHSH-local, and CHSH-violating states. Carrying $S_{\max}(\rho) = 2\sqrt{M(\rho)}$ and the contrast between $\rho_{\mathrm{cl}}$ and $\lvert\Phi^+\rangle$ directly into operator algebra, [§13.3](ch13-s03-chsh-commutator-area.md#sec-chsh-commutator-area) next squares the CHSH operator to show how the excess beyond the classical bound $2$ arises from the commutator area of noncommuting measurements on both sides.
