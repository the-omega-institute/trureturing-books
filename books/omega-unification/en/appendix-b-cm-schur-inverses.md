# I.5 CM Cell Schur Certificates and Inverse Bounds

[The seven-packet complement obstruction](appendix-b-cm-localization.md#sec-ou-appb-cm-complement) requires us to retain the directional relation between energy and residual coupling. Starting from the same truncated operator $L=L_{2048}=sI+V-K$, this page separates the infinite remainder by cell averages. When fixed truncations fail on longer support, explicit boundary residuals of the complete Gamma form give a Schur reduction. Affine and quadratic inverse bounds and Gram forms then control continuous projection errors at length nine, first on two directions and then on the entire coarse cell space. All continuous arguments remain manual derivations (`ARGUED`).

Finite details at length ten can be eliminated further, retaining a new Schur correction and orthogonal residual at every level. The [multilevel analysis](appendix-b-cm-multilevel-schur.md) gives the complete identity and the corrected finite $5/8$ Gamma comparison.

## Cell-Average Reduction and the Scalar Inverse Bound

The preceding obstruction concerns the seven-dimensional projection $P$. A larger cell space allows us to control its entire orthogonal complement first, while retaining directional information in the finite block. The following remains a manual derivation (`ARGUED`), with the same $J=2048$, $L=L_J$, and notation $K=\sum_{j<J}K_{\alpha_j}$, $s=s_J$. Take $N=4096$, $\Delta=9/N$, and $I_k=(k\Delta,(k+1)\Delta)$. Let $P_N$ be the orthogonal projection onto cell averages and $Q_N=I-P_N$; $P_N$ differs from the seven-packet projection $P$.

The [rational weighted Schur certificate and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3857) give

$$
\|V\|<\frac{31}2,\qquad s>\frac{428}{25}.
$$

On $256$ equal cells, the certificate supplies a strictly positive rational step weight $w$. Replace the coefficients of $V$ by their absolute values to obtain $V_{\rm abs}$. Enclosing the target cells for both translation directions term by term gives $V_{\rm abs}w\le\nu w$, where $\nu=15466575581/10^9<31/2$. Apply $2|f(u)f(v)|\le|f(u)|^2w(v)/w(u)+|f(v)|^2w(u)/w(v)$ to each translated pair and integrate to obtain the operator norm bound. Absolute values serve only this complement estimate; $L$ and the finite matrices below retain the original signs of all $133$ arithmetic terms and the primitive corrections at $25,625$.

The mean-zero Poincare inequality on each cell gives $\|Q_Ng\|_2\le(\Delta/\pi)\|g'\|_2$. To apply it to an integral operator, put $y=K_\alpha h$. Direct differentiation and evaluation at the endpoints give

$$
-y''+\alpha^2y=2\alpha h,\qquad
y'(0)=\alpha y(0),\quad y'(9)=-\alpha y(9).
$$

The Robin boundary term is nonnegative. Integration by parts and completing the square give the exact variational formula

$$
\begin{aligned}
\mathfrak a_\alpha(g)&=\|g'\|_2^2+\alpha^2\|g\|_2^2
 +\alpha\bigl(|g(0)|^2+|g(9)|^2\bigr),\\
\langle h,K_\alpha h\rangle
 &=\sup_{g\in H^1((0,9);\mathbb C)}
 \left(2\operatorname{Re}\langle h,g\rangle
       -\frac{\mathfrak a_\alpha(g)}{2\alpha}\right).
\end{aligned}
$$

If $P_Nh=0$, then $\langle h,g\rangle=\langle h,Q_Ng\rangle$ and $\mathfrak a_\alpha(g)\ge((\pi/\Delta)^2+\alpha^2)\|Q_Ng\|_2^2$. Enlarge the domain of the supremum and complete the square again to obtain

$$
\begin{aligned}
0\le Q_NK_\alpha Q_N
 &\le\frac{2\alpha}{\alpha^2+(\pi/\Delta)^2}Q_N,\\
\kappa_N&=\sum_{j=0}^{2047}
 \frac{2\alpha_j}{\alpha_j^2+(\pi N/9)^2}<\frac{28}{25},\\
\langle h,Lh\rangle
 &\ge(s-\|V\|-\kappa_N)\|h\|_2^2
 >\frac12\|h\|_2^2\qquad(0\ne h\in Q_N\mathcal H).
\end{aligned}
$$

Using a strict rational lower bound for $\pi$, the same rational certificate verifies the sum for $\kappa_N$ and checks $428/25-31/2-28/25=1/2$. This bound covers the entire infinite-dimensional cell complement. It assumes no strict Fourier frequency cutoff for functions with zero cell averages.

Represent the cell space in the orthonormal basis $e_k=\mathbf1_{I_k}/\sqrt\Delta$, put $W=V-K$, and define two real symmetric matrices of order $N$:

$$
\begin{aligned}
M_{kl}&=s\delta_{kl}+\langle e_k,We_l\rangle,\\
E_{kl}&=\langle Q_NWe_k,Q_NWe_l\rangle\\
 &=\langle We_k,We_l\rangle
   -\sum_m\langle e_m,We_k\rangle\langle e_m,We_l\rangle.
\end{aligned}
$$

$E$ is the full residual Gram matrix, retaining mixed terms between distinct arithmetic shifts and Gamma kernels. The entries of $M$ also have an explicit Toeplitz form. Write $d=|k-l|$ and $(x)_+=\max\{x,0\}$. Then

$$
\begin{aligned}
M_{kl}&=s\delta_{kl}+v_d-\sum_{j=0}^{2047}k_{\alpha_j}(d),\\
v_d&=\frac12\sum_{r<9}\sum_{\sigma=\pm1}
 a_r(1-|d+\sigma r/\Delta|)_+,\\
k_\alpha(0)&=\frac2\alpha
 -\frac{2(1-e^{-\alpha\Delta})}{\alpha^2\Delta},\\
k_\alpha(d)&=\frac{(1-e^{-\alpha\Delta})^2
 e^{-\alpha(d-1)\Delta}}{\alpha^2\Delta}\qquad(d\ge1).
\end{aligned}
$$

The translation entries are cell overlap lengths, and the kernel entries are exact double integrals over two cells. The first term of $E$ is also determined by finite integrals: $Ve_k$ is a signed sum of translated indicators, while $K_\alpha e_k$ is an exponential difference outside its cell and equals $[2-e^{-\alpha(u-k\Delta)}-e^{-\alpha((k+1)\Delta-u)}]/(\alpha\sqrt\Delta)$ inside it. Thus overlap lengths and exponential integrals suffice to assemble $M,E$, while retaining the relation between energy and residual coupling.

These block operations use only the bounded truncated operator $L$ on $L^2$. The domain properties of the same step functions for the complete Gamma operator are established below. Write $p=\sum_kx_ke_k$, $f=p+h$, and $P_Nh=0$. The complement bound gives

$$
\langle f,Lf\rangle\ge
 x^*(M-2E)x+\frac12\|h+2Q_NWp\|_2^2.
$$

Consequently, the finite matrix condition $M-2E\succeq0$ suffices to prove $L\succeq0$; adding back the whole positive Gamma tail then gives complete Weil nonnegativity for every $f\in C_c^\infty((0,9);\mathbb C)$. However, this particular condition fails: there is a real vector $x$ such that

$$
x^*(M-2E)x<-3x^*x.
$$

**A Rational Witness Requiring No Eigenvalue Computation.** Bisect each cell, and let $\eta_\ell$ be the normalized indicators of the $8192$ half-cells. The [integer inputs, exact rational certificate, and complete generator](https://github.com/the-omega-institute/trureturing-books/issues/3857) supply integers $X_k,Z_k$. Define

$$
\begin{aligned}
p&=\sum_{k=0}^{4095}X_k(\eta_{2k}+\eta_{2k+1}),
 &x_k&=\sqrt2X_k,\\
z&=\sum_{k=0}^{4095}Z_k(\eta_{2k}-\eta_{2k+1}),
 &P_Nz&=0,\qquad \|p\|_2^2=x^*x>0.
\end{aligned}
$$

The generator uses exact integer correlations and the finite cell integrals above, enclosing all $2048$ kernel terms with rational Taylor remainder bounds and outward Horner arithmetic, and retaining all $133$ signed arithmetic terms. The candidate integers need not be trusted. Acceptance of the following intervals uses no floating-point eigenvalues or numerical quadrature:

$$
\begin{aligned}
12&<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,\\
\frac{2\langle z,Wp\rangle-\|z\|_2^2}{\|p\|_2^2}
 &>\frac{15}2,\\
\frac{\langle p,Lp\rangle-4\langle z,Wp\rangle+2\|z\|_2^2}
 {\|p\|_2^2}&<-3.
\end{aligned}
$$

Since $\|Q_NWp-z\|_2^2\ge0$ and $P_Nz=0$, we have $x^*Ex\ge2\langle z,Wp\rangle-\|z\|_2^2$. The third line therefore strictly excludes $M-2E\succeq0$. Meanwhile, this $p$ has positive truncated energy. This witness excludes only the sufficient certificate obtained by replacing the complement inverse by a scalar bound; it supplies no negative test for $L$ or the complete Weil form.

The exact necessary and sufficient condition remains $M-B_N^*D_N^{-1}B_N\succeq0$, where $B_Nx=Q_NWp$ and $D_N=Q_NLQ_N|_{Q_N\mathcal H}\succeq I/2$, hence $D_N^{-1}\preceq2I$. The full-cell certificate below proves this comparison on the length-nine interval. Positivity for arbitrary support and general Hecke, Dedekind, and Artin GRH require further arguments.

Using the complete $G$ to increase only the finite block, while leaving the cross and complement blocks truncated, is invalid. An exact rational counterexample shows how it can falsely certify positivity:

$$
M=\begin{pmatrix}1&2\\2&3\end{pmatrix},\qquad
T=\begin{pmatrix}1&1\\1&1\end{pmatrix}\succeq0.
$$

Adding only $T_{11}$ to $M$ gives a positive definite matrix with determinant $2$. The actual $M+T$ has determinant $-1$ and value $-1/2$ on $(-3/2,1)$. Discarding the whole positive tail is therefore a valid lower bound; selectively retaining its finite block is not. [Exact rational checks and derivation evidence](https://github.com/the-omega-institute/trureturing-books/issues/3829) support the constants and counterexample above; the continuous operator argument remains a manual derivation. The seven-packet certificate alone does not prove the displayed complement inequality; the full-cell argument below retains the coupling throughout the larger space.

## The Support Boundary of a Fixed Gamma Truncation {#sec-ou-appb-cm-truncation-boundary}

Complement positivity must hold before optimizing the inverse bound. Increasing the cell count alone cannot carry the length-nine estimates to length ten: there the fixed Gamma truncation itself has negative directions. The following is a manual derivation (`ARGUED`) retaining every arithmetic sign, without CM zero localization or Dirichlet GRH.

On $\mathcal H_{10}=L^2((0,10);\mathbb C)$, retain zero extension for translations and put

$$
L_J^{(10)}=s_JI+V^{(10)}-K_J,\qquad
s_J=a_0+2\sum_{j=0}^{J-1}\frac1{j+1/2},\qquad
K_J=\sum_{j=0}^{J-1}K_{j+1/2}.
$$

The constant $a_0$ and arithmetic coefficients are those of the [complete CM Weil form](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-short-support). Since $22026<e^{10}<22027$, direct root counting for $X^3-X-1$ at every relevant prime and enumeration of all $p^m\le22026$ give exactly $322$ nonzero arithmetic terms: $319$ ordinary terms and three primitive corrections at $25,625,15625$. Another $316$ candidate powers passing the modulo-$5$ filter have zero trace. Since $23^4>e^{10}$, no inertia term at $23$ is active. In particular, the length-nine census of $133$ terms cannot be reused unchanged.

**A rational witness with compatible phases.** Take $\delta=10/256$ and the positive integers $w_0,\ldots,w_{255}$ in the [complete integer input and exact rational program](https://github.com/the-omega-institute/trureturing-books/issues/4007#issuecomment-7262658974). Define

$$
\begin{aligned}
R_d&=\sum_{i=0}^{255-d}w_iw_{i+d}\quad(0\le d<256),\qquad R_{256}=0,\\
g(u)&=\frac{w_i}{\sqrt{\delta R_0}}\quad(i\delta<u<(i+1)\delta),\qquad \|g\|_2=1,\\
C_g(r)&=\frac{(1-t)R_d+tR_{d+1}}{R_0},
\qquad r/\delta=d+t,\quad0\le t<1.
\end{aligned}
$$

For $p\ne5$, let $e_p$ be the order of $p$ in the unit group modulo $5$. If $p\ne5,23$ and the cubic above has no root modulo $p$, take $\theta_p=\pi/e_p$; take $\theta_p=0$ at all other primes. Every ordinary term has $e_p\mid m$, so each $\sigma_{p,m}=\cos(m\theta_p)$ is $\pm1$. All powers of a prime use the same phase; their signs cannot be flipped independently.

Using logarithm and square-root enclosures with rational remainder bounds and the integer correlation formula above, retain all $322$ terms to obtain

$$
\begin{aligned}
q&=\sum_{p^m<e^{10}}a_{m\log p}\sigma_{p,m}C_g(m\log p)
 <-\frac{24127}{1000},\\
s_{2048}&<\frac{10702}{625},\qquad s_{2048}+q<-7,\\
s_{65536}&<s_{2048}+2\log32<\frac{4811}{200},\qquad
s_{65536}+q<-\frac7{100}.
\end{aligned}
$$

The sum includes all three primitive corrections. The integer vector is an input to be checked; acceptance uses no floating eigenvalues. The last line requires no larger kernel assembly: convexity of $1/x$ gives $1/(j+1/2)<\int_j^{j+1}dx/x$, which can be summed over $2048\le j<65536$. The program checks the displayed constants by exact rational arithmetic; the continuous conclusions below remain a manual proof.

**Why can no finite-dimensional projection remove this obstruction?** The logarithms of finitely many distinct primes are linearly independent over $\mathbb Q$: clearing denominators and exponentiating a relation would contradict unique factorization. Kronecker density therefore supplies $t_n\to\infty$ with $e^{it_n\log p}\to e^{i\theta_p}$ simultaneously at every relevant prime. Put $f_n(u)=e^{it_nu}g(u)$. Its autocorrelation at $m\log p$ is multiplied by $e^{it_nm\log p}$, hence

$$
\begin{aligned}
\langle f_n,V^{(10)}f_n\rangle&\longrightarrow q,\qquad f_n\rightharpoonup0,\\
\langle f_n,K_Jf_n\rangle&\longrightarrow0,\qquad
\langle f_n,L_J^{(10)}f_n\rangle\longrightarrow s_J+q.
\end{aligned}
$$

Weak convergence follows from the Riemann-Lebesgue lemma, since $g\overline h\in L^1$ for every $h\in\mathcal H_{10}$. For each fixed finite $J$, the operator $K_J$ has a continuous kernel and is compact, proving the kernel limit on the second line. If $F\subset\mathcal H_{10}$ is any finite-dimensional subspace, its orthogonal projection satisfies $P_Ff_n\to0$. Since $L_J^{(10)}$ is bounded, $h_n=(I-P_F)f_n$ has norm tending to $1$ and energy tending to $s_J+q$. Thus

$$
\begin{aligned}
\forall F\ (\dim F<\infty),\quad
&\exists\,0\ne h\in F^\perp:
\quad\langle h,L_{2048}^{(10)}h\rangle<-7\|h\|_2^2,\\
1\le J\le65536\quad\Longrightarrow\quad
&\exists\,0\ne h\in F^\perp:
\quad\langle h,L_J^{(10)}h\rangle<-\frac7{100}\|h\|_2^2.
\end{aligned}
$$

The second line retains the arbitrary finite-dimensional $F$ from the first and uses $s_J\le s_{65536}$. For any finite cell-average projection $P_N$, the witness can also lie in $C_c^\infty((0,10);\mathbb C)$ with $P_Nh=0$: first approximate in $L^2$ by smooth functions, then subtract in each cell a fixed interior smooth bump of integral $1$, multiplied by that cell's integral error. The correction norm tends to zero, and boundedness preserves the strict negative bound.

Refining the finite cell partition alone therefore cannot restore positive complement bounds for these truncations. Continuing this route at length ten requires retaining more Gamma energy or changing the reduction. The complete Weil form still contains the whole omitted positive Gamma tail. This witness supplies no negative test for that form and resolves neither general Hecke, Dedekind or Artin GRH nor zero simplicity.

## Boundary Residuals and Schur Reduction for the Complete Gamma Form {#sec-ou-appb-cm-complete-schur}

Retaining the complete Gamma energy can restore complement positivity, but it also changes the finite and coupling blocks. This manual derivation (`ARGUED`) retains all three blocks, giving the complete operator action on step functions and a directional error bound for finite truncations.

On $\mathcal H_R=L^2((0,R);\mathbb C)$, define $K_\alpha$ using zero extension and put

$$
\begin{aligned}
\mathcal G_J&=\sum_{j=0}^{J-1}(2\alpha_j^{-1}I-K_{\alpha_j}),
 \qquad\alpha_j=j+\tfrac12,\\
\mathfrak g(f)&=\sup_J\langle f,\mathcal G_Jf\rangle,
 \qquad\mathcal Q=\{f\in\mathcal H_R:\mathfrak g(f)<\infty\},\\
\mathfrak w(f)&=a_0\|f\|_2^2+\langle f,Vf\rangle+\mathfrak g(f),
 \qquad\mathcal L=a_0I+V+\mathcal G.
\end{aligned}
$$

Each $2\alpha^{-1}I-K_\alpha$ is nonnegative, so $\mathfrak g$, the supremum of increasing continuous quadratic forms, is closed. Compact smooth functions belong to its domain, making that domain dense. Let $\mathcal G$ be the associated nonnegative self-adjoint operator. For fixed finite $R$, the signed translation operator $V$ has finitely many terms and is bounded. Thus $\mathfrak w$ is still a closed form bounded below, and agrees with the complete Weil form on smooth tests.

**Logarithmic boundary action on step functions.** Take $\Delta=R/N$ and $t_m=m\Delta$. If $p$ has value $z_k$ on cell $k$, its zero extension has jumps $d_0=z_0$, $d_m=z_m-z_{m-1}$ ($1\le m<N$), and $d_N=-z_{N-1}$. Then almost everywhere,

$$
\begin{aligned}
H(v)&=\sum_{j=0}^\infty\frac{e^{-\alpha_jv}}{\alpha_j}
 =\log\coth(v/4)\quad(v>0),\\
\Phi(t)&=\operatorname{sgn}(t)H(|t|),\\
(\mathcal Gp)(u)&=\sum_{m=0}^Nd_m\Phi(u-t_m),\qquad 0<u<R.
\end{aligned}
$$

Values at boundary points can be assigned arbitrarily. For one cell indicator $\mathbf1_{(a,b)}$, direct integration gives $(2\alpha^{-1}I-K_\alpha)\mathbf1_{(a,b)}=(e^{-\alpha(u-a)}+e^{-\alpha(b-u)})/\alpha$ inside the cell, and a signed difference of exponentials outside it. Adding adjacent cells leaves just the jump $d_m$ at each internal boundary. Summing the half-integer exponential series as $2\operatorname{arctanh}(e^{-v/2})$ gives $H$. Since $H(v)=\log(4/v)+O(v^2)$ as $v\downarrow0$ and decays exponentially at infinity, $\Phi\in L^2(\mathbb R)$. Dominated convergence therefore gives $\mathcal G_Jp\to\sum_md_m\Phi(\cdot-t_m)$ in $L^2$. In particular, $\mathfrak g(p)<\infty$. Polarizing against any vector in $\mathcal Q$ and taking limits shows that this limit vector represents $\mathfrak g(p,\cdot)$, so every such $p$ belongs to $\operatorname{Dom}\mathcal G$.

**The complete complement and its exact minimum.** Let $P_N$ project onto these cell constants and put $Q_N=I-P_N$. The Robin variational formula gives, term by term,

$$
\begin{aligned}
\tau_0(c)&=\sum_{j=0}^\infty\frac{2c^2}{\alpha_j(\alpha_j^2+c^2)},
 \qquad c=\pi/\Delta,\\
\mathfrak w(h)&\ge\delta_N\|h\|_2^2
 \quad(h\in Q_N\mathcal H_R\cap\mathcal Q),\\
\delta_N&=a_0+\tau_0(\pi/\Delta)-\nu,\qquad\|V\|\le\nu.
\end{aligned}
$$

Subtract the earlier bound $\langle h,K_\alpha h\rangle\le2\alpha\|h\|_2^2/(\alpha^2+c^2)$ from $2\alpha^{-1}\|h\|_2^2$, then sum monotonically. Zero cell means have not been treated as a Fourier cutoff. The [rational constants for the complete tail](https://github.com/the-omega-institute/trureturing-books/issues/4024) give $a_0>-103/50$, $\tau_0(\pi/\Delta)>559/20$, and $\nu<1269/50$ at $R=10$, $N=524288$, yielding the strict complement lower bound $51/100>1/2$. This input still controls only the complement.

Now assume just $\delta_N>0$. Write $\iota_Nx=\sum_kx_k\mathbf1_{(t_k,t_{k+1})}/\sqrt\Delta$, and let $D_\infty$ be the self-adjoint operator associated with the restriction of $\mathfrak w$ to $Q_N\mathcal H_R\cap\mathcal Q$. The step-function domain result ensures that $P_N$ preserves $\mathcal Q$. The restricted form is closed and densely defined, with $D_\infty\succeq\delta_NI$. Define

$$
\begin{aligned}
M_\infty&=\iota_N^*\mathcal L\iota_N,
 &B_\infty&=Q_N\mathcal L\iota_N,\\
S_\infty&=M_\infty-B_\infty^*D_\infty^{-1}B_\infty,\\
\mathfrak w(\iota_Nx+h)
 &=x^*S_\infty x
 +\bigl\|D_\infty^{1/2}(h+D_\infty^{-1}B_\infty x)\bigr\|_2^2.
\end{aligned}
$$

The last identity holds for every $h\in Q_N\mathcal H_R\cap\mathcal Q$, since $D_\infty^{-1}B_\infty x\in\operatorname{Dom}D_\infty$. Choosing $h=-D_\infty^{-1}B_\infty x$ attains the minimum. Thus nonnegativity of the complete closed form is equivalent to $S_\infty\succeq0$ for this finite matrix. This argument treats the unbounded operator through its form and requires no finite upper bound for the complement block.

**A finite detail space excludes scalar inverse certificates.** At $R=10$, $N=256$, even a better positive complement bound cannot complete the scalar criterion. The following is a manual derivation (`ARGUED`). Let $e_j$ be the normalized indicators of the $512$ half-cells and define the isometry $\jmath y=\sum_{k=0}^{255}y_k(e_{2k}-e_{2k+1})/\sqrt2$; its image lies in $Q_{256}\mathcal H_{10}$. Put

$$
\begin{aligned}
C&=\jmath^*\mathcal L\iota_{256},\qquad
D_{\rm d}=\jmath^*\mathcal L\jmath,\qquad
E_\infty=B_\infty^*B_\infty,\\
m&=x^*M_\infty x>0,\qquad
\|Cx\|_2^2>9m,\qquad
y^*D_{\rm d}y<\frac{43}{5}\|y\|_2^2.
\end{aligned}
$$

The [integer vectors $x,y$, complete rational program, and interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/4086) establish the latter two strict inequalities. The program uses the [complete kernel's primitive](#sec-ou-appb-cm-complete-integrals) to enclose all $512$ Gamma coefficients to widths below $10^{-28}$; it takes $4096$ terms of the exponential series with a geometric remainder, retaining the operator's complete Gamma tail. All $322$ signed arithmetic terms and the primitive corrections at $25,625,15625$ remain. Acceptance compares rational intervals on fixed integer vectors, without using eigenvalues.

Since $\jmath^*Q_{256}=\jmath^*$, orthogonal projection gives $\|B_\infty x\|_2^2\ge\|Cx\|_2^2$. If some $\delta>0$ satisfied both the complement form bound $\mathfrak w(h)\ge\delta\|h\|_2^2$ and $M_\infty-\delta^{-1}E_\infty\succeq0$, the latter evaluated on $x$ would force $\delta>9$, while the former evaluated on $\jmath y$ would force $\delta<43/5$, a contradiction. Thus no positive scalar bound meets both requirements for this partition; the projected residual lower bound already excludes it, without first integrating the full residual Gram.

This excludes the sufficient criterion that replaces the complement inverse by a scalar. It gives no negative direction for the complete Weil form and does not decide positivity of the true $S_\infty$. Further work must retain the inverse operator's structure along the coupling directions. The argument assumes neither RH nor Dirichlet GRH and leaves the open boundaries of general Hecke, Dedekind and Artin GRH, simplicity, and an independent human proof unchanged. The singular template below provides a uniform enclosure for the complete coupling.

**Retaining the whole detail inverse.** Failure of the scalar replacement does not exclude the finite detail block itself. Fix $N=256$, put $M=M_\infty$, and retain $C,D_{\rm d},\jmath$ above. The complete $512$-cell compression and its detail Schur matrix satisfy

$$
\begin{aligned}
\mathsf T&=\iota_{512}^*\mathcal L\iota_{512}
 \simeq\begin{pmatrix}M&C^*\\C&D_{\rm d}\end{pmatrix}
 \succeq\eta I,\qquad\eta=\frac1{20000},\\
D_{\rm d}&\succeq\eta I,\qquad
S_{\rm d}=M-C^*D_{\rm d}^{-1}C\succeq\eta I.
\end{aligned}
$$

This is a finite rational certificate with a manual derivation (`ARGUED`), independent of a positive continuous complement bound. The unitary change of cell basis takes the sum and difference of each half-cell pair. For fixed $x$, choose $y=-D_{\rm d}^{-1}Cx$ in the finite quadratic form to obtain $x^*S_{\rm d}x\ge\eta(\|x\|^2+\|y\|^2)$, proving the second line.

The [complete program, input generation and rational acceptance results](https://github.com/the-omega-institute/trureturing-books/issues/4093) recompute all $512$ Toeplitz coefficients, retaining all $322$ signed arithmetic terms and the primitive corrections at $25,625,15625$. The Gamma primitive uses $4096$ terms and the complete geometric remainder; no operator tail is discarded. Reflection splits $\mathsf T-\eta I$ into two real symmetric blocks $A_\pm$ of order $256$. Numerical factorization only chooses candidate matrices $L_0,Z_0$ with denominator $2^{40}$; acceptance uses integer dot products and rational intervals to verify every entry of

$$
\begin{aligned}
\|A_\pm-L_0L_0^*\|_2&\le\varepsilon<10^{-8},\\
\|I-L_0Z_0\|_2&\le\rho<10^{-6},\\
\frac{(1-\rho)^2}{\|Z_0\|_F^2}&>10^{-5}.
\end{aligned}
$$

Use absolute row sums for the symmetric residual in the first line, and both absolute row and column sums for the second. All products use arbitrary-precision integers. Since $\rho<1$, we have $L_0^{-1}=Z_0(L_0Z_0)^{-1}$, giving $L_0L_0^*\succeq(1-\rho)^2I/\|Z_0\|_F^2\succ\varepsilon I$. This certifies the entire block without numerical eigenvalues as acceptance inputs.

On the same integer vector $X$ used for the scalar obstruction above, the true finite cost retaining the detail inverse satisfies

$$
\frac35<\frac{(CX)^*D_{\rm d}^{-1}(CX)}{X^*MX}<\frac45.
$$

Acceptance needs no exact inverse. For a rational candidate $z$, put $r=CX-D_{\rm d}z$. The cost equals $2\operatorname{Re}((CX)^*z)-z^*D_{\rm d}z+r^*D_{\rm d}^{-1}r$; the last term lies between $0$ and $\eta^{-1}\|r\|^2$. Exact intervals therefore give the displayed two-sided bound. The direction with $\|CX\|^2/(X^*MX)>9$ above does not defeat the finite detail criterion.

**The continuous residual still to control.** The finite inverse cannot directly replace the true complement inverse. Now additionally assume $D_\infty\succeq\delta I$ with $\delta>0$, fixing $N=256$ in this paragraph. Define

$$
\begin{aligned}
Z_{\rm d}&=D_{\rm d}^{-1}C,\\
\mathcal R_{\rm d}
 &=Q_{512}\mathcal L(\iota_{256}-\jmath Z_{\rm d})
 =B_\infty-D_\infty\jmath Z_{\rm d},\\
B_\infty^*D_\infty^{-1}B_\infty
 &=C^*D_{\rm d}^{-1}C
   +\mathcal R_{\rm d}^*D_\infty^{-1}\mathcal R_{\rm d},\\
S_{\rm d}-\delta^{-1}\mathcal R_{\rm d}^*\mathcal R_{\rm d}
 &\preceq S_\infty\preceq S_{\rm d}.
\end{aligned}
$$

Cell steps belong to $\operatorname{Dom}\mathcal L$, so the actions on the second line are defined. Both terms on the right lie in $Q_{256}\mathcal H_{10}$, and the detail projection of their difference is $C-D_{\rm d}Z_{\rm d}=0$, placing the residual in $Q_{512}\mathcal H_{10}$. Expand $\|D_\infty^{-1/2}B_\infty x-D_\infty^{1/2}\jmath Z_{\rm d}x\|^2$ and use $\jmath^*B_\infty=C$ to obtain the third line; $0\preceq D_\infty^{-1}\preceq\delta^{-1}I$ gives the last line. This step remains a manual proof for the continuous form.

**The corrected scalar bound still fails.** After retaining the detail inverse, applying the same complement gap to the remaining inverse cost still loses necessary directional information. The following is a manual derivation (`ARGUED`). Put $\jmath_2y=\sum_{k=0}^{511}y_k(e'_{2k}-e'_{2k+1})/\sqrt2$, where $e'_j$ are the normalized indicators of $1024$ cells. For an integer vector $x$ and a rational candidate $z$, set

$$
\begin{aligned}
g_z&=\iota_{256}x-\jmath z,&r_z&=Cx-D_{\rm d}z,\\
s_z&=\mathfrak w(g_z),&v_z&=\jmath_2^*\mathcal Lg_z,\\
\epsilon_z&=\eta^{-1}\|r_z\|_2,&
\|Z_{\rm d}x-z\|_2&\le\epsilon_z,\\
x^*S_{\rm d}x&=s_z-r_z^*D_{\rm d}^{-1}r_z\le s_z,\\
\|\jmath_2^*\mathcal R_{\rm d}x-v_z\|_2&\le128\epsilon_z.
\end{aligned}
$$

The last line uses only a norm bound of $128$ for the complete $1024$-cell compression, checked by absolute row sums of rational coefficient enclosures. It imposes no uniform norm bound on the unbounded $\mathcal L$. The [fixed integer inputs, complete program and rational acceptance](https://github.com/the-omega-institute/trureturing-books/issues/4109) use denominator $10^{12}$ for $z$ and enclose all $1024$ coefficients afresh. The Gamma primitive uses $8192$ terms with the complete remainder, retaining all $322$ signed arithmetic terms and the primitive corrections at $25,625,15625$. Orthogonal projection and Young's inequality give, with strict rational verification,

$$
\|\mathcal R_{\rm d}x\|_2^2
 \ge\frac{999}{1000}\|v_z\|_2^2
       -999\cdot128^2\epsilon_z^2
 >9s_z>0.
$$

Consequently, $S_{\rm d}-\delta^{-1}\mathcal R_{\rm d}^*\mathcal R_{\rm d}\succeq0$ would force $\delta>9$, whereas $D_\infty\succeq\delta I$ still requires $\delta<43/5$ on the fixed detail direction above. The two requirements are incompatible. This obstruction includes finite solve error and excludes the scalar correction certificate after retaining the entire detail inverse; it supplies no negative direction for the complete Weil form and does not refute the exact $S_\infty$.

Positivity on all $512$ cells remains valid. Complete Weil positivity at length ten, general Hecke, Dedekind and Artin GRH, zero simplicity and an independent human proof still require their own arguments, separate from the existing RH and Dirichlet GRH verification in [@thm-ou-ch03-imported-rh]. The singular template below can still retain the directional relation between $\mathcal R_{\rm d}$ and the complement inverse.

**One singular template for every coupling column.** At $R=10$, $N=256$, and $\Delta=5/128$, retain each logarithmic singularity and approximate only their shared smooth remainder. This gives a uniform error budget for the entire residual Gram without requiring a positive complement bound at this partition. The following remains a manual derivation (`ARGUED`). Put

$$
\begin{aligned}
r(v)&=H(v)-\log(4/v)\quad(v>0),\qquad r(0)=0,\\
r(v)&=\sum_{n=1}^\infty\left[
 \log\left(1+\frac{v^2}{[2\pi(2n-1)]^2}\right)
 -\log\left(1+\frac{v^2}{(4\pi n)^2}\right)\right],\\
|r^{(16)}(v)|&\le\frac{2\cdot15!\,\zeta(16)}{(2\pi)^{16}}
 \qquad(v\in\mathbb R).
\end{aligned}
$$

The second identity follows from Euler's products for $\cosh(v/4)$ and $\sinh(v/4)/(v/4)$ and gives a smooth even extension of $r$. The absolute value of the $16$th derivative of $\log(1+v^2/a^2)$ is at most $2\cdot15!/a^{16}$, since both roots $\pm ia$ have distance at least $a$ from the real axis. Summing over the odd and even roots gives the third line; termwise differentiation is valid.

Divide $[0,10]$ into ten unit intervals. At the nodes $v_{\ell j}=\ell+j/15$ ($0\le j\le15$) in $[\ell,\ell+1]$, choose rational numbers $q_{\ell j}$ with denominator $10^{32}$ and $|q_{\ell j}-r(v_{\ell j})|<10^{-30}$, and let $P_\ell$ interpolate these numbers with degree at most $15$. The [rational node data and complete program](https://github.com/the-omega-institute/trureturing-books/issues/4061) check all $160$ node entries; adjacent intervals share endpoints, giving $151$ distinct nodes. Node enclosures use exponential Taylor remainders and the logarithm's inverse-hyperbolic-tangent series. At $v=0$, use $r(0)=0$ directly without sampling the singularity.

The product of node distances in the interpolation remainder is at most $1$ on a unit interval. The sum of absolute Lagrange basis values is at most $30^{15}/15!$: the $j$th denominator has absolute value $j!(15-j)!/15^{15}$, and every numerator factor has absolute value at most $1$. Using $\pi>3$ and $\zeta(16)<2$ gives

$$
\begin{aligned}
\sup_{\ell\le v\le\ell+1}|r(v)-P_\ell(v)|
 &\le\frac4{16\cdot6^{16}}+\frac{30^{15}}{15!\,10^{30}}
 <\varepsilon,\qquad\varepsilon=10^{-13},\\
\widehat\Phi(t)&=\operatorname{sgn}(t)
 \left[\log\frac4{|t|}+P_\ell(|t|)\right]
 \quad(\ell\le|t|\le\ell+1,\ t\ne0).
\end{aligned}
$$

Values at singularities can still be assigned arbitrarily; the kernel error is strictly below $\varepsilon$ for $0<|t|\le10$. This retains the complete Gamma kernel's analytic singularities and discards no high-frequency tail.

Put $\nabla_Nx=(x_0,x_1-x_0,\ldots,x_{N-1}-x_{N-2},-x_{N-1})$ and $\Gamma_N=\nabla_N/\sqrt\Delta$. Define $\mathcal Fz=\sum_{m=0}^Nz_m\Phi(\cdot-t_m)$, obtain $\widehat{\mathcal F}$ by replacing the kernel with $\widehat\Phi$, and set

$$
\begin{aligned}
\mathcal G\iota_N&=\mathcal F\Gamma_N,\\
\widehat B&=Q_N\left[(a_0I+V)\iota_N
                         +\widehat{\mathcal F}\Gamma_N\right],\\
\|B_\infty-\widehat B\|^2
 &\le\frac{4R(N+1)}\Delta\varepsilon^2
 =263168\varepsilon^2<(514\varepsilon)^2.
\end{aligned}
$$

The Hilbert–Schmidt bound sums the squared $L^2$ errors of the columns; $\|\nabla_N\|\le2$ and contractivity of $Q_N$ then give the operator bound. It controls all columns and their arbitrary complex linear combinations simultaneously.

The Gram error also requires a bound for the coupling itself. For $0<v\le1$, $H(v)\le\log(5/v)$; for $v\ge1$, the geometric series and $e>2$ give $H(v)<4e^{-v/2}$. Integrating with $\log5<2$ yields $\|\Phi\|_{L^2(\mathbb R)}^2<2(10+8)=36$. Consequently,

$$
\begin{aligned}
\|\mathcal G\iota_N\|^2
 &<\frac{4(N+1)\cdot36}\Delta<1000^2,\\
\|B_\infty\|&\le|a_0|+\|V\|+\|\mathcal G\iota_N\|<1030,\\
E_\infty&=B_\infty^*B_\infty,\qquad
 \widehat E=\widehat B^*\widehat B,\\
\|E_\infty-\widehat E\|
 &<(2060+514\varepsilon)514\varepsilon<\frac1{5000000}.
\end{aligned}
$$

Here we use the existing length-ten bounds $|a_0|<3$ and $\|V\|<1269/50<26$. The operator $V$ is retained unchanged in $\widehat B$, preserving all $322$ signed arithmetic terms, the primitive corrections at $25,625,15625$, and their cross terms with the Gamma kernel. Absolute values serve only the norm budget.

**Orthogonal moments enclose the complete signed Gram.** Integrating the singular template in an orthogonal polynomial basis gives a rational $256\times256$ matrix $E_{\rm rat}$ whose operator error relative to the complete $E_\infty$ is below $1/80000$. The following remains a manual derivation (`ARGUED`); finite integer and rational-interval computations check the integration data and error budgets, not a Lean proof.

Partition $(0,10)$ into $1280$ fine intervals of width $h=1/128=\Delta/5$, and take $D=32$. Let $\mathsf P_j$ be the shifted Legendre polynomials on $[0,1]$. Rodrigues' formula and integration by parts give $\int_0^1(-\log s)\mathsf P_j(s)\,ds=(-1)^j/[j(j+1)]$ for $j\ge1$. Since $\int_0^1(-\log s)^2ds=2$ and $\sum_{j=1}^D(2j+1)/[j^2(j+1)^2]=1-1/(D+1)^2$, we obtain

$$
\begin{aligned}
\int_0^1\mathsf P_j(s)\mathsf P_k(s)\,ds
 &=\frac{\delta_{jk}}{2j+1},\\
c_0&=1,\qquad
c_j=\frac{(-1)^j(2j+1)}{j(j+1)}\quad(j\ge1),\\
\ell_D(s)&=-\log s-\sum_{j=0}^Dc_j\mathsf P_j(s),\\
\int_0^1\ell_D(s)\mathsf P_j(s)\,ds&=0\quad(0\le j\le D),\qquad
\int_0^1\ell_D(s)^2\,ds=\frac1{(D+1)^2}.
\end{aligned}
$$

Use $\ell_D(1-s)$ at a right endpoint. These are exact residuals of the complete singularities; they are not discarded as a high-frequency tail.

Every $t_m=5mh$ is a fine-interval endpoint, and each fine interval touches at most one such singularity. The original unit polynomial boundaries also lie on this grid. On $[ih,(i+1)h]$ with $i\ge1$, expand the smooth $\log(4/v)$ at the midpoint through degree $32$. The expansion variable has absolute value at most $1/(2i+1)\le1/3$, giving remainder at most $1/(22\cdot3^{32})$. On the first interval retain $\log(4/h)-\log s$ exactly. Adding the error of $P_\ell$ and the rational enclosure error of the logarithmic constants still gives kernel error below $\varepsilon$, because

$$
\frac4{16\cdot6^{16}}+\frac{30^{15}}{15!\,10^{30}}
 +\frac1{22\cdot3^{32}}+10^{-35}<10^{-13}.
$$

Let $\mathsf A_q$ be the coefficient matrix in the local normalized Legendre bases, with $42240$ rows and $257$ columns. Round each coefficient to an integer multiple of $q^{-1}$, where $q=2^{52}$, with error below $q^{-1}$. On intervals touching a singularity, restore the exact $\ell_{32}$ or its signed reflection. Orthogonality gives the resulting boundary kernel's Gram and its matching Gamma cell compression:

$$
\begin{aligned}
\mathsf K_q&=\mathsf A_q^*\mathsf A_q
 +\frac{h}{33^2}\operatorname{diag}(1,2,\ldots,2,1),\\
\mathsf S_{km}&=\sum_{i=5k}^{5k+4}(\mathsf A_q)_{(i,0),m},\\
C_{\gamma,q}&=\frac{\sqrt h}{\Delta}\mathsf S\nabla_N,\\
C_{\gamma,q}^*C_{\gamma,q}
 &=\frac{128}{25}\nabla_N^*\mathsf S^*\mathsf S\nabla_N.
\end{aligned}
$$

The interior diagonal residual is $1/69696$, with half that value at either endpoint. All Gram data are rational. The compression uses the same degree-zero coefficients, so a squared approximate kernel is never combined with another kernel's cell means. The coefficient-rounding Hilbert--Schmidt error is below $3300/q$, and its coupling error after the jump map is below $36300/q$.

The arithmetic part retains every signed term. Integrate step-function products at all their breakpoints, then compute their cross terms with the polynomial projection and endpoint-log residuals. Integrating a step function against $\ell_D$ requires only

$$
J_D(z)=z(1-\log z)-\sum_{j=0}^Dc_j\int_0^z\mathsf P_j(s)\,ds,
\qquad J_D(0)=J_D(1)=0.
$$

Signed right-endpoint reflections give the remaining integrals; constants on a whole interval are orthogonal to the residual. Rational displacement errors are below $10^{-34}$, and each translation amplitude $a_r/2$ has error below $q^{-1}$. Zero-extended cell steps satisfy $\|T_r\iota_N-T_s\iota_N\|\le2\sqrt{|r-s|/\Delta}$, while $\sum_r|a_r|<1288$, giving input operator error below $2576\cdot10^{-16}+644/q$. Absolute values serve only this error bound: integration retains the original signs of all $322$ terms and the primitive corrections at $25,625,15625$. The scalar term $a_0I$ disappears after applying $Q_N$.

The full assembly uses $20342$ translated intervals and $20343$ integration panels. Integer coefficients are split into limbs of $13$-bit magnitude, with the sign kept separately. Every dot product's partial absolute sum is below $2^{53}$, so $64$-bit integer arithmetic cannot overflow; the results are then recombined as integers. The squared-action and cell-mean enclosures refer to the same approximate action, with their separate rounding errors included in the budget. Let $e_t,e_p,e_u$ bound the errors in the step integration factor, polynomial arithmetic projection, and endpoint-log cross integrals, respectively. Then

$$
\begin{aligned}
e_t&=4000/q,\qquad e_p=3300\cdot644/q,\qquad
 e_u=257\cdot644/2^{60},\\
\eta_{\rm int}
 &=\frac{(12+e_t)e_t+402e_p+4e_u}{\Delta}
   +(2060+6e_p)6e_p<\frac1{90000},\\
\eta_B&=514\varepsilon+36300/q+2576\cdot10^{-16}+644/q,\\
\|E_{\rm rat}-E_\infty\|
 &\le\eta_{\rm int}+(2060+\eta_B)\eta_B<\frac1{80000}.
\end{aligned}
$$

Here the arithmetic action before division by $\sqrt\Delta$ has norm below $6$, the Gamma polynomial projection has norm below $201$, and the cell compression still has norm below $1030$. These give the four integration losses for the step Gram, polynomial cross term, logarithmic cross term, and squared means. The program checks the rational budgets, all matrix data, and the matching compression, without using numerical eigenvalues as acceptance conditions. [Complete generators, input provenance, and rational budgets](https://github.com/the-omega-institute/trureturing-books/issues/4070)

This enclosure controls every direction of the complete residual Gram, including cross coupling among arithmetic shifts and with the Gamma kernel. A positive complement gap at $256$ cells and nonnegativity of the Schur matrix remain unproved. Complete Weil positivity at length ten therefore remains unresolved; this computation assumes neither RH nor Dirichlet GRH.

**Using truncation to enclose the coupling.** The complete boundary kernel can be integrated directly or enclosed by finite exponential sums. For an integer $J\ge1$, put $b=J-1/2$, $(\nabla_Nx)_0=x_0$, $(\nabla_Nx)_m=x_m-x_{m-1}$ ($1\le m<N$), and $(\nabla_Nx)_N=-x_{N-1}$. Then

$$
\begin{aligned}
\kappa_{J,\Delta}&=\frac{4\log2}{b}+\frac4{b^2\Delta},\\
\| (\mathcal G-\mathcal G_J)\iota_Nx\|_2^2
 &\le\frac{\kappa_{J,\Delta}}\Delta\|\nabla_Nx\|_2^2,\\
\|B_\infty-B_J\|^2
 &\le\frac{16\log2}{b\Delta}+\frac{16}{(b\Delta)^2},
 \qquad B_J=Q_N(a_0I+V+\mathcal G_J)\iota_N.
\end{aligned}
$$

To check the constants, define $E_1(s)=\int_1^\infty e^{-sv}\,dv/v$. Integral comparison for a decreasing function gives $0\le H(v)-\sum_{j<J}e^{-\alpha_jv}/\alpha_j\le E_1(bv)$. Put $g(u)=E_1(b|u|)$. Then $\|g\|_1=2/b$ and $\|g\|_2^2=4\log2/b$; the second identity follows by integration by parts from $\int_0^\infty E_1(s)^2ds=2\int_0^\infty e^{-s}E_1(s)ds=2\log2$. Absolute values of the translated residual Gram entries are bounded by $(g*g)((m-n)\Delta)$. The convolution $g*g$ is even and decreasing on the positive half-line, as follows by writing $g$ as a layer integral of centered interval indicators. Each row sum is therefore at most $\|g\|_2^2+\|g\|_1^2/\Delta=\kappa_{J,\Delta}$. The Schur row bound and $\|\nabla_Nx\|_2\le2\|x\|_2$ prove the estimates. For example, if $b\Delta\ge1024$, using $\log2<7/10$ gives $\|B_\infty-B_J\|<21/200$, without sampled eigenvalues.

This also supplies a fully finite sufficient condition. Put $M_J=\iota_N^*(a_0I+V+\mathcal G_J)\iota_N$. The complete tail is nonnegative on the finite block, while the preceding estimate controls the coupling error. For every $\theta>0$,

$$
M_J-\delta_N^{-1}\left[(1+\theta)B_J^*B_J
 +(1+\theta^{-1})\frac{\kappa_{J,\Delta}}\Delta
                 \nabla_N^*\nabla_N\right]\succeq0
\quad\Longrightarrow\quad S_\infty\succeq0.
$$

This directional matrix bound follows from $D_\infty^{-1}\preceq\delta_N^{-1}I$ and the vector Young inequality. The complement always uses the complete form; substituting a truncated complement with known negative directions would invalidate the argument. Every matrix retains the original signs in $V$, including all $322$ terms and the primitive corrections at $25,625,15625$ for length ten. Nonnegativity of the finite matrix here has not been proved, so positivity on the whole length-ten test class remains unresolved. This is separate from the length-nine certificate below, the existing classical RH and Dirichlet GRH proofs, and the open frontiers of general Hecke, Dedekind and Artin GRH, simplicity, and an independent human proof. [Derivation and exact constant checks](https://github.com/the-omega-institute/trureturing-books/issues/4034)

### Finite Integrals for the Complete Boundary Kernel {#sec-ou-appb-cm-complete-integrals}

To evaluate the finite matrices in the complete Schur reduction while retaining all Gamma energy, integrate the boundary logarithmic singularities first, then bound the remaining smooth integrals by rational intervals. The following remains a manual derivation (`ARGUED`); finite arithmetic checks establish only the stated intervals, not the continuous proof.

Define a primitive $A$ and write $C=\iota_N^*\mathcal G\iota_N$. Integrating the boundary action directly gives

$$
\begin{aligned}
A(v)&=\int_0^v H(s)\,ds
 =\frac{\pi^2}{2}-\sum_{j=0}^\infty
       \frac{e^{-(j+1/2)v}}{(j+1/2)^2}\quad(v>0),\qquad A(0)=0,\\
C_{kk}&=\frac{2A(\Delta)}{\Delta},\\
C_{kl}&=\frac{A((d+1)\Delta)-2A(d\Delta)+A((d-1)\Delta)}{\Delta}
 \quad(d=|k-l|\ge1).
\end{aligned}
$$

Here $\sum_{j\ge0}(j+1/2)^{-2}=\pi^2/2$. Since $A$ is increasing and concave, the off-diagonal entries are negative; they are not errors whose signs can be discarded. For $v>0$, the exponential series remaining after $J$ terms satisfies

$$
0\le\sum_{j=J}^\infty\frac{e^{-(j+1/2)v}}{(j+1/2)^2}
\le\frac{e^{-(J+1/2)v}}{(J+1/2)^2(1-e^{-v})}.
$$

Thus finite exponentials, a rational enclosure of $\pi$, and one geometric remainder suffice. The series truncated here evaluates a primitive; $C$ still belongs to the complete operator.

**Decomposing the Coupling Gram Integrals.** Put $\mathcal Fz=\sum_{m=0}^Nz_m\Phi(\cdot-t_m)$, $\Gamma_N=\nabla_N/\sqrt\Delta$, and $T=(a_0I+V)\iota_N$. Then

$$
\begin{aligned}
\mathsf K_{mn}&=\int_0^R\Phi(u-t_m)\Phi(u-t_n)\,du,
 \qquad\mathsf K=\mathcal F^*\mathcal F,\\
\mathcal L\iota_N&=T+\mathcal F\Gamma_N,\\
Y&=T^*T+T^*\mathcal F\Gamma_N
       +\Gamma_N^*\mathcal F^*T+\Gamma_N^*\mathsf K\Gamma_N,\\
E_\infty=B_\infty^*B_\infty&=Y-M_\infty^*M_\infty.
\end{aligned}
$$

Each column of $T$ is a finite signed step function, so $T^*T$ requires only interval overlaps. The derivative of $A(|u-t_m|)$ is $\Phi(u-t_m)$, so $T^*\mathcal F$ requires only differences of $A$ at the step intervals' endpoints. The sole additional integral type is therefore $\mathsf K_{mn}$. This identity requires cell indicators to belong to $\operatorname{Dom}\mathcal L$, without requiring membership in $\operatorname{Dom}\mathcal L^2$. At length ten, $T$, the cross terms, and $M_\infty$ retain all $322$ signed arithmetic terms and all three primitive corrections.

**Control Singularities Before Finite Integration.** For $x>0$,

$$
\begin{aligned}
0\le H(x)-\log(4/x)&\le\frac{x^2}{48},\\
|H'(x)|&\le\frac1x,\qquad
0<H''(x)\le\frac1{x^2}+\frac18.
\end{aligned}
$$

The first line follows from $1/z\le\coth z\le1/z+z/3$: put $b(z)=(1+z^2/3)\sinh z-z\cosh z$. Then $b(0)=0$ and $b'(z)=z(z\cosh z-\sinh z)/3\ge0$; apply $\log(1+y)\le y$. The remaining bounds follow from $H'=-1/[2\sinh(x/2)]$, $\sinh y\ge y$, and $\cosh y\le1+\sinh^2y/2$.

Take $0<\varepsilon<4$ and $L_\varepsilon=\log(4/\varepsilon)$. Integrating the leading singular term on a one-sided neighborhood gives

$$
\begin{aligned}
0\le\int_0^\varepsilon H(x)\,dx
 -\varepsilon(L_\varepsilon+1)&\le\frac{\varepsilon^3}{144},\\
0\le\int_0^\varepsilon H(x)^2\,dx
 -\varepsilon(L_\varepsilon^2+2L_\varepsilon+2)
 &\le\frac{\varepsilon^3}{72}
       \left(L_\varepsilon+\frac13\right)
       +\frac{\varepsilon^5}{11520}.
\end{aligned}
$$

This handles the endpoints when $m=n$. If two singularities are separated by $D>2\varepsilon$, the other factor's absolute value near either singularity lies in $[H(D+\varepsilon),H(D-\varepsilon)]$. Multiply by the enclosure for the integral of $H$ above, restoring the sign on that one-sided interval, to enclose the cross integral.

Each remaining closed interval avoids the singularities. Let its length be $\ell$, its minimum distances to the two singularities be $a,b>0$, and put $U_a=\log(1+4/a)$, $U_b=\log(1+4/b)$. The product's second derivative has absolute value at most

$$
\mathcal B=(a^{-2}+1/8)U_b+\frac2{ab}+U_a(b^{-2}+1/8).
$$

The midpoint integration error is therefore at most $\ell^3\mathcal B/24$. The bound $H(x)\le\log(1+4/x)$ follows from $e^{x/2}-1\ge x/2$. Rational enclosures for exponential Taylor remainders and the logarithm's inverse-hyperbolic-tangent series bound every midpoint value, error, and singular integral. Shrinking the singular neighborhoods first, then subdividing the remaining compact intervals and increasing evaluation precision, produces any prescribed positive rational width for each integral.

**A Reproducible Length-Ten Example.** Take $N=256$ and $\Delta=5/128$. Using $J=2048$ for the primitive, the rational program encloses all $256$ Toeplitz coefficients of $C$, each to width less than $10^{-28}$, and separately regenerates the signed arithmetic terms. For the boundary Gram entries, take $\varepsilon=2^{-20}$. Each displayed integral has an internal acceptance width below $10^{-5}$; slightly wider rational endpoints are shown here.

| Boundary indices $(m,n)$ | Strict interval for $\mathsf K_{mn}$ |
| --- | --- |
| $(0,0)$ | $(8.41420,\ 8.41423)$ |
| $(0,1)$ | $(6.49947,\ 6.49950)$ |
| $(0,128)$ | $(-1.59155,\ -1.59153)$ |
| $(128,128)$ | $(16.77476,\ 16.77478)$ |

Entrywise integration accuracy is not residual-matrix accuracy. If only the entries of $\mathsf K$ have absolute errors at most $\eta$, then

$$
\|\Gamma_N^*(\widehat{\mathsf K}-\mathsf K)\Gamma_N\|
\le\frac{4(N+1)}{\Delta}\eta
=\frac{131584}{5}\eta\qquad(N=256,\ R=10).
$$

This follows from $\|\nabla_N\|\le2$ and the matrix row-sum bound. Thus entrywise errors of $10^{-5}$ give only an operator error bound of $0.263168$ for this term; errors in $T$, $A$, and $M_\infty$ require separate budgets. The orthogonal-moment enclosure above controls the full $E_\infty$, while the positive complement bound established at $N=524288$ has not been transferred to $N=256$. These integrals supply verifiable finite inputs; they do not establish nonnegativity of the complete length-ten Schur matrix. [Complete rational program, intervals, and error derivation](https://github.com/the-omega-institute/trureturing-books/issues/4044)

## Affine Inverse Bounds and Unresolved Residuals

Can retaining residual energy repair the loss from a scalar complement bound? This manual derivation (`ARGUED`) tests a specific improvement and includes the error between fine-cell calculations and the continuous operator. Fix $L=L_{2048}=sI+W$, where $W=V-\sum_{j=0}^{2047}K_{j+1/2}$. Let $P_N$ project onto cell constants in $(0,9)$ on $N=4096$ equal cells, and set $Q_N=I-P_N$. This differs from the seven-packet projection $P$. Define the blocks on their respective subspaces by

$$
\begin{aligned}
M_N&=P_NLP_N,&B_N&=Q_NWP_N,\\
D_N&=Q_NLQ_N,&E_N&=B_N^*B_N,\qquad G_N=B_N^*D_NB_N.
\end{aligned}
$$

The [rational weighted Schur bound and cellwise mean-zero estimate](https://github.com/the-omega-institute/trureturing-books/issues/3857) give $\|V\|<31/2$, $428/25<s<35/2$, and $\|Q_N\sum_jK_{j+1/2}Q_N\|<28/25$. The last bound follows from the Robin Green operator's variational formula and the cellwise Poincare inequality: for cell width $\Delta=9/N$,

$$
\|Q_NK_\alpha Q_N\|\le
 \frac{2\alpha}{\alpha^2+(\pi/\Delta)^2}.
$$

For $Q_Nf=f$, replace $\langle f,g\rangle$ in the variational formula by $\langle f,Q_Ng\rangle$, then apply $\|Q_Ng\|\le(\Delta/\pi)\|g'\|$; the Robin boundary terms are nonnegative. Taking the supremum gives the bound without assuming a uniform frequency cutoff. Since $K_\alpha\succeq0$, it follows that $I/2\preceq D_N\preceq33I$. The scalar identity

$$
\frac{67-2t}{33}-\frac1t
 =\frac{2(t-1/2)(33-t)}{33t}\ge0
 \qquad(1/2\le t\le33)
$$

gives $D_N^{-1}\preceq(67I-2D_N)/33$ by spectral calculus. Consequently, the following nonnegativity condition suffices for $L\succeq0$:

$$
H_{\rm aff}=M_N-\frac{67}{33}E_N+\frac2{33}G_N\succeq0.
$$

This retains more residual energy than $D_N^{-1}\preceq2I$, but the sufficient condition still fails. The [integer witness and complete rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3857) give a nonzero real cell-constant function $p\in\operatorname{ran}P_N$ satisfying

$$
12<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,
\qquad
\frac{\langle p,H_{\rm aff}p\rangle}{\|p\|_2^2}<-\frac35.
$$

The essential step controls the continuous residual rather than identifying one fine-cell compression with the exact $E_N,G_N$. Let $R$ project onto constants after subdividing each coarse cell into $32$ cells, set $T=I-R$, and write

$$
\begin{aligned}
b&=B_Np=z+e,&z&=(R-P_N)Wp,&e&=TWp,\\
h_R(p)&=\langle p,Lp\rangle-\frac{67}{33}\|z\|_2^2
                         +\frac2{33}\langle z,Lz\rangle.
\end{aligned}
$$

The vectors $z,e$ are orthogonal and both belong to $\operatorname{ran}Q_N$. Expanding and completing a square using $D_N\preceq33I$ gives

$$
\begin{aligned}
\langle p,H_{\rm aff}p\rangle-h_R(p)
 &\le\frac{-\|e\|_2^2+4\operatorname{Re}\langle e,TWz\rangle}{33}\\
 &\le\frac4{33}\|TWz\|_2^2.
\end{aligned}
$$

On $131072$ fine cells, the certificate encloses the complete signed Toeplitz kernel by rational intervals with denominator $10^{35}$; its operator error is below $10^{-20}$. Write $z_0$ for the residual obtained from the rational kernel, so that $\|z-z_0\|_2<10^{-20}\|p\|_2$. The following bounds include kernel and scalar rounding errors:

$$
\begin{aligned}
\frac{h_R(p)}{\|p\|_2^2}&<-2,\\
\frac{\|TVz_0\|_2^2}{\|p\|_2^2}&<\frac{67}{10},&
\frac{\|T\sum_jK_{j+1/2}z_0\|_2^2}{\|p\|_2^2}&<\frac{51}{100},\\
\|W\|&<100,&\frac{\|TWz\|_2}{\|p\|_2}&<\frac{10}{3}.
\end{aligned}
$$

These are not numerical quadrature results. In the normalized cell-indicator basis, for fine-cell width $h$, the exponential kernel has diagonal entry $2/\alpha-2(1-e^{-\alpha h})/(\alpha^2h)$ and, at distance $d\ge1$, entry $(1-e^{-\alpha h})^2e^{-\alpha h(d-1)}/(\alpha^2h)$. An arithmetic shift $r/h=k+t$ occupies exactly the two diagonals at distances $k,k+1$, with weights $1-t,t$. All $133$ terms and the primitive corrections at $25,625$ retain their signs. Since $23^4>e^9$, there is no active inertia term to subtract separately.

The arithmetic fluctuation within cells also admits exact integration. Write the zero-extended cell values as $u_i$ and set $d_i=u_i-u_{i-1}$. For translations $S_au(x)=u(x-a)$, write $a/h=k+t$ and $b/h=\ell+v$. The whole-line cell projection $R_{\mathbb R}$ then satisfies

$$
\langle(I-R_{\mathbb R})S_au,(I-R_{\mathbb R})S_bu\rangle
 =h\bigl(\min(t,v)-tv\bigr)\sum_i\overline{d_{i-k}}d_{i-\ell}.
$$

This is the covariance of two step functions after subtracting their cell averages. The complete signed quadratic sum gives the whole-line error; restricting to $(0,9)$ can only decrease its norm. For the Gamma part, the positive operator $K=\sum_jK_{j+1/2}$ satisfies $K^2\preceq\|K\|K$. Combining this with the fine-cell mean-zero bound gives $\|TKz_0\|^2\le\|K\|\|TKT\|\|z_0\|^2$. The certificate uses rational series remainders and integer convolution; floating eigenvalues play no role in acceptance.

Finally, the triangle inequality gives the residual norm bound, since $\sqrt{67/10}<259/100$, $\sqrt{51/100}<72/100$, and $\|W(z-z_0)\|/\|p\|<10^{-18}$. Thus the continuous affine value is strictly below $-2+400/297<-3/5$. This excludes the sufficient criterion obtained from that affine inverse bound. The witness $p$ itself still has positive $L$ energy; the exact Schur remainder $M_N-B_N^*D_N^{-1}B_N$ and positivity of the complete Weil form remain unresolved.

## Quadratic Inverse Bounds and Continuous Projection Errors

A scalar inverse bound discards the residual's direction; retaining its first and second energy moments systematically tightens the sufficient condition. The following remains a manual derivation (ARGUED). Identify the cell coefficient space isometrically with $\operatorname{ran}P_N$, and abbreviate $B=B_N$, $D=D_N$. The rational certificate above also gives $s<35/2$. Since the Gamma operator is nonnegative, $I/2\preceq D\preceq33I$. For $m\ge0$, define

$$
\begin{aligned}
A_m(D)&=\frac1{33}\sum_{k=0}^{m-1}(I-D/33)^k
                     +2(I-D/33)^m,\\
A_m(t)-t^{-1}&=(2-t^{-1})(1-t/33)^m\ge0
                    \qquad(1/2\le t\le33).
\end{aligned}
$$

The empty sum is zero. Spectral calculus gives $A_0(D)=2I$ and monotone decrease of $A_m(D)$ to $D^{-1}$, with uniform error at most $2(65/66)^m$. In particular,

$$
\begin{aligned}
A_2(D)&=\frac{68}{33}I-\frac{133}{1089}D+\frac2{1089}D^2,\\
H_2&=M-\frac{68}{33}B^*B
       +\frac{133}{1089}B^*DB-\frac2{1089}B^*D^2B.
\end{aligned}
$$

Thus $H_2\succeq0$ suffices for $L\succeq0$. Here $B^*D^2B=(DB)^*(DB)$ is the true continuous operator moment; the square of a fine-cell compression cannot simply replace it. The quadratic inverse bound also has a sharp worst-case error:

$$
0\le A_2(t)-t^{-1}\le\frac{500}{363},\qquad
\frac{500}{363}-(A_2(t)-t^{-1})
 =\frac{(t-3)^2(121-2t)}{1089t}.
$$

Equality in the upper bound holds at $t=3$. Increasing the order tightens the inverse bound, but second order alone does not guarantee the whole Schur condition.

The continuous error can be retained explicitly. Subdivide each coarse cell into $32$ cells and let $R$ project onto fine-cell constants, $T=I-R$, and $\Pi=R-P_N$. For $p\in\operatorname{ran}P_N$, write

$$
\begin{aligned}
Bp&=z+e,&z&=\Pi Wp,&e&=TWp,\\
D_R&=\Pi D\Pi,&C&=TD\Pi,&D_T&=TDT,\\
h_{2,R}(p)&=\langle p,Lp\rangle-\frac{68}{33}\|z\|_2^2
 +\frac{133}{1089}\langle z,D_Rz\rangle
 -\frac2{1089}\|D_Rz\|_2^2.
\end{aligned}
$$

Here $Cz=TWz$, while $\|Dz\|_2^2=\|D_Rz\|_2^2+\|Cz\|_2^2$. Centering $D$ at $67I/4$ gives $\|C\|\le65/4$. Put $\beta=133/1089$, $\gamma=2/1089$. Then

$$
\begin{aligned}
TA_2(D)z&=-\beta Cz+\gamma(CD_Rz+D_TCz),\\
\|TA_2(D)z\|_2
 &\le(\beta+33\gamma)\|Cz\|_2
                  +\frac{65\gamma}{4}\|D_Rz\|_2.
\end{aligned}
$$

The polynomial $A_2(t)$ decreases on this spectral interval, with endpoint values $2$ and $1/33$. Expand $\langle z+e,A_2(D)(z+e)\rangle$ and bound the pure $e$ term using $A_2(D)\preceq2I$. This gives

$$
\begin{aligned}
\langle p,H_2p\rangle\ge h_{2,R}(p)
 &-\gamma\|Cz\|_2^2-2\|e\|_2^2\\
 &-2\|e\|_2\left((\beta+33\gamma)\|Cz\|_2
                  +\frac{65\gamma}{4}\|D_Rz\|_2\right).
\end{aligned}
$$

This retains both the second moment omitted by compression and the cross-block action in the error. The [integer input and complete rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3857) supply a nonzero real cell-constant function $p$, checking strictly on $131072$ fine cells that

$$
\begin{aligned}
12&<\frac{\langle p,Lp\rangle}{\|p\|_2^2}<13,&
\frac{h_{2,R}(p)}{\|p\|_2^2}&>\frac{107}{25},\\
\frac{\|e\|_2}{\|p\|_2}&<\frac35,&
\frac{\|Cz\|_2}{\|p\|_2}&<3,&
\frac{\|D_Rz\|_2}{\|p\|_2}&<60.
\end{aligned}
$$

The certificate retains all $133$ signed arithmetic terms and the primitive corrections at $25,625$. Exact integer convolution and rational Taylor remainders enclose the fine-cell kernel, with operator rounding error below $10^{-20}$. Let $z_0$ be the residual obtained from the rational kernel; then $\|z-z_0\|_2<10^{-20}\|p\|_2$, and the certificate checks $\|z_0\|_2<(15/4)\|p\|_2$. For zero-extended cell values $u_i$, put $d_i=u_i-u_{i-1}$ and write translations as $S_au(x)=u(x-a)$. The within-cell error pairing of translations $a/h=k+t$, $b/h=\ell+v$ equals $h(\min(t,v)-tv)\sum_i\overline{d_{i-k}}d_{i-\ell}$. This follows by directly integrating two step functions after subtracting their means. Summing with every sign retained gives the whole-line arithmetic error; restriction to $(0,9)$ yields

$$
\frac{\|TVp\|_2^2}{\|p\|_2^2}<\frac3{10},\qquad
\frac{\|TVz_0\|_2^2}{\|p\|_2^2}<\frac{67}{10}.
$$

For the Gamma part, a derivative estimate is more direct than separate squared bounds. Extend $K=\sum_{j=0}^{2047}K_{j+1/2}$ to whole-line convolution. Each derivative multiplier has absolute value $2\alpha|t|/(\alpha^2+t^2)\le1$. Plancherel and the fine-cell Poincare inequality therefore give

$$
\|TKf\|_2\le\frac{2048h}{\pi}\|f\|_2,\qquad
h=\frac9{131072},\qquad \frac{2048h}{\pi}<\frac9{200}.
$$

This applies to every $L^2$ input without a within-cell frequency cutoff. Combining $\sqrt{3/10}<11/20$, $\sqrt{67/10}<259/100$, and $\|W\|<100$ gives the displayed continuous residual bounds. Finally,

$$
\frac{\langle p,H_2p\rangle}{\|p\|_2^2}
 >\frac{107}{25}-\frac{18}{1089}
 -\frac65\left(\frac{597}{1089}+\frac{1950}{1089}\right)
 -\frac{18}{25}>\frac7{10}.
$$

This is a continuous certificate for one specified direction: rational arithmetic checks the constants, while the projection and spectral-calculus steps are the manual proof above. It proves neither $H_2\succeq0$ nor complete Weil positivity on the whole length-nine test class or arbitrary supports. Passing from positive numerical eigenvalues of a fine-cell compression to the whole continuous Schur condition still requires uniform error control over all coarse-cell directions.

### Uniform Projection Errors from Reconstruction Gram Forms

Positivity in a specified direction does not certify the whole coarse-cell space. The following remains a manual derivation (`ARGUED`): first construct an error matrix for any finite candidate space, then check it on two exact rational directions. Keep $N=4096$, the $32$-fold subdivision of each coarse cell, and the operators $R,T,\Pi,D_R,C,D_T$ above. For any linear map $U:\mathbb C^d\to\operatorname{ran}P_N$, define

$$
\begin{aligned}
Z&=\Pi WU,&E_R&=Z^*Z,\\
c_*&=\frac{67}{4},&Y_R&=Z^*(D_R-c_*I)^2Z,\\
x^*\mathcal H_Rx&=h_{2,R}(Ux),&
x^*\mathcal Nx&=\|Ux\|_2^2.
\end{aligned}
$$

Here $Y_R$ retains the residual energy's variation about the spectral midpoint; a largest eigenvalue of $D_R^2$ alone cannot replace it. For $p=Ux$, let $q_p$ take the cell value of $p$ at each coarse-cell midpoint, vanish at $0,9$, interpolate linearly between consecutive nodes, and extend by zero. Write $x^*Yx=\|q_p'\|_2^2$. Integrating over each half-cell gives the exact identity

$$
\|p-q_p\|_2^2=\frac{\Delta^2}{12}\|q_p'\|_2^2,
\qquad \Delta=\frac9{4096}.
$$

Put $k_0=2\sum_{j<2048}(j+1/2)^{-1}$. Whole-line convolution satisfies $\|K\|\le k_0$ and $\|K'\|\le2048$, while the zero extension of $q_p$ belongs to $H^1(\mathbb R)$. Thus, for fine-cell width $h=9/131072$,

$$
\begin{aligned}
\|(Kp)'\|_2
 &\le k_0\|q_p'\|_2+2048\|p-q_p\|_2,\\
\|TKp\|_2
 &\le\frac h\pi\left(k_0+\frac{2048\Delta}{3}\right)
          \|q_p'\|_2
 \le\frac1{2000}\|q_p'\|_2.
\end{aligned}
$$

The final bound uses $\sqrt{12}>3$ and a rational lower enclosure of $\pi$. It controls Gamma error through the candidate's reconstructed derivative, without treating a step function as an $H^1$ function. Let $\mathcal A$ be the whole-line arithmetic projection-error Gram matrix, defined by $x^*\mathcal Ax=\|(I-R_{\mathbb R})V_{\mathbb R}Ux\|_2^2$. The step-covariance formula above gives its entries exactly, retaining all arithmetic signs. Restriction to $(0,9)$ and the squared triangle inequality yield

$$
\|TWUx\|_2^2\le x^*\mathcal Ex,
\qquad \mathcal E=2\mathcal A+\frac{Y}{2000000}.
$$

Centering the spectrum also reduces the cross-block loss. Set $r_*=65/4$ and $\rho=311/20$. The bounds $\|V\|<31/2$ and $2048h/\pi<9/200$ give $\|Cz\|\le\rho\|z\|$. Centering $D$ gives $\|C\|\le r_*$ and $\|D_T-c_*I\|\le r_*$. Since $\beta-2\gamma c_*=2/33$,

$$
\begin{aligned}
TA_2(D)z
 &=\gamma C(D_R-c_*I)z
   +\gamma(D_T-c_*I)Cz-\frac2{33}Cz,\\
\|TA_2(D)z\|_2
 &\le a_*\rho\|z\|_2+b_*\|(D_R-c_*I)z\|_2,\\
a_*&=\frac{197}{2178},\qquad b_*=\frac{65}{2178}.
\end{aligned}
$$

Insert this into the continuous quadratic-error expansion and apply Young's inequality with parameters $12,1/2$ to the two cross terms. Since $A_2(D)\preceq2I$, the following holds simultaneously for all complex coefficients $x$:

$$
\begin{aligned}
\mathcal R&=\frac{29}{2}\mathcal E
 +\left(\gamma\rho^2+\frac{a_*^2\rho^2}{12}\right)E_R
 +2b_*^2Y_R,\\
\langle Ux,H_2Ux\rangle
 &\ge x^*(\mathcal H_R-\mathcal R)x.
\end{aligned}
$$

This is a matrix comparison, not a conclusion from sampled directions. The omitted true second moment corresponding to $\gamma\|Cz\|^2$ remains in $\mathcal R$. On any candidate space, certifying $\mathcal H_R-\mathcal R\succeq\eta\mathcal N$ transfers the same $\eta$ to continuous $H_2$.

The [integer inputs, complete generator and rational results](https://github.com/the-omega-institute/trureturing-books/issues/3857#issuecomment-7261644693) give two integer arrays $X_{\pm,k}$. In the coarse orthonormal basis above, take $p_\pm=10^{-8}\sum_kX_{\pm,k}e_k$, with $X_{+,4095-k}=X_{+,k}$ and $X_{-,4095-k}=-X_{-,k}$, and put $Ux=x_+p_++x_-p_-$. Reflection $f(u)\mapsto f(9-u)$ commutes with every operator and reconstruction map used here. Opposite parities make the off-diagonal entries of $\mathcal N,\mathcal H_R,\mathcal A,Y,E_R,Y_R$ exactly zero. The following rational diagonal comparisons therefore control all complex linear combinations:

$$
\begin{aligned}
\mathcal H_R-\mathcal R-10^{-8}I
 &\succ\operatorname{diag}\left(
   \frac{\|p_+\|_2^2}{100000},
   \frac{9\|p_-\|_2^2}{10000}\right),\\
\|B_NUx\|_2^2&<\frac1{10000}\|Ux\|_2^2\qquad(x\ne0).
\end{aligned}
$$

Here $10^{-8}I$ absorbs every kernel and scalar enclosure error; the kernel operator error is below $10^{-20}$. The generator recomputes all $2048$ Gamma kernels and all $133$ signed arithmetic terms, retaining the primitive corrections at $25,625$. The integer vectors are candidate inputs only: acceptance uses exact integer convolution and rational intervals, with no numerical eigenvalues or quadrature. The continuous projection argument remains a manual proof, not a Lean verification.

This certificate also controls an infinite-dimensional test class. Suppose $P_Nf=p\in\operatorname{span}_{\mathbb C}\{p_+,p_-\}$, and write $f=p+h_0$ with $Q_Nh_0=h_0$. Exact square completion and $D_N^{-1}\preceq2I$ give

$$
\begin{aligned}
\langle f,Lf\rangle
 &\ge\frac{\|p\|_2^2}{100000}
   +\frac12\|h_0+D_N^{-1}B_Np\|_2^2,\\
\|D_N^{-1}B_Np\|_2&\le\frac1{50}\|p\|_2,\\
\|f\|_2^2&\le\frac{1251}{1250}\|p\|_2^2
   +2\|h_0+D_N^{-1}B_Np\|_2^2,\\
\langle f,Lf\rangle&\ge\frac1{100080}\|f\|_2^2.
\end{aligned}
$$

For compactly supported smooth $f$ satisfying the same coarse-average condition, adding back the whole positive Gamma tail preserves this lower bound for the complete CM Weil form. This condition restricts coarse averages to the specified two-dimensional space; this certificate alone does not cover the remaining $4094$ coarse directions. The following comparison controls them together, including all coupling. Arbitrary support, general Hecke, Dedekind or Artin GRH, zero simplicity and an independent human proof still require their own arguments.

### A Certificate for the Entire Coarse Cell Space {#sec-ou-appb-cm-full-cell}

The two-direction error bound remains valid on the whole coarse space, but its sufficient lower matrix fails to be positive there. For alternating coarse coefficients $X_k=(-1)^k$, the same signed covariance formula gives a quotient below $-9/20$ for that sufficient lower matrix. This excludes the error comparison, while leaving the Weil form itself untouched. A full-space comparison must cap the reconstruction loss and retain the arithmetic covariance of the actual residual. The following is a manual derivation (`ARGUED`) with a computational certificate; it assumes neither RH nor CM zero localization.

Take $U=I$ on the entire $4096$-dimensional coarse space, and retain $R,T,\Pi,D_R,C$ and $Z=\Pi WP_N$ above. Write $\mathcal A_P$ for the whole-line arithmetic projection-error Gram matrix on coarse inputs and $\mathcal A_F$ for the corresponding matrix on all fine inputs. Both use the signed shift-covariance formula, including translations outside $(0,9)$ after zero extension. Set

$$
g=\frac1{2000},\qquad k=\frac9{200},\qquad
\mathcal G=2k^2g^2Y(k^2I+g^2Y)^{-1}.
$$

For $F=TK|_{\operatorname{ran}P_N}$, the two Gamma estimates above give $F^*F\preceq g^2Y$ and $F^*F\preceq k^2I$. Split $p=u+v$ and use the squared triangle inequality:

$$
\begin{aligned}
\|Fp\|_2^2
 &\le2g^2\langle u,Yu\rangle+2k^2\|v\|_2^2,\\
\min_{u+v=p}\left(2g^2\langle u,Yu\rangle+2k^2\|v\|_2^2\right)
 &=\langle p,\mathcal Gp\rangle.
\end{aligned}
$$

The minimizer is $u=k^2(k^2I+g^2Y)^{-1}p$. This proves a simultaneous Gram bound, with $\mathcal G\preceq2g^2Y$ and $\mathcal G\preceq2k^2I$. Define

$$
\begin{aligned}
\mathcal E_{\rm new}&=2\mathcal A_P+2\mathcal G,\\
\mathcal C_{\rm new}&=2Z^*\mathcal A_FZ+2k^2Z^*Z,\\
K_{\rm new}&=\mathcal H_R-3\mathcal E_{\rm new}
 -(\gamma+2a_*^2)\mathcal C_{\rm new}-2b_*^2Y_R.
\end{aligned}
$$

The squared triangle inequality gives $\|TWp\|_2^2\le\langle p,\mathcal E_{\rm new}p\rangle$ and $\|CZp\|_2^2\le\langle p,\mathcal C_{\rm new}p\rangle$. In particular, the second bound uses the signed arithmetic covariance of $Zp$ itself. In the exact quadratic-error expansion, apply Young's inequality to the two cross terms with parameters $1/2,1/2$. The coefficient on $\|TWp\|^2$ becomes $2+1/2+1/2=3$, and the omitted second moment remains in $\mathcal C_{\rm new}$. Thus

$$
H_2\succeq K_{\rm new}.
$$

**Finite acceptance.** The [complete generators, rounding bounds and terminal certificate](https://github.com/the-omega-institute/trureturing-books/issues/3857#issuecomment-7262420935) certify

$$
K_{\rm new}\succeq\frac1{50000}I
$$

on both full reflection spaces, each of dimension $2048$. Every column is included; the coupling between low directions and their complements is retained. The exact rational kernel enclosure is regenerated for all $2048$ Gamma terms and all $133$ signed arithmetic terms, including the primitive corrections at $25,625$. The inactive inertia term at $23$ is not subtracted. No numerical eigenvalue or quadrature is an acceptance input.

Here is the finite verification argument. The binary64 computations use explicit rational forward-error allowances under IEEE round-to-nearest arithmetic. A radix-two transform with rationally enclosed unit roots supplies the convolution bounds; a separate scalar allowance covers the inherited Euler-constant enclosure. The inverse in $\mathcal G$ is checked by its residual against the rational tridiagonal matrix $T_0=k^2I+g^2Y$. Since $T_0$ has nonpositive off-diagonal entries and row sums at least $k^2$, $\|T_0^{-1}\|_\infty\le k^{-2}$ bounds the inverse error.

For each parity, let $A$ approximate the restriction of $K_{\rm new}-I/50000$, with operator error at most $e$. A candidate triangular factor $L_0$ and candidate inverse $Q_0$ are accepted only after bounding

$$
\begin{aligned}
\|A-L_0L_0^*\|_2&\le\varepsilon,\\
\|I-L_0Q_0\|_2&\le\delta<1,\\
\|Q_0\|_F^2&\le M_0,\\
\frac{(1-\delta)^2}{M_0}-\varepsilon-e&>0.
\end{aligned}
$$

Both blocks satisfy the following short rational bounds:

$$
\frac{(1-\delta)^2}{M_0}>\frac3{10^6},\qquad
\varepsilon<\frac6{10^{10}},\qquad e<\frac{19}{10^7}.
$$

Indeed, $L_0^{-1}=Q_0(I-(I-L_0Q_0))^{-1}$, so $L_0L_0^*\succeq(1-\delta)^2I/M_0$. The last strict rational comparison proves positivity of the target matrix. The certificate checks matrix residuals and the complete rounding budget; a successful Cholesky call alone would not establish it. This remains a computational certificate with a manual continuous proof, without a Lean verification claim.

**Restoring the whole smooth test class at fixed support.** For arbitrary $f=p+h_0$ with $p=P_Nf$, exact Schur square completion now gives

$$
\begin{aligned}
\langle f,Lf\rangle&\ge E,\\
E&=\frac{\|p\|_2^2}{50000}+\frac12\|u\|_2^2,\\
u&=h_0+D_N^{-1}B_Np,\\
\|B_N\|&<\frac{31}2+\frac{2048\Delta}{\pi}<\frac{847}{50},\\
\|D_N^{-1}B_N\|&<\frac{847}{25}=:b_0,\\
\|f\|_2^2&\le\|p\|_2^2+(b_0\|p\|_2+\|u\|_2)^2\\
 &\le\bigl[50000(1+b_0^2)+2\bigr]E=57442722E.
\end{aligned}
$$

For the global coupling bound, coarse-cell Poincare and $\|K'\|\le2048$ give $\|Q_NK\|\le2048\Delta/\pi$; combine this with $\|V\|<31/2$, $\pi>25/8$ and $D_N^{-1}\preceq2I$. The last inequality is weighted Cauchy--Schwarz. The stronger constant $1/100080$ above still applies to its specified two-direction class. Adding back the whole positive Gamma tail and translating the interval therefore gives

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&\ge\frac1{57442722}\|f\|_2^2,\\
f&\in C_c^\infty(\mathbb R;\mathbb C),\qquad
\operatorname{supp}f\subset[a,a+9].
\end{aligned}
$$

This certifies fixed-support coercivity for these four CM twists. Arbitrary support still requires further estimates, so the Weil separation criterion has not established their zero localization. General Hecke, Dedekind and Artin GRH, zero simplicity, and an independent human proof remain separate frontiers beyond the certified Dirichlet GRH discussed in Chapter 3.
