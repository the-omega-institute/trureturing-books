# M.8.7 变号 Nyman 核的积分绝对系数证书 {#sec-appm-nyman-k14-signed-kernel}

[十三函数的精度修复](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction)通过收紧倒数包络控制完整方向误差。增加第十四个函数后，首个可逆截止处的共享核却真正变号。几何上，这意味着两个局部误差方向在逆 Gram 度量下可以成钝角；把所有误差都取同一符号，便未必给出最坏能量。下面先积分每个非负 Bernstein 基函数的质量，再对系数取绝对值。这个方法保留变号部分的完整代价，并给出每个整数 $M\ge14$ 的平方方向误差小于 $9991/10000<1$ 的证书。以下均为**手工推导，未在 Lean 中形式化**。 十五函数的推广重新计算中点，并说明为何还需检查首截止之后的预算峰值。十六至十九函数的正核、精度障碍与完整逆夹逼见[正核专题](appendix-m-nyman-positive-kernel-certificates.md)；本页保留十四、十五函数的变号核证明，并在积分符号代价的讨论中比较二十一函数的完整端点障碍与三次倒数修复，以及二十二函数的障碍与三次修复、二十三函数的端点障碍。

## M.8.7.1 实际 Gram 形式与完整误差

在 $L^2(0,\infty)$ 中令 $\rho_k(u)=\{1/(ku)\}$，$Tc=\sum_{k=1}^{14}c_k\rho_k$，$a_k=1/k$；$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le14$。在每个开单元 $1/(j+1)<u<1/j$ 上，$TZ_0$ 等于下列留数向量，且在 $u>1$ 时为零；单元端点为零测集。

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{14},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{14}\left(\frac{k-1}{k}\right)^2<\frac{9073}{1000},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

尾界来自 $\lVert v_j\rVert^2\le B$ 与望远镜求和。首十三个留数向量线性无关：若 $\sum_{j=1}^{13}c_jv_j=0$，坐标十四给出 $\sum_jjc_j=0$，其他坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$。从 $k=13$ 降到 $2$ 依次消去 $c_{13},\ldots,c_2$，再得 $c_1=0$。因此 $A_M$ 恰在 $M\ge14$ 时正定。

约束 $a^{\top}c=1$ 是仿射归一化，不是单位 Hilbert 范数。配方给出该约束下唯一的最小范数方向。对下面将重算的中点 $\widehat q$，保留完整二次型：

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
R_M&=A-A_M,&e&=q-\widehat q,\\
\lVert Tr_M-w_*\rVert_2^2
 &=(e-R_My_M)^{\top}A^{-1}(e-R_My_M)\\
 &\le e^{\top}\mathsf J_Me+y_M^{\top}R_My_M.
\end{aligned}
$$

最后的不等式对任意 $e$ 成立。在变分式 $b^{\top}A^{-1}b=\sup_z(2z^{\top}b-z^{\top}Az)$ 中取 $b=e-R_My_M$；其中的 $A_M$ 部分至多为 $e^{\top}\mathsf J_Me$，剩余部分恰为 $y_M^{\top}R_My_M-(z+y_M)^{\top}R_M(z+y_M)$，至多为第一项。这保留了混合项，不要求矩阵可交换。

## M.8.7.2 重新定义全部二十六个有理矩

令 $P_k=\sum_{r=0}^{k-1}x^r$，$R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$。保留十三函数的分母，但重算整个乘积包络：

$$
\begin{aligned}
S_{13}&=P_3P_4P_5(1-x+x^2)P_7(1+x^4)(1+x^3+x^6)\\
 &\qquad\cdot(1-x+x^2-x^3+x^4)P_{11}(1-x^2+x^4)P_{13},\\
\Phi_{14}&=1-x+x^2-x^3+x^4-x^5+x^6=\frac{1+x^7}{1+x},\\
S_{14}&=S_{13}\Phi_{14}=\prod_{d=2}^{14}\Phi_d,&
Q_k&=R_kS_{14}/P_k\quad(2\le k\le14),\\
K(x)&=\frac{\int_0^1x^s\,ds-x}{1-x},&K(0)&=0,&K(1)&=\tfrac12,\\
q&=\int_0^1\frac{Q(x)K(x)}{S_{14}(x)}\,dx.
\end{aligned}
$$

每个 $P_k$ 整除 $S_{14}$，且 $S_{14}$ 整除 $P_{360360}$；余数周期仍是 $360360$，但 $S_{14}$ 的次数为 $63$，每个 $Q_k$ 的次数为 $62$。所有因子在 $[0,1]$ 上为正。锚点积分来自共同周期消去，也可先验证 $\int_0^1x^{j-1}(1-x)K(x)\,dx=\log((j+1)/j)-1/(j+1)$，再对非负留数生成级数求和。

为使包络不依赖隐含的旧中点，明确列出全部倒数选择。对 $p=3,4,5,7,11,13$，取 $0\le z_p\le1-1/p$ 及

$$
\begin{aligned}
z_p&=1-P_p/p,&
h_{p,\ell}^-&=\frac1p\sum_{j=0}^{\ell}z_p^j,&
h_{p,\ell}^+&=h_{p,\ell}^-+z_p^{\ell+1},\\
\ell_{13}&=7,&\ell_{11}&=3,&
\ell_3&=\ell_4=\ell_5=\ell_7=1,\\
P_ph_{p,\ell}^-&=1-z_p^{\ell+1},&
P_ph_{p,\ell}^+-1&=(P_p-1)z_p^{\ell+1}\ge0.
\end{aligned}
$$

对 $F_6=1-x+x^2$ 与 $F_{12}=1-x^2+x^4$，分别用 $z=x(1-x)$ 与 $z=x^2(1-x^2)$，取 $h^-=1+z$，$h^+=1+z+(4/3)z^2$。对 $F_8=1+x^4$ 与 $F_9=1+x^3+x^6$，分别用 $c=2,3$ 和 $z=1-F/c$，取 $h^-=(1+z)/c$，$h^+=h^-+z^2$。对 $F_{10}=1-x+x^2-x^3+x^4$，用 $z=x(1-x)(1+x^2)$，取 $h^-=1+z$，$h^+=1+z+2z^2$。几何余项恒等式和 $F_6,F_{12}\ge3/4$、$F_{10}\ge1/2$ 证明这些界。

新增因子的界同样需要证明。因为 $1/2\le\Phi_{14}\le1$，有

$$
\begin{aligned}
z_{14}&=1-\Phi_{14}=x(1-x)(1+x^2+x^4)\in[0,1/2],\\
h_{14}^-&=1+z_{14},&h_{14}^+&=1+z_{14}+2z_{14}^2,\\
\Phi_{14}h_{14}^-&=1-z_{14}^2,&
\Phi_{14}h_{14}^+-1&=z_{14}^2(1-2z_{14})\ge0.
\end{aligned}
$$

乘起全部十二个下界、上界因子，得 $H^-\le1/S_{14}\le H^+$。对凸函数 $s\mapsto t^{4s}$ 使用两面板中点与四面板梯形求积，减去 $t^4$ 再除以 $1-t^4$，得到

$$
\frac{t(1+t+2t^2)}{2(1+t)(1+t^2)}
 \le K(t^4)\le
\frac{1+3t+5t^2+7t^3}{8(1+t)(1+t^2)}.
$$

端点由连续延拓给出；两界之差恰为 $(1-t)/(8(1+t))$。对 $0\le s\le1$，将两个剩余倒数也改为多项式界：

$$
\begin{aligned}
z&=(1-s)/2,&g^-(s)&=(1+z+z^2+z^3)/2,&g^+(s)&=g^-(s)+z^4,\\
(1+s)g^-(s)&=1-z^4,&(1+s)g^+(s)-1&=sz^4\ge0,\\
G^\pm(t)&=g^\pm(t)g^\pm(t^2),\\
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{14}(t^4)\le U$，并保留完整 Jacobian $4t^3$。$D,m$ 的次数均为 $887$，矩的被积多项式次数至多为 $1138$。逐单项式积分 $\int_0^1t^n\,dt=1/(n+1)$ 明确定义全部二十六个有理输入。真实锚点误差属于

$$
q-\widehat q\in\mathcal C
 :=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

在 $D=0$ 处误差被积函数也为零，取 $\xi=0$ 即可。后面的预算将覆盖每个 $e\in\mathcal C$，不只覆盖真实误差或两个常符号端点。

## M.8.7.3 变号核的积分绝对系数界

写出次数六十二的 Bernstein 展开：

$$
\begin{aligned}
\beta_i(x)&=\binom{62}{i}x^i(1-x)^{62-i},&
Q(x)&=Z\beta(x),\\
Q_k(x)&=\sum_rW_{kr}x^r,&
Z_{ki}&=\sum_{r\le i}W_{kr}\frac{\binom{i}{r}}{\binom{62}{r}},&
H&=Z^{\top}\mathsf J_{14}Z.
\end{aligned}
$$

精确有理计算给出 $H$ 的六个负条目：以下三个及其转置。它们不只是基底选取带来的粗糙性；核本身在角点已经为负：

$$
\begin{aligned}
H_{0,62}&=-5880,&H_{1,62}&=-\frac{104076}{31},&
H_{2,62}&=-\frac{850836}{1891},\\
q_0&=(1/k)_{k=2}^{14},&q_1&=((k-1)/(2k))_{k=2}^{14},\\
q_0^{\top}\mathsf J_{14}q_1&=-\frac7{429},&
Q(0)^{\top}\mathsf J_{14}Q(1)&=360360\left(-\frac7{429}\right)=-5880.
\end{aligned}
$$

因此不能照搬首截止正核的常符号最大值论证。改为引入六十三个严格正的有理质量。对任意允许的 $\xi$，令

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,\\
\eta_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\xi(t)\,dt,&
|\eta_i|&\le\omega_i,& e&=Z\eta,&b&=Z\omega,\\
e^{\top}\mathsf J_{14}e
 &\le\sum_{i,j}|H_{ij}|\omega_i\omega_j\\
 &=b^{\top}\mathsf J_{14}b
   +2\sum_{H_{ij}<0}|H_{ij}|\omega_i\omega_j
 =:E_{\mathrm{abs}}<\frac{3831}{5000}.
\end{aligned}
$$

因为 $D(0)>0$ 且每个 $\beta_i$ 在 $(0,1)$ 上为正，所有 $\omega_i$ 均严格为正。求和包含有序条目 $(i,j)$。逐项的绝对值不等式证明这个界，不需要核正性，也不声称该上界可达到。它只为六个负条目付出额外代价：

$$
\begin{aligned}
0.76616170&<b^{\top}\mathsf J_{14}b<0.76616172,\\
0.00000029753597&<E_{\mathrm{abs}}-b^{\top}\mathsf J_{14}b
 <0.00000029753599,\\
0.76616200&<E_{\mathrm{abs}}<0.76616201.
\end{aligned}
$$

所有有限小数均表示精确有理数。可直接按幂矩计算质量：

$$
v_k=\int_0^1 4t^3D(t)t^{4k}\,dt,\qquad
\omega_i=\binom{62}{i}\sum_{j=0}^{62-i}(-1)^j\binom{62-i}{j}v_{i+j}.
$$

### M.8.7.3.1 二十一函数：有效倒数与四十个新矩 {#sec-appm-nyman-k21-signed-obstruction}

积分负系数的代价可以控制锚点能量，却不能替代完整方向误差。二十一函数给出一个明确的区分：整个误差盒的锚点能量小于 $0.95069069$，但其中一个合法共享端点的完整平方方向误差大于 $1.04077808$。下面三个小节中的对象均在二十一函数空间中重新定义；它们不覆盖十四、十五函数的对象，也不改变[二十函数三次倒数修复](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k20-cubic-certificate)的中点与证书。这仍是**手工推导，未在 Lean 中形式化**。

取 $Tc=\sum_{k=1}^{21}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le21$。仿射约束仍是 $a^{\top}c=1$，不是单位 Hilbert 范数。单元计算给出

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{21},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&A&=\lim_M A_M,\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
\mathsf J_M&=A_M^{-1},\\
B&=\sum_{k=2}^{21}\left(\frac{k-1}{k}\right)^2
 =\frac{23701753159393063}{1548353599752960},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

尾界仍来自有界留数与望远镜求和。首二十个留数向量的独立性由同一个降序消元证明：坐标二十一先给出 $\sum_{j=1}^{20}jc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从 $k=20$ 降到 $2$ 消去 $c_{20},\ldots,c_2$，再得 $c_1=0$。因此 $A_M$ 恰在 $M\ge21$ 时正定，$A$ 也正定。

沿用前述 $P_k,R_k,K,G^{\pm}$ 的精确定义，并令 $\widetilde H_{20}^{\pm}$ 为二十函数三次修复中明确给出的倒数乘积。新因子、分母与留数多项式为

$$
\begin{aligned}
\Phi_{21}&=1-x+x^3-x^4+x^6-x^8+x^9-x^{11}+x^{12},\\
(1+x+x^2)\Phi_{21}&=1+x^7+x^{14},&
S_{21}&=S_{20}\Phi_{21}=\prod_{d=2}^{21}\Phi_d,\\
Q_k&=R_kS_{21}/P_k\quad(2\le k\le21),&
\deg S_{21}&=139,&\deg Q_k&=138,\\
S_{21}(0)&=1,&S_{21}(1)&=232792560=\operatorname{lcm}(1,\ldots,21).
\end{aligned}
$$

每个 $P_k$ 整除 $S_{21}$，而 $S_{21}$ 整除 $P_{232792560}$；各分圆因子在 $[0,1]$ 上为正，故 $Q_k>0$。周期与二十函数相同，却不能继承其积分中点。$\Phi_{21}$ 的次数十二 Bernstein 系数恰为

$$
\left(1,\frac{11}{12},\frac56,\frac{83}{110},\frac{338}{495},
\frac{245}{396},\frac{173}{308},\frac{203}{396},\frac{47}{99},
\frac5{11},\frac{31}{66},\frac12,1\right).
$$

基函数非负且和为一，故 $5/11\le\Phi_{21}\le1$。不能照搬下界 $1/2$：$\Phi_{21}(3/4)=8352709/16777216<1/2$。相应的有效倒数界是

$$
\begin{aligned}
z&=1-\Phi_{21}\in[0,6/11],&h_{21}^-&=1+z,&
h_{21}^+&=1+z+\tfrac{11}{5}z^2,\\
\Phi_{21}h_{21}^-&=1-z^2,&
\Phi_{21}h_{21}^+-1&=z^2(\tfrac65-\tfrac{11}{5}z)\ge0,\\
H_{21}^{\pm}&=\widetilde H_{20}^{\pm}h_{21}^{\pm},&
H_{21}^-&\le1/S_{21}\le H_{21}^+.
\end{aligned}
$$

若把 $11/5$ 错换成 $2$，上界残差为 $z^2(1-2z)$，在 $x=3/4$ 严格为负。这里保留全部先前因子的精确选择，特别是 $P_{17},P_{19}$ 的三十一阶倒数和 $\Phi_{20}$ 的三次倒数。$H_{21}^-,H_{21}^+$ 的次数分别为 $1267,1406$。

留数生成式与非负积分仍给出 $q=\int_0^1Q(x)K(x)/S_{21}(x)\,dx$。用前述复合求积界与 $G^{\pm}$ 重新定义全部输入：

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{21}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{21}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt.
\end{aligned}
$$

其中 $L\le K(t^4)/S_{21}(t^4)\le U$，$D\ge0$。$H$ 之外的两个求积多项式次数为 $12,15$，$D,m$ 的次数均为 $5639$，全部四十个矩的被积多项式次数至多为 $6194$。按单项式精确积分，并保留完整 Jacobian $4t^3$。前十九个中点坐标全部不同于二十函数三次修复的中点，另有一个新坐标；不声称跨维数的误差集合嵌套或实际误差比较。

### M.8.7.3.2 点态变号与小于一的完整误差盒锚点界

用次数一百三十八的 Bernstein 基底定义

$$
\begin{aligned}
\beta_i(x)&=\binom{138}{i}x^i(1-x)^{138-i}\quad(0\le i\le138),&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,&b&=Z\omega,\\
\mathcal C_{21}&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_{21}&=\{Z\eta:|\eta_i|\le\omega_i\},&
\mathcal C_{21}&\subseteq\mathcal B_{21},&\pm b&\in\mathcal C_{21}.
\end{aligned}
$$

$D(0)>0$、连续性与基函数在内部为正，证明全部 $139$ 个质量严格为正。逐坐标积分证明集合包含，常数 $\xi=\pm1$ 给出两个端点。真实误差 $q-\widehat q\in\mathcal C_{21}$：在 $D>0$ 处取 $\xi=(K(t^4)/S_{21}(t^4)-m)/D$，在 $D=0$ 处取零；该处的分子也为零。

系数矩阵 $\mathsf H=Z^{\top}\mathsf J_{21}Z$ 的 $19321$ 个条目中恰有 $32$ 个为负，最小值位于角点。负系数通常不足以证明连续核变号，但这里 Bernstein 顶点恒等式给出

$$
\begin{aligned}
\Gamma_{21}(x,y)&=Q(x)^{\top}\mathsf J_{21}Q(y),\\
\Gamma_{21}(0,1)&=\mathsf H_{0,138}=\mathsf H_{138,0}=-3499524,\\
\Gamma_{21}(1/1024,1023/1024)&<0,&\Gamma_{21}(x,x)&>0\quad(0\le x\le1).
\end{aligned}
$$

因此连续核在严格内部也有负值，而对角线上严格为正。这里的二变量 Gram 核 $\Gamma_{21}$ 与求积核 $K$ 是不同对象。它仍在 Gram 意义下半正定：对任意有限节点 $x_i$ 与实权 $c_i$，二次和等于 $(\sum_i c_iQ(x_i))^{\top}\mathsf J_{21}(\sum_i c_iQ(x_i))\ge0$；失去的是逐点非负性。

角点还有一个不依赖倒数精度的短证明。令 $V$ 的行为 $v_j$，$1\le j\le20$，$W=\operatorname{diag}(1/[j(j+1)])$。由 $A_{21}=V^{\top}WV$、$Q(0)=v_1$ 与 $Q_k(1)=232792560(k-1)/(2k)$，精确求解 $V^{\top}\gamma=Q(1)$ 得 $\gamma_1=-1749762$，残差为零。于是 $Q(0)^{\top}\mathsf J_{21}Q(1)=e_1^{\top}W^{-1}\gamma=2\gamma_1=-3499524$。提高倒数精度或 Bernstein 次数都不能使这个固定核逐点非负；后续改进仍须控制符号，或改变 Gram 截止等明确对象。

保留全部负系数代价，按有序条目求和：

$$
\begin{aligned}
E&=b^{\top}\mathsf J_{21}b,&
N_-&=\sum_{\mathsf H_{ij}<0}(-\mathsf H_{ij})\omega_i\omega_j,\\
e^{\top}\mathsf J_{21}e
 &\le\sum_{i,j}|\mathsf H_{ij}|\omega_i\omega_j=E+2N_-
 \quad(e\in\mathcal B_{21}),\\
0.95069048&<E<0.95069049,\\
0.95069068&<E+2N_-<0.95069069<1.
\end{aligned}
$$

第一行不等式逐项使用 $|\eta_i|\le\omega_i$；负条目带来两倍修正。这是整个盒上的充分上界，不声称可达到，也不认定锚点能量的最大端点。所有有限小数均表示精确有理数。

### M.8.7.3.3 完整端点障碍与二十坐标变分见证

定义此中点对应的完整平方误差：

$$
\begin{aligned}
y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,&
w_*&=T(e_1-Z_0A^{-1}q),\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

配方证明 $w_*$ 是此固定仿射空间中唯一的最小范数方向。只有代入真实误差时，最后一行才将比较方向识别为 $w_*$；其他 $e$ 比较的是 $T(e_1-Z_0A^{-1}(\widehat q+e))$。

取 $N=4096$，$A_+=A_N+(B/N)I$，$y=\mathsf J_{21}\widehat q$，$u_\sigma=\widehat q+\sigma b$。尾界与逆序给出 $A_N\preceq A\preceq A_+$ 和 $A_+^{-1}\preceq A^{-1}\preceq\mathsf J_N$。先展开完整二次型，再夹逼，得

$$
\begin{aligned}
\lambda_\sigma&=y^{\top}A_Ny-2y^{\top}u_\sigma+u_\sigma^{\top}A_+^{-1}u_\sigma,\\
\upsilon_\sigma&=y^{\top}A_+y-2y^{\top}u_\sigma+u_\sigma^{\top}\mathsf J_Nu_\sigma,\\
\lambda_\sigma&\le\mathcal F_{21}(\sigma b)\le\upsilon_\sigma.
\end{aligned}
$$

两端保留完全相同的混合项 $-2y^{\top}u_\sigma$。精确有理比较给出下表的向外区间；表中区间分别包含上下界，不是对实际解析误差的测量。

| $\sigma$ | $\lambda_\sigma$ 的区间 | $\upsilon_\sigma$ 的区间 |
| --- | --- | --- |
| $-1$ | $(1.04077808,1.04077809)$ | $(1.07100561,1.07100562)$ |
| $+1$ | $(0.77498612,0.77498613)$ | $(0.84802618,0.84802619)$ |

所以 $-b\in\mathcal C_{21}$ 且 $\mathcal F_{21}(-b)>1.04077808>26/25>1$。命题“每个整数 $M\ge21$、每个 $e\in\mathcal C_{21}$ 都有 $\mathcal F_M(e)<1$”为假，对更大的 $\mathcal B_{21}$ 也为假。这个端点已经属于可测共享误差集，障碍不由盒放大造成。加深 Gram 夹逼而保持中点与端点不变，无法修复一个已严格大于一的完整无限 Gram 误差。

同一障碍还有较浅的向量证书。正定性给出 $u^{\top}A^{-1}u\ge2u^{\top}s-s^{\top}As$，两边之差恰为 $(s-A^{-1}u)^{\top}A(s-A^{-1}u)$。因此对 $u=\widehat q-b$ 及任意实向量 $s$，

$$
\mathcal F_{21}(-b)\ge
y^{\top}A_Ny-2y^{\top}u+2u^{\top}s-s^{\top}(A_N+(B/N)I)s.
$$

取 $s$ 为下列向量的 $1/1000$ 倍：

$$
(-5,-11,-13,-10,-6,-22,6,0,-14,9,28,25,31,37,33,37,44,52,81,132)^{\top}.
$$

在 $N=1024$ 时，右端严格位于 $(1.03905970,1.03905971)$，已足以排除统一小于一的结论。它不需要深截止的逆序证书。$N=4096$ 时右端位于 $(1.04077763,1.04077764)$；向量由 $A_+^{-1}u$ 舍入取得，舍入损失是非负二次型，已包含而未丢弃。两个证书使用相同中点、端点与完整无限 Gram 二次型。

两种精确算法核对全部四十个矩、一百三十九个幂矩、一百三十九个正质量、全部一万九千三百二十一个核系数及两个完整端点夹逼。第一种使用幂基积分、原生有理 Gram 求和与矩阵求逆；第二种递归重建分圆因子、以二项展开重建倒数，以有理节点插值重建求积因子与 Bernstein 多项式，并用移位矩积分、公共分母整数 Gram 求和与无分数正 LDL 求解。所有 Bareiss 除法精确，枢轴为正，求解残差为零；符号修正与较浅向量见证另行复算。这是同一工作者的两种算法，不是独立算术评审，也不是 Lean 验证；解析恒等式、可测集合归属与矩阵不等式由上述手工证明负责。

这里排除的是指定包络下的统一完整误差界。合成端点不等于真实解析误差；没有给出真实误差下界、最坏误差或最优精度，也没有证明随维数增长的 Nyman 密度、零点单重性或独立 RH 证明。推导未使用另行冻结的经典 RH 定理。

### M.8.7.3.4 三次倒数修复：保留核的符号并覆盖全部截止 {#sec-appm-nyman-k21-cubic-certificate}

障碍取决于包络及其中点，核的符号变化却不依赖倒数精度。现在只将 $\Phi_{21}$ 的一次倒数包络换成三次包络，保留 $\Phi_{20}$ 的三次选择和全部原生 Gram 对象。重新积分后，对每个整数 $M\ge21$，整个新 Bernstein 误差盒的完整平方方向误差均小于 $98869819/100000000<99/100$。这仍是**手工推导，未在 Lean 中形式化**；上一小节的中点、端点及其障碍原样保留。

沿用 $z=1-\Phi_{21}$。前述 Bernstein 系数在开区间上给出严格界 $0<z<6/11$：所有基函数在那里严格为正，而系数并非全等于任一端值。取

$$
\begin{aligned}
h_{21,3}^-&=1+z+z^2+z^3,&
h_{21,3}^+&=h_{21,3}^-+\tfrac{11}{5}z^4,\\
\Phi_{21}h_{21,3}^-&=1-z^4,&
\Phi_{21}h_{21,3}^+-1&=z^4(\tfrac65-\tfrac{11}{5}z)\ge0,\\
h_{21,3}^--h_{21}^-&=z^2(1+z),&
h_{21}^+-h_{21,3}^+&=z^2(1+z)(\tfrac65-\tfrac{11}{5}z),\\
H_{21,3}^{\pm}&=\widetilde H_{20}^{\pm}h_{21,3}^{\pm},&
H_{21,3}^-&\le1/S_{21}\le H_{21,3}^+.
\end{aligned}
$$

两个差在 $(0,1)$ 上严格为正，所以新乘积严格收紧旧包络。系数仍须为 $11/5$，不能从 $\Phi_{20}$ 复制 $2$；新乘积的次数为 $1291,1430$。仅在本小节内，以下 $L,U,D,m,\widehat q,b,\omega,\mathcal C_{21},\mathcal B_{21},y_M,r_M,\mathcal F_M$ 均指这个三次包络重新定义的对象；$A_M,A,\mathsf J_M,B,Q,Z,q,w_*$ 保持不变。

在上面明确给出的积分式中以 $H_{21,3}^{\pm}$ 代替 $H_{21}^{\pm}$，重算 $L,U,D,m,\widehat q,b,\omega$；按相同共享误差与配方式重新定义 $\mathcal C_{21},\mathcal B_{21},y_M,r_M,\mathcal F_M$，仅使用本三次包络的中点。

$D,m$ 的次数均为 $5735$，四十个分量矩的被积式次数至多为 $6290$。保留 Jacobian $4t^3$，逐单项式精确积分。二十个中点坐标全部改变，且每个分量积分区间严格嵌套于旧区间；严格嵌套本身并不证明中心移动，后者另由精确算术核对。连续性、$D(0)>0$ 与基函数的内部正性证明全部 $139$ 个质量严格为正。

同一可测比值在 $D=0$ 处取零，证明 $q-\widehat q\in\mathcal C_{21}\subseteq\mathcal B_{21}$ 与 $\pm b\in\mathcal C_{21}$。对任意正定矩阵 $J$，定义保留符号代价的上界：

$$
\begin{aligned}
H(J)&=Z^{\top}JZ,\\
W(J)&=\sum_{i,j}|H(J)_{ij}|\omega_i\omega_j\\
 &=b^{\top}Jb+2\sum_{H(J)_{ij}<0}(-H(J)_{ij})\omega_i\omega_j,\\
e^{\top}Je&\le W(J)\quad(e\in\mathcal B_{21}).
\end{aligned}
$$

首截止仍有 $32$ 个负系数，最小值仍为 $Q(0)^{\top}\mathsf J_{21}Q(1)=-3499524$。新宽度在开区间严格小于旧宽度，故每个新质量均严格减小；固定 $J$ 时，$W_{\mathrm{new}}(J)<W_{\mathrm{old}}(J)$，因为求和系数非负且至少一个为正。这不推出完整误差的单调性：中点与混合项也在变化。精确算术给出

$$
W(\mathsf J_{21})<\frac{17764737}{20000000},\qquad
W(\mathsf J_{8192})<\frac{2109989}{2500000},\qquad
W(\mathsf J_{512})<\frac{42259479}{50000000}.
$$

后两个核的全部系数均大于 $47/25$，这是计算结果，不能从 Gram 正定性推断。下面仍使用对有符号核有效的 $W$，不声称绝对系数界可取到。

对有限段，取 $N=8192$，$d_M=y_M-y_N$。先展开完整二次型，再用 $A\preceq A_N+(B/N)I$ 与 $A^{-1}\preceq\mathsf J_N$。混合项恰为 $-2d_M^{\top}e$，所以

$$
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_N)+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2
 +2\sum_i\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<\frac{98869819}{100000000}
 \quad(21\le M\le511,\ e\in\mathcal B_{21}).
\end{aligned}
$$

逐个核对全部 $491$ 个有理预算；仅将 $W(\mathsf J_N)$ 向上舍入到上述有理界后，最大预算唯一出现在 $M=21$，严格位于 $(0.98869818,0.98869819)$。这没有识别真实误差的最大值，也没有省略混合项。

无限段先使用本页的变分不等式及逆序；它们不要求各个核系数逐项单调：

$$
\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M
 \le W(\mathsf J_{512})+\frac BM\lVert y_M\rVert^2
 \quad(M\ge512,\ e\in\mathcal B_{21}).
$$

要统一控制这里的范数，将整个逆矩阵区间居中。令

$$
\begin{aligned}
L_0&=(A_{16384}+(B/16384)I)^{-1},&
\mathcal D_0&=\mathsf J_{512}-L_0,\\
\Delta_M&=\mathsf J_{512}-\mathsf J_M,&
0&\preceq\Delta_M\preceq\mathcal D_0,\\
R_0&=\max_i\sum_j|\mathcal D_{0,ij}|,&
\mathcal D_0&\preceq R_0I,\\
y_c&=\mathsf J_{512}\widehat q-\tfrac12\mathcal D_0\widehat q,&
\lVert y_M-y_c\rVert^2&\le\tfrac{R_0}{4}
 \widehat q^{\top}\mathcal D_0\widehat q.
\end{aligned}
$$

严格逆序使 $\mathcal D_0$ 正定。置 $C_0=\mathcal D_0^{-1/2}\Delta_M\mathcal D_0^{-1/2}$，则 $0\preceq C_0\preceq I$，从而 $(C_0-I/2)^2\preceq I/4$。将它作用于 $\mathcal D_0^{1/2}\widehat q$，再用 $\mathcal D_0\preceq R_0I$，即得最后一行；这里不假设 $\Delta_M$ 与 $\mathcal D_0$ 交换。

精确向外比较给出

$$
\begin{aligned}
B&<\frac{7653857}{500000},&R_0&<298,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{470317}{100000000},\\
\lVert y_c\rVert&<\frac{1731}{1000},&
\sqrt{298\cdot\frac{470317}{100000000}}&<\frac{11839}{10000},\\
\lVert y_M\rVert&<\frac{1731}{1000}+\frac{11839}{20000}
 =\frac{46459}{20000}\quad(M\ge512).
\end{aligned}
$$

若直接从 $512$ 使用这个统一范数，只得到充分上界 $103067793999642617/102400000000000000\in(1.00652142,1.00652143)$。这是估计的余量，不是端点反例。保持同一个锚在 $512$ 的逆区间，单独覆盖短过渡段：

$$
\begin{aligned}
\mathcal F_M(e)&\le W(\mathsf J_{512})+\frac BM
 \lVert\mathsf J_M\widehat q\rVert^2<0.94182110\\
 &\hspace{28mm}(512\le M\le575,\ e\in\mathcal B_{21}).
\end{aligned}
$$

这 $64$ 个精确比较使用直接 Gram 求解；将锚点上界向上舍入到 $42259479/50000000$ 后仍成立。不需要新中点或另一枚更深的 Gram 矩阵。对剩余全部截止，较小的 $1/M$ 因子使相同逆区间足够：

$$
\begin{aligned}
\mathcal F_M(e)&<\frac{42259479}{50000000}
 +\frac{7653857}{500000M}\left(\frac{46459}{20000}\right)^2\\
 &\le\frac{113886220623642617}{115200000000000000}
 <0.98859567<\frac{98869819}{100000000}\\
 &\hspace{28mm}(M\ge576,\ e\in\mathcal B_{21}).
\end{aligned}
$$

因此 $491+64=555$ 个有限预算与无限尾部覆盖每个整数 $M\ge21$。代入实际误差 $q-\widehat q\in\mathcal C_{21}\subseteq\mathcal B_{21}$，便得到同样严格的真实平方方向误差界。

两种精确算法核对全部四十个矩、一百三十九个幂矩及正质量、首截止全部 $19321$ 个核系数、$512$ 与 $8192$ 的完整核、全部 $555$ 个有限预算及居中尾界输入。幂基积分、原生有理 Gram 求和、求逆及秩一逆更新，与分圆递归、二项倒数和、插值与移位矩、公共分母 Gram 求和及逐截止重新进行的无分数正 LDL 求解一致；所有 Bareiss 除法精确、枢轴为正、求解残差为零。这是同一工作者的两种算法，不是独立算术评审或 Lean 验证；解析恒等式、可测归属与矩阵不等式由上述手工证明负责。

这个固定二十一函数仿射空间中的证书不提供随维数增长的密度极限，也不比较新旧中点的真实误差。先前一次包络的端点障碍仍然成立；三次修复通过重新定义包络及中点取得完整误差界，没有消除首截止核的符号变化。

### M.8.7.3.5 二十二与二十三函数：比较误差前须重新积分 {#sec-appm-nyman-k22-signed-obstruction}

控制固定维数的全部截止，并不保证增加函数后仍有相同控制。下面保留两个不同构造：$S_{22}$ 使用三次 $\Phi_{20},\Phi_{21}$ 与一次 $\Phi_{22}$ 倒数；$S_{23}$ 则保留全部三个三次选择，包括[三次 $\Phi_{22}$ 修复](#sec-appm-nyman-k22-cubic-certificate)，再加入三十一阶 $P_{23}$ 倒数。两个新误差盒的锚点能量均小于一，但各自包含使完整误差超过一的共享端点。以下仍为**手工推导，未在 Lean 中形式化**；每种包络保留各自的中点与证明。

对每个 $n\in\{22,23\}$ 分别取 $Tc=\sum_{k=1}^n c_k\rho_k$、$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$。将二十一函数的留数、Gram、尾界与锚点公式按 $2\le k\le n$ 重新定义。约束 $a^{\top}c=1$ 是仿射归一化，不是单位 Hilbert 范数。留数有界与望远镜求和仍给出 $0\preceq A-A_N\preceq(B/N)I$。首 $n-1$ 个留数行的线性关系中，第 $n$ 坐标给出 $\sum_jjc_j=0$，其他坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从 $k=n-1$ 降到 $2$ 依次消去 $c_{n-1},\ldots,c_2$，再得 $c_1=0$。因此 $A_M$ 恰在 $M\ge n$ 时正定，$A$ 也正定。

沿用 $P_k,R_k,K,G^{\pm}$。由 $(1+x)\Phi_{22}=1+x^{11}$、$1+x\le2$ 与 $x^{11}\le x$ 得 $1/2\le\Phi_{22}\le1$。因此

$$
\begin{aligned}
\Phi_{22}&=\sum_{r=0}^{10}(-x)^r,&z&=1-\Phi_{22}\in[0,1/2],\\
h_{22}^-&=1+z,&h_{22}^+&=1+z+2z^2,\\
\Phi_{22}h_{22}^-&=1-z^2,&\Phi_{22}h_{22}^+-1&=z^2(1-2z)\ge0,\\
S_{22}&=S_{21}\Phi_{22},&H_{22}^{\pm}&=H_{21,3}^{\pm}h_{22}^{\pm}.
\end{aligned}
$$

另一构造中 $\Phi_{23}=P_{23}$。令 $z_{23}=1-P_{23}/23\in[0,22/23]$，用几何余项恒等式取

$$
\begin{aligned}
h_{23}^-&=\frac1{23}\sum_{r=0}^{31}z_{23}^r,&h_{23}^+&=h_{23}^-+z_{23}^{32},\\
P_{23}h_{23}^-&=1-z_{23}^{32},&P_{23}h_{23}^+-1&=(P_{23}-1)z_{23}^{32}\ge0,\\
S_{23}&=S_{22}P_{23},&H_{23}^{\pm}&=H_{22,3}^{\pm}h_{23}^{\pm},\\
S_n&=\prod_{d=2}^n\Phi_d,&Q_k&=R_kS_n/P_k\quad(2\le k\le n).
\end{aligned}
$$

全部倒数因子非负，故 $H_n^-\le1/S_n\le H_n^+$。每个 $P_k$ 整除 $S_n$，$Q_k$ 在 $[0,1]$ 上为正。保留 $\Phi_{21}$ 的系数 $11/5$、$\Phi_{20}$ 的三次选择及 $P_{17},P_{19}$ 的三十一阶选择。$S_{23}$ 构造还保留三次 $\Phi_{21},\Phi_{22}$，不继承上面的一次 $H_{22}$。周期 $\mathcal L=S_n(1)=\operatorname{lcm}(1,\ldots,n)$ 与多项式次数如下：

| $n$ | $\mathcal L$ | $\deg S_n$ | $\deg Q_k$ | $(\deg H_n^-,\deg H_n^+)$ |
| --- | --- | --- | --- | --- |
| $22$ | $232792560$ | $149$ | $148$ | $(1301,1450)$ |
| $23$ | $5354228880$ | $171$ | $170$ | $(2003,2174)$ |

留数生成式给出 $q=\int_0^1Q(x)K(x)/S_n(x)\,dx$。对表中每行分别在前述求积式中使用 $H_n^{\pm}$，重新定义 $L,U,D,m,\widehat q,b$，始终保留完整 Jacobian $4t^3$。$n=22$ 时 $D,m$ 的次数均为 $5815$，$n=23$ 时均为 $8711$；$42$ 与 $44$ 个分量矩被积式的次数分别至多为 $6410$ 与 $9394$。逐单项式精确积分。从三次二十一函数构造进入一次二十二函数构造时，原 $20$ 个中点坐标全部改变；从三次二十二函数构造进入二十三函数构造时，原 $21$ 个坐标全部改变，各增加一个新坐标。不声称跨维数的误差集合嵌套或实际误差排序。

对每行以 $d=\deg Q_k$ 重新定义 Bernstein 基底与误差集合：

$$
\begin{aligned}
\beta_i(x)&=\binom di x^i(1-x)^{d-i}\quad(0\le i\le d),&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0,&b&=Z\omega,\\
\mathcal C_n&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},\\
\mathcal B_n&=\{Z\eta:|\eta_i|\le\omega_i\},&
q-\widehat q&\in\mathcal C_n\subseteq\mathcal B_n,&\pm b&\in\mathcal C_n.
\end{aligned}
$$

连续性、$D(0)>0$ 与基函数的内部正性证明全部 $149$ 或 $171$ 个质量严格为正。逐坐标积分给出盒包含，常数 $\xi=\pm1$ 给出端点。实际误差的归属使用可测比值 $(K(t^4)/S_n(t^4)-m)/D$；在 $D=0$ 处取零，分子在那里也为零。

### M.8.7.3.6 有限 Möbius 反演读出负角点

对每种构造令 $\mathsf H=Z^{\top}\mathsf J_nZ$、$\Gamma_n(x,y)=Q(x)^{\top}\mathsf J_nQ(y)$。精确计算得到：

| $n$ | 有序系数总数 | 负系数个数 | 最小值 $\Gamma_n(0,1)=\mathsf H_{0,d}$ |
| --- | --- | --- | --- |
| $22$ | $22201$ | $94$ | $-14751528$ |
| $23$ | $29241$ | $28$ | $-111333156$ |

两种情形均有 $\Gamma_n(1/1024,1023/1024)<0$，且在 $0\le x\le1$ 上 $\Gamma_n(x,x)>0$。连续性给出内部变号；但由于 $\mathsf J_n$ 正定，每个有限 Gram 二次型仍非负。失去的是点态非负性。

角点的证明不依赖求积精度。令 $V$ 的行为 $v_1,\ldots,v_{n-1}$，$W=\operatorname{diag}(1/[j(j+1)])$。求解 $V^{\top}\gamma=Q(1)$，结合 $A_n=V^{\top}WV$、$Q(0)=v_1$，得 $\Gamma_n(0,1)=2\gamma_1$。将第 $k$ 个留数坐标乘以 $k$，再用第 $n$ 坐标消去 $\sum_jj\gamma_j$。令 $C_k=\sum_{j=k}^{n-1}\gamma_j$、$C_n=0$，由有限除数 Möbius 反演得

$$
\begin{aligned}
G(k)&:=\sum_{j=1}^{n-1}\lfloor j/k\rfloor\gamma_j
 =\frac{\mathcal L}{2}(n/k-1)
 =\sum_{r\le\lfloor(n-1)/k\rfloor}C_{rk}\quad(1\le k<n),\\
C_k&=\frac{\mathcal L}{2}
 \sum_{r\le\lfloor(n-1)/k\rfloor}\mu(r)\left(\frac n{kr}-1\right),&
\gamma_j&=C_j-C_{j+1}.
\end{aligned}
$$

第一行在 $k=1$ 时就是第 $n$ 坐标恒等式。所有原留数坐标的残差为零，不使用多项式求积或矩阵求逆：

| $n$ | $C_1$ | $C_2$ | $\gamma_1$ |
| --- | --- | --- | --- |
| $22$ | $224862528$ | $232238292$ | $-7375764$ |
| $23$ | $5285234676$ | $5340901254$ | $-55666578$ |

加密倒数不能改变这两个固定核的负角点。对 $e=Z\eta\in\mathcal B_n$，逐项取绝对值并保留每个有序负条目的代价：

$$
\begin{aligned}
E&=b^{\top}\mathsf J_nb,&
W_{\mathrm{abs}}&=E+2\sum_{\mathsf H_{ij}<0}(-\mathsf H_{ij})\omega_i\omega_j
 =\sum_{i,j}|\mathsf H_{ij}|\omega_i\omega_j,\\
e^{\top}\mathsf J_ne&\le W_{\mathrm{abs}}.
\end{aligned}
$$

| $n$ | $E$ 的区间 | $W_{\mathrm{abs}}-E$ 的区间 | $W_{\mathrm{abs}}$ 的区间 |
| --- | --- | --- | --- |
| $22$ | $(0.95212673,0.95212674)$ | $(0.00000184,0.00000185)$ | $(0.95212857,0.95212858)$ |
| $23$ | $(0.95471533,0.95471534)$ | $(0.00000007,0.00000008)$ | $(0.95471540,0.95471541)$ |

有限小数均为精确有理数。这些充分锚点界覆盖整个误差盒，不声称可达到，也尚未控制完整方向误差。

### M.8.7.3.7 完整误差超过一：逆夹逼与短向量给出同一障碍

对每个新中点，按 M.8.7.3.3 的配方式在 $n-1$ 个坐标中重新定义 $y_M,r_M,w_*,\mathcal F_M$。因此 $w_*$ 是这个固定仿射空间中的唯一最小范数方向，且 $\lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q)$。其他 $e$ 比较的是合成方向 $T(e_1-Z_0A^{-1}(\widehat q+e))$。

取 $N=4096$、$A_+=A_N+(B/N)I$、$y=\mathsf J_n\widehat q$ 与 $u_\sigma=\widehat q+\sigma b$。展开完整二次型，再用 $A_N\preceq A\preceq A_+$ 与逆序，得到相同的完整逆夹逼。两端保留完全相同的混合项 $-2y^{\top}u_\sigma$：

$$
\begin{aligned}
\lambda_\sigma&=y^{\top}A_Ny-2y^{\top}u_\sigma+u_\sigma^{\top}A_+^{-1}u_\sigma,\\
\upsilon_\sigma&=y^{\top}A_+y-2y^{\top}u_\sigma+u_\sigma^{\top}\mathsf J_Nu_\sigma,\\
\lambda_\sigma&\le\mathcal F_n(\sigma b)\le\upsilon_\sigma.
\end{aligned}
$$

| $n$ | $\sigma$ | $\lambda_\sigma$ 的区间 | $\upsilon_\sigma$ 的区间 |
| --- | --- | --- | --- |
| $22$ | $-1$ | $(1.03454144,1.03454145)$ | $(1.06109192,1.06109193)$ |
| $22$ | $+1$ | $(0.77857390,0.77857391)$ | $(0.85079336,0.85079337)$ |
| $23$ | $-1$ | $(1.03537381,1.03537382)$ | $(1.06614733,1.06614734)$ |
| $23$ | $+1$ | $(0.78534093,0.78534094)$ | $(0.86375306,0.86375307)$ |

每种构造均有 $-b\in\mathcal C_n$ 且 $\mathcal F_n(-b)>31/30>1$。这已否定“全部整数 $M\ge n$、全部 $e\in\mathcal C_n$ 的完整误差小于一”，也否定相应的盒命题。障碍不是盒放大造成的；中点与误差集合固定时，加深 Gram 夹逼不能修复严格下界。

较短的算术验证只需 $u=\widehat q-b$ 与有理向量 $s$。对正定平方配方得 $u^{\top}A^{-1}u\ge2u^{\top}s-s^{\top}As$，再用尾界得到

$$
\mathcal F_n(-b)\ge
y^{\top}A_Ny-2(y-s)^{\top}u-s^{\top}A_Ns-(B/N)\lVert s\rVert^2.
$$

分别使用下列向量，坐标次序为 $k=2,\ldots,n$：

$$
\begin{aligned}
s_{22}&=\tfrac1{1000}(-6,-10,-10,-10,-4,-20,3,2,-1,-19,28,\\
 &\hspace{18mm}25,32,32,33,35,38,43,56,78,131)^{\top},\\
s_{23}&=\tfrac1{1000}(-7,-11,-8,-11,-3,-16,-2,4,4,-15,16,\\
 &\hspace{18mm}24,32,30,34,34,37,39,48,59,80,123)^{\top}.
\end{aligned}
$$

| $n$ | $N=256$ 的下界区间 | $N=1024$ 时 |
| --- | --- | --- |
| $22$ | $(1.02633467,1.02633468)$ | $(1.03289714,1.03289715)$ |
| $23$ | $(1.02704449,1.02704450)$ | $(1.03370772,1.03370773)$ |

两种情形都只用 $255$ 个留数行，便得到超过 $41/40>1$ 的下界。直接求和留数配对的平方，复得 $n=22$、$N=1024$ 的界及表中两个 $n=23$ 的界。这些计算不使用深 Gram 逆矩阵；首截止求解精确满足 $A_ny=\widehat q$。在 $N=4096$，将 $A_+^{-1}u$ 舍入为所列向量的损失恰为 $(s-A_+^{-1}u)^{\top}A_+(s-A_+^{-1}u)\ge0$，已计入而未丢弃。$n=23$ 的相应下界位于 $(1.03537372,1.03537373)$。

两种精确算法核对全部 $42$ 或 $44$ 个分量矩、$149$ 或 $171$ 个幂矩及正质量、全部 $22201$ 或 $29241$ 个核条目和两个完整端点夹逼。幂基积分、原生有理 Gram 求和及求逆，与分圆递归、二项倒数和、有理节点插值、移位矩、公共分母 Gram 求和及无分数正 LDL 求解一致；所有 Bareiss 除法精确、枢轴为正、求解残差为零。符号代价、内部负值、短向量与有限 Möbius 反演另行重放。这是同一工作者的两种算法，不是独立算术评审或 Lean 验证；解析恒等式、可测归属与矩阵不等式由上述手工证明负责。

合成端点不等于实际解析误差。这些结果没有给出实际误差下界、最优端点、跨中点排序、随维数增长的 Nyman 密度、零点单重性或独立 RH 证明；也不排除更紧的倒数包络，推导未使用另行冻结的经典 RH 定理。


### M.8.7.3.8 收紧倒数：同一变号核的完整误差修复 {#sec-appm-nyman-k22-cubic-certificate}

要覆盖每个可逆截止，就必须处理首截止的端点障碍；收紧倒数会改变包络及其中点。这里比较两种修复：二十二函数使用三次 $\Phi_{22}$ 倒数，二十三函数使用六十三阶 $P_{23}$ 倒数。下述**手工推导，未在 Lean 中形式化**，分别给出每个整数 $M\ge22$ 的完整平方方向误差小于 $98619361/100000000<99/100$，以及每个整数 $M\ge23$ 的完整平方方向误差小于 $99087437/100000000<1$。每个界覆盖各自的整个新 Bernstein 盒；前述包络的障碍仍在各自中点成立。

第一种修复沿用 $z=1-\Phi_{22}$，开区间上 $0<z<1/2$，并保留三次 $\Phi_{20},\Phi_{21}$。定义

$$
\begin{aligned}
h_{22,3}^-&=1+z+z^2+z^3,&h_{22,3}^+&=h_{22,3}^-+2z^4,\\
\Phi_{22}h_{22,3}^-&=1-z^4,&\Phi_{22}h_{22,3}^+-1&=z^4(1-2z)\ge0,\\
H_{22,3}^{\pm}&=H_{21,3}^{\pm}h_{22,3}^{\pm},&
H_{22,3}^-&\le1/S_{22}\le H_{22,3}^+.
\end{aligned}
$$

新旧因子的差为 $h_{22,3}^--h_{22}^-=z^2(1+z)>0$ 与 $h_{22}^+-h_{22,3}^+=z^2(1+z)(1-2z)>0$，故乘积包络在 $(0,1)$ 上严格收紧。第二种修复保留全部三个三次选择，只改变前述三十一阶 $P_{23}$ 倒数对。令 $z_{23}=1-P_{23}/23\in[0,22/23]$，设

$$
\begin{aligned}
h_{23,63}^-&=\frac1{23}\sum_{r=0}^{63}z_{23}^r,&h_{23,63}^+&=h_{23,63}^-+z_{23}^{64},\\
P_{23}h_{23,63}^-&=1-z_{23}^{64},&P_{23}h_{23,63}^+-1&=(P_{23}-1)z_{23}^{64}\ge0,\\
H_{23,63}^{\pm}&=H_{22,3}^{\pm}h_{23,63}^{\pm},&H_{23,63}^-&\le1/S_{23}\le H_{23,63}^+.
\end{aligned}
$$

等比和在 $(0,1)$ 上严格提高倒数下界、降低倒数上界：对 $\ell=31,63$，两侧残差分别为 $z_{23}^{\ell+1}$ 与 $(P_{23}-1)z_{23}^{\ell+1}$。保留的正因子维持这种嵌套。两种修复均保留 $\Phi_{21}$ 的系数 $11/5$ 与三十一阶 $P_{17},P_{19}$ 倒数对。

对每个 $n\in\{22,23\}$ 分别将修复后的 $H^{\pm}$ 代入该维数前述积分式，重新定义 $L,U,D,m,\widehat q,b,\omega,\mathcal C_n,\mathcal B_n,y_M,r_M,\mathcal F_M$；保留各自的 $A_M,A,\mathsf J_M,B,Q,Z,q,w_*$。$n=22$ 的乘积次数为 $1321,1470$，$n=23$ 的为 $2707,2878$。$D,m$ 的次数分别均为 $5895$ 或 $11527$；$42$ 或 $44$ 个分量矩的被积多项式次数至多 $6490$ 或 $12210$。保留雅可比 $4t^3$ 逐项精确积分。全部 $21$ 或 $22$ 个中点坐标改变，由算术另行核对；每个分量区间严格嵌套于相同维数的前一包络。

每个新宽度在开区间严格减小，且有 $D(0)>0$。同一可测比值与 Bernstein 非负性证明 $q-\widehat q\in\mathcal C_n\subseteq\mathcal B_n$、$\pm b\in\mathcal C_n$，全部 $149$ 或 $171$ 个质量满足 $0<\omega_{\mathrm{new},i}<\omega_{\mathrm{old},i}$。保留 $W(J)=\sum_{i,j}|(Z^{\top}JZ)_{ij}|\omega_i\omega_j$，便有 $e^{\top}Je\le W(J)$。首截止核不变：$n=22$ 有 $94$ 个有序负系数、角点为 $-14751528$；$n=23$ 则为 $28$ 个与 $-111333156$。缩小质量会降低固定 $J$ 的 $W(J)$，却不比较不同中点的实际误差。

使用[二十一函数三次修复](#sec-appm-nyman-k21-cubic-certificate)已证明的有限预算与居中逆区间不等式，现全部在 $n-1$ 维坐标中计算。取相同的 $N=8192$、逆区间锚点 $512$ 与下界截止 $16384$，分别重新定义 $L_0,\mathcal D_0,R_0,y_c$。精确向外比较给出：

| 量 | 严格上界，$n=22$ | 严格上界，$n=23$ |
| --- | --- | --- |
| $W(\mathsf J_n)$ | $1397953/1562500$ | $44903869/50000000$ |
| $W(\mathsf J_{8192})$ | $21328173/25000000$ | $8572741/10000000$ |
| $W(\mathsf J_{512})$ | $21356349/25000000$ | $85838399/100000000$ |
| $B$ | $16218871/1000000$ | $3426761/200000$ |
| $R_0$ | $314$ | $405$ |
| $\widehat q^{\top}\mathcal D_0\widehat q$ | $121653/25000000$ | $124703/25000000$ |
| $\lVert y_c\rVert$ | $1747/1000$ | $217/125$ |
| $\sqrt{R_{\mathrm{up}}q_{\mathrm{up}}}$ | $6181/5000$ | $7107/5000$ |
| $\lVert y_M\rVert\ (M\ge512)$ | $23651/10000$ | $24467/10000$ |

这里 $R_{\mathrm{up}},q_{\mathrm{up}}$ 是表中 $R_0,\widehat q^{\top}\mathcal D_0\widehat q$ 的上界。整数平方比较给出 $\sqrt{314\cdot121653/25000000}<6181/5000$ 与 $\sqrt{405\cdot124703/25000000}<7107/5000$。居中逆区间的证明不要求矩阵交换；将变动界的一半加到中心界：$1747/1000+(6181/5000)/2=23651/10000$，或 $217/125+(7107/5000)/2=24467/10000$。

各自在 $512$ 与 $8192$ 的深截止核每个系数都大于 $47/25$；这是直接计算，不是 Gram 正性推论。有限预算保留 $d_M=y_M-y_N$ 的完整混合项 $-2d_M^{\top}e$，逐一使用其绝对线性代价 $2\sum_i\omega_i|(Z^{\top}d_M)_i|$。仅将 $W(\mathsf J_N)$ 向上舍入到表中上界后，精确比较给出：

| $n$ | 初始截止 | 个数 | 唯一的充分预算最大值位置 | 最大值区间 |
| --- | --- | --- | --- | --- |
| $22$ | $22\le M\le511$ | $490$ | $M=22$ | $(0.98619360,0.98619361)$ |
| $23$ | $23\le M\le511$ | $489$ | $M=24$ | $(0.99087436,0.99087437)$ |

这些是充分预算的最大值，不是真实误差或共享端点的最优值；第二行说明不能只查首个可逆截止。直接从 $512$ 使用统一范数，分别仅给出 $(1.03144823,1.03144824)$ 或 $(1.05871367,1.05871368)$ 内的上界，都不能据此声称端点障碍。保持各自的中点与逆区间，逐一计算 $W(\mathsf J_{512})+(B/M)\lVert\mathsf J_M\widehat q\rVert^2$。维数 $22$ 的 $512\le M\le703$ 共 $192$ 个预算均小于 $0.95885265$；维数 $23$ 的 $512\le M\le831$ 共 $320$ 个预算均小于 $0.96864424$，即使把各锚点界向上舍入到表中值仍成立。余下无限尾部分别满足

$$
\begin{aligned}
\mathcal F_M(e)&<\frac{21356349}{25000000}
 +\frac{16218871}{1000000M}\left(\frac{23651}{10000}\right)^2\\
 &\le\frac{69211825427714671}{70400000000000000}
 <0.98312253<\frac{98619361}{100000000}
 \quad(M\ge704,\ e\in\mathcal B_{22}),\\
\mathcal F_M(e)&<\frac{85838399}{100000000}
 +\frac{3426761}{200000M}\left(\frac{24467}{10000}\right)^2\\
 &\le\frac{1256529657158133}{1280000000000000}
 <0.98166380<\frac{99087437}{100000000}
 \quad(M\ge832,\ e\in\mathcal B_{23}).
\end{aligned}
$$

因此 $490+192=682$ 或 $489+320=809$ 个有限比较与对应的无限尾部覆盖每个整数 $M\ge n$。将实际误差的归属代入完成平方恒等式，给出 $\lVert Tr_M-w_*\rVert_2^2$ 的同一界；没有假设截止单调性，也没有丢弃混合项。新六十三阶中点的首个 $N=4096$ 夹逼仅给出 $0.97564227<\mathcal F_{23}(-b)<1.00398061$；跨过一的区间尚无定论，而完整证书证明了上界。旧三十一阶中点仍保留端点下界 $1.03537381$。

幂基积分、有理求逆与秩一逆更新，同分圆递归、二项倒数和、插值与移位矩、公共分母 Gram 求和及逐截止重新进行的无分数正 LDL 求解一致。它们核对全部 $42$ 或 $44$ 个矩、$149$ 或 $171$ 个幂矩及正质量、首截止全部 $22201$ 或 $29241$ 个核系数、两个深截止完整核、$682$ 或 $809$ 个有限预算及居中尾界输入。二十三函数的核只需求解 $22$ 个原生坐标向量，并核对全部 $171$ 个传送列的残差为零，即可避免重复求解而不改变任何条目。所有 Bareiss 除法精确、枢轴为正、求解残差为零。这是同一工作者的两种算法，不是独立算术评审或 Lean 验证；可测归属与矩阵不等式由上述手工论证负责。

这些固定维数的证书不给出增长维数的密度极限、零点单重性、不同中点间实际误差的次序或独立 RH 证明。它们不使用另行冻结的经典 RH 定理。下面恢复十四函数的对象，完成其有限预算与无限尾部证明。

## M.8.7.4 有限 Gram 块与全部无限尾部

对每个 $M\ge14$，逆序给出 $\mathsf J_M\preceq\mathsf J_{14}$。将上面的绝对系数界用于锚点项，保留到 $A_{1024}$ 的全部有限 Gram 块处理尾项。逐个比较全部 $242$ 个有理预算，得到

$$
\begin{aligned}
\mathcal F_M(e)&:=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\mathcal F_M(e)&<C_M:=\frac{3831}{5000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{93}{100}\\
 &\hspace{35mm}(14\le M\le255,\ e\in\mathcal C).
\end{aligned}
$$

最大充分预算位于 $M=14$；这并非实际误差的单调性断言。有限计算可以用下列秩一递推逐步推进：

$$
\mathsf J_{M+1}=\mathsf J_M-
\frac{(\mathsf J_Mv_M)(\mathsf J_Mv_M)^{\top}}
 {M(M+1)+v_M^{\top}\mathsf J_Mv_M}.
$$

在 $M=256$ 处，整个平方上的正核证书重新可用。精确有理比较给出

$$
\min_{i,j}(Z^{\top}\mathsf J_{256}Z)_{ij}>\frac{15}{8},\qquad
E_{256}:=b^{\top}\mathsf J_{256}b<\frac{701}{1000}.
$$

因为 Bernstein 基函数非负，Fubini 与 $|\xi|\le1$ 给出每个 $e\in\mathcal C$ 的 $e^{\top}\mathsf J_{256}e\le E_{256}$。其他无限多个截止只用逆序，不要求各自的核逐点为正。定义

$$
\begin{aligned}
L_0&=(A_{4096}+(B/4096)I)^{-1},&\mathcal D_0&=\mathsf J_{256}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{256},&
0&\preceq\Delta_M:=\mathsf J_{256}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{256}\widehat q\rVert^2&<\left(\frac{77}{50}\right)^2,&
\operatorname{tr}\mathcal D_0&<211,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{87}{10000}.
\end{aligned}
$$

前两行来自 Gram 尾界与逆序，最后一行是有限有理计算。对半正定矩阵有 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$，因此

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &\le(\operatorname{tr}\mathcal D_0)\widehat q^{\top}\mathcal D_0\widehat q
 <211\cdot\frac{87}{10000}<\left(\frac{34}{25}\right)^2,\\
\lVert y_M\rVert&<\frac{77}{50}+\frac{34}{25}=\frac{29}{10},\\
\mathcal F_M(e)&<\frac{701}{1000}
 +\frac{9073}{1000M}\left(\frac{29}{10}\right)^2\\
 &\le\frac{25575993}{25600000}<\frac{9991}{10000}<1
 \quad(M\ge256,\ e\in\mathcal C).
\end{aligned}
$$

结合有限预算，完整松弛二次型对每个 $M\ge14$ 与每个 $e\in\mathcal C$ 都小于 $9991/10000$。代入真实误差 $e=q-\widehat q$ 才将比较方向识别为 $w_*$，从而得到实际平方方向误差界。

两种精确算法分别核对全部二十六个锚点矩、六十三个正质量、两个核、全部有限预算和逆矩阵夹逼。第一种使用幂基积分、Gaussian 求逆与秩一递推；第二种从十六个有理节点恢复至多十五次的核因子，以二百八十一个有理 Newton 节点和移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$ 积分，并从六十三个节点恢复 $Q_k$ 与 Bernstein 基函数。正 LDL 分解的求解残差严格为零。两种算法的交叉核对不是独立评审，也不是 Lean 验证；解析积分、误差集合归属与变分不等式仍由上述手工论证负责。

这个十四函数证书说明，首截止核变号并不自动妨碍完整方向误差小于一；需要控制的是积分后的负系数代价。它不比较不同中点的实际误差，也不证明维数增长时的 Nyman 密度、零点单重性或新的独立 RH 证明；推导没有使用另行冻结的经典 RH 定理。

## M.8.7.5 十五函数：控制变号代价与后移的预算峰值 {#sec-appm-nyman-k15-signed-kernel}

这个积分方法也能处理第十五个函数，但不能继承十四函数的数值中点。新增因子不改变余数周期，却改变每个锚点矩。以下重新定义十五函数空间中的全部矩阵、锚点与误差集合；结论是每个整数 $M\ge15$ 的完整平方方向误差小于 $97/100$。这仍是**手工推导，未在 Lean 中形式化**。

### M.8.7.5.1 实际空间与新增倒数因子

现在取 $Tc=\sum_{k=1}^{15}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le15$。单元计算、仿射约束 $a^{\top}c=1$ 与完整变分不等式仍适用，但其中的对象均为新对象：

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{15},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{15}\left(\frac{k-1}{k}\right)^2
 =\frac{1291318874641}{129859329600}<\frac{1243}{125},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

若前十四个留数向量满足线性关系，坐标十五先给出 $\sum_jjc_j=0$，再从坐标十四降到坐标二，依次消去 $c_{14},\ldots,c_2$，最后消去 $c_1$。所以 $A_M$ 恰在 $M\ge15$ 时正定。记前面明确给出的十四函数分母及倒数多项式乘积为 $S_{14}$ 与 $H_{14}^{\pm}$，令

$$
\begin{aligned}
\Phi_{15}&=1-x+x^3-x^4+x^5-x^7+x^8,\\
S_{15}&=S_{14}\Phi_{15}=\prod_{d=2}^{15}\Phi_d,&
Q_k&=R_kS_{15}/P_k\quad(2\le k\le15).
\end{aligned}
$$

每个 $P_k$ 整除 $S_{15}$，后者整除 $P_{360360}$：所有根都是阶数至多十五、且阶数整除 $360360=\operatorname{lcm}(1,\ldots,15)$ 的单根。$S_{15}$ 次数为 $71$，每个 $Q_k$ 次数为 $70$，且 $S_{15}(0)=1$、$S_{15}(1)=360360$。新增因子的次数八 Bernstein 系数为

$$
\left(1,\frac78,\frac34,\frac9{14},\frac{39}{70},\frac12,\frac12,\frac12,1\right).
$$

基函数非负且和为一，因此 $1/2\le\Phi_{15}\le1$。这直接证明新倒数界，而非依靠浮点取样：

$$
\begin{aligned}
z_{15}&=1-\Phi_{15}=x(1-x)(1+x+x^3+x^6)\in[0,1/2],\\
h_{15}^-&=1+z_{15},&h_{15}^+&=1+z_{15}+2z_{15}^2,\\
\Phi_{15}h_{15}^-&=1-z_{15}^2,&
\Phi_{15}h_{15}^+-1&=z_{15}^2(1-2z_{15})\ge0,\\
H_{15}^{\pm}&=H_{14}^{\pm}h_{15}^{\pm},&
H_{15}^-&\le1/S_{15}\le H_{15}^+.
\end{aligned}
$$

### M.8.7.5.2 重算中点与完整共享误差

共同周期消去仍给出 $q=\int_0^1Q(x)K(x)/S_{15}(x)\,dx$。保留前面的复合求积界与 $G^{\pm}$，但使用新乘积定义

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{15}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{15}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{15}(t^4)\le U$，所以真实误差 $q-\widehat q\in\mathcal C$；在 $D>0$ 处取被包围函数与 $m$ 之差除以 $D$，在 $D=0$ 处取零。完整 Jacobian 是 $4t^3$。$D,m$ 的次数均为 $951$，十四个宽度矩与十四个中点矩的被积多项式次数至多为 $1234$。逐单项式积分明确给出全部二十八个新有理输入。

定义实际最小方向及完整松弛误差。前面的变分证明逐字适用于此处的新矩阵，对每个实向量 $e$ 都成立：

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&
r_M&=e_1-Z_0y_M,&R_M&=A-A_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e)\\
 &\le e^{\top}\mathsf J_Me+y_M^{\top}R_My_M,\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

最后一行才把比较方向识别为实际的 $w_*$；对其他允许的 $e$，只使用完整二次型，不作这种识别。

### M.8.7.5.3 八个负系数的完整积分代价

取次数七十的 Bernstein 基，进行相同的精确基变换：

$$
\begin{aligned}
\beta_i(x)&=\binom{70}{i}x^i(1-x)^{70-i},&Q&=Z\beta,\\
Q_k(x)&=\sum_rW_{kr}x^r,&
Z_{ki}&=\sum_{r\le i}W_{kr}\frac{\binom{i}{r}}{\binom{70}{r}},&
H&=Z^{\top}\mathsf J_{15}Z.
\end{aligned}
$$

这次 $H$ 有八个负条目，恰为以下四个及其转置。角点直接证明核确实为负，不能仅由常符号端点控制全部共享误差：

$$
\begin{aligned}
H_{0,70}&=-6300,&H_{1,70}&=-\frac{34434}{7},&
H_{2,70}&=-\frac{76290}{23},&H_{3,70}&=-\frac{175158}{119},\\
q_0&=(1/k)_{k=2}^{15},&q_1&=((k-1)/(2k))_{k=2}^{15},\\
q_0^{\top}\mathsf J_{15}q_1&=-\frac5{286},&
Q(0)^{\top}\mathsf J_{15}Q(1)&=360360\left(-\frac5{286}\right)=-6300.
\end{aligned}
$$

令 $\omega_i=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt$，共七十一个严格正的有理质量；因为 $D(0)>0$ 且连续，而每个基函数在 $(0,1)$ 上为正。任意 $e\in\mathcal C$ 都可写为 $Z\eta$，其中 $|\eta_i|\le\omega_i$，且 $b=Z\omega$。与十四函数情形相同的逐项绝对值论证给出

$$
\begin{aligned}
e^{\top}\mathsf J_{15}e
 &\le\sum_{i,j}|H_{ij}|\omega_i\omega_j\\
 &=b^{\top}\mathsf J_{15}b
  +2\sum_{H_{ij}<0}|H_{ij}|\omega_i\omega_j
 =:E_{\mathrm{abs}}<\frac{81113}{100000},\\
0.81112380&<b^{\top}\mathsf J_{15}b<0.81112382,\\
0.00000038345088&<E_{\mathrm{abs}}-b^{\top}\mathsf J_{15}b
 <0.00000038345089,\\
0.81112419&<E_{\mathrm{abs}}<0.81112420.
\end{aligned}
$$

求和仍按有序条目计算，有限小数均为精确有理数。质量可按前面的幂矩公式计算，只将次数六十二换成七十。此界覆盖每个可测共享误差，不声称上界可达到。

### M.8.7.5.4 后移的有限峰值与无限截止

对全部 $497$ 个整数截止，逆序与到 $A_{1024}$ 的完整有限 Gram 块给出

$$
\begin{aligned}
\mathcal F_M(e)&<C_M:=\frac{81113}{100000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{97}{100}\\
 &\hspace{35mm}(15\le M\le511,\ e\in\mathcal C),\\
0.96859373&<C_{16}<0.96859374<\frac{97}{100}.
\end{aligned}
$$

唯一的最大充分预算在 $M=16$，并非首个可逆截止 $M=15$；不能只检查首截止。各预算仍可用前面的秩一逆矩阵递推精确复算，这不主张实际误差单调。

在 $M=512$ 处重新取得整平方上的正核，随后用逆序控制全部更晚截止。有限有理计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{15}{8},&
E_{512}:=b^{\top}\mathsf J_{512}b&<\frac{747}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512},&
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{39}{25}\right)^2,&
\operatorname{tr}\mathcal D_0&<170,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{477}{100000}.
\end{aligned}
$$

Bernstein 非负性和 Fubini 给出每个 $e\in\mathcal C$ 的 $e^{\top}\mathsf J_{512}e\le E_{512}$。对半正定矩阵使用同一个迹界，得到

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<170\cdot\frac{477}{100000}<\left(\frac{91}{100}\right)^2,\\
\lVert y_M\rVert&<\frac{39}{25}+\frac{91}{100}=\frac{247}{100},\\
\mathcal F_M(e)&<\frac{747}{1000}
 +\frac{1243}{125M}\left(\frac{247}{100}\right)^2\\
 &\le\frac{553914187}{640000000}<\frac{87}{100}<\frac{97}{100}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

因此全部整数 $M\ge15$、全部 $e\in\mathcal C$ 都满足完整二次型小于 $97/100$；真实误差的集合归属给出实际平方方向误差界。这里没有丢弃混合项，也没有假定无限多个截止的核都为正。

两种精确算法核对了全部二十八个矩、七十一个正质量、两个截止核、全部 $497$ 个有限预算和无限尾部夹逼量。幂基积分、Gaussian 求逆与秩一递推构成第一种方法；第二种从十六个有理节点恢复核因子，以三百零五个有理 Newton 节点积分次数至多 $304$ 的 $x$ 多项式，使用移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$，并从七十一个节点恢复 $Q_k$ 与 Bernstein 基函数。正 LDL 分解另行核对求解，残差严格为零。这是同一计算者使用两种算法，既不是独立评审，也不是 Lean 验证；解析积分、可测误差集合与变分比较由上述手工论证负责。

这个固定十五函数证书说明，控制积分后的变号代价还必须检查首截止以后的完整预算峰值。十四函数与十五函数的中点各自重新计算，不能据充分界比较两者的实际误差。它不证明函数数目增长时误差趋零、Nyman 密度、零点单重性或独立 RH 证明；推导没有使用另行冻结的经典 RH 定理。

## M.8.7.6 十六函数：在完整逆矩阵夹逼中保留混合项 {#sec-appm-nyman-k16-complete-sandwich}

完整逆夹逼在每个整数 $M\ge16$ 给出 $24/25$ 的平方方向误差界。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k16-complete-sandwich)。

### M.8.7.6.1 新空间、周期与全部三十个矩

新周期为 $720720$，全部三十个矩重新计算。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8761-新空间周期与全部三十个矩)。

### M.8.7.6.2 整平方正性与完整二次型

整核系数的最小值为 $2$，但锚点能量与完整方向误差仍须区分。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8762-整平方正性与完整二次型)。

### M.8.7.6.3 有限逆矩阵夹逼保留全部混合项

全部 $496$ 个有限预算保留混合项，且小于 $24/25$。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8763-有限逆矩阵夹逼保留全部混合项)。

### M.8.7.6.4 一个逆序夹逼覆盖全部无限截止

逆序从截止 $512$ 起给出小于 $23/25$ 的完整尾部保证。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8764-一个逆序夹逼覆盖全部无限截止)。

## M.8.7.7 十七函数：正核仍有七阶包络障碍 {#sec-appm-nyman-k17-seventh-order-obstruction}

七阶包络中的两个合成端点都使完整二次型超过一，不能据此下界真实误差。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k17-seventh-order-obstruction)。

### M.8.7.7.1 新周期、七阶倒数与全部三十二个矩

新周期为 $12252240$，七阶包络要求重算全部三十二个矩。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8771-新周期七阶倒数与全部三十二个矩)。

### M.8.7.7.2 正性只控制锚点能量

正核给出的最大锚点能量超过一；这本身尚不是方向误差的下界。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8772-正性只控制锚点能量)。

### M.8.7.7.3 无限 Gram 二次型的两个端点障碍

负、正端点的完整二次型分别大于 $1.63469908$ 与 $1.09597669$。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#m8773-无限-gram-二次型的两个端点障碍)。

### M.8.7.7.4 十五阶收紧：锚点能量小于一仍不够 {#sec-appm-nyman-k17-fifteenth-order-obstruction}

十五阶锚点能量小于一，负端点的完整误差仍大于 $1.11047983$。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k17-fifteenth-order-obstruction)。

### M.8.7.7.5 三十一阶包络：一致控制完整误差 {#sec-appm-nyman-k17-thirty-first-order-certificate}

三十一阶重算中点后，对每个整数 $M\ge17$ 的完整误差均小于 $122/125$。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k17-thirty-first-order-certificate)。

## M.8.7.8 十八函数：以绝对行和控制无限尾部 {#sec-appm-nyman-k18-complete-certificate}

最大绝对行和控制逆矩阵差，使每个整数 $M\ge18$ 的完整误差小于 $123/125$。 [完整推导与数值界](appendix-m-nyman-positive-kernel-certificates.md#sec-appm-nyman-k18-complete-certificate)。
