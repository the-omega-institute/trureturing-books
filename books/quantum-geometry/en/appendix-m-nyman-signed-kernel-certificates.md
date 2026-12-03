# M.8.7 Integrated absolute-coefficient certificates for signed Nyman kernels {#sec-appm-nyman-k14-signed-kernel}

[The thirteen-function precision repair](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction) controls complete direction error by tightening the reciprocal enclosure. Adding the fourteenth function makes the shared kernel genuinely change sign at the first invertible cutoff. Geometrically, two local error directions can form an obtuse angle in the inverse Gram metric; a constant error sign need not maximize the energy. Integrating the mass of each nonnegative Bernstein basis function before taking absolute coefficient values retains the full cost of this sign change. The resulting certificate bounds squared direction error below $9991/10000<1$ for every integer $M\ge14$. Everything below is a **manual derivation, not formalized in Lean**. The fifteen-function extension recomputes the midpoint and explains why budgets beyond the first cutoff must also be checked. The sixteen-function continuation then retains mixed terms in a complete inverse sandwich to reduce the sufficient budget for one midpoint. The seventeen-function seventh-order enclosure then exposes a precision obstruction: even a positive whole shared kernel can admit errors whose complete quadratic exceeds one. Fifteenth-order tightening lowers the maximum anchor energy below one, yet the negative-endpoint obstruction to complete error survives. A thirty-first-order enclosure then recomputes every midpoint moment and controls the complete mixed terms, bounding squared direction error below $122/125$ for every integer $M\ge17$. The eighteen-function extension retains these reciprocal choices and sharpens the infinite tail using the maximum absolute row sum, bounding complete squared direction error below $123/125$ for every integer $M\ge18$.

## M.8.7.1 The actual Gram form and complete error

In $L^2(0,\infty)$ let $\rho_k(u)=\{1/(ku)\}$, $Tc=\sum_{k=1}^{14}c_k\rho_k$ and $a_k=1/k$; the columns of $Z_0$ are $e_k-e_1/k$, $2\le k\le14$. On each open cell $1/(j+1)<u<1/j$, $TZ_0$ equals the residue vector below, and it vanishes for $u>1$; cell endpoints form a null set.

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{14},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{14}\left(\frac{k-1}{k}\right)^2<\frac{9073}{1000},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

The tail bound follows from $\lVert v_j\rVert^2\le B$ and telescoping. The first thirteen residue vectors are independent: if $\sum_{j=1}^{13}c_jv_j=0$, coordinate fourteen gives $\sum_jjc_j=0$, and the others give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from $k=13$ to $2$ eliminates $c_{13},\ldots,c_2$, then $c_1=0$. Thus $A_M$ is positive definite exactly for $M\ge14$.

The constraint $a^{\top}c=1$ is affine normalization, not unit Hilbert norm. Completing the square gives the unique minimum-norm direction under this constraint. For the midpoint $\widehat q$ recomputed below, retain the complete quadratic:

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
R_M&=A-A_M,&e&=q-\widehat q,\\
\lVert Tr_M-w_*\rVert_2^2
 &=(e-R_My_M)^{\top}A^{-1}(e-R_My_M)\\
 &\le e^{\top}\mathsf J_Me+y_M^{\top}R_My_M.
\end{aligned}
$$

The last inequality holds for every $e$. In the variational formula $b^{\top}A^{-1}b=\sup_z(2z^{\top}b-z^{\top}Az)$ take $b=e-R_My_M$. Its $A_M$ part is at most $e^{\top}\mathsf J_Me$; the remainder is exactly $y_M^{\top}R_My_M-(z+y_M)^{\top}R_M(z+y_M)$, at most its first term. This retains the mixed terms and requires no matrix commutation.

## M.8.7.2 Recompute all twenty-six rational moments

Let $P_k=\sum_{r=0}^{k-1}x^r$ and $R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$. Retain the thirteen-function denominator, while recomputing the entire product enclosure:

$$
\begin{aligned}
S_{13}&=P_3P_4P_5(1-x+x^2)P_7(1+x^4)(1+x^3+x^6)\\
 &\qquad\cdot(1-x+x^2-x^3+x^4)P_{11}(1-x^2+x^4)P_{13},\\
\Phi_{14}&=1-x+x^2-x^3+x^4-x^5+x^6=\frac{1+x^7}{1+x},\\
S_{14}&=S_{13}\Phi_{14}=\prod_{d=2}^{14}\Phi_d,&
Q_k&=R_kS_{14}/P_k\quad(2\le k\le14),\\
K(x)&=\frac{\int_0^1x^s\,ds-x}{1-x},&K(0)&=0,&K(1)&=\tfrac12,\\
q&=\int_0^1\frac{Q(x)K(x)}{S_{14}(x)}\,dx.
\end{aligned}
$$

Every $P_k$ divides $S_{14}$, and $S_{14}$ divides $P_{360360}$; the residue period remains $360360$, but $S_{14}$ has degree $63$ and each $Q_k$ has degree $62$. All factors are positive on $[0,1]$. The anchor integral follows by common-period cancellation; equivalently, first verify $\int_0^1x^{j-1}(1-x)K(x)\,dx=\log((j+1)/j)-1/(j+1)$, then sum the nonnegative residue generating series.

Specify every reciprocal choice so that the enclosure has no implicit inherited midpoint. For $p=3,4,5,7,11,13$, use $0\le z_p\le1-1/p$ and

$$
\begin{aligned}
z_p&=1-P_p/p,&
h_{p,\ell}^-&=\frac1p\sum_{j=0}^{\ell}z_p^j,&
h_{p,\ell}^+&=h_{p,\ell}^-+z_p^{\ell+1},\\
\ell_{13}&=7,&\ell_{11}&=3,&
\ell_3&=\ell_4=\ell_5=\ell_7=1,\\
P_ph_{p,\ell}^-&=1-z_p^{\ell+1},&
P_ph_{p,\ell}^+-1&=(P_p-1)z_p^{\ell+1}\ge0.
\end{aligned}
$$

For $F_6=1-x+x^2$ and $F_{12}=1-x^2+x^4$, use $z=x(1-x)$ and $z=x^2(1-x^2)$, respectively, with $h^-=1+z$, $h^+=1+z+(4/3)z^2$. For $F_8=1+x^4$ and $F_9=1+x^3+x^6$, use $c=2,3$ and $z=1-F/c$, respectively, with $h^-=(1+z)/c$, $h^+=h^-+z^2$. For $F_{10}=1-x+x^2-x^3+x^4$, use $z=x(1-x)(1+x^2)$ with $h^-=1+z$, $h^+=1+z+2z^2$. Geometric remainder identities and $F_6,F_{12}\ge3/4$, $F_{10}\ge1/2$ prove these bounds.

The new factor also needs its own bounds. Since $1/2\le\Phi_{14}\le1$,

$$
\begin{aligned}
z_{14}&=1-\Phi_{14}=x(1-x)(1+x^2+x^4)\in[0,1/2],\\
h_{14}^-&=1+z_{14},&h_{14}^+&=1+z_{14}+2z_{14}^2,\\
\Phi_{14}h_{14}^-&=1-z_{14}^2,&
\Phi_{14}h_{14}^+-1&=z_{14}^2(1-2z_{14})\ge0.
\end{aligned}
$$

Multiplying all twelve lower and upper factors gives $H^-\le1/S_{14}\le H^+$. Apply two-panel midpoint and four-panel trapezoid quadrature to the convex function $s\mapsto t^{4s}$, subtract $t^4$ and divide by $1-t^4$:

$$
\frac{t(1+t+2t^2)}{2(1+t)(1+t^2)}
 \le K(t^4)\le
\frac{1+3t+5t^2+7t^3}{8(1+t)(1+t^2)}.
$$

Endpoint values follow by continuity; the difference of the two bounds is exactly $(1-t)/(8(1+t))$. For $0\le s\le1$, enclose the two remaining reciprocals by polynomials as well:

$$
\begin{aligned}
z&=(1-s)/2,&g^-(s)&=(1+z+z^2+z^3)/2,&g^+(s)&=g^-(s)+z^4,\\
(1+s)g^-(s)&=1-z^4,&(1+s)g^+(s)-1&=sz^4\ge0,\\
G^\pm(t)&=g^\pm(t)g^\pm(t^2),\\
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

Here $L\le K(t^4)/S_{14}(t^4)\le U$, with the full Jacobian $4t^3$ retained. Both $D,m$ have degree $887$, and the moment integrands have degree at most $1138$. Termwise integration by $\int_0^1t^n\,dt=1/(n+1)$ specifies all twenty-six rational inputs. The true anchor error belongs to

$$
q-\widehat q\in\mathcal C
 :=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

Where $D=0$, the error integrand also vanishes; take $\xi=0$ there. The budgets below cover every $e\in\mathcal C$, including the true error and errors beyond the two constant-sign endpoints.

## M.8.7.3 Integrated absolute coefficients for a signed kernel

Use the degree-sixty-two Bernstein expansion:

$$
\begin{aligned}
\beta_i(x)&=\binom{62}{i}x^i(1-x)^{62-i},&
Q(x)&=Z\beta(x),\\
Q_k(x)&=\sum_rW_{kr}x^r,&
Z_{ki}&=\sum_{r\le i}W_{kr}\frac{\binom{i}{r}}{\binom{62}{r}},&
H&=Z^{\top}\mathsf J_{14}Z.
\end{aligned}
$$

Exact rational computation finds six negative entries of $H$: the following three and their transposes. This is not merely a coarse choice of basis; the kernel itself is negative at a corner:

$$
\begin{aligned}
H_{0,62}&=-5880,&H_{1,62}&=-\frac{104076}{31},&
H_{2,62}&=-\frac{850836}{1891},\\
q_0&=(1/k)_{k=2}^{14},&q_1&=((k-1)/(2k))_{k=2}^{14},\\
q_0^{\top}\mathsf J_{14}q_1&=-\frac7{429},&
Q(0)^{\top}\mathsf J_{14}Q(1)&=360360\left(-\frac7{429}\right)=-5880.
\end{aligned}
$$

The constant-sign maximum argument for a positive first-cutoff kernel therefore does not apply. Instead introduce sixty-three strictly positive rational masses. For any allowed $\xi$, put

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,\\
\eta_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\xi(t)\,dt,&
|\eta_i|&\le\omega_i,& e&=Z\eta,&b&=Z\omega,\\
e^{\top}\mathsf J_{14}e
 &\le\sum_{i,j}|H_{ij}|\omega_i\omega_j\\
 &=b^{\top}\mathsf J_{14}b
   +2\sum_{H_{ij}<0}|H_{ij}|\omega_i\omega_j
 =:E_{\mathrm{abs}}<\frac{3831}{5000}.
\end{aligned}
$$

Since $D(0)>0$ and each $\beta_i$ is positive on $(0,1)$, every $\omega_i$ is strictly positive. The sum includes ordered entries $(i,j)$. The absolute-value inequality proves the bound term by term, without kernel positivity or any claim of attainment. Only the six negative entries contribute an extra cost:

$$
\begin{aligned}
0.76616170&<b^{\top}\mathsf J_{14}b<0.76616172,\\
0.00000029753597&<E_{\mathrm{abs}}-b^{\top}\mathsf J_{14}b
 <0.00000029753599,\\
0.76616200&<E_{\mathrm{abs}}<0.76616201.
\end{aligned}
$$

All finite decimals denote exact rationals. The masses can be computed directly from power moments:

$$
v_k=\int_0^1 4t^3D(t)t^{4k}\,dt,\qquad
\omega_i=\binom{62}{i}\sum_{j=0}^{62-i}(-1)^j\binom{62-i}{j}v_{i+j}.
$$

## M.8.7.4 Finite Gram blocks and the entire infinite tail

For every $M\ge14$, inverse order gives $\mathsf J_M\preceq\mathsf J_{14}$. Use the absolute-coefficient bound for the anchor term and retain the complete finite Gram block through $A_{1024}$ for the tail. Comparing all $242$ rational budgets gives

$$
\begin{aligned}
\mathcal F_M(e)&:=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\mathcal F_M(e)&<C_M:=\frac{3831}{5000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{93}{100}\\
 &\hspace{35mm}(14\le M\le255,\ e\in\mathcal C).
\end{aligned}
$$

The largest sufficient budget occurs at $M=14$; this asserts no monotonicity of actual errors. The finite computation can proceed by the rank-one recurrence

$$
\mathsf J_{M+1}=\mathsf J_M-
\frac{(\mathsf J_Mv_M)(\mathsf J_Mv_M)^{\top}}
 {M(M+1)+v_M^{\top}\mathsf J_Mv_M}.
$$

At $M=256$, a positive-kernel certificate on the entire square becomes available. Exact rational comparisons give

$$
\min_{i,j}(Z^{\top}\mathsf J_{256}Z)_{ij}>\frac{15}{8},\qquad
E_{256}:=b^{\top}\mathsf J_{256}b<\frac{701}{1000}.
$$

Nonnegative Bernstein basis functions, Fubini and $|\xi|\le1$ give $e^{\top}\mathsf J_{256}e\le E_{256}$ for every $e\in\mathcal C$. The remaining infinitely many cutoffs use inverse order alone, without pointwise positivity of each kernel. Define

$$
\begin{aligned}
L_0&=(A_{4096}+(B/4096)I)^{-1},&\mathcal D_0&=\mathsf J_{256}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{256},&
0&\preceq\Delta_M:=\mathsf J_{256}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{256}\widehat q\rVert^2&<\left(\frac{77}{50}\right)^2,&
\operatorname{tr}\mathcal D_0&<211,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{87}{10000}.
\end{aligned}
$$

The first two lines follow from the Gram-tail bound and inverse order; the last line is finite rational computation. For a positive semidefinite matrix, $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$, so

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &\le(\operatorname{tr}\mathcal D_0)\widehat q^{\top}\mathcal D_0\widehat q
 <211\cdot\frac{87}{10000}<\left(\frac{34}{25}\right)^2,\\
\lVert y_M\rVert&<\frac{77}{50}+\frac{34}{25}=\frac{29}{10},\\
\mathcal F_M(e)&<\frac{701}{1000}
 +\frac{9073}{1000M}\left(\frac{29}{10}\right)^2\\
 &\le\frac{25575993}{25600000}<\frac{9991}{10000}<1
 \quad(M\ge256,\ e\in\mathcal C).
\end{aligned}
$$

Together with the finite budgets, this bounds the complete relaxed quadratic below $9991/10000$ for every $M\ge14$ and every $e\in\mathcal C$. Substituting the true error $e=q-\widehat q$ identifies the comparison direction with $w_*$ and yields the actual squared direction-error bound.

Two exact algorithms cross-check all twenty-six anchor moments, sixty-three positive masses, both kernels, every finite budget and the inverse sandwich. The first uses power-basis integration, Gaussian inversion and rank-one updates. The second reconstructs kernel factors of degree at most fifteen from sixteen rational nodes, integrates at two hundred eighty-one rational Newton nodes with shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$, and reconstructs $Q_k$ and the Bernstein basis from sixty-three nodes. Positive LDL solves have exactly zero residuals. Cross-checking two algorithms is neither independent review nor Lean verification; the analytic integrals, error-set membership and variational inequality remain the responsibility of the manual argument above.

This fourteen-function certificate shows that a sign-changing first-cutoff kernel need not prevent subunit complete direction error; the integrated cost of its negative coefficients is what must be controlled. It does not compare actual errors for different midpoints, prove Nyman density as dimension grows, settle zero simplicity or provide a new independent RH proof. The derivation does not use the separate frozen classical RH theorem.

## M.8.7.5 Fifteen functions: signed cost and a later budget peak {#sec-appm-nyman-k15-signed-kernel}

The integrated method also handles the fifteenth function, but cannot inherit the fourteen-function numerical midpoint. The new factor leaves the residue period unchanged while changing every anchor moment. All matrices, anchors and error sets below are redefined in the fifteen-function space. The complete squared direction error is below $97/100$ for every integer $M\ge15$. This remains a **manual derivation, not formalized in Lean**.

### M.8.7.5.1 The actual space and the new reciprocal factor

Now take $Tc=\sum_{k=1}^{15}c_k\rho_k$, $a_k=1/k$, with columns $e_k-e_1/k$ in $Z_0$, $2\le k\le15$. The cell calculation, affine constraint $a^{\top}c=1$ and complete variational inequality still apply, with newly defined objects:

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{15},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{15}\left(\frac{k-1}{k}\right)^2
 =\frac{1291318874641}{129859329600}<\frac{1243}{125},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

In a linear relation among the first fourteen residue vectors, coordinate fifteen gives $\sum_jjc_j=0$. Descending from coordinate fourteen to coordinate two eliminates $c_{14},\ldots,c_2$, then $c_1$. Thus $A_M$ is positive definite exactly for $M\ge15$. Denote the explicitly specified fourteen-function denominator and reciprocal polynomial products above by $S_{14}$ and $H_{14}^{\pm}$, and set

$$
\begin{aligned}
\Phi_{15}&=1-x+x^3-x^4+x^5-x^7+x^8,\\
S_{15}&=S_{14}\Phi_{15}=\prod_{d=2}^{15}\Phi_d,&
Q_k&=R_kS_{15}/P_k\quad(2\le k\le15).
\end{aligned}
$$

Each $P_k$ divides $S_{15}$, which divides $P_{360360}$: all roots are simple and have orders at most fifteen dividing $360360=\operatorname{lcm}(1,\ldots,15)$. The degree of $S_{15}$ is $71$, each $Q_k$ has degree $70$, and $S_{15}(0)=1$, $S_{15}(1)=360360$. The new factor has degree-eight Bernstein coefficients

$$
\left(1,\frac78,\frac34,\frac9{14},\frac{39}{70},\frac12,\frac12,\frac12,1\right).
$$

Nonnegative basis functions summing to one give $1/2\le\Phi_{15}\le1$. This proves the new reciprocal bounds directly, without floating-point sampling:

$$
\begin{aligned}
z_{15}&=1-\Phi_{15}=x(1-x)(1+x+x^3+x^6)\in[0,1/2],\\
h_{15}^-&=1+z_{15},&h_{15}^+&=1+z_{15}+2z_{15}^2,\\
\Phi_{15}h_{15}^-&=1-z_{15}^2,&
\Phi_{15}h_{15}^+-1&=z_{15}^2(1-2z_{15})\ge0,\\
H_{15}^{\pm}&=H_{14}^{\pm}h_{15}^{\pm},&
H_{15}^-&\le1/S_{15}\le H_{15}^+.
\end{aligned}
$$

### M.8.7.5.2 Recompute the midpoint and complete shared error

Common-period cancellation again gives $q=\int_0^1Q(x)K(x)/S_{15}(x)\,dx$. Retain the composite quadrature bounds and $G^{\pm}$ above, but use the new products to define

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{15}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{15}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

Here $L\le K(t^4)/S_{15}(t^4)\le U$, so the actual error satisfies $q-\widehat q\in\mathcal C$: where $D>0$, divide the enclosed function minus $m$ by $D$; where $D=0$, take zero. The full Jacobian is $4t^3$. Both $D,m$ have degree $951$; the fourteen width and fourteen midpoint integrands have degree at most $1234$. Monomial integration specifies all twenty-eight new rational inputs.

Define the actual minimum direction and complete relaxed error. The variational proof above applies verbatim to the new matrices and every real vector $e$:

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&
r_M&=e_1-Z_0y_M,&R_M&=A-A_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e)\\
 &\le e^{\top}\mathsf J_Me+y_M^{\top}R_My_M,\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Only the last line identifies the comparison direction with the actual $w_*$. For other allowed $e$, use the complete quadratic without this identification.

### M.8.7.5.3 The full integrated cost of eight negative coefficients

Use the degree-seventy Bernstein basis and the same exact change of basis:

$$
\begin{aligned}
\beta_i(x)&=\binom{70}{i}x^i(1-x)^{70-i},&Q&=Z\beta,\\
Q_k(x)&=\sum_rW_{kr}x^r,&
Z_{ki}&=\sum_{r\le i}W_{kr}\frac{\binom{i}{r}}{\binom{70}{r}},&
H&=Z^{\top}\mathsf J_{15}Z.
\end{aligned}
$$

Now $H$ has eight negative entries, precisely the following four and their transposes. The corner proves actual kernel negativity; constant-sign endpoints alone cannot control every shared error:

$$
\begin{aligned}
H_{0,70}&=-6300,&H_{1,70}&=-\frac{34434}{7},&
H_{2,70}&=-\frac{76290}{23},&H_{3,70}&=-\frac{175158}{119},\\
q_0&=(1/k)_{k=2}^{15},&q_1&=((k-1)/(2k))_{k=2}^{15},\\
q_0^{\top}\mathsf J_{15}q_1&=-\frac5{286},&
Q(0)^{\top}\mathsf J_{15}Q(1)&=360360\left(-\frac5{286}\right)=-6300.
\end{aligned}
$$

Set $\omega_i=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt$, giving seventy-one strictly positive rational masses: $D(0)>0$ with continuity, and each basis function is positive on $(0,1)$. Every $e\in\mathcal C$ is $Z\eta$ with $|\eta_i|\le\omega_i$, and $b=Z\omega$. The same termwise absolute-value argument as for fourteen functions gives

$$
\begin{aligned}
e^{\top}\mathsf J_{15}e
 &\le\sum_{i,j}|H_{ij}|\omega_i\omega_j\\
 &=b^{\top}\mathsf J_{15}b
  +2\sum_{H_{ij}<0}|H_{ij}|\omega_i\omega_j
 =:E_{\mathrm{abs}}<\frac{81113}{100000},\\
0.81112380&<b^{\top}\mathsf J_{15}b<0.81112382,\\
0.00000038345088&<E_{\mathrm{abs}}-b^{\top}\mathsf J_{15}b
 <0.00000038345089,\\
0.81112419&<E_{\mathrm{abs}}<0.81112420.
\end{aligned}
$$

The sum again counts ordered entries, and every finite decimal is an exact rational. Compute masses by the power-moment formula above, replacing degree sixty-two by seventy. The bound covers every measurable shared error, without asserting attainability.

### M.8.7.5.4 A later finite peak and all infinite cutoffs

For all $497$ integer cutoffs, inverse order and the complete finite Gram block through $A_{1024}$ give

$$
\begin{aligned}
\mathcal F_M(e)&<C_M:=\frac{81113}{100000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{97}{100}\\
 &\hspace{35mm}(15\le M\le511,\ e\in\mathcal C),\\
0.96859373&<C_{16}<0.96859374<\frac{97}{100}.
\end{aligned}
$$

The unique maximum sufficient budget occurs at $M=16$, after the first invertible cutoff $M=15$; checking only the first cutoff would miss it. Each budget can still be recomputed exactly using the inverse rank-one recurrence above. This asserts no monotonicity of actual errors.

At $M=512$ a positive kernel on the whole square becomes available again; inverse order then controls all later cutoffs. Finite rational calculations give

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{15}{8},&
E_{512}:=b^{\top}\mathsf J_{512}b&<\frac{747}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512},&
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{39}{25}\right)^2,&
\operatorname{tr}\mathcal D_0&<170,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{477}{100000}.
\end{aligned}
$$

Bernstein nonnegativity and Fubini give $e^{\top}\mathsf J_{512}e\le E_{512}$ for every $e\in\mathcal C$. The same trace bound for positive semidefinite matrices yields

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<170\cdot\frac{477}{100000}<\left(\frac{91}{100}\right)^2,\\
\lVert y_M\rVert&<\frac{39}{25}+\frac{91}{100}=\frac{247}{100},\\
\mathcal F_M(e)&<\frac{747}{1000}
 +\frac{1243}{125M}\left(\frac{247}{100}\right)^2\\
 &\le\frac{553914187}{640000000}<\frac{87}{100}<\frac{97}{100}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

Thus the complete quadratic is below $97/100$ for every integer $M\ge15$ and every $e\in\mathcal C$. Membership of the actual error gives the actual squared direction-error bound. No mixed term was discarded, and positivity was not assumed at infinitely many cutoffs.

Two exact algorithms checked all twenty-eight moments, seventy-one positive masses, both cutoff kernels, all $497$ finite budgets and the infinite-tail sandwich quantities. Power-basis integration, Gaussian inversion and rank-one updates form the first method. The second reconstructs kernel factors at sixteen rational nodes, integrates degree-at-most-$304$ polynomials in $x$ at three hundred and five rational Newton nodes with shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$, and reconstructs $Q_k$ and Bernstein basis functions at seventy-one nodes. Positive LDL decomposition separately checks solves with exactly zero residuals. These are two algorithms by the same worker, neither independent review nor Lean verification; the analytic integrals, measurable error set and variational comparison are supplied by the manual argument above.

This fixed fifteen-function certificate shows why controlling the integrated sign-change cost also requires checking complete budgets beyond the first cutoff. The fourteen- and fifteen-function midpoints are recomputed separately; sufficient bounds do not compare their actual errors. It does not prove vanishing error as the number of functions grows, Nyman density, zero simplicity or an independent RH proof; the derivation does not use the separate frozen classical RH theorem.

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

Retain $S_{15}$, $H_{15}^{\pm}$, $P_k$ and $R_k$, whose factor bounds were proved above, and add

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

The anchor still satisfies $q=\int_0^1Q(x)K(x)/S_{16}(x)\,dx$. Using the composite quadrature bounds, their continuous endpoints and $G^{\pm}$ proved above, redefine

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

All $496$ finite comparisons hold, with a unique largest sufficient budget at $M=16$. At these cutoffs $Z^{\top}d_M$ is entrywise nonnegative, so the absolute sum also equals $b^{\top}d_M$; retaining the general absolute-sum formula displays the cost of every sign change. The rank-one recurrence above exactly reproduces the finite budgets without asserting monotonicity of actual errors.

For the same midpoint and error set, the coarser variational budgets also satisfy

$$
\mathcal F_M(e)<\frac{8321}{10000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{249}{250}
 \quad(16\le M\le511,\ e\in\mathcal C).
$$

These budgets peak at $M=18$, in the exact rational interval $(0.99555624,0.99555625)$. The complete sandwich tightens the sufficient guarantee to $24/25$ for this same direction family. Neither budget peak asserts where the actual error is largest.

### M.8.7.6.4 One inverse sandwich covers the entire infinite tail

For the infinite tail, use the variational bound $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$ proved above. Positivity at one selected cutoff, followed by inverse order, controls every later cutoff. Finite rational computation gives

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

Here take $Tc=\sum_{k=1}^{18}c_k\rho_k$, $a_k=1/k$, with columns $e_k-e_1/k$ of $Z_0$, $2\le k\le18$; replace every upper index in the definitions of $v_j,A_M,A,\mathsf J_M,q,B$ at the start of this page by $18$. The same open-cell integrals and telescoping sums give convergence and $0\preceq A-A_N\preceq(B/N)I$. The first seventeen residue vectors are independent: coordinate eighteen first gives $\sum_jjc_j=0$, then descending from coordinate seventeen to two eliminates the coefficients. Thus $A_M$ is positive definite exactly for $M\ge18$. Normalization remains $a^{\top}c=1$, rather than unit Hilbert norm.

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
