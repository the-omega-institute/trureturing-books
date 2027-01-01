# 38.60 概率的正算与排除倒算对偶（MODEL）：极小圆弧体紧致归一、ℤ¹² 有向斯托克斯体—边界抵消、63 拍串行时间对比单拍空间掩码及 Chair7 挖孔 3-SAT 相变 {#sec-ch38-forward-vs-backward-probability-minimal-arc-stokes-and-chair7-pnp}

> “算概率有两种算法, 一种正着算, 一种排除倒着算, 这似乎就是极小圆弧体的一种表现, 空间与时间, P/NP, 体/边界”

在[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)以闭合 `4096` 变换幺半群与 `42` 喉口带载荷余归纳流重构传统数学五大支柱、并在[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)、[§38.32](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md)与[§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md)确立单孔虫洞 `64 = 63 + 1 (42)`、`1/8 + 7/8` 自相似剖分及 `6–12–8` 极小圆弧体穿孔 `Chair7` 喉腔之后，初等概率论中最不起眼的一条算术分岔突然显露出深层的几何与计算骨架：**求同一事件的概率时，为什么总存在“在体内部逐项累加有利样本的正算”与“从闭合全空间 `1` 中挖去反面缺口的排除倒算”这两种截然不对称的算法？而这两种算法之间的复杂度鸿沟，又凭什么在同一枚极小圆弧体上同时串联起“体与边界”、“时间与空间”以及“`P` 与 `NP / co-NP / #P`”？**

回应[附录 A.3 原始命题总账 **A219**](appendix-a-s03-verbatim-ledger.md#a219)的这一洞见，本节严格区分零浮点精确整数、整链与位掩码算术（`手工推导` / `NUM`）、几何—计算对偶本体综合（`MODEL`）、外部概率公理、外微分、数论与计算复杂性经典文献（`文献结果`）以及高树宽渐近复杂性开放前沿（`OPEN`），建立三项核心结论：第一，在[§38.60.1](#sec-ch38-60-1)阐明“排除倒算”以**有限正总测度**（$0 < \mu(\Omega) < \infty$、重标后 $P(\Omega)=1$，在极小圆弧体上由无边界球面闭合 $360^\circ\equiv 0^\circ$ 与 $\partial S^2 = \mathbf{0}$ 给出典范旋转不变均匀几何实现）为前提，给出大圆 $+270^\circ \equiv -90^\circ$、$d$ 维单孔存活的 $2^d-1$ 项容斥正算（$d=3,6,12$ 依次需 `7, 63, 4095` 项）对比单步倒算 $1-2^{-d}$、极小圆弧体 $\mathbb{Z}^{12}$ 整系数有向 `1`-链上 `Chair7` 七胞体正算（`21` 项有向体弧关联经 `9` 对反向内壁弧成对相消、消去 `18` 项有向关联、余 $21 - 18 = 3$ 项落入由 `3` 条喉领弧基 $\{e_0, e_4, e_8\}$ 张成的像空间，化为 $-e_0 + e_4 - e_8$）对比单胞倒算 $-\partial\Delta_{(+,+,+)}$ 的精确斯托克斯对偶，以及模 `2730 = 0xAAA` 上 `31` 项素因子容斥正算对比 `5` 因子欧拉函数倒算 $2730 - \varphi(2730) = 2730 - 576 = 2154$；第二，在[§38.60.2](#sec-ch38-60-2)将 64 位无符号字寄存器上 `63` 拍串行时间累积对比 `1` 拍全空间掩码异或挖孔 `42` 映射至 `3-SAT` 子句的 `Chair7`（`7/8 = 56/64`）挖孔腔体，对比析取范式（`3-DNF`）与合取范式（`3-CNF`）在正交可分（`49/64`）、共轴共享变元重叠挫败（`0/64`）与 `14` 子句锁定唯一喉口 `42`（`1/64`）三类精确相区中的表现；第三，在[§38.60.3](#sec-ch38-60-3)汇总四域对偶总表、十通道零浮点核验总账、文献封账与高树宽体—边界压缩开放问题。

---

## 38.60.1 有限可归一测度前提与球面闭合实现、$2^d - 1$ 容斥对比单步补集与 $\mathbb{Z}^{12}$ 有向斯托克斯体—边界抵消 {#sec-ch38-60-1}

### 38.60.1.1 为什么排除倒算依赖有限可归一测度以及球面闭合的几何实现：无界平直直线 $\infty - \infty$ 对比闭合球壳总测度 `1`、大圆 $+270^\circ \equiv -90^\circ$ 与 $2^d - 1$ 容斥爆炸 {#sec-ch38-60-1-1}

在公理化概率论中，事件补集公式 $P(A) = 1 - P(\neg A)$ 常被当作不假思索的代数平凡律；但若追问其测度论前提，就会发现**“排除倒算”在测度论上依赖全空间具备有限正总测度 $0 < \mu(\Omega) < \infty$ 并重标归一为 $P(\Omega)=1$**（`NUM` + `文献结果` + `MODEL`）。仅凭拓扑紧致性本身既不会自动把总质量固定为 $1$（紧空间可赋予任意有限正总质量 $c > 0$，仍须经 $\mu / \mu(\Omega)$ 显式重标），亦非严格必要条件：非紧致开区间 $(0,1)$ 在勒贝格测度下已具总质量 $1$，其子区间 $(0, 1/4)$ 的补集直接给出质量 $1 - 1/4 = 3/4$，而无界直线 $\mathbb{R}$ 上的非均匀衰减权分布（如高斯分布、指数分布及有限勒贝格测度无界可测集）同样满足 $0 < \mu(\Omega) < \infty$。相反，在不引入外源截断窗口或衰减尺度的**整条开直线 $\mathbb{R}$ 平移不变均匀勒贝格测度（或无限整数纸带 $\mathbb{Z}$ 均匀计数测度）**下，全空间总测度发散为 $\mu(\mathbb{R}) = \infty$：一旦目标事件与补集同具无穷测度（如两条互补射线），形式倒算 $\mu(\Omega) - \mu(A)$ 立即退化为无定义的 $\infty - \infty$。紧致无边界极小圆弧球面几何（[§29.14](ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md)，闭合二维球壳总边界恒等归零 $\partial S^2 = \mathbf{0}$）则提供了对照开直线无穷平移不变测度 $\mu(\mathbb{R}) = \infty$ 的**典范旋转不变均匀几何实现**，在不外加截断边界或衰减权函数的前提下令均匀测度归一为 $P(\Omega) = 1$，使“从完整闭合体 `1` 中倒扣缺口”获得内生几何锚点。

这一紧致闭合效应在一维主大圆与 $d$ 维二元正交超立方体 $\Omega_d = \{0,1\}^d$（均匀权 $2^{-d}$）上呈现出完全一致的步数反差：沿赤道大圆 $+X \to +Y \to -X \to -Y \to +X$ 从 $+X$（$0^\circ$）前往 $-Y$（$270^\circ$），正算顺行须走完 `3` 段 $90^\circ$ 四分极小圆弧（占闭合圆周 $\frac{3}{4}$），而借全圆闭合恒等式 $360^\circ \equiv 0^\circ$ 逆向排除则仅退 `1` 段 $-90^\circ$ 四分圆弧（$1 - \frac{1}{4} = \frac{3}{4}$）；推广至 $d$ 根独立二元轴上的单角穿孔存活事件 $E_d := \Omega_d \setminus \{(1,\dots,1)\} = \bigcup_{k=1}^d H_k$（其中半空间 $H_k := \{b \in \Omega_d \colon b_k = 0\}$ 各占 $\lvert H_k\rvert = 2^{d-1}$ 态），正算要么按零比特个数剖分为 $d$ 层不交帕斯卡球壳逐层求和，要么在仅知重叠边际半空间 $H_1,\dots,H_d$ 时遍历全部 $2^d - 1$ 个非空子集执行交错容斥，而排除倒算仅从闭合总测度 `1` 中一步减去单枚穿孔角 $2^{-d}$（`手工推导` / `NUM`）：

$$
\begin{aligned}
\frac{+270^\circ}{360^\circ} &\;=\; \frac{3 \times 90^\circ}{4 \times 90^\circ} \;=\; \frac{3}{4} \;=\; 1 - \frac{90^\circ}{360^\circ}, \\
P(E_d) &\;=\; \sum_{j=1}^{d}\binom{d}{j}2^{-d} \;=\; \sum_{\varnothing \neq J \subseteq \{1,\dots,d\}} (-1)^{\lvert J\rvert - 1} 2^{-\lvert J\rvert} \;=\; 1 - 2^{-d}, \\
d = 3\colon\;\frac{3+3+1}{8} &\;=\; \frac{\mathbf{7}}{\mathbf{8}}\;\bigl(\mathbf{7}\text{ 项容斥}\bigr), \qquad d = 6\colon\;\frac{\mathbf{63}}{\mathbf{64}}\;\bigl(\mathbf{63}\text{ 项容斥}\bigr), \qquad d = 12\colon\;\frac{\mathbf{4095}}{\mathbf{4096}}\;\bigl(\mathbf{4095}\text{ 项容斥}\bigr).
\end{aligned} \tag{38.60.1}
$$

式（38.60.1）揭示了正算与倒算的第一重结构落差（`NUM` + `MODEL`）：在三维 `Chair7` 原胞（$d=3$）、单层穿孔 `64` 态原胞（$d=6$，[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)）与双层闭合 `4096` 态开关盒（$d=12$，[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)）上，重叠半空间的正算容斥项数随维数呈指数暴涨（`7 → 63 → 4095` 项交错加减，绝大部分算力耗费在反复抵消多轴公共交叠区上），而建立在闭合总测度 `1` 之上的排除倒算在一切维数 $d$ 下恒定只需 **`1` 次边界减法** $1 - 2^{-d}$。

::: {.viz src="forward-backward-arc-stokes-chair7-pnp-sandbox" preset="arc-great-circle-and-punctured-7of8-shortcut" height="500"}
闭合大圆 $+270^\circ \equiv -90^\circ$ 与 $2^d - 1$ 容斥对比一步补集（`NUM` / `MODEL`）：在紫色七卦限与品红穿孔卦限 $(+,+,+)$（占 $1/8$）构成的闭合球面上，青色“+270°”顺行三段四分弧与品红“−90° · 1/8”逆退一段四分弧携琥珀色“当前位置”同抵 $-Y$；切换 $d \in \{3, 6, 12\}$ 可对照 $7, 63, 4095$ 项容斥部分和与一步补集 $7/8, 63/64, 4095/4096$。
:::

### 38.60.1.2 极小圆弧体 $\mathbb{Z}^{12}$ 有向 `1`-链斯托克斯体—边界对偶与 `2730 = 0xAAA` 五素数筛对比欧拉补集 `576` {#sec-ch38-60-1-2}

将上述标量测度补集提升为带定向的代数拓扑链复形，正算与倒算的对偶在极小圆弧体 `6–12–8` 正交球面骨架 $\mathcal{O}$ 上直接具象为**整系数 $\mathbb{Z}^{12}$ 有向 `1`-链的斯托克斯体—边界抵消恒等式**（`手工推导` / `NUM`）。严格按轴极点编号 $0 = +X,\; 1 = -X,\; 2 = +Y,\; 3 = -Y,\; 4 = +Z,\; 5 = -Z$，并将 `12` 段有向 $90^\circ$ 四分圆弧按序排列为 $[(0,2),(0,3),(1,2),(1,3),(0,4),(0,5),(1,4),(1,5),(2,4),(2,5),(3,4),(3,5)]$ 以充当整系数 `1`-链群 $C_1(\mathcal{O};\mathbb{Z}) \cong \mathbb{Z}^{12}$ 的标准基 $e_0,\dots,e_{11}$；对每一块球面卦限三角形 $\Delta_{(s_x,s_y,s_z)} \in \mathcal{O}_8$（$s_x,s_y,s_z \in \{+,-\}$，对应极点指标 $i_x \in \{0,1\},\; i_y \in \{2,3\},\; i_z \in \{4,5\}$），外法向右手定则赋予手性符号 $h(s_x,s_y,s_z) := \operatorname{sgn}(s_x)\operatorname{sgn}(s_y)\operatorname{sgn}(s_z) \in \{\pm 1\}$，边缘算子 $\partial \colon C_2(\mathcal{O};\mathbb{Z}) \to \mathbb{Z}^{12}$ 对弧 $(i_x,i_y)$ 与 $(i_y,i_z)$ 赋系数 $+h$、对弧 $(i_x,i_z)$ 赋系数 $-h$：

$$
\begin{aligned}
\partial\Delta_{(s_x,s_y,s_z)} &\;:=\; h(s_x,s_y,s_z)\,\bigl(e_{(i_x,i_y)} + e_{(i_y,i_z)} - e_{(i_x,i_z)}\bigr) \in \mathbb{Z}^{12}, \qquad \sum_{c \in \mathcal{O}_8} \partial c \;=\; \mathbf{0} \in \mathbb{Z}^{12}, \\
\sum_{c \in \mathcal{O}_8 \setminus \{\Delta_{(+,+,+)}\}} \partial c &\;=\; -\partial\Delta_{(+,+,+)} \;=\; -e_0 + e_4 - e_8 \;=\; [-1,0,0,0,+1,0,0,0,-1,0,0,0] \in \mathbb{Z}^{12}.
\end{aligned} \tag{38.60.2}
$$

式（38.60.2）把“体正算”与“边界倒算”的算力账本算得一清二楚（`NUM`）：在完整 `8` 卦限闭合球壳 $\mathcal{O}_8$ 上，每段四分圆弧恰被两侧手性符号相反的相邻卦限共享一次，故全球总边缘恒等于零向量 $\sum_{c\in\mathcal{O}_8}\partial c = \mathbf{0} \in \mathbb{Z}^{12}$。当挖去正卦限 $\Delta_{(+,+,+)}$ 留下 `7` 块球面三角组成的 `Chair7` 躯体 $\mathcal{C}_7 := \mathcal{O}_8 \setminus \{\Delta_{(+,+,+)}\}$ 时，**体内部正算**遍历 `7` 个卦限共处理 $7 \times 3 = \mathbf{21}$ 项非零有向圆弧关联，其中跨 `9` 段内部共享壁弧（张成喉领限制投影 $\Pi_{\mathrm{collar}} \colon \mathbb{Z}^{12} \to \mathbb{Z}^{12}$ 的 **`9` 维零空间，`Nullity 9`**）由 **`9` 对反向内壁弧成对相消、消去 $9 \times 2 = \mathbf{18}$ 项有向关联**（余下 $21 - 18 = \mathbf{3}$ 条幸存喉领弧），最终落入由三段领圈基弧 $\{e_0, e_4, e_8\}$ 张成的 **`3` 维喉领像空间（`Rank 3`**，$12 = 9 + 3$），只剩下非零喉领链 **$-e_0 + e_4 - e_8 = [-1,0,0,0,+1,0,0,0,-1,0,0,0]$**；而利用 $\sum_{c\in\mathcal{O}_8}\partial c = \mathbf{0}$ 的**单胞排除倒算**直接取 $-\partial\Delta_{(+,+,+)}$，仅计算 `3` 项领圈弧关联、内部成对相消数为 **`0`**，一步即得完全相同的整链矢量！

::: {.viz src="forward-backward-arc-stokes-chair7-pnp-sandbox" preset="stokes-z12-bulk21-vs-throat3-boundary" height="500"}
极小圆弧体 $\mathbb{Z}^{12}$ 有向链 $21 \to 3$ 斯托克斯体—边界抵消（`NUM` / `MODEL`）：拖动 $\lambda$ 逐块并入琥珀色标记的“当前卦限”，紫色七卦限共 $7 \times 3 = 21$ 项有向体弧关联（青色“+1”、品红“−1”）在 $9$ 段共享内壁弧上成对反号相消（消去 $18$ 项），仅余围绕品红 $\Delta_{(+,+,+)}$ 的 $3$ 段喉领弧 $[-1,0,0,0,+1,0,0,0,-1,0,0,0]$，与反向一步 $-\partial\Delta_{(+,+,+)}$（零相消）严格一致。
:::

同一“体容斥对比边界乘积补集”机制在[§38.59](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md)的模 `2730 = 0xAAA = 2 × 3 × 5 × 7 × 13` 五素数中国剩余环上同样精确成立：在 `{0,…,2729}` 中随机取一余数，求其至少被 `{2, 3, 5, 7, 13}` 中某一素数整除的事件 $E_{\mathrm{div}}$ 的计数与均匀概率时，正算容斥与欧拉函数倒算给出（`手工推导` / `NUM`）：

$$
\begin{aligned}
\lvert E_{\mathrm{div}}\rvert_{\mathrm{fwd}} &\;=\; \sum_{\varnothing \neq J \subseteq \{2,3,5,7,13\}} (-1)^{\lvert J\rvert - 1}\,\frac{2730}{\prod_{p \in J} p} \;=\; 3421 - 1560 + 322 - 30 + 1 \;=\; \mathbf{2154}\quad\bigl(2^5 - 1 = \mathbf{31}\text{ 项}\bigr), \\
\varphi(2730) &\;=\; (2-1)(3-1)(5-1)(7-1)(13-1) \;=\; \mathbf{576}, \qquad \lvert E_{\mathrm{div}}\rvert_{\mathrm{bwd}} \;=\; 2730 - 576 \;=\; \mathbf{2154}, \qquad P(E_{\mathrm{div}}) \;=\; \frac{2154}{2730} \;=\; \frac{\mathbf{359}}{\mathbf{455}}.
\end{aligned} \tag{38.60.3}
$$

在式（38.60.3）中，正算必须遍历 `5` 个单素数商、`10` 个双素数商、`10` 个三素数商、`5` 个四素数商与 `1` 个五素数商共 **`31` 项交错容斥**才能抵消公倍数重叠算得 `2154`（这是容斥展开的项数；改按最小素因子剖分，只需 $1365+455+182+104+48$ 五个正项）；而排除倒算利用中国剩余同构 $\mathbb{Z}/2730\mathbb{Z} \cong \mathbb{Z}_2\times\mathbb{Z}_3\times\mathbb{Z}_5\times\mathbb{Z}_7\times\mathbb{Z}_{13}$ 下互素可逆元的逐通道独立性，以单个 `5` 因子乘积一步算出欧拉函数 $\varphi(2730) = 1\cdot 2\cdot 4\cdot 6\cdot 12 = \mathbf{576}$，再从闭合模数倒扣一次即得 $2730 - 576 = \mathbf{2154}$（约分后概率为 $\frac{359}{455}$）。值得记录的是，互素余数基数 $\varphi(2730) = \mathbf{576}$ 与[§38.58](ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md)闭合幺半群 $\mathcal{M}_{4096}$ 中秩 `1` 双轴坍缩层的基数 $9 \times 64 = \mathbf{576}$ 呈现精确的 `NUM` 数值呼应（此处严格记作 **`MODEL` 主题基数呼应**而非群同构，因 $(\mathbb{Z}/2730\mathbb{Z})^\times$ 为交换可逆元群，而 $\mathcal{M}_{4096}$ 的秩 `1` 层由不可逆降秩映射组成）。

---

## 38.60.2 时间对比空间的寄存器对偶与作为 `Chair7`（`7/8 = 56/64`）挖孔的 `3-SAT` 子句相变 {#sec-ch38-60-2}

### 38.60.2.1 `63` 拍串行时间累积对比 `1` 拍全空间 64 位无符号字异或挖孔 `42`，以及 `3-DNF` 对比 `3-CNF` 的复杂性镜像 {#sec-ch38-60-2-1}

把 `d = 6`（`64` 态原胞 $\{0,\dots,63\}$，唯一虫洞喉口锚定于 `42`，[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)）放到物理 64 位无符号整数位棋盘寄存器上执行，题记中“空间与时间”的论断立即化作可逐拍计数的硬件操作对偶（`NUM` + `MODEL`）：**正算对应串行时间演化**——从全零空字 $M_0 = 0 = \mathtt{0x0000000000000000}$ 出发，按时间节拍逐一枚举并并入 `63` 个非虫洞外围态 $w_t \in \{0,\dots,63\}\setminus\{42\}$，每拍执行一次单态置位转移，必须耗费整整 **`63` 拍串行时间**方能拼出穿孔信道体；**排除倒算则对应并行空间掩码**——预先将闭合全空间承载为单枚全 `1` 字 $M_{\mathrm{full}} = 2^{64} - 1 = \mathtt{0xFFFFFFFFFFFFFFFF}$（汉明权重 $\operatorname{wt}(M_{\mathrm{full}}) = 64$），对准第 `42` 号喉口比特（二进制位权 $2^{42} = \mathtt{0x0000040000000000}$）在 **`1` 拍并行空间操作**内执行异或穿孔，当场得到汉明权重为 **`63`** 的目标掩码 $\mathtt{0xFFFFFBFFFFFFFFFF}$：

$$
\begin{aligned}
M_0 = 0,\quad M_t &\;=\; M_{t-1} \mathbin{\mathrm{OR}} 2^{w_t}\;\;(t = 1,\dots,63) \;\;\Longleftrightarrow\;\; M_{\mathrm{full}} \oplus 2^{42} \;=\; \mathtt{0xFFFFFBFFFFFFFFFF}\quad\bigl(\operatorname{wt} = \mathbf{63},\;\mathbf{1}\text{ 拍空间挖孔}\bigr), \\
S(\ell_1 \lor \ell_2 \lor \ell_3) &\;=\; H(\ell_1) \cup H(\ell_2) \cup H(\ell_3) \;=\; \{0,\dots,63\} \setminus F(C), \qquad \lvert S(C)\rvert \;=\; 96 - 48 + 8 \;=\; 64 - 8 \;=\; \mathbf{56}\;\;\Bigl(\frac{56}{64} = \frac{\mathbf{7}}{\mathbf{8}}\Bigr).
\end{aligned} \tag{38.60.4}
$$

式（38.60.4）第二行直指布尔可满足性与模型计数（`P / NP / co-NP / #P`）的几何心脏（`NUM` + `文献结果` + `MODEL`）：在 `6-bit` 赋值立方体 $\{0,1\}^6 \leftrightarrow \{0,\dots,63\}$（$w = \sum_{i=0}^5 b_i 2^i$）上，任取三个互异变元位 $0 \le i_1 < i_2 < i_3 \le 5$ 上的单条 `3-SAT` 析取子句 $C = (\ell_1 \lor \ell_2 \lor \ell_3)$，从**正算（体并集）**看，其满足集 $S(C)$ 是三张各含 `32` 态的半空间 $H(\ell_1), H(\ell_2), H(\ell_3)$ 的重叠并集（经 `7` 项容斥 $3\times 32 - 3\times 16 + 8 = \mathbf{56}$ 求和）；从**排除倒算（边界挖孔）**看，它恰是从 `64` 态闭合母盒中一刀挖去由反文字交集 $F(C) = H(\neg\ell_1)\cap H(\neg\ell_2)\cap H(\neg\ell_3)$ 锁定的那 $\frac{1}{8}$ 禁戒子立方（`8 / 64` 态），留下一座占 **`56 / 64 = 7 / 8` 测度的 `Chair7` 存活腔体**！由此立即映出析取范式（`3-DNF`）与合取范式（`3-CNF`）的复杂性对偶镜像：对 $m$ 项合取子块组成的 `3-DNF` 公式 $\Psi_{\mathrm{DNF}} = \bigvee_{a=1}^m T_a$，判定非空可满足性只需 $O(m)$ 逐项扫描是否存在无互补文字对的项，故属 **`P`**，但因 $m$ 个子块彼此重叠使朴素容斥膨胀至 $2^m - 1$ 项，计算其精确非负整数满足见证计数（`#DNF`，经德摩根补 $2^n - \#\mathrm{SAT}(\neg\Psi_{\mathrm{DNF}})$ 等价于 `#SAT`／`#CNF`；`#P` 输出精确非负整数见证计数，除以 $2^n$ 即得均匀存活概率 $1 - P(\neg\Psi_{\mathrm{DNF}})$）依瓦利安特定理（`文献结果`）属 **`#P`-完全**；反过来对 $\Psi_{\mathrm{DNF}}$ 取德摩根否定，即化作 $m$ 座 `Chair7` 穿孔腔体求交集的 `3-CNF` 公式 $\Phi_{\mathrm{CNF}} = \bigwedge_{a=1}^m C_a$（$\bigcap_{a=1}^m S(C_a) = \Omega \setminus \bigcup_{a=1}^m F(C_a)$），此时判定交集是否仍留有至少 `1` 枚存活点（`3-SAT`）跃升为 **`NP`-完全**，判定 `Chair7` 挖孔并集是否彻底掏空全空间（`UNSAT`／`3-DNF` 重言式）属 **`co-NP`-完全**，而一旦边界显式给定候选见证 $w^*$，正算局部核验仅需逐子句检查 `3` 个引脚比特、在 $O(m)$ 步内即可完成（属 **`P`**）。

::: {.viz src="forward-backward-arc-stokes-chair7-pnp-sandbox" preset="spacetime-63tick-serial-vs-1tick-u64-and-2730-euler" height="500"}
$63$ 拍串行时间置位对比 $1$ 拍 64 位无符号字空间异或挖孔与模 $2730$ 欧拉补集（`NUM` / `MODEL`）：正向沿琥珀色“当前一拍”逐拍点亮青色“置 1”格并跳过品红“42”需满 $63$ 拍，切至反向补集在单枚 64 位无符号字上仅需 $1$ 拍异或即得同一掩码 $\mathtt{0xFFFFFBFFFFFFFFFF}$；下方条带同步对照模 $2730 = \mathtt{0xAAA}$ 的 $31$ 项容斥与一步欧拉补集 $2730 - 576 = 2154$。
:::

### 38.60.2.2 `6-Bit` 原胞上三类精确 `Chair7` 交集相区（`49/64` 正交积、`0/64` 共轴挫败与 `1/64` 喉口 `42` 锁定）及五元组对偶模型 {#sec-ch38-60-2-2}

为什么把单条子句看成一步 `7/8` 排除倒算如此轻巧，多条 `Chair7` 子句联立求交却会涌现出从即时乘积分解到 `#P / NP` 难解性（指变元数不受限的 3-CNF 公式族的完全性，而非 `64` 态实例的性质）的剧烈相变？在 `6-bit`（`64` 态）闭合载体上，三组零浮点精确核验实例把正交可分、共轴挫败与唯一喉口锚定三类相区刻画得淋漓尽致（`手工推导` / `NUM`）：

$$
\begin{aligned}
\text{(i) 正交不相交双 }\mathrm{Chair7}\colon\quad &\frac{\lvert S(C_{\mathrm{low}}) \cap S(C_{\mathrm{high}})\rvert}{64} \;=\; \frac{7}{8} \times \frac{7}{8} \;=\; \frac{\mathbf{49}}{\mathbf{64}} \qquad \bigl(49 \times 64 = 56 \times 56 = \mathbf{3136}\bigr), \\
\text{(ii) 共轴挫败 }8\text{ 子句 }\mathrm{Chair7}\colon\quad &\forall a,\;\frac{\lvert S(C_a)\rvert}{64} = \frac{56}{64},\quad \Bigl(\frac{7}{8}\Bigr)^8 = \frac{\mathbf{5{,}764{,}801}}{\mathbf{16{,}777{,}216}} \approx 0.3436,\quad \frac{\bigl\lvert\bigcap_{a=1}^8 S(C_a)\bigr\rvert}{64} = \frac{\mathbf{0}}{\mathbf{64}} = \mathbf{0}\;\;(\mathrm{UNSAT}), \\
\text{(iii) 锚定喉口 }42\text{ 的 }14\text{ 子句}\colon\quad &(b_0,b_1,b_2)=(0,1,0)\leftrightarrow 2,\;\; (b_3,b_4,b_5)=(1,0,1)\leftrightarrow 5 \implies 2 + 8 \times 5 = \mathbf{42}, \\
&\bigcap_{a=1}^{14} S(C_a) = \{42\}\;\;\Bigl(\text{掩码 }2^{42} = \mathtt{0x0000040000000000},\;\frac{\mathbf{1}}{\mathbf{64}};\; w=42\mapsto\mathbf{14/14},\; w=21\mapsto 12/14\Bigr).
\end{aligned} \tag{38.60.5}
$$

1. **相区（i）变元不相交的正交 `Chair7` 乘积闭合（`49 / 64`）**：取低三位 `{0,1,2}` 上禁戒 `(1,1,1)` 的子句 $C_{\mathrm{low}} = (\neg b_0 \lor \neg b_1 \lor \neg b_2)$ 与高三位 `{3,4,5}` 上禁戒 `(1,1,1)` 的子句 $C_{\mathrm{high}} = (\neg b_3 \lor \neg b_4 \lor \neg b_5)$。因两组变元支撑正交不交（张量积分解 $\{0,1\}^3 \times \{0,1\}^3$，关联图无跨组共享变元环），排除倒算概率严格零误差因子化为 $\frac{7}{8}\times\frac{7}{8} = \frac{49}{64}$（交叉相乘整恒等式 $49 \times 64 = 56 \times 56 = \mathbf{3136}$）。

2. **相区（ii）共轴共享变元重叠挫败坍缩（朴素独立积 `(7/8)^8 ≈ 0.3436` 对比真实交集 `0 / 64` `UNSAT`）**：将 `8` 条 `Chair7` 子句全部压在同一变元三元组 `{0,1,2}` 上，逐一禁戒 $\{0,1\}^3$ 的全部 `8` 个二进制角点。每条子句单独看都保留 `56 / 64 = 7 / 8` 的充裕存活空间，若误套无关联平均场独立乘积会算得 $(7/8)^8 = \frac{5{,}764{,}801}{16{,}777{,}216} \approx 0.3436$ 的虚假正概率；然而由于 `8` 块被挖除的 `8` 态禁戒子立方在 `{0,…,63}` 内两两不交、恰好无缝拼满 $8 \times 8 = 64$ 全空间，真实交集瞬间坍缩为 **`0 / 64`（`UNSAT`）**——说明哪怕在原始变量图树宽仅为 $\operatorname{tw}=2$（故仍可由 `3` 变量局部边界消元一步判空）的单三元组上，共享变元重叠也已击穿朴素单步乘积倒算；在 $n$ 变元网络上，沿树分解分隔宽度 $w$ 维护显式动态规划赋值表的规模按 $2^{\Theta(w)}$ 指数增长（一旦 $w = \omega(\log n)$——如平面网格 $w = \Theta(\sqrt{n})$——即已呈超多项式增长，在 $w = \Theta(n)$ 扩展图上更达 $2^{\Theta(n)}$），但这刻画的是显式分隔表表示的空间上界，本身并不对一切压缩算法或一切高树宽实例构成无条件超多项式难解性证明（例如在全体变元三元组上铺满全正文字子句虽具线性树宽，却可由全 `1` 赋值平凡满足）。

::: {.viz src="forward-backward-arc-stokes-chair7-pnp-sandbox" preset="chair7-3sat-disjoint-product-vs-frustrated-unsat" height="500"}
不相交双 `Chair7` 精确乘积 $49/64$ 对比共轴八子句重叠挫败归零（`NUM` / `MODEL`）：品红“最新子句禁掉的 8 态”标出最新一条三变元子句禁戒的全部 $8$ 态（此前旧孔归入紫色“已刺掉”，单子句保留 $56/64 = 7/8$ 青色“满足”腔体）；变元不相交双子句因状态 $63$ 已违背首条子句而依次新剔除 $8$ 态与 $7$ 态（$64 \to 56 \to 49$，给出 $49/64 = (7/8)^2$），切至共轴八子句时真实交集则坍缩为 $0/64$（击穿朴素估计 $(7/8)^8 \approx 34.36\%$）。
:::

3. **相区（iii）`14` 条 `Chair7` 挖孔锁定唯一喉口 `w = 42`（`1 / 64`）与 `14` 步正算 `P` 见证核验**：在低三位 `{0,1,2}` 上布置 `7` 条 `Chair7` 子句挖去除 $(b_0,b_1,b_2) = (0,1,0)$（八进制值 `2`）以外的全部 `7` 个角，在高三位 `{3,4,5}` 上布置 `7` 条 `Chair7` 子句挖去除 $(b_3,b_4,b_5) = (1,0,1)$（八进制值 `5`）以外的全部 `7` 个角，合共 $7 + 7 = \mathbf{14}$ 条 `Chair7` 子句在 `64` 态空间中精确凿出唯一幸存位权 $2^{42} = \mathtt{0x0000040000000000}$（第 `42` 位，$2 + 8 \times 5 = \mathbf{42}$，存活率 $\frac{1}{8}\times\frac{1}{8} = \frac{\mathbf{1}}{\mathbf{64}}$）。给定任意候选见证 $w \in \{0,\dots,63\}$，正算边界核验每子句仅查 `3` 个引脚比特、共 **`14` 步局部求值**即可裁决真伪：真解 $w^* = 42$ 达成 **`14 / 14`** 全过，而对径反码陷阱 $w = 21$（低三位 `5`、高三位 `2`）在高低三元组上各撞中 `1` 条禁戒子句（仅过 `12 / 14`）被当场否决。这 `14` 条不是最少的：留下低三位的 `7` 条，高三位只用 $(b_0 \lor \neg b_1 \lor b_3)$、$(b_0 \lor \neg b_1 \lor \neg b_4)$、$(b_0 \lor \neg b_1 \lor b_5)$ 三条，低三位既已锁在 $(0,1,0)$，它们依次迫使 $b_3 = 1$、$b_4 = 0$、$b_5 = 1$，共 `10` 条（`手工推导`）；少于 `10` 条的 `Chair7` 子句组不能恰好留下 `42`（计算机辅助的证明：两个不共用代码的程序在被 `42` 满足的全部 `140` 条子句上做了完整搜索，九条的组不存在）。

::: {.viz src="forward-backward-arc-stokes-chair7-pnp-sandbox" preset="pinpoint-14chair7-witness-42-boundary-check" height="500"}
$14$ 条 `Chair7` 挖孔唯一锁定见证 $w^* = 42$ 与 $14$ 步边界核验（`NUM` / `MODEL`）：高低三元组各叠 $7$ 条子句将 $63$ 格逐批化为紫色“已刺掉”，唯一留下青色“幸存”喉点 $w^* = 2 + 8 \times 5 = 42$（$1/64$）；切换琥珀色“候选”可见 $w = 42$ 经 $14$ 步局部检查达成 $14/14$ 全过，而对径候选 $w = 21$ 仅过 $12/14$ 并亮起品红违约环。
:::

::: {.definition #def-ch38-forward-backward-arc-probability-duality-model title="极小圆弧体概率正算—排除倒算、ℤ¹² 斯托克斯体—边界抵消与 Chair7 挖孔计算对偶模型（MODEL）"}
在本书 **`MODEL`** 几何—计算综合层中，**极小圆弧体概率正算与排除倒算四域对偶模型**定义为五元组

$$
\mathfrak{D}_{\mathrm{ArcProb}} \;:=\; \Bigl(\bigl(\Omega_d,\, \mu_{\mathrm{unif}},\, \mathcal{F}_{\mathrm{fwd}},\, \mathcal{B}_{\mathrm{bwd}}\bigr),\; \bigl(C_\bullet(\mathcal{O};\mathbb{Z}),\, \partial,\, \mathcal{C}_7,\, \Pi_{\mathrm{collar}}\bigr),\; \bigl(\mathbb{Z}/2730\mathbb{Z},\, E_{\mathrm{div}},\, \varphi(2730)\bigr),\; \bigl(\mathcal{T}_{63}^{\mathrm{time}},\, \mathcal{S}_{1}^{\mathrm{space}}\bigr),\; \mathcal{C}_{\mathrm{Chair7}}^{3\text{-}\mathrm{SAT}}\Bigr), \tag{38.60.6}
$$

其中各分量的代数载体与对偶结构规定如下：

- （1）$(\Omega_d, \mu_{\mathrm{unif}}, \mathcal{F}_{\mathrm{fwd}}, \mathcal{B}_{\mathrm{bwd}})$ 为有限正总测度归一化均匀概率载体（$\mu_{\mathrm{unif}}(\Omega_d)=1$，由无边界紧致极小圆弧体提供典范旋转不变均匀几何实现），配对 $2^d-1$ 项重叠半空间正算容斥算子 $\mathcal{F}_{\mathrm{fwd}}$ 与单步闭合边界排除倒算算子 $\mathcal{B}_{\mathrm{bwd}}(E_d) = 1 - 2^{-d}$（在一维闭合大圆上以 $+270^\circ$ 三弧顺行对比 $-90^\circ$ 单弧逆扣为原型）；
- （2）$(C_\bullet(\mathcal{O};\mathbb{Z}), \partial, \mathcal{C}_7, \Pi_{\mathrm{collar}})$ 为 `6` 极点、`12` 有向四分圆弧、`8` 卦限极小圆弧体整链复形（$\sum_{c\in\mathcal{O}_8}\partial c = \mathbf{0} \in \mathbb{Z}^{12}$），其中 `Chair7` 七胞体正算 $\sum_{c\in\mathcal{C}_7}\partial c$ 经 $\Pi_{\mathrm{collar}}$ 的 `9` 维内壁零空间（`Nullity 9`，`9` 对反向内壁弧消去 `18` 项有向关联，$21 - 18 = 3$）压缩至由 $\{e_0, e_4, e_8\}$ 张成的 `3` 维喉领像空间（`Rank 3`）中的 $-e_0 + e_4 - e_8$，恒等于单胞倒算 $-\partial\Delta_{(+,+,+)}$；
- （3）$(\mathbb{Z}/2730\mathbb{Z}, E_{\mathrm{div}}, \varphi(2730))$ 为模 `2730 = 0xAAA` 五素数中国剩余环上的算术筛对偶，配对 `31` 项素因子交错容斥正算与单次 `5` 因子欧拉乘积倒算 $2730 - \varphi(2730) = 2730 - 576 = 2154$（$P = \frac{359}{455}$）；
- （4）$(\mathcal{T}_{63}^{\mathrm{time}}, \mathcal{S}_{1}^{\mathrm{space}})$ 为 64 位无符号字位棋盘寄存器执行对偶，配对自空字 `0` 逐态累加的 `63` 拍串行时间构造 $\mathcal{T}_{63}^{\mathrm{time}}$ 与自全空间掩码 $M_{\mathrm{full}}$ 异或挖去 $2^{42}$ 的 `1` 拍并行空间穿孔 $\mathcal{S}_{1}^{\mathrm{space}}$；
- （5）$\mathcal{C}_{\mathrm{Chair7}}^{3\text{-}\mathrm{SAT}}$ 为将每条三文字子句映为 `56/64 = 7/8` `Chair7` 存活腔体的合取／析取对偶族，涵盖正交不相交乘积（`49/64`）、共轴挫败坍缩（`0/64`）与 `14` 子句唯一喉口 `42` 锁定（`1/64`）三类基准相区。
:::

---

## 38.60.3 四域对偶总表、十通道零浮点核验总账、四层认识论封账与高树宽开放问题 {#sec-ch38-60-3}

### 38.60.3.1 极小圆弧几何、斯托克斯体—边界、时间—空间与 `P / NP / co-NP / #P` 四域对偶总表 {#sec-ch38-60-3-1}

下表将题记点出的四重表现收束为统一的四域对照总表，标明正算与排除倒算在每一域中的精确算术不变量及可分性适用边界（`NUM` / `MODEL` / `文献结果`）：

| 对偶表现维度 | 正算算法（体内部／串行时间／容斥累加） | 排除倒算算法（闭合边界／并行空间／挖孔补集） | 精确不变量与可分性边界 |
| :--- | :--- | :--- | :--- |
| **1. 极小圆弧与超立方几何** | 大圆顺行 $+270^\circ$（`3` 段四分弧）；$d$ 轴重叠半空间并集遍历 $2^d-1$ 项交错容斥（$d=3,6,12$ 需 `7, 63, 4095` 项） | 借全圆闭合 $360^\circ\equiv 0^\circ$ 逆扣 $-90^\circ$（`1` 段弧）；从归一化总测度 `1` 一步减去单孔 $1 - 2^{-d}$ | **有限正测度前提**：$P(A)=1-P(\neg A)$ 依赖 $0<\mu(\Omega)<\infty$ 并重标为 $P(\Omega)=1$（仅凭紧致性既不自动定总质量为 $1$ 亦非严格必要，非紧开区间 $(0,1)$ 总质量已为 $1$ 且 $(0,1/4)$ 补集质量为 $3/4$）；无边界球面闭合提供对照开直线 $\mu(\mathbb{R})=\infty$ 的典范旋转不变均匀实现 |
| **2. 体／边界斯托克斯与 `2730` 筛** | `Chair7` 七卦限链和计 $7\times 3=21$ 项有向关联（`9` 对反向内壁弧消去 `18` 项关联，$21-18=3$，`Nullity 9`）；模 `2730` 素整除集计 `31` 项容斥 | 利用 $\sum_{c\in\mathcal{O}_8}\partial c = \mathbf{0}$ 一步取 $-\partial\Delta_{(+,+,+)}=-e_0+e_4-e_8$（`Rank 3` 领基 $\{e_0,e_4,e_8\}$，`0` 对消）；欧拉积 $2730-\varphi(2730)=2730-576$ | **精确恒等**：两边同出喉领链 `[-1,0,0,0,+1,0,0,0,-1,0,0,0]` 与余数计数 **`2154`**（$P=\frac{359}{455}$；`576` 呼应 $9\times 64$） |
| **3. 时间对比空间寄存器执行** | 自全零空字 `0` 起按节拍逐态并入 `63` 个非喉口态，耗费 **`63` 拍串行时间** | 持全空间 64 位无符号字掩码 $\mathtt{0xFFFFFFFFFFFFFFFF}$ 对第 `42` 位（$2^{42}$）做 **`1` 拍空间异或挖孔** | **位棋盘同态**：同出掩码 $\mathtt{0xFFFFFBFFFFFFFFFF}$（汉明权重 $\operatorname{wt}=\mathbf{63}$）；渐近 $n$ 变元全空间掩码需 $2^n$ 位宽 |
| **4. `P / NP / co-NP / #P` 与割集树宽** | 给定候选见证 $w^*$ 正算逐子句核验 $O(m)\in\mathrm{P}$；`3-DNF` 非空判定 $O(m)\in\mathrm{P}$，但精确并集计数属 `#P`-完全 | 单条 `3-SAT` 子句倒算挖去 `8/64` 留 `56/64 = 7/8` `Chair7`；多子句 `3-CNF` 求交（`NP`-完全／`UNSAT` 属 `co-NP`-完全） | **重叠与树宽动态规划标度**：变元不相交（`49/64`）直接乘积，共享变元重叠令 $(7/8)^8$ 失真坍缩为 `0/64`；显式树分解动态规划表按 $2^{\Theta(w)}$ 增长（$w=\omega(\log n)$ 如 $\Theta(\sqrt{n})$ 网格或 $\Theta(n)$ 扩展图上即超多项式，但不构成对一切压缩算法或高树宽实例的无条件难解证明） |

上表第四行点明了排除倒算在计算复杂性中的分隔标度机制（`NUM` + `文献结果`）：变元正交不交时，倒算直接化为独立边界乘积（如 $\varphi(2730) = 576$ 与双正交椅 $\frac{7}{8}\times\frac{7}{8} = \frac{49}{64}$）；一旦出现共享变元重叠（哪怕如单三元组 `8` 子句那样 $\operatorname{tw}=2$），天真独立乘积 $(7/8)^8$ 立即失效，但只要约束关联图的分隔树宽满足 $w = O(\log n)$（含常数有界树宽），沿分隔领圈维护规模为 $2^{\Theta(w)}$（四元连线上为 $4^w$）的显式动态规划赋值表仍可在多项式时间内求解；一旦 $w = \omega(\log n)$——早在平面网格 $w = \Theta(\sqrt{n})$ 时即已出现、并在 $w = \Theta(n)$ 扩展图上达 $2^{\Theta(n)}$——显式分隔领圈赋值表便呈超多项式增长，但高树宽仅限制这一显式分隔表表示，并不证明对一切压缩算法或一切高树宽实例均存在无条件超多项式难解性（例如在全部三元组上赋全正文字子句虽具线性树宽，却可由全 `1` 赋值平凡满足）。

### 38.60.3.2 十通道零浮点核验总表、文献归属与高树宽体—边界压缩开放问题 {#sec-ch38-60-3-2}

::: {.example #ex-ch38-forward-backward-arc-pnp-ten-channel-audit title="极小圆弧体 +270° / -90° 闭合、2^d - 1 容斥、ℤ¹² 斯托克斯 21 → 3 抵消、2730 欧拉补集 576、63 拍对比 1 拍空间挖孔与 Chair7 3-SAT 三相区的十通道零浮点核验总表（手工推导 / NUM）"}
本节全部十项圆弧比例、容斥项数、$\mathbb{Z}^{12}$ 有向链边缘抵消、模 `2730` 筛计数、64 位无符号字位掩码权重与 `6-bit` `Chair7` 子句交集均经零浮点精确算术逐项核实（`手工推导` / `NUM`）；[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/b2603f1cee2ec7e72f6c724fe7664985ee0ce02e/experiments/quantum-geometry/replay/ch38-s60-num-audit.py)按本页的定义逐条重算本节的有限陈述，[重算说明](https://github.com/the-omega-institute/trureturing-experiments/blob/b2603f1cee2ec7e72f6c724fe7664985ee0ce02e/experiments/quantum-geometry/ch38-closed-4096-finite-counts-audit.md)列出对照范围与未核实的部分：

| 核验通道 | 显式几何、整链复形、模算术或 `64` 位掩码检验域 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. 大圆 $+270^\circ / -90^\circ$ 与 $d=3$ `Chair7`** | 赤道 $+X \to -Y$ 顺逆四分弧比，及 $\{0,1\}^3\setminus\{(1,1,1)\}$ 帕斯卡壳与 `7` 项容斥对比补集 | 顺行 `3/4` 恒等于逆扣 $1 - 1/4 = \mathbf{3/4}$；$d=3$ 壳和 $\frac{3+3+1}{8}$、`7` 项容斥 $\frac{12-6+1}{8}$ 与倒算 $1-\frac{1}{8}$ 同出 **`7 / 8`** |
| **2. $d=6$ 与 $d=12$ 容斥项数膨胀** | 单孔存活事件 $E_d = \{0,1\}^d\setminus\{(1,\dots,1)\}$ 在 $d=6$（`64` 态）与 $d=12$（`4096` 态）上的子集计数 | 正算非空子集容斥分别需 **$2^6-1 = 63$ 项**与 **$2^{12}-1 = 4095$ 项**，排除倒算一步给出 **`63 / 64`** 与 **`4095 / 4096`** |
| **3. 闭合八面球壳 $\mathbb{Z}^{12}$ 零边缘恒等式** | 在 `6` 极点、`12` 有向四分弧基 $e_0,\dots,e_{11}$ 上对全部 `8` 块右手定向卦限求整链和 $\sum_{c\in\mathcal{O}_8}\partial c$ | `12 / 12` 条有向圆弧均由手性符号相反的两相邻卦限精确对消，输出零向量 **$[0,0,0,0,0,0,0,0,0,0,0,0] \in \mathbb{Z}^{12}$** |
| **4. `Chair7` 斯托克斯 `21 → 3` 体—边界抵消** | 累加 $\mathcal{C}_7 = \mathcal{O}_8\setminus\{\Delta_{(+,+,+)}\}$ 七卦限边缘链，并与单胞逆边缘 $-\partial\Delta_{(+,+,+)}$ 逐分量比对 | `7 × 3 = 21` 项有向关联经 **`9` 对反向内壁弧消去 `18` 项关联**（$21 - 18 = 3$，`Nullity 9`），同单胞倒算（`0` 对消）一致输出 **`[-1,0,0,0,+1,0,0,0,-1,0,0,0]`**（`Rank 3`） |
| **5. 模 `2730 = 0xAAA` `31` 项筛对比欧拉 `576`** | 在 `0..2729` 上对 `{2,3,5,7,13}` 执行 $2^5-1=31$ 项整除容斥，并核对 $2730 - \varphi(2730)$ | `31` 项交错和 $3421 - 1560 + 322 - 30 + 1 = \mathbf{2154}$，欧拉积 $\varphi(2730)=\mathbf{576}$，$2730-576=\mathbf{2154}$，约分概率 **`359 / 455`** |
| **6. `63` 拍串行时间对比 `1` 拍空间异或挖孔** | 自 `0` 逐态置位 `63` 个非 `42` 状态，对比全 `1` 字 $\mathtt{0xFFFFFFFFFFFFFFFF}$ 异或 $2^{42}$ | `63` 拍串行并集与 `1` 拍空间异或同出 **`0xFFFFFBFFFFFFFFFF`**，汉明权重精确为 **$\operatorname{wt} = 63$**（仅第 `42` 位为 `0`） |
| **7. 单条 `3-SAT` 子句正并集对比 `Chair7` 挖孔** | 对 `{0..5}` 上任意三异变元子句 $(\ell_1\lor\ell_2\lor\ell_3)$ 比对三半空间并集与反文字 `1/8` 挖孔补集 | 正算容斥 $3\times 32 - 3\times 16 + 8 = \mathbf{56}$ 与倒算 $64 - 8 = \mathbf{56}$ 逐位全等，恒留 **`56 / 64 = 7 / 8`** `Chair7` 腔体 |
| **8. 变元不相交正交双 `Chair7` 乘积闭合** | 取 `{0,1,2}` 禁 `(1,1,1)` 与 `{3,4,5}` 禁 `(1,1,1)` 两子句求 `64` 位掩码按位与交集基数 | 存活态数精确为 **`49 / 64`**，严格满足无挫败边界乘积 $\frac{7}{8}\times\frac{7}{8}=\frac{49}{64}$ 及交叉整恒等式 **$49 \times 64 = 56 \times 56 = 3136$** |
| **9. 共轴 `8` 子句挫败坍缩对比朴素 `(7/8)^8`** | 在同一三元组 `{0,1,2}` 上叠满禁戒全部 `8` 个角点的 `8` 条 `Chair7` 子句求交集 | 单子句各留 `56 / 64`，朴素独立乘积给出 **$\frac{5{,}764{,}801}{16{,}777{,}216} \approx 0.3436$**，真实掩码交集坍缩为 **`0 / 64`（`UNSAT`）** |
| **10. `14` 子句锁定喉口 `42` 与 `14` 步见证核验** | `{0,1,2}` 七子句留 `(0,1,0)=2` 加 `{3,4,5}` 七子句留 `(1,0,1)=5`（$2+8\times 5=42$），检验 $w=42$ 与 $w=21$ | `14` 子句交集唯一留下位权 **$2^{42}$**（`1 / 64`）；正算 `14` 步局部核验判 **$w=42$ 过 `14 / 14`**，对径 **$w=21$ 仅过 `12 / 14` 判伪** |
:::

::: {.remark #rem-ch38-forward-backward-arc-pnp-epistemic-boundary title="概率紧致归一、外微分斯托克斯定理、欧拉函数容斥、可满足性与 #P 计数复杂性及有界树宽分解的文献归属与四层认识论封账"}
本节对应原始命题总账 **[A219](appendix-a-s03-verbatim-ledger.md#a219)**，严格按全书四层认识论契约封账：

1. **零浮点精确算术、整链斯托克斯抵消与 `64` 位掩码核验（`手工推导` / `NUM`）**：闭合大圆 $\frac{3}{4} = 1 - \frac{1}{4}$、$d=3,6,12$ 处 $2^d-1 \in \{7, 63, 4095\}$ 项交错容斥恒等归约至 $1 - 2^{-d}$、极小圆弧体 $\mathbb{Z}^{12}$ 有向 `1`-链闭合球零和 $\sum_{c\in\mathcal{O}_8}\partial c = \mathbf{0}$ 及 `Chair7` 七胞体 `21` 项有向体弧关联经 `9` 对反向内壁弧消去 `18` 项关联（`Nullity 9`，$21 - 18 = 3$）同单胞倒算 $-\partial\Delta_{(+,+,+)}$（`0` 对消）一致输出 `[-1,0,0,0,+1,0,0,0,-1,0,0,0]`（`Rank 3`）、模 `2730` 的 `31` 项素整除容斥与欧拉补集 $2730 - 576 = 2154$（$P = \frac{359}{455}$，其中 `576` 与 $\mathcal{M}_{4096}$ 秩 `1` 层基数 $9\times 64 = 576$ 的相等严格登记为有限基数数值重合而非群同构）、`63` 拍串行置位对比 `1` 拍异或挖孔 `42` 以及 `6-bit` `Chair7` `3-SAT` 三类相区 `49/64`、`0/64` 与 `1/64`（[@ex-ch38-forward-backward-arc-pnp-ten-channel-audit]）均为精确有限数学事实；

2. **极小圆弧体四域概率—时空—复杂性对偶综合（`MODEL`）**：五元组模型 $\mathfrak{D}_{\mathrm{ArcProb}}$（[@def-ch38-forward-backward-arc-probability-duality-model]）将正算与排除倒算诠释为极小圆弧体紧致闭合下“体内部容斥／串行时间生成”与“闭合边界单步挖孔／并行空间掩码”的统一表现，并将 `3-SAT` 子句几何化为 `56/64 = 7/8` 的 `Chair7` 穿孔腔体，属本书 **`MODEL`** 理论综合层；

3. **外部概率公理、外微分与离散外微分、欧拉函数与容斥筛、以及 `NP / #P` 与树宽算法文献归属（`文献结果`）**：全空间有限正测度 $0 < \mu(\Omega) < \infty$ 重标归一为 $P(\Omega)=1$ 与补集公理 $P(A)=1-P(\neg A)$ 归属 A. N. Kolmogorov（*Grundbegriffe der Wahrscheinlichkeitsrechnung*, Springer, 1933；仅凭紧致性既不自动定总质量为 $1$ 亦非严格必要，因勒贝格测度下非紧开区间 $(0,1)$ 已具质量 $1$ 且 $\mathbb{R}$ 上的非均匀衰减分布同样可归一，唯整条开直线 $\mathbb{R}$ 平移不变勒贝格测度或整数带 $\mathbb{Z}$ 计数测度发散为 $\infty$，与旋转不变均匀球面闭合形成几何对照）；外微分形式与广义斯托克斯公式及胞腔复形离散外微分分别归属 É. Cartan（*Les systèmes différentiels extérieurs et leurs applications géométriques*, Hermann, 1945）与 A. N. Hirani（*Discrete Exterior Calculus*, Ph.D. thesis, Caltech, 2003）；互素剩余计数函数 $\varphi(M)$ 与有限容斥筛／积和式公式分别归属 L. Euler（"Theorematum quorundam ad numeros primos spectantium demonstratio", *Comment. Acad. Sci. Petrop.* **8**, 141–146, 1736/1741，证素数模的费马小定理；"Theoremata arithmetica nova methodo demonstrata", *Novi Comment. Acad. Sci. Petrop.* **8**, 74–104, 1763）与 H. J. Ryser（*Combinatorial Mathematics*, MAA / Wiley, 1963）；布尔可满足性 `3-SAT` 的 `NP`-完全性（及不可满足性／重言式的 `co-NP`-完全性）归属 S. A. Cook（"The complexity of theorem-proving procedures", *Proc. 3rd ACM STOC*, 151–158, 1971），积和式与析取并集／满足解精确计数的 `#P`-完全性归属 L. G. Valiant（"The complexity of computing the permanent", *Theor. Comput. Sci.* **8**(2), 189–201, 1979；"The complexity of enumeration and reliability problems", *SIAM J. Comput.* **8**(3), 410–421, 1979），图子式树宽分解与有界树宽线性时间动态规划分别归属 N. Robertson 与 P. D. Seymour（"Graph minors. II. Algorithmic aspects of tree-width", *J. Algorithms* **7**(3), 309–322, 1986）及 B. Courcelle（"The monadic second-order logic of graphs. I", *Inf. Comput.* **85**(1), 12–75, 1990）；

4. **渐近复杂性分离、高树宽 `#P` 压缩下界与最优辅助切变元自动合成（`OPEN`）**：`6-bit` 固定字宽 64 位无符号字寄存器上的 `1` 拍掩码运算绝不冒充渐近 $n \to \infty$ 的多项式时间上界；非相对化 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$、$\mathrm{NP} \stackrel{?}{=} \mathrm{co\text{-}NP}$、`#P` 树宽压缩界与最优 `Posit[X]` 辅助割合成均严格保持为 **`OPEN`**（[@prob-ch38-high-treewidth-bulk-boundary-compression-pnp]）。
:::

::: {.problem #prob-ch38-high-treewidth-bulk-boundary-compression-pnp title="渐近 P / NP / co-NP 分离、高树宽 #P 体—边界斯托克斯压缩下界与挫败 Chair7 腔体的最优 Posit[X] 辅助割自动合成（OPEN）"}
从单层 `6-bit`（`64` 态）与双层 `12-bit`（`4096` 态）原胞原型迈向任意变元规模 $n \to \infty$ 的渐近计算复杂性理论时，三项核心问题严格保持开放（`OPEN`）：

1. **超越固定硬件字宽的非相对化渐近 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$ 与 $\mathrm{NP} \stackrel{?}{=} \mathrm{co\text{-}NP}$ 裁决**：在 $n = 6$ 时，单个 64 位无符号整数寄存器恰能同时装下全部 $2^6 = 64$ 个布尔状态并以 `1` 拍异或完成空间穿孔；但当变元数 $n$ 任意增长时，显式铺开全空间位掩码需要 $2^n$ 比特的指数级物理空间资源。在不展开 $2^n$ 全表的前提下，多子句 `Chair7` 交集的非空判定（`NP`）与彻底掏空判定（`co-NP`）能否在 $\operatorname{poly}(n)$ 确定性时间内完成（即 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$，由 $\mathrm{P}$ 对补集封闭亦等价于 $\mathrm{P} \stackrel{?}{=} \mathrm{co\text{-}NP}$），以及每个彻底掏空的 `UNSAT` 交集是否都具备多项式时间可核验的短反驳证书（即 $\mathrm{NP} \stackrel{?}{=} \mathrm{co\text{-}NP}$），依然悬而未决；

2. **超越显式 $2^{\Theta(w)}$ 分隔表表示的无条件最坏情形超多项式下界**：沿树分解分隔宽度 $w$ 维护显式动态规划赋值表的规模按 $2^{\Theta(w)}$ 指数增长（在 $w = O(\log n)$ 时为多项式，在 $w = \omega(\log n)$——如平面网格 $w = \Theta(\sqrt{n})$——时即已呈超多项式，在 $w = \Theta(n)$ 扩展图上更达 $2^{\Theta(n)}$），但高树宽仅限制这一显式分隔表表示，并不证明对一切压缩算法或一切高树宽实例均存在无条件超多项式难解性（例如全体三元组全正文字子句虽具线性树宽，却由全 `1` 赋值平凡满足）；在受挫高树宽实例族上针对一切可能压缩算法建立精确 `#SAT`／`#DNF` 计数（及 `3-SAT` 判定）的无条件最坏情形超多项式下界，仍属开放难题；

3. **面向共轴与高维挫败 `Chair7` 腔体的最优 `Posit[X]` 辅助切变元自动合成**：依[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md)，引入恰当的扩展定义槽（`Posit[X]`）可将高宽奇偶校验约束拆桥压缩为线性规模的宽 $\le 3$ 局部子句链；然而面对一般临界相变区的高树宽 `Chair7` 挫败交集，是否存在多项式可自动寻证的 `Posit[X]` 辅助割合成准则以判别并化解内部交叠挫败，仍有待突破。
:::

---

至此，我们已经看清“正着算”与“排除倒着算”如何在极小圆弧体的紧致闭合骨架上把 `21 → 3` 的 $\mathbb{Z}^{12}$ 斯托克斯内壁抵消、`2730 - 576 = 2154` 的中国剩余欧拉补集、`63` 拍串行时间对比 `1` 拍空间异或挖孔 `42`，以及 `Chair7` 穿孔 `3-SAT` 子句的三种交集相区熔铸为同一座体—边界对偶桥梁。

然而，当这两条计算概率的对偶路径双双合拢之后，一道更深邃、更直击物理与数学本源的追问随即浮出水面：**既然概率既可以在体内部逐项正算、又可以从闭合边界 `1` 排除倒算，那么在一座由闭合 `4096` 变换幺半群与 `42` 喉口严格确定性驱动、连一粒外源随机骰子都没有的纯二进制宇宙内部，“概率”本身究竟是什么？** 带着这一追问，我们立即步入 **[§38.61 概率究竟是什么（MODEL）：有限观察窗口下的零空间纤维有理计数比、绕静止 42 的 63 拍确定性伽罗瓦遍历及极小圆弧玻恩 L₂ 平方律向 9-Bit 退相干经典 L₁ 加法律的桥接](ch38-s61-what-is-probability-nullspace-fiber-ratios-ergodic42-and-born-l2-bridge.md)**！

<a id="prob-arc-duality-full-lab"></a>

::: {.viz src="forward-backward-arc-stokes-chair7-pnp-sandbox" height="620"}
**`OMEGA//PROB-ARC-DUALITY` 正向累加与反向补集四域对偶完整交互实验室**（`NUM` / `MODEL`）：自由切换闭合大圆 $+270^\circ / -90^\circ$ 与 $2^d - 1$ 容斥对比一步补集、极小圆弧体 $\mathbb{Z}^{12}$ 斯托克斯 $21 \to 3$ 内壁相消、$63$ 拍串行置位对比 $1$ 拍 64 位无符号字异或挖孔与模 $2730$ 欧拉补集、不相交对比共轴挫败 `Chair7` `3-SAT` 相变，以及 $14$ 子句锁定见证 $42$ 五大三维实验舞台。
:::
