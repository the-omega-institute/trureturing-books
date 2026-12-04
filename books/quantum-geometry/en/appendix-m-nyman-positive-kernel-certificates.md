# Complete inverse sandwiches for positive Nyman kernels {#sec-appm-nyman-positive-kernel-certificates}

[Integrated absolute coefficients for signed kernels](appendix-m-nyman-signed-kernel-certificates.md) retain the cost of sign changes. Here the geometric question changes: once the shared kernel is positive again, how can one control anchor error, the finite Gram tail and their mixed terms together? The sixteen-function complete inverse sandwich, seventeen-function precision obstructions and repair, eighteen- to nineteen-function row-sum tail bounds, and a twenty-function endpoint obstruction with its cubic reciprocal repair form one argument. A positive kernel controls anchor energy; complete direction error still requires a separate proof, even when the residue period stays unchanged.

Everything below is a **manual derivation, not formalized in Lean**. Retain $P_k,R_k,S_{15},H_{15}^{\pm}$, the quadrature kernel $K$ and polynomials $G^{\pm}$ from the preceding page's factor-by-factor proof; its [complete definitions and reciprocal bounds](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k14-signed-kernel) supply the analytic inputs. Each dimension and enclosure has a newly defined midpoint; earlier certificates and obstructions retain their own objects. These fixed-dimensional bounds do not prove growing-dimensional Nyman density, zero simplicity or an independent RH route; the derivation does not use the separate frozen classical RH theorem.


For the returning pointwise sign change with twenty-one functions, subunit anchor control over the whole error box and a complete endpoint obstruction, see the [integrated signed-cost comparison](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k21-signed-obstruction). Its [cubic reciprocal repair](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k21-cubic-certificate) retains the kernel sign change while bounding complete squared direction error below $0.98869819$ for every $M\ge21$. Both comparisons preserve every proof here at its own midpoint.

## M.8.7.6 Sixteen functions: retain mixed terms in a complete inverse sandwich {#sec-appm-nyman-k16-complete-sandwich}

Adding the sixteenth function restores positivity of the entire first-cutoff kernel, but estimating anchor energy and the Gram tail separately still loses precision. Expanding the complete error within one finite inverse sandwich retains the interaction between the midpoint and the tail. The resulting certificate bounds complete squared direction error below $24/25$ for every integer $M\ge16$ and every allowed measurable shared error. This is a **manual derivation, not formalized in Lean**.

### M.8.7.6.1 The new space, period and all thirty moments

Now take $Tc=\sum_{k=1}^{16}c_k\rho_k$, $a_k=1/k$, and columns $e_k-e_1/k$ of $Z_0$ for $2\le k\le16$. Redefine the objects in this new space by

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{16},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{16}\left(\frac{k-1}{k}\right)^2<\frac{10823}{1000},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

Direct integration on the open cells and telescoping again give these identities. Bounded residue vectors ensure convergence of the integrals and series. The first fifteen residue vectors are independent: coordinate sixteen of a linear relation first gives $\sum_jjc_j=0$, and the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from coordinate fifteen to two eliminates the coefficients, ending with $c_1$. Thus $A_M$ is positive definite exactly when $M\ge16$.

Retain $S_{15}$, $H_{15}^{\pm}$, $P_k$ and $R_k$, from the [preceding factor-by-factor proof](appendix-m-nyman-signed-kernel-certificates.md), and add

$$
\begin{aligned}
\Phi_{16}&=1+x^8,&S_{16}&=S_{15}\Phi_{16}=\prod_{d=2}^{16}\Phi_d,&
Q_k&=R_kS_{16}/P_k\quad(2\le k\le16),\\
z_{16}&=(1-x^8)/2\in[0,1/2],&
h_{16}^-&=(1+z_{16})/2,&h_{16}^+&=h_{16}^-+z_{16}^2,\\
\Phi_{16}h_{16}^-&=1-z_{16}^2,&
\Phi_{16}h_{16}^+-1&=x^8z_{16}^2\ge0,\\
H_{16}^{\pm}&=H_{15}^{\pm}h_{16}^{\pm},&
H_{16}^-&\le1/S_{16}\le H_{16}^+.
\end{aligned}
$$

Every $P_k$ divides $S_{16}$, which divides $P_{720720}$, since $720720=\operatorname{lcm}(1,\ldots,16)$ and all cyclotomic roots are simple. The degree of $S_{16}$ is $79$, each $Q_k$ has degree $78$, and $S_{16}(0)=1$, $S_{16}(1)=720720$. Both the common period and the denominator have changed.

The anchor still satisfies $q=\int_0^1Q(x)K(x)/S_{16}(x)\,dx$. Using the [preceding composite quadrature bounds](appendix-m-nyman-signed-kernel-certificates.md), their continuous endpoints and $G^{\pm}$, redefine

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{16}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{16}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

Here $L\le K(t^4)/S_{16}(t^4)\le U$, with the full Jacobian $4t^3$. Both $D,m$ have degree $1015$, and the thirty moment integrands have degree at most $1330$. Termwise monomial integration specifies fifteen width moments and fifteen midpoint moments; no numerical midpoint is inherited from fifteen functions. Taking $\xi=(K(t^4)/S_{16}(t^4)-m)/D$ where $D>0$, and zero elsewhere, proves actual-error membership $q-\widehat q\in\mathcal C$.

### M.8.7.6.2 Whole-square positivity and the complete quadratic

Use the degree-seventy-eight Bernstein basis and seventy-nine positive masses:

$$
\begin{aligned}
\beta_i(x)&=\binom{78}{i}x^i(1-x)^{78-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{78}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,\\
e&=Z\eta,&|\eta_i|&\le\omega_i,&b&=Z\omega\quad(e\in\mathcal C).
\end{aligned}
$$

Since $D(0)>0$ and is continuous, every $\omega_i$ is strictly positive. Exact rational computation establishes positivity of the entire coefficient matrix, beyond the positive corner:

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{16}Z)_{ij}&=2,&
q_0&=(1/k)_{k=2}^{16},&q_1&=((k-1)/(2k))_{k=2}^{16},\\
q_0^{\top}\mathsf J_{16}q_1&=\frac{103}{2145},&
Q(0)^{\top}\mathsf J_{16}Q(1)&=34608,\\
0.83207524&<b^{\top}\mathsf J_{16}b<0.83207526<1.
\end{aligned}
$$

The nonnegative Bernstein basis, Fubini and $|\xi|\le1$ therefore give $e^{\top}\mathsf J_{16}e\le b^{\top}\mathsf J_{16}b$ for every $e\in\mathcal C$. The same argument applies at the other explicitly checked positive cutoffs below; it assumes no positivity at all cutoffs.

The constraint $a^{\top}c=1$ remains an affine normalization. Completing the square gives the unique minimum direction and the complete quadratic defined for every real error vector:

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Only the last line uses the actual anchor to identify $w_*$. For other allowed errors, the estimates below control the complete quadratic.

### M.8.7.6.3 A finite inverse sandwich retains every mixed term

For any $N\ge16$, we have $A_N\preceq A\preceq A_N+(B/N)I$ and $A^{-1}\preceq\mathsf J_N$. Expand first, then apply these two positive-order bounds separately. Writing $y_N=\mathsf J_N\widehat q$ and $d_M=y_M-y_N$ gives

$$
\begin{aligned}
\mathcal F_M(e)
 &=y_M^{\top}Ay_M-2y_M^{\top}(\widehat q+e)
   +(\widehat q+e)^{\top}A^{-1}(\widehat q+e)\\
 &\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
      -2d_M^{\top}e+e^{\top}\mathsf J_Ne.
\end{aligned}
$$

This complete expansion holds for every real vector $e$ and requires no commutation. If the whole shared kernel at the selected cutoff is positive, set $E_N=b^{\top}\mathsf J_Nb$ and bound the linear term by an absolute sum of Bernstein masses:

$$
\mathcal F_M(e)\le E_N+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2
 +2\sum_{i=0}^{78}\omega_i\left|(Z^{\top}d_M)_i\right|
 \qquad(e\in\mathcal C).
$$

This bound does not require constant-sign errors to maximize the complete quadratic. Taking $N=4096$, exact rational comparisons give

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{4096}Z)_{ij}&>\frac{187}{100},&
E_{4096}&<\frac{76704}{100000},\\
C'_M&:=\frac{76704}{100000}+d_M^{\top}A_{4096}d_M
 +\frac B{4096}\lVert y_M\rVert^2
 +2\sum_{i=0}^{78}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{24}{25}
 \quad(16\le M\le511,\ e\in\mathcal C),\\
0.95937989&<C'_{16}<0.95937990<\frac{24}{25}.
\end{aligned}
$$

All $496$ finite comparisons hold, with a unique largest sufficient budget at $M=16$. At these cutoffs $Z^{\top}d_M$ is entrywise nonnegative, so the absolute sum also equals $b^{\top}d_M$; retaining the general absolute-sum formula displays the cost of every sign change. The [preceding rank-one recurrence](appendix-m-nyman-signed-kernel-certificates.md) exactly reproduces the finite budgets without asserting monotonicity of actual errors.

For the same midpoint and error set, the coarser variational budgets also satisfy

$$
\mathcal F_M(e)<\frac{8321}{10000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{249}{250}
 \quad(16\le M\le511,\ e\in\mathcal C).
$$

These budgets peak at $M=18$, in the exact rational interval $(0.99555624,0.99555625)$. The complete sandwich tightens the sufficient guarantee to $24/25$ for this same direction family. Neither budget peak asserts where the actual error is largest.

### M.8.7.6.4 One inverse sandwich covers the entire infinite tail

For the infinite tail, use the [preceding variational bound](appendix-m-nyman-signed-kernel-certificates.md) $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$. Positivity at one selected cutoff, followed by inverse order, controls every later cutoff. Finite rational computation gives

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{15}{8},&
b^{\top}\mathsf J_{512}b&<\frac{769}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512},&
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{77}{50}\right)^2,&
\operatorname{tr}\mathcal D_0&<235,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{493}{100000}.
\end{aligned}
$$

The matrix-order bounds hold for $M\ge512$. The positive-semidefinite trace inequality gives $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$, hence

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<235\cdot\frac{493}{100000}<\left(\frac{27}{25}\right)^2,\\
\lVert y_M\rVert&<\frac{77}{50}+\frac{27}{25}=\frac{131}{50},\\
\mathcal F_M(e)&<\frac{769}{1000}
 +\frac{10823}{1000M}\left(\frac{131}{50}\right)^2\\
 &\le\frac{1170053503}{1280000000}<\frac{23}{25}<\frac{24}{25}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

Here $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_{512}e\le b^{\top}\mathsf J_{512}b$ uses only inverse order and whole-square kernel positivity at the selected cutoff. Combined with the finite budgets, this bounds the complete quadratic below $24/25$ for every integer $M\ge16$ and every $e\in\mathcal C$. Actual-anchor membership then gives the actual squared direction-error bound.

Two exact algorithms cross-checked all thirty moments, seventy-nine positive masses, the entire kernels at three selected cutoffs, all $496$ finite budgets and the infinite-tail sandwich. The first integrates in the power basis and uses Gaussian inversion and rank-one updates. The second reconstructs kernel factors at sixteen rational nodes, integrates degree-at-most-$328$ polynomials in $x$ at three hundred and twenty-nine rational Newton nodes with shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$, and reconstructs $Q_k$ and the Bernstein basis at seventy-nine nodes. Separate positive LDL solves have exactly zero residuals; expanded and unexpanded expressions agree exactly at $M=16,18,511$. These are two algorithms by the same worker, neither independent review nor Lean verification. Integrability, actual-error membership and the matrix-order arguments remain the responsibility of the manual proof.

This fixed sixteen-function certificate improves the sufficient guarantee for one midpoint. It does not compare actual errors between fifteen and sixteen functions or prove vanishing error with dimension, Nyman density, zero simplicity or an independent RH proof; the derivation does not use the separate frozen classical RH theorem.

## M.8.7.7 Seventeen functions: a positive kernel still admits a seventh-order obstruction {#sec-appm-nyman-k17-seventh-order-obstruction}

The sixteen-function certificate does not automatically extend to the next dimension. The entire first-cutoff kernel remains positive with seventeen functions, but the new factor's seventh-order reciprocal enclosure admits two constant-sign errors whose complete direction quadratics both exceed one. This is a **manual derivation, not formalized in Lean**. The obstruction concerns the specified midpoint and its allowed error set; it does not lower-bound the error at the actual anchor.

### M.8.7.7.1 The new period, seventh-order reciprocal and all thirty-two moments

Now take $Tc=\sum_{k=1}^{17}c_k\rho_k$, $a_k=1/k$, and columns $e_k-e_1/k$ of $Z_0$ for $2\le k\le17$. Redefine the objects in this new space by

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{17},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{17}\left(\frac{k-1}{k}\right)^2,&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

Integration over the open cells and telescoping again give these identities and the tail bound. Bounded residue vectors ensure convergence of the series and integrals. The first sixteen vectors are independent: coordinate seventeen first gives $\sum_jjc_j=0$, and the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from coordinate sixteen to two eliminates the coefficients, ending with $c_1=0$. Thus $A_M$ is positive definite exactly when $M\ge17$.

Retain the fully specified $S_{16}$, $H_{16}^{\pm}$, $P_k$, $R_k$ and $G^{\pm}$ above, adding only the following factor and its seventh-order bounds:

$$
\begin{aligned}
S_{17}&=S_{16}P_{17}=\prod_{d=2}^{17}\Phi_d,&
Q_k&=R_kS_{17}/P_k\quad(2\le k\le17),\\
z_{17}&=1-P_{17}/17\in[0,16/17],&
h_{17}^-&=\frac1{17}\sum_{j=0}^{7}z_{17}^j,&
h_{17}^+&=h_{17}^-+z_{17}^8,\\
P_{17}h_{17}^-&=1-z_{17}^8,&
P_{17}h_{17}^+-1&=(P_{17}-1)z_{17}^8\ge0,\\
H_{17}^{\pm}&=H_{16}^{\pm}h_{17}^{\pm},&
H_{17}^-&\le1/S_{17}\le H_{17}^+.
\end{aligned}
$$

The retained choices are therefore $\ell_{13}=7$, $\ell_{11}=3$ and $\ell_3=\ell_4=\ell_5=\ell_7=1$, with the new choice $\ell_{17}=7$. Every $P_k$ divides $S_{17}$, which divides $P_{12252240}$; the period is $12252240=\operatorname{lcm}(1,\ldots,17)$. The degree of $S_{17}$ is $95$, every $Q_k$ has degree $94$, and $S_{17}(0)=1$, $S_{17}(1)=12252240$. The quotient factors are positive on $[0,1]$, so each $Q_k\ge0$. The lower and upper reciprocal products have degrees $283$ and $378$.

The anchor integral again follows from the nonnegative residue generating series. Use the established composite quadrature bounds and their continuous endpoints to redefine the entire midpoint and width:

$$
\begin{aligned}
q&=\int_0^1\frac{Q(x)K(x)}{S_{17}(x)}\,dx,\\
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{17}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{17}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

Here $L\le K(t^4)/S_{17}(t^4)\le U$, with the full Jacobian $4t^3$. Both $D,m$ have degree $1527$, and the thirty-two moment integrands have degree at most $1906$. Termwise monomial integration respecifies all sixteen width moments and sixteen midpoint moments; no numerical midpoint is inherited from sixteen functions. Taking $\xi=(K(t^4)/S_{17}(t^4)-m)/D$ where $D>0$, and zero elsewhere, proves $q-\widehat q\in\mathcal C$. The constant choices $\xi=-1,+1$ also prove $-b,+b\in\mathcal C$.

### M.8.7.7.2 Positivity controls only the anchor energy

Expand in the degree-ninety-four Bernstein basis and integrate each basis mass:

$$
\begin{aligned}
\beta_i(x)&=\binom{94}{i}x^i(1-x)^{94-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{94}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt
 \quad(0\le i\le94),\\
b&=Z\omega,&e&=Z\eta,&|\eta_i|&\le\omega_i\quad(e\in\mathcal C).
\end{aligned}
$$

The continuous function $D\ge0$ satisfies $D(0)>0$, and every basis function is positive in the open interval, so all ninety-five masses are strictly positive. Exact rational computation bounds the entire coefficient matrix:

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,\\
1.45490446&<b^{\top}\mathsf J_{17}b<1.45490447,\\
e^{\top}\mathsf J_{17}e&\le b^{\top}\mathsf J_{17}b
 \qquad(e\in\mathcal C).
\end{aligned}
$$

The last line follows from the nonnegative Bernstein basis, Fubini and $|\xi|\le1$; both constant-sign endpoints attain equality. This anchor energy already exceeds one, but alone it cannot lower-bound complete direction error: the mixed terms can still cancel. The complete quadratic must be checked directly.

### M.8.7.7.3 Two endpoint obstructions for the infinite-Gram quadratic

The constraint $a^{\top}c=1$ remains an affine normalization. Completing the square gives the actual minimum direction and defines, for every real error vector,

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Only the actual-anchor error identifies $w_*$ in the last line. A general allowed error $e$ corresponds to the synthetic comparison direction $T(e_1-Z_0A^{-1}(\widehat q+e))$; the endpoint obstructions below concern these comparison directions.

Take $N=4096$, expand completely, then sandwich the Gram matrix and its inverse separately:

$$
\begin{aligned}
A_N^+&=A_N+(B/N)I,&L_N&=(A_N^+)^{-1},&
L_N&\preceq A^{-1}\preceq\mathsf J_N,\\
y&=\mathsf J_{17}\widehat q,&u&=\widehat q+e,\\
\mathcal F_{17}(e)&=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
y^{\top}A_Ny-2y^{\top}u+u^{\top}L_Nu
 &\le\mathcal F_{17}(e)\le
 y^{\top}A_N^+y-2y^{\top}u+u^{\top}\mathsf J_Nu.
\end{aligned}
$$

This retains every mixed term, requires no commutation, and does not assume constant-sign endpoints maximize complete error. Exact calculation gives strict rational intervals for the sandwich quantities; every finite decimal denotes an exact rational:

| Allowed error | Interval for the lower sandwich quantity | Interval for the upper sandwich quantity |
| --- | --- | --- |
| $e=-b$ | $(1.63469908,1.63469909)$ | $(1.65630930,1.65630931)$ |
| $e=+b$ | $(1.09597669,1.09597670)$ | $(1.16144194,1.16144195)$ |

Thus $\mathcal F_{17}(-b)>1.63469908>1$ and $\mathcal F_{17}(+b)>1.09597669>1$. Either endpoint refutes the assertion that this midpoint and enclosure satisfy $\mathcal F_M(e)<1$ for every $M\ge17$ and every $e\in\mathcal C$. The sandwich bounds the complete quadratic involving the infinite Gram matrix itself. Refining the tail bound alone or changing the inverse-sandwich cutoff cannot repair this false universal assertion. Improving reciprocal or quadrature precision changes the midpoint and allowed error set, requiring fresh moments and a new complete quadratic calculation.

Two exact algorithms checked all thirty-two moments, ninety-five positive masses, all $9025$ kernel coefficients and the lower and upper sandwiches at both endpoints. The first integrates in the power basis and directly inverts rational matrices. The second reconstructs reciprocal products at three hundred and seventy-nine rational Newton nodes and quadrature kernel factors at sixteen nodes, then integrates with shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$. It reconstructs $Q_k$ and the Bernstein basis at ninety-five nodes and uses positive LDL solves with exactly zero residuals. These are two algorithms by the same worker, neither independent review nor Lean verification; the analytic integrals, measurable error set and matrix-order arguments are supplied by the manual proof above.

### M.8.7.7.4 Fifteenth-order tightening: subunit anchor energy is still insufficient {#sec-appm-nyman-k17-fifteenth-order-obstruction}

Higher reciprocal precision does shrink the anchor intervals, but complete error also depends on how the midpoint moves. Change only the reciprocal order for $P_{17}$ from seven to fifteen, retaining $H_{16}^{\pm}$, the quadrature and Gram matrices. Give the seventh-order objects above the superscript $[7]$ and all new objects the superscript $[15]$; their midpoints are kept separate. This remains a **manual derivation, not formalized in Lean**.

Put $z=z_{17}$ and denote the preceding seventh-order reciprocal bounds by $h_{17,7}^{\pm}$. The new bounds and nesting identities are

$$
\begin{aligned}
h_{17,15}^-&=\frac1{17}\sum_{j=0}^{15}z^j,&
h_{17,15}^+&=h_{17,15}^-+z^{16},\\
P_{17}h_{17,15}^-&=1-z^{16},&
P_{17}h_{17,15}^+-1&=(P_{17}-1)z^{16}\ge0,\\
h_{17,15}^--h_{17,7}^-&=\frac1{17}\sum_{j=8}^{15}z^j,&
h_{17,7}^+-h_{17,15}^+&=(1-1/P_{17})z^8(1-z^8).
\end{aligned}
$$

Both differences are strictly positive in the open interval. Multiplying by the remaining positive factors and quadrature factors gives tighter lower and upper enclosures. Recompute every new moment through the following polynomial integrals:

$$
\begin{aligned}
H^{[15],\pm}&=H_{16}^{\pm}h_{17,15}^{\pm},\\
L^{[15]}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^{[15],-}(t^4),\\
U^{[15]}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^{[15],+}(t^4),\\
D^{[15]}&=(U^{[15]}-L^{[15]})/2,&m^{[15]}&=(U^{[15]}+L^{[15]})/2,\\
b^{[15]}&=\int_0^1 4t^3D^{[15]}(t)Q(t^4)\,dt,&
\widehat q^{[15]}&=\int_0^1 4t^3m^{[15]}(t)Q(t^4)\,dt,\\
\mathcal C^{[15]}&=\left\{\int_0^1 4t^3D^{[15]}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The reciprocal products have degrees $411,506$; both $D^{[15]},m^{[15]}$ have degree $2039$, and all thirty-two moment integrands have degree at most $2418$. Every integral retains the full Jacobian $4t^3$. Each $Q_k$ is positive in the open interval, so all sixteen integrated anchor intervals strictly shrink, componentwise:

$$
\widehat q^{[7]}-b^{[7]}
 <\widehat q^{[15]}-b^{[15]}
 <\widehat q^{[15]}+b^{[15]}
 <\widehat q^{[7]}+b^{[7]}.
$$

Exact computation also confirms that every midpoint component changes. The measurable ratio from the new enclosure still gives $q-\widehat q^{[15]}\in\mathcal C^{[15]}$, while constant choices give $-b^{[15]},+b^{[15]}\in\mathcal C^{[15]}$. Where $D^{[15]}=0$, the enclosure forces the true integrand to equal the midpoint, so the ratio may be defined as zero.

The Bernstein matrix $Z$ and entire positive kernel are unchanged, but all ninety-five masses must be recomputed using $D^{[15]}$. The continuous function $D^{[15]}\ge0$ satisfies $D^{[15]}(0)>0$, so every mass is positive. The nonnegative basis expansion and the preceding coefficient positivity prove

$$
\begin{aligned}
\omega_i^{[15]}&=\int_0^1 4t^3D^{[15]}(t)\beta_i(t^4)\,dt>0,&
b^{[15]}&=Z\omega^{[15]},\\
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,\\
e^{\top}\mathsf J_{17}e
 &\le (b^{[15]})^{\top}\mathsf J_{17}b^{[15]}
 \quad(e\in\mathcal C^{[15]}),\\
0.98412059&<(b^{[15]})^{\top}\mathsf J_{17}b^{[15]}<0.98412060<1.
\end{aligned}
$$

Both constant-sign endpoints still attain the same maximum anchor energy. Testing direction error requires the complete quadratic with the new midpoint:

$$
\begin{aligned}
y_M^{[15]}&=\mathsf J_M\widehat q^{[15]},&
r_M^{[15]}&=e_1-Z_0y_M^{[15]},\\
\mathcal F_M^{[15]}(e)
 &=(Ay_M^{[15]}-\widehat q^{[15]}-e)^{\top}
 A^{-1}(Ay_M^{[15]}-\widehat q^{[15]}-e),\\
\lVert Tr_M^{[15]}-w_*\rVert_2^2
 &=\mathcal F_M^{[15]}(q-\widehat q^{[15]}).
\end{aligned}
$$

In the complete inverse sandwich above with $N=4096$, substitute $y=y_{17}^{[15]}$ and $u=\widehat q^{[15]}+e$. The same matrix-order proof applies verbatim, giving the following strict rational intervals:

| Allowed error | Interval for the lower sandwich quantity | Interval for the upper sandwich quantity |
| --- | --- | --- |
| $e=-b^{[15]}$ | $(1.11047983,1.11047984)$ | $(1.12618727,1.12618728)$ |
| $e=+b^{[15]}$ | $(0.74275564,0.74275565)$ | $(0.78858371,0.78858372)$ |

Although every allowed error has anchor energy below one, the negative endpoint still satisfies $\mathcal F_{17}^{[15]}(-b^{[15]})>1.11047983>1$. This refutes the assertion that $\mathcal F_M^{[15]}(e)<1$ for every $M\ge17$ and every $e\in\mathcal C^{[15]}$. The other endpoint satisfies $\mathcal F_{17}^{[15]}(+b^{[15]})<0.78858372<1$. Their anchor energies coincide; the mixed term records the entire difference:

$$
\begin{aligned}
\mathcal F_{17}^{[15]}(-b^{[15]})-\mathcal F_{17}^{[15]}(+b^{[15]})
 &=4(b^{[15]})^{\top}(\mathsf J_{17}-A^{-1})\widehat q^{[15]},\\
0.32189611
 &<\mathcal F_{17}^{[15]}(-b^{[15]})-\mathcal F_{17}^{[15]}(+b^{[15]})
 <0.38343164.
\end{aligned}
$$

The final interval follows by subtracting opposite endpoint sandwich bounds. It does not identify the maximizer on the entire measurable error set. The negative endpoint already lower-bounds the complete infinite-Gram quadratic, so reducing Gram-tail slack alone still cannot repair this universal assertion; it supplies no lower bound for actual-anchor error.

Power-basis integration with direct rational inversion and rational Newton interpolation with shifted moments and fresh positive LDL solves agree exactly on all thirty-two moments, ninety-five positive masses, $9025$ kernel coefficients and both complete endpoint sandwiches. The second method reconstructs reciprocal products at five hundred and seven nodes, $Q_k$ and the Bernstein basis at ninety-five nodes, and quadrature kernels at sixteen nodes, with exactly zero solve residuals. These are two algorithms by the same worker, neither independent review nor Lean verification. The fifteenth-order result and seventh-order obstruction retain their own midpoints; the added precision supplies no actual-anchor lower bound, fifteenth-order optimality claim or obstruction at arbitrary higher precision.

### M.8.7.7.5 Thirty-first-order enclosure: uniform control of complete error {#sec-appm-nyman-k17-thirty-first-order-certificate}

Narrowing an error interval also moves its midpoint; keeping the synthesized direction close to the minimum direction requires controlling both changes. Raise only the reciprocal order for $P_{17}$ to thirty-one, retaining the other factors, quadrature and Gram matrices, and recompute all thirty-two moments. This remains a **manual derivation, not formalized in Lean**. The seventh- and fifteenth-order obstructions still hold for their own midpoints and error sets.

Put $z=z_{17}$. The new reciprocal bounds and their strict nesting relative to order fifteen are

$$
\begin{aligned}
h_{17,31}^-&=\frac1{17}\sum_{j=0}^{31}z^j,&
h_{17,31}^+&=h_{17,31}^-+z^{32},\\
P_{17}h_{17,31}^-&=1-z^{32},&
P_{17}h_{17,31}^+-1&=(P_{17}-1)z^{32}\ge0,\\
h_{17,31}^--h_{17,15}^-&=\frac1{17}\sum_{j=16}^{31}z^j,&
h_{17,15}^+-h_{17,31}^+&=(1-1/P_{17})z^{16}(1-z^{16}).
\end{aligned}
$$

The last two differences are strictly positive in the open interval. Give the new objects the superscript $[31]$ and specify all their integrals:

$$
\begin{aligned}
H^{[31],\pm}&=H_{16}^{\pm}h_{17,31}^{\pm},\\
L^{[31]}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^{[31],-}(t^4),\\
U^{[31]}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^{[31],+}(t^4),\\
D^{[31]}&=(U^{[31]}-L^{[31]})/2,&m^{[31]}&=(U^{[31]}+L^{[31]})/2,\\
b^{[31]}&=\int_0^1 4t^3D^{[31]}(t)Q(t^4)\,dt,&
\widehat q^{[31]}&=\int_0^1 4t^3m^{[31]}(t)Q(t^4)\,dt,\\
\mathcal C^{[31]}&=\left\{\int_0^1 4t^3D^{[31]}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The reciprocal products have degrees $667,762$; both width and midpoint polynomials have degree $3063$, and the thirty-two moment integrands have degree at most $3442$. Termwise integration by $\int_0^1t^n\,dt=1/(n+1)$, retaining the full Jacobian $4t^3$, specifies every rational input. The remaining factors and quadrature factors are positive in the open interval, so all sixteen integrated anchor intervals strictly shrink:

$$
\widehat q^{[15]}-b^{[15]}
 <\widehat q^{[31]}-b^{[31]}
 <\widehat q^{[31]}+b^{[31]}
 <\widehat q^{[15]}+b^{[15]}.
$$

Exact computation confirms that every midpoint component changes. Taking the measurable ratio in the new enclosure, and zero where the width vanishes, proves $q-\widehat q^{[31]}\in\mathcal C^{[31]}$. Below we omit the new objects' $[31]$ superscript; no old midpoint is reused.

Retain the degree-ninety-four Bernstein basis and matrix $Z$, but recompute all ninety-five masses. Continuity and $D(0)>0$ make each mass strictly positive:

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0,&
e&=Z\eta,&|\eta_i|&\le\omega_i,&b&=Z\omega,\\
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,&
0.84877274&<b^{\top}\mathsf J_{17}b<0.84877275<1.
\end{aligned}
$$

This first controls anchor energy. To control complete error, define $y_M=\mathsf J_M\widehat q$, $r_M=e_1-Z_0y_M$, and

$$
\begin{aligned}
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Only the second line substitutes the actual anchor; other allowed errors control the corresponding synthetic comparison directions. Normalization remains $a^{\top}r_M=1$, rather than unit Hilbert norm.

**Finite cutoffs retain every mixed term.** Take $N=4096$, with $y_N=\mathsf J_N\widehat q$ and $d_M=y_M-y_N$. Expand the complete quadratic first, then apply $A\preceq A_N+(B/N)I$ and $A^{-1}\preceq\mathsf J_N$ separately, obtaining a bound for every real vector $e$:

$$
\begin{aligned}
\mathcal F_M(e)&\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
 -2d_M^{\top}e+e^{\top}\mathsf J_Ne,\\
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}&>\frac{187}{100},&
0.78484537&<E_N:=b^{\top}\mathsf J_Nb<0.78484538<\frac{78485}{100000},\\
C'_M&:=\frac{78485}{100000}+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2+2\sum_{i=0}^{94}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{122}{125}
 \quad(17\le M\le511,\ e\in\mathcal C),\\
0.97560863&<C'_{17}<0.97560864<\frac{122}{125}.
\end{aligned}
$$

The first line requires no matrix commutation. Entrywise positivity of the entire kernel gives $e^{\top}\mathsf J_Ne\le E_N$; the componentwise mass bounds give $|d_M^{\top}e|\le\sum_i\omega_i|(Z^{\top}d_M)_i|$. All $495$ rational comparisons hold, with a unique largest sufficient budget at $M=17$. At these cutoffs $Z^{\top}d_M$ is entrywise nonnegative, so the absolute sum also equals $b^{\top}d_M$; retaining the general formula displays the cost of every sign change. This does not assert that constant-sign errors maximize the complete quadratic.

The complete inverse sandwiches at the two endpoints also give

$$
\begin{aligned}
0.96227231&<\mathcal F_{17}(-b)<0.97560401,\\
0.63635833&<\mathcal F_{17}(+b)<0.67489148.
\end{aligned}
$$

Endpoint checks alone cannot replace a proof for the whole measurable error set; the complete budgets above control every error in that set.

**One inverse sandwich controls the infinite tail.** The variational bound proved above still gives $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$. Finite rational computation at selected cutoffs gives

$$
\begin{aligned}
B&<\frac{11709}{1000},&
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
b^{\top}\mathsf J_{512}b&<\frac{787}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
\operatorname{tr}\mathcal D_0&<313,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{263}{50000},&
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{157}{100}\right)^2.
\end{aligned}
$$

For every $M\ge512$, inverse order gives $L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}$, hence $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0$. The positive-semidefinite trace inequality $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$ yields

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<313\cdot\frac{263}{50000}<\left(\frac{129}{100}\right)^2,\\
\lVert y_M\rVert&<\frac{157}{100}+\frac{129}{100}=\frac{143}{50},\\
\mathcal F_M(e)&<\frac{787}{1000}
 +\frac{11709}{1000M}\left(\frac{143}{50}\right)^2\\
 &\le\frac{1246797341}{1280000000}<\frac{39}{40}<\frac{122}{125}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

Whole shared-kernel positivity is used only at cutoff $512$ here; inverse order controls subsequent anchor energies. Combined with the finite budgets, this bounds complete squared direction error below $122/125$ for every integer $M\ge17$ and every $e\in\mathcal C$. Substituting the actual error $e=q-\widehat q$ gives the actual squared distance between the synthesized normalized direction and the minimum direction in the seventeen-function span. In fact the same proof covers the larger finite Bernstein box $e=Z\eta$, $|\eta_i|\le\omega_i$, without requiring every box vector to arise from one shared measurable function.

Two exact algorithms cross-checked all thirty-two moments, ninety-five positive masses, the entire kernels at cutoffs $17,512,4096$, all $495$ finite budgets, both endpoint sandwiches and every infinite-tail input. The first integrates in the power basis, directly inverts rational matrices and uses rank-one updates. The second reconstructs reciprocal products at seven hundred and sixty-three rational Newton nodes, $Q_k$ and the Bernstein basis at ninety-five nodes, and quadrature factors at sixteen nodes, then integrates with shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$ through $x$ degree $856$. Fresh positive LDL solves at every cutoff have exactly zero residuals; expanded and unexpanded energies and linear terms also agree exactly at $M=17,19,511$. These are two algorithms by the same worker, neither independent review nor Lean verification; integrals, measurable membership and matrix-order reasoning are supplied by the manual proof.

The thirty-first-order certificate repairs the complete-error guarantee for the specified enclosure; the seventh- and fifteenth-order obstructions retain their own midpoints and allowed error sets. It does not compare actual errors across midpoints or prove optimal precision, monotonicity of actual errors in the cutoff, density with growing dimension, zero simplicity or an independent RH proof; the derivation does not use the separate frozen classical RH theorem. The eight- through sixteen-function certificates and the thirteen-function precision obstructions retain their original statements.

## M.8.7.8 Eighteen functions: absolute row sums control the infinite tail {#sec-appm-nyman-k18-complete-certificate}

Adding a function requires both recomputing the anchor and controlling the new inverse-matrix variation in the tail. The eighteen-function case retains the thirty-first-order reciprocal choices but controls variation by the maximum absolute row sum instead of the trace. The following **manual derivation, not formalized in Lean**, bounds complete squared direction error below $123/125$ for every integer $M\ge18$ and every allowed shared error.

Here take $Tc=\sum_{k=1}^{18}c_k\rho_k$, $a_k=1/k$, with columns $e_k-e_1/k$ of $Z_0$, $2\le k\le18$; replace every upper index in the definitions of $v_j,A_M,A,\mathsf J_M,q,B$ in the sixteen-function section by $18$. The same open-cell integrals and telescoping sums give convergence and $0\preceq A-A_N\preceq(B/N)I$. The first seventeen residue vectors are independent: coordinate eighteen first gives $\sum_jjc_j=0$, then descending from coordinate seventeen to two eliminates the coefficients. Thus $A_M$ is positive definite exactly for $M\ge18$. Normalization remains $a^{\top}c=1$, rather than unit Hilbert norm.

Only one reciprocal factor is new. Write $z=x^3(1-x^3)\in[0,1/4]$; then

$$
\begin{aligned}
S_{18}&=S_{17}\Phi_{18},&\Phi_{18}&=1-x^3+x^6=(x^3-1/2)^2+3/4,\\
h_{18}^-&=1+z,&h_{18}^+&=1+z+\tfrac43z^2,\\
\Phi_{18}h_{18}^-&=1-z^2,&\Phi_{18}h_{18}^+-1&=\tfrac13z^2(1-4z)\ge0,\\
H_{18}^{\pm}&=H^{[31],\pm}h_{18}^{\pm},&Q_k&=R_kS_{18}/P_k\quad(2\le k\le18).
\end{aligned}
$$

Every $P_k$ divides $S_{18}$ and $Q_k\ge0$; $\deg S_{18}=101$, $\deg Q_k=100$, and the period remains $12252240=\operatorname{lcm}(1,\ldots,18)$. Hence $q=\int_0^1Q(x)K(x)/S_{18}(x)\,dx$. All integral definitions of $L,U,D,m,b,\widehat q,\mathcal C$ in the preceding subsection now use $H_{18}^{\pm}$ and this section's $Q$, with unchanged quadrature factors $G^{\pm}$; no seventeen-function midpoint is inherited. Reciprocal-product degrees are $673,774$, the degrees of $D,m$ are $3111$, and all thirty-four moment integrands have degree at most $3514$. Monomial integration retains the full Jacobian $4t^3$ and specifies all rational inputs anew; all sixteen inherited midpoint coordinates change.

Taking the measurable ratio in the new enclosure, and zero where $D=0$, again gives $q-\widehat q\in\mathcal C$. Replace the preceding Bernstein expansion by degree $100$ and recompute all $101$ masses $\omega_i$ using the same integral definitions. Continuity and $D(0)>0$ make every mass strictly positive and give $e=Z\eta$, $|\eta_i|\le\omega_i$, $b=Z\omega$. The complete definitions of $y_M,r_M,w_*,\mathcal F_M$ remain those of the preceding subsection, using the new matrices and midpoint throughout; still $\lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q)$.

**The finite range retains the entire quadratic.** Take $N=4096$, $d_M=y_M-y_N$. The preceding complete inverse sandwich still holds for every real error vector; exact computation gives

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{18}Z)_{ij}&=2,&0.85048828&<b^{\top}\mathsf J_{18}b<0.85048829,\\
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}&>\tfrac{187}{100},&0.79234754&<E_N<0.79234755<\tfrac{79235}{100000},\\
C'_M&:=\tfrac{79235}{100000}+d_M^{\top}A_Nd_M+\tfrac BN\lVert y_M\rVert^2
 +2\sum_{i=0}^{100}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\tfrac{123}{125}\quad(18\le M\le511,\ e\in\mathcal C),\\
0.98224049&<C'_{18}<0.98224050<\tfrac{123}{125}.
\end{aligned}
$$

Here $E_N=b^{\top}\mathsf J_Nb$. All $494$ rational comparisons hold, and the sufficient budget has its unique maximum at $M=18$; every $Z^{\top}d_M$ is entrywise nonnegative, but the absolute-value formula is retained to control mixed terms. Separate complete endpoint sandwiches give $0.96300915<\mathcal F_{18}(-b)<0.98223804$ and $0.65857875<\mathcal F_{18}(+b)<0.70674697$. Endpoint checks do not replace the budget proof for the entire measurable error set or locate the cutoff of maximum actual error.

**Absolute row sums sharpen the infinite tail.** Set $L_0=(A_{8192}+(B/8192)I)^{-1}$, $\mathcal D_0=\mathsf J_{512}-L_0$, $R_0=\max_i\sum_j|\mathcal D_{0,ij}|$. Symmetry and $2|x_ix_j|\le x_i^2+x_j^2$ give $0\preceq\mathcal D_0\preceq R_0I$. For every $M\ge512$, inverse order still gives $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0$, so $\Delta_M^2\preceq R_0\Delta_M$, without requiring the two matrices to commute. The exact inputs are

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\tfrac{187}{100},&b^{\top}\mathsf J_{512}b&<\tfrac{794}{1000},&B&<\tfrac{12601}{1000},\\
186.60369105&<R_0<186.60369106<187,&\widehat q^{\top}\mathcal D_0\widehat q&<\tfrac{568}{100000},\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<(41/25)^2,&
\lVert\Delta_M\widehat q\rVert^2&\le R_0\widehat q^{\top}\mathcal D_0\widehat q
 <187\cdot\tfrac{568}{100000}<(26/25)^2,\\
\lVert y_M\rVert&<41/25+26/25=67/25,\\
\mathcal F_M(e)&<\tfrac{794}{1000}+\tfrac{12601}{1000M}(67/25)^2
 \le\tfrac{310645889}{320000000}<\tfrac{39}{40}<\tfrac{123}{125}<1.
\end{aligned}
$$

The final line uses the earlier variational bound $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$: the whole positive kernel at cutoff $512$ and inverse order control the anchor term, and the Gram tail bound controls the remainder. The finite range and infinite tail therefore cover every integer $M\ge18$ and every $e\in\mathcal C$; substituting the actual anchor gives the actual squared-distance bound. The proof also covers the larger finite Bernstein box, without requiring each box vector to come from one measurable function.

Power-basis integration with rank-one inverse updates, and rational Newton interpolation with shifted moments and fresh positive LDL solves, agree on all thirty-four moments, $101$ positive masses, the complete kernels at cutoffs $18,512,4096$, all $494$ finite budgets, both endpoint sandwiches and the tail inputs. The second algorithm uses $775$ nodes to recover reciprocal products, $101$ for $Q_k$ and the Bernstein basis, and $16$ for quadrature factors, integrating with the preceding shifted moments through $x$ degree $874$; solve residuals are exactly zero, and expanded and unexpanded formulas agree at $M=18,20,511$. These are two algorithms by the same worker, neither independent review nor Lean verification; analytic integrals, measurable membership and matrix order are supplied by the manual proof.

The eighteen-function certificate uses a separately recomputed midpoint, preserving the objects in every seventeen-function certificate and obstruction without comparing their actual errors. This fixed-dimensional bound proves neither density with growing dimension, zero simplicity nor independent RH; the derivation does not use the separate frozen classical RH theorem.

## M.8.7.9 Nineteen functions: deepen the finite sandwich while fixing the midpoint {#sec-appm-nyman-k19-complete-certificate}

The nineteen-function first-cutoff kernel remains positive, but a coarser finite Gram sandwich puts complete error in an interval crossing one. This leaves that comparison inconclusive; it differs from the strict seventeen-function endpoint obstructions. Keeping the same new midpoint and error set, deepen the finite sandwich and control the infinite tail by absolute row sums. This proves that the complete quadratic is below $499/500$ for every integer $M\ge19$ throughout the Bernstein error box. This is a **manual derivation, not formalized in Lean**.

### M.8.7.9.1 The new period, order-31 reciprocal and all thirty-six moments

Take $Tc=\sum_{k=1}^{19}c_k\rho_k$, $a_k=1/k$, and columns $e_k-e_1/k$ of $Z_0$ for $2\le k\le19$. Replace the upper limits in the sixteen-function definitions of $v_j,A_M,A,\mathsf J_M,q,B$ by $19$. Open-cell integration and telescoping again give convergence and $0\preceq A-A_N\preceq(B/N)I$. The first eighteen residue vectors are independent: coordinate nineteen first gives $\sum_jjc_j=0$, while the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from coordinate eighteen to two eliminates the coefficients, ending with $c_1=0$. Thus $A_M$ is positive definite exactly when $M\ge19$, and $A$ is positive definite. The constraint $a^{\top}c=1$ remains an affine normalization.

Add only one prime factor, using its order-31 reciprocal directly:

$$
\begin{aligned}
S_{19}&=S_{18}P_{19}=\prod_{d=2}^{19}\Phi_d,&
Q_k&=R_kS_{19}/P_k\quad(2\le k\le19),\\
z_{19}&=1-P_{19}/19\in[0,18/19],&
h_{19}^-&=\frac1{19}\sum_{j=0}^{31}z_{19}^j,&
h_{19}^+&=h_{19}^-+z_{19}^{32},\\
P_{19}h_{19}^-&=1-z_{19}^{32},&
P_{19}h_{19}^+-1&=(P_{19}-1)z_{19}^{32}\ge0,\\
H_{19}^{\pm}&=H_{18}^{\pm}h_{19}^{\pm},&
H_{19}^-&\le1/S_{19}\le H_{19}^+.
\end{aligned}
$$

Here $H_{18}^{\pm}$ uses the seventeen-function order-31 repair multiplied by the established eighteen-function reciprocal factor: $\ell_{17}=\ell_{19}=31$, $\ell_{13}=7$, $\ell_{11}=3$, and $\ell_3=\ell_4=\ell_5=\ell_7=1$; all other factors and bounds retain their preceding definitions. Every $P_k$ divides $S_{19}$, which divides $P_{232792560}$; the period and $S_{19}(1)$ are both $232792560=\operatorname{lcm}(1,\ldots,19)$. The degrees of $S_{19}$ and $Q_k$ are $119$ and $118$, with $Q_k\ge0$. The residue generating identity and nonnegative monotone integration again give $q=\int_0^1Q(x)K(x)/S_{19}(x)\,dx$.

To specify the new midpoint completely, retain the established quadrature factors $G^{\pm}$ and redefine

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{19}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{19}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C_{19}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The lower and upper reciprocal products have degrees $1231,1350$; both $D,m$ have degree $5415$, and all thirty-six moment integrands have degree at most $5890$. Termwise monomial integration retains the full Jacobian $4t^3$ and respecifies eighteen width moments and eighteen midpoint moments; all seventeen inherited midpoint coordinates change. The enclosure $L\le K(t^4)/S_{19}(t^4)\le U$ permits $\xi=(K(t^4)/S_{19}(t^4)-m)/D$ where $D>0$, and zero elsewhere. Where $D=0$, the numerator also vanishes. This measurable bounded ratio proves actual-error membership $q-\widehat q\in\mathcal C_{19}$.

### M.8.7.9.2 From measurable shared errors to a finite Bernstein box

Expand $Q$ in the degree-$118$ Bernstein basis:

$$
\begin{aligned}
\beta_i(x)&=\binom{118}{i}x^i(1-x)^{118-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{118}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le118),\\
\mathcal B_{19}&=\{Z\eta:|\eta_i|\le\omega_i\},&
\mathcal C_{19}&\subseteq\mathcal B_{19},&b&=Z\omega.
\end{aligned}
$$

The continuous function $D\ge0$ satisfies $D(0)>0$, and every $\beta_i$ is positive in the open interval, so all $119$ masses are strictly positive. The inclusion follows by setting $\eta_i=\int_0^1 4t^3D(t)\beta_i(t^4)\xi(t)\,dt$; it does not require every box vector to arise from one measurable function. Exact rational computation gives

$$
\min_{i,j}(Z^{\top}\mathsf J_{19}Z)_{ij}=2,
\qquad 0.87729943<b^{\top}\mathsf J_{19}b<0.87729944<1.
$$

This is still only anchor energy. Retain the complete definitions $y_M=\mathsf J_M\widehat q$, $r_M=e_1-Z_0y_M$, $w_*=T(e_1-Z_0A^{-1}q)$, and

$$
\mathcal F_M(e)=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),
\qquad \lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q).
$$

Completing the square proves that $w_*$ is the unique minimum-norm direction in this affine nineteen-function space. The constant choices $\xi=\pm1$ give $\pm b\in\mathcal C_{19}$, but these are synthetic errors, not alternative values of the analytic anchor $q$. With $N=4096$, the lower sandwich quantity for $\mathcal F_{19}(-b)$ lies in $(0.98417673,0.98417674)$, while the upper quantity lies in $(1.00575009,1.00575010)$. The interval crosses one and is inconclusive: it supplies neither an endpoint obstruction nor a certificate for the whole box.

### M.8.7.9.3 Every finite budget at the fixed midpoint

Keep this midpoint and box fixed, changing only the sandwich cutoff to $N=8192$, and put $d_M=y_M-y_N$. The sixteen-function complete expansion and matrix-order argument still apply to every real vector:

$$
\mathcal F_M(e)\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
 -2d_M^{\top}e+e^{\top}\mathsf J_Ne.
$$

Every entry of the entire $119\times119$ kernel exceeds $187/100$. For $e=Z\eta\in\mathcal B_{19}$, taking absolute values entrywise therefore gives $e^{\top}\mathsf J_Ne\le b^{\top}\mathsf J_Nb$, while $|d_M^{\top}e|\le\sum_i\omega_i|(Z^{\top}d_M)_i|$. The exact comparisons are

$$
\begin{aligned}
b^{\top}\mathsf J_Nb&<\frac{16414797}{20000000},\\
C'_M&:=\frac{16414797}{20000000}+d_M^{\top}A_Nd_M
 +\frac B{8192}\lVert y_M\rVert^2
 +2\sum_{i=0}^{118}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{499}{500}
 \quad(19\le M\le511,\ e\in\mathcal B_{19}),\\
0.99525646&<\max_{19\le M\le511}C'_M=C'_{19}<0.99525647.
\end{aligned}
$$

All $493$ finite comparisons pass, with the unique maximum sufficient budget at $M=19$. Each $Z^{\top}d_M$ is entrywise nonnegative, but the formula retains the absolute sum. The budget maximum does not locate the largest actual error or assert that a constant-sign endpoint maximizes complete error.

### M.8.7.9.4 Absolute row sums cover the infinite tail

For $M\ge512$, take a deeper inverse lower bound:

$$
\begin{aligned}
L_0&=(A_{16384}+(B/16384)I)^{-1},&
\mathcal D_0&=\mathsf J_{512}-L_0,&
R_0&=\max_i\sum_j|\mathcal D_{0,ij}|,\\
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0
 \preceq R_0I,\\
\lVert\Delta_M\widehat q\rVert^2
 &\le R_0\widehat q^{\top}\mathcal D_0\widehat q.
\end{aligned}
$$

The matrix order follows from the Gram tail and inverse order; the final line uses $\Delta_M^2\preceq R_0\Delta_M$. Symmetry and $2|x_ix_j|\le x_i^2+x_j^2$ again give the absolute-row-sum spectral bound without assuming commutation. The exact rational inputs are

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
b^{\top}\mathsf J_{512}b&<\frac{41101991}{50000000},\\
B&<\frac{1687273}{125000},&
203.77514358&<R_0<203.77514359<204,\\
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{20833}{5000000},&
\lVert\mathsf J_{512}\widehat q\rVert&<\frac{8277}{5000},\\
204\cdot\frac{20833}{5000000}&<(461/500)^2,&
\lVert y_M\rVert&<\frac{8277}{5000}+\frac{461}{500}=\frac{12887}{5000}.
\end{aligned}
$$

Taking absolute values in the entire positive kernel at cutoff $512$ and applying inverse order gives $e^{\top}\mathsf J_Me\le b^{\top}\mathsf J_{512}b$ throughout the box. The previously proved variational bound retains all mixed terms, yielding

$$
\begin{aligned}
\mathcal F_M(e)&\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M\\
 &<\frac{41101991}{50000000}
  +\frac{1687273}{125000M}\left(\frac{12887}{5000}\right)^2\\
 &\le\frac{1595477185714937}{1600000000000000}
  <\frac{499}{500}<1
 \quad(M\ge512,\ e\in\mathcal B_{19}).
\end{aligned}
$$

The final sufficient budget lies in $(0.99717324,0.99717325)$ and strictly exceeds every finite $C'_M$. Thus the same stronger rational bound $1595477185714937/1600000000000000$ covers every integer $M\ge19$ and the whole box $\mathcal B_{19}$; actual-error membership gives the bound on the actual squared direction distance.

Two exact algorithms agree on all thirty-six moments, $119$ positive masses, the complete kernels at selected cutoffs, all $493$ finite budgets and the infinite tail. The first uses power-basis integration, rational inversion and rank-one updates. The second recomputes inputs by cyclotomic recursion, closed binomial reciprocal sums, shifted moments and rational Newton interpolation, then performs fresh fraction-free positive LDL factorizations of common-denominator integer Gram sums. Every symmetric Bareiss division has zero remainder, every pivot is positive, and every solve residual is exactly zero. It also checks every entry of $\mathcal D_0$ and the absolute row sums. These are two algorithms by the same worker, neither independent review nor Lean verification; open-cell integration, measurable membership and matrix order are supplied by the manual proof above.

The nineteen-function certificate keeps its midpoint separate from those of eighteen functions and each seventeen-function enclosure. Once the midpoint is fixed, deepening the sandwich does repair this section's inconclusive coarse budget. It does not repair strict endpoint obstructions proved at other midpoints or compare actual errors across dimensions. This fixed-dimensional result does not prove growing-dimensional Nyman density, zero simplicity or an independent RH route.

## M.8.7.10 Twenty functions: the same period and subunit anchor energy still do not suffice {#sec-appm-nyman-k20-endpoint-obstruction}

The nineteen-function coarse sandwich was merely inconclusive, and a deeper finite cutoff repaired it. Adding the twentieth function leaves the residue period unchanged, the complete first-cutoff kernel positive and the maximum anchor energy below one; nevertheless, the new enclosure contains an endpoint whose complete squared direction error exceeds one. This is a **manual derivation, not formalized in Lean**, for the specified midpoint and shared-error set. It is not a lower bound for actual analytic anchor error, and deepening the Gram sandwich alone cannot remove it.

### M.8.7.10.1 The new enclosure requires all thirty-eight moments to be recomputed

Take $Tc=\sum_{k=1}^{20}c_k\rho_k$, $a_k=1/k$, and let $Z_0$ have columns $e_k-e_1/k$ for $2\le k\le20$. Replace the upper limits in the sixteen-function definitions of $v_j,A_M,A,\mathsf J_M,q,B$ by $20$. Open-cell integration and telescoping still give convergence and

$$
B=\sum_{k=2}^{20}\left(\frac{k-1}{k}\right)^2
 =\frac{156081455609383441}{10838475198270720},
\qquad 0\preceq A-A_N\preceq\frac BN I.
$$

The first nineteen residue vectors are independent: coordinate twenty first gives $\sum_jjc_j=0$, and the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from coordinate nineteen to two eliminates the coefficients, and the first equality then eliminates $c_1$. Thus $A_M$ is positive definite exactly when $M\ge20$, and $A$ is positive definite. The constraint $a^{\top}c=1$ remains an affine normalization.

Retain the fully specified nineteen-function $H_{19}^{\pm}$, adding only one new cyclotomic factor and its reciprocal bounds. On $[0,1]$, put

$$
\begin{aligned}
\Phi_{20}(x)&=1-x^2+x^4-x^6+x^8,&
S_{20}&=S_{19}\Phi_{20}=\prod_{d=2}^{20}\Phi_d,\\
Q_k&=R_kS_{20}/P_k\quad(2\le k\le20),&
z&=1-\Phi_{20}=x^2(1-x^2)(1+x^4),\\
0&\le z\le2x^2(1-x^2)\le\tfrac12,&
h_{20}^-&=1+z,&h_{20}^+&=1+z+2z^2,\\
\Phi_{20}h_{20}^-&=1-z^2,&
\Phi_{20}h_{20}^+-1&=z^2(1-2z)\ge0,\\
H_{20}^{\pm}&=H_{19}^{\pm}h_{20}^{\pm},&
H_{20}^-&\le1/S_{20}\le H_{20}^+.
\end{aligned}
$$

The retained precisions are $\ell_{17}=\ell_{19}=31$, $\ell_{13}=7$, $\ell_{11}=3$ and $\ell_3=\ell_4=\ell_5=\ell_7=1$; all other factors retain their reciprocal bounds. Every $P_k$ divides $S_{20}$, and $S_{20}$ divides $P_{232792560}$. The period and $S_{20}(1)$ are both $232792560=\operatorname{lcm}(1,\ldots,20)$, unchanged from nineteen functions; $S_{20}(0)=1$. But the degrees of $S_{20}$ and each $Q_k$ become $127$ and $126$. The quotient's cyclotomic factors are positive on the interval, so $Q_k\ge0$. The lower and upper reciprocal products have degrees $1239,1366$.

The residue generating identity and nonnegative integration give $q=\int_0^1Q(x)K(x)/S_{20}(x)\,dx$. Retain the established quadrature factors $G^{\pm}$ and redefine

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{20}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{20}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C_{20}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\in L^\infty((0,1);\mathbb R),\ \lVert\xi\rVert_\infty\le1\right\}.
\end{aligned}
$$

Here $L\le K(t^4)/S_{20}(t^4)\le U$, both $D,m$ have degree $5479$, and the moment integrands have degree at most $5986$. Termwise monomial integration retains the full Jacobian $4t^3$ and recomputes nineteen width moments and nineteen midpoint moments; no midpoint coordinate is borrowed from nineteen functions. Set $\xi=(K(t^4)/S_{20}(t^4)-m)/D$ where $D>0$, and zero elsewhere; the enclosure makes the numerator vanish where $D=0$. This measurable bounded function proves $q-\widehat q\in\mathcal C_{20}$, and the constant choices $\xi=\pm1$ prove $\pm b\in\mathcal C_{20}$.

### M.8.7.10.2 The entire positive kernel exactly controls anchor energy

Use the degree-$126$ Bernstein basis and integrate every mass:

$$
\begin{aligned}
\beta_i(x)&=\binom{126}{i}x^i(1-x)^{126-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{126}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le126),\\
\mathcal B_{20}&=\{Z\eta:|\eta_i|\le\omega_i\},&
\mathcal C_{20}&\subseteq\mathcal B_{20},&b&=Z\omega.
\end{aligned}
$$

Since $D\ge0$ is continuous with $D(0)>0$, all $127$ masses are strictly positive. The shared-error box inclusion follows from $\eta_i=\int_0^1 4t^3D(t)\beta_i(t^4)\xi(t)\,dt$. Exact rational computation of the complete $127\times127$ coefficient matrix gives

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{20}Z)_{ij}&=2,\\
0.92496972&<b^{\top}\mathsf J_{20}b<0.92496973<1,\\
\max_{e\in\mathcal C_{20}}e^{\top}\mathsf J_{20}e
 &=\max_{e\in\mathcal B_{20}}e^{\top}\mathsf J_{20}e
 =b^{\top}\mathsf J_{20}b.
\end{aligned}
$$

The entire nonnegative Bernstein basis proves positivity on the whole square, beyond a sampled grid. For $e=Z\eta$, taking absolute values entrywise gives $e^{\top}\mathsf J_{20}e\le\omega^{\top}Z^{\top}\mathsf J_{20}Z\omega$; both constant-sign endpoints attain equality. This controls only anchor energy, leaving the mixed terms involving the midpoint and finite cutoff to be controlled.

### M.8.7.10.3 A strict endpoint obstruction for the complete infinite-Gram quadratic

For this section's new midpoint, redefine $y_M=\mathsf J_M\widehat q$, $r_M=e_1-Z_0y_M$, $w_*=T(e_1-Z_0A^{-1}q)$. Affine square completion gives the unique minimum-norm direction and

$$
\mathcal F_M(e)=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),
\qquad \lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q).
$$

Only the actual-anchor error identifies $w_*$ in the last equality. Other allowed errors correspond to the synthetic comparison direction $T(e_1-Z_0A^{-1}(\widehat q+e))$ and do not change the analytic anchor $q$.

Take $N=4096$, $A_N^+=A_N+(B/N)I$, $y=\mathsf J_{20}\widehat q$, and $u_\varepsilon=\widehat q+\varepsilon b$ for $\varepsilon=\pm1$. Expand completely before applying matrix order separately to $A$ and $A^{-1}$:

$$
\begin{aligned}
(A_N^+)^{-1}&\preceq A^{-1}\preceq\mathsf J_N,\\
\lambda_\varepsilon&:=y^{\top}A_Ny-2y^{\top}u_\varepsilon
 +u_\varepsilon^{\top}(A_N^+)^{-1}u_\varepsilon,\\
\upsilon_\varepsilon&:=y^{\top}A_N^+y-2y^{\top}u_\varepsilon
 +u_\varepsilon^{\top}\mathsf J_Nu_\varepsilon,\\
\lambda_\varepsilon&\le\mathcal F_{20}(\varepsilon b)\le\upsilon_\varepsilon.
\end{aligned}
$$

Both bounds retain the mixed term $-2y^{\top}u_\varepsilon$ identically. Every decimal denotes an exact rational number; the table gives outward intervals for the sandwich quantities:

| $\varepsilon$ | Interval containing $\lambda_\varepsilon$ | Interval containing $\upsilon_\varepsilon$ |
| --- | --- | --- |
| $-1$ | $(1.03097994,1.03097995)$ | $(1.06340682,1.06340683)$ |
| $+1$ | $(0.74760150,0.74760151)$ | $(0.81827721,0.81827722)$ |

Consequently,

$$
\begin{aligned}
-b&\in\mathcal C_{20},&
1&<1.03097994<\mathcal F_{20}(-b)<1.06340683,\\
\neg\bigl(&\forall M\in\mathbb N,\ M\ge20\ \Longrightarrow
 \forall e\in\mathcal C_{20},\ \mathcal F_M(e)<1\bigr).
\end{aligned}
$$

This is a strict counterexample for the specified enclosure, already inside the genuine measurable shared-error set; enlarging to the Bernstein box does not cause the obstruction. The current lower bound exceeds one, so further Gram-tail refinement cannot make this same endpoint subunit. Changing reciprocal precision would redefine the midpoint, radius and allowed set, requiring all objects to be recomputed; this section's numbers cannot be inherited.

Two exact algorithms match all thirty-eight moments, $127$ positive masses, $16129$ kernel coefficients and both complete endpoint sandwiches. The first uses power-basis integration, rational matrix inversion and native rational Gram sums. The second reconstructs reciprocal products by cyclotomic recursion and closed binomial sums, reconstructs $Q$ by coefficient recurrence, the quadrature kernel at sixteen rational nodes and Bernstein polynomials by Newton interpolation, then integrates with shifted moments; fraction-free positive LDL on common-denominator integer Gram matrices has zero remainder at every division, positive pivots and zero solve residuals. These are two algorithms run by the same worker, neither independent review nor Lean verification; analytic integration, measurable membership and inverse order remain the responsibility of the manual proof above.

The twenty-function conclusion preserves the nineteen-function certificate and every earlier midpoint's results. It refutes a uniform subunit guarantee for one fixed enclosure, supplies no actual-anchor error lower bound, compares no actual errors across dimensions, and proves neither growing-dimensional Nyman density, zero simplicity nor independent RH; the derivation does not use the separate frozen classical RH theorem.

### M.8.7.10.4 Cubic reciprocal repair and a centered complete inverse interval {#sec-appm-nyman-k20-cubic-certificate}

The strict obstruction requires a changed enclosure, beyond merely deepening the Gram cutoff. Keep the same twenty-function space and $A_M,A,q,B,Q,Z$, changing only the reciprocal precision for $\Phi_{20}$. This remains a **manual derivation, not formalized in Lean**. Tildes identify the new enclosure; the preceding untilded midpoint, error sets and endpoint obstruction retain their meaning.

$$
\begin{aligned}
\widetilde h_{20}^-&=1+z+z^2+z^3,&
\widetilde h_{20}^+&=\widetilde h_{20}^-+2z^4,&
\widetilde H_{20}^{\pm}&=H_{19}^{\pm}\widetilde h_{20}^{\pm},\\
\Phi_{20}\widetilde h_{20}^-&=1-z^4,&
\Phi_{20}\widetilde h_{20}^+-1&=z^4(1-2z)\ge0,\\
\widetilde h_{20}^- -h_{20}^-&=z^2(1+z),&
h_{20}^+-\widetilde h_{20}^+&=z^2(1+z)(1-2z).
\end{aligned}
$$

On the open interval $0<z<1/2$, so both ends tighten strictly. Use $\widetilde H_{20}^{\pm}$ in place of $H_{20}^{\pm}$ in this section's same quadrature formulas to define $\widetilde L,\widetilde U,\widetilde D,\widetilde m$ anew. The product degrees become $1255,1382$, and both $\widetilde D,\widetilde m$ have degree $5543$. Reintegrate all $38$ midpoint and width moments and $127$ Bernstein masses, with integrand degree at most $6050$ and the full Jacobian:

$$
\begin{aligned}
\widetilde q&=\int_0^1 4t^3\widetilde m(t)Q(t^4)\,dt,&
\widetilde b&=\int_0^1 4t^3\widetilde D(t)Q(t^4)\,dt,\\
\widetilde\omega_i&=\int_0^1 4t^3\widetilde D(t)\beta_i(t^4)\,dt>0,&
\widetilde{\mathcal B}_{20}&=\{Z\eta:|\eta_i|\le\widetilde\omega_i\},\\
\widetilde{\mathcal C}_{20}&=\left\{\int_0^1 4t^3\widetilde D(t)Q(t^4)\xi(t)\,dt:
 \xi\in L^\infty((0,1);\mathbb R),\ \lVert\xi\rVert_\infty\le1\right\},\\
q-\widetilde q&\in\widetilde{\mathcal C}_{20}\subseteq\widetilde{\mathcal B}_{20},&
\widetilde b&=Z\widetilde\omega,&
0.87762789&<\widetilde b^{\top}\mathsf J_{20}\widetilde b<0.87762790<1.
\end{aligned}
$$

Here $0\le i\le126$. Continuity, $\widetilde D(0)>0$ and $\beta_i>0$ in the open interval prove strict mass positivity; the preceding bounded measurable ratio and basiswise integration prove membership and inclusion. Every anchor interval is strictly nested, and exact arithmetic separately confirms changes in all $19$ midpoint coordinates; strict nesting alone would not imply movement of the centers. The entire first-cutoff kernel still has minimum coefficient $2$, but the displayed bound controls only anchor energy. Define anew

$$
\begin{aligned}
\widetilde y_M&=\mathsf J_M\widetilde q,&\widetilde r_M&=e_1-Z_0\widetilde y_M,\\
\widetilde{\mathcal F}_M(e)&=(A\widetilde y_M-\widetilde q-e)^{\top}
 A^{-1}(A\widetilde y_M-\widetilde q-e),&
\lVert T\widetilde r_M-w_*\rVert_2^2&=\widetilde{\mathcal F}_M(q-\widetilde q).
\end{aligned}
$$

For the finite range take $N=8192$ and $\widetilde d_M=\widetilde y_M-\widetilde y_N$. The preceding complete expansion first retains $-2\widetilde d_M^{\top}e$, then uses the entire $127\times127$ kernel, whose coefficients all exceed $187/100$, and entrywise absolute values to give

$$
\begin{aligned}
\widetilde b^{\top}\mathsf J_N\widetilde b&<\frac{82871051}{100000000},\\
\widetilde C'_M&:=\frac{82871051}{100000000}
 +\widetilde d_M^{\top}A_N\widetilde d_M+\frac B{8192}\lVert\widetilde y_M\rVert^2
 +2\sum_{i=0}^{126}\widetilde\omega_i|(Z^{\top}\widetilde d_M)_i|,\\
\widetilde{\mathcal F}_M(e)&<\widetilde C'_M
 \quad(20\le M\le511,\ e\in\widetilde{\mathcal B}_{20}),\\
0.99501556&<\max_{20\le M\le511}\widetilde C'_M=\widetilde C'_{20}<0.99501557.
\end{aligned}
$$

All $492$ exact comparisons pass. The unique peak of sufficient budgets neither locates the peak actual error nor proves that a constant-sign endpoint maximizes the complete quadratic. The infinite tail needs a sharper matrix-interval estimate. Put $L_0=(A_{16384}+(B/16384)I)^{-1}$, $\mathcal D_0=\mathsf J_{512}-L_0$ and $R_0=\max_i\sum_j|\mathcal D_{0,ij}|$. The same matrix-order proof gives, for every $M\ge512$, $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0\preceq R_0I$, with $\mathcal D_0$ positive definite. Center the entire interval:

$$
\begin{aligned}
C_0&=\mathcal D_0^{-1/2}\Delta_M\mathcal D_0^{-1/2},&
0&\preceq C_0\preceq I,&(C_0-I/2)^2&\preceq I/4,\\
v&=\mathcal D_0^{1/2}\widetilde q,&
y_c&=\mathsf J_{512}\widetilde q-\mathcal D_0\widetilde q/2,\\
\lVert\widetilde y_M-y_c\rVert^2
 &=\lVert\mathcal D_0^{1/2}(C_0-I/2)v\rVert^2
 \le\frac{R_0}{4}\lVert v\rVert^2
 =\frac{R_0}{4}\widetilde q^{\top}\mathcal D_0\widetilde q.
\end{aligned}
$$

This is a spectral inequality for the normalized self-adjoint contraction $C_0$; it requires no commutation of $\Delta_M$ and $\mathcal D_0$. Absolute row sums give $\mathcal D_0\preceq R_0I$; centering halves the variation radius. The required exact comparisons are

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
\widetilde b^{\top}\mathsf J_{512}\widetilde b&<\frac{82998231}{100000000},\\
B&<\frac{3600171}{250000},&224.80890852&<R_0<224.80890853<225,\\
\widetilde q^{\top}\mathcal D_0\widetilde q&<\frac{453257}{100000000},&
225\cdot\frac{453257}{100000000}&<\left(\frac{10099}{10000}\right)^2,\\
2.91352938&<\lVert y_c\rVert^2<2.91352939<\left(\frac{1707}{1000}\right)^2,&
\lVert\widetilde y_M\rVert&<\frac{1707}{1000}+\frac{10099}{20000}=\frac{44239}{20000}.
\end{aligned}
$$

Expand the complete quadratic and apply $A^{-1}\preceq\mathsf J_M$: the mixed terms cancel exactly, giving the preceding variational bound. The entire positive kernel at cutoff $512$ and inverse order then cover the whole error box:

$$
\begin{aligned}
\widetilde{\mathcal F}_M(e)&\le e^{\top}\mathsf J_Me
 +\widetilde y_M^{\top}(A-A_M)\widetilde y_M\\
 &<\frac{82998231}{100000000}
 +\frac{3600171}{250000M}\left(\frac{44239}{20000}\right)^2\\
 &\le\frac{49540949769839691}{51200000000000000}<0.96759668
 \quad(M\ge512,\ e\in\widetilde{\mathcal B}_{20}),\\
\forall M\in\mathbb N,\ M\ge20,&\quad\forall e\in\widetilde{\mathcal B}_{20},\qquad
 \widetilde{\mathcal F}_M(e)<\frac{99501557}{100000000}<\frac{249}{250}<1.
\end{aligned}
$$

Actual-error membership transfers the final bound to $\lVert T\widetilde r_M-w_*\rVert_2^2$ in the fixed twenty-function affine space. The uncentered triangle estimate on the same inputs gives only the sufficient tail budget $13421564121139059/12800000000000000>1$: an inconclusive upper bound, not an endpoint obstruction. Centering repairs this slack without changing the new midpoint, error set or any cutoff. The original first-order enclosure still has its valid obstruction $\mathcal F_{20}(-b)>1.03097994$; no comparison of actual errors at different midpoints is made here.

Two exact algorithms agree on all $38$ moments, $127$ positive masses, $16129$ first-cutoff kernel coefficients, the later complete kernels used, all $492$ finite budgets and the centered tail inputs. Power-basis integration, rational inverses and rank-one updates are cross-checked against cyclotomic recursion, closed binomial sums, Newton interpolation, shifted moments and fresh positive LDL solves on common-denominator integer Gram matrices; every Bareiss division has zero remainder, every pivot is positive and every solve residual is zero. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification. Analytic identities, measurable membership and matrix order remain the responsibility of the manual proof; the result still does not establish growing-dimensional density, zero simplicity or an independent RH proof.
