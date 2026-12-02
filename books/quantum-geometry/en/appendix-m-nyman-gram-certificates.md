# M.5 Nyman projection balancing and rational certificates {#sec-appm-nyman-gram-certificates}

This section expands the complete projection, rate, and finite-certificate argument of [@rem-appm-nyman-balanced-rank-one]. Retain its real Hilbert space, tail vector $t$, projections $P_N$, and quantities $u_N,\alpha_N,\mu_N$. The manual projection, rate, and rational-certificate arguments require neither RH nor simplicity of the zeros. The complete jump-energy results state their own hypotheses below.

This correction acts on the actual function space, independently of uniqueness of coefficient representations. It is also computable from the Gram matrix already introduced. Let $a_N=(1,1/2,\ldots,1/N)^{\top}$, $c_N=(\langle\rho_k,\chi\rangle)_{k\le N}$, and let $G_N^+$ be the Moore–Penrose inverse of the actual real Gram matrix. The projection formula in item 3 of [@prop-ch34-nyman-beurling-frozen-facts] gives $P_N=T_NG_N^+T_N^*$ for the finite synthesis operator $T_Nz=\sum_kz_k\rho_k$. Consequently

$$
\begin{aligned}
\alpha_N&=a_N^{\top}G_N^+a_N,&
\mu_N&=a_N^{\top}G_N^+c_N,\\
\widetilde d_N^2
 &=1-c_N^{\top}G_N^+c_N
   +\frac{|a_N^{\top}G_N^+c_N|^2}{a_N^{\top}G_N^+a_N},\\
z_N^{\mathrm{bal}}
 &=G_N^+c_N-\frac{a_N^{\top}G_N^+c_N}{a_N^{\top}G_N^+a_N}G_N^+a_N,\\
a_N^{\top}z_N^{\mathrm{bal}}&=0,&
T_Nz_N^{\mathrm{bal}}&=P_{W_N}\chi.
\end{aligned}
$$

Here $T_N^*t=a_N$ and $T_N^*\chi=c_N$; substituting into $\alpha_N=\langle t,P_Nt\rangle$ and $\mu_N=\langle t,P_N\chi\rangle$ gives the first two identities. No Gram invertibility is required; when available, $G_N^{-1}$ may replace $G_N^+$. This is a manual consequence of the frozen unconstrained projection formula.

**Why optimal balancing preserves a sharp rate.** Orthogonal decomposition first gives

$$
\begin{aligned}
\langle\chi-p_N,t-u_N\rangle&=-\mu_N,&
\|t-u_N\|_2^2&=1-\alpha_N,\\
|\mu_N|^2&\le d_N^2(1-\alpha_N),&
d_N^2\le\widetilde d_N^2&\le\frac{d_N^2}{\alpha_N}\le2d_N^2.
\end{aligned}
$$

Expand the inner product using $\chi\perp t$ and the two projection identities, then apply Cauchy–Schwarz. Thus balancing preserves convergence of the distances to zero. For $N_j\ge2$ with $N_j\to\infty$, the exact increment and denominator bounds further give

$$
\begin{aligned}
(\widetilde d_{N_j}^2-d_{N_j}^2)\log N_j\longrightarrow0
\quad\Longleftrightarrow\quad
\sqrt{\log N_j}\,|a_{N_j}^{\top}G_{N_j}^+c_{N_j}|\longrightarrow0.
\end{aligned}
$$

This condition suffices for the two scaled squared distances to have the same $\liminf$, including an infinite value. The equivalence concerns a vanishing difference along the same sequence; equality of lower limits alone is not claimed to require it. The key point is that preserving a finite sharp lower limit with optimal projections does not require this moment estimate as a separate analytic hypothesis.

Indeed, let $\mathcal V=\overline{\bigcup_NV_N}$. Nestedness gives $\alpha_N\uparrow\alpha_\infty\in[1/2,1]$ and $\|u_m-u_n\|_2^2=\alpha_m-\alpha_n$ for $m\ge n$. Hence $u_N$ converges in $H$ to some $u_\infty\in\mathcal V$; the vector $t-u_\infty$ is perpendicular to every $V_N$, so $u_\infty=P_{\mathcal V}t$ and $\|u_\infty-u_N\|_2^2=\alpha_\infty-\alpha_N$.

If $d_N\to0$, then $p_N\to\chi$, so $\chi\in\mathcal V$ and $\langle\chi,u_\infty\rangle=\langle\chi,t\rangle=0$. Since $u_\infty-u_N\perp V_N$, we obtain

$$
\begin{aligned}
\mu_N&=-\langle\chi-p_N,u_\infty-u_N\rangle,\\
|\mu_N|^2&\le d_N^2(\alpha_\infty-\alpha_N),\\
d_N^2\le\widetilde d_N^2
 &\le\frac{\alpha_\infty}{\alpha_N}d_N^2,
\qquad \frac{\alpha_\infty}{\alpha_N}\longrightarrow1.
\end{aligned}
$$

No assumption $\alpha_\infty=1$ is needed. Thus, when the optimal distance tends to zero, the zero-tail constraint preserves its leading asymptotic term. For any $N_j\ge2$ with $N_j\to\infty$, we in fact have the unconditional extended-real identity

$$
\liminf_j\widetilde d_{N_j}^2\log N_j
=\liminf_jd_{N_j}^2\log N_j.
$$

If the right side is infinite, use $\widetilde d_N\ge d_N$. If it is finite, first take a subsequence realizing that finite lower limit. Then $d_{N_j}\to0$, and monotonicity of $d_N$ forces $d_N\to0$ along the full sequence. The asymptotic factor above now bounds the two lower limits by the same value. This argument is independent of the frozen theorem [@conj-riemann-hypothesis].

**Balancing a given trial in a smaller space (Manual derivation).** The correction needs neither $p_N=P_N\chi$ nor all $N$ directions. For $1\le K\le N$ and $v=\sum_{k\le N}c_k\rho_k\in V_N$, define

$$
\begin{aligned}
S(v)&=\langle v,t\rangle=\sum_{k\le N}\frac{c_k}{k},&
B_{N,K}v&=v-\frac{S(v)}{\alpha_K}u_K,\\
R(v)&=\|\chi-v\|_2^2.
\end{aligned}
$$

Since $\langle u_K,t\rangle=\alpha_K\ge1/2$, we have $B_{N,K}v\in W_N$. For $K=N$, write $B_N=B_{N,N}$; this is the orthogonal projection from $V_N$ onto $W_N$, and the exact identity remains

$$
R(B_Nv)=R(v)
 -\frac{|\mu_N-S(v)|^2}{\alpha_N}
 +\frac{|\mu_N|^2}{\alpha_N}.
$$

For general $K$, the projection is oblique. Put $e=\chi-v$, $z=e-\langle e,u_K\rangle u_K/\alpha_K$, and initially $w_K=t-u_K$. Since $z,w_K\perp u_K$ and $\langle e,t\rangle=-S(v)$,

$$
\begin{aligned}
\chi-B_{N,K}v&=z-\frac{\langle z,w_K\rangle}{\alpha_K}u_K,\\
R(B_{N,K}v)&=\|z\|_2^2+\frac{|\langle z,w_K\rangle|^2}{\alpha_K}
 \le\left(1+\frac{\|w_K\|_2^2}{\alpha_K}\right)R(v).
\end{aligned}
$$

As $\|w_K\|_2^2=1-\alpha_K$, this always gives $R(B_{N,K}v)\le R(v)/\alpha_K\le2R(v)$. If $\chi\in\mathcal V$, then $e\in\mathcal V$, so pairing with $t$ can be replaced by pairing with $u_\infty=P_{\mathcal V}t$. Take $w_K=u_\infty-u_K$ instead; the same proof yields the stronger bound

$$
R(B_{N,K}v)\le\frac{\alpha_\infty}{\alpha_K}R(v),
\qquad \frac{\alpha_\infty}{\alpha_K}\longrightarrow1\quad(K\to\infty).
$$

Let $N_j\ge2$, $v_j\in V_{N_j}$, $1\le K_j\le N_j$, and $K_j\to\infty$. If $L=\liminf_jR(v_j)\log N_j<\infty$, then $v_j\to\chi$ along a subsequence realizing that lower limit, hence $\chi\in\mathcal V$, independently of the frozen theorem [@conj-riemann-hypothesis]. Thus $\liminf_jR(B_{N_j,K_j}v_j)\log N_j\le L$. Neither monotonicity of $K_j$ nor comparability of $\log K_j$ and $\log N_j$ is required; for example, $K_j=\max\{1,\lfloor\log\log N_j\rfloor\}$ suffices. This preserves attainable upper bounds, rather than an identity of arbitrary trial lower limits: $B_{N,K}(v+a u_K)=B_{N,K}v$. If the original upper bound attains $C_{\mathrm{Li}}$, the Burnol lower bound below separately pins the balanced sequence's scaled-error lower limit to that constant; the original sharp upper bound remains a hypothesis.

**Approximate directions and exact rational balancing.** The smaller-space direction $u_K=P_Kt$ can also be approximated by $\widehat u_K\in V_K$. Suppose $0\le\varepsilon_K<\sqrt{\alpha_K}$ and $\|\widehat u_K-u_K\|_2\le\varepsilon_K$, and define

$$
\begin{aligned}
\gamma_K&=\langle\widehat u_K,t\rangle,&
D_K&=\alpha_K-\sqrt{\alpha_K}\varepsilon_K>0,\\
\widehat B_{N,K}v&=v-\frac{S(v)}{\gamma_K}\widehat u_K.
\end{aligned}
$$

Pairing with $t$ inside $V_K$ equals pairing with $u_K$, so $|\gamma_K-\alpha_K|\le\sqrt{\alpha_K}\varepsilon_K$, $\gamma_K\ge D_K$, and $S(\widehat B_{N,K}v)=0$. Let $Q_K$ be the orthogonal projection onto $u_K^\perp$. Then

$$
\begin{aligned}
\frac{\widehat u_K}{\gamma_K}-\frac{u_K}{\alpha_K}
 &=\frac{Q_K(\widehat u_K-u_K)}{\gamma_K},\\
\|\widehat B_{N,K}v-B_{N,K}v\|_2
 &\le |S(v)|\frac{\varepsilon_K}{\gamma_K}
 \le\sqrt{R(v)}\frac{\varepsilon_K}{\gamma_K},\\
\sqrt{R(\widehat B_{N,K}v)}
 &\le\left(\sqrt{\frac{\alpha_\infty}{\alpha_K}}
        +\frac{\varepsilon_K}{\gamma_K}\right)\sqrt{R(v)}
 \qquad(\chi\in\mathcal V).
\end{aligned}
$$

The second line uses the full upper-tail error $|S(v)|^2\le R(v)$. Since $\alpha_K\ge1/2$, the conditions $K_j\to\infty$ and $\varepsilon_{K_j}\to0$ still give $\liminf_jR(\widehat B_{N_j,K_j}v_j)\log N_j\le L$; no condition $\sqrt{\log N_j}\varepsilon_{K_j}\to0$ is needed. The actual omitted energy satisfies $\|u_N-u_K\|_2^2=\alpha_N-\alpha_K\le\alpha_\infty-\alpha_K\to0$, but this qualitative convergence supplies neither an effective choice of $K$ nor a finite error certificate. The certificates below take $K=N$ (writing $\widehat B_N=\widehat B_{N,N}$); a smaller-space direction can be certified in dimension $K$ and normalized by its actual $\gamma_K$. All these comparisons are manual derivations, not separately checked in Lean.

**Finite certification by a rational Gram residual.** The full-space norm assumption above can be checked from finite data without computing the target moment $c_N=T_N^*\chi$. Fix $N\ge1$ and write $G=G_N$, $a=a_N$. First construct a symmetric rational midpoint matrix $\widehat G$ and entrywise half-widths $E_{kl}=E_{lk}\ge0$ from the reciprocal breakpoints. For an integer $M\ge1$ and certified rational logarithm intervals $L_j,H_j$, put $p_{jk}=\lfloor j/k\rfloor$. Then

$$
\begin{aligned}
J_{kl}(X)&=a_ka_l+\sum_{j=1}^{M-1}
 \left[a_ka_l+\frac{p_{jk}p_{jl}}{j(j+1)}
 -(a_kp_{jl}+a_lp_{jk})X_j\right],\\
J_{kl}(H)&\le G_{kl}\le J_{kl}(L)+\frac1M,
\qquad \delta_G=\max_k\sum_lE_{kl}.
\end{aligned}
$$

Expand and integrate $\rho_k\rho_l$ on each breakpoint interval to obtain the sum. The integral over $x>1$ is $a_ka_l$, the integral over $0<x<1/M$ lies in $[0,1/M]$, and the logarithm coefficients are nonpositive. Taking interval midpoints and half-widths gives $|G-\widehat G|\le E$; matrix absolute values and inequalities here are entrywise. Symmetry yields $\|G-\widehat G\|_{\mathrm{op}}\le\delta_G$. At fixed $N$, increasing $M$ and refining finitely many logarithm intervals makes the half-widths arbitrarily small.

If a rational $g>0$ satisfies $\widehat G-(g+\delta_G)I\succeq0$, then $G\succeq gI$. An exact rational $LDL^{\top}$ factorization can certify the condition; strictly positive diagonal pivots suffice. For a rational candidate $r$, put $e=Gr-a$. Then

$$
\begin{aligned}
\|T_Nr-u_N\|_2^2&=e^{\top}G^{-1}e\le\mathcal E_N,\\
\mathcal E_N&:=\frac2g\left(
 \|\widehat G r-a\|_{\ell^2}^2+\delta_G^2\|r\|_{\ell^2}^2\right).
\end{aligned}
$$

Indeed, $u_N=T_NG^{-1}a$. Expand the synthesis error and use $G^{-1}\preceq g^{-1}I$, $e=(\widehat G r-a)+(G-\widehat G)r$, and $(x+y)^2\le2x^2+2y^2$. An exact solution of the rational equation $\widehat G r=a$ removes the approximate-equation residual, but the enclosure error remains.

**Two-sided energy certification by rational preconditioning.** Take any rational $N\times N$ matrix $C$, without initially assuming invertibility. Define

$$
\begin{aligned}
K&=C^{\top}GC,&\widehat K&=C^{\top}\widehat G C,&F&=|C|^{\top}E|C|,\\
\kappa&=\max_i\sum_j|(\widehat K-I)_{ij}|+\max_i\sum_jF_{ij}<1,\\
\widehat s&=C^{\top}(\widehat G r-a),&d&=|C|^{\top}E|r|,\\
L_C&=\sum_i\max\{|\widehat s_i|-d_i,0\}^2,&U_C&=\sum_i(|\widehat s_i|+d_i)^2,\\
\frac{L_C}{1+\kappa}&\le\|T_Nr-u_N\|_2^2\le\frac{U_C}{1-\kappa}.
\end{aligned}
$$

**Proof.** The enclosure $|K-\widehat K|\le F$ and the maximum absolute row-sum bound for symmetric matrices give $(1-\kappa)I\preceq K\preceq(1+\kappa)I$. Thus $K$ is positive definite, and $Cz=0$ forces $z=0$, proving that the square matrix $C$ and hence $G$ are invertible. Set $s=C^{\top}e$. Then $e^{\top}G^{-1}e=s^{\top}K^{-1}s$; the inverse order bounds and $|s_i-\widehat s_i|\le d_i$ yield both inequalities, with entirely rational endpoints. $\square$

Even when $\widehat G r=a$, the term $U_C=\sum_i d_i^2$ must remain. If $E=0$, then $L_C=U_C$, leaving only the energy factors $1\pm\kappa$. Large $C$ amplifies both $F$ and $d$; when $\kappa\ge1$, this test supplies neither an inverse nor an error bound.

**Projection energy omitted by a partial basis.** Approximate orthonormality of every direction is unnecessary. Retain the rational square matrix $C$ above and split its columns into two nonempty blocks $I,J$. Write $T_I=T_NC_I$ and let $u_I$ be the orthogonal projection of $t$ onto $\operatorname{ran}T_I$. Partition $K,\widehat K,F$ accordingly and perform the following rational checks, with $d_0>0$:

$$
\begin{aligned}
K&=\begin{pmatrix}A&B\\B^{\top}&D\end{pmatrix},\\
\widehat K&=\begin{pmatrix}\widehat A&\widehat B\\\widehat B^{\top}&\widehat D\end{pmatrix},\\
\ell&=1-\max_i\sum_{j\in I}(|(\widehat A-I)_{ij}|+F_{ij})>0,&
\delta_J&=\max_{i\in J}\sum_{j\in J}F_{ij},\\
\widehat D-(d_0+\delta_J)I&\succeq0,&
\beta^2&=\sum_{i\in I,j\in J}(|\widehat B_{ij}|+F_{ij})^2,\\
\sigma&=d_0-\beta^2/\ell>0.
\end{aligned}
$$

The maximum defining $\ell$ runs over $i\in I$, and $\beta^2$ is a rational upper bound on the squared norm. Hence $A\succeq\ell I$, $D\succeq d_0I$, and $\|B\|_{\mathrm{op}}^2\le\beta^2$, so the Schur complement satisfies $S=D-B^{\top}A^{-1}B\succeq\sigma I$. Completing the square proves $K$ positive definite and again certifies invertibility of $C,G$, without requiring the full-matrix condition $\kappa<1$. Put $h=C^{\top}a=(h_I,h_J)$. For any rational $y$, take $r=C(y,0)$ and define

$$
\begin{aligned}
f&=Ay-h_I,&q&=h_J-B^{\top}A^{-1}h_I,\\
\|T_Nr-u_N\|_2^2
 &=f^{\top}A^{-1}f+q^{\top}S^{-1}q,\\
\|u_N-u_I\|_2^2&=q^{\top}S^{-1}q.
\end{aligned}
$$

**Proof.** We have $u_I=T_IA^{-1}h_I$. The vectors $T_Nr-u_I\in\operatorname{ran}T_I$ and $u_N-u_I$ are orthogonal, so their squared errors add. Eliminating the retained block gives $T_NC_J-T_IA^{-1}B$, whose Gram matrix is $S$ and whose pairing vector with $t$ is $q$; together with the retained block it spans $V_N$. Thus the second term is precisely the projection energy in the omitted directions. $\square$

This decomposition also gives a rational upper bound without evaluating the actual $A^{-1}$. Define

$$
\begin{aligned}
\mathcal E_I&=\frac1\ell\sum_{i\in I}
 (|(\widehat A y-h_I)_i|+(F_{II}|y|)_i)^2,\\
\widehat q&=h_J-\widehat B^{\top}y,&d_J&=F_{IJ}^{\top}|y|,\\
\mathcal E_{\mathrm{blk}}&=\mathcal E_I+
 \frac3\sigma\left(\|\widehat q\|_{\ell^2}^2+\|d_J\|_{\ell^2}^2
             +\frac{\beta^2\mathcal E_I}{\ell}\right),\\
\|T_Nr-u_N\|_2^2&\le\mathcal E_{\mathrm{blk}}.
\end{aligned}
$$

Indeed, $f^{\top}A^{-1}f\le\mathcal E_I$ and $q=\widehat q+(\widehat B-B)^{\top}y+B^{\top}A^{-1}f$. The squared norm of this sum is at most $3(\|\widehat q\|^2+\|d_J\|^2+\beta^2\mathcal E_I/\ell)$, since $\|A^{-1}f\|^2\le\mathcal E_I/\ell$. Now use $S^{-1}\preceq\sigma^{-1}I$. Entrywise errors enter $\ell,\delta_J,\beta^2,\mathcal E_I,d_J$ simultaneously; computing a residual only in the retained block is insufficient.

In the abstract Gram example $A=D=1$, $B=0$, $h_I=h_J=y=1/2$, the retained residual vanishes while the omitted energy is still $1/4$. This illustrates the projection mechanism; it does not assert that these data come from the actual Nyman basis. The block conditions are sufficient, so their failure does not imply that the actual Gram matrix is singular. All three certifications are **manual derivations, not separately checked in Lean**; no dimension-uniform stability, complexity, or original sharp trial sequence is supplied.

If any of these rational checks gives $\mathcal E_N\le\eta_N^2$ (take $\mathcal E_N=U_C/(1-\kappa)$ for full preconditioning and $\mathcal E_N=\mathcal E_{\mathrm{blk}}$ for the block test), with rational $0<\eta_N<1/2$, then $\widehat u_N=T_Nr$ and $\varepsilon_N=\eta_N$ meet the preceding approximation condition, while the actual tail moment is still exactly computable:

$$
\gamma_N=a^{\top}r\ge\alpha_N-\eta_N
 \ge\frac12-\eta_N>0.
$$

Here $|\gamma_N-\alpha_N|\le\sqrt{\alpha_N}\eta_N\le\eta_N$. The preceding normalization identity allows the actual $\gamma_N$ to replace the conservative denominator $D_N$ directly; when $\chi\in\mathcal V$,

$$
\sqrt{R(\widehat B_Nv)}
 \le\left(\sqrt{\frac{\alpha_\infty}{\alpha_N}}
          +\frac{\eta_N}{\gamma_N}\right)\sqrt{R(v)}.
$$

Thus, for the preceding trials with finite scaled-error lower limit, certifying $\mathcal E_{N_j}\to0$ along dimensions tending to infinity suffices to retain a sharp attainable upper bound without computing $P_N\chi$. No gap uniform in dimension is supplied: $g,\ell,\sigma$ may shrink, and candidate coefficients and changes of basis amplify the Gram enclosure error. All these factors must remain in the accuracy budget. The Gram residual tests above use rational logarithm enclosures; below, the actual zero-tail basis admits a logarithm-free spectral-gap test. These residual and enclosure formulas remain manual derivations, not separately checked in Lean.

**Certifying the normalized tail direction directly (manual derivation).** Balancing uses only $u_K/\alpha_K$, so we can certify that direction without first approximating the unnormalized $u_K$. For $1\le K\le N$, abbreviate $T=T_K$, $G=G_K$, $a=a_K$, and define the interior Gram matrix by

$$
H_0=\left[\int_0^1\rho_k(x)\rho_l(x)\,dx\right]_{k,l\le K},
\qquad G=H_0+aa^{\top}.
$$

The second identity retains the common reciprocal tail on $(1,\infty)$ exactly. If $H_0$ is positive definite, set $x=H_0^{-1}a$ and $\nu=a^{\top}x>0$. Then

$$
G^{-1}a=\frac{x}{1+\nu},\qquad
\alpha_K=\frac{\nu}{1+\nu},\qquad
w_*:=\frac{u_K}{\alpha_K}=\frac{Tx}{\nu}.
$$

Indeed, $Gx=(1+\nu)a$, and the projection formula gives the result. It also identifies $w_*$ as the unique direction of minimum norm in $V_K$ with tail moment $1$: whenever $a^{\top}b=1$, we have $\|Tb\|_2^2=1+1/\nu+\|Tb-w_*\|_2^2$, since $b-x/\nu$ is orthogonal to $x$ in the $H_0$ inner product and has zero reciprocal tail.

Take a rational vector $r$, requiring only that its actual rational tail moment $s=a^{\top}r\ne0$. Set $\widehat w=Tr/s$ and choose any rational number $\tau$. Writing $e=H_0r-\tau a$ gives the exact identity

$$
\begin{aligned}
\|\widehat w-w_*\|_2^2
 &=\frac{1}{s^2}\left(e^{\top}H_0^{-1}e
       -\frac{(a^{\top}H_0^{-1}e)^2}{\nu}\right)\\
 &\le\frac{e^{\top}H_0^{-1}e}{s^2}.
\end{aligned}
$$

**Proof.** Put $z=H_0^{-1}e$. Then $r=\tau x+z$ and $s=\tau\nu+a^{\top}z$, so $r/s-x/\nu=(z-(a^{\top}z)x/\nu)/s$. The bracket is the component of $z$ orthogonal to $x$ in the $H_0$ inner product. The difference has zero tail moment, so its full-space Gram quadratic form equals its interior quadratic form. Orthogonal decomposition gives the identity. $\square$

This yields a sufficient check using rational arithmetic throughout. Retain the breakpoint enclosure $|G-\widehat G|\le E$ and set $\widehat H_0=\widehat G-aa^{\top}$. The same $E$ encloses the interior matrix error, and $\delta_G=\max_i\sum_jE_{ij}$ is unchanged. If a rational $g_0>0$ satisfies $\widehat H_0-(g_0+\delta_G)I\succeq0$, certifiable by exact rational $LDL^{\top}$ factorization, then $H_0\succeq g_0I$. Define

$$
\begin{aligned}
U_0&=\sum_i\left(
 |(\widehat H_0r-\tau a)_i|+(E|r|)_i\right)^2,\\
\mathcal D_K&=\frac{U_0}{g_0s^2},&
\|\widehat w-w_*\|_2^2&\le\mathcal D_K.
\end{aligned}
$$

The entrywise enclosure gives $\|e\|_{\ell^2}^2\le U_0$; apply $H_0^{-1}\preceq g_0^{-1}I$. The check requires neither $x,\nu$ nor the target moments, and $s$ may be negative. The freedom to choose $\tau$ reflects the component along $x$ removed by normalization. Multiplying $(r,\tau)$ by any nonzero rational leaves both $\widehat w$ and $\mathcal D_K$ unchanged. The spectral margin $g_0$, coefficient amplification $E|r|$, and actual denominator $s^2$ must all remain in the budget.

**Certification on the zero-tail subspace.** The full interior spectral-gap condition can be restricted to the directions that balancing actually changes. For $K\ge2$, take a rational matrix $Z\in\mathbb Q^{K\times(K-1)}$ whose columns form a basis of $\ker(a^{\top})$; since $a_1=1$, an explicit choice is $Z_j=e_j-a_je_1$, $2\le j\le K$. Put $b_0=e_1$ and require only that the restricted interior matrix $A=Z^{\top}H_0Z$ be positive definite, without requiring $H_0$ to be invertible. Define

$$
q=Z^{\top}H_0b_0,\qquad
b_*=b_0-ZA^{-1}q.
$$

Then $a^{\top}b_*=1$ and $Z^{\top}H_0b_*=0$. For any $a^{\top}b=1$, write $b-b_*=Zy$. We have $\langle Tb_*,T(b-b_*)\rangle=0$: stationarity cancels the interior cross term, and the zero tail moment cancels the upper-tail cross term. Thus $Tb_*$ is the unique minimum-norm function with tail moment $1$. Since $\langle u_K,f\rangle=\langle t,f\rangle$ for every $f\in V_K$, this function is again $w_*=u_K/\alpha_K$, without using the inverse of the full interior matrix.

For any $r,s$ as above, put $h=Z^{\top}H_0r$. Writing $r/s-b_*=Zy$ gives $Ay=h/s$ and hence the exact full-space error identity

$$
\left\|\frac{Tr}{s}-w_*\right\|_2^2
 =\frac{h^{\top}A^{-1}h}{s^2}.
$$

Here $Z^{\top}a=0$ automatically removes any residual term $\tau a$. To certify the identity with the same breakpoint enclosure, define the rational quantities

$$
\begin{aligned}
\widehat A&=Z^{\top}\widehat H_0Z,&F_Z&=|Z|^{\top}E|Z|,\\
\delta_Z&=\max_i\sum_j(F_Z)_{ij},\\
\widehat h&=Z^{\top}\widehat H_0r,&d_Z&=|Z|^{\top}E|r|.
\end{aligned}
$$

If a rational $g_Z>0$ satisfies $\widehat A-(g_Z+\delta_Z)I\succeq0$, exact rational factorization certifies $A\succeq g_ZI$. Consequently,

$$
\begin{aligned}
U_Z&=\sum_i(|\widehat h_i|+(d_Z)_i)^2,&
\mathcal D_K^{\ker}&=\frac{U_Z}{g_Zs^2},\\
\left\|\frac{Tr}{s}-w_*\right\|_2^2&\le\mathcal D_K^{\ker}.
\end{aligned}
$$

The proof uses only $|A-\widehat A|\le F_Z$, $|h-\widehat h|\le d_Z$, and $A^{-1}\preceq g_Z^{-1}I$. Thus $\mathcal D_K^{\ker}$ can replace $\mathcal D_K$ in the balancing-rate bound below. The budget must retain change-of-basis amplification $|Z|$, candidate-coefficient amplification $E|r|$, the restricted spectral margin $g_Z$, and the actual denominator $s^2$. Multiplying $r$ by any nonzero rational changes neither the direction nor the error bound. For $K=1$ there are no zero-tail directions: every candidate with nonzero tail moment normalizes to the same function, so the error is zero without a spectral gap or inverse for an empty matrix.

For example, take the abstract Gram data $a=(1,1/2)^{\top}$, $Z=(-1/2,1)^{\top}$, and $H_0=ZZ^{\top}$. The full $H_0$ is singular, but $A=25/16>0$. With $r=e_1$ we have $s=1$, $h=-5/8$, $b_*=(4/5,2/5)^{\top}$, and exact error $1/4$, certified by $E=0$ and $g_Z=25/16$. This illustrates data covered by the restricted test but excluded by the full-gap test; it does not assert that these are interior Gram data of the actual Nyman basis. These constrained identities and enclosure bounds are **manual derivations, not separately checked in Lean**.

**Certifying the actual Nyman synthesis from a weighted residual.** For every natural $K$ and complex coefficient vector $d\in\mathbb C^K$, the [weighted Gram bound](lean:D5/S3/Observer/Hilbert/NymanGramLower.synthesis_weighted_gram_lower) gives

$$
\sum_{k=1}^K |d_k/k|^2
\le (3+\sqrt{2})^2 H_K^2\|T_Kd\|_{L^2((0,\infty),dx)}^2,
\qquad H_K=\sum_{k=1}^K\frac1k .
$$

Here $T_Kd(x)=\sum_{k=1}^K d_k\{1/(kx)\}$. We apply the bound below to real coefficients. The inequality $\sqrt{2}<3/2$ gives $(3+\sqrt{2})^2=11+6\sqrt{2}<20$, so the budgets can use the rational constant $20$.

Set $d=r/s-b_*$ with $s=a^\top r\ne0$ and choose a rational $\tau$. The zero tail moment $a^\top d=0$ and the constrained stationarity equation for $b_*$ give

$$
\|T_Kd\|_2^2=d^\top H_0d=\frac{d^\top(H_0r-\tau a)}s .
$$

Write $e=H_0r-\tau a$. Both $r/s$ and $b_*$ have tail moment $1$, so the [zero-tail Gram bound](lean:D5/S3/Observer/Hilbert/NymanZeroTailJump.zero_tail_weighted_gram_lower) gives $4$ in place of $(3+\sqrt{2})^2$ for the real difference $d$. Weighted Cauchy–Schwarz gives $|d^\top e|\le\|(d_k/k)_k\|_2\|(ke_k)_k\|_2$. Apply this sharper bound and, if $\|T_Kd\|_2>0$, cancel one factor of the synthesis norm and square. The error bound also holds when the synthesis norm is zero. The entrywise enclosure $|H_0-\widehat H_0|\le E$ then gives the rational budget

$$
\mathcal D_K^{\mathrm{wt}}=\frac{4H_K^2}{s^2}
\sum_{k=1}^K k^2
\bigl(|(\widehat H_0r)_k-\tau/k|+(E|r|)_k\bigr)^2,
\qquad
\left\|\frac{T_Kr}{s}-w_*\right\|_2^2\le\mathcal D_K^{\mathrm{wt}} .
$$

Taking $\tau=K^{-1}\sum_k k(\widehat H_0r)_k$ minimizes the weighted sum of squared midpoint residuals. This derivation applies to the actual Nyman basis. The certificate uses the entrywise matrix enclosure, the rational candidate and its nonzero tail moment. It dispenses with a change of basis and a separate matrix factorization to certify a spectral gap.

**The arithmetic Gram form of the complete divisor jumps.** For complex coefficients $c\in\mathbb C^K$ of the actual half-line synthesis, the normalized divisor jump at an integer $m\ge1$ is $J_m(c)=m^{-1}\sum_{1\le i\le K,\ i\mid m}c_i$. Its [complete energy identity](https://github.com/the-omega-institute/trureturing/issues/36111) is

$$
\sum_{m=1}^{\infty}|J_m(c)|^2
=\frac{\pi^2}{6}\sum_{i,j=1}^{K}
  \frac{\Re(\overline{c_i}c_j)}{\operatorname{lcm}(i,j)^2}.
$$

In the expansion of the squared jump, the pair $(i,j)$ contributes exactly when both indices divide $m$. Writing $m=\operatorname{lcm}(i,j)u$ gives a convergent inverse-square sum of $\pi^2/(6\operatorname{lcm}(i,j)^2)$ for each pair. For example, with $c=(1,-1)$ the even jumps cancel and the odd jumps equal $1/m$, giving energy $\pi^2/8$. Set $b_i=c_i/i$ and let $G_{ij}=\gcd(i,j)^2/(ij)$ be the entries of the normalized Gram matrix. The complete jump energy is $(\pi^2/6)b^*Gb$. For coefficients of zero tail moment, the [complete jump-energy bound](lean:D5/S3/Observer/Hilbert/NymanZeroTailJump.zero_tail_jump_energy) gives $\sum_{m\ge1}|J_m(c)|^2\le4\|T_Kc\|_2^2$. The single choice $c=(1,-2)$ rules out every $C\le2$ unconditionally. Its tail moment is zero, its squared synthesis norm is at most $47/60$, and its first thirteen jumps already contribute more than $47/30$ to the energy. If the unit-interval indicator belongs to the half-line $L^2$ closure of the complex linear span of the positive-integer dilates, then for each real $C<4$ there are a cutoff $K$ and complex coefficients $c$ of zero tail moment with $\sum_{m\ge1}|J_m(c)|^2>C\|T_Kc\|_2^2$. [Jump-energy lower bound](lean:D5/S3/Observer/Hilbert/NymanZeroTailJumpSharpness.zero_tail_jump_energy_optimal) Put the values $(-1)^j$ on the reciprocal cells with $M\le j<2M$. The block has squared norm $1/(2M)$ and its interior jumps alone give an energy ratio of at least $4-8/(M+1)$. The closure premise lets a single balanced synthesis approximate the block, and continuity of the finite jump readouts preserves the strict inequality. Applying [Báez-Duarte's Theorem 1.1](https://arxiv.org/abs/math/0202141v2) with [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives the required closure. The sharpness concerns the complete jump energy. The preceding residual certificate also uses weighted coefficient recovery. A lower bound for the smallest eigenvalue of $G$ then gives a spectral lower bound for half-line synthesis.

**A lower bound on powers of one prime.** Fix a prime $p$ and suppose that every nonzero $c_i$ is indexed by a power of $p$. Set $y_a=J_{p^a}(c)$ and $y_{-1}=0$. Subtracting the adjacent divisor masks gives $c_{p^a}/p^a=y_a-y_{a-1}/p$. Take a finite sample through the last exponent in the support. Shifting that sample by one place and padding with zero gives a vector of at most the original norm. Thus

$$
\sum_{i=1}^K |c_i/i|^2
\le (1+1/p)^2\sum_{m=1}^{\infty}|J_m(c)|^2
\le 5(1+1/p)^2\|T_Kc\|_{L^2((0,\infty),dx)}^2.
$$

Lean verifies the [single-prime support bound](lean:D5/S3/Observer/Hilbert/NymanPrimePowerGram.prime_power_weighted_gram_lower) from the weighted coefficient sum to the half-line synthesis norm. The proof uses the complete jump-energy estimate from [Balazard's dual vectors](https://arxiv.org/html/1812.04309v1#Thmprop2). The coefficient-control constant depends only on $p$. For $p=2$ it is $45/4$. To use this constant in the weighted residual certificate above, the actual error vector $d=r/s-b_*$ must also have the indicated support.

**Power support and half-line synthesis.** For any integer $p\ge2$, if $c_n$ vanishes away from the powers of $p$, the [Lean lower bound](lean:D5/S3/Observer/Hilbert/NymanPowerHalfline.power_synthesis_lower) gives $\|T_Kc\|_2^2\ge\frac{1}{182}\sum_{n=1}^K |c_n|^2/n$. In reciprocal coordinates $t=1/x$, take $q=\lfloor p/2\rfloor p^a$. The difference between the synthesis at $t\in(q/2,q)$ and at $t+q$ cancels the exponents through $a$. Its squared modulus measures the higher-power tail. Each window family is disjoint, and consecutive tail differences recover the weighted coefficients. If the actual residual $d=r/s-b_*$ meets this support condition, weighted Cauchy–Schwarz uses the dual weight $n$.

For a fixed base, the fractional-part autocorrelation gives the cosine symbol for the sharp lower bound.
$$A(\lambda)=\int_0^\infty \{t\}\{\lambda t\}\,\frac{dt}{t^2},\qquad S_p(\theta)=A(1)+2\sum_{k\ge1}p^{k/2}A(p^{-k})\cos(k\theta).$$
Multiply the synthesis vector at index $p^a$ by $p^{a/2}$. Its Gram entry against the normalized vector at exponent $b$ depends only on the lag $k=|a-b|$ and equals $p^{k/2}A(p^{-k})$. Splitting the integral at $1$ and $1/\lambda$ gives $A(\lambda)\le\lambda(2+\log(1/\lambda))$ for $0<\lambda\le1$, so the cosine series converges absolutely and uniformly. [Fractional-part autocorrelation, §§8–9](https://arxiv.org/html/math/0306251v1#S8) For each integer $q\ge1$, the [reciprocal-integer autocorrelation bound](lean:D5/S3/Observer/Hilbert/NymanAutocorrelationEnclosure.autocorrelation_integer_enclosure) gives $qA(1/q)\in[C(q),C(q)+5/(24q)]$, where $C(q)=(1-\gamma+\log(2\pi)+\log q)/2$ and $\gamma$ is Euler's constant. Splitting at $t=q$ gives $q-q\log q+\log(q!)$ on the first segment, with Stirling error at most $1/(12q)$. Above the split, subtracting the fractional-part mean on each fine interval gives an error of at most $1/(8q)$. Both errors are nonnegative. At $q=p^k$, the resulting enclosure for the lag-$k$ Gram entry has width $5/(24p^{3k/2})$.
A circular average pairs the symbol with the squared modulus of a finite trigonometric polynomial to give the synthesis energy. Equal-modulus phase vectors generate geometric sums whose normalized energy concentrates at any chosen phase. The [sharp bound is therefore the minimum of the symbol](lean:D5/S3/Observer/Hilbert/NymanPowerSymbol.power_synthesis_sharp). For every integer base $p\ge2$, the [unique minimizing phase is $\pi$](lean:D5/S3/Observer/Hilbert/NymanAllBasePhase.power_synthesis_sharp_at_pi_all_bases). Put $q=p^k$ and $r=p^{-1/2}$. The [signed remainder bound](lean:D5/S3/Observer/Hilbert/NymanAutocorrelationCorrection.autocorrelation_integer_correction) gives $0\le\pi^2/(72q)-(qA(1/q)-C(q))\le1/(24q^3)$. Summing the correction to the cosine coefficients gives a gain of at least $(1+\cos\theta)r^3/20$ relative to $\pi$. Odd error harmonics can offset at most $(1+\cos\theta)r^3/23$, and the logarithmic main term contributes a nonnegative difference. With $B=\log(2\pi)-\gamma$ and $M=(B-r)/(1+r)-r\log p/(1+r)^2$, the [explicit enclosure](lean:D5/S3/Observer/Hilbert/NymanPhaseEnclosure.symbol_pi_closed_enclosure) puts the sharp constant $S_p(\pi)$ in $[M-5r^3/(12(1-r^6)),\,M+5r^6/(12(1-r^6))]$. The constant applies to positive-half-line synthesis at every finite cutoff with complex coefficients supported on powers of $p$, including $p^0$, and coefficient energy weighted by $1/n$. [Least eigenvalues of Toeplitz sections](https://ee.stanford.edu/~gray/toeplitz.pdf)

**The sharp jump bound for finitely many primes.** Fix a finite set of primes $S$. Suppose every nonzero $c_i$ has all prime factors of $i$ in $S$, so $i=1$ is allowed even for $S=\varnothing$. The [greatest lower constant for the complete jump energy](lean:D5/S3/Observer/Hilbert/NymanSmoothJumpSharpness.smooth_jump_lower_optimal) is

$$
\sum_{m\ge1}|J_m(c)|^2\ge C(S)\sum_{i=1}^K|c_i/i|^2,
\qquad C(S)=\frac{\pi^2}{6}\prod_{p\in S}\frac{p-1}{p+1}.
$$

The entry $G_{ij}$ factors into $p^{-|v_p(i)-v_p(j)|}$ over $p\in S$. The one-prime geometric lower bounds multiply, and restriction to the actual indices preserves the matrix inequality. To approach equality, use every index $i=\prod_{p\in S}p^{a_p}$ with $0\le a_p\le L$, set $b_i=(-1)^{\sum_{p\in S}a_p}$ there, and set all other entries to zero. The ratio $b^*Gb/\sum_i|b_i|^2$ then factors into one term per prime, and each term tends to $(p-1)/(p+1)$ as $L$ increases. For empty $S$ the product is $1$, and the vector at index $1$ attains equality. The jump comparison gives $\|T_Kc\|_2^2\ge (C(S)/5)\sum_i|c_i/i|^2$. The optimal constant for that synthesis inequality remains open here.

**Finite step certificates for the actual zero-tail basis.** Fix $K\ge2$. For the explicit basis $Z_k=e_k-e_1/k$ ($2\le k\le K$), the functions $\psi_k=\rho_k-\rho_1/k$ are exactly constant on reciprocal integer cells:

$$
\begin{aligned}
I_j&=(1/(j+1),1/j),&
v_{j,k}&=\frac jk-\left\lfloor\frac jk\right\rfloor
         =\frac{j\bmod k}{k},\\
\psi_k|_{I_j}&=v_{j,k},&
A_M&=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},\\
A&=\sum_{j=1}^{\infty}\frac{v_jv_j^{\top}}{j(j+1)},&
0\preceq A-A_M&\preceq\frac{\|\beta\|_{\ell^2}^2}{M}I,
\qquad \beta_k=1-1/k.
\end{aligned}
$$

Here $j\ge1$, $M\ge1$ is an integer, and $v_j,\beta$ are indexed by $2\le k\le K$; $A$ is exactly $Z^{\top}H_0Z$. Expanding the two fractional parts cancels the $1/x$ terms and gives the step values. All $\psi_k$ vanish for $x>1$. Each cell has length $1/[j(j+1)]$, and $0\le v_{j,k}\le\beta_k$, so the series converges absolutely. The omitted-cell quadratic form is nonnegative; Cauchy–Schwarz and $\sum_{j=M}^{\infty}1/[j(j+1)]=1/M$ give its upper bound. Entrywise, we also have $|(A-A_M)_{kl}|\le\beta_k\beta_l/M$.

The spectral-gap certificate has a fixed starting cutoff. Let row $j$ of $\mathsf V_K$ be $v_j^{\top}$, for $1\le j\le K-1$. In descending order $j=K-1,\ldots,2$, replace row $j$ by $v_j^{\top}-v_{j-1}^{\top}-v_1^{\top}$. Its entries become $-\mathbf1_{k\mid j}$: these rows form a lower triangular matrix with diagonal $-1$ in columns $2,\ldots,K-1$, and vanish in column $K$. The remaining first row has entry $1/K$ in column $K$, so $\det\mathsf V_K=1/K$. Hence $A_K$ is already positive definite, with the entirely rational lower bound

$$
\begin{aligned}
A_M&\succeq A_K\succeq g_K^{\mathrm{step}}I
\quad(M\ge K),&
g_K^{\mathrm{step}}
 &=\frac{1}{K(K-1)\|\mathsf V_K^{-1}\|_{\mathrm F}^2}>0.
\end{aligned}
$$

Indeed, $y^{\top}A_Ky\ge\|\mathsf V_Ky\|_{\ell^2}^2/[K(K-1)]$; now use $\|y\|_{\ell^2}\le\|\mathsf V_K^{-1}\|_{\mathrm F}\|\mathsf V_Ky\|_{\ell^2}$. Alternatively, certify a larger $g>0$ for some $M\ge K$ directly by rational $LDL^{\top}$ factorization, requiring only $A_M-gI\succeq0$. No logarithm intervals or enclosure deduction from the spectral margin is needed. For example, the actual data at $K=3$ are

$$
A_3=\begin{pmatrix}1/8&1/12\\1/12&7/54\end{pmatrix}.
$$

The $LDL^{\top}$ pivots of $A_3-I/24$ are exactly $1/12,1/216$, so $g=1/24$ is a valid spectral-gap lower bound for the actual zero-tail basis. These values do not come from an abstract replacement model.

**Retaining positive omitted Gram energy in the inverse norm.** The squared truncation error can be bounded directly in the energy norm. Take integers $M\ge K$, $P\ge1$, and a positive rational $g$ satisfying $A_K\succeq gI$. Let $q=Z^{\top}H_0e_1$ and suppose a rational anchor approximation satisfies the componentwise bound $|q-\widehat q|\le\beta/P$; the anchor series below supplies such an enclosure. Define

$$
\begin{aligned}
B&=\|\beta\|_{\ell^2}^2,& R_M&=A-A_M,&
\theta_M&=\frac{B}{gM},\\
y&=-A_M^{-1}\widehat q,& r&=e_1+Zy,& a^{\top}r&=1,\\
\mathcal F_M&=y^{\top}A_My
 =\widehat q^{\top}A_M^{-1}\widehat q.
\end{aligned}
$$

The finite system and $\mathcal F_M$ are exactly computable in rational arithmetic. The constrained error identity gives the sharper rational certificate

$$
\begin{aligned}
\|Tr-w_*\|_2^2&\le\mathcal D_K^{\mathrm{pos}},\\
\mathcal D_K^{\mathrm{pos}}
 &=\frac{2\mathcal F_M\theta_M^2}{1+\theta_M}
   +\frac{2B}{gP^2}.
\end{aligned}
$$

To prove it, put $C_M=A_M^{-1/2}R_MA_M^{-1/2}$, so $0\preceq C_M\preceq\theta_MI$. Since $u^2/(1+u)$ is increasing for $u\ge0$, finite-dimensional spectral decomposition gives

$$
\begin{aligned}
R_MA^{-1}R_M
 &=A_M^{1/2}C_M(I+C_M)^{-1}C_MA_M^{1/2}\\
 &\preceq\frac{\theta_M^2}{1+\theta_M}A_M.
\end{aligned}
$$

This congruence does not require $R_M$ and $A_M$ to commute. Now use $q+Ay=(q-\widehat q)+R_My$, $A^{-1}\preceq g^{-1}I$, and the squared-sum bound in the $A^{-1}$ inner product to obtain the certificate. The anchor rounding term remains explicit.

The finite matrix can tighten both error terms further. The spectral gap supplies the uniform bound $1/g$; the inverse already computed supplies another entirely rational bound. Put

$$
\begin{aligned}
\tau_M&=\Tr(A_M^{-1}),&
u_M&=\min\{1/g,\tau_M\},&
\vartheta_M&=\frac{Bu_M}{M},\\
\mathcal E_M^{\mathrm{tr}}
 &=\frac{2\mathcal F_M\vartheta_M^2}{1+\vartheta_M}
   +\frac{2Bu_M}{P^2}.&&
\end{aligned}
$$

The largest eigenvalue of a positive definite matrix is at most its trace, so $A^{-1}\preceq A_M^{-1}\preceq u_MI$. Together with $R_M\preceq(B/M)I$, this gives $C_M\preceq\vartheta_MI$. Using these two bounds in the same inverse-energy argument yields $\|Tr-w_*\|_2^2\le\mathcal E_M^{\mathrm{tr}}\le\mathcal D_K^{\mathrm{pos}}$; the second inequality follows from $u_M\le1/g$ and monotonicity of the scalar function above. The trace $\Tr(A_M^{-1})$ is an upper bound, not an exact value for the largest eigenvalue.

With the same $P,\widehat q$ fixed throughout, this tighter certificate remains nonincreasing for $M\ge K$. Indeed, $A_{M+1}\succeq A_M$ makes the inverses decrease in positive semidefinite order, so $\tau_M$, $u_M$, and $\mathcal F_M$ are nonnegative and nonincreasing; so is $\vartheta_M$. The trace also admits an exact cellwise update. Put $\omega_M=1/[M(M+1)]$. The rank-one inverse formula for $A_{M+1}=A_M+\omega_Mv_Mv_M^{\top}$, verified by direct multiplication, gives upon taking traces

$$
\tau_{M+1}=\tau_M-
\frac{\omega_M\|A_M^{-1}v_M\|_{\ell^2}^2}
 {1+\omega_Mv_M^{\top}A_M^{-1}v_M}.
$$

The denominator is at least $1$, so zero residue vectors are allowed. For the actual $K=3$, $g=1/24$ data, the next cutoff gives

$$
A_4=\begin{pmatrix}7/48&1/12\\1/12&7/54\end{pmatrix},
\qquad u_4=\tau_4=\frac{714}{31}<24=\frac1g.
$$

Finite stopping has an explicit guarantee as well. Given a positive rational tolerance $\eta$, first choose an integer $P\ge1$ with $\Delta_{\mathrm{tr}}:=\eta^2-2Bu_K/P^2>0$, then fix a rational $\widehat q$ satisfying the anchor enclosure. Since $u_M\le u_K$, $\mathcal F_M\le\mathcal F_K$, and $x^2/(1+x)\le x^2$, every integer cutoff satisfying $M\ge K$, $M^2\ge2\mathcal F_KB^2u_K^2/\Delta_{\mathrm{tr}}$ has $\mathcal E_M^{\mathrm{tr}}\le\eta^2$. Thus cellwise checking terminates after finitely many steps, including immediate success when $\mathcal F_K=0$. Monotonicity concerns the computable certificate; the actual direction error need not decrease, and changing the anchor requires a new argument. This remains a **manual derivation, not separately checked in Lean**.

**Retaining the anchor error box with rational diagonal bounds.** The scalar term still discards the separate coordinate widths. Fix the same $\widehat q$ and a rational half-width vector $0\le\varepsilon\le\beta/P$ satisfying $|q-\widehat q|\le\varepsilon$. Write $n=K-1$, $D_\varepsilon=\operatorname{diag}(\varepsilon)$, and put

$$
\begin{aligned}
S_M&=D_\varepsilon A_M^{-1}D_\varepsilon,\\
d_{M,i}&=(S_M)_{ii}+\sum_{j\ne i}|(S_M)_{ij}|,&
c_M&=\sum_i d_{M,i}.
\end{aligned}
$$

All these quantities are rational. Any rational vector $d$ satisfying $\operatorname{diag}(d)\succeq S_M$ bounds the entire error box by $\delta^{\top}A_M^{-1}\delta\le\sum_i d_i$ for $|\delta|\le\varepsilon$. Indeed, write $\delta=D_\varepsilon x$ with $|x_i|\le1$, taking $x_i=0$ at zero-width coordinates. The semidefinite order gives $d_i\ge(S_M)_{ii}\ge0$, whence $x^{\top}S_Mx\le\sum_i d_ix_i^2\le\sum_i d_i$. The row-sum construction above is always feasible because

$$
x^{\top}\bigl(\operatorname{diag}(d_M)-S_M\bigr)x
=\sum_{i<j}|(S_M)_{ij}|
 \bigl(x_i-\operatorname{sgn}((S_M)_{ij})x_j\bigr)^2\ge0.
$$

Once the inverse is known, this construction takes $O(n^2)$ rational operations and requires no enumeration of the $2^n$ sign vertices. It gives an upper bound, which need not equal the box maximum; other diagonal majorants certified by rational semidefinite checks may also enter the minimum.

Earlier feasible bounds must be retained. Although $S_{M+1}\preceq S_M$, freshly computed $c_M$ need not decrease: the abstract three-dimensional example $S_0=I_3$, $S_1=I_3-\mathbf1\mathbf1^{\top}/9$ satisfies $0\preceq S_1\preceq S_0$, but the row-sum total rises from $3$ to $10/3$. These are not actual Nyman data. For the actual sequence define

$$
\begin{aligned}
h_M&=\min\left\{u_M\|\varepsilon\|_{\ell^2}^2,
                   \min_{K\le L\le M}c_L\right\},\\
\mathcal E_M^{\mathrm{diag}}
 &=\frac{2\mathcal F_M\vartheta_M^2}{1+\vartheta_M}+2h_M.
\end{aligned}
$$

Each earlier $\operatorname{diag}(d_L)$ still dominates $S_M$, since $S_M\preceq S_L$; the scalar matrix $u_MI$ also dominates $A_M^{-1}$. Thus $\delta=q-\widehat q$ satisfies $\delta^{\top}A^{-1}\delta\le\delta^{\top}A_M^{-1}\delta\le h_M$. Replacing only the anchor term in the preceding inverse-energy proof gives

$$
\begin{aligned}
\|Tr_M-w_*\|_2^2&\le\mathcal E_M^{\mathrm{diag}}
 \le\mathcal E_M^{\mathrm{tr}},\\
\mathcal E_{M+1}^{\mathrm{diag}}&\le\mathcal E_M^{\mathrm{diag}}.
\end{aligned}
$$

Here $r_M=e_1-ZA_M^{-1}\widehat q$ always satisfies $a^{\top}r_M=1$. The second line follows because $h_M$, $\mathcal F_M$, and $\vartheta_M$ are nonnegative and nonincreasing; retaining the historical minimum requires updating just one number. With $h_\infty=\inf_{M\ge K}h_M$, the certificate tends to $2h_\infty$, without asserting equality to the actual anchor energy. If $\Delta_{\mathrm{diag}}:=\eta^2-2h_K>0$, then

$$
M\ge K,\qquad
M^2\ge\frac{2\mathcal F_KB^2u_K^2}{\Delta_{\mathrm{diag}}}
\quad\Longrightarrow\quad
\mathcal E_M^{\mathrm{diag}}\le\eta^2.
$$

The proof uses only $h_M\le h_K$ and the truncation bound $2\mathcal F_KB^2u_K^2/M^2$. The original choice $2Bu_K/P^2<\eta^2$ already guarantees the strict margin; if $\mathcal F_K=0$, the initial check succeeds. This guarantees finite stopping and bounds the rational operation count for constructing each majorant, without giving polynomial complexity in the precision bit length for the whole algorithm.

For the actual $K=3,M=4$ data with $\varepsilon=\beta/P$, we have $S_4=(31P^2)^{-1}\begin{pmatrix}84&-72\\-72&168\end{pmatrix}$. The construction gives $d_4=(156,240)^{\top}/(31P^2)$, hence $c_4=396/(31P^2)<2975/(186P^2)=Bu_4/P^2$. Equality is attained at $x=(1,-1)^{\top}$ in this two-dimensional example, but need not hold in general dimension. These remain **manual derivations, not separately checked in Lean**.

Because $\theta_M^2/(1+\theta_M)\le\min\{\theta_M^2,\theta_M\}$, the bound is quadratic when the omitted energy is small relative to the spectral gap and linear for coarse cutoffs. The budget uses the computed value $\mathcal F_M$ directly; if a rational check gives $\mathcal F_M\le4$, the truncation term is at most $8\theta_M^2/(1+\theta_M)$. In the one-dimensional abstract model $A_M=g$, $R_M=g\theta_M$, the matrix inequality is an equality. This establishes sharpness of that matrix estimate without asserting equality for actual Nyman data. The balancing budget can take $\mathcal D_K=\mathcal D_K^{\mathrm{pos}}$ directly. These are still **manual derivations, not separately checked in Lean**.

**Cellwise updates and a monotone stopping certificate.** The positive-energy budget allows the computed energy to determine the cutoff. Fix $K,g,P$ and the same rational vector $\widehat q$ satisfying the enclosure above. As the integer $M\ge K$ varies, write the finite solution and normalized coefficients as $y_M=-A_M^{-1}\widehat q$ and $r_M=e_1+Zy_M$. Each additional cell adds one positive semidefinite matrix of rank at most one to the Gram matrix. Put

$$
\begin{aligned}
\omega_M&=\frac1{M(M+1)},& \mathsf J_M&=A_M^{-1},&
\ell_M&=v_M^{\top}\mathsf J_Mv_M\ge0,\\
A_{M+1}&=A_M+\omega_Mv_Mv_M^{\top},\\
\mathsf J_{M+1}&=\mathsf J_M-
 \frac{\omega_M\mathsf J_Mv_Mv_M^{\top}\mathsf J_M}{1+\omega_M\ell_M},\\
y_{M+1}&=y_M-
 \frac{\omega_M(v_M^{\top}y_M)\mathsf J_Mv_M}{1+\omega_M\ell_M},\\
\mathcal F_{M+1}&=\mathcal F_M-
 \frac{\omega_M(v_M^{\top}y_M)^2}{1+\omega_M\ell_M}.
\end{aligned}
$$

Multiplying the proposed inverse by $A_{M+1}$ gives the identity matrix. Its denominator is at least $1$, so no additional invertibility test is needed. Right multiplication by $-\widehat q$ gives the solution update, and the quadratic form at $\widehat q$ gives the energy update. Thus, after one exact rational factorization of $A_K$, all updates use rational arithmetic, with $0\le\mathcal F_{M+1}\le\mathcal F_M\le\mathcal F_K$. The formulas also apply when $v_M=0$. Define

$$
\begin{aligned}
c_P&=\frac{2B}{gP^2},&
\mathcal U_M&=\frac{2\mathcal F_M\theta_M^2}{1+\theta_M}+c_P,\\
\|Tr_M-w_*\|_2^2&\le\mathcal U_M,&
\mathcal U_{M+1}&\le\mathcal U_M,&
\lim_{M\to\infty}\mathcal U_M&=c_P.
\end{aligned}
$$

The error bound is the preceding $\mathcal D_K^{\mathrm{pos}}$. Monotonicity follows because both nonnegative factors $\mathcal F_M$ and $\theta_M^2/(1+\theta_M)$ are nonincreasing. The limit follows from $\mathcal F_M\le\mathcal F_K<\infty$ and $\theta_M\to0$. Keeping the anchor approximation fixed is a hypothesis of the energy-decrease argument; changing $\widehat q$ requires a fresh certificate.

For a rational tolerance $\eta>0$, first choose an integer $P\ge1$ with $c_P<\eta^2$, then generate and fix $\widehat q$ by the finite enclosure procedure below. Start at $M=K$, update, and stop when $\mathcal U_M\le\eta^2$. This rational comparison succeeds after finitely many steps: with $\Delta=\eta^2-c_P>0$,

$$
\begin{aligned}
0\le\mathcal U_M-c_P
 &\le\frac{2\mathcal F_KB^2}{g^2M^2},\\
M\ge K,\qquad
M^2&\ge\frac{2\mathcal F_KB^2}{g^2\Delta}
\quad\Longrightarrow\quad\mathcal U_M\le\eta^2.
\end{aligned}
$$

If $\mathcal F_K=0$, the initial check already succeeds. Every candidate retains $a^{\top}r_M=1$, and the balancing bound can use $\mathcal D_K=\mathcal U_M$ at termination. The computable upper bound decreases; no monotonicity of the actual error or equality with that bound is asserted. This cellwise algorithm supplies no polynomial complexity in the precision bit length; the periodic-summation construction below addresses that separately. The updates and stopping argument are **manual derivations, not separately checked in Lean**.

**Retaining the direction of the anchor error box.** The componentwise enclosure contains directional information discarded by a scalar norm bound. Fix the same $\widehat q$ and a rational vector $0\le\varepsilon\le\beta/P$ with $|q-\widehat q|\le\varepsilon$; the original enclosure permits $\varepsilon=\beta/P$. Write $D_\varepsilon=\operatorname{diag}(\varepsilon_2,\ldots,\varepsilon_K)$ and define

$$
\begin{aligned}
\mathcal E_M^{\mathrm{box}}
 &=\max_{\sigma\in\{-1,1\}^{K-1}}
 (D_\varepsilon\sigma)^{\top}\mathsf J_M(D_\varepsilon\sigma)\\
 &=\max_{|e|\le\varepsilon}e^{\top}\mathsf J_Me,\\
0\le\mathcal E_M^{\mathrm{box}}
 &\le\min\{g^{-1},\operatorname{tr}\mathsf J_M\}
       \|\varepsilon\|_{\ell^2}^2
 \le\frac{B}{gP^2}.
\end{aligned}
$$

The second equality follows from convexity of the quadratic form in each coordinate: with the others fixed, moving that coordinate to one of its endpoints can always avoid decreasing the value. Repeating this reaches a vertex, including for zero-width coordinates. The upper bounds use $0\prec\mathsf J_M\preceq g^{-1}I$ and the fact that the largest eigenvalue of a positive definite matrix is at most its trace. Thus finitely many rational vertex values give the exact maximum over the entire error box. Opposite vertices have the same value, so only $2^{K-2}$ sign choices need checking. This count remains exponential in dimension.

Put $\delta=q-\widehat q$. Since $A^{-1}\preceq\mathsf J_M$, we have $\delta^{\top}A^{-1}\delta\le\mathcal E_M^{\mathrm{box}}$. Replacing only the anchor term in the original inverse-energy argument gives

$$
\begin{aligned}
\|Tr_M-w_*\|_2^2&\le\mathcal U_M^{\mathrm{box}},\\
\mathcal U_M^{\mathrm{box}}
 &=\frac{2\mathcal F_M\theta_M^2}{1+\theta_M}
   +2\mathcal E_M^{\mathrm{box}}
 \le\mathcal U_M,\\
\mathcal E_{M+1}^{\mathrm{box}}&\le\mathcal E_M^{\mathrm{box}},&
\mathcal U_{M+1}^{\mathrm{box}}&\le\mathcal U_M^{\mathrm{box}}.
\end{aligned}
$$

Here $\theta_M=B/(gM)$ is retained. With the vertices, error box, and anchor fixed, $\mathsf J_{M+1}\preceq\mathsf J_M$ makes each vertex value nonincreasing, hence also their maximum. Combining this with the preceding monotonicity of $\mathcal F_M$ and the truncation factor proves the last inequality. Since $A_M\to A$ and the inverses are uniformly bounded, taking limits of finitely many vertex values gives $\mathcal E_M^{\mathrm{box}}\downarrow\max_{|e|\le\varepsilon}e^{\top}A^{-1}e$. Thus $\mathcal U_M^{\mathrm{box}}$ converges to twice this maximum. Exactness concerns the whole certified error box; the actual anchor error may be smaller.

Finite stopping also retains a rational budget. If $\Delta_{\mathrm{box}}=\eta^2-2\mathcal E_K^{\mathrm{box}}>0$, then

$$
M\ge K,\qquad
M^2\ge\frac{2\mathcal F_KB^2}{g^2\Delta_{\mathrm{box}}}
\quad\Longrightarrow\quad
\mathcal U_M^{\mathrm{box}}\le\eta^2.
$$

Indeed, the truncation term is at most $2\mathcal F_KB^2/(g^2M^2)$, and the anchor term is at most $2\mathcal E_K^{\mathrm{box}}$. The original condition $c_P<\eta^2$ guarantees this strict margin; the weaker box condition can also be checked directly. If $\mathcal F_K=0$, the initial check succeeds. Every candidate still satisfies $a^{\top}r_M=1$ exactly.

The coordinate box also loses correlations in the anchor calculation itself: one logarithm error propagates along the entire vector $v_j$, so its sign cannot be chosen separately in each coordinate. To retain this information, fix an anchor cutoff $J\ge2$ independently of the Gram cutoff $M$, and take rational $m_j,h_j$ with $h_j\ge0$ and $|\log((j+1)/j)-m_j|\le h_j$. The positive series below supplies these intervals. Write $n=K-1$, $r=J-1+n$, and define

$$
\begin{aligned}
\widehat q
 &=\sum_{j=1}^{J-1}v_j\left(m_j-\frac1{j+1}\right)
      +\frac\beta{2J},\\
U&=\begin{bmatrix}h_1v_1&\cdots&h_{J-1}v_{J-1}
                   &\operatorname{diag}(\beta/(2J))\end{bmatrix},\\
\mathcal Z&=\{Ux:x\in\mathbb R^r,\ |x|\le\mathbf1\},&
\varepsilon&=|U|\mathbf1.
\end{aligned}
$$

Here $U\in\mathbb Q^{n\times r}$ and $|U|$ is entrywise absolute value. The omitted anchor vector $Q_J$ satisfies $0\le Q_J\le\beta/J$, so subtracting its midpoint $\beta/(2J)$ puts it inside the set generated by the last $n$ columns of $U$. Each retained logarithm error is enclosed by its corresponding column. Hence $q-\widehat q\in\mathcal Z\subseteq\{e:|e|\le\varepsilon\}$. The set $\mathcal Z$ is a sum of line segments, called a zonotope. It retains these shared logarithm directions; not every point in it need be realized by the actual logarithms and omitted tail. If $\varepsilon\le\beta/P$ is required, first take $J\ge P$ and then $h_j\le1/[2P(J-1)]$; this suffices since $v_j\le\beta$.

Keep $J,m_j,h_j,\widehat q,U$ fixed throughout the Gram updates. The same coordinate-convexity argument, now applied to the generator parameters, gives

$$
\begin{aligned}
\mathcal E_M^{\mathrm{corr}}
 &=\max_{\sigma\in\{-1,1\}^r}
       (U\sigma)^{\top}\mathsf J_M(U\sigma)
   =\max_{e\in\mathcal Z}e^{\top}\mathsf J_Me,\\
(q-\widehat q)^{\top}A^{-1}(q-\widehat q)
 &\le\mathcal E_M^{\mathrm{corr}}\le\mathcal E_M^{\mathrm{box}},&
\mathcal E_{M+1}^{\mathrm{corr}}&\le\mathcal E_M^{\mathrm{corr}},\\
\mathcal E_M^{\mathrm{corr}}
 &\downarrow\max_{e\in\mathcal Z}e^{\top}A^{-1}e.
\end{aligned}
$$

Indeed, a positive semidefinite quadratic form is convex in each generator parameter, so a maximum occurs at a sign vertex of the parameter box; $U$ need not have full rank, and zero columns are allowed. Set inclusion gives the box comparison, inverse order makes every vertex value nonincreasing, and finitely many vertex limits together with $A_M^{-1}\to A^{-1}$ give the limit. Thus replacing the anchor term $\mathcal E_M^{\mathrm{box}}$ by $\mathcal E_M^{\mathrm{corr}}$ in the preceding inverse-energy certificates preserves their error bounds, monotonicity, and finite-stopping arguments under the corresponding strict margin. All these maxima are rational, but enumerating $2^r$ generator signs can cost more than enumerating coordinate-box vertices; no polynomial complexity is claimed here. Changing the anchor or clipping its midpoint coordinatewise requires a new error set.

The improvement can occur for actual Nyman data. Take $K=3$ and $J=2$. One term of the positive logarithm series gives $2/3\le\log2\le25/36$, so choose $m_1=49/72$, $h_1=1/72$. Then

$$
\begin{aligned}
\widehat q&=\begin{pmatrix}31/144\\49/216\end{pmatrix},&
U&=\begin{pmatrix}1/144&1/8&0\\1/216&0&1/6\end{pmatrix},&
\varepsilon&=\begin{pmatrix}19/144\\37/216\end{pmatrix},\\
\mathcal E_4^{\mathrm{corr}}&=\frac{2401}{2976}
 <\frac{7691}{8928}=\mathcal E_4^{\mathrm{box}}.
\end{aligned}
$$

The box here uses the same midpoint and $\varepsilon$, and $\varepsilon\le\beta/3$. Substitution into the actual $\mathsf J_4$ listed below gives the generator maximum at $(1,1,-1)$ among the $8$ sign choices; the coordinate-box maximum occurs at opposite signs. Their difference is $61/1116$. This strictly compares two certified error sets; it does not determine the unknown actual anchor error or construct an original trial sequence attaining the sharp constant. These correlated enclosures are **manual derivations, not separately checked in Lean**.

For the actual $K=3,M=4$ residue-step matrix, exact arithmetic gives $\mathsf J_4=\frac1{31}\begin{pmatrix}336&-216\\-216&378\end{pmatrix}$. With $\varepsilon=(1/2,2/3)^{\top}/P$, opposite signs maximize the form, giving $\mathcal E_4^{\mathrm{box}}=396/(31P^2)$, strictly below the scalar bound $\min\{24,714/31\}B/P^2=2975/(186P^2)$. The matrix comes from the actual Nyman basis; this computation does not treat the unknown actual anchor error as rational. These box bounds and stopping conclusions are **manual derivations, not separately checked in Lean**.

**Removing the doubled error-box floor.** The factor $2$ in the preceding limit comes from bounding the squared sum of two residuals. Retaining the decomposition $A=A_M+R_M$ separates anchor error and omitted energy without amplification. Put $\delta=q-\widehat q$ and $z=A^{-1}(\delta+R_My_M)$. Expanding two nonnegative squares gives

$$
\begin{aligned}
&\delta^{\top}\mathsf J_M\delta+y_M^{\top}R_My_M
 -(\delta+R_My_M)^{\top}A^{-1}(\delta+R_My_M)\\
&\quad=(\delta-A_Mz)^{\top}\mathsf J_M(\delta-A_Mz)
 +(y_M-z)^{\top}R_M(y_M-z)\ge0.
\end{aligned}
$$

Here $R_M$ may be singular, and need not commute with $A_M$. The constrained error identity and $q+Ay_M=\delta+R_My_M$ identify the third term on the left as the actual direction error. Also, $\mathsf J_M\preceq u_MI$ and $R_M\preceq(B/M)I$ give $R_M\preceq\vartheta_M A_M$. Hence

$$
\begin{aligned}
\mathcal S_M^{\mathrm{box}}
 &=\mathcal E_M^{\mathrm{box}}+\vartheta_M\mathcal F_M,&
\mathcal V_M^{\mathrm{box}}
 &=\min\{\mathcal U_M^{\mathrm{box}},\mathcal S_M^{\mathrm{box}}\},\\
\|Tr_M-w_*\|_2^2
 &\le\mathcal V_M^{\mathrm{box}}\le\mathcal U_M^{\mathrm{box}},&
\mathcal V_{M+1}^{\mathrm{box}}&\le\mathcal V_M^{\mathrm{box}},\\
\lim_{M\to\infty}\mathcal V_M^{\mathrm{box}}
 &=\mathcal E_\infty^{\mathrm{box}}
 :=\max_{|e|\le\varepsilon}e^{\top}A^{-1}e.
\end{aligned}
$$

Monotonicity follows because $\mathcal E_M^{\mathrm{box}}$, $\vartheta_M$, and $\mathcal F_M$ are nonnegative and nonincreasing. Since $\vartheta_M\to0$ and $\mathcal F_M\le\mathcal F_K$, the new branch converges to $\mathcal E_\infty^{\mathrm{box}}$. Taking the minimum with the original branch retains its quadratic truncation bound, including for a zero-width error box. The actual error converges to $\delta^{\top}A^{-1}\delta$: use $y_M\to-A^{-1}\widehat q$ in the exact error identity. Thus $\mathcal E_\infty^{\mathrm{box}}$ is the exact worst limiting error over the perturbations allowed by the fixed box, rather than a lower bound on the actual anchor error.

The anchor margin for finite stopping improves as well. For any computed $M_0\ge K$, if a rational tolerance $\eta>0$ satisfies $\Delta_0:=\eta^2-\mathcal E_{M_0}^{\mathrm{box}}>0$, then

$$
\begin{aligned}
M\ge M_0,\qquad
M&\ge\frac{Bu_{M_0}\mathcal F_{M_0}}{\Delta_0}
\quad\Longrightarrow\quad\mathcal V_M^{\mathrm{box}}\le\eta^2.
\end{aligned}
$$

Indeed, $\mathcal S_M^{\mathrm{box}}\le\mathcal E_{M_0}^{\mathrm{box}}+Bu_{M_0}\mathcal F_{M_0}/M$. If $\mathcal F_{M_0}=0$, the initial check succeeds. Whenever $\eta^2>\mathcal E_\infty^{\mathrm{box}}$, such a finite $M_0$ exists, so cellwise checking terminates. A sufficient precision condition starting from $M_0=K$ is now just $B/(gP^2)<\eta^2$. The anchor and error box must remain fixed throughout, and every candidate still satisfies $a^{\top}r_M=1$ exactly.

For the actual $K=3$ basis, take $P=16$, $\widehat q=(1/7,1/7)^{\top}$, and $\varepsilon=\beta/16$. The logarithm enclosure below with $J=32,m=3$ verifies this anchor enclosure using rational arithmetic. At $M_0=4$, the matrix above gives $\mathcal F_4=282/1519$ and $\mathcal E_4^{\mathrm{box}}=99/1984$. For $\eta=1/4$, the new margin is $25/1984>0$, whereas the old condition $\eta^2>2\mathcal E_4^{\mathrm{box}}$ fails. The new budget is $M\ge51136/217$, so every integer $M\ge236$ meets the tolerance; this does not assert the earliest stopping point. The splitting, limit, and stopping conclusions are **manual derivations, not separately checked in Lean**.

**Correcting the omitted matrix at the cutoff.** For a pair of indices $k,l$, take period $p=\operatorname{lcm}(k,l)$ and write $f_j=v_{j,k}v_{j,l}$, with period mean $\mu$. Starting at the first omitted cell $j=M$, set

$$
\begin{aligned}
S_m&=\sum_{i=0}^{m-1}(f_{M+i}-\mu),&
D_M&=\frac1p\sum_{m=1}^p S_m,\\
E_M&=\max_{0\le m\le p}\left|\sum_{r=1}^m(S_r-D_M)\right|,&
(\widehat R_M)_{kl}&=\frac{\mu}{M}+\frac{D_M}{M(M+1)}.
\end{aligned}
$$

For every integer $M\ge1$, the [omitted Gram tail theorem](lean:D5/S3/Observer/Hilbert/NymanGramTailPhase.actual_gram_tail_bound) gives

$$
\left|(R_M)_{kl}-(\widehat R_M)_{kl}\right|
\le e_{kl}:=\frac{2E_M}{M(M+1)(M+2)}.
$$

The two centerings make both prefix sums return to zero every $p$ steps. Summing by parts twice against the cell masses $1/[j(j+1)]$ gives the first difference at the cutoff, $2/[M(M+1)(M+2)]$, as the error factor. Each entry uses data from a single period.

Take $\eta=\max_k\sum_l e_{kl}$. The operator norm of the symmetric error matrix is at most its maximum absolute row sum, so $R_M\preceq\widehat R_M+\eta I$. If a rational check establishes $\widehat R_M+\eta I\preceq\theta A_M$, the inverse-energy certificate above can use this $\theta$. This matrix argument is a written derivation. The anchor cross-moment has its own enclosure below.

The **restricted spectral-gap test** and the updates after fixing the anchor are logarithm-free. The anchor cross-moment in the stationarity equation still needs an enclosure: for $q=Z^{\top}H_0e_1$, cellwise integration gives

$$
\begin{aligned}
q&=\sum_{j=1}^{\infty}v_j
 \left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
0&\le q-\sum_{j=1}^{M-1}v_j
 \left(\log\frac{j+1}{j}-\frac1{j+1}\right)
 \le\frac\beta M.
\end{aligned}
$$

The second line is entrywise. Write $Q_{M,k}=\int_0^{1/M}\psi_k\rho_1$ and $w_j=\int_0^1 t/(j+t)^2\,dt$. On the reciprocal cell $j$, the anchor factor is $t=\{1/x\}$, so $Q_{M,k}=\sum_{j\ge M}v_{j,k}w_j$. For this profile use the same definitions of $\mu,S_m,D_M,E_M$ as above, with $f_j=v_{j,k}$ and period $p=k$. Since $w_j=\log((j+1)/j)-1/(j+1)$, its tail sums to $H_M-\log M-\gamma$, where $H_M$ is the $M$th harmonic number and $\gamma$ is Euler's constant. For integers $M\ge1$ and coordinates $2\le k\le K$, two summations by parts give the Lean-verified [anchor remainder bound](lean:D5/S3/Observer/Hilbert/NymanAnchorTailPhase.actual_anchor_tail_bound).

$$
\left|Q_{M,k}-\mu(H_M-\log M-\gamma)-D_Mw_M\right|
 \le E_M(w_M-w_{M+1}).
$$

A rational interval follows by taking $c_M=(2M)^{-1}-(12M^2)^{-1}$ and $b_M=(2M^2)^{-1}-2/(3M^3)$. The [digamma expansion and its remainder](https://dlmf.nist.gov/5.11#ii.p1) bound the error of $c_M$ by $1/(120M^4)$. Integrating $0\le(1+z)^{-2}-(1-2z)\le3z^2$ with $z=t/M$ and weight $t/M^2$ bounds the error of $b_M$ by $3/(4M^4)$. The kernel difference gives $0\le w_M-w_{M+1}\le M^{-3}$. The resulting written estimate is

$$
\left|Q_{M,k}-(\mu c_M+D_Mb_M)\right|
 \le \frac{E_M}{M^3}+\frac{\mu/120+3|D_M|/4}{M^4}.
$$

Intersect this interval with $[0,\beta_k/M]$. For fixed $k>1$, the upper endpoint of this omitted-tail interval divided by $\beta_k/M$ tends to $1/4$. The explicit finite bound retains its phase-dependent constants. Adding rational intervals for the retained cells then gives a rational midpoint $\widehat q$ and half-width $\varepsilon$ satisfying $|q-\widehat q|\le\varepsilon$. When each half-width is at most $\beta_k/P$, use these widths in the anchor error box above and keep the midpoint and box fixed during the cellwise Gram updates. For a candidate $r$ with actual nonzero tail moment $s$, write $r/s=e_1+Zy$, so $y_k=r_k/s$. With any $g$ certified above, define

$$
\begin{aligned}
\widehat z&=\widehat q+A_My,&
d&=\varepsilon+\frac{\beta(\beta^{\top}|y|)}M,\\
\mathcal D_K^{\mathrm{step}}
 &=\frac1g\sum_{k=2}^K(|\widehat z_k|+d_k)^2,&
\left\|\frac{Tr}s-w_*\right\|_2^2&\le\mathcal D_K^{\mathrm{step}}.
\end{aligned}
$$

This follows directly from the preceding exact identity: $h/s=q+Ay$, while $|q+Ay-\widehat z|\le d$ and $A^{-1}\preceq g^{-1}I$. The actual step values thus certify the spectral gap, leaving logarithm enclosures only for the anchor moment. Omitted cells, candidate coefficients, and the actual normalization denominator all remain in the error budget. The restricted coefficient budget below can also use $Q_0=1$, $g_Z=g$, and $\mathcal D_K^{\mathrm{step}}$ in place of $\mathcal D_K^{\ker}$. These finite-matrix and direction-error formulas are **manual derivations, not separately checked in Lean**; they supply no dimension-uniform spectral gap or sharp original trial.

**From finite certificates to a terminating rational construction.** The step matrices also generate a direction at any prescribed accuracy. Treating the truncated anchor and zero-tail basis as one Gram system controls the finite minimizer's energy. Fix $K\ge2$ and a rational $0<\eta\le1$, use the explicit basis $Z$, $\beta$, and $A_M$, and take a positive rational $g$ satisfying $A_K\succeq gI$, for example $g_K^{\mathrm{step}}$. Set

$$
\begin{aligned}
B&=\|\beta\|_{\ell^2}^2,& D&=\max\{1,B/g\},\\
P&\ge\max\{1,2D/\eta\},&
M&\ge\max\{K,4D/\eta\},
\qquad P,M\in\mathbb N.
\end{aligned}
$$

First construct a rational anchor approximation $\widehat q$ satisfying the componentwise bounds $0\le\widehat q\le\beta$ and $|q-\widehat q|\le\beta/P$. This has a definite finite procedure: choose an integer $J\ge\max\{2,P\}$, enclose each logarithm with $j<J$ in the anchor series in a rational interval of width at most $1/(PJ)$, and add the omitted interval $[0,\beta/J]$. Each resulting component interval has width at most $2\beta/P$. Intersect it with $[0,\beta]$ and take its midpoint; the intersection contains the true moment because $0\le q\le\beta$. Each logarithm enclosure can itself be generated by finite rational sums: for an integer $m\ge1$,

$$
\begin{aligned}
z_j&=\frac1{2j+1},&
\ell_{j,m}&=2\sum_{r=0}^{m-1}\frac{z_j^{2r+1}}{2r+1},\\
0&\le\log\frac{j+1}{j}-\ell_{j,m}
 \le\frac{2z_j^{2m+1}}{(2m+1)(1-z_j^2)}.
\end{aligned}
$$

This truncates the positive series for $\log((1+z)/(1-z))$ and bounds its remainder by a geometric series. Since $0<z_j\le1/3$, increasing $m$ must reach the required width. All endpoints use rational arithmetic.

The anchor precision and Gram cutoff must enter the energy estimate together. Define the actual moments on the same truncated interval:

$$
\begin{aligned}
q_M&=\int_{1/M}^1\psi(x)\rho_1(x)\,dx,&
h_M&=\int_{1/M}^1\rho_1(x)^2\,dx,\\
\begin{pmatrix}h_M&q_M^{\top}\\q_M&A_M\end{pmatrix}
 &=\int_{1/M}^1
 \begin{pmatrix}\rho_1(x)\\\psi(x)\end{pmatrix}
 \begin{pmatrix}\rho_1(x)&\psi(x)^{\top}\end{pmatrix}dx\succeq0.
\end{aligned}
$$

Here $\psi=(\psi_2,\ldots,\psi_K)^{\top}$. The bounds $0\le\rho_1<1$, the Schur complement, and $A_M\succeq gI$ give $q_M^{\top}A_M^{-1}q_M\le h_M\le1$. Moreover, $|q-q_M|\le\beta/M$ and $|q-\widehat q|\le\beta/P$ imply

$$
\begin{aligned}
\Theta_{P,M}&:=\frac Bg\left(\frac1P+\frac1M\right)^2
 \le\frac{9\eta^2}{16D}\le1,\\
\widehat q^{\top}A_M^{-1}\widehat q
 &\le2q_M^{\top}A_M^{-1}q_M
   +2(\widehat q-q_M)^{\top}A_M^{-1}(\widehat q-q_M)\\
 &\le2+2\Theta_{P,M}\le4.
\end{aligned}
$$

The first line uses $B/g\le D$ and the chosen $P,M$; the second applies the squared-sum bound in the $A_M^{-1}$ inner product. The moment error remains present through $\Theta_{P,M}$ in the joint energy.

Now solve the finite rational system exactly and define

$$
\begin{aligned}
y&=-A_M^{-1}\widehat q,& r&=e_1+Zy,& a^{\top}r&=1,\\
f&=q+Ay=(q-\widehat q)+(A-A_M)y,&
\|Tr-w_*\|_2^2&=f^{\top}A^{-1}f.
\end{aligned}
$$

Here $A_M\succeq gI$ makes the rational system uniquely solvable. The joint energy gives $g\|y\|_{\ell^2}^2\le y^{\top}A_My=\widehat q^{\top}A_M^{-1}\widehat q\le4$. The constrained error identity and the step tail bound therefore yield

$$
\begin{aligned}
\|Tr-w_*\|_2^2
&\le\frac2g\left(\frac{B^2}{M^2}\|y\|_{\ell^2}^2
                         +\frac B{P^2}\right)\\
&\le\frac{8B^2}{g^2M^2}+\frac{2B}{gP^2}
 \le\eta^2.
\end{aligned}
$$

The last step follows from $B/g\le D$, $D\ge1$, and the chosen integers: each term is at most $\eta^2/2$. The truncation term has only quadratic inverse-gap dependence $g^{-2}$, while the anchor-precision term remains $2B/(gP^2)$; the rounded anchor is not assumed to preserve exact Gram positivity. This constructs a direction in finitely many steps for every positive dimension and every positive rational accuracy, with tail moment exactly $1$; for a requested accuracy greater than $1$, first construct at $\eta=1$. For $K=1$, take $r=e_1$ and the error is zero. The balancing bound below can use $\mathcal D_K=\eta^2$. These are **manual derivations, not separately checked in Lean**.


**Rational construction in the precision bit length.** For dimension $K\ge2$ and integer $p\ge1$, a number of bit operations polynomial in $K,p$ suffices to construct a rational vector with tail moment exactly $1$ and direction error at most $2^{-p}$. The preceding finite construction sums the cells up to a cutoff that grows with the reciprocal of the error. Here the residue period of each matrix entry reduces exponentially long sums to finite differences.

Split $1\le j<2^L$ into blocks $[2^s,2^{s+1})$ with $0\le s<L$. For $b_s=3\cdot 2^s/2$, approximate $u^{-2}$ on each block by the rational polynomial

$$
Q_s(u)=\frac1{b_s^2}\sum_{m=0}^{2L+3}(m+1)(1-u/b_s)^m .
$$

For $u=j+t$ with $0\le t\le1$, we have $|1-u/b_s|\le1/3$. The expansion $(1-z)^{-2}=\sum_{m\ge0}(m+1)z^m$ and $m+1\le2^m$ give the cellwise polynomial approximation error $b_s^{-2}2^{-L}$. The weight in a Gram entry is the constant product of two residue factors. The weight in an anchor entry is the residue factor times $t$. Both weights are integrable on $[0,1]$ and bounded by $1$ in absolute value. The [weighted quadrature error theorem](lean:D5/S3/Observer/Hilbert/NymanDyadicQuadrature.dyadic_weighted_prefix_error) applies to any real weights that are interval-integrable and bounded by $1$ in absolute value almost everywhere on each cell. It bounds the cumulative error over $1\le j<2^L$ by $\frac89(1-2^{-L})2^{-L}$.

For the omitted cells $j\ge2^L$, telescoping the cell masses $1/[j(j+1)]$ bounds the tail by $2^{-L}$. Adding the two bounds gives the entrywise error budget $\varepsilon=2^{1-L}$ for $\widehat A,\widehat q$.

Each integrated polynomial is rational in $j$ with degree at most $D=2L+3$. The residue factor in a Gram entry has period $\operatorname{lcm}(k,l)\le K^2$, and the anchor factor has period $k$. For a single residue class, let $F(i)$ be the polynomial evaluated at the $i$th term of the arithmetic progression, indexed from $0$. With the forward difference $\Delta F(i)=F(i+1)-F(i)$, the exact sum is

$$
\sum_{i=0}^{n-1} F(i)=\sum_{m=0}^{D}\binom{n}{m+1}\Delta^m F(0).
$$

This follows by summing the Newton expansion using $\sum_{i=0}^{n-1}\binom{i}{m}=\binom{n}{m+1}$. It takes $D+1$ polynomial evaluations, and each binomial coefficient has at most $(D+1)(L+1)$ bits. The integrated polynomials in each block have common denominator $(3\cdot2^s)^{D+2}(D+2)!$. The residue factor contributes a denominator of at most $K^2$. The counts of blocks, residue classes, and entries are polynomial in $K,L$, as are the bit lengths of the positions, numerators, and denominators in these evaluations.

Write $d=K-1$ and use the weighted Gram inequality above to take $g=(20K^4)^{-1}$. Since $(Zy)_k=y_k$ for $k\ge2$ and $H_K\le K$, we have $A\succeq gI$. Choose $L$ so that $\varepsilon\le 2^{-p}g^2/(5d^2)$, which takes $L=p+O(\log K)$. The entry bounds give $\|\widehat A-A\|_{\mathrm{op}}\le d\varepsilon\le g/2$ and $\|\widehat q-q\|_{\ell^2}\le\sqrt d\,\varepsilon$. Hence $\widehat A\succeq (g/2)I$ and $\|\widehat q\|_{\ell^2}\le2\sqrt d$. Solving $y=-\widehat A^{-1}\widehat q$ exactly gives $\|y\|_{\ell^2}\le4\sqrt d/g$. For $r=e_1+Zy$, the tail moment is exactly $1$ and the stationary residual identity gives

$$
\|Tr-w_*\|_2\le g^{-1/2}\|q+Ay\|_{\ell^2}
\le\varepsilon\sqrt{d/g}\,(1+4d/g)
\le5(d/g)^2\varepsilon\le2^{-p}.
$$

After clearing denominators, fraction-free elimination solves the rational system. Its intermediate integer minors have bit lengths polynomial in $K,L$ by Hadamard's inequality. Combining the block sums and the solve gives polynomial bit complexity in $K,p$. For $K=1$, take $r=e_1$. This **written derivation** applies to the finite-dimensional tail direction and gives $\mathcal D_K=2^{-2p}$ in the balancing error. Constructing an original trial sequence that reaches the sharp constant remains a separate problem. For classical progression sums and integer elimination, see [Báez-Duarte, Balazard, Landreau and Saias, §5](https://arxiv.org/html/math/0306251v1#S5) and [Bareiss](https://doi.org/10.1090/S0025-5718-1968-0226829-0).

For the original rational trial $v\in V_N$, set $\widehat Bv=v-S(v)\widehat w$. Its coefficients remain rational and its tail moment is exactly zero. In the following estimate, $\mathcal D_K$ can be any applicable direction-error bound above. When $\chi\in\mathcal V$, the triangle inequality and $|S(v)|\le\sqrt{R(v)}$ give

$$
\sqrt{R(\widehat Bv)}
\le\left(\sqrt{\frac{\alpha_\infty}{\alpha_K}}
             +\sqrt{\mathcal D_K}\right)\sqrt{R(v)}.
$$

Without $\chi\in\mathcal V$, replacing the square-root ratio by $1/\sqrt{\alpha_K}$ gives an unconditional bound. Thus trials with the finite scaled liminf above need only $K_j\to\infty$ and $\mathcal D_{K_j}\to0$ to retain an attainable sharp upper rate. The existing breakpoint certificate applies directly to the coefficients $c-S(v)r/s$, with $r$ extended by zeros. This finite error certificate for the normalized direction is not separately checked in Lean; it constructs neither an original sharp trial nor a proof of zero simplicity.


**From coefficient conditioning to a finite cutoff.** Apply the full-preconditioning test in dimension $1\le m\le N$, with rational $0<\eta<1/2$ and $U_C/(1-\kappa)\le\eta^2$. It certifies $\|T_mr-u_m\|_2\le\eta$ and the positive rational moment $\gamma=a_m^{\top}r\ge1/2-\eta$. For a rational trial $v_c\in V_N$, extend $r$ by zeros and set $b=c-S(c)r/\gamma$. Then $S(b)=0$ exactly. Write $C_b=1+\|b\|_{\ell^1}$ and define the rational budgets

$$
\begin{aligned}
\mathcal A_m&=\frac{m\|C\|_{\mathrm F}^2}{1-\kappa},&
\|r\|_{\ell^1}^2&\le\mathcal A_m(1+\eta)^2,\\
\mathcal Q_{N,m}&=2(1+\|c\|_{\ell^1})^2
 +\frac{2S(c)^2\mathcal A_m(1+\eta)^2}{\gamma^2},&
C_b^2&\le\mathcal Q_{N,m}.
\end{aligned}
$$

Here $\|C\|_{\mathrm F}^2=\sum_{i,k}C_{ik}^2$. Put $y=C^{-1}r$. Then $\|r\|_{\ell^1}^2\le m\|C\|_{\mathrm F}^2\|y\|_{\ell^2}^2$, while $(1-\kappa)\|y\|_{\ell^2}^2\le\|T_mr\|_2^2\le(\sqrt{\alpha_m}+\eta)^2\le(1+\eta)^2$.

The weighted Gram bound also gives a coefficient budget depending only on dimension. Cauchy–Schwarz gives $\|r\|_{\ell^1}^2\le(\sum_{k=1}^m k^2)\sum_{k=1}^m|r_k/k|^2$, so $\mathcal Q_{N,m}$ can use

$$
\mathcal A_m=20H_m^2\,\frac{m(m+1)(2m+1)}6.
$$

Both choices give $\|r\|_{\ell^1}^2\le\mathcal A_m(1+\eta)^2$, so one can use the smaller value. This still uses the certified direction error $\eta$. Applying $C_b\le1+\|c\|_{\ell^1}+|S(c)|\|r\|_{\ell^1}/\gamma$ and $(x+y)^2\le2x^2+2y^2$ gives the cutoff budget.

The normalized tail direction also admits a coefficient budget using only the restricted spectral gap. Retain $K\ge2$, $Z$, $g_Z$, $r$, and $s=a^{\top}r\ne0$ from the zero-tail test, and define

$$
\begin{aligned}
Q_0&=\min\{1,(\widehat H_0)_{11}+E_{11}\},\\
\mathcal Z_1&=\sum_{j=1}^{K-1}\left(\sum_{i=1}^K|Z_{ij}|\right)^2,\\
\mathcal B_K&=2+\frac{4\mathcal Z_1}{g_Z}
                 (Q_0+\mathcal D_K^{\ker}),&
\left\|\frac r s\right\|_{\ell^1}^2&\le\mathcal B_K.
\end{aligned}
$$

Here $0\le(H_0)_{11}\le Q_0$: the breakpoint enclosure gives the second upper bound, while $0\le\rho_1(x)<1$ gives $(H_0)_{11}\le1$. Thus the rational coarse bound $Q_0=1$ is also available without additional logarithm enclosures. To prove the coefficient bound, put $y_*=-A^{-1}q$ and write $r/s=b_*+Zy=e_1+Z(y_*+y)$. Interior orthogonality and the restricted spectral gap give

$$
\begin{aligned}
g_Z\|y_*\|_{\ell^2}^2
 &\le y_*^{\top}Ay_*=(H_0)_{11}-b_*^{\top}H_0b_*\le Q_0,\\
g_Z\|y\|_{\ell^2}^2
 &\le y^{\top}Ay
 =\left\|\frac{Tr}{s}-w_*\right\|_2^2\le\mathcal D_K^{\ker}.
\end{aligned}
$$

For any real vector $z$, the columnwise triangle inequality and Cauchy–Schwarz give $\|Zz\|_{\ell^1}^2\le\mathcal Z_1\|z\|_{\ell^2}^2$. Apply $\|r/s\|_{\ell^1}^2\le2+2\|Z(y_*+y)\|_{\ell^1}^2$ and the squared-sum bound. For the explicit basis $Z_j=e_j-a_je_1$, we have $\mathcal Z_1=\sum_{j=2}^K(1+1/j)^2$, avoiding the coarser $K\|Z\|_{\mathrm F}^2$. Zero-pad $r/s$ and put $b=c-S(c)r/s$. Then $S(b)=0$ holds exactly, with the rational bound

$$
C_b^2\le\mathcal Q_{N,K}^{\ker}
 :=2(1+\|c\|_{\ell^1})^2+2S(c)^2\mathcal B_K.
$$

For $K=1$, use $r/s=e_1$ and $\mathcal B_1=1$ directly, without a spectral gap for an empty matrix. This budget permits a singular full interior matrix and normalizes by the actual $s$, which need not be positive.

Anchor energy cannot be omitted in an abstract Gram model. For example, fix $a=(1,1/2)^{\top}$, $Z=(-1/2,1)^{\top}$, and $F_0=(e_1,Z)$. For any rational $\lambda>0$, define the positive semidefinite $H_0$ by

$$
F_0^{\top}H_0F_0=
\begin{pmatrix}\lambda^2&-\lambda\\-\lambda&1\end{pmatrix}
$$

Then $A=1$, and $r=b_*=e_1+\lambda Z$, $s=1$ has zero normalized error, yet $\|r\|_{\ell^1}\ge\lambda$. Thus a fixed restricted spectral gap and zero residual alone cannot bound the coefficients uniformly; the growing anchor energy is exactly $(H_0)_{11}=\lambda^2$. These are not interior Gram data of the actual Nyman basis. Its bound $(H_0)_{11}\le1$ supplies the additional information used here. These coefficient and cutoff budgets are also **manual derivations, not separately checked in Lean**.

For the actual Nyman basis, the weighted residual also gives a coefficient bound for the normalized direction. Constrained orthogonality gives
$\|T_Kr/s\|_2^2=\|w_*\|_2^2+\|T_Kr/s-w_*\|_2^2\le2+\mathcal D_K^{\mathrm{wt}}$.
The tail moment of $e_1$ is $1$, so the minimum satisfies $\|w_*\|_2^2\le\|T_Ke_1\|_2^2\le2$. The fractional part on the unit interval is bounded by $1$, and the squared reciprocal tail integrates to $1$. Applying the weighted coefficient bound to $r/s$ gives

$$
\mathcal B_K^{\mathrm{wt}}=20H_K^2\,\frac{K(K+1)(2K+1)}6
   (2+\mathcal D_K^{\mathrm{wt}}),
\qquad
\left\|\frac r s\right\|_{\ell^1}^2\le\mathcal B_K^{\mathrm{wt}} .
$$

The resulting cutoff budget is $\mathcal Q_{N,K}^{\mathrm{wt}}=2(1+\|c\|_{\ell^1})^2+2S(c)^2\mathcal B_K^{\mathrm{wt}}$. This normalization uses the actual nonzero tail moment $s$.

For any positive rational $\delta$, take $\mathcal Q=\mathcal Q_{N,m}$ for full preconditioning, or use whichever of $\mathcal Q_{N,K}^{\ker}$ and $\mathcal Q_{N,K}^{\mathrm{wt}}$ applies to the normalized direction. Choose an integer $M\ge\max\{1,\mathcal Q/\delta\}$. With $A_j(b)=1+\sum_{k\le N}b_k\lfloor j/k\rfloor$, the original breakpoint certificate gives

$$
\begin{aligned}
U_M^{\mathrm{bal}}(b)&=\frac{C_b^2}{M}
       +\sum_{j=1}^{M-1}\frac{A_j(b)^2}{j(j+1)},\\
d_N^2&\le R(b)\le U_M^{\mathrm{bal}}(b),&
0&\le U_M^{\mathrm{bal}}(b)-R(b)\le\frac{\mathcal Q}M\le\delta.
\end{aligned}
$$

The finite systems above construct a normalized tail direction at every positive rational accuracy.

Therefore, first rationalize any original real trial using the preceding budget with squared-error overhead $o(1/\log N_j)$, then choose any $1\le K_j\le N_j$, $K_j\to\infty$, construct the normalized direction in dimension $K_j$ at positive rational accuracy $\eta_j\to0$, and balance; finally, take $C_{b^{(j)}}^2/M_j=o(1/\log N_j)$. This produces zero-tail certificates $U_j$ using only rational arithmetic, with $\liminf_jU_j\log N_j\le L$. The final certificates require no logarithm intervals or additional moment hypothesis on the original trials. The argument supplies finite sufficient checks and a terminating direction construction. An original trial construction attaining $C_{\mathrm{Li}}$ remains open. These are also **manual derivations, not separately Lean-checked**.

For full preconditioning, set $m_j=K_j$. The normalized direction can use $\mathcal Q_{N_j,K_j}^{\ker}$ or $\mathcal Q_{N_j,K_j}^{\mathrm{wt}}$. Given any applicable bound $\mathcal Q_j$, taking $\delta_j=1/N_j$ and $M_j\ge\max\{1,\mathcal Q_j/\delta_j\}$ controls the cutoff overhead. Every budget uses the actual normalization denominator and the original trial moment.

At the boundary $N=0$, both spans are $\{0\}$, so $d_0=\widetilde d_0=1$ and the denominator formula is not used. For $N=1$, the tail-moment constraint forces the sole coefficient to vanish, so $W_1=\{0\}$ and $\widetilde d_1^2=1$, in agreement with the correction formula.
