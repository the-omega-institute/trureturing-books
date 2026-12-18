# J.5.22 The Pure-State Threshold Is Exactly $\tfrac15$ When the Retention Rate Is Small {#sec-klein64-threshold-small-retention}

The conjecture of Section 9 of [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) says: for a pure state with $\gamma_2<\tfrac15$ the first share wins. When the adversary only chooses among the three vertex frames beat by beat, it is proved on $0<c\le\tfrac13$ (Theorem S in Section 7 of J.5.16); when the adversary chooses arbitrary eight cells split by share at every beat, it had been proved only on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of [J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)), and for the other $c$ even the claim that the weight ratio does not decrease is proved only up to the second beat (Theorem W in Section 7 of J.5.16). This page proves it on a range of small retention rates: for $0<c\le\tfrac1{10}$, in the full eight-dimensional model (four cells in each share, the adversary choosing an arbitrary orthonormal basis of each share at every beat), a pure initial state with $\gamma_2<\tfrac15$ makes the first share win against every sequence of eight cells split by share, and until the winner is decided the weight ratio minus $4$ is multiplied by at least $1.9135$ per beat; for $\gamma_2=\tfrac15$ the adversary takes the eight cells of Lemma 20 of J.5.16 at every beat and the weight ratio stays at $4$. So on this range the pure-state threshold is exactly $\tfrac15$ (the theorem and corollary of Section 1). General states behave differently: on the same range of $c$, Section 6 of [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) gives the sufficient lead $\overline\varrho(c)=4+\tfrac{75}{32}c^2+\dots$, and the lower bound $r_{\mathrm{best}}(c)\ge\varrho_1(c)>4$ shows that general states do need a lead larger than $4$. The proof is a potential-function argument: if the first share does not win, item 3 of Result 8 of J.5 confines the weight ratio at every beat to a window of width $O(c^2)$; inside the window the potential $\Psi$ is multiplied by at least $1.9135$ per beat, and it controls the weight ratio minus $4$; the two facts contradict each other. The main terms of $\Psi$ come from the exact one-beat formulas of Section 2 of [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum); the block of the second share is not of rank one, and this is handled by the two lemmas of Sections 4 and 5 and by a term $\tfrac12\breve s$ in the potential. Together with J.5.20, the statement that the threshold is exactly $\tfrac15$ against arbitrary eight cells is now proved on $0<c\le\tfrac1{10}$ and on $\tfrac{39}{40}\le c<1$; [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) extends the former range to $0<c\le\tfrac{139}{400}$ with a potential of the same kind and an interval-arithmetic certificate (a computer-assisted proof), and $\tfrac{139}{400}<c<\tfrac{39}{40}$ remains a conjecture.

Evidence. The theorem, the corollary, Facts 1 to 4, Lemmas 1 to 7 and Corollary 1 are manual derivations. Lemma 3 is a rearrangement of Proposition 1 of J.5.21; it, (G1), the formula for $\nu$, the identity used in (G3)(G4), the derivative of Lemma 4, the two decompositions of Lemma 5 and the three formulas used in Lemma 6 are also checked by symbolic computation (exact computation). All constants and numerical inequalities are evaluated in exact rational arithmetic (square roots replaced by rational upper bounds, rounding in the safe direction: upper bounds up, lower bounds down); every step of the text substitutes the numbers written on this page; the reason why substituting only at $c=c_0$ suffices is given at the end of Section 6 (the negative parts are nondecreasing functions of $c$, the positive parts are replaced by lower bounds on $(0,c_0]$), and this was also checked by direct substitution at twenty rational points of $(0,c_0]$. The results relied on are: the second condition of item 3 of Result 8 of J.5 (manual derivation, a premise of this page); Lemma 20 and example (2), Theorem F and Corollary F in Section 7 of J.5.16; Facts 1 and 2 in Section 2 and Proposition 1 in Section 6 of J.5.21. Numerical tests (`NUM`): (a) an adversarial search for Lemma 7 over general states (not required to be reachable, only to satisfy the five hypotheses of the lemma), at $c=0.1,0.05,0.02$, with 120 hill climbs of 1500 steps for each $c$ and 110 to 160 thousand valid points; the starting points include states like Example 2 of J.5.21 with only a tensor component and $Q\approx0$, and states with $B_\perp$ at the memory bound; the eight cells are the flattened basis, a basis containing the principal direction and the eigenbasis, each multiplied by a rotation; $\Psi$ is pushed to between $10^{-13}$ and $10^{-2}$. The minima of $\Psi'\nu/((2-\delta)\Psi)$ are $1.00074$, $1.00027$, $1.000036$ in that order; the minima of $L'\sigma\nu/\Psi$ are $1.00019$, $1.00014$, $1.00011$; the eight worst points were recomputed from the matrices with fifty digits, all hypotheses hold, and all ratios exceed $1$. The six intermediate inequalities of the proof (Lemma 6 (i)(ii)(iii), the bound on $y'$, Lemma 5 (iii), the bound on $\nu\bar y$) were not violated at any valid point. (b) Reachable trajectories: pure initial states, $c\in\{0.1,0.05,0.02\}$, $\mathsf z_0-4\in\{10^{-9},10^{-6},10^{-3}c^2,c^2\}$, at most 70 beats; the eight cells of each beat are a basis containing the principal direction, the flattened basis or the eigenbasis, each multiplied by a rotation (aligned, slightly tilted, spread), with hill climbing on four objectives (the minimum $\min_n\Psi_n/L_n$ inside the window, the one-beat ratio, $L_{n+1}/L_n$, the number of beats inside the window). No counterexample was found: every trajectory leaves the window after finitely many beats; inside the window $\Psi_n/L_n$ is at least $1.0000$ to four significant digits; the minima of $L_{n+1}/L_n$ are $1.9519$, $1.9876$, $1.9980$; for $\mathsf z_0-4=10^{-9}$ at most 26, 24, 21 beats are spent inside the window; the worst trajectory, replayed with fifty digits and the same eight cells, agrees with double precision to more than nine digits. All conclusions start from the way J.5 attaches the labels to the retaining gate (`MODEL`).

**Notation.** From [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat), with the same meaning: the retention rate $c=1-\eta$, $D_\eta$, the diagonal blocks $A,D$ and the cross-sheet block $B$ (following the sheet swaps), and $r_Q(c)$, $r_{\mathrm{best}}(c)$ and $\varrho_1(c)$ of item 3 of Result 8. From J.5.13, with the same meaning: $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ of Section 8 and $\overline\varrho(c)$ of Section 6; "win" means that the weight of the lighter share tends to zero. From [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one), with the same meaning: $\varepsilon=1-c$. From J.5.16, with the same meaning: $r^{(1)}_{\mathrm{best}}(c)$ of Section 1; the eight cells split by share $\mathbf f_1,\dots,\mathbf f_8$ of Section 7 (the first four in the first share) and $\operatorname{diag}$, $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$ ($\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$), $\lambda_i(\cdot)$ (the $i$-th largest eigenvalue), Lemma 20 and its $\mathfrak z(\cdot)$, example (2), Theorem F, Corollary F, Theorem S, Theorem W. From J.5.21, with the same meaning: $(\cdot)_0$ of Section 2 (the traceless part of a matrix on the first share), $Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ and Facts 1 and 2; Proposition 1 of Section 6. The symbols $\mathbf u,\boldsymbol\beta,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp,w$ of Section 6 of J.5.21 are taken on this page with the definitions of Sections 2 and 3 ($w=\tfrac14\mathsf z$ is in Section 2; $R_\perp$ is the tensor component of $R$ in the splitting of Section 6 of J.5.21); when $D$ has rank one they agree with those of J.5.21. The other symbols introduced here are local to this page and unrelated to letters of the same name in J.5, J.5.13, J.5.15, J.5.16 and J.5.21: $c_0,L,X,\alpha,N,\nu,Z,\mathcal G,\breve s_{\mathrm d},\Omega,\Omega_{11},\Omega_{12},\Omega_{22},\Xi,\Xi_m,t,\mathbf g,\Pi^\perp,k_u,k_\alpha,k_s,\tau,D_\perp,\Pi_{\mathbf u}^\perp,B_\perp,V_\perp,\Phi,y,\mathcal W,\mathsf S_{\boldsymbol\beta},Z_{\boldsymbol\beta},Z_R,\mathbf p,p,\varpi,\varpi_0,m_Q,P_+,\mathcal E,\mathcal C_3,\mathcal H,\mathbf u',\vartheta,\tau'_{\mathbf u},\omega,\mathbf n,\mathcal T,n_j,t_j,\boldsymbol\beta'_0,\bar x,\bar y,\Delta\boldsymbol\beta,m_\perp,\mathbf u_\perp,\chi,\Gamma_s,\Gamma_\tau,\delta,\sigma,\sigma_s,K,\kappa,\Psi,\Theta,\mu,h_1,h_2,h_3,k_x,k_y,k_h,k_1,k_2,w_{\max},\mathsf z_{\max},\nu_{\min},\nu_{\max},\iota,\bar\lambda_A,J_r,J_\tau,J_g,\bar y_{\max},\bar x_{\max},\Delta_{\max},\breve x'_{\max},K_\Delta,C_3,\mathfrak b_1,\dots,\mathfrak b_7,\mathbf a_0,\mathbf d_0,\Delta_0,\phi_0$. $\lVert\cdot\rVert$ is the Frobenius norm (written $\lVert\cdot\rVert_F$ in J.5.21), $\lVert\cdot\rVert_{\mathrm{op}}$ is the operator norm, and $\lvert\cdot\rvert$ is the length of a vector; $\succeq$ between matrices is the positive semidefinite order.

## The results and the skeleton of the proof

A beat is written as in Section 7 of J.5.16: $\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$, where $\operatorname{diag}$ is taken in the eight cells of beat $n$ and the bases of the two shares may be chosen anew at every beat. The initial state is pure, $\rho_0=vv^{\!\top}$, and $\mathsf z_0=\gamma_1/\gamma_2$. The weight ratio, the action of the eight cells and all quantities below do not depend on an overall positive factor, so this page replaces each $\mathsf S_n$ by its quotient by $\operatorname{Tr}D_{\mathsf S_n}$ and still writes $\mathsf S_n$; then the block of its second share has trace $1$ and $\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$. Gate sequences are a special case of choosing eight cells split by share at every beat (Section 8 of J.5.13).

**Theorem (full eight-dimensional model; manual derivation, constants evaluated in exact rational arithmetic).** Let $0<c\le c_0=\tfrac1{10}$ and let the pure initial state $\rho_0=vv^{\!\top}$ satisfy $0<\gamma_2<\tfrac15$, that is $\mathsf z_0>4$. Then the first share wins against every sequence of eight cells split by share. Moreover, if $\mathsf z_0,\dots,\mathsf z_{n+1}$ all lie at or below $r_Q(c)$, then

$$
\mathsf z_{n+1}-4\ \ge\ 1.87\cdot1.9135^{\,n}\,(\mathsf z_0-4).
$$

Since $\mathsf z_{n+1}-4<5c^2$ inside the window (Fact 2), this also bounds the number of beats during which the weight ratio stays at or below $r_Q(c)$.

**Corollary (the threshold is exactly $\tfrac15$; manual derivation).** Let $0<c\le\tfrac1{10}$. A pure initial state $\rho_0=vv^{\!\top}$ makes the first share win against every sequence of eight cells split by share if and only if $\gamma_2<\tfrac15$.

*Proof.* The case $0<\gamma_2<\tfrac15$ is the theorem; for $\gamma_2=0$ the second share stays zero; for $\gamma_2=1$ the first share stays zero and the second share wins. Let $\tfrac15\le\gamma_2<1$. Take a set of eight cells split by share in which $v$ has equal amplitudes on the four cells of the first share and occupies a single cell of the second share, and use it at every beat. By Corollary F in Section 7 of J.5.16 ($\mathsf r_1=\tfrac14$, $\mathsf r_2=1$), the second share wins when $\gamma_2>\tfrac15$, and neither share wins when $\gamma_2=\tfrac15$. When $\gamma_2=\tfrac15$ these eight cells are the ones attaining the minimum in Lemma 20, and the orbit is the tying orbit of example (2) of J.5.16: permutations of the eight cells commute with a beat and the five cells on which $v$ is nonzero can be interchanged, so the diagonal entries of these five cells are equal at every beat and the weight ratio stays at $4$. ∎

The reduced case in which the second share occupies a single cell (that cell being $\mathbf f_5$, and the basis of the second share containing it at every beat) is a special case of this page: then $D=\mathbf u\mathbf u^{\!\top}$, $\breve s=\tau=0$, $B_\perp=0$, the potential reduces to $L+\sigma Q-\kappa\mathcal W$, and neither of the two lemmas of Sections 4 and 5 is needed. In this reduced case, [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) proves that the pure-state threshold is exactly $\tfrac15$ on $0<c\le\tfrac{21}{50}$, and [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) proves it on $\tfrac{23}{40}\le c\le\tfrac7{10}$ (both computer-assisted proofs).

The skeleton of the proof is as follows.

1. The window (Section 2). Suppose the first share does not win. By item 3 of Result 8 of J.5, $\mathsf z_n\le r_Q(c)$ at every beat; Fact 2 gives $r_Q(c)<4+5c^2$, so $L_n=\mathsf z_n-4<5c^2$. From this, Lemma 2 shows that the cross-sheet block, the unevenness of the first share and the spreading of the second share are all $O(c^2)$.
2. The potential (Section 6). $\Psi=L+\sigma Q+\tfrac12\breve s-\kappa\mathcal W$, where $\mathcal W$ is a cubic storage term in the coordinates fixed by the principal direction of the second share (Section 3). Lemma 7: inside the window, $\Psi>0$ implies $L'\ge\Psi/(\sigma\nu)>0$ and $\Psi'\ge\Theta\Psi$ with $\Theta\ge1.9135$.
3. The start and the contradiction (Section 7). $\Psi_0\ge0.99993\,L_0>0$, so $\Psi_n\ge\Theta^n\Psi_0\to\infty$, and $L_{n+1}\ge\Psi_n/(\sigma\nu_n)$ also tends to infinity, contradicting the window.

The block $D$ of the second share is not of rank one, and this is handled in three places. First, the potential uses the full $Q=\alpha-3\breve u$; the terms that the part $B_\perp$ of the cross-sheet block perpendicular to the principal direction $\mathbf u$ produces in the next $Q'$ add up to something nonnegative (Lemma 5), so $B_\perp$ need not be small. Second, the term $\tfrac12\breve s$ in the potential: $\breve s$ enters the numerator of $L'$ with coefficient $4$; after the potential pays $(2-\delta)\cdot\tfrac12\breve s$ for itself, about $3\breve s$ is left, which pays for the terms caused by $\tau=1-\lambda_1(D)$; the term $\tfrac12\breve s'$ of the next beat pays for the storage terms caused by the turning of the principal direction. Third, the angle between the next principal direction $\mathbf u'$ and $\mathbf u$ (Lemma 6) enters the proof only through $\lvert\Delta\boldsymbol\beta\rvert^2\le\Gamma_s\breve s'+\Gamma_\tau\tau$.

## Normalised blocks, the memory lemma and bounds inside the window

From this section to Section 6 one beat is fixed. $\mathsf S\succeq0$ is normalised by $\operatorname{Tr}D=1$, the eight cells are arbitrary, and the next beat is $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$ with $\nu=\operatorname{Tr}D_{\mathsf S^2}$. Write $\mathsf z=\mathsf z(\mathsf S)=\operatorname{Tr}A$, $w=\tfrac14\mathsf z$, $L=\mathsf z-4$, $X=A-w\Pi_1$ (that is $A_0$), $\alpha=\lVert X\rVert^2$, $\breve u=\breve u(\mathsf S)=\lVert B\rVert^2$, $\breve s=\breve s(\mathsf S)=1-\lVert D\rVert^2$, $Q=Q(\mathsf S)=\alpha-3\breve u$. Further write $N=D_{\mathsf S^2}=D^2+B^{\!\top}B$, $Z=(A_{\mathsf S^2})_0=2wX+(X^2+BB^{\!\top})_0$ and $\mathcal G=\lVert\operatorname{diag}Z\rVert^2$. The corresponding quantities of $\mathsf S'$ carry a prime. $D\succeq0$ and $\operatorname{Tr}D=1$ imply $0\le\breve s\le\tfrac34$.

**Fact 1 (exact formulas for one beat; manual derivation).** $\nu=1+\breve u-\breve s>0$, and

$$
L'\nu=2L+\tfrac14L^2+Q+4\breve s, \tag{G1}
$$

$$
\nu X'=cZ+\varepsilon\operatorname{diag}Z,\qquad \nu B'=c\,(AB+BD),\qquad \nu D'=cN+\varepsilon\operatorname{diag}N, \tag{G2}
$$

$$
Q'\nu^2=c^2\,Q(\mathsf S^2)+(1-c^2)\,\mathcal G,\qquad Q(\mathsf S^2)=\lVert Z\rVert^2-3\lVert AB+BD\rVert^2, \tag{G3}
$$

$$
\breve s'=c^2\,\breve s(\mathsf S^2)+(1-c^2)\,\breve s_{\mathrm d},\qquad \breve s(\mathsf S^2)=1-\frac{\lVert N\rVert^2}{\nu^2},\quad \breve s_{\mathrm d}=1-\frac{\lVert\operatorname{diag}N\rVert^2}{\nu^2}. \tag{G4}
$$

*Proof.* $\nu=\operatorname{Tr}D^2+\lVert B\rVert^2=1-\breve s+\breve u$, and it is at least $\lVert D\rVert^2>0$. $\operatorname{diag}$ preserves the trace of each share, so $\mathsf z(\mathsf S')=\mathsf z(\mathsf S^2)$; (G1) is Fact 1 of J.5.21 with $M=\mathsf S$. The three blocks of $\mathsf S^2$ are $A^2+BB^{\!\top}$, $AB+BD$, $N$; $\operatorname{diag}$ sends the cross-sheet block to zero and fixes $\Pi_1$, and $(A^2)_0=2wX+(X^2)_0$; this gives (G2). (G3) is Fact 2 of J.5.21 with $\rho=\mathsf S^2$, divided by $\nu^2$ using that $Q$ is homogeneous of degree two. (G4): by the identity $\lVert cM+\varepsilon\operatorname{diag}M\rVert^2=c^2\lVert M\rVert^2+(1-c^2)\lVert\operatorname{diag}M\rVert^2$ from the proof of Fact 2 of J.5.21 (with $M=N$), $\nu^2\lVert D'\rVert^2=c^2\lVert N\rVert^2+(1-c^2)\lVert\operatorname{diag}N\rVert^2$; then use $\operatorname{Tr}D'=1$. ∎

**Lemma 1 (memory lemma; manual derivation).** Let $\Omega\succeq0$ have the three blocks $\Omega_{11},\Omega_{12},\Omega_{22}$, $\operatorname{Tr}\Omega_{22}>0$, and $\mathsf S=(c\,\Omega+\varepsilon\operatorname{diag}\Omega)/\operatorname{Tr}\Omega_{22}$. Then

- (M1) $\breve u\le c^2\mathsf z$;
- (M2) for every unit vector $\mathbf g$ in the second share, with $\Pi^\perp=\Pi_2-\mathbf g\mathbf g^{\!\top}$, $\lVert B\Pi^\perp\rVert^2\le c\,\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)$.

Every $\mathsf S_n$ has this form: $\mathsf S_0$ with $\Omega=\rho_0$ ($\operatorname{Tr}\Omega_{22}=\gamma_2>0$), and $\mathsf S_{n+1}$ with $\Omega=\mathsf S_n^2$ ($\operatorname{Tr}\Omega_{22}=\nu_n>0$).

*Proof.* A positive semidefinite block matrix can be written with $\Omega_{12}=\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}^{1/2}$, $\lVert\Xi\rVert_{\mathrm{op}}\le1$: when $\Omega_{11},\Omega_{22}$ are invertible take $\Xi=\Omega_{11}^{-1/2}\Omega_{12}\Omega_{22}^{-1/2}$, and the Schur complement condition $\Omega_{22}-\Omega_{12}^{\!\top}\Omega_{11}^{-1}\Omega_{12}\succeq0$ is exactly $\Xi^{\!\top}\Xi\preceq\Pi_2$; in general add $\tfrac1m$ times the identity to each of $\Omega_{11},\Omega_{22}$, so that the resulting $\Xi_m$ have operator norm at most $1$, and take a convergent subsequence as $m\to\infty$. Let $t=\operatorname{Tr}\Omega_{22}$. $\operatorname{diag}$ sends the cross-sheet block to zero and preserves the trace of each share, so $B=c\,\Omega_{12}/t$, $\mathsf z=\operatorname{Tr}\Omega_{11}/t$, $D=(c\,\Omega_{22}+\varepsilon\operatorname{diag}\Omega_{22})/t$. (M1): $\lVert\Omega_{12}\rVert^2\le\lVert\Omega_{11}^{1/2}\rVert_{\mathrm{op}}^2\lVert\Omega_{22}^{1/2}\rVert^2=\lambda_1(\Omega_{11})\,t$, so $\breve u\le c^2\lambda_1(\Omega_{11})/t\le c^2\mathsf z$. (M2): likewise $\lVert\Omega_{12}\Pi^\perp\rVert^2\le\lambda_1(\Omega_{11})\lVert\Omega_{22}^{1/2}\Pi^\perp\rVert^2=\lambda_1(\Omega_{11})\operatorname{Tr}(\Pi^\perp\Omega_{22})$, so $\lVert B\Pi^\perp\rVert^2\le c^2\lambda_1(\Omega_{11})\operatorname{Tr}(\Pi^\perp\Omega_{22})/t^2$. Also $1-\mathbf g^{\!\top}D\mathbf g=\operatorname{Tr}(\Pi^\perp D)\ge c\operatorname{Tr}(\Pi^\perp\Omega_{22})/t$, because $\operatorname{diag}\Omega_{22}\succeq0$. Combine the two and use $\lambda_1(\Omega_{11})\le\operatorname{Tr}\Omega_{11}$. ∎

When $D_\rho$ has rank one, (M1) is the second statement of Fact 5 of J.5.21.

**Fact 2 (the window; manual derivation).** The second condition of item 3 of Result 8 of J.5 says: for $0<c<\sqrt{4/7}$, a share whose weight ratio exceeds $r_Q(c)$ wins against every sequence of eight cells split by share; $r_Q(c)$ is the positive root of $(12-21c^2)r^2-(48-30c^2)r-9c^2$. For $0<c\le\tfrac1{10}$, $r_Q(c)<4+5c^2$.

*Proof.* Substituting $r=4+5c^2$ in the quadratic gives

$$
(12-21c^2)(4+5c^2)^2-(48-30c^2)(4+5c^2)-9c^2=15c^2-390c^4-525c^6=c^2\bigl(15-390c^2-525c^4\bigr),
$$

and for $c\le\tfrac1{10}$ the bracket is at least $15-3.9-0.0525\ge11.04>0$. The quadratic equals $-9c^2<0$ at $r=0$ and its leading coefficient $12-21c^2$ is positive, so its positive root is less than $4+5c^2$. ∎

**Lemma 2 (bounds inside the window; manual derivation, using only Fact 1 and Lemma 1).** Let $k_u=4+5c_0^2$, $k_\alpha=5(1+k_uc_0^2)+3k_u$, $k_s=\tfrac14k_\alpha$ (values in Section 8). Let $0<c\le c_0$, let $\mathsf S$ satisfy (M1), $0<L\le5c^2$, and $L'\le5c^2$ after one beat. Then $\breve u\le k_uc^2$, $\alpha\le k_\alpha c^2$, $\breve s\le k_sc^2$.

*Proof.* $\breve u\le c^2\mathsf z=c^2(4+L)\le c^2(4+5c_0^2)$. By (G1), $Q+4\breve s=L'\nu-2L-\tfrac14L^2\le L'\nu\le5c^2(1+\breve u)\le5c^2(1+k_uc_0^2)$, using $L>0$ and $\nu\le1+\breve u$. Since $\breve s\ge0$, $\alpha=Q+3\breve u\le5c^2(1+k_uc_0^2)+3k_uc^2$. Since $Q\ge-3\breve u$, $4\breve s\le5c^2(1+k_uc_0^2)+3\breve u\le k_\alpha c^2$. ∎

**Fact 3 (elementary inequalities; manual derivation).** For a traceless symmetric matrix $M$ on the first share:

- (E1) $\lVert M\rVert_{\mathrm{op}}\le\tfrac{\sqrt3}2\lVert M\rVert$: the eigenvalues sum to zero, so $\lambda_i^2=(\sum_{j\ne i}\lambda_j)^2\le3\sum_{j\ne i}\lambda_j^2$, that is $4\lambda_i^2\le3\lVert M\rVert^2$.
- (E2) $\lvert\operatorname{Tr}M^3\rvert\le\lVert M\rVert_{\mathrm{op}}\lVert M\rVert^2$: $\lvert\sum\lambda_i^3\rvert\le\max\lvert\lambda_i\rvert\sum\lambda_i^2$.
- (E3) $\operatorname{Tr}M^4\ge\tfrac14\lVert M\rVert^4$: the Cauchy inequality with four terms, $(\sum\lambda_i^2)^2\le4\sum\lambda_i^4$.
- (E4) This item holds for arbitrary matrices $M_1,M_2$ of compatible sizes: if $M_1$ is a square matrix on the first share, $\lVert(M_1)_0\rVert\le\lVert M_1\rVert$ (removing the trace is an orthogonal projection for the Frobenius inner product); $\lVert M_1M_2\rVert\le\lVert M_1\rVert_{\mathrm{op}}\lVert M_2\rVert$, $\lVert M_2M_1\rVert\le\lVert M_2\rVert\lVert M_1\rVert_{\mathrm{op}}$.

For a $4\times4$ matrix $P\succeq0$:

- (E5) $\lVert P_0\rVert^2=\lVert P\rVert^2-\tfrac14(\operatorname{Tr}P)^2\le\tfrac34(\operatorname{Tr}P)^2$, because $\sum p_i^2\le(\sum p_i)^2$ for nonnegative eigenvalues; equality holds when $P$ has rank one.
- (E6) If $\operatorname{Tr}P=1$ with eigenvalues $p_1\ge p_2\ge\dots$, then $1-p_1\le1-\lVert P\rVert^2$, because $\sum p_i^2\le p_1\sum p_i=p_1$; and $p_2\le1-p_1$. So if $1-\lVert P\rVert^2<\tfrac12$, then $p_1>\tfrac12>p_2$ and the largest eigenvalue is simple.

## Coordinates fixed by the principal direction of the second share

In this section $\breve s<\tfrac12$. By (E6) the largest eigenvalue of $D$ is simple; let $\mathbf u$ be its unit eigenvector (up to sign), $\lambda_1(D)=1-\tau$, $D_\perp=D-\lambda_1(D)\,\mathbf u\mathbf u^{\!\top}\succeq0$, $\Pi_{\mathbf u}^\perp=\Pi_2-\mathbf u\mathbf u^{\!\top}$. Write $\boldsymbol\beta=B\mathbf u$ and $B_\perp=B\,\Pi_{\mathbf u}^\perp$, so $B=\boldsymbol\beta\mathbf u^{\!\top}+B_\perp$ and $B_\perp\mathbf u=0$. Further write $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$, $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$ (when $\boldsymbol\beta=0$, $\mathbf e$ is any unit vector and the formulas below still hold), $T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$, $\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$, and

$$
\Phi(\boldsymbol\beta)=\breve x\,T_{\mathbf e}=\frac{2\boldsymbol\beta\boldsymbol\beta^{\!\top}}{\lvert\boldsymbol\beta\rvert}-\tfrac12\lvert\boldsymbol\beta\rvert\,\Pi_1\ \ (\Phi(0)=0),\qquad R=X-\Phi(\boldsymbol\beta),\quad y=\lVert R\rVert,\quad \breve q=\mathbf e^{\!\top}R\,\mathbf e,\quad \mathbf r=\Pi_{\mathbf e}^\perp R\,\mathbf e,\quad \mathcal W=\breve x\,y^2+y^3 .
$$

$\Phi$ is even, so $\mathcal W$ does not depend on the sign of $\mathbf u$. $\mathsf S_{\boldsymbol\beta}$ denotes the symmetric matrix on the five-dimensional space spanned by the first share and $\mathbf u$ whose three blocks are $A$, $\boldsymbol\beta$, $1$; it is $\mathsf S$ with the block of the second share replaced by $\mathbf u\mathbf u^{\!\top}$. Write $Z_{\boldsymbol\beta}=(A_{\mathsf S_{\boldsymbol\beta}^2})_0=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$ and $V_\perp=(B_\perp B_\perp^{\!\top})_0$.

**Fact 4 (relations in these coordinates; manual derivation).**

- (a) $\tau\le\breve s$, $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$, $\operatorname{Tr}D_\perp^2\le\tau^2$, $\breve u=4\breve x^2+\lVert B_\perp\rVert^2$, $BB^{\!\top}=\boldsymbol\beta\boldsymbol\beta^{\!\top}+B_\perp B_\perp^{\!\top}$.
- (b) $T_{\mathbf e}\mathbf e=3\mathbf e$, $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$, $\lVert T_{\mathbf e}\rVert_{\mathrm{op}}=3$, $\lVert T_{\mathbf e}\rVert=\sqrt{12}$, $(T_{\mathbf e}^2+4\mathbf e\mathbf e^{\!\top})_0=3T_{\mathbf e}$.
- (c) $Q(\mathsf S_{\boldsymbol\beta})=\alpha-3\lvert\boldsymbol\beta\rvert^2=Q+3\lVert B_\perp\rVert^2=8\breve x\breve q+y^2$.
- (d) $\lvert\breve q\rvert\le\tfrac{\sqrt3}2y$, $\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2\le y^2$, $\lvert\breve q\rvert+\lvert\mathbf r\rvert\le\tfrac{\sqrt5}2y\le1.12\,y$.
- (e) $(A+\lambda_1(D))\boldsymbol\beta=2\breve x\,\mathbf p$, where $\mathbf p=\varpi\,\mathbf e+\mathbf r$ and $\varpi=w+\lambda_1(D)+3\breve x+\breve q$. Write $p=\lvert\mathbf p\rvert$.

*Proof.* (a) Apply (E6) to $P=D$; the eigenvalues of $D_\perp$ are the remaining eigenvalues of $D$, each at most their sum $\tau$. $\Pi_{\mathbf u}^\perp$ and $\mathbf u\mathbf u^{\!\top}$ are complementary orthogonal projections, so $\lVert B\rVert^2=\lVert B\mathbf u\mathbf u^{\!\top}\rVert^2+\lVert B_\perp\rVert^2$; the cross term $\boldsymbol\beta\mathbf u^{\!\top}B_\perp^{\!\top}=\boldsymbol\beta(B_\perp\mathbf u)^{\!\top}=0$. (b) $\mathbf e\mathbf e^{\!\top}$ is a projection and the eigenvalues of $T_{\mathbf e}$ are $3,-1,-1,-1$; $4\mathbf e\mathbf e^{\!\top}=T_{\mathbf e}+\Pi_1$, so $T_{\mathbf e}^2+4\mathbf e\mathbf e^{\!\top}=3T_{\mathbf e}+4\Pi_1$. (c) The first equality is the definition of $Q$ (the cross-sheet block of $\mathsf S_{\boldsymbol\beta}$ is $\boldsymbol\beta$), the second follows from (a); the third is the first formula of Proposition 1 of J.5.21: $\lVert\breve xT_{\mathbf e}+R\rVert^2-12\breve x^2=2\breve x\langle T_{\mathbf e},R\rangle+y^2$ with $\langle T_{\mathbf e},R\rangle=4\breve q$. (d) The first statement is (E1). Splitting $R$ into its three components as in Section 6 of J.5.21, $y^2=\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$; by the Cauchy inequality, $\lvert\breve q\rvert+\lvert\mathbf r\rvert\le(\tfrac34+\tfrac12)^{1/2}(\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2)^{1/2}$, and $\tfrac54\le1.12^2$. (e) $A=w\Pi_1+\breve xT_{\mathbf e}+R$, $\boldsymbol\beta=2\breve x\mathbf e$, $T_{\mathbf e}\mathbf e=3\mathbf e$, $R\mathbf e=\breve q\mathbf e+\mathbf r$. ∎

**Lemma 3 (a rearrangement of Proposition 1 of J.5.21; manual derivation, also checked by symbolic computation).** Write $\mathcal Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}^2)=\lVert Z_{\boldsymbol\beta}\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2$. Then

$$
\mathcal Q_{\boldsymbol\beta}=m_Q\,Q(\mathsf S_{\boldsymbol\beta})+P_++\breve x\,\mathcal E+\mathcal C_3,
$$

$$
\begin{aligned}
m_Q&=(2+3\breve x)(2+\breve x)+\tfrac14L\,(8+L+11\breve x),\qquad P_+=3\breve x^2L\,\bigl(4+\tfrac34L+6\breve x\bigr),\\
\mathcal E&=-\bigl(20+5\breve x+\tfrac{23}4L\bigr)y^2+(48+12\breve x+12L)\,\lvert R\mathbf e\rvert^2+16\breve x\,\breve q^2,\\
\mathcal C_3&=(4w-4\breve x)\operatorname{Tr}R^3+16\breve x\,\mathbf e^{\!\top}R^3\mathbf e-4\breve x\,\breve q\,y^2+\bigl(\operatorname{Tr}R^4-\tfrac14y^4\bigr).
\end{aligned}
$$

*Proof.* The proof of Proposition 1 of J.5.21 uses only block multiplication of $M^2$ and $\operatorname{Tr}R=0$, not positive semidefiniteness, so its second formula holds for $M=\mathsf S_{\boldsymbol\beta}$ (when $\boldsymbol\beta=0$ both sides equal $\lVert2wR+(R^2)_0\rVert^2$ directly). Substitute $w=1+\tfrac14L$: $12\breve x^2(w-1)(3w+1+6\breve x)=P_+$; $m_Q\cdot8\breve x$ equals the coefficient of $\breve q$, $32w^2\breve x+(88w-24)\breve x^2+24\breve x^3$; $m_Q-\breve x(20+5\breve x+\tfrac{23}4L)$ equals the coefficient of $y^2$, $4w^2-12w\breve x-2\breve x^2$; $\breve x(48+12\breve x+12L)=48w\breve x+12\breve x^2$; the other terms are copied. ∎

**Corollary 1 (manual derivation, using only Lemma 3 and Facts 3 and 4).** If $L\ge0$ and $0\le\breve x\le2$, then

$$
\mathcal Q_{\boldsymbol\beta}\ \ge\ m_Q\,Q(\mathsf S_{\boldsymbol\beta})-\mathcal H,\qquad \mathcal H=\bigl(20+5\breve x+\tfrac{23}4L\bigr)\breve x\,y^2+2\sqrt3\,(w+4\breve x)\,y^3 .
$$

*Proof.* $P_+\ge0$; the last two terms of $\mathcal E$ are nonnegative. $0\le\breve x\le2\le2w$, so $\lvert4w-4\breve x\rvert\le4w$, and by (E1)(E2) $\lvert(4w-4\breve x)\operatorname{Tr}R^3\rvert\le4w\cdot\tfrac{\sqrt3}2y^3=2\sqrt3\,wy^3$. $16\breve x\lvert\mathbf e^{\!\top}R^3\mathbf e\rvert\le16\breve x\lVert R\rVert_{\mathrm{op}}^3\le16(\tfrac{\sqrt3}2)^3\breve xy^3=6\sqrt3\,\breve xy^3$. $4\breve x\lvert\breve q\rvert y^2\le2\sqrt3\,\breve xy^3$. (E3) makes the last term nonnegative. ∎

**Lemma 4 (the Lipschitz constant of $\Phi$; manual derivation, the derivative also checked by symbolic computation).** For any two vectors of the first share, $\lVert\Phi(\mathbf b_1)-\Phi(\mathbf b_2)\rVert\le2\sqrt2\,\lvert\mathbf b_1-\mathbf b_2\rvert$.

*Proof.* At $\mathbf b=r\mathbf e_1\ne0$ ($\mathbf e_1$ a unit vector of the first share, coordinates in an orthonormal basis starting with it), the derivative in the direction $\mathbf h$ is

$$
D\Phi(\mathbf b)[\mathbf h]=2(\mathbf h\mathbf e_1^{\!\top}+\mathbf e_1\mathbf h^{\!\top})-2h_1\,\mathbf e_1\mathbf e_1^{\!\top}-\tfrac12h_1\,\Pi_1,\qquad \lVert D\Phi(\mathbf b)[\mathbf h]\rVert^2=3h_1^2+8(h_2^2+h_3^2+h_4^2)\le8\lvert\mathbf h\rvert^2 .
$$

(The diagonal entries are $\tfrac32h_1$ and three times $-\tfrac12h_1$; the other entries of the first row and column are $2h_i$.) A general $\mathbf b\ne0$ is reduced to this case by a rotation. If the segment avoids the origin, integrate along it; if it passes through the origin, split it there into two pieces: $\Phi$ is continuous at the origin ($\lVert\Phi(\mathbf b)\rVert=\sqrt3\lvert\mathbf b\rvert$), and the two lengths add up to $\lvert\mathbf b_1-\mathbf b_2\rvert$. ∎

## The perpendicular part of the cross-sheet block

**Lemma 5 (the terms of $B_\perp$ in $Q(\mathsf S^2)$ add up to something nonnegative; manual derivation, the two decompositions also checked by symbolic computation).** Let $\breve s<\tfrac12$, with the notation of Section 3.

- (i) $AB+BD=(A+\lambda_1(D))\boldsymbol\beta\,\mathbf u^{\!\top}+(AB_\perp+B_\perp D_\perp)$, and the two terms are Frobenius orthogonal, so $\lVert AB+BD\rVert^2=\lvert(A+\lambda_1(D))\boldsymbol\beta\rvert^2+\lVert AB_\perp+B_\perp D_\perp\rVert^2$.
- (ii) $Z=Z_{\boldsymbol\beta}+V_\perp$, and

$$
Q(\mathsf S^2)=\mathcal Q_{\boldsymbol\beta}+3\tau\,\boldsymbol\beta^{\!\top}\bigl(2A+(1+\lambda_1(D))\Pi_1\bigr)\boldsymbol\beta+2\langle Z_{\boldsymbol\beta},V_\perp\rangle+\lVert V_\perp\rVert^2-3\lVert AB_\perp+B_\perp D_\perp\rVert^2 .
$$

- (iii) If moreover $L\ge0$, $\breve x\le2$ and $2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\le12$, then $Q(\mathsf S^2)\ge m_QQ-\mathcal H$.

*Proof.* (i) $D=\lambda_1(D)\mathbf u\mathbf u^{\!\top}+D_\perp$, $D_\perp\mathbf u=0$, $B_\perp\mathbf u=0$, so $BD=\lambda_1(D)\boldsymbol\beta\mathbf u^{\!\top}+B_\perp D_\perp$. The second term vanishes when multiplied by $\mathbf u$ on the right, and $\langle\mathbf x\mathbf u^{\!\top},M\rangle=\mathbf x^{\!\top}M\mathbf u$, so the two terms are orthogonal. (ii) By Fact 4 (a), $(X^2+BB^{\!\top})_0=(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0+V_\perp$. Then use (i) and $\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2-\lvert(A+\lambda_1(D))\boldsymbol\beta\rvert^2=(1-\lambda_1(D))\,\boldsymbol\beta^{\!\top}\bigl(2A+(1+\lambda_1(D))\Pi_1\bigr)\boldsymbol\beta$. (iii) The second term of (ii) is nonnegative because $A\succeq0$. By (E5), $\lVert V_\perp\rVert\le\lVert B_\perp\rVert^2$; by (E4) and Fact 4 (a), $\lVert AB_\perp+B_\perp D_\perp\rVert\le(\lambda_1(A)+\tau)\lVert B_\perp\rVert$. So

$$
Q(\mathsf S^2)\ \ge\ \mathcal Q_{\boldsymbol\beta}-\bigl[2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\bigr]\lVert B_\perp\rVert^2 .
$$

By Corollary 1 and Fact 4 (c), $\mathcal Q_{\boldsymbol\beta}\ge m_QQ+3m_Q\lVert B_\perp\rVert^2-\mathcal H$, and $m_Q\ge4$ when $\breve x,L\ge0$. So the coefficient of $\lVert B_\perp\rVert^2$ is at least $12-2\lVert Z_{\boldsymbol\beta}\rVert-3(\lambda_1(A)+\tau)^2\ge0$. ∎

## The turning of the principal direction at the next beat

Let $\breve s<\tfrac12$ and $\breve s'<\tfrac14$. Let $\mathbf u'$ be the unit top eigenvector of $D'$ with the sign chosen so that $\langle\mathbf u,\mathbf u'\rangle\ge0$, and let $\vartheta$ be the angle between them. Write

$$
\tau'_{\mathbf u}=1-\mathbf u^{\!\top}D'\mathbf u,\qquad \omega=\frac{\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)}{\nu},\qquad \mathbf n=\Pi_{\mathbf u}^\perp N\mathbf u,\qquad \boldsymbol\beta'_0=B'\mathbf u,\qquad \bar x=\tfrac12\lvert\boldsymbol\beta'_0\rvert,\qquad \Delta\boldsymbol\beta=B'\mathbf u'-\boldsymbol\beta'_0,
$$

and $m_\perp=\lVert AB_\perp+B_\perp D_\perp\rVert_{\mathrm{op}}/\nu$. Expanding directly (also checked by symbolic computation): $\omega=(\operatorname{Tr}D_\perp^2+\lVert B_\perp\rVert^2)/\nu$, $\mathbf n=B_\perp^{\!\top}\boldsymbol\beta$, and by (G2) $\boldsymbol\beta'_0=c\,(A+\lambda_1(D))\boldsymbol\beta/\nu=2c\breve x\,\mathbf p/\nu$ (Fact 4 (e)), so $\bar x=c\breve x\,p/\nu$.

**Lemma 6 (the turning of the principal direction at the next beat; manual derivation, using only Facts 1, 3, 4 and Lemma 5 (i)).**

- (i) $\sin^2\vartheta\le\tau'_{\mathbf u}/(1-2\breve s')$.
- (ii) $\tau'_{\mathbf u}\le\breve s'/(1+c)+\omega+2\varepsilon\lvert\mathbf n\rvert/\nu$.
- (iii) $\lvert\Delta\boldsymbol\beta\rvert\le2\bar x\sin^2\vartheta+c\,m_\perp\sin\vartheta$.
- (iv) Assume further $\tau\le\breve s\le k_sc^2$, $\breve s'\le k_sc^2$, $\lVert B_\perp\rVert^2\le c\mathsf z\tau$, $\breve x\le k_xc$, $\bar x\le\bar x_{\max}$, $\mathsf z\le\mathsf z_{\max}$, $\lambda_1(A)+\tau\le\bar\lambda_A$, $\nu\ge\nu_{\min}$, and write $\chi=1/(1-2k_sc^2)$. Then $\lvert\Delta\boldsymbol\beta\rvert^2\le\Gamma_s\breve s'+\Gamma_\tau\tau$, where

$$
\Gamma_s=24\chi^2\bar x_{\max}^2\,k_sc^2,\qquad \Gamma_\tau=\frac{24\chi^2\bar x_{\max}^2\bigl[(k_sc^2+c\,\mathsf z_{\max})^2k_sc^2+16k_x^2c^3\mathsf z_{\max}\bigr]+2c^3\bar\lambda_A^2\,\mathsf z_{\max}}{\nu_{\min}^2}.
$$

*Proof.* (i) Write $\mathbf u=\cos\vartheta\,\mathbf u'+\sin\vartheta\,\mathbf u'_\perp$ with $\mathbf u'_\perp$ a unit vector perpendicular to $\mathbf u'$. The cross term vanishes ($D'\mathbf u'=\lambda_1(D')\mathbf u'$), so $\mathbf u^{\!\top}D'\mathbf u\le\lambda_1(D')\cos^2\vartheta+\lambda_2(D')\sin^2\vartheta$, that is $\sin^2\vartheta\,(\lambda_1(D')-\lambda_2(D'))\le\lambda_1(D')-\mathbf u^{\!\top}D'\mathbf u\le\tau'_{\mathbf u}$. By (E6), $\lambda_1(D')\ge1-\breve s'$ and $\lambda_2(D')\le1-\lambda_1(D')\le\breve s'$, so $\lambda_1(D')-\lambda_2(D')\ge1-2\breve s'>0$.

(ii) By (G2), $\tau'_{\mathbf u}=\operatorname{Tr}(\Pi_{\mathbf u}^\perp D')=c\,\omega+\varepsilon\,\mathcal T$ with $\mathcal T=\operatorname{Tr}(\Pi_{\mathbf u}^\perp\operatorname{diag}N)/\nu=\sum_jn_j(1-t_j^2)$; here $j$ runs over the four cells of the second share, $n_j=\mathbf f_j^{\!\top}N\mathbf f_j/\nu\ge0$, $\sum_jn_j=1$ and $t_j=\langle\mathbf f_j,\mathbf u\rangle$. Also $\breve s_{\mathrm d}=1-\sum_jn_j^2$, so $\mathcal T-\breve s_{\mathrm d}=\sum_jn_j(n_j-t_j^2)=\sum_jn_j\,\mathbf f_j^{\!\top}(N/\nu-\mathbf u\mathbf u^{\!\top})\mathbf f_j$. Split $N$ along $\mathbf u$ and $\Pi_{\mathbf u}^\perp$ and use $\mathbf u^{\!\top}N\mathbf u/\nu=1-\omega$:

$$
\frac N\nu-\mathbf u\mathbf u^{\!\top}=-\omega\,\mathbf u\mathbf u^{\!\top}+\frac{\mathbf u\mathbf n^{\!\top}+\mathbf n\mathbf u^{\!\top}}{\nu}+\frac{\Pi_{\mathbf u}^\perp N\Pi_{\mathbf u}^\perp}{\nu}.
$$

The first term contributes at most zero. The third contributes at most $\sum_j\mathbf f_j^{\!\top}\Pi_{\mathbf u}^\perp N\Pi_{\mathbf u}^\perp\mathbf f_j/\nu=\omega$ ($0\le n_j\le1$ and the summands are nonnegative). The second contributes $\tfrac2\nu\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle$, which by the Cauchy inequality is at most $\tfrac2\nu(\sum_jn_j^2t_j^2)^{1/2}\lvert\mathbf n\rvert\le2\lvert\mathbf n\rvert/\nu$ ($\sum_jn_j^2t_j^2\le\sum_jn_j=1$; $\mathbf n$ lies in the second share, so $\sum_j\langle\mathbf f_j,\mathbf n\rangle^2=\lvert\mathbf n\rvert^2$). So $\tau'_{\mathbf u}\le c\,\omega+\varepsilon(\breve s_{\mathrm d}+\omega+2\lvert\mathbf n\rvert/\nu)$. Finally, by (G4) and $\breve s(\mathsf S^2)\ge0$, $(1-c^2)\breve s_{\mathrm d}\le\breve s'$, and $\varepsilon/(1-c^2)=1/(1+c)$.

(iii) Write $\mathbf u'=\cos\vartheta\,\mathbf u+\sin\vartheta\,\mathbf u_\perp$ with $\mathbf u_\perp$ a unit vector perpendicular to $\mathbf u$. By (G2) and Lemma 5 (i), $B'\mathbf u_\perp=c\,(AB_\perp+B_\perp D_\perp)\mathbf u_\perp/\nu$, whose length is at most $c\,m_\perp$. So $\Delta\boldsymbol\beta=(\cos\vartheta-1)\boldsymbol\beta'_0+\sin\vartheta\,B'\mathbf u_\perp$; and $0\le\cos\vartheta\le1$, so $1-\cos\vartheta\le1-\cos^2\vartheta=\sin^2\vartheta$.

(iv) By (iii) and $\sin\vartheta\le1$, $\lvert\Delta\boldsymbol\beta\rvert^2\le8\bar x^2\sin^4\vartheta+2c^2m_\perp^2$. Term by term:

- By (i), $\sin^4\vartheta\le\chi^2\tau_{\mathbf u}'^2$; by (ii) and $(a+b+d)^2\le3(a^2+b^2+d^2)$, $\tau_{\mathbf u}'^2\le3\bigl[\breve s'^2+\omega^2+4\lvert\mathbf n\rvert^2/\nu^2\bigr]$, and $\breve s'^2\le k_sc^2\,\breve s'$.
- By Fact 4 (a), $\operatorname{Tr}D_\perp^2\le\tau^2$, so $\omega\le(\tau+c\mathsf z)\tau/\nu$ and $\omega^2\le(k_sc^2+c\,\mathsf z_{\max})^2k_sc^2\,\tau/\nu_{\min}^2$.
- $\lvert\mathbf n\rvert=\lvert B_\perp^{\!\top}\boldsymbol\beta\rvert\le\lVert B_\perp\rVert\cdot2\breve x$, so $4\lvert\mathbf n\rvert^2/\nu^2\le16k_x^2c^2\cdot c\,\mathsf z_{\max}\tau/\nu_{\min}^2$.
- $m_\perp\le(\lambda_1(A)+\tau)\lVert B_\perp\rVert/\nu$ ((E4) and Fact 4 (a)), so $2c^2m_\perp^2\le2c^3\bar\lambda_A^2\mathsf z_{\max}\tau/\nu_{\min}^2$.

Substituting gives the claim. ∎

$\lvert\mathbf n\rvert$ is only of order $\sqrt\tau$, so it can enter $\Gamma_\tau$ only after squaring; $\sin^2\vartheta$ itself is not linear in $\tau$, and only $\lvert\Delta\boldsymbol\beta\rvert^2$ is used below.

## The potential and the one-beat lemma

Take the parameters

$$
\delta=9c^3,\qquad \sigma=\frac1{2-\delta-4c^2},\qquad K=14,\qquad \kappa=K\sigma c^2,\qquad \sigma_s=\tfrac12,\qquad \Psi(\mathsf S)=L+\sigma Q+\sigma_s\breve s-\kappa\,\mathcal W ,
$$

where $\mathcal W=\breve xy^2+y^3$ is defined from the principal direction $\mathbf u$ of $\mathsf S$ itself. Auxiliary parameters: $h_1=h_2=\tfrac1{40}$, $h_3=\tfrac1{100}$. Window constants (values in the table of Section 8; those independent of $c$ are taken at $c_0$, with square roots replaced by rational upper bounds): $k_x=\sqrt{1+\tfrac54c_0^2}$, $w_{\max}=1+\tfrac54c_0^2$, $k_y=\sqrt{k_\alpha}+\sqrt{12}\,k_x$, $k_h=2w_{\max}\sqrt{k_\alpha}+\tfrac{\sqrt3}2c_0(k_\alpha+k_u)$, $k_1=2w_{\max}+16k_xc_0+\tfrac{\sqrt3}2k_yc_0$, $k_2=2+\tfrac54c_0^2+3k_xc_0+1.12\,k_yc_0$; those depending on $c$ are $\mathsf z_{\max}=4+5c^2$, $\nu_{\min}=1-k_sc^2$, $\nu_{\max}=1+k_uc^2$, $\iota=\nu_{\min}^{-2}$, $\bar\lambda_A=w_{\max}+\tfrac{\sqrt3}2\sqrt{k_\alpha}\,c+k_sc^2$.

**Lemma 7 (one beat; manual derivation, constants evaluated in exact rational arithmetic).** Let $0<c\le c_0=\tfrac1{10}$, $\mathsf S\succeq0$, $\operatorname{Tr}D=1$, arbitrary eight cells, and

- (H1) $0<L\le5c^2$;
- (H2) $\breve u\le k_uc^2$, $\alpha\le k_\alpha c^2$, $\breve s\le k_sc^2$;
- (H3) $\lVert B_\perp\rVert^2\le c\,\mathsf z\,\tau$;
- (H4) $\Psi(\mathsf S)>0$;
- (H5) $\breve s'\le k_sc^2$ at the next beat.

Then

$$
\text{(i)}\ \ L'\ \ge\ \frac{\Psi(\mathsf S)}{\sigma\nu}\ >\ 0,\qquad\qquad \text{(ii)}\ \ \Psi(\mathsf S')\ \ge\ \frac{2-\delta}{\nu}\,\Psi(\mathsf S)\ \ge\ \Theta\,\Psi(\mathsf S),\qquad \Theta=\frac{2-\delta}{1+k_uc^2}.
$$

(H5) is used only to make $\mathbf u'$ well defined and to give the bound on $\breve s'$ in Lemma 6 (iv); under the hypothesis of contradiction of Section 7 it holds automatically.

**Bounds implied by the hypotheses.** $k_sc^2\le k_sc_0^2<\tfrac14$, so $\breve s$ and $\breve s'$ are both less than $\tfrac14$ and $\mathbf u$, $\mathbf u'$ are well defined.

- $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert\le\tfrac12\sqrt{\breve u}\le k_xc$; $\tfrac14L\le\tfrac54c^2$, $w\le w_{\max}$; $\mathsf z\le\mathsf z_{\max}$;
- $y\le\lVert X\rVert+\lVert\Phi(\boldsymbol\beta)\rVert=\sqrt\alpha+\sqrt{12}\,\breve x\le k_yc$; $\tau\le\breve s\le k_sc^2$; $\nu_{\min}\le\nu\le\nu_{\max}$;
- by (E4)(E5), (E1) and $\lvert\boldsymbol\beta\rvert^2\le\breve u$, $\sqrt{\mathcal G}\le\lVert Z\rVert\le2w\sqrt\alpha+\tfrac{\sqrt3}2\alpha+\tfrac{\sqrt3}2\breve u\le k_hc$, and likewise $\lVert Z_{\boldsymbol\beta}\rVert\le k_hc$ ($\operatorname{diag}$ is a Frobenius orthogonal projection);
- $\lambda_1(A)\le w+\lVert X\rVert_{\mathrm{op}}\le w_{\max}+\tfrac{\sqrt3}2\sqrt{k_\alpha}\,c$, so $\lambda_1(A)+\tau\le\bar\lambda_A$;
- $\lvert\breve q\rvert\le\tfrac{\sqrt3}2k_yc<1$, $\lambda_1(D)\ge1-\breve s>\tfrac34$ and $w\ge1$, so $\varpi>0$ and $p=(\varpi^2+\lvert\mathbf r\rvert^2)^{1/2}$ satisfies $0\le p-\varpi\le\lvert\mathbf r\rvert$; also $\lambda_1(D)\le1$, so $p\le w+1+3\breve x+\lvert\breve q\rvert+\lvert\mathbf r\rvert\le2+\tfrac54c^2+3k_xc+1.12\,k_yc\le k_2$. Hence $\bar x=c\breve xp/\nu\le\bar x_{\max}=c\cdot k_xc\cdot k_2/\nu_{\min}$.

These use the conditions of the table in Section 8: $k_xc_0\le\tfrac8{13}$ (so $\breve x\le2$), $\tfrac{\sqrt3}2k_yc_0<1$, $k_sc_0^2<\tfrac14$, $c_0\mathsf z_{\max}\le1$, $\sigma\ge\tfrac12$.

*Proof of (i).* By (G1), $L'\nu\ge2L+Q+4\breve s$. $\delta+4c^2\ge0$, so $\sigma\ge\tfrac12$ and $\sigma(2L+Q)-(L+\sigma Q)=(2\sigma-1)L\ge0$. Hence $2L+Q\ge(L+\sigma Q)/\sigma=(\Psi+\kappa\mathcal W-\sigma_s\breve s)/\sigma\ge(\Psi-\sigma_s\breve s)/\sigma$ and $L'\nu\ge\Psi/\sigma+(4-\sigma_s/\sigma)\breve s\ge\Psi/\sigma$, the last step using $\sigma_s/\sigma\le2\sigma_s=1\le4$. Divide by $\nu>0$. ∎

*Proof of (ii).* In five steps.

*Step 0: the exact difference.* By (G1)(G3) and $1-(2-\delta)\sigma=-4c^2\sigma$,

$$
\begin{aligned}
\Psi'\nu-(2-\delta)\Psi={}&\delta L+\tfrac14L^2-4c^2\sigma Q+\frac{\sigma c^2\,Q(\mathsf S^2)}{\nu}+\frac{\sigma(1-c^2)\,\mathcal G}{\nu}\\
&+\bigl(4-(2-\delta)\sigma_s\bigr)\breve s+\sigma_s\nu\,\breve s'+(2-\delta)\kappa\,\mathcal W-\kappa\nu\,\mathcal W' .
\end{aligned}\tag{1}
$$

The condition of Lemma 5 (iii) is guaranteed by $2k_hc+3\bar\lambda_A^2\le12$ (condition [$B_\perp$] of the table). Dividing $Q(\mathsf S^2)\ge m_QQ-\mathcal H$ by $\nu>0$ and multiplying by $\sigma c^2>0$ keeps the direction of the inequality: $\sigma c^2Q(\mathsf S^2)/\nu\ge\sigma c^2m_QQ/\nu-\sigma c^2\mathcal H/\nu$. So the coefficients of $Q$ in (1) combine to $\sigma c^2\mu$ with $\mu=m_Q/\nu-4$.

*Step 1: the term in $Q$.* By Fact 4 (a) and $\nu=1+\breve u-\breve s$,

$$
\nu\mu=m_Q-4-4\breve u+4\breve s=8\breve x-13\breve x^2+\tfrac14L\,(8+L+11\breve x)+4\bigl(\breve s-\lVert B_\perp\rVert^2\bigr).
$$

By (H3) and $c\mathsf z\le c_0\mathsf z_{\max}\le1$, $\lVert B_\perp\rVert^2\le\tau\le\breve s$; also $\breve x\le\tfrac8{13}$ and $L\ge0$, so $\mu\ge0$ and the term is nonnegative when $Q\ge0$. When $Q<0$, (H4) gives $\sigma\lvert Q\rvert<L+\sigma_s\breve s-\kappa\mathcal W\le L+\sigma_s\breve s$; dropping the negative term of $\nu\mu$, $\nu\mu\le8\breve x+\tfrac14L(8+L+11\breve x)+4\breve s$; the bracket is nonnegative, and dividing by $\nu\ge\nu_{\min}$ uses $1/\nu\le1/\nu_{\min}$. So in both cases

$$
\sigma c^2\mu\,Q\ \ge\ -\frac{c^2}{\nu_{\min}}\Bigl[8\breve xL+\tfrac14L^2(8+L+11\breve x)+\Bigl(4L+\sigma_s\bigl(8\breve x+\tfrac14L(8+L+11\breve x)+4\breve s\bigr)\Bigr)\breve s\Bigr].
$$

*Step 2: a bound on the next $R'$ relative to a reference.* Write $\bar y=\lVert X'-\Phi(\boldsymbol\beta'_0)\rVert$. By Fact 4 (a)(b),

$$
Z=\breve x(2w+3\breve x)\,T_{\mathbf e}+Z_R+V_\perp,\qquad Z_R=2wR+\bigl(\breve x(T_{\mathbf e}R+RT_{\mathbf e})+R^2\bigr)_0 ,
$$

and by (E1)(E4) and $\lVert T_{\mathbf e}\rVert_{\mathrm{op}}=3$, $\lVert Z_R\rVert\le(2w+6\breve x+\tfrac{\sqrt3}2y)\,y$. Write $\mathbf e'=\mathbf p/p$; then $\Phi(\boldsymbol\beta'_0)=\bar xT_{\mathbf e'}$ and $\nu\Phi(\boldsymbol\beta'_0)=c\breve xp\,T_{\mathbf e'}$. By (G2),

$$
\nu\bigl(X'-\Phi(\boldsymbol\beta'_0)\bigr)=c\,Z_R+c\,V_\perp+c\breve x\bigl[\varpi_0T_{\mathbf e}-p\,T_{\mathbf e'}\bigr]+\varepsilon\operatorname{diag}Z,\qquad \varpi_0=2w+3\breve x .
$$

The bracket: $\varpi_0T_{\mathbf e}-pT_{\mathbf e'}=4(\varpi_0\mathbf e\mathbf e^{\!\top}-p\,\mathbf e'\mathbf e'^{\!\top})-(\varpi_0-p)\Pi_1$, $\lVert\Pi_1\rVert=2$, and $\lVert\varpi_0\mathbf e\mathbf e^{\!\top}-p\,\mathbf e'\mathbf e'^{\!\top}\rVert\le\lvert\varpi_0-p\rvert+p\lVert\mathbf e\mathbf e^{\!\top}-\mathbf e'\mathbf e'^{\!\top}\rVert=\lvert\varpi_0-p\rvert+\sqrt2\,\lvert\mathbf r\rvert$ (the norm of the difference of the projections onto two unit vectors is $\sqrt2$ times the sine of their angle, and $p$ times this sine is the part $\lvert\mathbf r\rvert$ of $\mathbf p$ perpendicular to $\mathbf e$). Also $\varpi_0-\varpi=\tfrac14L+\tau-\breve q$ and $0\le p-\varpi\le\lvert\mathbf r\rvert$. So

$$
\lVert\varpi_0T_{\mathbf e}-pT_{\mathbf e'}\rVert\le6\lvert\varpi_0-p\rvert+4\sqrt2\,\lvert\mathbf r\rvert\le\tfrac32L+6\tau+6\lvert\breve q\rvert+(6+4\sqrt2)\lvert\mathbf r\rvert\le\tfrac32L+6\tau+10\,y .
$$

The last step: on $\tfrac43\breve q^2+2\lvert\mathbf r\rvert^2\le y^2$, the Cauchy inequality gives $6\lvert\breve q\rvert+(6+4\sqrt2)\lvert\mathbf r\rvert\le\bigl(27+\tfrac12(6+4\sqrt2)^2\bigr)^{1/2}y=(61+24\sqrt2)^{1/2}y$, and $24\sqrt2\le39$ ($1152\le1521$). With $\lVert V_\perp\rVert\le\lVert B_\perp\rVert^2\le c\mathsf z\tau$ and $\lVert\varepsilon\operatorname{diag}Z\rVert\le\varepsilon\sqrt{\mathcal G}$, altogether

$$
\nu\,\bar y\ \le\ J_r+J_\tau+J_g,\qquad J_r=c\,k_1y+\tfrac32c\breve xL,\qquad J_\tau=c\,(6\breve x+c\,\mathsf z)\,\tau,\qquad J_g=\varepsilon\sqrt{\mathcal G},
$$

where $2w+6\breve x+\tfrac{\sqrt3}2y+10\breve x\le k_1$. Write $\bar y_{\max}=\bigl(c\,k_1k_yc+\tfrac32c\cdot k_xc\cdot5c^2+c(6k_xc+c\,\mathsf z_{\max})k_sc^2+k_hc\bigr)/\nu_{\min}$; then $\bar y\le\bar y_{\max}$.

*Step 3: $\mathcal W'$.* By Lemma 4, $y'=\lVert X'-\Phi(B'\mathbf u')\rVert\le\bar y+2\sqrt2\,\lvert\Delta\boldsymbol\beta\rvert$; and $\breve x'=\tfrac12\lvert B'\mathbf u'\rvert\le\bar x+\tfrac12\lvert\Delta\boldsymbol\beta\rvert$. For $a,b\ge0$ and $h>0$, convexity of $t\mapsto t^2$ and $t\mapsto t^3$, applied to $a+b$ written as the average of $a(1+h)$ and $b(1+h)/h$ with weights $\tfrac1{1+h}$ and $\tfrac h{1+h}$, gives $(a+b)^2\le(1+h)a^2+(1+\tfrac1h)b^2$ and $(a+b)^3\le(1+h)^2a^3+(1+\tfrac1h)^2b^3$. Also use $\tfrac12\lvert\Delta\boldsymbol\beta\rvert\bar y^2\le\tfrac1{4h_3}\lvert\Delta\boldsymbol\beta\rvert^2+\tfrac{h_3}4\bar y^4$ (arithmetic and geometric means), $\bar y^4\le\bar y_{\max}\bar y^3$ and $\lvert\Delta\boldsymbol\beta\rvert^3\le\Delta_{\max}\lvert\Delta\boldsymbol\beta\rvert^2$, where $\Delta_{\max}=\bigl((\Gamma_s+\Gamma_\tau)k_sc^2\bigr)^{1/2}$ comes from Lemma 6 (iv). With $h=h_1$ this gives

$$
\nu\,\mathcal W'\ \le\ (1+h_1)\,\nu\bar x\bar y^2+C_3\,\nu\bar y^3+K_\Delta\,\nu\lvert\Delta\boldsymbol\beta\rvert^2,
$$

$$
C_3=(1+h_1)\bigl(1+h_1+\tfrac{h_3}4\bar y_{\max}\bigr),\qquad K_\Delta=\frac{1+h_1}{4h_3}+8\Bigl(1+\frac1{h_1}\Bigr)\breve x'_{\max}+16\sqrt2\Bigl(1+\frac1{h_1}\Bigr)^2\Delta_{\max},\qquad \breve x'_{\max}=\bar x_{\max}+\tfrac12\Delta_{\max}.
$$

The premises of Lemma 6 (iv) all hold here (by the bounds implied by the hypotheses and by (H5)). Then use $\nu\bar x\bar y^2=c\breve xp\,\bar y^2\le\iota\,c\breve xk_2(J_r+J_\tau+J_g)^2$ and $\nu\bar y^3\le\iota(J_r+J_\tau+J_g)^3$, together with

$$
\begin{aligned}
(J_r+J_\tau+J_g)^2&\le2\mathcal G+2(1+h_2)\bigl(2c^2k_1^2y^2+\tfrac92c^2\breve x^2L^2\bigr)+2\Bigl(1+\frac1{h_2}\Bigr)c^2(6\breve x+c\,\mathsf z)^2k_sc^2\,\tau,\\
(J_r+J_\tau+J_g)^3&\le4k_hc\,\mathcal G+4(1+h_2)^2\bigl(4c^3k_1^3y^3+\tfrac{27}2c^3\breve x^3L^3\bigr)+4\Bigl(1+\frac1{h_2}\Bigr)^2c^3(6\breve x+c\,\mathsf z)^3(k_sc^2)^2\,\tau .
\end{aligned}
$$

These two lines first use the quadratic and cubic inequalities above ($h=1$ to separate $J_g$, $h=h_2$ to separate $J_r$ and $J_\tau$), then $J_g^2\le\mathcal G$, $J_g^3\le\sqrt{\mathcal G}\,\mathcal G\le k_hc\,\mathcal G$, $J_r^2\le2c^2k_1^2y^2+\tfrac92c^2\breve x^2L^2$, $J_r^3\le4c^3k_1^3y^3+\tfrac{27}2c^3\breve x^3L^3$, $\tau^2\le k_sc^2\tau$. Finally $\nu\lvert\Delta\boldsymbol\beta\rvert^2\le\nu_{\max}(\Gamma_s\breve s'+\Gamma_\tau\tau)$. So $\kappa\nu\mathcal W'$ is at most a nonnegative combination of $\mathcal G$, $\breve xy^2$, $y^3$, $\breve x^3L^2$, $\tau$, $\breve s'$.

*Step 4: putting it together.* Substitute Steps 1 to 3 in (1) and collect terms in $L$, $L^2$, $\mathcal G$, $\breve xy^2$, $y^3$, $\breve s$, $\breve s'$; use $\tau\le\breve s$, $L^3\le5c^2L^2$, the upper bounds $\breve x\le k_xc$, $L\le5c^2$, $w\le w_{\max}$, $\mathsf z\le\mathsf z_{\max}$, $\breve s\le k_sc^2$ on the state quantities, and $1/\nu\le1/\nu_{\min}$, $1/\nu^2\le\iota$, $\nu\le\nu_{\max}$, $4-(2-\delta)\sigma_s\ge4-2\sigma_s$, $\sigma_s\nu\ge\sigma_s\nu_{\min}$. The right-hand side of (1) is at least

$$
c^3L\,\mathfrak b_1+L^2\,\mathfrak b_2+\sigma\,\mathcal G\,\mathfrak b_3+\sigma c^2\,\breve xy^2\,\mathfrak b_4+\sigma c^2\,y^3\,\mathfrak b_5+\breve s\,\mathfrak b_6+\breve s'\,\mathfrak b_7 ,
$$

$$
\begin{aligned}
\mathfrak b_1&=9-\frac{8k_x}{\nu_{\min}},\\
\mathfrak b_2&=\frac14-\frac{c^2(8+5c^2+11k_xc)}{4\nu_{\min}}-\kappa\iota\Bigl[9(1+h_1)(1+h_2)c^3k_2(k_xc)^3+270(1+h_2)^2C_3c^5(k_xc)^3\Bigr],\\
\mathfrak b_3&=\frac{1-c^2}{\nu_{\max}}-Kc^2\iota\bigl[2(1+h_1)\,c\,k_xc\,k_2+4C_3k_hc\bigr],\\
\mathfrak b_4&=K(2-\delta)-\frac{20+5k_xc+\tfrac{115}4c^2}{\nu_{\min}}-4K\iota(1+h_1)(1+h_2)c^3k_2k_1^2,\\
\mathfrak b_5&=K(2-\delta)-\frac{2\sqrt3\,(w_{\max}+4k_xc)}{\nu_{\min}}-16K\iota\,C_3(1+h_2)^2c^3k_1^3,\\
\mathfrak b_6&=4-2\sigma_s-\frac{c^2}{\nu_{\min}}\Bigl[20c^2+\sigma_s\bigl(8k_xc+\tfrac54c^2(8+5c^2+11k_xc)+4k_sc^2\bigr)\Bigr]-\kappa\nu_{\max}K_\Delta\Gamma_\tau\\
&\qquad-\kappa\iota\Bigl[2(1+h_1)\Bigl(1+\frac1{h_2}\Bigr)c^3\,k_xc\,k_2\,(6k_xc+c\,\mathsf z_{\max})^2k_sc^2+4\Bigl(1+\frac1{h_2}\Bigr)^2C_3c^3(6k_xc+c\,\mathsf z_{\max})^3(k_sc^2)^2\Bigr],\\
\mathfrak b_7&=\sigma_s\nu_{\min}-\kappa\nu_{\max}K_\Delta\Gamma_s .
\end{aligned}
$$

Where the terms come from: $\mathfrak b_1$ is $\delta L$ and the $8\breve xL$ of Step 1; $\mathfrak b_2$ is $\tfrac14L^2$, the $\tfrac14L^2(8+L+11\breve x)$ of Step 1, and, from Step 3, $\kappa(1+h_1)\iota c\breve xk_2\cdot2(1+h_2)\tfrac92c^2\breve x^2L^2$ and $\kappa C_3\iota\cdot4(1+h_2)^2\tfrac{27}2c^3\breve x^3L^3$ (the latter with $L^3\le5c^2L^2$, $4\cdot\tfrac{27}2\cdot5=270$); $\mathfrak b_3$ is the $\sigma(1-c^2)\mathcal G/\nu$ of (1) and the two $\mathcal G$ terms of Step 3 ($\kappa=K\sigma c^2$); $\mathfrak b_4$ is $(2-\delta)\kappa\breve xy^2$, the first term of $-\sigma c^2\mathcal H/\nu$ and the $y^2$ term of Step 3; $\mathfrak b_5$ is $(2-\delta)\kappa y^3$, the second term of $\mathcal H$ and the $y^3$ term of Step 3; $\mathfrak b_6$ is $(4-(2-\delta)\sigma_s)\breve s$, the $\breve s$ term of Step 1 ($4L\le20c^2$) and all $\tau$ terms of Step 3; $\mathfrak b_7$ is $\sigma_s\nu\breve s'$ and the $\breve s'$ term of $K_\Delta$. Substituting the numbers of the table of Section 8 at $c=c_0$,

$$
\mathfrak b_1\ge0.585,\quad \mathfrak b_2\ge0.226,\quad \mathfrak b_3\ge0.277,\quad \mathfrak b_4\ge2.37,\quad \mathfrak b_5\ge1.22,\quad \mathfrak b_6\ge1.15,\quad \mathfrak b_7\ge0.352 .
$$

The factors in front of the seven coefficients are all nonnegative, so the right-hand side of (1) is nonnegative, that is $\Psi'\nu\ge(2-\delta)\Psi$. By (H4) and $\nu\le\nu_{\max}$, $\Psi'\ge(2-\delta)\Psi/\nu\ge\Theta\Psi$. ∎

**Why substituting only at $c=c_0$ suffices.** Each condition above is written as "positive part minus negative part".

- The negative part is built by addition and multiplication from positive powers of $c$, the numbers $k_u,k_\alpha,k_s,k_x,k_y,k_h,k_1,k_2,w_{\max},K,h_1,h_2,h_3,\sigma_s$, which do not depend on $c$, and $\sigma,\kappa,\nu_{\min}^{-1},\iota,\chi,\nu_{\max},\mathsf z_{\max},\bar\lambda_A,\bar y_{\max},\bar x_{\max},\Gamma_s,\Gamma_\tau,\Delta_{\max},\breve x'_{\max},K_\Delta,C_3$. All of these are nonnegative, nondecreasing functions of $c$: the denominator $2-9c^3-4c^2$ of $\sigma$ decreases with $c$; $\nu_{\min}=1-k_sc^2$ and $1-2k_sc^2$ decrease with $c$ and stay positive, so $\nu_{\min}^{-1},\iota,\chi$ increase with $c$; the rest are polynomials with nonnegative coefficients, their quotients (with denominators decreasing in $c$) and square roots. So the negative part on $(0,c_0]$ is at most its value at $c_0$.
- The positive part is replaced by its lower bound on $(0,c_0]$: the $9$ of $\mathfrak b_1$, the $\tfrac14$ of $\mathfrak b_2$, the $4-2\sigma_s$ of $\mathfrak b_6$, the $12$ of condition [$B_\perp$], the $15$ of (B1), and the $1$ and $\sigma_s$ of the start are constants; the $(1-c^2)/\nu_{\max}$ of $\mathfrak b_3$, the $K(2-\delta)$ of $\mathfrak b_4$ and $\mathfrak b_5$, the $\sigma_s\nu_{\min}$ of $\mathfrak b_7$, the $\tfrac12(1-c^2)$ of the start and $\Theta=(2-\delta)/\nu_{\max}$ decrease with $c$ and are taken at $c_0$. $\sigma\ge\tfrac12$ holds for every $c$; the start uses this lower bound, not $\sigma(1-c^2)$ (which increases with $c$).
- The left-hand sides of the side conditions $k_xc\le\tfrac8{13}$, $\tfrac{\sqrt3}2k_yc<1$, $k_sc^2<\tfrac14$, $c\,\mathsf z_{\max}\le1$ increase with $c$.

So the check at $c_0$ in Section 8 holds for all $0<c\le c_0$.

## Proof of the theorem

Let $0<c\le\tfrac1{10}$, $\mathsf z_0>4$, and an arbitrary sequence of eight cells. Suppose the first share does not win. By item 3 of Result 8 of J.5, $\mathsf z_n\le r_Q(c)$ for every $n\ge0$; by Fact 2, $L_n=\mathsf z_n-4<5c^2$. Write $\Psi_n=\Psi(\mathsf S_n)$, and likewise $\nu_n$, $\mathbf u_n$ and so on.

**Induction on $n\ge0$ for $L_n>0$ and $\Psi_n>0$.** Assume $L_n>0$ and $\Psi_n>0$. Beat $n$ satisfies the hypotheses of Lemma 7:

- (H1): $L_n>0$ and $L_n<5c^2$.
- (H2): Lemma 2, with $L_n>0$, $L_{n+1}\le5c^2$ and (M1) (Lemma 1).
- (H3): (M2) of Lemma 1 with $\mathbf g=\mathbf u_n$, for which $1-\mathbf g^{\!\top}D\mathbf g=\tau$.
- (H4): the induction hypothesis.
- (H5): Lemma 7 (i) uses only (H1) to (H4) and gives $L_{n+1}>0$; Lemma 2 applied to beat $n+1$ ($L_{n+2}\le5c^2$) then gives $\breve s_{n+1}\le k_sc^2$.

So Lemma 7 gives $L_{n+1}>0$ and $\Psi_{n+1}\ge\Theta\Psi_n>0$.

**The start $n=0$.** $L_0=\mathsf z_0-4>0$. Write $\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$ and $\mathbf d_0=\Pi_2v/\sqrt{\gamma_2}$, so $\lvert\mathbf d_0\rvert=1$, $\lvert\mathbf a_0\rvert^2=\mathsf z_0$, and the three blocks of the normalised $\mathsf S_0$ are

$$
A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top}),\qquad B=c\,\mathbf a_0\mathbf d_0^{\!\top},\qquad D=c\,\mathbf d_0\mathbf d_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf d_0\mathbf d_0^{\!\top}).
$$

Beat $0$ satisfies (H2) (Lemma 2, $L_1\le5c^2$), so $\breve s_0\le k_sc^2$, $\breve x_0\le k_xc$, $y_0\le k_yc$.

- $\breve u_0=c^2\mathsf z_0$. $(\mathbf a_0\mathbf a_0^{\!\top})_0=\tfrac14\mathsf z_0T_{\mathbf e}$ with $\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$; write $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$. By Fact 2 of J.5.21 (with $\rho=\rho_0/\gamma_2$), $Q_0=c^2\bigl(\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0\bigr)+(1-c^2)\lVert\Delta_0\rVert^2=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$.
- Let $\phi_0$ be the angle between $\mathbf d_0$ and $\mathbf u_0$, with the sign of $\mathbf u_0$ chosen so that $\langle\mathbf d_0,\mathbf u_0\rangle\ge0$. $\boldsymbol\beta_0=c\,\mathbf a_0\cos\phi_0$, $\breve x_0=\tfrac c2\sqrt{\mathsf z_0}\cos\phi_0$, and $\mathbf e$ is still taken as $\mathbf a_0/\lvert\mathbf a_0\rvert$ (when $\cos\phi_0=0$, $\boldsymbol\beta_0=0$ and $\mathbf e$ may be taken this way).
- $X_0=c\,(\mathbf a_0\mathbf a_0^{\!\top})_0+\varepsilon\Delta_0$, so $R_0=c\bigl(\tfrac14\mathsf z_0-\tfrac12\sqrt{\mathsf z_0}\bigr)T_{\mathbf e}+\tfrac c2\sqrt{\mathsf z_0}\,(1-\cos\phi_0)\,T_{\mathbf e}+\varepsilon\Delta_0$. Both coefficients are nonnegative, $\tfrac14\mathsf z_0-\tfrac12\sqrt{\mathsf z_0}=\dfrac{\sqrt{\mathsf z_0}\,L_0}{4(\sqrt{\mathsf z_0}+2)}\le\tfrac14L_0$, and $1-\cos\phi_0\le\sin^2\phi_0$. With $\lVert T_{\mathbf e}\rVert^2=12$ and $(a+b+d)^2\le3(a^2+b^2+d^2)$,

$$
y_0^2\ \le\ 3\Bigl[\tfrac34c^2L_0^2+3c^2\mathsf z_0\sin^4\phi_0+\lVert\Delta_0\rVert^2\Bigr].
$$

- Write $t_j=\langle\mathbf f_j,\mathbf d_0\rangle$ (the four cells of the second share). $\mathbf d_0^{\!\top}D\mathbf d_0=c+\varepsilon\sum_jt_j^4$, and by the identity in the proof of Fact 1, $\breve s_0=1-c^2-(1-c^2)\sum_jt_j^4$, so $1-\mathbf d_0^{\!\top}D\mathbf d_0=\varepsilon(1-\sum_jt_j^4)=\breve s_0/(1+c)$. As in the proof of Lemma 6 (i), $\sin^2\phi_0\,(1-2\breve s_0)\le1-\mathbf d_0^{\!\top}D\mathbf d_0$, so $\sin^4\phi_0\le\sin^2\phi_0\le\chi\,\breve s_0$.
- $\mathcal W_0=(\breve x_0+y_0)y_0^2\le(k_x+k_y)c\,y_0^2$ and $\sigma Q_0\ge\tfrac12(1-c^2)\lVert\Delta_0\rVert^2$ (dropping the nonnegative $\tfrac34\sigma c^2\mathsf z_0L_0$).

Combining these with $L_0\le5c^2$ and $\mathsf z_0\le\mathsf z_{\max}$,

$$
\Psi_0\ \ge\ L_0\Bigl[1-\tfrac94\kappa(k_x+k_y)c^3\cdot5c^2\Bigr]+\lVert\Delta_0\rVert^2\Bigl[\tfrac12(1-c^2)-3\kappa(k_x+k_y)c\Bigr]+\breve s_0\Bigl[\sigma_s-9\kappa(k_x+k_y)c^3\,\mathsf z_{\max}\chi\Bigr].
$$

Substituting the numbers of the table at $c_0$, the three brackets are at least $0.99993$, $0.308$, $0.475$ in that order. So $\Psi_0\ge0.99993\,L_0>0$.

**The contradiction.** By induction $\Psi_n\ge\Theta^n\Psi_0$; by Lemma 7 (i), $L_{n+1}\ge\Psi_n/(\sigma\nu_n)\ge\Theta^n\Psi_0/(\sigma\nu_{\max})\to\infty$, contradicting $L_{n+1}<5c^2$. So at some beat $\mathsf z_n>r_Q(c)$, and by item 3 of Result 8 of J.5 the first share wins.

**The quantitative growth.** Without the hypothesis of contradiction, assume only that $\mathsf z_0,\dots,\mathsf z_{n+1}$ all lie at or below $r_Q(c)$. The argument above uses only $L_0,\dots,L_{n+1}\le5c^2$: the estimate at the start uses $L_1\le5c^2$; Lemma 7 holds in full at beats $0$ to $n-1$ ((H5) at beat $m$ uses $L_{m+2}\le5c^2$), giving $\Psi_n\ge\Theta^n\Psi_0$; at beat $n$ only Lemma 7 (i) is used, and it does not use (H5). So $L_{n+1}\ge\Theta^n\Psi_0/(\sigma\nu_{\max})$. $\sigma$ and $\nu_{\max}$ increase with $c$ and $\Theta$ decreases with $c$, so $\sigma\nu_{\max}\le0.512558\cdot1.0405\le0.53332$, $\Theta\ge1.9135$, and $0.99993/0.53332\ge1.87$. This is the inequality of the theorem. ∎

## Table of constants

$c_0=\tfrac1{10}$, parameters $K=14$, $\sigma_s=\tfrac12$, $h_1=h_2=\tfrac1{40}$, $h_3=\tfrac1{100}$. Upper bounds are rounded up and lower bounds down; each number is computed from its formula with the earlier numbers of the table substituted, and every step of the text uses these numbers.

| Quantity | Formula | Value on this page | Where |
| --- | --- | --- | --- |
| $k_u$, $k_\alpha$, $k_s$ | $4+5c_0^2$, $5(1+k_uc_0^2)+3k_u$, $\tfrac14k_\alpha$ | $4.05$, $17.3525$, $4.338125$ | Lemma 2 |
| $w_{\max}$, $\mathsf z_{\max}$ | $1+\tfrac54c_0^2$, $4+5c_0^2$ | $1.0125$, $4.05$ | Section 6 |
| $\nu_{\min}$, $\nu_{\max}$, $\iota$ | $1-k_sc_0^2$, $1+k_uc_0^2$, $\nu_{\min}^{-2}$ | $0.95661875$, $1.0405$, $\le1.09276$ | Section 6 |
| $k_x$, $k_y$ | $\sqrt{1+\tfrac54c_0^2}$, $\sqrt{k_\alpha}+\sqrt{12}\,k_x$ | $\le1.006231$, $\le7.65132$ | Section 6 |
| $k_h$, $k_1$, $k_2$ | see Section 6 | $\le10.2890$, $\le4.29760$, $\le3.17132$ | Section 6 |
| $\bar\lambda_A$, $\chi$ | $w_{\max}+\tfrac{\sqrt3}2\sqrt{k_\alpha}c_0+k_sc_0^2$, $(1-2k_sc_0^2)^{-1}$ | $\le1.41664$, $\le1.09501$ | Lemma 6 |
| $\sigma$, $\kappa$ | $(2-9c_0^3-4c_0^2)^{-1}$, $14\sigma c_0^2$ | $\le0.512558$, $\le0.0717582$ | Section 6 |
| $\bar y_{\max}$, $\bar x_{\max}$ | Step 2 of Lemma 7, $c_0^2k_xk_2/\nu_{\min}$ | $\le1.42466$, $\le0.0333580$ | Lemma 7 |
| $\Gamma_s$, $\Gamma_\tau$ | Lemma 6 (iv) | $\le0.00138917$, $\le0.0203647$ | Lemma 6 |
| $\Delta_{\max}$, $\breve x'_{\max}$ | $((\Gamma_s+\Gamma_\tau)k_sc_0^2)^{1/2}$, $\bar x_{\max}+\tfrac12\Delta_{\max}$ | $\le0.0307200$, $\le0.0487180$ | Lemma 7 |
| $K_\Delta$, $C_3$ | Step 3 of Lemma 7 | $\le1210.10$, $\le1.05429$ | Lemma 7 |
| $\Theta$ | $(2-9c_0^3)/\nu_{\max}$ | $\ge1.9135$ | Lemma 7 |

Conditions (all must be positive), with their lower bounds at $c_0$: the $15-390c_0^2-525c_0^4\ge11.04$ of (B1); $\tfrac8{13}-k_xc_0\ge0.514$; $2-k_xc_0\ge1.89$; $1-\tfrac{\sqrt3}2k_yc_0\ge0.337$; $\sigma-\tfrac12\ge0.0125$; $\tfrac14-k_sc_0^2\ge0.206$; $1-c_0\mathsf z_{\max}\ge0.595$; the $12-2k_hc_0-3\bar\lambda_A^2\ge3.92$ of [$B_\perp$]; $\mathfrak b_1$ to $\mathfrak b_7$ in Step 4 of Lemma 7; the three brackets of the start, $\ge0.99993$, $0.308$, $0.475$. Among $\mathfrak b_1$ to $\mathfrak b_7$, the smallest margins relative to the positive parts are those of $\mathfrak b_5$ (about $4.4\%$), $\mathfrak b_1$ (about $6.5\%$) and $\mathfrak b_4$ (about $8.5\%$). These numbers were also checked by direct substitution at the twenty rational points $c=\tfrac k{200}$ of $(0,c_0]$: the negative part of each condition never exceeds its value at $c_0$, and the positive part is never below the lower bound used.

## What is not yet proved

- Intermediate retention rates. Against arbitrary eight cells split by share at every beat, the pure-state threshold is proved to be exactly $\tfrac15$ only on $0<c\le\tfrac{139}{400}$ (this page proves $0<c\le\tfrac1{10}$, and [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) extends this to $0<c\le\tfrac{139}{400}$ by a computer-assisted proof) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of J.5.20); on $\tfrac{139}{400}<c<\tfrac{39}{40}$ there is no proof, and no counterexample has been found (Section 9 of J.5.16). With gates only, $0<c\le\tfrac13$ is already covered by Theorem S of J.5.16.
- The reach of the method of this page (exact computation). With the same bounds and the parameters changed to $K=\tfrac{35}2$, $\sigma_s=\tfrac14$, $h_1=h_2=\tfrac1{40}$, $h_3=\tfrac1{200}$, all conditions still hold at $c_0=\tfrac{51}{500}$; at $c_0=\tfrac{103}{1000}$, each of the 918 parameter sets with $K\in\{8,\tfrac{17}2,\dots,\tfrac{49}2\}$, $\sigma_s\in\{\tfrac14,\tfrac12,1\}$, $h_1=h_2\in\{\tfrac1{80},\tfrac1{40},\tfrac1{20}\}$, $h_3\in\{\tfrac1{200},\tfrac1{100},\tfrac1{50}\}$ violates at least one condition, the failing ones being among $\mathfrak b_3$, $\mathfrak b_5$, $\mathfrak b_4$, $\mathfrak b_6$, $\mathfrak b_7$: $\mathfrak b_5$ needs $K$ large and $\mathfrak b_3$ needs $K$ small. This is only the reach of these coarse bounds, not a boundary of the true threshold. The coarse points are $\alpha\le k_\alpha c^2$ ($k_\alpha\approx17.4$), $\lVert Z\rVert\le k_hc$ ($k_h\approx10.3$), the cubic inequalities of Step 3, and the factor $\iota\approx1.093$ caused by $\nu$ being allowed below $1$.
- Hypothesis (H5) of Lemma 7 concerns the next beat. Under the hypothesis of contradiction of Section 7 it holds automatically, so the proof of the theorem is complete; but Lemma 7 itself is not a pure one-beat statement valid for arbitrary eight cells.
- The term $\tfrac12\breve s$ in the potential is needed by the proof. Numerically (`NUM`, $c=0.1$, 60 hill climbs), with it removed the minimum of the one-beat ratio $\Psi'\nu/((2-\delta)\Psi)$ is $1.0000013$ and no failure was found; this does not show that it can be removed.
- Mixed initial states. The proof uses purity only at the start ($\Psi_0\ge0.99993\,L_0$); Lemma 7 holds for general states. This page has no criterion for when a mixed initial state has $\Psi_0>0$ for every choice of eight cells at the first beat; for the lead needed by general states see Section 6 of J.5.13.
