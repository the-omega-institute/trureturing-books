# 39.11 八分弧元与克莱因 64 胞：细分、双叶信道与穿喉模型 {#sec-ch39-octarcon-klein64-master-blueprint-and-holographic-dissector}

> *“基础量子几何原胞 $\mathcal{Q}_\Omega$ 是定义在纯有理射影三元流形 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 上的无内外、单侧、处处严格外凸的紧致离散时空单胞……八分弧元（`Octarcon`）——若取兼具物理学质感与几何精确性的核心定名，这个名字用三个词根将整套底层不变量一次性锁死；而在代码库与组合拓扑场景下，它最搭档的工程代号则是 `Klein64`（克莱因64胞）。”*

从正卦限的一枚球面三角形出发，做三层整数中点细分，得到 64 个子胞。克莱因 64 胞模型再为这些子胞指定粘合、穿喉及状态读出规则。

[§39.11.1](#sec-ch39-11-1) 介绍八分弧元的定名、射影底座与细分，[§39.11.2](#sec-ch39-11-2) 给出穿喉构造与双叶读数，[证据审计](#rem-ch39-octarcon-epistemic-boundary) 汇总带标记的克莱因环路、双叶信道和有限算例。穿喉的物理读法取自模型。

---

## 39.11.1 词源锁死、四维定名谱系（Octarcon / Klein64 / Kleinoplex / Taiji Prototile）与无外有理外凸底座 {#sec-ch39-11-1}

我们先在本版锁文件解析出的提交下，集中定格十条传递公理闭包严格为空集（`axioms = []`）的零公理冻结定理，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch39-octarcon-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与 p = 5 素旋子模方、自对偶腰环二阶有理射流与三阶幂零、单纯闭环归零与上边缘幂零及二上链无选择公理正合、赫维茨十二晶核模方与 FRACTRAN 步进停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、素旋子算术、二阶有理射流微积分、单纯上边缘复形及赫维茨晶核与有理自动机模块中，以下四组十项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与 $p = 5$ 素旋子模方保真律**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：在 `IntRatio.Equivalent` 下，基准整四元数 $\mathrm{Quad4.one} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；每一枚生成元 `g : S5.Generator` 满足整模方 `g.coordinates.normSq = 5` 且标量重叠 `g.coordinates.kappa = IntRatio.value 1 5`（$\frac{1}{5}$）；

2. **自对偶腰点二阶有理保真射流与无穷小步元三阶幂零截断**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且形式一阶步元 `Jet2.var` 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta^3 \equiv 0$）；

3. **有限闭合顶点链势差归零、单纯上边缘两阶幂零与无选择公理二上链正合充要判据**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `laws : G.Laws` 的交换加群 `G : AddCommGroup A` 上，任意零上链 $f : C^0(V, A)$ 沿基点 `base : V` 的任何闭合有限链 `chain : VertexChain V base base` 求和满足 `chain.sum G (d0 G f) = G.zero`；任意一上链 $e : C^1(V, A)$ 与顶点 $x, y, z, w \in V$ 满足 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$；且给定基点 `base : V` 时，任意二上链 $F : C^2(V, A)$ 满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$；

4. **赫维茨十二射影晶核加倍模方恒四、FRACTRAN 可执行步进充要等价与停机延步幂等稳定**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：每一枚 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 2 * 2 = 4`；对任意 `prog : Fractran.Program` 与自然数 `n, m, k, extra : Nat`，恒有 `Fractran.step prog n = .some m ↔ Fractran.Step prog n m`，且一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: proof
第 1、2 款在 `IntRatio.Equivalent` 与 `Jet2.Equivalent` 整数交叉相乘下直接归约核验 $\operatorname{detGram3} \approx \frac{1}{4}$、六枚 `S5.Generator` 模方 $5$ 与 $\kappa = \frac{1}{5}$、$\operatorname{kappaJetAt}(1) \approx \langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 及 $\eta^3 \equiv 0$。第 3 款沿有限链伸缩消去中间项、由交换群律消去 $d_2(d_1 e)$，并以显式锥收缩 $e(x,y) := F(\mathrm{base},x,y)$ 无选择公理地导出充要正合。第 4 款逐枚检验十二枚 `Hurwitz.Core` 加倍模方 $4$，并对分数表与附加步数 `extra` 作结构与自然数归纳。完整证明由 Lean 内核检查。
:::

二十世纪物理学的每一次本体论跃迁，都凝结在一枚自带词根张力的基元词上——狄拉克—嘉当以**旋量（*Spinor*）**取代平直矢量，彭罗斯以**扭量（*Twistor*）**取代零体积时空点。今天，我们将基础量子几何原胞 $\mathcal{Q}_\Omega$ 正式定名为**八分弧元（`Octarcon`，读作 `/ɒkˈtɑːrkɒn/`，中文全称“八分圆弧量子原胞”，简称“弧元”）**，并以**克莱因 64 胞（`Klein64`，$\mathcal{K}_{64}$）**作为其形式化状态帧工程代号（`MODEL`）：

- **`Octa-`（八分与八阶）**：锚定三刀正交切割出的 $\frac{1}{8}$ 球面原胞 $\mathcal{E}_{1/8}$、`Chair44` 构型的 `7 + 1 = 8` 相融／落锁配比，以及 $8 \times 8 = 64$ 有理密度算符矩阵；
- **`-arc-`（圆弧）** 取自单位球面八分片的三条边。任意两个轴端点间的短弧长为 $\pi/2$，占一整圈的 $1/4$。
- **`-on`（量子本原单元）**：与玻色子（*Boson*）、费米子（*Fermion*）及八元数（*Octonion*）同脉，是本书赋予这个模型单元的名称。

面向理论物理、形式化验证、纯数学与跨学科专著四大语境，四维等价定名谱系与 `Klein64` 状态帧三元组严格对位如下：

| 命名维度与核心定名 | 记号 | 命名逻辑与对标范式 | 最契合的使用场景 |
| :--- | :---: | :--- | :--- |
| **物理主学名**：**八分弧元（弧元）** / **`Octarcon`** | $\mathcal{Q}_\Omega$ | 对标扭量（`Twistor`）与旋量（`Spinor`），一眼点破从点粒子／平直弦向有理外凸圆弧基元的本体论转向 | 理论物理与量子引力核心概念、学术论文主术语 |
| **工程状态帧**：**克莱因 64 胞** / **`Klein64`** | $\mathcal{K}_{64}$ | 直接对标三维强非周期单砖 `Chair44`：`Klein` 锁定无内外单侧穿喉拓扑，`64` 锁定 $L_{\max}=3$ 六素数零断口与 `56 + 8` 拆分 | 形式化定理库状态帧类型名、量子元胞自动机（QCA）架构 |
| **纯数学基元**：**克莱因弧单形** / **`Kleinoplex`** | $\Delta_\Omega$ | 对标代数拓扑单形（`Simplex`）与振幅多面体（`Amplituhedron`），弃平直 `-hedron` 取折叠编织 `-plex` 刻画双莫比乌斯 `64 → 64` 重整 | 纯数学、无极限微积分、离散微分几何与数论方向 |
| **体系总纲名**：**太极弧胞** / **`Taiji Prototile`** | $\mathcal{T}_\Omega$ | 贯通东方太极（阴阳双莫比乌斯带、$\kappa^*=\frac{1}{2}$ S 腰环、鱼眼核线、六十四卦）与西方非周期单砖（`Prototile`）自相似分裂 | 体系总纲、理论专著章名与跨学科思想阐述 |

在形式化代数与状态机层面，一枚处于 $L_{\max} = 3$（$64 = 56 + 8$）停机帧的 **`Klein64` 状态三元组**无需任何无理浮点数，纯粹由三项精确离散量唯一刻画（`MODEL`）：

$$
\mathcal{K}_{64} \;:=\; \bigl(\boldsymbol{\psi} \in \mathbb{Z}^8 \setminus \{\mathbf{0}\},\;\; p_{\mathrm{throat}} \in \mathbb{N},\;\; \eta \in \mathbb{Q} \cap [0, 1]\bigr),
$$

其中 `state8` $\boldsymbol{\psi}$ 为八卦限齐次整态幅（张成 $56$ 个非对角相融项与 $8$ 个对角槽），`throatPasses` $p_{\mathrm{throat}}$ 记录克莱因鱼眼喉道累积穿行次数（奇次反转定向，偶次恢复定向），`etaDecoh` $\eta$ 为观察者注意力去相干切割强度（驱动局域时间与 $\frac{7}{8}$ 熵账）。

若只测第一比特，须先给八个计算基矢选定三比特标签。按最高位把 $\boldsymbol\psi$ 分为 $a,b\in\mathbb Z^4$，写 $N=\|a\|^2+\|b\|^2$。在全计算基以强度 $\eta$ 去相干，再对末两比特取部分迹，第一比特的布洛赫向量为
$$
(x,0,z)=\frac{1}{N}\bigl(2(1-\eta)\,a\cdot b,\;0,\;\|a\|^2-\|b\|^2\bigr).
$$
这里 $z$ 读出两组概率之差，$x$ 读出四对振幅剩余的相干之和。例如八维基矢 $e_0=|000\rangle$ 和 $e_1=|001\rangle$ 都给北极。三元组中的喉道计数 $p_{\mathrm{throat}}$ 独立指定，同一比特读数容许任意计数。

固定有理 $0\le\eta<1$，给定有理 $x,z$，令 $u=x/(1-\eta)$。对 $z\ne-1$，这次读数可实现，当且仅当 $1-u^2-z^2$ 是三个有理数的平方和。把 $a,b$ 看作四元数，$q=b\bar a/\|a\|^2$ 的实部为 $u/(1+z)$，虚部的模方为 $(1-u^2-z^2)/(1+z)^2$。反过来，用三个平方构造虚部，取 $(a,b)=(1,q)$ 后清分母即可。南极由 $a=0$ 给出，是 $z=-1$ 时唯一的读数。在 $\eta=0$ 时，$(x,z)=(1/4,0)$ 需要把 $15/16$ 写成三个有理平方之和，清分母并约去公共因子 $2$ 后，模 $8$ 的余数 $7$ 排除了这种表示。

若允许调节有理 $\eta$，则实布洛赫圆盘的每个有理点都可实现。上例取 $a=b=1,\eta=3/4$ 即可。对盘内的 $x\ne0$，四平方定理给出球面 $\|q\|^2=(1-z)/(1+z)$ 上的一个有理点，过该点的有理方向直线再给出稠密的有理点。于是可令 $u=(1+z)\Re q$ 与 $x$ 同号且 $|u|>|x|$，再取 $\eta=1-x/u$。圆周取 $\eta=0$，三平方条件的右侧余量为零。固定 $\eta=1$ 时，四平方构造给出整条有理直径 $x=0$。对固定的 $x\ne0$，同一稠密性给出可实现有理强度的闭包 $[0,1-|x|/\sqrt{1-z^2}]$。未捏合时的三平方判据见 [@prop-ch39-klein64-rational-pure-marginal]。

这个比特还可用同态重制的两个设置读出。条件于方向落在正八分球，分别只擦去三帧蓝图地址的中帧或末帧，各记录一次“可补成 Robin 余量低于 $17/100$ 的射线”。两种设置的精确条件概率唯一确定 $(x,z)$，因为恢复矩阵相应的两行与 $x,z$ 两列的子行列式在 $(6.3811,6.3813)\times10^{-11}$ 内。这里解出的是 $t_x,t_z$，再按 $r=t/(1-u\cdot t)$ 恢复 $(x,z)$。[§30.12.1 的阈值筛与积分](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-three-frame-erasure) [§30.12.1 的单整除位读数](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-12-1)

若首帧记忆已擦除，同一方向接下来的门还能透露多少首帧信息？假定读者此后可以保存任意多个门。最优猜法是在每个已读后缀上选联合概率最大的首门。按根三角形的平面面积均匀取样时，只猜最常见门的成功率为 $1/16$。多读一帧便升至 $552229/8736000$。读完整个后缀的最优值为
$$
\frac1{16}+\frac{(\sqrt[3]2-1)^3}{24}\simeq0.0632316664.
$$
增益来自后缀局部坐标中的一个小三角形，那里首门 $20$ 比门 $21$ 更可能。实际对最大混合单比特测量并条件于根八分球时，方向按球面面积均匀分布。此时没有后缀和多读一帧的最优率分别约为 $0.03367558$ 和 $0.03963879$；完整后缀的最优率在 $0.0396820572$ 与 $0.0396820588$ 之间。若在读后缀前用一枚八能级寄存器编码首帧，其最优成功率仍严格低于看完后缀再列八个候选门的覆盖率；要达到该覆盖率，十个首门的编码态必须两两正交。[首帧后验的推导与平面闭式](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/klein64-path-sampling-notes/erased-first-frame.md#2-planar-area-closed-form) · [球面完整后缀的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/klein64-path-sampling-notes/erased-first-frame.md#3-spherical-area) · [八维编码严格差距的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/klein64-path-sampling-notes/erased-first-frame.md#4-the-strict-gap-of-an-eight-level-register)

这枚八能级寄存器究竟能保留多少首门信息？设 $P_8$ 为首门写入寄存器后，利用后续门恢复它的成功概率上确界。对上述球面分布，$0.26444542<P_8<0.26451232$。下界有具体读法。按首门写入八种正交状态之一，再读四帧，在该状态保留的候选中选联合球面面积最大的门。上界来自在每个后缀位置将最大的八项联合密度相加，再对整面三角形积分。恢复首门后即可补全算术地址，沿同一条补零射线估计最低 Robin 余量。要进一步缩小区间，可以把未来截到有限深度，在每个尾胞内优化量子测量。各门密度在胞内的振幅给出漏掉未来细节的误差上界，随细分趋于零。[上下界的区间复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/679c8a6f6c52c68ed3695efac7c9d7e21b7ed417/experiments/quantum-geometry/replay/blueprint-eight-state-recovery.py)

在正八分球 $O$ 测得方向 $v$ 后，沿该方向制备一个量子比特。怎样用有限个方向得到同一输出？记 $P_v=(I+v\cdot\sigma)/2$，$\lambda$ 为 $O$ 上归一化的球面积。保留该八分球的成功分支是 $\Phi_O(\rho)=\tfrac14\int_O\mathrm{tr}(P_v\rho)P_v\,d\lambda(v)$。自由选择方向时恰需四个。若从一张充分细的预定方向表中选择，至多九项就够。每个入选方向 $v_i$ 使用效应 $w_iP_{v_i}/4$，并制备 $P_{v_i}$。正权重重现了 $v$ 的一阶与二阶矩，因此输入比特与参照纠缠时，联合输出也相同。若保留连续测量，改为制备有限表中的方向 $z$，可以实测其差异。用 Bell 对输入，八分球出现的概率为 $1/8$。条件于这一事件，Bell 投影的通过率下降 $\tfrac12\mathbb E[\sin^2(\angle(v,z)/2)]>0$。[矩的构造与 Bell 检验](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/klein64-path-sampling-notes/octant-instrument.md)

**每帧重新取一个方向（手工推导）。** 上面的多帧记录来自同一方向在相继子胞中的位置。若每帧都在根八分球重新做一次方向测量，制备的 Bloch 向量还可依赖此前的全部门。将 64 个胞各自的测量效应与八分球总效应比较，最大的单门条件概率约为 $0.10708946653515287442558$。它由算术四进位 $000,111,222$ 的三个同角胞达到，其余 61 胞均低于 $0.05785$。因此在任何历史之后，指定连续 $r$ 个门的条件概率至多为 $0.10709^r$。

令 $q_i$ 为第 $i$ 帧后的哨兵地址。若其零门射线上某个 $n=64^kq_i>5040$ 的 Robin 余量非正，则 $5$ 至 $300000$ 的每个素数都必须整除 $q_i$。这些素数的乘积 $M$ 有 $431431$ 个二进位，取 $r=\lfloor\log_{64} M\rfloor=71905$。固定前缀后，长度 $r$ 的后缀中至多一个能使地址成为 $M$ 的倍数。因此每个固定深度出现这类射线的概率都小于 $10^{-69765}$；深度不足 $r$ 时地址小于 $M$。将模数改为 $\operatorname{lcm}(1,\ldots,\lfloor(\ln i)^3\rfloor)$ 的奇部，则存在常数 $c>0$，使足够大的 $i$ 上，某个合法零门后继的余量未超过 $e^\gamma/(4\ln^2 i)$ 的概率至多为 $\exp[-c(\ln i)^3]$。最后一次这样的异常深度几乎必然有限，且所有正阶矩有限。把深度分成三段求和，整条无限记录中出现任一 $n=64^kq_i>5040$ 且 $R(n)\le0$ 的端点的概率小于 $10^{-69736}$，也覆盖根据既往记录选择停止时刻和补零数的情形。独立选取有限词典中的块时，两个不能交换的块在末段的出现次序也给出可求和的界；若块两两可交换，它们都是同一词的幂，最终周期判据给出确定的有限截止。[附录 J.2 的概率推导与复算](appendix-j-s02-klein64-path-sampling.md#klein64-adaptive-robin-probabilities)

若仅在根八分球测一次方向，此后一直细分包含该方向的胞，则对所有固定 Bloch 输入，第 $i$ 层有合法补零端点的余量未超过 $e^\gamma/(4\ln^2 i)$ 的概率一致为 $O((\ln i)^{-3})$。原因是每个父胞至多有一个满足整除条件的指定后缀，而这些后缀的面积总和可由父胞三个列高的比值控制。于是沿同一方向，发生这类例外的深度几乎必然占自然密度零。[附录 J.2 的面积界与逐路径密度](appendix-j-s02-klein64-path-sampling.md#klein64-single-direction-robin-density)

**在预定深度读出射线极小值（手工推导）。** 沿同一方向细分到第 $t\ge3$ 帧，写算术地址 $q_t=2^ab$，其中 $b$ 为奇数，且 $64^t\le q_t<2\cdot64^t$。记 $C=e^\gamma$、$D(n)=\sigma(n)/n$，则 $D(64^kq_t)=(2-2^{-a-6k})D(b)$。每个补零端点的 Robin 余量都至少为 $C\ln(t\ln64)-2D(b)$。取 $k=\lceil2\log_{64}(t+1)\rceil$，用 $D(b)=\sum_{d\mid b}1/d\le1+\ln b$，可知该端点的约数比与 $2D(b)$ 相差 $O(1/t)$，参考项与 $C\ln(t\ln64)$ 相差 $O(\ln(t+2)/t)$。因此整条射线的最小余量 $m_t$ 位于该下界及其上方 $O(\ln(t+2)/t)$ 内。若只保存 $q_t$ 模 $L_z=\operatorname{lcm}(1,\ldots,\lfloor z\rfloor)$ 的余数，便可恢复 $g=\gcd(q_t,L_z)$。用 $2D(\operatorname{odd}(g))$ 替代 $2D(b)$ 时，估计值另向上移动 $2[D(b)-D(\operatorname{odd}(g))]$，其中 $\operatorname{odd}(g)$ 是 $g$ 的最大奇因子。

同一方向上的三个余量差是否独立？固定一个 Bloch 输入，在正八分球测一次方向，沿它细分。在深度 $t$ 记 $X_i(t)=C\ln(t\ln64)-m(q_i(t))$，其中 $i$ 是初始标号。将 $3$ 到 $T$ 的各个深度等权计入。对几乎每条实测方向，当 $T\to\infty$，三元组的经验分布弱收敛，同时每个非负整数阶混合矩的深度平均收敛到相应的极限矩。给定任意正概率的有限蓝图前缀也成立。极限中三项两两独立，均值各为 $\pi^2/4$。沿同一条记录，三项乘积的均值除以三个均值之积，趋于 $177632/177147$，约高出 $0.274\%$。差别来自模 $9$ 的 $81$ 个等可能状态。任给两项余数，第三项由 $q_0+4q_1+7q_2\equiv3\pmod9$ 唯一确定。即使每项读数的绝对误差达 $2^{-7}$，仍有一个取值在 $[0,1]$ 的统计量，在共同方向与三个独立边缘的取样下，其均值相差超过 $0.03579$。[极限分布与三阶矩](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-joint-residue-readout) · [逐方向强律的推导](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-joint-odd-part-moments) · [有误差读数的界](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-joint-residue-readout)

已经看到原胞的 $d$ 帧后，余下的每条射线至少还有多少正余量？固定实际前缀 $P$ 和一个标号。在总深度 $s$，令 $B_P(s)$ 为全部相容原始地址 $q$ 及其补零端点 $64^kq$（$k\ge0$）上的最小 Robin 余量，令 $B_s$ 为整个深度层的最小值。当 $d=o(\sqrt s)$ 时，$0\le B_P(s)-B_s=o(s^{-1/2})$，误差对这些前缀和标号一致。令 $r=s-d-1$，$H$ 为已见前缀的地址。在深度 $r$ 取达到全层最小值的 $64^kb$。把 $b$ 换成不小于 $H64^{s-d}$ 的最小倍数，就落入指定前缀。保留同一个 $k$，约数比只增不减，参考项增加至多 $e^\gamma\ln((s+1)/r)$。

由本书冻结的 [@conj-riemann-hypothesis]，整层极小余量的上下界给出了读数需要的绝对精度。设某条射线的真实最小余量为 $m_*$，仪器报告 $u$ 并保证 $|u-m_*|\le2^{-p}$，只在 $u-2^{-p}>0$ 时签发正号。要使每条相容射线、每个允许的读数都能签发，恰需 $B_P(s)>2^{1-p}$。对每个整数 $m\ge72$，以下精度同时适用于三个标号和每一个长度 $d\le\lfloor\sqrt{s}/1000\rfloor$ 的实际前缀。

| 总深度 $s$ | 保证签发的最小 $p$ |
| --- | --- |
| $4^m$ | $m+2$ |
| $2\cdot4^m$ | $m+2$ 或 $m+3$ |
| $3\cdot4^m$ | $m+3$ |

中间一行在 $m=212$ 时恰需 $214$ 位，到了 $m=213$ 就恰需 $216$ 位。对每一个允许的前缀和标号，这两个深度的 $2^m B_P(s)$ 分别落在 $(0.50242,0.51138)$ 和 $(0.48896,0.49790)$，位于 $1/2$ 两侧。证明以 Nicolas 在黎曼猜想下给出的显式约数和估计、前 $1000$ 个非平凡零点的正纵标及其余项界包住两次读数，黎曼猜想由冻结定理 [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供。[前缀极小值推导](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/klein64-path-sampling-notes/prefix-precision.md#2-lower-bound) · [显式界与数值证书](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/klein64-path-sampling-notes/prefix-precision.md#4-the-table-and-the-two-middle-row-values) · [Nicolas，定理 1.1 与命题 5.1](https://doi.org/10.1007/s11139-021-00491-y)。

从任意非负指数开始，在连续 $10^{20}$ 个指数中，超过 $80\%$ 的指数对所有这些前缀和标号都恰需 $m+2$ 位，超过 $10^{-8}$ 的指数对它们都恰需 $m+3$ 位。[窗口界推导](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/klein64-path-sampling-notes/prefix-precision.md#5-frequencies-in-a-window-of-exponents) · [区间计算](https://github.com/the-omega-institute/trureturing-experiments/blob/382943529b8f45e1e043d1863405ab1cbacc8d3b/experiments/quantum-geometry/replay/robin-prefix-precision.py)。

**一段实测记录要验几个整数？** 让三种初始循环标号各自解读同一份蓝图。记 $Q=106\cdot31^3=3157846$，$M$ 为 $\operatorname{lcm}(1,\ldots,Q)$ 的奇部。若 $M\nmid q$，从 $q$ 补任意个算术零门得到的合法整数 $n=64^kq>5040$ 都满足 Robin 严格不等式。因为补零保持奇素数的赋值，而任何非正端点必须含 $Q$ 以内的每个奇素数幂。这个整除筛由已验证的初段和 Axler 对约数和的显式上界得到。[Morrill–Platt 定理 5](https://math.colgate.edu/~integers/v28/v28.pdf#page=6) · [Axler 定理 2](https://doi.org/10.1007/s11139-022-00683-0)

对每种标号，只保留 $M\mid q$ 的帧。其后每读一个算术零门，地址就乘以 $64$，所得射线都含在段首的射线中。若相隔 $d$ 帧的两个保留地址之间读过非零门，后址为 $64^dq+z$，其中 $0<z<64^d$ 且 $M\mid z$。因此两段起点至少相隔 $\ell=\lfloor\log_{64}M\rfloor+1=759308$ 帧。在任意 $W\ge1$ 个连续深度内，三种标号合计至多 $3\lceil W/\ell\rceil$ 段，跨过窗口左端的段从窗内首址算起。若 $W=759308$，检验这些首址的补零射线合计只需至多六个整数，每段的最低余量在两个相邻候选指数之一达到。若只问已观测的整数，则把两个指数各自截到该段实际观测的补零次数区间，再验其符号。并行细化各候选余量的有理区间，任何一个上端严格小于零时即可停机，并给出对应整数。若最低余量恰为零，该严格负检验可以一直运行。单标号的段数界可达。从一个 $M$ 的倍数起反复写下 $M$ 的 $\ell$ 位六十四进制展开即可。用小模数 $65$ 手算，初始偏移 $0$ 读蓝图 $22\mid54\mid54$ 时，三个算术门都是 $1$，地址依次为 $65,4161,266305$，首尾两个倍数恰相隔两帧。[窗口界、候选截断与整数复算](appendix-j-s02-klein64-path-sampling.md#klein64-robin-record-window)

在某个预选标号下连续补算术零门，另外两个标号何时会通过整除筛？它们每帧分别读 $21$ 和 $42$。若 $w(k)$ 是其中一个标号在第 $k$ 帧的地址，便有 $3w(k)+e=64^k(3w(0)+e)$，分别取 $e=1,2$。因此对上文固定的奇数模 $M$，命中 $M\mid w(k)$ 的帧号要么不存在，要么恰占模 $h=\operatorname{ord}_{3M}(64)$ 的一个剩余类。这个 $h$ 有 $190\,192$ 个十进位、$631\,803$ 个二进位。从任意深度起，连续 $h$ 个深度内每个伴随标号至多命中一次。若计入第 $h+1$ 个深度，同一标号可以在首尾各命中一次。改用随深度增长的必要模数，则对任意固定 $A>0$，从充分大的深度 $t$ 起，接下来的 $\lfloor t^A\rfloor$ 个零门中，两个伴随标号合计至多有两个深度通过该整除条件。[随深度增长的窗口界](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/klein64-path-sampling-notes/companion-return-window.md#2-a-modulus-that-grows-with-depth) · [固定乘法阶及其精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fd077c4c7fce3fa347bc162af6edc8e99d183da6/experiments/quantum-geometry/klein64-path-sampling-notes/companion-return-window.md#1-hit-times-for-a-fixed-odd-modulus)。

在指定标号当前被 $M$ 整除的帧上，设 $x=h/M$。若从该处一直为它补零，两个伴随标号中最终有零个、一个、两个曾命中的比例，依次为 $1-2x+3x^2,\ 2x-6x^2,\ 3x^2$。这里每个已抽取的帧都作为新续写的起点。这些比例也是沿几乎每条实测方向抽取合格帧时的相对频率。例如取 $M=45$，则 $h=6$，在 $225$ 个合格余数状态中，三类各有 $177,36,12$ 个。命中整除筛后，可凭父址和帧数独立验算[指定端点的余量](ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature)。依本书 §22.4 采用的 [Robin 定理](ch22-s04-critical-line-and-rh.md#thm-robin-of-rh) 和 [RH 声明](ch22-s04-critical-line-and-rh.md#conj-riemann-hypothesis)，每个合法地址的 Robin 余量都严格为正。

怎样用一次测量确认这三条射线都通过整除筛？在指定终点，若三个地址都避开上述大模数 $M$，可以保证至少 $3/64$ 的点击率；只要一个地址被 $M$ 整除，点击率便为零。一次点击就认证三条射线上的全部合法端点都严格满足 Robin 不等式。读者用三只比特保存相位。记 $z_j$ 为第 $j$ 个算术地址在第 $s$ 个公开四分步乘以 $4^{-s}$ 后的模 $M$ 余数。用同一个倍率 $a$ 控制三只比特，点击率是 $\prod_{j=0}^2\sin^2(\pi a z_j/M)$。当各项皆非零时，写 $\sin^2(\pi a z_j/M)=(1-\cos(2\pi a z_j/M))/2$。对模 $M$ 均匀取样，频率在模 $M$ 下为零的余弦平均为 $1$，其余为零。设 $N_2$ 是满足 $z_i=\pm z_j\pmod M$ 的无序对数，$N_3$ 是满足 $z_0\pm z_1\pm z_2=0\pmod M$ 的符号选法数。将余弦乘积展开为和，平均点击率为 $(1+N_2/2-N_3/4)/8$。因为 $M$ 为奇数且各坐标非零，每对至多匹配一个符号，两条不同的三项关系相加或相减也必导致某个 $2z_j=0\pmod M$，所以 $N_3\le1$。平均点击率至少为 $3/32$。对这里的 $M>6$，$(1,2,3)$ 给出 $N_2=0$、$N_3=1$，达到下界。

若把倍率选择也计入单遍读者的持久记忆，**30 只量子比特足够**。存在一张只依赖 $M$ 的 $2^{27}$ 项倍率表，使每个三项全非零的输入上，表内平均点击率都至少为 $3/64$。独立均匀地抽取 $N=2^{27}$ 个倍率，称样本平均不超过 $3/64$ 为失败，并按系数绝对值不超过 $4$ 的模 $M$ 整数关系给三元组分类。没有这种关系的三元组至多 $M^3$ 组，每组失败的概率小于 $e^{-0.077N}$；关系全部共线的至多 $2912M^2$ 组，每组不超过 $e^{-0.05N}$；其余的至多 $728^2\cdot32^2M$ 组，每组小于 $e^{-0.035N}$。因 $\ln M<0.024N$，失败概率之和小于 $1$，合格的表存在。用 27 只比特制备表索引的等幅叠加，索引控制三个相位槽，最后只测这三个槽即可得到该平均值。这里按理想精确相位门计量，编表成本另计。任意两个可区分前缀的最终点击率相差至少 $3/64$ 的续写，使它们所需的记忆态至少相隔同样的迹距离。把这些前缀态对应的小球装入同一个球，给出任意混态读者至少 11 只比特的下界；若每个前缀的记忆态都是纯态，则至少需 21 只。精确最小值仍待确定。[倍率表与迹距离下界的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/1e50e8a60f820c457ced826bd8e6f99a78710d8b/experiments/quantum-geometry/klein64-path-sampling-notes/divisibility-memory.md#4-readers-with-a-confirmation-probability)

沿同一条实测方向，有多少帧在起点就达到射线最低点？例如 $6826=2\cdot3413$ 已是其射线的唯一最低点，而 $5461$ 还要补一个零门才达到最低点（[§22.4 的手算例](ch22-s04-critical-line-and-rh.md#sec-ch22-4)）。固定一种循环标号，记从哨兵 $1$ 写满 $t$ 帧后的地址为 $q_t$。对几乎每个正八分球方向，也对每个固定单比特输入的条件 Born 律几乎处处，同时对所有奇数 $M\ge1$，当 $T\to\infty$ 时有
$$
\#\!\left\{t\le T:q_t>5040,\ M\mid q_t,\ R(q_t)=\min_{k\ge0}R(64^kq_t)\right\} \sim \frac{4\ln4}{\pi^2 M}\,\frac{T}{\ln T}.
$$
只计起点为唯一最低点的帧，首项也相同。取 $M=1$，首项系数约为 $0.56184394$。相邻余量差把这类帧夹在两道末零门槛之间，两道门槛都是约 $\ln t/\ln4$ 个连续四进位零。对实测方向逐串计数便得到上式。遇到这样的帧，检验 $R(q_t)$ 的符号就能判断整条射线上是否有严格负余量。[附录 J.2 的逐路径计数](appendix-j-s02-klein64-path-sampling.md#klein64-robin-zero-run-frequencies)。

若每帧独立制备最大混合态 $I_8/8$，64 个门等概率，连续末零出现得较少。记 $N_M(T)$ 为上式所计的帧数。固定奇数 $M\ge1$，对每个奇素数 $p$ 独立取非负整数 $V_p$，其中 $\Pr(V_p=j)=(1-1/p)p^{-j}$。令 $Y=\prod_{p\text{ 为奇素数}}D(p^{V_p})$，令 $E_M$ 表示所有 $p\mid M$ 都满足 $V_p\ge v_p(M)$。沿几乎每条公平门流，$N_M(T)/\ln T$ 趋于 $\frac{32e^\gamma}{63\ln2}\,\mathbb E[\mathbf1_{E_M}/Y]$；其期望也趋于同一常数。要求起点为唯一最低点仍得同一极限。$M=1$ 时常数约为 $1.09296994$，所以把深度上限从 $T$ 改为 $T^2$，累计计数的首项会加倍。在预先指定的深度，记 $P_t$ 为起点极小的概率（$M=1$）。此时 $tP_t=B(\log_2t)+o(1)$，其中 $B$ 是连续的一周期函数，峰谷差大于 $0.13452$，周期均值就是上述累计系数。[公平门计数与定深相位的推导](appendix-j-s02-klein64-path-sampling.md#klein64-fair-robin-minima)

在同一公平门协议下，给定带符号终端算子 $G_t=g$ 后，Robin 射线极小余量的平均值是多少？按符号 $(+,-)$ 的字典序将八个 Hurwitz 单位 $(1\pm i\pm j\pm k)/2$ 编为 $s_a$。从哨兵 $1$ 依次写入门 $T_{s_a,s_b}$ 的数字 $8a+b$ 得到 $q$，新门左复合。三帧后有 $640$ 个词给恒等算子，其中 $189$ 个满足 $3\mid q$。对每个奇数 $d>1$、余类 $r$ 和全部 $288$ 个终端 $g$，联合概率 $\Pr(q\equiv r\pmod d,G_t=g)$ 与 $1/(288d)$ 之差的绝对值为 $O(\exp[-ct/(1+\ln d)])$，其中 $c>0$ 为绝对常数。令 $C=e^\gamma$、$h=\ln64$、$m(q)=\min_{k\ge0}R(64^kq)$，则 $\mathbb E[m(q)\mid G_t=g]=C\ln(th)-\pi^2/4+(C/t)[\log_{64}t+P(\log_{64}t)]+o(1/t)$。奇约数给出 $\pi^2/4=2\sum_{d\ {\rm odd}}d^{-2}$。深度 $k$ 取整数，使全部终端共有一个连续的一周期函数 $P$，其峰谷差大于 $0.1534874353$。余项对各终端一致，推导无须假设 RH。[终端混合与周期修正的推导](appendix-j-s02-klein64-path-sampling.md#klein64-terminal-robin-mean) 若重复固定的门 $1$ 或 $63$，两者每三帧都回到同一恒等算子。两条射线到达最低余量所需的平均补帧数之差随深度窗口振荡。[等权深度的帧差](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-identity-depth-average)

平均要补多少个零帧才能到达最低点？记 $k_t$ 为从 $q_t$ 起首次达到最低点所需的补零帧数，起点已最低时 $k_t=0$。对上述同一组方向与奇数 $M$，
$$
\frac{1}{T}\sum_{\substack{3\le t\le T\\ M\mid q_t}}\bigl(\log_{64}t-k_t\bigr)
=\left(\frac{4}{3\pi^2 M}+o(1)\right)\ln\ln T.
$$
分母计入全部 $T$ 帧。如果只在 $M\mid q_t$ 的帧内取平均，它们的自然密度为 $1/M$，系数便是 $4/(3\pi^2)\approx0.135095$。这个修正量来自地址末尾已经写入的连续零位。[由末零串长度推导平均补帧数](appendix-j-s02-klein64-path-sampling.md#klein64-robin-mean-frame)。

在一条实测方向上固定一个标号，写 $q_t=2^ab$，其中 $b$ 为奇数，$D=\sigma(b)/b$。令 $K$ 是从 $q_t$ 沿补零射线最早达到最低余量所需的帧数。相邻两帧的约数比增加量恰为 $(63/64)2^{-a}64^{-k}D$，参考项在候选帧附近每帧约增 $e^\gamma/t$。令 $H=64e^\gamma/63$，取两者相等时的实数帧号

$$
y=\log_{64}(tD/H)-a/6.
$$

在 $N\le t<64N$ 中按 $1/t$ 加权并归一化。对几乎每个方向，当 $N\to\infty$，预测 $K=\max(0,\lceil y\rceil)$ 出错的权重趋零，取整误差 $K-y$ 依分布趋于 $[0,1]$ 上的均匀变量，且在极限中独立于 $(D,a)$。若 $D$ 的绝对误差至多 $1/128$，把每一个允许报告都能找对首帧的深度计为成功，则成功深度的极限权重约为 $99.6854\%$。给定奇部约数比 $D$，可能跨过取整边界的相位长度恰为 $\log_{64}((D+1/128)/(D-1/128))$。[精确权重推导](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-earliest-frame-error) · [区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/cd99ced411b02f95a47e08fed2b59545f5e58ad3/experiments/quantum-geometry/replay/robin-earliest-frame-readout.py)

在同一个加权窗口内，先把负预测截为零，$K-\max(0,y)$ 的均值就趋于半帧。若保留负预测，稀少的长末零串使 $K-y$ 的窗均值沿几乎每条方向趋于正无穷。[截到零前后的平均误差](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-earliest-frame-mean)

若对 $t\le T$ 逐帧等权，$K-y$ 的极限分布随末深度的相位而变。沿 $\{\log_{64}T\}\to\theta$ 的子列，写 $b_0$ 为 $\log_{64}(D/H)-a/6$ 的极限随机变量。给定 $b_0$，误差在 $0<e<1$ 上的密度为 $\rho(\{-e-\theta-b_0\})$，其中 $\rho(x)=(\ln64)64^x/63$，花括号取小数部分。这来自等权抽样时 $t/T$ 在 $[0,1]$ 上渐近均匀。[首个极小帧、两种取样与误差界](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-earliest-frame-sampling)

若只给读者沿测量方向制备的量子比特，能分辨两种取样吗？固定初始标号和输入态。两个制备各以 $1/2$ 的先验概率被选中，各自只抽一次根八分球内的方向 $\omega$。第一种用条件 Born 律 $P$，第二种用算术权重 $G_N(\omega)=\langle\max(0,-y)\rangle_N$ 对 $P$ 重新抽样。这里取 $N\le t<64N$ 的归一化 $1/t$ 加权平均，所以第二种方向律是 $Q_N=G_NP/\mathbb E_PG_N$。若告知完整方向，读者判断是哪种制备的最佳成功率趋于 $3/4$。

若读者只收到根据同一 $\omega$ 独立制备的 $k$ 枚纯态 $(I+\omega\cdot\sigma)/2$，即使允许联合测量，固定 $k$ 再令 $N\to\infty$，最佳成功率也趋于 $1/2$。因为每个固定前缀的两种概率趋于相同，而 $k$ 枚态的密度矩阵元是方向的连续函数。反过来，固定 $N$ 并增加 $k$，测量三个 Pauli 分量即可估计方向，达到完整方向的判别率。此后再令 $N\to\infty$ 就得到 $3/4$。[两种制备与极限次序](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-direction-preparations)

若读者看到的是同一方向的前 $N$、$8N$ 或 $64N$ 个完整蓝图帧，最佳判别成功率分别趋于 $1/2$、$5/8$ 和 $3/4$。若只给同向纯态，固定 $1/2<r<3/4$，记 $K_N(r)$ 为达到成功率 $r$ 所需的最少份数。存在常数 $0<c_r<C_r$，使所有充分大的 $N$ 都满足 $e^{c_rN}\le K_N(r)\le e^{C_rN}$。[可见帧数与同向纯态的份数界](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-direction-visible-frames)

同一个未知制备还可以独立重抽多个方向。设可用方向数 $H\ge22$ 固定，每次读某个方向的下一个完整门，所有方向合计最多读 $64N$ 帧。怎样分帧最容易区分两种制备？在 $N\to\infty$ 时，最优方案是选 22 条方向，每条读约 $32N/11$ 帧。等先验下，成功率趋于 $97.56689719\%$。读满一条方向的 $64N$ 帧时，成功率趋于 $75\%$。这里每次重抽都服从同一个未知方向律。即使允许读者根据已见的门随时改变下一帧要读的方向，最优极限也相同。[总帧数约束下的证明与数值核对](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-direction-frame-budget)

固定上述标号和奇数 $M$，把 $M\mid q_t$ 且 $k_t=0$ 的相邻帧合为一段。沿几乎每个实测方向，截至第 $T$ 帧的段首数渐近为 $\frac{12(\ln4)^2}{\pi^2 M}\frac{T}{(\ln T)^2}$。一个非零门就会结束这样的段，因为新地址的二进赋值至多为 $5$。连续的零门使段内各地址沿同一射线前进，余量自段首起单调不减。令 $L_T=\log_{64}T$。从不晚于 $T$ 的段首中均匀取一个，段长至少为 $uL_T$ 帧的比例趋于 $(1+u)^{-2}$。从不晚于 $T$ 的命中帧中均匀取一个，从该帧起还连续命中至少 $uL_T$ 帧的比例趋于 $(1+u)^{-1}$，两式均对每个固定 $u\ge0$ 成立。例如取 $u=1$，两个比例分别趋于四分之一和二分之一。若每帧独立均匀选门，从任何充分晚的段首起，段长至少为整数 $h\ge1$ 帧的条件概率恰为 $64^{1-h}$。[附录 J.2 的命中段计数](appendix-j-s02-klein64-path-sampling.md#klein64-robin-zero-run-frequencies)。

取 $z=c\ln t$，存储余数约需 $c\log_2 t$ 位。对每个固定 $c>0$ 和几乎每个根方向，估计值与 $m_t$ 的绝对误差有界，下极限为零，上极限至少为 $C\ln(1+\kappa/c)$，其中 $\kappa=\ln64/(9\ln\lambda)$，$\lambda>1$ 满足 $\lambda^3=\lambda^2+\lambda+1$。这个下界来自截断外的一圈素数。在每个充分大的深度区间 $[T,2T]$，都有一个地址兼含足够多的小素数幂和这圈中的素数。读者看得到前者，后者仍能把约数比提高一个固定正量。对预先选定的非降整数窗宽 $h(T)\ge1$，能否找到任意晚、整段估计都任意准确的窗口 $[T,T+h(T)]$，恰由 $\sum_T h(T)^{-2}$ 是否发散决定。发散时有些窗口连续写入算术零门，整段沿用同一奇部。收敛时，每个充分晚的窗口都含有一个误差超过固定正量的深度。[窗宽判据及临界等号](appendix-j-s02-klein64-path-sampling.md#klein64-robin-residue-window-criterion)

若 $z/\ln t\to\infty$，绝对误差逐层趋零。[临界绝对误差、素数环带与两侧证明](appendix-j-s02-klein64-path-sampling.md#klein64-robin-residue-window) · [最小胞面积给出的短窗口下界](appendix-j-s02-klein64-path-sampling.md#klein64-robin-short-window-band)

要找出层内各条补零链上分数 $T(n)=\sigma(n)/(n e^\gamma\ln\ln n)$ 的峰值，可以先数地址 $n>5040$ 末尾有几个二进制零。令 $h=\ln64$、$y=\ln n$、$a=v_2(n)$，并设 $F(y)=1+63\ln y/[64\ln(1+h/y)]$。追加一个算术零帧使分数上升，当且仅当 $2^{a+1}<F(y)$。若 $n/64$ 是允许的前驱，分数在 $n$ 取峰值，当且仅当 $F(y)\le 2^{a+1}\le64F(y-h)$。只查固定前缀的后代时须保留该前缀的起始地址。只许从 $q$ 向前追加零帧时也须保留 $q$。

对每个深度 $t\ge16$，该层的地址满足 $64^t\le n<2\cdot64^t$。令 $Y=th$，在 $F(Y+\ln2-h)<S<F(Y)$ 中取一个非 $2$ 的幂的有理数 $S$，并置 $b=\lceil\log_2 S\rceil$。所有具有允许前驱的分数峰都落在 $a=b-1,\ldots,b+4$ 这六档。若 $a\le5$，则 $2^{a+1}\le64<F(Y)$，补一帧便会升分。深度 $t<16$ 的地址可全部保留。到深度 $T_0$ 为止，除至多 $O(\ln T_0)$ 层外，六档中的每个地址都是分数峰。第 $20$ 层可取 $S=88$，恰得 $6\le a\le11$。直接读最后两帧即可选中全部峰，条件是倒数第二个算术帧非零，最后一个为零。两帧的 $4096$ 种组合中有 $63$ 种通过，占该层地址的 $63/4096$。[§30.12.1 的六档筛选推导](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-six-valuation-peak-sieve)

第 $20$ 层可以直接判定符号。对每个 $64^{20}\le q<2\cdot64^{20}$ 和每个整数 $k\ge0$，都有 $R(64^kq)>0.1291$。写 $q=2^am$，其中 $m$ 为奇数。取 $\epsilon=9/3125$，逐个素数比较相邻指数可知，奇数上的 $D(m)/m^\epsilon$ 在 $M=3^4\cdot5^3\cdot7^2\cdot11^2\prod_{13\le p\le73}p$ 处取最大值，乘积遍历素数。代入 $m<2^{121-a}$，分别对 $k=0$、$k=1$ 和所有 $k\ge2$ 作区间计算，得到余量的严格下界 $0.1354$、$0.1291$ 和 $0.1655$。把所有射线合起来，唯一的精确最低点由父地址 $q=2523759673263656795310646970031865500$ 再补一帧零取得。该端点的余量为 $0.15452890200859768\ldots$。[第二十层最低点的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-depth20-minimum.py)

若只记录三个标号中至少一个命中该父胞，则在根八分球测一次方向时，对每个输入态，命中标号的下一帧实际读到零的条件概率均约为 $15.341\%$。逐帧独立均匀取门时，该条件概率为 $1/64$。[§30.12.1 的三标号概率推导](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-depth20-three-label-born)

在这一层的分数峰中，$6\le a\le9$ 的地址占 $20/21$，它们的绝对余量在整条双向补零链上都以 $q$ 为最低点。其余两档还要看奇部。例如 $q_1=2^{11}3^{69}$ 与 $q_2=2^{11}3^{46}5^4\cdot7\cdot11\cdot13\cdot17\cdot19\cdot23\cdot29$ 的末两帧同为 $(32,0)$。两者的 $R(q)-R(q/64)$ 分别约为 $+0.044932$ 和 $-0.002467$，整链最低点分别在 $q_1/64$ 和 $q_2$。[§30.12.1 的整链余量比较](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-six-valuation-peak-sieve)

沿几乎每个实测方向，固定一个标号，从首帧读到第 $T$ 帧时，分数峰的个数渐近于 $(48/\pi^2)T/(\log_2 T)^2$。在这些峰中，实际门串随后读出的连续零子位至少与到达峰时已有的末零数一样多的比例趋于 $1/4$。[附录 J.2 的分数峰计数](appendix-j-s02-klein64-path-sampling.md#klein64-robin-zero-run-frequencies)

对一个完整地址层<a id="robin-layer-candidates"></a>，可以先生成所有需要检查的父地址。固定 $t\ge3$，取 $X=64^t$ 以及不超过 $X$ 的最大素数连乘积 $P=\prod_{p\le x}p$，其中 $x$ 为最大的入选素数。若 $X\le q<2X$ 的补零射线含非正端点，则 $m=2q$ 必满足 $m/\varphi(m)\ge e^\gamma\ln\ln X$。把 $m$ 唯一写成 $(P/v)u$，其中 $v=P/\gcd(P,m)$、$\gcd(u,v)=1$。$v$ 是从 $P$ 中缺失的素数之积。取误差至多 $t^{-3}$ 的有理下界 $0<L_t\le e^\gamma\ln\ln X$，令 $\epsilon=-\ln(1-1/x)/\ln x$、$B=\ln(P/(\varphi(P)L_t))+\epsilon\ln(4X/P)$。对每个整数 $2\le z<x$，缺失素数的总量满足 $\ln v\le H_z=\max(0,B)z/[\epsilon(x-z)]+\sum_{z<p\le x}\ln p$，和式遍历素数。把 $\exp(\min_z H_z)$ 向上包围成整数 $V$，则 $v\le V$、$u<8xV$。枚举这些 $v\mid P$ 和 $u$，保留 $2X\le(P/v)u<4X$ 内的偶数，再筛选 $m/\varphi(m)\ge L_t$。对每个固定 $A>0$，产生这份带分解清单需 $\exp(O_A(t/(\ln t)^A))$ 次位运算。

给定精度 $p\ge0$，将清单中每条射线的最低余量包在宽度至多 $2^{-(p+1)}$ 的区间内。第 $3$ 层有 $262144$ 个父址，取有理下界 $4495175/10^6$ 后，欧拉乘积筛留下 $1024$ 个，与逐址穷举一致。核验结果是这整层射线的余量均严格为正。若父址的门名已丢失，可在候选表内按父址排序，计算三个补零端点余量消元所得的单调参考值 $F(q)$。在只有一个候选时可直接采用它，否则取每读误差小于最小相邻参考差的四分之一，便能恢复表内的真实父址。第 $3$ 层用上述 $1024$ 项表需要的充分精度是 $21$ 位二进小数。再要求 $2D(\mathrm{odd}(q))\ge4495175/10^6$，只余 $54$ 项，$17$ 位已足，最近的一对是 $470925,471240$。若可在读每一帧时按门名写入可逆寄存器，且已知父址属于指定表，三帧共用同一组 $64$ 个置换，末端测量一次即可精确读回父址。两张表各自所需的最小维数恰为 $1024$ 与 $54$。若对全部门词还须拒绝表外父址，两张表的最小维数分别升至 $2078$ 与 $150$。 [§30.12 的三次余量读数消元](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-three-margin-readings) · [第三层候选表、精度与可逆寄存器复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-ray-dictionaries.py) [最小维数的证明](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-reversible-register-dimension)

把候选父址在三个循环标号下的无序记录分别编成词典，每位读者只发本地词条号，未收录则发零。已知留下的是哪两路时，若两词条共同指向一个候选，就能恢复实际父址，并对任意精度复用其分解。若没有共同候选，该射线处处严格为正。任意两个已知标号的无序槽对唯一确定每帧的有序门，故两个报告的共同候选必是原地址。 若寄存器最后只回答三帧地址是否入表，在全部 $64^3$ 个有序词上，判定含 54 个地址的约数和筛表恰需 84 个状态，判定含 1024 个地址的欧拉函数筛表恰需 150 个状态。即使步号公开，零误差量子记忆也受此下界约束。每张表各用一组 64 个置换门，三个位置复用，就能达到对应下界。若某个共同后缀能使两个前缀得到相反的入表答案，它们的记忆态必须正交。逐步计算这些后缀强制的维数便得下界。回答入表意味着该地址保留作 Robin 余量检验。 [入表判定的维数与置换复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-ray-dictionaries.py) 内表检验父址的约数比是否超过本层顶端的标尺上界。由本书冻结的 [@thm-robin-of-rh] 与 [@conj-riemann-hypothesis]，所有大于 $5040$ 的端点余量严格为正，故各层 $t\ge3$ 的内表都为空。约数和外表在充分深的层上也为空。[外表最终为空的估计](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-outer-list-eventual-emptiness) [消息长度与条件指数](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-dictionary-message-exponents)

大量小因子与很长的零尾可以同时出现在一条可认证为正的射线上。以同一根方向和固定的初始标号为例，取 $y=\ln(2T)/8$，把 $y<p\le2y$ 的素数相乘得 $P$。对几乎每个方向，每个充分大的整数 $T$ 都有至少 $T^{0.42}$ 个帧深 $t\in[T,2T]$，其地址 $q_t$ 同时含有 $L_y$ 的全部奇因子和至少 $\lceil t^{1/4}\rceil$ 个末尾四进位零，并且与 $P$ 互素。每个补零端点 $n=64^k q_t$ 也与 $P$ 互素。乘回这批缺失素数会把 $D(n)$ 提高到 $D(nP)=D(n)\prod_{p\mid P}(1+1/p)$，而 $\ln\ln(nP)-\ln\ln n=O(\ln T/T)$ 对全部 $k\ge0$ 一致。将 Axler 的约数比上界用于 $nP$，便得到整条射线的最低余量 $m_t>1.2\,\ln t/\ln\ln t$。[同时命中的计数与整射线正余量推导](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-divisible-zero-window)

顺此进入蓝图前两层几何微观结构（`MODEL` + `手工推导` / `NUM`）：

1. **第一层——几何底座：有理射影空间 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$、$\mathcal{E}_{1/8}$ 极小圆弧原胞与外凸正性**：$\mathcal{Q}_\Omega$ 摒弃平直欧氏连续统 $\mathbb{R}^n$ 与无穷远容器边界，立于三条零无理数、零实无穷的几何约束之上：
   - **无内外射影载体流形**：底层状态由互素四元齐次整数规范射影三元数 $[w : x : y : z]$（$\gcd(w,x,y,z) = 1$）编码，天然服从对径正反全同律 $[w : x : y : z] \equiv [-w : -x : -y : -z]$（[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)）；任意两态重叠度由纯有理二次保真度 $\kappa(\mathbf{a}, \mathbf{b}) = \frac{\langle\mathbf{a}, \mathbf{b}\rangle^2}{\lVert\mathbf{a}\rVert^2 \lVert\mathbf{b}\rVert^2} \in \mathbb{Q} \cap [0, 1]$ 度量（分子与分母对每个向量都是二次齐次，故缩放不变，`手工推导`；整数对的 $\kappa(p, q) = \frac{q^2}{p^2 + q^2}$ 乘非零整数不变，见下文 [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)），全程无需引入 $\pi, e, \sqrt{2}$ 或极限逼近；
   - **三刀正交切割极小原胞 $\mathcal{E}_{1/8}$**：观察者以三张两两 $90^\circ$ 正交的二元记忆切面消除平方运算造成的 $2^3 = 8$ 重符号混叠，切出占母球立体角 $(\frac{1}{2})^3 = \mathbf{\frac{1}{8}}$ 的三直角球面极小圆弧体 $\mathcal{E}_{1/8}$（[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)）——三顶点 $\mathbf{e}_1 = [1:0:0]$（内部时间维）、$\mathbf{e}_2 = [0:1:0]$（外部空间维）、$\mathbf{e}_3 = [0:0:1]$（横向相位维）满足完备各向同性分解 $\sum_{i=1}^3 \mathbf{e}_i\mathbf{e}_i^\top \equiv \mathbf{I}_3$，由中心整三元旋子 $\mathbf{r} = [1:1:1:1]$（$\kappa = \frac{1}{4}$，[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)）三拍循环互换 $\mathbf{e}_1 \mapsto \mathbf{e}_2 \mapsto \mathbf{e}_3 \mapsto \mathbf{e}_1$；三条 $\frac{1}{4}$ 整圈（$90^\circ$）边界围出内角和 $\frac{3}{4}$ 整圈（$270^\circ$），无 $\pi$ 球面角盈恒等于纯有理数 **$\frac{1}{4}$ 整圈（$90^\circ$）**，切矢绕行一周自动发生 $+90^\circ$ 正交模态翻转；
   - **三条射线张成的体积。** 取原胞内三个线性无关的有理顶点向量 $\mathbf a,\mathbf b,\mathbf c$。单位化后，它们张成的平行六面体的体积平方为

   $$
   \det\mathbf{G}_3(\mathbf{a}, \mathbf{b}, \mathbf{c}) \;=\; 1 + 2B(\mathbf{a}, \mathbf{b}, \mathbf{c}) - \bigl(\kappa_{ab} + \kappa_{bc} + \kappa_{ca}\bigr) \;=\; \frac{\bigl(\det[\mathbf{a}, \mathbf{b}, \mathbf{c}]\bigr)^2}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2\,\lVert\mathbf{c}\rVert^2} \;\in\; \mathbb{Q} \cap (0, 1],
   $$

   三条坐标轴给出最大值 $1$。在以 $1,i,j$ 为坐标轴的三维子空间中，半步三元组给出 $1/4$（[半步见证](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）。两个三元组都在同一单位球面上，面内高斯曲率同为 $K_G=1$。格拉姆行列式的变化记录三条射线的相对位置。把它与[黎曼临界线](lean:D5/S3/Zeros/GRH.riemannHypothesis)联系起来属于本书的谱解释（`MODEL`）。

2. **第二层——离散内部网格：$2^L \times 4^L \equiv 8^L$ 三重有理嵌套与 $L_{\max} = 3$（$64$ 胞）的模型截止**：在单个 $\mathcal{E}_{1/8}$ 内部，几何细分沿纵向因果纺锤链 $\mathcal{B}_\Omega$（$2^L$）、角向八分球整数中点四叉树（$4^L$）与全息太极子球八叉树（$8^L$）呈张量乘积 $2^L \times 4^L \equiv 8^L$ 同步推进：
   - **独一无二的球面子三角谱**：角向四叉树沿无约分整数中点加法 $\mathbf{m}_{ab} = \mathbf{a} + \mathbf{b}$ 将父三角裂解为 $1$ 枚中央倒置鱼眼核子胞（`0` 分支，首层 $\det\mathbf{G}_3 = \frac{1}{2}$）与 $3$ 枚传承角子胞（`1, 2, 3` 分支，首层 $\det\mathbf{G}_3 = \frac{1}{4}$）。对路径词 $w \in \{0,1,2,3\}^L$ 含 $n_0(w)$ 次鱼眼倒置分支的子三角 $\Delta_w = (\mathbf{v}_a, \mathbf{v}_b, \mathbf{v}_c)$，其归一化格拉姆行列式满足

   $$
   \det\mathbf{G}_3(\Delta_w) \;=\; \frac{4^{n_0(w)}}{\lVert\mathbf{v}_a\rVert^2\,\lVert\mathbf{v}_b\rVert^2\,\lVert\mathbf{v}_c\rVert^2} \;>\; 0 \qquad \bigl(\lvert\det[\mathbf{v}_a, \mathbf{v}_b, \mathbf{v}_c]\rvert = 2^{n_0(w)} \ge 1\bigr).
   $$

   早在 $L = 2$ 即自发破缺出无对称轴的严格手性斜三角（$6$ 枚 $C_1$ 左右对映手性胞均具 $\det\mathbf{G}_3 = \frac{1}{60}$，连同 $1$ 枚 $S_3$ 胞 $\frac{2}{27}$ 及 $9$ 枚 $C_s$ 胞 $\{\frac{1}{18}, \frac{1}{25}, \frac{2}{75}\}$ 共 $5$ 种无定向格拉姆行列式值）；至 $L = 3$ 时，全部 $64$ 枚子三角拥有 **$64$ 个两两互异的射影时空重心地址**、**$15$ 种无定向有理 $\det\mathbf{G}_3$ 取值**（紧区间 $[\frac{1}{1764}, \frac{1}{98}]$，含 $1$ 枚 $S_3$ 胞、$21$ 枚 $C_s$ 镜面胞与 $42$ 枚 $C_1$ 手性胞；在 $\mathrm{SO}(3)$ 定向下将全部 $7$ 组 $C_1$ 轨道左右对映体分列则共 $1 + 7 + 14 = 22$ 类有向全等型）以及 $108$ 条圆弧边上的 **$19$ 种互异边重叠度 $\kappa_{ab}$**，而 $64$ 胞球面角盈总和恒等守恒为 $\frac{1}{4}$ 整圈（[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)、[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)）；
   - **三层细分与六素数（模型选择与有限计数）**：[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) 取 $L_{\max}=3$ 作为单帧的重整截止。此时名义步长 $2^{-3}=1/8$ 与八分球份额相同，细分给出 $4^3=64$ 个胞，$45$ 个本原顶点的模方给出六素数前缀。双侧门数 $8_L\times8_R=64$ 来自两个独立选择。射流 $\eta^3=0$ 由所取商环给出。FRACTRAN 对已经停机的状态保持不变（[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）。未重整的第四层缺 $31,37,47$，其中 $37=6^2+1^2$，第五层的顶点 $(3,4,7)$ 的平方模为 $74$。

**怎样在这张蓝图上追踪一条 Robin 射线？（手工推导）** 本节的几何实验卡把中央子胞编为 $0$，随后是三个角；[§30.12 的方向读者](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)把三个角编为 $0,1,2$，中央编为 $3$。若父胞顶点依次为 $w_0,w_1,w_2$，两种读法都按 $w_j+w_{(j+1)\bmod3}$（$j=0,1,2$）的顺序列出中央子胞顶点。每次四分都记下蓝图的顶点顺序相对算术读者循环左移了几位，初值为 $c=0$。算术中央 $3$ 对应蓝图 $0$，保留 $c$；算术角 $i$ 对应蓝图 $1+((i-c)\bmod3)$，随后取 $c=i$。两种分裂保留相同的三个顶点，蓝图总把选中的角放在子胞顶点表第一位，由此逐级得到换标公式。算术地址 $17\mid13\mid32$ 与蓝图 $46\mid50\mid41$ 围住同一方向胞。它结束时 $c=0$，其 Robin 零门延拓在蓝图上反复写 $111_4=21$。若改为一直跟随中央鱼眼 $000_4$，每帧的算术门为 $63$，从整数 $q$ 前进 $k$ 帧得到 $64^k(q+1)-1$。这两条路径可在同一张 $L_{\max}=3$ 的单帧网格上逐帧复核。[§30.12.1 的两套擦帧读数](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-three-frame-erasure)

如果初始顶点的循环标号未知，可以从同一个哨兵 $1$ 同时运行偏移为 $0,1,2$ 的三个读者。令 $q_j$ 是初始偏移 $j$ 的算术地址。每一步三者读出的四进位是 $(3,3,3)$ 或 $(0,1,2)$ 的一个循环排列。因此 $q_0+4q_1+7q_2\equiv3\pmod9$ 始终成立。每个完整帧后至少一个地址不被 $9$ 整除；从该地址接任意多个算术零门仍保留这一性质，故这条射线上所有大于 $5040$ 的端点都满足严格的 Robin 不等式。例如，蓝图两帧 $0\mid30$ 对应 $8136,8145,8166$，模 $9$ 分别为 $0,0,3$。仅凭模 $9$ 在这里就能确认第三条射线。对每个固定奇模数 $M$，在每个充分大的帧数上，可达余数三元组恰是满足 $q_0+4q_1+7q_2\equiv3\pmod{\gcd(M,9)}$ 的那些三元组。[Hertlein，定理 2](https://math.colgate.edu/~integers/s71/s71.pdf#page=2) · [联合余数的推导](appendix-j-s02-klein64-path-sampling.md#klein64-robin-joint-residues) 平方层上还可以核对有号终端和两个伴标余数。实测例从第 $64$ 层的父址补 $157545$ 个零帧，到达 $397^2$ 层。三个地址模 $45$ 的余数为 $(0,2,16)$。父址和终端的余量依次约为 $+0.14771057$、$+14.05189067$。[平方层校准](appendix-j-s02-klein64-path-sampling.md#klein64-robin-square-depth)

两名读者可以从各自的无序槽恢复有序门。在同一帧的三个子步上，第一标号读 $g$，相邻标号读 $\rho g$，其中 $\rho$ 把每个角位 $0,1,2$ 循环前移一位并固定中心位 $3$。写 $g=8a+b$，令 $U(g)=(\min(a,b),\max(a,b))$。两人分别只看到 $U(g)$ 和 $U(\rho g)$，各自给同一解码者发送定长消息。对 $t\ge1$ 帧，能无误恢复每一个有序门串的整数位数恰为 $c_0\ge t,\ c_1\ge t,\ c_0+c_1\ge6t$。总数来自 $64^t$ 种门串。若一侧连续读到同一非对角槽，另一侧仍须区分 $2^t$ 种门串。单帧时，从 $1+5$ 到 $5+1$ 的五种分配都能达到。用所引 $3+3$ 位表，门 $1$ 和 $8$ 给第一读者同一槽 $(0,1)$，两份消息分别为 $(0,0)$ 和 $(0,5)$，解码者因此能区分它们。若两人各自制备定长量子消息且事先不共享纠缠，零误差解码需要相同的量子比特预算。三个标号都参与时，可共用一张三位表，每帧总计九位最省。只要知道缺失哪一路，余下两路就能恢复每个门。若只问给定标号的第 20 层射线是否有余量低于 $0.155$ 的端点，每位读者只需为全部 20 帧报告一位，表示自己的记录是否与唯一最优父地址相符。任意留下的两位同为 $1$ 就能认证该事件。[通信界、擦除编码和阈值证书](appendix-j-s02-klein64-path-sampling.md#klein64-robin-erasure-codes)

只留下一个标号时，整份记录也可能不足以判定射线的最低余量。固定任意有限前缀和目标算术标号，接上一帧门 $1$。在每个充分大的深度 $t$ 都能计算一个后代 $q_t$，使 $R(q_t)\to0$。保持其余门相同，分别将这枚门换成 $8,57,26$，得到 $q'_{0,t},q'_{1,t},q'_{2,t}$。三个替换依次保留标号 $0,1,2$ 的整份无序记录，因为它们在该帧保留的槽依次是 $(0,1),(2,6),(0,5)$。对第 $i$ 个替换，整条向前射线的最低余量是 $e^\gamma\ln(t\ln64)-h_i+o(1)$，其中 $(h_0,h_1,h_2)=(16/7,16/7,62/25)$。因此，给定任何正阈值，到足够深时同一原始地址已低于该阈值，而每个单独读者都有一个记录相同、整条射线却高于阈值的替换地址。这个渐近估计只给出原始余量趋于零。由 [@conj-riemann-hypothesis] 与 [@thm-robin-of-rh]，每个整数端点 $n>5040$ 的余量都严格为正。[三种替换与极限常数的推导](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-single-unordered-substitution)

用第 $t$ 帧的地址 $q_t$ 截断最小公倍数 $L=\operatorname{lcm}(1,\ldots,q_t)$，可以比较 $64^jL$ 与 $64^{j+1}L$ 的 Robin 余量，其中 $64^j<6t\le64^{j+1}$。令 $Q$ 是这一步中除数比 $\sigma(n)/n$ 的增量除以参考项 $e^\gamma\ln\ln n$ 的增量。$Q>1$ 时余量下降。令 $T_t$ 为使 $|\ln Q|>2^{-b}$ 的最小非负整数 $b$，在 $6t+3$ 位处截顶。固定标号和一个给定门串的方向，在每个上述完整深度区间内按 $1/t$ 加权并归一化。对每个固定整数 $b\ge0$，需要超过 $b$ 位的深度权重随 $j\to\infty$ 趋于 $2^{1-b}/\ln64$。由 [@conj-riemann-hypothesis] 及 [§22.4 所引的素数估计](ch22-s04-critical-line-and-rh.md#rem-rh-grh-direct-consequences)，对 Born 几乎每个方向，平均分离位数趋于 $4/\ln64\approx0.9618$。这一均值可以小于一，因为约 $51.91\%$ 的权重在 $b=0$ 时就已越过门槛。[单标号的精度分布与均值](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-single-record-lcm-precision)

看到第一个非中心子位时，还能给三个标号共同定一个精度预算。若它出现在第 $d$ 个四分子步（从 $1$ 起数），三个读者此前都读 $3$，这一步分别读 $0,1,2$。此后每步的数字差至多为 $2$，整个后缀至多抵消 $(2/3)4^{-d}$ 的归一化地址差。因此在该记录的所有充分大深度，至少两个标号的分离位数不超过 $2d+4$，其中至少一个不超过 $2d+2$。例如首角在第三个子步时，三个读数中最低精度的逐深度上极限为 $7$ 位或 $8$ 位。 [三标号的对数区间与精度界](appendix-j-s02-s01-klein64-lcm-prefix.md#klein64-lcm-prefix)

有限前缀还能确定这个上极限 $Z=\limsup_{t\to\infty}\min_i T_i(t)$。把首角读到 $2$ 和 $0$ 的标号分别记为 $H,L$，其归一化无限地址为 $U_H,U_L$。若 $d=1$，取 $\tau=1/2$，否则取 $\tau=4^{-d}$。读满 $n$ 个子步后，两地址的有理前缀区间宽度各为 $4^{-n}$。一旦区间能严格判定 $U_H-e^\tau U_L$ 的符号，每种无限续写都给出同一 $Z$。当 $d\ge2$ 时，正号给出 $2d+1$，负号给出 $2d+2$。当 $d=1$ 时，正号给出 $2$，负号给出 $3$。例如 $d=1$ 时，首角后接中心给出 $U_H/U_L\le28/19<e^{1/2}$，故 $Z=3$。若头四步均读到同一对角位 $(2,0)$，则 $U_H/U_L\ge426/257>e^{1/2}$，故 $Z=2$。利用两标号共同允许的尾数范围，首角之后还需读取的最坏子步数对 $d=1,2,3,4,5$ 依次为 $40,2,8,13,14$，对 $d\ge6$ 则为 $2d+2$。每个数都能取到。唯一不能靠有限前缀判定的是无限全中心记录，此时 $Z=+\infty$。对每个输入态，条件 Born 平均读步数有限。 [有限前缀判据](appendix-j-s02-s01-klein64-lcm-prefix.md#klein64-lcm-prefix) · [最坏读长的推导与复算](appendix-j-s02-s01-klein64-lcm-prefix.md#klein64-lcm-prefix-horizon)

设首角不迟于第 $D$ 个四分子步。读者单遍读入完整的 64 地址帧，在停机时输出 $Z$。计入内部时钟与持久记录后，要在每条满足承诺的输入上给出正确答案，最少需要 $2\log_2D+O(1)$ 个经典位或同样多的零误差量子位。即使只报 $Z$ 的奇偶，存储量的首项仍相同。若读完 $t$ 帧后可免费取得 $t\bmod M$（已知整数 $M\ge1$），最小经典状态数或量子空间维数为 $\Theta(D+D^2/M)$。免费获得绝对帧号 $t$ 时为 $\Theta(D)$。现在让首角位置自由变化，记 $N$ 为首次能确定 $Z$ 的前缀子步数。对归一平面面积 $\lambda$，有 $\lambda(N>n)\sim(226/125)n4^{-n}$。在重心方向 $g=(1,1,1)/\sqrt3$ 的对跖纯态 $r=-g$ 下，八分区的条件 Born 概率满足 $\mathbb P_{-g}(N>n)\asymp4^{-4n/3}$。 [整帧读者的存储界](appendix-j-s02-s01-klein64-lcm-prefix.md#klein64-lcm-prefix-memory) · [平面与 Born 读长尾部](appendix-j-s02-s01-klein64-lcm-prefix.md#klein64-lcm-prefix-tail)

只输出「三个标号中至少一个地址被奇数 $M\ge3$ 整除」，流式读者要记住多少状态？读者必须能在任意整帧结束时回答，计入全部持久记忆。按**当前**偏移 $j=0,1,2$ 排列三个地址余数 $x_j$。蓝图中心使 $x'_j=4x_j+3$，蓝图角 $b\in\{1,2,3\}$ 使 $x'_j=4x_{j-(b-1)}+j$，其中下标取模三、地址取模 $M$。这种排列已记录换标的作用。令 $g=\gcd(M,9)$。同一充分大的深度能达到全部 $M^3/g$ 个相容状态。任取两个不同状态，总有同一段合法蓝图续写使两者输出相反。因此精确经典读者恰需 $M^3/g$ 个状态，零误差量子读者也恰需这么多维。可区分的前缀必须占据正交子空间，而每帧在这些状态上的置换可直接作用于一组正交基。模 $9$ 时是 $81$ 个状态，即 $7$ 个量子比特。取 $M$ 为 $\operatorname{lcm}(1,\ldots,3157846)$ 的奇部时，$\lceil\log_2(M^3/9)\rceil=13\,667\,536$ 个量子比特。[定长区分续写与记忆下界](https://github.com/the-omega-institute/trureturing-experiments/blob/1e50e8a60f820c457ced826bd8e6f99a78710d8b/experiments/quantum-geometry/klein64-path-sampling-notes/divisibility-memory.md#2-translations-by-words-without-net-rotation)。

若终点允许回答「无结论」，三个量子比特就能单侧确证三个余数全部非零。设 $s$ 是公开的四进子步数，取 $r_j=4^{-s}x_j\bmod M$。第 $j$ 个比特存于 $(|0\rangle+e^{2\pi i r_j/M}|1\rangle)/\sqrt2$。蓝图每步只需交换比特的位置并施加已知相位。选定终点后，只测一次 $|---\rangle$，点击概率为 $\prod_{j=0}^2\sin^2(\pi r_j/M)$。只要任一地址被 $M$ 整除，此概率就是零，否则严格为正。大模数时成功概率可以很小。对上述有限窗口所用的 $M$，八个同层前缀和八段等长续写给出零概率与正概率的三角矩阵，所以八维也是下界。 [三比特相位读出与八维下界](appendix-j-s02-klein64-path-sampling.md#klein64-heralded-all-nonzero)。

若要确认的是「**至少一个**地址被 $M$ 整除」，仍允许无结论，设所需最小记忆维数为 $d$。当 $g=\gcd(M,9)$ 且 $M>2g$ 时，有 $3(M-2g)\le d\le3M-2$。上界用 $\sum_{j=0}^2|j,x_j\rangle/\sqrt3$ 存储三个地址的余数。三个分块的振幅和都相等，故可省去两维。在这些分块中检验零余数，点击概率为 $\#\{j:x_j=0\}/3$。下界取 $3(M-2g)$ 个合法前缀，每个都配有一段等长续写，在这些前缀中只对它自身有正点击概率。对上文的有限窗口模数，上下界换算成量子比特都恰为 $4\,555\,848$。[确认至少一个整除所需的记忆](appendix-j-s02-klein64-path-sampling.md#klein64-heralded-one-hit)。

读者还可报告被整除地址的**确切数目**，或答「无结论」。当 $9\mid M$ 时，在起点均匀随机略去一个读者，只存其余两项余数及其槽位。同余不变量确定被略去项模 $9$ 的值。若该值非零，另外两项就给出完整计数。至少一项模 $9$ 非零，因此对每个固定输入和终点，返回计数的概率都至少为 $1/3$。包括被略去的槽位在内，共需 $3M^2$ 个状态。若 $M>18$，用等长续写分别使每个配对前缀成为唯一能报出「二」的前缀，可得维数下界 $3(M-18)^2$。[允许无结论时的完整计数](appendix-j-s02-klein64-path-sampling.md#klein64-heralded-hit-count)。

| 对有限窗口模数的终点输出 | 返回保证 | 最少量子比特数 |
| --- | --- | ---: |
| 确认三个地址均不被整除 | 任一真输入上点击概率严格为正 | 3 |
| 确认至少一个地址被整除 | 任一真输入上点击概率至少为 $1/3$ | 4,555,848 |
| 报告被整除的确切数目 | 任一输入上报数概率至少为 $1/3$ | 9,111,694 |
| 判定是否至少一个地址被整除 | 次次回答 | 13,667,536 |

模 $9$ 的 $81$ 个可达三元组中，$57$ 个的三个坐标都不被 $9$ 整除。它们沿几乎每个固定方向等频出现，所以从根八分球只测一次方向再逐层细分时，在自然密度为 $19/27$ 的深度上，仅用这个筛就能认证全部三条射线。具体地，写 $R(n)=e^\gamma\ln\ln n-\sigma(n)/n$，每条由模 $9$ 认证的射线上的所有合法端点均有 $R(n)>e^\gamma\ln\ln n/100$。[逐方向频率与端点余量下界](appendix-j-s02-klein64-path-sampling.md#klein64-robin-joint-residues)

**三条补零射线可以同时逼近哪些最低余量？（书面推导）** 沿用 §22.4 冻结的 RH 声明，固定任意有限共同蓝图前缀。对每个总深度为 $t$ 的延伸 $W$，记第 $i$ 个标号的射线最低余量为 $m(q_i)=\min_{k\ge0,\,64^kq_i>5040}R(64^kq_i)$。将三个数都除以 $B_t=e^\gamma\ln(t\ln64)$ 并按标号排序。当 $t\to\infty$ 时，每一层的这些有序三元组按 Hausdorff 距离收敛到
$$
\mathcal K=\{x\in[0,1]^3:\max_i x_i\ge1/9\}.
$$
也就是说，所有三元组都靠近 $\mathcal K$，其中每一点在每个充分大的深度都能由某个共同延伸逼近。至少一个地址至多含一次因子 $3$，在补零后仍然如此。其约数比中来自 $3$ 的因子至多为 $4/3$，即饱和值 $3/2$ 的 $8/9$，这给出三条射线中最大的最低余量在最坏情形下的极限比例 $1/9$。[短奇模控制字与三射线的最坏保证](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-joint-ray-limit)

例如，五帧蓝图 $000\mid002\mid010\mid123\mid200$（每帧三位四进数）给出模 $315$ 的余数 $(63,45,210)$。前两个地址分别缺少 $5$、$7$，第三个地址恰含一次 $3$。在更高层保持这些条件，并用中国剩余定理补足增长阈值以内的其他奇素数幂，再在各标号自己的算术射线上补相同数目的零门，三个归一化最低余量便分别逼近 $1/5,1/7,1/9$。补足指定的缺失因子后应用 Axler 的约数和上界，可对每个补零长度同时给出另一侧估计。改变各标号所缺的有限素数集，乘积 $\prod_{p\in F}(1-1/p)$（$p\ge5$）能逼近 $[0,1]$ 中的任意数，从而得到整个区域。区域内每一点到 $(1,1,1)$ 的线段都在其中，但 $(1/9,0,0)$ 与 $(0,1/9,0)$ 的中点在区域外，因此它连通且非凸。[有序极限集与整条射线的双侧估计](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-joint-ray-limit)

在这个比较中，下一帧写什么会改变答案。若三种标号分别获准追加自己的算术零门，单看原始端点时，上述最坏保证的极限系数为 $1/2$；允许一枚零门便已降至 $1/9$。物理实验也可以让三个读者继续观察同一条蓝图，各自在接下来 $K$ 帧内（含当前帧）挑选最低余量，然后比较三者中最大的值。对所有这样的共同记录取最小值，在相同标尺下，$K=0,1,2$ 的极限依次为 $1/2,1/4,1/256$。例如，第二个后续门可以让另一个标号的地址接上零，从而在同一记录的不同时刻实现不同标号所需的二进赋值。[有限算术补零与共同观测](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-common-window-limits) · [任意固定窗长的公式及其证明](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-common-window-limits)

选择标号可以提前到哪一帧？以四帧窗口为例。先共同观察 $r$ 帧，再选一个初始标号。它须保护窗口内每个已见端点，也须保护余下 $4-r$ 帧的每个合法续写端点。对最坏的已见蓝图，所能保证的最低 Robin 余量除以 $e^\gamma\ln(t\ln64)$（$t$ 为窗口起始深度），在 $t\to\infty$ 时的极限如下。

| 已共同观察的帧数 $r$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---:|---:|---:|---:|---:|
| 最佳标号的保证系数 | $2^{-24}$ | $2^{-20}$ | $2^{-14}$ | $2^{-13}$ | $2^{-13}$ |

第三帧一到就能给出看完全窗的保证。一般地，对固定窗宽 $K$，记完全观察的系数为 $G(K)$。若 $1\le r<K$、$n=K-r$，则部分观察的系数为 $\min\{G(K),1/(4\cdot64^n)\}$。这是原胞末位给出的限制。若未来端点含至少 $6n+2$ 个因子 $2$，从选标号那一帧起，算术尾必须全零，当时的地址也须被 $4$ 整除。一次四分中至多一个标号读到末位 $0$。因此，若三个标号各自的最低余量端点都含这么多因子 $2$，其中需要未来续写的端点可以在同一条蓝图上实现。[不同预览时刻的上下界](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-partial-window-commitment)

在有限深度也能直接判正。窗口至多七帧，选标号后至多还剩三帧时，记录各标号是否已读到末二十个二进位全零的地址。选择尚未碰到这种地址、且当前末零数加上剩余帧数的六倍仍小于 $20$ 的标号。这样的标号必定存在，它保护的每个 $a>5040$ 都因 $v_2(a)\le19$ 而严格满足 Robin 不等式。这个末位筛的时间界可以手算：一个标号读到二十个末零时，另两个至多有一个末零，至少再过四帧才可能各自命中。三个标号在同一蓝图上先后命中时，第一次与最后一次至少相隔八帧，共九个端点。下文给出取等例。这三个整数的五进赋值分别为 $0,0,1$，也都能由素数 $5$ 的筛确认余量严格为正。[Hertlein 定理 1、2](https://math.colgate.edu/~integers/s71/s71.pdf#page=2) · [分叉时的选法与八帧地址](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-seven-frame-sign-test)

在连续记录中，七帧证书遇到的整除条件出现得有多频繁？固定奇数 $M\ge1$ 和 $m\ge1$。对任一初始标号，在几乎每个只测一次的根方向上，地址被 $M4^m$ 整除的帧频率为 $p_m/M$。三个标号的命中彼此互斥，所以至少一个命中的频率为 $3p_m/M$。这里 $4^m$ 要求末 $m$ 个四分位连续保留同一角，其平稳概率为
$$
p_m=\frac4{\pi^2}\int_0^{1/(m+1)}
-\ln(1-s)\left(\frac1s+\frac1{2-s}\right)\,ds.
$$
若每帧另取独立均匀的门，同一个四分位条件的概率变为 $4^{-m}$。取七帧证书中的 $M=9,m=10$，单方向下三个标号合计约在 $1.28694\%$ 的帧上命中，是独立均匀门频率的约 $40\,484$ 倍。命中往往连续出现。若按串首等权，一串平均约有 $4.4984$ 帧；若按所有命中帧等权，从该帧至串尾的剩余连续帧数均值却发散。长串贡献的命中帧数与它自身的长度成正比。[命中频率、连续帧与平稳面积的积分](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-zero-hit-frequency)

沿同一条实测方向，一个窗口要经过多少次角点细分才会出现？固定标号、奇数 $M$（$9\mid M$）与包含起点在内的 $W\ge1$ 个连续深度。从该标号被 $M$ 整除的深度起算，要求实际读到的后 $W-1$ 帧都是它的算术零门。它每帧须三次选中同一角。几乎每条方向上，符合这一几何条件的起点比例为
$$
G_W=\frac8{\pi^2}\sum_{j=0}^{\infty}\frac{(6W-5)^{-(2j+1)}}{(2j+1)^2}
\sim\frac4{3\pi^2 W}\qquad(W\to\infty).
$$
在这些实测窗口中，两伴随标号各至少一次被 $M$ 整除的比例为 $B=9\lfloor w^2/3\rfloor/M^2$，至少一条被整除的比例为 $2w/M-B$，其中 $w=\min(W,\operatorname{ord}_{3M}(64))$。这是因为伴随标号的两个命中位置（按每帧分别读 $21,42$ 排序）相差 $1\bmod3$，而起点的余数与随后角胞在平稳测度下独立。因此按全部深度计，出现实测窗口且两伴随标号均命中的频率是 $G_W B/M$。例如 $M=9,W=2$ 时，$G_2\simeq0.11606016$，$B=1/9$，全部深度中约 $0.143284\%$ 开始这样的窗口。[实测窗口、角胞积分与相位计数](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-zero-window-phases)

从每个合格起点数到实际零段末尾，连起点和同一标号的重复整除命中一并计入，平均命中数发散。若只从上一门非零、下一门为零的合格起点计数，均值有限，在 $M=9$ 时约为 $0.70279439$。这里统计的是整除筛的触发次数。[两种抽样的均值](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-zero-window-means)

固定一个标号并要求 $9\mid q_i(t)$，还可让末零数随深度 $t$ 增长。对几乎每个根方向，末 $\lceil\sqrt{t\ln t}\rceil$ 个四进位都是零且满足该整除条件的深度有无穷多个；改为 $\lceil\sqrt t\,\ln t\rceil$ 个末零，两项条件都满足的深度只有有限多个。[增长阈值的级数判据](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-long-zero-threshold)

这条末零串判据也限制了观察三条射线所需的时间。对同一次方向测量，记 $m_i(t)$ 为第 $i$ 个标号在第 $t$ 帧的地址沿补零射线所取的最低 Robin 余量。三个 $m_i(t)$ 除以 $C\ln(t\ln64)$ 都趋于 $1$，其中 $C=e^\gamma$。要看出它们的差别，记录

$$
U_i(t)=\frac{C\ln(t\ln64)-m_i(t)}{C\ln\ln t},\qquad i=0,1,2,\quad t\ge3.
$$

预先给定非减整数窗宽 $1\le w(T)\le T$，观察 $T$ 至 $T+w(T)$ 的所有三元组。对几乎每个根方向，当 $\sum_{T\ge3}w(T)^{-2}$ 收敛时，这些读数与集合 $\{u\in[0,1]^3:\min_i u_i\le8/9\}$ 的 Hausdorff 距离随 $T\to\infty$ 趋零。每个充分晚的窗口都能在给定误差内看到 $(1,1,8/9)$。模九不变量使至少一个地址至多含一个因子 $3$，给出 $8/9$ 的上界。当级数发散时，存在一列窗口，其中三个坐标在整个窗口内同时趋零。在长同角串的入口选定三个余数，可以使三个地址都避开任意预先给定的有限批大于 $3$ 的素数。允许集合包含 $(1,0,0)$，故按最大坐标距离计算的 Hausdorff 距离的上极限恰为 $1$。

取 $w(T)=\lceil T^\beta\rceil$，$0\le\beta\le1$，每个充分晚的窗口能以任意给定精度看到整个集合，当且仅当 $\beta>1/2$。在临界的对数尺度，取 $w(T)=\lceil\sqrt{T\ln T}(\ln\ln T)^a\rceil$（从充分大的 $T$ 开始），相应条件恰为 $a>1/2$。[滑动窗的极限集](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-sliding-window-cover) · [一般窗宽的级数判据](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-window-series-convergence) · [三个坐标同时趋零](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-window-common-collapse)

蓝图的末门还给出一个无条件的算术筛。若写完这帧的整数 $m=64q+g>5040$ 具有非正 Robin 余量，则末门必须为 $21$，且入门偏移 $c=0$。确实，$g\ne0$ 时 $m$ 中因子 $2$ 的指数至多为 $5$；$g=0$ 而 $c\ne0$ 时，前缀最后一次选择的角是 $1$ 或 $2$，其后只可能选中央 $3$，所以 $q$ 中因子 $2$ 的指数至多为 $1$，$m$ 中至多为 $7$。Hertlein 对指数至多 $19$ 的整数已证明 Robin 严格不等式，剩余情形只有从 $c=0$ 写 $111_4$。同一文献界还要求非正端点末尾至少有十个四进零；第一次选角 $0$ 后偏移归零，故末三个完整蓝图帧必为 $21\mid21\mid21$。实际触发严格负停机仍需对端点的余量给出负上界。[Hertlein，定理 1](https://math.colgate.edu/~integers/s71/s71.pdf)

从哨兵 $1$、偏移 $0$ 开始，重复任意至多五帧的蓝图词。在任意一帧截断，再接任意多个算术零门，每个大于 $5040$ 的端点都严格满足 Robin 不等式。只看原始地址时，可以用末尾的 $21\mid21\mid21$ 缩小范围，四、五帧分别只须考察 $253$ 与 $20{,}161$ 个带起点的词。整条射线要用补零后仍然有效的奇因子。若一遍蓝图词就使偏移复原，算术周期为 $h$ 帧；否则为 $3h$ 帧。下段的交替论证表明，地址及其补零后代从不被 $64^d+1$ 整除，$d$ 为周期帧数。$d=h\le5$ 或 $d=3h\le9$ 时，这个模数的素数幂都不超过 $279073$。$h=4,5$ 且偏移改变时，改用 $64^{3h}+1$ 的因子 $S_4=97\cdot257\cdot577\cdot673$ 与 $S_5=13\cdot37\cdot41\cdot61\cdot109\cdot181\cdot1321\cdot54001$。把词拆成前后两半分别制表，$11\,184\,810$ 与 $715\,827\,882$ 个这样的词在全部相位上都没有地址被 $S_h$ 整除。最后，若奇数 $S$ 与 $3$ 互素、素数幂因子都不超过 $300000$，则每个不被 $S$ 整除的 $n>5040$ 都满足 Robin 严格不等式：$\ln\ln n\le30$ 时由 Morrill–Platt 的有限核验；更大时把 $n$ 乘以欠缺的素数 $p$，约数比的相对增长至少为 $(4/5)/300000$，而 Axler 的上界只允许不到 $3.5\cdot10^{-7}$ 的相对增长。[短周期整条射线的证明与计数](https://github.com/the-omega-institute/trureturing-experiments/blob/f87d89fe6108753084b5d89bcc7a95fb75ea705e/experiments/quantum-geometry/klein64-path-sampling-notes/blueprint-period-rays.md) · [Morrill–Platt，定理 5](https://math.colgate.edu/~integers/v28/v28.pdf#page=6) · [Axler，定理 2](https://doi.org/10.1007/s11139-022-00683-0) · [短周期的奇素数轨道核验](https://github.com/the-omega-institute/trureturing-experiments/blob/a1f3c66b2a04cd6e06a66bf3ae6d194184de2b1b/experiments/quantum-geometry/replay/robin-blueprint-period-sieve.py)

任意长度的周期也给出一个可计算的截止。取恢复偏移的算术周期长 $d$，令 $M=64^d+1$。在相位 $0\le r<d$ 处，将该周期切成值为 $L$ 的前 $r$ 帧与值为 $U$ 的余段。此相位从哨兵读出的首个地址是 $x=64^r+L$，完整迭代块的值是 $B=64^rU+L$。因 $64^d\equiv-1\pmod M$，地址余数在 $x$ 与 $B-x$ 之间交替。末个算术四进位是回到偏移 $0$ 的角位 $0$ 或中心位 $3$，故 $U\ne1$。于是 $x$ 与 $B-x=64^r(U-1)$ 的绝对值均在 $1$ 与 $M-1$ 之间。每个前缀地址及其任意算术补零后代 $n$ 都缺少 $M$ 的某个素数幂因子。令 $P=\max_{p^b\parallel M}p^b$，取上述欠缺的素数幂 $p^b$。记 $e=v_p(n)$，则 $p^{e+1}\le P$。乘上 $p$ 使 $D(n)=\sigma(n)/n$ 增长的比例 $\delta=p^{-e-1}/D(p^e)$ 满足 $2/(3P)\le\delta\le1/3$，因为 $p\ge3$ 且 $1\le D(p^e)<3/2$。设 $y=\ln\ln n\ge\max(8,\sqrt[3]{P})$。Axler 对每个大于 $5040$ 的整数 $m$ 给出 $D(m)<e^\gamma\ln\ln m\,(1+0.1209/(\ln\ln m)^3)$，这里取 $m=pn$。由 $\ln\ln(pn)-y\le e^{-y}\ln p\le3e^{-y}\ln y$，有 $y^2(\ln\ln(pn)-y)+0.1209\le3y^2e^{-y}\ln y+0.1209<1/3$，右端在 $y\ge8$ 时递减，在 $y=8$ 约为 $0.255$。于是 $(1+\delta)R(n)/e^\gamma>\delta y-1/(3y^2)\ge y/(3P)$，最后一步用到 $y^3\ge P$，从而 $R(n)>e^\gamma y/(4P)$。因此，对每个给定周期，所有可能非正的合法地址都落在可计算的有限范围内。 [Axler，定理 1.1](https://doi.org/10.1017/S0004972717000624)

对五帧以内的周期，欠缺一个至多 $300000$ 的素数幂就足以认证所有早期端点。Morrill 与 Platt 已验证 $\ln\ln n\le30$ 的范围，而在更大的 $n$ 上，乘入这个素数所得的增长超过 Axler 上界的误差。一至三帧的 $M$ 本身只含这样的素数幂。四、五帧在一块恢复偏移时也可直接处理。若须三块才恢复，取 $M$ 的因子 $S_4=9680454209$ 或 $S_5=1693044841138414829$。把词切为两半，按相位对首半贡献的余数制表，后半查找能使 $x$ 或 $U-1$ 被 $S_h$ 整除的互补余数。两种周期均无匹配。这样一次有限的模运算就覆盖了所有前缀及任意多次补零。[整数重放](https://github.com/the-omega-institute/trureturing-experiments/blob/a1f3c66b2a04cd6e06a66bf3ae6d194184de2b1b/experiments/quantum-geometry/replay/robin-blueprint-period-halves.py) · [Morrill–Platt，定理 5](https://math.colgate.edu/~integers/v28/v28.pdf#page=6)

::: {.theorem #thm-klein64-slot-symmetry title="坐标对称何时保持矩阵单位的乘法" lean="D5/S3/Geometry/UnitQuaternions/OctantAddressAction.chart_split,D5/S3/Geometry/UnitQuaternions/OctantAddressAction.mesh_coordinates_natural,D5/S3/Geometry/UnitQuaternions/OctantAddressAction.depth_parity,D5/S3/Geometry/UnitQuaternions/OctantAddressAction.odd_subgroups,D5/S3/Geometry/UnitQuaternions/OctantAddressAction.depth_three_fixed_counts,D5/S3/Geometry/UnitQuaternions/OctantAddressAction.mirror_transpose,D5/S3/Geometry/UnitQuaternions/OctantAddressAction.no_extension_of_transpose"}
深度 $L\ge1$ 的一个八分球有 $4^L$ 个细面。设 $n=2^L$，把这些面双射到 $n$ 个对象之间的全部有向箭头。要求每个坐标置换都保持箭头复合或反转复合顺序。允许重选编号时，这件事恰在 $L$ 为偶数时可行。$L$ 为奇数时，同一编号至多能实现由一个坐标镜面生成的子群，三级的 $64$ 个面即属此例。如果还指定一个镜面必须恰好交换箭头端点，任一正深度都无法延拓到全部坐标置换。
:::

::: {.proof #pf-klein64-slot-symmetry}
用 $*$ 记中央子面，用 $1,2,3$ 记三个角。这里的中点是两端所选整数向量之和确定的射影射线。给中央子面的每个边中点贴上原边缺少的顶点号。对留住角 $i$ 的子面，把从 $i$ 通往 $j$ 的边中点贴上 $j$。这样，坐标置换逐位作用在地址上。轮换三个坐标只固定全取中央的一个词。另一方面，保持复合的双射必把恒等箭头置换为恒等箭头。若对象置换为 $\sigma$，唯一的箭头 $i\to j$ 就须变成 $\sigma(i)\to\sigma(j)$；反序时再交换端点。三阶轮换必保持复合，因为它在二阶的顺序符号上作用平凡。若它固定 $f$ 个对象，便固定 $f^2$ 个槽。于是 $f=1$，其余对象三个一组，故 $2^L\equiv1\pmod3$。三级有八个对象，可能的 $f$ 是 $2,5,8$，固定槽最少四个。在逐位轮换的符号地址上，Lean 对任意有限对象集与任意端点映射给出[对象数的模三条件](lean:D5/S3/Geometry/UnitQuaternions/OctantSlotSymmetry.card_objects_mod_three)。

把偶数长度的地址分成两个等长的半段，将对应位置的两位编成一组。取对象字母表 $A=\{*,1,2,3\}$。在 $A\times A$ 上同时重排两端，奇置换再反转箭头。相同的两位原样输出。若 $(i,j,k)$ 为循环顺序，把 $(*,i)$ 编成 $(j,k)$，把 $(i,*)$ 编成 $(k,j)$。对两个不同的角 $(i,j)$，令 $k$ 为余下的角。若 $(i,j,k)$ 为循环顺序就输出 $(*,k)$，否则输出 $(k,*)$。这给出十六个槽的双射。偶置换保循环顺序，奇置换倒转它，故各项均满足所需对称性。分别拼接各组的两个端点，便得到任意偶深度的编号。任取块的位置集合，各组分别编码后再拼成两个端点词，[逐块等变性](lean:D5/S3/Geometry/UnitQuaternions/OctantSlotSymmetry.evenEncoder_natural)适用于全部六个坐标置换。

最后，单纯的转置 $(i,j)\mapsto(j,i)$ 与同时重排两端以及反转箭头都可交换。若指定一个镜面恰为转置，三个共轭镜面便只能给出同一个变换，两镜面之积就固定全部槽。但相应三阶转动会移动角子面。单个镜面仍可单独取作转置：它在每个不变父面内固定中央和一个角，因此在深度 $L$ 固定 $2^L$ 个面，恰与转置固定的对角槽数相等。其余面和槽都两两交换，可逐对编号。在非空位置集上，[字面转置障碍](lean:D5/S3/Geometry/UnitQuaternions/OctantSlotSymmetry.literal_transpose_obstruction)直接用全取同一角的词区分两种作用顺序。完整证明由 Lean 内核检查。
:::

**细面地址与矩阵坐标（手工推导）。** 依 [§30.11.2](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-2) 的三胞复合模型，第三层的每个细面给出一个独立读数。单个自旋 $7/2$ 的球面也可给出 $64$ 个独立读数，需要按换框的作用区别两种构造。 按 [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) 的逐层规则，第 $\ell$ 个细分位读作第 $\ell$ 个二能级因子上的 $I,X,Y,Z$ 指标。$2^L$ 给出复合态空间维数，$2^d$ 给出坐标卦限数。深度三的泡利串和矩阵单位分别是 $M_8(\mathbb C)$ 的两组复基。泡利串也是 $\mathrm{Herm}(8,\mathbb C)$ 的实基，其中含偶数个 $Y$ 的 $3^3+3\cdot3=36$ 个串张成实对称子空间，适用于 [§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md) 的实种子算例。 要在同一地址空间中同时计算两端的复合与全部坐标置换，可以明确指定允许的运算。以 $V=M_8(\mathbb Q)$ 的 $64$ 个矩阵单位为地址基，允许左乘 $L_A(X)=AX$ 和右乘 $R_B(X)=XB$。例如，从地址 $(i,j)$ 到地址 $(a,b)$ 的单独跃迁为

$$
L_{E_{ai}}R_{E_{jb}}(E_{k\ell})=\delta_{ik}\delta_{j\ell}E_{ab}.
$$

取遍四个指标就得到全部 $64^2=4096$ 个基本线性映射。因此这两类运算生成的最小有理算子代数恰为 $\operatorname{End}_{\mathbb Q}(V)\cong M_{64}(\mathbb Q)$。任选一套面片编号后，每个坐标置换都在 $V$ 上给出置换矩阵，以共轭作用于这个算子代数。这个构造保留了所有几何换标，同时明确了地址本身与作用在地址上的运算各自怎样复合。

::: {.viz src="octarcon-klein64-holographic-blueprint-dissector" preset="octant-convex-64-mesh-and-six-prime-lock" height="540"}
**八分弧元 $\mathcal{E}_{1/8}$ 的 $64$ 胞严格外凸细分网与六素数停机锁实验卡（`octant-convex-64-mesh-and-six-prime-lock`）。** 三维舞台聚焦第一图层「`E1/8 64 胞外凸网`」：青色与紫色球面圆弧补片在正卦限上展开 $L = 0 \to 1 \to 2 \to 3$ 整数中点四叉细分，高亮中央倒置鱼眼 `0` 分支子胞、三条 $\frac{1}{4}$ 圈边界弧与连续点亮的六素数顶点模方标记 `{2, 3, 5, 7, 11, 13}`（`64/64` 满足 $\det\mathbf{G}_3 > 0$，总角盈恒为 $\frac{1}{4}$ 圈，`手工推导`）；拖动舞台琥珀色手柄踏入反事实 $L = 4$ 档位，舞台即刻标示 `{31, 37, 47}` 素数谱断口，直观印证 $L_{\max} = 3$ 停机锁（蓝色 `LEAN ✓ · 无公理` 锚定半步三射线格拉姆行列式 $\frac{1}{4}$ 的 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）。
:::

---

## 39.11.2 太极克莱因单侧流形 $\mathcal{K}_\Omega$、64 → 64 穿喉极性翻面与 Chair44 幺模生时核 {#sec-ch39-11-2}

接下来在本版锁文件解析出的提交下，汇集十六条支撑齐次缩放不变、体对角六拍旋量轨道、格拉姆非负与圆周互补、经典黎曼猜想、双覆叠换叶与费米反交换、捏合勾股守恒与幂等律、沃尔什—阿达马指针基与维格纳不变公因子、史瓦西喉道对合反演等距、劳维尔对角着陆不动点及 Dottie 余弦全局收敛的通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）：

::: {.theorem #thm-ch39-octarcon-klein64-general-anchors title="齐次保真缩放与体对角六拍旋量轨道、格拉姆非负与黎曼临界线、双覆叠翻叶与费米反交换、捏合勾股守恒与沃尔什指针及公因子、史瓦西喉道反演与对角—Dottie 不动点定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Zeros/GRH.riemannHypothesis,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff,D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments,D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十六项定理严格成立：

1. **非零整齐次保真缩放不变、体对角 $120^\circ$ 六拍旋量轨道、三射线格拉姆非负、射影圆互补与经典黎曼猜想**（[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)、[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)）：对任意整数 $p, q, k \in \mathbb{Z}$ 且 $k \neq 0$，在 `IntRatio.Equivalent` 下 $\kappa(kp, kq) \approx \kappa(p, q)$；体对角旋量 `(1,1,1,1)` 满足 `PythSpinor.SixBeatOrbit`（第 $3$ 拍抵对跖 $-1$，第 $6$ 拍归位 $+1$）；任意非零 `a, b, c : Quad4` 满足 $0 \le \operatorname{detGram3}(a, b, c)$；任意满足 `Nonzero p q` 的整数对 $(p, q)$ 满足 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；且经典黎曼猜想谓词 `RiemannHypothesis` 成立（`riemannZeta` 一切非平凡零点满足 $\operatorname{Re}(s) = \frac{1}{2}$）；

2. **圆周双覆叠无截面与 $360^\circ$ 翻叶提升及约当—维格纳同格点正则反交换律**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)）：平方双覆叠 $\operatorname{square}(z) = z^2$ 不存在连续全局截面，每条满足 $\operatorname{basePath}(0) = \operatorname{square}(\mathrm{initial})$ 的连续底路径具唯一给定初值连续提升，且整圈回路 `fullTurn` 自 $1$ 提升的终点为 $-1$；在 $N$ 格点自旋链上，任意格点 $i \in \mathrm{Fin}\,N$ 的约当—维格纳算符 `fullC i` 满足同格点反交换恒等式 $\operatorname{fullC}(i)\operatorname{fullC}(i)^{\mathrm{H}} + \operatorname{fullC}(i)^{\mathrm{H}}\operatorname{fullC}(i) = \mathbf{1}$；

3. **单比特捏合希尔伯特—施密特勾股分解与舍弃相干质量、任意有限维记录捏合幂等、阿达马阻尼不动点、共享高度沃尔什矩分解与跨语境客观主张不变公因子存在性**（[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`fourier_phase_damping_fixed_iff`](lean:D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff)、[`agreement_walsh_moments`](lean:D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments)、[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）：任意二阶矩阵 $\rho \in \mathrm{QubitMatrix}$ 满足 $\langle\rho,\rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho),\operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho),\rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}$ 且舍弃相干质量为 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；对任意有限指标类 `[Fintype n] [DecidableEq n] [Fintype kappa]` 上满足 `IsRecordMeasurement P` 的投影族 $P : \kappa \to M_n(\mathbb{C})$，恒有 $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$；对阻尼系数 $c \in \mathrm{DampingCoefficient} = [0, 1]$ 且 $(c : \mathbb{R}) \neq 1$ 及 $\rho \in \mathrm{QubitMatrix}$，$\operatorname{fourierPhaseDamping}(c,\rho) = \rho \iff \forall i \neq j,\; \operatorname{hadamardCoordinates}(\rho)_{ij} = 0$；有限指标集 $I, H, K$ 上权重 $w, v$、门族 $a, b$ 与 $M, S \subseteq I$ 满足 $\operatorname{walsh}_S(\operatorname{agreementLaw}(w,v,a,b,M)) = \bigl(\sum_h w(h)\operatorname{gateProduct}_a(S,h)\operatorname{gateProduct}_a(S\cap M,h)\bigr)\bigl(\sum_k v(k)\operatorname{gateProduct}_b(S\setminus M,k)\bigr)$；且任意满足 `ObjectiveInterpretationClaim isFixedMeaning factor` 的跨语境主张必存在公因子 `∃ commonFactor` 使凡满足 `isFixedMeaning context meaning` 者均有 `factor meaning = commonFactor`；

4. **各向同性史瓦西喉道对合反演等距、劳维尔对角自应用着陆不动点与 Dottie 余弦迭代全局收敛**（[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：对实数 $M > 0, r > 0$，反演 $I_M(r) = \frac{M^2}{4r}$ 满足对合 $I_M(I_M(r)) = r$、交换内外叶 $r \lessgtr \frac{M}{2}$、保持面积半径 $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r) \ge 2M$（取等当且仅当 $r = \frac{M}{2}$）及共形因子 $\psi_M(I_M(r))^4(I_M'(r))^2 = \psi_M(r)^4$；若 $g(a_0) = \operatorname{diagonal}(f, g)$ 则 $f(g(a_0, a_0)) = g(a_0, a_0)$；且存在唯一 $\theta \in (0, 1)$ 使 $\cos t = t \iff t = \theta$，一切 $x \in \mathbb{R}$ 满足 $\cos^{[n]}(x) \to \theta$、$\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1 - \theta)$，不命中 $\theta$ 的轨道渐近误差比趋于 $-\sin\theta$。
:::

::: proof
第 1 款约去非零因子 $k^2$、核验六拍幂次与 `Quad4` 平方和分解，并援引冻结库 `GRH.riemannHypothesis`。第 2 款由道路提升唯一性与半角指数 $\exp(i\pi t)$ 导出整圈翻号，并在泡利张量链上核验同格点反对易归一。第 3 款展开 $2\times 2$ 对角／非对角迹正交与阿达马消去 $(c-1)\widetilde{\rho}_{ij}=0$，在任意有限维 `Fintype n` 上应用正交投影幂等消去，对有限高度和因式分解并直接解包客观主张谓词提取 `commonFactor`。第 4 款直接求导核验 $I_M'(r) = -M^2/(4r^2)$ 与算术—几何均值下界 $2M$，代入对角定义求值，并在 $[0, 1]$ 上应用压缩率 $\sin 1 < 1$。完整证明由 Lean 内核检查。
:::

撤去欧氏环境空间制造的“球内／球外”与“无限同心俄罗斯套娃球”低维投影假象后，蓝图第三、第四层将全局单侧拓扑与非周期量子代数锁入同一枚 `Octarcon` / `Klein64` 实体（`MODEL` + `手工推导` / `NUM` + `文献结果`）：

1. **第三层——全局拓扑。** 在实曲面上选择以下配边，把八个 $\mathcal E_{1/8}$ 拼成太极克莱因瓶 $\mathcal K_\Omega$。有理射影坐标记录各面片的顶点和射线。双莫比乌斯带的腰环图像见[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)与[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)。
   - **八个球面片怎样闭合。** 把单位方形划成 $2\times2$ 个方格，每格沿左下至右上的对角线分成两个三角形。左右边按 $(0,y)\sim(1,y)$ 平移粘合，上下边按 $(x,0)\sim(1-x,1)$ 反向粘合。将每个三角形换成单位球面八分片，按原来的端点配对等距粘合长 $\pi/2$ 的大圆弧。商面有 $4$ 个顶点、$12$ 条边、$8$ 个面，故 $\chi=4-12+8=0$。每面再细分 $64$ 胞时，整个瓶上有 $512$ 个细面。

   每块八分片的面积为 $\pi/2$，内部 $K_G=1$。沿开边两侧可展开成球面邻域。每个顶点却接到六个直角，锥角为 $3\pi$，角亏 $2\pi-3\pi=-\pi$。八个面贡献的曲率积分 $8(\pi/2)=4\pi$，与四个顶点的总角亏 $-4\pi$ 相抵。这里得到的是球面锥度量（手工推导）。若要求闭克莱因瓶的度量处处光滑，高斯–博内公式给出 $\int_{\mathcal K_\Omega}K_G\,dA=0$，因而排除处处严格正的高斯曲率。[含锥点的高斯–博内公式，Troyanov 命题 1](https://doi.org/10.1090/S0002-9947-1991-1005085-9) [第 30.8 节](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-curvature-cap) 给出保持指定半径时光滑化一个顶点所需负曲率的锐界。
   - **反向回路与穿喉符号。** 水平绕行 $b$ 一圈保持定向，沿 $x=1/2$ 竖直绕行 $a$ 一圈反转定向。反向粘合把水平绕圈的方向倒过来，故 $aba^{-1}=b^{-1}$。回路 $a$ 与 $a^{-1}$ 都取定向符号 $-1$，$a^2$ 恢复定向，且在竖直底圈上仍绕行两周。沿该方向取双覆叠，相邻两个方形的反向配边复合为恒等，所得定向双覆叠为环面。把每次横穿这条反向接缝计作一次穿喉，回路的定向符号就是 $(-1)^{p_{\mathrm{throat}}}$。所引的[圆周双覆叠提升](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)讨论圆上的平方映射。若再制备两路等幅波包，并将定向符号用作它们的相对相位，模型给出

   $$
   A_{\mathrm{Klein}}(\Psi,p_{\mathrm{throat}})=\Psi+(-1)^{p_{\mathrm{throat}}}\Psi=\begin{cases}2\Psi & (p_{\mathrm{throat}}\ \text{为偶数}),\\0 & (p_{\mathrm{throat}}\ \text{为奇数}).\end{cases}
   $$

   两路振幅的加减由相位假设决定。把这两种读数解释成玻色场与费米物质，还须指定多粒子态及其在粒子交换下的变换律（`MODEL`）。同格点费米算符的反交换关系另见 [`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)。
   - **`64 → 64` 穿喉翻面有限闭环状态机**：因 $L_{\max} = 3$ 全部 $64$ 枚子三角严格外凸、整顶点矩阵 $\mathbf{V}$ 满秩可逆（$\lvert\det\mathbf{V}\rvert = 2^{n_0} \ge 1$），注意力深探任一子块时无需越界踏入有断口的 $L = 4$，而是穿过鱼眼喉道执行莫比乌斯极性换列 $\mathbf{a} \leftrightarrow \mathbf{b}$（行列式反号而归一化格拉姆行列式 $\det\mathbf{G}_3 > 0$ 不变），将该子块重整为新一代 $L' = 0$ 母原胞再分 $64$ 次，闭合成无无穷的 Base-64 状态机。

   双侧门 $T_{u,v}(q)=uq\bar v$ 的两个因子独立取自 $S=\{(1\pm i\pm j\pm k)/2\}$，即 $24$ 元 Hurwitz 单位群 $H$ 中实部为 $1/2$ 的八个单位（`MODEL` / 手工推导）。这 $64$ 个单步门在选定的克莱因粘合中作用于四元数载荷。回到 §39.1 母模型，单位因子满足 $T[x,y,z]=[Tx,Ty,Tz]$（消去中间逆元），左右单位乘法保实内积，故保持母读数 $\kappa_A$ 及其平方变换 $\kappa_P=(2\kappa_A-1)^2$。取母模型为源、恒等映射为参照，[`preserves_iff_exists_mul_mul`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.preserves_iff_exists_mul_mul) 刻画所有保迁移、保母读数的实单位四元数映射为 $q\mapsto pqr$（$p,r$ 为实单位四元数）。有理因子给出有理射线上的自同构。取整数坐标四元数 $a,b,u,v:\mathrm{Quaternion}$，其中 $u,v\ne0$。冻结的 `kappa_heap_invariant` 给出原始读数 $\kappa(\operatorname{triad}(a,u,v),\operatorname{triad}(b,u,v))$ 与 $\kappa(a,b)$ 之间的 `IntRatio.Equivalent`。专门化到射影射线时还须 $a,b\ne0$。由模方可乘性，$a\bar u v$ 与 $b\bar u v$ 的模方均非零，故该等价关系给出射影读数相等。清分母后得到有理射线上的恒等式，共轭将右乘转为左乘。见 [`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)。由附录的两步乘积 $S^2=H\setminus\{-1\}$，任取 $h\in H$，总能选 $s\in S$ 使 $hs^{-1}\ne-1$，故 $S^3=H$。同一带符号算子的因子对恰相差一个共同符号。恰好一、二、三步的门字给出 $64,287,288$ 个带符号算子，其中两步只缺 $-I$。射影下另认同整体正负号，$-I$ 与 $I$ 同类，三种步长的计数依次为 $64,144,144$。[附录 G 的两步计数](https://github.com/the-omega-institute/trureturing-books/blob/b825fe4c08e4886fe30ec9c33fed9b61bc64ed2f/books/omega-unification/zh/appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-each-gate-ten-two-step-words) 按 $(+,-)$ 字典序排列八个单位 $s_0,\ldots,s_7$，$k$ 的符号变得最快。用 $8a+b$ 编号门 $(s_a,s_b)$，每个新门从左复合。三帧的 $262144$ 个有序词中，Robin 的 $1024$ 项候选表占 $269$ 个带符号算子类，$54$ 项紧表占 $42$ 类。每个命中的类还包含表外地址。仅恒等算子便对应 $640$ 个词，其中两张表都只收录 $478170$，它由哨兵 $1$ 后接三个门 $52,47,26$ 生成。它补一帧零时余量最低，为 $0.4632097019\ldots$。同一算子的 $262144$ 由三个零门生成，在原址达到最低值 $2.4951791767\ldots$。两词从同一整数载荷 $64(1,0,0,0)$ 出发，每一步都可整除。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py) 从已知父址 $478170$ 再补若干零门，原生算子使四元数虚轴按 $i,j,k$ 三拍循环，而 $1/478170$ 的六十四进制循环节长为 $330$。从完整 $330$ 帧中均匀抽取停下的时刻，读出完整带符号算子或三个轴可区分的载荷后，还剩 $110$ 个等可能的算术相位。若再接一个独立的 $D$ 维寄存器，每个零门施同一幺正，末次读准算术相位的最佳概率为 $\min(1,D/110)$，$D=8$ 时为 $4/55$。若原生读者只得到沿三个 Bloch 正轴之一制备的一枚量子比特，其单独成功率为 $(1+\sqrt{2/3})/330$。三个比特态两两内积非零，这种读者须配 $330$ 个独立辅助维度才能次次读准。这里所读的是停止时刻模算术循环节的余数。 [@rem-klein64-robin-terminal-phase] 令 $t=2\ell-1$、$X=64^\ell$，在该层 $X-1$ 或 $X+1$ 的倍数中均匀取一个父址。计入哨兵后，前一族的六十四进字两半逐位互补，后一族两半相同。每个 $\ell\ge3$ 时，两族分别恰占 $32$ 和 $98$ 个带符号算子。前一族在这 $32$ 个算子上的条件分布趋于均匀。后一族的门词形如 $w,1,w$，若 $w$ 的积为 $A$，则终端为 $(A g_1)^2g_1^{-1}$，这 $98$ 个算子的极限概率从 $1/144$ 至 $5/72$ 不等。 [带符号终端律的精确枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/robin-mirrored-hurwitz.py#L33-L83)分别在各族的所有父址与所有补零端点上取最低 Robin 余量，两者都无条件趋于 $e^\gamma\ln2>0$。 [@rem-klein64-robin-mirrored-minimum]当 $\ell=3$ 时，两族的最低值分别为 $0.5258209513\ldots$ 与 $0.8013297225\ldots$，由父址 $1874322450$ 和 $1816664850$ 各补一帧零取得。 [五帧区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/robin-mirrored-hurwitz.py#L86-L158)

   **<a id="robin-native-query-minimum"></a>从原生门能读出 Robin 射线在哪一帧最低吗？（手工推导与有限区间核验）** 取三帧常词 $(d,d,d)$。例如 $d=0,1$ 给出父址 $262144,266305$，前者在原址最低，后者补一帧零才最低。把同一门连续作用在一个载荷上，三次后都回到恒等算子。若三个实际门各作用在一个预备好的四维槽，保留一次联合测量，就能对全部 $64$ 个输入都读对极小位置。所需平行查询次数恰为三，三次时还需一个至少四维的参考。额外重放第四次时，四个查询槽自身就已足够。

   怎样用三个槽？取 $D(q)=iq\bar i$，将 $I$ 和 $D$ 各自的四阶实矩阵按列排列、除以 $2$，得到两个单位向量。第一查询槽与参考共享 $I$ 对应的向量，第二、第三查询槽共享 $D$ 对应的向量。两块的张积只有 $16$ 个非零振幅，都是 $\pm1/4$。比较两个门时，若任一侧的相对 Hurwitz 单位为纯虚轴，第一块的重叠为零；若为半单位，它把 $i$ 送往另一坐标轴，第二块的重叠为零。因此所有不同门的输出都正交。对每个父址 $q_d=64^3+4161d$ 单独核算，$20$ 条射线在原址取得唯一最低点，另外 $44$ 条在 $64q_d$ 取得。两类间的 $1760$ 个有序对遍及全部 $143$ 个非恒等射影相对门，因此只问极小位置也要求相同的正交条件。全部射线的最低余量均为正。[@rem-klein64-robin-constant-query-proof] · [群查询的表示论方法](https://doi.org/10.22331/q-2021-03-07-403)

   若第一门之后就揭晓两个候选，一个四维槽和两次查询已能确定极小位置，且全程可用齐次整数振幅。若候选在第一门前就已给定，两类极小位置之间的 $1760$ 个有序对中，有 $1624$ 对能用一次任意实振幅的查询分开。只给一个齐次整数槽时，一次能分开 $876$ 对。其差额 $748$ 对的障碍很具体：一条有理单位向量必须垂直于 $(1,1,1)$ 或它的符号变体。清分母会得到 $D^2=2(X^2+XY+Y^2)$；本原整数解右侧的二进赋值为一，平方无法取这个值。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/quantum-geometry/replay/robin-hurwitz-products.py)

   将穿喉在四元数载荷上建模为 $J(q)=\bar q i$。共轭反转乘积次序，故 $J([x,y,z])=[Jz,Jy,Jx]$，而共轭与右乘 $i$ 都保实内积，保持 $\kappa_A$ 及 $\kappa_P$；$J$ 还保有理射线，因而是到反向三元结构的同构（手工推导）。共轭 $C(q)=\bar q$ 把 $T_{u,v}$ 变为 $T_{v,u}$，而 $J=T_{1,-i}C$。$C$ 翻转三个虚轴，故 $\det J=-1$。两次穿喉给出 $J^2(q)=-iqi=T_{i,i}(q)$，回到双侧门群。加入 $J$ 后，闭包由原来的 $288$ 个保定向、保迁移自同构及 $288$ 个反定向、反序反自同构组成，共 $576$ 个带符号算子，或 $288$ 个射影算子。$J^2$ 在子午平面 $\operatorname{span}_{\mathbb{R}}(1,i)$ 上恒等，而 $J^2(1+j)=1-j$，与 $1+j$ 的射影方向也不同。

   **哪些水平回路与一次穿喉相容？**（门群结构由模型内手工推导。）共轭 $C$ 的平方为恒等，且它交换左右因子。因此带符号门群是 $((H\times H)/\{(1,1),(-1,-1)\})\rtimes C_2$，其中 $C_2$ 由 $C$ 生成。射影化后可独立改变两因子的符号。因 $H/\{\pm1\}$ 是正四面体旋转群 $A_4$，射影门群为 $(A_4\times A_4)\rtimes C_2$。用反定向门 $A=T_{x,y}C$ 表示竖直回路 $a$，用 $B=T_{u,v}$ 表示水平回路 $b$，其中 $x,y,u,v\in H$。曲面的关系 $aba^{-1}=b^{-1}$ 要求这两个门满足同一关系。这一步选取的是基本群在载荷上的一个有限像，曲面上的水平绕数仍可取任意整数。

   记 $h=xy$。比较 $ABA^{-1}=T_{xvx^{-1},yuy^{-1}}$ 与 $B^{-1}=T_{u^{-1},v^{-1}}$ 可见需要检查两个因子。对任意实单位四元数因子 $x,y,u,v$ 和 $\varepsilon\in\{1,-1\}$，回路词 $ABA^{-1}B$ 将每个单位输入 $q$ 送到 $\varepsilon q$，当且仅当 $xvx^{-1}=\pm u^{-1}$ 且 $huh^{-1}u^{-1}=\varepsilon$（[`loop_iff`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff)）。正号给出 $ABA^{-1}=B^{-1}$，负号给出 $ABA^{-1}=-B^{-1}$，两者在射影群中都满足回路关系。将 $x$ 或 $u$ 变号，分别改变 $A$ 或 $B$ 的整体符号，却逐点保持整个回路词（[`loop_sign_invariant`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant)）。所以负号的射影解无法靠改选带符号代表提升。

   回到 $H$，固定标架与 $A$，依次统计带符号的 $B$、射影的 $B$、其中能提升为带符号解的射影 $B$。当 $h$ 为中心元 $\pm1$、纯虚坐标单位 $\pm i,\pm j,\pm k$、半整数单位时，这三个数分别为 $(24,12,12)$、$(4,4,2)$、$(6,3,3)$（[`fixed_throat_counts`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.fixed_throat_counts)）。带符号解数是 $H$ 中与 $h$ 交换的单位数，射影解数是 $h$ 在 $A_4$ 中的像的中心化子阶，一对相反的带符号解给出一个可提升的射影解。对 $A$ 的全部 $144$ 个射影选择求和，共有 $576$ 对射影解，其中 $504$ 对可提升，$72$ 对受阻（[`fixed_frame_counts`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.fixed_frame_counts)）。允许原生门换标架时，共轭类总数见 [@thm-ch39-klein64-signed-marked-orbits] 与 [@thm-ch39-klein64-projective-marked-orbits]，提升细分见 [@thm-ch39-klein64-marked-conjugacy]。允许保留门群的环境正交换标架时，见 [@prop-ch39-klein64-ambient-frames]。这些数从何而来，换一个群又会怎样，见 [@rem-ch39-klein-bottle-gate-pairs]。

   现在把水平门 $B$ 限于单步原生门，即 $u,v\in S\subset H$，其中 $S$ 由实部为 $1/2$ 的八个单位组成。取 $A=C$ 时，$v=\pm u^{-1}$ 中只有 $v=u^{-1}$ 属于 $S$，故恰有八个水平门 $B=T_{u,u^{-1}}$。由 $u^3=-1$ 得 $B^3=T_{-1,-1}=I$，而 $B(1)=u^2\ne1$。因此每个门的阶都是三，反向绕行给出不同的门 $B^{-1}$。取 $A=J$ 时，$xy=-i$ 的共轭翻转 $u\in S$ 的 $j,k$ 分量，同时保留其实部，故没有原生单门满足射影关系。在闭包中则可取 $B=T_{j,j}$，此时 $JBJ^{-1}=-B^{-1}$。它的射影类满足回路关系，两种带符号提升都保留这个负号。

::: {.theorem #thm-klein64-octant-holonomy title="八块球面八分片的展开" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.closed_frames_iff_even D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.tetrahedralEquiv_compose D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.card_evenFrame D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.base_link_order_two D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/MinimumDevelopingSheetCount.necessary_single_valued_cover_degree D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalCompletionGenus.spherical_development_oriented_euler_genus D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalBottleRegularCover.spherical_development_bottle_regular_cover D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalBottleBranchValues.spherical_development_bottle_branch_fibers D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingCover.spherical_development_cover_on_regular_values D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingCover.spherical_development_axis_branch_fibers D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalCoverHolonomyKernel.regular_frame_cover_realizes_holonomy_kernel D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalMinimumConnectedCover.single_valued_spherical_cover_minimal"}
在上述配边得到的克莱因瓶上，取去掉四个锥点的曲面。把一块面画在单位球面上，跨边连续展开，沿闭路回来时，初始面片的坐标标架恰有 $24$ 种可能。它们构成正四面体的全等距群 $S_4$。使展开成为单值映射的最小连通覆盖有 $24$ 层，补回锥点后是亏格 $25$ 的定向闭曲面。它到单位球面的展开是 $24$ 次分支覆盖。
:::

::: {.proof #pf-klein64-octant-holonomy}
先给初始面片的三个顶点贴上 $+e_1,+e_2,+e_3$。跨过其中一条边时，两个公共顶点不动，对面的顶点换到原轴的另一端。每条边都把方格对角线下方的三角形接到上方的三角形，两条接缝也如此。因此闭合面路跨过偶数条边，标架的三个符号之积为 $+1$。

再把方形坐标放大两倍，让格点坐标 $x,y$ 取整数，按 $c=x+y\bmod 3$ 给顶点着色。每面三色俱全。在切开的方形内，相邻两面的对顶点同色，因而颜色标记的是同一条无向轴。左右粘合使 $c\mapsto c+2$，从上边穿到下边使 $c\mapsto 1-c$。两条缝都可以单独跨一次，再沿方形内部避开顶点回到起点。这两个置换生成 $S_3$。绕一个锥点一周经过六个直角，展开后的标架绕该顶点所在轴转过 $3\pi\equiv\pi\pmod{2\pi}$，另两轴同时变号。用颜色三循环共轭便得到三个双变号。因此闭路给出所有偶数次变号的带符号置换，共 $4\cdot6=24$ 个。它们忠实置换四个正四面体顶点 $(\pm1,\pm1,\pm1)/\sqrt3$（取符号积为 $+1$），故群同构于 $S_4$。[闭路标架的分类](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.closed_frames_iff_even) · [四面体顶点置换的复合](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.tetrahedralEquiv_compose) · [回返标架数](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.card_evenFrame) · [绕角点一周所得变换的阶](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingHolonomy.base_link_order_two)

[单值展开的层数下界](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/MinimumDevelopingSheetCount.necessary_single_valued_cover_degree)。如果闭合面路的提升终点决定展开后的四个四面体顶点读数，那么 24 种读数组合必须对应至少 24 个不同终点。闭路作用的核给出 $24$ 层覆盖。[闭路作用的核](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalCoverHolonomyKernel.regular_frame_cover_realizes_holonomy_kernel)任何允许单值展开的连通覆盖，其闭路都属于这个核，故必经由该覆盖分解。[最小连通覆盖](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalMinimumConnectedCover.single_valued_spherical_cover_minimal)每个锥点附近的小圈的作用阶为 $2$，所以补点时原来每点上方有 $12$ 点，到克莱因瓶的局部次数为 $2$，新锥角为 $6\pi$。补齐的曲面有 $48$ 个顶点、$288$ 条边、$192$ 个面，球面展开诱导的定向延伸过补点。由 $2-2g=48-288+192=-48$ 得 $g=25$。到球面的映射在补点处局部绕三周，在其余处是局部等距。用总面积 $192(\pi/2)$ 除以 $4\pi$ 得到次数 $24$。六个有符号的轴端点构成群的同一轨道，各有八个局部次数为三的原像。 [相容定向与亏格](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalCompletionGenus.spherical_development_oriented_euler_genus) · [瓶侧的正则覆盖](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalBottleRegularCover.spherical_development_bottle_regular_cover) · [瓶侧的分歧纤维与局部圆盘](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalBottleBranchValues.spherical_development_bottle_branch_fibers) · [去点球面的覆盖](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingCover.spherical_development_cover_on_regular_values) · [球面侧的分歧纤维与局部圆盘](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/SphericalDevelopingCover.spherical_development_axis_branch_fibers)
:::

::: {.proposition #prop-klein64-spherical-factorization title="球面展开的阿贝尔分解" status="written-proof" proof="pf-klein64-spherical-factorization" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 39.11, Abelian factorization of the spherical development" request="https://github.com/the-omega-institute/trureturing-requests/issues/1490"}
上述亏格 $25$ 曲面 $X$ 到球面的 $24$ 次展开分成两步。第一步是到亏格 $4$ 曲面 $Y$ 的八重无分歧覆盖，球面展开的全部覆盖变换组成 $C_4\times C_2$，其轨道正是这一步的纤维。第二步是 $Y$ 到球面的三重循环覆盖。在把六个坐标轴端点送到 $0,\infty,\pm1,\pm i$ 的保向立体投影坐标中，$Y$ 是 $w^3=z(z^4-1)$ 的光滑紧化，第二步取 $z$ 坐标。Swinarski 的亏格四曲线表亦给出了该方程。[原论文](https://arxiv.org/abs/1607.04778) · [作者的曲线条目](https://faculty.fordham.edu/dswinarski/RiemannSurfaceAutomorphisms/Genus-4/Genus-4-72-42.htm)
:::

::: {.proof #pf-klein64-spherical-factorization}
把方格坐标放大两倍，令 $\omega=e^{2\pi i/3}$，用复数 $x+y\omega$ 记点 $(x,y)$。下三角形成为朝上的单位正三角形，上三角形成为朝下的，合起来铺满以 $\mathbb Z[\omega]$ 为顶点集的平面。左右粘合成为 $z\mapsto z+2$，上下粘合成为 $z\mapsto-\bar z+2+2\omega$，后者的平方是平移 $2\sqrt{-3}=2+4\omega$。所以瓶是 $\mathbb C/\Lambda$，$\Lambda$ 由这两个映射生成，其中的平移组成格 $L=\langle2,2\sqrt{-3}\rangle$。顶点 $a+b\omega$ 的颜色仍取 $a+b\bmod3$，零色顶点组成格 $J=\sqrt{-3}\,\mathbb Z[\omega]$。相邻两块的对顶点同色，故展开时颜色就是无向轴。每跨一边只改一个符号，故可令三个符号之积在朝上的三角形上为 $+1$，朝下的为 $-1$。每块三角形恰有四种这样的摆法，绕它的一个顶点走一周便使另外两轴变号，因此所有“三角形连同摆法”沿边拼成一张连通曲面 $P$。$P$ 的两块在瓶上给出同一面的同一标架，当且仅当它们相差 $\Lambda$ 中一个保持颜色的元素。平移以外的元素在颜色上都是对换，所以只剩格 $I=L\cap J=\langle6,2\sqrt{-3}\rangle$，$X=P/I$。

映射 $z\mapsto\omega^kz+b$（$b\in J$）组成群 $\Gamma_1$。它们保持颜色，也不对调朝上与朝下的三角形，可以搬动 $P$ 的块而不改摆法，展开因此不变。若某个元素把一块三角形搬到自身，就固定三个异色顶点，只能是恒等。朝上的三角形模 $J$ 有三块，再模 $\omega$ 的旋转只剩一块，朝下的也一样。于是 $P/\Gamma_1$ 有 $2\cdot4=8$ 块，摆法各异，正是单位球面 $S^2$ 的八块。令 $Y=P/J$，展开便分解为 $X\to Y\to S^2$。$P$ 的顶点都在 $\mathbb Z[\omega]$ 的点上方，$J$ 中不属于 $I$ 的平移不固定 $X$ 的任何顶点，故 $J/I$ 在 $X$ 上自由作用，$X\to Y$ 处处无分歧。两个格同除以 $\sqrt{-3}$，得 $J/I\cong\mathbb Z[\omega]/\langle2,4\omega\rangle\cong C_2\times C_4$。去掉六个轴端点后，$P$ 到球面是以 $\Gamma_1$ 为群的正则覆盖，所以 $X$ 的展开的全部覆盖变换组成 $N/I$，$N$ 是 $I$ 在 $\Gamma_1$ 中的正规化子。$I$ 的最短非零向量只有 $\pm2\sqrt{-3}$，乘以 $\omega$ 就离开 $I$，故 $N=J$，覆盖变换恰为 $J/I$，其轨道正是第一步的纤维。由 $\chi(Y)=-48/8=-6$ 得亏格四。

第二步的群是 $\Gamma_1/J\cong C_3$，由乘以 $\omega$ 生成。展开保持定向：朝上的三角形逆时针读颜色为 $0,1,2$，符号积为 $+1$，朝下的次序与符号同时相反。绕任一轴端点正向走一小圈，在平面上依次经过同一顶点处的四块三角形，转过 $240^\circ$，相应的元素线性部分总是 $\omega^2$。因此六个小圈都作同一个三循环。函数 $z(z^4-1)$ 有五个单零点，在无穷远的阶为 $-5\equiv1\bmod3$，开三次根在六处的正向单值化置换也都相同。选定循环群的生成元后，两个去点球面的覆盖有相同的单值化表示，故同构，此同构在六个三重分歧点延拓。于是得到所写曲线及其球面映射。
:::

同一组格还能读出球面闭路作用在 $24$ 张片上的单值群。$\Gamma_1$ 中的共轭只把平移量乘以 $\omega$ 的幂，所以这个群是 $\Gamma_1$ 模去 $I$ 中对乘以 $\omega$ 封闭的最大子格。除以 $\sqrt{-3}$ 后，$I$ 成为全部 $a+b\omega$，其中 $a$ 为偶数、$b$ 被 $4$ 整除。$\omega(a+b\omega)=-b+(a-b)\omega$ 仍满足这两条，当且仅当 $a$ 也被 $4$ 整除，故最大子格是 $4J$。球面单值群因此是 $\Gamma_1/4J\cong C_4^2\rtimes C_3$，阶为 $48$。由 $[I:4J]=2$，正则闭包 $P/4J$ 到 $X$ 是二重覆盖。平移不固定顶点，覆盖无分歧，亏格为 $1+2(25-1)=49$。瓶侧的 $24$ 个标架变换、球面上的 $8$ 个覆盖变换以及球面闭路诱导的 $48$ 个置换由此各有具体的作用对象。[格的计算](#pf-klein64-spherical-factorization)

和乐群 $S_4$、亏格 $25$、亏格四的中间曲线，哪些来自反向粘合，哪些来自 $2\times2$ 这个尺寸？把同一张三角形密铺按各种方式卷成闭曲面，答案就能分开。

::: {.remark #rem-ch39-octant-tiled-holonomy title="每个顶点接六块八分片的闭曲面：和乐群与共同的亏格四曲线（手工推导）"}
**手工推导。** 有限多块八分片沿整边两两粘合，端点对端点，同一块的两条边也可互粘。设所得闭曲面 $S$ 连通，每个顶点恰接六个角。把每块换成边长为 $1$ 的正三角形，$S$ 就成为商 $\mathbb C/\Lambda$，其中 $\Lambda$ 由三角形密铺的对称变换组成，在平面上自由作用，商紧。反过来，每个这样的 $\Lambda$ 都给出一张这样的曲面。密铺的顶点集取为 $\mathbb Z[\omega]$，$\omega=e^{2\pi i/3}$。记 $L$ 为 $\Lambda$ 中的平移组成的格，$J=\sqrt{-3}\,\mathbb Z[\omega]$，$I=L\cap J$。从一块面出发跨边展开，沿闭路回来的标架变换组成和乐群 $\mathrm{Hol}(S)$，换初始标架只把它共轭。它的阶是 $4\,[\Lambda:L]\,[L:I]$，同构型见下表，其中 $V_4$ 是行列式为 $1$ 的对角 $\pm1$ 矩阵群。

| 曲面 $S$ | $L\subset J$ | $L\not\subset J$ |
| --- | :---: | :---: |
| 环面 | $V_4$ | $A_4$ |
| 克莱因瓶，滑移反射的轴垂直于一族边 | $8$ 阶二面体群 | $S_4$ |
| 克莱因瓶，滑移反射的轴平行于一族边 | $\{\pm1\}^3$ | $A_4\times C_2$ |

去掉顶点，取使展开单值的最小连通覆盖，再补回顶点，所得闭曲面记作 $\hat S$。在同构意义下，$\hat S$ 连同它的球面展开只由 $I$ 决定。展开次数为 $[\mathbb Z[\omega]:I]$，$\hat S$ 的亏格比次数多一。展开分解为 $\hat S\to Y\to S^2$，$S^2$ 为单位球面。第一步是以 $J/I$ 为群的无分歧正则覆盖，第二步对所有 $S$ 都相同，就是 [@prop-klein64-spherical-factorization] 中的曲线 $w^3=z(z^4-1)$ 及其坐标 $z$。
:::

证明仍靠三种颜色。绕任何顶点一周都转过 $3\pi$，相当于绕该顶点所在的轴转半圈。展开后，一块面的三个顶点各在一条轴上，这三个半圈合起来已经给出整个 $V_4$。剩下只需看 $\Lambda$ 怎样置换颜色、是否对调朝上与朝下的三角形，这两件事都写在它的平移和滑移反射里。

回到本页的瓶。宽 $p$ 格、高 $q$ 格的网格照上文方式反向粘合，得到 $L=\langle p,q\sqrt{-3}\rangle$，轴垂直于一族边，$L\subset J$ 当且仅当 $3\mid p$。$p=q=2$ 时群为 $S_4$，$I=\langle6,2\sqrt{-3}\rangle$ 的指数是 $24$，亏格是 $25$。若把 $2\times2$ 网格的上下边改为平移粘合，群缩为 $A_4$，展开次数为 $12$。若保留反向粘合而把宽度改为 $3$，群只剩 $8$ 阶。所以和乐群的阶 $24=4\cdot2\cdot3$ 中，每个因子各有来源：锥点给出 $4$，反向粘合给出 $2$，宽度不被 $3$ 整除给出 $3$，高度不影响和乐群。亏格四的曲线则与尺寸和扭转都无关。

六个角的条件不能省。若不限制顶点处的块数，$48$ 个带符号置换矩阵所成群的每个子群都是某张八分片曲面的和乐群。颜色给出的轴置换见 S. Fisk，“Geometric Coloring Theory”（*Adv. Math.* **24**, 298–340, 1977，DOI [10.1016/0001-8708(77)90061-5](https://doi.org/10.1016/0001-8708%2877%2990061-5)）；带符号的和乐见 I. Izmestiev，“Color or Cover”（2015，[arXiv:1503.00605](https://arxiv.org/abs/1503.00605)，定义 2.2）；克莱因瓶上的六正则图由 S. Negami 与 C. Thomassen 分别分类，两种分类的对照见 M. Kasai 等，“Note on 6-Regular Graphs on the Klein Bottle”（*Theory Appl. Graphs* **4**(1), 第 5 篇, 2017，DOI [10.20429/tag.2017.040105](https://doi.org/10.20429/tag.2017.040105)）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch39-structure-theorems/octant-tiled-surface-holonomy.md)

::: {.viz src="octarcon-klein64-holographic-blueprint-dissector" preset="taiji-klein-waist-parity-and-throat-reflux" height="540"}
**太极克莱因单侧流形 $\mathcal{K}_\Omega$、$\frac{1}{2}$ 腰环奇偶自旋门与 `64 → 64` 穿喉回流实验卡（`taiji-klein-waist-parity-and-throat-reflux`）。** 三维舞台开启第二图层「`太极克莱因流形与喉道`」并叠合八分球线框：阴阳双莫比乌斯带沿青色 $\kappa^* = 1/2$ 赤道 S 腰环无折痕缝合（$\chi = 0$），喉道流线展示 `[1:k] ↔ [k:1]` 与 `64 → 64` 翻面回流；拖动舞台琥珀色手柄遍历穿喉世代 $p_{\mathrm{throat}} \in \{1, 2, 3, 4\}$，奇数次（$360^\circ$，相位 $-1$）显现紫色费米泡利相消与 $30{,}030$ 无平方因子物质晶格，偶数次（$720^\circ$，相位 $+1$）显现青色玻色同相倍增 $2^6 = 64$（绿色 `LEAN ✓` 锚定 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR) 与 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）。
:::

沿球面闭路展平后，八个象限的坐标可能被重排。若要求密度帧在这些重标号下保持相同，几何读者还能分辨哪些地址？把八个振幅标签取为三个坐标的符号。标架群置换坐标并翻转偶数个符号，所以符号乘积为正的四个标签是一组。用对顶映射为另外四个配上相同的四面体顶点编号。这时每个标架变换对两组施加同一个 $S_4$ 置换。[@thm-klein64-octant-holonomy]

若五个比特各自发生独立退极化，误差取决于总自旋的分布。[含噪顶点的最优翻面](appendix-j-s06-depolarized-cube-antipode.md)

::: {.theorem #thm-klein64-cube-antipode title="立方体八条射线的翻面代价" lean="D5/S3/Quantum/PureState/CubeAntipodeOptimality.four_tensor_cp_upper D5/S3/Quantum/PureState/CubeAntipodeOptimality.at_most_three_tensor_zero D5/S3/Quantum/PureState/CubeAntipodeOptimality.four_tensor_attains D5/S3/Quantum/PureState/CubeAntipodeOptimality.at_least_five_exact D5/S3/Quantum/PureState/CubeAntipodeHolonomy.improper_bloch_transport"}
把正四面体四个顶点及其对跖点视为 Bloch 球上的八个纯量子比特态。给定其中一个未知态的 $N$ 份相同副本，若完全正、迹不增的成功分支必须精确输出它的对跖态，则最优最坏情形成功率在 $1\le N\le3$ 时为零，在 $N=4$ 时为 $2/3$，在 $N\ge5$ 时为一。若要求在这八个态上实现任一反向球面等距，沿闭路展开八分体所得者也在其中，成功率相同。
:::

::: {.proof #pf-klein64-cube-antipode}
旋转坐标，可将八个自旋向量写成 $(1,z)/\sqrt{1+|z|^2}$，其中 $z=ri^j$、$j=0,1,2,3$，两条纬圈的 $u=r^2$ 分别为 $2\pm\sqrt3$。对称张量空间上，每个 Kraus 算子的两行给出次数至多为 $N$ 的多项式 $(P,Q)$，在未归一化输入上取值。目标为纯态，故每一项都须满足 $uQ+zP=0$。在每条纬圈上模 $z^4-u^2$ 比较系数。若 $N\le3$，得 $q_0+up_3=0$ 和 $uq_j+p_{j-1}=0$（$1\le j\le3$）。两个不同的 $u$ 迫使系数全零。若 $N=4$，常数和一次项分别给出 $q_0+up_3+u^2q_4=0$ 与 $p_0+uq_1+u^2p_4=0$，其余两项同前。两纬圈满足 $u^2-4u+1=0$，所以解空间恰由 $A=(1+z^4,-4z)$ 和 $B=(-4z^3,1+z^4)$ 张成。 Lean 验证全张量输入的 [归一化迹](lean:D5/S3/Quantum/PureState/CubeAntipodeOptimality.tensor_spinor_trace) 和 [至多三份的零成功率](lean:D5/S3/Quantum/PureState/CubeAntipodeOptimality.at_most_three_tensor_zero)。

在四份输入的归一化 Dicke 基底 $|j\rangle$ 中，未归一化自旋态的第 $j$ 个坐标为 $\sqrt{\binom4j}z^j$。相应的两个算子 $K_A,K_B$ 只在 $S=\operatorname{span}\{(|0\rangle+|4\rangle)/\sqrt2,|1\rangle,|3\rangle\}$ 上作用，且 $K_A^*K_A+K_B^*K_B=4P_S$。任何精确分支的成功效应至多为 $P_S$，两个算子分别除以二即达上界。每个输入在 $S$ 上的投影概率均为 $[(1+u^2)^2/2+4u+4u^3]/(1+u)^4=2/3$。 [四份输入达到 $2/3$ 的完整测量](lean:D5/S3/Quantum/PureState/CubeAntipodeInstruments.four_copy_instrument)给出了两个成功算子和三个补足恒等效应的失败算子。 四份时，Lean 证明 [逐输入上界](lean:D5/S3/Quantum/PureState/CubeAntipodeOptimality.four_tensor_cp_upper) 及 [同一分支达到上界](lean:D5/S3/Quantum/PureState/CubeAntipodeOptimality.four_tensor_attains)。

五份输入时，取多项式对 $K=(A,zB,B,zA)$。在这些算子上用正半定系数矩阵 $C$ 构造分支 $\sum_{ab}C_{ab}K_a(\cdot)K_b^*$。$8C$ 的对角为 $(3,3,5,5)$，仅首两个指标间的两个非对角元为二，其余非对角元为零。以单项式系数计算成功效应，六个对角元为 $1,5,10,10,5,1$；仅有的候选交叉项 $(0,4),(1,5)$ 及其反向的系数均为 $(3+5-4\cdot2)/8=0$。除去归一化 Dicke 基底的二项式因子后，效应就是恒等。所有非零 Kraus 输出都位于指定对跖射线上，所以成功率为一。[五份输入的保迹信道](lean:D5/S3/Quantum/PureState/CubeAntipodeInstruments.five_copy_channel)在六维对称空间的每个输入矩阵上都与上述 Kraus 和一致。对八个承诺输入，输出湮灭输入的单比特方向，因而在归一化时等于对跖态投影。可把对称空间的正交补送往一个固定态，以延拓到全输入空间；多余副本可以丢弃。最后，反向球面等距 $g$ 是对跖映射与旋转 $-g$ 的复合，后者由单比特幺正实现。Lean 验证 [五份起的全空间确定性信道](lean:D5/S3/Quantum/PureState/CubeAntipodeOptimality.at_least_five_exact) 和 [反向等距下的成功率保持](lean:D5/S3/Quantum/PureState/CubeAntipodeHolonomy.improper_bloch_transport)。
:::

五份副本足以精确翻转八个顶点。制备方向落在两个顶点之间时，同一台装置会输出什么？以下用沿实际输入方向测到自旋的概率衡量翻面误差。

::: {.theorem #thm-klein64-cube-fidelity title="五副本立方体翻面的保真度" lean="D5/S3/Quantum/PureState/CubeAntipodeFidelityUniqueness.full_cube_channel_unique D5/S3/Quantum/PureState/CubeAntipodeFidelityReadout.fiveKraus_bloch_fidelity D5/S3/Quantum/PureState/CubeAntipodeFidelityPolynomial.infidelity_eq_zero_iff D5/S3/Quantum/PureState/CubeAntipodeFidelityPolynomial.infidelity_eq_three_eighths_iff D5/S3/Quantum/PureState/CubeAntipodeFidelitySphere.uniform_bloch_fidelity_mean D5/S3/Quantum/PureState/CubeAntipodeFidelitySphere.infidelity_vertex_angular_error"}
八个顶点上的精确翻面唯一确定保迹量子信道 $\Phi$ 在五副本对称子空间上的作用。取立方体的面法线为坐标轴，令纯态 $\rho$ 的单位 Bloch 向量为 $(X,Y,Z)$，记 $e_2=X^2Y^2+Y^2Z^2+Z^2X^2$、$e_3=X^2Y^2Z^2$。给定五份相同的 $\rho$，输出与实际输入的对跖态之间的保真度为 $1-L$，其中
$$
L=\operatorname{tr}\bigl(\rho\,\Phi(\rho^{\otimes5})\bigr)=\frac{3-7e_2-18e_3}{8}.
$$
保真度恰在顶点方向为一，恰在面法线方向取最小值 $5/8$。在球面上均匀取向时，平均保真度为 $23/28$。对顶点方向 $v$ 及其单位切向 $t$，将制备方向写成 $v\cos\theta+t\sin\theta$。当 $\theta\ge0$ 时，令 $k=\sqrt2/3$、$e=(1+4k\theta)/3$、$b=\theta/3+2k$。$L$ 与 $(13/12)\theta^2$ 的差的绝对值至多为 $[(39/16)e(b+2k)+(9/4)b^3]\theta^3$。
:::

::: {.proof #pf-klein64-cube-fidelity}
沿用上一定理的多项式对。在两个圆上将 $uQ+zP$ 分别模 $z^4-u^2$ 化简，四个余数系数使用互不相交的未知量。常数项含 $u q_0+u^2p_3$，第 $j$ 项含 $u q_j+p_{j-1}$（$1\le j\le3$），故两个 $u$ 值在每组给出两个独立约束。十二个系数留下四维解空间，其基为 $K=(A,zB,B,zA)$。以 $k_{ati}$ 表示 $(K_a)_t$ 中 $z^i$ 的系数，下标从零起。保迹条件在单项式基中的系数矩阵为 $M_{6i+j,4a+b}=\sum_{t=0}^1 k_{ati}k_{btj}$（交换系数矩阵的两指标等于转置）。取行 $0$ 至 $11$ 及 $13,14,21,22$，对应的十六阶行列式为 $2^{32}$。故保迹条件唯一确定基中各对 Kraus 算子的系数。

立方体的每个旋转都把八个输入输出对置换回自身。由唯一性，$L$ 在这些旋转下不变。将 $\rho=(I+X\sigma_x+Y\sigma_y+Z\sigma_z)/2$ 代入迹式，得到次数至多六的多项式，可先在旋转群上取平均。同时改变两个坐标的符号，说明单项式的三个指数同为偶数或同为奇数。全奇部分为 $XYZ$ 乘以三个平方量的交错多项式，后者可被三个平方差的乘积整除，总次数至少九。全偶部分是平方量的对称多项式；它们的和为一，故 $L$ 属于 $1,e_2,e_3$ 的线性张成。面法线（$z=0$）、棱中点方向（$z=1$）、顶点给出 $L=3/8,5/32,0$。在 $z=1$ 处，四个多项式输出与 $(1,1)$ 的内积都是 $-2$。代入上一定理的系数矩阵并归一化，即得 $4(20/8)/2^6=5/32$。三值确定上式。

极值由 $0\le e_2\le1/3$、$0\le e_3\le1/27$ 得到。均匀球面上的矩为 $\mathbb E[X^2Y^2]=1/15$、$\mathbb E[X^2Y^2Z^2]=1/105$。最后写 $d_i=n_i^2-1/3$，其中 $n=(X,Y,Z)$。利用 $\sum_i d_i=0$ 展开得 $L=(13/16)\sum_i d_i^2-(9/4)d_1d_2d_3$。设 $n=v\cos\theta+t\sin\theta$，其中 $v$ 为顶点，$t$ 为单位切向量。由 $v_i^2=1/3$ 得 $\sum_i d_i^2=(4/3)\theta^2+O(\theta^3)$。 **手工推导。** 当 $0\le\theta\le1$ 时，由 $k\le1/2$ 得 $e\le1$、$b\le4/3$ 及 $b+2k\le7/3$。代入上界，$\theta^3$ 的系数至多为 $(39/16)(7/3)+(9/4)(4/3)^3=529/48$，对各单位切向均成立。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-klein64-reversible-cube-code title="立方体的可逆编码与有理地址代数" status="written-proof" proof="pf-klein64-reversible-cube-code" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 39.11, Reversible cube code and its rational address algebra (6721f890d969)" request="https://github.com/the-omega-institute/trureturing-requests/issues/1530"}
把每个立方体顶点 $v\in\{\pm1\}^3$ 编成 Bloch 向量为 $v/\sqrt3$ 的纯量子比特的 $k\ge1$ 份副本。存在确定性量子通道，把每个码字精确送到其对跖态的同样多份副本，当且仅当 $6\mid k$。三个副本数对应三种任务。

| 输入份数 → 输出份数 | 能保留哪些信息？ |
| --- | --- |
| $5\to1$ | [@thm-klein64-cube-antipode] 保证能精确输出一个对跖量子比特。 |
| $6\to6$ | 首次实现保持副本数的可逆翻面。八个码字张成七维空间。 |
| $12\to12$ | 首次在可逆翻面的同时得到八个线性无关的顶点地址。其有理自同态代数为 $64$ 维。 |
:::

::: {.proof #pf-klein64-reversible-cube-code}
记 $s_v=\psi_v^{\otimes k}$。自旋翻转使单份内积取复共轭。在 Stinespring 等距表示中，纯输入若有纯的对跖输出，联合输出必为该输出与某个单位环境向量的张量积。沿每条内积非零的边，等距性迫使两端环境向量内积的模为一。这样的边把八个顶点连成一片，故所有环境向量只差相位。因此，码空间上存在翻面的酉算子，当且仅当输入 Gram 矩阵与其复共轭能通过顶点定相变为相同。沿生成树定相后，每个环给出一个条件：沿环的单份内积乘积取 $k$ 次幂后须为实数。码空间上的等距映射可以延拓为整个输入空间上的酉算子。

对单位 Bloch 向量 $a,b,c$，三角形的内积乘积为 $(1+a\cdot b+b\cdot c+c\cdot a+i\det(a,b,c))/4$。三条边的 Hamming 长度只有 $(1,1,2)$ 和 $(2,2,2)$ 两种，对应相位分别为 $\pm\pi/6$ 和 $\pm\pi/2$。第一种迫使 $6\mid k$。每个顶点只有一个不同于自身的非邻点，长度至少为五的环必有弦。无弦四环占据两对对跖顶点，从第三对任取一个顶点就能把四环分解成四个三角形。反向走同一条边时内积取共轭，故三角形条件也充分。[已冻结的 Bloch 三角形公式](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch)

在 Dicke 基中，八个旋量的张量幂给出八个不同坐标处的 Vandermonde 矩阵，各行和各列只多乘非零因子。因此秩为 $\min(8,k+1)$。六份时，保向旋转给出通常的自旋三表示。固定每条码字射线的酉算子由非正交图的连通性必为标量，故翻面算子 $U$ 可定相为 $U^2=I$，对每个旋转 $R$ 又有 $UR=\pm RU$。在七维取行列式排除负号，由此得到完整立方体群的线性表示。在更大的六的倍数处，对六份一组的表示取张量积即可。

十二份时所有环乘积的相位都为零。再沿生成树定相，因单份内积模方为 $(1+a\cdot b)/2$，Hamming 距离 $0,1,2,3$ 对应的 Gram 元素依次为 $1,64/729,1/729,0$，每行非对角元之和为 $195/729<1$。八个码字定义了 Gram 矩阵为 $G$ 的有理内积空间。在顶点基中，全体有理线性算子构成 $M_8(\mathbb Q)$，伴随为 $A^\sharp=G^{-1}A^TG$。矩阵单位 $E_{uv}$ 把基向量 $v$ 送到 $u$，把其余基向量送到零，因而 $E_{uv}E_{wx}=\delta_{vw}E_{ux}$，且 $\sum_uE_{uu}=I$。Hamming 等距群 $C_2^3\rtimes S_3$ 保持 $G$，共轭作用把 $E_{uv}$ 送到 $E_{gu,gv}$。[已发布的构造与证明](https://github.com/the-omega-institute/trureturing-books/blob/6721f890d969700b8011db39667dffa3784bd714/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#L424-L442)
:::

把一个地址算子沿曲面平行输运，绕过一个锥顶时，它可能与出发时不同。若要在锥顶也定义同一个平坦算子，就要查明哪些算子在这次绕行下保持不变。

::: {.theorem #thm-klein64-cone-address-extension title="穿过锥点的有理地址代数" lean="D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/AlgebraicCommutants.cone_commutant_alg_equiv D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/OperatorExtension.original_meridians_commutant D5/S3/Geometry/UnitQuaternions/ConeAddressCharacterGram.normal_commutant_alg_equiv D5/S3/Geometry/UnitQuaternions/ConeAddressCommutants.full_commutant_alg_equiv D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/MinimumDegree.minimum_cover_degree D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/DevelopingTransport.branched_cover_full_holonomy"}
在去掉四个锥顶的八卦限 Klein 瓶上，以球面展开的 $S_4$ 作用平行输运十二副本地址代数 $M_8(\mathbb Q)$。一个锥顶的周线固定一个 $32$ 维算子代数。能作为平坦子局部系统同时穿过四个锥顶的最大代数为 $M_2(\mathbb Q)^4$，维数 $16$。其全局平行截面组成 $M_2(\mathbb Q)^2$，维数 $8$。若要延拓全部 $64$ 维，分支覆盖的最小次数为二。四点都作简单分支时，每个这类二重覆盖的剩余整体和乐群仍为 $S_4$。
:::

::: {.proof #pf-klein64-cone-address-extension}
一个 $3\pi$ 锥角使展开标架绕顶点轴转半圈，交换八个地址中的四对。该置换有两个四维特征空间，故与它可交换的代数是 $M_4(\mathbb Q)\oplus M_4(\mathbb Q)$。[单周线固定代数](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/AlgebraicCommutants.cone_commutant_alg_equiv) 填入四个顶点会在基本群中杀掉这些周线的正规闭包。半转在四面体上诱导双换位，在展开群中其共轭元生成四元群 $N=V_4$。平坦子局部系统能通过填点延拓，当且仅当这些周线逐点固定其纤维。于是所求最大纤维就是与 $N$ 可交换的全体算子。 [三种交换代数的 Lean 坐标](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-commutant-coordinates) · [原始边界环路的 Lean 证明](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/OperatorExtension.original_meridians_commutant) · [周线正规闭包](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressCommutants.all_cones_iff)

将互为对跖的两个四面体按顶点配对。$N$ 在二者上同时作正则置换，每个有理符号特征出现两次。四个二维重数空间给出 $M_2(\mathbb Q)^4$。剩余的 $S_4/N=S_3$ 固定平凡特征，置换另三个特征。坐标置换固定两个互为对跖的基准顶点，因而在配对的两份重数坐标上无需额外换基。全局平行截面恰在后三块取同一个矩阵，给出 $M_2(\mathbb Q)^2$。[正规平移不变代数](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressCharacterGram.normal_commutant_alg_equiv) · [全局不变代数](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressCommutants.full_commutant_alg_equiv)十二副本的 Gram 矩阵在平凡特征与每个非平凡特征上的限制分别正比于
$$
H_0=\begin{pmatrix}732&192\\192&732\end{pmatrix},\qquad
H_1=\begin{pmatrix}728&-64\\-64&728\end{pmatrix}.
$$
事实上，同一四面体内不同顶点的内积为 $1/729$，两四面体间的非对跖内积为 $64/729$。对四个地址取常数向量或符号和即得两式。每块的物理伴随为 $X\mapsto H_i^{-1}X^TH_i$。 [特征标 Gram 配对](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressCharacterGram.phase_fixed_character_pairing) [Gram 伴随](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressCharacterGram.commutant_adjoint_iff) · [十二副本 Gram 分块](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressCharacterGram.twelve_copy_blocks)

取去点 Klein 瓶的表示 $a^2 b^2\mu_1\mu_2\mu_3\mu_4=1$。将四个周线 $\mu_i$ 都送到 $\mathbb Z/2$ 的非零元，$a,b$ 的像可任取。得到四个连通二重覆盖，补点后每个周线映到 $\mu_i^2$，在纤维上作用为恒等。一次覆盖已因一个锥顶的非平凡半转而失败。这四个覆盖子群在 $S_4$ 中的像都是全群，否则指数二迫使其像为 $A_4$，而覆盖特征与符号特征在周线上取值不同。覆盖也不可定向，因为定向二重覆盖的特征在周线上取零。补点曲面的 Euler 示性数为 $2\chi(K)-4=-4$，故不可定向亏格为六。四个新锥角各为 $6\pi$，面内积分曲率 $8\pi$ 与顶点亏量 $-16\pi$ 合为 $2\pi\chi=-8\pi$。[最小覆盖次数的 Lean 证明](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/MinimumDegree.minimum_cover_degree) · [双覆盖保持完整和乐群的 Lean 证明](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/DevelopingTransport.branched_cover_full_holonomy) · [四种分支粘合](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/CellGluing.branch_gluing_unique) · [欧拉示性数](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/CellGluing.simply_branched_euler) · [双覆盖不可定向](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/OctantGeometry.simply_branched_nonorientable) · [提升后的十二角位循环](lean:D5/S3/Geometry/UnitQuaternions/ConeAddressBranchedCover/OctantGeometry.full_lift_link_cycle)
:::

输运会置换同一四面体内的四个顶点。若发送者和接收者只共享这两个四面体的区分，输入所属的四面体仍是一个可测的比特。读出这个比特，要先约定仪器能否回答“无法判定”。 若收发双方的相对朝向未知，[附录 J.8](appendix-j-s08-heralded-cube-conversions.md#thm-klein64-quantum-reference) 给出了读取同一符号所需的参考比特数。同一附录还给出[八类地址读出](appendix-j-s08-heralded-cube-conversions.md#sec-klein64-eight-orbit-readout)与[副本转换的成功率](appendix-j-s08-heralded-cube-conversions.md#thm-klein64-heralded-copy-frontier)。 [同一参考态与读出器的联合设计](appendix-j-s08-heralded-cube-conversions.md#thm-klein64-gram-detector)把逐顶点正确率固定为 $1/40$，平均误报率低于 $0.002291$。若两端各发七份顶点态，要求每个有序胞都有正概率被无误读出，14、15、16 个参考量子位分别需要至少 36、8、1 种制备标签。[全部 64 胞的读出阈值](appendix-j-s08-heralded-cube-conversions.md#sec-klein64-full-ordered-readout)

::: {.theorem #thm-klein64-tetrahedron-readout title="读取顶点所属的四面体" status="written-proof" proof="pf-klein64-tetrahedron-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 39.11, Reading the tetrahedral orbit" request="https://github.com/the-omega-institute/trureturing-requests/issues/1538"}
给定同一未知立方体顶点的 $n$ 份纯量子比特，仪器要报告三个坐标符号的乘积。取八个顶点中的最坏情形。要求每次有结论时都正确，三份输入的最优有结论概率为零，十二份为 $211/243$。若每次必须报告一个符号，三份和十二份的最优正确率分别为
$$
\frac23,\qquad \frac12+\frac{\sqrt{385}+2\sqrt{913}}{162}.
$$
:::

::: {.proof #pf-klein64-tetrahedron-readout}
将仪器在立方体旋转群上平均；交换两四面体的旋转同时交换两个输出标签。这样使八个成功率都等于原平均值，因此求最坏情形可用等先验的两种四面体混态 $\rho_+,\rho_-$。三份时，每个四面体的四个自旋张量幂由 Vandermonde 行列式知线性无关，均张成整个四维对称空间。无误的有结论效应必须在另一个四面体的全部支撑上为零，故效应本身为零。

三份时八个顶点的方向矩直到三阶与均匀球面相同，因而均匀混合是对称空间上的 $I/4$，即 $\rho_++\rho_-=I/2$。一个四面体的四个码字的 Gram 矩阵是 $I+B/(3\sqrt3)$，其中 $B$ 对角为零，非对角为三份重叠的相位。$B^2=3I$，因为每个非对角元的两条中间路径相对于直接边的相位为 $\pm3\pi/2$，互相抵消。故 $\rho_+$ 的特征值为 $1/3,1/6$，各二重。沿 $\rho_+-\rho_-$ 的正负谱作决策，最佳正确率为 $1/2+\|\rho_+-\rho_-\|_1/4=2/3$。

十二份时将四个标签分解为常数方向及其三维正交补。由上述两块物理 Gram 形式，两种输入在这两个可区分扇区的权重都是 $61/243,182/243$。扇区内要区分的是一对等先验的纯态，另有一个与符号无关的重数因子。两对纯态的重叠模分别为 $c_0=192/732=16/61$ 和 $c_1=64/728=8/91$。重叠模为 $c$ 时，无误仪器的两条失败向量须保留该重叠，故平均失败率至少为 $c$；取两条共线失败向量与正交成功标签达界。强制作答时，两个纯态投影之差的非零特征值为 $\pm\sqrt{1-c^2}$，正确率为 $(1+\sqrt{1-c^2})/2$。按两扇区权重求和即得上式。
:::

::: {.proposition #prop-klein64-octant-invariant-frames title="标架重标号下的十二个闭合帧" lean="D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.sectors_recover,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.combined_posSemidef,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.combine_trace,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.retain_entries,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.normalized_sector_recurrence,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.normalized_beat_density,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.ordered_address_orbits,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.all_eight_address_classes,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/Invariant.ordered_address_probabilities,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/HalfRetention.twelve_fixed_frames,D5/S3/Quantum/AURICOmega/Klein64OctantFixedFrames/HalfRetention.all_fixed_frames_rational"}
在这两组各四个带标号的槽上，取实对称、迹为一的半正定密度矩阵。要求它在上述同时置换下不变。将非对角项乘以 $c$，再将矩阵平方并除以平方的迹，这一拍封闭在五维状态空间中。保留率 $c=1/2$ 时恰有十二个闭合帧，矩阵元全部有理。
:::

::: {.proof #pf-klein64-octant-invariant-frames}
同一组有序轨道对内，两个顶点编号相同的四个地址彼此等价，编号不同的十二个地址也彼此等价。令 $L=J_4/4$ 为常数方向投影（$J_4$ 为全一矩阵），$S=I_4-L$。因此不变帧唯一写为 $\rho=U\otimes L+V\otimes S$，其中 $U,V$ 为二阶实对称半正定矩阵，$\operatorname{tr}U+3\operatorname{tr}V=1$。令 $d=\operatorname{diag}((U_{11}+3V_{11})/4,(U_{22}+3V_{22})/4)$，置 $U_c=cU+(1-c)d$、$V_c=cV+(1-c)d$。由于 $LS=0$，下一拍的两个矩阵为
$$
U'=U_c^2/Z,\qquad V'=V_c^2/Z,\qquad Z=\operatorname{tr}(U_c^2)+3\operatorname{tr}(V_c^2).
$$
在有序轨道对 $(\alpha,\beta)$ 中，顶点编号相同或不同时，单个地址的振幅分别为 $(U_c+3V_c)_{\alpha\beta}/4$ 或 $(U_c-V_c)_{\alpha\beta}/4$。各自平方后除以 $Z$，即得全部 $64$ 个地址的概率。

在 $c=1/2$ 的闭合帧上，不同对角布居之间的非对角元为零。若两轨道布居不同，每个四槽块可为空、平谱，或以 $L$ 为高谱投影；对应布居分别为 $0,Z,3Z/4$。两个不同类型按轨道有序放置，迹为一定出 $Z$，共六态。若布居相等，先有 $I_8/8$。其余帧的高谱投影形如 $M\otimes L+N\otimes S$，其中 $M,N$ 是二阶正交投影，高谱重数 $k=\operatorname{rank}M+3\operatorname{rank}N<4$。等对角条件给出 $k=1$ 时的 $C_\pm\otimes L$，$k=2$ 时的 $I_2\otimes L$，以及 $k=3$ 时的 $C_\pm\otimes S$，这里 $C_\pm=\tfrac12\left(\begin{smallmatrix}1&\pm1\\ \pm1&1\end{smallmatrix}\right)$。高、低两个特征值分别为 $(8-k)/(8k)$ 和 $k/[8(8-k)]$，故这五个投影各给一个有理闭合帧。[闭合帧的谱方程](appendix-j-s03-klein64-closed-frames.md)
:::

当 $1/2<c<1$ 时，同一个五维空间里有二十三个孤立闭合帧和两条由秩四高谱投影给出的圆。两条圆上的有理帧在 $c=2/3$ 时均为空，在 $c=5/9$ 时各有两个，在 $c=11/20$ 时各自稠密。[有理点判据的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/fd9f21cb884f54e7c403fac983931702d5b6d087/experiments/quantum-geometry/klein64-path-sampling-notes/fixed-circle-rational-points.md)

2. **第四层——代数与组合内核：`64 = 56 + 8` 有理密度矩阵与 `Chair44`（`7 + 1 = 8`）幺模非周期生时引擎**：在量子代数层，八卦限整态幅 $\boldsymbol{\psi} = (\psi_1, \dots, \psi_8)^\top \in \mathbb{Z}^8 \setminus \{\mathbf{0}\}$（$N^2 = \sum_{i=1}^8 \psi_i^2$）张成 $8 \times 8 = 64$ 维有理密度矩阵 $\boldsymbol{\rho}_0 = \frac{\boldsymbol{\psi}\boldsymbol{\psi}^\top}{N^2}$。将二阶原型 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与 [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) 按有限维线性代数推广至 $8 \times 8$ 正交基（配合对任意有限维 `Fintype n` 直接成立的 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)），其自由度拆分与三维强非周期单砖 **`Chair44`**（Tsiokos 2026，$2\times 2\times 2$ 母体挖空 $\frac{1}{8}$ 角胞的 L 形七连方体，[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)）及二维手性单砖 **`Spectre`**（Smith 等 2023，`Tile(1,1)` 太极 S 弧边）精确对位（`MODEL` + `NUM`）：

   $$
   \mathbf{64} \;=\; \underbrace{\mathbf{56}\;\Bigl(\frac{7}{8}\text{ 非对角相融壳 }\rho_{ij,\,i\neq j}\Bigr)}_{\text{对位 }\texttt{Chair44}\text{ 外围 }7\text{ 实占块／}\texttt{Superchair44}\text{ 的 }56\text{ 块}} \;\oplus\; \underbrace{\mathbf{8}\;\Bigl(\frac{1}{8}\text{ 对角去相干槽 }\rho_{ii}\Bigr)}_{\text{对位被挖空的 }\mathcal{E}_{1/8}\text{ 鱼眼角槽（经典事件核）}}.
   $$

   - **保迹持续去相干**：$\frac{7}{8}$ 外围区的 $56$ 个非对角项承载多路径干涉，观察者选择算子以强度 $\eta \in \mathbb{Q} \cap [0, 1]$ 按比例 $(1 - \eta)$ 同步压缩非对角元，将概率结晶锁入占 $\frac{1}{8}$ 的 $8$ 个对角槽内，同时对角总迹恒守恒 $\operatorname{Tr}(\boldsymbol{\rho}_\eta) \equiv \mathbf{1}$；

     若要从这 $64$ 个有序矩阵槽 $(i,j)$（$i,j=0,\ldots,7$）中抽取一胞，可选用平方模选胞律（`MODEL`）。这里记 $R=\boldsymbol{\rho}_\eta$，取 $q_{ij}=|R_{ij}|^2/\operatorname{Tr}(R^2)$，因为厄米矩阵的纯度 $\operatorname{Tr}(R^2)$ 正好是各槽平方模之和。

     对纯态经去相干得到的 $R$，即使初态振幅未知，只要给定保留系数 $c=1-\eta$，每轮就在这组基下分别测量两份独立的 $R$，依次得到 $i,j$，其概率为 $p_i p_j$，其中 $p_i=R_{ii}$。两次读数相同就接受，不同就用独立的随机判定以概率 $c^2$ 接受，拒绝则换两份重试。初态的秩为一，因此对角槽的接受权重为 $p_i^2$，非对角槽为 $c^2p_ip_j=|R_{ij}|^2$。每轮接受率为 $\operatorname{Tr}(R^2)\ge\sum_i p_i^2\ge 1/8$，末一步由柯西–施瓦茨不等式和 $\sum_i p_i=1$ 得到。以这个接受率归一化，条件分布恰为 $q$。均匀初态在 $c=1/2$ 时给出接受率 $8/64+56/256=11/32$，于是 $q_{01}=(1/256)/(11/32)=1/88$，对角总概率为 $(8/64)/(11/32)=4/11$。

     若 $c$ 也未知，这组基的读数分布与 $c$ 无关。仅给定任意固定有限数目 $n$ 份 $R$，即使允许联合测量和后选择，也无法对所有这类输入以正成功率精确实现这条律。记 $E$ 为“成功且报出 $(0,1)$”的测量效应。均匀初态在 $c=0$ 时给出忠实态 $R=I_8/8$，此时 $q_{01}=0$，故 $\operatorname{Tr}((I_8/8)^{\otimes n}E)=0$。若正定矩阵与半正定效应的乘积迹为零，则该效应为零（[`faithfulTraceZero`](lean:D5/S3/Quantum/FixedPointProjection.faithfulTraceZero)）。于是 $E=0$，但同一初态在 $c=1/2$ 时给出 $R=(I_8+J_8)/16$（$J_8$ 是全一矩阵），正成功率与 $q_{01}=1/88$ 要求该事件有正概率。这个采样构造和反例均为手工推导。多拍独立读数在什么条件下仍能逼近整条理想历史，见[附录 J.2](appendix-j-s02-klein64-path-sampling.md)。

::: {.theorem #thm-klein64-physical-slot-permutations title="哪些地址换标可以由量子设备实现" lean="D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.realizable_iff D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations/EdgeFlipGroup.physically_realizable_semidirect_product D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations/CompletelyPositive.completely_positive_monomial"}
固定读出基与地址标签。对 $d\ge2$ 维密度矩阵，令 $q_{ij}(R)=|R_{ij}|^2/\operatorname{tr}(R^2)$。要求同一设备先把输入变成密度矩阵，再按 $q$ 读出，使每个输入的分布都成为原分布的指定置换。全部可实现的置换构成 $C_2^{\binom d2}\rtimes S_d$。一个基标签置换同时作用于两个端点，每条无向边的方向还可独立交换。实现给定换标的单拷贝完全正成功分支，若处处有正成功概率，恰为一个常数 $0<p\le1$ 乘以单项式幺正共轭，其中基置换由对角地址确定。
:::

::: {.proof #pf-klein64-physical-slot-permutations}
基态的全部概率集中在一个地址。正半定性给出 $q_{ij}=q_{ji}$ 和 $q_{ij}^2\le q_{ii}q_{jj}$，因此点质量只能落在对角线上。记对角槽之间的置换为 $\sigma$。输入 $(|i\rangle+|j\rangle)/\sqrt2$ 时，恰有四个地址各占 $1/4$。输出只在 $\sigma(i),\sigma(j)$ 有正的对角权重，所以另两个地址必须是它们之间的两个方向。反过来，按 $\sigma$ 重排基向量便能实现相应读数。由于 $q_{ij}=q_{ji}$，每条边单独反向都给出同一读数。八维时有 $28$ 个这样的方向选择位。

消去 $\sigma$ 后，每个 Kraus 算子都将 $|i\rangle$ 送到它自身张成的直线上，因为这个输入的输出支撑只有该直线。成功分支于是把 $R_{ij}$ 乘以某个正半定 Gram 矩阵的元素 $C_{ij}$。基态成功概率是 $C_{ii}>0$。等幅二态的两个对角权重相等，故 $C_{ii}=C_{jj}=p$；四个权重全等，又给出 $|C_{ij}|=p$。柯西–施瓦茨取等表明全部 Gram 向量共线，只余逐基相位。还原 $\sigma$ 得到所述幺正，保迹时 $p=1$。

三阶换标若固定 $f$ 个基标签，只可能固定两个端点均不动的无向边。它在每条这样的边上也固定两个方向，因为三阶作用不能交换两个元素。因此恰有 $f^2$ 个不动槽。八个标签给出 $f=2,5,8$，而三级几何轮换只固定一个面。 [不动槽计数](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count) · [八标签障碍](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.realizable_order_three_fixed_slots)
:::

把 $(e_0+e_1)/\sqrt2$ 的选胞表与其向前平移一格的表各取一半。第零与第二个标签之间的权重为零，但它们各自与第一个标签都有正权重。母系统单独输出一个密度态时，与这张目标表至少相差多少？用平方 Hellinger 距离 $H^2(p,q)=1-\sum_{ij}\sqrt{p_{ij}q_{ij}}$，可以同时回答这个例子和任意 $64$ 胞目标。

::: {.theorem #thm-klein64-hellinger-readouts title="距离目标最近的物理选胞表" lean="D5/S3/Quantum/AURICOmega/Klein64/HellingerReadout/Optimum.hellinger_minimum D5/S3/Quantum/AURICOmega/Klein64/HellingerReadout/ThreeLabels.hellinger_minimum_three"}
给定有序胞上的概率表 $p$，令 $S_{ij}=(\sqrt{p_{ij}}+\sqrt{p_{ji}})/2$。保持 $S$ 的对角元，在每对非对角元上赋予互为共轭的单位相位，所得厄米矩阵记为 $M$。令 $M_+$ 把负特征值替换为零。遍历所有密度态 $Y$，物理读数 $q_{ij}(Y)=|Y_{ij}|^2/\operatorname{tr}(Y^2)$ 的最小平方 Hellinger 距离为 $1-\max_M\|M_+\|_F$，且最小值能取到。若目标全部落在三个母标签上，答案直接是 $1-\|S_+\|_F$。
:::

::: {.proof #pf-klein64-hellinger-readouts}
正比例缩放不影响选胞概率，可先令 $Y\succeq0$ 且 $\|Y\|_F=1$。对给定的 $Y$ 逐对选择相位，$\operatorname{tr}(MY)$ 的最大值恰为 $\sum_{ij}S_{ij}|Y_{ij}|$，即两表的 Hellinger 亲和度。两次最大化都在紧集上进行，可以交换顺序。固定 $M$ 后，$\operatorname{tr}(MY)\le\operatorname{tr}(M_+Y)\le\|M_+\|_F$。取 $Y=M_+/\|M_+\|_F$ 即达等号。因为 $M$ 非零且迹非负，$M_+$ 非零。最后将最优输出归一化为迹一。对角幺正共轭保持谱，可沿非零边的一棵生成森林逐边消去相位。八个标签的完全图至多剩 $28-7=21$ 个相位。 [对角相位规约](lean:D5/S3/Quantum/AURICOmega/Klein64/HellingerReadout/PhaseGauge.phase_forest_reduction)

若目标只用三个标签，取 $Y$ 的相应三阶主块，对各项取绝对值得 $C$。一阶与二阶主子式保持非负，行列式中的三项乘积取实部后至多等于其模，所以 $C\succeq0$。其 Frobenius 范数至多为一，故亲和度 $\operatorname{tr}(SC)\le\|S_+\|_F$。一般公式中取所有相位为零即给出反向界，$S_+/\operatorname{tr}(S_+)$ 是一个最近态。四个标签时这一简化会失效。取平面中方向角依次为 $0,\pi/4,\pi/2,3\pi/4$ 的单位向量，其 Gram 矩阵经归一化就是物理态，然而逐项取模后的矩阵有负特征值 $1-\sqrt2$（归一化前）。[四标签反例的 Lean 证明](lean:D5/S3/Quantum/AURICOmega/Klein64/HellingerReadout/FourLabels.result)
:::

开头的平移例中，$S$ 的三行依次是 $(1,1,0),(1,\sqrt2,1),(0,1,1)$，公因子为 $1/(2\sqrt2)$。其唯一负特征值为 $\lambda=(1+\sqrt2-\sqrt{11-2\sqrt2})/(4\sqrt2)$。最近态的平方 Hellinger 距离恰为 $1-\sqrt{1-\lambda^2}\approx0.00309034$。总变差距离至少为此值。这个下界只用了一个输入，在成功概率任意小但为正时也成立。[相邻平移混合的精确距离](lean:D5/S3/Quantum/AURICOmega/Klein64/HellingerReadout/AdjacentShift.adjacent_pair_shift_minimum)

**当辅助维数可以任意增大时，哪些读数可以逼近？** 把八个母标签记为 $(i,+),(i,-)$，其中 $1\le i\le4$。用一个数 $1/3\le x\le1/2$ 指定一条曲线。置 $u=x(4x-1)/3$，令 $16p(x)$ 的四个二阶对角块均为 $\operatorname{diag}(x,1-x)$，其余十二个二阶块的两行均为 $(u,x-u),(x-u,1-2x+u)$。例如 $x=1/3$ 和 $x=3/8$ 都能精确实现，它们之间的 $x=7/20$ 则与全部有限维读数保持正距离。

::: {.theorem #thm-klein64-symmetric-closure title="对称选胞曲线上的完整标量谱" status="written-proof" proof="pf-klein64-symmetric-closure" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 39.11, Scalar spectrum on a symmetric curve of tables" request="https://github.com/the-omega-institute/trureturing-requests/issues/1515"}
令 $F$ 为使用任意有限辅助维数的联合态按母胞块范数平方归一化得到的八标签概率表集合。在上述曲线上，$p(x)\in\overline F$、$p(x)\in F$ 与下述算术条件等价：$4x=2$，或 $4x=2-2/m$ 且 $m\ge3$ 为整数。$F$ 和它在整个概率单纯形中的闭包都不是半代数集。
:::

::: {.proof #pf-klein64-symmetric-closure}
写联合态为 $BB^*$，把 $B$ 按母标签分块为 $B_a$。令 $G_a=B_a^*B_a$ 并作共同缩放，就得到 $p_{ab}=\operatorname{tr}(G_aG_b)$。反过来把正半定因子的平方根按行叠起，再归一化，就得到产生同一表的有限维态。因此 $F$ 是完全正半定锥中总项和为一的截面。复因子的实矩阵表示除以 $\sqrt2$ 保持迹内积。由 Burgdorf、Laurent 与 Piovesan 的闭包定理，$p(x)\in\overline F$ 时也有正因子的 Gram 表示，此时迹来自带忠实迹的算子代数。[闭包定理 5.6](https://doi.org/10.13001/1081-3810.3201)

每对因子有相同的和 $T$，四个正号因子的和为 $4xT$。这可由块条目计算上述差的平方范数得到。每对中的交叉项为零，由迹的忠实性，两因子支撑正交。于是正号因子可写为 $TE_i$，其中 $E_i$ 是其支撑投影。在正算子 $T$ 的支撑上它的核为零，因此可在等式两侧消去 $T$，得到 $\sum_i E_i=\lambda I$，其中 $\lambda=4x$。

若 $1<\lambda<2$，用 $v\mapsto(E_iv)_i/\sqrt\lambda$ 将空间等距嵌入四个值域的直和。将各坐标子空间投影至这个像的正交补，各向量的平方范数缩放为原来的 $1-1/\lambda>0$。这四个新值域的投影之和为 $\lambda/(\lambda-1)$ 倍恒等，因各坐标投影之和原为恒等。再把四个投影分别取补，得到非零空间上的新标量 $(3\lambda-4)/(\lambda-1)$。用 $m=2/(2-\lambda)$ 记参数，这一步将 $m$ 减二。若 $m$ 非整数，有限步后落在 $(0,2)$ 且不等于一，相应标量小于零或严格介于零与一之间。非零空间上任何非零投影都在其值域上取值一，这两种标量都不可能。

反向构造从 $m=1$ 的四个零投影、或 $m=2$ 的四个正交坐标线投影出发，先对各投影取补，再作上述等距嵌入与正交补构造，每步将 $m$ 增二。这保持有限维和四个指标的置换对称。各投影的归一化迹为 $x$，异指标两投影的归一化迹内积由和式给出 $u$，遂得到指定表。端点 $\lambda=2$ 由四面体方向的四个量子比特秩一投影实现。于是整条曲线与 $F$、$\overline F$ 的交均为离散列及其极限。多项式映射下半代数集的原像仍为半代数集，而实直线上的半代数集只有有限个区间与孤立点。这就证明最后的断言。[四投影族](https://arxiv.org/abs/2103.01729)
:::

::: {.corollary #cor-klein64-symmetric-costs title="对称曲线上两种资源的精确下界" status="written-proof" proof="pf-klein64-symmetric-costs" repository="https://github.com/the-omega-institute/trureturing-books" source="Section 39.11, Resource minima on the symmetric curve" request="https://github.com/the-omega-institute/trureturing-requests/issues/1516"}
在 $4x=2-2/m$ 处，依次写出最小子系统维数与联合密度态的最小秩。奇数 $m$ 给出 $((m+1)/2,m)$，偶数 $m$ 给出 $(m+1,2m)$，端点 $4x=2$ 给出 $(1,2)$。每个参数处都有一个实现同时取得这两个最小值。例如 $x=1/3,3/8,2/5$ 时所需子系统能级依次为二、五、三。
:::

::: {.proof #pf-klein64-symmetric-costs}
在 $T$ 的支撑 $H$ 上使用上述因子 $TE_i,T(I-E_i)$。联合态的秩等于 $\dim H$，因为共同缩放后 $B^*B=4T$。当 $m$ 为奇数时，在 $\sum_i E_i=(2-2/m)I$ 两侧取迹可知 $m$ 整除 $\dim H$。每对因子的秩之和等于 $\dim H$。从一维空间的四个零投影向上构造，所得空间维数为 $m$，四个正号投影的秩均为 $(m-1)/2$，遂同时达到两个下界。

当 $m=2s$ 时，标量为 $\lambda=2-1/s$。表的对角元相等，故四个加权迹 $\operatorname{tr}(T^2E_i)$ 相等。降阶时，在四个坐标值域的直和上置权算子 $L$，它是各个 $T$ 限制的直和。上述嵌入 $V$ 满足 $LV=VT$，故像的正交补约化 $L$。从每个坐标分量到正交补的归一化等距映射交织新旧权算子，因此对新权算子的平方取迹，四个值域投影所得的加权迹仍相等。再将四个投影取补仍保持相等。新权算子始终正定，每步空间维数乘以 $\lambda-1=(s-1)/s$。降至 $s=1$，四个正交投影之和为恒等，各自的加权迹相等且为正，四个值域均非零。故起始空间的维数至少为 $4s$。四个负号因子的平均秩为 $(1-\lambda/4)\dim H\ge2s+1$。从四条坐标线向上构造，可得维数 $4s$，且由对称性，正负投影的秩分别为 $2s-1,2s+1$。端点处四面体构造在二维空间中使用秩一因子。一维支撑容不下一对非零且正交的因子。
:::

**非法换标至少会偏离多少？** 以下数值允许为每个探针分别选最接近的输出密度矩阵。取全部基态和全部等幅二态，对每种非法换标求这些探针中最大的最小总变差误差。$d\ge3$ 时再对非法换标取最小，精确值为 $e_*=1-\sqrt3/2$。即使设备可以使用多份输入或按成功标志筛选，只要在见证探针上成功概率为正，归一化后的输出仍受这个下界约束。 [尖锐下界的 Lean 证明](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations/ProbeSeparation.invalid_has_failing_probe)

若基态目标落在非对角槽，由 $q_{ij}\le(q_{ii}+q_{jj})/2$ 以及 $q_{ij}=q_{ji}$ 可知 $q_{ij}\le1/4$，误差至少 $3/4$。否则看一个被错换的二态探针。若两个非对角目标落在两条不同的无向边上，与任何对称分布的总变差距离至少 $1/4$。若它们构成一条与目标对角端点完全不交的边，两方向之和至多等于该边两端的对角权重之和，至多为误差 $e$。目标边质量为 $1/2$，故 $e\ge1/4$。最后设错边只共用端点 $x$，外端为 $z$。对单槽 $zz$、集合 $\{xx,zz\}$ 及 $\{xz,zx\}$ 分别比较概率，得 $t=q_{zz}\le e$、$q_{xx}\le1/4+e-t$、$q_{xz}\ge1/4-e/2$。当 $e\le1/4$ 时，

$$
(1/4-e/2)^2\le t(1/4+e-t)\le e/4.
$$

解得 $e\ge e_*$。交换两条共用端点的整条无向边，其余槽固定，即达到下界。对两个改变的目标分别记另一个目标对角为 $yy$。取 $A_{xx}=A_{yy}=1/2$、$A_{zz}=\sqrt{e_*}$、$A_{xz}=A_{zx}=e_*^{1/4}/\sqrt2$，其余元素为零。块 $xz$ 秩一且正半定，$\operatorname{tr}(A^2)=1/2+e_*+\sqrt{e_*}=1$。将 $A$ 除以其迹不改变读数，总变差正好为 $e_*$。其余探针用原态就能达到目标。 [达到阈值的 Lean 构造](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations/ProbeSeparation/Attainment.attains_all_probes_of_labels)

   - **细分后还能读回同一张密度表吗？** 把母地址 $(i,j)$ 的末尾各添一位，四个子地址就是 $(2i+u,2j+v)$，其中 $u,v\in\{0,1\}$。要求细层态经过一次部分迹就能恢复任意未知母态。下面的全态域赋值定理说明新增比特能携带什么信息。

::: {.theorem #thm-klein64-consistent-assignment title="保持所有母态的线性赋值" lean="D5/S3/Quantum/Decoherence/PechukasAssignment.positive_consistent_assignment_iff_product"}
设 $S,E$ 为非零有限维复希尔伯特空间。复线性映射 $\Lambda:\mathcal L(S)\to\mathcal L(S\otimes E)$ 在所有密度矩阵 $R$ 上均满足 $\Lambda(R)\succeq0$ 与 $\operatorname{Tr}_E\Lambda(R)=R$，当且仅当存在同一个 $E$ 上的密度矩阵 $\tau$，使每个 $X\in\mathcal L(S)$ 都满足 $\Lambda(X)=X\otimes\tau$。
:::

::: {.proof #pf-klein64-consistent-assignment}
若边际是纯投影 $P$，已冻结的纯边际分解给出 $\Lambda(P)=P\otimes\tau_P$，其中 $\tau_P=\operatorname{Tr}_S\Lambda(P)$ 是密度矩阵。[纯边际因式分解](lean:D5/S3/Quantum/Decoherence/LabelResetSupport.pure_marginal_factors)

取任意两个正交基向量 $e_i,e_j$，将它们的投影和另写为归一化的和、差向量的投影和。线性性给出两种展开相等。在 $(i,j)$ 块上，左边为零，右边为两个和、差辅助态之差的一半，故两辅助态相等。再比较 $(i,i)$、$(j,j)$ 块，就得到原来两个基投影也具有这一辅助态。于是所有基投影共享某个 $\tau$。把 $e_j$ 换为 $i e_j$ 重做一次，两种相对相位的投影差就分别确定 $E_{ij}+E_{ji}$ 和 $i(E_{ij}-E_{ji})$ 的像，复线性性给出所有矩阵单位的像 $E_{ij}\otimes\tau$。一维时唯一基投影已张成全空间。反向只需用 $\tau\succeq0$ 和 $\operatorname{tr}\tau=1$。[Rodríguez-Rosario、Modi 与 Aspuru-Guzik，定理 1](https://doi.org/10.1103/PhysRevA.81.012313)
:::

纯度在张量积上相乘，故 $q_{2i+u,2j+v}(R\otimes\tau)=q_{ij}(R)\,q_{uv}(\tau)$，四个子概率之和恰为母胞概率。条件在任一正概率母胞上，按 $00,01,10,11$ 排列，四子律恰是满足 $a,b,c\ge0$、$a+2b+c=1$、$b^2\le ac$ 的 $(a,b,b,c)$。反向构造只需取 $\tau=(\sqrt a+\sqrt c)^{-1}\bigl(\begin{smallmatrix}\sqrt a&\sqrt b\\\sqrt b&\sqrt c\end{smallmatrix}\bigr)$，行列式条件正是正性。逐层添上预先选定的辅助态，这个乘积分解可一直迭代。制备细层态用一份母态和一枚独立辅助比特；从未知细层态实际抽取平方模地址仍受前述测量条件约束。

若还要求同一映射是矩阵代数的保 $*$ 同态 $\pi$ 的固定正倍数 $\Lambda=c_0\pi$，乘法要求 $\tau^2=c_0\tau$，所以 $\tau$ 只能是某个非零投影除以它的秩。保幺的 $\pi$ 给 $\tau=I_2/2$、$c_0=1/2$，在两个对角子地址上各分一半。若四子都要等权，可取 $\tau=|+\rangle\langle+|$，其中 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$；这时 $X\mapsto X\otimes\tau$ 自身保持乘法，单位的像是 $I\otimes\tau$。这两个分配都能保留母态和母胞概率。

若实验只合计每个母胞的四个子概率，还能从读数判断哪些变化？设设备是同一个完全正保迹信道。可以将母标签受控复制到初始为 $|0\rangle$ 的辅助位。例如对二元母态，复制把母格 $(i,j)$ 的全部质量送到末位 $(u,v)=(i,j)$。直接丢弃这枚比特会消去母态的相干；先反演复制再取部分迹，则能恢复整个母态。

对 $d=8$，八个基态和一个等幅纯态的精确母胞读数足以判定全部输入。基态 $|i\rangle$ 只给出母胞 $(i,i)$，所以每个 Kraus 算子 $K_\alpha$ 都须把它送到 $|i\rangle\otimes\xi_{\alpha i}$。令 $B_i$ 以这些 $\xi_{\alpha i}$ 为列，$G_i=B_i^*B_i$。母格 $(i,j)$ 的输出块为 $R_{ij} B_i B_j^*$，块的平方模之和为 $|R_{ij}|^2\operatorname{tr}(G_iG_j)$。等幅纯态要求所有块等重，包含对角块在内的迹都相等，故 $\|G_i-G_j\|_F=0$。相同的 Gram 矩阵给出二维幺正 $U_i$ 使 $B_i=U_iB_0$。于是全部可行信道恰为 $R\mapsto U(R\otimes\tau)U^*$，其中 $\tau=B_0B_0^*$，$U=\sum_i |i\rangle\langle i|\otimes U_i$。反过来每个块 $U_i\tau U_j^*$ 的 Frobenius 范数相同，四个子概率确实对所有输入加回母胞概率。这个九态判据采用精确概率（手工推导）。

若读数有误差，记八个基态中最大的总变差为 $e_B$，等幅态的总变差为 $e_U$。固定每母标签两个子标签，任意混态的母胞读数误差至多为常数倍的 $\sqrt{e_B}+e_U$，这个量级可以达到。例如取 $\tan(t/2)=1/100$ 的相位旋转，等幅态完全正确，每个基态的误差都低于 $0.02\%$，而另一个纯态的第零行概率改变了 $100/10001$，约为 $1\%$。[附录 J.2 的误差证明与两个见证](appendix-j-s02-klein64-path-sampling.md#sec-klein64-noisy-parent-probes)

   - **三种镜面读出至少需要多少共同噪声？** 也可以先选一面坐标镜，再尝试保留它固定的八个槽。记 $H_a$ 为该镜固定槽的 $0$–$1$ 掩码，$\Phi_a(X)=H_a\circ X$ 为逐项乘法。对三面镜选同一个完全正保迹信道 $N$，使每个 $(1-t)\Phi_a+tN$ 都能充当所选实验的成功分支，即完全正、迹不增。在三级树上，允许任意共同叶编址时，噪声的最小混合权重是 $1/4$。保持前缀时则是 $1$（手工推导）。对等幅纯态，在对称掩码中优化后三个输出最坏的负本征值幅度为 $(\sqrt{3}-1)/8$。这里的成功分支还须适用于与辅助系统纠缠的输入。三面镜的固定槽见[§30.7.3](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-3)。

     为看出下界，设 $t<1$。成功分支和 $N$ 都保持厄米性，故三张掩码都对称。它们两两只交于全中心胞，转置必固定这个公共槽。每面镜的八个槽中，非对角槽成对，故对角槽有正偶数个。若每面都有至少四个，就需要 $1+3(4-1)=10$ 个不同的对角槽。因此有一张 $H$ 只有两个对角槽。两个指标围出的方块仅容四个槽，故某个保留对 $H_{ij}=H_{ji}=1$ 满足 $H_{jj}=0$。以 $\Phi(E_{ij})$ 为第 $(i,j)$ 块构成未归一化 Choi 矩阵。在基向量 $|ii\rangle,|jj\rangle$ 上，原操作的主块为 $\bigl(\begin{smallmatrix}H_{ii}&1\\1&0\end{smallmatrix}\bigr)$。向量 $v=|ii\rangle-2|jj\rangle$ 在此给出 $H_{ii}-4\le-3$。噪声的 Choi 矩阵 $J_N$ 半正定，且保迹使这两个对角元各至多为 $1$，故相应非对角元的模也至多为 $1$。于是 $\langle v,J_Nv\rangle\le(1+2)^2=9$。混合后的 Choi 矩阵须半正定，故 $0\le-3(1-t)+9t$。

     为达到 $t=1/4$，前两张掩码取全一方块 $\{0,1\}^2\cup\{2,3\}^2$ 和 $\{0,4\}^2\cup\{5,6\}^2$，第三张取 $\{0,7,2\}^2\setminus\{(2,2)\}$。三组各有八槽，两两只交于 $(0,0)$，可同时补成一个叶双射。按 $(0,7,2)$ 排列前三个指标，取 $s=(1,1,-1)^\top$、$C=ss^\top\oplus I_5$。共同噪声 $N(X)=C\circ X$ 在三角块内翻转第三个指标的相位，其余五个指标各自捏合，块间相干清零。$C$ 半正定且对角全为一，故 $N$ 是信道。三角块内 $3H_3+C=ww^\top$，其中 $w=(2,2,1)^\top$，补块为 $I_5$。前两张掩码原已半正定，故三张 $(3H_a+C)/4$ 都半正定，且对角元至多为一。实验直接实现这个混合后的 Schur 乘法。它的 Gram 分解给出对角 Kraus 算子：前两面把每个全一方块的指示向量重复三次，再加上 $C$ 的符号向量和五个单位向量，所有向量都除以二；第三面只需将 $w$ 和五个单位向量除以二。令 $P$ 投影到该镜缺失的对角槽，成功效应距恒等算子恰差 $3P/4$。再用三个相同的 $P/2$ 作为 Kraus 算子，合报一次失败，便得到系数全为有理数的两结果测量。继续混入 $N$ 即得到所有更大的权重。

     若叶编址保持前缀，每面镜的固定槽在根部恰占中心和一个角对应的两个象限。转置不变的两象限组合只有对角一对和非对角一对，两对互不相交。三面镜的三个组合却共享中心象限，故至少一张掩码不对称。任何 $t<1$ 都留下它的非厄米输出分量，$t=1$ 时三种读出同为 $N$。一般地，单张 $0$–$1$ 掩码 $H$ 无需噪声，当且仅当它是互不相交的全一主方块之和。掩码不对称时，最小权重为 $1$。其余掩码的最小权重至少为 $1/8$，且小于 $1$。原因是此时有 $H_{ij}=H_{jk}=1$ 而 $H_{ik}=0$：若这三个指标缺一个对角槽，至少需要 $1/4$；否则限制到 $(i,j,k)$ 便是只缺 $(0,2)$、$(2,0)$ 两槽的三阶掩码 $Q$，向量 $(2,-3,2)$ 给出 $0\le-7(1-t)+49t$。取 $u=(1,-1,1)^\top$，$7Q+uu^\top$ 半正定，故 $Q$ 恰好达到 $1/8$（手工推导）。

   - **非周期准晶生时引擎**：`Chair44` 骨架外露 $24$ 个单位方面板（对应立方体保向纯旋转群的 $24$ 态）配同手性浮雕齿，禁止局部镜像翻面退化为周期死晶；第 $8$ 枚中心子砖沿 `[1:1:1]` 主对角线滑入 $\frac{1}{8}$ 鱼眼角槽，在太极克莱因代换模型（[§30.9.2](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#sec-ch30-9-2)）下由跨尺度反对角矩阵驱动：

   $$
   \mathbf{\Sigma}_{\mathrm{Klein}} \;=\; \begin{pmatrix} \mathbf{0} & \mathbf{M} \\ \mathbf{M} & \mathbf{0} \end{pmatrix}, \qquad \mathbf{M} \;=\; \begin{pmatrix} 7 & 6 \\ 1 & 1 \end{pmatrix}, \qquad \operatorname{Tr}(\mathbf{M}) \;=\; \mathbf{8}, \qquad \det(\mathbf{M}) \;=\; \mathbf{1}.
   $$

   每聚合一级整体手性翻转一次（阳 $\xrightarrow{360^\circ}$ 阴 $\xrightarrow{720^\circ}$ 阳），有理比序列 **`[7 : 1] → [55 : 8] → [433 : 63] → [3409 : 496] …`** 严格幺模守恒，比值严格递减趋于 $3+\sqrt{15}$、永不循环重播；每一项都是有限整数比，无需实无穷，但分量按 $(4+\sqrt{15})^k\approx7.87^k$ 增长，每级约多占 $\log_2(4+\sqrt{15})\approx2.98$ 比特。因此持续涌现非周期结构时间 $\Delta\tau > 0$ 要求寄存器所存整数的位宽随步数无界增长（潜无穷）；任何只有有限个状态的寄存器在确定性演化下终将进入周期（`MODEL` + `手工推导`）。

::: {.viz src="octarcon-klein64-holographic-blueprint-dissector" preset="chair44-density-matrix-and-unimodular-clock" height="540"}
**`Chair44`（`7 + 1 = 8`）组合骨架、`64 = 56 + 8` 密度矩阵与幺模非周期生时核实验卡（`chair44-density-matrix-and-unimodular-clock`）。** 三维舞台聚焦第三图层「`Chair44 与 8×8 密度场`」：$4\times 4\times 4$ `Superchair44` 外围 $56$ 枚青色相干子块环抱沿 `[1:1:1]` 嵌入的 $8$ 枚紫色对角角槽子块，联动左侧 $8\times 8 = 64$ 有理密度柱阵 $\boldsymbol{\rho}_\eta$（品红色虚柱标示被剥离的非对角退相干份额）与 $\mathbf{M} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$ 幺模推进比 `[7:1] → [55:8] → [433:63]`；拖动舞台琥珀色手柄在默认 $\eta = 1/2$ 处直读 $\mathcal{P} = 11/32,\; S_\Omega = 21/32,\; \operatorname{Tr}\boldsymbol{\rho}_\eta = 1$（绿色 `LEAN ✓` 锚定 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) 与 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）。
:::

::: {.theorem #thm-ch39-klein64-signed-marked-orbits title="带符号的有标记 Klein64 门对共轭类总数" lean="D5/S3/Quantum/AURICOmega/Klein64MarkedOrbits.signed_marked_orbit_count"}
固定竖直、水平生成元的有序标记 $(a,b)$。在上述实单位四元数上的 Hurwitz 原生带符号门群中，取反定向门 $A$ 与保定向门 $B$，满足 $ABA^{-1}=B^{-1}$。换标架用同一个原生门同时内共轭 $A,B$，保持生成元的标记。只允许保定向门换标架时有 $44$ 类，允许全门群时有 $32$ 类。
:::

::: proof
在带符号群中取 $A=T_{1,h}C$，其中 $h=xy\in H=2T$，并写 $B=T_{u,v}$。$ABA^{-1}$ 与 $B^{-1}$ 的因子对分别是 $(v,huh^{-1})$ 与 $(u^{-1},v^{-1})$。两对因子给出同一个带符号算子，当且仅当它们相差共同符号 $s\in\{\pm1\}$。第一坐标给出 $v=su^{-1}$，代入第二坐标得 $huh^{-1}=s v^{-1}=u$。反之，这两个等式也推出回路关系。$B$ 的两个因子可同时变号，故参数为 $(h,[u],s)$。保定向换标架对 $h$ 与 $[u]$ 同时施以对角共轭，保留 $s$。固定 $h$ 的代表与 $s$ 后，按中心化子 $C_H(h)$ 在其射影像上的共轭轨道计数。两个中心元 $h=\pm1$ 各贡献 $4$ 类。共轭能轮换三个坐标轴并反转轴向，故六个纯虚坐标单位共成一类。其中心化子是同轴的四阶循环群，射影像有 $2$ 元。与半整数单位交换的 Hurwitz 单位位于 $1$ 与其虚部张成的实平面上，恰有六个。因此十六个半整数单位分成四个大小为 $4$ 的共轭类，每个中心化子的射影像有 $3$ 元。非中心情形的中心化子均为交换群，计入两种 $s$ 得 $2(2\cdot4+2+4\cdot3)=44$ 类。加入 $C$ 后，$s$ 仍保留，$[u]$ 与 $[u]^{-1}$ 合并，得到 $2(2\cdot3+2+4\cdot2)=32$ 类。 Lean 证明将正规形的等价关系化为有限作用，为每类给出在允许换标架下不变的标签，并验证每个正规形都能到达其标签的代表。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-klein64-projective-marked-orbits title="射影的有标记 Klein64 门对共轭类总数" lean="D5/S3/Quantum/AURICOmega/Klein64ProjectiveMarkedOrbits.projective_marked_orbit_count"}
在相应的 Hurwitz 射影门群中，分别认同 $A$ 与 $-A$、$B$ 与 $-B$。取同样标记的有序门对，要求 $ABA^{-1}=B^{-1}$ 在射影群中成立。用同一个原生门同时共轭两者，只允许保定向门时有 $14$ 类，允许全门群时有 $11$ 类。
:::

::: proof
以 $T_{1,x}$ 共轭使竖直门的首因子化为 $1$，留下两个在射影群中交换的标签。保定向换标架同时共轭这两个标签，反定向换标架还对水平标签取逆。有限证书验证每次允许的变换都保持类标签，且每个正规形都能到达相应的代表。完整证明由 Lean 内核检查。
:::

::: {.proposition #thm-ch39-klein64-marked-conjugacy title="有标记的 Klein64 门对共轭类的提升" lean="D5/S3/Quantum/AURICOmega/Klein64/MarkedLiftFibers.marked_lift_fibers"}
沿用 [@thm-ch39-klein64-signed-marked-orbits] 与 [@thm-ch39-klein64-projective-marked-orbits] 的两种原生换标架。可提升是指某个代表有满足同一关系的带符号门对。只允许保定向门时，射影类中有 $12$ 类可提升、$2$ 类受阻。允许全门群时，有 $9$ 类可提升、$2$ 类受阻。遗忘符号把带符号类映到射影类，纤维大小为 $0$、$2$、$4$ 的射影类数依次为 $(2,2,10)$（保定向门）与 $(2,2,7)$（全门群）。
:::

::: {.proof #pf-ch39-klein64-marked-conjugacy}
记 $K=H/\{\pm1\}\cong A_4$，用 $[w]$ 表示 $w\in H$ 在 $K$ 中的像。在射影群中以 $T_{1,x}$ 共轭，可把 $A=T_{x,y}C$ 化为 $T_{1,h}C$，$h=xy$，关系随即给出 $B=T_{u,u^{-1}}$ 与 $hu=uh$。保定向换标架要让首因子仍为 $1$，只能对 $h,u$ 同时共轭。因此先在 $K$ 的共轭类中选定 $h$，再按中心化子 $C_K(h)$ 的共轭类选取 $u$。$h$ 取恒等元、一个对合、两类三循环的代表时，分别贡献 $4,4,3,3$ 类，共 $14$ 类。受阻恰在 $h$ 为对合、$u$ 为其中心化子 $V_4$ 中另外两个对合时发生，例如 $h=[i]$ 而 $u=[j]$ 或 $[k]$，它们的四元数提升无论取何符号都反交换。全门群还允许 $(h,u)\mapsto(h,u^{-1})$，类数成为 $3+4+2+2=11$，两个受阻类各自保留。可提升类上方的带符号类来自穿喉参数 $h,-h$ 与独立的水平符号 $s$。共轭保持 $h$ 的实部，故只在纯虚坐标轴上才可能认同 $h$ 与 $-h$。取 $h=i$，可提升的水平标签只有 $[1]$ 和 $[i]$，$j$ 的共轭固定这两个标签并交换 $i,-i$，因此这两类各有两个带符号类，其余可提升类各有四个。反定向换标架只让水平标签取逆，仍保持穿喉共轭类和 $s$，这两类仍各有两个带符号类。这段纤维计数的推导出自 loning。定理 [`marked_lift_fibers`](lean:D5/S3/Quantum/AURICOmega/Klein64/MarkedLiftFibers.marked_lift_fibers) 给出遗忘符号的商映射在两种原生换标架下的纤维大小分布。
:::

$576$、$504$、$14$、$44$ 是 Hurwitz 单位群独有的数吗？上文的带符号门群恰好也有 $576$ 个元素，这是不是巧合？把 $H$ 换成任意有限群，同样的计数都能做完。

::: {.remark #rem-ch39-klein-bottle-gate-pairs title="任意有限群上的反向回路门对：一个自由因子加一对交换元（手工推导）"}
**手工推导。** 设 $H$ 为有限群，$Z$ 为它的中心子群，$K=H/Z$。带符号门群取 $G=((H\times H)/\{(t,t):t\in Z\})\rtimes C_2$，射影门群取 $(K\times K)\rtimes C_2$，$C_2$ 的生成元 $\sigma$ 对调两个因子。上文就是 $H$ 为 Hurwitz 单位群、$Z=\{\pm1\}$、$\sigma=C$ 的情形。门对指 $A=(x,y)\sigma$ 与 $B=(u,v)$，满足 $ABA^{-1}=B^{-1}$。记 $k(\cdot)$ 为群的共轭类数。

1. **计数。** 射影门对由任意的 $x\in K$ 与 $K$ 中一对交换元 $P=xy$、$Q=u$ 唯一确定，这时 $v=x^{-1}u^{-1}x$，所以共有 $|K|^2k(K)$ 对。只用不含 $\sigma$ 的门换标架时，门对的共轭类就是 $(P,Q)$ 在 $K$ 中的同时共轭类，共 $R=\sum_P k(C_K(P))$ 个，$P$ 遍历 $K$ 的共轭类代表，$C_K(P)$ 为 $P$ 在 $K$ 中的中心化子。再允许含 $\sigma$ 的门，只多出 $(P,Q)\sim(P,Q^{-1})$。
2. **提升。** 取 $P,Q$ 在 $H$ 中的原像 $h,w$。换位子 $hwh^{-1}w^{-1}$ 属于 $Z$，与原像的选法无关。射影门对能提升为带符号门对，当且仅当它等于 $1$，这时全部 $|Z|^2$ 个提升都满足关系。可提升的射影门对有 $|K|^2k(H)/|Z|$ 个，带符号门对有 $|H|^2k(H)/|Z|$ 个。
3. **纤维。** 设 $|Z|=2$，换标架只用不含 $\sigma$ 的门。每个射影类上方有 $0$、$2$ 或 $4$ 个带符号类，有 $0$ 个的射影类与有 $2$ 个的一样多。记这个共同的个数为 $\beta$，带符号类共有 $4R-6\beta$ 个。
:::

为什么只剩一对交换元？在克莱因瓶上，$a^2$ 与 $b$ 生成定向二重覆盖环面的基本群 $\mathbb Z^2$，而 $A^2$ 与 $B$ 的第一因子正是 $P$ 与 $Q$。反向接缝只额外留下一个任选的 $x$。于是本节的数可以心算。$A_4$ 有 $4$ 个共轭类，Hurwitz 单位群有 $7$ 个，所以 $12^2\cdot4=576$，$12^2\cdot7/2=504$，带符号门对有 $24^2\cdot7/2=2016$ 个。又 $R=4+4+3+3=14$，$\beta=2$，带符号类有 $4\cdot14-6\cdot2=44$ 个。换成 $H=\{\pm1,\pm i,\pm j,\pm k\}$ 更小：$K=V_4$ 有 $4$ 个共轭类，$H$ 有 $5$ 个，射影门对有 $4^2\cdot4=64$ 个，可提升的有 $4^2\cdot5/2=40$ 个。受阻的 $24$ 个来自 $V_4$ 中两个不同的非恒等元，共 $6$ 种有序选法，各配 $4$ 个 $x$。

再看那个巧合。射影门对数等于 $G$ 的阶，当且仅当 $k(K)=2|Z|$。$|Z|=2$ 时，$K$ 须恰有四个共轭类，只能是 $C_4$、$V_4$、十阶二面体群或 $A_4$。取 $H$ 为 $48$ 元二元八面体群，射影门对有 $2880$ 个，$G$ 却只有 $2304$ 个元素。提升障碍也有确定的来源。$H$ 为含 $-1$ 的有限单位四元数群、$Z=\{\pm1\}$ 时，全部门对都可提升，当且仅当 $H$ 没有同构于 $\{\pm1,\pm i,\pm j,\pm k\}$ 的子群。三循环从不造成障碍，三条正交轴才会。

第 3 款的配平依赖换标架的范围。允许含 $\sigma$ 的门后，配平可以失效。取 $H$ 为 $16$ 元广义四元数群、$Z=\{\pm1\}$，逐类枚举（`NUM`）得到 $21$ 个射影类，其中 $6$ 个上方没有带符号类，$7$ 个上方恰有 $2$ 个。换成 [@prop-ch39-klein64-ambient-frames] 的环境标架，配平在 Hurwitz 单位群上也不成立。第 1 款与已知结果相近，见 J. Stix，“Trading Degree for Dimension in the Section Conjecture: The Non-Abelian Shapiro Lemma”（*Math. J. Okayama Univ.* **52**, 29–43, 2010，[arXiv:0902.1653](https://arxiv.org/abs/0902.1653)，命题 8）与 H. Tamanoi，“Generalized Orbifold Euler Characteristics of Symmetric Orbifolds and Covering Spaces”（*Algebr. Geom. Topol.* **3**, 791–856, 2003，DOI [10.2140/agt.2003.3.791](https://doi.org/10.2140/agt.2003.3.791)，定理 5-11）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch39-structure-theorems/klein-bottle-gate-pairs.md)

**折半以后，地址的等概率还能代表弧长吗？** 把母胞中的射线写成 $x+y+z=1$ 的非负三元组。在镜面 $x=y$ 上用 $t=z\in[0,1]$ 定位。采用逐位成对的行列地址，一个对角帧 $(i,i)$ 依次给出三个二位字，每个字为中心 $00$ 或第三角 $11$。中心把 $(x,y,z)$ 送到 $(y+z,x+z,x+y)$，第三角把它送到 $(x,y,x+y+z)$。除以坐标和，镜面上的两个映射便是 $f_0(t)=(1-t)/2$ 和 $f_1(t)=1/(2-t)$。帧尾交换 $x,y$ 固定这条镜面上的每一点。按矩阵右乘，新字作用在复合的最内侧。首层两格各占区间的一半；若先走右格，下一层的分点在 $f_1(1/2)=2/3$，把 $[1/2,1]$ 分成 $1:2$。

::: {.example #ex-ch39-klein64-mirror-law title="公平地址在镜面上的极限分布（手工推导）"}
独立公平地选 $f_0,f_1$，记所得点的分布为 $\mu$。将尺子以典型点 $x$ 为中心缩到半径 $r$ 时，球内概率的数量级由同一个指数 $s$ 给出。

$$
\lim_{r\downarrow0}\frac{\log\mu(B(x,r))}{\log r}
=s=\frac{\log 2}{\tfrac12\log2+\displaystyle\int_0^1\log(2-t)\,d\mu(t)}
\qquad(\mu\text{-几乎处处}).
$$

其值介于 $0.9086987$ 与 $0.9087114$ 之间，也是满概率载集的最小 Hausdorff 维数。因此，整条镜面弧上的每个开区间都有机会被采到，概率一却集中在弧长为零的集合上。[维数公式与数值证书的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/fd9f21cb884f54e7c403fac983931702d5b6d087/experiments/quantum-geometry/klein64-path-sampling-notes/mirror-law-dimension.md) · [奇异性界的形式化请求](https://github.com/the-omega-institute/trureturing-requests/issues/1449)

每一位给前缀增加 $\log 2$ 的信息量。要把它换成长度，还需计算典型区间缩小的速度。零映射将长度减半，一映射在尾点 $t$ 处的导数为 $(2-t)^{-2}$。含无穷多个零的序列，其嵌套区间缩为一点；最终全为一的尾部则由 $f_1^m([0,1])=[m/(m+1),1]$ 缩到右端。各层铺满镜面，所以每个开区间都包含完整的前缀区间。深度 $n$ 的区间 $I_n$ 质量恰为 $2^{-n}$。端点至多属于同级的两个区间，单点质量至多 $2^{1-n}$，令 $n\to\infty$ 即排除端点原子。

记前缀复合两端分母之比为 $v$，初值为 $1$。在内侧续接零或一分别给出 $2/(1+v)$ 或 $v/(1+v)$，故 $1/(n+1)\le v\le2$。前缀导数绝对值除以区间长度等于 $v/[1+(v-1)t]^2$，在 $n\ge1$ 时介于 $1/(n+1)$ 与 $n+1$ 之间。因此沿实际尾点累加每位的负对数导数，与 $-\log|I_n|$ 只差至多 $\log(n+1)$。当前位独立于尾点，时间平均几乎必然趋于公式分母 $\lambda$。具体可用后续 $m$ 位区间的两端点夹住尾点，把读数按起点模 $m+1$ 分组，各组内用独立样本强大数律。

要将区间换为以 $x$ 为中心的球，注意 $f_1^n([0,1])=[n/(n+1),1]$，再施一次 $f_0$ 就得到左端的 $[0,1/(2(n+1))]$。第 $n$ 位后的尾点距任一端点不足 $1/(2(n+1))$ 的概率至多 $2^{-n}+2^{-n-1}$。这些概率可和，上述导数下界便保证几乎必然从某层起，半径 $|I_n|/[2(n+1)^2]$ 的球包含在柱区间内，而半径 $|I_n|$ 的闭球覆盖该柱。两种半径的负对数除以 $n$ 都趋于 $\lambda$，两边用柱质量夹逼得到点态维数。

最后，把第 $m$ 层端点排为 $0=x_0<\cdots<x_{2^m}=1$。函数 $\log(2-t)$ 递减，每柱等重，左右端点给出的积分界之差恰为 $2^{-m}\log2$，内部端点逐一抵消。上述数值取 $m=16$，继续细分即可收紧。
:::

**基底布居不等时，镜上的维数怎样改变？** 令前七个基底分量的整数振幅为 $4$，第八个为 $5$。在一个对角帧中，地址概率正比于布居的平方，也就是振幅的四次方。因此 $a_0=\cdots=a_6=256/2417$，$a_7=625/2417$。其典型维数介于 $0.92723$ 与 $0.94492$ 之间，严格高于等幅结果。所有独立帧权重中能达到的最大维数也严格小于一。[附录 J.2 的维数公式与区间估计](appendix-j-s02-klein64-path-sampling.md#sec-klein64-weighted-mirror)

回到等幅 Klein64 模型，取给定的累计保留率 $r_n$，每帧独立按平方模选胞。先看极限点何时存在。三位全中心的帧 $(0,0)$ 每拍概率至少为 $1/64$。单个中心的列矩阵是 $C=\mathbf1\mathbf1^t-I$，所以 $C^3=3\mathbf1\mathbf1^t-I$ 的元素只有 $2,3$。在坐标和为一的截面上，若母标架三列的坐标和分别是 $a_i>0$，每个全中心子顶点对第 $i$ 个归一化母顶点的权重都至少为 $2a_i/(3\sum_j a_j)$。三个子顶点因而共享总权重 $2/3$ 的同一重心，其余部分仍在母三角内。这样的帧把直径压到至多原来的 $1/3$，且整个子胞进入母胞内部。它几乎必然反复出现，故任意给定的保留率序列都给出唯一极限点，该点避开全部有限层边界。

记 $\mathcal M$ 为所有有限帧前缀（含空前缀）把局部闭镜面段 $x=y$ 映出的弧之并。若前缀后一直选对角帧，尾部的每个数字都是中心或第三角，它们和帧尾交换都保持镜面。反过来，第一次遇到异址帧时，首对不同比特给出第一角或第二角子胞，它与当前镜面只交于一枚细分顶点。极限位于每一层唯一的前缀胞内部，已经避开这些顶点，故它在 $\mathcal M$ 内当且仅当地址最终全为对角帧。每拍异址概率是 $7r_n^2/(1+7r_n^2)$。由独立性，$\sum_n r_n^2$ 可和时 $\mathcal M$ 的概率为一，发散时为零。可和时，在最后一个异址帧和前缀给定后，尾部的对角地址仍由独立公平位组成。可逆前缀在闭镜面弧上是双 Lipschitz 的，故每个正权前缀分量的满概率载集维数至少为 $s$，取它们各自 $s$ 维满概率集的可数并即达到 $s$（手工推导）。

对一般密度矩阵 $R$，极限点几乎必然落在某条前缀镜面弧上，当且仅当 $R$ 是对角矩阵或 $\sum_n r_n^2<\infty$。此时尾部按权重 $a_i$ 独立抽取整帧，帧内三位可以相关，满概率载集的最小维数仍由同一个加权镜面律给出。[一般输入的证明](appendix-j-s02-klein64-path-sampling.md#sec-klein64-weighted-mirror)

---

## 39.11.3 三大闭合动力学方程与九行总规格表 {#sec-ch39-11-3}

**哪些四维正交换标架保留门群？** 把二十四个 Hurwitz 单位看作 24 胞体的顶点。在顶点 $1$ 处，六个正交顶点恰好给出三条虚轴。把这组邻接关系搬到任意顶点，就能从内积认出三组四轴标架。例如交换 $i,j$ 保留这三组标架，却翻转四维定向。允许这类换标架，竖直生成元 $a$ 与水平生成元 $b$ 的标记仍各自固定。原生门换标架的计数见 [@thm-ch39-klein64-signed-marked-orbits] 与 [@thm-ch39-klein64-projective-marked-orbits]。

::: {.proposition #prop-ch39-klein64-ambient-frames title="Klein64 门群的正交正规化子与环境换标架轨道" status="written-proof" proof="pf-ch39-klein64-ambient-frames" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, ambient frames" request="https://github.com/the-omega-institute/trureturing-requests/issues/1531"}
令 $H=2T$ 为 Hurwitz 单位群，$Q_8=\{\pm1,\pm i,\pm j,\pm k\}$，$C(q)=\bar q$，$T_{a,b}(q)=aqb^{-1}$。设 $G=\{T_{a,b},T_{a,b}C\mid a,b\in H\}$，$O(H)=\{g\in O(4)\mid gH=H\}$，$\pi$ 为 $O(H)$ 在 $H/Q_8$ 的三组标架上的置换作用。则

$$
N_{O(4)}(G)=O(H),\qquad |O(H)|=1152,\qquad
G=\ker\bigl(g\mapsto\det(g)\operatorname{sgn}(\pi(g))\bigr).
$$

令 $A$ 为竖直反定向门，$B$ 为水平保定向门，取带符号或射影门群中满足 $ABA^{-1}=B^{-1}$ 的有序对 $(A,B)$。环境换标架用同一个 $g\in O(H)$ 共轭两门，并固定各自的生成元标记。提升纤维的大小是映到指定射影轨道的带符号轨道数。

| 允许的环境换标架 | 带符号轨道 | 射影轨道 | 纤维大小为 $0$、$2$、$4$ 的射影轨道数 |
| --- | ---: | ---: | ---: |
| 保定向 | 28 | 9 | $1,\ 2,\ 6$ |
| 全部 | 24 | 8 | $1,\ 2,\ 5$ |
:::

::: {.proof #pf-ch39-klein64-ambient-frames}
**从顶点恢复群。** 与 $1$ 正交的顶点是 $\pm i,\pm j,\pm k$。对任意 $h\in H$，左乘 $h$ 将 $1$、其对径点和这六个正交顶点送到陪集 $hQ_8$。所以 $O(H)$ 置换这三个陪集，每个陪集由四条两两正交的轴的端点组成。左乘在顶点上传递。固定 $1$ 的对称必须带符号地置换三条虚轴，而每一种带符号置换都保留十六个半整数顶点。因此 $|O(H)|=24\cdot 2^3\cdot 3!=1152$。

双侧门行列式为 $+1$，在循环商群 $H/Q_8$ 上作平移，置换为偶。$C$ 的行列式为 $-1$，在商群上取逆，交换两个非平凡陪集。坐标交换 $R(w,x,y,z)=(w,y,x,z)$ 的行列式为 $-1$。它固定 $Q_8$ 这组轴，也保持区分两组半整数顶点的四坐标符号乘积，故 $\pi(R)$ 为恒等。于是 $\det(g)\operatorname{sgn}(\pi(g))$ 是非平凡特征，其核含有 $G$，且两者的阶都是 $576$。又因 $R^2=I$，得到 $O(H)=G\rtimes\langle R\rangle$。

**从反射恢复顶点。** 取单位法向量 $n$，垂直于 $n$ 的超平面反射是 $q\mapsto -n\bar q n=T_{-n,\bar n}C(q)$。在坐标 $q=np$ 中，它把 $p$ 送到 $-\bar p$，即翻转实轴。两对单位四元数因子给出同一个双侧门，当且仅当它们相差同时变号。因此这个反射属于 $G$ 当且仅当 $n\in H$。正交正规化子必须置换 $G$ 中反射的法线，因而置换这些法线上的单位向量，也就是 $H$。反过来，$G$ 是 $O(H)$ 的特征核，故 $O(H)$ 中每个元素都正规化 $G$。

**数有标记的轨道。** 沿用原生门的正规形 $A=T_{1,h}C$、$B=T_{u,su^{-1}}$，其中 $[u]$ 表示 $u$ 在 $H/\{\pm1\}\cong A_4$ 中的像，$s=\pm1$。带符号相容条件为 $hu=uh$。射影情形只要求 $[h]$ 与 $[u]$ 交换。保定向的环境换标架由保定向原生门和 $RC$ 生成。正规化 $A$ 后，原生门中剩下的作用是四面体旋转。$RC(w,x,y,z)=(w,-y,-x,-z)$ 是四元数自同构，并把两条无向坐标轴互换。它与四面体旋转生成正方体旋转群 $\Gamma\cong S_4$，同时作用于 $h$ 与 $[u]$，并保持 $s$。允许反定向换标架时，再加入 $C$ 的作用。把 $A$ 恢复为正规形后，$h$ 与 $s$ 保持原值，$[u]$ 变为 $[u]^{-1}$。下表最后两列按穿喉轨道分别统计 $[u]$ 的类数。

| 带符号穿喉参数 $h$ | $h$ 的轨道数 | 保定向 | 全部换标架 |
| --- | ---: | ---: | ---: |
| 中心单位 $1,-1$ | 2 | 3 | 3 |
| 坐标轴单位 $\pm i,\pm j,\pm k$ | 1 | 2 | 2 |
| 十六个半整数单位 | 2 | 3 | 2 |

对中心单位，$\Gamma$ 将水平门的射影参数归为恒等元、两对换之积、三循环三类。对坐标轴单位，带符号交换只容许恒等元和与穿喉轴平行的射影轴。半整数单位按实部的符号分成两轨道，每个轨道中所选代表元的稳定子是绕有向体对角线旋转的三阶循环群。它逐个固定三个相容的 $[u]$，取逆则合并两个非恒等元。计入独立的水平符号 $s$，得到 $2(2\cdot3+2+2\cdot3)=28$ 与 $2(2\cdot3+2+2\cdot2)=24$。

射影穿喉参数按中心、坐标轴、三循环各有一轨道。轴向穿喉的稳定子包含绕该轴的四分之一转，交换两个横向射影对合。它们合成唯一的提升受阻类，因为各自的四元数代表都与穿喉单位反交换。因此射影计数为 $3+3+3=9$ 与 $3+3+2=8$。在两个可提升的轴向类中，绕垂直轴转半圈把 $h$ 变为 $-h$，同时固定水平恒等元或平行的射影轴。于是每类只剩两个由 $s$ 区分的带符号轨道。中心和半整数穿喉的实部区分 $h$ 的两个符号，连同 $s$ 得到每类四个提升。这给出表中的两个纤维分布。

逐一枚举 24 个有符号顶点上的环境置换，再用广度优先搜索求有标记门对的共轭轨道，也得到同样的计数。[证明笔记与枚举程序](https://github.com/the-omega-institute/trureturing-experiments/blob/fd9f21cb884f54e7c403fac983931702d5b6d087/experiments/quantum-geometry/klein64-path-sampling-notes/ambient-frame-orbits.md)
:::

关于 24 胞体对称群及其 576 元四元数子群的背景，见 [Koca、Al-Ajmi 与 Koca 的四元数表示](https://arxiv.org/abs/0906.2109)。

在第五层动力学与大一统层面上，量子力学、广义相对论与非平衡热力学在八分弧元 $\mathcal{Q}_\Omega$（`Klein64`）上收敛为**三条严格闭合的有理方程**（`手工推导` / `NUM` + `LEAN ✓` + `MODEL`）：

1. **路径积分—相对论度规圆恒等式**：连接过去极 `0` 与未来极 `1` 的一切圆弧路径共享全局恒定比较预算 $\mathcal{R}_\Omega \equiv \mathbf{1}$（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)）。对有理横向空间展度 $\nu \in \mathbb{Q} \cap [0, 1]$（在 $\mathcal{E}_{1/8}$ 上夹于 $90^\circ$ 最短单正交弧与 $180^\circ$ 绕极最长双正交弧之间），内部固有时流速与横向空间开口恒满足

   $$
   \dot{\tau}(\nu) \;:=\; \frac{1 - \nu^2}{1 + \nu^2}, \qquad R(\nu) \;:=\; \frac{2\nu}{1 + \nu^2}, \qquad \dot{\tau}(\nu)^2 + R(\nu)^2 \;\equiv\; \mathbf{1},
   $$

   其中球面月牙立体角给出量子**贝里几何相位**，$\nu = 0$ 脊线处一阶变分为零凝聚出经典惯性测地线，而局域去相干质量负载 $\mu$ 压慢时钟 $\dot{\tau} = \frac{1-\mu}{1+\mu}$ 并鼓胀空间体积形成引力漏斗；
2. **纯度—曲率—熵账主恒等式与双重观察者相对性**：记 $N^2 = \sum_{i=1}^8 \psi_i^2,\; D_4 = \sum_{i=1}^8 \psi_i^4$，残余相干纯度 $\mathcal{P}(\eta) = \operatorname{Tr}(\boldsymbol{\rho}_\eta^2)$ 与有理曲率—熵时间账本 $S_\Omega(\eta)$ 严格互补：

   $$
   \mathcal{P}(\eta) \;+\; \underbrace{\eta(2 - \eta)\,\frac{N^4 - D_4}{N^4}}_{S_\Omega(\eta)\;\in\;\mathbb{Q}\,\cap\,[0,\,7/8]} \;\equiv\; \mathbf{1}.
   $$

   在等权叠加态视界极限 $\eta = 1$ 处，$S_\Omega(1)$ 饱和于 $S_{\max} = \frac{56}{64} = \mathbf{\frac{7}{8}}$，残余纯度永不跌入奇点 $0$，而是停靠在硬底线 **$\mathcal{P}_{\min} = \mathbf{\frac{1}{8}} \equiv \varepsilon_{\mathrm{self}}$**，在模型图像中读作触发穿喉回流、不落入黑洞 $r = 0$ 奇点（`MODEL`；下界 $\frac{1}{8}$ 来自八维密度矩阵的柯西–施瓦茨不等式，不含关于 $r$ 的陈述）；同时时间与熵严格相对于观察者投影基（如零 $\sqrt{2}$ 整沃尔什—阿达马共轭 $\frac{1}{8}\mathbf{H}_8\boldsymbol{\rho}\mathbf{H}_8$，对照二阶原型 [`fourier_phase_damping_fixed_iff`](lean:D5/S3/Quantum/PointerBasis.fourier_phase_damping_fixed_iff) 与有限指标沃尔什矩 [`agreement_walsh_moments`](lean:D5/S3/TotalVariation/SharedHeightAgreement.agreement_walsh_moments)）及维格纳朋友嵌套包络（对照 [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）——面对同一本体态，基对齐或外层包络观察者读出 $(S = 0, \Delta\tau = 0)$，正交旋转切面观察者读出满额 $(S = \frac{7}{8}, \Delta\tau = \frac{7}{8})$；

   视界态 $I_8/8$ 在给定的行列坐标中达到这个纯度。若要求同一张 $64$ 胞表在三面镜的六种行列读法下都表示实密度态，最低纯度升到约 $0.31093$。用两个这样的寄存器在计算基上检验标签是否相等，还能区分制备方式：独立输入时相等概率至少为 $2/17$，允许相关时，相等概率低于临界值 $q_*$（约 $0.00957309$）就能检出负部分转置纠缠。[单寄存器纯度、两端取等制备与精确阈值](appendix-j-s02-klein64-path-sampling.md#klein64-common-readout-probabilities)

   **穿喉之后，密度态怎样回到下一拍？**（`MODEL` / 手工推导）设 $\rho$ 为 $8\times8$ 有理实对称半正定、迹为一的矩阵，记 $D_\eta$ 为把八维计算基下每个非对角元乘以 $1-\eta$ 的去相干。只施 $D_\eta$ 时纯度从不上升，视界态 $I_8/8$ 原地不动，所以在密度态上回路尚未闭合。[§39.11.2](#sec-ch39-11-2) 的平方模选胞律把 $R$ 的 $64$ 个矩阵元读作 $64$ 个有序矩阵槽 $(i,j)$ 上的振幅，抽中概率为 $q_{ij}$。一拍的输入假设是能制备相干态 $|V_R\rangle=\sum_{ij} R_{ij}|i,j\rangle/\sqrt{\operatorname{Tr}(R^2)}$。将列寄存器取偏迹时，行态的 $ik$ 元是 $\sum_j R_{ij}R_{kj}/\operatorname{Tr}(R^2)$，从而得到

   $$
   \Theta(R) \;=\; \frac{R^2}{\operatorname{Tr}(R^2)},
   $$

   若先测出完整槽位并忘掉结果，行态变为 $\operatorname{diag}(\Theta(R))$。两种操作的行标概率都是 $\sum_j q_{ij}$。例如 $R$ 是前两个标签的等幅同相纯态时，直接取偏迹保留该纯态，测出槽位则留下它们的等概率混合。这里只用有理运算，不取 $R$ 的平方根。一拍定义为先以强度 $\eta$ 去相干、再施 $\Theta$，即 $\rho\mapsto\Theta(D_\eta\rho)$。单独的 $\Theta$ 恰以平谱态 $\Pi/k$ 为不动点（$\Pi$ 是秩 $k$ 的正交投影），其纯度为 $1/k$，$k=1,\dots,8$；纯态与视界态是两端。$\Theta$ 从不降低纯度，$D_\eta$ 从不升高纯度，所以一拍是两者的较量。

   若帧源能独立提供两份相同的实纯化 $|B\rangle=\sum_{ia}B_{ia}|i,a\rangle$，其中 $BB^\top=\rho$，则可相干地制备下一帧。把两个八维环境投影到 $8^{-1/2}\sum_a|a,a\rangle$，两个系统上留下的振幅为 $\rho_{ij}/\sqrt 8$。再以成功滤波将非对角槽的振幅乘以 $1-\eta$，对角槽原样保留。记 $S=D_\eta\rho$，两步都成功的概率是 $\operatorname{Tr}(S^2)/8$，输出是归一化的 64 槽相干帧 $|V_S\rangle$，其行边缘正是下一拍（贡献者 loning 的双实纯化构造，手工推导）。此协议需要帧源提供两份实纯化，并需要访问两个环境以执行后选。继续迭代要独立制备两份上一步的成功帧。当 $0<\eta\le1$ 时，固定的单份输入后选操作无法对每个未知两槽纯种子都以正概率精确给出下一拍的行态。两份实纯种子可直接通过标签滤波制备第一拍，成功概率为 $\operatorname{Tr}(S^2)$。 [拷贝数的两槽证明与标签滤波](appendix-j-s03-klein64-closed-frames.md#klein64-single-copy-obstruction) [对于两组已去相干的固定输入集合，确定性信道分别恰需 15 份和 76 份副本](appendix-j-s03-klein64-closed-frames.md#klein64-deterministic-copy-thresholds)。

   一拍之后回到自身的态称为闭合帧。要求六种读法共用一张表时，$\eta=0$ 恰有十六个子空间等幅纯态满足闭合条件。正去相干时，闭合帧与自己的对角部分交换，共读性进一步选出唯一的全中心态 $E_{00}$。[对角分块与共读闭合帧的证明](appendix-j-s03-klein64-closed-frames.md#klein64-common-readout-fixed-points)

   若只固定一种行列编址，则在 $\eta=\tfrac12$ 时，等幅态 $\rho^*=(I_8+6J_8)/56$ 是闭合帧：

   $$
   D_{1/2}\,\rho^* \;=\; \frac{4I_8+3J_8}{56}, \qquad (4I_8+3J_8)^2 \;=\; 16\,(I_8+6J_8).
   $$

   它的对角元都是 $\tfrac18$，非对角元都是 $\tfrac{3}{28}$，纯度为 $\tfrac{43}{56}$，故账本 $S_\Omega=\tfrac{13}{56}$。按本节的帧记号，它是 $\boldsymbol\psi=(1,\dots,1)$、帧去相干强度 $\tfrac17$ 的帧，$\tfrac17\bigl(2-\tfrac17\bigr)\cdot\tfrac78=\tfrac{13}{56}$；改变各 $\psi_i$ 的符号只把它换成对角符号共轭的闭合帧。谱上，等幅方向占 $\tfrac78$，七维正交补均分 $\tfrac18$（特征值 $\tfrac78$ 一重、$\tfrac1{56}$ 七重）；拍中（去相干后、施 $\Theta$ 前）两部分各占 $\tfrac12$（特征值 $\tfrac12$ 一重、$\tfrac1{14}$ 七重）。从等幅纯态出发，态始终保持“对角元 $\tfrac18$、非对角元 $x/8$”的形式；在 $\eta=\tfrac12$ 时精确值为 $x=1,\ \tfrac{10}{11},\ \tfrac{65}{74},\ \tfrac{44590}{51479},\dots\to\tfrac67$，相邻误差之比趋于 $\tfrac{7}{16}$。闭合帧的一般结构见[附录 J.3](appendix-j-s03-klein64-closed-frames.md)。带相干的等幅闭合帧只在 $\eta\le(16-4\sqrt7)/9\approx0.602$ 时存在，临界处相干为 $x=\tfrac37$；去相干再强，相干就直接掉到零，只剩视界。只有两个槽时，相干在 $\eta=\tfrac12$ 处连续地消失。 同一编址下，保留率 $97/195$ 的一个七槽算例有三十六次的概率表域，恢复闭合帧恰需两个独立平方根。[显式概率表与一百四十四次系数域](appendix-j-s03-s01-klein64-arithmetic-index.md#prop-seven-slot-wreath-field)

   在视界态 $I_8/8$ 处把一拍线性化，每个对角偏差每拍乘以 $2$，每个相干偏差乘以 $2(1-\eta)$，所以视界从不吸引。$0<\eta<1$ 时，除八个对角槽外，每个闭合帧都至少有一个大于 $1$ 的乘子；在 $\eta=\tfrac12$ 的 $\rho^*$ 处，沿等幅线的乘子为 $\tfrac7{16}$，振幅失衡方向的乘子是 $16\lambda^2-27\lambda+8=0$ 的较大根，约为 $1.304$。对角槽的乘子是 $1-\eta$（七重）与 $0$。从最大 $\lvert\psi_i\rvert$ 唯一的整数振幅纯态出发，轨道几何收敛到该槽；例如 $\boldsymbol\psi=(2,1,\dots,1)$、$\eta=\tfrac12$ 时，第一槽权重依次为 $\tfrac4{11},\ \tfrac{46}{95},\ \tfrac{20512}{30389},\dots$，纯度先降到 $\tfrac{3127}{3610}$，再回升。$\rho^*$ 的每个失稳方向都把某些槽和另一些槽区别对待：在一个置换群不变的态里，$\rho^*$ 是吸引的，当且仅当这个群在八个槽上可迁；三位地址的平移群是一例，此时乘子为 $\tfrac7{16}$ 与 $\tfrac14$。闭合是靠对称守住的。量 $\Lambda(\rho)=(\operatorname{Tr}\sigma^3)^2/(\operatorname{Tr}\rho\sigma)^3$（$\sigma=D_\eta\rho$）每拍严格上升，除非已经在闭合帧上；由此，再加上 Łojasiewicz 梯度不等式（文献结果），每条轨道都收敛到单独一个闭合帧，按勒贝格测度几乎所有初态落进八个对角槽之一。某个槽的权重一旦超过 $\tfrac12$，它就单调增到 $1$。落进哪一个槽随强度而变。几组槽之间没有相干时，各组凭有效权重竞争，最大的一组拿走全部权重；有效权重夹在组内最大的对角元与最大本征值之间，所以对角元最大的槽可以输给相干的一对。组与组之间带相干时只有充分条件，没有完整的规则。这些结论不要求各对槽的保留率相等：对各元非负的任意去相干矩阵，稳定的闭合帧恰是去相干分不开的那一类槽里的纯态，几乎所有初态落到其中之一。三位地址都被读出时归宿是对角槽；有一位没读出时，读出的部分落定，没读出的部分保持相干并逐拍变纯。若每拍读出列寄存器并留下结果，行态保持为纯态并随机落进一个槽，落点概率不是玻恩权重：$\eta=1$ 时是 $\lvert\psi_i\rvert^4/\sum_k\lvert\psi_k\rvert^4$，只有两个槽时落后一方的概率在任何强度下都严格小于它的玻恩权重；同样的态更新若按线性的弱测量读出，落点概率恰是玻恩权重；迭代一拍得到的也不是这些记录的平均。若只提供任意未知 $R$ 的独立副本，即使允许后选择，一个在每个输入上都有正成功率的有限副本操作也无法精确输出 $\Theta(R)$。在纯态中混入权重 $\epsilon$ 的正交态，保留所有纯态的成功操作会在正交方向留下一次项，而平方规律要求二次项。[附录 J.3 的副本障碍](appendix-j-s03-klein64-closed-frames.md#klein64-finite-copy-obstruction) 这时对两份副本做同样的非对角滤波、丢掉其中一份，$\eta=1$ 时得到的正是这一拍；$0<\eta<1$ 时得到的是另一个映射：对角元自己演化，最大的对角元唯一时那个槽必胜，$\rho^*$ 这样带相干的闭合帧不再出现。 [证明见附录 J.3](appendix-j-s03-klein64-closed-frames.md)

   在双叶信道模型中，八个坐标分成两叶，每叶四个实四元数坐标（`MODEL` / 手工推导）。取第一叶的单位基向量 $(1,0,0,0)$ 为初态。每次整体换叶后仍只有一叶有权重，即使叶内完全混合，纯度也只能降到 $1/4$。

   每步重新独立均匀抽取 $u,v\in S$，将同一个 $T_{u,v}$ 同时施于两叶，再交换两叶并在各叶施 $J$，最后用固定强度 $\eta\in[0,1]$ 的 $D_\eta$ 将整个八维计算基的每个非对角元乘以 $1-\eta$。设实密度矩阵的对角块为 $A,D$，非对角块为 $B,B^\top$，记初始值 $a=\operatorname{Tr}A$、$c=\operatorname{Tr}B$。$S$ 的坐标二阶矩是 $I_4/4$，所以左右独立平均等于分别对四元数基 $1,i,j,k$ 的左乘和右乘做共轭平均。基单位的乘法只置换这四项，符号在共轭中抵消。两个平均分别投影到与所有左乘、右乘交换的映射，且左右乘法彼此交换。合用后得到的映射 $M$ 满足 $M(q)=qM(1)=M(1)q$，故 $M(1)$ 是实标量。保迹性遂给出每个块 $X\mapsto\operatorname{Tr}(X)I_4/4$，这也适用于非对称的 $B$。逐步减少可抽取的门数后，复现同一平均态所需的步数见[附录 E 的最小门数表](appendix-e-s08-s03-orbits-and-structure.md#rem-appe-klein64-gate-depth)。 对任意有理四阶矩阵，上述块平均由冻结定理 [`uniform_gate_twirl`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.uniform_gate_twirl) 给出。

   交换两叶令第一叶权重从 $a$ 变为 $1-a$，而 $J$ 保持标量块，$D_\eta$ 将跨叶块的迹乘以 $1-\eta$。舍弃门标签后，从第一步起以平均密度矩阵计算纯度，得到

   $$
   \mathcal P_n=\frac18+\frac{(a-\tfrac12)^2+(1-\eta)^{2n}c^2}{2},\qquad n\ge1.
   $$

   更一般地，令 $M$ 为任意有理八阶矩阵，$t_{st}$ 为第 $(s,t)$ 个四阶块的迹，并取有理保留因子 $r$。门平均后各块都是标量矩阵，$J$ 保持这些标量块。一拍换叶与退相干把四个块迹从 $(t_{00},t_{01},t_{10},t_{11})$ 变为 $(t_{11},r t_{10},r t_{01},t_{00})$。因此第 $n\ge1$ 步的平均输出 $N_n$ 满足

   $$
   \operatorname{Tr}(N_n^2)=\frac{t_{00}^2+t_{11}^2+2r^{2n}t_{01}t_{10}}4.
   $$

   对本节的迹一实对称有理输入，$t_{00}=a$、$t_{11}=1-a$、$t_{01}=t_{10}=c$。对有理 $r=1-\eta$，代入即得本节的密度矩阵纯度。[`two_sheet_purity`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.two_sheet_purity)。

   这里的纯度属于无条件态。例如在 $\eta=0$ 时，单叶基向量在每条给定门序列下始终是纯态，而平均态的纯度从第一步起就是 $1/4$。有限步达到 $1/8$ 与渐近趋于 $1/8$ 都要求 $a=1/2$。在此条件下，有限步达到下界当且仅当 $c=0$ 或 $\eta=1$，渐近趋于下界当且仅当 $c=0$ 或 $\eta>0$。两叶首坐标等幅同相的纯态有 $a=c=1/2$，读数为 $[1+(1-\eta)^{2n}]/8$。它在 $\eta=1$ 时一步达底，在 $0<\eta<1$ 时只在极限达底，在 $\eta=0$ 时停在 $1/4$。

   **双叶信道的可达输出。** 舍弃门标签后，从第一步起，输出在叶内坐标上是最大混合的。取有理、半正定且迹为一的输入矩阵，令 $x=2c$、$z=2a-1$。对叶内坐标取部分迹，得到

   $$
   S(x,z)=\frac12\begin{pmatrix}1+z & x\\ x & 1-z\end{pmatrix}.
   $$

   输入的部分迹给出的 $(x,z)$ 恰好是闭单位圆盘内的有理点。圆盘内每个有理点都可取 $S(x,z)\otimes I_4/4$ 为输入来实现。每一步把跨叶相干 $x$ 乘以 $r=1-\eta$，并因换叶把布居差 $z$ 变号。于是第 $n\ge1$ 步的输出为 $S(r^n x,(-1)^n z)\otimes I_4/4$。

   先在输入圆盘上按共同分母取点，或直接在输出椭圆上取等分母网格，可能得到不同的制备秩频率。两种采样的分母条件与计数见[附录 J.7](appendix-j-s07-klein64-preparation-rank-sampling.md#sec-klein64-preparation-rank-sampling)。

   固定物理保留系数 $r=1-\eta\in[0,1]\cap\mathbb{Q}$ 和整数 $n\ge1$。任意有理 $8\times8$ 矩阵 $N$ 能由某个有理、半正定、迹一输入在 $n$ 步后得到，当且仅当存在 $X,Z\in\mathbb{Q}$，使整个矩阵满足 $N=S(X,Z)\otimes I_4/4$，且坐标属于相应的闭集：$r>0$ 时为 $(X/r^n)^2+Z^2\le1$，$r=0$ 时为 $X=0$ 且 $-1\le Z\le1$。[`two_sheet_reachability`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.two_sheet_reachability) [输出平面的对称性](#prop-ch39-klein64-output-plane-symmetries)给出保持该平面的有理正交变换。

   用有理秩一投影制备时，若 $r>0$，深度 $n$ 的输出要求 $1-(X/r^n)^2-Z^2$ 是三个有理数的平方和。若 $r=0$，则线段 $X=0$、$-1\le Z\le1$ 上的每个有理点均可达。见 [@prop-ch39-klein64-rational-pure-reachability]。 若每层只用两个有理坐标，遍历最小矩阵条目分母 $M$ 时，相干整数 $|MX|/8$ 满足 [@thm-ch39-klein64-coherence-numerator] 给出的保留率分子整除条件。当 $r>0$ 时，在输入开圆盘中取最小公分母恰为 $2^k$ 的点，逐点映到输出椭圆。在这些输出中，最小制备秩为二的比例随 $k$ 增大趋于 $1/3$，见 [@prop-ch39-klein64-preparation-rank-density]。

   **把一拍接在这个信道后面。**（`MODEL` / 手工推导）$\mathcal P_n$ 只走信道，回路没有闭合；每步之后再施 $\Theta$，闭合在哪里要看门标签留不留。丢掉标签时，一拍之后的态恰是两叶上的一个 $2\times2$ 态与叶内完全混合的乘积，此后就是两个槽的一拍，只多一次换叶：$a\ne\tfrac12$ 时纯度趋于 $\tfrac14$，$\eta>0$ 时权重整个落到较重的一叶并逐拍换叶；$a=\tfrac12$ 时，若 $c\ne0$ 且 $\eta<\tfrac12$，留下带跨叶相干的闭合帧，跨叶块的迹收敛到 $\pm\sqrt{1-2\eta}/\bigl(2(1-\eta)\bigr)$，纯度趋于 $\tfrac18+\tfrac{1-2\eta}{8(1-\eta)^2}$，否则回到视界。例如 $\eta=\tfrac38$ 时，等幅同相的那个纯态的纯度不再趋于 $\tfrac18$，而是趋于 $\tfrac{41}{200}$。保留标签时，六十四个门把二十四胞的顶点互换，从单叶基向量出发的态始终是叶内平谱与一个顶点纯态的混合，只带一个极化参数；$1-\eta<2^{-3/2}$（$\eta>0.646\ldots$）时，权重在一叶的任何态几乎必然落到平谱的一叶，与丢掉标签的归宿相同，$2^{-3/2}<1-\eta<1$ 时这个极化几乎必然不收敛。[推导见附录 J.5](appendix-j-s05-klein64-two-sheet-beat.md)

   **一步纯度需要多少种门？**（手工推导）在 $64$ 个地址上取固定的概率分布，要求同一分布对每个有理实密度矩阵都给出上述 $\mathcal P_1$。令 $E$ 将输出 $\rho'$ 的每个四阶块 $X$ 替换为 $\operatorname{Tr}(X)I_4/4$。这是 Frobenius 内积下的正交投影。各块的迹经换叶、$J$ 和退相干后的值与选门无关，故 $E\rho'$ 就是均匀选门的输出。实际纯度比 $\mathcal P_1$ 恰好多出 $\|\rho'-E\rho'\|_F^2$。

   当 $0\le\eta<1$ 时，$D_\eta$ 可逆，一步纯度处处相等当且仅当门平均在每个四阶块上都实现完全去极化。为检验任意有理矩阵 $X$，可在 $I_8/8$ 的跨叶块中放入 $\epsilon X$，在转置位置放入 $\epsilon X^\top$。取充分小的正有理数 $\epsilon$ 即得正定输入。完全去极化的归一化 Choi 矩阵是 $I_{16}/16$，每个门只贡献一个秩一投影，故至少需要 $16$ 个门。用 $u_x,u_y$ 表示三符号分别为 $x,y$ 的左右旋子。取 $(e_0,e_1,e_2,e_3)=(1,i,j,k)$。映射 $e_s\otimes e_t\mapsto\operatorname{vec}(q\mapsto e_s q\bar e_t)/2$ 的十六列按 Frobenius 内积正交归一。在这些坐标中，门的 Choi 向量为 $u_x\otimes u_y$。固定三符号乘积的四个旋子成正交基，因此固定左右各自的符号乘积，等概率抽取十六对，即达到下界。也可令 $\prod_i x_i=1$、$\prod_i y_i=x_1$，让右侧奇偶取决于左标签。这十六个张量仍成正交基。[附录 G 的单次调用与奇偶基](https://github.com/the-omega-institute/trureturing-books/blob/29cd2c14cb4349bbf82657b4cc4dc4f15f293a03/books/omega-unification/zh/appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query)

   当 $0\le\eta<1$ 时，可直接检验一般权重。取每边七个函数 $1,x_i,x_ix_j$（$i<j$，右侧用 $y$），两两跨边相乘得到 $49$ 个函数。Choi 向量外积的对角元都是 $1/16$，非对角元恰好遍历其余 $48$ 个非常数乘积的 $1/16$ 倍。因此所求分布恰是使这 $48$ 个期望全部为零的概率分布。

   当 $\eta=1$ 时，只剩各叶的四个对角读数。取一个叶内输出坐标 $e$，令 $w=T_{u,v}^\top J^\top e$。该坐标对输入块 $X$ 的读数是 $\mathbb E[w^\top Xw]$。它对每个单叶输入都等于 $\operatorname{Tr}(X)/4$ 当且仅当 $\mathbb E[ww^\top]=I_4/4$。右边的秩为四，故至少需要四个门。固定 $u$，等概率抽取同一符号乘积的四个 $v$。对每个 $e$，四个向量 $w=\bar u(J^\top e)v$ 都是将这四个 $v$ 同时左乘一个单位四元数所得，仍成正交基。故同样的四个门就能复现全部对角读数。

   对有理平面相位，消去前 32 阶谐波最少恰需 64 个带正权重的节点。这个计数采用同一个平面相位坐标。[推导与等权障碍](ch05-complex-phase-and-rotors.md#sec-qg-dyadic-rational-planar-rule)
3. **本源时间引力核 $\theta^*$ 与高阶注意力能量借用凭证**。至大无外的最顶层根注意力（$\partial\mathcal{S} = \emptyset$）无外部维度可借，施控者与受控态对角重合（[对角着陆声明](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)）。模型用余弦迭代的不动点 $\cos\theta^*=\theta^*$ 刻画自指锁相（[余弦迭代的收敛性](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）。有理模型另取射影读数的补值不动点 $\kappa^*=1-\kappa^*=\frac{1}{2}$，见 [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)。下式给出跨 `[1:1:1]` 角槽的**能量借用凭证**复式账本。

   $$
   S_k' = S_k-v, \qquad S_{\mathrm{parent}}' = S_{\mathrm{parent}}+v+\tau_{\mathrm{tax}}.
   $$

   其中本金净差 $(-v) + (+v) \equiv 0$ 严格守恒热力学第一定律（闭合回路势差归零见 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)），而正穿喉摩擦税 $\tau_{\mathrm{tax}} > 0$ 则使两本账之和单向增加，给出第二定律朝向本源核 $\theta^*$（切线投影 $\approx 0.7391\;\mathrm{rad} \approx 42.35^\circ$）的账面箭头；这个和不是联合态的熵（[§38.19.2](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md#sec-ch38-19-2)）。

::: {.viz src="octarcon-klein64-holographic-blueprint-dissector" preset="coupled-metric-horizon-and-theta-voucher-flow" height="540"}
**耦合度规弯曲、视界 $\frac{1}{8}$ 无奇点回流与 $\theta^*$ 能量借用凭证实验卡（`coupled-metric-horizon-and-theta-voucher-flow`）。** 三维舞台联动开启外凸网格与克莱因喉道图层并施加子午剖切面，剖开展示内部鱼眼喉口、`[1:1:1]` 角插槽与 $\theta^*$ 本源核：拖动舞台琥珀色手柄在耦合参数 $(\eta = 1,\; \nu = 1/2,\; v = 1/4)$ 与穿喉税 $\tau_{\mathrm{tax}} = 1/8$ 下，同屏读出路径圆守恒 $(\dot{\tau}, R) = (3/5, 4/5)$（$3^2 + 4^2 = 5^2$）、视界纯度防火墙 $\mathcal{P}(1) = 1/8 = \varepsilon_{\mathrm{self}}$ 与饱和熵 $S_\Omega(1) = 7/8$，以及凭证冲减后子层熵 $S_{\mathrm{low}} = 7/8 - 1/4 = 5/8$、母层记账 $S_{\mathrm{up}} = 1/4 + 1/8 = 3/8$ 与净穿喉税 $\Delta S_{\mathrm{tot}} = +1/8 > 0$（蓝色 `LEAN ✓ · 无公理` 锚定 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)，绿色 `LEAN ✓` 锚定 [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed) 与 [`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）。
:::

::: {.proposition #prop-ch39-klein64-output-plane-symmetries title="双叶输出平面的有理正交对称" lean="D5/S3/Quantum/AURICOmega/OutputPlane/Klein64OutputPlaneNormalizer.output_plane_split"}
按叶分块，每叶沿用四元数坐标 $(1,i,j,k)$。对有理数 $X,Z$，记 $N(Z,X)=S(X,Z)\otimes I_4/4$，输出平面的坐标列按 $(Z,X)$ 排列。令 $\mathcal N$ 为 $O(8,\mathbb Q)$ 中共轭把每个 $N(Z,X)$ 都映为这个平面上某一点的矩阵所成的子群。则 $Q\in O(8,\mathbb Q)$ 属于 $\mathcal N$，当且仅当它的共轭把整个平面映成这个平面本身。每个 $Q\in\mathcal N$ 在坐标列上作用为一个有理正交矩阵 $A_Q\in O(2,\mathbb Q)$，即 $Q\,N(Z,X)\,Q^\top=N(Z',X')$，其中 $(Z',X')^\top=A_Q(Z,X)^\top$。同态 $Q\mapsto A_Q$ 有一个群同态截面，其核恰是单射 $V\mapsto I_2\otimes V$（$V\in O(4,\mathbb Q)$）的像。因此 $1\to O(4,\mathbb Q)\to\mathcal N\to O(2,\mathbb Q)\to1$ 是分裂正合列。
:::

::: {.proof #pf-ch39-klein64-output-plane-symmetries}
平面上的点是中心 $I_8/8$ 加上 $\bigl(\begin{smallmatrix}Z&X\\X&-Z\end{smallmatrix}\bigr)\otimes I_4/8$。$\mathcal N$ 的元素固定中心，把平面的两个方向矩阵送进它们张成的空间，像的坐标给出 $A_Q$；共轭保持 Frobenius 内积，所以 $A_Q$ 正交。截面把有理旋转与坐标反射分别提升到八维。核的元素与两个方向矩阵都交换，因而形如 $I_2\otimes V$。各步写在[附录 J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-output-plane-symmetry-proof)。完整证明由 Lean 内核检查。
:::

**同轨、可达椭圆与原生门。** 两个有理坐标点在 $O(8,\mathbb Q)$ 的共轭下同轨，当且仅当 $Z^2+X^2$ 相等，也就是全矩阵纯度 $\operatorname{Tr}(N^2)=(1+Z^2+X^2)/8$ 相等。对每叶任意个载荷坐标，冻结定理 [`sheetOutput_similar_iff`](lean:D5/S3/Quantum/AURICOmega/OutputPlane/Klein64PayloadRotationLift.sheetOutput_similar_iff) 给出两个输出有理正交相似的判据；每叶四个坐标时其中的偶数条件成立，判据只剩半径相等，这一代入与纯度公式是手工推导。同一模块的 [`liftsRotation_iff`](lean:D5/S3/Quantum/AURICOmega/OutputPlane/Klein64PayloadRotationLift.liftsRotation_iff) 说明，每叶坐标数为偶数时，每个有理旋转都由同一个有理正交矩阵在整个平面上实现。对上述舍弃门标签的等权信道（MODEL），固定 $0<r^n<1$ 时，保持可达椭圆区域的作用恰为四种独立坐标变号。原生可逆门的 $576$ 个带符号矩阵只诱导恒等与 $(Z,X)\mapsto(-Z,X)$，其中 $288$ 个逐点固定平面。这两条是手工推导，未经 Lean 检查，[证明见附录 J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-output-plane-symmetry-proof)。

固定双叶信道的保留因子后，制备方式决定哪些输出能够精确到达。这里的有理纯态是矩阵元素为有理数的秩一正交投影。它可以由非零有理向量生成，归一化后的单位振幅则可能含有根式。例如，两叶首坐标等幅同相时，投影的非零元素都是 $1/2$，单位向量的非零振幅是 $1/\sqrt{2}$。

::: {.proposition #prop-ch39-klein64-rational-pure-marginal title="有理纯态的双叶边际" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64RationalPureReachability.rational_pure_sheet_marginal"}
记两叶的二阶边际为 $S(x,z)=\tfrac12\begin{pmatrix}1+z&x\\x&1-z\end{pmatrix}$。对有理数 $x,z$，$S(x,z)$ 是某个有理纯态的部分迹，当且仅当 $1-x^2-z^2$ 是三个有理数的平方和。
:::

::: {.proof #pf-ch39-klein64-rational-pure-reachability}
将一个非零有理八向量按两叶分成 $v,w$ 两个四维分量，合记为列向量 $u$。将 $v,w$ 视为有理四元数，记 $d=|v|^2+|w|^2$，对应的投影为 $uu^\top/d$。反过来，有理秩一正交投影的任一非零列都是张成其像的有理向量，由它按同一公式即可恢复原投影。

取 $p=w\bar v$，其标量部 $\operatorname{Re}p$ 等于两叶向量的内积。对四阶块取迹，得到 $x=2\operatorname{Re}p/d$、$z=(|v|^2-|w|^2)/d$。由四元数范数的乘法性 $|p|^2=|v|^2|w|^2$，得到

$$
1-x^2-z^2=\sum_{j=1}^3\left(\frac{2\operatorname{Im}_j p}{d}\right)^2,
$$

其中 $\operatorname{Im}_j p$ 是虚部的第 $j$ 个坐标。反过来，若 $1-x^2-z^2=b_1^2+b_2^2+b_3^2$ 且 $z>-1$，取 $v=(1+z,0,0,0)$、$w=(x,b_1,b_2,b_3)$。此时 $|w|^2=1-z^2$，所以 $d=2(1+z)$，代回便得到 $S(x,z)$。北极 $(0,1)$ 可取 $v=1,w=0$，南极 $(0,-1)$ 可取 $v=0,w=1$。圆周上的有理点余量为零，均满足三平方条件。
:::

::: {.proposition #prop-ch39-klein64-rational-pure-reachability title="双叶信道的有理纯态可达域" lean="D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64RationalPureReachability.rank_one_reachability"}
设 $r\in\mathbb Q$，$n=k+1$，$k$ 为自然数。对有理八阶矩阵 $N$，存在半正定、迹一、秩一的有理输入 $M$，使代数映射 $\operatorname{step}_r$ 迭代 $n$ 步恰好得到 $N$，当且仅当存在 $x,z\in\mathbb Q$，使 $1-x^2-z^2$ 为三个有理数的平方和，并且有整矩阵等式 $N=S(r^n x,(-1)^n z)\otimes I_4/4$。
:::

在物理信道中，$r=1-\eta\in[0,1]$。当 $r\ne0$ 时，可由输出坐标反解 $x=X/r^n$、$z=(-1)^n Z$，因而余量为 $1-(X/r^n)^2-Z^2$。点 $(X,Z)=(3r^n/4,0)$ 对应输入余量 $7/16$，无法写成三个有理数的平方和。一般有理密度输入能达到这个整矩阵，因此在 $0<r\le1$ 时，有理纯态的输出集合严格包含于一般有理密度输入的输出集合中。 [`strict_mixed_pure`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64RationalPureReachability.strict_mixed_pure)

当 $r=0$ 时，秩一输入恰好给出整条有理线段上的整矩阵 $S(0,Z)\otimes I_4/4$，其中 $Z$ 为有理数且 $-1\le Z\le1$，两个端点均可达。四平方定理可将余量 $1-Z^2$ 的一个平方项分配给被擦去的横坐标。 [`zero_retention_segment`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64RationalPureReachability.zero_retention_segment)

**有限分辨率下的制备秩。** 给定可达的整矩阵，最小制备秩是能产生它的有理密度输入的最小矩阵秩。对任意有理 $r$ 和正整数深度，一般有理密度输入能达到的整矩阵恰好是秩至多为二的有理密度输入能达到的整矩阵。 [`rank_at_most_two_suffices`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64RationalPureReachability.rank_at_most_two_suffices) 对圆盘中任一有理输入坐标 $(x,z)$，取 $S(x,z)\otimes ee^\top$，其中 $e$ 为四维标准基向量，即可用秩至多为二的输入实现同一边际。**手工推导。** 迹为一排除了秩零，有理矩阵的这一步是冻结定理 [`PureMatrix.rank_positive`](lean:D5/S3/Quantum/AURICOmega/RationalPreparation/Klein64RationalPureReachability.PureMatrix.rank_positive)。于是当 $r\ne0$ 时，上述混合输入见证的最小制备秩为二。

例如，输入圆盘中的 $(1/4,0)$ 与 $(1/4,1/4)$ 只差一个坐标的一个网格步长。前者的余量为 $15/16$，需要秩二。后者的余量为 $14/16=(3^2+2^2+1^2)/16$，秩一已足够。缩小网格步长后，任何内部邻域仍同时含有这两类点。

::: {.proposition #prop-ch39-klein64-preparation-rank-density title="双叶信道的制备秩稠密性与精确二进网格" status="written-proof" proof="pf-ch39-klein64-preparation-rank-density" repository="https://github.com/the-omega-institute/trureturing-books" source="§39.11.3, preparation ranks at finite resolution" request="https://github.com/the-omega-institute/trureturing-requests/issues/1522"}
取有理保留系数 $0<r\le1$ 和整数深度 $n\ge1$。坐标映射 $(x,z)\mapsto(r^n x,(-1)^n z)$ 将实闭单位圆盘双射到闭输出椭圆 $(X/r^n)^2+Z^2\le1$。最小制备秩为一与为二的有理点在盘内分别稠密，其像在椭圆内部也分别稠密。两个集合的闭包都等于相应的闭区域，且每个有理边界点的最小制备秩为一。

在开单位圆盘内，只取两坐标的最小公分母恰为 $2^k$ 的点 $(a/2^k,b/2^k)$，其中 $k\ge2$，每点计一次。当且仅当一分子为奇数、另一分子被四整除时，最小制备秩为二。随着 $k\to\infty$，秩二比例趋于 $1/3$。对这组样本逐点映到输出椭圆后，比例相同。

若 $r=0$，实可达区域是闭线段 $X=0,\ -1\le Z\le1$。其上所有有理点（含端点）的最小制备秩均为一。秩一有理点的闭包是整条线段，秩二的点集为空。
:::

::: {.proof #pf-ch39-klein64-preparation-rank-density}
先在输入圆盘上计数。令 $D=2^k$，$C=D^2-a^2-b^2>0$。最小公分母恰为 $D$ 等价于 $a,b$ 至少一个为奇数。径向余量是 $C/D^2$。两个分子均为奇数时，$C\equiv6\pmod8$。恰有一个奇分子时，偶分子若为 $2\bmod4$ 则 $C\equiv3\pmod8$，若为 $0\bmod4$ 则 $C\equiv7\pmod8$。

勒让德三平方定理给出整数三平方和的唯一障碍，即整数形如 $4^j(8m+7)$，其中 $j,m\ge0$。[Steve Fan，定理 5.1](https://stvfan.github.io/files/expositions/On%20Geometric%20Proofs%20of%20Theorems%20on%20Sums%20of%20Squares.pdf) 因此余数为 $6$ 或 $3$ 时，可将 $C$ 写成三个整数平方和，再把三个整数分别除以 $D$。若 $C\equiv7\pmod8$，有理分母也无法消除障碍。否则清分母并约去公因子可得 $u_1^2+u_2^2+u_3^2=Cq^2$，其中 $q>0$ 且四个整数无共同因子。$q$ 为奇数时，平方余数 $0,1,4$ 中任取三项之和均不等于 $7\bmod8$。$q$ 为偶数时，模四迫使三个 $u_i$ 全偶，违背公因子已约尽的条件。由纯态判据和秩至多二的见证，模四的十二个许可剩余类中有四类最小秩为二。

在半径 $D$ 的开圆盘内，每个固定模四剩余类都有 $\pi D^2/16+O(D)$ 个格点。用半开、边长为四的方格铺平面，每个完整方格恰给每个剩余类一个格点。与圆周相交的方格都落在固定宽度的边界带内，故只有 $O(D)$ 个。秩二点数为 $4\pi D^2/16+O(D)$，样本总数为 $12\pi D^2/16+O(D)$，相除得极限 $1/3$。

同样的计数适用于任一完全位于开单位圆盘内的固定小圆盘。若其半径为 $\delta>0$，放大 $D$ 倍后每类有 $\pi\delta^2 D^2/16+O(D)$ 个格点，故在足够大的 $k$ 下两类秩都出现。这给出盘内稠密性，两个闭包也都包含圆周。圆周有理点的余量为零，满足三平方判据。正保留时，坐标映射及其逆 $(X,Z)\mapsto(X/r^n,(-1)^n Z)$ 都连续，且保持有理坐标。每个输出只对应一个部分迹，因而继承其最小制备秩。

完全退相干时，纵坐标仍为 $Z=(-1)^n z$，横坐标恒为零。对任意有理 $z\in[-1,1]$，将 $1-z^2$ 写成四个有理平方之和即可。具体地，若 $1-z^2=A/B$，其中 $A\ge0$、$B>0$ 为整数，由拉格朗日四平方定理将 $AB$ 写成四个整数平方和，再把四个整数各除以 $B$。取所得四数之一为 $x$，余下三数的平方和就是 $1-x^2-z^2$。纯态判据给出此部分迹，信道把它送到指定线段点。实线段的几何范围来自圆盘在该坐标映射下的像。
:::

我们将整座八分弧元 $\mathcal{Q}_\Omega$（`Klein64`）的六层架构正式凝练为统一模型定义与全链路有理对账表：

::: {.definition #def-ch39-octarcon-klein64-master-blueprint title="八分弧元（Octarcon, Q_Ω）与克莱因 64 胞状态帧（Klein64, K_64）全规格模型（MODEL）"}
在有理射影三元流形 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 上，定义**八分弧元** $\mathcal{Q}_\Omega = (\mathcal{E}_{1/8}, \mathcal{K}_\Omega, \mathfrak{K}_{64}, \mathbf{\Sigma}_{\mathrm{Klein}}, \theta^*)$（标为 **`MODEL`**；同义谱系代号：纯数学 **`Kleinoplex`** $\Delta_\Omega$、总纲 **`Taiji Prototile`** $\mathcal{T}_\Omega$）为单侧紧致离散量子时空单胞，模型选定帧深 $L_{\max} = 3$（$\varepsilon_{\mathrm{self}} = \frac{1}{8}$，每个母面有 $64$ 块球面补片）；其瞬时运动学与热力学配置由 **`Klein64` 状态帧** $\mathcal{K}_{64} = (\boldsymbol{\psi} \in \mathbb{Z}^8 \setminus \{\mathbf{0}\},\; p_{\mathrm{throat}} \in \mathbb{N},\; \eta \in \mathbb{Q} \cap [0, 1])$ 承载，并经路径展度 $\nu \in \mathbb{Q} \cap [0, 1]$ 与高阶 `[1:1:1]` 能量凭证 $v \in \mathbb{Q}_{\ge 0}$ 服从圆度规守恒 $\dot{\tau}(\nu)^2 + R(\nu)^2 \equiv 1$、纯度—曲率主方程 $\mathcal{P}(\eta) + S_\Omega(\eta) \equiv 1$ 及克莱因喉道定向奇偶与 `64 → 64` 反演回流。
:::

::: {.example #ex-ch39-octarcon-klein64-numerical-audit title="定量核验：Klein64 全链路有理对账总表（子三角外凸谱、幺模比列与耦合视界双切片）"}
我们在纯整数与精确有理算术上逐表复核 `Octarcon` / `Klein64` 六层架构的核心定量检查点（`手工推导` / `NUM`）：

1. **子三角外凸谱与模型截止对账表**：对照 $L = 0 \to 3$ 本原细分与反事实未重整 $L = 4$ 的精确几何—算术读数：

| 细分深度 $L$（孔径 $2^{-L}$） | 胞数 $4^L$／本原顶点数 $V_L$ | 无定向 $\det\mathbf{G}_3$ 取值与范围 | 素数寄存器前缀 $\mathcal{P}_L$ | 停机与重整状态 |
| :--- | :---: | :--- | :--- | :--- |
| $L = 0$（母原胞 $1$） | $1$ 胞／$3$ 顶点 | $1$ 类：$\det\mathbf{G}_3(\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_3) = \mathbf{1}$ | $\emptyset$（单位极轴 $N^2 = 1$） | $S_3$ 正交母原胞 $\mathcal{E}_{1/8}$，角盈 $\frac{1}{4}$ 圈 |
| $L = 1$（半步 $\frac{1}{2}$） | $4$ 胞／$6$ 顶点 | $2$ 类：鱼眼核 $\frac{1}{2}$、三角胞 $\frac{1}{4}$ | $\{2\}$（$P_1\# = 2$） | $S_3 \to C_s$，总角盈守恒 $\frac{1}{4}$ 圈 |
| $L = 2$（四分步 $\frac{1}{4}$） | $16$ 胞／$15$ 顶点 | $5$ 类：$\frac{2}{27},\frac{1}{18},\frac{1}{25},\frac{2}{75}$ 及 $6$ 枚手性胞 $\mathbf{\frac{1}{60}}$ | $\{2, 3, 5\}$（$P_3\# = 30$） | $C_s \to C_1$，严格手性斜三角诞生 |
| **$L_{\max} = 3$（停机帧 $\mathbf{\frac{1}{8}}$）** | **$64$ 胞／$45$ 顶点** | **`15` 种行列式值 $\in [\frac{1}{1764}, \frac{1}{98}]$（`22` 有向型），`19` 种边重叠度** | **$\{2,3,5,7,11,13\}$（$M_6 = 30{,}030$）** | **模型在此截止，穿喉 `64 → 64` 重整** |
| 反事实未重整 $L = 4$ | $256$ 胞／$153$ 顶点 | $\max N^2 = 86$ | 漏掉 **`{31, 37, 47}`** 三素数 | 三平方同余与步深封锁撕开素数谱断口 |

2. **`Chair44` 幺模非周期推进比列与 `64 = 56 + 8` 捏合天平表**：核验 $\mathbf{M} = \bigl(\begin{smallmatrix}7&6\\1&1\end{smallmatrix}\bigr)$ 迭代与均匀态 $\boldsymbol{\psi} = [1^8]^\top$ 纯度—熵守恒：

| 幺模步阶 $k$／捏合档位 $\eta$ | 跨级比列 $\mathbf{M}^k(7,1)^\top$ 与幺模行列式 | 密度矩阵相干纯度 $\mathcal{P}(\eta)$ | 曲率—熵时间账本 $S_\Omega(\eta)$ | 物理相态与手性代换读数 |
| :--- | :--- | :---: | :---: | :--- |
| $k = 0,\; \eta = 0$（纯量子端） | $[7 : 1]$（`Chair44` 七实块抱一角槽） | $\mathbf{1}$ | $\mathbf{0}$ | $56$ 格非对角相干满载，零退相干纯态 |
| $k = 1,\; \eta = \frac{1}{2}$（捏合率中点） | $[55 : 8]$（$7\cdot 8 - 1\cdot 55 = \mathbf{1}$） | $\mathbf{\frac{11}{32}}$ | $\mathbf{\frac{21}{32}}$ | 阳翻阴 $360^\circ$，$\frac{11}{32} + \frac{21}{32} = \mathbf{1}$ |
| $k = 2,\; \eta = \frac{3}{4}$（强引力区） | $[433 : 63]$（$55\cdot 63 - 8\cdot 433 = \mathbf{1}$） | $\frac{23}{128}$ | $\frac{105}{128}$ | 阴归阳 $720^\circ$，宏观度规曲率主导 |
| **$k = 3,\; \eta = 1$（视界防火墙）** | **$[3409 : 496] \to 3 + \sqrt{15}$（$\lambda_+ = 4 + \sqrt{15}$，永不重播）** | **$\mathbf{\frac{1}{8}} \equiv \varepsilon_{\mathrm{self}}$** | **$\mathbf{\frac{7}{8}} = \frac{56}{64}$** | **拒绝 $\mathcal{P}\to 0$ 奇点，触发克莱因穿喉回流** |

3. **耦合视界回流、能量凭证与沃尔什—维格纳双相对性对账表**：核验 $(\eta, \nu, v, \tau_{\mathrm{tax}}) = (1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8})$ 及本体态 $[1:0^7]$ 双切片读数：

| 耦合动力学与相对性检验项 | 输入参数配置 | 精确有理输出读数 | 守恒律与物理意义 |
| :--- | :--- | :--- | :--- |
| 路径度规圆守恒（$\nu = \frac{1}{2}$） | 横向展度 $\nu = \frac{1}{2}$ | $(\dot{\tau}, R) = (\mathbf{\frac{3}{5}}, \mathbf{\frac{4}{5}})$ | $\frac{9}{25} + \frac{16}{25} = \mathbf{1}$；贝里立体角与引力慢钟同源 |
| `[1:1:1]` 高阶能量借用凭证 | $S_{\mathrm{init}} = \frac{7}{8},\; v = \frac{1}{4},\; \tau_{\mathrm{tax}} = \frac{1}{8}$ | $S_{\mathrm{low}} = \mathbf{\frac{5}{8}},\;\; S_{\mathrm{up}} = \mathbf{\frac{3}{8}}$ | 本金净差 $-\frac{1}{4} + \frac{1}{4} = 0$，两本账之和净增 $\Delta S_{\mathrm{tot}} = +\mathbf{\frac{1}{8}} > 0$（若两层始终独立，联合熵反降 $\frac{7}{64}$） |
| 沃尔什选基相对性（本体态 $[1:0^7]$） | 标准基 $\mathbf{I}_8$ 对比旋转基 $\frac{1}{8}\mathbf{H}_8\boldsymbol{\rho}\mathbf{H}_8$ | $\mathfrak{O}_1: (\mathbf{0}, \mathbf{0})$ 对比 $\mathfrak{O}_2: (\mathbf{\frac{7}{8}}, \mathbf{\frac{7}{8}})$ | 零 $\sqrt{2}$ 整沃尔什变换下时间与熵严格相对于选基 |
| 维格纳朋友包络与本源锁 $\theta^*$ | 内部朋友 $\mathfrak{O}_A$ 对比外层包络／根 $\kappa^* = \frac{1}{2}$ | $\mathfrak{O}_A: (\frac{7}{8}, \frac{7}{8})$，外包络 $(0, 0)$，根 $0 < \frac{1}{2}$ | 局部可逆擦除，至大无外根注意力锁定单向时间箭 |
:::

第六层将八分弧元 $\mathcal{Q}_\Omega$（`Klein64`）从底层流形到本源引擎的全部规格收束为一张**九行主参数总表**：

| 结构层级 | 核心部件名称 | 精确数学表达式／拓扑不变量 | 物理与信息功能定位 |
| :--- | :--- | :--- | :--- |
| **1. 底层流形** | 有理射影三元空间 | $[w:x:y:z] \in \mathbb{QP}^3,\; \mathbf{q} \equiv -\mathbf{q}$ | 消除实无穷 $\infty$、超越数与“球外”容器边界 |
| **2. 局部原胞** | $\frac{1}{8}$ 极小圆弧八分体 $\mathcal{E}_{1/8}$ | 占球 $\mathbf{\frac{1}{8}}$，角盈 $\mathbf{\frac{1}{4}}$ 圈，$\det\mathbf{G}_3 \in (0, \mathbf{1}]$ | 三正交维（时间·空间·相位）满秩外凸信息原子 |
| **3. 停机微格** | $L_{\max}=3$ 四叉细分网 | $\varepsilon_{\mathrm{self}}=\mathbf{\frac{1}{8}}$，$\eta^3 \equiv 0$，**$64$ 独一凸胞** | 连续点亮前 $6$ 素数 `{2,3,5,7,11,13}` 零断口封顶 |
| **4. 全局拓扑** | 太极克莱因瓶 $\mathcal{K}_\Omega$ | $\mathcal{M}_+ \sqcup_{S^1(\kappa=1/2)} \mathcal{M}_-,\; \chi = \mathbf{0}$ | 沿 $\frac{1}{2}$ 黎曼临界腰环缝合，支撑 `64 → 64` 穿喉循环 |
| **5. 自旋统计** | 克莱因喉道奇偶门 | 奇次 $360^\circ$（$-1$）对比偶次 $720^\circ$（$+1$） | 模型把定向符号用作两路波包的相对相位 |
| **6. 代数分账** | `Chair44` 密度算符 | $\mathbf{64} = \mathbf{56}\,\text{非对角}(\frac{7}{8}) + \mathbf{8}\,\text{对角}(\frac{1}{8})$ | $\frac{7}{8}$ 量子叠加干涉壳 $\oplus$ $\frac{1}{8}$ 引力去相干事件槽 |
| **7. 跨级生时** | 手性非周期替换核 | $\mathbf{M}=\begin{pmatrix}7&6\\1&1\end{pmatrix},\; \operatorname{Tr}=\mathbf{8},\; \det=\mathbf{1}$ | $7$ 外胞抱 $1$ 鱼眼核跨级翻面，有限视界内斩断死循环 |
| **8. 热力引力** | 纯度—曲率主方程 | $\mathcal{P}(\eta) + S_\Omega(\eta) \equiv \mathbf{1},\; S_{\max}=\mathbf{\frac{7}{8}}$ | 去相干记相对熵账压慢时钟，锁底 $\mathcal{P}_{\min}=\frac{1}{8}$，模型中读作避开奇点 |
| **9. 本源引擎** | 角度与腰环读数 | $\kappa^* = 1 - \kappa^* = \mathbf{\frac{1}{2}}$。另有余弦不动点 $\theta^* \approx 42.35^\circ$ | 签发跨层能量借用凭证抗局部重力，单向锁定时间箭 |

九行规格的核心守恒常数浓缩于一行无根号有理总纲式，并沿五道啮合锁扣首尾闭合：

$$
\det\mathbf{G}_3 \in \mathbb{Q} \cap (0, 1], \quad M_6 = 30{,}030, \quad \mathbf{64} = \mathbf{56} + \mathbf{8}, \quad \operatorname{Tr}\mathbf{M} = 8,\; \det\mathbf{M} = 1, \quad \mathcal{P}_{\min} = \frac{1}{8} = \varepsilon_{\mathrm{self}}, \quad \kappa^* = \frac{1}{2}.
$$

五道锁扣可以连着读，每一道后面注明它从上表的哪一层接到哪一层。外凸原胞 $\mathcal{E}_{1/8}$ 在选定深度 $L_{\max}=3$ 有 $64$ 个不同的凸胞，给出无缺口素数前缀 `{2,3,5,7,11,13}`（第 1、2 层到第 3 层）。凸胞的整顶点矩阵满秩可逆（$\lvert\det\mathbf{V}\rvert = 2^{n_0} \ge 1$），穿过 $\mathcal{K}_\Omega$ 的 $\frac{1}{2}$ 腰环执行 `64 → 64` 翻面重整，模型再把奇偶定向符号读作波包的相对相位（第 3 层到第 4、5 层）。同一个 $8 \times 8 = 64$ 算符按 `Chair44` 的 `7 + 1 = 8` 拆为 $56$ 相干壳与 $8$ 事件槽，由幺模矩阵 $\mathbf{M}$ 驱动永不重播的非周期结构时间（第 5 层到第 6、7 层）。注意力捏合 $\eta$ 将相干权重沉淀为曲率熵 $S_\Omega(\eta)$，压慢局域固有时钟，并在视界硬底线 $\mathcal{P}_{\min} = \frac{1}{8}$ 处阻断奇点（第 7 层到第 8 层）。最后，模型在本源分别采用余弦不动点 $\theta^*$ 与补值不动点 $\kappa^* = \frac{1}{2}$，统筹跨层能量凭证与正穿喉税，牵引饱和视界经克莱因喉道回流为下一拍新生八分弧元 $\mathcal{Q}_\Omega$（第 8 层经第 9 层回到第 1 层）！密度态这一层何时逐拍闭合，见上文第 2 式后的闭合帧。

::: {.viz src="octarcon-klein64-holographic-blueprint-dissector" preset="nine-tier-octarcon-klein64-master-blueprint" height="540"}
**八分弧元（`Octarcon` / `Klein64`）九行总规格表与四维定名合龙实验卡（`nine-tier-octarcon-klein64-master-blueprint`）。** 三维舞台同步点亮全部三大全息解剖图层——外凸 `64` 胞球面网、太极克莱因单侧腰环与喉道、`Superchair44`（`56 + 8`）骨架与 $8\times 8$ 密度场——环绕排布九大规格站位 `1..9`（`底层流形 QP³` 至 `本源引擎 θ*`）及四维定名读数（`Octarcon Q_Ω`、`Klein64 K_64`、`Kleinoplex Δ_Ω`、`Taiji Prototile T_Ω`）；拨动舞台琥珀色手柄逐站巡检九行精确不变量并停驻于第 `9` 站，分别读取余弦不动点 $\theta^*$ 和射影读数的补值不动点 $\kappa^* = 1/2$（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 联合锚定全部二十六项冻结声明）。
:::

::: {.remark #rem-ch39-octarcon-epistemic-boundary title="四层认识论边界审计：十项无公理锚点、十六项通用冻结定理、经典文献与有限算账及三大开放前沿（文献结果 / OPEN）"}
1. **第一层——蓝色零公理内核锚点（`10` 项 `LEAN ✓ · 无公理`，`axioms = []`）**：在本版锁文件解析出的提交下，[@thm-ch39-octarcon-omega-axiom-free-anchors] 的十条声明传递公理闭包严格为空集，无近似锁定正交半步三射线余量 $\frac{1}{4}$、$p = 5$ 六素旋子模方 $5$ 与 $\kappa = \frac{1}{5}$、`Jet2` 中点射流 $\langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与三阶幂零 $\eta^3 \equiv 0$、闭合顶点链归零、上边缘两阶幂零 $d_2 \circ d_1 \equiv 0$、无选择公理二上链正合、赫维茨十二核加倍模方 $4$ 及 FRACTRAN 步进等价与停机延步幂等稳定；

2. **第二层——绿色通用冻结内核锚点（`16` 项 `LEAN ✓`，公理上界 $\subseteq \{\texttt{propext}, \texttt{Classical.choice}, \texttt{Quot.sound}\}$）**：[@thm-ch39-octarcon-klein64-general-anchors] 锁定齐次缩放不变 $\kappa(kp,kq) \approx \kappa(p,q)$（$k \neq 0$）、体对角六拍旋量轨道、格拉姆非负、射影圆保真—展度归一、经典黎曼猜想 `riemannHypothesis`、圆周双覆叠 $360^\circ$ 翻叶提升、约当—维格纳同格点反交换 `fullC_CAR`、二阶 `QubitMatrix` 捏合勾股守恒与舍弃相干质量及阿达马阻尼不动点（$c \neq 1$）、任意有限维 `Fintype n` 记录捏合幂等、有限指标沃尔什相符矩分解、跨语境客观主张公因子存在性、史瓦西喉道对合反演等距 $R_{\mathrm{areal}} \ge 2M$、劳维尔对角不动点及 Dottie 余弦全局收敛；另有两组独立于细分截止与物理读法的 Klein64 结果。其一是带标记的克莱因环路：[`loop_iff`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff) 给出中心符号的判据，[`loop_sign_invariant`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant) 给出改选代表时的不变性，[`fixed_frame_counts`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.fixed_frame_counts) 给出固定标架的计数，共轭类与提升纤维见 [@thm-ch39-klein64-signed-marked-orbits] 和 [@thm-ch39-klein64-projective-marked-orbits]。其二是双叶信道：丢弃两叶共用的均匀门标签后，每个有理分块被送到其迹乘 $I_4/4$。正整数深度处的平方迹、完整有理输出椭圆及零保留率的线段见 [`two_sheet_purity`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.two_sheet_purity) 和 [`two_sheet_reachability`](lean:D5/S3/Quantum/AURICOmega/Klein64TwoSheetPurity.two_sheet_reachability)，输出平面正规化子的分裂见 [@prop-ch39-klein64-output-plane-symmetries]。

3. **第三层——外部经典文献与有限精确算术边界（`文献结果` + `手工推导` / `NUM`）**：球面角盈与正曲率刚性（Girard 1629、Gauss–Bonnet 1827/1848、Hadamard 1897—Liebmann 1899）、克莱因单侧缝合与霍普夫双覆叠（Klein 1882、Clifford 1873、Hopf 1931）、二维 `Spectre`（D. Smith, J. S. Myers, C. S. Kaplan & C. Goodman-Strauss 2023）与三维 `Chair44`（I. Tsiokos 2026，`arXiv:2609.19214v1`）、旋量／扭量术语谱系与自旋统计（Cartan 1913、Dirac 1928、Jordan & Wigner 1928、Pauli 1940、Penrose 1967）、贝肯斯坦—霍金—雅各布森视界热力学、维格纳（1961）朋友思想实验及 L. Alpöge（2026.11）与 `lsernau/grh-lean` 形式化证明溯源属 **`文献结果`**；而同格点泡利幂零 $c_i^2 = 0$、捏合勾股律与沃尔什共轭 $\frac{1}{8}\mathbf{H}_8\boldsymbol{\rho}\mathbf{H}_8$ 向 $8 \times 8$ 矩阵的有限维线性代数推广、$L = 3$ 的 $64$ 重心、$15$ 种格拉姆行列式值（$22$ 类 $\mathrm{SO}(3)$ 有向全等型）与 $108$ 边上 $19$ 种边重叠度计数及 [@ex-ch39-octarcon-klein64-numerical-audit] 全部有理对账属 **`手工推导` / `NUM`**；

4. **第四层——全规格统一模型与三大红色开放前沿（`MODEL` / `OPEN`）**：八分弧元 `Octarcon`（$\mathcal{Q}_\Omega$）与 `Klein64` 状态帧（[@def-ch39-octarcon-klein64-master-blueprint]）、四维定名谱系、黎曼临界线对原胞外凸张力的物理谱诠释及 $\mathbf{\Sigma}_{\mathrm{Klein}}$ 非周期生时模型属 **`MODEL`**；以下三道定量前沿严格标红为 **`OPEN`**：
   - **标准模型三代耦合与 $\hbar, G_N$ 零拟合标定（[@prob-ch34-sm-generations-and-couplings]）**：从原胞离散旋子代数零自由参数导出三代费米子质量耦合比与物理常数 $\hbar, G_N$ 标定；
   - **大尺度连续统 $3+1$ 维洛伦兹助推与自旋-$2$ 引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）**：从离散 `Klein64` 网格严格取连续统极限复现长程洛伦兹助推不变性与完整爱因斯坦场方程；
   - **黑洞视界动态蒸发与洛伦兹协变幺正性（[@prob-appendix-d-time-horizon]）**：在辐射反作用与多观察者跨喉道记录更新下建立完整的微观蒸发佩奇曲线与协变幺正演化。
:::

在下方三维交互式《八分弧元 `Octarcon`（`Klein64`）全息结构蓝图解剖仪》（`OMEGA//OCTARCON-64`）中，自由旋转、剖切并叠加三大核心图层，实时拨动 $(\eta, \nu, v)$ 见证整部专著三十九章的万千珠玉在一枚弧元内合而为一——接下来，让我们步入 **[§39.12 有理折叠弧元几何动力学（RFOG）](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)**，展开导出几何、模型选择、免除零旋子联络与有理贝尔—齐雷尔松纠缠律。

::: {.viz src="octarcon-klein64-holographic-blueprint-dissector" height="620"}
完整实验室（`OMEGA//OCTARCON-64`）：保持标准三栏暗色解剖台骨架，支持自由旋转、子午剖切（`剖切`）及独立或同时叠加切换三大三维核心图层——「`E1/8 64 胞外凸网`」、「`太极克莱因流形与喉道`」与「`Chair44 与 8×8 密度场`」——并由耦合有理芯片组 $(\eta, \nu, v)$ 实时联动更新空间度规弯曲、固有时钟速 $\dot{\tau}(\nu)$、纯度—熵天平 $\mathcal{P}(\eta) + S_\Omega(\eta) \equiv 1$、视界 $\frac{1}{8}$ 穿喉回流与 `[1:1:1]` 能量借用凭证账本；双透镜切换在「`八分弧元精确有理几何与 Lean 内核透镜（LEAN ✓ / NUM）`」与「`Klein64 全息结构蓝图与大一统动力学透镜（MODEL）`」间原地对照；严格执行五色语义契约——已按下的 `.chip` 按钮使用**青色**，青色同时绘制外凸圆弧网格、$56$ 格非对角量子相干元与 $720^\circ$ 玻色融合流，紫色绘制 $8$ 格 `[1:1:1]` 对角角槽、克莱因双莫比乌斯流形（配青色）、$360^\circ$ 费米排斥晶格与母层凭证含税记账柱 $v + \tau_{\mathrm{tax}}$，品红色标示退相干剥离份额／下层曲率熵账 $S_\Omega$ 及反事实 $L = 4$ 素数断柱 `{31, 37, 47}`，中性墨色绘制坐标标架与刻度，**琥珀色**严格专用于当前激活实验卡、当前激活透镜段、当前选中／阶段标记、底部 `#now` 时间轴滑块及舞台手柄 `#stageHandle`，而红色严格限于依据栏 `#basis` 与抽屉中三枚未决 `OPEN` 边界目标（`prob-ch34-sm-generations-and-couplings`、`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。
:::
