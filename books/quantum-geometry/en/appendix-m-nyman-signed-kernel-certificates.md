# M.8.7 Integrated absolute-coefficient certificates for signed Nyman kernels {#sec-appm-nyman-k14-signed-kernel}

[The thirteen-function precision repair](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction) controls complete direction error by tightening the reciprocal enclosure. Adding the fourteenth function makes the shared kernel genuinely change sign at the first invertible cutoff. Geometrically, two local error directions can form an obtuse angle in the inverse Gram metric; a constant error sign need not maximize the energy. Integrating the mass of each nonnegative Bernstein basis function before taking absolute coefficient values retains the full cost of this sign change. The resulting certificate bounds squared direction error below $9991/10000<1$ for every integer $M\ge14$. Everything below is a **manual derivation, not formalized in Lean**. The fifteen-function extension recomputes the midpoint and explains why budgets beyond the first cutoff must also be checked. The sixteen- to nineteen-function positive kernels, precision obstructions and complete inverse sandwiches are developed in the [positive-kernel study](appendix-m-nyman-positive-kernel-certificates.md); this page retains the fourteen- and fifteen-function signed-kernel proofs and compares the twenty-one-function complete endpoint obstruction and cubic reciprocal repair with the twenty-two-function endpoint obstruction and cubic repair within the integrated signed-cost discussion.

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

Take $Tc=\sum_{k=1}^{21}c_k\rho_k$, $a_k=1/k$, and $Z_0$ with columns $e_k-e_1/k$, $2\le k\le21$. The constraint $a^{\top}c=1$ is still affine normalization, not unit Hilbert norm. The cell calculation gives

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{21},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&A&=\lim_M A_M,\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
\mathsf J_M&=A_M^{-1},\\
B&=\sum_{k=2}^{21}\left(\frac{k-1}{k}\right)^2
 =\frac{23701753159393063}{1548353599752960},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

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

The residue generating identity and nonnegative integration still give $q=\int_0^1Q(x)K(x)/S_{21}(x)\,dx$. Use the preceding composite quadrature bounds and $G^{\pm}$ to redefine every input:

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{21}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{21}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt.
\end{aligned}
$$

Here $L\le K(t^4)/S_{21}(t^4)\le U$ and $D\ge0$. The two quadrature polynomials outside $H$ have degrees $12,15$; both $D,m$ have degree $5639$, and all forty moment integrands have degree at most $6194$. Integrate monomials exactly, retaining the full Jacobian $4t^3$. All nineteen earlier midpoint coordinates differ from the cubic twenty-function midpoint, with one new coordinate added. No nesting of error sets or comparison of actual errors across dimensions is asserted.

### M.8.7.3.2 Pointwise sign change and subunit anchor control over the whole error box

Use the degree-one-hundred-thirty-eight Bernstein basis to define

$$
\begin{aligned}
\beta_i(x)&=\binom{138}{i}x^i(1-x)^{138-i}\quad(0\le i\le138),&Q&=Z\beta,\\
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

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{21,3}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{21,3}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0
 \quad(0\le i\le138),&b&=Z\omega.
\end{aligned}
$$

Both $D,m$ have degree $5735$, and the forty component moment integrands have degree at most $6290$. Retain the Jacobian $4t^3$ and integrate every monomial exactly. All twenty midpoint coordinates change, and every integrated component interval is strictly nested in its predecessor; strict nesting alone would not prove center movement, which is checked separately by exact arithmetic. Continuity, $D(0)>0$ and interior positivity of the basis functions prove strict positivity of all $139$ masses.

Redefining the measurable shared-error set and Bernstein box by the preceding formulas gives

$$
\begin{aligned}
q-\widehat q&\in\mathcal C_{21}\subseteq\mathcal B_{21}
 =\{Z\eta:|\eta_i|\le\omega_i\},&\pm b&\in\mathcal C_{21},\\
y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Membership again follows from the measurable ratio $(K(t^4)/S_{21}(t^4)-m)/D$, set to zero where $D=0$, where its numerator also vanishes. For any positive definite matrix $J$, define the bound retaining signed costs:

$$
\begin{aligned}
H(J)&=Z^{\top}JZ,\\
W(J)&=\sum_{i,j}|H(J)_{ij}|\omega_i\omega_j\\
 &=b^{\top}Jb+2\sum_{H(J)_{ij}<0}(-H(J)_{ij})\omega_i\omega_j,\\
e^{\top}Je&\le W(J)\quad(e\in\mathcal B_{21}).
\end{aligned}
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

$$
\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M
 \le W(\mathsf J_{512})+\frac BM\lVert y_M\rVert^2
 \quad(M\ge512,\ e\in\mathcal B_{21}).
$$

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
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_{512})+\frac BM
 \lVert\mathsf J_M\widehat q\rVert^2<0.94182110\\
 &\hspace{28mm}(512\le M\le575,\ e\in\mathcal B_{21}).
\end{aligned}
$$

These $64$ exact comparisons use direct Gram solves and remain valid after rounding the anchor bound upward to $42259479/50000000$. They require no new midpoint or another deeper Gram matrix. For all remaining cutoffs, the smaller $1/M$ factor makes the same inverse interval sufficient:

$$
\begin{aligned}
\mathcal F_M(e)&<\frac{42259479}{50000000}
 +\frac{7653857}{500000M}\left(\frac{46459}{20000}\right)^2\\
 &\le\frac{113886220623642617}{115200000000000000}
 <0.98859567<\frac{98869819}{100000000}\\
 &\hspace{28mm}(M\ge576,\ e\in\mathcal B_{21}).
\end{aligned}
$$

Thus $491+64=555$ finite budgets and the infinite tail cover every integer $M\ge21$. Substituting the actual error $q-\widehat q\in\mathcal C_{21}\subseteq\mathcal B_{21}$ gives the same strict bound on actual squared direction error.

Two exact algorithms checked all forty moments, one hundred thirty-nine power moments and positive masses, all $19321$ first-cutoff kernel coefficients, the complete kernels at $512$ and $8192$, all $555$ finite budgets and the centered tail inputs. Power-basis integration, native rational Gram sums, inversion and rank-one inverse updates agree with cyclotomic recursion, binomial reciprocal sums, interpolation and shifted moments, common-denominator Gram sums and fresh fraction-free positive LDL solves at every cutoff. Every Bareiss division is exact, every pivot positive and every solve residual zero. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; the analytic identities, measurable membership and matrix inequalities are supplied by the manual proof above.

This certificate in a fixed twenty-one-function affine space supplies no growing-dimensional density limit and makes no comparison between the actual errors of the two midpoints. The earlier first-order enclosure retains its endpoint obstruction; the cubic repair obtains complete error control by redefining the enclosure and midpoint, without removing the first-cutoff kernel sign change.

### M.8.7.3.5 Twenty-two functions: an unchanged period still requires forty-two new moments {#sec-appm-nyman-k22-signed-obstruction}

Control of all cutoffs in a fixed dimension need not survive adding another function. Retain the cubic reciprocals for the twenty- and twenty-one-function constructions, then add a first-order reciprocal for $\Phi_{22}$. The entire new error box still has subunit anchor energy, yet one allowed shared endpoint exceeds one in complete error at the first cutoff. Redefine the objects below in the twenty-two-function space, preserving every earlier proof at its own midpoint. This remains a **manual derivation, not formalized in Lean**.

Let $Tc=\sum_{k=1}^{22}c_k\rho_k$, $a_k=1/k$, and give $Z_0$ the columns $e_k-e_1/k$, $2\le k\le22$. The constraint $a^{\top}c=1$ is affine, not unit Hilbert norm. Redefine

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{22},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&A&=\lim_M A_M,\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
\mathsf J_M&=A_M^{-1},\\
B&=\sum_{k=2}^{22}\left(\frac{k-1}{k}\right)^2,&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

Bounded residues and telescoping prove convergence and the tail bound. Descending elimination again proves independence of the first twenty-one residue rows: coordinate twenty-two gives $\sum_{j=1}^{21}jc_j=0$, the others give $\sum_j\lfloor j/k\rfloor c_j=0$, and elimination descends from $k=21$ to $2$. Thus $A_M$ is positive definite exactly when $M\ge22$, and $A$ is positive definite.

Retain the preceding $P_k,R_k,K,G^{\pm}$, and let $H_{21,3}^{\pm}$ be the entire reciprocal product specified in the preceding subsection. The new factor is bounded using $(1+x)\Phi_{22}=1+x^{11}$: on $[0,1]$, the inequalities $1+x\le2$ and $x^{11}\le x$ give $1/2\le\Phi_{22}\le1$. Hence

$$
\begin{aligned}
\Phi_{22}&=\sum_{r=0}^{10}(-x)^r,&z&=1-\Phi_{22}\in[0,1/2],\\
h_{22}^-&=1+z,&h_{22}^+&=1+z+2z^2,\\
\Phi_{22}h_{22}^-&=1-z^2,&\Phi_{22}h_{22}^+-1&=z^2(1-2z)\ge0,\\
S_{22}&=S_{21}\Phi_{22}=\prod_{d=2}^{22}\Phi_d,&
H_{22}^{\pm}&=H_{21,3}^{\pm}h_{22}^{\pm},\\
H_{22}^-&\le1/S_{22}\le H_{22}^+,&Q_k&=R_kS_{22}/P_k\quad(2\le k\le22).
\end{aligned}
$$

All twenty factor pairs are nonnegative; the coefficient $11/5$ for $\Phi_{21}$ is retained. Every $P_k$ divides $S_{22}$, $Q_k>0$, $\deg S_{22}=149$, $\deg Q_k=148$, $S_{22}(1)=232792560$, and $H_{22}^-,H_{22}^+$ have degrees $1301,1450$. The residue period remains $\operatorname{lcm}(1,\ldots,22)=232792560$, but the integral inputs change. The same generating identity gives $q=\int_0^1Q(x)K(x)/S_{22}(x)\,dx$. Redefine

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{22}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{22}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt.
\end{aligned}
$$

The pointwise enclosure gives $L\le K(t^4)/S_{22}(t^4)\le U$. Both $D,m$ have degree $5815$, and all forty-two component moment integrands have degree at most $6410$. Retain the full Jacobian $4t^3$ and integrate every monomial exactly. All twenty preceding midpoint coordinates change, and one is added. No nesting of error sets or ordering of actual errors across dimensions is asserted.

Redefine the shared error and its box in the degree-one-hundred-forty-eight Bernstein basis:

$$
\begin{aligned}
\beta_i(x)&=\binom{148}{i}x^i(1-x)^{148-i}\quad(0\le i\le148),&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0,&b&=Z\omega,\\
\mathcal C_{22}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{22}&=\{Z\eta:|\eta_i|\le\omega_i\},&
q-\widehat q&\in\mathcal C_{22}\subseteq\mathcal B_{22},&\pm b&\in\mathcal C_{22}.
\end{aligned}
$$

The inequality $D(0)>0$, continuity and interior positivity of the basis prove strict positivity of all $149$ masses. Coordinatewise integration gives box inclusion; constant $\xi=\pm1$ gives the endpoints. The measurable ratio for the actual error remains $(K(t^4)/S_{22}(t^4)-m)/D$, set to zero where $D=0$, where its numerator also vanishes.

### M.8.7.3.6 Finite Moebius inversion reads off the negative corner

Put $\mathsf H=Z^{\top}\mathsf J_{22}Z$. Exactly $94$ of its $22201$ coefficients are negative, with minimum at the corner:

$$
\begin{aligned}
\Gamma_{22}(x,y)&=Q(x)^{\top}\mathsf J_{22}Q(y),\\
\Gamma_{22}(0,1)&=\mathsf H_{0,148}=-14751528,\\
\Gamma_{22}(1/1024,1023/1024)&<0,&\Gamma_{22}(x,x)&>0\quad(0\le x\le1).
\end{aligned}
$$

The continuous kernel therefore changes sign while remaining a positive semidefinite Gram kernel; pointwise nonnegativity is what fails. Its corner also has an arithmetic proof independent of quadrature precision. Give $V$ the rows $v_1,\ldots,v_{21}$, set $W=\operatorname{diag}(1/[j(j+1)])$, and solve $V^{\top}\gamma=Q(1)$. Since $A_{22}=V^{\top}WV$ and $Q(0)=v_1$, the corner is $\Gamma_{22}(0,1)=2\gamma_1$.

Multiply residue coordinate $k$ by $k$, then eliminate $\sum_jj\gamma_j$ using coordinate twenty-two. Set $C_k=\sum_{j=k}^{21}\gamma_j$, $C_{22}=0$ and $\mathcal L=232792560$. Then

$$
\begin{aligned}
G(k)&:=\sum_{j=1}^{21}\lfloor j/k\rfloor\gamma_j
 =\frac{\mathcal L}{2}(22/k-1)
 =\sum_{r\le\lfloor21/k\rfloor}C_{rk}\quad(1\le k\le21),\\
C_k&=\frac{\mathcal L}{2}
 \sum_{r\le\lfloor21/k\rfloor}\mu(r)\left(\frac{22}{kr}-1\right),\\
C_1&=224862528,&C_2&=232238292,\\
\gamma_j&=C_j-C_{j+1},&\gamma_1&=-7375764,&2\gamma_1&=-14751528.
\end{aligned}
$$

At $k=1$ the first line is the coordinate-twenty-two identity itself. The second line follows by finite divisor Moebius inversion, and every original residue-coordinate residual is zero. It uses no polynomial quadrature or matrix inverse. Refining reciprocals cannot change this fixed kernel's negative corner.

For any $e=Z\eta\in\mathcal B_{22}$, take absolute values termwise and retain the cost of all ordered negative entries:

$$
\begin{aligned}
E&=b^{\top}\mathsf J_{22}b,&
W_{\mathrm{abs}}&=\sum_{i,j}|\mathsf H_{ij}|\omega_i\omega_j
 =E+2\sum_{\mathsf H_{ij}<0}(-\mathsf H_{ij})\omega_i\omega_j,\\
e^{\top}\mathsf J_{22}e&\le W_{\mathrm{abs}},\\
0.95212673&<E<0.95212674,\\
0.00000184&<W_{\mathrm{abs}}-E<0.00000185,\\
0.95212857&<W_{\mathrm{abs}}<0.95212858<1.
\end{aligned}
$$

Every finite decimal denotes an exact rational. This sufficient anchor bound for the entire box claims no attainment and does not yet control complete direction error.

### M.8.7.3.7 Complete error exceeds one: inverse sandwiches and a short vector certify the same obstruction

For this new midpoint define

$$
\begin{aligned}
y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,&w_*&=T(e_1-Z_0A^{-1}q),\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

Completing the affine square proves that $w_*$ is the unique minimum-norm direction in this fixed twenty-two-function space. The final line identifies only the actual error; other $e$ compare with the synthetic direction $T(e_1-Z_0A^{-1}(\widehat q+e))$.

Set $N=4096$, $A_+=A_N+(B/N)I$, $y=\mathsf J_{22}\widehat q$ and $u_\sigma=\widehat q+\sigma b$. Expand the entire quadratic, then use $A_N\preceq A\preceq A_+$ and inverse order:

$$
\begin{aligned}
\lambda_\sigma&=y^{\top}A_Ny-2y^{\top}u_\sigma+u_\sigma^{\top}A_+^{-1}u_\sigma,\\
\upsilon_\sigma&=y^{\top}A_+y-2y^{\top}u_\sigma+u_\sigma^{\top}\mathsf J_Nu_\sigma,\\
\lambda_\sigma&\le\mathcal F_{22}(\sigma b)\le\upsilon_\sigma.
\end{aligned}
$$

Both sides retain exactly the same mixed term. Exact outward intervals are

| $\sigma$ | Interval for $\lambda_\sigma$ | Interval for $\upsilon_\sigma$ |
| --- | --- | --- |
| $-1$ | $(1.03454144,1.03454145)$ | $(1.06109192,1.06109193)$ |
| $+1$ | $(0.77857390,0.77857391)$ | $(0.85079336,0.85079337)$ |

Thus $-b\in\mathcal C_{22}$ and $\mathcal F_{22}(-b)>31/30>1$. This refutes complete error below one for every integer $M\ge22$ and every $e\in\mathcal C_{22}$, and the corresponding box claim. Box enlargement does not cause the obstruction. A deeper Gram sandwich cannot repair this strict lower bound with the midpoint and error set unchanged.

A shallower certificate needs only a short rational vector. A positive square gives $u^{\top}A^{-1}u\ge2u^{\top}s-s^{\top}As$. For $u=\widehat q-b$, the tail bound implies

$$
\mathcal F_{22}(-b)\ge
y^{\top}A_Ny-2y^{\top}u+2u^{\top}s-s^{\top}(A_N+(B/N)I)s.
$$

Choose

$$
s=\frac1{1000}(-6,-10,-10,-10,-4,-20,3,2,-1,-19,28,
25,32,32,33,35,38,43,56,78,131)^{\top}.
$$

At $N=256$ the right side lies in $(1.02633467,1.02633468)$, already above $41/40>1$; at $N=1024$ it lies in $(1.03289714,1.03289715)$. Direct summation of squared residue-row pairings reproduces exactly the same value at the latter cutoff. This lower bound needs no deep-cutoff inverse-matrix certificate: given the new moments, it replays with the first-cutoff solve and twenty-one small rational coordinates. The vector comes from rounding $A_+^{-1}u$ to thousandths; at $N=4096$ its rounding loss is exactly $(s-A_+^{-1}u)^{\top}A_+(s-A_+^{-1}u)\ge0$ and has not been omitted.

Two exact algorithms checked all forty-two moments, one hundred forty-nine power moments and positive masses, all $22201$ kernel coefficients and both complete endpoint sandwiches. Power-basis integration, native rational Gram sums and inversion agree with cyclotomic recursion, binomial reciprocal sums, rational-node interpolation, shifted moment integration, common-denominator Gram sums and fraction-free positive LDL solves. Every Bareiss division is exact, every pivot positive and every solve residual zero. Signed costs, interior negativity, the short vector and finite Moebius inversion were replayed separately. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; the analytic identities, measurable membership and matrix inequalities are supplied by the manual proof above.

The synthetic endpoint is not the actual analytic error. This supplies no actual-error lower bound, optimal endpoint, comparison of actual errors across midpoints, growing-dimensional Nyman density, zero simplicity or independent RH proof. The derivation does not use the separate frozen classical RH theorem.


### M.8.7.3.8 Cubic reciprocals: complete error control with the same signed kernel {#sec-appm-nyman-k22-cubic-certificate}

A deeper Gram cutoff cannot remove the original midpoint's endpoint obstruction, but a tighter reciprocal enclosure can redefine the midpoint. Replace only the reciprocal for $\Phi_{22}$ by its cubic version, retaining cubic $\Phi_{20},\Phi_{21}$. The following **manual derivation, not formalized in Lean**, bounds complete squared direction error throughout the new Bernstein box by $98619361/100000000<99/100$ for every integer $M\ge22$. The preceding first-order enclosure and its obstruction remain valid at their own midpoint.

Retain $z=1-\Phi_{22}$, with $0<z<1/2$ in the open interval. Define

$$
\begin{aligned}
h_{22,3}^-&=1+z+z^2+z^3,&h_{22,3}^+&=h_{22,3}^-+2z^4,\\
\Phi_{22}h_{22,3}^-&=1-z^4,&\Phi_{22}h_{22,3}^+-1&=z^4(1-2z)\ge0,\\
H_{22,3}^{\pm}&=H_{21,3}^{\pm}h_{22,3}^{\pm},&
H_{22,3}^-&\le1/S_{22}\le H_{22,3}^+.
\end{aligned}
$$

The factor differences are $h_{22,3}^--h_{22}^-=z^2(1+z)>0$ and $h_{22}^+-h_{22,3}^+=z^2(1+z)(1-2z)>0$, so the product enclosure strictly tightens on $(0,1)$. The new product degrees are $1321,1470$; in particular, the $\Phi_{21}$ coefficient remains $11/5$.

Within this subsection only, replace $H_{22}^{\pm}$ by $H_{22,3}^{\pm}$ in the preceding twenty-two-function integrals, redefining $L,U,D,m,\widehat q,b,\omega,\mathcal C_{22},\mathcal B_{22},y_M,r_M,\mathcal F_M$; retain $A_M,A,\mathsf J_M,B,Q,Z,q,w_*$. Both $D,m$ have degree $5895$, and the forty-two component moment integrands have degree at most $6490$. Retain the Jacobian $4t^3$ and integrate termwise exactly: all twenty-one midpoint coordinates change, and every component interval is strictly nested in its predecessor. Center movement is checked separately by arithmetic, rather than inferred from nesting.

The new width strictly decreases in the open interval, with $D(0)>0$. The same measurable ratio and Bernstein nonnegativity prove $q-\widehat q\in\mathcal C_{22}\subseteq\mathcal B_{22}$, $\pm b\in\mathcal C_{22}$, and $0<\omega_{\mathrm{new},i}<\omega_{\mathrm{old},i}$ for all $149$ masses. Retain the cubic repair's signed definition $W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j$, giving $e^{\top}Je\le W(J)$. The $94$ negative first-cutoff coefficients and corner $-14751528$ are unchanged. Strictly smaller masses lower $W(J)$ for fixed $J$, without comparing actual errors across midpoints.

Use the finite-budget and centered-inverse inequalities proved in the [twenty-one-function cubic repair](#sec-appm-nyman-k21-cubic-certificate), now computing everything in twenty-one coordinates. Take the same $N=8192$, inverse-interval anchor $512$ and lower-bound cutoff $16384$, redefining $L_0,\mathcal D_0,R_0,y_c$ by those formulas. Exact outward comparisons give:

| Quantity | Strict rational upper bound |
| --- | --- |
| $W(\mathsf J_{22})$ | $1397953/1562500$ |
| $W(\mathsf J_{8192})$ | $21328173/25000000$ |
| $W(\mathsf J_{512})$ | $21356349/25000000$ |
| $B$ | $16218871/1000000$ |
| $R_0$ | $314$ |
| $\widehat q^{\top}\mathcal D_0\widehat q$ | $121653/25000000$ |
| $\lVert y_c\rVert$ | $1747/1000$ |
| $\sqrt{314\cdot121653/25000000}$ | $6181/5000$ |
| $\lVert y_M\rVert\ (M\ge512)$ | $23651/10000$ |

Every coefficient of the latter two deeper kernels exceeds $47/25$, by direct computation rather than Gram positivity. The finite budgets retain the complete mixed term $-2d_M^{\top}e$ for $d_M=y_M-y_N$, using its absolute linear cost $2\sum_i\omega_i|(Z^{\top}d_M)_i|$ individually. Check all $490$ budgets for $22\le M\le511$. After rounding only $W(\mathsf J_N)$ upward to its tabulated bound, the unique maximum occurs at $M=22$ and lies strictly in $(0.98619360,0.98619361)$. This maximizes sufficient budgets, not actual errors or shared endpoints.

The centered-inverse proof is independent of dimension and requires no matrix commutation; the last table entry follows from $1747/1000+(6181/5000)/2=23651/10000$. Using this uniform norm directly from $512$ gives only a sufficient upper bound in $(1.03144823,1.03144824)$, which cannot certify an endpoint obstruction. Keep the same midpoint and inverse interval, and compute $W(\mathsf J_{512})+(B/M)\lVert\mathsf J_M\widehat q\rVert^2$ individually for $512\le M\le703$. All $192$ budgets remain below $0.95885265$ even after rounding the anchor bound upward to its table entry. The remaining infinite tail satisfies

$$
\begin{aligned}
\mathcal F_M(e)&<\frac{21356349}{25000000}
 +\frac{16218871}{1000000M}\left(\frac{23651}{10000}\right)^2\\
 &\le\frac{69211825427714671}{70400000000000000}
 <0.98312253<\frac{98619361}{100000000}\\
 &\hspace{28mm}(M\ge704,\ e\in\mathcal B_{22}).
\end{aligned}
$$

Thus $490+192=682$ finite comparisons and the infinite tail cover every integer $M\ge22$. Substitute actual-error membership into the completed-square identity to obtain the same bound $\lVert Tr_M-w_*\rVert_2^2<98619361/100000000$. No cutoff monotonicity is assumed and no mixed term is dropped.

Power-basis integration, rational inversion and rank-one inverse updates agree with cyclotomic recursion, binomial reciprocal sums, interpolation and shifted moments, common-denominator Gram sums and fresh fraction-free positive LDL solves at every cutoff. They check all $42$ moments, $149$ power moments and positive masses, all $22201$ first-cutoff kernel coefficients, both complete deeper kernels, $682$ finite budgets and the centered tail inputs. Every Bareiss division is exact, every pivot positive and every solve residual zero. These are two algorithms by the same worker, neither independent arithmetic review nor Lean verification; measurable membership and matrix inequalities are supplied by the manual argument above.

This certificate in a fixed twenty-two-function space supplies no growing-dimensional density limit, zero simplicity, ordering of actual errors across midpoints or independent RH proof. It does not use the separate frozen classical RH theorem. We now return to the fourteen-function objects to finish their finite-budget and infinite-tail argument.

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
