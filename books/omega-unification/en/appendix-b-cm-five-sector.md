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

The parent section's full-integer Hilbert commutator and complete Gamma resolvent estimates now give

$$
\begin{aligned}
\|V_{\mathrm{off}\ p}\|&<\eta_5:=\frac{1649}{1000},\\
\|G_J-D_J\|&<\varepsilon_5:=\frac{17}{1000}
 \left(\frac{256}{25}+\frac3{512000}\right)
 =\frac{89129011}{512000000},\\
\varepsilon_5/2+\eta_5&=\frac{1777705011}{1024000000}.
\end{aligned}
$$

The second line holds uniformly for every partial Gamma form and its corresponding partial diagonal, with both carrier signs and every Gamma term. Here $\varepsilon_5$ exceeds $1/8$, so the three-sector half-Gamma allowance $1/16$ cannot be reused. The same uniform partial-form comparison and monotone-convergence argument identify the exact domain as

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
 =-\frac{385427445543}{128000000000}>-\frac{121}{40}.
$$

This enlarges the precise subspace with the target mixed floor. The other $1019$ phase sectors and all their couplings remain uncontrolled; a basis vector with $s=3$ is orthogonal to $\mathcal S_5$. The original continuous tail floor, complete residual Gram acceptance, and the $17/2$ Schur gap with its finite-rank correction remain unresolved. The [scope of compact Dirichlet GRH and the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) is unchanged: general Dedekind, Hecke, and Artin GRH and zero simplicity retain their separate outstanding proof obligations. An independent complete human-readable proof remains a separate objective.
