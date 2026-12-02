# TFT 旋转轴、奇偶保真与完整调用风险 {#ou-tft-rotation-parity}

`MODEL / ARGUED` [坐标轴 TFT 奇偶读出](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)把隐藏的三符号之积完整送到一个有向球面读数。本页问：改变三个已知轴与角度后，读出损失多少，何时仍保留全部奇偶信息？答案由三个叉乘算子的最大奇异值给出。下面先证明任意轴角下的一次调用最优值与精确保真条件，再在四分之一转角下把任意自适应完整调用实验精确化为四字母独立抽样，给出有限风险及局部渐近常数。全部推导在所述模型内成立，未在本书形式化。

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
