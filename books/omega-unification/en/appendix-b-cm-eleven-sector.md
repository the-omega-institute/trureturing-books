# Eleven-Sector CM Boundaries, Integer Norms, and Mixed Floors

The [complete five-, seven-, and nine-sector bounds](appendix-b-cm-five-sector.md) introduce phase compression, the finite resolvent, and the Gamma comparison retaining cancellation between carrier signs. Here the full eleven-sector argument proceeds from boundary and crossing budgets to complete integer norm certificates and then to mixed floors on carrier bands. The [endpoint appendix](appendix-b-cm-endpoints.md) retains the original block suppliers and exact endpoints; the complete paired comparison proofs are in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md).

The complete nine-sector floor still controls only part of the fine-cell phase directions. Add one direction on each side, taking $S_{11}=\{-5,-4,\ldots,4,5\}$, and keep the same $N,M,h,T$, interval length, and zero extension at both endpoints. Every nonzero signed carrier has an independent eleven-sector envelope. We first control the complete crossing cost of these added directions, then determine which carriers Gamma growth can cover. These are manual derivations (ARGUED), not yet Lean verification.

## The Complete Boundary Symbol {#sec-ou-appb-cm-eleven-symbol}

Use the preceding $W,D_0,C_b,K_b,H_b$, with sector indices enlarged to $S_{11}$. For $0\le d<m$ and $d=aM+b$, the finite boundary difference is still an orthogonal compression of the bilateral envelope symbol $z^aW^bH_b(z)$. Since $C_b$ is a Fourier compression of a coordinate projection, $0\preceq C_b\preceq I$, and

$$
\begin{aligned}
K_b&=W\mathbf1\mathbf1^*/M-C_bD_0,\qquad
H_b(z)=D_0+(1-z)K_b,\\
\|K_b\|&\le11/M+2\sin(5\pi/M)<\frac{297}{7168}.
\end{aligned}
$$

For all $1024$ residues and eight angular samples, exact interval arithmetic checks

$$
(3/80)^2I-H_b(e^{2\pi i j/8})^*H_b(e^{2\pi i j/8})
\succ0\qquad(0\le j<8).
$$

This gives $8192$ complete eleven-by-eleven matrices and $90112$ strictly positive LDL pivots, retaining all $55$ cross-sector pairs in every elimination. Interval endpoints are integers at scale $10^{40}$; Machin's alternating formula encloses $\pi$, a degree-sixty Taylor polynomial with remainder $4^{62}/62!$ encloses cosine after reduction to $|x|<4$, and every division requires a strictly positive denominator lower endpoint. Acceptance uses no floating eigenvalues.

The preceding supporting-sinusoid lemma controls the gaps between the eight samples. At a global norm-maximizing angle, choose a maximizing unit input and its normalized image. The resulting scalar sinusoid attains its global maximum at the same point. At angular distance $\delta$, its loss is at most $\|K_b\|(1-\cos\delta)\le\|K_b\|\delta^2/2$. Thus, without assuming simplicity of the largest singular value,

$$
\begin{aligned}
\kappa_{11}:=\sup_d\|B_d-B_{d+1}\|
&<\frac3{80}+\frac{297}{7168}\frac{(22/7)^2}{2\cdot8^2}\\
&=\frac{2287077}{56197120}<\frac1{24}.
\end{aligned}
$$

Orthogonal compression cannot increase the norm, so both outer endpoints and the carry at $b=M-1$ remain in this result. Independent exact arithmetic over $\mathbb Q(\sqrt3,i)$ checks $40293$ finite-overlap entries at $M=12,N=3$ with eleven distinct sectors, including $35816$ entries touching an outer endpoint and $3267$ at carry residues. These checks establish identities, without extrapolating the small-scale spectrum to $M=1024$.

## Complete Crossing Budgets and the High-Carrier Floor {#sec-ou-appb-cm-eleven-crossings}

The finite resolvent formula above is unchanged apart from its eleven-dimensional sector factor. Its rank-one term still uses a transpose without conjugation, and the envelope shift still satisfies $\mathsf U^N=0$. Independent exact checks cover $5445$ finite resolvent entries, $1089$ twisted-symbol entries, and three signed quadratic factorizations.

The signed Cauchy-operator bound is independent of the sector dimension. For any finite Gamma index set $J$ and any finite signed-carrier set, use the same indices to form the diagonal $D_J$. The reflection factorization and $\|\mathcal L_J\|^2\le2\pi^2/T+3/T^2$ give

$$
\begin{aligned} \|G_J-D_J\|&<\varepsilon_{11}  :=\frac1{24}\left(\frac{44}7+\frac3{1024000}\right)  =\frac{45056021}{172032000}<\frac{27}{100},\\ \|V_{\mathrm{off}\ p}\|&<\eta_{11}:=\frac{97}{24},\\ \frac{\varepsilon_{11}}2+\eta_{11}  &=\frac{1435648021}{344064000}. \end{aligned}
$$

These budgets retain the complete Gamma tail, coupling between carrier signs, all $322$ signed arithmetic terms, and the primitive corrections at $25,625,15625$. A finite carrier set need not be closed under sign reversal: it is an orthogonal compression of the bounded error operator on the full signed space. Monotone convergence of the positive partial forms, together with the uniform bounded error, also gives the exact domain

$$
\mathcal S_{11}\cap\operatorname{Dom}\mathfrak g
=\left\{\sum_{p\ne0}c_p:
\sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

Use the positive Gamma head and logarithmic tail lower bound above, substitute $p=150000$, and round down at denominator $10^9$. This gives $L_{150000}=3321740179/62500000$, $L_{150000}/2-1269/50=149240179/125000000$.

Monotonicity of $\tau_0$ and the complete arithmetic bound $\|V_{10}\|<1269/50$ control every matching block with $|p|\ge150000$. Subtract the complete crossing loss $\varepsilon_{11}/2+\eta_{11}$ from the matching lower bound above: the mixed quotient is strictly above $-16013478709693/5376000000000>-3$ for every nonzero $f$ in the exact Gamma form domain of the eleven-sector closure restricted to these carriers.

The strict margin is $114521290307/5376000000000$. The same monotone sufficient criterion first passes at $p=146839$; failure of that criterion at the preceding integer is not a negative Rayleigh-quotient witness.

[Exact eleven-sector reproduction sources and complete pivot receipts](https://gist.github.com/AlyciaBHZ/a364ef3e175c9dec86618cfe153a1575/e845b665a620422eba5cc4c48294acc77f0f6763) provide the interval and algebraic evidence for the boundary, crossing budgets and high-carrier floor above. Low carriers require separate control of their complete matching blocks because Gamma growth alone is insufficient.

## A Complete Lower Bound for the Lowest Carriers {#sec-ou-appb-cm-eleven-low-carriers}

For $p=1$, apply the nine-sector finite-matrix method to all eleven sectors, retaining every ordered cross-sector product, all $322$ signed arithmetic terms and both finite endpoints. The complete $5632$-dimensional certificate gives $L_1=14655530859/500000000<\tau_0(T)$, $\|V^{11}\|\le C_1:=11153551/1048576$, $L_1/2-C_1=8230247902357/2048000000000$. The Gamma lower endpoint still evaluates the series at $t=327680<T$, using its first $64$ positive terms and the integral tail $\log(1+4t^2/129^2)$. The twelve-term positive rational logarithm expansion above, rounded down at denominator $10^9$, gives $L_1$. An independent fifty-term logarithm enclosure with an explicit positive tail also exceeds this endpoint.

**The enlarged complete integer norm certificate.** Keep the phase and weight denominator $W_0=2^{25}$ and coefficient denominator $D=2^{20}$. Combine the two fractional-shift contributions by sector pair and envelope lag before rounding; the combined weight is a convex combination. Each weighted compression entry has modulus below $49$; phase and weight rounding each have modulus error below $3/W_0$, and each product error is at most $200/W_0+2/D$. Every actual displacement still satisfies $d_n\not\equiv1023\pmod{1024}$. Each row therefore needs only two envelope lags, eleven target sectors and both Hermitian orientations; lag $512$ is discarded by zero extension. The resulting Hermitian matrix $Q$ satisfies $\|V^{11}-Q\|\le\delta_{11}=44\cdot322(200/2^{25}+2/2^{20})=58443/524288$. Apply the ordered Toeplitz-square recurrence and componentwise truncation derived for nine sectors, now with $E=4096$ and $n=5632$, retaining both finite endpoints and the matrix product order.

For $R^2$, the complete integer computation covers all $5632$ scalar rows and $15862528$ upper-triangle entries, using the rational chords above and integer ceiling divisions to bound complex moduli. The largest upper bound on twice the absolute row sum is $B=391623085889$, with $2\cdot442505^2<B\le2\cdot442506^2$. Hermitian symmetry controls the column sums. The preceding fourth-power estimate gives $C_1$ above, using $\|A\|^2=\|A^2\|$ for Hermitian matrices in the complex Euclidean operator norm. The final square root is rounded upward by the exact integer inequalities $11036664^2\cdot4096<D^2(442506+11264)\le11036665^2\cdot4096$. The program checks integer ranges before multiplication, endpoint updates and row-sum accumulation. Arbitrary-precision integer arithmetic independently checks $605$ first-square entries and five fourth-power entries, covering interior positions and both endpoints; the norm certificate uses every row, rather than these samples. [Eleven-sector lowest-carrier reproduction sources and complete receipts](https://gist.github.com/AlyciaBHZ/934ff83429256cebeb7ca127c15b5f1a/4dabd699d37a333cf2d34acd489ef4deadf73aeb) retain the exact interval coefficients, integer program and complete crossing suppliers. This is manual mathematics with integer certificates, not Lean verification.

**The two signed unit carriers.** Complex conjugation sends $(s,1)$ to $(-s,-1)$ and preserves the balanced sector set and both complete forms, so the same matching bound covers $p=-1$. Write $\mathcal S_{11,\pm1}$ for the eleven-sector subspace containing only these two carriers. It is finite-dimensional and lies in the complete Gamma form domain. After subtracting the complete crossing loss above, every nonzero $f\in\mathcal S_{11,\pm1}$ satisfies $\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}>\frac{8230247902357}{2048000000000}-\frac{1435648021}{344064000}=-\frac{6620796675503}{43008000000000}>-\frac4{25}$. The strict margin above $-4/25$ is $260483324497/43008000000000$. This negative lower bound proves neither positivity nor a negative Rayleigh-quotient witness. It includes the complete Gamma tail, coupling between carrier signs and every signed arithmetic term.

## Integer Norm Bounds for Finite Carrier Bands {#sec-ou-appb-cm-eleven-integer-norms}

**From unit carriers to a finite carrier band.** For each $p=2,\ldots,1152$, set $t_p=327680p<pT$ and use the same complete Gamma head and positive logarithmic tail bound to obtain $L_p<\tau_0(pT)$. Each complete matching block still has dimension $5632$ and retains the original length-ten interval, all $322$ signed arithmetic terms, the three primitive corrections and zero extension at both endpoints.

The [exact endpoint table for complete matching blocks](appendix-b-cm-endpoints.md) preserves every original endpoint and the reproduction sources for each band.

These upper bounds use the same interval coefficients, error $\delta_{11}$ and ordered finite-endpoint recurrence. Complete squared-row bounds are inconclusive for all 1151 blocks; this supplies no counterexample. For each block, continue with the complete rounded fourth power above: let $R_p$ be the componentwise truncation of $EQ_p^2$ toward zero, let $B_p$ be an integer upper bound on the maximum of twice the absolute row sums of $R_p^2$, and choose an integer $r_p$ satisfying $2(r_p-1)^2<B_p\le2r_p^2$. The lowest-carrier fourth-power argument then gives $C_p^{\mathrm{old}}=\lceil D\sqrt{(r_p+11264)/4096}\rceil/D+\delta_{11}$.

For $4\le p\le784$, the table uses $C_p=C_p^{\mathrm{old}}$; $785\le p\le848$ use the diagonal refinement below. Carriers $p=2,3$ and $849\le p\le864$ use complete row bounds for their original rounding errors, retaining the original $B_p,r_p$, Gamma endpoints and matrices. Carriers $865\le p\le880$ use the least integer residue ceiling below. Carriers $881\le p\le896$ use that ceiling and the sign-guarded quartic norm test below; $897\le p\le912$ use the following complete chord residue rows and staged integer square roots; $913\le p\le928$ use the weighted Schur bounds below; $929\le p\le944$ also use an exact shifted-weight update; $945\le p\le960$ use two exact updates; the original unweighted bounds for $961\le p\le1072$ already pass the prescribed target. Put $n=5632$; both components $\Re U_{p,ij},\Im U_{p,ij}$ of the Gaussian-integer remainder have absolute value below $P$. The preceding rational chords and integer ceilings bound twice the complex modulus:

$$
\begin{aligned} A_p&:=DQ_p,\qquad P:=D^2/E=2^{28},\qquad U_p:=A_p^2-PR_p,\\ Q_p^2-R_p/E&=U_p/D^2,\\ \chi(x,y)&:=\begin{cases} 2x+\lceil2y/5\rceil,&12y\le5x,\\ \lceil(7x+4y)/4\rceil,&12y>5x,\ 4y\le3x,\\ \lceil(53x+46y)/35\rceil,&4y>3x, \end{cases}\\ H_p&:=\max_i\sum_j\chi\left(\max(|\Re U_{p,ij}|,|\Im U_{p,ij}|),\min(|\Re U_{p,ij}|,|\Im U_{p,ij}|)\right),\\ \|Q_p^2-R_p/E\|&\le H_p/(2D^2),\qquad \|Q_p\|^2\le r_p/E+H_p/(2D^2),\\ 2(k_p-1)^2&<2r_pP+H_p\le2k_p^2,\qquad C_p=k_p/D+\delta_{11}. \end{aligned}
$$

Componentwise truncation preserves Hermitian symmetry, so the row bound also controls columns; the finite Schur inequality follows by applying weighted Cauchy–Schwarz to each row and then summing. This uses the Euclidean identities $\|Q_p^2\|=\|Q_p\|^2$ and $\|R_p^2\|=\|R_p\|^2$ for Hermitian matrices, without requiring the truncated $R_p$ to be positive semidefinite. This distinction is necessary: for any positive integer $s$, take $E=s^2$ and $Q_s=\frac1{2s}\begin{pmatrix}3&1\\1&1\end{pmatrix}$. Then $EQ_s^2=\begin{pmatrix}5/2&1\\1&1/2\end{pmatrix}$ is positive definite, with determinant $1/4$, but componentwise truncation toward zero gives $R=\begin{pmatrix}2&1\\1&0\end{pmatrix}$ and $(1,-3)R(1,-3)^T=-4$. The error is exactly $EQ_s^2-R=I/2$, so $\|Q_s^2-R/E\|=1/(2E)$: positivity can fail at arbitrarily fine square denominators, including $E=4096$. This is an abstract counterexample, not a negative vector for an actual CM block. The [complete error rows, reproduction sources and original matrix hashes](https://gist.github.com/AlyciaBHZ/c988ecc2506837909aa8547f55914684/89c8c70c695d9c1d55b5873a3124b8a7ee5afb6d) give the following table, with $\ell_{11}:=1435648021/344064000$; $i_*$ is the zero-based maximizing row:

| $p$ | $(B_p,r_p)$ | $H_p$ | $i_*$ | $k_p$ | $L_p/2-C_p$ | $L_p/2-C_p-\ell_{11}$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $2$ | $(351676337050,419331)$ | $2345212417286$ | $2829$ | $10664705$ | $10376297703021/2048000000000$ | $38446249138441/43008000000000$ |
| $3$ | $(418788713682,457597)$ | $2342841513839$ | $2817$ | $11135829$ | $2057305236341/409600000000$ | $7312209438161/8601600000000$ |

The two upward square roots are checked by the doubled integer-square comparisons $227471822815232<227471828817158\le227471865474050$ and $248013330491168<248013360232303\le248013375034482$, respectively. The complete error enumeration covers $11264$ scalar rows and $63438848$ scalar entries. All original coefficient-array hashes and both rounded-matrix hashes match the original receipts, so the original fourth-power bounds remain applicable. Arbitrary-precision direct products check $1210$ first-square entries; an independent direct signed-$128$-bit producer recomputes eight complete rows, including both endpoints, the middle and both actual maximizing rows, agreeing with the complete enumeration. This is not an independent full audit. For maximum coefficient component $M_q$, the checks $512^2\cdot11M_q^2<2^{62}$ and $99\cdot6\cdot512\cdot11M_q^2<2^{63}$ cover the actual signed-$64$-bit products, endpoint recurrence and chord operations; error-row sums use $128$-bit accumulators with $H_p<3nP<2^{61}$. The complete Gamma tail, product order and both finite endpoints remain present.

### Hermitian Truncation and Complete Residue Rows

**A smaller truncation error from Hermitian diagonals.** For $785\le p\le896$, retain the same $Q_p,R_p,B_p,r_p$ and use the following general estimate. If $n\ge1$, $E>0$ and $Q$ is Hermitian, componentwise truncation toward zero is odd and commutes with conjugation, so both $R$ and $F:=Q^2-R/E$ are Hermitian. Every component of $F$ has magnitude below $1/E$, and each diagonal entry has imaginary part exactly zero. Since $(99/70)^2-2=1/4900>0$, we have $|F_{ii}|<1/E$, while off-diagonal entries satisfy $|F_{ij}|<99/(70E)$. Every absolute row sum is therefore at most $\alpha=(99n-29)/(70E)$. For any complex matrix $A$ whose absolute row and column sums are all at most $\alpha\ge0$, take unit vectors $x,y$ and put $u_j=|x_j|$, $v_i=|y_i|$. Then

$$
|\langle Ax,y\rangle|\le\sum_{i,j}|A_{ij}|u_jv_i
\le\frac12\sum_{i,j}|A_{ij}|(u_j^2+v_i^2)
\le\frac\alpha2(\|x\|^2+\|y\|^2)=\alpha.
$$

The second step uses $2u_jv_i\le u_j^2+v_i^2$: the $u_j^2$ term uses column sums and the $v_i^2$ term uses row sums. Taking the supremum over unit vectors gives $\|A\|\le\alpha$. Hermitian symmetry equates each absolute row sum of $F$ with the corresponding column sum, so $\|F\|\le\alpha$. The squared-norm identities for $R$ and $Q$, together with the complete row bound $\|R^2\|\le r_p^2$, now give

$$
\begin{aligned}
\|Q_p\|^2&\le\frac{r_p}{E}+\frac{99n-29}{70E},\\
D^2(70r_p+99n-29)&\le70E k_p^2,\qquad
C_p=\frac{k_p}{D}+\delta_{11}.
\end{aligned}
$$

Choose the smallest nonnegative integer $k_p$ satisfying this comparison and check failure at $k_p-1$. No positive-semidefiniteness of $R_p$ is required. For $n=5632$, $E=4096$, the squared-norm rounding debit decreases from $2n/E=11/4$ to $557539/286720$, an exact reduction of $230941/286720$; the coefficient error $\delta_{11}$ is unchanged. Hermitian symmetry is essential to control the Euclidean norm by the largest absolute row sum: the matrix with first column all ones and every other entry zero has maximum row sum one but norm $\sqrt n$. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/a22cdee903c5b53fbf3658481ee6989c30c612c9/experiments/cm-eleven-sector/p785-800) preserve the old conservative endpoints alongside this improvement. This is a manual norm proof, not Lean verification, and no earlier endpoint is rewritten.

**Complete rounding-residue rows.** On $849\le p\le864$, reuse the original remainder-row formula above with the same $Q_p,R_p,B_p,r_p,L_p$. Complete enumeration gives $1<H_p/(2D^2)<107/100<557539/286720$ for every block. The $90112$ scalar residue rows retain both finite endpoints; a separate direct-convolution calculation reproduces $48$ complete rows, including every maximizing row and both endpoint rows, totaling $270336$ entries. Before accumulation, the component bound gives $\chi<3P$ and each row sum is below $3nP<2^{63}$; the guarded product $P\,\operatorname{trunc}(S/P)$ is below $2^{58}$ in magnitude. At $p=849$, the unchanged fourth-power parameters are $B_{849}=423526731283$, $r_{849}=460178$, while $H_{849}=2330697335047$ at zero-based row $2034$. The residue, uniform Hermitian and conservative comparisons respectively give $k_{849}=11166622$, $11210091$ and $11249523$. These are three estimates for the same matrix, with identical full Gamma endpoints and coefficient error. Their original receipts and both earlier norm estimates remain in the [complete reproduction archive](https://github.com/the-omega-institute/trureturing-experiments/tree/8c75224b7b13daf80e86973101815b3b50d0eec4/experiments/cm-eleven-sector/p849-864). This is a manual finite certificate, not a complete independent numerical audit or Lean verification.

**The least integer complex-modulus ceiling.** For $865\le p\le880$, keep the same $Q_p,R_p,B_p,r_p,L_p$ and replace only the residue chord ceiling by its least integer ceiling. For a Gaussian integer $z=u+iv$, put $a(z)=4(u^2+v^2)$ and define

$$
h(z)=\begin{cases}0,&a(z)=0,\\1+\lfloor\sqrt{a(z)-1}\rfloor,&a(z)>0.\end{cases}
$$

When $a(z)>0$, the adjacent-square inequalities for the integer square root give $(h(z)-1)^2<a(z)\le h(z)^2$, hence $h(z)\ge2|z|$. If a nonnegative integer $b\ge2|z|$, then $b^2\ge a(z)$, so $b>h(z)-1$ and $b\ge h(z)$; the zero branch is immediate. Thus this is the least integer ceiling of twice the full complex modulus, with $h(\overline z)=h(z)$ and $h(u)=2|u|$, and is entrywise no larger than the proved chord ceiling $\chi$. For example, $h(1+i)=3$; rounding down to $2$ fails because $2^2<8$. Define

$$
\begin{aligned}
H_p^{\mathrm{rad}}&:=\max_i\sum_j h(U_{p,ij}),\\
\|U_p/D^2\|&\le H_p^{\mathrm{rad}}/(2D^2),\qquad
\|Q_p\|^2\le r_p/E+H_p^{\mathrm{rad}}/(2D^2),\\
2(k_p-1)^2&<2r_pP+H_p^{\mathrm{rad}}\le2k_p^2,\qquad C_p=k_p/D+\delta_{11}.
\end{aligned}
$$

Hermitian symmetry gives the same column bound, so the unit-vector pairing proof above supplies the norm estimate. The complete computation of $R_p^2$ still uses the original chord ceiling; only the rounding residue of the same matrix is tightened here. All $5632$ radical residue rows and $5632$ old chord residue rows per block are retained; separate direct convolution reproduces $48$ complete maximizing and endpoint rows, totaling $270336$ entries. Since $|u|,|v|<P=2^{28}$, we have $a(z)<2^{59}$ and $h(z)<3P$, with each row sum below $3nP<2^{63}$. Floating square roots only propose integers, which are corrected and accepted by signed-$128$-bit adjacent-square comparisons; the independent direct-row check uses arbitrary-precision integer square roots. The first-square, finite-endpoint and ordered-product range checks remain unchanged.

At $p=872$, the original parameters are $B_{872}=412564056857$ and $r_{872}=454183$; $H_{872}^{\mathrm{rad}}=2319911230366$ and $H_{872}=2336470143186$ both attain their maxima at zero-based row $2857$. The radical, chord, uniform Hermitian and conservative comparisons respectively give $k_{872}=11094088$, $11094461$, $11138082$ and $11177768$. These four estimates use the same matrix, full Gamma endpoints and coefficient error. The [original sources, complete row receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/6af8312196a47709d0feab2b45141ad6bf33b706/experiments/cm-eleven-sector/p865-880) retain every comparison. This is a manual finite certificate, not a complete independent numerical audit or Lean verification.

### Sign Conditions for Nested Square Roots

**A sign-guarded quartic norm test.** For $881\le p\le896$, retain the same $Q_p,R_p,B_p,L_p$ and complete residue rows, and put $H=H_p^{\mathrm{rad}}$, $B=B_p$. Instead of first rounding $\|R_p\|$ upward to $r_p$, take the least nonnegative integer $k$ satisfying

$$
d:=2k^2-H\ge0,\qquad d^2\ge2BP^2,\qquad C_p=k/D+\delta_{11}.
$$

The subtraction is signed. The [unified weighted paired proof](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-paired-gate) specializes to all-ones weights and constant row bounds $B,H$, giving $\|Q_p\|\le k/D$ without square-root functions or intermediate rounding. It reuses the [frozen complex row estimate](lean:D5/S3/Weil/ProjectiveRayleigh/ScaledComplexQuadraticRowBound.norm_complex_quadratic_le_scaled_rows) with coefficients $a_i=\overline{x_i}$. No positivity of $R_p$ or commutation is used. The combination and actual suppliers remain manual and require separate Lean formalization. Leastness is checked by the adjacent rejection $2(k-1)^2-H<0$ or $(2(k-1)^2-H)^2<2BP^2$, used only when $k>0$. When $B=H=0$, the least root is zero. Once the sign condition holds, $d$ and its square increase with $k$, so binary-search admission is monotone; arbitrary-precision integers handle the new quartic comparison, with native product, finite-endpoint and accumulator widths unchanged.

The sign condition is necessary. The scalar example $D=2,E=1,P=4,Q=1/2,R=0,U=1,H=2,B=0,k=0$ satisfies the same exact decomposition and both norm bounds, but has $d=-2$. The square condition holds, yet $\|Q\|=1/2>k/D$. If the old staged root $k_{\mathrm{st}}$ satisfies $2k_{\mathrm{st}}^2\ge2Pr_p+H$, then $d_{\mathrm{st}}\ge2Pr_p\ge0$ and $d_{\mathrm{st}}^2\ge4P^2r_p^2\ge2BP^2$, so the new least root cannot exceed it. This compares identical matrices and complete row bounds.

At $p=889$, $B_{889}=451385392633$, $r_{889}=475072$ and $H_{889}^{\mathrm{rad}}=2322518511562$. The quartic, staged radical, chord, uniform Hermitian and conservative estimates respectively give $k=11344040,11344049,11344414,11387020,11425841$. $15$ of the same sixteen matrices have strictly improved integer roots; the weakest carrier improves by $9/1048576$. All four earlier estimates remain available; the complete modulus bound for $R_p^2$ still uses the original chords. All $90112$ radical residue rows and $90112$ chord residue rows are retained, while separate direct convolution reproduces $50$ complete endpoint and maximizing rows, totaling $281600$ entries. The [original sources, complete receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/73534af805958a4ec83d09460d5016ec3e52fea2/experiments/cm-eleven-sector/p881-896) supply the adjacent sign and square comparisons and independently enclosed full Gamma endpoints. This remains a manual finite certificate, not a complete independent numerical audit or Lean verification.

For $897\le p\le912$, reuse the complete chord residue bound $H_p$ without claiming a least-integer residue or quartic norm improvement for this band. All $90112$ residue rows satisfy $1<H_p/(2D^2)<107/100<557539/286720$. At the weakest carrier $p=910$, $B_{910}=414803222288$, $r_{910}=455414$ and $H_{910}=2332515294906$; the chord residue, uniform Hermitian and conservative estimates respectively give $k=11109254,11152906,11192539$. These compare identical matrices, Gamma endpoints and coefficient errors. Adjacent integer-square comparisons are checked for each carrier, and an independent fifty-term positive logarithm expansion with an explicit tail re-encloses all sixteen full Gamma endpoints. The [original sources, exit receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/04fc2ed8192362bb0bbab5e6b7945fff098d312b/experiments/cm-eleven-sector/p897-912) preserve the actual algorithm and evidence scope; complete row-sum computation is distinct from sampled independent product checks, and no independent complete numerical replay or Lean verification is claimed.

### Positive Weights and Comparison-Matrix Feasibility

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#positive-weights-and-comparison-matrix-feasibility).

### Exact Weight Updates with Every Fallback

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#exact-weight-updates-with-every-fallback).

### Individual, Common, and Paired Suppliers

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#individual-common-and-paired-suppliers).

### Paired Row Suppliers and Their Relative Headroom {#sec-ou-appb-cm-eleven-paired-gate}

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-paired-gate).

### Weak and Strict Comparison Boundaries {#sec-ou-appb-cm-eleven-comparison-boundaries}

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-comparison-boundaries).

### Two-Action Obstructions for All Positive Weights {#sec-ou-appb-cm-eleven-two-action-obstruction}

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-two-action-obstruction).

### Two Complete Actions Determine the Positive Affine Weight Family {#sec-ou-appb-cm-eleven-affine-weights}

The complete argument is in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-affine-weights).

### Supplementary Roots and Complete Production Evidence {#sec-ou-appb-cm-eleven-supplementary-roots}

**The same weights can improve the paired gate.** Take $D=P=1$, $R=\left(\begin{smallmatrix}1&2\\2&4\end{smallmatrix}\right)$, $U=\operatorname{diag}(1/2,0)$ and $Q=(R+U)^{1/2}$. Then $M=\left(\begin{smallmatrix}10&20\\20&40\end{smallmatrix}\right)$, $H=(1,0)$ and the diagonal rule gives $w=(3,5)$, with $Mw=(130,260)$. At $r=7/3$, $d=(89/9,98/9)$ passes the weighted paired gate. All-ones weights fail since $(98/9)^2<120$; taking the common weighted ratio $52$ and common residue $1$ fails since $(89/9)^2<104$. This is an abstract Hermitian example, not a native CM carrier. Retain the all-ones fallback: the [diagonal-weight counterexample](#sec-ou-appb-cm-eleven-integer-norms) has unweighted maximum $8$ and diagonal-weight maximum $10$; at $H=0,r=29/20$ only the all-ones witness passes.

For $1073\le p\le1088$, the original unweighted, all-ones paired and diagonal-weight paired roots are retained separately below. Each new selected root is the minimum of the two complete paired witnesses, and here the diagonal witness wins in all sixteen blocks. This asserts leastness for those fixed witnesses, not optimality over all positive weights. Both band minima occur at $p=1080$: the original floor is $282796523440057/43008000000000>657/100$, the all-ones paired floor is $8839830505451/1344000000000$, and the weighted floor is $77599876465483/10752000000000>36/5$. The respective exact gains are $672987/1048576$ over the original and $167771/262144$ over all-ones pairing. All original endpoints and stronger historical bands remain intact; the prefix stays $>17/20$.

| $p$ | $k_p$ | $k_{{\rm pair},p}$ | $k_{{\rm weighted},p}$ |
| ---: | ---: | ---: | ---: |
| $1073$ | $10691020$ | $10688315$ | $10086930$ |
| $1074$ | $10977862$ | $10975853$ | $10183078$ |
| $1075$ | $10889926$ | $10887862$ | $10156723$ |
| $1076$ | $10598265$ | $10596164$ | $9991739$ |
| $1077$ | $10760945$ | $10758635$ | $10284832$ |
| $1078$ | $10822329$ | $10820052$ | $10287061$ |
| $1079$ | $10675142$ | $10672842$ | $10195238$ |
| $1080$ | $11304401$ | $11302498$ | $10631414$ |
| $1081$ | $10588070$ | $10585861$ | $10007505$ |
| $1082$ | $10939964$ | $10937950$ | $10462075$ |
| $1083$ | $10880176$ | $10878035$ | $10147544$ |
| $1084$ | $10772013$ | $10769604$ | $10298760$ |
| $1085$ | $10860035$ | $10857921$ | $10216036$ |
| $1086$ | $10926606$ | $10924438$ | $10346484$ |
| $1087$ | $11166409$ | $11164385$ | $10593862$ |
| $1088$ | $10755721$ | $10753739$ | $10232702$ |
| $1089$ | $10893595$ | $10891401$ | $10291958$ |
| $1090$ | $11013120$ | $11010676$ | $10391307$ |
| $1091$ | $10683317$ | $10680641$ | $10106805$ |
| $1092$ | $10829385$ | $10827177$ | $10257048$ |
| $1093$ | $11120052$ | $11117833$ | $10532593$ |
| $1094$ | $10916560$ | $10914413$ | $10383679$ |
| $1095$ | $10895060$ | $10892695$ | $10468555$ |
| $1096$ | $10871058$ | $10868526$ | $10242706$ |
| $1097$ | $11113771$ | $11111866$ | $10375471$ |
| $1098$ | $10944495$ | $10941927$ | $10408539$ |
| $1099$ | $11035470$ | $11033031$ | $10134387$ |
| $1100$ | $10712070$ | $10709716$ | $10135218$ |
| $1101$ | $10637555$ | $10635324$ | $10119837$ |
| $1102$ | $11126656$ | $11124367$ | $10709340$ |
| $1103$ | $10745583$ | $10743045$ | $10288397$ |
| $1104$ | $10809672$ | $10807291$ | $10360883$ |
| $1105$ | $10886155$ | $10883966$ | $10269292$ |
| $1106$ | $10867682$ | $10864919$ | $10247943$ |
| $1107$ | $10888159$ | $10885676$ | $10240195$ |
| $1108$ | $10766225$ | $10763551$ | $10250066$ |
| $1109$ | $10918736$ | $10916260$ | $10309485$ |
| $1110$ | $10807678$ | $10805862$ | $10126581$ |
| $1111$ | $10830781$ | $10828719$ | $10109121$ |
| $1112$ | $11554931$ | $11553083$ | $10666328$ |
| $1113$ | $10790993$ | $10788291$ | $10230973$ |
| $1114$ | $10692914$ | $10690495$ | $10003865$ |
| $1115$ | $10854516$ | $10852133$ | $10385109$ |
| $1116$ | $10866738$ | $10864478$ | $10245481$ |
| $1117$ | $10626535$ | $10624100$ | $10043424$ |
| $1118$ | $10556400$ | $10554155$ | $9941575$ |
| $1119$ | $10800604$ | $10798620$ | $10368566$ |
| $1120$ | $11077617$ | $11075083$ | $10411722$ |
| $1121$ | $10690827$ | $10688395$ | $10169106$ |
| $1122$ | $10939433$ | $10937058$ | $10252380$ |
| $1123$ | $10982608$ | $10980245$ | $10446637$ |
| $1124$ | $11017353$ | $11015463$ | $10385295$ |
| $1125$ | $10701276$ | $10699355$ | $10300274$ |
| $1126$ | $10871427$ | $10869302$ | $10366422$ |
| $1127$ | $10939491$ | $10937387$ | $10388119$ |
| $1128$ | $10840749$ | $10838630$ | $10236092$ |
| $1129$ | $10853582$ | $10851721$ | $10274805$ |
| $1130$ | $10860777$ | $10858635$ | $10274330$ |
| $1131$ | $11040457$ | $11038308$ | $10288340$ |
| $1132$ | $10696305$ | $10693627$ | $10119929$ |
| $1133$ | $10948874$ | $10946754$ | $10361060$ |
| $1134$ | $10936310$ | $10934076$ | $10189135$ |
| $1135$ | $10671064$ | $10668798$ | $10066522$ |
| $1136$ | $11039543$ | $11037150$ | $10317851$ |

The producer derives $w_i=\max(1,\lceil\sqrt{\sum_j|R_{ij}|^2}\rceil)$ before the same upper-triangle fourth-power pass. This adds one diagonal-product pass, not another full matrix product. All $90112$ original and weighted rows and $253800448$ upper-triangle entries are retained, with paired residue indices unchanged. Before signed $128$-bit accumulation, the complete conservative row bound times the largest weight is checked below $2^{126}$; the original signed $64$-bit product guards remain. Python independently reconstructs every diagonal weight from the saved matrices. Independent arbitrary-precision products sample $9680$ first-square and $80$ fourth-power entries, including both endpoints; these are not an independent full replay. All $322$ signed terms, primitive corrections, ordered endpoints and full Gamma tails remain. The [original sources, full row receipts and unified proof](https://github.com/the-omega-institute/trureturing-experiments/tree/7334b560c14eff642bb0cb7dc2e1962e9c5cf16b/experiments/cm-eleven-sector/p1073-1088) include $11872$ exact finite diagnostic assertions. The general Hermitian proof, strict comparison reductions and native suppliers remain manual and uncompiled in Lean; no native inverse solve, full weight optimization is claimed.

For $1089\le p\le1104$, the same table continues with original, all-ones paired and diagonal-weight roots; all original unweighted target tests pass, and all sixteen diagonal witnesses strictly improve their all-ones roots. The original band minimum is at $p=1093$, giving $145436155419263/21504000000000>169/25$ after one debit; the all-ones paired band floor is $290963324510401/43008000000000$. The weighted minimum moves to $p=1102$, giving $154035303691019/21504000000000>179/25$, with strict margin $66663691019/21504000000000$. After separate minimization, the gains over all-ones pairing and the original bound are $814632517697/2048000000000$ and $102370812759/256000000000$; subtracting integer roots at one carrier cannot replace the band comparison. The preceding $>36/5$ and stronger historical subbands remain, and the prefix stays $>17/20$. Each complete production family retains $90112$ rows and $253800448$ upper-triangle entries; independent samples still cover only $9680$ first-square and $80$ fourth-power entries. The [original sources, complete receipts and weak comparison proof](https://github.com/the-omega-institute/trureturing-experiments/tree/9d361395879e610c3128a721f6806acff3ab81a2/experiments/cm-eleven-sector/p1089-1104) include $25751$ exact finite diagnostic assertions, supporting a manual proof rather than Lean verification or an independent full native replay. Full Gamma tails, all signed terms, primitive corrections, ordered endpoints, integer guards, the weighted domain and one crossing debit for the whole vector are retained.

For $1105\le p\le1120$, all sixteen original unweighted target tests pass; the table retains those endpoints and all three fixed-witness roots. The diagonal-weighted witness improves every all-ones paired root. Both band minima occur at $p=1112$: the original floor is $273776676145543/43008000000000>159/25$, the all-ones paired floor is $273852473020543/43008000000000$, and the weighted paired floor is $155111641783709/21504000000000>36/5$, with strict margin $282841783709/21504000000000$. The exact gains are $888603/1048576$ over the original and $886755/1048576$ over all-ones pairing. This is leastness for the two retained witnesses, not optimization over every positive weight. The preceding $>179/25$ and stronger historical subbands remain; the prefix stays $>17/20$. The [original sources, complete receipts and separately recorded recovery](https://github.com/the-omega-institute/trureturing-experiments/tree/36da579fa400349c7048a0c7aa7bb55b6272f920/experiments/cm-eleven-sector/p1105-1120) retain $90112$ scalar rows and $253800448$ upper-triangle entries. Independent arbitrary-precision samples cover $9680$ first-square and $80$ fourth-power entries, not an independent complete native replay. The complete Gamma head and logarithmic tail, all $322$ signed terms, three primitive corrections, ordered finite endpoints, sign and equality guards, integer-width bounds, weighted form domain and one crossing debit remain. These are manual certificates (`ARGUED`), without new Lean verification.

For $1121\le p\le1136$, the same table retains original, all-ones paired and fixed diagonal-paired roots; all sixteen original unweighted target tests pass. The original and all-ones paired band floors are minimized at $p=1131$, giving $59121358080461/8601600000000>137/20$ and $29569493298043/4300800000000$; fixed diagonal pairing and the positive affine family are instead minimized at $p=1123$, giving $319657395627133/43008000000000>37/5$ and $81043170684127/10752000000000>15/2$. All these floors already include one complete crossing debit and must be minimized separately; they cannot be added. The affine band improves fixed diagonal pairing by $110087/1048576$, and all sixteen integer roots improve strictly.

The [complete positive-affine proof](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-affine-weights) needs only the two retained complete actions. The table below also gives the affine roots for $1105\le p\le1120$, preserving that band's original endpoints and three fixed roots. Its new floor is $39056806442021/5376000000000>36/5$, an improvement of $27199/524288$ over fixed diagonal pairing. Integer leastness here concerns all strictly positive affine weights, not optimization over all positive weights.

| $p$ | $k_{{\rm aff},p}$ | $p$ | $k_{{\rm aff},p}$ |
| ---: | ---: | ---: | ---: |
| $1105$ | $10180959$ | $1121$ | $10089669$ |
| $1106$ | $10140585$ | $1122$ | $10181662$ |
| $1107$ | $10190505$ | $1123$ | $10336550$ |
| $1108$ | $10157114$ | $1124$ | $10289315$ |
| $1109$ | $10201318$ | $1125$ | $10162894$ |
| $1110$ | $10075026$ | $1126$ | $10265127$ |
| $1111$ | $10036878$ | $1127$ | $10293082$ |
| $1112$ | $10611930$ | $1128$ | $10159304$ |
| $1113$ | $10161825$ | $1129$ | $10217704$ |
| $1114$ | $9955305$ | $1130$ | $10181908$ |
| $1115$ | $10308107$ | $1131$ | $10211751$ |
| $1116$ | $10188245$ | $1132$ | $10032985$ |
| $1117$ | $9956633$ | $1133$ | $10268244$ |
| $1118$ | $9866241$ | $1134$ | $10123413$ |
| $1119$ | $10269747$ | $1135$ | $9992065$ |
| $1120$ | $10320952$ | $1136$ | $10262440$ |

New complete production retains $90112$ rows and $253800448$ upper-triangle entries; independent arbitrary-precision products sample only $9680$ first-square and $80$ fourth-power entries, without an independent full native replay. Independent affine audits for the two bands each check all $90112$ rows and pass $180337$ exact assertions; separate boundary diagnostics pass $31340$ assertions. Affine weights and actions need up to $125$ and $163$ bits, so new linear postprocessing uses arbitrary-precision integers and inherits no signed $128$-bit product bound. All $322$ signed terms, three primitive corrections, finite ordered endpoints, native integer-width checks, complete Gamma head and integral tail, sign and equality guards, weighted domain and one crossing debit for the whole vector remain. See the [original sources, complete receipts, affine proof and audits](https://github.com/the-omega-institute/trureturing-experiments/tree/63103d86f33944e6aafb818cc090d0360069aea3/experiments/cm-eleven-sector/p1121-1136). This is a manual argument (`ARGUED`), uncompiled in Lean; the full prefix stays $>17/20$, and the continuous $17/2$ target remains unresolved.

## Mixed Floors on Certified Carrier Sets {#sec-ou-appb-cm-eleven-mixed-floors}

The same argument covers any certified carrier set. For a nonempty finite set $I\subseteq\{2,\ldots,1152\}$ of certified positive carriers, put $m_I:=\min_{p\in I}(L_p/2-C_p)$ and $\ell_{11}:=1435648021/344064000$. The signed subspace $|p|\in I$ has dimension $2\lvert I\rvert\cdot5632$; conjugation covers negative carriers. Every nonzero $f$ retains the complete Gamma form, all arithmetic terms and all crossings, and satisfies $\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}>m_I-\ell_{11}$. The complete integer receipts give a minimizing carrier $p_*$, its fourth-power integer parameters and both exact endpoints:

| $I$ | $p_*$ | $(B_{p_*},r_{p_*})$ | $m_I$ | $m_I-\ell_{11}$ |
| ---: | ---: | ---: | ---: | ---: |
| $17\le p\le32$ | $17$ | $(390093674892,441642)$ | $14053200080869/2048000000000$ | $115661199073249/43008000000000>5/2$ |
| $33\le p\le48$ | $33$ | $(410642098240,453124)$ | $7570177576967/1024000000000$ | $69245727803807/21504000000000>3$ |
| $49\le p\le64$ | $49$ | $(413575022225,454739)$ | $994504307471/128000000000$ | $19337180585657/5376000000000>7/2$ |
| $65\le p\le80$ | $67$ | $(395679085151,444792)$ | $4196807467611/512000000000$ | $43268956163581/10752000000000>4$ |
| $81\le p\le96$ | $96$ | $(492136023583,496053)$ | $16341638467299/2048000000000$ | $163718405188279/43008000000000>19/5$ |
| $97\le p\le112$ | $105$ | $(411021105952,453333)$ | $17505910261657/2048000000000$ | $188168112869797/43008000000000>35/8$ |
| $113\le p\le128$ | $121$ | $(449336671628,473992)$ | $17316710533291/2048000000000$ | $184194918574111/43008000000000>17/4$ |
| $129\le p\le144$ | $129$ | $(453199014698,476025)$ | $4350295203781/512000000000$ | $46492198623151/10752000000000>17/4$ |
| $145\le p\le160$ | $160$ | $(528143703482,513880)$ | $8495403695551/1024000000000$ | $88675476294071/21504000000000>4$ |
| $161\le p\le176$ | $170$ | $(446882388662,472696)$ | $9021416902229/1024000000000$ | $99721753634309/21504000000000>9/2$ |
| $177\le p\le192$ | $181$ | $(431686288720,464590)$ | $3671692245619/409600000000$ | $41214336632999/8601600000000>19/4$ |
| $193\le p\le208$ | $203$ | $(409364445629,452419)$ | $4719378026681/512000000000$ | $54242937904051/10752000000000>5$ |
| $209\le p\le224$ | $211$ | $(452066728512,475430)$ | $3684506609453/409600000000$ | $41483438273513/8601600000000>19/4$ |
| $225\le p\le240$ | $230$ | $(489791720368,494870)$ | $3631525927733/409600000000$ | $40370843957393/8601600000000>9/2$ |
| $241\le p\le256$ | $253$ | $(428893194607,463084)$ | $3815855602461/409600000000$ | $44241767126681/8601600000000>5$ |
| $257\le p\le272$ | $260$ | $(405181186096,450101)$ | $3887775089029/409600000000$ | $45752076344609/8601600000000>21/4$ |
| $273\le p\le288$ | $277$ | $(423431784549,460126)$ | $966685518201/102400000000$ | $11327595750971/2150400000000>21/4$ |
| $289\le p\le304$ | $295$ | $(414994579937,455519)$ | $978513652041/102400000000$ | $11575986561611/2150400000000>21/4$ |
| $305\le p\le320$ | $314$ | $(447445089671,472994)$ | $19292621924161/2048000000000$ | $225689057782381/43008000000000>5$ |
| $321\le p\le336$ | $333$ | $(474161211946,486910)$ | $9547623775001/1024000000000$ | $110772097962521/21504000000000>5$ |
| $337\le p\le352$ | $338$ | $(420633418744,458603)$ | $9888420018483/1024000000000$ | $117928819075643/21504000000000>21/4$ |
| $353\le p\le368$ | $368$ | $(468445680410,483966)$ | $9683380762503/1024000000000$ | $113622994700063/21504000000000>21/4$ |
| $369\le p\le384$ | $380$ | $(414283942407,455129)$ | $20097953002477/2048000000000$ | $242601010427017/43008000000000>11/2$ |
| $385\le p\le400$ | $392$ | $(425777453392,461399)$ | $20015220274653/2048000000000$ | $240863623142713/43008000000000>11/2$ |
| $401\le p\le416$ | $404$ | $(413024085977,454436)$ | $20239622135001/2048000000000$ | $245576062210021/43008000000000>11/2$ |
| $417\le p\le432$ | $424$ | $(405127069625,450071)$ | $20441160611947/2048000000000$ | $249808370225887/43008000000000>23/4$ |
| $433\le p\le448$ | $440$ | $(441046222559,469599)$ | $10030888497677/1024000000000$ | $120920657138717/21504000000000>11/2$ |
| $449\le p\le464$ | $452$ | $(435544603896,466661)$ | $20184776037223/2048000000000$ | $244424294156683/43008000000000>11/2$ |
| $465\le p\le480$ | $475$ | $(421520918287,459087)$ | $2557802224103/256000000000$ | $15640923189019/2688000000000>23/4$ |
| $481\le p\le496$ | $482$ | $(441188917374,469675)$ | $1265421124669/128000000000$ | $30715686907973/5376000000000>11/2$ |
| $497\le p\le512$ | $510$ | $(430734226576,464077)$ | $640372277033/64000000000$ | $31359270942647/5376000000000>23/4$ |
| $513\le p\le528$ | $522$ | $(525348549053,512518)$ | $4860661120233/512000000000$ | $57209882868643/10752000000000>21/4$ |
| $529\le p\le544$ | $529$ | $(427099610524,462115)$ | $20612404085069/2048000000000$ | $253404483161449/43008000000000>23/4$ |
| $545\le p\le560$ | $546$ | $(482446761702,491145)$ | $20012136564181/2048000000000$ | $240798865222801/43008000000000>11/2$ |
| $561\le p\le576$ | $563$ | $(495681685393,497837)$ | $9962184516813/1024000000000$ | $119477873540573/21504000000000>11/2$ |
| $577\le p\le592$ | $585$ | $(437116470695,467503)$ | $10346768740319/1024000000000$ | $127554142234199/21504000000000>23/4$ |
| $593\le p\le608$ | $594$ | $(445870479255,472161)$ | $80536547049/8000000000$ | $31688559288803/5376000000000>23/4$ |
| $609\le p\le624$ | $623$ | $(431414420529,464443)$ | $1044664939081/102400000000$ | $12965163589451/2150400000000>6$ |
| $625\le p\le640$ | $634$ | $(432060608133,464791)$ | $163445886383/16000000000$ | $32485817496563/5376000000000>6$ |
| $641\le p\le656$ | $647$ | $(408173970783,451760)$ | $21266921707243/2048000000000$ | $267149353227103/43008000000000>6$ |
| $657\le p\le672$ | $669$ | $(492096606412,496033)$ | $20318148344737/2048000000000$ | $247225112614477/43008000000000>11/2$ |
| $673\le p\le688$ | $675$ | $(422007760318,459352)$ | $21175899023751/2048000000000$ | $265237876873771/43008000000000>6$ |
| $689\le p\le704$ | $689$ | $(454971702431,476955)$ | $4162230498823/409600000000$ | $51515639950283/8601600000000>23/4$ |
| $705\le p\le720$ | $715$ | $(449607308184,474135)$ | $20951680986897/2048000000000$ | $260529298099837/43008000000000>6$ |
| $721\le p\le736$ | $735$ | $(431677727391,464585)$ | $10614294662467/1024000000000$ | $133172186599307/21504000000000>6$ |
| $737\le p\le752$ | $750$ | $(477797555605,488773)$ | $20715888298019/2048000000000$ | $255577651633399/43008000000000>23/4$ |
| $753\le p\le768$ | $758$ | $(403985702900,449437)$ | $1352867845171/128000000000$ | $34388449169057/5376000000000>25/4$ |
| $769\le p\le784$ | $771$ | $(414783475118,455403)$ | $4308106019507/409600000000$ | $54579025884647/8601600000000>25/4$ |
| $785\le p\le800$ | $785$ | $(433716779822,465681)$ | $669204217271/64000000000$ | $33781153922639/5376000000000>25/4$ |
| $801\le p\le816$ | $802$ | $(476190968419,487951)$ | $20946618205517/2048000000000$ | $260422979690857/43008000000000>6$ |
| $2\le p\le800$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $817\le p\le832$ | $822$ | $(422722424780,459741)$ | $1352961892387/128000000000$ | $34392399152129/5376000000000>25/4$ |
| $2\le p\le816$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $833\le p\le848$ | $841$ | $(472634803453,486125)$ | $10542694443831/1024000000000$ | $131668582007951/21504000000000>6$ |
| $2\le p\le832$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $2\le p\le848$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $849\le p\le864$ | $849$ | $(423526731283,460178)$ | $1089412942483/102400000000$ | $13904871660893/2150400000000>129/20$ |
| $2\le p\le864$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $865\le p\le880$ | $872$ | $(412564056857,454183)$ | $2198467034481/204800000000$ | $28222207461601/4300800000000>131/20$ |
| $2\le p\le880$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $881\le p\le896$ | $889$ | $(451385392633,475072)$ | $10768012621893/1024000000000$ | $136400263747253/21504000000000>63/10$ |
| $2\le p\le896$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $897\le p\le912$ | $910$ | $(414803222288,455414)$ | $5510601762877/512000000000$ | $70858636364167/10752000000000>659/100$ |
| $2\le p\le912$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $913\le p\le928$ | $913$ | $(444923446729,471659)$ | $22983590954371/2048000000000$ | $303199407416791/43008000000000>7$ |
| $2\le p\le928$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $929\le p\le944$ | $932$ | $(451948871885,475368)$ | $12001709979789/1024000000000$ | $162307908263069/21504000000000>15/2$ |
| $2\le p\le944$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $945\le p\le960$ | $952$ | $(400173491232,447311)$ | $193286081171/16000000000$ | $42512122945331/5376000000000>79/10$ |
| $2\le p\le960$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $961\le p\le976$ | $961$ | $(414875680011,455454)$ | $5538235869091/512000000000$ | $71438952594661/10752000000000>33/5$ |
| $2\le p\le976$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $977\le p\le992$ | $992$ | $(444941528005,471669)$ | $5459631827467/512000000000$ | $69788267720557/10752000000000>649/100$ |
| $2\le p\le992$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $993\le p\le1008$ | $995$ | $(427612779442,462393)$ | $22061022058983/2048000000000$ | $283825460613643/43008000000000>659/100$ |
| $2\le p\le1008$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1009\le p\le1024$ | $1016$ | $(498871557048,499436)$ | $21253007301251/2048000000000$ | $266857150701271/43008000000000>31/5$ |
| $2\le p\le1024$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1025\le p\le1040$ | $1039$ | $(430990965801,464215)$ | $884241757237/81920000000$ | $11390836796977/1720320000000>331/50$ |
| $2\le p\le1040$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1041\le p\le1056$ | $1041$ | $(438666387468,468331)$ | $137594311347/12800000000$ | $7071522087523/1075200000000>657/100$ |
| $2\le p\le1056$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1057\le p\le1072$ | $1060$ | $(439326110178,468683)$ | $22043434968583/2048000000000$ | $283456131715243/43008000000000>659/100$ |
| $2\le p\le1072$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1073\le p\le1088$ | $1080$ | $(445005294635,471702)$ | $22012025050717/2048000000000$ | $282796523440057/43008000000000>657/100$ |
| $2\le p\le1088$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1089\le p\le1104$ | $1093$ | $(416420440119,456301)$ | $11198293177703/1024000000000$ | $145436155419263/21504000000000>169/25$ |
| $2\le p\le1104$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1105\le p\le1120$ | $1112$ | $(486182240563,493043)$ | $21582508512883/2048000000000$ | $273776676145543/43008000000000>159/25$ |
| $2\le p\le1120$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1121\le p\le1136$ | $1131$ | $(404490473749,449717)$ | $4524407552641/409600000000$ | $59121358080461/8601600000000>137/20$ |
| $2\le p\le1136$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1137\le p\le1152$ | $1143$ | $(475776396136,487738)$ | $2175921719233/204800000000$ | $27748755841393/4300800000000>129/20$ |
| $2\le p\le1152$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1153\le p\le1168$ | $1161$ | $(461307399695,480265)$ | $21962227609219/2048000000000$ | $281750777168599/43008000000000>131/20$ |
| $2\le p\le1168$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1169\le p\le1184$ | $1180$ | $(412243546752,454007)$ | $22607800377547/2048000000000$ | $295307805303487/43008000000000>137/20$ |
| $2\le p\le1184$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1185\le p\le1200$ | $1197$ | $(460125441333,479649)$ | $11019288683423/1024000000000$ | $141677061039383/21504000000000>131/20$ |
| $2\le p\le1200$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1201\le p\le1216$ | $1201$ | $(418700276880,457548)$ | $22560360905313/2048000000000$ | $294311576386573/43008000000000>171/25$ |
| $2\le p\le1216$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |
| $1217\le p\le1232$ | $1227$ | $(435824995633,466811)$ | $11193312293409/1024000000000$ | $145331556849089/21504000000000>27/4$ |
| $2\le p\le1232$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |

The weakest matching endpoint can be interior: on $177\le|p|\le192$ it occurs at $p=181$, with strict margin $356736632999/8601600000000$ above $19/4$. The minimum for $193\le|p|\le208$ occurs at $p=203$, with strict margin $482937904051/10752000000000$ above $5$. The minimum for $209\le|p|\le224$ occurs at $p=211$, with strict margin $625838273513/8601600000000$ above $19/4$; its certificate floor is below the preceding subband's $5$. The minimum for $225\le|p|\le240$ occurs at $p=230$, with strict margin $1663643957393/8601600000000$ above $9/2$; its certificate floor is again below the preceding subband's $19/4$. The minimum for $241\le|p|\le256$ occurs at $p=253$, with strict margin $1233767126681/8601600000000$ above $5$. The minimum for $257\le|p|\le272$ occurs at $p=260$, with strict margin $593676344609/8601600000000$ above $21/4$. The minimum for $273\le|p|\le288$ occurs at $p=277$, with strict margin $37995750971/2150400000000$ above $21/4$. The minimum for $289\le|p|\le304$ occurs at $p=295$, with strict margin $286386561611/2150400000000$ above $21/4$. The minimum for $305\le|p|\le320$ occurs at $p=314$, with strict margin $10649057782381/43008000000000$ above $5$; this certificate floor is below $21/4$ by $102942217619/43008000000000$, which does not refute a stronger bound for the actual form. The minimum for $321\le|p|\le336$ occurs at $p=333$, with strict margin $3252097962521/21504000000000$ above $5$. The minimum for $337\le|p|\le352$ occurs at $p=338$, with strict margin $5032819075643/21504000000000$ above $21/4$. The minimum for $353\le|p|\le368$ occurs at $p=368$, with strict margin $726994700063/21504000000000$ above $21/4$. The minimum for $369\le|p|\le384$ occurs at $p=380$, with strict margin $6057010427017/43008000000000$ above $11/2$. The minimum for $385\le|p|\le400$ occurs at $p=392$, with strict margin $4319623142713/43008000000000$ above $11/2$. The minimum for $401\le|p|\le416$ occurs at $p=404$, with strict margin $9032062210021/43008000000000$ above $11/2$. The minimum for $417\le|p|\le432$ occurs at $p=424$, with strict margin $2512370225887/43008000000000$ above $23/4$. The minimum for $433\le|p|\le448$ occurs at $p=440$, with strict margin $2648657138717/21504000000000$ above $11/2$; this certificate floor is below the preceding subband's $23/4$ by $2727342861283/21504000000000$, which does not refute a stronger bound for the actual form. The minimum for $449\le|p|\le464$ occurs at $p=452$, with strict margin $7880294156683/43008000000000$ above $11/2$. The minimum for $465\le|p|\le480$ occurs at $p=475$, with strict margin $184923189019/2688000000000$ above $23/4$. The minimum for $481\le|p|\le496$ occurs at $p=482$, with strict margin $1147686907973/5376000000000$ above $11/2$; this certificate floor is below the preceding subband's $23/4$ by $196313092027/5376000000000$, which does not refute a stronger bound for the actual form. The minimum for $497\le|p|\le512$ occurs at $p=510$, with strict margin $447270942647/5376000000000$ above $23/4$. The minimum for $513\le|p|\le528$ occurs at $p=522$, with strict margin $761882868643/10752000000000$ above $21/4$; this certificate floor is below the preceding subband's $23/4$ by $4614117131357/10752000000000$, which does not refute a stronger bound for the actual form. The minimum for $529\le|p|\le544$ occurs at $p=529$, with strict margin $6108483161449/43008000000000$ above $23/4$. The minimum for $545\le|p|\le560$ occurs at $p=546$, with strict margin $4254865222801/43008000000000$ above $11/2$; this certificate floor is below the preceding subband's $23/4$ by $6497134777199/43008000000000$, which does not refute a stronger bound for the actual form. The minimum for $561\le|p|\le576$ occurs at $p=563$, with strict margin $1205873540573/21504000000000$ above $11/2$; this complete certificate floor is below the preceding subband's certificate by $17553506111/409600000000$, while both retain the shorthand $11/2$, which does not refute a stronger bound for the actual form. The minimum for $577\le|p|\le592$ occurs at $p=585$, with strict margin $3906142234199/21504000000000$ above $23/4$; this complete certificate floor exceeds the preceding subband's certificate by $192292111753/512000000000$. The minimum for $593\le|p|\le608$ occurs at $p=594$, with strict margin $776559288803/5376000000000$ above $23/4$; this complete certificate floor is below the preceding subband's certificate by $38090718047/1024000000000$, while both retain the shorthand $23/4$, which does not refute a stronger bound for the actual form. The minimum for $609\le|p|\le624$ occurs at $p=623$, with strict margin $62763589451/2150400000000$ above $6$. The minimum for $625\le|p|\le640$ occurs at $p=634$, with strict margin $229817496563/5376000000000$ above $6$; this complete certificate floor exceeds the preceding subband's certificate by $6943668851/512000000000$, while both retain the shorthand $6$. The minimum for $641\le|p|\le656$ occurs at $p=647$, with strict margin $9101353227103/43008000000000$ above $6$; this complete certificate floor exceeds the preceding subband's certificate by $345848250219/2048000000000$, while both retain the shorthand $6$. On $657\le|p|\le672$, the minimum occurs at $p=669$, with strict margin $10681112614477/43008000000000$ above $11/2$. This certificate floor is below the preceding complete subband certificate by $474386681253/1024000000000$ and below $23/4$ by $70887385523/43008000000000$. Compared with $p=647$, the Gamma endpoint increases by $66875531/1000000000$, but the arithmetic upper endpoint increases by $260417/524288$, more than half the Gamma increase. The preceding floor above $6$ therefore cannot be carried forward. This neither refutes a stronger true form bound nor supplies a negative vector; all earlier stronger subband floors remain intact. Gamma growth alone identifies neither the minimum nor monotonicity of the certified floor. The certificate for $81\le|p|\le96$ still gives only a floor above $19/5$; it neither establishes nor refutes the stronger floor $4$. Every $m_I$ for a $16$-carrier subband in the table strictly exceeds the $p=3$ matching endpoint. Joining bands takes the minimum matching endpoint and subtracts the complete crossing loss once; separate bands' lower bounds cannot be added.

On $673\le|p|\le688$, the weakest matching endpoint is the interior carrier $p=675$, $21175899023751/2048000000000$. After one complete crossing debit this gives $265237876873771/43008000000000>6$, with strict margin $7189876873771/43008000000000$. The certified floor is higher than the preceding band by $428875339507/1024000000000$: the Gamma endpoint rises by $17857261/1000000000$ from $p=669$, while the arithmetic norm endpoint falls by $214903/524288$. Thus this band retains the shorthand $>6$; it is still a certificate for sixteen complete blocks, not a continuous lower bound or a negative witness.

On $689\le|p|\le704$, the weakest matching endpoint is the boundary carrier $p=689$, $4162230498823/409600000000$. After one complete crossing debit this gives $51515639950283/8601600000000>23/4$, with strict margin $2056439950283/8601600000000$. This sufficient certificate is below $6$ by $93960049717/8601600000000$, and below the preceding band's complete certificate by $91186632409/512000000000$. Relative to $p=675$, the Gamma endpoint increases by $41057161/1000000000$, but the arithmetic norm upper endpoint increases by $52069/262144$, more than half the Gamma increase; the preceding $>6$ shorthand therefore cannot be carried forward. Every earlier band's endpoints and stronger floor remain intact. This is not a negative vector for the actual form and does not refute a stronger true lower bound.

On $705\le|p|\le720$, the weakest matching endpoint occurs at interior carrier $p=715$, $20951680986897/2048000000000$. After one complete crossing debit this gives $260529298099837/43008000000000>6$, with strict margin $2481298099837/43008000000000$. Relative to the preceding band's $p=689$, the Gamma lower endpoint increases by $74082543/1000000000$ and the arithmetic norm upper endpoint falls by $16555/524288$, so the complete certificate increases by $70264246391/1024000000000$. This compares matching endpoints; Gamma growth alone cannot transfer a preceding band's floor. Every earlier endpoint and individual band floor remains intact.

On $721\le|p|\le736$, the weakest matching endpoint is the interior carrier $p=735$, $10614294662467/1024000000000$. After one complete crossing debit this gives $133172186599307/21504000000000>6$, with strict margin $4148186599307/21504000000000$. Relative to the preceding band's $p=715$, the Gamma lower endpoint increases by $55175913/1000000000$ and the arithmetic norm upper endpoint falls by $112849/1048576$, so the complete certificate increases by $276908338037/2048000000000$. All sixteen original endpoint pairs and complete receipts are linked from the [endpoint table](appendix-b-cm-endpoints.md); every earlier endpoint and individual band floor remains intact.

On $737\le|p|\le752$, the weakest matching endpoint is the interior carrier $p=750$, $20715888298019/2048000000000$. After one complete crossing debit this gives $255577651633399/43008000000000>23/4$, with strict margin $8281651633399/43008000000000$. Relative to the preceding band's $p=735$, the Gamma lower endpoint increases by $8081083/200000000$, but the arithmetic norm upper endpoint increases by $283687/1048576$, more than half the Gamma increase, so the complete certificate decreases by $102540205383/409600000000$. This sufficient certificate is below $6$ by $2470348366601/43008000000000$; the preceding $>6$ shorthand cannot be carried forward. It neither supplies a negative vector nor refutes a stronger true lower bound. All sixteen original endpoint pairs and complete receipts are linked from the [endpoint table](appendix-b-cm-endpoints.md); every earlier endpoint and individual band floor remains intact.

On $753\le|p|\le768$, the weakest matching endpoint is the interior carrier $p=758$, $1352867845171/128000000000$. After one complete crossing debit this gives $34388449169057/5376000000000>25/4$, with strict margin $788449169057/5376000000000$. Relative to the preceding band's $p=750$, the Gamma lower endpoint increases by $10610179/500000000$, while the arithmetic norm upper endpoint decreases by $465033/1048576$, so the complete certificate increases by $929997224717/2048000000000$. This compares matching endpoints for the same carrier; Gamma growth alone does not justify inheriting a stronger floor. The [endpoint table](appendix-b-cm-endpoints.md) links all sixteen original pairs and complete receipts; every earlier endpoint and individual subband floor is preserved.

On $769\le|p|\le784$, the weakest matching endpoint is the interior carrier $p=771$, $4308106019507/409600000000$. After one complete crossing debit this gives $54579025884647/8601600000000>25/4$, with strict margin $819025884647/8601600000000$. Relative to the preceding band's $p=758$, the Gamma lower endpoint increases by $4251247/125000000$, but the arithmetic norm upper endpoint increases by $71773/1048576$, more than half the Gamma increase, so the complete certificate decreases by $105355425201/2048000000000$. Both bands retain the shorthand $>25/4$; Gamma growth does not imply monotonicity of the certificate floor. This neither refutes a stronger true form bound nor supplies a negative vector. The [endpoint table](appendix-b-cm-endpoints.md) links all sixteen original pairs and complete receipts; every earlier endpoint and individual subband floor is preserved.

On $785\le|p|\le800$, the weakest matching endpoint is the boundary carrier $p=785$, $669204217271/64000000000$. One complete crossing debit gives $33781153922639/5376000000000>25/4$, with strict margin $181153922639/5376000000000$. The original $B_{785}=433716779822$, $r_{785}=465681$ remain unchanged; the diagonal estimate above gives $k_{785}=11275786$, while the old conservative estimate gives $11314988$. The matching lower bound improves by exactly $19601/524288$. The old certificate is below $25/4$ by $79331575069/21504000000000$, so the stronger displayed floor rests on the new error proof, rather than Gamma growth or a changed target. Relative to the preceding band's $p=771$, the Gamma lower endpoint increases by $1124709/31250000$, but the arithmetic norm upper endpoint increases by $83379/1048576$, so the complete certificate decreases by $125995144863/2048000000000$; both bands still exceed $25/4$. This neither refutes a stronger true form bound nor supplies a negative vector. The [endpoint table](appendix-b-cm-endpoints.md) links all sixteen original pairs and complete receipts; every earlier endpoint and individual subband floor is preserved.

On $801\le|p|\le816$, the weakest matching endpoint is the interior carrier $p=802$, $20946618205517/2048000000000$. One complete crossing debit gives $260422979690857/43008000000000>6$, with strict margin $2374979690857/43008000000000$. The original $B_{802}=476190968419$, $r_{802}=487951$ and the diagonal estimate give $k_{802}=11537825$; the conservative estimate gives $11576140$, so the matching lower bound improves by exactly $38315/1048576$. Relative to the preceding band's $p=785$, the Gamma lower endpoint increases by $2142489/50000000$, but the arithmetic norm upper endpoint increases by $262039/1048576$. The complete certificate therefore decreases by $93583349431/409600000000$ and falls below the preceding $25/4$ shorthand by $8377020309143/43008000000000$. Even with the smaller Hermitian rounding debit, Gamma growth does not make certificate floors monotone. This is neither a negative vector for the actual form nor a refutation of a stronger true bound; every earlier endpoint and individual subband conclusion remains intact. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/fb79aa1d26543b1fd59fc532b4acf314868441ea/experiments/cm-eleven-sector/p801-816) give all sixteen matching pairs, with separate scopes for complete row computation and sampled direct-product checks.

On $817\le|p|\le832$, the weakest matching endpoint is the interior carrier $p=822$, $1352961892387/128000000000$. One complete crossing debit gives $34392399152129/5376000000000>25/4$, with strict margin $792399152129/5376000000000$. The original $B_{822}=422722424780$, $r_{822}=459741$ and the diagonal estimate give $k_{822}=11204858$; the conservative estimate gives $11244308$, so the matching lower bound improves by exactly $19725/524288$. Relative to the preceding band's $p=802$, the Gamma lower endpoint increases by $1970543/40000000$ and the arithmetic norm upper endpoint decreases by $332967/1048576$, raising the complete certificate by $28030882907/81920000000$. This compares the two endpoints paired at each carrier; Gamma growth alone cannot determine the certificate floor. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/16e0baa72b44d7ce24e13ca78b8e223817dd7406/experiments/cm-eleven-sector/p817-832) preserve all sixteen pairs and the separate scopes of complete row computation and direct-product checks; all earlier endpoints and subband conclusions remain intact.

On $833\le|p|\le848$, the weakest matching endpoint is the interior carrier $p=841$, $10542694443831/1024000000000$. One complete crossing debit gives $131668582007951/21504000000000>6$, with strict margin $2644582007951/21504000000000$. The original $B_{841}=472634803453$, $r_{841}=486125$ and the diagonal estimate give $k_{841}=11516564$; the conservative estimate gives $11554949$, so the matching lower bound improves by exactly $38385/1048576$. Relative to the preceding band's $p=822$, the Gamma lower endpoint increases by $4570253/100000000$, but the arithmetic norm upper endpoint increases by $155853/524288$, lowering the complete certificate by $56200139053/204800000000$. This sufficient certificate is below $25/4$ by $2731417992049/21504000000000$; the preceding stronger shorthand cannot be carried forward. It supplies neither a negative vector nor a refutation of a stronger true bound. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/d587258882096b37006282057739d08e326fe7c9/experiments/cm-eleven-sector/p833-848) preserve all sixteen pairs and the homogeneous chord proof; every earlier endpoint and subband conclusion remains intact.

On $849\le|p|\le864$, the weakest matching endpoint is the boundary carrier $p=849$, $1089412942483/102400000000$. One complete crossing debit gives $13904871660893/2150400000000>129/20$, with strict margin $34791660893/2150400000000$. At this same carrier, using the complete residue row instead of the uniform Hermitian allowance improves the matching lower bound by exactly $43469/1048576$. The separately minimized uniform band floor is $55262905002947/8601600000000$, below $129/20$ by $217414997053/8601600000000$. Thus the sharper floor depends on the actual complete residue rows, not on Gamma growth alone. The weaker sufficient certificate supplies neither a negative vector nor a refutation of the stronger true bound. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/8c75224b7b13daf80e86973101815b3b50d0eec4/experiments/cm-eleven-sector/p849-864) preserve all sixteen pairs, the two earlier norm estimates and the direct-row checks; every earlier endpoint and subband conclusion remains intact.

On $865\le|p|\le880$, the weakest matching endpoint is the interior carrier $p=872$, $2198467034481/204800000000$. One complete crossing debit gives $28222207461601/4300800000000>131/20$, with strict margin $51967461601/4300800000000$. At this same carrier, replacing the chord ceiling by the least integer residue ceiling improves the matching lower bound by exactly $373/1048576$. The separately minimized chord band floor is $56441355157577/8601600000000$, and the uniform Hermitian band floor is $1752610207561/268800000000$. These compare the same sixteen matrices and cannot be inferred from the preceding band's Gamma values; a weaker sufficient certificate is not a counterexample to a stronger true bound. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/6af8312196a47709d0feab2b45141ad6bf33b706/experiments/cm-eleven-sector/p865-880) retain all sixteen pairs and four norm estimates; every earlier endpoint and subband conclusion remains intact.

On $881\le|p|\le896$, the weakest matching endpoint is the interior carrier $p=889$, $10768012621893/1024000000000$. One complete crossing debit gives $136400263747253/21504000000000>63/10$, with strict margin $925063747253/21504000000000$. The preceding $>131/20$ on $865\le|p|\le880$ cannot be inherited; Gamma growth does not make these sufficient certificate floors monotone, and a weaker certificate supplies no negative vector for the actual form. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/73534af805958a4ec83d09460d5016ec3e52fea2/experiments/cm-eleven-sector/p881-896) retain all sixteen pairs and five same-matrix estimates; every earlier endpoint and subband conclusion remains intact.

On $897\le|p|\le912$, the weakest matching endpoint is the interior carrier $p=910$, $5510601762877/512000000000$. One complete crossing debit gives $70858636364167/10752000000000>659/100$, with strict margin $2956364167/10752000000000$. This conclusion uses this band's complete chord residue rows and staged integer square roots; it cannot be inferred from the preceding band's Gamma growth. The [original sources, receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/04fc2ed8192362bb0bbab5e6b7945fff098d312b/experiments/cm-eleven-sector/p897-912) retain all sixteen endpoint pairs; every earlier endpoint, the existing scope of all five norm estimates and every subband conclusion remain intact.

On $913\le|p|\le928$, the weakest matching endpoint is at boundary carrier $p=913$, $22983590954371/2048000000000$. One complete crossing debit gives $303199407416791/43008000000000>7$, with strict margin $2143407416791/43008000000000$. The [endpoint table](appendix-b-cm-endpoints.md) retains all sixteen exact pairs. This sharper sufficient certificate uses the weighted supplier above; Gamma growth alone neither determines its minimum nor makes band floors monotone. Every earlier endpoint and band conclusion remains intact.

On $929\le|p|\le944$, the weakest matching endpoint is at interior carrier $p=932$, $12001709979789/1024000000000$. Subtracting the complete crossing loss once gives $162307908263069/21504000000000>15/2$, with strict margin $1027908263069/21504000000000$. This improvement uses exact weight updates on the same matrices, rather than Gamma growth alone. The [endpoint table](appendix-b-cm-endpoints.md) preserves all sixteen exact pairs; every earlier endpoint and subband conclusion remains intact.

On $945\le|p|\le960$, the weakest matching endpoint is at interior carrier $p=952$, $193286081171/16000000000$. Subtracting the complete crossing loss once gives $42512122945331/5376000000000>79/10$, with strict margin $41722945331/5376000000000$. This is a two-update certificate on the same matrices; Gamma growth does not make the minimizing arithmetic carrier or historical subband floors monotone. The [endpoint table](appendix-b-cm-endpoints.md) preserves all sixteen exact pairs and every preceding result.

On $961\le|p|\le976$, the weakest matching endpoint is at boundary carrier $p=961$, $5538235869091/512000000000$. Subtracting the complete crossing loss once gives $71438952594661/10752000000000>33/5$, with strict margin $475752594661/10752000000000$. The earlier weighted floor $>79/10$ on $945\le|p|\le960$ remains intact; Gamma growth does not make certificate floors monotone. The [endpoint table](appendix-b-cm-endpoints.md) retains all sixteen new pairs and every earlier endpoint. On $977\le|p|\le992$, the weakest matching endpoint is at boundary carrier $p=992$, $5459631827467/512000000000$; one debit gives $69788267720557/10752000000000>649/100$, with strict margin $7787720557/10752000000000$. See the [target argument above](appendix-b-cm-comparison-weights.md#individual-common-and-paired-suppliers) for the weak target equivalence and the [endpoint appendix](appendix-b-cm-endpoints.md) for all sixteen pairs.

On $993\le|p|\le1008$, the minimum is at interior carrier $p=995$, with matching endpoint $22061022058983/2048000000000$ and complete mixed floor $283825460613643/43008000000000>659/100$. The strict margin is $402740613643/43008000000000$. The [endpoint appendix](appendix-b-cm-endpoints.md) retains every new pair and original unweighted target receipt, alongside the stronger historical $>79/10$ band and the prefix $>17/20$. On $1009\le|p|\le1024$, interior carrier $p=1016$ gives the minimum matching endpoint $21253007301251/2048000000000$; one debit gives $266857150701271/43008000000000>31/5$, with strict margin $207550701271/43008000000000$. The same appendix retains all sixteen original pairs; the [direct rational target proof](appendix-b-cm-comparison-weights.md#individual-common-and-paired-suppliers) is given above; historical floors are not monotone in Gamma growth. For $1025\le|p|\le1040$, interior carrier $p=1039$ gives the minimum matching endpoint $884241757237/81920000000$ and, after one debit, $11390836796977/1720320000000>331/50$. These individual endpoints are stronger than the common envelope, while the complete prefix retains $>17/20$; all endpoints, row receipts and complete Gamma tails appear in the same appendix.

On $1073\le|p|\le1088$, all original unweighted target tests pass. The minimum is $p=1080$, with original mixed floor $282796523440057/43008000000000>657/100$. Applying the unified weighted paired gate gives $77599876465483/10752000000000>36/5$ after the same one crossing debit, an exact gain of $672987/1048576$. The [endpoint appendix](appendix-b-cm-endpoints.md) preserves all sixteen original pairs; the [supplementary tables](#sec-ou-appb-cm-eleven-supplementary-roots) retain both fixed paired witnesses, following the complete proof and strict comparison-matrix reductions above. Native weights are supplied before the same fourth-power pass; all original rows, full Gamma tails and integer guards remain. This is manual analysis, without a new Lean theorem or independent complete numerical replay.

On $1089\le|p|\le1104$, the original unweighted band is weakest at $p=1093$, giving $145436155419263/21504000000000>169/25$ after one debit. The weighted paired minimum moves to $p=1102$, giving $154035303691019/21504000000000>179/25$; the separately minimized exact gain is $102370812759/256000000000$. The preceding $>36/5$ remains; Gamma growth does not imply monotone certificate floors. The [endpoint appendix](appendix-b-cm-endpoints.md) retains all original endpoints; the paired witnesses and [weak PSD criterion](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-comparison-boundaries), including singular boundaries, are given above; strict feasibility still requires positive definiteness. These are manual derivations, retaining all complete suppliers, cross-block couplings and form-domain obligations.

On $1105\le|p|\le1120$, the original and weighted paired minima both occur at $p=1112$, giving $273776676145543/43008000000000>159/25$ and $155111641783709/21504000000000>36/5$ after one complete crossing debit. Their exact difference is $888603/1048576$. The [endpoint appendix](appendix-b-cm-endpoints.md) preserves every original pair; the [supplementary tables above](#sec-ou-appb-cm-eleven-supplementary-roots) retain the all-ones paired fallback with full suppliers and guards; these manual bounds neither solve the continuous $17/2$ target nor optimize the fixed comparison over all weights.

On $1121\le|p|\le1136$, the original minimum is at $p=1131$, giving $59121358080461/8601600000000>137/20$ after one debit. The positive-affine minimum moves to $p=1123$, giving $81043170684127/10752000000000>15/2$, an exact gain of $110087/1048576$ over the separately minimized fixed diagonal-paired floor. The [endpoint appendix](appendix-b-cm-endpoints.md) retains every original pair; the [supplementary tables above](#sec-ou-appb-cm-eleven-supplementary-roots) retain all fixed-witness roots and list affine roots separately; stronger historical bands and the prefix $>17/20$ remain intact. These fully debited floors cannot be added and do not solve the continuous $17/2$ target.

On $1153\le|p|\le1168$, the original unweighted floor is weakest at $p=1161$, giving $281750777168599/43008000000000>131/20$ after one complete crossing debit. The separately minimized positive-affine floor is $307876335762349/43008000000000>143/20$, also at $p=1161$, gaining $40227/1048576$ over the fixed diagonal-paired floor. The [concave-weight argument](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-eleven-concave-weights) explains how the same two complete actions control concave profiles; the native midpoint supplier improves none of these sixteen affine integer radii. The [endpoint appendix](appendix-b-cm-endpoints.md) and [original complete receipts](https://github.com/the-omega-institute/trureturing-experiments/tree/703a1f1c8294c3e22dec7e33e5a7ab5a51bdd452/experiments/cm-eleven-sector/p1153-1168) preserve every original endpoint and all four comparison roots. These sufficient floors cannot be added and do not solve the continuous $17/2$ target.

The final row takes $I=\{2,\ldots,1232\}$, comprising $2462$ signed carriers, and proves positivity of the complete mixed form on dimension $13865984$, with strict margin $849438161/8601600000000$ above $17/20$. Orthogonal compression cannot increase the complete crossing-error operator norm, so subtract $\varepsilon_{11}/2+\eta_{11}$ only once. Each $16$-positive-carrier subband has dimension $180224$. Adding $p=\pm1$ leaves the unit carriers as the smallest matching lower bound, so the entire $13877248$-dimensional band $1\le|p|\le1232$ retains the preceding $-4/25$ floor. This still proves neither positivity of the enlarged band nor a negative witness.



## Complete Carrier Blocks and Symmetry Comparison {#sec-ou-appb-cm-eleven-symmetry-box-band}

On $1169\le|p|\le1184$, the sixteen complete matching blocks reuse the length-ten Gamma head, all $322$ signed arithmetic terms, three primitive corrections, ordered endpoint products, integer/sign/equality guards, the weighted form domain and one crossing debit. Every native carrier exits $0$; all $90112$ rows and $253800448$ upper-triangle entries are covered. Independent exact checks sample $9680$ first-square and $80$ fourth-power entries, without a complete native replay. The affine postprocessor uses at most $125$-bit weights and $163$-bit actions with arbitrary-precision integers.

The symmetry moment and full-box formulas in the [comparison-weight appendix](appendix-b-cm-comparison-weights.md#sec-ou-appb-cm-symmetry-box) were independently audited, including degenerate boxes, constructive coordinate maximizers and the nonsymmetric counterexample. They tighten no row on these fixed matrices: the symmetry supplier and the previous midpoint supplier have the same integer radius in all sixteen blocks. This is zero native gain for this fixed family, not a claim about unrestricted weights or true CM energy.

The exact affine radii and fully debited floors are:

| $p$ | original $k_p$ | affine $k_{\mathrm{aff,p}}$ | original post-crossing floor |
| ---: | ---: | ---: | ---: |
| $1169$ | $10828405$ | $10201113$ | $305725498963189/43008000000000$ |
| $1170$ | $10973064$ | $10274759$ | $149914497172421/21504000000000$ |
| $1171$ | $10983201$ | $10536928$ | $59889992447381/8601600000000$ |
| $1172$ | $10729742$ | $10061997$ | $77470613360533/10752000000000$ |
| $1173$ | $10865907$ | $10172645$ | $60866848292507/8601600000000$ |
| $1174$ | $10884655$ | $10191392$ | $303601929856747/43008000000000$ |
| $1175$ | $10832000$ | $10128301$ | $152899112871017/21504000000000$ |
| $1176$ | $10788436$ | $10173551$ | $6152432348423/860160000000$ |
| $1177$ | $11084007$ | $10367793$ | $295535143999603/43008000000000$ |
| $1178$ | $10845687$ | $10151834$ | $305346512594659/43008000000000$ |
| $1179$ | $10615928$ | $10020271$ | $157403357718413/21504000000000$ |
| $1180$ | $11092219$ | $10362657$ | $295307805303487/43008000000000$ |
| $1181$ | $10742141$ | $10067769$ | $12388116211381/1720320000000$ |
| $1182$ | $10950865$ | $10194948$ | $301178361169081/43008000000000$ |
| $1183$ | $10753214$ | $10003438$ | $77330377717321/10752000000000$ |
| $1184$ | $10672264$ | $10012137$ | $156339032693573/21504000000000$ |
| $1185$ | $10789153$ | $10059268$ | $12316803959377/1720320000000$ |
| $1186$ | $10923411$ | $10259140$ | $302449701569383/43008000000000$ |
| $1187$ | $10661565$ | $9953005$ | $313225726700653/43008000000000$ |
| $1188$ | $10724752$ | $10198730$ | $155335144827809/21504000000000$ |
| $1189$ | $10768188$ | $10161767$ | $154462460885147/21504000000000$ |
| $1190$ | $10949179$ | $10254123$ | $60307523831987/8601600000000$ |
| $1191$ | $10993821$ | $10268823$ | $299742725617549/43008000000000$ |
| $1192$ | $10705855$ | $10001972$ | $311589926776027/43008000000000$ |
| $1193$ | $10938645$ | $10257437$ | $302077964844373/43008000000000$ |
| $1194$ | $10715926$ | $10127493$ | $77812239756931/10752000000000$ |
| $1195$ | $10972519$ | $10244961$ | $300760641769459/43008000000000$ |
| $1196$ | $10843812$ | $10120255$ | $153037807369799/21504000000000$ |
| $1197$ | $11398660$ | $10797550$ | $141677061039383/21504000000000$ |
| $1198$ | $11054402$ | $10364046$ | $92971873103/13440000000$ |
| $1199$ | $11001460$ | $10245634$ | $149858664006431/21504000000000$ |
| $1200$ | $10631501$ | $10062937$ | $314927282553181/43008000000000$ |
| $1201$ | $11135005$ | $10248079$ | $294311576386573/43008000000000$ |
| $1202$ | $10974049$ | $10205096$ | $300949082581417/43008000000000$ |
| $1203$ | $10895019$ | $10146160$ | $12169052516839/1720320000000$ |
| $1204$ | $11079206$ | $10491207$ | $74176875938719/10752000000000$ |
| $1205$ | $11031062$ | $10253034$ | $74679466526659/10752000000000$ |
| $1206$ | $10937425$ | $10353863$ | $302594122675513/43008000000000$ |
| $1207$ | $10668732$ | $10061115$ | $31365038092639/4300800000000$ |
| $1208$ | $10988612$ | $10261787$ | $6011318403983/860160000000$ |
| $1209$ | $10881894$ | $10210362$ | $76244653395919/10752000000000$ |
| $1210$ | $10840760$ | $10134674$ | $30670130880073/4300800000000$ |
| $1211$ | $11022959$ | $10283707$ | $59852766413039/8601600000000$ |
| $1212$ | $10956648$ | $10174596$ | $151009559483477/21504000000000$ |
| $1213$ | $10738204$ | $10100031$ | $155507103339947/21504000000000$ |
| $1214$ | $10793127$ | $10124862$ | $308796946788019/43008000000000$ |
| $1215$ | $10794875$ | $10165871$ | $308760663574591/43008000000000$ |
| $1216$ | $11035071$ | $10252421$ | $298944257494747/43008000000000$ |
| $1217$ | $10607425$ | $10031263$ | $316519779351241/43008000000000$ |
| $1218$ | $11020311$ | $10299168$ | $299620326843331/43008000000000$ |
| $1219$ | $10771127$ | $10058895$ | $309876060213283/43008000000000$ |
| $1220$ | $10870809$ | $10147415$ | $305822807586097/43008000000000$ |
| $1221$ | $10736872$ | $10089755$ | $155675777687957/21504000000000$ |
| $1222$ | $11028261$ | $10341428$ | $299435262588613/43008000000000$ |
| $1223$ | $11004667$ | $10257956$ | $300438165616831/43008000000000$ |
| $1224$ | $11035013$ | $10428671$ | $299228657081701/43008000000000$ |
| $1225$ | $10789158$ | $10177681$ | $77336919119839/10752000000000$ |
| $1226$ | $10694226$ | $10162776$ | $19579779127519/2688000000000$ |
| $1227$ | $11246416$ | $10380695$ | $145331556849089/21504000000000$ |
| $1228$ | $10743289$ | $10091549$ | $62266843825373/8601600000000$ |
| $1229$ | $11041692$ | $10306319$ | $149565021067499/21504000000000$ |
| $1230$ | $11036336$ | $10505817$ | $149692350942353/21504000000000$ |
| $1231$ | $10679687$ | $10036901$ | $62809567036151/8601600000000$ |
| $1232$ | $11030495$ | $10393349$ | $299694149075899/43008000000000$ |

On $1169\le|p|\le1184$, the affine minimum is at $p=1171$ and equals $31775412825253/4300800000000>369/50$, improving the separately minimized fixed diagonal-paired floor by $50423/524288$. The original unweighted minimum is at $p=1180$ and equals $295307805303487/43008000000000$. The [original programs, complete receipts and manual argument](https://github.com/the-omega-institute/trureturing-experiments/tree/0e19c9a457baa9a820e37f98f830774800f90d01/experiments/cm-eleven-sector/p1169-1184) retain the zero-gain result for the same fixed supplier family.

On $1185\le|p|\le1200$, all $90112$ rows pass the same original unweighted test against the unchanged $p=3$ target; native production covers $253800448$ upper-triangle entries. Independent integer checks sample $9680$ first-square and $80$ fourth-power entries, without a complete native replay. Full Gamma tails, all $322$ signed terms, three primitive corrections, ordered endpoints, integer/sign/equality guards, the weighted domain and one crossing debit remain intact. The four sufficient floors below are minimized separately and cannot be added; the [original sources and complete receipts](https://github.com/the-omega-institute/trureturing-experiments/tree/7168d7998da80bbfa371b1363a9a5848c68d6084/experiments/cm-eleven-sector/p1185-1200) retain every row and preceding-integer rejection.

| Supplier | Weakest carrier $p$ | Fully debited floor |
| --- | ---: | ---: |
| Original unweighted | $1197$ | $141677061039383/21504000000000$ |
| Rowwise paired | $1197$ | $8857813019063/1344000000000$ |
| Fixed diagonal-weighted | $1197$ | $152266639164383/21504000000000$ |
| Positive affine | $1197$ | $77002256105629/10752000000000$ |

The positive-affine floor is strictly above $143/20$, gaining $42371/524288$ over the separately minimized fixed diagonal-weighted floor. Affine postprocessing uses arbitrary-precision integers, with at most $125$-bit weights and $163$-bit actions. No additional symmetry-supplier gain or unrestricted-weight optimum is claimed for these sixteen new blocks. The tables contain $1231$ original endpoint pairs and $104$ interval conclusions; the prefix floor remains strictly above $17/20$. These finite manual certificates do not settle the continuous $17/2$ CM Schur gap, general Dedekind, Hecke or Artin GRH, zero simplicity or an independent complete human proof.

On $1201\le|p|\le1216$, all $90112$ complete native rows pass the unchanged $p=3$ target. The [original sources and complete receipts](https://github.com/the-omega-institute/trureturing-experiments/tree/5d8c59a8aa3f75f311ed1a62f9ee83b54e4174f3/experiments/cm-eleven-sector/p1201-1216) document a computation covering all $253800448$ upper-triangle entries, while independent integer checks sample $9680$ first-square and $80$ fourth-power entries. The four sufficient floors use the same full Gamma tails, $322$ signed terms, three primitive corrections, coefficient error and one crossing debit; each is minimized separately.

| Supplier | Weakest carrier $p$ | Fully debited floor |
| --- | ---: | ---: |
| Original unweighted | $1201$ | $294311576386573/43008000000000$ |
| Rowwise paired | $1201$ | $294392623261573/43008000000000$ |
| Fixed diagonal-weighted | $1204$ | $320298173676751/43008000000000$ |
| Positive affine | $1204$ | $320824650239251/43008000000000$ |

The positive-affine floor is strictly above $149/20$, with exact gain $3209/262144$ over the separately minimized fixed diagonal-weighted floor. Its arbitrary-precision weights and actions use at most $125$ and $164$ bits, respectively. Ordered endpoint products and all integer, sign and equality guards remain unchanged. This is a manual finite certificate, without new Lean verification, an independent complete native replay or a claim of optimality over all positive weights.

On $1217\le|p|\le1232$, all $90112$ complete native rows pass the unchanged $p=3$ target. The [original sources and complete receipts](https://github.com/the-omega-institute/trureturing-experiments/tree/6b6fcad3c6417adfb1017fc17deedb315a3a2bfc/experiments/cm-eleven-sector/p1217-1232) document a computation covering all $253800448$ upper-triangle entries, while independent integer checks sample $9680$ first-square and $80$ fourth-power entries. The four sufficient floors use the same full Gamma tails, $322$ signed terms, three primitive corrections, coefficient error and one crossing debit; each is minimized separately.

| Supplier | Weakest carrier $p$ | Fully debited floor |
| --- | ---: | ---: |
| Original unweighted | $1227$ | $145331556849089/21504000000000$ |
| Rowwise paired | $1227$ | $72692212994857/10752000000000$ |
| Fixed diagonal-weighted | $1230$ | $315262547587831/43008000000000$ |
| Positive affine | $1230$ | $321144270244081/43008000000000$ |

The positive-affine floor is strictly above $373/50$, with exact gain $71701/524288$ over the separately minimized fixed diagonal-weighted floor. Its arbitrary-precision weights and actions use at most $125$ and $163$ bits, respectively. Ordered endpoint products and all integer, sign and equality guards remain unchanged. This is a manual finite certificate, without new Lean verification, an independent complete native replay or a claim of optimality over all positive weights.

## The Weighted Form Domain and Remaining Continuous Obligation {#sec-ou-appb-cm-eleven-form-domain}

The lowest carrier satisfies $L_1/2-C_1-149240179/125000000=5785096809621/2048000000000>14/5$, and all $1231$ blocks in the table exceed the same target. Thus, on the exact weighted Gamma form domain, the carrier union $\mathcal P:=\{p:1\le|p|\le1232\}\cup\{p:|p|\ge150000\}$ admits the same complete crossing budget and the preceding common floor strictly above $-3$, retaining all coupling between low and high carriers.

$$
\mathcal D_{\mathcal P}=\left\{(c_p)_{p\in\mathcal P}:c_p\in\mathbb C^{5632},\quad\sum_{p\in\mathcal P}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

The uniform two-sided Gamma comparison above, using the same finite positive index set $J$ on both sides, identifies this weighted diagonal domain with the full Gamma form domain by monotone convergence. The equivalent form topology makes finite carrier sums a core; bare $L^2$ convergence is insufficient. Let $m$ be a common lower bound for the chosen matching endpoints. For a nonzero family, fix $c_{p_0}\ne0$ and its actual surrogate-diagonal energy margin $g_0>0$ above $m\|c_{p_0}\|^2$. Every finite truncation containing $p_0$ has complete mixed energy at least $(m-\ell_{11})\|c_F\|^2+g_0$. Form convergence preserves this fixed margin even if the crossing estimate attains equality; no uniform positive margin over all carriers is needed.

For the corresponding floor on the entire eleven-sector space, a sufficient remaining obligation is to certify every complete matching block with $1233\le p\le149999$ by proving $L_p/2-\|V^{pp}\|>149240179/125000000$. These $148767$ positive blocks remain unresolved. Nine-sector certificates cannot replace these enlarged blocks. The other $1013$ phase sectors, the full continuous tail and the finite-rank-corrected $17/2$ Schur gap remain unresolved. These finite-band results are manual integer-certificate arguments, not Lean verification.

All results above are manual derivations (`ARGUED`). The reference baseline remains the $76{,}149$-line compact Dirichlet GRH proof (November 25, 2026) and the [Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). Classical RH and Dirichlet GRH have existing frozen Lean proofs; general Dedekind, Hecke and Artin GRH, zero simplicity and an independent complete human-readable proof retain their separate outstanding obligations.
