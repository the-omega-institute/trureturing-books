# Appendix M Arithmetic Windows, Möbius Truncation, and Spectral-Perturbation Proofs {#sec-appendix-m}

In [Section 31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md), we traced the geometric anatomy of the Riemann $\zeta$ function from irreducible prime-arc path integrals ([§31.1.1](ch34-s28-s01-euler-paths.md)) and the critical-line half-density square law ([§31.1.2](ch34-s28-s02-half-density.md)) to the arithmetic `1—3—3—1` concept tower and Weil's explicit duality ([§31.1.3](ch34-s28-s03-explicit-duality.md)), before handing off to arithmetic pivot renormalization in [§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md) and the Hermite–Biehler monotonicity lock in [§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md). The extensive analytic-number-theory proof apparatus built around explicit-formula windows—power sampling and auxiliary primes, Möbius truncation and Fourier recovery, weighted near-collision variance bounds and spectral perturbations, critical Mangoldt gaps, and late-window clusters—is gathered here so the main geometric narrative of [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) remains uninterrupted.

Finite approximation errors provide another kind of window: they restrict the rectangles in which hypothetical zeros could lie. The [annulus certificate in §31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-nyman-beurling-remainder) is most transparent in the Cayley disk. We first turn a trial function's integral into a finite rational certificate, then translate the error threshold back to real part and height, distinguishing endpoints inside the rectangle from limits on its open boundary.

::: {.remark #rem-appm-nyman-zero-tail-rate title="Zero-Tail Balancing and Preservation of the First-Li Rate (Manual derivation)"}
The upper tail can be removed exactly, but convergence to zero and a sharp rate require separate checks. Use the notation of [@prop-ch34-nyman-beurling-frozen-facts]. For $N\ge1$ and real coefficients $c=(c_1,\ldots,c_N)$, put

$$
\begin{aligned}
v_c&=\sum_{k=1}^Nc_k\rho_k,& R(c)&=\|\chi-v_c\|_{L^2(0,\infty)}^2,\\
S(c)&=\sum_{k=1}^N\frac{c_k}{k},&
b_1&=c_1-S(c),\qquad b_k=c_k\quad(2\le k\le N).
\end{aligned}
$$

Then $\sum_kb_k/k=0$, and $v_b=v_c-S(c)\rho_1$ remains in the same $V_N$. Write $r_1=\rho_1|_{(0,1)}$, $a=\|r_1\|_2\le1$ and $u=(\chi-v_c)|_{(0,1)}$. Since $v_c(x)=S(c)/x$ for $x>1$, the exact splitting and balancing estimates are

$$
\begin{aligned}
R(c)&=\|u\|_2^2+|S(c)|^2,\\
R(b)&=\|u+S(c)r_1\|_2^2
\le(1+a^2)R(c)\le2R(c),\\
\left|\sqrt{R(b)}-\sqrt{R(c)}\right|
&\le\sqrt{1+a^2}\,|S(c)|\le\sqrt2\,|S(c)|.
\end{aligned}
$$

The first identity uses $\int_1^\infty x^{-2}dx=1$. For the second, apply the triangle inequality and then Cauchy–Schwarz to $(\|u\|_2,|S(c)|)$ and $(1,a)$. The third uses the reverse triangle inequality on the full half-line and $\|\rho_1\|_2^2=1+a^2$. These are **manual derivations, not separately checked in Lean**. The same balancing mechanism is implemented upstream as `finite_error_split` and `centered_approximation` in [NymanTailCentering](https://github.com/the-omega-institute/trureturing/blob/01dfcc3a5664a780272215e8d52097c685ecbb0b/D5/S3/Observer/Hilbert/NymanTailCentering.lean); that source link does not replace a frozen declaration in this book. For $N=0$, take both vectors as empty sums: $S=0$, $R=1$, and the estimates still hold.

Thus any full-space trial errors tending to zero still tend to zero after balancing. To preserve the first Li constant, a sufficient additional condition on the same real trial sequence is

$$
N_j\ge2,\qquad N_j\longrightarrow\infty,\qquad
\sqrt{\log N_j}\,|S(c^{(j)})|\longrightarrow0.
$$

Multiply the preceding square-root estimate by $\sqrt{\log N_j}$. The two nonnegative scaled error roots differ by a quantity tending to zero, so their squares have the same lower limit, including $+\infty$:

$$
\liminf_j R(b^{(j)})\log N_j
=\liminf_j R(c^{(j)})\log N_j.
$$

This needs the tail-moment condition, without requiring the entire scaled-error sequence to be bounded. The splitting alone gives only $|S(c)|^2\le R(c)$; even bounded scaled errors yield only $|S(c)|\sqrt{\log N}=O(1)$ from this estimate, rather than the required convergence to zero.

**Rational rounding with exact balance.** Balanced real coefficients can still be approximated by rational coefficients while keeping the tail moment exactly zero. Given a balanced real vector $b$ and positive rational tolerance $\eta$, choose rational $B\ge\max\{1,\sqrt{R(b)}\}$ and set $\tau=\min\{1,\eta/[2(2B+1)]\}$. For $N\ge2$, round only the free coordinates $k\ge2$, then define

$$
\sum_{k=2}^N|q_k-b_k|\le\frac\tau2,\qquad
q_1=-\sum_{k=2}^N\frac{q_k}{k}.
$$

Density of the rationals supplies such a $q$. The synthesized difference is $\sum_{k=2}^N(q_k-b_k)(\rho_k-\rho_1/k)$ and has zero upper tail. Each basis function has norm at most $1$ on $(0,1)$, so

$$
\|v_q-v_b\|_2\le\frac32\sum_{k=2}^N|q_k-b_k|\le\tau,
\qquad |R(q)-R(b)|\le2B\tau+\tau^2\le\frac\eta2.
$$

For $N=1$, balance forces $b_1=0$, so take $q_1=0$; for $N=0$, take the empty vector. Now compute $C,A_j$ for this $q$ as in [@rem-appm-nyman-breakpoint-certificate], and choose an integer $M\ge\max\{1,2C^2/\eta\}$. Since $S(q)=0$, that breakpoint certificate reduces exactly to

$$
\begin{aligned}
U_M^{\mathrm{bal}}(q)&=\frac{C^2}{M}
 +\sum_{j=1}^{M-1}\frac{A_j^2}{j(j+1)},\\
d_N^2&\le R(q)\le U_M^{\mathrm{bal}}(q),\\
0&\le U_M^{\mathrm{bal}}(q)-R(q)\le\frac{C^2}{M},\qquad
|U_M^{\mathrm{bal}}(q)-R(b)|\le\eta.
\end{aligned}
$$

The finite certificate contains only rational numbers and needs no logarithm intervals. For a sequence satisfying the tail-moment condition above, take $\eta_j=1/N_j$. This gives balanced rational certificates $U_j=U_{M_j}^{\mathrm{bal}}(q^{(j)})$ in the same dimensions, with $\liminf_jU_j\log N_j$ equal to the original trial sequence's scaled-error lower limit. The extra moment condition here concerns balancing along $\rho_1$; [@rem-appm-nyman-balanced-rank-one] removes it by using the projected tail direction. The original sharp trial sequence required by [@prob-appm-nyman-first-li-subsequence-rate] is still missing, and simplicity remains open.
:::

::: {.remark #rem-appm-nyman-breakpoint-certificate title="Nyman Trial-Error Certificates at Reciprocal Breakpoints (Manual derivation)"}
Use $\chi,\rho_k,V_N,d_N$ from [@prop-ch34-nyman-beurling-frozen-facts]. Fix an integer $N\ge0$, rational coefficients $q_1,\dots,q_N$ and a cutoff integer $M\ge1$, and put

$$
\begin{aligned}
f_q(x)&=\chi(x)-\sum_{k=1}^Nq_k\rho_k(x),\qquad R(q)=\|f_q\|_{L^2(0,\infty)}^2,\\
S&=\sum_{k=1}^N\frac{q_k}{k},\qquad C=1+\sum_{k=1}^N|q_k|,\\
A_j&=1+\sum_{k=1}^Nq_k\left\lfloor\frac jk\right\rfloor\qquad(1\le j<M).
\end{aligned}
$$

Empty sums are zero. Given rational numbers $L_j,H_j$ satisfying

$$
L_j\le\log\frac{j+1}{j}\le H_j,
\qquad
\ell_j=\begin{cases}L_j,&A_jS\ge0,\\H_j,&A_jS<0,\end{cases}
$$

the following rational number bounds the actual trial error:

$$
\begin{aligned}
U_M(q)&=\frac{C^2}{M}+S^2+
\sum_{j=1}^{M-1}\left(\frac{A_j^2}{j(j+1)}+S^2-2A_jS\ell_j\right),\\
d_N^2&\le R(q)\le U_M(q).
\end{aligned}
$$

This is a **manual derivation, not separately checked in Lean**. Approximate computation may select $q$, which is then fixed as a rational vector for certification.

**Proof.** If $1/(j+1)<x<1/j$, then $j<1/x<j+1$. No integer multiple of $k$ lies strictly between these consecutive integers, so $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$. Thus $f_q(x)=A_j-S/x$, and integration on each interval gives

$$
\int_{1/(j+1)}^{1/j}|f_q(x)|^2\,dx
=\frac{A_j^2}{j(j+1)}-2A_jS\log\frac{j+1}{j}+S^2.
$$

The breakpoints form a null set. On the lower tail $0<x<1/M$, the bounds $0\le\rho_k(x)<1$ give $|f_q(x)|\le C$. On the upper tail $x>1$, we have $f_q(x)=-S/x$. Hence

$$
0\le\int_0^{1/M}|f_q(x)|^2\,dx\le\frac{C^2}{M},
\qquad \int_1^\infty|f_q(x)|^2\,dx=S^2.
$$

The sign of $A_jS$ determines the choice of $\ell_j$ that bounds each logarithmic term from above. Adding the intervals and using $\sum_kq_k\rho_k\in V_N$ proves the claim. The same calculation also yields

$$
0\le U_M(q)-R(q)\le\frac{C^2}{M}
+2\sum_{j=1}^{M-1}|A_jS|(H_j-L_j).
$$

For a fixed rational vector $q$, increasing $M$ and then refining the finitely many logarithm intervals therefore approximates the actual trial error from above to any prescribed positive accuracy. $\square$

The logarithm intervals themselves can be generated by finite rational arithmetic. Set $r_j=1/(2j+1)$ and, for any integer $p\ge0$, take

$$
\begin{aligned}
L_{j,p}&=2\sum_{n=0}^{p-1}\frac{r_j^{2n+1}}{2n+1},\\
H_{j,p}&=L_{j,p}+\frac{2r_j^{2p+1}}{(2p+1)(1-r_j^2)}.
\end{aligned}
$$

Integrating the geometric series gives $\log\frac{j+1}{j}=2\sum_{n\ge0}r_j^{2n+1}/(2n+1)$. Its tail is positive; replacing the denominators by $2p+1$ and summing the resulting geometric series gives the bounds above. Here $0<r_j\le1/3$, so the interval width tends to zero as $p\to\infty$. As a boundary check, $q=0$ gives $S=0$, $C=A_j=1$, and telescoping gives $U_M=1/M+\sum_{j<M}1/(j(j+1))=1=R(0)$, including the cases $N=0$ or $M=1$.

**Rational certificates preserve analytic trial rates (manual derivation).** Accuracy for a fixed rational vector does not yet handle trials that change with $N$: coefficient rounding must share the same squared-error budget. Extend the definition of $R(c)$ above to real coefficients $c\in\mathbb R^N$. For every $N\ge1$, such $c$, and positive rational tolerance $\eta$, there are a rational vector $q$ and finite integers $M,p$ such that the certificate using the above $L_{j,p},H_{j,p}$ satisfies

$$
d_N^2\le R(q)\le U_M(q),\qquad
|U_M(q)-R(c)|\le\eta.
$$

First control rounding on the full half-line. Substitute $u=kx$, then use $\rho_1<1$ on $(0,1)$ and $\rho_1=1/x$ on $(1,\infty)$ to obtain

$$
\|\rho_k\|_2^2=\frac{\|\rho_1\|_2^2}{k}\le\frac2k,
\qquad
\left\|\sum_{k=1}^N(q_k-c_k)\rho_k\right\|_2
\le\sum_{k=1}^N|q_k-c_k|\sqrt{\frac2k}
\le2\sum_{k=1}^N|q_k-c_k|.
$$

Choose a rational $B\ge\max\{1,\sqrt{R(c)}\}$ and put

$$
\tau=\min\left\{1,\frac{\eta}{2(2B+1)}\right\},
\qquad |q_k-c_k|\le\frac{\tau}{2N}.
$$

Density of the rationals supplies such a $q$. The norm of the residual difference is at most $\tau$, so expanding their squared norms gives

$$
|R(q)-R(c)|\le2B\tau+\tau^2
\le(2B+1)\tau\le\frac\eta2.
$$

Now compute $C,S,A_j$ from this $q$ and choose an integer $M\ge\max\{1,4C^2/\eta\}$. Set $T_M=\sum_{j=1}^{M-1}|A_jS|$ and choose an integer $p\ge0$ with $9^p\ge6(1+T_M)/\eta$. Since $r_j\le1/3$, every logarithm interval has width

$$
H_{j,p}-L_{j,p}
\le\frac{3}{4(2p+1)9^p}\le\frac{3}{4\cdot9^p}.
$$

The preceding integral remainder estimate therefore gives

$$
0\le U_M(q)-R(q)
\le\frac{C^2}{M}+\frac{3T_M}{2\cdot9^p}
\le\frac\eta2.
$$

Combining the two estimates yields $-\eta/2\le U_M(q)-R(c)\le\eta$, proving the claimed approximation; the upper-tail term $S^2$ is retained throughout. If the original coefficients are complex, taking real parts can only reduce the error: the target and basis functions are real, so $R(c)=R(\operatorname{Re}c)+\|\sum_k\operatorname{Im}(c_k)\rho_k\|_2^2$. Thus restricting to real coefficients loses no attainable upper-bound rate.

In particular, for any real trial sequence with $N_j\to\infty$ and $N_j\ge2$, choose positive rational $\eta_j$ with $\eta_j\log N_j\to0$ (for example, $\eta_j=1/N_j$). The construction gives finite rational certificates $U_j$ in the same dimensions, with

$$
\liminf_{j\to\infty}U_j\log N_j
=\liminf_{j\to\infty}R(c^{(j)})\log N_j.
$$

For fixed $N$, taking the infimum over all rational $q$ and finite $M,p$ likewise gives $\inf U_M(q)=d_N^2$: one direction follows from the certificate bound; for the other, first choose a real trial approaching the distance and then let $\eta\downarrow0$. Rational certification therefore preserves an assumed sharp rate. The trial sequence attaining the first Li mass required by [@prob-appm-nyman-first-li-subsequence-rate] and control of its computational cost remain to be established.
:::

When the tail moment $S=0$, the upper-tail term and every logarithmic term in this integral certificate vanish together. To decide whether this constraint preserves the sharp rate required by the first Li mass, we need the actual cost at the optimal approximant.

::: {.remark #rem-appm-nyman-balanced-rank-one title="The Exact Rank-One Correction for Zero-Tail Nyman Distance (Manual derivation)"}
Use the functions and distances of [@prop-ch34-nyman-beurling-frozen-facts], assuming neither RH nor simplicity throughout this calculation. Work below in the real space $H=L^2((0,\infty),\mathbb R)$: the target and basis functions are real, so imaginary coefficients only increase the squared error, and the real span has the same distance as the original complex span. Define the unit tail vector

$$
t(x)=\begin{cases}0,&0<x<1,\\x^{-1},&x>1.\end{cases}
\qquad \|t\|_2^2=1,\qquad \langle\chi,t\rangle=0.
$$

Endpoint values do not affect the $L^2$ classes. Let $P_N$ be the orthogonal projection onto the real Nyman span, and put

$$
\begin{aligned}
p_N&=P_N\chi,&u_N&=P_Nt,\\
\alpha_N&=\|u_N\|_2^2,&\mu_N&=\langle p_N,t\rangle,\\
W_N&=\{v\in V_N:\langle v,t\rangle=0\},&
\widetilde d_N&=\operatorname{dist}(\chi,W_N).
\end{aligned}
$$

Here $V_N$ denotes the corresponding real span. Since $\rho_k(x)=1/(kx)$ for $x>1$, every $v=\sum_{k\le N}c_k\rho_k$ satisfies $\langle v,t\rangle=\sum_{k\le N}c_k/k$; thus $W_N$ consists exactly of trials with identically zero upper tail. For every $N\ge1$, the exact formulas are

$$
\begin{aligned}
P_{W_N}\chi&=p_N-\frac{\mu_N}{\alpha_N}u_N,\\
\widetilde d_N^2&=d_N^2+\frac{|\mu_N|^2}{\alpha_N},
\qquad \frac12\le\alpha_N\le1.
\end{aligned}
$$

These are **manual derivations, not separately checked in Lean**; the existing frozen projection formula does not automatically give this constrained correction Lean evidence.

**Proof.** For $v\in V_N$, the projection property gives $\langle v,t\rangle=\langle v,u_N\rangle$. Hence $W_N$ is the hyperplane inside $V_N$ perpendicular to $u_N$, and $\langle p_N,u_N\rangle=\mu_N$. To exclude a zero denominator, use $\rho_1\in V_N$, $\langle\rho_1,t\rangle=1$, and

$$
1=|\langle\rho_1,u_N\rangle|^2
\le\|\rho_1\|_2^2\alpha_N\le2\alpha_N.
$$

The last step integrates $0\le\rho_1<1$ on $(0,1)$ and $\rho_1=1/x$ on $(1,\infty)$; contractivity of projection also gives $\alpha_N\le1$. Therefore $p_N-(\mu_N/\alpha_N)u_N\in W_N$, with its difference from $p_N$ perpendicular to $W_N$, while $\chi-p_N$ is perpendicular to all of $V_N$. The two orthogonal decompositions give the stated projection and squared distance. $\square$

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

If the right side is infinite, use $\widetilde d_N\ge d_N$. If it is finite, first take a subsequence realizing that finite lower limit. Then $d_{N_j}\to0$, and monotonicity of $d_N$ forces $d_N\to0$ along the full sequence. The asymptotic factor above now bounds the two lower limits by the same value. This argument does not invoke external RH.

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

Let $N_j\ge2$, $v_j\in V_{N_j}$, $1\le K_j\le N_j$, and $K_j\to\infty$. If $L=\liminf_jR(v_j)\log N_j<\infty$, then $v_j\to\chi$ along a subsequence realizing that lower limit, hence $\chi\in\mathcal V$, without external RH. Thus $\liminf_jR(B_{N_j,K_j}v_j)\log N_j\le L$. Neither monotonicity of $K_j$ nor comparability of $\log K_j$ and $\log N_j$ is required; for example, $K_j=\max\{1,\lfloor\log\log N_j\rfloor\}$ suffices. This preserves attainable upper bounds, rather than an identity of arbitrary trial lower limits: $B_{N,K}(v+a u_K)=B_{N,K}v$. If the original upper bound attains $C_{\mathrm{Li}}$, the Burnol lower bound below separately pins the balanced sequence's scaled-error lower limit to that constant; the original sharp upper bound remains a hypothesis.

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

Thus, for the preceding trials with finite scaled-error lower limit, certifying $\mathcal E_{N_j}\to0$ along dimensions tending to infinity suffices to retain a sharp attainable upper bound without computing $P_N\chi$. No gap uniform in dimension is supplied: $g,\ell,\sigma$ may shrink, and candidate coefficients and changes of basis amplify the Gram enclosure error. All these factors must remain in the accuracy budget. The Gram certification stage uses rational logarithm enclosures; it is the balanced trial-error certificate that has no logarithmic terms. These residual and enclosure formulas remain manual derivations, not separately checked in Lean.

For every positive tolerance $\varepsilon_N$, such approximation exists within rational coefficients: if $u_N=\sum_{k\le N}z_k\rho_k$, choose rational $r_k$ using the preceding synthesis norm bound so that $\sum_k|r_k-z_k|\sqrt{2/k}\le\varepsilon_N$, and set $\widehat u_N=\sum_kr_k\rho_k$. When the original trial coefficients $c_k$ are also rational, $\gamma_N=\sum_kr_k/k$ is a strictly positive rational number. Hence $b_k=c_k-S(v)r_k/\gamma_N$ are rational and satisfy $\sum_kb_k/k=0$ exactly. Writing $C_b=1+\sum_k|b_k|$ and $A_j(b)=1+\sum_kb_k\lfloor j/k\rfloor$, the original integral certificate becomes

$$
\begin{aligned}
U_M^{\mathrm{bal}}(b)&=\frac{C_b^2}{M}
       +\sum_{j=1}^{M-1}\frac{A_j(b)^2}{j(j+1)},\\
d_N^2&\le R(\widehat B_Nv)\le U_M^{\mathrm{bal}}(b),\\
0&\le U_M^{\mathrm{bal}}(b)-R(\widehat B_Nv)\le\frac{C_b^2}{M}.
\end{aligned}
$$

Therefore, first rationalize any original real trial using the preceding budget with squared-error overhead $o(1/\log N_j)$, then choose $\varepsilon_{N_j}\to0$ and balance by exact normalization, and finally take $C_{b^{(j)}}^2/M_j=o(1/\log N_j)$. This produces zero-tail certificates $U_j$ using only rational arithmetic, with $\liminf_jU_j\log N_j\le L$. The final certificates require no logarithm intervals or additional moment hypothesis on the original trials. The argument supplies finite sufficient checks and approximation existence, without a complexity bound for the projection as the dimension grows or the original trial construction attaining $C_{\mathrm{Li}}$. These are also **manual derivations, not separately Lean-checked**.

At the boundary $N=0$, both spans are $\{0\}$, so $d_0=\widetilde d_0=1$ and the denominator formula is not used. For $N=1$, the tail-moment constraint forces the sole coefficient to vanish, so $W_1=\{0\}$ and $\widetilde d_1^2=1$, in agreement with the correction formula.
:::

With or without the zero-tail constraint, the integral certificate supplies the $U$ needed by the rectangle criterion below: once the finite rational computation of $U_M(q)$ meets the relevant threshold, it excludes that region. The certificate alone does not guarantee that any specified $q,M$ meets the threshold.

::: {.remark #rem-appm-nyman-rectangle-infimum title="Nyman Rectangle Thresholds for Any Positive Lower Height (Manual derivation)"}
Put $b=\tfrac12+\delta$, where $0<\delta<\tfrac12$, and let $0<h\le T$. On the geometric region

$$
\mathcal R_{\delta,h,T}=\{\beta+i\gamma:b\le\beta<1,\ h\le|\gamma|\le T\}
$$

define

$$
\begin{aligned}
F(\beta,\gamma)&=\frac{(2\beta-1)((1-\beta)^2+\gamma^2)}{(\beta^2+\gamma^2)^2},\\
K(\delta,T)&=\frac{2\delta((\tfrac12-\delta)^2+T^2)}{((\tfrac12+\delta)^2+T^2)^2},
\qquad B(h)=\frac{h^2}{(1+h^2)^2}.
\end{aligned}
$$

Item 4 of [@prop-ch34-nyman-beurling-frozen-facts] guarantees that a nontrivial zero $\rho=\beta+i\gamma$ in this region would force $d_N^2\ge F(\beta,\gamma)$ for every $N\ge0$. The following optimization of that geometric floor is a **manual derivation, not separately checked in Lean**:

$$
\inf_{\mathcal R_{\delta,h,T}}F=\min\{K(\delta,T),B(h)\}>0.
$$

If $K(\delta,T)\le B(h)$, the minimum is attained exactly at $\beta=b$, $|\gamma|=T$. If $B(h)<K(\delta,T)$, the infimum is not attained and is approached as $\beta\uparrow1$ with $|\gamma|=h$. Consequently, after certifying $d_N^2\le U$ for some finite $N$, either of the following conditions excludes nontrivial zeros from this rectangle:

$$
\begin{cases}
U<K(\delta,T),&K(\delta,T)\le B(h),\\
U\le B(h),&B(h)<K(\delta,T).
\end{cases}
$$

**Proof.** Set $y=(2\beta-1)/(\beta^2+\gamma^2)$, so that $F=y(1-y)$. Write $y_-=2\delta/(b^2+T^2)$ and $y_+=1/(1+h^2)$. Direct cross multiplication gives

$$
\begin{aligned}
y-y_-&=\frac{(\beta-b)(\beta+b-2\beta b+2T^2)+(2b-1)(T^2-\gamma^2)}{(\beta^2+\gamma^2)(b^2+T^2)}\ge0,\\
y_+-y&=\frac{(1-\beta)^2+2h^2(1-\beta)+(\gamma^2-h^2)}{(1+h^2)(\beta^2+\gamma^2)}>0.
\end{aligned}
$$

In the first identity, $\beta+b-2\beta b=\beta(1-b)+b(1-\beta)>0$, so equality holds exactly at $\beta=b$, $|\gamma|=T$. Thus $0<y_-\le y<y_+<1$, with $K=y_-(1-y_-)$ and $B=y_+(1-y_+)$. The identity

$$
K-B=(y_--y_+)(1-y_--y_+)
$$

shows that $K\le B$ is equivalent to $y_-+y_+\le1$. In this case,

$$
F-K=(y-y_-)(1-y-y_-)\ge0,
$$

where the second factor is strictly positive, so equality holds exactly at the stated rectangle endpoints. If $B<K$, then $y_-+y_+>1$ and

$$
F-B=(y_+-y)(y+y_+-1)>0.
$$

Keeping $|\gamma|=h$ and taking $\beta\uparrow1$ gives $y\to y_+$ and $F\to B$. This proves the infimum and its attainment classification; combining it with $F\le d_N^2\le U$ gives the exclusion conditions. $\square$

The open boundary allows $U=B(h)$ in the second case. The first case, including $K=B$, still requires a strict inequality because the geometric floor attains equality inside the rectangle. Optimality here concerns $F$ alone; it does not assert that actual distances or zeros attain these geometric values. A squared-error upper bound from any finite trial coefficients still suffices for $U$, without computing the optimal projection.

For example, $\delta=h=\tfrac14$, $T=2$ gives $B=\tfrac{16}{289}<K=\tfrac{520}{5329}$, so $U\le\tfrac{16}{289}$ already excludes this rectangle. This is only a threshold example; no trial error reaching it has been computed here. Taking $h=1$ gives $y_+=\tfrac12$ and hence always $K<B$, recovering the upper-height endpoint threshold. Conversely, $B(h)\to0$ as $h\downarrow0$, so removing the positive lower height does not preserve a uniform positive threshold.
:::

A concrete rational trial now reaches an exclusion threshold, making the connection between a residual certificate and zero geometry accessible by hand.

::: {.example #ex-appm-nyman-rational-trial title="A Three-Term Rational Trial Certificate (Manual derivation)"}
With $\chi,\rho_k,d_N$ as in [@prop-ch34-nyman-beurling-frozen-facts], take

$$
\begin{aligned}
q&=(-1,1,\tfrac32),& v&=-\rho_1+\rho_2+\tfrac32\rho_3,\\
S&=\sum_{k=1}^3\frac{q_k}{k}=-1+\tfrac12+\tfrac12=0,&
R&=\int_0^\infty|\chi(x)-v(x)|^2\,dx.
\end{aligned}
$$

The integrals, finite sums, and exclusion steps below are **manual derivations, not separately checked in Lean**. For $x>1$, $v(x)=S/x=0$, so that tail vanishes exactly. On $1/(j+1)<x<1/j$ with $j\ge1$, we have $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$, giving

$$
\begin{aligned}
\chi(x)-v(x)&=1-S/x+\sum_{k=1}^3q_k\lfloor j/k\rfloor=A_j,\\
A_j&=1-j+\lfloor j/2\rfloor+\tfrac32\lfloor j/3\rfloor,\\
A_{j+6}&=A_j,\qquad (A_0,A_1,A_2,A_3,A_4,A_5)=(1,0,0,\tfrac12,\tfrac12,-\tfrac12).
\end{aligned}
$$

The breakpoints form a null set. Take $M=256$ and use $|\chi-v|\le1+\sum_k|q_k|=\tfrac92$ to bound the part $0<x<1/M$. This gives a certificate involving rational numbers alone:

$$
\begin{aligned}
I_{256}&=\sum_{j=1}^{255}\frac{A_j^2}{j(j+1)},\\
d_3^2&\le R\le U_{256}:=I_{256}+\frac{81}{1024}.
\end{aligned}
$$

The threshold comparison needs no large denominator for the finite sum. Put $w_j=1/(j(j+1))$. The first six terms sum to $11/168$. Every full block of six starting at $j=6m+1$ has the increasing square sequence $(0,0,\tfrac14,\tfrac14,\tfrac14,1)$, whose mean is $7/24$, while $w_j$ decreases. For the block entries $a_i=A_{6m+i}^2$ and $w_{6m+i}$,

$$
\sum_{i=1}^6a_iw_{6m+i}-\frac7{24}\sum_{i=1}^6w_{6m+i}
=\frac16\sum_{1\le i<k\le6}(a_i-a_k)(w_{6m+i}-w_{6m+k})\le0.
$$

The indices $j=7$ through $252$ form full blocks. The final three squares, at $j=253,254,255$, are $0,0,\tfrac14$, each at most $7/24$. Using $w_j=1/j-1/(j+1)$ gives

$$
\begin{aligned}
I_{256}&\le\frac{11}{168}+\frac7{24}\left(\frac17-\frac1{256}\right)<\frac3{28},\\
U_{256}&<\frac3{28}+\frac{81}{1024}=\frac{1335}{7168}<\frac3{16}.
\end{aligned}
$$

Item 4 of [@prop-ch34-nyman-beurling-frozen-facts] therefore excludes zeros with $\tfrac12<\operatorname{Re}\rho<1$ and $\tfrac14\le|1-1/\rho|^2\le\tfrac34$: that annulus would force $d_3^2\ge\tfrac3{16}$. For the rectangle interpretation take $\delta=\tfrac14$, $h=\tfrac34$, $T=1$. Then $K=\tfrac{136}{625}<B=\tfrac{144}{625}$ and $U_{256}<\tfrac3{16}<K$, so [@rem-appm-nyman-rectangle-infimum] excludes nontrivial zeros with $\tfrac34\le\operatorname{Re}\rho<1$ and $\tfrac34\le|\operatorname{Im}\rho|\le1$, including the stated closed boundaries. This is a teaching example at low height, showing how a finite rational residual invokes a zero-induced floor. Its evidence covers the stated regions; a single finite certificate provides local exclusion.
:::

Finite error certificates constrain the locations of zeros. As the dimension tends to infinity, the leading error rate also constrains the multiplicity at each location. This connects Nyman approximation and Li mass to the simplicity problem that remains open after RH.

To compare a finite zero family with the total mass, first record a counting bound that retains analytic multiplicities and requires no RH assumption.

::: {.proposition #prop-appm-explicit-unit-zero-count title="An Explicit Zero Count in a Unit Ordinate Window" lean="D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit"}
Let $N_\zeta(a,b)$ be the sum of analytic multiplicities of all nontrivial $\zeta$ zeros with $a<\operatorname{Im}\rho\le b$. For every real $t$ with $4\le|t|$,

$$
N_\zeta(t,t+1)\le128\log(|t|+3).
$$
:::

::: proof
A Jensen disk estimate first bounds the multiplicity sum in the same window with $\operatorname{Re}\rho\ge1/2$ by $64\log(|t|+3)$. The reflection $\rho\mapsto1-\bar\rho$, preserving ordinate and multiplicity, then covers the whole critical strip. The window is open on the left and closed on the right; the coefficient $128$ requires no simplicity assumption. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-appm-burnol-li-multiplicity-penalty title="The Burnol–Li Multiple-Zero Penalty and Subsequence Rates (Literature and manual derivation)"}
Use the full-space distance $d_N$ from [@prop-ch34-nyman-beurling-frozen-facts]. First use the externally verified RH ([@conj-riemann-hypothesis]). Let $\mathcal Z$ be the set of distinct nontrivial zeros, including both signs of the imaginary part, and let $m_\rho\ge1$ be the analytic multiplicity. The frozen mass identity in items 2–3 of [@prop-ch34-li-sagitta-frozen], together with $\rho(1-\rho)=|\rho|^2$, gives the manual consequence

$$
C_{\mathrm{Li}}:=2\lambda_1
=2+\gamma_{\mathrm{EM}}-\log(4\pi)
=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2}.
$$

**A numerical Li tail from unit windows (manual derivation).** For any real $H\ge4$, define

$$
\mathcal R(H):=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}.
$$

The positive-ordinate windows $(H+j,H+j+1]$, $j=0,1,\ldots$, partition $(H,\infty)$ without omissions or overlaps. By [@prop-appm-explicit-unit-zero-count], each contains total multiplicity at most $128\log(H+j+3)$. In that window $|\rho|^2\ge(\operatorname{Im}\rho)^2>(H+j)^2$, and conjugate pairing supplies a further factor $2$, so

$$
\mathcal R(H)\le256\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^2}.
$$

Set $f(x)=\log(x+3)/x^2$. For $x\ge4$, we have $f(x)>0$ and $f'(x)=[x/(x+3)-2\log(x+3)]/x^3<0$. Hence the series is at most $f(H)+\int_H^\infty f(x)\,dx$. Integration by parts gives

$$
\begin{aligned}
\int_H^\infty f(x)\,dx
 &=\frac{\log(H+3)}H+\frac13\log\left(1+\frac3H\right),\\
\mathcal R(H)\le V_H
 &:=256\left[\frac{(H+1)\log(H+3)}{H^2}
       +\frac13\log\left(1+\frac3H\right)\right]\\
 &\le\frac{256}H\left[\left(1+\frac1H\right)\log(H+3)+1\right].
\end{aligned}
$$

The last step uses $\log(1+u)\le u$. The entire $j=0$ window is retained: zeros exactly at $H$ belong to the finite part, and zeros at $H+j+1$ occur in that window only. The bound $V_H$ needs only $H$, with no unknown low-height counting constant. The tail bound itself also requires no RH assumption; RH enters the identification of the total mass with $C_{\mathrm{Li}}$ above.

Decimal logarithm calculations can also be avoided. If $H=2^k$ for an integer $k\ge2$, then $H+3<2^{k+1}$ and $\log2<1$, whence

$$
\mathcal R(2^k)<256\left(\frac{k+2}{2^k}
                              +\frac{k+1}{2^{2k}}\right).
$$

For example, at $H=2^{27}=134217728$ the right-hand side is $7424/H+7168/H^2<7425/H<1/10001$. The final strict comparison is the integer inequality $7425\cdot10001=74257425<134217728$. This is a conservative numerical tail certificate. Under the critical-line localization used above, a conjugate pair of zeros of multiplicity at least $2$ at any height $0<\tau\le100$ contributes at least $4/(1/4+\tau^2)>4/10001$ to $E$ below, so the high-zero tail is smaller than one quarter of that extra cost. If $F_H$ denotes all distinct nontrivial zeros with $|\operatorname{Im}\rho|\le H$ and contains such a pair, then

$$
\begin{aligned}
\sum_{\rho\in F_H}\frac{m_\rho^2}{|\rho|^2}
 &=C_{\mathrm{Li}}-\mathcal R(H)
 +\sum_{\rho\in F_H}\frac{m_\rho(m_\rho-1)}{|\rho|^2}\\
 &>C_{\mathrm{Li}}+\frac3{10001}.
\end{aligned}
$$

This complete mathematical finite set is not a certified complete zero table: omitted low zeros or truncated analytic multiplicities in an actual certificate must still be charged separately. The displayed tail bound estimates linear-multiplicity mass; the squared-multiplicity tail is controlled separately below, while a matching arithmetic approximation upper bound remains unavailable here. The integral and numerical comparisons above are manual derivations, not separately checked in Lean.

**The literature input.** J.-F. Burnol, *A lower bound in an approximation problem involving the zeros of the Riemann zeta function*, *Adv. Math.* **170**(1), 56–70, 2002, Theorem 1.3 ([fixed preprint math/0103058v2](https://arxiv.org/abs/math/0103058v2), DOI [10.1006/aima.2001.2066](https://doi.org/10.1006/aima.2001.2066)), treats the continuous-dilation space $\mathcal B_a=\operatorname{span}_{\mathbb C}\{x\mapsto\{\theta/x\}:a\le\theta\le1\}$ and distance $D(a)=\operatorname{dist}(\chi,\mathcal B_a)$. Since $V_N\subseteq\mathcal B_{1/N}$, we have $d_N\ge D(1/N)$. Squaring his nonnegative lower bound and taking the lower limit along $a=1/N$ gives

$$
L:=\liminf_{N\to\infty}d_N^2\log N
\ \ge\ \sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

This is a **manual application of a literature result, not separately checked in Lean**. The distance is always in $L^2(0,\infty)$. For real trial coefficients, the error $|\sum_{k\le N}q_k/k|^2$ on $x>1$ must be retained, as in [@rem-appm-nyman-breakpoint-certificate]; the smaller error integrated only over $(0,1)$ cannot replace it.

**The exact additional cost of multiplicity (manual derivation).** Define the nonnegative extended real number

$$
E:=\sum_{\rho\in\mathcal Z}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

Then $L\ge C_{\mathrm{Li}}+E$, and $E=0$ if and only if every zero is simple. No prior convergence assumption on the squared-multiplicity sum is needed. Fix a finite set $F\subset\mathcal Z$. For any finite $G$ containing $F$,

$$
L\ge\sum_{\rho\in G}\frac{m_\rho^2}{|\rho|^2}
\ge\sum_{\rho\in G}\frac{m_\rho}{|\rho|^2}
+\sum_{\rho\in F}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

First let $G$ exhaust the zeros, so the first term tends to the finite number $C_{\mathrm{Li}}$, then take the supremum over $F$. All summands are nonnegative and their denominators are strictly positive; hence $E=0$ forces precisely $m_\rho=1$ for every zero.

**Squared-multiplicity tails and finite truncation of the total defect (manual derivation).** The same multiplicity convention also gives a computable convergence rate. By [@prop-appm-explicit-unit-zero-count], for $x\ge4$, the total analytic multiplicity in $(x,x+1]$ is at most $128\log(x+3)$, without RH or simplicity. For any real $H\ge4$, put

$$
\begin{aligned}
\mathcal E(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(m_\rho-1)}{|\rho|^2},\\
\mathcal S_2(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho^2}{|\rho|^2},\qquad \ell_H:=\log(H+3).
\end{aligned}
$$

In each positive-ordinate window $(H+j,H+j+1]$, let $M_j$ be the total multiplicity. Nonnegativity gives $\sum m_\rho^2\le M_j^2\le128^2\log^2(H+j+3)$. Also $|\rho|^2>(H+j)^2$, so conjugate pairing yields

$$
0\le\mathcal E(H)\le\mathcal S_2(H)
\le32768\sum_{j=0}^\infty
 \frac{\log^2(H+j+3)}{(H+j)^2}.
$$

The function $f_2(x)=\log^2(x+3)/x^2$ is positive and decreasing for $x\ge4$, since
$f_2'(x)=2\log(x+3)[x/(x+3)-\log(x+3)]/x^3<0$. For $x\ge H$, we also have $\log(x+3)\le\ell_H+\log(x/H)$. Substitute $x=Hu$ and use $\int_1^\infty u^{-2}(\log u)^r\,du=r!$ for $r=0,1,2$, by successive integrations by parts, to obtain

$$
\begin{aligned}
\int_H^\infty f_2(x)\,dx
 &\le\frac{\ell_H^2+2\ell_H+2}{H},\\
\mathcal S_2(H)\le W_H
 &:=32768\left[\frac{\ell_H^2}{H^2}
       +\frac{\ell_H^2+2\ell_H+2}{H}\right].
\end{aligned}
$$

The series comparison retains $f_2(H)$ and hence the entire first window; zeros exactly at $H$ belong only to the finite part. We have $W_H=O(\log^2 H/H)\to0$, and this tail bound requires no critical-line localization. There are only finitely many distinct zeros at bounded height, so both the total squared-multiplicity sum and $E$ are finite real numbers. Under the RH localization used above, the Burnol–Li decomposition therefore becomes an equality of convergent series, $\sum_{\rho\in\mathcal Z}m_\rho^2/|\rho|^2=C_{\mathrm{Li}}+E$.

If $E_H:=\sum_{|\operatorname{Im}\rho|\le H}m_\rho(m_\rho-1)/|\rho|^2$, then $E_H\le E\le E_H+W_H$. For example, for integers $k\ge2$, the inequality $\ell_{2^k}<k+1$ gives

$$
W_{2^k}<32768\left[
 \frac{(k+1)^2}{2^{2k}}+\frac{(k+2)^2+1}{2^k}\right].
$$

At $H=2^{40}$, the right side is $1765/2^{25}+1681/2^{65}<1766/2^{25}<1/10001$; the last step is the integer comparison $1766\cdot10001=17661766<33554432$. This gives an explicit truncation error for the total defect. Computing $E_H$ still requires certification of the finite zero table's completeness and actual analytic multiplicities; omitted low zeros or understated multiplicities cannot be charged to $W_H$. Even if that complete finite table contains only simple zeros, it yields only $E\le W_H$ and does not exclude multiple zeros higher up. These tail and convergence arguments are manual derivations, not separately checked in Lean; the distance upper bound attaining $C_{\mathrm{Li}}$ remains the open condition below.

**Separating localization and multiplicity without RH (manual derivation).** For this spectral calculation, drop critical-line localization and let $\mathcal Z$ contain the distinct nontrivial zeros throughout the critical strip, with their actual analytic multiplicities. Write the two convergent positive masses as

$$
S_1:=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2},
\qquad
S_2:=\sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

Their convergence follows from the unconditional tails above, and $E=S_2-S_1$. The unconditional first Li mass formula is instead
$C_{\mathrm{Li}}=\sum_\rho m_\rho/[\rho(1-\rho)]$, from items 2–3 of [@prop-ch34-li-sagitta-frozen]; replacing $\rho(1-\rho)$ termwise by $|\rho|^2$ requires localization. After reflection, the difference between the two linear masses is exactly a nonnegative localization defect:

$$
\begin{aligned}
D_{\mathrm{off}}
 &:=\frac12\sum_{\rho\in\mathcal Z}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2},\\
S_1-C_{\mathrm{Li}}&=D_{\mathrm{off}},\qquad
S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}\ge0.
\end{aligned}
$$

**Proof.** Write $\rho=\beta+i\gamma$, $A=|\rho|^2$ and $B=|1-\rho|^2$. A common denominator gives

$$
\begin{aligned}
\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{\beta(1-\beta)+\gamma^2}{AB}>0,\\
\frac12\left(\frac1A+\frac1B\right)
 -\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{(1-2\beta)^2}{2AB}.
\end{aligned}
$$

The multiplicity-preserving reflection $\rho\mapsto1-\bar\rho$ exchanges $A,B$, so $\sum_\rho m_\rho/B=S_1$. The frozen `HasSum` makes the complex Li series absolutely convergent; the nonnegative series on the right is also dominated by $\frac12\sum_\rho m_\rho(A^{-1}+B^{-1})=S_1$. Summing and taking real parts gives $S_1-C_{\mathrm{Li}}=D_{\mathrm{off}}$; adding $S_2-S_1=E$ gives the second identity. $\square$

Thus $D_{\mathrm{off}}=0$ exactly when every nontrivial zero is on the critical line, whereas $E=0$ exactly when every zero is simple. Equality $S_2=C_{\mathrm{Li}}$ holds if and only if both conditions hold; under the RH already used in the text, the remaining gap is precisely $E$. This separates an independent localization mechanism from the subsequent simplicity problem, without proving equality.

The decomposition also retains finite certificates. For any $H\ge4$, let $F_H$ be the complete finite set of all zeros with $|\operatorname{Im}\rho|\le H$, with their actual multiplicities, and let $E_H,D_{\mathrm{off},H}$ be the corresponding truncations. Both $F_H$ and its complement are reflection invariant, and the real Li kernel above is positive, so

$$
\begin{aligned}
0&\le (S_2-C_{\mathrm{Li}})-(E_H+D_{\mathrm{off},H})\\
 &=\sum_{\rho\notin F_H}\frac{m_\rho^2}{|\rho|^2}
 -\sum_{\rho\notin F_H}m_\rho\operatorname{Re}\frac1{\rho(1-\rho)}
 \le W_H.
\end{aligned}
$$

The same $W_H$ therefore controls the total defect unconditionally; a finite table containing no multiple or off-line zeros does not make the total defect vanish. The algebra, reflected summation and truncation comparison are manual derivations, not separately checked in Lean; no matching distance upper bound is supplied.

**A faster tail for the localization defect (manual derivation).** The two components of the total defect need not share the same truncation budget. Still assuming neither RH nor simplicity, put

$$
\mathcal D_{\mathrm{off}}(H):=D_{\mathrm{off}}-D_{\mathrm{off},H}
=\frac12\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2}.
$$

For $\rho=\beta+i\gamma$, the strip condition $0<\beta<1$ gives $(1-2\beta)^2\le1$ and $|\rho|^2|1-\rho|^2\ge\gamma^4$. The factor $2$ from conjugate pairing cancels the defining $1/2$, so [@prop-appm-explicit-unit-zero-count] yields

$$
0\le\mathcal D_{\mathrm{off}}(H)
\le128\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^4}\qquad(H\ge4).
$$

Analytic multiplicities still enter linearly; each window's total multiplicity need not be squared. The function $f_4(x)=\log(x+3)/x^4$ is positive and decreasing for $x\ge4$, since $f_4'(x)=[x/(x+3)-4\log(x+3)]/x^5<0$. Retaining $\ell_H=\log(H+3)$ and $\log(x+3)\le\ell_H+\log(x/H)$ for $x\ge H$, keep the first window and integrate:

$$
\begin{aligned}
\int_H^\infty f_4(x)\,dx
 &\le\frac1{H^3}\int_1^\infty
       \frac{\ell_H+\log u}{u^4}\,du
 =\frac{\ell_H/3+1/9}{H^3},\\
\mathcal D_{\mathrm{off}}(H)\le Z_H
 &:=128\left[\frac{\ell_H}{H^4}
              +\frac{\ell_H/3+1/9}{H^3}\right]
 =O\!\left(\frac{\log H}{H^3}\right).
\end{aligned}
$$

The integrals $\int_1^\infty u^{-4}\,du=1/3$ and $\int_1^\infty u^{-4}\log u\,du=1/9$ follow by direct integration and one integration by parts. The windows remain left-open and right-closed, $(H+j,H+j+1]$; zeros exactly at height $H$ belong only to the finite part. At $H=256=2^8$, the inequality $\ell_{256}<9$ gives a fully rational certificate:

$$
\mathcal D_{\mathrm{off}}(256)\le Z_{256}
<128\left[\frac9{2^{32}}+\frac{28}{9\cdot2^{24}}\right]
=\frac{7249}{301989888}<\frac1{40000}.
$$

The last step is the integer comparison $7249\cdot40000=289960000<301989888$. Thus $D_{\mathrm{off},H}\le D_{\mathrm{off}}\le D_{\mathrm{off},H}+Z_H$, while the multiplicity component retains $E_H\le E\le E_H+W_H$; its conservative envelope decays only as $O(\log^2 H/H)$. The faster localization tail comes from the defect kernel's two squared-modulus denominators and supplies no corresponding error rate for simplicity. Computing the finite parts still requires a certified complete zero table and accurate multiplicities; a vanishing localization defect in that table bounds the total localization defect by $Z_H$. This tail estimate requiring no RH assumption and the rational comparison are manual derivations, not separately checked in Lean, and do not constitute an independent localization proof.

**From a total defect budget to finite-height constraints (manual derivation).** A small positive defect also has geometric content. Still without assuming RH, suppose the following upper bound for all zeros has been independently certified:

$$
0\le\Delta:=S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}
\le\varepsilon,\qquad \varepsilon\ge0.
$$

Fix $T>0$. Nontrivial zeta zeros are nonreal: for $0<s<1$, the alternating series $\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}>0$, by pairing adjacent odd and even terms, while $\eta(s)=(1-2^{1-s})\zeta(s)$. Given a zero with $|\operatorname{Im}\rho|\le T$, choose between it and its height- and multiplicity-preserving reflection $1-\bar\rho$ so that the real part is at most $1/2$, then retain its distinct conjugate. Both squared moduli are at most $T^2+1/4$, so its multiplicity $m$ satisfies

$$
\begin{aligned}
\Delta&\ge E\ge\frac{2m(m-1)}{T^2+1/4},\\
m&\le\frac{1+\sqrt{1+2\varepsilon(T^2+1/4)}}2.
\end{aligned}
$$

Thus $\varepsilon<4/(T^2+1/4)$ excludes all multiple zeros up to that height. This threshold does not require prior critical-line localization: reflection selects the smaller denominator, while conjugation supplies two distinct zeros. Their roles must be kept separate.

The localization budget retains the complete four-point orbit. Let $\rho=\beta+i\gamma$ be off the critical line, with multiplicity $m$, and write $x=\beta-1/2$, $u=\gamma^2>0$, $A=|\rho|^2$ and $B=|1-\rho|^2$. The contributions of the four distinct zeros $\rho,\bar\rho,1-\rho,1-\bar\rho$ give

$$
\begin{aligned}
\Delta&\ge2m(m-1)\left(\frac1A+\frac1B\right)
       +\frac{8mx^2}{AB},\\
AB&=P(u,x^2),\\
P(u,y)&:=(u+1/4+y)^2-y>0
 \quad(0\le y<1/4).
\end{aligned}
$$

The factor $1/2$ in the definition of $D_{\mathrm{off}}$ is already included; discarding the nonnegative multiplicity term retains the localization cost. Positivity of the denominator also follows directly from $P(u,y)=(u+1/4-y)^2+4uy>0$. For $0\le z\le y<1/4$ and $0<u\le v$, the two common-denominator identities are

$$
\begin{aligned}
yP(u,z)-zP(u,y)
 &=(y-z)\bigl[(u+1/4)^2-yz\bigr]\ge0,\\
P(v,z)-P(u,z)&=(v-u)(v+u+1/2+2z)\ge0.
\end{aligned}
$$

Consequently $y/P(u,y)$ increases with $y$ and decreases with $u$. For any $0<\delta<1/2$, a zero with $|x|\ge\delta$ and $|\gamma|\le T$ must satisfy

$$
\begin{aligned}
\Delta&\ge m Q(\delta,T)\ge Q(\delta,T),\\
Q(\delta,T)&:=\frac{8\delta^2}
 {(T^2+1/4+\delta^2)^2-\delta^2}.
\end{aligned}
$$

Hence $\varepsilon<Q(\delta,T)$ confines every zero up to that height to $|\operatorname{Re}\rho-1/2|<\delta$. The strict thresholds account for the boundary: among abstract symmetric point sets with multiplicities, a critical-line conjugate pair of double points at height $T$ attains the simplicity threshold, and a simple four-point orbit at height $T$ and offset $\delta$ attains the localization threshold. This asserts no such zeros of zeta. The budget alone therefore does not justify including equality in the upper-budget thresholds. For fixed $\delta$, the thresholds are asymptotic to $4/T^2$ and $8\delta^2/T^4$, respectively. A total defect precision sufficient to detect multiplicity can still fall short of the requested localization precision.

These are manual consequences of the decomposition above, not separately checked in Lean. They do not supply $\Delta\le\varepsilon$; evaluating a finite part still requires a complete zero table, actual analytic multiplicities and a tail bound covering the remaining zeros. An arbitrary sublist that is not closed under reflection and conjugation cannot stand in for these complete orbits.

**Trial sequences first localize zeros, then constrain multiplicity (manual consequence).** This paragraph does not assume external RH. Let integers $N_j\ge2$ tend to infinity, let $v_j\in V_{N_j}$, and suppose $U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$. If a real $\varepsilon\ge0$ satisfies

$$
A:=\liminf_{j\to\infty}U_j\log N_j\le C_{\mathrm{Li}}+\varepsilon<\infty,
$$

then every nontrivial zero lies on the critical line and $E\le\varepsilon$. The two steps use the same trial sequence but extract different information.

First use only $A<\infty$. If a zero $\rho$ lies in the right half-strip, item 4 of [@prop-ch34-nyman-beurling-frozen-facts] supplies a positive constant $\kappa_\rho=r_\rho^2(1-r_\rho^2)>0$, independent of $N$, where $r_\rho=|1-1/\rho|$, such that

$$
U_j\log N_j\ge d_{N_j}^2\log N_j
\ge\kappa_\rho\log N_j\longrightarrow+\infty.
$$

This contradicts the finite lower limit. A left-half-strip zero would yield a right-half-strip zero under $\rho\mapsto1-\bar\rho$, so RH localization follows. A finite $\liminf$ has not been replaced by boundedness of the entire sequence, nor must all $U_j$ tend to zero. Only then apply Burnol's literature lower bound: localization makes its critical-line zero sum include every zero, giving

$$
C_{\mathrm{Li}}+E\le L
\le\liminf_{j\to\infty}d_{N_j}^2\log N_j
\le A\le C_{\mathrm{Li}}+\varepsilon.
$$

$L$ is at most the lower limit along the selected dimensions because $N_j\to\infty$; the integers need not be strictly increasing. After localization, $\Delta=E\le\varepsilon$, so the multiplicity budget above applies.

Thus, for $T>0$, if $\varepsilon<4/(1/4+T^2)$, every nontrivial zero with $|\operatorname{Im}\rho|\le T$ is simple; if $\varepsilon=0$, both RH and global simplicity follow. The constant $4$ includes both contributions of a conjugate pair of double zeros. If $v_j=\sum_{k\le N_j}a_{j,k}\rho_k$, the error $|\sum_{k\le N_j}a_{j,k}/k|^2$ on $x>1$ must be included in $U_j$, also for complex coefficients. This requires asymptotic control as the dimensions tend to infinity: one finite $U_j$, or any finite collection of certificates, does not supply the hypothesis. Conversely, RH and simplicity only give $S_2=C_{\mathrm{Li}}$; Burnol's lower bound itself supplies no trial upper bound attaining that value. This combination remains a manual consequence, not separately checked in Lean; the construction in [@prob-appm-nyman-first-li-subsequence-rate] is still missing.
:::

::: {.remark #rem-appm-li-tail-surplus title="Omitted Li Tails and Finite-Scale Jet Surplus (Manual Derivation)"}
A finite zero family's jet lower bound contains only part of the Li mass. Comparing it with the full baseline $C_{\mathrm{Li}}$ requires a bound for the missing mass. Retain critical-line localization and the multiplicity convention of [@rem-appm-burnol-li-multiplicity-penalty], and let $\mathcal N(t)=\sum_{0<\operatorname{Im}\rho\le t}m_\rho$, including the upper endpoint. Suppose explicit $H_0\ge14$ and $A,B,C\ge0$ have been supplied such that

$$
\mathcal N(t)\le At\log t+Bt+C\qquad(t\ge H_0).
$$

This is a counting input for every $t\ge H_0$; a finite zero table or asymptotic notation without explicit constants and a starting height cannot replace it. For any $H\ge H_0$, conjugate pairing gives the omitted mass and its bound

$$
\begin{aligned}
\mathcal R(H)&:=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}
 =4\int_H^\infty\frac{t(\mathcal N(t)-\mathcal N(H))}{(t^2+1/4)^2}\,dt,\\
0\le\mathcal R(H)&\le U_H:=
 \frac{4[A(\log H+1)+B]}H+\frac{2(C-\mathcal N(H))}{H^2}\\
&\le\overline U_H:=\frac{4[A(\log H+1)+B]}H+\frac{2C}{H^2}.
\end{aligned}
$$

The proof starts from $2/(\gamma^2+1/4)=\int_\gamma^\infty4t/(t^2+1/4)^2\,dt$: sum with multiplicity over $\gamma>H$ and exchange nonnegative integrals to obtain the equality. Since $\mathcal N(t)-\mathcal N(H)\ge0$, bound the kernel by $4/t^3$, then apply the counting envelope. The integrals $\int_H^\infty(\log t)/t^2\,dt=(\log H+1)/H$, $\int_H^\infty t^{-2}dt=1/H$ and $\int_H^\infty t^{-3}dt=1/(2H^2)$ give $U_H$. The subtraction of $\mathcal N(H)$ retains the actual finite count; zeros exactly at height $H$ belong to the finite part and are excluded from the tail. A valid envelope ensures $U_H\ge0$ even when $C-\mathcal N(H)<0$.

The tail can be made smaller than any prescribed $\eta>0$. One conservative explicit condition is

$$
H\ge\max\left\{H_0,\left(\frac{24A}{\eta}\right)^2,
 \frac{12B}{\eta},\sqrt{\frac{6C}{\eta}}\right\}
\quad\Longrightarrow\quad \overline U_H\le\eta.
$$

Indeed, $\log H+1\le2\sqrt H$ for $H\ge1$ bounds the three terms of $\overline U_H$ by $8A/\sqrt H$, $4B/H$ and $2C/H^2$, each at most $\eta/3$. This condition controls only the linear-multiplicity tail, not the squared-multiplicity tail.

**Comparison with the finite-scale certificate.** Use the [companion volume's mixed-depth Burnol certificate](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/en/appendix-b.md#rem-om-appb-hilbert-multiplicity), retaining actual annihilation in the same full space. Take a finite nonempty conjugation-closed zero family $F\subseteq\{\rho:14\le|\operatorname{Im}\rho|\le H\}$ and choose $n_\rho\in\{1,2\}$ with $n_\rho\le m_\rho$ and $n_{\bar\rho}=n_\rho$. Put

$$
\begin{aligned}
\mathcal B_F&=\sum_{\rho\in F}\frac{n_\rho}{|\rho|^2},\qquad
\mathcal P_F=\sum_{\rho\in F}\frac{n_\rho(n_\rho-1)}{|\rho|^2},\quad K=\mathcal B_F+\mathcal P_F,\\
\delta_H&=\sum_{|\operatorname{Im}\rho|\le H}\frac{m_\rho}{|\rho|^2}-\mathcal B_F\ge0,\qquad
J=\frac{\chi\pi K}{\Delta}+\mathcal E.
\end{aligned}
$$

Here $\Delta>0$ is the selected signed heights' minimum separation, and $\mathcal E,\mathcal T\ge0$ retain that certificate's complete Gram and cutoff budgets. Use $\chi=11$ in general; if all depths are $1$ or all are $2$, respectively, it may be lowered to $2$ or $10$. The deficit $\delta_H$ includes omitted low zeros and actual multiplicities beyond the selected depths; it vanishes precisely when all low zeros are included and $n_\rho=m_\rho\in\{1,2\}$. The identity $C_{\mathrm{Li}}=\mathcal B_F+\delta_H+\mathcal R(H)$ and the companion certificate give

$$
Q_L:=L\operatorname{dist}(g,V_L)^2
\ge C_{\mathrm{Li}}+\mathcal P_F-\delta_H-U_H
 -\frac JL-2\mathcal T e^{-5L/2}\qquad(L\ge1).
$$

If $\sigma:=\mathcal P_F-\delta_H-U_H>0$, then

$$
L\ge\max\left\{1,\frac{4J}{\sigma},
 \frac25\log\max\left\{1,\frac{8\mathcal T}{\sigma}\right\}\right\}
\quad\Longrightarrow\quad Q_L\ge C_{\mathrm{Li}}+\frac\sigma2.
$$

Each finite-scale loss is at most $\sigma/4$, and this form also covers $\mathcal T=0$. Excluding this multiplicity pattern therefore requires an upper bound for **the same distance** strictly below $C_{\mathrm{Li}}+\sigma/2$; no such arithmetic upper bound is supplied here. Missing low zeros or multiplicity deficits cannot be absorbed into the high-zero tail either. These are manual derivations, not separately checked in Lean, and simplicity remains open.
:::

::: {.problem #prob-appm-nyman-first-li-subsequence-rate title="A Trial Subsequence Attaining the First Li Mass"}
Without invoking external RH or assuming $\zeta'(\rho)\ne0$ or a negative derivative-moment estimate that presupposes it, construct $N_j\to\infty$, $v_j\in V_{N_j}$ and full-space error bounds $U_j$ such that $\liminf_jU_j\log N_j\le C_{\mathrm{Li}}$. By [@rem-appm-burnol-li-multiplicity-penalty], this already implies both RH localization and Simple Zeros, while requiring less than the full asymptotic $d_N^2\sim C_{\mathrm{Li}}/\log N$ at every dimension. This book supplies no such construction.
:::

The remaining window and spectral-perturbation proofs are organized by their arithmetic objects:

- [M.1 Power sampling, window mass, and auxiliary primes](ch34-s28-s03-s01-sampling-windows.md)
- [M.2 Möbius truncation and zero-spectrum recovery](ch34-s28-s03-s02-mobius-and-spectra.md)
- [M.3 Critical Mangoldt gaps and character windows](ch34-s28-s03-s03-mangoldt-and-characters.md)
- [M.4 Late-window mass, cluster values, and spectral errors](ch34-s28-s03-s04-late-window-clusters.md)
