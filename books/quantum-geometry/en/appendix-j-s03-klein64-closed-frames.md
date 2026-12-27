# J.3 Closed frames of the throat beat: classification, instability, and symmetry protection {#sec-klein64-closed-frames}

[§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) defines one beat as dephasing followed by passage through the throat. Which states return to themselves after one beat? And once a state returns, is a small deviation smoothed out or amplified? These two questions decide whether the balanced closed frame $\rho^*$ found there can serve as a stable resting point of the loop.

The answer fits in one sentence. There are many closed frames, but apart from the eight diagonal slots none survives every small perturbation; a quantity built from rational operations alone rises strictly at every beat, and from this every orbit converges to a single closed frame, and almost every initial state, in the sense of Lebesgue measure, settles in one of the eight diagonal slots, and a slot that leads by enough is sure to win; the closed frames form a skeleton shaped like a simplex with the eight slots as vertices, and a closed frame with $m$ weighted slots has at least $m-1$ unstable directions; a group of slots coherent among themselves but not with the outside competes by an effective weight that lies between its largest diagonal entry and its largest eigenvalue; the boundary between the basins of two slots is tangent, at the saddle on their edge, to the hyperplane where the two diagonal entries are equal, and departs from it by the squares of their coherences with the remaining slots; the balanced closed frames are stable only under symmetry protection, and the groups that protect them are exactly the permutation groups acting transitively on the eight slots; and once the dephasing exceeds a critical strength, the closed frames carrying coherence disappear altogether. With an arbitrary dephasing matrix with nonnegative entries the shape of the result is the same: the stable closed frames are exactly the pure states inside a class of slots that the dephasing cannot tell apart, and almost every initial state settles at one of them. If the mirror side reads out the column label at every beat, each record settles at random in one slot, and the landing probabilities are not the Born weights. The main text prepares the next beat from two real purifications; taking the table of the previous beat as the real purification, one beat contracts the mirror registers of two tables and multiplies the components with unequal row labels by $1-\eta$. If the mirror register is discarded at every beat, the next beat receives only copies of the density state, the same filter gives a different map for $0<\eta<1$, and when the largest diagonal entry is unique its slot wins. When the frame is not pure the device still acts: a mixed frame on eight slots is the same beat on sixty-four slots with a product dephasing, every orbit still converges, and almost every mixed frame still settles in the frame of a diagonal slot; a frame with no coherence at all evolves by $T_{\eta'}$ with $\eta'=1-(1-\eta)^2$ ([J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames)). The one-beat map itself is a `MODEL`; every conclusion on this page is a manual derivation from it, with the connectivity of real projections supplied by Cahill, Mixon and Strawn. Two further literature results are used: the Łojasiewicz gradient inequality in the section on convergence, and the properties of the Brouwer degree in the signed count. The last section lists what rests only on floating-point evidence (`NUM`) or is not proved.

Notation for the whole page. $\rho$ is an $8\times8$ rational real symmetric positive semidefinite matrix of trace one. $D_\eta$ multiplies every off-diagonal entry in the computational basis by $c=1-\eta$, the retention rate. $\Theta(R)=R^2/\operatorname{Tr}(R^2)$, and one beat is $T_\eta=\Theta\circ D_\eta$. The mid-beat state is $\sigma=D_\eta\rho$ and $\tau=\operatorname{Tr}\sigma^2$, so one beat sends $\rho$ to $\sigma^2/\tau$. A closed frame is a fixed point of $T_\eta$. $J$ is the all-ones matrix; a diagonal slot $E_{ii}$ is a state with a single diagonal entry equal to $1$; the horizon state is $I_8/8$.

## What closed frames look like

A closed frame satisfies the single matrix equation $\tau\rho=\sigma^2$. The equation looks loose, but it pins closed frames down tightly: the diagonal fixes a block structure, each block carries at most two eigenvalues, and a quadratic equation fixes their ratio. Throughout, $0<\eta<1$, $\rho$ is a closed frame, and $\Delta$ is the diagonal part of $\rho$.

**The diagonal fixes the blocks.** Dephasing only shrinks off-diagonal entries, so $\sigma=c\rho+\eta\Delta$. Substituting $\rho=(\sigma-\eta\Delta)/c$ into $\tau\rho=\sigma^2$ and solving gives

$$
\Delta=\frac{\sigma(\tau-c\sigma)}{\tau\eta}.
$$

So $\Delta$ is a polynomial in $\sigma$. It commutes with $\sigma$, and hence with $\rho=(\sigma-\eta\Delta)/c$. Written entry by entry, $\rho\Delta=\Delta\rho$ reads $\rho_{ij}(\rho_{ii}-\rho_{jj})=0$: there is no coherence between two indices with different diagonal entries. A closed frame therefore splits into blocks along the level sets of its diagonal.

**Each block has at most two eigenvalues.** On a block whose diagonal entries all equal $\delta$, the matrices $\sigma=c\rho+\eta\delta I$ and $\rho$ are diagonalized together, and every eigenvalue $\lambda$ of $\rho$ satisfies

$$
\tau\lambda=(c\lambda+\eta\delta)^2 .
$$

This is a quadratic equation in $\lambda$, so it has at most two roots. When there are two, the product of the roots is $\lambda_+\lambda_-=\bigl(\tfrac{\eta}{c}\bigr)^2\delta^2$, hence $\lambda_->0$. When there is only one, it equals the diagonal value and the block has a flat spectrum, $\rho=\delta I$.

**A quadratic fixes the ratio.** Let the block have size $m$, let $\lambda_+$ have multiplicity $k$, and put $\mu=\lambda_+/\delta$; then $\lambda_-/\delta=\eta^2/(c^2\mu)$. The trace of the block is $k\lambda_++(m-k)\lambda_-=m\delta$, which becomes

$$
k\mu^2-m\mu+(m-k)\frac{\eta^2}{c^2}=0 .
$$

**Conversely, these conditions suffice.** Choose disjoint blocks of indices and set every entry outside them to zero. On each block choose an orthogonal projection $\Pi$ of rank $k$ whose diagonal entries all equal $k/m$, and a root $\mu$ of the equation above, and set $\rho=\delta\bigl[\mu\Pi+\tfrac{\eta^2}{c^2\mu}(I-\Pi)\bigr]$ on the block, with $\delta=\tau\mu/(c\mu+\eta)^2$. Flat blocks and one-point blocks take $\delta=\tau$. Finally, total trace one determines $\tau$. Every state assembled this way is a closed frame. The check has two steps. The diagonal entries of the block are $\delta\bigl[\mu\tfrac km+\tfrac{\eta^2}{c^2\mu}\tfrac{m-k}{m}\bigr]$, which equal $\delta$ by the quadratic above. The two eigenvalues of $\sigma$ on the block are $\delta(c\mu+\eta)$ and $\eta\delta(c\mu+\eta)/(c\mu)$; by the choice of $\delta$, their squares are $\tau\lambda_+$ and $\tau\lambda_-$.

**At half strength, dimension and weight trade places.** At $\eta=\tfrac12$ we have $\eta/c=1$, and the quadratic factors as $(\mu-1)\bigl(k\mu-(m-k)\bigr)$: the two eigenvalues are inverse to each other about the diagonal value, $\lambda_+\lambda_-=\delta^2$. For the full block, $m=8$ and $\delta=\tfrac18$,

$$
\lambda_+=\frac{8-k}{8k},\qquad \lambda_-=\frac{k}{8(8-k)},\qquad k=1,2,3 .
$$

The $k$-dimensional subspace carries total weight $(8-k)/8$ and its complement carries $k/8$: dimension and weight trade places. The three cases are $\tfrac78,\ \tfrac1{56}$ for $k=1$; $\tfrac38,\ \tfrac1{24}$ for $k=2$; and $\tfrac5{24},\ \tfrac3{40}$ for $k=3$. A projection with constant diagonal $k/8$ can be taken to be the sum of the projections onto $k$ Walsh characters (see the section on symmetry protection below). With $k=1$ and the trivial character this is the state $\rho^*=(I_8+6J_8)/56$ of the main text.

**Equal-amplitude blocks.** On $m$ slots take $\rho=(1-x)I_m/m+xJ_m/m$, with all other entries zero. One beat preserves this shape:

$$
x\mapsto\Phi_m(x)=\frac{2cx+(m-2)c^2x^2}{1+(m-1)c^2x^2} .
$$

The closed frames other than the flat state ($x=0$) satisfy

$$
(m-1)c^2x^2-(m-2)c^2x+(1-2c)=0 .
$$

For $m=8$ this is $7c^2x^2-6c^2x+(2\eta-1)=0$. Every one-block closed frame with a simple $\lambda_+$ has this shape up to conjugation by a diagonal sign matrix: a rank-one projection with constant diagonal $1/m$ is spanned by a vector whose entries are all $\pm1/\sqrt m$.

**Rank-two blocks: closed equilateral polygons (manual derivation).** When $\lambda_+$ is double, one needs a rank-two projection with constant diagonal $2/m$. Such projections can all be written down: take $m$ angles $\theta_1,\dots,\theta_m$ and put

$$
\Pi_{ij}=\frac2m\cos(\theta_i-\theta_j),\qquad \sum_{l=1}^m e^{2\mathrm i\theta_l}=0 .
$$

The condition on the right says that the $m$ unit vectors $e^{2\mathrm i\theta_l}$, placed head to tail, form a closed equilateral $m$-gon. To check: $\Pi=\tfrac2mFF^{\!\top}$, where row $l$ of $F$ is $(\cos\theta_l,\sin\theta_l)$; $\Pi^2=\Pi$ if and only if $F^{\!\top}F=\tfrac m2I_2$, that is, $\sum_l\cos2\theta_l=\sum_l\sin2\theta_l=0$. Conversely, every rank-two projection with constant diagonal $2/m$ is of this form: write it as $UU^{\!\top}$ with $U$ having two orthonormal columns; then every row has length $\sqrt{2/m}$. Rotating all the angles together does not change $\Pi$; adding $\pi$ to a single $\theta_l$ amounts to a diagonal sign conjugation.

So this kind of block carries $m-3$ continuous parameters. For $m=3$ there is only the equilateral triangle, and the block is isolated; for $m=4$ a closed equilateral quadrilateral is a rhombus, with one parameter, its angle; for $m=8$ there are five parameters. This is where the continuous families of closed frames come from. The quadratic has real roots for $k=2$ if and only if $\eta/c\le m/\bigl(2\sqrt{2(m-2)}\bigr)$: for $m=8$ this is $\eta\le2/(2+\sqrt3)\approx0.536$ (the $\eta_c(4)$ defined below), and for $m=4$ it is $\eta\le\tfrac12$ (at equality the two eigenvalues coincide and the block degenerates into a flat block, so genuine rank-two blocks appear for $\eta<\tfrac12$). When the rhombus flattens so that its sides coincide in pairs ($\theta=(0,\tfrac\pi2,0,\tfrac\pi2)$), the block splits into two two-slot frames with coherence; so for $\eta<\tfrac12$ the direct sum of two two-slot frames with coherence is not an isolated closed frame but lies on a continuous curve of closed frames. General $k$ works the same way: $\Pi=\tfrac kmFF^{\!\top}$, the rows of $F$ are unit vectors in $\mathbb R^k$, and $F^{\!\top}F=\tfrac mkI_k$.

How do these closed frames fit into families in real matrix space? Keep the eight slot labels fixed and retain distinct matrices related by sign conjugation. For $0<c<1$, collect all active slots of the same population in one group. In a group with two spectral values, let $m$ be its size, $p=k/m$ the rank fraction of the upper spectral projection, and $t=a/b>1$ the spectral ratio. The fixed-point equation gives

$$
(1-c)pt^2-ct+(1-c)(1-p)=0,\qquad \frac{\delta}{\tau}=\frac{t}{c(1-c)(1+t)^2}.
$$

The expression on the right decreases strictly for $t>1$. Slots of equal spectral ratio share a single real projection with constant diagonal, even where components of the coherence graph split or merge along a path. Each slot has finitely many possible values of $\delta/\tau$, so its assignment stays fixed along a path. Assign each of the eight labels to an empty slot, a flat-spectrum slot or an admissible spectral ratio, requiring $k=mp$ to be integral in each ratio group. For any such assignment with nonempty support, the closed frames form a product of the projection spaces for the ratio groups. At rank one or corank one the sign choices give $2^{m-1}$ isolated points. For every other rank $2\le k\le m-2$, the projection space is path-connected. [Cahill, Mixon and Strawn, Corollary 1.3](https://arxiv.org/abs/1311.4748)

At half retention, $c=1/2$, the only ratio types to assign are $t=(1-p)/p$ with $p<1/2$. Multiply the component counts across groups, sum over the labeled assignments, and exclude the all-empty assignment. This gives **49,791 isolated points and 818 positive-dimensional path components, for a total of 50,609 path components**. Each positive-dimensional component is path connected and contains distinct diagonal sign conjugates, so it contains a continuum of real matrices. [Finite recomputation of the labeled components](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-fixed-frame-census/check_census.py)

<a name="prop-klein64-half-retention-field"></a><a name="pf-klein64-half-retention-field"></a><a name="prop-klein64-seven-slot-hasse"></a><a name="pf-klein64-seven-slot-hasse"></a>At half retention each labeled real component has a model over $\mathbb Q$ given by its projection groups. Taking the gcd of closed-point degrees gives **672 models of arithmetic index two and 49,937 of index one**. The number of components containing a rational frame is $49\,905$ or $49\,921$, according as the unrestricted seven-slot rank-three projection space has no rational point or has one. Its three-cycle fixed locus has a point over every completion and no rational point. [Index formula, fields of representatives and local-global failure](appendix-j-s03-s01-klein64-arithmetic-index.md#sec-klein64-arithmetic-index)

The unrestricted seven-slot problem reduces to a single integer metric. The standard three-dimensional dot product supports a specific set of frame sizes, and seven slots require the squared length $x^2+7y^2+7z^2$. [Three-dimensional integer frames and the seven-slot reduction](appendix-j-s03-s02-ternary-integer-tight-frames.md#sec-ternary-integer-tight-frames)

### Closed frames shared by all six readings {#klein64-common-readout-fixed-points}

Let $A$ denote the real density table shared by all six row and column readings. For $\eta=0$, a closed frame is $A=P/k$, where $P$ is an orthogonal projection of rank $k$. Compatibility gives $A_{0i}=A_{ii}$ and hence $\sum_iP_{0i}=k$. Set $s=\sum_{i=0}^7 e_i$. The orthogonal matrix $2P-I$ gives $2k-1=\langle s,(2P-I)e_0\rangle\le\sqrt8$, so $k=1$. All sixteen uniform subspace pure states are fixed by normalized squaring. [Classification of subspace pure states](ch14-s02-pauli-syndromes.md#sec-pauli-syndrome-parity)

For $0<\eta<1$, the diagonal block structure proved above gives commutation of $A$ with its diagonal part. At $\eta=1$ a closed frame is itself diagonal. Write $d_i=A_{ii}$. Compatibility turns the $0i$ entry of the commutator into $d_i(d_i-d_0)=0$. Every nonzero Gram vector has squared norm $d_0$ and inner product $d_0$ with the origin vector of the same norm. These vectors therefore coincide, so $A$ has rank one. If $h$ diagonal entries are positive, $D_\eta A$ is bounded below by $\eta I_h/h$ on their support and its square still has rank $h$. Closure forces $h=1$, leaving only $E_{00}$. For instance, starting from the uniform pure state on all eight indices at $\eta=1/2$, one beat leaves each $ii$ entry larger than its $0i$ entry by $1/88$ for $i\ne0$ (hand derivation).

## Linearization and an instability criterion

A closed frame returns to itself exactly. But if the initial state is off by a little, by what factor does the deviation grow per beat? Differentiating at a closed frame along a traceless symmetric perturbation $Y$ gives

$$
DT(Y)=L(Y)-\operatorname{Tr}\bigl(L(Y)\bigr)\rho,\qquad L(Y)=\frac{\sigma\,D_\eta Y+D_\eta Y\,\sigma}{\tau}.
$$

The eigenvalues of $DT$ are called multipliers; traceless symmetric $8\times8$ matrices form a $35$-dimensional space, so there are $35$ multipliers counted with multiplicity. Since $L(\rho)=2\sigma^2/\tau=2\rho$, the operator $L$ is block triangular with respect to the splitting into multiples of $\rho$ plus traceless matrices, so the spectrum of $L$ on all symmetric matrices is the spectrum of $DT$ with one extra $2$. Moreover $L$ is a product of two self-adjoint operators: $A(Z)=(\sigma Z+Z\sigma)/\tau$ is positive semidefinite, and $D_\eta$ is positive definite, equal to $1$ on diagonal matrices and to $c$ on matrices with zero diagonal. Hence $L=A\circ D_\eta$ is similar to the symmetric positive semidefinite operator $D_\eta^{1/2}AD_\eta^{1/2}$, and all multipliers are nonnegative real numbers.

First, three closed frames.

| Closed frame | Multipliers (multiplicity) | Conclusion |
|---|---|---|
| Diagonal slot $E_{ii}$ | $c$ (7), $0$ (28) | attracting for $\eta>0$ |
| Horizon $I_8/8$ | $2$ (7, diagonal directions), $2c$ (28, coherent directions) | never attracting |
| $\rho^*$ ($\eta=\tfrac12$) | $\tfrac7{16}$ (1), $\tfrac{27\pm\sqrt{217}}{32}$ (7 each), $\tfrac14$ (20) | saddle, $\tfrac{27+\sqrt{217}}{32}\approx1.304$ |

A general closed frame does not require its full spectrum. The following criterion only needs one direction of perturbation.

**Criterion.** If a symmetric matrix $Z$ satisfies $\operatorname{Tr}(Z\rho)=0$ and

$$
2\operatorname{Tr}(Z\sigma Z)>\tau\Bigl(\lVert Z_{\rm diag}\rVert^2+\tfrac1c\lVert Z_{\rm off}\rVert^2\Bigr),
$$

then $DT$ has a multiplier greater than $1$. Here $Z_{\rm diag}$ and $Z_{\rm off}$ are the diagonal and off-diagonal parts of $Z$, and the norm is the square root of the sum of squared entries.

Here is the proof. Let $q(Z)=\langle Z,AZ\rangle-\langle Z,D_\eta^{-1}Z\rangle$; this is the difference of the two sides of the criterion divided by $\tau$. Using $\sigma^3=\tau\rho\sigma$ we get $q(\sigma)=2\operatorname{Tr}(\rho\sigma)-\operatorname{Tr}(\rho\sigma)=\operatorname{Tr}(\rho\sigma)>0$, and the cross term between $\sigma$ and $Z$ is $\langle A\sigma,Z\rangle-\langle\rho,Z\rangle=\operatorname{Tr}(\rho Z)=0$. So $q$ is positive definite on the plane spanned by $\sigma$ and $Z$. After the substitution $Z=D_\eta^{1/2}V$, this says that the symmetric operator $D_\eta^{1/2}AD_\eta^{1/2}$ has Rayleigh quotient greater than $1$ on a two-dimensional subspace, so by the min-max principle it has at least two eigenvalues greater than $1$. $L$ is similar to it; removing one eigenvalue $2$ leaves a multiplier of $DT$ greater than $1$.

**Conclusion (manual derivation).** For $0<\eta<1$, every closed frame other than the eight diagonal slots has at least one multiplier greater than $1$.

The proof needs no classification from the first section, only one direction of perturbation: enlarge one weighted slot and shrink another. Put $B_{kl}=\sigma_{kl}\rho_{kl}$, whose diagonal entries are $\rho_{kk}^2$ and whose off-diagonal entries are $c\rho_{kl}^2$, and put $b_k=\sum_lB_{kl}=(\rho\sigma)_{kk}$. For a real vector $z$, let $W=\operatorname{diag}(z)$ and $Z=W\sigma+\sigma W$, that is, $Z_{kl}=(z_k+z_l)\sigma_{kl}$. A direct computation with $\sigma^2=\tau\rho$ gives

$$
\operatorname{Tr}(Z\rho)=2\sum_kz_kb_k,\qquad 2\operatorname{Tr}(Z\sigma Z)-\tau\Bigl(\lVert Z_{\rm diag}\rVert^2+\tfrac1c\lVert Z_{\rm off}\rVert^2\Bigr)=4\tau\,z^{\!\top}Bz .
$$

The computation: the quantity in parentheses equals $\sum_{k,l}(z_k+z_l)^2B_{kl}=2\sum_kz_k^2b_k+2z^{\!\top}Bz$, while $\operatorname{Tr}(Z\sigma Z)=3\operatorname{Tr}(W\sigma W\sigma^2)+\operatorname{Tr}(W^2\sigma^3)=\tau\bigl(3z^{\!\top}Bz+\sum_kz_k^2b_k\bigr)$.

A closed frame that is not a diagonal slot has at least two slots $i\ne j$ of positive weight. Take $z=e_i/b_i-e_j/b_j$. Then $\sum_kz_kb_k=0$, and

$$
z^{\!\top}Bz=\frac{\rho_{ii}^2}{b_i^2}+\frac{\rho_{jj}^2}{b_j^2}-\frac{2c\rho_{ij}^2}{b_ib_j}\ \ge\ \frac{2\bigl(\rho_{ii}\rho_{jj}-c\rho_{ij}^2\bigr)}{b_ib_j}>0 .
$$

The first step is the arithmetic–geometric mean inequality for the two square terms; the second holds because positive semidefiniteness gives $\rho_{ij}^2\le\rho_{ii}\rho_{jj}$ and $c<1$. So the criterion holds.

This direction, the diagonal-scaling direction, also bounds the multiplier from below. Under the quadratic form of the criterion's proof, $Z$ and $\sigma$ have no cross term, and $\sigma$ belongs to the eigenvalue $2$, so the largest multiplier is at least the Rayleigh quotient of $Z$:

$$
\lambda_{\max}\ \ge\ 1+\frac{2q}{q+1/b_i+1/b_j},\qquad q=z^{\!\top}Bz .
$$

The right side is at most $2$, because the entries of $B$ are nonnegative, which gives $z^{\!\top}Bz\le\sum_kz_k^2b_k$; so after the eigenvalue $2$ of $L$ is removed, this lower bound still lies in the spectrum of $DT$. For $\rho^*$ at $\eta=\tfrac12$ the right side is $\tfrac{134}{103}\approx1.3010$; the true value is $\tfrac{27+\sqrt{217}}{32}\approx1.3041$.

**Multipliers on each type of closed frame (manual derivation).** For the types of closed frames found in the first section, the unstable multiplier can be computed exactly or bounded more sharply.

- The diagonal takes two or more values on the support. Each block $\rho_B$ satisfies $L(\rho_B)=2\rho_B$, so the eigenvalue $2$ of $L$ has multiplicity at least two and $DT$ has the multiplier $2$.
- The diagonal is constant, $\delta=1/m$ with $m\ge2$, and the spectrum is flat, $\rho=I_m/m$. Take $Z$ diagonal and traceless on the support. The left side of the criterion is $(2/m)\lVert Z\rVert^2$ and the right side is $(1/m)\lVert Z\rVert^2$.
- Two eigenvalues, with $\lambda_+$ of multiplicity at least two. Let $\Pi$ be the eigenprojection of $\lambda_+$ and take a traceless $Z=\Pi Z\Pi\ne0$. Then $\operatorname{Tr}(Z\rho)=\lambda_+\operatorname{Tr}Z=0$; the left side is $2(c\lambda_++\eta\delta)\lVert Z\rVert^2$ and the right side is at most $\tau\lVert Z\rVert^2/c$. Since $\tau\lambda_+=(c\lambda_++\eta\delta)^2$, the criterion reduces to $c\lambda_+>\eta\delta$, which follows from $\lambda_+\lambda_-=(\eta\delta/c)^2$ and $\lambda_+>\lambda_-$. The multiplier is at least $2c\lambda_+/(c\lambda_++\eta\delta)$.
- Two eigenvalues, with $\lambda_+$ simple. This is an equal-amplitude block with $x>0$; put $y=cx$. For $m=2$ the multiplier is $2/(1+y^2)=1/c$. For $m\ge3$, take a vector $v$ whose entries sum to zero. On the span of $Y_1=\operatorname{diag}(v)$ and $Y_2=v\mathbf 1^{\!\top}+\mathbf 1v^{\!\top}-2\operatorname{diag}(v)$,
  $$
  L=\frac{1}{1+(m-1)y^2}\begin{pmatrix}2&2c(m-2)y\\ y&c\bigl(2+(m-4)y\bigr)\end{pmatrix}.
  $$
  The closure condition is equivalent to $1+(m-1)y^2=c\bigl(2+(m-2)y\bigr)$. Substituting it, the characteristic polynomial takes the value
  $$
  -\frac{2y(1-c)}{c\bigl(2+(m-2)y\bigr)}<0
  $$
  at $1$. Both eigenvalues are real, so one of them exceeds $1$. For $m=8$, $\eta=\tfrac12$, $y=\tfrac37$ the matrix is $\bigl(\begin{smallmatrix}7/8&9/8\\3/16&13/16\end{smallmatrix}\bigr)$ with characteristic equation $16\lambda^2-27\lambda+8=0$; these are the sevenfold saddle directions of $\rho^*$ in the table.

For the equal-amplitude frames with the negative root $x<0$, the large eigenvalue sits on the $(m-1)$-dimensional complement: for $m\ge3$ they fall under the third case, and for $m=2$ they differ from the positive root only by a sign conjugation. Closure can hold exactly, but in the full space only the eight diagonal slots hold firm.

## Where pure states end up

The diagonal slots are the only stable closed frames. Starting from a pure state, into which slot does the orbit fall? The largest amplitude decides: if the largest $\lvert\psi_i\rvert$ is unique, the orbit converges geometrically to slot $i$. If it is tied, the orbit stops on the tied slots, and the coherence that remains is fixed by the equal-amplitude block below.

**Reduction to a recursion on a positive matrix.** A diagonal sign matrix $S$ satisfies $D_\eta(SXS)=SD_\eta(X)S$, so changing the signs of $\psi$ changes no diagonal entry and we may assume $\psi\ge0$. Rows and columns with $\psi_i=0$ stay zero and can be deleted; let $d\le8$ coordinates remain. $D_\eta$ commutes with congruence by a diagonal matrix, and $\Theta$ ignores positive multiples. Put $w_i=\psi_i^2$, $W=\operatorname{diag}(w)$, and

$$
K_0=J,\qquad A_n=D_\eta K_n,\qquad K_{n+1}=A_nWA_n .
$$

Induction on $n$ gives $\rho_n\propto\operatorname{diag}(\psi)\,K_n\,\operatorname{diag}(\psi)$. With $a_l=w_lK_n(l,l)$ we have $\rho_n(l,l)=a_l/\sum_k a_k$. Each $K_n$ is positive semidefinite with strictly positive entries, so $K(a,b)^2\le K(a,a)K(b,b)$. We repeatedly use the entries of $K'=AWA$: $K'(a,b)=\sum_lw_lA(a,l)A(l,b)$, where $A(l,l)=K(l,l)$ and $A(a,l)=cK(a,l)$ for $a\ne l$.

**Pairwise cone.** Let $w_i\ge w_j$. If $K$ is positive semidefinite with nonnegative entries, $K(i,i)\ge K(j,j)$, and $K(i,k)\ge K(j,k)$ for every $k\notin\{i,j\}$, then $K'=(D_\eta K)W(D_\eta K)$ satisfies the same conditions, with margins

$$
K'(i,i)-K'(j,j)\ge(1-c^2)(w_i-w_j)K(i,i)^2,\qquad K'(i,k)-K'(j,k)\ge c(1-c)(w_i-w_j)K(i,k)K(i,i).
$$

For the proof, positive semidefiniteness and $K(i,i)\ge K(j,j)$ first give $0\le K(i,j)\le K(i,i)$. Diagonal margin: the terms with $l\notin\{i,j\}$ are $c^2w_l\bigl(K(i,l)^2-K(j,l)^2\bigr)\ge0$; the terms $l=i,j$ add up to $w_iK(i,i)^2-w_jK(j,j)^2-c^2(w_i-w_j)K(i,j)^2$, and replacing $K(j,j)$ and $K(i,j)$ by the larger $K(i,i)$ yields $(1-c^2)(w_i-w_j)K(i,i)^2$. Off-diagonal margin: in $K'(i,k)-K'(j,k)=\sum_lw_lA(l,k)\bigl(A(i,l)-A(j,l)\bigr)$ the terms with $l\notin\{i,j\}$ are nonnegative; the term $l=i$ is $w_icK(i,k)\bigl(K(i,i)-cK(i,j)\bigr)$ and the term $l=j$ is $w_jcK(j,k)\bigl(cK(i,j)-K(j,j)\bigr)$. Split according to the sign of $K(j,j)-cK(i,j)$. If $cK(i,j)\ge K(j,j)$, the term $l=j$ is nonnegative and the term $l=i$ is at least $c(1-c)w_iK(i,k)K(i,i)$. If $cK(i,j)<K(j,j)$, use $K(j,k)\le K(i,k)$ in the term $l=j$; the two terms then add up to at least $cK(i,k)\bigl[w_iK(i,i)-w_jK(j,j)-c(w_i-w_j)K(i,j)\bigr]\ge c(1-c)(w_i-w_j)K(i,k)K(i,i)$. The margins are nonnegative, so the conditions persist.

$K_0=J$ satisfies the conditions for every pair $(1,l)$. If $\lvert\psi_1\rvert$ is largest, then for all $n$ and all $l\ne1$

$$
K_n(1,1)\ge K_n(l,l),\qquad K_n(1,k)\ge K_n(l,k)\ (k\notin\{1,l\}),\qquad a_1\ge a_l .
$$

The ordering property stated in the main text follows at once: $\rho_n(i,i)/\rho_n(j,j)=(w_i/w_j)\,K_n(i,i)/K_n(j,j)\ge w_i/w_j$. In particular $\rho_n(1,1)$ is the largest diagonal entry, so $\rho_n(1,1)\ge1/d$.

**Conclusion (manual derivation).** Let $\lvert\psi_1\rvert$ be strictly largest, put $q_j=1-w_j/w_1$ and

$$
\varepsilon_j=\min\Bigl\{\sqrt{1+\tfrac{(1-c^2)q_j}{8}}-1,\ \frac{(1-c)q_j}{2+6c}\Bigr\}.
$$

Then for every $j\ne1$ and every $n$,

$$
\rho_n(j,j)\le\frac{w_j}{w_1}(1+\varepsilon_j)^{-2n},
$$

so $\rho_n\to E_{11}$ geometrically. The proof below gives the constants with $8$ replaced by the support size $d$ and $2+6c$ by $2+(d-2)c$; both terms decrease in $d$, so the bound above holds.

The idea of the proof is to track the proportion between one pair of coordinates $(1,j)$. For $t>0$, the scaled cone requires $K(1,1)\ge t^2K(j,j)$ and $K(1,k)\ge tK(j,k)$ for $k\notin\{1,j\}$. Let $\theta_n$ be the largest $t$ with $K_n$ in this cone; then $\theta_0=1$, and $\theta_n\ge1$ by the ordering above. It suffices to show $\theta_{n+1}\ge\theta_n(1+\varepsilon_j)$, because $\rho_n(j,j)/\rho_n(1,1)=(w_j/w_1)K_n(j,j)/K_n(1,1)\le(w_j/w_1)\theta_n^{-2}$. All estimates are made in the original coordinates. Write $K=K_n$, $t=\theta_n$, $K'=K_{n+1}$, and $q_j(t)=1-w_j/(t^2w_1)\ge q_j$. The cone and positive semidefiniteness give

$$
K(j,j)\le K(1,1)/t^2,\qquad K(1,j)\le K(1,1)/t,\qquad K(j,k)\le K(1,k)/t .
$$

**Diagonal ratio.** $K'(1,1)=w_1K(1,1)^2+c^2\sum_{l\ne1}w_lK(1,l)^2$ and $K'(j,j)=w_jK(j,j)^2+c^2w_1K(1,j)^2+c^2\sum_{k\notin\{1,j\}}w_kK(j,k)^2$. Because $t^2K(j,k)^2\le K(1,k)^2$, the last sum is absorbed by the corresponding terms of $K'(1,1)$, and the three inequalities above give

$$
K'(1,1)-t^2K'(j,j)\ge w_1K(1,1)^2-w_jt^2K(j,j)^2-c^2K(1,j)^2(t^2w_1-w_j)\ge(1-c^2)\,q_j(t)\,a_1K(1,1).
$$

On the other hand, positive semidefiniteness gives $w_lK(1,l)^2\le K(1,1)a_l$, so $K'(1,1)\le K(1,1)\sum_la_l$, that is, $a_1K(1,1)\ge\rho_n(1,1)K'(1,1)$. Together, $K'(1,1)-t^2K'(j,j)\ge\delta K'(1,1)$ with $\delta=(1-c^2)q_j(t)\rho_n(1,1)\ge(1-c^2)q_j/d$. Hence $K'(1,1)/K'(j,j)\ge t^2/(1-\delta)\ge t^2(1+\delta)$.

**Off-diagonal ratio.** Take $k\notin\{1,j\}$. In $K'(1,k)-tK'(j,k)=\sum_lw_lA(l,k)\bigl(A(1,l)-tA(j,l)\bigr)$ the terms with $l\notin\{1,j\}$ are nonnegative. The term $l=1$ is $w_1cK(1,k)\bigl(K(1,1)-tcK(1,j)\bigr)$, and the bracket is at least $(1-c)K(1,1)$; the term $l=j$ is $w_jcK(j,k)\bigl(cK(1,j)-tK(j,j)\bigr)$. If $cK(1,j)\ge tK(j,j)$, simply drop the term $l=j$. Otherwise use $K(j,k)\le K(1,k)/t$; the two terms add up to at least $cK(1,k)\bigl[w_1K(1,1)-w_jK(j,j)-cK(1,j)(tw_1-w_j/t)\bigr]$, and the bracket is at least $(1-c)(w_1-w_j/t^2)K(1,1)$. Both cases give

$$
K'(1,k)-tK'(j,k)\ge c(1-c)\,q_j(t)\,a_1K(1,k).
$$

Next, $K'(1,k)=c\,a_1K(1,k)+c\,a_kK(1,k)+c^2\sum_{m\notin\{1,k\}}w_mK(1,m)K(m,k)$. Here $a_k\le a_1$; the unscaled cone for each pair $(1,m)$ gives $K(m,k)\le K(1,k)$; and positive semidefiniteness with $w_m\le w_1$ gives $w_mK(1,m)\le\sqrt{a_m\,w_1K(1,1)}\le a_1$. The sum has $d-2$ terms, so $K'(1,k)\le c\bigl(2+(d-2)c\bigr)a_1K(1,k)$. Together, $K'(1,k)/K'(j,k)\ge t/(1-\varepsilon')\ge t(1+\varepsilon')$ with $\varepsilon'=(1-c)q_j(t)/\bigl(2+(d-2)c\bigr)\ge(1-c)q_j/\bigl(2+(d-2)c\bigr)$.

Combining the two ratios, $K_{n+1}$ lies in the cone with scale $t\min\{\sqrt{1+\delta},\,1+\varepsilon'\}\ge\theta_n(1+\varepsilon_j)$, which is the required gain. Finally, positive semidefiniteness gives $\lvert\rho_n(k,l)\rvert\le\sqrt{\rho_n(k,k)\rho_n(l,l)}$, so every entry other than $(1,1)$ tends to zero geometrically.

**An example.** For $\psi=(2,1,1,1,1,1,1,1)$ and $\eta=\tfrac12$, the weight of the first slot runs $\tfrac4{11},\ \tfrac{46}{95},\ \tfrac{20512}{30389},\dots\to1$. Here $q_j=\tfrac34$ and $\varepsilon_j=\sqrt{137/128}-1\approx0.0346$.

**Tied largest amplitudes (manual derivation).** Let $0<\eta<1$, and suppose the largest $\lvert\psi_i\rvert$ is attained on exactly $m\ge2$ slots; call this set of slots $M$. Then the orbit converges to the equal-amplitude block supported on $M$ (with zero entries outside $M$),

$$
\rho_\infty=\frac{(1-x_*)I_m+x_*J_m}{m},
$$

where $x_*$ is the largest fixed point of $\Phi_m$ in $[0,1]$: the larger root of the quadratic of the first section when $\eta\le\eta_c(m)$, and $0$ otherwise. If the initial state carries signs, the $(i,j)$ entry of $\rho_\infty$ is further multiplied by the sign of $\psi_i\psi_j$.

- The tied slots do not pick a side: swapping two coordinates in $M$ commutes with the beat, so their diagonal entries stay equal.
- For $\eta\le\eta_c(m)$ with $m\ge3$ or $\eta<\tfrac12$, the limit carries coherence; in particular, in the hysteresis window $\tfrac12<\eta<\eta_c(m)$ both the flat state $I_m/m$ and the coherent closed frame attract on the equal-amplitude line, and the pure state ends at the coherent one; at $\eta=\eta_c(m)$ with $m\ge3$ the two roots coincide, this closed frame attracts on the line only from above, and the pure state still ends at it.
- This limit is not a diagonal slot, so it does not survive perturbation: break the tie slightly and the orbit settles in the slot with the largest amplitude. In a floating-point iteration rounding errors alone break the tie, so a numerical check must re-symmetrize the tied slots at every beat.

The proof has five steps. Assume $\psi\ge0$ with the zero components deleted.

1. Symmetry. Swapping two slots in $M$ leaves $\psi$ unchanged, and one beat commutes with conjugation by permutations, so every $\rho_n$ is invariant under permutations of $M$: the diagonal entries on $M$ all equal one number $d_n$, the off-diagonal entries within $M$ all equal one number $x_nd_n$, and for $l\notin M$ the entry $\rho_n(i,l)$ does not depend on the choice of $i\in M$. All entries are nonnegative, $0\le x_n\le1$, and $x_0=1$.
2. The coherence ratio stays at least $x_*$. For $i\ne j\in M$, put $s=c^2\sum_{l\notin M}\rho_n(i,l)^2\ge0$; then
   $$
   (\sigma^2)_{ii}=d_n^2\bigl(1+(m-1)c^2x_n^2\bigr)+s,\qquad(\sigma^2)_{ij}=d_n^2\bigl(2cx_n+(m-2)c^2x_n^2\bigr)+s .
   $$
   The two differ by $d_n^2(1-cx_n)^2\ge0$, and adding the same nonnegative number to numerator and denominator does not decrease the ratio, so $x_{n+1}\ge\Phi_m(x_n)$. Since $\Phi_m$ is increasing on $[0,1]$ (see the section on the critical strength below), induction from $x_0=1\ge x_*$ gives $x_n\ge\Phi_m(x_*)=x_*$.
3. Accumulation points vanish off $M$. Take any accumulation point $\bar\rho$ of the orbit; it is a closed frame (a consequence in the section on the quantity that only goes up, below). Take $i\in M$ and $j\notin M$. The pairwise cone above holds for $(i,j)$, and passing to the limit gives $\bar\rho(i,i)\ge(w_i/w_j)\,\bar\rho(j,j)$ and, for $k\notin\{i,j\}$, $\psi_j\,\bar\rho(i,k)\ge\psi_i\,\bar\rho(j,k)$. A closed frame commutes with its own diagonal part, that is, $\bigl(\bar\rho(i,i)-\bar\rho(j,j)\bigr)\bar\rho(i,j)=0$; since $w_i>w_j$, this gives $\bar\rho(i,j)=0$ (if $\bar\rho(j,j)=0$, positive semidefiniteness gives zero as well). By the second inequality, for two different slots $j,k$ outside $M$ we get $\bar\rho(j,k)\le(\psi_j/\psi_i)\bar\rho(i,k)=0$. So every slot outside $M$ is incoherent with all the others.
4. No weight outside $M$. The $(i,i)$ entry of the closure equation $\tau\rho=\sigma^2$ reads $\tau\bar\rho(i,i)=\bar\rho(i,i)^2+c^2\sum_{l\ne i}\bar\rho(i,l)^2$, so every diagonal entry is at most $\tau$, and a slot with positive weight that is incoherent with all the others has diagonal entry exactly $\tau$. If there were such a slot $j$ outside $M$, then $\bar\rho(i,i)\le\tau=\bar\rho(j,j)$, contradicting $\bar\rho(i,i)\ge(w_i/w_j)\bar\rho(j,j)>\bar\rho(j,j)$.
5. Conclusion. Hence $\bar\rho$ is an equal-amplitude block supported on $M$, and its coherence ratio $\bar x$ is a fixed point of $\Phi_m$. By step 2, $\bar x\ge x_*$, and $x_*$ is the largest fixed point, so $\bar x=x_*$. There is only this one accumulation point, so the orbit converges to it.

The argument uses only the pairwise cone, the structure of closed frames and the monotone quantity; it does not use the literature result of the convergence section. Numerical check (`NUM`): for $200$ randomly chosen tied pure states ($m=2$ to $5$, various strengths, including the hysteresis window), the floating-point iteration with re-symmetrization at every beat converged to the formula above in every case, with maximal deviation $7\times10^{-15}$.

## Symmetry protection: transitive permutation groups

In the full space $\rho^*$ is a saddle. What do its seven unstable directions have in common? They all treat some slots differently from others; as long as a symmetry group distinguishes no slot from any other, $\rho^*$ is attracting among the states that group preserves. The translation group of the three-bit addresses is the handiest such group. Below we first give the general criterion, and then compute one beat in full within the translation group.

**Covariance.** One beat commutes with conjugation by signed permutation matrices. A permutation moves diagonal entries to diagonal entries, and a sign matrix multiplies entry $(i,j)$ by $s_is_j$ while fixing the diagonal, so both commute with $D_\eta$; and $\Theta$ commutes with every orthogonal conjugation. Hence the states invariant under any subgroup of signed permutations form an invariant set of the beat. A closed frame that attracts within the invariant set is stable against perturbations preserving that symmetry.

**The exact condition for protection (manual derivation).** Let $G$ be a permutation group of the eight slots, let $0<\eta<\eta_c(8)$, and let $\rho_+$ be the closed frame at the larger root on the equal-amplitude line (at $\eta=\tfrac12$ this is $\rho^*$). Then among $G$-invariant states, $\rho_+$ has exactly as many unstable directions as $G$ has orbits on the slots, minus one. Hence $\rho_+$ is attracting among $G$-invariant states if and only if $G$ acts transitively on the eight slots.

Here is the proof. Under the full permutation group, symmetric matrices split into three classes: the two-dimensional span of $I$ and $J$; the matrices $Y_1(v)=\operatorname{diag}(v)$ and $Y_2(v)=v\mathbf 1^{\!\top}+\mathbf 1v^{\!\top}-2\operatorname{diag}(v)$ built from vectors $v$ with entries summing to zero, $7+7$ dimensions in all; and the matrices with zero diagonal and zero row sums, $20$ dimensions. $L$ preserves each class, so the multipliers can be read off class by class. In the first class the traceless direction is the equal-amplitude line, and at the larger root its multiplier is less than $1$. A matrix $Z$ in the third class satisfies $Z\mathbf 1=0$, so it maps into and out of the eigenspace of $\lambda_-$, and its multiplier is $2c\lambda_-/(c\lambda_-+\eta/8)$, which is less than $1$. In the second class, for each $v$, $L$ acts on $Y_1(v),Y_2(v)$ by one and the same $2\times2$ matrix, the one in the fourth case of the multipliers on each type of closed frame above. It has one eigenvalue greater than $1$ and one less than $1$, and the eigendirection for the eigenvalue greater than $1$ is $aY_1(v)+bY_2(v)$ with coefficients $a,b$ independent of $v$. A permutation $g$ sends it to $aY_1(gv)+bY_2(gv)$, so it is $G$-invariant if and only if $v$ is. The $G$-invariant vectors with entries summing to zero are those constant on each orbit of $G$ with total sum zero; they form a space whose dimension is the number of orbits minus one.

For example, the translation group of the three-bit addresses and the cyclic group of order eight are both transitive, so both protect $\rho_+$. The four-element group that translates only the last two bits has two orbits on the slots (the four slots with first bit $0$ and the four with first bit $1$), and it leaves one unstable direction: the difference in weight between the two groups of slots grows at every beat, by a factor of about $1.304$ at $\eta=\tfrac12$.

**Walsh diagonalization.** Take the translation group $\mathbb Z_2^3$ of three-bit addresses, $x\mapsto x\oplus a$. The invariant symmetric matrices have the form $\rho_{xy}=f(x\oplus y)$ and are diagonalized by the Walsh characters $\chi_a(x)=(-1)^{a\cdot x}$:

$$
\rho=\frac18\sum_a\lambda_a\,\chi_a\chi_a^{\!\top},\qquad\sum_a\lambda_a=1,\quad\lambda_a\ge0 ,
$$

with constant diagonal $\tfrac18$. The equal-amplitude line is the line in which the trivial character forms one level and the other seven characters another.

**One beat in the sector.** In this section write the mid-beat spectrum as $\mu_a=c\lambda_a+\tfrac{\eta}{8}$, which sums to one. One beat becomes a map on spectra:

$$
\mu_a'=c\,\frac{\mu_a^2}{\sum_b\mu_b^2}+\frac{\eta}{8},\qquad \mu_a'-\mu_b'=\frac{c(\mu_a+\mu_b)}{\sum_d\mu_d^2}\,(\mu_a-\mu_b).
$$

The second formula is a gap law: order and ties are preserved, and the ratio of two gaps is multiplied each beat by the ratio of the corresponding sums, so the gap of the pair with the larger sum grows faster in relative terms.

**Closed frames in the sector.** The spectrum of a closed frame has two levels (with $k$ characters in the upper level) or is flat (the horizon). Those with $k\ge2$ are unstable even within the sector: a perturbation that splits the upper level has multiplier $2c\lambda_+/(c\lambda_++\eta/8)>1$. The one with a single upper character and the larger root of the equal-amplitude line is attracting within the sector: its multiplier along the equal-amplitude line is less than $1$, and a perturbation that splits the lower level has multiplier $2c\lambda_-/(c\lambda_-+\eta/8)<1$. Within the sector the horizon has multiplier $2c$ (the seven diagonal directions lie outside the sector), so it is attracting exactly when $\eta>\tfrac12$.

At $\eta=\tfrac12$, the multipliers of $\rho^*$ within the sector are $\tfrac7{16}$ (once) and $\tfrac14$ (six times). By the criterion above, the translation group is transitive, so none of the seven unstable directions (multiplier about $1.304$) lies in the sector. Closure is held in place by symmetry.

**Convergence (manual derivation).** Suppose the largest Walsh weight of a translation-invariant state is unique. Then the orbit converges, and the limit is either the horizon or the two-level closed frame with that character as its upper level; for $\eta\le\tfrac12$ the limit is not the horizon.

Here is the proof. Label the eight mid-beat weights by size, with $\mu_1$ largest and $\mu_8$ smallest. Put $d=\mu_1-\mu_8>0$ and $r_j=(\mu_j-\mu_8)/(\mu_1-\mu_8)\in[0,1)$ for $j\ge2$. The gap law gives

$$
r_j'=r_j\,\frac{\mu_j+\mu_8}{\mu_1+\mu_8}\le r_j\bigl(1-\kappa_jd\bigr),\qquad\kappa_j=1-r_j(0)>0,
$$

so each $r_j$ is nonincreasing. If $\sum_nd_n<\infty$, then $d_n\to0$ and the orbit tends to the horizon. Otherwise every $r_j\to0$. With $R=1+\sum_{j\ge2}r_j$ and $Q=1+\sum_{j\ge2}r_j^2$, a direct computation gives

$$
d'=\frac{c\,d\,\bigl(2+(8-2R)d\bigr)}{1+(8Q-R^2)d^2}.
$$

For $R=Q=1$ the right side is the map $\phi(d)=cd(2+6d)/(1+7d^2)$ on the equal-amplitude line (where $d=cx$). Thus $d_{n+1}=\phi(d_n)+e_n$ with $e_n\to0$. The map $\phi$ is continuous with finitely many fixed points. If $d_n$ did not converge, pick a point $p$ strictly between its lower and upper limits that is not a fixed point. If $\phi(p)>p$, then for large $n$ the sequence cannot jump in one step from above $p$ to below $p$ (using that $\phi$ is increasing); if $\phi(p)<p$, the reverse holds. Either way this contradicts infinitely many crossings, so $d_n$ converges to a fixed point of $\phi$.

It remains to rule out the horizon. For $\eta<\tfrac12$ we have $2c>1$, so $d'>d$ when $d$ is small. For $\eta=\tfrac12$, if $d_n\to0$ then $d'/d=1-O(d)$ forces $\sum d_n=\infty$, hence $R\to1$, after which $d'/d=(1+3d)/(1+7d^2)>1$ for small $d$, a contradiction.

The table below summarizes the case $m=8$; $\eta_c$ is given in the next section.

| Strength per beat | Within the translation-invariant sector | Full space |
|---|---|---|
| $\eta<\tfrac12$ | horizon repelling, eight single-character closed frames attracting | only the eight diagonal slots attract |
| $\tfrac12<\eta<\eta_c$ | horizon and closed frames both attracting | same as above |
| $\eta>\eta_c$ | only the horizon remains | same as above |

## The critical strength and the jump

The stronger the dephasing, the harder it is to sustain a closed frame with coherence. At what strength does it disappear, and does it fade out continuously or drop away at once?

**Critical strength.** The quadratic of an equal-amplitude block has real roots if and only if $(m-2)^2c^2+8(m-1)c-4(m-1)\ge0$, that is,

$$
\eta\le\eta_c(m)=\frac{m}{\bigl(1+\sqrt{m-1}\bigr)^2},
$$

and the double root at the critical point is $x_c=\frac{m-2}{2(m-1)}$ (the two roots sum to $(m-2)/(m-1)$). For $m=8$, $\eta_c=(16-4\sqrt7)/9\approx0.602$ and $x_c=\tfrac37$. For $m=5$ and $m=10$, $\eta_c$ is rational: $\tfrac59$ and $\tfrac58$. For $m=2,\dots,8$ the values of $\eta_c$ are approximately $0.5000,\ 0.5147,\ 0.5359,\ 0.5556,\ 0.5729,\ 0.5883,\ 0.6019$: the larger the block, the stronger the dephasing a coherent closed frame can withstand. In terms of the weight $w$ on the rank-$k$ projection, the branch ends exactly at $w=\tfrac12$, for every $m$ and $k$; within one sheet this is exactly the separability boundary ([J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)).

**Where the roots lie.** For $\eta<\tfrac12$ there is one positive and one negative root; the negative root exceeds $-1/(m-1)$ and is still a valid state. At $\eta=\tfrac12$ the roots are $0$ and $(m-2)/(m-1)$. For $\tfrac12<\eta<\eta_c(m)$ (with $m\ge3$) there are two positive roots; on the line the larger one attracts and the smaller one repels, while the flat state also attracts, so the system is bistable. For $\eta>\eta_c(m)$ only the flat state remains.

**Two ways to disappear.** For $m=2$ the closure condition is $c^2x^2=2c-1$, and the coherence decreases continuously to zero as $\eta\to\tfrac12$. For $m\ge3$ the coherence drops from $x_c>0$ straight to zero at $\eta_c(m)$, with a hysteresis window on $(\tfrac12,\eta_c)$.

**Starting from the equal-amplitude pure state.** Take $x=1$. $\Phi_m$ is increasing on $[0,1]$, since its derivative has the sign of $(1-cx)\bigl(1+(m-1)cx\bigr)$, and $\Phi_m(1)<1$, so $x_n$ decreases monotonically. For $\eta\le\eta_c(m)$ it converges to the larger root, and otherwise to $0$. For $m=8$ and $\eta=\tfrac12$ the exact orbit is the sequence $1,\ \tfrac{10}{11},\ \tfrac{65}{74},\ \tfrac{44590}{51479},\dots\to\tfrac67$ of the main text. A pure state with smaller components besides the tied ones has the same limit; see the section on pure states above.

## A quantity that only goes up

The largest diagonal entry and the purity can both drop in a single beat, and so can the diagonal purity. Could the orbit of a general initial state then keep circling and never settle? It cannot: one quantity rises at every beat and stops rising only at closed frames.

**Definition.** For a state $\rho$, with $\sigma=D_\eta\rho$, put

$$
\Lambda(\rho)=\frac{\bigl(\operatorname{Tr}\sigma^3\bigr)^2}{\bigl(\operatorname{Tr}\rho\sigma\bigr)^3}.
$$

The denominator is positive, because $\operatorname{Tr}\rho\sigma=c\operatorname{Tr}\rho^2+\eta\sum_i\rho_{ii}^2$. A rational state gives a rational $\Lambda$.

**Conclusion (manual derivation).** Let $0<\eta<1$. Then $\Lambda(T_\eta\rho)\ge\Lambda(\rho)$, with equality if and only if $\rho$ is a closed frame.

The proof has three steps.

The first step is an identity. For any symmetric matrices $X,Y$,

$$
\operatorname{Tr}Y^3-\operatorname{Tr}X^3-3\operatorname{Tr}\bigl(X^2(Y-X)\bigr)=\operatorname{Tr}\bigl[(Y-X)(Y+2X)(Y-X)\bigr].
$$

Expanding both sides verifies it. When $X,Y$ are positive semidefinite, the right side is nonnegative.

The second step is an inner product. $D_\eta$ is self-adjoint and positive definite on symmetric matrices (it multiplies diagonal matrices by $1$ and matrices with zero diagonal by $c$), so $\langle U,V\rangle_\eta=\operatorname{Tr}\bigl(U\,D_\eta^{-1}V\bigr)$ is an inner product; write $\lVert\cdot\rVert_\eta$ for its norm. Then $\lVert\sigma\rVert_\eta^2=\operatorname{Tr}\rho\sigma$ and $\Lambda(\rho)^{1/2}=\operatorname{Tr}\sigma^3/\lVert\sigma\rVert_\eta^3$.

The third step is the comparison. The mid-beat state of the next beat is $\sigma'=D_\eta(\sigma^2)/\tau$. Take

$$
X=\frac{\sigma}{\lVert\sigma\rVert_\eta},\qquad Y=\frac{D_\eta(\sigma^2)}{\lVert D_\eta(\sigma^2)\rVert_\eta}.
$$

Both are positive semidefinite, with $\operatorname{Tr}X^3=\Lambda(\rho)^{1/2}$ and $\operatorname{Tr}Y^3=\Lambda(T_\eta\rho)^{1/2}$. A direct computation gives

$$
\operatorname{Tr}(X^2Y)=\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},\qquad \operatorname{Tr}X^3=\frac{\langle D_\eta(\sigma^2),\sigma\rangle_\eta}{\lVert\sigma\rVert_\eta^3}\le\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},
$$

where the last step is the Cauchy–Schwarz inequality. Hence $\operatorname{Tr}\bigl(X^2(Y-X)\bigr)\ge0$, and the identity gives $\operatorname{Tr}Y^3\ge\operatorname{Tr}X^3$. Equality requires equality in Cauchy–Schwarz, that is, $D_\eta(\sigma^2)$ proportional to $\sigma$; normalized to trace one the two coincide, so $\sigma'=\sigma$, which means $\rho$ is a closed frame.

**Consequences (manual derivation).**

- There is no orbit of period greater than one.
- Relabeling does not help either. Conjugation by a signed permutation commutes with $D_\eta$ and preserves traces, so $\Lambda$ is invariant under it. If one beat returns the state up to a reordering of the slots or a change of signs, then $\Lambda$ has not risen, so the state is already a closed frame and the beat returns it exactly.
- Every accumulation point of an orbit is a closed frame, and the difference between consecutive beats tends to zero. The reason is that $\Lambda$ is continuous, bounded, and monotone along the orbit, and it stops rising at an accumulation point. The next section strengthens this to convergence.
- $\Lambda\le1$, with equality only at the eight diagonal slots. The reason is that $\operatorname{Tr}\rho\sigma-\operatorname{Tr}\sigma^2=c\eta\bigl(\operatorname{Tr}\rho^2-\sum_i\rho_{ii}^2\bigr)\ge0$ and $\operatorname{Tr}\sigma^3\le(\operatorname{Tr}\sigma^2)^{3/2}$.
- $\Lambda\ge c^3/8$. The reason is that Hölder's inequality gives $(\operatorname{Tr}\sigma^2)^3\le 8(\operatorname{Tr}\sigma^3)^2$, while $\operatorname{Tr}\sigma^2\ge c\operatorname{Tr}\rho\sigma$, because $\operatorname{Tr}\sigma^2-c\operatorname{Tr}\rho\sigma=\eta\sum_i\rho_{ii}^2\ge0$.
- Some values: the flat state $I_m/m$ on $m$ slots gives $1/m$, independently of $\eta$; the horizon gives $\tfrac18$; $\rho^*$ at $\eta=\tfrac12$ gives $\tfrac{32}{175}$; a diagonal slot gives $1$.

**One way to read it.** One beat is a power iteration of the cubic form $\operatorname{Tr}\sigma^3$ on the ellipsoid $\lVert\sigma\rVert_\eta=1$: take the gradient $\sigma^2$, turn it into the gradient for this inner product with $D_\eta$, and normalize. The closed frames are exactly the critical points of this cubic form on the ellipsoid (within positive semidefinite matrices), and the diagonal slots are its maximum points.

**Values at closed frames (manual derivation).** A closed frame satisfies $\sigma^3=\tau\rho\sigma$, so at a closed frame

$$
\Lambda=\frac{\tau^2}{\operatorname{Tr}\rho\sigma}=\frac{(\operatorname{Tr}\sigma^2)^3}{\operatorname{Tr}\sigma^3}.
$$

If a closed frame is a direct sum of blocks, $\rho=\bigoplus_bw_b\rho_b$, with the blocks on disjoint sets of slots and each $\rho_b$ of trace one, then each $\rho_b$ is itself a closed frame, the weights are $w_b=\tau/\tau_b$, and

$$
\frac1{\Lambda(\rho)}=\sum_b\frac1{\Lambda(\rho_b)} .
$$

The derivation takes two steps. Comparing $\tau\rho=\sigma^2$ block by block gives $\tau w_b\rho_b=w_b^2\sigma_b^2$, and taking traces gives $w_b=\tau/\tau_b$; then substitute $\operatorname{Tr}\rho\sigma=\sum_bw_b^2\operatorname{Tr}\rho_b\sigma_b=\tau^2\sum_b1/\Lambda(\rho_b)$. The flat state $I_m/m$ is the direct sum of $m$ single slots, so it gives $1/m$.

This yields the largest value of $\Lambda$ over the closed frames other than the diagonal slots:

$$
\Lambda_{\max}(\eta)=\begin{cases}\dfrac{2c^3}{3c-1},&\eta\le\tfrac12,\\[2ex]\dfrac12,&\eta\ge\tfrac12,\end{cases}
$$

attained in the first case by the coherent closed frame on two slots and in the second by $I_2/2$; at $\eta=\tfrac12$ both expressions equal $\tfrac12$. For $\eta\le\tfrac12$ the first expression is at least $\tfrac12$: $\dfrac{2c^3}{3c-1}-\dfrac12=\dfrac{(c+1)(2c-1)^2}{2(3c-1)}\ge0$. The proof has three cases.

- A direct sum of two or more blocks: $1/\Lambda\ge2$.
- A single flat block: $1/m\le\tfrac12$.
- A single block with two eigenvalues. Let the larger eigenvalue have multiplicity $k$ and the smaller one $m-k$, and let $\nu>1$ be the ratio of the two eigenvalues of $\sigma$. Then the eigenvalues of $\sigma$ are $\nu/(k\nu+m-k)$ and $1/(k\nu+m-k)$, and
  $$
  \Lambda=\frac{c^3(1+\nu)^3}{k\nu^3+m-k},\qquad c=\frac{k\nu^2+m-k}{(k\nu+m-k)(\nu+1)} .
  $$
  On the one hand, $\Lambda\le\tau=c\,\frac{\nu+1}{k\nu+m-k}\le c$, where the first step is the Cauchy–Schwarz inequality $(\operatorname{Tr}\sigma^2)^2\le\operatorname{Tr}\sigma^3$; so $\Lambda<\tfrac12$ for $\eta>\tfrac12$ (when $\tau\le c$ holds on a general closed frame, and when with equality, is characterized completely in [J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)). On the other hand, with $a=k$ and $b=m-k$, direct expansion gives
  $$
  2(a\nu^3+b)(a\nu+b)-\bigl(2a\nu^2-(a+b)\nu+2b\bigr)(1+\nu)^2=2a(a-1)\nu^4+(2ab-3a+b)\nu^3+(2ab-3b+a)\nu+2b(b-1),
  $$
  and the right side is nonnegative for $a,b\ge1$ and $\nu>1$, vanishing only when $a=b=1$: for $b=1$ the first two terms combine to $(a-1)\nu^3(2a\nu-1)$; for $a=1$ the last three combine to $(b-1)(3\nu^3-\nu+2b)$; and for $a,b\ge2$ every coefficient is positive. The bracket in the second term on the left equals $(3c-1)(k\nu+m-k)(\nu+1)$. For $\eta\le\tfrac12$ we have $3c-1>0$; dividing both sides by it, the inequality says exactly $\Lambda\le2c^3/(3c-1)$, with equality only for $m=2$.

**Example.** Take $c=\tfrac9{10}$ and $\rho=\tfrac25E_{11}\oplus\tfrac35J_7/7$. After one beat the largest diagonal entry drops from $\tfrac25$ to $\tfrac{1400}{4037}$, while $\Lambda$ runs approximately $0.448,\ 0.488,\ 0.592,\ 0.724$ beat by beat, rising throughout.

## Every orbit settles, and almost every one settles in a slot

The previous section only says that accumulation points are closed frames. Closed frames can form continuous families; could an orbit keep sliding along such a family? It cannot. A second question: since every closed frame other than a diagonal slot is unstable, must a generic initial state end in a diagonal slot? Almost surely, yes.

**Every orbit converges (manual derivation, using one literature result).** Let $0<\eta<1$. From any state, $T_\eta^n\rho$ converges to a single closed frame.

Proof. Keep the notation of the previous section: $X_n=\sigma_n/\lVert\sigma_n\rVert_\eta$ is a positive semidefinite point on the ellipsoid $\lVert X\rVert_\eta=1$, $G_n=D_\eta(X_n^2)$, $X_{n+1}=G_n/\lVert G_n\rVert_\eta$, and $f(X)=\operatorname{Tr}X^3$. There are three steps.

1. The rising quantity controls the step length. The identity of the previous section, together with $\operatorname{Tr}(X_n^2X_{n+1})=\lVert G_n\rVert_\eta$ and $\operatorname{Tr}X_n^3=\langle G_n,X_n\rangle_\eta$, gives
   $$
   f(X_{n+1})-f(X_n)\ \ge\ 3\lVert G_n\rVert_\eta\bigl(1-\langle X_{n+1},X_n\rangle_\eta\bigr)=\tfrac32\lVert G_n\rVert_\eta\,\lVert X_{n+1}-X_n\rVert_\eta^2 ,
   $$
   and $\lVert G_n\rVert_\eta\ge\langle G_n,X_n\rangle_\eta=f(X_n)\ge f(X_0)>0$. Put $\kappa=\tfrac32f(X_0)$.
2. The step length controls the gradient. Extend $f$ to the function $F(X)=\operatorname{Tr}X^3/\lVert X\rVert_\eta^3$, homogeneous of degree zero. It is real analytic away from the origin and equals $f$ on the ellipsoid. Its gradient at a point of the ellipsoid, with respect to the inner product $\langle\cdot,\cdot\rangle_\eta$, is $3\bigl(G-\langle G,X\rangle_\eta X\bigr)$, of norm $3\lVert G\rVert_\eta\sin\theta$, where $\theta$ is the angle between $G$ and $X$. Moreover $\lVert X_{n+1}-X_n\rVert_\eta=2\sin(\theta/2)\ge\sin\theta$, and $\lVert G\rVert_\eta\le1$, because $\lVert G\rVert_\eta^2=\operatorname{Tr}\bigl(X^2D_\eta(X^2)\bigr)\le\lVert X^2\rVert^2\le\lVert X\rVert^4\le\lVert X\rVert_\eta^4$, where the norm without subscript is the square root of the sum of squared entries. Hence $\lVert\nabla F(X_n)\rVert_\eta\le3\lVert X_{n+1}-X_n\rVert_\eta$.
3. Finite length. Take an accumulation point $X^*$ of $X_n$. By the previous section it is a fixed point, and $f(X_n)$ increases monotonically to $f^*=f(X^*)$. If $f(X_n)=f^*$ at some beat, then by step 1 the sequence stays put from then on. Otherwise put $r_n=f^*-f(X_n)>0$. The Łojasiewicz gradient inequality (a literature result) says that the real analytic function $F$ satisfies $\lvert F(X)-F(X^*)\rvert^{1-\vartheta}\le C\lVert\nabla F(X)\rVert_\eta$ near $X^*$, for constants $C>0$ and $\vartheta\in(0,1)$; a different inner product only changes $C$. As long as $X_n$ lies in this neighborhood, concavity of $t\mapsto t^\vartheta$ and the first two steps give
   $$
   r_n^\vartheta-r_{n+1}^\vartheta\ \ge\ \vartheta\,r_n^{\vartheta-1}\bigl(f(X_{n+1})-f(X_n)\bigr)\ \ge\ \frac{\vartheta\kappa\lVert X_{n+1}-X_n\rVert_\eta^2}{C\lVert\nabla F(X_n)\rVert_\eta}\ \ge\ \frac{\vartheta\kappa}{3C}\lVert X_{n+1}-X_n\rVert_\eta .
   $$
   Choose $N$ with $X_N$ close enough to $X^*$ and $r_N$ small enough that $\lVert X_N-X^*\rVert_\eta+\tfrac{3C}{\vartheta\kappa}r_N^\vartheta$ is less than the radius of the neighborhood. By induction the orbit never leaves the neighborhood after that, and $\sum_{n\ge N}\lVert X_{n+1}-X_n\rVert_\eta\le\tfrac{3C}{\vartheta\kappa}r_N^\vartheta<\infty$. So $X_n$ converges to $X^*$, hence $\rho_{n+1}=X_n^2/\operatorname{Tr}X_n^2$ converges too, and the limit is a closed frame.

The Łojasiewicz gradient inequality used here is a literature result, not formalized in this book. Its source is S. Łojasiewicz, *Sur la géométrie semi- et sous-analytique* (1993), Section IV, item 9 (p. 1592), [10.5802/aif.1384](https://doi.org/10.5802/aif.1384); the form with the constant $C$ is stated in K. Kurdyka, *On gradients of functions definable in o-minimal structures* (1998), Section 2 (p. 775), [10.5802/aif.1638](https://doi.org/10.5802/aif.1638). For its use in proving that a power iteration converges to a single point, see A. Uschmajew, *A new convergence proof for the higher-order power method and generalizations* (2015), Section 3.1, inequality (15), [arXiv:1407.4586v2](https://arxiv.org/abs/1407.4586v2).

The argument gives no rate; the exponent $\vartheta$ depends on the shape of the closed frames near the limit point. Orbits that settle in a diagonal slot eventually converge geometrically, with multiplier $c$.

**More than half wins (manual derivation).** Let $0<\eta<1$. If the weight $a=\rho_{ii}$ of some slot exceeds $\tfrac12$, then it increases at every subsequent beat and tends to $1$ geometrically:

$$
\rho'_{ii}-a\ \ge\ (2a-1)(1-c^2)\,a(1-a),\qquad 1-a_n\le(1-a_0)\bigl(1-(2a_0-1)(1-c^2)a_0\bigr)^n .
$$

Proof. Put $\beta=\sum_{k\ne i}\rho_{ik}^2$. Positive semidefiniteness gives $\rho_{ik}^2\le a\rho_{kk}$, so $\beta\le a(1-a)$; after deleting row $i$ and column $i$, the remaining block has trace $1-a$, so the sum of its squared entries is at most $(1-a)^2$. Hence $(\sigma^2)_{ii}=a^2+c^2\beta$ and $\tau\le a^2+2c^2\beta+(1-a)^2\le1$, and

$$
\rho'_{ii}-a\ \ge\ \frac{(a^2+c^2\beta)-a\bigl(a^2+2c^2\beta+(1-a)^2\bigr)}{\tau}=\frac{(2a-1)\bigl(a(1-a)-c^2\beta\bigr)}{\tau}\ \ge\ (2a-1)(1-c^2)a(1-a).
$$

As $a$ increases, $(2a-1)a$ does not decrease, so $1-a_{n+1}\le(1-a_n)\bigl(1-(2a_0-1)(1-c^2)a_0\bigr)$.

The threshold $\tfrac12$ cannot be lowered: each of the two slots of $I_2/2$ holds $\tfrac12$, and it is a closed frame. The test is easy to use: iterate a rational initial state exactly, and as soon as one diagonal entry exceeds $\tfrac12$, this proves that the orbit settles in that slot.

**The leader wins (manual derivation).** Holding more than half is a strong requirement. In fact a large enough lead suffices, and "large enough" has a definite scale: how much coherence the challenger can still borrow from the remaining slots. Let $0<\eta<1$. Write $a=\rho_{ii}$, let $b$ be the largest of the other diagonal entries, and let $w=1-a-b$ be the total weight of the remaining slots,

$$
\ell(\rho)=(a-b)-c^2w .
$$

If $\ell(\rho)>0$, the orbit converges to $E_{ii}$, and $\ell$ does not decrease along the orbit:

$$
\ell(T_\eta\rho)\ \ge\ \ell(\rho)\,\frac{c^2+(1-c^2)(a+b)}{\tau}\ \ge\ \ell(\rho)\bigl(1+(1-c^2)\,a(1-a)\bigr).
$$

Three special cases show how far it reaches.

- For $a>\tfrac12$, $\ell=(2a-1)+(1-c^2)w>0$, so the lead rule contains the more-than-half test.
- When only two slots carry weight, $w=0$ and the condition is just $a>b$: between two slots, the one with the larger diagonal entry always wins, however strong the dephasing and however large the coherence.
- For small $c$ the condition approaches $a>b$: under strong dephasing the largest diagonal entry wins.

Proof. Fix another slot $j$, put $b_j=\rho_{jj}$ and $w_j=1-a-b_j$, let $R$ be the slots other than $i$ and $j$, and put $s_1=\sum_{k\in R}\rho_{ik}^2$, $s_2=\sum_{k\in R}\rho_{jk}^2$, $t=\sum_{k\in R}\rho_{kk}^2+2c^2\sum_{k<l,\ k,l\in R}\rho_{kl}^2$. Then $(\sigma^2)_{ii}=a^2+c^2(\rho_{ij}^2+s_1)$, $(\sigma^2)_{jj}=b_j^2+c^2(\rho_{ij}^2+s_2)$ and $\tau=a^2+b_j^2+2c^2(\rho_{ij}^2+s_1+s_2)+t$. A direct computation shows that the coefficient of $\rho_{ij}^2$ cancels exactly:

$$
\tau\bigl[(1+c^2)\rho'_{ii}-(1-c^2)\rho'_{jj}-c^2\bigr]=a^2-b_j^2+c^2(1-c^2)s_1-c^2(1+c^2)s_2-c^2t .
$$

Positive semidefiniteness gives $s_2\le b_jw_j$; and every diagonal entry in $R$ is at most $b$, so $t\le c^2w_j^2+(1-c^2)bw_j$. Hence the right side is at least $a^2-f(b_j)$, where

$$
f(x)=x^2+c^2(1+c^2)\,x(1-a-x)+c^4(1-a-x)^2+c^2(1-c^2)\,b(1-a-x).
$$

Since $f'(x)=(1-c^2)\bigl(2x+c^2w\bigr)\ge0$, we get $f(b_j)\le f(b)=(b+c^2w)^2$. Therefore, for every $j\ne i$,

$$
(1+c^2)\rho'_{ii}-(1-c^2)\rho'_{jj}-c^2\ \ge\ \frac{a^2-(b+c^2w)^2}{\tau}=\ell(\rho)\,\frac{a+b+c^2w}{\tau}.
$$

The minimum of the left side over $j$ is $\ell(T_\eta\rho)$, because $\ell=(1+c^2)a-(1-c^2)b-c^2$; and $a+b+c^2w=c^2+(1-c^2)(a+b)$. This is the first inequality. Next, bound $\tau$:

$$
\tau\le\sum_k\rho_{kk}^2+c^2\sum_{k\ne l}\rho_{kk}\rho_{ll}=c^2+(1-c^2)\sum_k\rho_{kk}^2\le c^2+(1-c^2)\bigl(a^2+b(1-a)\bigr)\le1 ,
$$

so $\bigl(c^2+(1-c^2)(a+b)\bigr)/\tau\ge1+(1-c^2)\bigl(a(1-a)+ab\bigr)$. This is the second inequality.

Convergence. $\ell_n$ does not decrease, so $\ell_n\ge\ell_0>0$ and slot $i$ stays the leading slot. Moreover $\ell\le(1+c^2)a-c^2\le1$, so $a_n\ge a_*=(\ell_0+c^2)/(1+c^2)>0$. The bounded $\ell_n$ is multiplied at every beat by at least $1+(1-c^2)a_n(1-a_n)$, so $\sum_na_n(1-a_n)<\infty$, and hence $a_n\to1$. This proof uses neither the monotone quantity $\Lambda$ nor any literature result.

It also bounds the transient. As long as slot $i$ has not passed one half at beats $0$ through $N$, $a_*\le a_n\le\tfrac12$ for $0\le n\le N$ and $\ell_N\le\tfrac{1-c^2}2$, so $\ell_0\bigl(1+\tfrac12(1-c^2)a_*\bigr)^N\le\tfrac{1-c^2}2$. After the leading slot passes one half, the rate is given by the more-than-half test.

Example: in the three-slot example below, $a=\tfrac{10}{23}$ (the third slot), $b=\tfrac9{23}$, $w=\tfrac4{23}$ and $\ell=\tfrac{1-4c^2}{23}$. At $\eta=\tfrac7{10}$, $\ell=\tfrac{16}{575}>0$, so already at beat zero the orbit is known to settle in the third slot; at $\eta=\tfrac12$, $\ell$ is exactly zero, and the two beats of iteration there are needed.

**Which slot wins depends on the strength (manual derivation).** On three slots take $\rho=\tfrac1{23}\bigl(\begin{smallmatrix}9&6&3\\6&4&2\\3&2&10\end{smallmatrix}\bigr)$. At $\eta=\tfrac12$ the diagonal after two beats is $\tfrac{146691}{341344},\ \tfrac{9373}{170672},\ \tfrac{175907}{341344}$; the third slot holds more than half, so the orbit settles in the third slot. At $\eta=\tfrac3{10}$ the diagonal after four beats is approximately $0.5168,\ 0.0605,\ 0.4227$ (computed in exact fractions); the first slot holds more than half, so the orbit settles in the first slot. Same initial state, different strengths, different fates. Intuitively, under strong dephasing a beat sees almost only the diagonal, and the largest diagonal entry (the third slot, $\tfrac{10}{23}$) wins; under weak dephasing the orbit first approaches the pure state of the top eigenvector, and its largest component (the first slot) decides. For $c<\tfrac12$ the lead rule picks the third slot already at beat zero; for larger $c$ it no longer applies, and the boundary between the two outcomes is given at the end of this page.

**Almost every initial state settles in a diagonal slot (manual derivation, relying on the convergence result above).** Let $0<\eta<1$. For Lebesgue measure on the state space, the orbit of almost every initial state converges to one of the eight diagonal slots; here the state space is the positive semidefinite part of the $35$-dimensional affine space of symmetric matrices of trace one. The eight basins of attraction are open, and their union is an open set of full measure.

The proof has four steps.

1. A lemma that needs no invertibility. Let $g$ be a continuously differentiable map from an open subset of $\mathbb R^n$ to $\mathbb R^n$, let $p$ be a fixed point, and suppose $Dg(p)$ has an eigenvalue of modulus greater than $1$. Then there is $\delta>0$ such that the points whose orbits stay in the ball $B_\delta(p)$ forever form a null set.

   Proof: split the space as $E_u\oplus E_{cs}$, where the first summand is the sum of the generalized eigenspaces for eigenvalues of modulus greater than $1$ and the second collects the rest; $Dg(p)=B\oplus A$. Choose adapted norms with $\lvert Bv\rvert\ge\mu\lvert v\rvert$ and $\lvert Au\rvert\le(1+\gamma)\lvert u\rvert$, where $\mu>1+\gamma$, and take the larger of the two component norms as the norm on the whole space. Choose $\varepsilon$ with $\mu-\varepsilon>1+\gamma+\varepsilon$, then $\delta$ so that the remainder $g(x)-p-Dg(p)(x-p)$ has Lipschitz constant at most $\varepsilon$ on $B_\delta(p)$. For two points $x,y$ of the ball, put $w=x-y$ and $w'=g(x)-g(y)$; then $\lvert w'_u\rvert\ge\mu\lvert w_u\rvert-\varepsilon\lVert w\rVert$ and $\lvert w'_{cs}\rvert\le(1+\gamma)\lvert w_{cs}\rvert+\varepsilon\lVert w\rVert$. If $\lvert w_u\rvert\ge\lvert w_{cs}\rvert$, then $\lvert w'_u\rvert\ge(\mu-\varepsilon)\lvert w_u\rvert$ and $\lvert w'_{cs}\rvert<\lvert w'_u\rvert$: this cone is mapped into itself, and the $u$-component grows by a factor of at least $\mu-\varepsilon>1$ at every step. So the initial points of two different orbits that stay in the ball forever cannot satisfy $\lvert w_u\rvert\ge\lvert w_{cs}\rvert$, or their distance would be unbounded. Hence these points lie in a $1$-Lipschitz graph over a subset of $E_{cs}$. Since $E_{cs}$ has dimension less than $n$, such a graph is a null set.
2. On states with positive diagonal, one beat is a local diffeomorphism. Let $\mathcal X$ be the set of symmetric matrices of trace one with $D_\eta\rho$ positive definite. It is open, contains every state whose diagonal entries are all positive, and satisfies $T_\eta\mathcal X\subset\mathcal X$. At every point of $\mathcal X$, $DT(Y)=L(Y)-\operatorname{Tr}(L(Y))\,T_\eta\rho$. If $DT(Y)=0$, then $Z=D_\eta Y$ satisfies $\sigma Z+Z\sigma=\kappa\sigma^2$; for positive definite $\sigma$ the only solution is $Z=\kappa\sigma/2$, that is $Y=\kappa\rho/2$, and since $Y$ is traceless, $Y=0$. So $T_\eta^n$ is a local diffeomorphism at every point of $\mathcal X$, and preimages of null sets are null sets. The states with some diagonal entry equal to zero lie in eight hyperplanes and form a null set themselves.
3. Covering. The diagonal slots are attracting isolated fixed points, so the remaining closed frames form a compact set $\mathcal F'$. Each of them has a multiplier greater than $1$ (by the instability conclusion above). Apply step 1 to it, with the map $T_\eta$, which is defined and smooth on all symmetric matrices of trace one: there $\operatorname{Tr}\sigma=1$, so $\tau\ge\tfrac18$; this gives a ball and a null set. Finitely many such balls $B_1,\dots,B_M$ cover $\mathcal F'$; call the corresponding null sets $K_1,\dots,K_M$.
4. Conclusion. Suppose the orbit of an initial state $\rho_0$ with all diagonal entries positive does not converge to a diagonal slot. By the convergence result, it converges to a point of $\mathcal F'$. That point lies in some $B_i$, so from some beat $n_0$ on the orbit stays in $B_i$, that is, $T_\eta^{n_0}\rho_0\in K_i$. Such a $\rho_0$ lies in the union of the countably many null sets $(T_\eta^{n})^{-1}(K_i)$.

The lemma in step 1 has to be proved here. At closed frames with a zero diagonal entry (for instance $I_2/2$ padded with zeros) the linearization has a zero multiplier, so one beat is not a local diffeomorphism there; the usual statements of the center-stable manifold theorem require a local diffeomorphism and cannot be quoted directly. The lemma above keeps only the half of that theorem that concerns measure, and it needs no invertibility.

**A rational certificate (manual derivation).** By the convergence result and the monotonicity of $\Lambda$, the limit $\rho_\infty$ of an orbit satisfies $\Lambda(\rho_\infty)\ge\Lambda(\rho_n)$. So as soon as $\Lambda(\rho_n)>\Lambda_{\max}(\eta)$ at some beat, the limit can only be a diagonal slot. Example: at $\eta=\tfrac12$ we have $\Lambda_{\max}=\tfrac12$, and the three-slot example above has $\Lambda$ approximately $0.368,\ 0.424,\ 0.477,\ 0.526$ beat by beat, crossing $\tfrac12$ after the third beat. This certificate does not say which slot; the more-than-half test does.

## Effective weight: how large a diagonal entry a coherent group of slots is worth

The scale in the lead rule is $c^2w$: at most this much can the challenger borrow from the remaining slots. Where does this scale come from, and can it be made smaller? The answer lies in one quantity: iterate the beat without normalizing and watch how fast the trace grows. This quantity lies between the largest diagonal entry and the largest eigenvalue, and the stronger the dephasing, the closer it is to the former; a group of slots with no coherence to the outside competes by it. Throughout this section $0<\eta<1$.

**Definition.** For positive semidefinite $R\ne0$, put $Q(R)=(D_\eta R)^2$. This is the unnormalized beat: $T_\eta\rho=Q(\rho)/\operatorname{Tr}Q(\rho)$, and $Q(pR)=p^2Q(R)$. Let

$$
G(R)=\lim_{n\to\infty}\bigl(\operatorname{Tr}Q^n(R)\bigr)^{1/2^n} .
$$

We call $G(R)$ the effective weight of $R$. The limit exists: by $Q(pR)=p^2Q(R)$, $\operatorname{Tr}Q^{n+1}(\rho)=\bigl(\operatorname{Tr}Q^n(\rho)\bigr)^2\,\tau(T_\eta^n\rho)$, so for $\rho$ of trace one

$$
G(\rho)=\prod_{n\ge0}\tau\bigl(T_\eta^n\rho\bigr)^{1/2^{n+1}} ,
$$

and since $\tfrac18\le\tau\le1$, the product converges. By definition $G(pR)=pG(R)$ and $G(Q(R))=G(R)^2$; for a state of trace one the latter reads $G(\rho)^2=\tau(\rho)\,G(T_\eta\rho)$. On a closed frame $\tau$ is the same at every beat, so $G=\tau$: it is $1$ for a diagonal slot, $1/m$ for $I_S/m$, and $\tfrac27$ for $\rho^*$ at $\eta=\tfrac12$.

**Between the largest diagonal entry and the largest eigenvalue (manual derivation).** For $\rho$ of trace one, let $\beta=\max_k\rho_{kk}$ and let $\lambda_{\max}$ be the largest eigenvalue. Then

$$
\max\{\beta,\ c^2\lambda_{\max}\}\ \le\ G(\rho)\ \le\ \min\{\lambda_{\max},\ c^2+(1-c^2)\beta\} .
$$

For a diagonal state the two ends agree, $G=\beta$. As $c\to1$ both ends squeeze toward $\lambda_{\max}$, and as $c\to0$ toward $\beta$: without dephasing the competition compares largest eigenvalues; under complete dephasing it compares largest diagonal entries; at intermediate strengths $G$ interpolates.

Proof. Each of the four bounds uses a quantity that is squared under $Q$.

- $Q(R)_{kk}=\sum_l(D_\eta R)_{kl}^2\ge R_{kk}^2$, so $\operatorname{Tr}Q^n(\rho)\ge\rho_{kk}^{2^n}$ and $G\ge\beta$.
- Let $\Delta_R$ be the diagonal part of $R$, so $D_\eta R=cR+\eta\Delta_R$. From $0\preceq\Delta_R\preceq\lambda_{\max}(R)I$ we get $c\lambda_{\max}(R)\le\lambda_{\max}(D_\eta R)\le\lambda_{\max}(R)$, and squaring gives $c^2\lambda_{\max}(R)^2\le\lambda_{\max}(Q(R))\le\lambda_{\max}(R)^2$. Iterating $n$ times, $c^{2(2^n-1)}\lambda_{\max}^{2^n}\le\lambda_{\max}(Q^n(\rho))\le\lambda_{\max}^{2^n}$; then $\lambda_{\max}\le\operatorname{Tr}\le8\lambda_{\max}$ and taking $2^n$-th roots give $c^2\lambda_{\max}\le G\le\lambda_{\max}$.
- Put $\mu(R)=c^2\operatorname{Tr}R+(1-c^2)\max_kR_{kk}$, $t=\operatorname{Tr}R$ and $b=\max_kR_{kk}$. From $R_{kl}^2\le R_{kk}R_{ll}$, $\operatorname{Tr}Q(R)\le c^2t^2+(1-c^2)bt$ and $Q(R)_{kk}\le c^2tR_{kk}+(1-c^2)R_{kk}^2\le c^2tb+(1-c^2)b^2$. Together these give exactly $\mu(Q(R))\le\bigl(c^2t+(1-c^2)b\bigr)^2=\mu(R)^2$. Also $\operatorname{Tr}R\le8\mu(R)$, so $G(\rho)\le\mu(\rho)=c^2+(1-c^2)\beta$.

**Expansion near a dominant slot (manual derivation).** Suppose the first diagonal entry of $R$ is $a>0$ and all other entries are small relative to it: arrange the off-diagonal entries of the first row as a vector $u$, write $\tilde R$ for the principal block on the other slots, and suppose $\lvert u\rvert\le\varepsilon a$ and $\operatorname{Tr}\tilde R\le\varepsilon a$. Then for fixed $c$,

$$
G(R)=a+\frac{c^2}{2-c^2}\,\frac{\lvert u\rvert^2}{a}+O(\varepsilon^3a) .
$$

For the same $R$ the largest diagonal entry is $a$ and the largest eigenvalue is $a+\lvert u\rvert^2/a+O(\varepsilon^3a)$: the coefficient of the coherence term ranges from $0$ to $1$, and $G$ takes $c^2/(2-c^2)$.

Proof. Put $g(R)=a+\kappa_0\lvert u\rvert^2/a$. The unnormalized beat turns $a$ into $a^2+c^2\lvert u\rvert^2$, $u$ into $c\bigl(au+(D_\eta\tilde R)u\bigr)$, and $\tilde R$ into $Q(\tilde R)+c^2uu^{\!\top}$. So $g(Q(R))=a^2+(1+\kappa_0)c^2\lvert u\rvert^2+O(\varepsilon^3a^2)$, while $g(R)^2=a^2+2\kappa_0\lvert u\rvert^2+O(\varepsilon^4a^2)$. With $\kappa_0=c^2/(2-c^2)$ the two differ only by $O(\varepsilon^3a^2)$. After one beat the ratio of the coherence to the dominant entry goes from at most $\varepsilon$ to at most $c\varepsilon+O(\varepsilon^2)$, and the ratio of the weight of the other slots to the dominant entry becomes $O(\varepsilon^2)$, so along the iteration of $Q$ this $\varepsilon$ shrinks geometrically. By $G(Q(R))=G(R)^2$,

$$
\log G(R)=\log g(R)+\sum_{n\ge0}2^{-(n+1)}\Bigl(\log g\bigl(Q^{n+1}(R)\bigr)-2\log g\bigl(Q^n(R)\bigr)\Bigr) ,
$$

and the terms of the series on the right are $O(\varepsilon^3)$ times a geometric sequence, so their sum is $O(\varepsilon^3)$.

**Who wins in a direct sum (manual derivation).** Split the slots into groups, and suppose there is no coherence between groups: $\rho=\bigoplus_kR_k$, where $R_k$ is the block on group $k$, not necessarily normalized. The groups evolve separately, because $Q(\rho)=\bigoplus_kQ(R_k)$; after $n$ beats the weight of group $k$ is proportional to $\operatorname{Tr}Q^n(R_k)$, and

$$
\operatorname{Tr}Q^n(R_k)=\frac{G(R_k)^{2^n}}{G(\rho_k^{(n)})},\qquad \rho_k^{(n)}=\frac{Q^n(R_k)}{\operatorname{Tr}Q^n(R_k)} ,
$$

with the denominator between $\tfrac18$ and $1$. So the group with the largest effective weight takes all the weight: if $G(R_k)>G(R_j)$, then after $n$ beats the ratio of the weight of group $j$ to that of group $k$ is at most $8\bigl(G(R_j)/G(R_k)\bigr)^{2^n}$, a doubly exponential decay. The winning group then settles internally under its own beat; $G(\rho)=\max_kG(R_k)$. When two groups have equal effective weight, both survive: the ratio of the weight of group $k$ to that of group $j$ tends to $\tau_j/\tau_k$, where $\tau_k$ is the value of $\tau$ at the limit (a closed frame) of the orbit of group $k$ on its own.

So what groups compare is the effective weight $p_kG(\rho_k)$ (with $R_k=p_k\rho_k$), neither the total weight $p_k$ nor the largest diagonal entry in the group. When every group has a single slot, $G(R_k)=\rho_{kk}$, and this is "the largest diagonal entry wins".

Example (rational, checkable by hand): $c=\tfrac58$. On two slots, $\rho_B=\bigl(\begin{smallmatrix}1/2&2/5\\2/5&1/2\end{smallmatrix}\bigr)$ is a two-slot closed frame with coherence ($\sigma=\bigl(\begin{smallmatrix}1/2&1/4\\1/4&1/2\end{smallmatrix}\bigr)$, $\sigma^2=\tfrac58\rho_B$), so $G(\rho_B)=\tau=\tfrac58$. On three slots take $\rho=\tfrac38E_{11}\oplus\tfrac58\rho_B$, with diagonal entries $\tfrac38,\ \tfrac5{16},\ \tfrac5{16}$: the first slot has the largest diagonal entry. But the effective weights are $\tfrac38$ against $\tfrac58\cdot\tfrac58=\tfrac{25}{64}$, and the first slot loses. Beat by beat, the ratio of the weight of the first slot to that of the pair is $\tfrac58\bigl(\tfrac{24}{25}\bigr)^{2^n}$: after one beat the first slot has weight $\tfrac{72}{197}$, already below $\tfrac38$. The boundary is $a=\tfrac58(1-a)$, that is $a=\tfrac5{13}$; a slot whose diagonal entry $a$ lies between $\tfrac13$ and $\tfrac5{13}$ has the largest diagonal entry and still loses to the coherent pair.

**The scale of the lead rule, and its limit.** Suppose slot $i$ has no coherence with the other slots, has weight $a$, and the other slots carry $(1-a)\rho_B$. Who wins is decided exactly by comparing $a$ with $(1-a)G(\rho_B)$. The upper bound gives $(1-a)G(\rho_B)\le c^2(1-a)+(1-c^2)b=b+c^2w$ (with $b$ and $w$ as in the lead rule), so slot $i$ wins when $\ell>0$. This is what the lead rule says in the absence of coherence; the lead rule itself also covers the case in which slot $i$ is coherent with the other slots.

Conversely, $c^2$ cannot be replaced by a smaller constant that works for any number of slots. The proof of the lead rule does not depend on the number of slots; take for $\rho_B$ the equal-amplitude pure state on $m$ slots. Its largest eigenvalue is $1$, the lower bound gives $G(\rho_B)\ge c^2$, and so a slot with $a<c^2(1-a)$ must lose. Here $b=(1-a)/m$ and $w=(1-a)(m-1)/m$, so

$$
\frac{a-b}{w}=\frac{m\,a/(1-a)-1}{m-1} ,
$$

which tends to $a/(1-a)$ as $m$ grows and can come arbitrarily close to $c^2$. With only eight slots the challenger has at most seven, and the constant can be slightly smaller: in floating-point computation (`NUM`), the effective weight of the equal-amplitude pure state on seven slots is about $0.1915,\ 0.3314,\ 0.5525,\ 0.8359$ at $c=0.3,\ 0.5,\ 0.7,\ 0.9$, the corresponding boundaries for $(a-b)/w$ are about $0.0567,\ 0.2199,\ 0.4779,\ 0.8086$, while $c^2$ is $0.09,\ 0.25,\ 0.49,\ 0.81$; a random search over eight slots (`NUM`) found no state above these boundaries that still loses.

**The strongest criterion (manual derivation).** The lead rule can be written as $\rho_{ii}>\mu(R)$, where $R$ is the principal block of $\rho$ on the other slots and $\mu$ is the quantity used above to prove the upper bound. Here $\mu(R)$ is at least $G(R)$, and the conclusion survives when it is replaced by the smaller $G(R)$: as soon as $\rho_{ii}>G(R)$, the orbit settles in slot $i$, for any number of slots, and the excess over $1$ of the ratio $r=\rho_{ii}/G(R)$ is multiplied at every beat by at least a fixed factor greater than $1$. Among criteria that look only at $\rho_{ii}$ and $R$ this is the best one: when slot $i$ has no coherence with the other slots and $\rho_{ii}\le G(R)$, slot $i$ does not win (who wins in a direct sum, above). So for given $\rho_{ii}$ and $R$, the orbit settles in slot $i$ whatever the coherence between slot $i$ and the other slots, if and only if $\rho_{ii}>G(R)$.

Besides the properties shown above, the proof needs only one more property of $G$: for positive semidefinite $X$ and $X'$,

$$
\lvert G(X)-G(X')\rvert\ \le\ \lVert D_\eta^{1/2}(X-X')\rVert ,
$$

where $D_\eta^{1/2}$ multiplies the off-diagonal entries by $\sqrt c$ and the norm is the square root of the sum of squares of the entries. It follows that $G$ is continuous and that $G(X+vv^{\!\top})\le G(X)+\lvert v\rvert^2$.

First an operator inequality. For positive semidefinite $X$ write $A=D_\eta X$, and symmetrize "multiply by $A$, then dephase" as in the section on linearization: a symmetric matrix $Y$ goes to $\mathcal L_X(Y)=D_\eta^{1/2}M$, where $M=\tfrac12(AZ+ZA)$ and $Z=D_\eta^{1/2}Y$. For the inner product $\langle X,Y\rangle=\operatorname{Tr}XY$, $\mathcal L_X$ is self-adjoint and positive semidefinite, with $\langle Y,\mathcal L_X(Y)\rangle=\operatorname{Tr}(AZ^2)$. We have $\lVert M\rVert\le\lVert AZ\rVert$, and $M_{jj}$ is the inner product of the $j$-th columns of $A$ and $Z$, so $M_{jj}^2\le(A^2)_{jj}(Z^2)_{jj}$. Hence

$$
\langle Y,\mathcal L_X^2(Y)\rangle=c\lVert M\rVert^2+(1-c)\sum_jM_{jj}^2\ \le\ c\operatorname{Tr}(A^2Z^2)+(1-c)\sum_j(A^2)_{jj}(Z^2)_{jj}=\operatorname{Tr}\bigl(D_\eta(A^2)Z^2\bigr)=\langle Y,\mathcal L_{Q(X)}(Y)\rangle .
$$

Let $s(X)$ be the largest eigenvalue of $\mathcal L_X$. The inequality gives $s(X)^2\le s(Q(X))$, and $s(X)\le\lambda_{\max}(A)\le\operatorname{Tr}X$, so $s(X)^{2^n}\le\operatorname{Tr}Q^n(X)$ and $s(X)\le G(X)$. Next differentiate along the segment $X_0=X+tY$ ($Y=X'-X$, $0\le t\le1$), with a dot for the derivative in $t$. The matrices $X_j=Q^j(X_0)$ satisfy $D_\eta^{1/2}\dot X_{j+1}=2\mathcal L_{X_j}(D_\eta^{1/2}\dot X_j)$, and $s(X_j)\le G(X_j)=G(X_0)^{2^j}$, so multiplying these bounds together gives

$$
\lVert D_\eta^{1/2}\dot X_n\rVert\ \le\ 2^n\,G(X_0)^{2^n-1}\,\lVert D_\eta^{1/2}Y\rVert .
$$

Put $\Phi_n=\lVert D_\eta^{1/2}X_n\rVert^{1/2^n}$. By $\operatorname{Tr}X_{n+1}\le\lVert D_\eta^{1/2}X_n\rVert^2\le(\operatorname{Tr}X_n)^2$, $\Phi_n\ge G(X_0)$ and $\Phi_n\to G(X_0)$. So $\lvert\dot\Phi_n\rvert\le\bigl(G(X_0)/\Phi_n\bigr)^{2^n-1}\lVert D_\eta^{1/2}Y\rVert\le\lVert D_\eta^{1/2}Y\rVert$. Integrating along the segment and letting $n\to\infty$ gives the property.

Now the criterion. Write $a=\rho_{ii}$, $g=G(R)$, $r=a/g$ and $\lambda=\lambda_{\max}(R)$, let $m$ be the number of the other slots that carry weight, let $v$ be the vector of coherences between slot $i$ and the other slots, and put $x=c^2\lvert v\rvert^2$. The unnormalized beat turns $a$ into $a^2+x$ and $R$ into $Q(R)+c^2vv^{\!\top}$, and $G\bigl(Q(R)+c^2vv^{\!\top}\bigr)\le g^2+x$. The term $x$ is bounded as well. Let $\psi$ be a unit eigenvector of $R$ for $\lambda$. Then $R\succeq\lambda\psi\psi^{\!\top}$ gives $R_{kk}\ge\lambda\psi_k^2$, so $\lambda_{\max}(D_\eta R)\ge c\lambda+(1-c)\sum_k\psi_k^2R_{kk}\ge c_m\lambda$ with $c_m=c+\tfrac{1-c}m$, and iterating as in the proof of $c^2\lambda_{\max}\le G$ above gives $g\ge c_m^2\lambda$. Positive semidefiniteness of $\rho$ gives $vv^{\!\top}\preceq aR$, so $\lvert v\rvert^2\le a\lambda$ and $x\le\kappa ag$ with $\kappa=(c/c_m)^2<1$. When $a>g$, the quotient $(a^2+x)/(g^2+x)$ decreases in $x$, and normalization does not change the ratio, so the ratio $r'$ after one beat satisfies

$$
r'\ \ge\ \frac{a^2+\kappa ag}{g^2+\kappa ag}=\frac{r(r+\kappa)}{1+\kappa r},\qquad r'-1\ \ge\ \frac{r+1}{1+\kappa r}\,(r-1)\ \ge\ \frac2{1+\kappa}\,(r-1) .
$$

So $r$ tends to infinity (if $R=0$ at some beat, $\rho$ is already $E_{ii}$). Since $\operatorname{Tr}R\le mG(R)$, the total weight of the other slots is at most $m/r$, which tends to zero, and the orbit converges to $E_{ii}$. This proof uses neither the classification of closed frames nor the convergence result. It also bounds the transient: starting from $1<r_0<m$, after at most $\log\tfrac{m-1}{r_0-1}\big/\log\tfrac2{1+\kappa}$ beats (rounded up) one has $r\ge m$, and slot $i$ has at least half of the weight.

**A ladder of criteria (manual derivation).** To use this criterion one need not know $G(R)$ exactly; it is enough to approach it from above. Put $N_n(R)=\mu(Q^n(R))^{1/2^n}$ and $S_n(R)=\lambda_{\max}(Q^n(R))^{1/2^n}$. Under $Q$ neither $\mu$ nor $\lambda_{\max}$ exceeds its own square, and both lie between a fixed positive multiple of $\operatorname{Tr}R$ and $\operatorname{Tr}R$, so both sequences decrease to $G(R)$. Hence a single $n$ with $\rho_{ii}>N_n(R)$ or $\rho_{ii}>S_n(R)$ is enough for the orbit to settle in slot $i$, and when $\rho_{ii}>G(R)$ such an $n$ always exists. Since $N_0=\mu$, the first rung is the lead rule. Neither sequence contains the other: when $R$ is diagonal, $S_n(R)$ is the largest diagonal entry, equal to $G(R)$, while $N_n(R)$ is strictly larger if $R$ has two or more nonzero diagonal entries; in the example below, at $c=\tfrac12$, it is $N_2$ that is smaller than $S_2$.

Example: take the three-slot $\rho$ of "Which slot wins depends on the strength" and look at the third slot: $a=\tfrac{10}{23}$ and $R=\tfrac1{23}\bigl(\begin{smallmatrix}9&6\\6&4\end{smallmatrix}\bigr)$. The lead rule reaches $c<\tfrac12$. One finds $23^2N_1(R)^2=81+52c^2+36c^4$, so the criterion for $N_1$ is $36c^4+52c^2<19$, that is, $c<0.5497$. Next, $23^4N_2(R)^4=6561+6088c^2+8532c^4+7380c^6$, so the criterion for $N_2$ is $7380c^6+8532c^4+6088c^2<3439$, that is, $c<0.5885$. The criterion for $S_2$ is $399c^4+309c^2<133$, that is, $c<0.5549$. The rungs $N_3$, $N_4$ and $N_5$ reach $c<0.6021$, $c<0.6052$ and $c<0.6058$; the limit $G$ reaches $c<0.6059$ and already fails at $c=0.6060$ (exact rational computation). The actual switch comes later: at $c=0.6426$ the orbit still settles in the third slot, and at $c=0.6427$ it settles in the first (exact rational computation). So at $c=0.6426$ the third slot wins although $\rho_{33}<G(R)$: its coherence with the other slots helps it.

**Which rungs are subadditive.** The proof above does not use $N_n(X+Y)\le N_n(X)+N_n(Y)$. How far up the ladder this inequality holds depends on the number of slots: it holds for $N_1$ and $N_2$ on any number of slots; for every $N_n$ and for $G$ on two slots; and for $N_3$ on three slots. On four or more slots it fails for $G$ and for every $N_n$ with $n\ge4$, for every $0<c<1$; for $N_3$ it fails on five or more slots for every $0<c<1$, and on four slots for every $0<c<0.7107$. Below, $u=c^2$ and $\ell_k(M)=u\operatorname{Tr}M+(1-u)M_{kk}$, so that $\mu=\max_k\ell_k$; and $A=D_\eta R$, $d_j=u+(1-u)\delta_{jk}$.

- Any number of slots (manual derivation). $N_1$ and $N_2$ are maxima of norms. In $N_1(R)^2=\max_k\bigl(u\sum_{j,l}A_{jl}^2+(1-u)\sum_lA_{kl}^2\bigr)$ the expression in parentheses is a positive semidefinite quadratic form in the entries of $R$. For $N_2$, $N_2(R)^4=\max_k\sum_{j,l}w_{jl}(A^2)_{jl}^2$ with $w_{jl}=\tfrac12(d_j+d_l)u$ for $j\ne l$ and $w_{jj}=d_j$. Take $\gamma=u\mathbf 1+\tfrac{1-u}2e_k$ and $\Gamma=\operatorname{diag}(\gamma)$. Then $w_{jl}=\gamma_j\gamma_l$ for $j\ne l$, while $w_{jj}-\gamma_j^2\ge0$ (it is $u(1-u)$ for $j\ne k$ and $\tfrac14(1-u)(3+u)$ for $j=k$). So the sum equals $\operatorname{Tr}\bigl(\Gamma^{1/2}A^2\Gamma^{1/2}\bigr)^2+\sum_j(w_{jj}-\gamma_j^2)\lvert Ae_j\rvert^4$: the first term is the fourth power of the Schatten 4-norm of $A\Gamma^{1/2}$, and the second is a nonnegative combination of the fourth powers of the column lengths.
- Two slots (manual derivation). First a lemma: let $F$ be convex and positively homogeneous of degree one on the positive semidefinite cone, positive and twice continuously differentiable on a neighborhood of the cone without the origin, and with a positive semidefinite gradient on the image of $Q$; then $R\mapsto F(Q(R))^{1/2}$ is convex on the cone. Along a line $R+tH$ put $H'=D_\eta H$, $g(t)=F\bigl((A+tH')^2\bigr)$ and $\Omega=\nabla F(A^2)$; then $g'=2\operatorname{Tr}(\Omega AH')$ and $g''\ge2\operatorname{Tr}(\Omega H'^2)$, and the Cauchy–Schwarz inequality with Euler's identity $\operatorname{Tr}(\Omega A^2)=g$ gives $g'^2\le4g\operatorname{Tr}(\Omega H'^2)\le2gg''$, so $\sqrt g$ is convex. Start from $F=\ell_k$ and apply the lemma rung by rung: as long as the gradient at each rung is positive semidefinite on the image of $Q$, every $\ell_k(Q^n(R))^{1/2^n}$ is convex, so their maximum $N_n$ is subadditive, and so is the limit $G$. Let $\Omega$ be the gradient of $\ell_k(Q^n(\cdot))$ at $Q(R)$; the gradient one rung up, at $R$, is $\Omega'=D_\eta(A\Omega+\Omega A)$. Flipping the sign of one slot changes nothing, so let $R_{12}\ge0$; write $U$ and $V$ for the $(1,2)$ entries of $A\Omega+\Omega A$ and $A\Omega-\Omega A$. Then $\det\Omega'=4\det A\det\Omega+(1-u)U^2-V^2$, so it is enough that the entries of $\Omega$ are nonnegative and $\lvert V\rvert\le(1-u)U$. For $n=0$, $\lvert V\rvert=(1-u)A_{12}$ and $U=(1+u)A_{12}$. One rung up, let $R=Q(W)$ and $B=D_\eta W$; the two quantities formed from $B$ and $\Omega'$ are $U'=c\operatorname{Tr}(B)\,U+2B_{12}(A_{11}\Omega_{11}+A_{22}\Omega_{22}+2A_{12}\Omega_{12})$ and $V'=c\,\tfrac{\operatorname{Tr}A}{\operatorname{Tr}B}\,V-2(1-u)B_{12}(A_{11}\Omega_{11}-A_{22}\Omega_{22})$, and since $\operatorname{Tr}A=\operatorname{Tr}B^2\le(\operatorname{Tr}B)^2$, $\lvert V'\rvert\le(1-u)U'$.
- Three slots (manual derivation, with eight coefficient certificates checked by exact rational computation, [proof and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/12563b4b3de75bda284092920d6d640e64f68d97/experiments/quantum-geometry/weight-ladder-slots.md)). The gradient of $\ell_k(Q^2(R))$ on the image of $Q$ can fail to be positive semidefinite, as an example at $c=\tfrac1{20}$ shows ([supplementary note](https://github.com/the-omega-institute/trureturing-experiments/blob/1ef5f50c74f42f2a3d7d211237ee49db4067c198/experiments/quantum-geometry/weight-ladder-three-slot-gradient.md)), so the lemma does not apply. Instead one proves directly that the second variation of $\ell_k(Q^3(R))$ is nonnegative. It is a sum of three quadratic forms, of which the last two are nonnegative; the first can be negative only in one small region, where the second makes up for it. The positive definiteness that remains reduces to the positivity of eight polynomials, each with a certificate on its coefficients.
- Four or more slots (manual derivation; the polynomial identity and the coefficients are checked by the [same program](https://github.com/the-omega-institute/trureturing-experiments/blob/12563b4b3de75bda284092920d6d640e64f68d97/experiments/quantum-geometry/replay/weight-ladder-slots-certificate.py)). Let one slot carry almost all the weight: $X=\left(\begin{smallmatrix}1&\varepsilon v^{\!\top}\\\varepsilon v&R\end{smallmatrix}\right)$, with $R$ on the other three slots and with small entries. Put $q=c^2/2$, $A_0=D_\eta R$, $A_{j+1}=D_\eta(A_j^2)$ and $\Pi_j=(\mathbf 1+A_{j-1})\cdots(\mathbf 1+A_0)$. Expanding beat by beat along the orbit gives $G(X)=1+\varepsilon^2f(v,R)+O(\varepsilon^4)$ with $f(v,R)=\sum_{j\ge0}q^{j+1}\lvert\Pi_jv\rvert^2$ (at $R=0$ this is the term $\tfrac{c^2}{2-c^2}\lvert v\rvert^2$ of the expansion near a dominant slot). If $G$ were subadditive, $f$ would have to be a convex function of $(v,R)$. Take $v=(1,-c^2\delta,0)$ and $R=\delta\left(\begin{smallmatrix}2&1&0\\1&2&1\\0&1&2\end{smallmatrix}\right)$, and let $v_3$, $R_{13}$ and $R_{33}$ move at the speeds $\tfrac12c^5\delta^2$, $-\tfrac12c^4(4-3c)\delta^2$ and $1$. The second derivative of $f$ is $-\tfrac1{32}c^{13}(1-c)\bigl(2P_0+TcP_1\bigr)\delta^4+O(\delta^5)$, where $T=\tfrac1{1-q}$, $P_0=8+22c-18c^2-33c^3+27c^4$ and $P_1=-12+12c+20c^2-12c^3-33c^4+27c^5$; for $0<c<1$ and $0\le T\le2$ the parenthesis is positive (it is linear in $T$, and at both ends $T=0,2$ its Bernstein coefficients are all positive). So $f$ is not convex when $\delta$ is small. For $n\ge4$, $N_n$ has the same expansion with $T$ replaced by $1+q+\cdots+q^{n-4}+c^2q^{n-4}\le1+c^2$, and with one more term $O(\delta^{2^n})$ that does not carry $\varepsilon^2$; with step $\delta^3$ and $\varepsilon^2=\delta^5$ it is negligible. The excess obtained in this way is tiny. A larger one: at $c=\tfrac35$, for $X_1=\left(\begin{smallmatrix}10&4&4&-8\\4&11&-5&1\\4&-5&11&1\\-8&1&1&20\end{smallmatrix}\right)$ and $X_2=\left(\begin{smallmatrix}10&4&4&-8\\4&5&5&1\\4&5&5&1\\-8&1&1&20\end{smallmatrix}\right)$, the values of $G$ and of every $N_n$ with $n\ge5$ at $X_1+X_2$ exceed the sums of their values at $X_1$ and $X_2$, by a relative amount of about $1.9\times10^{-8}$ for $n=5$ and about $2.3\times10^{-8}$ for $n=7,\dots,13$ (exact rational computation). Adding empty slots changes neither $N_n$ nor $G$, so the same holds with more slots. For $N_3$ take another limit: add one slot to a positive definite $M$, with weight $(2+\sigma)\tau$ and with coherences $\tau(y+\sigma\tau y')$ to $M$, where $\sigma=0,\pm1$. Suppose that after three beats the first diagonal entry of $M$ is strictly the largest. As $\tau\to0$, the sum of the two values of $\ell_1(Q^3(\cdot))$ at $\sigma=\pm1$ minus twice the value at $\sigma=0$ equals $2\tau^4K(y',y)+O(\tau^5)$, where $K$ is a quadratic form determined by $M$ and $c$; when $K$ has a negative direction, $N_3$ is not subadditive. On four slots take $M=\left(\begin{smallmatrix}1&\varepsilon&\zeta\\\varepsilon&2\varepsilon^2&\varepsilon^2\\\zeta&\varepsilon^2&2\varepsilon^2\end{smallmatrix}\right)$ with $\zeta=-c\varepsilon^3+\nu\varepsilon^5$: for small $\varepsilon$ the leading term of the determinant of the matrix of $K$ is a quadratic polynomial in $\nu$, and for every $0<c<c_2$ there is a $\nu$ that makes it negative, where $c_2=0.71071\ldots$ is the only root in $(0,1)$ of a polynomial of degree fifteen with integer coefficients. On five slots take $M=\left(\begin{smallmatrix}ff^{\!\top}+\varepsilon\mathbf 1&\varepsilon g\\\varepsilon g^{\!\top}&10\varepsilon\end{smallmatrix}\right)$ with $f=(1,s,s)$ and $g=(-2s,1,1)$: for every $\tfrac7{10}\le c<1$, $K$ has a negative direction once $s<1$ is close enough to $1$ and $\varepsilon$ is small enough. So $N_3$ fails to be subadditive on four slots for every $0<c<c_2$, and on five or more slots for every $0<c<1$; the formula for $K$ and the two determinants are in the [same proof](https://github.com/the-omega-institute/trureturing-experiments/blob/12563b4b3de75bda284092920d6d640e64f68d97/experiments/quantum-geometry/weight-ladder-slots.md).

## The skeleton: a simplex with the eight slots as vertices

There are many closed frames, each with its own multipliers. Is there an overall map of them? There is. View the eight slots as the eight vertices of a seven-dimensional simplex: every closed frame lives in some face, and its number of unstable directions is at least the dimension of that face; when the dephasing is strong enough, each face holds exactly one closed frame, and its number of unstable directions equals the dimension of the face. In this section an unstable direction means a multiplier greater than $1$, counted with multiplicity; let $0<\eta<1$.

**Faces are invariant sets.** Take a nonempty set $S$ of slots. A state supported on $S$ (rows and columns outside $S$ are zero) is still supported on $S$ after one beat, and one beat within the face is the same map on $|S|$ slots. So the results of the earlier sections hold within each face; a face with $|S|=2$ is called an edge.

**At least as many unstable directions as the dimension of the face (manual derivation).** A closed frame in which exactly $m$ slots carry weight has at least $m-1$ unstable directions.

The proof reuses the direction from the section on linearization and the instability criterion. Let $S$ be the set of weighted slots. For a real vector $z$ supported on $S$ with $\sum_kz_kb_k=0$, take $Z=W\sigma+\sigma W$ (with $W=\operatorname{diag}(z)$); there we computed $\operatorname{Tr}(Z\rho)=0$, and the difference of the two sides of the criterion is $4\tau\,z^{\!\top}Bz$ with $B=\sigma\circ\rho$. $B$ is positive definite on $S$: the block of $\sigma$ on $S$ is $c\rho+\eta\Delta$, which is at least $\eta\min_{k\in S}\rho_{kk}$ times the identity; the Schur product theorem gives $B\succeq\eta\min_{k\in S}\rho_{kk}\cdot\Delta$ (on $S$), and $\Delta$ is positive definite on $S$. The map $z\mapsto Z$ is injective (look at the diagonal entries $2z_k\rho_{kk}$ of $Z$), so these $Z$ span an $(m-1)$-dimensional space; together with $\sigma$, the quadratic form $q$ of the criterion's proof is positive definite on an $m$-dimensional space ($\sigma$ has no cross term with any $Z$). By the min-max principle, the symmetric operator $D_\eta^{1/2}AD_\eta^{1/2}$ has at least $m$ eigenvalues greater than $1$; removing the eigenvalue $2$ of $L$ leaves at least $m-1$ for $DT$.

**Vertices and edges.** The case $m=1$ is a diagonal slot, with no unstable direction. A closed frame with exactly one unstable direction can only have two weighted slots. The closed frames on two slots $i,j$ can all be written down: the diagonal entries must be equal, and the coherence $r=\rho_{ij}$ satisfies $r=0$ or $c^2(2r)^2=2c-1$.

| Closed frame on the edge | Multipliers (multiplicity) | Number of unstable directions |
|---|---|---|
| $(E_{ii}+E_{jj})/2$ | $2$ (1), $2c$ (1), $c$ (12), $0$ (21) | $1$ for $\eta>\tfrac12$, $2$ for $\eta<\tfrac12$ |
| the two with coherence ($\eta<\tfrac12$), $r=\pm\tfrac x2$, $c^2x^2=2c-1$ | $\tfrac1c$ (1), $\tfrac{1-c}c$ (1), $\tfrac{1\pm cx}2$ (6 each), $0$ (21) | $1$ |

So the closed frames with exactly one unstable direction are the $28$ states $(E_{ii}+E_{jj})/2$ for $\eta>\tfrac12$, and the $56$ two-slot frames with coherence for $\eta<\tfrac12$ (at $\eta=\tfrac12$ the two coincide, and one multiplier equals $1$ exactly). They are the saddles between two slots. On such an edge, the lead rule says that the side with the larger diagonal entry wins; when the two sides are equal, the diagonal entries stay equal, and the orbit converges to the closed frame on that edge with equal diagonal entries.

Derivation of the two-slot closed frames: write the diagonal entries as $a,b$ ($a+b=1$). Subtracting the two diagonal equations gives $(a-b)(\tau-1)=0$. Now $\tau=1$ requires $c^2r^2=ab$, while $r^2\le ab$ and $c<1$, so $ab=0$, which is a diagonal slot. Hence $a=b=\tfrac12$, and the off-diagonal equation $r\tau=cr$ gives $r=0$ or $\tau=\tfrac12+2c^2r^2=c$.

**The shape of the boundary at a saddle (manual derivation).** Let $\eta\ne\tfrac12$, and let $p$ be the closed frame with exactly one unstable direction on the edge of slots $1$ and $2$ (the table above): $(E_{11}+E_{22})/2$ for $c<\tfrac12$, and one of the two with coherence for $c>\tfrac12$. Write $d=\rho_{11}-\rho_{22}$, $u_k=\rho_{1k}$ and $v_k=\rho_{2k}$ ($k\ge3$), and put

$$
\Psi(\rho)=d+\kappa\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr),\qquad \kappa=\frac{2c^2}{2-c^2}\quad\bigl(c<\tfrac12\bigr),\qquad \kappa=\frac{2c^2}{2-c+c^2}\quad\bigl(c>\tfrac12\bigr) .
$$

Then there are constants $\delta>0$ and $K$ such that, when every entry of $\rho-p$ is at most $\varepsilon<\delta$ in absolute value, states with $\Psi(\rho)>K\varepsilon^3$ settle in slot $1$ and states with $\Psi(\rho)<-K\varepsilon^3$ settle in slot $2$.

So the boundary between the basins of attraction of slots $1$ and $2$ is tangent at $p$ to the hyperplane $\rho_{11}=\rho_{22}$, and to second order it is $\Psi=0$: near the saddle, the coherence of a slot with the remaining slots is converted into diagonal weight at $\kappa$ times its square. As $c$ goes from $0$ to $1$, $\kappa$ increases from $0$ to $1$, and both expressions equal $\tfrac27$ at $c=\tfrac12$. For $c<\tfrac12$, $\kappa$ is exactly the coefficient in the expansion of the effective weight near a dominant slot (with $a=\tfrac12$ there): to second order, $\Psi$ is the effective weight of the principal block without slot $2$ minus that of the principal block without slot $1$, so near the saddle what is compared is the effective weight of each of the two slots together with the remaining slots.

Proof. One beat gives exactly

$$
d'=\frac{d\,(\rho_{11}+\rho_{22})+c^2\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr)}{\tau} .
$$

At $p$ we have $\rho_{11}+\rho_{22}=1$ and $\tau=\tfrac12$ ($c<\tfrac12$) or $\tau=c$ ($c>\tfrac12$); $\lambda=1/\tau$ is the multiplier greater than $1$ in the table above. Every term of $u'$ and $v'$ carries a factor $u$ or $v$; the coefficients at $p$ give $u'=cu$ and $v'=cv$ for $c<\tfrac12$, and $u'=\tfrac12u+\beta v$, $v'=\tfrac12v+\beta u$ for $c>\tfrac12$, where $\beta=c\rho_{12}$ and $\beta^2=\tfrac14(2c-1)$. In both cases $\lvert u'\rvert^2-\lvert v'\rvert^2=s\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr)+O(\varepsilon^3)$, with $s=c^2$ or $s=\tfrac14-\beta^2=\tfrac12(1-c)$. $\kappa$ solves the equation $c^2\lambda+\kappa s=\lambda\kappa$, so

$$
\Psi'=\lambda\Psi+O\bigl(\varepsilon\lvert\Psi\rvert+\varepsilon^3\bigr) .
$$

Let $w$ be the total weight of the remaining slots. After one beat, a diagonal entry of the remaining slots is a sum of squares of coherences and of entries of the block on the remaining slots, divided by $\tau$, so $w'\le C\bigl(\lvert u\rvert^2+\lvert v\rvert^2+w^2\bigr)$. Take one beat first: $w$ becomes $O(\varepsilon^2)$, the other coordinates stay $O(\varepsilon)$, and $\Psi>K\varepsilon^3$ persists for large $K$ and small $\delta$ (with a different constant). From then on, measure the size of the other coordinates by

$$
Y=\max\bigl\{\lvert\rho_{12}-p_{12}\rvert,\ \lvert u\rvert,\ \lvert v\rvert,\ \zeta\sqrt w\bigr\} .
$$

The multipliers of the deviation of $\rho_{12}$ and of $u$ and $v$ have modulus less than $1$ (the table above), so with $\zeta$ small we get $Y'\le\theta Y+C(Y^2+\Psi^2)$ with $\theta<1$; also $\lvert d-\Psi\rvert\le\kappa Y^2$. Put $M=\kappa+c^2/\zeta^2$ and suppose $\Psi>KY^3$. As long as $\Psi\le MY^2$, we have $\Psi'\ge\lambda_1\Psi$ and $Y'\le\theta_1Y$ with $\lambda_1>1>\theta_1$: hence $\Psi'>KY'^3$ still holds, while $\Psi/Y^2$ is multiplied at every beat by at least $\lambda_1/\theta_1^2>1$. So after finitely many beats $\Psi>MY^2$, and then $d\ge\Psi-\kappa Y^2>c^2Y^2/\zeta^2\ge c^2w$. This is exactly the condition of the lead rule (with $a=\rho_{11}$ and $b=\rho_{22}$), and the orbit settles in slot $1$. For $\Psi<-K\varepsilon^3$, exchange the two slots.

Numerical check (`NUM`): at $c=0.2,\ 0.4,\ 0.6,\ 0.8$, five random directions of deviation were taken for each, and bisection located the value of $d$ on the boundary; its ratio to $-\kappa\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr)$ differs from $1$ by less than one percent at $\varepsilon=3\times10^{-3}$ and tends to $1$ as $\varepsilon$ decreases.

**Strong dephasing: the skeleton is the simplex itself (manual derivation).** For $\eta>\eta_c(8)$, the closed frames are exactly the $255$ states $I_S/|S|$ ($S$ runs over the nonempty sets of slots, and $I_S$ is the identity on $S$ padded with zeros), one per face, at the barycenter of the face. $I_S/|S|$ has exactly $|S|-1$ unstable directions, the dimension of the face. By face dimension from zero to seven there are $8,\ 28,\ 56,\ 70,\ 56,\ 28,\ 8,\ 1$ of them: the eight slots are sinks, and the horizon $I_8/8$ is a source. At equality, $\eta=\eta_c(8)$, there are $128$ more: the eight-slot equal-amplitude closed frame with $x=\tfrac37$ and its diagonal sign conjugates, each with one multiplier exactly equal to $1$.

Proof. The quadratic $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$ of the first section has real roots if and only if $\eta/c\le m/\bigl(2\sqrt{k(m-k)}\bigr)$. Over $m\le8$ and $1\le k\le m-1$ the right side has maximum $4/\sqrt7$, attained at $m=8$ with $k=1$ or $7$; and $\eta/c>4/\sqrt7$ is exactly $\eta>\eta_c(8)$. Then every block has a single eigenvalue, so the closed frame is diagonal; a diagonal closed frame satisfies $\rho_{kk}^2=\tau\rho_{kk}$ and is constant on its support. The multipliers follow by direct computation: for any $\eta$, the multipliers of $I_S/|S|$ (with $|S|=m$) are

| Direction | Multiplier | Count |
|---|---|---|
| diagonal directions within $S$ (traceless) | $2$ | $m-1$ |
| coherent directions within $S$ | $2c$ | $m(m-1)/2$ |
| coherent directions between $S$ and the rest | $c$ | $m(8-m)$ |
| all others | $0$ | $(8-m)(9-m)/2$ |

For $\eta\ge\tfrac12$ only the first row exceeds $1$ (at $\eta=\tfrac12$ the second row equals $1$ exactly).

**How many unstable directions does a given closed frame have (hand derivation)?** Suppose $0<c<1$. On the slots of positive population, join $i$ and $j$ when $\rho_{ij}\ne0$ for $i\ne j$. If this graph has $q$ connected components, all $35$ normalized multipliers belong to $[0,2]$, and exactly $q-1$ equal $2$. They describe relative changes in the component weights. Set $Z=I-c\sigma/\tau$. The fixed-point equation gives $\sigma Z=(1-c)\operatorname{diag}\rho$. Each active component has constant population $\delta>0$, so $Z^{-1}=\sigma/((1-c)\delta)$ there. Weighted Cauchy–Schwarz applied to the columns gives $\operatorname{Tr}(ZY^2)\ge(1-c)\sum_iY_{ii}^2$, bounding the Rayleigh quotient of the linearization by $2$. Equality forces each column $Ye_i$ to be parallel to $\sigma e_i$, and the symmetry of $Y$ makes the factors agree on linked slots. The input perturbation is therefore a multiple of the corresponding block of $\rho$ on each component. Removing the common scaling leaves $q-1$ dimensions.

On a connected component with $m>1$ slots, write $\sigma=aP+b(I-P)$, where $a>b>0$ and $P$ is a rank-$k$ projection with constant diagonal. Put $r=2(1-c)\delta/\tau$. The block contributes the following number $u$ of unstable directions and multiplicity $z$ of the unit multiplier to the unnormalized derivative $L$.

$$
u=\frac{k(k+1)}2+(m-1)+\mathbf1_{r>1},\qquad z=k(m-k)-(m-1)+\mathbf1_{r=1}.
$$

To see where $m-1$ comes from, first keep only the $cI$ term of the dephasing operator. Since $a+b=\tau/c$, there are already $k(k+1)/2$ multipliers above one within the upper eigenspace and $k(m-k)$ equal to one between the two eigenspaces. Restore the diagonal term and diagonalize $(P_{ij}^2)$ orthogonally. Its row sums are $p$ and the block is connected, so a unit eigenvector $x$ orthogonal to the constant vector has eigenvalue $\theta<p$. Along $\operatorname{diag}x$ the diagonal term adds a positive rank-one term. The square of its coefficient in the direction between the two eigenspaces is proportional to $2(p-\theta)>0$, which makes exactly one unit multiplier unstable. The constant direction gives a two-dimensional sector spanned by $P,I-P$. The radial multiplier there is $2$, and the trace gives $2+r$ for the sum of the two, so the other is $r$. To assemble the blocks, count one multiplier $2$ for each active singleton. For eigenvalues $\alpha,\beta$ from distinct active components, perturbations between them give $c(\alpha+\beta)/\tau$ with the product of their multiplicities. All multipliers involving an empty slot are below one. Add the contributions and remove one radial $2$ from the unstable count to obtain the normalized counts. For example, take a connected block with $P=J_5/5$ and three empty slots. At $c=5/11$ the ratios $a/b=3/2$ and $8/3$ both give closed frames. Their respective values $r=132/125$ and $48/55$ give five and four unstable directions. [Exact inertia of the five-slot example](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-fixed-frame-census/check_census.py)

**The signed count (manual derivation, using one literature result).** Let $0<\eta<1$, and suppose no closed frame has a multiplier equal to $1$. Then there are only finitely many closed frames, and if each closed frame with $u$ unstable directions is counted as $(-1)^u$, the total is

$$
\sum_{\rho}(-1)^{u(\rho)}=1 .
$$

Under strong dephasing this is $8-28+56-70+56-28+8-1=1$. It shows that closed frames cannot appear or disappear one at a time as $\eta$ varies: new closed frames can only be born in pairs, and the numbers of unstable directions within a pair differ by an odd number.

Proof. One beat is defined for every real symmetric matrix $X$ of trace one, positive semidefinite or not: $\sigma=D_\eta X$ has trace $1$, so $\tau=\operatorname{Tr}\sigma^2\ge\tfrac18$, and $\sigma^2/\tau$ is always a state. So $T_\eta$ maps the $35$-dimensional affine space of real symmetric matrices of trace one smoothly into the set $K$ of states, and all fixed points lie in $K$. Take a closed ball $B$ centered at $I_8/8$ that contains $K$ in its interior. For $0\le s\le1$, the map $X\mapsto X-\tfrac18I_8-s\bigl(T_\eta X-\tfrac18I_8\bigr)$ has no zero on the boundary of $B$, because $\tfrac18I_8+s\bigl(T_\eta X-\tfrac18I_8\bigr)$ lies in $K$. By homotopy invariance, the Brouwer degree of $X\mapsto X-T_\eta X$ on $B$ equals the degree at $s=0$, which is $1$. The zeros are exactly the closed frames; when no multiplier equals $1$, every zero is a regular zero and hence isolated, and $K$ is compact, so there are finitely many, and the degree is the sum of the signs of $\det(I-DT)$ at the zeros. Here $\det(I-DT)=\prod_i(1-\lambda_i)$, the product running over the $35$ multipliers counted with multiplicity. The multipliers are all real, and each multiplier greater than $1$ contributes one minus sign, so the sign is $(-1)^u$, where $u$ is counted with multiplicity.

The two properties of the Brouwer degree used here (homotopy invariance; when all zeros are regular, the degree equals the sum of the signs of the Jacobian determinants at the zeros) are a literature result, not formalized in this book. Its source is K. Deimling, *Nonlinear Functional Analysis* (1985), Chapter 1, Sections 1 to 3, [10.1007/978-3-662-00547-7_1](https://doi.org/10.1007/978-3-662-00547-7_1).

**Closed frames are born in pairs (manual derivation).** Let $\eta_c(4)<\eta<\eta_c(8)$, with $\eta$ different from $\eta_c(5)$, $\eta_c(6)$ and $\eta_c(7)$; here $\eta_c(4)=2/(2+\sqrt3)\approx0.536$. Then all closed frames can be listed. Apart from the $255$ states $I_S/|S|$, each one is assembled from an equal-amplitude block with coherence and a flat part: on $m$ slots (with $m\ge5$ and $\eta<\eta_c(m)$) take an equal-amplitude block, with $x$ one of the two positive roots $x_+>x_-$, followed by a diagonal sign conjugation; among the remaining $8-m$ slots choose any $f$ for the flat part, where $f$ may be zero; the diagonal entries of the two parts are fixed by $\delta=\tau\mu/(c\mu+\eta)^2$ from the first section and by $\tau$. The number of closed frames is

$$
255+256\sum_{m\ge5,\ \eta<\eta_c(m)}\binom8m
$$

and the number of unstable directions is

$$
u=m-1+2f\quad(x=x_+),\qquad u=m+2f\quad(x=x_-).
$$

| Range of $\eta$ | Number of closed frames |
|---|---|
| $\eta>\eta_c(8)\approx0.602$ | $255$ |
| $\eta_c(7)<\eta<\eta_c(8)$, $\eta_c(7)\approx0.588$ | $511$ |
| $\eta_c(6)<\eta<\eta_c(7)$, $\eta_c(6)\approx0.573$ | $2559$ |
| $\eta_c(5)<\eta<\eta_c(6)$, $\eta_c(5)=\tfrac59$ | $9727$ |
| $\eta_c(4)<\eta<\eta_c(5)$ | $24063$ |

At each critical strength $\eta_c(m)$, the branches $x_+$ and $x_-$ separate from the double root $x=(m-2)/\bigl(2(m-1)\bigr)$; their numbers of unstable directions differ by one, so they cancel in the signed count, and the total stays $1$, as the signed count above requires.

Proof. First, which blocks occur. $\eta>\eta_c(4)$ means $\eta/c>2/\sqrt3$. The quadratic of the first section, for multiplicity $k$ of the larger eigenvalue and block size $m$, has real roots if and only if $\eta/c\le m/\bigl(2\sqrt{k(m-k)}\bigr)$; for $m\le8$ and $2\le k\le m-2$ the right side is at most $2/\sqrt3$ (attained at $m=8$ with $k=2$ or $6$), so such blocks do not occur. A block with $k=m-1$ requires the ratio of the larger eigenvalue to the diagonal value to satisfy $\mu>\eta/c$, but for $\eta>\tfrac12$ both roots of $(m-1)\mu^2-m\mu+\eta^2/c^2=0$ are less than $\eta/c$, so these do not occur either. What remains is $k=1$, the equal-amplitude blocks, which require $\eta\le\eta_c(m)$; for $\eta>\eta_c(4)$ only $m\ge5$ is possible, and two such blocks do not fit into eight slots. Flat blocks and single slots all have diagonal entry $\tau$, and together they form one flat part. The count is $\binom8m\cdot2\cdot2^{m-1}\cdot2^{8-m}=256\binom8m$: choose the slots, the root, the signs and the flat part.

Next, count the unstable directions. $L$ preserves each of the following classes of directions; take them one at a time.

- Inside the equal-amplitude block: the second class of the section on symmetry protection gives $m-1$ multipliers greater than $1$; the direction along the equal-amplitude line has multiplier less than $1$ at $x_+$ and greater than $1$ at $x_-$; the third class has multipliers less than $1$.
- Moving weight within the flat part and between the two parts: on these directions $L$ has the eigenvalue $2$ with multiplicity $f+1$ (the $\rho_B$ of the equal-amplitude block, the identity of the flat part, and the traceless diagonal directions inside the flat part); removing the one belonging to $\rho$ itself leaves $f$ when $f\ge1$. The coherent directions inside the flat part have multiplier $2c<1$.
- Coherence between a flat slot and the equal-amplitude block: if $\xi$ is an eigenvector of $\sigma$ in the block with eigenvalue $s$, the direction $e_k\xi^{\!\top}+\xi e_k^{\!\top}$ has multiplier $c(1+s/\tau)$. For $\xi$ along the equal-amplitude direction this equals $c\bigl(1+\mu/(c\mu+\eta)\bigr)$, which exceeds $1$ if and only if $\mu>\eta^2/c^2$; for $\eta>\tfrac12$ both roots satisfy this, giving $f$ such multipliers. For $\xi$ orthogonal to the equal-amplitude direction it equals $c+\eta/(c\mu+\eta)$, which is less than $1$ because $\mu>1$.
- Directions involving slots without weight: the multipliers are $c$, $c\lambda_\pm/(c\lambda_\pm+\eta\delta)$ or $0$, all less than $1$.

The total is $m-1+2f$, with one more at $x_-$. None of these multipliers equals $1$ for the $\eta$ assumed here, so the condition of the signed count holds.

**As the dephasing weakens.** When $\eta$ drops below $\eta_c(m)$, closed frames with coherence appear in the faces of $m$ slots; when it drops below $\tfrac12$, $2c>1$ and $I_S/|S|$ gains $m(m-1)/2$ unstable directions. The role of the frame with exactly $m-1$ unstable directions then passes to the equal-amplitude frames with coherence: the closed frame of an equal-amplitude block at the larger root, together with its diagonal sign conjugates ($2^{m-1}$ in all), has exactly $m-1$ unstable directions for $\eta<\eta_c(m)$. The reason: of the three classes of directions in the section on symmetry protection, only the $m-1$ directions of the second class are unstable; the coherent directions between the block and the rest have multipliers $c\lambda_\pm/(c\lambda_\pm+\eta\delta)$, which are less than $1$. For $m=8$ and $\eta=\tfrac12$ these are the seven unstable directions of $\rho^*$. For $\tfrac12<\eta<\eta_c(m)$ the equal-amplitude line also has a smaller positive root, and the closed frame it gives has $m$ unstable directions, the extra one along the equal-amplitude line. When $\eta$ drops below $\eta_c(4)$, continuous families of closed frames appear (the rank-two blocks of the first section, parametrized by closed equilateral octagons), so the closed frames are no longer finite in number, and the signed count above has to be replaced by a form that holds for continuous families; this page does not do that.

## General dephasing: coherence survives only between slots that cannot be told apart

So far the dephasing has treated every off-diagonal entry alike, so all coherence is lost and only the diagonal slots remain as resting points. What changes if different pairs of slots have different retention rates, say each of the three address bits has its own rate, or one bit is not read out at all? The answer depends on one thing only: which slots the dephasing cannot tell apart. Between such slots coherence survives, and the resting point is a pure state inside their class; between slots that are told apart, even only slightly, coherence is eventually lost.

**Setting (a variant of the `MODEL`).** The dephasing is given by a matrix $C$: real symmetric, positive semidefinite, with unit diagonal and nonnegative entries. The product $\sigma=C\circ\rho$ is taken entrywise, and $C_{ij}$ is the retention rate of the coherence between slots $i$ and $j$; one beat is still $\rho\mapsto\sigma^2/\operatorname{Tr}\sigma^2$. The Schur product theorem makes $\sigma$ positive semidefinite. $C_{ij}=0$ means that the coherence between this pair of slots is erased in a single beat. Nonnegativity of the entries cannot be dropped: $C=\bigl(\begin{smallmatrix}1&-1\\-1&1\end{smallmatrix}\bigr)$ is positive semidefinite with unit diagonal, it sends the pure state $(v_1,v_2)$ to $(v_1,-v_2)$, and when both amplitudes are nonzero the orbit alternates with period two and does not converge. With entries of either sign this is the only way convergence can fail: every orbit converges to a closed frame or to a cycle of two states that alternate from beat to beat (manual derivation; proof in [the section of J.4 on comparing states two beats apart](appendix-j-s04-klein64-mixed-frames.md#sec-appendix-j-two-beat-comparison)). Four examples:

- Uniform: $C_{ij}=c$ ($i\ne j$), the setting of the previous sections.
- Bitwise: each of the three address bits has its own retention rate $c_1,c_2,c_3\in[0,1]$, and $C_{xy}$ is the product of the retention rates of the bits in which $x$ and $y$ differ.
- Translation-invariant: the retention rate depends only on the XOR of the two addresses, $C_{xy}=\hat p(x\oplus y)$, where $\hat p(z)=\sum_ap_a(-1)^{a\cdot z}$ and $p$ is a probability distribution on three-bit strings $a$. Such a dephasing is the mixture that, with probability $p_a$, multiplies $\rho_{xy}$ by the sign $(-1)^{a\cdot(x\oplus y)}$; every positive semidefinite $C$ with unit diagonal that depends only on the XOR has this form. Nonnegative entries require $\hat p\ge0$, which holds whenever $p_0\ge\tfrac12$. The bitwise case is the one in which the three bits flip sign independently. On translation-invariant states (Walsh diagonalization above), it replaces the spectrum $\lambda$ by the convolution $(p*\lambda)_a=\sum_bp_b\lambda_{a\oplus b}$, and one beat is $\lambda_a'=\frac{(p*\lambda)_a^2}{\sum_b(p*\lambda)_b^2}$: take one step of the walk $p$ on the eight characters, then square and renormalize. The uniform case is $p_0=c+\tfrac\eta8$ with $p_a=\tfrac\eta8$ otherwise; then $(p*\lambda)_a=c\lambda_a+\tfrac\eta8$, which is the one beat in the sector above.
- Partition: split the slots into classes, with $1$ within a class and $c$ between classes. The bitwise case with $c_1=c$ and $c_2=c_3=1$ distinguishes only the first bit: two classes of four slots each.

**Classes.** Put slots with $C_{ij}=1$ in one class. This is an equivalence relation: since $C$ is positive semidefinite with unit diagonal, $C_{ij}=\langle g_i,g_j\rangle$ for unit vectors $g_i$, and $C_{ij}=1$ if and only if $g_i=g_j$. Hence $C_{ij}$ depends only on the classes of $i$ and $j$; every retention rate between different classes is less than one, and the largest of them is denoted $c_{\max}$. The dephasing cannot tell apart the slots of one class at all. A pure state supported in a single class is called a pure state inside one class. In the uniform case each class has one slot; in the bitwise case a class consists of the addresses that agree in every bit that is read out. In the translation-invariant case, $H=\{z:\hat p(z)=1\}$ consists of the $z$ with $a\cdot z=0$ for every $a$ in the support of $p$; it is a subgroup of $\mathbb Z_2^3$, and the classes are the cosets of $H$. The subspace spanned by one class is left untouched by this dephasing; in the literature it is called a decoherence-free subspace.

**Covariance.** One beat commutes with conjugation by orthogonal transformations within the classes: if $U$ is a block-diagonal orthogonal matrix (each block acting on one class), then $C\circ(U\rho U^{\!\top})=U\,(C\circ\rho)\,U^{\!\top}$, because $C$ is constant on each "class by class" block; and $\Theta$ commutes with every orthogonal conjugation. So the basis within each class can be rotated freely, and once a class has more than one slot, the diagonal slots are no longer special.

**Conclusion (manual derivation).**

1. $\Lambda(\rho)=(\operatorname{Tr}\sigma^3)^2/(\operatorname{Tr}\rho\sigma)^3$, with $\sigma=C\circ\rho$, never decreases from one beat to the next; it fails to rise at some beat if and only if the state at the next beat is already a closed frame (when all entries of $C$ are positive, this is equivalent to the current state being a closed frame). Every orbit converges to a single closed frame.
2. Instability. If a closed frame has two weighted slots $i\ne j$ with $C_{ij}\rho_{ij}^2<\rho_{ii}\rho_{jj}$, it has a multiplier greater than $1$. When the two slots lie in different classes, this condition holds automatically.
3. Stable closed frames. The closed frames with no multiplier greater than $1$ are exactly the pure states inside one class. Their multipliers are $1$ (along the sphere of pure states of that class, "the class size minus one" of them), $C_{ij}$ (one for each slot $j$ outside the class, with $i$ any slot of the class) and $0$. When the class has more than one slot, the pure states inside it are not isolated fixed points: they form a whole sphere, and the multiplier $1$ is exactly the direction along that sphere; the orbit is drawn to some point on the sphere.
4. More than half wins. If the diagonal block of $\rho$ on some class has an eigenvalue $a>\tfrac12$, then the largest eigenvalue of that block increases by at least $(2a-1)(1-c_{\max}^2)a(1-a)$ at every beat and tends to $1$ geometrically, and the orbit converges to a pure state inside that class. (With a single class there are no retention rates between classes, and $c_{\max}$ is taken to be $0$.) With one slot per class, the lead rule of the section on convergence also holds, with $c$ replaced by $c_{\max}$.
5. For Lebesgue measure, the orbit of almost every initial state converges to a pure state inside some class. In particular, when every off-diagonal $C_{ij}$ is less than one, each class has one slot and almost every initial state settles in a diagonal slot; in the bitwise case this happens as soon as all three bits are read out (each $c_b<1$), whether or not the three retention rates are equal.

The proofs follow item by item.

- Item 1: the proofs in the section on the quantity that only goes up and in the section on convergence use only three facts about $D$: it is self-adjoint and positive definite on symmetric matrices, it maps positive semidefinite matrices to positive semidefinite matrices, and it does not increase the sum of squared entries. When all entries of $C$ are positive, entrywise multiplication by $C$ satisfies all three; with the inner product replaced by $\langle U,V\rangle_C=\sum_{i,j}U_{ij}V_{ij}/C_{ij}$ we have $\lVert\sigma\rVert_C^2=\operatorname{Tr}\rho\sigma$, and the proofs of monotonicity and convergence go through word for word; convergence still uses the Łojasiewicz gradient inequality. When $C$ has zero entries, run the proof inside the image of entrywise multiplication by $C$, that is, in the subspace of symmetric matrices that vanish where $C_{ij}=0$: $\sigma_n$ and $G_n$ both lie there, entrywise multiplication by $C$ is self-adjoint and positive definite on this subspace, and the inner product sums only over positions with $C_{ij}>0$. This shows that $\sigma_n$ converges, and then so does $\rho_{n+1}=\sigma_n^2/\tau_n$. The equality condition is $\sigma_{n+1}=\sigma_n$; since a positive semidefinite matrix has a unique positive semidefinite square root, this is equivalent to $\rho_{n+1}$ being a closed frame.
- Item 2: the proof of the criterion in the second section works for any self-adjoint positive definite $D$, with right side $\tau\langle Z,Z\rangle_C$. The computation of the second section also carries over unchanged, now with $B_{kl}=C_{kl}\rho_{kl}^2$: taking $z=e_i/b_i-e_j/b_j$ gives $z^{\!\top}Bz\ge2\bigl(\rho_{ii}\rho_{jj}-C_{ij}\rho_{ij}^2\bigr)/(b_ib_j)>0$. Two slots in different classes have $C_{ij}<1$, while $\rho_{ij}^2\le\rho_{ii}\rho_{jj}$. When $C$ has zero entries, the same argument runs in the subspace above: $\sigma$ and $Z=W\sigma+\sigma W$ both lie in it, and the nonzero eigenvalues of $L=A\circ D$ coincide with those of the symmetric operator $D^{1/2}AD^{1/2}$.
- Item 3: a pure state inside one class, $\rho=vv^{\!\top}$, satisfies $\sigma=\rho$ and $\rho^2=\rho$, so it is a closed frame. Rotate the basis within the class so that $v$ becomes the first slot; the linearization $L(Y)=\sigma\,(C\circ Y)+(C\circ Y)\,\sigma$ has eigenvalue $C_{1j}$ on $E_{1j}+E_{j1}$ (equal to $1$ when $j$ is in the same class) and $0$ on the remaining traceless directions. Conversely, suppose a closed frame has no multiplier greater than $1$. By item 2, any two weighted slots lie in the same class and satisfy $\rho_{ij}^2=\rho_{ii}\rho_{jj}$. Writing the positive semidefinite matrix as a Gram matrix, this says that the vectors of the slots are pairwise parallel, so the rank is one: it is a pure state inside one class.
- Item 4: rotate the basis within that class so that the diagonal block becomes a diagonal matrix, with $a$ in position $i$. Then row $i$ has no off-diagonal entries within the class. Put $\gamma=\sum_kC_{ik}^2\rho_{ik}^2$, summed only over $k$ outside the class; positive semidefiniteness gives $\gamma\le c_{\max}^2\,a(1-a)$. Hence $(\sigma^2)_{ii}=a^2+\gamma$ and $\tau\le a^2+2\gamma+(1-a)^2\le1$, and the same computation as for the more-than-half test gives $\rho'_{ii}-a\ge(2a-1)\bigl(a(1-a)-\gamma\bigr)/\tau\ge(2a-1)(1-c_{\max}^2)a(1-a)$. The largest eigenvalue of the new diagonal block is at least its diagonal entry $\rho'_{ii}$. Rotating the basis again at every beat, the bound holds at every beat. As the largest eigenvalue tends to $1$, the state approaches the set of pure states inside the class; by item 1 the orbit converges to one of them. The proof of the lead rule goes through as well: replace $c^2$ by $c_{\max}^2$ in $\ell$ and in the identity there, and each coherence term $c^2\rho_{kl}^2$ by $C_{kl}^2\rho_{kl}^2$; the coefficient of $\rho_{ij}^2$ still cancels, and every other step uses only $C_{kl}^2\le c_{\max}^2$.
- Item 5: repeat the four steps by which the section on convergence shows that almost every initial state settles in a diagonal slot, with the lemma unchanged, but work with the mid-beat states, so that the argument also covers $C$ with zero entries. Let $V$ be the set of symmetric matrices of trace one that vanish where $C_{ij}=0$. The map $\rho\mapsto C\circ\rho$ sends the symmetric matrices of trace one linearly onto $V$, so preimages of null sets in $V$ are null sets. The mid-beat states obey their own recursion $\sigma_{n+1}=S(\sigma_n)$ with $S(\sigma)=C\circ\sigma^2/\operatorname{Tr}\sigma^2$. Fixed points of $S$ correspond one to one to closed frames ($\sigma=C\circ\rho$, $\rho=\sigma^2/\tau$), and $\rho_n$ converges if and only if $\sigma_n$ does; at corresponding fixed points $S$ and one beat have the same nonzero multipliers, because their linearizations are the same pair of linear maps composed in the two orders. The set $\mathcal X$ of the section on convergence is replaced by the positive definite $\sigma$ in $V$; it contains $I_8/8$, so $\det\sigma$ does not vanish identically on $V$ and $\det\sigma=0$ is a null set; the mid-beat states are positive semidefinite, and those that are not positive definite lie in this null set. On this set $S$ is a local diffeomorphism. For a tangent vector $Z$ of $V$, that is, a traceless symmetric matrix vanishing where $C_{ij}=0$,
  $$
  DS(Z)=\frac1\tau\,\mathcal A\Bigl(Z-\frac{\operatorname{Tr}(\sigma Z)}{\tau}\,\sigma\Bigr),\qquad \mathcal A(Z)=C\circ(\sigma Z+Z\sigma),
  $$
  and $\langle Z,\mathcal A(Z)\rangle_C=2\operatorname{Tr}(Z\sigma Z)>0$ for $Z\ne0$, so $DS(Z)=0$ forces $Z$ to be a multiple of $\sigma$; since $Z$ is traceless and $\operatorname{Tr}\sigma=1$, $Z=0$. The set is invariant under $S$: for positive definite $\sigma$, $C\circ\sigma^2\succeq\lambda_{\min}(\sigma^2)\,(C\circ I)=\lambda_{\min}(\sigma^2)\,I$, using the Schur product theorem once more. By item 4, a closed frame whose diagonal block on some class has an eigenvalue above $\tfrac12$ can only be a pure state inside one class, so the remaining closed frames form a compact set; by item 3 each has a multiplier greater than $1$. At unstable closed frames with singular $\sigma$ (for example $I_2/2$ inside one class, padded with zeros), $S$ is not a local diffeomorphism, so the covering step still uses the lemma of the section on convergence that needs no invertibility.

**Closed frames in the two-valued case (manual derivation).** In the partition case ($1$ within classes, $c=1-\eta$ between them) all closed frames can be written down. Write $P(\rho)$ for the block-diagonal part of $\rho$ (the blocks within each class are kept, the blocks between classes are set to zero); then $\sigma=c\rho+\eta P(\rho)$, and the same algebra as in the first section gives $P(\rho)=\sigma(\tau-c\sigma)/(\tau\eta)$, a polynomial in $\sigma$, so a closed frame commutes with its own block-diagonal part. Rotate the basis within each class so that the diagonal blocks of $\rho$ become diagonal matrices; then $P(\rho)=\operatorname{diag}(\rho)$, $\rho$ is a closed frame of the previous sections (uniform dephasing), and there is no coherence within a class. Conversely, such states together with their rotations within classes are all closed frames.

The definitions and results of the section on effective weight carry over to any $C$, with $Q(R)=(C\circ R)^2$: $\beta\le G\le\lambda_{\max}$ still holds (the upper bound uses the Schur product theorem, $C\circ R\preceq\lambda_{\max}(R)\,I$), and so does the rule for who wins in a direct sum. In particular, for a state with no coherence between classes, the class whose block has the largest top eigenvalue wins (when that class is unique), and the resting point is the pure state of the top eigenvector of that block (when that eigenvalue is simple). The strongest criterion and the ladder of criteria do not carry over: their proofs use that all pairs of slots have the same retention rate, and for general $C$ both have counterexamples. Below, slot $i$ is a class of its own.

**The strongest criterion can fail.** For general $C$ there are states with $\rho_{ii}>G(R)$ whose orbit settles in another slot. Four slots in all are enough (manual derivation, with a concrete state checked in interval arithmetic); there are also such states on eight slots, all of which carry weight (interval arithmetic); with three slots in all there are none (manual derivation). On fifty-two slots there is an example in which $G(R)$ can be found by hand. The state is not normalized, and $3\le k<l\le52$ below: $C_{12}=\tfrac1{20}$, $C_{1k}=\tfrac1{40}$, $C_{2k}=\tfrac{49}{100}$, $C_{kl}=\tfrac7{31}$; $\rho_{11}=1+\tfrac1{5000}$, $\rho_{22}=1$, $\rho_{kk}=\tfrac12$, $\rho_{12}=\tfrac45$, $\rho_{1k}=\tfrac4{25}$, $\rho_{2k}=0$, $\rho_{kl}=\tfrac{31}{98}$. Both $C$ and $\rho$ are positive semidefinite. The block $R$ on the slots other than slot $1$ satisfies $Q(R)=R$, so $G(R)=1<\rho_{11}$; yet at beat $13$ slot $2$ has weight $0.548267\ldots$, more than half, and the orbit settles in slot $2$ (exact rational computation). The reason is that slot $1$ is coherent both with slot $2$ and with the group of fifty slots, so the first beat already creates a little coherence between these two blocks. Over the next few beats this coherence is multiplied by about $\tfrac{49}{100}(1+4)=2.45$ each time ($1$ and $4$ are the largest eigenvalues of $C\circ R$ on the two blocks), while the lead of slot $1$ only about doubles, so the two blocks join forces first. When every pair of slots has the same retention rate $c<1$, the same construction gives a factor of at most $1+c<2$ (manual derivation).

**Where the criterion still holds, and what can always be used (manual derivation).** In two cases $\rho_{ii}>G(R)$ is still sufficient, and the condition has to be checked only for $C$ on the other slots. First, $C_{jk}=1/(1+\lvert x_j-x_k\rvert^2)$ with points $x_j$ in a Euclidean space: this covers the uniform case and the partition case, with any retention rate between classes (when it is zero, the claim holds directly). Second, $C$ is a mixture of random sign flips, which with probability $p_a$ multiplies $\rho_{jk}$ by $\epsilon^a_j\epsilon^a_k$ ($\epsilon^a_j=\pm1$), and the probability of no flip is at least $\tfrac12$; this is the situation in the translation-invariant case with $p_0\ge\tfrac12$. In the bitwise case, $\prod_b(1+c_b)+4\prod_b(1-c_b)\ge4$ is also enough; a middle range of retention rates is undecided. What can be used for every $C$ is the first rungs of the ladder. Replace $\mu(R)$ by $\max_k\sum_lC_{kl}^2R_{ll}$ (when all pairs of slots have the same retention rate, this is $\mu(R)$) and keep the definitions of $N_n$ and $S_n$; both sequences still decrease to $G(R)$. When $\rho_{ii}>N_3(R)$ or $\rho_{ii}>S_4(R)$, the orbit settles in slot $i$; from $N_4$ and $S_5$ on, every rung has counterexamples (exact rational computation, about $10^{25}$ slots). In terms of a factor: when $m\ge2$ of the other slots carry weight, $\rho_{ii}\ge m^{1/26}G(R)$ is enough; with eight slots in all, a factor of $1.067$ is enough (interval arithmetic). The exponent $\tfrac1{26}$ cannot be lowered: the infimum of the factors that are enough for all $C$ and all such states lies between $0.386\,(m-1)^{1/26}$ and $m^{1/26}$. The proofs are long and given separately; every item has been rederived or recomputed by a reader other than the author, and none of it is formalized. [Proof and verification](https://github.com/the-omega-institute/trureturing-experiments/blob/0e35b7a128ed415bedeecbc2c830f649b0a0ad24/experiments/ch39-omega-research/replay/klein64-general-dephasing-criterion.md)

**Some examples.**

- One slot per class: the resting points are the diagonal slots. The uniform case is the setting of the previous sections; the same holds in the bitwise case with three unequal retention rates.
- A single class: one beat is $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$; the eigenvectors stay fixed and the eigenvalues are squared and renormalized. If the largest eigenvalue is unique, the orbit converges to the pure state of its eigenvector.
- Only the first bit is distinguished (two classes of four slots), $\eta=\tfrac12$: take $\rho=\tfrac12\rho_A\oplus\tfrac12\rho_B$ with $\rho_A=\operatorname{diag}(\tfrac7{10},\tfrac1{10},\tfrac1{10},\tfrac1{10})$ and $\rho_B=I_4/4$. There is no coherence between the two classes, so one beat squares and renormalizes the two blocks separately: $\operatorname{Tr}(\tfrac12\rho_A)^2=\tfrac{13}{100}$ and $\operatorname{Tr}(\tfrac12\rho_B)^2=\tfrac1{16}$. After one beat the first class has weight $\tfrac{52}{77}$, and its largest eigenvalue is $\tfrac{49}{77}=\tfrac7{11}>\tfrac12$. By item 4 the orbit converges to the pure state $E_{11}$ in the first class. (In this example the blocks stay diagonal throughout; for a general state the limiting pure state inside the class carries coherence.) Here $\rho$ is block diagonal, so $\sigma=\rho$ and the conclusion does not depend on $\eta$; the largest block eigenvalue is $\tfrac7{20}$ at the start, so item 4 applies only from the first beat on. The effective weight of the section on effective weight makes this more direct: there is no dephasing within a class, so the effective weight of the block on a class is its largest eigenvalue, here $\tfrac12\cdot\tfrac7{10}=\tfrac7{20}$ against $\tfrac12\cdot\tfrac14=\tfrac18$.
- Translation-invariant dephasing has only sixteen types of resting point. $\mathbb Z_2^3$ has $16$ subgroups ($1,7,7,1$ of orders $1,2,4,8$), and each subgroup $H$ gives one type: the stable closed frames are exactly the pure states supported on a coset of $H$. In terms of the three addresses $(x,y,z)$ with $z=x\oplus y$ of [§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3): the retention rate looks only at the third address $z$, and a stable closed frame has amplitude only on cells with $z\in H$, with row and column in the same coset of $H$. When $H$ contains only zero, these are the eight diagonal slots; when $H$ is the whole group, there is no dephasing.
- Numerical check (`NUM`): for bitwise dephasing (three retention rates drawn at random between $0.2$ and $0.97$) and for randomly drawn dephasing matrices, $200$ random initial states each all settled in diagonal slots; for bitwise dephasing with one bit not read out, $300$ random initial states all ended at a two-slot pure state carrying coherence along that bit.

The part of the address that is read out settles; the part that is not read out stays coherent and becomes purer at every beat. The size of the retention rates changes only how fast the orbit settles and where it lands, not the type of resting point; that type is fixed by which slots cannot be told apart.

**When $C$ has zero entries**, all of the above still holds; only the equality condition of item 1 has to be read as stated there: for example, with $C_{01}=0$, the state $\rho=I_8/8+\tfrac1{10}(E_{01}+E_{10})$ is not a closed frame, but after one beat it is $I_8/8$, and $\Lambda$ equals $\tfrac18$ at both beats. Complete dephasing ($C=I$, that is, $\eta=1$) is the simplest example: one beat is $\rho\mapsto\operatorname{diag}(\rho)^2/\tau$, which sees only the diagonal, and when the largest diagonal entry is unique the orbit settles in that slot. Numerical check (`NUM`): for seven dephasing matrices with zero entries, $120$ random initial states each all ended at a pure state inside one class.

## When the column label is read out at every beat: individual records and the statistics of landing points

The previous sections iterate $T_\eta$: at every beat the whole density table is read again as an amplitude table. $\Theta$ comes from discarding the column label of a pure state on two registers. If the mirror side reads out the column label at every beat and records it, how does the state on the row label evolve, and is the probability of landing in each slot its Born weight? The answer: the state stays pure at every beat and settles at random in one slot; the landing probabilities are not the Born weights: for any two slots, the ratio of the landing probability of the heavier slot to that of the lighter one is at least the ratio of their Born weights; and iterating $T_\eta$ does not give the average of these records either.

**Setting (another reading of the `MODEL`).** Read the $64$ entries of $\sigma=D_\eta\rho$ as amplitudes $\sigma_{ij}/\sqrt\tau$ on two registers, and read out the column label in the computational basis. The label $j$ is read with probability $(\sigma^2)_{jj}/\tau$, and the row label is left in the pure state $\sigma e_j/\lvert\sigma e_j\rvert$. Averaging over $j$,

$$
\sum_j\frac{(\sigma^2)_{jj}}{\tau}\cdot\frac{\sigma e_je_j^{\!\top}\sigma}{(\sigma^2)_{jj}}=\frac{\sigma^2}{\tau}=T_\eta\rho ,
$$

so within one beat, $T_\eta\rho$ is exactly the average of the records. At the next beat the same is done to the pure state of each record. This random process is called the record chain below.

**One step of the record chain (manual derivation).** When the state is a pure state $\psi$, write $w_k=\psi_k^2$. Then $\sigma e_j=\psi_j\bigl(c\psi+(1-c)\psi_je_j\bigr)$, so the probability $p_j$ of reading $j$ and the weights after the readout are

$$
p_j=\frac{w_jZ_j}{\bar Z},\qquad Z_j=c^2+(1-c^2)w_j,\qquad \bar Z=\sum_kw_kZ_k=c^2+(1-c^2)\sum_kw_k^2,\qquad w_j'=\frac{w_j}{Z_j},\qquad w_k'=\frac{c^2w_k}{Z_j}\quad(k\ne j) .
$$

For $c>0$, the signs of the amplitudes do not change, apart from an overall sign. Each time $j$ is read, the ratio of the weight of slot $j$ to that of every other slot is multiplied by $1/c^2$, so a slot that has been read is more likely to be read again. After one step the mean weight of slot $i$ is $p_i$, which lies between the Born weight $w_i$ ($c=1$) and $w_i^2/\sum_kw_k^2$ ($c=0$).

**Conclusion (manual derivation).** Let $0<\eta\le1$.

1. The record chain converges with probability one to a diagonal slot, and every weighted slot has a positive probability of being the landing point. By contrast, $T_\eta$ started from a pure state whose largest amplitude is unique always settles in that slot.
2. For $\eta=1$ the chain settles in one beat, and it lands in slot $i$ with probability $w_i^2/\sum_kw_k^2$.
3. When only two slots carry weight and $0<\eta<1$, put $r=w_1/w_2$; the probability of landing in slot $2$ is
   $$
   \pi_2(r)=\frac{h(r)}{h(r)+h(1/r)/r},\qquad h(r)=\sum_{k\ge0}\frac{c^{(k+1)(k+2)}\,r^{-k}}{\bigl(r+c^{2k}\bigr)\bigl(r+c^{2k+2}\bigr)} .
   $$
   For $r>1$, $\pi_2(r)<\tfrac1{1+r}=w_2$: the landing probability of the trailing slot is strictly less than its Born weight. Together with item 2, no strength makes the landing probabilities equal to the Born weights for every initial state.
4. Let $0<\eta<1$, let slot $1$ have the strictly largest weight, and put $\alpha_k=w_k/w_1$. The probability that the weight of slot $k$ catches up with that of slot $1$ at some beat (that is, $w_k\ge w_1$) is at most $\varepsilon(\alpha_k)$,
   $$
   \varepsilon(\alpha)=\frac{\sum_{j<0}\alpha^{-j}c^{\,j(j+1)}}{\sum_{j<j_*}\alpha^{-j}c^{\,j(j+1)}} ,
   $$
   where $j_*$ is the smallest positive integer with $\alpha\,c^{-2j_*}\ge1$. Hence slot $1$ is the landing point with probability at least $1-\sum_{k\ne1}\varepsilon(\alpha_k)$. As $c\to1$, $\varepsilon(\alpha)\to0$, and the leading term of $\ln\varepsilon(\alpha)$ is $-(\ln\alpha)^2/\bigl(4\ln(1/c)\bigr)$: the weaker the dephasing, the closer the leading slot comes to taking everything.
5. Iterating $T_\eta$ is not the average of the records. The average state of the records converges to $\sum_i\pi_iE_{ii}$, where $\pi_i$ is the probability of landing in slot $i$, and this is a mixed state; the orbit of $T_\eta$ converges to a single slot. Example: for $\eta=1$ and $w=(\tfrac23,\tfrac13)$, the average of the records after one beat is $\operatorname{diag}(\tfrac45,\tfrac15)$ and stays there; the orbit of $T_1$ after two beats is $\operatorname{diag}(\tfrac{16}{17},\tfrac1{17})$.
6. Let $0<\eta<1$, with any number of slots carrying weight. If $w_i\ge w_k>0$, then $\pi_i/\pi_k\ge w_i/w_k$, with equality only when $w_i=w_k$; for $\eta=1$, item 2 gives the ratio $(w_i/w_k)^2$. Hence $\pi_i/w_i$ is non-decreasing in $w_i$, and for every $n$ the landing probabilities of the $n$ heaviest slots sum to at least the sum of their Born weights; unless all slots that carry weight have equal weights, the heaviest slot has $\pi_i>w_i$ and the lightest has $\pi_i<w_i$. The inequality in item 3 is the case of two slots.

Proof.

- Item 1: after one step the mean of $w_i$ is $p_iw_i/Z_i+\sum_{j\ne i}p_jc^2w_i/Z_j=w_iZ_i/\bar Z=p_i$. Write $\omega=\sum_kw_k^2$. Using the Cauchy inequality twice: $\sum_kw_k^3\ge\omega^2$ gives $\sum_kw_k^2Z_k\ge\omega\bar Z$, and then $\bigl(\sum_kw_k^2Z_k\bigr)^2\le\omega\sum_kw_k^2Z_k^2$ gives $\sum_kp_k^2\ge\omega$. So the mean of $\omega$ after one step is at least $\omega+\mathcal V(w)$, where $\mathcal V(w)$ is the sum of the variances of the $w_i'$. Since $\omega\le1$, the means of $\mathcal V$ summed along the record chain are at most $1$, and $\mathcal V$ tends to zero with probability one. $\mathcal V$ is continuous on the simplex of weights and vanishes only at its vertices: if slots $j$ and $k$ both carry weight, reading $j$ and reading $k$ give different values of $w_j'$, because $w_j/Z_j=c^2w_j/Z_k$ would require $c^2(1-w_j)+w_k=0$. So the weights approach the set of vertices. For $c>0$, near a vertex $e_i$ ($w_i\ge1-\epsilon$), whichever column label is read, $w_i'\ge c^2(1-\epsilon)/\bigl(c^2+(1-c^2)\epsilon\bigr)$, which is close to $1$ for small $\epsilon$; the record chain cannot jump between the neighborhoods of two vertices, so it converges to one vertex. For $c=0$ see item 2. If slot $i$ carries weight, the probability of reading $i$ at every beat is positive: after $n$ reads, $1-w_i$ is at most $c^{2n}(1-w_i)/w_i$, while $1-p_i\le(1-w_i)/c^2$, and the product of these probabilities converges to a positive number. The same estimate shows that, starting near the vertex $e_i$, the probability of landing in slot $i$ tends to one.
- Item 2: for $c=0$, $Z_j=w_j$, $p_j=w_j^2/\sum_kw_k^2$ and $w_j'=1$.
- Item 3: at every beat $r$ is multiplied or divided by $c^{-2}$, so the record chain is a random walk on the lattice $r_k=rc^{-2k}$ that moves only between neighboring points, and the probabilities of reading $1$ and of reading $2$ are in the ratio $r_k(r_k+c^2)/(1+c^2r_k)$. Let $\pi_1(r_k)$ be the probability of landing in slot $1$ starting from $r_k$; then
  $$
  \pi_1(r_{k+1})-\pi_1(r_k)=\frac{1+c^2r_k}{r_k\,(r_k+c^2)}\bigl(\pi_1(r_k)-\pi_1(r_{k-1})\bigr)=\frac{1+r_{k-1}}{r_{k-1}\,(1+r_{k+1})}\bigl(\pi_1(r_k)-\pi_1(r_{k-1})\bigr) ,
  $$
  where the second equality uses $c^2r_k=r_{k-1}$ and $r_k+c^2=c^2(1+r_{k+1})$. Multiplying these together, for every integer $k$, $\pi_1(r_{k+1})-\pi_1(r_k)$ is proportional to
  $$
  h_k=\frac{r^{-k}c^{\,k(k-1)}}{(1+r_k)(1+r_{k+1})} .
  $$
  By item 1, $\pi_1(r_k)\to0$ as $k\to-\infty$ and $\pi_1(r_k)\to1$ as $k\to+\infty$, so $\pi_2(r)=\frac{\sum_{k\ge0}h_k}{\sum_kh_k}$. For $k\ge0$, multiplying the numerator and denominator of $h_k$ by $c^{4k+2}$ gives the $k$-th term of $h(r)$; under $k\mapsto-k-1$, the terms with $k\le-1$ are the terms of $h(1/r)/r$. The inequality follows term by term: the $k$-th term of $h(1/r)$ is $c^{(k+1)(k+2)}r^{k+2}/\bigl((1+rc^{2k})(1+rc^{2k+2})\bigr)$, and for $r\ge1$ and $0\le x\le1$ we have $1+rx\le r+x$ (the difference is $(1-r)(1-x)$), so $r^2$ times the $k$-th term of $h(r)$ is at most this, and for $r>1$ the term with $k=0$ is strictly less. Hence $r^2h(r)<h(1/r)$, that is, $h(r)<\tfrac1r\cdot h(1/r)/r$, and substituting gives $\pi_2(r)<\tfrac1{1+r}$.
- Item 4: $\alpha_k$ changes only when $1$ or $k$ is read, and the probabilities of reading $k$ and of reading $1$ are in the ratio $\alpha_kZ_k/Z_1$, which is at most $\alpha_k$ when $\alpha_k\le1$. On the lattice $\alpha c^{-2j}$ take a function $\varphi$ with $\varphi(j+1)-\varphi(j)=\alpha^{-j}c^{\,j(j+1)}$ ($j$ ranging over all integers); the ratio of two consecutive increments is exactly the reciprocal of the weight ratio at that lattice point. So until slot $k$ catches up, the mean of $\varphi$ after one step is at most its current value; stopping at the beat at which it catches up and using $\varphi\ge\varphi(-\infty)$ shows that the probability of catching up is at most $\bigl(\varphi(0)-\varphi(-\infty)\bigr)/\bigl(\varphi(j_*)-\varphi(-\infty)\bigr)$, which is $\varepsilon(\alpha)$. If no slot catches up, slot $1$ stays the largest throughout, and the landing point can only be slot $1$. As $c\to1$, the numerator of $\varepsilon(\alpha)$ is at most $\alpha/(1-\alpha)$; the terms in the denominator increase with $j$, and the logarithm of the last one, $j=j_*-1$, is $(\ln\alpha)^2/\bigl(4\ln(1/c)\bigr)+O\bigl(\ln(1/\alpha)\bigr)$.
- Item 5: $w^2$ normalized is $(\tfrac45,\tfrac15)$, and squared and normalized again it is $(\tfrac{16}{17},\tfrac1{17})$; for $\eta=1$ every record is already in a diagonal slot after one beat and no longer changes.
- Item 6: the proof is longer and is given separately. It first reduces the ratio of the two landing probabilities to the question of which slot takes the lead after the last tie, and then treats two ranges, one by a coupling and one by differentiating in the weights, which leads to a covariance inequality. Two readers worked through it independently; it is not formalized. [Proof and verification](https://github.com/the-omega-institute/trureturing-experiments/blob/baa9248ebdc8db3adcb5f3f2d4bab850dfbcc32e/experiments/ch39-omega-research/replay/klein64-record-chain-landing.md) · [Review](https://github.com/the-omega-institute/trureturing-experiments/blob/baa9248ebdc8db3adcb5f3f2d4bab850dfbcc32e/experiments/ch39-omega-research/replay/klein64-record-chain-landing-review.md)

Numerical check (`NUM`): the closed form for two slots and the landing probability solved directly on a truncated lattice differ by less than $10^{-39}$ on $36$ pairs $(c,r)$; for example, for $c=\tfrac12$ and $r=\tfrac32$, $\pi_2=0.31409$, while the Born weight is $0.4$. $\pi_2$ is not monotone in $c$: for $r=2$ it rises from $\tfrac15$ as $c\to0$ to $0.2142$ at $c\approx0.354$, and then falls to zero. For $w=(\tfrac12,\tfrac3{10},\tfrac15)$, in two million records the landing frequencies of the three slots are $0.869$, $0.118$, $0.012$ at $c=0.9$ and $0.982$, $0.018$, $6\times10^{-5}$ at $c=0.97$; at $c=0.9$ slots $2$ and $3$ catch up with slot $1$ with frequencies $0.198$ and $0.026$, against the bounds $0.216$ and $0.036$ of item 4.

**Where the difference lies: comparison with a linear weak measurement (manual derivation).** Take the eight operators $K_j=\bigl(cI+(1-c)E_{jj}\bigr)/\sqrt{1+7c^2}$. They satisfy $\sum_jK_j^2=I$, so they form a measurement: for a pure state $\psi$, outcome $j$ has probability $q_j=Z_j/(1+7c^2)$, the state after the measurement is $K_j\psi$ normalized, and the weights are updated exactly as in one step of the record chain. Under this measurement the mean of $w_i$ after one step is

$$
q_i\,\frac{w_i}{Z_i}+\sum_{j\ne i}q_j\,\frac{c^2w_i}{Z_j}=\frac{(1+7c^2)\,w_i}{1+7c^2}=w_i ,
$$

so the weights form a martingale. By the same argument as for item 1, repeated measurement settles in one slot with probability one, and the martingale property makes the probability of settling in slot $i$ exactly the Born weight $w_i$. The readout probability $p_j$ of the record chain is proportional to $w_jq_j$: it has one more factor $w_j$ than this linear measurement. That factor comes from reading the density table as an amplitude table: the amplitude of column $j$ carries $\psi_j$. The whole departure of the landing probabilities from the Born weights comes from it.

## One beat can be carried out: three fates of the mirror register

One beat rereads the density table as a table of amplitudes. Can this step be carried out? The [main text](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) gives a procedure: if a source can independently supply two copies of the same real purification, projecting the two environments onto the maximally entangled state and then multiplying the off-diagonal amplitudes by $1-\eta$ yields the normalized 64-slot coherent frame of the next beat; for arbitrary unknown real density inputs, copies of the density state alone cannot prepare the coherent frame universally. For $0<\eta<1$, the finite-copy obstruction below also applies to the row state. This section connects that procedure to the readings on this page. The table of amplitudes on this page is the coherent frame $\lvert V_\sigma\rangle$ of the main text, and the column label on the mirror side is its column register, called the mirror register below; the filter of the main text is written below as an operator and called the label filter. Iterating $T_\eta$, the record chain of the previous section, and the other map $\widetilde T_\eta$ below differ only in what becomes of the mirror register: it is kept, read out, or discarded.

<a id="klein64-single-copy-obstruction"></a>

**A two-slot test for a single input copy (manual derivation).** Fix $0<\eta\le1$. Suppose a fixed trace-nonincreasing completely positive map acts on one copy of an unknown real pure seed, succeeds with positive probability for every seed on the first two slots, and produces the exact row state $T_\eta(\rho)$ on success. One beat fixes both basis projectors, so every success Kraus operator maps each basis vector to a scalar multiple of itself. Summing the squared scalar magnitudes over Kraus operators gives positive success weights $s_0,s_1$ for the two slots. The equal-amplitude seed still has equal populations after the beat, forcing $s_0=s_1$. On success, this operation therefore preserves the first-slot population of every two-slot seed.

For the integer seed $(2,1,0,\dots,0)$ at $\eta=1/2$, dephasing gives diagonal entries $4/5,1/5$ and off-diagonal entry $1/5$. The normalized square changes the first population from $4/5$ to $(16+1)/(16+1+2)=17/19$. For the same unequal seed at any $0<\eta\le1$, attenuation gives $|\sigma_{01}|^2<\sigma_{00}\sigma_{11}$. Comparing the two diagonal entries of the square shows that the first population strictly increases. The same four preparations exclude a fixed success operation receiving only $\sigma=D_\eta\rho$ and producing $\sigma^2/\operatorname{Tr}(\sigma^2)$ on success.

**One beat can be carried out: a label filter on two copies (manual derivation).** The readout probabilities of the record chain carry one more factor $w_j$ than the linear weak measurement does (end of the previous section). This factor has a direct origin. Place two copies of the pure state $\psi$ side by side, let $\Pi_=$ be the projection onto "the two labels are equal", and let $\Pi_{\ne}=I-\Pi_=$. The operator $\Pi_=+c\,\Pi_{\ne}$ multiplies the components with unequal labels by $c$. Its square is at most $I$, so it is a filter that can be carried out: a state $\Psi$ on the two registers passes with probability $\lVert(\Pi_=+c\,\Pi_{\ne})\Psi\rVert^2$ and is normalized after passing. For two copies,

$$
(\Pi_=+c\,\Pi_{\ne})(\psi\otimes\psi)=\sum_{i,j}\bigl(c+\eta\,\delta_{ij}\bigr)\psi_i\psi_j\;e_i\otimes e_j=\sum_{i,j}\sigma_{ij}\;e_i\otimes e_j ,
$$

which is exactly the table of amplitudes in the setting. So for a pure state:

- The probability of passing is $\tau=\bar Z=c^2+(1-c^2)\sum_kw_k^2$, which lies between $\tfrac18(1+7c^2)$ (eight equal weights) and $1$ (a diagonal slot).
- If the second copy is discarded after passing, the state of the first copy is $T_\eta\rho$.
- If the label of the second copy is read out after passing, this is one step of the record chain. After the readout only one copy of a pure state is left, while the next beat needs two; when the initial state is known, it can be prepared again according to the record.

At $\eta=1$ the filter is $\Pi_=$; when the second copy is then discarded or read, the effect is the same as reading the label of each copy once and keeping the pair only if the labels agree. The preparation in the main text works for any real purification; applied to a pure state (with the environment set to a fixed label), one beat succeeds with probability $\tfrac18\tau$. The filter here uses the fact that the input is pure and does not go through an environment, so the probability is $\tau$. Within one sheet, $\Pi_=$ is a common eigenspace of four-body parities on four spinors, and the Schmidt coefficients of the amplitude table in its three pairings are the spectral, correlation and partial-transpose readings; see [J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors).

**Reading the second copy in another basis: the mean is unchanged, the statistics of landing points change (manual derivation).** After the filter has been passed, the second copy need not be read by its label. If it is read in any orthonormal basis of real vectors $m_1,\dots,m_8$, outcome $k$ has probability $\lVert\sigma m_k\rVert^2/\tau$, and the first copy ends in the pure state $\sigma m_k$ (normalized). Since $\sum_km_km_k^{\!\top}=I$, the mean of the weights after one step is $(\sigma^2)_{ii}/\tau=p_i$, whatever the readout, and the same holds if the readout is chosen afresh at every beat according to the current state. When the weights on the support are not all equal, $p\ne w$. So however the second copy is read, the weights are not a martingale; when the readout depends only on the current state, the landing probabilities cannot equal the Born weights for every initial state: if they did, the mean of the landing probabilities after one step would have to equal themselves, that is, $p_i=w_i$. The departure comes from the two-copy filter, not from the readout. The statistics of the landing points, however, do change with the readout. At $\eta=1$ the amplitudes of the table are proportional to $w_i\delta_{ij}$. Read by label, the state settles in slot $i$ within one beat, with probability $w_i^2/\sum_kw_k^2$. Read in the Hadamard basis, whose components are all $\pm1/\sqrt8$, the eight outcomes are equally likely, and under each of them the weights become $w_i^2/\sum_kw_k^2$, with only the signs of the amplitudes depending on the outcome; so the weights are squared and renormalized at every beat, and the largest slot (when unique) wins.

**On mixed states, the device gives a different map (manual derivation).** For a general state $\rho$, apply the filter to $\rho\otimes\rho$ and discard the second copy after passing; this gives

$$
\widetilde T_\eta\rho=\frac{c^2\rho+c\eta\,(\Delta\rho+\rho\Delta)+\eta^2\Delta^2}{c^2+(1-c^2)\sum_k\rho_{kk}^2},\qquad\Delta=\operatorname{diag}\rho ,
$$

where the denominator is the probability of passing. The numerator of $T_\eta\rho$, by contrast, is $c^2\rho^2+c\eta\,(\Delta\rho+\rho\Delta)+\eta^2\Delta^2$, and its denominator is $c^2\operatorname{Tr}\rho^2+(1-c^2)\sum_k\rho_{kk}^2$: the two differ in one place only, where $\rho$ is replaced by $\rho^2$. They agree on pure states, and also at $\eta=1$; otherwise they differ in general. For example, at $\eta=\tfrac12$ and $\rho=\operatorname{diag}(\tfrac23,\tfrac13)$, $T_\eta\rho=\operatorname{diag}(\tfrac45,\tfrac15)$ while $\widetilde T_\eta\rho=\operatorname{diag}(\tfrac34,\tfrac14)$. $\widetilde T_\eta$ can be carried on beat after beat for an unknown input: $n$ beats use $2^n$ copies, and each beat filters two separately produced states side by side. A pure seed that occupies at least two slots becomes mixed after the first beat when $\eta>0$. A single-slot seed retains its projector at every beat. The proof below considers a fixed finite-copy protocol for a beat on arbitrary unknown density inputs at $0<\eta<1$.

The iteration of $\widetilde T_\eta$ can be solved completely. Let $0<\eta\le1$.

1. The diagonal entries evolve on their own, independently of the coherences: $\rho_{ii}'=\rho_{ii}Z_i/\bar Z$, where $Z_i=c^2+(1-c^2)\rho_{ii}$ and $\bar Z=\sum_k\rho_{kk}Z_k$. This is exactly the mean weight $p_i$ after one step of the record chain, now as a deterministic recursion.
2. When the largest diagonal entry is unique, the orbit converges to that slot. When the largest diagonal entry is shared by a group of slots $S$, the orbit converges to $I_S/\lvert S\rvert$.
3. The closed frames are exactly the $255$ states $I_S/\lvert S\rvert$: there are no closed frames carrying coherence, no critical strength, and no continuous families. $I_S/\lvert S\rvert$ has exactly $\lvert S\rvert-1$ unstable directions, all with multiplier $1+(1-c^2)/\bigl(\lvert S\rvert c^2+1-c^2\bigr)$.

Proof. Write $K_j=cI+\eta E_{jj}$; the numerator is $\sum_j\rho_{jj}K_j\rho K_j$, and expanding it gives the formula above. Its $(i,i)$ entry is $\rho_{ii}\bigl(c^2+(1-c^2)\rho_{ii}\bigr)$ and its $(i,k)$ entry ($i\ne k$) is $c\,\rho_{ik}\bigl(c+\eta(\rho_{ii}+\rho_{kk})\bigr)$; item 1 can be read off from these. Let slot $i$ have the largest diagonal entry, and let $\rho_{kk}<\rho_{ii}$. Since $Z_i\ge\bar Z$, $\rho_{ii}$ does not decrease; $\rho_{kk}/\rho_{ii}$ is multiplied at every beat by $Z_k/Z_i=1-(1-c^2)(\rho_{ii}-\rho_{kk})/Z_i<1$, so the difference of the two does not decrease either, the factor is at most $1-(1-c^2)\delta_0$ (where $\delta_0$ is the initial difference), and the ratio tends to zero geometrically. Tied diagonal entries stay equal. The ratio of the coherence between two tied slots to their diagonal entry is multiplied at every beat by $1-(1-c)^2\rho_{ii}/Z_i$, and $\rho_{ii}\ge\tfrac18$, so these coherences tend to zero; the remaining coherences are held down by positive semidefiniteness. This is item 2. At a closed frame, item 1 makes the diagonal entries on the support equal, and the factor just found makes the coherences within the support zero. This is the first half of item 3. At $I_S/\lvert S\rvert$ write $s=\lvert S\rvert$ and $Z_0=c^2+(1-c^2)/s$: a diagonal deviation within $S$ with zero sum is multiplied at every beat by $1+(1-c^2)/(sZ_0)$; the multipliers of the coherences within $S$, of the coherences between $S$ and the outside, and of the entries outside are $c(c+2\eta/s)/Z_0$, $c(c+\eta/s)/Z_0$ and $c^2/Z_0$ respectively, all less than $1$.

<a id="klein64-finite-copy-obstruction"></a>

**Finite-copy obstruction for arbitrary unknown mixed inputs (manual derivation).** At $\eta=1$, $\widetilde T_1=T_1$, and the filter above produces the row state of one beat. The coherent frame itself cannot be prepared from copies alone at any strength: the copies of a diagonal input $\operatorname{diag}(p)$ are a classical mixture of label strings, and the unnormalized success operator is a sum of the unnormalized word outputs weighted by the input probabilities; if it were always the pure table $\sum_ip_i\,e_i\otimes e_i$ (normalized), the output of every string would have to be proportional to that table, yet it does not depend on $p$. Two distinct full-support populations give positive weights to every word in both input laws and yield different target rays. For $0<\eta<1$, given only copies of the density state, finitely many operations with postselection cannot produce $T_\eta$, as long as they succeed with positive probability on one diagonal slot. The row obstruction uses the first-order argument of contributor loning. Suppose the operation acts on $k$ copies, the Kraus operators of its successful branches are $K_m$, and its success probability on slot $0$ is $p_0>0$. For the input $E_{00}$ the output must be proportional to $E_{00}$, so no $K_me_0^{\otimes k}$ has an $e_1$ component. For the input $(1-\epsilon)E_{00}+\epsilon E_{11}$, the $(1,1)$ entry of the image under $T_\eta$ is $O(\epsilon^2)$; when the tensor product of the $k$ copies is expanded, every term gives a positive semidefinite output, and the terms in which exactly one copy is replaced by $e_1$ carry weight $\epsilon(1-\epsilon)^{k-1}$, so $K_m$ applied to these terms has no $e_1$ component either. Hence for the pure state $e_0+se_1$ (normalized), the $(1,1)$ entry of the output is $O(s^4)$, while the $(0,0)$ entry tends to $p_0$ as $s\to0$. In the image under $T_\eta$, however, the ratio of these two entries is $(c^2s^2+s^4)/(1+c^2s^2)$, which is of order $s^2$ when $c>0$, a contradiction. The obstruction uses the requirement of a universal device for unknown inputs. For an unknown diagonal state in the given basis, measure $2^n$ copies and accept when all labels agree. The common label has conditional weights proportional to $p_i^{2^n}$, which give the exact row state after $n$ beats. The recursive purification protocol below keeps its mirror register.

**With the mirror register kept: the preparation of the main text, with the table of the previous beat as the real purification (manual derivation).** $\widetilde T_\eta$ discards the second copy, so what the next beat receives is only a copy of the density matrix. If nothing is discarded, what is passed on from beat to beat is the whole table: a pure state on two registers with amplitudes $\sigma_{ij}/\sqrt\tau$, where the first register is the row label and the second is the mirror register. Its row marginal is $\sigma^2/\tau=T_\eta\rho$, so this table is a real purification of the state of the next beat, with the mirror register as the environment. Substitute it into the preparation of the main text: take two identical tables; the amplitudes on the four registers are $\sigma_{ij}\sigma_{i'j'}/\tau$. Projecting the two mirror registers onto the maximally entangled state $\tfrac1{\sqrt8}\sum_je_j\otimes e_j$ leaves on the two row-label registers the amplitudes

$$
\frac1{\sqrt8\,\tau}\sum_j\sigma_{ij}\sigma_{i'j}=\frac{(\sigma^2)_{ii'}}{\sqrt8\,\tau}=\frac{\rho'_{ii'}}{\sqrt8},\qquad\rho'=T_\eta\rho ,
$$

that is, the next density table $\rho'$ read as a table of amplitudes. Applying the label filter to the two row-label registers then turns the amplitudes into $(D_\eta\rho')_{ii'}/\sqrt8$: after normalization this is the table of the next beat, with one of the row-label registers serving as the new mirror. So:

- The step "reread the density table as a table of amplitudes" is the contraction of the mirror registers of two tables.
- One beat passes with probability $\tfrac18\operatorname{Tr}(D_\eta\rho')^2$, which lies between $\tfrac1{64}$ and $\tfrac18$; even at a diagonal slot it is only $\tfrac18$, and at $\rho^*$ with $\eta=\tfrac12$ it is $\tfrac1{28}$. Contributor loning proved pointwise optimality (manual derivation). The comparison is over fixed two-copy success operations that prepare the specified pure coherent frame for every normalized real purification. Every successful Kraus branch has amplitudes that are homogeneous quadratics in $B$. Proportionality to the target amplitudes makes each branch a constant multiple of the unnormalized table, since distinct diagonal amplitudes $\sum_a B_{ia}^2$ are coprime. The quadratic amplitudes determine the branch on the symmetric square. On the unit vector with both row labels fixed at $i$ and environments in $8^{-1/2}\sum_a e_a\otimes e_a$, the unnormalized contraction has output norm $\sqrt8$. Trace nonincrease bounds the sum of the squared branch constants by $1/8$, which the main-text device attains.
- Starting from a pure state $\psi$, the first table is obtained by filtering two copies, and after that every beat merges two tables into one: $n$ beats use $2^n$ copies, and every layer has to pass. Among devices that work for every real purification, $2^n$ copies is already the minimum (see the two-slot argument below). Let $p_j$ be the calibrated pass probability for one fusion at beat $j$, and put $\tau_j=\operatorname{Tr}((D_{\eta_j}\rho_{j-1})^2)$ for the supplied strength $\eta_j$. When the seed is a pure row state, the first beat uses the label filter above, with $p_1=\tau_1$. Beats that contract the mirrors use $p_j=\tau_j/8$. After a failed fusion, prepare both consumed input frames anew. Under this retry schedule, suppose the pass probability on the prescribed input pair is $p_j$ conditional on every reachable prior record of passes and failures. Then the mean number of seeds satisfies $M_0=1$ and $M_j=2M_{j-1}/p_j$. Fresh independent calls to a calibrated instrument suffice. The first beat uses $2/\tau_1$ copies on average, and each further beat multiplies the mean by a factor between $16$ and $128$.

This gives closed frames a direct reading: a closed frame is a table such that two copies of it, merged, with the mirrors contracted and the filter applied, give back the table itself.

**How many input copies does it take to prepare the coherent frame at beat $k$?** With access only to independent copies of an unknown density matrix, no finite number suffices to produce $\Theta(\rho)$ exactly with positive probability on every input (hand derivation). The first-order argument given above under "Finite-copy obstruction for arbitrary unknown mixed inputs" holds line by line with $c=1$: the $(1,1)$ entry on the mixed input is $O(\epsilon^2)$, and the ratio of the two output entries on the pure state is $s^2$. Allowing random preparation of real pure states and a copy count with no fixed upper bound gives a protocol that halts almost surely on each positive definite real input and delivers $\Theta(\rho)$ when all success records are averaged, while every protocol exact throughout this domain has zero probability of halting successfully after finitely many copies on any singular real input (hand derivation). [Proof note on protocols with random stopping](https://github.com/the-omega-institute/trureturing-experiments/blob/c03cb3e19c212103b8263d1e75060c69a009328e/experiments/quantum-geometry/ch04-ch39-single-citations/square-readout-random-stopping.md)

Suppose the source supplies independent copies of the same unknown real purification $|B\rangle=\sum_{ia}B_{ia}|i,a\rangle$, giving the device coherent access to the environment label $a$. For prescribed dephasing strengths, the smallest batch that can produce the exact $64$-slot pure frame at beat $k$ with positive probability on every input has $N=2^k$ copies ($k\ge1$). Pair the inputs and apply one beat to each pair. Every successful pair yields one pure frame for the next round. After $k$ rounds, the target is ready if every pair has succeeded. [One-beat construction in §39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)

Two slots suffice to see why a smaller batch fails. Take $|B\rangle=x|0,0\rangle+y|1,1\rangle$ with real $x,y$ and $x^2+y^2=1$. Dephasing preserves the diagonal and each beat squares the two amplitudes before normalization, so the final amplitudes are proportional to $(x^N,y^N)$. On $n$ copies, each success Kraus operator acts linearly on $|B\rangle^{\otimes n}$, giving amplitudes $q_0,q_1$ in these slots that are homogeneous polynomials of degree $n$. Since the success output is the prescribed pure state, each such operator satisfies $y^N q_0=x^N q_1$. Homogeneity extends the identity from the unit circle to the real plane. The monomials $x^N$ and $y^N$ are coprime, so $x^N$ divides $q_0$ and $y^N$ divides $q_1$. For $n<N$ both polynomials must vanish, giving zero probability of success on this family (hand derivation).

**Pass probabilities for the recursive preparation (manual derivation).** Fix the order of fusions. Suppose that on the all-success history, each beat-$j$ fusion passes with its calibrated probability $p_j$ conditional on all earlier passes. The chain rule gives batch delivery probability $Q_k=\prod_{j=1}^k p_j^{2^{k-j}}$. This is the delivery probability of the recursive pairing device above. A joint preparation at the same copy limit attains its own optimum through a joint success operation.

Take the seed $(2,1,0,\ldots,0)/\sqrt5$, a fixed environment label and common retention $c=1/2$. Use the mirror projection even at the first beat. The two calibrated pass rates are $p_1=19/200$ and $p_2=611/5776$. Fuse the two seed pairs in order, then fuse their outputs. After the first reported pass, an instrument can use a fresh independent fair coin on each later call to decide whether to report a would-be pass. The remaining outcomes are reported as failures. It then gives the same pass and failure operations in a single initialized call and delivers the same pure frame for the prescribed pure inputs. The four-copy batch delivery probability falls from $611/640000$ to $611/2560000$. Halving only the final-beat pass rate after the first final-beat failure keeps the all-success batch probability at $611/640000$ and changes both the mean and the variance of the seed count under recursive rebuilds of both inputs. The apparatus keeps its state across retries. A failed leaf rebuilds only its consumed seed pair and keeps any completed sibling. A failed root rebuilds both consumed leaves. The last apparatus uses fresh independent thinning only on subsequent root calls. Measuring the delivered row register in the same basis gives label zero with probability $1181/1222$ in all three models. [Exact preparation and retry replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a5598cd843e0cac1b60f349c82205b8b3068e37f/experiments/ch39-omega-research/replay/klein64-repeated-heralding/README.md)

**When the frame is not pure.** If the frame source supplies not a pure table but a mixed state on the two registers, the device still acts. After a reshuffling of the frame's indices, it is the same beat on sixty-four row-label pairs with a product dephasing: every orbit still converges, for $0<\eta<1$ almost every mixed frame settles in the frame of a diagonal slot, and in the symmetric family spanned by the Bell frame, white noise and the classical perfectly correlated table the coherent correlation loses out to the classical one. The derivation is in [J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames).

**Comparison.**

| Reading | Mirror register | Orbit | Which slot wins |
|---|---|---|---|
| iterating $T_\eta$ | kept, and contracted at the next beat with the mirror of another table | deterministic | no complete rule; closed frames carrying coherence and a critical strength |
| record chain | read out by label at every beat | random, a pure state at every beat | slot $i$ with probability $\pi_i$, not the Born weight |
| iterating $\widetilde T_\eta$ | discarded at every beat | deterministic | the slot with the largest diagonal entry; with a tie, it stops at $I_S/\lvert S\rvert$ |

On the first beat from a pure state the three agree (taking the mean for the record chain). In the three-slot example of "Which slot wins depends on the strength", $T_\eta$ settles in the first slot for $c$ above about $0.6426$ (`NUM`), while $\widetilde T_\eta$ settles at every strength in the third slot, which has the largest diagonal entry. $T_\eta$ and $\widetilde T_\eta$ differ only in the $\rho^2$ term, yet $\widetilde T_\eta$ has no closed frames carrying coherence, no critical strength and no hysteresis window: these structures are sustained by the mirror register that is kept.

**The limit of weak dephasing: all the readings agree (manual derivation).** Start from a pure state, let $\eta\to0$, and let the number of beats $n$ grow with $n\eta=t$. Then the orbit of $T_\eta$ and the record chain (in probability) both tend to the same pure state; its amplitudes keep their signs, and its weights satisfy

$$
\frac{dw_i}{dt}=2w_i\Bigl(w_i-\sum_kw_k^2\Bigr) .
$$

This is the replicator equation: the relative growth rate of each slot is proportional to its own weight minus the average of the weights, each slot weighted by its own weight. Hence $\tfrac{d}{dt}\ln(w_i/w_j)=2(w_i-w_j)$, and the leading slot pulls further and further ahead; with only two slots, $r=w_1/w_2$ satisfies $(r-1)^2/r=e^{2t}(r_0-1)^2/r_0$. So the difference between the two readings, a determined landing point versus a random one, exists only at finite strength. For $\widetilde T_\eta$ the recursion of the diagonal entries, $\rho_{ii}'-\rho_{ii}=(1-c^2)\rho_{ii}\bigl(\rho_{ii}-\sum_k\rho_{kk}^2\bigr)/\bar Z$, is for every state one step of the Euler polygon of the same equation, with step length $(1-c^2)/(2\bar Z)=\eta+O(\eta^2)$.

Proof. First $T_\eta$. For a pure state $\rho=\psi\psi^{\!\top}$, $\sigma=c\rho+\eta\Delta$ with $\Delta=\operatorname{diag}(w)$, and

$$
\sigma^2=c^2\rho+c\eta\,(\rho\Delta+\Delta\rho)+\eta^2\Delta^2 .
$$

After normalization, to first order in $\eta$ this is the pure state with amplitude $\psi+\eta\bigl(\Delta-\sum_kw_k^2\bigr)\psi$, that is, $w_i'=w_i+2\eta w_i\bigl(w_i-\sum_kw_k^2\bigr)+O(\eta^2)$: one step of the Euler polygon of the equation. When the state is not pure, write $1-\epsilon$ for its largest eigenvalue; the part of $\sigma^2$ on the orthogonal complement of the top eigenvector is $O\bigl((\epsilon+\eta)^2\bigr)$, so $\epsilon'\le C(\epsilon+\eta)^2$, $\epsilon$ stays $O(\eta^2)$ throughout, and its effect on one step of the top eigenvector is a correction of only $O(\eta^3)$. At fixed $t$ the Euler polygon differs from the solution by $O(\eta)$. Now the record chain. The mean displacement in one step is $p_i-w_i=2\eta w_i\bigl(w_i-\sum_kw_k^2\bigr)+O(\eta^2)$, and the displacement in one step is itself $O(\eta)$, so over $t/\eta$ steps the accumulated variance of the random part is $O(\eta)$; comparing with the solution of the equation by Grönwall's inequality, the deviation tends to zero in probability.

Numerical check (`NUM`): take a pure state on the eight slots with a unique largest amplitude and amplitudes of both signs. At $t=3$, the largest difference between the diagonal entries of the orbit of $T_\eta$ and those of the solution of the equation is $4.6\times10^{-3}$ at $\eta=0.01$ and $1.2\times10^{-3}$ at $\eta=0.0025$, proportional to $\eta$; the largest eigenvalue differs from $1$ by about $0.03\,\eta^2$. Over four thousand records, the root mean square deviation from the solution is $0.10$ and $0.046$ at these two strengths, of order $\sqrt\eta$.

### Deterministic normalized squaring on promised input sets {#klein64-deterministic-copy-thresholds}

The source supplies independent copies of the same already dephased two-slot state, with an unknown label. Fix $x=1$ and retention $r=1-\eta=4118/4165$, and take the slope $t$ from $21/50,1,50/21$. The input at slope $t$ is $R_t=\frac{1}{1+t^2}\begin{pmatrix}1&rt\\rt&t^2\end{pmatrix}$, and the target is $\Theta(R_t)=\frac{R_t^2}{\operatorname{Tr}(R_t^2)}$.

A single completely positive trace-preserving channel takes each $R_t^{\otimes 15}$ exactly to its corresponding $\Theta(R_t)$. Eight rational Choi blocks give the construction, and a rational dual certificate at 14 copies gives a strict gap greater than $9\times10^{-6}$. Since extra copies can be discarded, the exact minimum is 15. The task returns the row state for one beat on these three prescribed inputs. [Exact certificates and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/517588c0fc87ba434e8bff1f5e7de7a87c3ca5ff/experiments/ch39-omega-research/replay/ch39-deterministic-copy-cost/three-label/threshold/README.md)

Adding the slope $t=1/2$ at the same retention makes the exact minimum 76 copies. A rational separation at 75 copies and a common channel at 76 give the two bounds. [Four-label certificate and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9567bf144ef3662010751425ecc40e7f4bae14f0/experiments/ch39-omega-research/replay/ch39-deterministic-copy-cost/four-label/README.md)

## What is not yet proved

- For which slot wins there is no complete rule. When there is no coherence between slots, the effective weight decides exactly; with coherence, and with the same retention rate for all pairs of slots, there is only one sufficient condition, $\rho_{ii}>G(R)$ (the strongest criterion). It contains the more-than-half test and the lead rule, and among conditions that look only at $\rho_{ii}$ and $R$ it cannot be relaxed; for a general dephasing matrix it can fail, and the criteria that can be used are in the section on general dephasing. The states with $\rho_{ii}\le G(R)$ that slot $i$ still wins are not characterized; there the outcome depends on the coherence between slot $i$ and the other slots. In the three-slot example above this condition covers $c<0.6059$; at $c=0.6426$ the third slot still wins and at $c=0.6427$ the first does (exact rational computation), and a sixty-digit floating-point iteration ends in the first slot for $c=0.65,\ 0.7,\ 0.9,\ 0.99$ (`NUM`). The boundaries between the eight basins of attraction are determined to second order only near the saddles on the edges (the section on the skeleton); their global shape is not characterized.
- On three slots, whether $N_n$ for $n\ge4$ and $G$ are subadditive is undecided; the criterion does not need it. Floating-point checks (`NUM`) found no counterexample: twelve million random pairs of a positive semidefinite matrix and a strength for each of $n=4,5,6,8$, followed by hill climbing from the points closest to failure, and one and a half million points for each of $n=2,\dots,8$ in the limit in which the weight of one slot tends to zero. The Hessian of the active piece $\ell_k(Q^n(R))$ never had a negative eigenvalue. On four slots it is also undecided whether $N_3$ is subadditive for $c\ge c_2=0.71071\ldots$. A grid search (`NUM`) in the limit used above found no counterexample at $c=0.75$ and $c=0.9$; states in which all four slots carry weight have not been settled.
- At half retention, existence of a point in the unrestricted seven-slot rank-three space $X(\mathbb Q)$ remains open. The higher topology and distribution of rational points in positive-dimensional real fixed components also remain to be characterized.
- For a general dephasing matrix, the stable closed frames are determined in the section on general dephasing, but the full classification of closed frames has not been done. For which $C$ the strongest criterion holds is not completely characterized either; for example, bitwise dephasing on three bits is undecided in a middle range of retention rates. Of the sufficient factor $m^{1/26}$ only the exponent is settled, not the constant in front of it.
- The convergence result does not bound the length of the transient: the closer the initial state is to an unstable closed frame, the more beats the orbit spends near it, and there is no uniform bound. When all pairs of slots have the same retention rate, initial states with $\rho_{ii}>G(R)$ are an exception: an explicit bound is given above; for a general dephasing matrix this condition can fail, see the section on general dephasing. The rate after the transient is known: once a slot has more than half the weight, the more-than-half test gives $1-a_{n+1}\le(1-a_n)\bigl(1-(2a_n-1)(1-c^2)a_n\bigr)$, and the factor in parentheses tends to $c^2$ as $a_n\to1$, so for every $\kappa>c^2$ there is a beat from which on $1-a_{n+1}\le\kappa(1-a_n)$. The exceptional null set (the initial states that end at an unstable closed frame) is not characterized. In floating-point experiments (`NUM`), $2000$ random mixed states (dimension at most eight, at most twenty thousand beats each) all converged to diagonal slots, in agreement with the result that almost every initial state settles in a diagonal slot.
- For the record chain with three or more slots no closed form for the landing probabilities has been found. Can the Born weights in item 6 be replaced by the probabilities $p$ of the first readout, that is, does $\pi_i/\pi_k\ge p_i/p_k$ always hold when $w_i\ge w_k$? With many slots it fails. Every number of slots from $73$ on has counterexamples (manual derivation, worked through by two people); for $62$ to $72$ slots the counterexamples rest on one reader's exact interval bounds. For example, with $c=\tfrac1{10}$ and $102$ slots whose weights are in the ratio $\tfrac{11}{10}:1:\tfrac3{20}$, the last value being taken by one hundred slots, $\pi_1/\pi_2$ is smaller than $p_1/p_2$ by about $3.5$ parts in $10^5$ (`NUM`, three programs that share no code). For $3$ to $61$ slots the question is open.
