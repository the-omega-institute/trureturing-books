# M.8 Complete error certificates for rational Nyman directions {#sec-appm-nyman-direction-certificates}

[Shared-kernel positivity](appendix-m-nyman-kernel-positivity.md) determines exact worst energies on finite error sets, but the actual direction also depends on the truncated Gram matrix. First put both into one budget: recompute rational midpoints for eight, nine and ten functions, use finitely many continuum kernel certificates for the smaller cutoffs, and control the entire infinite tail by an inverse sandwich. Each construction starts at its first invertible cutoff. The eleven-function example further separates an enclosure obstruction from actual direction error: a broad enclosure allows the full direction quadratic to exceed one; tightening the new denominator's reciprocal bounds and recomputing the midpoint, together with finite Gram blocks and an inverse sandwich, bounds the actual squared error below $3579/4000$ from the first invertible cutoff onward. The twelve-function extension shows that even when an added function leaves the residue period unchanged, the rational midpoint must still be recomputed; the same method first gives a squared-error bound of $143767/160000<9/10$ at every invertible cutoff, then uses convexity and composite quadrature with separately recomputed midpoints to tighten the guarantees to $93779/128000<3/4$ and $33/50<2/3$.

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

## M.8.3 Ten functions: retain one omitted cell {#sec-appm-nyman-k10-direction}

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

The second identity uses the preceding positive Laplace representation and period cancellation. Write $F_{10}=1-z_{10}$, where $z_{10}=x(1-x)(1+x^2)\in[0,1/2]$; the other factors are visibly positive. Consequently every $Q_k$ is strictly positive on $[0,1]$.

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
