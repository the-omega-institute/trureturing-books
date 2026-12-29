# Appendix R. Orbit distance and retained moments of product-flat Gram matrices {#sec-appendix-r}

An explicit product-flat perturbation makes it possible to compare the leading-eigenvalue defect, the retained-block energy and the distance to a proper rotation orbit. Here all Frobenius distances are in raw Gram units unless normalization is stated. [Chapter 39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-1)

For the fixed octonion reference, write $S=I+A_0+C_0+H$, where $A_0=\Omega_4\Omega_4^{\mathsf T}-F_4$, $C_0=\Omega\Omega^{\mathsf T}-F-A_0$, $F$ exchanges the two factors, $\Omega=\sum_{i=1}^5e_i\otimes e_i$, and the subscript 4 restricts to the first four coordinates. The alternating four-form has entries $H_{ij,kl}=\varepsilon_{ijkl}$ with $\varepsilon_{1234}=1$ and vanishes on index 5. Put $W=2A_0/25+C_0/10+H/25$.

::: {.theorem #thm-app-r-octonion-reference-maximizer title="Purity and spectrum of the fixed octonion reference" lean="D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.reference_isMaximizer D5/S3/Quantum/Information/GramGeometry/FiveByFiveFlatProductPurity.sharp_normalized_flat_five_by_five_purity D5/S3/Quantum/Information/GramGeometry/FiveByFiveFlatProductPurity.raw_spectrum_of_maximal_flat_purity"}
The reference $S/25$ is a real positive semidefinite trace-one state with flat product expectations. It attains the maximum purity $89/625$ among those states. The positive eigenvalues of the raw Gram $S$, in decreasing order with multiplicity, are $(5,4,4,4,2,2,2,2)$, with the remaining seventeen eigenvalues zero.
:::

::: {.proof #pf-app-r-octonion-reference-maximizer}
The frozen maximizer theorem uses the precise reference $S=I+A_0+C_0+H$ defined above. The maximum purity is [@thm-ch39-five-by-five-flat-product-purity]; applying the equality-spectrum theorem to this maximizing state gives the raw spectrum.

The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ch39-fixed-five-by-five-orbit-gap title="Attained distance for a fixed perturbation" lean="D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.all_rotations_gap D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.concrete_orbit_ratio D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.concrete_nearest_orbit_point D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.perturbation_feasible"}
For $R_r=S-rW$ and $T_0=(P\otimes Q)^{\mathsf T}S(P\otimes Q)$ with $P,Q\in SO(5)$, every $r\ge0$ satisfies
$$
\|R_r-T_0\|_F^2-\|R_r-S\|_F^2\ge(1-2r)\|S-T_0\|_F^2.
$$
Thus $S$ is the unique nearest orbit matrix for $0\le r<1/2$. For $0<r<1/4$, the attained raw squared distance $d^2=\|R_r-S\|_F^2$ and $h=5-\lambda_1(R_r)>0$ obey $125/44<d^2/h^2\le125/44+r/100$. The fixed Gram $R_r$ is positive semidefinite and product-flat for $0\le r\le1$.
:::

The numerical value of the distance coefficient is a manual arithmetic derivation: $A_0,C_0,H$ have disjoint entry support and squared Frobenius norms $24,16,24$, respectively. Thus $\|W\|_F^2=4\cdot24/625+16/100+24/625=44/125$ and $d^2=(44/125)r^2$.

The exact anchored distance for a norm-preserving real finite Gram factor with a unit eigenvector of eigenvalue $5$ is $2(19-p_5)^2/3$ in raw squared units, or $2(19-p_5)^2/1875$ for the trace-one state. The positive-$r$ ratio above concerns the leading-eigenvalue defect. [Raw anchored minimum](lean:D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveFrobenius.anchored_maximizer_distance) · [Trace-one minimum](lean:D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveFrobenius.anchored_normalized_maximizer_distance)

::: {.theorem #thm-ch39-retained-two-moment-compression title="Two-moment bound for a retained block" lean="D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveRetainedMoment.retained_energy_estimate_with_trace_deficit_of_aligned_pencil"}
Let $A:\mathbb R^5\to\mathbb R^{5\times5}$ be linear with $\|A(z)y\|^2\le\|z\|^2\|y\|^2$ for all real $z,y$. For unit $a,b,c$ with $a\cdot c=b\cdot c=0$, let $D,U,T$ be the upper-left $4\times4$ blocks of $A(a),A(b),A(c)$ in common coordinates. Write $E(M)=\operatorname{tr}(M^{\mathsf T}M)$, $\Delta=8-E(D)-E(U)$ and $K=(T-T^{\mathsf T})/2$. For real $4\times4$ $J$ and real $\epsilon,q$, assume $J^{\mathsf T}=-J$, $J^{\mathsf T}J=I$, $(K+JKJ)/2=0$, $\Delta\le\epsilon$, and $\|v-Dv\|^2+\|Jv-Uv\|^2\le q$ on all twelve $v=(e_i\pm e_j)/\sqrt2$, $i<j\le4$. For every $u>0$,
$$
\left(1-3(1+1/u)q+(1+u)\Delta/2\right)E(T)+Z\le3(1+u)\epsilon,
\quad Z=\tfrac12\left[(\operatorname{tr}T)^2+(\operatorname{tr}(J^{\mathsf T}T))^2\right].
$$
:::

Writing $\delta_v=2-\|Dv\|^2-\|Uv\|^2$, the pencil's Gram minors bound $((Dv)\cdot(Tv))^2+((Uv)\cdot(Tv))^2$ by $\delta_v(1-\|Tv\|^2)$. The mixed moment gives the same inequality with coefficient $1-3(1+1/u)q$ and extra term $(1+u)\sum_v\delta_v\|Tv\|^2$ on the left. The sum is at least $\Delta E(T)/2$.

The experimental family $G_{r,s}=S-rW-sH$, $0<r<1/2$, $0\le s<1/2-r$, realizes these hypotheses in a common frame. Select five orthonormal spectral vectors of $G_{r,s}$, reshape them as matrices and weight each by the square root of its eigenvalue. Their linear pencil is contractive by the positive semidefinite product-flat Gram and Cauchy–Schwarz. Include the top plane vector $\alpha\Omega_4/2+\beta e_5\otimes e_5$, $\alpha^2+\beta^2=1$ with $\alpha\ge0$, and the two normalized skew slices $J/2,N/2$ extended by zero on index 5, where $J=\operatorname{diag}(J_2,J_2)$, $N=\operatorname{diag}(J_2,-J_2)$ and $J_2=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. Let $a,b,c$ select these slices. Their eigenvalues are respectively $L=\lambda_1$, $4-4r/25-2s$, and $2s$. Consequently $D=\rho I_4$, $U=\sigma J$, $T=\sqrt{2s}\,N/2$, where $\rho=\sqrt L\,\alpha/2$, $\sigma=\sqrt{4-4r/25-2s}/2$. One can take $\epsilon=\Delta$, $q=(1-\rho)^2+(1-\sigma)^2$, $Z=0$ and the mixed sum equals $3\Delta E(T)/4$.

In this family the top eigenvalue depends only on $r$, while $E(T)=2s$. The experimental orbit calculation gives the attained minimum
$$
d(G_{r,s})^2=\frac{44}{125}r^2+\frac{24}{25}rE(T)+6E(T)^2 .
$$
This equality follows from the family's explicit spectral blocks and nearest-orbit proof, with an exact rational replay. The fifth spectral slice instead has eigenvalue $2-r/10$ and is supported on skew pairs involving coordinate 5, so its retained energy vanishes. Controlling the discarded row and column and constructing compatible aligned coefficients remain necessary for a general fifth-eigenvalue transfer. The same experimental analysis constructs distinct positive definite Grams with identical $(h,\lambda_2,\operatorname{tr}(G^2))$ and different attained distances. [Experimental family and exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/e7376e7a0b5da95ab3b4c0304a9929b18f21aca4/experiments/quantum-geometry/flat-product-maximizer-distance.md)

The raw class consists of real positive semidefinite Grams $G$ on $\mathbb R^5\otimes\mathbb R^5$ with $(x\otimes y)^{\mathsf T}G(x\otimes y)\le\|x\|^2\|y\|^2$ for all real $x,y$. In this class the maximum leading-five sum is $19$. At equality the five leading eigenvalues, counted with multiplicity, are $(5,4,4,4,2)$, so the rank is at least $5$. The Lean theorem gives $8$ as the greatest attained rank at equality. [Sharp leading-five bound in the main text](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#thm-ch39-flat-five-by-five-fifth-prefix) · [Lean theorem for the rank upper bound](lean:D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveRankAtPrefixEquality.raw_product_bounded_five_by_five_greatest_rank_at_prefix_equality)

Spectral truncation of the octonion reference $S$ realizes every rank in this interval. Use the spectrum in [@thm-app-r-octonion-reference-maximizer]. The following spectral truncation argument is a manual derivation. For each $k\in\{5,6,7,8\}$, keep the $k$ largest eigenvalues with their orthonormal eigenvectors and set the others to zero to get $S_k$. Both $S_k$ and $S-S_k$ are positive semidefinite, so $S_k$ still satisfies the product cap. Its leading-five sum stays $19$ and its rank is $k$. The possible raw ranks at equality are therefore exactly $\{5,6,7,8\}$. [Lean theorem that rank eight is attained at equality](lean:D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveRankAtPrefixEquality.octonion_five_by_five_rank_eight_attainment)

If exact product flatness is imposed, summing the $25$ diagonal readings in the standard product basis gives trace $25$. The eigenvalues after the leading five then sum to $6$ and each is at most $2$, so at least three are positive. Together with the upper bound this forces rank $8$ at equality, which $S$ attains.

## Complex five-by-five product caps {#sec-appendix-r-complex-cap}

For a Hermitian positive semidefinite Gram matrix $G$ on $\mathbb C^5\otimes\mathbb C^5$, impose the raw cap $(x\otimes y)^*G(x\otimes y)\le 1$ for every pair of unit vectors $x,y$, allowing the trace to vary. Let $M_{\mathbb C}$ be the maximum sum of the five largest eigenvalues of $G$, counted with multiplicity. A skew-mode Gram with leading spectrum $(4,2,2,2,2)$ attains 12. Truncation to the top five modes preserves the product cap. Choose the index with the least spread of the centered Gram marginal and cover its entire spread range $[0,14/25]$ with 198 closed rational intervals in the same pencil. Exact rational estimates exclude a leading-five sum of $143/10$ or more throughout the cover. The estimates exceed the latitude budget by more than $1/2000000$ across the cover, giving $12\le M_{\mathbb C}<14.30$. The exact maximum remains open. [Witness](https://github.com/the-omega-institute/trureturing-experiments/blob/dc7bdd29616890d61faeb91184c435e915d0ebaa/experiments/quantum-geometry/replay/complex-five-by-five-prefix-interval/README.md#a-feasible-gram-attaining-12) · [Proof and exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/complex-five-by-five-prefix-interval/full-spread-1430/README.md)

::: {.theorem #thm-ch39-complex-product-cap-endpoint title="The reciprocal product cap in the complex model" lean="D5/S3/Quantum/Information/GramGeometry/ComplexProductCapEndpoint.eq_maximallyMixed_of_product_cap,D5/S3/Quantum/Information/GramGeometry/ComplexProductCapEndpoint.maximallyMixed_feasible,D5/S3/Quantum/Information/GramGeometry/ComplexProductCapEndpoint.rank_five_readout_of_product_cap"}
On $\mathbb C^5\otimes\mathbb C^5$, let $B$ be Hermitian with $\operatorname{Tr}B=1$. If $\operatorname{Re}[(x\otimes y)^*B(x\otimes y)]\le 1/25$ for every pair of unit vectors $x,y$, then $B=I_{25}/25$. The state $I_{25}/25$ satisfies the cap. For every rank-five orthogonal projector $P$, $\operatorname{Tr}(BP)=1/5$. The same trace identity holds for any rank-five idempotent $P$.
:::

Each product orthonormal basis has 25 readings that sum to one. The cap forces all 25 to equal $1/25$. Every unit product extends to such a basis, and complex local tomography then fixes the state. Its five largest eigenvalues therefore sum to $1/5$.
