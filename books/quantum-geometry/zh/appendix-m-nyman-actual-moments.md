# Nyman 实际矩与投影残差 {#sec-appm-nyman-actual-moments}

[统一截止控制](appendix-m-nyman-uniform-cutoffs.md#sec-appm-nyman-s35-signed-minimax)中的截止 $111$ 回答的是稳健问题：规定中心能否同时控制固定包络允许的每个误差？实际算术目标只有一个，其误差可以远小于包络端点。本页直接求出实际矩，证明同一五次包络的规定中心在每个可逆截止处都有小于 $0.43908230$ 的实际平方方向误差，同时保留大于 $1.08218132$ 的完整投影残差。以下均为**手工推导，未在 Lean 中形式化**。

## 单元积分与有限矩公式 {#sec-appm-nyman-native-moment-formula}

在实 $L^2(0,\infty)$ 中令 $\rho_k(u)=\{1/(ku)\}$、$V_k=\rho_k-\rho_1/k$，其中 $k\ge2$。在 $u>1$ 上 $V_k=0$；在单元 $C_j=(1/(j+1),1/j)$ 上，$V_k=(j\bmod k)/k$。因此实际伴随矩为

$$
\begin{aligned}
q_k=\langle V_k,\rho_1\rangle
&=\sum_{j=1}^{\infty}\frac{j\bmod k}{k}
\left(\log\frac{j+1}{j}-\frac1{j+1}\right),\\
0<\log\frac{j+1}{j}-\frac1{j+1}
&=\int_0^1\frac{t}{(j+t)^2}\,dt\le\frac1{2j^2}.
\end{aligned}
$$

这也直接证明收敛。取前 $J$ 项时，遗漏尾部非负且不超过 $1/(2J)$，因为 $\sum_{j>J}j^{-2}\le1/J$。它提供独立于特殊函数公式的核对方法。

对固定整数 $N\ge1$，必须在同一范围 $j=1,\ldots,kN-1$ 内分开求和。加权对数项作分部求和，倒数项按 $j=km+r$、$1\le r<k$ 分组，得到

$$
\begin{aligned}
L_{k,N}
&=\sum_{j=1}^{kN-1}\frac{j\bmod k}{k}\log\frac{j+1}{j}\\
&=\log\Gamma(N)-\frac1k\log\Gamma(kN)
+(N-1)\log k+\frac{k-1}{k}\log(kN),\\
H_{k,N}
&=\sum_{j=1}^{kN-1}\frac{j\bmod k}{k(j+1)}\\
&=\frac1{k^2}\sum_{r=1}^{k-1}r
\left(\psi\left(N+\frac{r+1}{k}\right)
-\psi\left(\frac{r+1}{k}\right)\right).
\end{aligned}
$$

这里 $\psi=\Gamma'/\Gamma$。第二个恒等式来自 $\psi(x+N)-\psi(x)=\sum_{m=0}^{N-1}(m+x)^{-1}$。第一个恒等式可由 $j\bmod k=j-k\lfloor j/k\rfloor$ 展开后望远镜相消验证。

对每个固定 $k$，Stirling 公式与 $\psi(N+a)=\log N+o(1)$ 给出

$$
\begin{aligned}
L_{k,N}
&=\frac{k-1}{2k}\log N+\frac{k-1}{2k}\log(2\pi)
-\frac{\log k}{2k}+o(1),\\
H_{k,N}
&=\frac{k-1}{2k}\log N
-\frac1{k^2}\sum_{r=1}^{k-1}r\psi((r+1)/k)+o(1).
\end{aligned}
$$

两者各自发散，不能分别赋予无穷和；先相减再取极限，得到实际原生矩的有限表达式

$$
q_k=\frac{k-1}{2k}\log(2\pi)-\frac{\log k}{2k}
+\frac1{k^2}\sum_{r=1}^{k-1}r\psi((r+1)/k).
$$

另一种有限表达式便于交叉核对：

$$
q_k=\frac{k-1}{2k}\left(\log\frac{2\pi}{k}-\gamma\right)
-\frac{\pi}{2k^2}\sum_{t=1}^{k-1}t\cot\frac{\pi t}{k}.
$$

其推导使用 Gauss 的有理参数 digamma 公式。先用递推式把参数移到 $t/k$，再配对 $t$ 与 $k-t$，并用单位根的有限几何和及乘积：

$$
\begin{aligned}
\sum_{t=1}^{k-1}\cot(\pi t/k)&=0,\\
\sum_{t=1}^{k-1}(t-1)\cos(2\pi nt/k)&=-\frac{k-2}{2}
\quad(1\le n<k),\\
\prod_{t=1}^{k-1}\sin(\pi t/k)&=\frac{k}{2^{k-1}}.
\end{aligned}
$$

代入即得上述余切公式；特别地 $q_2=(\log\pi-\gamma)/4$。所用标准恒等式见 [DLMF §5.4](https://dlmf.nist.gov/5.4)、[§5.5](https://dlmf.nist.gov/5.5) 与 [§5.11](https://dlmf.nist.gov/5.11)。这里求值的是原来的 $V^*\rho_1$，也就是原 Tonelli 积分 $\int_0^1QK/S$；没有选择替代矩向量。

## 同一规定中心的实际方向误差 {#sec-appm-nyman-actual-cutoff-error}

现在固定三十五函数比较中的五次 $\Phi_{35}$ 包络：$C=5313/1874$，其余全部继承因子不变。取该包络自己的有理中点 $\widehat q$，并令

$$
\begin{aligned}
V&=(V_k)_{k=2}^{35},&q&=V^*\rho_1,&e&=q-\widehat q,\\
v_j&=((j\bmod k)/k)_{k=2}^{35},&
A_M&=\sum_{j=1}^{M-1}\frac{v_jv_j^\top}{j(j+1)},\\
A&=V^*V,&\Lambda&=A^{-1},&J_M&=A_M^{-1},\qquad y_M=J_M\widehat q.
\end{aligned}
$$

原来的行列式证书保证恰好整数 $M\ge35$ 可逆。复用该维数的 $N=4096$ 相位与 Abel 界 $A_-\preceq A\preceq A_+$、$\Lambda_+=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-$，保留全部 $1156$ 个有序相位、Abel 边界及两个端点的正定性。实际完整方向二次型是

$$
\mathcal F_M(e)=\lVert V(y_M-\Lambda q)\rVert^2
=y_M^\top Ay_M-2y_M^\top q+q^\top\Lambda q.
$$

分别用 $(A_-,\Lambda_+)$ 与 $(A_+,\Lambda_-)$ 夹逼，线性项和中心位移均保留；本页无需截止核的逐项正性或位移符号。逐个计算 $M=35,\ldots,4095$ 的全部 $4061$ 个截止，其中若干严格开区间为

| $M$ | 实际平方方向误差 |
| --- | --- |
| $35$ | $(0.43870745,0.43890137)$ |
| $36$ | $(0.43888055,0.43908230)$ |
| $110$ | $(0.40448075,0.40461489)$ |
| $111$ | $(0.40412908,0.40426112)$ |
| $4095$ | $(0.39378118,0.39387132)$ |

全部有限上界严格小于 $0.43908230$。最大的计算上界出现在 $36$，但这不确定实际误差的精确最大截止，也不证明截止误差单调。

为控制无限尾部，取 $T=4096$，令 $B_M=A^{1/2}(J_M-\Lambda)A^{1/2}$。逆序给出 $0\preceq B_M\preceq B_T$。置 $\tau=\operatorname{Tr}(A_+J_T)-34$；每个 $B_M$ 的特征值都在 $[0,\tau]$ 中，所以对这一个自伴算子有 $B_M^2\preceq\tau B_M$。应用于 $A^{-1/2}\widehat q$ 得

$$
\begin{aligned}
\lVert V(J_M-\Lambda)\widehat q\rVert^2
&\le\tau\widehat q^\top(J_T-\Lambda_+)\widehat q,\\
\lVert V\Lambda e\rVert^2&=e^\top\Lambda e\le e^\top\Lambda_-e.
\end{aligned}
$$

这里没有对两个不交换矩阵的序不等式直接平方。外向计算及精确有理比较提供见证

$$
\begin{aligned}
\tau&<\frac{262283973577}{10^{12}},&
\widehat q^\top(J_T-\Lambda_+)\widehat q&<\frac{243179778}{10^{12}},\\
e^\top\Lambda_-e&<\frac{393655766722}{10^{12}},&
h&=\frac{7986373299}{10^{12}},\qquad
w=\frac{627419928535}{10^{12}}.
\end{aligned}
$$

$h^2$ 大于前两界之积，$w^2$ 大于第三界。完整向量的三角不等式保留所有混合项，给出

$$
\mathcal F_M(e)<(h+w)^2
=\frac{100935292102590077940889}{250000000000000000000000}
<0.40374117<0.43908230\qquad(M\ge4096).
$$

合并两段，每个整数 $M\ge35$ 的实际平方方向误差均小于 $0.43908230$。这不改变整盒或共同标量误差类的截止 $111$ 保证；使较小截止失败的相干端点仍然属于这些稳健误差类。

## 方向误差之外的残差 {#sec-appm-nyman-full-projection-residual}

对实际锚函数作 $x=1/u$ 代换。在整数 $N$ 处积分并展开每个单元，得到

$$
\int_0^N\frac{\{x\}^2}{x^2}\,dx
=2N-H_N-2(N-1)\log N+2\log\Gamma(N).
$$

遗漏尾部至多为 $1/N$，故 Stirling 公式与 $H_N-\log N\to\gamma$ 给出 $\lVert\rho_1\rVert^2=\log(2\pi)-\gamma$。正交投影于是给出精确分解

$$
\begin{aligned}
\lVert\rho_1-Vy\rVert^2
&=R_*+\lVert V(y-\Lambda q)\rVert^2,\\
R_*&=\log(2\pi)-\gamma-q^\top\Lambda q,\\
1.08218132&<R_*<1.08219474.
\end{aligned}
$$

同一逆夹逼给出最后的严格开区间。有限范围直接计算 $\log(2\pi)-\gamma+y_M^\top Ay_M-2y_M^\top q$，全部上界小于 $1.52126362$。无限尾部保留 $R_*<1.082194737767$，得到

$$
\lVert\rho_1-Vy_M\rVert^2
<\frac{371483976544340077940889}{250000000000000000000000}
<1.48593591<1.52126362\qquad(M\ge4096).
$$

所以所有这些中心都满足 $1.08218132<\lVert\rho_1-Vy_M\rVert^2<1.52126362$；残差下界实际上对这个有限空间内的每个中心成立。

还有一个不依赖维数的几何限制。所有 $V_k$ 在 $u>1$ 上为零，故外部残差的平方范数恰为 $1$。在每个 $C_j$ 上，任意有限线性组合 $Vy$ 都是常数，而 $\rho_1$ 并非常数。减去最佳单元常数后仍留下严格正方差

$$
\int_{C_j}\rho_1^2
-\frac{\left(\int_{C_j}\rho_1\right)^2}{|C_j|}
=1-j(j+1)\log^2(1+1/j)>0.
$$

因此在每个有限维数、每个中心及每个整数 $J\ge1$ 上，

$$
\lVert\rho_1-Vy\rVert^2
\ge1+\sum_{j=1}^J\left(1-j(j+1)\log^2(1+1/j)\right).
$$

首单元已给出 $2-2(\log2)^2>1.03909397$；前 $8191$ 个单元给出更强的普遍下界 $>1.08031686$。这是约束 $\sum_kc_k/k=1$ 的尾部归一化方向问题的限制；它不否定另一个零尾部 Nyman 逼近问题。

**数值证据与范围。** 实际矩用 $384$ 位外向球求值；另一算法用 $512$ 位余切公式重建全部 $34$ 个矩，并以 $8191$ 个字面单元项及其正尾界复核。完整截止复算直接累加原生 Gram，在每个有限截止取新逆，并核对上述有理尾部见证；它不继承生产路径的逆矩阵更新。两种算法仍共享 flint/Arb，不能称作独立数值内核或 Lean 重放。全部小数不等式均以精确有理端点比较。该固定维数的实际目标结果不证明增长维数稠密性、独立 RH 证明、零点单重性或 Hecke／Dedekind／Artin GRH。
