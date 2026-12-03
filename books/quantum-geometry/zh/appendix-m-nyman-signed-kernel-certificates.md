# M.8.7 变号 Nyman 核的积分绝对系数证书 {#sec-appm-nyman-k14-signed-kernel}

[十三函数的精度修复](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction)通过收紧倒数包络控制完整方向误差。增加第十四个函数后，首个可逆截止处的共享核却真正变号。几何上，这意味着两个局部误差方向在逆 Gram 度量下可以成钝角；把所有误差都取同一符号，便未必给出最坏能量。下面先积分每个非负 Bernstein 基函数的质量，再对系数取绝对值。这个方法保留变号部分的完整代价，并给出每个整数 $M\ge14$ 的平方方向误差小于 $9991/10000<1$ 的证书。以下均为**手工推导，未在 Lean 中形式化**。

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
