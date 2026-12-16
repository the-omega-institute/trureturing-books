# The odd-parity threshold of the sixteen-slot mirror wall

Can the lowest physical odd excitation on [the mirror wall of Chapter 7](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) become arbitrarily cheap as the electric scale decreases? For the fixed lattice Hamiltonian below the answer is no. A single positive interval of hopping strengths works for every finite box and every positive gauge coupling. The threshold approaches the cost of a sterile spin doublet uniformly as the hopping goes to zero.

A hop flips parity at both endpoints. Even if an odd excitation is on the left, a pair can appear out of the vacuum far to the right. We follow the evolving matter vacuum along each link history and divide out its exact vacuum amplitude. In the resulting equation only terms meeting an excitation contribute to its evolution. A particle-hole symmetry makes the common amplitude real and the evolution equation keeps it nonzero. Its positivity lets us compare the two sectors after integrating the same gauge dynamics in both. The proof uses no estimate on the spacing of the low gauge levels.

## Model and odd-parity threshold {#sec-ou-appa-h16-model}

Let $\Lambda$ be a nonempty finite open rectangular box in $\mathbb Z^3$ of unit spacing. Put $n=|\Lambda|$, let $E$ contain every nearest-neighbor edge once with an assigned orientation, let $d\le6$ be the maximum degree, and let $\mathcal P$ consist of all elementary squares. Reverse traversal uses the inverse link. Write $g=g_{\rm SMG}>0$ and $u=g_{\rm YM}>0$.

Take $G=G_6=S(U(3)\times U(2))$, with defining summands $V,W$, and set

$$
 R_{16}=\bigwedge^2(V\oplus W)\oplus(V\oplus W)^*\oplus\mathbf{1},
 \qquad L(U)=R_{16}(U)\otimes I_2 .
$$

At each site use the full Fock space on these 32 modes with the canonical anticommutation relations (CAR). Write $c_x$ for the column of annihilators. The matter space $\mathcal F$ uses the graded tensor product, equivalently an ordered Fock representation of all modes. The link space is $L^2(X)$ for $X=G^E$ with normalized product Haar measure. On $L^2(X,\mathcal F)$ take

$$
\begin{aligned}
 H &= K+M+\sum_x H_{16,x}+V_t(U),\\
 K&=\tfrac{u^2}{2}\sum_{e\in E} C_{2,e},\\
 M&=u^{-2}\sum_{p\in\mathcal P}(5-\operatorname{ReTr}_{V\oplus W} U_p),\\
 H_{16,x}&=-g(\mathcal O_{16,x}+\mathcal O_{16,x}^\dagger),\\
 V_t(U)&=t\sum_{e=xy\in E} h_e(U),\\
 h_e(U)&= c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x .
\end{aligned} \qquad (1)
$$

Here $U_p$ is the oriented boundary product and $t$ is real. We use the ordered determinants below for the site tensor and the Friedrichs realization of the bi-invariant electric Casimir specified below, with $H$ on the same operator domain. The plaquette representation and the relation between the coefficients in (1) are model inputs.

For $k\in G^\Lambda$ write $(kU)_{xy}=k_xU_{xy}k_y^{-1}$ and let $\Gamma(k)$ be the sitewise second quantization of $L(k_x)$. Physical functions satisfy $\psi(kU)=\Gamma(k)\psi(U)$ in $L^2$ for each $k$, including transformations at the boundary. Keep all spatial spins. Let $E_\pm$ be the spectral infima in the physical sectors of $P=(-1)^{N_{\rm total}}$ with eigenvalues $\pm1$. Define

$$
\begin{aligned}
 \Delta_F&=E_--E_+,\qquad B=56\,435\,097\,600,\\
 \Delta&=\Delta_{\rm site}=(\sqrt2-1)g\sqrt B,\\
 \epsilon&=g\sqrt{B/2}=(1+1/\sqrt2)\Delta .
\end{aligned}
$$

::: {.theorem #thm-ou-appa-h16-odd-threshold title="Odd-parity threshold at every positive gauge coupling" status="written-proof" proof="pf-ou-appa-h16-odd-threshold" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix A, H16 odd-parity threshold (2)" request="https://github.com/the-omega-institute/trureturing-requests/issues/2149"}
Both sectors exist. Put $J=44d|t|$, $s=32\sqrt2\,d|t|/\Delta$. For $J\le\Delta/10$,

$$
 \gamma:=\epsilon-2J\,\frac{1055}{648}
 \ \le\ \Delta_F\ \le\ \epsilon+(3\epsilon+4\Delta)s^2 .
\qquad (2)
$$

In particular one may take

$$
 \eta=\frac1{2640},\qquad c=\frac{437}{648}+\frac1{\sqrt2}
$$

in $\Delta_F\ge c\Delta$ for $|t|\le\eta\Delta$. These are sufficient constants. In the stated $J$ window the full Hilbert space has bottom $E_+$ and its entire odd spectrum lies above or at $E_++\gamma$, even before Gauss restriction. At $t=0$ the threshold is exactly $\epsilon$, as it is for every $t$ on a singleton. At fixed $g$, along any sequence with $|t|/\Delta\to0$, one has $\Delta_F/\Delta\to1+1/\sqrt2$ even when the boxes and $u>0$ vary together.
:::

::: {.proof #pf-ou-appa-h16-odd-threshold}

First compute the cost of an odd site excitation, then follow it through a changing link background. The lower bound comes from decay relative to the vacuum. The upper bound comes from flipping a sterile mode in an actual even ground state.

**Symmetries, site energies and the reference state.**

The map $(a,b,z)\mapsto(z^{-2}a,z^3b)$ from $SU(3)\times SU(2)\times U(1)$ is onto $G$ by choosing a sixth root of the determinant of the weak block. Its kernel consists of $(z^2I_3,z^{-3}I_2,z)$ for $z^6=1$. This gives the connected group with the actual order-six quotient. In slot order the representation is

| Species | Summand | Dimension | $q=6Y$ |
|---|---|---:|---:|
| $Q$ | $V\otimes W$ | 6 | 1 |
| $u^c$ | $\bigwedge^2 V$ | 3 | $-4$ |
| $d^c$ | $V^*$ | 3 | 2 |
| $L$ | $W^*$ | 2 | $-3$ |
| $e^c$ | $\bigwedge^2 W$ | 1 | 6 |
| $\nu^c$ | $\mathbf1$ | 1 | 0 |

In the chosen normalization the Casimir of an allowed irrep of color labels $(a,b)$, weak spin $j$ and charge $q$ is

$$
 C_2=(a^2+ab+b^2+3a+3b)/3+j(j+1)+q^2/60 .
$$

Nontrivial simple factors cost at least $4/3$ or $3/4$. A pure character must have $6\mid q$, and $\det W$ and its inverse realize $q=\pm6$. Thus $C_2^{\min}=3/5$ among nontrivial representations.

The operator $K$ is the nonnegative bi-invariant Laplacian with the scales in (1). On this compact product its Friedrichs realization from smooth functions has compact resolvent. Indeed the Peter–Weyl matrix coefficients diagonalize it, the label formula leaves finitely many irreps below each bound for $u>0$, and each has finite multiplicity. Their finite span is a smooth core by spectral truncation. The point $X$ when $E$ is empty has $K=0$.

Each plaquette multiplier lies between 0 and $10/u^2$. The remaining matter matrices are bounded in each box. Thus (1) on $\operatorname{Dom} K$ is the stated selfadjoint form realization and has compact resolvent. Covariance of the hopping follows by conjugating its one-particle matrix by the vertex unitaries. The plaquette trace is invariant and left and right translations preserve the electric terms. The site invariance checked next and even CAR degrees therefore make gauge averaging and both parity projections reducing projections.

**The site calculation.**

We use the vertex of [§7.3.3](ch07-chiral-three-generations.md#sec-ou-ch07-smg-balanced-selection-and-leakage) and derive the spectral data needed in §7.3.4. For a species $R$ of dimension $d_R$ put

$$
 T_R^{\alpha_1\ldots\alpha_{d_R}}=
 \sum_{a_1,\ldots,a_{d_R}}\varepsilon_{a_1\ldots a_{d_R}}
 c_R^{a_1,\alpha_1}\cdots c_R^{a_{d_R},\alpha_{d_R}} .
$$

Use the ordered determinant with positive identity permutation and spin labels $0,1$ for the published $1,2$, so $\varepsilon_{01}=1$. Contract in the displayed order,

$$
 \mathcal O_{16}=
 \langle T_Q,T_{u^c}\otimes T_{d^c}\rangle_{\varepsilon^{\otimes6}}
 \langle T_L,T_{e^c}\otimes T_{\nu^c}\rangle_{\varepsilon^{\otimes2}},
$$

where each pairing uses the bilinear alternating form in corresponding positions. The determinant factors are trivial on the semisimple groups and the charge sum is $6-12+6-6+6=0$. In particular $\det R_{16}=1$. The spin contractions are invariant under spatial $SU(2)$. The vertex changes number by 16 in magnitude.

Write $A=\mathcal O_{16}^\dagger$ and order modes first by slot and then by spin. Reversal of sixteen factors costs $(-1)^{120}=1$. In the creation tensor each bracket has $2m$ slots, with $m=6,2$, respectively. For a bit string with $r$ ones in the first half, its coefficient is zero unless there are $m$ ones in total, in which case it is

$$
 K_m(-1)^r r!(m-r)!,\qquad K_6=(3!)^2,\qquad K_2=1 .
$$

Indeed ordering the modes cancels the permutation signs of the determinants. There are $K_m$ orders within the two species of the second half and $r!(m-r)!$ matchings of opposite spins in the first half. This gives $\binom{12}{6}\binom42=5544$ terms and coefficient $+51840$ when $Q,L$ have spin 0 and the others spin 1. Each $r$ has $\binom mr^2$ strings. Thus for the empty ket $|0\rangle$ and filled ket $|32\rangle$,

$$
\begin{aligned}
 \|A|0\rangle\|^2&=\prod_{m\in\{6,2\}}(m+1)(K_m m!)^2\\
 &=21\cdot51840^2=B,\\
 A^2|0\rangle&=B|32\rangle .
\end{aligned}
$$

For the last identity complementary strings have equal coefficients, and interleaving them gives 120 interslot and eight intraslot swaps. The all-single functional to the filled ket is correspondingly $\sqrt B\langle v|$ with $v=A|0\rangle/\sqrt B$. On $(|0\rangle,v,|32\rangle)$ the two off-diagonal couplings are $-g\sqrt B$. The energies are $-2\epsilon,0,2\epsilon$ and the lowest vector is

$$
 \omega=\tfrac12(|0\rangle+\sqrt2\,v+|32\rangle).
$$

A double and an empty slot together kill both directions. All-single vectors orthogonal to $v$ are also killed. For each proper nonempty subset $S$ of slots, singles on $S$ with the rest empty are paired with doubles on $S$ and singles elsewhere. The matrix of $A$ on this pair is the coefficient flattening across $S$ up to a signed complementation of input spins. The interslot sign depends only on $S$ and each occupied slot forces the opposite creation spin. Thus the pair has energies $\pm g$ times the positive singular values, and zero on the kernels. The squared singular values divided by $B$ are the eigenvalues of the reduced spin density of $v$ on $S$, up to extra zeros.

Trace one bounds these eigenvalues by one, attained by separating quarks and leptons. Hence $\omega$ is the unique ground state, an even gauge and spin singlet, with gap $\Delta$. For odd $|S|$ all spin irreps are half-integral. Invariance of the reduced density makes each nonzero eigenvalue at least doubly degenerate, so the largest is at most $1/2$. A singleton has density $I_2/2$. The lowest odd energy is therefore $-\epsilon$. In particular for $w=c_{\nu^c,\alpha}^\dagger|0\rangle$, the odd vector

$$
 \chi=\frac{w+Aw/\sqrt{B/2}}{\sqrt2}
$$

is a gauge singlet at this energy, since $A^\dagger A w=(B/2)w$. Its two spin choices are allowed.

**Exact reference energies.**

Put $D_x=H_{16,x}+2\epsilon$, $D=\sum_xD_x$, $\Omega=\bigotimes_x\omega$, $p_x=|\omega\rangle\langle\omega|_x$ and $H'=H+2n\epsilon$. We have

$$
 \Delta(1-p_x)\le D_x\le4\epsilon I,\qquad
 D_x|_{\rm odd}\ge\epsilon I .
$$

Let $e_G=\inf\sigma(K+M)$ on scalar gauge functions. A ground function exists by compactness. Replacing it by its modulus cannot increase the Dirichlet integral, by $|\nabla|f||\le|\nabla f|$ (regularize with $\sqrt{|f|^2+\delta^2}$ and use lower semicontinuity). The potential integral is unchanged. Averaging the nonnegative minimizer over the vertex group gives a nonzero ground function since its integral is positive and preserved. Normalize it.

Tensoring it with $\Omega$, or replacing one site of $\Omega$ by $\chi$, gives physical vectors in both sectors. At zero hopping they attain the separate gauge and matter lower bounds, since odd total parity requires at least one odd site in the local parity decomposition. Thus

$$
 E_+(0)=e_G-2n\epsilon,\qquad E_-(0)=e_G-2n\epsilon+\epsilon .
$$

The sectors themselves are independent of $t$. Parity on one checkerboard sublattice preserves them, fixes the site and gauge terms, and reverses $t$. Both infima are even in $t$, without a differentiability assumption.

**Local estimates for a changing background.**

For a piecewise constant history $U(\tau)$ on $[0,T]$ with finitely many intervals, put $V(\tau)=V_t(U(\tau))$ and let

$$
 Y'=-(D+V(\tau))Y,\qquad Y(0)=I .
$$

Here $V(\tau)$ denotes the hopping operator, distinct from the defining color representation. All estimates in the following local calculation hold for arbitrary unitary $32\times32$ links. There is no constraint on successive samples.

**The edge column.**

The one-particle edge matrix has 32 eigenvalues of each sign $\pm1$ by a basis change at one endpoint. Filling its positive modes shows $\|h_e\|=32$. In $\omega$ the one-body density is $I/2$ and anomalous two-point functions vanish. Indeed $v$ has one particle per slot and maximally mixed spin in each slot, so off-slot entries vanish and the empty and full contributions give the stated average. Number modulo 16 rules out anomalous pairs.

In particular compression of $h_e^2$ to the vacuum at just one endpoint $x$ gives $16I$ on the other endpoint. In a basis absorbing the link, terms with two creations or two annihilations at $x$ vanish on compression. The two mixed orders give

$$
 \tfrac12\sum_{i=1}^{32}(c_{yi}^\dagger c_{yi}+c_{yi}c_{yi}^\dagger)=16I
$$

by moving the two other-site operators past the contracted pair with even total sign. Hence $\|h_ep_x\|=\|p_xh_e\|=4$ and likewise for $y$. Each of the four output choices of vacuum or excited at $x,y$ costs at most 4 if either output site is vacuum, and at most 32 otherwise. Thus **44** bounds the sum of output block norms per input, uniformly even when each block is maximized at a different time. On the two-site vacuum the sole output has both sites odd and norm 4.

For later use, $c_i^\dagger\omega$ and $c_i\omega$ each have excitation cost $\epsilon$. For creation, $A$ commutes with $c_i^\dagger$ and the singleton calculation gives

$$
 c_i^\dagger\omega=\tfrac12(w_i+Aw_i/\sqrt{B/2}),\qquad w_i=c_i^\dagger|0\rangle .
$$

The particle-hole map below gives the annihilation statement. This also checks the frozen edge vacuum cost $2\epsilon$.

**Excitation supports.**

Write $P_S$ for the projection with $1-p_x$ exactly on sites of $S$ and $p_x$ elsewhere, and $D_S$ for the restriction of $D$ to this block. Here $S$ indexes sites. The projections preserve parity. For $S\ne\varnothing$,

$$
 D_S\ge |S|\Delta,\qquad
 D_S|_{\rm odd}\ge \epsilon+(|S|-1)\Delta . \qquad (3)
$$

The second inequality follows by resolving each excited factor by local parity. Use

$$
\begin{aligned}
 \|z\|_1&=\sum_S\|P_Sz\|,\\
 b_*(A)&=\max_I\sum_S\sup_{0\le\tau\le T}\|P_S A(\tau)P_I\| .
\end{aligned}
$$

The block norm is Hilbertian within each summand, so $\|z\|\le\|z\|_1\le 2^{n/2}\|z\|$. Inserting the intermediate projections and bounding each factor separately proves submultiplicativity of $b_*$ and its domination of the induced norm at any time. An even operator local to a set of factors can be estimated there. Move these factors to the front by the graded permutation. The operator then acts as identity on the spectators and the support projections are carried along because their local factors are even. This accounts for all CAR signs, including those of edges far apart in a linear ordering.

For even $v_S\in P_S\mathcal F$, $S\ne\varnothing$, suppress exterior vacuum factors and define $L_S(v_S)$ as the local map $|v_S\rangle\langle\Omega_S|$ on $S$, where $\Omega_S$ is the product of the site vacua there. This creator kills blocks meeting $S$ and adds $S$ on the others, with column bound $\sup_\tau\|v_S(\tau)\|$. Two intersecting creators have zero product in either order. Disjoint ones commute by evenness. Put

$$
 C=\sum_{S\ne\varnothing}L_S(v_S),\qquad
 [D,C]=\sum_{S\ne\varnothing}L_S(D_Sv_S).
$$

The commutator formula follows from the zero local vacuum energy. In particular $[D,C]$ commutes with $C$.

For any even local operator $A_Y$ on $Y$ let

$$
 \mathcal L(A_Y)=\langle\Omega,A_Y\Omega\rangle I+
 \sum_{\varnothing\ne S\subseteq Y}L_S(P_SA_Y\Omega).
$$

This extension of its vacuum column costs at most $b_*(A_Y)$ by the triangle inequality. The difference $A_Y-\mathcal L(A_Y)$ kills **every** block vacant on $Y$, by grouping $Y$ first. Enlarging $Y$ by spectators leaves the formula unchanged, so the operation extends linearly to sums.

**Counting the terms meeting a site.**

We give the estimate also for the static check below. Use factors with product vacuum as above, interactions $V_X$ on at most $m$ factors, bounds $b_X\ge b_*(V_X)$ and $\max_i\sum_{X\ni i}b_X\le J$. In the history problem $m=2$, $X$ is an edge, and $J=44d|t|$. In this counting argument $X$ labels a support. Define

$$
\begin{aligned}
 q_S&=\sup_\tau\|v_S(\tau)\|,\\
 r&=\max_i\sum_{S\ni i}|S|q_S,\\
 F_m(r)&=\sum_{k=0}^{2m}(1+k/m)\frac{(2mr)^k}{k!}.
\end{aligned}
$$

Expand $B_C=e^{-C}(\sum_X V_X)e^C$ in iterated commutators, keeping the terms separately. Each creator support $S_j$ must meet the original $X$, because the commutator operations commute and a disjoint creator could be moved innermost. In each word the creators on either side of $V_X$ must be disjoint on that side, hence there can be at most $2m$ creators. This is the commuting-creator truncation of Kirkwood–Thomas theory, here applied to even CAR blocks (compare Lemmas 1 and 2 of Bravyi, DiVincenzo and Loss cited below).

A term with ordered supports $S_1,\ldots,S_k$ is supported on $Y=X\cup\bigcup_j S_j$. Its column bound is at most $b_X2^k\prod_j q_{S_j}/k!$. For a fixed $i$, sum these majorants over terms with $i\in Y$. If $i\in X$ the cost before $2^k/k!$ is at most $J(mr)^k$. If $i\in S_j$, summing $X$ meeting $S_j$ costs at most $J|S_j|$, the marked creator then costs $r$ with this size weight, and the other choices cost $(mr)^{k-1}$. Summing over the $k$ possible marks adds at most $Jkr(mr)^{k-1}$ for $k\ge1$. This overcount proves the incident bound $JF_m(r)$.

If $J_v$ bounds the incident sum for the nonempty outputs of the original vacuum columns, the same count at orders $k\ge1$ gives

$$
 \max_i\sum_{S\ni i}\sup_\tau\|P_SB_C(\tau)\Omega\|
 \le J_v+J(F_m(r)-1). \qquad (4)
$$

Every such output requires $i\in Y$. The separate suprema in $b_*$ justify (4) without exchanging a sum for a smaller supremum. For differences on the radius $R$ ball the corresponding bound is $JF_m'(R)$ times the distance in the norm $r$. Indeed telescope the $k$ creator entries one at a time. In each of the two counts replace one factor $R$ by the difference norm, including when it is the marked factor, then sum the $k$ choices.

Finally put $W_C=B_C-\mathcal L(B_C)$. Subtract the vacuum columns term by term. Each subtraction at most doubles the bound, and only terms meeting an input support $I$ survive. Thus

$$
 \sum_S\|P_SW_C(\tau)P_I\|\le 2JF_m(r)|I| . \qquad (5)
$$

The absence of an additive term proportional to $n$ in (5) is essential.

**Relative matter propagation.**

Set $R=1/12$, $F=F_2$, $\kappa=2JF(R)$ and $\lambda=\Delta-\kappa$. Then $\gamma=\epsilon-\kappa$. Direct substitution gives

$$
 F(R)=1055/648,\qquad F'(R)=251/27,\qquad
 \kappa\le(211/648)\Delta .
$$

We solve for the evolving column by

$$
 v_S(\tau)=-\int_0^\tau e^{-(\tau-a)D_S}P_SB_{C(a)}(a)\Omega\,da,
 \qquad S\ne\varnothing . \qquad (6)
$$

Take continuous even block functions with the norm $r$ defined above. This is a complete space for each finite box and time interval. The integral maps into continuous functions, piecewise differentiable at a fixed point. By (3) integration costs at most $1/(|S|\Delta)$ times the individual source supremum. The size weight in $r$ cancels $|S|$ in this denominator. By (4), with $J_v=4d|t|=J/11$, the map on the closed radius $R$ ball has norm bound and Lipschitz bound respectively

$$
\begin{aligned}
 \frac{J}{\Delta}\big(1/11+F(R)-1\big)&<1/12,\\
 \frac{J}{\Delta}F'(R)&\le251/270<1 .
\end{aligned}
$$

This proves existence by contraction, with strict margins even at $J=\Delta/10$. The same solution runs through all switches with no reset.

Write $\alpha(\tau)=\langle\Omega,B_C(\tau)\Omega\rangle$ and

$$
 a(\tau)=\exp\left(-\int_0^\tau\alpha(b)\,db\right),\qquad
 Z=a^{-1}e^{-C}Y .
$$

Since $C$ commutes with $C'$ and with $[D,C]$, we have $e^{-C}De^C=D+[D,C]$. Equation (6) gives $C'+[D,C]=-\mathcal L(B_C)+\alpha I$. Thus on each interval

$$
 Z'=-(D+W_C)Z,\qquad Z(0)=I,\qquad Z\Omega=\Omega . \qquad (7)
$$

The last identity follows from $W_C\Omega=0$. Also $\langle\Omega|e^C=\langle\Omega|$. Consequently

$$
 \langle\Omega,Y(\tau)\Omega\rangle=a(\tau)\ne0 .
$$

To determine the sign, take the antiunitary $\Theta$ with $\Theta c_{xi}\Theta^{-1}=\sigma_x c_{xi}^\dagger$ for the checkerboard sign $\sigma_x=(-1)^{x_1+x_2+x_3}$. Map the empty state to the filled one and the ordered creation basis antilinearly to the corresponding signed hole basis. The CAR give orthonormality and the asserted action. The real site tensor goes to its adjoint since $\sigma_x^{16}=1$ and reversal costs $(-1)^{120}$. A directed hop goes to its adjoint because the coefficient is conjugated and reordering gives $-\sigma_x\sigma_y=1$.

Thus $\Theta$ preserves $D$, its simple ground line, and every generator for the same sampled links. It preserves the order of multiplication. The vacuum coefficient is real, hence strictly positive by continuity from 1 and nonvanishing. This argument also applies locally to $D_x$ for the particle-hole assertion above.

For an odd input $\xi$ let $z=Z\xi$. Differentiating each nonzero Hilbert block norm by taking the real part against its unit direction, and using the norm of the forcing at a zero block, gives by (3) and (5)

$$
\begin{aligned}
 \frac{d^+}{d\tau}\|z\|_1
 &\le -\sum_{I\ne\varnothing}
 [\epsilon+(|I|-1)\Delta-\kappa |I|]\,\|P_Iz\|\\
 &\le -\gamma\|z\|_1 .
\end{aligned}
$$

The bracket equals $\gamma+(|I|-1)\lambda$. These locally absolutely continuous norms integrate across switches. Since $b_*(C)\le\sum_S q_S\le nR$, undoing the transformation proves

$$
 \|Y(T)|_{\rm odd}\|\le C_n e^{-\gamma T}a(T),\qquad
 C_n=2^{n/2}e^{nR}. \qquad (8)
$$

For general input the same calculation on the nonempty blocks gives decay at rate $\lambda>0$ there, using $D_I\ge |I|\Delta$. There is no forcing from the empty block. Its own derivative in norm is bounded by $\kappa n$ times the sum of nonempty norms, by (5). Integration therefore gives

$$
 \|Y(T)\|\le C_n(1+\kappa n/\lambda)a(T). \qquad (9)
$$

Both prefactors are paid once per entire history. Neither depends on $T$ or the number of slices.

**Returning to the dynamical links.**

Let $G_0=K+M$ on scalars and $A_0=D+V_t(U)$ as a bounded matrix multiplier at fixed parameters. For $h>0$ the scalar $Q_h=e^{-hG_0}$ preserves nonnegativity. In fact $(I+bG_0)^{-1}f$ for $b>0$ minimizes $\|w-f\|^2+b\,\mathfrak{g}_0[w]$, where $\mathfrak{g}_0$ is the closed form of $G_0$. For $f\ge0$ taking modulus can only decrease this functional by the gradient inequality above. Uniqueness gives a nonnegative minimizer, and $(I+hG_0/l)^{-l}\to Q_h$ strongly by spectral calculus. This includes the full magnetic strength.

Put $\Phi(U)=\Omega$, a normalized physical even vector. For $h=T/N$ write $S_N=(Q_h e^{-hA_0})^N$, with $Q_h$ acting componentwise. For any essentially bounded odd $\psi$ on $X$, without any gauge condition,

$$
 |\langle\psi,S_N\psi\rangle|
 \le \|\psi\|_\infty^2 C_n e^{-\gamma T}\langle\Phi,S_N\Phi\rangle . \qquad (10)
$$

Here the essential supremum is of the fiber norm. For unrestricted parity replace $C_ne^{-\gamma T}$ by $C_n(1+\kappa n/\lambda)$.

To prove this, first use a common finite measurable partition for simple endpoint vectors and sample the link multiplier at an actual configuration in each cell. Insert the cell indicators at every multiplier and at the endpoints. The scalar coefficient for a sequence of cells is a matrix element between nonnegative indicators of successive $Q_h$ and indicator multiplications. It is nonnegative. The remaining product is the matter evolution for the corresponding samples read from right to left for time $h$ each. By (8) or (9) its matrix element is bounded in modulus by the stated factor times its **positive** vacuum coefficient. Summing restores the same product between $\Phi$ and $\Phi$.

For fixed $N$ take cells of shrinking diameter, refining also by simple approximations of the endpoints. The matrix multiplier converges uniformly by continuity on compact $X$. Bounded finite-dimensional fiber functions admit simple approximations in $L^2$ preserving the essential bound and parity, by partitioning their bounded range. This proves (10) without any gauge truncation.

For clarity the strong limit $S_N\to e^{-TH'}$ follows as follows. Write $F_h=Q_h e^{-hA_0}$ and $U_h=e^{-hH'}$. On $\operatorname{Dom}G_0=\operatorname{Dom}H'$ both derivatives at zero equal $-H'$. The difference quotients from identity are uniformly bounded for $0<h\le1$ from the graph norm of $G_0$ to Hilbert norm. This follows for $U_h,Q_h$ by integrating the semigroup derivatives and using equivalence of the two graph norms, and for $F_h$ by splitting off $Q_h(e^{-hA_0}-I)$.

For a domain vector $z$, the orbit $\{U_a z:0\le a\le T\}$ is graph-norm compact by strong continuity on $z,H'z$. A finite net gives uniform convergence of $(F_h-U_h)/h$ to zero on this orbit. Telescoping the powers costs at most $T e^{T\|A_0\|}$ times that vanishing supremum. Density and the same power bound extend convergence to all vectors.

After this limit the right vacuum matrix element is at most $e^{-T(E_++2n\epsilon)}$. If the full odd spectrum had a nonzero projection below $E_++\gamma$, it would have one below $E_++\gamma-\delta$ for some $\delta>0$, in unshifted units. By density some bounded odd $\psi$ has positive squared projection norm $b$ there. The left side of (10) in the limit is at least $b e^{-T(E_++2n\epsilon+\gamma-\delta)}$ by the spectral theorem, a contradiction as $T\to\infty$. The unrestricted comparison gives the same argument with rate zero, so the full bottom is at least $E_+$, and the physical even restriction gives the converse.

Thus all odd states are tested. We did not need to assume that one particular probe sees the lowest odd state. Taking $N\to\infty$ first and then $T\to\infty$ at fixed box and $u>0$ removes every endpoint prefactor before any variation of the box or coupling. The resulting lower bound has neither a volume cost nor an inverse electric gap.

**Uniform approach to the zero-hopping value.**

Take a normalized physical even minimizer $\psi$ and write $q_x=\langle1-p_x\rangle_\psi$, $q=n^{-1}\sum_x q_x$. The product trial with the scalar gauge ground function gives $E_++2n\epsilon\le e_G$ because a hop flips both endpoint parities. For $p=p_xp_y$ and any bounded operator $A$ with $pAp=0$, splitting $A=(1-p)A+pA(1-p)$ gives

$$
 |\langle A\rangle_\psi|\le 2\|A\|\sqrt{q_x+q_y}.
$$

Apply this to $h_e$. Using $K+M\ge e_G$, (3), $|E|\le nd/2$ and $\sum_{xy\in E}(q_x+q_y)\le dnq$ gives

$$
 \Delta nq\le64|t|\sum_{xy\in E}\sqrt{q_x+q_y}
 \le32\sqrt2\,d|t|n\sqrt q .
$$

Hence $\sqrt q\le s$, including $q=0$.

At any site let $f_x=c_{x,\nu^c,\alpha}+c_{x,\nu^c,\alpha}^\dagger$. This odd gauge-invariant unitary preserves the operator domain. By the singleton calculation, $f_xD_xf_x-D_x$ has eigenvalue $\epsilon$ on $\omega$ and is bounded above by $4\epsilon I$. Its expectation is at most $\epsilon+3\epsilon q_x$. Disjoint even terms commute with $f_x$. On an incident edge the difference $f_xh_ef_x-h_e$ has norm at most 64 and zero $p$ compression because both terms flip parity at $y$. Use $f_x\psi$ as an odd trial and average over $x$. Counting both ends gives

$$
\begin{aligned}
 \Delta_F&\le\epsilon+3\epsilon q+
 \frac{256|t|}{n}\sum_{xy\in E}\sqrt{q_x+q_y}\\
 &\le\epsilon+3\epsilon q+4\Delta s\sqrt q .
\end{aligned}
$$

Substituting $\sqrt q\le s$ proves (2). Since $d\le6$, $|t|\le\Delta/2640$ implies $J\le\Delta/10$, yielding the stated $c$ from the lower bound. In particular, along **every** sequence with $|t|/\Delta\to0$ at fixed $g>0$, even with boxes and $u>0$ varying together,

$$
 \Delta_F/\Delta\longrightarrow 1+1/\sqrt2 .
$$

The smallness test eventually holds for any such sequence. This rules out the proposed vanishing or negative limiting threshold. The argument takes no limit of Hamiltonians at $u=0$ or on an infinite lattice.
:::

## What can an odd probe detect? {#sec-ou-appa-h16-probes}

Every physical ground state $\Psi$ is even in the stated window. For bounded odd operators $A_1,A_2$ mapping physical states into physical states, the spectral theorem gives, for $\tau\ge0$,

$$
 |\langle A_1\Psi,e^{-\tau(H-E_+)}A_2\Psi\rangle|
 \le e^{-\gamma\tau}\|A_1\Psi\|\,\|A_2\Psi\| .
$$

The diagonal expression is nonnegative. Each such vector has excitation spectral measure supported in $[\gamma,\infty)$, with no assertion of an isolated pole. The bound persists for uniformly bounded probes in any existing pointwise limit.

This controls sterile fields and odd composites with charged constituents when all gauge indices are compensated. A bare nonsinglet or a Wilson line with an unsaturated boundary charge fails the physical invariance test. Even for such odd vectors in the original full space the absolute energy comparison proved above holds. It provides no subtraction of an external-source ground energy, and changes of boundary conditions, asymptotic dressing or a different regulator need their own estimates. A line joining a fermion pair can give an even observable. The bound leaves even mirror composites, gauge response and low even gauge levels uncontrolled. The sterile equality at zero hopping already shows why the threshold alone cannot identify the lightest charged species.

There is no conclusion here of a unique ground state at arbitrary coupling, a positive total gap, short-range entanglement or charged mirror removal in a theory with a light wall. Positivity for a particular vacuum amplitude or the long-time traces below supplies no local, gauge-consistent phase for an interacting four-dimensional chiral measure. In particular the rough-field issue in [Question 2](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection), involving $(I_{\bar{\mathbf5}},I_{\mathbf{10}})=(2,7)$, center charge $2\bmod5$ and electromagnetic Cartan charge $-100$, remains. Neither continuum scaling nor Lorentz symmetry, a dynamical cutoff or three-generation selection follows. The supplied classical critical-line input is unused. The representation, wall interaction and gauge dynamics in (1) remain model choices. The four questions still score $4/4$ within the model and $0/4$ from first principles.

## Multiplicities and sector maxima in the site spectrum {#sec-ou-appa-h16-ranks}

We complete the site count by hand. The configurations with no doubles or no empties number $2\cdot3^{16}-2^{16}=86\,027\,906$. To check the ranks and sector maxima within this space, select $a,b$ slots from the two halves of a normalized bracket of size $2m$. Its symmetry within each half restricts the flattening to symmetric spin bases. Flip the bits in the second half, and remove row and column signs. For counts $i,j$ of selected ones and $k,l$ of complementary ones in these bases, the entries are zero unless $i+k=j+l$, in which case they are

$$
 \frac{\sqrt{\binom ai\binom bj\binom{m-a}k\binom{m-b}l}}
 {\sqrt{m+1}\binom m{i+k}} . \qquad (11)
$$

The square roots count strings in each normalized symmetric basis vector.

If $a+b\le m$, in each block $i-j=l-k$ the map $(i,j)\mapsto(k,l)=(j,i)$ injects row indices into columns. The allowed $i$ and $k$ are consecutive. After diagonal rescaling, the square minor using the first as many columns as rows is positive definite because

$$
 \frac1{(m+1)\binom mh}=\int_0^1 x^h(1-x)^{m-h}\,dx .
$$

Indeed with $h_0$ the sum of the first row and column indices $i,k$, the minor is proportional to the Gram matrix of successive powers of $x/(1-x)$ against $x^{h_0}(1-x)^{m-h_0}dx$. The powers are independent and the matrix entries finite. Transposing handles $a+b>m$. Thus the rank is

$$
 \min\{(a+1)(b+1),(m-a+1)(m-b+1)\}.
$$

Sum this expression with weights $\binom ma\binom mb$ at $a+b=0,\ldots,m$. For $m=2$ the sums are $(1,8,22)$ and for $m=6$ they are $(1,24,234,1240,4095,9072,14028)$. Reflection about $m$ gives totals $40$ and $43360$. The two factors multiply, the empty and full cuts belong to the chain, and each positive singular value contributes both signs. The nonzero eigenvalue count with multiplicities is $2(40\cdot43360-2)+2=3\,468\,798$. Rank one for a proper nonempty cut requires exactly a whole bracket. These two cuts give the two first excited singlets. Indeed the quark and lepton tensors separately have zero charge and invariant spin contractions, and the maps to their paired states intertwine these symmetries.

For the largest squared singular value take $a\ge b$ by exchange. Before the basis changes the reduced density commutes with spin on $\operatorname{Sym}^a\mathbb C^2\otimes\operatorname{Sym}^b\mathbb C^2$. Its spins are $(a+b)/2-h$, $0\le h\le b$, each once, as seen by multiplying the two weight sums and subtracting successive multiplicities. All meet magnetic weight $(a-b)/2$, taking bit 0 as up. This is $i=j$ in (11), since the original selected number of ones was $i+b-j$. Thus that block contains the top eigenvalue of the reduced density. Let $N$ be the matrix (11) on $i=j,k=l$ and put

$$
 x_i=\sqrt{\binom bi/\binom ai},\qquad y_k=\sqrt{\binom{m-a}k/\binom{m-b}k}.
$$

Then $Ny=\sqrt{m+1}\,x/(a+1)$ and $N^*x=\sqrt{m+1}\,y/(m-b+1)$. For the first identity the sum after taking out the row factor is
$\sum_k\binom{m-a}k/\binom m{i+k}=(m+1)/[(a+1)\binom ai]$
by the integral above and the binomial theorem. For the second sum use $b$ in place of $m-a$ and $k$ in place of $i$. Scaling $NN^*$ by the positive vector $x$ makes its row sums constant, so its eigenvalue on $x$ is the maximum. This gives

$$
 f_m(a,b)=\frac{m+1}{(a+1)(m-b+1)}\qquad(a\ge b).
$$

At fixed $h=a+b$ both denominator factors increase with $a$, giving the maximum $f_m^*(h)$ at $(\lceil h/2\rceil,\lfloor h/2\rfloor)$. Taking $\max_{0\le j\le4} f_2^*(j) f_6^*(N-j)$ with invalid counts omitted yields the values of $\|A|_{\mathcal H_N}\|^2/B$ for site occupation $N=0,\ldots,8$,

$$
 (1,1/2,3/4,1/2,1,1/2,7/12,7/18,7/15).
$$

Complementation reflects the list through 16. Above 16 a double is inevitable and $A$ vanishes.

## Total gaps for frozen links and strong electric fields {#sec-ou-appa-h16-static}

Here we derive the two total-gap estimates of [§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) by hand. Their sufficient conditions explain why a separate comparison is needed for arbitrary $u$.

**Static estimate.** Use a sum $D_f$ of nonnegative free terms with simple product vacuum $\Omega_f$ and minimum one-factor gap $D_*>0$. Use the stationary form of the support count above, including link factors with even grading when needed. For $B_C=e^{-C}V_{\rm pert}e^C$ solve

$$
 v_S=-(D_f|_S)^{-1}P_SB_C\Omega_f,\qquad S\ne\varnothing .
$$

The inverse costs at most $(|S|D_*)^{-1}$. By (4) the ball and difference tests at radius $R$ are

$$
 [J_v+J(F_m(R)-1)]/D_*<R,\qquad JF'_m(R)/D_*<1 .
$$

When these hold, contraction gives a fixed point. Each vector is in the corresponding free domain by inversion. A creator preserves the full domain, since on the local factors it takes a vacuum functional and inserts a domain vector, commuting with the outside free energy. Equivalently its commutator formula on the product eigenvector core extends boundedly and graph closure gives the domain assertion. Both exponentials are finite polynomials by the overlap rule.

Conjugation gives $\alpha I+D_f+W_C$ for $\alpha=\langle\Omega_f,B_C\Omega_f\rangle$. The vacuum is an eigenvector, so $\alpha$ is real for selfadjoint initial data. On the quotient by this line, identified with the nonempty blocks, (5) yields for $\operatorname{Re}z<D_*-2JF_m(R)$, provided $2JF_m(R)<D_*$,

$$
 \|W_C(D_f-z)^{-1}\|_{1\to1}
 \le\max_{1\le l\le n_f}
 \frac{2JF_m(R)l}{lD_*-\operatorname{Re}z}<1 ,
$$

Here $n_f$ counts the factors, and both operators are compressed to the quotient. There are finitely many blocks even for infinite-dimensional links, so the support sum norm is equivalent to Hilbert norm. Neumann inversion on the quotient and triangular inversion on the full space isolate the simple bottom $\alpha$ with gap at least $D_*-2JF_m(R)$. The ground vector $e^C\Omega_f$ has vacuum component one. Uniqueness and this overlap make it invariant under all common unitary symmetries fixing $\Omega_f$, including parity and, when applicable, Gauss transformations.

The strict tests persist in a complex neighborhood of the bounded perturbation coefficients, so iteration converges locally uniformly there to a holomorphic vector. Normalizing gives a real analytic branch on real parameters. The isolated spectral projection is locally holomorphic by the resolvent series on a small enclosing circle.

**Frozen links.** For a finite simple graph of degree $d\le6$ with arbitrary fixed unitary 32-mode links take $m=2$, $D_*=\Delta$, $J=128d|t|$ (four outputs each bounded by 32), $J_v=4d|t|$, $R=1/12$. At $|t|\le\Delta/7680$, $J/\Delta\le1/10$. The ball bound is at most $(1/32+1055/648-1)/10<1/12$ and the difference bound at most $251/270$. This gives the published unique ground state and gap at least $437\Delta/648$. No bipartite sign argument was needed for this static check. For a real negative site coefficient the same static conclusions use its absolute value by the common number rotation $e^{i\pi N_{\rm total}/16}$, which changes the vertex sign and preserves hopping.

**Dynamical strong-electric regime.** For a compact connected Lie gauge group preserving the site interaction, use a positive bi-invariant electric Casimir and a unitary covariant hopping link. Include the normalized constant on each link as its simple electric vacuum, since zero gradient means constant on the connected group. For magnetic terms $-\beta_B\operatorname{ReTr}_{R_B} U_p$ on four-link squares with $\dim R_B\le16$, write $b$ for maximum link incidence, bounded in the stated simple-graph setting by $(d-1)^2$ and here by 4. Use

$$
\begin{aligned}
 D_*&=\Delta_0=\min(\Delta,u^2 C_2^{\min}/2),\\
 J&=J_0=\max\{128d|t|,128|t|+256b|\beta_B|\}.
\end{aligned}
$$

The two endpoint estimates above hold pointwise for a multiplication link. Each endpoint output choice splits into two link outputs, costing at most $2\cdot44|t|\le128|t|$ in total. The plaquette has at most sixteen output blocks of norm at most $16|\beta_B|$ each. Take $J_v\le J_0$, $m=4$, $R=1/32$. Here $F_4(R)=11444385/8388608<3/2$ and $F'_4(R)<14$. At $J_0/\Delta_0\le1/64$ the tests hold since $3/128<1/32$ and $14/64<1$. The unique full ground state is physical and even, with physical gap at least $61\Delta_0/64$.

In (1) $R_B=V\oplus W$, $\beta_B=u^{-2}$ up to an additive energy constant, and the electric gap is $3u^2/10$. On boxes with a square the magnetic ratio grows as $u^{-4}$ at small $u$. Even without squares the scale in that sufficient hopping test collapses on a graph with links. The zero-magnetic strip calculation below concerns an even electric shell. A frozen matter eigenvector depending on the links also incurs electric derivatives. None of these comparisons supplies (8).

### Can five faces determine the response of a cube? {#sec-ou-appa-h16-cube}

At the pure-electric reference point, fix matter in its decoupled singlet vacuum and choose an elementary cube in a finite four-dimensional lattice with open boundaries. The constant gauge vacuum gives independent Haar links. The weak adjoint projection $G_6\to\mathrm{SO}(3)$ preserves normalized Haar measure, so the trace $X(q)=4(\operatorname{Re}q)^2-1$ can be integrated on the $\mathrm{SU}(2)$ cover. Fix the four vertical links and three bottom edges to the identity. The four side holonomies $P_i$ and the bottom holonomy $B$ are then independent Haar variables, and the top holonomy is $P_1^{-1}\cdots P_4^{-1}B$. With any four free faces fixed, the top is a left and right translate of the remaining free face or its inverse, so any five faces are independent.

For $q=(w,u)$, the factorial identity in §11.2 of *Omega Math* gives the Haar moments $\mathbb E w^2=1/4$, $\mathbb E w^4=1/8$, and $\mathbb E w^2u_1^2=1/24$. Write $r=(s,v)$, expand $\operatorname{Re}(q^{-1}r)=ws+u\cdot v$, and discard terms odd in any coordinate. This gives $\mathbb E X=0$ and $\mathbb E[X(q)X(q^{-1}r)]=2s^2+2|v|^2/3-1=X(r)/3$. Integrating the four sides in order gives the six-face moment $3^{-4}\mathbb E X(B)^2=1/81$.

Let $A$ be the product of any five face traces and add $-\eta\sum_f X_f$, counting each plaquette once. In $H_E X_f=E_{\rm ad}X_f$, $E_{\rm ad}$ sums the adjoint Casimir energies of the four links, so the normalized vacuum has derivative $E_{\rm ad}^{-1}\sum_f X_f$ at zero coupling. Each selected face gives $\mathbb E[AX_f]=0$ by independence and centering. A plaquette outside the cube gives zero by integration over a link outside the cube. The omitted face therefore gives the full slope $2/(81E_{\rm ad})$. Six independently sampled Haar faces retain every five-face marginal and give zero in the same response formula. A quadrature estimate of the joint moment thus gives a pure-electric slope estimate with absolute error scaled by $2/E_{\rm ad}$. [Factorial Haar moments](https://github.com/the-omega-institute/trureturing-books/blob/360b799091c5cbbb9d9ce4ceeac892c8bd5207ee/books/omega-math/zh/ch11-pi-free-haar-integration.md#L71)

### The first electric shell on an open strip {#sec-ou-appa-h16-strip}

Here $\Delta E_{\mathrm{site}}=\Delta$ and $\gamma_p(t,0)$ denotes the total physical gap.

Consider an open strip of $p\ge1$ edge-sharing squares with dynamical $G_6$ links, zero magnetic coupling, and $\Delta E_{\mathrm{site}}\ge6\delta>0$, where $\delta=3g_{\mathrm{YM}}^2/10$. With matter in its vacuum, a nontrivial physical electric support cannot have a leaf, because a single nontrivial link has no invariant vector at its endpoint. The shortest loops are the squares, and a five-edge support containing a square still has a leaf. The two lowest positive Casimirs are $3/5$ and $9/10$. Thus the first physical energy $L=4\delta$ has two states per face, carrying charges $\pm6$, and the rest of the excited spectrum starts at or above $6\delta$.

A hop flips both endpoint parities, so two hops can return the matter to vacuum only on the same edge. The other link labels persist, which makes the second-order matrix diagonal on the loop states. On an empty edge the contribution cancels the corresponding vacuum shift. On an occupied edge, each direction through a representation $r$ has squared weight $d_r/2$ from the two spin copies and the half-occupation at each endpoint. Put $D_r=2\epsilon+g_{\mathrm{YM}}^2C_2(r)/2$ and $x_r=g_{\mathrm{YM}}^2q_r/10$. The abelian Casimir $q^2/60$ changes the virtual energy cost from $D_r$ to $D_r\pm x_r$ when the link already carries loop charge. Both costs are positive. With $(d_r,q_r)=(6,1),(3,-4),(3,2),(2,-3),(1,6),(1,0)$, summing over the four edges gives the same gap coefficient on every loop state:

$$
\begin{aligned}
 a_t&=-4\sum_r\frac{d_r}{2}\left(\frac1{D_r+x_r}+\frac1{D_r-x_r}-\frac2{D_r}\right)\\
     &=-4\sum_r\frac{d_r x_r^2}{D_r(D_r^2-x_r^2)}<0.
\end{aligned}
$$

A uniform remainder makes the sign apply at one fixed hopping strength for all lengths. In top–bottom column order a hop touches at most four factors, including the intervening parity. That parity preserves its support block, leaving at most eight output blocks of norm at most $32$. At most four hopping terms touch any factor, so $J=1024|t|$ bounds the sum of incident column norms. In the support-block conjugation above, with creator norm $r=\max_i\sum_{S\ni i}|S|\|v_S\|$, anchoring an order-$k$ commutator in the interaction or a creator gives the two bounds $J(4r)^k$ and $Jkr(4r)^{k-1}$, with the second term absent for $k=0$. Summing with $2^k/k!$ gives $JF(r)$ for $F(r)=(1+2r)e^{8r}$. The free inverse supplies $1/\delta$ in the weighted norm. Since $F(1/32)<3/2$ and $F'(1/32)<14$, the fixed point has $r\le3J/(2\delta)$ for $J/\delta\le1/128$. Subtracting each local vacuum column leaves a bound of $3J|S|$ on an input with support $S$.

On the physical vacuum quotient this gives a gap floor of $4(1-3J/\delta)\delta$. The first shell uses four links, and $x/|x-z|\le6$ for $x\ge6\delta$ and $|z-L|\le\delta/2$. The Schur correction therefore has norm at most $12J/(1-18J/\delta)<\delta/8$ on this disk when $|t|\le t_*=\delta/(128\cdot1024)$.

Spectral continuity keeps the first shell inside the disk. Parity on one sublattice fixes the free vacuum and shell and reverses $t$, so the correction is even in $t$. Its quadratic coefficient at $z=L$ is $a_t$ times the identity by the calculation above. With $\ell=|t|/t_*\le1/2$, a shell eigenvalue satisfies $|z-L|\le(\delta/8)\ell^2$. Cauchy estimates bound the higher even terms by $(\delta/8)\ell^4/(1-\ell^2)$ and the change in the quadratic term from $L$ to $z$ by $(\delta/8)\ell^4/(4-\ell^2)$. Hence

$$
 \big|\gamma_p(t,0)-L-a_t t^2\big|\le\frac{\delta}{5}\ell^4.
$$

Every finite strip therefore has $\gamma_p(t,0)<L$ for $0<|t|<\min\{t_*/2,t_*^2\sqrt{5|a_t|/\delta}\}$. Passing from fixed-width strips in the strong-electric regime to an interacting chiral continuum limit still requires control as the width grows and the electric coupling weakens.

## A closed-time sign and parity comparison {#sec-ou-appa-h16-traces}

A separate estimate works directly on traces and has a prefactor linear in the number of space-time cells in the logarithmic comparison. It requires a smaller hopping window. It is independent of the proof of (2).

::: {.proposition #pro-ou-appa-h16-twisted-traces title="Positivity and parity comparison for closed-time twisted traces" status="written-proof" proof="pf-ou-appa-h16-twisted-traces" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix A, H16 twisted traces (12)" request="https://github.com/the-omega-institute/trureturing-requests/issues/2150"}
In the model (1), let $0<|t|\le2^{-39}\Delta$, $L_0=2^{-34}/|t|$, $\beta=N L_0$ with integer $N\ge32$, and $\mu=\epsilon-16/L_0=\epsilon-2^{38}|t|$. Thus $\Delta L_0\ge32$ and $\mu\ge\epsilon-\Delta/2>0$. For any piecewise constant link history on $[0,\beta]$ with finitely many pieces and any $k\in G^\Lambda$, use $Y'=-(D+V_t(U(\tau)))Y$, $Y(0)=I$, and define

$$
\begin{aligned}
 Z(1)&=\operatorname{Tr}_{\mathcal F}(\Gamma(k)Y(\beta)),\\
 Z(-1)&=\operatorname{Tr}_{\mathcal F}(P\Gamma(k)Y(\beta)).
\end{aligned}
$$

Then

$$
\begin{aligned}
 Z(1),Z(-1)&>0,\\
 |\log Z(1)-\log Z(-1)|&\le 2nN e^{-\mu\beta}.
\end{aligned}\qquad (12)
$$

This also holds at zero hopping for any $L_0\ge32/\Delta$ with $\mu=\epsilon-16/L_0$. For the physical even and odd heat traces $\mathcal Z_\pm$ of $H'$,

$$
 0<\frac{\mathcal Z_-}{\mathcal Z_++\mathcal Z_-}
 \le \frac{1-\exp(-2nN e^{-\mu\beta})}{2}\le nN e^{-\mu\beta}.
$$

For $t\ne0$ one has $E_--\min(E_+,E_-)\ge\mu$.
:::

::: {.proof #pf-ou-appa-h16-twisted-traces}
The map $\Theta$ commutes with site parities because each site has 32 modes. It commutes with $\Gamma(k)$ too. Conjugating this unitary by $\Theta$ gives the same action on the CAR generators by unitarity of the one-particle matrices. The possible scalar is one by acting on the empty state, since the filled state transforms by $\det L(k_x)=1$ at every site. Thus traces of products of these invariant factors are real, including insertions of the projections $p_x$ and the parity projections.

**Intervals and connected sets.**

On each of $N$ consecutive time intervals expand the matter propagator in the ordered Dyson series in the hopping. This series converges absolutely in norm by boundedness and free contraction. Group by the set $F$ of distinct edges used, with endpoint set $Y_F$. Split each untouched site's free evolution as $p_x+(1-p_x)e^{-L_0D_x}$. Let $I$ denote the sites using the second summand. The occupied set of this interval is $S=Y_F\cup I$. All remaining sites have the rank-one vacuum projector. Absorb the final $\Gamma(k)$ at the output of the last interval. It preserves parity locally and fixes each vacuum.

If $F$ splits on disjoint vertex sets the corresponding ordered series factors. The interactions on disjoint sets are even, the free evolutions combine on each individual set, and the interleavings partition the product of ordered time simplexes up to null boundaries. For $f=|F|$, $i=|I|$, the norm of a grouped term is bounded by

$$
 (e^{32 L_0|t|}-1)^f e^{-\Delta L_0 i}.
$$

Indeed edge multiplicities $n_e\ge1$ cost at most $\prod_{e\in F}(32L_0|t|)^{n_e}/n_e!$ after counting orders. The first base is at most $2^{-28}$ by $e^x-1\le2x$ for $0\le x\le2^{-29}$. If parity on $S$ is odd, either $Y_F$ is odd throughout the interval, at additional free cost $\epsilon L_0$, or some idle site in $I$ is odd, replacing its $\Delta L_0$ by $\epsilon L_0$. These parity subspaces are invariant and orthogonal. After setting aside $\mu L_0$ the exceptional idle site still supplies $e^{-16}\le2^{-14}$. Since $|S|\le2f+i$, the norm on parity $r=0,1$ is at most

$$
 2^{-14|S|}e^{-r\mu L_0}.
$$

An empty slice has zero odd restriction.

Join neighboring occupied cells in $\Lambda\times(\mathbb Z/N)$ horizontally by lattice adjacency and vertically at the same site. The connected components $\rho$ have pairwise distance greater than one. For a component fix the edge choices in each of its slices $S_j(\rho)$, with other occupied sites idle. Define its product by the interval factors just described, padding the complement of each slice with vacuum projectors. Let $a_{\rho,r}$ be the sum over these choices of the trace of that product restricted to parity $r$. These numbers are real by the antiunitary argument.

At $z=\pm1$ the exact trace is

$$
 Z(z)=\sum_{\mathcal R}\prod_{\rho\in\mathcal R}(a_{\rho,0}+z a_{\rho,1}), \qquad (13)
$$

where $\mathcal R$ runs over compatible families, including the empty family. To verify the CAR signs, at the cut between two successive intervals only sites occupied on both sides can differ from $\omega$. This follows by inserting the two exterior vacuum projections, including at closure since the twist fixes the vacuum. Each such intersection splits over the same components by vertical adjacency.

Order the components once around the circle and order sites within each by a fixed order. Identify each cut space with the ordered tensor product on these intersections, inserting even $\omega$ elsewhere. In either neighboring interval the order restricts to exactly that cut order, because moving the padded even vacua gives sign $+1$. Thus in the graded permutation to component order the even interval factors act as ordinary tensor factors between the two cut spaces. Basis changes cancel at each cut including the trace closure. Each factor preserves the parity of its component, so the ordinary trace factors and $P$ supplies precisely the product of the component signs. Conversely compatible components and their internal choices determine the occupied sets and edge choices uniquely. This proves (13). Intermediate real $z$ will refer to this polynomial.

Write $m=|\rho|$. The product for one component has rank at most $\min_j (2^{32})^{|S_j(\rho)|}\le 2^{32m/N}\le2^m$ because the outside projections have rank one. In the parity restriction its trace is bounded by this rank times the product of the restricted norms. A nonzero odd term must have odd parity on its occupied slice in every interval. At most $3m$ horizontal edges are available by the degree bound, giving at most $2^{3m}$ choices and forcing the idle sets. Consequently

$$
 |a_{\rho,r}|\le2^{-10m}e^{-r\mu\beta}. \qquad (14)
$$

**Deletion estimate and gauge integration.**

For any set $D'$ of cells restrict (13) to components contained in $D'$ and call the result $Z_{D'}(z)$. A connected set of size $m$ containing a prescribed cell has at most $64^{m-1}$ choices, by a walk traversing a spanning tree in $2(m-1)$ steps on a graph of degree at most eight. Its closed neighborhood $N[\rho]$ has size at most $9m$.

For real $|z|\le1$, induct on $|D'|$ from $Z_\varnothing=1$ to show positivity and $Z_{D'\setminus\{x\}}/Z_{D'}\le e^{1/10}$ for every $x\in D'$. Separating the component containing $x$ gives

$$
 Z_{D'}=Z_{D'\setminus\{x\}}+
 \sum_{x\in\rho\subseteq D'}(a_{\rho,0}+za_{\rho,1}) Z_{D'\setminus N[\rho]}.
$$

Divide by the first term. The deletion ratios in the sum cost at most $e^{9m/10}$ by successive applications on smaller sets. By (14) the absolute deviation from one is bounded by

$$
 2\sum_{m\ge1}64^{m-1}(3/1024)^m=6/832<1-e^{-1/10}.
$$

Reality proves the induction. Differentiation marks one component with weight $a_{\rho,1}$ and leaves its neighborhood deleted. Using the same bound now on the full set, summing over possible marked cells and retaining $e^{-\mu\beta}$ gives $|(\log Z)'|\le nN e^{-\mu\beta}$. Integration proves (12).

For the coupled traces use $(e^{-hK}e^{-hB_0})^l$, $B_0=M+D+V_t$, $h=\beta/l$, with simultaneous vertex transformation and optional $P$ in the trace. The scalar heat kernel is continuous for positive time by the Peter–Weyl series (dimensions grow polynomially in the labels and Casimirs quadratically), and nonnegative by the resolvent argument above with $M=0$.

The twisted trace integrates a product of these kernels with one endpoint translated by the vertex action, times the positive magnetic exponentials and the matter trace in (12). This follows by kernel composition and taking the diagonal, or by splitting one heat factor in halves and pairing the two Hilbert–Schmidt kernels. Hence the two traces satisfy the multiplicative bounds with factors $\exp(\pm 2nN e^{-\mu\beta})$, also after vertex Haar averaging.

Here is the trace limit in detail. Expand the bounded exponentials in powers of $B_0$. Write $A_\beta=2^{32n}\operatorname{Tr}_{X}(e^{-\beta K})<\infty$ with scalar trace on $L^2(X)$. At order $j$ the trace norms sum to at most $A_\beta(\beta\|B_0\|)^j/j!$. Indeed for free intervals $\tau_i$ summing to $\beta$, Schatten Hölder with exponents $\beta/\tau_i$ gives a product of heat norms $A_\beta$ by spectral calculus, using operator norm for zero intervals. Insertions of bounded factors contribute their norms and twists are unitary. The multinomial sum gives the factorial.

For fixed $j$ distinct ordered grid times give the time-simplex Riemann sum. Repeated times cost $O(l^{-1})$ for fixed $j$ by counting at most $O(l^{j-1})$ tuples with weights at most $h^j$. Inside the simplex the trace integrand is continuous by positive-time trace-norm continuity and uniformly bounded by the same product estimate, so boundary layers contribute arbitrarily little.

The limiting ordered integrals sum to $e^{-\beta H'}$ by iterating the bounded perturbation Duhamel identity (differentiate $e^{-(\beta-a)K}e^{-aH'}$ on the common domain, then extend by density). The operator-norm remainder tends to zero by the simplex factorial, and the displayed trace-norm bound ensures the series also converges in trace norm. These bounds permit both summation and Haar integration.

If $\mathcal Z_\pm$ are the shifted physical parity heat traces, the two Haar averages in the limit are $\mathcal Z_++\mathcal Z_-$ and $\mathcal Z_+-\mathcal Z_-$. Thus

$$
 0<\frac{\mathcal Z_-}{\mathcal Z_++\mathcal Z_-}
 \le \frac{1-\exp(-2nN e^{-\mu\beta})}{2}\le nN e^{-\mu\beta}.
$$

At fixed parameters with $t\ne0$, sending $N\to\infty$ gives $E_--\min(E_+,E_-)\ge\mu$, since each trace after factoring out its lowest exponential tends to the finite ground multiplicity by domination at a fixed positive time. This confirms a positive threshold in the smaller window. The trace signs concern precisely the twists, Hamiltonian and times in this appendix.
:::

## Sources and stability hypotheses {#sec-ou-appa-h16-sources}

*Omega Unification*, Chapter 7, [English](https://github.com/the-omega-institute/trureturing-books/blob/0b19594c6b1876bd84c2f5908ce77a426eb99e30/books/omega-unification/en/ch07-chiral-three-generations.md) and [Chinese](https://github.com/the-omega-institute/trureturing-books/blob/0b19594c6b1876bd84c2f5908ce77a426eb99e30/books/omega-unification/zh/ch07-chiral-three-generations.md), §§7.3.3–4 and the open problem for Question 2. The wall estimates in §7.3.4 are the direct context for (2). Retaining only those results would leave the physical parity comparison at arbitrarily weak electric coupling undecided.

S. Bravyi, D. DiVincenzo and D. Loss, [arXiv:0707.1894](https://arxiv.org/pdf/0707.1894), equation (1), Theorem 1 and Lemmas 1, 2 and 4. The static qubit theorem uses positive one-site penalties and weak two-qubit interactions on a bounded-degree graph. Its commuting creation operators and finite commutator expansion motivate the support count above. The graded time-dependent comparison and the gauge limit are proved here directly.

D. A. Yarotsky, [Ground states in relatively bounded quantum perturbations of classical lattice systems](https://arxiv.org/pdf/math-ph/0412040), pp. 2–4, (1)–(5), Theorems 1–2. The periodic cubic setup permits infinite local dimension but uses translation-invariant classical product partitions and a locally simple product ground state with gap normalized to at least one. The first theorem needs small relative and bounded form constants. The second permits relative constant $\alpha<1$ with a bounded part at most $\delta(1-\alpha)^{\kappa'(\nu+1)}$ for $\kappa'>1$ in dimension $\nu$. The pure relative part annihilates the local vacuum in form sense. A matter-only reference leaves links free. With the electric reference the plaquette creates a nonconstant column from Haar of order $u^{-2}$ before division by the shrinking gap. Including both gauge terms furnishes no such product diagonalization.

S. Bravyi, M. Hastings and S. Michalakis, [Topological quantum order: stability under local perturbations](https://arxiv.org/pdf/1001.0344), Theorem 1 and §§2.1–2.2. The separated-band theorem uses finite local dimensions, commuting frustration-free projectors, local indistinguishability and consistency of kernels of reduced global and buffered local ground projectors, with sufficiently weak exponentially decaying interactions. The more general commuting setup there still requires local gaps. The link spaces here are infinite dimensional. Electric and nonconstant plaquette terms fail to commute already on constants, and the free-link degeneracy left by a matter-only projector permits nonscalar local compressions. Neither of these two stability results is used as a stability premise.
