# Nyman 原生维数扩展与统一截止控制 {#sec-appm-nyman-uniform-cutoffs}

[包络精度比较](appendix-m-nyman-envelope-minimax.md#sec-appm-nyman-k31-minimax-obstruction)在固定的三十一函数空间中控制了全部截止。增加一个函数却同时改变割圆产品、矩向量和 Gram 几何，不能直接沿用旧中点。本页完整处理三十二函数空间：固定 $\Phi_{31}$ 的倒数阶数为 $126$，对新因子 $\Phi_{32}$ 使用一阶倒数，保留全部继承因子。新的完整平方方向误差在每个整数 $M\ge32$ 都严格小于 $0.99694143$。以下是**手工推导，未在 Lean 中形式化**。

再增加 $\Phi_{33}$ 时，一阶倒数包络的最优稳健平方误差却超过 $1.14379593$，任何中心都无法把整个误差类控制在一以内。[三十三函数比较](#sec-appm-nyman-s33-envelope)说明为什么维数增加既不保留旧中点，也不保留截止核的逐项正性；实际逆核的正性则仍能确定精确极小极大值。

[三次细化](#sec-appm-nyman-s33-cubic-cutoff)将这个最优值降至 $0.96210327$ 以下，但首截止中心的完整最坏平方误差仍超过 $1.03820563$。因此，包络在最优中心处足够精细，并不保证当前截止中心也足够准确；固定这个三次包络后，全部充分大的截止才由收敛论证得到控制。

[三十四函数的带符号比较](#sec-appm-nyman-s34-signed-minimax)进一步区分核的半正定性与逐项正性：实际逆核已经含负条目，但正的星形连接足以控制每条割的负权。因此，相干双端点仍决定精确极小极大值，只是该值再次超过一。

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

## 三十四函数：逆核变号后仍能确定精确极小极大值 {#sec-appm-nyman-s34-signed-minimax}

逐项正性是使相干端点最坏的充分条件，却不是必要条件。增加第三十四个函数后，部分 Bernstein 方向在实际逆 Gram 度量下成钝角。翻转其中一个符号可能增加这对方向的能量，却同时损失它与其他方向的正配对。下面用一个正权星形图核算全部损益，证明没有任何符号割能够超过相干端点。以下均为**手工推导，未在 Lean 中形式化**。

保留上表全部继承因子、$\Phi_{31}$ 阶数 $126$、$\Phi_{32}$ 阶数 $1$、$\Phi_{33}$ 的三次包络和两个求积因子，只添加 $\Phi_{34}$ 的一阶倒数，参数为 $c=1,C=2$。本节全部对象重新定义于三十四函数空间，不代入旧中点。新增因子满足

$$
\begin{aligned}
(1+x)\Phi_{34}(x)&=1+x^{17},&\tfrac12&\le\Phi_{34}(x)\le1,\\
z_{34}&=1-\Phi_{34}\in[0,1/2],&h_{34}^-&=1+z_{34},\\
h_{34}^+&=1+z_{34}+2z_{34}^2,\\
\Phi_{34}h_{34}^-&=1-z_{34}^2,&
\Phi_{34}h_{34}^+-1&=(2\Phi_{34}-1)z_{34}^2\ge0.
\end{aligned}
$$

因子界来自 $1+x^{17}\ge1$、$1+x\le2$ 及 $x^{17}\le x$。因此两个正的多项式分别夹住倒数。令

$$
S=\prod_{d=2}^{34}\Phi_d,\qquad Q_k=R_kS/P_k\quad(2\le k\le34).
$$

每个商都是多项式，$\deg S=359$、$\deg Q_k=358$，且 $S(1)=144403552893600$。完整倒数产品 $H^-,H^+$ 的次数为 $10745,11104$；继承的有符号 $\Phi_{30}$ 变量和八次余项保持原样。使用前面明确给出的 $k_-,k_+$，重新定义

$$
\begin{aligned}
L(t)&=k_-(t)H^-(t^4),&U(t)&=k_+(t)H^+(t^4),\\
m&=(U+L)/2,&D&=(U-L)/2,\\
L(t)&\le K(t^4)/S(t^4)\le U(t),&D(0)&=1/16.
\end{aligned}
$$

同一凸性、求积和正倒数乘积论证证明夹逼与 $D\ge0$。$m,D$ 次数为 $44431$，最大分量被积式次数为 $45866$。以本维数的 $Q$ 重建全部 $66$ 个分量矩和 $359$ 个质量：

$$
\begin{aligned}
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\beta_i(x)&=\binom{358}{i}x^i(1-x)^{358-i},&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le358),&b&=Z\omega.
\end{aligned}
$$

所有积分保留完整雅可比。正质量来自连续性、$D(0)>0$ 和 Bernstein 基在内部为正；$b=Z\omega$ 由积分的线性性给出，精确有理复算的残差为零。

令 $\mathcal B_{34}=\{Z\eta:|\eta_i|\le\omega_i\}$，$\mathcal C_{34}$ 为所有实可测 $|\epsilon|\le D$ 几乎处处时的积分 $\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt$。相同的非负权论证给出

$$
q-\widehat q\in\mathcal C_{34}\subseteq\mathcal B_{34},
\qquad\pm b\in\mathcal C_{34}\quad(\epsilon=\pm D).
$$

这里 $q=V^*\rho_1=\int_0^1Q(x)K(x)/S(x)\,dx$，$V$ 的 $33$ 列仍是实 $L^2(0,\infty)$ 中的 $\rho_k-\rho_1/k$。单元积分和 Tonelli 证明逐列沿用，目标没有换成示性函数。共享标量类并不允许独立选择各倒数因子的误差。

### 原生逆夹逼与全部符号

令 $v_j=((j\bmod k)/k)_{k=2}^{34}$、$A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$、$A=V^*V$。首 $33$ 行留数矩阵的行列式为 $1/34$，故恰在整数 $M\ge34$ 时 $A_M$ 正定。写 $\Lambda=A^{-1}$、$J_M=A_M^{-1}$、$y_M=J_M\widehat q$。对任意中心 $y\in\mathbb R^{33}$，完整误差仍为

$$
\begin{aligned}
\mathcal F_y(e)&=y^{\top}Ay-2y^{\top}(\widehat q+e)
+(\widehat q+e)^{\top}\Lambda(\widehat q+e)\\
&=\lVert V(y-\Lambda\widehat q-\Lambda e)\rVert^2.
\end{aligned}
$$

方向的算术约束是 $\sum_kc_k/k=1$，不是单位 Hilbert 范数。仅当 $e=q-\widehat q$ 时，参照方向才是实际仿射极小方向。

在 $N=4096$ 重算全部 $1089$ 个有序相位前缀；最大对周期为 $1122$，每对完整周期的中心化和为零。取本维数的均值矩阵与最大半径行和：

$$
\begin{aligned}
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},&
R_N&=\frac{19166256037825019}{146695672780800},\\
A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,&A_-&\preceq A\preceq A_+,\\
\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-.
\end{aligned}
$$

具体地，令 $a_j=(v_j)_k(v_j)_l-\mu_{kl}$、$P_j=\sum_{r=N}^ja_r$、$w_j=1/[j(j+1)]$。有限 Abel 恒等式为 $\sum_{j=N}^Ta_jw_j=P_Tw_T+\sum_{j=N}^{T-1}P_j(w_j-w_{j+1})$。周期前缀有界，故有限边界项在取极限时趋零，尾误差至多为该对前缀半径除以 $N(N+1)$；常数尾恰为 $\mu_{kl}/N$。对称绝对行和证明矩阵夹逼。两端各有 $33$ 个外向认证的正 LDL 枢轴，因此可逆并有上述逆序。

令 $C_0=(\Lambda_++\Lambda_-)/2$、$\Delta=\Lambda_--\Lambda_+$，$z_i$ 为 $Z$ 的列。中心化双线性界给出

$$
\begin{aligned}
H&=Z^{\top}\Lambda Z,\\
\ell_{ij}&=z_i^{\top}C_0z_j-\tfrac12\sqrt{(z_i^{\top}\Delta z_i)(z_j^{\top}\Delta z_j)}
\le H_{ij}\\
&\le z_i^{\top}C_0z_j+\tfrac12\sqrt{(z_i^{\top}\Delta z_i)(z_j^{\top}\Delta z_j)}.
\end{aligned}
$$

其依据是 $-\Delta/2\preceq\Lambda-C_0\preceq\Delta/2$；在 $\Delta$ 的像空间上作合同变换，再用 Cauchy–Schwarz。不对不交换矩阵平方推序。

全部 $128881$ 个有序条目的区间中，$128733$ 个严格为正，$132$ 个严格为负，$16$ 个符号尚未由此夹逼判定。未定符号不是零值，也不能仅靠提高浮点精度来消除这组 Gram 夹逼的宽度。首截止核 $Z^{\top}J_{34}Z$ 则恰有 $1268$ 个负条目，没有零条目；其完整加权绝对代价严格大于 $b^{\top}J_{34}b$。实际逆核与截止逆核都失去了逐项正性，仍各自半正定。

### 加权星形割代替逐项正性

取从零开始编号的 Bernstein 中心指标 $h=327$。全部 $358$ 个 $\ell_{ih}$（$i\ne h$）为正。令 $a_{ij}=\max(0,-\ell_{ij})$；向外有理界逐行证明

$$
\sum_j a_{ij}\omega_j
<\frac{49}{1000}\ell_{ih}\omega_h
\qquad(i\ne h).
$$

全部 $148$ 个负或未定符号的有序下界均计入代价，两个方向分别保留。为看出这为什么足够，令 $K_{ij}=\omega_iH_{ij}\omega_j$、$N_{ij}=\max(0,-K_{ij})$。实际矩阵 $K$ 对称，且上述界蕴含 $K_{ih}>\sum_jN_{ij}$。星形连接全为正，每个顶点的连接权大于它承担的全部负边权。

对任意顶点符号 $s_i\in\{-1,1\}$，令 $\delta_{ij}$ 在 $s_i\ne s_j$ 时为一，否则为零。两端符号不同，至少一端与中心不同，故 $\delta_{ij}\le\delta_{ih}+\delta_{jh}$。每条无向负边只计算一次，将其代价沿两端到中心的路径分配，得到

$$
\sum_{i<j}K_{ij}\delta_{ij}
\ge\sum_{i\ne h}\left(K_{ih}-\sum_{j\ne h}N_{ij}\right)\delta_{ih}\ge0.
$$

其余正边只在这个下界中舍去，原能量中的全部混合项仍保留。于是对 $\eta_i=s_i\omega_i$，

$$
b^{\top}\Lambda b-\eta^{\top}H\eta
=4\sum_{i<j}K_{ij}\delta_{ij}\ge0.
$$

$H$ 半正定，所以二次型对每个坐标分别凸，盒上的最大值在顶点取得。逐坐标将内部点推向端点，便将此不等式推广到整个实盒。故精确最大锚能量仍是 $E_*=b^{\top}\Lambda b$，相干双端点取等；这个结论不要求 $H_{ij}\ge0$。

### 全中心障碍与首截止的完整最大值

两个相干端点都属于共享标量类。对任意中心，完整误差的平均满足

$$
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
=(y-\Lambda\widehat q)^{\top}A(y-\Lambda\widehat q)+E_*\ge E_*.
$$

在 $y_*=\Lambda\widehat q$，星形割界将整个盒控制于 $E_*$，而两个端点取等。正定性还证明其他中心的端点平均严格更大。因此

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{34}}\mathcal F_y(e)
&=\min_y\sup_{e\in\mathcal C_{34}}\mathcal F_y(e)=E_*,\\
1.03009515&<E_*<1.03018512.
\end{aligned}
$$

唯一最优中心是 $y_*$，数值区间来自 $b^{\top}\Lambda_+b\le E_*\le b^{\top}\Lambda_-b$。每个中心都有一个相干端点使完整平方误差超过 $1.03009515>1$，包含全部可逆截止中心，无需假设误差单调。

首截止的位移仍需另算。以同一个中心化双线性界认证 $g=Z^{\top}(J_{34}-\Lambda)\widehat q$ 的全部 $359$ 个坐标为正。对整个盒，用星形割界控制二次项，并用 $\eta_i\ge-\omega_i$ 控制线性项，得到

$$
\mathcal F_{34}(Z\eta)=\mathcal F_{34}(0)-2g^{\top}\eta+\eta^{\top}H\eta
\le\mathcal F_{34}(0)+2g^{\top}\omega+E_*=\mathcal F_{34}(-b).
$$

$-b\in\mathcal C_{34}$，故右端同时是精确整盒最大值与共享标量类上确界。令 $u=\widehat q-b$，保留相同的混合项，

$$
\begin{aligned}
y_{34}^{\top}A_-y_{34}-2y_{34}^{\top}u+u^{\top}\Lambda_+u
&\le\mathcal F_{34}(-b)\\
&\le y_{34}^{\top}A_+y_{34}-2y_{34}^{\top}u+u^{\top}\Lambda_-u,\\
1.10246206&<\mathcal F_{34}(-b)<1.10265061.
\end{aligned}
$$

### 三次倒数修复最优中心，却未修复首截止 {#sec-appm-nyman-s34-cubic}

上述一阶包络即使选择最优中心仍不够窄。现在只把 $\Phi_{34}$ 的倒数阶数从 $1$ 提到 $3$，保留 $c=1,C=2$、全部继承因子与两个求积因子。这个改动收窄误差盒，却也移动中点；必须分别检查最优中心和规定截止中心。以下继续是**手工推导，未在 Lean 中形式化**。

写 $z=z_{34}\in[0,1/2]$，新的正倒数端点满足

$$
\begin{aligned}
h_{34,3}^-&=1+z+z^2+z^3,&h_{34,3}^+&=h_{34,3}^-+2z^4,\\
\Phi_{34}h_{34,3}^-&=1-z^4,&
\Phi_{34}h_{34,3}^+-1&=(2\Phi_{34}-1)z^4\ge0,\\
h_{34,3}^--h_{34}^-&=z^2(1+z)\ge0,&
h_{34,3}^+-h_{34}^+&=z^2(2z-1)(1+z)\le0.
\end{aligned}
$$

乘以其余正因子，得到 $L\le L^{(3)}\le K(t^4)/S(t^4)\le U^{(3)}\le U$。以 $m^{(3)}=(U^{(3)}+L^{(3)})/2$、$D^{(3)}=(U^{(3)}-L^{(3)})/2$ 重建全部 $66$ 个分量矩及 $359$ 个质量；积分仍含 $4t^3$ 雅可比，$b^{(3)}=Z\omega^{(3)}$ 精确成立。完整倒数产品次数变为 $10777,11136$，$m^{(3)},D^{(3)}$ 次数为 $44559$，最大分量被积式次数为 $45994$。$D^{(3)}(0)=1/16$，各质量仍严格为正，且 $0\le D^{(3)}\le D$、$\omega_i^{(3)}\le\omega_i$。

用这些新对象定义 $\widehat q^{(3)},\mathcal B_{34}^{(3)},\mathcal C_{34}^{(3)}$，并在完整误差公式中以新中点替换 $\widehat q$，记为 $\mathcal F_y^{(3)}$。于是实际误差 $q-\widehat q^{(3)}\in\mathcal C_{34}^{(3)}\subseteq\mathcal B_{34}^{(3)}$，且相干端点 $\pm b^{(3)}$ 都由 $\epsilon=\pm D^{(3)}$ 实现。$S,Q,Z,A,A_\pm,\Lambda_\pm,H$ 及其全部符号界均未改变；不能从有符号核和分量宽度变小直接推断相干能量或规定截止误差单调。

新的质量需要新的星形见证。取从零编号的中心 $h=324$，全部 $358$ 个 $\ell_{ih}$ 为正，且逐行有

$$
\sum_j\max(0,-\ell_{ij})\omega_j^{(3)}
<\frac{52}{1000}\ell_{ih}\omega_h^{(3)}\qquad(i\ne h).
$$

全部 $148$ 个负或未定符号有序条目均计入，包含 $16$ 个未定符号；没有删除混合项。前述星形割论证与逐坐标凸性给出整盒最大锚能量 $E_*^{(3)}=(b^{(3)})^{\top}\Lambda b^{(3)}$，由相干双端点取等。再用双端点平均和正定性，得到

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_y^{(3)}(e)
&=\min_y\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_y^{(3)}(e)=E_*^{(3)},\\
0.97198339&<E_*^{(3)}<0.97206889<1.
\end{aligned}
$$

唯一最优中心是 $y_*^{(3)}=\Lambda\widehat q^{(3)}$。区间仍由 $\Lambda_+,\Lambda_-$ 的二次型夹逼得到；因此三次包络确实修复了最优中心的障碍。

然而首截止中心 $y_{34}^{(3)}=J_{34}\widehat q^{(3)}$ 并非这个最优中心。重新认证 $g^{(3)}=Z^{\top}(J_{34}-\Lambda)\widehat q^{(3)}$ 的全部 $359$ 个坐标为正；相同的线性项与星形割估计证明

$$
\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_{34}^{(3)}(e)
=\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_{34}^{(3)}(e)
=\mathcal F_{34}^{(3)}(-b^{(3)}).
$$

令 $u^{(3)}=\widehat q^{(3)}-b^{(3)}$、$y=y_{34}^{(3)}$。保留新中点、位移和全部混合项，

$$
\begin{aligned}
y^{\top}A_-y-2y^{\top}u^{(3)}+(u^{(3)})^{\top}\Lambda_+u^{(3)}
&\le\mathcal F_{34}^{(3)}(-b^{(3)})\\
&\le y^{\top}A_+y-2y^{\top}u^{(3)}+(u^{(3)})^{\top}\Lambda_-u^{(3)},\\
1.04074219&<\mathcal F_{34}^{(3)}(-b^{(3)})<1.04092020.
\end{aligned}
$$

甚至首截止的完整绝对宽度代价也已小于一：

$$
\begin{aligned}
0.99468060&<(b^{(3)})^{\top}J_{34}b^{(3)}<0.99468061,\\
0.99468899&<\sum_{i,j}|(Z^{\top}J_{34}Z)_{ij}|\omega_i^{(3)}\omega_j^{(3)}
<0.99468900<1.
\end{aligned}
$$

绝对代价严格超过相干截止能量，因为截止核含 $1268$ 个负条目；但两者都缺少完整误差中的中心位移与混合项。因此它们低于一，并不能认证 $M=34$ 的整盒保证。对这组固定包络，$J_M\to\Lambda$ 及误差盒的紧性保证充分大的截止最终成功。保留同一中点、全部质量与全部混合项，下面可将最小充分整数截止确定为 $83$。

**从有限端点到锐截止。** 对每个可逆截止，令 $y_M^{(3)}=J_M\widehat q^{(3)}$，并记 $\mathcal F_M^{(3)}=\mathcal F_{y_M^{(3)}}^{(3)}$。用前述 $C_0,\Delta$ 和新中点，逐项下界为

$$
\begin{aligned}
(g_M^{(3)})_i
&=z_i^{\top}(J_M-\Lambda)\widehat q^{(3)}\\
&\ge z_i^{\top}(y_M^{(3)}-C_0\widehat q^{(3)})
-\tfrac12\sqrt{(z_i^{\top}\Delta z_i)
((\widehat q^{(3)})^{\top}\Delta\widehat q^{(3)})}>0\\
&\hspace{2em}(34\le M\le2047,\ 0\le i\le358).
\end{aligned}
$$

这保留全部 $2014$ 个截止的 $723026$ 个位移符号。结合相同的有符号星形割界，二次项在相干端点达到上界，线性项在负端点达到上界。因此

$$
\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_M^{(3)}(e)
=\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_M^{(3)}(e)
=\mathcal F_M^{(3)}(-b^{(3)})\qquad(34\le M\le2047).
$$

用 $y=y_M^{(3)}$、同一个 $u^{(3)}$ 和完整端点二次式计算，有限区间给出

| 截止范围 | 严格有理界 |
| --- | --- |
| $34\le M\le81$ | $\mathcal F_M^{(3)}(-b^{(3)})>1.00012466$ |
| $M=82$ | $1.00000943<\mathcal F_{82}^{(3)}(-b^{(3)})<1.00001883$ |
| $83\le M\le2047$ | $\mathcal F_M^{(3)}(-b^{(3)})<0.99983418$ |

除 $82$ 外均使用原来的 $N=4096$ 夹逼。在 $34\le M\le81$ 内，计算所得下界最小值在 $81$；在 $83\le M\le2047$ 内，上界最大值在 $83$。特别有

$$
0.99967627<\mathcal F_{83}^{(3)}(-b^{(3)})<0.99983418.
$$

原夹逼在 $82$ 跨过一，不能判定成败。只对此边界重新累加原生 Gram 和全部相位前缀，取

$$
\begin{aligned}
N&=16384,&R_N&=\frac{386099293846670711}{3080609128396800},\\
A_{\pm,N}&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I.
\end{aligned}
$$

两个新端点各有 $33$ 个正 LDL 枢轴。同一 Abel 论证给出 $A_{-,N}\preceq A\preceq A_{+,N}$；将完整端点式中的 $A_-,A_+,\Lambda_+,\Lambda_-$ 分别换成这组新端点及其逆，保留原来的 $y_{82}^{(3)},u^{(3)}$，便得到表内严格大于一的区间。这排除 $82$，而非把重叠区间当成障碍。有限表也显示误差并不单调：

$$
\mathcal F_{35}^{(3)}(-b^{(3)})<1.03801938
<1.03816552<\mathcal F_{36}^{(3)}(-b^{(3)}).
$$

**一个自伴算子控制整个无限尾部。** 令 $T=2048$。对每个 $M\ge T$，逆序关系给出 $\Lambda\preceq J_M\preceq J_T$。定义

$$
\begin{aligned}
B_M&=A^{1/2}(J_M-\Lambda)A^{1/2},&0&\preceq B_M\preceq B_T,\\
\tau&=\operatorname{Tr}(A_+J_T)-33,&
\operatorname{Tr}(B_T)&\le\tau.
\end{aligned}
$$

单个正自伴算子 $B_M$ 的每个特征值均不超过 $\tau$，所以 $B_M^2\preceq\tau B_M$；这里没有对两个不交换矩阵的不等式平方。对 $r=A^{-1/2}\widehat q^{(3)}$，

$$
\begin{aligned}
\lVert V(J_M-\Lambda)\widehat q^{(3)}\rVert^2
&=r^{\top}B_M^2r\\
&\le\tau(\widehat q^{(3)})^{\top}(J_M-\Lambda)\widehat q^{(3)}\\
&\le\tau(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}.
\end{aligned}
$$

此处 $A_+,\Lambda_\pm$ 仍取原来的 $N=4096$ 界。外向算术给出严格有理见证

$$
\begin{aligned}
\tau&<\frac{1012748189}{2500000000},\\
(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}
&<\frac{1797773}{3906250000},\\
(b^{(3)})^{\top}\Lambda_-b^{(3)}&<\frac{1944137777}{2000000000}.
\end{aligned}
$$

取 $h=1066739/78125000$、$w=4929677699/5000000000$。精确比较表明 $h^2$ 大于前两界之积，$w^2$ 大于第三界。星形割证明整盒上的 $\lVert V\Lambda e\rVert^2\le(b^{(3)})^{\top}\Lambda_-b^{(3)}$。完整向量的三角不等式控制所有混合项，因而

$$
\mathcal F_M^{(3)}(e)<(h+w)^2
=\frac{999179766264860401}{1000000000000000000}
<0.99917977<0.99983418<1
\quad(M\ge2048,\ e\in\mathcal B_{34}^{(3)}).
$$

合并有限表和无限尾部，对每个整数 $M\ge34$ 得到

$$
\begin{aligned}
\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge83,\\
\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge83.
\end{aligned}
$$

所有 $M\ge83$ 的完整方向平方误差都一致小于 $0.99983418$，包括实际矩误差。所有较小可逆截止都有同一标量类内的相干负端点，其完整误差大于 $1.00000943$。故 $83$ 只对这组固定包络、规定中心及两类稳健保证为最小充分整数截止；尾部不需要位移符号、最大化端点或截止误差单调性。实际方向误差仍不是完整逼近残差：

$$
\lVert\rho_1-Vy_M^{(3)}\rVert^2
=\lVert\rho_1-V\Lambda q\rVert^2
+\mathcal F_M^{(3)}(q-\widehat q^{(3)}).
$$

**证据与适用范围。** 两组包络各自的精确有理重建均保留全部因子、矩、质量及 $128881$ 个有序加权截止核代价。每组的另一条算法由同一计算者执行，在读取生产结果前，用未展开因子积分重建全部 $66$ 个分量矩，随后核对相位、逆夹逼、符号及完整端点；全部 $359$ 个质量从各自的生产幂矩经有限差分重建，不声称独立积分所有质量。全部有序成本另行精确重建。三次包络的生产矩阵界使用 $384$ 位外向球；星形割复算使用 $256$ 位外向球，全部负和未定符号均收费。另有独立逻辑与有理算术复核核对星形见证、完整端点及解析论证，但未重新积分 S34 的全部输入。各数值路径共享 flint/Arb，不是独立数值内核或 Lean 重放。严格小数界均按精确有理数比较。

较大截止复用这组已重建的精确矩与质量。一条路径用 $384$ 位外向球和精确 Gram 逆更新；同一计算者的另一条算法用 $512$ 位原生单元累加、每个截止的新逆，重算全部有限端点、位移符号及星形费用。边界 $82$ 另由精确公共分母有理 Gram 和新相位界复核。独立读者核对解析论证、有限表与有理见证，未重新积分所有输入，也不提供独立数值内核。上述锐截止仍是**手工推导，未在 Lean 中形式化**。

结论分别针对两组固定的 S34 包络及其各自中点。合成端点不是实际算术误差的下界；一阶的全中心阻碍、三次的首截止阻碍及其最小充分截止 $83$ 都不决定最小倒数阶数，不否定 Nyman 路线，也不证明增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH。三十三函数的三次包络与最小充分截止 $55$，以及全部先前界，继续保留各自的输入与适用范围。


## 三十五个函数：倒数阶数与最优中心 {#sec-appm-nyman-s35-signed-minimax}

三次 $\Phi_{34}$ 包络的截止 $83$ 保证只适用于它自己的维数和中点。加入 $\Phi_{35}$ 后，先证明新倒数因子的界，再在新空间重建全部对象。下述比较仍是**手工推导，未在 Lean 中形式化**；它检验固定误差类的宽度，而不是实际算术误差的下界。令 $f=\Phi_{35}$。精确多项式除法及 $P_7(x)>0$ 给出下式；在 $[0,1]$ 上，$P_7(x^5)\le P_7(x)$，故 $0<f\le1$。

$$
\begin{aligned} f(x)P_7(x)&=P_7(x^5),&f(4/5)&=\frac{22427157526100461}{59604644775390625}<\frac12,\\ \min_{0\le i\le24}[3f-1]_{i,24}&=\frac{103}{1771},&f(x)&\ge\frac{1874}{5313}>\frac13. \end{aligned}
$$

这里 $[p]_{i,24}$ 是 $p$ 的二十四次 Bernstein 系数；全部系数为正，最小值在 $i=19$ 取得。基函数非负且和为一，故下界成立。因而不能沿用 $C=2$，但 $c=1,C=3$ 有效。取 $z=1-f\in[0,2/3]$，对阶数 $\ell\in\{1,3\}$ 同时定义

$$
\begin{aligned} h_\ell^-&=\sum_{j=0}^\ell z^j,&h_\ell^+&=h_\ell^-+3z^{\ell+1},\\ fh_\ell^-&=1-z^{\ell+1},&fh_\ell^+-1&=(3f-1)z^{\ell+1}\ge0,\\ 0<h_\ell^-&\le1/f\le h_\ell^+. \end{aligned}
$$

三次端点收紧一阶端点，因为

$$
\begin{aligned} h_3^--h_1^-&=z^2(1+z)\ge0,\\ h_3^+-h_1^+&=z^2(3z-2)(1+z)\le0. \end{aligned}
$$

同一 Bernstein 下界还允许三次包络取 $C_*=5313/1874$：令 $h_{3,*}^+=h_3^-+C_*z^4$，则 $fh_{3,*}^+-1=(C_*f-1)z^4\ge0$，而下端点不变。这里 $C_*$ 是充分常数，不声称最优。令 $\delta=3-C_*=309/1874$，$H_{\mathrm{other}}^+$ 为全部其余上倒数因子的乘积，$T(t)=k_+(t)H_{\mathrm{other}}^+(t^4)z(t^4)^4\ge0$。下标 $3$ 与 $*$ 分别表示常数 $3$ 与 $C_*$ 的三次包络，则

$$
\begin{aligned} U_3-U_*&=\delta T,\\ m_3-m_*&=D_3-D_*=\delta T/2,\\ \widehat q_3-\widehat q_*&=b_3-b_*. \end{aligned}
$$

故 $\widehat q_*-b_*=\widehat q_3-b_3$ 精确不变；全部 Bernstein 质量差非负，但中点也移动，不能沿用旧中心或假定逆 Gram 能量逐分量单调。

在同一 $C_*$ 下，只把新增倒数因子的阶数提高到五：

$$
\begin{aligned} h_{5,*}^-&=\sum_{j=0}^5z^j,&h_{5,*}^+&=h_{5,*}^-+C_*z^6,\\ h_{5,*}^--h_3^-&=a,&h_{3,*}^+-h_{5,*}^+&=a(C_*f-1),\qquad a=z^4(1+z). \end{aligned}
$$

恒等式 $fh_{5,*}^-=1-z^6$、$fh_{5,*}^+-1=(C_*f-1)z^6\ge0$ 夹住 $1/f$。两个端点改进在 $(0,1)$ 上都严格为正：内点 $z>0$，且 $C_*f-1$ 的 Bernstein 系数非负而不全为零。这证明充分性，不声称最小阶数。

保留三次 S34 包络的全部因子：$\Phi_{31}$ 阶数 $126$、$\Phi_{32}$ 阶数 $1$、$\Phi_{33},\Phi_{34}$ 阶数 $3$、带偶八次余项的有符号 $\Phi_{30}$ 变量，以及两个求积因子。只将新的 $h_\ell^\pm$ 或常数 $C_*$ 的三次、五次端点乘入倒数积 $H^\pm$。以下符号对四组包络分别重建，省略包络上标，绝不代入另一包络的中点：

$$
\begin{aligned} S&=\prod_{d=2}^{35}\Phi_d,&Q_k&=R_kS/P_k\quad(2\le k\le35),\\ L(t)&=k_-(t)H^-(t^4),&U(t)&=k_+(t)H^+(t^4),\\ m&=(U+L)/2,&D&=(U-L)/2,\\ \widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\ \beta_i(x)&=\binom{382}{i}x^i(1-x)^{382-i},&Q&=Z\beta,\\ \omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le382),&b&=Z\omega. \end{aligned}
$$

全部商都是多项式，$\deg S=383$、$\deg Q_k=382$、$S(1)=144403552893600$。两种常数的三次次数相同，中点与半宽的次数均为 $44943$；五次对应的次数为 $45135$。 当 $\ell=1,3,5$ 时，三元组 $(\deg H^-,\deg H^+,\text{最大分量被积式次数})$ 分别为 $(10801,11184,46282)$、$(10849,11232,46474)$、$(10897,11280,46666)$。

正因子相乘给出 $L\le K(t^4)/S(t^4)\le U$；$D(0)=1/16$、连续性及内点 Bernstein 基函数正性证明全部质量为正。每组重建均保留 $4t^3$、全部 $68$ 个分量矩和 $383$ 个质量。因其余因子为正，嵌套端点给出 $L_3\ge L_1$、$U_3\le U_1$、$D_3\le D_1$，但中点也改变；这不推出完整截止误差单调。常数 $C_*$ 下的阶数改变满足：内点 $\delta_L=L_{5,*}-L_{3,*}>0$、$\delta_U=U_{3,*}-U_{5,*}>0$，故 $m_{5,*}-m_{3,*}=(\delta_L-\delta_U)/2$、$D_{3,*}-D_{5,*}=(\delta_L+\delta_U)/2$。因每个 $Q_k>0$ 在内点成立，全部 $34$ 个目标下端点严格上升、全部 $34$ 个上端点严格下降；仅改变常数时的 $\widehat q-b$ 不变量不再适用。

按前述定义取 $\mathcal B_{35}=\{Z\eta:|\eta_i|\le\omega_i\}$，$\mathcal C_{35}$ 为实可测 $|\epsilon|\le D$ 对应的积分 $\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt$。非负权重及 $\epsilon=\pm D$ 给出 $q-\widehat q\in\mathcal C_{35}\subseteq\mathcal B_{35}$、$\pm b\in\mathcal C_{35}$。实际目标仍是 $q=V^*\rho_1=\int_0^1QK/S$，其中 $V=(\rho_k-\rho_1/k)_{k=2}^{35}$ 在实 $L^2(0,\infty)$ 中；约束仍为 $\sum_kc_k/k=1$。

暂时恢复 $C_*$ 下的阶数标记 $3,5$。半宽嵌套给出 $\mathcal C_5\subseteq\mathcal C_3$、$\mathcal B_5\subseteq\mathcal B_3$。逐点不等式 $|m_5-m_3|+D_5\le D_3$ 还给出 $\widehat q_5+\mathcal C_5\subseteq\widehat q_3+\mathcal C_3$；把中点位移对每个非负 Bernstein 基函数积分，其系数绝对值不超过 $\omega_{i,3}-\omega_{i,5}$，故 $\widehat q_5+\mathcal B_5\subseteq\widehat q_3+\mathcal B_3$。因此同一固定中心的完整最坏误差不会增大，但指定中心本身会移动。

令 $v_j=((j\bmod k)/k)_{k=2}^{35}$，$A_M=\sum_{j=1}^{M-1}v_jv_j^\top/[j(j+1)]$，$A=V^*V$，$\Lambda=A^{-1}$，$J_M=A_M^{-1}$。首 $34$ 行行列式为 $1/35$，故恰好整数 $M\ge35$ 可逆。在 $N=4096$，用本维数的 $\mu_{kl}$ 和前述有限 Abel 恒等式重建全部 $1156$ 个有序相位前缀，最大周期为 $1190$；各整周期中心和为零。其半径的最大行和及矩阵界为

$$
\begin{aligned} R_N&=\frac{140198027079817853}{1026869709465600},&A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\\ A_-&\preceq A\preceq A_+,&\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-. \end{aligned}
$$

保留 Abel 的边界项直到取极限；每个端点的 $34$ 个正 LDL 枢轴证明逆序界有效。对 $H=Z^\top\Lambda Z$ 的全部 $146689$ 个有序区间，$146471$ 个严格为正、$204$ 个严格为负、$14$ 个符号未定。用前述中心化双线性公式的外向下界，并以 $\max(\ell_{ij},\ell_{ji})$ 对称化；这保留下界性质，只会降低负债并提高中心边下界。四组分别使用表中的从零计中心 $h$ 和费用比例 $r$，全部 $382$ 个非中心行满足

$$
\ell_{ih}>0,\qquad
\sum_j\max(0,-\ell_{ij})\omega_j
<r\ell_{ih}\omega_h\qquad(i\ne h).
$$

| $(\ell,C)$ | $h$ | $r$ |
| --- | --- | --- |
| $(1,3)$ | $355$ | $83/1000$ |
| $(3,3)$ | $348$ | $91/1000$ |
| $(3,C_*)$ | $348$ | $23/250$ |
| $(5,C_*)$ | $347$ | $0.093567065$ |

三次 $C=3$ 费用比的最大外向上界小于 $0.090459325$；$C_*$ 的重算保守比例在 $(91/1000,0.091204064)$ 内，小于 $23/250$。收紧质量后不能复制旧的 $91/1000$ 见证；这不声称实际核需要更大预算。五次使用新中心 $347$，重算比例小于 $0.093567065$，仍保留全部负债。

全部 $218$ 个负或未定有序项均收费。前述星形割不等式 $\delta_{ij}\le\delta_{ih}+\delta_{jh}$ 及逐坐标凸性，给出 $\max_{e\in\mathcal B_{35}}e^\top\Lambda e=b^\top\Lambda b$；同一端点也属于标量类。令 $\mathcal F_y$ 为本维数、本中点的完整误差，则

$$
\begin{aligned} \frac{\mathcal F_y(b)+\mathcal F_y(-b)}2 &=\lVert V(y-\Lambda\widehat q)\rVert^2+b^\top\Lambda b,\\ \min_{y\in\mathbb R^{34}}\max_{e\in\mathcal B_{35}}\mathcal F_y(e) &=\min_{y\in\mathbb R^{34}}\sup_{e\in\mathcal C_{35}}\mathcal F_y(e)=b^\top\Lambda b. \end{aligned}
$$

各组极小极大区间由 $b^\top\Lambda_+b$、$b^\top\Lambda_-b$ 得到，列于下表。各自唯一最优中心为 $\Lambda\widehat q$；前三组下界都大于一，故端点平均恒等式已足以排除其每个中心以及每个可逆截止 $M\ge35$ 的严格次单位一致保证，无须假定截止误差单调。五次极小极大值 $E=b^\top\Lambda b<0.98354926<1$ 修复这一最优中心障碍，但其完整首截止最大值仍大于 $1.04952871$。

在首截止，对每组重新证明 $g=Z^\top(J_{35}-\Lambda)\widehat q$ 的全部 $383$ 个分量为正。保留完整线性项，得到 $\mathcal F_{35}(Z\eta)\le\mathcal F_{35}(0)+2g^\top\omega+b^\top\Lambda b=\mathcal F_{35}(-b)$。取 $y=J_{35}\widehat q$、$u=\widehat q-b$，用 $y^\top A_\pm y-2y^\top u+u^\top\Lambda_\mp u$ 夹逼端点。完整最大值及绝对宽度代价为

$$
\begin{aligned} \max_{e\in\mathcal B_{35}}\mathcal F_{35}(e) &=\sup_{e\in\mathcal C_{35}}\mathcal F_{35}(e)=\mathcal F_{35}(-b),\\ C_{35}^{\mathrm{abs}}&=\sum_{i,j}|(Z^\top J_{35}Z)_{ij}|\omega_i\omega_j. \end{aligned}
$$

| 量的严格开区间 | $(\ell,C)=(1,3)$ | $(3,3)$ | $(3,C_*)$ | $(5,C_*)$ |
| --- | --- | --- | --- | --- |
| $b^\top\Lambda b$ | $(1.17133850,1.17143737)$ | $(1.02208252,1.02216927)$ | $(1.01028055,1.01036648)$ | $(0.98346535,0.98354926)$ |
| $\mathcal F_{35}(-b)$ | $(1.24855626,1.24877323)$ | $(1.09049381,1.09068123)$ | $(1.07788820,1.07807400)$ | $(1.04952871,1.04970997)$ |
| $\mathcal F_{35}(b)$ | $(1.12704408,1.12763974)$ | $(0.98314206,0.98365978)$ | $(0.97186192,0.97237483)$ | $(0.94605631,0.94655679)$ |
| $\mathcal F_{35}(0)$ | $(0.01646166,0.01676911)$ | $(0.01473541,0.01500124)$ | $(0.01459451,0.01485794)$ | $(0.01432715,0.01458413)$ |
| $b^\top J_{35}b$ | $(1.19761929,1.19761930)$ | $(1.04468162,1.04468163)$ | $(1.03258485,1.03258486)$ | $(1.00509693,1.00509694)$ |
| $C_{35}^{\mathrm{abs}}$ | $(1.19763509,1.19763510)$ | $(1.04469079,1.04469080)$ | $(1.03259400,1.03259401)$ | $(1.00510576,1.00510577)$ |

三次或五次的正端点小于一，仍不能认证整个误差类。截止核有 $1500$ 个负项且无零项，故最后两个量不同；它们也不同于完整位移误差和极小极大值。每组精确有理重建均保留全部矩、质量及 $146689$ 个有序加权代价。另一算法先对未展开因子作验证积分，重建 $68$ 个分量，再重建原生 Gram、相位、符号和星形负债；全部质量从生产幂矩经整数有限差分重建，全部有序代价另行复算。独立逻辑与有理算术复核核对端点多项式、解析论证及证书。数值路径共享 flint/Arb，不是独立数值内核，也未独立积分全部质量。

**固定五次包络的最小充分截止。** 保留其自身中点和全部质量。记 $y_M=J_M\widehat q$、$\mathcal F_M=\mathcal F_{y_M}$、$C_0=(\Lambda_++\Lambda_-)/2$、$\Delta=\Lambda_--\Lambda_+$，令 $z_i$ 为 $Z$ 的第 $i$ 列。中心化双线性界给出

$$
\begin{aligned} c_{i,M}&=z_i^\top(y_M-C_0\widehat q),& r_i&=\frac12\sqrt{(z_i^\top\Delta z_i)(\widehat q^\top\Delta\widehat q)},\\ |g_{i,M}-c_{i,M}|&\le r_i,&g_M&=Z^\top(J_M-\Lambda)\widehat q,\\ \mathcal F_M(Z\eta)&=\mathcal F_M(0)-2g_M^\top\eta+\eta^\top H\eta,\\ \sup_{e\in\mathcal B_{35}}\mathcal F_M(e)&\le\mathcal F_M(0)+2\sum_i(|c_{i,M}|+r_i)\omega_i+E. \end{aligned}
$$

这里 $E=b^\top\Lambda b$ 是星形割给出的最大值。若每个 $c_{i,M}-r_i>0$，相干负端点同时达到线性项与二次项的最大值，两类完整最大值均为 $\mathcal F_M(-b)$。否则使用上式的整盒上界，保留完整线性项而不指定最大化端点。实际计算用 $A_+,\Lambda_-$ 给出的外向上界替代 $\mathcal F_M(0)$ 与 $E$；前述端点夹逼仍给出不依赖符号的失败下界见证。

全部 $4061$ 个整数 $35\le M\le4095$ 均获严格分类：每个 $35\le M\le110$ 都有 $\mathcal F_M(-b)>1.00039629$，每个 $111\le M\le4095$ 的完整整盒上界都小于 $0.99996228$。在 $35\le M\le1915$，全部位移符号认证为正；在 $1916\le M\le4095$，上式一般界替代未定的符号证书，其最大上界小于 $0.98440450$。界未定不表示实际符号为负。边界处的精确最大值具有下列严格有理外区间：

| $M$ | $\mathcal F_M(-b)$ |
| --- | --- |
| $110$ | $(1.00039629,1.00051778)$ |
| $111$ | $(0.99984289,0.99996228)$ |
| $112$ | $(0.99932843,0.99944630)$ |

无限尾部取 $T=4096$ 和任意 $M\ge T$。逆序关系给出 $\Lambda\preceq J_M\preceq J_T$，故

$$
\begin{aligned} B_M&=A^{1/2}(J_M-\Lambda)A^{1/2},&0\preceq B_M&\preceq B_T,\\ \operatorname{tr}(B_T)&=\operatorname{tr}(AJ_T)-34\le\tau:=\operatorname{tr}(A_+J_T)-34,&B_M^2&\preceq\tau B_M,\\ d_M&:=\lVert V((J_M-\Lambda)\widehat q)\rVert^2\le\tau\widehat q^\top(J_T-\Lambda_+)\widehat q,\\ \sup_{e\in\mathcal B_{35}}\mathcal F_M(e)&\le(\sqrt{d_M}+\sqrt E)^2. \end{aligned}
$$

单个正自伴矩阵 $B_M$ 的每个特征值均不超过 $\tau$，这证明平方不等式；应用于 $A^{-1/2}\widehat q$ 得到方向界。完整向量的三角不等式随后保留所有混合项。使用原来的 $N=4096$ Gram 界及精确有理见证

$$
\begin{aligned} t_0&=262283973577/10^{12},&d_0&=243179778/10^{12},&E_0&=983549253806/10^{12},\\ h&=7986373299/10^{12},&w&=991740517377/10^{12},\\ (h+w)^2&=\frac{62465865996293928483561}{62500000000000000000000}<0.99945386<0.99996228<1. \end{aligned}
$$

外向算术证明 $\tau<t_0$、$\widehat q^\top(J_T-\Lambda_+)\widehat q<d_0$、$E<E_0$；精确有理比较给出 $h^2>t_0d_0$、$w^2>E_0$。因此每个尾部截止的完整最坏平方误差均小于 $(h+w)^2$。合并有限表，对每个整数 $M\ge35$，

$$
\begin{aligned} \max_{e\in\mathcal B_{35}}\mathcal F_M(e)<1&\quad\Longleftrightarrow\quad M\ge111,\\ \sup_{e\in\mathcal C_{35}}\mathcal F_M(e)<1&\quad\Longleftrightarrow\quad M\ge111. \end{aligned}
$$

故 $111$ 是两类稳健保证的最小充分截止；每个 $M\ge111$ 的完整方向平方误差一致小于 $0.99996228$，包括实际矩误差。这既不是截止误差单调性，也不是实际算术误差的最小截止。有限证书保留全部 $1555363$ 个位移界；同一计算者的第二算法用 $512$ 位原生单元及每个截止的新逆，复算全部 $4061$ 个分类与尾部，另有独立解析及有理复核核对两种证明情形和见证。数值路径共享 flint/Arb，未独立积分所有质量，也不提供 Lean 核验。

四个固定 $c=1$ 包络保留各自中点和适用范围。收紧三次常数使极小极大区间降低但仍大于一，五次则跨过这一阈值。合成端点不确定实际误差的大小；实际残差仍为 $\lVert\rho_1-Vy_M\rVert^2=\lVert\rho_1-V\Lambda q\rVert^2+\mathcal F_M(q-\widehat q)$。这些固定维数的界不证明增长维数的稠密性、独立 RH 证明、零点单重性或 Hecke/Dedekind/Artin GRH；此前各维数、中点和截止证书保留原适用范围。实际矩及其完整投影残差见[实际目标比较](appendix-m-nyman-actual-moments.md#sec-appm-nyman-actual-moments)。
