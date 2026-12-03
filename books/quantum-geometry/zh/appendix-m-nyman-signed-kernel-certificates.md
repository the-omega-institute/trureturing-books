# M.8.7 变号 Nyman 核的积分绝对系数证书 {#sec-appm-nyman-k14-signed-kernel}

[十三函数的精度修复](appendix-m-nyman-direction-certificates.md#sec-appm-nyman-k13-cubic-obstruction)通过收紧倒数包络控制完整方向误差。增加第十四个函数后，首个可逆截止处的共享核却真正变号。几何上，这意味着两个局部误差方向在逆 Gram 度量下可以成钝角；把所有误差都取同一符号，便未必给出最坏能量。下面先积分每个非负 Bernstein 基函数的质量，再对系数取绝对值。这个方法保留变号部分的完整代价，并给出每个整数 $M\ge14$ 的平方方向误差小于 $9991/10000<1$ 的证书。以下均为**手工推导，未在 Lean 中形式化**。 十五函数的推广重新计算中点，并说明为何还需检查首截止之后的预算峰值。十六函数的延伸则展示另一种改进：在同一中点上保留混合项，以完整逆矩阵夹逼减少充分预算。十七函数的七阶包络随后给出精度障碍：即使整个共享核为正，允许误差的完整二次型仍可能大于一。十五阶收紧进一步把最大锚点能量降到一以下，但完整误差的负端点障碍仍然存在。三十一阶包络则通过重算全部中点矩、控制完整混合项，给出每个整数 $M\ge17$ 的平方方向误差小于 $122/125$ 的证书。 十八函数的延伸保留这些倒数选择，以最大绝对行和收紧无限尾部，得到每个整数 $M\ge18$ 的完整平方方向误差小于 $123/125$ 的保证。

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

加入第十六个函数后，首截止核重新处处为正，但把锚点能量与 Gram 尾项分别估计仍会损失精度。更有效的做法是在同一个有限逆矩阵夹逼中展开完整误差，让中点与尾项的相互作用保留下来。下面对每个整数 $M\ge16$、每个允许的可测共享误差给出完整平方方向误差小于 $24/25$ 的证书。这是**手工推导，未在 Lean 中形式化**。

### M.8.7.6.1 新空间、周期与全部三十个矩

现在令 $Tc=\sum_{k=1}^{16}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le16$。在这个新空间中重新定义

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{16},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{16}\left(\frac{k-1}{k}\right)^2<\frac{10823}{1000},&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

这些恒等式仍由开单元上的直接积分与望远镜求和给出。留数向量有界，故相关积分及级数收敛。首十五个留数向量线性无关：一个线性关系的坐标十六先给出 $\sum_jjc_j=0$，其余坐标给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从坐标十五降到二依次消元，最后消去 $c_1$。所以 $A_M$ 恰在 $M\ge16$ 时正定。

保留本页已经逐因子证明的 $S_{15}$、$H_{15}^{\pm}$、$P_k$ 与 $R_k$，新增

$$
\begin{aligned}
\Phi_{16}&=1+x^8,&S_{16}&=S_{15}\Phi_{16}=\prod_{d=2}^{16}\Phi_d,&
Q_k&=R_kS_{16}/P_k\quad(2\le k\le16),\\
z_{16}&=(1-x^8)/2\in[0,1/2],&
h_{16}^-&=(1+z_{16})/2,&h_{16}^+&=h_{16}^-+z_{16}^2,\\
\Phi_{16}h_{16}^-&=1-z_{16}^2,&
\Phi_{16}h_{16}^+-1&=x^8z_{16}^2\ge0,\\
H_{16}^{\pm}&=H_{15}^{\pm}h_{16}^{\pm},&
H_{16}^-&\le1/S_{16}\le H_{16}^+.
\end{aligned}
$$

每个 $P_k$ 整除 $S_{16}$，而后者整除 $P_{720720}$，因为 $720720=\operatorname{lcm}(1,\ldots,16)$，且所有割圆根都是单根。$S_{16}$ 的次数为 $79$，每个 $Q_k$ 的次数为 $78$，且 $S_{16}(0)=1$、$S_{16}(1)=720720$。因此共同周期与分母都已经改变。

锚点仍满足 $q=\int_0^1Q(x)K(x)/S_{16}(x)\,dx$。使用本页已经证明、包括连续端点的复合求积界及 $G^{\pm}$，重新定义

$$
\begin{aligned}
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{16}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{16}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{16}(t^4)\le U$，完整 Jacobian 为 $4t^3$。$D,m$ 的次数均为 $1015$，三十个矩的被积多项式次数至多为 $1330$。逐单项式积分明确给出十五个宽度矩和十五个中点矩；没有沿用十五函数的数值中点。在 $D>0$ 处取 $\xi=(K(t^4)/S_{16}(t^4)-m)/D$，在其余处取零，便证明真实误差 $q-\widehat q\in\mathcal C$。

### M.8.7.6.2 整平方正性与完整二次型

使用次数七十八的 Bernstein 基与七十九个正质量：

$$
\begin{aligned}
\beta_i(x)&=\binom{78}{i}x^i(1-x)^{78-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{78}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt,\\
e&=Z\eta,&|\eta_i|&\le\omega_i,&b&=Z\omega\quad(e\in\mathcal C).
\end{aligned}
$$

因为 $D(0)>0$ 且连续，所有 $\omega_i$ 均严格为正。精确有理计算给出整个系数矩阵的正性，而不仅是一个正角点：

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{16}Z)_{ij}&=2,&
q_0&=(1/k)_{k=2}^{16},&q_1&=((k-1)/(2k))_{k=2}^{16},\\
q_0^{\top}\mathsf J_{16}q_1&=\frac{103}{2145},&
Q(0)^{\top}\mathsf J_{16}Q(1)&=34608,\\
0.83207524&<b^{\top}\mathsf J_{16}b<0.83207526<1.
\end{aligned}
$$

所以非负 Bernstein 基、Fubini 与 $|\xi|\le1$ 给出每个 $e\in\mathcal C$ 的 $e^{\top}\mathsf J_{16}e\le b^{\top}\mathsf J_{16}b$。同样的论证适用于下面明确核对为正的其他截止；它不假定所有截止的核都为正。

约束 $a^{\top}c=1$ 仍是仿射归一化。配方给出唯一的最小方向，以及对任意实误差向量定义的完整二次型：

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

只有最后一行使用真实锚点来识别 $w_*$。对其他允许误差，以下估计只控制完整二次型。

### M.8.7.6.3 有限逆矩阵夹逼保留全部混合项

对任意 $N\ge16$，有 $A_N\preceq A\preceq A_N+(B/N)I$ 及 $A^{-1}\preceq\mathsf J_N$。先展开，再分别使用这两个半正定序界。令 $y_N=\mathsf J_N\widehat q$、$d_M=y_M-y_N$，得到

$$
\begin{aligned}
\mathcal F_M(e)
 &=y_M^{\top}Ay_M-2y_M^{\top}(\widehat q+e)
   +(\widehat q+e)^{\top}A^{-1}(\widehat q+e)\\
 &\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
      -2d_M^{\top}e+e^{\top}\mathsf J_Ne.
\end{aligned}
$$

这是对每个实向量 $e$ 成立的完整展开，不要求矩阵可交换。若选定截止的整个共享核为正，置 $E_N=b^{\top}\mathsf J_Nb$，并把线性项写成 Bernstein 质量的绝对和，就得到

$$
\mathcal F_M(e)\le E_N+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2
 +2\sum_{i=0}^{78}\omega_i\left|(Z^{\top}d_M)_i\right|
 \qquad(e\in\mathcal C).
$$

此界不要求常符号误差最大化完整二次型。取 $N=4096$，精确有理比较给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{4096}Z)_{ij}&>\frac{187}{100},&
E_{4096}&<\frac{76704}{100000},\\
C'_M&:=\frac{76704}{100000}+d_M^{\top}A_{4096}d_M
 +\frac B{4096}\lVert y_M\rVert^2
 +2\sum_{i=0}^{78}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{24}{25}
 \quad(16\le M\le511,\ e\in\mathcal C),\\
0.95937989&<C'_{16}<0.95937990<\frac{24}{25}.
\end{aligned}
$$

全部 $496$ 个有限比较都成立，唯一的最大充分预算在 $M=16$。这些截止的 $Z^{\top}d_M$ 均逐项非负，故绝对和也等于 $b^{\top}d_M$；保留一般绝对和公式可以清楚看见每个变号的代价。有限预算可用本页给出的秩一递推精确复算，不主张实际误差单调。

在同一个中点与同一个误差集合上，较粗的变分预算也满足

$$
\mathcal F_M(e)<\frac{8321}{10000}
 +y_M^{\top}(A_{1024}-A_M)y_M
 +\frac B{1024}\lVert y_M\rVert^2<\frac{249}{250}
 \quad(16\le M\le511,\ e\in\mathcal C).
$$

这组预算的峰值在 $M=18$，位于精确有理区间 $(0.99555624,0.99555625)$。完整夹逼将同一方向族的充分保证收紧到 $24/25$；两种预算峰值的位置都不是实际误差达到最大值的断言。

### M.8.7.6.4 一个逆序夹逼覆盖全部无限截止

对无限尾部使用前面已经证明的变分界 $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$。只需在一个选定截止证明核正性，再通过逆序控制所有后续截止。有限有理计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{15}{8},&
b^{\top}\mathsf J_{512}b&<\frac{769}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
L_0&\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512},&
0&\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0,\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{77}{50}\right)^2,&
\operatorname{tr}\mathcal D_0&<235,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{493}{100000}.
\end{aligned}
$$

矩阵序界对 $M\ge512$ 成立。半正定矩阵的迹界给出 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$，因此

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<235\cdot\frac{493}{100000}<\left(\frac{27}{25}\right)^2,\\
\lVert y_M\rVert&<\frac{77}{50}+\frac{27}{25}=\frac{131}{50},\\
\mathcal F_M(e)&<\frac{769}{1000}
 +\frac{10823}{1000M}\left(\frac{131}{50}\right)^2\\
 &\le\frac{1170053503}{1280000000}<\frac{23}{25}<\frac{24}{25}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

这里 $e^{\top}\mathsf J_Me\le e^{\top}\mathsf J_{512}e\le b^{\top}\mathsf J_{512}b$ 只使用逆序和选定截止的整平方核正性。结合有限预算，便得到每个整数 $M\ge16$、每个 $e\in\mathcal C$ 的完整二次型小于 $24/25$。真实锚点的集合归属再给出实际平方方向误差界。

两种精确算法交叉核对了全部三十个矩、七十九个正质量、三个选定截止的整个核、全部 $496$ 个有限预算及无限尾部夹逼。第一种按幂基积分，使用 Gaussian 求逆与秩一递推；第二种从十六个有理节点恢复核因子，以三百二十九个有理 Newton 节点积分次数至多 $328$ 的 $x$ 多项式，使用移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$，并从七十九个节点恢复 $Q_k$ 与 Bernstein 基。另行进行的正 LDL 求解残差严格为零，并在 $M=16,18,511$ 核对展开式与未展开式完全相等。这是同一计算者使用两种算法，既不是独立评审，也不是 Lean 验证；可积性、真实误差的集合归属与矩阵序论证仍由手工证明负责。

这个固定十六函数证书改善的是同一中点上的充分保证。它不比较十五函数与十六函数的实际误差，不证明维数增长时误差趋零、Nyman 密度、零点单重性或独立 RH 证明；推导没有使用另行冻结的经典 RH 定理。

## M.8.7.7 十七函数：正核仍有七阶包络障碍 {#sec-appm-nyman-k17-seventh-order-obstruction}

十六函数的成功证书并不自动延伸到下一个维数。十七函数的整个首截止核仍为正，但新增因子的七阶倒数包络允许两个常符号误差，使完整方向二次型都大于一。这是**手工推导，未在 Lean 中形式化**。障碍针对指定中点及其允许误差集合；它不下界真实锚点处的误差。

### M.8.7.7.1 新周期、七阶倒数与全部三十二个矩

现在取 $Tc=\sum_{k=1}^{17}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le17$。在这个新空间中重新定义

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod k}{k}\right)_{k=2}^{17},&
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\lim_{M\to\infty}A_M,\\
\mathsf J_M&=A_M^{-1},&
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
B&=\sum_{k=2}^{17}\left(\frac{k-1}{k}\right)^2,&
0&\preceq A-A_N\preceq\frac BN I.
\end{aligned}
$$

开单元上的积分与望远镜求和再次给出这些恒等式和尾界。留数向量有界，故各级数与积分收敛。首十六个向量线性无关：坐标十七先给出 $\sum_jjc_j=0$，其他坐标再给出 $\sum_j\lfloor j/k\rfloor c_j=0$；从坐标十六降到二依次消去系数，最后得到 $c_1=0$。因此 $A_M$ 恰在 $M\ge17$ 时正定。

保留上面已完整指定的 $S_{16}$、$H_{16}^{\pm}$、$P_k$、$R_k$ 与 $G^{\pm}$，只增加下列因子及其七阶界：

$$
\begin{aligned}
S_{17}&=S_{16}P_{17}=\prod_{d=2}^{17}\Phi_d,&
Q_k&=R_kS_{17}/P_k\quad(2\le k\le17),\\
z_{17}&=1-P_{17}/17\in[0,16/17],&
h_{17}^-&=\frac1{17}\sum_{j=0}^{7}z_{17}^j,&
h_{17}^+&=h_{17}^-+z_{17}^8,\\
P_{17}h_{17}^-&=1-z_{17}^8,&
P_{17}h_{17}^+-1&=(P_{17}-1)z_{17}^8\ge0,\\
H_{17}^{\pm}&=H_{16}^{\pm}h_{17}^{\pm},&
H_{17}^-&\le1/S_{17}\le H_{17}^+.
\end{aligned}
$$

因此原有选择仍为 $\ell_{13}=7$、$\ell_{11}=3$ 与 $\ell_3=\ell_4=\ell_5=\ell_7=1$，新增选择为 $\ell_{17}=7$。每个 $P_k$ 整除 $S_{17}$，后者整除 $P_{12252240}$；周期为 $12252240=\operatorname{lcm}(1,\ldots,17)$。$S_{17}$ 次数为 $95$，每个 $Q_k$ 次数为 $94$，且 $S_{17}(0)=1$、$S_{17}(1)=12252240$。商中的因子在 $[0,1]$ 上为正，故各 $Q_k\ge0$。上下倒数乘积的次数分别为 $283$ 与 $378$。

锚点积分仍由非负留数生成级数给出。使用已经证明的复合求积界及其连续端点，重新定义整个中点和宽度：

$$
\begin{aligned}
q&=\int_0^1\frac{Q(x)K(x)}{S_{17}(x)}\,dx,\\
L(t)&=\tfrac12t(1+t+2t^2)G^-(t)H_{17}^-(t^4),\\
U(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H_{17}^+(t^4),\\
D&=(U-L)/2,&m&=(U+L)/2,\\
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,&
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,\\
\mathcal C&=\left\{\int_0^1 4t^3D(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

这里 $L\le K(t^4)/S_{17}(t^4)\le U$，完整 Jacobian 为 $4t^3$。$D,m$ 的次数均为 $1527$，三十二个矩的被积多项式次数至多为 $1906$。逐单项式积分重新指定全部十六个宽度矩与十六个中点矩，未沿用十六函数的数值中点。取 $D>0$ 处的 $\xi=(K(t^4)/S_{17}(t^4)-m)/D$，其余处取零，便得 $q-\widehat q\in\mathcal C$。常值选择 $\xi=-1,+1$ 同样说明 $-b,+b\in\mathcal C$。

### M.8.7.7.2 正性只控制锚点能量

在九十四次 Bernstein 基上展开，并积分每个基函数的质量：

$$
\begin{aligned}
\beta_i(x)&=\binom{94}{i}x^i(1-x)^{94-i},&Q&=Z\beta,\\
Z_{ki}&=\sum_{r\le i}[x^r]Q_k\frac{\binom{i}{r}}{\binom{94}{r}},&
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt
 \quad(0\le i\le94),\\
b&=Z\omega,&e&=Z\eta,&|\eta_i|&\le\omega_i\quad(e\in\mathcal C).
\end{aligned}
$$

$D\ge0$ 连续且 $D(0)>0$，各基函数在开区间内为正，故全部九十五个质量严格为正。精确有理计算给出整个系数矩阵的界：

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,\\
1.45490446&<b^{\top}\mathsf J_{17}b<1.45490447,\\
e^{\top}\mathsf J_{17}e&\le b^{\top}\mathsf J_{17}b
 \qquad(e\in\mathcal C).
\end{aligned}
$$

最后一行来自非负 Bernstein 基、Fubini 与 $|\xi|\le1$，两个常符号端点均取等号。这个锚点能量已经大于一，但它单独不能下界完整方向误差；混合项仍可能抵消。必须直接检查完整二次型。

### M.8.7.7.3 无限 Gram 二次型的两个端点障碍

约束 $a^{\top}c=1$ 仍是仿射归一化。配方给出真实最小方向，并对任意实误差向量定义

$$
\begin{aligned}
w_*&=T(e_1-Z_0A^{-1}q),&y_M&=\mathsf J_M\widehat q,&r_M&=e_1-Z_0y_M,\\
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

只有真实锚点误差才能在最后一行识别 $w_*$。一般的允许误差 $e$ 对应合成比较方向 $T(e_1-Z_0A^{-1}(\widehat q+e))$；下面的端点障碍属于这些比较方向。

取 $N=4096$，先完整展开，再分别夹逼 Gram 矩阵与其逆矩阵：

$$
\begin{aligned}
A_N^+&=A_N+(B/N)I,&L_N&=(A_N^+)^{-1},&
L_N&\preceq A^{-1}\preceq\mathsf J_N,\\
y&=\mathsf J_{17}\widehat q,&u&=\widehat q+e,\\
\mathcal F_{17}(e)&=y^{\top}Ay-2y^{\top}u+u^{\top}A^{-1}u,\\
y^{\top}A_Ny-2y^{\top}u+u^{\top}L_Nu
 &\le\mathcal F_{17}(e)\le
 y^{\top}A_N^+y-2y^{\top}u+u^{\top}\mathsf J_Nu.
\end{aligned}
$$

这保留全部混合项，不要求矩阵可交换，也不假定常符号端点最大化完整误差。精确计算给出夹逼量的严格有理区间；每个有限小数都表示精确有理数：

| 允许误差 | 下夹逼量所在区间 | 上夹逼量所在区间 |
| --- | --- | --- |
| $e=-b$ | $(1.63469908,1.63469909)$ | $(1.65630930,1.65630931)$ |
| $e=+b$ | $(1.09597669,1.09597670)$ | $(1.16144194,1.16144195)$ |

因此 $\mathcal F_{17}(-b)>1.63469908>1$，且 $\mathcal F_{17}(+b)>1.09597669>1$。任一端点便否定这个中点与包络下“每个 $M\ge17$、每个 $e\in\mathcal C$ 都有 $\mathcal F_M(e)<1$”的断言。这里夹逼的是含无限 Gram 矩阵的完整二次型；单独细化尾界或更换逆矩阵夹逼截止，无法修复这条错误的全称断言。若提高倒数或求积精度，就会改变中点与允许误差集合，必须重算矩与完整二次型。

两种精确算法核对了全部三十二个矩、九十五个正质量、全部 $9025$ 个核系数及两个端点的上下夹逼。第一种按幂基积分并直接有理求逆。第二种从三百七十九个有理 Newton 节点恢复倒数乘积，从十六个节点恢复求积核因子，再以移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$ 积分；它从九十五个节点恢复 $Q_k$ 与 Bernstein 基，以正 LDL 分解求解，残差严格为零。这是同一计算者使用两种算法，既不是独立评审，也不是 Lean 验证；解析积分、可测误差集合与矩阵序论证由上述手工证明提供。

### M.8.7.7.4 十五阶收紧：锚点能量小于一仍不够 {#sec-appm-nyman-k17-fifteenth-order-obstruction}

提高倒数精度确实会缩小锚点区间，但完整误差还取决于中点如何移动。现在只将 $P_{17}$ 的倒数阶数从七提高到十五，保留 $H_{16}^{\pm}$、求积与 Gram 矩阵。上面的七阶对象以下加上标 $[7]$；新对象统一加上标 $[15]$，两组中点不混用。这仍是**手工推导，未在 Lean 中形式化**。

令 $z=z_{17}$，以 $h_{17,7}^{\pm}$ 表示前面的七阶倒数界。新界及嵌套恒等式为

$$
\begin{aligned}
h_{17,15}^-&=\frac1{17}\sum_{j=0}^{15}z^j,&
h_{17,15}^+&=h_{17,15}^-+z^{16},\\
P_{17}h_{17,15}^-&=1-z^{16},&
P_{17}h_{17,15}^+-1&=(P_{17}-1)z^{16}\ge0,\\
h_{17,15}^--h_{17,7}^-&=\frac1{17}\sum_{j=8}^{15}z^j,&
h_{17,7}^+-h_{17,15}^+&=(1-1/P_{17})z^8(1-z^8).
\end{aligned}
$$

两个差在开区间内严格为正。乘上其余正因子与求积因子，便得到更紧的上下包络。全部新矩由下列多项式积分重新指定：

$$
\begin{aligned}
H^{[15],\pm}&=H_{16}^{\pm}h_{17,15}^{\pm},\\
L^{[15]}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^{[15],-}(t^4),\\
U^{[15]}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^{[15],+}(t^4),\\
D^{[15]}&=(U^{[15]}-L^{[15]})/2,&m^{[15]}&=(U^{[15]}+L^{[15]})/2,\\
b^{[15]}&=\int_0^1 4t^3D^{[15]}(t)Q(t^4)\,dt,&
\widehat q^{[15]}&=\int_0^1 4t^3m^{[15]}(t)Q(t^4)\,dt,\\
\mathcal C^{[15]}&=\left\{\int_0^1 4t^3D^{[15]}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

倒数乘积次数为 $411,506$；$D^{[15]},m^{[15]}$ 的次数均为 $2039$，全部三十二个矩的被积多项式次数至多为 $2418$。所有积分保留完整 Jacobian $4t^3$。各 $Q_k$ 在开区间内为正，故十六个积分锚区间都严格收紧，按分量有

$$
\widehat q^{[7]}-b^{[7]}
 <\widehat q^{[15]}-b^{[15]}
 <\widehat q^{[15]}+b^{[15]}
 <\widehat q^{[7]}+b^{[7]}.
$$

精确计算还确认每个中点分量均改变。由新包络取可测比值，仍得 $q-\widehat q^{[15]}\in\mathcal C^{[15]}$，而常值选择给出 $-b^{[15]},+b^{[15]}\in\mathcal C^{[15]}$。在 $D^{[15]}=0$ 处，夹逼迫使真实被积函数等于中点，故比值可定义为零。

Bernstein 矩阵 $Z$ 与整个正核保持不变，但九十五个质量必须以 $D^{[15]}$ 重算。$D^{[15]}\ge0$ 连续且 $D^{[15]}(0)>0$，故每个质量为正。非负基展开与前面的逐系数正性证明

$$
\begin{aligned}
\omega_i^{[15]}&=\int_0^1 4t^3D^{[15]}(t)\beta_i(t^4)\,dt>0,&
b^{[15]}&=Z\omega^{[15]},\\
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,\\
e^{\top}\mathsf J_{17}e
 &\le (b^{[15]})^{\top}\mathsf J_{17}b^{[15]}
 \quad(e\in\mathcal C^{[15]}),\\
0.98412059&<(b^{[15]})^{\top}\mathsf J_{17}b^{[15]}<0.98412060<1.
\end{aligned}
$$

两个常符号端点仍取到相同的最大锚点能量。要检验方向，必须连同新中点保留完整二次型：

$$
\begin{aligned}
y_M^{[15]}&=\mathsf J_M\widehat q^{[15]},&
r_M^{[15]}&=e_1-Z_0y_M^{[15]},\\
\mathcal F_M^{[15]}(e)
 &=(Ay_M^{[15]}-\widehat q^{[15]}-e)^{\top}
 A^{-1}(Ay_M^{[15]}-\widehat q^{[15]}-e),\\
\lVert Tr_M^{[15]}-w_*\rVert_2^2
 &=\mathcal F_M^{[15]}(q-\widehat q^{[15]}).
\end{aligned}
$$

在前面的 $N=4096$ 完整逆夹逼中代入 $y=y_{17}^{[15]}$、$u=\widehat q^{[15]}+e$。同一矩阵序证明逐字适用，得到下列严格有理区间：

| 允许误差 | 下夹逼量所在区间 | 上夹逼量所在区间 |
| --- | --- | --- |
| $e=-b^{[15]}$ | $(1.11047983,1.11047984)$ | $(1.12618727,1.12618728)$ |
| $e=+b^{[15]}$ | $(0.74275564,0.74275565)$ | $(0.78858371,0.78858372)$ |

所以即使所有允许误差的锚点能量都小于一，负端点仍有 $\mathcal F_{17}^{[15]}(-b^{[15]})>1.11047983>1$，否定“每个 $M\ge17$、每个 $e\in\mathcal C^{[15]}$ 都有 $\mathcal F_M^{[15]}(e)<1$”。另一个端点却满足 $\mathcal F_{17}^{[15]}(+b^{[15]})<0.78858372<1$。两端点具有相同锚点能量，差异完全由混合项读出：

$$
\begin{aligned}
\mathcal F_{17}^{[15]}(-b^{[15]})-\mathcal F_{17}^{[15]}(+b^{[15]})
 &=4(b^{[15]})^{\top}(\mathsf J_{17}-A^{-1})\widehat q^{[15]},\\
0.32189611
 &<\mathcal F_{17}^{[15]}(-b^{[15]})-\mathcal F_{17}^{[15]}(+b^{[15]})
 <0.38343164.
\end{aligned}
$$

最后的区间由两端相反的夹逼相减得出。它不指定整个可测误差集合上的最大化者。负端点已下界无限 Gram 完整二次型，因此单独缩小 Gram 尾界松弛仍不能修复这条全称断言；它也没有下界真实锚点误差。

幂基积分与直接有理求逆，以及有理 Newton 插值、移位矩与新正 LDL 求解，两种算法对全部三十二个矩、九十五个正质量、$9025$ 个核系数和两个端点的完整夹逼逐项精确一致。第二种用五百零七个节点恢复倒数乘积，九十五个节点恢复 $Q_k$ 与 Bernstein 基，十六个节点恢复求积核，求解残差严格为零。它们来自同一计算者，不构成独立评审或 Lean 验证。十五阶结果与七阶障碍保持各自的中点；新增精度仍未给出实际锚点的下界、十五阶最优性或任意更高精度的障碍。

### M.8.7.7.5 三十一阶包络：一致控制完整误差 {#sec-appm-nyman-k17-thirty-first-order-certificate}

缩窄误差区间也会移动中点；要使合成方向接近极小方向，必须同时控制这两种变化。仅把 $P_{17}$ 的倒数阶数提高到三十一，保留其余因子、求积与 Gram 矩阵，并重算全部三十二个矩。以下仍是**手工推导，未在 Lean 中形式化**。七阶与十五阶障碍对各自的中点和误差集仍然成立。

记 $z=z_{17}$。新的倒数上下界及其相对于十五阶的严格嵌套关系为

$$
\begin{aligned}
h_{17,31}^-&=\frac1{17}\sum_{j=0}^{31}z^j,&
h_{17,31}^+&=h_{17,31}^-+z^{32},\\
P_{17}h_{17,31}^-&=1-z^{32},&
P_{17}h_{17,31}^+-1&=(P_{17}-1)z^{32}\ge0,\\
h_{17,31}^--h_{17,15}^-&=\frac1{17}\sum_{j=16}^{31}z^j,&
h_{17,15}^+-h_{17,31}^+&=(1-1/P_{17})z^{16}(1-z^{16}).
\end{aligned}
$$

最后两个差在开区间内严格为正。给新对象加上上标 $[31]$，并完整指定其积分：

$$
\begin{aligned}
H^{[31],\pm}&=H_{16}^{\pm}h_{17,31}^{\pm},\\
L^{[31]}(t)&=\tfrac12t(1+t+2t^2)G^-(t)H^{[31],-}(t^4),\\
U^{[31]}(t)&=\tfrac18(1+3t+5t^2+7t^3)G^+(t)H^{[31],+}(t^4),\\
D^{[31]}&=(U^{[31]}-L^{[31]})/2,&m^{[31]}&=(U^{[31]}+L^{[31]})/2,\\
b^{[31]}&=\int_0^1 4t^3D^{[31]}(t)Q(t^4)\,dt,&
\widehat q^{[31]}&=\int_0^1 4t^3m^{[31]}(t)Q(t^4)\,dt,\\
\mathcal C^{[31]}&=\left\{\int_0^1 4t^3D^{[31]}(t)Q(t^4)\xi(t)\,dt:
 \xi\text{ real measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

倒数乘积的次数为 $667,762$；宽度与中点多项式的次数均为 $3063$，三十二个矩的被积式次数至多为 $3442$。保留完整 Jacobian $4t^3$，按 $\int_0^1t^n\,dt=1/(n+1)$ 逐项积分，即指定全部有理输入。其余因子与求积因子在开区间内为正，所以十六个积分锚点区间全部严格缩小：

$$
\widehat q^{[15]}-b^{[15]}
 <\widehat q^{[31]}-b^{[31]}
 <\widehat q^{[31]}+b^{[31]}
 <\widehat q^{[15]}+b^{[15]}.
$$

精确计算确认每个中点分量都改变。在新包络中取可测比值，并在宽度为零处取零，得到 $q-\widehat q^{[31]}\in\mathcal C^{[31]}$。下文省略新对象的 $[31]$ 上标；不复用旧中点。

保留九十四次 Bernstein 基与矩阵 $Z$，但重算全部九十五个质量。连续性与 $D(0)>0$ 保证每个质量严格为正：

$$
\begin{aligned}
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0,&
e&=Z\eta,&|\eta_i|&\le\omega_i,&b&=Z\omega,\\
\min_{i,j}(Z^{\top}\mathsf J_{17}Z)_{ij}&=2,&
0.84877274&<b^{\top}\mathsf J_{17}b<0.84877275<1.
\end{aligned}
$$

这首先控制锚点能量。为控制完整误差，定义 $y_M=\mathsf J_M\widehat q$、$r_M=e_1-Z_0y_M$ 及

$$
\begin{aligned}
\mathcal F_M(e)&=(Ay_M-\widehat q-e)^{\top}A^{-1}(Ay_M-\widehat q-e),\\
\lVert Tr_M-w_*\rVert_2^2&=\mathcal F_M(q-\widehat q).
\end{aligned}
$$

只有第二行代入实际锚点；其他允许误差控制相应的合成比较方向。归一化仍是 $a^{\top}r_M=1$，并非 Hilbert 范数为一。

**有限截止保留全部混合项。** 取 $N=4096$，记 $y_N=\mathsf J_N\widehat q$、$d_M=y_M-y_N$。先展开完整二次型，再分别使用 $A\preceq A_N+(B/N)I$ 与 $A^{-1}\preceq\mathsf J_N$，得到对每个实向量 $e$ 都成立的界：

$$
\begin{aligned}
\mathcal F_M(e)&\le d_M^{\top}A_Nd_M+\frac BN\lVert y_M\rVert^2
 -2d_M^{\top}e+e^{\top}\mathsf J_Ne,\\
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}&>\frac{187}{100},&
0.78484537&<E_N:=b^{\top}\mathsf J_Nb<0.78484538<\frac{78485}{100000},\\
C'_M&:=\frac{78485}{100000}+d_M^{\top}A_Nd_M
 +\frac BN\lVert y_M\rVert^2+2\sum_{i=0}^{94}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\frac{122}{125}
 \quad(17\le M\le511,\ e\in\mathcal C),\\
0.97560863&<C'_{17}<0.97560864<\frac{122}{125}.
\end{aligned}
$$

第一行不需要矩阵交换。整核逐项为正给出 $e^{\top}\mathsf J_Ne\le E_N$；逐分量质量界给出 $|d_M^{\top}e|\le\sum_i\omega_i|(Z^{\top}d_M)_i|$。全部 $495$ 个有理比较成立，且充分预算唯一的最大值出现在 $M=17$。这些截止的 $Z^{\top}d_M$ 逐项非负，所以绝对值之和也等于 $b^{\top}d_M$；保留一般公式可以显式交代每次变号的代价。这不声称常号误差使完整二次型最大。

两个端点的完整逆矩阵夹逼还给出

$$
\begin{aligned}
0.96227231&<\mathcal F_{17}(-b)<0.97560401,\\
0.63635833&<\mathcal F_{17}(+b)<0.67489148.
\end{aligned}
$$

仅检查端点不能代替对整个可测误差集的证明；上面的完整预算控制该集中的每个误差。

**一个逆矩阵夹逼控制无限尾部。** 上文已证的变分界仍给出 $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$。在选定截止处的有限有理计算给出

$$
\begin{aligned}
B&<\frac{11709}{1000},&
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\frac{187}{100},&
b^{\top}\mathsf J_{512}b&<\frac{787}{1000},\\
L_0&=(A_{8192}+(B/8192)I)^{-1},&\mathcal D_0&=\mathsf J_{512}-L_0,\\
\operatorname{tr}\mathcal D_0&<313,&
\widehat q^{\top}\mathcal D_0\widehat q&<\frac{263}{50000},&
\lVert\mathsf J_{512}\widehat q\rVert^2&<\left(\frac{157}{100}\right)^2.
\end{aligned}
$$

对每个 $M\ge512$，逆序给出 $L_0\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{512}$，从而 $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0$。半正定矩阵的迹不等式 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$ 推出

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert^2
 &<313\cdot\frac{263}{50000}<\left(\frac{129}{100}\right)^2,\\
\lVert y_M\rVert&<\frac{157}{100}+\frac{129}{100}=\frac{143}{50},\\
\mathcal F_M(e)&<\frac{787}{1000}
 +\frac{11709}{1000M}\left(\frac{143}{50}\right)^2\\
 &\le\frac{1246797341}{1280000000}<\frac{39}{40}<\frac{122}{125}<1
 \quad(M\ge512,\ e\in\mathcal C).
\end{aligned}
$$

这里仅在截止 $512$ 使用整个共享核的正性；逆序控制后续锚点能量。结合有限预算，得到对每个整数 $M\ge17$、每个 $e\in\mathcal C$，完整平方方向误差均小于 $122/125$。代入实际误差 $e=q-\widehat q$，即得合成归一化方向与十七函数张成空间中极小方向之间的实际平方距离。事实上，同一证明覆盖更大的有限 Bernstein 盒 $e=Z\eta$、$|\eta_i|\le\omega_i$，不要求每个盒向量都来自同一个共享可测函数。

两种精确算法交叉核对了全部三十二个矩、九十五个正质量、截止 $17,512,4096$ 的整核、全部 $495$ 个有限预算、两个端点夹逼与无限尾部的每个输入。第一种在幂基中积分，直接求有理逆矩阵并作秩一更新。第二种在七百六十三个有理 Newton 节点重建倒数乘积，在九十五个节点重建 $Q_k$ 与 Bernstein 基，在十六个节点重建求积因子，再以移位矩 $\int_0^1 4t^3t^r(t^4)^j\,dt=4/(4j+r+4)$ 积分至 $x$ 次数 $856$。每个截止的全新正 LDL 求解残差都精确为零；展开与未展开的能量和线性项在 $M=17,19,511$ 处也完全一致。这是同一承担者的两种算法，既非独立评审，也非 Lean 验证；积分、可测归属与矩阵序推理由手工证明提供。

三十一阶证书修复了指定包络的完整误差保证；七阶与十五阶障碍保留各自的中点和允许误差集。它不比较不同中点的实际误差，也不证明最优精度、实际误差随截止的单调性、维数增长时的密度、零点单重性或独立 RH 证明；推导不使用另行冻结的经典 RH 定理。八至十六函数证书与十三函数精度障碍保留原来的陈述。

## M.8.7.8 十八函数：以绝对行和控制无限尾部 {#sec-appm-nyman-k18-complete-certificate}

增加一个函数时，不仅锚点要重算，尾部的逆矩阵变化也要重新控制。十八函数情形保留三十一阶倒数选择，却用最大绝对行和代替迹来控制变化。下面给出每个整数 $M\ge18$、每个允许共享误差的完整平方方向误差小于 $123/125$ 的**手工推导，未在 Lean 中形式化**。

本节取 $Tc=\sum_{k=1}^{18}c_k\rho_k$，$a_k=1/k$，$Z_0$ 的列为 $e_k-e_1/k$，$2\le k\le18$；将本页开头的 $v_j,A_M,A,\mathsf J_M,q,B$ 定义中的上限全部改为 $18$。相同的开单元积分与望远镜求和给出收敛及 $0\preceq A-A_N\preceq(B/N)I$。首十七个留数向量线性无关：坐标十八先给出 $\sum_jjc_j=0$，再从坐标十七降到二消去系数。因此 $A_M$ 恰在 $M\ge18$ 时正定。归一化仍为 $a^{\top}c=1$，并非单位 Hilbert 范数。

只新增一个倒数因子；记 $z=x^3(1-x^3)\in[0,1/4]$，则

$$
\begin{aligned}
S_{18}&=S_{17}\Phi_{18},&\Phi_{18}&=1-x^3+x^6=(x^3-1/2)^2+3/4,\\
h_{18}^-&=1+z,&h_{18}^+&=1+z+\tfrac43z^2,\\
\Phi_{18}h_{18}^-&=1-z^2,&\Phi_{18}h_{18}^+-1&=\tfrac13z^2(1-4z)\ge0,\\
H_{18}^{\pm}&=H^{[31],\pm}h_{18}^{\pm},&Q_k&=R_kS_{18}/P_k\quad(2\le k\le18).
\end{aligned}
$$

每个 $P_k$ 整除 $S_{18}$，且 $Q_k\ge0$；$\deg S_{18}=101$，$\deg Q_k=100$，周期仍为 $12252240=\operatorname{lcm}(1,\ldots,18)$。于是 $q=\int_0^1Q(x)K(x)/S_{18}(x)\,dx$。上一节的 $L,U,D,m,b,\widehat q,\mathcal C$ 积分定义全部改用 $H_{18}^{\pm}$ 与本节的 $Q$，求积因子 $G^{\pm}$ 不变；不得继承十七函数中点。倒数乘积次数为 $673,774$，$D,m$ 次数为 $3111$，全部三十四个矩的被积式次数至多为 $3514$。逐单项式积分保留完整 Jacobian $4t^3$，重新指定所有有理输入，原有十六个中点分量全部改变。

在新包络中取可测比值，并在 $D=0$ 处取零，仍得 $q-\widehat q\in\mathcal C$。把前述 Bernstein 展开改为次数 $100$，以同一积分定义重算全部 $101$ 个质量 $\omega_i$。连续性与 $D(0)>0$ 保证每个质量严格为正，并给出 $e=Z\eta$、$|\eta_i|\le\omega_i$、$b=Z\omega$。本节的 $y_M,r_M,w_*,\mathcal F_M$ 沿用上一节的完整定义，但全部使用新的矩阵与中点；仍有 $\lVert Tr_M-w_*\rVert_2^2=\mathcal F_M(q-\widehat q)$。

**有限段保留整个二次型。** 取 $N=4096$、$d_M=y_M-y_N$。前面的完整逆夹逼对任意实误差向量仍成立；精确计算给出

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{18}Z)_{ij}&=2,&0.85048828&<b^{\top}\mathsf J_{18}b<0.85048829,\\
\min_{i,j}(Z^{\top}\mathsf J_NZ)_{ij}&>\tfrac{187}{100},&0.79234754&<E_N<0.79234755<\tfrac{79235}{100000},\\
C'_M&:=\tfrac{79235}{100000}+d_M^{\top}A_Nd_M+\tfrac BN\lVert y_M\rVert^2
 +2\sum_{i=0}^{100}\omega_i|(Z^{\top}d_M)_i|,\\
\mathcal F_M(e)&<C'_M<\tfrac{123}{125}\quad(18\le M\le511,\ e\in\mathcal C),\\
0.98224049&<C'_{18}<0.98224050<\tfrac{123}{125}.
\end{aligned}
$$

这里 $E_N=b^{\top}\mathsf J_Nb$。全部 $494$ 个有理比较成立，充分预算唯一的最大值在 $M=18$；各 $Z^{\top}d_M$ 逐项非负，但仍保留绝对值公式来控制混合项。端点的完整夹逼另给出 $0.96300915<\mathcal F_{18}(-b)<0.98223804$ 与 $0.65857875<\mathcal F_{18}(+b)<0.70674697$。端点检查不代替整个可测误差集的预算证明，也不指定实际误差的最大截止。

**绝对行和收紧无限尾部。** 令 $L_0=(A_{8192}+(B/8192)I)^{-1}$，$\mathcal D_0=\mathsf J_{512}-L_0$，$R_0=\max_i\sum_j|\mathcal D_{0,ij}|$。对称性与 $2|x_ix_j|\le x_i^2+x_j^2$ 给出 $0\preceq\mathcal D_0\preceq R_0I$。对每个 $M\ge512$，逆序仍给出 $0\preceq\Delta_M:=\mathsf J_{512}-\mathsf J_M\preceq\mathcal D_0$，故 $\Delta_M^2\preceq R_0\Delta_M$，不需要两个矩阵可交换。精确输入为

$$
\begin{aligned}
\min_{i,j}(Z^{\top}\mathsf J_{512}Z)_{ij}&>\tfrac{187}{100},&b^{\top}\mathsf J_{512}b&<\tfrac{794}{1000},&B&<\tfrac{12601}{1000},\\
186.60369105&<R_0<186.60369106<187,&\widehat q^{\top}\mathcal D_0\widehat q&<\tfrac{568}{100000},\\
\lVert\mathsf J_{512}\widehat q\rVert^2&<(41/25)^2,&
\lVert\Delta_M\widehat q\rVert^2&\le R_0\widehat q^{\top}\mathcal D_0\widehat q
 <187\cdot\tfrac{568}{100000}<(26/25)^2,\\
\lVert y_M\rVert&<41/25+26/25=67/25,\\
\mathcal F_M(e)&<\tfrac{794}{1000}+\tfrac{12601}{1000M}(67/25)^2
 \le\tfrac{310645889}{320000000}<\tfrac{39}{40}<\tfrac{123}{125}<1.
\end{aligned}
$$

最后一行使用先前的变分界 $\mathcal F_M(e)\le e^{\top}\mathsf J_Me+y_M^{\top}(A-A_M)y_M$，在截止 $512$ 的整个正核与逆序控制锚点项，再用 Gram 尾界控制剩余项。因此有限段与无限尾部一起覆盖每个整数 $M\ge18$ 和每个 $e\in\mathcal C$；代入真实锚点即得实际平方距离界。证明也覆盖更大的有限 Bernstein 盒，不要求每个盒向量来自同一个可测函数。

幂基积分与秩一逆更新，以及有理 Newton 插值、移位矩与全新正 LDL 求解，两种精确算法一致核对全部三十四个矩、$101$ 个正质量、截止 $18,512,4096$ 的整个核、全部 $494$ 个有限预算、两个端点夹逼和尾部输入。第二种用 $775$ 个节点恢复倒数乘积，$101$ 个节点恢复 $Q_k$ 与 Bernstein 基，$16$ 个节点恢复求积因子，以前述移位矩积分至 $x$ 次数 $874$；求解残差严格为零，展开与未展开公式在 $M=18,20,511$ 处完全一致。这是同一承担者的两种算法，既非独立评审，也非 Lean 验证；解析积分、可测归属与矩阵序由手工证明负责。

十八函数证书使用独立重算的中点，不改变十七函数各阶证书与障碍的对象，也不比较它们的实际误差。这个固定维数的界不证明维数增长时的密度、零点单重性或独立 RH；推导没有使用另行冻结的经典 RH 定理。
