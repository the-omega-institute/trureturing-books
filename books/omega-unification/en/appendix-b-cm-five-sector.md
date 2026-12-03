# I.4.1 A Complete Mixed Lower Bound for Five Sectors

The [localization appendix](appendix-b-cm-localization.md#sec-ou-appb-cm-complement) resolves the fine-cell tail on the original interval of length ten into phase sectors. Increasing the carrier count alone still misses these directions. Here five phase sectors and all their couplings are retained together. Gamma growth pays for the arithmetic cost at higher carriers, rather than charging every carrier against the smallest Gamma lower bound. This is a manual derivation (`ARGUED`) supported by integer and rational-interval certificates, not Lean verification.

## The space and complete matching blocks

Fix $N=512$, $M=1024$, $m=NM=524288$, $h=10/m$, $\Delta=10/N$, and $T=2\pi/h$. Take $S_5=\{-2,-1,0,1,2\}$. For every $p\in\mathbb Z\setminus\{0\}$, each sector has an independent complex $N$-dimensional envelope. Write $\mathcal S_5$ for the closed span of these orthonormal basis vectors. Retain the parent section's $F_s$, $B_d=F^*\mathsf S_dF$, and zero-extended shifts, without identifying the endpoints periodically.

For each arithmetic displacement $r_n=(d_n+\theta_n)h$, $0\le\theta_n<1$, the complete matching block is

$$
\begin{aligned}
A_n&=(1-\theta_n)B_{d_n}+\theta_nB_{d_n+1},\\
V^{pp}&=\frac12\sum_n a_n
 \left(e^{ipTr_n}A_n+e^{-ipTr_n}A_n^*\right).
\end{aligned}
$$

The sum keeps all $322$ signed terms, including the primitive corrections at $25,625,15625$. Retain the established bounds $A:=\sum_n|a_n|<97$ and $\|V_{10}\|<1269/50$. The three-sector, $1536$-dimensional receipts cannot certify these $2560$-dimensional blocks. Complex conjugation sends $(s,p)$ to $(-s,-p)$ and preserves both forms. Since $S_5$ is balanced, certificates for positive carriers also cover negative ones.

## Two complete crossing budgets

Put $w_s=e^{2\pi is/M}$, $W=\operatorname{diag}(w_s)$, $D_0=I-W$, $J=\mathbf1\mathbf1^*$, and

$$
\begin{aligned}
(C_b)_{st}&=\frac1M\sum_{k=0}^{b-1}(w_t/w_s)^k,\\
K_b&=WJ/M-C_bD_0,\\
H_b(z)&=D_0+(1-z)K_b,\qquad |z|=1.
\end{aligned}
$$

For $d=aM+b$, $0\le b<M$, the bilateral envelope symbol satisfies $B_d(z)-B_{d+1}(z)=z^aW^bH_b(z)$. The finite operator is its orthogonal compression to the original $N$ cells, retaining both outer endpoints and the carry at $b=M-1$. The matrix $C_b$ compresses a coordinate projection by a Fourier isometry. Thus $0\preceq C_b\preceq I$, and

$$
\|K_b\|\le5/M+2\sin(2\pi/M)<123/7168.
$$

The [complete reproduction sources and acceptance receipts](https://gist.github.com/AlyciaBHZ/db6156998367adaf83c21c803623625d/932b17bcbde7e3624de7f0180995a69b3b689aba) use rational intervals to verify all five strictly positive LDL pivots of $(33/2000)^2I-H_b(e^{2\pi ij/128})^*H_b(e^{2\pi ij/128})$ for every $b=0,\ldots,1023$ and $j=0,\ldots,127$. Every cross-sector entry participates in elimination. Machin's formula encloses $\pi$. After reduction to $|x|<4$, a degree-sixty Taylor polynomial with remainder $4^{62}/62!$ encloses cosine. Strictly positive pivots keep interval reciprocals and subsequent Schur steps enclosing the true matrices. Each grid norm is therefore strictly below $33/2000$.

Every angle lies within $\pi/128$ of the grid. The bound for $K_b$ gives

$$
\kappa_5:=\sup_d\|B_d-B_{d+1}\|
 <\frac{33}{2000}+\frac{22}{7\cdot128}\frac{123}{7168}
 =\frac{6792357}{401408000}<\frac{17}{1000}.
$$

**A Gamma estimate retaining cancellation between carrier signs.** First write the complete compressed resolvent. Let $0<\rho<1$, $u=1-\rho$, $\beta=\rho^M$, let $\mathsf U$ be the zero-extended one-step shift on the original $N$ envelope cells, and set

$$
\begin{aligned}
(a_\rho)_s&=(1-\rho w_s)^{-1},\qquad b_\rho=Wa_\rho,\\
A_\rho&=\operatorname{diag}_s\frac{1-w_s}{1-\rho w_s},\\
\mathcal R_\rho&:=F^*(I-\mathsf S_1)(I-\rho\mathsf S_1)^{-1}F\\
 &=A_\rho\otimes I_N+
 \frac{u(1-\beta)}M b_\rho a_\rho^{\mathsf T}\otimes
 (I_N-\mathsf U)(I_N-\beta\mathsf U)^{-1}.
\end{aligned}
$$

The tensor factors are ordered by sector and envelope; the transpose takes no complex conjugate. This finite identity retains both outer endpoints: $\mathsf U^N=0$, so the inverse is a finite geometric sum. At $\rho=0$ it extends continuously to $F^*(I-\mathsf S_1)F$. To verify the formula, first solve $y_k-\rho y_{k+1}=w_t^k$, $y_M=zy_0$, in the bilateral envelope symbol $|z|=1$:

$$
y_k=\frac1{1-\rho w_t}
 \left(w_t^k+\frac{(z-1)\rho^{M-k}}{1-\beta z}\right).
$$

Pairing $y_k-y_{k+1}$ with $w_s^k$ and using $\sum_{k=0}^{M-1}\rho^{M-k}w_s^{-k}=\rho w_s(1-\beta)/(1-\rho w_s)$ gives the displayed five-dimensional diagonal-plus-rank-one symbol with $\mathsf U=z$. Compress its nonnegative shift powers back to the original interval to obtain the finite identity. Directly from the finite boundary-difference sum,

$$
\mathcal R_\rho=\sum_{d=0}^{m-1}\rho^d(B_d-B_{d+1}),
\qquad \|u\mathcal R_\rho\|\le\kappa_5.
$$

For each $\alpha_\ell=\ell+1/2$, put $\rho_\ell=e^{-\alpha_\ell h}$. Fine-cell triangle and rectangle integration gives the error block

$$
(E_\ell)^{pq}=\frac{u_\ell}h
 \left[\frac{\mathcal R_{\rho_\ell}}
 { (\alpha_\ell-ipT)(\alpha_\ell-iqT)}+
 \frac{\mathcal R_{\rho_\ell}^*}
 { (\alpha_\ell+ipT)(\alpha_\ell+iqT)}\right].
$$

Taking absolute values term by term loses cancellation between the carrier signs. Instead use the operator from carriers to Gamma terms

$$
(\mathcal L_Jc)_\ell=\sum_{p\ne0}\frac{c_p}{\alpha_\ell-ipT},
\qquad 0\le\ell<J.
$$

The coefficients $c_p$ may be vectors in the envelope space. For $p>0$, put $e_p=(c_p+c_{-p})/\sqrt2$, $o_p=(c_p-c_{-p})/\sqrt2$. Then $\mathcal L_Jc=\mathcal L_e e+i\mathcal L_o o$, with the two real kernels

$$
(\mathcal L_e)_{\ell p}=\frac{\sqrt2\alpha_\ell}{\alpha_\ell^2+p^2T^2},
\qquad
(\mathcal L_o)_{\ell p}=\frac{\sqrt2pT}{\alpha_\ell^2+p^2T^2}.
$$

These kernels can be summed completely first. For an absolutely continuous integrable function $f$ of finite total variation, integration on each unit interval gives the midpoint error $|\sum_{\ell\ge0}f(\ell+1/2)-\int_0^\infty f(x)\,dx|\le\frac12\int_0^\infty|f'(x)|\,dx$. For $a=pT$, $b=qT$,

$$
\int_0^\infty\frac{x^2\,dx}{(x^2+a^2)(x^2+b^2)}
 =\int_0^\infty\frac{ab\,dx}{(x^2+a^2)(x^2+b^2)}
 =\frac\pi{2(a+b)}.
$$

The first integrand is unimodal with maximum $(a+b)^{-2}$; the second decreases from $(ab)^{-1}$. Consequently, the Gram kernels, including those for any partial sum, satisfy the entrywise bounds

$$
\begin{aligned}
(\mathcal L_e^*\mathcal L_e)_{pq}
 &\le\frac\pi{T(p+q)}+\frac2{T^2(p+q)^2}
 \le\frac\pi{T(p+q)}+\frac1{2T^2pq},\\
(\mathcal L_o^*\mathcal L_o)_{pq}
 &\le\frac\pi{T(p+q)}+\frac1{T^2pq}.
\end{aligned}
$$

The Hilbert matrix $(p+q)^{-1}$ has norm at most $\pi$: use Schur weights $p^{-1/2}$ and bound the decreasing sum in $q$ by $\int_0^\infty x^{-1/2}/(p+x)\,dx=\pi p^{-1/2}$. The rank-one kernel $(pq)^{-1}$ has norm $\sum_{p\ge1}p^{-2}<2$. Apply these entrywise bounds to the absolute values of the coefficients; an entrywise comparison is not being treated as a positive-semidefinite order. Thus

$$
\|\mathcal L_e\|^2\le\frac{\pi^2}T+\frac1{T^2},\qquad
\|\mathcal L_o\|^2\le\frac{\pi^2}T+\frac2{T^2},\qquad
\|\mathcal L_J\|^2\le\frac{2\pi^2}T+\frac3{T^2}.
$$

Finally, put $\mathsf P(c)_p=c_{-p}$ and let $\mathcal M_J$ act on Gamma coordinate $\ell$ as $u_\ell\mathcal R_{\rho_\ell}$. Since $\overline{(\alpha_\ell-ipT)^{-1}}=(\alpha_\ell+i pT)^{-1}$, the complete partial error factors exactly as

$$
G_J-D_J=\frac1h\left(
 \mathsf P\mathcal L_J^*\mathcal M_J\mathcal L_J+
 \mathcal L_J^*\mathcal M_J^*\mathcal L_J\mathsf P\right).
$$

Here $D_J$ must use the same partial Gamma diagonal. The reflection $\mathsf P$ is a unitary involution and $\|\mathcal M_J\|\le\kappa_5$. Hence, for every $J$, every finite signed carrier set and all its sector couplings,

$$
\begin{aligned}
\|G_J-D_J\|&\le\kappa_5\left(\frac{4\pi^2}{hT}+\frac6{hT^2}\right)
 =\kappa_5\left(2\pi+\frac3{\pi T}\right)\\
 &<\frac{17}{1000}\left(\frac{44}7+\frac3{1024000}\right)
 =\frac{765952357}{7168000000}<\frac{107}{1000}<\frac18.
\end{aligned}
$$

This uses $hT=2\pi$, $25/8<\pi<22/7$, and $T>327680$. Any finite carrier set is an orthogonal compression of the operator on all signed carriers, so the finite set itself need not be closed under reflection. The bound follows analytically, with no new matching-block enumeration or truncation of the complete Gamma tail.

The parent section's full-integer Hilbert commutator and the complete Gamma estimate above give

$$
\begin{aligned}
\|V_{\mathrm{off}\ p}\|&<\eta_5:=\frac{1649}{1000},\\
\|G_J-D_J\|&<\varepsilon_5:=\frac{107}{1000}<\frac18,\\
\varepsilon_5/2+\eta_5&=\frac{3405}{2000}.
\end{aligned}
$$

The same uniform partial-form comparison and monotone-convergence argument identify the exact domain as

$$
\mathcal S_5\cap\operatorname{Dom}\mathfrak g
 =\left\{\sum_{p\ne0}c_p:
   \sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\},
$$

where $c_p$ denotes the whole five-sector carrier component. Finite carrier sums are a form core.

## Finite certificates and the lowest carrier

The sources regenerate the complete five-sector coefficients for $1\le p\le12699$. Phases and weights have denominator $W_0=2^{25}$, and matrix coefficients are rounded at denominator $D=2^{20}$. Each complex summand has error at most $200/W_0+2/D$. A scalar row has at most two shifts, five target sectors, and Hermitian reflection. Hence, for the Hermitian candidate $Q_p$,

$$
\|V^{pp}-Q_p\|\le\delta_5
 :=20\cdot322\left(\frac{200}{2^{25}}+\frac2{2^{20}}\right)
 =\frac{26565}{524288}.
$$

All $5\times5$ products retain their order. With $q_{-d}=q_d^*$, integer convolution computes the first row of the square, and

$$
(Q_p^2)_{i+1,j+1}-(Q_p^2)_{ij}
 =q_{-(i+1)}q_{j+1}-q_{N-1-i}q_{-(N-1-j)}
$$

recovers every finite entry. The two terms are the contributions entering and leaving the finite interval. The parent section's rational chord bounds enclose complex moduli. Upward-rounded complete scalar row sums and integer square roots bound $\|Q_p\|$. Integer ranges are checked before multiplication; arbitrary-precision direct products separately check selected interior and endpoint entries. An infinite Toeplitz symbol does not replace the original finite matrix here.

The lowest carrier uses a sharper fourth-power certificate. Put $d=2560$, $E=4096$, and truncate the real and imaginary entries of $EQ_1^2$ toward zero to obtain an integer Hermitian matrix $R$. Each complex entry has error below $2/E$, so

$$
\begin{aligned}
\|Q_1^2-R/E\|&\le2d/E,\\
\|R\|&\le378654,\\
\|Q_1^2\|&\le\frac{378654+5120}{4096}
 =\frac{191887}{2048}.
\end{aligned}
$$

The second line uses all scalar rows of $R^2$: twice their row sum is at most $286756372760$, and $2\cdot378654^2$ is no smaller than this integer. Taking another upward square root and adding $\delta_5$ gives

$$
\|V^{11}\|\le\frac{1275367}{131072}.
$$

Independent arbitrary-precision products check $125$ rounded entries of $Q_1^2$ and five entries of $R^2$, including interior and boundary positions. These finite checks support the integer programs; the continuous-form and closure arguments remain the manual analysis above.

## Gamma growth pays for the carrier cost

For a positive carrier, take $t_p=327680p<pT$. The complete Gamma series and its positive logarithmic tail give

$$
\tau_0(pT)>H_p:=\sum_{j=0}^{63}
 \frac{2t_p^2}{(j+1/2)((j+1/2)^2+t_p^2)}
 +\log\left(1+\frac{4t_p^2}{129^2}\right).
$$

Write the logarithm's argument as $2^e y$, $1\le y<2$, and use the positive sum

$$
\ell(y)=2\sum_{k=0}^{11}\frac{((y-1)/(y+1))^{2k+1}}{2k+1}
$$

to bound $\log y$ from below, using $e\ell(2)+\ell(y)$ for the complete logarithm. Round the resulting rational lower endpoint down to $10^{-9}$ to define $L_p$. Use each carrier's $L_p$ for $1\le p<64$ and monotonicity's $L_{64}$ for the remaining finite carriers. Let $C_p$ be the complete arithmetic norm upper bound, using the fourth-power result at $p=1$. The [complete finite receipts](https://gist.github.com/AlyciaBHZ/db6156998367adaf83c21c803623625d/932b17bcbde7e3624de7f0180995a69b3b689aba) accept, individually,

$$
L_{\min(p,64)}/2-C_p>L_{12700}/2-1269/50,
\qquad 1\le p\le12699.
$$

Higher carriers need no further finite enumeration. At $t_{12700}=4161536000$, the same head and positive logarithmic tail give $L_{12700}=48209776263/1000000000$. Monotonicity of the complete Gamma symbol $\tau_0$ extends this lower bound to every $|p|\ge12700$. Together with $\|V_{10}\|<1269/50$, the matching-carrier diagonal is strictly greater than $L_{12700}/2-1269/50=-2550223737/2000000000$.

Consequently, every nonzero $f\in\mathcal S_5\cap\operatorname{Dom}\mathfrak g$ satisfies

$$
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 >\frac{L_{12700}}2-\frac{1269}{50}-\frac{\varepsilon_5}{2}-\eta_5
 =-\frac{5955223737}{2000000000}>-\frac{149}{50}>-\frac{121}{40}.
$$

This gives the stated mixed floor on precisely this five-sector subspace. The other $1019$ phase sectors and all their couplings remain uncontrolled; a basis vector with $s=3$ is orthogonal to $\mathcal S_5$. The original continuous tail floor, complete residual Gram acceptance, and the $17/2$ Schur gap with its finite-rank correction remain unresolved. The [scope of compact Dirichlet GRH and the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) is unchanged: general Dedekind, Hecke, and Artin GRH and zero simplicity retain their separate outstanding proof obligations. An independent complete human-readable proof remains a separate objective.
