# Nyman 包络精度与极小极大障碍 {#sec-appm-nyman-envelope-minimax}

[有限 Gram 尾部](appendix-m-nyman-finite-gram-tails.md)控制固定中点随截断变化的误差。本页把高维比较放在一起：先保留二十七与二十八函数的完整证书，再问包络本身能否容许任何中心取得小于一的统一平方误差。答案取决于误差集合的宽度，而不只取决于尾估计。以下均为**手工推导，未在 Lean 中形式化**。

## 二十七与二十八个函数：精度、维数与完整误差 {#sec-appm-nyman-k27-precision-comparison}

扩大原生空间会同时改变 Gram 位移和中点。二十七个函数的一阶、三次与七阶 $\Phi_{27}$ 包络在首截止都失败；三次与七阶分别给出充分截止 $1509$ 与 $1196$，十五阶则使所有 $M\ge27$ 的完整平方方向误差小于 $0.99945141$。加入第二十八个函数后，一阶 $\Phi_{28}$ 包络又在首截止失败，但对所有 $M\ge6413$ 整盒误差小于 $0.99999968$；三次 $\Phi_{28}$ 仍在首截止失败，却把充分截止降至 $1301$，此后整盒误差小于 $0.99999213$；七阶则对所有 $M\ge28$ 把完整平方方向误差压到 $0.99939472$ 以下。以下都是**手工推导，未在 Lean 中形式化**。各组保留自己的中点、误差盒与原有结论。

用组标 $g=(K,r)\in\{(27,1),(27,3),(27,7),(27,15),(28,1),(28,3),(28,7)\}$ 区分输入。将[原生模型](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k26-first-cutoff-obstruction)扩至 $1\le k\le K$，在实 $L^2(0,\infty)$ 中重新定义 $T,Z_0,v_j,A_M,A,\mathsf J_M,q,B$，仍取 $\sum_kc_k/k=1$，并非单位 Hilbert 范数。将首 $K-1$ 行的第 $j$ 行减去首行的 $j$ 倍后，列 $2,\ldots,K-1$ 成为对角元为 $-1$ 的下三角阵，末列为零；末列余子式的符号与三角阵符号相消，得行列式 $1/K$。因此恰在整数 $M\ge K$ 时 $A_M\succ0$，且 $0\preceq A-A_N\preceq(B/N)I$。不同维数的矩阵不混用。

在 $0\le x\le1$ 上，保留三次 $\Phi_{26}$、七阶 $\Phi_{25}$、六十三阶 $P_{23}$、三次 $\Phi_{20},\Phi_{21},\Phi_{22}$ 及其他既有因子。二十七个函数的各组只改变新因子的阶数：

$$
\begin{aligned}
\Phi_{27}&=1+x^9+x^{18},\quad z=1-\Phi_{27}/3\in[0,2/3],\quad h_r^-=\tfrac13\sum_{j=0}^rz^j,\quad h_r^+=h_r^-+z^{r+1},\\
\Phi_{27}h_r^-&=1-z^{r+1},\quad\Phi_{27}h_r^+-1=(\Phi_{27}-1)z^{r+1}\ge0,\\
h_{2r+1}^--h_r^-&=\tfrac13z^{r+1}\sum_{j=0}^rz^j,\quad h_r^+-h_{2r+1}^+=z^{r+1}(2/3-z)\sum_{j=0}^rz^j\ge0\quad(r=1,3,7),\\
S_{27}&=S_{26}\Phi_{27},\quad H_{27,r}^{\pm}=H_{26,3}^{\pm}h_r^{\pm},\quad H_{27,r}^-\le1/S_{27}\le H_{27,r}^+.
\end{aligned}
$$

对二十八个函数只在十五阶 $\Phi_{27}$ 产品上增加一阶、三次或七阶 $\Phi_{28}$ 因子。以下恒等式证明 $1/2\le f\le1$，再由非负产品得到新的倒数包络：

$$
\begin{aligned}
f=\Phi_{28}&=1-x^2+x^4-x^6+x^8-x^{10}+x^{12},\quad(1+x^2)f=1+x^{14},\quad f=1-(1-x^2)(x^2+x^6+x^{10}),\\
z_{28}&=1-f\in[0,1/2],\quad h_{28,r}^-=\sum_{j=0}^rz_{28}^j,\quad h_{28,r}^+=h_{28,r}^-+2z_{28}^{r+1}\quad(r=1,3,7),\\
fh_{28,r}^-&=1-z_{28}^{r+1},\quad fh_{28,r}^+-1=z_{28}^{r+1}(1-2z_{28})\ge0,\\
h_{28,2r+1}^--h_{28,r}^-&=z_{28}^{r+1}h_{28,r}^-\ge0,\quad h_{28,r}^+-h_{28,2r+1}^+=z_{28}^{r+1}h_{28,r}^-(1-2z_{28})\ge0\quad(r=1,3),\\
S_{28}&=S_{27}\Phi_{28},\quad H_{28,r}^{\pm}=H_{27,15}^{\pm}h_{28,r}^{\pm},\quad H_{28,r}^-\le1/S_{28}\le H_{28,r}^+.
\end{aligned}
$$

两维数均取 $S_K=\prod_{d=2}^K\Phi_d$、$Q_k=R_kS_K/P_k$，所有商均为在 $[0,1]$ 上非负的多项式；$P_4$ 已含 $\Phi_2\Phi_4$，不重复添加 $\Phi_2$ 或 $P_K$。$\deg S_{27}=229$、$\deg Q_k=228$；$\deg S_{28}=241$、$\deg Q_k=240$；两者 $S_K(1)=80313433200$。原生生成级数与 Tonelli 给出 $q=\int_0^1QK(x)/S_K(x)\,dx$。沿用前节凸求积与 $G^{\pm}$，每组重建

$$
\begin{aligned}
L_g&=\tfrac12t(1+t+2t^2)G^-(t)H_g^-(t^4),\quad U_g=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_g^+(t^4),\\
D_g&=(U_g-L_g)/2,\quad m_g=(U_g+L_g)/2,\quad b_g=\int_0^1 4t^3D_g(t)Q(t^4)\,dt,\quad\widehat q_g=\int_0^1 4t^3m_g(t)Q(t^4)\,dt.
\end{aligned}
$$

保留完整 Jacobian $4t^3$。每个 $K=27$ 组重新计算全部 $52$ 个分量矩：一阶时全部 $25$ 个继承中点坐标改变，后三组各自再次改变全部 $26$ 个坐标。$K=28$ 的一阶组重算全部 $54$ 个分量矩，全部 $26$ 个继承坐标又改变；三次和七阶组各自再重算全部 $54$ 个矩、$241$ 个幂矩与 $241$ 个质量，各自改变全部 $27$ 个中点坐标。次数如下：

| $g$ | $H_g^-,H_g^+$ | $D_g,m_g$ | 分量被积式至多 |
| --- | --- | --- | --- |
| $(27,1)$ | $2909,3138$ | $12567$ | $13482$ |
| $(27,3)$ | $2945,3174$ | $12711$ | $13626$ |
| $(27,7)$ | $3017,3246$ | $12999$ | $13914$ |
| $(27,15)$ | $3161,3390$ | $13575$ | $14490$ |
| $(28,1)$ | $3173,3414$ | $13671$ | $14634$ |
| $(28,3)$ | $3197,3438$ | $13767$ | $14730$ |
| $(28,7)$ | $3245,3486$ | $13959$ | $14922$ |

设 $d_K=\deg S_K-1$，$\beta_i(x)=\binom{d_K}{i}x^i(1-x)^{d_K-i}$、$Q=Z\beta$。每组定义

$$
\begin{aligned}
\omega_{g,i}&=\int_0^1 4t^3D_g(t)\beta_i(t^4)\,dt\quad(0\le i\le d_K),\quad b_g=Z\omega_g,\\
\mathcal C_g&=\left\{\int_0^1 4t^3D_g(t)Q(t^4)\xi(t)\,dt:\xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\quad\mathcal B_g=\{Z\eta:|\eta_i|\le\omega_{g,i}\},\\
q-\widehat q_g&\in\mathcal C_g\subseteq\mathcal B_g,\qquad\pm b_g\in\mathcal C_g.
\end{aligned}
$$

求积与倒数界给出 $L_g\le K(t^4)/S_K(t^4)\le U_g$。可测比值 $(K(t^4)/S_K(t^4)-m_g)/D_g$ 在分母为零处置零，证明实际误差属于上述集合；常数选择给出合成端点。由 $D_g\ge0$、$D_g(0)=1/16$、连续性和 Bernstein 基在内部为正，$K=27$ 的每组 $229$ 个质量和 $K=28$ 的 $241$ 个质量均严格为正。包络嵌套不比较不同中点的完整误差。

**先比较完整误差，再看锚点能量。** 取 $y_M^g=\mathsf J_M\widehat q_g$、$u=\widehat q_g+e$，平方配方给出

$$
\begin{aligned}
\mathcal F_M^g(e)&=(Ay_M^g-u)^{\top}A^{-1}(Ay_M^g-u)=(y_M^g)^{\top}Ay_M^g-2(y_M^g)^{\top}u+u^{\top}A^{-1}u,\\
e^{\top}Je&\le W_g(J):=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{g,i}\omega_{g,j}\quad(J\succ0,\ e\in\mathcal B_g).
\end{aligned}
$$

这是 $T(e_1-Z_0y_M^g)$ 与 $T(e_1-Z_0A^{-1}u)$ 的平方距离；后者仅在实际误差处才是实际仿射极小方向。首截止核在 $K=27$ 时有 $52441$ 个、$K=28$ 时有 $58081$ 个有序条目，最小值均为 $2$，无负项。因此 $W_g(\mathsf J_K)=b_g^{\top}\mathsf J_Kb_g$，仍不控制完整首截止误差。

复用前节 CRT 均值与有限 Abel 恒等式，保留边界项直至取极限。$K=27$ 的 $351$ 对原生余数的周期至多 $702$，$K=28$ 的 $378$ 对至多 $756$。各维数的相位常数、相位无关前缀振幅及均值行范数为

| $K$ | $R_{4096}$ | $R_{8192}$ | $R_{\mathrm{glob}}<\overline R_{\mathrm{tail}}$ | $U_\mu<\overline U$ |
| --- | --- | --- | --- | --- |
| $27$ | $627099354029/7967602500$ | $22692416845961/295699458600$ | $5245504131073/50195895750<105$ | $2900863474633/502831929600<577/100$ |
| $28$ | $33298410774179/382669887600$ | $13483869092443/147849729300$ | $727825313503987/6505388089200<112$ | $3017966446333/502831929600<601/100$ |

设 $A_{\pm,N}=A_N+\mu/N\pm R_NI/[N(N+1)]$；正主子式与正 LDL 验证 $A_{-,N}\succ0$，逆序给出完整端点夹逼。下表保留各组严格区间；$K=27$ 在 $N=4096,8192$ 夹逼，七阶和十五阶表值用 $4096$；$K=28$ 表值用 $4096$。取 $y=y_K^g$、$u=\widehat q_g+\sigma b_g$，$\sigma=\pm1$：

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
| $(28,3)$ | $(0.93558187,0.93558188)$ | $(1.00427825,1.00437527)$ | $(0.85249705,0.85274692)$ |
| $(28,7)$ | $(0.93091203,0.93091204)$ | $(0.9993251984,0.9994219928)$ | $(0.8484197265,0.8486688498)$ |

**原生短见证。** 二十七个函数保留坐标 $k=2,\ldots,27$ 的三个对偶向量及其专用矩：

$$
\begin{aligned}
\zeta_1&=\tfrac1{1000}(-6,-7,-5,-16,-4,-8,-5,-37,16,-5,8,-34,-3,27,21,20,30,29,16,33,31,27,29,40,62,197)^{\top},\\
\zeta_3&=\tfrac1{1000}(-6,-8,-5,-17,-3,-8,-4,-37,19,-3,10,-33,-1,31,23,24,32,34,17,37,34,31,30,44,65,206)^{\top},\\
\zeta_7&=\tfrac1{100000}(-617,-771,-445,-1531,-94,-627,-295,-3086,1858,55,1037,-3183,503,3108,2547,2555,2951,3372,2068,3539,3228,3349,3000,4147,7877,17844)^{\top}.
\end{aligned}
$$

对 $g=(27,r)$、$r=1,3,7$，取 $y=y_{27}^g$、$u=\widehat q_g-b_g$。由 $u^{\top}A^{-1}u\ge2\zeta_r^{\top}u-\zeta_r^{\top}A\zeta_r$ 和原生尾界，保留完整混合项及尾部扣款：

$$
\begin{aligned}
\mathcal F_{27}^g(-b_g)&\ge L_{\mathrm{dual},r}:=\sum_{j=1}^{N_r-1}\frac{(v_j^{\top}y)^2-(v_j^{\top}\zeta_r)^2}{j(j+1)}-2(y-\zeta_r)^{\top}u+\tau_r,\\
N_1=N_3&=256,\quad\tau_r=-\tfrac B{256}\lVert\zeta_r\rVert^2\ (r=1,3),\quad N_7=1024,\quad R_{1024}=\tfrac{7722234894029}{100391791500},\\
\tau_7&=\frac{y^{\top}\mu y-\zeta_7^{\top}\mu\zeta_7}{1024}-\frac{R_{1024}(\lVert y\rVert^2+\lVert\zeta_7\rVert^2)}{1024\cdot1025},\\
1.04158105&<L_{\mathrm{dual},1}<1.04158106,\quad1.00506057<L_{\mathrm{dual},3}<1.00506058,\quad1.00084200<L_{\mathrm{dual},7}<1.00084201.
\end{aligned}
$$

二十八个函数有更短的直接见证：取 $g=(28,1)$、$y=\mathsf J_{28}\widehat q_g$、$u=\widehat q_g-b_g$，仅舍去非负的 $y^{\top}(A-A_{64})y$ 与 $u^{\top}A^{-1}u$，保留完整混合项，得

$$
\mathcal F_{28}^g(-b_g)\ge L_{64}:=\sum_{j=1}^{63}\frac{(v_j^{\top}y)^2}{j(j+1)}-2y^{\top}u,\qquad1.0208431456<L_{64}<1.0208431457.
$$

这仅用 $63$ 行，无辅助向量、周期尾界或无限 Gram 逆矩阵。它排除该中点的首截止整盒保证，不是实际矩误差失败的下界。对所有组，极限中心 $y_\infty^g=A^{-1}\widehat q_g$ 满足 $\mathcal F_\infty^g(e)=e^{\top}A^{-1}e\le e^{\top}\mathsf J_Ke\le W_g(\mathsf J_K)<1$，所以并非所有候选都失败。逆的连续性与各固定盒的紧性给出最终一致成功；$(27,1)$ 未给数值截止。

**共用逆区间证明，分开每组常数。** 对 $g=(27,3),(27,7),(27,15),(28,1),(28,3),(28,7)$，完整误差恒等式与逆区间为

$$
\begin{aligned}
e^{\top}\mathsf J_Me+(y_M^g)^{\top}(A-A_M)y_M^g-\mathcal F_M^g(e)&=(\widehat q_g+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_g+e)\ge0,\\
L_{0,g}&=(A_{N_{0,g}}+(B/N_{0,g})I)^{-1},\quad\mathcal D_{0,g}=\mathsf J_{512}-L_{0,g},\\
R_{0,g}&=\max_k\sum_l|\mathcal D_{0,g,kl}|,\quad y_{c,g}=(\mathsf J_{512}-\mathcal D_{0,g}/2)\widehat q_g,\quad L_{0,g}\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}\ (M\ge512).
\end{aligned}
$$

在[中心化逆区间证明](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k25-seventh-order-certificate)中取 $\Delta=\mathsf J_{512}-\mathsf J_M$、$T_0=\mathcal D_{0,g}/2-\Delta$。标量极化给出 $4t|w^{\top}T_0\widehat q_g|\le w^{\top}\mathcal D_{0,g}w+t^2\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g$；优化 $t>0$ 后取 $w=T_0\widehat q_g$，零情形分别处理，得 $\lVert y_M^g-y_{c,g}\rVert^2\le R_{0,g}\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g/4$，不要求矩阵交换、平方根或 $\mathcal D_{0,g}$ 可逆。下表向外有理界满足 $R_{0,g}<\overline R_g$、$\widehat q_g^{\top}\mathcal D_{0,g}\widehat q_g<\varepsilon_g$、$\lVert y_{c,g}\rVert<c_g$、$\sqrt{\overline R_g\varepsilon_g}<d_g$，故 $\lVert y_M^g\rVert<\nu_g=c_g+d_g/2$。

| $g$ | $N_{0,g}$ | $\overline R_g$ | $\alpha_g$ | $\varepsilon_g$ | $c_g$ | $d_g$ | $\nu_g$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $(27,3)$ | $4096$ | $1120$ | $47357067/50000000$ | $185321/12500000$ | $829/500$ | $40749/10000$ | $73909/20000$ |
| $(27,7)$ | $4096$ | $1120$ | $2916773/3125000$ | $737753/50000000$ | $331/200$ | $10163/2500$ | $9219/2500$ |
| $(27,15)$ | $16384$ | $719$ | $89996121/100000000$ | $579883/100000000$ | $899/500$ | $1021/500$ | $2819/1000$ |
| $(28,1)$ | $4096$ | $1142$ | $24662567/25000000$ | $1567631/100000000$ | $16739/10000$ | $5289/1250$ | $7579/2000$ |
| $(28,3)$ | $4096$ | $1142$ | $23389547/25000000$ | $187641/12500000$ | $8187/5000$ | $10351/2500$ | $9269/2500$ |
| $(28,7)$ | $16384$ | $758$ | $90106921/100000000$ | $580901/100000000$ | $1773/1000$ | $21/10$ | $2823/1000$ |

除 $(27,15),(28,7)$ 用 $W_g(\mathsf J_{512})<\alpha_g$ 外，其余组均由逆序保留 $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_Ke\le W_g(\mathsf J_K)<\alpha_g$；不声称绝对代价替代量 $W_g(\mathsf J_M)$ 单调。相位无关常数用上表的维数对应行。

相位无关 Abel 尾界给出 $y^{\top}(A-A_M)y\le(U_\mu/M+R_{\mathrm{glob}}/[M(M+1)])\lVert y\rVert^2$。因此对每组盒内的所有误差与整数 $M\ge512$，

$$
\mathcal F_M^g(e)<\alpha_g+\nu_g^2\left(\frac{\overline U}{M}+\frac{\overline R_{\mathrm{tail}}}{M(M+1)}\right)\qquad(e\in\mathcal B_g).
$$

| $g$ | 充分截止 $M_g$ | $M_g$ 处的预算 | 严格小于 |
| --- | --- | --- | --- |
| $(27,3)$ | $1509$ | $9114257558000137/9114360000000000$ | $0.99998877<1$ |
| $(27,7)$ | $1196$ | $14202059866343/14202500000000$ | $0.99996902<1$ |
| $(27,15)$ | $512$ | $8691237116879/8755200000000$ | $0.99269430<1$ |
| $(28,1)$ | $6413$ | $1282799581603/1282800000000$ | $0.99999968<1$ |
| $(28,3)$ | $1301$ | $76229868319/76230468750$ | $0.99999213<1$ |
| $(28,7)$ | $512$ | $2912603073217/2918400000000$ | $0.99801367<1$ |

仅两个标量倒数随 $M$ 递减，不声称完整误差单调。每组对所有整数 $M\ge M_g$、整盒误差均有表中界；实际误差的集合归属给出同样的实际方向保证。$1509,1196,6413,1301$ 都是充分截止，未证最小。$K=27$ 的三次组 $28\le M\le1508$、七阶组 $28\le M\le1195$，以及 $K=28$ 的一阶组 $29\le M\le6412$、三次组 $29\le M\le1300$ 仍未分类；在这些上端点得到大于一的充分上预算不是失败证明。$(27,15)$ 和 $(28,7)$ 的尾部自 $512$ 起受控。

**两个精化组的全部有限截止。** 两个小于一的端点不代替整盒证明。对 $g=(27,15),(28,7)$，取 $N=8192$、$d_M=y_M^g-y_N^g$；展开完整误差后再用 $A^{-1}\preceq\mathsf J_N$ 与 $\widehat q_g=A_Ny_N^g$：

$$
\begin{aligned}
\mathcal F_M^g(e)&\le C_M:=W_g(\mathsf J_N)+2\sum_i\omega_{g,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^g)^{\top}\mu y_M^g}{N}+\frac{R_N\lVert y_M^g\rVert^2}{N(N+1)}\qquad(K\le M\le511,\ e\in\mathcal B_g).
\end{aligned}
$$

$(27,15)$ 的全部 $485$ 个预算均向外包围，唯一最大充分预算在 $M=28$，位于 $(0.9994514068,0.9994514069)$；$W_g(\mathsf J_{8192})$ 位于 $(0.8989284790,0.8989284791)$。$(28,7)$ 的全部 $484$ 个预算也均向外包围，唯一最大充分预算同在 $M=28$，位于 $(0.9993947153,0.9993947154)$；其参考核全部为正，完整绝对代价等于 $b_g^{\top}\mathsf J_{8192}b_g$，位于 $(0.9000907203,0.9000907204)$。每个有序核代价、线性绝对代价和混合项均保留；这不指定实际误差极值。

合并各自的无限尾部，$(27,15)$ 对所有整数 $M\ge27$ 的整盒完整平方方向误差小于 $0.99945141<1$，$(28,7)$ 对所有整数 $M\ge28$ 则小于 $0.99939472<1$。新中点消除了自身首截止障碍，旧中点的反例仍成立。

**算术证据的范围。** 各组的有限输入由本节定义完全确定：每个二十七函数组有 $52$ 个分量矩、$229$ 个质量与 $52441$ 个有序核条目，每个二十八函数组有 $54$ 个、$241$ 个与 $58081$ 个。先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部矩并核对 $b_g=Z\omega_g$；再由原生有限 Gram 和求逆，以向外舍入的区间运算包围端点夹逼、短见证、全部有限预算与中心逆区间输入；相位常数由短周期的精确枚举得到。

上面的严格小数界都由这组有限计算给出，解析恒等式、集合归属与矩阵不等式由前文论证负责。这些是手工数学证书，不是 Lean 验证。

中心逆区间和周期尾界给出表中 $(28,3)$ 组在 $1301$ 处的完整预算，而 $1300$ 处同一充分预算为 $81315945126997/81312500000000>1$，不证明该截止失败。

每个失败见证都是共同可测选择包络中的合成端点，未被等同于实际矩误差；首截止失败不能外推到全部更大截止。所有旧组保留原中点与结论。这些固定空间计算不证明增长维数的稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH；另有的冻结经典 RH 定理在此未用。

## 二十九函数：包络宽度、精确障碍与倒数细化 {#sec-appm-nyman-k29-minimax-obstruction}

前面的首截止失败仍能由更大截止修复。一阶 $\Phi_{29}$ 包络的障碍更强：固定这一个包络后，即使自由选择中心，最坏平方误差也严格大于一。下面先证明其精确最优值，再比较六十三阶与一百二十七阶倒数：前者使充分截止恢复存在，后者使每个可逆截止的整盒误差都小于一。一阶包络的最优值为

$$
\min_{y\in\mathbb R^{28}}\max_{e\in\mathcal B}\mathcal F_y(e)=E_\infty:=b^{\top}A^{-1}b,\qquad5.69524165<E_\infty<5.69541758.
$$

这里 $\mathcal F_y(e)=(Ay-\widehat q-e)^{\top}A^{-1}(Ay-\widehat q-e)$，唯一最优中心为 $y_*=A^{-1}\widehat q$。把误差集 $\mathcal B$ 换成下述共同可测选择集 $\mathcal C$，等式与唯一中心仍成立。这是**手工推导，未在 Lean 中形式化**，不是实际矩误差的下界。

**只加入一个新倒数因子。** 保留上节的 $S_{28},H_{28,7}^{\pm},P_k,R_k,G^{\pm}$：$\Phi_{27}$ 用十五阶，$\Phi_{28}$ 用七阶，其他继承因子不变。定义

$$
\begin{aligned}
f=\Phi_{29}=P_{29}&=\sum_{j=0}^{28}x^j,\quad z=1-f/29\in[0,28/29],\quad h^-=(1+z)/29,\quad h^+=h^-+z^2,\\
fh^-&=1-z^2,\quad fh^+-1=(f-1)z^2\ge0,\\
S_{29}&=S_{28}\Phi_{29},\quad H^{\pm}=H_{28,7}^{\pm}h^{\pm},\quad H^-\le1/S_{29}\le H^+,\quad Q_k=R_kS_{29}/P_k\quad(2\le k\le29).
\end{aligned}
$$

$1\le f\le29$ 保证所有倒数界成立；但在 $x=0$，新因子给出的区间已经是 $[57/841,1]$。正的倒数包络仍可能太宽。$S_{29}$ 的次数为 $269$，$Q_k$ 的次数为 $268$，$S_{29}(1)=2329089562800$。定义

$$
\begin{aligned}
L&=\tfrac12t(1+t+2t^2)G^-(t)H^-(t^4),\quad U=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^+(t^4),\\
D&=(U-L)/2,\quad m=(U+L)/2,\quad b=\int_0^1 4t^3D(t)Q(t^4)\,dt,\quad\widehat q=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

完整雅可比仍为 $4t^3$。$H^-,H^+$ 的次数为 $3273,3542$；$D,m$ 的次数为 $14183$，分量被积式次数至多 $15258$。全部 $56$ 个分量矩重新计算，原有 $27$ 个中点坐标全部改变。取 $\beta_i(x)=\binom{268}{i}x^i(1-x)^{268-i}$、$Q=Z\beta$，并定义

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le268),\quad b=Z\omega,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\rho(t)\,dt:\rho\text{ 可测},\ |\rho|\le1\text{ a.e.}\right\},\quad\mathcal B=\{Z\eta:|\eta_i|\le\omega_i\}.
\end{aligned}
$$

全部 $269$ 个幂矩和 $269$ 个正质量也重新计算。由逐点上下界，将实际标量误差除以 $D$，在 $D=0$ 处置零，得到 $q-\widehat q\in\mathcal C\subseteq\mathcal B$；常数选择 $\rho=\pm1$ 给出 $\pm b\in\mathcal C$。这些合成端点不必等于实际误差。

**一个坐标就排除所有中心。** 对 $k=2,\ldots,29$ 令 $v_j=((j\bmod k)/k)_k$，$A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$，$A=\lim A_M$。首 $28$ 行的行列式为 $1/29$，故恰好整数 $M\ge29$ 可逆。沿用的是 $\sum_kc_k/k=1$ 的仿射归一化，不是单位 Hilbert 范数。精确矩给出 $b_2>7/10$，而

$$
A_{22}=\tfrac14\sum_{j\text{ 奇}}\frac1{j(j+1)}<\tfrac14,\quad w=\tfrac{14}5e_2,\quad E_\infty\ge2w^{\top}b-w^{\top}Aw>\tfrac{49}{25}>1.
$$

将两个完整误差取平均，混合项恰好抵消；没有在任何一个误差中丢弃混合项：

$$
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2=\mathcal F_y(0)+E_\infty\ge E_\infty.
$$

因此任何中心都无法对整个包络保证平方误差小于一，特别包括所有 $\mathsf J_M\widehat q$，$M\ge29$。这一步不需要周期尾估计。

**正的极限核给出精确最优值。** 为得到开头的窄区间和匹配的上界，枚举全部 $406$ 对原生剩余类，周期至多 $812$。CRT 均值与保留有限边界项的 Abel 求和给出

$$
\begin{aligned}
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},\quad N=4096,\quad R=\frac{1015245095292391}{11097426740400},\\
A_\pm&=A_N+\mu/N\pm\frac R{N(N+1)}I,\quad A_-\preceq A\preceq A_+,\quad L_+=A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}=L_-.
\end{aligned}
$$

有限边界项消失的理由及行和到 Loewner 序的步骤见[周期尾部证明](appendix-m-nyman-finite-gram-tails.md#sec-appm-nyman-k25-seventh-order-certificate)。两个夹逼矩阵各有 $28$ 个已认证的正 LDL 枢轴。于是 $b^{\top}L_+b\le E_\infty\le b^{\top}L_-b$，给出开头严格有理小数界。令 $H_\pm=Z^{\top}L_\pm Z$；对中心逆区间作标量极化，逐项得到

$$
(Z^{\top}A^{-1}Z)_{ij}\ge\frac{(H_+)_{ij}+(H_-)_{ij}-\sqrt{((H_-)_{ii}-(H_+)_{ii})((H_-)_{jj}-(H_+)_{jj})}}2>1.88996929.
$$

全部 $72361$ 个有序系数都满足此下界。极化使用 $-(L_--L_+)/2\preceq A^{-1}-(L_++L_-)/2\preceq(L_--L_+)/2$，再优化标量参数；不对不交换矩阵取平方来推序。因而对任意 $|\eta_i|\le\omega_i$，保留全部有序二次代价得到

$$
(Z\eta)^{\top}A^{-1}(Z\eta)\le\sum_{i,j}(Z^{\top}A^{-1}Z)_{ij}\omega_i\omega_j=b^{\top}A^{-1}b.
$$

在 $y_*$ 处，$\mathcal F_{y_*}(e)=e^{\top}A^{-1}e$，且 $\eta=\pm\omega$ 取等；上一段的平均式给出所有中心的下界，故极小极大值恰为 $E_\infty$。其他中心满足 $\mathcal F_y(0)>0$，因此最优中心唯一。由于 $\pm b\in\mathcal C\subseteq\mathcal B$，同一证明适用于共同可测选择集。允许复中心也无改善：其虚部增加非负项 $(\operatorname{Im}y)^{\top}A(\operatorname{Im}y)$。

首截止的完整端点夹逼为

| 量 | 严格区间 |
| --- | --- |
| $b^{\top}\mathsf J_{29}b$ | $(6.02188046,6.02188047)$ |
| $\mathcal F_{\mathsf J_{29}\widehat q}(-b)$ | $(6.52488182,6.52524250)$ |
| $\mathcal F_{\mathsf J_{29}\widehat q}(b)$ | $(5.14102764,5.14207808)$ |

首截止的全部 $72361$ 个核系数非负，最小值为 $2$，所以第一行也等于完整绝对系数代价；真正控制任意中心的是上面的极小极大论证，而非单独的锚能量。

**证据范围。** 各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $56$ 个分量矩与 $269$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $72361$ 个核条目求出两个端点夹逼、能量界与全部极限核系数下界，以向外舍入的区间运算定出所列严格小数界。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

**六十三阶倒数：首截止仍失败，整个新误差盒最终受控。** 保持同一个 $S_{29},Q,Z,A_M,A$，只把一阶 $\Phi_{29}$ 倒数换成

$$
\begin{aligned}
h_{63}^-&=\tfrac1{29}\sum_{j=0}^{63}z^j,\quad h_{63}^+=h_{63}^-+z^{64},\quad H_{63}^{\pm}=H_{28,7}^{\pm}h_{63}^{\pm},\\
fh_{63}^-&=1-z^{64},\quad fh_{63}^+-1=(f-1)z^{64}\ge0.
\end{aligned}
$$

仍保留三次 $\Phi_{20},\Phi_{21},\Phi_{22},\Phi_{26}$、六十三阶 $P_{23}$、一阶 $\Phi_{24}$、七阶 $\Phi_{25}$、十五阶 $\Phi_{27}$、七阶 $\Phi_{28}$、所有更早因子与原求积包络。按上式重新定义 $L_{63},U_{63},D_{63},m_{63},b_{63},\widehat q_{63},\omega_{63},\mathcal C_{63},\mathcal B_{63}$，保留完整雅可比 $4t^3$。新 $H_{63}^-,H_{63}^+$ 次数为 $5009,5278$，$D_{63},m_{63}$ 次数为 $21127$，分量被积式次数至多 $22202$。全部 $56$ 个分量矩、$269$ 个幂矩和 $269$ 个正 Bernstein 质量重新计算，$28$ 个中点坐标全部改变；不复用一阶组的矩值。

令 $y_M^{63}=\mathsf J_M\widehat q_{63}$、$u=\widehat q_{63}+e$，定义完整平方误差

$$
\mathcal F_M^{63}(e)=(Ay_M^{63}-u)^{\top}A^{-1}(Ay_M^{63}-u).
$$

逐点包络仍给出 $q-\widehat q_{63}\in\mathcal C_{63}\subseteq\mathcal B_{63}$ 及 $\pm b_{63}\in\mathcal C_{63}$。沿用同维度的 $N=4096$ Gram 夹逼，对新中点和端点重新计算完整混合项，得到

| 量 | 严格区间 |
| --- | --- |
| $b_{63}^{\top}\mathsf J_{29}b_{63}$ | $(0.94306267,0.94306268)$ |
| $\mathcal F_{29}^{63}(-b_{63})$ | $(1.01182258,1.01192870)$ |
| $\mathcal F_{29}^{63}(b_{63})$ | $(0.86148027,0.86174695)$ |

首截止全部 $72361$ 个有序核系数仍为正，最小值为 $2$。第一行等于完整绝对系数代价，但不能控制后两行的完整误差；首截止的负合成端点仍超过一。两个端点都未被等同于实际矩误差。

**覆盖无限多个截止的完整预算。** 对此新误差盒定义 $W_{63}(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{63,i}\omega_{63,j}$。在 $\mathsf J_{512}$ 处，全部 $72361$ 个有序系数也严格为正，因此

$$
e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_{512}e\le W_{63}(\mathsf J_{512})=b_{63}^{\top}\mathsf J_{512}b_{63}<\alpha:=\frac{1426927}{1562500}
\quad(M\ge512,\ e\in\mathcal B_{63}).
$$

对全部 $406$ 对剩余类重新枚举周期前缀，保留有限 Abel 边界项到取极限，给出与包络无关的同维度常数

$$
\begin{aligned}
R_{\mathrm{glob}}&=\frac{22792793367916823}{188656254586800}<121,\quad U_\mu=\frac{90894191138057}{14582125958400}<\frac{156}{25},\\
0\preceq A-A_M&\preceq\frac\mu M+\frac{R_{\mathrm{glob}}}{M(M+1)}I
\preceq\left(\frac{U_\mu}M+\frac{R_{\mathrm{glob}}}{M(M+1)}\right)I.
\end{aligned}
$$

为统一控制新中点的所有后续中心，令

$$
\begin{aligned}
B&=\sum_{k=2}^{29}\left(\frac{k-1}{k}\right)^2,\quad L_0=(A_{16384}+(B/16384)I)^{-1},\\
\mathcal D_0&=\mathsf J_{512}-L_0,\quad c=(\mathsf J_{512}+L_0)\widehat q_{63}/2,\quad
L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}\quad(M\ge512).
\end{aligned}
$$

前面的标量极化证明适用于这一个新中点，给出

$$
\lVert y_M^{63}-c\rVert^2\le\tfrac14\lVert\mathcal D_0\rVert\widehat q_{63}^{\top}\mathcal D_0\widehat q_{63}.
$$

外向区间输入允许以下有理上界，因而读者可用两次有号平方核对中心范数预算：

$$
\begin{aligned}
\lVert c\rVert^2&<C:=\frac{31739205361}{10000000000},\quad
\widehat q_{63}^{\top}\mathcal D_0\widehat q_{63}<\varepsilon:=\frac{3009933}{500000000},\\
\lVert\mathcal D_0\rVert&\le\max_k\sum_l|\mathcal D_{0,kl}|<R_0:=\frac{450935763}{500000},\quad\nu=\frac{14733}{5000},\\
s&=\nu^2-C-R_0\varepsilon/4>0,\quad s^2>CR_0\varepsilon,\quad
\lVert y_M^{63}\rVert<\sqrt C+\tfrac12\sqrt{R_0\varepsilon}<\nu.
\end{aligned}
$$

这里的平方只作用于非负标量；没有对不交换矩阵平方推序。最后保留完整误差恒等式

$$
e^{\top}\mathsf J_Me+(y_M^{63})^{\top}(A-A_M)y_M^{63}-\mathcal F_M^{63}(e)
=(\widehat q_{63}+e)^{\top}(\mathsf J_M-A^{-1})(\widehat q_{63}+e)\ge0.
$$

于是对每个整数 $M\ge644$、每个 $e\in\mathcal B_{63}$，

$$
\mathcal F_M^{63}(e)<\alpha+\nu^2\left(\frac{156}{25M}+\frac{121}{M(M+1)}\right)
\le\frac{17305606146827}{17307500000000}<0.99989058<1.
$$

该标量主项随截止增大而减小；不需要实际误差单调性。整数 $30\le M\le643$ 仍未分类；$644$ 是这组充分预算的截止，不是实际最小成功截止。相同预算在 $643$ 大于一只说明此检验不足，不能证明该处失败。

**细化为何能解除旧的全中心障碍。** 一阶与六十三阶组共用 $Q=Z\beta$，倒数嵌套给出 $L\le L_{63}\le U_{63}\le U$。令 $a=L_{63}-L\ge0$、$d=U-U_{63}\ge0$，则

$$
\begin{aligned}
D-D_{63}&=(a+d)/2,\quad m_{63}-m=(a-d)/2,\quad|m_{63}-m|\le D-D_{63},\\
\delta_i&=\int_0^1 4t^3(m_{63}-m)\beta_i(t^4)\,dt,\quad|\delta_i|\le\omega_i-\omega_{63,i},\quad
\widehat q_{63}-\widehat q=Z\delta,\\
\widehat q_{63}+\mathcal B_{63}&\subseteq\widehat q+\mathcal B.
\end{aligned}
$$

最后一步对任意新盒系数 $\eta$ 取旧盒系数 $\delta+\eta$。这是平移后的不确定集包含关系，解释了为何缩小包络可以恢复充分截止；不比较改变中点后的完整误差。一阶的极小极大区间 $(5.69524165,5.69541758)$ 继续只适用于原一阶包络。

**六十三阶组的证据范围。** 各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $56$ 个分量矩与 $269$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $72361$ 个核条目求出端点夹逼、$\mathsf J_{512}$ 处的核代价与中心逆区间输入，以向外舍入的区间运算定出所列严格小数界。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

**一百二十七阶倒数：每个可逆截止的整盒保证。** 再细化同一个因子，保持 $S_{29},Q,Z,A_M,A$ 与所有继承倒数和求积包络不变：

$$
\begin{aligned}
h_{127}^-&=\tfrac1{29}\sum_{j=0}^{127}z^j,\quad h_{127}^+=h_{127}^-+z^{128},\quad H_{127}^{\pm}=H_{28,7}^{\pm}h_{127}^{\pm},\\
fh_{127}^-&=1-z^{128},\quad fh_{127}^+-1=(f-1)z^{128}\ge0,\\
a&=h_{127}^--h_{63}^-=\tfrac1{29}\sum_{j=64}^{127}z^j\ge0,\quad h_{63}^+-h_{127}^+=(f-1)a\ge0.
\end{aligned}
$$

按本节积分式重建 $L_{127},U_{127},D_{127},m_{127},b_{127},\widehat q_{127},\omega_{127},\mathcal C_{127},\mathcal B_{127}$，保留 $4t^3$；令 $y_M^{127}=\mathsf J_M\widehat q_{127}$，以此中点定义完整误差 $\mathcal F_M^{127}$。新倒数产品次数为 $6801,7070$，半宽与中点次数为 $28295$，分量被积式次数至多 $29370$。全部 $56$ 个分量矩、$269$ 个幂矩及 $269$ 个正 Bernstein 质量重新计算，$28$ 个中点坐标全部改变。逐点包络给出 $q-\widehat q_{127}\in\mathcal C_{127}\subseteq\mathcal B_{127}$；前述平移盒证明适用于这次嵌套，得 $\widehat q_{127}+\mathcal B_{127}\subseteq\widehat q_{63}+\mathcal B_{63}$。这不转移旧中心的误差结论。

首截止的锚能量与完整端点分别满足

| 量 | 严格区间 |
| --- | --- |
| $b_{127}^{\top}\mathsf J_{29}b_{127}$ | $(0.93097995,0.93097996)$ |
| $\mathcal F_{29}^{127}(-b_{127})$ | $(0.9991270556,0.9992311314)$ |
| $\mathcal F_{29}^{127}(b_{127})$ | $(0.8499605963,0.8502224997)$ |

端点夹逼使用 $N=4096$ 的正定相位夹逼，并保留完整混合项。两个小于一的端点并不证明整盒受控；下面单独控制每个盒内误差。

对新质量定义 $W_{127}(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{127,i}\omega_{127,j}$。取 $N=8192$、$d_M=y_M^{127}-y_N^{127}$，按前述固定参考展开得到

$$
\begin{aligned}
\mathcal F_M^{127}(e)&\le C_M:=W_{127}(\mathsf J_N)+2\sum_i\omega_{127,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^{127})^{\top}\mu y_M^{127}}N+\frac{R_N\lVert y_M^{127}\rVert^2}{N(N+1)}
\quad(29\le M\le1023,\ e\in\mathcal B_{127}).
\end{aligned}
$$

相位行和常数 $R_N$ 来自保留边界项的周期 Abel 证明。全部 $995$ 个完整五项预算都向外包围；唯一最大充分预算在 $M=29$，位于 $(0.9992018921,0.9992018922)$。每个有序核系数的绝对代价和线性混合代价均保留，未把充分预算的最大值当作实际误差最大值，也未声称端点使完整二次式最大。

对无限尾部，重新取 $\mathcal D_0=\mathsf J_{1024}-L_0$、$c=(\mathsf J_{1024}+L_0)\widehat q_{127}/2$，其中 $L_0=(A_{16384}+(B/16384)I)^{-1}$。同一标量极化论证与行和界给出

$$
\begin{aligned}
\lVert y_M^{127}\rVert&\le\sqrt{c^{\top}c}+\tfrac12\sqrt{\lVert\mathcal D_0\rVert\widehat q_{127}^{\top}\mathcal D_0\widehat q_{127}}<\nu_{127}:=\frac{34931}{12500},\\
e^{\top}\mathsf J_Me&\le W_{127}(\mathsf J_{1024})<\alpha_{127}:=\frac{90090813}{100000000}
\quad(M\ge1024,\ e\in\mathcal B_{127}).
\end{aligned}
$$

在 $\mathsf J_{29},\mathsf J_{8192},\mathsf J_{1024}$ 处分别认证全部 $72361$ 个有序核系数为正，才将相应绝对代价等同于 $b_{127}^{\top}Jb_{127}$。保留完整误差恒等式与同维度周期常数，得到对所有整数 $M\ge1024$、所有 $e\in\mathcal B_{127}$ 的递减标量主项

$$
\mathcal F_M^{127}(e)<\alpha_{127}+\nu_{127}^2\left(\frac{156}{25M}+\frac{121}{M(M+1)}\right)
\le\frac{155700812237437}{164000000000000}<0.94939520.
$$

这里控制整个无限尾部，不以有限抽样代替。与有限预算合并，得到

$$
\mathcal F_M^{127}(e)<0.99920190<1\qquad(M\ge29,\ M\in\mathbb Z,\ e\in\mathcal B_{127}).
$$

实际矩误差的集合归属给出同一方向保证。新包络与新中点消除了自身首截止障碍；六十三阶在首截止的失败与 $30\le M\le643$ 未分类区间仍按原中点保持。

**一百二十七阶组的证据范围。** 各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $56$ 个分量矩与 $269$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $72361$ 个核条目求出两个完整端点、全部 $995$ 个五项预算与无限尾界输入，以向外舍入的区间运算定出所列严格小数界。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

一阶障碍与两个细化组都不把合成端点当作实际误差下界。先前各组保留各自中点与结论。论证不使用另有的冻结 RH 定理，不否定 Nyman 路线，也不证明增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH。

## 三十个函数：有号倒数与全中心障碍 {#sec-appm-nyman-k30-minimax-obstruction}

二十九函数的一百二十七阶包络在每个可逆截止都受控，但这不保证增加一个方向后仍成功。保持该组所有继承因子，令 $S_{30}=S_{29}\Phi_{30}$，对 $2\le k\le30$ 重新定义 $Q_k=R_kS_{30}/P_k$ 及原生 Gram 矩阵。新的包络仍为正，却宽到任何中心都不能使整个误差集合的平方方向误差小于一。以下是**手工推导，未在 Lean 中形式化**；它约束这个包络，不给出实际矩误差的下界。

**先处理可能为负的展开变量。** 在 $0\le x\le1$ 上，

$$
\begin{aligned}
f&=\Phi_{30}=1+x-x^3-x^4-x^5+x^7+x^8,\quad z=1-f,\\
(\text{degree-eight Bernstein coefficients of }f)&=(1,9/8,5/4,19/14,99/70,19/14,15/14,1/2,1).
\end{aligned}
$$

Bernstein 基非负且和为一，因此 $1/2\le f\le99/70$，$-29/70\le z\le1/2$。不能假设 $z\ge0$：例如 $z(1/2)=-75/256$。取

$$
\begin{aligned}
h^-&=1+z=2-f\ge41/70>0,\quad h^+=h^-+2z^2,\\
fh^-&=1-z^2,\quad fh^+-1=(2f-1)z^2\ge0,\quad h^-\le1/f\le h^+.
\end{aligned}
$$

将 $H_{127}^{\pm}$ 乘以这两个新因子，得 $H_{30}^{\pm}=H_{127}^{\pm}h^{\pm}$。仍保留三次 $\Phi_{20},\Phi_{21},\Phi_{22},\Phi_{26}$、六十三阶 $P_{23}$、一阶 $\Phi_{24}$、七阶 $\Phi_{25}$、十五阶 $\Phi_{27}$、七阶 $\Phi_{28}$、一百二十七阶 $\Phi_{29}$、所有更早因子及原求积包络。按二十九函数节的积分式，以新 $H_{30}^{\pm},Q$ 重建 $L,U,D=(U-L)/2,m=(U+L)/2,b,\widehat q$，保留雅可比 $4t^3$。$S_{30},Q_k$ 次数为 $277,276$；倒数产品次数为 $6809,7086$，$D,m$ 次数为 $28359$，分量被积式次数至多 $29466$。全部 $58$ 个分量矩重新计算，$28$ 个继承中点坐标全部改变。

令 $\beta_i(x)=\binom{276}{i}x^i(1-x)^{276-i}$、$Q=Z\beta$，重新计算全部 $277$ 个幂矩及正质量，并定义

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le276),\quad b=Z\omega,\\
\mathcal B&=\{Z\eta:|\eta_i|\le\omega_i\},\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\rho(t)\,dt:\rho\text{ measurable},\ |\rho|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

连续性、$D\ge0$ 及 $D(0)>0$ 给出每个质量严格为正。将实际标量偏差在 $D>0$ 处除以 $D$，在 $D=0$ 处置零，得 $q-\widehat q\in\mathcal C\subseteq\mathcal B$；常函数 $\rho=\pm1$ 给出 $\pm b\in\mathcal C$。

**完整误差与最优中心。** 现在原生 Gram 矩阵的维数为 $29$，不能与二十九函数组混用。令

$$
v_j=((j\bmod k)/k)_{k=2}^{30},\quad
A_M=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},\quad A=\lim_M A_M,\quad\mathsf J_M=A_M^{-1}.
$$

前述行差与余子式符号论证给出首 $29$ 行行列式为 $1/30$，因此恰在正整数 $M\ge30$ 时 $A_M\succ0$。仍用仿射归一化 $\sum_kc_k/k=1$，并非单位 Hilbert 范数。对任意 $y\in\mathbb R^{29}$、$u=\widehat q+e$，保留完整误差

$$
\begin{aligned}
\mathcal F_y(e)&=(Ay-u)^{\top}A^{-1}(Ay-u)
=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
&=\mathcal F_y(0)+E_\infty,\quad E_\infty=b^{\top}A^{-1}b.
\end{aligned}
$$

两个端点的平均使混合项精确抵消，并未从某一个端点丢去混合项。因此 $E_\infty>1$ 已足以排除每个中心的整盒小于一保证。以下正核计算还给出精确最优值。

枚举全部 $435$ 对原生剩余类，周期至多 $870$，用前述保留有限边界项的周期 Abel 证明重新计算

$$
\begin{aligned}
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},\quad
N=4096,\quad R=\frac{1065242884573831}{11097426740400},\\
A_\pm&=A_N+\mu/N\pm\frac{R}{N(N+1)}I,\quad A_-\preceq A\preceq A_+,\\
L_+&=A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}=L_-.
\end{aligned}
$$

两端各有 $29$ 个向外认证的正 LDL 枢轴。令 $H_\pm=Z^{\top}L_\pm Z$。与二十九函数节相同的中心化标量极化给出

$$
(Z^{\top}A^{-1}Z)_{ij}\ge
\frac{(H_+)_{ij}+(H_-)_{ij}-\sqrt{((H_-)_{ii}-(H_+)_{ii})((H_-)_{jj}-(H_+)_{jj})}}2>1.89132674.
$$

全部 $76729$ 个有序系数逐项满足此下界；这里不通过对不交换矩阵平方推序。核系数为正，故对每个 $|\eta_i|\le\omega_i$，

$$
(Z\eta)^{\top}A^{-1}(Z\eta)
\le\sum_{i,j}(Z^{\top}A^{-1}Z)_{ij}\omega_i\omega_j
=E_\infty,
$$

且 $\eta=\pm\omega$ 取等。取 $y_*=A^{-1}\widehat q$，此时 $\mathcal F_{y_*}(e)=e^{\top}A^{-1}e$。与端点平均恒等式合并得

$$
\min_{y\in\mathbb R^{29}}\max_{e\in\mathcal B}\mathcal F_y(e)
=\min_{y\in\mathbb R^{29}}\sup_{e\in\mathcal C}\mathcal F_y(e)
=E_\infty,\qquad1.02769956<E_\infty<1.02774986.
$$

其他中心满足 $\mathcal F_y(0)>0$，故 $y_*$ 唯一。这个全中心障碍包含所有整数 $M\ge30$ 的截止中心 $\mathsf J_M\widehat q$，无需逐截止扫描；它仍不说明实际矩误差超过一。

**首截止的完整端点。** 令 $y=\mathsf J_{30}\widehat q$、$u=\widehat q\pm b$。使用同一夹逼，

$$
y^{\top}A_-y-2y^{\top}u+u^{\top}L_+u
\le\mathcal F_y(\pm b)
\le y^{\top}A_+y-2y^{\top}u+u^{\top}L_-u.
$$

| 量 | 严格区间 |
| --- | --- |
| $b^{\top}\mathsf J_{30}b$ | $(1.06001982,1.06001983)$ |
| $\mathcal F_{\mathsf J_{30}\widehat q}(-b)$ | $(1.13673631,1.13688555)$ |
| $\mathcal F_{\mathsf J_{30}\widehat q}(b)$ | $(0.98103612,0.98137905)$ |

首截止全部 $76729$ 个核系数为正，精确最小值为 $2$；第一行也等于完整绝对系数代价。后两行保留完整混合项，不能用第一行替代。

**细化方向与证据范围。** 对奇数 $r$，令 $h_r^-=\sum_{j=0}^rz^j>0$、$h_r^+=h_r^-+2z^{r+1}$。由于 $r+1$ 为偶数且 $|z|\le1/2$，这两个因子仍包围 $1/f$。对 $s=2r+1$，有 $a=h_s^--h_r^-=z^{r+1}h_r^-\ge0$ 及 $h_r^+-h_s^+=(2f-1)a\ge0$。因此奇数阶包络在有号 $z$ 上仍嵌套，但这并不认证三次或更高阶的数值成功，也不转移改变中点后的完整误差结论。

各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $58$ 个分量矩与 $277$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $76729$ 个核条目求出两个完整端点、能量夹逼与全部极限核系数下界，以向外舍入的区间运算定出所列严格小数界。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

**三次倒数：首截止仍失败，下一截止起整盒受控。** 上面的障碍属于一阶包络。现在只细化 $\Phi_{30}$，保持 $S_{30},Q,Z,A_M,A$、一百二十七阶 $\Phi_{29}$ 及所有继承因子与求积包络不变。取

$$
\begin{aligned}
h_3^-&=1+z+z^2+z^3=(1+z)(1+z^2)>0,\\
h_3^+&=h_3^-+2z^4,\\
fh_3^-&=1-z^4,\\
fh_3^+-1&=(2f-1)z^4\ge0.
\end{aligned}
$$

因此 $h_3^-\le1/f\le h_3^+$。令 $a=z^2(1+z)\ge0$，则 $h_3^--h^-=a$、$h^+-h_3^+=(2f-1)a\ge0$；有号展开变量不破坏嵌套。令 $H_{30,3}^{\pm}=H_{127}^{\pm}h_3^{\pm}$，按本节积分式重建 $L_3,U_3,D_3,m_3,b_3,\widehat q_3,\omega_3,\mathcal C_3,\mathcal B_3$，保留 $4t^3$。倒数产品次数为 $6825,7102$，$D_3,m_3$ 次数为 $28423$，分量被积式次数至多 $29530$。全部 $58$ 个分量矩、$277$ 个幂矩和 $277$ 个严格正质量重新计算，$29$ 个中点坐标全部改变。仍有 $b_3=Z\omega_3$ 及 $q-\widehat q_3\in\mathcal C_3\subseteq\mathcal B_3$。前述平移盒论证给出 $\widehat q_3+\mathcal B_3\subseteq\widehat q+\mathcal B$，但不转移旧中心的完整误差结论。

令 $y_M^3=\mathsf J_M\widehat q_3$，定义 $\mathcal F_M^3(e)=\mathcal F_{y_M^3}(e)$，其中完整误差式的中点也替换为 $\widehat q_3$。首截止有

| 量 | 严格区间 |
| --- | --- |
| $b_3^{\top}\mathsf J_{30}b_3$ | $(0.93937824,0.93937825)$ |
| $\mathcal F_{30}^3(-b_3)$ | $(1.00989323,1.00998419)$ |
| $\mathcal F_{30}^3(b_3)$ | $(0.86643080,0.86672754)$ |

首行小于一，负端点的完整误差仍大于一。端点下界来自 $N=4096$ 的完整 Gram／逆矩阵夹逼；其上界由下面 $M=30$ 的整盒预算收紧。$-b_3\in\mathcal C_3$ 是可容许的合成误差，不是实际矩误差的下界。

**保留混合项的有限预算。** 对新质量定义

$$
W_3(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_{3,i}\omega_{3,j}.
$$

取 $N=8192$、$d_M=y_M^3-y_N^3$。由 $A^{-1}\preceq\mathsf J_N$、$A_Ny_N^3=\widehat q_3$ 展开完整误差，再用保留边界项的周期 Abel 界，得对每个 $e\in\mathcal B_3$，

$$
\begin{aligned}
\mathcal F_M^3(e)&\le C_M^3:=W_3(\mathsf J_N)
+2\sum_i\omega_{3,i}|(Z^{\top}d_M)_i|+d_M^{\top}A_Nd_M\\
&\quad+\frac{(y_M^3)^{\top}\mu y_M^3}{N}
+\frac{R_N\lVert y_M^3\rVert^2}{N(N+1)},\\
R_N&=\frac{445122449131907}{4287642149700}.
\end{aligned}
$$

这里 $\mu$ 仍是本节 $k=2,\ldots,30$ 的原生均值矩阵，$R_N$ 依赖同一维度与相位；没有借用较低维组的常数。全部 $76729$ 个有序核绝对代价与线性混合代价均保留。逐个包围 $30\le M\le1023$ 的 $994$ 个五项预算：$C_{30}^3\in(1.0099841867,1.0099841868)$；其余 $993$ 个预算的唯一最大值在 $M=31$，满足

$$
0.9959017868<C_{31}^3<0.9959017869<0.99590179.
$$

预算超过一自身不是失败证明；首截止的失败由前述独立端点下界给出。有限扫描也不声称实际误差随截止单调。

**无限尾部。** 取 $N_0=16384$、$B_0=\sum_{k=2}^{30}((k-1)/k)^2$，令

$$
\begin{aligned}
L_0&=(A_{N_0}+(B_0/N_0)I)^{-1},\\
\mathcal D_0&=\mathsf J_{1024}-L_0,\\
y_c&=(\mathsf J_{1024}-\mathcal D_0/2)\widehat q_3.
\end{aligned}
$$

对所有 $M\ge1024$，有 $L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{1024}$。以 $R_0$ 表示 $\mathcal D_0$ 的最大绝对行和，中心化标量极化给出

$$
\lVert y_M^3\rVert\le\lVert y_c\rVert+\tfrac12\sqrt{R_0\widehat q_3^{\top}\mathcal D_0\widehat q_3}<\nu_3:=2.853941769.
$$

令 $T=\mathcal D_0/2-(\mathsf J_{1024}-\mathsf J_M)$，则 $y_M^3=y_c+T\widehat q_3$。由 $-\mathcal D_0/2\preceq T\preceq\mathcal D_0/2$ 控制 $T\widehat q_3$，不对不交换矩阵直接平方推序。以 $A_My_M^3=\widehat q_3$ 代入完整误差，混合项代数抵消后才使用 $A^{-1}\preceq\mathsf J_M$，得

$$
\begin{aligned}
\mathcal F_M^3(e)&\le e^{\top}\mathsf J_Me+(y_M^3)^{\top}(A-A_M)y_M^3\\
&<\alpha_3+\nu_3^2\left(\frac{U_\mu}{M}+\frac{R_*}{M(M+1)}\right),\\
W_3(\mathsf J_{1024})&<\alpha_3:=0.9105416451,\\
U_\mu&=\frac{47138310711529}{7228208988000},\\
R_*&=\frac{452098476967}{3373806060}.
\end{aligned}
$$

原生 $435$ 对剩余类的完整周期枚举（最大周期 $870$）给出 $U_\mu,R_*$。右端的标量主项递减；在 $M=1024$ 处已严格小于 $0.96345359$，故控制整个无限尾部。结合有限预算，

$$
\mathcal F_M^3(e)<0.99590179<1
\qquad(M\in\mathbb Z,\ M\ge31,\ e\in\mathcal B_3).
$$

因此对这组截止中心，$M=30$ 有整盒障碍，每个 $M\ge31$ 都有整盒小于一保证，没有中间未分类截止。实际矩误差的集合归属给出同一上界。一阶组的全中心障碍仍按原中点与原包络保持；三次组的极限核逐项为正，复用端点平均与极小极大论证得到

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_3}\mathcal F_y^3(e)
&=\min_y\sup_{e\in\mathcal C_3}\mathcal F_y^3(e)
=b_3^{\top}A^{-1}b_3,\\
0.90999993&<b_3^{\top}A^{-1}b_3<0.91004372,
\end{aligned}
$$

其中 $\mathcal F_y^3$ 使用新中点，唯一最优中心为 $A^{-1}\widehat q_3$。极限最优值小于一不保证首截止成功。

**三次组的证据范围。** 各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $58$ 个分量矩与 $277$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $76729$ 个核条目求出完整端点、全部 $994$ 个五项预算、极限核与无限尾界输入，以向外舍入的区间运算定出所列严格小数界。每个极限核系数严格大于 $1.89132674$，首截止核的精确最小值为 $2$。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

**七阶倒数：更窄的误差盒仍不能修复首截止。** 三次包络可从下一截止起控制整盒，却仍在首截止失败。只将 $\Phi_{30}$ 的倒数阶数提高到七，保留一百二十七阶 $\Phi_{29}$、全部继承因子、求积包络及原生矩阵，得到同一截止分类与更小的整盒上界。这仍是**手工推导，未在 Lean 中形式化**。沿用有号变量 $z=1-f\in[-29/70,1/2]$，取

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

这些恒等式证明 $h_7^-\le1/f\le h_7^+$ 及其在三次包络中的嵌套，不要求 $z\ge0$。令 $H_{30,7}^{\pm}=H_{127}^{\pm}h_7^{\pm}$，以同一积分式和完整 Jacobian $4t^3$ 重算 $L_7,U_7,D_7,m_7,b_7,\widehat q_7,\omega_7,\mathcal C_7,\mathcal B_7$。倒数产品次数为 $6857,7134$，$D_7,m_7$ 次数为 $28551$，分量被积式次数至多 $29658$。全部 $58$ 个分量矩、$277$ 个幂矩及 $277$ 个正 Bernstein 质量重新计算，$29$ 个中点坐标全部改变；仍有 $b_7=Z\omega_7$、$q-\widehat q_7\in\mathcal C_7\subseteq\mathcal B_7$ 及 $\pm b_7\in\mathcal C_7$。平移后的包含关系为 $\widehat q_7+\mathcal B_7\subseteq\widehat q_3+\mathcal B_3$，不能据此比较两个中点各自的实际误差。

令 $y_M^7=\mathsf J_M\widehat q_7$，以新中点定义 $\mathcal F_M^7$。其 Hilbert 空间目标仍是 $\rho_1(u)=\{1/u\}$：若 $w_e^7=T(e_1-Z_0A^{-1}(\widehat q_7+e))$，则

$$
\begin{aligned}
\mathcal F_M^7(e)&=\lVert T(e_1-Z_0y_M^7)-w_e^7\rVert_2^2,\\
q&=(TZ_0)^*\rho_1=\int_0^1 Q(x)K(x)/S_{30}(x)\,dx.
\end{aligned}
$$

只有 $e=q-\widehat q_7$ 时，$w_e^7$ 才是实际仿射极小范数方向。一般有限合成 Gram 投影公式可用于这个目标；以单位区间示性函数为目标的无约束 Nyman 有限壳问题不能直接代替它。首截止的完整计算给出

| 量 | 严格区间 |
| --- | --- |
| $b_7^{\top}\mathsf J_{30}b_7$ | $(0.93049321,0.93049322)$ |
| $\mathcal F_{30}^7(-b_7)$ | $(1.00056503,1.00065502)$ |
| $\mathcal F_{30}^7(b_7)$ | $(0.85793540,0.85822862)$ |

负端点下界由 $N=4096$ 的完整 Gram／逆矩阵夹逼给出，两端各有 $29$ 个正 LDL 枢轴；上界由完整首截止预算收紧。首截止核的 $76729$ 个系数均为正，精确最小值仍为 $2$，但小于一的锚能量并未消除合成端点障碍。这些端点不被认定为实际矩误差。

**同一完整预算，重新计算每一项。** 在三次组的五项式中替换为 $y_M^7,\omega_7$，记结果为 $C_M^7$、绝对核代价为 $W_7$。保持 $N=8192$、原生 $\mu,R_N$，保留全部 $76729$ 个有序核代价、线性混合项、Gram 位移和两个周期尾项。重新包围 $30\le M\le1023$ 的全部 $994$ 个预算，得到

$$
\begin{aligned}
1.0006550182&<C_{30}^7<1.0006550183<1.00065502,\\
0.9866752537&<C_{31}^7<0.9866752538<0.98667526,\\
C_M^7&<C_{31}^7\quad(32\le M\le1023),\\
W_7(\mathsf J_{8192})&<0.9013998763.
\end{aligned}
$$

因此全部 $993$ 个有限后续截止均受同一小于一的上界控制；充分预算的最大值不定位实际误差的极值。首截止失败依赖端点的严格下界，不依赖预算超过一。

**中心化逆区间仍覆盖整个无限尾部。** 保持 $L_0,\mathcal D_0,R_0,N_0=16384$，以新中点重算 $y_{c,7}=(\mathsf J_{1024}-\mathcal D_0/2)\widehat q_7$。同一标量极化论证给出

$$
\begin{aligned}
\lVert y_M^7\rVert&\le\lVert y_{c,7}\rVert+\tfrac12\sqrt{R_0\widehat q_7^{\top}\mathcal D_0\widehat q_7}<\nu_7:=2.837272066,\\
W_7(\mathsf J_{1024})&<\alpha_7:=0.9018521667,\\
\mathcal F_M^7(e)&<\alpha_7+\nu_7^2\left(\frac{U_\mu}{M}+\frac{R_*}{M(M+1)}\right)<0.95414781
\quad(M\ge1024,\ e\in\mathcal B_7).
\end{aligned}
$$

这里 $U_\mu,R_*$ 是三次组已完整枚举的同维原生常数。只有标量倒数因子递减；不声称完整误差单调，也不将不交换矩阵平方来推序。结合有限预算，精确截止分类为

$$
\begin{aligned}
1.00056503&<\mathcal F_{30}^7(-b_7)<1.00065502,\\
\mathcal F_M^7(e)&<0.98667526<1
\quad(M\in\mathbb Z,\ M\ge31,\ e\in\mathcal B_7).
\end{aligned}
$$

没有中间未分类截止。实际误差的集合归属将第二行转移到实际方向；第一行不给出实际误差下界。极限核仍逐项大于 $1.89132674$，故同一端点平均论证还给出

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_7}\mathcal F_y^7(e)
&=\min_y\sup_{e\in\mathcal C_7}\mathcal F_y^7(e)=b_7^{\top}A^{-1}b_7,\\
0.90131383&<b_7^{\top}A^{-1}b_7<0.90135712.
\end{aligned}
$$

唯一最优中心为 $A^{-1}\widehat q_7$；这个新误差盒的次单位极限半径仍未修复 $M=30$ 的截止中心，也不改变旧误差盒的全中心障碍。

**七阶组的证据范围。** 各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $58$ 个分量矩与 $277$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $76729$ 个核条目求出完整端点、全部 $994$ 个五项预算、极限核与无限尾界输入，以向外舍入的区间运算定出所列严格小数界。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

**细化继承因子：三次 $\Phi_{24}$ 使首截止也受控。** 首截止障碍并不要求继续提高新因子 $\Phi_{30}$ 的阶数。保持其七阶倒数、一百二十七阶 $\Phi_{29}$、七阶 $\Phi_{28}$、十五阶 $\Phi_{27}$、三次 $\Phi_{20},\Phi_{21},\Phi_{22},\Phi_{26}$、六十三阶 $\Phi_{23}$、七阶 $\Phi_{25}$、其余继承因子及两个原求积因子，只把 $\Phi_{24}$ 的倒数由一阶改成三次，已足以使新误差盒在每个可逆截止都满足完整平方误差小于一。这仍是**手工推导，未在 Lean 中形式化**。

在 $0\le x\le1$ 上，令

$$
\begin{aligned}
f_{24}&=1-x^4+x^8=\tfrac34+(x^4-\tfrac12)^2,\quad z_{24}=1-f_{24}=x^4(1-x^4)\in[0,1/4],\\
h_{24,1}^-&=1+z_{24},\quad h_{24,1}^+=h_{24,1}^-+\tfrac43z_{24}^2,\\
h_{24,3}^-&=1+z_{24}+z_{24}^2+z_{24}^3,\quad h_{24,3}^+=h_{24,3}^-+\tfrac43z_{24}^4,\\
f_{24}h_{24,3}^-&=1-z_{24}^4,\quad f_{24}h_{24,3}^+-1=\tfrac13z_{24}^4(1-4z_{24})\ge0.
\end{aligned}
$$

因此 $0<h_{24,3}^-\le1/f_{24}\le h_{24,3}^+$。取 $a=z_{24}^2(1+z_{24})\ge0$，则 $h_{24,3}^--h_{24,1}^-=a$、$h_{24,1}^+-h_{24,3}^+=(1-4z_{24})a/3\ge0$。新因子宽度等于旧宽度的 $z_{24}^2\le1/16$ 倍；这个十六倍改善只属于该因子，不能当作完整误差的缩放。

以 $\widetilde H^{\pm}$ 表示在 $H_{30,7}^{\pm}$ 的多项式产品中替换上述单个因子后的结果，不引入新的有理商。沿用本节完整积分式重建 $\widetilde L,\widetilde U,\widetilde D,\widetilde m,\widetilde b,\widetilde q,\widetilde\omega,\widetilde{\mathcal C},\widetilde{\mathcal B}$，其中 $\widetilde q$ 是新中点，仍保留 Jacobian $4t^3$。倒数产品次数为 $6873,7150$；$\widetilde D,\widetilde m$ 次数为 $28615$，分量被积式次数至多 $29722$。全部 $58$ 个分量矩、$277$ 个幂矩和 $277$ 个严格正质量重新计算，$29$ 个中点坐标全部改变，仍有

$$
\widetilde b=Z\widetilde\omega,\qquad
q-\widetilde q\in\widetilde{\mathcal C}\subseteq\widetilde{\mathcal B},\qquad
\pm\widetilde b\in\widetilde{\mathcal C}.
$$

非负产品给出 $\widetilde L\ge L_7$、$\widetilde U\le U_7$，同一平移盒论证给出 $\widetilde q+\widetilde{\mathcal B}\subseteq\widehat q_7+\mathcal B_7$。它不直接转移旧截止中心的误差结论，因为中心也改变了。

令 $\widetilde y_M=\mathsf J_M\widetilde q$，以新中点定义完整平方方向误差

$$
\widetilde{\mathcal F}_M(e)
=\widetilde y_M^{\top}A\widetilde y_M
-2\widetilde y_M^{\top}(\widetilde q+e)
+(\widetilde q+e)^{\top}A^{-1}(\widetilde q+e).
$$

它仍比较同一实 $L^2(0,\infty)$ 中的两个仿射方向；只有 $e=q-\widetilde q$ 对应实际极小方向。原生 $S_{30},Q,Z,A_M,A$ 不变，故可逆性仍恰为整数 $M\ge30$。首截止核的 $76729$ 个系数全为正、精确最小值为 $2$，且

$$
0.92604050<\widetilde b^{\top}\mathsf J_{30}\widetilde b<0.92604051.
$$

这个锚能量本身不证明完整方向误差的上界。

**完整有限预算与无限尾部。** 定义 $\widetilde W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\widetilde\omega_i\widetilde\omega_j$。取 $N=8192$、$\widetilde d_M=\widetilde y_M-\widetilde y_N$，重算同一五项充分预算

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

原生维数与相位不变，重新枚举仍给出上述同一 $R_{8192},U_\mu,R_*$。全部 $76729$ 个有序核绝对代价、线性混合项、Gram 位移及两个尾项都保留。全部 $994$ 个有限预算覆盖 $30\le M\le1023$，其最大值在 $M=30$，并有

$$
\begin{aligned}
0.9962257898&<\widetilde C_{30}<0.9962257899,\\
0.9822486272&<\widetilde C_{31}<0.9822486273,\\
\widetilde W(\mathsf J_{8192})&<0.89720445.
\end{aligned}
$$

这只定位充分预算的最大值，不定位实际误差的极值。对所有 $M\ge1024$，保持同一 $L_0,\mathcal D_0,R_0$，令 $\widetilde y_c=(\mathsf J_{1024}-\mathcal D_0/2)\widetilde q$。标量极化与完整误差中的代数抵消给出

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

只在标量预算中使用随 $M$ 递减的倒数；没有对不交换矩阵平方推序，也不声称实际误差单调。有限范围与无限尾部合起来给出

$$
\widetilde{\mathcal F}_M(e)<0.99622579<1
\qquad(M\in\mathbb Z,\ M\ge30,\ e\in\widetilde{\mathcal B}).
$$

实际矩误差属于新误差盒，故实际方向也满足这个上界。先前七阶 $\Phi_{30}$／一阶 $\Phi_{24}$ 组在 $M=30$ 的合成端点平方误差仍大于 $1.00056503$，其原中点与原误差盒未被改写；新结论来自重新计算后的不同输入。

**继承因子细化的证据范围。** 各项输入由上文定义完全确定：先按 $\int_0^1t^n\,dt=1/(n+1)$ 求全部 $58$ 个分量矩与 $277$ 个质量，并核对 $b=Z\omega$；再由原生有限 Gram 和与 $76729$ 个核条目求出首截止锚能量、全部 $994$ 个五项预算与无限尾界输入，以向外舍入的区间运算定出所列严格小数界。合成端点不被认定为实际矩误差。这是手工数学证书中的有限计算，不是 Lean 验证；解析恒等式、集合归属与矩阵不等式由上文论证负责。

## 三十一个函数：精度障碍与继承误差底限 {#sec-appm-nyman-k31-minimax-obstruction}

三十函数的三次 $\Phi_{24}$ 包络在每个可逆截止都受控，但增加方向同时改变原生 Gram 几何和倒数包络。保留三次 $\Phi_{24}$、七阶 $\Phi_{30}$、一百二十七阶 $\Phi_{29}$、其余全部继承因子及两个求积因子，比较加入一阶、三次、七阶或十五阶 $\Phi_{31}$ 的四个包络。提高精度逐次严格缩小最优最坏平方误差，但四者仍超过一，即使所有分量误差必须来自同一个可测标量误差也如此。精确倒数底限则使最优稳健误差低于一，并在每个原生截止中心控制整个误差盒；量化其收敛后，同一个整数阶 $\ell\ge126$ 在自己的中点及每个整数截止 $M\ge31$ 的规定中心都满足完整平方误差小于 $0.99991167$。以下是**手工推导，未在 Lean 中形式化**，不提供实际矩误差的下界。 对固定的 $\Phi_{31}$ 阶数 $126$，加入一阶 $\Phi_{32}$ 后也可从新中点控制每个 $M\ge32$，完整平方误差小于 $0.99694143$；[原生维数扩展与统一截止控制](appendix-m-nyman-uniform-cutoffs.md)给出独立重建及完整论证。

**新方向与完整重建。** 对 $0\le x\le1$ 令

$$
\begin{aligned}
f&=\Phi_{31}=P_{31}=\sum_{r=0}^{30}x^r,\quad z=1-f/31\in[0,30/31],\\ h_r^-&=\frac1{31}\sum_{a=0}^{r}z^a,\quad h_r^+=h_r^-+z^{r+1},\quad r\in\{1,3,7,15\},\\
fh_r^-&=1-z^{r+1},\quad fh_r^+-1=(f-1)z^{r+1}\ge0.
\end{aligned}
$$

因此 $0<h_r^-\le1/f\le h_r^+$。以下每次固定 $r\in\{1,3,7,15\}$；未标下标的包络、中点、误差类和中心均属于该精度。将上一组的 $\widetilde H^{\pm}$ 乘以 $h_r^{\pm}$ 得新 $H^{\pm}$，并令 $S=S_{31}=S_{30}\Phi_{31}$、$Q_k=R_kS/P_k$，其中 $2\le k\le31$。每个商仍为多项式。$P_4$ 已含 $\Phi_2\Phi_4$，不重复加入因子；$\Phi_{30}$ 的有号变量仍在 $[-29/70,1/2]$ 内。$S,Q_k$ 次数为 $307,306$，且 $S(1)=72201776446800$。

沿用前面的完整积分式和雅可比 $4t^3$，以新 $H^{\pm},Q$ 重建 $L,U,D=(U-L)/2,m=(U+L)/2,b,\widehat q$。一阶倒数产品次数为 $6903,7210$，$D,m$ 次数为 $28855$，分量被积式次数至多 $30082$；三次时分别为 $6963,7270$、$29095$ 和 $30322$；七阶时分别为 $7083,7390$、$29575$ 和 $30802$；十五阶时分别为 $7323,7630$、$30535$ 和 $31762$。四组均重新计算全部 $60$ 个分量矩、$307$ 个幂矩及 $307$ 个 Bernstein 质量。一阶加入新方向时 $29$ 个继承中点坐标全部改变；从一阶改到三次、从三次改到七阶、从七阶改到十五阶时，各有 $30$ 个中点坐标全部改变。具体地，令

$$
\begin{aligned}
\beta_i(x)&=\binom{306}{i}x^i(1-x)^{306-i},\quad Q=Z\beta,\\ \omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le306),\quad b=Z\omega,\\
\mathcal B&=\{Z\eta:|\eta_i|\le\omega_i\}.
\end{aligned}
$$

沿用前面共同标量类 $\mathcal C$ 的积分定义，代入本组 $D,Q$：$\epsilon$ 为实可测函数，$|\epsilon|\le D$ 几乎处处成立。质量为正，因为 $D\ge0$、$D(0)>0$ 且每个 $\beta_i$ 在开区间内为正。取 $\eta_i=\int_0^1 4t^3\epsilon(t)\beta_i(t^4)\,dt$ 即得 $|\eta_i|\le\omega_i$，故仍有 $q-\widehat q\in\mathcal C\subseteq\mathcal B$；选择 $\epsilon=\pm D$ 实现 $\pm b\in\mathcal C$。

这里的相干性只要求同一个标量误差生成全部矩，并不声称端点可由实际算术误差或独立可选的倒数因子误差实现。

**同维精度比较。** 对 $r\in\{1,3,7\}$，用同一个几何和式比较相邻精度：

$$
\begin{aligned}
B_r&=\sum_{a=0}^{r}z^a,\\ h_{2r+1}^--h_r^-&=z^{r+1}B_r/31\ge0,\\
h_r^+-h_{2r+1}^+&=z^{r+1}B_r(30/31-z)\ge0.
\end{aligned}
$$

从一阶到三次，单因子宽度乘以 $z^2\le900/961$；从三次到七阶则乘以 $z^4\le810000/923521$；从七阶到十五阶乘以 $z^8\le656100000000/852891037441$。这些不是完整误差的缩放因子。全部继承界为正，故在 $0<t<1$ 上 $L_1<L_3<L_7<L_{15}$、$U_{15}<U_7<U_3<U_1$，从而 $D_{15}<D_7<D_3<D_1$。对每个正 Bernstein 权积分，得 $0<\omega_{15,i}<\omega_{7,i}<\omega_{3,i}<\omega_{1,i}$；共同的 $Q,Z$ 给出 $\mathcal B_{15}\subseteq\mathcal B_7\subseteq\mathcal B_3\subseteq\mathcal B_1$，且相干类也相互包含。中点改变，前面的结论继续使用原中点与原盒。

绝对矩不确定性集合也相互包含。对相邻精度 $(r,s)=(1,3),(3,7),(7,15)$，点态区间包含给出 $|m_s-m_r|+D_s\le D_r$。以非负 Bernstein 权重积分，令 $\zeta_i=\int_0^1 4t^3(m_s-m_r)\beta_i(t^4)\,dt$，即得 $|\zeta_i|+\omega_{s,i}\le\omega_{r,i}$ 及 $\widehat q_s-\widehat q_r=Z\zeta$。

因此 $\widehat q_s+\mathcal B_s\subseteq\widehat q_r+\mathcal B_r$；取 $\epsilon_r=\epsilon_s+m_s-m_r$，也得 $\widehat q_s+\mathcal C_s\subseteq\widehat q_r+\mathcal C_r$。后面的完整误差只依赖绝对矩 $u=\widehat q+e$，故任一固定系数中心 $y$ 的最坏完整误差不会增大。实际矩 $q$ 未变，所以固定 $y$ 的实际误差不变；这不比较改变后的原生截止中心处的实际误差。

**原生仿射目标与新相位。** 沿用上面的实 $L^2(0,\infty)$ 构造，取 $\rho_k(u)=\{1/(ku)\}$、$Tc=\sum_{k=1}^{31}c_k\rho_k$，$Z_0$ 的列为 $e_k-e_1/k$，并令 $V=TZ_0$。于是 $q=V^*\rho_1$，且

$$
\begin{aligned}
v_j&=((j\bmod k)/k)_{k=2}^{31},\quad
A_M=\sum_{j=1}^{M-1}\frac{v_jv_j^{\top}}{j(j+1)},\quad A=\lim_M A_M=V^*V,\\
y_M&=A_M^{-1}\widehat q,\quad
\mathcal F_y(e)=(Ay-\widehat q-e)^{\top}A^{-1}(Ay-\widehat q-e).
\end{aligned}
$$

前 $30$ 行的精确行列式为 $1/31$，所以正整数截止中恰为 $M\ge31$ 时可逆，且 $A\succ0$。方向 $\rho_1-Vy$ 仍满足仿射归一化 $\sum_kc_k/k=1$，并非单位 Hilbert 范数。只有 $e=q-\widehat q$ 时，误差依赖参照 $\rho_1-VA^{-1}(\widehat q+e)$ 才是真正的仿射极小方向。

重新枚举全部 $465$ 个原生无序对，其周期至多 $930$。保留有限 Abel 边界项，使用前面的周期均值公式得

$$
\begin{aligned}
N&=4096,\quad R_N=\frac{9393635437006177}{92830855431600},\\ A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\quad A_-\preceq A\preceq A_+,\\
L_+&=A_+^{-1}\preceq A^{-1}\preceq A_-^{-1}=L_-.
\end{aligned}
$$

两个夹逼矩阵各有 $30$ 个经外向区间认证为正的 LDL 枢轴。这里使用新维数、新相位的常数，不代入三十函数的常数。将 $H_\pm=Z^{\top}L_\pm Z$ 代入前面的中心化逆区间标量极化公式，逐个包围全部 $94249$ 个有序系数，得到 $(Z^{\top}A^{-1}Z)_{ij}>1.89192374$；对角不确定性与每个混合项均保留。

**同一个最优半径控制两类误差。** 逐项正性保留全部对角项和混合项，给出 $e^{\top}A^{-1}e\le b^{\top}A^{-1}b$，对每个 $e\in\mathcal B$ 都成立，且在 $\pm b$ 取等。记 $E_\infty=b^{\top}A^{-1}b=:E_{\infty,r}$、$y_*=A^{-1}\widehat q$、$h=y-y_*$；复用前面的精确配方，$\mathcal F_y(e)=h^{\top}Ah-2h^{\top}e+e^{\top}A^{-1}e$，两端点平均为 $h^{\top}Ah+E_\infty$。因此两类误差有相同的唯一最优中心 $y_*$ 和最优值 $E_\infty$，而且

$$
\begin{aligned}
5.88021365&<E_{\infty,1}<5.88041641,\\ 4.10086248&<E_{\infty,3}<4.10103229,\\
2.55608890&<E_{\infty,7}<2.55620905,\\ 1.52296578&<E_{\infty,15}<1.52304295.
\end{aligned}
$$

每组上下界分别由其 $b^{\top}L_+b$、$b^{\top}L_-b$ 认证。由于 $\mathcal C\subseteq\mathcal B$ 且含两个端点，最坏情形无需为各矩独立选择误差。对四种精度的每个中心 $y\in\mathbb R^{30}$，端点平均式均给出 $\max\{\mathcal F_y(-b),\mathcal F_y(b)\}\ge(y-y_*)^{\top}A(y-y_*)+E_\infty>1$，特别包括每个整数 $M\ge31$ 的 $y_M$；端点符号可随中心改变。

四个精度共享逐项严格为正的 $H=Z^{\top}A^{-1}Z$。逐项比较 $E_{\infty,r}=\omega_r^{\top}H\omega_r$，保留全部混合项，得到 $E_{\infty,15}<E_{\infty,7}<E_{\infty,3}<E_{\infty,1}$。这是同一空间内最优包络半径的严格改进，不比较改变中点后的实际误差。

首截止的完整误差夹逼保留所有混合项：

| 量 | 一阶严格区间 | 三次严格区间 | 七阶严格区间 | 十五阶严格区间 |
| --- | --- | --- | --- | --- |
| $b^{\top}A_{31}^{-1}b$ | $(6.19311603,6.19311604)$ | $(4.26778186,4.26778187)$ | $(2.63920266,2.63920267)$ | $(1.56776971,1.56776972)$ |
| $\mathcal F_{y_{31}}(-b)$ | $(6.68229576,6.68283284)$ | $(4.55322688,4.55367959)$ | $(2.79760003,2.79793654)$ | $(1.66239677,1.66262905)$ |
| $\mathcal F_{y_{31}}(b)$ | $(5.35584260,5.35717379)$ | $(3.82582001,3.82693419)$ | $(2.42360306,2.42440636)$ | $(1.45363470,1.45416633)$ |

首截止核的 $94249$ 个系数也全为正，精确最小值为 $2$。表中锚点能量既不替代完整误差，也不替代极限半径。

**证据与适用范围。** 四种精度均以独立的割圆递归、二项式倒数展开、Newton 插值、移位矩与无分数正 LDL 重建，精确匹配全部 $60$ 个分量矩、$307$ 个幂矩、$307$ 个正质量和 $94249$ 个首截止核系数，线性残差为零。三次、七阶和十五阶计算还分别精确确认相对前一精度全部质量严格减小、全部中点坐标改变。独立外向区间复算认证完整端点界、极限能量界及全部极限核系数正性；两套算法共用 flint/Arb 算术库。这些是手工数学证书，不是独立 Lean 内核验证。

**精确倒数下的继承误差底限与充分有限阶。** 前四个障碍尚不能判定继续细化是否有用：即使把 $\Phi_{31}$ 倒数精确化，其余因子的宽度仍然存在。令 $S_0=S_{30}$，保留上一组的 $\widetilde H^{\pm}$ 和 $G^{\pm}$，并写 $a_+(t)=(1+3t+5t^2+7t^3)G^+(t)\widetilde H^+(t^4)/8$、$a_-(t)=t(1+t+2t^2)G^-(t)\widetilde H^-(t^4)/2$。前面的求积与倒数界给出 $a_+\ge K(t^4)/S_0(t^4)\ge a_-\ge0$；这里的小写 $a_\pm$ 不是 Gram 夹逼矩阵 $A_\pm$。

对任意整数 $\ell\ge0$ 沿用同一几何和式定义 $h_\ell^{\pm}$，令 $U_\ell=a_+h_\ell^+(t^4)$、$L_\ell=a_-h_\ell^-(t^4)$，并以完整积分式定义该阶自己的 $D_\ell,m_\ell,\widehat q_\ell,\omega_\ell,\mathcal B_\ell,\mathcal C_\ell$。记 $\bar f=f(t^4)$、$\bar z=z(t^4)$，则精确底限与宽度分解为

$$
\begin{aligned}
D_{\rm f}&=\frac{a_+-a_-}{2\bar f},\quad m_{\rm f}=\frac{a_++a_-}{2\bar f},\quad
C_0=\frac{a_+(\bar f-1)+a_-}{2\bar f}\ge0,\\
D_\ell&=D_{\rm f}+C_0\bar z^{\ell+1},\quad
0\le\bar z\le30/31,\quad D_{\rm f}(0)=1/16.
\end{aligned}
$$

因此 $D_\ell$ 一致递减到 $D_{\rm f}$，而不是递减到零。定义 $b_{\rm f}=\int_0^1 4t^3D_{\rm f}(t)Q(t^4)\,dt$，并对 $m_{\rm f}$ 同样积分得到 $\widehat q_{\rm f}$。以 $D_{\rm f}$ 定义的 $307$ 个 Bernstein 质量 $\omega_{{\rm f},i}$ 全为正，且 $b_{\rm f}=Z\omega_{\rm f}$；沿用前面的误差类定义，仍有 $q-\widehat q_{\rm f}\in\mathcal C_{\rm f}\subseteq\mathcal B_{\rm f}$ 及 $\pm b_{\rm f}\in\mathcal C_{\rm f}$。这些质量只需积分定义和正性，不需要声称重建了一个精确底限质量数组。

直接计算底限可先约掉公共割圆因子。对 $2\le k\le30$，$P_k\mid S_0$，故 $Q_k/f=R_kS_0/P_k$ 是 $276$ 次多项式；$30$ 个分量中有 $29$ 个成为有理多项式的精确积分。仅 $k=31$ 保留分母：对 $h=\widetilde H^\pm$ 作有理多项式除法 $hQ_{31}=fT+W$、$\deg W<30$，先精确积分商部分。若剩余求积多项式为 $\kappa(t)=\sum_r\kappa_rt^r$，其次数至多 $15$，余式只需 $0\le j\le29$、$0\le r\le15$ 的 $J_{j,r}=\int_0^1 4t^{4j+r+3}/P_{31}(t^4)\,dt=[\psi((4j+r+8)/124)-\psi((4j+r+4)/124)]/31$，其中 $\psi$ 是 digamma 函数。恒等式 $1/P_{31}(t^4)=(1-t^4)/(1-t^{124})$ 与 digamma 差级数证明此式；积分前保留差，避免相减两个发散积分。

有理除法和精确多项式积分之后，以 $4096$ 位向外区间包围 digamma 余项。另一个算法以 $192$ 位验证求积直接积分全部 $30$ 个未展开的因式形式；全部分量区间相交，数值半径小于 $2^{-75}$。两条完整数值路径共用同一计算者与 flint/Arb，另有独立的有界证明审阅，不能把它们称为独立内核重放。保留全部混合项的 $b_{\rm f}^{\top}L_+b_{\rm f}$、$b_{\rm f}^{\top}L_-b_{\rm f}$ 分别给出严格下界和上界：$0.89756607<E_{\rm f}:=b_{\rm f}^{\top}A^{-1}b_{\rm f}<0.89761121<1$。此计算重新核对全部 $465$ 个原生相位对、每端 $30$ 个正 LDL 枢轴和 $94249$ 个严格正极限核系数；不是只使用先前约 $0.122$ 的单侧底限下界。

同一个正核与端点平均证明给出 $\inf_y\sup_{e\in\mathcal B_{\rm f}}\mathcal F_y^{\rm f}(e)=\inf_y\sup_{e\in\mathcal C_{\rm f}}\mathcal F_y^{\rm f}(e)=E_{\rm f}$，唯一最优中心为 $A^{-1}\widehat q_{\rm f}$。这里 $\mathcal F_y^{\rm f}$ 将完整误差式中的中点换成 $\widehat q_{\rm f}$；有限阶同样以自己的中点定义 $\mathcal F_y^\ell$ 和最优值 $E_\ell=\omega_\ell^{\top}H\omega_\ell$。这比较稳健半径，不把合成端点认作实际矩误差。

**底限自己的首截止中心。** 令 $y_{\rm f}=A_{31}^{-1}\widehat q_{\rm f}$、$u_\pm=\widehat q_{\rm f}\pm b_{\rm f}$。在完整二次式 $\mathcal F_{y_{\rm f}}^{\rm f}(\pm b_{\rm f})=y_{\rm f}^{\top}Ay_{\rm f}-2y_{\rm f}^{\top}u_\pm+u_\pm^{\top}A^{-1}u_\pm$ 中，以 $A_-,L_+$ 给下界，以 $A_+,L_-$ 给上界，得到 $0.98866030<\mathcal F_{y_{\rm f}}^{\rm f}(-b_{\rm f})<0.98880399<1$ 和 $0.85300828<\mathcal F_{y_{\rm f}}^{\rm f}(b_{\rm f})<0.85332610$。这里保留中心位移及全部混合项；两个端点小于一还需以下符号论证，才能控制整个误差盒。

记 $h_{\rm f}=y_{\rm f}-A^{-1}\widehat q_{\rm f}$、$g=Z^{\top}h_{\rm f}$，$z_i$ 为 $Z$ 的第 $i$ 列。全部 $307$ 个位移系数也严格为正：取 $\Delta=L_--L_+\succeq0$、$c_i=z_i^{\top}(y_{\rm f}-(L_++L_-)\widehat q_{\rm f}/2)$ 和 $r_i=\sqrt{(z_i^{\top}\Delta z_i)(\widehat q_{\rm f}^{\top}\Delta\widehat q_{\rm f})}/2$，中心化标量极化给出 $|g_i-c_i|\le r_i$，外向区间逐一认证 $c_i-r_i>0.02786$。此界允许 $\Delta$ 奇异：若 $T=\Delta/2$、$E=A^{-1}-(L_++L_-)/2$，则 $-T\preceq E\preceq T$；$E$ 在 $\ker T$ 上为零，在其正交补上 $T^{-1/2}ET^{-1/2}$ 是自伴压缩映射，Cauchy–Schwarz 即给上述双线性界。这里和前面的核系数界都保留对角不确定性，不对不交换矩阵的不等式平方。

对 $|\eta_i|\le\omega_{{\rm f},i}$，完整误差展开为 $\mathcal F_{y_{\rm f}}^{\rm f}(Z\eta)=h_{\rm f}^{\top}Ah_{\rm f}-2\sum_i g_i\eta_i+\sum_{i,j}H_{ij}\eta_i\eta_j$。因 $g_i>0$、$H_{ij}>1.89192374>0$，每个线性项至多为 $2g_i\omega_{{\rm f},i}$，每个有序二次项至多为 $H_{ij}\omega_{{\rm f},i}\omega_{{\rm f},j}$；同一个选择 $\eta=-\omega_{\rm f}$ 同时取等。相干标量误差 $\epsilon=-D_{\rm f}$ 又实现 $-b_{\rm f}\in\mathcal C_{\rm f}$，所以 $\sup_{e\in\mathcal B_{\rm f}}\mathcal F_{y_{\rm f}}^{\rm f}(e)=\sup_{e\in\mathcal C_{\rm f}}\mathcal F_{y_{\rm f}}^{\rm f}(e)=\mathcal F_{y_{\rm f}}^{\rm f}(-b_{\rm f})<0.98880399$。实际矩误差也满足此上界；严格下界只针对合成最坏情形。

这次完整首截止认证重算全部 $60$ 个底限分量矩。独立重建以 $256$ 位验证求积获得全部分量，逐一与多项式除法／digamma 路径的区间相交，并独立重建原生相位、全部 $94249$ 个核符号下界及 $307$ 个位移符号下界。两条路径仍共用 flint/Arb；这是独立重建与手工证明审阅，不是独立数值内核或 Lean 验收，也未重建底限质量数组。

**底限覆盖全部原生截止。** 对每个整数 $31\le M\le511$，令 $J_M=A_M^{-1}$、$y_{M,{\rm f}}=J_M\widehat q_{\rm f}$，在上述极化公式中将 $y_{\rm f}$ 换为 $y_{M,{\rm f}}$。全部 $481\cdot307=147667$ 个位移系数下界严格为正，故同一个逐项论证给出整盒最大值 $\mathcal F_{y_{M,{\rm f}}}^{\rm f}(-b_{\rm f})$。逐截止直接包围 $y_{M,{\rm f}}^{\top}A_+y_{M,{\rm f}}-2y_{M,{\rm f}}^{\top}u_-+u_-^{\top}L_-u_-$，全部严格小于 $0.98880399$；这张有限表的最大上界在 $M=31$。这不假定完整误差随 $M$ 单调。

无限尾段取 $T=512$。对每个 $M\ge T$，自伴正算子 $B_M=A^{1/2}(J_M-A^{-1})A^{1/2}$ 满足 $0\preceq B_M\preceq B_T$，故其最大特征值至多为 $\operatorname{Tr}B_T\le\tau_T:=\operatorname{Tr}(A_+J_T)-30$。对单个算子作谱演算，$B_M^2\preceq\tau_TB_M$；合同变换与逆序关系给出

$$
\|V(J_M-A^{-1})\widehat q_{\rm f}\|^2 \le\tau_T\widehat q_{\rm f}^{\top}(J_M-A^{-1})\widehat q_{\rm f} \le\tau_T\widehat q_{\rm f}^{\top}(J_T-L_+)\widehat q_{\rm f}.
$$

外向区间认证 $\tau_T<1.117504$、$\widehat q_{\rm f}^{\top}(J_T-L_+)\widehat q_{\rm f}<0.00175718$。正核又给出每个 $e\in\mathcal B_{\rm f}$ 的 $\|VA^{-1}e\|^2\le b_{\rm f}^{\top}L_-b_{\rm f}<0.89761121$。精确有理数满足 $(0.044314)^2>1.117504\cdot0.00175718$、$(0.947424)^2>0.89761121$，所以完整残差向量的三角不等式给出 $\mathcal F_{y_{M,{\rm f}}}^{\rm f}(e)<(0.044314+0.947424)^2=0.983544260644<0.98355<0.98880399$。合并有限段与无限尾段，底限整盒界 $0.98880399$ 对每个整数 $M\ge31$ 成立；尾段不需要位移符号或最大端点判断。

这一延伸复用已接受的全部底限分量矩、正核和周期尾常数。原生 Gram 的公共分母求和与秩一求逆更新，同逐胞外向求和、逐截止重新求逆的独立计算相容；全部 $481$ 个完整端点上界区间相交，全部位移符号及尾界标量均通过复核。两者共用 flint/Arb，不声称重新积分矩、重建质量数组或独立内核验证。

**全部截止共用的显式充分阶数。** 令 $L_{\rm f}=a_-/\bar f$、$U_{\rm f}=a_+/\bar f$。几何和式给出 $L_\ell=L_{\rm f}(1-\bar z^{\ell+1})$、$U_\ell=U_{\rm f}(1+(\bar f-1)\bar z^{\ell+1})$。于是 $\Delta D_\ell:=D_\ell-D_{\rm f}=\bar z^{\ell+1}((\bar f-1)U_{\rm f}+L_{\rm f})/2$，而 $\Delta m_\ell:=m_\ell-m_{\rm f}=\bar z^{\ell+1}((\bar f-1)U_{\rm f}-L_{\rm f})/2$。因两底限非负，对每个整数 $\ell\ge67$，有 $|\Delta m_\ell|\le\Delta D_\ell\le c_\ell(D_{67}-D_{\rm f})$，其中 $c_\ell=(30/31)^{\ell-67}$；$\bar z=0$ 时单独成立。

定义 $\nu_i=\int_0^1 4t^3(D_{67}-D_{\rm f})\beta_i(t^4)\,dt\ge0$、$d=Z\nu=b_{67}-b_{\rm f}$。对任意 $e_\ell=Z\eta_\ell\in\mathcal B_\ell$，逐坐标将 $\eta_\ell$ 截到 $[-\omega_{{\rm f},i},\omega_{{\rm f},i}]$ 内，得到 $e_{\rm f}=Z\eta_{\rm f}\in\mathcal B_{\rm f}$。质量差界与中点差的积分式说明 $\delta e=e_\ell-e_{\rm f}$、$\delta q=\widehat q_\ell-\widehat q_{\rm f}$ 都属于同一个差盒 $\{Z\xi:|\xi_i|\le c_\ell\nu_i\}$。不要求 $Z$ 的条目为正；$H=Z^{\top}A^{-1}Z$ 的逐项正性给出

$$
\|Z\xi\|_{A^{-1}}^2 =\sum_{i,j}H_{ij}\xi_i\xi_j \le c_\ell^2d^{\top}A^{-1}d \le c_\ell^2d^{\top}L_-d.
$$

中点改变也改变规定中心。任取整数 $M\ge31$，记 $J=J_M=A_M^{-1}$；以原生 $N=4096$ 的夹逼重新计算，$\frac{11}{2}A_{31}-A_+$ 的全部 $30$ 个向外 LDL 枢轴为正。因此 $A_M\preceq A\preceq A_+\prec\frac{11}{2}A_{31}\preceq\frac{11}{2}A_M$。对单个自伴算子 $\mathsf T=A^{1/2}JA^{1/2}$ 作谱演算，其谱包含于 $[1,11/2]$，从而

$$
(J-A^{-1})A(J-A^{-1}) =A^{-1/2}(\mathsf T-I)^2A^{-1/2} \preceq\frac{81}{4}A^{-1}.
$$

这不是对两个不交换矩阵的不等式平方。令 $y_\ell=J\widehat q_\ell$、$r_\ell(e)=V[(J-A^{-1})\widehat q_\ell-A^{-1}e]$，则 $\mathcal F_{y_\ell}^{\ell}(e)=\|r_\ell(e)\|^2$，且 $r_\ell(e_\ell)=r_{\rm f}(e_{\rm f})+V(J-A^{-1})\delta q-VA^{-1}\delta e$。对整个向量用三角不等式，连同底限整盒界得到 $\sqrt{\mathcal F_{y_\ell}^{\ell}(e_\ell)}<\sqrt{0.98880399}+\frac{11}{2}c_\ell\sqrt{d^{\top}L_-d}$；系数 $11/2=9/2+1$ 同时计入中点位移与误差盒增长，完整二次式的所有混合项均受控。

取 $s=99438624/10^8$、$w=70088469/10^{10}$。$384$ 位向外运算给出 $w^2>d^{\top}L_-d$；另一条 $256$ 位计算逐项直接累加原生 Gram，复核相对 Gram 的正枢轴并得到相容区间。两者复用已接受的底限与六十七阶矩向量，共用 flint/Arb，不声称重建新质量数组或独立数值内核。精确有理算术给出 $s^2>0.98880399$ 及

$$
\left(s+\frac{11}{2}\left(\frac{30}{31}\right)^{59}w\right)^2
<\frac{99991167}{10^8}<1.
$$

因此每个整数 $\ell\ge126$ 在自己的中点和每个整数 $M\ge31$ 的规定中心 $y_\ell=J_M\widehat q_\ell$ 都有 $\sup_{e\in\mathcal C_\ell}\mathcal F_{y_\ell}^{\ell}(e)\le\sup_{e\in\mathcal B_\ell}\mathcal F_{y_\ell}^{\ell}(e)<0.99991167$，也覆盖实际矩误差。此为所有截止共用的充分阶数，不是最小阶数；$125$ 未通过上述充分上界检验不构成其障碍。偶数阶也包括在内，继承的有号 $\Phi_{30}$ 因子未变；不声称有限阶负端点仍是最大值。

还可不重建新的有限阶质量数组而得到一个充分阶数。对每个整数 $\ell\ge67$，令 $c=(30/31)^{52}$；因为 $\ell-15\ge52$，宽度分解给出 $D_\ell\le(1-c)D_{\rm f}+cD_{15}$。逐个非负 Bernstein 权重积分，再利用 $H$ 逐项为正和 $A^{-1}$ 范数的三角不等式，得 $\sqrt{E_\ell}\le(1-c)\sqrt{E_{\rm f}}+c\sqrt{E_{\infty,15}}$。取有理数 $s_{\rm f}=18948469173/20000000000$、$s_{15}=1234116262757/1000000000000$；精确有理算术给出 $s_{\rm f}^2>0.89761121$、$s_{15}^2>1.52304295$ 及 $((1-c)s_{\rm f}+cs_{15})^2<0.99906543<1$，故每个这样的阶数在自己的最优中心、对两种误差类都有完整平方误差上界 $0.99906543$。

此结论包括偶数阶，因为 $\Phi_{31}$ 的 $z\ge0$；继承的有号 $\Phi_{30}$ 因子仍保持原偶数八次幂。$67$ 是最优中心处的充分阶数，不声称最小；首截止中心需要另算。对每个固定 $\ell\ge67$，令 $h_M=A_M^{-1}\widehat q_\ell-A^{-1}\widehat q_\ell\to0$；由 Cauchy–Schwarz，$\sup_{e\in\mathcal B_\ell}\mathcal F_{y_M}^\ell(e)\le(\sqrt{E_\ell}+\sqrt{h_M^{\top}Ah_M})^2$，所以存在一个依赖于 $\ell$ 的截止，此后全部 $M$ 的稳健误差小于一。这条极限论证不提供 $67\le\ell<126$ 的显式截止；前面的统一证书已对全部 $\ell\ge126$ 给出 $M\ge31$。这仍是固定维数的手工数学结论。

**六十七阶的首截止障碍。** 取 $h_{67}^-=\sum_{a=0}^{67}z^a/31$、$h_{67}^+=h_{67}^-+z^{68}$，保留全部继承因子，按上面的完整积分式重建本阶自己的中点和误差类。倒数产品次数为 $8883,9190$，$D_{67},m_{67}$ 次数为 $36775$，分量被积式次数至多 $38002$。重新计算全部 $60$ 个分量矩、$307$ 个正 Bernstein 质量及 $94249$ 个有序首截止加权核绝对代价；全部分量矩与另一条未展开因式求积路径的区间相容。这两条数值路径共用 flint/Arb；独立的有界证明审阅核对了全部分量矩、原生相位、端点和完整二次式，但未独立重建质量及核数组。这是手工数学证据，不是 Lean 验证。

令 $y_{31}=A_{31}^{-1}\widehat q_{67}$、$u_\pm=\widehat q_{67}\pm b_{67}$。完整误差为 $\mathcal F_{y_{31}}^{67}(\pm b_{67})=y_{31}^{\top}Ay_{31}-2y_{31}^{\top}u_\pm+u_\pm^{\top}A^{-1}u_\pm$；前面的 Gram 与逆夹逼给出下界 $y_{31}^{\top}A_-y_{31}-2y_{31}^{\top}u_\pm+u_\pm^{\top}L_+u_\pm$ 和上界 $y_{31}^{\top}A_+y_{31}-2y_{31}^{\top}u_\pm+u_\pm^{\top}L_-u_\pm$。保留所有混合项后，严格得到 $1.00208988<\mathcal F_{y_{31}}^{67}(-b_{67})<1.00223653$、$0.86524718<\mathcal F_{y_{31}}^{67}(b_{67})<0.86557117$，而全部首截止绝对代价之和恰为 $b_{67}^{\top}A_{31}^{-1}b_{67}\in(0.93822049,0.93822050)$。这个小于一的能量不能替代包含中心位移的完整误差。

相干标量选择 $\epsilon=-D_{67}$ 实现 $e=-b_{67}\in\mathcal C_{67}\subseteq\mathcal B_{67}$，故它已否定“本阶在每个整数 $M\ge31$ 的规定中心都对每个包络误差满足完整平方误差小于一”。这不提供实际误差的下界，也不逐个判定 $M\ge32$。重新包围全部 $94249$ 个极限核系数仍给出上述严格正下界；同一个端点平均证明于是给出两类误差共同的最优值 $0.91007708<E_{67}=b_{67}^{\top}A^{-1}b_{67}<0.91012304<1$，最优中心为 $A^{-1}\widehat q_{67}$。首截止障碍与前面的最优中心充分阶数结论因而相容。

这四个低阶的全中心障碍与六十七阶的首截止障碍各属于自己的 $S_{31}$ 包络，不与三十函数原盒中每个 $M\ge30$ 的平方误差界 $0.99622579$ 冲突。维数增加改变 $S,Q,Z,A,\widehat q,\mathcal B$；不声称两个原生维数的误差盒相互嵌套，也不将任何合成端点认作实际矩误差。先前各组保留各自的维数、中点、误差盒及结论，包括二十九函数一百二十七阶的全截止界 $0.99920190$。本节不使用另有的冻结 RH 定理；这些特定包络的障碍不否定 Nyman 路线，也不证明增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH。
