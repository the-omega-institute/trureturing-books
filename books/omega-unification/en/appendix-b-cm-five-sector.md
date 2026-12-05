# I.4.1 Complete Mixed Lower Bounds for Five, Seven, and Nine Sectors

<a id="i41-a-complete-mixed-lower-bound-for-five-sectors"></a>

The [localization appendix](appendix-b-cm-localization.md#sec-ou-appb-cm-complement) resolves the fine-cell tail on the original interval of length ten into phase sectors. Increasing the carrier count alone still misses these directions. Here five phase sectors and all their couplings are retained together. Gamma growth pays for the arithmetic cost at higher carriers, rather than charging every carrier against the smallest Gamma lower bound. This is a manual derivation (`ARGUED`) supported by integer and rational-interval certificates, not Lean verification.

## The space and complete matching blocks

Fix $N=512$, $M=1024$, $m=NM=524288$, $h=10/m$, $\Delta=10/N$, and $T=2\pi/h$. Take $S_5=\{-2,-1,0,1,2\}$. For every $p\in\mathbb Z\setminus\{0\}$, each sector has an independent complex $N$-dimensional envelope. Write $\mathcal S_5$ for the closed span of these orthonormal basis vectors. Retain the parent section's $F_s$, $B_d=F^*\mathsf S_dF$, and zero-extended shifts, without identifying the endpoints periodically.

For each arithmetic displacement $r_n=(d_n+\theta_n)h$, $0\le\theta_n<1$, the complete matching block is

$$
\begin{aligned} A_n&=(1-\theta_n)B_{d_n}+\theta_nB_{d_n+1},\\ V^{pp}&=\frac12\sum_n a_n  \left(e^{ipTr_n}A_n+e^{-ipTr_n}A_n^*\right). \end{aligned}
$$

The sum keeps all $322$ signed terms, including the primitive corrections at $25,625,15625$. Retain the established bounds $A:=\sum_n|a_n|<97$ and $\|V_{10}\|<1269/50$. The three-sector, $1536$-dimensional receipts cannot certify these $2560$-dimensional blocks. Complex conjugation sends $(s,p)$ to $(-s,-p)$ and preserves both forms. Since $S_5$ is balanced, certificates for positive carriers also cover negative ones.

## Two complete crossing budgets

Put $w_s=e^{2\pi is/M}$, $W=\operatorname{diag}(w_s)$, $D_0=I-W$, $J=\mathbf1\mathbf1^*$, and

$$
\begin{aligned} (C_b)_{st}&=\frac1M\sum_{k=0}^{b-1}(w_t/w_s)^k,\\ K_b&=WJ/M-C_bD_0,\\ H_b(z)&=D_0+(1-z)K_b,\qquad |z|=1. \end{aligned}
$$

For $d=aM+b$, $0\le b<M$, the bilateral envelope symbol satisfies $B_d(z)-B_{d+1}(z)=z^aW^bH_b(z)$. The finite operator is its orthogonal compression to the original $N$ cells, retaining both outer endpoints and the carry at $b=M-1$. The matrix $C_b$ compresses a coordinate projection by a Fourier isometry. Thus $0\preceq C_b\preceq I$, and

$$
\|K_b\|\le5/M+2\sin(2\pi/M)<123/7168.
$$

The [complete reproduction sources and acceptance receipts](https://gist.github.com/AlyciaBHZ/db6156998367adaf83c21c803623625d/932b17bcbde7e3624de7f0180995a69b3b689aba) use rational intervals to verify all five strictly positive LDL pivots of $(33/2000)^2I-H_b(e^{2\pi ij/128})^*H_b(e^{2\pi ij/128})$ for every $b=0,\ldots,1023$ and $j=0,\ldots,127$. Every cross-sector entry participates in elimination. Machin's formula encloses $\pi$. After reduction to $|x|<4$, a degree-sixty Taylor polynomial with remainder $4^{62}/62!$ encloses cosine. Strictly positive pivots keep interval reciprocals and subsequent Schur steps enclosing the true matrices. Each grid norm is therefore strictly below $33/2000$.

Every angle lies within $\pi/128$ of the grid. The bound for $K_b$ gives

$$
\kappa_5:=\sup_d\|B_d-B_{d+1}\|  <\frac{33}{2000}+\frac{22}{7\cdot128}\frac{123}{7168}  =\frac{6792357}{401408000}<\frac{17}{1000}.
$$

**A Gamma estimate retaining cancellation between carrier signs.** First write the complete compressed resolvent. Let $0<\rho<1$, $u=1-\rho$, $\beta=\rho^M$, let $\mathsf U$ be the zero-extended one-step shift on the original $N$ envelope cells, and set

$$
\begin{aligned} (a_\rho)_s&=(1-\rho w_s)^{-1},\qquad b_\rho=Wa_\rho,\\ A_\rho&=\operatorname{diag}_s\frac{1-w_s}{1-\rho w_s},\\ \mathcal R_\rho&:=F^*(I-\mathsf S_1)(I-\rho\mathsf S_1)^{-1}F\\  &=A_\rho\otimes I_N+  \frac{u(1-\beta)}M b_\rho a_\rho^{\mathsf T}\otimes  (I_N-\mathsf U)(I_N-\beta\mathsf U)^{-1}. \end{aligned}
$$

The tensor factors are ordered by sector and envelope; the transpose takes no complex conjugate. This finite identity retains both outer endpoints: $\mathsf U^N=0$, so the inverse is a finite geometric sum. At $\rho=0$ it extends continuously to $F^*(I-\mathsf S_1)F$. To verify the formula, first solve $y_k-\rho y_{k+1}=w_t^k$, $y_M=zy_0$, in the bilateral envelope symbol $|z|=1$:

$$
y_k=\frac1{1-\rho w_t}  \left(w_t^k+\frac{(z-1)\rho^{M-k}}{1-\beta z}\right).
$$

Pairing $y_k-y_{k+1}$ with $w_s^k$ and using $\sum_{k=0}^{M-1}\rho^{M-k}w_s^{-k}=\rho w_s(1-\beta)/(1-\rho w_s)$ gives the displayed five-dimensional diagonal-plus-rank-one symbol with $\mathsf U=z$. Compress its nonnegative shift powers back to the original interval to obtain the finite identity. Directly from the finite boundary-difference sum,

$$
\mathcal R_\rho=\sum_{d=0}^{m-1}\rho^d(B_d-B_{d+1}), \qquad \|u\mathcal R_\rho\|\le\kappa_5.
$$

For each $\alpha_\ell=\ell+1/2$, put $\rho_\ell=e^{-\alpha_\ell h}$. Fine-cell triangle and rectangle integration gives the error block

$$
(E_\ell)^{pq}=\frac{u_\ell}h  \left[\frac{\mathcal R_{\rho_\ell}}  { (\alpha_\ell-ipT)(\alpha_\ell-iqT)}+  \frac{\mathcal R_{\rho_\ell}^*}  { (\alpha_\ell+ipT)(\alpha_\ell+iqT)}\right].
$$

Taking absolute values term by term loses cancellation between the carrier signs. Instead use the operator from carriers to Gamma terms

$$
(\mathcal L_Jc)_\ell=\sum_{p\ne0}\frac{c_p}{\alpha_\ell-ipT}, \qquad 0\le\ell<J.
$$

The coefficients $c_p$ may be vectors in the envelope space. For $p>0$, put $e_p=(c_p+c_{-p})/\sqrt2$, $o_p=(c_p-c_{-p})/\sqrt2$. Then $\mathcal L_Jc=\mathcal L_e e+i\mathcal L_o o$, with the two real kernels

$$
(\mathcal L_e)_{\ell p}=\frac{\sqrt2\alpha_\ell}{\alpha_\ell^2+p^2T^2}, \qquad (\mathcal L_o)_{\ell p}=\frac{\sqrt2pT}{\alpha_\ell^2+p^2T^2}.
$$

These kernels can be summed completely first. For an absolutely continuous integrable function $f$ of finite total variation, integration on each unit interval gives the midpoint error $|\sum_{\ell\ge0}f(\ell+1/2)-\int_0^\infty f(x)\,dx|\le\frac12\int_0^\infty|f'(x)|\,dx$. For $a=pT$, $b=qT$,

$$
\int_0^\infty\frac{x^2\,dx}{(x^2+a^2)(x^2+b^2)}  =\int_0^\infty\frac{ab\,dx}{(x^2+a^2)(x^2+b^2)}
 =\frac\pi{2(a+b)}.
$$

The first integrand is unimodal with maximum $(a+b)^{-2}$; the second decreases from $(ab)^{-1}$. Consequently, the Gram kernels, including those for any partial sum, satisfy the entrywise bounds

$$
\begin{aligned} (\mathcal L_e^*\mathcal L_e)_{pq}  &\le\frac\pi{T(p+q)}+\frac2{T^2(p+q)^2}  \le\frac\pi{T(p+q)}+\frac1{2T^2pq},\\ (\mathcal L_o^*\mathcal L_o)_{pq}  &\le\frac\pi{T(p+q)}+\frac1{T^2pq}. \end{aligned}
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
\begin{aligned} \|G_J-D_J\|&\le\kappa_5\left(\frac{4\pi^2}{hT}+\frac6{hT^2}\right)  =\kappa_5\left(2\pi+\frac3{\pi T}\right)\\  &<\frac{17}{1000}\left(\frac{44}7+\frac3{1024000}\right)  =\frac{765952357}{7168000000}<\frac{107}{1000}<\frac18. \end{aligned}
$$

This uses $hT=2\pi$, $25/8<\pi<22/7$, and $T>327680$. Any finite carrier set is an orthogonal compression of the operator on all signed carriers, so the finite set itself need not be closed under reflection. The bound follows analytically, with no new matching-block enumeration or truncation of the complete Gamma tail.

The parent section's full-integer Hilbert commutator and the complete Gamma estimate above give

$$
\begin{aligned} \|V_{\mathrm{off}\ p}\|&<\eta_5:=\frac{1649}{1000},\\ \|G_J-D_J\|&<\varepsilon_5:=\frac{107}{1000}<\frac18,\\ \varepsilon_5/2+\eta_5&=\frac{3405}{2000}. \end{aligned}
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
\begin{aligned} \|Q_1^2-R/E\|&\le2d/E,\\ \|R\|&\le378654,\\ \|Q_1^2\|&\le\frac{378654+5120}{4096} =\frac{191887}{2048}. \end{aligned}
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

This establishes the complete mixed floor on precisely this five-sector subspace. A basis vector with $s=3$, however, is still orthogonal to $\mathcal S_5$. We next add the two adjacent sectors and control these new directions first at carriers where Gamma growth can pay the complete arithmetic cost.

<a id="a-high-carrier-lower-bound-for-seven-sectors"></a>

## A complete mixed lower bound for seven sectors

Keep the same $N,M,h,T$, original interval and zero extension at both endpoints, and take $S_7=\{-3,-2,-1,0,1,2,3\}$. Every nonzero signed carrier still has an independent seven-sector envelope. Use the same $W,D_0,C_b,K_b,H_b$, now indexed by the larger sector set. Every cross-sector entry remains, and $0\preceq C_b\preceq I$ gives

$$
\|K_b\|\le\frac7M+2\sin\frac{3\pi}M
 <\frac{181}{7168}.
$$

**Quadratic angular covering error.** For arbitrary finite matrices $A,K$ and a positive integer $J$, put $H(\theta)=A-e^{i\theta}K$ and $\theta_j=2\pi j/J$. Then

$$
\max_\theta\|H(\theta)\|
 \le\max_{0\le j<J}\|H(\theta_j)\|
   +\|K\|\left(1-\cos\frac\pi J\right)
 \le\max_{0\le j<J}\|H(\theta_j)\|
   +\frac{\|K\|\pi^2}{2J^2}.
$$

To prove this, take a global maximizing angle $\theta_*$ and denote the maximum by $F$. If $F=0$ the claim holds; otherwise choose a unit vector $x$ with $\|H(\theta_*)x\|=F$ and set $y=H(\theta_*)x/F$. The scalar function $f(\theta)=\operatorname{Re}\langle y,H(\theta)x\rangle$ is everywhere at most $F$ and equals $F$ at $\theta_*$. With $a=\langle y,Ax\rangle$ and $b=\langle y,Kx\rangle$, it is $f(\theta)=\operatorname{Re}(a-e^{i\theta}b)$. If $b=0$ it is constant; otherwise its maximum satisfies $e^{i\theta_*}b=-|b|$, giving

$$
f(\theta_*+\delta)=F-|b|(1-\cos\delta).
$$

Choose a nearest grid point at circular distance at most $\pi/J$. The inequalities $|b|\le\|K\|$, $f(\theta_j)\le\|H(\theta_j)\|$ and $1-\cos\delta\le\delta^2/2$ prove both bounds. No differentiability of the spectral norm or simplicity of its largest singular value is required.

The [complete seven-sector sources and exact receipts](https://gist.github.com/AlyciaBHZ/2e4fbed72b73b8e355523d6635d0e72e/5acc10ea7f064f741eb548dace578dcfef3fbc9f) verify all seven strictly positive LDL pivots of

$$
\left(\frac{23}{1000}\right)^2I
 -H_b(e^{2\pi ij/8})^*H_b(e^{2\pi ij/8})
$$

for every $b=0,\ldots,1023$ and $j=0,\ldots,7$. There are $8192$ matrices and $57344$ strict pivots; elimination retains all $21$ cross-sector pairs. The interval scale is $10^{40}$, using the same Machin formula, cosine enclosures and interval reciprocals with positive denominators as above. No numerical eigenvalue enters acceptance. Apply the quadratic covering bound with $A=D_0+K_b$, $K=K_b$ and $J=8$ to obtain

$$
\kappa_7:=\sup_d\|B_d-B_{d+1}\|
 <\frac{23}{1000}+\frac{181}{7168}\frac{(22/(7\cdot8))^2}{2}
 =\frac{35050969}{1404928000}<\frac1{40}.
$$

The full bilateral symbol is again compressed orthogonally to the original $N$ envelope cells, retaining both outer endpoints and the carry at $b=M-1$. Independent exact arithmetic in $\mathbb Q(\sqrt2,i)$ checks $11025$ direct finite-overlap entries, including $9800$ endpoint entries and $1323$ carry entries. These finite checks support the programs; the derivation above supplies the general compression identity.

The signed Cauchy-kernel estimate is independent of the envelope-factor dimension. The finite resolvent, reflection factorization and Hilbert-matrix bound above therefore apply to seven sectors and give

$$
\begin{aligned} \|G_J-D_J\|&<\varepsilon_7  :=\frac1{40}\left(\frac{44}7+\frac3{1024000}\right)  =\frac{45056021}{286720000}<\frac4{25},\\ \|V_{\mathrm{off}\ p}\|&<\eta_7:=\frac{97}{40},\\ \varepsilon_7/2+\eta_7&=\frac{1435648021}{573440000}. \end{aligned}
$$

The first line holds for every Gamma prefix and every finite subset of Gamma indices; $D_J$ must use the same indices as $G_J$. It is uniform over finite signed carrier sets, retaining both carrier signs, all cross-sector terms and the complete Gamma tail. The arithmetic bound still includes all $322$ signed terms and the three primitive corrections. Independent exact checks also cover $2205$ finite resolvent entries, $441$ twisted-symbol entries and three signed quadratic factorizations.

Let $\mathcal S_7$ be the closed span of all seven-sector basis vectors with $p\ne0$. To obtain a lower bound on this whole space, Gamma growth first handles the high carriers. The same positive logarithmic series gives

$$
\begin{aligned}
L_{27000}&=\frac{6214780751}{125000000},\\
\tau_0(|p|T)/2-\|V^{pp}\|
 &>\frac{L_{27000}}2-\frac{1269}{50}
 =-\frac{130219249}{250000000},\qquad |p|\ge27000.
\end{aligned}
$$

**Complete finite matching blocks.** The remaining $26999$ positive carriers use their complete $3584$-dimensional blocks. The [finite reproduction sources and complete acceptance receipts](https://gist.github.com/AlyciaBHZ/9e1af59f7ffafa0bc415ed0fdf50b643/7a5e80eb0ece77fc3a29a28e9eb3ee2ed97ff8af) retain all $322$ signed arithmetic terms, the corrections at $25,625,15625$, every sector coupling and both original endpoints. Conjugation of the balanced sector set also covers negative carriers.

Use the same phase and weight denominator $2^{25}$ and coefficient denominator $D=2^{20}$ as above. Two envelope shifts, seven target sectors and Hermitian reflection give

$$
\|V^{pp}-Q_p\|\le\delta_7
 :=28\cdot322\left(\frac{200}{2^{25}}+\frac2{2^{20}}\right)
 =\frac{37191}{524288}.
$$

The actual fine-shift residues never equal $1023$ modulo $1024$, so interpolation and rounding use the same two envelope lags. Any lag $512$ is discarded by the original zero extension. The ordered $7\times7$ Toeplitz-square recurrence above retains both finite endpoint corrections. Complete scalar row sums, enclosed by the same rational chords, certify $26985$ of the positive carriers. Their Gamma lower endpoint is $L_{\min(p,64)}$; monotonicity justifies using $L_{64}$ for larger finite carriers.

The other carriers are

$$
\mathcal P_4=\{1,2,3,4,5,6,7,8,9,10,11,12,14,18\}.
$$

They use their individual $L_p$ and a sharper fourth-power bound. For each $p\in\mathcal P_4$, truncate both components of $EQ_p^2$, $E=4096$, toward zero to obtain a Hermitian integer matrix $R_p$. With $d=3584$, the complete entry error and all-row certificate give

$$
\begin{aligned}
\|Q_p^2-R_p/E\|&\le2d/E,\\
\max_i\sum_j|(R_p^2)_{ij}|&\le r_p^2,\\
\|V^{pp}\|&\le\sqrt{\frac{r_p+2d}{E}}+\delta_7\le C_p.
\end{aligned}
$$

The final square root is rounded upward rationally in acceptance. For example, $r_1=407160$ gives $\|Q_1^2\|\le51791/512$ and $\|V^{11}\|\le10620487/1048576$. Before multiplication, integer range checks bound every product, accumulator and chord operation. For each fourth-power block, independent arbitrary-precision multiplication checks $245$ rounded-square entries and five fourth-power entries, including interior and boundary positions. Further direct products check five complete $7\times7$ square entries at carriers $2,3,64,3890,26999$. These samples support the programs; acceptance uses every scalar row, not the samples alone.

The complete receipts verify, individually,

$$
\frac{L_{b(p)}}2-C_p>-\frac{130219249}{250000000},
\qquad 1\le p\le26999,
\qquad
b(p)=\begin{cases}p,&p\in\mathcal P_4,\\\min(p,64),&p\notin\mathcal P_4.\end{cases}
$$

Here $C_p$ is the upward-rounded complete arithmetic bound from the square or fourth-power certificate. Thus the same matching-carrier lower bound holds for every nonzero signed carrier; none of the low blocks is inferred from the smaller five-sector compression.

**The exact domain and complete mixed floor.** The positive partial Gamma forms increase to their limit, with a uniformly bounded error against their corresponding partial diagonals. Consequently,

$$
\mathcal S_7\cap\operatorname{Dom}\mathfrak g
 =\left\{\sum_{p\ne0}c_p:
   \sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

Finite carrier sums are a form core: both the weighted diagonal tail and the bounded error tail tend to zero. Mere $L^2$ convergence is not substituted for form convergence. The complete crossing allowances apply across low and high carriers as well as across their signs and sectors. For every nonzero $f\in\mathcal S_7\cap\operatorname{Dom}\mathfrak g$,

$$
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 >-\frac{130219249}{250000000}
   -\frac{1435648021}{573440000}
 =-\frac{5419811642457}{1792000000000}
 >-\frac{121}{40}.
$$

The final strict margin is $988357543/1792000000000$. This establishes the complete mixed floor on the seven-sector closure, with all nonzero signed carriers and the full Gamma and arithmetic kernels. The other $1017$ phase sectors remain outside this subspace. The original continuous-tail floor and the $17/2$ Schur gap with its finite-rank correction remain unresolved. The [Schur appendix](appendix-b-cm-multilevel-schur.md#sec-ou-appb-cm-signed-residual-certificate) already gives complete residual Gram acceptance with coefficient $2/17$ and margin $1/10^8$; its matching continuous lower bound remains missing.

## The Nine-Sector Boundary and the Complete Mixed Floor

<a id="the-nine-sector-boundary-and-the-high-carrier-lower-bound"></a>

The seven-sector certificate controls a balanced phase compression, but it does not cover the additional fine-cell directions. We now enlarge it to $S_9=\{-4,-3,-2,-1,0,1,2,3,4\}$ and keep every cross-sector, signed-carrier, and finite-endpoint correction in one budget. This remains a manual derivation (`ARGUED`) supported by rational-interval and integer receipts; it is not Lean verification.

Keep $N=512$, $M=1024$, $m=NM=524288$, $h=10/m$, and $T=2\pi/h$. Each carrier $p\ne0$ has an independent complex $N$-dimensional envelope in each of the nine sectors. Let $\mathcal S_9$ denote the closed span of all these basis vectors. Write $w_s=e^{2\pi i s/M}$, $W=\operatorname{diag}(w_s)$, $D_0=I-W$, and

$$
\begin{aligned}
(C_b)_{st}&=\frac1M\sum_{k=0}^{b-1}(w_t/w_s)^k,\\
K_b&=WJ/M-C_bD_0,\\
H_b(z)&=D_0+(1-z)K_b,\qquad |z|=1.
\end{aligned}
$$

Here $J=\mathbf1\mathbf1^*$ and $0\le b<M$. For $d=aM+b$, the bilateral envelope symbol satisfies $B_d(z)-B_{d+1}(z)=z^aW^bH_b(z)$. It is then orthogonally compressed to the original $N$ envelope cells, so both outer endpoints and the carry at $b=M-1$ remain. Since $C_b$ is a Fourier compression of a coordinate projection, $0\preceq C_b\preceq I$, and

$$
\|K_b\|\le 9/M+2\sin(4\pi/M)<239/7168.
$$

For all $1024$ residues, the complete receipts check all nine LDL pivots of

$$
(3/100)^2I-H_b(e^{2\pi i j/8})^*H_b(e^{2\pi i j/8})\quad(0\le j<8)
$$

There are $8192$ complete matrices and $73728$ strictly positive pivots; every nine-by-nine elimination retains all $36$ cross-sector pairs. At interval scale $10^{40}$, Machin's formula encloses $\pi$. After reduction to $|x|<4$, a degree-sixty Taylor polynomial with remainder $4^{62}/62!$ encloses cosine. Every interval division requires a strictly positive denominator lower endpoint. A supporting-sinusoid lemma compares every angle with its nearest eight-angle sample, with loss $\|K_b\|\pi^2/(2\cdot8^2)$, giving

$$
\kappa_9:=\sup_d\|B_d-B_{d+1}\|
 <\frac{9152543}{280985600}<\frac{33}{1000}.
$$

Independent exact arithmetic over $\mathbb Q(\sqrt3,i)$ checks $26973$ finite-overlap entries, including $23976$ outer-endpoint entries and $2187$ wrap-carry entries. They check the finite-overlap identities at $M=12$, without estimating the spectrum at $M=1024$.

### Complete Gamma and Arithmetic Crossing Budgets

The finite resolvent from the preceding sections keeps the same form for the nine-dimensional sector factor. For $0<\rho<1$, $u=1-\rho$, $\beta=\rho^M$, and the zero-extended one-step shift $\mathsf U$ on the original $N$ envelope cells,

$$
\mathcal R_\rho=A_\rho\otimes I_N+\frac{u(1-\beta)}M b_\rho a_\rho^{\mathsf T}\otimes(I_N-\mathsf U)(I_N-\beta\mathsf U)^{-1}.
$$

Here $(a_\rho)_s=(1-\rho w_s)^{-1}$, $b_\rho=Wa_\rho$, and $(A_\rho)_{ss}=(1-w_s)/(1-\rho w_s)$. The transpose is still not an adjoint, and $\mathsf U^N=0$ makes the inverse a finite sum; the two endpoint corrections therefore survive. Directly from the finite boundary differences, $\mathcal R_\rho=\sum_{d=0}^{m-1}\rho^d(B_d-B_{d+1})$, so $\|u\mathcal R_\rho\|\le\kappa_9$.

Pairing positive and negative carriers into even and odd parts gives the same reflected signed-Cauchy factorization for the complete Gamma error. The estimate $\|\mathcal L_J\|^2\le2\pi^2/T+3/T^2$, together with $hT=2\pi$, $T>327680$, and $25/8<\pi<22/7$, gives $\varepsilon_9=(33/1000)(44/7+3/1024000)$; the arithmetic bound is $\eta_9=97(33/1000)$. Thus, for every finite Gamma index subset and every finite signed-carrier set, with the diagonal using the same Gamma indices,

$$
\begin{aligned}
\|G_J-D_J\|&<\varepsilon_9:=\frac{1486848693}{7168000000}<\frac{21}{100},\\
\|V_{\mathrm{off}\ p}\|&<\eta_9:=\frac{3201}{1000},\\
\frac{\varepsilon_9}{2}+\eta_9&=\frac{47376384693}{14336000000}.
\end{aligned}
$$

These budgets retain the complete Gamma tail, cancellation between carrier signs, and all $322$ signed arithmetic terms in the full-integer Hilbert commutator, including the primitive corrections at $25$, $625$, and $15625$. Independent exact resolvent receipts check $3645$ finite entries, $729$ twisted-symbol entries, and three signed quadratic factorizations. Monotone convergence of the positive partial Gamma forms and their uniformly bounded error against the corresponding partial diagonals give the exact form domain

$$
\mathcal S_9\cap\operatorname{Dom}\mathfrak g
 =\left\{\sum_{p\ne0}c_p:
   \sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

Finite carrier sums form a core; the weighted tail condition cannot be replaced by bare $L^2$ convergence.

### A Complete Positive Lower Bound for the Lowest Carriers

Gamma growth at high carriers cannot replace a matching-block certificate at the lowest carrier. For $p=1$, retaining all nine sectors, all $322$ signed arithmetic terms and both finite endpoints gives

$$
\begin{aligned} L_1&=\frac{14655530859}{500000000},\\ \|V^{11}\|&\le C_1:=\frac{10916271}{1048576},\\ \frac{L_1}{2}-C_1&=\frac{8693685402357}{2048000000000}. \end{aligned}
$$

Here $L_1<\tau_0(T)$. Use the first $64$ terms of the complete positive Gamma series above and its integral tail bound: at $t=327680<T$, the tail bound is $\log(1+4t^2/129^2)$. Write each logarithm argument as $2^e y$, $1\le y<2$, use $2\sum_{k=0}^{11}((y-1)/(y+1))^{2k+1}/(2k+1)$ to bound $\log y$ and $\log2$ below, and round down to denominator $10^9$. All omitted logarithm-series terms are positive.

**An operator norm from the complete finite matrix.** Put $D=2^{20}$ and $W_0=2^{25}$. Round phases and weighted finite-overlap coefficients at denominator $W_0$, then their products at denominator $D$, to obtain a Hermitian block-Toeplitz matrix $Q$. Each weighted term has modulus below $49$, and each phase and coefficient has rounding error below $3/W_0$ in modulus. Thus $200/W_0+2/D$ bounds the product error per term. Integer intervals also check $d_n\not\equiv1023\pmod{1024}$ for every actual fine-cell shift, so adjacent interpolation shifts share two envelope lags; zero extension discards lags beyond the original interval. Each row has at most two lags, nine target sectors and two Hermitian orientations, giving

$$
\begin{aligned} \|V^{11}-Q\|&\le\delta_9,\\ \delta_9&=36\cdot322\left(\frac{200}{2^{25}}+\frac2{2^{20}}\right)  =\frac{47817}{524288}. \end{aligned}
$$

All norms below are operator norms on complex Euclidean space. Write $Q_{ij}=q_{j-i}/D$, $q_{-d}=q_d^*$, where $q_d$ is a nine-by-nine Gaussian-integer matrix and $0\le i,j<N$. For $S_{ij}=\sum_{k=0}^{N-1}q_{k-i}q_{j-k}$, shifting the finite summation index gives

$$
S_{i+1,j+1}-S_{ij}
 =q_{-i-1}q_{j+1}-q_{N-1-i}q_{-(N-1-j)}
 \qquad(0\le i,j<N-1).
$$

The products add the left endpoint and remove the right endpoint, retaining their matrix order. This computes the complete $Q^2=S/D^2$, rather than substituting a periodic symbol. With $E=4096$, truncate each real and imaginary component of $EQ^2$ toward zero to obtain a Hermitian Gaussian-integer matrix $R$. Scalar entry errors are below $2/E$. In dimension $4608$, the finite Schur bound from row and column sums gives

$$
\|Q^2-R/E\|\le\frac{2\cdot4608}{E}=\frac94.
$$

The complete integer computation covers $R^2$ in all $4608$ scalar rows. For the ratio $\min(|\Re z|,|\Im z|)/\max(|\Re z|,|\Im z|)$, rational chords at $0,5/12,3/4,1$ bound complex moduli. The corresponding square-root upper bounds are $1,13/12,5/4,99/70$; convexity gives the upper direction. After upward integer rounding, twice every absolute row sum is at most $B=364595699334$, with $2\cdot426963^2<B\le2\cdot426964^2$. Hermitian symmetry also bounds the column sums, and the Euclidean operator norm satisfies $\|A\|^2=\|A^2\|$ for Hermitian matrices, hence

$$
\begin{aligned}
\|R\|&\le426964,\\
\|Q^2\|&\le\frac{426964+9216}{4096}=\frac{109045}{1024},\\
\|Q\|&\le\frac{10820637}{1048576},\\
\|V^{11}\|&\le\frac{10820637}{1048576}+\delta_9=C_1.
\end{aligned}
$$

The last square root is rounded upward by integer inequalities. The original program checks overflow bounds before multiplication. Independent arbitrary-precision products check $405$ entries of the first square and five fourth-power entries; the complete matrix computation supplies the full row-sum certificate. Reproduction sources, hashes and original acceptance receipts are in [the complete lowest-carrier integer certificate](https://gist.github.com/AlyciaBHZ/a8f46b858663cc6923bfab231559fab9/871fdc12cacb4d0d0e603aca048fb6257205ec4c). This is a manual mathematical and integer-certificate result, not Lean verification.

Complex conjugation sends $(s,1)$ to $(-s,-1)$ and preserves the balanced sector set and both complete forms. The same bound therefore covers $p=-1$. Let $\mathcal S_{9,\pm1}$ contain only these two carriers; it is finite-dimensional and lies in the complete Gamma form domain. Subtracting the established complete cross-sector and signed-carrier allowances, every nonzero $f\in\mathcal S_{9,\pm1}$ satisfies

$$
\begin{aligned}
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 &>\frac{8693685402357}{2048000000000}
  -\frac{47376384693}{14336000000}\\
 &=\frac{13479413123499}{14336000000000}>\frac9{10}.
\end{aligned}
$$

This positive floor covers only the two lowest signed carriers. The complete nine-sector bound also needs individual certificates for the other $60998$ positive matching blocks and their coupling to all other carriers; we combine these blocks with the high-carrier bound next.

### Matching Blocks for All Carriers and the Complete Mixed Floor

<a id="the-high-carrier-result-and-the-unresolved-low-carrier-blocks"></a>

The lowest-carrier computation illustrates the complete finite argument. Higher carriers can pay more arithmetic cost from Gamma growth. At $p=61000$, the positive Gamma head and logarithmic tail give

$$
L_{61000}=\frac{12837080001}{250000000},\qquad
\frac{L_{61000}}2-\frac{1269}{50}
=\frac{147080001}{500000000}.
$$

Since $\tau_0$ is increasing and $\|V_{10}\|<1269/50$, this is a strict matching-block lower bound for every $|p|\ge61000$. The remaining $60999$ positive blocks use their own complete $4608$-dimensional certificates; the seven-sector compression cannot supply them. The [reproduction sources](https://gist.github.com/AlyciaBHZ/a8f46b858663cc6923bfab231559fab9/871fdc12cacb4d0d0e603aca048fb6257205ec4c) retain all $322$ signed terms and both ordered finite endpoint corrections.

**Complete finite matching blocks.** Use the same phase and weight denominator $2^{25}$, coefficient denominator $D=2^{20}$ and error $\delta_9=47817/524288$ as for the lowest carrier. For each $2\le p\le60999$, the complete Toeplitz-square recurrence gives all scalar row sums. If $u_p$ is the resulting integer upper bound for twice the largest scalar row sum, the least integer $r_p$ with $2r_p^2\ge u_p$ gives

$$
\|V^{pp}\|\le C_p^{(2)}:=r_p/D+\delta_9.
$$

These squared-row bounds suffice for $60915$ carriers. The other blocks, together with the previously established lowest one, are precisely

$$
\mathcal P_4=\{1,\ldots,71,74,75,78,79,81,82,84,85,92,96,101,125,127\}.
$$

For $p\in\mathcal P_4$, truncate each component of $E_pQ_p^2$ toward zero to obtain the Hermitian integer matrix $R_p$, with $E_1=4096$ and $E_p=512$ otherwise. Put $d=4608$. Every scalar row of $R_p^2$ participates in an upward-rounded integer certificate $\max_i\sum_j|(R_p^2)_{ij}|\le\rho_p^2$. The Euclidean operator-norm identity for Hermitian matrices therefore gives

$$
\|Q_p^2-R_p/E_p\|\le2d/E_p,\qquad
\|V^{pp}\|\le\sqrt{\frac{\rho_p+2d}{E_p}}+\delta_9\le C_p^{(4)}.
$$

Define $C_p^{(4)}$ by rounding the last square root upward at denominator $D$ and adding $\delta_9$. Set $C_p=C_p^{(4)}$ on $\mathcal P_4$ and $C_p=C_p^{(2)}$ elsewhere. Integer range checks precede multiplication, endpoint updates and row accumulation. Each refined block also has $405$ independently multiplied rounded-square entries and five fourth-power entries, covering interior and boundary positions. Further direct products check five complete $9\times9$ square entries at carriers $2,3,1024,3890,60999$. These samples check the programs; the norm acceptance uses all $4608$ scalar rows.

The [complete finite acceptance receipts](https://gist.github.com/AlyciaBHZ/4e92e70961499061698dae7666da0683/d3429dfe76dcf837fa65cb7169cf43beea93858e) verify every carrier separately:

$$
\begin{aligned}
\frac{L_{b(p)}}2-C_p&>\frac{147080001}{500000000},
 &&1\le p\le60999,\\
b(p)&=\begin{cases}p,&p\in\mathcal P_4,\\\min(p,1024),&p\notin\mathcal P_4.\end{cases}
\end{aligned}
$$

The endpoints $L_p$ use the positive rational logarithm expansion already defined above; monotonicity justifies reusing $L_{1024}$ for larger unrefined carriers. Conjugation sends $(s,p)$ to $(-s,-p)$ and preserves both forms, so the balanced sector set transfers all positive-block certificates to their negative partners.

**The closed-subspace conclusion.** The preceding Gamma and arithmetic crossing estimates are linear in the boundary upper bound. Retaining the sharper certified value $\kappa_9^*=9152543/280985600$ makes the complete crossing loss strictly smaller than

$$
\ell_9^*:=\kappa_9^*\left(97+\frac{22}{7}+\frac3{2048000}\right)
=\frac{13139830245067403}{4028209561600000}.
$$

Every matching block now has the same strict lower bound. Subtract $\ell_9^*$ once, including crossings between low and high carriers. First on finite carrier sums, then on their exact Gamma form closure, every nonzero $f\in\mathcal S_9\cap\operatorname{Dom}\mathfrak g$ satisfies

$$
\begin{aligned}
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
&>\frac{147080001}{500000000}-\ell_9^*\\
&=-\frac{7471807570231704923}{2517630976000000000}>-3>-\frac{121}{40}.
\end{aligned}
$$

The strict margin above $-3$ is $81085357768295077/2517630976000000000$. Form convergence follows from the weighted carrier condition above and the uniformly bounded complete crossing error. Any nonzero vector has a nonzero carrier component with a strictly positive diagonal margin, so strictness persists on the closure. This covers all nonzero signed carriers in the nine-sector closure, rather than only its high-carrier part.

The other $1015$ phase sectors remain outside this subspace. The full continuous tail and the finite-rank-corrected $17/2$ Schur gap remain unresolved. The [Schur appendix](appendix-b-cm-multilevel-schur.md#sec-ou-appb-cm-signed-residual-certificate) already supplies complete residual Gram acceptance with coefficient $2/17$ and margin $1/10^8$; its matching continuous lower bound is still missing. The boundary and complete crossing suppliers are recorded in [the nine-sector certificate](https://gist.github.com/AlyciaBHZ/35baf77c2bd86dc0cd515ccfd97c82bc/eaa4e27725f6cfad4273bae648995a37f76b5c96).

## The Eleven-Sector Boundary and Its High-Carrier Domain {#sec-ou-appb-cm-eleven-sector-boundary}

The complete nine-sector floor still controls only part of the fine-cell phase directions. Add one direction on each side, taking $S_{11}=\{-5,-4,\ldots,4,5\}$, and keep the same $N,M,h,T$, interval length, and zero extension at both endpoints. Every nonzero signed carrier has an independent eleven-sector envelope. We first control the complete crossing cost of these added directions, then determine which carriers Gamma growth can cover. These are manual derivations (ARGUED), not yet Lean verification.

### The Complete Boundary Symbol

Use the preceding $W,D_0,C_b,K_b,H_b$, with sector indices enlarged to $S_{11}$. For $0\le d<m$ and $d=aM+b$, the finite boundary difference is still an orthogonal compression of the bilateral envelope symbol $z^aW^bH_b(z)$. Since $C_b$ is a Fourier compression of a coordinate projection, $0\preceq C_b\preceq I$, and

$$
\begin{aligned}
K_b&=W\mathbf1\mathbf1^*/M-C_bD_0,\qquad
H_b(z)=D_0+(1-z)K_b,\\
\|K_b\|&\le11/M+2\sin(5\pi/M)<\frac{297}{7168}.
\end{aligned}
$$

For all $1024$ residues and eight angular samples, exact interval arithmetic checks

$$
(3/80)^2I-H_b(e^{2\pi i j/8})^*H_b(e^{2\pi i j/8})
\succ0\qquad(0\le j<8).
$$

This gives $8192$ complete eleven-by-eleven matrices and $90112$ strictly positive LDL pivots, retaining all $55$ cross-sector pairs in every elimination. Interval endpoints are integers at scale $10^{40}$; Machin's alternating formula encloses $\pi$, a degree-sixty Taylor polynomial with remainder $4^{62}/62!$ encloses cosine after reduction to $|x|<4$, and every division requires a strictly positive denominator lower endpoint. Acceptance uses no floating eigenvalues.

The preceding supporting-sinusoid lemma controls the gaps between the eight samples. At a global norm-maximizing angle, choose a maximizing unit input and its normalized image. The resulting scalar sinusoid attains its global maximum at the same point. At angular distance $\delta$, its loss is at most $\|K_b\|(1-\cos\delta)\le\|K_b\|\delta^2/2$. Thus, without assuming simplicity of the largest singular value,

$$
\begin{aligned}
\kappa_{11}:=\sup_d\|B_d-B_{d+1}\|
&<\frac3{80}+\frac{297}{7168}\frac{(22/7)^2}{2\cdot8^2}\\
&=\frac{2287077}{56197120}<\frac1{24}.
\end{aligned}
$$

Orthogonal compression cannot increase the norm, so both outer endpoints and the carry at $b=M-1$ remain in this result. Independent exact arithmetic over $\mathbb Q(\sqrt3,i)$ checks $40293$ finite-overlap entries at $M=12,N=3$ with eleven distinct sectors, including $35816$ entries touching an outer endpoint and $3267$ at carry residues. These checks establish identities, without extrapolating the small-scale spectrum to $M=1024$.

### Complete Crossing Budgets and the High-Carrier Floor

The finite resolvent formula above is unchanged apart from its eleven-dimensional sector factor. Its rank-one term still uses a transpose without conjugation, and the envelope shift still satisfies $\mathsf U^N=0$. Independent exact checks cover $5445$ finite resolvent entries, $1089$ twisted-symbol entries, and three signed quadratic factorizations.

The signed Cauchy-operator bound is independent of the sector dimension. For any finite Gamma index set $J$ and any finite signed-carrier set, use the same indices to form the diagonal $D_J$. The reflection factorization and $\|\mathcal L_J\|^2\le2\pi^2/T+3/T^2$ give

$$
\begin{aligned} \|G_J-D_J\|&<\varepsilon_{11}  :=\frac1{24}\left(\frac{44}7+\frac3{1024000}\right)  =\frac{45056021}{172032000}<\frac{27}{100},\\ \|V_{\mathrm{off}\ p}\|&<\eta_{11}:=\frac{97}{24},\\ \frac{\varepsilon_{11}}2+\eta_{11}  &=\frac{1435648021}{344064000}. \end{aligned}
$$

These budgets retain the complete Gamma tail, coupling between carrier signs, all $322$ signed arithmetic terms, and the primitive corrections at $25,625,15625$. A finite carrier set need not be closed under sign reversal: it is an orthogonal compression of the bounded error operator on the full signed space. Monotone convergence of the positive partial forms, together with the uniform bounded error, also gives the exact domain

$$
\mathcal S_{11}\cap\operatorname{Dom}\mathfrak g
=\left\{\sum_{p\ne0}c_p:
\sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

Use the positive Gamma head and logarithmic tail lower bound above, substitute $p=150000$, and round down at denominator $10^9$. This gives $L_{150000}=3321740179/62500000$, $L_{150000}/2-1269/50=149240179/125000000$.

Monotonicity of $\tau_0$ and the complete arithmetic bound $\|V_{10}\|<1269/50$ control every matching block with $|p|\ge150000$. Subtract the complete crossing loss $\varepsilon_{11}/2+\eta_{11}$ from the matching lower bound above: the mixed quotient is strictly above $-16013478709693/5376000000000>-3$ for every nonzero $f$ in the exact Gamma form domain of the eleven-sector closure restricted to these carriers.

The strict margin is $114521290307/5376000000000$. The same monotone sufficient criterion first passes at $p=146839$; failure of that criterion at the preceding integer is not a negative Rayleigh-quotient witness.

[Exact eleven-sector reproduction sources and complete pivot receipts](https://gist.github.com/AlyciaBHZ/a364ef3e175c9dec86618cfe153a1575/e845b665a620422eba5cc4c48294acc77f0f6763) provide the interval and algebraic evidence for the boundary, crossing budgets and high-carrier floor above. Low carriers require separate control of their complete matching blocks because Gamma growth alone is insufficient.

### A Complete Lower Bound for the Lowest Carriers

For $p=1$, apply the nine-sector finite-matrix method to all eleven sectors, retaining every ordered cross-sector product, all $322$ signed arithmetic terms and both finite endpoints. The complete $5632$-dimensional certificate gives $L_1=14655530859/500000000<\tau_0(T)$, $\|V^{11}\|\le C_1:=11153551/1048576$, $L_1/2-C_1=8230247902357/2048000000000$. The Gamma lower endpoint still evaluates the series at $t=327680<T$, using its first $64$ positive terms and the integral tail $\log(1+4t^2/129^2)$. The twelve-term positive rational logarithm expansion above, rounded down at denominator $10^9$, gives $L_1$. An independent fifty-term logarithm enclosure with an explicit positive tail also exceeds this endpoint.

**The enlarged complete integer norm certificate.** Keep the phase and weight denominator $W_0=2^{25}$ and coefficient denominator $D=2^{20}$. Each weighted compression entry has modulus below $49$; phase and weight rounding each have modulus error below $3/W_0$, and each product error is at most $200/W_0+2/D$. Every actual displacement still satisfies $d_n\not\equiv1023\pmod{1024}$. Each row therefore needs only two envelope lags, eleven target sectors and both Hermitian orientations; lag $512$ is discarded by zero extension. The resulting Hermitian matrix $Q$ satisfies $\|V^{11}-Q\|\le\delta_{11}=44\cdot322(200/2^{25}+2/2^{20})=58443/524288$. Apply the ordered Toeplitz-square recurrence and componentwise truncation derived for nine sectors, now with $E=4096$ and $n=5632$, retaining both finite endpoints and the matrix product order.

For $R^2$, the complete integer computation covers all $5632$ scalar rows and $15862528$ upper-triangle entries, using the rational chords above and integer ceiling divisions to bound complex moduli. The largest upper bound on twice the absolute row sum is $B=391623085889$, with $2\cdot442505^2<B\le2\cdot442506^2$. Hermitian symmetry controls the column sums. The preceding fourth-power estimate gives $C_1$ above, using $\|A\|^2=\|A^2\|$ for Hermitian matrices in the complex Euclidean operator norm. The final square root is rounded upward by the exact integer inequalities $11036664^2\cdot4096<D^2(442506+11264)\le11036665^2\cdot4096$. The program checks integer ranges before multiplication, endpoint updates and row-sum accumulation. Arbitrary-precision integer arithmetic independently checks $605$ first-square entries and five fourth-power entries, covering interior positions and both endpoints; the norm certificate uses every row, rather than these samples. [Eleven-sector lowest-carrier reproduction sources and complete receipts](https://gist.github.com/AlyciaBHZ/934ff83429256cebeb7ca127c15b5f1a/4dabd699d37a333cf2d34acd489ef4deadf73aeb) retain the exact interval coefficients, integer program and complete crossing suppliers. This is manual mathematics with integer certificates, not Lean verification.

**The two signed unit carriers.** Complex conjugation sends $(s,1)$ to $(-s,-1)$ and preserves the balanced sector set and both complete forms, so the same matching bound covers $p=-1$. Write $\mathcal S_{11,\pm1}$ for the eleven-sector subspace containing only these two carriers. It is finite-dimensional and lies in the complete Gamma form domain. After subtracting the complete crossing loss above, every nonzero $f\in\mathcal S_{11,\pm1}$ satisfies $\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}>\frac{8230247902357}{2048000000000}-\frac{1435648021}{344064000}=-\frac{6620796675503}{43008000000000}>-\frac4{25}$. The strict margin above $-4/25$ is $260483324497/43008000000000$. This negative lower bound proves neither positivity nor a negative Rayleigh-quotient witness. It includes the complete Gamma tail, coupling between carrier signs and every signed arithmetic term.

**From unit carriers to a finite carrier band.** For each $p=2,\ldots,656$, set $t_p=327680p<pT$ and use the same complete Gamma head and positive logarithmic tail bound to obtain $L_p<\tau_0(pT)$. Each complete matching block still has dimension $5632$ and retains the original length-ten interval, all $322$ signed arithmetic terms, the three primitive corrections and zero extension at both endpoints. Complete reproduction sources and original integer receipts are grouped by carrier: [$2\le p\le16$](https://gist.github.com/AlyciaBHZ/affc3027a4f1adfaee0cb596818317ec/4444c16640768148087f654e5c5aabc6244e0e65), [$17\le p\le32$](https://gist.github.com/AlyciaBHZ/a992b751a82c12f81b294520f0711547/91d328f5063b6faa648eedbdcc9b7dafb7ba3d1b), [$33\le p\le48$](https://gist.github.com/AlyciaBHZ/3835faa11ef166b5656a35d404bda0c9/50cffbdefb5f1f8bf005c89aa10d4cf3d98f98a9), [$49\le p\le64$](https://gist.github.com/AlyciaBHZ/0ec6976ba90d7f9a663b6a12279c9eba/cb04d785c068dde0e7657774f92eb18ec7a68b6d), [$65\le p\le80$](https://gist.github.com/AlyciaBHZ/5e4160a172406dccd9e4a9831ab9db9c/55b8d7fef2f7451adb439f94959366534c8e5723), [$81\le p\le96$](https://gist.github.com/AlyciaBHZ/a111dd58bbb62811aeb94d671d85e528/a6f60608e0bcd65f905e78e5b05d6f98447b2778), [$97\le p\le112$](https://gist.github.com/AlyciaBHZ/40488b0add18c373b90f899f2a25443a/97c775c755098505a12a86737e74b66753fe61f6), [$113\le p\le128$](https://gist.github.com/AlyciaBHZ/1c2dbd13c395eae50c716aaacf0fb944/01dbf574883e0f84877bc092b7b9525069294144), [$129\le p\le144$](https://gist.github.com/AlyciaBHZ/ff394ce1af433fd698548addbe449d01/d6e0eb9780099598b62f41ebe831e38226285a6d), [$145\le p\le160$](https://gist.github.com/AlyciaBHZ/c34f2eef1b38f209c98c71629280d79a/4140c6d325e2ef6d6f997fbd106e066f7157354c), [$161\le p\le176$](https://gist.github.com/AlyciaBHZ/fba47ae7508c739bb52ff857380a22d2/e2c9b99f963fa1d4baaf4630e82f0c05b45e6e44), [$177\le p\le192$](https://gist.github.com/AlyciaBHZ/9e9fa2b69ccb299a7087d54b4367b33c/ce6813d8ac72dfdaa584e696e1abcf93e4a43a7c), [$193\le p\le208$](https://gist.github.com/AlyciaBHZ/744e1dd191a4a98a1b660006107f155a/042f791ede17dc37f6747add13b321fe81bb0490), [$209\le p\le224$](https://gist.github.com/AlyciaBHZ/c82a6f8066fc92e28275ac26b6aa9d35/4a76b99b49d82d468085addf7933807080cdb316), [$225\le p\le240$](https://gist.github.com/AlyciaBHZ/fec575fd37b700576e7b8215a9bedbd6/f882861cc7764ff079c0cc3f7e5ca921ba1a841a), [$241\le p\le256$](https://gist.github.com/AlyciaBHZ/ff9036448c693ea5e4bcb868c327d08f/b5531587746900cbcbf88ad67cf53562e648b39d), [$257\le p\le272$](https://gist.github.com/AlyciaBHZ/8b1e23e7777eee10e950bf8d9372fe47/174bc4ac6de86aa0bc684926a2e1482a57fd6d42), [$273\le p\le288$](https://gist.github.com/AlyciaBHZ/f29ce16da437ac52d9d9cd09747b7ef2/73eea5f2577cdb5185756c5b462b86e68ef9f7dd), [$289\le p\le304$](https://gist.github.com/AlyciaBHZ/b7607e40420e2045394a6ddc3322690d/ac15a2d677490d7e49726c7211db683ab305f56c), [$305\le p\le320$](https://gist.github.com/AlyciaBHZ/b765116b3ced32bfdc6c75c80c6df3f9/42aa2729f5d95605f0420d9b85d7130fed29ea97), [$321\le p\le336$](https://gist.github.com/AlyciaBHZ/649954b2af2c9a1bc5a6f21b9baaff67/526764df115ba9bf70dfede5a653a40fc857c6ac), [$337\le p\le352$](https://gist.github.com/AlyciaBHZ/228190a0c57013cd0767e27292c5cbf8/9f9e84314d50fe3c432ae21f672708f1480ad109), [$353\le p\le368$](https://gist.github.com/AlyciaBHZ/7c5b9c3ba6578b6cf889cc5dee6c9cde/155805ed88239e814f0a1c491d2c57db851ec3c2), [$369\le p\le384$](https://gist.github.com/AlyciaBHZ/6acd63d5579166fd84b167f11a077b69/0c52d9bd679e14321afe216f3d16784d85c742c4), [$385\le p\le400$](https://gist.github.com/AlyciaBHZ/e10eba95547f96cbfb8a1efb82a1cf03/c0171fa0a02aae2ff04739b18f216e2cdcbdedb1), [$401\le p\le416$](https://gist.github.com/AlyciaBHZ/4dbde860b9044298bfff705e32df881a/bbc060a679c0a574beb423e233b8bd4535a3d515), [$417\le p\le432$](https://github.com/the-omega-institute/trureturing-experiments/tree/1f4d6299483e826653e812c4db8fc459db914657/experiments/cm-eleven-sector/p417-432), [$433\le p\le448$](https://github.com/the-omega-institute/trureturing-experiments/tree/5be397eaea9de553ff103939efe82616fbd51e15/experiments/cm-eleven-sector/p433-448), [$449\le p\le464$](https://github.com/the-omega-institute/trureturing-experiments/tree/4b1e14b621bd642fde90b0441b983dd2840cf9e3/experiments/cm-eleven-sector/p449-464), [$465\le p\le480$](https://github.com/the-omega-institute/trureturing-experiments/tree/2ff43cffcda0feafa85c3b6190853ecf37f886b6/experiments/cm-eleven-sector/p465-480), [$481\le p\le496$](https://github.com/the-omega-institute/trureturing-experiments/tree/510d7ce06385eb6abd389c0e7bf7c48287b441cf/experiments/cm-eleven-sector/p481-496), [$497\le p\le512$](https://github.com/the-omega-institute/trureturing-experiments/tree/a614df5de21c50c7abd17a4301bd8020dffee2a4/experiments/cm-eleven-sector/p497-512), [$513\le p\le528$](https://github.com/the-omega-institute/trureturing-experiments/tree/5b487e170ae6b47e32e54e0dd27eb880102419b9/experiments/cm-eleven-sector/p513-528), [$529\le p\le544$](https://github.com/the-omega-institute/trureturing-experiments/tree/195b077fbed9700bbe1d4c234c5dd87acfce9364/experiments/cm-eleven-sector/p529-544), [$545\le p\le560$](https://github.com/the-omega-institute/trureturing-experiments/tree/0a5c623b16545d0e562695f56df4a1596f15a7fb/experiments/cm-eleven-sector/p545-560), [$561\le p\le576$](https://github.com/the-omega-institute/trureturing-experiments/tree/4990fe46b578a7cc80976515bf529ca64cde2070/experiments/cm-eleven-sector/p561-576), [$577\le p\le592$](https://github.com/the-omega-institute/trureturing-experiments/tree/60c4b7eff057a8d615719f39f3f6054c7d79ffb8/experiments/cm-eleven-sector/p577-592), [$593\le p\le608$](https://github.com/the-omega-institute/trureturing-experiments/tree/f37ccd55d1e27d9ecc87d5944c0e289947e041a2/experiments/cm-eleven-sector/p593-608), [$609\le p\le624$](https://github.com/the-omega-institute/trureturing-experiments/tree/6515efba8f4e2aad1a13abc030141d5fb6526ac6/experiments/cm-eleven-sector/p609-624), [$625\le p\le640$](https://github.com/the-omega-institute/trureturing-experiments/tree/2f5826925c05146919bea15354d629b079a8e48c/experiments/cm-eleven-sector/p625-640), [$641\le p\le656$](https://github.com/the-omega-institute/trureturing-experiments/tree/146ebc3fa5ec36d31b4aed6010f36a22ec6a982e/experiments/cm-eleven-sector/p641-656). Read each row from left to right for the exact rational endpoints; $C_p$ bounds $\|V^{pp}\|$ above.

| $p$ | $L_p$ | $C_p$ | $p$ | $L_p$ | $C_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $2$ | $30697356079/1000000000$ | $10781591/1048576$ | $3$ | $6301657259/200000000$ | $11252715/1048576$ |
| $4$ | $802091261/25000000$ | $1384461/131072$ | $5$ | $32529937543/1000000000$ | $10806389/1048576$ |
| $6$ | $2055911291/62500000$ | $5571093/524288$ | $7$ | $1037590063/31250000$ | $10871619/1048576$ |
| $8$ | $33469944801/1000000000$ | $11063581/1048576$ | $9$ | $4213188859/125000000$ | $11057363/1048576$ |
| $10$ | $1059882247/31250000$ | $1374819/131072$ | $11$ | $34106852263/1000000000$ | $11339819/1048576$ |
| $12$ | $34280875017/1000000000$ | $695425/65536$ | $13$ | $34440960433/1000000000$ | $11001191/1048576$ |
| $14$ | $34589176377/1000000000$ | $11352907/1048576$ | $15$ | $868179053/25000000$ | $2745861/262144$ |
| $16$ | $17428119581/500000000$ | $11077133/1048576$ | $17$ | $17488744203/500000000$ | $11143039/1048576$ |
| $18$ | $35091805233/1000000000$ | $11128629/1048576$ | $19$ | $8799984919/250000000$ | $2808369/262144$ |
| $20$ | $7060505253/200000000$ | $11052443/1048576$ | $21$ | $35400106593/1000000000$ | $5512839/524288$ |
| $22$ | $69322552/1953125$ | $11013725/1048576$ | $23$ | $35582050149/1000000000$ | $2852783/262144$ |
| $24$ | $17833584689/500000000$ | $11022651/1048576$ | $25$ | $35748813367/1000000000$ | $11135525/1048576$ |
| $26$ | $17913627397/500000000$ | $348945/32768$ | $27$ | $718054709/20000000$ | $10941417/1048576$ |
| $28$ | $17987735369/500000000$ | $11010029/1048576$ | $29$ | $18022826689/500000000$ | $1393429/131072$ |
| $30$ | $36113456481/1000000000$ | $10915099/1048576$ | $31$ | $36179036127/1000000000$ | $5473411/524288$ |
| $32$ | $36242533523/1000000000$ | $342293/32768$ | $33$ | $36304076841/1000000000$ | $5640965/524288$ |
| $34$ | $36363782767/1000000000$ | $11273969/1048576$ | $35$ | $36421757841/1000000000$ | $5502143/524288$ |
| $36$ | $7295619919/200000000$ | $11097101/1048576$ | $37$ | $36532897543/1000000000$ | $11019291/1048576$ |
| $38$ | $36586234037/1000000000$ | $5505119/524288$ | $39$ | $3663818501/100000000$ | $10806891/1048576$ |
| $40$ | $18344410313/500000000$ | $2746673/262144$ | $41$ | $36738205851/1000000000$ | $10986729/1048576$ |
| $42$ | $18393200477/500000000$ | $11054799/1048576$ | $43$ | $36833461949/1000000000$ | $11284587/1048576$ |
| $44$ | $7375888197/200000000$ | $2760615/262144$ | $45$ | $36924386697/1000000000$ | $11140677/1048576$ |
| $46$ | $36968344511/1000000000$ | $10934943/1048576$ | $47$ | $37011356921/1000000000$ | $11139703/1048576$ |
| $48$ | $37053463739/1000000000$ | $2715567/262144$ | $49$ | $18547351157/500000000$ | $706333/65536$ |
| $50$ | $2320944233/62500000$ | $169979/16384$ | $51$ | $37174712983/1000000000$ | $702477/65536$ |
| $52$ | $7442709831/200000000$ | $11128775/1048576$ | $53$ | $7450329109/200000000$ | $11217261/1048576$ |
| $54$ | $37289029811/1000000000$ | $174585/16384$ | $55$ | $4665716011/125000000$ | $1374125/131072$ |
| $56$ | $37361765099/1000000000$ | $1378937/131072$ | $57$ | $37397164253/1000000000$ | $5551599/524288$ |
| $58$ | $37431947739/1000000000$ | $10964419/1048576$ | $59$ | $7493227321/200000000$ | $5653741/524288$ |
| $60$ | $18749875421/500000000$ | $5615663/524288$ | $61$ | $18766404723/500000000$ | $11099093/1048576$ |
| $62$ | $4695666311/125000000$ | $2734539/262144$ | $63$ | $3759733117/100000000$ | $11370667/1048576$ |
| $64$ | $9407206971/250000000$ | $5523011/524288$ | $65$ | $37659836257/1000000000$ | $1383317/131072$ |
| $66$ | $18845185601/500000000$ | $5453539/524288$ | $67$ | $9430111739/250000000$ | $2795329/262144$ |
| $68$ | $4718759641/125000000$ | $10985223/1048576$ | $69$ | $37779274727/1000000000$ | $2785297/262144$ |
| $70$ | $18904026101/500000000$ | $11039241/1048576$ | $71$ | $1182388171/31250000$ | $5533323/524288$ |
| $72$ | $9466098489/250000000$ | $10975351/1048576$ | $73$ | $189459903/5000000$ | $5420037/524288$ |
| $74$ | $1184974747/31250000$ | $1377979/131072$ | $75$ | $7589207589/200000000$ | $11260319/1048576$ |
| $76$ | $18986264199/500000000$ | $11023771/1048576$ | $77$ | $37998672561/1000000000$ | $5424397/524288$ |
| $78$ | $38024479371/1000000000$ | $11011335/1048576$ | $79$ | $38049957423/1000000000$ | $11283397/1048576$ |
| $80$ | $38075114987/1000000000$ | $10961077/1048576$ | $81$ | $38099960027/1000000000$ | $5579055/524288$ |
| $82$ | $9531125053/250000000$ | $706453/65536$ | $83$ | $38148742933/1000000000$ | $11329433/1048576$ |
| $84$ | $7634539063/200000000$ | $1388599/131072$ | $85$ | $38196364231/1000000000$ | $11268579/1048576$ |
| $86$ | $3821975631/100000000$ | $1399183/131072$ | $87$ | $7648575591/200000000$ | $11031053/1048576$ |
| $88$ | $38265735347/1000000000$ | $11032111/1048576$ | $89$ | $38288334457/1000000000$ | $10941839/1048576$ |
| $90$ | $19155340529/500000000$ | $10901255/1048576$ | $91$ | $38332780731/1000000000$ | $10950453/1048576$ |
| $92$ | $4794329859/125000000$ | $11133333/1048576$ | $93$ | $1199258147/31250000$ | $5554671/524288$ |
| $94$ | $19198825641/500000000$ | $11199061/1048576$ | $95$ | $38418815501/1000000000$ | $10823953/1048576$ |
| $96$ | $38439758101/1000000000$ | $11786585/1048576$ | $97$ | $1538419347/40000000$ | $11012173/1048576$ |
| $98$ | $1539239867/40000000$ | $11009819/1048576$ | $99$ | $19250650709/500000000$ | $11171061/1048576$ |
| $100$ | $3852140209/100000000$ | $11230723/1048576$ | $101$ | $38541302751/1000000000$ | $11220271/1048576$ |
| $102$ | $2410062959/62500000$ | $2743575/262144$ | $103$ | $19290259847/500000000$ | $5508457/524288$ |
| $104$ | $9649960879/250000000$ | $11044879/1048576$ | $105$ | $19309491209/500000000$ | $11284443/1048576$ |
| $106$ | $19318969953/500000000$ | $2762015/262144$ | $107$ | $38656719387/1000000000$ | $11178441/1048576$ |
| $108$ | $9668831043/250000000$ | $10984531/1048576$ | $109$ | $19346878741/500000000$ | $5406157/524288$ |
| $110$ | $38712022449/1000000000$ | $5500355/524288$ | $111$ | $968253053/25000000$ | $11092381/1048576$ |
| $112$ | $1937402973/50000000$ | $11042189/1048576$ | $113$ | $7753167471/200000000$ | $10930389/1048576$ |
| $114$ | $19391729307/500000000$ | $5595581/524288$ | $115$ | $19400462987/500000000$ | $10830557/1048576$ |
| $116$ | $388182421/10000000$ | $11117471/1048576$ | $117$ | $38835409587/1000000000$ | $10945521/1048576$ |
| $118$ | $38852430967/1000000000$ | $11127215/1048576$ | $119$ | $1214665897/31250000$ | $5517875/524288$ |
| $120$ | $38886045203/1000000000$ | $5458003/524288$ | $121$ | $38902642809/1000000000$ | $11530033/1048576$ |
| $122$ | $38919103807/1000000000$ | $1392507/131072$ | $123$ | $9733857607/250000000$ | $5529761/524288$ |
| $124$ | $38951624849/1000000000$ | $10877321/1048576$ | $125$ | $4870961149/125000000$ | $1416447/131072$ |
| $126$ | $9745906383/250000000$ | $1391301/131072$ | $127$ | $38999435891/1000000000$ | $5722345/524288$ |
| $128$ | $7803024449/200000000$ | $11079191/1048576$ | $129$ | $19515343263/500000000$ | $2888479/262144$ |
| $130$ | $39046130619/1000000000$ | $42843/4096$ | $131$ | $9765364091/250000000$ | $10954305/1048576$ |
| $132$ | $39076665563/1000000000$ | $1369155/131072$ | $133$ | $19545879987/500000000$ | $11195257/1048576$ |
| $134$ | $19553370659/500000000$ | $11087403/1048576$ | $135$ | $1564864451/40000000$ | $10994333/1048576$ |
| $136$ | $39136371489/1000000000$ | $5600687/524288$ | $137$ | $39151023569/1000000000$ | $2734483/262144$ |
| $138$ | $611962017/15625000$ | $1434547/131072$ | $139$ | $2448750599/62500000$ | $1412459/131072$ |
| $140$ | $39194346563/1000000000$ | $5431721/524288$ | $141$ | $19604290749/500000000$ | $11137243/1048576$ |
| $142$ | $39222715833/1000000000$ | $5591301/524288$ | $143$ | $19618375489/500000000$ | $2875971/262144$ |
| $144$ | $39250688317/1000000000$ | $11283481/1048576$ | $145$ | $19632264601/500000000$ | $5510907/524288$ |
| $146$ | $39278274961/1000000000$ | $10921485/1048576$ | $147$ | $39291926891/1000000000$ | $1379733/131072$ |
| $148$ | $7861097253/200000000$ | $1394285/131072$ | $149$ | $3931895433/100000000$ | $10722335/1048576$ |
| $150$ | $19666166153/500000000$ | $5565125/524288$ | $151$ | $39345621391/1000000000$ | $11031963/1048576$ |
| $152$ | $39358822759/1000000000$ | $11494533/1048576$ | $153$ | $984298439/25000000$ | $2767893/262144$ |
| $154$ | $19692483461/500000000$ | $1374253/131072$ | $155$ | $39397911951/1000000000$ | $10928949/1048576$ |
| $156$ | $9852693433/250000000$ | $1426653/131072$ | $157$ | $2463972083/62500000$ | $5466125/524288$ |
| $158$ | $4929531473/125000000$ | $5417395/524288$ | $159$ | $19724435061/500000000$ | $11087941/1048576$ |
| $160$ | $9865352337/250000000$ | $5994925/524288$ | $161$ | $2467116903/62500000$ | $11156165/1048576$ |
| $162$ | $9871563597/250000000$ | $1367409/131072$ | $163$ | $39498562119/1000000000$ | $11190919/1048576$ |
| $164$ | $39510794573/1000000000$ | $356821/32768$ | $165$ | $7904590533/200000000$ | $11099007/1048576$ |
| $166$ | $19767518647/500000000$ | $1405631/131072$ | $167$ | $19773524671/500000000$ | $5488491/524288$ |
| $168$ | $9889747419/250000000$ | $5567105/524288$ | $169$ | $39570859147/1000000000$ | $2808067/262144$ |
| $170$ | $1236958081/31250000$ | $5757391/524288$ | $171$ | $39594388831/1000000000$ | $84601/8192$ |
| $172$ | $39606050671/1000000000$ | $1377439/131072$ | $173$ | $39617644907/1000000000$ | $10975783/1048576$ |
| $174$ | $9907293079/250000000$ | $5536613/524288$ | $175$ | $7928126733/200000000$ | $5464791/524288$ |
| $176$ | $9913007427/250000000$ | $693137/65536$ | $177$ | $39663361183/1000000000$ | $2777021/262144$ |
| $178$ | $19837314409/500000000$ | $5616237/524288$ | $179$ | $39685833329/1000000000$ | $2794507/262144$ |
| $180$ | $39696975419/1000000000$ | $1411527/131072$ | $181$ | $1985402789/50000000$ | $11418925/1048576$ |
| $182$ | $9929768773/250000000$ | $5541089/524288$ | $183$ | $39730034023/1000000000$ | $86331/8192$ |
| $184$ | $39740933233/1000000000$ | $10924019/1048576$ | $185$ | $4968971671/125000000$ | $11352477/1048576$ |
| $186$ | $7952511013/200000000$ | $11083585/1048576$ | $187$ | $39773278951/1000000000$ | $5596847/524288$ |
| $188$ | $39783945643/1000000000$ | $11266761/1048576$ | $189$ | $9948638937/250000000$ | $11116775/1048576$ |
| $190$ | $19902554931/500000000$ | $11090999/1048576$ | $191$ | $19907804287/500000000$ | $10876111/1048576$ |
| $192$ | $19913026231/500000000$ | $10877383/1048576$ | $193$ | $7967288419/200000000$ | $5535137/524288$ |
| $194$ | $9961694509/250000000$ | $5516461/524288$ | $195$ | $7971412167/200000000$ | $2754013/262144$ |
| $196$ | $9966822759/250000000$ | $11172457/1048576$ | $197$ | $1595098767/40000000$ | $11011323/1048576$ |
| $198$ | $39887595779/1000000000$ | $10945211/1048576$ | $199$ | $39897671367/1000000000$ | $11047679/1048576$ |
| $200$ | $39907696451/1000000000$ | $5497043/524288$ | $201$ | $19958835767/500000000$ | $11113627/1048576$ |
| $202$ | $4990949639/125000000$ | $2745969/262144$ | $203$ | $9984368419/250000000$ | $2818363/262144$ |
| $204$ | $7989460341/200000000$ | $5554555/524288$ | $205$ | $9989270419/250000000$ | $10965173/1048576$ |
| $206$ | $7993362811/200000000$ | $5587139/524288$ | $207$ | $4997062413/125000000$ | $10871407/1048576$ |
| $208$ | $39986137877/1000000000$ | $5480941/524288$ | $209$ | $19997865111/500000000$ | $11199993/1048576$ |
| $210$ | $40005276779/1000000000$ | $5451785/524288$ | $211$ | $8002955597/200000000$ | $11546931/1048576$ |
| $212$ | $40024234267/1000000000$ | $5537789/524288$ | $213$ | $40033646049/1000000000$ | $11244795/1048576$ |
| $214$ | $10010753437/250000000$ | $11169361/1048576$ | $215$ | $20026168887/500000000$ | $11375067/1048576$ |
| $216$ | $40061618533/1000000000$ | $5687963/524288$ | $217$ | $1602834257/40000000$ | $10940673/1048576$ |
| $218$ | $40080051843/1000000000$ | $5661993/524288$ | $219$ | $40089205177/1000000000$ | $11016065/1048576$ |
| $220$ | $4009831681/100000000$ | $2809935/262144$ | $221$ | $40107387121/1000000000$ | $2799199/262144$ |
| $222$ | $40116416481/1000000000$ | $5534377/524288$ | $223$ | $40125405261/1000000000$ | $2734145/262144$ |
| $224$ | $40134353821/1000000000$ | $11015695/1048576$ | $225$ | $20071631261/500000000$ | $10995937/1048576$ |
| $226$ | $10038032929/250000000$ | $10976661/1048576$ | $227$ | $40160961753/1000000000$ | $11237701/1048576$ |
| $228$ | $2510609561/62500000$ | $10878493/1048576$ | $229$ | $1607140229/40000000$ | $2740421/262144$ |
| $230$ | $8037444067/200000000$ | $11772971/1048576$ | $231$ | $40195897139/1000000000$ | $11331923/1048576$ |
| $232$ | $40204536461/1000000000$ | $10986927/1048576$ | $233$ | $321705109/8000000$ | $11151739/1048576$ |
| $234$ | $10055425987/250000000$ | $11140981/1048576$ | $235$ | $20115116373/500000000$ | $11508763/1048576$ |
| $236$ | $2514920333/62500000$ | $5523023/524288$ | $237$ | $20123591/500000$ | $5495809/524288$ |
| $238$ | $8051120613/200000000$ | $11349239/1048576$ | $239$ | $40263988821/1000000000$ | $1462987/131072$ |
| $240$ | $10068084891/250000000$ | $11002325/1048576$ | $241$ | $8056131117/200000000$ | $5582397/524288$ |
| $242$ | $4028893717/100000000$ | $11168657/1048576$ | $243$ | $10074296151/250000000$ | $5582415/524288$ |
| $244$ | $5038174771/125000000$ | $5486767/524288$ | $245$ | $40313578139/1000000000$ | $11074329/1048576$ |
| $246$ | $40321724789/1000000000$ | $11190943/1048576$ | $247$ | $40329838391/1000000000$ | $11071903/1048576$ |
| $248$ | $4033791921/100000000$ | $1364291/131072$ | $249$ | $40345967511/1000000000$ | $11143331/1048576$ |
| $250$ | $40353983553/1000000000$ | $11259813/1048576$ | $251$ | $10090491899/250000000$ | $11169847/1048576$ |
| $252$ | $40369919893/1000000000$ | $11163615/1048576$ | $253$ | $8075568139/200000000$ | $11401027/1048576$ |
| $254$ | $10096432563/250000000$ | $5426729/524288$ | $255$ | $5049198601/125000000$ | $5602957/524288$ |
| $256$ | $40401416607/1000000000$ | $5661921/524288$ | $257$ | $40409213887/1000000000$ | $5461519/524288$ |
| $258$ | $40416980887/1000000000$ | $5598295/524288$ | $259$ | $40424717841/1000000000$ | $343877/32768$ |
| $260$ | $2021621249/50000000$ | $11245531/1048576$ | $261$ | $10110025633/250000000$ | $11011939/1048576$ |
| $262$ | $1617910029/40000000$ | $5492105/524288$ | $263$ | $20227684891/500000000$ | $5587315/524288$ |
| $264$ | $10115739981/250000000$ | $1390341/131072$ | $265$ | $4047052137/100000000$ | $11239969/1048576$ |
| $266$ | $8095610867/200000000$ | $10979491/1048576$ | $267$ | $20242779517/500000000$ | $11137645/1048576$ |
| $268$ | $40493035679/1000000000$ | $11033009/1048576$ | $269$ | $40500484477/1000000000$ | $10879653/1048576$ |
| $270$ | $10126976409/250000000$ | $1376443/131072$ | $271$ | $40515299359/1000000000$ | $11008365/1048576$ |
| $272$ | $810453317/20000000$ | $1387049/131072$ | $273$ | $10132501327/250000000$ | $5444931/524288$ |
| $274$ | $4053731793/100000000$ | $2730539/262144$ | $275$ | $40544603913/1000000000$ | $11170345/1048576$ |
| $276$ | $40551863449/1000000000$ | $10902089/1048576$ | $277$ | $4055909673/100000000$ | $2841447/262144$ |
| $278$ | $8113260789/200000000$ | $2770113/262144$ | $279$ | $40573485281/1000000000$ | $2762457/262144$ |
| $280$ | $10145160231/250000000$ | $2807409/262144$ | $281$ | $2536735691/62500000$ | $10967103/1048576$ |
| $282$ | $2029743793/50000000$ | $11211637/1048576$ | $283$ | $40601955513/1000000000$ | $11025715/1048576$ |
| $284$ | $20304505097/500000000$ | $5641975/524288$ | $285$ | $20308020039/500000000$ | $5519147/524288$ |
| $286$ | $40623045339/1000000000$ | $5556563/524288$ | $287$ | $40630026149/1000000000$ | $11276315/1048576$ |
| $288$ | $20318491339/500000000$ | $2737765/262144$ | $289$ | $20321957547/500000000$ | $5597447/524288$ |
| $290$ | $10162705891/250000000$ | $11073337/1048576$ | $291$ | $10164427063/250000000$ | $2760357/262144$ |
| $292$ | $20332284661/500000000$ | $11127105/1048576$ | $293$ | $5083925867/125000000$ | $11067627/1048576$ |
| $294$ | $10169555313/250000000$ | $1382339/131072$ | $295$ | $4068501243/100000000$ | $2827671/262144$ |
| $296$ | $20345890313/500000000$ | $1354391/131072$ | $297$ | $8139705199/200000000$ | $11051313/1048576$ |
| $298$ | $40705248691/1000000000$ | $11233935/1048576$ | $299$ | $636124201/15625000$ | $11121947/1048576$ |
| $300$ | $40718626667/1000000000$ | $10902911/1048576$ | $301$ | $40725282247/1000000000$ | $11105141/1048576$ |
| $302$ | $5091489469/125000000$ | $10957227/1048576$ | $303$ | $40738527329/1000000000$ | $11107547/1048576$ |
| $304$ | $127328491/3125000$ | $11145485/1048576$ | $305$ | $40751685271/1000000000$ | $1382543/131072$ |
| $306$ | $20379115961/500000000$ | $11127459/1048576$ | $307$ | $40764757213/1000000000$ | $11050761/1048576$ |
| $308$ | $10192815321/250000000$ | $11195269/1048576$ | $309$ | $40777744271/1000000000$ | $2782925/262144$ |
| $310$ | $40784206313/1000000000$ | $1371381/131072$ | $311$ | $20395323771/500000000$ | $5658363/524288$ |
| $312$ | $40797068093/1000000000$ | $5555605/524288$ | $313$ | $40803468099/1000000000$ | $5601153/524288$ |
| $314$ | $40809847689/1000000000$ | $11518291/1048576$ | $315$ | $8163241399/200000000$ | $11099961/1048576$ |
| $316$ | $8164509229/200000000$ | $11128019/1048576$ | $317$ | $8165773053/200000000$ | $11144621/1048576$ |
| $318$ | $40835164483/1000000000$ | $11032295/1048576$ | $319$ | $40841443923/1000000000$ | $11193597/1048576$ |
| $320$ | $40847703709/1000000000$ | $11049349/1048576$ | $321$ | $10213485991/250000000$ | $10858757/1048576$ |
| $322$ | $40860164809/1000000000$ | $696973/65536$ | $323$ | $10216591591/250000000$ | $5559089/524288$ |
| $324$ | $40872548749/1000000000$ | $5689709/524288$ | $325$ | $20439356041/500000000$ | $11230783/1048576$ |
| $326$ | $255530353/6250000$ | $1371837/131072$ | $327$ | $40890982059/1000000000$ | $2763175/262144$ |
| $328$ | $20448544467/500000000$ | $5557497/524288$ | $329$ | $40903177219/1000000000$ | $1369511/131072$ |
| $330$ | $40909247027/1000000000$ | $11000093/1048576$ | $331$ | $10228824617/250000000$ | $5659597/524288$ |
| $332$ | $8184266331/200000000$ | $10842101/1048576$ | $333$ | $20463673349/500000000$ | $5840475/524288$ |
| $334$ | $5116667963/125000000$ | $5658405/524288$ | $335$ | $40939322781/1000000000$ | $11304999/1048576$ |
| $336$ | $20472642019/500000000$ | $11142941/1048576$ | $337$ | $20475613789/500000000$ | $5443685/524288$ |
| $338$ | $40957153509/1000000000$ | $5673801/524288$ | $339$ | $10240765483/250000000$ | $11003065/1048576$ |
| $340$ | $40968952953/1000000000$ | $11099961/1048576$ | $341$ | $2560926667/62500000$ | $10950465/1048576$ |
| $342$ | $5122585399/125000000$ | $5491821/524288$ | $343$ | $10246630653/250000000$ | $10984593/1048576$ |
| $344$ | $5124043129/125000000$ | $11001253/1048576$ | $345$ | $5124768819/125000000$ | $2714055/262144$ |
| $346$ | $10250984817/250000000$ | $5627991/524288$ | $347$ | $20504855639/500000000$ | $11057437/1048576$ |
| $348$ | $41015466677/1000000000$ | $11027597/1048576$ | $349$ | $20510602781/500000000$ | $2784201/262144$ |
| $350$ | $41026928027/1000000000$ | $5566709/524288$ | $351$ | $8206526833/200000000$ | $5618627/524288$ |
| $352$ | $41038324069/1000000000$ | $11135379/1048576$ | $353$ | $41043997831/1000000000$ | $5607119/524288$ |
| $354$ | $5131206943/125000000$ | $5468749/524288$ | $355$ | $41055297297/1000000000$ | $5562419/524288$ |
| $356$ | $41060923179/1000000000$ | $11141943/1048576$ | $357$ | $41066533281/1000000000$ | $5674715/524288$ |
| $358$ | $4107212769/100000000$ | $2807753/262144$ | $359$ | $8215541299/200000000$ | $2802885/262144$ |
| $360$ | $41083269781/1000000000$ | $1365299/131072$ | $361$ | $20544408817/500000000$ | $5668845/524288$ |
| $362$ | $41094350141/1000000000$ | $5542637/524288$ | $363$ | $20549933693/500000000$ | $10949115/1048576$ |
| $364$ | $41105369453/1000000000$ | $5584225/524288$ | $365$ | $1644434257/40000000$ | $10990803/1048576$ |
| $366$ | $642442631/15625000$ | $11500925/1048576$ | $367$ | $20560892707/500000000$ | $10939111/1048576$ |
| $368$ | $20563613797/500000000$ | $5823365/524288$ | $369$ | $20566327503/500000000$ | $11265269/1048576$ |
| $370$ | $41138067729/1000000000$ | $5502007/524288$ | $371$ | $41143465843/1000000000$ | $2790597/262144$ |
| $372$ | $20574424713/500000000$ | $10982505/1048576$ | $373$ | $41154218557/1000000000$ | $11152103/1048576$ |
| $374$ | $643118333/15625000$ | $11134795/1048576$ | $375$ | $4116491377/100000000$ | $11209629/1048576$ |
| $376$ | $10292560001/250000000$ | $1391269/131072$ | $377$ | $41175552093/1000000000$ | $11124947/1048576$ |
| $378$ | $41180850109/1000000000$ | $5501249/524288$ | $379$ | $2574133383/62500000$ | $174963/16384$ |
| $380$ | $41191404223/1000000000$ | $11306007/1048576$ | $381$ | $10299165117/250000000$ | $5562693/524288$ |
| $382$ | $8240380587/200000000$ | $5555733/524288$ | $383$ | $2575445731/62500000$ | $10889525/1048576$ |
| $384$ | $41212346823/1000000000$ | $11280367/1048576$ | $385$ | $20608774193/500000000$ | $2771915/262144$ |
| $386$ | $41222736457/1000000000$ | $685321/65536$ | $387$ | $644186111/15625000$ | $11011101/1048576$ |
| $388$ | $41233072397/1000000000$ | $5645111/524288$ | $389$ | $8247644081/200000000$ | $10956695/1048576$ |
| $390$ | $10310838799/250000000$ | $11130725/1048576$ | $391$ | $20624238419/500000000$ | $10724245/1048576$ |
| $392$ | $41253585397/1000000000$ | $11380967/1048576$ | $393$ | $41258680941/1000000000$ | $5519393/524288$ |
| $394$ | $2578985221/62500000$ | $5575115/524288$ | $395$ | $41268833247/1000000000$ | $5414633/524288$ |
| $396$ | $2063694507/50000000$ | $11126995/1048576$ | $397$ | $41278934279/1000000000$ | $11175419/1048576$ |
| $398$ | $1290123929/31250000$ | $2726325/262144$ | $399$ | $41288984551/1000000000$ | $5576313/524288$ |
| $400$ | $10323497703/250000000$ | $1383971/131072$ | $401$ | $10324746143/250000000$ | $11268495/1048576$ |
| $402$ | $8260793179/200000000$ | $2801669/262144$ | $403$ | $20654467421/500000000$ | $5473981/524288$ |
| $404$ | $20656945737/500000000$ | $11297691/1048576$ | $405$ | $10329708963/250000000$ | $5547059/524288$ |
| $406$ | $41323768037/1000000000$ | $10982295/1048576$ | $407$ | $41328688089/1000000000$ | $11076595/1048576$ |
| $408$ | $20666798033/500000000$ | $11177421/1048576$ | $409$ | $4133849203/100000000$ | $2776725/262144$ |
| $410$ | $41343376037/1000000000$ | $5472215/524288$ | $411$ | $41348248147/1000000000$ | $11253813/1048576$ |
| $412$ | $646142319/15625000$ | $11002227/1048576$ | $413$ | $5169744613/125000000$ | $11160565/1048576$ |
| $414$ | $8272558733/200000000$ | $10867125/1048576$ | $415$ | $20683809379/500000000$ | $2752997/262144$ |
| $416$ | $20686216119/500000000$ | $10880613/1048576$ | $417$ | $41377234161/1000000000$ | $5551135/524288$ |
| $418$ | $41382024583/1000000000$ | $11210355/1048576$ | $419$ | $41386803557/1000000000$ | $10877071/1048576$ |
| $420$ | $2069578557/50000000$ | $5490919/524288$ | $421$ | $8279265477/200000000$ | $172769/16384$ |
| $422$ | $20700536173/500000000$ | $11224139/1048576$ | $423$ | $10351451519/250000000$ | $5474099/524288$ |
| $424$ | $10352632157/250000000$ | $11245169/1048576$ | $425$ | $8283048011/200000000$ | $2737641/262144$ |
| $426$ | $4141994041/100000000$ | $5554561/524288$ | $427$ | $2589039359/62500000$ | $5610589/524288$ |
| $428$ | $41429308109/1000000000$ | $11089103/1048576$ | $429$ | $8286795111/200000000$ | $10944541/1048576$ |
| $430$ | $8287726427/200000000$ | $695217/65536$ | $431$ | $20721638949/500000000$ | $5606593/524288$ |
| $432$ | $20723956447/500000000$ | $2764353/262144$ | $433$ | $20726268587/500000000$ | $5648065/524288$ |
| $434$ | $20728575393/500000000$ | $5504651/524288$ | $435$ | $2073087689/50000000$ | $1432843/131072$ |
| $436$ | $10366586551/250000000$ | $2805361/262144$ | $437$ | $10367732027/250000000$ | $11204945/1048576$ |
| $438$ | $20737749769/500000000$ | $5512119/524288$ | $439$ | $324062973/7812500$ | $5532943/524288$ |
| $440$ | $41484611171/1000000000$ | $5739127/524288$ | $441$ | $41489151469/1000000000$ | $346463/32768$ |
| $442$ | $20746840741/500000000$ | $339827/32768$ | $443$ | $20749100629/500000000$ | $5666799/524288$ |
| $444$ | $20751355421/500000000$ | $2789093/262144$ | $445$ | $20753605141/500000000$ | $11162643/1048576$ |
| $446$ | $20755849811/500000000$ | $11298243/1048576$ | $447$ | $41516178907/1000000000$ | $5499695/524288$ |
| $448$ | $20760324091/500000000$ | $10962501/1048576$ | $449$ | $41525107493/1000000000$ | $5486155/524288$ |
| $450$ | $41529556883/1000000000$ | $11007269/1048576$ | $451$ | $41533996397/1000000000$ | $2768573/262144$ |
| $452$ | $41538426077/1000000000$ | $11443493/1048576$ | $453$ | $41542845969/1000000000$ | $11073459/1048576$ |
| $454$ | $20773628057/500000000$ | $5480019/524288$ | $455$ | $10387914139/250000000$ | $703181/65536$ |
| $456$ | $41556047337/1000000000$ | $699643/65536$ | $457$ | $41560428499/1000000000$ | $10987285/1048576$ |
| $458$ | $20782400043/500000000$ | $5568201/524288$ | $459$ | $20784581069/500000000$ | $2804137/262144$ |
| $460$ | $41573514697/1000000000$ | $10971395/1048576$ | $461$ | $10394464451/250000000$ | $5640893/524288$ |
| $462$ | $83164383/2000000$ | $2706361/262144$ | $463$ | $20793257913/500000000$ | $11390579/1048576$ |
| $464$ | $20795415411/500000000$ | $5475505/524288$ | $465$ | $41595136529/1000000000$ | $11168499/1048576$ |
| $466$ | $20799716493/500000000$ | $11023045/1048576$ | $467$ | $41603720233/1000000000$ | $11004495/1048576$ |
| $468$ | $41607998309/1000000000$ | $11025703/1048576$ | $469$ | $8322453451/200000000$ | $10925261/1048576$ |
| $470$ | $41616527107/1000000000$ | $11068141/1048576$ | $471$ | $20810388953/500000000$ | $5430253/524288$ |
| $472$ | $41625019689/1000000000$ | $10888055/1048576$ | $473$ | $8325850499/200000000$ | $11091599/1048576$ |
| $474$ | $41633476361/1000000000$ | $2784055/262144$ | $475$ | $20818845663/500000000$ | $1419173/131072$ |
| $476$ | $20820948713/500000000$ | $10915347/1048576$ | $477$ | $41646094699/1000000000$ | $5548911/524288$ |
| $478$ | $41650283183/1000000000$ | $5559577/524288$ | $479$ | $650850983/15625000$ | $11108047/1048576$ |
| $480$ | $1666345357/40000000$ | $11013725/1048576$ | $481$ | $20831398129/500000000$ | $11328979/1048576$ |
| $482$ | $20833474973/500000000$ | $717447/65536$ | $483$ | $1666843801/40000000$ | $5568591/524288$ |
| $484$ | $41675231531/1000000000$ | $11182565/1048576$ | $485$ | $41679359499/1000000000$ | $11032185/1048576$ |
| $486$ | $8336695793/200000000$ | $11087183/1048576$ | $487$ | $10421897491/250000000$ | $5490851/524288$ |
| $488$ | $41691692529/1000000000$ | $1396721/131072$ | $489$ | $41695786697/1000000000$ | $11002979/1048576$ |
| $490$ | $16679949/400000$ | $11115701/1048576$ | $491$ | $41703949973/1000000000$ | $11181425/1048576$ |
| $492$ | $41708019151/1000000000$ | $10977501/1048576$ | $493$ | $20856040033/500000000$ | $11094191/1048576$ |
| $494$ | $2607258297/62500000$ | $10979491/1048576$ | $495$ | $41720177243/1000000000$ | $11238799/1048576$ |
| $496$ | $41724213571/1000000000$ | $5448325/524288$ | $497$ | $4172824177/100000000$ | $1394855/131072$ |
| $498$ | $2608266367/62500000$ | $11054259/1048576$ | $499$ | $41736273909/1000000000$ | $11021125/1048576$ |
| $500$ | $20870138957/500000000$ | $5583047/524288$ | $501$ | $16306357/390625$ | $1396589/131072$ |
| $502$ | $41748261957/1000000000$ | $10967029/1048576$ | $503$ | $20876121029/500000000$ | $11073863/1048576$ |
| $504$ | $20878107127/500000000$ | $5480483/524288$ | $505$ | $2610011161/62500000$ | $5460749/524288$ |
| $506$ | $2610258441/62500000$ | $11122655/1048576$ | $507$ | $1670723349/40000000$ | $10874601/1048576$ |
| $508$ | $41772024613/1000000000$ | $5456791/524288$ | $509$ | $41775957751/1000000000$ | $5424591/524288$ |
| $510$ | $41779883169/1000000000$ | $356651/32768$ | $511$ | $20891900449/500000000$ | $5566837/524288$ |
| $512$ | $5223463871/125000000$ | $11109855/1048576$ | $513$ | $1305987919/31250000$ | $5519737/524288$ |
| $514$ | $41795508249/1000000000$ | $2768325/262144$ | $515$ | $41799395519/1000000000$ | $11003793/1048576$ |
| $516$ | $41803275249/1000000000$ | $1402957/131072$ | $517$ | $41807147467/1000000000$ | $10886385/1048576$ |
| $518$ | $20905506101/500000000$ | $11087843/1048576$ | $519$ | $10453717371/250000000$ | $11108951/1048576$ |
| $520$ | $41818719341/1000000000$ | $10876947/1048576$ | $521$ | $41822561801/1000000000$ | $1392067/131072$ |
| $522$ | $41826396893/1000000000$ | $2993611/262144$ | $523$ | $20915112323/500000000$ | $1435021/131072$ |
| $524$ | $20917022543/500000000$ | $11137267/1048576$ | $525$ | $41837858243/1000000000$ | $11264125/1048576$ |
| $526$ | $41841664143/1000000000$ | $5745379/524288$ | $527$ | $8369092563/200000000$ | $687895/65536$ |
| $528$ | $8369850857/200000000$ | $2800295/262144$ | $529$ | $41853038581/1000000000$ | $11389495/1048576$ |
| $530$ | $41856815731/1000000000$ | $5507349/524288$ | $531$ | $261628661/6250000$ | $11066499/1048576$ |
| $532$ | $5233043587/125000000$ | $5553633/524288$ | $533$ | $20934052283/500000000$ | $5590737/524288$ |
| $534$ | $10467963349/250000000$ | $2815387/262144$ | $535$ | $41875595211/1000000000$ | $11018207/1048576$ |
| $536$ | $1046983251/25000000$ | $10883331/1048576$ | $537$ | $41883057907/1000000000$ | $5513737/524288$ |
| $538$ | $20943389419/500000000$ | $5523907/524288$ | $539$ | $41890492859/1000000000$ | $5501631/524288$ |
| $540$ | $41894199997/1000000000$ | $11280247/1048576$ | $541$ | $1675916011/40000000$ | $699187/65536$ |
| $542$ | $41901593721/1000000000$ | $5701661/524288$ | $543$ | $41905280357/1000000000$ | $10929917/1048576$ |
| $544$ | $41908960211/1000000000$ | $11102759/1048576$ | $545$ | $41912633307/1000000000$ | $11020029/1048576$ |
| $546$ | $41916299669/1000000000$ | $11729999/1048576$ | $547$ | $20959979661/500000000$ | $11289381/1048576$ |
| $548$ | $10480903073/250000000$ | $2745401/262144$ | $549$ | $41927258601/1000000000$ | $11113309/1048576$ |
| $550$ | $20965449137/500000000$ | $11391495/1048576$ | $551$ | $5241816417/125000000$ | $2721213/262144$ |
| $552$ | $4193815781/100000000$ | $1369045/131072$ | $553$ | $41941777721/1000000000$ | $11090045/1048576$ |
| $554$ | $41945391091/1000000000$ | $10975561/1048576$ | $555$ | $8389799589/200000000$ | $1403561/131072$ |
| $556$ | $20976299153/500000000$ | $5557759/524288$ | $557$ | $41956192197/1000000000$ | $2783385/262144$ |
| $558$ | $20979889821/500000000$ | $5547609/524288$ | $559$ | $5245420083/125000000$ | $2774767/262144$ |
| $560$ | $8393387057/200000000$ | $5440849/524288$ | $561$ | $41970503529/1000000000$ | $5619635/524288$ |
| $562$ | $41974065417/1000000000$ | $5572913/524288$ | $563$ | $20988810487/500000000$ | $5903543/524288$ |
| $564$ | $41981170221/1000000000$ | $5531631/524288$ | $565$ | $2099235659/50000000$ | $11132943/1048576$ |
| $566$ | $20994124937/500000000$ | $11132419/1048576$ | $567$ | $1679671213/40000000$ | $11091317/1048576$ |
| $568$ | $8399060911/200000000$ | $5509873/524288$ | $569$ | $20999411293/500000000$ | $10924305/1048576$ |
| $570$ | $42002334439/1000000000$ | $11363939/1048576$ | $571$ | $42005840137/1000000000$ | $11260897/1048576$ |
| $572$ | $420093397/10000000$ | $708133/65536$ | $573$ | $42012833151/1000000000$ | $10854783/1048576$ |
| $574$ | $4201632051/100000000$ | $5521457/524288$ | $575$ | $42019801799/1000000000$ | $5512193/524288$ |
| $576$ | $42023277039/1000000000$ | $10920939/1048576$ | $577$ | $42026746251/1000000000$ | $11028261/1048576$ |
| $578$ | $8406041891/200000000$ | $5590391/524288$ | $579$ | $42033666673/1000000000$ | $11184081/1048576$ |
| $580$ | $1681484717/40000000$ | $11317253/1048576$ | $581$ | $42040563231/1000000000$ | $5594387/524288$ |
| $582$ | $42044002613/1000000000$ | $10913793/1048576$ | $583$ | $4204743609/100000000$ | $11196941/1048576$ |
| $584$ | $42050863683/1000000000$ | $11154183/1048576$ | $585$ | $10513571353/250000000$ | $5726733/524288$ |
| $586$ | $42057701297/1000000000$ | $2730359/262144$ | $587$ | $42061111357/1000000000$ | $1397161/131072$ |
| $588$ | $42064515613/1000000000$ | $1410393/131072$ | $589$ | $8413582817/200000000$ | $10913483/1048576$ |
| $590$ | $42071306791/1000000000$ | $11169349/1048576$ | $591$ | $5259336719/125000000$ | $5496605/524288$ |
| $592$ | $42078074987/1000000000$ | $2802265/262144$ | $593$ | $10520362629/250000000$ | $11023525/1048576$ |
| $594$ | $10521205089/250000000$ | $44955/4096$ | $595$ | $42088184529/1000000000$ | $1366691/131072$ |
| $596$ | $10522885763/250000000$ | $5551691/524288$ | $597$ | $5261861993/125000000$ | $5599167/524288$ |
| $598$ | $21049121613/500000000$ | $10950093/1048576$ | $599$ | $21050792457/500000000$ | $10905573/1048576$ |
| $600$ | $10526230257/250000000$ | $1364493/131072$ | $601$ | $42108251587/1000000000$ | $699961/65536$ |
| $602$ | $1315986769/31250000$ | $11355475/1048576$ | $603$ | $42114896111/1000000000$ | $5457481/524288$ |
| $604$ | $42118210113/1000000000$ | $692353/65536$ | $605$ | $21060759317/500000000$ | $11123167/1048576$ |
| $606$ | $4212482169/100000000$ | $10891419/1048576$ | $607$ | $421281193/10000000$ | $5581425/524288$ |
| $608$ | $21065705741/500000000$ | $11178659/1048576$ | $609$ | $42134698253/1000000000$ | $10984815/1048576$ |
| $610$ | $2633623727/62500000$ | $10950577/1048576$ | $611$ | $10535313909/250000000$ | $11175759/1048576$ |
| $612$ | $42144526283/1000000000$ | $10905461/1048576$ | $613$ | $42147791589/1000000000$ | $11167053/1048576$ |
| $614$ | $21075525787/500000000$ | $5515219/524288$ | $615$ | $42154306253/1000000000$ | $42997/4096$ |
| $616$ | $8431511129/200000000$ | $679523/65536$ | $617$ | $8432159953/200000000$ | $10933739/1048576$ |
| $618$ | $42164038633/1000000000$ | $11020977/1048576$ | $619$ | $42167272263/1000000000$ | $350063/32768$ |
| $620$ | $21085250337/500000000$ | $11171619/1048576$ | $621$ | $42173723881/1000000000$ | $11217007/1048576$ |
| $622$ | $42176941903/1000000000$ | $5549583/524288$ | $623$ | $8436030951/200000000$ | $2854295/262144$ |
| $624$ | $21091681227/500000000$ | $5570807/524288$ | $625$ | $42186565017/1000000000$ | $2812465/262144$ |
| $626$ | $2109488123/50000000$ | $5653645/524288$ | $627$ | $42192954799/1000000000$ | $1378239/131072$ |
| $628$ | $42196142051/1000000000$ | $1407841/131072$ | $629$ | $42199324231/1000000000$ | $11046193/1048576$ |
| $630$ | $10550625339/250000000$ | $5488491/524288$ | $631$ | $42205673443/1000000000$ | $11151033/1048576$ |
| $632$ | $21104420253/500000000$ | $2799511/262144$ | $633$ | $21106001281/500000000$ | $5634199/524288$ |
| $634$ | $21107579813/500000000$ | $89229/8192$ | $635$ | $8443662343/200000000$ | $683713/65536$ |
| $636$ | $10555364711/250000000$ | $10923311/1048576$ | $637$ | $42224601029/1000000000$ | $11154061/1048576$ |
| $638$ | $10556934571/250000000$ | $2845769/262144$ | $639$ | $21115435313/500000000$ | $11020189/1048576$ |
| $640$ | $4223399807/100000000$ | $5641993/524288$ | $641$ | $42237120631/1000000000$ | $1389911/131072$ |
| $642$ | $1689609533/40000000$ | $700657/65536$ | $643$ | $21121675583/500000000$ | $11047753/1048576$ |
| $644$ | $4224645917/100000000$ | $11102417/1048576$ | $645$ | $42249562351/1000000000$ | $5624719/524288$ |
| $646$ | $1690106429/40000000$ | $1379541/131072$ | $647$ | $42255754307/1000000000$ | $11265521/1048576$ |
| $648$ | $4225884311/100000000$ | $86813/8192$ | $649$ | $42261927151/1000000000$ | $5501021/524288$ |
| $650$ | $42265006443/1000000000$ | $1361091/131072$ | $651$ | $21134040501/500000000$ | $11178089/1048576$ |
| $652$ | $42271150841/1000000000$ | $11081443/1048576$ | $653$ | $5284276997/125000000$ | $11083769/1048576$ |
| $654$ | $42277276421/1000000000$ | $679739/65536$ | $655$ | $42280332189/1000000000$ | $10896811/1048576$ |
| $656$ | $82584733/1953125$ | $11157673/1048576$ |  |  |  |

These upper bounds use the same interval coefficients, error $\delta_{11}$ and ordered finite-endpoint recurrence. Complete squared-row bounds are inconclusive for all 655 blocks; this supplies no counterexample. For each block, continue with the complete rounded fourth power above: let $R_p$ be the componentwise truncation of $EQ_p^2$ toward zero, let $B_p$ be an integer upper bound on the maximum of twice the absolute row sums of $R_p^2$, and choose an integer $r_p$ satisfying $2(r_p-1)^2<B_p\le2r_p^2$. The lowest-carrier fourth-power argument then gives $C_p^{\mathrm{old}}=\lceil D\sqrt{(r_p+11264)/4096}\rceil/D+\delta_{11}$.

Except at $p=2,3$, the table uses $C_p=C_p^{\mathrm{old}}$. These two carriers use complete row bounds for their original rounding errors, retaining the original $B_p,r_p$, Gamma endpoints and matrices. Put $n=5632$; both components $\Re U_{p,ij},\Im U_{p,ij}$ of the Gaussian-integer remainder have absolute value below $P$. The preceding rational chords and integer ceilings bound twice the complex modulus:

$$
\begin{aligned} A_p&:=DQ_p,\qquad P:=D^2/E=2^{28},\qquad U_p:=A_p^2-PR_p,\\ Q_p^2-R_p/E&=U_p/D^2,\\ \chi(x,y)&:=\begin{cases} 2x+\lceil2y/5\rceil,&12y\le5x,\\ \lceil(7x+4y)/4\rceil,&12y>5x,\ 4y\le3x,\\ \lceil(53x+46y)/35\rceil,&4y>3x, \end{cases}\\ H_p&:=\max_i\sum_j\chi\left(\max(|\Re U_{p,ij}|,|\Im U_{p,ij}|),\min(|\Re U_{p,ij}|,|\Im U_{p,ij}|)\right),\\ \|Q_p^2-R_p/E\|&\le H_p/(2D^2),\qquad \|Q_p\|^2\le r_p/E+H_p/(2D^2),\\ 2(k_p-1)^2&<2r_pP+H_p\le2k_p^2,\qquad C_p=k_p/D+\delta_{11}. \end{aligned}
$$

Componentwise truncation preserves Hermitian symmetry, so the row bound also controls columns; the finite Schur inequality follows by applying weighted Cauchy–Schwarz to each row and then summing. This uses the Euclidean identities $\|Q_p^2\|=\|Q_p\|^2$ and $\|R_p^2\|=\|R_p\|^2$ for Hermitian matrices, without requiring the truncated $R_p$ to be positive semidefinite. This distinction is necessary: for any positive integer $s$, take $E=s^2$ and $Q_s=\frac1{2s}\begin{pmatrix}3&1\\1&1\end{pmatrix}$. Then $EQ_s^2=\begin{pmatrix}5/2&1\\1&1/2\end{pmatrix}$ is positive definite, with determinant $1/4$, but componentwise truncation toward zero gives $R=\begin{pmatrix}2&1\\1&0\end{pmatrix}$ and $(1,-3)R(1,-3)^T=-4$. The error is exactly $EQ_s^2-R=I/2$, so $\|Q_s^2-R/E\|=1/(2E)$: positivity can fail at arbitrarily fine square denominators, including $E=4096$. This is an abstract counterexample, not a negative vector for an actual CM block. The [complete error rows, reproduction sources and original matrix hashes](https://gist.github.com/AlyciaBHZ/c988ecc2506837909aa8547f55914684/89c8c70c695d9c1d55b5873a3124b8a7ee5afb6d) give the following table, with $\ell_{11}:=1435648021/344064000$; $i_*$ is the zero-based maximizing row:

| $p$ | $(B_p,r_p)$ | $H_p$ | $i_*$ | $k_p$ | $L_p/2-C_p$ | $L_p/2-C_p-\ell_{11}$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $2$ | $(351676337050,419331)$ | $2345212417286$ | $2829$ | $10664705$ | $10376297703021/2048000000000$ | $38446249138441/43008000000000$ |
| $3$ | $(418788713682,457597)$ | $2342841513839$ | $2817$ | $11135829$ | $2057305236341/409600000000$ | $7312209438161/8601600000000$ |

The two upward square roots are checked by the doubled integer-square comparisons $227471822815232<227471828817158\le227471865474050$ and $248013330491168<248013360232303\le248013375034482$, respectively. The complete error enumeration covers $11264$ scalar rows and $63438848$ scalar entries. All original coefficient-array hashes and both rounded-matrix hashes match the original receipts, so the original fourth-power bounds remain applicable. Arbitrary-precision direct products check $1210$ first-square entries; an independent direct signed-$128$-bit producer recomputes eight complete rows, including both endpoints, the middle and both actual maximizing rows, agreeing with the complete enumeration. This is not an independent full audit. For maximum coefficient component $M_q$, the checks $512^2\cdot11M_q^2<2^{62}$ and $99\cdot6\cdot512\cdot11M_q^2<2^{63}$ cover the actual signed-$64$-bit products, endpoint recurrence and chord operations; error-row sums use $128$-bit accumulators with $H_p<3nP<2^{61}$. The complete Gamma tail, product order and both finite endpoints remain present.

Coefficients and complex products use signed $64$-bit integers, and first-square row sums use $128$-bit integers; the fourth-power check $8n^2M_R^2<2^{61}$ also covers the complete chord row sums, where $n=5632$ and $M_R$ is the largest absolute component of $R_p$. All norms here are complex Euclidean operator norms; the final ceiling is checked by integer squared inequalities. The 655 complete fourth powers cover $3688960$ scalar rows and $10389955840$ upper-triangle entries, with integer ranges checked before products, endpoint updates and row-sum accumulation. Arbitrary-precision integers independently check $396275$ first-square entries and $3275$ fourth-power entries, including interior positions and both endpoints; these independent entry checks supplement the complete row-sum computation. The smallest certified matching lower bound in the table occurs at $p=3$, whose receipt gives $B_3=418788713682$ and $r_3=457597$, hence $\min_{2\le p\le656}(L_p/2-C_p)=L_3/2-C_3=2057305236341/409600000000$, and $L_3/2-C_3-149240179/125000000=7679543057719/2048000000000>0$.

The same argument covers any certified carrier set. For a nonempty finite set $I\subseteq\{2,\ldots,656\}$ of certified positive carriers, put $m_I:=\min_{p\in I}(L_p/2-C_p)$ and $\ell_{11}:=1435648021/344064000$. The signed subspace $|p|\in I$ has dimension $2\lvert I\rvert\cdot5632$; conjugation covers negative carriers. Every nonzero $f$ retains the complete Gamma form, all arithmetic terms and all crossings, and satisfies $\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}>m_I-\ell_{11}$. The complete integer receipts give a minimizing carrier $p_*$, its fourth-power integer parameters and both exact endpoints:

| $I$ | $p_*$ | $(B_{p_*},r_{p_*})$ | $m_I$ | $m_I-\ell_{11}$ |
| ---: | ---: | ---: | ---: | ---: |
| $17\le p\le32$ | $17$ | $(390093674892,441642)$ | $14053200080869/2048000000000$ | $115661199073249/43008000000000>5/2$ |
| $33\le p\le48$ | $33$ | $(410642098240,453124)$ | $7570177576967/1024000000000$ | $69245727803807/21504000000000>3$ |
| $49\le p\le64$ | $49$ | $(413575022225,454739)$ | $994504307471/128000000000$ | $19337180585657/5376000000000>7/2$ |
| $65\le p\le80$ | $67$ | $(395679085151,444792)$ | $4196807467611/512000000000$ | $43268956163581/10752000000000>4$ |
| $81\le p\le96$ | $96$ | $(492136023583,496053)$ | $16341638467299/2048000000000$ | $163718405188279/43008000000000>19/5$ |
| $97\le p\le112$ | $105$ | $(411021105952,453333)$ | $17505910261657/2048000000000$ | $188168112869797/43008000000000>35/8$ |
| $113\le p\le128$ | $121$ | $(449336671628,473992)$ | $17316710533291/2048000000000$ | $184194918574111/43008000000000>17/4$ |
| $129\le p\le144$ | $129$ | $(453199014698,476025)$ | $4350295203781/512000000000$ | $46492198623151/10752000000000>17/4$ |
| $145\le p\le160$ | $160$ | $(528143703482,513880)$ | $8495403695551/1024000000000$ | $88675476294071/21504000000000>4$ |
| $161\le p\le176$ | $170$ | $(446882388662,472696)$ | $9021416902229/1024000000000$ | $99721753634309/21504000000000>9/2$ |
| $177\le p\le192$ | $181$ | $(431686288720,464590)$ | $3671692245619/409600000000$ | $41214336632999/8601600000000>19/4$ |
| $193\le p\le208$ | $203$ | $(409364445629,452419)$ | $4719378026681/512000000000$ | $54242937904051/10752000000000>5$ |
| $209\le p\le224$ | $211$ | $(452066728512,475430)$ | $3684506609453/409600000000$ | $41483438273513/8601600000000>19/4$ |
| $225\le p\le240$ | $230$ | $(489791720368,494870)$ | $3631525927733/409600000000$ | $40370843957393/8601600000000>9/2$ |
| $241\le p\le256$ | $253$ | $(428893194607,463084)$ | $3815855602461/409600000000$ | $44241767126681/8601600000000>5$ |
| $257\le p\le272$ | $260$ | $(405181186096,450101)$ | $3887775089029/409600000000$ | $45752076344609/8601600000000>21/4$ |
| $273\le p\le288$ | $277$ | $(423431784549,460126)$ | $966685518201/102400000000$ | $11327595750971/2150400000000>21/4$ |
| $289\le p\le304$ | $295$ | $(414994579937,455519)$ | $978513652041/102400000000$ | $11575986561611/2150400000000>21/4$ |
| $305\le p\le320$ | $314$ | $(447445089671,472994)$ | $19292621924161/2048000000000$ | $225689057782381/43008000000000>5$ |
| $321\le p\le336$ | $333$ | $(474161211946,486910)$ | $9547623775001/1024000000000$ | $110772097962521/21504000000000>5$ |
| $337\le p\le352$ | $338$ | $(420633418744,458603)$ | $9888420018483/1024000000000$ | $117928819075643/21504000000000>21/4$ |
| $353\le p\le368$ | $368$ | $(468445680410,483966)$ | $9683380762503/1024000000000$ | $113622994700063/21504000000000>21/4$ |
| $369\le p\le384$ | $380$ | $(414283942407,455129)$ | $20097953002477/2048000000000$ | $242601010427017/43008000000000>11/2$ |
| $385\le p\le400$ | $392$ | $(425777453392,461399)$ | $20015220274653/2048000000000$ | $240863623142713/43008000000000>11/2$ |
| $401\le p\le416$ | $404$ | $(413024085977,454436)$ | $20239622135001/2048000000000$ | $245576062210021/43008000000000>11/2$ |
| $417\le p\le432$ | $424$ | $(405127069625,450071)$ | $20441160611947/2048000000000$ | $249808370225887/43008000000000>23/4$ |
| $433\le p\le448$ | $440$ | $(441046222559,469599)$ | $10030888497677/1024000000000$ | $120920657138717/21504000000000>11/2$ |
| $449\le p\le464$ | $452$ | $(435544603896,466661)$ | $20184776037223/2048000000000$ | $244424294156683/43008000000000>11/2$ |
| $465\le p\le480$ | $475$ | $(421520918287,459087)$ | $2557802224103/256000000000$ | $15640923189019/2688000000000>23/4$ |
| $481\le p\le496$ | $482$ | $(441188917374,469675)$ | $1265421124669/128000000000$ | $30715686907973/5376000000000>11/2$ |
| $497\le p\le512$ | $510$ | $(430734226576,464077)$ | $640372277033/64000000000$ | $31359270942647/5376000000000>23/4$ |
| $513\le p\le528$ | $522$ | $(525348549053,512518)$ | $4860661120233/512000000000$ | $57209882868643/10752000000000>21/4$ |
| $529\le p\le544$ | $529$ | $(427099610524,462115)$ | $20612404085069/2048000000000$ | $253404483161449/43008000000000>23/4$ |
| $545\le p\le560$ | $546$ | $(482446761702,491145)$ | $20012136564181/2048000000000$ | $240798865222801/43008000000000>11/2$ |
| $561\le p\le576$ | $563$ | $(495681685393,497837)$ | $9962184516813/1024000000000$ | $119477873540573/21504000000000>11/2$ |
| $577\le p\le592$ | $585$ | $(437116470695,467503)$ | $10346768740319/1024000000000$ | $127554142234199/21504000000000>23/4$ |
| $593\le p\le608$ | $594$ | $(445870479255,472161)$ | $80536547049/8000000000$ | $31688559288803/5376000000000>23/4$ |
| $609\le p\le624$ | $623$ | $(431414420529,464443)$ | $1044664939081/102400000000$ | $12965163589451/2150400000000>6$ |
| $625\le p\le640$ | $634$ | $(432060608133,464791)$ | $163445886383/16000000000$ | $32485817496563/5376000000000>6$ |
| $641\le p\le656$ | $647$ | $(408173970783,451760)$ | $21266921707243/2048000000000$ | $267149353227103/43008000000000>6$ |
| $2\le p\le656$ | $3$ | $(418788713682,457597)$ | $2057305236341/409600000000$ | $7312209438161/8601600000000>17/20$ |

The weakest matching endpoint can be interior: on $177\le|p|\le192$ it occurs at $p=181$, with strict margin $356736632999/8601600000000$ above $19/4$. The minimum for $193\le|p|\le208$ occurs at $p=203$, with strict margin $482937904051/10752000000000$ above $5$. The minimum for $209\le|p|\le224$ occurs at $p=211$, with strict margin $625838273513/8601600000000$ above $19/4$; its certificate floor is below the preceding subband's $5$. The minimum for $225\le|p|\le240$ occurs at $p=230$, with strict margin $1663643957393/8601600000000$ above $9/2$; its certificate floor is again below the preceding subband's $19/4$. The minimum for $241\le|p|\le256$ occurs at $p=253$, with strict margin $1233767126681/8601600000000$ above $5$. The minimum for $257\le|p|\le272$ occurs at $p=260$, with strict margin $593676344609/8601600000000$ above $21/4$. The minimum for $273\le|p|\le288$ occurs at $p=277$, with strict margin $37995750971/2150400000000$ above $21/4$. The minimum for $289\le|p|\le304$ occurs at $p=295$, with strict margin $286386561611/2150400000000$ above $21/4$. The minimum for $305\le|p|\le320$ occurs at $p=314$, with strict margin $10649057782381/43008000000000$ above $5$; this certificate floor is below $21/4$ by $102942217619/43008000000000$, which does not refute a stronger bound for the actual form. The minimum for $321\le|p|\le336$ occurs at $p=333$, with strict margin $3252097962521/21504000000000$ above $5$. The minimum for $337\le|p|\le352$ occurs at $p=338$, with strict margin $5032819075643/21504000000000$ above $21/4$. The minimum for $353\le|p|\le368$ occurs at $p=368$, with strict margin $726994700063/21504000000000$ above $21/4$. The minimum for $369\le|p|\le384$ occurs at $p=380$, with strict margin $6057010427017/43008000000000$ above $11/2$. The minimum for $385\le|p|\le400$ occurs at $p=392$, with strict margin $4319623142713/43008000000000$ above $11/2$. The minimum for $401\le|p|\le416$ occurs at $p=404$, with strict margin $9032062210021/43008000000000$ above $11/2$. The minimum for $417\le|p|\le432$ occurs at $p=424$, with strict margin $2512370225887/43008000000000$ above $23/4$. The minimum for $433\le|p|\le448$ occurs at $p=440$, with strict margin $2648657138717/21504000000000$ above $11/2$; this certificate floor is below the preceding subband's $23/4$ by $2727342861283/21504000000000$, which does not refute a stronger bound for the actual form. The minimum for $449\le|p|\le464$ occurs at $p=452$, with strict margin $7880294156683/43008000000000$ above $11/2$. The minimum for $465\le|p|\le480$ occurs at $p=475$, with strict margin $184923189019/2688000000000$ above $23/4$. The minimum for $481\le|p|\le496$ occurs at $p=482$, with strict margin $1147686907973/5376000000000$ above $11/2$; this certificate floor is below the preceding subband's $23/4$ by $196313092027/5376000000000$, which does not refute a stronger bound for the actual form. The minimum for $497\le|p|\le512$ occurs at $p=510$, with strict margin $447270942647/5376000000000$ above $23/4$. The minimum for $513\le|p|\le528$ occurs at $p=522$, with strict margin $761882868643/10752000000000$ above $21/4$; this certificate floor is below the preceding subband's $23/4$ by $4614117131357/10752000000000$, which does not refute a stronger bound for the actual form. The minimum for $529\le|p|\le544$ occurs at $p=529$, with strict margin $6108483161449/43008000000000$ above $23/4$. The minimum for $545\le|p|\le560$ occurs at $p=546$, with strict margin $4254865222801/43008000000000$ above $11/2$; this certificate floor is below the preceding subband's $23/4$ by $6497134777199/43008000000000$, which does not refute a stronger bound for the actual form. The minimum for $561\le|p|\le576$ occurs at $p=563$, with strict margin $1205873540573/21504000000000$ above $11/2$; this complete certificate floor is below the preceding subband's certificate by $17553506111/409600000000$, while both retain the shorthand $11/2$, which does not refute a stronger bound for the actual form. The minimum for $577\le|p|\le592$ occurs at $p=585$, with strict margin $3906142234199/21504000000000$ above $23/4$; this complete certificate floor exceeds the preceding subband's certificate by $192292111753/512000000000$. The minimum for $593\le|p|\le608$ occurs at $p=594$, with strict margin $776559288803/5376000000000$ above $23/4$; this complete certificate floor is below the preceding subband's certificate by $38090718047/1024000000000$, while both retain the shorthand $23/4$, which does not refute a stronger bound for the actual form. The minimum for $609\le|p|\le624$ occurs at $p=623$, with strict margin $62763589451/2150400000000$ above $6$. The minimum for $625\le|p|\le640$ occurs at $p=634$, with strict margin $229817496563/5376000000000$ above $6$; this complete certificate floor exceeds the preceding subband's certificate by $6943668851/512000000000$, while both retain the shorthand $6$. The minimum for $641\le|p|\le656$ occurs at $p=647$, with strict margin $9101353227103/43008000000000$ above $6$; this complete certificate floor exceeds the preceding subband's certificate by $345848250219/2048000000000$, while both retain the shorthand $6$. Gamma growth alone identifies neither the minimum nor monotonicity of the certified floor. The certificate for $81\le|p|\le96$ still gives only a floor above $19/5$; it neither establishes nor refutes the stronger floor $4$. Every $m_I$ for a $16$-carrier subband in the table strictly exceeds the $p=3$ matching endpoint. Joining bands takes the minimum matching endpoint and subtracts the complete crossing loss once; separate bands' lower bounds cannot be added.

The final row takes $I=\{2,\ldots,656\}$, comprising 1310 signed carriers, and proves positivity of the complete mixed form on dimension $7377920$, with strict margin $849438161/8601600000000$ above $17/20$. Orthogonal compression cannot increase the complete crossing-error operator norm, so subtract $\varepsilon_{11}/2+\eta_{11}$ only once. Each $16$-positive-carrier subband has dimension $180224$. Adding $p=\pm1$ leaves the unit carriers as the smallest matching lower bound, so the entire $7389184$-dimensional band $1\le|p|\le656$ retains the preceding $-4/25$ floor. This still proves neither positivity of the enlarged band nor a negative witness.

The lowest carrier satisfies $L_1/2-C_1-149240179/125000000=5785096809621/2048000000000>14/5$, and all 655 blocks in the table exceed the same target. Thus, on the exact weighted Gamma form domain, the carrier union $\mathcal P:=\{p:1\le|p|\le656\}\cup\{p:|p|\ge150000\}$ admits the same complete crossing budget and the preceding common floor strictly above $-3$, retaining all coupling between low and high carriers.

$$
\mathcal D_{\mathcal P}=\left\{(c_p)_{p\in\mathcal P}:c_p\in\mathbb C^{5632},\quad\sum_{p\in\mathcal P}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

Finite carrier sums form a core for this domain: weighted diagonal tails tend to zero and the complete crossing error is bounded. Every nonzero coefficient family has a nonzero component with a strictly positive diagonal margin, so the strict lower bound survives form closure.

For the corresponding floor on the entire eleven-sector space, a sufficient remaining obligation is to certify every complete matching block with $657\le p\le149999$ by proving $L_p/2-\|V^{pp}\|>149240179/125000000$. These $149343$ positive blocks remain unresolved. Nine-sector certificates cannot replace these enlarged blocks. The other $1013$ phase sectors, the full continuous tail and the finite-rank-corrected $17/2$ Schur gap remain unresolved. These finite-band results are manual integer-certificate arguments, not Lean verification.

All results above are manual derivations (`ARGUED`). The reference baseline remains the $76{,}149$-line compact Dirichlet GRH proof (November 25, 2026) and the [Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge). Classical RH and Dirichlet GRH have existing frozen Lean proofs; general Dedekind, Hecke and Artin GRH, zero simplicity and an independent complete human-readable proof retain their separate outstanding obligations.
