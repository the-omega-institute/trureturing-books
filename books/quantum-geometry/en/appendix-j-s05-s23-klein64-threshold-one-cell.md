# J.5.23 The Pure-State Threshold up to Retention $\tfrac9{20}$ When the Second Share Occupies One Cell {#sec-klein64-threshold-one-cell}

The conjecture of Section 9 of [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) says: for a pure state with $\gamma_2<\tfrac15$ the first share wins. When the adversary chooses arbitrary eight cells split by share at every beat, it is proved on $0<c\le\tfrac38$ ([J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) proves $0<c\le\tfrac1{10}$, and [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) gives $0<c\le\tfrac38$ by a computer-assisted proof) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of [J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)), and it is not proved on $\tfrac38<c<\tfrac{39}{40}$. This page looks at a narrower adversary: the component of the pure initial state in the second share lies in one cell $\mathbf f_5$, and the basis of the second share that the adversary takes at every beat contains $\mathbf f_5$; then the block of the second share stays a multiple of $\mathbf f_5\mathbf f_5^{\!\top}$, and in effect the adversary only chooses the basis of the first share. This is a restriction on the adversary, not a result about the full model: in the full model the adversary also chooses the basis of the second share freely, the block of the second share can spread out, and the argument of this page does not cover it. This model is the reduced case mentioned in Section 1 of J.5.22, so on $0<c\le\tfrac1{10}$ its conclusion is already given by J.5.22, and on $0<c\le\tfrac38$ also by J.5.24; the model here is narrower and the range wider: for $0<c\le\tfrac9{20}$, in this model, a pure initial state with $0<\gamma_2<\tfrac15$ makes the first share win against every sequence of such eight cells (the theorem of Section 1); for $\tfrac15\le\gamma_2<1$ the adversary keeps the first share from winning by taking one and the same set of such eight cells at every beat (Corollary F in Section 7 of J.5.16), so in this model the pure-state threshold is exactly $\tfrac15$ (the corollary of Section 1). The proof follows the potential-function argument of J.5.22: if the first share does not win, item 3 of Result 8 of J.5 confines the weight ratio at every beat to the window $(4,r_Q(c)]$; inside the window the potential is multiplied by at least a constant $g>1$ per beat, and it is also bounded there; the two facts contradict each other. For $c\le\tfrac7{20}$ the potential is $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$ with constants $b,k$; for $\tfrac7{20}\le c\le\tfrac{21}{50}$ it is the smaller of two potentials, $\mathcal P=\min(\mathcal P_{\mathrm A},\mathcal P_{\mathrm B})$, in which the coefficient $b$ of $Q$ varies with $w$ and $\breve x$, the storage term is capped at $\tilde y=\ell\breve x$, and the part of $Q$ above $\breve x^2$ enters with the smaller coefficient $b_{\mathrm B}$ (Section 5); for $\tfrac{21}{50}\le c\le\tfrac9{20}$ the potential is $\mathcal U=L+bQ-kc^2\breve x\min(\tilde y^2,\ell^2\breve x^2)$, where $b$ is a piecewise linear function of $\breve x$, and the smaller of two potentials is no longer taken; its one-beat difference is written as an identity, and the damping term is estimated with the constraints that the memory inequality gives in the eigenbasis of $R_\perp$ (Sections 3 and 5). Unlike J.5.22, the coordinates are fixed by the component $m=\tfrac13\mathbf e^{\!\top}X\mathbf e$ of the first share along the cross-sheet direction $\mathbf e$ (Section 3), so the expansion of the next beat is an exact identity; the one-beat inequality finally reduces to a system of scalar inequalities, which is verified box by box with interval arithmetic and bisection for three sets of constants on five segments of retention rates with $c\le\tfrac7{20}$, on two segments with $\tfrac7{20}\le c\le\tfrac{21}{50}$ and on two segments with $\tfrac{21}{50}\le c\le\tfrac9{20}$ (Section 7). As for the conjecture at the end of J.5.16, this page proves its analogue on $0<c\le\tfrac9{20}$ only for this narrower adversary: on the beat where a gate sequence changes frame, the basis it gives to the second share does not contain $\mathbf f_5$, so gate sequences are in general not a special case of this model; for the full model $\tfrac38<c<\tfrac{39}{40}$ remains a conjecture (Section 9). In the reduced model of this page, [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) proves that the threshold is also exactly $\tfrac15$ on $\tfrac{23}{40}\le c\le\tfrac{39}{40}$ (computer-assisted proof), which joins $\tfrac{39}{40}\le c<1$ of Theorem P⁺ of J.5.20; this model remains unproved only on $\tfrac9{20}<c<\tfrac{23}{40}$ (Section 9).

Evidence. The theorem is a computer-assisted proof. Its structure, namely Facts 1 to 5, Lemmas 4 to 6, Lemmas 4′ and 6′, Lemma W and its corollary, Lemmas E, D, P and 6X and the argument of Section 8, is a manual derivation; Lemmas 1, 2, 3 and the first formula of Lemma 2′ are identities (the lower bound of Lemma 2′ follows from it), derived by hand and also checked by symbolic computation (exact computation: $\mathbf e$ is the first coordinate vector, $\mathbf r$ a general vector in the orthogonal complement of $\mathbf e$, in Lemma 3 a vector along one coordinate direction, because all quantities there are invariant under rotations fixing $\mathbf e$; $R_\perp$ a general traceless symmetric matrix on the orthogonal complement of $\mathbf e$; Lemma 2′ is also checked in the eigenbasis of $R_\perp$; the algebraic rearrangements of Fact 5 and Lemma 4′ are also checked term by term; all residuals are zero); Lemma E is an identity and was also checked from the matrices with fifty digits at $40$ random states, with residuals at most $4.4\times10^{-47}$; the vertex formulas in the eigenbasis of $R_\perp$ for $\lVert Z\rVert^2$, $\mathbf e'^{\!\top}Z\mathbf e'$ and $\mathcal K$ used in (D3) of Lemma D were also checked by symbolic computation, with all residuals zero. The remaining system of scalar inequalities (Section 7) is verified with interval arithmetic and bisection, in three parts. $0\le c\le\tfrac7{20}$ uses the potential $\mathcal V$, three sets of constants and five segments, with two independently written implementations: in the first, the endpoints are double-precision floating-point numbers moved outward by one unit in the last place at every step; it verifies all five segments, and the same formulas were rechecked with integer fixed-point interval arithmetic (endpoints are exact rationals) on the four segments with $c\le\tfrac{33}{100}$, all passing; the second is written separately from the formulas of this page, runs under the hardware's upward rounding, and verifies all five segments and all three regions, all passing. The formulas of both implementations were compared at several thousand random points with a further independently written floating-point implementation; the relative differences (difference divided by $1+\lvert$reference$\rvert$) are at most $5\times10^{-14}$. $\tfrac7{20}\le c\le\tfrac{21}{50}$ uses the potential $\mathcal P$ and two segments ($b$ is a constant on the first and a quadratic on the second), with two further independently written implementations (called the third and the fourth in Section 7); both run under the hardware's upward rounding, and both verify the start conditions and all three regions on both segments, all passing. These two implementations have two weakest links: they are written from the same set of formulas (the lower bound $\underline{\mathcal K}$ of Lemma 2′, $y_+$ of Lemma 3 and (2), and the one-beat formulas of Fact 1), so a transcription error common to this set would be detected by neither; the pointwise comparison (e) below tests this chain of formulas starting from the matrices and found no problem, but it is only a numerical test; and the interval arithmetic uses only one kind of rounding, the hardware's directed rounding, and these two segments were not recomputed in integer fixed point or in exact rationals. $\tfrac{21}{50}\le c\le\tfrac9{20}$ uses the potential $\mathcal U$ and two segments (with different $k$ and $b$), with two further independently written implementations (called implementation I and implementation II in Section 7; implementation II was written from the text of the proof alone, without the code of implementation I); both run under the hardware's upward rounding and verify the start condition (S) and all three regions on both segments, so the certificates of both independent implementations pass; the slices in the $c$ direction join end to end into the whole segments, which was checked in exact rationals. These two implementations have three weakest links: they share the hand-derived Lemmas W, E, D and P, so an error in these lemmas would be detected by neither; their interval primitives come from the same source; and the leaf boxes were not recomputed in exact rationals. The side conditions (A1)(A2)(A3), (A1′), (A1″) and the numbers of Fact 3 are checked in exact rational arithmetic (square roots replaced by rational upper or lower bounds); the start condition (S) is also checked cell by cell in exact rationals on a rational grid. The corollary is a manual derivation. The results relied on are: the second condition of item 3 of Result 8 of J.5 (manual derivation, a premise of this page); Lemma 20, example (2), Theorem F and Corollary F in Section 7 of J.5.16; Facts 1, 2 and 5 in Section 2 of J.5.21. Numerical tests (`NUM`): (a) the lower bound of Lemma 4 compared with the true beat on general states (not required to be reachable, with an arbitrary basis of the first share): a hill-climbing search at $c=0.1,0.2,0.3,0.32,0.35$, and about $5600$ to $6000$ random states plus twelve hill climbs at each of $c=0.1,0.2,0.3,0.3001,0.33,0.3301,0.35$; the worst points were recomputed from the matrices with forty digits, and the maximum of the lower bound minus the true value, divided by the scale, is negative in every case (between $-6.5\times10^{-9}$ and $-1.2\times10^{-11}$ in the hill-climbing search). (b) A direct adversarial search for Lemma 6: on general states satisfying (W1) to (W4) and $\mathcal V>0$, minimising $E$ over arbitrary eight cells, no negative value at $c=0.1,0.25,0.3,0.32,0.33,0.35$; the smallest $\mathcal V'/\mathcal V$ seen lies between $1.309$ and $1.455$. (c) Reachable trajectories: pure initial states, $\mathsf z_0-4$ from $10^{-8}$ to near $L_Q(c)$, at every beat the adversary takes, among thirty-odd candidate bases, the one minimising $\mathcal V'$ or $\mathcal V'/\mathcal V$ (one set of tests adds eighty steps of local hill climbing on the basis); forty trajectories at each of $c=0.1,0.2,0.3,0.32,0.35$ and twenty-four at each of $c=0.15,0.25,0.33,0.35$, with no violation: inside the window $\mathcal V>0$, $\mathcal V'\ge g\mathcal V$ and $L>0$, and every trajectory leaves the window within twenty-eight beats; the smallest $\mathcal V'/\mathcal V$ inside the window at $c=0.35$ is $1.3948$. (d) A direct adversarial search for Lemma 6′: on general states satisfying (W1) to (W4), the memory inequality $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ and $\mathcal P>0$, a constrained hill climb over the state and the basis of the first share together, started from nine kinds of points (the face $\tilde y=0$, the switching line $\mathcal P_{\mathrm A}=\mathcal P_{\mathrm B}$, the edges of the boxes, the neighbourhood of the places where the mutation tests of Section 7 fail, a band in region 2 that is hard to pass, small $\breve x$, random points and others), with about $3.7\times10^5$ evaluations for each $c=0.36,0.40,0.42$ and each of two objectives; the worst $12$ points were recomputed from the matrices with fifty digits: the minimum of $(\mathcal P'-g\mathcal P)/(L+\lvert Q\rvert+\breve x\tilde y^2+\breve x^2)$ is $4.28\times10^{-3}$, $1.84\times10^{-5}$ and $1.67\times10^{-3}$ respectively, all positive, and the minimum of $\mathcal P'/\mathcal P$ is $1.175$, $1.274$ and $1.297$ respectively. (e) A pointwise comparison: at random states inside the window, every requirement computed pointwise by the fourth implementation (for each line and each $\chi$ and $\varkappa$) was compared with the true value computed from one beat of the $5\times5$ matrix model (the true value takes the numerical minimum over the basis of the first share, so it is only an upper bound for the true minimum); in $14788$ comparisons at $c=0.36,0.40,0.42$ none exceeded the true value, and the smallest relative gap is $1.9\times10^{-8}$; every combination of region, sign of $Q$, line and $\chi$ occurred. (f) A direct adversarial search for Lemma 6X: on general states satisfying (W1) to (W4), the memory inequality and $\mathcal U>0$, a coordinate descent over the coordinates of the state and the basis of the first share at the next beat together, started from five kinds of points (near ties, $Q<0$ with $\mathcal U$ close to zero, region 2, the tight places of the certificate, general states), searching $150$ seconds at each of $c=0.43,0.445,0.45$, found no state with $E_{\mathcal U}<0$: the minimum of $E_{\mathcal U}/(L+\lvert Q\rvert+c^2\breve x\tilde y^2)$ is $0.0916$, $0.0499$ and $0.0407$ respectively, each in region 1 where $Q<0$, and the minimum of $E_{\mathcal U}/\tilde y^2$ in region 2 is $0.133$, $0.0866$ and $0.0839$ respectively. At these three $c$ there were also $1918$, $1596$ and $1629$ reachable trajectories from pure initial states ($4754$, $4520$ and $5009$ states inside the window), with normalised minima $0.534$, $0.473$ and $0.481$ respectively, all of these states lying in region 3. The worst $49$ points were recomputed from the matrices with fifty digits: $E_{\mathcal U}$ is positive at all of them, the smallest being $3.6\times10^{-7}$ (at that point $\mathcal U$ is also very small, and the normalised value is positive). (g) A pointwise comparison: at these $49$ points the lower bounds computed by implementation II on zero-width boxes are all at most the fifty-digit true values (it prints six significant digits, so a relative difference of $10^{-5}$ is allowed in the comparison); a separately written forty-digit program for the formulas of the proof was compared at $136$ points inside the window with the pointwise lower bounds of implementation I, which are all at most its values, and at $260$ states with one beat of the $5\times5$ matrix model (the true value takes the numerical minimum over the basis of the first share, so it is only an upper bound for the true minimum): the floating-point comparison shows $4$ points where the lower bound exceeds the true value, all at $\tilde y\approx10^{-16}$ or $10^{-6}$; after recomputation from the matrices with forty digits all gaps are nonnegative, the smallest being $8.3\times10^{-18}$. All conclusions start from the way J.5 attaches the labels to the retaining gate (`MODEL`).

**Notation.** From [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat), with the same meaning: the retention rate $c=1-\eta$, the diagonal blocks $A,D$ and the cross-sheet block $B$, and $r_Q(c)$ of item 3 of Result 8. From [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant), with the same meaning: $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ of Section 8; "win" means that the weight of the lighter share tends to zero. From [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one), with the same meaning: $\varepsilon=1-c$. From J.5.16, with the same meaning: the eight cells split by share $\mathbf f_1,\dots,\mathbf f_8$ of Section 7 (the first four in the first share) and $\operatorname{diag}$, $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$ ($\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$), $\lambda_i(\cdot)$ (the $i$-th largest eigenvalue), Lemma 20, example (2), Theorem F, Corollary F and its $\mathsf r_1,\mathsf r_2$. From [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum), with the same meaning: $(\cdot)_0$ of Section 2 (the traceless part of a matrix on the first share), $Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ and Facts 1, 2, 5. The symbols $\boldsymbol\beta,w,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp$ of Section 6 of J.5.21 are taken on this page with the definitions of Section 3; the block of the second share is $\mathbf f_5\mathbf f_5^{\!\top}$, and they agree with those of J.5.21. The symbols $L,X,\breve u,\nu,Z,\mathcal G$ of Section 2, $\mathbf p,p,\varpi$ of Fact 4 (e) in Section 3, $\mathbf e'=\mathbf p/p$ of Section 6 and $\mathbf a_0,\Delta_0$ of Section 7 of [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) are taken on this page with the definitions of Sections 2, 3 and 8; when the block of the second share is $\mathbf f_5\mathbf f_5^{\!\top}$ ($\breve s=0$ and $\mathbf u=\mathbf f_5$ there) they agree with those of J.5.22. The other symbols introduced here are local to this page and unrelated to letters of the same name in J.5, J.5.13, J.5.15, J.5.16, J.5.21, J.5.22 and J.5.24: $L_Q,f_Q,m,\tilde X,\tilde y,\theta_\perp,\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m,\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+,b,k,g,\ell,\mathcal V,E,E_-,a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,\mathrm{BL}_-,\varphi,\bar c,w_{\max},\hat x,\hat y,\hat m,\varsigma,\psi,\xi,G,\hat{\mathbf r},\mathbf e'_\perp,N,M,\mu_1,\mu_2,\mu_3$, the symbols $\mathcal K,\mathcal K_{\mathrm v},\underline{\mathcal K},\mathbf q_1,\mathbf q_2,\mathbf q_3,\alpha_1,\alpha_2,\alpha_3,\mu,\hat\mu,\mathrm{st},b_{\mathrm B},\mathcal P,\mathcal P_{\mathrm A},\mathcal P_{\mathrm B},\chi,b_\chi,\mathcal P_\chi,\varkappa,\star,b'_\star,E_\star,a_{\mathcal G\star},\mathrm{den}_\star,\mathrm{Cre}_\star,\mathrm{Cap},\mathrm{AL}_\star,C_\star,C_\star^+,\mathrm{dam}_\star,\mathrm{ext}_\star,\mathcal D,b_{\min},b_{\max},\delta,\delta_{\max}$ used on the last two segments, $a_{\mathrm M},u_{\mathrm{lo}},u_-,u_+,\phi,\mathcal M,\underline{\mathcal K}_W,\mathcal U,E_{\mathcal U},\mathrm{Dam},\mathrm{cr},u,\Omega_i,\vartheta_i,\vartheta_\circ,h_i,\omega_i,\sigma,\tau,\mathcal W$ used on the two segments of $\mathcal U$, the variables $r,s,t$ (in Facts 3 and 4), and the labels (F1)(F2)(F3), (W1) to (W5), (M), (A1)(A2)(A3), (A1′)(A3′), (A1″), (S), (D1)(D2)(D3). The coefficient of $Q$ in a potential is always written $b$: on the first five segments ($c\le\tfrac7{20}$) it is a constant, on the last two segments ($\tfrac7{20}\le c\le\tfrac{21}{50}$) it is a function of $(w-1,\breve x)$, and on the two segments of $\mathcal U$ ($\tfrac{21}{50}\le c\le\tfrac9{20}$) it is a piecewise linear function of $\breve x$; on this page the last two segments always means the two segments with $\tfrac7{20}\le c\le\tfrac{21}{50}$, not the two segments of $\mathcal U$. $\lVert\cdot\rVert$ is the Frobenius norm, $\lVert\cdot\rVert_{\mathrm{op}}$ is the operator norm, $\lvert\cdot\rvert$ is the length of a vector, and $\langle\cdot,\cdot\rangle$ is the Frobenius inner product; $\succeq$ between matrices is the positive semidefinite order.

## The model and the results

One beat is written as in Section 7 of J.5.16: $\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$, with $\operatorname{diag}$ taken in the eight cells of beat $n$. The initial state is pure, $\rho_0=vv^{\!\top}$, $\lVert v\rVert=1$, $\mathsf z_0=\gamma_1/\gamma_2$.

**Model (the second share occupies one cell).** Suppose $\Pi_2v$ is parallel to a fixed unit vector $\mathbf f_5$ of the second share; when $\gamma_2>0$, choose the sign of $\mathbf f_5$ so that $\Pi_2v=\sqrt{\gamma_2}\,\mathbf f_5$. At every beat the eight cells are split by share, the four cells of the second share contain $\mathbf f_5$, and the four cells of the first share are arbitrary. This is a restriction on the adversary. Under it, every $\rho_n$ and $\mathsf S_n$ vanishes outside the five-dimensional subspace spanned by the first share and $\mathbf f_5$, the block of the second share is a multiple of $\mathbf f_5\mathbf f_5^{\!\top}$, and the cross-sheet block has the shape $\boldsymbol\beta\mathbf f_5^{\!\top}$: this holds for $\rho_0$; in eight cells containing $\mathbf f_5$, $\operatorname{diag}$ maps $\mathbf f_5\mathbf f_5^{\!\top}$ to itself, sends the cross-sheet block to zero and maps matrices on the first share to matrices on the first share; squaring also preserves the subspace. So the choice of the other three cells of the second share does not affect the trajectory, and in effect the adversary only chooses the basis of the first share. Below, "such eight cells" means eight cells split by share whose second share contains $\mathbf f_5$.

The weight ratio, the action of the eight cells and all quantities below do not depend on an overall positive factor, so, as in J.5.22, each $\mathsf S_n$ is replaced by its multiple divided by $\operatorname{Tr}D_{\mathsf S_n}$ and still written $\mathsf S_n$. Then $D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$, $B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$ ($\boldsymbol\beta_n$ in the first share), and $\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$; $\mathsf z_n$ is also the weight ratio of $\rho_n$, because $\operatorname{diag}$ preserves the trace of each share.

**Theorem (the model in which the second share occupies one cell; computer-assisted proof).** Let $0<c\le\tfrac9{20}$, and let the pure initial state $\rho_0=vv^{\!\top}$ satisfy $0<\gamma_2<\tfrac15$ (so $\Pi_2v\ne0$), that is $\mathsf z_0>4$, with $\Pi_2v$ parallel to $\mathbf f_5$. Then the first share wins against every sequence of such eight cells.

**Corollary (the threshold is exactly $\tfrac15$; manual derivation).** Let $0<c\le\tfrac9{20}$, and let the pure initial state $\rho_0=vv^{\!\top}$ have $\Pi_2v$ parallel to $\mathbf f_5$. Then it makes the first share win against every sequence of such eight cells if and only if $\gamma_2<\tfrac15$.

*Proof.* For $0<\gamma_2<\tfrac15$ this is the theorem; for $\gamma_2=0$ the second share stays zero; for $\gamma_2=1$ the first share stays zero and the second share wins. Let $\tfrac15\le\gamma_2<1$. Take one set of eight cells: the four cells of the first share give $\Pi_1v$ equal amplitudes, and the four cells of the second share contain $\mathbf f_5$; these are such eight cells, and $v$ occupies only the cell $\mathbf f_5$ in the second share. Use them at every beat. In the notation of Corollary F in Section 7 of J.5.16, $\mathsf r_1=\tfrac14$ and $\mathsf r_2=1$; Corollary F says that the first share wins if and only if $\gamma_2<\mathsf r_1/(\mathsf r_1+\mathsf r_2)=\tfrac15$, and that on this shape with equal amplitudes on five cells the second share wins for $\gamma_2>\tfrac15$ and neither share wins for $\gamma_2=\tfrac15$. For $\gamma_2=\tfrac15$ these eight cells are the minimising eight cells of Lemma 20 of J.5.16, the trajectory is the tying orbit of example (2) of J.5.16, and the weight ratio stays at $4$ (the states on the trajectory are combinations of the identity on these five cells and $vv^{\!\top}$, so the five diagonal entries are equal). ∎

The skeleton of the proof is as follows.

1. The window (Section 2). Suppose the first share does not win. By item 3 of Result 8 of J.5, at every beat $\mathsf z_n\le r_Q(c)$, that is $L_n=\mathsf z_n-4\le L_Q(c)=r_Q(c)-4$.
2. The potential (Section 5). For $c\le\tfrac7{20}$, $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$, with constants $b,k,g$ chosen by the segment containing $c$ (the table of Section 7), and Lemma 4 reduces "$\mathcal V'\ge g\mathcal V$" to a scalar lower bound $E_-\ge0$. For $\tfrac7{20}\le c\le\tfrac{21}{50}$, $\mathcal P=\min(\mathcal P_{\mathrm A},\mathcal P_{\mathrm B})$, and Fact 5 and Lemma 4′ reduce "$\mathcal P'\ge g\mathcal P$" to the nonnegativity of the scalar lower bounds (4)(5) for each of the two lines. For $\tfrac{21}{50}\le c\le\tfrac9{20}$, $\mathcal U=L+b(\breve x)Q-\mathrm{st}$; Lemma E writes $E_{\mathcal U}=\nu\,\mathcal U'-g\nu\,\mathcal U$ as an identity, and Lemmas P and D give its lower bounds.
3. Cases and the certificate (Sections 6 and 7). Under the constraints (W1) to (W4) given by the window, three regions are distinguished by the sign of $Q$ and by $\tilde y/\breve x$; in each region the inequalities needed are verified box by box with interval arithmetic. Lemma 6: $\mathcal V>0$ implies $\mathcal V'\ge g\mathcal V$; Lemma 6′: $\mathcal P>0$ implies $\mathcal P'\ge g\mathcal P$; Lemma W: the memory inequality implies (W5) and (M); Lemma 6X: $\mathcal U>0$ implies $\mathcal U'\ge g\mathcal U$.
4. Start and contradiction (Section 8). $\mathcal V_0\ge L_0>0$, $\mathcal P_0>0$ and $\mathcal U_0\ge L_0>0$, so at beat $n$ the potential is at least $g^n$ times its starting value and tends to infinity, while inside the window it is bounded.

## Exact one-beat formulas, the memory inequality and the window

This section fixes one beat. $\mathsf S\succeq0$ belongs to this model and is normalised by $\operatorname{Tr}D=1$, $D=\mathbf f_5\mathbf f_5^{\!\top}$, $B=\boldsymbol\beta\mathbf f_5^{\!\top}$; the eight cells are such eight cells, and the next beat is $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$ with $\nu=\operatorname{Tr}D_{\mathsf S^2}$. Write $\mathsf z=\operatorname{Tr}A$, $w=\tfrac14\mathsf z$, $L=\mathsf z-4$, $X=A-w\Pi_1$ (that is $A_0$), $\breve u=\lvert\boldsymbol\beta\rvert^2$, $Q=Q(\mathsf S)=\lVert X\rVert^2-3\breve u$, $Z=(A_{\mathsf S^2})_0=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$, and $\mathcal G=\lVert\operatorname{diag}Z\rVert^2$. The corresponding quantities of $\mathsf S'$ carry a prime.

**Fact 1 (exact one-beat formulas; manual derivation).** $\nu=1+\breve u$, and

$$
L'\nu=2L+\tfrac14L^2+Q, \tag{F1}
$$

$$
\nu X'=cZ+\varepsilon\operatorname{diag}Z,\qquad \nu\boldsymbol\beta'=c\,(A+\Pi_1)\boldsymbol\beta,\qquad D'=\mathbf f_5\mathbf f_5^{\!\top}, \tag{F2}
$$

$$
Q'\nu^2=c^2\,Q(\mathsf S^2)+(1-c^2)\,\mathcal G,\qquad Q(\mathsf S^2)=\lVert Z\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2 . \tag{F3}
$$

*Proof.* The three blocks of $\mathsf S^2$ are $A^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}$, $(A+\Pi_1)\boldsymbol\beta\,\mathbf f_5^{\!\top}$ and $(1+\breve u)\,\mathbf f_5\mathbf f_5^{\!\top}$, so $\nu=1+\breve u$. (F1): $\operatorname{diag}$ preserves the trace of each share, so $\mathsf z(\mathsf S')=\mathsf z(\mathsf S^2)$; Fact 1 of J.5.21 with $M=\mathsf S$ ($\operatorname{Tr}D_M=1$, $\breve s(M)=0$, $\breve u(M)=\breve u$) gives $\mathsf z(\mathsf S^2)-4=(2L+\tfrac14L^2+Q)/\nu$. (F2): $\operatorname{diag}$ sends the cross-sheet block to zero, fixes $\Pi_1$ and $\mathbf f_5\mathbf f_5^{\!\top}$, and preserves the trace of each share, so $(\operatorname{diag}A_{\mathsf S^2})_0=\operatorname{diag}Z$ and the second-share block after $\operatorname{diag}$ is $\nu\,\mathbf f_5\mathbf f_5^{\!\top}$; and $(A^2)_0=2wX+(X^2)_0$. (F3): Fact 2 of J.5.21 with $\rho=\mathsf S^2$ gives $Q(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)=c^2Q(\mathsf S^2)+(1-c^2)\mathcal G$; $Q(\cdot)$ is homogeneous of degree two, so divide by $\nu^2$. These three formulas are (G1)(G2)(G3) of J.5.22 in the case $\breve s=0$. ∎

**Fact 2 (the memory inequality and $\boldsymbol\beta\ne0$; manual derivation).** Let $0<\gamma_2<1$. In this model every $\mathsf S_n$ satisfies

$$
A_{\mathsf S_n}\succeq\frac1c\,\boldsymbol\beta_n\boldsymbol\beta_n^{\!\top},\qquad \breve u_n\le c^2\,\mathsf z_n ,
$$

and every $\boldsymbol\beta_n\ne0$.

*Proof.* Take $\rho=\rho_n/\operatorname{Tr}D_{\rho_n}$: $D_{\rho_0}=\gamma_2\mathbf f_5\mathbf f_5^{\!\top}$, and for $n\ge1$ $D_{\rho_n}$ is a positive multiple of $\mathbf f_5\mathbf f_5^{\!\top}$, so $D_\rho$ has rank one and trace one, and $\mathsf S_n=c\rho+\varepsilon\operatorname{diag}\rho$. Fact 5 of J.5.21 gives $A_{\mathsf S_n}\succeq\tfrac1c B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top}+\tfrac{\varepsilon}{c^2}\operatorname{diag}(B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top})$ and $\breve u_n\le c^2\mathsf z_n$; moreover $B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top}=\boldsymbol\beta_n\boldsymbol\beta_n^{\!\top}$, and $\operatorname{diag}$ maps positive semidefinite matrices to positive semidefinite matrices, so dropping the second term gives the first inequality. $\boldsymbol\beta_0=c\,\mathbf a_0$ with $\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$ and $\lvert\mathbf a_0\rvert^2=\gamma_1/\gamma_2=\mathsf z_0>0$ (as $\gamma_1=1-\gamma_2>0$), so $\boldsymbol\beta_0\ne0$. By (F2), $\boldsymbol\beta_{n+1}=c\,(A_n+\Pi_1)\boldsymbol\beta_n/\nu_n$ with $A_n\succeq0$, so $A_n+\Pi_1$ is invertible and $\boldsymbol\beta_{n+1}\ne0$. ∎

**Fact 3 (the window; manual derivation).** The second condition of item 3 of Result 8 of J.5 says: for $0<c<\sqrt{4/7}$, a share whose weight ratio exceeds $r_Q(c)$ wins against every sequence of eight cells split by share; $r_Q(c)$ is the positive root of $f_Q(r,c^2)$, where $f_Q(r,s)=(12-21s)r^2-(48-30s)r-9s$. Such eight cells are a special case of eight cells split by share. Write $L_Q(c)=r_Q(c)-4$. Then on $0<c<\sqrt{4/7}$: (i) $L_Q(c)>0$, and $L_Q$ is strictly increasing in $c$; (ii) if also $48-138c^2>0$, then $L_Q(c)\le225c^2/(48-138c^2)$.

*Proof.* Write $s=c^2$, $0<s<\tfrac47$, so the leading coefficient $12-21s$ is positive. Expanding directly,

$$
f_Q(4,s)=-225s,\qquad \partial_sf_Q(r,s)=-3(7r-3)(r-1),\qquad f_Q(r,s)=(12-21s)(r-4)^2+(48-138s)(r-4)-225s .
$$

(i) $f_Q(0,s)=-9s<0$ and the leading coefficient is positive, so the positive root is the larger root, $f_Q$ is positive to its right and negative between $0$ and it; $f_Q(4,s)<0$ gives $r_Q>4$. At the positive root $\partial_rf_Q>0$ (the quadratic increases at its larger root) and $\partial_sf_Q<0$ ($r_Q>4>1$), so by the implicit function theorem $dr_Q/ds=-\partial_sf_Q/\partial_rf_Q>0$. (ii) $f_Q(r_Q,s)=0$ and $r_Q-4=L_Q$, that is $(48-138s)L_Q=225s-(12-21s)L_Q^2\le225s$. ∎

$\tfrac9{20}<\sqrt{4/7}$, because $\tfrac{81}{400}<\tfrac47$. For example $L_Q(\tfrac7{20})\approx0.72641$, and the bound of (ii) is $\tfrac{225\cdot0.1225}{31.095}\le0.88640$; $L_Q(\tfrac{21}{50})\approx1.18518$, and the bound of (ii) is $\tfrac{225\cdot0.1764}{23.6568}\le1.67775$; $L_Q(\tfrac9{20})\approx1.45455$. The two segments of $\mathcal U$ use only (i), not (ii).

## Coordinates and identities

This section fixes one beat and assumes $\boldsymbol\beta\ne0$. Write $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$ (so $\breve u=4\breve x^2$ and $\nu=1+4\breve x^2$), $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$, $T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$, $\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$. Further write

$$
m=\tfrac13\,\mathbf e^{\!\top}X\mathbf e,\qquad \tilde X=X-m\,T_{\mathbf e},\qquad \tilde y=\lVert\tilde X\rVert,\qquad \mathbf r=\Pi_{\mathbf e}^\perp X\mathbf e,\qquad R_\perp=\Pi_{\mathbf e}^\perp X\,\Pi_{\mathbf e}^\perp+m\,\Pi_{\mathbf e}^\perp .
$$

$R_\perp$ is a traceless symmetric matrix on the three-dimensional orthogonal complement of $\mathbf e$ in the first share ($\operatorname{Tr}(\Pi_{\mathbf e}^\perp X\Pi_{\mathbf e}^\perp)=\operatorname{Tr}X-\mathbf e^{\!\top}X\mathbf e=-3m$), and

$$
X=m\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp,\qquad \tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2=\lVert X\rVert^2-12m^2 .
$$

The three terms are pairwise orthogonal: $\langle T_{\mathbf e},\mathbf e\mathbf r^{\!\top}\rangle=4\,\mathbf e^{\!\top}\mathbf e\,\mathbf e^{\!\top}\mathbf r-\mathbf e^{\!\top}\mathbf r=0$, $\langle T_{\mathbf e},R_\perp\rangle=4\,\mathbf e^{\!\top}R_\perp\mathbf e-\operatorname{Tr}R_\perp=0$, $\langle\mathbf e\mathbf r^{\!\top},R_\perp\rangle=\mathbf e^{\!\top}R_\perp\mathbf r=0$; and $\lVert T_{\mathbf e}\rVert^2=12$. $\mathbf r$ and $R_\perp$ are exactly the vector and tensor components of Section 6 of J.5.21: there the splitting uses $R=X-\breve xT_{\mathbf e}$, $\breve q=\mathbf e^{\!\top}R\mathbf e=3m-3\breve x$, and $R_\perp=\Pi_{\mathbf e}^\perp R\,\Pi_{\mathbf e}^\perp+\tfrac13\breve q\,\Pi_{\mathbf e}^\perp$ agrees with the formula above. When $\tilde y>0$ write $\theta_\perp=\lVert R_\perp\rVert/\tilde y\in[0,1]$, so $\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$. We also use

$$
\varpi=w+1+3m,\qquad \mathbf p=\varpi\,\mathbf e+\mathbf r,\qquad p=\lvert\mathbf p\rvert,\qquad \zeta=2wm+2m^2+\breve x^2,\qquad d=\tfrac12\lvert\mathbf r\rvert^2-\tfrac14\lVert R_\perp\rVert^2,\qquad \hat\zeta=\zeta+\tfrac13d .
$$

$A\mathbf e=w\mathbf e+X\mathbf e=(w+3m)\mathbf e+\mathbf r$, so $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$; this is the formula of Fact 4 (e) of J.5.22 with $\lambda_1(D)=1$ (there $\varpi=w+\lambda_1(D)+3\breve x+\breve q$, the same as here). If $\varpi>0$, then $p\ge\varpi>0$, and by (F2) $\boldsymbol\beta'=2c\breve x\,\mathbf p/\nu$, so

$$
\mathbf e'=\frac{\mathbf p}{p},\qquad \breve x'=\frac{c\,\breve x\,p}{\nu}. \tag{1}
$$

**Lemma 1 (the decomposition of $Z$; identity, manual derivation, also checked by symbolic computation).** Write $[M]_\perp=\Pi_{\mathbf e}^\perp M\,\Pi_{\mathbf e}^\perp-\tfrac13\operatorname{Tr}(\Pi_{\mathbf e}^\perp M\,\Pi_{\mathbf e}^\perp)\,\Pi_{\mathbf e}^\perp$ and $G_\perp=[\mathbf r\mathbf r^{\!\top}+R_\perp^2]_\perp$. Then

$$
Z=Z_1+(2w-2m)R_\perp+Z_2,\qquad Z_1=\hat\zeta\,T_{\mathbf e}+(2w+2m)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top}),\qquad Z_2=(\tilde X^2)_0-\tfrac13d\,T_{\mathbf e},
$$

and $\langle Z_2,T_{\mathbf e}\rangle=0$, $\lVert Z_2\rVert^2=2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$.

*Proof.* Since $\mathbf e\mathbf e^{\!\top}$ is a projection, $T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$, so $(T_{\mathbf e}^2)_0=2T_{\mathbf e}$; $T_{\mathbf e}$ is $3$ on $\mathbf e$ and $-1$ on the orthogonal complement, so $T_{\mathbf e}(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})T_{\mathbf e}=2(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})$ and $T_{\mathbf e}R_\perp+R_\perp T_{\mathbf e}=-2R_\perp$; also $(\boldsymbol\beta\boldsymbol\beta^{\!\top})_0=4\breve x^2(\mathbf e\mathbf e^{\!\top})_0=\breve x^2T_{\mathbf e}$. Substituting $X=mT_{\mathbf e}+\tilde X$ into $Z=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$ gives $Z=\zeta T_{\mathbf e}+(2w+2m)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(2w-2m)R_\perp+(\tilde X^2)_0$. $\tilde X\mathbf e=\mathbf r$ and $\tilde X\mathbf r=\lvert\mathbf r\rvert^2\mathbf e+R_\perp\mathbf r$, so in blocks with respect to $\mathbf e$ and its orthogonal complement the four blocks of $\tilde X^2$ are $\lvert\mathbf r\rvert^2$, $(R_\perp\mathbf r)^{\!\top}$, $R_\perp\mathbf r$ and $\Pi_{\mathbf e}^\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\Pi_{\mathbf e}^\perp$; $\langle\tilde X^2,T_{\mathbf e}\rangle=4\lvert\mathbf r\rvert^2-\tilde y^2=2\lvert\mathbf r\rvert^2-\lVert R_\perp\rVert^2=4d$, and $\lVert T_{\mathbf e}\rVert^2=12$, so the component of $(\tilde X^2)_0$ along $T_{\mathbf e}$ is $\tfrac13dT_{\mathbf e}$; this gives the decomposition of $Z$ and $\langle Z_2,T_{\mathbf e}\rangle=0$. A traceless symmetric matrix that is a scalar on $\mathbf e$ and a scalar on the orthogonal complement is proportional to $T_{\mathbf e}$; $Z_2$ has this part removed, so its $\mathbf e\mathbf e$ entry is zero, its block on the orthogonal complement is $G_\perp$, and its two off-diagonal blocks are $R_\perp\mathbf r$ and its transpose; this gives $\lVert Z_2\rVert^2$. ∎

**Lemma 2 ($Q$ and $Q(\mathsf S^2)$; identities, manual derivation, also checked by symbolic computation).** Write $F_Q=(2w+2m)^2-\breve x^2$ and $P_m=12(w-1)\breve x^2(3w+1+6m)$. Then

$$
Q=12(m^2-\breve x^2)+\tilde y^2,
$$

$$
\begin{aligned}
Q(\mathsf S^2)={}&F_Q\,Q+P_m-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2 .
\end{aligned}
$$

*Proof.* The first formula: $\lVert X\rVert^2=12m^2+\tilde y^2$ and $3\breve u=12\breve x^2$. The second: by Lemma 1 and the orthogonality relations above, $\langle Z_1,R_\perp\rangle=0$, $\langle Z_1,Z_2\rangle=2(2w+2m)\,\mathbf r^{\!\top}R_\perp\mathbf r$, $\langle R_\perp,Z_2\rangle=\operatorname{Tr}\bigl(R_\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\bigr)=\mathbf r^{\!\top}R_\perp\mathbf r+\operatorname{Tr}R_\perp^3$ and $\lVert Z_1\rVert^2=12\hat\zeta^2+2(2w+2m)^2\lvert\mathbf r\rvert^2$, so

$$
\begin{aligned}
\lVert Z\rVert^2={}&12\hat\zeta^2+2(2w+2m)^2\lvert\mathbf r\rvert^2+(2w-2m)^2\lVert R_\perp\rVert^2+\lVert Z_2\rVert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3 ,
\end{aligned}
$$

while $3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=12\breve x^2(\varpi^2+\lvert\mathbf r\rvert^2)$. Substituting into $Q(\mathsf S^2)$ of (F3) and into the first formula, both sides are polynomials in $w,m,\breve x,\lvert\mathbf r\rvert^2,\lVert R_\perp\rVert^2,\mathbf r^{\!\top}R_\perp\mathbf r,\operatorname{Tr}R_\perp^3,\lVert Z_2\rVert^2$, and they agree term by term. ∎

**Fact 4 (elementary inequalities for traceless symmetric $3\times3$ matrices; manual derivation).** Let $N$ be a traceless symmetric matrix on the three-dimensional orthogonal complement of $\mathbf e$, with eigenvalues $\mu_1,\mu_2,\mu_3$.

- $\lVert N\rVert_{\mathrm{op}}\le\sqrt{2/3}\,\lVert N\rVert$: $\mu_1^2=(\mu_2+\mu_3)^2\le2(\mu_2^2+\mu_3^2)$, that is $3\mu_1^2\le2\lVert N\rVert^2$, and the same holds for every $\mu_i$.
- $\lvert\operatorname{Tr}N^3\rvert\le\lVert N\rVert^3/\sqrt6$: the characteristic polynomial is $t^3-\tfrac12\lVert N\rVert^2t-\det N$ and has three real roots, so its discriminant $4(\tfrac12\lVert N\rVert^2)^3-27(\det N)^2\ge0$, that is $\lvert\det N\rvert\le\lVert N\rVert^3/(3\sqrt6)$; and $\operatorname{Tr}N^3=3\mu_1\mu_2\mu_3=3\det N$.
- $\lVert[N^2]_\perp\rVert=\lVert N\rVert^2/\sqrt6$: for zero trace $\sum\mu_i^4=\tfrac12(\sum\mu_i^2)^2$ (Newton's identities), so $\lVert[N^2]_\perp\rVert^2=\tfrac12\lVert N\rVert^4-\tfrac13\lVert N\rVert^4$.
- For a vector $\mathbf r$ in the orthogonal complement, $\lVert[\mathbf r\mathbf r^{\!\top}]_\perp\rVert^2=\lvert\mathbf r\rvert^4-\tfrac13\lvert\mathbf r\rvert^4$, that is $\lVert[\mathbf r\mathbf r^{\!\top}]_\perp\rVert=\sqrt{2/3}\,\lvert\mathbf r\rvert^2$.

With $N=R_\perp$: $\lvert\mathbf r^{\!\top}R_\perp\mathbf r\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$, $\lvert\operatorname{Tr}R_\perp^3\rvert\le\lVert R_\perp\rVert^3/\sqrt6$, $2\lvert R_\perp\mathbf r\rvert^2\le\tfrac43\lVert R_\perp\rVert^2\lvert\mathbf r\rvert^2$, and $\lVert G_\perp\rVert\le\sqrt{2/3}\,\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2/\sqrt6$. By Lemma 1,

$$
\lVert Z_2\rVert^2\ \le\ y_2^2,\qquad y_2^2=\tfrac43\lVert R_\perp\rVert^2\lvert\mathbf r\rvert^2+\Bigl(\sqrt{2/3}\,\lvert\mathbf r\rvert^2+\tfrac1{\sqrt6}\lVert R_\perp\rVert^2\Bigr)^2,\quad y_2\ge0. \tag{2}
$$

On the last two segments and on the two segments of $\mathcal U$ (the potentials $\mathcal P$ and $\mathcal U$ of Section 5) the terms $\mathbf r^{\!\top}R_\perp\mathbf r$, $\operatorname{Tr}R_\perp^3$ and $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$ are not bounded separately by their worst cases; they are treated together in the eigenbasis of $R_\perp$. Write $\mathcal K$ for the sum of the terms after $F_QQ+P_m$ on the right of the second formula of Lemma 2, that is

$$
\mathcal K=Q(\mathsf S^2)-F_QQ-P_m .
$$

**Lemma 2′ (the vertex formula for $\mathcal K$; an identity and the lower bound it implies, manual derivation, also checked by symbolic computation).** Let $\mu_1,\mu_2,\mu_3$ be the eigenvalues of $R_\perp$, with pairwise orthogonal unit eigenvectors $\mathbf q_1,\mathbf q_2,\mathbf q_3$ in the orthogonal complement of $\mathbf e$. For real $\mu$ write

$$
\mathcal K_{\mathrm v}(\mu)=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+\lvert\mathbf r\rvert^2\bigl((12w+4m)\mu+4\mu^2\bigr)+(4w-4m)\operatorname{Tr}R_\perp^3+\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2 .
$$

Then

$$
\lvert\mathbf r\rvert^2\,\mathcal K=\sum_{i=1}^3\bigl(\mathbf q_i^{\!\top}\mathbf r\bigr)^2\,\mathcal K_{\mathrm v}(\mu_i),
$$

and $\mathcal K\ge\underline{\mathcal K}$, where

$$
\begin{aligned}
\underline{\mathcal K}=\min_{\hat\mu\in[-1,1]}\Bigl\{&-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+\lvert\mathbf r\rvert^2\Bigl((12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu+\tfrac83\lVert R_\perp\rVert^2\hat\mu^2\Bigr)\\
&+(4w-4m)\frac{\lVert R_\perp\rVert^3(4\hat\mu^3-3\hat\mu)}{\sqrt6}+\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2\Bigr\}.
\end{aligned}
$$

*Proof.* First the identity. By Lemma 2, $\mathcal K=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$. Write $\alpha_i=\mathbf q_i^{\!\top}\mathbf r$. Since $\mathbf r$ lies in the orthogonal complement of $\mathbf e$, $\mathbf r=\sum_i\alpha_i\mathbf q_i$, $\lvert\mathbf r\rvert^2=\sum_i\alpha_i^2$, $\mathbf r^{\!\top}R_\perp\mathbf r=\sum_i\mu_i\alpha_i^2$ and $\lvert R_\perp\mathbf r\rvert^2=\sum_i\mu_i^2\alpha_i^2$. Hence $\sum_i\alpha_i^2\mathcal K_{\mathrm v}(\mu_i)$ equals $\lvert\mathbf r\rvert^2$ times the four terms of $\mathcal K_{\mathrm v}$ that do not contain $\mu$, plus $\lvert\mathbf r\rvert^2\bigl((12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+4\lvert R_\perp\mathbf r\rvert^2\bigr)$. Comparing with $\lvert\mathbf r\rvert^2\mathcal K$, it remains to show $\tfrac43d^2+\lVert G_\perp\rVert^2=2\lvert R_\perp\mathbf r\rvert^2+\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2$. The matrix $\Pi_{\mathbf e}^\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\Pi_{\mathbf e}^\perp=\mathbf r\mathbf r^{\!\top}+R_\perp^2$ has trace $\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$ and squared norm $\lvert\mathbf r\rvert^4+2\lvert R_\perp\mathbf r\rvert^2+\lVert R_\perp^2\rVert^2$, and $\lVert R_\perp^2\rVert^2=\sum_i\mu_i^4=\tfrac12\lVert R_\perp\rVert^4$ (the Newton identity in the third item of Fact 4). On the three-dimensional orthogonal complement, removing the trace part lowers the squared norm by one third of the squared trace, so $\lVert G_\perp\rVert^2=\lvert\mathbf r\rvert^4+2\lvert R_\perp\mathbf r\rvert^2+\tfrac12\lVert R_\perp\rVert^4-\tfrac13\bigl(\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2\bigr)^2=2\lvert R_\perp\mathbf r\rvert^2+\tfrac23\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2$. Moreover $d=\tfrac12\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)$, so $\tfrac43d^2=\tfrac13\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2$; adding the two gives the claim.

Next the lower bound. If $\mathbf r\ne0$, $\mathcal K$ is the average of the $\mathcal K_{\mathrm v}(\mu_i)$ with weights $\alpha_i^2/\lvert\mathbf r\rvert^2$, so it is at least the smallest of them. If $\mathbf r=0$, by Lemma 2 and the identity above, $\mathcal K=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac14\lVert R_\perp\rVert^4=\mathcal K_{\mathrm v}(\mu_1)$. So always $\mathcal K\ge\min_i\mathcal K_{\mathrm v}(\mu_i)$. Fix $i$. By the first item of Fact 4, $\lvert\mu_i\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert$, so one can write $\mu_i=\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu_i$ with $\hat\mu_i\in[-1,1]$ (take $\hat\mu_i=0$ when $R_\perp=0$), and then $4\mu_i^2=\tfrac83\lVert R_\perp\rVert^2\hat\mu_i^2$. $\mu_i$ is a root of the characteristic polynomial $t^3-\tfrac12\lVert R_\perp\rVert^2t-\det R_\perp$, and $\operatorname{Tr}R_\perp^3=3\det R_\perp$ (the second item of Fact 4), so $\operatorname{Tr}R_\perp^3=3\mu_i^3-\tfrac32\lVert R_\perp\rVert^2\mu_i=\lVert R_\perp\rVert^3(4\hat\mu_i^3-3\hat\mu_i)/\sqrt6$. After substitution, $\mathcal K_{\mathrm v}(\mu_i)$ is the value of the braces at $\hat\mu=\hat\mu_i$, which is at least $\underline{\mathcal K}$. ∎

Compared with step 3 of Lemma 4 in Section 5, $\underline{\mathcal K}$ neither drops $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$ nor bounds $\mathbf r^{\!\top}R_\perp\mathbf r$ and $\operatorname{Tr}R_\perp^3$ separately by their worst cases; it needs neither $12w+4m>0$ nor $w-m\ge0$.

**Lemma W (constraints given by the memory inequality in the eigenbasis; manual derivation).** Let $\mathsf S$ satisfy the memory inequality $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ of Fact 2, with $\boldsymbol\beta\ne0$. Write $a_{\mathrm M}=w+3m-4\breve x^2/c$, and let $\mu_i,\mathbf q_i$ and $\alpha_i=\mathbf q_i^{\!\top}\mathbf r$ be as in Lemma 2′. Then

- $w-m+\mu_i\ge0$ ($i=1,2,3$), and in particular $w-m\ge0$;
- (W5) $\lVert R_\perp\rVert\le\sqrt6\,(w-m)$;
- if $w-m+\mu_i=0$, then $\alpha_i=0$; and $\sum_{i:\,\alpha_i\ne0}\alpha_i^2/(w-m+\mu_i)\le a_{\mathrm M}$;
- (M) $\lvert\mathbf r\rvert^2\le a_{\mathrm M}\bigl(w-m+\sqrt{2/3}\,\lVert R_\perp\rVert\bigr)$.

*Proof.* $\boldsymbol\beta\boldsymbol\beta^{\!\top}=4\breve x^2\mathbf e\mathbf e^{\!\top}$, so $A-\tfrac{4\breve x^2}c\,\mathbf e\mathbf e^{\!\top}\succeq0$. Write this matrix in the orthonormal basis $\mathbf e,\mathbf q_1,\mathbf q_2,\mathbf q_3$ of the first share: by $A=w\Pi_1+X$ and the decomposition of $X$ at the beginning of this section ($T_{\mathbf e}$ is $3$ on $\mathbf e$ and $-1$ on the orthogonal complement), its $\mathbf e\mathbf e$ entry is $a_{\mathrm M}$, its entries between $\mathbf e$ and $\mathbf q_i$ are $\mathbf e^{\!\top}X\mathbf q_i=\alpha_i$, and its block on $\mathbf q_1,\mathbf q_2,\mathbf q_3$ is diagonal with diagonal entries $w-m+\mu_i$. The diagonal entries of a positive semidefinite matrix are nonnegative; this gives $a_{\mathrm M}\ge0$ and the first item; the three $\mu_i$ sum to zero, and adding the three inequalities gives $w-m\ge0$. (W5): if $R_\perp=0$, it follows directly from the first item. Let $R_\perp\ne0$ and, as in the proof of Lemma 2′, write $\mu_i=\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu_i$; then $\hat\mu_i\le1$, $\sum_i\hat\mu_i=0$ and $\sum_i\hat\mu_i^2=\tfrac32$, so $\sum_i(\hat\mu_i-1)(\hat\mu_i+\tfrac12)=0$; if all three $\hat\mu_i$ were greater than $-\tfrac12$, every term would be at most zero, and the zero sum would force all three to equal $1$, contradicting $\sum_i\hat\mu_i=0$. So the smallest $\hat\mu_i$ is at most $-\tfrac12$, that is, the smallest $\mu_i$ is at most $-\lVert R_\perp\rVert/\sqrt6$, and the first item gives (W5). The third item: in a positive semidefinite matrix a row whose diagonal entry is zero vanishes, so $\alpha_i=0$ when $w-m+\mu_i=0$; after deleting these rows and columns the remaining diagonal block on the $\mathbf q_i$ is positive definite, and the nonnegativity of the Schur complement is the stated inequality. (M): by the first item of Fact 4, $\mu_i\le\sqrt{2/3}\,\lVert R_\perp\rVert$, so the sum in the third item is at least $\lvert\mathbf r\rvert^2/(w-m+\sqrt{2/3}\,\lVert R_\perp\rVert)$; when the denominator is zero, $R_\perp=0$ and $w=m$, so by the third item every $\alpha_i=0$ and $\mathbf r=0$. ∎

**Corollary (the admissible range of $\hat\mu_i$; manual derivation).** Under the hypotheses of Lemma W let $R_\perp\ne0$, and write $u_{\mathrm{lo}}=-(w-m)/(\sqrt{2/3}\,\lVert R_\perp\rVert)$; by the first item of Lemma W every $\hat\mu_i\ge u_{\mathrm{lo}}$, and by (W5) $u_{\mathrm{lo}}\le-\tfrac12$. For $-1<u_{\mathrm{lo}}\le-\tfrac12$ write

$$
\mathcal M=[u_{\mathrm{lo}},u_-]\cup[u_+,1],\qquad u_\mp=\tfrac12\bigl(-u_{\mathrm{lo}}\mp\sqrt3\,\sqrt{1-u_{\mathrm{lo}}^2}\bigr);
$$

for $u_{\mathrm{lo}}\le-1$ the admissible set is $\mathcal M=[-1,1]$. Then $\mathcal M$ is exactly the set of numbers $s$ with the following property: on the orthogonal complement of $\mathbf e$ in the first share there is a traceless symmetric matrix of norm $\lVert R_\perp\rVert$ whose three normalised eigenvalues (the eigenvalues divided by $\sqrt{2/3}\,\lVert R_\perp\rVert$) are all at least $u_{\mathrm{lo}}$, and $s$ is one of them. In particular every $\hat\mu_i\in\mathcal M$.

*Proof.* Three normalised eigenvalues sum to zero and have square sum $\tfrac32$, so given one of them, $s\in[-1,1]$, the other two are determined by $s$ and equal $\tfrac12\bigl(-s\pm\sqrt3\sqrt{1-s^2}\bigr)$; writing $s=\cos\phi$ with $\phi\in[0,\pi]$ (this angle $\phi$ is unrelated to $\varphi$ of region 1 in Section 4), they are $\cos(\phi\pm\tfrac{2\pi}3)$, and the smaller one is $\cos(\phi+\tfrac{2\pi}3)$. Conversely every $s\in[-1,1]$ occurs in this way (take these three numbers as eigenvalues). Normalised eigenvalues are all at least $-1$, so for $u_{\mathrm{lo}}\le-1$ the condition always holds. Let $-1<u_{\mathrm{lo}}\le-\tfrac12$. $\phi+\tfrac{2\pi}3\in[\tfrac{2\pi}3,\tfrac{5\pi}3]$, and on this interval the cosine first decreases and then increases, so $\cos(\phi+\tfrac{2\pi}3)\ge u_{\mathrm{lo}}$ if and only if $\phi\le\arccos u_{\mathrm{lo}}-\tfrac{2\pi}3$ or $\phi\ge\tfrac{4\pi}3-\arccos u_{\mathrm{lo}}$, that is $s\ge u_+$ or $s\le u_-$ (expand $\cos(\arccos u_{\mathrm{lo}}-\tfrac{2\pi}3)$ and $\cos(\tfrac{4\pi}3-\arccos u_{\mathrm{lo}})$). Add $s\ge u_{\mathrm{lo}}$; and $u_--u_{\mathrm{lo}}=-\tfrac32u_{\mathrm{lo}}-\tfrac{\sqrt3}2\sqrt{1-u_{\mathrm{lo}}^2}\ge0$, because $u_{\mathrm{lo}}^2\ge\tfrac14$ implies $\tfrac94u_{\mathrm{lo}}^2\ge\tfrac34(1-u_{\mathrm{lo}}^2)$. So the set is $\mathcal M$. ∎

So in the lower bound of Lemma 2′ the minimum of the braces may be taken over $\mathcal M$ only (over $[-1,1]$ when $R_\perp=0$, where the braces do not depend on $\hat\mu$); writing $\underline{\mathcal K}_W$ for this minimum, $\mathcal K\ge\min_i\mathcal K_{\mathrm v}(\mu_i)\ge\underline{\mathcal K}_W\ge\underline{\mathcal K}$. Lemma W, its corollary and $\underline{\mathcal K}_W$ are used only on the two segments of $\mathcal U$ (Section 5); by Fact 2, every beat of a trajectory satisfies the hypotheses of Lemma W.

## The next $\tilde y'$

Let $\varpi>0$, with $\mathbf e'$ given by (1). For a traceless symmetric matrix $N$ on the first share write $\mathrm{pr}'N=N-\tfrac1{12}\langle N,T_{\mathbf e'}\rangle T_{\mathbf e'}$; it is the orthogonal projection removing the direction $T_{\mathbf e'}$ ($\lVert T_{\mathbf e'}\rVert^2=12$). The coordinates of the next beat are fixed by $\mathbf e'$, and $\langle X',T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}X'\mathbf e'=12m'$, so $\tilde X'=\mathrm{pr}'X'$ and $\tilde y'=\lVert\mathrm{pr}'X'\rVert$. $\operatorname{diag}$ preserves the trace, so $\operatorname{diag}Z$ is traceless; an orthogonal projection does not increase the norm. By (F2) and the triangle inequality,

$$
\nu\,\tilde y'\ \le\ c\,y_Z+\varepsilon\sqrt{\mathcal G},\qquad y_Z=\lVert\mathrm{pr}'Z\rVert . \tag{3}
$$

**Lemma 3 (a bound on $y_Z$; the component formulas are identities, manual derivation, also checked by symbolic computation).** Let $\varpi>0$ and $w-m\ge0$. Write

$$
j_0=\frac{3\hat\zeta\varpi^2+2(2w+2m)\varpi\lvert\mathbf r\rvert^2-\hat\zeta\lvert\mathbf r\rvert^2}{p^2},\qquad j_1=\frac{\lvert\mathbf r\rvert\bigl[(2w+2m)(\varpi^2-\lvert\mathbf r\rvert^2)-4\hat\zeta\varpi\bigr]}{p^2},\qquad j_2=\frac{\lvert\mathbf r\rvert^2\bigl(4\hat\zeta-2\varpi(2w+2m)\bigr)}{p^2}.
$$

Then $j_0=\mathbf e'^{\!\top}Z_1\mathbf e'$, $\lVert\mathrm{pr}'Z_1\rVert^2=2j_1^2+\tfrac23j_2^2$, and

$$
y_Z\ \le\ y_1+y_2,\qquad y_1^2=2j_1^2+\tfrac23j_2^2+(2w-2m)^2\lVert R_\perp\rVert^2+\tfrac83(2w-2m)\sqrt{2/3}\,\frac{\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\lvert j_0\rvert}{p^2},\quad y_1\ge0 .
$$

*Proof.* If $\mathbf r=0$, then $\mathbf e'=\mathbf e$, $Z_1=\hat\zeta T_{\mathbf e}$, $\mathrm{pr}'Z_1=0$, $j_0=3\hat\zeta$ and $j_1=j_2=0$. Let $\mathbf r\ne0$ and $\hat{\mathbf r}=\mathbf r/\lvert\mathbf r\rvert$. On the plane spanned by $\mathbf e,\hat{\mathbf r}$, $Z_1$ is $\begin{pmatrix}3\hat\zeta&(2w+2m)\lvert\mathbf r\rvert\\ (2w+2m)\lvert\mathbf r\rvert&-\hat\zeta\end{pmatrix}$, and on the two-dimensional orthogonal complement of the plane it is $-\hat\zeta$ times the identity. Changing to $\mathbf e'=(\varpi\mathbf e+\lvert\mathbf r\rvert\hat{\mathbf r})/p$ and $\mathbf e'_\perp=(-\lvert\mathbf r\rvert\mathbf e+\varpi\hat{\mathbf r})/p$ on the plane, direct multiplication gives $\mathbf e'^{\!\top}Z_1\mathbf e'=j_0$, $\mathbf e'^{\!\top}_\perp Z_1\mathbf e'=j_1$ and $\mathbf e'^{\!\top}_\perp Z_1\mathbf e'_\perp=2\hat\zeta-j_0$ ($Z_1$ is traceless, so the two diagonal entries on the plane add up to $2\hat\zeta$). $\mathrm{pr}'Z_1=Z_1-\tfrac13j_0T_{\mathbf e'}$ is $\begin{pmatrix}0&j_1\\j_1&2\hat\zeta-\tfrac23j_0\end{pmatrix}$ on $\mathbf e',\mathbf e'_\perp$ and $(\tfrac13j_0-\hat\zeta)$ times the identity on the two-dimensional complement, so $\lVert\mathrm{pr}'Z_1\rVert^2=2j_1^2+6(\hat\zeta-\tfrac13j_0)^2$; and $3\hat\zeta-j_0=j_2$, which gives $2j_1^2+\tfrac23j_2^2$. By Lemma 1 and the triangle inequality, $y_Z\le\lVert\mathrm{pr}'(Z_1+(2w-2m)R_\perp)\rVert+\lVert\mathrm{pr}'Z_2\rVert$, and the second term is at most $\lVert Z_2\rVert\le y_2$. Expand the square of the first term:

- $\lVert\mathrm{pr}'R_\perp\rVert\le\lVert R_\perp\rVert$;
- the cross term: $\mathrm{pr}'$ is an orthogonal projection, $\langle Z_1,R_\perp\rangle=0$, $\langle R_\perp,T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}R_\perp\mathbf e'$ and $\langle Z_1,T_{\mathbf e'}\rangle=4j_0$, so $\langle\mathrm{pr}'Z_1,\mathrm{pr}'R_\perp\rangle=-\tfrac43j_0\,\mathbf e'^{\!\top}R_\perp\mathbf e'$;
- $R_\perp\mathbf e=0$, so $\mathbf e'^{\!\top}R_\perp\mathbf e'=\mathbf r^{\!\top}R_\perp\mathbf r/p^2$, whose absolute value is at most $\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2/p^2$ by Fact 4;
- the cross term is multiplied by $2(2w-2m)\ge0$, so it may be replaced by the upper bound of its absolute value.

Together this is $y_1^2$. For $w=m$ the coefficients of the cross term and of $(2w-2m)^2\lVert R_\perp\rVert^2$ are both zero, and the conclusion still holds. ∎

## The potential and a scalar lower bound for one beat

The first five segments ($c\le\tfrac7{20}$) use the following potential $\mathcal V$. Take constants $b\ge\tfrac12$, $k>0$, $g>1$ (given by the table of Section 7 according to the segment containing $c$), and set

$$
\mathcal V=L+bQ-kc^2\,\breve x\,\tilde y^2,\qquad E=\nu\,\mathcal V'-g\nu\,\mathcal V .
$$

$\nu>0$, so $\mathcal V'\ge g\mathcal V$ if and only if $E\ge0$. Further write

$$
a_{\mathcal G}=b(1-c^2)\nu,\qquad a_Y=kc^3\breve x\,p,\qquad \mathrm{den}=a_{\mathcal G}-a_Y\varepsilon^2,\qquad C_Q=1-g\nu b+\frac{bc^2F_Q}{\nu},\qquad y_+=y_1+y_2,\qquad \mathrm{Cre}=\frac{a_Ya_{\mathcal G}\,c^2y_+^2}{\mathrm{den}\,\nu^2},
$$

$$
\begin{aligned}
\mathcal R={}&\frac{bc^2}{\nu}\Bigl[-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\\
&\qquad-(4w-4m)\frac{\lVert R_\perp\rVert^3}{\sqrt6}+\tfrac43d^2\Bigr]+g\nu kc^2\,\breve x\,\tilde y^2-\mathrm{Cre}.
\end{aligned}
$$

**Lemma 4 (a scalar lower bound for one beat; manual derivation, using only Facts 1 and 4 and Lemmas 1 to 3).** Let $L\ge0$, $w-m\ge0$, $w+3m\ge0$ and $\mathrm{den}>0$. Then

$$
E\ \ge\ E_-,\qquad E_-=L\bigl(2-g\nu+\tfrac14L\bigr)+C_Q\,Q+\frac{bc^2P_m}{\nu}+\mathcal R .
$$

*Proof.* From $L\ge0$, $w=1+\tfrac14L\ge1$; from $w+3m\ge0$, $\varpi=w+1+3m\ge1>0$, so (1), (3) and Lemma 3 apply; and $12w+4m=\tfrac43(w+3m)+\tfrac{32}3w>0$. There are four steps.

1. *Substitute the exact one-beat formulas.* By (F1)(F3), $\nu L'=2L+\tfrac14L^2+Q$ and $b\nu Q'=bc^2Q(\mathsf S^2)/\nu+b(1-c^2)\mathcal G/\nu$. By (1), $kc^2\nu\,\breve x'\tilde y'^2=kc^3\breve xp\,\tilde y'^2=a_Y\tilde y'^2$; by (3), $\nu^2\tilde y'^2\le(cy_Z+\varepsilon\sqrt{\mathcal G})^2$. Also $b(1-c^2)\mathcal G/\nu=a_{\mathcal G}\mathcal G/\nu^2$. So

$$
E\ \ge\ 2L+\tfrac14L^2+Q+\frac{bc^2Q(\mathsf S^2)}{\nu}+\frac{a_{\mathcal G}\mathcal G-a_Y\bigl(cy_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}-g\nu\bigl(L+bQ-kc^2\breve x\tilde y^2\bigr).
$$

2. *Minimise over $\sqrt{\mathcal G}$.* Write $G=\sqrt{\mathcal G}\ge0$. $a_{\mathcal G}G^2-a_Y(cy_Z+\varepsilon G)^2=\mathrm{den}\,G^2-2a_Ycy_Z\varepsilon\,G-a_Yc^2y_Z^2$; since $\mathrm{den}>0$ it attains its minimum at $G=a_Ycy_Z\varepsilon/\mathrm{den}$, with value

$$
-a_Yc^2y_Z^2-\frac{(a_Ycy_Z\varepsilon)^2}{\mathrm{den}}=-\frac{a_Yc^2y_Z^2\,(\mathrm{den}+a_Y\varepsilon^2)}{\mathrm{den}}=-\frac{a_Ya_{\mathcal G}\,c^2y_Z^2}{\mathrm{den}} .
$$

   $a_Y\ge0$, $a_{\mathcal G}>0$, and $0\le y_Z\le y_+$ by Lemma 3, so after division by $\nu^2$ this term is at least $-\mathrm{Cre}$.

3. *Expand $Q(\mathsf S^2)$.* Substitute Lemma 2 into $bc^2Q(\mathsf S^2)/\nu$ ($bc^2/\nu>0$): drop the nonnegative $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$; by Fact 4 and $12w+4m>0$, $(12w+4m)\mathbf r^{\!\top}R_\perp\mathbf r\ge-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$; by Fact 4 and $w-m\ge0$, $(4w-4m)\operatorname{Tr}R_\perp^3\ge-(4w-4m)\lVert R_\perp\rVert^3/\sqrt6$, and for $w=m$ the coefficient of this term is zero.
4. *Collect terms.* The terms in $L$: $2L+\tfrac14L^2-g\nu L=L(2-g\nu+\tfrac14L)$. The terms in $Q$: $Q-g\nu bQ+bc^2F_QQ/\nu=C_QQ$. The storage term: $+g\nu kc^2\breve x\tilde y^2$. All other terms together are $bc^2P_m/\nu+\mathcal R$. ∎

$P_m\ge0$: $w-1=\tfrac14L\ge0$ and $3w+1+6m=(w+1)+2(w+3m)\ge w+1>0$.

**The potential on the last two segments.** Numerically (`NUM`), potentials of the type $\mathcal V$ (constant $b$, a single storage term $kc^2\breve x\tilde y^2$) together with the bound of Lemma 4 reach only about $c\approx0.37$ to $0.38$, where three constraints tighten at once: $b$ has to grow with $c$, while for $g$ close to $1$ the condition $C_Q\ge0$ puts an upper limit on $b$, and the margin of $C_Q$ tends to zero; in region 2 of Section 6 (with $\tilde y$ much larger than $\breve x$ and $\theta_\perp\approx0.77$) the loss from the cubic term $(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$ outweighs $C_QQ$; the start condition (A3) puts an upper limit on $k$, about $32$ at $c=0.38$, and for large $\breve x$ the terms $\mathrm{Cre}$ and $\mathrm{den}$ also require $k$ not too large, while the margin of region 1 shrinks as $k$ decreases. So the two segments with $\tfrac7{20}\le c\le\tfrac{21}{50}$ use instead the potential $\mathcal P$ below, which differs from $\mathcal V$ in three ways. First, the cubic terms use $\underline{\mathcal K}$ of Lemma 2′ instead of separate worst cases. Second, the coefficient $b$ of $Q$ varies with $(w-1,\breve x)$. Third, clipping: when $Q$ is large, $bQ$ credits $Q$ with more than the $Q/\nu$ that the next $L'$ can pay out (by (F1)), and this is where the upper limit on $b$ from $C_Q\ge0$ comes from; so the part of $Q$ above $\breve x^2$ is credited with a smaller constant coefficient $b_{\mathrm B}$ instead. The storage term is also capped at $\tilde y=\ell\breve x$, so that the storage term of the next beat has a second upper bound that does not depend on $\tilde y'$ ($\mathrm{Cap}$ below).

Take a constant $b_{\mathrm B}>0$ and a function $b$ of $(w-1,\breve x)$ (given by the table of Section 7; on the rectangle $\mathcal D$ defined in Section 6, $b>b_{\mathrm B}$ and $b>\tfrac12$); the constants $k>0$, $g>1$ and $\ell$ (with $\ell^2\ge12$) are also given in Section 7. Set

$$
\mathrm{st}=kc^2\,\breve x\min\bigl(\tilde y^2,\ell^2\breve x^2\bigr),\qquad \mathcal P_{\mathrm A}=L+bQ-\mathrm{st},\qquad \mathcal P_{\mathrm B}=L+b_{\mathrm B}Q+(b-b_{\mathrm B})\breve x^2-\mathrm{st},\qquad \mathcal P=\min(\mathcal P_{\mathrm A},\mathcal P_{\mathrm B}).
$$

The next beat has $b'=b(w'-1,\breve x')$, and $\mathrm{st}',\mathcal P'_{\mathrm A},\mathcal P'_{\mathrm B},\mathcal P'$ are defined in the same way from the quantities of the next beat. For the two lines $\star\in\{\mathrm A,\mathrm B\}$ write $b'_{\mathrm A}=b'$ and $b'_{\mathrm B}=b_{\mathrm B}$, so that the two lines can be written together as

$$
\mathcal P'_\star=L'+b'_\star Q'+(b'-b'_\star)\breve x'^2-\mathrm{st}' .
$$

**Fact 5 (combining the two potentials; manual derivation, also checked by symbolic computation).**

- (i) $\mathcal P_{\mathrm B}-\mathcal P_{\mathrm A}=(b-b_{\mathrm B})(\breve x^2-Q)$. So when $b>b_{\mathrm B}$, $\mathcal P=\mathcal P_{\mathrm A}$ where $Q\le\breve x^2$ and $\mathcal P=\mathcal P_{\mathrm B}$ where $Q\ge\breve x^2$.
- (ii) For $\chi\in[0,1]$ write $b_\chi=\chi b+(1-\chi)b_{\mathrm B}$ and $\mathcal P_\chi=L+b_\chi Q+(b-b_\chi)\breve x^2-\mathrm{st}$ (the subscript $\chi$ is the mixing coefficient; in $b_0,b_n,\mathcal P_0,\mathcal P_n$ of Sections 7 and 8 the subscript counts beats). Then $\mathcal P_\chi=\chi\mathcal P_{\mathrm A}+(1-\chi)\mathcal P_{\mathrm B}\ge\mathcal P$.
- (iii) Let $\mathcal P>0$. For $\chi\in[0,1]$ and $\varkappa\ge0$ write $E_\star=\nu\,\mathcal P'_\star-(g\nu+\varkappa)\,\mathcal P_\chi$. If for each line $\star$ there is a choice of $\chi\in[0,1]$ and $\varkappa\ge0$ with $E_\star\ge0$, then $\mathcal P'\ge g\,\mathcal P$.

*Proof.* (i) and (ii) by direct expansion. (iii): $\mathcal P_\chi\ge\mathcal P>0$ and $\varkappa\ge0$, so $\nu\mathcal P'_\star\ge(g\nu+\varkappa)\mathcal P_\chi\ge g\nu\,\mathcal P_\chi\ge g\nu\,\mathcal P$; dividing by $\nu>0$ gives $\mathcal P'_\star\ge g\mathcal P$. This holds for both lines, so $\mathcal P'=\min(\mathcal P'_{\mathrm A},\mathcal P'_{\mathrm B})\ge g\mathcal P$. ∎

(i) only says which line $\mathcal P$ takes on which side; the argument below does not use it. The $\chi,\varkappa$ in (iii) may be chosen separately for each point and each line; the certificate of Section 7 chooses them per box and per line. For each line write

$$
a_{\mathcal G\star}=b'_\star(1-c^2)\nu,\qquad \mathrm{den}_\star=a_{\mathcal G\star}-a_Y\varepsilon^2,\qquad \mathrm{Cre}_\star=\frac{a_Ya_{\mathcal G\star}\,c^2y_+^2}{\mathrm{den}_\star\,\nu^2},\qquad \mathrm{Cap}=\frac{k\ell^2c^5\,\breve x^3p^3}{\nu^2},
$$

$$
\mathrm{AL}_\star=2+\tfrac14L-g\nu+\frac{3b'_\star c^2\breve x^2(3w+1+6m)}{\nu},\qquad C_\star=1-g\nu b+\frac{b'_\star c^2F_Q}{\nu},\qquad \mathrm{dam}_\star=\frac{b'_\star c^2\,\underline{\mathcal K}}{\nu}-\min(\mathrm{Cre}_\star,\mathrm{Cap}),\qquad \mathrm{ext}_\star=\nu(b'-b'_\star)\breve x'^2,
$$

where $a_Y=kc^3\breve x\,p$ and $y_+=y_1+y_2$ are as in Lemma 4, and $\mathrm{Cre}_\star=+\infty$ when $\mathrm{den}_\star\le0$. $\mathrm{ext}_{\mathrm A}=0$; when $b'=b$, $C_{\mathrm A}$ is the $C_Q$ of Lemma 4.

**Lemma 4′ (a scalar lower bound for each line; manual derivation, using only Facts 1 and 4, Lemmas 1 to 3 and Lemma 2′).** Let $w-m\ge0$, $w+3m\ge0$ and $b'_\star>0$, let $\chi,\varkappa$ be real numbers, and let $E_\star=\nu\,\mathcal P'_\star-(g\nu+\varkappa)\,\mathcal P_\chi$. Then

$$
E_\star\ \ge\ L(\mathrm{AL}_\star-\varkappa)+Q\Bigl(1+\frac{b'_\star c^2F_Q}{\nu}-(g\nu+\varkappa)b_\chi\Bigr)-(g\nu+\varkappa)(b-b_\chi)\breve x^2+(g\nu+\varkappa)\,\mathrm{st}+\mathrm{dam}_\star+\mathrm{ext}_\star . \tag{4}
$$

If moreover $Q<0$, $\mathcal P>0$ and $b>0$, take $\chi=1$ and $\varkappa=0$ and write $C_\star^+=\max(C_\star,0)$; then

$$
E_\star\ \ge\ L\Bigl(\mathrm{AL}_\star-\frac{C_\star^+}{b}\Bigr)+\mathrm{st}\Bigl(g\nu+\frac{C_\star^+}{b}\Bigr)+\mathrm{dam}_\star+\mathrm{ext}_\star . \tag{5}
$$

*Proof.* From $w+3m\ge0$, $\varpi=w+1+3m\ge1>0$, so (1), (3) and Lemma 3 apply. There are four steps.

1. *Substitute the exact one-beat formulas.* By (F1)(F3) and the definition of $\mathcal K$, $\nu L'=2L+\tfrac14L^2+Q$ and $\nu b'_\star Q'=b'_\star c^2(F_QQ+P_m+\mathcal K)/\nu+a_{\mathcal G\star}\mathcal G/\nu^2$, while $\nu(b'-b'_\star)\breve x'^2=\mathrm{ext}_\star$. $P_m=3L\breve x^2(3w+1+6m)$, so $2L+\tfrac14L^2+b'_\star c^2P_m/\nu=L(\mathrm{AL}_\star+g\nu)$.
2. *The storage term.* $\mathrm{st}'\le kc^2\breve x'\tilde y'^2$ and $\mathrm{st}'\le kc^2\ell^2\breve x'^3$. By (1), $\nu kc^2\breve x'\tilde y'^2=a_Y\tilde y'^2$ and $\nu kc^2\ell^2\breve x'^3=\mathrm{Cap}$. With the first inequality, as in step 2 of Lemma 4 (with $b$ replaced by $b'_\star$, $a_{\mathcal G}$ by $a_{\mathcal G\star}$ and $\mathrm{den}$ by $\mathrm{den}_\star$), $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{Cre}_\star$ when $\mathrm{den}_\star>0$. With the second inequality, dropping $a_{\mathcal G\star}\mathcal G/\nu^2$ (which is nonnegative because $b'_\star>0$) gives $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{Cap}$. So always $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\min(\mathrm{Cre}_\star,\mathrm{Cap})$.
3. *The lower bound for $\mathcal K$.* $b'_\star c^2/\nu>0$, so by Lemma 2′ $b'_\star c^2\mathcal K/\nu\ge b'_\star c^2\underline{\mathcal K}/\nu$.
4. *Collect terms.* Together, $\nu\mathcal P'_\star\ge L(\mathrm{AL}_\star+g\nu)+Q\bigl(1+b'_\star c^2F_Q/\nu\bigr)+\mathrm{dam}_\star+\mathrm{ext}_\star$; subtracting $(g\nu+\varkappa)\mathcal P_\chi=(g\nu+\varkappa)\bigl(L+b_\chi Q+(b-b_\chi)\breve x^2-\mathrm{st}\bigr)$ gives (4). For $\chi=1$ and $\varkappa=0$, $b_\chi=b$ and (4) becomes $E_\star\ge L\,\mathrm{AL}_\star+C_\star Q+g\nu\,\mathrm{st}+\mathrm{dam}_\star+\mathrm{ext}_\star$. Since $Q<0$ and $C_\star^+\ge C_\star$, $C_\star Q\ge C_\star^+Q$; $\mathcal P>0$ implies $\mathcal P_{\mathrm A}>0$, that is $bQ>-L+\mathrm{st}$, and $C_\star^+\ge0$, $b>0$, so $C_\star^+Q\ge C_\star^+(-L+\mathrm{st})/b$. Substituting gives (5). ∎

Compared with Lemma 4, Lemma 4′ requires neither $L\ge0$ nor $\mathrm{den}_\star>0$ (when $\mathrm{den}_\star\le0$ only $\mathrm{Cap}$ is used), nor any sign of $C_\star$ or $\mathrm{AL}_\star$: these quantities enter (4)(5) with their signs. When $C_\star<0$, (5) is weaker than (4) at $\chi=1$, $\varkappa=0$: it drops $C_\star Q>0$.

**The potential of the two segments of $\mathcal U$.** Numerically (`NUM`), what blocks going further with $\mathcal P$ is the condition $C_{\mathrm B}\ge0$ of line B at points with $\tilde y=0$, that is $1+b_{\mathrm B}c^2F_Q/\nu\ge g\nu b$: a larger $b_{\mathrm B}$ makes it easier to satisfy, but $b_{\mathrm B}$ must be below the minimum of $b$ on $\mathcal D$, and this condition does not depend on the basis of the first share. Fitting a quadratic or cubic $b$ to the conditions of the two lines at points with $\tilde y=0$ found no solution with positive margin on $[0.43,0.45]$ or on $[0.45,0.47]$, the best being $-0.022$; these are only numbers on a finite grid and do not show that no such $b$ exists. So the two segments with $\tfrac{21}{50}\le c\le\tfrac9{20}$ use the following potential $\mathcal U$ instead, which differs from $\mathcal P$ in three ways. First, there is no line B: $\mathcal U$ is given by the formula of $\mathcal P_{\mathrm A}$. Second, the coefficient $b$ of $Q$ depends only on $\breve x$ and is a piecewise linear function on $[0,\infty)$, so $b'$ at the next beat does not need $(w'-1,\breve x')$ to lie in the rectangle $\mathcal D$. Third, the one-beat difference is not first relaxed to (4)(5) but written as an identity (Lemma E), the damping term has three kinds of lower bounds (Lemma D), and the memory inequality also enters these bounds through Lemma W.

Take constants $k>0$, $g>1$, $\ell=4$ and a piecewise linear function $b$ on $[0,\infty)$: at the knots $0,\tfrac1{10},\tfrac15,\tfrac3{10},\tfrac25,\tfrac{23}{50},\tfrac35$ it takes the values in the table of Section 7, between knots it is interpolated linearly, and for $\breve x\ge\tfrac35$ it takes the value at $\tfrac35$. All knot values in the table exceed $\tfrac12$, so $b>\tfrac12$ everywhere. Let

$$
\mathrm{st}=kc^2\,\breve x\min\bigl(\tilde y^2,\ell^2\breve x^2\bigr),\qquad \mathcal U=L+b(\breve x)\,Q-\mathrm{st},\qquad E_{\mathcal U}=\nu\,\mathcal U'-g\nu\,\mathcal U ,
$$

where $\mathcal U'$ is defined in the same way from the quantities of the next beat, with $b'=b(\breve x')$; since $\nu>0$, $\mathcal U'\ge g\,\mathcal U$ if and only if $E_{\mathcal U}\ge0$. $\mathrm{st}$ is the storage term of $\mathcal P_{\mathrm A}$, so the quantities $a_{\mathcal G\mathrm A},\mathrm{den}_{\mathrm A},\mathrm{Cre}_{\mathrm A},\mathrm{Cap},\mathrm{AL}_{\mathrm A},C_{\mathrm A},C_{\mathrm A}^+$ defined for line A are taken with the same formulas, where $b=b(\breve x)$, $b'_{\mathrm A}=b'=b(\breve x')$, and $k,g,\ell$ are the constants of the two segments of $\mathcal U$. Further write

$$
\mathrm{Dam}=\frac{b'c^2\,\mathcal K}{\nu}+\frac{a_{\mathcal G\mathrm A}\,\mathcal G}{\nu^2}-\nu\,\mathrm{st}',\qquad \mathrm{cr}=\frac{a_Ya_{\mathcal G\mathrm A}\,c^2}{\mathrm{den}_{\mathrm A}\,\nu^2}\quad(\mathrm{den}_{\mathrm A}>0),
$$

so that $\mathrm{Cre}_{\mathrm A}=\mathrm{cr}\,y_+^2$ when $\mathrm{den}_{\mathrm A}>0$.

**Lemma E (the one-beat identity for $\mathcal U$; manual derivation, using only Fact 1).** Let $\boldsymbol\beta\ne0$ and $\varpi>0$. Then for either sign of $Q$,

$$
E_{\mathcal U}=L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}\,Q+g\nu\,\mathrm{st}+\mathrm{Dam}.
$$

*Proof.* As in step 1 of Lemma 4′, but without relaxing: by (F1)(F3) and the definition of $\mathcal K$, $\nu\,\mathcal U'=2L+\tfrac14L^2+Q+b'c^2(F_QQ+P_m+\mathcal K)/\nu+a_{\mathcal G\mathrm A}\mathcal G/\nu^2-\nu\,\mathrm{st}'$ (since $b'(1-c^2)\mathcal G/\nu=a_{\mathcal G\mathrm A}\mathcal G/\nu^2$). Subtract $g\nu\,\mathcal U=g\nu(L+bQ-\mathrm{st})$ and collect the terms in $L$ and in $Q$: since $P_m=3L\breve x^2(3w+1+6m)$, $2L+\tfrac14L^2-g\nu L+b'c^2P_m/\nu=L\,\mathrm{AL}_{\mathrm A}$; $Q-g\nu bQ+b'c^2F_QQ/\nu=C_{\mathrm A}Q$; the remaining terms are $g\nu\,\mathrm{st}+\mathrm{Dam}$. ∎

**Lemma D (lower bounds for $\mathrm{Dam}$; manual derivation, using only Facts 1 and 4, Lemmas 1 to 3, Lemma 2′, Lemma W and its corollary, and (1) and (3)).** Let $\mathsf S$ satisfy the memory inequality of Fact 2, with $\boldsymbol\beta\ne0$, $\varpi>0$ and $b'>0$. Then

- (D1) if $\mathrm{den}_{\mathrm A}>0$, then $\mathrm{Dam}\ge b'c^2\underline{\mathcal K}_W/\nu-\mathrm{Cre}_{\mathrm A}$;
- (D2) $\mathrm{Dam}\ge b'c^2\underline{\mathcal K}_W/\nu-\mathrm{Cap}$.

(D3) Let $u\in[\tfrac12,1]$ be the largest of the three $\hat\mu_i$ (when $R_\perp=0$, all $\mu_i=0$ and $u$ may be any value in $[\tfrac12,1]$); then after renumbering $\hat\mu_1=u$ and $\hat\mu_{2,3}=\tfrac12\bigl(-u\pm\sqrt3\sqrt{1-u^2}\bigr)$, and $\operatorname{Tr}R_\perp^3=\lVert R_\perp\rVert^3(4u^3-3u)/\sqrt6$. Write

$$
\Omega_i=F_QQ+P_m+12\breve x^2p^2+\mathcal K_{\mathrm v}(\mu_i),\qquad h_i=\frac{\lvert\mathbf r\rvert^2}{w-m+\mu_i},
$$

$$
\vartheta_i=\frac{3\hat\zeta\varpi^2+2\varpi\,(2w+2m+\mu_i)\lvert\mathbf r\rvert^2+\lvert\mathbf r\rvert^2\bigl(-\hat\zeta+(2w-2m)\mu_i+\tfrac23\lvert\mathbf r\rvert^2+\mu_i^2-\tfrac13\lVert R_\perp\rVert^2\bigr)}{p^2}
$$

($\mathcal K_{\mathrm v}$ as in Lemma 2′; $h_i=0$ when $\mathbf r=0$, $h_i=+\infty$ when $w-m+\mu_i=0<\lvert\mathbf r\rvert^2$, and $\sigma h_i$ is taken as $0$ when $\sigma=0$). Then for every real $\vartheta_\circ$ and every $\sigma\ge0$,

$$
\begin{aligned}
\mathrm{Dam}\ &\ge\ \min_i\Bigl[\frac{b'c^2}{\nu}\,\mathcal K_{\mathrm v}(\mu_i)+\sigma h_i\Bigr]-\sigma a_{\mathrm M}-\mathrm{Cap},\\
\mathrm{Dam}\ &\ge\ \min_i\Bigl[\frac{b'c^2}{\nu}\,\mathcal K_{\mathrm v}(\mu_i)-\mathrm{cr}\Bigl(\Omega_i-\tfrac43\bigl(2\vartheta_\circ\vartheta_i-\vartheta_\circ^2\bigr)\Bigr)+\sigma h_i\Bigr]-\sigma a_{\mathrm M}\qquad(\mathrm{den}_{\mathrm A}>0).
\end{aligned}
$$

The certificate of Section 7 takes the minimum over $u\in[\tfrac12,1]$, so the true $u$ of $\mathsf S$ need not be known; $\vartheta_\circ$ and $\sigma$ may also be chosen freely for each box.

*Proof.* Since $\varpi>0$, (1) and (3) apply; by the first item of Lemma W, $w-m\ge0$, so Lemma 3 applies. As in step 2 of Lemma 4′ (with $b'_\star$ replaced by $b'$), minimising over $\sqrt{\mathcal G}$ gives $a_{\mathcal G\mathrm A}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{cr}\,y_Z^2$ when $\mathrm{den}_{\mathrm A}>0$, and always $a_{\mathcal G\mathrm A}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{Cap}$ (since $b'>0$). (D1)(D2): use in addition $b'c^2\mathcal K/\nu\ge b'c^2\underline{\mathcal K}_W/\nu$ (the corollary of Lemma W) and $y_Z\le y_+$ (Lemma 3).

(D3): by the proof of the corollary, write the largest $\hat\mu_i$ as $\cos\phi$ with $\phi\in[0,\pi]$; the other two are $\cos(\phi\pm\tfrac{2\pi}3)$; $\cos\phi\ge\cos(\phi-\tfrac{2\pi}3)$ implies $\phi\le\tfrac\pi3$, so $u=\cos\phi\in[\tfrac12,1]$ and the other two are the two written above; $4\hat\mu_i^3-3\hat\mu_i=\cos3\phi$ is the same for all three, and the proof of Lemma 2′ gives the formula for $\operatorname{Tr}R_\perp^3$. Now let $\mathbf r\ne0$ and write $\omega_i=\alpha_i^2/\lvert\mathbf r\rvert^2$; these are nonnegative and sum to $1$. By the identity of Lemma 2′, $\mathcal K=\sum_i\omega_i\mathcal K_{\mathrm v}(\mu_i)$; by (F3) and $\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=4\breve x^2p^2$, $\lVert Z\rVert^2=Q(\mathsf S^2)+12\breve x^2p^2=\sum_i\omega_i\Omega_i$. Since $\langle Z,T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}Z\mathbf e'$, $y_Z^2=\lVert Z\rVert^2-\tfrac43(\mathbf e'^{\!\top}Z\mathbf e')^2$. By the decomposition of Lemma 1 and $\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$: $\mathbf e^{\!\top}Z\mathbf e=3\hat\zeta$, $\mathbf e^{\!\top}Z\mathbf r=(2w+2m)\lvert\mathbf r\rvert^2+\mathbf r^{\!\top}R_\perp\mathbf r$, $\mathbf r^{\!\top}Z\mathbf r=-\hat\zeta\lvert\mathbf r\rvert^2+(2w-2m)\,\mathbf r^{\!\top}R_\perp\mathbf r+\mathbf r^{\!\top}G_\perp\mathbf r$, where $\mathbf r^{\!\top}G_\perp\mathbf r=\lvert\mathbf r\rvert^4+\lvert R_\perp\mathbf r\rvert^2-\tfrac13\bigl(\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2\bigr)\lvert\mathbf r\rvert^2$; substituting $\mathbf r^{\!\top}R_\perp\mathbf r=\lvert\mathbf r\rvert^2\sum_i\omega_i\mu_i$ and $\lvert R_\perp\mathbf r\rvert^2=\lvert\mathbf r\rvert^2\sum_i\omega_i\mu_i^2$ gives $\mathbf e'^{\!\top}Z\mathbf e'=\sum_i\omega_i\vartheta_i$. For every $\vartheta_\circ$, $\bigl(\sum_i\omega_i\vartheta_i\bigr)^2\ge2\vartheta_\circ\sum_i\omega_i\vartheta_i-\vartheta_\circ^2$, so $y_Z^2\le\sum_i\omega_i\bigl(\Omega_i-\tfrac43(2\vartheta_\circ\vartheta_i-\vartheta_\circ^2)\bigr)$. Substituting this into the two routes gives $\mathrm{Dam}\ge\sum_i\omega_if_i$ (minus $\mathrm{Cap}$ on the $\mathrm{Cap}$ route), where $f_i$ is the bracket without $\sigma h_i$. The sums below run over the $i$ with $\omega_i>0$. By the third item of Lemma W, $\omega_i=0$ whenever $h_i=+\infty$, and $\sum_i\omega_ih_i\le a_{\mathrm M}$. So for $\sigma\ge0$, $\sum_i\omega_if_i\ge\sum_i\omega_i(f_i+\sigma h_i)-\sigma a_{\mathrm M}\ge\min_i(f_i+\sigma h_i)-\sigma a_{\mathrm M}$. Finally let $\mathbf r=0$: then $\mathcal K_{\mathrm v}(\mu)$ does not depend on $\mu$, by the proof of Lemma 2′ $\mathcal K=\mathcal K_{\mathrm v}(\mu_i)$, and so $\lVert Z\rVert^2=\Omega_i$; moreover $\mathbf e'=\mathbf e$, $\mathbf e'^{\!\top}Z\mathbf e'=3\hat\zeta=\vartheta_i$ and $h_i=0$, so the bounds of both routes hold for every $i$ (with the same linearisation in $\vartheta_\circ$), and they still hold after subtracting $\sigma a_{\mathrm M}\ge0$. ∎

**Lemma P (how $\mathcal U>0$ is used; manual derivation).** Let $b>0$ and $\mathcal U>0$, that is $L+bQ>\mathrm{st}$. Then

- for every $\tau\ge0$, $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q\ge(\mathrm{AL}_{\mathrm A}-\tau)L+(C_{\mathrm A}-\tau b)Q+\tau\,\mathrm{st}$;
- if $Q\ge0$, $L\ge0$ and $0\le\tau\le\min(\mathrm{AL}_{\mathrm A},C_{\mathrm A}/b)$, then $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q\ge\tau\,\mathrm{st}$;
- if $Q<0$, then $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q\ge L\bigl(\mathrm{AL}_{\mathrm A}-C_{\mathrm A}^+/b\bigr)+\mathrm{st}\,C_{\mathrm A}^+/b$;
- $L>\mathrm{st}-bQ$.

*Proof.* In the first item the difference of the two sides is $\tau\,\mathcal U\ge0$. The second follows from the first: $(\mathrm{AL}_{\mathrm A}-\tau)L\ge0$ and $(C_{\mathrm A}-\tau b)Q\ge0$. The third is as in the derivation of (5): for $Q<0$, $C_{\mathrm A}Q\ge C_{\mathrm A}^+Q$, while $\mathcal U>0$ gives $Q>(\mathrm{st}-L)/b$, and $C_{\mathrm A}^+\ge0$. The fourth is just $\mathcal U>0$. ∎

Compared with Lemma 4′, Lemma E drops no term; the three lower bounds for $\mathrm{Dam}$ and the lower bounds for $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q+g\nu\,\mathrm{st}$ can be chosen separately at each point, and Section 6 writes out the combinations that the certificate verifies.

## Constraints inside the window and the one-beat lemma

**Lemma 5 (constraints inside the window; manual derivation, using only Facts 1 and 2).** Let $\mathsf S$ satisfy the two memory inequalities of Fact 2, $\boldsymbol\beta\ne0$, $0\le L\le L_Q(c)$, and $L'\le L_Q(c)$ after one beat. Then

- (W1) $0\le L\le L_Q(c)$;
- (W2) $\breve x^2\le c^2w$;
- (W3) $w+3m\ge4\breve x^2/c$, in particular $w+3m\ge0$;
- (W4) $Q\le L_Q(c)\,\nu-2L-\tfrac14L^2$.

*Proof.* (W1) is the hypothesis. (W2): $4\breve x^2=\breve u\le c^2\mathsf z=4c^2w$. (W3): $\mathbf e^{\!\top}A\mathbf e=w+3m$, and $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ gives $\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$. (W4): by (F1), $Q=L'\nu-2L-\tfrac14L^2\le L_Q(c)\nu-2L-\tfrac14L^2$. ∎

By (W4) and the first formula of Lemma 2, $12m^2\le L_Q(c)\nu+12\breve x^2$ and $\tilde y^2\le L_Q(c)\nu+12\breve x^2$; by (W2), $\nu\le1+4c^2w$. The initial boxes of Section 7 come from these. The memory inequality also gives (W5) and (M) of Lemma W (Section 3); they are used only on the two segments of $\mathcal U$.

**The constraints of the next beat.** The last two segments also use two constraints of the next beat: $L'\le L_Q(c)$, which by (F1) is (W4); and $\breve x'^2\le c^2w'$, which is Fact 2 applied to the next beat. For the last two segments, let $\bar c$ be the right end of the segment, $w_{\max}=1+\tfrac14L_Q(\bar c)$ (as in Section 7), $\mathcal D=[0,w_{\max}-1]\times[0,\bar c\sqrt{w_{\max}}]$, and let $b_{\min}$ and $b_{\max}$ be the minimum and the maximum of $b$ on $\mathcal D$. By Fact 3 (i), $L_Q(c)\le L_Q(\bar c)$; so (W1)(W2) give $(w-1,\breve x)\in\mathcal D$, and $0\le L'\le L_Q(c)$ together with $\breve x'^2\le c^2w'$ gives $(w'-1,\breve x')\in\mathcal D$.

**Cases.** Take a constant $\ell$ with $\ell^2\ge12$. Let $\breve x>0$ and $\tilde y>0$. The requirements written in the regions below are those for the potential $\mathcal V$; the requirements for $\mathcal P$ and $\mathcal U$ come later in this section.

- If $Q<0$, then by the first formula of Lemma 2, $m^2<\breve x^2$ and $\tilde y^2<12\breve x^2\le\ell^2\breve x^2$.
- Region 1: $\lvert m\rvert\le\breve x$ and $\tilde y\le\ell\breve x$. It contains every point with $Q<0$. Write $\varphi=kc^2/b$ (when $Q<0$) and $\varphi=\min\bigl(kc^2/b,\ Q/(\breve x\tilde y^2)\bigr)$ (when $Q\ge0$). Required: $\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\ge0$, $C_Q\ge0$, $\mathrm{BL}_-\ge0$, where $\mathrm{BL}_-=1+w-1/b-c^2F_Q/\nu$.
- Region 2: $\tilde y\ge\ell\breve x$. Write $\xi=\breve x/\tilde y\le1/\ell$. By the first formula of Lemma 2, $Q=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)\ge\tilde y^2(1-12/\ell^2)\ge0$. Required: $C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$, $C_Q\ge0$.
- Region 3: $\lvert m\rvert>\breve x$ and $\tilde y<\ell\breve x$. Then $Q\ge\tilde y^2$. Required: $C_Q+\mathcal R/\tilde y^2\ge0$, $C_Q\ge0$.

The three regions cover every point with $\breve x>0$ and $\tilde y>0$ (points on the boundaries are covered twice, which does not matter). For $\mathcal V$, all three regions also require $2(w-m)\ge0$ and $\mathrm{den}>0$.

**Lemma 6 (the one-beat lemma; manual derivation, with the certificate and the side conditions of Section 7 as premises).** Let $c$ lie in one of the first five segments of Section 7, take the constants of that segment, and suppose the certificate of that segment and (A1)(A2) hold. If $\mathsf S$ satisfies (W1) to (W4), $\breve x>0$ and $\mathcal V(\mathsf S)>0$, then $\mathcal V(\mathsf S')\ge g\,\mathcal V(\mathsf S)$; if moreover $L>0$, then $L'>0$.

*Proof.* First let $\tilde y>0$. The point lies in some region, and there the certificate gives all requirements of that region, including $w-m\ge0$ and $\mathrm{den}>0$; together with (W1)(W3) the hypotheses of Lemma 4 hold, and $E\ge E_-$. $\mathcal V>0$ means $b(-Q)<L-kc^2\breve x\tilde y^2$.

- Region 1, $Q<0$: since $C_Q\ge0$, $C_QQ\ge-\tfrac{C_Q}bL+\tfrac{C_Q}bkc^2\breve x\tilde y^2$. The coefficient of $L$ is $2-g\nu+\tfrac14L-C_Q/b=2+\tfrac14L-1/b-c^2F_Q/\nu=\mathrm{BL}_-$. Dropping $bc^2P_m/\nu\ge0$, $E_-\ge L\,\mathrm{BL}_-+\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Qkc^2/b\bigr]\ge0$.
- Region 1, $Q\ge0$: $C_QQ\ge C_Q\,\breve x\tilde y^2\varphi$; by (A2), $2-g\nu+\tfrac14L\ge0$. So $E_-\ge\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]\ge0$.
- Region 2: $E_-\ge\tilde y^2\bigl[C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\bigr]\ge0$, again using (A2) and $P_m\ge0$.
- Region 3: $C_QQ\ge C_Q\tilde y^2$, and $E_-\ge\tilde y^2\bigl[C_Q+\mathcal R/\tilde y^2\bigr]\ge0$, again using (A2) and $P_m\ge0$.

Now let $\tilde y=0$. Then $\mathbf r=0$ and $R_\perp=0$, so $j_1=j_2=0$, $y_1=y_2=0$, $\mathrm{Cre}=0$ and $\mathcal R=0$. Such a point lies in a box of region 1 or region 3 (the range of $\tilde y/\breve x$ in those boxes contains $0$), and there the certificate gives $C_Q\ge0$, $w-m\ge0$, $\mathrm{den}>0$, and in region 1 also $\mathrm{BL}_-\ge0$; Lemma 4 gives $E\ge E_-=L(2-g\nu+\tfrac14L)+C_QQ+bc^2P_m/\nu$. For $Q\ge0$ this is nonnegative by (A2); for $Q<0$ the point lies in region 1, $b(-Q)<L$, and as above $E_-\ge L\,\mathrm{BL}_-\ge0$. So in every case $E\ge0$, that is $\mathcal V'\ge g\mathcal V$.

The second claim. For $Q\ge0$, (F1) gives $\nu L'\ge2L>0$. For $Q<0$, $b(-Q)<L-kc^2\breve x\tilde y^2\le L$, and $b\ge\tfrac12$ from (A1) gives $-Q<L/b\le2L$, so $\nu L'>2L+Q>0$. ∎

Lemma 6 holds for general states satisfying (W1) to (W4), not only reachable ones; the pure initial state is used only at the start (Section 8).

**Requirements for $\mathcal P$.** The last two segments use the same three regions. At every point of a region $2(w-m)\ge0$ is required, and for both lines $\star$: when $Q\ge0$, some $\chi\in[0,1]$ and $\varkappa\ge0$ for which the right side of (4) is nonnegative; when $Q<0$ (only in region 1), the right side of (5) is nonnegative. At points with $\tilde y=0$, in addition $\mathrm{den}_\star\ge0$ and $\mathrm{AL}_\star\ge0$ are required for both lines, together with $C_\star\ge0$ when $Q\ge0$ and $\mathrm{AL}_\star-C_\star^+/b\ge0$ when $Q<0$. At points with $\tilde y>0$ no separate sign of $\mathrm{den}_\star$, $C_\star$ or $\mathrm{AL}_\star$ is required.

**Lemma 6′ (the one-beat lemma on the last two segments; manual derivation, with the certificate and the side conditions of the last two segments of Section 7 as premises).** Let $c$ lie in one of the last two segments of Section 7, take the constants and $b$ of that segment, and suppose the certificate of that segment and (A1′) hold. If $\mathsf S$ satisfies (W1) to (W4), $\breve x>0$, $\mathcal P(\mathsf S)>0$ and $\breve x'^2\le c^2w'$, then $L'\ge0$, with $L'>0$ when $L>0$; and $\mathcal P(\mathsf S')\ge g\,\mathcal P(\mathsf S)$.

*Proof.* By (W1)(W2), $(w-1,\breve x)\in\mathcal D$, so by (A1′) $b\ge b_{\min}>\tfrac12$.

The first claim. $\mathcal P>0$ implies $\mathcal P_{\mathrm A}>0$, that is $b(-Q)<L-\mathrm{st}\le L$. For $Q\ge0$, (F1) gives $\nu L'\ge2L\ge0$, strictly when $L>0$. For $Q<0$, $b(-Q)>0$, so $L>0$ ($L=0$ is incompatible with $Q<0$ and $\mathcal P>0$), and $-Q<L/b<2L$, so $\nu L'>2L+Q>0$.

Hence $0\le L'\le L_Q(c)$ (the second inequality is (W4)), and together with $\breve x'^2\le c^2w'$ this gives $(w'-1,\breve x')\in\mathcal D$ and $b'\ge b_{\min}>b_{\mathrm B}>0$. So $b'_\star>0$ for both lines, $\mathrm{ext}_{\mathrm A}=0$ and $\mathrm{ext}_{\mathrm B}=\nu(b'-b_{\mathrm B})\breve x'^2\ge0$.

The second claim. First let $\tilde y>0$. The point lies in some region, and there the certificate gives $w-m\ge0$ and, for each line, (4) or (5) as listed above. Together with (W3) the hypotheses of Lemma 4′ hold ((5) also uses $Q<0$, $\mathcal P>0$ and $b>0$), so for each line some $\chi\in[0,1]$ and $\varkappa\ge0$ give $E_\star\ge0$ ($\chi=1$ and $\varkappa=0$ when $Q<0$). By Fact 5 (iii), $\mathcal P'\ge g\mathcal P$.

Now let $\tilde y=0$. Then $\mathbf r=0$ and $R_\perp=0$, so $\mathcal K=0$, $y_+=0$, $y_Z=0$ and $\mathrm{st}=0$. Such a point lies in a box of region 1 or region 3 (the range of $\tilde y/\breve x$ in those boxes contains $0$), and there the certificate gives $w-m\ge0$ and the conditions at points with $\tilde y=0$. Take $\chi=1$ and $\varkappa=0$ and return to the proof of Lemma 4′: in step 2, $y_Z=0$, so $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge(a_{\mathcal G\star}-a_Y\varepsilon^2)\mathcal G/\nu^2=\mathrm{den}_\star\mathcal G/\nu^2\ge0$; in step 3, $\mathcal K=0$. So $E_\star\ge L\,\mathrm{AL}_\star+C_\star Q+\mathrm{ext}_\star$. For $Q\ge0$ this is nonnegative because $\mathrm{AL}_\star\ge0$ and $C_\star\ge0$; for $Q<0$, $bQ>-L$, and as in the derivation of (5), $E_\star\ge L(\mathrm{AL}_\star-C_\star^+/b)+\mathrm{ext}_\star\ge0$. By Fact 5 (iii), $\mathcal P'\ge g\mathcal P$. ∎

Lemma 6′ also holds for general states satisfying these conditions, not only reachable ones. $b>b_{\mathrm B}$ is used only for $\mathrm{ext}_{\mathrm B}\ge0$ (the second sentence of Fact 5 (i) also uses it); $b>\tfrac12$ is used in the first claim and also gives the positive signs needed for (5) and for $b'_{\mathrm A}>0$.

**Requirements for $\mathcal U$.** The two segments of $\mathcal U$ use the same three regions; $\mathrm{st}$ is $kc^2\breve x\tilde y^2$ in regions 1 and 3 and $kc^2\ell^2\breve x^3$ in region 2. Write $\mathcal W(c)$ for the set of points satisfying (W1) to (W5), (M), $\breve x>0$ and $\mathcal U>0$. For every $c$ in the segment and every point of $\mathcal W(c)$ the certificate requires $w-m\ge0$ and the following. If $\tilde y>0$, then, with the scaling of Section 7 in the region containing the point, at least one of two lower bounds is nonnegative: the first is a lower bound for $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q+g\nu\,\mathrm{st}$ (obtained from the second or third item of Lemma P, or directly in interval arithmetic) plus the larger of (D1) and (D2); the second is the right side of the first item of Lemma P (with $\tau\ge0$ allowed to vary from point to point) or of its third item (when $Q<0$) plus $g\nu\,\mathrm{st}$, plus the bound of (D3). If $\tilde y=0$, it requires $\mathrm{den}_{\mathrm A}\ge0$ and that a lower bound for $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q$ be nonnegative, or, by the sign of $Q$: $\mathrm{AL}_{\mathrm A}\ge0$ for $Q=0$ (region 1), $\mathrm{AL}_{\mathrm A}\ge0$ and $C_{\mathrm A}\ge0$ for $Q>0$ (region 3), and $\mathrm{AL}_{\mathrm A}-C_{\mathrm A}^+/b\ge0$ for $Q<0$ (region 1). At points with $\tilde y>0$ no separate signs of $\mathrm{den}_{\mathrm A}$, $C_{\mathrm A}$ or $\mathrm{AL}_{\mathrm A}$ are required.

**Lemma 6X (the one-beat lemma for the two segments of $\mathcal U$; manual derivation, assuming the certificate and the side conditions of the two segments of $\mathcal U$ in Section 7).** Let $c$ lie in one of the two segments of $\mathcal U$ in Section 7, take the constants and $b$ of that segment, and assume that the certificate of that segment and (A1″) hold. If $\mathsf S$ satisfies the memory inequality of Fact 2, $\boldsymbol\beta\ne0$, (W1) to (W4) and $\mathcal U(\mathsf S)>0$, then $\mathcal U(\mathsf S')\ge g\,\mathcal U(\mathsf S)$; moreover $L'\ge0$, and $L'>0$ when $L>0$.

*Proof.* By Lemma W, (W5) and (M) hold and $w-m\ge0$; $\boldsymbol\beta\ne0$ means $\breve x>0$, so the point lies in $\mathcal W(c)$. By (W3), $w+3m\ge0$, so $\varpi=1+(w+3m)\ge1$, and (1), (3) and Lemmas 3, E and D apply; by (A1″), $b>\tfrac12$ and $b'>\tfrac12$. First let $\tilde y>0$. The point lies in some region, and there the certificate makes one of the two lower bounds nonnegative; by Lemmas E, P and D both are lower bounds for $E_{\mathcal U}$ divided by the scaling, so $E_{\mathcal U}\ge0$. Now let $\tilde y=0$. Then $\mathbf r=0$ and $R_\perp=0$, so $\mathcal K=0$, $y_Z=0$ and $\mathrm{st}=0$; by (3), $\nu\tilde y'\le\varepsilon\sqrt{\mathcal G}$, and $\nu\,\mathrm{st}'\le\nu kc^2\breve x'\tilde y'^2=a_Y\tilde y'^2$, so $\mathrm{Dam}\ge(a_{\mathcal G\mathrm A}-a_Y\varepsilon^2)\mathcal G/\nu^2=\mathrm{den}_{\mathrm A}\mathcal G/\nu^2\ge0$, and by Lemma E, $E_{\mathcal U}\ge L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q$. Such a point lies in a box of region 1 or region 3 (the range of $\tilde y/\breve x$ in those boxes contains $0$), and the conditions that the certificate gives there make the right side nonnegative (for $Q<0$ by the third item of Lemma P, with $\mathrm{st}=0$; for $Q\ge0$ using $L\ge0$). So always $E_{\mathcal U}\ge0$, that is $\mathcal U'\ge g\,\mathcal U$.

The second claim. For $Q\ge0$, (F1) gives $\nu L'\ge2L\ge0$, strictly when $L>0$. For $Q<0$, $b(-Q)<L-\mathrm{st}\le L$, so $L>0$, and since $b>\tfrac12$, $-Q<2L$ and $\nu L'=2L+\tfrac14L^2+Q>0$. ∎

Lemma 6X also holds for general states satisfying these conditions, not only reachable ones. It does not need $\breve x'^2\le c^2w'$ at the next beat: $b$ is defined on all of $[0,\infty)$, and $b'$ does not require $\breve x'$ to lie in any range fixed in advance. Nor does any step of the argument require $\breve x$ to decrease; the certificate of Section 7 covers all points with $0<\breve x\le c\sqrt w$.

## The certificate

This section first gives the certificate of the first five segments ($0\le c\le\tfrac7{20}$, potential $\mathcal V$), then the certificate of the last two segments ($\tfrac7{20}\le c\le\tfrac{21}{50}$, potential $\mathcal P$), and finally the certificate of the two segments of $\mathcal U$ ($\tfrac{21}{50}\le c\le\tfrac9{20}$, potential $\mathcal U$).

**Parameters (first five segments, potential $\mathcal V$).** $0\le c\le\tfrac7{20}$ is split into five segments, with constants from the table below (the same constants serve the first three segments). All constants are dyadic rationals.

| segment of $c$ | $b$ | $k$ | $g$ | $\ell$ |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$, $[\tfrac1{10},\tfrac14]$, $[\tfrac14,\tfrac3{10}]$ | $\tfrac{11}{16}$ | $40$ | $\tfrac{33}{32}$ | $4$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $\tfrac{25}{32}$ | $36$ | $\tfrac{65}{64}$ | $4$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $\tfrac{51}{64}$ | $34$ | $\tfrac{129}{128}$ | $\tfrac72$ |

**The inequalities to verify (first five segments).** For every segment and every region, verify at every point of the region satisfying (W1) to (W4):

- region 1: $\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]/c^2\ge0$, $C_Q\ge0$, $\mathrm{BL}_-\ge0$, $2(w-m)\ge0$, $\mathrm{den}>0$;
- region 2: $C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$, $C_Q\ge0$, $2(w-m)\ge0$, $\mathrm{den}>0$;
- region 3: $C_Q+\mathcal R/\tilde y^2\ge0$, $C_Q\ge0$, $2(w-m)\ge0$, $\mathrm{den}>0$.

All these quantities are written, by the formulas of Section 5, as functions of the six variables below: $\nu=1+4\breve x^2$, $\varpi=w+1+3m$, $p^2=\varpi^2+\tfrac12\tilde y^2(1-\theta_\perp^2)$, $\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$, $\lVert R_\perp\rVert=\theta_\perp\tilde y$. After division by $c^2$ the expression of region 1 stays bounded as $c\to0$, so the first segment may contain $c=0$; the expressions of regions 2 and 3 are divided by $\tilde y^2$, because every term of $\mathcal R$ has a factor $\tilde y^2$ ($y_+^2$ has this factor too).

**Variables and initial boxes.** Write $\bar c$ for the right end of the segment and $w_{\max}=1+\tfrac14L_Q(\bar c)$.

- The variables of region 1 are $c$, $w-1$, $\hat x=\breve x/c$, $\varsigma=m/\breve x$, $\psi=\tilde y/\breve x$, $\theta_\perp$; the initial box is the segment of $c$, $w-1\in[0,\tfrac14L_Q(\bar c)]$, $\hat x\in[0,\sqrt{w_{\max}}]$, $\varsigma\in[-1,1]$, $\psi\in[0,\ell]$, $\theta_\perp\in[0,1]$.
- The variables of region 2 are $c$, $w-1$, $\hat y=\tilde y/c$, $\xi=\breve x/\tilde y$, $\hat m=m/c$, $\theta_\perp$; in the initial box $\hat y\in[0,\hat y_{\max}]$, $\xi\in[0,1/\ell]$, $\hat m\in[-\hat m_{\max},\hat m_{\max}]$, and the computation intersects $\hat x=\xi\hat y$ with $\hat x\le\sqrt w$.
- The variables of region 3 are $c$, $w-1$, $\hat x$, $\hat m$, $\psi$, $\theta_\perp$, with the ranges above.

Here $\hat y_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})+12w_{\max}$ and $\hat m_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})/12+w_{\max}$. Where they come from: by Fact 3 (i), $L_Q(c)\le L_Q(\bar c)$, so (W1) gives $w\le w_{\max}$; (W2) gives $\hat x^2\le w$; by Fact 3 (ii) and since $48-138c^2$ decreases in $c$, $L_Q(c)/c^2\le225/(48-138\bar c^2)$; then use the two bounds derived from (W4) at the start of Section 6 together with $\nu\le1+4\bar c^2w_{\max}$, and divide by $c^2$.

**Discarding and passing.** On a box, if the interval upper end of one of the following quantities is below zero, the box contains no admissible point and is discarded: $L_Q(c)-L$ from (W1); $w-\hat x^2$ from (W2); $w+3m-4\breve x^2/c$ from (W3); $L_Q(c)\nu-2L-\tfrac14L^2-Q$ from (W4); in region 2 also $\sqrt w-\hat x$, in region 3 also $\hat m^2-\hat x^2$. In regions 2 and 3 the first implementation also uses $Q$ and $L_Q(c)\nu-2L-\tfrac14L^2$: in these two regions $Q\ge0$ follows from the definition of the region, and then (W4) shows that the latter is at least $Q$. Only these constraints, which follow from (W1) to (W4) and the definitions of the regions, are used. If the interval lower ends of all requirements are at least zero and the lower end of $\mathrm{den}$ is positive, the box passes. Otherwise the box is bisected along one variable and both halves are treated again; how the direction is chosen affects only the number of boxes, not the conclusion. The certificate holds when, starting from the initial box, every box eventually passes or is discarded. $L_Q(c)$ is computed in intervals by the root formula $r_Q=\bigl(48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}\bigr)/\bigl(2(12-21c^2)\bigr)$.

**Interval arithmetic (first five segments).** Both implementations compute every quantity as an interval containing its true value.

- The first: the endpoints are double-precision floating-point numbers, that is dyadic rationals. After every addition, subtraction, multiplication, division and square root, the lower end is moved to the adjacent floating-point number towards $-\infty$ and the upper end to the adjacent one towards $+\infty$. By IEEE 754 these five operations are correctly rounded (error at most half a unit in the last place), so the moved interval contains the true value; this relies on the square root of the numerical library used also being correctly rounded. The constants $b,k,g,\ell$ are dyadic and represented exactly; the ends of the segments are rounded outward, and constants such as $\tfrac23$ that are not representable are taken as outward enclosing intervals. Square roots are applied only to quantities known to be nonnegative; a negative lower end is clipped to zero, and a negative upper end gives a not-a-number, so the box fails. When a product in a multiplication is not a number (zero times infinity), the lower end is taken as $-\infty$ and the upper end as $+\infty$; division by an interval containing zero gives $(-\infty,+\infty)$. If the lower end of any requirement is not a number, the box fails. The bisection depth is capped at $60$, and the cap was never reached. The same formulas were recomputed with integer fixed-point interval arithmetic: the endpoints are exact rationals, integers divided by $2^{72}$, rounded outward at every step; it passes on the four segments with $c\le\tfrac{33}{100}$ and all three regions.
- The second: written separately from the formulas of this page, without the code of the first. The whole program runs in the hardware's upward rounding mode, and lower ends are computed as $-((-a)\circ b)$; a square root takes the hardware result and then the adjacent floating-point numbers on both sides, which gives an enclosure in any rounding mode; when a product or quotient is not a number, or the divisor interval contains zero, the result is $(-\infty,+\infty)$; it is compiled so as to respect the run-time rounding mode and not to fuse multiplications and additions into one step. The bisection depth is capped at $80$, and the cap was never reached. In region 1 the lower bound of $\varphi/c^2$ is $\min\bigl(k/b,\ \max(Q,0)/(c^2\breve x\tilde y^2)\bigr)$, and $k/b$ when $Q<0$ on the whole box.

**Rigour of the initial boxes.** In the first implementation the upper end of $w-1$ is the interval upper end of $L_Q(\bar c)$, divided by $4$ and multiplied by $1+10^{-12}$; the other upper ends are computed in ordinary floating point and then multiplied by a relative margin: $225/(48-138\bar c^2)$ by $1+10^{-12}$, $\hat m_{\max}$ and $\hat y_{\max}$ by $1+10^{-9}$, and the upper end of $\hat x$ is $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$. The relative error of these few floating-point operations is of order $10^{-16}$, far below the margins. In the fixed-point recomputation the square roots in $\hat m_{\max}$ and $\hat y_{\max}$ are floating-point values with a margin of at least $10^{-6}$ added, and the other upper ends are computed in rational arithmetic rounded upward. The second implementation derives the initial boxes independently with outward-rounded interval arithmetic, and the boxes of the first contain them. For example, on the segment $[\tfrac{33}{100},\tfrac7{20}]$:

| upper end | first | second |
| --- | --- | --- |
| $w-1$ | $0.1816033823996$ | $0.1816033823994$ |
| $\hat x$ | $1.09081$ | $1.08702$ |
| $\hat y$ | $5.07275$ | $5.06010$ |
| $\hat m$ | $1.46438$ | $1.46073$ |

**Numbers of boxes (first five segments; describing one run only, not part of the proof).** The table below is one run of the first implementation; everything passes and no box fails; the counts include the trial child boxes evaluated when choosing the bisection direction. Another bisection strategy gives other counts: on the segment $[\tfrac{33}{100},\tfrac7{20}]$ the second implementation evaluated $11533003$ boxes over the three regions together.

| segment of $c$ | boxes, region 1 | region 2 | region 3 | maximal depth |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $1$ | $1$ | $1$ | $0$ |
| $[\tfrac1{10},\tfrac14]$ | $5055$ | $7137$ | $2345$ | $17$ |
| $[\tfrac14,\tfrac3{10}]$ | $70289$ | $43609$ | $17209$ | $22$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $599547$ | $398267$ | $91205$ | $27$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $3811391$ | $5315977$ | $298673$ | $39$ |

**Side conditions (first five segments, exact rationals).** On every segment:

- (A1) $b\ge\tfrac12$, $g>1$, $\ell^2\ge12$, $12-21c^2>0$, $48-138c^2>0$. The last two are tightest at the right end of the segment: at $\bar c=\tfrac7{20}$ they are $9.4275$ and $31.095$.
- (A2) $2-g\nu+\tfrac14L\ge0$ holds under (W1)(W2). By (W2), $\nu\le1+4c^2w$, and $w=1+\tfrac14L$, so $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$; when $1-4gc^2>0$ this increases in $w$, so only $w=1$ matters: $2-g(1+4c^2)$, which decreases in $c$, so only $\bar c$ matters. The values for the three sets are $2-\tfrac{33}{32}\cdot1.36=0.5975$, $2-\tfrac{65}{64}\cdot1.4356=0.54196875$, $2-\tfrac{129}{128}\cdot1.49=0.498359375$; and $1-4g\bar c^2$ is $0.62875$, $0.55759375$, $0.506171875$.
- (A3) $b(1-c^2)>kc^3(1-c)^2\sqrt{4+L_Q(c)}/2$. The left side decreases in $c$; $\tfrac d{dc}\bigl(c^3(1-c)^2\bigr)=c^2(1-c)(3-5c)>0$ ($c<\tfrac35$) and $L_Q$ increases, so the right side increases in $c$, and it suffices to check at $\bar c$. Replacing $L_Q(\bar c)$ by the bound of Fact 3 (ii) and the square root by a rational upper bound, the left side minus the right side is at least $0.0600$, $0.0637$, $0.0185$ in that order.

(A3) is used only at the start; it limits $k$: on the segment $[\tfrac{33}{100},\tfrac7{20}]$, with the rational bound above, $k$ must be below about $34.9$ (about $35.5$ with $L_Q(\tfrac7{20})$ itself; exact computation), and the table takes $k=34$.

**Parameters (last two segments, potential $\mathcal P$).** Both segments use $k=18$, $g=\tfrac{129}{128}$, $\ell=4$ and $b_{\mathrm B}=\tfrac58$; $b$ is a polynomial in $(w-1,\breve x)$ with dyadic rational coefficients:

| segment of $c$ | $b(w-1,\breve x)$ |
| --- | --- |
| $[\tfrac7{20},\tfrac{39}{100}]$ | $\tfrac{55}{64}$ |
| $[\tfrac{39}{100},\tfrac{21}{50}]$ | $\bigl(3891-896\breve x-2648\breve x^2+4069(w-1)-3973(w-1)\breve x-4747(w-1)^2\bigr)/4096$ |

On $[\tfrac{39}{100},\tfrac{21}{50}]$ the Hessian of $b$ with respect to $(w-1,\breve x)$, multiplied by $4096$, is $\begin{pmatrix}-9494&-3973\\-3973&-5296\end{pmatrix}$; its diagonal entries are negative and its determinant is $34495495>0$, so $b$ is concave, and its minimum on the rectangle $\mathcal D$ is attained at one of the four corners. For $\bar c=\tfrac{21}{50}$ all values of $b$ on $\mathcal D$ lie in $[0.6975,1.1426]$, and the minimum is at the corner $(0,\bar c\sqrt{w_{\max}})$.

**The inequalities to verify (last two segments).** For every segment and every region, verify at every point of the region satisfying (W1) to (W4) and $\breve x'^2\le c^2w'$, and with $L'>0$ when $Q<0$, the condition $2(w-m)\ge0$ and the "Requirements for $\mathcal P$" of Section 6; Lemma 6′ uses the certificate only at such points (by its first claim, $L'>0$ when $\mathcal P>0$ and $Q<0$). On each box the certificate does this as follows:

- Each sign of $Q$ occurring in the box is treated separately (the part with $Q\ge0$; the part with $Q<0$, only in region 1), and each part uses its own enclosure of $b'$ (see below).
- The part with $Q\ge0$: the right side of (4), divided by the scaling, is nonnegative for one of the choices $\chi\in\{1,0,\tfrac12\}$ and $\varkappa\in\{0,\ \mathrm{AL}_\star^{\mathrm{lo}},\ \min(\mathrm{AL}_\star^{\mathrm{lo}},(C_\star/b)^{\mathrm{lo}})\}$. The superscript lo denotes the lower end of the enclosure on the box; the last two are taken only when positive, so $\varkappa$ is a definite nonnegative number.
- The part with $Q<0$: the right side of (5), divided by the scaling, is nonnegative.
- When the box contains $\psi=0$ (regions 1 and 3), the conditions at points with $\tilde y=0$ are also checked: $\mathrm{den}_\star\ge0$ and $\mathrm{AL}_\star\ge0$ for both lines, $C_\star\ge0$ on the part with $Q\ge0$, and $\mathrm{AL}_\star-C_\star^+/b\ge0$ on the part with $Q<0$.

The scaling is as for the first five segments: region 1 is divided by $c^2\breve x\tilde y^2$, regions 2 and 3 by $\tilde y^2$. $\mathrm{st}$ is $kc^2\breve x\tilde y^2$ in regions 1 and 3 and $kc^2\ell^2\breve x^3$ in region 2. After scaling, the two new terms in (4) are:

| term | region 1 | region 2 | region 3 |
| --- | --- | --- | --- |
| $\breve x^2$ | $1/(c^2\psi^2\breve x)$ | $\xi^2$ | $1/\psi^2$ |
| $\mathrm{ext}_{\mathrm B}$ | $(b'-b_{\mathrm B})p^2/(\nu\psi^2\breve x)$ | $(b'-b_{\mathrm B})c^2p^2\xi^2/\nu$ | $(b'-b_{\mathrm B})c^2p^2/(\nu\psi^2)$ |

The enclosure of $Q$ is intersected with the upper bound given by (W4); on the part of region 1 with $Q\ge0$, $Q/(c^2\breve x\tilde y^2)$ is also computed from $Q/\tilde y^2=1-12(1-\varsigma^2)/\psi^2\in[0,1]$ ($\lvert\varsigma\rvert\le1$) and intersected with the directly computed interval.

**Start conditions (last two segments).** For every $c$ in the segment and every $w_0-1\in[0,w_{\max}-1]$, write $L_0=4(w_0-1)$, $\breve x_0=c\sqrt{w_0}$, $b_0=b(w_0-1,\breve x_0)$, $\nu_0=1+4c^2w_0$ and $\delta_{\max}=\bigl(L_Q(c)\nu_0-2L_0-\tfrac14L_0^2\bigr)/(1-c^2)$, and verify

$$
b_0(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}>0,\qquad L_0+(b_0-b_{\mathrm B})\breve x_0^2+\delta\bigl[b_{\mathrm B}(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr]>0\quad(\delta=0,\ \delta=\delta_{\max}).
$$

These two conditions are called (A3′); Section 8 uses them to show $\mathcal P_0>0$.

**Variables and initial boxes (last two segments).** The variables of the three regions, and the formulas and origins of the initial boxes, are as for the first five segments, except that the upper end of $\hat x$ is the interval upper end of $\sqrt{w_{\max}}$; the variables of the start conditions are $c$ and $w_0-1$. $\bar c$ is the right end of the $c$-segment of the run (see the covering below). For example, on $[\tfrac7{20},\tfrac{39}{100}]$ the two implementations have the same initial boxes, with upper ends about $w-1\le0.24100785$, $\hat x\le1.1140054$, $\hat y\le5.4324778$, $\hat m\le1.5682213$.

**The enclosure of $b'$.** On each $Q$-sign part of a box, first the enclosure of $L'=(2L+\tfrac14L^2+Q)/\nu$ is computed from (F1) and its lower end is clipped to $0$ (the first claim of Lemma 6′); then the enclosure of $\breve x'=c\breve xp/\nu$ is computed and its upper end is clipped to $c\sqrt{w'}$; then both are intersected with $\mathcal D$ (the fourth implementation also clips the upper end of $L'$ to $L_Q(c)$, by (W4)). This loses no true point, because the true $(w'-1,\breve x')$ lies in $\mathcal D$ (Section 6). On the resulting rectangle the enclosure of $b$ is the intersection of three enclosures: direct evaluation in interval arithmetic; the mean-value form $b(\text{midpoint})+\nabla b(\text{rectangle})\cdot(\text{rectangle}-\text{midpoint})$; and the global range of $b$ on $\mathcal D$, computed at the start by splitting $\mathcal D$ into $256\times256$ small rectangles and evaluating in the same way with outward rounding. If on the part with $Q<0$ the upper end of the enclosure of $L'$ is at most zero, this part contains no point with $\mathcal P>0$ (by the first claim of Lemma 6′, $L'>0$ there) and may be skipped: the fourth implementation skips it; the third verifies it as usual, with $b'$ taken at $w'-1=0$; this part has no point to verify, so how it is computed does not affect the conclusion.

**Discarding and passing (last two segments).** The criteria for discarding a box are as for the first five segments, and only constraints that follow from (W1) to (W4) and the definitions of the regions are used. If the interval lower ends of all requirements are at least zero (those of the start conditions positive), the box passes; otherwise it is bisected; the certificate holds in the same sense as for the first five segments. When the lower end of $\mathrm{den}_\star$ is at most zero, $\mathrm{Cre}_\star$ is taken as $+\infty$ and only $\mathrm{Cap}$ is used. The fourth implementation checks $\mathrm{den}_\star\ge0$ separately on boxes containing $\psi=0$. The third implementation does not list this condition separately, but on such boxes $\mathrm{Cap}$ divided by the scaling contains the factor $1/\psi^2$ and its interval upper end is $+\infty$, so whenever the lower end of $\mathrm{den}_\star$ is at most zero the lower end of the right side of (4)(5) is $-\infty$ and the box does not pass: passing the main inequalities implies $\mathrm{den}_\star>0$ on the whole box.

**Covering in the $c$ direction.** Each run starts from its own initial box, $\bar c$ is the right end of the $c$-segment of that run, and $\mathcal D$ and the initial box are both taken for this $\bar c$; $L_Q(\bar c)$ and $225/(48-138\bar c^2)$ both increase with $\bar c$, so for every $c$ of that run the true points lie in the initial box and the true $(w'-1,\breve x')$ lies in $\mathcal D$.

- The third implementation: one run each for the start and the three regions on $[\tfrac7{20},\tfrac{39}{100}]$. On $[\tfrac{39}{100},\tfrac{21}{50}]$, region 1 is split by $c$ into four runs, $[\tfrac{39}{100},\tfrac25]$, $[\tfrac25,\tfrac{41}{100}]$, $[\tfrac{41}{100},\tfrac{83}{200}]$, $[\tfrac{83}{200},\tfrac{21}{50}]$; the start, region 2 and region 3 each have one run on $[\tfrac{39}{100},\tfrac{43}{100}]$, with $\bar c=\tfrac{43}{100}$. These three runs are wider than needed and still cover $[\tfrac{39}{100},\tfrac{21}{50}]$: the initial boxes and $\mathcal D$ are larger, the inequalities of (A1′) still hold at $\bar c=\tfrac{43}{100}$ ($12-21\bar c^2=8.1171$, $48-138\bar c^2=22.4838$), and all values of $b$ on this $\mathcal D$ lie in $[0.6845,1.1485]$, still above $\tfrac58$.
- The fourth implementation: likewise one run each on $[\tfrac7{20},\tfrac{39}{100}]$. On $[\tfrac{39}{100},\tfrac{21}{50}]$ the start, region 2 and region 3 each have one run, with $\bar c=\tfrac{21}{50}$; region 1 is split by $c$ into six pieces, $[\tfrac{39}{100},\tfrac25]$, $[\tfrac25,\tfrac{41}{100}]$, $[\tfrac{41}{100},\tfrac{83}{200}]$, $[\tfrac{83}{200},\tfrac{167}{400}]$, $[\tfrac{167}{400},\tfrac{67}{160}]$, $[\tfrac{67}{160},\tfrac{21}{50}]$, and the last piece is halved in $w-1$ into two runs. That the pieces join end to end, that the two halves make up the whole box, and that every run passes were checked in exact rationals.

**Interval arithmetic (last two segments).** The third and the fourth implementation are written separately; both run in the hardware's upward rounding mode and compute lower ends as $-((-a)\circ b)$; a square root takes the hardware result and then the adjacent floating-point numbers on both sides; when a product or quotient is not a number, or the divisor interval contains zero, the result is $(-\infty,+\infty)$; when the lower end of a requirement is not a number, the box fails; they are compiled so as to respect the run-time rounding mode and not to fuse multiplications and additions into one step. The constants $k,g,\ell,b_{\mathrm B}$ and the coefficients of $b$ are dyadic rationals and represented exactly; the ends of the segments are rounded outward. The minimum over $\hat\mu$ in $\underline{\mathcal K}$ is bounded below as follows: $[-1,1]$ is split into $32$ (third) or $48$ (fourth) subintervals, on each of them the lower end of the braces is computed in interval arithmetic, and the smallest is taken. $L_Q(c)$ is computed in intervals by the root formula for $r_Q$. The bisection depth is capped at $60$, and the largest depth used is $45$.

**Numbers of boxes (last two segments; describing the runs only, not part of the proof).** The table below gives the runs of the two implementations; everything passes and no box fails. The third implementation ran with the requirement that every lower end be at least $10^{-3}$, the fourth with the requirement that it be at least zero (positive for the start); the proof needs only the latter, the former is only a setting of the run, and how small the lower bounds at the leaves are is also irrelevant to the proof. The two implementations choose the bisection direction in the same way, and both counts include the sub-boxes tried when choosing it; their enclosures and run settings differ, and so do the counts. With the separate check $\mathrm{den}_\star\ge0$ on boxes containing $\psi=0$ removed from the fourth implementation, the runs for regions 1 and 3 on $[\tfrac7{20},\tfrac{39}{100}]$ and for region 3 on $[\tfrac{39}{100},\tfrac{21}{50}]$ were repeated and gave the same box counts as the table.

| segment of $c$ and implementation | start | region 1 | region 2 | region 3 | maximal depth |
| --- | --- | --- | --- | --- | --- |
| $[\tfrac7{20},\tfrac{39}{100}]$, third | $1$ | $1385055$ | $1259139$ | $501563$ | $32$ |
| $[\tfrac7{20},\tfrac{39}{100}]$, fourth | $1$ | $1261941$ | $932285$ | $422997$ | $31$ |
| $[\tfrac{39}{100},\tfrac{21}{50}]$, third | $11$ | $107128846$ | $20915569$ | $29871467$ | $45$ |
| $[\tfrac{39}{100},\tfrac{21}{50}]$, fourth | $5$ | $216627821$ | $11084125$ | $3555497$ | $45$ |

For the third implementation on $[\tfrac{39}{100},\tfrac{21}{50}]$, the start, region 2 and region 3 are the runs on $[\tfrac{39}{100},\tfrac{43}{100}]$, and the box count of region 1 is the sum of four runs; for the fourth implementation region 1 is the sum of seven runs. Mutation tests (also describing runs only): replacing $b$ on $[\tfrac7{20},\tfrac{39}{100}]$ by the constant $\tfrac{63}{64}$, replacing the constant term $3891$ of $b$ on $[\tfrac{39}{100},\tfrac{21}{50}]$ by $4891$, using $b\equiv\tfrac{55}{64}$ up to $c\le\tfrac{41}{100}$, or using the $b$ of $[\tfrac{39}{100},\tfrac{21}{50}]$ up to $c\le\tfrac9{20}$: in each case both implementations reach the depth cap without passing in at least one region; this only shows that the certificate does not pass there, it is not a counterexample.

**Side conditions (last two segments, exact rationals).**

- (A1′) $\ell^2=16\ge12$, $g>1$, $b_{\mathrm B}=\tfrac58>\tfrac12$, $12-21\bar c^2>0$, $48-138\bar c^2>0$, $b_{\min}>b_{\mathrm B}$. For $\bar c=\tfrac{39}{100}$, $12-21\bar c^2=8.8059$, $48-138\bar c^2=27.0102$, $b\equiv\tfrac{55}{64}$ and $b_{\min}-\tfrac58=\tfrac{15}{64}$; for $\bar c=\tfrac{21}{50}$ the first two are $8.2956$ and $23.6568$, $b_{\min}$ is the smallest of the values at the four corners, computed with rational upper and lower bounds for $\sqrt{w_{\max}}$, and $b_{\min}-\tfrac58>0.0725$. Since $b_{\mathrm B}>\tfrac12$, also $b_{\min}>\tfrac12$. $b_{\max}$ is used only in Section 8, and any upper bound will do.

(A2)(A3) are used only for $\mathcal V$. On the last two segments the terms in $L$ enter (4)(5) with their signs, so (A2) is not needed; the start is handled by (A3′), which belongs to the certificate and is verified with interval arithmetic.

**Parameters (the two segments of $\mathcal U$, potential $\mathcal U$).** $\tfrac{21}{50}\le c\le\tfrac9{20}$ is split into the two segments $[\tfrac{21}{50},\tfrac{11}{25}]$ and $[\tfrac{11}{25},\tfrac9{20}]$; both take $g=\tfrac{513}{512}$ and $\ell=4$; $k$ and the knot values of $b$ are given in the table below. All constants are exact rationals, and the decimals in the table are exact values.

| segment of $c$ | $k$ | $b(0)$ | $b(\tfrac1{10})$ | $b(\tfrac15)$ | $b(\tfrac3{10})$ | $b(\tfrac25)$ | $b(\tfrac{23}{50})$ | $b(\tfrac35)$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $[\tfrac{21}{50},\tfrac{11}{25}]$ | $\tfrac{14241}{625}=22.7856$ | $0.93525$ | $0.97189$ | $0.94258$ | $1.0977$ | $0.93213$ | $0.89923$ | $1.07738$ |
| $[\tfrac{11}{25},\tfrac9{20}]$ | $\tfrac{200259}{10000}=20.0259$ | $0.92836$ | $1.03278$ | $0.96478$ | $0.88998$ | $0.86893$ | $0.85787$ | $1.02643$ |

$b$ is interpolated linearly between knots and takes $b(\tfrac35)$ for $\breve x\ge\tfrac35$, so its minimum and maximum are the minimum and maximum of the knot values: $0.89923$ and $1.0977$ on the first segment, $0.85787$ and $1.03278$ on the second. By (W1)(W2) and Fact 3 (i), $\breve x\le c\sqrt{1+\tfrac14L_Q(c)}$ inside the window; this upper bound increases with $c$ and at $c=\tfrac9{20}$ is at most $0.525487<\tfrac35$ (exact rationals), so the constant piece with $\breve x\ge\tfrac35$ is not used inside the window. $b'=b(\breve x')$ is still taken by the definition, without requiring $\breve x'$ to lie in any range fixed in advance.

**Inequalities to verify (the two segments of $\mathcal U$).** For each segment and each region, the requirements for $\mathcal U$ in Section 6 are verified at every point of $\mathcal W(c)$ belonging to that region. The variables of region 1 are $c,L,\breve x,\varsigma=m/\breve x\in[-1,1],\psi=\tilde y/\breve x\in[0,\ell],\theta_\perp$; those of region 2 are $c,L,\tilde y,\xi=\breve x/\tilde y\in[0,1/\ell],m,\theta_\perp$; those of region 3 are $c,L,\breve x,m,\psi\in[0,\ell],\theta_\perp$ ($m$ ranges over the whole range, and the certificate draws conclusions only at points with $\lvert m\rvert\ge\breve x$; points with $\lvert m\rvert<\breve x$ belong to region 1); the variables of the start condition are $c$ and $L_0$. The initial boxes come from (W1) to (W4) and Fact 3 (i): $\bar c$ is the right end of the $c$-segment of the run, $w_{\max}=1+\tfrac14L_Q(\bar c)$, $L\in[0,L_Q(\bar c)]$, $\breve x\le\bar c\sqrt{w_{\max}}$, $\tilde y^2$ and $12m^2$ are both at most $L_Q(\bar c)(1+4\bar c^2w_{\max})+12\bar c^2w_{\max}$, $m\ge-\tfrac13w_{\max}$ and $\theta_\perp\in[0,1]$, where $L_Q(\bar c)$ is the upper end computed in interval arithmetic. The scaling is as on the last two segments: region 1 is divided by $c^2\breve x\tilde y^2$, regions 2 and 3 by $\tilde y^2$. On each box the certificate does the following:

- Enclosures of all quantities: $L_Q(c)$ by the root formula for $r_Q$; $b$ and $b'$ by the exact range of the piecewise linear function on an interval, the enclosure of $\breve x'=c\breve xp/\nu$ being computed directly from the box; $\underline{\mathcal K}_W$ by splitting each piece of $\mathcal M$ into $16$ subintervals, computing the lower end of the braces on each in interval arithmetic, and taking the smallest.
- Discarding: if one of (W1), (W2), (W3), (W4) (in regions 2 and 3 together with the lower bound of $Q$ in terms of $\tilde y^2$), (W5), (M) or $\mathcal U>0$ fails at every point of the box, or the corollary of Lemma W leaves no admissible eigenvalue, the box is discarded. Then the fourth item of Lemma P raises the lower end of $L$ to the lower end of $\mathrm{st}-bQ$ (twice); if afterwards it is at least the upper end of $L$, the box contains no point with $\mathcal U>0$ and is also discarded.
- Requirements: $w-m\ge0$; on the part of the box with $Q\ge0$ and on the part with $Q<0$ (only in region 1), the larger of the two lower bounds of Section 6 is required to be nonnegative; when the box contains $\psi=0$ (regions 1 and 3), the conditions at points with $\tilde y=0$ are also checked. In the first lower bound, the lower bound for $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q+g\nu\,\mathrm{st}$ is the best of termwise interval evaluation, the second item of Lemma P (on the part with $Q\ge0$) and the third item (on the part with $Q<0$).
- (D3): $u\in[\tfrac12,1]$ is split into $12$ pieces, and a piece that does not pass may be bisected again, up to $4$ levels (the two implementations' rules are given below); on each piece the enclosure of the bracket is the better of direct interval evaluation and the mean-value form on the box; a piece on which the upper end of some $w-m+\mu_i$ is below zero has no admissible eigenvalue and is skipped; $\vartheta_\circ$, $\sigma\ge0$ and the $\tau\ge0$ of the first item of Lemma P are given by floating-point computations at one point of the box, or $\tau$ may be taken as $C^+_{\mathrm A}/b$, and every such choice is valid.
- The box passes if the lower ends of all requirements are at least zero (that of the start condition positive), and is bisected otherwise; how the bisection direction is chosen affects only the number of boxes. A box that still does not pass at depth $60$ counts as a failure. The certificate holds if every box finally passes or is discarded.

**Two implementations and interval arithmetic (the two segments of $\mathcal U$).** Implementation II was written from the text of the proof alone, without the code of implementation I. The two have the same region variables, initial boxes, discarding conditions, splitting for $\underline{\mathcal K}_W$ and three damping routes; their other differences affect only which boxes pass and the number of boxes: the lower bounds are not combined in exactly the same way (implementation II also uses the third item of Lemma P on the route of (D3)), and the conditions at points with $\tilde y=0$ are written slightly differently, both being sufficient conditions for the requirements of Section 6; the pieces of (D3) are equal in $u$ in implementation I, where a piece that does not pass is bisected again, and equal in the angle $\phi\in[0,\tfrac\pi3]$ of $u=\cos\phi$ in implementation II, where a piece is bisected again only if its lower end lies in $[-0.02,0)$; the expansion point of the mean-value form, the choice of the bisection direction and when the evaluation of a box is stopped early also differ. Both run in the hardware's upward rounding mode and compute lower ends as $-((-a)\circ b)$; a square root takes the hardware result and then the adjacent floating-point numbers on both sides; when a product or quotient is not a number, or the divisor interval contains zero, the result is $(-\infty,+\infty)$, except that a divisor whose true value is known to be positive and whose interval has lower end zero gives the corresponding half-infinite interval; when the lower end of a requirement is not a number, the box fails; they are compiled so as to respect the run-time rounding mode and not to fuse multiplications and additions into one step. The constants are rounded outward to intervals from their numerators and denominators, and the ends of the segments are rounded outward. The two implementations take these interval primitives from the same source; the leaf boxes were not recomputed in exact rationals. Long segments are split along $c$ into pieces that are run separately, with $\bar c$ the right end of the $c$-segment given to the run (when implementation I splits a run further along $c$, the pieces keep this right end, which only enlarges the initial box); for each implementation the pieces join end to end into the whole segment, and adjacent pieces have bitwise identical common ends, which was checked in exact rationals.

**Numbers of boxes (the two segments of $\mathcal U$; describing one run only, not part of the proof).** The table below is one run of implementation II; everything passes, and no box fails or is left unfinished; the counts include discarded boxes and the intermediate boxes of bisection. On the first segment each of the three regions was run in four pieces along $c$, each of width $\tfrac1{200}$; on the second segment each region was also run in four pieces, each of width $\tfrac1{400}$; the start was one run per segment. In total there were $26$ runs and $30068110$ boxes, $4418$ seconds on one thread, and the largest depth used was $50$ (cap $60$). Implementation I, with its own pieces, made $37$ runs in total, also all passing, with $25012763$ boxes and largest depth $43$; the two choose expansion points and bisection directions differently, and so their counts differ. The sources of both implementations, the records of these runs, the exact checks of coverage and side conditions, and the records of the mutation tests and numerical searches below, together with commands to rebuild and rerun them, are kept at a fixed commit of the experiments repository. [Verification bundle](https://github.com/the-omega-institute/trureturing-experiments/tree/625bcb93471a4abc40b4fcdf201ddff4470c10fa/experiments/quantum-geometry/archives/klein64-one-cell-nine-twentieths)

| segment of $c$ | start | region 1 | region 2 | region 3 | maximal depth |
| --- | --- | --- | --- | --- | --- |
| $[\tfrac{21}{50},\tfrac{11}{25}]$ | $5$ | $7319812$ | $3937228$ | $6922734$ | $50$ |
| $[\tfrac{11}{25},\tfrac9{20}]$ | $1$ | $5000104$ | $2675436$ | $4212790$ | $47$ |

**Margins (numerical only).** The certificate requires only lower ends at least zero, and bisection stops just above zero, so the smallest lower end at the leaves is not a margin. The table below gives the minima found by adversarial searches at several $c$: of the lower bound for $E_{\mathcal U}$ used by the certificate (computed pointwise in floating point with the formulas of implementation I), divided by $L+\lvert Q\rvert+c^2\breve x\tilde y^2$, and of the true $E_{\mathcal U}$ of evidence (f), divided by the same quantity; the smaller of the minima found by the two searches is listed. The pointwise lower bound is at most $E_{\mathcal U}$, so both searches give only upper estimates of the infimum over the window of the lower bound used by the certificate, not lower bounds.

| $c$ | constants | minimum found by adversarial search (numerical only, not a lower bound) |
| --- | --- | --- |
| $0.42$ | first segment | $0.1137$ |
| $0.425$ | first segment | $0.0934$ |
| $0.43$ | first segment | $0.0827$ |
| $0.435$ | first segment | $0.0727$ |
| $0.44$ | first segment | $0.0414$ |
| $0.44$ | second segment | $0.0616$ |
| $0.445$ | second segment | $0.0499$ |
| $0.45$ | second segment | $0.0407$ |

These minima all lie in region 1, on the side with $Q<0$ where $\mathcal U$ is close to zero. The two values at $c=0.445$ and $0.45$ come from the true $E_{\mathcal U}$, the others from the pointwise lower bound.

Mutation tests (also describing runs only): on implementation II, on $c\in[0.42,0.425]$ of the first segment, with a time limit of $90$ to $150$ seconds per run. With $g$ replaced by $\tfrac43$, regions 2 and 3 fail and region 1 passes; regions 2 and 3 have true counterexamples: a numerical search finds states with $E_{\mathcal U}<0$, confirmed by recomputation from the matrices with fifty digits, for example $E_{\mathcal U}=-0.1216$ in region 2. With every use of $\mathcal U>0$ removed, region 1 fails and regions 2 and 3 pass; region 1 also has a counterexample: a numerical search finds a state satisfying all hypotheses except $\mathcal U>0$, with $E_{\mathcal U}=-0.233$, $\mathcal U=-0.60$ and $Q<0$ (computed in double precision, not recomputed with fifty digits). With $k$ multiplied by $\tfrac12$, region 1 fails, the failing box lying at $\breve x\to0$, $\theta_\perp\to1$, $Q<0$; a local search nearby found no true counterexample (normalised minimum $0.109$), so this only shows that the bound of the certificate is not tight enough there. With $k$ multiplied by $\tfrac54$, regions 1 and 3 only timed out within the limit and region 2 passed; regions 1 and 2 were also tried on $[0.435,0.44]$ and only timed out. With $b(0)$ replaced by $\tfrac45$, regions 1 and 3 were tried and only timed out within the limit. None of these runs had a failing box, and the numerical search (at $c=0.44$ for $k$ multiplied by $\tfrac54$, at $c=0.42$ for $b(0)\to\tfrac45$) found no $E_{\mathcal U}<0$ either; the runs that timed out did not finish, so it cannot be said that they would pass. With $k$ multiplied by $\tfrac54$ the start condition (S) fails: on the first segment at $c=\tfrac{11}{25}$, $L_0=L_Q(c)$ its left side is about $-0.105$ (exact rationals), and the start run of implementation I also fails under this mutation, so this mutation is detected by the start run. $b(0)$ affects only $\breve x<\tfrac1{10}$, while at the start $\breve x_0=c\sqrt{w_0}\ge\tfrac{21}{50}$, so (S) does not involve it; the mutation $b(0)\to\tfrac45$ is not detected.

**Side conditions (the two segments of $\mathcal U$, exact rationals).**

- (A1″) $\ell^2=16\ge12$, $g=\tfrac{513}{512}>1$, all knot values of $b$ exceed $\tfrac12$ (the smallest are $0.89923$ and $0.85787$), and $12-21\bar c^2>0$ (it decreases with $\bar c$ and equals $7.7475$ at $\bar c=\tfrac9{20}$). Fact 3 (ii) is not used on these two segments, so $48-138\bar c^2>0$ is not necessary (at $\bar c=\tfrac9{20}$ it equals $20.055$).
- (S) For every $c$ in the segment and every $L_0\in[0,L_Q(c)]$, with $w_0=1+\tfrac14L_0$, require $b(c\sqrt{w_0})(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}>0$. The start runs of both implementations verify it in interval arithmetic (implementation II computed $5$ and $1$ boxes on the two segments); in addition the range of $(c,L_0)$ was divided into a rational grid ($40\times20$ cells on the first segment, $20\times20$ on the second), and a lower bound of the left side was computed in exact rationals on each cell; all are positive, the smallest being $0.065780$ and $0.097057$ (these depend on the grid).

(A1″) is used in Lemma 6X, and (S) only at the start (Section 8).

## Proof of the theorem

Let $0<c\le\tfrac9{20}$ and $\mathsf z_0>4$, and let the eight cells be an arbitrary sequence of such eight cells; take the constants (and on the last two segments and on the two segments of $\mathcal U$ also $b$) of the segment containing $c$ (if $c$ is a common end of two segments, either one: for $c=\tfrac{21}{50}$ either $\mathcal P$ or $\mathcal U$, for $c=\tfrac{11}{25}$ either segment of $\mathcal U$; once chosen, the same segment is used along the whole trajectory). For $c$ in the first five segments use the potential $\mathcal V$ and Lemmas 4 and 6; for $c$ in the last two segments use the potential $\mathcal P$, Fact 5 and Lemmas 4′ and 6′; for $c$ in the two segments of $\mathcal U$ use the potential $\mathcal U$ and Lemmas W, E, D, P and 6X. Suppose the first share does not win. Since $\tfrac9{20}<\sqrt{4/7}$, Fact 3 gives $\mathsf z_n\le r_Q(c)$ for every $n\ge0$, that is $L_n\le L_Q(c)$. Write $\mathcal V_n=\mathcal V(\mathsf S_n)$, $\mathcal P_n=\mathcal P(\mathsf S_n)$, $\mathcal U_n=\mathcal U(\mathsf S_n)$, and similarly $\nu_n$ and so on.

**Start, $n=0$.** $L_0=\mathsf z_0-4>0$. The three blocks of $\mathsf S_0$ are $A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$, $B=c\,\mathbf a_0\mathbf f_5^{\!\top}$ and $D=\mathbf f_5\mathbf f_5^{\!\top}$, so $\boldsymbol\beta_0=c\,\mathbf a_0$, $\breve x_0=\tfrac c2\sqrt{\mathsf z_0}$ and $\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$. $(\mathbf a_0\mathbf a_0^{\!\top})_0=\tfrac14\mathsf z_0T_{\mathbf e}$; write $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$.

- Fact 2 of J.5.21 with $\rho=\rho_0/\gamma_2$: $Q(\rho)=\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0=\tfrac34\mathsf z_0^2-3\mathsf z_0=\tfrac34\mathsf z_0L_0$, so $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$.
- $X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$. $\tilde X_0$ is the orthogonal projection of $X_0$ removing the direction $T_{\mathbf e}$, so $\tilde X_0$ is the projection of $\varepsilon\Delta_0$, and $\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$.
- $\breve x_0=\tfrac c2\sqrt{4+L_0}\le\tfrac c2\sqrt{4+L_Q(c)}$.

Dropping the nonnegative $\tfrac34bc^2\mathsf z_0L_0$ from $bQ_0$,

$$
\mathcal V_0\ \ge\ L_0+\lVert\Delta_0\rVert^2\Bigl[b(1-c^2)-kc^3\varepsilon^2\,\tfrac12\sqrt{4+L_Q(c)}\Bigr]\ \ge\ L_0>0,
$$

where the bracket is positive by (A3).

On the last two segments: $w_0=1+\tfrac14L_0$ and $\breve x_0=c\sqrt{w_0}$; write $\delta=\lVert\Delta_0\rVert^2$ and $b_0=b(w_0-1,\breve x_0)$. Since $0<L_0\le L_Q(c)$, $(w_0-1,\breve x_0)\in\mathcal D$ and $b_0>b_{\mathrm B}>0$. By the three items above, $Q_0\ge(1-c^2)\delta$ and $\mathrm{st}_0\le kc^2\breve x_0\tilde y_0^2\le kc^3\varepsilon^2\sqrt{w_0}\,\delta$; dropping the nonnegative multiples of $\tfrac34c^2\mathsf z_0L_0$ from $b_0Q_0$ and $b_{\mathrm B}Q_0$,

$$
\mathcal P_{\mathrm A,0}\ \ge\ L_0+\delta\bigl[b_0(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr],\qquad \mathcal P_{\mathrm B,0}\ \ge\ L_0+(b_0-b_{\mathrm B})\breve x_0^2+\delta\bigl[b_{\mathrm B}(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr].
$$

By (W4) (with $n=0$ and $\nu_0=1+4c^2w_0$) and $Q_0\ge(1-c^2)\delta$, $0\le\delta\le\delta_{\max}$, with $\delta_{\max}$ as in the start conditions of Section 7. The right side of the second inequality is linear in $\delta$, so its minimum on $[0,\delta_{\max}]$ is attained at an end. By (A3′) the bracket of the first inequality is positive and its right side is at least $L_0>0$; the right side of the second is positive at both $\delta=0$ and $\delta=\delta_{\max}$. So $\mathcal P_0=\min(\mathcal P_{\mathrm A,0},\mathcal P_{\mathrm B,0})>0$.

On the two segments of $\mathcal U$: $w_0=1+\tfrac14L_0$ and $\breve x_0=c\sqrt{w_0}$; write $\delta=\lVert\Delta_0\rVert^2$. By the three items above, $Q_0\ge(1-c^2)\delta$ and $\mathrm{st}_0\le kc^2\breve x_0\tilde y_0^2\le kc^3\varepsilon^2\sqrt{w_0}\,\delta$; since $b(\breve x_0)>0$, dropping the nonnegative $\tfrac34b(\breve x_0)c^2\mathsf z_0L_0$ from $b(\breve x_0)Q_0$,

$$
\mathcal U_0\ \ge\ L_0+\delta\bigl[b(c\sqrt{w_0})(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr]\ \ge\ L_0>0,
$$

where the bracket is positive by the start condition (S) (since $0<L_0\le L_Q(c)$).

**Induction.** First five segments: let $L_n>0$ and $\mathcal V_n>0$. By Fact 2, $\mathsf S_n$ satisfies the memory inequalities and $\boldsymbol\beta_n\ne0$ ($\breve x_n>0$); together with $L_n\le L_Q(c)$ and $L_{n+1}\le L_Q(c)$, Lemma 5 gives (W1) to (W4). By Lemma 6, $\mathcal V_{n+1}\ge g\,\mathcal V_n>0$ and $L_{n+1}>0$. So $\mathcal V_n\ge g^n\mathcal V_0$ for every $n\ge0$. Last two segments: let $L_n\ge0$ and $\mathcal P_n>0$. In the same way Fact 2 and Lemma 5 give $\breve x_n>0$ and (W1) to (W4); Fact 2 applied to beat $n+1$ gives $\breve x_{n+1}^2\le c^2w_{n+1}$. By Lemma 6′, $L_{n+1}\ge0$ and $\mathcal P_{n+1}\ge g\,\mathcal P_n>0$. So $\mathcal P_n\ge g^n\mathcal P_0$ for every $n\ge0$. The two segments of $\mathcal U$: let $L_n\ge0$ and $\mathcal U_n>0$. In the same way Fact 2 and Lemma 5 give $\breve x_n>0$ and (W1) to (W4), and $\mathsf S_n$ satisfies the memory inequality. By Lemma 6X, $L_{n+1}\ge0$ and $\mathcal U_{n+1}\ge g\,\mathcal U_n>0$. So $\mathcal U_n\ge g^n\mathcal U_0$ for every $n\ge0$.

**Contradiction.** By (W4), $Q_n\le L_Q(c)\nu_n$; by (W2) and (W1), $\nu_n\le1+4c^2w_n\le1+c^2(4+L_Q(c))$. Also $kc^2\breve x_n\tilde y_n^2\ge0$, so

$$
\mathcal V_n\ \le\ L_n+bQ_n\ \le\ L_Q(c)+b\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

and $\mathcal V_n$ is bounded; but $g>1$ and $\mathcal V_n\ge g^n\mathcal V_0\to\infty$, a contradiction. The last two segments are the same: write $b_n=b(w_n-1,\breve x_n)$; $(w_n-1,\breve x_n)\in\mathcal D$, so $0<b_n\le b_{\max}$ and $b_nQ_n\le b_{\max}L_Q(c)\nu_n$; also $\mathrm{st}_n\ge0$, so

$$
\mathcal P_n\ \le\ \mathcal P_{\mathrm A,n}\ \le\ L_n+b_nQ_n\ \le\ L_Q(c)+b_{\max}L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

which contradicts $\mathcal P_n\ge g^n\mathcal P_0\to\infty$. The two segments of $\mathcal U$ are the same: the knot values of $b$ are at most $1.0977$, so $0<b(\breve x_n)\le1.0977$ and $b(\breve x_n)Q_n\le1.0977\,L_Q(c)\nu_n$ (the left side is negative when $Q_n<0$); also $\mathrm{st}_n\ge0$, so $\mathcal U_n\le L_n+b(\breve x_n)Q_n\le L_Q(c)+1.0977\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr)$, which contradicts $\mathcal U_n\ge g^n\mathcal U_0\to\infty$. So at some beat $\mathsf z_n>r_Q(c)$, and by item 3 of Result 8 of J.5 the first share wins. ∎

On the segment $[\tfrac{33}{100},\tfrac7{20}]$ and on the last two segments $g=\tfrac{129}{128}$, and on the two segments of $\mathcal U$ $g=\tfrac{513}{512}$; both are very close to $1$, and the bound this argument gives on the number of beats needed to leave the window is poor; on the reachable trajectories tried in evidence (c), the ratio $\mathcal V'/\mathcal V$ inside the window was at least about $1.39$, and the ratios $\mathcal P'/\mathcal P$ seen in the adversarial search of evidence (d) were at least $1.175$ (`NUM`).

## What is not yet proved

- The full model. When the adversary chooses the bases of both shares freely at every beat, the statement that the pure-state threshold is exactly $\tfrac15$ is proved only on $0<c\le\tfrac38$ (J.5.22 proves $0<c\le\tfrac1{10}$, and [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) gives $0<c\le\tfrac38$ by a computer-assisted proof) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of J.5.20); on $\tfrac38<c<\tfrac{39}{40}$ it is still not proved (Section 9 of J.5.16). The argument of this page uses that the cross-sheet block is one vector $\boldsymbol\beta$ and the coordinates fixed by $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$; when the second share spreads out, all of this has to be replaced by a treatment like that of Sections 3 to 5 of J.5.22; J.5.24 combines the two and does this on $0<c\le\tfrac38$.
- Larger $c$ in this model. On $\tfrac9{20}<c<1$ this page proves nothing; of this range, $\tfrac{23}{40}\le c\le\tfrac{39}{40}$ is proved in [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) (computer-assisted proof, with another potential, a region and properties of the states on the trajectory), and $0<1-c\le\tfrac1{40}$ is covered by Theorem P⁺ of J.5.20 (this model is a special case of the full model); the two join at $c=\tfrac{39}{40}$, so in this model only $\tfrac9{20}<c<\tfrac{23}{40}$ remains unproved. The certificate for $\mathcal U$ has been run only for $c\le\tfrac9{20}$, not for larger $c$. For $c\ge\sqrt{4/7}$ the second condition of item 3 of Result 8 of J.5 gives no conclusion, and the window argument of this page does not apply there (on $\tfrac7{10}\le c\le\tfrac{39}{40}$, J.5.25 uses the window given by Theorem U of Section 8 of J.5.13 instead).
