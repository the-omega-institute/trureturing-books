# Nyman envelope precision and minimax obstructions {#sec-appm-nyman-envelope-minimax}

[Finite Gram tails](appendix-m-nyman-finite-gram-tails.md) control error as the cutoff varies at a fixed midpoint. This page brings the higher-dimensional comparisons together: retain the complete twenty-seven- and twenty-eight-function certificates, then ask whether an enclosure permits any center to achieve a uniform squared error below one. The answer depends on the width of the error set as well as the tail estimate. All derivations here are **manual, not formalized in Lean**.

## Twenty-seven and twenty-eight functions: precision, dimension and complete error {#sec-appm-nyman-k27-precision-comparison}

Enlarging the native space changes both Gram displacement and midpoint. With twenty-seven functions, first-order, cubic and seventh-order $\Phi_{27}$ enclosures fail at the first cutoff; cubic and seventh-order enclosures give sufficient cutoffs $1509$ and $1196$, while order fifteen bounds the complete squared direction error below $0.99945141$ for all $M\ge27$. Adding the twenty-eighth function gives another first-cutoff failure with first-order $\Phi_{28}$, but whole-box error below $0.99999968$ for all $M\ge6413$; cubic $\Phi_{28}$ still fails at the first cutoff but lowers the sufficient cutoff to $1301$, with whole-box error below $0.99999213$ thereafter; seventh order bounds complete squared direction error below $0.99939472$ for every $M\ge28$. Everything below is a **manual derivation, not formalized in Lean**. Each group retains its own midpoint, error box and preceding conclusions.

Index the inputs by $g=(K,r)\in\{(27,1),(27,3),(27,7),(27,15),(28,1),(28,3),(28,7)\}$. Extend the [native model](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k26-first-cutoff-obstruction) to $1\le k\le K$, redefining $T,Z_0,v_j,A_M,A,\mathsf J_M,q,B$ in real $L^2(0,\infty)$ with $\sum_kc_k/k=1$, not unit Hilbert norm. Subtracting $j$ times row one from row $j$ among the first $K-1$ rows makes columns $2,\ldots,K-1$ lower triangular with diagonal $-1$ and the last column zero; the cofactor sign cancels the triangular minor's sign, giving determinant $1/K$. Thus $A_M\succ0$ exactly at integers $M\ge K$, and $0\preceq A-A_N\preceq(B/N)I$. Matrices of different dimensions remain separate.

For $0\le x\le1$, retain cubic $\Phi_{26}$, seventh-order $\Phi_{25}$, order-sixty-three $P_{23}$, cubic $\Phi_{20},\Phi_{21},\Phi_{22}$ and every other inherited factor. The twenty-seven-function groups vary only the new factor order:

$$
\begin{aligned}
\Phi_{27}&=1+x^9+x^{18},\quad z=1-\Phi_{27}/3\in[0,2/3],\quad h_r^-=\tfrac13\sum_{j=0}^rz^j,\quad h_r^+=h_r^-+z^{r+1},\\
\Phi_{27}h_r^-&=1-z^{r+1},\quad\Phi_{27}h_r^+-1=(\Phi_{27}-1)z^{r+1}\ge0,\\
h_{2r+1}^--h_r^-&=\tfrac13z^{r+1}\sum_{j=0}^rz^j,\quad h_r^+-h_{2r+1}^+=z^{r+1}(2/3-z)\sum_{j=0}^rz^j\ge0\quad(r=1,3,7),\\
S_{27}&=S_{26}\Phi_{27},\quad H_{27,r}^{\pm}=H_{26,3}^{\pm}h_r^{\pm},\quad H_{27,r}^-\le1/S_{27}\le H_{27,r}^+.
\end{aligned}
$$

For twenty-eight functions, add only a first-order, cubic or seventh-order $\Phi_{28}$ factor to the fifteenth-order $\Phi_{27}$ product. The identities below prove $1/2\le f\le1$ and then the new reciprocal bounds by nonnegative products:

$$
\begin{aligned}
f=\Phi_{28}&=1-x^2+x^4-x^6+x^8-x^{10}+x^{12},\quad(1+x^2)f=1+x^{14},\quad f=1-(1-x^2)(x^2+x^6+x^{10}),\\
z_{28}&=1-f\in[0,1/2],\quad h_{28,r}^-=\sum_{j=0}^rz_{28}^j,\quad h_{28,r}^+=h_{28,r}^-+2z_{28}^{r+1}\quad(r=1,3,7),\\
fh_{28,r}^-&=1-z_{28}^{r+1},\quad fh_{28,r}^+-1=z_{28}^{r+1}(1-2z_{28})\ge0,\\
h_{28,2r+1}^--h_{28,r}^-&=z_{28}^{r+1}h_{28,r}^-\ge0,\quad h_{28,r}^+-h_{28,2r+1}^+=z_{28}^{r+1}h_{28,r}^-(1-2z_{28})\ge0\quad(r=1,3),\\
S_{28}&=S_{27}\Phi_{28},\quad H_{28,r}^{\pm}=H_{27,15}^{\pm}h_{28,r}^{\pm},\quad H_{28,r}^-\le1/S_{28}\le H_{28,r}^+.
\end{aligned}
$$

For both dimensions, use $S_K=\prod_{d=2}^K\Phi_d$ and $Q_k=R_kS_K/P_k$, all polynomials nonnegative on $[0,1]$; $P_4$ already contains $\Phi_2\Phi_4$, with no duplicate $\Phi_2$ or $P_K$. For $K=27$, the degrees of $S_K,Q_k$ are $229,228$; for $K=28$, they are $241,240$; both have $S_K(1)=80313433200$. The native generating series and Tonelli give $q=\int_0^1QK(x)/S_K(x)\,dx$. With the preceding convex quadrature and $G^{\pm}$, rebuild each group:

$$
\begin{aligned}
L_g&=\tfrac12t(1+t+2t^2)G^-(t)H_g^-(t^4),\quad U_g=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_g^+(t^4),\\
D_g&=(U_g-L_g)/2,\quad m_g=(U_g+L_g)/2,\quad b_g=\int_0^1 4t^3D_g(t)Q(t^4)\,dt,\quad\widehat q_g=\int_0^1 4t^3m_g(t)Q(t^4)\,dt.
\end{aligned}
$$

Keep the full Jacobian $4t^3$. Recompute all $52$ component moments for each $K=27$ group: first order changes all $25$ inherited midpoint coordinates, and each later group changes all $26$ coordinates again. For $K=28$, first order recomputes all $54$ moments and changes all $26$ inherited coordinates again; cubic and seventh orders each recompute all $54$ moments, $241$ power moments and $241$ masses again, each changing all $27$ midpoint coordinates. The degrees are:

| $g$ | $H_g^-,H_g^+$ | $D_g,m_g$ | Component integrands at most |
| --- | --- | --- | --- |
| $(27,1)$ | $2909,3138$ | $12567$ | $13482$ |
| $(27,3)$ | $2945,3174$ | $12711$ | $13626$ |
| $(27,7)$ | $3017,3246$ | $12999$ | $13914$ |
| $(27,15)$ | $3161,3390$ | $13575$ | $14490$ |
| $(28,1)$ | $3173,3414$ | $13671$ | $14634$ |
| $(28,3)$ | $3197,3438$ | $13767$ | $14730$ |
| $(28,7)$ | $3245,3486$ | $13959$ | $14922$ |

Put $d_K=\deg S_K-1$, $\beta_i(x)=\binom{d_K}{i}x^i(1-x)^{d_K-i}$ and $Q=Z\beta$. For each group define

$$
\begin{aligned}
\omega_{g,i}&=\int_0^1 4t^3D_g(t)\beta_i(t^4)\,dt\quad(0\le i\le d_K),\quad b_g=Z\omega_g,\\
\mathcal C_g&=\left\{\int_0^1 4t^3D_g(t)Q(t^4)\xi(t)\,dt:\xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\quad\mathcal B_g=\{Z\eta:|\eta_i|\le\omega_{g,i}\},\\
q-\widehat q_g&\in\mathcal C_g\subseteq\mathcal B_g,\qquad\pm b_g\in\mathcal C_g.
\end{aligned}
$$

Quadrature and reciprocal bounds give $L_g\le K(t^4)/S_K(t^4)\le U_g$. The measurable ratio $(K(t^4)/S_K(t^4)-m_g)/D_g$, set to zero where the denominator vanishes, proves actual-error membership; constant selections give the synthetic endpoints. Nonnegativity $D_g\ge0$, $D_g(0)=1/16$, continuity and interior Bernstein positivity make all $229$ masses in each $K=27$ group and all $241$ masses for $K=28$ strictly positive. Nesting does not order complete errors at different midpoints.

**Compare complete error before anchor energy.** For $y_M^g=\mathsf J_M\widehat q_g$ and $u=\widehat q_g+e$, square completion gives

$$
\begin{aligned}
\mathcal F_M^g(e)&=(Ay_M^g-u)^{\top}A^{-1}(Ay_M^g-u)=(y_M^g)^{\top}Ay_M^g-2(y_M^g)^{\top}u+u^{\top}A^{-1}u,\\
e^{\top}Je&\le W_g(J):=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{g,i}\omega_{g,j}\quad(J\succ0,\ e\in\mathcal B_g).
\end{aligned}
$$

This is the squared distance between $T(e_1-Z_0y_M^g)$ and $T(e_1-Z_0A^{-1}u)$; the latter is the actual affine minimum only at the actual error. The first-cutoff kernels have $52441$ ordered entries for $K=27$ and $58081$ for $K=28$, both with minimum $2$ and no negative entry. Thus $W_g(\mathsf J_K)=b_g^{\top}\mathsf J_Kb_g$, still not a bound on complete first-cutoff error.

Reuse the preceding CRT means and finite Abel identity, retaining its boundary term until the limit. The $351$ native residue pairs for $K=27$ have periods at most $702$; the $378$ pairs for $K=28$ have periods at most $756$. The dimension-specific phase constants, phase-invariant prefix ranges and mean row norms are

| $K$ | $R_{4096}$ | $R_{8192}$ | $R_{\mathrm{glob}}<\overline R_{\mathrm{tail}}$ | $U_\mu<\overline U$ |
| --- | --- | --- | --- | --- |
| $27$ | $627099354029/7967602500$ | $22692416845961/295699458600$ | $5245504131073/50195895750<105$ | $2900863474633/502831929600<577/100$ |
| $28$ | $33298410774179/382669887600$ | $13483869092443/147849729300$ | $727825313503987/6505388089200<112$ | $3017966446333/502831929600<601/100$ |

Put $A_{\pm,N}=A_N+\mu/N\pm R_NI/[N(N+1)]$; positive leading minors and positive LDL establish $A_{-,N}\succ0$, and inverse order gives the complete endpoint sandwich. The table retains strict intervals for each group; $K=27$ uses sandwiches at $N=4096,8192$, with seventh-order and fifteenth-order table values at $4096$; $K=28$ table values use $4096$. With $y=y_K^g$, $u=\widehat q_g+\sigma b_g$ and $\sigma=\pm1$:

$$
y^{\top}A_{-,N}y-2y^{\top}u+u^{\top}A_{+,N}^{-1}u\le\mathcal F_K^g(\sigma b_g)\le y^{\top}A_{+,N}y-2y^{\top}u+u^{\top}A_{-,N}^{-1}u.
$$

| $g$ | $W_g(\mathsf J_K)$ | $\mathcal F_K^g(-b_g)$ | $\mathcal F_K^g(b_g)$ |
| --- | --- | --- | --- |
| $(27,1)$ | $(0.98073308,0.98073309)$ | $(1.05245626,1.05253648)$ | $(0.88120080,0.88142447)$ |
| $(27,3)$ | $(0.94714133,0.94714134)$ | $(1.01617484,1.01625496)$ | $(0.85505813,0.85528120)$ |
| $(27,7)$ | $(0.93336735,0.93336736)$ | $(1.00142131,1.00150130)$ | $(0.84379156,0.84401384)$ |
| $(27,15)$ | $(0.93130696,0.93130697)$ | $(0.99923583,0.99931578)$ | $(0.84203829,0.84226038)$ |
| $(28,1)$ | $(0.98650267,0.98650268)$ | $(1.05799565,1.05809588)$ | $(0.89776789,0.89802772)$ |
| $(28,3)$ | $(0.93558187,0.93558188)$ | $(1.00372988,1.05330322)$ | $(0.79640430,0.90226922)$ |
| $(28,7)$ | $(0.93091203,0.93091204)$ | $(0.9993251984,0.9994219928)$ | $(0.8484197265,0.8486688498)$ |

**Short native witnesses.** For twenty-seven functions retain the three dual vectors, ordered by $k=2,\ldots,27$, and their own accepted moments:

$$
\begin{aligned}
\zeta_1&=\tfrac1{1000}(-6,-7,-5,-16,-4,-8,-5,-37,16,-5,8,-34,-3,27,21,20,30,29,16,33,31,27,29,40,62,197)^{\top},\\
\zeta_3&=\tfrac1{1000}(-6,-8,-5,-17,-3,-8,-4,-37,19,-3,10,-33,-1,31,23,24,32,34,17,37,34,31,30,44,65,206)^{\top},\\
\zeta_7&=\tfrac1{100000}(-617,-771,-445,-1531,-94,-627,-295,-3086,1858,55,1037,-3183,503,3108,2547,2555,2951,3372,2068,3539,3228,3349,3000,4147,7877,17844)^{\top}.
\end{aligned}
$$

For $g=(27,r)$, $r=1,3,7$, take $y=y_{27}^g$ and $u=\widehat q_g-b_g$. The inequality $u^{\top}A^{-1}u\ge2\zeta_r^{\top}u-\zeta_r^{\top}A\zeta_r$ and native tail bounds retain the complete mixed term and tail debit:

$$
\begin{aligned}
\mathcal F_{27}^g(-b_g)&\ge L_{\mathrm{dual},r}:=\sum_{j=1}^{N_r-1}\frac{(v_j^{\top}y)^2-(v_j^{\top}\zeta_r)^2}{j(j+1)}-2(y-\zeta_r)^{\top}u+\tau_r,\\
N_1=N_3&=256,\quad\tau_r=-\tfrac B{256}\lVert\zeta_r\rVert^2\ (r=1,3),\quad N_7=1024,\quad R_{1024}=\tfrac{7722234894029}{100391791500},\\
\tau_7&=\frac{y^{\top}\mu y-\zeta_7^{\top}\mu\zeta_7}{1024}-\frac{R_{1024}(\lVert y\rVert^2+\lVert\zeta_7\rVert^2)}{1024\cdot1025},\\
1.04158105&<L_{\mathrm{dual},1}<1.04158106,\quad1.00506057<L_{\mathrm{dual},3}<1.00506058,\quad1.00084200<L_{\mathrm{dual},7}<1.00084201.
\end{aligned}
$$

Twenty-eight functions admit a shorter direct witness: take $g=(28,1)$, $y=\mathsf J_{28}\widehat q_g$ and $u=\widehat q_g-b_g$. Discard only the nonnegative terms $y^{\top}(A-A_{64})y$ and $u^{\top}A^{-1}u$, retaining the complete mixed term:

$$
\mathcal F_{28}^g(-b_g)\ge L_{64}:=\sum_{j=1}^{63}\frac{(v_j^{\top}y)^2}{j(j+1)}-2y^{\top}u,\qquad1.0208431456<L_{64}<1.0208431457.
$$

This uses only $63$ rows, with no auxiliary vector, periodic tail estimate or infinite Gram inverse. It excludes a first-cutoff whole-box guarantee for this midpoint, and leaves the actual moment error unclassified. For every group, the limiting center $y_\infty^g=A^{-1}\widehat q_g$ has $\mathcal F_\infty^g(e)=e^{\top}A^{-1}e\le e^{\top}\mathsf J_Ke\le W_g(\mathsf J_K)<1$, excluding an every-candidate obstruction. Inverse continuity and compactness of each fixed box give eventual uniform success; no numerical cutoff is supplied for $(27,1)$.

**Share the inverse-interval proof, keeping group constants separate.** For $g=(27,3),(27,7),(27,15),(28,1),(28,3),(28,7)$, the complete-error identity and inverse intervals are

$$
\begin{aligned}
e^{\top}\mathsf J_Me+(y_M^g)^{\top}(A-A_M)y_M^g-\mathcal F_M^g(e)&=(\widehat q_g+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_g+e)\ge0,\\
L_{0,g}&=(A_{N_{0,g}}+(B/N_{0,g})I)^{-1},\quad\mathcal D_{0,g}=\mathsf J_{512}-L_{0,g},\\
R_{0,g}&=\max_k\sum_l|\mathcal D_{0,g,kl}|,\quad y_{c,g}=(\mathsf J_{512}-\mathcal D_{0,g}/2)\widehat q_g,\quad L_{0,g}\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}\ (M\ge512).
\end{aligned}
$$

In the [centered inverse-interval proof](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k25-seventh-order-certificate), take $\Delta=\mathsf J_{512}-\mathsf J_M$ and $T_0=\mathcal D_{0,g}/2-\Delta$. Scalar polarization gives $4t|w^{\top}T_0\widehat q_g|\le w^{\top}\mathcal D_{0,g}w+t^2\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g$; optimize $t>0$, then take $w=T_0\widehat q_g$, handling zero cases separately, to obtain $\lVert y_M^g-y_{c,g}\rVert^2\le R_{0,g}\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g/4$ without commutation, matrix square roots or invertibility of $\mathcal D_{0,g}$. The outward rational bounds below satisfy $R_{0,g}<\overline R_g$, $\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g<\varepsilon_g$, $\lVert y_{c,g}\rVert<c_g$ and $\sqrt{\overline R_g\varepsilon_g}<d_g$, hence $\lVert y_M^g\rVert<\nu_g=c_g+d_g/2$.

| $g$ | $N_{0,g}$ | $\overline R_g$ | $\alpha_g$ | $\varepsilon_g$ | $c_g$ | $d_g$ | $\nu_g$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $(27,3)$ | $4096$ | $1120$ | $47357067/50000000$ | $185321/12500000$ | $829/500$ | $40749/10000$ | $73909/20000$ |
| $(27,7)$ | $4096$ | $1120$ | $2916773/3125000$ | $737753/50000000$ | $331/200$ | $10163/2500$ | $9219/2500$ |
| $(27,15)$ | $16384$ | $719$ | $89996121/100000000$ | $579883/100000000$ | $899/500$ | $1021/500$ | $2819/1000$ |
| $(28,1)$ | $4096$ | $1142$ | $24662567/25000000$ | $1567631/100000000$ | $16739/10000$ | $5289/1250$ | $7579/2000$ |
| $(28,3)$ | $4096$ | $1142$ | $23389547/25000000$ | $187641/12500000$ | $8187/5000$ | $10351/2500$ | $9269/2500$ |
| $(28,7)$ | $16384$ | $758$ | $90106921/100000000$ | $580901/100000000$ | $1773/1000$ | $21/10$ | $2823/1000$ |

For $(27,15),(28,7)$ use $W_g(\mathsf J_{512})<\alpha_g$; for the other groups inverse order retains $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_Ke\le W_g(\mathsf J_K)<\alpha_g$. This does not assert monotonicity of the absolute-cost surrogate $W_g(\mathsf J_M)$. Use the dimension-specific phase-invariant constants in the preceding table.

The phase-uniform Abel tail gives $y^{\top}(A-A_M)y\le(U_\mu/M+R_{\mathrm{glob}}/[M(M+1)])\lVert y\rVert^2$. Thus, throughout each group's box and for integers $M\ge512$,

$$
\mathcal F_M^g(e)<\alpha_g+\nu_g^2\left(\frac{\overline U}{M}+\frac{\overline R_{\mathrm{tail}}}{M(M+1)}\right)\qquad(e\in\mathcal B_g).
$$

| $g$ | Sufficient cutoff $M_g$ | Budget at $M_g$ | Strictly below |
| --- | --- | --- | --- |
| $(27,3)$ | $1509$ | $9114257558000137/9114360000000000$ | $0.99998877<1$ |
| $(27,7)$ | $1196$ | $14202059866343/14202500000000$ | $0.99996902<1$ |
| $(27,15)$ | $512$ | $8691237116879/8755200000000$ | $0.99269430<1$ |
| $(28,1)$ | $6413$ | $1282799581603/1282800000000$ | $0.99999968<1$ |
| $(28,3)$ | $1301$ | $76229868319/76230468750$ | $0.99999213<1$ |
| $(28,7)$ | $512$ | $2912603073217/2918400000000$ | $0.99801367<1$ |

Only the two scalar reciprocals decrease with $M$; no complete-error monotonicity is asserted. Each group obeys its tabulated bound for all integers $M\ge M_g$ throughout its box; actual-error membership supplies the same actual-direction guarantee. The cutoffs $1509,1196,6413,1301$ are sufficient, not proved minimal. For $K=27$, integers $28\le M\le1508$ at cubic order and $28\le M\le1195$ at seventh order remain unclassified; for $K=28$, so do $29\le M\le6412$ at first order and $29\le M\le1300$ at cubic order; an upper budget above one at these upper endpoints is not failure evidence. The tails for $(27,15)$ and $(28,7)$ are controlled from $512$.

**Every finite cutoff for the two refined groups.** Two subunit endpoints do not replace a whole-box proof. For $g=(27,15),(28,7)$, take $N=8192$, $d_M=y_M^g-y_N^g$; expand complete error before using $A^{-1}\preceq\mathsf J_N$ and $\widehat q_g=A_Ny_N^g$:

$$
\begin{aligned}
\mathcal F_M^g(e)&\le C_M:=W_g(\mathsf J_N)+2\sum_i\omega_{g,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^g)^{\top}\mu y_M^g}{N}+\frac{R_N\lVert y_M^g\rVert^2}{N(N+1)}\qquad(K\le M\le511,\ e\in\mathcal B_g).
\end{aligned}
$$

All $485$ budgets for $(27,15)$ have outward enclosures, with a unique largest sufficient budget at $M=28$, in $(0.9994514068,0.9994514069)$; $W_g(\mathsf J_{8192})$ lies in $(0.8989284790,0.8989284791)$. All $484$ budgets for $(28,7)$ also have outward enclosures, with the unique largest sufficient budget again at $M=28$, in $(0.9993947153,0.9993947154)$; its reference kernel is entirely positive, so the complete absolute cost equals $b_g^{\top}\mathsf J_{8192}b_g$, in $(0.9000907203,0.9000907204)$. Every ordered kernel cost, linear absolute cost and mixed term is retained; this does not locate an actual-error extremum.

Combining each group's infinite tail gives complete squared direction error below $0.99945141<1$ throughout the box for $(27,15)$ at every integer $M\ge27$, and below $0.99939472<1$ for $(28,7)$ at every integer $M\ge28$. The new midpoint removes its own first-cutoff obstruction while old midpoint counterexamples remain valid.

**Boundaries of arithmetic evidence and independent review.** For each twenty-seven-function group, power-basis integration and direct rational inversion agree exactly with cyclotomic recursion, binomial reciprocals, node interpolation, shifted moments and fraction-free positive LDL solves on all $52$ moments, $229$ positive masses and $52441$ kernel entries; the last three groups also match centered inverse inputs. Every solve residual is zero. These are two large algorithms by the same worker. Independent analytic review passed $6974$ small assertions for first order and $10084$ for cubic order; seventh-order analytic and endpoint review passed $16717$ and $1537$. Independent conditional witness replays passed $3334$ assertions each for first-order and cubic witnesses, and $3128$ for the seventh-order periodic witness, using accepted large moments without independently reconstructing them. Fifteenth-order independent analytic review passed $19243$ exact assertions; a separate $320$-bit Arb conditional replay reconstructed $S,Q,Z$, native Grams and inverses, and enclosed every finite budget and tail bound, but its $52$ large moments and $229$ masses remain supplied producer rationals. [Fifteenth-order derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7551) · [First order](https://github.com/the-omega-institute/trureturing-books/issues/7467) · [Cubic order](https://github.com/the-omega-institute/trureturing-books/issues/7493) · [Seventh order](https://github.com/the-omega-institute/trureturing-books/issues/7524).

For the first-order twenty-eight-function group, two exact algorithms by the same worker match all $54$ component moments, $241$ power moments, $241$ positive masses, $58081$ ordered kernel entries and complete endpoint inputs; a further positive Bareiss replay matches periodic endpoints, centered inverse inputs and the $63$-row witness, with exact divisions, positive pivots and zero solve residuals. Independent bounded analytic review passed $8265$ exact assertions and $21$ separate scalar checks; independent $320$-bit Arb conditional replay reconstructed $S,Q,Z$, native Grams, all ordered kernel costs, endpoint sandwiches, witness and tail inputs, and checked $b_g=Z\omega_g$ exactly. Its $54$ large moments and $241$ masses remain supplied conditions, not independently reconstructed; inherited scalar enclosures are also explicit conditions of the bounded analytic review. None of these reviews is Lean verification. [Twenty-eight-function derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7587).

For cubic $\Phi_{28}$, two exact algorithms by the same worker recompute and match all $54$ component moments, $241$ positive masses, $58081$ ordered kernel entries and both tabulated endpoint intervals, retaining every inherited factor, signed cost and complete mixed term. The centered inverse interval and periodic tail give the complete budget at $1301$; the same sufficient budget at $1300$ is $81315945126997/81312500000000>1$, which does not prove failure there. Phase constants depend only on the unchanged native model and reuse the preceding bounded analytic review; the cubic group's large moments, masses, endpoints and tail calculations have no separate independent reconstruction and are not Lean verification. [Cubic-group derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7646).

For seventh-order $\Phi_{28}$, two exact algorithms by the same worker recompute and match all $54$ component moments, $241$ power moments, $241$ positive masses, $58081$ ordered kernel entries and both endpoint sandwiches. Independent bounded analytic review passed $1526$ exact assertions; an independent $320$-bit Arb conditional replay reconstructed $S,Q,Z$, rebuilt all $484$ native finite Grams and inverses separately, and checked $b_g=Z\omega_g$, every complete budget and the infinite tail. Its intervals agree with the main rank-one inverse-update replay, also checked against a fresh inverse at $512$. The review receives the $54$ large moments and $241$ masses as explicit conditions and does not independently reconstruct those inputs; none is Lean verification. [Seventh-order derivation and evidence](https://github.com/the-omega-institute/trureturing-books/issues/7664).

Every failure witness is a synthetic endpoint in the common measurable-selection enclosure, not identified with the actual moment error; first-cutoff failure cannot be extended to every larger cutoff. All earlier groups retain their original midpoints and conclusions. These fixed-space calculations prove neither growing-dimensional density, an independent RH proof, zero simplicity nor Hecke/Dedekind/Artin GRH; the separate frozen classical RH theorem is unused.

## Twenty-nine functions: enclosure width, exact obstruction and reciprocal refinement {#sec-appm-nyman-k29-minimax-obstruction}

The preceding first-cutoff failures can still be repaired at larger cutoffs. The first-order $\Phi_{29}$ enclosure has a stronger obstruction: fix this enclosure, and even a freely chosen center has worst squared error strictly above one. We first prove its exact optimum, then compare reciprocals of orders sixty-three and one hundred twenty-seven: the former restores a sufficient cutoff, while the latter bounds the whole-box error below one at every invertible cutoff. The first-order optimum is

$$
\min_{y\in\mathbb R^{28}}\max_{e\in\mathcal B}\mathcal F_y(e)=E_\infty:=b^{\top}A^{-1}b,\qquad5.69524165<E_\infty<5.69541758.
$$

Here $\mathcal F_y(e)=(Ay-\widehat q-e)^{\top}A^{-1}(Ay-\widehat q-e)$, and the unique optimal center is $y_*=A^{-1}\widehat q$. Replacing $\mathcal B$ by the shared measurable-selection set $\mathcal C$ below preserves the equality and unique center. This is a **manual derivation, not formalized in Lean**, not a lower bound on actual moment error.

**Add just one reciprocal factor.** Retain $S_{28},H_{28,7}^{\pm},P_k,R_k,G^{\pm}$ from the preceding section: fifteenth-order $\Phi_{27}$, seventh-order $\Phi_{28}$ and every other inherited factor remain unchanged. Define

$$
\begin{aligned}
f=\Phi_{29}=P_{29}&=\sum_{j=0}^{28}x^j,\quad z=1-f/29\in[0,28/29],\quad h^-=(1+z)/29,\quad h^+=h^-+z^2,\\
fh^-&=1-z^2,\quad fh^+-1=(f-1)z^2\ge0,\\
S_{29}&=S_{28}\Phi_{29},\quad H^{\pm}=H_{28,7}^{\pm}h^{\pm},\quad H^-\le1/S_{29}\le H^+,\quad Q_k=R_kS_{29}/P_k\quad(2\le k\le29).
\end{aligned}
$$

The bound $1\le f\le29$ proves the reciprocal inequalities, but at $x=0$ the new factor already gives the interval $[57/841,1]$. A positive reciprocal enclosure can still be too wide. The degrees of $S_{29},Q_k$ are $269,268$, and $S_{29}(1)=2329089562800$. Define

$$
\begin{aligned}
L&=\tfrac12t(1+t+2t^2)G^-(t)H^-(t^4),\quad U=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^+(t^4),\\
D&=(U-L)/2,\quad m=(U+L)/2,\quad b=\int_0^1 4t^3D(t)Q(t^4)\,dt,\quad\widehat q=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

Keep the full Jacobian $4t^3$. The degrees of $H^-,H^+$ are $3273,3542$; $D,m$ have degree $14183$, and component integrands have degree at most $15258$. Recompute all $56$ component moments; all $27$ inherited midpoint coordinates change. Put $\beta_i(x)=\binom{268}{i}x^i(1-x)^{268-i}$, $Q=Z\beta$, and define

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le268),\quad b=Z\omega,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\rho(t)\,dt:\rho\text{ measurable},\ |\rho|\le1\text{ a.e.}\right\},\quad\mathcal B=\{Z\eta:|\eta_i|\le\omega_i\}.
\end{aligned}
$$

Recompute all $269$ power moments and $269$ positive masses as well. Divide the actual scalar discrepancy by $D$ using the pointwise enclosure, setting the ratio to zero where $D=0$. This gives $q-\widehat q\in\mathcal C\subseteq\mathcal B$; constant choices $\rho=\pm1$ give $\pm b\in\mathcal C$. These synthetic endpoints need not equal the actual error.

**One coordinate excludes every center.** For $k=2,\ldots,29$, put $v_j=((j\bmod k)/k)_k$, $A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$ and $A=\lim A_M$. The first $28$ rows have determinant $1/29$, so exactly the integer cutoffs $M\ge29$ are invertible. Retain the affine normalization $\sum_kc_k/k=1$, not unit Hilbert norm. The exact moments give $b_2>7/10$, while

$$
A_{22}=\tfrac14\sum_{j\text{ odd}}\frac1{j(j+1)}<\tfrac14,\quad w=\tfrac{14}5e_2,\quad E_\infty\ge2w^{\top}b-w^{\top}Aw>\tfrac{49}{25}>1.
$$

Average the two complete errors: their mixed terms cancel exactly, without dropping a mixed term from either individual error:

$$
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2=\mathcal F_y(0)+E_\infty\ge E_\infty.
$$

Thus no center gives a uniform squared-error guarantee below one on this enclosure, including every $\mathsf J_M\widehat q$ for $M\ge29$. This step needs no periodic tail estimate.

**The positive limiting kernel gives the exact optimum.** To obtain the narrow interval above and a matching upper bound, enumerate all $406$ native residue pairs, with periods at most $812$. CRT means and Abel summation retaining the finite boundary term give

$$
\begin{aligned}
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},\quad N=4096,\quad R=\frac{1015245095292391}{11097426740400},\\
A_\pm&=A_N+\mu/N\pm\frac R{N(N+1)}I,\quad A_-\preceq A\preceq A_+,\quad L_+=A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}=L_-.
\end{aligned}
$$

The [periodic-tail proof](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k25-seventh-order-certificate) explains why the finite boundary term vanishes and how row bounds yield Loewner order. Both sandwich matrices have $28$ certified positive LDL pivots. Hence $b^{\top}L_+b\le E_\infty\le b^{\top}L_-b$, giving the strict rational decimal bounds above. Put $H_\pm=Z^{\top}L_\pm Z$; scalar polarization of the centered inverse interval gives, coefficient by coefficient,

$$
(Z^{\top}A^{-1}Z)_{ij}\ge\frac{(H_+)_{ij}+(H_-)_{ij}-\sqrt{((H_-)_{ii}-(H_+)_{ii})((H_-)_{jj}-(H_+)_{jj})}}2>1.88996929.
$$

All $72361$ ordered coefficients satisfy this bound. Polarization uses $-(L_--L_+)/2\preceq A^{-1}-(L_++L_-)/2\preceq(L_--L_+)/2$, then optimizes a scalar parameter; it does not square noncommuting matrices to infer order. Thus, for every $|\eta_i|\le\omega_i$, retaining every ordered quadratic cost gives

$$
(Z\eta)^{\top}A^{-1}(Z\eta)\le\sum_{i,j}(Z^{\top}A^{-1}Z)_{ij}\omega_i\omega_j=b^{\top}A^{-1}b.
$$

At $y_*$, $\mathcal F_{y_*}(e)=e^{\top}A^{-1}e$, with equality at $\eta=\pm\omega$. The preceding average gives the lower bound for every center, proving the exact minimax value $E_\infty$. Every other center has $\mathcal F_y(0)>0$, proving uniqueness. Since $\pm b\in\mathcal C\subseteq\mathcal B$, the same proof applies to the shared measurable-selection set. Complex centers offer no improvement: their imaginary part adds the nonnegative term $(\operatorname{Im}y)^{\top}A(\operatorname{Im}y)$.

The complete first-cutoff endpoint sandwiches are

| Quantity | Strict interval |
| --- | --- |
| $b^{\top}\mathsf J_{29}b$ | $(6.02188046,6.02188047)$ |
| $\mathcal F_{\mathsf J_{29}\widehat q}(-b)$ | $(6.52488182,6.52524250)$ |
| $\mathcal F_{\mathsf J_{29}\widehat q}(b)$ | $(5.14102764,5.14207808)$ |

All $72361$ first-cutoff kernel coefficients are nonnegative, with minimum $2$, so the first row also equals the complete absolute coefficient cost. The minimax argument above, rather than anchor energy alone, controls arbitrary centers.

**Evidence boundary.** Power-basis exact integration and direct rational solves agree with an independent reconstruction using cyclotomic recursion, binomial reciprocal expansion, Newton interpolation, shifted moments and fraction-free positive LDL solves on all $56$ component moments, $269$ power moments, $269$ positive masses and $72361$ first-cutoff kernel entries, with zero linear residuals. An independent $320$-bit Arb replay outwardly encloses every limiting kernel coefficient and energy bound; this interval stage is conditional on explicit inputs, checked separately by the independent large-input reconstruction. Negative lower bounds from a coarser polarization are inconclusive bounds, not negative kernel coefficients. [Derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7695).

**Order-sixty-three reciprocal: first-cutoff failure and eventual whole-box control.** Keep the same $S_{29},Q,Z,A_M,A$, replacing only the first-order $\Phi_{29}$ reciprocal by

$$
\begin{aligned}
h_{63}^-&=\tfrac1{29}\sum_{j=0}^{63}z^j,\quad h_{63}^+=h_{63}^-+z^{64},\quad H_{63}^{\pm}=H_{28,7}^{\pm}h_{63}^{\pm},\\
fh_{63}^-&=1-z^{64},\quad fh_{63}^+-1=(f-1)z^{64}\ge0.
\end{aligned}
$$

Retain cubic $\Phi_{20},\Phi_{21},\Phi_{22},\Phi_{26}$, order-sixty-three $P_{23}$, first-order $\Phi_{24}$, seventh-order $\Phi_{25}$, fifteenth-order $\Phi_{27}$, seventh-order $\Phi_{28}$, every earlier factor and the original quadrature enclosure. Rebuild $L_{63},U_{63},D_{63},m_{63},b_{63},\widehat q_{63},\omega_{63},\mathcal C_{63},\mathcal B_{63}$ by the formulas above, retaining the full Jacobian $4t^3$. The new $H_{63}^-,H_{63}^+$ degrees are $5009,5278$, the $D_{63},m_{63}$ degrees are $21127$, and component integrands have degree at most $22202$. Recompute all $56$ component moments, $269$ power moments and $269$ positive Bernstein masses; all $28$ midpoint coordinates change. No first-order moment values are reused.

Set $y_M^{63}=\mathsf J_M\widehat q_{63}$, $u=\widehat q_{63}+e$, and define complete squared error by

$$
\mathcal F_M^{63}(e)=(Ay_M^{63}-u)^{\top}A^{-1}(Ay_M^{63}-u).
$$

The pointwise enclosure still gives $q-\widehat q_{63}\in\mathcal C_{63}\subseteq\mathcal B_{63}$ and $\pm b_{63}\in\mathcal C_{63}$. Reuse the same-dimensional Gram sandwich at $N=4096$, recomputing the full mixed terms for the new midpoint and endpoints:

| Quantity | Strict interval |
| --- | --- |
| $b_{63}^{\top}\mathsf J_{29}b_{63}$ | $(0.94306267,0.94306268)$ |
| $\mathcal F_{29}^{63}(-b_{63})$ | $(1.01182258,1.01192870)$ |
| $\mathcal F_{29}^{63}(b_{63})$ | $(0.86148027,0.86174695)$ |

All $72361$ ordered first-cutoff kernel coefficients remain positive, with minimum $2$. The first row equals the complete absolute coefficient cost, but does not control the complete errors in the other rows: the negative synthetic endpoint still exceeds one at the first cutoff. Neither endpoint is identified with actual moment error.

**A complete budget for infinitely many cutoffs.** For this new box define $W_{63}(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{63,i}\omega_{63,j}$. At $\mathsf J_{512}$ all $72361$ ordered coefficients are also strictly positive, so

$$
e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_{512}e\le W_{63}(\mathsf J_{512})=b_{63}^{\top}\mathsf J_{512}b_{63}<\alpha:=\frac{1426927}{1562500}
\quad(M\ge512,\ e\in\mathcal B_{63}).
$$

Re-enumerate periodic prefixes for all $406$ residue pairs, retaining the finite Abel boundary term until the limit. This gives same-dimensional constants independent of the enclosure:

$$
\begin{aligned}
R_{\mathrm{glob}}&=\frac{22792793367916823}{188656254586800}<121,\quad U_\mu=\frac{90894191138057}{14582125958400}<\frac{156}{25},\\
0\preceq A-A_M&\preceq\frac\mu M+\frac{R_{\mathrm{glob}}}{M(M+1)}I
\preceq\left(\frac{U_\mu}M+\frac{R_{\mathrm{glob}}}{M(M+1)}\right)I.
\end{aligned}
$$

To control every later center at the new midpoint, set

$$
\begin{aligned}
B&=\sum_{k=2}^{29}\left(\frac{k-1}{k}\right)^2,\quad L_0=(A_{16384}+(B/16384)I)^{-1},\\
\mathcal D_0&=\mathsf J_{512}-L_0,\quad c=(\mathsf J_{512}+L_0)\widehat q_{63}/2,\quad
L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}\quad(M\ge512).
\end{aligned}
$$

The preceding scalar polarization proof applies to this new midpoint and gives

$$
\lVert y_M^{63}-c\rVert^2\le\tfrac14\lVert\mathcal D_0\rVert\widehat q_{63}^{\top}\mathcal D_0\widehat q_{63}.
$$

Outward interval inputs permit the following rational upper bounds, making the center norm budget checkable by two sign-justified squarings:

$$
\begin{aligned}
\lVert c\rVert^2&<C:=\frac{31739205361}{10000000000},\quad
\widehat q_{63}^{\top}\mathcal D_0\widehat q_{63}<\varepsilon:=\frac{3009933}{500000000},\\
\lVert\mathcal D_0\rVert&\le\max_k\sum_l|\mathcal D_{0,kl}|<R_0:=\frac{450935763}{500000},\quad\nu=\frac{14733}{5000},\\
s&=\nu^2-C-R_0\varepsilon/4>0,\quad s^2>CR_0\varepsilon,\quad
\lVert y_M^{63}\rVert<\sqrt C+\tfrac12\sqrt{R_0\varepsilon}<\nu.
\end{aligned}
$$

Only nonnegative scalars are squared; no order is inferred by squaring noncommuting matrices. Finally retain the complete error identity

$$
e^{\top}\mathsf J_Me+(y_M^{63})^{\top}(A-A_M)y_M^{63}-\mathcal F_M^{63}(e)
=(\widehat q_{63}+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_{63}+e)\ge0.
$$

For every integer $M\ge644$ and every $e\in\mathcal B_{63}$, this yields

$$
\mathcal F_M^{63}(e)<\alpha+\nu^2\left(\frac{156}{25M}+\frac{121}{M(M+1)}\right)
\le\frac{17305606146827}{17307500000000}<0.99989058<1.
$$

This scalar majorant decreases with the cutoff; actual-error monotonicity is unnecessary. The independently replayed coarser budget $2769043598051/2769200000000<0.99994353$ also holds at the same cutoff. Integers $30\le M\le643$ remain unclassified; $644$ is a sufficient-budget cutoff, not a minimal actual success cutoff. The same budget exceeding one at $643$ only makes this test inconclusive; it does not prove failure there.

**Why refinement can remove the old all-center obstruction.** The first-order and order-sixty-three groups share $Q=Z\beta$, and reciprocal nesting gives $L\le L_{63}\le U_{63}\le U$. Set $a=L_{63}-L\ge0$, $d=U-U_{63}\ge0$. Then

$$
\begin{aligned}
D-D_{63}&=(a+d)/2,\quad m_{63}-m=(a-d)/2,\quad|m_{63}-m|\le D-D_{63},\\
\delta_i&=\int_0^1 4t^3(m_{63}-m)\beta_i(t^4)\,dt,\quad|\delta_i|\le\omega_i-\omega_{63,i},\quad
\widehat q_{63}-\widehat q=Z\delta,\\
\widehat q_{63}+\mathcal B_{63}&\subseteq\widehat q+\mathcal B.
\end{aligned}
$$

For the final inclusion, take old-box coefficients $\delta+\eta$ for any new-box coefficients $\eta$. This inclusion of translated uncertainty sets explains how narrowing an enclosure can restore a sufficient cutoff; it does not compare complete errors at changing midpoints. The first-order minimax interval $(5.69524165,5.69541758)$ remains valid only for its original enclosure.

**Evidence boundary for order sixty-three.** Exact power-basis integration and direct rational solves agree exactly with a separate worker's reconstruction by cyclotomic recursion, binomial reciprocals, Newton interpolation, shifted moments and fraction-free positive LDL, without reading the producer's large inputs. All $56$ component moments, $269$ power moments, $269$ positive masses and $72361$ first-cutoff kernel entries match, with zero solve residuals. Independent bounded analytic review passed $4723$ exact assertions; a separate $320$-bit Arb conditional replay rebuilt native Grams, inverses, endpoints and every ordered tail kernel cost, retaining complete mixed terms. Its large-input conditions are checked separately by the independent reconstruction; exact scalar comparisons support the sharper norm and budget above. These are manual mathematical certificates, not Lean/kernel verification. [Order-sixty-three derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7726).

**Order-one-hundred-twenty-seven reciprocal: a whole-box guarantee at every invertible cutoff.** Refine the same factor again, keeping $S_{29},Q,Z,A_M,A$ and all inherited reciprocals and quadrature enclosures fixed:

$$
\begin{aligned}
h_{127}^-&=\tfrac1{29}\sum_{j=0}^{127}z^j,\quad h_{127}^+=h_{127}^-+z^{128},\quad H_{127}^{\pm}=H_{28,7}^{\pm}h_{127}^{\pm},\\
fh_{127}^-&=1-z^{128},\quad fh_{127}^+-1=(f-1)z^{128}\ge0,\\
a&=h_{127}^--h_{63}^-=\tfrac1{29}\sum_{j=64}^{127}z^j\ge0,\quad h_{63}^+-h_{127}^+=(f-1)a\ge0.
\end{aligned}
$$

Rebuild $L_{127},U_{127},D_{127},m_{127},b_{127},\widehat q_{127},\omega_{127},\mathcal C_{127},\mathcal B_{127}$ from this section's integral definitions, retaining $4t^3$; set $y_M^{127}=\mathsf J_M\widehat q_{127}$ and define the complete error $\mathcal F_M^{127}$ at this midpoint. The new reciprocal products have degrees $6801,7070$, the half-width and midpoint degree $28295$, and component integrands degree at most $29370$. All $56$ component moments, $269$ power moments and $269$ positive Bernstein masses are recomputed; all $28$ midpoint coordinates change. The pointwise enclosure gives $q-\widehat q_{127}\in\mathcal C_{127}\subseteq\mathcal B_{127}$; the preceding translated-box proof applies to this nesting, giving $\widehat q_{127}+\mathcal B_{127}\subseteq\widehat q_{63}+\mathcal B_{63}$. This does not transfer error conclusions at old centers.

The first-cutoff anchor energy and complete endpoints satisfy

| Quantity | Strict interval |
| --- | --- |
| $b_{127}^{\top}\mathsf J_{29}b_{127}$ | $(0.93097995,0.93097996)$ |
| $\mathcal F_{29}^{127}(-b_{127})$ | $(0.9991270556,0.9992311314)$ |
| $\mathcal F_{29}^{127}(b_{127})$ | $(0.8499605963,0.8502224997)$ |

The endpoint sandwiches use the positive definite phase bounds at $N=4096$ and retain the complete mixed term. Two subunit endpoints do not prove whole-box control; we bound every box error separately below.

For the new masses define $W_{127}(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{127,i}\omega_{127,j}$. Set $N=8192$ and $d_M=y_M^{127}-y_N^{127}$. The preceding fixed-reference expansion gives

$$
\begin{aligned}
\mathcal F_M^{127}(e)&\le C_M:=W_{127}(\mathsf J_N)+2\sum_i\omega_{127,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^{127})^{\top}\mu y_M^{127}}N+\frac{R_N\lVert y_M^{127}\rVert^2}{N(N+1)}
\quad(29\le M\le1023,\ e\in\mathcal B_{127}).
\end{aligned}
$$

The phase row-sum constant $R_N$ comes from periodic Abel summation with its boundary term retained. All $995$ complete five-term budgets are outwardly enclosed; the unique largest sufficient budget occurs at $M=29$, in $(0.9992018921,0.9992018922)$. Every ordered absolute kernel cost and linear mixed cost is retained. This does not identify a largest actual error or assert that an endpoint maximizes the complete quadratic.

For the infinite tail, reset $\mathcal D_0=\mathsf J_{1024}-L_0$ and $c=(\mathsf J_{1024}+L_0)\widehat q_{127}/2$, where $L_0=(A_{16384}+(B/16384)I)^{-1}$. The same scalar polarization argument and row-sum bound give

$$
\begin{aligned}
\lVert y_M^{127}\rVert&\le\sqrt{c^{\top}c}+\tfrac12\sqrt{\lVert\mathcal D_0\rVert\widehat q_{127}^{\top}\mathcal D_0\widehat q_{127}}<\nu_{127}:=\frac{34931}{12500},\\
e^{\top}\mathsf J_Me&\le W_{127}(\mathsf J_{1024})<\alpha_{127}:=\frac{90090813}{100000000}
\quad(M\ge1024,\ e\in\mathcal B_{127}).
\end{aligned}
$$

All $72361$ ordered kernel coefficients are separately certified positive at $\mathsf J_{29},\mathsf J_{8192},\mathsf J_{1024}$ before identifying the corresponding absolute cost with $b_{127}^{\top}Jb_{127}$. Retaining the complete error identity and the same-dimensional periodic constants gives the decreasing scalar majorant for every integer $M\ge1024$ and every $e\in\mathcal B_{127}$:

$$
\mathcal F_M^{127}(e)<\alpha_{127}+\nu_{127}^2\left(\frac{156}{25M}+\frac{121}{M(M+1)}\right)
\le\frac{155700812237437}{164000000000000}<0.94939520.
$$

This controls the entire infinite tail, rather than sampling finitely many cutoffs. Combining it with the finite budgets gives

$$
\mathcal F_M^{127}(e)<0.99920190<1\qquad(M\ge29,\ M\in\mathbb Z,\ e\in\mathcal B_{127}).
$$

Membership of the actual moment error gives the same direction guarantee. The new enclosure and midpoint remove their own first-cutoff obstruction; the order-sixty-three failure at the first cutoff and unclassified interval $30\le M\le643$ retain their original midpoint.

**Evidence boundary for order one hundred twenty-seven.** Exact power-basis integration and direct rational solves agree with a separate worker's cyclotomic recursion, binomial reciprocals, shifted moments, Newton reconstruction and fraction-free positive LDL solves, without reading the producer's large inputs. All $56$ component moments, $269$ power moments, $269$ positive masses and $72361$ first-cutoff kernel entries match, with zero solve residuals. An independent $320$-bit Arb conditional replay freshly inverts all $995$ native Grams and encloses each five-term budget, both complete endpoints and the infinite tail; the independent reconstruction separately checks its large-input conditions. Finite-budget review passed $6971$ interval/term comparisons and analytic review passed $4723$ exact assertions; strict decimal bounds are compared with outward dyadic endpoints. These are manual mathematical certificates, not Lean/kernel verification. [Order-one-hundred-twenty-seven derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7772).

Neither the first-order obstruction nor either refined group treats synthetic endpoints as lower bounds on actual error. Earlier groups retain their own midpoints and conclusions. The argument does not use the separate frozen RH theorem, refute the Nyman route or establish growing-dimensional density, an independent RH proof, zero simplicity or Hecke/Dedekind/Artin GRH.

## Thirty functions: a signed reciprocal and an all-center obstruction {#sec-appm-nyman-k30-minimax-obstruction}

The order-one-hundred-twenty-seven enclosure with twenty-nine functions controls every invertible cutoff, but this does not guarantee success after adding a direction. Keep all its inherited factors, put $S_{30}=S_{29}\Phi_{30}$, and redefine $Q_k=R_kS_{30}/P_k$ and the native Grams for $2\le k\le30$. The new enclosure remains positive, yet is too wide for any center to keep the entire error set below one in squared direction error. This is a **manual derivation, not formalized in Lean**; it constrains this enclosure without giving a lower bound on actual moment error.

**First handle the possibly negative expansion variable.** For $0\le x\le1$,

$$
\begin{aligned}
f&=\Phi_{30}=1+x-x^3-x^4-x^5+x^7+x^8,\quad z=1-f,\\
(\text{degree-eight Bernstein coefficients of }f)&=(1,9/8,5/4,19/14,99/70,19/14,15/14,1/2,1).
\end{aligned}
$$

The Bernstein basis is nonnegative and sums to one, so $1/2\le f\le99/70$ and $-29/70\le z\le1/2$. We cannot assume $z\ge0$: for example, $z(1/2)=-75/256$. Set

$$
\begin{aligned}
h^-&=1+z=2-f\ge41/70>0,\quad h^+=h^-+2z^2,\\
fh^-&=1-z^2,\quad fh^+-1=(2f-1)z^2\ge0,\quad h^-\le1/f\le h^+.
\end{aligned}
$$

Multiply $H_{127}^{\pm}$ by these new factors to obtain $H_{30}^{\pm}=H_{127}^{\pm}h^{\pm}$. Retain cubic $\Phi_{20},\Phi_{21},\Phi_{22},\Phi_{26}$, order-sixty-three $P_{23}$, first-order $\Phi_{24}$, seventh-order $\Phi_{25}$, fifteenth-order $\Phi_{27}$, seventh-order $\Phi_{28}$, order-one-hundred-twenty-seven $\Phi_{29}$, every earlier factor and the original quadrature enclosure. Use the twenty-nine-function integral formulas with the new $H_{30}^{\pm},Q$ to rebuild $L,U,D=(U-L)/2,m=(U+L)/2,b,\widehat q$, retaining the Jacobian $4t^3$. The degrees of $S_{30},Q_k$ are $277,276$; the reciprocal products have degrees $6809,7086$, $D,m$ have degree $28359$, and component integrands degree at most $29466$. Recompute all $58$ component moments; all $28$ inherited midpoint coordinates change.

Put $\beta_i(x)=\binom{276}{i}x^i(1-x)^{276-i}$ and $Q=Z\beta$. Recompute all $277$ power moments and positive masses, and define

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le276),\quad b=Z\omega,\\
\mathcal B&=\{Z\eta:|\eta_i|\le\omega_i\},\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\rho(t)\,dt:\rho\text{ measurable},\ |\rho|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

Continuity, $D\ge0$ and $D(0)>0$ make every mass strictly positive. Divide the actual scalar discrepancy by $D$ where $D>0$, setting the ratio to zero where $D=0$. This gives $q-\widehat q\in\mathcal C\subseteq\mathcal B$; constant choices $\rho=\pm1$ give $\pm b\in\mathcal C$.

**Complete errors and the optimal center.** The native Gram matrices now have dimension $29$ and remain separate from the twenty-nine-function group. Set

$$
v_j=((j\bmod k)/k)_{k=2}^{30},\quad
A_M=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},\quad A=\lim_M A_M,\quad\mathsf J_M=A_M^{-1}.
$$

The preceding row-difference and cofactor-sign argument gives determinant $1/30$ for the first $29$ rows, so $A_M\succ0$ exactly at positive integer cutoffs $M\ge30$. Retain the affine normalization $\sum_kc_k/k=1$, not unit Hilbert norm. For arbitrary $y\in\mathbb R^{29}$ and $u=\widehat q+e$, keep the complete error

$$
\begin{aligned}
\mathcal F_y(e)&=(Ay-u)^{\top}A^{-1}(Ay-u)
=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
&=\mathcal F_y(0)+E_\infty,\quad E_\infty=b^{\top}A^{-1}b.
\end{aligned}
$$

Averaging the two endpoints cancels their mixed terms exactly; no mixed term is dropped from either endpoint. Thus $E_\infty>1$ already excludes a uniform subunit guarantee at every center. The positive-kernel calculation below also determines the exact optimum.

Enumerate all $435$ native residue pairs, with periods at most $870$. The preceding periodic Abel proof, retaining its finite boundary term, freshly gives

$$
\begin{aligned}
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},\quad
N=4096,\quad R=\frac{1065242884573831}{11097426740400},\\
A_\pm&=A_N+\mu/N\pm\frac{R}{N(N+1)}I,\quad A_-\preceq A\preceq A_+,\\
L_+&=A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}=L_-.
\end{aligned}
$$

Both endpoints have $29$ outward-certified positive LDL pivots. Put $H_\pm=Z^{\top}L_\pm Z$. The same centered scalar polarization used for twenty-nine functions gives

$$
(Z^{\top}A^{-1}Z)_{ij}\ge
\frac{(H_+)_{ij}+(H_-)_{ij}-\sqrt{((H_-)_{ii}-(H_+)_{ii})((H_-)_{jj}-(H_+)_{jj})}}2>1.89132674.
$$

Every one of the $76729$ ordered coefficients satisfies this lower bound; no order is inferred by squaring noncommuting matrices. Since the kernel coefficients are positive, for every $|\eta_i|\le\omega_i$,

$$
(Z\eta)^{\top}A^{-1}(Z\eta)
\le\sum_{i,j}(Z^{\top}A^{-1}Z)_{ij}\omega_i\omega_j
=E_\infty,
$$

with equality at $\eta=\pm\omega$. At $y_*=A^{-1}\widehat q$, we have $\mathcal F_{y_*}(e)=e^{\top}A^{-1}e$. Combining this with the endpoint-average identity gives

$$
\min_{y\in\mathbb R^{29}}\max_{e\in\mathcal B}\mathcal F_y(e)
=\min_{y\in\mathbb R^{29}}\sup_{e\in\mathcal C}\mathcal F_y(e)
=E_\infty,\qquad1.02769956<E_\infty<1.02774986.
$$

Every other center has $\mathcal F_y(0)>0$, so $y_*$ is unique. This all-center obstruction includes every cutoff center $\mathsf J_M\widehat q$ at integer $M\ge30$, without scanning cutoffs; it still does not show that actual moment error exceeds one.

**Complete first-cutoff endpoints.** Set $y=\mathsf J_{30}\widehat q$ and $u=\widehat q\pm b$. The same sandwich gives

$$
y^{\top}A_-y-2y^{\top}u+u^{\top}L_+u
\le\mathcal F_y(\pm b)
\le y^{\top}A_+y-2y^{\top}u+u^{\top}L_-u.
$$

| Quantity | Strict interval |
| --- | --- |
| $b^{\top}\mathsf J_{30}b$ | $(1.06001982,1.06001983)$ |
| $\mathcal F_{\mathsf J_{30}\widehat q}(-b)$ | $(1.13673631,1.13688555)$ |
| $\mathcal F_{\mathsf J_{30}\widehat q}(b)$ | $(0.98103612,0.98137905)$ |

All $76729$ first-cutoff kernel coefficients are positive, with exact minimum $2$; the first row also equals the complete absolute coefficient cost. The other rows retain the full mixed terms and cannot be replaced by the first.

**Refinement direction and evidence boundary.** For odd $r$, put $h_r^-=\sum_{j=0}^rz^j>0$ and $h_r^+=h_r^-+2z^{r+1}$. Since $r+1$ is even and $|z|\le1/2$, these still enclose $1/f$. For $s=2r+1$, we have $a=h_s^--h_r^-=z^{r+1}h_r^-\ge0$ and $h_r^+-h_s^+=(2f-1)a\ge0$. Thus odd-order enclosures nest even for signed $z$; this certifies neither numerical success at cubic or higher order nor complete-error conclusions at changed midpoints.

Exact power-basis integration and direct rational solves agree with independent cyclotomic recursion, binomial reciprocals, Newton reconstruction, shifted moments and fraction-free positive LDL solves on all $58$ component moments, $277$ power moments, $277$ positive masses and $76729$ first-cutoff kernel coefficients, with zero solve residuals. Independent $320$-bit interval replay certifies every limiting kernel coefficient and complete endpoint and energy sandwich; analytic replay passed $5065$ exact assertions. Strict decimal bounds are compared with original outward dyadic endpoints. These are manual mathematical certificates, not Lean/kernel verification. [Derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7836).

**Cubic reciprocal: first-cutoff failure, whole-box control from the next cutoff.** The obstruction above belongs to the first-order enclosure. Refine only $\Phi_{30}$, keeping $S_{30},Q,Z,A_M,A$, order-one-hundred-twenty-seven $\Phi_{29}$ and every inherited factor and quadrature enclosure fixed. Put

$$
\begin{aligned}
h_3^-&=1+z+z^2+z^3=(1+z)(1+z^2)>0,\\
h_3^+&=h_3^-+2z^4,\\
fh_3^-&=1-z^4,\\
fh_3^+-1&=(2f-1)z^4\ge0.
\end{aligned}
$$

Thus $h_3^-\le1/f\le h_3^+$. With $a=z^2(1+z)\ge0$, we have $h_3^--h^-=a$ and $h^+-h_3^+=(2f-1)a\ge0$; nesting survives the signed expansion variable. Set $H_{30,3}^{\pm}=H_{127}^{\pm}h_3^{\pm}$ and rebuild $L_3,U_3,D_3,m_3,b_3,\widehat q_3,\omega_3,\mathcal C_3,\mathcal B_3$ from this section's integral formulas, retaining $4t^3$. The reciprocal products have degrees $6825,7102$, $D_3,m_3$ have degree $28423$, and component integrands degree at most $29530$. All $58$ component moments, $277$ power moments and $277$ strictly positive masses are recomputed; all $29$ midpoint coordinates change. We still have $b_3=Z\omega_3$ and $q-\widehat q_3\in\mathcal C_3\subseteq\mathcal B_3$. The preceding translated-box argument gives $\widehat q_3+\mathcal B_3\subseteq\widehat q+\mathcal B$, without transferring complete-error conclusions at old centers.

Set $y_M^3=\mathsf J_M\widehat q_3$ and define $\mathcal F_M^3(e)=\mathcal F_{y_M^3}(e)$, also replacing the midpoint in the complete-error formula by $\widehat q_3$. At the first cutoff,

| Quantity | Strict interval |
| --- | --- |
| $b_3^{\top}\mathsf J_{30}b_3$ | $(0.93937824,0.93937825)$ |
| $\mathcal F_{30}^3(-b_3)$ | $(1.00989323,1.00998419)$ |
| $\mathcal F_{30}^3(b_3)$ | $(0.86643080,0.86672754)$ |

The first row is below one, while the complete negative-endpoint error remains above one. The endpoint lower bound comes from the complete Gram/inverse sandwich at $N=4096$; the whole-box budget at $M=30$ below sharpens its upper bound. The admissible synthetic error $-b_3\in\mathcal C_3$ is not a lower bound on actual moment error.

**Finite budgets retaining mixed terms.** For the new masses define

$$
W_3(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{3,i}\omega_{3,j}.
$$

Take $N=8192$ and $d_M=y_M^3-y_N^3$. Expand the complete error using $A^{-1}\preceq\mathsf J_N$ and $A_Ny_N^3=\widehat q_3$, then apply the periodic Abel bound with its boundary term retained. For every $e\in\mathcal B_3$,

$$
\begin{aligned}
\mathcal F_M^3(e)&\le C_M^3:=W_3(\mathsf J_N)
+2\sum_i\omega_{3,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^3)^{\top}\mu y_M^3}{N}
+\frac{R_N\lVert y_M^3\rVert^2}{N(N+1)},\\
R_N&=\frac{445122449131907}{4287642149700}.
\end{aligned}
$$

Here $\mu$ remains this section's native mean matrix for $k=2,\ldots,30$, and $R_N$ depends on the same dimension and phase; no lower-dimensional constants are imported. All $76729$ ordered absolute kernel costs and linear mixed costs are retained. Enclose all $994$ five-term budgets for $30\le M\le1023$: $C_{30}^3\in(1.0099841867,1.0099841868)$; among the remaining $993$, the unique largest budget occurs at $M=31$, with

$$
0.9959017868<C_{31}^3<0.9959017869<0.99590179.
$$

A budget above one is not itself a failure proof; the independent endpoint lower bound above supplies that proof at the first cutoff. The finite scan also makes no monotonicity claim for actual errors.

**The infinite tail.** Take $N_0=16384$, $B_0=\sum_{k=2}^{30}((k-1)/k)^2$, and put

$$
\begin{aligned}
L_0&=(A_{N_0}+(B_0/N_0)I)^{-1},\\
\mathcal D_0&=\mathsf J_{1024}-L_0,\\
y_c&=(\mathsf J_{1024}-\mathcal D_0/2)\widehat q_3.
\end{aligned}
$$

For every $M\ge1024$, $L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{1024}$. Let $R_0$ be the maximum absolute row sum of $\mathcal D_0$. Centered scalar polarization gives

$$
\lVert y_M^3\rVert\le\lVert y_c\rVert+\tfrac12\sqrt{R_0\widehat q_3^{\top}\mathcal D_0\widehat q_3}<\nu_3:=2.853941769.
$$

Put $T=\mathcal D_0/2-(\mathsf J_{1024}-\mathsf J_M)$, so $y_M^3=y_c+T\widehat q_3$. Bound $T\widehat q_3$ from $-\mathcal D_0/2\preceq T\preceq\mathcal D_0/2$, without directly squaring noncommuting matrices to infer order. Substitute $A_My_M^3=\widehat q_3$ into the complete error and cancel the mixed terms algebraically before using $A^{-1}\preceq\mathsf J_M$. Then

$$
\begin{aligned}
\mathcal F_M^3(e)&\le e^{\top}\mathsf J_Me+(y_M^3)^{\top}(A-A_M)y_M^3\\
&<\alpha_3+\nu_3^2\left(\frac{U_\mu}{M}+\frac{R_*}{M(M+1)}\right),\\
W_3(\mathsf J_{1024})&<\alpha_3:=0.9105416451,\\
U_\mu&=\frac{47138310711529}{7228208988000},\\
R_*&=\frac{452098476967}{3373806060}.
\end{aligned}
$$

Complete periodic enumeration of the $435$ native residue pairs, with maximum period $870$, gives $U_\mu,R_*$. The scalar majorant decreases and is already strictly below $0.96345359$ at $M=1024$, controlling the entire infinite tail. Combining it with the finite budgets gives

$$
\mathcal F_M^3(e)<0.99590179<1
\qquad(M\in\mathbb Z,\ M\ge31,\ e\in\mathcal B_3).
$$

Thus this cutoff-center family has a whole-box obstruction at $M=30$ and a whole-box subunit guarantee at every $M\ge31$, with no intervening unclassified cutoff. Membership of the actual moment error gives the same upper bound. The first-order all-center obstruction retains its original midpoint and enclosure. The cubic group's limiting kernel is positive entrywise, so the endpoint-average and minimax argument gives

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_3}\mathcal F_y^3(e)
&=\min_y\sup_{e\in\mathcal C_3}\mathcal F_y^3(e)
=b_3^{\top}A^{-1}b_3,\\
0.90999993&<b_3^{\top}A^{-1}b_3<0.91004372,
\end{aligned}
$$

where $\mathcal F_y^3$ uses the new midpoint and the unique optimal center is $A^{-1}\widehat q_3$. A limiting optimum below one does not guarantee first-cutoff success.

**Evidence boundary for the cubic group.** Exact power-basis integration and direct rational solves agree with independent cyclotomic recursion, binomial reciprocals, shifted moments, Newton reconstruction and fraction-free positive LDL solves on all $58$ component moments, $277$ power moments, $277$ positive masses and $76729$ first-cutoff kernel coefficients, with zero residuals. Independent $320$-bit conditional interval replay freshly builds native Grams and inverses at all $994$ cutoffs, enclosing complete five-term budgets, endpoints, the limiting kernel and the infinite tail; independent exact reconstruction separately checks its large-input conditions. Every limiting kernel coefficient is strictly above $1.89132674$; the first-cutoff kernel has exact minimum $2$. Strict decimal bounds are compared with outward dyadic endpoints. These remain manual mathematical certificates, not Lean/kernel verification. [Cubic derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7877).

**Seventh-order reciprocal: a narrower box still does not repair the first cutoff.** The cubic enclosure controls the whole box from the next cutoff onward but fails at the first. Raising only the reciprocal order for $\Phi_{30}$ to seven, retaining order-one-hundred-twenty-seven $\Phi_{29}$, every inherited factor, the quadrature enclosure and the native matrices, gives the same cutoff classification with a smaller whole-box upper bound. This remains a **manual derivation, not formalized in Lean**. Keep the signed variable $z=1-f\in[-29/70,1/2]$ and put

$$
\begin{aligned}
h_7^-&=\sum_{j=0}^7z^j=(1+z)(1+z^2)(1+z^4)>0,\\
h_7^+&=h_7^-+2z^8,\\
fh_7^-&=1-z^8,\\
fh_7^+-1&=(2f-1)z^8\ge0,\\
h_7^--h_3^-&=a:=z^4h_3^-\ge0,\\
h_3^+-h_7^+&=(2f-1)a\ge0.
\end{aligned}
$$

These identities prove $h_7^-\le1/f\le h_7^+$ and nesting inside the cubic enclosure without requiring $z\ge0$. Set $H_{30,7}^{\pm}=H_{127}^{\pm}h_7^{\pm}$ and recompute $L_7,U_7,D_7,m_7,b_7,\widehat q_7,\omega_7,\mathcal C_7,\mathcal B_7$ using the same integral formulas and full Jacobian $4t^3$. The reciprocal products have degrees $6857,7134$, $D_7,m_7$ have degree $28551$, and component integrands degree at most $29658$. Recompute all $58$ component moments, $277$ power moments and $277$ positive Bernstein masses; all $29$ midpoint coordinates change. We still have $b_7=Z\omega_7$, $q-\widehat q_7\in\mathcal C_7\subseteq\mathcal B_7$ and $\pm b_7\in\mathcal C_7$. The translated inclusion is $\widehat q_7+\mathcal B_7\subseteq\widehat q_3+\mathcal B_3$; it does not compare actual errors at the two midpoints.

Put $y_M^7=\mathsf J_M\widehat q_7$ and define $\mathcal F_M^7$ with the new midpoint. The Hilbert-space target remains $\rho_1(u)=\{1/u\}$: if $w_e^7=T(e_1-Z_0A^{-1}(\widehat q_7+e))$, then

$$
\begin{aligned}
\mathcal F_M^7(e)&=\lVert T(e_1-Z_0y_M^7)-w_e^7\rVert_2^2,\\
q&=(TZ_0)^*\rho_1=\int_0^1 Q(x)K(x)/S_{30}(x)\,dx.
\end{aligned}
$$

Only at $e=q-\widehat q_7$ is $w_e^7$ the actual affine minimum-norm direction. A general finite-synthesis Gram projection formula applies to this target; the unconstrained Nyman finite-shell problem targeting the unit-interval indicator cannot directly replace it. The complete first-cutoff calculation gives

| Quantity | Strict interval |
| --- | --- |
| $b_7^{\top}\mathsf J_{30}b_7$ | $(0.93049321,0.93049322)$ |
| $\mathcal F_{30}^7(-b_7)$ | $(1.00056503,1.00065502)$ |
| $\mathcal F_{30}^7(b_7)$ | $(0.85793540,0.85822862)$ |

The negative-endpoint lower bound comes from the complete Gram/inverse sandwich at $N=4096$, with $29$ positive LDL pivots at each end; the complete first-cutoff budget sharpens the upper bound. All $76729$ first-cutoff kernel coefficients are positive, with exact minimum still $2$, yet subunit anchor energy has not removed the synthetic endpoint obstruction. Neither endpoint is identified with actual moment error.

**The same complete budget, with every term recomputed.** Substitute $y_M^7,\omega_7$ into the cubic group's five-term formula, calling the result $C_M^7$ and the absolute kernel cost $W_7$. Keep $N=8192$ and the native $\mu,R_N$, retaining all $76729$ ordered kernel costs, linear mixed terms, Gram displacement and both periodic tail terms. Re-enclosing all $994$ budgets for $30\le M\le1023$ gives

$$
\begin{aligned}
1.0006550182&<C_{30}^7<1.0006550183<1.00065502,\\
0.9866752537&<C_{31}^7<0.9866752538<0.98667526,\\
C_M^7&<C_{31}^7\quad(32\le M\le1023),\\
W_7(\mathsf J_{8192})&<0.9013998763.
\end{aligned}
$$

Thus all $993$ subsequent finite cutoffs share a subunit upper bound; the maximum sufficient budget does not locate an actual-error extremum. First-cutoff failure rests on the strict endpoint lower bound, not on a budget exceeding one.

**The centered inverse interval still covers the entire infinite tail.** Keep $L_0,\mathcal D_0,R_0,N_0=16384$ and recompute $y_{c,7}=(\mathsf J_{1024}-\mathcal D_0/2)\widehat q_7$ with the new midpoint. The same scalar polarization argument gives

$$
\begin{aligned}
\lVert y_M^7\rVert&\le\lVert y_{c,7}\rVert+\tfrac12\sqrt{R_0\widehat q_7^{\top}\mathcal D_0\widehat q_7}<\nu_7:=2.837272066,\\
W_7(\mathsf J_{1024})&<\alpha_7:=0.9018521667,\\
\mathcal F_M^7(e)&<\alpha_7+\nu_7^2\left(\frac{U_\mu}{M}+\frac{R_*}{M(M+1)}\right)<0.95414781
\quad(M\ge1024,\ e\in\mathcal B_7).
\end{aligned}
$$

Here $U_\mu,R_*$ are the fully enumerated native constants of the same dimension in the cubic group. Only scalar reciprocal factors decrease; no complete-error monotonicity or square-order inference for noncommuting matrices is used. Combining the finite budgets gives the exact cutoff classification

$$
\begin{aligned}
1.00056503&<\mathcal F_{30}^7(-b_7)<1.00065502,\\
\mathcal F_M^7(e)&<0.98667526<1
\quad(M\in\mathbb Z,\ M\ge31,\ e\in\mathcal B_7).
\end{aligned}
$$

There is no intervening unclassified cutoff. Actual-error membership transfers the second line to the actual direction; the first line supplies no actual-error lower bound. Every limiting kernel coefficient remains above $1.89132674$, so the same endpoint-average argument also gives

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_7}\mathcal F_y^7(e)
&=\min_y\sup_{e\in\mathcal C_7}\mathcal F_y^7(e)=b_7^{\top}A^{-1}b_7,\\
0.90131383&<b_7^{\top}A^{-1}b_7<0.90135712.
\end{aligned}
$$

The unique optimal center is $A^{-1}\widehat q_7$. This refined box's subunit limiting radius still does not repair the cutoff center at $M=30$ or alter the old box's all-center obstruction.

**Evidence boundary for the seventh-order group.** Independent exact reconstruction completed before reading this group's producer inputs, then matched all $58$ component moments, $277$ power moments, $277$ positive masses and $76729$ first-cutoff kernel coefficients. Independent $320$-bit interval replay used its own reconstructed moments and freshly inverted every native finite Gram at all $994$ cutoffs; all budgets and $4970$ individual term intervals overlap the original calculations. Separate replay checked complete endpoints, every limiting kernel sign and the infinite tail; the signed-reciprocal, native-rank and periodic-phase audit passed $5255$ exact assertions. Strict decimal bounds are compared with outward dyadic endpoints. These support manual mathematical arguments and remain distinct from Lean/kernel verification. [Seventh-order derivation and evidence scope](https://github.com/the-omega-institute/trureturing-books/issues/7990).

**Refining an inherited factor: cubic $\Phi_{24}$ also controls the first cutoff.** The first-cutoff obstruction does not require another increase in the order for the new factor $\Phi_{30}$. Retain its seventh-order reciprocal, order-127 $\Phi_{29}$, seventh-order $\Phi_{28}$, fifteenth-order $\Phi_{27}$, cubic $\Phi_{20},\Phi_{21},\Phi_{22},\Phi_{26}$, order-63 $\Phi_{23}$, seventh-order $\Phi_{25}$, every other inherited factor and both original quadrature factors. Raising only the $\Phi_{24}$ reciprocal from first to third order already gives complete squared error below one throughout the new box at every invertible cutoff. This remains a **manual derivation, not formalized in Lean**.

For $0\le x\le1$, put

$$
\begin{aligned}
f_{24}&=1-x^4+x^8=\tfrac34+(x^4-\tfrac12)^2,\quad z_{24}=1-f_{24}=x^4(1-x^4)\in[0,1/4],\\
h_{24,1}^-&=1+z_{24},\quad h_{24,1}^+=h_{24,1}^-+\tfrac43z_{24}^2,\\
h_{24,3}^-&=1+z_{24}+z_{24}^2+z_{24}^3,\quad h_{24,3}^+=h_{24,3}^-+\tfrac43z_{24}^4,\\
f_{24}h_{24,3}^-&=1-z_{24}^4,\quad f_{24}h_{24,3}^+-1=\tfrac13z_{24}^4(1-4z_{24})\ge0.
\end{aligned}
$$

Thus $0<h_{24,3}^-\le1/f_{24}\le h_{24,3}^+$. With $a=z_{24}^2(1+z_{24})\ge0$, we have $h_{24,3}^--h_{24,1}^-=a$ and $h_{24,1}^+-h_{24,3}^+=(1-4z_{24})a/3\ge0$. The new factor width equals $z_{24}^2\le1/16$ times the old width; this factor-sixteen improvement concerns that factor alone and does not scale the complete error.

Write $\widetilde H^{\pm}$ for the result of replacing that single factor in the polynomial product $H_{30,7}^{\pm}$, without introducing a new rational quotient. Rebuild $\widetilde L,\widetilde U,\widetilde D,\widetilde m,\widetilde b,\widetilde q,\widetilde\omega,\widetilde{\mathcal C},\widetilde{\mathcal B}$ using this section's complete integral formulas, where $\widetilde q$ is the new midpoint and the Jacobian remains $4t^3$. The reciprocal product degrees are $6873,7150$; $\widetilde D,\widetilde m$ have degree $28615$, and component integrands have degree at most $29722$. Recompute all $58$ component moments, $277$ power moments and $277$ strictly positive masses; all $29$ midpoint coordinates change. We still have

$$
\widetilde b=Z\widetilde\omega,\qquad
q-\widetilde q\in\widetilde{\mathcal C}\subseteq\widetilde{\mathcal B},\qquad
\pm\widetilde b\in\widetilde{\mathcal C}.
$$

Nonnegative products give $\widetilde L\ge L_7$ and $\widetilde U\le U_7$; the same translated-box argument gives $\widetilde q+\widetilde{\mathcal B}\subseteq\widehat q_7+\mathcal B_7$. This does not directly transfer the old cutoff-center error bounds, because the center changes too.

Let $\widetilde y_M=\mathsf J_M\widetilde q$ and use the new midpoint to define the complete squared direction error

$$
\widetilde{\mathcal F}_M(e)
=\widetilde y_M^{\top}A\widetilde y_M
-2\widetilde y_M^{\top}(\widetilde q+e)
+(\widetilde q+e)^{\top}A^{-1}(\widetilde q+e).
$$

It still compares two affine directions in the same real $L^2(0,\infty)$; only $e=q-\widetilde q$ gives the actual minimizing direction. The native $S_{30},Q,Z,A_M,A$ are unchanged, so invertibility still holds exactly at integer $M\ge30$. All $76729$ first-cutoff kernel coefficients are positive, with exact minimum $2$, and

$$
0.92604050<\widetilde b^{\top}\mathsf J_{30}\widetilde b<0.92604051.
$$

This anchor energy alone does not prove an upper bound on the complete direction error.

**Complete finite budgets and the infinite tail.** Define $\widetilde W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\widetilde\omega_i\widetilde\omega_j$. Set $N=8192$ and $\widetilde d_M=\widetilde y_M-\widetilde y_N$, and recompute the same five-term sufficient budget

$$
\begin{aligned}
\widetilde{\mathcal F}_M(e)&\le\widetilde C_M:=\widetilde W(\mathsf J_N)
+2\sum_i\widetilde\omega_i|(Z^{\top}\widetilde d_M)_i|
+\widetilde d_M^{\top}A_N\widetilde d_M\\
&\quad+\frac{\widetilde y_M^{\top}\mu\widetilde y_M}{N}
+\frac{R_N\lVert\widetilde y_M\rVert^2}{N(N+1)}
\qquad(e\in\widetilde{\mathcal B}).
\end{aligned}
$$

The native dimension and phase are unchanged, and fresh enumeration recovers the same $R_{8192},U_\mu,R_*$ above. Retain all $76729$ ordered absolute kernel costs, linear mixed terms, Gram displacement and both tail terms. All $994$ finite budgets cover $30\le M\le1023$; the largest occurs at $M=30$, and

$$
\begin{aligned}
0.9962257898&<\widetilde C_{30}<0.9962257899,\\
0.9822486272&<\widetilde C_{31}<0.9822486273,\\
\widetilde W(\mathsf J_{8192})&<0.89720445.
\end{aligned}
$$

This locates the maximum sufficient budget alone, without locating an extremum of actual error. For every $M\ge1024$, retain the same $L_0,\mathcal D_0,R_0$ and set $\widetilde y_c=(\mathsf J_{1024}-\mathcal D_0/2)\widetilde q$. Scalar polarization and algebraic cancellation in the complete error give

$$
\begin{aligned}
\lVert\widetilde y_M\rVert
&\le\lVert\widetilde y_c\rVert+\tfrac12\sqrt{R_0\widetilde q^{\top}\mathcal D_0\widetilde q}
<\widetilde\nu:=2.83403000,\\
\widetilde W(\mathsf J_{1024})&<\widetilde\alpha:=0.89765213,\\
\widetilde{\mathcal F}_M(e)&\le e^{\top}\mathsf J_Me
+\widetilde y_M^{\top}(A-A_M)\widetilde y_M\\
&<\widetilde\alpha+\widetilde\nu^2\left(\frac{U_\mu}{M}+\frac{R_*}{M(M+1)}\right)
<0.94982832\quad(e\in\widetilde{\mathcal B}).
\end{aligned}
$$

Only the scalar budget uses reciprocals decreasing with $M$; no order is inferred by squaring noncommuting matrices, and no monotonicity of actual error is claimed. Combining the finite range and infinite tail yields

$$
\widetilde{\mathcal F}_M(e)<0.99622579<1
\qquad(M\in\mathbb Z,\ M\ge30,\ e\in\widetilde{\mathcal B}).
$$

The actual moment error belongs to the new box, so the actual direction satisfies this upper bound too. The preceding seventh-order-$\Phi_{30}$/first-order-$\Phi_{24}$ group still has synthetic endpoint squared error above $1.00056503$ at $M=30$, with its original midpoint and box intact; the new conclusion uses different, freshly computed inputs.

**Evidence boundary for the inherited-factor refinement.** Independent exact reconstruction completed before reading this group's producer inputs, then exactly matched all $58$ component moments, $277$ power moments, $277$ positive masses and $76729$ first-cutoff kernel coefficients, with zero solve residuals. Independent $320$-bit interval replay used its own reconstructed moments, freshly built native Grams and directly inverted them at all $994$ cutoffs, checking complete budgets, $4970$ individual term intervals and the quantified infinite tail; analytic audit passed $5256$ exact assertions. Every strict decimal bound is compared with original outward dyadic endpoints. These are manual mathematical certificates, not Lean/kernel verification, and do not identify synthetic endpoints with actual moment error. [Derivation and evidence scope for the inherited-factor refinement](https://github.com/the-omega-institute/trureturing-books/issues/8028).

## Thirty-one functions: precision obstructions and the inherited floor {#sec-appm-nyman-k31-minimax-obstruction}

The thirty-function cubic-$\Phi_{24}$ enclosure controls every invertible cutoff, but adding a direction changes both the native Gram geometry and the reciprocal enclosure. Retain cubic $\Phi_{24}$, seventh-order $\Phi_{30}$, order-one-hundred-twenty-seven $\Phi_{29}$, every other inherited factor and both quadrature factors, comparing first-order, cubic, seventh-order and fifteenth-order $\Phi_{31}$ enclosures. Each precision increase strictly reduces the optimal worst squared error, but all four values remain above one even when all component errors must arise from a single measurable scalar error. The exact-reciprocal floor brings the optimal robust error below one and controls the whole error box at every native cutoff center; quantifying convergence then bounds the complete squared error below $0.99991167$ for the same integer order $\ell\ge126$, at its own midpoint and prescribed center for every integer cutoff $M\ge31$. This is a **manual derivation, not formalized in Lean**, giving no lower bound on actual moment error. With the $\Phi_{31}$ order fixed at $126$, adding first-order $\Phi_{32}$ also permits complete squared error below $0.99694143$ at every $M\ge32$, using a newly reconstructed midpoint; [native dimension growth and uniform cutoff control](appendix-m-nyman-uniform-cutoffs.md) gives the reconstruction and full argument.

**The new direction and complete reconstruction.** For $0\le x\le1$, put

$$
\begin{aligned}
f&=\Phi_{31}=P_{31}=\sum_{r=0}^{30}x^r,\quad z=1-f/31\in[0,30/31],\\ h_r^-&=\frac1{31}\sum_{a=0}^{r}z^a,\quad h_r^+=h_r^-+z^{r+1},\quad r\in\{1,3,7,15\},\\
fh_r^-&=1-z^{r+1},\quad fh_r^+-1=(f-1)z^{r+1}\ge0.
\end{aligned}
$$

Thus $0<h_r^-\le1/f\le h_r^+$. Fix $r\in\{1,3,7,15\}$ throughout each argument below; unindexed enclosures, midpoints, error classes and centers belong to that precision. Multiply the preceding group's $\widetilde H^{\pm}$ by $h_r^{\pm}$ to obtain the new $H^{\pm}$, and set $S=S_{31}=S_{30}\Phi_{31}$ and $Q_k=R_kS/P_k$ for $2\le k\le31$. Every quotient remains polynomial. Since $P_4$ already contains $\Phi_2\Phi_4$, no factor is added twice; the signed $\Phi_{30}$ variable remains in $[-29/70,1/2]$. The degrees of $S,Q_k$ are $307,306$, and $S(1)=72201776446800$.

Use the preceding complete integral formulas and Jacobian $4t^3$ with the new $H^{\pm},Q$ to rebuild $L,U,D=(U-L)/2,m=(U+L)/2,b,\widehat q$. The first-order reciprocal products have degrees $6903,7210$, $D,m$ have degree $28855$, and component integrands degree at most $30082$; the cubic values are $6963,7270$, $29095$ and $30322$, respectively; the seventh-order values are $7083,7390$, $29575$ and $30802$; the fifteenth-order values are $7323,7630$, $30535$ and $31762$. All four cases recompute all $60$ component moments, $307$ power moments and $307$ Bernstein masses. Adding the first-order direction changes all $29$ inherited midpoint coordinates; each increase from first-order to cubic, from cubic to seventh-order and from seventh-order to fifteenth-order precision changes all $30$ midpoint coordinates. Specifically, put

$$
\begin{aligned}
\beta_i(x)&=\binom{306}{i}x^i(1-x)^{306-i},\quad Q=Z\beta,\\ \omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le306),\quad b=Z\omega,\\
\mathcal B&=\{Z\eta:|\eta_i|\le\omega_i\}.
\end{aligned}
$$

Use the preceding integral definition of the common scalar class $\mathcal C$, substituting this group's $D,Q$: $\epsilon$ is real and measurable, with $|\epsilon|\le D$ almost everywhere. The masses are positive because $D\ge0$, $D(0)>0$ and each $\beta_i$ is positive in the open interval. Taking $\eta_i=\int_0^1 4t^3\epsilon(t)\beta_i(t^4)\,dt$ gives $|\eta_i|\le\omega_i$, hence again $q-\widehat q\in\mathcal C\subseteq\mathcal B$; choosing $\epsilon=\pm D$ realizes $\pm b\in\mathcal C$.

Here coherence requires only that one scalar error generate all moments; it does not assert that the endpoints are realizable by actual arithmetic error or independently selectable reciprocal-factor errors.

**Precision comparison in one fixed space.** For $r\in\{1,3,7\}$, one geometric-sum identity compares consecutive precisions:

$$
\begin{aligned}
B_r&=\sum_{a=0}^{r}z^a,\\ h_{2r+1}^--h_r^-&=z^{r+1}B_r/31\ge0,\\
h_r^+-h_{2r+1}^+&=z^{r+1}B_r(30/31-z)\ge0.
\end{aligned}
$$

The single-factor width is multiplied by $z^2\le900/961$ from first-order to cubic precision, by $z^4\le810000/923521$ from cubic to seventh order and by $z^8\le656100000000/852891037441$ from seventh to fifteenth order. These factors do not scale the complete error. Every inherited bound is positive, so $L_1<L_3<L_7<L_{15}$ and $U_{15}<U_7<U_3<U_1$ on $0<t<1$, hence $D_{15}<D_7<D_3<D_1$. Integrating each positive Bernstein weight gives $0<\omega_{15,i}<\omega_{7,i}<\omega_{3,i}<\omega_{1,i}$; the common $Q,Z$ give $\mathcal B_{15}\subseteq\mathcal B_7\subseteq\mathcal B_3\subseteq\mathcal B_1$, and the coherent classes nest too. The midpoints differ, and earlier conclusions keep their earlier midpoint and box.

The absolute moment uncertainty sets also nest. For consecutive precisions $(r,s)=(1,3),(3,7),(7,15)$, pointwise interval nesting gives $|m_s-m_r|+D_s\le D_r$. Integrating against nonnegative Bernstein weights and setting $\zeta_i=\int_0^1 4t^3(m_s-m_r)\beta_i(t^4)\,dt$ gives $|\zeta_i|+\omega_{s,i}\le\omega_{r,i}$ and $\widehat q_s-\widehat q_r=Z\zeta$.

Thus $\widehat q_s+\mathcal B_s\subseteq\widehat q_r+\mathcal B_r$; taking $\epsilon_r=\epsilon_s+m_s-m_r$ also gives $\widehat q_s+\mathcal C_s\subseteq\widehat q_r+\mathcal C_r$. The complete error below depends only on the absolute moment $u=\widehat q+e$, so its worst value cannot increase for any fixed coefficient center $y$. The actual moment $q$ is unchanged, so actual error at fixed $y$ is unchanged; this does not compare actual errors at changed native cutoff centers.

**The native affine target and fresh phases.** Use the preceding real $L^2(0,\infty)$ construction with $\rho_k(u)=\{1/(ku)\}$, $Tc=\sum_{k=1}^{31}c_k\rho_k$, columns $e_k-e_1/k$ for $Z_0$, and $V=TZ_0$. Then $q=V^*\rho_1$, and

$$
\begin{aligned}
v_j&=((j\bmod k)/k)_{k=2}^{31},\quad
A_M=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},\quad A=\lim_M A_M=V^*V,\\
y_M&=A_M^{-1}\widehat q,\quad
\mathcal F_y(e)=(Ay-\widehat q-e)^{\top}A^{-1}(Ay-\widehat q-e).
\end{aligned}
$$

The first $30$ rows have exact determinant $1/31$, so precisely the positive integer cutoffs $M\ge31$ are invertible, and $A\succ0$. Directions $\rho_1-Vy$ still satisfy the affine normalization $\sum_kc_k/k=1$, not unit Hilbert norm. Only for $e=q-\widehat q$ is the error-dependent reference $\rho_1-VA^{-1}(\widehat q+e)$ the true affine minimizing direction.

Re-enumerate all $465$ native unordered pairs, with periods at most $930$. Retaining the finite Abel boundary term and using the preceding periodic-mean formula gives

$$
\begin{aligned}
N&=4096,\quad R_N=\frac{9393635437006177}{92830855431600},\\ A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\quad A_-\preceq A\preceq A_+,\\
L_+&=A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}=L_-.
\end{aligned}
$$

Each sandwich matrix has $30$ outward-certified positive LDL pivots. These constants use the fresh dimension and native phases, not the thirty-function constants. Substituting $H_\pm=Z^{\top}L_\pm Z$ into the preceding centered inverse-interval scalar polarization formula encloses all $94249$ ordered coefficients individually, giving $(Z^{\top}A^{-1}Z)_{ij}>1.89192374$ with diagonal uncertainty and every mixed term retained.

**The same optimal radius for both error classes.** Entrywise positivity retains all diagonal and mixed terms, giving $e^{\top}A^{-1}e\le b^{\top}A^{-1}b$ for every $e\in\mathcal B$, with equality at $\pm b$. Write $E_\infty=b^{\top}A^{-1}b=:E_{\infty,r}$, $y_*=A^{-1}\widehat q$ and $h=y-y_*$. The preceding square completion gives $\mathcal F_y(e)=h^{\top}Ah-2h^{\top}e+e^{\top}A^{-1}e$, whose endpoint average is $h^{\top}Ah+E_\infty$. Thus both error classes have the same unique optimal center $y_*$ and optimal value $E_\infty$, with

$$
\begin{aligned}
5.88021365&<E_{\infty,1}<5.88041641,\\ 4.10086248&<E_{\infty,3}<4.10103229,\\
2.55608890&<E_{\infty,7}<2.55620905,\\ 1.52296578&<E_{\infty,15}<1.52304295.
\end{aligned}
$$

Each case's lower and upper bounds are certified by its $b^{\top}L_+b$ and $b^{\top}L_-b$, respectively. Since $\mathcal C\subseteq\mathcal B$ contains both endpoints, the worst case needs no independent error choice for each moment. For each of the four precisions and every center $y\in\mathbb R^{30}$, the endpoint average gives $\max\{\mathcal F_y(-b),\mathcal F_y(b)\}\ge(y-y_*)^{\top}A(y-y_*)+E_\infty>1$, including $y_M$ for every integer $M\ge31$; the endpoint sign may depend on the center.

All four precisions share the entrywise strictly positive $H=Z^{\top}A^{-1}Z$. Comparing every term of $E_{\infty,r}=\omega_r^{\top}H\omega_r$, including all mixed terms, gives $E_{\infty,15}<E_{\infty,7}<E_{\infty,3}<E_{\infty,1}$. This strictly improves the optimal enclosure radius in the same space, without comparing actual errors at changed midpoints.

The complete first-cutoff error sandwiches retain every mixed term:

| Quantity | First-order strict interval | Cubic strict interval | Seventh-order strict interval | Fifteenth-order strict interval |
| --- | --- | --- | --- | --- |
| $b^{\top}A_{31}^{-1}b$ | $(6.19311603,6.19311604)$ | $(4.26778186,4.26778187)$ | $(2.63920266,2.63920267)$ | $(1.56776971,1.56776972)$ |
| $\mathcal F_{y_{31}}(-b)$ | $(6.68229576,6.68283284)$ | $(4.55322688,4.55367959)$ | $(2.79760003,2.79793654)$ | $(1.66239677,1.66262905)$ |
| $\mathcal F_{y_{31}}(b)$ | $(5.35584260,5.35717379)$ | $(3.82582001,3.82693419)$ | $(2.42360306,2.42440636)$ | $(1.45363470,1.45416633)$ |

All $94249$ first-cutoff kernel coefficients are positive too, with exact minimum $2$. The table's anchor energy replaces neither the complete error nor the limiting radius.

**Evidence and scope.** For all four precisions, independent reconstruction using cyclotomic recursion, binomial reciprocal expansion, Newton interpolation, shifted moments and fraction-free positive LDL solves exactly matches all $60$ component moments, $307$ power moments, $307$ positive masses and $94249$ first-cutoff kernel coefficients, with zero linear residuals. The cubic, seventh-order and fifteenth-order computations also exactly confirm that all masses strictly decrease and all midpoint coordinates change at each precision increase. Independent outward-interval replay certifies complete endpoint bounds, limiting-energy bounds and positivity of every limiting kernel coefficient; both algorithms share the flint/Arb arithmetic library. These are manual mathematical certificates, not independent Lean-kernel verification.

**The inherited floor with an exact reciprocal, and a sufficient finite order.** The first four obstructions do not decide whether further refinement helps: even an exact $\Phi_{31}$ reciprocal retains the other factor widths. Put $S_0=S_{30}$, retain the preceding $\widetilde H^{\pm}$ and $G^{\pm}$, and write $a_+(t)=(1+3t+5t^2+7t^3)G^+(t)\widetilde H^+(t^4)/8$ and $a_-(t)=t(1+t+2t^2)G^-(t)\widetilde H^-(t^4)/2$. The preceding quadrature and reciprocal bounds give $a_+\ge K(t^4)/S_0(t^4)\ge a_-\ge0$; lowercase $a_\pm$ here are distinct from the Gram sandwich matrices $A_\pm$.

For any integer $\ell\ge0$, define $h_\ell^{\pm}$ by the same geometric sums, set $U_\ell=a_+h_\ell^+(t^4)$ and $L_\ell=a_-h_\ell^-(t^4)$, and use the complete integral formulas to define that order's own $D_\ell,m_\ell,\widehat q_\ell,\omega_\ell,\mathcal B_\ell,\mathcal C_\ell$. Write $\bar f=f(t^4)$ and $\bar z=z(t^4)$. The exact floor and width decomposition are

$$
\begin{aligned}
D_{\rm f}&=\frac{a_+-a_-}{2\bar f},\quad m_{\rm f}=\frac{a_++a_-}{2\bar f},\quad
C_0=\frac{a_+(\bar f-1)+a_-}{2\bar f}\ge0,\\
D_\ell&=D_{\rm f}+C_0\bar z^{\ell+1},\quad
0\le\bar z\le30/31,\quad D_{\rm f}(0)=1/16.
\end{aligned}
$$

Thus $D_\ell$ decreases uniformly to $D_{\rm f}$, rather than to zero. Define $b_{\rm f}=\int_0^1 4t^3D_{\rm f}(t)Q(t^4)\,dt$ and integrate $m_{\rm f}$ in the same way to obtain $\widehat q_{\rm f}$. All $307$ Bernstein masses $\omega_{{\rm f},i}$ defined by $D_{\rm f}$ are positive, with $b_{\rm f}=Z\omega_{\rm f}$. The preceding error-class definitions still give $q-\widehat q_{\rm f}\in\mathcal C_{\rm f}\subseteq\mathcal B_{\rm f}$ and $\pm b_{\rm f}\in\mathcal C_{\rm f}$. Only their integral definitions and positivity are needed; no exact floor mass array is claimed reconstructed.

Direct floor computation first cancels common cyclotomic factors. For $2\le k\le30$, $P_k\mid S_0$, so $Q_k/f=R_kS_0/P_k$ is a degree-$276$ polynomial: $29$ of the $30$ components become exact rational polynomial integrals. Only $k=31$ retains the denominator. For $h=\widetilde H^\pm$, perform rational polynomial division $hQ_{31}=fT+W$, $\deg W<30$, integrating the quotient part exactly first. If the remaining quadrature polynomial is $\kappa(t)=\sum_r\kappa_rt^r$, its degree is at most $15$, so the remainder needs only $J_{j,r}=\int_0^1 4t^{4j+r+3}/P_{31}(t^4)\,dt=[\psi((4j+r+8)/124)-\psi((4j+r+4)/124)]/31$ for $0\le j\le29$ and $0\le r\le15$, where $\psi$ is the digamma function. The identity $1/P_{31}(t^4)=(1-t^4)/(1-t^{124})$ and the digamma difference series prove this formula; retaining the difference before integration avoids subtracting two divergent integrals.

After rational division and exact polynomial integration, $4096$-bit outward intervals enclose the digamma remainder. A second algorithm directly integrates all $30$ unexpanded factored forms by $192$-bit validated quadrature; all component intervals overlap, with numerical radii below $2^{-75}$. Both full numerical paths share one investigator and flint/Arb, with a separate independent bounded proof review; they are not independent kernel replays. Retaining every mixed term, $b_{\rm f}^{\top}L_+b_{\rm f}$ and $b_{\rm f}^{\top}L_-b_{\rm f}$ give the strict lower and upper bounds $0.89756607<E_{\rm f}:=b_{\rm f}^{\top}A^{-1}b_{\rm f}<0.89761121<1$. This calculation rechecks all $465$ native phase pairs, $30$ positive LDL pivots at each end and $94249$ strictly positive limiting-kernel coefficients; it does not merely use the earlier one-sided floor lower bound near $0.122$.

The same positive-kernel and endpoint-average proof gives $\inf_y\sup_{e\in\mathcal B_{\rm f}}\mathcal F_y^{\rm f}(e)=\inf_y\sup_{e\in\mathcal C_{\rm f}}\mathcal F_y^{\rm f}(e)=E_{\rm f}$, with unique optimal center $A^{-1}\widehat q_{\rm f}$. Here $\mathcal F_y^{\rm f}$ uses $\widehat q_{\rm f}$ in the complete error formula; each finite order likewise uses its own midpoint to define $\mathcal F_y^\ell$ and its optimal value $E_\ell=\omega_\ell^{\top}H\omega_\ell$. This compares robust radii without identifying synthetic endpoints with actual moment error.

**The floor's own first-cutoff center.** Put $y_{\rm f}=A_{31}^{-1}\widehat q_{\rm f}$ and $u_\pm=\widehat q_{\rm f}\pm b_{\rm f}$. In the complete quadratic $\mathcal F_{y_{\rm f}}^{\rm f}(\pm b_{\rm f})=y_{\rm f}^{\top}Ay_{\rm f}-2y_{\rm f}^{\top}u_\pm+u_\pm^{\top}A^{-1}u_\pm$, use $A_-,L_+$ for the lower bound and $A_+,L_-$ for the upper bound. This gives $0.98866030<\mathcal F_{y_{\rm f}}^{\rm f}(-b_{\rm f})<0.98880399<1$ and $0.85300828<\mathcal F_{y_{\rm f}}^{\rm f}(b_{\rm f})<0.85332610$. Center displacement and every mixed term remain present; the two subunit endpoints need the following sign argument to control the whole box.

Write $h_{\rm f}=y_{\rm f}-A^{-1}\widehat q_{\rm f}$ and $g=Z^{\top}h_{\rm f}$, with $z_i$ column $i$ of $Z$. All $307$ displacement coefficients are strictly positive too: put $\Delta=L_--L_+\succeq0$, $c_i=z_i^{\top}(y_{\rm f}-(L_++L_-)\widehat q_{\rm f}/2)$ and $r_i=\sqrt{(z_i^{\top}\Delta z_i)(\widehat q_{\rm f}^{\top}\Delta\widehat q_{\rm f})}/2$. Centered scalar polarization gives $|g_i-c_i|\le r_i$, and outward intervals certify $c_i-r_i>0.02786$ for every coordinate. This allows singular $\Delta$: with $T=\Delta/2$ and $E=A^{-1}-(L_++L_-)/2$, we have $-T\preceq E\preceq T$; $E$ vanishes on $\ker T$, and $T^{-1/2}ET^{-1/2}$ is a self-adjoint contraction on its orthogonal complement, so Cauchy--Schwarz gives the bilinear bound. Both this bound and the preceding kernel bound retain diagonal uncertainty without squaring inequalities between noncommuting matrices.

For $|\eta_i|\le\omega_{{\rm f},i}$, the complete error expands as $\mathcal F_{y_{\rm f}}^{\rm f}(Z\eta)=h_{\rm f}^{\top}Ah_{\rm f}-2\sum_i g_i\eta_i+\sum_{i,j}H_{ij}\eta_i\eta_j$. Since $g_i>0$ and $H_{ij}>1.89192374>0$, each linear term is at most $2g_i\omega_{{\rm f},i}$ and each ordered quadratic term at most $H_{ij}\omega_{{\rm f},i}\omega_{{\rm f},j}$; the single choice $\eta=-\omega_{\rm f}$ attains all bounds simultaneously. The coherent scalar error $\epsilon=-D_{\rm f}$ also realizes $-b_{\rm f}\in\mathcal C_{\rm f}$, so $\sup_{e\in\mathcal B_{\rm f}}\mathcal F_{y_{\rm f}}^{\rm f}(e)=\sup_{e\in\mathcal C_{\rm f}}\mathcal F_{y_{\rm f}}^{\rm f}(e)=\mathcal F_{y_{\rm f}}^{\rm f}(-b_{\rm f})<0.98880399$. The actual moment error shares this upper bound; the strict lower bound concerns the synthetic worst case alone.

This complete first-cutoff certificate recomputes all $60$ floor component moments. Independent reconstruction acquires every component by $256$-bit validated quadrature, overlapping every polynomial-division/digamma interval, and independently reconstructs native phases, all $94249$ kernel sign bounds and all $307$ displacement sign bounds. Both paths still use flint/Arb; this is independent reconstruction and manual proof review, not an independent numerical kernel or Lean acceptance, and no floor mass array was reconstructed.

**The floor covers every native cutoff.** For each integer $31\le M\le511$, put $J_M=A_M^{-1}$ and $y_{M,{\rm f}}=J_M\widehat q_{\rm f}$, substituting $y_{M,{\rm f}}$ for $y_{\rm f}$ in the polarization formula above. All $481\cdot307=147667$ displacement-coefficient lower bounds are strictly positive, so the same entrywise argument gives whole-box maximum $\mathcal F_{y_{M,{\rm f}}}^{\rm f}(-b_{\rm f})$. Directly enclose $y_{M,{\rm f}}^{\top}A_+y_{M,{\rm f}}-2y_{M,{\rm f}}^{\top}u_-+u_-^{\top}L_-u_-$ at every cutoff: all are strictly below $0.98880399$, with the largest upper bound in this finite table at $M=31$. This assumes no monotonicity of the complete error in $M$.

For the infinite tail take $T=512$. For every $M\ge T$, the positive self-adjoint operator $B_M=A^{1/2}(J_M-A^{-1})A^{1/2}$ satisfies $0\preceq B_M\preceq B_T$. Its largest eigenvalue is therefore at most $\operatorname{Tr}B_T\le\tau_T:=\operatorname{Tr}(A_+J_T)-30$. Spectral calculus for this single operator gives $B_M^2\preceq\tau_TB_M$; congruence and inverse order give

$$
\|V(J_M-A^{-1})\widehat q_{\rm f}\|^2 \le\tau_T\widehat q_{\rm f}^{\top}(J_M-A^{-1})\widehat q_{\rm f} \le\tau_T\widehat q_{\rm f}^{\top}(J_T-L_+)\widehat q_{\rm f}.
$$

Outward intervals certify $\tau_T<1.117504$ and $\widehat q_{\rm f}^{\top}(J_T-L_+)\widehat q_{\rm f}<0.00175718$. The positive kernel also gives $\|VA^{-1}e\|^2\le b_{\rm f}^{\top}L_-b_{\rm f}<0.89761121$ for every $e\in\mathcal B_{\rm f}$. Exact rationals satisfy $(0.044314)^2>1.117504\cdot0.00175718$ and $(0.947424)^2>0.89761121$, so the triangle inequality for the complete residual vector gives $\mathcal F_{y_{M,{\rm f}}}^{\rm f}(e)<(0.044314+0.947424)^2=0.983544260644<0.98355<0.98880399$. Combining the finite prefix and infinite tail proves the floor whole-box bound $0.98880399$ for every integer $M\ge31$; no tail displacement signs or maximizing endpoint are needed.

This extension reuses all accepted floor component moments, the positive kernel and the periodic-tail constant. Common-denominator native Gram sums and rank-one inverse updates agree with independent per-cell outward accumulation and fresh inversion at every cutoff: all $481$ complete endpoint upper intervals overlap, and all displacement signs and tail scalars pass review. Both methods use flint/Arb; no fresh moment integration, mass-array reconstruction or independent kernel verification is claimed.

**An explicit sufficient order shared by every cutoff.** Put $L_{\rm f}=a_-/\bar f$ and $U_{\rm f}=a_+/\bar f$. Geometric sums give $L_\ell=L_{\rm f}(1-\bar z^{\ell+1})$ and $U_\ell=U_{\rm f}(1+(\bar f-1)\bar z^{\ell+1})$. Thus $\Delta D_\ell:=D_\ell-D_{\rm f}=\bar z^{\ell+1}((\bar f-1)U_{\rm f}+L_{\rm f})/2$, while $\Delta m_\ell:=m_\ell-m_{\rm f}=\bar z^{\ell+1}((\bar f-1)U_{\rm f}-L_{\rm f})/2$. Both floor endpoints are nonnegative, so for every integer $\ell\ge67$, we have $|\Delta m_\ell|\le\Delta D_\ell\le c_\ell(D_{67}-D_{\rm f})$, where $c_\ell=(30/31)^{\ell-67}$; the case $\bar z=0$ holds separately.

Define $\nu_i=\int_0^1 4t^3(D_{67}-D_{\rm f})\beta_i(t^4)\,dt\ge0$ and $d=Z\nu=b_{67}-b_{\rm f}$. For any $e_\ell=Z\eta_\ell\in\mathcal B_\ell$, clip each coordinate of $\eta_\ell$ to $[-\omega_{{\rm f},i},\omega_{{\rm f},i}]$, obtaining $e_{\rm f}=Z\eta_{\rm f}\in\mathcal B_{\rm f}$. The mass-difference bound and the midpoint-difference integral put both $\delta e=e_\ell-e_{\rm f}$ and $\delta q=\widehat q_\ell-\widehat q_{\rm f}$ in the same difference box $\{Z\xi:|\xi_i|\le c_\ell\nu_i\}$. No positivity of the entries of $Z$ is required; entrywise positivity of $H=Z^{\top}A^{-1}Z$ gives

$$
\|Z\xi\|_{A^{-1}}^2 =\sum_{i,j}H_{ij}\xi_i\xi_j \le c_\ell^2d^{\top}A^{-1}d \le c_\ell^2d^{\top}L_-d.
$$

Changing the midpoint changes the prescribed center too. Fix any integer $M\ge31$ and write $J=J_M=A_M^{-1}$. Recalculation with the native $N=4096$ sandwich gives positive outward LDL pivots for all $30$ pivots of $\frac{11}{2}A_{31}-A_+$. Hence $A_M\preceq A\preceq A_+\prec\frac{11}{2}A_{31}\preceq\frac{11}{2}A_M$. Spectral calculus for the single self-adjoint operator $\mathsf T=A^{1/2}JA^{1/2}$, whose spectrum lies in $[1,11/2]$, gives

$$
(J-A^{-1})A(J-A^{-1}) =A^{-1/2}(\mathsf T-I)^2A^{-1/2} \preceq\frac{81}{4}A^{-1}.
$$

This does not square an inequality between two noncommuting matrices. Put $y_\ell=J\widehat q_\ell$ and $r_\ell(e)=V[(J-A^{-1})\widehat q_\ell-A^{-1}e]$. Then $\mathcal F_{y_\ell}^{\ell}(e)=\|r_\ell(e)\|^2$ and $r_\ell(e_\ell)=r_{\rm f}(e_{\rm f})+V(J-A^{-1})\delta q-VA^{-1}\delta e$. Apply the triangle inequality to the entire vector and use the floor whole-box bound to obtain $\sqrt{\mathcal F_{y_\ell}^{\ell}(e_\ell)}<\sqrt{0.98880399}+\frac{11}{2}c_\ell\sqrt{d^{\top}L_-d}$. The coefficient $11/2=9/2+1$ includes both midpoint displacement and error-box growth, controlling every mixed term in the complete quadratic.

Take $s=99438624/10^8$ and $w=70088469/10^{10}$. Outward arithmetic at $384$ bits gives $w^2>d^{\top}L_-d$; a second calculation at $256$ bits sums native Gram entries directly, rechecks the positive relative Gram pivots and obtains compatible intervals. Both reuse the accepted floor and order-67 moment vectors and share flint/Arb; no new mass array or independent numerical kernel is claimed. Exact rational arithmetic gives $s^2>0.98880399$ and

$$
\left(s+\frac{11}{2}\left(\frac{30}{31}\right)^{59}w\right)^2
<\frac{99991167}{10^8}<1.
$$

Consequently every integer $\ell\ge126$, at its own midpoint and prescribed center $y_\ell=J_M\widehat q_\ell$ for every integer $M\ge31$, satisfies $\sup_{e\in\mathcal C_\ell}\mathcal F_{y_\ell}^{\ell}(e)\le\sup_{e\in\mathcal B_\ell}\mathcal F_{y_\ell}^{\ell}(e)<0.99991167$, covering actual moment error too. This order is sufficient uniformly over all cutoffs, not minimal; failure of $125$ in this sufficient upper test is no obstruction for that order. Even orders are included, and the inherited signed $\Phi_{30}$ factor is unchanged. No finite-order negative-endpoint maximizer is asserted.

A sufficient order follows without reconstructing a new finite-order mass array. For every integer $\ell\ge67$, put $c=(30/31)^{52}$. Since $\ell-15\ge52$, the width decomposition gives $D_\ell\le(1-c)D_{\rm f}+cD_{15}$. Integrating against each nonnegative Bernstein weight, then using entrywise positivity of $H$ and the $A^{-1}$ norm triangle inequality, gives $\sqrt{E_\ell}\le(1-c)\sqrt{E_{\rm f}}+c\sqrt{E_{\infty,15}}$. Take the rational numbers $s_{\rm f}=18948469173/20000000000$ and $s_{15}=1234116262757/1000000000000$. Exact rational arithmetic gives $s_{\rm f}^2>0.89761121$, $s_{15}^2>1.52304295$ and $((1-c)s_{\rm f}+cs_{15})^2<0.99906543<1$. Thus each such order has complete squared error bounded by $0.99906543$ at its own optimal center for both error classes.

Even orders are included because $\Phi_{31}$ has $z\ge0$; the inherited signed $\Phi_{30}$ factor retains its original even eighth power. The order $67$ is sufficient at the optimal center, not claimed minimal; the first-cutoff center needs a separate calculation. For each fixed $\ell\ge67$, put $h_M=A_M^{-1}\widehat q_\ell-A^{-1}\widehat q_\ell\to0$. Cauchy–Schwarz gives $\sup_{e\in\mathcal B_\ell}\mathcal F_{y_M}^\ell(e)\le(\sqrt{E_\ell}+\sqrt{h_M^{\top}Ah_M})^2$. Hence some cutoff depending on $\ell$ makes every subsequent $M$ robust error less than one. This limiting argument gives no explicit cutoff for $67\le\ell<126$; the preceding uniform certificate already gives $M\ge31$ for all $\ell\ge126$. This remains a fixed-dimensional manual mathematical conclusion.

**The order-67 first-cutoff obstruction.** Take $h_{67}^-=\sum_{a=0}^{67}z^a/31$ and $h_{67}^+=h_{67}^-+z^{68}$, retain every inherited factor, and use the complete integral formulas above to reconstruct this order's own midpoint and error classes. The reciprocal-product degrees are $8883,9190$, the degrees of $D_{67},m_{67}$ are $36775$, and component integrands have degree at most $38002$. Recompute all $60$ component moments, $307$ positive Bernstein masses and $94249$ ordered absolute weighted first-cutoff kernel costs; all component moments agree with intervals from a second quadrature path using unexpanded factors. Both numerical paths share flint/Arb. An independent bounded proof review checked all component moments, native phases, endpoints and the complete quadratic, but did not independently reconstruct the mass and kernel arrays. This is manual mathematical evidence, not Lean verification.

Put $y_{31}=A_{31}^{-1}\widehat q_{67}$ and $u_\pm=\widehat q_{67}\pm b_{67}$. The complete error is $\mathcal F_{y_{31}}^{67}(\pm b_{67})=y_{31}^{\top}Ay_{31}-2y_{31}^{\top}u_\pm+u_\pm^{\top}A^{-1}u_\pm$. The preceding Gram and inverse sandwiches give lower bound $y_{31}^{\top}A_-y_{31}-2y_{31}^{\top}u_\pm+u_\pm^{\top}L_+u_\pm$ and upper bound $y_{31}^{\top}A_+y_{31}-2y_{31}^{\top}u_\pm+u_\pm^{\top}L_-u_\pm$. Retaining every mixed term gives the strict bounds $1.00208988<\mathcal F_{y_{31}}^{67}(-b_{67})<1.00223653$ and $0.86524718<\mathcal F_{y_{31}}^{67}(b_{67})<0.86557117$, whereas the sum of all absolute first-cutoff costs equals $b_{67}^{\top}A_{31}^{-1}b_{67}\in(0.93822049,0.93822050)$. This energy below one cannot replace the complete error with its center displacement.

The coherent scalar choice $\epsilon=-D_{67}$ realizes $e=-b_{67}\in\mathcal C_{67}\subseteq\mathcal B_{67}$. It already refutes the claim that this order's prescribed centers give complete squared error below one for every integer $M\ge31$ and every envelope error. It gives no lower bound on actual error and no classification of each $M\ge32$. Re-enclosing all $94249$ limiting kernel coefficients still gives the strict positive lower bound above. The same endpoint-average proof therefore gives the common optimum for both error classes, $0.91007708<E_{67}=b_{67}^{\top}A^{-1}b_{67}<0.91012304<1$, at center $A^{-1}\widehat q_{67}$. Thus the first-cutoff obstruction is compatible with the preceding sufficient-order result at optimal centers.

The four low-order obstructions at every center and the order-67 first-cutoff obstruction each belong to their own $S_{31}$ enclosure. They do not conflict with the thirty-function squared-error bound $0.99622579$ for every $M\ge30$ in its original box. Increasing dimension changes $S,Q,Z,A,\widehat q,\mathcal B$; no nesting between the two native-dimensional boxes is asserted, and no synthetic endpoint is identified with actual moment error. Earlier groups retain their own dimensions, midpoints, boxes and conclusions, including the twenty-nine-function order-one-hundred-twenty-seven all-cutoff bound $0.99920190$. This section does not use the separate frozen RH theorem. These particular enclosure obstructions neither refute the Nyman route nor establish growing-dimensional density, an independent RH proof, zero simplicity or Hecke/Dedekind/Artin GRH.
