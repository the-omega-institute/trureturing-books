# J.5.24 The Pure-State Threshold up to Retention $\tfrac15$ {#sec-klein64-threshold-retention-fifth}

The conjecture of Section 9 of [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) says: for a pure state with $\gamma_2<\tfrac15$ the first share wins. When the adversary chooses arbitrary eight cells split by share at every beat, it is proved in the full eight-dimensional model (four cells in each share, the adversary choosing an orthonormal basis of each share at every beat) on $0<c\le\tfrac1{10}$ ([J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention)) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of [J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)); in the reduced model in which the second share occupies one cell, [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) proves it up to $0<c\le\tfrac7{20}$. This page extends the range in the full model to $0<c\le\tfrac15$: there a pure initial state with $0<\gamma_2<\tfrac15$ makes the first share win against every sequence of eight cells split by share (the theorem of Section 1); together with Corollary F in Section 7 of J.5.16, the pure-state threshold on this range is exactly $\tfrac15$ (the corollary of Section 1). Compared with J.5.22, the range of this page contains its range, but the type of evidence differs: J.5.22 is a manual derivation with constants computed in exact rationals, and it also gives a quantitative lower bound on the growth of the weight ratio per beat; this page relies on an interval-arithmetic certificate. So on $0<c\le\tfrac1{10}$ the conclusion of J.5.22 is not superseded. Compared with J.5.23, the model of this page is wider (the adversary also chooses the basis of the second share, and the block of the second share can spread out) and the range narrower. The proof combines the methods of the two pages: the potential-function argument and the coordinates, exact expansions and box certificate of Sections 3 to 7 of J.5.23 are used for the column of the cross-sheet block along the principal direction of the second share, and the three devices of J.5.22 for the block of the second share not being of rank one are used for the rest. If the first share does not win, item 3 of Result 8 of J.5 confines the weight ratio at every beat to the window $(4,r_Q(c)]$; inside the window the potential $\mathcal U=L+bQ+\tfrac12\breve s-kc^2\breve x\tilde y^2$ is multiplied by at least the constant $g=\tfrac{33}{32}$ per beat, and it is also bounded there; the two facts contradict each other. For the full model, $\tfrac15<c<\tfrac{39}{40}$ remains a conjecture (Section 9).

Evidence. The theorem is a computer-assisted proof. Its structure, namely Facts 1 to 3, Lemmas 1 to 9 and the argument of Section 8, is a manual derivation; Facts 1 to 3 and (M1)(M2) of Lemma 1 are quoted from published pages, (M3) of Lemma 1 and Lemmas 2 to 9 are proved on this page, and every step taken from elsewhere names its source. The identities newly written on this page (the one-beat difference (D), the expansions of $B'\mathbf u$ and $\boldsymbol\delta$, $\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert=4\sqrt2\sin\vartheta_{\mathbf p}$, and the decomposition of $n_j$) are also checked by symbolic computation (exact computation, all residuals zero). The two remaining families of inequalities are verified for one set of constants on three segments covering $0\le c\le\tfrac15$. The first is a box inequality in seven variables (Section 7), verified with interval arithmetic and bisection by two independently written implementations: in the first, the endpoints are double-precision floating-point numbers moved outward by one unit in the last place at every step; it verifies all three segments and three regions, all passing, and the same formulas were recomputed leaf by leaf with integer fixed-point interval arithmetic (endpoints are exact rationals), all three segments and three regions passing; the second is written separately from the same formulas as this page (without using the code of the first, and without rederiving the formulas), runs under the hardware's upward rounding, and verifies all three segments and three regions, all passing. The second family consists of two scalar coefficients (Section 7), verified with interval arithmetic with exact rational endpoints over each whole segment of $c$, all positive; their values are reproduced by an independently written exact rational program. The side conditions (S1) to (S5) are checked in exact rational arithmetic (square roots replaced by rational upper bounds). To make sure the certificate is not vacuous: with $k$ replaced by $6$, or $h_{12}$ by $4$ or $32$, or the lower end of $\nu_o$ widened to $-0.0871$, the box certificate cannot be completed; with $k$ replaced by $30$, or the coefficient of $\breve s$ in the potential by $\tfrac18$, some coefficient in the scalar certificate gets a negative lower bound. The corollary is a manual derivation. The results relied on are: the second condition of item 3 of Result 8 of J.5 (manual derivation, a premise of this page); Lemma 20, example (2), Theorem F and Corollary F in Section 7 of J.5.16; Facts 1 and 2 in Section 2 of J.5.21; Fact 1, Lemma 1 and Fact 3 in Section 2, Fact 4 in Section 3, Lemma 5 in Section 4 and Lemma 6 in Section 5 of J.5.22; Fact 3 in Section 2, Lemmas 1, 2 and Fact 4 in Section 3, Lemma 3 in Section 4, Lemma 4 with its steps 2 and 3 in Section 5, and the cases of Section 6 of J.5.23. Numerical tests (`NUM`): (a) An adversarial search for one beat: on general states (not required to be reachable, only required to satisfy $0<L\le L_Q(c)$, $L'\le L_Q(c)$, the memory inequalities (M1)(M2)(M3), $\breve s<\tfrac12$ and $\mathcal U>0$; $L''\le L_Q(c)$ is not required, so the searched range is wider than the hypotheses of Lemma 7), at each of $c=0.05,0.1,0.15,0.2$, $1200$ hill-climbing steps from each of $200$ starting points, including states with $\mathcal U$ close to zero, with $Q\approx0$, and with only the tensor component and $B_\perp$ close to the memory bounds; no state with $\mathcal U'<g\,\mathcal U$ was found, and the smallest $\mathcal U'/\mathcal U$ seen is about $1.47$. (b) A further, independently written adversarial search: $30$ searches at $c=0.2$ and $1$ at $c=0.1$, $487$ feasible starting points in all, $700$ hill-climbing steps each, with objectives covering the intermediate inequalities of Sections 5 and 6, the lower bound of Lemma 8, $E_{\boldsymbol\beta}\ge0$ and $\mathcal U'\ge g\,\mathcal U$. Seven of the eight selected worst points were recomputed from the matrices with fifty digits, all with positive margin (the one for $\mathcal U'\ge g\,\mathcal U$ was not recomputed); no search found a violation, and the smallest $\mathcal U'/\mathcal U$ seen is about $1.64$. This search has two gaps: the largest $\breve s$ found on feasible states is only $0.0215$, about a third of the window bound $\breve s_{\max}\approx0.0677$ (at $c=0.2$), so states near this bound are covered only by the certificate; the $47$ final states of two searches aimed specifically at $Q_{\boldsymbol\beta}<0$ all satisfy $Q_{\boldsymbol\beta}>0$, no feasible state with $Q_{\boldsymbol\beta}<0$ was found, and this branch is covered only by the proof and the certificate. (c) Reachable trajectories: pure initial states with $\Pi_1v$ unbiased with respect to the basis of the first share at the first beat and $\Pi_2v$ close to one basis vector of the second share at the first beat (such trajectories can stay in the window), $40$ trajectories at each of $c=0.05,0.1,0.15,0.2$, the adversary taking at every beat, among $60$ candidate sets of eight cells, the one minimising $\mathcal U'/\mathcal U$; no violation (inside the window $\mathcal U>0$, $L>0$ and the memory inequalities hold), the smallest $\mathcal U'/\mathcal U$ inside the window is $2.0102$, $1.9231$, $2.0010$, $1.9381$ in turn, and every trajectory stays in the window for at most $7$ beats. All conclusions start from the way J.5 attaches the labels to the retaining gate (`MODEL`).

**Notation.** From [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat), with the same meaning: the retention rate $c=1-\eta$, the diagonal blocks $A,D$ and the cross-sheet block $B$, and $r_Q(c)$ of item 3 of Result 8. From [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant), with the same meaning: $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ of Section 8; "win" means that the weight of the lighter share tends to zero. From [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one), with the same meaning: $\varepsilon=1-c$. From J.5.16, with the same meaning: the eight cells split by share $\mathbf f_1,\dots,\mathbf f_8$ of Section 7 (the first four in the first share) and $\operatorname{diag}$, $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$ ($\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$), $\lambda_i(\cdot)$ (the $i$-th largest eigenvalue), Lemma 20, example (2), Theorem F, Corollary F and its $\mathsf r_1,\mathsf r_2$. From [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum), with the same meaning: $(\cdot)_0$ of Section 2 (the traceless part of a matrix on the first share), $Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ and Facts 1, 2. From J.5.22, with the same meaning: $w,L,X,\alpha,N,\nu,Z,\mathcal G,\breve s_{\mathrm d},\Omega,\Omega_{11},\Omega_{12},\Omega_{22},\Xi,t,\mathbf g,\Pi^\perp$ and (G1) to (G4), (M1)(M2), (E1) to (E6) of Section 2; $\mathbf u,\tau,D_\perp,\Pi_{\mathbf u}^\perp,\boldsymbol\beta,B_\perp,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,\mathsf S_{\boldsymbol\beta},Z_{\boldsymbol\beta},V_\perp,\mathcal Q_{\boldsymbol\beta}$ of Section 3; $\mathbf u',\vartheta,\tau'_{\mathbf u},\omega,\mathbf n,m_\perp,\mathbf u_\perp,\mathcal T,n_j,t_j$ of Section 5; $\mathbf a_0,\mathbf d_0,\Delta_0$ of Section 7. The symbols $\varpi,\mathbf p,p,\mathbf e'$ of Fact 4 (e) in Section 3 and of Section 6 of J.5.22 involve $\lambda_1(D)$; this page does not use them and uses the symbols of the same name from J.5.23 instead. From J.5.23, with the same meaning: $L_Q$ of Section 2; $m,\tilde X,\tilde y,\mathbf r,R_\perp,\theta_\perp,\varpi,\mathbf p,p,\mathbf e',\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m$ of Section 3; $\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+$ of Section 4; $a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,E_-$ of Section 5; $\mathrm{BL}_-,\varphi,\ell,\xi$ of Section 6; $\bar c,\hat x,\hat y,\hat m,\varsigma,\psi$ of Section 7. These quantities of J.5.23 are taken on this page for $(w,X,\boldsymbol\beta)$ as in Section 3, with $\nu$ the $\nu$ of this page and with an extra factor $h_{12}$ in $a_Y$ (Section 4); when the block of the second share is the outer product of one unit vector they agree with J.5.23. The other symbols introduced here are local to this page and unrelated to letters of the same name in J.5, J.5.13, J.5.15, J.5.16, J.5.21, J.5.22 and J.5.23: $b,k,g,h_1,h_2,h_3,h_4,h_{12},\mathcal U,E,E_{\boldsymbol\beta},\mathcal R_Q,\breve u_\perp,\nu_{\boldsymbol\beta},\nu_o,Q_{\boldsymbol\beta},C_\perp,F_\perp,\breve x_{\mathbf p},m_{\mathbf p},\tilde y_{\mathbf p},\boldsymbol\beta',\mathbf e_+,\vartheta_{\mathbf p},\boldsymbol\delta,\boldsymbol\delta_\perp,\hat N,\hat N_\perp,\hat N_1,\hat n_j,\mathsf z_{\max},w_{\max},\breve u_{\max},\breve x_{\max},\breve s_{\max},\breve s'_{\max},\alpha_{\max},\nu_{\min},\nu_{\max},\Lambda_A,\Lambda_Z,\breve x_{\mathbf p,\max},\bar C_Q,\bar C_\perp,\underline F_Q,\underline F_\perp,\bar\omega,\bar{\mathrm n}_1,\bar{\mathrm n}_2,\mathrm U_s,\mathrm U_\tau,\mathrm T_s,\mathrm T_\tau,\mathrm M_s,\mathrm M_\tau,\mathrm H_s,\mathrm H_\tau,\mathrm J_s,\mathrm J_\tau,\mathrm W^{(i)}_s,\mathrm W^{(i)}_\tau,\mathrm W_V,\mathrm{BS}^{(i)}_+,\mathrm{BS}^{(i)}_-,\mathrm{BN}^{(i)}$, and the labels (M3), (D), (W1) to (W8), (S1) to (S5). $\lVert\cdot\rVert$ is the Frobenius norm, $\lVert\cdot\rVert_{\mathrm{op}}$ is the operator norm, $\lvert\cdot\rvert$ is the length of a vector, and $\langle\cdot,\cdot\rangle$ is the Frobenius inner product; $\succeq$ between matrices is the positive semidefinite order.

## The results and the skeleton of the proof

A beat is written as in Section 7 of J.5.16: $\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$, where $\operatorname{diag}$ is taken in the eight cells of beat $n$, and the bases of the two shares may be chosen freely at every beat. The initial state is pure, $\rho_0=vv^{\!\top}$ with $\lVert v\rVert=1$, and $\mathsf z_0=\gamma_1/\gamma_2$ (this requires $\gamma_2>0$). As in J.5.22, every $\mathsf S_n$ is replaced by its multiple divided by $\operatorname{Tr}D_{\mathsf S_n}$, still written $\mathsf S_n$; then the trace of its block of the second share is $1$, and $\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$, which is also the weight ratio of $\rho_n$.

**Theorem (the full eight-dimensional model; computer-assisted proof).** Let $0<c\le\tfrac15$, and let the pure initial state $\rho_0=vv^{\!\top}$ satisfy $0<\gamma_2<\tfrac15$, that is $\Pi_2v\ne0$ and $\mathsf z_0>4$. Then the first share wins against every sequence of eight cells split by share.

The theorem only says that $\gamma_2<\tfrac15$ is sufficient; that the threshold is exactly $\tfrac15$ needs the other half, namely that for $\gamma_2\ge\tfrac15$ the adversary can keep the first share from winning. This half does not depend on $c$, and J.5.16 gives it:

**Corollary (the threshold is exactly $\tfrac15$; manual derivation).** Let $0<c\le\tfrac15$. A pure initial state $\rho_0=vv^{\!\top}$ makes the first share win against every sequence of eight cells split by share if and only if $\gamma_2<\tfrac15$.

*Proof.* $0<\gamma_2<\tfrac15$ is the theorem; for $\gamma_2=0$ the second share stays zero; for $\gamma_2=1$ the first share stays zero and the second share wins. Let $\tfrac15\le\gamma_2<1$. Take eight cells split by share in which $v$ has equal amplitudes on the four cells of the first share and occupies one cell of the second share, and use them at every beat. By Corollary F in Section 7 of J.5.16 ($\mathsf r_1=\tfrac14$, $\mathsf r_2=1$), the second share wins for $\gamma_2>\tfrac15$, and neither share wins for $\gamma_2=\tfrac15$. For $\gamma_2=\tfrac15$ these eight cells are the ones at which Lemma 20 of J.5.16 attains its minimum, the trajectory is the tying orbit of example (2) of J.5.16, and the weight ratio stays $4$. ∎

On $0<c\le\tfrac1{10}$ the theorem and the corollary coincide with the theorem and the corollary of J.5.22; J.5.22 proves them by manual derivation and gives a quantitative lower bound on the growth of $\mathsf z_{n+1}-4$ per beat, which this page does not give (end of Section 8). In the reduced model in which the second share occupies one cell, the range $0<c\le\tfrac7{20}$ of J.5.23 is wider than that of this page.

The skeleton of the proof is as follows.

1. The window (Section 2). Suppose the first share does not win. By item 3 of Result 8 of J.5, $L_n=\mathsf z_n-4\le L_Q(c)$ at every beat.
2. Coordinates and the decomposition (Section 3). The principal direction $\mathbf u$ of the second share splits the cross-sheet block into $\boldsymbol\beta\mathbf u^{\!\top}$ and $B_\perp$. The former is expanded exactly in the coordinates of J.5.23; the cost of the latter in $Q(\mathsf S^2)$ is proportional to $\breve u_\perp=\lVert B_\perp\rVert^2$.
3. The potential (Sections 4 and 5). $\mathcal U=L+bQ+\tfrac12\breve s-kc^2\breve x\tilde y^2$. The storage term of the next beat is split according to the tilt of the next principal direction (Lemmas 3 to 6), and the cost of the tilt is linear in $\breve s'$ and $\tau$.
4. The one-beat lemma (Section 6). Lemma 8 reduces "$\mathcal U'\ge g\,\mathcal U$" to $E_{\boldsymbol\beta}\ge0$ and to two scalar coefficients being positive; the former is verified by the box certificate in the three regions of J.5.23, the latter by the scalar certificate (Section 7). Lemma 9: inside the window, $\mathcal U>0$ implies $L'>0$ and $\mathcal U'\ge g\,\mathcal U$.
5. Start and contradiction (Section 8). $\mathcal U_0\ge L_0>0$, so $\mathcal U_n\ge g^n\mathcal U_0\to\infty$, while $\mathcal U_n$ is bounded inside the window.

The block $D$ of the second share is not of rank one; it is handled in three places, all taken from J.5.22. First, the potential uses the full $Q=\alpha-3\breve u$; the cost of $B_\perp$ in $Q(\mathsf S^2)$ is controlled by the decomposition of Lemma 5 (ii) of J.5.22 (Lemma 2). Second, the term $\tfrac12\breve s$ in the potential: in the numerator of $L'$, $\breve s$ carries the coefficient $4$, which pays for the terms coming from $\breve u_\perp\le c\,\mathsf z\,\tau$ and $\tau\le\breve s$; the term $\tfrac12\breve s'$ of the next beat pays for the storage term coming from the tilt of the principal direction. Third, the component $\nu$ of the first share is no longer equal to $1+4\breve x^2$; its difference $\nu_o$ from $\nu_{\boldsymbol\beta}=1+4\breve x^2$ lies in $[-\breve s_{\max},0]$ and is the seventh variable of the boxes.

## Exact one-beat formulas, the memory inequalities and the window

From here to Section 6 one beat is fixed. $\mathsf S\succeq0$ is normalised by $\operatorname{Tr}D=1$, the eight cells are arbitrary, and the next beat is $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$. On this page, with the definitions of Section 2 of J.5.22: $\mathsf z=\operatorname{Tr}A$, $w=\tfrac14\mathsf z$, $L=\mathsf z-4$, $X=A-w\Pi_1$, $\alpha=\lVert X\rVert^2$, $\breve u=\lVert B\rVert^2$, $\breve s=1-\lVert D\rVert^2$, $Q=\alpha-3\breve u$, $N=D^2+B^{\!\top}B$, $\nu=\operatorname{Tr}N$, $Z=2wX+(X^2+BB^{\!\top})_0$, $\mathcal G=\lVert\operatorname{diag}Z\rVert^2$, $\breve s_{\mathrm d}=1-\lVert\operatorname{diag}N\rVert^2/\nu^2$. The corresponding quantities of $\mathsf S'$ carry a prime.

**Fact 1 (exact one-beat formulas; manual derivation).** This is Fact 1 in Section 2 of J.5.22: $\nu=1+\breve u-\breve s>0$, and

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
\breve s'=c^2\,\breve s(\mathsf S^2)+(1-c^2)\,\breve s_{\mathrm d}. \tag{G4}
$$

**Lemma 1 (the memory inequalities; manual derivation, (M1)(M2) are Lemma 1 in Section 2 of J.5.22).** Let $\Omega\succeq0$ have the three blocks $\Omega_{11},\Omega_{12},\Omega_{22}$, $t=\operatorname{Tr}\Omega_{22}>0$, and $\mathsf S=(c\,\Omega+\varepsilon\operatorname{diag}\Omega)/t$. Then

- (M1) $\breve u\le c^2\mathsf z$;
- (M2) for every unit vector $\mathbf g$ of the second share, writing $\Pi^\perp=\Pi_2-\mathbf g\mathbf g^{\!\top}$, $\lVert B\Pi^\perp\rVert^2\le c\,\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)$;
- (M3) $A\succeq\tfrac1c\,BB^{\!\top}$.

Every $\mathsf S_n$ has this form: $\mathsf S_0$ with $\Omega=\rho_0$, and $\mathsf S_{n+1}$ with $\Omega=\mathsf S_n^2$ (the remark after Lemma 1 of J.5.22).

*Proof.* For (M1)(M2) see Lemma 1 of J.5.22. (M3): as in the proof there, write $\Omega_{12}=\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}^{1/2}$ with $\lVert\Xi\rVert_{\mathrm{op}}\le1$; $\operatorname{diag}$ sends the cross-sheet block to zero, so $B=c\,\Omega_{12}/t$, and $A=(c\,\Omega_{11}+\varepsilon\operatorname{diag}\Omega_{11})/t\succeq c\,\Omega_{11}/t$ ($\operatorname{diag}\Omega_{11}\succeq0$). The eigenvalues of $\Omega_{22}\succeq0$ do not exceed its trace, so $\Omega_{22}\preceq t\,\Pi_2$; $\lVert\Xi\rVert_{\mathrm{op}}\le1$ gives $\Xi\Xi^{\!\top}\preceq\Pi_1$. Hence

$$
BB^{\!\top}=\frac{c^2}{t^2}\,\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}\,\Xi^{\!\top}\,\Omega_{11}^{1/2}\preceq\frac{c^2}{t}\,\Omega_{11}^{1/2}\,\Xi\Xi^{\!\top}\,\Omega_{11}^{1/2}\preceq\frac{c^2}{t}\,\Omega_{11}\preceq c\,A .
$$

The first two $\preceq$ use "$M\preceq M'$ implies $KMK^{\!\top}\preceq KM'K^{\!\top}$", and the last one uses $A\succeq c\,\Omega_{11}/t$. ∎

When the block of the second share has rank one, (M3) is the first statement of Fact 5 of J.5.21 with its second term dropped.

**Fact 2 (the window; manual derivation).** This is Fact 3 in Section 2 of J.5.23: the second condition of item 3 of Result 8 of J.5 says that, for $0<c<\sqrt{4/7}$, a share whose weight ratio exceeds $r_Q(c)$ wins against every sequence of eight cells split by share; writing $L_Q(c)=r_Q(c)-4$, on $0<c<\sqrt{4/7}$ we have $L_Q(c)>0$, $L_Q$ is strictly increasing in $c$, and $L_Q(c)\le225c^2/(48-138c^2)$ whenever $48-138c^2>0$.

$\tfrac15<\sqrt{4/7}$, because $\tfrac1{25}<\tfrac47$. For example $L_Q(\tfrac15)\approx0.20122$, and the upper bound is $\tfrac{9}{42.48}\le0.21187$.

## Coordinates and a lower bound on $Q(\mathsf S^2)$

In this section let $\breve s<\tfrac12$. On this page, with the definitions of Section 3 of J.5.22: $\mathbf u$ is a unit eigenvector of $D$ for the largest eigenvalue (up to sign; by (E6) the largest eigenvalue is simple), $\lambda_1(D)=1-\tau$, $D_\perp=D-\lambda_1(D)\,\mathbf u\mathbf u^{\!\top}$, $\Pi_{\mathbf u}^\perp=\Pi_2-\mathbf u\mathbf u^{\!\top}$, $\boldsymbol\beta=B\mathbf u$, $B_\perp=B\,\Pi_{\mathbf u}^\perp$, $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$, $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$ (an arbitrary unit vector when $\boldsymbol\beta=0$), $T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$, $\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$; $\mathsf S_{\boldsymbol\beta}$ is the symmetric matrix with the three blocks $A$, $\boldsymbol\beta$, $1$ (the $\mathsf S$ whose block of the second share is replaced by $\mathbf u\mathbf u^{\!\top}$), $Z_{\boldsymbol\beta}=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$, $V_\perp=(B_\perp B_\perp^{\!\top})_0$, and $\mathcal Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}^2)=\lVert Z_{\boldsymbol\beta}\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2$. This page also writes

$$
\breve u_\perp=\lVert B_\perp\rVert^2,\qquad \nu_{\boldsymbol\beta}=1+4\breve x^2,\qquad \nu_o=\nu-\nu_{\boldsymbol\beta},\qquad Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}) .
$$

By Fact 4 (a)(c) of J.5.22: $\tau\le\breve s$, $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$, $\breve u=4\breve x^2+\breve u_\perp$, and $Q_{\boldsymbol\beta}=Q+3\breve u_\perp$; by Fact 1, $\nu_o=\breve u_\perp-\breve s$. When $\mathbf u$ changes sign, $\boldsymbol\beta$ and $\mathbf e$ change sign, while $\breve x$, $T_{\mathbf e}$ and the $\tilde y$ below do not change.

**The coordinates of J.5.23.** On this page, with the definitions of Section 3 of J.5.23 for $(w,X,\boldsymbol\beta)$: $m=\tfrac13\mathbf e^{\!\top}X\mathbf e$, $\tilde X=X-m\,T_{\mathbf e}$, $\tilde y=\lVert\tilde X\rVert$, $\mathbf r=\Pi_{\mathbf e}^\perp X\mathbf e$, $R_\perp=\Pi_{\mathbf e}^\perp X\,\Pi_{\mathbf e}^\perp+m\,\Pi_{\mathbf e}^\perp$, $\theta_\perp=\lVert R_\perp\rVert/\tilde y$ when $\tilde y>0$, as well as $\varpi=w+1+3m$, $\mathbf p=\varpi\,\mathbf e+\mathbf r$, $p=\lvert\mathbf p\rvert$, $\mathbf e'=\mathbf p/p$ when $\varpi>0$, and $\zeta,d,\hat\zeta$. The relations there still hold: $\tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2=\alpha-12m^2$, $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$, and $\mathbf e^{\!\top}A\mathbf e=w+3m$.

**Fact 3 (the identities and inequalities of J.5.23 applied to $\mathsf S_{\boldsymbol\beta}$; manual derivation).** Lemmas 1, 2 and Fact 4 in Section 3 and Lemma 3 in Section 4 of J.5.23 hold for $\mathsf S_{\boldsymbol\beta}$, with $Z$, $Q$, $Q(\mathsf S^2)$ there replaced by $Z_{\boldsymbol\beta}$, $Q_{\boldsymbol\beta}$, $\mathcal Q_{\boldsymbol\beta}$ respectively, and $\mathrm{pr}'$ the orthogonal projection removing the direction of $T_{\mathbf e'}$. In particular: $Q_{\boldsymbol\beta}=12(m^2-\breve x^2)+\tilde y^2$;

$$
\begin{aligned}
\mathcal Q_{\boldsymbol\beta}={}&F_Q\,Q_{\boldsymbol\beta}+P_m-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2 ;
\end{aligned}
$$

and if $\varpi>0$ and $w-m\ge0$, then $y_Z=\lVert\mathrm{pr}'Z_{\boldsymbol\beta}\rVert\le y_+=y_1+y_2$.

*Proof.* The proofs of those statements only use that $A$ is a symmetric matrix on the first share, $w=\tfrac14\operatorname{Tr}A$, the cross-sheet block is $\boldsymbol\beta$ times the transpose of a unit vector of the second share, the block of the second share is the outer product of this unit vector, and $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$; they use neither positive semidefiniteness nor reachability of the state. $\mathsf S_{\boldsymbol\beta}$ has this shape (the unit vector is $\mathbf u$), its $Z$ is $Z_{\boldsymbol\beta}$, its $Q$ is $Q_{\boldsymbol\beta}$, and the $Q$ of its square is $\mathcal Q_{\boldsymbol\beta}$. When $\boldsymbol\beta=0$, $\breve x=0$ and $(A+\Pi_1)\boldsymbol\beta=0=2\breve x\,\mathbf p$, and the formulas of Lemmas 1, 2 and the bound of Lemma 3 still hold for an arbitrary unit vector $\mathbf e$ (substitute $\breve x=0$ term by term). ∎

**Lemma 2 (a lower bound on $Q(\mathsf S^2)$; manual derivation, using only Fact 3 of this page and Lemma 5 and Facts 3 and 4 of J.5.22).** Let $\breve s<\tfrac12$ and $A\succeq0$. Then

$$
Q(\mathsf S^2)\ \ge\ \mathcal Q_{\boldsymbol\beta}-\bigl[2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\bigr]\,\breve u_\perp .
$$

*Proof.* Lemma 5 (ii) of J.5.22 gives $Q(\mathsf S^2)=\mathcal Q_{\boldsymbol\beta}+3\tau\,\boldsymbol\beta^{\!\top}(2A+(1+\lambda_1(D))\Pi_1)\boldsymbol\beta+2\langle Z_{\boldsymbol\beta},V_\perp\rangle+\lVert V_\perp\rVert^2-3\lVert AB_\perp+B_\perp D_\perp\rVert^2$. The second term is nonnegative ($A\succeq0$), and $\lVert V_\perp\rVert^2\ge0$. By (E5), $\lVert V_\perp\rVert\le\tfrac{\sqrt3}2\breve u_\perp\le\breve u_\perp$, so $2\langle Z_{\boldsymbol\beta},V_\perp\rangle\ge-2\lVert Z_{\boldsymbol\beta}\rVert\,\breve u_\perp$. By (E4) and $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$, $\lVert AB_\perp+B_\perp D_\perp\rVert\le(\lambda_1(A)+\tau)\sqrt{\breve u_\perp}$. This is the first inequality in the proof of Lemma 5 (iii) of J.5.22. ∎

## The potential and the one-beat difference

Take constants $b\ge\tfrac12$, $k>0$, $g>1$, $\ell$ ($\ell^2\ge12$) and auxiliary constants $h_1,h_2,h_3,h_4>0$, and write $h_{12}=(1+h_1)(1+h_2)$ (the table of Section 7 gives the values). Let

$$
\mathcal U=L+bQ+\tfrac12\breve s-kc^2\,\breve x\,\tilde y^2,\qquad E=\nu\,\mathcal U'-g\nu\,\mathcal U .
$$

$\mathcal U'$ is defined with the principal direction $\mathbf u'$ of the next block $D'$ itself (Section 5). Since $\nu>0$, $\mathcal U'\ge g\,\mathcal U$ if and only if $E\ge0$. By (G1)(G3), direct expansion gives

$$
\begin{aligned}
E={}&L\bigl(2-g\nu+\tfrac14L\bigr)+(1-g\nu b)\,Q+\frac{bc^2\,Q(\mathsf S^2)}{\nu}+\frac{b(1-c^2)\,\mathcal G}{\nu}\\
&+\bigl(4-\tfrac12g\nu\bigr)\breve s+\tfrac12\nu\,\breve s'+g\nu kc^2\,\breve x\,\tilde y^2-kc^2\nu\,\breve x'\tilde y'^2 .
\end{aligned}\tag{D}
$$

On this page $a_{\mathcal G},\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,\mathrm{BL}_-$ are taken with the definitions of Section 5 of J.5.23, with $\nu$ the $\nu$ of this page and $Q$ replaced by $Q_{\boldsymbol\beta}$, and

$$
a_Y=h_{12}\,kc^3\,\breve x\,p .
$$

That is, $a_{\mathcal G}=b(1-c^2)\nu$, $\mathrm{den}=a_{\mathcal G}-a_Y\varepsilon^2$, $C_Q=1-g\nu b+bc^2F_Q/\nu$, $\mathrm{Cre}=a_Ya_{\mathcal G}c^2y_+^2/(\mathrm{den}\,\nu^2)$, $\mathrm{BL}_-=1+w-1/b-c^2F_Q/\nu$, and $\mathcal R$ is the expression of Section 5 of J.5.23. This page also writes

$$
C_\perp=3(1-g\nu b)+\frac{bc^2\bigl(2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\bigr)}{\nu},\qquad F_\perp=3F_Q-2\lVert Z_{\boldsymbol\beta}\rVert-3(\lambda_1(A)+\tau)^2 .
$$

**Two ways of writing the $Q$ part.** Write $\mathcal R_Q$ for the sum $(1-g\nu b)Q+bc^2Q(\mathsf S^2)/\nu$ of the second and third terms of (D). Let $\breve s<\tfrac12$, $A\succeq0$, $w-m\ge0$ and $w+3m\ge0$. By Lemma 2, the expansion of Fact 3 and the estimate of step 3 of Lemma 4 in Section 5 of J.5.23 (dropping $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2\ge0$ and replacing the two cubic terms by Fact 4), $bc^2\mathcal Q_{\boldsymbol\beta}/\nu\ge bc^2(F_QQ_{\boldsymbol\beta}+P_m)/\nu+\mathcal R+\mathrm{Cre}-g\nu kc^2\breve x\tilde y^2$. Substituting $Q=Q_{\boldsymbol\beta}-3\breve u_\perp$ gives two ways of writing it:

$$
\mathcal R_Q\ \ge\ C_Q\,Q_{\boldsymbol\beta}+\frac{bc^2P_m}{\nu}+\mathcal R+\mathrm{Cre}-g\nu kc^2\breve x\tilde y^2-C_\perp\,\breve u_\perp ,
$$

$$
\mathcal R_Q\ \ge\ C_Q\,Q+\frac{bc^2P_m}{\nu}+\mathcal R+\mathrm{Cre}-g\nu kc^2\breve x\tilde y^2+\frac{bc^2F_\perp}{\nu}\,\breve u_\perp .
$$

The second follows from the first by adding and subtracting $C_Q\cdot3\breve u_\perp$: $3C_Q-C_\perp=3bc^2F_Q/\nu-bc^2(2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2)/\nu=bc^2F_\perp/\nu$. In these inequalities $\mathcal R$ contains $-\mathrm{Cre}$ and $+g\nu kc^2\breve x\tilde y^2$ (the definition of J.5.23); they are added back here and used in Lemma 8.

## The storage term of the next beat and the tilt of the principal direction

Let $\breve s<\tfrac12$, $\breve s'<\tfrac14$, $w-m\ge0$, $w+3m\ge0$ and $L\ge0$. Then $w\ge1$, $\varpi\ge w+1>0$, and $\mathbf e'=\mathbf p/p$ is defined. On this page, with the definitions of Section 5 of J.5.22: $\mathbf u'$ is a unit eigenvector of $D'$ for the largest eigenvalue, with the sign chosen so that $\langle\mathbf u,\mathbf u'\rangle\ge0$, $\vartheta$ is the angle between them, $\mathbf u'=\cos\vartheta\,\mathbf u+\sin\vartheta\,\mathbf u_\perp$ ($\mathbf u_\perp\perp\mathbf u$ a unit vector), $\tau'_{\mathbf u}=1-\mathbf u^{\!\top}D'\mathbf u$, $\omega=\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)/\nu$, $\mathbf n=\Pi_{\mathbf u}^\perp N\mathbf u$, $m_\perp=\lVert AB_\perp+B_\perp D_\perp\rVert_{\mathrm{op}}/\nu$, $\mathcal T=\sum_jn_j(1-t_j^2)$, $n_j=\mathbf f_j^{\!\top}N\mathbf f_j/\nu$, $t_j=\langle\mathbf f_j,\mathbf u\rangle$ ($j$ runs over the four cells of the second share). Section 5 of J.5.22 gives $\omega=(\operatorname{Tr}D_\perp^2+\breve u_\perp)/\nu$ and $\mathbf n=B_\perp^{\!\top}\boldsymbol\beta$. This page also writes

$$
\breve x_{\mathbf p}=\frac{c\,\breve x\,p}{\nu},\qquad m_{\mathbf p}=\tfrac13\,\mathbf e'^{\!\top}X'\mathbf e',\qquad \tilde y_{\mathbf p}=\lVert\mathrm{pr}'X'\rVert,\qquad \boldsymbol\beta'=B'\mathbf u',\qquad \boldsymbol\delta=\boldsymbol\beta'-2\breve x_{\mathbf p}\,\mathbf e' ,
$$

$\boldsymbol\delta_\perp=\boldsymbol\delta-\langle\boldsymbol\delta,\mathbf e'\rangle\mathbf e'$, $\mathbf e_+=\boldsymbol\beta'/\lvert\boldsymbol\beta'\rvert$ when $\boldsymbol\beta'\ne0$, and $\vartheta_{\mathbf p}\in[0,\tfrac\pi2]$ the angle between the lines $\mathbb R\mathbf e'$ and $\mathbb R\mathbf e_+$. $\boldsymbol\beta'$ is the $\boldsymbol\beta$ of $\mathsf S'$, so $\breve x'=\tfrac12\lvert\boldsymbol\beta'\rvert$, the $\mathbf e$ of $\mathsf S'$ is $\pm\mathbf e_+$, and $\tilde y'=\lVert X'-m'T_{\mathbf e_+}\rVert$ is the distance from $X'$ to the line spanned by $T_{\mathbf e_+}$. $\tilde y_{\mathbf p}$ is the distance from $X'$ to the line spanned by $T_{\mathbf e'}$, and $\lVert T_{\mathbf e'}\rVert^2=12$, so $\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2=\lVert X'\rVert^2=\alpha'$.

**Lemma 3 (splitting the storage term; manual derivation).** For $h_1>0$,

$$
\breve x'\tilde y'^2\ \le\ (1+h_1)\,\breve x_{\mathbf p}\tilde y_{\mathbf p}^2+\alpha'\max\Bigl\{(1+h_1)\frac{\lvert\boldsymbol\delta\rvert}2,\ \Bigl(1+\frac1{h_1}\Bigr)\frac43\lvert\boldsymbol\delta_\perp\rvert\Bigr\}.
$$

*Proof.* If $\boldsymbol\beta'=0$ the left side is zero. Let $\boldsymbol\beta'\ne0$. Write $X'=m_{\mathbf p}T_{\mathbf e'}+\mathrm{pr}'X'$. $\tilde y'$ is the distance to a line, so $\tilde y'\le\lVert X'-m_{\mathbf p}T_{\mathbf e_+}\rVert\le\tilde y_{\mathbf p}+\lvert m_{\mathbf p}\rvert\,\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert$. $T_{\mathbf e'}-T_{\mathbf e_+}=4(\mathbf e'\mathbf e'^{\!\top}-\mathbf e_+\mathbf e_+^{\!\top})$, and the norm of the difference of the projections onto two unit vectors is $\sqrt2$ times the sine of their angle, so $\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert=4\sqrt2\sin\vartheta_{\mathbf p}$. By $(\chi_1+\chi_2)^2\le(1+h_1)\chi_1^2+(1+\tfrac1{h_1})\chi_2^2$,

$$
\breve x'\tilde y'^2\ \le\ \frac{\lvert\boldsymbol\beta'\rvert}2\Bigl[(1+h_1)\,\tilde y_{\mathbf p}^2+\Bigl(1+\frac1{h_1}\Bigr)32\,m_{\mathbf p}^2\sin^2\vartheta_{\mathbf p}\Bigr].
$$

$2\breve x_{\mathbf p}\mathbf e'$ is parallel to $\mathbf e'$, so the component of $\boldsymbol\beta'$ perpendicular to $\mathbf e'$ is $\boldsymbol\delta_\perp$, and $\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}=\lvert\boldsymbol\delta_\perp\rvert$; also $\tfrac12\lvert\boldsymbol\beta'\rvert\le\breve x_{\mathbf p}+\tfrac12\lvert\boldsymbol\delta\rvert$ and $\sin\vartheta_{\mathbf p}\le1$. So the second term in the brackets times $\tfrac12\lvert\boldsymbol\beta'\rvert$ is at most $(1+\tfrac1{h_1})16m_{\mathbf p}^2\lvert\boldsymbol\delta_\perp\rvert=(1+\tfrac1{h_1})\tfrac43\lvert\boldsymbol\delta_\perp\rvert\cdot12m_{\mathbf p}^2$, and the first is at most $(1+h_1)\breve x_{\mathbf p}\tilde y_{\mathbf p}^2+(1+h_1)\tfrac12\lvert\boldsymbol\delta\rvert\,\tilde y_{\mathbf p}^2$. The sum of the last two terms is at most $\max\{\cdots\}\cdot(\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2)=\max\{\cdots\}\cdot\alpha'$. ∎

**Lemma 4 (a bound on $\tilde y_{\mathbf p}$; manual derivation, using only (G2), Fact 3, and Lemma 5 (ii) and (E5) of J.5.22).** $\nu\,\tilde y_{\mathbf p}\le c\,y_Z+\varepsilon\sqrt{\mathcal G}+c\,\breve u_\perp$, where $y_Z=\lVert\mathrm{pr}'Z_{\boldsymbol\beta}\rVert$.

*Proof.* By (G2) and $Z=Z_{\boldsymbol\beta}+V_\perp$ (Lemma 5 (ii) of J.5.22), $\nu X'=cZ_{\boldsymbol\beta}+cV_\perp+\varepsilon\operatorname{diag}Z$. $\mathrm{pr}'$ is an orthogonal projection and does not increase norms; $\lVert\operatorname{diag}Z\rVert=\sqrt{\mathcal G}$ and $\lVert V_\perp\rVert\le\breve u_\perp$ ((E5)). Then use the triangle inequality. ∎

**Lemma 5 (bounds on $\boldsymbol\delta$; manual derivation, the expansion also checked by symbolic computation).** 

$$
\lvert\boldsymbol\delta\rvert\ \le\ 2\breve x_{\mathbf p}\sin^2\vartheta+\frac{2c\,\breve x\,\tau}{\nu}+c\,m_\perp\sin\vartheta,\qquad \lvert\boldsymbol\delta_\perp\rvert\ \le\ \frac{2c\,\breve x\,\tau}{\nu}\cdot\frac{\lvert\mathbf r\rvert}{p}+c\,m_\perp\sin\vartheta .
$$

*Proof.* By (G2), $D\mathbf u=\lambda_1(D)\mathbf u$, $B\mathbf u=\boldsymbol\beta$ and $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$:

$$
B'\mathbf u=\frac{c\,(A+\lambda_1(D))\boldsymbol\beta}{\nu}=\frac{c\,(A+\Pi_1)\boldsymbol\beta}{\nu}-\frac{c\,\tau\,\boldsymbol\beta}{\nu}=2\breve x_{\mathbf p}\,\mathbf e'-\frac{c\,\tau\,\boldsymbol\beta}{\nu}.
$$

By the proof of Lemma 6 (iii) of J.5.22, $B'\mathbf u_\perp=c\,(AB_\perp+B_\perp D_\perp)\mathbf u_\perp/\nu$ and $\lvert B'\mathbf u_\perp\rvert\le c\,m_\perp$. Hence

$$
\boldsymbol\delta=\cos\vartheta\,B'\mathbf u+\sin\vartheta\,B'\mathbf u_\perp-2\breve x_{\mathbf p}\mathbf e'=(\cos\vartheta-1)\,2\breve x_{\mathbf p}\,\mathbf e'-\cos\vartheta\,\frac{c\,\tau\,\boldsymbol\beta}{\nu}+\sin\vartheta\,B'\mathbf u_\perp .
$$

$0\le\cos\vartheta\le1$, so $1-\cos\vartheta\le\sin^2\vartheta$, and the length of the second term is at most $c\tau\lvert\boldsymbol\beta\rvert/\nu=2c\breve x\tau/\nu$. This gives the first inequality. The first term is parallel to $\mathbf e'$; $\boldsymbol\beta=2\breve x\,\mathbf e$, and the component of $\mathbf e$ perpendicular to $\mathbf e'$ has length $\lvert\mathbf r\rvert/p$ ($\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$, $\mathbf r\perp\mathbf e$). This gives the second. ∎

By (E4) and $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$, $m_\perp\le(\lambda_1(A)+\tau)\sqrt{\breve u_\perp}/\nu$.

**Lemma 6 (the tilt of the next principal direction; manual derivation, the decomposition in (iv) also checked by symbolic computation).** Write $\hat N=N/\nu$, $\hat N_\perp=\Pi_{\mathbf u}^\perp\hat N\,\Pi_{\mathbf u}^\perp$ and $\hat n_j=\mathbf f_j^{\!\top}\hat N_\perp\mathbf f_j$.

- (i) $\sin^2\vartheta\le\tau'_{\mathbf u}/(1-2\breve s')$.
- (ii) $\tau'_{\mathbf u}=c\,\omega+\varepsilon\,\mathcal T$.
- (iii) $\omega\le(\tau^2+\breve u_\perp)/\nu$, $\lvert\mathbf n\rvert\le2\breve x\sqrt{\breve u_\perp}$, and $0\le\omega\le1$.
- (iv) 

$$
\mathcal T\ \le\ \breve s_{\mathrm d}+\omega+\frac2\nu\Bigl\lvert\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle\Bigr\rvert,\qquad \Bigl\lvert\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle\Bigr\rvert\ \le\ (1-\omega)\sqrt{1-\textstyle\sum_jt_j^4}\;\lvert\mathbf n\rvert+\frac{2\lvert\mathbf n\rvert^2}\nu+\omega\,\lvert\mathbf n\rvert ,
$$

$$
(1-\omega)\sqrt{1-\textstyle\sum_jt_j^4}\ \le\ \frac{\sqrt2\,\lvert\mathbf n\rvert}{\nu}+\sqrt{\breve s_{\mathrm d}+2\omega} .
$$

*Proof.* (i) is Lemma 6 (i) of J.5.22; its proof only uses $1-2\breve s'>0$. (ii) is the first sentence of the proof of Lemma 6 (ii) of J.5.22: by (G2), $\tau'_{\mathbf u}=\operatorname{Tr}(\Pi_{\mathbf u}^\perp D')=c\,\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)/\nu+\varepsilon\operatorname{Tr}(\Pi_{\mathbf u}^\perp\operatorname{diag}N)/\nu$, and the latter equals $\sum_jn_j(1-t_j^2)$. (iii) follows from $\operatorname{Tr}D_\perp^2\le\tau^2$ (Fact 4 (a) of J.5.22), $\lvert B_\perp^{\!\top}\boldsymbol\beta\rvert\le\lVert B_\perp\rVert\,\lvert\boldsymbol\beta\rvert$, and $\omega=\operatorname{Tr}\hat N_\perp\le\operatorname{Tr}\hat N=1$.

(iv) The first inequality is the proof of Lemma 6 (ii) of J.5.22, except that the cross term is kept as $\tfrac2\nu\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle$ instead of being enlarged to $2\lvert\mathbf n\rvert/\nu$. In blocks with respect to $\mathbf u$ and $\Pi_{\mathbf u}^\perp$, $\hat N=(1-\omega)\mathbf u\mathbf u^{\!\top}+(\mathbf u\mathbf n^{\!\top}+\mathbf n\mathbf u^{\!\top})/\nu+\hat N_\perp$, with $\hat N_\perp\succeq0$ and $\operatorname{Tr}\hat N_\perp=\omega$. Hence

$$
n_j=(1-\omega)\,t_j^2+\frac{2t_j\langle\mathbf f_j,\mathbf n\rangle}{\nu}+\hat n_j,\qquad \hat n_j\ge0,\qquad \sum_j\hat n_j=\omega .
$$

The second inequality: substitute $n_j$. $\sum_jt_j\langle\mathbf f_j,\mathbf n\rangle=\langle\mathbf u,\mathbf n\rangle=0$, so $\sum_jt_j^3\langle\mathbf f_j,\mathbf n\rangle=-\sum_jt_j(1-t_j^2)\langle\mathbf f_j,\mathbf n\rangle$, whose absolute value by the Cauchy inequality is at most $(\sum_jt_j^2(1-t_j^2)^2)^{1/2}\lvert\mathbf n\rvert\le(\sum_jt_j^2(1-t_j^2))^{1/2}\lvert\mathbf n\rvert=(1-\sum_jt_j^4)^{1/2}\lvert\mathbf n\rvert$ ($\sum_jt_j^2=1$); $\sum_jt_j^2\langle\mathbf f_j,\mathbf n\rangle^2\le\lvert\mathbf n\rvert^2$; and $\lvert\sum_j\hat n_jt_j\langle\mathbf f_j,\mathbf n\rangle\rvert\le\omega\lvert\mathbf n\rvert$.

The third inequality: on the block of the second share, $\operatorname{diag}$ is an orthogonal projection in the space of matrices; write $\operatorname{diag}^\perp$ for its complement. $\lVert\operatorname{diag}^\perp(\mathbf u\mathbf u^{\!\top})\rVert^2=1-\sum_jt_j^4$; $\lVert\hat N\rVert^2\le(\operatorname{Tr}\hat N)^2=1$, so $\lVert\operatorname{diag}^\perp\hat N\rVert^2=\lVert\hat N\rVert^2-\sum_jn_j^2\le\breve s_{\mathrm d}$. Write $\hat N_1=(1-\omega)\mathbf u\mathbf u^{\!\top}+\hat N_\perp$. $\langle\operatorname{diag}^\perp(\mathbf u\mathbf u^{\!\top}),\operatorname{diag}^\perp\hat N_\perp\rangle=\mathbf u^{\!\top}\hat N_\perp\mathbf u-\sum_jt_j^2\hat n_j\ge-\omega$, so

$$
(1-\omega)^2\Bigl(1-\sum_jt_j^4\Bigr)\ \le\ \lVert\operatorname{diag}^\perp\hat N_1\rVert^2+2\omega,\qquad \lVert\operatorname{diag}^\perp\hat N_1\rVert\ \le\ \sqrt{\breve s_{\mathrm d}}+\frac{\lVert\mathbf u\mathbf n^{\!\top}+\mathbf n\mathbf u^{\!\top}\rVert}{\nu}=\sqrt{\breve s_{\mathrm d}}+\frac{\sqrt2\,\lvert\mathbf n\rvert}{\nu} .
$$

Then use $\sqrt{(\chi_1+\chi_2)^2+\chi_3}\le\sqrt{\chi_1^2+\chi_3}+\chi_2$ ($\chi_1,\chi_2,\chi_3\ge0$). ∎

Section 6 and the certificate use the form $(1-\omega)\sqrt{1-\sum_jt_j^4}\le4\lvert\mathbf n\rvert/\nu+\sqrt{\breve s_{\mathrm d}+2\omega}$, weaker than the third inequality ($\sqrt2\le4$). Compared with the bound $2\lvert\mathbf n\rvert/\nu$ of Lemma 6 (ii) of J.5.22, in (iv) $\lvert\mathbf n\rvert$ appears only as $\lvert\mathbf n\rvert^2$ or as $\lvert\mathbf n\rvert$ times a small quantity; $\lvert\mathbf n\rvert^2\le4\breve x^2\breve u_\perp$ is linear in $\tau$, so the cost of the tilt can be written as a linear combination of $\breve s'$ and $\tau$ (Lemma 8).

## Constraints inside the window and the one-beat lemma

In this section $c$ is fixed. Write $\mathsf z_{\max}=4+L_Q(c)$, $w_{\max}=1+\tfrac14L_Q(c)$, $\breve u_{\max}=c^2\mathsf z_{\max}$, $\breve x_{\max}=\tfrac12\sqrt{\breve u_{\max}}$, and

$$
\breve s_{\max}=\frac{L_Q(c)\,(1+\breve u_{\max})}{\mathsf z_{\max}-1/(2b)},\qquad \alpha_{\max}=L_Q(c)\,(1+\breve u_{\max})+3\breve u_{\max},\qquad \breve s'_{\max}=\frac{\alpha_{\max}}{\mathsf z_{\max}},
$$

$\nu_{\min}=1-\breve s_{\max}$, $\nu_{\max}=1+\breve u_{\max}$, $\Lambda_A=w_{\max}+\tfrac{\sqrt3}2\sqrt{\alpha_{\max}}$, $\Lambda_Z=2w_{\max}\sqrt{\alpha_{\max}}+\tfrac{\sqrt3}2(\alpha_{\max}+\breve u_{\max})$, $\breve x_{\mathbf p,\max}=c\,\breve x_{\max}(\Lambda_A+1)/\nu_{\min}$. For $b\ge\tfrac12$, $\mathsf z_{\max}-1/(2b)\ge3+L_Q(c)>0$.

$\breve s_{\max}$ is increasing in $c$: $L_Q$ is increasing (Fact 2), the derivative of $L\mapsto L/(4+L-1/(2b))$ is $(4-1/(2b))/(4+L-1/(2b))^2>0$, and $1+c^2(4+L_Q(c))$ is also increasing. On each segment, Section 7 bounds these quantities over the whole segment of $c$ with interval arithmetic.

**Lemma 7 (constraints inside the window; manual derivation, using only Facts 1, 2, 3, Lemma 1, and Facts 3 and 4 of J.5.22).** Let $\mathsf S$ satisfy (M1)(M2)(M3) and $\mathsf S'$ satisfy (M1); let $0\le L\le L_Q(c)$, $0\le L'\le L_Q(c)$, and $L''\le L_Q(c)$ one beat further (with arbitrary eight cells); let $\breve s<\tfrac12$ and $bQ>-L-\tfrac12\breve s$; let $c\,\mathsf z_{\max}\le1$. Then

- (W1) $0\le L\le L_Q(c)$ and $w\le w_{\max}$;
- (W2) $\breve x^2\le c^2w$ and $\breve x\le\breve x_{\max}$;
- (W3) $w+3m\ge4\breve x^2/c$, in particular $w+3m\ge0$;
- (W4) $Q_{\boldsymbol\beta}\le L_Q(c)\,\nu_{\boldsymbol\beta}-2L-\tfrac14L^2$;
- (W5) $\breve s\le\breve s_{\max}$, $\breve s'\le\breve s'_{\max}$, $\alpha\le\alpha_{\max}$ and $\alpha'\le\alpha_{\max}$;
- (W6) $\breve u_\perp\le c\,\mathsf z\,\tau\le c\,\mathsf z_{\max}\tau\le\tau\le\breve s$;
- (W7) $\nu_o\in[-\breve s_{\max},0]$ and $\nu_{\min}\le\nu\le\nu_{\boldsymbol\beta}\le\min(1+4c^2w,\ \nu_{\max})$;
- (W8) $\lambda_1(A)\le\Lambda_A$, $\lVert Z_{\boldsymbol\beta}\rVert\le\Lambda_Z$, $p\le\lambda_1(A)+1\le\Lambda_A+1$ and $\breve x_{\mathbf p}\le\breve x_{\mathbf p,\max}$.

*Proof.* (W1) is a hypothesis, and $w=1+\tfrac14L$. (W2): $4\breve x^2\le\breve u\le c^2\mathsf z=4c^2w\le c^2\mathsf z_{\max}$ ((M1)). (W3): by (M3) and $BB^{\!\top}=\boldsymbol\beta\boldsymbol\beta^{\!\top}+B_\perp B_\perp^{\!\top}\succeq\boldsymbol\beta\boldsymbol\beta^{\!\top}$, $w+3m=\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$. (W6): (M2) with $\mathbf g=\mathbf u$, where $1-\mathbf u^{\!\top}D\mathbf u=\tau$; then use $\mathsf z\le\mathsf z_{\max}$, $c\,\mathsf z_{\max}\le1$ and $\tau\le\breve s$.

(W5): by (G1) and $L'\le L_Q(c)$, $Q+4\breve s=L'\nu-2L-\tfrac14L^2\le L_Q(c)(1+\breve u-\breve s)-2L$, that is $Q+(4+L_Q(c))\breve s\le L_Q(c)(1+\breve u)-2L$. By $bQ>-L-\tfrac12\breve s$, $Q>-(L+\tfrac12\breve s)/b$, so $(\mathsf z_{\max}-\tfrac1{2b})\breve s<L_Q(c)(1+\breve u)-2L+L/b\le L_Q(c)(1+\breve u_{\max})$, using $L/b\le2L$. $\alpha=Q+3\breve u\le L_Q(c)(1+\breve u)-4\breve s-2L+3\breve u\le\alpha_{\max}$. Apply (G1) to $\mathsf S'$ as well: $Q'+(4+L_Q(c))\breve s'\le L_Q(c)(1+\breve u')-2L'$, and $L'\ge0$, $Q'\ge-3\breve u'$, $\breve u'\le\breve u_{\max}$ ((M1) and $L'\le L_Q(c)$), so $\mathsf z_{\max}\breve s'\le\alpha_{\max}$, and likewise $\alpha'\le\alpha_{\max}$.

(W7): $\nu_o=\breve u_\perp-\breve s\in[-\breve s,0]$ ((W6)); $\nu_{\boldsymbol\beta}=1+4\breve x^2\le1+4c^2w$ and $4\breve x^2\le\breve u_{\max}$. (W4): by (G1), $Q\le L_Q(c)\nu-2L-\tfrac14L^2-4\breve s$; substituting $Q=Q_{\boldsymbol\beta}-3\breve u_\perp$ and $\nu=\nu_{\boldsymbol\beta}+\breve u_\perp-\breve s$ gives $Q_{\boldsymbol\beta}\le L_Q(c)\nu_{\boldsymbol\beta}-2L-\tfrac14L^2+(L_Q(c)+3)\breve u_\perp-(L_Q(c)+4)\breve s$, and by (W6) the sum of the last two terms is at most zero. (W8): by (E1), $\lambda_1(A)\le w+\lVert X\rVert_{\mathrm{op}}\le w_{\max}+\tfrac{\sqrt3}2\sqrt{\alpha_{\max}}$; by (E4)(E5), $\lVert Z_{\boldsymbol\beta}\rVert\le2w\sqrt\alpha+\tfrac{\sqrt3}2\alpha+\tfrac{\sqrt3}2\lvert\boldsymbol\beta\rvert^2$; $p=\lvert(A+\Pi_1)\mathbf e\rvert\le\lambda_1(A)+1$ ($A\succeq0$); finally $\nu\ge\nu_{\min}$. ∎

By (W4) and $Q_{\boldsymbol\beta}=12(m^2-\breve x^2)+\tilde y^2$, $12m^2\le L_Q(c)\nu_{\boldsymbol\beta}+12\breve x^2$ and $\tilde y^2\le L_Q(c)\nu_{\boldsymbol\beta}+12\breve x^2$. The initial boxes of Section 7 come from these bounds together with (W1)(W2)(W7).

**Linearised coefficients.** Write

$$
\bar\omega=\frac{\breve s_{\max}+c\,\mathsf z_{\max}}{\nu_{\min}},\qquad \bar{\mathrm n}_2=4\breve x_{\max}^2\,c\,\mathsf z_{\max},\qquad \bar{\mathrm n}_1=2\breve x_{\max}\sqrt{c\,\mathsf z_{\max}\breve s_{\max}},
$$

$$
\mathrm U_s=\frac{\varepsilon\,\bigl(1+\frac1{\nu_{\min}h_3}\bigr)}{1-c^2},\qquad \mathrm U_\tau=c\,\bar\omega+\varepsilon\Bigl[\bar\omega\Bigl(1+\frac2{\nu_{\min}h_3}+\frac{2\bar{\mathrm n}_1}{\nu_{\min}}\Bigr)+\bar{\mathrm n}_2\Bigl(\frac{12}{\nu_{\min}^2}+\frac{h_3}{\nu_{\min}}\Bigr)\Bigr],
$$

$\mathrm T_s=\mathrm U_s/(1-2\breve s'_{\max})$, $\mathrm T_\tau=\mathrm U_\tau/(1-2\breve s'_{\max})$,

$$
\mathrm M_s=\frac{c\,(\Lambda_A+\breve s_{\max})\,h_4\mathrm T_s}{2\nu_{\min}},\qquad \mathrm M_\tau=\frac{c\,(\Lambda_A+\breve s_{\max})\bigl(c\,\mathsf z_{\max}/h_4+h_4\mathrm T_\tau\bigr)}{2\nu_{\min}},
$$

$\mathrm H_s=2\breve x_{\mathbf p,\max}\mathrm T_s+\mathrm M_s$, $\mathrm H_\tau=2\breve x_{\mathbf p,\max}\mathrm T_\tau+2c\,\breve x_{\max}/\nu_{\min}+\mathrm M_\tau$, $\mathrm J_s=\mathrm M_s$, $\mathrm J_\tau=2c\,\breve x_{\max}/\nu_{\min}+\mathrm M_\tau$, and

$$
\mathrm W^{(1)}_{s,\tau}=kc^2\nu_{\max}\alpha_{\max}\,\frac{1+h_1}2\,\mathrm H_{s,\tau},\qquad \mathrm W^{(2)}_{s,\tau}=kc^2\nu_{\max}\alpha_{\max}\Bigl(1+\frac1{h_1}\Bigr)\frac43\,\mathrm J_{s,\tau},
$$

$$
\mathrm W_V=k\,(1+h_1)\Bigl(1+\frac1{h_2}\Bigr)c^5\,\breve x_{\max}(\Lambda_A+1)\,\frac{c\,\mathsf z_{\max}\breve s_{\max}\cdot c\,\mathsf z_{\max}}{\nu_{\min}^2} .
$$

Write $\bar C_Q=1-g\nu_{\min}b+bc^2(2w_{\max}+2\breve x_{\max})^2/\nu_{\min}$, $\underline F_Q=(2-2\breve x_{\max})^2-\breve x_{\max}^2$, $\underline F_\perp=3\underline F_Q-2\Lambda_Z-3(\Lambda_A+\breve s_{\max})^2$, $\bar C_\perp=3(1-g\nu_{\min}b)+bc^2\bigl(2\Lambda_Z+3(\Lambda_A+\breve s_{\max})^2\bigr)/\nu_{\min}$, and for $i=1,2$:

$$
\mathrm{BS}^{(i)}_+=4-\tfrac12g\nu_{\max}-c\,\mathsf z_{\max}\max(\bar C_\perp,0)-\mathrm W^{(i)}_\tau-\mathrm W_V,\qquad \mathrm{BN}^{(i)}=\tfrac12\nu_{\min}-\mathrm W^{(i)}_s,
$$

$$
\mathrm{BS}^{(i)}_-=4-\tfrac12g\nu_{\max}-\frac{\bar C_Q}{2b}-\frac{bc^2\max(-\underline F_\perp,0)\,c\,\mathsf z_{\max}}{\nu_{\min}}-\mathrm W^{(i)}_\tau-\mathrm W_V .
$$

**The two cases of $E_{\boldsymbol\beta}$.** According to the sign of $Q_{\boldsymbol\beta}$, define

$$
E_{\boldsymbol\beta}=L\bigl(2-g\nu+\tfrac14L\bigr)+C_Q\,Q_{\boldsymbol\beta}+\frac{bc^2P_m}{\nu}+\mathcal R\qquad(Q_{\boldsymbol\beta}\ge0),
$$

$$
E_{\boldsymbol\beta}=L\,\mathrm{BL}_-+\frac{bc^2P_m}{\nu}+\mathcal R+\frac{C_Q}{b}\,kc^2\,\breve x\,\tilde y^2\qquad(Q_{\boldsymbol\beta}<0).
$$

They are the $E_-$ of Section 5 of J.5.23 (as used in the two cases of Section 6 there), written for $\mathsf S_{\boldsymbol\beta}$, with $\nu$ and $a_Y$ taken as on this page.

**Lemma 8 (a lower bound for one beat; manual derivation, using only (D), Fact 3, Lemmas 2 to 7 and steps 2 and 3 of Lemma 4 of J.5.23).** Let the hypotheses of Lemma 7 hold, $\mathcal U(\mathsf S)>0$, $w-m\ge0$, $\mathrm{den}>0$, $\breve s'_{\max}<\tfrac14$ and $\breve x_{\max}\le1$; when $Q_{\boldsymbol\beta}<0$ also let $C_Q\ge0$. Then there is $i\in\{1,2\}$ such that $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_+\breve s+\mathrm{BN}^{(i)}\breve s'$ when $Q_{\boldsymbol\beta}\ge0$, and $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_-\breve s+\mathrm{BN}^{(i)}\breve s'$ when $Q_{\boldsymbol\beta}<0$.

*Proof.* By (W3) and $L\ge0$ the premises of Sections 4 and 5 hold; $\breve s\le\breve s_{\max}<\tfrac12$ and $\breve s'\le\breve s'_{\max}<\tfrac14$ ((W5)). There are five steps.

1. *The storage term.* By Lemmas 3 and 4 and $(\chi_1+\chi_2)^2\le(1+h_2)\chi_1^2+(1+\tfrac1{h_2})\chi_2^2$,

$$
kc^2\nu\,\breve x'\tilde y'^2\ \le\ \frac{a_Y\bigl(c\,y_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}+\frac{k(1+h_1)(1+\frac1{h_2})\,c^5\,\breve x\,p\,\breve u_\perp^2}{\nu^2}+kc^2\nu\,\alpha'\max\Bigl\{(1+h_1)\frac{\lvert\boldsymbol\delta\rvert}2,\ \Bigl(1+\frac1{h_1}\Bigr)\frac43\lvert\boldsymbol\delta_\perp\rvert\Bigr\},
$$

   because $kc^2\nu(1+h_1)\breve x_{\mathbf p}=k(1+h_1)c^3\breve x\,p$. The second term: by (W6), $\breve u_\perp^2\le(c\,\mathsf z_{\max}\breve s_{\max})(c\,\mathsf z_{\max})\tau$, and with (W2)(W7)(W8) it is at most $\mathrm W_V\tau$.

2. *Minimising over $\sqrt{\mathcal G}$.* As in step 2 of Lemma 4 of J.5.23: when $\mathrm{den}>0$, $b(1-c^2)\mathcal G/\nu-a_Y(cy_Z+\varepsilon\sqrt{\mathcal G})^2/\nu^2\ge-a_Ya_{\mathcal G}c^2y_Z^2/(\mathrm{den}\,\nu^2)$. By Fact 3, $0\le y_Z\le y_+$, so this is at least $-\mathrm{Cre}$.
3. *The tilt.* By Lemma 6 (iv) with the weak form of the third inequality, $\mathcal T\le\breve s_{\mathrm d}(1+\tfrac1{\nu h_3})+\omega(1+\tfrac2{\nu h_3}+\tfrac{2\lvert\mathbf n\rvert}\nu)+\lvert\mathbf n\rvert^2(\tfrac{12}{\nu^2}+\tfrac{h_3}\nu)$, where the cross term $\tfrac2\nu\lvert\mathbf n\rvert\sqrt{\breve s_{\mathrm d}+2\omega}$ is bounded by $\tfrac{\breve s_{\mathrm d}+2\omega}{\nu h_3}+\tfrac{h_3\lvert\mathbf n\rvert^2}{\nu}$, and $\tfrac{12}{\nu^2}=\tfrac2\nu(\tfrac4\nu+\tfrac2\nu)$. By (G4) and $\breve s(\mathsf S^2)\ge0$, $\breve s_{\mathrm d}\le\breve s'/(1-c^2)$; by Lemma 6 (iii) and (W5)(W6)(W7), $\omega\le\bar\omega\tau$, $\lvert\mathbf n\rvert^2\le\bar{\mathrm n}_2\tau$ and $\lvert\mathbf n\rvert\le\bar{\mathrm n}_1$. Substituting into Lemma 6 (ii)(i), $\tau'_{\mathbf u}\le\mathrm U_s\breve s'+\mathrm U_\tau\tau$ and $\sin^2\vartheta\le\mathrm T_s\breve s'+\mathrm T_\tau\tau$.
4. *$\boldsymbol\delta$.* By the arithmetic-geometric mean inequality, $c\,m_\perp\sin\vartheta\le\tfrac{c(\lambda_1(A)+\tau)}{2\nu}\bigl(\breve u_\perp/h_4+h_4\sin^2\vartheta\bigr)\le\mathrm M_s\breve s'+\mathrm M_\tau\tau$. Substituting into Lemma 5 and using $\lvert\mathbf r\rvert/p\le1$ and (W2)(W7)(W8), $\lvert\boldsymbol\delta\rvert\le\mathrm H_s\breve s'+\mathrm H_\tau\tau$ and $\lvert\boldsymbol\delta_\perp\rvert\le\mathrm J_s\breve s'+\mathrm J_\tau\tau$. Take $i$ such that $\max\{\cdots\}$ is attained by its $i$-th entry, and use $\nu\le\nu_{\max}$ and $\alpha'\le\alpha_{\max}$: the last term of step 1 is at most $\mathrm W^{(i)}_s\breve s'+\mathrm W^{(i)}_\tau\tau$.
5. *Putting it together.* Substitute steps 1 to 4 and "two ways of writing the $Q$ part" into (D); $\mathrm{Cre}$ and $g\nu kc^2\breve x\tilde y^2$ cancel exactly against the two corresponding terms in $\mathcal R$. $\tau\le\breve s$ and $\mathrm W^{(i)}_\tau,\mathrm W_V\ge0$. $(4-\tfrac12g\nu)\breve s\ge(4-\tfrac12g\nu_{\max})\breve s$ and $\tfrac12\nu\breve s'\ge\tfrac12\nu_{\min}\breve s'$.
   - $Q_{\boldsymbol\beta}\ge0$: use the first way. By (W6)(W7)(W8), $C_\perp\le\bar C_\perp$ and $-C_\perp\breve u_\perp\ge-\max(\bar C_\perp,0)\,c\,\mathsf z_{\max}\breve s$.
   - $Q_{\boldsymbol\beta}<0$: then $\lvert m\rvert<\breve x\le\breve x_{\max}\le1$ and $Q=Q_{\boldsymbol\beta}-3\breve u_\perp<0$. Use the second way. $2w+2m\ge2-2\breve x\ge0$, so $F_Q\ge(2-2\breve x)^2-\breve x^2\ge\underline F_Q$ ($x\mapsto(2-2x)^2-x^2$ is decreasing on $[0,1]$), $F_\perp\ge\underline F_\perp$, and $\tfrac{bc^2F_\perp}\nu\breve u_\perp\ge-\tfrac{bc^2\max(-\underline F_\perp,0)c\,\mathsf z_{\max}}{\nu_{\min}}\breve s$. By $\mathcal U>0$, $b(-Q)<L+\tfrac12\breve s-kc^2\breve x\tilde y^2$; by $C_Q\ge0$, $C_QQ\ge-\tfrac{C_Q}bL-\tfrac{C_Q}{2b}\breve s+\tfrac{C_Q}bkc^2\breve x\tilde y^2$. The coefficient of $L$ becomes $2-g\nu+\tfrac14L-C_Q/b=1+w-1/b-c^2F_Q/\nu=\mathrm{BL}_-$; $C_Q\le\bar C_Q$ ($F_Q\le(2w+2\lvert m\rvert)^2\le(2w_{\max}+2\breve x_{\max})^2$, $\nu\ge\nu_{\min}$), so $-\tfrac{C_Q}{2b}\breve s\ge-\tfrac{\bar C_Q}{2b}\breve s$. ∎

**Cases.** As in Section 6 of J.5.23, let $\breve x>0$ and $\tilde y>0$: region 1 is $\lvert m\rvert\le\breve x$, $\tilde y\le\ell\breve x$, and it contains all points with $Q_{\boldsymbol\beta}<0$; region 2 is $\tilde y\ge\ell\breve x$, where we write $\xi=\breve x/\tilde y\le1/\ell$; region 3 is $\lvert m\rvert>\breve x$, $\tilde y<\ell\breve x$. In regions 2 and 3, $Q_{\boldsymbol\beta}\ge0$. $\varphi$ is as in J.5.23: $\varphi=kc^2/b$ when $Q_{\boldsymbol\beta}<0$, and $\varphi=\min\bigl(kc^2/b,\ Q_{\boldsymbol\beta}/(\breve x\tilde y^2)\bigr)$ when $Q_{\boldsymbol\beta}\ge0$. The requirements of the regions are:

- region 1: $\mathcal R/(\breve x\tilde y^2)+C_Q\varphi+L\max\bigl(\min(\mathrm{BL}_-,\,2-g\nu+\tfrac14L),0\bigr)/(\breve x\tilde y^2)\ge0$, $C_Q\ge0$ and $\mathrm{BL}_-\ge0$;
- region 2: $C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$ and $C_Q\ge0$;
- region 3: $C_Q+\mathcal R/\tilde y^2\ge0$ and $C_Q\ge0$;

All three regions also require $2(w-m)\ge0$ and $\mathrm{den}>0$. The third term of region 1 is new on this page: $L\ge0$, and the coefficient of $L$ is $\mathrm{BL}_-\ge0$ when $Q_{\boldsymbol\beta}<0$ and $2-g\nu+\tfrac14L\ge0$ when $Q_{\boldsymbol\beta}\ge0$ (by (S2), see below); both are at least $\max(\min(\mathrm{BL}_-,2-g\nu+\tfrac14L),0)$.

By (S2), $2-g\nu+\tfrac14L\ge0$ holds under (W1)(W7): $\nu\le1+4c^2w$ and $w=1+\tfrac14L$, so $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$; when $1-4gc^2>0$ this is increasing in $w$, and at $w=1$ it equals $2-g(1+4c^2)>0$.

**Lemma 9 (the one-beat lemma; manual derivation, with the certificates and side conditions of Section 7 as premises).** Let $c$ lie in one of the segments of the table of Section 7, and let the box certificate, the scalar certificate and (S1) to (S5) of that segment hold. If $L\ge0$ and $\mathcal U(\mathsf S)>0$, then $L'>0$. If $\mathsf S$ moreover satisfies the hypotheses of Lemma 7, then $\breve s'<\tfrac12$ and $\mathcal U(\mathsf S')\ge g\,\mathcal U(\mathsf S)$.

*Proof.* $L'>0$: by (G1), $\nu L'=2L+\tfrac14L^2+Q+4\breve s$. When $Q\ge0$, $\nu L'\ge2L+Q+4\breve s\ge0$, and equality requires $L=Q=\breve s=0$, in which case $\mathcal U=-kc^2\breve x\tilde y^2\le0$, contradicting $\mathcal U>0$. When $Q<0$, $\mathcal U>0$ gives $Q>-(L+\tfrac12\breve s)/b$, and with $b\ge\tfrac12$ from (S1), $\nu L'>2L-L/b+\tfrac14L^2+(4-\tfrac1{2b})\breve s\ge0$. This part only uses $L\ge0$ and $\mathcal U>0$ (and $b\ge\tfrac12$ from (S1)), not the certificates. $\breve s'\le\breve s'_{\max}<\tfrac12$ follows from (W5) and the additional check of the scalar certificate.

$\mathcal U'\ge g\,\mathcal U$: first let $\breve x>0$ and $\tilde y>0$. The point lies in some region, and there the box certificate gives all requirements of that region, including $w-m\ge0$, $\mathrm{den}>0$, and $C_Q\ge0$ when $Q_{\boldsymbol\beta}<0$; the table of the scalar certificate gives $\breve s'_{\max}<\tfrac14$, $\breve x_{\max}\le1$ and $\mathrm{BS}^{(i)}_\pm,\mathrm{BN}^{(i)}>0$. So Lemma 8 applies, and $E\ge E_{\boldsymbol\beta}$. $P_m\ge0$ (the remark after Lemma 4 of J.5.23: $w-1\ge0$ and $3w+1+6m\ge w+1$).

- Region 1, $Q_{\boldsymbol\beta}<0$: $E_{\boldsymbol\beta}\ge L\,\mathrm{BL}_-+\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Qkc^2/b\bigr]$, which differs from the requirement of region 1 only by the nonnegative $L\bigl(\mathrm{BL}_--\max(\min(\cdot),0)\bigr)$, so $E_{\boldsymbol\beta}\ge0$.
- Region 1, $Q_{\boldsymbol\beta}\ge0$: $C_QQ_{\boldsymbol\beta}\ge C_Q\breve x\tilde y^2\varphi$ and $L(2-g\nu+\tfrac14L)\ge L\max(\min(\cdot),0)$, so $E_{\boldsymbol\beta}\ge0$.
- Region 2: $Q_{\boldsymbol\beta}=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)$, and by (S2) and $P_m\ge0$, $E_{\boldsymbol\beta}\ge\tilde y^2\bigl[C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\bigr]\ge0$.
- Region 3: $Q_{\boldsymbol\beta}\ge\tilde y^2$ and $E_{\boldsymbol\beta}\ge\tilde y^2\bigl[C_Q+\mathcal R/\tilde y^2\bigr]\ge0$.

Now the degenerate points. When $\tilde y=0$: $\mathbf r=0$, $R_\perp=0$, $y_+=0$, $\mathrm{Cre}=0$ and $\mathcal R=0$; if $\breve x>0$, the point lies in a box of region 1 or region 3 (the range of $\tilde y/\breve x$ in the boxes contains $0$), the certificate gives $C_Q\ge0$, $w-m\ge0$, $\mathrm{den}>0$, and in region 1 also $\mathrm{BL}_-\ge0$; so $E_{\boldsymbol\beta}$ is $L(2-g\nu+\tfrac14L)+C_QQ_{\boldsymbol\beta}+bc^2P_m/\nu\ge0$ ($Q_{\boldsymbol\beta}\ge0$) or $L\,\mathrm{BL}_-+bc^2P_m/\nu\ge0$ ($Q_{\boldsymbol\beta}<0$). When $\breve x=0$: $a_Y=0$, $\breve x_{\mathbf p}=0$, $\mathrm{Cre}=0$, $Q_{\boldsymbol\beta}=12m^2+\tilde y^2\ge0$ and $E_{\boldsymbol\beta}=L(2-g\nu+\tfrac14L)+C_QQ_{\boldsymbol\beta}+\mathcal R$; if $\tilde y>0$ the point lies in a box of region 2 ($\xi=0$) and the certificate gives the requirements of region 2; if $\tilde y=0$ the point lies in a box of region 2 ($\hat y=0$), the certificate gives $C_Q\ge0$, $w-m\ge0$ and $\mathrm{den}>0$, and $\mathcal R=0$. In both cases $E_{\boldsymbol\beta}\ge0$.

Finally $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_\pm\breve s+\mathrm{BN}^{(i)}\breve s'\ge0$, that is $\mathcal U'\ge g\,\mathcal U$. ∎

Lemma 9 holds for general states satisfying the hypotheses of Lemma 7; the pure initial state is used only at the start (Section 8).

## The certificate

**Parameters.** The retention rates are split into three segments $[0,\tfrac1{10}]$, $[\tfrac1{10},\tfrac3{20}]$ and $[\tfrac3{20},\tfrac15]$, all with the same constants:

| $b$ | $k$ | $g$ | $\ell$ | $h_1$ | $h_2$ | $h_3$ | $h_4$ | $h_{12}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\tfrac{11}{16}$ | $20$ | $\tfrac{33}{32}$ | $4$ | $1$ | $\tfrac18$ | $8$ | $\tfrac3{10}$ | $\tfrac94$ |

$b,k,g,\ell,h_{12}$ are dyadic rationals and can be represented exactly in the box certificate; $h_3,h_4$ appear only in the scalar certificate, where exact rationals are used.

**The inequalities to verify (box certificate).** For every segment and every region, verify all requirements of that region in "Cases" of Section 6 at every point of the region satisfying (W1) to (W4) and (W7). All these quantities are written, with the formulas of Section 4 and of Section 5 of J.5.23, as functions of seven variables: the first six are those of Section 7 of J.5.23, and the seventh is $\nu_o$; $\nu_{\boldsymbol\beta}=1+4\breve x^2$ and $\nu=\nu_{\boldsymbol\beta}+\nu_o$ (used in $g\nu$, $C_Q$, $\mathrm{BL}_-$, $a_{\mathcal G}$, $\mathrm{den}$, $\mathrm{Cre}$ and $bc^2(\cdot)/\nu$), $a_Y=h_{12}kc^3\breve xp$, $\varpi=w+1+3m$, $p^2=\varpi^2+\tfrac12\tilde y^2(1-\theta_\perp^2)$, $\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$ and $\lVert R_\perp\rVert=\theta_\perp\tilde y$. The expressions of region 1 are divided by $c^2$, and those of regions 2 and 3 by $\tilde y^2$, as in J.5.23.

**Variables and initial boxes.** Write $\bar c$ for the right end of the segment; in the initial boxes $w_{\max}$ is taken as $1+\tfrac14L_Q(\bar c)$.

- Region 1: $c$, $w-1$, $\hat x=\breve x/c$, $\varsigma=m/\breve x$, $\psi=\tilde y/\breve x$, $\theta_\perp$, $\nu_o$; the initial box is the segment of $c$, $w-1\in[0,\tfrac14L_Q(\bar c)]$, $\hat x\in[0,\sqrt{w_{\max}}]$, $\varsigma\in[-1,1]$, $\psi\in[0,\ell]$, $\theta_\perp\in[0,1]$ and $\nu_o\in[-\breve s_{\max},0]$.
- Region 2: $c$, $w-1$, $\hat y=\tilde y/c$, $\xi$, $\hat m=m/c$, $\theta_\perp$, $\nu_o$; $\hat y\in[0,\hat y_{\max}]$, $\xi\in[0,1/\ell]$, $\hat m\in[-\hat m_{\max},\hat m_{\max}]$, and in the computation $\hat x=\xi\hat y$ is intersected with $\hat x\le\sqrt w$.
- Region 3: $c$, $w-1$, $\hat x$, $\hat m$, $\psi$, $\theta_\perp$, $\nu_o$, with the ranges above.

$\hat y_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})+12w_{\max}$ and $\hat m_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})/12+w_{\max}$, derived as in Section 7 of J.5.23: from Fact 2, (W1)(W2), the two bounds after (W4) and $\nu_{\boldsymbol\beta}\le1+4\bar c^2w_{\max}$ from (W7), then dividing by $c^2$. The lower end of $\nu_o$: by (W7), $\nu_o\ge-\breve s_{\max}(c)$ for every $c$ of the segment; $\breve s_{\max}$ is increasing in $c$ (Section 6), so the value at the right end of the segment, or any larger upper bound, covers the whole segment. The first implementation takes the rational upper bound computed by the scalar certificate over the whole segment (table below); the second takes an outward enclosing interval of $\breve s_{\max}(\bar c)$.

**Discarding and passing.** On a box, if the interval upper end of one of the following quantities is below zero, the box contains no admissible point and is discarded: $L_Q(c)-L$ from (W1); $w-\hat x^2$ from (W2); $w+3m-4\breve x^2/c$ from (W3); $L_Q(c)\,\nu_{\boldsymbol\beta}-2L-\tfrac14L^2-Q_{\boldsymbol\beta}$ from (W4); in region 2 also $\sqrt w-\hat x$, in region 3 also $\hat m^2-\hat x^2$. In regions 2 and 3 the first implementation also uses $Q_{\boldsymbol\beta}$ and $L_Q(c)\nu_{\boldsymbol\beta}-2L-\tfrac14L^2$ (both nonnegative in these two regions). Only these constraints, which follow from (W1) to (W4) and the definitions of the regions, are used. If the interval lower ends of all requirements are at least zero and the lower end of $\mathrm{den}$ is positive, the box passes. Otherwise the box is bisected along one variable and both halves are treated again; how the direction is chosen affects only the number of boxes, not the conclusion. The certificate holds when, starting from the initial box, every box eventually passes or is discarded. $L_Q(c)$ is computed in intervals by $r_Q=\bigl(48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}\bigr)/\bigl(2(12-21c^2)\bigr)$. In all three regions the second implementation also checks $2-g\nu+\tfrac14L\ge0$.

**Interval arithmetic.** Both implementations compute every quantity as an interval containing its true value.

- The first: the endpoints are double-precision floating-point numbers, that is dyadic rationals. After every addition, subtraction, multiplication, division and square root, the lower end is moved to the adjacent floating-point number towards $-\infty$ and the upper end to the adjacent one towards $+\infty$. By IEEE 754 these five operations are correctly rounded (error at most half a unit in the last place), so the moved interval contains the true value; this relies on the square root of the numerical library used being correctly rounded as well. The constants $b,k,g,\ell,h_{12}$ are represented exactly; the endpoints of the segments are rounded outward, and constants such as $\tfrac23$ that are not representable are replaced by outward enclosing intervals. Square roots are taken only of quantities known to be nonnegative; a negative lower end is cut to zero, and a negative upper end gives not-a-number, which makes the box fail. When a product gives not-a-number (zero times infinity), the result is $(-\infty,+\infty)$; division by an interval containing zero gives $(-\infty,+\infty)$. When the lower end of any requirement is not-a-number, the box fails. The bisection depth limit is $60$ and is not reached.
- The exact recheck of the first: the same formulas are recomputed with integer fixed-point interval arithmetic, with endpoints the exact rationals given by integers divided by $2^{72}$, rounded outward at every step; for square roots the lower end uses the integer square root rounded down and the upper end rounded up; division by an interval containing zero raises an error and counts as failure. It reads the endpoints of every leaf of the first implementation as exact rationals and checks: all leaves lie inside the initial box, and the sum of the volumes of the leaves equals the volume of the initial box exactly (leaves obtained by bisection have disjoint interiors, so they cover the initial box); the initial box covers the variable ranges of Section 6 (exactly recomputed upper bounds); every passing leaf still passes in the exact recomputation, and every discarded leaf indeed has a constraint whose upper end is below zero in the exact recomputation. This holds on all three segments and all three regions. So the conclusion of the first implementation does not depend on the assumptions about IEEE rounding and square roots; this pass shares the code of the formulas with the first implementation.
- The second: written separately from the same formulas as this page, without using the code of the first; it is a second program for the same formulas, not a second derivation of them. The whole program runs in the hardware's upward rounding mode, and lower ends are computed as $-((-a)\circ b)$; for square roots the hardware result is taken and then moved to the adjacent floating-point number on each side, which gives an enclosing interval in any rounding mode; not-a-number in multiplication or division, and division by an interval containing zero, give $(-\infty,+\infty)$; compilation is required to respect the runtime rounding mode and not to fuse multiplication and addition into one step. The bisection depth limit is a runtime parameter and is not reached (the actual maximum depth is $45$).

**Rigour of the initial boxes.** In the first implementation, the upper end of $w-1$ is the interval upper end of $L_Q(\bar c)$, divided by $4$ and multiplied by $1+10^{-12}$; the upper end of $\hat x$ is $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$; $\hat y_{\max},\hat m_{\max}$ are computed in ordinary floating point (with $w_{\max}$ in the formulas replaced by the larger square of the upper end of $\hat x$), $225/(48-138\bar c^2)$ is multiplied by $1+10^{-12}$, and $\hat y_{\max},\hat m_{\max}$ by $1+10^{-9}$; the relative error of these few floating-point operations is of order $10^{-16}$, far below the margins. The exact recheck also checks separately that the initial box covers these ranges. The second implementation derives the initial boxes independently with outward-rounded interval arithmetic, and the box of the first contains it in every coordinate. On the segment $[\tfrac3{20},\tfrac15]$:

| upper end | first | second |
| --- | --- | --- |
| $w-1$ | $0.0503066590419898$ | $0.0503066590419390$ |
| $\hat x$ | $1.02516$ | $1.02485$ |
| $\hat y$ | $4.33573$ | $4.33479$ |
| $\hat m$ | $1.25162$ | $1.25135$ |
| $-\nu_o$ | $0.06949$ | $0.06766$ |

**Numbers of boxes (describing one run only, not part of the proof).** The table below is one run of the first implementation; everything passes and no box fails; the counts include the trial child boxes evaluated when choosing the bisection direction, and the parentheses give the numbers of passing leaves and discarded leaves. Another bisection strategy gives other counts: on the last segment the second implementation evaluated $490017$ boxes over the three regions together.

| segment of $c$ | boxes in region 1 | region 2 | region 3 | maximum depth |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $385$ ($38$, $1$) | $1$ ($1$, $0$) | $1$ ($1$, $0$) | $12$ |
| $[\tfrac1{10},\tfrac3{20}]$ | $7207$ ($776$, $0$) | $197$ ($19$, $3$) | $17$ ($2$, $0$) | $21$ |
| $[\tfrac3{20},\tfrac15]$ | $622229$ ($63765$, $5$) | $3395$ ($310$, $58$) | $551$ ($50$, $9$) | $47$ |

**Scalar certificate.** With interval arithmetic with exact rational endpoints (integers divided by $2^{72}$, rounded outward at every step, both ends of square roots rounded outward with the integer square root), $c$ ranging over the whole segment and $L_Q$ taken as the hull of its values at the two ends (the monotonicity of Fact 2), the lower bounds of $\mathrm{BS}^{(i)}_\pm$, $\mathrm{BN}^{(i)}$ and the bounds of the window quantities are computed with the formulas of Section 6. The same program also checks $\breve s_{\max}<\tfrac12$, $\breve s'_{\max}<\tfrac12$, $\mathsf z_{\max}-1/(2b)>0$, $\breve x_{\max}\le1$ and $\nu_{\min}>0$. The results on each segment (upper bounds rounded up, lower bounds rounded down) are as follows; on all three segments the upper bound of $\breve s'_{\max}$ is below $\tfrac14$, which is the condition required by Lemma 8.

| segment of $c$ | $L_Q\le$ | $\breve s_{\max}\le$ | $\breve s'_{\max}\le$ | $\tfrac1{1-2\breve s'_{\max}}\le$ | $\nu_{\min}\ge$ | $\min_i\mathrm{BS}^{(i)}_+\ge$ | $\min_i\mathrm{BS}^{(i)}_-\ge$ | $\min_i\mathrm{BN}^{(i)}\ge$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $0.04769$ | $0.01517$ | $0.04277$ | $1.0936$ | $0.9848$ | $3.0620$ | $3.2059$ | $0.4893$ |
| $[\tfrac1{10},\tfrac3{20}]$ | $0.10968$ | $0.03609$ | $0.09814$ | $1.2442$ | $0.9639$ | $2.5324$ | $2.9074$ | $0.4416$ |
| $[\tfrac3{20},\tfrac15]$ | $0.20123$ | $0.06949$ | $0.17987$ | $1.5619$ | $0.9305$ | $0.2398$ | $0.8998$ | $0.1333$ |

The column $\breve s_{\max}$ is the lower end of $\nu_o$ (with the sign reversed) in the box certificate of the first implementation. It is the hull over the whole segment and exceeds the true value at the right end of the segment: at $c=\tfrac15$, $\breve s_{\max}(\tfrac15)\approx0.06766$.

**Side conditions (exact rationals).** On every segment:

- (S1) $b\ge\tfrac12$, $g>1$, $\ell^2\ge12$, $12-21c^2>0$, $48-138c^2>0$ and $\tfrac12\le4b$. The two polynomial conditions are tightest at the right end of the segment: at $\bar c=\tfrac15$ they are $11.16$ and $42.48$.
- (S2) $2-g(1+4c^2)>0$ and $1-4gc^2>0$. Both decrease in $c$, so only $\bar c$ needs checking; on the three segments the values are $0.9275$, $0.8759375$, $0.80375$ and $0.95875$, $0.9071875$, $0.835$.
- (S3) $b(1-c^2)>kc^3(1-c)^2\sqrt{4+L_Q(c)}/2$. The left side decreases in $c$; $c^3(1-c)^2$ increases for $c<\tfrac35$, and $L_Q$ increases, so it suffices to check at $\bar c$. With the upper bound of Fact 2 in place of $L_Q(\bar c)$ and a rational upper bound for the square root, the left side minus the right side is at least $0.6643$, $0.6225$, $0.5549$ in turn.
- (S4) $c\,(4+L_Q(c))\le1$. The left side increases; at $\bar c$, with the upper bound of Fact 2, $1-\bar c(4+225\bar c^2/(48-138\bar c^2))$ is at least $0.5951$, $0.3830$, $0.1576$ in turn.
- (S5) $h_1,h_2,h_3,h_4>0$, and $h_{12}$ is a dyadic rational.

(S4) is the hypothesis $c\,\mathsf z_{\max}\le1$ of Lemma 7; (S3) is used only at the start.

## Proof of the theorem

Let $0<c\le\tfrac15$ and $\mathsf z_0>4$ ($\gamma_2>0$), and let the eight cells be an arbitrary sequence of eight cells split by share; take the constants of the table of Section 7, and when $c$ is a common end of two segments take either segment. Suppose the first share does not win. $\tfrac15<\sqrt{4/7}$, so by Fact 2, $\mathsf z_n\le r_Q(c)$ for every $n\ge0$, that is $L_n\le L_Q(c)$. By Lemma 1, every $\mathsf S_n$ satisfies (M1)(M2)(M3). Write $\mathcal U_n=\mathcal U(\mathsf S_n)$.

**Start, $n=0$.** $L_0=\mathsf z_0-4>0$. On this page, with the definitions of Section 7 of J.5.22, take $\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$ and $\mathbf d_0=\Pi_2v/\sqrt{\gamma_2}$, so $\lvert\mathbf d_0\rvert=1$ and $\lvert\mathbf a_0\rvert^2=\mathsf z_0$; the three blocks of $\mathsf S_0$ are $A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$, $B=c\,\mathbf a_0\mathbf d_0^{\!\top}$ and $D=c\,\mathbf d_0\mathbf d_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf d_0\mathbf d_0^{\!\top})$. Write $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$.

- Fact 2 of J.5.21 with $\rho=\rho_0/\gamma_2$: $Q(\rho)=\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0=\tfrac34\mathsf z_0L_0$, so $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2\ge0$; and $\breve s_0\ge0$. In particular $bQ_0>-L_0-\tfrac12\breve s_0$. By the derivation of (W5) in Lemma 7 (which only uses (G1), (M1), $0\le L_0\le L_Q(c)$, $L_1\le L_Q(c)$ and this inequality), $\breve s_0\le\breve s_{\max}<\tfrac12$, so $\mathbf u_0$ is determined up to sign.
- For every unit vector $\mathbf u$ of the second share, $B\mathbf u=c\,\mathbf a_0\langle\mathbf d_0,\mathbf u\rangle$, so $\breve x_0\le\tfrac c2\sqrt{\mathsf z_0}\le\tfrac c2\sqrt{4+L_Q(c)}$; when $B\mathbf u\ne0$, $\mathbf e=\pm\mathbf a_0/\lvert\mathbf a_0\rvert$, $X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$, $\tilde X_0$ is the projection of $\varepsilon\Delta_0$ removing the direction of $T_{\mathbf e}$, and $\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$; when $B\mathbf u=0$, $\breve x_0=0$.

So, with coordinates fixed by any unit vector of the second share,

$$
\mathcal U_0\ \ge\ L_0+\lVert\Delta_0\rVert^2\Bigl[b(1-c^2)-kc^3\varepsilon^2\,\tfrac12\sqrt{4+L_Q(c)}\Bigr]\ \ge\ L_0>0,
$$

where the brackets are positive by (S3). Taking $\mathbf u=\mathbf u_0$ gives $\mathcal U_0>0$.

**Induction.** Let $L_n\ge0$, $\breve s_n<\tfrac12$ and $\mathcal U_n>0$. By the first sentence of Lemma 9 (which only uses $L_n\ge0$ and $\mathcal U_n>0$), $L_{n+1}>0$. Then the hypotheses of Lemma 7 hold: (M1)(M2)(M3) come from Lemma 1, $0\le L_n,L_{n+1}\le L_Q(c)$ and $L_{n+2}\le L_Q(c)$ from the assumption, $bQ_n>-L_n-\tfrac12\breve s_n$ from $\mathcal U_n>0$, and $c\,\mathsf z_{\max}\le1$ is (S4). By Lemma 9, $\breve s_{n+1}<\tfrac12$ and $\mathcal U_{n+1}\ge g\,\mathcal U_n>0$. So $\mathcal U_n\ge g^n\mathcal U_0$ for every $n\ge0$.

**Contradiction.** $kc^2\breve x_n\tilde y_n^2\ge0$ and $Q_n\le\alpha_n$, so by (W1)(W5)

$$
\mathcal U_n\ \le\ L_n+bQ_n+\tfrac12\breve s_n\ \le\ L_Q(c)+b\,\alpha_{\max}+\tfrac12\breve s_{\max},
$$

and $\mathcal U_n$ is bounded; but $g>1$ and $\mathcal U_n\ge g^n\mathcal U_0\to\infty$, a contradiction. So $\mathsf z_n>r_Q(c)$ at some beat, and by item 3 of Result 8 of J.5 the first share wins. ∎

$g=\tfrac{33}{32}$ is very close to $1$, so the upper bound this argument gives on the number of beats needed to leave the window is poor, and this page does not state it as a quantitative result. On the reachable trajectories tried in evidence (c), the ratio $\mathcal U'/\mathcal U$ inside the window is never below about $1.92$ (`NUM`).

## What is not yet proved

- Larger $c$ in the full model. When the adversary chooses the bases of both shares freely at every beat, that the pure-state threshold is exactly $\tfrac15$ is now proved on $0<c\le\tfrac15$ (this page; on $0<c\le\tfrac1{10}$ there is also the manual derivation of J.5.22) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of J.5.20); on $\tfrac15<c<\tfrac{39}{40}$ it is still not proved (Section 9 of J.5.16).
- The reduced model. When the second share occupies one cell, J.5.23 proves the threshold up to $0<c\le\tfrac7{20}$; there $B_\perp$, $\tau$ and the tilt of the principal direction are absent, and none of the costs of Section 5 and Lemma 8 of this page arise.
- Why the method stops at $\tfrac15$. The following are computations on $[\tfrac15,\tfrac{21}{100}]$ and only numerical observations (`NUM`), not statements about larger $c$. With the other constants unchanged: for $k=14$ the smallest lower bound of the scalar coefficients is only $5\times10^{-5}$, and for $k=16$ the lower bound of $\min_i\mathrm{BS}^{(i)}_+$ is about $-0.28$ (these two numbers are lower bounds from interval arithmetic with exact rational endpoints); on the other hand, for $k=14$ and $16$ the box inequality of region 1 is negative at some points, which no subdivision removes. The two sides meet near $c\approx0.2$. What blocks is the coefficient $\mathrm{BS}^{(i)}_+$ of $\breve s$: the cost $c\,\mathsf z_{\max}\bar C_\perp$ of $B_\perp$ and the storage-term cost $\mathrm W^{(i)}_\tau$ of the tilt are both estimated globally with the window maxima $\alpha_{\max},\breve x_{\max},1/(1-2\breve s'_{\max})$, and the latter grows linearly in $k$. Possible approaches (not carried out): computing the coefficients of $\breve s,\breve s'$ box by box inside the box certificate; splitting $\alpha'$ between $\tilde y_{\mathbf p}$ and $m_{\mathbf p}$ as it actually is instead of taking the $\max$; letting the coefficient of $\breve s$ depend on $c$. Reaching $\tfrac3{10}$ or $\tfrac7{20}$ (the range of J.5.23 in the reduced model) needs finer estimates.
- The certificate is sensitive to the lower end of $\nu_o$. When the range of $\nu_o$ on the third segment is widened to $[-0.0871,0]$, region 1 has boxes with negative values near $c\approx0.2$ (`NUM`). The lower end $-0.06949$ used on this page is below $-\breve s_{\max}(\tfrac15)\approx-0.06766$, so it covers all $\nu_o$ allowed by (W7) and the certificate holds; but the margin in this direction is small.
