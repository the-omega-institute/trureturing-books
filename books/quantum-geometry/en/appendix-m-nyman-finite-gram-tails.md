# Finite Gram tails and retained-cell repairs {#sec-appm-nyman-finite-gram-tails}

The [eight-function direction](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k8-direction-certificate) supplies the common notation and first-invertible-cutoff construction. Retain $P_k,R_k,K,S_8,H_8^\pm$ from that page. The nine-function finite peak and infinite tail lead directly to the ten-function retained-cell repair: recompute the complete midpoint, then distinguish a failed sufficient budget from actual direction error. All derivations below are manual and not formalized.

## Nine functions: a finite peak and an infinite tail {#sec-appm-nyman-k9-finite-tail}

**Recompute the midpoint, then control every cutoff (manual derivation, not formalized).** The ninth function raises the residue period to $2520$, but adds only $1+x^3+x^6$ to the canceled denominator. The same rational midpoint below gives actual squared direction error less than $17659/20000$ at every integer $M\ge9$. The finite certificate peaks at $M=12$, so success at the first cutoff cannot replace the intermediate comparisons.

Retain the preceding notation and define

$$
\begin{aligned}
F_9(x)&=1+x^3+x^6,&S_9&=S_8F_9,&g_9&=P_{2520}/S_9,\\
Q_{9,k}&=R_kS_9/P_k\quad(2\le k\le9),&
v_j^{(9)}&=((j\bmod k)/k)_{k=2}^9,\\
V_9&=\sum_{j=1}^{2520}v_j^{(9)}x^{j-1}=g_9Q_9,\\
A_M^{(9)}&=\sum_{j=1}^{M-1}\frac{v_j^{(9)}(v_j^{(9)})^{\top}}{j(j+1)},&
A^{(9)}&=A_\infty^{(9)},&\mathsf J_M^{(9)}&=(A_M^{(9)})^{-1},\\
B_9&=\sum_{k=2}^9((k-1)/k)^2=\frac{31001581}{6350400}<\frac{49}{10},&
0&\preceq A^{(9)}-A_M^{(9)}\preceq\frac{B_9}{M}I.
\end{aligned}
$$

Since $P_9=P_3F_9$, every quotient $S_9/P_k$ is a polynomial. The degree of $S_9$ is $27$; all eight $Q_{9,k}$ have degree $26$ and are strictly positive on $[0,1]$. Periodic summation gives the factorization, which can also be checked by componentwise multiplication. The tail bound follows from $\lVert v_j^{(9)}\rVert_2^2\le B_9$ and $\sum_{j\ge M}1/[j(j+1)]=1/M$.

The first invertible cutoff is exactly $9$. If $\sum_{j=1}^8c_jv_j^{(9)}=0$, coordinate nine gives $\sum jc_j=0$. Multiplying each other coordinate by $k$ then yields $\sum\lfloor j/k\rfloor c_j=0$. Descending through $k=8,7,\ldots,2$ gives $c_8=\cdots=c_2=0$, followed by $c_1=0$. The positive weighted outer-product sum is therefore positive definite at $M=9$ and at every later cutoff; for $M<9$ its rank is at most $M-1<8$.

**A degree-fifty-four midpoint and its shared error.** For the new factor take

$$
\begin{aligned}
z_9&=1-F_9/3,&h_9^-&=(1+z_9)/3,&h_9^+&=h_9^-+z_9^2,\\
H_9^-&=H_8^-h_9^-,&H_9^+&=H_8^+h_9^+,&
H_9^-&\le1/S_9\le H_9^+,\\
D_9&=(H_9^+-xH_9^-)/4,&B_9^0&=(H_9^++xH_9^-)/4,\\
b_9&=\int_0^1D_9Q_9\,dx,&\widehat q_9&=\int_0^1B_9^0Q_9\,dx,&
q_9&=\int_0^1Q_9K/S_9\,dx.
\end{aligned}
$$

Here $0\le z_9\le2/3$, while $F_9h_9^-=1-z_9^2$ and $F_9h_9^+-1=(F_9-1)z_9^2\ge0$, proving the product enclosure. Both midpoint and half-width have degree $54$, and the sixteen component integrands have degree at most $80$. Integrating each monomial by $\int_0^1x^n\,dx=1/(n+1)$ determines all rational inputs; the eight-function midpoint is not reused.

The anchor integral follows from a positive Laplace representation. Specifically, $w_j=\log((j+1)/j)-1/(j+1)=\int_0^1x^{j-1}(1-x)K(x)\,dx$. Periodic summation cancels the common factor using $(1-x)/(1-x^{2520})=1/P_{2520}$, giving $q_9$. Convexity yields $x^s\le1-s+sx$; the inequality $(1-u)^{-(1-s)}\ge1+(1-s)u$ also gives $x^s\ge x[1+(1-s)(1-x)]$. Integrating in $s$ proves $x/2\le K\le1/2$. Consequently,

$$
e:=q_9-\widehat q_9\in\mathcal C_9
 :=\left\{\int_0^1D_9Q_9\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

Since $H_9^+\ge H_9^->0$, the width satisfies $D_9>0$ on $[0,1)$ and all eight coordinates of $b_9$ are positive. This concerns function values and does not require positive monomial coefficients.

**Finitely many Bernstein certificates cover the entire square.** Write $Q_9=U_9(1,x,\ldots,x^{26})^{\top}$ and define

$$
\begin{aligned}
\beta_i(x)&=\binom{26}{i}x^i(1-x)^{26-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{26}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_9&=U_9\mathcal R,&H_M^{(9)}&=Z_9^{\top}\mathsf J_M^{(9)}Z_9,\\
\min_{i,j}(U_9^{\top}\mathsf J_9^{(9)}U_9)_{ij}&=-\frac{62}{5},&
\min_{i,j}(H_9^{(9)})_{ij}&=2,\\
\min_{i,j}(H_M^{(9)})_{ij}&>\frac95\qquad(9\le M\le79).
\end{aligned}
$$

The last two lines are finite rational matrix comparisons, performed at each integer cutoff; they do not sample $x,y$. Since $Q_9=Z_9\beta$ and the Bernstein basis is nonnegative and sums to one, the corresponding kernel exceeds $9/5$ throughout $[0,1]^2$. The negative monomial coefficient only defeats that sufficient test; it is not a negative-kernel witness.

Put $E_M^{(9)}=b_9^{\top}\mathsf J_M^{(9)}b_9$. At these finite cutoffs, Fubini gives

$$
\begin{aligned}
E_M^{(9)}-e^{\top}\mathsf J_M^{(9)}e
 &=\int_0^1\!\int_0^1D_9(x)D_9(y)
 Q_9(x)^{\top}\mathsf J_M^{(9)}Q_9(y)
 [1-\xi(x)\xi(y)]\,dx\,dy\\
 &\ge\frac95\left[\left(\int_0^1D_9\,dx\right)^2
                  -\left(\int_0^1D_9\xi\,dx\right)^2\right]\ge0.
\end{aligned}
$$

The bounded continuous kernel and integrable width justify exchanging integrals. Equality forces one constant sign for $\xi$ almost everywhere with respect to $D_9(x)\,dx$. Thus $E_M^{(9)}$ is the exact maximum energy of the shared set, with maximizing vectors exactly $\pm b_9$. This maximum is not the energy of the unknown actual anchor error.

**The actual nine-function direction and a nonmonotone finite budget.** To identify the object certified, take

$$
\begin{aligned}
\rho_k(t)&=\{1/(kt)\},&Tc&=\sum_{k=1}^9c_k\rho_k,&
a&=(1,1/2,\ldots,1/9)^{\top},\\
Z_0&=[e_k-e_1/k]_{k=2}^9,&
H_0&=\left[\int_0^1\rho_k\rho_l\,dt\right]_{k,l=1}^9,\\
A^{(9)}&=Z_0^{\top}H_0Z_0,&q_9&=Z_0^{\top}H_0e_1,\\
w_*^{(9)}&=T(e_1-Z_0(A^{(9)})^{-1}q_9),&
r_M^{(9)}&=e_1-Z_0\mathsf J_M^{(9)}\widehat q_9,&
y_M^{(9)}&=\mathsf J_M^{(9)}\widehat q_9.
\end{aligned}
$$

The function vector $TZ_0$ vanishes for $t>1$ and equals $v_j^{(9)}$ on $1/(j+1)<t<1/j$, proving the Gram and anchor identities. Coefficients with $a^{\top}c=1$ are exactly $e_1+Z_0z$ and give the common tail $1/t$. Positive definiteness and stationarity make $w_*^{(9)}$ the unique synthesized minimum-norm direction on this affine set. Direction differences vanish on the tail, so the norm below can be taken in either $L^2(0,1)$ or $L^2(0,\infty)$.

At $t=1$ one has $\rho_1(1)=0$, so the pointwise tail assertion uses the open interval; the endpoint has measure zero and changes none of the $L^2$ conclusions.

Put $T_M=A^{(9)}-A_M^{(9)}$; the matrix $T_M$ is distinct from the synthesis operator $T$. Direct expansion and the preceding variational split give

$$
\begin{aligned}
\lVert Tr_M^{(9)}-w_*^{(9)}\rVert_2^2
 &=(e-T_My_M^{(9)})^{\top}(A^{(9)})^{-1}(e-T_My_M^{(9)})\\
 &\le e^{\top}\mathsf J_M^{(9)}e+
       (y_M^{(9)})^{\top}T_My_M^{(9)}\\
 &\le e^{\top}\mathsf J_M^{(9)}e+
       \frac{B_9}{M}\lVert y_M^{(9)}\rVert_2^2.
\end{aligned}
$$

For any $z$, use $2z^{\top}e-z^{\top}A_M^{(9)}z\le e^{\top}\mathsf J_M^{(9)}e$ and $-2z^{\top}T_My_M^{(9)}-z^{\top}T_Mz\le(y_M^{(9)})^{\top}T_My_M^{(9)}$ separately, then take the supremum; no commutation is required. For the finite range define

$$
C_M^{(9)}=E_M^{(9)}+\frac{B_9}{M}\lVert y_M^{(9)}\rVert_2^2
\qquad(9\le M\le79).
$$

Every comparison is determined by the displayed polynomials and finite Gram sums. Starting from $\mathsf J_9^{(9)}=(A_9^{(9)})^{-1}$, one may use the recurrence

$$
\mathsf J_{m+1}^{(9)}=\mathsf J_m^{(9)}-
\frac{\mathsf J_m^{(9)}v_m^{(9)}(v_m^{(9)})^{\top}\mathsf J_m^{(9)}}
{m(m+1)+(v_m^{(9)})^{\top}\mathsf J_m^{(9)}v_m^{(9)}}.
$$

The denominator is positive. Exact rational integration, inversion and multiplication give the following strict bounds:

$$
\begin{aligned}
\frac{31072}{100000}&<E_9^{(9)}<\frac{31073}{100000},\\
\frac{45083}{100000}&<\widehat q_9^{\top}\mathsf J_9^{(9)}\widehat q_9<\frac{45084}{100000},\\
\frac{86719}{100000}&<C_9^{(9)}<\frac{86720}{100000},\\
\frac{88294}{100000}&<C_{12}^{(9)}<\frac{88295}{100000}=\frac{17659}{20000},\\
C_M^{(9)}&<C_{12}^{(9)}\qquad(9\le M\le79,\ M\ne12).
\end{aligned}
$$

The last line comprises $70$ separate rational comparisons; the kernel bounds cover $71$ cutoffs. They can be reproduced without floating-point signs or continuum sampling. The finite certified budget has its unique maximum at $C_{12}^{(9)}$; this does not locate the maximum of the unknown actual error or establish its monotonicity.

**One inverse sandwich controls the entire infinite tail.** Define

$$
\begin{aligned}
L_{256}^{(9)}&=(A_{256}^{(9)}+(B_9/256)I)^{-1},&
\mathsf D_{32}&=\mathsf J_{32}^{(9)}-L_{256}^{(9)},\\
L_{256}^{(9)}&\preceq(A^{(9)})^{-1}\preceq\mathsf J_M^{(9)}
 \preceq\mathsf J_{32}^{(9)}\qquad(M\ge32),\\
0&\preceq\Delta_M:=\mathsf J_{32}^{(9)}-\mathsf J_M^{(9)}
 \preceq\mathsf D_{32}.
\end{aligned}
$$

These orders follow from the Gram tail bound and inverse order for positive definite matrices, not from entrywise comparisons. Four finite rational calculations give

$$
\begin{aligned}
\operatorname{tr}\mathsf D_{32}&<186,&
\widehat q_9^{\top}\mathsf D_{32}\widehat q_9&<\frac{27}{1000},\\
\lVert y_{32}^{(9)}\rVert_2^2&<\left(\frac{22}{25}\right)^2,&
E_{32}^{(9)}&<\frac7{25}.
\end{aligned}
$$

A positive semidefinite matrix satisfies $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$, so

$$
\begin{aligned}
\lVert\Delta_M\widehat q_9\rVert_2^2
 &\le(\operatorname{tr}\mathsf D_{32})\widehat q_9^{\top}\mathsf D_{32}\widehat q_9
 <\frac{2511}{500}<\left(\frac94\right)^2,\\
\lVert y_M^{(9)}\rVert_2
 &\le\lVert y_{32}^{(9)}\rVert_2+\lVert\Delta_M\widehat q_9\rVert_2
 <\frac{22}{25}+\frac94=\frac{313}{100}.
\end{aligned}
$$

The finite kernel certificate at $M=32$ and inverse order give $e^{\top}\mathsf J_M^{(9)}e\le e^{\top}\mathsf J_{32}^{(9)}e\le E_{32}^{(9)}$. Thus, for every integer $M\ge80$,

$$
\begin{aligned}
\lVert Tr_M^{(9)}-w_*^{(9)}\rVert_2^2
 &<\frac7{25}+\frac{49}{10M}\left(\frac{313}{100}\right)^2\\
 &\le\frac{7040481}{8000000}<C_{12}^{(9)}<\frac{17659}{20000}.
\end{aligned}
$$

Combining this with the finite range yields the complete all-cutoff conclusion:

$$
\lVert Tr_M^{(9)}-w_*^{(9)}\rVert_2^2
 \le C_{12}^{(9)}<\frac{17659}{20000}<1
 \qquad\text{for every integer }M\ge9.
$$

The infinite tail uses energy control from a single certified finite kernel and requires no positivity assertion for every later kernel. The result is a complete error certificate, including the Gram tail, for a recomputed midpoint in the fixed nine-function space. The eight-function and nine-function directions, widths and target spaces differ, so their constants do not establish monotonicity of one actual error. Neither certificate supplies errors tending to zero as the number of functions grows, proves Nyman density or zero simplicity, or yields an independent proof of RH; those require additional arguments.

## Ten functions: retain one omitted cell {#sec-appm-nyman-k10-retained-cell}

**Keep one direction of the tail (manual derivation, not formalized).** The nine-function construction bounds the entire Gram tail by a scalar matrix. After adding the tenth function, that budget exceeds $1$ at $M=12$. This only shows that the sufficient estimate is too coarse; it cannot imply that the actual error exceeds $1$. Retaining the first omitted residue cell exactly, while keeping the recomputed rational midpoint, gives actual squared direction error below $191/200$ for every integer $M\ge10$.

**The period stays fixed, but the canceled denominator changes.** Define

$$
\begin{aligned}
F_{10}(x)&=1-x+x^2-x^3+x^4,&S_{10}&=S_9F_{10},&g_{10}&=P_{2520}/S_{10},\\
Q_{10,k}&=R_kS_{10}/P_k\quad(2\le k\le10),&
v_j^{(10)}&=((j\bmod k)/k)_{k=2}^{10},\\
V_{10}&=\sum_{j=1}^{2520}v_j^{(10)}x^{j-1}=g_{10}Q_{10},\\
A_M^{(10)}&=\sum_{j=1}^{M-1}\frac{v_j^{(10)}(v_j^{(10)})^{\top}}{j(j+1)},&
A^{(10)}&=A_\infty^{(10)},&\mathsf J_M^{(10)}&=(A_M^{(10)})^{-1},\\
B_{10}&=\sum_{k=2}^{10}((k-1)/k)^2=\frac{7229081}{1270080}<\frac{57}{10},&
0&\preceq A^{(10)}-A_M^{(10)}\preceq\frac{B_{10}}M I.
\end{aligned}
$$

Since $P_{10}=P_2P_5F_{10}$ and $P_2\mid P_4$, all quotients are polynomials. The degree of $S_{10}$ is $31$, and each of the nine $Q_{10,k}$ has degree $30$. Periodic summation gives the displayed factorization; rational polynomial multiplication and division also check each component. The new factor satisfies

$$
z_{10}=x(1-x)(1+x^2),\qquad
0\le z_{10}\le\frac12,\qquad F_{10}=1-z_{10}\ge\frac12
\quad(0\le x\le1).
$$

Thus $S_{10},Q_{10,k},g_{10}$ are strictly positive on $[0,1]$. The first invertible cutoff is $10$: a vanishing linear combination of the first nine residue vectors gives $\sum_{j=1}^9jc_j=0$ in coordinate ten and $\sum_{j=1}^9\lfloor j/k\rfloor c_j=0$ in the other coordinates. Descending through $k=9,\ldots,2$ forces $c_9=\cdots=c_2=0$, then $c_1=0$. Hence $A_{10}^{(10)}$ and every later Gram matrix are positive definite; for $M<10$ the rank is at most $M-1<9$.

**A midpoint and half-width of degree sixty-two.** Extend the previously defined products $H_9^\pm$ by

$$
\begin{aligned}
h_{10}^-&=1+z_{10},&h_{10}^+&=1+z_{10}+2z_{10}^2,\\
F_{10}h_{10}^-&=1-z_{10}^2,&
F_{10}h_{10}^+-1&=z_{10}^2(1-2z_{10})\ge0,\\
H_{10}^-&=H_9^-h_{10}^-,&H_{10}^+&=H_9^+h_{10}^+,&
H_{10}^-&\le1/S_{10}\le H_{10}^+,\\
D_{10}&=(H_{10}^+-xH_{10}^-)/4,&
B_{10}^0&=(H_{10}^++xH_{10}^-)/4,\\
b_{10}&=\int_0^1D_{10}Q_{10}\,dx,&
\widehat q_{10}&=\int_0^1B_{10}^0Q_{10}\,dx,&
q_{10}&=\int_0^1Q_{10}K/S_{10}\,dx.
\end{aligned}
$$

The first two lines prove the new reciprocal bounds. All factors in the products are positive, so the bounds can be multiplied. The anchor has the same Laplace representation as for nine functions; the period remains $2520$ and cancellation gives $q_{10}$. Since $x/2\le K\le1/2$, the true integrand lies between $xH_{10}^-Q_{10}/2$ and $H_{10}^+Q_{10}/2$. Consequently

$$
e:=q_{10}-\widehat q_{10}\in\mathcal C_{10}
 :=\left\{\int_0^1D_{10}Q_{10}\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

Both midpoint and half-width have degree $62$, and the eighteen component integrands have degree at most $92$. Replacing each integral of $x^n$ by $1/(n+1)$ completely determines the rational inputs below. Every midpoint component is recomputed for ten functions; no nine-function solve vector or energy is reused. We have $D_{10}>0$ on $[0,1)$, and all nine components of $b_{10}$ are positive.

**Ninety continuum kernel certificates.** Write $Q_{10}=U_{10}(1,x,\ldots,x^{30})^{\top}$ and use the degree-thirty Bernstein basis:

$$
\begin{aligned}
\beta_i(x)&=\binom{30}{i}x^i(1-x)^{30-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{30}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_{10}&=U_{10}\mathcal R,&H_M^{(10)}&=Z_{10}^{\top}\mathsf J_M^{(10)}Z_{10},\\
\min_{i,j}(U_{10}^{\top}\mathsf J_{10}^{(10)}U_{10})_{ij}&=-\frac{174}{7},&
\min_{i,j}(H_{10}^{(10)})_{ij}&=2,\\
\min_{i,j}(H_M^{(10)})_{ij}&>\frac95\qquad(10\le M\le99).
\end{aligned}
$$

These are exact rational matrix comparisons at each cutoff. They can be reproduced with the preceding inverse recurrence, using ten functions. Since $Q_{10}=Z_{10}\beta$, the nonnegative basis functions, whose sum is one, extend the coefficient bound to the whole square $[0,1]^2$; this is not finite sampling. The negative monomial coefficient again supplies no negative-kernel witness.

Set $E_M^{(10)}=b_{10}^{\top}\mathsf J_M^{(10)}b_{10}$. The preceding Fubini energy-gap formula applies unchanged, with gap at least $\frac95[(\int_0^1D_{10})^2-(\int_0^1D_{10}\xi)^2]$. Thus, at every $10\le M\le99$, $E_M^{(10)}$ is the exact maximum energy on the shared set, attained precisely by $\pm b_{10}$. Equality requires $\xi$ to have one constant sign almost everywhere for $D_{10}(x)\,dx$.

**From shared energy to the actual direction.** Use the ten-function versions of the preceding synthesis operator and $a,Z_0,H_0$, and define

$$
\begin{aligned}
w_*^{(10)}&=T(e_1-Z_0(A^{(10)})^{-1}q_{10}),&
r_M^{(10)}&=e_1-Z_0\mathsf J_M^{(10)}\widehat q_{10},\\
y_M^{(10)}&=\mathsf J_M^{(10)}\widehat q_{10},&
T_M&=A^{(10)}-A_M^{(10)}.
\end{aligned}
$$

Normalization still means $a^{\top}c=1$, fixing the tail coefficient on $t>1$; it does not set the Hilbert norm of the direction to one. The constant values on reciprocal cells, the zero tail and stationarity give the same Gram identities and unique minimum-norm direction. Cell endpoints and $t=1$ have measure zero. The difference of two normalized directions vanishes on the tail, so in $L^2(0,\infty)$ we have

$$
\begin{aligned}
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 &=(e-T_My_M^{(10)})^{\top}(A^{(10)})^{-1}(e-T_My_M^{(10)})\\
 &\le e^{\top}\mathsf J_M^{(10)}e+(y_M^{(10)})^{\top}T_My_M^{(10)}.
\end{aligned}
$$

The variational split completes squares separately with $A_M^{(10)}$ and $T_M$, without assuming that the matrices commute. Applying the scalar tail bound immediately gives the finite budget

$$
C_M^{(10)}=E_M^{(10)}+\frac{B_{10}}M\lVert y_M^{(10)}\rVert_2^2,
\qquad
\frac{100145}{100000}<C_{12}^{(10)}<\frac{100146}{100000}.
$$

This value exceeds $1$, but it is only an upper bound on the actual error and hence cannot establish a counterexample. Retain the first omitted Gram cell instead:

$$
\begin{aligned}
T_M&=\frac{v_M^{(10)}(v_M^{(10)})^{\top}}{M(M+1)}+T_{M+1}
 \preceq\frac{v_M^{(10)}(v_M^{(10)})^{\top}}{M(M+1)}+\frac{B_{10}}{M+1}I,\\
\widetilde C_M^{(10)}&=E_M^{(10)}+
 \frac{((v_M^{(10)})^{\top}y_M^{(10)})^2}{M(M+1)}
 +\frac{B_{10}}{M+1}\lVert y_M^{(10)}\rVert_2^2,\\
C_M^{(10)}-\widetilde C_M^{(10)}
 &=\frac{B_{10}\lVert y_M^{(10)}\rVert_2^2-
 ((v_M^{(10)})^{\top}y_M^{(10)})^2}{M(M+1)}\ge0.
\end{aligned}
$$

The final inequality is Cauchy–Schwarz. The midpoint, width and solve vector are unchanged; only the directional estimate of the tail improves. The eighteen rational moments, finite Gram sums and inverse recurrence give

$$
\begin{aligned}
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 &\le\widetilde C_M^{(10)}\qquad(10\le M\le99),\\
\frac{95472}{100000}&<\widetilde C_{12}^{(10)}
 <\frac{95473}{100000}<\frac{191}{200},\\
\widetilde C_M^{(10)}&<\widetilde C_{12}^{(10)}
 \qquad(10\le M\le99,\ M\ne12).
\end{aligned}
$$

The last line comprises $89$ separate rational comparisons; the kernel certificates cover all $90$ cutoffs. The corrected budget is about $0.954725$, compared with about $1.001454$ before correction; the proof uses only strict rational bounds. This identifies the unique peak of the finite sufficient budgets, not the maximum of the unknown actual error.

**Every later cutoff.** To control the infinite tail, set

$$
\begin{aligned}
L_{256}^{(10)}&=(A_{256}^{(10)}+(B_{10}/256)I)^{-1},&
\mathsf D_{64}&=\mathsf J_{64}^{(10)}-L_{256}^{(10)},\\
L_{256}^{(10)}&\preceq(A^{(10)})^{-1}\preceq\mathsf J_M^{(10)}
 \preceq\mathsf J_{64}^{(10)}\qquad(M\ge64),\\
0&\preceq\Delta_M:=\mathsf J_{64}^{(10)}-\mathsf J_M^{(10)}
 \preceq\mathsf D_{64}.
\end{aligned}
$$

Four exact rational quantities satisfy

$$
\begin{aligned}
\operatorname{tr}\mathsf D_{64}&<239,&
\widehat q_{10}^{\top}\mathsf D_{64}\widehat q_{10}&<\frac1{50},\\
\lVert y_{64}^{(10)}\rVert_2^2&<\left(\frac{87}{100}\right)^2,&
E_{64}^{(10)}&<\frac{59}{200}.
\end{aligned}
$$

The trace bound for a positive semidefinite matrix and the triangle inequality give

$$
\begin{aligned}
\lVert\Delta_M\widehat q_{10}\rVert_2^2
 &\le(\operatorname{tr}\mathsf D_{64})\widehat q_{10}^{\top}\mathsf D_{64}\widehat q_{10}
 <\frac{239}{50}<\left(\frac{11}{5}\right)^2,\\
\lVert y_M^{(10)}\rVert_2&<\frac{87}{100}+\frac{11}{5}=\frac{307}{100}.
\end{aligned}
$$

The finite kernel certificate at $M=64$ and inverse order also give $e^{\top}\mathsf J_M^{(10)}e\le E_{64}^{(10)}$. The scalar tail bound is now sufficient: for every integer $M\ge100$,

$$
\begin{aligned}
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 &<\frac{59}{200}+\frac{57}{10M}\left(\frac{307}{100}\right)^2\\
 &\le\frac{8322193}{10000000}<\widetilde C_{12}^{(10)}<\frac{191}{200}.
\end{aligned}
$$

Combining this with the ninety finite cutoffs gives

$$
\lVert Tr_M^{(10)}-w_*^{(10)}\rVert_2^2
 \le\widetilde C_{12}^{(10)}<\frac{191}{200}<1
 \qquad\text{for every integer }M\ge10.
$$

One omitted cell repairs the failing sufficient budget without changing the midpoint or asserting positivity of every later kernel. The eight-, nine- and ten-function target directions differ, so their constants do not form a monotone improvement of one error and supply no sequence tending to zero as the function count grows. This remains a manual direction-error certificate in a fixed ten-function space; it proves neither Nyman density nor zero simplicity and does not give an independent RH route.

## Pair-periodic tails and seventh-order precision {#sec-appm-nyman-k25-seventh-order-certificate}

Retaining one omitted cell uses a local direction of the tail; the complete short period of each residue pair also controls the remaining infinite tail. This distinction matters in the [twenty-five-function cubic enclosure](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k25-cubic-classification): a synthetic endpoint still exceeds one at the first cutoff, and even after increasing precision a coarse tail bound can overestimate a viable certificate. Rebuild the seventh-order enclosure, then use pair-periodic means and bounded partial sums to prove

$$
\mathcal F_M(e)<\frac{49851599}{50000000}=0.99703198<1
\qquad(M\ge25,\ e\in\mathcal B_{25}).
$$

Here and below cutoffs are integers. This is a **manual derivation, not formalized in Lean**; the separate frozen classical RH theorem is not used. All enclosure-dependent objects are redefined only within this section, preserving the earlier first-order and cubic midpoints and obstructions.

### Recompute the midpoint, complete error and every positive mass

Retain the preceding twenty-five-function space: $\rho_k(u)=\{1/(ku)\}$, $Tc=\sum_{k=1}^{25}c_k\rho_k$, with columns $e_k-e_1/k$ in $Z_0$, $2\le k\le25$. The constraint $\sum_kc_k/k=1$ is affine normalization. Put $v_j=((j\bmod k)/k)_{k=2}^{25}$, $A_M=\sum_{1\le j<M}v_jv_j^{\top}/[j(j+1)]$, $A=\lim_M A_M$, $\mathsf J_M=A_M^{-1}$. The same descending elimination proves independence of the first $24$ rows, so invertibility holds exactly for $M\ge25$. The actual cross integral remains $q=\int_0^1Q(x)K(x)/S_{25}(x)\,dx$. Reuse $P_k,R_k,K,G^{\pm},H_{24}^{\pm}$ from that comparison page, retaining cubic $\Phi_{20},\Phi_{21},\Phi_{22}$ and order-sixty-three $P_{23}$; replace only the $\Phi_{25}$ reciprocal pair:

$$
\begin{aligned}
\Phi_{25}&=1+x^5+x^{10}+x^{15}+x^{20},&z&=1-\Phi_{25}/5\in[0,4/5],\\
h_{25,7}^-&=\tfrac15\sum_{r=0}^{7}z^r,&h_{25,7}^+&=h_{25,7}^-+z^8,\\
\Phi_{25}h_{25,7}^-&=1-z^8,&\Phi_{25}h_{25,7}^+-1&=(\Phi_{25}-1)z^8\ge0,\\
h_{25,7}^--h_{25,3}^-&=z^4(1+z+z^2+z^3)/5,\\
h_{25,3}^+-h_{25,7}^+&=z^4(4/5-z)(1+z+z^2+z^3)\ge0,\\
H_{25,7}^{\pm}&=H_{24}^{\pm}h_{25,7}^{\pm},&H_{25,7}^-&\le1/S_{25}\le H_{25,7}^+.
\end{aligned}
$$

Here $S_{25}=\prod_{d=2}^{25}\Phi_d$ has degree $199$, $S_{25}(1)=26771144400$, and $Q_k=R_kS_{25}/P_k$ has degree $198$ and is nonnegative on the unit interval. Retain the original quadrature for $K(t^4)$ and rebuild with $H_{25,7}^{\pm}$:

$$
\begin{aligned}
L&=\tfrac12t(1+t+2t^2)G^-(t)H_{25,7}^-(t^4),\\
U&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{25,7}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

The new reciprocal products have degrees $2855,3054$; $D,m$ have degree $12231$, and all $48$ component integrands have degree at most $13026$. Keep the full Jacobian $4t^3$ and integrate every monomial exactly; all $24$ midpoint coordinates differ from the cubic case. With $\beta_i(x)=\binom{198}{i}x^i(1-x)^{198-i}$ and $Q=Z\beta$, define

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le198),&b&=Z\omega,\\
\mathcal C_{25}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{25}&=\{Z\eta:|\eta_i|\le\omega_i\},&
q-\widehat q&\in\mathcal C_{25}\subseteq\mathcal B_{25},\qquad\pm b\in\mathcal C_{25}.
\end{aligned}
$$

For membership use the measurable ratio $(K(t^4)/S_{25}(t^4)-m)/D$, set to zero where $D=0$. Since $D(0)=1/16$, continuity and interior Bernstein positivity make all $199$ masses strictly positive. Component intervals and centered error bodies nest inside their cubic predecessors, but the midpoint changes, so actual errors cannot be ordered from these inclusions.

Put $y_M=\mathsf J_M\widehat q$, $r_M=e_1-Z_0y_M$, $w_*=T(e_1-Z_0A^{-1}q)$. The complete squared error and full signed cost are

$$
\begin{aligned}
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\mathcal F_M(q-\widehat q)&=\lVert Tr_M-w_*\rVert_2^2,\\
e^{\top}Je&\le W(J):=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j
 \quad(e\in\mathcal B_{25}).
\end{aligned}
$$

Completing the square makes $w_*$ the unique minimum-norm direction in this fixed affine space; synthetic endpoints are not identified with the actual $q$. The first-cutoff kernel retains $42$ negative ordered coefficients and minimum $-605071500$. Exact rational bounds give $0.92454182<b^{\top}\mathsf J_{25}b<0.92454183$, $0.92454188<W(\mathsf J_{25})<0.92454189$, and their difference lies in $(0.00000005,0.00000006)$. Every negative-entry cost remains.

### Native residue-pair means and Abel tail bounds

Fix an integer $N\ge1$. For $2\le k,l\le25$, put

$$
\begin{aligned}
h_{kl}(j)&=\frac{j\bmod k}{k}\frac{j\bmod l}{l},&L_{kl}&=\operatorname{lcm}(k,l)\le600,\\
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},\\
C_r^{kl}(N)&=\sum_{t=0}^{r-1}(h_{kl}(N+t)-\mu_{kl})\quad(0\le r\le L_{kl}),\\
c_{kl}^-&=\min_r C_r^{kl}(N),&c_{kl}^+&=\max_r C_r^{kl}(N).
\end{aligned}
$$

The mean formula follows from the Chinese remainder theorem. For $g=\gcd(k,l)$, write the residues in one native period as $r+ga,r+gb$, with $r$ uniform on $0,\ldots,g-1$; conditional on $r$, the indices $a,b$ are independent and uniform with lengths $k/g,l/g$. The residue means are $(k-1)/2,(l-1)/2$, and their covariance is $\operatorname{Var}(r)=(g^2-1)/12$; division by $kl$ gives the displayed mean. Thus $C_0=C_{L_{kl}}=0$, and every infinite partial sum remains in $[c_{kl}^-,c_{kl}^+]$. For $w_t=1/[(N+t)(N+t+1)]$, finite Abel summation gives

$$
\sum_{t=0}^{T-1}(h_{kl}(N+t)-\mu_{kl})w_t
 =\sum_{t=0}^{T-2}C_{t+1}^{kl}(N)(w_t-w_{t+1})
  +C_T^{kl}(N)w_{T-1}.
$$

The coefficients on the right are nonnegative and sum exactly to $w_0$. Bounded partial sums make the boundary term vanish as $T\to\infty$, while the mean tail sums to $\mu_{kl}/N$. Therefore

$$
\frac{\mu_{kl}}N+\frac{c_{kl}^-}{N(N+1)}
 \le(A-A_N)_{kl}\le
\frac{\mu_{kl}}N+\frac{c_{kl}^+}{N(N+1)}.
$$

Set $E_{kl}(N)=\max(|c_{kl}^-|,|c_{kl}^+|)$, $R_N=\max_k\sum_l E_{kl}(N)$. Symmetry and $2|x_kx_l|\le x_k^2+x_l^2$ convert the entrywise bounds to matrix order:

$$
\frac\mu N-\frac{R_N}{N(N+1)}I\preceq A-A_N
 \preceq\frac\mu N+\frac{R_N}{N(N+1)}I.
$$

Full-period enumeration of all $300$ unordered pairs gives $R_{4096}=83095565823811/1285014931200$, $R_{8192}=3968704178113/64250746560$. A fixed signed vector also permits choosing $c_{kl}^+$ or $c_{kl}^-$ according to the sign of $y_ky_l$; coordinatewise positivity must not replace these signs.

For all phases at once, take $E_{kl}^{\mathrm{glob}}=c_{kl}^+-c_{kl}^-$ at any phase. If $S_r$ is a primitive prefix array, shifted prefixes are $S_{(s+r)\bmod L}-S_s$; every shift traverses the same primitive range, so its width is phase invariant and bounds the absolute value of every prefix. Set $R_{\mathrm{glob}}=\max_k\sum_l E_{kl}^{\mathrm{glob}}$, $U_\mu=\max_k\sum_l|\mu_{kl}|$. Then

$$
\begin{aligned}
y^{\top}(A-A_M)y&\le
 \left(\frac{U_\mu}{M}+\frac{R_{\mathrm{glob}}}{M(M+1)}\right)\lVert y\rVert^2,\\
R_{\mathrm{glob}}&=\frac{428470505557}{4867480800}<89,&
U_\mu&=\frac{296477747537}{55870214400}<\frac{531}{100}.
\end{aligned}
$$

This holds for every integer $M\ge1$, using short pair periods rather than enumerating the full common period of length $26771144400$.

### Complete endpoint sandwiches and finite whole-box budgets

At $N=4096$, put $A_c=A_N+\mu/N$, $\delta=R_N/[N(N+1)]$, $A_\pm=A_c\pm\delta I$. Every leading principal minor of $A_-$ is positive by exact comparison, separately confirmed by positive LDL decomposition. Hence $A_-\preceq A\preceq A_+$ and $A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}$. For $y=\mathsf J_{25}\widehat q$, $u=\widehat q+\sigma b$, with $\sigma\in\{-1,1\}$, expand the full quadratic:

$$
y^{\top}A_-y-2y^{\top}u+u^{\top}A_+^{-1}u
 \le\mathcal F_{25}(\sigma b)\le
 y^{\top}A_+y-2y^{\top}u+u^{\top}A_-^{-1}u.
$$

Two exact solves give $0.99698221<\mathcal F_{25}(-b)<0.99705023$, $0.82191720<\mathcal F_{25}(b)<0.82209694$. These are admissible synthetic endpoints; success at both still does not control the whole box.

Whole-box control first retains every mixed term. For any $M,N\ge25$, put $y_N=\mathsf J_N\widehat q$, $d_M=y_M-y_N$. Expand the complete quadratic, then use $A^{-1}\preceq\mathsf J_N$ and $\widehat q=A_Ny_N$:

$$
\begin{aligned}
\mathcal F_M(e)&\le e^{\top}\mathsf J_Ne-2d_M^{\top}e
 +d_M^{\top}A_Nd_M+y_M^{\top}(A-A_N)y_M\\
 &\le W(\mathsf J_N)+2\sum_i\omega_i|(Z^{\top}d_M)_i|
 +d_M^{\top}A_Nd_M\\
 &\qquad+\frac{y_M^{\top}\mu y_M}{N}
 +\frac{R_N\lVert y_M\rVert^2}{N(N+1)}\quad(e\in\mathcal B_{25}).
\end{aligned}
$$

Take $N=8192$. Every Bernstein coefficient of this reference kernel is positive, with minimum in $(1.88442061,1.88442062)$, and $0.88808430<W(\mathsf J_{8192})<0.88808431$; the complete expression still uses the signed cost $W$. Exact evaluation of all $487$ budgets for $25\le M\le511$ gives a unique maximum at $M=25$, in $(0.99703197,0.99703198)$. The older isotropic sufficient-budget peak for the same midpoint and box lies in $(1.01713107,1.01713108)$; that upper estimate is insufficient and cannot establish an actual-error obstruction.

### One centered inverse interval covers every infinite cutoff

Reuse the [centered inverse interval and scalar polarization proof](appendix-m-nyman-signed-kernel-certificates.md#sec-appm-nyman-k22-cubic-certificate), recomputing in this section's $24$ coordinates: $B=\sum_{k=2}^{25}((k-1)/k)^2$, $L_0=(A_{16384}+(B/16384)I)^{-1}$, $\mathcal D_0=\mathsf J_{512}-L_0$, $R_0=\max_k\sum_l|\mathcal D_{0,kl}|$, $y_c=(\mathsf J_{512}-\mathcal D_0/2)\widehat q$. Inverse order and scalar polarization give

$$
\lVert y_M-y_c\rVert^2\le\frac{R_0}{4}\widehat q^{\top}\mathcal D_0\widehat q
 \qquad(M\ge512).
$$

This requires no matrix commutation, matrix square root or invertibility of $\mathcal D_0$. Exact outward rational bounds are

$$
\begin{aligned}
W(\mathsf J_{512})&<\frac{88919133}{100000000},&R_0&<628,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{542889}{100000000},\\
\lVert y_c\rVert&<\frac{71}{40},&
\sqrt{628\cdot\frac{542889}{100000000}}&<\frac{3693}{2000},&
\lVert y_M\rVert&<\frac{10793}{4000}.
\end{aligned}
$$

The complete-error identity gives a nonnegative difference:

$$
e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M-\mathcal F_M(e)
 =(\widehat q+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q+e)\ge0.
$$

Combining inverse order, the phase-uniform periodic tail and the displayed norm gives, for every $M\ge512$ and $e\in\mathcal B_{25}$,

$$
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_{512})+
 \left(\frac{U_\mu}{M}+\frac{R_{\mathrm{glob}}}{M(M+1)}\right)\lVert y_M\rVert^2\\
 &<\frac{88919133}{100000000}+\left(\frac{10793}{4000}\right)^2
 \left(\frac{531}{100M}+\frac{89}{M(M+1)}\right)\\
 &\le\frac{81290192689243}{84049920000000}<0.96716562<1.
\end{aligned}
$$

Only the two scalar reciprocal factors decrease with cutoff; actual-error monotonicity is unnecessary. Together with the $487$ finite budgets, this proves the all-cutoff whole-box bound at the start of this section; actual-error membership gives the same bound for the actual direction. The unique finite peak concerns sufficient budgets, not the location of maximum actual error.

Two exact algorithms match all $48$ component moments, $199$ power moments and positive masses, $39601$ first-cutoff kernel entries, complete deeper kernels, all $487$ budgets and centered inverse-interval constants. Power-basis integration, rational inversion and rank-one inverse updates agree exactly with cyclotomic recursion, binomial reciprocal sums, interpolation, shifted moments and fresh fraction-free positive LDL solves at every cutoff; every Bareiss division is exact, every pivot positive and every solve residual zero. These are two large arithmetic algorithms by the same worker. Separate independent review checked the smaller periodic arrays, Abel identity, boundary term and all $38682$ primitive shifts; it is not an independent replay of the large moments or matrix inversions, nor Lean verification. [Derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7356).

This certificate separates precision from tail structure. The old first-order enclosure retains its every-candidate obstruction, and the old cubic enclosure retains its first-cutoff failure and eventual control; the seventh-order enclosure controls every invertible cutoff. Their midpoints differ. These fixed-dimensional certificates do not compare actual errors, supply growing-dimensional Nyman density, zero simplicity, Hecke/Dedekind/Artin GRH or an independent RH proof.

## One more direction: subunit anchor energy is still insufficient {#sec-appm-nyman-k26-first-cutoff-obstruction}

The twenty-five-function all-cutoff certificate does not pass directly to a larger space. After adding the twenty-sixth native function, every anchor error in the new box has first-cutoff energy below one, yet the complete direction error can exceed one. The mixed term between Gram displacement and anchor error explains the difference. This section supplies a specific admissible endpoint, using the preceding periodic tail argument. It is a **manual derivation, not formalized in Lean**; the separate frozen classical RH theorem is unused.

### The same native model with a recomputed enclosure

In real $L^2(0,\infty)$ take $\rho_k(u)=\{1/(ku)\}$, $Tc=\sum_{k=1}^{26}c_k\rho_k$, with columns $e_k-e_1/k$ in $Z_0$, $2\le k\le26$. The constraint remains $\sum_kc_k/k=1$, not unit Hilbert norm. On the open cell $1/(j+1)<u<1/j$, $TZ_0=v_j=((j\bmod k)/k)_{k=2}^{26}$; it vanishes above one, and cell endpoints form a null set. Redefine

$$
\begin{aligned}
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&A&=\lim_M A_M,&\mathsf J_M&=A_M^{-1},\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
B&=\sum_{k=2}^{26}\left(\frac{k-1}{k}\right)^2,&
0&\preceq A-A_M\preceq(B/M)I.
\end{aligned}
$$

The first $25$ rows are independent: coordinate twenty-six of a row relation gives $\sum_{j=1}^{25}jc_j=0$, and the remaining coordinates give $\sum_j\lfloor j/k\rfloor c_j=0$. Descending elimination for $k=25,\ldots,2$, followed by $c_1$, kills every coefficient. Thus invertibility holds exactly at integers $M\ge26$; the tail bound follows from bounded residue norms and telescoping weights.

Reuse $P_k,R_k,K,G^{\pm},H_{25,7}^{\pm}$ from the preceding section, retaining seventh-order $\Phi_{25}$, order-sixty-three $P_{23}$ and cubic $\Phi_{20},\Phi_{21},\Phi_{22}$. On $0\le x\le1$, add only

$$
\begin{aligned}
\Phi_{26}(x)&=\sum_{r=0}^{12}(-x)^r=\frac{1+x^{13}}{1+x},&
S_{26}&=S_{25}\Phi_{26},&Q_k&=R_kS_{26}/P_k,\\
z_{26}&=1-\Phi_{26}\in[0,1/2],&h_{26}^-&=1+z_{26},&h_{26}^+&=1+z_{26}+2z_{26}^2,\\
\Phi_{26}h_{26}^-&=1-z_{26}^2,&
\Phi_{26}h_{26}^+-1&=z_{26}^2(1-2z_{26})\ge0,\\
H_{26}^{\pm}&=H_{25,7}^{\pm}h_{26}^{\pm},&H_{26}^-&\le1/S_{26}\le H_{26}^+.
\end{aligned}
$$

Since $x^{13}\le x$ and $1+x\le2$, $1/2\le\Phi_{26}\le1$. Every $P_k$ divides $S_{26}=\prod_{d=2}^{26}\Phi_d$; its degree is $211$, and each nonnegative $Q_k$ has degree $210$. The period remains $S_{26}(1)=26771144400$; it does not increase. The denominator's $P_4$ already combines $\Phi_2\Phi_4$, without a duplicate $\Phi_2$ or $P_{26}$ factor. The native generating series and Tonelli give $q=\int_0^1Q(x)K(x)/S_{26}(x)\,dx$. Rebuild

$$
\begin{aligned}
L&=\tfrac12t(1+t+2t^2)G^-(t)H_{26}^-(t^4),&
U&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{26}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

The reciprocal products have degrees $2867,3078$; $D,m$ have degree $12327$, and all $50$ component integrands have degree at most $13170$. The full Jacobian is $4t^3$. All $24$ shared midpoint coordinates change, with one new coordinate; earlier certificates keep their own original midpoints.

Put $\beta_i(x)=\binom{210}{i}x^i(1-x)^{210-i}$, $Q=Z\beta$, and define

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt\quad(0\le i\le210),&b&=Z\omega,\\
\mathcal C_{26}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{26}&=\{Z\eta:|\eta_i|\le\omega_i\},&
q-\widehat q&\in\mathcal C_{26}\subseteq\mathcal B_{26},\qquad\pm b\in\mathcal C_{26}.
\end{aligned}
$$

The quadrature and reciprocal residuals give $L\le K(t^4)/S_{26}(t^4)\le U$. The measurable ratio $(K(t^4)/S_{26}(t^4)-m)/D$, set to zero where $D=0$, proves actual-error membership; constant selections give both endpoints. Since $D\ge0$, $D(0)=1/16$ and the Bernstein basis is positive in the interior, all $211$ masses are strictly positive.

### Two endpoints with the mixed term retained

Put $y=\mathsf J_{26}\widehat q$, $u=\widehat q+e$. For this fixed candidate define

$$
\begin{aligned}
\mathcal F_{26}(e)&=(Ay-u)^{\top}A^{-1}(Ay-u)
 =y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
w_e&=T(e_1-Z_0A^{-1}u),&r&=e_1-Z_0y,&
\mathcal F_{26}(e)&=\lVert Tr-w_e\rVert_2^2.
\end{aligned}
$$

Affine square completion identifies $w_e$ with the actual minimum-norm direction only when $e=q-\widehat q$. Synthetic admissible endpoints are not identified with the actual error. For any positive definite $J$, the complete signed cost is

$$
e^{\top}Je\le W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j
\qquad(e\in\mathcal B_{26}).
$$

Of the first-cutoff kernel's $44521$ ordered entries, $50$ are negative, with minimum $-629274360$; their cost must be retained. Exact rational bounds give

$$
\begin{aligned}
0.99017887&<b^{\top}\mathsf J_{26}b<0.99017888,\\
0.99017894&<W(\mathsf J_{26})<0.99017895<1,\\
0.00000007&<W(\mathsf J_{26})-b^{\top}\mathsf J_{26}b<0.00000008.
\end{aligned}
$$

This does not yet account for Gram displacement. Apply the preceding CRT mean and finite Abel identity, including its boundary term, to all $325$ new residue pairs, now with $2\le k,l\le26$ and short periods at most $650$. At $N=4096$, fresh computation gives $R_N=1735862757787/23902807500$. Put $A_c=A_N+\mu/N$, $\delta=R_N/[N(N+1)]$, $A_\pm=A_c\pm\delta I$. Exact positive LDL solves give $A_-\succ0$, hence $A_-\preceq A\preceq A_+$ and the reverse inverse order. For $u=\widehat q+\sigma b$, $\sigma\in\{-1,1\}$,

$$
y^{\top}A_-y-2y^{\top}u+u^{\top}A_+^{-1}u
 \le\mathcal F_{26}(\sigma b)\le
y^{\top}A_+y-2y^{\top}u+u^{\top}A_-^{-1}u.
$$

The two complete calculations give

| Admissible endpoint | Strict lower bound on complete squared error | Strict upper bound |
| --- | ---: | ---: |
| $-b$ | $1.06116623$ | $1.06124288$ |
| $+b$ | $0.88859346$ | $0.88881931$ |

A centered error body need not give a symmetric complete error. Since $A_{26}y=\widehat q$, subtraction gives

$$
\mathcal F_{26}(-b)-\mathcal F_{26}(b)
 =4b^{\top}A^{-1}(A-A_{26})y>0.17234692.
$$

The strict inequality comes from the two complete endpoint bounds, not a guess from coordinate signs. It measures the difference that discarding the mixed term would conceal. Thus the claim of complete error below one for every $M\ge26$ and every allowed error, with this midpoint and enclosure, already fails at the first cutoff.

### A short certificate without the large inverse sandwich

The same exact moments also support a direct native lower bound. Fix $N=256$, $u=\widehat q-b$, and take the following rational vector, with coordinates ordered by $k=2,\ldots,26$:

$$
\zeta=\frac1{1000}(-8,-8,-2,-19,0,-9,-16,-13,13,0,6,-62,
 33,31,32,13,33,29,31,27,37,28,47,41,224)^{\top}.
$$

Positive square completion gives $u^{\top}A^{-1}u\ge2\zeta^{\top}u-\zeta^{\top}A\zeta$. Combine this with $A_{256}\preceq A\preceq A_{256}+(B/256)I$, retaining the full cross term and tail debit:

$$
\begin{aligned}
\mathcal F_{26}(-b)&\ge L_{\mathrm{short}},\\
L_{\mathrm{short}}&=\sum_{j=1}^{255}
 \frac{(v_j^{\top}y)^2-(v_j^{\top}\zeta)^2}{j(j+1)}
 -2(y-\zeta)^{\top}u-\frac B{256}\lVert\zeta\rVert^2,\\
1.04945557&<L_{\mathrm{short}}<1.04945558.
\end{aligned}
$$

This needs only the first-cutoff solve and $255$ native row sums, already proving an excess over one; the finer periodic sandwich supplies the stronger interval in the table. Once the explicit vector is fixed, the bound does not depend on how it was selected.

Power-basis integration and direct rational inversion agree exactly with cyclotomic recursion, binomial reciprocal expansions, interpolation, shifted moments and fraction-free positive LDL solves on all $50$ component moments, $211$ positive masses, $44521$ kernel entries and both complete endpoint sandwiches, with zero solve residuals. These are two large algorithms by the same worker; the short certificate is also by that worker. Separate independent review checked the analytic derivation, all $325$ CRT means, native rank and finite Abel boundary terms, with $358$ small-identity checks; it did not independently replay the large moments, kernel enumeration or numerical endpoints. [Derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7406).

The conclusion excludes only this uniform guarantee for the fixed enclosure, midpoint and first cutoff. It does not lower-bound actual error, exclude every candidate, larger cutoffs or tighter enclosures, or invalidate the preceding twenty-five-function all-cutoff certificate. Growing-dimensional Nyman density needs a further argument; no zero simplicity, Hecke/Dedekind/Artin GRH or independent RH proof follows here.

### Cubic reciprocal repair: from the first cutoff to the infinite tail {#sec-appm-nyman-k26-cubic-certificate}

The failure above concerns a fixed first-order enclosure and midpoint. Increasing only the reciprocal precision for $\Phi_{26}$, then recomputing the midpoint and every mass, gives

$$
\mathcal F_M^{(3)}(e)<\frac{49991871}{50000000}=0.99983742<1
\qquad(M\ge26,\ e\in\mathcal B_{26}^{(3)}).
$$

Cutoffs are again integers; this is a **manual derivation, not formalized in Lean**. The subscript or superscript $3$ denotes this subsection's cubic enclosure and does not replace the preceding first-order inputs. The native $A_M,A,\mathsf J_M,Q,Z,B$ remain unchanged, retaining seventh-order $\Phi_{25}$, order-sixty-three $P_{23}$, cubic $\Phi_{20},\Phi_{21},\Phi_{22}$ and every other reciprocal factor. Write $z=z_{26}$ and define

$$
\begin{aligned}
h_{26,3}^-&=1+z+z^2+z^3,&h_{26,3}^+&=h_{26,3}^-+2z^4,\\
\Phi_{26}h_{26,3}^-&=1-z^4,&
\Phi_{26}h_{26,3}^+-1&=z^4(1-2z)\ge0,\\
h_{26,3}^--h_{26}^-&=z^2+z^3,&
h_{26}^+-h_{26,3}^+&=z^2(1+z)(1-2z)\ge0,\\
H_{26,3}^{\pm}&=H_{25,7}^{\pm}h_{26,3}^{\pm},&
H_{26,3}^-&\le1/S_{26}\le H_{26,3}^+.
\end{aligned}
$$

Since $0\le z\le1/2$, the residuals prove reciprocal bounds and nesting; nesting alone does not control complete error after changing the midpoint. In this section's preceding quadrature and error-set definitions, replace $H_{26}^{\pm}$ by $H_{26,3}^{\pm}$ and give $L,U,D,m,b,\widehat q,\omega$ subscript $3$, obtaining $\mathcal C_{26}^{(3)},\mathcal B_{26}^{(3)}$. Explicitly,

$$
b_3=\int_0^1 4t^3D_3Q(t^4)\,dt,\quad
\widehat q_3=\int_0^1 4t^3m_3Q(t^4)\,dt,\quad
\omega_{3,i}=\int_0^1 4t^3D_3\beta_i(t^4)\,dt,\quad b_3=Z\omega_3.
$$

The reciprocal products have degrees $2891,3102$, both $D_3,m_3$ have degree $12423$, and all $50$ component integrands have degree at most $13266$. Keep the full Jacobian $4t^3$, recomputing all $25$ midpoint coordinates and $211$ masses without reusing the old midpoint. The same measurable ratio $(K(t^4)/S_{26}(t^4)-m_3)/D_3$, set to zero where the denominator vanishes, proves

$$
q-\widehat q_3\in\mathcal C_{26}^{(3)}\subseteq\mathcal B_{26}^{(3)},\qquad
\pm b_3\in\mathcal C_{26}^{(3)}.
$$

Nonnegativity $D_3\ge0$, the value $D_3(0)=1/16$ and interior Bernstein positivity make every new mass strictly positive. Reuse the complete squared-error and signed-cost definitions, put $y_M^{(3)}=\mathsf J_M\widehat q_3$, and substitute $\widehat q_3,e,\omega_3$ for $\widehat q,e,\omega$ to obtain $\mathcal F_M^{(3)},W_3$. Still $\mathcal F_M^{(3)}(q-\widehat q_3)=\lVert T(e_1-Z_0y_M^{(3)})-w_*\rVert_2^2$, where $w_*=T(e_1-Z_0A^{-1}q)$.

The first-cutoff kernel is unchanged, retaining $50$ negative ordered entries and minimum $-629274360$; the new rational bounds are $0.93181424<b_3^{\top}\mathsf J_{26}b_3<0.93181425$ and $0.93181430<W_3(\mathsf J_{26})<0.93181431$. These are still only anchor energies. Reuse the complete inverse-order sandwich at $N=4096$ and recompute the endpoints:

$$
\begin{aligned}
0.99978444&<\mathcal F_{26}^{(3)}(-b_3)<0.99985690,\\
0.83651707&<\mathcal F_{26}^{(3)}(b_3)<0.83673069.
\end{aligned}
$$

Success at two endpoints still does not replace a whole-box proof. Apply the [pairwise CRT/Abel argument](#sec-appm-nyman-k25-seventh-order-certificate) to all $325$ pairs here, with short periods at most $650$, obtaining

$$
\begin{aligned}
R_{8192}&=\frac{2624340467057}{37182145000},&
R_{\mathrm{glob}}&=\frac{179589606389}{1859107250}<97,&
U_\mu&=\frac{309370873937}{55870214400}<\frac{277}{50}.
\end{aligned}
$$

Here $R_N$ uses partial sums at phase $N$, whereas $R_{\mathrm{glob}}$ uses the primitive prefix range, invariant under cyclic shifts; both retain the finite Abel boundary term before passing to its zero limit. They give the same forms of Loewner sandwich and phase-uniform tail bound without enumerating the full common period.

**Finite cutoffs retain every mixed term.** Take $N=8192$ and $d_M=y_M^{(3)}-y_N^{(3)}$. In the [whole-box finite-budget formula](#sec-appm-nyman-k25-seventh-order-certificate), substitute this section's $y_M^{(3)},\omega_3,W_3$ for $y_M,\omega,W$, retaining the full $-2d_M^{\top}e$, Gram displacement and periodic tail.

Exact evaluation of all rational budgets for $26\le M\le511$, $486$ in total, gives a unique maximum at $M=26$, in $(0.99983741,0.99983742)$. The reference kernel has $14$ negative ordered entries, and the tail kernel at $\mathsf J_{512}$ has $16$; the absolute costs above retain them all. The coarse isotropic sufficient budget instead peaks at $M=28$, in $(1.02275613,1.02275614)$, yet a direct complete endpoint sandwich gives $0.99940824<\mathcal F_{28}^{(3)}(-b_3)<0.99949252$. A coarse upper bound above one establishes no obstruction and does not locate the maximum actual error.

**One centered inverse interval controls every remaining cutoff.** Recompute

$$
\begin{aligned}
L_0&=(A_{16384}+(B/16384)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
R_0&=\max_k\sum_l|\mathcal D_{0,kl}|,&
y_c&=(\mathsf J_{512}-\mathcal D_0/2)\widehat q_3.
\end{aligned}
$$

For $M\ge512$, inverse order gives $0\preceq\Delta_M=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0\preceq R_0I$. Reuse the preceding scalar polarization proof, putting $T_0=\mathcal D_0/2-\Delta_M$. Then $-\mathcal D_0/2\preceq T_0\preceq\mathcal D_0/2$, and for any $w$ and $t>0$,

$$
4t|w^{\top}T_0\widehat q_3|
 \le w^{\top}\mathcal D_0w+t^2\widehat q_3^{\top}\mathcal D_0\widehat q_3,
\qquad
\lVert y_M^{(3)}-y_c\rVert^2
 \le\frac{R_0}{4}\widehat q_3^{\top}\mathcal D_0\widehat q_3.
$$

Optimize over $t$, then take $w=T_0\widehat q_3$ to obtain the second inequality; zero cases follow by a limit, without matrix commutation or invertibility of $\mathcal D_0$. Exact outward rounding gives

$$
\begin{aligned}
W_3(\mathsf J_{512})&<\frac{44957583}{50000000},&R_0&<695,&
\widehat q_3^{\top}\mathcal D_0\widehat q_3&<\frac{583747}{100000000},\\
\lVert y_c\rVert&<\frac{921}{500},&
\sqrt{695\cdot\frac{583747}{100000000}}&<\frac{20143}{10000},&
\lVert y_M^{(3)}\rVert&<\frac{56983}{20000}.
\end{aligned}
$$

The complete-error identity again retains all mixed terms:

$$
e^{\top}\mathsf J_Me+(y_M^{(3)})^{\top}(A-A_M)y_M^{(3)}-\mathcal F_M^{(3)}(e)
 =(\widehat q_3+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_3+e)\ge0.
$$

Thus, for every $M\ge512$ and $e\in\mathcal B_{26}^{(3)}$,

$$
\begin{aligned}
\mathcal F_M^{(3)}(e)&<\frac{44957583}{50000000}
 +\left(\frac{56983}{20000}\right)^2
 \left(\frac{277}{50M}+\frac{97}{M(M+1)}\right)\\
 &\le\frac{5200510618610039}{5253120000000000}<0.98998512<1.
\end{aligned}
$$

Only the two scalar reciprocal factors decrease with $M$; complete-error monotonicity is unnecessary. Together with the $486$ finite budgets, this proves the bound at the start of this subsection for every invertible cutoff and every box error; actual-error membership gives the same guarantee for the actual direction.

Two exact algorithms match all $50$ component moments, $211$ positive masses, $44521$ first-cutoff kernel entries, every finite budget and the centered inverse-interval inputs. Power-basis integration and rank-one inverse updates agree with cyclotomic recursion, binomial expansion, node interpolation, shifted moments and fresh fraction-free positive LDL solves at every cutoff; all solve residuals are zero. These are two large arithmetic algorithms by the same worker. Separate independent analytic review checked the reciprocal residuals, native rank, CRT/Abel and centered inverse arguments, passing $5026$ small exact assertions; it did not independently replay the large moments, masses, kernels or all numerical budgets, and is not Lean verification. [Derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7446).

The cubic repair preserves the first-order enclosure's original midpoint and failure proof. Since the midpoints differ, enclosure nesting cannot order actual errors; neither synthetic endpoint is identified with the actual error. This bound in a fixed twenty-six-function space proves neither growing-dimensional Nyman density, zero simplicity, Hecke/Dedekind/Artin GRH nor an independent RH proof; the separate frozen classical RH theorem is not used.

## Twenty-seven functions: reciprocal precision separates obstruction from all-cutoff control {#sec-appm-nyman-k27-first-cutoff-classification}

Enlarging the native space changes both Gram displacement and midpoint. First-order, cubic and seventh-order $\Phi_{27}$ enclosures all fail at the first cutoff, yet each admits a limiting center with uniform subunit error; cubic and seventh-order enclosures give sufficient cutoffs $1509$ and $1196$, respectively. The fifteenth-order enclosure bounds the complete squared direction error below $0.99945141$ for every integer $M\ge27$ throughout its new box. This is a **manual derivation, not formalized in Lean**. The index $r=1,3,7,15$ keeps separate midpoints and preserves every preceding conclusion.

Extend the [native model](#sec-appm-nyman-k26-first-cutoff-obstruction) to functions $1\le k\le27$ and coordinates $2\le k\le27$, redefining $T,Z_0,v_j,A_M,A,\mathsf J_M,q,B$ in real $L^2(0,\infty)$ with $\sum_kc_k/k=1$. Coordinate twenty-seven of a row relation gives a vanishing weighted sum; descending elimination for $k=26,\ldots,2$ kills the remaining coefficients, followed by the first row coefficient. Thus the first $26$ rows are independent, $A_M$ is positive definite exactly at integers $M\ge27$, and $0\preceq A-A_N\preceq(B/N)I$.

Retain cubic $\Phi_{26}$, seventh-order $\Phi_{25}$, order-sixty-three $P_{23}$ and every accepted reciprocal factor; vary only the new factor order:

$$
\begin{aligned}
\Phi_{27}(x)&=1+x^9+x^{18},&z&=1-\Phi_{27}/3\in[0,2/3],\\
h_r^-&=\tfrac13\sum_{j=0}^r z^j,&h_r^+&=h_r^-+z^{r+1},\\
\Phi_{27}h_r^-&=1-z^{r+1},&\Phi_{27}h_r^+-1&=(\Phi_{27}-1)z^{r+1}\ge0,\\
h_3^--h_1^-&=z^2(1+z)/3,&h_1^+-h_3^+&=z^2(1+z)(2/3-z)\ge0,\\
h_7^--h_3^-&=z^4(1+z+z^2+z^3)/3,&h_3^+-h_7^+&=z^4(1+z+z^2+z^3)(2/3-z)\ge0,\\
h_{15}^--h_7^-&=\tfrac13z^8\sum_{j=0}^7z^j,&h_7^+-h_{15}^+&=z^8(2/3-z)\sum_{j=0}^7z^j\ge0,\\
S_{27}&=S_{26}\Phi_{27}=\prod_{d=2}^{27}\Phi_d,&Q_k&=R_kS_{27}/P_k,\\
H_{27,r}^{\pm}&=H_{26,3}^{\pm}h_r^{\pm},&H_{27,r}^-&\le1/S_{27}\le H_{27,r}^+.
\end{aligned}
$$

On $[0,1]$, $1\le\Phi_{27}\le3$, with nonnegative factors; the residuals prove both reciprocal bounds and nesting. The denominator has degree $229$, each nonnegative $Q_k$ has degree $228$, and $S_{27}(1)=80313433200$. Every $P_k$ divides the denominator without duplicating the cyclotomic factors of $P_4$. The generating series gives $q=\int_0^1QK/S_{27}\,dx$. Using the preceding quadrature factors $G^{\pm}$, rebuild for each $r$

$$
\begin{aligned}
L_r&=\tfrac12t(1+t+2t^2)G^-(t)H_{27,r}^-(t^4),&U_r&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{27,r}^+(t^4),\\
D_r&=(U_r-L_r)/2,&m_r&=(U_r+L_r)/2,\\
b_r&=\int_0^1 4t^3D_r(t)Q(t^4)\,dt,&
\widehat q_r&=\int_0^1 4t^3m_r(t)Q(t^4)\,dt.
\end{aligned}
$$

The full Jacobian is $4t^3$. Recompute all $52$ component moments for each group: the first-order enclosure changes all $25$ inherited midpoint coordinates, and cubic, seventh-order and fifteenth-order enclosures each change all $26$ coordinates again. The degrees are

| Order $r$ | $H_{27,r}^-,H_{27,r}^+$ | $D_r,m_r$ | Component integrands at most |
| --- | --- | --- | --- |
| $1$ | $2909,3138$ | $12567$ | $13482$ |
| $3$ | $2945,3174$ | $12711$ | $13626$ |
| $7$ | $3017,3246$ | $12999$ | $13914$ |
| $15$ | $3161,3390$ | $13575$ | $14490$ |

Write $\beta_i(x)=\binom{228}{i}x^i(1-x)^{228-i}$ and $Q=Z\beta$, and define

$$
\begin{aligned}
\omega_{r,i}&=\int_0^1 4t^3D_r(t)\beta_i(t^4)\,dt\quad(0\le i\le228),&b_r&=Z\omega_r,\\
\mathcal C_{27}^{(r)}&=\left\{\int_0^1 4t^3D_r(t)Q(t^4)\xi(t)\,dt: \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{27}^{(r)}&=\{Z\eta:|\eta_i|\le\omega_{r,i}\},&q-\widehat q_r&\in\mathcal C_{27}^{(r)}\subseteq\mathcal B_{27}^{(r)},\qquad\pm b_r\in\mathcal C_{27}^{(r)}.
\end{aligned}
$$

Quadrature and reciprocal bounds give $L_r\le K(t^4)/S_{27}(t^4)\le U_r$. The measurable ratio $(K(t^4)/S_{27}(t^4)-m_r)/D_r$, set to zero where the denominator vanishes, proves membership; constant selections give the synthetic endpoints. Nonnegativity $D_r\ge0$, the value $D_r(0)=1/16$ and interior Bernstein positivity make all $229$ masses in each group strictly positive. Nesting does not order complete errors at different midpoints.

**Compare complete error separately from anchor energy.** For $y_M^{(r)}=\mathsf J_M\widehat q_r$ and $u=\widehat q_r+e$, square completion gives

$$
\begin{aligned}
\mathcal F_M^{(r)}(e)&=(Ay_M^{(r)}-u)^{\top}A^{-1}(Ay_M^{(r)}-u)\\ &=(y_M^{(r)})^{\top}Ay_M^{(r)}-2(y_M^{(r)})^{\top}u+u^{\top}A^{-1}u,\\
e^{\top}Je&\le W_r(J):=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{r,i}\omega_{r,j} \quad(J\succ0,\ e\in\mathcal B_{27}^{(r)}).
\end{aligned}
$$

This is the squared distance between $T(e_1-Z_0y_M^{(r)})$ and $T(e_1-Z_0A^{-1}u)$; the latter is the actual affine minimum only at the actual error. The first-cutoff kernel is unchanged between enclosures: its $52441$ ordered entries have minimum $2$, with no negative entries. Thus $W_r(\mathsf J_{27})=b_r^{\top}\mathsf J_{27}b_r$, but this does not bound the complete first-cutoff error.

Reuse the CRT means and finite Abel proof, including its boundary term, for all $351$ residue pairs, with short periods at most $702$. Recomputed phase partial sums give

$$
\begin{aligned}
R_{4096}&=\frac{627099354029}{7967602500},&R_{8192}&=\frac{22692416845961}{295699458600},\\
A_{\pm,N}&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,&0&\prec A_{-,N}\preceq A\preceq A_{+,N}.
\end{aligned}
$$

Positive LDL checks and inverse order give complete endpoint sandwiches: for $y=y_{27}^{(r)}$, $u=\widehat q_r+\sigma b_r$, $\sigma\in\{-1,1\}$ and $N=4096,8192$, with seventh-order and fifteenth-order table intervals evaluated at $N=4096$:

$$
y^{\top}A_{-,N}y-2y^{\top}u+u^{\top}A_{+,N}^{-1}u \le\mathcal F_{27}^{(r)}(\sigma b_r)\le y^{\top}A_{+,N}y-2y^{\top}u+u^{\top}A_{-,N}^{-1}u.
$$

| Order $r$ | Strict interval for $W_r(\mathsf J_{27})$ | Strict interval for $\mathcal F_{27}^{(r)}(-b_r)$ | Strict interval for $\mathcal F_{27}^{(r)}(b_r)$ |
| --- | --- | --- | --- |
| $1$ | $(0.98073308,0.98073309)$ | $(1.05245626,1.05253648)$ | $(0.88120080,0.88142447)$ |
| $3$ | $(0.94714133,0.94714134)$ | $(1.01617484,1.01625496)$ | $(0.85505813,0.85528120)$ |
| $7$ | $(0.93336735,0.93336736)$ | $(1.00142131,1.00150130)$ | $(0.84379156,0.84401384)$ |
| $15$ | $(0.93130696,0.93130697)$ | $(0.99923583,0.99931578)$ | $(0.84203829,0.84226038)$ |

**Native dual witnesses.** Coordinates follow $k=2,\ldots,27$; each witness needs its own accepted moments. First-order and cubic witnesses use $255$ rows; the seventh-order witness uses $1023$ rows and a periodic tail bound. Fix

$$
\begin{aligned}
\zeta_1&=\tfrac1{1000}(-6,-7,-5,-16,-4,-8,-5,-37,16,-5,8,-34,-3,27,21,20,30,29,16,33,31,27,29,40,62,197)^{\top},\\
\zeta_3&=\tfrac1{1000}(-6,-8,-5,-17,-3,-8,-4,-37,19,-3,10,-33,-1,31,23,24,32,34,17,37,34,31,30,44,65,206)^{\top},\\
\zeta_7&=\tfrac1{100000}(-617,-771,-445,-1531,-94,-627,-295,-3086,1858,55,1037,-3183,503,3108,2547,2555,2951,3372,2068,3539,3228,3349,3000,4147,7877,17844)^{\top}.
\end{aligned}
$$

For $r=1,3,7$, put $y=y_{27}^{(r)}$ and $u=\widehat q_r-b_r$. The inequality $u^{\top}A^{-1}u\ge2\zeta_r^{\top}u-\zeta_r^{\top}A\zeta_r$ and the native tail bound retain the full cross term and tail debit, giving

$$
\begin{aligned}
\mathcal F_{27}^{(r)}(-b_r)&\ge L_{\mathrm{dual},r} :=\sum_{j=1}^{N_r-1}\frac{(v_j^{\top}y)^2-(v_j^{\top}\zeta_r)^2}{j(j+1)}-2(y-\zeta_r)^{\top}u+\tau_r,\\
N_1=N_3&=256,&\tau_r&=-\frac B{256}\lVert\zeta_r\rVert^2\quad(r=1,3),\\
N_7&=1024,&R_{1024}&=\frac{7722234894029}{100391791500},\\
\tau_7&=\frac{y^{\top}\mu y-\zeta_7^{\top}\mu\zeta_7}{1024} -\frac{R_{1024}(\lVert y\rVert^2+\lVert\zeta_7\rVert^2)}{1024\cdot1025},\\
1.04158105&<L_{\mathrm{dual},1}<1.04158106,&1.00506057&<L_{\mathrm{dual},3}<1.00506058,\\
1.00084200&<L_{\mathrm{dual},7}<1.00084201.
\end{aligned}
$$

**Limiting-center success differs from first-cutoff success.** For each $r$, take $y_\infty^{(r)}=A^{-1}\widehat q_r$. Then $\mathcal F_\infty^{(r)}(e)=e^{\top}A^{-1}e\le e^{\top}\mathsf J_{27}e\le W_r(\mathsf J_{27})<1$ throughout its own box, excluding an every-candidate obstruction. Inverse continuity and compactness of each fixed box give eventual uniform success; no numerical cutoff is supplied for the first-order enclosure.

**One inverse-interval argument, with precision kept separate.** For $r=3,7,15$, the complete-error identity and inverse intervals are

$$
\begin{aligned}
e^{\top}\mathsf J_Me+(y_M^{(r)})^{\top}(A-A_M)y_M^{(r)}-\mathcal F_M^{(r)}(e)&=(\widehat q_r+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_r+e)\ge0,\\
N_{0,3}=N_{0,7}&=4096,\quad N_{0,15}=16384,\quad L_{0,r}=(A_{N_{0,r}}+(B/N_{0,r})I)^{-1},\\
\mathcal D_{0,r}&=\mathsf J_{512}-L_{0,r},\quad R_{0,r}=\max_k\sum_l|\mathcal D_{0,r,kl}|,\quad y_{c,r}=(\mathsf J_{512}-\mathcal D_{0,r}/2)\widehat q_r.
\end{aligned}
$$

For $M\ge512$, inverse order gives $L_{0,r}\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}$. For $r=3,7$, retain $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_{27}e\le W_r(\mathsf J_{27})$; for order fifteen use $W_{15}(\mathsf J_{512})$, retaining all ordered costs at that cutoff. Scalar polarization in the [centered inverse-interval proof](#sec-appm-nyman-k25-seventh-order-certificate) gives $\lVert y_M^{(r)}-y_{c,r}\rVert^2\le(R_{0,r}/4)\widehat q_r^{\top}\mathcal D_{0,r}\widehat q_r$ without commutation or invertibility of $\mathcal D_{0,r}$. Outward rational bounds satisfy $\widehat q_r^{\top}\mathcal D_{0,r}\widehat q_r<\varepsilon_r$, $\lVert y_{c,r}\rVert<c_r$ and $\sqrt{\overline R_r\varepsilon_r}<d_r$, hence $\lVert y_M^{(r)}\rVert<\nu_r=c_r+d_r/2$, with $R_{0,r}<\overline R_r=1120$ for $r=3,7$ and $R_{0,r}<\overline R_r=719$ for $r=15$. The first two rows retain $W_r(\mathsf J_{27})<\alpha_r$; the last has $W_{15}(\mathsf J_{512})<\alpha_{15}$:

| $r$ | $\alpha_r$ | $\varepsilon_r$ | $c_r$ | $d_r$ | $\nu_r$ |
| --- | --- | --- | --- | --- | --- |
| $3$ | $47357067/50000000$ | $185321/12500000$ | $829/500$ | $40749/10000$ | $73909/20000$ |
| $7$ | $2916773/3125000$ | $737753/50000000$ | $331/200$ | $10163/2500$ | $9219/2500$ |
| $15$ | $89996121/100000000$ | $579883/100000000$ | $899/500$ | $1021/500$ | $2819/1000$ |

Phase-invariant primitive prefix ranges give the common periodic tail bound $y^{\top}(A-A_M)y\le(U_\mu/M+R_{\mathrm{glob}}/[M(M+1)])\lVert y\rVert^2$. Therefore

$$
\begin{aligned}
R_{\mathrm{glob}}&=\frac{5245504131073}{50195895750}<105,&U_\mu&=\frac{2900863474633}{502831929600}<\frac{577}{100},\\
\mathcal F_M^{(r)}(e)&<\alpha_r+\nu_r^2\left(\frac{577}{100M}+\frac{105}{M(M+1)}\right)\quad(e\in\mathcal B_{27}^{(r)},\ M\ge512).
\end{aligned}
$$

| $r$ | Sufficient cutoff $M_r$ | Budget at $M_r$ | Strictly below |
| --- | --- | --- | --- |
| $3$ | $1509$ | $9114257558000137/9114360000000000$ | $0.99998877<1$ |
| $7$ | $1196$ | $14202059866343/14202500000000$ | $0.99996902<1$ |
| $15$ | $512$ | $8691237116879/8755200000000$ | $0.99269430<1$ |

Only the two scalar reciprocals decrease with $M$; no complete-error monotonicity is asserted. Actual-error membership supplies the same actual-direction guarantee. Throughout each respective box, every integer $M\ge M_r$ obeys the tabulated strict bound. Both $1509$ and $1196$ are sufficient, not proved minimal; integers $28\le M\le1508$ for the cubic group and $28\le M\le1195$ for the seventh-order group remain unclassified. An upper budget above one at $1508$ or $1195$ is not a failure proof. The fifteenth-order row covers the infinite tail from $512$.

**Every finite cutoff at order fifteen.** Two subunit endpoints do not replace a whole-box proof. Put $N=8192$ and $d_M=y_M^{(15)}-y_N^{(15)}$; expand the complete error before applying $A^{-1}\preceq\mathsf J_N$ and $\widehat q_{15}=A_Ny_N^{(15)}$:

$$
\begin{aligned}
\mathcal F_M^{(15)}(e)&\le C_M:=W_{15}(\mathsf J_N)+2\sum_i\omega_{15,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
 &\quad+\frac{(y_M^{(15)})^{\top}\mu y_M^{(15)}}N+\frac{R_N\lVert y_M^{(15)}\rVert^2}{N(N+1)}<0.99945141\quad(27\le M\le511,\ e\in\mathcal B_{27}^{(15)}).
\end{aligned}
$$

All $485$ budgets have outward enclosures, with a unique largest sufficient budget at $M=28$, in $(0.9994514068,0.9994514069)$; $W_{15}(\mathsf J_{8192})$ lies in $(0.8989284790,0.8989284791)$. Every ordered kernel cost, linear absolute cost and mixed term is retained; this does not locate an actual-error extremum. Combining the infinite tail gives $\mathcal F_M^{(15)}(e)<0.99945141<1$ for every integer $M\ge27$ and every $e\in\mathcal B_{27}^{(15)}$. The new midpoint removes its own first-cutoff obstruction while the old midpoint counterexamples remain valid.

For each group, power-basis integration and direct rational inversion agree with cyclotomic recursion, binomial reciprocals, node interpolation, shifted moments and fraction-free positive LDL solves on all $52$ moments, $229$ positive masses and $52441$ kernel entries; cubic, seventh-order and fifteenth-order groups also match centered inverse inputs. Every solve residual is zero. These are two large algorithms by the same worker. Independent analytic review passed $6974$ small assertions for the first-order group and $10084$ for the cubic group; seventh-order independent analytic and endpoint review passed $16717$ and $1537$ small assertions. Independent conditional witness replays passed $3334$ assertions each for first-order and cubic witnesses, and $3128$ for the seventh-order periodic witness, using accepted large moments; they did not independently reconstruct them. This is not Lean verification. Fifteenth-order independent analytic review passed $19243$ exact assertions. A separate $320$-bit Arb conditional replay reconstructed $S,Q,Z$, built each native Gram and inverse afresh, and enclosed every finite budget and the tail bound. Its large midpoint, width and mass inputs remain conditional producer rationals; it did not independently reconstruct those $52$ moments or $229$ masses. [Fifteenth-order derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7551) · [First-order derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7467) · [Cubic derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7493) · [Seventh-order derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7524).

Each failure witness is a synthetic endpoint in the common measurable-selection enclosure, not a lower bound for the actual moment error; first-cutoff failure cannot be extended to every later cutoff. All four groups retain their original midpoints and conclusions. This fixed-space calculation proves neither growing-dimensional density, an independent RH proof, zero simplicity nor Hecke/Dedekind/Artin GRH; the separate frozen classical RH theorem is unused.
