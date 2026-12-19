# J.5.25 The Pure-State Threshold with One Cell in the Second Share for Retention between $\tfrac{23}{40}$ and $\tfrac{39}{40}$ {#sec-klein64-threshold-one-cell-high}

The conjecture of Section 9 of [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) says: for a pure state with $\gamma_2<\tfrac15$ the first share wins. When the adversary chooses arbitrary eight cells split by share at every beat, it is proved on $0<c\le\tfrac38$ ([J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth), computer-assisted proof) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of [J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)). [J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) looks at a narrower adversary: the component of the pure initial state in the second share lies in one cell $\mathbf f_5$, and the basis of the second share that the adversary takes at every beat contains $\mathbf f_5$, so in effect the adversary only chooses the basis of the first share; in this reduced model J.5.23 proves that the pure-state threshold is exactly $\tfrac15$ on $0<c\le\tfrac9{20}$ (computer-assisted proof). This page treats a segment of larger retention rates in the same reduced model: for $\tfrac{23}{40}\le c\le\tfrac{39}{40}$, a pure initial state with $0<\gamma_2<\tfrac15$ makes the first share win against every sequence of such eight cells (the theorem of Section 1), so in this model the pure-state threshold is exactly $\tfrac15$ on this segment as well (the corollary of Section 1). At $c=\tfrac{39}{40}$ this segment joins the range $\tfrac{39}{40}\le c<1$ of Theorem P⁺ of J.5.20 (this model is a special case of the full model), so the threshold of this model is proved on $0<c\le\tfrac9{20}$ and on $\tfrac{23}{40}\le c<1$, and it is not proved only on $\tfrac9{20}<c<\tfrac{23}{40}$ (Section 9). The proof is again a potential-function argument: if the first share does not win, the state at every beat lies in a window: for $c\le\tfrac7{10}$ item 3 of Result 8 of J.5 confines the weight ratio to a window, and for $\tfrac7{10}\le c\le\tfrac{39}{40}$ (the extended segment below) Theorem U of Section 8 of [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) confines the normalised largest eigenvalue to a window; inside the window the potential is multiplied by at least $g$ per beat ($g$ is $\tfrac{257}{256}$, $\tfrac{1025}{1024}$ or $\tfrac{65537}{65536}$, depending on the segment), and it is also bounded there; the two facts contradict each other. There are three differences from J.5.23. First, the potential is $\Psi=L+\Theta Q$ with a constant $\Theta$, and it grows only inside a region $\mathcal O$, so the certificate also verifies that $\mathcal O$ is forward invariant along the trajectory (Section 4). Second, the retention rate is larger on this segment, and the lower bound for one beat needs three properties of the states on the trajectory: the block form and the spectral form of the memory inequality, and a memory gap that holds from beat $1$ on (Section 3); so the one-beat lemmas of this page hold only for states on the trajectory, not for general states as in J.5.23. Third, $\tfrac{23}{40}\le c\le\tfrac{253}{400}$ uses Scheme 1, which takes the worst case term by term in the terms with $\mathbf r$ and $R_\perp$; $\tfrac{253}{400}\le c\le\tfrac{39}{40}$ uses Scheme 2, which first proves that a lower bound for each inequality to be shown, affine in $\omega$, is smallest when $\mathbf r$ is parallel to an eigenvector of $R_\perp$ (Lemma V) and then verifies it at such vertices (Sections 5 and 6). The remaining scalar inequalities are verified box by box with interval arithmetic and bisection for $38$ groups of parameters on $91$ rectangles with $c\le\tfrac7{10}$ and on the $15+58$ rectangles of the extended segment (Section 7). This page holds only for this reduced model: on the beat where a gate sequence changes frame, the basis it gives to the second share does not contain $\mathbf f_5$, so gate sequences are in general not a special case of this model; for the full model $\tfrac38<c<\tfrac{39}{40}$ remains a conjecture.

Evidence. The theorem is a computer-assisted proof. Its structure, namely Lemma Z of Section 2, Lemmas C, C′ and G and the window given by Theorem U in Section 3, Lemmas B and M and the lower bound for $E_{\mathrm{II}}$ of Section 4, Lemmas A, V, A′ and A″ of Sections 5 and 6, the three filters of the certificate for the extended segment in Section 7, and the argument of Section 8, is a manual derivation; the block formula and the identity for the memory gap in Section 3, the identity for $E_{\mathrm I}$ and the algebra of Lemma B in Section 4, the decomposition of $\zeta-\breve x\varpi$ in Section 5, the block formula for $Z$ and the four formulas at a vertex in Section 6, and the factorisation of $\partial_c\omega_c$, the decomposition in Lemma M and the derivatives in the three filters used for the extended segment are identities, derived by hand and also checked by symbolic computation (exact computation, all residuals zero); the two normalised brackets $v_1,v_2$ of Scheme 1 in Section 5 were compared with the unnormalised expressions only at random points with fifty digits (`NUM`). The remaining scalar inequalities (Section 7) are verified with interval arithmetic and bisection, with two independently written implementations, both running under the hardware's upward rounding. In implementation A the endpoints are double-precision numbers, and each box takes the larger of two lower bounds, the natural interval extension and the first-order centred form; implementation B is written only from the text of the proof, without looking at the code of implementation A, and its parametrisation, bisection direction and lower-bound method all differ from those of implementation A. Both implementations pass on all $91$ rectangles ($72$ for Scheme 2 and $19$ for Scheme 1), with no failing box; the box counts, times and depths in the first table of Section 7 come from implementation B. The extended segment has two further implementations: implementation C is adapted from implementation A; implementation D is adapted from implementation B and written only from the text of the proof and Theorem U, without looking at the code of implementation C; both pass on all $15+58$ rectangles of the extended segment (on the last $58$ rectangles, implementation C is run in slices of $c$); the box counts, times and depths in the second table of Section 7 come from implementation C, and the box counts in the third table come from implementation D. The covering rule and the side conditions are checked in exact rational arithmetic. A diagnostic copy of implementation B, changed only in its pass threshold, proves margins on every passing box: $B_{\mathrm I}\ge0.03$ (the first two rectangles of Scheme 1) or $B_{\mathrm I}\ge0.05$ (the other $89$ rectangles), $B_{\mathrm{II}}\ge0.03$ (in Scheme 2, on the boxes that do not certainly violate the memory gap), and $B_m>1$; the lower bound $b_x$ for $\breve x'-\breve x_{\mathrm{lo}}$ is an exact rational, the smallest being $2.58\times10^{-4}$; on the $15$ rectangles of the second table, a similar copy of implementation D proves $B_{\mathrm I}\ge0.07$ and $B_{\mathrm{II}}\ge0.07$; no such margin was certified for the third table. The common weakness of the two implementations is that they are written from the same text, so a transcription error common to both would be detected by neither; the step from the formulas of the text to one beat of the $5\times5$ matrices was compared only at sampled points (`NUM`): the brackets of implementation B were compared with the true beat at $4500$ states with four bases each, and no lower bound ever exceeded the true value; at $13434+9630+9685$ points sampled inside boxes, no point value was ever below the lower bound given by the box. The two implementations for the extended segment have the same weakness, and their leaves were not recomputed in exact rational arithmetic (Section 7). The results relied on are: the second condition of item 3 of Result 8 of J.5 (manual derivation, a premise of this page, used only for $c\le\tfrac7{10}$); Theorem U in Section 8 of J.5.13 (manual derivation, a premise of this page, used only for the extended segment); Corollary F in Section 7 of J.5.16; Facts 1, 3 and 4, the coordinates of Section 3 with (1) and (2), Lemmas 1, 2 and 2′, the component formulas and the proof of Lemma 3, the proof of Lemma 5 (used in Section 4) and the formulas for the start in Section 8 of J.5.23 (they use only this model and the normalisation $\operatorname{Tr}D=1$). Numerical tests (`NUM`): (a) mutation tests, all on the segment $[0.699375,0.7]$: removing (C3), removing the memory gap, taking $\kappa=3$, taking $\kappa=2$, and taking $\Theta=\tfrac{29}{64}$ in Scheme 2 each leave failing boxes; points taken from these boxes were recomputed from the matrices with sixty digits (with a basis of the first share in which the diagonal entries of $Z$ all vanish, so that $\mathcal G=0$ and the lower bound for $E_{\mathrm{II}}$ is an equality), and $\Psi'/\Psi-g$ is, in that order, $-2.57\times10^{-6}$, $-1.57\times10^{-5}$, $-3.21\times10^{-5}$, $-9.96\times10^{-6}$ and $-3.0\times10^{-7}$; when the memory gap is removed the failing boxes lie on the slice $L=0$, and with $\kappa=3$ and $\kappa=2$ it is $B_{\mathrm{II}}$ that fails, near $L=0$, $\Delta_m\to0$; these points satisfy the remaining constraints, and whether they are reachable was not checked. With $\kappa=\tfrac52$ there is also a box on which the lower bound of $B_{\mathrm{II}}$ is $-9.35\times10^{-6}$, not recomputed from the matrices; $\kappa=\tfrac72$ and $\kappa=\tfrac{29}8$ leave no failing box on the $L$ slices tried. On other segments, Scheme 2 with $\Theta=\tfrac{29}{64}$ (on $[0.6325,0.635]$) and Scheme 1 with $\Theta=\tfrac{35}{64}$ (on $[0.575,0.5775]$) both pass; Scheme 1 with $\Theta=\tfrac{35}{64}$ leaves three undecided boxes on $[0.62875,0.63]$, in which no point satisfying the constraints with a negative bracket was found (the numerical minimum of $B_{\mathrm{II}}$ there is about $0.0014$). (b) An adversarial search at $c=0.58,0.63,0.66,0.69,0.70$ (the table at the end of Section 8). The mutation tests and the adversarial search for the extended segment are at the end of Section 7 and the end of Section 8. All conclusions start from the way J.5 attaches the labels to the retaining gate (`MODEL`).

**Notation.** From [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat), with the same meaning: the retention rate $c=1-\eta$, the diagonal blocks $A,D$ and the cross-sheet block $B$, and $r_Q(c)$ of item 3 of Result 8. From [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant), with the same meaning: $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$, $U(\cdot)$, $\omega_c$, $U_c(c)$ and Theorem U of Section 8 ($U(\cdot)$ is unrelated to $U_j$ of this page); "win" means that the weight of the lighter share tends to zero. From [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one), with the same meaning: $\varepsilon=1-c$. From J.5.16, with the same meaning: the eight cells split by share $\mathbf f_1,\dots,\mathbf f_8$ of Section 7 (the first four in the first share) and $\operatorname{diag}$, $\rho_n,\mathsf S_n,\mathsf z_n$, and Corollary F with its $\mathsf r_1,\mathsf r_2$. From [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum), with the same meaning: $(\cdot)_0$ and $Q(\cdot)$ of Section 2. The model of Section 1 of J.5.23, "such eight cells" and the normalisation by $\operatorname{Tr}D_{\mathsf S_n}=1$ ($D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$, $B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$), the symbols $w,L,X,\breve u,\nu,Z,\mathcal G,L_Q,f_Q$ and (F1)(F2)(F3) of Section 2, the symbols $\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,m,\tilde X,\tilde y,\mathbf r,R_\perp,\theta_\perp,\varpi,\mathbf p,p,\zeta,d,\hat\zeta,Z_1,Z_2,G_\perp,F_Q,P_m,\mathcal K,\mathcal K_{\mathrm v},\mathbf q_i,\mu_i,\alpha_i$ and (1)(2) of Section 3, the symbols $\mathrm{pr}',y_Z,j_0,j_1,j_2$ of Section 4, and $\mathbf a_0,\Delta_0$ of Section 8 are taken on this page with the definitions of J.5.23, with the same meaning. The other symbols introduced here are local to this page and unrelated to letters of the same name in [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention), J.5.23 and J.5.24: the segment endpoints $c_a,c_b$, the constants $\kappa,\Theta,g,\breve x_{\mathrm{lo}},\bar L,\Lambda_W,W$ ($\Lambda_W$ is unrelated to $\Lambda_i$), the region $\mathcal O$, the potential $\Psi$, the symbols $m_-,\Delta_m,h,\alpha_{\mathbf e},\mu_{(i)},\mathbf q_{(i)},\mathsf s_j,U_j,\mathsf B,M,M_\circ,\mathbf o,o_5,\mathbf k,\Gamma,E_{\mathrm I},E_{\mathrm{II}},z_{\mathbf e'},\delta_{\mathbf e'},\pi_k,\sigma,n_d,\chi,\Xi,\vartheta,\mathrm{dd},\bar\kappa,\bar y_1,\bar y_+,\lambda_Z,z_{\mathrm{lo}},\Delta_z,A_\Theta,C_\Theta,\mathcal K_0,v_1,v_2,B_{\mathrm I},B_{\mathrm{II}},B_m,b_x,\hat\mu,\omega_i,t_Z,\Lambda_i,Z_{\mathbf e\mathbf e},z_\circ,\varsigma,\xi_j,\mathcal L_{\mathrm I},\mathcal L_{\mathrm{II}},\mathcal L_m,\hat{\mathcal K},\hat y_Z,\hat z,\lambda_+$, the labels (Y1) to (Y4), (T1)(T2), (C1)(C2)(C3) and (W1)(W2), and the lemma names Z, C, C′, G, B, M, A, V, A′ and A″. $\lVert\cdot\rVert$ is the Frobenius norm, $\lVert\cdot\rVert_{\mathrm{op}}$ is the operator norm, $\lvert\cdot\rvert$ is the length of a vector, and $\langle\cdot,\cdot\rangle$ is the Frobenius inner product; $\succeq$ and $\preceq$ between matrices are the positive semidefinite order; $\lambda_{\min}(\cdot)$ is the smallest eigenvalue.

## The model and the results

The model, the way one beat is written and the normalisation are as in Section 1 of J.5.23: $\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$ and $\rho_{n+1}=\mathsf S_n^2$, with $\operatorname{diag}$ taken in the eight cells of beat $n$; the initial state is pure, $\rho_0=vv^{\!\top}$, $\lVert v\rVert=1$, $\Pi_2v=\sqrt{\gamma_2}\,\mathbf f_5$, $\mathsf z_0=\gamma_1/\gamma_2$; the eight cells of every beat are such eight cells; each $\mathsf S_n$ divided by $\operatorname{Tr}D_{\mathsf S_n}$ is still written $\mathsf S_n$, so $D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$, $B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$, and $\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$ is the weight ratio.

**Theorem (the model in which the second share occupies one cell; computer-assisted proof).** Let $\tfrac{23}{40}\le c\le\tfrac{39}{40}$, and let the pure initial state $\rho_0=vv^{\!\top}$ satisfy $0<\gamma_2<\tfrac15$, that is $\mathsf z_0>4$, with $\Pi_2v$ parallel to $\mathbf f_5$. Then the first share wins against every sequence of such eight cells.

**Corollary (the threshold is exactly $\tfrac15$; manual derivation).** Let $\tfrac{23}{40}\le c\le\tfrac{39}{40}$, and let the pure initial state $\rho_0=vv^{\!\top}$ have $\Pi_2v$ parallel to $\mathbf f_5$. Then it makes the first share win against every sequence of such eight cells if and only if $\gamma_2<\tfrac15$.

*Proof.* As the proof of the corollary in Section 1 of J.5.23. For $0<\gamma_2<\tfrac15$ this is the theorem; for $\gamma_2=0$ the second share stays zero; for $\gamma_2=1$ the first share stays zero and the second share wins. Let $\tfrac15\le\gamma_2<1$. Take one and the same set of eight cells at every beat: the four cells of the first share give $\Pi_1v$ equal amplitudes, and the four cells of the second share contain $\mathbf f_5$; these are such eight cells. In the notation of Corollary F in Section 7 of J.5.16, $\mathsf r_1=\tfrac14$ and $\mathsf r_2=1$, and Corollary F says that the first share wins if and only if $\gamma_2<\mathsf r_1/(\mathsf r_1+\mathsf r_2)=\tfrac15$; Corollary F and Theorem F, on which it rests, hold for every $0<c<1$, so the range of $c$ is no restriction here. ∎

The skeleton of the proof is as follows.

1. The window (Section 2 and the end of Section 3). Suppose the first share does not win. For $c\le\tfrac7{10}$ we have $c<\sqrt{4/7}$, so by Fact 3 of J.5.23, $L_n\le L_Q(c)$ at every beat; this page replaces $L_Q(c)$ by a dyadic rational $\bar L\ge L_Q(c)$ chosen per segment. On the extended segment, by Theorem U every $\mathsf S_n$ satisfies (W1)(W2), and then $L_n\le W$ in $\mathcal O$.
2. States on the trajectory (Section 3). Every $\mathsf S_n$ satisfies the block form (T1)(T2) and the spectral form (C3) of the memory inequality; for $n\ge1$ it also satisfies the memory gap $c^2w-\breve x^2\ge\Gamma(c)$. None of these depends on the eight cells of the next beat.
3. The region and the potential (Section 4). The one-beat property to be shown is: if $\mathsf S_n$ lies in the region $\mathcal O$ and $L_n,L_{n+1}\le\bar L$ (on the extended segment: $\mathsf S_n$ satisfies (W1)(W2)), then $\mathsf S_{n+1}$ also lies in $\mathcal O$, and $\Psi_{n+1}\ge g\Psi_n$. "$\mathsf S_{n+1}\in\mathcal O$" has four parts: $L'\ge0$ follows directly from (F1); $\breve x'\ge\breve x_{\mathrm{lo}}$ is proved by hand in Lemma M (i); $Q'\ge\kappa\tilde y'^2$ and $m'\ge\breve x'$ reduce to scalar lower bounds $B_{\mathrm I}\ge0$ and $B_m>0$; the growth reduces to $B_{\mathrm{II}}\ge0$.
4. The certificate (Sections 5 to 7). Scheme 1 takes the worst case term by term, and Scheme 2 and the extended segment first reduce to vertices (Lemma V); the three brackets are verified box by box with interval arithmetic on the constraint set of every rectangle. In Scheme 2 and on the extended segment, $B_{\mathrm{II}}\ge0$ is verified only at points satisfying the memory gap.
5. Start and contradiction (Section 8). $\mathsf S_0\in\mathcal O$ and $\Psi_0\ge L_0>0$. In Scheme 1, $\Psi_n\ge g^n\Psi_0$; in Scheme 2 and on the extended segment the gap at beat $0$ is zero and growth starts at beat $1$: $\Psi_n\ge g^{n-1}\Psi_1$ with $\Psi_1\ge L_1>0$. But inside the window $\Psi$ is bounded, a contradiction.

## Exact one-beat formulas and three bounds on $Z$

This section fixes one beat. $\mathsf S\succeq0$ belongs to this model and is normalised by $\operatorname{Tr}D=1$, the eight cells are such eight cells, and the next beat is $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$; the corresponding quantities of $\mathsf S'$ carry a prime. The following results of J.5.23 use only these premises, and this page uses them as they stand; their formulas and proofs are given there.

- Fact 1: $\nu=1+\breve u$, and (F1) $L'\nu=2L+\tfrac14L^2+Q$, (F2) $\nu X'=cZ+\varepsilon\operatorname{diag}Z$, $\nu\boldsymbol\beta'=c\,(A+\Pi_1)\boldsymbol\beta$, (F3) $Q'\nu^2=c^2Q(\mathsf S^2)+(1-c^2)\mathcal G$.
- Fact 3: for $0<c<\sqrt{4/7}$, $L_Q(c)>0$, and $L_Q$ is strictly increasing in $c$.
- The coordinates of Section 3: for $\boldsymbol\beta\ne0$, $X=m\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp$, $\tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$ and $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$; for $\varpi>0$, (1) $\mathbf e'=\mathbf p/p$ and $\breve x'=c\breve xp/\nu$.
- Lemmas 1 and 2: $Z=Z_1+(2w-2m)R_\perp+Z_2$, $Q=12(m^2-\breve x^2)+\tilde y^2$, $Q(\mathsf S^2)=F_QQ+P_m+\mathcal K$; also $Q(\mathsf S^2)=\lVert Z\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=\lVert Z\rVert^2-12\breve x^2p^2$.
- Fact 4 and (2): $\lVert R_\perp\rVert_{\mathrm{op}}\le\sqrt{2/3}\,\lVert R_\perp\rVert$, $\lvert\operatorname{Tr}R_\perp^3\rvert\le\lVert R_\perp\rVert^3/\sqrt6$, $\lVert Z_2\rVert\le y_2$.
- Lemma 2′: $\lvert\mathbf r\rvert^2\mathcal K=\sum_i\alpha_i^2\,\mathcal K_{\mathrm v}(\mu_i)$, and $\mathcal K=\mathcal K_{\mathrm v}(\mu_1)$ when $\mathbf r=0$.

Lemma 3 of J.5.23 assumes $w-m\ge0$. Among the constraints of this page, the first fifteen segments of Scheme 1 do not include this, so Lemma Z (i) below uses $\lvert2w-2m\rvert$ and does not need the assumption. Write $z_{\mathbf e'}=\mathbf e'^{\!\top}Z\mathbf e'$.

**Lemma Z (three bounds on $Z$; manual derivation).** Let $\boldsymbol\beta\ne0$ and $\varpi>0$.

- (i) $y_Z\le\bar y_+=\bar y_1+y_2$, where $\bar y_1\ge0$ and $\bar y_1^2=2j_1^2+\tfrac23j_2^2+(2w-2m)^2\lVert R_\perp\rVert^2+\tfrac83\lvert2w-2m\rvert\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\lvert j_0\rvert/p^2$.
- (ii) $z_{\mathbf e'}=j_0+\bigl((2w-2m+2\varpi)\,\mathbf r^{\!\top}R_\perp\mathbf r+\mathbf r^{\!\top}Z_2\mathbf r\bigr)/p^2\ge z_{\mathrm{lo}}=3\zeta-\Delta_z$, where $\Delta_z=-d+j_2+\bigl((\lvert2w-2m\rvert+2\varpi)\sqrt{2/3}\,\lVert R_\perp\rVert+y_2\bigr)\lvert\mathbf r\rvert^2/p^2$.
- (iii) $\lambda_{\min}(Z)\ge\lambda_Z=\hat\zeta-\sqrt{4\hat\zeta^2+(2w+2m)^2\lvert\mathbf r\rvert^2}-\lvert2w-2m\rvert\sqrt{2/3}\,\lVert R_\perp\rVert-y_2$.

*Proof.* (i) As in the proof of Lemma 3 of J.5.23, except that the cross term $2(2w-2m)\langle\mathrm{pr}'Z_1,\mathrm{pr}'R_\perp\rangle=-\tfrac83(2w-2m)j_0\,\mathbf r^{\!\top}R_\perp\mathbf r/p^2$ is replaced by an upper bound for its absolute value; the sign of $2w-2m$ is not used there. (ii) $\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$. Lemma 3 of J.5.23 gives $\mathbf e'^{\!\top}Z_1\mathbf e'=j_0$; $R_\perp\mathbf e=0$ gives $\mathbf e'^{\!\top}R_\perp\mathbf e'=\mathbf r^{\!\top}R_\perp\mathbf r/p^2$; the $\mathbf e\mathbf e$ entry of $Z_2$ is zero and $Z_2\mathbf e=R_\perp\mathbf r$ (the proof of Lemma 1 of J.5.23), so $p^2\,\mathbf e'^{\!\top}Z_2\mathbf e'=2\varpi\,\mathbf r^{\!\top}R_\perp\mathbf r+\mathbf r^{\!\top}Z_2\mathbf r$. This gives the equality. Then use $\lvert\mathbf r^{\!\top}R_\perp\mathbf r\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$, $\lvert\mathbf r^{\!\top}Z_2\mathbf r\rvert\le\lVert Z_2\rVert\lvert\mathbf r\rvert^2\le y_2\lvert\mathbf r\rvert^2$ and $j_0=3\hat\zeta-j_2=3\zeta+d-j_2$. (iii) The two eigenvalues of $Z_1$ on the plane spanned by $\mathbf e,\mathbf r$ are $\hat\zeta\pm\sqrt{4\hat\zeta^2+(2w+2m)^2\lvert\mathbf r\rvert^2}$, and on the orthogonal complement of the plane it is $-\hat\zeta$, which is not less than the smaller of the two; the smallest eigenvalue of $(2w-2m)R_\perp$ is at least $-\lvert2w-2m\rvert\sqrt{2/3}\,\lVert R_\perp\rVert$, and that of $Z_2$ is at least $-y_2$. By Weyl's inequality, the smallest eigenvalue of the sum is at least the sum of the three smallest eigenvalues. ∎

With $\operatorname{diag}$ taken in such eight cells, $\mathbf e'^{\!\top}(\operatorname{diag}Z)\mathbf e'=\sum_{k\le4}(\mathbf f_k^{\!\top}\mathbf e')^2Z_{kk}$ is a convex combination of the diagonal entries of $Z$, so it is at least $\lambda_{\min}(Z)$, hence at least $\lambda_Z$. $\tfrac7{10}<\sqrt{4/7}$, because $\tfrac{49}{100}<\tfrac47$; for example $L_Q(\tfrac{23}{40})\approx3.60793$, $L_Q(\tfrac{253}{400})\approx6.10185$ and $L_Q(\tfrac7{10})\approx15.60523$. The extended segment goes past $\sqrt{4/7}\approx0.756$: $(\tfrac{619}{800})^2\approx0.5987>\tfrac47$, and there the second condition of item 3 of Result 8 of J.5 gives no conclusion, so the extended segment uses the window at the end of Section 3 instead.

## Properties of the states on the trajectory

J.5.23 uses only the memory inequality $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ and $\breve u\le c^2\mathsf z$ (Fact 2 of J.5.23). The retention rate is larger on this segment, and finer forms of them are needed. The properties of this section hold only for the states $\mathsf S_n$ on the trajectory, and none of them depends on the eight cells of beat $n+1$.

**The block formula for one beat.** Write $M=\rho_0/\gamma_2$ ($n=0$) or $M=\mathsf S_{n-1}^2$ ($n\ge1$), and split it by the first share and $\mathbf f_5$ as $M=M_\circ+\mathbf o\,\mathbf f_5^{\!\top}+\mathbf f_5\mathbf o^{\!\top}+o_5\,\mathbf f_5\mathbf f_5^{\!\top}$, where $M_\circ$ is a matrix on the first share and $\mathbf o$ lies in the first share. For $n=0$, $M_\circ=\mathbf a_0\mathbf a_0^{\!\top}$, $\mathbf o=\mathbf a_0$ and $o_5=1$; for $n\ge1$, Fact 1 of J.5.23 gives $o_5=\nu_{n-1}=1+\breve u_{n-1}$. $M\succeq0$ and $o_5>0$. The eight cells of beat $n$ are such eight cells, and $\operatorname{diag}$ sends the cross-sheet block to zero and fixes $\mathbf f_5\mathbf f_5^{\!\top}$, so the block of the second share of $cM+\varepsilon\operatorname{diag}M$ is $(c+\varepsilon)o_5\,\mathbf f_5\mathbf f_5^{\!\top}=o_5\,\mathbf f_5\mathbf f_5^{\!\top}$; after normalisation

$$
A_{\mathsf S_n}=\frac{c\,M_\circ+\varepsilon\operatorname{diag}M_\circ}{o_5},\qquad \boldsymbol\beta_n=\frac{c\,\mathbf o}{o_5},\qquad D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}.
$$

**Lemma C (two forms of the memory inequality; manual derivation).** Every $\mathsf S_n$ ($n\ge0$) satisfies

$$
A-\varepsilon\operatorname{diag}A-\tfrac1c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}\succeq0, \tag{C1}
$$

and, for $j=1,2,3,4$, with $\mathsf s_j(\cdot)$ the sum of the $j$ smallest eigenvalues,

$$
\mathsf s_j\bigl(A-\tfrac1c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}\bigr)\ \ge\ \varepsilon\,\mathsf s_j(A). \tag{C2}
$$

In particular, $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ and $\breve u\le c^2\mathsf z$.

*Proof.* Use the block formula above. $\operatorname{diag}$ is idempotent, so $\operatorname{diag}A=\operatorname{diag}M_\circ/o_5$ and $A-\varepsilon\operatorname{diag}A=cM_\circ/o_5$. $M\succeq0$ and $o_5>0$, so by the Schur complement $M_\circ\succeq\mathbf o\mathbf o^{\!\top}/o_5$; multiplying by $c/o_5$, $cM_\circ/o_5\succeq c\,\mathbf o\mathbf o^{\!\top}/o_5^2=\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$, which is (C1). By (C1), $\varepsilon\operatorname{diag}A\preceq A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$. Write the four diagonal entries of $A$ in these eight cells in increasing order as $a_1\le a_2\le a_3\le a_4$ (used only in this proof). Weyl's monotonicity gives that $\varepsilon a_i$ is at most the $i$-th smallest eigenvalue of $A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$; the Schur-Horn theorem gives $a_1+\dots+a_j\ge\mathsf s_j(A)$. Together they give (C2). $A\succeq0$, so $\operatorname{diag}A\succeq0$, and (C1) gives $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$. Taking the trace of (C1): $\operatorname{Tr}\operatorname{diag}A=\operatorname{Tr}A=\mathsf z$, so $c\,\mathsf z\ge\lvert\boldsymbol\beta\rvert^2/c=\breve u/c$, that is $\breve u\le c^2\mathsf z$. ∎

The last two are Fact 2 of J.5.23; (C1) is stronger than both. Taking the trace of $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ alone gives only the weaker $\breve u\le c\,\mathsf z$.

**The block form (T1)(T2).** Let $\boldsymbol\beta\ne0$ and write $\alpha_{\mathbf e}=w+3m-4\breve x^2/c$. $A=w\Pi_1+X$, $T_{\mathbf e}$ is $3$ on $\mathbf e$ and $-1$ on its orthogonal complement, and $\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}=\tfrac{4\breve x^2}c\,\mathbf e\mathbf e^{\!\top}$, so

$$
A-\tfrac1c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}=\alpha_{\mathbf e}\,\mathbf e\mathbf e^{\!\top}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(w-m)\,\Pi_{\mathbf e}^\perp+R_\perp\ \succeq\ 0 .
$$

Write the eigenvalues of $R_\perp$ in increasing order as $\mu_{(1)}\le\mu_{(2)}\le\mu_{(3)}$, with unit eigenvectors $\mathbf q_{(1)},\mathbf q_{(2)},\mathbf q_{(3)}$ (all in the orthogonal complement of $\mathbf e$).

- (T1) The block on the orthogonal complement is positive semidefinite: $\mu_{(1)}\ge-(w-m)$. $R_\perp$ is traceless, so $\mu_{(1)}\le0$, hence $w-m\ge0$; moreover the smallest eigenvalue of a traceless symmetric matrix in three dimensions satisfies $\mu_{(1)}\le-\lVert R_\perp\rVert/\sqrt6$ (if $\mu_{(1)}=-a$, then $\mu_{(2)}+\mu_{(3)}=a$ and $\mu_{(2)}\ge-a$, so $\mu_{(2)}^2+\mu_{(3)}^2\le a^2+4a^2$), hence $\lVert R_\perp\rVert\le\sqrt6\,(w-m)$.
- (T2) $\lvert\mathbf r\rvert^2\le\alpha_{\mathbf e}\bigl(w-m+\sqrt{2/3}\,\lVert R_\perp\rVert\bigr)$: for $\mathbf r\ne0$, substitute the vector $\xi\mathbf e-\mathbf r/\lvert\mathbf r\rvert$; for every real $\xi$, $\alpha_{\mathbf e}\xi^2-2\xi\lvert\mathbf r\rvert+(w-m)+\mathbf r^{\!\top}R_\perp\mathbf r/\lvert\mathbf r\rvert^2\ge0$, so the discriminant is not positive; then use Fact 4 of J.5.23; $\alpha_{\mathbf e}\ge0$ is the diagonal entry in the direction $\mathbf e$.

**Lemma C′ (the spectral form; manual derivation).** Let $\boldsymbol\beta\ne0$, $U_j=\alpha_{\mathbf e}+\sum_{i<j}\bigl(w-m+\mu_{(i)}\bigr)$ and $\mathsf B=(w+3m)\,\mathbf e\mathbf e^{\!\top}+(w-m)\,\Pi_{\mathbf e}^\perp+R_\perp$. Then every $\mathsf S_n$ satisfies

$$
U_j\ \ge\ \varepsilon\bigl(\mathsf s_j(\mathsf B)-\lvert\mathbf r\rvert\bigr),\qquad j=1,2,3. \tag{C3}
$$

*Proof.* Write $N_0=A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$. By Ky Fan's minimum principle, $\mathsf s_j(N_0)$ is at most the trace of the compression of $N_0$ to any $j$-dimensional subspace; take the subspace spanned by $\mathbf e,\mathbf q_{(1)},\dots,\mathbf q_{(j-1)}$; by the block formula above, this trace is $U_j$. $A=\mathsf B+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})$, and the eigenvalues of the last term are $\pm\lvert\mathbf r\rvert,0,0$; $\mathsf s_j$ is superadditive (Ky Fan's inequality), so for $j\le3$, $\mathsf s_j(A)\ge\mathsf s_j(\mathsf B)-\lvert\mathbf r\rvert$. By (C2), $U_j\ge\mathsf s_j(N_0)\ge\varepsilon\,\mathsf s_j(A)\ge\varepsilon\bigl(\mathsf s_j(\mathsf B)-\lvert\mathbf r\rvert\bigr)$. ∎

The eigenvalues of $\mathsf B$ are $w+3m$ and $w-m+\mu_{(i)}$. The right-hand sides of (T1) and (T2), and (C3), depend only on the spectrum of $R_\perp$ and on $w,m,\breve x,\lvert\mathbf r\rvert$, not on the direction of $\mathbf r$ in the eigenbasis of $R_\perp$; Section 6 uses this.

**The memory gap.** Let $\mathsf S=\mathsf S_n$ ($n\ge0$), and write $\mathbf k=\mathsf S\mathbf f_5=\boldsymbol\beta+\mathbf f_5$, so $\lvert\mathbf k\rvert^2=\nu$. The $M$ of the next beat is $\mathsf S^2$, with $o_5=\nu$; the trace of $M_\circ$ is $\lVert\mathsf S\rVert^2-\nu$, $\mathbf o$ is the part of $\mathsf S\mathbf k$ in the first share, and the component of $\mathsf S\mathbf k$ along $\mathbf f_5$ is $\mathbf k^{\!\top}\mathbf k=\nu$. $\operatorname{diag}$ preserves the trace and $c+\varepsilon=1$, so $4w'=(\lVert\mathsf S\rVert^2-\nu)/\nu$ and $4\breve x'^2=\lvert\boldsymbol\beta'\rvert^2=c^2(\lvert\mathsf S\mathbf k\rvert^2-\nu^2)/\nu^2$. Hence (an identity, derived by hand and also checked by symbolic computation)

$$
c^2w'-\breve x'^2=\frac{c^2}{4\nu}\Bigl(\lVert\mathsf S\rVert^2-\frac{\lvert\mathsf S\mathbf k\rvert^2}{\nu}\Bigr)=\frac{c^2}{4\nu^2}\Bigl[3\breve u(w-m)^2+\bigl(2w-\tfrac12\breve u\bigr)^2+3\bigl(2m-\tfrac12\breve u\bigr)^2+(2+\breve u)\lvert\mathbf r\rvert^2+(1+\breve u)\lVert R_\perp\rVert^2\Bigr].
$$

The right-hand side of the first equality is $\tfrac{c^2}{4\nu}$ times the squared Frobenius norm of $\mathsf S$ on the directions orthogonal to $\mathbf k$; it is nonnegative and does not depend on the eight cells of beat $n+1$. The second equality uses coordinates: $\lVert\mathsf S\rVert^2=4w^2+12m^2+2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2+2\breve u+1$ and $\lvert\mathsf S\mathbf k\rvert^2=\breve u\,p^2+\nu^2=\breve u(\varpi^2+\lvert\mathbf r\rvert^2)+\nu^2$; what remains is Lagrange's identity $(4w^2+12m^2+\breve u)(1+\breve u)-\breve u\varpi^2=\breve u\bigl(\lvert\mathbf a\rvert^2\lvert\mathbf b\rvert^2-(\mathbf a\cdot\mathbf b)^2\bigr)$ with $\mathbf a=(2w,2\sqrt3\,m,\sqrt{\breve u})$ and $\mathbf b=(\tfrac12,\tfrac{\sqrt3}2,1/\sqrt{\breve u})$ ($\mathbf a,\mathbf b$ are used only here).

**Lemma G (a lower bound for the memory gap; manual derivation).** Write $\Gamma(c)=c^2(1-c^2)^2/\bigl((1+c^2)(1+4c^2)\bigr)$. If $\mathsf S_n$ ($n\ge0$) satisfies $L\ge0$ and $\breve x^2\le c^2w$, then $c^2w_{n+1}-\breve x_{n+1}^2\ge\Gamma(c)$.

*Proof.* Drop the two terms with $\lvert\mathbf r\rvert^2$ and $\lVert R_\perp\rVert^2$ and substitute $\breve u=4\breve x^2$; the bracket is at least $4\bigl[(w-\breve x^2)^2+3\bigl((m-\breve x^2)^2+\breve x^2(w-m)^2\bigr)\bigr]$. For every $m$ and $\theta\ge0$, $(m-s_1)^2+\theta(s_2-m)^2\ge\tfrac{\theta}{1+\theta}(s_2-s_1)^2$; with $s_1=\breve x^2$, $s_2=w$ and $\theta=\breve x^2$, the bracket is at least $4(w-\breve x^2)^2(1+4\breve x^2)/(1+\breve x^2)$, and $\nu=1+4\breve x^2$, so

$$
c^2w'-\breve x'^2\ \ge\ \frac{c^2(w-\breve x^2)^2}{(1+\breve x^2)(1+4\breve x^2)},\qquad w\ge\max\bigl(1,\ \breve x^2/c^2\bigr)>\breve x^2 .
$$

For $\breve x\le c$, $w-\breve x^2\ge1-\breve x^2>0$, and $(1-\breve x^2)^2/\bigl((1+\breve x^2)(1+4\breve x^2)\bigr)$ decreases in $\breve x$; for $\breve x\ge c$, $w-\breve x^2\ge\breve x^2(1-c^2)/c^2$, and $\breve x^4/\bigl((1+\breve x^2)(1+4\breve x^2)\bigr)$ increases in $\breve x$. In both cases the lower bound is smallest at $\breve x=c$, where it equals $\Gamma(c)$. ∎

Under the hypotheses of Lemma G this bound is sharp: for $L=0$, $\breve x=c$, $\mathbf r=0$, $R_\perp=0$ and $m=\tfrac{2c^2}{1+c^2}$ every step above is an equality, and the gap at the next beat is exactly $\Gamma(c)$; this state has $\mathsf S\succeq0$, because $A-\boldsymbol\beta\boldsymbol\beta^{\!\top}$ is $(1-c^2)(1+4c^2)/(1+c^2)$ on $\mathbf e$ and $(1-c^2)/(1+c^2)$ on its orthogonal complement, both positive (exact computation). But this state has $m<\breve x$ ($2c<1+c^2$), so it is not in the region $\mathcal O$ of Section 4. An example inside the region: for $L=0$, $m=\breve x=c$, $\mathbf r=0$ and $R_\perp=0$ the gap is $c^2(1-c)^2\bigl((1+c)^2+6c^2\bigr)/(1+4c^2)^2$, which is $0.029344$ at $c=0.7$, while $\Gamma(0.7)=0.028897$; $\Gamma(\tfrac{23}{40})=0.047936$ and $\Gamma(\tfrac{253}{400})=0.039554$ (exact computation, then rounded). The gap at beat $0$ is zero: $\boldsymbol\beta_0=c\,\mathbf a_0$, so $\breve x_0^2=c^2\mathsf z_0/4=c^2w_0$. So only $\mathsf S_n$ with $n\ge1$ can use the memory gap.

**The window given by Theorem U (manual derivation).** The extended segment uses Theorem U of Section 8 of J.5.13: $U(\rho)=\operatorname{Tr}D_\rho/\lambda_{\max}(\rho)$, and $U_c(c)$ is the unique zero of $\omega_c$ in $(0,\tfrac15)$; if $U(\rho_n)<U_c(c)$ at some beat, the first share wins against every later sequence of eight cells split by share, and such eight cells are a special case. The auxiliary function $\tfrac14(1-U)^2+U^2$ in $\omega_c$ is decreasing on $U\in[0,\tfrac15]$, with values in $[\tfrac15,\tfrac14]$; on $[0,\tfrac15]$, $\omega_c$ is decreasing in $U$ and increasing in $c$, with $\partial_c\omega_c=\tfrac1{16}(1-U)(25U^3+5U^2-21U+7)>0$. Every rectangle of the extended segment takes a dyadic rational $\Lambda_W>5$ with $\omega_{c_a}(1/\Lambda_W)\ge0$ (Section 7); then $\omega_c(1/\Lambda_W)\ge0$ on the segment, that is $1/\Lambda_W\le U_c(c)$. For the pure initial state $U(\rho_0)=\gamma_2=1/(\mathsf z_0+1)$; if $\gamma_2<U_c(c)$, the first share already wins by Theorem U ($U_c(0.7)\approx0.1726$, $U_c(\tfrac{619}{800})\approx0.1801$, $U_c(\tfrac{39}{40})\approx0.1980$). Suppose the first share does not win; then $U(\rho_n)\ge U_c(c)\ge1/\Lambda_W$ for every $n\ge0$, and so

- (W1) $\lambda_{\max}(\mathsf S_n)\le\Lambda_W$. Before normalisation $\mathsf S_n$ is $c\rho_n+\varepsilon\operatorname{diag}\rho_n$: $\operatorname{diag}$ does not increase the largest eigenvalue and $\lambda_{\max}$ is convex, so its largest eigenvalue is at most $\lambda_{\max}(\rho_n)$; its trace on the second share equals $\operatorname{Tr}D_{\rho_n}$, so after normalisation $\lambda_{\max}(\mathsf S_n)\le1/U(\rho_n)$.
- (W2) $\lambda_{\max}(\mathsf S_n)^2\le\nu_n\Lambda_W$. $\rho_{n+1}=\mathsf S_n^2$, and its trace on the second share is $\lvert\mathsf S_n\mathbf f_5\rvert^2=\nu_n$; $\mathsf S_n\succeq0$, so $\lambda_{\max}(\mathsf S_n^2)=\lambda_{\max}(\mathsf S_n)^2$, and hence $U(\rho_{n+1})=\nu_n/\lambda_{\max}(\mathsf S_n)^2$.

Neither condition depends on the eight cells of the next beat. For $\nu_n\le\Lambda_W$, (W2) implies (W1), and for $\nu_n>\Lambda_W$ it is the other way round, so both are used. On the rectangles of the second table, numerically (`NUM`) it is mainly (W2) that matters: the certificate without (W2) does not pass, and its constraint set contains a vertex state with $\Psi'/\Psi<g$ (end of Section 7); in the search on this segment at the end of Section 8, the states satisfying (W2) reach only about $4.5$ in $\lambda_{\max}$, while $\Lambda_W$ is about $5.6$ to $5.8$ on this segment. For $c<\sqrt{4/7}$ both the window of $r_Q$ and this window hold and could be combined; on this page each $c$ uses only one window.

**A checkable form.** Compress $\mathsf S$ to the plane spanned by $\mathbf e,\mathbf f_5$: the diagonal entries are $w+3m$ and $1$, the off-diagonal entry is $2\breve x$, and the larger eigenvalue is $\lambda_+=\tfrac12\bigl(w+3m+1+\sqrt{(w+3m-1)^2+16\breve x^2}\bigr)$. By Cauchy interlacing, $\lambda_{\max}(\mathsf S)\ge\lambda_+$, so (W1)(W2) imply $\lambda_+\le\Lambda_W$ and $\lambda_+^2\le\nu\Lambda_W$. These two depend only on $w,m,\breve x$; also $\lambda_+\ge w+3m$.

## The region, the potential and the one-beat difference

Each segment $[c_a,c_b]$ of the part $c\le\tfrac7{10}$ takes constants $\kappa>1$, $\Theta>0$, $g=\tfrac{257}{256}$, $\breve x_{\mathrm{lo}}$ and $\bar L\ge L_Q(c_b)$, all dyadic rationals (the first table of Section 7); Scheme 1 has $\Theta=\tfrac{29}{64}$ and Scheme 2 has $\Theta=\tfrac{35}{64}$. Each rectangle of the extended segment takes $\kappa>1$, $\Theta>0$, $g>1$, $\breve x_{\mathrm{lo}}$, $\Lambda_W$ and $W$, all dyadic rationals (the second and third tables of Section 7), and no $\bar L$; the rectangles of the second table all take $\Theta=\tfrac{33}{64}$ and $g=\tfrac{1025}{1024}$, while in the third table $\Theta$ and $g$ are chosen per rectangle. The region and the potential are

$$
\mathcal O=\bigl\{L\ge0,\ \breve x\ge\breve x_{\mathrm{lo}},\ m\ge\breve x,\ Q\ge\kappa\tilde y^2\bigr\},\qquad \Psi=L+\Theta Q .
$$

In $\mathcal O$, $\breve x>0$, so $\boldsymbol\beta\ne0$ and the coordinates of Section 2 are defined; $w\ge1$ and $m>0$, so $\varpi=w+1+3m>0$, and (1) and Lemma Z apply; $Q\ge0$, so $\Psi\ge L\ge0$. Write $m_-=m-\breve x\ge0$ and $\Delta_m=m^2-\breve x^2=m_-(2\breve x+m_-)\ge0$. By Lemma 2 of J.5.23, $Q=12\Delta_m+\tilde y^2$, so $Q\ge\kappa\tilde y^2$ is equivalent to $12\Delta_m\ge(\kappa-1)\tilde y^2$: if $\Delta_m=0$ then $\tilde y=0$; if $\Delta_m>0$, write $h=\tilde y^2/(12\Delta_m)$; then $0\le h\le1/(\kappa-1)$ and $Q=12\Delta_m(1+h)$.

**Constraints from the window.** On the segments with $c\le\tfrac7{10}$, let $\mathsf S=\mathsf S_n\in\mathcal O$, $L\le\bar L$ and $L'\le\bar L$. By Lemma C and the proof of Lemma 5 of J.5.23 (with $L_Q(c)$ there replaced by $\bar L$), $\mathsf S$ satisfies

- (Y1) $0\le L\le\bar L$;
- (Y2) $\breve x^2\le c^2w$;
- (Y3) $\alpha_{\mathbf e}=w+3m-4\breve x^2/c\ge0$;
- (Y4) $Q\le\bar L\nu-2L-\tfrac14L^2$.

From (Y4) and $Q\ge12\Delta_m$, $12\Delta_m\le\bar L\nu$; from (Y1)(Y2), $\nu\le1+4c^2w\le1+c^2(4+\bar L)$.

**Constraints on the extended segment.** On the extended segment, let $\mathsf S=\mathsf S_n\in\mathcal O$ satisfy (W1)(W2). (Y2)(Y3) hold as before by Lemma C. (Y1) is replaced by $0\le L\le W$: in $\mathcal O$, $m\ge\breve x\ge\breve x_{\mathrm{lo}}$, so $1+\tfrac14L+3\breve x_{\mathrm{lo}}\le w+3m\le\lambda_+\le\Lambda_W$, and every rectangle takes $W\ge4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$ (Section 7). Neither (Y4) nor the upper bound on $L'$ is used; instead $\lambda_+\le\Lambda_W$ and $\lambda_+^2\le\nu\Lambda_W$ from the end of Section 3 are added. By (Y2) and $L\le W$, $\nu\le1+c^2(4+W)$.

**The one-beat difference.** Write

$$
E_{\mathrm I}=\nu^2\bigl(Q'-\kappa\tilde y'^2\bigr),\qquad E_{\mathrm{II}}=\nu\Psi'-g\nu\Psi ,
$$

so $Q'\ge\kappa\tilde y'^2$ if and only if $E_{\mathrm I}\ge0$, and $\Psi'\ge g\Psi$ if and only if $E_{\mathrm{II}}\ge0$. Also write $\delta_{\mathbf e'}=\mathbf e'^{\!\top}(\operatorname{diag}Z)\mathbf e'$; $z_{\mathbf e'}=\mathbf e'^{\!\top}Z\mathbf e'$ is as in Section 2.

**The identity for $E_{\mathrm I}$ (manual derivation, also checked by symbolic computation).**

$$
E_{\mathrm I}=c^2Q(\mathsf S^2)-\kappa c^2y_Z^2-(\kappa-1)(1-c^2)\,\mathcal G+\tfrac{4\kappa}3\,\varepsilon\,\delta_{\mathbf e'}\bigl(2c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}\bigr).
$$

*Proof.* $\mathrm{pr}'Z$ is traceless and orthogonal to $T_{\mathbf e'}$, $Z=\tfrac13z_{\mathbf e'}T_{\mathbf e'}+\mathrm{pr}'Z$ and $\lVert T_{\mathbf e'}\rVert^2=12$, so $\lVert Z\rVert^2=\tfrac43z_{\mathbf e'}^2+y_Z^2$. $\operatorname{diag}$ is a Frobenius-orthogonal projection, so $\langle Z,\operatorname{diag}Z\rangle=\mathcal G$; by (F2), $\nu^2\lVert X'\rVert^2=c^2\lVert Z\rVert^2+(2c\varepsilon+\varepsilon^2)\mathcal G=c^2\lVert Z\rVert^2+(1-c^2)\mathcal G$, and $3\nu m'=\nu\,\mathbf e'^{\!\top}X'\mathbf e'=c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}$. $\lVert X'\rVert^2=12m'^2+\tilde y'^2$, so $\nu^2\tilde y'^2=c^2\lVert Z\rVert^2+(1-c^2)\mathcal G-\tfrac43(c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'})^2$; combine this with (F3). ∎

**Lemma B (relaxing over the eight cells; manual derivation, the algebra also checked by symbolic computation).** Let $\kappa>1$ and $\mathrm{dd}=2c-(\kappa-1)\varepsilon>0$, and write $\bar\kappa=\kappa-1+c^2+\varepsilon(\kappa-1-c)^2/\mathrm{dd}$. Then for every set of such eight cells, $E_{\mathrm I}\ge c^2Q(\mathsf S^2)-\bar\kappa\,y_Z^2$.

*Proof.* Write $\pi_k=(\mathbf f_k^{\!\top}\mathbf e')^2$ ($k\le4$), $\sigma=\tfrac12\lVert\operatorname{diag}T_{\mathbf e'}\rVert$, $n_d=\lVert\operatorname{diag}\mathrm{pr}'Z\rVert$ and $\chi=\langle\operatorname{diag}T_{\mathbf e'},\operatorname{diag}\mathrm{pr}'Z\rangle$. The diagonal entries of $\operatorname{diag}T_{\mathbf e'}$ are $4\pi_k-1$ and $\sum_k\pi_k=1$, so $\sigma^2=4\sum_k\pi_k^2-1$; $\operatorname{diag}\mathrm{pr}'Z$ is traceless. From $Z=\tfrac13z_{\mathbf e'}T_{\mathbf e'}+\mathrm{pr}'Z$,

$$
\mathcal G=\tfrac49z_{\mathbf e'}^2\sigma^2+\tfrac23z_{\mathbf e'}\chi+n_d^2,\qquad \delta_{\mathbf e'}=\sum_k\pi_kZ_{kk}=\tfrac13z_{\mathbf e'}\sigma^2+\tfrac14\chi .
$$

The Cauchy inequality gives $\lvert\chi\rvert\le2\sigma n_d$; $\operatorname{diag}$ is an orthogonal projection, so $n_d\le y_Z$. If $\sigma=0$, then $\chi=0$, $\delta_{\mathbf e'}=0$ and $\mathcal G=n_d^2\le y_Z^2$, so $E_{\mathrm I}\ge c^2Q(\mathsf S^2)-(\kappa-1+c^2)y_Z^2$ and the claim holds. Let $\sigma>0$, and write $\Xi=\tfrac23z_{\mathbf e'}\sigma$ and $\chi=2\sigma n_d\vartheta$ with $\lvert\vartheta\rvert\le1$. Then $\mathcal G=\Xi^2+2\vartheta\Xi n_d+n_d^2$, $\delta_{\mathbf e'}=\tfrac\sigma2(\Xi+\vartheta n_d)$ and $2c\,z_{\mathbf e'}=3c\Xi/\sigma$, so

$$
\tfrac{4\kappa}3\varepsilon\,\delta_{\mathbf e'}\bigl(2c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}\bigr)=2\kappa c\varepsilon(\Xi+\vartheta n_d)\Xi+\tfrac13\kappa\varepsilon^2\sigma^2(\Xi+\vartheta n_d)^2\ \ge\ 2\kappa c\varepsilon\bigl(\Xi^2+\vartheta\Xi n_d\bigr).
$$

Using $1-c^2=\varepsilon(1+c)$ and $2\kappa c-(\kappa-1)(1+c)=\mathrm{dd}$,

$$
E_{\mathrm I}-c^2Q(\mathsf S^2)+\kappa c^2y_Z^2+(\kappa-1)(1-c^2)n_d^2\ \ge\ \varepsilon\bigl[\mathrm{dd}\,\Xi^2-2(\kappa-1-c)\vartheta\Xi n_d\bigr]\ \ge\ -\frac{\varepsilon(\kappa-1-c)^2}{\mathrm{dd}}\,n_d^2 .
$$

Then use $n_d\le y_Z$ and $\kappa c^2+(\kappa-1)(1-c^2)=\kappa-1+c^2$. ∎

$\mathrm{dd}$ increases with $c$, so on a segment it suffices that $2c_a-(\kappa-1)(1-c_a)>0$. Also $\bar\kappa-c^2=\kappa-1+\varepsilon(\kappa-1-c)^2/\mathrm{dd}>0$.

**Lemma M (two edges of $\mathcal O$; manual derivation).** Let $0<\breve x_{\mathrm{lo}}<c_a\le c\le c_b<1$, and let $\mathsf S$ satisfy $L\ge0$, (Y2), $\breve x\ge\breve x_{\mathrm{lo}}$ and $m\ge\breve x$.

- (i) $\breve x'\ge\breve x_{\mathrm{lo}}+b_x$, where $b_x=\breve x_{\mathrm{lo}}\bigl(c_a(2+3\breve x_{\mathrm{lo}})-1-4\breve x_{\mathrm{lo}}^2\bigr)/(1+4\breve x_{\mathrm{lo}}^2)$.
- (ii) If $c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp>0$ and $Q'\ge\kappa\tilde y'^2$, then $m'\ge\breve x'$.

*Proof.* (i) $\varpi\ge w+1+3\breve x>0$ and $p\ge\varpi$, so by (1), $\breve x'=c\breve xp/\nu\ge f(c,w,\breve x)$, where $f(c,w,x)=cx(w+1+3x)/(1+4x^2)$ (used only in this proof) increases in $c$ and in $w$. For $\breve x\le c$ use $w\ge1$: the derivative of $f(c,1,x)$ in $x$ is $2c(1-x)(1+4x)/(1+4x^2)^2>0$ ($x<1$). For $\breve x>c$ use $w\ge\breve x^2/c^2$ from (Y2): $f(c,x^2/c^2,x)=x(x^2+c^2+3c^2x)/\bigl(c(1+4x^2)\bigr)$, the numerator of its derivative in $x$ is $4x^4+(3-4c^2)x^2+6c^2x+c^2=4x^2(x^2-c^2)+3x^2+6c^2x+c^2>0$ ($x>c$), and the denominator is positive. The two pieces meet at $\breve x=c$, so $\breve x'\ge f(c,1,\breve x_{\mathrm{lo}})\ge f(c_a,1,\breve x_{\mathrm{lo}})=\breve x_{\mathrm{lo}}+b_x$. (ii) By (F2), $3\nu m'=c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}$; by (1), $3\nu\breve x'=3c\breve xp$; so $m'+\breve x'>0$. Also $12(m'^2-\breve x'^2)=Q'-\tilde y'^2\ge(\kappa-1)\tilde y'^2\ge0$, so $\lvert m'\rvert\ge\breve x'$; together with $m'>-\breve x'$, this gives $m'\ge\breve x'$. ∎

**The lower bound for $E_{\mathrm{II}}$ (manual derivation).** Write $A_\Theta=2+\tfrac14L-g\nu+3\Theta c^2\breve x^2(3w+1+6m)/\nu$ and $C_\Theta=1-g\nu\Theta+\Theta c^2F_Q/\nu$. Then

$$
E_{\mathrm{II}}\ \ge\ L\,A_\Theta+Q\,C_\Theta+\frac{\Theta c^2\,\mathcal K}{\nu}.
$$

*Proof.* By (F1)(F3), $\nu\Psi'=2L+\tfrac14L^2+Q+\Theta\bigl(c^2Q(\mathsf S^2)+(1-c^2)\mathcal G\bigr)/\nu$. Drop $\Theta(1-c^2)\mathcal G/\nu\ge0$, substitute $Q(\mathsf S^2)=F_QQ+P_m+\mathcal K$ and $P_m=12(w-1)\breve x^2(3w+1+6m)=3L\breve x^2(3w+1+6m)$, and subtract $g\nu(L+\Theta Q)$. ∎

**The face $\Delta_m=0$.** Let $\mathsf S\in\mathcal O$ with $\Delta_m=0$. Then $\tilde y=0$, $\mathbf r=0$, $R_\perp=0$ and $Q=0$; $\mathbf p=\varpi\mathbf e$ and $\mathbf e'=\mathbf e$; $\tilde X=0$ and $d=0$, so $Z_2=0$, $Z=\hat\zeta\,T_{\mathbf e}$ and $y_Z=0$; $\mathcal K=\mathcal K_{\mathrm v}(\mu_1)=0$. Hence by Lemma B, $E_{\mathrm I}\ge c^2P_m\ge0$, and by the lower bound above, $E_{\mathrm{II}}\ge L\,A_\Theta$. The certificate verifies $A_\Theta\ge0$ on the boxes whose range of $\Delta_m$ contains $0$; in Scheme 2 and on the extended segment only on those that do not certainly violate the memory gap, since they use the lower bound for $E_{\mathrm{II}}$ only at states satisfying the memory gap (Section 7). For $\Delta_m>0$, the next two sections divide the lower bounds for $E_{\mathrm I}$ and $E_{\mathrm{II}}$ by $12\Delta_m$ and write them as brackets $B_{\mathrm I}$ and $B_{\mathrm{II}}$; the lower bound for the quantity needed for $m'\ge\breve x'$ is written $B_m$.

## Scheme 1: $\tfrac{23}{40}\le c\le\tfrac{253}{400}$

This range takes $\Theta=\tfrac{29}{64}$ and is divided into sixteen segments (the first table of Section 7). Scheme 1 replaces $\mathcal K$, $y_Z$ and $z_{\mathbf e'}$ by bounds that depend only on $\lVert R_\perp\rVert$ and $\lvert\mathbf r\rvert$.

**A lower bound for $\mathcal K$.** By Lemma 2 of J.5.23, $\mathcal K=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$. Dropping the last two terms and using Fact 4 of J.5.23 and $12w+4m>0$ gives $\mathcal K\ge\mathcal K_0$,

$$
\mathcal K_0=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2-\lvert4w-4m\rvert\frac{\lVert R_\perp\rVert^3}{\sqrt6}+\tfrac43d^2 .
$$

**Strengthening on the last segment.** The segment $[0.63,0.6325]$ also puts into the constraints the two consequences $w-m\ge0$ and $\lVert R_\perp\rVert\le\sqrt6\,(w-m)$ of (T1), and (T2), and replaces the cubic term by

$$
\operatorname{Tr}R_\perp^3\ \ge\ \max\Bigl(-\frac{\lVert R_\perp\rVert^3}{\sqrt6},\ -\tfrac32(w-m)\bigl(2(w-m)^2-\lVert R_\perp\rVert^2\bigr)\Bigr).
$$

The reason: write $t=\lVert R_\perp\rVert$ (used only here); then $\mu_{(2)}\mu_{(3)}=\tfrac12(2\mu_{(1)}^2-t^2)$ and $\operatorname{Tr}R_\perp^3=3\mu_{(1)}\mu_{(2)}\mu_{(3)}=\tfrac32\mu_{(1)}(2\mu_{(1)}^2-t^2)$; $\mu_{(1)}$ lies in $[-2t/\sqrt6,-t/\sqrt6]$, and the right-hand side increases in $\mu_{(1)}$ on this interval (its derivative is $\tfrac32(6\mu_{(1)}^2-t^2)\ge0$); by (T1), $\mu_{(1)}\ge-(w-m)$, and $-(w-m)\le-t/\sqrt6$, so $\operatorname{Tr}R_\perp^3$ is at least the value of the right-hand side at $\max(-2t/\sqrt6,-(w-m))$, which is the formula above. In $\mathcal K_0$ on this segment, $-\lvert4w-4m\rvert\lVert R_\perp\rVert^3/\sqrt6$ is replaced by $(4w-4m)$ times this $\max$.

**Two lower bounds.** Let $\mathsf S\in\mathcal O$ satisfy (Y1) to (Y4), and let the hypotheses of Lemma B hold. By Lemma B, $Q(\mathsf S^2)=F_QQ+P_m+\mathcal K$, $\mathcal K\ge\mathcal K_0$ and Lemma Z (i),

$$
E_{\mathrm I}\ \ge\ c^2\bigl(F_QQ+P_m+\mathcal K_0\bigr)-\bar\kappa\,\bar y_+^2 .
$$

If $z_{\mathrm{lo}}\ge0$, there is a second one: $Q(\mathsf S^2)=\tfrac43z_{\mathbf e'}^2+y_Z^2-12\breve x^2p^2$, $\bar\kappa-c^2>0$, and by Lemma Z (ii), $z_{\mathbf e'}\ge z_{\mathrm{lo}}\ge0$, so

$$
E_{\mathrm I}\ \ge\ c^2\bigl(\tfrac43z_{\mathrm{lo}}^2-12\breve x^2p^2\bigr)-(\bar\kappa-c^2)\,\bar y_+^2 .
$$

**The brackets.** Let $\Delta_m>0$. Dividing the two lower bounds by $12\Delta_m$ and using $Q=12\Delta_m(1+h)$, $1/(12\Delta_m)=h/\tilde y^2$ (when $\tilde y>0$), $\tfrac43z_{\mathrm{lo}}^2=12\zeta^2-8\zeta\Delta_z+\tfrac43\Delta_z^2$, $p^2=\varpi^2+\lvert\mathbf r\rvert^2$ and the identity $\zeta-\breve x\varpi=m_-(2w+\breve x+2m_-)+(w-1)\breve x$ (manual derivation, also checked by symbolic computation) gives $E_{\mathrm I}\ge12\Delta_m\,B_{\mathrm I}$ with $B_{\mathrm I}=\max(v_1,v_2)$:

- $v_1=\dfrac{c^2P_m}{12\Delta_m}+c^2F_Q(1+h)+h\Bigl(\dfrac{c^2\mathcal K_0}{\tilde y^2}-\dfrac{\bar\kappa\,\bar y_+^2}{\tilde y^2}\Bigr)$;
- $v_2=c^2(\zeta+\breve x\varpi)\Bigl(\dfrac{2w+\breve x+2m_-}{2\breve x+m_-}+\dfrac{(w-1)\breve x}{\Delta_m}\Bigr)+h\Bigl[c^2\Bigl(-\dfrac{8\zeta\Delta_z}{\tilde y^2}+\dfrac{4\Delta_z^2}{3\tilde y^2}-\dfrac{12\breve x^2\lvert\mathbf r\rvert^2}{\tilde y^2}\Bigr)-\dfrac{(\bar\kappa-c^2)\,\bar y_+^2}{\tilde y^2}\Bigr]$, and $v_2=-\infty$ when $z_{\mathrm{lo}}<0$.

From the lower bound for $E_{\mathrm{II}}$ and $\mathcal K\ge\mathcal K_0$, $E_{\mathrm{II}}\ge12\Delta_m\,B_{\mathrm{II}}$; from Lemma Z (ii)(iii) and $\delta_{\mathbf e'}\ge\lambda_Z$, $c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp\ge B_m$. Here

$$
B_{\mathrm{II}}=\frac{L\,A_\Theta}{12\Delta_m}+C_\Theta(1+h)+h\,\frac{\Theta c^2\mathcal K_0}{\nu\,\tilde y^2},\qquad B_m=c\,z_{\mathrm{lo}}+\varepsilon\lambda_Z+3c\breve xp .
$$

These quantities are written as functions of $(c,L,\breve x,m_-,h,\theta_\perp)$: $w=1+\tfrac14L$, $m=\breve x+m_-$, $\nu=1+4\breve x^2$, $\Delta_m=m_-(2\breve x+m_-)$, $\tilde y^2=12h\Delta_m$, $\lVert R_\perp\rVert=\theta_\perp\tilde y$ and $\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$. Every term of $\mathcal K_0$, $\bar y_+^2$, $\Delta_z$ and $\lvert\mathbf r\rvert^2$ contains a factor $\tilde y^2$ ($j_1$ contains $\lvert\mathbf r\rvert$, and $j_2$ and $y_2$ contain $\tilde y^2$); the factor is cancelled before substitution, so the expressions are also defined at $\tilde y=0$.

**Lemma A (the one-beat lemma of Scheme 1; manual derivation, with the certificate and the side conditions of Section 7 as premises).** Let $[c_a,c_b]$ be a segment of Scheme 1 and $c\in[c_a,c_b]$, with the constants of that segment; suppose the side conditions of that segment hold and, for one of its rectangles, the certificate verifies $B_{\mathrm I}\ge0$, $B_{\mathrm{II}}\ge0$ and $B_m>0$ on the constraint set, and $A_\Theta\ge0$ on the boxes whose range of $\Delta_m$ contains $0$. If $\mathsf S=\mathsf S_n\in\mathcal O$, $L$ lies in the $L$ slice of this rectangle and $L'\le\bar L$, then $\mathsf S_{n+1}\in\mathcal O$ and $\Psi_{n+1}\ge g\Psi_n$.

*Proof.* By Section 4, $\mathsf S$ satisfies (Y1) to (Y4); (T1)(T2), used in addition on the last segment, hold by Section 3. So the parameters of $\mathsf S$ lie in the constraint set of this rectangle. By the side conditions, $\kappa>1$ and $\mathrm{dd}>0$, so Lemma B applies; the hypotheses of Lemma M also hold.

- $L'\ge0$: by (F1), $\nu L'=2L+\tfrac14L^2+Q\ge0$.
- $\breve x'\ge\breve x_{\mathrm{lo}}$: Lemma M (i) and $b_x\ge0$.
- $Q'\ge\kappa\tilde y'^2$: for $\Delta_m>0$, $E_{\mathrm I}\ge12\Delta_mB_{\mathrm I}\ge0$; for $\Delta_m=0$, $E_{\mathrm I}\ge c^2P_m\ge0$.
- $m'\ge\breve x'$: $c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp\ge B_m>0$; then use Lemma M (ii).
- $\Psi_{n+1}\ge g\Psi_n$: for $\Delta_m>0$, $E_{\mathrm{II}}\ge12\Delta_mB_{\mathrm{II}}\ge0$; for $\Delta_m=0$, $E_{\mathrm{II}}\ge L\,A_\Theta\ge0$. ∎

## Scheme 2: $\tfrac{253}{400}\le c\le\tfrac7{10}$

The segment $\tfrac7{10}\le c\le\tfrac{39}{40}$ also uses Scheme 2, with the window replaced by (W1)(W2): $\Theta$ is chosen per rectangle (the second and third tables of Section 7), the formulas of this section and Lemma V apply unchanged, and the one-beat lemma becomes Lemma A″ at the end of this section. $[\tfrac{253}{400},\tfrac7{10}]$ takes $\Theta=\tfrac{35}{64}$ and is divided into twenty-one subintervals, which use the twenty-two rows of the first table of Section 7 (two of the rows are used together on $[0.695,0.69625]$; see the covering in Section 7). Scheme 2 does not take the worst case term by term over the direction of $\mathbf r$ in the eigenbasis of $R_\perp$; it writes out exactly how $\lVert Z\rVert^2$ and $z_{\mathbf e'}$ depend on this direction. $\Theta$ is larger than in Scheme 1 because $A_\Theta\ge0$ is needed on the face $\Delta_m=0$: numerically (`NUM`), on a grid of the points of the constraint set of Scheme 2 with $\Delta_m=0$ that satisfy the memory gap and (C3), with $\Theta=\tfrac{29}{64}$ the minimum of $4A_\Theta$ at $c=0.6325,0.675,0.69,0.699375,0.70$ is $0.636,0.205,0.041,-0.057,-0.064$ respectively, and with $\Theta=\tfrac{35}{64}$ it is $1.141,0.907,0.833,0.791,0.789$.

**The block formula for $Z$ (an identity, derived by hand and also checked by symbolic computation).** Take the orthonormal basis $\mathbf e,\mathbf q_1,\mathbf q_2,\mathbf q_3$ of the first share ($\mathbf q_i$ are unit eigenvectors of $R_\perp$, with eigenvalues $\mu_i$), and $\alpha_i=\mathbf q_i^{\!\top}\mathbf r$. The $\mathbf e\mathbf e$ entry of $X$ is $3m$, its $\mathbf q_i\mathbf e$ entry is $\alpha_i$, its $\mathbf q_i\mathbf q_i$ entry is $\mu_i-m$, and its other entries are zero; $\boldsymbol\beta=2\breve x\,\mathbf e$. Write $t_Z=\tfrac14\operatorname{Tr}(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})=\tfrac14(12m^2+\tilde y^2+\breve u)$ and $\Lambda_i=2w(\mu_i-m)+(\mu_i-m)^2-t_Z$. $Z=2wX+X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}-t_Z\Pi_1$; multiplying out directly,

$$
Z_{\mathbf e\mathbf e}=6wm+9m^2+\lvert\mathbf r\rvert^2+\breve u-t_Z=3\hat\zeta,\qquad \mathbf q_i^{\!\top}Z\mathbf e=(2w+2m+\mu_i)\,\alpha_i,\qquad \mathbf q_i^{\!\top}Z\mathbf q_i=\Lambda_i+\alpha_i^2,\qquad \mathbf q_i^{\!\top}Z\mathbf q_j=\alpha_i\alpha_j\ (i\ne j).
$$

Hence, writing $\omega_i=\alpha_i^2/\lvert\mathbf r\rvert^2$ ($\mathbf r\ne0$; $\omega_1+\omega_2+\omega_3=1$),

$$
\begin{aligned}
\lVert Z\rVert^2&=Z_{\mathbf e\mathbf e}^2+\sum_i\Lambda_i^2+\lvert\mathbf r\rvert^4+2\lvert\mathbf r\rvert^2\sum_i\omega_i\bigl((2w+2m+\mu_i)^2+\Lambda_i\bigr),\\
p^2z_{\mathbf e'}&=\varpi^2Z_{\mathbf e\mathbf e}+\lvert\mathbf r\rvert^4+\lvert\mathbf r\rvert^2\sum_i\omega_i\bigl(2\varpi(2w+2m+\mu_i)+\Lambda_i\bigr).
\end{aligned}
$$

**Lemma V (reduction to vertices; manual derivation).** Fix $c,L,\breve x,m,\lvert\mathbf r\rvert>0$ and the spectrum of $R_\perp$, and let only $\omega=(\omega_1,\omega_2,\omega_3)$ vary over the simplex. For any real $z_\circ$ not depending on $\omega$, write

$$
\mathcal L_{\mathrm I}=c^2Q(\mathsf S^2)-\bar\kappa\bigl(\lVert Z\rVert^2-\tfrac43(2z_\circ z_{\mathbf e'}-z_\circ^2)\bigr),\qquad \mathcal L_{\mathrm{II}}=L\,A_\Theta+Q\,C_\Theta+\frac{\Theta c^2\,\mathcal K}{\nu},\qquad \mathcal L_m=c\,z_{\mathbf e'}+\varepsilon\lambda_Z+3c\breve xp .
$$

Then (i) under the hypotheses of Lemma B, $E_{\mathrm I}\ge\mathcal L_{\mathrm I}$, $E_{\mathrm{II}}\ge\mathcal L_{\mathrm{II}}$ and $c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp\ge\mathcal L_m$; (ii) all three are affine functions of $\omega$; (iii) so each of them is at least its value at some vertex, and the vertices are $\mathbf r=\pm\lvert\mathbf r\rvert\mathbf q_i$.

*Proof.* (i) The first follows from Lemma B, $y_Z^2=\lVert Z\rVert^2-\tfrac43z_{\mathbf e'}^2$, $z_{\mathbf e'}^2\ge2z_\circ z_{\mathbf e'}-z_\circ^2$ and $\bar\kappa>0$; the second is the lower bound for $E_{\mathrm{II}}$; the third uses $\delta_{\mathbf e'}\ge\lambda_Z$. (ii) By the block formula, $\lVert Z\rVert^2$ and $p^2z_{\mathbf e'}$ are affine functions of $\omega$; $p^2=\varpi^2+\lvert\mathbf r\rvert^2$, $Q$, $F_Q$, $P_m$, $A_\Theta$, $C_\Theta$ and $\lambda_Z$ do not depend on $\omega$; $Q(\mathsf S^2)=\lVert Z\rVert^2-12\breve x^2p^2$ and $\mathcal K=Q(\mathsf S^2)-F_QQ-P_m$. (iii) An affine function on a simplex attains its minimum at a vertex. ∎

At the vertex $\mathbf r=\pm\lvert\mathbf r\rvert\mathbf q_i$, $\mathcal K=\mathcal K_{\mathrm v}(\mu_i)$ (Lemma 2′ of J.5.23). When $\mathbf r=0$ or $R_\perp=0$ the direction does not enter, and the vertex formulas below give the value of the state for every $i$.

**The parameters of a vertex.** Write the chosen eigenvalue as $\mu_i=\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu$ with $\hat\mu\in[-1,1]$ (Fact 4 of J.5.23). $R_\perp$ is traceless with given $\lVert R_\perp\rVert$, so the other two eigenvalues are $\tfrac1{\sqrt6}\lVert R_\perp\rVert\bigl(-\hat\mu\pm\sqrt3\sqrt{1-\hat\mu^2}\bigr)$; as $\hat\mu$ runs over $[-1,1]$, the spectrum together with the chosen eigenvalue runs over all possibilities. The constraints (Y1) to (Y4), the bound $L\le W$ and the two constraints on $\lambda_+$ of the extended segment, the four conditions of $\mathcal O$, (T1), the right-hand side of (T2), (C3) and the memory gap depend only on the spectrum of $R_\perp$ and on $c,L,\breve x,m,\lvert\mathbf r\rvert$, not on $\omega$ (Section 3). So when a state on the trajectory satisfies the constraints, the parameters of each of its vertices satisfy them as well, and the inequalities verified there by the certificate hold for this state by Lemma V. At a vertex, (T1) reads: $\mu_i\ge-(w-m)$, and the smaller of the other two eigenvalues is also $\ge-(w-m)$.

**The formulas at a vertex (identities, derived by hand and also checked by symbolic computation).** Take $z_\circ$ to be $z_{\mathbf e'}$ at $\omega=(\tfrac13,\tfrac13,\tfrac13)$:

$$
z_\circ=\frac{3\hat\zeta\varpi^2+2(2w+2m)\varpi\lvert\mathbf r\rvert^2-\hat\zeta\lvert\mathbf r\rvert^2+\tfrac23\lvert\mathbf r\rvert^4}{p^2}.
$$

At the vertex $\mathbf r=\pm\lvert\mathbf r\rvert\mathbf q_i$, with $j,l$ the other two indices,

$$
z_{\mathbf e'}=z_\circ+\frac{\lvert\mathbf r\rvert^2}{p^2}\Bigl((2\varpi+2w-2m)\mu_i+\mu_i^2-\tfrac13\lVert R_\perp\rVert^2\Bigr),\qquad \mathcal L_{\mathrm I}=c^2Q(\mathsf S^2)-\bar\kappa\bigl(y_Z^2+\tfrac43(z_{\mathbf e'}-z_\circ)^2\bigr),
$$

$$
y_Z^2=2\varsigma^2+\xi_j^2+\xi_l^2+(\xi_j+\xi_l)^2,\qquad \varsigma=\frac{\lvert\mathbf r\rvert\bigl[\varpi(\Lambda_i+\lvert\mathbf r\rvert^2-Z_{\mathbf e\mathbf e})+(2w+2m+\mu_i)(\varpi^2-\lvert\mathbf r\rvert^2)\bigr]}{p^2},\qquad \xi_j=\Lambda_j+\tfrac13z_{\mathbf e'} .
$$

Where the last formula comes from: at a vertex, $Z$ is a $2\times2$ block on the plane spanned by $\mathbf e,\mathbf q_i$ and has the diagonal entries $\Lambda_j,\Lambda_l$ on $\mathbf q_j,\mathbf q_l$; $\mathbf e'$ lies in this plane. $\mathrm{pr}'Z=Z-\tfrac13z_{\mathbf e'}T_{\mathbf e'}$ has zero $\mathbf e'\mathbf e'$ entry and the entries $\xi_j,\xi_l$ on $\mathbf q_j,\mathbf q_l$; on the unit vector of the plane orthogonal to $\mathbf e'$ its entry is $-(\xi_j+\xi_l)$, because it is traceless, and its entry between that vector and $\mathbf e'$ is $\varsigma$. Moreover $\xi_j=(2w-2m)\mu_j+\mu_j^2-\tfrac13(\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2)+\tfrac13(z_{\mathbf e'}-3\hat\zeta)$ and $p^2(z_{\mathbf e'}-3\hat\zeta)=\lvert\mathbf r\rvert^2\bigl(2\varpi(2w+2m+\mu_i)+\Lambda_i+\lvert\mathbf r\rvert^2-Z_{\mathbf e\mathbf e}\bigr)$; so $\varsigma,\xi_j,\xi_l$ all contain a factor $\tilde y$, and $y_Z^2$ contains a factor $\tilde y^2$.

**The brackets.** Let $\Delta_m>0$. At a vertex write $\hat{\mathcal K}=\mathcal K_{\mathrm v}(\mu_i)/\tilde y^2$, $\hat y_Z^2=y_Z^2/\tilde y^2$ and $\hat z=(z_{\mathbf e'}-z_\circ)/\tilde y^2$, each written as a function of $(c,L,\breve x,m_-,h,\theta_\perp,\hat\mu)$ after the factor in $\tilde y$ is cancelled. By the proof of Lemma 2′ of J.5.23, $\operatorname{Tr}R_\perp^3=\lVert R_\perp\rVert^3(4\hat\mu^3-3\hat\mu)/\sqrt6$, so

$$
\begin{aligned}
\hat{\mathcal K}={}&-(20wm+4m^2+\breve x^2)\theta_\perp^2+\tfrac12(8wm+8m^2-6\breve x^2)(1-\theta_\perp^2)+\tfrac12(1-\theta_\perp^2)\Bigl((12w+4m)\sqrt{2/3}\,\theta_\perp\hat\mu\,\tilde y+\tfrac83\theta_\perp^2\hat\mu^2\tilde y^2\Bigr)\\
&+(4w-4m)\frac{\theta_\perp^3(4\hat\mu^3-3\hat\mu)\,\tilde y}{\sqrt6}+\tfrac14(1-2\theta_\perp^2)^2\tilde y^2,\qquad \hat z=\frac{1-\theta_\perp^2}{2p^2}\Bigl((2\varpi+2w-2m)\sqrt{2/3}\,\theta_\perp\hat\mu\,\tilde y+\tfrac23\theta_\perp^2\hat\mu^2\tilde y^2-\tfrac13\theta_\perp^2\tilde y^2\Bigr).
\end{aligned}
$$

Hence at a vertex $\mathcal L_{\mathrm I}=12\Delta_m\,B_{\mathrm I}$, $\mathcal L_{\mathrm{II}}=12\Delta_m\,B_{\mathrm{II}}$ and $\mathcal L_m=B_m$, where

$$
B_{\mathrm I}=\frac{c^2P_m}{12\Delta_m}+c^2F_Q(1+h)+h\Bigl(c^2\hat{\mathcal K}-\bar\kappa\bigl(\hat y_Z^2+\tfrac43\hat z^2\tilde y^2\bigr)\Bigr),\qquad B_{\mathrm{II}}=\frac{L\,A_\Theta}{12\Delta_m}+C_\Theta(1+h)+h\,\frac{\Theta c^2\hat{\mathcal K}}{\nu},\qquad B_m=c\bigl(z_\circ+\tilde y^2\hat z\bigr)+\varepsilon\lambda_Z+3c\breve xp .
$$

The certificate computes $\hat y_Z^2$ from an equivalent expansion in powers of $\tilde y$ (checked by symbolic computation to agree with the formula above).

**Lemma A′ (the one-beat lemma of Scheme 2; manual derivation, with the certificate and the side conditions of Section 7 as premises).** Let $[c_a,c_b]$ be a segment of Scheme 2 and $c\in[c_a,c_b]$, with the constants of that segment; suppose the side conditions of that segment hold and, for one of its rectangles, the certificate verifies $B_{\mathrm I}\ge0$ and $B_m>0$ on the constraint set at vertices, $B_{\mathrm{II}}\ge0$ on the intersection of the constraint set at vertices with $c^2w-\breve x^2\ge\Gamma(c)$, and $A_\Theta\ge0$ at the points of this intersection with $\Delta_m=0$. Let $\mathsf S=\mathsf S_n\in\mathcal O$, with $L$ in the $L$ slice of this rectangle and $L'\le\bar L$. Then (1) $\mathsf S_{n+1}\in\mathcal O$; (2) if $n\ge1$ and $\mathsf S_{n-1}\in\mathcal O$, then $\Psi_{n+1}\ge g\Psi_n$.

*Proof.* By Sections 4 and 3, $\mathsf S$ satisfies (Y1) to (Y4), (T1), (T2) and (C3). By Lemma V, each inequality to be shown reduces to a vertex whose parameters satisfy the same constraints, and there the certificate gives $B_{\mathrm I}\ge0$ and $B_m>0$; as in the proof of Lemma A, this gives (1). For $n\ge1$, $\mathsf S_{n-1}\in\mathcal O$ gives $L_{n-1}\ge0$ and Lemma C gives $\breve x_{n-1}^2\le c^2w_{n-1}$, so by Lemma G, $\mathsf S_n$ satisfies $c^2w-\breve x^2\ge\Gamma(c)$; the certificate gives $B_{\mathrm{II}}\ge0$ at the vertex, hence $E_{\mathrm{II}}\ge0$, which gives (2). States with $\Delta_m=0$ are handled as in Section 4. ∎

**Lemma A″ (the one-beat lemma of the extended segment; manual derivation, with the certificate and the side conditions of Section 7 as premises).** Let $[c_a,c_b]$ be the segment of a rectangle of the extended segment and $c\in[c_a,c_b]$, with the constants of this rectangle; suppose its side conditions hold and the certificate verifies $B_{\mathrm I}\ge0$ and $B_m>0$ on its constraint set, $B_{\mathrm{II}}\ge0$ on the intersection of the constraint set with $c^2w-\breve x^2\ge\Gamma(c)$, and $A_\Theta\ge0$ at the points of this intersection with $\Delta_m=0$. Let $\mathsf S=\mathsf S_n\in\mathcal O$ satisfy (W1)(W2). Then (1) $\mathsf S_{n+1}\in\mathcal O$; (2) if $n\ge1$ and $\mathsf S_{n-1}\in\mathcal O$, then $\Psi_{n+1}\ge g\Psi_n$.

*Proof.* As for Lemma A′, with only the source of the constraints changed: by the constraints on the extended segment in Section 4, $\mathsf S$ satisfies $0\le L\le W$, (Y2), (Y3) and the two constraints on $\lambda_+$; (T1), (T2), (C3) and, for $n\ge1$, the memory gap hold as in Lemma A′. Lemma A′ uses (Y4) and $L'\le\bar L$ only to place $\mathsf S$ in the constraint set, which is not needed here. ∎

The proof of Lemma A″ does not use the range of $c$, and Lemma M holds for every $0<c<1$, so both also hold on the segments with $c\le\tfrac7{10}$; those segments still use Lemma A′, because their certificate was made on a constraint set that contains (Y4).

## The certificate

A rectangle is $[c_a,c_b]\times[L_0,L_1]$ together with a set of constants $(\kappa,\Theta,g,\breve x_{\mathrm{lo}},\bar L)$; $[L_0,L_1]$ is a slice of $[0,\bar L]$ (an $L$ slice below), and its cut points are $\bar L$ times dyadic fractions, so they are exact. On every rectangle the certificate verifies the brackets of Sections 5 and 6. A rectangle of the extended segment is $[c_a,c_b]\times[0,W]$ together with constants $(\kappa,\Theta,g,\breve x_{\mathrm{lo}},\Lambda_W,W)$, and is not cut into $L$ slices.

**Variables and the initial box.** The variables of Scheme 1 are $(c,L,\breve x,m_-,h,\theta_\perp)$, and Scheme 2 adds $\hat\mu$; the other quantities are computed from them (Sections 5 and 6). The initial box is $c\in[c_a,c_b]$, $L\in[L_0,L_1]$, $\breve x\in[\breve x_{\mathrm{lo}},\breve x_{\max}]$, $m_-\in[0,\bar m]$, $h\in[0,1/(\kappa-1)]$, $\theta_\perp\in[0,1]$, $\hat\mu\in[-1,1]$, where $\breve x_{\max}=c_b\sqrt{1+\bar L/4}$ (from (Y1)(Y2)) and $\bar m^2=\breve x_{\max}^2+\bar L(1+4\breve x_{\max}^2)/12$ (from $12\Delta_m\le\bar L\nu$, $m^2=\breve x^2+\Delta_m\le\bar m^2$ and $m_-\le m$). In the initial box of the extended segment, $L\in[0,W]$, $\breve x_{\max}=c_b\sqrt{1+W/4}$, and the upper end of $m_-$ can be taken as $(\Lambda_W-1)/3$ (from $1+3m_-\le w+3m\le\lambda_+\le\Lambda_W$).

**The constraint set.** Only points of a box satisfying the following conditions are considered:

- both schemes: (Y1) to (Y4), $\breve x\ge\breve x_{\mathrm{lo}}$, $m_-\ge0$, $0\le h\le1/(\kappa-1)$, $0\le\theta_\perp\le1$;
- the segment $[0.63,0.6325]$ of Scheme 1 adds $w-m\ge0$, $\theta_\perp\tilde y\le\sqrt6\,(w-m)$ and (T2);
- Scheme 2 adds (T1), (T2) and (C3) for $j=1,2,3$ at the vertex, where the eigenvalues of $R_\perp$ are $\mu_i$ and the other two, and $\lvert\mathbf r\rvert=\tilde y\sqrt{(1-\theta_\perp^2)/2}$; $B_{\mathrm{II}}$ is required only at points that also satisfy $c^2w-\breve x^2\ge\Gamma(c)$;
- the extended segment is as Scheme 2, except that (Y1)(Y4) are replaced by $0\le L\le W$, $\lambda_+\le\Lambda_W$ and $\lambda_+^2\le(1+4\breve x^2)\Lambda_W$.

**The decision.** When some constraint certainly fails on a box (its interval lies entirely on the wrong side), the box contains no point of the constraint set and is discarded. When the lower ends of the intervals of $B_{\mathrm I}$ and $B_{\mathrm{II}}$ are nonnegative and the lower end for $B_m$ is positive, the box passes; in Scheme 2 and on the extended segment, if $c^2w-\breve x^2<\Gamma(c)$ certainly holds on the box, $B_{\mathrm{II}}$ is not required on it. Otherwise the box is bisected. On a box whose range of $\Delta_m$ contains $0$, $c^2P_m/(12\Delta_m)$ and the term $c^2(\zeta+\breve x\varpi)(w-1)\breve x/\Delta_m$ of $v_2$ are nonnegative and are given the lower bound zero; $LA_\Theta/(12\Delta_m)$ is given the lower bound zero when the lower end of $A_\Theta$ is nonnegative, and otherwise the lower bound of this term is $-\infty$ and the box must be bisected further. So on the passing boxes $A_\Theta\ge0$ is also verified at the points with $\Delta_m=0$, except that in Scheme 2 and on the extended segment this term is not checked on boxes that certainly violate the memory gap, where $B_{\mathrm{II}}$ is not required; this is what Section 4 and Lemmas A′ and A″ need.

**The two implementations.** Both compute every quantity as an interval containing the true value, and both run under the hardware's upward rounding.

- Implementation A: the endpoints are double-precision numbers, lower ends are computed as $-((-a)\circ b)$, and both ends of a square root are moved outward by one unit in the last place. Each box takes the larger of two lower bounds, the natural interval extension and the first-order centred form (with gradient intervals from forward interval automatic differentiation). The segments with $c\ge\tfrac{27}{40}$ have five further changes: $\theta_\perp$ and $\hat\mu$ are replaced by rational parameters; for $B_{\mathrm{II}}$ the upper end of $\breve x$ is cut to the range satisfying the memory gap; boxes are contracted by the constraints; when the gradient has a fixed sign in some variable, that variable is moved to the corresponding face; and $\bar\kappa$ enters the centred form as a function of $c$ instead of an interval constant over the whole segment. None of the five weakens the statement to be verified: the parametrisation covers the same points, and the others only tighten the lower bounds or only remove points that certainly lie outside the constraint set or certainly need no check of $B_{\mathrm{II}}$. In addition, the segments with $c\ge\tfrac{27}{40}$ and the segment $[0.6325,0.635]$ use a finer emptiness test for (C3): for $j=1,2,3$ the $j$-th condition of (C3) is written as a min–max of smooth terms, each term gets an interval upper bound, and the box is discarded when the upper bound for some $j$ is certainly negative; this too removes only points that certainly lie outside the constraint set.
- Implementation B: written only from the text of the proof, without looking at the code of implementation A. The lower end of a square root is moved toward zero by one unit in the last place; a result that is not a number is replaced by the whole real line. Each box takes the larger of two lower bounds, the natural interval extension and the Baumann mean-value form, with the hull of Clarke's generalised gradient as the derivative of $\max$ and $\lvert\cdot\rvert$; when the gradient has a fixed sign in some variable, that variable is moved to the corresponding face (at most two rounds). $m_-$ and $h$ are written as squares, and $\theta_\perp$ and $\hat\mu$ as rational functions (one branch per box); the bisection direction is the variable with the largest width times gradient, and the depth is at most $60$; the contraction of boxes and the test of (C3) are also written separately. When it meets a point that satisfies the constraints and has a negative point value of a bracket, the program reports a counterexample; no run reported one.

Both implementations pass on all $91$ rectangles of the table below. In the table, "cut points" are the endpoints of the $L$ slices divided by $\bar L$, and "none" means the single slice $[0,\bar L]$; boxes, seconds and maximum depth are from one single-threaded run of implementation B, the boxes being summed over the slices of a row. These numbers describe only this run and are not part of the proof; implementation A uses another bisection strategy and has different box counts.

| Scheme | segment of $c$ | $\kappa$ | $\breve x_{\mathrm{lo}}$ | $\bar L$ | cut points | boxes | seconds | max depth |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | $[0.575,0.5775]$ | $\tfrac{37}{16}$ | $\tfrac{129}{256}$ | $\tfrac{59}{16}$ | none | $75257$ | $3.0$ | $34$ |
| 1 | $[0.5775,0.58]$ | $\tfrac{37}{16}$ | $\tfrac{65}{128}$ | $\tfrac{241}{64}$ | none | $72823$ | $2.9$ | $31$ |
| 1 | $[0.58,0.585]$ | $\tfrac{37}{16}$ | $\tfrac{131}{256}$ | $\tfrac{251}{64}$ | none | $74689$ | $2.8$ | $30$ |
| 1 | $[0.585,0.59]$ | $\tfrac{19}{8}$ | $\tfrac{133}{256}$ | $\tfrac{131}{32}$ | none | $80001$ | $3.1$ | $28$ |
| 1 | $[0.59,0.595]$ | $\tfrac{39}{16}$ | $\tfrac{135}{256}$ | $\tfrac{137}{32}$ | none | $85541$ | $3.5$ | $27$ |
| 1 | $[0.595,0.6]$ | $\tfrac{41}{16}$ | $\tfrac{17}{32}$ | $\tfrac{143}{32}$ | none | $105043$ | $4.6$ | $27$ |
| 1 | $[0.6,0.605]$ | $\tfrac{21}{8}$ | $\tfrac{69}{128}$ | $\tfrac{299}{64}$ | none | $109707$ | $4.1$ | $27$ |
| 1 | $[0.605,0.61]$ | $\tfrac{43}{16}$ | $\tfrac{35}{64}$ | $\tfrac{313}{64}$ | none | $116871$ | $5.7$ | $27$ |
| 1 | $[0.61,0.615]$ | $\tfrac{11}{4}$ | $\tfrac{141}{256}$ | $\tfrac{329}{64}$ | none | $136273$ | $4.5$ | $27$ |
| 1 | $[0.615,0.62]$ | $\tfrac{45}{16}$ | $\tfrac{143}{256}$ | $\tfrac{345}{64}$ | none | $154651$ | $5.8$ | $29$ |
| 1 | $[0.62,0.6225]$ | $\tfrac{23}{8}$ | $\tfrac{145}{256}$ | $\tfrac{353}{64}$ | none | $150525$ | $4.9$ | $29$ |
| 1 | $[0.6225,0.625]$ | $\tfrac{47}{16}$ | $\tfrac{73}{128}$ | $\tfrac{181}{32}$ | none | $167593$ | $6.2$ | $29$ |
| 1 | $[0.625,0.6275]$ | $\tfrac{49}{16}$ | $\tfrac{147}{256}$ | $\tfrac{371}{64}$ | none | $194875$ | $7.5$ | $29$ |
| 1 | $[0.6275,0.62875]$ | $\tfrac{49}{16}$ | $\tfrac{37}{64}$ | $\tfrac{47}{8}$ | none | $203369$ | $7.8$ | $29$ |
| 1 | $[0.62875,0.63]$ | $\tfrac{49}{16}$ | $\tfrac{37}{64}$ | $\tfrac{381}{64}$ | none | $209301$ | $8.2$ | $30$ |
| 1 | $[0.63,0.6325]$ | $\tfrac{51}{16}$ | $\tfrac{149}{256}$ | $\tfrac{391}{64}$ | $0$, $\tfrac14$, $\tfrac12$, $\tfrac34$, $1$ | $231042$ | $8.7$ | $33$ |
| 2 | $[0.6325,0.635]$ | $\tfrac{51}{16}$ | $\tfrac{149}{256}$ | $\tfrac{401}{64}$ | none | $269890$ | $12.0$ | $30$ |
| 2 | $[0.635,0.64]$ | $\tfrac{51}{16}$ | $\tfrac{75}{128}$ | $\tfrac{53}{8}$ | none | $289446$ | $11.8$ | $30$ |
| 2 | $[0.64,0.645]$ | $\tfrac{51}{16}$ | $\tfrac{151}{256}$ | $7$ | none | $296956$ | $12.1$ | $30$ |
| 2 | $[0.645,0.65]$ | $\tfrac{51}{16}$ | $\tfrac{153}{256}$ | $\tfrac{237}{32}$ | none | $584016$ | $25.0$ | $33$ |
| 2 | $[0.65,0.6525]$ | $\tfrac{51}{16}$ | $\tfrac{155}{256}$ | $\tfrac{61}{8}$ | none | $571706$ | $23.3$ | $34$ |
| 2 | $[0.6525,0.655]$ | $\tfrac{51}{16}$ | $\tfrac{153}{256}$ | $\tfrac{503}{64}$ | none | $625658$ | $26.1$ | $35$ |
| 2 | $[0.655,0.6575]$ | $\tfrac{51}{16}$ | $\tfrac{39}{64}$ | $\tfrac{519}{64}$ | none | $637908$ | $27.5$ | $36$ |
| 2 | $[0.6575,0.66]$ | $\tfrac{51}{16}$ | $\tfrac{157}{256}$ | $\tfrac{535}{64}$ | $0$, $\tfrac12$, $1$ | $362440$ | $14.4$ | $36$ |
| 2 | $[0.66,0.665]$ | $\tfrac{51}{16}$ | $\tfrac{79}{128}$ | $\tfrac{571}{64}$ | $0$, $\tfrac12$, $\tfrac34$, $1$ | $532780$ | $20.8$ | $38$ |
| 2 | $[0.665,0.67]$ | $\tfrac72$ | $\tfrac58$ | $\tfrac{611}{64}$ | $0$, $\tfrac12$, $\tfrac34$, $1$ | $536600$ | $24.1$ | $35$ |
| 2 | $[0.67,0.675]$ | $\tfrac72$ | $\tfrac{161}{256}$ | $\tfrac{41}{4}$ | $0$, $\tfrac12$, $\tfrac34$, $1$ | $652926$ | $26.2$ | $37$ |
| 2 | $[0.675,0.68]$ | $\tfrac72$ | $\tfrac{163}{256}$ | $\tfrac{353}{32}$ | $0$, $\tfrac14$, $\tfrac12$, $\tfrac34$, $1$ | $838602$ | $35.6$ | $40$ |
| 2 | $[0.68,0.685]$ | $\tfrac72$ | $\tfrac{165}{256}$ | $\tfrac{191}{16}$ | $0$, $\tfrac14$, $\tfrac12$, $\tfrac34$, $1$ | $1236776$ | $52.8$ | $42$ |
| 2 | $[0.685,0.69]$ | $\tfrac{29}{8}$ | $\tfrac{83}{128}$ | $\tfrac{415}{32}$ | $0$, $\tfrac18$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1384678$ | $59.6$ | $41$ |
| 2 | $[0.69,0.6925]$ | $\tfrac{29}{8}$ | $\tfrac{21}{32}$ | $\tfrac{217}{16}$ | $0$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1274910$ | $51.0$ | $41$ |
| 2 | $[0.6925,0.695]$ | $\tfrac{29}{8}$ | $\tfrac{169}{256}$ | $\tfrac{227}{16}$ | $0$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1577256$ | $69.6$ | $43$ |
| 2 | $[0.695,0.69625]$ | $\tfrac{29}{8}$ | $\tfrac{169}{256}$ | $\tfrac{929}{64}$ | $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1306816$ | $57.7$ | $42$ |
| 2 | $[0.695,0.6975]$ | $\tfrac{29}{8}$ | $\tfrac{169}{256}$ | $\tfrac{119}{8}$ | $0$, $\tfrac18$, $\tfrac14$ | $171282$ | $6.9$ | $40$ |
| 2 | $[0.69625,0.6975]$ | $\tfrac{15}{4}$ | $\tfrac{85}{128}$ | $\tfrac{119}{8}$ | $0$, $\tfrac18$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1196226$ | $48.9$ | $41$ |
| 2 | $[0.6975,0.69875]$ | $\tfrac{15}{4}$ | $\tfrac{85}{128}$ | $\tfrac{975}{64}$ | $0$, $\tfrac18$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1310276$ | $52.3$ | $42$ |
| 2 | $[0.69875,0.699375]$ | $\tfrac{15}{4}$ | $\tfrac{171}{256}$ | $\tfrac{987}{64}$ | $0$, $\tfrac18$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1256872$ | $54.6$ | $41$ |
| 2 | $[0.699375,0.7]$ | $\tfrac{15}{4}$ | $\tfrac{171}{256}$ | $\tfrac{999}{64}$ | $0$, $\tfrac18$, $\tfrac14$, $\tfrac38$, $\tfrac12$, $\tfrac34$, $1$ | $1336698$ | $61.8$ | $43$ |

In total $20418279$ boxes and $857.4$ seconds: Scheme 1 has $2167561$ boxes and $83.3$ seconds, Scheme 2 has $18250718$ boxes and $774.1$ seconds; the maximum depth is $43$. In the table, Scheme 1 takes $\Theta=\tfrac{29}{64}$ throughout, Scheme 2 takes $\Theta=\tfrac{35}{64}$ throughout, and $g$ is $\tfrac{257}{256}$ throughout.

**Covering (exact rational arithmetic).** Cut $[\tfrac{23}{40},\tfrac7{10}]$ at the $c$ endpoints of all rectangles of the table above into $37$ subintervals $J$ ($16$ for Scheme 1 and $21$ for Scheme 2). For each $J$ it is checked that among the rectangles containing $J$ there is a group with exactly the same constants $(\kappa,\Theta,g,\breve x_{\mathrm{lo}})$ whose $L$ slices together cover $[0,\bar L_J]$, where $\bar L_J$ is the smallest $\bar L$ in the group. One value of $c$ uses only one set of constants, so the region and the potential do not change along the trajectory. The row $[0.695,0.6975]$ of the table is used only for $J=[0.695,0.69625]$: there the two slices with $\bar L=\tfrac{119}8$ cover $[0,\tfrac{119}{32}]$ and the four slices with $\bar L=\tfrac{929}{64}$ cover $[\tfrac{929}{256},\tfrac{929}{64}]$, together $[0,\tfrac{929}{64}]$; the two rows have the same $\kappa,\breve x_{\mathrm{lo}}$.

**Side conditions (exact rational arithmetic).** On every rectangle the following are checked:

- $\bar L\ge L_Q(c_b)$: with $r=\bar L+4$ and $s=c_b^2$, check $12-21s>0$, $2(12-21s)r\ge48-30s$ and $f_Q(r,s)\ge0$; then $r$ lies to the right of the axis of symmetry of the quadratic $f_Q(\cdot,s)$ and makes it nonnegative, so $r\ge r_Q(c_b)$. By Fact 3 of J.5.23, $L_Q(c)\le L_Q(c_b)\le\bar L$ on the segment.
- $c_b^2<\tfrac47$, $\kappa>1$, $g>1$, and all constants are dyadic rationals.
- $1-c_b^2-\kappa(1-c_a)^2>0$ (the start in Section 8).
- $2c_a-(\kappa-1)(1-c_a)>0$ (Lemma B).
- $0<\breve x_{\mathrm{lo}}<c_a$ and $b_x\ge0$ (Lemma M).

All pass. The tightest are: the smallest $\bar L-L_Q(c_b)$ is $1.108\times10^{-4}$ (segment $[0.685,0.69]$, $L_Q(0.69)\approx12.96864$, $\bar L=\tfrac{415}{32}=12.96875$); the smallest $1-c_b^2-\kappa(1-c_a)^2$ is $0.1583125$ (segment $[0.665,0.67]$); the smallest $2c_a-(\kappa-1)(1-c_a)$ is $0.450625$ (segment $[0.63,0.6325]$); the smallest $b_x$ is $2.578\times10^{-4}$ (segment $[0.59,0.595]$).

**Margins.** A diagnostic copy of implementation B, in which only the pass thresholds are changed from zero to positive numbers, also passes on all $91$ rectangles. So on the constraint set of every rectangle: $B_{\mathrm I}\ge0.03$ on the first two rectangles of Scheme 1 and $B_{\mathrm I}\ge0.05$ on the other $89$; $B_{\mathrm{II}}\ge0.03$ on all rectangles (in Scheme 2 only at points satisfying the memory gap); the margins for $B_{\mathrm I}$ and $B_{\mathrm{II}}$ are at points with $\Delta_m>0$, and at points with $\Delta_m=0$ what is verified is $A_\Theta\ge0$ (in Scheme 2 again only at points satisfying the memory gap); $B_m>1$ on all rectangles. These margins are a computer-assisted proof, and they are far larger than double-precision rounding errors. The same copy also records the brackets at box centres that certainly satisfy all constraints; this gives only upper bounds for the true minima (`NUM`). Together with the lower bounds above, the true minimum in Scheme 1 lies between $0.03$ and $0.075$ for $B_{\mathrm I}$ and between $0.03$ and $0.063$ for $B_{\mathrm{II}}$, and in Scheme 2 between $0.05$ and $1.167$ for $B_{\mathrm I}$ and between $0.03$ and $0.073$ for $B_{\mathrm{II}}$; the smallest sampled value of $B_m$ is $5.5$ in Scheme 1 and $7.8$ in Scheme 2.

**The certificate for the extended segment.** There are two implementations; both compute every quantity as an interval containing the true value, and both run under the hardware's upward rounding; the brackets and the decision are as above.

- Implementation C: adapted from implementation A. $m_-$ and $h$ are written as squares, which makes $\tilde y=\sqrt{12h\Delta_m}$ a smooth function, so the centred form is usable near $\Delta_m=0$ as well.
- Implementation D: adapted from implementation B, written only from the text of the proof and Theorem U, without looking at the code of implementation C.

Both also use the following three filters. They are manual derivations, and they only remove points that certainly lie outside the constraint set or at which $B_{\mathrm{II}}$ certainly need not be verified, or only make lower bounds tighter.

- Window contraction. $\lambda_+$ is the larger root of $(\lambda-w-3m)(\lambda-1)=4\breve x^2$, and the left-hand side is increasing on $\lambda\ge\max(w+3m,1)$; so for $\Lambda=\min\bigl(\Lambda_W,\sqrt{\nu\Lambda_W}\bigr)$ (used only here), $\lambda_+\le\Lambda$ implies $w+3m\le\Lambda-4\breve x^2/(\Lambda-1)$. The right-hand side is increasing in $\Lambda$, and $\Lambda$ is increasing in $\breve x$, so on a box $\Lambda$ is computed from the upper end of $\breve x$ and $4\breve x^2$ from the lower end; this gives an upper bound for $w+3m$, which is used to contract $L$ and $m_-$.
- The gap raises the lower end of $L$. At points satisfying the memory gap, $\tfrac14L=w-1\ge\breve x^2/c^2+\Gamma(c)/c^2-1$; both $\breve x^2/c^2$ and $\Gamma(c)/c^2=(1-c^2)^2/\bigl((1+c^2)(1+4c^2)\bigr)$ are decreasing in $c$, so on a box the lower end of $\breve x$ and the upper end of $c$ are taken. Used only when computing $B_{\mathrm{II}}$.
- A lower bound for $A_\Theta$ from the gap. The derivative of $A_\Theta$ with respect to $\tfrac14L$ is $1+9\Theta c^2\breve x^2/\nu>0$, so at points satisfying the memory gap, $A_\Theta$ is at least its value with $\tfrac14L$ replaced by $\breve x^2/c^2+\Gamma(c)/c^2-1$, which depends only on $c,\breve x,m_-$. Used only for the term $LA_\Theta/(12\Delta_m)$ on boxes whose range of $\Delta_m$ contains $0$: this term belongs to $B_{\mathrm{II}}$, and $B_{\mathrm{II}}$ is required only at points satisfying the memory gap.

Both implementations pass on all $15$ rectangles of the table below, with no failing box. All rectangles take $\Theta=\tfrac{33}{64}$ and $g=\tfrac{1025}{1024}$, with $L$ over the whole range $[0,W]$; boxes, seconds and maximum depth are from one single-threaded run of implementation C, describe only that run, and are not part of the proof.

| segment of $c$ | $\kappa$ | $\breve x_{\mathrm{lo}}$ | $\Lambda_W$ | $W$ | boxes | seconds | max depth |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $[0.7,0.71]$ | $\tfrac{15}{4}$ | $\tfrac{21}{32}$ | $\tfrac{23731}{4096}$ | $\tfrac{181}{16}$ | $534824$ | $122$ | $30$ |
| $[0.71,0.72]$ | $\tfrac{17}{4}$ | $\tfrac{171}{256}$ | $\tfrac{23589}{4096}$ | $\tfrac{353}{32}$ | $607950$ | $121$ | $29$ |
| $[0.72,0.73]$ | $\tfrac{17}{4}$ | $\tfrac{87}{128}$ | $\tfrac{11725}{2048}$ | $\tfrac{43}{4}$ | $427530$ | $61$ | $28$ |
| $[0.73,0.74]$ | $\tfrac{17}{4}$ | $\tfrac{177}{256}$ | $\tfrac{23313}{4096}$ | $\tfrac{671}{64}$ | $830302$ | $141$ | $39$ |
| $[0.74,0.745]$ | $\tfrac{17}{4}$ | $\tfrac{45}{64}$ | $\tfrac{5795}{1024}$ | $\tfrac{653}{64}$ | $452908$ | $79$ | $41$ |
| $[0.745,0.75]$ | $\tfrac92$ | $\tfrac{91}{128}$ | $\tfrac{11557}{2048}$ | $\tfrac{643}{64}$ | $359072$ | $62$ | $33$ |
| $[0.75,0.755]$ | $5$ | $\tfrac{183}{256}$ | $\tfrac{23049}{4096}$ | $\tfrac{159}{16}$ | $553918$ | $98$ | $31$ |
| $[0.755,0.76]$ | $5$ | $\tfrac{185}{256}$ | $\tfrac{22985}{4096}$ | $\tfrac{313}{32}$ | $556776$ | $95$ | $43$ |
| $[0.76,0.765]$ | $6$ | $\tfrac{93}{128}$ | $\tfrac{22921}{4096}$ | $\tfrac{619}{64}$ | $811178$ | $124$ | $33$ |
| $[0.765,0.76625]$ | $6$ | $\tfrac{47}{64}$ | $\tfrac{11429}{2048}$ | $\tfrac{609}{64}$ | $742416$ | $118$ | $29$ |
| $[0.76625,0.7675]$ | $6$ | $\tfrac{47}{64}$ | $\tfrac{22843}{4096}$ | $\tfrac{19}{2}$ | $749430$ | $121$ | $31$ |
| $[0.7675,0.76875]$ | $6$ | $\tfrac{47}{64}$ | $\tfrac{22827}{4096}$ | $\tfrac{607}{64}$ | $606132$ | $103$ | $35$ |
| $[0.76875,0.77125]$ | $6$ | $\tfrac{189}{256}$ | $\tfrac{5703}{1024}$ | $\tfrac{603}{64}$ | $1504046$ | $239$ | $33$ |
| $[0.77125,0.7725]$ | $6$ | $\tfrac{189}{256}$ | $\tfrac{5695}{1024}$ | $\tfrac{601}{64}$ | $1565798$ | $254$ | $41$ |
| $[0.7725,0.77375]$ | $6$ | $\tfrac{95}{128}$ | $\tfrac{22765}{4096}$ | $\tfrac{597}{64}$ | $1425424$ | $226$ | $36$ |

In total $11727704$ boxes and $1964$ seconds; the maximum depth is $43$. The sources of both implementations, the records of the runs on these $15$ rectangles, and the exact checks of coverage and side conditions, together with commands to rebuild and rerun them, are kept at a fixed commit of the experiments repository. [Verification bundle for the second table](https://github.com/the-omega-institute/trureturing-experiments/tree/625bcb93471a4abc40b4fcdf201ddff4470c10fa/experiments/quantum-geometry/archives/klein64-one-cell-high-619-800)

**The third table.** $[\tfrac{619}{800},\tfrac{39}{40}]$ is divided into $58$ more rectangles, named Q001 to Q058 in order (table below). The brackets, the constraint set, the three filters and the decision are as above, and $L$ ranges over the whole of $[0,W]$; the constants are chosen per rectangle: $\Theta$ lies between $\tfrac{65}{128}$ and $\tfrac{17}{32}$, and $g$ is $\tfrac{1025}{1024}$ on Q001 to Q046 and $\tfrac{65537}{65536}$ on Q047 to Q058. $\kappa$ has two upper bounds: the start in Section 8 needs $1-c_b^2-\kappa(1-c_a)^2>0$, that is $\kappa<(1-c_b^2)/(1-c_a)^2$, and Lemma B needs $2c_a-(\kappa-1)(1-c_a)>0$, that is $\kappa<(1+c_a)/(1-c_a)$. In the identity

$$
\frac{1+c_a}{1-c_a}=\frac{1-c_b^2}{(1-c_a)^2}+\frac{c_b^2-c_a^2}{(1-c_a)^2}
$$

the second term on the right is positive because $c_b>c_a$, so the first bound is always the smaller one, and the condition for the start implies the condition of Lemma B (manual derivation). The values of $\kappa$ in the table are integers below the first bound, with ratios to it between $0.895$ and $0.9991$ (exact computation); the widths of the rectangles range from $\tfrac1{25600}$ (Q046) to $\tfrac1{100}$, and the values of $\Theta$ in the table are all integer multiples of $\tfrac1{2048}$.

Both implementations pass on all $58$ rectangles. Implementation D runs once on each whole rectangle, and the box counts in the table come from its single-threaded run, $2828622$ boxes and $144.4$ seconds in total, with maximum depth $59$; these numbers only describe this run and are not part of the proof. Implementation C measures the width in $c$ against a fixed scale $0.05$ and the other widths against those of the initial box, and splits $c$ only when its relative width is the largest; as the rectangles are at most $\tfrac1{100}$ wide, on a whole rectangle it hardly ever splits $c$ and often stops at the depth limit without passing; it is therefore run on each rectangle in slices of $c$, with $L$ not sliced and the constants of the rectangle, $303$ slices in all, the narrowest being $\tfrac1{64}$ of the width of its rectangle. Every slice passes, $13061130$ boxes and $3722$ seconds in total. The failures on whole rectangles stop at the depth limit and are not counterexamples; the covering by the slices is checked in exact rational arithmetic: the slices of each rectangle join end to end and their union is the rectangle.

| rectangle | segment of $c$ | $\kappa$ | $\Theta$ | $g$ | $\breve x_{\mathrm{lo}}$ | $\Lambda_W$ | $W$ | boxes of implementation D |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q001 | $[0.77375,0.77625]$ | $7$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{95}{128}$ | $\tfrac{11375}{2048}$ | $\tfrac{149}{16}$ | $16612$ |
| Q002 | $[0.77625,0.78125]$ | $7$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{191}{256}$ | $\tfrac{22719}{4096}$ | $\tfrac{591}{64}$ | $15722$ |
| Q003 | $[0.78125,0.79125]$ | $7$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac34$ | $\tfrac{11329}{2048}$ | $\tfrac{585}{64}$ | $18850$ |
| Q004 | $[0.79125,0.80125]$ | $8$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{195}{256}$ | $\tfrac{11269}{2048}$ | $\tfrac{71}{8}$ | $49484$ |
| Q005 | $[0.80125,0.81125]$ | $8$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{99}{128}$ | $\tfrac{5605}{1024}$ | $\tfrac{69}{8}$ | $25006$ |
| Q006 | $[0.81125,0.82125]$ | $9$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{201}{256}$ | $\tfrac{22305}{4096}$ | $\tfrac{67}{8}$ | $47426$ |
| Q007 | $[0.82125,0.83125]$ | $9$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{51}{64}$ | $\tfrac{1387}{256}$ | $\tfrac{519}{64}$ | $28576$ |
| Q008 | $[0.83125,0.84125]$ | $10$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{207}{256}$ | $\tfrac{22081}{4096}$ | $\tfrac{63}{8}$ | $33608$ |
| Q009 | $[0.84125,0.85125]$ | $10$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{209}{256}$ | $\tfrac{5493}{1024}$ | $\tfrac{491}{64}$ | $36826$ |
| Q010 | $[0.85125,0.86125]$ | $11$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{53}{64}$ | $\tfrac{21865}{4096}$ | $\tfrac{475}{64}$ | $36480$ |
| Q011 | $[0.86125,0.87125]$ | $12$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{215}{256}$ | $\tfrac{85}{16}$ | $\tfrac{459}{64}$ | $35706$ |
| Q012 | $[0.87125,0.88125]$ | $13$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{109}{128}$ | $\tfrac{21657}{4096}$ | $\tfrac{111}{16}$ | $74090$ |
| Q013 | $[0.88125,0.89125]$ | $14$ | $\tfrac{135}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{55}{64}$ | $\tfrac{5389}{1024}$ | $\tfrac{27}{4}$ | $165154$ |
| Q014 | $[0.89125,0.89625]$ | $16$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{223}{256}$ | $\tfrac{21457}{4096}$ | $\tfrac{417}{64}$ | $27308$ |
| Q015 | $[0.89625,0.90125]$ | $17$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac78$ | $\tfrac{669}{128}$ | $\tfrac{205}{32}$ | $28746$ |
| Q016 | $[0.90125,0.90625]$ | $18$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{113}{128}$ | $\tfrac{21359}{4096}$ | $\tfrac{401}{64}$ | $36304$ |
| Q017 | $[0.90625,0.91125]$ | $19$ | $\tfrac{135}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{227}{256}$ | $\tfrac{21311}{4096}$ | $\tfrac{395}{64}$ | $37620$ |
| Q018 | $[0.91125,0.91625]$ | $20$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{57}{64}$ | $\tfrac{21263}{4096}$ | $\tfrac{389}{64}$ | $59126$ |
| Q019 | $[0.91625,0.92125]$ | $21$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{115}{128}$ | $\tfrac{663}{128}$ | $\tfrac{95}{16}$ | $69894$ |
| Q020 | $[0.92125,0.92375]$ | $23$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{231}{256}$ | $\tfrac{21169}{4096}$ | $\tfrac{375}{64}$ | $23068$ |
| Q021 | $[0.92375,0.92625]$ | $24$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{29}{32}$ | $\tfrac{10573}{2048}$ | $\tfrac{185}{32}$ | $18008$ |
| Q022 | $[0.92625,0.93125]$ | $24$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{29}{32}$ | $\tfrac{21123}{4096}$ | $\tfrac{369}{64}$ | $187464$ |
| Q023 | $[0.93125,0.93375]$ | $27$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{117}{128}$ | $\tfrac{21077}{4096}$ | $\tfrac{45}{8}$ | $50272$ |
| Q024 | $[0.93375,0.93625]$ | $28$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{117}{128}$ | $\tfrac{10527}{2048}$ | $\tfrac{179}{32}$ | $45872$ |
| Q025 | $[0.93625,0.93875]$ | $29$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{235}{256}$ | $\tfrac{21031}{4096}$ | $\tfrac{177}{32}$ | $40018$ |
| Q026 | $[0.93875,0.94]$ | $30$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{59}{64}$ | $\tfrac{1313}{256}$ | $\tfrac{349}{64}$ | $17172$ |
| Q027 | $[0.94,0.94125]$ | $31$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{59}{64}$ | $\tfrac{20997}{4096}$ | $\tfrac{349}{64}$ | $25002$ |
| Q028 | $[0.94125,0.9425]$ | $32$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{59}{64}$ | $\tfrac{10493}{2048}$ | $\tfrac{87}{16}$ | $33716$ |
| Q029 | $[0.9425,0.94375]$ | $33$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{237}{256}$ | $\tfrac{10487}{2048}$ | $\tfrac{43}{8}$ | $43410$ |
| Q030 | $[0.94375,0.94625]$ | $33$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{237}{256}$ | $\tfrac{20963}{4096}$ | $\tfrac{43}{8}$ | $137954$ |
| Q031 | $[0.94625,0.94875]$ | $34$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{119}{128}$ | $\tfrac{20941}{4096}$ | $\tfrac{339}{64}$ | $117080$ |
| Q032 | $[0.94875,0.95]$ | $37$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{119}{128}$ | $\tfrac{10459}{2048}$ | $\tfrac{169}{32}$ | $52058$ |
| Q033 | $[0.95,0.95125]$ | $37$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20907}{4096}$ | $\tfrac{167}{32}$ | $37326$ |
| Q034 | $[0.95125,0.951875]$ | $39$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{653}{128}$ | $\tfrac{333}{64}$ | $28218$ |
| Q035 | $[0.951875,0.9525]$ | $39$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20891}{4096}$ | $\tfrac{333}{64}$ | $21628$ |
| Q036 | $[0.9525,0.953125]$ | $40$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20885}{4096}$ | $\tfrac{333}{64}$ | $26626$ |
| Q037 | $[0.953125,0.95375]$ | $41$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20879}{4096}$ | $\tfrac{83}{16}$ | $51874$ |
| Q038 | $[0.95375,0.954375]$ | $41$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{10437}{2048}$ | $\tfrac{329}{64}$ | $23976$ |
| Q039 | $[0.954375,0.955]$ | $42$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{5217}{1024}$ | $\tfrac{329}{64}$ | $39446$ |
| Q040 | $[0.955,0.9553125]$ | $43$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20863}{4096}$ | $\tfrac{41}{8}$ | $58130$ |
| Q041 | $[0.9553125,0.955625]$ | $43$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{5215}{1024}$ | $\tfrac{41}{8}$ | $29206$ |
| Q042 | $[0.955625,0.95578125]$ | $43$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20857}{4096}$ | $\tfrac{41}{8}$ | $23172$ |
| Q043 | $[0.95578125,0.9559375]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{2607}{512}$ | $\tfrac{41}{8}$ | $109580$ |
| Q044 | $[0.9559375,0.95625]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20855}{4096}$ | $\tfrac{41}{8}$ | $70882$ |
| Q045 | $[0.95625,0.95640625]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{5213}{1024}$ | $\tfrac{41}{8}$ | $30018$ |
| Q046 | $[0.95640625,0.9564453125]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20851}{4096}$ | $\tfrac{41}{8}$ | $25372$ |
| Q047 | $[0.9564453125,0.9589453125]$ | $42$ | $\tfrac{525}{1024}$ | $\tfrac{65537}{65536}$ | $\tfrac{121}{128}$ | $\tfrac{10425}{2048}$ | $\tfrac{161}{32}$ | $48862$ |
| Q048 | $[0.9589453125,0.9614453125]$ | $44$ | $\tfrac{1047}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{243}{256}$ | $\tfrac{5207}{1024}$ | $\tfrac{317}{64}$ | $131020$ |
| Q049 | $[0.9614453125,0.9626953125]$ | $49$ | $\tfrac{1047}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{61}{64}$ | $\tfrac{10403}{2048}$ | $\tfrac{313}{64}$ | $28782$ |
| Q050 | $[0.9626953125,0.9651953125]$ | $49$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{61}{64}$ | $\tfrac{5199}{1024}$ | $\tfrac{39}{8}$ | $162582$ |
| Q051 | $[0.9651953125,0.9664453125]$ | $54$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{10387}{2048}$ | $\tfrac{77}{16}$ | $29260$ |
| Q052 | $[0.9664453125,0.9676953125]$ | $56$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{20763}{4096}$ | $\tfrac{307}{64}$ | $24852$ |
| Q053 | $[0.9676953125,0.9689453125]$ | $58$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{1297}{256}$ | $\tfrac{153}{32}$ | $24498$ |
| Q054 | $[0.9689453125,0.9701953125]$ | $60$ | $\tfrac{1043}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{20741}{4096}$ | $\tfrac{153}{32}$ | $28476$ |
| Q055 | $[0.9701953125,0.9714453125]$ | $63$ | $\tfrac{1043}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{123}{128}$ | $\tfrac{20731}{4096}$ | $\tfrac{151}{32}$ | $26520$ |
| Q056 | $[0.9714453125,0.9726953125]$ | $66$ | $\tfrac{521}{1024}$ | $\tfrac{65537}{65536}$ | $\tfrac{123}{128}$ | $\tfrac{1295}{256}$ | $\tfrac{301}{64}$ | $26740$ |
| Q057 | $[0.9726953125,0.9739453125]$ | $68$ | $\tfrac{65}{128}$ | $\tfrac{65537}{65536}$ | $\tfrac{123}{128}$ | $\tfrac{20709}{4096}$ | $\tfrac{301}{64}$ | $59454$ |
| Q058 | $[0.9739453125,0.975]$ | $72$ | $\tfrac{65}{128}$ | $\tfrac{65537}{65536}$ | $\tfrac{247}{256}$ | $\tfrac{10349}{2048}$ | $\tfrac{297}{64}$ | $28490$ |

The two implementations, the run records and the exact checks for the third table, together with commands to rebuild and rerun them and the numerical experiments at the end of Section 8, are kept at a fixed commit of the experiments repository. [Verification bundle for the third table](https://github.com/the-omega-institute/trureturing-experiments/tree/cfd240217bc3567614170f33eed2702eacf22cb3/experiments/quantum-geometry/archives/klein64-one-cell-high-39-40)

**Covering (exact rational arithmetic).** The $15$ segments of the second table and the $58$ segments of the third table join end to end and cover $[\tfrac7{10},\tfrac{39}{40}]$ without gaps; the subintervals $J$ of the extended segment are these $73$ segments, and one value of $c$ uses only one set of constants. $c=\tfrac7{10}$ belongs both to the last segment of the first table and to the first segment of the second table, and $c=\tfrac{619}{800}$ belongs both to the last segment of the second table and to the first segment of the third table; at both points either set of constants can be used.

**Side conditions (exact rational arithmetic).** On every rectangle the following are checked:

- $\Lambda_W>5$, $\omega_{c_a}(1/\Lambda_W)\ge0$ (end of Section 3), and $W\ge4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$ (Section 4).
- $\kappa>1$, $g>1$, $\Theta>0$, and all constants are dyadic rationals.
- $1-c_b^2-\kappa(1-c_a)^2>0$, $2c_a-(\kappa-1)(1-c_a)>0$, $0<\breve x_{\mathrm{lo}}<c_a$ and $b_x\ge0$, used as above.
- $\breve x_{\mathrm{lo}}\ge\tfrac38c_b$ (needed by one of the box contractions of implementation C).

The extended segment does not use $\bar L\ge L_Q(c_b)$ or $c_b^2<\tfrac47$. All pass. In the second table the tightest are: the smallest $\omega_{c_a}(1/\Lambda_W)$ is $19614804183/538573368653120000\approx3.64\times10^{-8}$ (segment $[0.77125,0.7725]$); the smallest $W-4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$ is $\tfrac3{1024}$ (segment $[0.7725,0.77375]$); the smallest $1-c_b^2-\kappa(1-c_a)^2$ is $0.069175$ and the smallest $2c_a-(\kappa-1)(1-c_a)$ is $0.32$ (both on segment $[0.76,0.765]$); the smallest $b_x$ is $0.0134$ (segment $[0.7,0.71]$). In the third table the tightest are: the smallest $\omega_{c_a}(1/\Lambda_W)$ is $7225433892651/194598161908976518144\approx3.71\times10^{-8}$ (Q037, where $\Lambda_W-1/U_c(c_a)\approx4.9\times10^{-7}$); the smallest $\Lambda_W-5$ is $\tfrac{109}{2048}$ (Q058); the smallest $W-4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$ is $0$ (Q007, with equality, which the condition allows); the smallest $1-c_b^2-\kappa(1-c_a)^2$ is $\tfrac{32373}{655360000}\approx4.94\times10^{-5}$ (Q056); the smallest $2c_a-(\kappa-1)(1-c_a)$ is $\tfrac{13}{1280}$ (Q043); the smallest $c_a-\breve x_{\mathrm{lo}}$ is $\tfrac{209}{25600}$ and the smallest $b_x$ is $0.00778$ (both on Q051).

From Q011 on, the third table contains points with $c>\tfrac{\sqrt3}2$, and there Lemma M must be used in its form without a restriction on $c$: in Section 4 the proof of (i) writes the numerator of the derivative on the part $\breve x>c$ as $4x^2(x^2-c^2)+3x^2+6c^2x+c^2$, which is positive for $x>c$ without requiring $3-4c^2\ge0$. The other lemmas, the lower bound for $E_{\mathrm{II}}$ and Theorem U do not restrict $c$ either; the only result with a restriction on $c$ is Fact 3 of J.5.23 ($c<\sqrt{4/7}$), which is used only for the window with $c\le\tfrac7{10}$ (manual derivation).

**Margins and common weakness.** A copy of implementation D, in which only the pass threshold is changed from zero to $0.07$, also passes on all $15$ rectangles of the second table; so on the constraint set of each of these $15$ rectangles $B_{\mathrm I}\ge0.07$ and $B_{\mathrm{II}}\ge0.07$ (the latter only at points satisfying the memory gap with $\Delta_m>0$), and this is a computer-assisted proof; no such margin was certified for the rectangles of the third table. The bracket code of the two implementations comes from implementations A and B respectively, and those two were written from the same text, so a transcription error in the formulas of this page would be inherited by both. The leaves were not recomputed in exact rational arithmetic; the side conditions and the covering were checked in exact rational arithmetic. The runs of both implementations on the third table have the same weakness: the bracket code is the same as above, and the leaves were not recomputed in exact rational arithmetic either; among its rectangles Q037 is closest to the bound of Theorem U, its $\Lambda_W$ exceeding $1/U_c(c_a)$ by only about $4.9\times10^{-7}$, so it depends entirely on the exact statement of Theorem U.

**Mutation tests (`NUM`).** Copies of implementation D, each with one change: without (W2), $9$ of the $15$ rectangles fail; without the memory gap, $7$ fail, $2$ pass and the other $6$ did not finish within the time limit; with $\Theta=\tfrac{29}{64}$ or with $\kappa=2$, all $15$ fail. For each of the first two, a vertex state in the constraint set of the mutated certificate was found and recomputed from the matrices with fifty digits, with adversarially chosen eight cells for the next beat: the state without (W2) is at $c=0.745$ and satisfies (W1) ($\lambda_{\max}=5.426<\Lambda_W=5.659$), while $\nu\Lambda_W-\lambda_{\max}^2=-4.28$ and $\Psi'/\Psi-g=-8.09\times10^{-3}$; the state without the gap is at $c=0.73$, violates the memory gap by $0.024$ (it satisfies (W2) only in the $\lambda_+$ form; the $\lambda_{\max}^2$ of the matrix exceeds $\nu\Lambda_W$ by $1.6\times10^{-6}$), and has $\Psi'/\Psi-g=-1.06\times10^{-3}$. For the last two, points taken from failing boxes on $[0.7,0.71]$ give $-1.36\times10^{-7}$ and $-4.19\times10^{-5}$ when recomputed. Whether these states are reachable is undecided.

## Proof of the theorem

Let $\tfrac{23}{40}\le c\le\tfrac{39}{40}$ and $\mathsf z_0>4$, and let the eight cells be an arbitrary sequence of such eight cells. Take a subinterval $J$ of Section 7 containing $c$ (if $c$ is a common endpoint of two subintervals, take either; for $c=\tfrac7{10}$ either the first table or the extended segment may be used) and the group of rectangles given by the covering rule, and take the constants of this group; one value of $c$ uses only this group. Suppose the first share does not win. If $J\subseteq[\tfrac{23}{40},\tfrac7{10}]$, then $c<\sqrt{4/7}$, so by Fact 3 of J.5.23 and the side conditions, $L_n\le L_Q(c)\le\bar L_J$ for every $n\ge0$; so whenever $L_n\ge0$, $L_n$ lies in the $L$ slice of some rectangle of the group, and $L_{n+1}$ does not exceed the $\bar L$ of that rectangle. If $J$ lies in the extended segment, every $\mathsf S_n$ satisfies (W1)(W2) by the end of Section 3.

**Start.** $L_0=\mathsf z_0-4>0$. The three blocks of $\mathsf S_0$ are $A_0=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$, $\boldsymbol\beta_0=c\,\mathbf a_0$ and $\mathbf f_5\mathbf f_5^{\!\top}$, so $\breve x_0=\tfrac c2\sqrt{\mathsf z_0}>c\ge c_a>\breve x_{\mathrm{lo}}$ and $\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$. Write $\pi_k=(\mathbf f_k^{\!\top}\mathbf e)^2$ (the eight cells of beat $0$, $k\le4$). By Section 8 of J.5.23, $X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$, $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$ and $\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$.

- $\mathbf e^{\!\top}\Delta_0\mathbf e=\mathsf z_0\bigl(\sum_k\pi_k^2-\tfrac14\bigr)\ge0$ ($\sum_k\pi_k=1$), so $3m_0=\mathbf e^{\!\top}X_0\mathbf e\ge\tfrac34c\,\mathsf z_0$ and $m_0-\breve x_0\ge\tfrac c4\bigl(\mathsf z_0-2\sqrt{\mathsf z_0}\bigr)>0$.
- $Q_0-\kappa\tilde y_0^2\ge\tfrac34c^2\mathsf z_0L_0+(1-c^2-\kappa\varepsilon^2)\lVert\Delta_0\rVert^2\ge0$, because $1-c^2-\kappa\varepsilon^2\ge1-c_b^2-\kappa(1-c_a)^2>0$.

So $\mathsf S_0\in\mathcal O$ and $\Psi_0=L_0+\Theta Q_0\ge L_0>0$.

**Induction.** Scheme 1: suppose $\mathsf S_n\in\mathcal O$; by Lemma A (with the rectangle containing $L_n$), $\mathsf S_{n+1}\in\mathcal O$ and $\Psi_{n+1}\ge g\Psi_n$. So for every $n\ge0$, $\mathsf S_n\in\mathcal O$ and $\Psi_n\ge g^n\Psi_0$. Scheme 2 and the extended segment: by (1) of Lemma A′ (on the extended segment, (1) of Lemma A″), again $\mathsf S_n\in\mathcal O$ for every $n\ge0$; by (2), $\Psi_{n+1}\ge g\Psi_n$ for $n\ge1$. By (F1) and $Q_0\ge0$, $\nu_0L_1=2L_0+\tfrac14L_0^2+Q_0>0$, and $Q_1\ge0$, so $\Psi_1\ge L_1>0$ and $\Psi_n\ge g^{n-1}\Psi_1$ for $n\ge1$.

**Contradiction.** On the segments with $c\le\tfrac7{10}$, by (F1) and $L_{n+1}\le L_Q(c)$, $Q_n=L_{n+1}\nu_n-2L_n-\tfrac14L_n^2\le L_Q(c)\,\nu_n$; by Lemma C, $\nu_n=1+\breve u_n\le1+c^2\mathsf z_n\le1+c^2(4+L_Q(c))$. So

$$
\Psi_n\ \le\ L_Q(c)+\Theta\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

and $\Psi_n$ is bounded. On the extended segment, by the constraints on the extended segment in Section 4, $L_n,L_{n+1}\le W$, so likewise $Q_n\le W\nu_n$ and $\nu_n\le1+c^2(4+W)$, hence $\Psi_n\le W+\Theta W\bigl(1+c^2(4+W)\bigr)$, which is also bounded. Neither bound involves $g$, and $g>1$ (a side condition; in the third table $g$ is chosen per rectangle, and one value of $c$ uses only one), so by the induction $\Psi_n\to\infty$, a contradiction. So the supposition is false: if $J\subseteq[\tfrac{23}{40},\tfrac7{10}]$, $\mathsf z_n>r_Q(c)$ at some beat, and by item 3 of Result 8 of J.5 the first share wins; if $J$ lies in the extended segment, $U(\rho_n)<U_c(c)$ at some beat, and by Theorem U the first share wins. ∎

$g=\tfrac{257}{256}$ is very close to $1$ (the values $\tfrac{1025}{1024}$ and $\tfrac{65537}{65536}$ on the extended segment are closer still), so the bound this argument gives for the number of beats needed to leave the window is very poor. The table below shows the results of an adversarial search (`NUM`): starting from pure initial states with $\mathsf z_0>4$, the search variables are $\mathsf z_0$, the direction of $\Pi_1v$ and, for each of twelve beats, the basis of the first share (the identity or the $4\times4$ Hadamard basis times the exponential of an antisymmetric matrix); each objective is minimised separately by a constrained hill climb with several restarts, about thirty seconds per objective, thirty tasks in all; all objectives are minimised inside the window, with $\kappa,\Theta,\breve x_{\mathrm{lo}}$ of the segment containing $c$; the worst points were recomputed from the matrices with fifty digits and agree with the floating-point values to the digits shown.

| $c$ | $\Psi'/(g\Psi)-1$ | $c^2w-\breve x^2-\Gamma(c)$ | $(Q-\kappa\tilde y^2)/Q$ | $\breve x-\breve x_{\mathrm{lo}}$ | margin of (C3) | $m-\breve x$ |
| --- | --- | --- | --- | --- | --- | --- |
| $0.58$ | $0.2066$ | $1.437\times10^{-3}$ | $0.3382$ | $4.91\times10^{-3}$ | $0.2441$ | $3.97\times10^{-7}$ |
| $0.63$ | $0.1731$ | $9.47\times10^{-4}$ | $0.2765$ | $5.69\times10^{-3}$ | $0.2335$ | $3.50\times10^{-7}$ |
| $0.66$ | $0.2031$ | $7.05\times10^{-4}$ | $0.3471$ | $1.50\times10^{-2}$ | $0.2247$ | $3.21\times10^{-7}$ |
| $0.69$ | $0.1695$ | $5.04\times10^{-4}$ | $0.3351$ | $6.26\times10^{-3}$ | $0.2142$ | $8.20\times10^{-8}$ |
| $0.70$ | $0.1676$ | $4.47\times10^{-4}$ | $0.3382$ | $6.62\times10^{-3}$ | $0.2103$ | $7.94\times10^{-8}$ |

All are positive. At $c=0.70$ the minimum $4.47\times10^{-4}$ of $c^2w-\breve x^2-\Gamma(c)$ agrees with the difference $0.029344-0.028897$ for the example inside the region in Section 3. The search is of limited size: twelve beats, about thirty seconds per objective, five values of $c$; it does not show that a stronger adversary could not find smaller values.

The segment of the second table had a separate adversarial search (`NUM`). The states are $(cM+\varepsilon\operatorname{diag}M)/o_5$ with an arbitrary $M\succeq0$, written as in the block formula of Section 3, and are required to lie in $\mathcal O$, to satisfy (W1)(W2) with the true $\lambda_{\max}$, and to satisfy the memory gap; $M$ and the eight cells of this beat and the next are optimised jointly by hill climbing, starting from states on trajectories of pure initial states and then pushed towards each boundary of the constraints; the final points are recomputed from the matrices with fifty digits. At $c=0.70,0.74,0.77,0.77375$ no point with $\Psi'<g\Psi$ or leaving $\mathcal O$ was found, and the minimum of $\Psi'/\Psi-g$ is $0.0616,0.0422,0.0232,0.0220$ respectively. On these states $\lambda_{\max}$ reaches only about $4.5$; if only (W1) is required, $\lambda_{\max}$ can reach $\Lambda_W$, and the minimum is still between $0.022$ and $0.032$. The search is hill climbing and does not exclude smaller values.

The third table had the same kind of adversarial search (`NUM`): at $c=0.80,0.90,0.95,0.97$ with the constants of the rectangle containing $c$ (of Q033 at $c=0.95$), all $160$ end points were recomputed from the matrices with fifty digits, no point with $\Psi'<g\Psi$ or leaving $\mathcal O$ was found, and the minimum of $\Psi'/\Psi-g$ is $0.0357,0.0188,0.00978,0.00658$ respectively; the search is hill climbing and does not exclude smaller values. With $\kappa$ set to about half of its upper bound ($3$, $16$ and $36$ on Q001, Q030 and Q058), implementation C stops at the depth limit without passing on everything tried (the whole of Q001 and the first slices of Q030 and Q058), and the same search finds, at $c=0.80$ ($\kappa$ changed from $8$ to $4$) and at $c=0.97$ (from $60$ to $31$), states that satisfy all the constraints (including (W1)(W2) and the memory gap) and have $\Psi'<g\Psi$, with $\Psi'/\Psi-g$ equal to $-0.026$ and $-0.0059$ when recomputed with fifty digits; these are counterexamples on the constraint set, and whether a trajectory can reach them is undecided.

## What is not yet proved

- $\tfrac9{20}<c<\tfrac{23}{40}$ in this model. Neither this page nor J.5.23 proves it. Numerically (`NUM`), for every $\kappa$ tried, the brackets of Scheme 1 have points with $B_{\mathrm I}\le-0.03$ on $[0.5725,0.575]$; replacing the relaxation of Lemma B over the eight cells by a tighter one (the eight cells affect $E_{\mathrm I}$ only through two numbers, and these two numbers lie in an ellipse; this lemma is a manual derivation and did not enter a certificate), the numerical minimum of $B_{\mathrm I}$ is $-0.015$ at $c=0.555$ and $+0.087$ at $c=0.56$, and no certificate was made. Further down there is an obstacle of shape: at $c=\tfrac12$, a region of the shape of $\mathcal O$ is not forward invariant. For example, the state with $\kappa=2$, $L=0$, $\breve x=\tfrac38$, $m_-=0.07$, $h=0.999$, $\mathbf r=0$ and $\hat\mu=1$ has $Q-\kappa\tilde y^2=6.9\times10^{-4}>0$ and $\lambda_{\min}(A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top})=0.216$, there is a set of eight cells for which (C1) holds (smallest eigenvalue $0.108$), the four margins of (C2) are $0.108,0.216,0.810,0.875$, and the memory gap is $0.109>\Gamma(\tfrac12)=0.0563$; but for some set of eight cells, after one beat $Q'-\kappa\tilde y'^2=-0.01776$ (recomputed from the matrices with fifty digits); with $\kappa=1.6$, $1.8$, $2.2$ and $2.5$ it is also negative on the same family of states, and with $L$ replaced by $0.04$ ($w=1.01$) it is $-0.0105$ for some set of eight cells. Whether this state is reachable is undecided: it satisfies (C1), (C2) and the memory gap as listed above, while numerically (`NUM`) trajectories from pure initial states do not come near it. So near $c=\tfrac12$ it seems that the shape of the region has to change, not only the bounds.
- The full model. When the adversary chooses the bases of both shares freely at every beat, the pure-state threshold is proved to be exactly $\tfrac15$ only on $0<c\le\tfrac38$ (J.5.24) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of J.5.20); on $\tfrac38<c<\tfrac{39}{40}$ it is still not proved (Section 9 of J.5.16), and the segment of this page is no exception. This page uses that the block of the second share is a multiple of $\mathbf f_5\mathbf f_5^{\!\top}$: in the Schur complement of Lemma C, $o_5$ is a number, the cross-sheet block is a single vector $\boldsymbol\beta$, and the coordinates are fixed by $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$; when the second share spreads out, all of these must be replaced by a treatment like that of Sections 3 to 5 of J.5.22.
