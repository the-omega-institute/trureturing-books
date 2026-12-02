# M.8 Complete error certificates for rational Nyman directions {#sec-appm-nyman-direction-certificates}

[Shared-kernel positivity](appendix-m-nyman-kernel-positivity.md) determines exact worst energies on finite error sets, but the actual direction also depends on the truncated Gram matrix. Here both enter one budget: recompute rational midpoints for eight and then nine functions, use finitely many continuum kernel certificates for the smaller cutoffs, and control the entire infinite tail by an inverse sandwich. Both constructions start at the first invertible cutoff; kernel positivity alone does not guarantee a small enough error.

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
