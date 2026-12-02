# M.7 Shared Nyman kernel positivity and exact error energy {#sec-appm-nyman-kernel-positivity}

The [spatial certificate](appendix-m-nyman-spatial-certificates.md) bounds shared error by an interval polytope or a panel trace. This section first computes exact worst energies with fixed anchor midpoints, then constructs rational anchors in seven- and eight-function spaces. The inverse-Gram kernel comparisons for $K=4,5,6,7$ each cover every Gram cutoff. Negative monomial coefficients in the six- and eight-function cases motivate Bernstein bases. For the eighth function, finite Bernstein certificates and inverse order control the actual direction at every cutoff without requiring a uniform kernel-positivity theorem.

Retain the spatial certificate's nonnegative polynomial width $D=(B^+-B^-)/2$, residue polynomial $V$ and Gram inverse $\mathsf J_M$ at $J=1$. Write $P_p(x)=1+x+\cdots+x^{p-1}$. This section contains **manual derivations, not separately checked in Lean**. It uses neither RH nor Dirichlet GRH nor zero simplicity.

## M.7.1 Three-dimensional error at every Gram cutoff {#sec-appm-nyman-k4-kernel}

**The quartic residue kernel has an exact worst energy (manual derivation).** Begin with the exact worst energy at the first Gram cutoff, then extend it to every cutoff below. For $J=1$, retain the spatial certificate's polynomial $D$ and write

$$
\begin{aligned}
g(x)&=(1-x+x^2)(1-x^2+x^4),&
V(x)&=g(x)Q(x),\\
Q(x)&=\begin{pmatrix}
(1+x^2)(1+x+x^2)/2\\
(1+2x)(1+x)(1+x^2)/3\\
(1+2x+3x^2)(1+x+x^2)/4
\end{pmatrix},\\
\mathcal C_D&=\left\{\int_0^1D(x)V(x)\xi(x)\,dx:
                  \xi:[0,1]\to\mathbb R\text{ measurable},\ |\xi|\le1\right\},&
b_D&=\int_0^1D(x)V(x)\,dx.
\end{aligned}
$$

Both factors of $g$ are at least $3/4$ on $[0,1]$, so $g>0$. Hence the support in any direction $n$ is $\int_0^1Dg|n^{\top}Q|\,dx$: choose $\xi=\operatorname{sgn}(n^{\top}Q)$ to attain it. Its sign changes are governed by a polynomial of degree at most four. For the actual inverse $\mathsf J_4$, an additional positivity removes even this root calculation.

Let $a(x)=(1,x,x^2,x^3,x^4)^{\top}$ and let $U$ be the rational coefficient matrix defined by $Q(x)=Ua(x)$. Direct multiplication gives

$$
C:=U^{\top}\mathsf J_4U
 =\frac19\begin{pmatrix}
18&18&18&6&12\\
18&72&72&78&48\\
18&72&180&150&84\\
6&78&150&146&76\\
12&48&84&76&44
\end{pmatrix}.
$$

Every entry is positive. For $e\in\mathcal C_D$, put $\mu_i=\int_0^1Dg x^i\xi\,dx$ and $\tau_i=\int_0^1Dg x^i\,dx$ for $0\le i\le4$. Then $e=U\mu$, $b_D=U\tau$, and $|\mu_i|\le\tau_i$. Entrywise positivity therefore gives

$$
\begin{aligned}
e^{\top}\mathsf J_4e
 &=\sum_{i,j=0}^4C_{ij}\mu_i\mu_j
 \le\sum_{i,j=0}^4C_{ij}\tau_i\tau_j
 =b_D^{\top}\mathsf J_4b_D,\\
\max_{e\in\mathcal C_D}e^{\top}\mathsf J_4e
 &=b_D^{\top}\mathsf J_4b_D
 =:\mathcal K_D.
\end{aligned}
$$

The choices $\xi\equiv1$ and $\xi\equiv-1$ attain the bound. This proves the maximum over the shared-error set, rather than only a matrix majorant; the true kernel error is one particular member of that set. All five moments and $\mathcal K_D$ are rational for every fixed $N,L$. This first calculation uses the actual $M=4$ inverse; positive semidefiniteness alone does not imply entrywise positivity.

For the preceding $N=L=0$ example, exact integration gives

$$
\begin{aligned}
b_D&=\left(\frac{1670604911}{11174042880},
           \frac{700643407}{4190266080},
           \frac{1224383071}{7449361920}\right)^{\top},\\
\mathcal K_D
 &=\frac{17674711289416249763}{70233319284794265600}
 <\frac{13}{50}<\mathcal H_4<\mathcal E_4^{\mathrm{Lap}}.
\end{aligned}
$$

Here $\mathcal H_4$ uses the spatial certificate's four panels and allocations. The exact shared-set maximum is approximately $0.25165707$, rounded to eight decimal places. This improves the certificate with precisely the same anchor midpoint; it does not evaluate the actual anchor error.

**The same constant signs maximize energy at every Gram cutoff (manual derivation).** Positive semidefinite order controls energies but does not preserve individual off-diagonal entries. To extend the exact identity, put $C_M=U^{\top}\mathsf J_MU$, with indices $0\le i,j\le4$. For integers $4\le s\le M\le t$, define

$$
\begin{aligned}
p_i(s,t)&=(C_s)_{ii}-(C_t)_{ii},&
\ell(s,t)&=\min_{i,j}\left\{(C_t)_{ij}
                          -\frac{p_i(s,t)+p_j(s,t)}2\right\},\\
(C_M)_{ij}&\ge\ell(s,t).
\end{aligned}
$$

Indeed, $0\preceq C_M-C_t\preceq C_s-C_t$. For a positive semidefinite matrix $E$, $|E_{ij}|\le\sqrt{E_{ii}E_{jj}}\le(E_{ii}+E_{jj})/2$. Its diagonal entries here are at most $p_i(s,t)$, giving the stated lower bound without assuming entrywise monotonicity.

One more finite matrix covers every larger cutoff. The Gram tail bound in M.6.3 gives $0\preceq A-A_T\preceq(B/T)I$, where $B=181/144$. Set

$$
\begin{aligned}
L_T&=(A_T+(B/T)I)^{-1},&
p_i^{\mathrm{tail}}&=\bigl[U^{\top}(\mathsf J_T-L_T)U\bigr]_{ii},\\
\ell_T^{\mathrm{tail}}
 &=\min_{i,j}\left\{(C_T)_{ij}
                    -\frac{p_i^{\mathrm{tail}}+p_j^{\mathrm{tail}}}2\right\}.
\end{aligned}
$$

For $M\ge T$, $L_T\preceq\mathsf J_M\preceq\mathsf J_T$. Apply the same entry bound to $U^{\top}(\mathsf J_T-\mathsf J_M)U$ to obtain $(C_M)_{ij}\ge\ell_T^{\mathrm{tail}}$. All matrices in the following table are rational: form $A_m=\sum_{1\le j<m}v_jv_j^{\top}/[j(j+1)]$, invert its three-by-three matrix, and evaluate the displayed minima. The last column gives rational lower bounds, not decimal estimates.

| Cutoffs covered | Quantity evaluated | Lower bound |
| --- | --- | --- |
| $M=4$ | $\min_{i,j}(C_4)_{ij}$ | $666/1000$ |
| $M=5$ | $\min_{i,j}(C_5)_{ij}$ | $660/1000$ |
| $M=6$ | $\min_{i,j}(C_6)_{ij}$ | $596/1000$ |
| $M=7$ | $\min_{i,j}(C_7)_{ij}$ | $756/1000$ |
| $8\le M\le12$ | $\ell(8,12)$ | $187/1000$ |
| $12\le M\le24$ | $\ell(12,24)$ | $202/1000$ |
| $24\le M\le48$ | $\ell(24,48)$ | $381/1000$ |
| $48\le M\le96$ | $\ell(48,96)$ | $468/1000$ |
| $96\le M\le192$ | $\ell(96,192)$ | $510/1000$ |
| $M\ge192$ | $\ell_{192}^{\mathrm{tail}}$ | $116/1000$ |

Thus every entry of $C_M$ exceeds $1/10$ for every integer $M\ge4$. Repeating the nonnegative-moment argument gives, for every fixed nonnegative polynomial width $D$,

$$
\mathcal K_{D,M}:=\max_{e\in\mathcal C_D}e^{\top}\mathsf J_Me
                =b_D^{\top}\mathsf J_Mb_D\qquad(M\ge4).
$$

The two constant signs still attain the maximum, including the degenerate case $D=0$. Once $b_D$ is prepared, each Gram update needs one rational quadratic form. For the same $N=L=0$ midpoint above, exact rational substitution gives $19/100<\mathcal K_{D,192}<1/5<1/4<\mathcal K_{D,4}$; the new value is approximately $0.19517067$, rounded to eight decimal places. This decrease concerns the certified shared-error set, not the unknown actual error.

## M.7.2 Coefficient positivity for four-dimensional error {#sec-appm-nyman-k5-kernel}

**Constant signs maximize four-dimensional error at every cutoff (manual derivation).** Adding the fifth Nyman function makes the error space four-dimensional and increases the residue period from $12$ to $60$. First compute the exact maximum at the first Gram cutoff, then use uniform positivity to cover every later cutoff. To distinguish these matrices from the three-dimensional ones above, define

$$
\begin{aligned}
v_j^{(5)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^5,&
A_M^{(5)}&=\sum_{j=1}^{M-1}\frac{v_j^{(5)}(v_j^{(5)})^{\top}}{j(j+1)},&
\mathsf J_M^{(5)}&=(A_M^{(5)})^{-1}\quad(M\ge5),\\
V_5(x)&=\sum_{j=1}^{60}v_j^{(5)}x^{j-1},&
S(x)&=P_3(x)P_4(x)P_5(x),&
g_5(x)&=\frac{P_{60}(x)}{S(x)}.
\end{aligned}
$$

Since $P_3,P_4,P_5$ are pairwise coprime and divide $P_{60}$, $g_5$ is a polynomial. Its numerator and denominator are positive on $[0,1]$, so $g_5>0$. Each coordinate satisfies $V_{5,k}=R_kP_{60}/P_k$, where $R_k(x)=\sum_{r=1}^{k-1}rx^{r-1}/k$. After canceling the common factor, the degree is at most eight:

$$
\begin{aligned}
V_5(x)&=g_5(x)U_5a_8(x),&
a_8(x)&=(1,x,\ldots,x^8)^{\top},\\
U_5&=\operatorname{diag}(1/2,1/3,1/4,1/5)
\begin{pmatrix}
1&2&4&5&6&5&4&2&1\\
1&4&7&10&12&11&8&5&2\\
1&4&10&15&18&17&14&8&3\\
1&4&10&19&25&26&20&11&4
\end{pmatrix},\\
\mathsf J_5^{(5)}&=\frac1{18}
\begin{pmatrix}
252&-36&-180&15\\
-36&360&-144&-150\\
-180&-144&720&-390\\
15&-150&-390&625
\end{pmatrix}.
\end{aligned}
$$

Multiplying the last matrix by the defining four-term Gram sum gives the identity matrix. Put $C_5=U_5^{\top}\mathsf J_5^{(5)}U_5$. Its row minima give a finite rational positivity certificate:

$$
\left(\min_{0\le j\le8}(C_5)_{ij}\right)_{i=0}^8
 =\frac1{18}(21,72,108,108,123,81,54,27,21)^{\top}.
$$

In particular, every entry is at least $7/6$, so $V_5(x)^{\top}\mathsf J_5^{(5)}V_5(y)>0$ for every $x,y\in[0,1]$. This uses the actual inverse and its coefficients; positive semidefiniteness alone does not imply it.

Now allow any nonnegative integrable width $D$ and define

$$
\begin{aligned}
\mathcal C_D^{(5)}&=\left\{\int_0^1D(x)V_5(x)\xi(x)\,dx:
                 \xi\text{ measurable},\ |\xi|\le1\right\},&
b_D^{(5)}&=\int_0^1D(x)V_5(x)\,dx,\\
\mu_i&=\int_0^1Dg_5x^i\xi\,dx,&
\tau_i&=\int_0^1Dg_5x^i\,dx\quad(0\le i\le8).
\end{aligned}
$$

As in three dimensions, $e=U_5\mu$, $b_D^{(5)}=U_5\tau$ and $|\mu_i|\le\tau_i$. Hence

$$
e^{\top}\mathsf J_5^{(5)}e
 \le\sum_{i,j=0}^8(C_5)_{ij}\tau_i\tau_j
 =(b_D^{(5)})^{\top}\mathsf J_5^{(5)}b_D^{(5)},\qquad
\max_{e\in\mathcal C_D^{(5)}}e^{\top}\mathsf J_5^{(5)}e
 =(b_D^{(5)})^{\top}\mathsf J_5^{(5)}b_D^{(5)}.
$$

Constant signs $\xi\equiv\pm1$ attain equality. If $D$ is not zero almost everywhere, every summand in the difference is nonnegative, and equality forces $|\mu_0|=\tau_0$. Since $g_5>0$, this forces $\xi$ to have one constant sign almost everywhere for the measure $D(x)\,dx$. Thus the maximizing vectors are exactly $\pm b_D^{(5)}$.

Use $p=60$ in the spatial certificate's Laplace endpoints and take $D=(\mathcal U_NH_{60,L}^+-\mathcal L_NH_{60,L}^-)/2$. The width is then a rational polynomial and the maximum is rational. The actual anchor and the midpoint of these same endpoints satisfy

$$
q^{(5)}=\int_0^1V_5\frac{K}{P_{60}}\,dx,\qquad
\widehat q^{(5)}=\frac12\int_0^1V_5
 (\mathcal U_NH_{60,L}^++\mathcal L_NH_{60,L}^-)\,dx,\qquad
q^{(5)}-\widehat q^{(5)}\in\mathcal C_D^{(5)}.
$$

Already the coarsest choice $N=L=0$ gives an explicit check:

$$
\begin{aligned}
D_0(x)&=\frac{60-2x-\sum_{r=2}^{59}x^r}{240},\\
b_{D_0}^{(5)}&=\frac1{240}\sum_{j=1}^{60}v_j^{(5)}
 \left(\frac{60}{j}-\frac2{j+1}-\sum_{r=2}^{59}\frac1{j+r}\right),\\
\frac{447}{500}&<(b_{D_0}^{(5)})^{\top}\mathsf J_5^{(5)}b_{D_0}^{(5)}
 <\frac{179}{200}.
\end{aligned}
$$

The exact rational value is approximately $0.89474832$, rounded to eight decimal places. This maximum concerns the whole shared set; the true kernel error is one member of it. The following argument gives an exact maximum of the same form at every later cutoff.

**Uniform positivity in four dimensions (manual derivation).** The first-cutoff calculation extends to an exact certificate for every update. Put

$$
\begin{aligned}
C_M^{(5)}&=U_5^{\top}\mathsf J_M^{(5)}U_5,&
B_5&=\sum_{k=2}^5\left(\frac{k-1}{k}\right)^2=\frac{6829}{3600},\\
A^{(5)}&=\sum_{j=1}^{\infty}\frac{v_j^{(5)}(v_j^{(5)})^{\top}}{j(j+1)},&
0&\preceq A^{(5)}-A_T^{(5)}\preceq\frac{B_5}{T}I.
\end{aligned}
$$

The tail bound follows from $\lVert v_j^{(5)}\rVert_2^2\le B_5$ and $\sum_{j\ge T}1/[j(j+1)]=1/T$. The matrix $A_5^{(5)}$ is positive definite because the first four residue vectors are linearly independent; every subsequent addition is positive semidefinite. In the endpoint definitions of $p_i(s,t),\ell(s,t),L_T,\ell_T^{\mathrm{tail}}$ above, substitute $U_5,A_M^{(5)},\mathsf J_M^{(5)},B_5$, respectively, and use indices $0\le i,j\le8$. Denote the resulting bounds by $\ell_5(s,t)$ and $\ell_5^{\mathrm{tail}}(T)$. The same positive semidefinite enclosure proves the entry bounds without assuming that coefficients are monotone in the cutoff.

| Cutoffs covered | Quantity evaluated | Strict lower bound |
| --- | --- | --- |
| $5\le M\le15$ | $\min_{5\le m\le15}\min_{i,j}(C_m^{(5)})_{ij}$ | $1048/1000$ |
| $16\le M\le24$ | $\ell_5(16,24)$ | $435/1000$ |
| $24\le M\le48$ | $\ell_5(24,48)$ | $242/1000$ |
| $48\le M\le96$ | $\ell_5(48,96)$ | $965/1000$ |
| $96\le M\le192$ | $\ell_5(96,192)$ | $982/1000$ |
| $192\le M\le384$ | $\ell_5(192,384)$ | $991/1000$ |
| $M\ge384$ | $\ell_5^{\mathrm{tail}}(384)$ | $551/1000$ |

Each row uses only the defining finite rational Gram sums, four-by-four inverses and nine-by-nine coefficient matrices; the final row inverts $A_{384}^{(5)}+(B_5/384)I$. Thus this finite table covers every integer $M\ge5$ and gives $(C_M^{(5)})_{ij}>1/5$. Since $g_5>0$ and the coordinates of $a_8$ are nonnegative, the actual kernel is strictly positive throughout $[0,1]^2$ as well.

For every fixed nonnegative integrable width $D$, the preceding nonnegative-moment argument and equality conditions therefore hold at every cutoff:

$$
\begin{aligned}
\mathcal K_{D,M}^{(5)}
 &:=\max_{e\in\mathcal C_D^{(5)}}e^{\top}\mathsf J_M^{(5)}e
   =(b_D^{(5)})^{\top}\mathsf J_M^{(5)}b_D^{(5)}\quad(M\ge5),\\
\mathcal K_{D,M}^{(5)}
 &\downarrow(b_D^{(5)})^{\top}(A^{(5)})^{-1}b_D^{(5)}.
\end{aligned}
$$

If $D$ is not zero almost everywhere, the maximizing vectors remain exactly $\pm b_D^{(5)}$; for $D=0$ the set is the zero vector. The same two vectors attain the limit: the inverses converge continuously, so take limits for each fixed error and use constant signs to attain the bound. Once $b_D^{(5)}$ is prepared, each Gram update needs one rational quadratic form. For the same $D_0$ and midpoint, exact substitution gives

$$
\frac7{10}<\mathcal K_{D_0,384}^{(5)}<\frac{701}{1000}
 <\frac{447}{500}<\mathcal K_{D_0,5}^{(5)}.
$$

The new maximum is approximately $0.70016145$, rounded to eight decimal places. Monotonicity keeps the width and midpoint fixed; increasing precision still requires recomputing the midpoint and solve energy. This is a manual exact maximization over the shared-error set, not a measurement of the actual anchor error or an independent RH proof. The spatial certificate's $31$- and $38$-comparison tables still apply only to $K=4$.

## M.7.3 Negative coefficients and a positive five-dimensional kernel {#sec-appm-nyman-k6-kernel}

Adding the sixth Nyman function leaves the residue period at $60$ and raises the error dimension to five. Entrywise positivity in the power basis now fails. Absorbing the negative terms controls the first cutoff; switching to the nonnegative Bernstein basis controls the kernel at every cutoff. Everything below remains a **manual derivation, not separately checked in Lean**.

$$
\begin{aligned}
v_j^{(6)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^6,&
A_M^{(6)}&=\sum_{j=1}^{M-1}\frac{v_j^{(6)}(v_j^{(6)})^{\top}}{j(j+1)},&
\mathsf J_M^{(6)}&=(A_M^{(6)})^{-1}\quad(M\ge6),\\
V_6(x)&=\sum_{j=1}^{60}v_j^{(6)}x^{j-1},&
S_6(x)&=P_3(x)P_4(x)P_5(x)(1-x+x^2),&
g_6(x)&=\frac{P_{60}(x)}{S_6(x)}.
\end{aligned}
$$

The polynomial $S_6$ is the least common multiple of $P_2,\ldots,P_6$, so $g_6$ is a polynomial. Its numerator and denominator are positive on $[0,1]$, hence $g_6>0$. Put $R_k(x)=\sum_{r=1}^{k-1}rx^{r-1}/k$ and define the rational matrix $U_6$ with five rows and eleven columns by

$$
\begin{aligned}
Q_{6,k}(x)&=R_k(x)\frac{S_6(x)}{P_k(x)}\quad(2\le k\le6),&
Q_6(x)&=U_6a_{10}(x),&
a_{10}(x)&=(1,x,\ldots,x^{10})^{\top},\\
V_6(x)&=g_6(x)Q_6(x),&
\mathsf J_6^{(6)}&=\frac1{25}\begin{pmatrix}
350&-50&-250&100&-95\\
-50&500&-200&50&-310\\
-250&-200&1000&-550&10\\
100&50&-550&1300&-835\\
-95&-310&10&-835&1382
\end{pmatrix}.
\end{aligned}
$$

Multiplication by the five-term Gram sum gives the identity matrix. Write $C_6=U_6^{\top}\mathsf J_6^{(6)}U_6$, indexed from $0$ to $10$. Rational multiplication gives its first row and the row minima of its interior block:

$$
\begin{aligned}
(C_6)_{0,*}&=\frac15(10,10,20,20,20,7,4,-2,2,-4,3),\\
\left(\min_{1\le j\le10}(C_6)_{ij}\right)_{i=1}^{10}
 &=\frac15(18,50,80,80,82,64,58,32,26,18)^{\top}.
\end{aligned}
$$

Thus the only negative entries are $(0,7),(7,0),(0,9),(9,0)$, with values $-2/5,-2/5,-4/5,-4/5$. For $0\le z\le1$, the inequalities $z^7,z^9\le z$ let the linear term absorb both negative terms. All remaining terms are nonnegative, giving the sharp normalized lower bound

$$
\begin{aligned}
2z-\frac25z^7-\frac45z^9&\ge\frac45z,\\
Q_6(x)^{\top}\mathsf J_6^{(6)}Q_6(y)&\ge2+\frac45(x+y)\ge2
 \quad(0\le x,y\le1),\\
\kappa_6(x,y):=V_6(x)^{\top}\mathsf J_6^{(6)}V_6(y)
 &\ge2g_6(x)g_6(y)>0.
\end{aligned}
$$

The second line attains $2$ at $x=y=0$. The negative coefficients therefore do not refute kernel positivity. To extend the result to every $M\ge6$, inverse order cannot be assumed to preserve individual coefficient bounds. Instead use a basis whose functions are nonnegative on the interval and sum to one:

$$
\begin{aligned}
\beta_i(x)&=\binom{10}{i}x^i(1-x)^{10-i},&
\beta(x)&=(\beta_0(x),\ldots,\beta_{10}(x))^{\top},\\
R_{ki}&=\begin{cases}\binom{i}{k}/\binom{10}{k},&k\le i,\\0,&k>i,\end{cases}&
a_{10}(x)&=R\beta(x),\\
Z_6&=U_6R,&
H_M&=Z_6^{\top}\mathsf J_M^{(6)}Z_6,\\
Q_6(x)^{\top}\mathsf J_M^{(6)}Q_6(y)
 &=\beta(x)^{\top}H_M\beta(y),&
\sum_{i=0}^{10}\beta_i(x)&=1.
\end{aligned}
$$

The change of basis follows from $x^k=\sum_{i=k}^{10}\binom{i}{k}\beta_i(x)/\binom{10}{k}$. Thus a lower bound greater than $3/2$ for every Bernstein coefficient $(H_M)_{ij}$ makes the entire normalized kernel greater than $3/2$.

A finite collection of rational matrices suffices. Put

$$
\begin{aligned}
A^{(6)}&=\sum_{j=1}^{\infty}\frac{v_j^{(6)}(v_j^{(6)})^{\top}}{j(j+1)},&
B_6&=\sum_{k=2}^6\left(\frac{k-1}{k}\right)^2=\frac{9329}{3600},\\
0&\preceq A^{(6)}-A_T^{(6)}\preceq\frac{B_6}{T}I,&
L_T&=\left(A_T^{(6)}+\frac{B_6}{T}I\right)^{-1}.
\end{aligned}
$$

The tail bound follows from $\lVert v_j^{(6)}\rVert_2^2\le B_6$ and the telescoping sum $\sum_{j\ge T}1/[j(j+1)]=1/T$. The first Gram matrix is positive semidefinite, and the displayed inverse proves it invertible, so $A_6^{(6)}$ and all subsequent Gram matrices are positive definite. For any positive semidefinite enclosure $X\preceq H_M\preceq Y$, put

$$
\begin{aligned}
d_i&=Y_{ii}-X_{ii},&
\alpha(X,Y)&=\min_{i,j}\left(Y_{ij}-\frac32\right),\\
\delta(X,Y)&=\min_{i,j}\left[\left(Y_{ij}-\frac32\right)^2-d_id_j\right],&
(H_M)_{ij}&\ge Y_{ij}-\sqrt{d_id_j}.
\end{aligned}
$$

For the last inequality, apply $0\preceq E\preceq Y-X$ and $|E_{ij}|^2\le E_{ii}E_{jj}\le d_id_j$ to $E=Y-H_M$. Hence $\alpha>0$ and $\delta>0$ certify that every coefficient exceeds $3/2$ using only rational inequalities. Inverse order supplies the following enclosures; direct rational arithmetic gives the last two columns:

| Cutoffs covered | Lower endpoint $X$ | Upper endpoint $Y$ | $\alpha\ge$ | $\delta>$ |
| --- | --- | --- | --- | --- |
| $6\le M\le16$ | $H_{16}$ | $H_6$ | $1/2$ | $11/50$ |
| $16\le M\le192$ | $H_{192}$ | $H_{16}$ | $7/20$ | $3/25$ |
| $M\ge192$ | $Z_6^{\top}L_{192}Z_6$ | $H_{192}$ | $3/10$ | $9/250$ |

The table requires four rational five-by-five inverses, of $A_6^{(6)},A_{16}^{(6)},A_{192}^{(6)}$ and $A_{192}^{(6)}+(B_6/192)I$, followed by entry comparisons for three pairs of eleven-by-eleven coefficient matrices. Checking the positive sign before squaring prevents a negative quantity from passing as a positive lower bound. The three ranges cover every integer $M\ge6$, giving

$$
\begin{aligned}
(H_M)_{ij}&>\frac32\quad(0\le i,j\le10),\\
\kappa_M(x,y)&:=V_6(x)^{\top}\mathsf J_M^{(6)}V_6(y)
 >\frac32g_6(x)g_6(y)>0
 \quad(M\ge6,\ 0\le x,y\le1).
\end{aligned}
$$

This uniform lower bound is not claimed to be sharp. For any fixed nonnegative integrable width $D$, define the shared set and constant-sign vector, then compare energies at every cutoff by a double integral:

$$
\begin{aligned}
\mathcal C_D^{(6)}&=\left\{\int_0^1DV_6\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\right\},&
b_D^{(6)}&=\int_0^1DV_6\,dx,\\
(b_D^{(6)})^{\top}\mathsf J_M^{(6)}b_D^{(6)}-e^{\top}\mathsf J_M^{(6)}e
 &=\int_0^1\!\int_0^1D(x)D(y)\kappa_M(x,y)
       [1-\xi(x)\xi(y)]\,dx\,dy\ge0,\\
\mathcal K_{D,M}^{(6)}
 &:=\max_{e\in\mathcal C_D^{(6)}}e^{\top}\mathsf J_M^{(6)}e
   =(b_D^{(6)})^{\top}\mathsf J_M^{(6)}b_D^{(6)}\quad(M\ge6).
\end{aligned}
$$

The kernel is bounded and continuous and $D$ is integrable, so Fubini applies. Taking $\xi\equiv\pm1$ attains equality. With $\tau_0=\int_0^1Dg_6$ and $\mu_0=\int_0^1Dg_6\xi$, the energy difference is at least $(3/2)(\tau_0^2-\mu_0^2)$. If $D$ is not zero almost everywhere, equality forces $|\mu_0|=\tau_0$, so $\xi$ has one constant sign almost everywhere for the measure $D(x)\,dx$. At every cutoff, the maximizing vectors are exactly $\pm b_D^{(6)}$. If $D=0$ almost everywhere, the shared set consists only of zero.

The inverses converge continuously and preserve order, so

$$
\mathcal K_{D,M}^{(6)}\downarrow
 \max_{e\in\mathcal C_D^{(6)}}e^{\top}(A^{(6)})^{-1}e
 =(b_D^{(6)})^{\top}(A^{(6)})^{-1}b_D^{(6)}.
$$

Taking limits for each fixed error vector gives the upper bound, and constant signs still attain it. The limiting kernel is at least $(3/2)g_6(x)g_6(y)$, so the same equality argument identifies all its maximizing vectors.

Using the same $p=60$ Laplace endpoints and their midpoint places the actual anchor error in this shared set. Polynomial widths give rational exact maxima. For example, the preceding $D_0$ satisfies

$$
\begin{aligned}
b_{D_0}^{(6)}&=\frac1{240}\sum_{j=1}^{60}v_j^{(6)}
 \left(\frac{60}{j}-\frac2{j+1}-\sum_{r=2}^{59}\frac1{j+r}\right),\\
\frac{947}{1000}&<(b_{D_0}^{(6)})^{\top}\mathsf J_6^{(6)}b_{D_0}^{(6)}
 <\frac{237}{250}.
\end{aligned}
$$

The first rational value rounds to $0.94738989$ at eight decimal places. Keeping the same width and midpoint, at $M=192$ one obtains

$$
\frac{743}{1000}<\mathcal K_{D_0,192}^{(6)}<\frac{93}{125}
 <\frac{947}{1000}<\mathcal K_{D_0,6}^{(6)}.
$$

The new exact maximum is approximately $0.74325071$, rounded to eight decimal places. Once $b_D^{(6)}$ is prepared, each Gram update needs one rational quadratic form; increasing Laplace precision still requires recomputing the midpoint and solve energy. This is the maximum over the enclosing set, of which the actual error is one member; it does not supply an independent RH proof. The three-dimensional $31$- and $38$-comparison tables retain their $K=4$ scope.

## M.7.4 Canceling the period-420 factor at every six-dimensional cutoff {#sec-appm-nyman-k7-kernel}

Adding the seventh function raises the residue period from $60$ to $420$, but the shared error does not require a kernel of degree above four hundred. Cancel the positive factor common to every component first: the remaining kernel has degree sixteen in each variable. Its monomial coefficients are positive at the first cutoff. Finite endpoints and a Gram-tail bound then control every $M\ge7$ and the limiting inverse. This subsection remains a **manual derivation, not separately checked in Lean**.

Define the six-dimensional residue vector, Gram matrix and its inverse:

$$
\begin{aligned}
v_j^{(7)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^7,&
A_M^{(7)}&=\sum_{j=1}^{M-1}\frac{v_j^{(7)}(v_j^{(7)})^{\top}}{j(j+1)},&
\mathsf J_M^{(7)}&=(A_M^{(7)})^{-1}\quad(M\ge7),\\
V_7(x)&=\sum_{j=1}^{420}v_j^{(7)}x^{j-1}.
\end{aligned}
$$

The vectors $v_1^{(7)},\ldots,v_6^{(7)}$ are linearly independent. Indeed, if their linear combination with coefficients $c_j$ vanishes, the $k=7$ coordinate first gives $\sum_{j=1}^6jc_j=0$. Subtracting each remaining coordinate equation multiplied by $k$ yields $\sum_j\lfloor j/k\rfloor c_j=0$. Taking $k=6,5,\ldots,2$ successively gives $c_6=\cdots=c_2=0$, and finally $c_1=0$. Thus $A_7^{(7)}$ is positive definite.

Retain $P_k(x)=\sum_{r=0}^{k-1}x^r$ and put

$$
\begin{aligned}
R_k(x)&=\sum_{r=1}^{k-1}\frac r k x^{r-1},&
S_7(x)&=P_3(x)P_4(x)P_5(x)(1-x+x^2)P_7(x),\\
g_7(x)&=\frac{P_{420}(x)}{S_7(x)},&
Q_{7,k}(x)&=R_k(x)\frac{S_7(x)}{P_k(x)}\quad(2\le k\le7),\\
Q_7(x)&=U_7a_{16}(x),&
a_{16}(x)&=(1,x,\ldots,x^{16})^{\top}.
\end{aligned}
$$

The polynomial $S_7$ is the monic least common multiple of $P_2,\ldots,P_7$: $P_2$ divides $P_4$, $P_6=P_3P_2(1-x+x^2)$, and the five displayed factors of $S_7$ are pairwise coprime. Each divides $P_{420}$, so $g_7$ is a polynomial of degree $402$. Every $P_k$ is positive on $[0,1]$, and $1-x+x^2\ge3/4$, hence $g_7>0$. For each $k$, summing one residue period of length $k$ and multiplying by $1+x^k+\cdots+x^{420-k}$ gives the exact identity

$$
V_{7,k}(x)=R_k(x)\frac{P_{420}(x)}{P_k(x)}
          =g_7(x)Q_{7,k}(x).
$$

Each $Q_{7,k}$ has degree $16$, so these definitions uniquely determine the rational matrix $U_7$ with six rows and seventeen columns. Multiplication by the six-term Gram sum verifies the inverse below. Expanding the coefficients of $Q_{7,k}=R_kS_7/P_k$ then gives the kernel's row minima:

$$
\begin{aligned}
50\mathsf J_7^{(7)}&=\begin{pmatrix}
700&-100&-500&200&-400&245\\
-100&1000&-400&100&-800&210\\
-500&-400&2000&-1100&800&-910\\
200&100&-1100&2600&-1700&35\\
-400&-800&800&-1700&4600&-2520\\
245&210&-910&35&-2520&3381
\end{pmatrix},\\
C_7&=U_7^{\top}\mathsf J_7^{(7)}U_7,&
\left(\min_{0\le j\le16}(C_7)_{ij}\right)_{i=0}^{16}
 &=\frac1{10}(1,39,80,120,160,180,193,179,171,129,93,50,27,11,9,1,7)^{\top}.
\end{aligned}
$$

This is a rational certificate for all $289$ coefficients: each is at least $1/10$, while $(C_7)_{00}=2$ and $(C_7)_{10}=(C_7)_{01}=4$. Consequently

$$
\begin{aligned}
Q_7(x)^{\top}\mathsf J_7^{(7)}Q_7(y)
 &=\sum_{i,j=0}^{16}(C_7)_{ij}x^iy^j\ge2,\\
V_7(x)^{\top}\mathsf J_7^{(7)}V_7(y)
 &\ge2g_7(x)g_7(y)>0\quad(0\le x,y\le1).
\end{aligned}
$$

Equality in the first line holds exactly at $x=y=0$. The constant $2$ is the sharp lower bound for the normalized kernel; no such uniform bound is asserted here for the original kernel.

**From the first cutoff to every cutoff.** For the degree-sixteen Bernstein basis, write

$$
\begin{aligned}
\beta_i(x)&=\binom{16}{i}x^i(1-x)^{16-i},&
R_{ki}&=\begin{cases}\binom{i}{k}/\binom{16}{k},&k\le i,\\0,&k>i,\end{cases}\\
a_{16}(x)&=R\beta(x),& Z_7&=U_7R,\\
H_M&=Z_7^{\top}\mathsf J_M^{(7)}Z_7,&
Q_7(x)^{\top}\mathsf J_M^{(7)}Q_7(y)&=\beta(x)^{\top}H_M\beta(y).
\end{aligned}
$$

The identity $x^k=\sum_{i=k}^{16}\binom{i}{k}\beta_i(x)/\binom{16}{k}$ follows from the binomial theorem. Each $\beta_i\ge0$, and they sum to one. Here $H_M$ always refers to the seven-function case. Put

$$
\begin{aligned}
A_\infty^{(7)}&=\sum_{j=1}^{\infty}\frac{v_j^{(7)}(v_j^{(7)})^{\top}}{j(j+1)},&
\mathsf J_\infty^{(7)}&=(A_\infty^{(7)})^{-1},\\
B_7&=\sum_{k=2}^7\left(\frac{k-1}{k}\right)^2=\frac{586721}{176400},&
L_{192}&=\left(A_{192}^{(7)}+\frac{B_7}{192}I_6\right)^{-1}.
\end{aligned}
$$

The bound $\lVert v_j^{(7)}\rVert_2^2\le B_7$, Cauchy--Schwarz and the telescoping sum give, for every real vector $z$,

$$
0\le z^{\top}(A_\infty^{(7)}-A_T^{(7)})z
 \le\lVert z\rVert_2^2B_7\sum_{j=T}^{\infty}\frac1{j(j+1)}
 =\frac{B_7}{T}\lVert z\rVert_2^2.
$$

These Gram matrices and their limit all dominate the positive-definite $A_7^{(7)}$, so they are invertible. In particular, for $M\ge192$,

$$
L_{192}\preceq\mathsf J_\infty^{(7)}
 \preceq\mathsf J_M^{(7)}\preceq\mathsf J_{192}^{(7)}.
$$

Inverse order on the finite intervals and this tail bound give the enclosures below. Retain $d_i=Y_{ii}-X_{ii}$, $\alpha(X,Y)$ and $\delta(X,Y)$ from the preceding subsection. If $X\preceq H_M\preceq Y$, the two-by-two principal minors of the positive semidefinite matrix $Y-H_M$ give $(H_M)_{ij}\ge Y_{ij}-\sqrt{d_id_j}$. Check $\alpha>0$ before using the squared comparison $\delta>0$.

| Cutoffs covered | Lower endpoint $X$ | Upper endpoint $Y$ | $\alpha\ge$ | $\delta>$ |
| --- | --- | --- | --- | --- |
| $7\le M\le16$ | $H_{16}$ | $H_7$ | $1/2$ | $1/5$ |
| $16\le M\le192$ | $H_{192}$ | $H_{16}$ | $7/20$ | $3/25$ |
| $192\le M\le\infty$ | $Z_7^{\top}L_{192}Z_7$ | $H_{192}$ | $3/10$ | $1/100$ |

Each row checks $289$ rational coefficient pairs. All inputs are uniquely determined by the definitions of $U_7$, $A_7^{(7)},A_{16}^{(7)},A_{192}^{(7)}$ and the tail inverse above; direct rational arithmetic gives the last two columns. The three minimum $\delta$ values are approximately $0.22924746,0.12422302,0.01393527$; the proof uses the rational lower bounds in the table. Thus, for every integer $M\ge7$ and for $M=\infty$,

$$
\begin{aligned}
(H_M)_{ij}&>\frac32\quad(0\le i,j\le16),\\
Q_7(x)^{\top}\mathsf J_M^{(7)}Q_7(y)&>\frac32,\\
\kappa_M(x,y):=V_7(x)^{\top}\mathsf J_M^{(7)}V_7(y)
 &>\frac32g_7(x)g_7(y)>0\quad(0\le x,y\le1).
\end{aligned}
$$

The last line retains both positive factors of the original kernel. The constant $3/2$ is not claimed sharp. The last enclosure includes the limit directly, without inferring a strict limiting bound from a sequence of strict inequalities.

**One common sign function gives the exact maximum over the shared set.** Let $D:[0,1]\to[0,\infty)$ be integrable, and let $\xi$ be real and measurable with $|\xi|\le1$ almost everywhere. Write

$$
\begin{aligned}
\mathcal C_D^{(7)}&=\left\{\int_0^1DV_7\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},&
b_D^{(7)}&=\int_0^1DV_7\,dx,\\
\mu_i&=\int_0^1Dg_7x^i\xi\,dx,&
\tau_i&=\int_0^1Dg_7x^i\,dx\quad(0\le i\le16).
\end{aligned}
$$

Polynomials are bounded on the compact interval, so all these integrals are finite. For any $e\in\mathcal C_D^{(7)}$, one has $e=U_7\mu$, $b_D^{(7)}=U_7\tau$ and $|\mu_i|\le\tau_i$. For every $M\ge7$ and for $M=\infty$, the bounded kernel and integrability of $D$ justify Fubini, giving

$$
\begin{aligned}
(b_D^{(7)})^{\top}\mathsf J_M^{(7)}b_D^{(7)}
 -e^{\top}\mathsf J_M^{(7)}e
 &=\int_0^1\!\int_0^1D(x)D(y)\kappa_M(x,y)
       [1-\xi(x)\xi(y)]\,dx\,dy\\
 &\ge\frac32(\tau_0^2-\mu_0^2)\ge0,\\
\mathcal K_{D,M}^{(7)}
 &:=\max_{e\in\mathcal C_D^{(7)}}e^{\top}\mathsf J_M^{(7)}e
 =(b_D^{(7)})^{\top}\mathsf J_M^{(7)}b_D^{(7)}.
\end{aligned}
$$

At $M=7$ the stronger termwise estimate remains: each $\tau_i\tau_j-\mu_i\mu_j\ge0$, so the energy gap is $\sum_{i,j}(C_7)_{ij}(\tau_i\tau_j-\mu_i\mu_j)\ge2(\tau_0^2-\mu_0^2)$. Taking $\xi\equiv\pm1$ attains the maximum at every cutoff and in the limit. If $D$ is not zero almost everywhere, then $\tau_0>0$, and equality forces $|\mu_0|=\tau_0$. Apply the zero-integral criterion to the nonnegative function $Dg_7(1-\xi)$ or $Dg_7(1+\xi)$: the function $\xi$ must have one constant sign almost everywhere for the measure $D(x)\,dx$. Each $V_{7,k}$ has a positive constant term and nonnegative coefficients, so every coordinate of $b_D^{(7)}$ is positive. The maximizing vectors are exactly the two distinct vectors $\pm b_D^{(7)}$. If $D=0$ almost everywhere, the shared set consists only of zero. The proof uses one common $\xi$ throughout; it never treats the moment signs as independently attainable.

The Gram matrices increase to a positive-definite limit, so their inverses converge continuously and decrease. The same two explicit maximizing vectors therefore give

$$
\mathcal K_{D,M}^{(7)}\downarrow
 (b_D^{(7)})^{\top}\mathsf J_\infty^{(7)}b_D^{(7)}
 =\max_{e\in\mathcal C_D^{(7)}}e^{\top}\mathsf J_\infty^{(7)}e.
$$

**A positive kernel need not give a small error.** The coarsest Laplace width for period $420$ and its constant-sign vector are

$$
\begin{aligned}
D_0^{(7)}(x)&=\frac{420-2x-\sum_{r=2}^{419}x^r}{1680},\\
b_{D_0^{(7)}}^{(7)}&=\frac1{1680}\sum_{j=1}^{420}v_j^{(7)}
 \left(\frac{420}{j}-\frac2{j+1}-\sum_{r=2}^{419}\frac1{j+r}\right),\\
\frac{27798}{10000}
 &<(b_{D_0^{(7)}}^{(7)})^{\top}\mathsf J_7^{(7)}b_{D_0^{(7)}}^{(7)}
 <\frac{27799}{10000}.
\end{aligned}
$$

The width is nonnegative because $2x+\sum_{r=2}^{419}x^r\le420$ for $0\le x\le1$. Direct termwise integration gives the displayed rational value, whose first-cutoff energy rounds to $2.77988679$ at eight decimal places. The same tail inverse also gives an obstruction at every cutoff. Abbreviate $b_0=b_{D_0^{(7)}}^{(7)}$; direct rational arithmetic gives

$$
\begin{aligned}
\frac{83}{40}&<b_0^{\top}L_{192}b_0<\frac{519}{250},\\
\mathcal K_{D_0^{(7)},M}^{(7)}
 &\ge\mathcal K_{D_0^{(7)},\infty}^{(7)}
 \ge b_0^{\top}L_{192}b_0>\frac{83}{40}>2
 \quad(M\ge7).
\end{aligned}
$$

This uses $\mathsf J_M^{(7)}\succeq\mathsf J_\infty^{(7)}\succeq L_{192}$ for every $M\ge7$. The lower-bound quadratic form is approximately $2.07597915$; $519/250$ bounds only that form, not the limiting maximum energy. Thus increasing the Gram cutoff alone cannot reduce this coarse width's certified budget below $1$. This controls the worst energy of the whole enclosure, supplies no lower bound on the unknown actual anchor error, and does not refute the Nyman route. The Laplace enclosure therefore needs refinement, with the changed width, midpoint and solve energy all returned to the actual direction. The following construction does this.

**Cancel first, then enclose: a rational anchor of degree thirty-four (manual derivation, not formalized).** The coarse-width obstruction comes from approximating the entire $P_{420}$. The actual anchor integrand contains the same factor $g_7$. Canceling it before enclosing the smaller denominator factors gives a complete direction-error bound below $1$, with the midpoint recomputed. Retain this subsection's $Q_7,S_7,A_M^{(7)},\mathsf J_M^{(7)}$ and abbreviate them to $Q,S,A_M,\mathsf J_M$; put $A=A_\infty^{(7)}$. The width here acts on the canceled vector $Q$, whereas the preceding width acted on $V_7$.

First identify the actual anchor. Define the logarithmic kernel and its continuous endpoint extensions by

$$
\begin{aligned}
w_j&=\log\frac{j+1}{j}-\frac1{j+1},&
q&=\sum_{j\ge1}v_j^{(7)}w_j,\\
K(x)&=\frac{\int_0^1x^s\,ds-x}{1-x},&
K(0)&=0,\quad K(1)=\frac12.
\end{aligned}
$$

Direct integration gives $w_j=\int_0^1x^{j-1}(1-x)K(x)\,dx$. The components are nonnegative and $\sum_jw_j\le1/2$, so summation and integration can be interchanged componentwise. Periodic summation and $V_7=g_7Q$ give

$$
q=\int_0^1V_7(x)\frac{K(x)}{P_{420}(x)}\,dx
 =\int_0^1Q(x)\frac{K(x)}{S(x)}\,dx.
$$

Put $C(x)=1-x+x^2$. For $k\in\{3,4,5,7\}$ define positive polynomial factors

$$
\begin{aligned}
z_k&=1-P_k/k,&0&\le z_k\le(k-1)/k,\\
h_k^-&=(1+z_k)/k,&h_k^+&=(1+z_k)/k+z_k^2,\\
z&=x(1-x),&0&\le z\le1/4,\\
h_C^-&=1+z,&h_C^+&=1+z+\frac43z^2,\\
H^-&=h_C^-\prod_{k\in\{3,4,5,7\}}h_k^-,&
H^+&=h_C^+\prod_{k\in\{3,4,5,7\}}h_k^+.
\end{aligned}
$$

Clearing positive denominators proves the reciprocal enclosure throughout the interval:

$$
\begin{aligned}
P_kh_k^-&=1-z_k^2,&
P_kh_k^+-1&=z_k^2(P_k-1)\ge0,\\
Ch_C^-&=1-z^2,&
Ch_C^+-1&=z^2(\tfrac43C-1)\ge0,\\
H^-&\le1/S\le H^+.
\end{aligned}
$$

The last line uses $C\ge3/4$ and positivity of all factors. For $0<x<1$, integrate $x^s\le1-s+sx$ and $x^s\ge x[1+(1-s)(1-x)]$ over $0\le s\le1$ to obtain $x/2\le K(x)\le1/2$. The first inequality is the concavity tangent bound for $x^s$ at $x=1$; the second is the convexity tangent bound for $x^{-(1-s)}$ at $x=1$, multiplied by $x$. Continuity supplies the endpoints. We may therefore take

$$
\begin{aligned}
B^-&=xH^-/2,&B^+&=H^+/2,&B^-&\le K/S\le B^+,\\
D&=(H^+-xH^-)/4,&B^0&=(H^++xH^-)/4,\\
b&=\int_0^1DQ\,dx,&\widehat q&=\int_0^1B^0Q\,dx,\\
q-\widehat q&\in\widetilde{\mathcal C}_D
 :=\left\{\int_0^1DQ\xi\,dx:\xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

Take $\xi=(K/S-B^0)/D$ where $D>0$ and zero elsewhere to obtain the inclusion. Both $D$ and $B^0$ have degree $34$; the twelve component integrands $DQ_k,B^0Q_k$ have degree at most $50$. Every component of $b,\widehat q$ is consequently rational, without evaluating logarithms. Since $H^+\ge H^->0$, one has $D>0$ on $[0,1)$; also $Q_k=R_kS/P_k>0$, so all six coordinates of $b$ are positive. This uses positivity of the functions on the interval, without assuming positivity of every monomial coefficient.

**The exact energy of the shared set and the new midpoint's solve energy.** The preceding normalized-kernel positivity applies directly to $Q$. Equivalently, use width $D/g_7$ in the original shared set: continuity and strict positivity of $g_7$ preserve integrability. Thus at every $M\ge7$ and at the limit, the two constant-sign vectors attain the maximum:

$$
\begin{aligned}
E_M&:=\max_{e\in\widetilde{\mathcal C}_D}e^{\top}\mathsf J_Me
       =b^{\top}\mathsf J_Mb,&
F_M&:=\widehat q^{\top}\mathsf J_M\widehat q,\\
E_M&\downarrow b^{\top}A^{-1}b,&
F_M&\downarrow\widehat q^{\top}A^{-1}\widehat q.
\end{aligned}
$$

The maximizing vectors are exactly the distinct vectors $\pm b$. The complete error bound needs only a finite positivity certificate at $M=16$. With the preceding degree-sixteen Bernstein basis, $Z_7=U_7R$ and $H_M=Z_7^{\top}\mathsf J_MZ_7$, direct rational matrix multiplication gives

$$
\min_{0\le i,j\le16}(H_{16})_{ij}
 =\frac{45067887020426270}{24283017783872417}>\frac{37}{20}.
$$

The basis functions are nonnegative and sum to one, so $Q(x)^{\top}\mathsf J_{16}Q(y)>37/20$ throughout the square. For $e=\int DQ\xi$,

$$
b^{\top}\mathsf J_{16}b-e^{\top}\mathsf J_{16}e
 =\int_0^1\!\int_0^1D(x)D(y)Q(x)^{\top}\mathsf J_{16}Q(y)
 [1-\xi(x)\xi(y)]\,dx\,dy\ge0.
$$

The bounded continuous kernel and integrable width justify Fubini. With $\tau=\int D$ and $\mu=\int D\xi$, the gap is at least $(37/20)(\tau^2-\mu^2)$; equality requires one constant sign for $\xi$ almost everywhere for the measure $D(x)\,dx$. The normalized-kernel lower bound $2$ gives the same conclusion at $M=7$. Termwise polynomial integration followed by substitution into the finite Gram inverses gives these strict rational bounds:

| $M$ | Lower $E_M$ | Upper $E_M$ | Lower $F_M$ | Upper $F_M$ |
| --- | --- | --- | --- | --- |
| $7$ | $25863/100000$ | $25864/100000$ | $41882/100000$ | $41883/100000$ |
| $16$ | $23203/100000$ | $23204/100000$ | $37465/100000$ | $37466/100000$ |

The inputs are completely determined by the displayed polynomials and finite Gram sums; replace the integral of each monomial $x^n$ by $1/(n+1)$. These are reproducible exact rational comparisons; sampled positivity does not replace the continuum proof. Here $E_M$ is the maximum energy over the entire shared enclosure, and $F_M$ is the new midpoint's solve energy. Neither measures the unknown actual anchor error, and the coarse enclosure's old midpoint is not retained.

**Returning both energies to the actual direction.** Put $\rho_k(x)=\{1/(kx)\}$, $Tc=\sum_{k=1}^7c_k\rho_k$, and take

$$
\begin{aligned}
a&=(1,1/2,\ldots,1/7)^{\top},&
Z_0&=[e_k-e_1/k]_{k=2}^7,\\
H_0&=\left[\int_0^1\rho_k(x)\rho_l(x)\,dx\right]_{k,l=1}^7,&
A&=Z_0^{\top}H_0Z_0,&q&=Z_0^{\top}H_0e_1,\\
b_*&=e_1-Z_0A^{-1}q,&w_*&=Tb_*,\\
r_M&=e_1-Z_0\mathsf J_M\widehat q,&a^{\top}r_M&=1.
\end{aligned}
$$

Here $e_k$ are the standard basis vectors. The functions $TZ_0$ vanish on the tail $x\ge1$ and have values $v_j^{(7)}$ on reciprocal cells, proving both Gram and anchor identities. The coefficients satisfying $a^{\top}c=1$ are exactly $e_1+Z_0z$. Their synthesized functions share the tail $1/x$ for $x\ge1$; the strictly convex interior squared norm is controlled by $A>0$. Stationarity $Z_0^{\top}H_0b_*=0$ therefore makes $w_*$ the unique synthesized direction of minimum norm with tail moment $1$.

Let $R_M=A-A_M$, $e=q-\widehat q$ and $y=\mathsf J_M\widehat q$. Expanding the error and applying the variational formula for a quadratic form gives

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &=(e-R_My)^{\top}A^{-1}(e-R_My)\\
 &\le e^{\top}\mathsf J_Me+y^{\top}R_My.
\end{aligned}
$$

For any $z$, bound $2z^{\top}e-z^{\top}A_Mz\le e^{\top}\mathsf J_Me$ and $-2z^{\top}R_My-z^{\top}R_Mz\le y^{\top}R_My$, then take the supremum. The second bound requires only $R_M\succeq0$, with no commutation assumption.

Write $u_M=\operatorname{tr}\mathsf J_M$. The Gram-tail estimate gives $0\preceq R_M\preceq(B_7/M)I$. From $\mathsf J_M\preceq u_MI$ one obtains $I\preceq u_MA_M$, hence $y^{\top}R_My\le(B_7u_M/M)F_M$. For $M\ge16$, inverse order also gives $u_M\le u_{16}$, $F_M\le F_{16}$ and $e^{\top}\mathsf J_Me\le E_{16}$. The finite rational calculation is

$$
u_{16}=\frac{4543384925553435462}{24283017783872417}
 <\frac{18711}{100}.
$$

Consequently, for every integer $M\ge304$,

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &\le E_{16}+\frac{B_7u_{16}F_{16}}M\\
 &<\frac{2321}{10000}
   +\frac{586721}{176400M}\frac{18711}{100}\frac{3747}{10000}\\
 &\le\frac{850501265339}{851200000000}
 <\frac{9993}{10000}<1.
\end{aligned}
$$

Using unrounded $M=16$ data, this fixed envelope is approximately $0.99897248$ at $304$ and exceeds $1$ at $303$. Thus $304$ is the first integer passing this envelope, rather than a minimal cutoff for the actual error or a sharper certificate. Using only the explicit $\mathsf J_7$, the bounds $E_7<13/50$, $F_7<21/50$ and $u_7=14281/50$ give a weaker guarantee for every $M\ge540$.

**Retaining the solve vector covers every invertible cutoff (manual derivation, not formalized).** The threshold $304$ above comes from replacing the squared norm of the actual solve vector by $u_MF_M$. In fact, the same rational midpoint has a complete error guarantee below $33/40$ at every integer $M\ge7$, without further resolving correlations between the shared anchor error and the Gram tail. Retain $y_M=\mathsf J_M\widehat q$ directly. The same energy splitting gives

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &\le E_M+\frac{B_7}{M}\lVert y_M\rVert_2^2=:C_M,\\
\mathsf J_{m+1}
 &=\mathsf J_m-\frac{\mathsf J_mv_m^{(7)}(v_m^{(7)})^{\top}\mathsf J_m}
 {m(m+1)+(v_m^{(7)})^{\top}\mathsf J_mv_m^{(7)}}.
\end{aligned}
$$

The second line is the rank-one inverse formula for $A_{m+1}=A_m+v_m^{(7)}(v_m^{(7)})^{\top}/[m(m+1)]$; its denominator is strictly positive. Starting from this section's explicit $\mathsf J_7$ and the defined rational moments $b,\widehat q$, finitely many rational operations give

| Cutoff range | Strict upper bound for every $C_M$ |
| --- | --- |
| $M=7$ | $81/100$ |
| $M=8$ | $33/40$ |
| $9\le M\le15$ | $3/4$ |
| $16\le M\le31$ | $21/50$ |

For example, $C_7$ and $C_8$, rounded to eight decimal places, are $0.80310817$ and $0.82487324$. Each row records individual rational comparisons over the indicated finite set. It assumes no monotonicity of $\lVert y_M\rVert_2$ and does not replace the infinite-tail argument with sampling.

For every $M\ge32$, reuse this section's $L_{192}=(A_{192}+(B_7/192)I)^{-1}$ and put

$$
\begin{aligned}
\mathsf D_{32}&=\mathsf J_{32}-L_{192},&
\Delta_M&=\mathsf J_{32}-\mathsf J_M,\\
0&\preceq\Delta_M\preceq\mathsf D_{32},&
y_M&=y_{32}-\Delta_M\widehat q.
\end{aligned}
$$

These orders follow from $L_{192}\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{32}$ and assert no entrywise order. Computing the same finite Gram matrices gives four strict rational bounds:

$$
\begin{aligned}
\lVert y_{32}\rVert_2^2&<\frac45,&
\operatorname{tr}\mathsf D_{32}&<71,\\
\widehat q^{\top}\mathsf D_{32}\widehat q&<\frac{23}{1000},&
E_{32}&<\frac9{40}.
\end{aligned}
$$

Every eigenvalue of a positive semidefinite matrix is at most its trace, so $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$. Hence

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert_2^2
 &\le(\operatorname{tr}\Delta_M)\widehat q^{\top}\Delta_M\widehat q\\
 &\le(\operatorname{tr}\mathsf D_{32})\widehat q^{\top}\mathsf D_{32}\widehat q
 <\frac{1633}{1000}<\left(\frac{13}{10}\right)^2,\\
\lVert y_M\rVert_2&<\frac9{10}+\frac{13}{10}=\frac{11}{5}.
\end{aligned}
$$

The last line also uses $4/5<(9/10)^2$. Together with $E_M\le E_{32}$ and $B_7<10/3$, this gives, for all $M\ge32$,

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &\le C_M<\frac9{40}+\frac{10}{3M}\left(\frac{11}{5}\right)^2
 \le\frac{35}{48}<\frac{33}{40}<1,\\
\lVert Tr_M-w_*\rVert_2^2&<\frac{33}{40}
 \qquad\text{for every integer }M\ge7.
\end{aligned}
$$

The second line combines the uniform tail bound with the finite table. The cutoff $M=7$ is already the first possible invertible one: for $M<7$, the rank of $A_M$ is at most $M-1<6$. This bounds the error of the same degree-34 midpoint; it asserts neither that the actual error is largest at $M=8$ nor that the error is monotone in the cutoff.

This construction repairs the anchor-precision budget in a fixed seven-function space. It supplies no sequence with error tending to zero as the number of functions grows, and proves neither Nyman density, simplicity of zeros, nor an independent RH proof. It does not shorten the Lean proof using the theta-lift/Stepanov mechanism. Its contribution is a rational midpoint, an exact shared-error maximum and a uniform error certificate including the Gram tail from the first invertible cutoff onward, all for the same actual synthesized direction.

## M.7.5 The eighth function from its first cutoff {#sec-appm-nyman-k8-direction}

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
