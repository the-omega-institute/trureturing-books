# M.8.7 Integrated absolute-coefficient certificates for signed Nyman kernels {#sec-appm-nyman-k14-signed-kernel}

[The thirteen-function precision repair](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction) controls complete direction error by tightening the reciprocal enclosure. Adding the fourteenth function makes the shared kernel genuinely change sign at the first invertible cutoff. Geometrically, two local error directions can form an obtuse angle in the inverse Gram metric; a constant error sign need not maximize the energy. Integrating the mass of each nonnegative Bernstein basis function before taking absolute coefficient values retains the full cost of this sign change. The resulting certificate bounds squared direction error below $9991/10000<1$ for every integer $M\ge14$. Everything below is a **manual derivation, not formalized in Lean**.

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
