# TFT 旋转轴、奇偶保真与完整调用风险 {#ou-tft-rotation-parity}

`MODEL / ARGUED` [坐标轴 TFT 奇偶读出](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)把隐藏的三符号之积完整送到一个有向球面读数。本页问：改变三个已知轴与角度后，读出损失多少，何时仍保留全部奇偶信息？答案由三个叉乘算子的最大奇异值给出。下面先证明任意轴角下的一次调用最优值与精确保真条件，再在四分之一转角下把任意自适应完整调用实验精确化为四字母独立抽样，给出有限风险及局部渐近常数。全部推导在所述模型内成立，未在本书形式化。

在同一加权素数上读取三个固定频率，可以制备奇偶符号源。在下文的对称假设下，两种假设使用同一符号源，第二种翻转一个固定符号。每次独立使用均匀偶校验掩码，即可制备所需的条件分布并保留乘积。增益为一的有向四分之一转读数恢复该乘积。[素数权下的三符号分布](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity)

## 隐藏资源、旋转顺序与有向读数 {#ou-tft-rotation-model}

固定已知单位轴 $a,b,c\in\mathbb R^3$ 及非负的 $SO(3)$ 旋转角 $\alpha,\beta,\gamma$。单位四元数槽为

$$
X=\cos(\alpha/2)+\epsilon_1 a\sin(\alpha/2),\quad
Y=\cos(\beta/2)+\epsilon_2 b\sin(\beta/2),\quad
Z=\cos(\gamma/2)+\epsilon_3 c\sin(\gamma/2).
$$

把轴视为纯虚四元数，固定字 $XY^{-1}Z$ 的作用是 $v\mapsto XY^{-1}Zv\overline{XY^{-1}Z}$，实际顺序为 $c$ 轴、逆 $b$ 轴、$a$ 轴。隐藏假设 $h\in\{\pm1\}$ 在各次调用间固定。每次独立重抽潜在奇偶 $\tau=\epsilon_1\epsilon_2\epsilon_3$，满足 $\mathbb E_h\tau=h\mu$，其中已知 $0\le\mu\le1$；若原均值为负，先作已知的符号重标。条件于 $\tau$，四个相容符号三元组等概率，且每次使用新掩码。

一次完整调用只提供这个新鲜随机酉的普通单比特信道。控制、掩码、潜在奇偶及任何标定标签均隐藏；调用之间允许任意辅助系统、已知操作与自适应选择，调用内部没有槽间访问，也没有对随机酉的相干受控访问。探针与分析器可分别标定，允许已知的前后旋转。至多观察一份三元组中的两个原始槽时，采用[原二槽访问契约](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)：每个符号对均匀，经典自适应选择的整个记录也与 $h$ 无关。跨独立新鲜三元组重复这类观察仍无信息。

写 $J_u v=u\times v$，并定义 Rodrigues 公式的偶部

$$
A_u(\theta)=\cos\theta\,I+(1-\cos\theta)uu^{\mathsf T},\qquad
R_u(\epsilon\theta)=A_u(\theta)+\epsilon\sin\theta\,J_u.
$$

以下 $A_a,A_b,A_c$ 分别取对应角度。条件于 $\tau$，单符号和二符号乘积的均值均为零，只有三符号乘积留下。因此条件 Bloch 矩阵与假设平均矩阵为

$$
\begin{aligned}
B_\tau&=A_aA_bA_c-\tau qK,\qquad
B_h=A_aA_bA_c-h\mu qK,\\
q&=\sin\alpha\sin\beta\sin\gamma,\qquad K=J_aJ_bJ_c.
\end{aligned}
$$

对单位输入 $v$ 和有向单位分析轴 $m$，二值测量的均值是 $m\cdot A_aA_bA_cv-h\mu q\,m\cdot Kv$。两假设均值的距离为 $2\mu|q\,m\cdot Kv|$。把有向输出改报为无向直线，可能把相反输出认同；保留方向是读出契约的一部分。

## 三路素数相位的偏移如何影响读数？ {#ou-tft-three-phase-offsets}

在[固定频率的素数分布](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity)中，把相位 $a_j\log p$ 改成 $a_j\log p+\phi_j$。设 $a=(a_1,a_2,a_3)$ 的整关系格由单个本原向量 $u$ 生成。若有偶数分量，则每一种偏移的乘积均值 $C_\phi$ 都为零。若各分量均为奇数，记 $\psi=u\cdot\phi$、$D=\operatorname{dist}(\psi,\pi\mathbb Z)\in[0,\pi/2]$，并令 $C_0=(-1)^{(\sum_j|u_j|-3)/2}/(2|u_1u_2u_3|)$。则

$$
C_\phi=C_0\,\operatorname{sgn}(\cos\psi)\left(1-\frac{4D^2}{\pi^2}\right).
$$

特别地，$D=\pi/2$ 时 $C_\phi=0$。每个单位对数区间的变号次数上界和端点原子权重界都与偏移无关，因此素数权到连续时间的比较对所有偏移一致成立。

平移符号函数会给 $v_j$ 处的 Fourier 系数乘上 $e^{iv_j\phi_j}$。三个 Fejér 近似之积作 Haar 积分，只保留 $v=ku$。若有偶数分量，奇频率条件使各项消失。若 $u$ 全奇，则 $|k|^{-3}$ 的界允许去掉 Fejér 系数，并合并正负倍数，得到

$$
C_\phi=\frac{32C_0}{\pi^3}
\sum_{\substack{k\ge1\\ k\text{ 为奇数}}}\frac{(-1)^{(k-1)/2}\cos(k\psi)}{k^3}.
$$

将 $[-\pi/2,\pi/2]$ 上的 $Q(\psi)=1-4\psi^2/\pi^2$ 按 $Q(\psi+\pi)=-Q(\psi)$ 延拓。各接点的函数值和一阶导数相接，因此分布导数满足 $Q''=-(8/\pi^2)\operatorname{sgn}\cos\psi$。分部积分两次并代入余弦符号的系数，得 $Q$ 的奇数余弦系数为 $32(-1)^{(k-1)/2}/(\pi^3 k^3)$。常数项和偶数项为零。系数绝对可和，故逐点得到 Fourier 恒等式，包括各接点。

若全奇向量生成整关系格，则任意两个频率的比均无理，因为有理比会产生含零分量的整关系。因此偏移后，极限分布的各符号对仍均匀。符号词 $x$ 的联合概率为 $(1+C_\phi x_1x_2x_3)/8$。在上面的对称 TFT 检验中，第二种假设翻转一个登记符号，使用增益为一的标定读出。极限最优成功率为 $(1+|C_\phi|)/2$。对 $(1,\sqrt2,1+\sqrt2)$ 且 $|\psi|\le\pi/2$，该值恰为 $3/4-\psi^2/\pi^2$。

## 三个叉乘的奇异值 {#ou-tft-rotation-singular-values}

令

$$
r=a\cdot b,\qquad s=b\cdot c,\qquad z=a\cdot c,\qquad d=rs.
$$

由 $J_bJ_c=cb^{\mathsf T}-sI$，有

$$
K=(a\times c)b^{\mathsf T}-sJ_a,\qquad
L:=\|K\|_F^2=1-z^2+2rsz.
$$

确实，$\|J_a\|_F^2=2$，秩一项的平方范数为 $1-z^2$，交叉项使用
$\langle(a\times c)b^{\mathsf T},J_a\rangle_F=(a\times c)\cdot(a\times b)=s-rz$。
故平方范数为 $1-z^2+2s^2-2s(s-rz)$，即上式。

对任意单位 $u$，在保定向正交基中 $J_u$ 的矩阵是二维四分之一转加一个零方向，故 $\operatorname{adj}(J_u)=uu^{\mathsf T}$。伴随矩阵按逆序相乘，给出

$$
\operatorname{adj}K=(cc^{\mathsf T})(bb^{\mathsf T})(aa^{\mathsf T})=d\,ca^{\mathsf T}.
$$

$K$ 的秩至多为二。若其奇异值为 $\sigma_1\ge\sigma_2\ge\sigma_3=0$，对奇异值分解取伴随矩阵可见其唯一可能非零的奇异值为 $\sigma_1\sigma_2$。因此 $\sigma_1\sigma_2=\|\operatorname{adj}K\|_F=|d|$；秩小于二时两边均为零。这与 $\sigma_1^2+\sigma_2^2=L$ 一起给出

$$
\lambda_\pm:=\sigma_{1,2}^2
=\frac{L\pm\sqrt{L^2-4d^2}}2,\qquad
\lambda^2-L\lambda+d^2=0.
$$

判别式非负由上述实奇异值推导保证。零秩、秩一、重根及平行轴均已包含，无需除以 $d$ 或 $\sigma_2$。

## 一次完整调用的精确最优值 {#ou-tft-rotation-one-call}

定义几何增益

$$
G=|q|\sqrt{\lambda_+}\in[0,1].
$$

每个 $J_u$ 都是欧氏压缩，故 $\lambda_+\le1$。等先验区分 $h=\pm1$ 的一次调用最佳成功率恰为

$$
P_{\mathrm{succ},1}^*=\frac{1+\mu G}{2}.
$$

为证明包括任意辅助系统的上界，令 $\Delta=\mathcal E_+-\mathcal E_-$。它在恒等矩阵上为零，Bloch 部分为 $-2\mu qK$。秩至多二允许把奇异值分解的定向符号放进对角元，用已知前后酉旋转化为 $\operatorname{diag}(D_1,D_2,0)$，其中 $|D_1|=2\mu G\ge|D_2|$。对 Pauli 共轭信道 $\mathcal U_I,\mathcal U_X,\mathcal U_Y,\mathcal U_Z$，该差映射的系数依次是

$$
\frac{D_1+D_2}{4},\quad
\frac{D_1-D_2}{4},\quad
\frac{-D_1+D_2}{4},\quad
\frac{-D_1-D_2}{4}.
$$

系数和为零，其绝对值之和为
$\tfrac12(|D_1+D_2|+|D_1-D_2|)=|D_1|$。
每个酉信道的 diamond 范数为一，故 $\|\Delta\|_\diamond\le2\mu G$。另一方面，取 $K$ 的单位最大右奇异向量作纯态 Bloch 探针，取相应左奇异方向作分析轴，并按已知 $q$ 的符号标记测量结果，两输出的迹范数距离为 $2\mu G$，达到上界。等先验二态最优测量公式给出所述成功率；无需辅助系统。

当 $\mu=0$ 或 $G=0$ 时两信道相同。$q=0$ 时即使各槽仍随机，奇偶项也完全消失。若 $K=0$，其全部奇异值均为零。给定未优化的 $v,m$，相应成功率为 $(1+\mu|q\,m\cdot Kv|)/2$，因此分别标定探针与分析器是达到 $G$ 的条件。

## 完整奇偶信息与两次实际直角转向 {#ou-tft-rotation-perfection}

上述增益满足精确等价式

$$
\begin{aligned}
G=1
\quad\Longleftrightarrow\quad&
|\sin\alpha|=|\sin\beta|=|\sin\gamma|=1
\ \text{且}\ z=d\\
\quad\Longleftrightarrow\quad&
|\sin\alpha|=|\sin\beta|=|\sin\gamma|=1
\ \text{且}\ (a-rb)\cdot(c-sb)=0.
\end{aligned}
$$

证明是：各因子均至多一，而奇异值平方多项式在一处的值为

$$
1-L+d^2=(z-d)^2.
$$

所以 $\lambda_+=1$ 当且仅当 $z=d$。第二个等价式来自投影内积 $z-rs$。若任一投影为零，也按同一式判定。条件于 $\tau=\pm1$ 重做一次调用的论证，相当于取 $\mu=1$；两条件信道可被完全区分当且仅当 $G=1$。这才是保留全部潜在奇偶信息的几何条件。对实际假设 $h$，一次成功率还乘有输入资源的偏置 $\mu$；$\mu=0$ 时假设本身没有信息。

在 $G=1$ 时，取达到 $\|Kv\|=1$ 的单位探针。连续三个叉乘均须保持范数；每步的输入因而垂直于当步轴。用主值带符号 $\pm\pi/2$ 旋转代表各槽，实际单位球面路径由三段长度 $\pi/2$ 的短大圆弧组成，每段都位于垂直于相应轴的大圆上。若给定角度含额外整周，或与主值代表相差整周，则普通信道的端点相同；关于短弧的陈述使用该主值代表，不描述额外绕行。

设实际中间端点为 $v_1,v_2$，并置
$\xi_c=\epsilon_3\sin\gamma$、$\xi_b=-\epsilon_2\sin\beta$、$\xi_a=\epsilon_1\sin\alpha$，三者均在 $\{\pm1\}$ 中。
在 $v_1$ 处，入射与出射单位切向量分别为 $\xi_c c\times v_1$ 与 $\xi_b b\times v_1$；在 $v_2$ 处则为 $\xi_b b\times v_2$ 与 $\xi_a a\times v_2$。对于各处都垂直于端点的轴，恒等式

$$
(u\times v)\cdot(w\times v)=u\cdot w
\qquad(\|v\|=1,\ u\cdot v=w\cdot v=0)
$$

说明两个实际接点的切向内积绝对值依次为 $|s|,|r|$。故在此完美路径中，两个接点都为直角当且仅当 $r=s=0$；再由 $z=rs$ 得 $z=0$，即三个轴两两正交。恰有一个直角接点对应 $r,s$ 中恰有一个为零。投影正交条件则允许两个接点都非直角，例如

$$
a=\frac{i+j}{\sqrt2},\qquad b=j,\qquad c=\frac{j+k}{\sqrt2},\qquad
r=s=\frac1{\sqrt2},\quad z=d=\frac12.
$$

取四分之一转角即有 $G=1$，但两个接点的切向内积绝对值均为 $1/\sqrt2$。因此“投影正交”“一次／两次实际直角转向”须分别使用。这些路径结论针对固定单位球面模型；[诱导度量中的实际测地直角](appendix-a-induced-geodesic-orthogonal-clocks.md)另有自己的度量与路径前提。任意实轴也不自动属于[六规则坐标轴控制器](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)的字母表。

### 原生锐弧的接角与中点保真 {#ou-native-acute-joins-midpoint-fidelity}

`MODEL` 在圆度量的有符号单位四元数球 $S^3$ 上，每段用一枚原生门，沿门指定两端之间的唯一最短大圆弧走，带符号重叠须在 $(0,1)$ 内。令 $G_{ab}(q)=h_aq\bar h_b/4$，其中 $h_a=(1,\pm1,\pm1,\pm1)$，后三个符号按 $+,-$ 的字典序编号 $0,\ldots,7$。接角取接点 $B$ 处指向前、后端点 $A,C$ 的两条切向射线之间的角。[§38.18.3 的原生双侧门约定](https://github.com/the-omega-institute/trureturing-books/blob/922710c051722190bc2a6c31150f900aed569464/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

`ARGUED` 若两个相邻重叠同为 $c$，两条切向射线由 $A-cB$ 和 $C-cB$ 给出，平方范数均为 $1-c^2$，故接角余弦为 $(A\cdot C-c^2)/(1-c^2)$。从 $1$ 出发，可达顶点恰为 $24$ 个 Hurwitz 单位。由这八个带符号的坐标单位和十六个半整数单位可读出，两两内积只取 $\{-1,-1/2,0,1/2,1\}$，所以每段锐弧都有 $c=1/2$、角长 $\pi/3$。两段总长 $2\pi/3$，首尾到不了对跖，接角余弦 $(4A\cdot C-1)/3$ 只能取 $\{-1,-1/3,1/3,1\}$，接角距直角至少 $\arcsin(1/3)$。正文的射影接角实验还允许零重叠腿，因而包含同一正交基中的直角。[单位种子的闭包复算](#ou-native-identity-closure) · [正文的 Hurwitz 射线接角](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-clock-native-ray-corners)

<a id="ou-native-identity-closure"></a>

`CERT / NUM` 在整数尺度 $X=2q$ 上，令 $F_{ab}(X)=h_aX\bar h_b/4$。两种可达集均从 $U_0=V_0=\{(2,0,0,0)\}$ 开始。恰走 $d+1$ 步的全门可达集为 $U_{d+1}=\{F_{ab}(X):X\in U_d,\ 0\le a,b<8\}$，相邻重叠任意。恰走 $d+1$ 段锐弧的可达集为 $V_{d+1}=\{F_{ab}(X):X\in V_d,\ 0\le a,b<8,\ X\cdot F_{ab}(X)=2\}$。两种递推都按完整带符号坐标去重。

| 恰走门数 $d$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| 全门可达集 $U_d$ | 1 | 23 | 24 | 24 | 24 |
| 锐弧可达集 $V_d$ | 1 | 8 | 23 | 24 | 24 |

若改按至多 $d$ 步计数，把第零层到第 $d$ 层取并集。全门计数相同，锐弧计数依次为 $1,9,23,24,24$，其中第一步的累计计数含起点。$U_2=U_3$ 和 $V_3=V_4$ 分别给出两个闭包。它们都由八个带符号的坐标向量 $\pm2e_i$ 与十六个 $(\pm1,\pm1,\pm1,\pm1)$ 组成，$e_i$ 为标准坐标基。用所链接证书中的整数门函数执行上面的递推即可逐层核对。[全门闭包的整数门函数与 24 态检查](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388501163)

`CERT / NUM` 固定 $A=1$，在 $64^2$ 个有序门对中有 $576$ 对两段均为锐弧。余弦 $-1,-1/3,1/3,1$ 依次出现 $72,216,216,72$ 次。计数保留同一输出的门址重数。最靠近 $0$ 的两个余弦均出现，故角度间隙在直角两侧都达到。[两门锐弧的精确计数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388501163)

`MODEL` 余弦观察者只收到一个实数报告。已知真值要么是上述单位种子锐弧接角的余弦，要么是精确直角的余弦 $0$。报告等于真值加一个绝对值至多为 $\varepsilon$ 的未知误差，其中 $\varepsilon\ge0$。

`ARGUED` 对这两类的全部允许报告都能正确判别，当且仅当 $\varepsilon<1/6$。真值之间的最小跨类距离为 $1/3$，半径 $\varepsilon$ 的闭区间须严格分离。等号处，真值 $0$ 与 $1/3$ 都可报告 $1/6$。[余弦间隙与闭误差判据](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388501163)

`MODEL` 沿用上述门表，固定种子 $p=(-1,2,2,0)/3$、每段带符号重叠 $2/3$ 和共同恒正弧速 $v$。射影简单指同一路线内任意两个顶点既不相等也不互为负数。端点与钟时观察者只记录带符号首末态和各段历时，也就知道总行时。比较的两路须共用带符号终点。该种子的两门直角算例把接点重置为 $1$，并同步搬运门表来重放两段。[附录 G 的分母三直角与换标架](appendix-g-octant-gate-area.md#标架重置与父球面上的输运) · [两门与换标架复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380699134)

`CERT / NUM` 下表每个坐标元组是 $X_j=6q_j$。第一路依次用门 $(2,7),(2,2),(2,2),(6,0)$，第二路依次用门 $(2,7),(6,6),(4,2),(4,2)$。每路线内的五个射影顶点各异。[两条门词、顶点与整数复算证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

| 顶点编号 $j$ | 一次直角 | 两次直角 |
| --- | --- | --- |
| 0 | $(-2,4,4,0)$ | $(-2,4,4,0)$ |
| 1 | $(-4,0,4,-2)$ | $(-4,0,4,-2)$ |
| 2 | $(-4,-4,2,0)$ | $(-4,2,0,-4)$ |
| 3 | $(-4,-2,0,-4)$ | $(0,4,2,-4)$ |
| 4 | $(-2,0,4,-4)$ | $(-2,0,4,-4)$ |

`ARGUED` 表中相邻整数点积均为 $24$，所以每段历时都是 $\arccos(2/3)/v$。两路的带符号首末态相同，总行时同为 $4\arccos(2/3)/v$，端点与钟时报告完全相同。隔步整数点积各为 $(0,24,16)$ 和 $(16,16,24)$。代入切向投影公式，接角余弦各为 $(-4/5,2/5,0)$ 和 $(0,0,2/5)$。因此上述报告无法确定直角次数。球面等距变换保持逐项接角，因而无法把第一条有时标路线送到第二条。[四段见证的精确点积](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

`CERT / NUM` 从每个当前顶点作用全部 64 门，按带符号输出去重，保留相邻整数点积 $24$ 的边。逐路扩展时剔除已见顶点及其负值，对同一带符号终点记录各路径的直角数，即隔步点积等于 $16$ 的次数。在深度 $1,2,3,4$，路径数依次为 $8,56,384,2600$，带符号终点数为 $8,43,89,94$，同时容许恰一次和恰两次直角的终点数为 $0,0,0,42$。对这个种子、门表、重叠和射影简单性条件，在所有带符号终点中，四段是首次存在这类共终点对的深度。去掉射影简单性限制，三段已有 $512$ 条路径、$90$ 个带符号终点，其中 $8$ 个各有这两类路径。[两种复访条件的分层枚举证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

`MODEL` 中点观察者事先知道制备是表中两条固定路线之一。在第二段末 $t=2\arccos(2/3)/v$，以已知初态 $p$ 作参照，只报告平方保真度 $\kappa=|p\cdot q_2|^2$ 加一个绝对值至多为 $\varepsilon$ 的未知误差，其中 $\varepsilon\ge0$。

`ARGUED` 表中两条路线的 $p\cdot q_2$ 分别为 $0$ 和 $4/9$，故真保真度分别为 $0$ 和 $16/81$。报告区间 $[-\varepsilon,\varepsilon]$ 与 $[16/81-\varepsilon,16/81+\varepsilon]$ 不相交当且仅当 $\varepsilon<8/81$，这时用 $8/81$ 作分界即可。等号处两者均可报告 $8/81$。这项保证针对表中两种制备及其全部允许误差。[中点保真度的有理复算证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7388388831)

## 四分之一转角的完整调用实验 {#ou-tft-rotation-pauli-experiment}

现在固定 $\alpha=\beta=\gamma=\pi/2$。此时 $A_u=uu^{\mathsf T}$，所以

$$
B_h=d\,ac^{\mathsf T}-h\mu K,\qquad Kc=0,\qquad a^{\mathsf T}K=0.
$$

分别选第三轴为 $c$ 的保定向输入标架与第三轴为 $a$ 的保定向输出标架。$K$ 仅作用于两个横向平面；由 $\operatorname{adj}K=dca^{\mathsf T}$，其定向二维行列式为 $d$。$-K$ 的二维行列式也为 $d$。两个平面内的保定向奇异值分解因此把 $-K$ 化为 $\operatorname{diag}(k_1,k_2)$，其中

$$
k_1=\sqrt{\lambda_+},\qquad k_1k_2=d,\qquad |k_2|=\sqrt{\lambda_-}.
$$

当 $k_1>0$ 时取 $k_2=d/k_1$；当 $k_1=0$ 时两者均为零。施加这些与 $h$ 无关的已知前后标架校正，信道成为 Bloch 对角矩阵 $\operatorname{diag}(h\mu k_1,h\mu k_2,d)$。它是 Pauli 信道，字母 $I,X,Y,Z$ 的概率依次为

$$
\begin{aligned}
p_h(I)&=\frac{1+d+h\mu(k_1+k_2)}4,&
p_h(X)&=\frac{1-d+h\mu(k_1-k_2)}4,\\
p_h(Y)&=\frac{1-d-h\mu(k_1-k_2)}4,&
p_h(Z)&=\frac{1+d-h\mu(k_1+k_2)}4.
\end{aligned}
$$

这些概率来自原随机酉信道，故非负；亦可直接检验：$|k_2|\le k_1\le1$，$|d|\le1$，且

$$
(1\pm d)^2-(k_1\pm k_2)^2=(1-k_1^2)(1-k_2^2)\ge0,
\qquad |k_1\pm k_2|\le1\pm d.
$$

从一个 $p_h$ 字母出发，施加对应 Pauli 共轭并还原已知标架，即可在任意输入及辅助系统上模拟一次原调用。反向则把 Bell 态的一半送入校正后的信道，在校正后的输出与保留的一半上作 Bell 基测量：四种 Pauli 字母对应四个正交 Bell 态，因此精确抽取同一个字母。这里的“校正”包括输入前旋转及输出后旋转，二者均与 $h$ 无关。

依次用独立字母替换至多 $n$ 次新鲜调用，整个自适应协议就是 $p_h^{\otimes n}$ 的一个与假设无关的后处理；不足 $n$ 次时补入未使用字母。逐次 Bell 提取又实现反向模拟。因此允许任意辅助系统、已知中间操作与自适应策略时，最佳等先验有限风险恰为

$$
R_n^*=\frac12\sum_{w\in\{I,X,Y,Z\}^n}
\min\!\left\{\prod_{\ell=1}^n p_+(w_\ell),
\prod_{\ell=1}^n p_-(w_\ell)\right\},\qquad R_0^*=\frac12.
$$

共同模拟与环境提取采用 Mark M. Wilde、Mario Berta、Christoph Hirche、Eneet Kaur 的 *Amortized Channel Divergence for Asymptotic Quantum Channel Discrimination*（2020，[arXiv:1808.01498v2，§VII.2，式 (239)–(240) 与 Definition 36](https://arxiv.org/html/1808.01498v2#S7.SS2)）的环境参数化／可提取结构。这里环境是四字母 Pauli 记录；两向有限实验等价已由上面的共同模拟和 Bell 提取直接证明。原坐标轴情形的[奇偶比特模拟与提取](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)是其退化特例。

## 分组、有限风险界与全部边界 {#ou-tft-rotation-risk-boundaries}

把 $I,Z$ 归入标签 $+$，$X,Y$ 归入标签 $-$；每组内按前述顺序记符号 $t=+1,-1$。标签概率与条件符号均值为

$$
w_\pm=\frac{1\pm d}{2},\qquad
\mathbb E_h[t\mid J=\pm]=h\mu g_\pm,\qquad
g_\pm=\frac{k_1\pm k_2}{1\pm d}.
$$

只对 $w_\pm>0$ 的组定义 $g_\pm$，并在所有和中省略零权组。标签不依赖 $h$，且 $|g_\pm|\le1$。有限风险还满足显式界：令单次亲和度

$$
A(\mu)=\sum_{J:w_J>0} w_J\sqrt{1-\mu^2g_J^2}.
$$

独立抽样的亲和度为 $A(\mu)^n$。对两乘积律，逐项 $\min(P,Q)\le\sqrt{PQ}$，并对 $|P-Q|=|\sqrt P-\sqrt Q|(\sqrt P+\sqrt Q)$ 用 Cauchy–Schwarz，得

$$
\frac{1-\sqrt{1-A(\mu)^{2n}}}{2}
\le R_n^*\le\frac{A(\mu)^n}{2}\qquad(n\ge1).
$$

若 $|d|=1$，则 $|r|=|s|=1$，从而 $z=d$、$k_1=1,k_2=d$；仅一个标签组有正权，其 $g=1$。若 $K=0$，两乘积律相同；$\mu=0$ 时亦然，任意预算风险均为 $1/2$。若 $G=1$，有 $k_1=1,k_2=d$，每个正权组都满足 $g_J=1$，所以字母等价于均值 $h\mu$ 的一个符号加一个与假设无关的独立标签。删去或独立重抽标签给出与原奇偶比特实验的精确等价，包括 $\mu=1$ 时一次零风险及 $\mu=0$ 时完全无信号。

对于 $|d|<1$，以带符号偏置 $\theta=h\mu$ 为参数，在 $\theta=0$ 处的 Fisher 信息系数为

$$
\begin{aligned}
\mathcal I&=\sum_J w_Jg_J^2
=\frac12\left(\frac{(k_1+k_2)^2}{1+d}
+\frac{(k_1-k_2)^2}{1-d}\right)\\
&=\frac{\lambda_++\lambda_--2d^2}{1-d^2}
=1-\frac{(z-d)^2}{1-d^2}.
\end{aligned}
$$

在 $|d|=1$ 处按单组实验定义 $\mathcal I=1$。因此在整个四分之一转角模型中，$\mathcal I=1$ 当且仅当 $G=1$；$\mathcal I=0$ 当且仅当 $K=0$。一般情况下，一次调用的增益为 $G=k_1$，多次弱偏置实验的局部系数则为 $\mathcal I$，二者各由自己的精确实验决定。

## 单角偏转如何分开一次与两次直角转向 {#ou-tft-rotation-detuned-right-joins}

`MODEL / ARGUED` 在同一完整调用接口中，一次与两次实际直角转向可以有相同的一次增益，在四分之一转角处甚至有相同的完整统计实验；只改变一个已知角度，就能用两次调用严格分开它们的判别风险。下面给出精确通道、两次直角系统的全策略最优值，以及一次直角系统的可行严格改进。证明沿用本页的新鲜隐藏掩码与固定已知标定，所有控制标签仍隐藏。

取右手坐标轴 $i,j,k$，并令

$$
\begin{aligned}
a&=i,\quad b=j,\quad c=sj+uk,\quad
u=\sqrt{1-s^2},\quad e=sk-uj,\\
|s|&<1,\quad \beta=\gamma=\pi/2,\quad 0<\alpha<\pi,\quad 0\le\mu\le1.
\end{aligned}
$$

这里 $e\perp c$，且 $c\times e=a$。按 $c$、逆 $b$、$a$ 的顺序，标定输入 $e$ 的实际轨迹是

$$
e\ \longrightarrow\ \epsilon_3a
\ \longrightarrow\ \epsilon_2\epsilon_3k
\ \longrightarrow\ \epsilon_2\epsilon_3\cos\alpha\,k
-\epsilon_1\epsilon_2\epsilon_3\sin\alpha\,b.
$$

每段输入都垂直于该段旋转轴，所以三段都是单位球上的最短大圆弧，长度依次为 $\pi/2,\pi/2,\alpha$。两处入、出单位切向量的内积依次为 $-s\epsilon_2\epsilon_3$ 与 $0$；第一处用 $\epsilon_3c\times(\epsilon_3a)=-e$，第二处用逆 $b$ 的切向量 $-\epsilon_3a$ 即得。因此每个符号三元组在 $s\ne0$ 时恰有一次直角转向，在 $s=0$ 时恰有两次；输入 $-e$ 把所有端点与切向量取负，结论相同。这些直角数属于所示标定路径，后面的判别策略仍可更换探针。两系统的总球面长度同为 $\pi+\alpha$；[同一实际边界上的共同端点与等时构造](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-body-two-right-joins)另有逆 Gauss 度量与路径条件。

叉乘与偶部可直接算出

$$
K=J_aJ_bJ_c=be^{\mathsf T},\qquad
A_aA_bA_c=s\cos\alpha\,bc^{\mathsf T}.
$$

第一式可在正交基 $e,c,a$ 上核对：$Ke=b$、$Kc=Ka=0$；第二式用 $A_bA_c=sbc^{\mathsf T}$ 与 $A_ab=\cos\alpha\,b$。

局部记 $X,Z$ 为沿 $-e,c$ 的 Pauli 算子，$x=\Tr(X\rho)$、$z=\Tr(Z\rho)$ 为输入坐标，并置 $A=\mu\sin\alpha$、$B=s\cos\alpha$。输出只沿 $b$，故读取其正交本征态 $\lvert t_b\rangle$ 的符号 $t\in\{\pm1\}$ 已取得整个输出。精确的测量后制备通道为

$$
\begin{aligned}
E_{h,t}&=\frac{I+t(hAX+BZ)}2,\\
\mathcal E_h^{(s)}(\rho)
&=\sum_{t=\pm1}\Tr(E_{h,t}\rho)\lvert t_b\rangle\langle t_b\rvert,
\qquad \mathbb E_h t=hAx+Bz.
\end{aligned}
$$

因为 $A^2+B^2=\mu^2\sin^2\alpha+s^2\cos^2\alpha\le1$，这些效果算子均为正。该等式确定线性通道，故张量恒等通道后也适用于任意辅助系统。$\|K\|=1$，所以前述[一次完整调用最优值](#ou-tft-rotation-one-call)给出两系统相同的精确风险 $(1-A)/2$ 与几何增益 $\sin\alpha$。

**零共同项的精确实验。** 当 $B=0$，取一个独立符号 $L$，使 $\mathbb E_hL=hA$；测输入的 $X$ 得 $r$，输出 $t=rL$，再制备 $\lvert t_b\rangle$。其效果算子恰为 $(I+thAX)/2$，因此也在保留辅助系统时模拟原通道。反向用 $+X$ 探针即可读出 $L$。逐次替换新鲜调用，任意有限预算、辅助系统与自适应策略便都精确等价于独立 $L$ 抽样。在 $\alpha=\pi/2$ 处，所有 $s$ 都有 $B=0,A=\mu$，一次与两次直角系统的完整实验由此等价。

对 $s=0$ 的两次直角系统，上述等价在每个 $\alpha$ 都成立。两个符号中，$++$ 的两假设概率之差为 $A$，$--$ 为 $-A$，两个异号字符串的差都为零。因此总变差为 $A$，包括相等似然时的随机决定，所有允许策略的两次最优风险恰为

$$
R_{2,\mathrm{two\ right}}^*=\frac{1-A}{2}.
$$

**两次调用的严格分离。** 对 $s\ne0$，先送入 $+X$，得到 $r$；第二次送入纯态 $\rho_r=(I+(X+rBZ)/\sqrt{1+B^2})/2$，得到 $t$，并猜 $h=t$。由

$$
\mathbb E_h r=hA,\qquad
\mathbb E_h[t\mid r]=\frac{hA+rB^2}{\sqrt{1+B^2}},\qquad
\mathbb E_h t=hA\sqrt{1+B^2}
$$

可得该策略在两个假设下的错误率都为

$$
R_{2,\mathrm{feedback}}=\frac{1-A\sqrt{1+B^2}}2
<R_{2,\mathrm{two\ right}}^*
\qquad(A>0,\ B\ne0).
$$

这个值还在以下受限类中最优：每次重新制备单比特输入，不保留量子系统，两次之间只用第一次的经典符号反馈，允许经典随机化。为证明上界，设第一次坐标为 $x,z$，分支 $r$ 上第二次坐标为 $x_r,z_r$，各满足坐标平方和不超过一。联合概率差是

$$
P_+(r,t)-P_-(r,t)
=\frac A2\left[rx+t\bigl((1+rBz)x_r+rBxz_r\bigr)\right].
$$

令 $w_r=(1+rBz)x_r+rBxz_r$。对 $t$ 求绝对值和后，分支 $r$ 的总变差贡献为 $A\max(|x|,|w_r|)/2$。Cauchy–Schwarz 给出

$$
|w_r|\le\sqrt{(1+rBz)^2+B^2x^2}
\le\sqrt{1+B^2+2rBz}=:Q_r.
$$

同时 $Q_r^2-x^2\ge(B+rz)^2\ge0$。因此总变差不超过 $A(Q_++Q_-)/2\le A\sqrt{1+B^2}$，最后一步是平方根的凹性。前述策略取 $x=1,z=0$、$x_r=1/\sqrt{1+B^2}$、$z_r=rB/\sqrt{1+B^2}$ 达到此界。随机化是这些实验的混合，读取相互正交输出后的额外处理也不能增大总变差。

**并行纠缠输入与最优值的范围。** 受限类的最优值并非一般两次最优值。选择 Pauli 坐标的计算基，令 $\lvert\Phi^+\rangle=(\lvert00\rangle+\lvert11\rangle)/\sqrt2$，并让已知 Hadamard 算子 $H$ 交换 $X,Z$。把 $(I\otimes H)\lvert\Phi^+\rangle$ 的两个输入分别送入两次独立调用。单比特均值为零，且

$$
\langle X\otimes X\rangle=\langle Z\otimes Z\rangle=0,\qquad
\langle X\otimes Z\rangle=\langle Z\otimes X\rangle=1.
$$

由效果算子的张量积，两个输出符号满足

$$
P_h(t_1,t_2)=\frac{1+2hABt_1t_2}{4},\qquad
R_{2,\mathrm{entangled}}=\frac{1-2A|B|}{2},
$$

其中 $B\ne0$ 时猜测为 $h=\operatorname{sgn}(B)t_1t_2$，$B=0$ 时随机猜测；$2A|B|\le A^2+B^2\le1$ 保证概率合法。对 $A>0$，它恰在 $B^2>1/3$ 时严格优于上述受限类最优值。例如 $\mu=1,s=9/10,\alpha=\pi/4$ 时，纠缠策略风险为 $1/20$，受限类最优风险为 $(1-\sqrt{281}/20)/2>1/20$。这里比较的是一个明确的并行纠缠输入与已定义的反馈类；一次直角系统允许任意量子记忆的两次全局最优值仍未由这些计算确定。

最后，共同输入退相干 $\rho\mapsto(\rho+X\rho X)/2$ 保留 $X$、消去 $Z$，故能从一次直角通道模拟 $B=0$ 的两次直角通道，且保持任意调用预算。严格的两次风险差排除了在每个调用预算下都成立的反向模拟。已知输入、输出坐标旋转也不能消去该分离：两假设 Bloch 矩阵的中点与半差的 Frobenius 范数分别为 $|B|$ 与 $A$，在这些旋转下不变，策略可随坐标一同旋转。

在 $s=0$ 或 $\alpha=\pi/2$ 处，$B=0$，严格改进消失；$\mu=0$ 时两假设相同，所有风险均为 $1/2$。若把通道公式延至 $\alpha=0,\pi$，则 $A=0$，同样没有奇偶信号，而前述非退化最短大圆弧条件已不适用。令 $\Delta=\alpha-\pi/2$，固定 $s$，反馈策略相对两次直角最优值的精确改进及其局部展开是

$$
\frac A2\left(\sqrt{1+B^2}-1\right)
=\frac{\mu s^2}{4}\Delta^2+O(\mu\Delta^4).
$$

可选算术输入是[单素数相位制备](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)的 $\mu(T)=|c_p(T)|\sim\log p/(\sqrt p\log T)$，其临界线输入由冻结经典 RH 定理 [@thm-ou-ch03-imported-rh] 提供。固定满足 $s\ne0$、$\alpha\ne\pi/2$ 的参数时，上述改进因此渐近于 $[\sin\alpha(\sqrt{1+s^2\cos^2\alpha}-1)/2]\log p/(\sqrt p\log T)$。这些风险在已知标定偏置下计完整调用；[素数相位预算定理](appendix-g-tft-phase-information-cost.md#ou-tft-phase-budget-theorem)另计制备成本。

## 偏转通道的尖锐局部风险 {#ou-tft-rotation-detuned-local-risk}

`MODEL / ARGUED` 两次调用的优势是否在任意多次弱信号下保留？固定上述已知轴与角度，令 $B=s\cos\alpha$、$D=\sqrt{1-B^2}>0$，并使 $A=\mu\sin\alpha\to0$。记 $R_n^{\rm q}(A,B)$ 为至多 $n$ 次新鲜完整调用的最优等先验风险，允许任意量子记忆、自适应操作与并行输入纠缠。只要 $nA^2\to v\in[0,\infty)$，就有

$$
\boxed{R_n^{\rm q}(A,B)\longrightarrow
\Phi\!\left(-\sqrt{\frac{v}{1-B^2}}\right)}.
$$

这是固定 $|B|<1$ 下的书面推导。精确凸混合给出全策略下界；一个与 $h$ 无关的并行纠缠探针达到它。固定 $B$ 的条件也用于下面的极限与误差估计。

**精确模拟与全策略下界。** 对 $\ell=\pm1$，定义固定测量后制备通道 $\mathcal M_\ell$，其效果算子为

$$
F_{\ell,t}=\frac{I+t(BZ+\ell DX)}2,\qquad
p_h(\ell)=\frac{1+h\ell A/D}{2}.
$$

向量 $(\ell D,0,B)$ 长度为一，所以 $F_{\ell,t}$ 是正交投影；输出仍制备 $\lvert t_b\rangle$。$A^2+B^2\le1$ 保证 $p_h$ 是概率，且逐项平均给出 $\sum_\ell p_h(\ell)F_{\ell,t}=E_{h,t}$。因此

$$
\mathcal E_h^{(s)}=\sum_{\ell=\pm1}p_h(\ell)\mathcal M_\ell
$$

是包括任意辅助系统的精确线性通道恒等式。每次先抽取均值为 $hA/D$ 的新鲜符号，再应用对应的固定通道，即可模拟原调用。逐次替换使任意量子策略成为 $n$ 枚独立符号的、与 $h$ 无关的后处理；未用调用可补未读符号。因此符号实验的最优风险是所有这些策略的下界，其二项似然正态极限恰为所示 $\Phi(-\sqrt v/D)$。

这种把参数移入混合概率的机制见 Demkowicz-Dobrzański、Kołodyński 与 Guţă，*The elusive Heisenberg limit in quantum-enhanced metrology*（2012，[arXiv:1201.3940，图 3 与式 (6)–(7)](https://arxiv.org/abs/1201.3940)）的局部经典通道模拟，以及上文所引 [Wilde 等，VII.2，式 (239)–(240)](https://arxiv.org/html/1808.01498v2#S7.SS2) 的环境参数化。这里直接证明两假设通道的精确模拟；可达性由下面的探针另证。

**并行 Dicke 态达到下界。** 先设 $B\ne0$、$v>0$，于是 $n\to\infty$。在 $Z$ 的计算基中，令 $\lvert D_{n,k}\rangle$ 为所有恰含 $k$ 个 $1$ 的字符串的归一化等幅叠加。取

$$
\begin{aligned}
w_n&=\lfloor n^{1/4}\rfloor,\\
K_n&=\{k\in\{0,\ldots,n\}:|k-n/2|\le w_n\},\\
M_n&=|K_n|,\qquad
\lvert\psi_n\rangle=M_n^{-1/2}\sum_{k\in K_n}\lvert D_{n,k}\rangle,\\
J_Z&=\sum_{i=1}^n Z_i,\qquad J_X=\sum_{i=1}^n X_i.
\end{aligned}
$$

集合 $K_n$ 在 $k\mapsto n-k$ 下对称，故 $\langle J_Z\rangle=0$、$\operatorname{Var}J_Z\le4w_n^2=o(n)$。翻转一个比特并计数给出

$$
\begin{aligned}
J_X\lvert D_{n,k}\rangle
&=\sqrt{(n-k)(k+1)}\lvert D_{n,k+1}\rangle\\
&\quad+\sqrt{k(n-k+1)}\lvert D_{n,k-1}\rangle,\\
\langle J_X\rangle
&=\frac2{M_n}\sum_{\substack{k,k+1\in K_n}}
\sqrt{(n-k)(k+1)}=n(1-o(1)).
\end{aligned}
$$

边界项的系数为零时省略对应态。最后一步用 $M_n\to\infty$ 与 $w_n/n\to0$；又因 $\|J_X\|\le n$，有 $\operatorname{Var}J_X\le n^2-\langle J_X\rangle^2=o(n^2)$。

把这 $n$ 个输入分别送入独立调用。记 $r_n=\sqrt{B^2+A^2}$。每个效果算子等价于先沿 $(BZ+hAX)/r_n$ 作投影测量，得到符号 $q_i$，再独立地以概率 $(1+r_n)/2$ 保留该符号、否则翻转，输出 $t_i$。这是效果算子的数学分解。令 $Q_h=\sum_iq_i$；其分布是算子 $(BJ_Z+hAJ_X)/r_n$ 的谱测量分布，因而

$$
\begin{aligned}
\mathbb E_h(r_nQ_h)&=hA\langle J_X\rangle,\\
\sqrt{\operatorname{Var}_h(r_nQ_h)}
&\le |B|\sqrt{\operatorname{Var}J_Z}
+A\sqrt{\operatorname{Var}J_X}=o(\sqrt n).
\end{aligned}
$$

这里用 $A=O(n^{-1/2})$，得 $r_nQ_h/\sqrt n\to h\sqrt v$（依概率）。给定整个投影符号串，后续翻转独立，且对每个固定实数 $u$ 一致地有

$$
\begin{aligned}
\mathbb E_h\!\left[
e^{iu(t_i-r_nq_i)/\sqrt n}\mid(q_j)_j\right]
&=1-\frac{u^2(1-r_n^2)}{2n}+O_u(n^{-3/2}),\\
\mathbb E_h\!\left[
e^{iu\sum_i(t_i-r_nq_i)/\sqrt n}\mid(q_j)_j\right]
&\longrightarrow e^{-u^2D^2/2}.
\end{aligned}
$$

一致余项来自中心化符号的绝对值不超过二。将条件特征函数与 $e^{iu r_nQ_h/\sqrt n}$ 相乘后取平均，便得 $\sum_i t_i/\sqrt n\Rightarrow N(h\sqrt v,D^2)$。以零为阈值猜测 $h$，两侧错误率都趋于 $\Phi(-\sqrt v/D)$，平局概率趋零。

在 $B=0$ 处直接使用前节的精确符号等价与 $+X$ 探针，得到方差一的同一极限。$A=0$ 时两假设完全相同，包括 $A=B=0$；当 $nA^2\to0$ 时，符号下界与随机猜测夹出风险 $1/2$。若 $nA^2\to\infty$，先用满足 $mA^2\to c$ 的子预算，再令 $c\to\infty$，风险由单调性趋零。对固定 $0<\delta<1/2$，以正态分位数 $z_\delta=\Phi^{-1}(1-\delta)$ 夹逼整数预算，得到

$$
n_\delta^{\rm q}(A,B)\sim
\frac{z_\delta^2(1-B^2)}{A^2}.
$$

**新鲜单比特经典反馈的系数。** 若每次独立制备不与辅助系统纠缠的单比特、只保留经典记录，允许反馈、随机化与提前停止，则在同一 $nA^2\to v$ 下，其最优风险趋于 $\Phi(-\sqrt v)$。这说明前节的两次经典反馈优势不改变此类的弱偏置渐近系数。

为同时处理相位预算，允许各次选择带符号且一致趋零的系数 $A_i$，并有确定的有限调用上限、逐路径 $\sum_iA_i^2\le V\to v$。给定过去，输入坐标满足 $x_i^2+z_i^2\le1$，输出均值为 $m_i+ha_i$，其中 $m_i=Bz_i$、$a_i=A_ix_i$。取条件输出概率为 $(1+m_it_i)/2$ 的共同参考律 $Q$，定义

$$
\begin{aligned}
\xi_i&=\frac{a_it_i}{1+m_it_i},\\
\mathbb E_Q(\xi_i\mid\mathrm{past})&=0,\\
v_i&:=\mathbb E_Q(\xi_i^2\mid\mathrm{past})
=\frac{a_i^2}{1-m_i^2}\le A_i^2.
\end{aligned}
$$

不等式用 $x_i^2\le1-z_i^2\le1-B^2z_i^2$。设确定上界 $q\ge\max_i|A_i|$ 趋零，$q>0$；则 $|\xi_i|\le\kappa:=q/(1-|B|)\to0$。$q=0$ 的实验无信号。原实验相对 $Q$ 的逐步密度恰为 $1+h\xi_i$，最终都严格为正，故原来的逐路径约束也在 $Q$ 下成立。

停止后只在比较实验中补加参考均值为零的人工符号，每次令其平方偏置为 $\min(q^2,V-\sum_jv_j)$，直至 $\sum_iv_i=V$，再补公平符号到确定长度。最多增加 $\lceil V/q^2\rceil$ 枚有偏符号。删除这些符号恢复原实验，所以补全只会降低最优风险。补全实验相对 $Q$ 的密度为 $D_h=\prod_i(1+h\xi_i)$，条件 Taylor 展开给出

$$
\mathbb E_Q(e^{iu\xi_i}\mid\mathrm{past})
=1-\frac{u^2v_i}{2}+O_u(\kappa v_i).
$$

对 $\exp(iu\sum_{i\le k}\xi_i+u^2\sum_{i\le k}v_i/2)$ 逐步条件化并相减求和，总误差至多 $C_u e^{u^2V/2}\kappa V\to0$，故 $\sum_i\xi_i\Rightarrow N(0,v)$。同时平方项的鞅差满足

$$
\begin{aligned}
\mathbb E_Q\left|\sum_i(\xi_i^2-v_i)\right|^2
&\le\sum_i\mathbb E_Q\xi_i^4\le\kappa^2V\to0,\\
\log D_h=\sum_i\log(1+h\xi_i)
&=h\sum_i\xi_i-\tfrac12\sum_i\xi_i^2
+O\!\left(\kappa\sum_i\xi_i^2\right).
\end{aligned}
$$

因此 $\min(D_+,D_-)\Rightarrow e^{-v/2-|N(0,v)|}$。又有 $0\le\min(D_+,D_-)\le\sqrt{D_+D_-}=\prod_i\sqrt{1-\xi_i^2}\le1$，可以取期望；补全风险趋于 $\tfrac12e^{-v/2}\mathbb E e^{-|N(0,v)|}=\Phi(-\sqrt v)$。所有余项只依赖 $q,V,B$，故此下界对变化的反馈策略也一致。恒取 $+X$、重复偏置为 $hA$ 的独立符号达到固定调用预算的下界。

这些结论固定几何并计完整普通调用。纠缠输入的制备成本须另计；[偏转相位预算节](appendix-g-tft-phase-information-cost.md#ou-tft-phase-budget-detuned)把同一局部系数接到既定的算术制备成本上。

## 固定一次增益时的完整信息次序 {#ou-tft-rotation-fixed-gain-order}

`MODEL / ARGUED` 在上述四分之一转角、已知轴与新鲜隐藏掩码模型中，一次最优对比度相同的两个几何仍可携带不同的完整统计信息。固定输入偏置 $\mu$，记

$$
G=k_1,\qquad k=|k_2|,\qquad 0\le k\le G\le1.
$$

这里 $G$ 是一次几何增益，实际一次最优对比度为 $\mu G$。当 $d<0$ 时，$k_2=-k$；交换前述两组标签，就把权重与增益同时化为 $d=Gk$ 时的形式，组内符号 $t$ 不变。因此完整实验只需用 $(G,k)$ 比较。对 $G<1$，写成

$$
w_\pm=\frac{1\pm Gk}{2},\qquad
m_\pm=\frac{G\pm k}{1\pm Gk},\qquad
P_{h,G,k}(J,t)=\frac{w_J}{2}(1+h\mu m_Jt).
$$

分母为正，且 $0\le m_-\le m_+\le1$；$m_-$ 与 $m_+$ 的上界分别来自 $(1-G)(1+k)\ge0$ 与 $(1-G)(1-k)\ge0$。直接相乘得到 $w_+m_+=(G+k)/2$、$w_-m_-=(G-k)/2$，故 $\mathbb E m_J=G$。一次总变差为 $\mu\mathbb E m_J=\mu G$，而完整记录还保留每次符号的可靠度标签。

**同一 $G$ 下，较大的 $k$ 支配较小的 $k$。** 固定 $0<G<1$ 及 $k'>k$，用撇号表示 $k'$ 的权重与增益。由于

$$
\frac{\partial m_+}{\partial k}=\frac{1-G^2}{(1+Gk)^2}>0,\qquad
\frac{\partial m_-}{\partial k}=-\frac{1-G^2}{(1-Gk)^2}<0,
$$

新区间 $[m'_-,m'_+]$ 严格包含旧区间。先从旧标签构造一个辅助耦合：

$$
Q(+\mid J):=\Pr(J'=+\mid J)
=\frac{m_J-m'_-}{m'_+-m'_-},\qquad Q(-\mid J)=1-Q(+\mid J).
$$

这些概率在 $[0,1]$ 内，并满足 $\mathbb E[m'_{J'}\mid J]=m_J$。其 $J'$ 边缘的增益均值为 $G$；两个不同端点上的概率由总质量一与均值唯一确定，因而该边缘恰为 $w'_{J'}$。所有权重均为正，故 Bayes 反向核

$$
H(J\mid J')=\frac{w_JQ(J'\mid J)}{w'_{J'}}
$$

是有效随机核。对较强实验的记录 $(J',t)$，用 $H$ 重抽标签并保留符号，就有

$$
\begin{aligned}
\sum_{J'}H(J\mid J')\frac{w'_{J'}}2(1+h\mu m'_{J'}t)
&=\frac{w_J}{2}\sum_{J'}Q(J'\mid J)(1+h\mu m'_{J'}t)\\
&=\frac{w_J}{2}(1+h\mu m_Jt).
\end{aligned}
$$

此核同时独立于 $h$ 与 $\mu$。当 $k'=k$ 时用恒等核；$k=0$ 时保留增益相同的两个形式标签，以上构造仍成立。这给出 Blackwell 支配的直接证明：较强实验经与假设无关的随机后处理得到较弱实验。该比较概念见 David Blackwell，*Equivalent Comparisons of Experiments*，*The Annals of Mathematical Statistics* **24** (1953), 265–272，[DOI:10.1214/aoms/1177729032](https://doi.org/10.1214/aoms/1177729032)。这里的核已显式给出；本节进一步确定它在 TFT 轴几何中的可实现范围与风险端点。

对任何共同先验、决策问题及有限调用预算，较强实验都可模拟较弱实验的决策，因此最优风险不增，特别是每个 $n$ 都有 $R_n^*(G,k')\le R_n^*(G,k)$。这一结论包括前述自适应量子调用：逐次 Bell 提取较强字母、施加该核，再以旧字母及旧几何的已知标架模拟一次旧信道，即可替换旧协议的每次调用，保留其辅助系统与中间操作。故 $k=0$ 是固定 $G$ 时的最弱实验，$k=G$ 是最强实验。

**两次调用已严格区分内部几何。** 条件于两次标签，令 $u_1,u_2$ 为对应的非负增益。相对于两独立均匀符号的基准分布，两假设密度之差为

$$
(1+\mu u_1t_1)(1+\mu u_2t_2)
-(1-\mu u_1t_1)(1-\mu u_2t_2)
=2\mu(u_1t_1+u_2t_2).
$$

四个符号组合上 $|u_1t_1+u_2t_2|$ 的平均为 $\max(u_1,u_2)$，所以总变差恰为 $\mu\mathbb E\max(m_{J_1},m_{J_2})$。由 $\max(x,y)=(x+y+|x-y|)/2$，

$$
\begin{aligned}
\mathbb E\max(m_{J_1},m_{J_2})
&=G+w_+w_-(m_+-m_-)\\
&=G+\frac{k(1-G^2)}2,\\
R_2^*(G,k)&=\frac{1-\mu[G+k(1-G^2)/2]}2.
\end{aligned}
$$

在 $0<G<1$、$\mu>0$ 时，$k'>k$ 使等先验两次风险严格降低；故反向模拟不可能存在，否则两次乘积实验的风险也不能降低。最强与最弱实验的精确两次误差差为

$$
R_2^*(G,0)-R_2^*(G,G)=\frac{\mu G(1-G^2)}4.
$$

这个差也解释了为何一次最优的直接读数未必适合重复使用。取横向的最大右奇异向量 $v\perp c$ 与对应分析轴 $m\perp a$，四分之一转角的偶部 $d\,ac^{\mathsf T}$ 对该读数贡献为零。按已知方向重标符号后，直接读数恰为均值 $h\mu G$ 的二元符号。重复此读数得到 $k=0$ 的实验：其两个同增益标签可以独立补入或删去。因此当 $0<G<1$、$k>0$、$\mu>0$ 时，完整 Bell 提取与直接读数的一次最优对比度相同，却有严格更小的两次风险。

**全部参数对及端点均由单位轴实现。** 取正交单位向量 $b,e$，令

$$
a=Gb+\sqrt{1-G^2}\,e,\qquad
c=kb+\sqrt{1-k^2}\,e.
$$

则 $r=G$、$s=k$、$z=Gk+\sqrt{(1-G^2)(1-k^2)}$，从而 $d=Gk$，且

$$
L=1+d^2-(z-d)^2=G^2+k^2.
$$

前述奇异值二次方程的两根因此正是 $G^2,k^2$，按 $G\ge k$ 排序即得到所需参数。这证明三角区域 $0\le k\le G\le1$ 是精确可实现域。在 $k=G<1$ 处，较强标签的权重与增益为 $(1+G^2)/2$、$2G/(1+G^2)$，另一标签的权重与增益为 $(1-G^2)/2$、$0$；在 $k=0$ 处两增益都为 $G$。

当 $G<1$ 时，同一参数化还给出零偏置处 Fisher 系数的锐界：

$$
\begin{aligned}
\mathcal I(G,k)&=G^2+\frac{k^2(1-G^2)^2}{1-G^2k^2},\\
\frac{\partial\mathcal I}{\partial(k^2)}
&=\frac{(1-G^2)^2}{(1-G^2k^2)^2}>0\quad(0<G<1),\\
G^2&\le\mathcal I(G,k)\le\frac{2G^2}{1+G^2}.
\end{aligned}
$$

在内部 $G$ 处，等号分别且仅在 $k=0$ 与 $k=G$ 达到。这里 $\mathcal I$ 始终指带符号偏置 $\theta=h\mu$ 在 $\theta=0$ 处的系数。应用下一节的局部极限，对固定 $0<G\le1$、$\delta\in(0,1/2)$，记 $q_\delta=\Phi^{-1}(1-\delta)$，两端的最小调用预算分别满足

$$
n_\delta(\mu;G,0)\sim\frac{q_\delta^2}{\mu^2G^2},\qquad
n_\delta(\mu;G,G)\sim\frac{q_\delta^2(1+G^2)}{2\mu^2G^2}
\quad(\mu\downarrow0).
$$

边界须按实际实验读取：$G=0$ 强制 $k=0$，实验对 $h$ 无信息，$\mathcal I=0$；$G=1$ 时每个正权标签的增益均为一，所有 $k$ 的实验均与原奇偶符号精确等价，$\mathcal I=1$，包括 $k=1$ 的零权标签；$\mu=0$ 时所有几何对 $h$ 均无信息。两次风险公式在这些边界仍成立。支配对每个有限预算成立，严格两次改进采用共同等先验，预算前因子则属于固定轴的弱偏置极限。

## 不同几何之间的完整实验次序 {#ou-tft-rotation-complete-experiment-order}

`MODEL / ARGUED` 当 $G$ 与 $k$ 同时变化时，一次最优对比度不足以比较完整调用。对任意两个已知四分之一转角几何，精确模拟由最大可靠度与一个截断期望共同决定。仍使用上述隐藏共同奇偶制备、独立新鲜完整调用及同一已知偏置大小 $0<\mu\le1$，记待比较的源几何与目标几何为 $S,W$。

把标签 $J$ 的增益记为随机可靠度 $R=m_J$。当 $G<1$ 且 $k>0$ 时，其两点分布为

$$
\begin{aligned}
\ell&=\frac{G-k}{1-Gk},&
u&=\frac{G+k}{1+Gk},\\
\Pr(R=u)&=w=\frac{1+Gk}{2},&
\Pr(R=\ell)&=1-w.
\end{aligned}
$$

当 $k=0$ 时两增益合并为常数 $R=G$；$G=1$ 时直接取 $R=1$；$G=0$ 强制 $k=0$，故 $R=0$。以下 $\ell_i,u_i$ 始终指 $R_i$ 实际正质量支撑的最小值与最大值，常数情形二者均为 $G_i$。所有情形都有 $\mathbb E R_i=G_i$。

等先验下，完整记录的后验均值为 $\mathbb E[h\mid J,t]=\mu tR$。令 $y=tR$，并令 $q$ 为先抽取 $R$、再独立抽取均匀符号 $t$ 所得的对称基准分布，则

$$
q_h(y)=q(y)(1+h\mu y),\qquad h\in\{\pm1\}.
$$

给定 $y$ 后，原记录 $(J,t)$ 的条件分布不依赖 $h$，因为对应各项都乘以同一个因子 $1+h\mu y$。因此合并记录以及按基准条件分布恢复记录都是精确模拟；这也涵盖 $R=0$ 时符号的合并与恢复。某状态下零概率的输出不影响该核。

定义正部 $(a)_+=\max(a,0)$ 与止损函数

$$
C_i(x)=\mathbb E(R_i-x)_+,\qquad x\ge0.
$$

两点情形有 $C_i(x)=(1-w_i)(\ell_i-x)_++w_i(u_i-x)_+$，常数情形则为 $(G_i-x)_+$。写 $S\succeq W$ 表示源实验能经不依赖 $h$ 的随机核精确模拟目标实验，即前节所用的 Blackwell 支配（[Blackwell，1953，DOI:10.1214/aoms/1177729032](https://doi.org/10.1214/aoms/1177729032)）。其充要条件是

$$
\boxed{\quad u_S\ge u_W,\qquad
C_S(\ell_S)\ge C_W(\ell_S).\quad}
$$

等价地，全部 $x\ge0$ 都满足 $C_S(x)\ge C_W(x)$。这些是直接用两组 $(G,k)$ 计算的有限条件；充分性由下面的有限随机核证明。

**必要性与有限化。** 若有从 $q_{S,h}$ 到 $q_{W,h}$ 的随机核，在两状态取平均得到基准联合律 $(X,Y)$，再用两状态之差及 $\mu>0$ 得 $\mathbb E[X\mid Y]=Y$。对凸函数 $(|z|-x)_+$ 作条件 Jensen，便有 $C_S(x)\ge C_W(x)$。在 $x=u_S$ 处，这迫使 $u_W\le u_S$；在 $x=\ell_S$ 处得到第二个有限条件。

反过来，两个有限条件已蕴含均值比较，无需另加 $G_S\ge G_W$：

$$
G_W\le\ell_S+C_W(\ell_S)
\le\ell_S+C_S(\ell_S)=G_S.
$$

令 $D=C_S-C_W$。在 $C_S$ 的每个仿射区间 $[0,\ell_S]$、$[\ell_S,u_S]$ 上，$D$ 都是凹函数。端点值满足 $D(0)=G_S-G_W\ge0$、$D(\ell_S)\ge0$、$D(u_S)=0$，故两区间内也非负；超过 $u_S$ 后两函数均为零。重合或零长度区间直接省略。这样便得到全部止损不等式。

**显式构造模拟核。** 先处理源可靠度为常数 $a>0$ 的情形。由 $u_W\le a$，对每个目标值 $Y=y$ 令

$$
\Pr(X=a\mid Y=y)=\frac{1+y/a}{2},\qquad
\Pr(X=-a\mid Y=y)=\frac{1-y/a}{2}.
$$

目标基准律的对称性给出 $X$ 的两个边缘概率均为 $1/2$，且 $\mathbb E[X\mid Y]=Y$。若 $a=0$，条件迫使目标也恒为零，用平凡核即可。

现在设 $\ell_S<u_S$，简记 $\ell=\ell_S$、$u=u_S$，并令 $w_S=\Pr(R_S=u)$。在源网格 $\{-u,-\ell,\ell,u\}$ 中合并重复的零点。给定 $y\in[-u,u]$，在夹住它的相邻网格点 $a<b$ 之间线性插值：以概率 $(b-y)/(b-a)$ 取 $X=a$，以概率 $(y-a)/(b-a)$ 取 $X=b$；网格点本身取 $X=y$。该条件律 $Q_0(X\mid y)$ 的均值为 $y$，外侧两点的条件总质量为 $(|y|-\ell)_+/(u-\ell)$，所以其边缘外侧质量为

$$
M=\frac{C_W(\ell)}{u-\ell}
\le\frac{C_S(\ell)}{u-\ell}=w_S.
$$

另取仅在 $-u,u$ 之间插值的条件律 $Q_1$，其中 $\Pr_{Q_1}(X=\pm u\mid y)=(1\pm y/u)/2$。它也有均值 $y$，外侧质量为一。若 $M<1$，用权重

$$
\lambda=\frac{w_S-M}{1-M}\in[0,1],\qquad
Q=(1-\lambda)Q_0+\lambda Q_1
$$

混合这两个条件律；若 $M=1$，则不等式已迫使 $w_S=1$，无需混合。由反射对称性，所得 $X$ 边缘在两个外点各有质量 $w_S/2$；内点各有 $(1-w_S)/2$，当 $\ell=0$ 时合并为一个零点。因此边缘恰为 $q_S$，而条件均值仍为 $Y$。

记这一有限联合律为 $\pi(x,y)=q_W(y)Q(x\mid y)$，常数情形也使用其上述条件律。在每个 $q_S(x)>0$ 的源输出上取反向核 $H(y\mid x)=\pi(x,y)/q_S(x)$，则

$$
\begin{aligned}
\sum_x q_{S,h}(x)H(y\mid x)
&=\sum_x(1+h\mu x)\pi(x,y)\\
&=q_W(y)\bigl(1+h\mu\mathbb E[X\mid Y=y]\bigr)\\
&=q_W(y)(1+h\mu y)=q_{W,h}(y).
\end{aligned}
$$

这证明充分性，并给出同时独立于 $h$ 与 $\mu$ 的核；再恢复原标签即可得到完整字母模拟。

**观察者可实施的判别代价。** 等先验下，允许输出 $+,-$ 或弃权：误判代价一，正确代价零，弃权代价取 $c_x=(1-\mu x)/2$，其中 $0\le x\le1$。记录给定后，最优强制分类风险为 $(1-\mu R)/2$。与弃权比较并取平均，最优风险恰为

$$
L_i(x)=c_x-\frac\mu2 C_i(x).
$$

故比较这族实际决策的风险就足以判定完整实验次序。若上支撑条件失败，取 $x=u_S$，目标有 $C_W(u_S)>0=C_S(u_S)$；若第二个条件失败，取 $x=\ell_S$。两种情形都给出目标严格更优的决策，排除源对目标的模拟。在 $x=0$ 处恢复强制分类风险 $(1-\mu G_i)/2$，它只检查均值。

例如，取前节共面单位轴构造实现的两组参数

$$
\begin{aligned}
(G_S,k_S)&=(4/5,1/5),&
(\ell_S,u_S,w_S)&=(5/7,25/29,29/50),\\
(G_W,k_W)&=(7/10,2/5),&
(\ell_W,u_W,w_W)&=(5/12,55/64,16/25).
\end{aligned}
$$

源 $S$ 的 $G$ 与 $u$ 都更大，强制分类风险比 $W$ 小 $\mu/20$；但

$$
C_S(5/7)=\frac3{35}=\frac{12}{140}
<\frac{13}{140}=C_W(5/7).
$$

在弃权代价 $c=(1-5\mu/7)/2$ 下，$W$ 的风险反而小 $\mu/280$。因此这两个可实现几何不可比，也直接否定“较大的 $G$ 与较大的 $u$ 足以保证支配”这一判据。

在 $\mu>0$ 时，双向模拟当且仅当可靠度分布相同：双向止损不等式给出同一个 $C$，而右导数 $C'_+(x)=-\Pr(R>x)$ 连同总质量一恢复整个分布；相同分布则可合并并恢复各自标签。故这是可靠度分布上的偏序。在 $0<G<1$ 内，分布相同也等价于 $(G,k)$ 相同：均值固定 $G$，前节固定 $G$ 的严格比较再固定 $k$。$G=0$ 是无信息的最小实验，只能支配同一无信息类；$G=1$ 的所有 $k$ 同属最大的原奇偶符号实验。$\mu=0$ 时所有几何均等价，负偏置则先按已知符号重标。

由前述 Bell 提取与信道模拟，逐次使用该核可在任何共同有限预算下模拟目标的一切普通自适应调用，保留已知控制与辅助系统。因此支配对任意共同先验及决策损失都成立。某个指定乘积实验在一次实验不可比时的次序，是另一个比较问题；未知轴、额外隐藏记录访问及不同制备偏置也不在这里的实验合同内。下一节改为固定几何并令共同偏置趋于零。

## 弱奇偶偏置的局部极限与精确预算常数 {#ou-tft-rotation-local-risk}

固定轴，设 $\mathcal I>0$，并令 $\mu\downarrow0$。若整数预算满足 $n\mu^2\mathcal I\to s^2<\infty$，其中 $s\ge0$，则

$$
R_n^*\longrightarrow\Phi(-s),
$$

其中 $\Phi$ 为标准正态分布函数。证明如下。对一个观测 $(J,t)$，对数似然比增量为

$$
\ell_\mu(J,t)=\log\frac{1+\mu t g_J}{1-\mu t g_J}
=2\mu t g_J+O(\mu^3).
$$

有限字母表及 $|g_J|\le1$ 保证余项一致；当 $\mu$ 充分小时分母均为正。在 $h=+$ 下，$\mathbb E(tg_J)=\mu\mathcal I$，$\mathbb E[(tg_J)^2]=\mathcal I$。利用对数展开的奇次项与 $t$ 的条件均值，得到

$$
\mathbb E_+\ell_\mu=2\mu^2\mathcal I+O(\mu^4),\qquad
\operatorname{Var}_+(\ell_\mu)=4\mu^2\mathcal I+O(\mu^4).
$$

若 $s>0$，则 $n\to\infty$，$n\mu^4\to0$。每项中心化增量为 $O(\mu)$，总方差趋于 $4s^2>0$，满足 Lindeberg 条件。因此总对数似然比在 $h=+$ 下趋于 $N(2s^2,4s^2)$；在 $h=-$ 下由 $t\mapsto-t$ 对称得到镜像分布。最优检验以零为阈值，平局随机化。极限在零处无原子，故平局概率趋于零，风险趋于 $\Phi(-s)$。

若 $s=0$，单次亲和度为 $A(\mu)=1-\mu^2\mathcal I/2+O(\mu^4)$，所以 $A(\mu)^{2n}\to1$。前述有限风险下界与 $R_n^*\le1/2$ 给出极限 $1/2$；这也覆盖固定有限 $n$。零预算始终取 $R_0^*=1/2$。

对固定 $\delta\in(0,1/2)$，令 $n_\delta(\mu)$ 是风险至多 $\delta$ 的最小非负整数预算。$\mu>0$ 时 $A(\mu)<1$，故这样的有限预算存在。记 $q_\delta=\Phi^{-1}(1-\delta)>0$；在任意 $c_-<q_\delta^2<c_+$ 且 $c_->0$ 处，预算 $\lfloor c_\pm/(\mu^2\mathcal I)\rfloor$ 的风险分别趋于严格大于和严格小于 $\delta$ 的数。风险随预算不增，夹逼并令 $c_\pm\to q_\delta^2$，得到

$$
n_\delta(\mu)\sim
\frac{[\Phi^{-1}(1-\delta)]^2}{\mu^2\mathcal I}.
$$

该极限固定轴并令偏置趋零；有限 $n$、有限 $\mu$ 的精确答案仍是四字母乘积律，不以正态近似替代。

## 标定选择与稳健有向读数 {#ou-tft-rotation-calibration-readout}

一个明确输入选择是[单素数相位制备](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)的 $\mu=|c_p(T)|$，固定素数时其已有标定给出 $\mu\sim\log p/(\sqrt p\log T)$。在固定四分之一转轴且 $\mathcal I>0$ 时，代入上式得

$$
n_\delta(T)\sim
\frac{[\Phi^{-1}(1-\delta)]^2p}{\mathcal I(\log p)^2}\log^2T.
$$

[增长素数集的标定](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)与[截断分数制备](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration)也可提供各自的 $\mu$。这些是选择输入偏置的方式；RH 的零点相位标定与隐藏相关奇偶制备各按原前提使用。几何恒等式只用了所列旋转及轴内积，不从标定或相关性推出。

对于固定的探针和有向分析轴，设 $\eta$ 是测量均值的绝对误差上界。两清洁均值相距 $2\mu|q\,m\cdot Kv|$，所以两误差区间严格分离的充要条件是 $\eta<\mu|q\,m\cdot Kv|$。最优标定把右侧提高到 $\mu G$；这是均值读数的误差余量，有限样本抽样风险仍由对应实验给出。若误差来自球面方向不确定性或坐标盒误差，应采用[球冠与坐标盒分离](appendix-g-spherical-cap-box-distance.md)的误差模型计算有效余量。读数方向、轴角标定、隐藏资源和完整调用接口共同确定可用信息。

## 稳健素数相位权重与逐记录敏感度 {#ou-tft-rotation-robust-prime-phase}

`MODEL / ARGUED` 上面的截断标定使用了一个特定的余弦分数。现在允许每个素数都有未知但固定的相位框架，并分别确定固定偏移的极小极大权重与逐记录相位误差的尺度。以下对数均为自然对数，且 $T$ 足够大。置

$$
Y=\left\lfloor\frac{\sqrt T}{\log T}\right\rfloor,
\qquad w_p=\frac{\log p}{\sqrt p},
\qquad a_T=\frac{T}{2\pi N(T)},
\qquad \sum_{p\le Y}(c_p^2+s_p^2)=2.
$$

系数为实数，先于偏移选定。$N(T)$ 按解析重数计入 $0<\gamma\le T$ 的正零点纵坐标，$\mathbb E_T$ 为其等权平均。固定已知半径 $0\le\eta<\pi/2$；下文渐近保证均固定 $\eta$。令偏移 $\delta_p$ 在每条新记录中保持固定、在两个假设之间共用，并满足 $|\delta_p|\le\eta$。对零点纵坐标 $\gamma$，定义

$$
X=\sum_{p\le Y}\bigl[c_p\cos(\gamma\log p+\delta_p)+s_p\sin(\gamma\log p+\delta_p)\bigr].
$$

写成 $A_p=(c_p-i s_p)e^{i\delta_p}$ 与 $Z=\sum_{p\le Y}A_p e^{i\gamma\log p}$，则 $X=\Re Z$，且 $|A_p|^2=c_p^2+s_p^2$。冻结的经典 RH 定理 [@thm-ou-ch03-imported-rh] 提供临界线相位。[此前截断分数证明](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration)从 [C.1 尖截断陆道和](appendix-c.md#尖截断的陆道和)导出既约有理数估计：对既约正整数比 $x=A/B>1$、$x\le T$，有

$$
\mathbb E_Te^{i\gamma\log x}
=-a_T\frac{\Lambda(x)}{\sqrt x}
+O\!\left(\frac{\sqrt{AB}\,\log^2(3T)}{N(T)}\right),
$$

这里 $\Lambda(x)$ 除整数素数幂外均为零；当 $x=1$ 时平均精确等于 $1$，当 $x<1$ 时取共轭。由于

$$
\sum_{p\le Y}|A_p|\sqrt p
\le\sqrt{2\sum_{p\le Y}p}=O(Y),
$$

第一矩在系数和偏移上是一致的：

$$
\begin{aligned}
\mathbb E_TX
&=-a_T\sum_{p\le Y}w_p(c_p\cos\delta_p+s_p\sin\delta_p)
+O\!\left(\frac{Y\log^2T}{N(T)}\right)\\
&=-a_T\sum_{p\le Y}w_p(c_p\cos\delta_p+s_p\sin\delta_p)
+O(T^{-1/2}).
\end{aligned}
$$

第二矩使用 $X^2=(\Re Z^2+|Z|^2)/2$。$|Z|^2$ 的对角项为 $\sum|A_p|^2=2$。$Z^2$ 中的 $p^2$ 项的主项总和为 $O(a_T)$，因为 $\sum|A_p|^2(\log p)/p$ 有界；不同素数的乘积 $pq$ 与比值 $p/q$ 都由唯一分解而非共振。取倒数后，所有待估频率均不超过 $Y^2\le T$。所有非恒定项（含 $p^2$ 项）的统一误差由

$$
C\frac{\bigl(\sum_{p\le Y}|A_p|\sqrt p\bigr)^2\log^2T}{N(T)}
=O\!\left(\frac{Y^2\log T}{T}\right)=O(1/\log T)
$$

控制。因此，对每个归一化系数选择和每个允许的固定偏移框架，均有

$$
\mathbb E_TX^2=1+O(1/\log T).
$$

这里也用了 $N(T)\sim T\log T/(2\pi)$ 与 $a_T=1/\log T+O(1/\log^2T)$。两个矩的误差常数实际上对所有实固定偏移一致；半径限制在下面的博弈才起作用。推导恰使用 RH 的相位输入与此前 C.1 的估计，并没有声称零点相位彼此独立。

[前面的梅滕斯计算](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)给出 $2\|w\|_2^2=(\log Y)^2+O(\log Y)$；结合 $\log Y=\tfrac12\log T-\log\log T+o(1)$，有 $a_T\sqrt2\,\|w\|_2\to1/2$。若偏移已知，柯西--施瓦茨不等式表明，主导有符号漂移在

$$
(c_p,s_p)=\frac{\sqrt2\,w_p}{\|w\|_2}(\cos\delta_p,\sin\delta_p)
$$

处达到最大；所得 $-\mathbb E_TX$ 的最大值为 $1/2+o(1)$。若固定偏移未知，记主导正漂移

$$
D(c,s;\delta)=a_T\sum w_p(c_p\cos\delta_p+s_p\sin\delta_p).
$$

取匹配的正余弦权重

$$
c_p=\frac{\sqrt2\,w_p}{\|w\|_2},\qquad s_p=0,
$$

则对所有偏移都有 $D\ge a_T\cos\eta\sqrt2\,\|w\|_2$，故得到 $\cos\eta/2+o(1)$。反过来，对所有素数分别取两个允许的共同框架 $\delta_p=+\eta$ 与 $\delta_p=-\eta$，再对这两个漂移取平均，得到

$$
a_T\cos\eta\sum w_pc_p\le a_T\cos\eta\sqrt2\,\|w\|_2.
$$

所以

$$
\max_{\sum(c_p^2+s_p^2)=2}\ \min_{|\delta_p|\le\eta}[-\mathbb E_TX]
=\frac{\cos\eta}{2}+o(1).
$$

这是固定偏移博弈的锐极小极大结论：同一个未知框架在两个假设下以及每条新记录中都保持不变。它不描述逐记录变化的相位噪声。

若只保留两个矩，还可复用[前面的二点分布引理](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration)。写 $m=\mathbb E_TX<0$、$v^2=\mathbb E_TX^2$。取 $\alpha=-2m/v^2$，奇的有界标定器 $g(X)=\operatorname{clip}_{[-1,1]}(\alpha X)$ 满足

$$
\mathbb Eg(X)\le\alpha m+\frac{\alpha^2v^2}{4}=-\frac{m^2}{v^2}.
$$

仅凭这两个矩，该界不能改进：令概率 $m^2/v^2$ 的质量位于 $v^2/m$，其余质量位于 $0$。任何奇函数 $|g|\le1$ 的均值绝对值都至多为 $m^2/v^2$，上面的截断恰好达到它。对任意系数选择，都能找到允许的偏移使 $|m|\le\cos\eta/2+o(1)$。确实，若沿共同路径 $\delta_p=t$、$-\eta\le t\le\eta$ 的实际均值变号，连续性给出零均值；否则按需要反转分数方向，使 $-m$ 非负，再对两端均值取平均，并用同一柯西--施瓦茨上界。若 $m=0$，在 $\pm v$ 放置等量质量使每个奇标定器的均值为零；$m>0$ 则反转方向。结合 $v^2=1+o(1)$，这给出抽象“仅凭矩”信息博弈的上界 $\cos^2\eta/4+o(1)$；下面的匹配截断达到同一保证。这里的最坏分布遍历具有指定两矩的一般实数概率律，不声称实际零点经验分布达到它，也不决定该经验分布上的最优截断分数。

对匹配权重，取

$$
f_\eta=\operatorname{clip}_{[-1,1]}(\cos\eta\,X).
$$

逐点不等式 $|\operatorname{clip}_{[-1,1]}u-u|\le u^2/4$ 与前面的矩估计给出，对固定偏移一致成立的

$$
\mathbb E_Tf_\eta
\le\cos\eta\,\mathbb E_TX+\frac{\cos^2\eta}{4}\mathbb E_TX^2
\le-\frac{\cos^2\eta}{4}+o(1).
$$

同时把每个相位平移 $\pi$ 会将 $X$ 和 $f_\eta$ 同时变号，因此制备仍对哈尔测度平衡。沿用前面标定中的奇偶掩码和正向四分之一转 $j$ 读出，令

$$
\Pr(\tau=1\mid\gamma,h)=\frac{1+h f_\eta}{2}.
$$

每次试验独立重抽零点、作一次上述伯努利制备，并抽取两个相互独立且独立于零点、$h$ 和 $\tau$ 的公平掩码，置 $\epsilon_3=\tau\epsilon_1\epsilon_2$。零点、奇偶标签与控制记录保持隐藏，每次仅提供完整普通调用。固定框架在两个假设之间共用，并且均值符号由上式可知。记 $\mu=-\mathbb E_Tf_\eta>0$，则对充分大的 $T$，一致有 $\mu\ge\cos^2\eta/8$。把已知负号重标记后，正向 $j$ 读数的均值为 $h\mu$。对 $n$ 次新鲜完整调用作多数表决，Hoeffding 界给出

$$
\Pr(\text{多数表决错误})
\le e^{-n\mu^2/2}
\le\exp\!\left[-\frac{n\cos^4\eta}{128}\right].
$$

对固定目标风险 $r\in(0,1/2)$，取 $n\ge\lceil128\cos^{-4}\eta\log(1/r)\rceil$ 即可，因此只需 $O_{\eta,r}(1)$ 次新鲜完整调用。这个判决只需均值的共同符号与下界，无须知道偏移所决定的精确 $\mu$。每次制备仍需计算 $\pi(Y)\sim2\sqrt T/(\log T)^2$ 个素数相位，并承担相位精度、零点抽样和控制资源的成本。

逐记录相位误差改变了量词。把原始分数看成完整环面 $(\mathbb R/2\pi\mathbb Z)^{\pi(Y)}$ 上的函数 $X(\theta)=\sum[c_p\cos(\theta_p+\delta_p)+s_p\sin(\theta_p+\delta_p)]$，其精确模数为

$$
W_T(\varepsilon):=\sup_{\theta,\,|e_p|\le\varepsilon}
|X(\theta+e)-X(\theta)|
=2\sin(\varepsilon/2)\sum_{p\le Y}\sqrt{c_p^2+s_p^2},
\qquad 0\le\varepsilon\le\pi.
$$

确实，把每项写成 $r_p\cos(\theta_p-\phi_p)$，余弦差恒等式给出 $|\Delta_p|\le2r_p\sin(\varepsilon/2)$。对每个坐标取 $e_p=\varepsilon$，再选择中点相位使所有正弦因子同时为 $+1$ 或同时为 $-1$，即可达到等号；零系数不影响它。特别地，对坐标最大范数的最优全局 Lipschitz 常数恰为 $\sum r_p$。对匹配的正余弦权重，素数定理给出 $\vartheta(u):=\sum_{p\le u}\log p\sim u$，分部求和得到

$$
\sum_{p\le Y}\frac{\log p}{\sqrt p}
=\frac{\vartheta(Y)}{\sqrt Y}+\frac12\int_2^Y\frac{\vartheta(u)}{u^{3/2}}\,du
\sim2\sqrt Y.
$$

结合 $\|w\|_2\sim\log Y/\sqrt2$，从而

$$
\sum_{p\le Y}c_p\sim\frac{4\sqrt Y}{\log Y},
\qquad
W_T(\varepsilon)=\frac{8\sqrt Y}{\log Y}(1+o(1))\sin(\varepsilon/2).
$$

由于在 $[0,\pi]$ 上 $\varepsilon/\pi\le\sin(\varepsilon/2)\le\varepsilon/2$，原始模数趋于零当且仅当 $\varepsilon=o(\log Y/\sqrt Y)$；换成 $T$，其阶为 $\log^{3/2}T/T^{1/4}$。给定固定原始分数容差 $\rho>0$，对充分大的 $T$，条件 $W_T(\varepsilon)\le\rho$ 的精确阈值为

$$
\varepsilon\le2\arcsin\!\left(\frac{\rho}{2\sum_{p\le Y}c_p}\right)
=\frac{\rho\log Y}{4\sqrt Y}(1+o(1)).
$$

截断标量映射 $x\mapsto\operatorname{clip}_{[-1,1]}(\cos\eta\,x)$ 的 Lipschitz 常数为 $\cos\eta$。所以，即使扰动逐记录变化，分数之差也逐点不超过 $B_T:=\cos\eta\,W_T(\varepsilon)$，均值最多损失 $B_T$。若每次都使用同一个零点确定函数作为扰动，且保留独立新鲜的制备随机性，试验仍独立同分布。若扰动还依赖 $h$ 或过去记录，就不能声称独立同分布；只要每次仍按所述规则新鲜抽取零点、制备奇偶并抽取公平掩码，统一逐点界保证重标记后的有向读数 $U_k\in\{\pm1\}$ 满足

$$
h\,\mathbb E[U_k\mid\mathcal F_{k-1},h]\ge\mu-B_T\ge b>0,
$$

其中 $\mathcal F_{k-1}$ 表示此前的试验历史。此时条件 Hoeffding 界仍给出 $\Pr(\text{多数表决错误})\le e^{-nb^2/2}$。例如 $B_T\le\cos^2\eta/16$ 时可取 $b=\cos^2\eta/16$。这些样本界依赖新鲜制备；没有该条件均值控制，就不能据此声称多数表决风险。完整环面上的必要误差尺度只针对原始分数，不断言实际零点样本上的必要尺度或截断分数的最优敏感度。
