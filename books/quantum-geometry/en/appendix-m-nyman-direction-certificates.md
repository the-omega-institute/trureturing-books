# M.8 Complete error certificates for rational Nyman directions {#sec-appm-nyman-direction-certificates}

[Shared-kernel positivity](appendix-m-nyman-kernel-positivity.md) determines exact worst energies on finite error sets, but the actual direction also depends on the truncated Gram matrix. First put both into one budget: recompute rational midpoints for eight, nine and ten functions, use finitely many continuum kernel certificates for the smaller cutoffs, and control the entire infinite tail by an inverse sandwich. Each construction starts at its first invertible cutoff. The eleven-function example further separates an enclosure obstruction from actual direction error: a broad enclosure allows the full direction quadratic to exceed one; tightening the new denominator's reciprocal bounds and recomputing the midpoint, together with finite Gram blocks and an inverse sandwich, bounds the actual squared error below $3579/4000$ from the first invertible cutoff onward. The twelve-function extension shows that even when an added function leaves the residue period unchanged, the rational midpoint must still be recomputed; the same method first gives a squared-error bound of $143767/160000<9/10$ at every invertible cutoff, then uses convexity and composite quadrature with separately recomputed midpoints to tighten the guarantees to $93779/128000<3/4$ and $33/50<2/3$. The thirteen-function cubic reciprocal enclosure exposes a precision boundary: the shared kernel stays positive while an allowed endpoint has full direction quadratic above one; this is not a lower bound for the true anchor error. [The fourteen-function signed-kernel certificate](appendix-m-nyman-signed-kernel-certificates.md) further separates kernel positivity from complete direction control: integrated absolute Bernstein coefficients repair a sign-changing first-cutoff kernel and give squared error below $9991/10000$ for every $M\ge14$.

All new calculations here are **manual derivations, not separately checked by Lean**. Retain $P_k=1+x+\cdots+x^{k-1}$, $R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$, $S_7=P_3P_4P_5(1-x+x^2)P_7$, and the logarithmic kernel $K(x)=(\int_0^1x^s\,ds-x)/(1-x)$, with endpoint values $K(0)=0$ and $K(1)=1/2$. The seven-function reciprocal products $H_7^\pm$ retain their explicit factor definitions from the preceding section. Each new denominator factor is added below while both midpoint and width are recomputed.

## M.8.1 Eight functions from the first cutoff {#sec-appm-nyman-k8-direction-certificate}

**Cancel factors before certifying the direction (manual derivation, not formalized).** Adding a function changes the residue vector, Gram matrix and actual minimum direction together, so the seven-function error values cannot be reused. Yet when the period doubles from $420$ to $840$, the canceled denominator gains only $1+x^4$. We reconstruct the rational midpoint and prove that the eight-function direction has squared error below $37/40$ at every invertible cutoff. Retain the preceding $P_k,R_k,K$ and define

$$
\begin{aligned}
S_8&=S_7(1+x^4),&g_8&=P_{840}/S_8,&
Q_{8,k}&=R_kS_8/P_k\quad(2\le k\le8),\\
v_j^{(8)}&=((j\bmod k)/k)_{k=2}^8,&
V_8&=\sum_{j=1}^{840}v_j^{(8)}x^{j-1}=g_8Q_8,\\
A_M^{(8)}&=\sum_{j=1}^{M-1}\frac{v_j^{(8)}(v_j^{(8)})^{\top}}{j(j+1)},&
\mathsf J_M^{(8)}&=(A_M^{(8)})^{-1},&A^{(8)}&=A_\infty^{(8)},\\
B_8&=\sum_{k=2}^8((k-1)/k)^2=\frac{2887109}{705600}<\frac{41}{10}.&&&
\end{aligned}
$$

Here $R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$. Since $P_8=P_4(1+x^4)$, each quotient $S_8/P_k$ is a polynomial; $S_8$ has degree $21$ and $Q_{8,k}$ degree $20$. Periodic residue summation gives the factorization, which can also be checked by multiplication. All denominators and $Q_{8,k}$ are strictly positive on $[0,1]$.

**A rational enclosure for the new factor.** Denote the preceding seven-function products by $H_7^-,H_7^+$ and set

$$
\begin{aligned}
z_8&=(1-x^4)/2,&h_8^-&=(1+z_8)/2,&h_8^+&=h_8^-+z_8^2,\\
H_8^-&=H_7^-h_8^-,&H_8^+&=H_7^+h_8^+,&
H_8^-&\le1/S_8\le H_8^+,\\
D_8&=(H_8^+-xH_8^-)/4,&B_8^0&=(H_8^++xH_8^-)/4,\\
b_8&=\int_0^1D_8Q_8\,dx,&\widehat q_8&=\int_0^1B_8^0Q_8\,dx,&
q_8&=\int_0^1Q_8K/S_8\,dx.
\end{aligned}
$$

The new reciprocal bounds follow from $0\le z_8\le1/2$ and

$$
(1+x^4)h_8^-=1-z_8^2,\qquad
(1+x^4)h_8^+-1=x^4z_8^2\ge0.
$$

Together with $x/2\le K\le1/2$, these give $D_8\ge0$ and

$$
q_8-\widehat q_8\in\mathcal C_8
 :=\left\{\int_0^1D_8Q_8\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

On $[0,1)$ one has $D_8>0$. The midpoint and half-width both have degree $42$, and the fourteen component integrands have degree at most $62$. Integrating each monomial $x^n$ as $1/(n+1)$ determines every rational input exactly; the old seven-function midpoint is not reused.

**Negative monomial coefficients do not prevent kernel positivity.** Write $Q_8=U_8(1,x,\ldots,x^{20})^{\top}$. Direct computation gives

$$
\mathsf J_8^{(8)}=\begin{pmatrix}
14&-2&-10&4&-8&4&36/35\\
-2&20&-8&2&-16&2&88/35\\
-10&-8&40&-22&16&-2&-648/35\\
4&2&-22&52&-34&2&-52/35\\
-8&-16&16&-34&92&-46&-176/35\\
4&2&-2&2&-46&100&-2012/35\\
36/35&88/35&-648/35&-52/35&-176/35&-2012/35&109152/1225
\end{pmatrix}.
$$

The first Gram matrix is a positively weighted sum of outer products of the seven vectors $v_1^{(8)},\ldots,v_7^{(8)}$, and multiplying it by the displayed matrix gives the identity. It is therefore positive definite, as are all later Gram matrices. The minimum entry of the monomial coefficient matrix $U_8^{\top}\mathsf J_8^{(8)}U_8$ is $-46/35$, so that coefficient test fails. Instead use the degree-twenty Bernstein basis:

$$
\begin{aligned}
\beta_i(x)&=\binom{20}{i}x^i(1-x)^{20-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{20}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_8&=U_8\mathcal R,&H_M^{(8)}&=Z_8^{\top}\mathsf J_M^{(8)}Z_8.
\end{aligned}
$$

Rational matrix multiplication gives $\min_{i,j}(H_8^{(8)})_{ij}=2$ and $\min_{i,j}(H_M^{(8)})_{ij}>9/5$ for every integer $8\le M\le39$. The nonnegative basis functions sum to one, proving strict kernel positivity on the whole square at these finite cutoffs. The preceding Fubini energy-gap argument therefore gives

$$
E_M^{(8)}:=\max_{e\in\mathcal C_8}e^{\top}\mathsf J_M^{(8)}e
 =b_8^{\top}\mathsf J_M^{(8)}b_8\qquad(8\le M\le39).
$$

At these cutoffs the maximizing vectors are exactly $\pm b_8$; equality forces one constant sign for the common function $\xi$ almost everywhere for $D_8(x)\,dx$. This concerns the entire shared set, without choosing the component error signs independently.

**The actual direction and all later cutoffs.** Replace the function count by eight in the preceding synthesis construction: $Tc=\sum_{k=1}^8c_k\rho_k$, $Z_0=[e_k-e_1/k]_{k=2}^8$, $w_*^{(8)}=T(e_1-Z_0(A^{(8)})^{-1}q_8)$ and $r_M^{(8)}=e_1-Z_0\mathsf J_M^{(8)}\widehat q_8$. The same zero-tail, stationarity and variational arguments apply. With $y_M^{(8)}=\mathsf J_M^{(8)}\widehat q_8$, they give

$$
\begin{aligned}
\lVert Tr_M^{(8)}-w_*^{(8)}\rVert_2^2
 &\le e^{\top}\mathsf J_M^{(8)}e+
 \frac{B_8}{M}\lVert y_M^{(8)}\rVert_2^2,\qquad e=q_8-\widehat q_8,\\
C_M^{(8)}&:=E_M^{(8)}+\frac{B_8}{M}\lVert y_M^{(8)}\rVert_2^2
 <\frac{37}{40}\qquad(8\le M\le39).
\end{aligned}
$$

The last line comprises $32$ individual exact rational comparisons, whose inputs are completely determined by the displayed polynomials, finite Gram sums and inverses. At $M=8$, more specific strict bounds are

$$
\begin{aligned}
\frac{26765}{100000}&<E_8^{(8)}<\frac{26766}{100000},&
\frac{41791}{100000}&<\widehat q_8^{\top}\mathsf J_8^{(8)}\widehat q_8<\frac{41792}{100000},\\
\frac{92306}{100000}&<C_8^{(8)}<\frac{92307}{100000}<\frac{37}{40}.
\end{aligned}
$$

A finite table cannot cover every later cutoff. Put $L_{256}^{(8)}=(A_{256}^{(8)}+(B_8/256)I)^{-1}$ and $\mathsf D=\mathsf J_{32}^{(8)}-L_{256}^{(8)}$. The Gram-tail bound and inverse order give, for every $M\ge32$,

$$
\begin{aligned}
0&\preceq\Delta_M:=\mathsf J_{32}^{(8)}-\mathsf J_M^{(8)}\preceq\mathsf D,\\
\lVert y_{32}^{(8)}\rVert_2^2&<\frac34<\left(\frac9{10}\right)^2,&
\operatorname{tr}\mathsf D&<111,&
\widehat q_8^{\top}\mathsf D\widehat q_8&<\frac9{400},&E_{32}^{(8)}&<\frac6{25}.
\end{aligned}
$$

The four numerical bounds again use finite rational arithmetic. The square of a positive semidefinite matrix is bounded by its trace times itself, so

$$
\begin{aligned}
\lVert\Delta_M\widehat q_8\rVert_2^2
 &\le(\operatorname{tr}\mathsf D)\widehat q_8^{\top}\mathsf D\widehat q_8
 <\frac{999}{400}<\left(\frac85\right)^2,\\
\lVert y_M^{(8)}\rVert_2&<\frac9{10}+\frac85=\frac52,\\
\lVert Tr_M^{(8)}-w_*^{(8)}\rVert_2^2
 &<\frac6{25}+\frac{41}{10M}\left(\frac52\right)^2
 \le\frac{1409}{1600}<\frac{37}{40}\qquad(M\ge40).
\end{aligned}
$$

The last line requires only $e^{\top}\mathsf J_M^{(8)}e\le e^{\top}\mathsf J_{32}^{(8)}e\le E_{32}^{(8)}$, without assuming positivity of every later kernel. Combining it with the finite comparisons gives squared error below $37/40<1$ for every integer $M\ge8$. For $M<8$, the Gram rank is at most $M-1<7$, so the matrix is singular. The new reciprocal factor, Bernstein certificate and recomputed midpoint thus cover the first invertible cutoff and the entire tail. This remains a manual error certificate in a fixed eight-function space; it supplies no error sequence tending to zero as the number of functions grows and proves neither Nyman density nor an independent RH route.

## M.8.2 Nine functions: a finite peak and an infinite tail {#sec-appm-nyman-k9-direction}
\nThe nine-function actual squared direction error is below $17659/20000$ for every integer $M\ge9$. The sufficient budget peaks at $M=12$, so success at the first cutoff cannot replace intermediate comparisons. The complete midpoint, finite kernel comparisons and inverse sandwich are in [finite Gram tails](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k9-finite-tail).

## M.8.3 Ten functions: retain one omitted cell {#sec-appm-nyman-k10-direction}
\nWhen the ten-function scalar tail budget fails, retaining the first omitted residue cell exactly while keeping the recomputed midpoint gives actual squared direction error below $191/200$ for every integer $M\ge10$. The full proof is in [the retained-cell repair](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k10-retained-cell). The eleven-function obstruction below instead concerns the full quadratic and cannot be removed solely by improving the tail budget.

## M.8.4 Eleven functions: an enclosure obstruction and its repair {#sec-appm-nyman-k11-enclosure-obstruction}

**Distinguish the actual error from errors allowed by the enclosure (manual derivation, not formalized).** In the ten-function example, retaining one omitted cell repaired the sufficient budget. The following obstruction is different: a specified eleven-function enclosure contains an endpoint that fails the target even with the full infinite Gram matrix. This endpoint is merely a vector in a relaxed set; it does not establish that the actual Nyman direction error exceeds one.

Retain the fractional-part functions $\rho_k(t)=\{1/(kt)\}$ and, in this subsection, set

$$
\begin{aligned}
Tc&=\sum_{k=1}^{11}c_k\rho_k,&
a&=(1,1/2,\ldots,1/11)^{\top},&
Z_0&=[e_k-e_1/k]_{k=2}^{11},\\
v_j&=((j\bmod k)/k)_{k=2}^{11},&
A_M&=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\sum_{j=1}^{\infty}\frac{v_jv_j^{\top}}{j(j+1)},\\
\mathsf J_M&=A_M^{-1},&
q&=Z_0^{\top}H_0e_1,&
B&=\sum_{k=2}^{11}\left(\frac{k-1}{k}\right)^2
 =\frac{1001726801}{153679680}.
\end{aligned}
$$

Here $H_0=[\int_0^1\rho_k\rho_l\,dt]_{k,l=1}^{11}$. The functions $TZ_0$ equal $v_j$ on each open cell $1/(j+1)<t<1/j$ and vanish for $t>1$; cell endpoints do not affect the integrals. The vectors $v_1,\ldots,v_{10}$ are independent: if $\sum_{j=1}^{10}c_jv_j=0$, coordinate $k=11$ gives $\sum_jjc_j=0$, so the other coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending from $k=10$ to $2$ successively forces $c_{10}=\cdots=c_2=0$, and then $c_1=0$. Thus $M=11$ is the first invertible cutoff and $A$ is also strictly positive definite. Cauchy--Schwarz and telescoping yield

$$
0\preceq A-A_N\preceq\frac BN I\qquad(N\ge11).
$$

**Fix the enclosure being tested.** Define the positive factors

$$
\begin{aligned}
C&=1-x+x^2,&F_8&=1+x^4,&F_9&=1+x^3+x^6,\\
F_{10}&=1-x+x^2-x^3+x^4,&
S_{11}&=P_3P_4P_5CP_7F_8F_9F_{10}P_{11},\\
Q_k&=R_kS_{11}/P_k\quad(2\le k\le11),&
g&=P_{27720}/S_{11}.
\end{aligned}
$$

All quotients are polynomials. Indeed, $S_{11}=\prod_{d=2}^{11}\Phi_d$, each $d$ divides $27720$, and $P_k=\prod_{d\mid k,\ d>1}\Phi_d$. Thus $S_{11}$ has degree $41$, every $Q_k$ has degree $40$, and the period factorization and anchor are

$$
\sum_{j=1}^{27720}v_jx^{j-1}=gQ,\qquad
q=\int_0^1\frac{QK}{S_{11}}\,dx.
$$

The second identity uses the [positive Laplace representation in the finite-tail proof](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k9-finite-tail) and period cancellation. Write $F_{10}=1-z_{10}$, where $z_{10}=x(1-x)(1+x^2)\in[0,1/2]$; the other factors are visibly positive. Consequently every $Q_k$ is strictly positive on $[0,1]$.

Specify each reciprocal bound so that the obstruction can be recomputed:

$$
\begin{aligned}
z_p&=1-P_p/p,&h_p^-&=(1+z_p)/p,&
h_p^+&=h_p^-+z_p^2\quad(p=3,4,5,7,11),\\
z_C&=x(1-x),&h_C^-&=1+z_C,&
h_C^+&=h_C^-+\tfrac43z_C^2,\\
z_F&=1-F/c,&h_F^-&=(1+z_F)/c,&
h_F^+&=h_F^-+z_F^2\quad((F,c)=(F_8,2),(F_9,3)),\\
h_{10}^-&=1+z_{10},&&&
h_{10}^+&=h_{10}^-+2z_{10}^2.
\end{aligned}
$$

For each factor $f=c(1-z)$, the identity $1/f-(1+z)/c=z^2/f$ proves these bounds: control the remainder with $P_p,F_8,F_9\ge1$, $C\ge3/4$, or $F_{10}\ge1/2$, respectively. Let $H^\pm$ be the products of the nine corresponding bounds. Then $0<H^-\le1/S_{11}\le H^+$. Define

$$
\begin{aligned}
D&=(H^+-xH^-)/4,&m&=(H^++xH^-)/4,\\
b&=\int_0^1DQ\,dx,&\widehat q&=\int_0^1mQ\,dx,\\
\mathcal C&=\left\{\int_0^1DQ\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The bounds $x/2\le K\le1/2$ place the true error $q-\widehat q$ in $\mathcal C$. Also $D>0$ on $[0,1)$ and $\pm b\in\mathcal C$. Both $D$ and $m$ have degree $82$; the twenty moment integrands have degree at most $122$. Integrating each monomial by $\int_0^1x^n\,dx=1/(n+1)$ therefore specifies all inputs as exact rational numbers.

For the old coordinates $2\le k\le10$, the true integrands still satisfy $Q_k/S_{11}=R_k/P_k$. Multiplying separate reciprocal lower and upper bounds does not preserve this cancellation: adding $P_{11}$ changes the midpoint and width even though the first nine true anchor coordinates remain unchanged. This is precisely where extrapolation from the ten-function certificate fails.

**The kernel stays strictly positive, but its worst energy is too large.** Write $Q=U(1,x,\ldots,x^{40})^{\top}$ and set

$$
\begin{aligned}
\beta_i(x)&=\binom{40}{i}x^i(1-x)^{40-i},&
\mathcal R_{ki}&=
\begin{cases}\binom{i}{k}/\binom{40}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z&=U\mathcal R,&H_{11}&=Z^{\top}\mathsf J_{11}Z,&
\min_{i,j}(H_{11})_{ij}&=2.
\end{aligned}
$$

The last equality is finite rational matrix multiplication. Since $Q=Z\beta$ and $\sum_i\beta_i=1$, it proves $Q(x)^{\top}\mathsf J_{11}Q(y)\ge2$ throughout the square. Fubini gives

$$
\begin{aligned}
E_{11}-e^{\top}\mathsf J_{11}e
&=\int_0^1\!\int_0^1D(x)D(y)
 Q(x)^{\top}\mathsf J_{11}Q(y)[1-\xi(x)\xi(y)]\,dx\,dy\ge0,\\
E_{11}&:=b^{\top}\mathsf J_{11}b
 =\max_{e\in\mathcal C}e^{\top}\mathsf J_{11}e,\\
\frac{108337}{100000}&<E_{11}<\frac{108338}{100000}.
\end{aligned}
$$

The strict kernel lower bound also forces equality only when $\xi$ has one constant sign almost everywhere for $D(x)\,dx$, so the maximizing vectors are exactly $\pm b$. Adding any nonnegative tail allowance cannot lower $E_{11}>1$ below one. By itself, however, this only rejects a sufficient budget.

**An endpoint lower bound for the full direction quadratic.** For any rational midpoint put $y_M=\mathsf J_M\widehat q$ and $r_M=e_1-Z_0y_M$. Synthesized directions satisfying $a^{\top}c=1$ share the tail $1/t$ for $t>1$. Strict convexity and stationarity give the minimum direction

$$
w_*=T(e_1-Z_0A^{-1}q).
$$

The direction difference vanishes on the tail. Expanding its squared norm yields

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q),\\
\mathcal F_M(e)&=(\widehat q+e)^{\top}A^{-1}(\widehat q+e)
 -2y_M^{\top}(\widehat q+e)+y_M^{\top}Ay_M.
\end{aligned}
$$

The quadratic $\mathcal F_M$ has an algebraic definition for any vector $e$; only its value at the true $e=q-\widehat q$ is identified here with the actual direction error. Now fix $M=11$, take the allowed endpoint $e=-b$, and set

$$
\begin{aligned}
u&=\widehat q-b=\int_0^1xH^-Q/2\,dx,&y&=\mathsf J_{11}\widehat q,\\
U_{256}&=A_{256}+(B/256)I,&L_{256}&=U_{256}^{-1}.
\end{aligned}
$$

From $A_{256}\preceq A\preceq U_{256}$ follows $L_{256}\preceq A^{-1}$. Hence

$$
\begin{aligned}
\mathcal F_{11}(-b)
&\ge u^{\top}L_{256}u-2y^{\top}u+y^{\top}A_{256}y
 =:\ell_{\mathrm{rob}},\\
\frac{130312}{100000}&<\ell_{\mathrm{rob}}<\frac{130313}{100000}.
\end{aligned}
$$

These strict comparisons use only the specified rational polynomial integrals, finite Gram sums and positive definite linear solves. Alternatively, take the rational variational witness $z=L_{256}u$: the inequalities $u^{\top}A^{-1}u\ge2z^{\top}u-z^{\top}Az\ge u^{\top}L_{256}u$ give the same lower bound without numerically inverting the infinite matrix. Two exact algorithms, power-basis integration with direct inversion and rational Newton integration with positive LDL decomposition, give the same twenty moments, Bernstein minimum, $E_{11}$ and $\ell_{\mathrm{rob}}$. These are two recomputation methods, not independent review or Lean verification.

Therefore $\sup_{e\in\mathcal C}\mathcal F_{11}(e)>1.30312>1$. This disproves a direction budget below one throughout this specified enclosure; adding any number of exact Gram cells cannot make that universal statement true. The allowed anchor set must change, for example through tighter reciprocal bounds or by retaining more logarithmic-kernel correlations. The endpoint $u$ has not been identified with the true $q$; this argument leaves undetermined whether the actual value $\mathcal F_{11}(q-\widehat q)$ is below one. This local obstruction does not refute Nyman density or decide zero simplicity or an independent RH proof.

**Tighten the reciprocal and recompute the midpoint.** The obstruction concerns the fixed midpoint and error set above. Keep $S_{11},Q,A_M,A,q$ unchanged and replace only the reciprocal enclosure for $P_{11}$; superscript $\sharp$ distinguishes the new rational inputs. Retain $z_{11}=1-P_{11}/11$, but put

$$
\begin{aligned}
h_{11}^{-,\sharp}&=(1+z_{11}+z_{11}^2+z_{11}^3)/11,\\
h_{11}^{+,\sharp}&=h_{11}^{-,\sharp}+z_{11}^4,\\
P_{11}h_{11}^{-,\sharp}&=1-z_{11}^4,&
P_{11}h_{11}^{+,\sharp}-1&=(P_{11}-1)z_{11}^4\ge0.
\end{aligned}
$$

Since $0\le z_{11}<1$ and $P_{11}\ge1$, these are positive lower and upper reciprocal bounds. The other eight factors retain their explicit bounds above. Multiplying the nine new lower and upper bounds gives $H^{-,\sharp},H^{+,\sharp}$, so

$$
\begin{aligned}
0<H^{-,\sharp}&\le1/S_{11}\le H^{+,\sharp},\\
D^\sharp&=(H^{+,\sharp}-xH^{-,\sharp})/4,&
m^\sharp&=(H^{+,\sharp}+xH^{-,\sharp})/4,\\
b^\sharp&=\int_0^1D^\sharp Q\,dx,&
\widehat q^\sharp&=\int_0^1m^\sharp Q\,dx,\\
\mathcal C^\sharp&=\left\{\int_0^1D^\sharp Q\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The bounds $x/2\le K\le1/2$ place the actual error $e^\sharp=q-\widehat q^\sharp\in\mathcal C^\sharp$. Both $D^\sharp,m^\sharp$ now have degree $102$, and the twenty moment integrands have degree at most $142$. Monomial integration completely specifies the new rational midpoint and width; the broad enclosure's midpoint and solve vectors cannot be reused. Define

$$
y_M^\sharp=\mathsf J_M\widehat q^\sharp,\qquad
r_M^\sharp=e_1-Z_0y_M^\sharp\qquad(M\ge11).
$$

**Combine anchor error and the Gram tail in one identity.** Put $T_M=A-A_M$. Since $A_My_M^\sharp=\widehat q^\sharp$, the actual direction-error expansion above becomes

$$
\begin{aligned}
\lVert Tr_M^\sharp-w_*\rVert_2^2
&=(e^\sharp-T_My_M^\sharp)^{\top}A^{-1}
   (e^\sharp-T_My_M^\sharp)\\
&\le(e^\sharp)^{\top}\mathsf J_Me^\sharp
 +(y_M^\sharp)^{\top}T_My_M^\sharp.
\end{aligned}
$$

This bound requires no matrix commutation. Indeed, the quadratic on the left is the supremum over $z$ of $2z^{\top}(e^\sharp-T_My_M^\sharp)-z^{\top}Az$. Split $A=A_M+T_M$: the first part is at most $(e^\sharp)^{\top}\mathsf J_Me^\sharp$, and the second is

$$
-2z^{\top}T_My_M^\sharp-z^{\top}T_Mz
=(y_M^\sharp)^{\top}T_My_M^\sharp
 -(z+y_M^\sharp)^{\top}T_M(z+y_M^\sharp),
$$

which gives the inequality because $T_M\succeq0$. The algebraic bound holds for any error vector; substituting the true $e^\sharp$ gives the claim about the actual synthesized direction.

**Two continuum kernel certificates suffice.** Reuse the Bernstein matrix $Z$ above and set

$$
\begin{aligned}
H_M&=Z^{\top}\mathsf J_MZ,&
E_M^\sharp&=(b^\sharp)^{\top}\mathsf J_Mb^\sharp,\\
\min_{i,j}(H_{11})_{ij}&=2,&
\min_{i,j}(H_{128})_{ij}&>\frac{37}{20},\\
\frac{64831}{100000}&<E_{11}^\sharp<\frac{64832}{100000}<\frac{13}{20},\\
\frac{57421}{100000}&<E_{128}^\sharp<\frac{57422}{100000}<\frac35.
\end{aligned}
$$

These are strict comparisons of finite rational matrices and polynomial moments. The Bernstein basis is nonnegative and sums to one, so the two coefficient minima prove strict kernel positivity throughout $[0,1]^2$, without sampling. The same Fubini argument as for the broad enclosure gives

$$
\max_{e\in\mathcal C^\sharp}e^{\top}\mathsf J_Ne=E_N^\sharp
\qquad(N=11,128).
$$

Since $D^\sharp>0$ on $[0,1)$, equality again occurs only at the two constant-sign endpoints $\pm b^\sharp$. Kernel positivity need not be checked at each intervening cutoff: inverse order gives $\mathsf J_M\preceq\mathsf J_{11}$ for $M\ge11$, and $\mathsf J_M\preceq\mathsf J_{128}$ for $M\ge128$. These are PSD orders, not entrywise comparisons.

**Retain the full finite Gram block at earlier cutoffs.** For $11\le M\le127$ put

$$
C_M=E_{11}^\sharp
 +(y_M^\sharp)^{\top}(A_{256}-A_M)y_M^\sharp
 +\frac B{256}\lVert y_M^\sharp\rVert^2.
$$

The bound $0\preceq A-A_{256}\preceq(B/256)I$ makes $C_M$ an upper bound for the actual squared error. Finite Gram sums and the exact rank-one recurrence

$$
\mathsf J_{m+1}=\mathsf J_m-
 \frac{\mathsf J_mv_mv_m^{\top}\mathsf J_m}
 {m(m+1)+v_m^{\top}\mathsf J_mv_m}.
$$

give all the comparisons. The denominator is strictly positive. Starting at $m=11$, exact comparison of each rational $C_M$ gives the table; every bound holds for each integer in its range.

| Cutoff range | Strict upper bound for $C_M$ |
| --- | --- |
| $M=11$ | $169/200$ |
| $M=12$ | $219/250$ |
| $13\le M\le15$ | $83/100$ |
| $16\le M\le31$ | $4/5$ |
| $32\le M\le63$ | $73/100$ |
| $64\le M\le127$ | $7/10$ |

Among all $117$ cutoffs the unique largest budget is $C_{12}$, with $87519/100000<C_{12}<87520/100000$. This locates the peak of the sufficient budget, not of the actual direction error, and does not assert monotonicity. The actual squared error is therefore below $219/250$ at every one of these cutoffs.

**One inverse sandwich handles the infinite tail.** Set

$$
\begin{aligned}
L&=(A_{2048}+(B/2048)I)^{-1},&
\mathcal D&=\mathsf J_{128}-L,\\
\Delta_M&=\mathsf J_{128}-\mathsf J_M,&
0&\preceq\Delta_M\preceq\mathcal D\qquad(M\ge128).
\end{aligned}
$$

The final line follows from $L\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{128}$. Finite rational arithmetic gives

$$
\lVert y_{128}^\sharp\rVert^2<\left(\frac54\right)^2,\qquad
\operatorname{tr}\mathcal D<115,\qquad
(\widehat q^\sharp)^{\top}\mathcal D\widehat q^\sharp<\frac{23}{2000}.
$$

For any PSD matrix $\Delta$, one has $\Delta^2\preceq(\operatorname{tr}\Delta)\Delta$. Hence

$$
\begin{aligned}
\lVert\Delta_M\widehat q^\sharp\rVert^2
&\le(\operatorname{tr}\mathcal D)
 (\widehat q^\sharp)^{\top}\mathcal D\widehat q^\sharp
 <115\cdot\frac{23}{2000}=\left(\frac{23}{20}\right)^2,\\
\lVert y_M^\sharp\rVert
&\le\lVert y_{128}^\sharp\rVert
 +\lVert\Delta_M\widehat q^\sharp\rVert
 <\frac54+\frac{23}{20}=\frac{12}{5}.
\end{aligned}
$$

Combining the two continuum kernel certificates, the actual-error identity and the Gram tail bound, every $M\ge128$ satisfies

$$
\begin{aligned}
\lVert Tr_M^\sharp-w_*\rVert_2^2
&<\frac35+\frac{131}{20M}\left(\frac{12}{5}\right)^2\\
&\le\frac35+\frac{131}{20\cdot128}\left(\frac{12}{5}\right)^2
 =\frac{3579}{4000}<\frac9{10},
\end{aligned}
$$

using $B<131/20$. Together with $219/250<3579/4000$ in the finite table, this proves the actual squared direction-error bound at every integer $M\ge11$.

The finite comparisons were recomputed by two exact algorithms: power-basis integration, Gaussian inversion and rank-one updates; and rational Newton integration, independent polynomial interpolation and positive LDL decomposition. They checked all twenty moments, both Bernstein kernels, the $117$ finite budgets and the three sandwich quantities, with exact zero residuals for the linear solves. These are two methods by one worker, not independent review or Lean verification. The broad-enclosure obstruction remains valid for its original midpoint and uncertainty set; this construction gives a complete precision guarantee for a different rational midpoint. It concerns a fixed eleven-function space and does not prove density as the function count grows, zero simplicity or completion of an independent RH route.

## M.8.5 Twelve functions: the same period still needs new anchors {#sec-appm-nyman-k12-composite-direction}

**Three midpoints in one space (manual derivation, not formalized).** Adding the twelfth function preserves the residue period but changes the shared enclosure. Fix the true Gram matrix and minimum direction, then recompute three rational midpoints using coarse kernel bounds, convexity and composite quadrature. Their actual squared direction errors at every invertible cutoff are below $143767/160000$, $93779/128000$ and $33/50<2/3$, respectively. These constants compare guarantees, not actual errors at different midpoints.

Extend the function indices of $T,a,Z_0,H_0$ to $1\le k\le12$ and the coordinates of $v_j,Q,q$ to $2\le k\le12$, retaining the definitions of $A_M,A,\mathsf J_M,q$. The first eleven residue vectors are independent: coordinate twelve gives $\sum_jjc_j=0$, the others give $\sum_j\lfloor j/k\rfloor c_j=0$, and descent from $k=11$ to $2$ forces $c_{11}=\cdots=c_2=0$, then $c_1=0$. Thus invertibility holds exactly for $M\ge12$. Set

$$
\begin{aligned}
F_{12}&=1-x^2+x^4,&S_{12}&=S_{11}F_{12}=\prod_{d=2}^{12}\Phi_d,\\
Q_k&=R_kS_{12}/P_k,&q&=\int_0^1QK/S_{12}\,dx,\\
B&=\sum_{k=2}^{12}((k-1)/k)^2=\frac{1130860421}{153679680}<\frac{184}{25},&
0&\preceq A-A_N\preceq\frac BN I\quad(N\ge12).
\end{aligned}
$$

Since $12\mid27720$, the period remains $27720$; $P_{27720}/S_{12}$ is a polynomial, and the same period cancellation proves the anchor formula. The degree of $S_{12}$ is $45$; each $Q_k$ has degree $44$ and is strictly positive on $[0,1]$. For the new reciprocal factor take

$$
\begin{aligned}
z_{12}&=x^2(1-x^2)\in[0,1/4],&F_{12}&=1-z_{12}\ge3/4,\\
h_{12}^-&=1+z_{12},&h_{12}^+&=1+z_{12}+\tfrac43z_{12}^2,\\
H_{12}^-&=H^{-,\sharp}h_{12}^-,&H_{12}^+&=H^{+,\sharp}h_{12}^+.
\end{aligned}
$$

The identity $1/(1-z)-(1+z)=z^2/(1-z)$ proves the new reciprocal bounds. Here $H^{\pm,\sharp}$ is exactly the repaired nine-factor product above, including the cubic lower bound and fourth-power remainder for $P_{11}$, so $0<H_{12}^-\le1/S_{12}\le H_{12}^+$. The true old-coordinate ratios remain $Q_k/S_{12}=R_k/P_k$; separate reciprocal products do not preserve that cancellation, so the old midpoint cannot be reused.

**From coarse kernel bounds to convexity.** The coarse bounds $x/2\le K(x)\le1/2$ give

$$
\begin{aligned}
D_{12}&=(H_{12}^+-xH_{12}^-)/4,&m_{12}&=(H_{12}^++xH_{12}^-)/4,\\
b_{12}&=\int_0^1D_{12}Q\,dx,&\widehat q_{12}&=\int_0^1m_{12}Q\,dx.
\end{aligned}
$$

To sharpen the kernel bounds, enclose the integral of the convex function $s\mapsto t^{2s}$, for $0<t<1$, between its midpoint value $t$ and two-panel trapezoid value $(1+2t+t^2)/4$. Subtract $t^2$, divide by $1-t^2$, extend by continuity to the endpoints, and use rational reciprocal bounds:

$$
\begin{aligned}
\frac{t}{1+t}&\le K(t^2)\le\frac{1+3t}{4(1+t)},&z&=(1-t)/2,\\
g^-(t)&=(1+z+z^2+z^3)/2,&g^+(t)&=g^-(t)+z^4,\\
(1+t)g^-(t)&=1-z^4,&(1+t)g^+(t)-1&=tz^4.
\end{aligned}
$$

Thus $0<g^-\le1/(1+t)\le g^+$. The polynomial kernel bounds remain inside the coarse bounds: use $g^-\ge1/2$ for the lower comparison; multiplying the upper difference by $4(1+t)$ gives $(1-t)[1-t(1+3t)(1-t)^3/16]\ge0$. Define

$$
\begin{aligned}
\ell(t)&=tg^-(t)H_{12}^-(t^2),&u(t)&=\tfrac14(1+3t)g^+(t)H_{12}^+(t^2),\\
\widetilde D&=(u-\ell)/2,&\widetilde m&=(u+\ell)/2,\\
\widetilde b&=\int_0^1 2t\widetilde D(t)Q(t^2)\,dt,&
\widetilde q&=\int_0^1 2t\widetilde m(t)Q(t^2)\,dt.
\end{aligned}
$$

**Composite quadrature tightens the kernel further.** Two-panel midpoint and four-panel trapezoid quadrature for the convex function $s\mapsto t^{4s}$ give the following bounds. Subtract $t^4$, divide by $1-t^4$ and cancel $1-t$; continuity supplies $t=0,1$.

$$
\begin{aligned}
\frac{t+t^3}{2}&\le\int_0^1t^{4s}\,ds
 \le\frac{1+2t+2t^2+2t^3+t^4}{8},\\
\ell_c(t):=\frac{t(1+t+2t^2)}{2(1+t)(1+t^2)}
 &\le K(t^4)\le u_c(t):=\frac{1+3t+5t^2+7t^3}{8(1+t)(1+t^2)},\\
u_c(t)-\ell_c(t)&=\frac{1-t}{8(1+t)}.
\end{aligned}
$$

Before polynomial reciprocal rounding, these bounds are nested in the preceding ones: $\ell_c(t)-t^2/(1+t^2)=t(1-t)/[2(1+t)(1+t^2)]\ge0$, and $(1+3t^2)/[4(1+t^2)]-u_c(t)=(1-t)/[8(1+t)]\ge0$. This does not assert nesting after separate polynomial rounding. Using the same $g^\pm$, define

$$
\begin{aligned}
G^\pm(t)&=g^\pm(t)g^\pm(t^2),\\
L_c(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{12}^-(t^4),\\
U_c(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{12}^+(t^4),\\
D_c&=(U_c-L_c)/2,&m_c&=(U_c+L_c)/2,\\
b_c&=\int_0^1 4t^3D_c(t)Q(t^4)\,dt,&q_c&=\int_0^1 4t^3m_c(t)Q(t^4)\,dt.
\end{aligned}
$$

**One error argument serves all three midpoints.** The factors $2t$ and $4t^3$ are the full Jacobians of $x=t^2$ and $x=t^4$. Write $(\alpha,\eta)=(D_{12},\widehat q_{12}),(\widetilde D,\widetilde q),(D_c,q_c)$, with weights $\omega(t)=1,2t,4t^3$ and substitutions $\phi(t)=t,t^2,t^4$, respectively. Put $b=\int_0^1\omega\alpha Q(\phi)\,dt$; then

$$
e=q-\eta\in\mathcal C_\eta
 :=\left\{\int_0^1\omega(t)\alpha(t)Q(\phi(t))\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

The enclosure proves membership; wherever $\alpha=0$, the error integrand also vanishes, so set $\xi=0$. The three half-width and midpoint degrees are $110,225,455$, and the twenty-two moment integrands have degree at most $154,314,634$, respectively. Integrating each monomial by $\int_0^1t^n\,dt=1/(n+1)$ specifies all rational inputs. Recompute $y_M=\mathsf J_M\eta$ and $r_M=e_1-Z_0y_M$ each time; $w_*=T(e_1-Z_0A^{-1}q)$ stays fixed. The common tail is $1/t$ for $t>1$; normalization means $a^{\top}c=1$, not unit Hilbert norm. Endpoints do not affect the integrals. The preceding stationarity and variational square completion give

$$
\lVert Tr_M-w_*\rVert_2^2
 =(e-(A-A_M)y_M)^{\top}A^{-1}(e-(A-A_M)y_M)
 \le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M.
$$

Write $Q=U(1,x,\ldots,x^{44})^{\top}$, use the degree-$44$ Bernstein basis, set $\mathcal R_{ki}=\binom{i}{k}/\binom{44}{k}$ for $k\le i$ and zero otherwise, and put $Z=U\mathcal R$. Exact rational matrix computation gives

$$
\min_{i,j}(Z^{\top}\mathsf J_{12}Z)_{ij}=2,\qquad
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}>\frac{37}{20}
\quad(N=128,160).
$$

The nonnegative basis functions sum to one, proving kernel positivity on the entire square, including $(\phi(t),\phi(s))$. The Fubini energy gap gives $E_N:=b^{\top}\mathsf J_Nb=\max_{e\in\mathcal C_\eta}e^{\top}\mathsf J_Ne$, attained by the constant-sign endpoints $\pm b$. Other cutoffs use only PSD inverse order, without point sampling or assuming positivity of every later kernel. For the switching cutoff $C$ in the table, the same finite Gram block gives

$$
\lVert Tr_M-w_*\rVert_2^2<C_M:=a_0+
 y_M^{\top}(A_{512}-A_M)y_M+\frac B{512}\lVert y_M\rVert^2
 \quad(12\le M<C),
$$

Here $E_{12}<a_0$. The rank-one inverse recurrence compares every finite budget in the table exactly; each column has its unique largest budget at $C_{12}$. This locates only a peak of sufficient budgets, not a maximum or monotonicity of actual error.

| Rational midpoint $\eta$ | $\widehat q_{12}$ | $\widetilde q$ | $q_c$ |
| --- | --- | --- | --- |
| Switch $C$; finite budgets | $128$; $116$ | $128$; $116$ | $160$; $148$ |
| $a_0$; strict upper bound $a_1$ for $E_C$ | $13/20$; $581/1000$ | $53/100$; $473/1000$ | $251/500$; $9/20$ |
| Strict upper bound for every finite budget | $21/25$ | $7/10$ | $33/50$ |
| Strict interval for $100000C_{12}$ | $(83967,83968)$ | $(69293,69294)$ | $(65810,65811)$ |

Finer shared-energy intervals are: for the coarse bounds, $(E_{12},E_{128})$ lie in $(64563/100000,64564/100000)$ and $(58000/100000,58001/100000)$, respectively; for composite quadrature, $(E_{12},E_{160})$ lie in $(50106/100000,50107/100000)$ and $(44721/100000,44722/100000)$, respectively.

**An inverse sandwich covers infinitely many cutoffs.** For each column define

$$
\begin{aligned}
L&=(A_{4096}+(B/4096)I)^{-1},&\mathcal D_C&=\mathsf J_C-L,\\
L&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_C,&
0&\preceq\Delta_M:=\mathsf J_C-\mathsf J_M\preceq\mathcal D_C\quad(M\ge C).
\end{aligned}
$$

Finite rational calculations give the strict upper bounds below. Here $\nu,\tau,\delta$ satisfy $\lVert y_C\rVert<\nu$, $\operatorname{tr}\mathcal D_C<\tau$ and $\eta^{\top}\mathcal D_C\eta<\delta$. The PSD square estimate and triangle inequality give

$$
\lVert\Delta_M\eta\rVert^2\le
 (\operatorname{tr}\mathcal D_C)\eta^{\top}\mathcal D_C\eta
 <\tau\delta\le h^2,\qquad \lVert y_M\rVert<\nu+h.
$$

| Midpoint | $\nu$ | $\tau$ | $\delta$ | $h$ | $\nu+h$ |
| --- | --- | --- | --- | --- | --- |
| $\widehat q_{12}$ | $51/40$ | $116$ | $99/10000$ | $43/40$ | $47/20$ |
| $\widetilde q$ | $89/80$ | $116$ | $87/10000$ | $81/80$ | $17/8$ |
| $q_c$ | $11/10$ | $110$ | $7/1000$ | $9/10$ | $2$ |

Thus every $M\ge C$ satisfies $\lVert Tr_M-w_*\rVert_2^2<a_1+184(\nu+h)^2/(25M)$; the three columns give, respectively,

$$
\begin{aligned}
\frac{581}{1000}+\frac{184}{25\cdot128}\left(\frac{47}{20}\right)^2
 &=\frac{143767}{160000}<\frac9{10},\\
\frac{473}{1000}+\frac{184}{25\cdot128}\left(\frac{17}{8}\right)^2
 &=\frac{93779}{128000}<\frac34,\\
\frac9{20}+\frac{184\cdot4}{25\cdot160}
 &=\frac{317}{500}<\frac{33}{50}<\frac23.
\end{aligned}
$$

The finite bounds $21/25<143767/160000$, $7/10<93779/128000$ and $C_M<33/50$ for the composite column extend the respective guarantees to every integer $M\ge12$. For the composite column, switching at $C=128$ with the analogous coarse norm sandwich gave an insufficient budget of about $0.69$; extending finite comparisons through $159$ and switching at $160$ repairs that budget without changing the midpoint or enclosure. Failure of that coarse budget is not an actual-error counterexample.

Each column was checked by two exact algorithms: power-basis integration, Gaussian inversion and rank-one updates; and polynomial interpolation, rational Newton integration and positive LDL solves, with exactly zero residuals. The second integration uses $155,315,635$ nodes, respectively; each column checks twenty-two moments, two kernels, every finite budget and the sandwich quantities. Convex-midpoint solve energies at cutoffs $12,128$ lie in $(70385/100000,70386/100000)$ and $(61876/100000,61877/100000)$, respectively; composite-midpoint solve energies at cutoffs $12,160$ lie in $(67576/100000,67577/100000)$ and $(59176/100000,59177/100000)$, respectively. Solve energy means $\eta^{\top}\mathsf J_M\eta$, distinct from shared-error energy.

These remain two methods by the same worker, not independent review or Lean verification. The broad eleven-function obstruction remains valid for its original midpoint. The three certificates here concern direction approximation in a fixed twelve-function space; they establish no density as the dimension grows, zero simplicity or independent RH proof, and do not invoke the frozen classical RH theorem.

## M.8.6 Thirteen functions: enclosure precision and the complete direction error {#sec-appm-nyman-k13-cubic-obstruction}

**Kernel positivity cannot replace anchor accuracy (manual derivation, not formalized).** The twelve-function composite-quadrature certificate does not automatically extend to thirteen functions. With the same kernel enclosure and a cubic reciprocal lower bound for the new denominator, an allowed relaxed anchor already has full squared direction error above $1.40545$ at the first invertible cutoff. This tests a guarantee over the entire error set; it supplies no lower bound for the true anchor error. A quintic reciprocal enclosure brings the worst anchor energy below one but still admits an endpoint with complete direction error above one, so the two tests must remain distinct. Increasing the order to seven and recomputing the midpoint gives complete squared direction error below $22/25<1$ for every $M\ge13$, using finite Gram blocks and inverse order. Retain the two obstructions before proving this precision repair.

Extend the function indices of $T,a,Z_0,H_0$ to $1\le k\le13$ and the coordinates of $v_j,Q,q$ to $2\le k\le13$, rebuilding $A_M,A,\mathsf J_M$ by their defining formulas. Still $TZ_0=v_j$ on each open cell $1/(j+1)<u<1/j$ and vanishes for $u>1$; endpoints are null sets. The first twelve residue vectors are independent: coordinate thirteen gives $\sum_jjc_j=0$, the others give $\sum_j\lfloor j/k\rfloor c_j=0$, and descent from $k=12$ to $2$ eliminates the coefficients, then $c_1=0$. Thus invertibility holds exactly for $M\ge13$, and

$$
B=\sum_{k=2}^{13}\left(\frac{k-1}{k}\right)^2
 =\frac{213245285069}{25971865920}<\frac{8211}{1000},\qquad
0\preceq A-A_N\preceq\frac BN I\quad(N\ge13).
$$

The tail bound again follows from $\lVert v_j\rVert^2\le B$ and telescoping. The new denominator and true anchor are

$$
\begin{aligned}
S_{13}&=S_{12}P_{13}=\prod_{d=2}^{13}\Phi_d,&
Q_k&=R_kS_{13}/P_k\quad(2\le k\le13),\\
q&=\int_0^1\frac{Q(x)K(x)}{S_{13}(x)}\,dx,&
\operatorname{lcm}(1,\ldots,13)&=360360.
\end{aligned}
$$

Every $P_k$ divides $S_{13}$, and $S_{13}$ divides $P_{360360}$; period cancellation and the positive Laplace integral give the anchor identity. The degree of $S_{13}$ is $57$, each $Q_k$ has degree $56$, and all are strictly positive on $[0,1]$. The eleven existing true coordinates still use the original $R_k/P_k$ integrals, but every midpoint and width coordinate of the product enclosure must be recomputed.

**Specify the enclosure being rejected.** Keep the preceding ten-factor reciprocal products $H_{12}^\pm$, including the cubic lower bound and fourth-power remainder for $P_{11}$. Add only

$$
\begin{aligned}
z_{13}&=1-P_{13}/13,&
h_{13}^-&=(1+z_{13}+z_{13}^2+z_{13}^3)/13,\\
h_{13}^+&=h_{13}^-+z_{13}^4,&
H_{13}^\pm&=H_{12}^\pm h_{13}^\pm,\\
P_{13}h_{13}^-&=1-z_{13}^4,&
P_{13}h_{13}^+-1&=(P_{13}-1)z_{13}^4\ge0.
\end{aligned}
$$

Since $0\le z_{13}\le12/13$, these identities prove $0<H_{13}^-\le1/S_{13}\le H_{13}^+$. Retain $g^\pm,G^\pm$ and $x=t^4$ from the twelve-function composite quadrature, and define

$$
\begin{aligned}
L_{13}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{13}^-(t^4),\\
U_{13}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{13}^+(t^4),\\
D_{13}&=(U_{13}-L_{13})/2,&m_{13}&=(U_{13}+L_{13})/2,\\
b_{13}&=\int_0^1 4t^3D_{13}(t)Q(t^4)\,dt,&
\widehat q_{13}&=\int_0^1 4t^3m_{13}(t)Q(t^4)\,dt.
\end{aligned}
$$

Here $L_{13}\le K(t^4)/S_{13}(t^4)\le U_{13}$, and $4t^3$ is the full substitution Jacobian. Both $D_{13},m_{13}$ have degree $647$, and the twenty-four moment integrands have degree at most $874$; termwise use of $\int_0^1t^n\,dt=1/(n+1)$ specifies all rational inputs exactly. The true error belongs to

$$
q-\widehat q_{13}\in\mathcal C_{13}
 :=\left\{\int_0^1 4t^3D_{13}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

Where $D_{13}=0$, the error integrand also vanishes, so choose $\xi=0$. In particular, the constant negative sign gives the allowed endpoint $-b_{13}\in\mathcal C_{13}$ and relaxed anchor $u_-=\widehat q_{13}-b_{13}=\int_0^1 4t^3L_{13}(t)Q(t^4)\,dt$.

**The shared kernel remains strictly positive.** Write $Q=W(1,x,\ldots,x^{56})^{\top}$, take $\mathcal R_{ki}=\binom{i}{k}/\binom{56}{k}$ for $k\le i$ and zero otherwise, and put $Z=W\mathcal R$. Finite rational computation gives

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{13}Z)_{ij}&=2,\\
\frac{118620}{100000}
 &<E_{13}:=b_{13}^{\top}\mathsf J_{13}b_{13}<\frac{118621}{100000},\\
\frac{142072}{100000}
 &<\widehat q_{13}^{\top}\mathsf J_{13}\widehat q_{13}<\frac{142073}{100000}.
\end{aligned}
$$

The nonnegative Bernstein basis sums to one, so $Q(x)^{\top}\mathsf J_{13}Q(y)\ge2$ throughout the square. The Fubini energy-gap identity gives $E_{13}=\max_{e\in\mathcal C_{13}}e^{\top}\mathsf J_{13}e$, attained by $\pm b_{13}$. The inequality $E_{13}>1$ rejects only a sufficient anchor-energy budget; a complete obstruction must retain every cross term in the direction quadratic.

**The full direction quadratic already exceeds one at an allowed endpoint.** Put $y=\mathsf J_{13}\widehat q_{13}$ and $r=e_1-Z_0y$. For any relaxed anchor $u=\widehat q_{13}+e$, the same residue Gram identity gives

$$
\begin{aligned}
\mathcal F_{13}(e)
 &:=\left\lVert Tr-T(e_1-Z_0A^{-1}u)\right\rVert_2^2\\
 &=(Ay-u)^{\top}A^{-1}(Ay-u)\\
 &=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u.
\end{aligned}
$$

The vectors share a tail that cancels beyond one. Only at $e=q-\widehat q_{13}$ is the second vector the actual minimum direction $w_*$. At $e=-b_{13}$, the relaxed anchor $u_-$ has not been identified with the true $q$. Take

$$
N=4096,\qquad U_N=A_N+(B/N)I,\qquad
A_N\preceq A\preceq U_N,\qquad
U_N^{-1}\preceq A^{-1}\preceq A_N^{-1}.
$$

Apply matrix order to the two quadratic terms separately to enclose the complete infinite Gram form:

$$
\begin{aligned}
\ell_{13}&:=y^{\top}A_Ny-2y^{\top}u_-+u_-^{\top}U_N^{-1}u_-\\
 &\le\mathcal F_{13}(-b_{13})\\
 &\le y^{\top}U_Ny-2y^{\top}u_-+u_-^{\top}A_N^{-1}u_-=:h_{13},\\
\frac{140545}{100000}&<\ell_{13}<\frac{140546}{100000},&
\frac{141368}{100000}&<h_{13}<\frac{141369}{100000}.
\end{aligned}
$$

The lower bound also follows from the rational variational witness $z=U_N^{-1}u_-$: $u_-^{\top}A^{-1}u_-\ge2z^{\top}u_--z^{\top}Az\ge u_-^{\top}U_N^{-1}u_-$. No numerical inversion of the infinite matrix is needed, and strictly

$$
1.40545<\mathcal F_{13}(-b_{13})<1.41369.
$$

**Subunit anchor energy still does not control the complete direction.** Increase only the $P_{13}$ reciprocal lower bound from cubic to quintic, retaining the other ten factors and the composite quadrature kernel. Subscript $5$ records this one reciprocal order; it does not mean that every factor uses a quintic approximation. Define

$$
\begin{aligned}
h_5^-&=\frac1{13}\sum_{j=0}^{5}z_{13}^j,&
h_5^+&=h_5^-+z_{13}^6,&H_5^\pm&=H_{12}^\pm h_5^\pm,\\
P_{13}h_5^-&=1-z_{13}^6,&
P_{13}h_5^+-1&=(P_{13}-1)z_{13}^6\ge0,\\
h_5^--h_{13}^-&=\frac{z_{13}^4(1+z_{13})}{13}\ge0,&
h_{13}^+-h_5^+&=\frac{z_{13}^4(1+z_{13})(P_{13}-1)}{13}\ge0.
\end{aligned}
$$

These remainder identities prove both $0<H_5^-\le1/S_{13}\le H_5^+$ and pointwise nesting inside the cubic enclosure. Recompute

$$
\begin{aligned}
L_5(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_5^-(t^4),\\
U_5(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_5^+(t^4),\\
D_5&=(U_5-L_5)/2,&m_5&=(U_5+L_5)/2,\\
b_5&=\int_0^1 4t^3D_5(t)Q(t^4)\,dt,&
\widehat q_5&=\int_0^1 4t^3m_5(t)Q(t^4)\,dt,\\
\mathcal C_5&=\left\{\int_0^1 4t^3D_5(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The full Jacobian remains $4t^3$. Both $D_5,m_5$ have degree $743$, and the twenty-four moment integrands have degree at most $970$; all are recomputed by monomial integration, without reusing the cubic midpoint. Pointwise,

$$
L_{13}\le L_5\le\frac{K(t^4)}{S_{13}(t^4)}\le U_5\le U_{13},\qquad
0\le D_5\le D_{13},\qquad \mathcal C_5\subseteq\mathcal C_{13}.
$$

The final inclusion has a direct construction: multiply the same measurable function by $D_5/D_{13}$ where $D_{13}>0$, and take zero elsewhere. The absolute anchor sets also satisfy $\widehat q_5+\mathcal C_5\subseteq\widehat q_{13}+\mathcal C_{13}$: any pointwise selection from the new interval is a selection from the old one. Neither inclusion holds the midpoint fixed, and neither implies monotonicity of actual direction errors when the midpoint changes.

The true error $q-\widehat q_5\in\mathcal C_5$, again taking $\xi=0$ where $D_5=0$. The unchanged $Q$, $Z$ and $\mathsf J_{13}$ retain the kernel lower bound $2$, so the Fubini energy gap gives

$$
\begin{aligned}
E_5&:=\max_{e\in\mathcal C_5}e^{\top}\mathsf J_{13}e
 =b_5^{\top}\mathsf J_{13}b_5,\\
0.86888964&<E_5<0.86888965<1,\\
1.07818252&<\widehat q_5^{\top}\mathsf J_{13}\widehat q_5<1.07818253.
\end{aligned}
$$

All finite decimals denote exact rationals. The extrema are still attained at $\pm b_5$, so the cubic anchor-energy obstruction has disappeared. This energy, however, does not account for the complete direction error from finite Gram truncation and the recomputed midpoint. Keep the two midpoints separate by writing

$$
\begin{aligned}
y_M^{(5)}&=\mathsf J_M\widehat q_5,&
r_M^{(5)}&=e_1-Z_0y_M^{(5)},&u&=\widehat q_5+e,\\
\mathcal F_M^{(5)}(e)
 &:=\left\lVert Tr_M^{(5)}-T(e_1-Z_0A^{-1}u)\right\rVert_2^2\\
 &=(Ay_M^{(5)}-u)^{\top}A^{-1}(Ay_M^{(5)}-u).
\end{aligned}
$$

Only at the true $e=q-\widehat q_5$ does this equal the squared distance to the actual minimum direction $w_*$. The relaxed anchor at the allowed endpoint $-b_5\in\mathcal C_5$ is still not identified with $q$. With the same $N=4096$ and $U_N$, the complete inverse sandwich gives

$$
\begin{aligned}
y_5&=\mathsf J_{13}\widehat q_5,&
u_5&=\widehat q_5-b_5=\int_0^1 4t^3L_5(t)Q(t^4)\,dt,\\
\ell_5&:=y_5^{\top}A_Ny_5-2y_5^{\top}u_5+u_5^{\top}U_N^{-1}u_5\\
 &\le\mathcal F_{13}^{(5)}(-b_5)\\
 &\le y_5^{\top}U_Ny_5-2y_5^{\top}u_5+u_5^{\top}A_N^{-1}u_5=:h_5,\\
1.03030005&<\ell_5<1.03030006,&
1.03703673&<h_5<1.03703674.
\end{aligned}
$$

Thus $1.03030005<\mathcal F_{13}^{(5)}(-b_5)<1.03703674$ for the complete quadratic, even though the worst anchor energy is already below one. This brackets the actual infinite Gram form; further refinement of the tail estimate cannot change this allowed endpoint's conclusion.

**The seventh-order enclosure controls the complete error.** Change only the reciprocal order for $P_{13}$ again, defining

$$
\begin{aligned}
h_7^-&=\frac1{13}\sum_{j=0}^{7}z_{13}^j,&
h_7^+&=h_7^-+z_{13}^8,&H_7^\pm&=H_{12}^\pm h_7^\pm,\\
P_{13}h_7^-&=1-z_{13}^8,&
P_{13}h_7^+-1&=(P_{13}-1)z_{13}^8\ge0,\\
h_7^--h_5^-&=\frac{z_{13}^6(1+z_{13})}{13}\ge0,&
h_5^+-h_7^+&=\frac{z_{13}^6(1+z_{13})(P_{13}-1)}{13}\ge0.
\end{aligned}
$$

These identities prove $H_7^-\le1/S_{13}\le H_7^+$ and nesting inside the quintic enclosure. Retain the same $G^\pm$ and composite quadrature, recomputing every moment:

$$
\begin{aligned}
L_7(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_7^-(t^4),\\
U_7(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_7^+(t^4),\\
D_7&=(U_7-L_7)/2,&m_7&=(U_7+L_7)/2,\\
b_7&=\int_0^1 4t^3D_7(t)Q(t^4)\,dt,&
\widehat q_7&=\int_0^1 4t^3m_7(t)Q(t^4)\,dt,\\
\mathcal C_7&=\left\{\int_0^1 4t^3D_7(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

The full Jacobian remains $4t^3$. Both $D_7,m_7$ have degree $839$, and the twenty-four moment integrands have degree at most $1066$; monomial integration by $1/(n+1)$ specifies each rational input. The enclosure gives $e=q-\widehat q_7\in\mathcal C_7$, again taking $\xi=0$ where $D_7=0$. Pointwise nesting gives

$$
L_5\le L_7\le\frac{K(t^4)}{S_{13}(t^4)}\le U_7\le U_5,\qquad
0\le D_7\le D_5,\qquad \mathcal C_7\subseteq\mathcal C_5.
$$

The final inclusion again uses multiplication by $D_7/D_5$, taking zero where the denominator vanishes. The absolute anchor sets are also nested, but the midpoint changes; nesting alone does not prove the complete error bound. For the new midpoint write

$$
\begin{aligned}
y_M^{(7)}&=\mathsf J_M\widehat q_7,&
r_M^{(7)}&=e_1-Z_0y_M^{(7)},&w_*&=T(e_1-Z_0A^{-1}q),\\
R_M&=A-A_M,&
\mathcal F_M^{(7)}(e)&=(Ay_M^{(7)}-\widehat q_7-e)^{\top}
 A^{-1}(Ay_M^{(7)}-\widehat q_7-e),\\
\lVert Tr_M^{(7)}-w_*\rVert_2^2
 &=\mathcal F_M^{(7)}(q-\widehat q_7),&
\mathcal F_M^{(7)}(e)&\le e^{\top}\mathsf J_Me+
 (y_M^{(7)})^{\top}R_My_M^{(7)}.
\end{aligned}
$$

The final inequality holds for every $e$. In the variational identity $b^{\top}A^{-1}b=\sup_z(2z^{\top}b-z^{\top}Az)$ with $b=e-R_My_M^{(7)}$, the $A_M$ part is at most $e^{\top}\mathsf J_Me$. The remainder is $(y_M^{(7)})^{\top}R_My_M^{(7)}-(z+y_M^{(7)})^{\top}R_M(z+y_M^{(7)})$, at most its first term. This retains every cross term and requires no commutation of matrices.

**Two whole-square kernel certificates cover every anchor error.** With the same $Q,Z$, rational computation gives

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{13}Z)_{ij}&=2,&
\min_{i,j}(Z^{\top}\mathsf J_{256}Z)_{ij}&>\frac{37}{20},\\
E_C^{(7)}&:=b_7^{\top}\mathsf J_Cb_7
 =\max_{e\in\mathcal C_7}e^{\top}\mathsf J_Ce
 \quad(C=13,256),\\
0.71771167&<E_{13}^{(7)}<0.71771168<\frac{359}{500},\\
0.64475600&<E_{256}^{(7)}<0.64475601<\frac{129}{200},\\
0.91247264&<\widehat q_7^{\top}\mathsf J_{13}\widehat q_7<0.91247265,\\
0.80753231&<\widehat q_7^{\top}\mathsf J_{256}\widehat q_7<0.80753232.
\end{aligned}
$$

The nonnegative Bernstein basis proves kernel positivity on the entire square; the Fubini energy gap gives the extrema, still attained at $\pm b_7$. Other cutoffs use inverse order alone, without assuming pointwise positivity of every kernel. For $13\le M\le255$, retaining the entire finite Gram block through $A_{1024}$ gives

$$
\begin{aligned}
\mathcal F_M^{(7)}(e)&<C_M^{(7)}:=\frac{359}{500}
 +(y_M^{(7)})^{\top}(A_{1024}-A_M)y_M^{(7)}
 +\frac B{1024}\lVert y_M^{(7)}\rVert^2<\frac{22}{25},\\
0.87930593&<C_{13}^{(7)}<0.87930594<\frac{22}{25}
 \qquad(e\in\mathcal C_7).
\end{aligned}
$$

The rank-one inverse recurrence compares all $243$ rational budgets exactly; the unique largest is $C_{13}^{(7)}$. This locates only a peak of sufficient budgets, without asserting monotonicity of actual error.

**One inverse sandwich controls every $M\ge256$.** Define

$$
\begin{aligned}
L_0&=(A_{4096}+(B/4096)I)^{-1},&
\mathcal D_0&=\mathsf J_{256}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{256},&
0&\preceq\Delta_M:=\mathsf J_{256}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert y_{256}^{(7)}\rVert^2&<\left(\frac{131}{100}\right)^2,&
\operatorname{tr}\mathcal D_0&<148,&
\widehat q_7^{\top}\mathcal D_0\widehat q_7&<\frac9{1250}.
\end{aligned}
$$

The first two lines follow from the Gram-tail bound and inverse order; the last line is finite rational computation. For a positive semidefinite matrix, $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$, so

$$
\begin{aligned}
\lVert\Delta_M\widehat q_7\rVert^2
 &\le(\operatorname{tr}\mathcal D_0)\widehat q_7^{\top}\mathcal D_0\widehat q_7
 <148\cdot\frac9{1250}<\left(\frac{26}{25}\right)^2,\\
\lVert y_M^{(7)}\rVert&<\frac{131}{100}+\frac{26}{25}=\frac{47}{20},\\
\mathcal F_M^{(7)}(e)&<\frac{129}{200}
 +\frac{8211}{1000M}\left(\frac{47}{20}\right)^2
 \le\frac{84186099}{102400000}<\frac{22}{25}<1
 \quad(M\ge256,\ e\in\mathcal C_7).
\end{aligned}
$$

Together with the finite budgets this covers every integer $M\ge13$. Substituting the true error bounds the actual direction distance to $w_*$; for other relaxed anchors, the second synthesized direction remains unidentified with the true minimum direction. Normalization still means $a^{\top}c=1$, not unit Hilbert norm.

Two exact algorithms check all twenty-four new moments, both whole-square kernels, all $243$ finite budgets and the infinite-tail sandwich quantities for the seventh-order enclosure. The first uses power-basis integration, Gaussian inversion and rank-one updates. The second reconstructs kernel factors of degree at most $15$ from $16$ nodes, integrates $x$ polynomials of degree at most $262$ at $263$ rational Newton nodes with the same shifted moments, and reconstructs $Q_k$ from $57$ nodes; positive LDL solves have exactly zero residuals.

For each enclosure, two exact algorithms checked all twenty-four moments, the Bernstein minimum, anchor and midpoint energies, and both endpoint bounds. The first uses power-basis integration and Gaussian inversion. The second reconstructs kernel factors of degree at most $15$ from $16$ rational nodes, integrates $x$ polynomials of degree at most $214,238$ at $215,239$ rational Newton nodes for the cubic and quintic enclosures, respectively, using shifted moments $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$, and reconstructs $Q_k$ from $57$ nodes. Positive LDL decomposition with exactly zero solve residuals separately checks the endpoints. These are two algorithms by the same worker, not independent review or Lean verification.

Consequently, the cubic statement that $\mathcal F_M(e)<1$ for every $M\ge13$ and every $e\in\mathcal C_{13}$ is already false at $M=13,e=-b_{13}$. The corresponding quintic statement that $\mathcal F_M^{(5)}(e)<1$ for every $M\ge13$ and every $e\in\mathcal C_5$ is also false at $M=13,e=-b_5$. Even eliminating all slack in the Gram-tail estimate cannot rescue either fixed-enclosure claim. The seventh-order certificate changes the allowed anchor set and recomputes the midpoint, controlling the complete direction quadratic. Guarantees for different midpoints do not compare their actual errors; the fixed thirteen-function bound also establishes no density as the dimension grows. These conclusions give no actual-error lower bound, do not refute Nyman density or settle zero simplicity, and are not an independent RH proof; the derivation does not use the separate frozen classical RH theorem.
