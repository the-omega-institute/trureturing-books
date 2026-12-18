# J.5.23 The Pure-State Threshold up to Retention $\tfrac7{20}$ When the Second Share Occupies One Cell {#sec-klein64-threshold-one-cell}

The conjecture of Section 9 of [J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) says: for a pure state with $\gamma_2<\tfrac15$ the first share wins. When the adversary chooses arbitrary eight cells split by share at every beat, it is proved on $0<c\le\tfrac{38}{125}$ ([J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) proves $0<c\le\tfrac1{10}$, and [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) extends this to $0<c\le\tfrac{38}{125}$ by a computer-assisted proof) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of [J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one)), and it is not proved on $\tfrac{38}{125}<c<\tfrac{39}{40}$. This page looks at a narrower adversary: the component of the pure initial state in the second share lies in one cell $\mathbf f_5$, and the basis of the second share that the adversary takes at every beat contains $\mathbf f_5$; then the block of the second share stays a multiple of $\mathbf f_5\mathbf f_5^{\!\top}$, and in effect the adversary only chooses the basis of the first share. This is a restriction on the adversary, not a result about the full model: in the full model the adversary also chooses the basis of the second share freely, the block of the second share can spread out, and the argument of this page does not cover it. This model is the reduced case mentioned in Section 1 of J.5.22, so on $0<c\le\tfrac1{10}$ its conclusion is already given by J.5.22, and on $0<c\le\tfrac{38}{125}$ also by J.5.24; the model here is narrower and the range wider: for $0<c\le\tfrac7{20}$, in this model, a pure initial state with $0<\gamma_2<\tfrac15$ makes the first share win against every sequence of such eight cells (the theorem of Section 1); for $\tfrac15\le\gamma_2<1$ the adversary keeps the first share from winning by taking one and the same set of such eight cells at every beat (Corollary F in Section 7 of J.5.16), so in this model the pure-state threshold is exactly $\tfrac15$ (the corollary of Section 1). The proof follows the potential-function argument of J.5.22: if the first share does not win, item 3 of Result 8 of J.5 confines the weight ratio at every beat to the window $(4,r_Q(c)]$; inside the window the potential $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$ is multiplied by at least a constant $g>1$ per beat, and it is also bounded there; the two facts contradict each other. Unlike J.5.22, the coordinates are fixed by the component $m=\tfrac13\mathbf e^{\!\top}X\mathbf e$ of the first share along the cross-sheet direction $\mathbf e$ (Section 3), so the expansion of the next beat is an exact identity; the one-beat inequality finally reduces to a system of scalar inequalities, which is verified box by box with interval arithmetic and bisection for three sets of constants on five segments of retention rates (Section 7). As for the conjecture at the end of J.5.16, this page proves its analogue on $0<c\le\tfrac7{20}$ only for this narrower adversary: on the beat where a gate sequence changes frame, the basis it gives to the second share does not contain $\mathbf f_5$, so gate sequences are in general not a special case of this model; for the full model $\tfrac{38}{125}<c<\tfrac{39}{40}$ remains a conjecture (Section 9).

Evidence. The theorem is a computer-assisted proof. Its structure, namely Facts 1 to 4, Lemmas 4 to 6 and the argument of Section 8, is a manual derivation; Lemmas 1, 2, 3 are identities, derived by hand and also checked by symbolic computation (exact computation: $\mathbf e$ is the first coordinate vector, $\mathbf r$ a general vector in the orthogonal complement of $\mathbf e$, in Lemma 3 a vector along one coordinate direction, because all quantities there are invariant under rotations fixing $\mathbf e$; $R_\perp$ a general traceless symmetric matrix on the orthogonal complement of $\mathbf e$; all residuals are zero). The remaining system of scalar inequalities (Section 7) is verified with interval arithmetic and bisection for three sets of constants on five segments covering $0\le c\le\tfrac7{20}$, by two independently written implementations: in the first, the endpoints are double-precision floating-point numbers moved outward by one unit in the last place at every step; it verifies all five segments, and the same formulas were rechecked with integer fixed-point interval arithmetic (endpoints are exact rationals) on the four segments with $c\le\tfrac{33}{100}$, all passing; the second is written separately from the formulas of this page, runs under the hardware's upward rounding, and verifies all five segments and all three regions, all passing. The formulas of both implementations were compared at several thousand random points with a further independently written floating-point implementation; the relative differences (difference divided by $1+\lvert$reference$\rvert$) are at most $5\times10^{-14}$. The side conditions (A1)(A2)(A3) and the numbers of Fact 3 are checked in exact rational arithmetic (square roots replaced by rational upper bounds). The corollary is a manual derivation. The results relied on are: the second condition of item 3 of Result 8 of J.5 (manual derivation, a premise of this page); Lemma 20, example (2), Theorem F and Corollary F in Section 7 of J.5.16; Facts 1, 2 and 5 in Section 2 of J.5.21. Numerical tests (`NUM`): (a) the lower bound of Lemma 4 compared with the true beat on general states (not required to be reachable, with an arbitrary basis of the first share): a hill-climbing search at $c=0.1,0.2,0.3,0.32,0.35$, and about $5600$ to $6000$ random states plus twelve hill climbs at each of $c=0.1,0.2,0.3,0.3001,0.33,0.3301,0.35$; the worst points were recomputed from the matrices with forty digits, and the maximum of the lower bound minus the true value, divided by the scale, is negative in every case (between $-6.5\times10^{-9}$ and $-1.2\times10^{-11}$ in the hill-climbing search). (b) A direct adversarial search for Lemma 6: on general states satisfying (W1) to (W4) and $\mathcal V>0$, minimising $E$ over arbitrary eight cells, no negative value at $c=0.1,0.25,0.3,0.32,0.33,0.35$; the smallest $\mathcal V'/\mathcal V$ seen lies between $1.309$ and $1.455$. (c) Reachable trajectories: pure initial states, $\mathsf z_0-4$ from $10^{-8}$ to near $L_Q(c)$, at every beat the adversary takes, among thirty-odd candidate bases, the one minimising $\mathcal V'$ or $\mathcal V'/\mathcal V$ (one set of tests adds eighty steps of local hill climbing on the basis); forty trajectories at each of $c=0.1,0.2,0.3,0.32,0.35$ and twenty-four at each of $c=0.15,0.25,0.33,0.35$, with no violation: inside the window $\mathcal V>0$, $\mathcal V'\ge g\mathcal V$ and $L>0$, and every trajectory leaves the window within twenty-eight beats; the smallest $\mathcal V'/\mathcal V$ inside the window at $c=0.35$ is $1.3948$. All conclusions start from the way J.5 attaches the labels to the retaining gate (`MODEL`).

**Notation.** From [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat), with the same meaning: the retention rate $c=1-\eta$, the diagonal blocks $A,D$ and the cross-sheet block $B$, and $r_Q(c)$ of item 3 of Result 8. From [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant), with the same meaning: $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$ of Section 8; "win" means that the weight of the lighter share tends to zero. From [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one), with the same meaning: $\varepsilon=1-c$. From J.5.16, with the same meaning: the eight cells split by share $\mathbf f_1,\dots,\mathbf f_8$ of Section 7 (the first four in the first share) and $\operatorname{diag}$, $\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$ ($\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$), $\lambda_i(\cdot)$ (the $i$-th largest eigenvalue), Lemma 20, example (2), Theorem F, Corollary F and its $\mathsf r_1,\mathsf r_2$. From [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum), with the same meaning: $(\cdot)_0$ of Section 2 (the traceless part of a matrix on the first share), $Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ and Facts 1, 2, 5. The symbols $\boldsymbol\beta,w,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp$ of Section 6 of J.5.21 are taken on this page with the definitions of Section 3; the block of the second share is $\mathbf f_5\mathbf f_5^{\!\top}$, and they agree with those of J.5.21. The symbols $L,X,\breve u,\nu,Z,\mathcal G$ of Section 2, $\mathbf p,p,\varpi$ of Fact 4 (e) in Section 3, $\mathbf e'=\mathbf p/p$ of Section 6 and $\mathbf a_0,\Delta_0$ of Section 7 of [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) are taken on this page with the definitions of Sections 2, 3 and 8; when the block of the second share is $\mathbf f_5\mathbf f_5^{\!\top}$ ($\breve s=0$ and $\mathbf u=\mathbf f_5$ there) they agree with those of J.5.22. The other symbols introduced here are local to this page and unrelated to letters of the same name in J.5, J.5.13, J.5.15, J.5.16, J.5.21 and J.5.22: $L_Q,f_Q,m,\tilde X,\tilde y,\theta_\perp,\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m,\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+,b,k,g,\ell,\mathcal V,E,E_-,a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,\mathrm{BL}_-,\varphi,\bar c,w_{\max},\hat x,\hat y,\hat m,\varsigma,\psi,\xi,G,\hat{\mathbf r},\mathbf e'_\perp,N,M,\mu_1,\mu_2,\mu_3$, the variables $r,s,t$ (in Facts 3 and 4), and the labels (F1)(F2)(F3), (W1) to (W4), (A1)(A2)(A3). $\lVert\cdot\rVert$ is the Frobenius norm, $\lVert\cdot\rVert_{\mathrm{op}}$ is the operator norm, $\lvert\cdot\rvert$ is the length of a vector, and $\langle\cdot,\cdot\rangle$ is the Frobenius inner product; $\succeq$ between matrices is the positive semidefinite order.

## The model and the results

One beat is written as in Section 7 of J.5.16: $\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$, $\rho_{n+1}=\mathsf S_n^2$, with $\operatorname{diag}$ taken in the eight cells of beat $n$. The initial state is pure, $\rho_0=vv^{\!\top}$, $\lVert v\rVert=1$, $\mathsf z_0=\gamma_1/\gamma_2$.

**Model (the second share occupies one cell).** Suppose $\Pi_2v$ is parallel to a fixed unit vector $\mathbf f_5$ of the second share; when $\gamma_2>0$, choose the sign of $\mathbf f_5$ so that $\Pi_2v=\sqrt{\gamma_2}\,\mathbf f_5$. At every beat the eight cells are split by share, the four cells of the second share contain $\mathbf f_5$, and the four cells of the first share are arbitrary. This is a restriction on the adversary. Under it, every $\rho_n$ and $\mathsf S_n$ vanishes outside the five-dimensional subspace spanned by the first share and $\mathbf f_5$, the block of the second share is a multiple of $\mathbf f_5\mathbf f_5^{\!\top}$, and the cross-sheet block has the shape $\boldsymbol\beta\mathbf f_5^{\!\top}$: this holds for $\rho_0$; in eight cells containing $\mathbf f_5$, $\operatorname{diag}$ maps $\mathbf f_5\mathbf f_5^{\!\top}$ to itself, sends the cross-sheet block to zero and maps matrices on the first share to matrices on the first share; squaring also preserves the subspace. So the choice of the other three cells of the second share does not affect the trajectory, and in effect the adversary only chooses the basis of the first share. Below, "such eight cells" means eight cells split by share whose second share contains $\mathbf f_5$.

The weight ratio, the action of the eight cells and all quantities below do not depend on an overall positive factor, so, as in J.5.22, each $\mathsf S_n$ is replaced by its multiple divided by $\operatorname{Tr}D_{\mathsf S_n}$ and still written $\mathsf S_n$. Then $D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$, $B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$ ($\boldsymbol\beta_n$ in the first share), and $\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$; $\mathsf z_n$ is also the weight ratio of $\rho_n$, because $\operatorname{diag}$ preserves the trace of each share.

**Theorem (the model in which the second share occupies one cell; computer-assisted proof).** Let $0<c\le\tfrac7{20}$, and let the pure initial state $\rho_0=vv^{\!\top}$ satisfy $0<\gamma_2<\tfrac15$ (so $\Pi_2v\ne0$), that is $\mathsf z_0>4$, with $\Pi_2v$ parallel to $\mathbf f_5$. Then the first share wins against every sequence of such eight cells.

**Corollary (the threshold is exactly $\tfrac15$; manual derivation).** Let $0<c\le\tfrac7{20}$, and let the pure initial state $\rho_0=vv^{\!\top}$ have $\Pi_2v$ parallel to $\mathbf f_5$. Then it makes the first share win against every sequence of such eight cells if and only if $\gamma_2<\tfrac15$.

*Proof.* For $0<\gamma_2<\tfrac15$ this is the theorem; for $\gamma_2=0$ the second share stays zero; for $\gamma_2=1$ the first share stays zero and the second share wins. Let $\tfrac15\le\gamma_2<1$. Take one set of eight cells: the four cells of the first share give $\Pi_1v$ equal amplitudes, and the four cells of the second share contain $\mathbf f_5$; these are such eight cells, and $v$ occupies only the cell $\mathbf f_5$ in the second share. Use them at every beat. In the notation of Corollary F in Section 7 of J.5.16, $\mathsf r_1=\tfrac14$ and $\mathsf r_2=1$; Corollary F says that the first share wins if and only if $\gamma_2<\mathsf r_1/(\mathsf r_1+\mathsf r_2)=\tfrac15$, and that on this shape with equal amplitudes on five cells the second share wins for $\gamma_2>\tfrac15$ and neither share wins for $\gamma_2=\tfrac15$. For $\gamma_2=\tfrac15$ these eight cells are the minimising eight cells of Lemma 20 of J.5.16, the trajectory is the tying orbit of example (2) of J.5.16, and the weight ratio stays at $4$ (the states on the trajectory are combinations of the identity on these five cells and $vv^{\!\top}$, so the five diagonal entries are equal). ∎

The skeleton of the proof is as follows.

1. The window (Section 2). Suppose the first share does not win. By item 3 of Result 8 of J.5, at every beat $\mathsf z_n\le r_Q(c)$, that is $L_n=\mathsf z_n-4\le L_Q(c)=r_Q(c)-4$.
2. The potential (Section 5). $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$, with constants $b,k,g$ chosen by the segment containing $c$ (the table of Section 7). Lemma 4 reduces "$\mathcal V'\ge g\mathcal V$" to a scalar lower bound $E_-\ge0$.
3. Cases and the certificate (Sections 6 and 7). Under the constraints (W1) to (W4) given by the window, three regions are distinguished by the sign of $Q$ and by $\tilde y/\breve x$; in each region the inequalities needed for $E_-\ge0$ are verified box by box with interval arithmetic. Lemma 6: $\mathcal V>0$ implies $\mathcal V'\ge g\mathcal V$.
4. Start and contradiction (Section 8). $\mathcal V_0\ge L_0>0$, so $\mathcal V_n\ge g^n\mathcal V_0\to\infty$, while inside the window $\mathcal V_n$ is bounded.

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

$\tfrac7{20}<\sqrt{4/7}$, because $\tfrac{49}{400}<\tfrac47$. For example $L_Q(\tfrac7{20})\approx0.72641$, and the bound of (ii) is $\tfrac{225\cdot0.1225}{31.095}\le0.88640$.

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

Take constants $b\ge\tfrac12$, $k>0$, $g>1$ (given by the table of Section 7 according to the segment containing $c$), and set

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

## Constraints inside the window and the one-beat lemma

**Lemma 5 (constraints inside the window; manual derivation, using only Facts 1 and 2).** Let $\mathsf S$ satisfy the two memory inequalities of Fact 2, $\boldsymbol\beta\ne0$, $0\le L\le L_Q(c)$, and $L'\le L_Q(c)$ after one beat. Then

- (W1) $0\le L\le L_Q(c)$;
- (W2) $\breve x^2\le c^2w$;
- (W3) $w+3m\ge4\breve x^2/c$, in particular $w+3m\ge0$;
- (W4) $Q\le L_Q(c)\,\nu-2L-\tfrac14L^2$.

*Proof.* (W1) is the hypothesis. (W2): $4\breve x^2=\breve u\le c^2\mathsf z=4c^2w$. (W3): $\mathbf e^{\!\top}A\mathbf e=w+3m$, and $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ gives $\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$. (W4): by (F1), $Q=L'\nu-2L-\tfrac14L^2\le L_Q(c)\nu-2L-\tfrac14L^2$. ∎

By (W4) and the first formula of Lemma 2, $12m^2\le L_Q(c)\nu+12\breve x^2$ and $\tilde y^2\le L_Q(c)\nu+12\breve x^2$; by (W2), $\nu\le1+4c^2w$. The initial boxes of Section 7 come from these.

**Cases.** Take a constant $\ell$ with $\ell^2\ge12$. Let $\breve x>0$ and $\tilde y>0$.

- If $Q<0$, then by the first formula of Lemma 2, $m^2<\breve x^2$ and $\tilde y^2<12\breve x^2\le\ell^2\breve x^2$.
- Region 1: $\lvert m\rvert\le\breve x$ and $\tilde y\le\ell\breve x$. It contains every point with $Q<0$. Write $\varphi=kc^2/b$ (when $Q<0$) and $\varphi=\min\bigl(kc^2/b,\ Q/(\breve x\tilde y^2)\bigr)$ (when $Q\ge0$). Required: $\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\ge0$, $C_Q\ge0$, $\mathrm{BL}_-\ge0$, where $\mathrm{BL}_-=1+w-1/b-c^2F_Q/\nu$.
- Region 2: $\tilde y\ge\ell\breve x$. Write $\xi=\breve x/\tilde y\le1/\ell$. By the first formula of Lemma 2, $Q=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)\ge\tilde y^2(1-12/\ell^2)\ge0$. Required: $C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$, $C_Q\ge0$.
- Region 3: $\lvert m\rvert>\breve x$ and $\tilde y<\ell\breve x$. Then $Q\ge\tilde y^2$. Required: $C_Q+\mathcal R/\tilde y^2\ge0$, $C_Q\ge0$.

The three regions cover every point with $\breve x>0$ and $\tilde y>0$ (points on the boundaries are covered twice, which does not matter). In all three regions $2(w-m)\ge0$ and $\mathrm{den}>0$ are also required.

**Lemma 6 (the one-beat lemma; manual derivation, with the certificate and the side conditions of Section 7 as premises).** Let $c$ lie in one of the segments of the table of Section 7, take the constants of that segment, and suppose the certificate of that segment and (A1)(A2) hold. If $\mathsf S$ satisfies (W1) to (W4), $\breve x>0$ and $\mathcal V(\mathsf S)>0$, then $\mathcal V(\mathsf S')\ge g\,\mathcal V(\mathsf S)$; if moreover $L>0$, then $L'>0$.

*Proof.* First let $\tilde y>0$. The point lies in some region, and there the certificate gives all requirements of that region, including $w-m\ge0$ and $\mathrm{den}>0$; together with (W1)(W3) the hypotheses of Lemma 4 hold, and $E\ge E_-$. $\mathcal V>0$ means $b(-Q)<L-kc^2\breve x\tilde y^2$.

- Region 1, $Q<0$: since $C_Q\ge0$, $C_QQ\ge-\tfrac{C_Q}bL+\tfrac{C_Q}bkc^2\breve x\tilde y^2$. The coefficient of $L$ is $2-g\nu+\tfrac14L-C_Q/b=2+\tfrac14L-1/b-c^2F_Q/\nu=\mathrm{BL}_-$. Dropping $bc^2P_m/\nu\ge0$, $E_-\ge L\,\mathrm{BL}_-+\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Qkc^2/b\bigr]\ge0$.
- Region 1, $Q\ge0$: $C_QQ\ge C_Q\,\breve x\tilde y^2\varphi$; by (A2), $2-g\nu+\tfrac14L\ge0$. So $E_-\ge\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]\ge0$.
- Region 2: $E_-\ge\tilde y^2\bigl[C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\bigr]\ge0$, again using (A2) and $P_m\ge0$.
- Region 3: $C_QQ\ge C_Q\tilde y^2$, and $E_-\ge\tilde y^2\bigl[C_Q+\mathcal R/\tilde y^2\bigr]\ge0$, again using (A2) and $P_m\ge0$.

Now let $\tilde y=0$. Then $\mathbf r=0$ and $R_\perp=0$, so $j_1=j_2=0$, $y_1=y_2=0$, $\mathrm{Cre}=0$ and $\mathcal R=0$. Such a point lies in a box of region 1 or region 3 (the range of $\tilde y/\breve x$ in those boxes contains $0$), and there the certificate gives $C_Q\ge0$, $w-m\ge0$, $\mathrm{den}>0$, and in region 1 also $\mathrm{BL}_-\ge0$; Lemma 4 gives $E\ge E_-=L(2-g\nu+\tfrac14L)+C_QQ+bc^2P_m/\nu$. For $Q\ge0$ this is nonnegative by (A2); for $Q<0$ the point lies in region 1, $b(-Q)<L$, and as above $E_-\ge L\,\mathrm{BL}_-\ge0$. So in every case $E\ge0$, that is $\mathcal V'\ge g\mathcal V$.

The second claim. For $Q\ge0$, (F1) gives $\nu L'\ge2L>0$. For $Q<0$, $b(-Q)<L-kc^2\breve x\tilde y^2\le L$, and $b\ge\tfrac12$ from (A1) gives $-Q<L/b\le2L$, so $\nu L'>2L+Q>0$. ∎

Lemma 6 holds for general states satisfying (W1) to (W4), not only reachable ones; the pure initial state is used only at the start (Section 8).

## The certificate

**Parameters.** The retention rates are split into five segments, with constants from the table below (the same constants serve the first three segments). All constants are dyadic rationals.

| segment of $c$ | $b$ | $k$ | $g$ | $\ell$ |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$, $[\tfrac1{10},\tfrac14]$, $[\tfrac14,\tfrac3{10}]$ | $\tfrac{11}{16}$ | $40$ | $\tfrac{33}{32}$ | $4$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $\tfrac{25}{32}$ | $36$ | $\tfrac{65}{64}$ | $4$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $\tfrac{51}{64}$ | $34$ | $\tfrac{129}{128}$ | $\tfrac72$ |

**The inequalities to verify.** For every segment and every region, verify at every point of the region satisfying (W1) to (W4):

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

**Interval arithmetic.** Both implementations compute every quantity as an interval containing its true value.

- The first: the endpoints are double-precision floating-point numbers, that is dyadic rationals. After every addition, subtraction, multiplication, division and square root, the lower end is moved to the adjacent floating-point number towards $-\infty$ and the upper end to the adjacent one towards $+\infty$. By IEEE 754 these five operations are correctly rounded (error at most half a unit in the last place), so the moved interval contains the true value; this relies on the square root of the numerical library used also being correctly rounded. The constants $b,k,g,\ell$ are dyadic and represented exactly; the ends of the segments are rounded outward, and constants such as $\tfrac23$ that are not representable are taken as outward enclosing intervals. Square roots are applied only to quantities known to be nonnegative; a negative lower end is clipped to zero, and a negative upper end gives a not-a-number, so the box fails. When a product in a multiplication is not a number (zero times infinity), the lower end is taken as $-\infty$ and the upper end as $+\infty$; division by an interval containing zero gives $(-\infty,+\infty)$. If the lower end of any requirement is not a number, the box fails. The bisection depth is capped at $60$, and the cap was never reached. The same formulas were recomputed with integer fixed-point interval arithmetic: the endpoints are exact rationals, integers divided by $2^{72}$, rounded outward at every step; it passes on the four segments with $c\le\tfrac{33}{100}$ and all three regions.
- The second: written separately from the formulas of this page, without the code of the first. The whole program runs in the hardware's upward rounding mode, and lower ends are computed as $-((-a)\circ b)$; a square root takes the hardware result and then the adjacent floating-point numbers on both sides, which gives an enclosure in any rounding mode; when a product or quotient is not a number, or the divisor interval contains zero, the result is $(-\infty,+\infty)$; it is compiled so as to respect the run-time rounding mode and not to fuse multiplications and additions into one step. The bisection depth is capped at $80$, and the cap was never reached. In region 1 the lower bound of $\varphi/c^2$ is $\min\bigl(k/b,\ \max(Q,0)/(c^2\breve x\tilde y^2)\bigr)$, and $k/b$ when $Q<0$ on the whole box.

**Rigour of the initial boxes.** In the first implementation the upper end of $w-1$ is the interval upper end of $L_Q(\bar c)$, divided by $4$ and multiplied by $1+10^{-12}$; the other upper ends are computed in ordinary floating point and then multiplied by a relative margin: $225/(48-138\bar c^2)$ by $1+10^{-12}$, $\hat m_{\max}$ and $\hat y_{\max}$ by $1+10^{-9}$, and the upper end of $\hat x$ is $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$. The relative error of these few floating-point operations is of order $10^{-16}$, far below the margins. In the fixed-point recomputation the square roots in $\hat m_{\max}$ and $\hat y_{\max}$ are floating-point values with a margin of at least $10^{-6}$ added, and the other upper ends are computed in rational arithmetic rounded upward. The second implementation derives the initial boxes independently with outward-rounded interval arithmetic, and the boxes of the first contain them. For example, on the segment $[\tfrac{33}{100},\tfrac7{20}]$:

| upper end | first | second |
| --- | --- | --- |
| $w-1$ | $0.1816033823996$ | $0.1816033823994$ |
| $\hat x$ | $1.09081$ | $1.08702$ |
| $\hat y$ | $5.07275$ | $5.06010$ |
| $\hat m$ | $1.46438$ | $1.46073$ |

**Numbers of boxes (describing one run only, not part of the proof).** The table below is one run of the first implementation; everything passes and no box fails; the counts include the trial child boxes evaluated when choosing the bisection direction. Another bisection strategy gives other counts: on the last segment the second implementation evaluated $11533003$ boxes over the three regions together.

| segment of $c$ | boxes, region 1 | region 2 | region 3 | maximal depth |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $1$ | $1$ | $1$ | $0$ |
| $[\tfrac1{10},\tfrac14]$ | $5055$ | $7137$ | $2345$ | $17$ |
| $[\tfrac14,\tfrac3{10}]$ | $70289$ | $43609$ | $17209$ | $22$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $599547$ | $398267$ | $91205$ | $27$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $3811391$ | $5315977$ | $298673$ | $39$ |

**Side conditions (exact rationals).** On every segment:

- (A1) $b\ge\tfrac12$, $g>1$, $\ell^2\ge12$, $12-21c^2>0$, $48-138c^2>0$. The last two are tightest at the right end of the segment: at $\bar c=\tfrac7{20}$ they are $9.4275$ and $31.095$.
- (A2) $2-g\nu+\tfrac14L\ge0$ holds under (W1)(W2). By (W2), $\nu\le1+4c^2w$, and $w=1+\tfrac14L$, so $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$; when $1-4gc^2>0$ this increases in $w$, so only $w=1$ matters: $2-g(1+4c^2)$, which decreases in $c$, so only $\bar c$ matters. The values for the three sets are $2-\tfrac{33}{32}\cdot1.36=0.5975$, $2-\tfrac{65}{64}\cdot1.4356=0.54196875$, $2-\tfrac{129}{128}\cdot1.49=0.498359375$; and $1-4g\bar c^2$ is $0.62875$, $0.55759375$, $0.506171875$.
- (A3) $b(1-c^2)>kc^3(1-c)^2\sqrt{4+L_Q(c)}/2$. The left side decreases in $c$; $\tfrac d{dc}\bigl(c^3(1-c)^2\bigr)=c^2(1-c)(3-5c)>0$ ($c<\tfrac35$) and $L_Q$ increases, so the right side increases in $c$, and it suffices to check at $\bar c$. Replacing $L_Q(\bar c)$ by the bound of Fact 3 (ii) and the square root by a rational upper bound, the left side minus the right side is at least $0.0600$, $0.0637$, $0.0185$ in that order.

(A3) is used only at the start; it limits $k$: on the last segment, with the rational bound above, $k$ must be below about $34.9$ (about $35.5$ with $L_Q(\tfrac7{20})$ itself; exact computation), and the table takes $k=34$.

## Proof of the theorem

Let $0<c\le\tfrac7{20}$ and $\mathsf z_0>4$, and let the eight cells be an arbitrary sequence of such eight cells; take the constants of the segment containing $c$ (if $c$ is a common end of two segments, either one). Suppose the first share does not win. Since $\tfrac7{20}<\sqrt{4/7}$, Fact 3 gives $\mathsf z_n\le r_Q(c)$ for every $n\ge0$, that is $L_n\le L_Q(c)$. Write $\mathcal V_n=\mathcal V(\mathsf S_n)$, and similarly $\nu_n$ and so on.

**Start, $n=0$.** $L_0=\mathsf z_0-4>0$. The three blocks of $\mathsf S_0$ are $A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$, $B=c\,\mathbf a_0\mathbf f_5^{\!\top}$ and $D=\mathbf f_5\mathbf f_5^{\!\top}$, so $\boldsymbol\beta_0=c\,\mathbf a_0$, $\breve x_0=\tfrac c2\sqrt{\mathsf z_0}$ and $\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$. $(\mathbf a_0\mathbf a_0^{\!\top})_0=\tfrac14\mathsf z_0T_{\mathbf e}$; write $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$.

- Fact 2 of J.5.21 with $\rho=\rho_0/\gamma_2$: $Q(\rho)=\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0=\tfrac34\mathsf z_0^2-3\mathsf z_0=\tfrac34\mathsf z_0L_0$, so $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$.
- $X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$. $\tilde X_0$ is the orthogonal projection of $X_0$ removing the direction $T_{\mathbf e}$, so $\tilde X_0$ is the projection of $\varepsilon\Delta_0$, and $\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$.
- $\breve x_0=\tfrac c2\sqrt{4+L_0}\le\tfrac c2\sqrt{4+L_Q(c)}$.

Dropping the nonnegative $\tfrac34bc^2\mathsf z_0L_0$ from $bQ_0$,

$$
\mathcal V_0\ \ge\ L_0+\lVert\Delta_0\rVert^2\Bigl[b(1-c^2)-kc^3\varepsilon^2\,\tfrac12\sqrt{4+L_Q(c)}\Bigr]\ \ge\ L_0>0,
$$

where the bracket is positive by (A3).

**Induction.** Let $L_n>0$ and $\mathcal V_n>0$. By Fact 2, $\mathsf S_n$ satisfies the memory inequalities and $\boldsymbol\beta_n\ne0$ ($\breve x_n>0$); together with $L_n\le L_Q(c)$ and $L_{n+1}\le L_Q(c)$, Lemma 5 gives (W1) to (W4). By Lemma 6, $\mathcal V_{n+1}\ge g\,\mathcal V_n>0$ and $L_{n+1}>0$. So $\mathcal V_n\ge g^n\mathcal V_0$ for every $n\ge0$.

**Contradiction.** By (W4), $Q_n\le L_Q(c)\nu_n$; by (W2) and (W1), $\nu_n\le1+4c^2w_n\le1+c^2(4+L_Q(c))$. Also $kc^2\breve x_n\tilde y_n^2\ge0$, so

$$
\mathcal V_n\ \le\ L_n+bQ_n\ \le\ L_Q(c)+b\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

and $\mathcal V_n$ is bounded; but $g>1$ and $\mathcal V_n\ge g^n\mathcal V_0\to\infty$, a contradiction. So at some beat $\mathsf z_n>r_Q(c)$, and by item 3 of Result 8 of J.5 the first share wins. ∎

On the last segment $g=\tfrac{129}{128}$ is very close to $1$, and the bound this argument gives on the number of beats needed to leave the window is poor; on the reachable trajectories tried in evidence (c), the ratio $\mathcal V'/\mathcal V$ inside the window was at least about $1.39$ (`NUM`).

## What is not yet proved

- The full model. When the adversary chooses the bases of both shares freely at every beat, the statement that the pure-state threshold is exactly $\tfrac15$ is proved only on $0<c\le\tfrac{38}{125}$ (J.5.22 proves $0<c\le\tfrac1{10}$, and [J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) extends this to $0<c\le\tfrac{38}{125}$ by a computer-assisted proof) and on $0<1-c\le\tfrac1{40}$ (Theorem P⁺ of J.5.20); on $\tfrac{38}{125}<c<\tfrac{39}{40}$ it is still not proved (Section 9 of J.5.16). The argument of this page uses that the cross-sheet block is one vector $\boldsymbol\beta$ and the coordinates fixed by $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$; when the second share spreads out, all of this has to be replaced by a treatment like that of Sections 3 to 5 of J.5.22; J.5.24 combines the two and does this on $0<c\le\tfrac{38}{125}$.
- Larger $c$ in this model. On $\tfrac7{20}<c<1$ this page proves nothing. Numerically (`NUM`), this class of potentials (constant $b$, a single storage term $kc^2\breve x\tilde y^2$) together with the bounds of this page reaches only about $c\approx0.37$ to $0.38$, where three constraints tighten at once: $b$ has to grow with $c$, while for $g$ close to $1$ the condition $C_Q\ge0$ puts an upper limit on $b$, and the margin of $C_Q$ tends to zero; in region 2 (with $\tilde y$ much larger than $\breve x$ and $\theta_\perp\approx0.77$) the loss from the cubic term $(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$ outweighs $C_QQ$; the start condition (A3) puts an upper limit on $k$, about $32$ at $c=0.38$, and for large $\breve x$ the terms $\mathrm{Cre}$ and $\mathrm{den}$ also require $k$ not too large, while the margin of region 1 also shrinks as $k$ grows. Going further requires a different structure of the potential, for example a $b$ that varies with $\breve x$, finer bounds on the cubic terms (not taking the worst case for $\mathbf r^{\!\top}R_\perp\mathbf r$ and $\operatorname{Tr}R_\perp^3$ separately), or one more beat at the start. For $c\ge\sqrt{4/7}$ the second condition of item 3 of Result 8 of J.5 gives no conclusion, and the window argument of this page does not apply there.
