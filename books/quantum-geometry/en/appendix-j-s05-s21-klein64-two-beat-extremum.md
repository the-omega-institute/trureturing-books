# J.5.21 Arbitrary Cells Each Beat: The Two-Beat Extremum and the Structure near the Tying Orbit {#sec-klein64-two-beat-extremum}

Lemma 20 in Section 7 of [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) gives the least ratio of the weights after one beat, $\mathfrak z(\rho)$, when the adversary picks any eight cells split by share, together with the eight cells that attain it. Theorem W proves $\mathsf z_2\ge\mathsf z_1\ge\mathsf z_0$ along one history for a pure initial state with $\gamma_1\ge4\gamma_2$. [Exact replay for Theorem W](https://github.com/the-omega-institute/trureturing-experiments/blob/6b3e69e7a8b7c77557232896271b467ba757891b/experiments/quantum-geometry/replay/klein64-two-beat-certificate.py). The background is the conjecture in the last section of J.5.16 that the first share wins when a pure state has $\gamma_2<\tfrac15$. When the adversary picks any eight cells at every beat, it is proved only for $0<c\le\tfrac38$ and for $0<1-c\le\tfrac1{40}$ ([J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) proves $0<c\le\tfrac1{10}$, and [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) extends this to $0<c\le\tfrac38$ by a computer-assisted proof; Theorem P⁺ of [J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)); for the other values of $c$, even that the ratio of the weights does not decrease is proved only up to the second beat (Theorem W). In the reduced model in which the second share occupies one cell and the basis of the second share contains that cell at every beat, [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) and [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) prove that the threshold is exactly $\tfrac15$ on $0<c\le\tfrac9{20}$ and on $\tfrac{23}{40}\le c\le\tfrac{619}{800}$ (computer-assisted proofs). The exact one-beat formula of Section 2 gives a sufficient condition for this conjecture on $0<c<\tfrac12$, namely a sign condition on the reachable half-beat states: if it holds at every beat, the ratio of the weights minus $4$ is multiplied by at least $2/(1+4c^2)>1$ at every beat (Corollary 1); this condition holds at the first two beats for any cells and at every beat on a class of histories of the reduced model (Propositions 3 and 4 of Section 5), and from the third beat on there are only numerics for general histories. The main question of this page compares different histories: if the adversary takes the eight cells of Lemma 20 at every beat (for a tying initial state these are the eight cells that make the state of each beat tie), does it minimise the ratio of the weights after several beats? The answer has four layers. For two beats the answer is complete. If the pure initial state satisfies $4\gamma_2\le\gamma_1$, and $\gamma_1\le250\gamma_2$ or $c\ge c_\sharp$ ($c_\sharp\approx0.0969513663$ is the unique positive root of a polynomial of degree thirteen with integer coefficients), then for any two sets of eight cells split by share the ratio of the weights after two beats is at least its value when the eight cells of Lemma 20 are taken at every beat (Theorem E, Section 3). For $0<c<c_\sharp$ there is a threshold $\mathsf z_\sharp(c)>250$: the conclusion holds when the initial ratio of the weights is at most the threshold, and there are exact counterexamples beyond it, for instance at $c=\tfrac1{20}$ with initial ratio of the weights $1000$ (Theorem E′, Section 4). From the third beat on there are only numerics for this comparison: counterexamples are found only for $c\le0.45$ and once the ratio of the weights is already large (Section 5). Near the tying orbit an exact expansion shows that, of the three components of a perturbation, only the tensor component lowers the ratio at the next beat (Section 6).

Evidence. Facts 1 to 5, Corollary 1, the formula for the sign condition minimised over the cells and the criterion for nondecrease in Section 2, Lemmas 4 and 5, Propositions 3 and 4, Corollaries 2 and 3 and the two comparisons right after Corollaries 2 and 3 in Section 5, Lemmas 1 to 3 and steps 1, 2, 3, 5 and 6 of Theorem E in Section 3, the statement in Section 4 that the criterion is exact where $\check w^*$ is feasible, the steps of Theorem E′ that derive its conclusions from the certificates, the recursion of the tying orbit in Section 6 and the condition for it to tend to zero, and Propositions 1 and 2 are manual derivations; the two identities of Proposition 1 are also checked by symbolic computation ($\mathbf e$ the first coordinate vector, $R$ a general traceless symmetric matrix), Proposition 2 is also checked numerically at high precision, and Facts 1 to 5 are also checked on random $5\times5$ and $8\times8$ matrices at forty digits; the algebraic identities used in Corollary 1, in the formula for the sign condition minimised over the cells and in the criterion for nondecrease, the identity of the first beat in Proposition 3, the coefficients of Lemma 5 (computed directly from $5\times5$ matrices and compared with the formulas of step 2 of Section 3) and the recursion of Proposition 4 are also checked by symbolic computation, Proposition 3 and Corollary 2 are also checked by running the two beats with $8\times8$ matrices at fifty digits (random cells, and cells found by hill climbing on the margin of the sign condition and on the two ratios of Corollary 2), and the recursion of Proposition 4 is also checked with $8\times8$ matrices at sixty digits on histories that mix the two kinds of four cells at random. The coefficients in step 4 of Theorem E come from a symbolic computation and are compared with the formulas of step 1 of the proof of Theorem W in J.5.16 (exact computation); the formulas of step 2 are also checked against true two-beat runs at forty digits. The certificate in step 7 of Theorem E and the certificate in Theorem E′ that $\check w^*$ is feasible are computer-assisted proofs (Bernstein coefficients in exact rationals and Descartes' rule of signs; each certificate has two independently written checks). The counterexamples of Section 4, the rational interval enclosing $c_\sharp$, Example 2 of Section 6 and the values of (iv) of J.5.16 in the notation of this page are exact computations; Example 1 is also checked with $8\times8$ matrices at fifty digits; the counterexamples of Theorem E′ are also checked at $c=\tfrac1{100},\tfrac1{20},\tfrac{19}{200}$, each with one initial ratio beyond the threshold, by running the two beats with $8\times8$ matrices in exact rationals. Only numerical (`NUM`) are: the values of the threshold $\mathsf z_\sharp(c)$ in Section 4 and its minimum, and everything in Section 5 other than the manual derivations listed above (the counterexamples also checked at fifty digits; candidates with a small margin in the sign condition also recomputed from the matrices at sixty to two hundred digits), although the linearisation matrix there is a manual derivation. The earlier results used are: Lemma 20 of Section 7 of J.5.16 with examples (1) and (2) after it, Theorem W (only the formulas of step 1 of its proof), the tying orbit at the end of Theorem F, Corollary F, and (iv) of "A condition on the current beat alone is not enough"; "the traces of the two shares after one beat" in Section 8 of J.5.13; and (M1) of Lemma 1 in Section 2 of [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) (the memory inequality $\breve u\le c^2\mathsf z$ for general $D$).

**Notation.** From [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat), with the same meaning: the retention rate $c=1-\eta$ and the $r_Q(c)$ of item 3 of Result 8. From [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant), with the same meaning: $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ of Section 8 and $\pi_i$ (used as in step 1 of the proof of Theorem W in J.5.16: the squares of the components of $v$ in the cells of the first beat); "win". From [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one), with the same meaning: $\varepsilon=1-c$. From J.5.16, with the same meaning: the diagonal blocks $A,D$ and the cross-sheet block $B$, the eight cells $\mathbf f_1,\dots,\mathbf f_8$ (the first four in the first share), $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$ of Section 7 ($\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$, the first beat is $\mathsf S_0$), $\lambda_i(\cdot)$ (the $i$-th largest eigenvalue), $\mathfrak z(\cdot),\mathsf A_k,\mathsf D_k$ and the three blocks $A_1,D_1,B_1$ of $\rho_1$ from Lemma 20 and Theorem W, $\mathfrak J,\mathfrak M_n$ at the end of Theorem F, and (iv) of "A condition on the current beat alone is not enough". The notation introduced on this page is valid only here and unrelated to letters of the same name on earlier pages: in Section 2, $M$ with its three blocks $A_M,D_M,B_M$, the traceless part $(\cdot)_0$, $Q(\cdot),\breve u(\cdot),\breve s(\cdot)$, the unit eigenvectors $\mathbf h_k$, $\mathbb E_1,\mathbb E_2,\operatorname{Var}_1,\operatorname{Var}_2$, $\rho_n^\flat,\mathsf z_n^\flat$, the factor $\breve m$ and the slack $\breve k$ of Corollary 1; in Section 5, $\breve y,\mathcal K,\mathcal K_0,\dots,\mathcal K_4,\breve\lambda$; in the last section, $\breve\theta$; in Sections 3 and 4, $\hat\pi_i,\hat{\mathsf A}_m,\hat{\mathsf D}_m,\tilde A_1,\tilde D_1,\tilde B_1,\mathcal N_1,\mathcal N_2,\mathcal N_\times,\mathcal N_2^\circ,\mathcal N_\times^\circ,\mathcal N_1^\flat,\mathcal N_\times^\flat,\check\pi_i,\check{\mathsf A}_m,\check w,\check w^*,\mathcal P,\mathcal P_0,\dots,\mathcal P_4,\mathcal P^\sharp,\mathcal P^\sharp_0,c_\sharp,\ell_\sharp,\mathsf z_\sharp(\cdot)$; in Sections 2 and 6, $\mathbf u$ (the unit vector with $D=\mathbf u\mathbf u^{\!\top}$ when $D$ has rank one) and $\boldsymbol\beta=B\mathbf u$; in Section 6, $Y,w,\breve x,\breve x_n,\breve x_\pm,\breve f,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp,\mathcal O_3,\breve t_k$ (Proposition 4 and the linearisation in Section 5 also use $Y,w,\breve x,\breve x_+,\mathbf e,T_{\mathbf e},R,\breve q$ from this list, with the same meaning).

## Results and outline of the proofs

The setting is as follows. The initial state is a pure state $\rho_0=vv^{\!\top}$ with $\gamma_1\ge4\gamma_2>0$, and at every beat the adversary picks a set of eight cells split by share. Lemma 20 says that within one beat the best choice of cells makes the diagonal entries of $A$ equal and makes $D$ diagonal; then $\mathsf S_n$ does not depend on which such cells are taken (Fact 3). Call the orbit obtained this way $\rho_n^\flat$ and its ratio of the weights $\mathsf z_n^\flat$; it depends only on $c$, $\mathsf z_0$ and $n$. For $\mathsf z_0=4$ it is the tying orbit of example (2) of J.5.16 and $\mathsf z_n^\flat=4$. The question is whether $\mathsf z_n\ge\mathsf z_n^\flat$ along every history.

The results are as follows.

- Exact formulas for one beat (Section 2, manual derivation). After normalising $\operatorname{Tr}D$, the ratio of the weights after one beat minus $4$ is a fraction involving only $\mathsf z-4$, $Q$ and $\breve s$ (Fact 1); when $D$ has rank one, $Q/4$ is the difference of the variances of the eigenvalues as seen by the two shares (Fact 4); when the cells do not flatten the first share, $Q$ gains a nonnegative extra term (Fact 2); the value of Lemma 20 is rewritten in these terms (Fact 3); and the cross-sheet block of a half-beat state obeys a memory inequality (Fact 5). By Fact 1 and the memory inequality for general $D$, as soon as a half-beat state satisfies the sign condition $Q/(\operatorname{Tr}D)^2+4\breve s\ge0$, the ratio of the weights minus $4$ at the next beat is at least $(2+\tfrac14(\mathsf z-4))/(1+c^2\mathsf z)$ times $\mathsf z-4$, and at least $2/(1+4c^2)$ times it for $0<c\le\tfrac12$ (Corollary 1); minimised over the cells of the current beat, the sign condition on the half-beat state is equivalent to $c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2+4\breve s(\rho)\ge0$ on the full-beat state, and the minimum is attained only at the cells of Lemma 20; the ratio of the weights not decreasing has a criterion of the same shape.
- The two-beat extremum (Section 3, Theorem E, manual derivation and computer-assisted proof). In the full eight-dimensional model, with arbitrary cells in both shares: if $0<c<1$, $\mathsf z_0\ge4$, and $\mathsf z_0\le250$ or $c\ge c_\sharp$, then $\mathsf z_2\ge\mathsf z_2^\flat$. The proof reduces the question to a polynomial in the central moments of the weights in the cells of the first beat, and then, by two moment inequalities, to the nonnegativity of a polynomial $\mathcal P^\sharp_0(c,\mathsf z_0)$ in two variables.
- Outside the range (Section 4, Theorem E′, manual derivation and computer-assisted proof; the values of the threshold are `NUM`). The reduction above is attained on a family of weights, and wherever $\mathcal P^\sharp<0$ the optimal point $\check w^*$ is feasible. So for $0<c<1$ and $\mathsf z_0\ge4$, $\mathsf z_2\ge\mathsf z_2^\flat$ holds for all cells of the two beats if and only if $\mathcal P^\sharp_0(c,\mathsf z_0)\ge0$. For $c\ge c_\sharp$ this always holds; for $0<c<c_\sharp$ it holds exactly when $\mathsf z_0\le\mathsf z_\sharp(c)$, where $\mathsf z_\sharp(c)>250$, and beyond the threshold there are exact counterexamples; for instance at $c=\tfrac1{20}$, $\mathsf z_0=1000$ one has $\mathsf z_2-\mathsf z_2^\flat\approx-1670.56$. The least value of the threshold is about $279.41$ (`NUM`).
- More beats (Section 5; the lemmas, propositions and corollaries are manual derivations, the rest is `NUM`). From the third beat on, $\mathsf z_n\ge\mathsf z_n^\flat$ no longer holds in general: counterexamples are found for $c\le0.45$, and at every counterexample found $\mathsf z_n^\flat$ is at least about $328$; none is found for $c\ge0.5$. No counterexample is found to $\mathsf z_n\ge\min(\mathsf z_n^\flat,19)$, to a ratio of the weights that is nondecreasing from beat to beat, or to $\mathsf z_n\ge4$ when $\mathsf z_0=4$. The sign condition holds at the first two beats of the full model for any cells (Proposition 3; the second beat is reduced to a lower bound for $Q$ at the second beat of the reduced model, Lemma 5), so for $0<c\le\tfrac12$, $\mathsf z_2-4\ge(2/(1+4c^2))^2(\mathsf z_0-4)$ (Corollary 2); in the reduced model, when the four cells of the first share at every beat either make the direction of $\Pi_1v$ equal in magnitude on the four cells or contain this direction, the half-beat states stay in a forward invariant class on which $Q\ge0$, and for $0<c<\tfrac12$ the first share wins (Proposition 4, Corollary 3). From the third beat on no counterexample to the sign condition is found for general histories; for $c\ge\tfrac12$ the infimum of the relative increment per beat on reachable states is numerically positive and is compared with the linearisation along the tying family.
- Near the tying orbit (Section 6, manual derivation). Taking coordinates from the cross-sheet block, write a half-beat state as the tying shape plus a traceless perturbation $R$. The $Q$ of the next beat has an exact expansion (Proposition 1); where the weights tie, its quadratic part is $(2+3\breve x)(2+\breve x)Q$ plus squares of three components, with positive coefficients for the scalar and vector components and a negative coefficient for the tensor component. This yields an explicit state with $Q=0$ whose next beat has $Q<0$ (Example 2); (iv) of J.5.16 is the same phenomenon. The first-order multipliers of the three components when the cells of Lemma 20 are taken at every beat are also computed (Proposition 2).

## Normalised blocks and exact formulas for one beat

This section is stated for any positive semidefinite $M$ (an $8\times8$ matrix on the eight cells) with $\operatorname{Tr}D_M>0$. Here $A_M,D_M,B_M$ are the two diagonal blocks and the cross-sheet block of $M$, and $\mathsf z(M)=\operatorname{Tr}A_M/\operatorname{Tr}D_M$. For a matrix $X$ on the first share, its traceless part is $X_0=X-\tfrac14(\operatorname{Tr}X)\Pi_1$. Define

$$
Q(M)=\lVert(A_M)_0\rVert_F^2-3\lVert B_M\rVert_F^2,\qquad \breve u(M)=\frac{\lVert B_M\rVert_F^2}{(\operatorname{Tr}D_M)^2},\qquad \breve s(M)=1-\frac{\operatorname{Tr}D_M^2}{(\operatorname{Tr}D_M)^2}.
$$

$Q$ is homogeneous of degree two in $M$, and $\breve u,\breve s$ are homogeneous of degree zero. $0\le\breve s(M)\le\tfrac34$, and $\breve s(M)=0$ if and only if $D_M$ has rank one.

**Fact 1 (the ratio of the weights of $M^2$; manual derivation).** Write $\mathsf z=\mathsf z(M)$. Then

$$
\mathsf z(M^2)-4=\frac{2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2+Q(M)/(\operatorname{Tr}D_M)^2+4\breve s(M)}{1+\breve u(M)-\breve s(M)} .
$$

*Proof.* The trace of $M^2$ on the first share is $\operatorname{Tr}A_M^2+\lVert B_M\rVert_F^2$, and on the second share it is $\operatorname{Tr}D_M^2+\lVert B_M\rVert_F^2$. Also $\operatorname{Tr}A_M^2=\lVert(A_M)_0\rVert_F^2+\tfrac14(\operatorname{Tr}A_M)^2$. Dividing both traces by $(\operatorname{Tr}D_M)^2$, the first share gives $\lVert(A_M)_0\rVert_F^2/(\operatorname{Tr}D_M)^2+\tfrac14\mathsf z^2+\breve u$ and the second gives $1-\breve s+\breve u$. Subtract $4$ times the second from the first and use $\tfrac14\mathsf z^2-4=2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2$. ∎

**Fact 2 (the gain from not flattening; manual derivation).** Let $\rho\ge0$, take eight cells split by share, and let $\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$. Then $\operatorname{Tr}D_{\mathsf S}=\operatorname{Tr}D_\rho$, $B_{\mathsf S}=cB_\rho$, and

$$
Q(\mathsf S)=c^2Q(\rho)+(1-c^2)\bigl\lVert\operatorname{diag}\bigl((A_\rho)_0\bigr)\bigr\rVert_F^2\ge c^2Q(\rho),
$$

with equality if and only if the diagonal entries of $A_\rho$ in the four cells of the first share are equal. *Proof.* $\operatorname{diag}$ preserves the trace of each share and sends the cross-sheet block to zero, so $B_{\mathsf S}=cB_\rho$. Since $\operatorname{diag}(\tfrac14(\operatorname{Tr}A_\rho)\Pi_1)=\tfrac14(\operatorname{Tr}A_\rho)\Pi_1$, we get $(A_{\mathsf S})_0=cX+\varepsilon\operatorname{diag}X$ with $X=(A_\rho)_0$. As $\langle X,\operatorname{diag}X\rangle=\lVert\operatorname{diag}X\rVert_F^2$, $\lVert cX+\varepsilon\operatorname{diag}X\rVert_F^2=c^2\lVert X\rVert_F^2+(2c\varepsilon+\varepsilon^2)\lVert\operatorname{diag}X\rVert_F^2$, and $2c\varepsilon+\varepsilon^2=1-c^2$. ∎

**Fact 3 (Lemma 20 rewritten; manual derivation).** Write $\mathsf z=\mathsf z(\rho)$. Then

$$
\mathfrak z(\rho)-4=\frac{2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2+c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2+4\breve s(\rho)}{1+c^2\breve u(\rho)-\breve s(\rho)} .
$$

In any set of eight cells attaining the minimum of Lemma 20, $\mathsf S=c\rho+\varepsilon\bigl(\tfrac14(\operatorname{Tr}A_\rho)\Pi_1+D_\rho\bigr)$, whichever set is taken. *Proof.* Cells attaining the minimum make all diagonal entries of $A_\rho$ equal to $\tfrac14\operatorname{Tr}A_\rho$ and make $D_\rho$ diagonal in the four cells of the second share, so $\operatorname{diag}\rho=\tfrac14(\operatorname{Tr}A_\rho)\Pi_1+D_\rho$; this is the second statement. Hence $D_{\mathsf S}=D_\rho$ and $\breve s(\mathsf S)=\breve s(\rho)$; by Fact 2, $Q(\mathsf S)=c^2Q(\rho)$ and $\breve u(\mathsf S)=c^2\breve u(\rho)$; and $\mathsf z(\mathsf S)=\mathsf z$. Substitute into Fact 1 with $M=\mathsf S$. ∎

When $\mathsf z=4$, Fact 3 says $\mathfrak z(\rho)\ge4$ if and only if $c^2Q(\rho)+4(\operatorname{Tr}D_\rho)^2\breve s(\rho)\ge0$. Multiplied by $\operatorname{Tr}D_\rho$, this is the value of the cleared expression after Lemma 20 at $\operatorname{Tr}A=4\operatorname{Tr}D$: its first term becomes $4\operatorname{Tr}D\,\bigl((\operatorname{Tr}D)^2-\operatorname{Tr}D^2\bigr)$ and its second term becomes $c^2\operatorname{Tr}D\,Q(\rho)$.

By the second statement of Fact 3, starting from a pure initial state and taking the cells of Lemma 20 at every beat gives a uniquely determined orbit $\rho_{n+1}^\flat=\bigl(c\rho_n^\flat+\varepsilon(\tfrac14(\operatorname{Tr}A_n^\flat)\Pi_1+D_n^\flat)\bigr)^2$ (with $A_n^\flat,D_n^\flat$ the two diagonal blocks of $\rho_n^\flat$); write $\mathsf z_n^\flat=\mathsf z(\rho_n^\flat)$. This map commutes with orthogonal transformations inside each share, and two unit pure states with the same ratio of the weights differ by such a transformation, so $\mathsf z_n^\flat$ depends only on $c$, $\mathsf z_0$ and $n$. For $\mathsf z_0=4$, the cells of Lemma 20 are the cells in which $v$ has equal amplitudes on five cells, and this orbit is the tying orbit of example (2) of J.5.16.

**Fact 4 (a difference of two variances; manual derivation).** Let $D_M$ have rank one and $\operatorname{Tr}D_M=1$. Then $M$ lives in the five-dimensional subspace spanned by the first share and the range of $D_M$ (see the proof); take five orthonormal eigenvectors $\mathbf h_1,\dots,\mathbf h_5$ of $M$ in this subspace, with eigenvalues $\lambda_k(M)$ ($k\le5$; the other three eigenvalues are zero). The first share gives the $k$-th eigenvalue the weight $\tfrac14\lVert\Pi_1\mathbf h_k\rVert^2$ and the second share gives it the weight $\lVert\Pi_2\mathbf h_k\rVert^2$; each set of weights sums to $1$. Let $\mathbb E_1,\mathbb E_2$ be the means and $\operatorname{Var}_1,\operatorname{Var}_2$ the variances of the eigenvalues under these two distributions. Then $\mathbb E_1-\mathbb E_2=\tfrac14(\mathsf z(M)-4)$ and

$$
\operatorname{Var}_1-\operatorname{Var}_2=\tfrac14Q(M).
$$

*Proof.* When $D_M$ has rank one, $M$ lives in the five-dimensional subspace spanned by the first share and the range of $D_M$ (a positive semidefinite matrix has zero cross-sheet block on the kernel of $D_M$), so $\sum_k\lVert\Pi_2\mathbf h_k\rVert^2=1$ and $\sum_k\lVert\Pi_1\mathbf h_k\rVert^2=4$. Also $\sum_k\lambda_k^p\lVert\Pi_\alpha\mathbf h_k\rVert^2=\operatorname{Tr}(\Pi_\alpha M^p)$. With $p=1$ this gives $\mathbb E_1=\tfrac14\operatorname{Tr}A_M$ and $\mathbb E_2=1$. With $p=2$ it gives $\operatorname{Var}_1=\tfrac14(\operatorname{Tr}A_M^2+\lVert B_M\rVert_F^2)-\tfrac1{16}(\operatorname{Tr}A_M)^2=\tfrac14(\lVert(A_M)_0\rVert_F^2+\lVert B_M\rVert_F^2)$ and $\operatorname{Var}_2=1+\lVert B_M\rVert_F^2-1=\lVert B_M\rVert_F^2$. Subtract. ∎

Interpretation. At a tie ($\mathsf z(M)=4$) the two means agree; Fact 1 then says that the ratio of the weights of $M^2$ exceeds $4$ exactly when the eigenvalues seen by the first share are more spread out than those seen by the second share.

**Fact 5 (memory inequality; manual derivation).** Let $\rho\ge0$ with $D_\rho$ of rank one, take eight cells split by share, let $\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$, and let $\operatorname{Tr}D_\rho=1$. Then

$$
A_{\mathsf S}\succeq\frac1c\,B_{\mathsf S}B_{\mathsf S}^{\!\top}+\frac{\varepsilon}{c^2}\operatorname{diag}\bigl(B_{\mathsf S}B_{\mathsf S}^{\!\top}\bigr),\qquad \breve u(\mathsf S)\le c^2\,\mathsf z(\mathsf S),
$$

with equality in the second when $\rho$ is pure. *Proof.* Write $D_\rho=\mathbf u\mathbf u^{\!\top}$ with $\mathbf u$ a unit vector. Positivity makes $B_\rho$ vanish on the kernel of $D_\rho$, so $B_\rho=\boldsymbol\beta\mathbf u^{\!\top}$ with $\boldsymbol\beta=B_\rho\mathbf u$, and the Schur complement gives $A_\rho\succeq\boldsymbol\beta\boldsymbol\beta^{\!\top}$. $\operatorname{diag}$ preserves the positive semidefinite order, so $A_{\mathsf S}=cA_\rho+\varepsilon\operatorname{diag}A_\rho\succeq c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}+\varepsilon\operatorname{diag}(\boldsymbol\beta\boldsymbol\beta^{\!\top})$; and $B_{\mathsf S}B_{\mathsf S}^{\!\top}=c^2\boldsymbol\beta\boldsymbol\beta^{\!\top}$, which is the first statement. Taking traces, $\operatorname{Tr}A_{\mathsf S}\ge(c+\varepsilon)\lvert\boldsymbol\beta\rvert^2=\lVert B_{\mathsf S}\rVert_F^2/c^2$, and $\operatorname{Tr}D_{\mathsf S}=1$; this is the second statement. For pure $\rho$ the Schur complement is zero and the trace step is an equality. ∎

When $D_\rho$ does not have rank one, the second statement still holds: this is (M1) of Lemma 1 in Section 2 of [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention), which says that for every $\rho\ge0$ (with $\operatorname{Tr}D_\rho>0$) and every set of eight cells split by share, $\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$ satisfies $\breve u(\mathsf S)\le c^2\mathsf z(\mathsf S)$.

**Corollary 1 (reduction; manual derivation).** Let $\rho\ge0$ with $\operatorname{Tr}D_\rho>0$, let the eight cells be split by share, $\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$ and $\mathsf z=\mathsf z(\mathsf S)\ge4$. If $\mathsf S$ satisfies the sign condition

$$
\frac{Q(\mathsf S)}{(\operatorname{Tr}D_{\mathsf S})^2}+4\breve s(\mathsf S)\ge0 ,
$$

then

$$
\mathsf z(\mathsf S^2)-4\ \ge\ \frac{2(\mathsf z-4)+\tfrac14(\mathsf z-4)^2}{1+c^2\mathsf z} ;
$$

in particular, for $0<c\le\tfrac12$, $\mathsf z(\mathsf S^2)-4\ge\breve m\,(\mathsf z-4)$ with $\breve m=2/(1+4c^2)$. More generally, if only $Q(\mathsf S)/(\operatorname{Tr}D_{\mathsf S})^2+4\breve s(\mathsf S)\ge-\breve k\,(\mathsf z-4)$ with $0\le\breve k<2$ and $4c^2(1-\breve k)\le1$ (the latter holds automatically when $c\le\tfrac12$), then $\mathsf z(\mathsf S^2)-4\ge\tfrac{2-\breve k}{1+4c^2}(\mathsf z-4)$; this factor exceeds $1$ if and only if $\breve k<1-4c^2$. *Proof.* Write $L=\mathsf z-4\ge0$. Take $M=\mathsf S$ in Fact 1: the denominator $1+\breve u-\breve s=(\operatorname{Tr}D_{\mathsf S}^2+\lVert B_{\mathsf S}\rVert_F^2)/(\operatorname{Tr}D_{\mathsf S})^2>0$, and by (M1) it is at most $1+\breve u\le1+c^2\mathsf z$; the numerator is at least $(2-\breve k)L+\tfrac14L^2\ge0$. Hence $\mathsf z(\mathsf S^2)-4\ge\bigl((2-\breve k)L+\tfrac14L^2\bigr)/(1+4c^2+c^2L)$. Moreover

$$
(2-\breve k)L+\tfrac14L^2-\frac{2-\breve k}{1+4c^2}\,L\,(1+4c^2+c^2L)=\frac{1-4c^2(1-\breve k)}{4(1+4c^2)}\,L^2\ \ge\ 0 .
$$

The case $\breve k=0$ gives the first two statements. ∎

**The sign condition minimised over the cells (manual derivation).** Let $\rho\ge0$ with $\operatorname{Tr}D_\rho>0$, let the eight cells be split by share and $\mathsf S=c\rho+\varepsilon\operatorname{diag}\rho$. Then

$$
\frac{Q(\mathsf S)}{(\operatorname{Tr}D_{\mathsf S})^2}+4\breve s(\mathsf S)=c^2\frac{Q(\rho)}{(\operatorname{Tr}D_\rho)^2}+4\breve s(\rho)+(1-c^2)\,\frac{\bigl\lVert\operatorname{diag}\bigl((A_\rho)_0\bigr)\bigr\rVert_F^2+4\bigl(\lVert D_\rho\rVert_F^2-\lVert\operatorname{diag}D_\rho\rVert_F^2\bigr)}{(\operatorname{Tr}D_\rho)^2} .
$$

The last term is nonnegative, and it vanishes if and only if the diagonal entries of $A_\rho$ in the four cells of the first share are equal and $D_\rho$ is diagonal in the four cells of the second share, that is, if and only if the eight cells are a set attaining the minimum of Lemma 20. So the minimum of the left side over the cells is $c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2+4\breve s(\rho)$, attained only at the cells of Lemma 20; when $D_\rho$ has rank one it is $c^2Q(\rho)/(\operatorname{Tr}D_\rho)^2$. *Proof.* $\operatorname{Tr}D_{\mathsf S}=\operatorname{Tr}D_\rho$. The first term and $\lVert\operatorname{diag}((A_\rho)_0)\rVert_F^2$ come from Fact 2; applying the identity in the proof of Fact 2 to $X=D_\rho$ gives $\lVert D_{\mathsf S}\rVert_F^2=c^2\lVert D_\rho\rVert_F^2+(1-c^2)\lVert\operatorname{diag}D_\rho\rVert_F^2$, so $\breve s(\mathsf S)=\breve s(\rho)+(1-c^2)\bigl(\lVert D_\rho\rVert_F^2-\lVert\operatorname{diag}D_\rho\rVert_F^2\bigr)/(\operatorname{Tr}D_\rho)^2$. Finally $\lVert\operatorname{diag}D_\rho\rVert_F^2\le\lVert D_\rho\rVert_F^2$, with equality if and only if the off-diagonal entries of $D_\rho$ vanish. ∎

So the sign condition on half-beat states can be replaced by an inequality on full-beat states that does not involve the cells of the current beat: when the adversary picks any cells at every beat, all reachable half-beat states satisfy the sign condition if and only if all reachable full-beat states $\rho_n$ satisfy $c^2Q(\rho_n)/(\operatorname{Tr}D_{\rho_n})^2+4\breve s(\rho_n)\ge0$; when $D_{\rho_n}$ has rank one this is $Q(\rho_n)\ge0$.

**A criterion for the ratio of the weights not to decrease (manual derivation).** For any $M$ as at the start of Section 2, with $\mathsf z=\mathsf z(M)$, we have $\mathsf z(M^2)\ge\mathsf z$ if and only if

$$
\frac{Q(M)}{(\operatorname{Tr}D_M)^2}+(\mathsf z-4)\bigl(\tfrac14\mathsf z-\breve u(M)\bigr)+\mathsf z\,\breve s(M)\ \ge\ 0 .
$$

*Proof.* By Fact 1, $\mathsf z(M^2)-\mathsf z$ equals the numerator of Fact 1 minus $(\mathsf z-4)(1+\breve u-\breve s)$, divided by the positive denominator $1+\breve u-\breve s$; using $2+\tfrac14(\mathsf z-4)-1=\tfrac14\mathsf z$ and $4+(\mathsf z-4)=\mathsf z$, this difference is exactly the left side above. ∎

Interpretation. Corollary 1 uses only Fact 1, $\breve s\ge0$ and (M1). For a pure initial state with $\mathsf z_0>4$ and $0<c<\tfrac12$, if every reachable half-beat state $\mathsf S_n$ satisfies the sign condition, then $\mathsf z_n-4\ge\breve m^n(\mathsf z_0-4)\to\infty$ with $\breve m>1$, and the first share wins; whereas for $\mathsf z_0=4$, taking the cells of Lemma 20 at every beat keeps the ratio of the weights at $4$ (example (2) of J.5.16). So for $0<c<\tfrac12$, the sign condition on the reachable half-beat states is a sufficient condition for "the pure-state threshold is exactly $\tfrac15$"; at $c=\tfrac12$, $\breve m=1$ and Corollary 1 gives only nondecrease. When $\mathsf z=4$ the numerator of Fact 1 is exactly the left side of the sign condition, so $\mathsf z(\mathsf S^2)\ge4$ if and only if the sign condition holds; when $\mathsf S$ is taken in the cells of Lemma 20 this is the criterion in the sentence after Fact 3 (there $Q(\mathsf S)=c^2Q(\rho)$ and $\breve s(\mathsf S)=\breve s(\rho)$). The sign condition is a property of reachable states and cannot be passed on by the current beat alone: in Example 2 of Section 6, $\mathsf z(M)=4$, $Q(M)=0$ and $\breve s(M)=0$, so $M$ satisfies the sign condition, while the half-beat state $\mathsf S'$ obtained at the next beat in the cells of Lemma 20 has $\breve s(\mathsf S')=0$ and $Q(\mathsf S')=c^2Q(M^2)<0$, so it does not; (iv) of J.5.16 behaves the same way. So a proof of it has to use that the initial state is pure (Propositions 3 and 4 of Section 5).

## The two-beat extremum

**Theorem E (the two-beat extremum; manual derivation, in which the expansion of step 4 is an exact computation and step 7 is a computer-assisted proof).** Let $0<c<1$, let the pure initial state satisfy $\gamma_1\ge4\gamma_2>0$, and let $\mathsf z_0\le250$ or $c\ge c_\sharp$, where $c_\sharp$ is the unique positive root of the polynomial

$$
\ell_\sharp(c)=144c^{13}+1584c^{12}+5592c^{11}+8280c^{10}+9313c^9+8631c^8+6844c^7+4732c^6+2614c^5+1042c^4+324c^3+52c^2+c-1
$$

and $c_\sharp\approx0.0969513663$ (step 7). The adversary picks any set of eight cells split by share at each of the first two beats (the full eight-dimensional model, arbitrary cells in both shares, possibly different at the two beats). Then

$$
\mathsf z_2\ge\mathsf z_2^\flat .
$$

*Proof.* Take $v$ to be a unit vector, let $\mathbf f_1,\dots,\mathbf f_8$ be the cells of the first beat, and $\pi_i=\langle\mathbf f_i,v\rangle^2$. Write $\mathsf z=\mathsf z_0=\gamma_1/\gamma_2$, $\hat\pi_i=\pi_i/\gamma_2$, $\hat{\mathsf A}_m=\sum_{i\le4}\hat\pi_i^m=\mathsf A_m/\gamma_2^m$ and $\hat{\mathsf D}_m=\sum_{i\ge5}\hat\pi_i^m=\mathsf D_m/\gamma_2^m$; so $\hat{\mathsf A}_1=\mathsf z$, $\hat{\mathsf D}_1=1$ and $1/\gamma_2=\mathsf z+1$.

*Step 1: the second beat.* By Lemma 20, for every choice of cells at the first beat, $\mathsf z_2\ge\mathfrak z(\rho_1)$, with equality when the cells of Lemma 20 are taken at the second beat. So it suffices to compare $\mathfrak z(\rho_1)$ over the cells of the first beat.

*Step 2: a formula for $\mathfrak z(\rho_1)$.* Write $\tilde A_1=A_1/\gamma_2^2$, $\tilde D_1=D_1/\gamma_2^2$ and $\tilde B_1=B_1/\gamma_2^2$. Dividing the formulas of step 1 of the proof of Theorem W in J.5.16 by the corresponding powers of $\gamma_2$ and using $\gamma_1=\mathsf z\gamma_2$ and $1/\gamma_2=\mathsf z+1$,

$$
\begin{aligned}
\operatorname{Tr}\tilde A_1&=(1-c^2)\hat{\mathsf A}_2+c^2\mathsf z(\mathsf z+1),\\
\operatorname{Tr}\tilde A_1^2&=c^4\mathsf z^4+4c^3\varepsilon\mathsf z^2\hat{\mathsf A}_2+4c^2\varepsilon^2\mathsf z\hat{\mathsf A}_3+2c^2\varepsilon^2\hat{\mathsf A}_2^2+\varepsilon^3(3c+1)\hat{\mathsf A}_4\\
&\quad+2c^2\bigl(c^2\mathsf z^3+2c\varepsilon\mathsf z\hat{\mathsf A}_2+\varepsilon^2\hat{\mathsf A}_3\bigr)+c^4\mathsf z^2,\\
\operatorname{Tr}\tilde D_1^2&=c^4+4c^3\varepsilon\hat{\mathsf D}_2+4c^2\varepsilon^2\hat{\mathsf D}_3+2c^2\varepsilon^2\hat{\mathsf D}_2^2+\varepsilon^3(3c+1)\hat{\mathsf D}_4\\
&\quad+2c^2\mathsf z\bigl(c^2+2c\varepsilon\hat{\mathsf D}_2+\varepsilon^2\hat{\mathsf D}_3\bigr)+c^4\mathsf z^2,\\
\lVert\tilde B_1\rVert_F^2&=c^2\Bigl[\varepsilon^2(\hat{\mathsf A}_3+\mathsf z\hat{\mathsf D}_3)+2\varepsilon^2\hat{\mathsf A}_2\hat{\mathsf D}_2+2c\varepsilon(\hat{\mathsf A}_2+\mathsf z\hat{\mathsf D}_2)(1+\mathsf z)+c^2\mathsf z(1+\mathsf z)^2\Bigr].
\end{aligned}
$$

Let $\mathcal N_1=c^2\operatorname{Tr}\tilde A_1^2+\tfrac14(1-c^2)(\operatorname{Tr}\tilde A_1)^2$, $\mathcal N_2=\operatorname{Tr}\tilde D_1^2$ and $\mathcal N_\times=c^2\lVert\tilde B_1\rVert_F^2$. The formula of Lemma 20 is homogeneous of degree zero, so

$$
\mathfrak z(\rho_1)=\frac{\mathcal N_1+\mathcal N_\times}{\mathcal N_2+\mathcal N_\times} .
$$

*Step 3: the least value comes with the second share in one cell.* The four $\hat\pi_i$ of the second share are nonnegative and sum to $1$, so $\hat{\mathsf D}_m\le1$, with equality if and only if the second share occupies one cell. The coefficients of $\mathcal N_2$ and $\mathcal N_\times$ in $\hat{\mathsf D}_2,\hat{\mathsf D}_3,\hat{\mathsf D}_4,\hat{\mathsf D}_2^2$ are all nonnegative (read off term by term from the formulas above), and $\mathcal N_1$ contains no $\hat{\mathsf D}_m$. Let $\mathcal N_2^\circ,\mathcal N_\times^\circ$ be the values at $\hat{\mathsf D}_2=\hat{\mathsf D}_3=\hat{\mathsf D}_4=1$; substituting directly, $\mathcal N_2^\circ=(1+c^2\mathsf z)^2$. So $\mathcal N_2\le\mathcal N_2^\circ$ and $\mathcal N_\times\le\mathcal N_\times^\circ$. Moreover $\operatorname{Tr}\tilde A_1^2\ge\tfrac14(\operatorname{Tr}\tilde A_1)^2$, so $\mathcal N_1\ge\tfrac14(\operatorname{Tr}\tilde A_1)^2$; and by $\hat{\mathsf A}_2\ge\tfrac14\mathsf z^2$,

$$
\operatorname{Tr}\tilde A_1-2(1+c^2\mathsf z)\ge\tfrac14\mathsf z^2-2+c^2\bigl(\tfrac34\mathsf z^2-\mathsf z\bigr)>0\qquad(\mathsf z\ge4),
$$

so $\mathcal N_1>\mathcal N_2^\circ$. If a ratio of two positive numbers exceeds $1$, adding the same nonnegative number to numerator and denominator does not increase it, and the more is added the smaller it gets. Hence

$$
\mathfrak z(\rho_1)\ge\frac{\mathcal N_1+\mathcal N_\times}{\mathcal N_2^\circ+\mathcal N_\times}\ge\frac{\mathcal N_1+\mathcal N_\times^\circ}{\mathcal N_2^\circ+\mathcal N_\times^\circ} .
$$

The right-hand side is $\mathfrak z(\rho_1)$ when the cells of the first beat put the second share in one cell and keep the weights of the first share. So it suffices to compare this value over the four weights of the first share.

*Step 4: central moments.* When the cells of Lemma 20 are taken at the first beat, $\hat\pi_i=\tfrac14\mathsf z$ ($i\le4$) and the second share occupies one cell; write $\mathcal N_1^\flat,\mathcal N_\times^\flat$ for the values of $\mathcal N_1,\mathcal N_\times^\circ$ there, so that $\mathsf z_2^\flat=(\mathcal N_1^\flat+\mathcal N_\times^\flat)/(\mathcal N_2^\circ+\mathcal N_\times^\flat)$. Let $\check\pi_i=\hat\pi_i-\tfrac14\mathsf z$ ($i\le4$; the four sum to zero), $\check{\mathsf A}_m=\sum_{i\le4}\check\pi_i^m$, and

$$
\mathcal P=256\Bigl[(\mathcal N_1+\mathcal N_\times^\circ)(\mathcal N_2^\circ+\mathcal N_\times^\flat)-(\mathcal N_1^\flat+\mathcal N_\times^\flat)(\mathcal N_2^\circ+\mathcal N_\times^\circ)\Bigr].
$$

Both denominators are positive, so the right-hand side of step 3 is at least $\mathsf z_2^\flat$ if and only if $\mathcal P\ge0$. Writing $\hat{\mathsf A}_m$ in terms of $\mathsf z$ and $\check{\mathsf A}_2,\check{\mathsf A}_3,\check{\mathsf A}_4$ and expanding (exact computation), $\mathcal P$ has only four monomials:

$$
\mathcal P=\mathcal P_1\check{\mathsf A}_2+\mathcal P_2\check{\mathsf A}_2^2+\mathcal P_3\check{\mathsf A}_3+\mathcal P_4\check{\mathsf A}_4 ,
$$

where $\mathcal P_0=9c^6\mathsf z^3+6c^5\mathsf z^3+24c^5\mathsf z^2+c^4\mathsf z^3+24c^4\mathsf z^2+16c^4\mathsf z+32c^2\mathsf z+16>0$, $\mathcal P_2=4\varepsilon^2(7c^4-2c^3+2c+1)\mathcal P_0$ and $\mathcal P_4=16c^2\varepsilon^3(3c+1)\mathcal P_0$ ($7c^4-2c^3+2c+1=7c^4+2c(1-c^2)+1>0$, so $\mathcal P_2,\mathcal P_4>0$), and

$$
\begin{aligned}
\frac{\mathcal P_1}{\varepsilon}&=c^4(48c^7+168c^6+93c^5+115c^4+58c^3+22c^2+9c-1)\,\mathsf z^5+8c^4(6c^7+18c^6+88c^5+101c^4+62c^3+28c^2+12c+5)\,\mathsf z^4\\
&\quad+16c^2(-15c^9+15c^8+75c^7+61c^6+58c^5+74c^4+22c^3+22c^2+4c+4)\,\mathsf z^3\\
&\quad+32(-12c^{10}+16c^9+20c^8+56c^7+32c^6+14c^5+22c^4+5c^3+5c^2+c+1)\,\mathsf z^2+64c^2(16c^4+13c^3+7c^2+2c+2)\,\mathsf z+512c^4,\\
\frac{\mathcal P_3}{4c^2\varepsilon^2}&=c^2(24c^6+72c^5+67c^4+32c^3-2c^2-1)\,\mathsf z^4+8c^4(c+1)(3c^3+9c^2+25c+11)\,\mathsf z^3\\
&\quad+16c^2(c+1)(-3c^5+15c^4+4c^3+4c^2+8c+8)\,\mathsf z^2+64(2c^6+6c^4+c^2+2c+1)\,\mathsf z+192c^2 .
\end{aligned}
$$

If $\check{\mathsf A}_2=0$, all four $\check\pi_i$ vanish and $\mathcal P=0$. Assume from now on $\check{\mathsf A}_2>0$.

**Lemma 1 (fourth moment; manual derivation).** Let four reals $\check\pi_i$ sum to zero and write $\check{\mathsf A}_m=\sum\check\pi_i^m$. Then $\check{\mathsf A}_3^2\le\check{\mathsf A}_2\bigl(\check{\mathsf A}_4-\tfrac14\check{\mathsf A}_2^2\bigr)$, with equality if and only if $(\check\pi_i)$ is a permutation of $(3t,-t,-t,-t)$ or of $(t,t,-t,-t)$. *Proof.* Apply the Cauchy inequality to the two lists $\check\pi_i^2-\tfrac14\check{\mathsf A}_2$ and $\check\pi_i$. Since $\sum\check\pi_i=0$, their inner product is $\check{\mathsf A}_3$; the sum of squares of the first list is $\check{\mathsf A}_4-\tfrac12\check{\mathsf A}_2^2+\tfrac14\check{\mathsf A}_2^2$. Equality holds if and only if every $\check\pi_i$ is a root of one quadratic $s^2-\lambda s-\tfrac14\check{\mathsf A}_2=0$; the lists with two values summing to zero are exactly the two above. ∎

**Lemma 2 (third moment; manual derivation).** Under the same assumptions, $\lvert\check{\mathsf A}_3\rvert\le\check{\mathsf A}_2^{3/2}/\sqrt3$, with equality if and only if $(\check\pi_i)$ or $(-\check\pi_i)$ is a permutation of $(3t,-t,-t,-t)$ with $t>0$. *Proof.* Let $t=\sqrt{\check{\mathsf A}_2/12}$. The other three numbers sum to $-\check\pi_i$, so their squares sum to at least $\tfrac13\check\pi_i^2$; hence $\check{\mathsf A}_2\ge\tfrac43\check\pi_i^2$, that is $\check\pi_i\le3t$. Therefore $(\check\pi_i+t)^2(\check\pi_i-3t)\le0$, which expands to $\check\pi_i^3-t\check\pi_i^2-5t^2\check\pi_i-3t^3\le0$. Summing over $i$: $\check{\mathsf A}_3\le t\check{\mathsf A}_2+12t^3=\check{\mathsf A}_2^{3/2}/\sqrt3$. The same holds for $-\check\pi_i$. Equality requires every $\check\pi_i\in\{-t,3t\}$. ∎

*Step 5: reduction to two variables.* Let $\check w=\check{\mathsf A}_3/\check{\mathsf A}_2$. By Lemma 1 and $\mathcal P_4>0$, $\mathcal P_4\check{\mathsf A}_4\ge\mathcal P_4(\tfrac14\check{\mathsf A}_2^2+\check w^2\check{\mathsf A}_2)$; by Lemma 2, $\check{\mathsf A}_2\ge3\check w^2$, and $\mathcal P_2+\tfrac14\mathcal P_4>0$. So

$$
\frac{\mathcal P}{\check{\mathsf A}_2}\ge\mathcal P_1+\mathcal P_3\check w+\bigl(\mathcal P_2+\tfrac14\mathcal P_4\bigr)\check{\mathsf A}_2+\mathcal P_4\check w^2\ge\mathcal P_1+\mathcal P_3\check w+\bigl(3\mathcal P_2+\tfrac74\mathcal P_4\bigr)\check w^2 .
$$

The right-hand side is a quadratic in $\check w$ with positive leading coefficient. Let

$$
\mathcal P^\sharp=\mathcal P_1\,(12\mathcal P_2+7\mathcal P_4)-\mathcal P_3^2 .
$$

If $\mathcal P^\sharp\ge0$, the discriminant $-\mathcal P^\sharp$ of this quadratic is $\le0$, so it is nonnegative for every real $\check w$ and $\mathcal P\ge0$. ($\mathcal P^\sharp\ge0$ itself implies $\mathcal P_1\ge0$; this step does not use $\hat\pi_i\ge0$.)

*Step 6: a factor.* $\mathcal P^\sharp=\varepsilon^3\mathcal P^\sharp_0$, where $\mathcal P^\sharp_0$ is a polynomial in $c$ and $\mathsf z$ with integer coefficients, of degree twenty-one in $c$ and eight in $\mathsf z$ (exact computation). It is defined by the formula above from $\mathcal P_1,\dots,\mathcal P_4$ of step 4, from which the reader can recompute it.

*Step 7: certificate (computer-assisted proof).* Expand $\mathcal P^\sharp_0$ in powers of $\mathsf z$; the coefficients of $\mathsf z^0$ to $\mathsf z^8$ are polynomials in $c$ with integer coefficients (exact computation). (a) The coefficient of $\mathsf z^8$ is $64c^8\ell_\sharp(c)$. It comes only from the $\mathsf z^5$ term of $\mathcal P_1$, the $\mathsf z^3$ term of $\mathcal P_0$ and the $\mathsf z^4$ term of $\mathcal P_3$; with $12\mathcal P_2+7\mathcal P_4=16\varepsilon^2(8c^3+7c^2+6c+3)\mathcal P_0$ from the next section and the coefficient $c^4(3c+1)^2$ of $\mathsf z^3$ in $\mathcal P_0$, the reader can check $4\ell_\sharp(c)=(8c^3+7c^2+6c+3)(3c+1)^2(48c^7+168c^6+93c^5+115c^4+58c^3+22c^2+9c-1)-(1-c)(24c^6+72c^5+67c^4+32c^3-2c^2-1)^2$. The coefficients of $\ell_\sharp$ change sign only once, so by Descartes' rule of signs it has exactly one positive root $c_\sharp$; since $\ell_\sharp(0)=-1$, one has $\ell_\sharp(c)<0$ for $0\le c<c_\sharp$ and $\ell_\sharp(c)>0$ for $c>c_\sharp$. Moreover $\ell_\sharp(\tfrac{969513663}{10^{10}})<0<\ell_\sharp(\tfrac{969513664}{10^{10}})$ (exact computation), so $\tfrac{969513663}{10^{10}}<c_\sharp<\tfrac{969513664}{10^{10}}$. (b) The coefficients of $\mathsf z^0,\dots,\mathsf z^7$ are, in order, $c^4,c^2,1,c^2,c^4,c^4,c^6,c^8$ times a polynomial whose Bernstein coefficients on $[0,1]$ (exact rationals) are all positive, so they are all positive for $0<c\le1$. (c) For $c\in[0,1]$ and $\mathsf z\in[4,250]$: on the five boxes $c\in[0,\tfrac1{16}],[\tfrac1{16},\tfrac18],[\tfrac18,\tfrac14],[\tfrac14,\tfrac12],[\tfrac12,1]$ the two-variable Bernstein coefficients of $\mathcal P^\sharp_0$ (exact rationals) are all positive, so $\mathcal P^\sharp_0>0$. For $c\ge c_\sharp$, by (a) and (b) all nine coefficients are nonnegative, so $\mathcal P^\sharp_0\ge0$ for all $\mathsf z\ge0$; for $\mathsf z_0\le250$ use (c). In both cases $\mathcal P^\sharp\ge0$; by step 5, $\mathcal P\ge0$; by steps 3 and 4, $\mathfrak z(\rho_1)\ge\mathsf z_2^\flat$; and by step 1, $\mathsf z_2\ge\mathsf z_2^\flat$. ∎

Theorem W compares two beats of one history, while Theorem E compares different histories; neither implies the other. For $\mathsf z_0=4$ one has $\mathsf z_2^\flat=4$, and the bound $\mathsf z_2\ge4$ of Theorem E also follows from Theorem W.

## Outside the range

The two estimates of step 5 can be equalities at the same time. **Lemma 3 (the reduction is attained on a family; manual derivation).** On $(\check\pi_i)=(\tfrac32\check w,-\tfrac12\check w,-\tfrac12\check w,-\tfrac12\check w)$ one has $\check{\mathsf A}_2=3\check w^2$ and $\check{\mathsf A}_3=3\check w^3$, Lemmas 1 and 2 hold with equality, and

$$
\mathcal P=3\check w^2\Bigl[\mathcal P_1+\mathcal P_3\check w+\bigl(3\mathcal P_2+\tfrac74\mathcal P_4\bigr)\check w^2\Bigr].
$$

*Proof.* Substitute; the equality cases of both lemmas contain this family. ∎ The bracket attains its minimum $\mathcal P^\sharp/(12\mathcal P_2+7\mathcal P_4)$ at $\check w^*=-\mathcal P_3/(6\mathcal P_2+\tfrac72\mathcal P_4)$. The weights $\hat\pi_i=\tfrac14\mathsf z+\check\pi_i$ of this family are nonnegative if and only if $-\tfrac16\mathsf z\le\check w\le\tfrac12\mathsf z$; call $\check w^*$ feasible when it lies in this interval. Hence: if $\mathcal P^\sharp(c,\mathsf z_0)<0$ and $\check w^*$ is feasible, then the history whose first beat has weights $\hat\pi=\tfrac14\mathsf z_0+(\tfrac32\check w^*,-\tfrac12\check w^*,-\tfrac12\check w^*,-\tfrac12\check w^*)$ with the second share in one cell, and whose second beat takes the cells of Lemma 20, has $\mathsf z_2<\mathsf z_2^\flat$ (if $\check w^*=0$, take a nonzero $\check w$ near $0$ instead). At pairs $(c,\mathsf z_0)$ where $\check w^*$ is feasible, the conclusion $\mathsf z_2\ge\mathsf z_2^\flat$ holds for all cells of the two beats if and only if $\mathcal P^\sharp(c,\mathsf z_0)\ge0$.

**Theorem E′ (the two-beat threshold; manual derivation, using the certificate of step 7 of Theorem E and the feasibility certificate below, both computer-assisted proofs).** Let $0<c<1$ and $\mathsf z_0\ge4$.

- For $c\ge c_\sharp$, $\mathsf z_2\ge\mathsf z_2^\flat$ holds for all cells of the two beats (Theorem E).
- For $0<c<c_\sharp$, $\mathcal P^\sharp_0(c,\cdot)$ has exactly one zero on $\mathsf z>0$, denoted $\mathsf z_\sharp(c)$, and $\mathsf z_\sharp(c)>250$. For $\mathsf z_0\le\mathsf z_\sharp(c)$, $\mathsf z_2\ge\mathsf z_2^\flat$ holds for all cells of the two beats; for $\mathsf z_0>\mathsf z_\sharp(c)$, the history of the previous paragraph (at the first beat the weights of the family of Lemma 3 at $\check w^*$ with the second share in one cell, at the second beat the cells of Lemma 20) gives $\mathsf z_2<\mathsf z_2^\flat$.

So for every $0<c<c_\sharp$ there are exact counterexamples once $\mathsf z_0$ is large enough; and for all $0<c<1$ and $\mathsf z_0\ge4$, $\mathsf z_2\ge\mathsf z_2^\flat$ holds for all cells of the two beats if and only if $\mathcal P^\sharp_0(c,\mathsf z_0)\ge0$.

*Proof.* The first item is Theorem E. Let $0<c<c_\sharp$. By (a) and (b) of step 7, when $\mathcal P^\sharp_0$ is expanded in powers of $\mathsf z$, the coefficients of $\mathsf z^0$ to $\mathsf z^7$ are positive and the coefficient of $\mathsf z^8$ is $64c^8\ell_\sharp(c)<0$. The coefficients change sign only once, so by Descartes' rule of signs $\mathcal P^\sharp_0(c,\cdot)$ has exactly one positive zero $\mathsf z_\sharp(c)$; its value at $\mathsf z=0$ is the coefficient of $\mathsf z^0$, which is positive, so it is positive for $0\le\mathsf z<\mathsf z_\sharp(c)$ and negative for $\mathsf z>\mathsf z_\sharp(c)$. By (c) of step 7 it is positive for $4\le\mathsf z\le250$, so $\mathsf z_\sharp(c)>250$. For $\mathsf z_0\le\mathsf z_\sharp(c)$ one has $\mathcal P^\sharp\ge0$, and steps 1 to 6 of Theorem E give the conclusion. For $\mathsf z_0>\mathsf z_\sharp(c)$ one has $\mathcal P^\sharp<0$, and by the previous paragraph it remains to show that $\check w^*$ is feasible. From $\mathcal P_2,\mathcal P_4$ of step 4 and $24(7c^4-2c^3+2c+1)+56c^2(1-c)(3c+1)=8(8c^3+7c^2+6c+3)$,

$$
6\mathcal P_2+\tfrac72\mathcal P_4=8\varepsilon^2(8c^3+7c^2+6c+3)\,\mathcal P_0 ,\qquad 12\mathcal P_2+7\mathcal P_4=16\varepsilon^2(8c^3+7c^2+6c+3)\,\mathcal P_0 ,
$$

so $6\mathcal P_2+\tfrac72\mathcal P_4>0$, and $\check w^*\le\tfrac12\mathsf z_0$ and $\check w^*\ge-\tfrac16\mathsf z_0$ are equivalent, respectively, to the following at $\mathsf z=\mathsf z_0$:

$$
\mathsf z\,(8c^3+7c^2+6c+3)\,\mathcal P_0+\frac{\mathcal P_3}{4\varepsilon^2}\ge0,\qquad \mathsf z\,(8c^3+7c^2+6c+3)\,\mathcal P_0-\frac{3\mathcal P_3}{4\varepsilon^2}\ge0 .
$$

Both left-hand sides are polynomials in $c$ and $\mathsf z$ with integer coefficients ($\mathcal P_3/(4\varepsilon^2)$ is $c^2$ times the expression for $\mathcal P_3/(4c^2\varepsilon^2)$ in step 4). Expanded in powers of $\mathsf z-4$, every coefficient has nonnegative Bernstein coefficients (exact rationals) on $c\in[0,\tfrac{969513664}{10^{10}}]$, and those of the coefficient of $(\mathsf z-4)^0$ are positive (computer-assisted proof). So for $0<c\le c_\sharp$ and $\mathsf z\ge4$ both inequalities are strict, and $-\tfrac16\mathsf z_0<\check w^*<\tfrac12\mathsf z_0$. ∎

**Example 1 (exact computation).** $c=\tfrac1{20}$, $\mathsf z_0=1000$, weights $\hat\pi=(255,245,250,250\mid1,0,0,0)$ at the first beat, and the cells of Lemma 20 at the second beat:

$$
\mathsf z_2-\mathsf z_2^\flat=-\frac{155263950196416525}{92940997654076}\approx-1670.5647035800600024,
$$

with $\mathsf z_2^\flat\approx29790243.1454636425$. Here $\check{\mathsf A}_3=0$, and the negative sign comes from $\mathcal P_1<0$. Running the two beats with $8\times8$ matrices at fifty digits gives the same difference.

**Five points on the family of Lemma 3 (exact computation).** At the five points below $\mathcal P_1>0>\mathcal P^\sharp$ and $\check w^*$ is rational and feasible; the differences are computed for the history above in exact rationals (only the first decimals are listed).

| $c$ | $\mathsf z_0$ | $\check w^*$ | $\mathsf z_2-\mathsf z_2^\flat$ |
| --- | --- | --- | --- |
| $\tfrac3{50}$ | $300$ | $27.19$ | $-11539.169065$ |
| $\tfrac3{50}$ | $285$ | $25.46$ | $-2791.192947$ |
| $\tfrac1{20}$ | $310$ | $28.70$ | $-18707.465384$ |
| $\tfrac9{100}$ | $700$ | $57.76$ | $-1034.995154$ |
| $\tfrac{19}{200}$ | $2500$ | $203.30$ | $-1607.517895$ |

The shape of the threshold $\mathsf z_\sharp(c)$. The coefficients of $\mathsf z^0$ to $\mathsf z^7$ are positive, so $\mathcal P^\sharp_0$ exceeds the sum of its $\mathsf z^2$ and $\mathsf z^8$ terms alone, and also the sum of its $\mathsf z^7$ and $\mathsf z^8$ terms alone. The coefficient of $\mathsf z^2$ is $24576$ at $c=0$, the coefficient of $\mathsf z^7$ is positive at $c_\sharp$, and the coefficient of $\mathsf z^8$ tends to zero both as $c\to0$ and as $c\to c_\sharp$; hence $\mathsf z_\sharp(c)\to\infty$ as $c\to0$ and as $c\to c_\sharp$ (manual derivation). The rest is `NUM`: the least value of $\mathsf z_\sharp(c)$ is about $279.41$, at $c\approx0.0622$ (solving for $\mathsf z_0$; on a grid with steps $10^{-4}$ in $c$ and $0.1$ in $\mathsf z_0$ the first negative value is at $\mathsf z_0=279.5$, for $c$ from $0.0615$ to $0.063$); for instance $\mathsf z_\sharp(\tfrac1{100})\approx1578.13$, $\mathsf z_\sharp(\tfrac1{20})\approx299.11$ and $\mathsf z_\sharp(\tfrac{19}{200})\approx1819.35$. So for $c<c_\sharp$ the range $\mathsf z_0\le250$ of Theorem E is not far from the least value of the threshold (about $279.41$).

## More beats

The first five paragraphs and the first table of this section are `NUM`; Lemmas 4 and 5, Propositions 3 and 4, Corollaries 2 and 3 and the two comparisons right after Corollaries 2 and 3, which follow them, are manual derivations; the last two paragraphs are `NUM` again. The search takes gradients with respect to the initial state and the cells of every beat and runs local descent from structured starting points, comparing $\mathsf z_n$ with $\mathsf z_n^\flat$. Parameters: $c\in\{0.05,0.1,0.2,0.3,0.4,0.45,0.5,0.6,0.7,0.8,0.9,0.97\}$ and $\mathsf z_0\in\{4,\ 4+10^{-6},\ 4.001,\ 4.05,\ 4.5,\ 6,\ 20\}$; in the reduced model (the cells of the second share always contain the direction of $\Pi_2v$) $n=2,\dots,12$, $924$ cases; in the full eight-dimensional model $n\in\{2,3,4,5,6,8,10,12\}$, $672$ cases; about $8.7\times10^4$ starting points in all. The two models fail at the same places.

From the third beat on, $\mathsf z_n\ge\mathsf z_n^\flat$ no longer holds in general. The table comes from a separate search: for each $c$ and each $n\in\{2,3,4,5,6,8,10,12\}$ (for $c=0.45$ also $n=14,16$), seven bisection steps in $\log(\mathsf z_0-4)$ over $4<\mathsf z_0\le40$, each step a full search as above, with a relative difference below $-10^{-8}$ counted as a violation. For each $c$ the table lists, among the bisection results for the various $n$, the one with the smallest $\mathsf z_n^\flat$: its $\mathsf z_0$, $n$, $\mathsf z_n^\flat$ and relative difference (the $\mathsf z_n$ and $\mathsf z_n^\flat$ at the violations are also checked with $8\times8$ matrices at fifty digits). The $\mathsf z_0$ in the table is not the smallest initial ratio at which a violation was found: for larger $n$ the bisection ends closer to $4$, where $\mathsf z_n^\flat$ is also larger (for instance at $c=0.05$, $n=12$ the initial ratio is about $4.055$ and $\mathsf z_{12}^\flat\approx9\times10^{24}$). If, for fixed $c$ and $n$, violations also occur at larger initial ratios, the $\mathsf z_n^\flat$ in the table is an upper bound on the ratio of the weights at which violations start. The search is local, and the true smallest place of failure may be lower.

| $c$ | $\mathsf z_0$ | $n$ | $\mathsf z_n^\flat$ | $\mathsf z_n/\mathsf z_n^\flat-1$ |
| --- | --- | --- | --- | --- |
| $0.05$ | $29.94$ | $3$ | $2.67\times10^7$ | $-1.2\times10^{-3}$ |
| $0.1$ | $18.61$ | $3$ | $3.54\times10^5$ | $-2.6\times10^{-4}$ |
| $0.2$ | $14.528$ | $3$ | $6.79\times10^3$ | $-1.9\times10^{-3}$ |
| $0.3$ | $7.937$ | $4$ | $1.08\times10^3$ | $-9.8\times10^{-4}$ |
| $0.4$ | $4.3368$ | $8$ | $328$ | $-9.7\times10^{-4}$ |
| $0.45$ | $4.14838$ | $12$ | $381$ | $-2.9\times10^{-6}$ |

No violation is found for $c\ge0.5$ ($n\le16$, $\mathsf z_0\le1000$). Violations can be small: at $c=0.2$, $\mathsf z_0=8$, $n=4$, rotating only the cells of the third beat away from the cells of Lemma 20 by an angle $0.05$ gives $\mathsf z_4=27238.711140\ldots$, below $\mathsf z_4^\flat=27242.805088\ldots$; at $c=0.45$, $\mathsf z_0=8$, $n=21$, rotating the twentieth beat by $0.03$ gives a relative difference of $-5.4\times10^{-5}$. The paragraph after "Near tying orbits, and an adversary that does not take the minimum at every beat" in Section 7 of J.5.16 has an example of the same kind.

In the same searches, three weaker comparisons have no counterexample. (a) Truncation: $\mathsf z_k\ge\min(\mathsf z_k^\flat,19)$ for every $k\le n$ ($324$ cases in the reduced model with $\mathsf z_0\in\{4,4+10^{-6},4.001,4.05,4.5,6,10,15,18.9\}$ and $n\in\{4,12,16\}$; $108$ cases in the full model with $n=8$). (b) A ratio of the weights that is nondecreasing from beat to beat (reduced model, $216$ cases). (c) $\mathsf z_n\ge4$ when $\mathsf z_0=4$. These are local searches, not proofs.

Interpretation. At all violations found, $\mathsf z_n^\flat$ is at least about $328$ and $\mathsf z_n$ differs from it by a relative amount of at most about $2\times10^{-3}$, so both are far above the $r_Q(c)$ of item 3 of Result 8 of J.5 ($r_Q(c)<5.5$ for $c\le0.45$; above it the first share wins against any eight cells split by share); hence they do not affect questions of whether a share wins; but they show that from the third beat on a proof cannot compare with $\mathsf z_n^\flat$ alone, at most with a truncated quantity as in (a). Section 6 gives a mechanism consistent with this: cells that flatten only the direction $\mathbf e$ of the cross-sheet block, without equalising all diagonal entries of the first-share block, keep the tensor component of the perturbation. Whether the violating histories found follow this route has not been checked.

Comparison (b) can be proved at the first two beats and on a class of histories, and with a rate. By Corollary 1, for $0<c\le\tfrac12$ it suffices to prove that the reachable half-beat states satisfy the sign condition. The first two beats use the central moments of the weights in the cells of the first beat ($\hat\pi_i,\check\pi_i,\check{\mathsf A}_m$ of Section 3).

**Lemma 4 (two moment inequalities for nonnegative weights; manual derivation).** Let $\hat\pi_1,\dots,\hat\pi_4\ge0$ with sum $\mathsf z$, $\check\pi_i=\hat\pi_i-\tfrac14\mathsf z$ and $\check{\mathsf A}_m=\sum_{i\le4}\check\pi_i^m$. Then

$$
\check{\mathsf A}_3\ge-\tfrac14\mathsf z\,\check{\mathsf A}_2,\qquad \check{\mathsf A}_4\ge\tfrac14\check{\mathsf A}_2^2 .
$$

*Proof.* $\sum_{i\le4}\hat\pi_i\check\pi_i^2\ge0$; substituting $\hat\pi_i=\tfrac14\mathsf z+\check\pi_i$ turns it into $\tfrac14\mathsf z\check{\mathsf A}_2+\check{\mathsf A}_3\ge0$. The second is the Cauchy inequality for four terms, $\bigl(\sum\check\pi_i^2\bigr)^2\le4\sum\check\pi_i^4$ (it can also be read off from Lemma 1). ∎

The first uses that the weights are nonnegative; Lemma 2 does not.

**Lemma 5 ($Q$ at the second beat of the reduced model; manual derivation, coefficients also checked by symbolic computation).** Let $0<c<1$, let the weights of the first beat $\hat\pi_1,\dots,\hat\pi_4\ge0$ have sum $\mathsf z\ge4$, and let the second share occupy a single cell of the first beat ($\hat{\mathsf D}_2=\hat{\mathsf D}_3=\hat{\mathsf D}_4=1$). Let $\mathcal K$ be the value of $\operatorname{Tr}\tilde A_1^2-\tfrac14(\operatorname{Tr}\tilde A_1)^2-3\lVert\tilde B_1\rVert_F^2$ from step 2 of Section 3 in this case, that is, $Q(\rho_1)/\gamma_2^4$. Then

$$
\mathcal K=\mathcal K_0+\mathcal K_1\check{\mathsf A}_2+\mathcal K_2\check{\mathsf A}_2^2+\mathcal K_3\check{\mathsf A}_3+\mathcal K_4\check{\mathsf A}_4 ,
$$

$$
\begin{aligned}
\mathcal K_0&=\tfrac3{16}c^2\mathsf z(\mathsf z-4)\bigl(c^2\mathsf z^2-c^2\mathsf z+2c\mathsf z^2+6c\mathsf z+\mathsf z^2+3\mathsf z+4\bigr),\qquad \mathcal K_2=\tfrac14\varepsilon^2(7c^2-2c-1),\\
\mathcal K_1&=\tfrac14\varepsilon\bigl(3c^3\mathsf z^2-7c^3\mathsf z+7c^2\mathsf z^2-5c^2\mathsf z-24c^2+c\mathsf z^2+\mathsf z^2\bigr),\qquad \mathcal K_3=\varepsilon^2\bigl((1+c)^2\mathsf z-c^2\bigr),\qquad \mathcal K_4=\varepsilon^3(1+3c),
\end{aligned}
$$

and

$$
\mathcal K\ \ge\ \mathcal K_0+\varepsilon c^2(\mathsf z-2)\bigl((c+2)\mathsf z+3\bigr)\check{\mathsf A}_2+\varepsilon^2c^2\check{\mathsf A}_2^2\ \ge\ \mathcal K_0\ \ge\ 0 ,
$$

with $\mathcal K=0$ if and only if $\mathsf z=4$ and $\check{\mathsf A}_2=0$. *Proof.* Put $\hat{\mathsf D}_2=\hat{\mathsf D}_3=1$ in the formulas of step 2 ($\operatorname{Tr}\tilde A_1$ and $\operatorname{Tr}\tilde A_1^2$ do not involve $\hat{\mathsf D}_m$), and use $\sum_{i\le4}\check\pi_i=0$ to write

$$
\hat{\mathsf A}_2=\tfrac14\mathsf z^2+\check{\mathsf A}_2,\qquad \hat{\mathsf A}_3=\tfrac1{16}\mathsf z^3+\tfrac34\mathsf z\check{\mathsf A}_2+\check{\mathsf A}_3,\qquad \hat{\mathsf A}_4=\tfrac1{64}\mathsf z^4+\tfrac38\mathsf z^2\check{\mathsf A}_2+\mathsf z\check{\mathsf A}_3+\check{\mathsf A}_4 ,
$$

and expanding gives the first formula (all product terms other than $\check{\mathsf A}_2^2$ cancel). $\mathcal K_3>0$ (since $\mathsf z\ge4>c^2/(1+c)^2$) and $\mathcal K_4>0$, so by Lemma 4, $\mathcal K_3\check{\mathsf A}_3\ge-\tfrac14\mathsf z\mathcal K_3\check{\mathsf A}_2$ and $\mathcal K_4\check{\mathsf A}_4\ge\tfrac14\mathcal K_4\check{\mathsf A}_2^2$. Together with

$$
\mathcal K_2+\tfrac14\mathcal K_4=\varepsilon^2c^2,\qquad \mathcal K_1-\tfrac14\mathsf z\,\mathcal K_3=\varepsilon c^2(\mathsf z-2)\bigl((c+2)\mathsf z+3\bigr)
$$

(the first because $7c^2-2c-1+(1-c)(1+3c)=4c^2$; the second by expansion), this is the second formula. For $\mathsf z\ge4$, $\mathcal K_0\ge0$, the coefficient of the middle term is positive and $\check{\mathsf A}_2\ge0$, so the last two inequalities hold; $\mathcal K_0=0$ if and only if $\mathsf z=4$, the two middle terms vanish if and only if $\check{\mathsf A}_2=0$, and when $\check{\mathsf A}_2=0$ all four $\check\pi_i$ vanish and $\mathcal K=\mathcal K_0$. ∎

**Proposition 3 (the sign condition at the first two beats; manual derivation, coefficients also checked by symbolic computation).** In the full eight-dimensional model let $0<c<1$, let the pure initial state satisfy $\gamma_1\ge4\gamma_2>0$, and let the cells of each of the first two beats be any eight cells split by share (both shares arbitrary, possibly different at the two beats). Let $\hat\pi_i,\check{\mathsf A}_2,\hat{\mathsf D}_2$ be taken from the cells of the first beat (as in Section 3), and $\mathsf z_0=\gamma_1/\gamma_2$. Then

$$
\frac{Q(\mathsf S_0)}{(\operatorname{Tr}D_{\mathsf S_0})^2}+4\breve s(\mathsf S_0)=\tfrac34c^2\mathsf z_0(\mathsf z_0-4)+(1-c^2)\check{\mathsf A}_2+4(1-c^2)(1-\hat{\mathsf D}_2)\ \ge\ \tfrac34c^2\mathsf z_0(\mathsf z_0-4)\ \ge\ 0 ,
$$

$$
\frac{Q(\mathsf S_1)}{(\operatorname{Tr}D_{\mathsf S_1})^2}+4\breve s(\mathsf S_1)\ \ge\ \frac{c^2\gamma_2^4}{(\operatorname{Tr}D_1)^2}\,\mathcal K\ \ge\ 0 ,
$$

where $\mathcal K$ is the value of Lemma 5 at $\mathsf z=\mathsf z_0$ and the $\hat\pi_1,\dots,\hat\pi_4$ of the first beat. The first inequality is an equality if and only if the cells of the first beat make the four weights of the first share equal and the second share occupy a single cell, that is, for the cells of Lemma 20.

*Proof.* First beat. Take $v$ a unit vector. In the cells of the first beat the entries of $\mathsf S_0$ are $c\langle\mathbf f_i,v\rangle\langle\mathbf f_j,v\rangle$, with $\varepsilon\pi_i$ added on the diagonal. So $\operatorname{Tr}D_{\mathsf S_0}=\gamma_2$ and

$$
\lVert A_{\mathsf S_0}\rVert_F^2=c^2\gamma_1^2+(2c\varepsilon+\varepsilon^2)\mathsf A_2,\qquad \lVert B_{\mathsf S_0}\rVert_F^2=c^2\gamma_1\gamma_2,\qquad \lVert D_{\mathsf S_0}\rVert_F^2=c^2\gamma_2^2+(2c\varepsilon+\varepsilon^2)\mathsf D_2 .
$$

Divide by $\gamma_2^2$ and use $2c\varepsilon+\varepsilon^2=1-c^2$ and $\hat{\mathsf A}_2=\tfrac14\mathsf z_0^2+\check{\mathsf A}_2$: $\lVert(A_{\mathsf S_0})_0\rVert_F^2/\gamma_2^2=c^2\mathsf z_0^2+(1-c^2)\hat{\mathsf A}_2-\tfrac14\mathsf z_0^2$, $\breve u(\mathsf S_0)=c^2\mathsf z_0$ and $\breve s(\mathsf S_0)=(1-c^2)(1-\hat{\mathsf D}_2)$. Substituting into the definition of $Q$ and using $c^2\mathsf z_0^2-3c^2\mathsf z_0-\tfrac14c^2\mathsf z_0^2=\tfrac34c^2\mathsf z_0(\mathsf z_0-4)$ gives the identity. The inequality comes from $\check{\mathsf A}_2\ge0$ and $\hat{\mathsf D}_2\le1$ (the four $\hat\pi_i$ of the second share are nonnegative with sum $1$), and the case of equality is read off from these.

Second beat. $\mathsf S_1=c\rho_1+\varepsilon\operatorname{diag}\rho_1$ and $\operatorname{Tr}D_{\mathsf S_1}=\operatorname{Tr}D_1$. By the formula for the sign condition minimised over the cells in Section 2 (with $\rho=\rho_1$) and $\breve s(\rho_1)\ge0$, the left side is at least $c^2Q(\rho_1)/(\operatorname{Tr}D_1)^2$. By definition $Q(\rho_1)/\gamma_2^4=\operatorname{Tr}\tilde A_1^2-\tfrac14(\operatorname{Tr}\tilde A_1)^2-3\lVert\tilde B_1\rVert_F^2$. In the formulas of step 2 of Section 3, the coefficient of $\hat{\mathsf D}_2$ in $\lVert\tilde B_1\rVert_F^2$ is $2c^2\varepsilon\bigl(\varepsilon\hat{\mathsf A}_2+c\mathsf z_0(1+\mathsf z_0)\bigr)\ge0$, the coefficient of $\hat{\mathsf D}_3$ is $c^2\varepsilon^2\mathsf z_0\ge0$, and the other two terms do not involve $\hat{\mathsf D}_m$; moreover $\hat{\mathsf D}_m\le1$ (step 3). So $Q(\rho_1)/\gamma_2^4\ge\mathcal K$, and Lemma 5 applies. ∎

**Corollary 2 (a rate over the first two beats; manual derivation).** Let $0<c\le\tfrac12$ and let the pure initial state satisfy $\gamma_1\ge4\gamma_2>0$. For any two sets of eight cells split by share (in the full eight-dimensional model),

$$
\mathsf z_1-4\ \ge\ \breve m\,(\mathsf z_0-4),\qquad \mathsf z_2-4\ \ge\ \breve m\,(\mathsf z_1-4)\ \ge\ \breve m^2(\mathsf z_0-4),\qquad \breve m=\frac2{1+4c^2}\ge1 .
$$

*Proof.* $\mathsf z(\mathsf S_0)=\mathsf z_0\ge4$, so by the first formula of Proposition 3 and Corollary 1, $\mathsf z_1-4=\mathsf z(\mathsf S_0^2)-4\ge\breve m(\mathsf z_0-4)$. Hence $\mathsf z(\mathsf S_1)=\mathsf z_1\ge4$, and by the second formula of Proposition 3 and Corollary 1, $\mathsf z_2-4\ge\breve m(\mathsf z_1-4)\ge\breve m^2(\mathsf z_0-4)$. ∎

The relation to Theorems W and E. For $0<c\le\tfrac12$, Corollary 2 implies $\mathsf z_2\ge\mathsf z_1\ge\mathsf z_0$ of Theorem W ($\breve m\ge1$) and adds a rate; for $c>\tfrac12$ the results of this page do not imply Theorem W. Corollary 2 holds for every $\mathsf z_0\ge4$, including the counterexamples of Theorem E′, for instance the history of Example 1 ($c=\tfrac1{20}$, $\mathsf z_0=1000$). Conversely, it does not imply Theorem E: for $\mathsf z_0>4$, when the first beat takes the cells of Lemma 20 the first formula of Proposition 3 is an equality and the numerator of Fact 1 exceeds the $2L+\tfrac14L^2$ used in the proof of Corollary 1 by $\tfrac34c^2\mathsf z_0(\mathsf z_0-4)>0$, so $\mathsf z_1^\flat-4>\breve m(\mathsf z_0-4)$ and $\mathsf z_2^\flat-4\ge\breve m(\mathsf z_1^\flat-4)>\breve m^2(\mathsf z_0-4)$: the lower bound of Corollary 2 is strictly below $\mathsf z_2^\flat-4$.

In the reduced model there is also a class of histories on which the sign condition holds at every beat.

**Proposition 4 (a forward invariant class; manual derivation, recursion also checked by symbolic computation).** Reduced model: the pure initial state $v$ satisfies $\gamma_1\ge4\gamma_2>0$, and at every beat the four cells of the second share contain the direction of $\Pi_2v$. Let the four cells of the first share at every beat be of one of two kinds: (i) they make the direction of $\Pi_1v$ equal in magnitude on the four cells, that is, $\langle\mathbf f_k,\Pi_1v\rangle^2=\tfrac14\lvert\Pi_1v\rvert^2$ ($k\le4$); (ii) they contain the direction of $\Pi_1v$. The two kinds may be mixed arbitrarily from beat to beat, and the four cells of one kind may also change from beat to beat. Normalise each $\mathsf S_n$ by $\operatorname{Tr}D_{\mathsf S_n}=1$ and write it with $Y,\boldsymbol\beta,w,\breve x,\mathbf e,T_{\mathbf e}$ of Section 6. Then for every $n\ge0$, $\mathbf e=\Pi_1v/\lvert\Pi_1v\rvert$, $D_{\mathsf S_n}$ has rank one, and

$$
Y=w\,\Pi_1+\breve y\,T_{\mathbf e},\qquad \boldsymbol\beta=2\breve x\,\mathbf e,\qquad w\ge1,\qquad 0<\breve x\le\breve y ,
$$

that is, the $R=(\breve y-\breve x)T_{\mathbf e}$ of Section 6 has only the scalar component $\breve q=3(\breve y-\breve x)\ge0$. Hence $\breve s(\mathsf S_n)=0$ and

$$
Q(\mathsf S_n)=12(\breve y^2-\breve x^2)\ \ge\ 0 ,
$$

so the sign condition holds at every beat. From one beat to the next (quantities at the next beat carry a prime),

$$
w'=\frac{w^2+3\breve y^2+\breve x^2}{1+4\breve x^2},\qquad \breve x'=\frac{c\,\breve x\,(w+3\breve y+1)}{1+4\breve x^2},\qquad \breve y'=\frac{c\,(2w\breve y+2\breve y^2+\breve x^2)}{1+4\breve x^2}\ \text{(i)},\qquad \breve y'=\frac{2w\breve y+2\breve y^2+\breve x^2}{1+4\breve x^2}\ \text{(ii)} ,
$$

where (i) and (ii) refer to the kind of the four cells of the first share at the next beat. If the first beat is of kind (i), then $w=\tfrac14\mathsf z_0$, $\breve y=\tfrac14c\mathsf z_0$ and $\breve x=\tfrac12c\sqrt{\mathsf z_0}$; if it is of kind (ii), then $w=\breve y=\tfrac14\mathsf z_0$ and $\breve x=\tfrac12c\sqrt{\mathsf z_0}$.

*Proof.* Write $\mathbf e=\Pi_1v/\lvert\Pi_1v\rvert$ and $\mathbf u=\Pi_2v/\lvert\Pi_2v\rvert$. The algebra needed is $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$, $T_{\mathbf e}\mathbf e=3\mathbf e$ and $\mathbf e\mathbf e^{\!\top}=\tfrac14(T_{\mathbf e}+\Pi_1)$; in four cells of kind (i), $\operatorname{diag}T_{\mathbf e}=\sum_k(4\langle\mathbf f_k,\mathbf e\rangle^2-1)\mathbf f_k\mathbf f_k^{\!\top}=0$; in four cells of kind (ii), $T_{\mathbf e}$ is diagonal and $\operatorname{diag}T_{\mathbf e}=T_{\mathbf e}$; in both kinds $\operatorname{diag}\Pi_1=\Pi_1$; and the four cells of the second share contain $\mathbf u$, so $\operatorname{diag}(\mathbf u\mathbf u^{\!\top})=\mathbf u\mathbf u^{\!\top}$.

Start. The second-share block of $\mathsf S_0/\gamma_2$ is $\mathbf u\mathbf u^{\!\top}$, its cross-sheet block is $c\sqrt{\mathsf z_0}\,\mathbf e\mathbf u^{\!\top}$, and its first-share block is $c\,\mathsf z_0\mathbf e\mathbf e^{\!\top}+\varepsilon\mathsf z_0\operatorname{diag}(\mathbf e\mathbf e^{\!\top})$; substituting $\mathbf e\mathbf e^{\!\top}=\tfrac14(T_{\mathbf e}+\Pi_1)$ gives the starting values above. $\breve x\le\breve y$ is equivalent to $\mathsf z_0\ge4$ for kind (i) and to $\mathsf z_0\ge4c^2$ for kind (ii).

One beat. Let $\mathsf S=\mathsf S_n$ have the shape above. The first-share block of $\mathsf S^2$ is $Y^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}=(w^2+3\breve y^2+\breve x^2)\Pi_1+(2w\breve y+2\breve y^2+\breve x^2)T_{\mathbf e}$, its cross-sheet block is $(Y+\Pi_1)\boldsymbol\beta\,\mathbf u^{\!\top}=2\breve x(w+3\breve y+1)\,\mathbf e\mathbf u^{\!\top}$, and its second-share block is $(1+4\breve x^2)\mathbf u\mathbf u^{\!\top}$. The $\operatorname{diag}$ of the next beat fixes $\Pi_1$ and $\mathbf u\mathbf u^{\!\top}$, sends $T_{\mathbf e}$ to $0$ (kind (i)) or keeps it (kind (ii)), and sends the cross-sheet block to zero; so in $\mathsf S_{n+1}=c\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2$ the coefficient of $T_{\mathbf e}$ in the first-share block is multiplied by $c$ or by $1$, the cross-sheet block is multiplied by $c$, and the rest is unchanged. Dividing by $1+4\breve x^2$ gives the recursion; the shape, $\mathbf e$ and the rank one are preserved, and $\breve x'>0$.

Inequalities. The $\breve y'$ of kind (ii) is $1/c$ times that of kind (i), so it suffices to prove $\breve x'\le\breve y'$ for kind (i), that is, $\breve x^2-(w+3\breve y+1)\breve x+2w\breve y+2\breve y^2\ge0$. The left side is a convex quadratic function of $\breve x$; at $\breve x=\breve y$ its value is $\breve y(w-1)\ge0$ and its derivative is $-(w+\breve y+1)<0$, so it is decreasing on $[0,\breve y]$ and at least $\breve y(w-1)\ge0$ there. $w'\ge1$: $\operatorname{diag}$ preserves the trace of each share, so $\mathsf z(\mathsf S_{n+1})=\mathsf z(\mathsf S^2)$; in Fact 1, $\mathsf z-4=4(w-1)\ge0$, $Q\ge0$ and $\breve s=0$, so $\mathsf z(\mathsf S^2)\ge4$. Finally $\lVert Y_0\rVert_F^2=\breve y^2\lVert T_{\mathbf e}\rVert_F^2=12\breve y^2$, $\lVert B\rVert_F^2=\lvert\boldsymbol\beta\rvert^2=4\breve x^2$, and the rank one of $D$ gives $\breve s=0$; this gives the formula for $Q$. ∎

**Corollary 3 (manual derivation).** Let $0<c<\tfrac12$, take the reduced model, let the pure initial state satisfy $\gamma_1>4\gamma_2>0$, and let the four cells of the first share at every beat be as in Proposition 4. Then $\mathsf z_n-4\ge\breve m^n(\mathsf z_0-4)$ with $\breve m>1$, so $\mathsf z_n\to\infty$ and the first share wins. *Proof.* By Proposition 4 every $\mathsf S_n$ satisfies the sign condition and $\mathsf z(\mathsf S_n)=\mathsf z_n\ge4$; apply Corollary 1 at every beat. ∎

The relation to published results. The half-beat states of Proposition 4 depend only on the kind of four cells at each beat; the cells themselves do not enter the recursion. So a history using only kind (i), or only kind (ii), has the same half-beat states as a history using one fixed set of eight cells at every beat, and is covered for every $0<c<1$ by Corollary F in Section 7 of J.5.16 (for kind (i), $v$ is equal in magnitude on the four cells of the first share and occupies a single cell of the second; for kind (ii), $v$ occupies a single cell in each share). A history using only kind (i) is also the case of the five-slot family of Section 1 of [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) with signed permutation gates only: the $A=aI_4+bJ_4$ of the five-slot family (in the notation of Section 1 of J.5.13) is $(a+b)\Pi_1+bT_{\mathbf e}$, with $\mathbf e$ the direction equal in magnitude on the first share. Among the three vertex frames of [J.5.17](appendix-j-s05-s17-klein64-extended-family.md#sec-klein64-extended-family), the even frame, which contains $\mathbf e$, also flattens the second share and is not in the reduced model; the three vertex frames of Theorem S in Section 7 of J.5.16 use the same frame for both shares and are mutually unbiased in the second share, so at most one of them contains $\mathbf u$; a history of the reduced model there uses that one frame at every beat and never mixes the two kinds of four cells (a history with one fixed set of eight cells is covered by Corollary F). So what Proposition 4 adds are the histories that mix the two kinds of four cells from beat to beat while the second share always occupies a single cell. All these histories lie in the model of [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell), so for $0<c\le\tfrac9{20}$ their win is already given by the theorem of Section 1 of J.5.23 (computer-assisted proof); what Corollary 3 adds is the win for $\tfrac9{20}<c<\tfrac12$, and a manual proof with the rate $\breve m$ for all $0<c<\tfrac12$. The orbit $\rho_n^\flat$, which takes the cells of Lemma 20 at every beat, is of kind (i) at every beat and so lies in this class.

**The sign condition at more beats (`NUM`).** Both models, $c\in\{0.02,0.05,0.1,0.2,0.3,0.4,0.44,0.45,0.5,0.6,0.7,0.8,0.9,0.95\}$, $\mathsf z_0-4$ from $10^{-9}$ to $996$, at most $35$ beats. A history first follows the cells of Lemma 20 for some beats and then a window of at most five beats, in which the cells of each beat are those of a reference basis times a free rotation: for the first share the reference is the basis equalising the diagonal entries of the first-share block at that beat or its eigenbasis, for the second share the eigenbasis of the second-share block at that beat or a basis spreading it over the four cells. The objective is $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\mathsf z-4)$ or $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\lVert A_0\rVert_F^2/(\operatorname{Tr}D)^2+3\breve u+4\breve s)$ at the last beat of the window, under local hill climbing; candidates with a small margin are recomputed from the matrices at sixty to two hundred digits. No reachable half-beat state violating the sign condition is found; the negative values reported in double precision are all positive at eighty digits. In the reduced model, for the same $\mathsf z_0$ and the same beat, the minimum of $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\mathsf z-4)$ is its value on $\rho_n^\flat$: comparing at $\mathsf z_0-4\in\{10^{-6},\,0.1\}$ and at every beat, the ratio of the two is $1.000000$ for all fourteen values of $c$. Along $\rho_n^\flat$ this value tends to zero, for instance $5.7\times10^{-66}$ at $c=0.02$, $\mathsf z_0-4=10^{-9}$, beat $25$ (the same at one hundred and at two hundred digits), so it has no positive lower bound independent of the history. In the full model the adversary can push it below the reduced value for the same $\mathsf z_0$ and the same beat, down to $0.845$ times it ($c=0.4$), but not below zero.

**Growth for $c\ge\tfrac12$ (`NUM`; the linearisation matrix is a manual derivation).** Here $\breve m\le1$, and through Corollary 1 the sign condition no longer gives growth. Growth near the tying family has to look at $\mathsf z-4$ and $Q$ together: for $c\ge\tfrac49$, $\breve x_n$ tends to $\breve x_+>0$ (Section 6); linearising the recursion of Proposition 4 (kind (i)) at $w=1$, $\breve y=\breve x=\breve x_+$, where the deviation of $\breve x$ does not enter the first-order terms of $\mathsf z-4$ and $Q$ (normalised by $\operatorname{Tr}D=1$), and using $1+4\breve x_+^2=c(2+3\breve x_+)$, gives

$$
\begin{pmatrix}\mathsf z'-4\\ Q'\end{pmatrix}\approx\frac1{1+4\breve x_+^2}\begin{pmatrix}2&1\\ 6c\breve x_+^2&c(2+\breve x_+)\end{pmatrix}\begin{pmatrix}\mathsf z-4\\ Q\end{pmatrix} .
$$

Let $\breve\lambda$ be its leading eigenvalue. The table lists, on reachable states, the minimum of the relative increment per beat $(\mathsf z_{n+1}-4)/(\mathsf z_n-4)-1$ over beats with $\mathsf z_n\le19$ (local hill climbing; the minimising histories recomputed at sixty digits), with the first beat listed separately: at the first beat the minimum is attained as $\mathsf z_0\to4$ in the cells of Lemma 20 and by Fact 3 equals $(1-c^2)/(1+4c^2)$.

| $c$ | $\breve\lambda-1$ | first beat | reduced model, from the second beat | full model, from the second beat |
| --- | --- | --- | --- | --- |
| $0.5$ | $0.5103$ | $0.375$ | $0.4368$ | $0.4347$ |
| $0.6$ | $0.2953$ | $0.2623$ | $0.2866$ | $0.2415$ |
| $0.7$ | $0.1788$ | $0.1723$ | $0.1788$ | $0.1123$ |
| $0.8$ | $0.1015$ | $0.1011$ | $0.1015$ | $0.0490$ |
| $0.9$ | $0.0446$ | $0.0448$ | $0.0436$ | $0.0162$ |
| $0.95$ | $0.0211$ | $0.0211$ | $0.0194$ | $0.00655$ |

In the reduced model the minimum from the second beat on agrees with $\breve\lambda-1$ to the digits listed for $c=0.7,\ 0.8$; for $c=0.9,\ 0.95$ a history leaving the tying family pushes it below $\breve\lambda-1$; for $c=0.5,\ 0.6$ it is attained at the second beat of $\rho_n^\flat$ and is also below $\breve\lambda-1$. In the same model the minimum of $(Q/(\operatorname{Tr}D)^2+4\breve s)/(\mathsf z-4)$ (here $\breve s=0$) agrees for $c\ge0.6$ to five digits with $Q/(\mathsf z-4)=\breve\lambda(1+4\breve x_+^2)-2$ on the leading eigenvector. For $c\ge0.6$ the minimum in the full model is clearly smaller and is attained on a history of the kind described in the paragraph "From the third beat on" of Section 7 of J.5.16: $\mathsf z_0=4+10^{-6}$, the cells of Lemma 20 for a number of beats, then one beat with cells that still make the four components equal in magnitude in the first share and spread the component evenly over four cells in the second, and the cells of Lemma 20 at the beat after that (the spreading beat is the sixth for $c=0.8,\ 0.95$, the eleventh for $c=0.6,\ 0.9$ and the tenth for $c=0.7$). Take $c=0.8$: the spreading at the sixth beat makes $\breve s(\mathsf S_5)$ large while $\mathsf z_5-4$ is still small, so by Fact 1, $\mathsf z_6-4$ comes mainly from $4\breve s(\mathsf S_5)$; here $\mathsf z_6-4\approx0.3348$ and $\breve s(\mathsf S_6)\approx0.0046$. For $c=0.8,\ 0.9,\ 0.95$ the values in the table agree to the digits listed with the values $0.0490$, $0.0162$, $0.00655$ at $n=6$ computed exactly there along the tying orbit, where this quantity is proved positive for every $0<c<1$. So numerically (for the values of $c$ tried, at beats with $\mathsf z_n\le19$, by local search), the ratio of the weights minus $4$ on reachable states is multiplied at every beat by at least a factor greater than $1$ that does not depend on the history; this factor minus $1$ becomes small quickly as $c$ grows ($0.00110$ at $c=0.99$ there in J.5.16), and it is smaller than $\breve\lambda-1$.

## The expansion near the tying orbit

In this section $D_M$ has rank one and $M$ is normalised by $\operatorname{Tr}D_M=1$. By the proof of Fact 4, $M$ lives in a five-dimensional subspace: write $Y=A_M$ (the $4\times4$ block on the first share), $\boldsymbol\beta=B_M\mathbf u$ (with $D_M=\mathbf u\mathbf u^{\!\top}$) and $w=\tfrac14\operatorname{Tr}Y=\tfrac14\mathsf z(M)$, so that $Q(M)=\lVert Y_0\rVert_F^2-3\lvert\boldsymbol\beta\rvert^2$ and $\breve u(M)=\lvert\boldsymbol\beta\rvert^2$. Assume $\boldsymbol\beta\ne0$ and write $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$, $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$, $T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$, $\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$, and

$$
R=Y_0-\breve x\,T_{\mathbf e},\qquad \breve q=\mathbf e^{\!\top}R\,\mathbf e,\qquad \mathbf r=\Pi_{\mathbf e}^\perp R\,\mathbf e,\qquad R_\perp=\Pi_{\mathbf e}^\perp R\,\Pi_{\mathbf e}^\perp+\tfrac13\breve q\,\Pi_{\mathbf e}^\perp .
$$

Then $R$ is traceless and $R=\tfrac13\breve q\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp$: $\breve q$ is the scalar component, $\mathbf r$ the vector component, and $R_\perp$ (a traceless symmetric matrix on the orthogonal complement of $\mathbf e$) the tensor component; $\lVert R\rVert_F^2=\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert_F^2$ and $\lvert R\mathbf e\rvert^2=\breve q^2+\lvert\mathbf r\rvert^2$.

The tying shape is $R=0$, $w=1$: $Y=\Pi_1+\breve xT_{\mathbf e}$ and $\boldsymbol\beta=2\breve x\mathbf e$. Then $Q(M)=\lVert\breve xT_{\mathbf e}\rVert_F^2-12\breve x^2=0$, and the eigenvalues of $M$ are $1-\breve x$ (four times) and $1+4\breve x$. On the tying orbit at the end of Theorem F of J.5.16 ($\mathfrak J=5$), the half-beat state $\mathsf S_n$ has exactly this shape, with

$$
\breve x_n=\frac{c\,\mathfrak M_n}{5+\mathfrak M_n},\qquad \breve x_{n+1}=\frac{c\,\breve x_n(2+3\breve x_n)}{1+4\breve x_n^2},\qquad \breve x_0=c .
$$

*Derivation (manual derivation).* $\rho_n$ is proportional to the identity on five cells plus $\mathfrak M_nvv^{\!\top}$, with $v$ of equal amplitudes on the five cells; on these five cells $\operatorname{diag}\rho_n$ is proportional to $(1+\tfrac15\mathfrak M_n)$ times the identity. So $\mathsf S_n$ is proportional to $(c+\varepsilon+\tfrac15\varepsilon\mathfrak M_n)I+c\mathfrak M_nvv^{\!\top}$; normalising by its entry $1+\tfrac15\mathfrak M_n$ in the cell of the second share gives $\boldsymbol\beta=\tfrac{2c\mathfrak M_n}{5+\mathfrak M_n}\mathbf e$ and $Y=(1-\breve x_n)\Pi_1+4\breve x_n\mathbf e\mathbf e^{\!\top}$. The recursion is the case $R=0$ of Proposition 2; the pure initial state, $\mathfrak M_0=\infty$, gives $\breve x_0=c$, in agreement with the equality $4\breve x_0^2=\breve u(\mathsf S_0)=4c^2$ of Fact 5. ∎

$\breve x_n\to0$ if and only if $c<\tfrac49$ (manual derivation). Let $\breve f(\breve x)=c\breve x(2+3\breve x)/(1+4\breve x^2)$. The inequality $\breve f(\breve x)<\breve x$ is equivalent to $4\breve x^2-3c\breve x+1-2c>0$, whose discriminant $9c^2+32c-16$ is negative for $c<\tfrac49$; then $\breve x_n$ decreases strictly to $0$. For $c\ge\tfrac49$ the nonzero fixed points of $\breve f$ are $\breve x_\pm=\tfrac18\bigl(3c\pm\sqrt{9c^2+32c-16}\bigr)$ (both positive for $\tfrac49\le c<\tfrac12$, while $\breve x_-\le0$ for $c\ge\tfrac12$), and $\breve f(\breve x)<\breve x$ for $\breve x>\breve x_+$; $c\ge\breve x_+$ is equivalent to $16(1-c)^2\ge0$, and $\breve f'(\breve x)$ is proportional to $2+6\breve x-8\breve x^2>0$ for $0\le\breve x<1$, so $\breve x_n$ tends monotonically to $\breve x_+>0$. This agrees with the dividing value $\tfrac49$ at the end of Theorem F of J.5.16.

**Proposition 1 (the expansion; manual derivation, also checked by symbolic computation).** For $M$ as above,

$$
Q(M)=8\breve x\breve q+\lVert R\rVert_F^2 ,
$$

$$
\begin{aligned}
Q(M^2)&=12\breve x^2(w-1)(3w+1+6\breve x)+\breve q\bigl[32w^2\breve x+(88w-24)\breve x^2+24\breve x^3\bigr]+\lVert R\rVert_F^2\,(4w^2-12w\breve x-2\breve x^2)\\
&\quad+\lvert R\mathbf e\rvert^2(48w\breve x+12\breve x^2)+16\breve x^2\breve q^2+(4w-4\breve x)\operatorname{Tr}R^3+16\breve x\,\mathbf e^{\!\top}R^3\mathbf e-4\breve x\breve q\lVert R\rVert_F^2+\operatorname{Tr}R^4-\tfrac14\lVert R\rVert_F^4 .
\end{aligned}
$$

For $w=1$ (weights tie), in terms of the three components,

$$
Q(M^2)=(2+3\breve x)(2+\breve x)\,Q(M)+\breve x\Bigl[\tfrac{64}3(1+\breve x)\breve q^2+(8+2\breve x)\lvert\mathbf r\rvert^2-5(4+\breve x)\lVert R_\perp\rVert_F^2\Bigr]+\mathcal O_3 ,
$$

where $\mathcal O_3=(4-4\breve x)\operatorname{Tr}R^3+16\breve x\,\mathbf e^{\!\top}R^3\mathbf e-4\breve x\breve q\lVert R\rVert_F^2+\operatorname{Tr}R^4-\tfrac14\lVert R\rVert_F^4$ collects the cubic and quartic terms in $R$. *Proof.* $Y_0=\breve xT_{\mathbf e}+R$, $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$ and $T_{\mathbf e}\mathbf e=3\mathbf e$. The first-share block of $M^2$ is $Y^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}$ and its cross-sheet column is $(Y+\Pi_1)\boldsymbol\beta$; substitute these into the definition of $Q$, expand term by term, and simplify with $\operatorname{Tr}R=0$, $\operatorname{Tr}T_{\mathbf e}R=4\breve q$ and $\operatorname{Tr}(T_{\mathbf e}R^2)=4\lvert R\mathbf e\rvert^2-\lVert R\rVert_F^2$; this gives the first two formulas. For $w=1$, subtracting $(2+3\breve x)(2+\breve x)(8\breve x\breve q+\lVert R\rVert_F^2)$ from the second formula leaves the quadratic terms $\breve x\bigl[-(20+5\breve x)\lVert R\rVert_F^2+(48+12\breve x)\lvert R\mathbf e\rvert^2+16\breve x\breve q^2\bigr]$ in $R$, and all linear terms cancel; substituting the norms of the three components gives the bracket. ∎

Interpretation. When the weights tie and $Q(M)=0$, Fact 1 says the ratio of the weights of $M^2$ is still $4$, and whether the next beat can avoid a drop is decided by the sign of $Q(M^2)$ (Fact 3, with $\breve s=0$ here). $Q(M)=0$ forces $\breve q=-\lVert R\rVert_F^2/(8\breve x)$, which is of second order in $R$, so up to second order $Q(M^2)\approx\breve x\bigl[(8+2\breve x)\lvert\mathbf r\rvert^2-5(4+\breve x)\lVert R_\perp\rVert_F^2\bigr]$: the vector component helps, the tensor component hurts, and the scalar component enters here only at fourth order.

**Example 2 (an obstruction within one beat; exact computation).** Take $\boldsymbol\beta=(\tfrac12,0,0,0)$, $Y=\operatorname{diag}(\tfrac{169}{100},\tfrac{101}{100},\tfrac{53}{100},\tfrac{77}{100})$, and entry $1$ in the cell of the second share. It is positive definite: its eigenvalues are $\tfrac{101}{100},\tfrac{53}{100},\tfrac{77}{100}$ and $(269\pm\sqrt{14761})/200$, the smallest being $\tfrac{53}{100}$. Here $w=1$, $\breve x=\tfrac14$, $\mathbf e$ is the first coordinate vector, $\breve q=-\tfrac3{50}$, $\mathbf r=0$ and $R_\perp=\operatorname{diag}(0,\tfrac6{25},-\tfrac6{25},0)$. So $\mathsf z(M)=4$, $Q(M)=0$, $\mathsf z(M^2)=4$, while

$$
Q(M^2)=-\frac{436077}{781250}\approx-0.558
$$

(the second-order approximation $-5\breve x(4+\breve x)\lVert R_\perp\rVert_F^2$ gives $-0.612$). Taking one more beat from $\rho'=M^2$ with the cells of Lemma 20, the ratio of the weights minus $4$ is $-13954464c^2/\bigl(625(72361c^2+62500)\bigr)<0$ for every $0<c<1$; for instance about $-8.905\times10^{-4}$, $-0.06926$ and $-0.1493$ at $c=\tfrac1{20},\tfrac12,\tfrac9{10}$.

(iv) of "A condition on the current beat alone is not enough" in Section 7 of J.5.16 is the same phenomenon (exact computation): that state $\rho$ has $\mathsf z(\rho)=4$, $Q(\rho)=0$ and $\breve s(\rho)=0$; in the cells of Lemma 20 (there the coordinate cells), Fact 2 gives $Q(\mathsf S)=c^2Q(\rho)=0$, while $Q(\mathsf S^2)=\tfrac49c^3(c-4)<0$, so by Fact 3, $\mathfrak z(\mathsf S^2)<4$; the value given by Fact 3 agrees with the closed form in J.5.16. At $c=\tfrac12$ the coordinates of $\mathsf S$ are $w=1$, $\breve x=\tfrac{\sqrt6}{12}$, $\breve q=\tfrac16-\tfrac{\sqrt6}4$, $\lvert\mathbf r\rvert^2=\tfrac1{18}$ and $\lVert R_\perp\rVert_F^2=\tfrac{19}{54}$: the tensor component is the main part, but $R$ is not small there and the cubic and quartic terms matter too.

**Proposition 2 (first-order multipliers with the cells of Lemma 20 at every beat; manual derivation, also checked numerically at high precision).** Let $M$ be the half-beat state of some beat with $w=1$, written in the coordinates above; the next beat starts from $\rho'=M^2$ and takes the cells of Lemma 20, giving the half-beat state $M'$, whose coordinates carry primes ($\mathbf e'$ is fixed by the cross-sheet column of $M'$). Then to first order in $R$,

$$
\begin{aligned}
\breve x'&=\frac{c\,\breve x(2+3\breve x+\breve q)}{1+4\breve x^2},&\qquad w'-1&=\frac{2\breve x\breve q}{1+4\breve x^2},&\qquad \breve q'&=\frac{c(2+\breve x)\breve q}{1+4\breve x^2},\\
\mathbf r'&=\frac{c(2-2\breve x)}{1+4\breve x^2}\,\mathbf r,&\qquad R_\perp'&=\frac{c(2-2\breve x)}{1+4\breve x^2}\,R_\perp ,
\end{aligned}
$$

with errors $\mathcal O(\lVert R\rVert_F^2)$ ($\mathbf r',R_\perp'$ are compared through the natural identification of the orthogonal complements of $\mathbf e$ and $\mathbf e'$, which also differs only at second order). *Proof.* The entry of $M^2$ in the cell of the second share is $1+4\breve x^2$. By $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$ and $T_{\mathbf e}R+RT_{\mathbf e}=2\breve q\Pi_1+\tfrac43\breve qT_{\mathbf e}+2(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})-2R_\perp$, to first order the first-share block of $M^2$ is $(1+4\breve x^2+2\breve x\breve q)\Pi_1+(2\breve x+3\breve x^2)T_{\mathbf e}+\tfrac13\breve q(2+4\breve x)T_{\mathbf e}+(2+2\breve x)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(2-2\breve x)R_\perp$, and its cross-sheet column is $2\breve x\bigl[(2+3\breve x+\breve q)\mathbf e+\mathbf r\bigr]$. The cells of Lemma 20 make the diagonal entries of the first-share block equal, so by the proof of Fact 2 the traceless part of the first-share block of $M'$ and its cross-sheet column are those of $M^2$ multiplied by $c$, with the trace unchanged; then divide by $1+4\breve x^2$. This gives $w'$ and $\breve x'$, and $\mathbf e'=\mathbf e+\mathbf r/(2+3\breve x)$. Since $T_{\mathbf e'}=T_{\mathbf e}+4\bigl(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top}\bigr)/(2+3\breve x)$, subtracting $\breve x'T_{\mathbf e'}$ from the first-share block leaves the scalar component $c(2+4\breve x-3\breve x)\breve q/(1+4\breve x^2)$, the vector component $c(2+2\breve x-4\breve x)\mathbf r/(1+4\breve x^2)$ and the tensor component $c(2-2\breve x)R_\perp/(1+4\breve x^2)$. ∎

Cells that flatten only $\mathbf e$ (manual derivation). Suppose the four cells $\mathbf f_1,\dots,\mathbf f_4$ of the first share at the next beat satisfy $\langle\mathbf f_k,\mathbf e\rangle^2=\tfrac14$ but do not necessarily equalise all diagonal entries of the first-share block. Then $\operatorname{diag}(T_{\mathbf e})=0$, and by Fact 2 the diagonal part of the perturbation is kept instead of being multiplied by $c$. A traceless diagonal matrix $\sum_k\breve t_k\mathbf f_k\mathbf f_k^{\!\top}$ ($\sum\breve t_k=0$) in such cells has no scalar component, and its vector and tensor components take half each: $2\lvert\mathbf r\rvert^2=\lVert R_\perp\rVert_F^2=\tfrac12\sum\breve t_k^2$. In general cells, $\operatorname{diag}(T_{\mathbf e})=\sum_k\breve t_k\mathbf f_k\mathbf f_k^{\!\top}$ with $\breve t_k=4\langle\mathbf f_k,\mathbf e\rangle^2-1$ and $\sum\breve t_k=0$, and its scalar component is $\mathbf e^{\!\top}\operatorname{diag}(T_{\mathbf e})\mathbf e=\sum_k\breve t_k\langle\mathbf f_k,\mathbf e\rangle^2=\tfrac14\sum\breve t_k^2\ge0$. Interpretation: when $\mathbf e$ is not flattened, the diagonal part left by $\breve xT_{\mathbf e}$ has a nonnegative scalar component, a favourable direction; cells that flatten only $\mathbf e$ instead let the diagonal part of the perturbation, including the half of it that is tensor, escape the factor $c$.

## What is not yet proved

- The two-beat threshold. Theorem E′ gives a complete answer for every $0<c<1$, but $\mathsf z_\sharp(c)$ has no closed form: what is proved is only $\mathsf z_\sharp(c)>250$ and that it tends to infinity as $c\to0$ and as $c\to c_\sharp$; its least value, about $279.41$ (at $c\approx0.0622$), is only numerical (`NUM`).
- From the third beat on. $\mathsf z_n\ge\mathsf z_n^\flat$ has numerical counterexamples for $c\le0.45$ (Section 5); for $c\ge\tfrac12$ it is neither proved nor contradicted by a counterexample. The sign condition is proved only at the first two beats (Proposition 3) and on the class of histories of Proposition 4; on the reachable half-beat states from the third beat on it is not proved in either the full or the reduced model, only supported numerically (Section 5), and equivalently $c^2Q(\rho_n)/(\operatorname{Tr}D_{\rho_n})^2+4\breve s(\rho_n)\ge0$ on the reachable full-beat states is not proved. If it holds, the pure-state threshold is exactly $\tfrac15$ for $0<c<\tfrac12$ (Corollary 1), and for $c=\tfrac12$ it gives only that the ratio of the weights does not decrease from beat to beat. For $c>\tfrac12$, $\breve m<1$ and the reduction does not apply: what is needed is a potential that looks at $\mathsf z-4$ and $Q$ together, for instance $(\mathsf z-4)+\breve\theta\,Q/(\operatorname{Tr}D)^2$ (with $\breve\theta>0$ a constant still to be chosen); the linearisation of Section 5 shows that near the tying family it is multiplied by $\breve\lambda$ per beat along the leading eigenvector; whether such a potential grows at every beat on reachable states is not proved. The truncated comparison $\mathsf z_n\ge\min(\mathsf z_n^\flat,19)$, a ratio of the weights nondecreasing from beat to beat from the third beat on, and $\mathsf z_n\ge4$ when $\mathsf z_0=4$ have only local searches behind them (`NUM`). The values in the table of Section 5 come from local searches, and the true smallest place of failure may be lower.
- Near the tying orbit. Proposition 1 is an identity and Proposition 2 is first order; whether the tensor component is always held down by the other components over many beats is not proved. Example 2 and (iv) show that $Q\ge0$ on the current beat alone is not passed on; Proposition 1 suggests that a hypothesis that is passed on needs to control the tensor component $R_\perp$ relative to the vector component $\mathbf r$. Whether the violations of Section 5 come from cells of the kind at the end of Section 6 has not been checked. For $0<c\le\tfrac1{10}$, [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) passes on not just $Q\ge0$ at the current beat but the positivity of a potential; the cubic term $\breve x\lVert R\rVert_F^2+\lVert R\rVert_F^3$ of that potential holds $R$ down, including the tensor component $R_\perp$, and this proves that the pure-state threshold is exactly $\tfrac15$; [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) combines a potential of the same kind with an interval-arithmetic certificate and reaches $0<c\le\tfrac38$ (a computer-assisted proof); for larger $c$ there is no such argument (for $0<c<\tfrac12$ only the sign condition on reachable states is missing, Corollary 1), except in the reduced model in which the second share occupies one cell, where [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) uses a potential of the same kind to reach $0<c\le\tfrac7{20}$, a clipped potential to reach $0<c\le\tfrac{21}{50}$, and a potential whose coefficient of $Q$ is piecewise linear in $\breve x$ to reach $0<c\le\tfrac9{20}$, and where [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) proves $\tfrac{23}{40}\le c\le\tfrac{619}{800}$ with a potential that grows only inside a region and with properties of the states on the trajectory (computer-assisted proof).
