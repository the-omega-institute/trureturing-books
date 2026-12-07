# Eleven-Sector CM Boundaries, Integer Norms, and Mixed Floors

The [complete five-, seven-, and nine-sector bounds](appendix-b-cm-five-sector.md) introduce phase compression, the finite resolvent, and the Gamma comparison retaining cancellation between carrier signs. Here the full eleven-sector argument proceeds from boundary and crossing budgets to complete integer norm certificates and then to mixed floors on carrier bands. The [endpoint appendix](appendix-b-cm-endpoints.md) retains the original block suppliers and exact endpoints; the paired comparison criteria are proved here.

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

The subtraction is signed. The [unified weighted paired proof](#sec-ou-appb-cm-eleven-paired-gate) specializes to all-ones weights and constant row bounds $B,H$, giving $\|Q_p\|\le k/D$ without square-root functions or intermediate rounding. It reuses the [frozen complex row estimate](lean:D5/S3/Weil/ProjectiveRayleigh/ScaledComplexQuadraticRowBound.norm_complex_quadratic_le_scaled_rows) with coefficients $a_i=\overline{x_i}$. No positivity of $R_p$ or commutation is used. The combination and actual suppliers remain manual and require separate Lean formalization. Leastness is checked by the adjacent rejection $2(k-1)^2-H<0$ or $(2(k-1)^2-H)^2<2BP^2$, used only when $k>0$. When $B=H=0$, the least root is zero. Once the sign condition holds, $d$ and its square increase with $k$, so binary-search admission is monotone; arbitrary-precision integers handle the new quartic comparison, with native product, finite-endpoint and accumulator widths unchanged.

The sign condition is necessary. The scalar example $D=2,E=1,P=4,Q=1/2,R=0,U=1,H=2,B=0,k=0$ satisfies the same exact decomposition and both norm bounds, but has $d=-2$. The square condition holds, yet $\|Q\|=1/2>k/D$. If the old staged root $k_{\mathrm{st}}$ satisfies $2k_{\mathrm{st}}^2\ge2Pr_p+H$, then $d_{\mathrm{st}}\ge2Pr_p\ge0$ and $d_{\mathrm{st}}^2\ge4P^2r_p^2\ge2BP^2$, so the new least root cannot exceed it. This compares identical matrices and complete row bounds.

At $p=889$, $B_{889}=451385392633$, $r_{889}=475072$ and $H_{889}^{\mathrm{rad}}=2322518511562$. The quartic, staged radical, chord, uniform Hermitian and conservative estimates respectively give $k=11344040,11344049,11344414,11387020,11425841$. $15$ of the same sixteen matrices have strictly improved integer roots; the weakest carrier improves by $9/1048576$. All four earlier estimates remain available; the complete modulus bound for $R_p^2$ still uses the original chords. All $90112$ radical residue rows and $90112$ chord residue rows are retained, while separate direct convolution reproduces $50$ complete endpoint and maximizing rows, totaling $281600$ entries. The [original sources, complete receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/73534af805958a4ec83d09460d5016ec3e52fea2/experiments/cm-eleven-sector/p881-896) supply the adjacent sign and square comparisons and independently enclosed full Gamma endpoints. This remains a manual finite certificate, not a complete independent numerical audit or Lean verification.

For $897\le p\le912$, reuse the complete chord residue bound $H_p$ without claiming a least-integer residue or quartic norm improvement for this band. All $90112$ residue rows satisfy $1<H_p/(2D^2)<107/100<557539/286720$. At the weakest carrier $p=910$, $B_{910}=414803222288$, $r_{910}=455414$ and $H_{910}=2332515294906$; the chord residue, uniform Hermitian and conservative estimates respectively give $k=11109254,11152906,11192539$. These compare identical matrices, Gamma endpoints and coefficient errors. Adjacent integer-square comparisons are checked for each carrier, and an independent fifty-term positive logarithm expansion with an explicit tail re-encloses all sixteen full Gamma endpoints. The [original sources, exit receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/04fc2ed8192362bb0bbab5e6b7945fff098d312b/experiments/cm-eleven-sector/p897-912) preserve the actual algorithm and evidence scope; complete row-sum computation is distinct from sampled independent product checks, and no independent complete numerical replay or Lean verification is claimed.

### Positive Weights and Comparison-Matrix Feasibility

**Positive-diagonal weighted Schur bounds.** For $913\le p\le928$, retain the same $Q_p,R_p$, coefficient error $\delta_{11}$ and complete chord residue bound $H_p$. Let $u_{ij}\ge2|(R_p^2)_{ij}|$ be the original symmetric nonnegative integer majorant. The exact diagonal is $(R_p^2)_{ii}=\sum_j((\Re R_{p,ij})^2+(\Im R_{p,ij})^2)$. Choose positive integer weights and two row suppliers:


$$
\begin{aligned}
w_i&=\max\left(1,\left\lceil\sqrt{(R_p^2)_{ii}}\right\rceil\right),\\
B_0&=\max_i\sum_j u_{ij},\qquad
B_w=\max_i\left\lceil\frac{\sum_j u_{ij}w_j}{w_i}\right\rceil,\qquad
B=\min(B_0,B_w).
\end{aligned}
$$

The [unified proof](#sec-ou-appb-cm-eleven-paired-gate) uses the weighted row step to give $\|R_p\|^2\le B_w/2$; all-ones weights give $\|R_p\|^2\le B_0/2$, hence the minimum $B$. Zero rows receive weight one. No positivity of $R_p$ or optimality of these weights is assumed. The unweighted fallback matters: $R=\begin{pmatrix}1&1&1\\1&0&0\\1&0&-1\end{pmatrix}$ has weights $(2,1,2)$, $B_0=8$ and $B_w=10$.

**Exact weights at a prescribed threshold.** The desired norm bound first specifies a rational threshold to test. The following is a self-contained manual derivation (`ARGUED`). On a finite nonempty index set let $\mathsf U\ge0$ entrywise and $\theta>0$, put $A=\mathsf U/\theta$, and let $\mathbf1$ be the all-ones vector. With coordinatewise inequalities and integer powers,

$$
\exists w>0:\ \mathsf Uw<\theta w
\quad\Longleftrightarrow\quad
\exists m\ge1:\ A^m\mathbf1<\mathbf1.
$$

For the reverse implication, take $z_m=\sum_{j=0}^{m-1}A^j\mathbf1\ge\mathbf1$. Finite telescoping gives $(I-A)z_m=\mathbf1-A^m\mathbf1>0$, supplying the required weight. Conversely, given a strictly feasible $w$, put $b=\max_i(\mathsf Uw)_i/w_i<\theta$, $C=\max_iw_i/\min_iw_i\ge1$, and $\eta=1-b/\theta\in(0,1]$. Nonnegative matrices preserve coordinatewise order, so induction gives

$$
A^m\mathbf1\le C(1-\eta)^m\mathbf1,
\qquad (1-\eta)^m(1+m\eta)\le1.
$$

The second inequality also follows by induction, since $(1-\eta)(1+(m+1)\eta)=1+m\eta-(m+1)\eta^2$. Thus any integer $m\ge1$ with $1+m\eta>C$ makes the bound strictly smaller than $\mathbf1$; for example, $m=\lfloor(C-1)/\eta\rfloor+1$. No symmetry, irreducibility or spectral-radius theorem is needed.

For integral $\mathsf U$ and $\theta=a/c$ with positive integers $a,c$, the certificate can be entirely integral:

$$
\begin{aligned}
v_m&=\sum_{j=0}^{m-1}a^{m-1-j}(c\mathsf U)^j\mathbf1
       \ge a^{m-1}\mathbf1>0,\\
(aI-c\mathsf U)v_m&=a^m\mathbf1-(c\mathsf U)^m\mathbf1.
\end{aligned}
$$

Starting from $p_0=\mathbf1,v_0=0$, the recurrence $p_{r+1}=c\mathsf Up_r$, $v_{r+1}=av_r+p_r$ retains only two vectors. For rational $\mathsf U=G/f$ with integral $G$ and positive integer $f$, clear the matrix denominator too, using the integer pair $(af,cG)$. Exact common scaling preserves row ratios; componentwise rounding need not. Growing integers still require the existing range guards or arbitrary-precision arithmetic.

**A row test directly from the matching floor.** Retain the same $Q_p,R_p,H_p,L_p,\delta_{11}$, $D,E$ and $P=D^2/E$. For a desired strict matching floor $T$ and positive weights, set

$$
\begin{aligned}
k&=\left\lceil D(L_p/2-\delta_{11}-T)\right\rceil-1,\\
d&=2k^2-H_p>0,\qquad \theta_k=\frac{d^2}{2P^2},\\
2P^2(\mathsf Uw)_i&\le d^2w_i\quad\text{for every }i.
\end{aligned}
$$

Here $k$ is the largest integer satisfying $k/D+\delta_{11}<L_p/2-T$; use it only when $k\ge0$. For the same symmetric majorant $u_{ij}\ge2|(R_p^2)_{ij}|$, the two-unit-vector Schur argument above gives $\|R_p\|^2\le\theta_k/2$. Consequently $2D^2\|Q_p\|^2\le2P\|R_p\|+H_p\le d+H_p=2k^2$, so $L_p/2-\|V^{pp}\|\ge L_p/2-k/D-\delta_{11}>T$. Strict row inequalities admit the finite polynomial certificate; weak inequalities are accepted directly. If $k<0$, this denominator has no nonnegative candidate; squaring cannot admit $d<0$, while $d=0$ is handled directly only in the degenerate case of a zero majorant.

Keep equality certificates: for $\mathsf U=\theta I$, every positive weight meets the weak row test, but every finite polynomial residual is zero. One failed step is inconclusive: $\mathsf U=\left(\begin{smallmatrix}0&4\\0&0\end{smallmatrix}\right)$, $\theta=1$ fails at $m=1$ and passes at $m=2$. Compare thresholds exactly before taking integer ceilings; $5/2<11/4$, whereas $\lceil5/2\rceil=3>11/4$. No finite detection of failure or faster computation is asserted.

A finite obstruction certificate is $y\ge0,y\ne0$ with $\mathsf U^Ty\ge\theta y$: a strictly feasible weight would give $y^T\mathsf Uw<\theta y^Tw$, but also $y^T\mathsf Uw=(\mathsf U^Ty)^Tw\ge\theta y^Tw$. The transpose is necessary for nonsymmetric matrices. Concretely, in dimension three take the Hermitian matrix $R=3I-J$, with $J$ the all-ones matrix. It vanishes on the all-ones direction and equals $3I$ on the sum-zero plane, so $\|R\|^2=9$, while $R^2=3R$ gives

$$
\mathsf U=2|R^2|=\begin{pmatrix}12&6&6\\6&12&6\\6&6&12\end{pmatrix},
\qquad \mathsf U\mathbf1=24\mathbf1.
$$

At $\theta=20$, $y=\mathbf1$ excludes every strict weight; at a minimum coordinate of any positive weight, the row ratio is at least $24$, excluding even the weak test, although the true norm square is $9<\theta/2=10$. Loss of signs in a majorant can prevent it from reaching a true norm target; this does not refute CM positivity. The criterion preserves the complete Gamma bound, coefficient error, ordered finite endpoints, weighted form domain and single common crossing debit, as well as every stronger published floor.

Use this $B$ in the preceding signed quartic test, retaining the original chord $H_p$. Both the complete residue supplier and the modulus ceiling for $R_p^2$ remain chord bounds. The least roots, with rejection at each preceding integer, are:

| $p$ | $B_0$ | $B_w$ | $H_p$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: |
| $913$ | $444923446729$ | $347210714090$ | $2336076620567$ | $10630819$ |
| $914$ | $449005785688$ | $337580863310$ | $2337402049979$ | $10557132$ |
| $915$ | $372135933016$ | $302030553045$ | $2336240142736$ | $10270540$ |
| $916$ | $370386538404$ | $295080147793$ | $2341009687799$ | $10211714$ |
| $917$ | $373668782666$ | $294584200647$ | $2337379174637$ | $10207380$ |
| $918$ | $353584002297$ | $281241075528$ | $2337110048474$ | $10091098$ |
| $919$ | $400568209996$ | $307605480084$ | $2341325411801$ | $10317212$ |
| $920$ | $366003716768$ | $283424273665$ | $2353557145247$ | $10110808$ |
| $921$ | $374626773447$ | $293512068759$ | $2344291037669$ | $10198354$ |
| $922$ | $365548046120$ | $298954369792$ | $2346573796689$ | $10244831$ |
| $923$ | $392564045293$ | $308853426189$ | $2338912089277$ | $10327487$ |
| $924$ | $415808087478$ | $315597422836$ | $2339831926186$ | $10382819$ |
| $925$ | $390476680851$ | $295147347168$ | $2341588944304$ | $10212303$ |
| $926$ | $368087885515$ | $287904776324$ | $2344995825176$ | $10149865$ |
| $927$ | $369418752686$ | $295869686589$ | $2336075035423$ | $10218341$ |
| $928$ | $401349364822$ | $340026351077$ | $2338811446213$ | $10576033$ |

At $p=913$, the weighted quartic, unweighted quartic, staged chord, uniform Hermitian and conservative roots are respectively $10630819,11303889,11303895,11346720,11385678$. All sixteen weighted roots strictly improve the same-matrix unweighted quartic roots. Weighting gains $673070/1048576$ at this carrier; removing intermediate rounding gains another $6/1048576$. The unweighted quartic band is separately minimized at $p=914$, with floor $274588706637319/43008000000000$, below $659/100$. The stronger weighted conclusion depends on the actual new row supplier.

Weighted row numerators use signed $128$-bit accumulators: before accumulation, the original complete conservative bound times the maximum weight is checked below $2^{126}$, and each ceiling is checked below $2^{61}$ before a signed $64$-bit cast. Every one of the $90112$ diagonal weights is independently reconstructed from the complete saved matrices. Separate arbitrary-precision products check $9680$ first-square entries and $80$ fourth-power entries, including both finite endpoints. The [original sources and exact receipts](https://github.com/the-omega-institute/trureturing-experiments/tree/554995f5dbe4498fb8f17391420a39dee00036e3/experiments/cm-eleven-sector/p913-928) preserve all $90112$ rows, $253800448$ upper-triangle entries, independently re-enclosed full Gamma endpoints and the distinct scope of the sampled checks. This is a manual integer certificate, without Lean verification or an independent complete numerical replay.

### Exact Weight Updates with Every Fallback

**An exact shifted-weight update cannot worsen the row bound.** For $929\le p\le944$, update the same positive integer weights on the same symmetric nonnegative majorant. Put $b=\max_i(\mathsf Uw)_i/w_i\ge0$, so $a\le bw$. Entrywise nonnegativity and finite summation give

$$
\begin{aligned}
\mathsf U&=(u_{ij}),\quad a=\mathsf Uw,\quad v=a+w>0,\\
\mathsf Uv&=\mathsf Ua+a\le ba+a\le ba+bw=bv,\\
B_v&=\max_i\left\lceil\frac{(\mathsf Uv)_i}{v_i}\right\rceil\le B_w,
\qquad B_*:=\min(B_0,B_w,B_v),\qquad \|R_p\|^2\le B_*/2.
\end{aligned}
$$

Thus both the exact ratio and its integer ceiling are nonincreasing; a zero row still has $v_i=w_i>0$. The update needs neither irreducibility nor a Perron eigenvector. Apply the preceding Schur proof separately with all-ones, $w$ and $v$ weights to obtain the minimum bound. Retain the unweighted fallback, since the initial diagonal weights can worsen it. The signed quartic test with $B=B_*$ and the original chord residue bound $H_p$ gives these least integer roots:

| $p$ | $B_0$ | $B_w$ | $B_v$ | $H_p$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $929$ | $392419081022$ | $308886867044$ | $243184954818$ | $2340681187408$ | $9735199$ |
| $930$ | $383102444526$ | $293714911573$ | $232550950941$ | $2335499944172$ | $9628192$ |
| $931$ | $427360552437$ | $324998522062$ | $259291114634$ | $2333521390603$ | $9890426$ |
| $932$ | $451948871885$ | $370845641776$ | $285670463251$ | $2341924620032$ | $10130264$ |
| $933$ | $377781895362$ | $311217676984$ | $254802128354$ | $2333882333788$ | $9847862$ |
| $934$ | $375647546089$ | $302448814023$ | $259357823661$ | $2339592155404$ | $9891208$ |
| $935$ | $406093567140$ | $311366904700$ | $252450812567$ | $2334413802988$ | $9825352$ |
| $936$ | $395795682552$ | $297649699916$ | $244407810197$ | $2336622621143$ | $9747159$ |
| $937$ | $397285036282$ | $295268450490$ | $245766994421$ | $2337280572100$ | $9760533$ |
| $938$ | $368305837318$ | $297646232219$ | $233270906475$ | $2336957589650$ | $9635579$ |
| $939$ | $433298831372$ | $342708337218$ | $270732656975$ | $2341231534910$ | $9996691$ |
| $940$ | $417586993346$ | $312596944039$ | $256571817225$ | $2346607805219$ | $9865034$ |
| $941$ | $389876495599$ | $316451606249$ | $261280267449$ | $2344756385195$ | $9909398$ |
| $942$ | $348929269269$ | $277391152613$ | $231611188672$ | $2338098482663$ | $9618640$ |
| $943$ | $405800891292$ | $321948138773$ | $260779321925$ | $2338354040225$ | $9904540$ |
| $944$ | $380699982592$ | $300464534934$ | $245892423242$ | $2338324969099$ | $9761790$ |

All sixteen updated roots are strictly smaller than their initial weighted roots. The update alone gains between $382928/1048576$ and $675350/1048576$, separately from initial weighting and removal of intermediate rounding. The uniform Hermitian and conservative estimates still use their original unweighted $B_0$; the earlier least-integer residue improvement is not transferred to this band.

Componentwise rounding cannot replace the exact update. Take $R=\begin{pmatrix}-12&-12\\-12&-9\end{pmatrix}$, $\mathsf U=2R^2$ and $w=(17,15)$, giving $a=(17352,15318)$. Replacing the update by $\lceil a/46\rceil+w=(395,348)$ raises the maximum row ratio from $5106/5$ to $29640/29$, and its integer ceiling from $1022$ to $1023$, even for this genuine Hermitian square. The implementation uses exact $a+w$.

**Two exact updates and the condition for strict decrease.** For $945\le p\le960$, keep the same $Q_p,R_p,H_p$ and apply the preceding update again. The condition $\mathsf U\ge0$ and positivity of the weights allow iteration. Apply the weighted Schur proof separately to each weight vector to obtain

$$
\begin{aligned}
z&=(\mathsf U+I)v=(\mathsf U+I)^2w>0,\qquad
B_z=\max_i\left\lceil\frac{(\mathsf Uz)_i}{z_i}\right\rceil\le B_v\le B_w,\\
B_{**}&:=\min(B_0,B_w,B_v,B_z),\qquad \|R_p\|^2\le B_{**}/2,\\
e&=bw-\mathsf Uw\ge0,\qquad
bz-\mathsf Uz=(\mathsf U+I)^2e=e+2\mathsf Ue+\mathsf U^2e.
\end{aligned}
$$

The last identity follows by finite-sum linearity and $\mathsf U(\mathsf U+I)=(\mathsf U+I)\mathsf U$, with $b=\max_i(\mathsf Uw)_i/w_i$. On a finite nonempty index set every summand is nonnegative. Coordinate $i$ is strictly positive exactly when row $i$ reaches some row $j$ with $e_j>0$ along a directed path of at most two entries satisfying $u_{ij}>0$, including zero steps. Thus the exact maximum ratio after two updates is strictly below $b$ exactly when every row satisfies this reachability condition. Irreducibility is unnecessary; for $\mathsf U=\operatorname{diag}(2,1)$ and $w=(1,1)$, the first saturated component never decreases. This criterion compares the initial and twice-updated exact ratios; strict integer-ceiling improvement and comparison with the once-updated least quartic root require separate checks. The following roots use the original chord residue $H_p$ and signed quartic test, retaining every fallback:

| $p$ | $B_0$ | $B_w$ | $B_v$ | $B_z$ | $H_p$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $945$ | $379643342670$ | $298659585158$ | $243563070588$ | $236942438400$ | $2352037064691$ | $9673188$ |
| $946$ | $360787127413$ | $284163362784$ | $234450103989$ | $227765533958$ | $2338652752683$ | $9578985$ |
| $947$ | $424803021677$ | $328945888737$ | $252700826571$ | $242800007031$ | $2340731693912$ | $9731393$ |
| $948$ | $363322020761$ | $297697228668$ | $240241864763$ | $233035588522$ | $2340859785283$ | $9633280$ |
| $949$ | $377043515440$ | $294419403175$ | $241261645617$ | $236261819471$ | $2335686638084$ | $9665899$ |
| $950$ | $365107781034$ | $296824140925$ | $241589685399$ | $235438982626$ | $2338125939714$ | $9657640$ |
| $951$ | $375339838828$ | $281963780709$ | $228549749099$ | $222013325790$ | $2339705747248$ | $9518733$ |
| $952$ | $400173491232$ | $304615508250$ | $254164691210$ | $247253228277$ | $2337528471528$ | $9775082$ |
| $953$ | $397851779450$ | $308957560192$ | $253347392121$ | $245903095138$ | $2343653214460$ | $9762031$ |
| $954$ | $383784408042$ | $318370981846$ | $254027358574$ | $247091421776$ | $2337131492004$ | $9773492$ |
| $955$ | $383761873878$ | $284441958632$ | $232774033691$ | $227864993272$ | $2333261578548$ | $9579877$ |
| $956$ | $395513142268$ | $288090876750$ | $238360497402$ | $231128003766$ | $2332072866073$ | $9613526$ |
| $957$ | $380950165954$ | $292374259722$ | $242725792457$ | $235839863370$ | $2353343810583$ | $9662091$ |
| $958$ | $360705478992$ | $306075985899$ | $235316183288$ | $228546260006$ | $2337645277147$ | $9587053$ |
| $959$ | $388942753442$ | $304136376037$ | $242488525746$ | $234818041893$ | $2336951990590$ | $9651316$ |
| $960$ | $354886583620$ | $279080283827$ | $229132953711$ | $222452293703$ | $2343952920547$ | $9523486$ |

### Individual, Common, and Paired Suppliers

**The original unweighted bound already reaches the target.** For $961\le p\le1072$, first test the original $B_0=\max_i\sum_j u_{ij}$ against the fixed matching target $T_0=2057305236341/409600000000$. Put $K=\lceil D(L_p/2-\delta_{11}-T_0)\rceil-1$ and $d_K=2K^2-H_p$. Every block has $K\ge0$, $d_K>0$, and all $5632$ rows satisfy $2P^2\sum_j u_{ij}<d_K^2$. Thus $\mathsf U\mathbf1<\theta_K\mathbf1$: the preceding finite criterion holds at $m=1$ with weight $\mathbf1$, without constructing diagonal weights or applying shifted updates. With the same $B_0,H_p$, take the least nonnegative integer satisfying $d=2k_p^2-H_p\ge0$ and $d^2\ge2B_0P^2$. The preceding signed quartic proof gives $C_p=k_p/D+\delta_{11}$; adjacent integer rejection checks leastness. The [target argument below](#individual-common-and-paired-suppliers) also gives strict and weak direct rational target criteria that avoid final integer rounding, retaining both the signs before squaring and the separate Gamma strictness.

**A shorter proof with common row bounds.** For $1025\le p\le1040$, use the complete common row bounds $B_*=430990965801$, $H_*=2359489123302$ and $L_*=L_{1025}$. The same root-free quartic comparison gives common mixed floor $284187469117129/43008000000000>33/5$. The [common-supplier argument below](#individual-common-and-paired-suppliers) supplies the proof, a counterexample where the common envelope fails while individual targets pass, and the relocated weight-width guards. This shorter argument loses $27132199/2000000000$ against the individual minimum; all individual certificates and their stronger floor remain intact, with no new matrix supplier or independent replay claim. The fourth-power and residue suppliers can also be paired at each row. The [paired-supplier argument below](#sec-ou-appb-cm-eleven-paired-gate) gives the complete manual proof through a finite Hermitian negative-eigenvalue contradiction. For $1041\le p\le1056$, the original floor $7071522087523/1075200000000>657/100$ is retained, while paired rows improve it to $28294447334467/4300800000000>3289/500$, an exact gain of $1019/524288$. Both minima occur at $p=1041$. This improvement adds no matrix rows and replaces neither original endpoints nor stronger historical bands. For $1057\le p\le1072$, the original floor is $283456131715243/43008000000000>659/100$ and the paired-row floor is $141775213318559/21504000000000>824/125$, an exact increase of $2299/1048576$; both minima occur at $p=1060$. That paired-supplier argument gives two exact relative-supplier brackets and the complete integer criterion, distinguishing headroom in the abstract supplier class from perturbation bounds for the actual fixed matrices.

The all-ones weight vector has every coordinate equal to $1$; it need not have Euclidean norm $1$. The target tests below first keep common suppliers, then pair the two suppliers at each row before allowing general positive weights. Supplementary integer roots follow the complete comparison arguments; the [original endpoint table](appendix-b-cm-endpoints.md) retains each original $L_p,C_p$ pair.

**The weak boundary of a strict matching target.** Put $D=2^{20}$, $P=2^{28}$, $\delta_{11}=58443/524288$ and $T_0=2057305236341/409600000000$. Retain the complete residue-row bound $H_p$ and complete fourth-power majorant $B_0$, and define

$$
\begin{aligned}
\xi&=D(L_p/2-\delta_{11}-T_0),\qquad K=\lceil\xi\rceil-1,\\
d_j&=2j^2-H_p,\qquad
\mathcal A(j):=[d_j\ge0\ \land\ d_j^2\ge2B_0P^2].
\end{aligned}
$$

Take the least nonnegative integer satisfying $\mathcal A(k_p)$. The predicate is eventually true and is monotone in nonnegative integers $j$ once $d_j\ge0$. The preceding Hermitian norm argument gives $C_p=k_p/D+\delta_{11}$, so for $K\ge0$ the exact equivalence is

$$
L_p/2-C_p>T_0
\quad\Longleftrightarrow\quad k_p<\xi
\quad\Longleftrightarrow\quad k_p\le K
\quad\Longleftrightarrow\quad d_K\ge0\ \land\ d_K^2\ge2B_0P^2.
$$

The last step uses leastness and monotonicity; the sign condition before squaring is essential. This characterizes the endpoint supplied by this unweighted bound, rather than the true operator norm. Equality in the row threshold can retain a strict matching margin: in the scalar example $D=E=P=1$, $Q=R=1$, $H=0$, $B_0=2$, $L=4$ and $\delta=T_0=0$, we have $\xi=2$, $K=k=1$ and $d_K^2=2B_0P^2=4$, yet $L/2-C=1>0$. This is an abstract boundary example, not an actual CM block; strict row slack is sufficient rather than necessary.

At $p=961$, the original parameters are $B_0=414875680011$, $H_p=2337268129881$, $k_p=11109838$, while the target integer is $K=17185443$. The [original sources, complete row receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/c4452bc580c5995470607e7ef5c8a6cc16b1942c/experiments/cm-eleven-sector/p961-976) preserve all $90112$ target-row comparisons and production of $253800448$ upper-triangle entries, with arbitrary-precision direct samples of $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete replay. All sixteen first-square bounds miss the same target; all original fourth-power bounds reach it. This proves neither optimality of the unweighted supplier nor redundancy of the earlier stronger weighted certificates. The positive Gamma head, complete logarithmic tail, independent fifty-term enclosure with explicit remainder, all signed arithmetic terms, both endpoints, product order and integer-width guards remain intact. This is a manual certificate (`ARGUED`), without Lean verification.

All sixteen actual blocks $977\le p\le992$ have $d_K>0$, and every scalar row satisfies $2P^2\sum_j u_{ij}<d_K^2$. The original unweighted test already passes with $m=1$ and weight $\mathbf1$, without weight refinement. At $p=992$, the parameters are $B_0=444941528005$, $H_p=2340925554160$, $k_p=11304110$ and $K=17218734$. The [original sources, complete row receipts and exact reconciliation](https://github.com/the-omega-institute/trureturing-experiments/tree/79e25389cdbcfb5a363d9a4abdf0cefc0d09341f/experiments/cm-eleven-sector/p977-992) preserve all $90112$ target-row comparisons, production of $253800448$ upper-triangle entries and independent arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries; these samples are not an independent complete numerical replay. Every first-square bound misses the same target; this proves neither optimality of the unweighted bound nor redundancy of the earlier stronger weighted certificates. Full Gamma tails, independent enclosures with explicit remainders, signed terms, both finite endpoints, ordered products and integer-width guards are retained. This is a manual derivation (`ARGUED`), without Lean verification. [original unweighted target sources and receipts for $993\le p\le1008$](https://github.com/the-omega-institute/trureturing-experiments/tree/9f03ec9939bbdbeee8c2da878537b490dad97a2f/experiments/cm-eleven-sector/p993-1008).

**Compare the rational target directly.** The integer-root test can avoid its final integer rounding. Retain the same Hermitian decomposition, $B_0,H_p\ge0$, $D,P>0$ and coefficient error, and define the unrounded supplier root. For any rational number $r=a/c$, the following criteria are exact:

$$
\begin{aligned}
\alpha_p&=\sqrt{\frac{H_p+\sqrt{2B_0P^2}}2},\qquad
\|Q_p\|\le\alpha_p/D,\\
r&=a/c,\quad c>0,\qquad Z=2a^2-H_pc^2,\\
\alpha_p<r&\quad\Longleftrightarrow\quad
a>0\ \land\ Z>0\ \land\ Z^2>2B_0P^2c^4,\\
\alpha_p\le r&\quad\Longleftrightarrow\quad
a\ge0\ \land\ Z\ge0\ \land\ Z^2\ge2B_0P^2c^4.
\end{aligned}
$$

Since $\alpha_p\ge0$, strict comparison first requires $r>0$. Comparing nonnegative squares, $\alpha_p<r$ is equivalent to $\sqrt{2B_0P^2}<2r^2-H_p$; the right side must be positive. A second comparison of nonnegative squares and multiplication by the positive denominator $c^4$ gives the first criterion. The same two steps with nonnegative signs preserve equality and give the weak criterion; $a=0$ is admitted exactly when $B_0=H_p=0$. A negative sign branch cannot be admitted merely because its square is large. For the complete row maximum $B_0=\max_i\sum_j u_{ij}$, the last comparison is equivalent to checking every complete row. These large integers use arbitrary precision, independently of the native matrix-product width guards.

Take $r=D(L_p/2-\delta_{11}-T_0)$. The strict criterion exactly characterizes the unrounded endpoint $L_p/2-\delta_{11}-\alpha_p/D>T_0$. The weak criterion gives only the numerical endpoint $\ge T_0$; actual CM blocks separately satisfy the complete Gamma bound $\tau_0(pT)>L_p$, so the true matching-block margin is still strictly above $T_0$. This does not make the numerical endpoint itself strictly above $T_0$. For example, $D=P=1$, $Q=R=[1]$, $B_0=2$, $H_p=0$ and $r=1$ give $\alpha_p=r$: the strict criterion rejects and the weak one accepts. These criteria characterize the supplier; rejection neither refutes the true operator-norm target nor supplies a negative vector. Complete Gamma tails, crossings and the form domain retain their separate obligations.

The original integer criterion is equivalent to $\lceil\alpha_p\rceil<r$, which implies the direct strict criterion; the converse fails. A Gaussian-integer example retaining the original decomposition has $D=P=E=1$, $Q=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$, $R=Q^2=2I$, $H_p=0$, $B_0=8$ and $r=3/2$, so $\alpha_p=\sqrt2$. The integer target $K=1$ rejects, whereas $a=3,c=2,Z=18$ gives $324>256$ and the direct criterion accepts. Every previously accepted certificate remains valid. For the actual blocks $1009\le p\le1024$, both criteria pass all $90112$ rows; no additional block is rescued here, and no improvement to the norm supplier or running time is claimed.

Accumulation uses signed $128$-bit integers. Before conversion, check $0<a_i+w_i<2^{62}$ coordinatewise and $B_0\max_i v_i<2^{126}$ for every nonnegative partial sum; integer row ceilings must remain below $2^{61}$. An independent computation reconstructs all $90112$ initial weights from complete saved matrices, then every row of $a,v,\mathsf Uv$ from the full majorant. Split $v$ into four $16$-bit limbs, check $B_0(2^{16}-1)<2^{63}$ for each, and recombine using arbitrary-precision integers. Separate direct products check $9680$ first-square and $80$ fourth-power entries, covering both endpoints. The [original sources, full row receipts and exact acceptance](https://gist.github.com/AlyciaBHZ/2550e5c4f93593458562d875555acea4/8a9697cab5783091e814f235375f97add6a8403d) distinguish production of all $253800448$ upper-triangle entries, complete row-action replay and independent product samples; the latter two are not a second complete fourth-power replay. Every Gamma endpoint retains the positive head, complete logarithmic tail and an independent enclosure with explicit remainder. This is a manual certificate (`ARGUED`), without Lean verification.

The second updated positive integer weights and row actions require at most $92$ and $130$ bits respectively, so signed $128$-bit accumulation is insufficient. Expand each weight into nonnegative $16$-bit digits, check $B_0(2^{16}-1)<2^{63}$ before each limb dot product, and recombine exactly with arbitrary-precision integers. Neither weight update uses componentwise scaling or rounding; the earlier one-update $2^{62}$ and $2^{126}$ guards remain. Reconstruct all $90112$ second weights and row actions from the complete majorant, and directly check another $192$ complete row actions with arbitrary-precision integers. The [original sources and acceptance receipts](https://gist.github.com/AlyciaBHZ/9cbb6b390bc9510880d168579b881c18/630baf9e4734ae9a793742a2b9a21d9862c12bac) preserve production of all $253800448$ upper-triangle entries, complete row-action reconstruction and direct samples of $9680$ first-square and $80$ fourth-power entries. These are not a second complete fourth-power replay. Every Gamma endpoint retains the positive head, complete logarithmic tail and an independent enclosure with explicit remainder. This is a manual certificate (`ARGUED`), without Lean verification.

All sixteen least roots are strictly smaller than their once-updated roots. The second update alone gains $50104/1048576$ to $96522/1048576$. Compare two updates, one update, initial diagonal weights, unweighted quartic and staged chord bounds only on identical matrices and $H_p$. The uniform Hermitian and conservative estimates still use their original unweighted $B_0$; earlier least-integer residue bounds retain their original scope.

**One complete-row envelope for a family of carriers.** On a nonempty finite carrier set $I$, retain each Hermitian decomposition. Suppose every absolute row sum of $R_p^2$ and $U_p$ is at most $B_p/2$ and $H_p/2$ respectively, where $B_p,H_p\ge0$ and $D,P>0$. Apply the preceding complex quadratic-row estimate once to each matrix, with both weights one and $a_i=\overline{x_i}$. Hermitian symmetry supplies the required symmetry of entry norms and $x^*R_p^2x=\|R_px\|^2$. Taking the family maxima of the complete row bounds leaves a single common integer comparison:

$$
\begin{aligned}
U_p&=D^2Q_p^2-PR_p,\qquad B_*:=\max_{p\in I}B_p,\quad H_*:=\max_{p\in I}H_p,\\
2\|R_px\|^2&\le B_*\|x\|^2,\qquad 2|x^*U_px|\le H_*\|x\|^2,\\
d&:=2k^2-H_*\ge0,\qquad d^2\ge2B_*P^2,\qquad k\in\mathbb Z_{\ge0},\\
(2P\|R_px\|)^2&\le2B_*P^2\|x\|^2\le d^2\|x\|^2,\\
2D^2\|Q_px\|^2&\le2P\|x\|\|R_px\|+H_*\|x\|^2\le2k^2\|x\|^2.
\end{aligned}
$$

Both sides of the first square comparison are nonnegative, so $2P\|R_px\|\le d\|x\|$. Take real parts in the quadratic identity and apply Cauchy–Schwarz to obtain the last line; another nonnegative square comparison gives $\|Q_px\|\le(k/D)\|x\|$, including $x=0$. No matrices from distinct carriers are multiplied or required to commute. If every complete Gamma diagonal is strictly above $L_*/2$ and $\|V^{pp}-Q_p\|\le\delta_{11}$, each nonzero component has matching quotient strictly above $L_*/2-\delta_{11}-k/D$. A nonzero finite tuple has at least one nonzero component, so summing preserves strictness. Subtract $\ell_{11}$ once for the whole tuple, including reflected negative carriers and cross-sector couplings. The mixed floor is $L_*/2-\delta_{11}-k/D-\ell_{11}$; do not add subband floors that have already paid this crossing debit.

For $1025\le p\le1040$, both $B_*=430990965801$ and $H_*=2359489123302$ come from $p=1039$. Take $L_*=L_{1025}=43175957501/1000000000$: the complete positive Gamma series and its integral tail at $t=327680\cdot1025<1025T$ give a strict lower endpoint, and monotonicity of the complete Gamma symbol extends it to every $p\ge1025$. No monotonicity of arithmetic norms or matching endpoints is assumed. The least common root is $k=11215681$, giving common norm upper endpoint $11332567/1048576$, matching endpoint $22078260559149/2048000000000$ and, after one debit, $284187469117129/43008000000000>33/5$. The common target integer for the fixed $T_0$ is $K=17253049$, which passes the sign-guarded quartic gate. The original individual endpoints remain stronger: the minimum at $p=1039$ is $884241757237/81920000000$, giving mixed floor $11390836796977/1720320000000>331/50$. The common-envelope loss is exactly $27132199/2000000000$. Here both row extrema occur at the weakest carrier, so the loss is exactly half the Gamma lower-endpoint increase from the left carrier. All sixteen original endpoint pairs are retained.

A common envelope can lose dependence on the carrier. With $D=P=1$, the scalar carriers $(Q_1,R_1,U_1)=(1,1,0)$ and $(Q_2,R_2,U_2)=(1,0,1)$ satisfy the same decomposition. Their exact suppliers are $(B_1,H_1)=(2,0)$ and $(B_2,H_2)=(0,2)$, with individual unrounded norm bounds one. The common envelope $B_*=H_*=2$ instead gives $\alpha_*=\sqrt2>5/4$. Thus every individual target can pass while the common envelope fails. This is an abstract Hermitian supplier example, not a native CM rounding example or a refutation of the true norm target. The method reuses complete rows, adds no matrix computation and claims no running-time improvement. An infinite carrier union still needs the original Gamma weighted form domain, finite-carrier form core and complete crossing bound.

The original unweighted target test passes all $90112$ rows for $1025\le p\le1040$. Complete production covers $253800448$ upper-triangle entries, supplemented by independently recomputed arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries, including interior positions and both finite endpoints. These samples are not an independent complete numerical replay. All $322$ signed terms, three primitive corrections, ordered endpoint products, conjugation-compatible truncation toward zero, integer width guards before products and accumulation, and arbitrary-precision quartic gates remain intact. Every Gamma lower endpoint retains $64$ positive terms, the complete integral tail and an independent fifty-term rational logarithm enclosure with explicit remainder. See the [original sources, complete row receipts and common-envelope proof](https://github.com/the-omega-institute/trureturing-experiments/tree/a53bf032932cd5a5c106ea2a25a2e5368fe69986/experiments/cm-eleven-sector/p1025-1040). These are manual certificates (`ARGUED`), without Lean verification.


To use this table, first form the matching difference $L_p/2-C_p$ at the same carrier, take its minimum over the selected carriers, and then subtract the complete crossing loss $1435648021/344064000$ once. The minimum on $913\le|p|\le928$ is at boundary carrier $p=913$ and gives $303199407416791/43008000000000>7$ after that debit. The minimum on $897\le|p|\le912$ occurs at interior carrier $p=910$; the minimum on $881\le|p|\le896$ occurs at interior carrier $p=889$; the minimum on $865\le|p|\le880$ occurs at interior carrier $p=872$; the minimum on $849\le|p|\le864$ occurs at boundary carrier $p=849$; the minimum on $833\le|p|\le848$ occurs at interior carrier $p=841$; the minimum on $817\le|p|\le832$ occurs at interior carrier $p=822$; the minimum on $801\le|p|\le816$ occurs at interior carrier $p=802$; the minimum on $785\le|p|\le800$ occurs at boundary carrier $p=785$; the minimum on $769\le|p|\le784$ occurs at interior carrier $p=771$; the minimum on $753\le|p|\le768$ occurs at interior carrier $p=758$; the minimum for $737\le|p|\le752$ occurs at interior carrier $p=750$; the minimum for $721\le|p|\le736$ remains at $p=735$, while $705\le|p|\le720$ retains its minimum at $p=715$, and the preceding band $689\le|p|\le704$ retains its minimum at $p=689$; the two preceding bands $673\le|p|\le688$, $657\le|p|\le672$ retain their minima at $p=675$, $p=669$, respectively, and the cumulative prefix still has its minimum at $p=3$. On $945\le|p|\le960$, the minimum is at $p=952$ and gives $42512122945331/5376000000000>79/10$ after one debit; the preceding $p=932$ floor $>15/2$ on $929\le|p|\le944$ is unchanged. On $961\le|p|\le976$, the minimum is at $p=961$ and gives $71438952594661/10752000000000>33/5$ after one debit; the stronger preceding floor $>79/10$ on $945\le|p|\le960$ is unchanged. The table does not replace the analytic Gamma, compression and crossing-operator suppliers.

For $993\le p\le1008$, the original unweighted gate passes in all $90112$ scalar rows without refining weights. At $p=995$, $B_0=427612779442$, $H_p=2337734471518$, the least root is $k_p=11193359$ and $K=17221900$. The minimum matching endpoint is $22061022058983/2048000000000$; one complete crossing debit gives $283825460613643/43008000000000>659/100$. Production retains all $253800448$ upper-triangle entries; separate arbitrary-precision checks cover $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete replay. The full Gamma head and tail, independent logarithm enclosure, $322$ signed terms, primitive corrections, ordered products, finite endpoints and integer guards remain intact. This is a manual certificate (`ARGUED`), without new Lean verification.

For $1009\le p\le1024$, the weakest matching endpoint is at interior carrier $p=1016$, namely $21253007301251/2048000000000$. One complete crossing debit gives $266857150701271/43008000000000>31/5$, with strict margin $207550701271/43008000000000$. The original parameters are $B_0=498871557048$, $H_p=2333183013223$, $k_p=11628963$ and $K=17243801$. The original unweighted fourth-power test passes all $90112$ rows; complete production retains $253800448$ upper-triangle entries, with separate arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete numerical replay. The complete Gamma head and logarithmic tail, independent enclosures with explicit remainders, all $322$ signed terms, primitive corrections, both finite endpoints, ordered products and integer guards remain intact. See the [original sources, complete row receipts and rational target proof](https://github.com/the-omega-institute/trureturing-experiments/tree/ce0ab94084f1522993e0ec0d7a92591fef265265/experiments/cm-eleven-sector/p1009-1024). This is a manual certificate (`ARGUED`), without Lean verification.

### Paired Row Suppliers and Their Relative Headroom {#sec-ou-appb-cm-eleven-paired-gate}

**One weighted gate preserves both suppliers in every row.** Let $Q,R,U$ be Hermitian complex matrices on a nonempty finite index set, with $D,P>0$ and $D^2Q^2=PR+U$. Let $M$ be symmetric and entrywise nonnegative, with $M_{ij}\ge2|(R^2)_{ij}|$, and let $H_i\ge2\sum_j|U_{ij}|$. Choose one positive weight vector $w$ and $r\ge0$. If every row satisfies the following conditions, then $\|Q\|\le r/D$ in the original complex Euclidean norm:

$$
\begin{aligned}
a_i&:=\sum_j M_{ij}w_j,\qquad d_i:=2r^2-H_i\ge0,\\
d_i^2w_i&\ge2P^2a_i,\qquad
c_i:=d_i/(2P)\ge0,\quad C:=\operatorname{diag}(c_i).
\end{aligned}
$$

The first inequality below follows by expanding a nonnegative square. Multiply by $M_{ij}$ and exchange the symmetric finite double sum. Equivalently apply the previously cited frozen complex quadratic-row estimate to $R^2$, using coefficients $a_i=\overline{x_i}$, scaling vector $w$ and energy weights $c_i^2$; apply it to $U$ with all-ones scaling and energy weights $H_i/2$. For every complex vector $x$ this gives

$$
\begin{aligned}
2|x_i||x_j|&\le(w_j/w_i)|x_i|^2+(w_i/w_j)|x_j|^2,\\
\|Rx\|^2&\le\frac12\sum_i(a_i/w_i)|x_i|^2\le\|Cx\|^2,\\
\operatorname{Re}(x^*Ux)&\le\sum_i(H_i/2)|x_i|^2.
\end{aligned}
$$

To prove $R\le C$, suppose $C-R$ has a negative eigenvalue $\mu<0$ with nonzero eigenvector $v$. Then $Rv=Cv-\mu v$ and

$$
\|Rv\|^2-\|Cv\|^2
=\mu^2\|v\|^2-2\mu\sum_i c_i|v_i|^2>0.
$$

This contradicts $\|Rv\|\le\|Cv\|$. No commutation of $R,U,C$ is required. The exact Hermitian decomposition now gives

$$
\begin{aligned}
D^2\|Qx\|^2
&=P\operatorname{Re}(x^*Rx)+\operatorname{Re}(x^*Ux)\\
&\le\sum_i(Pc_i+H_i/2)|x_i|^2=r^2\|x\|^2.
\end{aligned}
$$

Comparing nonnegative squares proves the claim, including $x=0$; an empty index set is separately trivial. A zero $d_i$ is allowed: the gate forces $a_i=0$, and $M\ge0,w>0$ force that entire row of $M$ to vanish. For integral native suppliers and positive integer weights, rational targets have the entirely integral form

$$
z_i:=2n^2-H_i e^2\ge0,\qquad
z_i^2w_i\ge2P^2e^4a_i,\qquad r=n/e,\quad n\ge0,\ e>0.
$$

Both sign guards are essential. Weights are fixed before checking the whole gate; taking coordinatewise minima from different witnesses is invalid. These auxiliary Schur weights change neither the vector norm nor the global Gamma form domain. All-ones weights recover the paired supplier $D^2\|Q\|^2\le\max_i[H_i/2+P\sqrt{B_i/2}]$, where $B_i=\sum_jM_{ij}$. Replacing both rows by separate maxima recovers the original rectangular bound. For fixed witnesses, the least accepted integer is the maximum of the individual row roots. Weak equality is allowed, and rejection gives neither a true norm lower bound nor a negative vector.

The recovered all-ones-weight row bound is sharp in the abstract supplier class: take $R=\operatorname{diag}(\sqrt{B_i/2})$, $U=\operatorname{diag}(H_i/2)$ and $Q=D^{-1}\operatorname{diag}(\sqrt{P\sqrt{B_i/2}+H_i/2})$ to attain the maximum. This asserts no sharpness under the actual truncation and Toeplitz constraints. An exact strict-improvement example is $D=P=1,Q=I_2,R=\operatorname{diag}(0,1),U=\operatorname{diag}(1,0)$. The row suppliers are $(B,H)=(0,2),(2,0)$: the paired gate accepts $k=1=\|Q\|$, whereas the original rectangular envelope requires $k=2$.

For the actual CM blocks, $Q=Q_{\rm int}/D$, $D=2^{20}$ and $P=2^{28}$, while the proof uses the integer matrix $R=\operatorname{trunc}(Q_{\rm int}^2/P)$. The physically normalized rounded square is $R/E$, where $E=4096$ and $D^2=PE$. The complete fourth-power row suppliers bound $R^2$, not $(R/E)^2$. Truncation toward zero respects conjugation, making $R,U=Q_{\rm int}^2-PR$ Hermitian. The original `fourth_rows` and `residue_rows` share index $11i+s$ and must be paired row by row, without sorting either array independently. This postprocessor produces no new matrix or row.

Coefficients and complex products use signed $64$-bit integers, and first-square row sums use $128$-bit integers; the fourth-power check $8n^2M_R^2<2^{61}$ also covers the complete chord row sums, where $n=5632$ and $M_R$ is the largest absolute component of $R_p$. All norms here are complex Euclidean operator norms; the final ceiling is checked by integer squared inequalities. The 1151 complete fourth powers cover $6482432$ scalar rows and $18257769728$ upper-triangle entries, with integer ranges checked before products, endpoint updates and row-sum accumulation. Arbitrary-precision integers independently check $696355$ first-square entries and $5755$ fourth-power entries, including interior positions and both endpoints; these independent entry checks supplement the complete row-sum computation. The smallest certified matching lower bound in the table occurs at $p=3$, whose receipt gives $B_3=418788713682$ and $r_3=457597$, hence $\min_{2\le p\le1152}(L_p/2-C_p)=L_3/2-C_3=2057305236341/409600000000$, and $L_3/2-C_3-149240179/125000000=7679543057719/2048000000000>0$.

Set $C_p^{\rm pair}=k_{{\rm pair},p}/D+\delta_{11}$ and retain the original $C_p$. The true Gamma diagonal is strictly above $L_p/2$, so the true matching quotient is strictly above $L_p/2-C_p^{\rm pair}$. Alternatively set $r=D(L_p/2-\delta_{11}-T_0)>0$ and check the same quartics row by row. Weak equality preserves strictness of the true matching quotient, but does not make the numerical endpoint itself strict. Take the minimum endpoint over a finite carrier family, reflect by conjugation, and subtract $\ell_{11}$ once for the entire vector. Infinite closure still requires the original Gamma weighted form domain and finite-carrier form core.

**Relative supplier headroom at the same target.** Fix a nonempty finite carrier family and each $r_p=D(L_p/2-\delta_{11}-T_0)>0$. Relax the correspondingly indexed suppliers simultaneously to $sB_{p,i},sH_{p,i}$, with dimensionless $s\ge1$. This compares supplied upper bounds without assuming an error model for the actual matrices. Write $r_p=n_p/d_p$, $s=u/v$, where $n_p,d_p,u,v$ are positive integers. The paired gate is exactly equivalent to the following two integer comparisons:

$$
\begin{aligned}
z_{p,i}&:=2n_p^2v-H_{p,i}u d_p^2\ge0,\\
z_{p,i}^2&\ge2P^2B_{p,i}u v d_p^4.
\end{aligned}
$$

To prove this, multiply both $2r_p^2-sH_{p,i}\ge0$ and its squared comparison by positive denominators; the sign guard cannot be dropped. The equivalent scalar supplier bound is $sH_{p,i}/2+P\sqrt{sB_{p,i}/2}\le r_p^2$, continuous and nondecreasing in $s$. If $s=1$ is admitted and at least one supplier is positive, the finite family's common admissible set is a closed interval $[1,s_{\max}]$ with finite right endpoint. Taking $B_{p,*}=\max_iB_{p,i}$ and $H_{p,*}=\max_iH_{p,i}$ separately at each carrier gives the rectangular envelope. Its admissible set is contained in the paired set; when its baseline is admitted too, $s_{\rm rect}\le s_{\max}$.

For each fixed $s$, diagonal matrices $R_{ii}=\sqrt{sB_i/2}$, $U_{ii}=sH_i/2$, $Q_{ii}=\sqrt{PR_{ii}+U_{ii}}/D$ attain the bound in the abstract supplier class. These matrices at different $s$ do not describe a perturbation path for the actual fixed truncation or Toeplitz matrices, or establish their true tolerance. Rejection supplies no actual negative vector. Equality at the threshold gives a weak norm bound; strict true matching still comes from the separately strict complete Gamma lower bound.

For $1041\le p\le1056$, every original unweighted bound passes the fixed target. The weakest carrier $p=1041$ has matching endpoint $137594311347/12800000000$ and mixed floor $7071522087523/1075200000000>657/100$. Pairing the same complete rows gives $k_{{\rm pair},1041}=11262228<11264266$ and $C_{1041}^{\rm pair}=5689557/524288$. The weakest carrier remains $p=1041$, with matching endpoint $2201907028427/204800000000$ and, after one debit, $28294447334467/4300800000000>3289/500$. The exact improvement is $1019/524288$. The following table keeps every original root and lists the paired roots separately. Neither the original endpoint table nor stronger historical subbands are overwritten; the complete prefix remains strictly above $17/20$.

| $p$ | $k_p$ | $k_{{\rm pair},p}$ |
| ---: | ---: | ---: |
| $1041$ | $11264266$ | $11262228$ |
| $1042$ | $10857099$ | $10854624$ |
| $1043$ | $11243178$ | $11241149$ |
| $1044$ | $10990712$ | $10988446$ |
| $1045$ | $11193088$ | $11190577$ |
| $1046$ | $10918192$ | $10915789$ |
| $1047$ | $10679549$ | $10677217$ |
| $1048$ | $10855368$ | $10852998$ |
| $1049$ | $11013895$ | $11011566$ |
| $1050$ | $10778927$ | $10776926$ |
| $1051$ | $10826976$ | $10824822$ |
| $1052$ | $10757430$ | $10755323$ |
| $1053$ | $10722376$ | $10720165$ |
| $1054$ | $10950166$ | $10948039$ |
| $1055$ | $10972558$ | $10970586$ |
| $1056$ | $10831062$ | $10828553$ |
| $1057$ | $10827419$ | $10825371$ |
| $1058$ | $10828168$ | $10825565$ |
| $1059$ | $10735866$ | $10733594$ |
| $1060$ | $11268719$ | $11266420$ |
| $1061$ | $11149246$ | $11146550$ |
| $1062$ | $10767090$ | $10764921$ |
| $1063$ | $10866496$ | $10864607$ |
| $1064$ | $10833801$ | $10831275$ |
| $1065$ | $10877328$ | $10875024$ |
| $1066$ | $10980656$ | $10978531$ |
| $1067$ | $10653627$ | $10650885$ |
| $1068$ | $10920781$ | $10918612$ |
| $1069$ | $10991337$ | $10989536$ |
| $1070$ | $11127949$ | $11125516$ |
| $1071$ | $10811659$ | $10809223$ |
| $1072$ | $10917545$ | $10914857$ |

All $90112$ complete fourth-power rows and their correspondingly indexed residue rows pass the paired test, with rejection checked at every preceding integer. Original production covers $253800448$ upper-triangle entries, supplemented by independent arbitrary-precision samples of $9680$ first-square and $80$ fourth-power entries. These samples are not an independent complete replay. All $322$ signed terms, three primitive corrections, both finite endpoints, ordered products, complex chord ceilings and integer-width guards are retained. Every Gamma lower endpoint keeps $64$ positive terms, the complete integral tail and an independent fifty-term rational logarithm enclosure with explicit remainder. The paired postprocessor also passed $2767$ exact diagnostics. The finite Hermitian proof received mathematical and source review but has not been compiled in Lean; the actual interval, matrix-row and Gamma suppliers still require separate formalization. See the [original sources, complete row receipts and paired-row proof](https://github.com/the-omega-institute/trureturing-experiments/tree/c3598606ba53ba90ec122d92e0db8e8d825eee1b/experiments/cm-eleven-sector/p1041-1056). This is a manual argument (`ARGUED`), without Lean verification.

For $1057\le p\le1072$, all original unweighted target tests pass. The weakest carrier $p=1060$ has original matching endpoint $22043434968583/2048000000000$ and, after one debit, $283456131715243/43008000000000>659/100$. Pairing corresponding rows gives matching endpoint $11023962601479/1024000000000$ and mixed floor $141775213318559/21504000000000>824/125$. The weakest carrier remains $p=1060$, and the band floor improves by exactly $2299/1048576$. The table continues with all sixteen original and paired roots; the original endpoints and stronger historical subbands are retained.

For the same $1057\le p\le1072$ carrier family and fixed $T_0$, complete rowwise integer comparisons give

$$
\begin{aligned}
\frac{23264092561}{4294967296}&\le s_{\max}<\frac{11632046281}{2147483648},\\
\frac{2902734219}{536870912}&\le s_{\rm rect}<\frac{23221873753}{4294967296},\\
s_{\max}-s_{\rm rect}&>\frac{5277351}{536870912}.
\end{aligned}
$$

Both brackets have width $1/4294967296$. The paired upper factor is first rejected at $p=1060$, zero-based scalar row $5625$. All $90112$ complete row pairs participate; direct rational comparisons of both boundary factors total $180256$ checks, supplemented by an independent review of selected boundaries and endpoints. These postprocessors produce no new matrices. Original production covers $253800448$ upper-triangle entries; independent arbitrary-precision direct products sample only $9680$ first-square and $80$ fourth-power entries, including both endpoints, and are not an independent complete replay. All $322$ signed terms, three primitive corrections, ordered products, complex chords and integer-width guards remain. Each Gamma lower endpoint retains $64$ positive terms, the complete integral tail and an independent fifty-term rational logarithm enclosure with explicit remainder. The relative-factor criterion and actual suppliers still need separate formalization. This is a manual argument (`ARGUED`), not yet compiled in Lean. See the [original sources, complete row receipts and relative-supplier proof](https://github.com/the-omega-institute/trureturing-experiments/tree/be4d4e175e4da06f48ef564bab7ffe01346a068c/experiments/cm-eleven-sector/p1057-1072).

### Weak and Strict Comparison Boundaries {#sec-ou-appb-cm-eleven-comparison-boundaries}

**The exact weak and strict comparison boundaries.** Retain the finite real symmetric entrywise nonnegative $M$ above, and put $\theta_i:=d_i^2/(2P^2)\ge0$, $\Theta:=\operatorname{diag}(\theta_i)$ and $L:=\Theta-M$. The following is a manual proof (`ARGUED`), not compiled in Lean:

$$
\begin{aligned}
\exists w>0:\ Mw\le\Theta w&\quad\Longleftrightarrow\quad L\text{ is positive semidefinite},\\
\exists w>0:\ Mw<\Theta w&\quad\Longleftrightarrow\quad L\text{ is positive definite}.
\end{aligned}
$$

First prove the weak criterion. For any positive $w$, write $s=Lw$. Expanding squares and exchanging the symmetric finite double sum gives, for every real vector $x$,

$$
x^{\mathsf T}Lx=\sum_i\frac{s_i}{w_i}x_i^2+
\frac12\sum_{i,j}M_{ij}w_iw_j\left(\frac{x_i}{w_i}-\frac{x_j}{w_j}\right)^2.
$$

The expanded square terms total $\sum_i((Mw)_i/w_i)x_i^2-x^{\mathsf T}Mx$; cancellation with the first term proves the identity. If $s\ge0$, the right side is nonnegative, so $L$ is positive semidefinite; if every $s_i>0$, it is positive for $x\ne0$. Splitting a complex vector into real and imaginary parts gives the same conclusion. Matrix order here is quadratic-form order, not entrywise comparison.

For the converse, induct on matrix size, allowing the empty matrix in recursive calls. The real symmetric $L$ has nonpositive off-diagonal entries; write

$$
L=\begin{pmatrix}a&b^{\mathsf T}\\b&C\end{pmatrix},\qquad
S=C-bb^{\mathsf T}/a\quad(a>0).
$$

Positive semidefiniteness gives $a\ge0$, $b\le0$. If $a=0$, each two-by-two principal determinant gives $-b_j^2\ge0$, hence $b=0$; recurse on $C$ to obtain $v>0,Cv\ge0$, and take $w=(1,v)$. If $a>0$, evaluating the original quadratic form at $(-b^{\mathsf T}y/a,y)$ gives $y^{\mathsf T}Sy$, so $S$ is positive semidefinite and still has nonpositive off-diagonal entries. Recurse to obtain $v>0,Sv\ge0$. When $b\ne0$, take $w_1=-b^{\mathsf T}v/a>0$, giving $L(w_1,v)=(0,Sv)\ge0$; when $b=0$, take $w_1=1$, whose residual is instead $(a,Sv)\ge0$. This covers singular blocks, disconnected blocks and isolated zero coordinates without Perron theory. Rational data give rational recursive operations and witnesses; clearing finitely many positive denominators gives positive integer weights, with no bit-length or complexity bound.

The identity also determines the exact kernel. Join $i,j$ when $M_{ij}>0$, $i\ne j$. For a positive weak witness $w$ with $s=Lw\ge0$, zero energy requires $x_i/w_i$ to be constant on each connected component; one $s_i>0$ in that component forces the constant to vanish. Each component with entirely zero residual contributes exactly one kernel direction generated by the restriction of $w$. Conversely these vectors directly satisfy $Lx=0$. Nullity therefore equals the number of components with entirely zero residual; one zero residual coordinate does not imply singularity.

For the strict converse, retain the short inverse argument. Positive definiteness makes $L$ invertible; solve $Lw=\mathbf1$. Set $u_i=\max(-w_i,0)$, $v_i=\max(w_i,0)$, so $w=v-u$ with disjoint supports. Nonpositive off-diagonal entries give $u^{\mathsf T}Lv\le0$. If $u\ne0$, then $0\le u^{\mathsf T}\mathbf1=u^{\mathsf T}Lv-u^{\mathsf T}Lu<0$, a contradiction. Thus $w\ge0$; a zero coordinate would give a nonpositive left side in that row, contradicting the right side $1$. Hence $w>0$ and $Lw=\mathbf1>0$. Rational data give a rational witness and, after clearing denominators, an integer witness.

A boundary example is $L=\left(\begin{smallmatrix}4&-2\\-2&1\end{smallmatrix}\right)$: it is singular positive semidefinite, all-ones weights give residual $(2,-1)$, and $w=(1,2)$ gives zero residual; there is no strict witness. For $L=\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)$, the induction can give $w=(1/2,1)$ with residual $(0,3/2)$; the matrix remains positive definite and $w=(1,1)$ is a strict witness. If some $\theta_i=0$, weak feasibility forces the entire corresponding row and column of $M$ to vanish; that coordinate admits weak acceptance but prevents strict feasibility on the full index set. Removing either signs or symmetry breaks the criterion: $L=\left(\begin{smallmatrix}1&2\\2&1\end{smallmatrix}\right)$ has positive residual at $w=(1,1)$ but energy $-2$ at $x=(1,-1)$; $L=\left(\begin{smallmatrix}1&-4\\0&1\end{smallmatrix}\right)$ has nonnegative residual at $w=(4,1)$ but negative energy at $x=(1,1)$.

For CM, first retain $d_i=2r^2-H_i\ge0$; a large square cannot admit a negative sign branch. A weak witness exists exactly when $L(r)=\operatorname{diag}(d_i^2/(2P^2))-M$ is positive semidefinite, and the preceding Hermitian proof then gives $\|Q\|\le r/D$. This optimizes only the comparison certificate: discarding signs in $M$ can still exclude a true norm bound. Weights change neither the Euclidean norm nor the global Gamma form domain. No Schur recursion or optimal-weight solve has been performed on a native $5632$-dimensional matrix; new weights require fresh integer-width checks and cannot inherit the old $2^{126}$ guard.

Only when every $\theta_i>0$, the finite nonnegative-matrix polynomial criterion also gives

$$
A:=\Theta^{-1}M,\qquad
\exists w>0:\ Mw<\Theta w
\quad\Longleftrightarrow\quad\exists m\ge1:\ A^m\mathbf1<\mathbf1.
$$

The proof is the [finite-weight criterion above](#sec-ou-appb-cm-eleven-integer-norms)'s telescoping identity: $Mw<\Theta w$ is exactly $Aw<w$, and the reverse direction takes $w=\sum_{j=0}^{m-1}A^j\mathbf1\ge\mathbf1$. If $A=G/q$ with integral $G$ and positive integer $q$, then $v_m=\sum_{j=0}^{m-1}q^{m-1-j}G^j\mathbf1$ satisfies $(qI-G)v_m=q^m\mathbf1-G^m\mathbf1$. At $A=I$ every positive weight is weakly feasible but all finite polynomial residuals vanish; the weak criterion includes this singular boundary, and a failed degree remains inconclusive. For $M=\left(\begin{smallmatrix}0&4\\4&0\end{smallmatrix}\right)$ and $\theta=(1,25)$, $A\mathbf1=(4,4/25)$ fails but $A^2\mathbf1=(16/25,16/25)<\mathbf1$; $w=(5,29/25)$ works. The integer version $q=25,G=\left(\begin{smallmatrix}0&100\\4&0\end{smallmatrix}\right),v_2=(125,29)$ gives residual $(225,225)>0$. A common denominator can be large; no running-time gain is claimed.

A dual obstruction is $y\ge0,y\ne0$ with $M^{\mathsf T}y\ge\Theta y$; multiplying any strict row inequality by $y$ gives a contradiction. This excludes the comparison certificate only. In dimension three, $R=3I-J$ and $Q^2=R$ have $\|Q\|^2=3$, while $M=2|R^2|$ has row sums $24$. At $H=0,r=9/5$, $\theta=2r^4<24$ excludes even weak weights by their minimum coordinate, although $3<r^2$. No negative native CM vector follows.

### Two-Action Obstructions for All Positive Weights {#sec-ou-appb-cm-eleven-two-action-obstruction}

**Two retained actions can exclude every positive weight.** The energy identity also gives a negative certificate without solving the full matrix. Let the index set be finite and nonempty, let $M$ be real symmetric and entrywise nonnegative, and take $H_i\ge0$, $P>0$, retaining $r\ge0$ and $d_i(r)=2r^2-H_i\ge0$. Put $u=\mathbf1$ and fix a second positive vector $v$; suppose the complete actions $b=Mu$, $c=Mv$ are retained. Symmetry requires $\sum_i c_i=\sum_i v_i b_i$; this consistency identity alone does not verify the actions. With $V=[u,v]$, every positive weak comparison witness forces $V^{\mathsf T}L(r)V$ to be positive semidefinite.

For integral $M,H,v,P$ with $P>0$, $v_i>0$, take nonnegative integer $n$, positive integer $e$ and $r=n/e$, and define $z_i=2n^2-H_i e^2\ge0$. Clearing denominators by the positive factor $2P^2e^4$ gives the integer matrix

$$
\begin{aligned}
G&:=2P^2e^4V^{\mathsf T}L(n/e)V
   =\begin{pmatrix}A&B\\B&C\end{pmatrix},\\
A&=\sum_i z_i^2-2P^2e^4\sum_i b_i,\\
B&=\sum_i z_i^2v_i-2P^2e^4\sum_i c_i,\\
C&=\sum_i z_i^2v_i^2-2P^2e^4\sum_i v_i c_i.
\end{aligned}
$$

Direct expansion proves the three formulas. Positive semidefiniteness is exactly $A\ge0,C\ge0,AC-B^2\ge0$. Failure supplies an explicit integer negative direction: if $A<0$, take $(1,0)$; if $C<0$, take $(0,1)$; otherwise, if $A>0,AC-B^2<0$, take $(-B,A)$, with energy $A(AC-B^2)<0$; if $A=0,B\ne0$, take $(-(C+1),2B)$, with energy $-4B^2<0$. These branches cover every failure, while $A=B=0,C\ge0$ must remain accepted. For the chosen coefficients $(a,\beta)$, the vector $x=au+\beta v$ has strictly negative $L$ energy, hence $x\ne0$ even when the columns are dependent. The vector $x$ need not be positive. The preceding energy identity therefore excludes **every positive weak comparison weight** at this radius; zero energy alone gives no such exclusion. General real data give real coefficients; rational data require denominator clearing before asserting integer directions.

Above the sign boundary $r^2\ge\max_i H_i/2$, every $r_2>r_1$ makes $L(r_2)-L(r_1)$ a positive definite diagonal matrix. The finite-dimensional positive semidefinite cone is closed, and sufficiently large diagonal entries make $L(r)$ positive definite. Thus weak feasible radii form a closed upper ray with least element $r_{\rm cmp}$. If compression rejects $r_-$ and an original positive weight admits $r_+$, then

$$
r_-<r_{\rm cmp}\le r_+,\qquad
0\le\frac{r_+-r_{\rm cmp}}D<\frac{r_+-r_-}D.
$$

This bounds improvement of the comparison supplier, rather than lower-bounding the actual $Q$ norm. Evaluation needs only nine moments $\sum_i v_i^jH_i^k$ ($0\le j,k\le2$) and three $M$ bilinear moments; bisection with a fixed denominator needs no further native matrix action. The first accepted two-probe threshold is at least either one-probe threshold, but passing compression is only necessary.

A counterexample preserves the CM scalar form. Let $J$ be the all-ones matrix, $v=(1,2,3)$, $q=(1,-2,1)$, $M_0=4J$ and $M_1=4J+2qq^{\mathsf T}$. Both matrices are real symmetric and nonnegative, with the same $Mu=(12,12,12)$ and $Mv=(24,24,24)$. Take $P=1,r=2,H=(2,4,2)$; the sign guards hold and $\Theta=\operatorname{diag}(18,8,18)$. Both unscaled compressions equal $\left(\begin{smallmatrix}8&16\\16&68\end{smallmatrix}\right)$, with determinant $288>0$, yet the second diagonal entry of $\Theta-M_1$ is $-4$. Conversely, weighted Cauchy--Schwarz and $4\sum_i1/\theta_i=17/18$ give

$$
x^{\mathsf T}(\Theta-M_0)x
=\sum_i\theta_i x_i^2-4\left(\sum_i x_i\right)^2
\ge\frac1{18}\sum_i\theta_i x_i^2>0\quad(x\ne0).
$$

Thus identical complete actions do not determine full feasibility. These are abstract supplier matrices, without a claimed realization by the fixed native CM truncation.

For all $90112$ retained rows on $1089\le p\le1104$, exact postprocessing with denominator $1024$ computes each carrier's rejected radius, original admitted radius and negative-vector energy. All sixteen two-probe thresholds strictly improve the stronger one-probe threshold. Fix each stored $L_p$, $\delta_{11}$ and one complete crossing debit. Let $F_{\rm cmp}$ be the band floor obtained by using each carrier's least weak feasible radius. Then

$$
\begin{aligned}
\frac{154035303691019}{21504000000000}
&\le F_{\rm cmp}<\frac{89437807019098603}{11010048000000000}<\frac{17}2,\\
0\le F_{\rm cmp}-\frac{154035303691019}{21504000000000}
&<\frac{257748883}{268435456}.
\end{aligned}
$$

The admitted bound and strict cap are minimized separately over all carriers; both minima happen to be at $p=1102$, which cannot be assumed in general. Rechoosing positive weights for these fixed comparison suppliers therefore cannot reach $17/2$. This does not cap the true Gamma diagonal, true CM energy, better analytic suppliers or the continuous target, and supplies no negative native $Q$ vector. These fully debited floors cannot be added. The global Gamma weighted domain and every historical endpoint remain intact. The [complete postprocessor, exact diagnostics and proof](https://github.com/the-omega-institute/trureturing-experiments/tree/2e91ffe0c9439cf01b3686b8e0b593e52f906bf8/experiments/cm-eleven-sector/two-action-barrier) retain direct row-energy verification of every negative direction, $67696$ exact assertions on $1800$ small matrices, and a separate full-small-matrix grid check ($160$ matrices, $480$ roots, $640$ assertions). These support finite arithmetic and a manual argument (`ARGUED`), without Lean verification, an independent complete native replay or a native optimal-weight solve.

Later polynomial actions require new complete matrix actions. Let $J$ be the all-ones matrix, $v=(1,-2,1)$, $w=(1,2,3)$ and $M_\pm=4J\pm vv^{\mathsf T}$. These symmetric nonnegative matrices have the same $M_\pm\mathbf1=12\mathbf1$ and $M_\pm w=24\mathbf1$. For $\Theta=\operatorname{diag}(1,2,3)$ their $(\Theta^{-1}M_\pm)^2\mathbf1$ nevertheless differ by $8\Theta^{-1}v$. Saved row totals and one weighted action do not determine higher degrees.

### Two Complete Actions Determine the Positive Affine Weight Family {#sec-ou-appb-cm-eleven-affine-weights}

Fix the all-ones vector $u=\mathbf1$ and a positive vector $v$, retaining the complete actions $b=Mu$ and $c=Mv$. These two actions test every $au+\beta v>0$ without another matrix action. The following exact manual argument (`ARGUED`) optimizes this affine family only, rather than all positive weights.

Let $M$ be symmetric and entrywise nonnegative on a finite nonempty index set, with $H_i\ge0$, $P>0$, and retain

$$
d_i=2r^2-H_i\ge0,\qquad r\ge0,\qquad
 d_i^2w_i\ge2P^2(Mw)_i.
$$

This is the [weighted paired gate](#sec-ou-appb-cm-eleven-paired-gate) for the individual residue suppliers. Put $m=\min_i v_i$ and $q=\max_i v_i$. If $m=q$, the affine family consists of positive constant vectors; test only $d_i^2\ge2P^2b_i$. Henceforth suppose $m<q$.

Set $e=v-mu$ and $f=qu-v$. Both are nonnegative and $e+f=(q-m)u>0$. The endpoint values of $au+\beta v$ are $a+\beta m$ and $a+\beta q$; strict positivity is equivalent to both being positive. Thus, up to a common positive factor, the complete positive affine family is

$$
w(s)=s e+f,\qquad s>0.
$$

Indeed $au+\beta v=\alpha e+\gamma f$, where $\alpha=(a+\beta q)/(q-m)>0$ and $\gamma=(a+\beta m)/(q-m)>0$; take $s=\alpha/\gamma$. The all-ones and given $v$ witnesses correspond to $s=1$ and $s=q/m$. Either $a$ or $\beta$ may be negative; imposing their nonnegativity loses valid weights.

Write

$$
\begin{aligned}
A_i&=d_i^2(v_i-m)-2P^2(c_i-mb_i),\\
B_i&=d_i^2(q-v_i)-2P^2(qb_i-c_i).
\end{aligned}
$$

Linearity gives $d_i^2w_i(s)-2P^2(Mw(s))_i=sA_i+B_i$. Intersect the row inequalities $sA_i+B_i\ge0$ with $s>0$ to test the whole family: $A_i=0$ requires $B_i\ge0$; $A_i>0$ gives $s\ge-B_i/A_i$; $A_i<0$ gives $s\le B_i/(-A_i)$. Let $\ell$ be the maximum of all lower bounds and $0$, and $h$ the minimum of all upper bounds, or $+\infty$ if none exist. Feasibility is exactly acceptance of the zero-coefficient rows, $h>0$, and $\ell\le h$.

Choose $s=\ell$ if $\ell>0$, $s=h/2$ if $\ell=0$ and $h<+\infty$, and $s=1$ otherwise. This retains a singleton weak feasible interval $\ell=h>0$ and excludes the zero-coordinate boundary $s=0$. Rational data give a rational chosen weight; for integral native data and $s=n/t>0$, multiplying by the positive denominator gives

$$
\begin{aligned}
W_i&=n(v_i-m)+t(q-v_i)>0,\\
C_i&=n(c_i-mb_i)+t(qb_i-c_i)=(MW)_i.
\end{aligned}
$$

For an integral native radius, check $d_i^2W_i\ge2P^2C_i$ with arbitrary-precision integers. General rational inputs or radius require clearing all remaining positive common denominators first, with the original sign guard retained. New weights inherit no old fixed-width accumulator bound. The preceding Hermitian proof still gives $\|Q\|\le r/D$ in the original Euclidean norm and preserves the global Gamma weighted form domain.

Failure has a short certificate too. A row with $A_i=0,B_i<0$, or $A_i<0,B_i\le0$, excludes every $s>0$. Otherwise failure is witnessed by a lower-bound row $i$ and upper-bound row $j$, with

$$
A_i>0,\quad A_j<0,\quad
(-A_j)B_i+A_iB_j<0.
$$

Multiply their inequalities by the positive numbers $-A_j$ and $A_i$, then add. The $s$ terms cancel, leaving a strictly negative constant, so the entire positive affine family is infeasible. This does not exclude arbitrary positive weights. On the sign branch increasing the radius strictly increases every $d_i^2$, so admitted integer radii are upward closed; sufficiently large radii admit the unit weight. Bisection and rejection at the preceding integer give the least integer radius within the family, without claiming a real optimum attained at a zero-weight boundary.

Weak equality and signed coefficients are essential. Take $P=1,r=2,H=0,v=(1,3)$ and $M=32I-L$, where

$$
L=\begin{pmatrix}9&-6\\-6&4\end{pmatrix},\quad
\begin{pmatrix}4&-6\\-6&9\end{pmatrix},\quad
\begin{pmatrix}16&-4\\-4&1\end{pmatrix}.
$$

They are the outer squares of $(3,-2)$, $(2,-3)$, and $(4,-1)$, so all are positive semidefinite. Each $M$ is entrywise nonnegative. Their positive kernel weights have coordinate ratios $3/2,2/3,4$. Each feasible interval is the singleton at that ratio, while both given weights fail. The latter two examples respectively require a negative coefficient of $v$ and of $u$ in the original affine expression.

Weights outside the family may still succeed. Take $v=(1,2,3)$, $P=1,r=2,H=0$, and

$$
M=\begin{pmatrix}28&2&1\\2&28&1\\1&1&31\end{pmatrix},\quad
L=32I-M=2\operatorname{diag}(1,1,1/2)(3I-J)\operatorname{diag}(1,1,1/2).
$$

Here $J$ is the all-ones matrix, and $L$ is positive semidefinite with kernel generated by the positive vector $k=(1,1,2)$. If $w>0,Lw\ge0$, then $k^{\mathsf T}Lw=0$ forces $Lw=0$. But $k$ is outside $\operatorname{span}\{u,v\}$: equality of its first two coordinates forces the coefficient of $v$ to vanish. Thus unrestricted positive weights are feasible while the positive affine family is not. Rejection within this family produces neither a negative native CM energy vector nor a refutation of the continuous target.

The [complete source and exact diagnostics](https://github.com/the-omega-institute/trureturing-experiments/tree/63103d86f33944e6aafb818cc090d0360069aea3/experiments/cm-eleven-sector/p1121-1136) preserve signed coefficients, constant-vector and singleton cases, and complete-row acceptance and preceding-integer rejection. A negative quadratic direction from the two-action compression excludes every positive weak comparison weight, whereas affine rejection excludes only this span; positive compression alone remains insufficient. Both uses preserve the same complete actions and the original Gamma form domain.


**One affine parameter gives a band-wide floor.** Retain the preceding complete actions and positive-weight parameterization for each block of a finite carrier family, and require the same $s>0$ in every block; constant-vector blocks still use weight $1$. For a target floor $F$ that already includes one crossing debit, put

$$
r_p(F)=D(L_p/2-\delta_{11}-\ell_{11}-F),\qquad d_{pi}=2r_p(F)^2-H_{pi}\ge0.
$$

First retain the sign condition $r_p(F)\ge0$, then collect all preceding row conditions on the disjoint-union index $(p,i)$, taking the largest lower and smallest upper bound. The same half-line intersection proof gives the exact criterion, including a positive singleton; two conflicting rows may belong to different carriers. Construct each block's weights from the common positive parameter and apply the existing weighted paired estimate separately to obtain $\|Q_p\|\le r_p(F)/D$. The coefficient error, strict Gamma endpoints, and one common crossing loss then give the strict band floor $>F$. Rejection of a common parameter excludes only this additional restriction, while separate block weights may remain feasible. Decreasing $F$ increases $d_{pi}^2$ on the nonnegative branch, so feasibility persists downward; feasible and infeasible rational targets bracket this restricted family's supremum without guaranteeing attainment.

For $1121\le|p|\le1136$, the common parameter $s=9/5$ admits the simple integer weights and complete actions

$$
W_{pi}=4v_{pi}+5q_p-9m_p,\qquad C_{pi}=4c_{pi}+(5q_p-9m_p)b_{pi}.
$$

After division by the positive number $5(q_p-m_p)$, the weight is $1+(4/5)(v_{pi}-m_p)/(q_p-m_p)\in[1,9/5]$. All $90112$ rows give the fully debited floor $>188/25$, with weights or actions requiring at most $57$ bits. The stronger individual affine floor $81043170684127/10752000000000$ remains available; this simplifies a common certificate without improving that floor or changing the full Gamma form domain or unresolved continuous $17/2$ target. This is a manual derivation (`ARGUED`), with no new Lean verification or independent complete numerical replay.

**An attained bottleneck within the shared family.** Write the preceding row coefficients as $A_i(F),B_i(F)$, with $r_p(F)=D(L_p/2-\delta_{11}-\ell_{11}-F)$. They are polynomials of degree at most four. For a lower-bound row $l$ and upper-bound row $u$, put $E(F)=A_l(F)B_u(F)-A_u(F)B_l(F)$. The complete rational receipts isolate a degree-eight root between the endpoints below. Throughout each interval $A_l>0,B_l<0,A_u<0,B_u>0$, all radius and $d$ signs pass, and $E$ changes from positive to negative.

The [exact isolating intervals and active row indices](appendix-b-cm-endpoints.md) use zero-based rows.

To prove attainment, set $s_l=-B_l/A_l$ and $s_u=B_u/(-A_u)$. At every fixed $s>0$ the original row residual strictly decreases with $F$ on these intervals; hence $s_l$ strictly increases and $s_u$ strictly decreases. Continuity and the endpoint signs give a unique meeting $(F_*,s_*)$, the unique root of $E$ in the interval. Bound $s_*$ by $[\max(s_l(F_{\rm lo}),s_u(F_{\rm hi})),\min(s_l(F_{\rm hi}),s_u(F_{\rm lo}))]$. Each of the other $90110$ rows passes at both parameter endpoints at $F_{\rm hi}$. Affinity in $s$ and monotonicity in $F$ therefore preserve every inactive row at $(F_*,s_*)$, while the two active rows are equalities. Above $F_*$ those rows conflict; downward feasibility excludes every still higher target. Thus $F_*$ is an attained maximum for the shared-ratio comparison family. Each complete inactive-box audit passes $450552$ exact assertions. This does not optimize separate affine ratios, unrestricted positive weights or true CM energy, and does not imply general attainment at a zero-weight boundary.

For $1137\le|p|\le1152$, the common ratio $19/8$ gives $W_{pi}=11v_{pi}+8q_p-19m_p$ and $C_{pi}=11c_{pi}+(8q_p-19m_p)b_{pi}$, with normalized weights in $[1,19/8]$, at most $58$ bits for weights/actions, and fully debited floor $>733/100$. The original floor is $27748755841393/4300800000000>129/20$; separately minimized all-ones paired, fixed diagonal-paired and affine floors are $27756450372643/4300800000000$, $7859677534567/1075200000000$ and $63099782385911/8601600000000>22/3$, all at $p=1143$. The affine gain over diagonal pairing is $27107/1048576$. The original-basis constant coefficient is negative on $1138,1140,1143,1144,1145,1147,1148,1152$; positive weights must still allow these signed coefficients. The [original endpoints and all four roots](appendix-b-cm-endpoints.md) reach $1151$ pairs; the mixed-floor table reaches $94$ conclusions. The [versioned sources, complete receipts and exact proof](https://github.com/the-omega-institute/trureturing-experiments/tree/11acdaa88c4ca5fe7b55427af3ba6c1f786e7e7a/experiments/cm-eleven-sector/p1137-1152) retain all $90112$ rows, real native exits $0$, $253800448$ upper-triangle entries and the $9680$/$80$ independent entry samples. All full Gamma tails, signed terms, primitive corrections, ordered endpoints, integer/sign/equality guards, the weighted domain and one crossing debit remain. These are manual `ARGUED` certificates, without new Lean verification or independent complete native replay.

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

The [complete positive-affine proof](#sec-ou-appb-cm-eleven-affine-weights) needs only the two retained complete actions. The table below also gives the affine roots for $1105\le p\le1120$, preserving that band's original endpoints and three fixed roots. Its new floor is $39056806442021/5376000000000>36/5$, an improvement of $27199/524288$ over fixed diagonal pairing. Integer leastness here concerns all strictly positive affine weights, not optimization over all positive weights.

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

On $961\le|p|\le976$, the weakest matching endpoint is at boundary carrier $p=961$, $5538235869091/512000000000$. Subtracting the complete crossing loss once gives $71438952594661/10752000000000>33/5$, with strict margin $475752594661/10752000000000$. The earlier weighted floor $>79/10$ on $945\le|p|\le960$ remains intact; Gamma growth does not make certificate floors monotone. The [endpoint table](appendix-b-cm-endpoints.md) retains all sixteen new pairs and every earlier endpoint. On $977\le|p|\le992$, the weakest matching endpoint is at boundary carrier $p=992$, $5459631827467/512000000000$; one debit gives $69788267720557/10752000000000>649/100$, with strict margin $7787720557/10752000000000$. See the [target argument above](#individual-common-and-paired-suppliers) for the weak target equivalence and the [endpoint appendix](appendix-b-cm-endpoints.md) for all sixteen pairs.

On $993\le|p|\le1008$, the minimum is at interior carrier $p=995$, with matching endpoint $22061022058983/2048000000000$ and complete mixed floor $283825460613643/43008000000000>659/100$. The strict margin is $402740613643/43008000000000$. The [endpoint appendix](appendix-b-cm-endpoints.md) retains every new pair and original unweighted target receipt, alongside the stronger historical $>79/10$ band and the prefix $>17/20$. On $1009\le|p|\le1024$, interior carrier $p=1016$ gives the minimum matching endpoint $21253007301251/2048000000000$; one debit gives $266857150701271/43008000000000>31/5$, with strict margin $207550701271/43008000000000$. The same appendix retains all sixteen original pairs; the [direct rational target proof](#individual-common-and-paired-suppliers) is given above; historical floors are not monotone in Gamma growth. For $1025\le|p|\le1040$, interior carrier $p=1039$ gives the minimum matching endpoint $884241757237/81920000000$ and, after one debit, $11390836796977/1720320000000>331/50$. These individual endpoints are stronger than the common envelope, while the complete prefix retains $>17/20$; all endpoints, row receipts and complete Gamma tails appear in the same appendix.

On $1073\le|p|\le1088$, all original unweighted target tests pass. The minimum is $p=1080$, with original mixed floor $282796523440057/43008000000000>657/100$. Applying the unified weighted paired gate gives $77599876465483/10752000000000>36/5$ after the same one crossing debit, an exact gain of $672987/1048576$. The [endpoint appendix](appendix-b-cm-endpoints.md) preserves all sixteen original pairs; the [supplementary tables](#sec-ou-appb-cm-eleven-supplementary-roots) retain both fixed paired witnesses, following the complete proof and strict comparison-matrix reductions above. Native weights are supplied before the same fourth-power pass; all original rows, full Gamma tails and integer guards remain. This is manual analysis, without a new Lean theorem or independent complete numerical replay.

On $1089\le|p|\le1104$, the original unweighted band is weakest at $p=1093$, giving $145436155419263/21504000000000>169/25$ after one debit. The weighted paired minimum moves to $p=1102$, giving $154035303691019/21504000000000>179/25$; the separately minimized exact gain is $102370812759/256000000000$. The preceding $>36/5$ remains; Gamma growth does not imply monotone certificate floors. The [endpoint appendix](appendix-b-cm-endpoints.md) retains all original endpoints; the paired witnesses and [weak PSD criterion](#sec-ou-appb-cm-eleven-comparison-boundaries), including singular boundaries, are given above; strict feasibility still requires positive definiteness. These are manual derivations, retaining all complete suppliers, cross-block couplings and form-domain obligations.

On $1105\le|p|\le1120$, the original and weighted paired minima both occur at $p=1112$, giving $273776676145543/43008000000000>159/25$ and $155111641783709/21504000000000>36/5$ after one complete crossing debit. Their exact difference is $888603/1048576$. The [endpoint appendix](appendix-b-cm-endpoints.md) preserves every original pair; the [supplementary tables above](#sec-ou-appb-cm-eleven-supplementary-roots) retain the all-ones paired fallback with full suppliers and guards; these manual bounds neither solve the continuous $17/2$ target nor optimize the fixed comparison over all weights.

On $1121\le|p|\le1136$, the original minimum is at $p=1131$, giving $59121358080461/8601600000000>137/20$ after one debit. The positive-affine minimum moves to $p=1123$, giving $81043170684127/10752000000000>15/2$, an exact gain of $110087/1048576$ over the separately minimized fixed diagonal-paired floor. The [endpoint appendix](appendix-b-cm-endpoints.md) retains every original pair; the [supplementary tables above](#sec-ou-appb-cm-eleven-supplementary-roots) retain all fixed-witness roots and list affine roots separately; stronger historical bands and the prefix $>17/20$ remain intact. These fully debited floors cannot be added and do not solve the continuous $17/2$ target.

The final row takes $I=\{2,\ldots,1152\}$, comprising 2302 signed carriers, and proves positivity of the complete mixed form on dimension $12964864$, with strict margin $849438161/8601600000000$ above $17/20$. Orthogonal compression cannot increase the complete crossing-error operator norm, so subtract $\varepsilon_{11}/2+\eta_{11}$ only once. Each $16$-positive-carrier subband has dimension $180224$. Adding $p=\pm1$ leaves the unit carriers as the smallest matching lower bound, so the entire $12976128$-dimensional band $1\le|p|\le1152$ retains the preceding $-4/25$ floor. This still proves neither positivity of the enlarged band nor a negative witness.

## The Weighted Form Domain and Remaining Continuous Obligation {#sec-ou-appb-cm-eleven-form-domain}

The lowest carrier satisfies $L_1/2-C_1-149240179/125000000=5785096809621/2048000000000>14/5$, and all 1151 blocks in the table exceed the same target. Thus, on the exact weighted Gamma form domain, the carrier union $\mathcal P:=\{p:1\le|p|\le1152\}\cup\{p:|p|\ge150000\}$ admits the same complete crossing budget and the preceding common floor strictly above $-3$, retaining all coupling between low and high carriers.

$$
\mathcal D_{\mathcal P}=\left\{(c_p)_{p\in\mathcal P}:c_p\in\mathbb C^{5632},\quad\sum_{p\in\mathcal P}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

The uniform two-sided Gamma comparison above, using the same finite positive index set $J$ on both sides, identifies this weighted diagonal domain with the full Gamma form domain by monotone convergence. The equivalent form topology makes finite carrier sums a core; bare $L^2$ convergence is insufficient. Let $m$ be a common lower bound for the chosen matching endpoints. For a nonzero family, fix $c_{p_0}\ne0$ and its actual surrogate-diagonal energy margin $g_0>0$ above $m\|c_{p_0}\|^2$. Every finite truncation containing $p_0$ has complete mixed energy at least $(m-\ell_{11})\|c_F\|^2+g_0$. Form convergence preserves this fixed margin even if the crossing estimate attains equality; no uniform positive margin over all carriers is needed.

For the corresponding floor on the entire eleven-sector space, a sufficient remaining obligation is to certify every complete matching block with $1153\le p\le149999$ by proving $L_p/2-\|V^{pp}\|>149240179/125000000$. These $148847$ positive blocks remain unresolved. Nine-sector certificates cannot replace these enlarged blocks. The other $1013$ phase sectors, the full continuous tail and the finite-rank-corrected $17/2$ Schur gap remain unresolved. These finite-band results are manual integer-certificate arguments, not Lean verification.

All results above are manual derivations (`ARGUED`). The reference baseline remains the $76{,}149$-line compact Dirichlet GRH proof (November 25, 2026) and the [Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). Classical RH and Dirichlet GRH have existing frozen Lean proofs; general Dedekind, Hecke and Artin GRH, zero simplicity and an independent complete human-readable proof retain their separate outstanding obligations.
