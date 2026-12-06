# Nyman 原生维数扩展与统一截止控制 {#sec-appm-nyman-uniform-cutoffs}

[包络精度比较](appendix-m-nyman-envelope-minimax.md#sec-appm-nyman-k31-minimax-obstruction)在固定的三十一函数空间中控制了全部截止。增加一个函数却同时改变割圆产品、矩向量和 Gram 几何，不能直接沿用旧中点。本页完整处理三十二函数空间：固定 $\Phi_{31}$ 的倒数阶数为 $126$，对新因子 $\Phi_{32}$ 使用一阶倒数，保留全部继承因子。新的完整平方方向误差在每个整数 $M\ge32$ 都严格小于 $0.99694143$。以下是**手工推导，未在 Lean 中形式化**。

## 从新增因子到实际相关矩 {#sec-appm-nyman-s32-envelope}

令 $P_k(x)=1+x+\cdots+x^{k-1}$、$R_k(x)=\sum_{j=1}^{k-1}(j/k)x^{j-1}$，并取

$$
S_{32}=S_{31}(1+x^{16})=\prod_{d=2}^{32}\Phi_d,
\qquad Q_k=R_kS_{32}/P_k\quad(2\le k\le32).
$$

所有商均为多项式，$\deg S_{32}=323$、$\deg Q_k=322$，且 $S_{32}(1)=144403552893600$。$P_4$ 已含 $\Phi_2\Phi_4$，不重复添加。

对每个因子 $f$，令 $z=1-f/c$、$h^-=(1/c)\sum_{a=0}^{\ell}z^a$、$h^+=h^-+Cz^{\ell+1}$。精确恒等式为 $fh^-=1-z^{\ell+1}$、$fh^+-1=(Cf-1)z^{\ell+1}$。全部参数如下；没有舍弃任何继承宽度。

| 因子 | $\ell$ | $c$ | $C$ |
| --- | --- | --- | --- |
| $P_3,P_4,P_5,P_7$ | $1$ | 对应下标 | $1$ |
| $P_{11}$ | $3$ | $11$ | $1$ |
| $P_{13}$ | $7$ | $13$ | $1$ |
| $P_{17},P_{19}$ | $31$ | 对应下标 | $1$ |
| $P_{23}$ | $63$ | $23$ | $1$ |
| $P_{29}$ | $127$ | $29$ | $1$ |
| $P_{31}$ | $126$ | $31$ | $1$ |
| $\Phi_6,\Phi_{12},\Phi_{18}$ | $1$ | $1$ | $4/3$ |
| $\Phi_{24}$ | $3$ | $1$ | $4/3$ |
| $\Phi_8,\Phi_{16},\Phi_{32}$ | $1$ | $2$ | $1$ |
| $\Phi_9$ | $1$ | $3$ | $1$ |
| $\Phi_{27}$ | $15$ | $3$ | $1$ |
| $\Phi_{10},\Phi_{14},\Phi_{15}$ | $1$ | $1$ | $2$ |
| $\Phi_{20},\Phi_{22},\Phi_{26}$ | $3$ | $1$ | $2$ |
| $\Phi_{21}$ | $3$ | $1$ | $11/5$ |
| $\Phi_{25}$ | $7$ | $5$ | $1$ |
| $\Phi_{28},\Phi_{30}$ | $7$ | $1$ | $2$ |

继承因子的界沿用包络比较中的证明。特别地，$\Phi_{30}$ 的变量仍在 $[-29/70,1/2]$ 中，余项仍取偶数次幂 $8$；$\Phi_{31}$ 的变量在 $[0,30/31]$ 中，因此偶数阶 $126$ 合法。新增的 $f_{32}=1+x^{16}$ 给出

$$
\begin{aligned}
z_{32}&=(1-x^{16})/2\in[0,1/2],&
h_{32}^-&=(1+z_{32})/2,&h_{32}^+&=h_{32}^-+z_{32}^2,\\
f_{32}h_{32}^-&=1-z_{32}^2,&
f_{32}h_{32}^+-1&=x^{16}z_{32}^2\ge0.
\end{aligned}
$$

正因子的乘积遂给出 $H^-\le1/S_{32}\le H^+$，两端多项式次数为 $10669,10992$。保留两个原求积因子，定义

$$
\begin{aligned}
g^-(s)&=\tfrac12\sum_{a=0}^3((1-s)/2)^a,&g^+(s)&=g^-(s)+((1-s)/2)^4,\\
k_-(t)&=\tfrac12t(1+t+2t^2)g^-(t)g^-(t^2),&
k_+(t)&=\tfrac18(1+3t+5t^2+7t^3)g^+(t)g^+(t^2),\\
L(t)&=k_-(t)H^-(t^4),&U(t)&=k_+(t)H^+(t^4),\\
D(t)&=(U(t)-L(t))/2,&m(t)&=(U(t)+L(t))/2.
\end{aligned}
$$

这些确实夹逼实际积分目标。对 $0<t<1$，凸性给出

$$
\frac{t+t^3}{2}\le I(t):=\int_0^1t^{4s}\,ds
\le\frac{1+2t+2t^2+2t^3+t^4}{8}.
$$

令 $K(x)=1/(-\log x)-x/(1-x)$ 并连续延拓端点。由 $K(t^4)=(I(t)-t^4)/(1-t^4)$，约去 $1-t$，再用 $g^{\pm}(s)$ 夹逼 $1/(1+s)$，得 $k_-\le K(t^4)\le k_+$，所以 $L\le K(t^4)/S_{32}(t^4)\le U$。

在实 $L^2(0,\infty)$ 中取 $\rho_k(u)=\{1/(ku)\}$，$V$ 的列为 $\rho_k-\rho_1/k$。单元 $u\in(1/(j+1),1/j)$ 上，这些列组成 $v_j=((j\bmod k)/k)_{k=2}^{32}$。$\rho_1$ 在该单元上的积分权为 $\log((j+1)/j)-1/(j+1)=\int_0^1x^{j-1}(1-x)K(x)\,dx$。正留数级数为 $\sum_{j\ge1}(j\bmod k)x^{j-1}/k=R_k(x)/(1-x^k)$。Tonelli 与 $1-x^k=(1-x)P_k$ 因而给出实际伴随目标

$$
q=V^*\rho_1=\int_0^1\frac{Q(x)K(x)}{S_{32}(x)}\,dx.
$$

以本维数自己的 $Q$ 重建中点和宽度，保留完整雅可比：

$$
\begin{aligned}
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\beta_i(x)&=\binom{322}{i}x^i(1-x)^{322-i},&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le322),&b&=Z\omega.
\end{aligned}
$$

$D,m$ 次数为 $43983$，分量被积式次数至多 $45274$。全部 $62$ 个分量矩、中点与宽度各 $323$ 个幂矩、$323$ 个正 Bernstein 质量重新计算。精确积分可用中间卷积：若 $H(x)=\sum_aH_ax^a$，预计算 $W_j=\int_0^1 4t^{4j+3}k(t)\,dt$，则反序 $H$ 与 $W$ 的卷积在下标 $\deg H+j$ 处等于 $\sum_aH_aW_{a+j}$。二项式变换给出质量，且精确核对 $b=Z\omega$ 的残差为零。

定义 $\mathcal B=\{Z\eta:|\eta_i|\le\omega_i\}$，并令 $\mathcal C$ 为实可测 $|\epsilon|\le D$ 几乎处处时的全部积分 $\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt$。非负 Bernstein 权给出

$$
q-\widehat q\in\mathcal C\subseteq\mathcal B,
\qquad \pm b\in\mathcal C\quad(\epsilon=\pm D).
$$

正质量来自连续性、$D\ge0$、$D(0)=1/16$ 和 Bernstein 基在内部为正。不将合成端点认作实际矩误差，也不要求倒数因子误差可独立选择。

## 保留原生几何和完整误差 {#sec-appm-nyman-s32-gram}

取 $A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$、$A=V^*V=\lim_M A_M$。首 $31$ 行留数矩阵的精确行列式为 $1/32$，故正整数截止恰在 $M\ge32$ 时可逆。令 $J_M=A_M^{-1}$、$\Lambda=A^{-1}$、$y_M=J_M\widehat q$。方向满足仿射算术归一化 $\sum_kc_k/k=1$，并非单位 Hilbert 范数。完整平方误差为

$$
\begin{aligned}
\mathcal F_M(e)&=y_M^{\top}Ay_M-2y_M^{\top}(\widehat q+e)
+(\widehat q+e)^{\top}\Lambda(\widehat q+e)\\
&=\lVert V[(J_M-\Lambda)\widehat q-\Lambda e]\rVert^2.
\end{aligned}
$$

只有 $e=q-\widehat q$ 时，参照方向 $\rho_1-V\Lambda(\widehat q+e)$ 才是实际仿射极小方向；$b^{\top}J_Mb$ 不能替代完整误差。

在 $N=4096$ 重算原生留数对。均值仍为 $\mu_{kl}=(k-1)(l-1)/(4kl)+(\gcd(k,l)^2-1)/(12kl)$。全部 $496$ 个无序对、$961$ 个有序终端零和检查的最大周期为 $992$。相位前缀与保留边界项的有限 Abel 恒等式给出

$$
\begin{aligned}
R_N&=\frac{15866902676770619}{146695672780800},&
A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\\
A_-&\preceq A\preceq A_+,&
\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-.
\end{aligned}
$$

逐项相位前缀上界乘以 $1/[N(N+1)]$ 控制每个尾误差；对称绝对行和给出矩阵夹逼。两端各有 $31$ 个正的外向 LDL 枢轴。所有 $104329$ 个首截止核系数 $(Z^{\top}J_{32}Z)_{ij}$ 为正，精确最小值为 $2$；全部有序加权绝对代价之和满足 $0.93801341<b^{\top}J_{32}b<0.93801342$。

令 $\Delta=\Lambda_--\Lambda_+\succeq0$，$z_i$ 为 $Z$ 的列。保留对角不确定性的中心化极化给出

$$
(Z^{\top}\Lambda Z)_{ij}\ge
\frac{z_i^{\top}(\Lambda_++\Lambda_-)z_j
-\sqrt{(z_i^{\top}\Delta z_i)(z_j^{\top}\Delta z_j)}}2
>1.89461587.
$$

全部 $104329$ 个严格下界均成立，不假设 $Z$ 逐项为正。因此 $H=Z^{\top}\Lambda Z$ 逐项为正，$e^{\top}\Lambda e\le b^{\top}\Lambda b$，且两端点取等。任意中心 $y$ 的两端点完整误差的平均为 $(y-\Lambda\widehat q)^{\top}A(y-\Lambda\widehat q)+b^{\top}\Lambda b$，故两类误差共同的唯一极小极大中心是 $\Lambda\widehat q$，共同最优值满足

$$
0.91216904<b^{\top}\Lambda b<0.91223090.
$$

规定的截止中心还带有位移，必须另外控制。

## 有限截止的最坏端点与无限尾部 {#sec-appm-nyman-s32-all-cutoffs}

对全部 $992$ 个整数 $32\le M\le1023$，令 $g_M=Z^{\top}(J_M-\Lambda)\widehat q$。同一极化给出

$$
(g_M)_i\ge z_i^{\top}\left(y_M-\frac{\Lambda_++\Lambda_-}{2}\widehat q\right)
-\frac12\sqrt{(z_i^{\top}\Delta z_i)(\widehat q^{\top}\Delta\widehat q)}>0.
$$

全部 $320416$ 个符号都为正。展开 $\mathcal F_M(Z\eta)$ 后，其线性项为 $-2g_M^{\top}\eta$，二次项为 $\eta^{\top}H\eta$，另有完整的中心位移常数。逐项正性使两项同时在 $\eta=-\omega$ 达到上界；相干选择 $\epsilon=-D$ 实现该端点。因此有限范围内

$$
\max_{e\in\mathcal B}\mathcal F_M(e)
=\sup_{e\in\mathcal C}\mathcal F_M(e)=\mathcal F_M(-b).
$$

使用完整上式 $y_M^{\top}A_+y_M-2y_M^{\top}(\widehat q-b)+(\widehat q-b)^{\top}\Lambda_-(\widehat q-b)$，全部有限上界的最大值在 $M=32$，且

$$
\begin{aligned}
0.99676252&<\mathcal F_{32}(-b)<0.99694143,\\
0.87268018&<\mathcal F_{32}(b)<0.87309281.
\end{aligned}
$$

这里逐个检查有限表，而不假设误差单调。对所有 $M\ge T=1024$，定义正自伴算子 $B_M=A^{1/2}(J_M-\Lambda)A^{1/2}$。逆序给出 $0\preceq B_M\preceq B_T$，其谱在 $[0,\tau]$ 中，其中 $\tau=\operatorname{Tr}(A_+J_T)-31$。对这个单一自伴算子用谱演算，$B_M^2\preceq\tau B_M$，从而

$$
\lVert V(J_M-\Lambda)\widehat q\rVert^2
\le\tau\widehat q^{\top}(J_T-\Lambda_+)\widehat q.
$$

这不对不交换矩阵的序不等式取平方。另一方面，$\lVert V\Lambda e\rVert^2\le b^{\top}\Lambda_-b$ 对整个盒成立。完整向量的三角不等式因此保留所有混合项。外向计算与有理比较给出

$$
\begin{aligned}
\tau&<\frac{31602529251}{50000000000},\\
\widehat q^{\top}(J_T-\Lambda_+)\widehat q&<\frac{896715149}{10^{12}},\\
b^{\top}\Lambda_-b&<\frac{456115446777}{5\cdot10^{11}}.
\end{aligned}
$$

取 $h=5951729447/(25\cdot10^{10})$、$w=955107791589/10^{12}$。精确有理比较证明 $h^2$ 大于前两个有理上界的乘积，$w^2$ 大于第三个上界。因此

$$
\mathcal F_M(e)<(h+w)^2
=\frac{958274008234656371728129}{10^{24}}
<0.95827402<0.99694143
\quad(M\ge1024,\ e\in\mathcal B).
$$

有限范围与无限尾部合起来得到

$$
\sup_{e\in\mathcal C}\mathcal F_M(e)
\le\max_{e\in\mathcal B}\mathcal F_M(e)<0.99694143<1
\quad(M\in\mathbb Z,\ M\ge32).
$$

实际矩误差也在其中。有限表中每个 $M\ge33$ 的上界小于 $0.97840209$，而 $\mathcal F_{32}(-b)>0.99676252$；无限尾部的上界更小。因此所有原生截止的全局稳健最坏误差恰在 $M=32$、$\epsilon=-D$ 取得。这定位的是规定误差类的最坏情形，不是实际算术误差的最大截止；无限尾部无需断言位移符号或最大化端点。

**证据范围。** 精确重建覆盖全部 $62$ 个分量矩、$323$ 个正质量和 $104329$ 个有序加权核代价。独立复算在读取生产结果前以未展开因式求积重建全部分量矩，随后重算原生相位、全部极限核符号、$320416$ 个有限位移符号和全部 $992$ 个端点区间。两条有限路径均用原生单元的 Sherman–Morrison 更新；生产路径在末端、独立路径在 $512,1024$ 以新建的精确 Gram 核对逆。独立质量复算从生产宽度幂矩作精确二项式变换，不声称独立积分全部质量。两条数值路径共用 flint/Arb，不是独立数值内核或 Lean 重放。

这个证书只覆盖固定的 $\Phi_{31}$ 阶数 $126$ 与 $\Phi_{32}$ 阶数 $1$。更高阶会改变中点，不能自动转移本结论；也没有跨维数误差盒嵌套、最小阶数、增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH 的结论。原有三十一函数证书和全部较低维数的中点特定界继续保留各自的输入与适用范围。

