# M.8.7 Integrated absolute-coefficient certificates for signed Nyman kernels {#sec-appm-nyman-k14-signed-kernel}

[The thirteen-function precision repair](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction) controls complete direction error by tightening the reciprocal enclosure. Adding the fourteenth function makes the shared kernel genuinely change sign at the first invertible cutoff. Geometrically, two local error directions can form an obtuse angle in the inverse Gram metric; a constant error sign need not maximize the energy. Integrating the mass of each nonnegative Bernstein basis function before taking absolute coefficient values retains the full cost of this sign change. The resulting certificate bounds squared direction error below $9991/10000<1$ for every integer $M\ge14$. Everything below is a **manual derivation, not formalized in Lean**. The fifteen-function extension recomputes the midpoint and explains why budgets beyond the first cutoff must also be checked. The sixteen- to nineteen-function positive kernels, precision obstructions and complete inverse sandwiches are developed in the [positive-kernel study](appendix-m-nyman-positive-kernel-certificates.md); this page retains the fourteen- and fifteen-function signed-kernel proofs and compares the twenty-one-function complete endpoint obstruction and cubic reciprocal repair with the twenty-two-function obstruction and cubic repair, the twenty-three-function endpoint obstruction and repair, and complete error control with twenty-four functions and the twenty-five-function two-endpoint minimax obstruction, within the integrated signed-cost discussion.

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

### M.8.7.3.1 Twenty-one functions: a valid reciprocal and forty new moments {#sec-appm-nyman-k21-signed-obstruction}

Integrating the cost of negative coefficients can control anchor energy, but cannot replace complete direction-error control. Twenty-one functions separate the two explicitly: anchor energy is below $0.95069069$ throughout the error box, yet one allowed shared endpoint has complete squared direction error above $1.04077808$. All objects in the following three subsections are redefined in the twenty-one-function space; they do not overwrite the fourteen- or fifteen-function objects or change the midpoint and certificate of the [cubic twenty-function reciprocal repair](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k20-cubic-certificate). This remains a **manual derivation, not formalized in Lean**.

Redefine $T,Z_0,v_j,A_M,A,q,\mathsf J_M,B$ by the cell formulas of M.8.7.1 with $2\le k\le21$. Take $Tc=\sum_{k=1}^{21}c_k\rho_k$, $a_k=1/k$, and columns $e_k-e_1/k$ in $Z_0$; $a^{\top}c=1$ is affine normalization, not unit Hilbert norm. Here $B=23701753159393063/1548353599752960$ and $0\preceq A-A_N\preceq(B/N)I$.

The tail bound again follows from bounded residues and telescoping. The same descending elimination proves independence of the first twenty residue vectors: coordinate twenty-one gives $\sum_{j=1}^{20}jc_j=0$, while the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from $k=20$ to $2$ eliminates $c_{20},\ldots,c_2$, then gives $c_1=0$. Thus $A_M$ is positive definite exactly for $M\ge21$, and $A$ is positive definite too.

Retain the precise definitions of $P_k,R_k,K,G^{\pm}$ above, and let $\widetilde H_{20}^{\pm}$ be the reciprocal products explicitly specified in the cubic twenty-function repair. The new factor, denominator and residue polynomials are

$$
\begin{aligned}
\Phi_{21}&=1-x+x^3-x^4+x^6-x^8+x^9-x^{11}+x^{12},\\
(1+x+x^2)\Phi_{21}&=1+x^7+x^{14},&
S_{21}&=S_{20}\Phi_{21}=\prod_{d=2}^{21}\Phi_d,\\
Q_k&=R_kS_{21}/P_k\quad(2\le k\le21),&
\deg S_{21}&=139,&\deg Q_k&=138,\\
S_{21}(0)&=1,&S_{21}(1)&=232792560=\operatorname{lcm}(1,\ldots,21).
\end{aligned}
$$

Each $P_k$ divides $S_{21}$, and $S_{21}$ divides $P_{232792560}$; all cyclotomic factors are positive on $[0,1]$, so $Q_k>0$. The period agrees with twenty functions, but its integrated midpoint cannot be inherited. The exact degree-twelve Bernstein coefficients of $\Phi_{21}$ are

$$
\left(1,\frac{11}{12},\frac56,\frac{83}{110},\frac{338}{495},
\frac{245}{396},\frac{173}{308},\frac{203}{396},\frac{47}{99},
\frac5{11},\frac{31}{66},\frac12,1\right).
$$

Nonnegative basis functions summing to one give $5/11\le\Phi_{21}\le1$. The lower bound $1/2$ cannot be copied: $\Phi_{21}(3/4)=8352709/16777216<1/2$. The corresponding valid reciprocal bounds are

$$
\begin{aligned}
z&=1-\Phi_{21}\in[0,6/11],&h_{21}^-&=1+z,&
h_{21}^+&=1+z+\tfrac{11}{5}z^2,\\
\Phi_{21}h_{21}^-&=1-z^2,&
\Phi_{21}h_{21}^+-1&=z^2(\tfrac65-\tfrac{11}{5}z)\ge0,\\
H_{21}^{\pm}&=\widetilde H_{20}^{\pm}h_{21}^{\pm},&
H_{21}^-&\le1/S_{21}\le H_{21}^+.
\end{aligned}
$$

Replacing $11/5$ by $2$ would give upper residual $z^2(1-2z)$, strictly negative at $x=3/4$. All earlier factor choices remain precise, including the order-thirty-one reciprocals for $P_{17},P_{19}$ and the cubic reciprocal for $\Phi_{20}$. The degrees of $H_{21}^-,H_{21}^+$ are $1267,1406$.

The residue generating identity and nonnegative integration still give $q=\int_0^1Q(x)K(x)/S_{21}(x)\,dx$. Substitute $H^{\pm}=H_{21}^{\pm}$ and the new $Q$ into the composite quadrature formulas of M.8.7.2 to recompute $L,U,D,m,\widehat q,b$, without inheriting an earlier midpoint.

Here $L\le K(t^4)/S_{21}(t^4)\le U$ and $D\ge0$. The two quadrature polynomials outside $H$ have degrees $12,15$; both $D,m$ have degree $5639$, and all forty moment integrands have degree at most $6194$. Integrate monomials exactly, retaining the full Jacobian $4t^3$. All nineteen earlier midpoint coordinates differ from the cubic twenty-function midpoint, with one new coordinate added. No nesting of error sets or comparison of actual errors across dimensions is asserted.

### M.8.7.3.2 Pointwise sign change and subunit anchor control over the whole error box

Use the Bernstein basis of degree $d=138$; the same formulas will be reused at other degrees:

$$
\begin{aligned}
\beta_i(x)&=\binom di x^i(1-x)^{d-i}\quad(0\le i\le d),&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,&b&=Z\omega,\\
\mathcal C_{21}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{21}&=\{Z\eta:|\eta_i|\le\omega_i\},&
\mathcal C_{21}&\subseteq\mathcal B_{21},&\pm b&\in\mathcal C_{21}.
\end{aligned}
$$

Continuity, $D(0)>0$ and interior positivity of each basis function prove strict positivity of all $139$ masses. Coordinatewise integration proves the inclusion; constants $\xi=\pm1$ supply the endpoints. The actual error satisfies $q-\widehat q\in\mathcal C_{21}$: where $D>0$, take $\xi=(K(t^4)/S_{21}(t^4)-m)/D$, and zero where $D=0$, where the numerator also vanishes.

The coefficient matrix $\mathsf H=Z^{\top}\mathsf J_{21}Z$ has $19321$ entries, exactly $32$ of them negative, with the minimum at a corner. Negative coefficients generally do not prove a continuous kernel changes sign, but the Bernstein vertex identities here give

$$
\begin{aligned}
\Gamma_{21}(x,y)&=Q(x)^{\top}\mathsf J_{21}Q(y),\\
\Gamma_{21}(0,1)&=\mathsf H_{0,138}=\mathsf H_{138,0}=-3499524,\\
\Gamma_{21}(1/1024,1023/1024)&<0,&\Gamma_{21}(x,x)&>0\quad(0\le x\le1).
\end{aligned}
$$

The continuous kernel therefore has a negative value strictly inside the square and is strictly positive on the diagonal. This two-variable Gram kernel $\Gamma_{21}$ is distinct from the quadrature kernel $K$. It remains positive semidefinite in the Gram sense: for any finite nodes $x_i$ and real weights $c_i$, the quadratic sum equals $(\sum_i c_iQ(x_i))^{\top}\mathsf J_{21}(\sum_i c_iQ(x_i))\ge0$. Pointwise nonnegativity is the property lost.

The corner has a short proof independent of reciprocal precision. Let $V$ have rows $v_j$, $1\le j\le20$, and $W=\operatorname{diag}(1/[j(j+1)])$. From $A_{21}=V^{\top}WV$, $Q(0)=v_1$ and $Q_k(1)=232792560(k-1)/(2k)$, the exact solve $V^{\top}\gamma=Q(1)$ gives $\gamma_1=-1749762$, with zero residual. Hence $Q(0)^{\top}\mathsf J_{21}Q(1)=e_1^{\top}W^{-1}\gamma=2\gamma_1=-3499524$. Neither increasing reciprocal precision nor elevating the Bernstein degree can make this fixed kernel pointwise nonnegative. A later improvement must still control signs or change an explicitly specified object such as the Gram cutoff.

Retain the entire negative-coefficient cost, summing ordered entries:

$$
\begin{aligned}
E&=b^{\top}\mathsf J_{21}b,&
N_-&=\sum_{\mathsf H_{ij}<0}(-\mathsf H_{ij})\omega_i\omega_j,\\
e^{\top}\mathsf J_{21}e
 &\le\sum_{i,j}|\mathsf H_{ij}|\omega_i\omega_j=E+2N_-
 \quad(e\in\mathcal B_{21}),\\
0.95069048&<E<0.95069049,\\
0.95069068&<E+2N_-<0.95069069<1.
\end{aligned}
$$

The inequality uses $|\eta_i|\le\omega_i$ term by term; negative entries contribute twice their weighted magnitude. This is a sufficient bound over the entire box, with no claim of attainment or a maximizing anchor-energy endpoint. Every finite decimal denotes an exact rational.

### M.8.7.3.3 A complete endpoint obstruction and a twenty-coordinate variational witness

Define the complete squared error at this midpoint:

$$
\begin{aligned}
y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,&
w_*&=T(e_1-Z_0A^{-1}q),\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Completing the square makes $w_*$ the unique minimum-norm direction in this fixed affine space. Only substitution of the actual error identifies the comparison direction with $w_*$ in the last line; other $e$ compare against $T(e_1-Z_0A^{-1}(\widehat q+e))$.

Take $N=4096$, $A_+=A_N+(B/N)I$, $y=\mathsf J_{21}\widehat q$ and $u_\sigma=\widehat q+\sigma b$. The tail bound and inverse order give $A_N\preceq A\preceq A_+$ and $A_+^{-1}\preceq A^{-1}\preceq\mathsf J_N$. Expand the complete quadratic before applying the sandwich:

$$
\begin{aligned}
\lambda_\sigma&=y^{\top}A_Ny-2y^{\top}u_\sigma+u_\sigma^{\top}A_+^{-1}u_\sigma,\\
\upsilon_\sigma&=y^{\top}A_+y-2y^{\top}u_\sigma+u_\sigma^{\top}\mathsf J_Nu_\sigma,\\
\lambda_\sigma&\le\mathcal F_{21}(\sigma b)\le\upsilon_\sigma.
\end{aligned}
$$

Both sides retain the identical mixed term $-2y^{\top}u_\sigma$. Exact rational comparisons give the outward intervals below. They enclose the lower and upper bounds separately, without measuring the actual analytic error.

| $\sigma$ | Interval for $\lambda_\sigma$ | Interval for $\upsilon_\sigma$ |
| --- | --- | --- |
| $-1$ | $(1.04077808,1.04077809)$ | $(1.07100561,1.07100562)$ |
| $+1$ | $(0.77498612,0.77498613)$ | $(0.84802618,0.84802619)$ |

Thus $-b\in\mathcal C_{21}$ and $\mathcal F_{21}(-b)>1.04077808>26/25>1$. The assertion that every integer $M\ge21$ and every $e\in\mathcal C_{21}$ satisfy $\mathcal F_M(e)<1$ is false, as is the assertion over the larger $\mathcal B_{21}$. This endpoint already belongs to the measurable shared-error set, so box enlargement does not cause the obstruction. Deepening the Gram sandwich while fixing the midpoint and endpoint cannot repair a complete infinite-Gram error already strictly above one.

The same obstruction has a shallower vector certificate. Positivity gives $u^{\top}A^{-1}u\ge2u^{\top}s-s^{\top}As$, whose difference is exactly $(s-A^{-1}u)^{\top}A(s-A^{-1}u)$. Thus, for $u=\widehat q-b$ and any real vector $s$,

$$
\mathcal F_{21}(-b)\ge
y^{\top}A_Ny-2y^{\top}u+2u^{\top}s-s^{\top}(A_N+(B/N)I)s.
$$

Choose $s$ to be $1/1000$ times

$$
(-5,-11,-13,-10,-6,-22,6,0,-14,9,28,25,31,37,33,37,44,52,81,132)^{\top}.
$$

At $N=1024$, the right side lies strictly in $(1.03905970,1.03905971)$, already excluding a uniform subunit bound without a deep-cutoff inverse-order certificate. At $N=4096$ it lies in $(1.04077763,1.04077764)$. The vector was obtained by rounding $A_+^{-1}u$; the rounding loss is a nonnegative quadratic, included rather than dropped. Both certificates use the same midpoint, endpoint and complete infinite-Gram quadratic.

Two exact algorithms checked all forty moments, one hundred thirty-nine power moments, one hundred thirty-nine positive masses, all nineteen thousand three hundred twenty-one kernel coefficients and both complete endpoint sandwiches. The first uses power-basis integration, native rational Gram sums and matrix inversion. The second recursively reconstructs cyclotomic factors, rebuilds reciprocals by binomial expansion, reconstructs quadrature factors and Bernstein polynomials at rational interpolation nodes, and uses shifted moments, common-denominator integer Gram sums and fraction-free positive LDL solves. Every Bareiss division is exact, every pivot positive and every solve residual zero. The signed correction and shallower vector witness are separately replayed. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; the analytic identities, measurable membership and matrix inequalities are supplied by the manual proof above.

What fails is uniform complete-error control for the specified enclosure. The synthetic endpoint is not the actual analytic error. No lower bound on actual error, maximizing error or optimal precision is identified; nor is growing-dimensional Nyman density, zero simplicity or an independent RH proof established. The derivation does not use the separate frozen classical RH theorem.

### M.8.7.3.4 Cubic reciprocal repair: retain kernel signs and cover every cutoff {#sec-appm-nyman-k21-cubic-certificate}

The obstruction depends on the enclosure and its midpoint, whereas the kernel sign change is independent of reciprocal precision. Replace only the first-order reciprocal enclosure for $\Phi_{21}$ by its cubic version, retaining cubic $\Phi_{20}$ and every native Gram object. After reintegration, the complete squared direction error throughout the new Bernstein error box is below $98869819/100000000<99/100$ for every integer $M\ge21$. This remains a **manual derivation, not formalized in Lean**; the preceding midpoint, endpoint and obstruction are preserved.

Retain $z=1-\Phi_{21}$. The preceding Bernstein coefficients give strict bounds $0<z<6/11$ in the open interval: every basis function is positive there, and the coefficients are not all equal to either endpoint value. Set

$$
\begin{aligned}
h_{21,3}^-&=1+z+z^2+z^3,&
h_{21,3}^+&=h_{21,3}^-+\tfrac{11}{5}z^4,\\
\Phi_{21}h_{21,3}^-&=1-z^4,&
\Phi_{21}h_{21,3}^+-1&=z^4(\tfrac65-\tfrac{11}{5}z)\ge0,\\
h_{21,3}^--h_{21}^-&=z^2(1+z),&
h_{21}^+-h_{21,3}^+&=z^2(1+z)(\tfrac65-\tfrac{11}{5}z),\\
H_{21,3}^{\pm}&=\widetilde H_{20}^{\pm}h_{21,3}^{\pm},&
H_{21,3}^-&\le1/S_{21}\le H_{21,3}^+.
\end{aligned}
$$

Both differences are strictly positive on $(0,1)$, so the new products strictly tighten the old enclosure. The coefficient must remain $11/5$, rather than copying $2$ from $\Phi_{20}$; the new product degrees are $1291,1430$. Within this subsection only, $L,U,D,m,\widehat q,b,\omega,\mathcal C_{21},\mathcal B_{21},y_M,r_M,\mathcal F_M$ below denote objects redefined from this cubic enclosure; $A_M,A,\mathsf J_M,B,Q,Z,q,w_*$ remain unchanged.

Both $D,m$ have degree $5735$, and the forty component moment integrands have degree at most $6290$. Retain the Jacobian $4t^3$ and integrate every monomial exactly. All twenty midpoint coordinates change, and every integrated component interval is strictly nested in its predecessor; strict nesting alone would not prove center movement, which is checked separately by exact arithmetic. Continuity, $D(0)>0$ and interior positivity of the basis functions prove strict positivity of all $139$ masses.

The same measurable ratio, set to zero where $D=0$, proves $q-\widehat q\in\mathcal C_{21}\subseteq\mathcal B_{21}$ and $\pm b\in\mathcal C_{21}$. For any positive definite matrix $J$, put $H(J)=Z^{\top}JZ$; termwise bounds give $e^{\top}Je\le W(J)$ for $e\in\mathcal B_{21}$, where

$$
W(J)=\sum_{i,j}|H(J)_{ij}|\omega_i\omega_j
 =b^{\top}Jb+2\sum_{H(J)_{ij}<0}(-H(J)_{ij})\omega_i\omega_j.
$$

The first cutoff still has $32$ negative coefficients and minimum $Q(0)^{\top}\mathsf J_{21}Q(1)=-3499524$. The new width is strictly smaller throughout the open interval, so every new mass strictly decreases. For fixed $J$, $W_{\mathrm{new}}(J)<W_{\mathrm{old}}(J)$, since its summation coefficients are nonnegative and at least one is positive. This does not imply monotonicity of complete error: the midpoint and mixed terms also change. Exact arithmetic gives

$$
W(\mathsf J_{21})<\frac{17764737}{20000000},\qquad
W(\mathsf J_{8192})<\frac{2109989}{2500000},\qquad
W(\mathsf J_{512})<\frac{42259479}{50000000}.
$$

Every coefficient of the latter two kernels exceeds $47/25$, a computed fact that cannot be inferred from Gram positivity. The proof still uses $W$, valid for signed kernels, without claiming attainment of the absolute-coefficient bound.

For the finite range take $N=8192$ and $d_M=y_M-y_N$. Expand the complete quadratic before using $A\preceq A_N+(B/N)I$ and $A^{-1}\preceq\mathsf J_N$. The mixed term is exactly $-2d_M^{\top}e$, so

$$
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_N)+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2
 +2\sum_i\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<\frac{98869819}{100000000}
 \quad(21\le M\le511,\ e\in\mathcal B_{21}).
\end{aligned}
$$

Check all $491$ rational budgets individually. After rounding only $W(\mathsf J_N)$ upward to the displayed rational bound, the unique largest budget occurs at $M=21$ and lies strictly in $(0.98869818,0.98869819)$. This neither identifies a maximum actual error nor omits a mixed term.

For the infinite range first use this page's variational inequality and inverse order; neither requires entrywise monotonicity of kernel coefficients:

$\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M\le W(\mathsf J_{512})+(B/M)\lVert y_M\rVert^2$ for $M\ge512$ and $e\in\mathcal B_{21}$.

To control the norm uniformly, center the entire inverse-matrix interval. Put

$$
\begin{aligned}
L_0&=(A_{16384}+(B/16384)I)^{-1},&
\mathcal D_0&=\mathsf J_{512}-L_0,\\
\Delta_M&=\mathsf J_{512}-\mathsf J_M,&
0&\preceq\Delta_M\preceq\mathcal D_0,\\
R_0&=\max_i\sum_j|\mathcal D_{0,ij}|,&
\mathcal D_0&\preceq R_0I,\\
y_c&=\mathsf J_{512}\widehat q-\tfrac12\mathcal D_0\widehat q,&
\lVert y_M-y_c\rVert^2&\le\tfrac{R_0}{4}
 \widehat q^{\top}\mathcal D_0\widehat q.
\end{aligned}
$$

Strict inverse order makes $\mathcal D_0$ positive definite. Set $C_0=\mathcal D_0^{-1/2}\Delta_M\mathcal D_0^{-1/2}$; then $0\preceq C_0\preceq I$, hence $(C_0-I/2)^2\preceq I/4$. Apply this to $\mathcal D_0^{1/2}\widehat q$, then use $\mathcal D_0\preceq R_0I$ to obtain the final line. No commutation of $\Delta_M$ and $\mathcal D_0$ is assumed.

Exact outward comparisons give

$$
\begin{aligned}
B&<\frac{7653857}{500000},&R_0&<298,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{470317}{100000000},\\
\lVert y_c\rVert&<\frac{1731}{1000},&
\sqrt{298\cdot\frac{470317}{100000000}}&<\frac{11839}{10000},\\
\lVert y_M\rVert&<\frac{1731}{1000}+\frac{11839}{20000}
 =\frac{46459}{20000}\quad(M\ge512).
\end{aligned}
$$

Using this uniform norm directly from $512$ gives only the sufficient upper bound $103067793999642617/102400000000000000\in(1.00652142,1.00652143)$. This is slack in the estimate, not an endpoint counterexample. Keep the same inverse interval anchored at $512$ and cover the short transition separately:

$$
\mathcal F_M(e)\le W(\mathsf J_{512})+(B/M)\lVert\mathsf J_M\widehat q\rVert^2.
$$

The transition uses $64$ direct Gram solves, rounding only the anchor upward to $42259479/50000000$. The tail substitutes the uniform norm $46459/20000$ into the same formula; no new midpoint or inverse interval is needed. Together with the $491$ initial budgets:

| Cutoffs | Strict upper bound | Method |
| --- | --- | --- |
| $512\le M\le575$ | $0.94182110$ | $64$ exact budgets |
| $M\ge576$ | $113886220623642617/115200000000000000<0.98859567<98869819/100000000$ | Uniform norm |

Thus $491+64=555$ finite comparisons and the infinite tail cover every integer $M\ge21$. Actual-error membership gives the same strict bound on actual squared direction error.

Two exact algorithms checked all forty moments, one hundred thirty-nine power moments and positive masses, all $19321$ first-cutoff kernel coefficients, the complete kernels at $512$ and $8192$, all $555$ finite budgets and the centered tail inputs. Power-basis integration, native rational Gram sums, inversion and rank-one inverse updates agree with cyclotomic recursion, binomial reciprocal sums, interpolation and shifted moments, common-denominator Gram sums and fresh fraction-free positive LDL solves at every cutoff. Every Bareiss division is exact, every pivot positive and every solve residual zero. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; the analytic identities, measurable membership and matrix inequalities are supplied by the manual proof above.

This certificate in a fixed twenty-one-function affine space supplies no growing-dimensional density limit and makes no comparison between the actual errors of the two midpoints. The earlier first-order enclosure retains its endpoint obstruction; the cubic repair obtains complete error control by redefining the enclosure and midpoint, without removing the first-cutoff kernel sign change.

### M.8.7.3.5 Adding functions: recompute moments before comparing errors {#sec-appm-nyman-k22-signed-obstruction}

Control of every cutoff in one fixed dimension need not survive adding a function. The following comparison preserves two distinct constructions: $S_{22}$ uses cubic $\Phi_{20},\Phi_{21}$ and first-order $\Phi_{22}$ reciprocals; $S_{23}$ instead retains all three cubic choices, including the [cubic $\Phi_{22}$ repair](#sec-appm-nyman-k22-cubic-certificate), and adjoins an order-thirty-one $P_{23}$ reciprocal. Both new error boxes have subunit anchor energy, yet each contains a shared endpoint with complete error above one. The twenty-five-function extension of the later twenty-four-function certificate gives a stronger two-endpoint obstruction: the same enclosure defeats every candidate. Everything remains a **manual derivation, not formalized in Lean**; each enclosure keeps its own midpoint and proof.

For each $n\in\{22,23,25\}$ separately, take $Tc=\sum_{k=1}^n c_k\rho_k$, $a_k=1/k$, and columns $e_k-e_1/k$ in $Z_0$. Redefine the twenty-one-function residue, Gram, tail and anchor formulas with $2\le k\le n$. The affine constraint $a^{\top}c=1$ is not unit Hilbert norm. Bounded residues and telescoping again give $0\preceq A-A_N\preceq(B/N)I$. In a relation among the first $n-1$ residue rows, coordinate $n$ gives $\sum_jjc_j=0$; the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from $k=n-1$ to $2$ eliminates $c_{n-1},\ldots,c_2$, then $c_1$. Thus $A_M$ is positive definite exactly for $M\ge n$, and $A$ is positive definite.

Retain $P_k,R_k,K,G^{\pm}$. Since $(1+x)\Phi_{22}=1+x^{11}$, the inequalities $1+x\le2$ and $x^{11}\le x$ give $1/2\le\Phi_{22}\le1$. Therefore

$$
\begin{aligned}
\Phi_{22}&=\sum_{r=0}^{10}(-x)^r,&z&=1-\Phi_{22}\in[0,1/2],\\
h_{22}^-&=1+z,&h_{22}^+&=1+z+2z^2,\\
\Phi_{22}h_{22}^-&=1-z^2,&\Phi_{22}h_{22}^+-1&=z^2(1-2z)\ge0,\\
S_{22}&=S_{21}\Phi_{22},&H_{22}^{\pm}&=H_{21,3}^{\pm}h_{22}^{\pm}.
\end{aligned}
$$

For the other construction, $\Phi_{23}=P_{23}$. Put $z_{23}=1-P_{23}/23\in[0,22/23]$ and use the geometric-remainder identity:

$$
\begin{aligned}
h_{23}^-&=\frac1{23}\sum_{r=0}^{31}z_{23}^r,&h_{23}^+&=h_{23}^-+z_{23}^{32},\\
P_{23}h_{23}^-&=1-z_{23}^{32},&P_{23}h_{23}^+-1&=(P_{23}-1)z_{23}^{32}\ge0,\\
S_{23}&=S_{22}P_{23},&H_{23}^{\pm}&=H_{22,3}^{\pm}h_{23}^{\pm},\\
S_n&=\prod_{d=2}^n\Phi_d,&Q_k&=R_kS_n/P_k\quad(2\le k\le n).
\end{aligned}
$$

For twenty-five functions retain $H_{24}^{\pm}$ from M.8.7.3.8, including cubic $\Phi_{20},\Phi_{21},\Phi_{22}$ and order-sixty-three $P_{23}$, and adjoin

$$
\begin{aligned}
\Phi_{25}&=1+x^5+x^{10}+x^{15}+x^{20},&z_{25}&=1-\Phi_{25}/5\in[0,4/5],\\
h_{25}^-&=(1+z_{25})/5,&h_{25}^+&=h_{25}^-+z_{25}^2,\\
\Phi_{25}h_{25}^-&=1-z_{25}^2,&\Phi_{25}h_{25}^+-1&=(\Phi_{25}-1)z_{25}^2\ge0,\\
S_{25}&=S_{24}\Phi_{25},&H_{25}^{\pm}&=H_{24}^{\pm}h_{25}^{\pm}.
\end{aligned}
$$

The residuals follow from $1\le\Phi_{25}\le5$; neither first-order $H_{22}$ nor the order-thirty-one $P_{23}$ enclosure is imported into this construction.

All reciprocal factors are nonnegative, so $H_n^-\le1/S_n\le H_n^+$. Every $P_k$ divides $S_n$, and $Q_k>0$ on $[0,1]$. Retain the $\Phi_{21}$ coefficient $11/5$, the cubic $\Phi_{20}$ pair and the order-thirty-one $P_{17},P_{19}$ pairs. The $S_{23}$ construction also retains cubic $\Phi_{21},\Phi_{22}$; it does not inherit the first-order $H_{22}$ above. The period $\mathcal L=S_n(1)=\operatorname{lcm}(1,\ldots,n)$ and polynomial degrees are:

| $n$ | $\mathcal L$ | $\deg S_n$ | $\deg Q_k$ | $(\deg H_n^-,\deg H_n^+)$ |
| --- | --- | --- | --- | --- |
| $22$ | $232792560$ | $149$ | $148$ | $(1301,1450)$ |
| $23$ | $5354228880$ | $171$ | $170$ | $(2003,2174)$ |
| $25$ | $26771144400$ | $199$ | $198$ | $(2735,2934)$ |

The residue generating identity gives $q=\int_0^1Q(x)K(x)/S_n(x)\,dx$. For each row separately, use the preceding quadrature formulas with $H_n^{\pm}$ to redefine $L,U,D,m,\widehat q,b$, always retaining the full Jacobian $4t^3$. Both $D,m$ have degree $5815$ for $n=22$ and $8711$ for $n=23$; the $42$ and $44$ component moment integrands have degrees at most $6410$ and $9394$, respectively. Integrate every monomial exactly. All $20$ midpoint coordinates from the cubic twenty-one-function construction change on passing to the first-order twenty-two-function construction; all $21$ coordinates from the cubic twenty-two-function construction change on passing to twenty-three functions, with one new coordinate in each case. No nesting of error sets or ordering of actual errors across dimensions is asserted.

For twenty-five functions the period increases by a factor $5$ from twenty-four functions; every Gram and moment input is recomputed. Both $D,m$ have degree $11751$ and all $48$ component moment integrands have degree at most $12546$; exact monomial integration changes all $23$ preceding midpoint coordinates and adds one. No old matrix, midpoint or ordering across dimensions is inherited.

For each row take $d=\deg Q_k$, replace subscript $21$ by $n$ in M.8.7.3.2 and recompute $\beta,Z,\omega,\mathcal C_n,\mathcal B_n$. Again $b=Z\omega$, $q-\widehat q\in\mathcal C_n\subseteq\mathcal B_n$ and $\pm b\in\mathcal C_n$.

Continuity, $D(0)>0$ and interior positivity of the basis prove strict positivity of all $149$, $171$ or $199$ masses; twenty-five functions have $D(0)=1/16$. Coordinatewise integration proves box inclusion; constant $\xi=\pm1$ gives the endpoints. Actual-error membership uses the measurable ratio $(K(t^4)/S_n(t^4)-m)/D$, set to zero where $D=0$, where its numerator also vanishes.

### M.8.7.3.6 Finite Moebius inversion reads off the negative corner

For each construction put $\mathsf H=Z^{\top}\mathsf J_nZ$ and $\Gamma_n(x,y)=Q(x)^{\top}\mathsf J_nQ(y)$. Exact evaluation gives:

| $n$ | Ordered coefficients | Negative coefficients | Minimum $\Gamma_n(0,1)=\mathsf H_{0,d}$ |
| --- | --- | --- | --- |
| $22$ | $22201$ | $94$ | $-14751528$ |
| $23$ | $29241$ | $28$ | $-111333156$ |
| $25$ | $39601$ | $42$ | $-605071500$ |

In all three dimensions $\Gamma_n(1/1024,1023/1024)<0$ and $\Gamma_n(x,x)>0$ for $0\le x\le1$. Continuity gives an interior sign change, while every finite Gram quadratic remains nonnegative because $\mathsf J_n$ is positive definite. Pointwise nonnegativity is the property lost.

The corner has a proof independent of quadrature precision. Give $V$ the rows $v_1,\ldots,v_{n-1}$ and set $W=\operatorname{diag}(1/[j(j+1)])$. The solve $V^{\top}\gamma=Q(1)$, together with $A_n=V^{\top}WV$ and $Q(0)=v_1$, gives $\Gamma_n(0,1)=2\gamma_1$. Multiply residue coordinate $k$ by $k$ and use coordinate $n$ to eliminate $\sum_jj\gamma_j$. With $C_k=\sum_{j=k}^{n-1}\gamma_j$ and $C_n=0$, finite divisor Moebius inversion gives

$$
\begin{aligned}
G(k)&:=\sum_{j=1}^{n-1}\lfloor j/k\rfloor\gamma_j
 =\frac{\mathcal L}{2}(n/k-1)
 =\sum_{r\le\lfloor(n-1)/k\rfloor}C_{rk}\quad(1\le k<n),\\
C_k&=\frac{\mathcal L}{2}
 \sum_{r\le\lfloor(n-1)/k\rfloor}\mu(r)\left(\frac n{kr}-1\right),&
\gamma_j&=C_j-C_{j+1}.
\end{aligned}
$$

At $k=1$ the first line is the coordinate-$n$ identity itself. All original residue-coordinate residuals are zero, without polynomial quadrature or a matrix inverse:

| $n$ | $C_1$ | $C_2$ | $\gamma_1$ |
| --- | --- | --- | --- |
| $22$ | $224862528$ | $232238292$ | $-7375764$ |
| $23$ | $5285234676$ | $5340901254$ | $-55666578$ |
| $25$ | $26396175900$ | $26698711650$ | $-302535750$ |

Refining reciprocal precision cannot change any of these fixed kernels' negative corners. For $e=Z\eta\in\mathcal B_n$, take absolute values termwise and retain every ordered negative entry:

$$
\begin{aligned}
E&=b^{\top}\mathsf J_nb,&
W_{\mathrm{abs}}&=E+2\sum_{\mathsf H_{ij}<0}(-\mathsf H_{ij})\omega_i\omega_j
 =\sum_{i,j}|\mathsf H_{ij}|\omega_i\omega_j,\\
e^{\top}\mathsf J_ne&\le W_{\mathrm{abs}}.
\end{aligned}
$$

| $n$ | Interval for $E$ | Interval for $W_{\mathrm{abs}}-E$ | Interval for $W_{\mathrm{abs}}$ |
| --- | --- | --- | --- |
| $22$ | $(0.95212673,0.95212674)$ | $(0.00000184,0.00000185)$ | $(0.95212857,0.95212858)$ |
| $23$ | $(0.95471533,0.95471534)$ | $(0.00000007,0.00000008)$ | $(0.95471540,0.95471541)$ |
| $25$ | $(1.09443820,1.09443821)$ | $(0.00000014,0.00000015)$ | $(1.09443834,1.09443835)$ |

Every finite decimal denotes an exact rational. These sufficient anchor bounds cover entire boxes, assert no attainment, and do not yet control complete direction error.

### M.8.7.3.7 Complete error exceeds one: inverse sandwiches and a short vector certify the same obstruction

For each new midpoint, redefine $y_M,r_M,w_*,\mathcal F_M$ by the completed-square formulas in M.8.7.3.3, now in $n-1$ coordinates. Thus $w_*$ is the unique minimum-norm direction in this fixed affine space and $\lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q)$. Other $e$ compare against the synthetic direction $T(e_1-Z_0A^{-1}(\widehat q+e))$.

Take $N=4096$, $A_+=A_N+(B/N)I$, $y=\mathsf J_n\widehat q$ and $u_\sigma=\widehat q+\sigma b$. Define $\lambda_\sigma,\upsilon_\sigma$ by the complete inverse-sandwich formulas of M.8.7.3.3 with $n$ replacing $21$, giving $\lambda_\sigma\le\mathcal F_n(\sigma b)\le\upsilon_\sigma$. The proof still expands the complete quadratic before applying $A_N\preceq A\preceq A_+$ and inverse order; both bounds retain the identical mixed term $-2y^{\top}u_\sigma$.

| $n$ | $\sigma$ | Interval for $\lambda_\sigma$ | Interval for $\upsilon_\sigma$ |
| --- | --- | --- | --- |
| $22$ | $-1$ | $(1.03454144,1.03454145)$ | $(1.06109192,1.06109193)$ |
| $22$ | $+1$ | $(0.77857390,0.77857391)$ | $(0.85079336,0.85079337)$ |
| $23$ | $-1$ | $(1.03537381,1.03537382)$ | $(1.06614733,1.06614734)$ |
| $23$ | $+1$ | $(0.78534093,0.78534094)$ | $(0.86375306,0.86375307)$ |
| $25$ | $-1$ | $(1.18327709,1.18327710)$ | $(1.22602823,1.22602824)$ |
| $25$ | $+1$ | $(0.90300466,0.90300467)$ | $(0.99879450,0.99879451)$ |

For each row, $-b\in\mathcal C_n$ and $\mathcal F_n(-b)>31/30>1$. This refutes subunit complete error for every integer $M\ge n$ and every $e\in\mathcal C_n$, and the corresponding box claim. Box enlargement does not cause the obstruction; deeper Gram sandwiches cannot repair a strict lower bound with the midpoint and error set fixed.

A shorter arithmetic consumer uses $u=\widehat q-b$ and a rational vector $s$. Completing a positive square gives $u^{\top}A^{-1}u\ge2u^{\top}s-s^{\top}As$. The tail bound then gives

$$
\mathcal F_n(-b)\ge
y^{\top}A_Ny-2(y-s)^{\top}u-s^{\top}A_Ns-(B/N)\lVert s\rVert^2.
$$

Use the following vectors separately, in coordinates $k=2,\ldots,n$:

$$
\begin{aligned}
s_{22}&=\tfrac1{1000}(-6,-10,-10,-10,-4,-20,3,2,-1,-19,28,\\
 &\hspace{18mm}25,32,32,33,35,38,43,56,78,131)^{\top},\\
s_{23}&=\tfrac1{1000}(-7,-11,-8,-11,-3,-16,-2,4,4,-15,16,\\
 &\hspace{18mm}24,32,30,34,34,37,39,48,59,80,123)^{\top},\\
s_{25}&=\tfrac1{1000}(-5,-9,-4,-17,-4,-11,-17,-1,3,-5,-12,5,\\
 &\hspace{18mm}21,24,25,22,28,27,33,36,41,49,74,108)^{\top}.
\end{aligned}
$$

| $n$ | Lower-bound interval at $N=256$ | At $N=1024$ |
| --- | --- | --- |
| $22$ | $(1.02633467,1.02633468)$ | $(1.03289714,1.03289715)$ |
| $23$ | $(1.02704449,1.02704450)$ | $(1.03370772,1.03370773)$ |
| $25$ | $(1.17382204,1.17382205)$ | $(1.18135633,1.18135634)$ |

Already $255$ residue rows give a lower bound above $41/40>1$ in all three dimensions. Direct summation of squared residue pairings reproduces the $n=22$, $N=1024$ bound and both displayed $n=23$ bounds. These evaluations use no deep Gram inverse: the first-cutoff solve satisfies $A_ny=\widehat q$ exactly. At $N=4096$, the loss from rounding $A_+^{-1}u$ to each displayed vector is exactly $(s-A_+^{-1}u)^{\top}A_+(s-A_+^{-1}u)\ge0$, included rather than dropped. For $n=23$ the resulting lower bound lies in $(1.03537372,1.03537373)$. For $n=25$, native residue-square sums reproduce the matrix evaluations at $N=256,1024,4096$; the final rounded-vector lower bound lies in $(1.18327700,1.18327701)$, distinct from the sharper inverse-sandwich lower bound.

Two exact algorithms check all $42$, $44$ or $48$ component moments, $149$, $171$ or $199$ power moments and positive masses, all $22201$, $29241$ or $39601$ kernel entries and both complete endpoint sandwiches. Power-basis integration, native rational Gram sums and inversion agree with cyclotomic recursion, binomial reciprocal sums, rational-node interpolation, shifted moments, common-denominator Gram sums and fraction-free positive LDL solves. Every Bareiss division is exact, every pivot positive and every solve residual zero. Signed costs, interior negativity, the short vectors and finite Moebius inversion are replayed separately. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; the analytic identities, measurable membership and matrix inequalities are supplied by the manual proof above.

The synthetic endpoints are not the actual analytic errors. These results supply no actual-error lower bound, maximizing endpoint, ordering across midpoints, growing-dimensional Nyman density, zero simplicity or independent RH proof. They do not obstruct tighter reciprocal enclosures and do not use the separate frozen classical RH theorem.


### M.8.7.3.8 Tighter reciprocals and added factors: complete error control for signed kernels {#sec-appm-nyman-k22-cubic-certificate}

To certify every invertible cutoff, a first-cutoff endpoint obstruction must be addressed; tighter reciprocals change the enclosure and its midpoint. Compare the cubic $\Phi_{22}$ repair with twenty-two functions, the order-sixty-three $P_{23}$ repair with twenty-three functions, and its extension to twenty-four functions. This **manual derivation, not formalized in Lean**, bounds complete squared direction error below $98619361/100000000<99/100$, $99087437/100000000<1$ or $99911541/100000000<1$ for every integer $M\ge22$, $M\ge23$ or $M\ge24$, respectively. Each bound covers its entire new Bernstein box; preceding obstructions retain their own midpoints.

The first repair retains $z=1-\Phi_{22}$, with $0<z<1/2$ in the open interval, and cubic $\Phi_{20},\Phi_{21}$. The second retains all three cubic choices and raises only the order-thirty-one $P_{23}$ pair to order sixty-three, with $z_{23}=1-P_{23}/23\in[0,22/23]$:

$$
\begin{aligned}
h_{22,3}^-&=1+z+z^2+z^3,&h_{22,3}^+&=h_{22,3}^-+2z^4,\\
\Phi_{22}h_{22,3}^-&=1-z^4,&\Phi_{22}h_{22,3}^+-1&=z^4(1-2z)\ge0,\\
H_{22,3}^{\pm}&=H_{21,3}^{\pm}h_{22,3}^{\pm},&H_{22,3}^-&\le1/S_{22}\le H_{22,3}^+,\\
h_{23,63}^-&=\frac1{23}\sum_{r=0}^{63}z_{23}^r,&h_{23,63}^+&=h_{23,63}^-+z_{23}^{64},\\
P_{23}h_{23,63}^-&=1-z_{23}^{64},&P_{23}h_{23,63}^+-1&=(P_{23}-1)z_{23}^{64}\ge0,\\
H_{23,63}^{\pm}&=H_{22,3}^{\pm}h_{23,63}^{\pm},&H_{23,63}^-&\le1/S_{23}\le H_{23,63}^+.
\end{aligned}
$$

The first pair raises the lower factor by $z^2(1+z)>0$ and lowers the upper by $z^2(1+z)(1-2z)>0$. For the second pair, the geometric residuals for $\ell=31,63$ are $z_{23}^{\ell+1}$ and $(P_{23}-1)z_{23}^{\ell+1}$, again strictly raising the lower and lowering the upper bound. Positive retained factors preserve nesting. Every construction retains the $\Phi_{21}$ coefficient $11/5$ and order-thirty-one $P_{17},P_{19}$ pairs.

Adding a function instead requires new native geometry. For $n=24$, extend the definitions of $T,Z_0,v_j,A_M,A,q,B,Q$ in M.8.7.3.5 to $2\le k\le n$; the same descending elimination proves independence of the first $n-1$ residue rows. Thus $A_M$ is positive definite exactly for $M\ge n$, and $0\preceq A-A_N\preceq(B/N)I$. The affine constraint remains $a^{\top}c=1$, not unit norm. Redefine $w_*=T(e_1-Z_0A^{-1}q)$ by the same completed square. The new factor has the following nonnegative reciprocal pair.

Put $\Phi_{24}=1-x^4+x^8=1-z$, $z=x^4(1-x^4)\in[0,1/4]$, and take $h_{24}^-=1+z$, $h_{24}^+=1+z+\tfrac43z^2$. The residuals $\Phi_{24}h_{24}^-=1-z^2$ and $\Phi_{24}h_{24}^+-1=z^2(1-4z)/3\ge0$ prove the reciprocal bounds. Define $S_{24}=S_{23}\Phi_{24}$, $H_{24}^{\pm}=H_{23,63}^{\pm}h_{24}^{\pm}$.

Thus $H_{24}^-\le1/S_{24}\le H_{24}^+$, every $P_k$ divides $S_{24}$, and $Q_k=R_kS_{24}/P_k>0$. The residue period remains $S_{24}(1)=5354228880$, but all Gram and moment inputs are recomputed. For each $n\in\{22,23,24\}$, substitute its $H^{\pm}$ into the preceding integrals to redefine $L,U,D,m,\widehat q,b,\omega,\mathcal C_n,\mathcal B_n,y_M,r_M,\mathcal F_M$; reciprocal repairs within one dimension retain $A_M,A,\mathsf J_M,B,Q,Z,q,w_*$. Retain the Jacobian $4t^3$ and integrate termwise exactly:

| $n$ | $(\deg S_n,\deg Q_k)$ | $(\deg H^-,\deg H^+)$ | $\deg D=\deg m$ | Component moments; maximum integrand degree |
| --- | --- | --- | --- | --- |
| $22$ | $(149,148)$ | $(1321,1470)$ | $5895$ | $42$; $6490$ |
| $23$ | $(171,170)$ | $(2707,2878)$ | $11527$ | $44$; $12210$ |
| $24$ | $(179,178)$ | $(2715,2894)$ | $11591$ | $46$; $12306$ |

All $21$ or $22$ midpoint coordinates in the first two rows change; within each dimension, component intervals strictly nest, and the width and all $149$ or $171$ masses strictly decrease. The third row changes all $22$ preceding coordinates and adds one; no nesting or actual-error ordering across dimensions is asserted. Each row has $D(0)=1/16>0$; continuity and interior positivity of the Bernstein basis give positive masses. With $d=\deg Q_k$, rebuild the basis, $Z$ and error sets of M.8.7.3.5; the same measurable ratio, zero where $D=0$, proves $q-\widehat q\in\mathcal C_n\subseteq\mathcal B_n$ and $\pm b\in\mathcal C_n$. Retain $W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j$, giving $e^{\top}Je\le W(J)$; smaller masses lower $W(J)$ for fixed $J$, without ordering actual errors across midpoints.

The first-cutoff kernels are unchanged within each repair: $n=22$ has $94$ negative ordered coefficients and corner $-14751528$; $n=23$ has $28$ and $-111333156$. For $n=24$, $32$ of $32041$ coefficients are negative, with minimum at the corner $-116173728$. The finite Moebius formula of M.8.7.3.6 gives $C_1=5282234928$, $C_2=5340321792$, $\gamma_1=-58086864$ and corner $2\gamma_1$, with every native residual zero. Positive diagonal values and continuity prove a genuine pointwise sign change, independently of reciprocal precision; Gram positivity does not imply pointwise kernel nonnegativity.

Use the finite-budget and centered-inverse inequalities of the [twenty-one-function cubic repair](#sec-appm-nyman-k21-cubic-certificate), in each dimension's $n-1$ coordinates. Take $N=8192$, inverse-interval anchor $512$ and lower-bound cutoff $16384$, redefining $L_0,\mathcal D_0,R_0,y_c$ separately. Exact outward comparisons give:

| Quantity | Strict upper bound, $n=22$ | Strict upper bound, $n=23$ | Strict upper bound, $n=24$ |
| --- | --- | --- | --- |
| $W(\mathsf J_n)$ | $1397953/1562500$ | $44903869/50000000$ | $90146489/100000000$ |
| $W(\mathsf J_{8192})$ | $21328173/25000000$ | $8572741/10000000$ | $2159379/2500000$ |
| $W(\mathsf J_{512})$ | $21356349/25000000$ | $85838399/100000000$ | $86485151/100000000$ |
| $B$ | $16218871/1000000$ | $3426761/200000$ | $1128263/62500$ |
| $R_0$ | $314$ | $405$ | $443$ |
| $\widehat q^{\top}\mathcal D_0\widehat q$ | $121653/25000000$ | $124703/25000000$ | $64613/12500000$ |
| $\lVert y_c\rVert$ | $1747/1000$ | $217/125$ | $351/200$ |
| $\sqrt{R_{\mathrm{up}}q_{\mathrm{up}}}$ | $6181/5000$ | $7107/5000$ | $15133/10000$ |
| $\lVert y_M\rVert\ (M\ge512)$ | $23651/10000$ | $24467/10000$ | $50233/20000$ |

The centered bound also has a scalar proof valid even for singular $\mathcal D_0$. Put $E=\mathsf J_{512}-\mathsf J_M$ and $T_0=\mathcal D_0/2-E$, so $0\preceq E\preceq\mathcal D_0$ and $-\mathcal D_0/2\preceq T_0\preceq\mathcal D_0/2$. For any $w$, set $a_0=w^{\top}\mathcal D_0w$, $b_0=\widehat q^{\top}\mathcal D_0\widehat q$, $c_0=w^{\top}T_0\widehat q$. Then $y_M-y_c=T_0\widehat q$. Evaluate the nonnegative quadratics of $\mathcal D_0/2-T_0$ and $\mathcal D_0/2+T_0$ at $w+t\widehat q$ and $w-t\widehat q$, respectively, and add to obtain

$$
a_0+b_0t^2-4c_0t\ge0\quad(t\in\mathbb R),\qquad
4c_0^2\le a_0b_0,\qquad
\lVert y_M-y_c\rVert^2\le\tfrac{R_0}{4}\widehat q^{\top}\mathcal D_0\widehat q.
$$

If $b_0>0$, substitute $t=2c_0/b_0$ for the middle inequality; if $b_0=0$ and $c_0\ne0$, taking $t=(a_0+1)/(4c_0)$ gives a contradiction. Then take $w=T_0\widehat q$, use $\mathcal D_0\preceq R_0I$, and cancel positive $\lVert w\rVert^2$ (the zero case is immediate) for the last inequality. Neither commutation nor matrix square roots are needed. The tabulated $R_{\mathrm{up}},q_{\mathrm{up}}$ are the corresponding upper bounds; integer-square comparisons give $\sqrt{314\cdot121653/25000000}<6181/5000$, $\sqrt{405\cdot124703/25000000}<7107/5000$ and $\sqrt{443\cdot64613/12500000}<15133/10000$. Center plus half-variation is respectively $1747/1000+(6181/5000)/2=23651/10000$, $217/125+(7107/5000)/2=24467/10000$, or $351/200+(15133/10000)/2=50233/20000$.

For the first two dimensions, every coefficient of each deeper kernel at $512$ and $8192$ exceeds $47/25$, by direct computation rather than Gram positivity. All dimensions still use $W$ with signed costs. The finite budgets retain the complete mixed term $-2d_M^{\top}e$ for $d_M=y_M-y_N$, using the absolute linear cost $2\sum_i\omega_i|(Z^{\top}d_M)_i|$ individually. After rounding only $W(\mathsf J_N)$ upward to its table entry, exact comparisons give:

| $n$ | Initial cutoffs | Count | Unique sufficient-budget maximum | Interval for that maximum |
| --- | --- | --- | --- | --- |
| $22$ | $22\le M\le511$ | $490$ | $M=22$ | $(0.98619360,0.98619361)$ |
| $23$ | $23\le M\le511$ | $489$ | $M=24$ | $(0.99087436,0.99087437)$ |
| $24$ | $24\le M\le511$ | $488$ | $M=24$ | $(0.99911540,0.99911541)$ |

These maxima concern sufficient budgets; the second row shows why the first invertible cutoff alone is insufficient. Using the uniform norm directly from $512$ gives only upper bounds in $(1.03144823,1.03144824)$, $(1.05871367,1.05871368)$, or $13917106608170007/12800000000000000>1$; none is an endpoint obstruction. Keep each midpoint and inverse interval, and compute $W(\mathsf J_{512})+(B/M)\lVert\mathsf J_M\widehat q\rVert^2$ individually: the $192$ budgets for $512\le M\le703$ are below $0.95885265$, the $320$ for $512\le M\le831$ below $0.96864424$, and the $384$ for $512\le M\le895$ below $0.98560020$, all after rounding the anchor bound upward. The same variational inequality and inverse order bound each remaining infinite tail by

$$
\mathcal F_M(e)\le W(\mathsf J_{512})+\frac BM\lVert y_M\rVert^2
 <W_{\mathrm{up}}+\frac{B_{\mathrm{up}}}{M}V_{\mathrm{up}}^2
 \quad(M\ge512,\ e\in\mathcal B_n).
$$

Here $W_{\mathrm{up}},B_{\mathrm{up}},V_{\mathrm{up}}$ are the tabulated anchor, $B$ and norm upper bounds in each column. Substituting the tail start gives:

| $n$ | Tail start | Rational upper bound | Strictly below | Total finite comparisons |
| --- | --- | --- | --- | --- |
| $22$ | $704$ | $69211825427714671/70400000000000000$ | $0.98312253<98619361/100000000$ | $490+192=682$ |
| $23$ | $832$ | $1256529657158133/1280000000000000$ | $0.98166380<99087437/100000000$ | $489+320=809$ |
| $24$ | $896$ | $22219681104170007/22400000000000000$ | $0.99195005<99911541/100000000$ | $488+384=872$ |

These finite comparisons and their infinite tails cover every integer $M\ge n$; substituting actual-error membership into the completed-square identity gives the same bound on $\lVert Tr_M-w_*\rVert_2^2$. No cutoff monotonicity is assumed and no mixed term is dropped. The $N=4096$ sandwich at the new order-sixty-three midpoint gives only $0.97564227<\mathcal F_{23}(-b)<1.00398061$; with twenty-four functions it gives $0.97923144<\mathcal F_{24}(-b)<1.01837557$. Both straddle one and are inconclusive, whereas the complete certificates prove the upper bounds. The old order-thirty-one midpoint keeps its endpoint lower bound $1.03537381$.

Power-basis integration, rational inversion and rank-one inverse updates agree with cyclotomic recursion, binomial reciprocal sums, interpolation and shifted moments, common-denominator Gram sums and fresh fraction-free positive LDL solves at every cutoff. They check every row's component moments, $149$, $171$ or $179$ power moments and positive masses, all $22201$, $29241$ or $32041$ first-cutoff kernel coefficients, both complete deeper kernels, every finite budget and the centered tail inputs. For the twenty-three-function kernels, solving on $22$ native coordinate vectors and checking zero residuals in all $171$ transported columns avoids repeated solves. Every Bareiss division is exact, every pivot positive and every solve residual zero. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; measurable membership and matrix inequalities are supplied by the manual argument above. The twenty-four-function analytic argument and short Moebius corner received separate independent review, but its large arithmetic certificate was not independently replayed.

These fixed-dimensional certificates supply no growing-dimensional density limit, zero simplicity, ordering of actual errors across midpoints or independent RH proof. They do not use the separate frozen classical RH theorem. The two-endpoint argument below explains why some fixed enclosures cannot be repaired merely by deepening the Gram cutoff.

### M.8.7.3.9 Two-endpoint geometry: a fixed enclosure defeats every candidate {#sec-appm-nyman-k25-minimax-obstruction}

The first-order $\Phi_{25}$ enclosure gives more than a first-cutoff counterexample. Only within this subsection, use the twenty-five-function midpoint and error body of M.8.7.3.5. For arbitrary $y\in\mathbb R^{24}$, put $r_y=e_1-Z_0y$ and define

$$
\begin{aligned}
t_y&=Ay-\widehat q,&E_\infty&=b^{\top}A^{-1}b,\\
\mathcal F_y(e)&=(t_y-e)^{\top}A^{-1}(t_y-e),&
w_e&=T(e_1-Z_0A^{-1}(\widehat q+e)),\\
\mathcal F_y(e)&=\lVert Tr_y-w_e\rVert_2^2,&
\mathcal F_y(q-\widehat q)&=\lVert Tr_y-w_*\rVert_2^2,\\
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
 &=t_y^{\top}A^{-1}t_y+E_\infty.
\end{aligned}
$$

The last line retains and exactly cancels the mixed terms between the two signs. Since $\pm b\in\mathcal C_{25}$ and $A$ is positive definite, every candidate has a larger endpoint error at least $E_\infty$; at $y=A^{-1}\widehat q$ both endpoints equal it. Its strict lower bound can be certified without an inverse-order lemma. In coordinates $k=2,\ldots,25$, take the rational vector

$$
\begin{aligned}
s_b=\tfrac1{100000}(&43800,62786,39766,70540,7921,61329,24387,22846,\\
 &-54,41128,-3645,30690,-9921,-17459,-6423,14153,\\
 &-14281,10186,-22134,-21544,-15892,-2533,-32357,-37675)^{\top}.
\end{aligned}
$$

Complete a positive square and use $A\preceq A_{4096}+(B/4096)I$ to obtain

$$
\begin{aligned}
E_\infty-2b^{\top}s_b+s_b^{\top}As_b
 &=(A^{-1}b-s_b)^{\top}A(A^{-1}b-s_b)\ge0,\\
E_\infty&\ge2b^{\top}s_b-s_b^{\top}A_{4096}s_b
 -(B/4096)\lVert s_b\rVert^2>1.03103736,\\
\min_{y\in\mathbb R^{24}}\max\{\mathcal F_y(b),\mathcal F_y(-b)\}
 &=E_\infty>1.03103736>1.
\end{aligned}
$$

The rational lower bound in the middle line lies strictly in $(1.03103736,1.03103737)$. Direct summation of all $4095$ native residue-square terms exactly matches the matrix evaluation; positive Bareiss LDL and a separately assembled rational inverse also agree on the sharper inverse energy, with nonnegative squared rounding loss. This is arithmetic replay by the same worker; separate independent analytic review checked membership, dimensions, reciprocal residuals, the complete sandwich and the two-endpoint argument, without independently replaying the large numerical certificate. It is not Lean verification.

The equality concerns only the two endpoints; it asserts no minimax equality for the entire $\mathcal C_{25}$ or $\mathcal B_{25}$. Geometrically, the two synthetic target directions are distance $2\sqrt{E_\infty}>2$ apart, so no candidate can lie within distance $1$ of both. Thus every $M\ge25$ has an obstructing endpoint for $y_M=\mathsf J_M\widehat q$; its sign may depend on $M$. Further, $t_{y_M}=(A-A_M)\mathsf J_M\widehat q$ and $0\prec\mathsf J_M\preceq\mathsf J_{25}$ give $\lVert t_{y_M}\rVert\le(B/M)\lVert\mathsf J_{25}\rVert\lVert\widehat q\rVert\to0$. Both endpoint errors converge to $E_\infty>1$, so both exceed one for all sufficiently large $M$; no numerical cutoff is asserted.

This is an obstruction to the fixed enclosure, not an actual-error lower bound, a failure of tighter reciprocals or Nyman density, a zero-simplicity claim or an independent RH proof; the separate frozen classical RH theorem is not used.

### M.8.7.3.10 Cubic precision separates enclosure size from first-cutoff error {#sec-appm-nyman-k25-cubic-classification}

Tightening only the $\Phi_{25}$ pair removes that every-candidate barrier, yet leaves a strict failure at $M=25$. Retain $H_{24}^{\pm}$, including cubic $\Phi_{20},\Phi_{21},\Phi_{22}$ and order-sixty-three $P_{23}$, and set $z=1-\Phi_{25}/5\in[0,4/5]$. This is a **manual derivation, not formalized in Lean**.

Use the geometric reciprocal formula of M.8.7.2 with $p=5$, $\ell=3$ and $P_p$ replaced by $\Phi_{25}$: $h_{25,3}^-=(1+z+z^2+z^3)/5$, $h_{25,3}^+=h_{25,3}^-+z^4$. Its residuals are $1-z^4$ and $(\Phi_{25}-1)z^4\ge0$. Thus $H_{25,3}^{\pm}=H_{24}^{\pm}h_{25,3}^{\pm}$ encloses $1/S_{25}$.

Relative to the first-order pair, the lower increases by $(z^2+z^3)/5$ and the upper decreases by $z^2(4/5-z)(1+z)$, both nonnegative. Only within this subsection, rebuild $L,U,D,m,\widehat q,b,\omega,\mathcal C_{25},\mathcal B_{25},y_M,r_M,\mathcal F_M$ from these new products using M.8.7.2 and M.8.7.3.5. Native Gram objects, $Q,Z,q,w_*$ stay fixed. The product degrees are $2775,2974$; $D,m$ have degree $11911$, and all $48$ component integrands have degree at most $12706$. Exact integration retains $4t^3$ and changes all $24$ midpoint coordinates. The same measurable ratio proves $q-\widehat q\in\mathcal C_{25}\subseteq\mathcal B_{25}$, with $\pm b\in\mathcal C_{25}$; $D(0)=1/16$ and Bernstein positivity give $199$ strictly positive masses.

The fixed kernel retains its $42$ negative ordered coefficients and corner $-605071500$. Recompute its full signed cost:

| Quantity | Strict rational interval |
| --- | --- |
| $b^{\top}\mathsf J_{25}b$ | $(0.98985846,0.98985847)$ |
| $W(\mathsf J_{25})-b^{\top}\mathsf J_{25}b$ | $(0.00000006,0.00000007)$ |
| $W(\mathsf J_{25})$ | $(0.98985852,0.98985853)$ |

The complete $N=4096$ inverse sandwich of M.8.7.3.7, at this new midpoint, gives

| Endpoint | Interval for the lower certificate | Interval for the upper certificate |
| --- | --- | --- |
| $-b$ | $(1.06763848,1.06763849)$ | $(1.10954259,1.10954260)$ |
| $+b$ | $(0.82382876,0.82382877)$ | $(0.91740087,0.91740088)$ |

Thus $-b$ is an admissible shared error with $\mathcal F_{25}(-b)>1$, despite subunit whole-box anchor energy. The short row-square bound of M.8.7.3.7 supplies a smaller certificate with

$$
\begin{aligned}
s=\tfrac1{1000}(&-6,-10,-4,-17,-3,-11,-16,1,5,-3,-11,8,\\
 &25,28,29,26,31,31,36,40,44,53,78,116)^{\top}.
\end{aligned}
$$

Its $N=256$ and $1024$ lower bounds lie in $(1.05880697,1.05880698)$ and $(1.06584346,1.06584347)$; $255$ native rows already suffice. At $N=4096$ it lies in $(1.06763826,1.06763827)$, with the nonnegative rounding loss retained. No synthetic endpoint is identified with actual analytic error.

Nevertheless, the same box admits the single robust limiting candidate $y_\infty=A^{-1}\widehat q$.

For every $e\in\mathcal B_{25}$, substitution in the preceding completed-square formula gives $\mathcal F_{y_\infty}(e)=e^{\top}A^{-1}e\le e^{\top}\mathsf J_{25}e\le W(\mathsf J_{25})<0.98985853$.

Existence here is not an algorithm computing $A$ exactly. For $M\ge25$, the exact complete-error identity retains every mixed term:

$$
e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M-\mathcal F_M(e)
 =(\widehat q+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q+e)\ge0.
$$

Apply the PSD trace-square bound of M.8.7.4 to $\mathsf J_M$, then inverse order: $\mathsf J_M^2\preceq(\operatorname{tr}\mathsf J_M)\mathsf J_M\preceq(\operatorname{tr}\mathsf J_{25})\mathsf J_{25}$. Thus $\lVert y_M\rVert^2\le C:=(\operatorname{tr}\mathsf J_{25})\widehat q^{\top}\mathsf J_{25}\widehat q<14017$; exact arithmetic also gives $B<1185863/62500$. The identity above and $A-A_M\preceq(B/M)I$ give

$$
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_{25})+BC/M\\
 &<\frac{98985853}{100000000}+\frac{1185863\cdot14017}{62500M}<1
 \quad(M\ge26224588,\ e\in\mathcal B_{25}).
\end{aligned}
$$

Two exact algorithms match all $48$ component moments, $199$ power moments and positive masses, $39601$ kernel entries, both endpoint sandwiches and $C$. They use power-basis integration and rational inversion versus cyclotomic recursion, binomial reciprocal sums, interpolation, shifted moments and positive fraction-free LDL solves; divisions are exact, pivots positive and solve residuals zero. These are two algorithms by the same worker. Separate independent analytic review checked the identities and enclosure membership, and a separate $255$-row replay verified the short lower bound conditional on the accepted moments; neither independently replayed the large moment or kernel computation. None is Lean verification. [Derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7335).

The eventual cutoff is conservative, not minimal, and supplies no verdict for every smaller cutoff. The old first-order enclosure keeps its every-candidate obstruction; the cubic enclosure instead has a first-cutoff failure and uniform eventual control. Neither is an actual-error lower bound or a growing-dimensional density, simplicity or independent RH proof; the separate frozen RH theorem is unused. Tightening to a seventh-order enclosure and using pair-periodic tails gives $\mathcal F_M(e)<0.99703198$ for every $M\ge25$ and every new box error; the [complete certificate and tail proof](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k25-seventh-order-certificate) preserve each earlier midpoint's conclusions. We now return to the fourteen-function objects and their finite-budget and infinite-tail argument.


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

Use the native formulas and descending-elimination proof of M.8.7.1 with $2\le k\le15$, $Tc=\sum_{k=1}^{15}c_k\rho_k$, $a_k=1/k$ and columns $e_k-e_1/k$ in $Z_0$. Thus $A_M$ is positive definite exactly for $M\ge15$, and $0\preceq A-A_N\preceq(B/N)I$, now with

$$
B=\sum_{k=2}^{15}((k-1)/k)^2=\frac{1291318874641}{129859329600}<\frac{1243}{125}.
$$

Denote the explicitly specified fourteen-function denominator and reciprocal products by $S_{14},H_{14}^{\pm}$.

Use the general $S_n,Q_k$ definitions of M.8.7.3.5 at $n=15$, with $S_{15}=S_{14}\Phi_{15}$ and

$$
\Phi_{15}=1-x+x^3-x^4+x^5-x^7+x^8.
$$

Each $P_k$ divides $S_{15}$, which divides $P_{360360}$: all roots are simple and have orders at most fifteen dividing $360360=\operatorname{lcm}(1,\ldots,15)$. The degree of $S_{15}$ is $71$, each $Q_k$ has degree $70$, and $S_{15}(0)=1$, $S_{15}(1)=360360$. The new factor has degree-eight Bernstein coefficients

$$
\left(1,\frac78,\frac34,\frac9{14},\frac{39}{70},\frac12,\frac12,\frac12,1\right).
$$

Nonnegative basis functions summing to one give $1/2\le\Phi_{15}\le1$. This proves the new reciprocal bounds directly, without floating-point sampling:

Use the $1/2\le F\le1$ reciprocal identity of M.8.7.2 with $F=\Phi_{15}$ and $z=1-\Phi_{15}=x(1-x)(1+x+x^3+x^6)$. It gives $h_{15}^-=1+z$, $h_{15}^+=h_{15}^-+2z^2$, residuals $1-z^2$ and $z^2(1-2z)\ge0$, and $H_{15}^{\pm}=H_{14}^{\pm}h_{15}^{\pm}$ with $H_{15}^-\le1/S_{15}\le H_{15}^+$.

### M.8.7.5.2 Recompute the midpoint and complete shared error

Common-period cancellation again gives $q=\int_0^1Q(x)K(x)/S_{15}(x)\,dx$. Substitute $H^{\pm}=H_{15}^{\pm}$ and the new $Q$ into the composite quadrature formulas of M.8.7.2 to redefine $L,U,D,m,b,\widehat q,\mathcal C$.

Here $L\le K(t^4)/S_{15}(t^4)\le U$, so the actual error satisfies $q-\widehat q\in\mathcal C$: where $D>0$, divide the enclosed function minus $m$ by $D$; where $D=0$, take zero. The full Jacobian is $4t^3$. Both $D,m$ have degree $951$; the fourteen width and fourteen midpoint integrands have degree at most $1234$. Monomial integration specifies all twenty-eight new rational inputs.

Use the completed-square definitions of M.8.7.3.3 in fourteen coordinates and the variational inequality of M.8.7.1: for every real $e$, $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$. Only substituting $e=q-\widehat q$ identifies this quadratic with $\lVert Tr_M-w_*\rVert_2^2$; other errors compare against synthetic directions.

### M.8.7.5.3 The full integrated cost of eight negative coefficients

Use the Bernstein conversion of M.8.7.3 with degree $70$ instead of $62$, giving $Q=Z\beta$ and $H=Z^{\top}\mathsf J_{15}Z$. It has eight negative entries: the following four and their transposes. The corner proves actual kernel negativity; constant-sign endpoints alone cannot control every shared error.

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
e^{\top}\mathsf J_{15}e&\le W(\mathsf J_{15})=:E_{\mathrm{abs}}<\frac{81113}{100000},\\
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

Apply the full tail argument of M.8.7.4 with inverse-interval anchor $512$ and lower cutoff $8192$: $L_0=(A_{8192}+(B/8192)I)^{-1}$, $\mathcal D_0=\mathsf J_{512}-L_0$, $\Delta_M=\mathsf J_{512}-\mathsf J_M$, and $0\preceq\Delta_M\preceq\mathcal D_0$ for $M\ge512$. Every input is recomputed in this fifteen-function space:

| Quantity | Strict bound |
| --- | --- |
| $\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}$ | $>15/8$ |
| $E_{512}:=b^{\top}\mathsf J_{512}b$ | $<747/1000$ |
| $\lVert\mathsf J_{512}\widehat q\rVert^2$ | $<(39/25)^2$ |
| $\operatorname{tr}\mathcal D_0$ | $<170$ |
| $\widehat q^{\top}\mathcal D_0\widehat q$ | $<477/100000$ |

Bernstein nonnegativity and Fubini give $e^{\top}\mathsf J_{512}e\le E_{512}$. The same PSD trace inequality gives $\lVert\Delta_M\widehat q\rVert^2<170\cdot477/100000<(91/100)^2$, hence $\lVert y_M\rVert<39/25+91/100=247/100$. The complete variational bound therefore gives

$$
\begin{aligned}
\mathcal F_M(e)&<\frac{747}{1000}+\frac{1243}{125M}\left(\frac{247}{100}\right)^2\\
 &\le\frac{553914187}{640000000}<\frac{87}{100}<\frac{97}{100}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

Thus the complete quadratic is below $97/100$ for every integer $M\ge15$ and every $e\in\mathcal C$. Membership of the actual error gives the actual squared direction-error bound. No mixed term was discarded, and positivity was not assumed at infinitely many cutoffs.

Two exact algorithms checked all twenty-eight moments, seventy-one positive masses, both cutoff kernels, all $497$ finite budgets and the infinite-tail sandwich quantities. Power-basis integration, Gaussian inversion and rank-one updates form the first method. The second reconstructs kernel factors at sixteen rational nodes, integrates degree-at-most-$304$ polynomials in $x$ at three hundred and five rational Newton nodes with shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$, and reconstructs $Q_k$ and Bernstein basis functions at seventy-one nodes. Positive LDL decomposition separately checks solves with exactly zero residuals. These are two algorithms by the same worker, neither independent review nor Lean verification; the analytic integrals, measurable error set and variational comparison are supplied by the manual argument above.

This fixed fifteen-function certificate shows why controlling the integrated sign-change cost also requires checking complete budgets beyond the first cutoff. The fourteen- and fifteen-function midpoints are recomputed separately; sufficient bounds do not compare their actual errors. It does not prove vanishing error as the number of functions grows, Nyman density, zero simplicity or an independent RH proof; the derivation does not use the separate frozen classical RH theorem.

## M.8.7.6 Sixteen functions: retain mixed terms in a complete inverse sandwich {#sec-appm-nyman-k16-complete-sandwich}

The complete inverse sandwich bounds squared direction error below $24/25$ for every integer $M\ge16$. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k16-complete-sandwich).

### M.8.7.6.1 The new space, period and all thirty moments

The new period is $720720$, and all thirty moments are recomputed. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8761-the-new-space-period-and-all-thirty-moments).

### M.8.7.6.2 Whole-square positivity and the complete quadratic

The minimum whole-kernel coefficient is $2$; anchor energy and complete direction error remain distinct. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8762-whole-square-positivity-and-the-complete-quadratic).

### M.8.7.6.3 A finite inverse sandwich retains every mixed term

All $496$ finite budgets retain the mixed terms and stay below $24/25$. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8763-a-finite-inverse-sandwich-retains-every-mixed-term).

### M.8.7.6.4 One inverse sandwich covers the entire infinite tail

Inverse order gives a complete tail guarantee below $23/25$ from cutoff $512$ onward. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8764-one-inverse-sandwich-covers-the-entire-infinite-tail).

## M.8.7.7 Seventeen functions: a positive kernel still admits a seventh-order obstruction {#sec-appm-nyman-k17-seventh-order-obstruction}

Both synthetic endpoints of the seventh-order enclosure make the complete quadratic exceed one; this does not lower-bound actual error. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k17-seventh-order-obstruction).

### M.8.7.7.1 The new period, seventh-order reciprocal and all thirty-two moments

The new period is $12252240$, and the seventh-order enclosure requires all thirty-two moments to be recomputed. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8771-the-new-period-seventh-order-reciprocal-and-all-thirty-two-moments).

### M.8.7.7.2 Positivity controls only the anchor energy

The positive kernel gives maximum anchor energy above one; this alone does not lower-bound direction error. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8772-positivity-controls-only-the-anchor-energy).

### M.8.7.7.3 Two endpoint obstructions for the infinite-Gram quadratic

The complete quadratics at the negative and positive endpoints exceed $1.63469908$ and $1.09597669$, respectively. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#m8773-two-endpoint-obstructions-for-the-infinite-gram-quadratic).

### M.8.7.7.4 Fifteenth-order tightening: subunit anchor energy is still insufficient {#sec-appm-nyman-k17-fifteenth-order-obstruction}

The fifteenth-order anchor energy is below one, but complete error at the negative endpoint still exceeds $1.11047983$. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k17-fifteenth-order-obstruction).

### M.8.7.7.5 Thirty-first-order enclosure: uniform control of complete error {#sec-appm-nyman-k17-thirty-first-order-certificate}

After recomputing the order-31 midpoint, complete error is below $122/125$ for every integer $M\ge17$. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k17-thirty-first-order-certificate).

## M.8.7.8 Eighteen functions: absolute row sums control the infinite tail {#sec-appm-nyman-k18-complete-certificate}

The maximum absolute row sum controls the inverse difference, bounding complete error below $123/125$ for every integer $M\ge18$. [Full derivation and numerical bounds](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k18-complete-certificate).
