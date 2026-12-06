# Nyman 原生维数扩展与统一截止控制 {#sec-appm-nyman-uniform-cutoffs}

[包络精度比较](appendix-m-nyman-envelope-minimax.md#sec-appm-nyman-k31-minimax-obstruction)在固定的三十一函数空间中控制了全部截止。增加一个函数却同时改变割圆产品、矩向量和 Gram 几何，不能直接沿用旧中点。本页完整处理三十二函数空间：固定 $\Phi_{31}$ 的倒数阶数为 $126$，对新因子 $\Phi_{32}$ 使用一阶倒数，保留全部继承因子。新的完整平方方向误差在每个整数 $M\ge32$ 都严格小于 $0.99694143$。以下是**手工推导，未在 Lean 中形式化**。

再增加 $\Phi_{33}$ 时，一阶倒数包络的最优稳健平方误差却超过 $1.14379593$，任何中心都无法把整个误差类控制在一以内。[三十三函数比较](#sec-appm-nyman-s33-envelope)说明为什么维数增加既不保留旧中点，也不保留截止核的逐项正性；实际逆核的正性则仍能确定精确极小极大值。

[三次细化](#sec-appm-nyman-s33-cubic-cutoff)将这个最优值降至 $0.96210327$ 以下，但首截止中心的完整最坏平方误差仍超过 $1.03820563$。因此，包络在最优中心处足够精细，并不保证当前截止中心也足够准确；固定这个三次包络后，全部充分大的截止才由收敛论证得到控制。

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

## 三十三函数：新增宽度改变可达门槛 {#sec-appm-nyman-s33-envelope}

保留上表全部因子、$\Phi_{31}$ 阶数 $126$、$\Phi_{32}$ 阶数 $1$ 和两个求积因子，只加入 $\Phi_{33}$ 的一阶倒数，参数为 $c=1,C=3$。本节重新定义 $S,Q,V,A,\widehat q,b,Z,\omega$，均指三十三函数构造；不将三十二函数的中点或误差盒代入。精确恒等式

$$
(1+x+x^2)\Phi_{33}(x)=1+x^{11}+x^{22}
$$

在 $0\le x\le1$ 上给出 $1/3\le\Phi_{33}(x)\le1$：分子至少为 $1$，分母至多为 $3$，且 $x^{11}\le x$、$x^{22}\le x^2$。因此

$$
\begin{aligned}
z_{33}&=1-\Phi_{33}\in[0,2/3],&
h_{33}^-&=1+z_{33},&
h_{33}^+&=1+z_{33}+3z_{33}^2,\\
\Phi_{33}h_{33}^-&=1-z_{33}^2,&
\Phi_{33}h_{33}^+-1&=(3\Phi_{33}-1)z_{33}^2\ge0.
\end{aligned}
$$

这些是整个区间上的解析界。全部倒数因子为正，继承的有符号 $\Phi_{30}$ 变量与八次余项保持原样。取

$$
S=S_{32}\Phi_{33}=\prod_{d=2}^{33}\Phi_d,\qquad
Q_k=R_kS/P_k\quad(2\le k\le33).
$$

每个商仍为多项式，$\deg S=343$、$\deg Q_k=342$，$S(1)=144403552893600$。完整倒数产品 $H^-,H^+$ 的次数为 $10689,11032$。用本节的产品重新定义 $L=k_-H^-(t^4)$、$U=k_+H^+(t^4)$、$m=(U+L)/2$、$D=(U-L)/2$；上面的凸性与求积论证给出 $L\le K(t^4)/S(t^4)\le U$，且 $D\ge0,D(0)=1/16$。$m,D$ 次数为 $44143$，最大分量被积式次数为 $45514$。

在同一个实 $L^2(0,\infty)$ 中，$V$ 现在有 $32$ 列 $\rho_k-\rho_1/k$。相同的单元积分、正留数级数与 Tonelli 论证逐列给出实际目标

$$
\begin{aligned}
q&=V^*\rho_1=\int_0^1Q(x)K(x)/S(x)\,dx,\\
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\beta_i(x)&=\binom{342}{i}x^i(1-x)^{342-i},&
Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0
\quad(0\le i\le342),&b&=Z\omega.
\end{aligned}
$$

重建全部 $64$ 个分量矩、中点与宽度各 $343$ 个幂矩及 $343$ 个正质量，保留 $4t^3$ 雅可比。精确中间卷积与二项式变换给出 $b=Z\omega$ 的零残差。令

$$
\begin{aligned}
\mathcal B_{33}&=\{Z\eta:|\eta_i|\le\omega_i\},\\
\mathcal C_{33}&=\left\{\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt:
\epsilon\text{ real measurable},\ |\epsilon|\le D\text{ a.e.}\right\}.
\end{aligned}
$$

非负 Bernstein 基和上述夹逼证明 $q-\widehat q\in\mathcal C_{33}\subseteq\mathcal B_{33}$；连续性及 $D(0)>0$ 证明所有质量严格为正。相干误差 $\epsilon=\pm D$ 实现 $\pm b\in\mathcal C_{33}$。它们是允许的合成包络误差，不是实际矩误差，也不要求各倒数因子的误差能够独立选取。

## 截止核变号，实际逆核仍确定精确阻碍 {#sec-appm-nyman-s33-minimax}

令 $v_j=((j\bmod k)/k)_{k=2}^{33}$，$A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$，$A=V^*V=\lim_M A_M$。首 $32$ 行留数矩阵的行列式为 $+1/33$，故正整数截止恰在 $M\ge33$ 时正定。记 $\Lambda=A^{-1}$、$J_M=A_M^{-1}$、$y_M=J_M\widehat q$。方向仍采用仿射算术归一化 $\sum_kc_k/k=1$。对任意中心 $y\in\mathbb R^{32}$，保留完整平方方向误差

$$
\begin{aligned}
\mathcal F_y(e)&=y^{\top}Ay-2y^{\top}(\widehat q+e)
+(\widehat q+e)^{\top}\Lambda(\widehat q+e)\\
&=\lVert V(y-\Lambda\widehat q-\Lambda e)\rVert^2.
\end{aligned}
$$

只有 $e=q-\widehat q$ 时，参照方向才是实际仿射极小方向；不能用单独的宽度能量替代这个完整式。

在 $N=4096$ 重算全部 $528$ 个无序留数对和 $1024$ 个有序终端零和检查，最大对周期为 $1056$。保留有限 Abel 恒等式的边界项，再取终端极限；逐项相位界和对称绝对行和给出

$$
\begin{aligned}
R_N&=\frac{18224868917093819}{146695672780800},&
A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\\
A_-&\preceq A\preceq A_+,&
\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-.
\end{aligned}
$$

这里 $\mu$ 使用本维数相同的留数均值公式；两端各有 $32$ 个正的外向 LDL 枢轴。首截止的 $117649$ 个有序核系数 $(Z^{\top}J_{33}Z)_{ij}$ 中恰有 $688$ 个负值，没有零值。因此

$$
\sum_{i,j}|(Z^{\top}J_{33}Z)_{ij}|\omega_i\omega_j
>b^{\top}J_{33}b.
$$

三十二函数的截止核正性不能跨维数继承，绝对加权代价也不能在这里换成相干能量。实际逆核却有不同的符号。令 $\Delta=\Lambda_--\Lambda_+\succeq0$、$d_i=z_i^{\top}\Delta z_i$，其中 $z_i$ 是 $Z$ 的列。对全部 $117649$ 个有序项，中心化逆区间极化给出

$$
H_{ij}:=(Z^{\top}\Lambda Z)_{ij}
\ge\frac{z_i^{\top}(\Lambda_++\Lambda_-)z_j-\sqrt{d_id_j}}2
>1.89739364>0.
$$

不假设 $Z$ 逐项为正。取 $y_*=\Lambda\widehat q$，则
$\mathcal F_{y_*}(Z\eta)=\eta^{\top}H\eta\le\omega^{\top}H\omega=b^{\top}\Lambda b$，两个相干端点都取等。而对任何中心，

$$
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
=\lVert V(y-\Lambda\widehat q)\rVert^2+b^{\top}\Lambda b.
$$

$A$ 正定，故两类误差具有同一个唯一极小极大中心 $y_*$。完整结论是

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{33}}\mathcal F_y(e)
&=\min_y\sup_{e\in\mathcal C_{33}}\mathcal F_y(e)
=E_{33}:=b^{\top}\Lambda b,\\
1.14379593&<E_{33}<1.14388741.
\end{aligned}
$$

数值夹逼来自 $b^{\top}\Lambda_+b\le E_{33}\le b^{\top}\Lambda_-b$。因此每个中心，包括每个整数 $M\ge33$ 的规定中心 $y_M$，都有至少一个相干端点使完整平方误差超过 $1$。增加截止不能修复在最优中心已经存在的包络阻碍。

**首截止的完整最坏误差。** 在 $M=33$，全部 $343$ 个位移系数 $g_i=z_i^{\top}(J_{33}-\Lambda)\widehat q$ 的中心化极化下界超过 $0.01918022$。完整展开的线性项为 $-2g^{\top}\eta$，二次项为 $\eta^{\top}H\eta$，另有中心位移常数；每项均在 $\eta=-\omega$ 达到上界。故

$$
\max_{e\in\mathcal B_{33}}\mathcal F_{y_{33}}(e)
=\sup_{e\in\mathcal C_{33}}\mathcal F_{y_{33}}(e)
=\mathcal F_{y_{33}}(-b).
$$

令 $u_\pm=\widehat q\pm b$。完整的下、上界分别为 $y_{33}^{\top}A_-y_{33}-2y_{33}^{\top}u_\pm+u_\pm^{\top}\Lambda_+u_\pm$ 和 $y_{33}^{\top}A_+y_{33}-2y_{33}^{\top}u_\pm+u_\pm^{\top}\Lambda_-u_\pm$，给出

$$
\begin{aligned}
1.23310702&<\mathcal F_{y_{33}}(-b)<1.23334902,\\
1.09572233&<\mathcal F_{y_{33}}(b)<1.09631313.
\end{aligned}
$$

保留了所有对角项、混合项和中心位移项；没有断言更大截止的最大化端点或误差单调性。

**证据与适用范围。** 精确有理重建与外向区间运算覆盖全部矩、质量、有序加权核代价、实际逆核符号和首截止位移。独立复算在读取生产输出前以未展开因式积分重建全部 $64$ 个分量矩，再独立检查全部符号和完整端点区间；$343$ 个质量从生产宽度幂矩经有限差分三角形重建，不声称独立积分质量。两条路径共用 flint/Arb，不能当作独立数值内核或 Lean 验证。以上是**手工推导，未在 Lean 中形式化**。

阻碍针对固定的 $\Phi_{31}$ 阶数 $126$、$\Phi_{32}$ 阶数 $1$ 和 $\Phi_{33}$ 阶数 $1$、$c=1,C=3$；它不是实际算术误差的下界。更精细的 $\Phi_{33}$ 倒数需要重建自己的中点和误差类；下面的三次细化在检验规定截止中心之前完成这一步。三十二函数的全截止界 $0.99694143$ 及所有先前界各自保持成立；不假设跨维数误差盒嵌套，也不从本阻碍推得路线失效、增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH。

## 三次细化：修复最优中心，仍未修复首截止 {#sec-appm-nyman-s33-cubic-cutoff}

一阶包络的障碍来自整个误差类的宽度。只将 $\Phi_{33}$ 的倒数阶数从 $1$ 提高到 $3$，保留 $c=1,C=3$、$\Phi_{31}$ 阶数 $126$、$\Phi_{32}$ 阶数 $1$、全部继承因子和两个求积因子。写 $z=z_{33}\in[0,2/3]$，新的端点为

$$
\begin{aligned}
h_{33,3}^-&=1+z+z^2+z^3,&h_{33,3}^+&=h_{33,3}^-+3z^4,\\
\Phi_{33}h_{33,3}^-&=1-z^4,&
\Phi_{33}h_{33,3}^+-1&=(3\Phi_{33}-1)z^4\ge0,\\
h_{33,3}^--h_{33}^-&=z^2(1+z)\ge0,&
h_{33}^+-h_{33,3}^+&=z^2(1+z)(2-3z)\ge0.
\end{aligned}
$$

因此正的倒数端点在整个区间上嵌套。乘以其余正因子后，标量包络也嵌套；这不等于中点相同，不能转移旧中心的完整误差。

用上标 $(3)$ 表示新乘积及其重新定义的 $L,U,m,D,\widehat q,b,\omega,\mathcal B,\mathcal C$。$S,Q,V,A,Z,\Lambda,J_M$ 的原生几何保持不变；$H^{-,(3)},H^{+,(3)}$ 的次数变为 $10729,11072$，$m^{(3)},D^{(3)}$ 的次数为 $44303$，最大分量被积式次数为 $45674$。保留完整 Jacobian，重新计算

$$
\begin{aligned}
\widehat q^{(3)}&=\int_0^1 4t^3m^{(3)}(t)Q(t^4)\,dt,&
b^{(3)}&=\int_0^1 4t^3D^{(3)}(t)Q(t^4)\,dt,\\
\omega_i^{(3)}&=\int_0^1 4t^3D^{(3)}(t)\beta_i(t^4)\,dt>0,&
b^{(3)}&=Z\omega^{(3)}.
\end{aligned}
$$

这包含全部 $64$ 个分量矩、各 $343$ 个中点和宽度幂矩，以及 $343$ 个正质量；$D^{(3)}$ 连续且 $D^{(3)}(0)=1/16$，保证每个质量严格为正。新类仍由 $\mathcal B_{33}^{(3)}=\{Z\eta:|\eta_i|\le\omega_i^{(3)}\}$ 和共同可测标量误差 $|\epsilon|\le D^{(3)}$ 的积分像 $\mathcal C_{33}^{(3)}$ 定义。因此 $q-\widehat q^{(3)}\in\mathcal C_{33}^{(3)}\subseteq\mathcal B_{33}^{(3)}$，且 $\pm b^{(3)}$ 均由同一个标量误差 $\epsilon=\pm D^{(3)}$ 实现。

**最优中心处的精确修复。** 令 $\mathcal F_y^{(3)}$ 为完整误差公式中以 $\widehat q^{(3)}$ 替换 $\widehat q$ 所得的函数。实际逆核 $H=Z^{\top}\Lambda Z$ 不变，全部 $117649$ 项仍严格大于 $1.89739364$。前面的正核估计与两端点平均恒等式给出

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_y^{(3)}(e)
&=\min_y\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_y^{(3)}(e)
=E^{(3)}:=(b^{(3)})^{\top}\Lambda b^{(3)},\\
0.96202522&<E^{(3)}<0.96210327<1.
\end{aligned}
$$

唯一最优中心是 $y_*^{(3)}=\Lambda\widehat q^{(3)}$。在该中心两相干端点均达到上界；其他中心的两端点平均严格增加 $\lVert V(y-y_*^{(3)})\rVert^2$。数值界由 $\Lambda_+\preceq\Lambda\preceq\Lambda_-$ 分别夹逼能量得到。

**规定的首截止中心仍有障碍。** 令 $y_M^{(3)}=J_M\widehat q^{(3)}$、$\mathcal F_M^{(3)}=\mathcal F_{y_M^{(3)}}^{(3)}$。重新计算全部 $117649$ 个有序加权绝对成本；截止核仍有 $688$ 个负项，故其绝对成本和仍严格大于 $(b^{(3)})^{\top}J_{33}b^{(3)}$。但确定最坏端点所用的是实际逆核 $H$，以及新的位移系数

$$
\begin{aligned}
g_i^{(3)}&=z_i^{\top}(J_{33}-\Lambda)\widehat q^{(3)},\\
g_i^{(3)}&\ge z_i^{\top}\left(J_{33}-\frac{\Lambda_++\Lambda_-}{2}\right)\widehat q^{(3)}
-\frac{\sqrt{d_i(\widehat q^{(3)})^{\top}\Delta\widehat q^{(3)}}}{2}>0.
\end{aligned}
$$

这里 $\Delta,d_i$ 沿用前面的逆区间极化公式；全部 $343$ 个严格符号均重新核验。因此完整展开

$$
\mathcal F_{33}^{(3)}(Z\eta)=\mathcal F_{33}^{(3)}(0)
-2(g^{(3)})^{\top}\eta+\eta^{\top}H\eta
\le\mathcal F_{33}^{(3)}(-b^{(3)})
$$

在 $\eta=-\omega^{(3)}$ 处达到等号。这个端点属于共同标量类。令 $u_\pm^{(3)}=\widehat q^{(3)}\pm b^{(3)}$，保留完整的中心位移和混合项，分别计算下界 $(y_{33}^{(3)})^{\top}A_-y_{33}^{(3)}-2(y_{33}^{(3)})^{\top}u_\pm^{(3)}+(u_\pm^{(3)})^{\top}\Lambda_+u_\pm^{(3)}$ 与上界 $(y_{33}^{(3)})^{\top}A_+y_{33}^{(3)}-2(y_{33}^{(3)})^{\top}u_\pm^{(3)}+(u_\pm^{(3)})^{\top}\Lambda_-u_\pm^{(3)}$。得到

$$
\begin{aligned}
\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_{33}^{(3)}(e)
&=\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_{33}^{(3)}(e)
=\mathcal F_{33}^{(3)}(-b^{(3)}),\\
1.03820563&<\mathcal F_{33}^{(3)}(-b^{(3)})<1.03840999,\\
0.92158051&<\mathcal F_{33}^{(3)}(b^{(3)})<0.92208069.
\end{aligned}
$$

相干正端点在一以下，但整个盒及整个共同标量类的最大值在一以上。最优中心的修复与当前截止中心的修复是两个不同的结论。

**固定三次包络的最小充分截止。** 有限维中 $A_M\to A\succ0$ 蕴含 $J_M\to\Lambda$。令 $d_M=\lVert V(J_M-\Lambda)\widehat q^{(3)}\rVert^2\to0$。正核界给出整个盒中 $\lVert V\Lambda e\rVert^2\le E^{(3)}$；三角不等式于是给出

$$
\sup_{e\in\mathcal B_{33}^{(3)}}\mathcal F_M^{(3)}(e)
\le\left(\sqrt{d_M}+\sqrt{E^{(3)}}\right)^2.
$$

因为 $E^{(3)}<1$，这先给出最终成功的定性结论。保留同一中点、全部质量和全部混合项，可进一步确定最小充分整数截止恰为 $55$。

先处理有限范围 $33\le M\le2047$。令 $g_{M,i}^{(3)}=z_i^{\top}(J_M-\Lambda)\widehat q^{(3)}$。使用同一个原生 $N=4096$ Gram 夹逼和中心化极化，逐项得到

$$
g_{M,i}^{(3)}\ge z_i^{\top}\left(y_M^{(3)}-
\frac{\Lambda_++\Lambda_-}{2}\widehat q^{(3)}\right)
-\frac12\sqrt{d_i(\widehat q^{(3)})^{\top}\Delta\widehat q^{(3)}}>0.
$$

全部 $2015$ 个截止的 $691145$ 个符号均为正。结合实际逆核 $H$ 的逐项正性，完整二次式同时在 $\eta=-\omega^{(3)}$ 处达到线性项和二次项的上界。因此

$$
\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_M^{(3)}(e)
=\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_M^{(3)}(e)
=\mathcal F_M^{(3)}(-b^{(3)})
\quad(33\le M\le2047).
$$

将前面的完整端点夹逼式中的 $y_{33}^{(3)}$ 换成 $y_M^{(3)}$，逐个计算有限表。每个 $33\le M\le54$ 的负端点下界都严格大于 $1.00183012$，每个 $55\le M\le2047$ 的整个盒上界都严格小于 $0.99947485$。特别地，

$$
\begin{aligned}
1.00183012&<\mathcal F_{54}^{(3)}(-b^{(3)})<1.00198590,\\
0.99932503&<\mathcal F_{55}^{(3)}(-b^{(3)})<0.99947485.
\end{aligned}
$$

这些有限小数均为精确有理界。计算所得最大上界在 $55$，但相邻区间可能重叠，不能据此断言实际误差也在 $55$ 最大。更不能假设截止单调性：已经有

$$
\mathcal F_{35}^{(3)}(-b^{(3)})<1.02835417
<1.02857328<\mathcal F_{36}^{(3)}(-b^{(3)}).
$$

无限尾部取 $T=2048$。令 $B_M=A^{1/2}(J_M-\Lambda)A^{1/2}$；逆序给出 $0\preceq B_M\preceq B_T$，且 $\operatorname{Tr}(B_T)\le\tau:=\operatorname{Tr}(A_+J_T)-32$。对单个正自伴算子作谱演算，$B_M^2\preceq\tau B_M$。以 $r=A^{-1/2}\widehat q^{(3)}$ 代入，得

$$
\begin{aligned}
d_M&=r^{\top}B_M^2r
\le\tau(\widehat q^{(3)})^{\top}(J_M-\Lambda)\widehat q^{(3)}\\
&\le\tau(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}.
\end{aligned}
$$

这里没有对不交换矩阵的序不等式取平方。外向计算给出

$$
\begin{aligned}
\tau&<\frac{3718887719}{10^{10}},\\
(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}
&<\frac{471018237}{10^{12}},\\
(b^{(3)})^{\top}\Lambda_-b^{(3)}&<\frac{601314543}{625000000}.
\end{aligned}
$$

取 $h=66175221/(5\cdot10^9)$、$w=4904343149/(5\cdot10^9)$。精确有理比较证明 $h^2$ 大于前两个上界的乘积，$w^2$ 大于第三个上界。正核界控制整个盒的宽度能量，完整向量的三角不等式保留所有混合项，故

$$
\mathcal F_M^{(3)}(e)<(h+w)^2
=\frac{247060528665074569}{250000000000000000}
<0.98824212<0.99947485
\quad(M\ge2048,\ e\in\mathcal B_{33}^{(3)}).
$$

合并有限表与无限尾部，对每个整数 $M\ge33$，得到

$$
\begin{aligned}
\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge55,\\
\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge55.
\end{aligned}
$$

每个 $M\ge55$ 的完整平方误差都一致小于 $0.99947485$；实际矩误差也在其中。每个较小可逆截止的相干负端点都在同一个标量类中，因而 $55$ 对两类规定的稳健保证均为最小充分截止。尾部不需要位移符号、最大化端点或误差单调性。

这些均为**手工推导，未在 Lean 中形式化**。三次包络的独立复核先以未展开因子积分重建全部 $64$ 个分量矩，再核对原生几何、逆核与新位移符号、全部有序加权成本及完整首端点界；$343$ 个质量从生产方幂矩经有限差分重建，未独立积分。较大截止复用这些精确矩和质量：一条路径用 $384$ 位外向球与精确 Gram 逆更新，另一条由同一计算者用 $512$ 位原生单元累加和每个截止的新逆，重新核对全部 $1024$ 个相位和、$117649$ 个实际核符号、$691145$ 个位移符号及有限端点表。另有独立逻辑与转录复核，未重建 Gram 或矩。各数值路径共享 flint/Arb，并非独立数值内核或 Lean 重放。

最小性只针对固定三次包络和规定截止中心的这两类误差保证；合成端点不是实际算术误差的下界。以上不声称最小充分阶数、增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH。先前一阶障碍和全部较低维数界保留各自的中点与适用范围。
