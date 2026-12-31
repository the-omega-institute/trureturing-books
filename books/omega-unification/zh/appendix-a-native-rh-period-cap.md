# 精确周期上限下的连续 RH 观测 {#sec-ou-native-rh-period-cap}

需要多少个连续的共同微时钟测站，才能把冻结的 RH Gram 数据与归一化的原生历史区分开，其中各条历史的精确标记周期可以不同，但均不超过 $P$？**对每个固定的 $P\ge2$，在一切充分小的共同间距下，联合二点观测律平稳时的精确阈值为 $\lfloor P/2\rfloor+2$ 个测站。**允许任意初相位时，原生历史可在 $P$ 个连续测站上精确匹配；其阈值为 $P+1$，适用范围为 $2\le P\le8$。下述证明使用有限原生循环、三角多项式分离式，以及以冻结经典 RH 声明提供参数的严格 Gram 定理。

## 模型与测站阈值 {#sec-ou-native-rh-period-cap-cutoff}

以 $Y_n$ 表示时刻 $n\Delta$ 的保留符号的归一化单位四元数观测，其中 $\Delta>0$ 为共同微时钟间距。每条历史的**完整标记整数状态**在某个 $p\in\{1,\ldots,P\}$ 拍后首次精确返回；其归一化观测可以具有更短的周期。在同一张有限有序原生表下，混合可以选择不同的周期、初态和初相位。**平稳联合二点律**是指：$(Y_{a+n},Y_{b+n})$ 的分布不随整数平移 $n$ 改变，对每一对 $a,b$ 都成立。任意相位类不要求这种平稳性。完整整数读出模型及共用一张表的构造在证明中给出。下文每个极限都固定 $P$；充分小间距的取值范围可以依赖 $P$。

记 $\mathcal C_P^{\mathrm{arb}}$ 为在一张原生表的容许初态与相位上构成的全部此类概率律，$\mathcal C_P^{\mathrm{stat}}$ 为联合二点律平稳的子类。每个竞争者的整个混合使用一张表；不同竞争者可采用不同的表。

设 $K$ 为所钉 Lean 源码中的完整算术核，并记

$$
M=K(0)>0,\qquad F(t)=\frac{K(t)}M,\qquad
u_j=1-F(j\Delta),\quad u_0=0.
$$

本文所有 Gram 矩阵都**不作中心化，且对角元为一**：

$$
H_{ij}=\mathbb E\langle Y_i,Y_j\rangle,\qquad
G^{(N)}_{ij}=F((j-i)\Delta),\qquad 0\le i,j<N.
$$

对 $\mathcal C\in\{\mathrm{stat},\mathrm{arb}\}$，定义极小极大误差和针对该目标的连续测站阈值：

$$
E^{\mathcal C}_{P,N}(\Delta)
=\inf_{H\in\mathcal C_P}\ \max_{0\le i<j<N}|H_{ij}-G^{(N)}_{ij}|,
\qquad
T^{\mathcal C}_P(\Delta)
=\min\{N:\text{no }H\in\mathcal C_P\text{ equals }G^{(N)}\}.
$$

这里 $H\in\mathcal C_P$ 表示由相应类中的观测律诱导的 Gram 矩阵。所有测站值都由同一条随机历史联合给出，不能针对不同测站对分别选择初态或相位。单测站窗口的误差为零。下文每个零误差结论都附有精确构造，不从下确界为零推断紧致性或最优值可达。

::: {.theorem #thm-ou-native-rh-period-cap-cutoff title="平稳与任意相位的测站阈值" status="written-proof" proof="pf-ou-native-rh-period-cap-cutoff" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Main theorem, Stationary and arbitrary-phase thresholds" request="https://github.com/the-omega-institute/trureturing-requests/issues/4494"}
采用所钉的完整核、尖点展开及严格 Gram 定理；后者的显式 `RiemannHypothesis` 参数由证明中所引的冻结经典 RH 声明提供。对每个固定整数 $P\ge2$，存在 $\Delta_P>0$，使得当 $0<\Delta<\Delta_P$ 时：

**平稳阈值。**平稳类的阈值为

$$
T^{\mathrm{stat}}_P(\Delta)=\left\lfloor\frac P2\right\rfloor+2.
$$

在前一个窗口，即 $\lfloor P/2\rfloor+1$ 个测站上，存在精确原生匹配。在首个排除窗口上，一个显式线性不等式给出严格为正、阶数至少为 $\Delta\log(1/\Delta)$ 的极小极大误差下界。

**任意相位阈值。**任意相位律可在 $P$ 个连续测站上精确匹配，且

$$
P+1\le T^{\mathrm{arb}}_P(\Delta)\le d(P)+1,
\qquad d(P)=\sum_{p=1}^{P}\varphi(p).
$$

这里 $\varphi$ 为欧拉函数，约定 $\varphi(1)=1$。小间距下的精确目标阈值与另一个不同的普适秩阈值如下：

| 周期上限 $P$ | 平稳目标阈值 | 任意相位目标阈值 | 首个普适秩障碍窗口 |
| --- | ---: | ---: | ---: |
| $1$ | $2$ | $2$ | $2$ |
| $2$ | $3$ | $3$ | $3$ |
| $3$ | $3$ | $4$ | $5$ |
| $4$ | $4$ | $5$ | $7$ |
| $5\le P\le8$ | $\lfloor P/2\rfloor+2$ | $P+1$ | $d(P)+1$ |
| 固定 $P\ge9$ | $\lfloor P/2\rfloor+2$ | 介于 $P+1$ 与 $d(P)+1$ 之间 | $d(P)+1$ |

当 $P=1$ 时所有观测都恒定，任意正间距下两个目标阈值均为二。对固定的 $P\ge9$，任意相位阈值具有表中所示的上下界；这里尚未确定其精确值。
:::

::: {.proof #pf-ou-native-rh-period-cap-cutoff}

### 冻结的目标输入 {#sec-ou-native-rh-period-cap-inputs}

本证明译写自 [Experiments 的不可变陈述及完整证明](https://github.com/the-omega-institute/trureturing-experiments/blob/79228118f70b2c87af69556c0654f08b436b698a/experiments/omega-native-rh-period-cap/README.md)。目标输入如下：

- [原始保留符号的原生读出及精确标记返回模型，修订版 `4253fd95cc467baf5aab04678f373e035f3bf17b`](https://github.com/the-omega-institute/trureturing-experiments/blob/4253fd95cc467baf5aab04678f373e035f3bf17b/experiments/omega-native-exact-tagged-return/README.md)，特别是公式 (4)、(7)–(9) 及其同时编译构造。
- [完整核及其正归一化，修订版 `8e1644d356dc1d98fd9242d515babf316b3d4c58`](https://github.com/the-omega-institute/trureturing/blob/8e1644d356dc1d98fd9242d515babf316b3d4c58/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean)，声明为 `K`、`K_zero` 和 `K_zero_pos`。
- [同一 Lean 修订版中的严格 Gram 定理](https://github.com/the-omega-institute/trureturing/blob/8e1644d356dc1d98fd9242d515babf316b3d4c58/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelGlobalStrictPositivity.lean#L207)。
- [所钉书稿的尖点展开，修订版 `c7e3a22e66b237120d728bdfbac4c74195aa87b7`](https://github.com/the-omega-institute/trureturing-books/blob/c7e3a22e66b237120d728bdfbac4c74195aa87b7/books/omega-unification/en/appendix-a-native-rh-global-observables.md#least-expected-length-in-the-constant-speed-circle-class)。

所钉声明 `D5.S3.Weil.Mertens.IntegratedExplicit.ActualKernelGlobalStrictPositivity.actual_kernel_strict_gram_of_rh` 接受显式参数 `hRH : RiemannHypothesis`。对每个 $n$ 和每个单射 $x:\operatorname{Fin}(n)\to\mathbb R$，其结论是以 $K(x_j-x_i)$ 为元素的复矩阵正定。

同一所钉 Lean 修订版中，[`D5/S3/Zeros/GRH.lean` 内冻结的 `riemannHypothesis : RiemannHypothesis`][frozen-rh] 提供这个显式的经典 RH 参数。局部源码把完整算术核定义为

$$
K(t)=e^{-|t|/2}\left(\mathcal U(e^{|t|})-\log(2\pi)
                         +\operatorname{trivialT}(|t|)\right),
$$

其中 $\mathcal U$ 表示源码中的完整算术函数 `U`，包含 Mangoldt 斜坡项，与下文的损失记号不同。源码证明了 $M=K(0)=\texttt{firstLiMass}>0$。取 $x_j=j\Delta$，在 $\Delta>0$ 时得到互异实节点。严格正定的复 Gram 矩阵除以 $M$，便给出 $F$ 的严格正定实 Gram 矩阵。特别地，二节点主矩阵给出 $|F(t)|<1$，适用于 $t\ne0$。

[全局观测讨论](appendix-a-native-rh-global-observables.md) 给出谱与尖点的背景；上面所引的钉版给出未归一化损失 $U(t)=M-K(t)$ 的局部展开：

$$
U(t)=\frac t2\log\frac1t-c_0t+O(t^2)\qquad(t\downarrow0).
$$

因此，令 $f(0)=0$，并令 $f(j)=j\log j$，适用于整数 $j\ge1$，再记

$$
b=b(\Delta)=\frac{\Delta}{2M}\log\frac1\Delta,
$$

则在每个固定有限范围 $0\le j\le m$ 内，

$$
u_j=jb-\frac{\Delta}{2M}f(j)-\frac{c_0}{M}j\Delta+O_m(\Delta^2)
    =jb+O_m(\Delta).
\tag{1}
$$

尖点展开提供小间距系数，冻结的严格 Gram 定理提供适用于所有正间距的正误差证书。

### 整数动力学与同时原生循环 {#sec-ou-native-rh-period-cap-cycles}

在原生字及计数论证中，$i,j$ 表示四元数标签，$a,\ell,k,s$ 表示测站或计数指标；上文矩阵指标 $i,j$ 则有其独立含义。采用 Hamilton 四元数基 $1,i,j,k$，满足 $i^2=j^2=k^2=ijk=-1$，共轭记为 $\bar x$，且 $N(x)=x\bar x=\|x\|^2$。实际原生字母表及另外允许的恒等停留为

$$
A_8=\left\{\frac{1+\epsilon_1i+\epsilon_2j+\epsilon_3k}{2}:
                         \epsilon_1,\epsilon_2,\epsilon_3\in\{\pm1\}\right\},
\quad L(a,b)x=ax\bar b,\quad
\mathcal A=\{L(a,b):a,b\in A_8\},\quad \mathcal L=\mathcal A\cup\{I\}.
$$

程序是一张由行 $X\mapsto r gX$ 组成的有限有序表，其中 $r\in\mathbb Q_{>0}$、$g\in\mathcal L$。每一拍选择**完整缩放输出**属于 $\mathbb Z^4$ 的第一行。只有在循环的每一拍都有一行通过守卫时，初态才是容许的。初态形如 $X_0=m x$，其中 $m\in\mathbb Z_{>0}$，$x\in\mathbb Z^4$ 为非零整数向量。执行过程中不约去公因子。若选中的行具有乘数 $r_s$ 和字母 $g_s$，则

$$
X_n=\mu_nW_nx,\qquad
\mu_n=m\prod_{s=1}^{n}r_s>0,\qquad
W_n=g_n\cdots g_1.
$$

原始保留符号的读出为 $\operatorname{read}(X_n)=\sqrt{N(x)}X_n/\|X_n\|=W_nx$。本文采用其单位版本：

$$
Y_n=\frac{\operatorname{read}(X_n)}{\sqrt{N(x)}}
   =\frac{X_n}{\|X_n\|}=\frac{W_nx}{\|x\|}.
\tag{2}
$$

因此，归一化属于观测，保留符号，且从不反馈到整数程序中。精确标记周期 $p$ 意味着 $X_p=X_0$，并且 $X_t\ne X_0$ 对 $1\le t<p$ 均成立。由于字母保持范数，在返回时取范数可得 $\mu_p=m$，继而得到 $W_px=x$。自主动力学重复整个循环，使之延拓到所有 $n\in\mathbb Z$，并推出 $Y_{n+p}=Y_n$。

类 $\mathcal C_P^{\mathrm{arb}}$ 允许在一张表的这些初态与相位上取任意概率律，每个完整标记循环的精确周期均不超过 $P$。不同竞争者可采用不同的表。混合权重非负且总和为一。子类 $\mathcal C_P^{\mathrm{stat}}$ 进一步要求上文定义的归一化观测联合二点律平稳。给定每个循环后均匀选择相位，甚至可得到整个路径律的平稳性，足以实现本文全部平稳构造。平稳排除论证实际上只需期望内积在平移下不变。

下面给出证明中所有二元历史的同时构造。令

$$
u=\frac{1+i+j+k}{2},\qquad g=L(u,u),\qquad g^{-1}=L(\bar u,\bar u).
$$

直接进行四元数乘法可得 $gi=j$、$gj=k$、$gk=i$ 及 $g1=1$。$g$ 与 $g^{-1}$ 都是实际原生字母，因为 $u,\bar u\in A_8$。它们都是整数坐标置换。特别地，$i,j$ 是正交单位标签，且 $g^{-1}j=i$。

对任意有限组二元字 $z_{a,0},\ldots,z_{a,p_a-1}\in\{i,j\}$，其中 $p_a\ge2$，为每个地址选择全局互异的奇素数 $q_{a,\ell}$。每个字内部的指标按循环解释。对其边 $\ell\to\ell+1$ 指定字母

| 当前标签 | 下一标签 | $\gamma_{a,\ell}$ |
| --- | --- | --- |
| $i$ | $i$ | $I$ |
| $i$ | $j$ | $g$ |
| $j$ | $i$ | $g^{-1}$ |
| $j$ | $j$ | $I$ |

把**所有**行

$$
X\longmapsto \frac{q_{a,\ell+1}}{q_{a,\ell}}\,
                    \gamma_{a,\ell}X,
\qquad 0\le\ell<p_a,
\tag{3}
$$

以任意交错顺序放入一张有序表。指定行执行

$$
q_{a,\ell}z_{a,\ell}\longmapsto
q_{a,\ell+1}z_{a,\ell+1}.
$$

所有外来行都不能通过守卫：其源素数既不同于当前素数，也不同于它自己的目标素数，而其字母把坐标单位映为带符号的坐标单位。因此，其输出的某个坐标仍以那个未约去的源素数为分母。这正是完整缩放输出守卫的源素数排除机制。只有指定行能够通过。每一拍的完整整数状态的坐标最大公因子为 $q_{a,\ell}$，故首次返回恰在 $p_a$ 拍，而 (2) 恰好读出 $z_{a,\ell}$。改变初相位，就是从同一循环的另一状态启动。

特别地，(3) 给出下列包含闭合边的完整循环安排：

- **脉冲，$p=2$：**$q_0i\xrightarrow{(q_1/q_0)g}q_1j\xrightarrow{(q_0/q_1)g^{-1}}q_0i$。
- **脉冲，$p\ge3$：**$z_0=i,z_1=j,z_2=\cdots=z_{p-1}=i$。边 $0$ 使用 $g$，边 $1$ 使用 $g^{-1}$，边 $2,\ldots,p-1$ 使用 $I$；每条边都乘以下一个素数与当前素数之比，边 $p-1$ 闭合到 $q_0i$。
- **块，$1\le k<P$：**令 $z_\ell=j$ 对 $0\le\ell<k$ 成立，并令 $z_\ell=i$ 对 $k\le\ell<P$ 成立。边 $0,\ldots,k-2$ 停留，边 $k-1$ 使用 $g^{-1}$，边 $k,\ldots,P-2$ 停留，边 $P-1$ 使用 $g$ 闭合。空的边指标范围不贡献行。每条边都携带下一个素数与当前素数之比。
- **截取区间：**给定整数 $s,k$，令 $z_\ell=j$ 恰在 $\ell\in[0,P-1]\cap[s,s+k-1]$ 时成立，其余位置令 $z_\ell=i$。把这个字按周期 $P$ 延拓。公式 (3) 及四种情形的转移表确定了每一条边，包括从 $P-1$ 到 $0$ 的接缝。
- **恒定观测：**私有双地址循环使用 $(q_1/q_0)I$ 和 $(q_0/q_1)I$，分别作用在 $q_0i,q_1i$ 上。更一般地，$p$ 个私有地址配合停留，可给出精确完整标记周期 $p\ge2$ 及恒定归一化观测。

这些安排不论周期如何，都可用全局互不相交的地址共存于同一张表。下文对每个有限字集合使用这张表，并在相应初态上赋予所指明的概率。若仅有 $P=1$，使用单行 $X\mapsto X$。若周期一的单点与其他循环并存，就在一个新素数处启动它，并把这条通用恒等行放在**最后**：所有带守卫的循环行在单点处均失败，而在每个循环状态处，指定的守卫行都先于兜底行通过。

### 短窗口的精确匹配 {#sec-ou-native-rh-period-cap-matching}

固定整数 $m\ge1$。定义 $d_j=u_j-u_{j-1}$，适用于 $1\le j\le m$。由 (1) 得

$$
d_j=b+O_m(\Delta)>0,
$$

而对 $1\le j<m$，

$$
d_j-d_{j+1}
=\frac{\Delta}{2M}\bigl(f(j+1)-2f(j)+f(j-1)\bigr)+O_m(\Delta^2)>0.
\tag{4}
$$

这是因为把 $x\log x$ 在零点延拓为零后，它在 $[0,\infty)$ 上严格凸，故所列每个离散二阶差分都严格为正。完整尖点展开中的线性项在 (4) 中抵消；余项 $O_m(\Delta^2)$ 在 $\Delta$ 充分小时不会改变其符号。若 $m=1$，二阶差分的指标范围为空，只需 $d_1>0$。

因此，在每个固定有限范围内，目标损失序列在充分小间距下递增且严格凹；当 $m=1$ 时凹性条件为空。

作为辅助端点约定，令 $d_{m+1}=0$，并定义 $b_k=d_k-d_{k+1}$，适用于 $1\le k\le m$。这些系数非负。对和式及一阶差分作望远镜求和，得到

$$
\sum_{k=1}^{m}b_k=u_1,\qquad
u_j=\sum_{k=1}^{m}b_k\min(j,k)\quad(0\le j\le m).
\tag{5}
$$

第二个恒等式的右端在 $j=0$ 时为零，从 $j-1$ 到 $j$ 的增量为 $\sum_{k=j}^{m}b_k=d_j$。

对于**任意相位**，取 $m=P-1$。对每个 $1\le k\le m$ 及 $s\in\{1-k,\ldots,m\}$，使用取值为 $j$ 的位置恰为整数区间 $[s,s+k-1]$ 与 $\{0,\ldots,m\}$ 之交的截取区间字，其余位置取 $i$。这里标签 $j$ 是四元数单位，不是测站指标。给每个字的指定相位分配概率 $b_k/2$，再用精确标记的 $P$ 拍循环 (3) 延拓。

对测站 $a<a+\ell$，覆盖它们的区间起点集合分别为

$$
\{a-k+1,\ldots,a\},\qquad
\{a+\ell-k+1,\ldots,a+\ell\}.
$$

两者都处于所选起点范围内，各有 $k$ 个点，交集有 $(k-\ell)_+$ 个点。因此，恰有 $2\min(\ell,k)$ 个字把两个测站分开。标签的正交性使成对损失 $1-\langle Y_a,Y_{a+\ell}\rangle$ 在标签不同时等于一，相同时等于零。故期望损失为

$$
\sum_{k=1}^{m}\frac{b_k}{2}\,2\min(\ell,k)=u_\ell.
$$

共有 $m+k$ 个长度为 $k$ 的区间起点，因此使用的总概率为

$$
W=\frac12\sum_{k=1}^{m}(m+k)b_k\le m u_1\longrightarrow0.
$$

当 $\Delta$ 充分小时，把概率 $1-W$ 放在私有双地址恒定观测循环上。这在 $P$ 个连续测站上精确匹配每一个矩阵元：区间组的精确标记周期为 $P$，恒定组的周期为 $2\le P$。因此 $T^{\mathrm{arb}}_P\ge P+1$。

对于**平稳性**，取 $m=r=\lfloor P/2\rfloor$。对每个 $1\le k\le r$，使用由 $k$ 个标签 $j$ 组成的块，放在 $P$ 拍循环上，其余位置取 $i$，并均匀选择初相位。对于位移 $0\le\ell\le r$，块与其平移的交集有 $(k-\ell)_+$ 个位置。不等式 $k+\ell\le2r\le P$ 排除了额外的环绕重叠。因此，对称差有 $2\min(\ell,k)$ 个位置，均匀相位下的损失为 $2\min(\ell,k)/P$。

给该组权重 $Pb_k/2$。总权重为 $Pu_1/2\to0$，而 (5) 给出期望损失 $u_\ell$，适用于 $0\le\ell\le r$。余下权重由恒定循环补足，同样均匀选择相位。这是一个在 $r+1$ 个测站上匹配的平稳原生律。构造包含 $P=2$ 与 $P=3$，此时 $r=1$，从而证明 $T^{\mathrm{stat}}_P\ge r+2$。

### 平稳分离及其定量下界 {#sec-ou-native-rh-period-cap-separator}

令 $r=\lfloor P/2\rfloor$。考虑任意 Gram 函数平稳的容许律，并令 $L=\operatorname{lcm}(1,\ldots,P)$。把其路径律在 $0,\ldots,L-1$ 的平移上取平均，便得到平稳路径律，同时保持原平稳 Gram 律的每个期望内积。把四元数观测视为 $\mathbb R^4$ 中的向量，其 Fourier 系数视为带 Hermitian 范数的 $\mathbb C^4$ 中的向量。Fourier 指数中的 $i$ 表示复数虚单位。对一条路径，在其共同 $L$ 拍循环上作有限 Fourier 展开，系数为

$$
\widehat Y_a=\frac1L\sum_{n=0}^{L-1}Y_n e^{-2\pi ian/L},
\qquad 0\le a<L.
$$

平移平均消去不同频率间的交叉项。由 Parseval 恒等式与 $\|Y_n\|=1$，各系数范数平方的期望之和为一。周期为 $p\le P$ 的路径，仅在 $p$ 次单位根处可能具有非零系数。因此，存在对称概率测度 $\Lambda$，支撑在阶数不超过 $P$ 的单位根上，使滞后损失为

$$
U_\ell=1-\mathbb E\langle Y_0,Y_\ell\rangle
       =\int(1-\cos(\ell\theta))\,d\Lambda(\theta).
\tag{6}
$$

实向量值使共轭频率具有相同质量，从而给出对称性。Fourier 和是有限和，且系数的范数平方有界，因此上述推导适用于任意初态混合。

若 $U_1>0$，则测度

$$
d\nu(\theta)=\frac{1-\cos\theta}{U_1}\,d\Lambda(\theta)
$$

为概率测度。其支撑不含单位根一，并满足

$$
\cos\theta\le a_P:=\cos(2\pi/P).
\tag{7}
$$

这是因为阶数不超过 $P$ 的单位根的最小非零绝对角为 $2\pi/P$，这里角度取在 $[-\pi,\pi]$ 内。有限等比和恒等式给出

$$
\frac{1-\cos(\ell\theta)}{1-\cos\theta}
=\left|\sum_{a=0}^{\ell-1}e^{ia\theta}\right|^2
=\ell+2\sum_{k=1}^{\ell-1}(\ell-k)\cos(k\theta),
$$

因此

$$
\frac{U_\ell}{U_1}
=\ell+2\sum_{k=1}^{\ell-1}(\ell-k)\int\cos(k\theta)\,d\nu,
\qquad
\frac{U_{k+1}-2U_k+U_{k-1}}{U_1}
=2\int\cos(k\theta)\,d\nu.
\tag{8}
$$

若目标匹配到滞后 $r+1$，则 (1) 与 (8) 强迫前 $r$ 个关于 $\nu$ 的余弦矩在 $\Delta\downarrow0$ 时趋于零。这些估计只依赖被匹配的目标，故对所有可能的匹配律一致成立。

定义 $\alpha=\pi/(r+1)$ 及 $v_a=\sin((a+1)\alpha)$，后者适用于 $0\le a<r$，并令

$$
q(\theta)=\left|\sum_{a=0}^{r-1}v_a e^{ia\theta}\right|^2,
\qquad T(\theta)=(a_P-\cos\theta)q(\theta).
\tag{9}
$$

这是次数不超过 $r$ 的实偶三角多项式，由 (7) 知它在容许支撑上非负。它对均匀角测度的平均为

$$
t_0
=a_P\sum_{a=0}^{r-1}v_a^2-\sum_{a=0}^{r-2}v_av_{a+1}
=\left(a_P-\cos\alpha\right)\sum_{a=0}^{r-1}v_a^2<0.
\tag{10}
$$

为验证第二个等号，补上零边界值 $v_{-1}=v_r=0$，把 $v_{a-1}+v_{a+1}=2\cos\alpha\,v_a$ 乘以 $v_a$ 后求和。左侧两个相邻乘积和相等。对于严格负性，$P<2(r+1)$ 推出 $\alpha<2\pi/P\le\pi$，而余弦函数在 $[0,\pi]$ 上严格递减。该向量非零，$r=1$ 时亦然。

将有限 Fourier 展开写为

$$
T(\theta)=t_0+2\sum_{k=1}^{r}t_k\cos(k\theta).
$$

由目标强迫趋零的 (8) 中的各矩，将推出 $\int T\,d\nu\to t_0<0$，与支撑上的非负性矛盾。因此，当间距充分小时，平稳律不能匹配到滞后 $r+1$。结合块构造，便得到精确平稳阈值。

同一个分离式还给出定量误差下界，无须在取极限时选择竞争者。取 $U_0=0$，定义线性泛函

$$
\mathcal L(U)=t_0U_1+
\sum_{k=1}^{r}t_k(U_{k+1}-2U_k+U_{k-1})
=\sum_{j=1}^{r+1}s_jU_j,
\tag{11}
$$

其中系数明确为

$$
s_j=t_0\mathbf1_{j=1}
 +\sum_{k=1}^{r}t_k
       (\mathbf1_{j=k+1}-2\mathbf1_{j=k}+\mathbf1_{j=k-1}).
$$

把 (8) 乘以 $U_1$ 得

$$
\mathcal L(U)=\int T(\theta)(1-\cos\theta)\,d\Lambda(\theta)\ge0.
$$

当 $U_1=0$ 时该恒等式仍成立：可直接由 (6) 推出，也可由此时 $\Lambda$ 支撑在单位根一处推出。对于目标，(1) 给出 $\mathcal L(u)=t_0b+O_P(\Delta)<0$。此外 $S_P:=\sum_{j=1}^{r+1}|s_j|>0$，因为把单位斜坡 $U_j=j$ 代入 (11) 得到 $t_0\ne0$。因此，每个平稳竞争者都满足

$$
\max_{1\le j\le r+1}|U_j-u_j|
\ge\frac{-\mathcal L(u)}{S_P},\qquad
\liminf_{\Delta\downarrow0}
\frac{E^{\mathrm{stat}}_{P,r+2}(\Delta)}{\Delta\log(1/\Delta)}
\ge\frac{-t_0}{2MS_P}>0.
\tag{12}
$$

对于 $P=2$，有 $r=1$、$T=-1-\cos\theta$ 及 $\mathcal L(U)=-U_2/2$，故 (12) 给出 $u_2$。对于 $P=3$，有 $T=-1/2-\cos\theta$ 及 $\mathcal L(U)=(U_1-U_2)/2$，给出 $(u_2-u_1)/2$。下一节证明这两种情形的下界可达。对于一般上限，(12) 是显式的正下界，这里不声称其系数就是精确极小极大系数。

### 小上限的精确阈值与极小极大误差 {#sec-ou-native-rh-period-cap-small-caps}

对任意测站对，定义期望亏损 $D_{ab}=1-H_{ab}$。逐路径令 $\delta_{ab}=1-\langle Y_a,Y_b\rangle\ge0$，从而 $D_{ab}=\mathbb E\delta_{ab}$。亏损的绝对误差恰好等于相应 Gram 矩阵元的绝对误差。

当 $P=1$ 时，每条观测都恒定；由于 $F(\Delta)<1$，两个测站已经排除目标。精确双测站误差为 $u_1$，而单测站匹配其对角元。由严格 Gram 输入，这个结论适用于每个正间距。

当 $P=2$ 时，每条路径都满足 $Y_2=Y_0$。因此，$(0,2)$ 对的亏损为零，三个测站上的误差至少为 $u_2>0$。双拍正交脉冲在任一相位下的奇数滞后亏损为一，偶数滞后亏损为零。在两个初相位中均匀选择；这不改变 Gram 数据，并使联合观测律平稳。以权重 $u_1$ 混入该脉冲，以权重 $1-u_1$ 混入恒定观测。小间距时这些权重有效。两个滞后一矩阵元均被精确匹配，唯一余下误差为 $u_2$。这个平稳构造证明了两类的精确误差。两个测站能够匹配，故两个阈值均为三。

对于 $P=3$，先刻画此处所需的全部平稳竞争者。周期二的贡献具有一个非负的奇数滞后亏损，混合加权后记为 $A$。周期三由平稳性与对称性，在滞后一与二具有同一个加权亏损 $B\ge0$。即使平稳性只在混合后成立，也可作 (6) 所用的共同循环平均，使各组相位均匀而不改变 Gram 函数。因此，所有平稳滞后损失直到滞后四都形如

$$
(U_1,U_2,U_3,U_4)=(A+B,B,A,B),\qquad A,B\ge0.
\tag{13}
$$

要原生实现小的非负 $A,B$，采用权重为 $A$ 的均匀相位双拍脉冲、权重为 $3B/2$ 的均匀相位三拍脉冲，以及权重为 $1-A-3B/2$ 的私有恒定观测循环。三拍脉冲在非三倍数滞后处的损失为 $2/3$，因为三个相位中恰有两个把给定测站对分开。双拍脉冲的奇数滞后损失为一。因此，只要

$$
A\ge0,\qquad B\ge0,\qquad A+\frac32B\le1.
\tag{14}
$$

上述构造就实现 (13)。对下文每个候选，我们都检查 $A,B\ge0$。由于 $A,B=O(b)$，当间距充分小时，(14) 中的剩余权重随之非负。

**三个平稳测站。**由 (1)，小间距时 $u_2>u_1>0$。公式 (13) 给出 $U_1\ge U_2$，若误差至多为 $e$，则必有

$$
u_2-e\le B\le A+B\le u_1+e.
$$

故 $e\ge(u_2-u_1)/2$。取 $A=0$、$B=(u_1+u_2)/2$。两种误差均等于此下界，且满足 (14)。这证明了三个平稳测站的精确误差，其主项为

$$
E^{\mathrm{stat}}_{3,3}
=\frac b2+O(\Delta)
=\frac{\Delta\log(1/\Delta)}{4M}+O(\Delta).
\tag{15}
$$

前面的一般块构造可在两个测站上匹配，故平稳阈值为三。

**三个任意相位测站。**采用三拍脉冲，分别给唯一标签 $j$ 出现在测站零、一、二的相位分配如下无条件混合权重：

$$
w_0=\frac{u_2}{2},\qquad
w_1=u_1-\frac{u_2}{2},\qquad
w_2=\frac{u_2}{2}.
\tag{16}
$$

总权重为 $u_1+u_2/2\to0$；余下权重赋予私有恒定循环。唯一需细查的符号由完整尖点展开 (1) 得到：

$$
2u_1-u_2=\frac{\Delta}{M}\log2+O(\Delta^2)>0.
$$

因此，小间距时每个权重均非负。成对亏损恰为

$$
D_{01}=w_0+w_1=u_1,\quad
D_{02}=w_0+w_2=u_2,\quad
D_{12}=w_1+w_2=u_1.
$$

这通过精确原生匹配证明了 $E^{\mathrm{arb}}_{3,3}=0$，也说明非均匀相位律为何会改变目标阈值。

**上限三时的四个测站。**下面的逐路径恒等式给出期望恒等式

$$
D_{01}=D_{03}+D_{13}
\tag{17}
$$

对周期二路径有 $Y_3=Y_1$，故 $\delta_{03}=\delta_{01}$、$\delta_{13}=0$。对周期三路径有 $Y_3=Y_0$，故 $\delta_{03}=0$、$\delta_{13}=\delta_{01}$。周期一路径各项均为零。将 (17) 与目标比较得

$$
e\ge e_4:=\frac{u_3+u_2-u_1}{3}.
$$

这直接来自对下式中的三个误差分别取界：
$u_3+u_2-u_1=(u_3-D_{03})+(u_2-D_{13})+(D_{01}-u_1)$。
为达到下界，取

$$
A=u_3-e_4,\qquad B=u_2-e_4.
$$

此时 $A=5b/3+O(\Delta)$、$B=2b/3+O(\Delta)$，且 $e_4=4b/3+O(\Delta)>0$。条件 (14) 成立。平稳构造给出

$$
U_1=A+B=u_1+e_4,\quad
U_2=B=u_2-e_4,\quad
U_3=A=u_3-e_4.
$$

四个测站的每个非对角元都属于这些滞后之一。因此它在两类中均达到误差 $e_4$。结合 (16)，便证明 $T^{\mathrm{arb}}_3=4$ 以及

$$
E^{\mathrm{arb}}_{3,4}=E^{\mathrm{stat}}_{3,4}
=\frac{2}{3M}\Delta\log(1/\Delta)+O(\Delta).
\tag{18}
$$

**上限三时的五个测站。**此时每条路径在取期望后给出

$$
D_{01}=D_{03}+D_{04}.
\tag{19}
$$

对于周期二有 $Y_3=Y_1$、$Y_4=Y_0$；对于周期三有 $Y_3=Y_0$、$Y_4=Y_1$；周期一恒定。同样比较三个误差，得到

$$
e\ge e_5:=\frac{u_3+u_4-u_1}{3}.
$$

取 $A=u_3-e_5$、$B=u_4-e_5$。其展开为 $A=b+O(\Delta)$、$B=2b+O(\Delta)$ 及 $e_5=2b+O(\Delta)$，因此原生权重 (14) 有效。公式 (13) 在滞后一、三、四给出精确误差 $+e_5,-e_5,-e_5$。滞后二处的误差为

$$
B-u_2=(u_4-u_2)-e_5.
$$

余下条件 $|B-u_2|\le e_5$ 等价于
$0\le u_4-u_2\le2e_5$。由于 $u_4-u_2=2b+O(\Delta)$ 且 $2e_5=4b+O(\Delta)$，此条件具有严格余量。因此全部十个非对角测站对的误差均不超过该界，证明了

$$
E^{\mathrm{arb}}_{3,5}=E^{\mathrm{stat}}_{3,5}
=e_5=\frac1M\Delta\log(1/\Delta)+O(\Delta).
\tag{20}
$$

**上限四与任意相位。**在测站 $0,1,4$ 上，周期一、二、四的路径具有 $Y_4=Y_0$，周期三路径具有 $Y_4=Y_1$。因此全部路径在取期望后均给出

$$
D_{01}=D_{04}+D_{14}.
$$

与目标比较可知误差至少为 $(u_4+u_3-u_1)/3=e_5>0$。达到 (20) 的平稳上限三构造也属于上限四，并在五个测站的全部十对中达到最大误差 $e_5$。充分小间距时，三个滞后二测站对的误差严格更小，即 $|u_4-u_2-e_5|<e_5$。一般任意相位构造能在四个测站上精确匹配。因此 $T^{\mathrm{arb}}_4=5$，且 $E^{\mathrm{arb}}_{4,5}=e_5$。

### 上限八以内的端点余数 {#sec-ou-native-rh-period-cap-residues}

对一条精确完整标记周期为 $p\le P$ 的路径，令 $s=P\bmod p$、$r=\lfloor(P-1)/2\rfloor$。若 $p>P/2$，则 $s=P-p<P/2$；否则 $s<p\le P/2$。由于 $s$ 为整数，$0\le s\le r$。周期性给出原始完整状态等式 $X_P=X_s$，归一化后才推出 $Y_P=Y_s$。只用归一化单位观测定义逐路径损失：

$$
\delta_{ab}=1-\langle Y_a,Y_b\rangle\ge0,\qquad
\delta_{00}=0,\qquad
\delta_{0P}=\delta_{0s}\le\sum_{j=1}^{r}\delta_{0j}.
$$

求和中的 $j$ 是整数指标，与四元数标签 $j$ 不同。当 $s=0$ 时，不等式也由 $\delta_{00}=0$ 保证。取期望得到 $D_{0P}\le\sum_{j=1}^{r}D_{0j}$，无须限制相位概率。

原始表达式 $1-\langle X_0,X_a\rangle$ 并非非负损失。例如，允许的停留循环 $5i\to7i\to5i$ 使用行 $(7/5)I$ 及 $(5/7)I$，在所有相位下都有 $Y_n=i$，因而其全部 $\delta_{ab}$ 均为零。这区分了 $X$ 的精确返回与 $Y$ 可能更短的观测周期。

因此，在 $P+1$ 个连续测站上，一致非对角误差 $\epsilon$ 必须满足

$$
\epsilon\ \ge\ \frac{u_P-\sum_{j=1}^r u_j}{r+1}.
$$

记 $b=\Delta\log(1/\Delta)/(2M)$，分子为 $(P-r(r+1)/2)b+O_P(\Delta)$。对 $2\le P\le8$，主项系数为正。区间构造在 $P$ 个连续测站上匹配，所以对这些上限及充分小间距，精确任意相位阈值均为 $P+1$。此论证在 $P\ge9$ 时不给出这样的排除。上限三、四时，上面的独立等式给出更强的误差结论。

适用于所有正间距的上界 $T^{\mathrm{arb}}_P\le d(P)+1$ 由下文独立的秩定理给出。至此完成阈值证明，包括固定 $P\ge9$ 时所述的范围。
:::

## 锐利的普适秩与误差证书 {#sec-ou-native-rh-period-cap-rank}

::: {.theorem #thm-ou-native-rh-period-cap-rank title="锐利分圆秩与全间距误差证书" status="written-proof" proof="pf-ou-native-rh-period-cap-rank" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Main theorem, Universal rank obstruction" request="https://github.com/the-omega-institute/trureturing-requests/issues/4495"}
对每个整数 $P\ge1$，在允许任意初相位的同一原生模型中，设 $\Phi_p$ 为第 $p$ 个分圆多项式，并记

$$
Q_P(z)=\prod_{p=1}^{P}\Phi_p(z)=\sum_{j=0}^{d(P)}c_jz^j,
\qquad d(P)=\sum_{p=1}^{P}\varphi(p).
$$

每个连续 Gram 矩阵的秩至多为 $d(P)$，且 $Hc=0$ 在 $d(P)+1$ 个测站上成立。一张表上的平稳原生混合可达到秩 $d(P)$，使用 $d(P)$ 个测站。对于所钉目标，以冻结经典 RH 声明提供参数应用严格 Gram 定理，可在每个 $\Delta>0$ 下得到

$$
E^{\mathrm{arb}}_{P,d(P)+1}(\Delta)
\ge\frac{c^T G^{(d(P)+1)}c}{D_P}>0,
\qquad
D_P=\left(\sum_j|c_j|\right)^2-\sum_jc_j^2>0.
$$

同一下界适用于平稳子类。因此，$d(P)+1$ 是首个普适秩障碍窗口，而该特定目标可能已在更短的窗口上被排除。
:::

::: {.proof #pf-ou-native-rh-period-cap-rank}

### 逐路径湮灭式与正目标误差 {#sec-ou-native-rh-period-cap-annihilator}

令 $R_P$ 为精确阶数不超过 $P$ 的互异复单位根的集合。分圆因子的根集两两不交，因此

$$
|R_P|=d(P)=\sum_{p=1}^{P}\varphi(p),\qquad
Q_P(z)=\prod_{p=1}^{P}\Phi_p(z)
      =\sum_{j=0}^{d(P)}c_jz^j
$$

是次数为 $d(P)$ 的首一实多项式，事实上为整系数多项式。由 $z^p-1=\prod_{a\mid p}\Phi_a(z)$ 可知，等式左端的多项式整除 $Q_P$，适用于每个容许周期 $p$。若 $S$ 为平移 $(SY)_n=Y_{n+1}$，则每条路径满足 $(S^p-I)Y=0$，从而

$$
\sum_{j=0}^{d(P)}c_jY_{n+j}=Q_P(S)Y_n=0\qquad(n\in\mathbb Z).
\tag{21}
$$

这是逐路径向量恒等式，不受起点、相位或混合权重影响。它推出 $Hc=0$，适用于任何 $d(P)+1$ 个连续测站窗口。在更长窗口中，平移后的关系把每个后续观测表示为前 $d(P)$ 个观测的实线性组合，故每个这样的 Gram 矩阵的秩至多为 $d(P)$。这里未使用平稳性。

对冻结目标，以所钉 `riemannHypothesis` 声明提供显式经典 RH 参数，并取单射节点 $x_j=j\Delta$，应用 `actual_kernel_strict_gram_of_rh`，再除以 $M>0$。由此得到 $c^TG^{(d(P)+1)}c>0$。因此，每个 $\Delta>0$ 下该窗口都不可能精确匹配。若 $\varepsilon$ 控制所有非对角 Gram 误差，则由共同的单位对角元及 $c^THc=0$ 得到

$$
0<c^TG^{(d(P)+1)}c
=c^T(G^{(d(P)+1)}-H)c
\le\varepsilon\sum_{i\ne j}|c_i c_j|
=\varepsilon D_P.
\tag{22}
$$

分母严格为正。事实上，$Q_P(1)=0$，因为其中含有 $\Phi_1(z)=z-1$；故其非零系数向量的和为零，且至少有两个非零系数。对 (22) 除以分母，就得到所述一致正误差下界。对于平稳律，该窗口误差等于 $1,\ldots,d(P)$ 内的最大滞后误差，因此它也是后者的下界。

另有一个距离更远的简单障碍：每条容许路径满足 $Y_L=Y_0$，其中 $L=\operatorname{lcm}(1,\ldots,P)$，使该测站对的误差至少为 $1-F(L\Delta)>0$。多项式 $Q_P$ 整除 $z^L-1$，故 $d(P)\le L$。对 $P\ge3$ 有 $L>P$：若 $L=P$，则 $P-1$ 整除 $P$，这在 $P\ge3$ 时不可能。因此，一个本原 $L$ 次单位根被 $R_P$ 遗漏，且 $d(P)<L$。秩证书使用 $d(P)+1$ 个连续测站：当 $P\ge3$ 时，严格少于远处返回窗口的 $L+1$ 个测站；当 $P=1,2$ 时，两者相等。远处测站对本身仍给出有效证书。

为求显式的小间距主项，记 $d=d(P)$ 及 $S_k=\sum_{j=0}^{k}c_j$，后者适用于 $0\le k<d$。系数和为零消去了目标 Gram 矩阵的常数部分。在测站 $k$ 与 $k+1$ 之间作切分，将 $i,j$ 分开当且仅当它们分处两侧。因此

$$
\sum_{i,j=0}^{d}c_ic_j|i-j|
=2\sum_{k=0}^{d-1}\left(\sum_{i\le k}c_i\right)
                          \left(\sum_{j>k}c_j\right)
=-2\sum_{k=0}^{d-1}S_k^2.
$$

在这个固定有限窗口上使用 (1)，得到

$$
c^TG^{(d+1)}c
=\frac{\Delta}{M}\log\frac1\Delta\sum_{k=0}^{d-1}S_k^2+O_P(\Delta).
\tag{23}
$$

至少一个前缀和非零：若全部为零，则 $c_0,\ldots,c_{d-1}$ 全为零；再结合它们与 $c_d$ 的总和为零，将与首一性矛盾。因此 (22) 给出

$$
\liminf_{\Delta\downarrow0}
\frac{E^{\mathrm{arb}}_{P,d(P)+1}(\Delta)}{\Delta\log(1/\Delta)}
\ge\frac{\sum_{k=0}^{d(P)-1}S_k^2}{M D_P}>0.
\tag{24}
$$

这也适用于平稳误差。当 $P=3$ 时，

$$
Q_3(z)=(z-1)(z+1)(z^2+z+1)=z^4+z^3-z-1,
\quad c=(-1,-1,0,1,1),
$$

$$
(S_0,S_1,S_2,S_3)=(-1,-2,-2,-1),\quad
\sum S_k^2=10,\quad D_3=4^2-4=12.
$$

五测站秩证书的主项系数为 $5/(6M)$。针对该目标的精确误差 (20) 具有更大的系数 $1/M$。两者都涉及五个测站，但平稳类在三个测站上就已首次被排除，任意相位类则在四个测站上首次被排除。由此可区分秩的锐利性、精确极小极大误差与目标阈值。

### 最大秩的原生实现 {#sec-ou-native-rh-period-cap-rank-attainment}

对每个 $p\in\{2,\ldots,P\}$，使用 (3) 中精确标记的 $p$ 拍脉冲，赋予正的组权重及均匀相位。利用全局互异的私有素数，把全部组放在一张表中。非恒定脉冲本身已提供零频率，所以当 $P\ge2$ 时不需要周期一组。

直接计算其谱：设一个 $p$ 周期观测处处等于 $x=i$，但有一个例外值 $y=j$ 出现在位置 $a$。采用 Fourier 归一化 $\widehat Y_b=p^{-1}\sum_{n=0}^{p-1}Y_ne^{-2\pi ibn/p}$，得到

$$
\widehat Y_0=\frac{(p-1)x+y}{p}\ne0,
\qquad
\widehat Y_b=\frac{y-x}{p}e^{-2\pi iba/p}\ne0
\quad(1\le b<p).
\tag{25}
$$

均匀相位使其未中心化 Gram 律成为 $p$ 次单位根特征标之和，各质量 $\|\widehat Y_b\|^2>0$。由 Parseval，其总和为一。因此，正组权重的混合具有正质量 $w_\lambda$，出现在**每个** $\lambda\in R_P$ 处，在该集合外则无质量。按照未中心化约定，保留零频率质量。

对 $d=d(P)$ 个连续测站及任意复系数向量 $a=(a_0,\ldots,a_{d-1})$，

$$
a^*Ha=\sum_{\lambda\in R_P}w_\lambda
              \left|\sum_{n=0}^{d-1}a_n\lambda^n\right|^2.
$$

若此式为零，则次数至多为 $d-1$ 的多项式在 $d$ 个互异点上消失，所以所有系数均为零。等价地，求值矩阵是行列式非零的方形 Vandermonde 矩阵。因此，$H$ 在 $d(P)$ 个测站上正定，普适秩上界可达。对于 $P=1$，单点恒等行提供秩一。这些都是具有精确标记返回的原始原生历史，包含双拍脉冲的边界情形。它们在所述整数规则模型内证明锐利性，不声称在这 $d(P)$ 个测站上匹配冻结目标。

:::

## 上限 41 时的有限跨度比较 {#sec-ou-native-rh-period-cap-finite-span}

上述小间距阈值固定周期上限，再令间距趋于零。在同一平稳原生模型中固定 $P=41$，也可以比较正跨度 $T=41\Delta$ 上的精确观测。此时应区分同一张门表的可达性、所有原生门表合在一起的可达性，以及只保留谱质量非负与频率支撑约束的傅里叶放宽。

**同一张门表。** 一张 1,929 行有序门表在 $[5.46\cdot10^{-9},0.000266096]$ 内精确匹配 22 站，在 $[0.00065715,0.0071]$ 内精确匹配 23 站，并在这两个窗口分别排除下一站数。全初态排除利用各原生字母对奇素数赋值的保持、完整回返的赋值平衡及行优先级，证明每个非恒定回返都只在某一个门块内循环，再在有理固定空间上检验对称滞后型。整个原生类也在第一个窗口排除 23 站。第二个窗口中，$0.00620$ 右侧直至 $0.0071$ 的排除延伸属于这张固定表。[固定表的首个匹配界和精确回放](https://github.com/the-omega-institute/trureturing-experiments/blob/a5c194e4d7ece0efbfa56c20b76a0286957978c6/experiments/omega-native-cap41-fourier-boundary/common-table-first-matches.md) · [24 站固定表排除](https://github.com/the-omega-institute/trureturing-experiments/blob/a5c194e4d7ece0efbfa56c20b76a0286957978c6/experiments/omega-native-cap41-fourier-boundary/fourier24.md)

**傅里叶放宽与全类原生可达性。** 放宽类的 24 站首次精确匹配跨度 $\tau_{24}$ 在 $(0.006212,0.006214)$ 内。它是该区间内三角分离式作用于算术目标所得函数的唯一零点。恰在零点，放宽匹配要求两对 41 阶频率具有正质量，但原生回返若在这些频率上有质量，也必须有一部分质量落在支撑面之外。带上这条约束，分离延伸到 $\tau_{24}+\eta/10^7$，其中 $\eta=(4\cdot41^2)^{-80}$。另一张 529 行原生门表在 $[0.0103999,0.0104001]$ 匹配 24 站。它用原始整数守卫检查全部 528 个带标签相位，闭区间上的相位混合权重严格为正。全原生类的 24 站首次匹配下确界因此严格落在 $(\tau_{24}+\eta/10^7,0.0103999)$，确切值和是否取到仍开放。[傅里叶临界点与原生分离](https://github.com/the-omega-institute/trureturing-experiments/blob/a5c194e4d7ece0efbfa56c20b76a0286957978c6/experiments/omega-native-cap41-fourier-boundary/fourier24.md) · [原生见证与精确回放](https://github.com/the-omega-institute/trureturing-experiments/blob/a5c194e4d7ece0efbfa56c20b76a0286957978c6/experiments/omega-native-cap41-fourier-boundary/native24-match.md)

## 范围与有限重放 {#sec-ou-native-rh-period-cap-replay}

对每个固定上限，证明只使用有限多个原生字、素数地址、Fourier 系数和目标滞后。小间距常数可以依赖该上限。上述估计既不交换 $\Delta\downarrow0$ 与 $P\to\infty$，也不给出关于 $P$ 一致的间距范围。对于任意相位及 $P\ge9$，介于 $P+1$ 与 $d(P)+1$ 之间的精确连续阈值在这里仍未确定。

[不可变的独立 Rust 重放源码](https://github.com/the-omega-institute/trureturing-experiments/blob/79228118f70b2c87af69556c0654f08b436b698a/experiments/omega-native-rh-period-cap/period-cap-replay.rs) 对上限不超过 40 的线性区间与圆周块窗口作计数；对上限不超过 8 的所有区间模式的全部相位，执行字面上的有序整数表，并跟踪两个精确标记周期；对上限不超过 30 的情形检查整系数分圆整除关系和前缀和恒等式，对上限不超过 100 的情形检查端点余数，并检查小上限极小极大构造的精确有理数样例。

这些是源重放的有限范围，并非本章新执行的计算。任意固定上限的平稳阈值及渐近比较来自书面证明。冻结 Lean 输入提供完整核、正归一化、经典 RH 及严格目标 Gram 定理；本文两个新结果均不声称已有匹配的 Lean 验证。

[有限测站原生 Gram 约束](appendix-a-native-rh-finite-stations.md) 研究单一原生准备，提供另一种有限测站比较。这里的上限针对完整标记整数返回，并允许一张表上的混合，因此目标阈值与普适秩阈值都针对这一精确类别陈述。

[frozen-rh]: https://github.com/the-omega-institute/trureturing/blob/8e1644d356dc1d98fd9242d515babf316b3d4c58/D5/S3/Zeros/GRH.lean#L18
