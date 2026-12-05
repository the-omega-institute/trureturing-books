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
