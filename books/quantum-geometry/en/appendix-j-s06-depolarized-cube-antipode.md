# J.6 Reversing independently depolarized cube vertices {#sec-depolarized-cube-antipode}

Prepare five qubits along an unknown cube vertex $v$. Each preparation independently lands in the antipodal state with probability $q$. The intended output is the antipode of the original vertex, so a measurement along $v$ counts errors. [Section 39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cube-antipode) gives a device for pure inputs. Mixed preparations also occupy spaces of lower total spin. What the device does on those spaces affects the error rate.

::: {.theorem #thm-klein64-depolarized-cube title="Optimal error for independently depolarized cube vertices" status="written-proof" proof="pf-klein64-depolarized-cube" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.6, Reversing independently depolarized cube vertices" request="https://github.com/the-omega-institute/trureturing-requests/issues/1527"}
Let $P_v=(I+v\cdot\sigma)/2$ and $\rho_{r,v}=(I+r v\cdot\sigma)/2$ for $0\le r\le1$. Consider trace-preserving quantum channels $\Phi$ that reverse all eight pure vertices exactly. Given five independent copies, the smallest possible maximum of the wrong-ray probability $\operatorname{tr}(P_v\Phi(\rho_{r,v}^{\otimes5}))$ over the eight vertices is
$$
E(r)=\frac12-\frac{85r}{192}-\frac{25r^3}{288}+\frac{17r^5}{576}.
$$
One channel attains the optimum at all radii. As the single-copy error probability $q=(1-r)/2$ tends to zero, the reversal error is $(10/9)q+O(q^2)$.
:::

::: {.proof #pf-klein64-depolarized-cube}
Put $p=1-q$. Resolving total spin decomposes the five-qubit space into symmetric powers of orders $s=5,3,1$ with multiplicities $1,4,5$, the successive differences of binomial coefficients. On each copy of a block the input is $(pq)^{(5-s)/2}\operatorname{Sym}^s(\rho_{r,v})$, where the symmetric power is the unnormalized restriction of the product. This can also be checked weight by weight along the eigenaxis $v$. Each block can use its own trace-preserving channel. Averaging a device over cube rotations equalizes the eight losses and preserves pure-state calibration. We can therefore bound the mean loss on each block and combine the optimal devices to attain the worst-case bound. [Quantum Schur decomposition](https://arxiv.org/abs/quant-ph/0407082)

On the order-five block, calibration at the eight pure vertices fixes the channel. In the Dicke basis about $v$, the wrong-ray effect has diagonal
$$
(d_0,\ldots,d_5)=(0,2/3,1/4,3/4,1/3,1).
$$
These values can be calculated from the pure-state construction. Take the real vertex coordinate $z>0$ with $z^2=2-\sqrt3$ and put $x=(z+t)/(1-zt)$. For its polynomial pairs $(P_a,Q_a)$ and coefficient matrix $C$, collect the coefficients of $t^j$ in $(1-zt)^5(P_a(x)+zQ_a(x))$ into a column $h_j$. This expands $((1,z)+t(-z,1))^{\otimes5}$ through each polynomial operator and takes the inner product with $(1,z)$. Hence $d_j=h_j^TC h_j/(\binom5j(1+z^2)^6)$. Reducing by $z^4=4z^2-1$ gives the six entries above. The block contributes $c_5=\sum_j d_jp^{5-j}q^j$. [Uniqueness under pure-state calibration](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428705188)

For order three the channel has a positive Choi matrix of trace four. Its pairing with the ensemble operator $H$ gives the mean loss. Applying the spin-flip unitary to the transposed input exchanges $r$ and $-r$. Thus $H$ is the average of $\rho_{-r,v}^{\otimes3}\otimes P_v$ on the subspace with the first three spins symmetric. Put $B=\sum_{i=1}^3\sigma_i\cdot\sigma_4$ and $T=\mathbb E[(v\cdot\sigma)^{\otimes4}]$. Odd moments vanish and the second moment is $I_3/3$. Expansion gives
$$
16H=(1+r^2)I-(r/3)B-r^3T .
$$
Coupling the three input spins to the output gives total spin two or one, with $B$ eigenvalues $3,-5$ respectively. The product $(v\cdot\sigma)^{\otimes4}$ acts as a half-turn about $v$. On spin one the rotation $R_v=2vv^T-I$ averages to $-I/3$. Realize spin two as traceless symmetric tensors $A$. The average rotated tensor is $-A/3+4\mathbb E[vv^T(v^TAv)]$. At every vertex the three squared coordinates are $1/3$ and their signs are independent. Thus $T$ has eigenvalue $-1/3$ on traceless diagonal tensors and $5/9$ on off-diagonal tensors. Comparing the three eigenvalues of $H$ gives a minimum of $(1+r^2-r-5r^3/9)/16$ on the off-diagonal space.

The projector on that three-dimensional space commutes with cube rotations. Its output partial trace is scalar. Indeed the input spin-$3/2$ quarter-turn about $z$ has four distinct eigenvalues, and in that basis the quarter-turn about $y$ has four nonzero entries in its first row. A matrix commuting with both must be scalar. Scaling the projector by $4/3$ therefore gives a Choi matrix with output partial trace $I_4$, attaining the block loss $c_3=(1+r^2-r-5r^3/9)/4$.

For order one the ensemble operator is $(I-(r/3)\sigma_1\cdot\sigma_2)/4$. The triplet projector scaled by $2/3$ has partial trace $I_2$ and attains the lower bound $c_1=(1-r/3)/2$. Including the multiplicities gives $c_5+4pq\,c_3+5(pq)^2c_1$. Expansion yields $E(r)$. All chosen projectors are independent of $r$. [Full calculation and sector bounds](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428853247)
:::

At $r=0$ all eight preparations give the same input and the optimal worst-case error is $1/2$. At $r=1$ only the spin-$5/2$ block has weight and the error vanishes. The formula between these endpoints assumes five independent preparations.

For example, take the symmetric Dicke state with one excitation relative to $v$. Every one-qubit marginal is $\rho_{3/5,v}$, and its joint state has the fixed error $d_1=2/3$. Five independent preparations with those same marginals have optimum $E(3/5)=681/3125$.

How large a five-qubit error can a given single-qubit error conceal? When only the marginals have been calibrated, the worst case can be found exactly.

::: {.theorem #thm-klein64-correlated-cube title="Optimal worst-case error with fixed marginals" status="written-proof" proof="pf-klein64-correlated-cube" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.6, Reversing cube inputs with fixed marginals" request="https://github.com/the-omega-institute/trureturing-requests/issues/1529"}
Keep exact calibration at the eight pure vertices and allow any five-qubit density matrix whose single-qubit marginals all equal $(1-q)P_v+qP_{-v}$ for $0\le q\le1/2$ and an unknown vertex $v$. Put $t=5q$. The smallest possible worst-case error over these inputs and vertices, for a trace-preserving channel, is
$$
G(t)=\begin{cases}
3t/4 & 0\le t\le12/11,\\
(\sqrt{2(4-t)}+\sqrt{t-1})^2/9 & 12/11\le t\le2,\\
1 & 2\le t\le5/2 .
\end{cases}
$$
One channel attains the bound at every $q$. In particular, joint preparations can force certain failure as soon as the individual error probability reaches $2/5$.
:::

::: {.proof #pf-klein64-correlated-cube}
Let $J$ count excitations along $-v$. The marginal condition implies $\mathbb E J=t$. The coefficient columns of the preceding proof give the symmetric-sector wrong-ray effect $F_{ij}=h_i^TC h_j/(\sqrt{\binom5i\binom5j}(1+z^2)^6)$. Reduction by $z^4=4z^2-1$ leaves just one off-diagonal pair $F_{14},F_{41}$, with squared modulus $2/9$. After choosing a phase the block on $j=1,4$ is the rank-one projector onto $u=(\sqrt{2/3},\sqrt{1/3})$. If the weight at $j=4$ is $s$, then $t=1+3s$. Positivity gives a maximum error $(\sqrt{2(1-s)/3}+\sqrt{s/3})^2$, achieved by a pure superposition with aligned phases.

This concave arc peaks at one for $s=1/3$. Write $D=\operatorname{diag}(1,4)$ for $J$ on the block. The top eigenvalue of $D^{-1/2}uu^*D^{-1/2}$ is $2/3+1/12=3/4$, the slope of the tangent from the origin. A vector proportional to $D^{-1}u$ attains equality at $s=1/33$ and $t=12/11$. Join this tangent to the arc up to its peak and continue horizontally to $t=5$. The resulting concave function also majorizes the four diagonal points for $j=0,2,3,5$. Coherence between blocks contributes to neither the excitation count nor the error, so this gives an upper bound throughout the symmetric sector.

On the arc the two excitation numbers differ by three. Their cross term vanishes in every one-qubit marginal, giving the required marginal states. Mixing the tangency state with $j=0$ attains the first segment. Mixing the peak state with $j=5$ attains the last. These inputs force the stated loss on every calibrated channel. To attain the same guarantee on the full space, measure membership in the symmetric sector, use the fixed channel there, and output $I/2$ on the complement. This measurement commutes with $J$. On the complement its excitation spectrum lies in $[1,4]$, where $G\ge1/2$. Concavity applied to the two conditional excitation means gives the bound $G(t)$ for every joint input. [Full boundary and attaining inputs](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428957211)

The device optimized for independent preparations also attains this bound. In order three the full excitation count is $J'=I+\operatorname{diag}(0,1,2,3)$. The wrong-ray effect $F$ commutes with the rotation through $120$ degrees about the vertex axis, so only $j=0,3$ can couple. From $F_{00}=c_3(1)=1/9$ and $0\le F\le I$ we get $|F_{03}|^2\le1/9$. On this pair the diagonal entries of $(J'+2I)/4-F$ are at least $23/36,1/2$, whose product exceeds $1/9$. On the other indices $(J'+2I)/4\ge I$. The block loss at mean excitation $x$ is therefore at most $\min(1,(x+2)/4)\le G(x)$ by concavity and the values $G(1)=3/4$, $G(2)=1$. In order one all excitations lie in $[2,3]$, where $G=1$. Averaging over the measured spin sectors gives the two optimal guarantees with the same device. [Simultaneous attainment](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429032505)
:::

## Reading odd-word mass on three qubits with two copies {#sec-klein64-word-parity-readout}

A spin flip changes the sign of each nonidentity Hermitian Pauli matrix on one qubit. On three qubits let $P_x$ range over tensor products of $I,X,Y,Z$. Label the center by $I$ and the three corners by $X,Y,Z$ in each subdivision of an octant. Of the $64$ three-letter words, $36$ have an odd number of nonidentity letters. The orthogonal Pauli expansion defines a cell probability by dividing each squared coefficient by their sum. This choice of basis complements the [matrix-entry readout](appendix-j.md#sec-klein64-finite-structure). [Word multiplication and signs](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437167785)

::: {.theorem #thm-klein64-word-parity-readout title="Odd-word mass, purity and a two-copy measurement" status="written-proof" proof="pf-klein64-word-parity-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437211032" request="https://github.com/the-omega-institute/trureturing-requests/issues/1613"}
For a three-qubit density matrix $\rho$ let $P=\operatorname{tr}(\rho^2)$ and $w=\sum_{x\text{ odd}}|\operatorname{tr}(P_x\rho)|^2/(8P)$. Their full attainable region is
$$
0\le w\le\tfrac12,\qquad \frac{1}{8(1-w)}\le P\le\frac{1}{2(1-w)} .
$$
The probabilities of one fixed three-outcome projective measurement on two independent copies $\rho\otimes\rho$ determine both $P$ and $w$. In particular, every pure state puts half its mass on odd words. For repeated use of one fixed measurement with its full outcome distribution, the minimum number of outcomes determining both $P$ and $w$ is $64$ on one copy and $3$ on any finite number $n\ge2$ of independent identical copies.
:::

::: {.proof #pf-klein64-word-parity-readout}
Put $J=(i\sigma_y)^{\otimes3}$ and $\Theta=JK$, where $K$ is complex conjugation in the computational basis. Since $\Theta^2=-I$, the eigenvalues of the invariant density $B=(\rho+\Theta\rho\Theta^{-1})/2$ come in pairs of orthogonal eigenvectors. Pauli orthogonality and the spin-flip signs give $\operatorname{tr}(B^2)=P(1-w)$ and $\operatorname{tr}(\rho\Theta\rho\Theta^{-1})=P(1-2w)\ge0$. The paired spectrum gives $1/8\le\operatorname{tr}(B^2)\le1/2$. Conversely choose diagonal populations $\lambda_i(1+t)/2,\lambda_i(1-t)/2$ in four such basis pairs, where $\lambda_i\ge0$ and $\sum_i\lambda_i=1$. Set $t^2=w/(1-w)$ and choose the populations so that $\sum_i\lambda_i^2/2=P(1-w)$. This last sum fills $[1/8,1/2]$ continuously, realizing the entire region.

Write $\Phi_8=\sum_a|a,a\rangle/\sqrt8$ and $\Omega_J=(I\otimes J)\Phi_8$. Since $J^T=-J$, the vector $\Omega_J$ is antisymmetric. Project the copies onto the symmetric subspace, the line of $\Omega_J$ and the rest of the antisymmetric subspace. The swap expectation gives the first probability $p_{\rm sym}=(1+P)/2$. Bell contraction gives the second, $p_\Omega=P(1-2w)/8$. Hence $P=2p_{\rm sym}-1$ and $w=(1-8p_\Omega/P)/2$. [Spin flip](https://doi.org/10.1103/PhysRevA.64.042315) · [Attainment and measurement proof](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437211032)

On one copy a measurement that fails to identify the state has a nonzero traceless Hermitian kernel direction $H$. The states $I/8$ and $I/8+tH$ for small nonzero $t$ give identical distributions, but their purities differ by $t^2\operatorname{tr}(H^2)$. The outcome simplex must have dimension at least $63$. For the $63$ nonidentity Hermitian Pauli strings $A_i$, the effects $(I+\epsilon A_i)/64$ and $(I-\epsilon\sum_i A_i)/64$, with $0<\epsilon<1/63$, recover the state. For any finite $n$, take orthonormal traceless even and odd Pauli directions $A,B$. With small positive $s,t$ the state $I/8+sA+tB$ has $P=1/8+s^2+t^2$ and $Pw=t^2$. The two answers distinguish every point of an open square. The one independent probability of a binary measurement is continuous and cannot inject a circle in that square into the real line. For $n>2$ it suffices to measure the first two copies.
:::

::: {.theorem #thm-klein64-parallel-word-readout title="The two-copy probability boundary for parallel word operators" status="written-proof" proof="pf-klein64-parallel-word-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437315384" request="https://github.com/the-omega-institute/trureturing-requests/issues/1613"}
Transport the depth-three Hamilton words by permutations of the three unsigned coordinate axes, using the signed corner automorphism on each Hamilton factor. Suppose the density matrix is invariant under transport around every loop. Put $E=P(1-w)$ and $F=Pw$. These parallel states realize precisely
$$
\frac18\le E\le\frac12,\qquad 0\le F\le E-\frac{\max(0,1-\sqrt{24E-3})^2}{32}.
$$
At $w=1/2$ the sharp minimum purity is therefore $1/3$. For example, $|0\rangle\langle0|\otimes I_4/4$ has purity $1/4$ and is orthogonal in support to its spin flip. Its two-copy probabilities $p_{\rm sym}=5/8,\ p_\Omega=0$ exclude parallelity for this transport. [Transport and its parallel operators](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437211297)
:::

::: {.proof #pf-klein64-parallel-word-readout}
The rational parallel algebra is $\mathbb Q(\sqrt{-2})\oplus M_3(\mathbb Q)$. In the eight-dimensional complex representation the field splits into two lines exchanged by $\Theta$, and the three real multiplicity coordinates carry a two-dimensional factor. Thus a parallel density reads $a\oplus b\oplus(B\otimes I_2)$ and its spin flip is $b\oplus a\oplus(\bar B\otimes I_2)$. Diagonalize the real part of $B$ in a real orthonormal basis and write $B=\operatorname{diag}(c_1,c_2,c_3)+iK$, with $c_1\ge c_2\ge c_3\ge0$ and $K$ real antisymmetric. Set $r_0=a+b,\ r_i=2c_i$, so the four entries sum to one. Then $E=\sum_i r_i^2/2$ and $F=(a-b)^2/2+4\sum_{i<j}K_{ij}^2$. On the positive support, $B\succeq0$ amounts to $\sum_{i<j}K_{ij}^2/(c_i c_j)\le1$, since a real skew matrix of order three has at most one nonzero singular-value pair. A zero diagonal forces that row and column to vanish. Hence at fixed $r$ the maximum $F_{\max}=r_0^2/2+r_1r_2$ is attained with $b=0$ and only $K_{12}=\sqrt{c_1c_2}$ above the diagonal. Scaling $a-b$ and $K$ together gives every smaller nonnegative value.

The difference is $E-F_{\max}=((r_1-r_2)^2+r_3^2)/2$. The squared norm of the other three entries is at least $(1-r_3)^2/3$, so $r_3\ge\max(0,1-\sqrt{24E-3})/4$. For $E\le1/6$, setting $r_0=r_1=r_2$ attains equality. For $E\ge1/6$ take $r_3=0,r_1=r_2=x,r_0=1-2x$ and let $x$ range over $[0,1/3]$ to attain the entire boundary. With parallelity promised, the minimum single-copy outcome count falls to $11$. The parallel Hermitian space has real dimension $1+1+9=11$, so the kernel argument and small perturbations of scalar effects from the preceding theorem apply. Two copies still need and suffice with three outcomes, by varying the weight difference of the two lines and their total weight on an open square. [Full proof](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437315384)
:::

**Changing the meridian signs.** With the geometric permutations of the word lines fixed, the transport admits eight rational sign lifts. Let $k=0,1,2,3$ count the word positions carrying the cone sign. For each $1/8\le E\le1/2$, the attainable $F$ fill the interval from zero to the endpoint in the table.

| $k$ | Maximum $F$ | Attainable purities at $w=1/2$ |
|---|---|---|
| $0$ | The bound above | $[1/3,1]$ |
| $1$ | $0$ | None |
| $2$ | $r^2/6$, with $r=(3\pm\sqrt{24E-3})/4$, using the plus sign for $E\le1/6$ and minus thereafter | $1/3$ |
| $3$ | $(1+\sqrt{8E-1})^2/16$ for $E\le1/4$ and $1/2-E$ thereafter | $1/2$ |

For $k=1$ the scalar blocks have dimensions $2,2,4$, each fixed by spin flip. For $k=2$ they have dimensions $2,3,3$, with the last two exchanged. Their total weight $r$ gives $E=(1-r)^2/2+r^2/6$, and placing it all on one side attains $F=r^2/6$. For $k=3$ the density has form $I_2\otimes(B\oplus aI_2)$. For the eigenvalues $c_1\ge c_2$ of the real part of $B$, set $r=2(c_1+c_2)$ and $d=2(c_1-c_2)$. Then $4E=(1-r)^2+r^2+d^2$ and $4F\le r^2-d^2$. Eliminating $d$ makes this bound convex in $r$. Its maximum occurs at the larger root with $d=0$ in the lower range and at $r=1$ in the upper range. In each case the odd component can decrease continuously to zero. [The eight transports and fixed algebras](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437383445) · [Attainment for all four boundaries](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437417499)
