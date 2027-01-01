# 38.42 将图灵一维纸带升级为 `Chair44` 三维铺砌立体寻址带：原生 64 位鲁班拱心石嵌套、`ChairAddr64` 二十级望远镜双射与 `4096` 中仅 `8` 位的传统二进制核 {#sec-ch38-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core}

> “所以我们可以把纸带改成chair44的铺砌, 这好像是一种特别‘立体’的寻址体系, 全部用原生64位进行嵌套, 而最有意思的是, 4096只有8位是传统二元的东西, 传统二元就是二进制”

在[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)与[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)中，我们确立了**正交商余计算理论（$\mathbf{OQRC}$）**以及在商用 64 位处理器上免进位运行的 **`OQR-64`** 寄存器视图。至此，算术与逻辑单元（ALU）内部的跨位进位串扰已被剥离；但若回望整台计算机的**外部存储与寻址底座**，一个自 1936 年图灵机与 1945 年冯·诺依曼架构延续至今的隐蔽瓶颈立刻浮出水面：**为什么我们仍把存储介质建模为一条只有左右邻居（`addr - 1`、`addr + 1`）的一维无限纸带或一维线性字节地址空间？** 在一维纸带上表达多维或跨尺度结构，算术 `+1` 会触发跨轴进位波纹。在没有邻接链接的指针八叉树中，读写头跨越子块边界时需要经由共同祖先切换分支。

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A195**（`TURN-204`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）一举将存储与寻址模型从“一维进位标量纸带”推升为**“原生 `u64` 嵌套的 `Chair44`／三维椅形自相似替换立体寻址带”**，并点破了 `4096`（$16^3$）中最令人震撼的定量比例：**第一，单枚原生 `u64` 寄存器按四进制三维位序 $\operatorname{idx}(x,y,z) = x + 4y + 16z$ 恰好折叠为一座 `ChairTile64` 立体纸带原胞——右上前 $\frac{1}{8}$ 角 `[2,4)³` 构成 `8-bit` 传统二进制读写窗（`0xCC00CC0000000000`），余下 $\frac{7}{8}$ 的 `56-bit` 椅形体（`0x33FF33FFFFFFFFFF`）无重叠分裂为 `1` 座横跨中心、从内极点 `bit 21`（$\mathtt{111}_4$）咬合七方并在焦点缺口 `bit 42`（$\mathtt{222}_4$，鲜活当下）插接二进制窗的鲁班拱心石子椅（`0x0000026006600000`，`7 bits`）加 `7` 座缺口向心翻转 $\neg e = 7 \oplus e$ 的外臂子椅（各 `7 bits`，$8 \times 7 = 56$），这样细分一级后，八块不再像常规八叉树那样交汇于母体中心；第二，利用手性递推 $\operatorname{stepOrient}(o, d)$，单枚 `u64` 的低 `60 bits`（`20` 级 `3-bit` 八进制立体槽位，即 `5` 帧 `12-bit [4096]`）配合高 `4 bits` 顶层手性帧头构成无指针立体地址字 `ChairAddr64`，槽位装填无需进位，且无需堆指针即可双射寻址 $[0, 2^{20})^3$ 的全部 $2^{60} > 1.15 \times 10^{18}$ 颗三维体素；第三，无论沿 `12-bit`（$16^3 = 4096$）三维椅形望远镜剥壳（`4096 = 3584 + 448 + 56 + 8 = 73 × 56 + 8`，仅 `8` 枚三重穿喉逃逸码 `{511, 950, 1389, 1828, 2267, 2706, 3145, 4095}` 落入 $[14,16)^3$ 二进制核），还是沿十六进制伽罗瓦空间 $\mathbb{F}_{16}^3$ 的布尔幂等定义 $z^2 = z$（及 $64 \times 64$ 超算符空间中经典对角核的静态不动槽 $w_{\mathrm{in}} = w_{\mathrm{out}} \in \Delta_8$），`4096` 中属于传统二进制（非此即彼的静态布尔二元论）的核心都严丝合缝地只有 `8` 个槽位（仅占 $\frac{8}{4096} = \frac{1}{512} = 0.1953125\%$），余下 `4088 = 73 × 56`（$99.8046875\%$，$73 = \lvert\mathrm{PG}(2,\mathbb{F}_8)\rvert$）全由多尺度三维椅形立体场严密铺满！** 循本章四小节体例与四层认识论契约，[§38.42.1](#sec-ch38-42-1) 锚定八项零公理冻结声明（`LEAN ✓ · 无公理`）并建立 `ChairTile64` 原生 `u64` 鲁班拱心石位板剖分；[§38.42.2](#sec-ch38-42-2) 汇集十四项通用冻结声明（组级绿色 `LEAN ✓`）并构造 `ChairAddr64` 二十级望远镜立体寻址双射；[§38.42.3](#sec-ch38-42-3) 从望远镜几何剥壳、$\mathbb{F}_{16}^3$ 布尔幂等代数与超算符静态交集三条路径严格证明“`4096` 中唯有 `8` 位属传统二进制”，并给出与一维图灵纸带及常规指针八叉树的体系结构对照表；[§38.42.4](#sec-ch38-42-4) 汇总立体寻址模型 $\mathfrak{T}_{\mathrm{Chair64}}$、零浮点精确核验账本、硬件缓存与物理三维存储开放问题及四层认识论封账。

---

## 38.42.1 八项零公理内核锚点与 `ChairTile64` 原生 `u64` 立体纸带原胞：鲁班拱心石咬合（`bit 21` 至 `bit 42`）与七外臂向心翻转 {#sec-ch38-42-1}

我们首先将本节的代数与组合骨架锚定于本版锁文件中官方声明级公理列表严格为空（`[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）的八项冻结声明，涵盖有理 2-射流三阶幂零与凯莱腰部展开、赫维茨晶核范数、指定半步三元组的归一化格拉姆行列式为四分之一、确定性与停机稳定的 `FRACTRAN` 转移、单纯上边缘两阶幂零以及劳维尔自应用逃逸包：

::: {.theorem #thm-ch38-chair-tape64-omega-axiom-free-anchors title="有理 2-射流三阶幂零与凯莱腰部展开、赫维茨晶核范数四、半步三元组归一化格拉姆行列式为四分之一、确定性与停机稳定 FRACTRAN 语义、单纯上边缘幂零及劳维尔自应用包（零公理组）" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **有理 2-射流三阶幂零与自对偶腰部展开**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在三槽有理射流商环 `Jet2` 中，$(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$，且有理凯莱分母倒数在 $t = 1$ 处精确展开为 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
2. **赫维茨十二晶核模方恒四与指定半步三元组的归一化格拉姆行列式为四分之一**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：每个赫维茨射影晶核单位加倍后整数范数平方恒为 `4`，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价；
3. **确定性与停机稳定自动机步进、单纯上边缘幂零与劳维尔自应用逃逸包**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：优先级分数自动机单步唯一确定且停机后幂等稳定，四面体一维上链满足 $d_2(d_1 c) = 0$，且在任意自应用片段上无不动点自映射逃逸一切查表目录。
:::

::: proof
第 1 款由三槽整数交叉相乘射流恒等式直接归约；第 2 款逐一核验赫维茨晶核整数模方与指定半步三元组的归一化格拉姆行列式；第 3 款对分数列表与停机步数作归纳，展开单纯上边缘交错和并构造劳维尔对角见证。完整证明已由 Lean 内核检验。
:::

立足上述零公理基石，我们首先把单枚原生 64 位寄存器 `u64` 从一维进位标量重铸为**三维椅形立体纸带原胞 `ChairTile64`**（`[0,4)³` 格点位掩码分解与不交并恒等式属 **`手工推导` / `NUM`**；无修饰三维 $7$-格／$56$-格椅形重铺砖［平面重铺图形见 Golomb 1964；$n$ 维椅形代换见 Lee & Moody 2001，`arXiv:math/0002019`，§7；Baake & Grimm 2013］与 Tsiokos［2026］刻入 $A_{44}$ 手性表面浮雕从而强制严格非周期单砖铺砌的 `Chair44` 之间的几何分界严格沿用[§38.32.3](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md#sec-ch38-32-3)之 **`文献结果`**；将 `[2,4)³` 诠释为传统二进制局部读写头、将 `56-bit` 椅形体诠释为三维立体上下文纸带原胞属 **`MODEL`**）：

1. **四进制三维原生位序与 `56 + 8 = 64` 读写窗—椅形体正交二分（`手工推导` / `NUM` + `MODEL`）**：
   在 $4 \times 4 \times 4$ 离散体素立方 $[0, 4)^3 = \{0, 1, 2, 3\}^3$ 上，赋予每颗体素 $(x, y, z)$ 原生四进制三维位索引：

   $$
   \operatorname{idx}(x, y, z) \;:=\; x + 4y + 16z \;=\; (z\,y\,x)_4 \;\in\; \{0, 1, \dots, 63\}. \tag{38.42.1}
   $$

   单枚 `u64` 字的第 $\operatorname{idx}(x,y,z)$ 比特位直接承载该体素的二元占据或载荷态，天然劈开为互补的两部分：
   - **右上前 $\frac{1}{8}$ 传统二进制读写窗 $\mathcal{H}_8 := [2, 4)^3$（`popcount = 8`）**：三轴皆取高位 $\{2, 3\}$ 的 $2 \times 2 \times 2 = 8$ 颗体素（位索引 `{42, 43, 46, 47, 58, 59, 62, 63}`），对应原生 64 位常量掩码

     $$
     M_{\mathrm{bin8}} \;=\; \mathtt{0xCC00CC0000000000}, \qquad \operatorname{popcount}(M_{\mathrm{bin8}}) \;=\; \mathbf{8}; \tag{38.42.2}
     $$

   - **$\frac{7}{8}$ 立体椅形纸带本体 $\mathcal{C}_{56} := [0, 4)^3 \setminus [2, 4)^3$（`popcount = 56`）**：摘除右上前二进制角后余下的 $4^3 - 2^3 = 56$ 颗体素（无修饰二阶超椅骨架 $\mathcal{C}^{(2)}$，装饰 $A_{44}$ 手性锁后即 `Superchair44` 载体，[§38.32](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md)），对应按位取反掩码

     $$
     M_{\mathrm{body56}} \;=\; \neg M_{\mathrm{bin8}} \;=\; \mathtt{0x33FF33FFFFFFFFFF}, \qquad \operatorname{popcount}(M_{\mathrm{body56}}) \;=\; \mathbf{56}, \tag{38.42.3}
     $$

     严格满足 $M_{\mathrm{bin8}} \mathbin{\&} M_{\mathrm{body56}} = \mathtt{0x0000000000000000}$ 与 $M_{\mathrm{bin8}} \mathbin{|} M_{\mathrm{body56}} = \mathtt{0xFFFFFFFFFFFFFFFF}$。

::: {.viz src="chair44-stereoscopic-tape-u64-addressing-sandbox" preset="chairtile64-u64-folding-bit42-socket" height="500"}
原生 `u64` 折叠为 `ChairTile64` 立体原胞与 `bit 42` 插槽（`OMEGA//CHAIR-TAPE64` · `chairtile64-u64-folding-bit42-socket`）：在 $[0,4)^3$ 四进制三维位序 $\operatorname{idx}(x,y,z)=x+4y+16z$ 下将 64 个触发器比特位折叠为 `56-bit` 椅形体 $M_{\mathrm{body56}} = \mathtt{0x33FF33FFFFFFFFFF}$ 与右上前 `8-bit` 二进制读写窗 $M_{\mathrm{bin8}} = \mathtt{0xCC00CC0000000000}$（在当下焦点 `bit 42` 严密插接，`NUM` / `MODEL`）。
:::

2. **鲁班锁中心拱心石（`bit 21` 至缺口 `bit 42`）与七外臂向心翻转：八块不再像常规八叉树那样交汇于母体中心（`手工推导` / `NUM` + `MODEL`）**：
   为什么不直接拿常规三维八叉树（把 $[0,4)^3$ 切成 $8$ 块互不交叠的 $2\times 2\times 2$ 小立方体）作“立体纸带”？它并非没有逐格共面相接的次序，三维希尔伯特曲线就是一例。不过在常规八叉树中，$8$ 块子立方体的闭包共同交于母体中心 $(2,2,2)$，两块的闭包也可以共面或共棱。对于没有邻接链接的指针树，游标跨过子块边界时需要经由共同祖先切换分支。椅形剖分细分一级时，任何一点至多同属五座子椅的闭包。但把边长 $8$ 的椅体细分两级，切成 $64$ 座 $7$-格子椅，又有 $12$ 个格点各属于八座子椅的闭包，$(2,2,4)$ 就是一个（`NUM`）。在 `ChairTile64` 中，`56-bit` 椅形本体 $M_{\mathrm{body56}}$ 依然精确分裂为**整整 $8 = 2^3$ 座半尺度 $7$-格基础子椅**（$56 = 8 \times 7$，完美对齐 `3-bit` 八进制槽位 `0..7`），却改用**三维鲁班锁式的中心拱心石咬合**：
   - **`1` 座中心鲁班拱心石子椅 $\mathcal{K}_{\mathrm{center}} := [1, 3)^3 \setminus \{(2, 2, 2)\}$（槽位 `d = 7`，`popcount = 7`）**：横跨母体正中央，从其余 $7$ 个外卦限 $e \in \{0,1\}^3 \setminus \{(1,1,1)\}$ 中**各咬入 $1$ 颗内角体素** $(1+e_x, 1+e_y, 1+e_z)$（位索引 `{21, 22, 25, 26, 37, 38, 41}`），将七个空间方向在中心三维实体锁死：

     $$
     M_{\mathrm{center7}} \;=\; \mathtt{0x0000026006600000}, \qquad \operatorname{popcount}(M_{\mathrm{center7}}) \;=\; \mathbf{7}. \tag{38.42.4}
     $$

     审视 $M_{\mathrm{center7}}$ 的两个对径极点：它的内锚顶点 $(1,1,1)$ 恰好落在 **`bit 21`**（$\mathtt{111}_4 = 21$，对径归藏核），而它右上前唯一敞开的 $\frac{1}{8}$ 缺口 $(2,2,2)$ 恰好落在 **`bit 42`**（$\mathtt{222}_4 = 42$，鲜活当下核，[§38.25](ch38-s25-past-goal-intersection-is-now-42.md)）——不仅令 $M_{\mathrm{center7}} \mathbin{|} (1 \ll 42) = \mathtt{0x0000066006600000}$ 精确还原中心实心块 $[1,3)^3$（恰与[§38.41.1](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md#sec-ch38-41-1)原型 1 的三轴跃迁激活掩码 $\mathrm{pred}_{64}$ 逐位重合！），更让右上前二进制读写窗 $M_{\mathrm{bin8}}$ 的最内侧基准角 $(2,2,2) = \text{bit } 42$ 直接严丝合缝插进中心拱心石的焦点凹槽！
   - **`7` 座向心翻转外臂子椅 $\mathcal{A}_m$（槽位 $m = e_x + 2e_y + 4e_z \in \{0,\dots,6\}$，各 `popcount = 7`）**：分居其余 $7$ 个卦限 $[2e_x,2e_x+2)\times[2e_y,2e_y+2)\times[2e_z,2e_z+2) \setminus \{(1+e_x,1+e_y,1+e_z)\}$。由于内角 $(1+e_x,1+e_y,1+e_z)$（局部子块坐标 $(1-e_x,1-e_y,1-e_z) = \neg e = 7 \oplus m$）被中心拱心石咬去，这 $7$ 座外臂子椅的缺口朝向统一发生**向心镜像翻转 $m \mapsto 7 \oplus m$**，犹如七只手掌从七个卦限向内环抱中心拱心石：

     $$
     \begin{aligned}
     M_{\mathrm{arm}}(0) &= \mathtt{0x0000000000130033}\;(\text{缺口 }7), & M_{\mathrm{arm}}(1) &= \mathtt{0x00000000008C00CC}\;(\text{缺口 }6), \\
     M_{\mathrm{arm}}(2) &= \mathtt{0x0000000031003300}\;(\text{缺口 }5), & M_{\mathrm{arm}}(3) &= \mathtt{0x00000000C800CC00}\;(\text{缺口 }4), \\
     M_{\mathrm{arm}}(4) &= \mathtt{0x0033001300000000}\;(\text{缺口 }3), & M_{\mathrm{arm}}(5) &= \mathtt{0x00CC008C00000000}\;(\text{缺口 }2), \\
     M_{\mathrm{arm}}(6) &= \mathtt{0x3300310000000000}\;(\text{缺口 }1). & &
     \end{aligned} \tag{38.42.5}
     $$

     八枚 `7-bit` 子椅掩码加一枚 `8-bit` 二进制读写窗掩码两两按位与恒为 `0`，按位或精确拼满整枚 `u64`（$7 + 7\times 7 + 8 = 56 + 8 = 64$）。把 $56$ 格椅体切成八座子椅，只有这一种切法（[`isTiling_bareChair_iff`](lean:D5/S3/Combinatorics/Polycubes/KeystoneDissection/ChairAddresses.isTiling_bareChair_iff)，`LEAN ✓`）；子椅斜放或错开也不会多出别的切法，见 [@rem-ch38-chair-dissection-uniqueness] 第 2 条。

::: {.viz src="chair44-stereoscopic-tape-u64-addressing-sandbox" preset="luban-keystone-7arms-inward-flip" height="500"}
鲁班中心拱心石与七外臂向心翻转咬合（`OMEGA//CHAIR-TAPE64` · `luban-keystone-7arms-inward-flip`）：将 `56-bit` 椅身不交拆分为 `1` 座中心鲁班拱心石子椅 $M_{\mathrm{center7}} = \mathtt{0x0000026006600000}$（横跨内极 `bit 21` 至缺口插槽 `bit 42`）加 `7` 座缺口向心翻转 $m \mapsto 7 \oplus m$ 的外臂子椅（各 `7 bits`，$8 \times 7 = 56$），八块不再交汇于母体中心（`NUM` / `MODEL`）。
:::

---

## 38.42.2 十四项通用冻结锚点与原生 `u64` 二十级望远镜立体寻址字 `ChairAddr64` {#sec-ch38-42-2}

为支撑多级递归页表寻址与自槽回根、物理二进制商余除法器、事后静态查表非预期失效、齐肯多夫无相邻 `1` 自动机与单射实线程、四元数非阿贝尔顺序分离、完备记录捏合幂等与副对角相干质量、沃尔什八模态崔矩阵、三阶轴置换不动槽平方律、最短边场直方图、有理凯莱圆闭合与划分商分解，我们汇集本版锁文件锚定的十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-chair-tape64-page-pinching-zeckendorf-anchors title="递归页表遍历、物理二进制除法器与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；有限记录捏合幂等、未读正交投影、丢弃相干质量与沃尔什八通道崔矩阵；及轴置换不动槽平方律、最短边场直方图、凯莱单位圆与划分商分解" lean="D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **递归自映射页表多级路由、物理二进制除法器与静态查表非预期失效**（[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：当 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data` 时，页表从 `root` 将 `[i,j]` 路由至 `data`、`[selfSlot,i]` 路由至叶表自身，任意自然数深度重复 `selfSlot` 恒回根表 `root`；对满足 $a<2^w$ 与 $0<d<2^w$ 的自然数 $w,a,d$，`divMachine` 经 `divPositiveRunTime w` 步输出精确余数 $a \bmod d$ 与商 $\lfloor a/d\rfloor$；全表预拷贝事后零损，而依赖集合包含全部记录的承诺在每条记录处都违背非预期性；
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制字在 `binaryZeckendorfBase.eval` 下合法当且仅当满足 `NoAdjacentOnes word`，`zeckendorfRealThread` 为单射，且反序四元数字 `psiXY` 与 `psiYX` 模方相等却在同一 `gateUnwindY` 门下精确分离；
3. **有限记录捏合幂等、未读正交投影、副对角相干质量与沃尔什八通道秩 $64$ 崔矩阵**（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)）：完备正交记录测量下的未读捏合满足幂等与希尔伯特—施密特勾股分解，单比特对角捏合精确剥离副对角质量，八模态计算基接沃尔什基捏合给出秩 $64$ 崔矩阵 $\frac{1}{8}\mathbf{I}_{64}$；
4. **轴置换不动槽平方律、四元数最短边场直方图、有理凯莱单位圆与划分商分解**（[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：满足 $\pi^3 = 1$ 的相容有序对置换不动槽数等于基置换不动点数平方，固定的 $64$ 条目有向标架中，最短边界的最小射影系数域在 $\mathbb{Q}$ 上次数为 $1$、$2$、$4$ 的条目依次有 $1$、$21$、$42$ 个，非零整数对有理凯莱参数恒落于单位圆，且在任意非空定义域 $X$ 上，目标映射经读出映射分解等价于划分诱导拓扑至离散拓扑的连续性。
:::

::: proof
第 1 款对页表自槽深度作归纳、核验二进制长除不变量并检验非预期反例；第 2 款由齐肯多夫自动机转移、黄金线程单调间隔与四元数整除门证出；第 3 款由正交投影迹恒等式与平坦沃尔什基展开证出；第 4 款由三阶轨道分解、有限标架穷举、二平方恒等式与商拓扑原像刻画证毕。完整证明由 Lean 内核检验。
:::

将[§38.42.1](#sec-ch38-42-1)单枚 `ChairTile64` 的 `1 + 7 = 8` 鲁班拱心石细分逐级递归嵌套，便直接在单枚原生 `u64` 整数中铸就**无指针立体寻址体系 `ChairAddr64`**（任意有限级 $L \ge 1$ 下的手性追踪与望远镜双射定理属 **`手工推导` / `NUM`**；将其作为替代图灵一维纸带与指针八叉树的原生 64 位立体存储寻址架构属 **`MODEL`**）：

1. **无分支手性传递算子 $\operatorname{stepOrient}(o, d)$ 与单级鲁班细分几何（`手工推导` / `NUM`）**：
   设当前层级（边长 $2^m$，$m \ge 2$，半尺度 $h = 2^{m-1}$，四分之一尺度 $q = 2^{m-2}$）的椅形域缺口卦限朝向为 $o = o_x + 2o_y + 4o_z \in \{0, \dots, 7\}$。以一枚 `3-bit` 八进制槽位 $d = d_x + 2d_y + 4d_z \in \{0, \dots, 7\}$ 选择下一级边长 $h$ 的子椅时，子椅缺口朝向 $o'$ 与空间基点偏移 $\Delta\mathbf{r}_m(o, d)$ 按下式确定。槽位装填和朝向更新使用移位、掩码与异或。还原体素坐标时需要相加各级偏移，同一位上的偏移可能重叠：

   $$
   \operatorname{stepOrient}(o, d) \;:=\; \begin{cases} o, & d = o\;\text{（选中中心鲁班拱心石子椅，缺口保持 }o\text{）}, \\ 7 \oplus d, & d \neq o\;\text{（选中第 }d\text{ 外臂子椅，缺口向心翻转为 }\neg d\text{）}, \end{cases} \tag{38.42.6}
   $$

   $$
   \Delta\mathbf{r}_m(o, d) \;:=\; \begin{cases} (q,\, q,\, q), & d = o\;\text{（横跨母体中央 }[q, 3q)^3\text{）}, \\ (h d_x,\, h d_y,\, h d_z), & d \neq o\;\text{（坐落外卦限 }[h d_x, h d_x + h)\times\cdots\text{）}; \end{cases} \tag{38.42.7}
   $$

   而在最底层的单位椅（$m = 1$，边长 $2$，体素集 $\{0,1\}^3 \setminus \{o\}$）上，任意满足 $d_0 \neq o$ 的 `3-bit` 末位直接给出局部单格偏移 $\Delta\mathbf{r}_1(d_0) = (d_{0,x}, d_{0,y}, d_{0,z}) \in \{0,1\}^3 \setminus \{o\}$。反之，给定边长 $2^m$ 椅形域（不含缺口卦限 $o$）内的任意体素 $\mathbf{p} = (x,y,z)$，判断 $\mathbf{p} \in [q, 3q)^3$ 即可无歧义逆向译出唯一槽位：若 $\mathbf{p} \in [q, 3q)^3$，则 $d = o$、新局部坐标为 $\mathbf{p} - (q,q,q)$；若 $\mathbf{p} \notin [q, 3q)^3$，则 $d = \lfloor x/h\rfloor + 2\lfloor y/h\rfloor + 4\lfloor z/h\rfloor \neq o$、新局部坐标为 $\mathbf{p} - (h d_x, h d_y, h d_z)$（因 $\mathbf{p} \notin [q, 3q)^3$，新局部坐标必不落入被咬去的内角 $7 \oplus d$）。

2. **原生 `u64` 的 `60 + 4 = 64 bits` 二十级立体地址字 `ChairAddr64` 与全立方望远镜双射（`手工推导` / `NUM` + `MODEL`）**：
   将单枚 `u64` 划分为**高 `4 bits` 帧头**（bits `60..63`，编码顶层缺口手性 $o_{\mathrm{top}} \in \{0,\dots,7\}$ 及 `1-bit` 穿喉边界标志，恰与[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)五环寄存器 $5 \times 12 + 4 = 64\text{ bits}$ 对齐）与**低 `60 bits` 二十级八进制立体路径** $w = (d_{19}, d_{18}, \dots, d_0)_8 = \sum_{k=0}^{19} d_k 8^k \in \{0, \dots, 2^{60}-1\}$。下述双射使用低 60 位路径，并将头部的缺口手性固定为 7。
   - **单程外层椅快速通道（$\frac{7}{8}\cdot 2^{60}$ 体素）**：自顶层 $c_{20} = o_{\mathrm{top}} = 7$ 起逐级计算手性链 $c_k := \operatorname{stepOrient}(c_{k+1}, d_k)$（$k = 19, \dots, 1$）。凡满足末位 $d_0 \neq c_1$ 的 $7 \cdot 8^{19} = \frac{7}{8}\cdot 2^{60} = \mathbf{1{,}008{,}806{,}316{,}530{,}991{,}104}$ 个地址字，经一次单程 20 级鲁班细分即与顶层大椅 $[0, 2^{20})^3 \setminus [2^{19}, 2^{20})^3$ 构成零碰撞双射！例如深层三维点 $\mathbf{p}_{\mathrm{deep}} = (524{,}289,\; 262{,}145,\; 131{,}073)$（因 $z = 131{,}073 < 2^{19} = 524{,}288$ 落在顶层大椅内）直接由精确逆推算子编码为唯一的 `< 2^{60}` 立体地址字，并经解码逐坐标 100% 还原为 $(524{,}289,\; 262{,}145,\; 131{,}073)$（详见 [@ex-ch38-chair44-stereoscopic-tape-u64-audit]）。
   - **二十级角区望远镜全双射（$100\%$ 覆盖 $2^{60}$ 体素，零废码）**：当末位恰踏入单位椅缺口（$d_0 = c_1$）时，令**望远镜剥壳深度** $t \in \{0, 1, \dots, L-1\}$（此处 $L = 20$）为满足 $d_0 = c_1, d_1 = c_2, \dots, d_{t-1} = c_t$ 的极大后缀长度（注意一旦 $d_j = c_{j+1}$，便有 $c_j = \operatorname{stepOrient}(c_{j+1}, c_{j+1}) = c_{j+1}$，故该后缀字面是一串恒等重复槽位 $d_{t-1} = \dots = d_0 = c_t$！）：
     - 若 $0 \le t \le L - 2$（此时 $d_t \neq c_{t+1}$），将基点平移至第 $t$ 级右上前角 $(2^L - 2^{L-t})(1,1,1)$，用有效前缀 $(d_{L-1}, \dots, d_t)$ 在边长 $2^{L-t}$ 的角区椅 $[2^L - 2^{L-t}, 2^L)^3 \setminus [2^L - 2^{L-t-1}, 2^L)^3$ 内执行 $L - t$ 级鲁班译码（精确覆盖 $7 \cdot 8^{L-t-1}$ 颗体素）。保留的前缀从手性 $7$ 开始，按尺度 $L-t$ 到 $1$ 执行式 (38.42.6)–(38.42.7) 和末级体素规则。编码时先判定体素所在的壳并减去壳原点，再逆转上述步骤，末尾添加 $t$ 个与最后一个有效槽位更新后的手性相同的槽位；
     - 若 $t = L - 1$（即 $d_{L-2} = \dots = d_0 = c_{L-1} = \operatorname{stepOrient}(7, d_{L-1})$），仅剩最高槽位 $d_{L-1} \in \{0,\dots,7\}$ 自由，其三位给出最深处 $[2^L - 2, 2^L)^3$ 的 **$2^3 = 8$ 颗传统二进制角核**内的局部体素坐标。
     由此得到任意尺度 $L \ge 1$ 上的零损耗立体纸带体积恒等式：

     $$
     (2^L)^3 \;=\; 8^L \;=\; \sum_{t=0}^{L-2} 7 \cdot 8^{L-1-t} \;+\; \mathbf{8} \qquad \bigl(L = 20 \implies 2^{60} = 1{,}152{,}921{,}504{,}606{,}846{,}976\text{ 体素全双射}\bigr), \tag{38.42.8}
     $$

     `ChairAddr64` 的低 60 位可用逻辑移位移除最低八进制槽位或为一个新槽位留出空间。操作时单独保留头部并记录有效深度，所得地址的几何位置由壳规则确定。移去末槽得到的是地址前缀，未必是体素的空间母格，即逐坐标折半（向下取整）所得的格点。设有效深度 $L \ge 2$，末两槽为 $d_1, d_0$，所对的缺口为 $c_2, c_1$。两者相同，当且仅当 $d_1 \ne c_2$ 且 $d_0 \ne c_1$，或者各槽全为 $7$；这样的地址恰有 $49 \cdot 8^{L-2} + 1$ 个，$L = 20$ 时约占 $76.6\%$。两个不等式都成立时，长、短两个地址都不剥壳，长地址的体素等于短地址体素的两倍再加上 $d_0$ 的三个比特；恰有一个成立时，一个体素落在右上前角卦限，另一个落在其外，折半改变不了这一点；两个都不成立时，$d_0 = c_1 = d_1$，问题化为各短一槽的同一对地址，逐级推下去，只剩各槽全为 $7$ 的一个。例如两槽地址 $07$ 是体素 $(2,2,2)$，折半得 $(1,1,1)$，移去末槽却得 $(0,0,0)$（`手工推导` / `NUM`）。

::: {.viz src="chair44-stereoscopic-tape-u64-addressing-sandbox" preset="chairaddr64-20level-telescoping-zoom" height="500"}
二十级无指针望远镜地址字 `ChairAddr64`（`OMEGA//CHAIR-TAPE64` · `chairaddr64-20level-telescoping-zoom`）：以高 `4 bits` 顶层手性帧头配低 `60 bits` 的 `20` 枚 `3-bit` 八进制槽位，经手性递推 $\operatorname{stepOrient}(o,d)$ 与角区望远镜剥壳全双射覆盖 $2^{60}$ 体素，并逐级核验深点 $(524{,}289, 262{,}145, 131{,}073)$ 的精确编解码往返（`NUM` / `MODEL`）。
:::

::: {.theorem #thm-ch38-chairaddr64-unique-address title="固定帧头的 ChairAddr64 地址唯一性" lean="D5/S3/Combinatorics/Polycubes/ChairTelescopingAddresses.unique_address"}
固定初始朝向为 7，采用上文只读取低 60 位的二十级解码。对任意四位帧头和任意整数坐标点 $p$，$p\in [0,2^{20})^3$ 当且仅当存在唯一的 64 位字，使其第 60 至 63 位等于该帧头且解码地址为 $p$。
:::

::: proof
剥壳规则将立方体分成逐层的裸椅壳和最后八格角核。子椅剖分给每个壳内体素唯一的地址，末级有效槽位给角核体素唯一的地址。将二十枚槽位装入低 60 位并拼接固定帧头，即得唯一地址字。反向解码时，每个字都落在立方体内。完整证明由 Lean 内核检查。
:::

这条定理先取定了子椅剖分，再说地址唯一。[@thm-ch38-bare-chair-subdivision] 也是如此：它说给定的八座子椅逐格不重不漏，并没有排除别的切法。剖分本身能不能换一种？$56$ 格的椅能否切成另外八座子椅？更大的椅能否绕开中间各级尺度，直接由互相错开的单位椅拼成？答案与维数有关，所以放到任意 $d$ 维里来说。

::: {.theorem #rem-ch38-chair-dissection-uniqueness title="椅形剖分的唯一性" lean="D5/S3/Combinatorics/Polycubes/KeystoneDissection/UnitChairs.isTiling_double_vadd_notched_iff,D5/S3/Combinatorics/Polycubes/KeystoneDissection/CongruentScales.isDissection_scaledChairs_iff,D5/S3/Combinatorics/Polycubes/KeystoneDissection/PlaneTilings.existsUnique_isTiling_cube_diff_singleton_iff,D5/S3/Combinatorics/Polycubes/KeystoneDissection/ForcedTilings.isTiling_orthant_iff,D5/S3/Combinatorics/Polycubes/KeystoneDissection/PlaneTilings.existsUnique_isTiling_iff,D5/S3/Combinatorics/Polycubes/KeystoneDissection/PlaneTilings.ncard_tilings_plane,D5/S3/Combinatorics/Polycubes/KeystoneDissection/CongruentChairs.bijOn_image_solid"}
设 $d \ge 1$。整点 $x \in \mathbb{Z}^d$ 代表单位格 $x + [0,1]^d$。从 $\{0,1\}^d$ 的 $2^d$ 格中去掉 $o$ 号格，余下的图形叫单位椅 $K_o$，$o$ 是它的缺口。$\neg e$ 表示把 $e$ 的每一位取反。一组格的一种**铺法**，是把它不重不漏地分成若干块 $w + K_o$，平移 $w \in \mathbb{Z}^d$ 与缺口 $o$ 可以逐块任选。区域的一个**剖分**，是把它写成若干图形的并，各块内部互不相交。下面的剖分都用一个图形的全等拷贝，拷贝可以旋转、反射，也可以平移任意实数距离。

1. **一级。** 放大 $2$ 倍的椅 $2(w + K_o)$ 恰有一种铺法：正中一块是 $2w + (1,\dots,1) + K_o$，缺口仍为 $o$；对 $\{0,1\}^d$ 中每个 $e \neq o$，角块 $2(w+e) + [0,2]^d$ 里有一块 $2(w+e) + K_{\neg e}$，缺口为 $\neg e$。把一种铺法放大 $2$ 倍，再把每块都这样换掉，叫**细分**一步。
2. **任意级，不预设层级。** 设 $0 \le j \le k$，并且 $d \neq 2$ 或 $k \le j + 1$。把 $2^kK_o$ 剖分成单位椅放大 $2^j$ 倍后的全等拷贝，恰有一种方式：从 $K_o$ 起细分 $k - j$ 步，再整个放大 $2^j$ 倍。
3. **去掉一格的立方体与正卦限。** 设 $k \ge 0$。从立方体 $\{0,\dots,2^k-1\}^d$ 去掉一格，不论哪一格，恰有一种铺法，当且仅当 $d \neq 2$ 或 $k \le 2$。设 $d \neq 2$，$K_{(1,\dots,1)}$ 细分 $k$ 步所得的铺法随 $k$ 增大只添新块，它们的并是正卦限 $\mathbb{N}^d$ 唯一的铺法。
4. **平面是例外。** 设 $k \ge 0$。$2^kK_o$ 恰有一种铺法，当且仅当 $d \neq 2$ 或 $k \le 1$。$d = 2$ 时单位椅是 L 形三格骨牌。记这时 $2^kK_o$ 的铺法数为 $N(k)$，则 $N(0) = N(1) = 1$，$N(2) = 409$，而 $k \ge 2$ 时 $N(k) \ge 409^{4^{k-2}}$。
5. **斜放与错开不添新剖分。** 若一组格的并不含整条直线，则它的每种铺法都给出一个剖分，而它剖分成单位椅全等拷贝的每个剖分，都恰由一种铺法给出。
:::

::: proof
$d = 1$ 时单位椅只是一格，各条都显然。第 1 条可以手算。角块 $2e + [0,2]^d$（$e \neq o$）最外角的那一格，只能由完全落在该角块里的椅盖住，这块椅给角块留下一格。留下的 $2^d - 1$ 格归最后一块椅，它碰到所有这些角块，只能居中，所以每个角块留下的都是内角格。第 2、3 条把区域分成 $2z + [0,2]^d$（$z$ 为整点）这样的方块，从一个角往里推。$d \ge 3$ 时每个方块里都必有一整块椅，否则跨界的椅会在旁边已近填满的方块里多占一格。各方块余下的一格又拼成尺度减半的同一个问题，于是逐级归纳。第 4 条的 $409$ 由递推数出：看一个固定的格被哪块椅盖住，逐一去掉这块再数。$2^kK_o$ 含 $4^{k-2}$ 座放大 $4$ 倍的椅，各自独立地换铺法，便得 $N(k)$ 的下界。斜放和错开非整数距离的椅，另用一个沿直线投影的论证排除。完整证明由 Lean 内核检查。
:::

$d = 3$ 时第 1 条就是式 (38.42.4)–(38.42.6)。第 3、4 条里的区域在每个坐标方向上都至少有一侧有界，所以不含整条直线（[`exists_notMem_solid_of_halfBounded`](lean:D5/S3/Combinatorics/Polycubes/KeystoneDissection/CongruentChairs.exists_notMem_solid_of_halfBounded)，`LEAN ✓`）。再用第 5 条，其中的“铺法”都可以换成“剖分”，块取单位椅的全等拷贝（`手工推导`）。

取 $[0,16)^3$ 去掉顶角格 $(15,15,15)$。余下 $4095 = 7 \times 585$ 格，剖分只有一个，共 $585 = 512 + 64 + 8 + 1$ 座单位椅（第 3 条取 $d = 3$、$k = 4$，`手工推导`）。前三项填满下一小节式 (38.42.9) 的三层壳，最后一座是 $[14,16)^3$ 去掉顶角格。三层壳单独拿出来也只有一个剖分，因为补上最后这座椅，就回到去掉顶角格的大立方体。平面里不是这样：$2 \times 3$ 长方形切成两块 L 形骨牌就有两种切法，$48$ 格的四倍 L 形有 $409$ 种。去掉一格的 $4 \times 4$ 方格还只有一种，去掉一格的 $8 \times 8$ 方格就不止一种了。

可见式 (38.42.6) 不是随手选的规则。对上述每个三维区域，单位椅、各级的大椅和每个缺口的朝向都由区域本身定死，留给约定的只有八座子椅的编号，本节把空出的 $o$ 给了中心那座。地址字也直接写着这个剖分：在边长 $2^{n+1}$、缺一个卦限的三维椅里（$n \ge 0$），把除末位 $d_0$ 外各槽位都相同的体素归成一组，这 $8^n$ 组就是它唯一的铺法（[`isTiling_cell_iff`](lean:D5/S3/Combinatorics/Polycubes/KeystoneDissection/ChairAddresses.isTiling_cell_iff)，`LEAN ✓`）。区域有边界是关键：铺满整个 $\mathbb{R}^3$ 时，无修饰的椅可以全部同向、按指标 $7$ 的子格平移排列，层级便不再必然出现。剖分的存在是经典的［Golomb 1954, 1964; Kamenetsky 2026］，上面说的是唯一性。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/aaf64d5ebf47c5ddc109c7963272223111f5973d/experiments/quantum-geometry/ch38-structure-theorems/chair-dissection-uniqueness.md)

**手性链的前缀积形式（`手工推导` / `NUM`）。** 上面的解码把手性链 $c_k = \operatorname{stepOrient}(c_{k+1}, d_k)$ 自顶层 $c_L$ 逐级算下来（$k = L-1, \dots, 0$；本节 $L = 20$、$c_{20} = 7$），看上去要串行走完 $L$ 步。其实每一级只需向下传一位。记 $p_k := [d_k = c_{k+1}]$，即第 $k$ 级选中中心鲁班拱心石子椅。由式（38.42.6），$p_k = 1$ 时 $c_k = d_k$，$p_k = 0$ 时 $c_k = 7 \oplus d_k$；代入下一级即得

$$
p_{k-1} \;=\; \tau_k(p_k), \qquad \tau_k \;=\; \begin{cases} \mathrm{id}, & d_{k-1} = d_k, \\ \neg, & d_{k-1} = 7 \oplus d_k, \\ \mathrm{const}_0, & \text{其余情形}, \end{cases}
$$

两个条件互斥，因为 $d \neq 7 \oplus d$。于是每个 $c_k$ 只取决于 $d_k$ 与一位 $p_k$，且 $p_j = (\tau_{j+1} \circ \cdots \circ \tau_{L-1})(p_{L-1})$，$p_{L-1} = [d_{L-1} = c_L]$。$\{0,1\}$ 上的四个自映射 $\mathrm{id}, \neg, \mathrm{const}_0, \mathrm{const}_1$ 在复合下封闭（$\neg \circ \mathrm{const}_0 = \mathrm{const}_1$），全部 $p_j$ 因而是这个四元幺半群中 $L-1$ 个元素的前缀积：各级的两次 `3-bit` 比较同时完成，再由并行前缀网络［Ladner & Fischer 1980］以 $\lceil \log_2(L-1) \rceil$ 级复合求出全部前缀（$L \ge 2$，$L = 20$ 时为 $5$ 级；$L = 1$ 时没有前缀要算），每次复合只合成两个各用两位编码的一位函数。对 $L = 1, \dots, 7$ 的全部槽位串与全部 $8$ 种顶层朝向（共 $19{,}173{,}952$ 组），以及 $L = 20$ 的 $2 \times 10^7$ 个随机槽位串（顶层朝向取 $7$ 与随机各 $10^7$ 个），串行追踪与按平衡前缀树求出的前缀积逐级一致（`NUM`）。

解码与编码的其余链式部分也是前缀计算（`手工推导` / `NUM`）。解码时剥壳深度 $t$ 就是 $p_0, p_1, \dots$ 自末位起连续为 $1$ 的个数（上限 $L-1$）。编码时，体素 $(x, y, z)$ 所在壳的深度 $t$ 是 $x \wedge y \wedge z$ 的 $L$ 位二进制表示中自最高位起连续为 $1$ 的位数（上限 $L-1$）；在深度 $L' = L - t$ 的壳内令 $\mathbf{r}_i \in \{0, \dots, 7\}$ 为壳内局部坐标第 $i$ 位的三轴比特组，第 $m$ 级（$m \ge 2$）的中心判定位 $\pi_m := [\mathbf{p} \in [q, 3q)^3]$ 满足 $\pi_m = \tau'_m(\pi_{m+1})$、$\pi_{L'+1} := 0$，其中 $\tau'_m$ 按上式以 $(\mathbf{r}_{m-1}, \mathbf{r}_{m-2})$ 代替 $(d_k, d_{k-1})$ 给出；外臂级与末级的槽位等于 $\pi_{m+1} = 1$ 时的 $7 \oplus \mathbf{r}_{m-1}$、否则的 $\mathbf{r}_{m-1}$，中心级的槽位取上方最近一个外臂级留下的朝向（没有时为 $7$），这是幺半群 $\{\mathrm{id}\} \cup \{\mathrm{const}_v\}_{v=0}^{7}$ 上的又一次前缀扫描。对 $L = 1, \dots, 7$ 的全部地址字与全部体素，以及 $L = 20$ 的 $10^7$ 个随机地址字与 $10^7$ 个随机体素，这样求出的解码与编码结果和逐级规则一致（`NUM`）。

**其中的取反会不会算出奇偶？** 上面的四元幺半群含有取反 $\neg$。假如前缀积里能有任意多个取反，每个都由一位数字自由决定，它就在算奇偶，而奇偶没有深度固定、规模为多项式的电路［Ajtai 1983; Furst, Saxe & Sipser 1984］。手性链带着这种信息吗？解码、编码和走到相邻体素的一步，最少又要多深的电路？

::: {.remark #rem-ch38-chair-orientation-band title="朝向映射的幂等幺半群与地址电路的深度（手工推导）"}
记 $f_d(o) = \operatorname{stepOrient}(o, d)$，$d, o \in \{0, \dots, 7\}$。称 $\{d, 7 \oplus d\}$ 为 $d$ 的对径对，它是立方体的一条体对角线。设 $L \ge 1$，对槽位 $d_{L-1}, \dots, d_0$ 令 $c_L = 7$，$c_k = f_{d_k}(c_{k+1})$（$0 \le k < L$）。$D_L$ 是上文的解码，把 $L$ 枚槽位组成的字送到 $[0, 2^L)^3$ 的一个体素，$E_L$ 是它的逆。对 $\delta = \pm e_x, \pm e_y, \pm e_z$，邻接步进 $N_{L,\delta}$ 把字 $w$ 送到 $E_L(D_L(w) + \delta)$，标志位取 $1$；若 $D_L(w) + \delta$ 落在立方体外，则保留 $w$，标志位取 $0$。电路由非门、与门、或门组成，每枚槽位占三个输入位，深度是从输入到输出的一条路上最多的门数。

1. **幂等。** 八个 $f_d$ 在复合下生成的幺半群恰有 $17$ 个元素：恒等、八个 $f_d$ 与八个常值映射。每个元素 $g$ 都满足 $g \circ g = g$。
2. **闭式。** 在顶上补 $d_L = 0$。对 $0 \le k \le L$ 有 $c_k = 7 \oplus d_i$，其中 $i \ge k$ 是满足“$i = L$，或 $d_i$ 与 $d_{i+1}$ 的对径对不同”的最小下标。
3. **扇入不限。** 若与门、或门的输入数不限，则全部 $c_k$、$D_L$、$E_L$ 与六个 $N_{L,\delta}$ 都有深度不随 $L$ 增长、门数与连线数为 $O(L^2)$ 的电路。
4. **扇入为 $2$。** 设 $L \ge 2$，每个门至多有两个输入。则 $c_0$、$D_L$、$E_L$ 与每个 $N_{L,\delta}$ 的电路深度都至少为 $\lceil \log_2(3L) \rceil$，而 $O(\log L)$ 的深度已经足够。
:::

第 1 款直接代入即得。$f_d$ 固定 $d$ 与 $7 \oplus d$，把其余六个朝向都送到 $7 \oplus d$。所以 $d, e$ 同属一个对径对时 $f_d \circ f_e = f_e$，否则 $f_d \circ f_e$ 是常值 $7 \oplus d$，朝向只在对径对更换的那一级才会改变。取 $L = 4$、$(d_3, d_2, d_1, d_0) = (2, 5, 3, 4)$。$2$ 与 $5$ 是一对，$3$ 与 $4$ 是一对，于是 $c_3 = c_2 = 7 \oplus 2 = 5$，$c_1 = c_0 = 7 \oplus 3 = 4$，与逐级递推相同。取反因此不带新信息：在只出现 $\mathrm{id}$ 与 $\neg$ 的一段里，相邻两位数字不是相同就是互补，$\neg$ 出现奇数次当且仅当首尾两位数字不同。

第 3 款同时检验每个候选下标 $i$，解码与编码也化成同一类“找第一个有某性质的位置”。步进先解码，把一个坐标加一或减一，再编码。加一时第 $j$ 位翻转当且仅当更低各位全为 $1$，减一时当且仅当更低各位全为 $0$，这同样能对所有 $j$ 同时判定。有了第 1 款，手性链的常数深度也可由有限半群上乘积的一般定理得到［Chandra, Fortune & Lipton 1985］。第 4 款的下界靠数输入：每个映射都有一个输出位依赖 $3L$ 个输入位中的每一位，而深度为 $h$ 的二输入电路，一个输出位至多牵涉 $2^h$ 个输入位。上界把输入多的门换成平衡二叉树。$L = 20$ 时下界是 $\lceil \log_2 60 \rceil = 6$ 层门；前面的 $5$ 级数的是复合，每次复合本身还要几层门。可见用二输入门时，前缀网络的对数深度在量级上已经最优，精确的最小深度则仍未确定。若改用模 $2^L$ 绕回的约定，两条上界照样成立。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch38-structure-theorems/chair-orientation-band.md)

**六向邻接步进的直接规则（`手工推导` / `NUM`）。** 设体素 $\mathbf{p} \in [0, 2^L)^3$ 沿 $\pm \mathbf{e}_a$（$a \in \{x, y, z\}$）走到 $\mathbf{p}' = \mathbf{p} \pm \mathbf{e}_a$；$\mathbf{p}'$ 越出立方体时约定为“无邻居”。记 $t$、$t'$ 为两者所在壳的深度，$L' = L - t$，$j$ 为被改动的那根坐标在壳内 $L'$ 位局部坐标中末尾连续 $1$（$+1$ 时）或连续 $0$（$-1$ 时）的个数。若 $t' = t$，下标 $i \ge t + j + 2$ 的槽位 $d_i$ 全部不变（`手工推导`）：步进只改动 $\mathbf{r}_i$（$i \le j$）；按上一段的编码扫描，$\pi_m$ 只依赖 $(\mathbf{r}_{m-1}, \mathbf{r}_{m-2}, \pi_{m+1})$，第 $m$ 级的槽位只依赖 $\pi_m$、$\pi_{m+1}$、$\mathbf{r}_{m-1}$ 与自上而下传来的朝向，所以 $m \ge j + 3$ 的各级连同其槽位都不变，这些槽位的下标 $t + m - 1$ 不小于 $t + j + 2$；$\pi_{j+2}$ 读到 $\mathbf{r}_j$，所以第 $j + 2$ 级可能改变。常数 $2$ 不能改小：$L = 2$ 时地址字 `3`（$d_1 = 0$、$d_0 = 3$，体素 $(1, 1, 0)$）沿 $+\mathbf{e}_z$ 步进得地址字 `56`，此处 $t = j = 0$，而 $d_1$ 改变。规则如下。壳内局部位组不必先解出坐标，可由槽位自低向高读出：$e_1 = d_t$；对 $m = 2, \dots, L'$，记 $\pi_m = p_{t+m-1}$，$\pi_m = 1$ 时 $\mathbf{r}_{m-2} = 7 \oplus e_{m-1}$、$e_m = e_{m-1}$，$\pi_m = 0$ 时 $\mathbf{r}_{m-2} = e_{m-1}$、$e_m = d_{t+m-1}$；最后 $\mathbf{r}_{L'-1} = e_{L'}$。读到 $\mathbf{r}_j$ 即知 $j$；重算还要用 $\mathbf{r}_{j+1}$（若 $j + 1 < L'$），所以槽位只需读到下标 $t + j + 1$；$p_k$、$t$ 与朝向 $c_k$ 另由自顶向下的手性扫描给出。令 $\mathbf{r}'_i$ 为翻转轴 $a$ 的第 $0, \dots, j$ 位之后的位组，$M = \min(j + 2, L')$。不换壳时，保留下标不小于 $t + M$ 的槽位；从第 $M$ 级起，以手性扫描在该级已有的状态（$\pi_{M+1} = p_{t+M}$，$M = L'$ 时为 $0$；朝向 $c_{t+M}$）为初值，对 $m = M, \dots, 1$ 按上一段的编码规则以 $\mathbf{r}'$ 依次求 $\pi_m$ 与第 $m$ 级的槽位（$m = 1$ 时只求槽位），再按上文编码的规则重填末尾 $t$ 个槽位（与最后一个有效槽位更新后的手性相同）。换壳时新字可由旧字直接写出（`手工推导`；`NUM`：$L = 2, \dots, 9$ 穷举）。设两体素分属壳 $s - 1$ 与壳 $s$（$1 \le s \le L - 1$），记 $n = L - s$、$T = 7 \oplus 2^a$，$u_i$ 为第 $i$ 个局部位组（取壳 $s$ 一侧的体素，其轴 $a$ 的位为 $0$），$k$ 为 $u_{n-1}, u_{n-2}, \dots, u_0$ 开头连续 $0$ 的个数，$x^{(m)}$ 表示 $m$ 个相连的 $x$。壳 $s - 1$ 一侧的轴 $a$ 局部坐标是 $01\cdots1$，另两轴首位为 $1$，代入编码扫描，这一侧恰最高 $k$ 级是中心级，壳 $s$ 一侧没有中心级，自高位到低位得

$$
\begin{aligned}
w_{s-1} &= \bigl(7^{(k)},\; T,\; u_{n-k-1} \oplus 2^a, \dots, u_0 \oplus 2^a,\; f^{(s-1)}\bigr), \\
w_s &= \bigl(u_{n-1}, \dots, u_0,\; (7 \oplus u_0)^{(s)}\bigr),
\end{aligned}
$$

其中 $f = T \oplus u_0$（$k < n$）或 $f = 2^a$（$k = n$）。任一字移一个槽位、清去或置上轴 $a$ 的比特并重填两端，即得另一字。逐位比较，$L$ 个槽位全部不同，唯一可能的例外是 $k < n$ 且 $u_{n-k-1} = T$ 时下标 $L - 1 - k$ 的槽位，它在两字中都是 $T$。地址字唯一，所以任何规则至多比整字重写少写一个槽位，对全部换壳对平均至多少写 $\tfrac13 - \tfrac{L-1}{4^L-4}$ 个。何时换壳（`手工推导` / `NUM`）：记 $b_s = 2^L - 2^{L-s}$（$1 \le s \le L - 1$），$t' = t + 1 = s$ 当且仅当方向为 $+\mathbf{e}_a$、$p_a + 1 = b_s$ 且另两根坐标都不小于 $b_s$；$t' = t - 1 = s - 1$ 当且仅当方向为 $-\mathbf{e}_a$、$p_a = b_s$ 且另两根坐标都不小于 $b_s$。在地址字上，这等价于：方向为 $+\mathbf{e}_a$ 时，$j = L'$ 为无邻居，$j = L' - 1$、$t \le L - 2$ 且另两轴在 $\mathbf{r}_{L'-1}$ 中的位都为 $1$ 时换到壳 $t + 1$；方向为 $-\mathbf{e}_a$ 时，$j = L'$ 且 $t = 0$ 为无邻居，$j = L'$ 且 $t \ge 1$ 时换到壳 $t - 1$；其余情形不换壳（`NUM`：$L = 1, \dots, 7$ 穷举 `14,380,464` 对，无一不符）。换壳的（体素，方向）对恰有 $2(4^L - 4)$ 个，占全部 $6 \cdot 8^L$ 对的 $(4^L - 4)/(3 \cdot 8^L)$，$L = 20$ 时约为 $3.2 \times 10^{-7}$。对 $L = 1, \dots, 9$ 穷举全部 $6 \cdot 4^L (2^L - 1)$ 个在界内的（体素，方向）对，“最高被改槽位的下标加一”之和逐一等于

$$
H(L) \;=\; \tfrac{96}{7} \cdot 8^L - 6L \cdot 4^L - \tfrac{33}{2} \cdot 4^L + \tfrac{30}{7}
$$

（`NUM`）。此式对一切 $L \ge 1$ 成立（`手工推导`）。宽 $2^n$ 的椅沿一根轴有 $7 \cdot 8^{n-1} - 4^n$ 个相邻对；$n \ge 2$ 时减去八把子椅内的，恰有 $4^n$ 对跨越两把子椅，它们的最高一级槽位不同。所以椅内各对“最高被改的级”之和满足 $G(1) = 3$、$G(n) = 8G(n-1) + n4^n$，即 $G(n) = 15 \cdot 8^{n-1} - (n+2)4^n$。壳 $t \le L - 2$ 是 $n = L - t$ 的椅，每对另加 $t$ 个填充槽；角核的 $4$ 对各计 $L$；由壳 $s - 1$ 换到壳 $s$ 的 $4^n$ 对（$n = L - s$）各计 $L$，其中最高槽位不变的 $4^{n-1}$ 对各少计 $1$。三根轴、两个方向相同，故

$$
\tfrac16 H(L) \;=\; 4L + \sum_{n=2}^{L} \bigl[G(n) + (L-n)(7 \cdot 8^{n-1} - 4^n)\bigr] + \sum_{n=1}^{L-1} \bigl(L \cdot 4^n - 4^{n-1}\bigr).
$$

$8^L$ 项来自椅内（$\tfrac{15}{7}$）与填充槽（$\tfrac17$）；$L \cdot 4^L$ 与 $4^L$ 两项来自方括号内合成的 $-(L+2)4^n$，由换壳项抵去一部分；常数是等比求和的余项，$L$ 的一次项恰好消去。按此式平均值随 $L$ 趋于 $16/7 \approx 2.29$；$L = 20$ 上均匀的那一组样本（$6 \times 10^7$ 对，见下）平均为 `2.285812`，式子给出 `2.285695`。不换壳时，被改的恰是下标 $0, \dots, t + m - 1$ 的全部槽位（`手工推导`；`NUM`：$L = 1, \dots, 9$ 穷举），$m$ 是同含两体素的最小一把椅（壳椅或其逐级子椅）的级，宽 $2^m$（角核取 $m = 1$，直接可验）。两把外臂相接时，往下各级的轴 $a$ 比特一侧全为 $1$、一侧全为 $0$，没有中心级，槽位逐个不同；外臂 $d$ 与中心子椅相接时，由反射可设 $d$ 的轴 $a$ 位为 $0$，中心侧往下写 $d, u_{m-3}, \dots, u_0$，对着其中开头连续的 $d$，外臂侧写 $7 \oplus d$ 或 $7 \oplus d \oplus 2^a$，其余写 $u_i \oplus 2^a$，也逐个不同；填充槽是末级槽位的补，同样不同。因此“最高被改下标加一”只在换壳且上述例外的 $k \ge 1$ 时比被改槽位数多 $1$，被改槽位的总数是 $H(L) - \tfrac16(4^L - 12L + 8)$，平均值同样趋于 $16/7$。所以平均每次步进实际改动的只是最低的两三个槽位，而不是全部 $L$ 级。上述规则由一遍自顶向下的手性扫描（上一段的四元幺半群）、一遍自底向上的进位扫描与一段局部重写组成；进位扫描在所用的实现里有 `18` 个状态（填充段、已完成，以及保持值 $e$ 的 $8$ 种取值与“进位进行中”“已停、待读 $\mathbf{r}_{j+1}$”两种情形的组合），对每个方向，槽位符号 $(d_k, p_k)$ 生成 `52` 阶的变换幺半群，连同顶槽符号为 `60` 阶（换一种等价的状态编码，这些数会不同），所以它同样是并行前缀计算。直接规则与“解码、坐标加减一、再编码”逐例对照：$L = 1, \dots, 9$ 穷举全部地址字与六个方向，共 `920,350,128` 对；$L = 20$ 上两组随机样本各 $6 \times 10^7$ 对（$10^7$ 个均匀随机地址字与 $10^7$ 个偏向深壳和角区侧面的体素，各配六个方向；换壳的 `6,211,774` 对出自后一组）；无一不符，越界时两者都返回“无邻居”。三处故意改错的规则（把 $\pi_{M+1}$ 强制为 $0$、只重写最低的 $t + j + 1$ 个槽位、进位扫描停在错误的位值上）都被对照发现（`NUM`）。另由一个只依据本节上述文字编写的程序重做：$L = 1, \dots, 9$ 穷举 `920,350,128` 对与 $L = 20$ 的 $1.2 \times 10^8$ 对均匀样本（其中 `30` 对换壳、`110` 对越界），无一不符（`NUM`）。

**步进的查找表网络（`手工推导` / `NUM` / `MODEL`）。** 级数按 `MODEL` 计：一个 $k$ 输入查找表算一级，连线与扇出不计。对 $L$ 个槽位的字，输入是 $3L$ 位路径与三位方向码（只用其中六个码），输出是新路径与“无邻居”位，该位为 $1$ 时不规定路径输出；帧头照抄，不进网络。沿 $-\mathbf{e}_a$ 越界当且仅当全部槽位的轴 $a$ 比特为 $0$，任两个方向又各有只在其中一方越界的字，所以“无邻居”位依赖全部 $3L + 3$ 个输入，级数不少于 $\lceil \log_k(3L+3) \rceil$（`手工推导`）。$L = 20$、$k = 6$ 时下界为 $3$，构造出的一个网络有 $7$ 级、`2553` 个查找表；最少级数在 $3$ 与 $7$ 之间，未定。用二元决策图逐方向核对，此网络对全部 $2^{60}$ 条路径与六个方向都同“解码、坐标加减一、再编码”一致；另取 $6 \times 10^6$ 对逐例求值（换壳 `1,270,089` 对，越界 `1,235,752` 对），也无一不符（`NUM`）。器件面积、连线时延与时钟周期未测。以上推导未形式化，不计入 Lean 验证。

---

## 38.42.3 为什么 `4096` 中只有 `8` 位属于传统二进制：`73 × 56 + 8` 望远镜剥壳、$\mathbb{F}_{16}^3$ 布尔幂等核与超算符静态交集的三路合龙 {#sec-ch38-42-3}

现在我们将镜头聚焦到第三级完备尺度 **`12-bit`（$L = 4$，$(2^4)^3 = 16^3 = 8^4 = \mathbf{4096}$）**，严格检验题记后半句的洞见——**“而最有意思的是，`4096` 只有 `8` 位是传统二元的东西，传统二元就是二进制。”** 令人惊叹的是，从**三维椅形望远镜几何**、**特征 $2$ 伽罗瓦域布尔幂等代数**与**$64 \times 64$ 变易超算符静态交集**三条数学路径出发（三者各以三个二值选择标记槽位，故基数同为 $2^3$；前两条经一次换坐标便落在同一条子空间链上，第三条是另一处交集），传统二进制在 `4096` 中所占的精确槽位数目全都锁定在 **`8`**（占比 $\frac{8}{4096} = \frac{1}{512} = \mathbf{0.1953125\%}$）：

1. **路径一 · 三维椅形望远镜四壳双射剥离（`4096 = 3584 + 448 + 56 + 8 = 73 × 56 + 8`，`手工推导` / `NUM`）**：
   将式（38.42.8）取 $L = 4$（`12-bit` 字 $w = (d_3, d_2, d_1, d_0)_8 \in \{0, \dots, 4095\}$，固定顶层手性 $o_{\mathrm{top}} = 7$），整座 $[0, 16)^3$ 立方体在 `encodeChair12` $\leftrightarrow$ `decodeChair12WithShell` 全双射（`4096 / 4096` 往返零碰撞、零遗漏）下精确剥离为四层同源嵌套壳：

   $$
   \mathbf{4096} \;=\; \underbrace{\mathbf{3584}}_{\substack{\text{Shell 3 }(t=0)\\[1pt] [0,16)^3\setminus[8,16)^3\\[1pt] = 64 \times 56}} \;+\; \underbrace{\mathbf{448}}_{\substack{\text{Shell 2 }(t=1)\\[1pt] [8,16)^3\setminus[12,16)^3\\[1pt] = 8 \times 56}} \;+\; \underbrace{\mathbf{56}}_{\substack{\text{Shell 1 }(t=2)\\[1pt] [12,16)^3\setminus[14,16)^3\\[1pt] = 1 \times 56}} \;+\; \underbrace{\mathbf{8}}_{\substack{\text{Shell 0 }(t=3)\\[1pt] [14,16)^3\\[1pt] \textbf{传统二进制核 }2^3}}. \tag{38.42.9}
   $$

   - **非二元椅形立体场总容量 `4088 = 73 × 56 = 584 × 7`**：前三层椅形壳合计 $3584 + 448 + 56 = \mathbf{4088}$ 格，恰好由 $64 + 8 + 1 = \mathbf{73}$ 块标准 `56` 格 `ChairTile64`（即 $73 \times 8 = \mathbf{584}$ 座 $7$-格基础子椅）严丝合缝立体铺满，而且这 $584$ 座子椅只有这一种摆法（[@rem-ch38-chair-dissection-uniqueness]）——而因子 $73 = 8^2 + 8 + 1 = \frac{8^3 - 1}{8 - 1} = \lvert\mathrm{PG}(2, \mathbb{F}_8)\rvert$ 正是八元域射影平面的总点数！
   - **唯一穿透三层喉道抵达 `8` 格二进制核的逃逸码**：在全部 `4096` 个 `12-bit` 地址字中，唯有满足 $t = 3$（即 $d_2 = d_1 = d_0 = c_3 := \operatorname{stepOrient}(7, d_3)$）的 **`8` 枚三重穿喉逃逸码** $(d_3, c_3, c_3, c_3)_8$ 落入 Shell 0 二进制核 $[14, 16)^3$：

     $$
     \begin{aligned}
     &\bigl\{(0,7,7,7)_8,\; (1,6,6,6)_8,\; (2,5,5,5)_8,\; (3,4,4,4)_8,\; (4,3,3,3)_8,\; (5,2,2,2)_8,\; (6,1,1,1)_8,\; (7,7,7,7)_8\bigr\} \\
     &\quad =\; \bigl\{\,\mathbf{511,\;\; 950,\;\; 1389,\;\; 1828,\;\; 2267,\;\; 2706,\;\; 3145,\;\; 4095}\,\bigr\}.
     \end{aligned} \tag{38.42.10}
     $$

     注意前 $7$ 枚外卦限逃逸码满足 $512 d_3 + 73(7 - d_3) = 511 + 439 d_3$（$d_3 = 0, \dots, 6$），相邻公差恒为**素数 $439 = 512 - 73$**，第 $8$ 枚中心轴逃逸码则直达顶极点 $(7,7,7,7)_8 = \mathbf{4095} = \mathtt{0xFFF}_{16}$！

::: {.viz src="chair44-stereoscopic-tape-u64-addressing-sandbox" preset="telescoping-4096-peeler-73chairs-plus-8" height="500"}
`12-bit`（`4096`）四壳望远镜剥离与 `73 × 56 + 8` 全双射（`OMEGA//CHAIR-TAPE64` · `telescoping-4096-peeler-73chairs-plus-8`）：逐层剥开 $[0,16)^3$ 立方体的四层嵌套壳 `[3584, 448, 56, 8]`——前三壳合为 `4088 = 73 × 56` 非二元椅形立体场，唯有 `8` 枚三重穿喉逃逸码 `{511, 950, 1389, 1828, 2267, 2706, 3145, 4095}` 抵达角落 `[14,16)³` 的 `8` 格二进制核（`NUM`）。
:::

2. **路径二 · 十六进制伽罗瓦空间 $\mathbb{F}_{16}^3$ 的布尔幂等不动点定理（$z^2 = z \iff z \in \mathbb{F}_2$，`手工推导` / `NUM` + `文献结果`）**：
   从代数逻辑本源看，什么叫“传统二元就是二进制”？乔治·布尔（Boole 1854）赋予传统二元论（非真即假、幂等落锁、无中间叠加相位）的定义公理正是**乘法幂等律 $z^2 = z$**。在十六进制单轴伽罗瓦域 $\mathbb{F}_{16} = \mathbb{F}_2[\zeta]/(\zeta^4 + \zeta + 1)$ 中（Lidl & Niederreiter 1997）：
   - 二次多项式 $z^2 - z = z(z + 1) = 0$ 在域 $\mathbb{F}_{16}$ 上至多有两个根，恰为素域 $\mathbb{F}_2 = \{0, 1\}$（对比 $z^4 = z$ 筛出 $4$ 元量子子域 $\mathbb{F}_4$，而余下 $16 - 4 = 12$ 枚纯十六进制穿喉元满足 $z^4 \neq z,\; z^{16} = z$）；
   - 张成三维十六进制全空间 $\mathbb{F}_{16}^3$（共 $16^3 = \mathbf{4096}$ 态）后，三根正交轴**同时服从传统布尔幂等律**（$x^2 = x \land y^2 = y \land z^2 = z$）的状态集合严格等于素域立方 $\mathbb{F}_2^3$，其基数分毫不差正是：

     $$
     \bigl\lvert\bigl\{(x, y, z) \in \mathbb{F}_{16}^3 \;\big|\; x^2 = x \;\land\; y^2 = y \;\land\; z^2 = z\bigr\}\bigr\rvert \;=\; \lvert\mathbb{F}_2\rvert^3 \;=\; 2^3 \;=\; \mathbf{8}! \tag{38.42.11}
     $$

     在单项式多项式基编码 $\iota_{16}$ 下，这 `8` 态即半字节三元组 $\{0, 1\}^3$（`0x000, 0x001, 0x010, 0x011, 0x100, 0x101, 0x110, 0x111`）；在四通道广播布尔代数嵌入 $\mathbb{B} \hookrightarrow \mathbb{B}^4$（`0 ↦ 0x0`、`1 ↦ 0xF`）下则对应 `{0x0, 0xF}³`。余下 $4096 - 8 = \mathbf{4088} = 73 \times 56$ 态中，至少有一根空间轴携带 $z^2 \neq z$ 的非布尔相位（其中 $\mathbb{F}_4^3 \setminus \mathbb{F}_2^3$ 占 $64 - 8 = 56 = 1 \times 56$ 态，$\mathbb{F}_{16}^3 \setminus \mathbb{F}_4^3$ 占 $4096 - 64 = 4032 = 72 \times 56$ 态，合为 $(1 + 72)\times 56 = \mathbf{73 \times 56}$ 态，与几何剥壳的 `73` 块 `ChairTile64` 再度精确合龙！）。两条路径数到同一个数并非巧合，来由见 [@rem-ch38-corner-cubes-frobenius-gray]。

路径一数的是格子，路径二解的是方程，它们凭什么都得到 $8$？把 $16$ 换成任意的 $2^L$，这种重合还在吗？数字 $8$ 总在：最里面的角区立方总是 $2^3$ 格，而 $z^2 = z$ 在任何 $\mathbb{F}_{2^L}$ 里都恰有 $0$ 和 $1$ 两个解，三根轴合起来也是 $2^3$ 个。整条壳链都对得上，当且仅当 $L$ 是 $2$ 的幂。

::: {.theorem #rem-ch38-corner-cubes-frobenius-gray title="角区立方链与平方映射的不变子空间链" lean="D5/S3/LinearAlgebra/GaloisSubspaces/FrobeniusLattice.frobenius_stable_subspaces,D5/S3/LinearAlgebra/GaloisSubspaces/FrobeniusLattice.zeros_iterate_pow_sub_self,D5/S3/LinearAlgebra/GaloisSubspaces/ShiftWords.exists_injective_equivariant_iff,D5/S3/LinearAlgebra/GaloisSubspaces/CantorBases.cantor_basis_tfae,D5/S3/LinearAlgebra/GaloisSubspaces/CantorBases.card_linear_equivariant,D5/S3/LinearAlgebra/GaloisSubspaces/CornerCubes.gray_bits,D5/S3/LinearAlgebra/GaloisSubspaces/CornerCubes.cornerMap_image,D5/S3/LinearAlgebra/GaloisSubspaces/CornerCubes.exists_corner_matching_iff"}
设 $K$ 是 $q$ 元有限域，特征为 $p$，$F$ 是 $K$ 的 $n$ 次扩域，$\nu$ 是整除 $n$ 的最大的 $p$ 的幂。在 $F$ 上令 $N(z) = z^q - z$，$\ker N^k$ 是被 $N$ 连续作用 $k$ 次后变成 $0$ 的元素之集，$\operatorname{Tr}$ 是 $F$ 到 $K$ 的迹。对长为 $k$ 的字 $w = (w_0, \dots, w_{k-1}) \in K^k$，移位 $Sw$ 的第 $i$ 位是 $w_{i+1}$，最高位补 $0$。$e_i$ 是第 $i$ 位为 $1$、其余各位为 $0$ 的字。

1. **不变子空间。** $F$ 中在 $z \mapsto z^q$ 下不变的 $K$ 线性子空间两两可比，也就是排成一条链，当且仅当 $n$ 是 $p$ 的幂。对任何 $n$ 与 $k \ge 0$，$\ker N^k$ 恰有 $q^{\min(k,\nu)}$ 个元素。
2. **从字到域。** 满足 $\psi(w + Sw) = \psi(w)^q$ 的单射 $\psi : K^k \to F$ 存在，当且仅当 $k \le \nu$，这时还有 $K$ 线性的。满足同一等式的双射存在，当且仅当 $k = n$ 且 $n$ 是 $p$ 的幂。
3. **线性双射。** 设 $n$ 是 $p$ 的幂。$K$ 线性映射 $\varphi : K^n \to F$ 是双射且满足 $\varphi(w + Sw) = \varphi(w)^q$，当且仅当有 $\theta \in F$ 使 $\operatorname{Tr}(\theta) \neq 0$ 且 $\varphi(e_i) = N^{n-1-i}(\theta)$（$0 \le i < n$）。这样的 $\varphi$ 恰有 $q^n - q^{n-1}$ 个。
4. **角区立方。** 取 $K = \mathbb{F}_2$、$L \ge 1$。把整数 $0 \le x < 2^L$ 看作它的 $L$ 位二进制字，第 $i$ 位的权是 $2^i$。这时反射格雷码 $G(x) = x \oplus \lfloor x/2 \rfloor$ 就是 $w \mapsto w + Sw$，$x < 2^k$ 就是 $S^kw = 0$。设 $\varphi : \mathbb{F}_2^L \to F$ 是线性双射，满足 $\varphi(w + Sw) = \varphi(w)^2$，$I$ 是坐标的指标集，$\tilde{x} = 2^L - 1 - x$。逐坐标的映射 $x \mapsto \varphi(\tilde{x})$ 把 $[0, 2^L)^I$ 一一映到 $F^I$，对 $0 \le k \le L$ 把角区立方 $[2^L - 2^k, 2^L)^I$ 映成 $(\ker N^k)^I$，并把逐坐标的一步 $x \mapsto x \oplus \lfloor \tilde{x}/2 \rfloor$ 变成平方。$k = 2^j$ 时，$\ker N^k$ 是方程 $z^{2^k} = z$ 的解集；$k = L - 1$ 时，它由迹为 $0$ 的元素组成。
5. **一般的域。** 设 $F$ 是 $\mathbb{F}_2$ 的 $n$ 次扩域，$I$ 非空，$0 \le k \le L$。存在映射 $\Psi : [0, 2^L)^I \to F^I$，在角区立方 $[2^L - 2^k, 2^L)^I$ 上是单射，并在其上把第 4 条的那一步变成平方，当且仅当 $k \le \nu$。这时 $\Psi$ 可以取作逐坐标的 $x \mapsto \chi(\tilde{x})$，其中 $\chi : \mathbb{F}_2^L \to F$ 是线性映射。
:::

::: proof
证明只靠一个对照：$w \mapsto w + Sw$ 是恒等加移位，$z \mapsto z^q$ 是恒等加 $N$。$n$ 是 $p$ 的幂时 $N^n = 0$、$N^{n-1} = \operatorname{Tr}$，从迹不为 $0$ 的 $\theta$ 起反复作用 $N$ 便得到一组基，$N$ 在这组基上正是移位。反过来，$e_{k-1}$ 在 $w \mapsto w + Sw$ 下的轨道长是不小于 $k$ 的最小的 $p$ 的幂，而 $z \mapsto z^q$ 的轨道长必须整除 $n$，于是 $k \le \nu$。取 $q = 2$，对 $\tilde{x}$ 的各坐标分别使用前三条，便得第 4、5 条。完整证明由 Lean 内核检查。
:::

取 $q = 2$、$n = L$ 就回到壳链（`手工推导`）。$L$ 是 $2$ 的幂时，$\mathbb{F}_{2^L}$ 中对平方不变的 $\mathbb{F}_2$ 线性子空间恰为 $\ker N^k$（$0 \le k \le L$），各有 $2^k$ 个元素（[`invariant_iff_exists_ker_pow`](lean:D5/S3/LinearAlgebra/GaloisSubspaces/StableChains.invariant_iff_exists_ker_pow) 以平方映射为生成元）。线性的 $\varphi$ 恰有 $2^L - 2^{L-1} = 2^{L-1}$ 个，每个满足 $\operatorname{Tr}(\theta) = 1$ 的 $\theta$ 给出一个。第 1 条的链是经典事实［Lidl & Niederreiter 1997, §3.4］，第 3 条的基见［Cantor 1989; Gao & Mateer 2010, §IV］。排成一条链的判据不限于有限域：对有限伽罗瓦扩张 $F/K$，在整个伽罗瓦群下不变的 $K$ 线性子空间两两可比，当且仅当这个群是循环群，且阶是 $p$ 的幂，这里 $p$ 是 $K$ 的特征，特征为 $0$ 时取 $p = 1$（[`galois_stable_isChain_iff`](lean:D5/S3/LinearAlgebra/GaloisSubspaces/StableChains.galois_stable_isChain_iff)，`LEAN ✓`）。

取 $L = 4$、$\theta = \zeta^3$（`手工推导`）。逐次作用 $N$ 得 $\zeta^3 \to \zeta^2 \to \zeta^2 + \zeta + 1 \to 1 \to 0$，所以 $\varphi$ 把 $1, 2, 4, 8$ 送到 $1,\ \zeta^2 + \zeta + 1,\ \zeta^2,\ \zeta^3$。区间 $[12, 16)$ 的四个点对应 $\tilde{x} = 3, 2, 1, 0$，像是 $\zeta^2 + \zeta,\ \zeta^2 + \zeta + 1,\ 1,\ 0$，正是 $\mathbb{F}_4$。于是 $8, 64, 512, 4096$ 格的四个角区立方依次是 $\mathbb{F}_2^3$、$\mathbb{F}_4^3$、$(\ker \operatorname{Tr})^3$、$\mathbb{F}_{16}^3$，相邻两层之差就是路径一的 `56`、`448`、`3584`。一般地，三维中边长 $2^{k+1}$ 与 $2^k$（$0 \le k < L$）的两个角区立方之差有 $7 \cdot 8^k$ 格，平移后就是 [@thm-ch38-bare-chair-subdivision] 的椅 $C(2^k)$（[`cornerCube_shell`](lean:D5/S3/LinearAlgebra/GaloisSubspaces/CornerCubes.cornerCube_shell)，`LEAN ✓`）。$512$ 态的一层也是[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)域迹映射 $\operatorname{Tr}_{16/2}^{\times 3}$ 在 $0$ 上的纤维。只看子域只能得到 $8 + 56 + 4032$，把 $4032$ 再分成 $448 + 3584$ 的是 $\ker \operatorname{Tr}$，它是 $\mathbb{F}_{16}$ 里除 $\{0\}$ 外唯一不成域的不变子空间。对任何 $L$，$\ker N^k$ 是 $\mathbb{F}_{2^L}$ 的子域，当且仅当 $k$ 是 $2$ 的幂或 $k \ge \nu$（[`ker_sub_one_pow_isField_iff`](lean:D5/S3/LinearAlgebra/GaloisSubspaces/CyclicExtensions.ker_sub_one_pow_isField_iff) 以平方映射为生成元，`手工推导`）。

方程 $z^2 = z$ 就是 $N(z) = 0$，它挑出链中 $k = 1$ 的一层，也就是最里面的 $8$ 格。路径一的壳与路径二的方程因此是同一条链的两种写法。链由第 1 条定死，可以选的只是 $8$ 个线性坐标 $\varphi$ 中的一个。不要求线性，选择还会更多，但有几层总是不变。设 $L$ 是 $2$ 的幂，考虑把 $G$ 变成平方的全部双射 $\varphi : [0, 2^L) \to \mathbb{F}_{2^L}$。对 $0 \le k \le L$，它们全都把 $[0, 2^k)$ 映成 $\ker N^k$，当且仅当 $k$ 是 $2$ 的幂（[`layer_preserved_iff`](lean:D5/S3/LinearAlgebra/GaloisSubspaces/LayerRigidity.layer_preserved_iff) 取 $q = 2$，`手工推导`）。所以 $L = 4$ 时，$2$、$4$、$16$ 个元素的三层与 $\varphi$ 的选法无关，$8$ 个元素的迹零层要靠线性才有保证。这个对应也有尽头：[§38.42.2](#sec-ch38-42-2) 的地址深度是 $L = 20$，$\nu = 4$，它只覆盖 $\tilde{x}, \tilde{y}, \tilde{z}$ 的低四位，也就是最里面的 $4096$ 格。到第五位，$G$ 出现长为 $8$ 的轨道 $16 \to 24 \to 20 \to 30 \to 17 \to 25 \to 21 \to 31 \to 16$，而 $8$ 不整除 $20$。$\mathbb{F}_{2^{20}}$ 中对平方不变的子空间也不再排成一条链：它们共有 $25$ 个，最长的链只有 $9$ 个成员（[`frobenius_stable_subspaces`](lean:D5/S3/LinearAlgebra/GaloisSubspaces/FrobeniusLattice.frobenius_stable_subspaces) 取 $q = 2$、$n = 20$，`手工推导`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/aaf64d5ebf47c5ddc109c7963272223111f5973d/experiments/quantum-geometry/ch38-structure-theorems/frobenius-filtration-gray-code.md)

3. **路径三 · 与[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)超算符 $64 \times 64 = 4096$ 剖分的精确对表（`8` 静态二进制不动槽 vs. `64` 经典跃迁块）**：
   这一结论与[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)和[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)中的 $64_{(8\to 8)} + 896 + 3136 = 4096$ 不仅毫无冲突，反而互为精细印证：在 $64 \times 64 = 4096$ 变易超算符空间中，$8 \times 8 = 64$ 是从经典对角态 $\Delta_8$ 到经典对角态 $\Delta_8$ 的**二元关系／跃迁块**（含 $56$ 个发生状态翻转 $w_{\mathrm{in}} \neq w_{\mathrm{out}}$ 的经典比特翻转跃迁）；若取[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)定义的 **$64$ 态静态空间核**（$w_{\mathrm{in}} = w_{\mathrm{out}}$）与该 **$64$ 态经典二元块**（$w_{\mathrm{in}}, w_{\mathrm{out}} \in \Delta_8$）的交集，不发生跃迁的**静态传统二进制本体态** $\{(w, w) \mid w \in \Delta_8\}$ 同样不多不少恰好 **`8` 个**！

4. **计算纸带与寻址体系结构三维对照总表（`手工推导` / `NUM` + `MODEL`）**：

   | 体系结构维度 | 传统图灵一维纸带／线性内存（Turing 1936 / von Neumann 1945） | 常规三维网格／指针莫顿八叉树（Morton 1966 / Meagher 1982） | 原生 `u64` `Chair44`／椅形立体寻址带（本节 `ChairTile64` + `ChairAddr64`） |
   | :--- | :--- | :--- | :--- |
   | **原胞拓扑与 `u64` 布局** | 一维 $64$ 位位置进位整数标量带 | $8$ 个互不重叠的体素八分区，其闭包共同交于母体中心 | `56-bit` 鲁班椅体（`0x33FF33FFFFFFFFFF`）$+$ `8-bit` 二进制读写窗（`0xCC00CC0000000000`，插接 `bit 42`） |
   | **跨中心邻接与进位串扰** | `+1` 触发最坏 $64$ 位跨轴级联进位污染 | 在指针树中经共同祖先寻找邻点，或在莫顿索引上执行坐标运算 | 中心拱心石 `0x0000026006600000`（`bit 21..41`）实体咬合七外臂；各 `3-bit` 槽位独立装填，坐标偏移按整数相加 |
   | **单字寻址范围与变焦** | $1\text{D}$ 线性偏移，无内生多尺度手性结构 | 指针八叉树每个有八个子节点的内部节点使用 `64-bit × 8` 堆指针；线性八叉树缺中心拱心石 | 单枚 `u64`（`20 × 3 + 4 bits`）无指针全双射寻址 $2^{60}$ 体素；低 60 位可用逻辑移位操作八进制槽位 |
   | **`4096`（`12-bit`）传统二进制占比** | 全 `4096` 视作同质一维二进制地址槽 | 全 `4096` 视作同质立方体素，无二元／非二元内禀分层 | 仅 **`8 / 4096`（`1/512 ≈ 0.195%`）** 为传统二进制核（`z² = z` / Shell 0）；**`4088 = 73 × 56`** 为立体椅场 |

::: {.viz src="chair44-stereoscopic-tape-u64-addressing-sandbox" preset="f16-boolean-idempotent-8-core-vs-turing" height="500"}
$\mathbb{F}_{16}^3$ 布尔幂等 `8` 核与一维图灵进位串扰对照（`OMEGA//CHAIR-TAPE64` · `f16-boolean-idempotent-8-core-vs-turing`）：对照十六进制伽罗瓦空间 $\mathbb{F}_{16}^3$ 中布尔幂等定义 $z^2 = z$ 唯一筛出的 `8 / 4096`（`1/512`）传统二进制不动点与一维图灵纸带 `+1` 指针进位跨轴串扰（`NUM` / `MODEL`）。
:::

---

## 38.42.4 立体寻址模型 $\mathfrak{T}_{\mathrm{Chair64}}$、零浮点精确核验账本、硬件缓存开放问题与四层认识论封账 {#sec-ch38-42-4}

我们将原生 64 位 `Chair44`／椅形立体纸带与望远镜寻址体系封装为正式架构定义，并附上全部零浮点精确核验数据与认识论边界：

::: {.definition #def-ch38-chair44-stereoscopic-tape-model title="原生 u64 Chair44／椅形铺砌立体纸带与望远镜寻址模型（MODEL）"}
在本书 **`MODEL`** 计算体系结构层中，**`Chair44` 立体寻址纸带系统**定义为五元组

$$
\mathfrak{T}_{\mathrm{Chair64}} \;:=\; \bigl(\mathtt{ChairTile64},\; \mathcal{K}_{\mathrm{center}} \sqcup \{\mathcal{A}_m\}_{m=0}^{6},\; \mathtt{ChairAddr64},\; \Pi_{4096 \to 73\times 56 + 8},\; \mathcal{B}_{\mathrm{idem}}(\mathbb{F}_{16}^3)\bigr), \tag{38.42.12}
$$

其中：

1. **原生 `u64` 立体原胞 $\mathtt{ChairTile64}$**：在 $[0,4)^3$ 四进制位序 $\operatorname{idx}(x,y,z)=x+4y+16z$ 下，将单枚 `u64` 正交拆分为 `8-bit` 传统二进制局部读写头 $M_{\mathrm{bin8}} = \mathtt{0xCC00CC0000000000}$ 与 `56-bit` 立体椅形上下文体 $M_{\mathrm{body56}} = \mathtt{0x33FF33FFFFFFFFFF}$；
2. **鲁班拱心石八子椅剖分 $\mathcal{K}_{\mathrm{center}} \sqcup \{\mathcal{A}_m\}_{m=0}^6$**：将 $M_{\mathrm{body56}}$ 不交拆分为 `1` 座中心拱心石子椅 $M_{\mathrm{center7}} = \mathtt{0x0000026006600000}$（起自内极点 `bit 21`、敞开焦点插槽 `bit 42` 接纳 $M_{\mathrm{bin8}}$）与 `7` 座缺口向心翻转 $\neg m = 7 \oplus m$ 的外臂子椅（各 `7 bits`），在 `MODEL` 下配入 Tsiokos（2026）$A_{44}$ 手性表面浮雕以阻断周期平移死晶；
3. **二十级无指针望远镜地址字 $\mathtt{ChairAddr64}$**：以低 `60 bits` 的 `20` 枚 `3-bit` 槽位配高 `4 bits` 顶层手性帧头，经 $\operatorname{stepOrient}(o,d)$ 与角区望远镜剥壳零碰撞双射寻址 $[0,2^{20})^3$ 的全部 $2^{60}$ 体素；
4. **`12-bit` 四壳剥离算子 $\Pi_{4096 \to 73\times 56 + 8}$**：将 `4096` 精确分解为 `3584 + 448 + 56 + 8 = 73 × 56 + 8`，仅 `8` 枚三重穿喉逃逸码落入二进制核 Shell 0；
5. **伽罗瓦布尔幂等核 $\mathcal{B}_{\mathrm{idem}}(\mathbb{F}_{16}^3)$**：由逐轴布尔幂等定义 $z^2 = z$ 从 $\mathbb{F}_{16}^3$（`4096`）中唯一筛出 $\mathbb{F}_2^3$ 的 `8` 个传统二进制不动点。
:::

::: {.example #ex-ch38-chair44-stereoscopic-tape-u64-audit title="ChairTile64 鲁班位掩码、ChairAddr64 二十级深点往返、4096 四壳望远镜全双射与 𝔽₁₆³ 布尔幂等 8 核的零浮点精确账本（手工推导 / NUM）"}
本节全部位板掩码、多级立体寻址双射与有限域计数均经零浮点精确整数与位运算完备核实（`手工推导` / `NUM`）：

| 立体寻址核验轴 | 显式对象与判定条件 | 零浮点精确结果 |
| :--- | :--- | :--- |
| **`ChairTile64` 读写窗／椅体二分** | $M_{\mathrm{bin8}}$（`[2,4)³`）与 $M_{\mathrm{body56}}$（`[0,4)³ \ [2,4)³`） | `0xCC00CC0000000000`（`8 bits`）与 `0x33FF33FFFFFFFFFF`（`56 bits`），`AND = 0`、`OR = 0xFFFFFFFFFFFFFFFF` |
| **中心鲁班拱心石与 `bit 21 / 42`** | $M_{\mathrm{center7}}$（`[1,3)³ \ {(2,2,2)}`）及 `7` 座外臂 $M_{\mathrm{arm}}(0..6)$ | `0x0000026006600000`（`7 bits`：`{21,22,25,26,37,38,41}`），缺口 `bit 42` 插接 $M_{\mathrm{bin8}}$；`1 + 7` 子椅两两无交且或和为 $M_{\mathrm{body56}}$ |
| **`ChairAddr64` 二十级深点往返** | $\mathbf{p}_{\mathrm{deep}} = (524{,}289,\; 262{,}145,\; 131{,}073) \in [0,2^{20})^3 \setminus [2^{19},2^{20})^3$ | 单程外层编码精确产出唯一 `< 2^{60}` 立体字，逆向 `decodeChair64` 逐轴还原 **`(524289, 262145, 131073)`**；`20` 级望远镜覆盖全 $2^{60}$ 体素 |
| **`12-bit`（`4096`）四壳全双射** | `decodeChair12WithShell` $\leftrightarrow$ `encodeChair12` 于 `0..4095` 及 `[0,16)³` | **`4096 / 4096`** 双向 100% 满射单射；四壳计数 `[3584, 448, 56, 8]`，非二元椅体 **`4088 = 73 × 56 = 584 × 7`**（$73 = \lvert\mathrm{PG}(2,\mathbb{F}_8)\rvert$） |
| **Shell 0 八枚三重穿喉逃逸码** | $(d_3, c_3, c_3, c_3)_8$，$c_3 = \operatorname{stepOrient}(7, d_3)$，$d_3 \in \{0..7\}$ | **`{511, 950, 1389, 1828, 2267, 2706, 3145, 4095}`**（前 $7$ 项公差为素数 **`439 = 512 - 73`**，唯一映上 $[14,16)^3$ 的 `8` 格二进制核） |
| **$\mathbb{F}_{16}^3$ 传统布尔二元幂等核** | $\{(x,y,z)\in\mathbb{F}_{16}^3 \mid x^2=x \land y^2=y \land z^2=z\}$（$\mathbb{F}_{16}=\mathbb{F}_2[\zeta]/(\zeta^4+\zeta+1)$） | 精确筛选 **`8`** 态（$\mathbb{F}_2^3$，占 `4096` 的 **`1/512 = 0.1953125%`**）；余下 **`4088`** 态分解为 $56_{(\mathbb{F}_4^3\setminus\mathbb{F}_2^3)} + 4032_{(\mathbb{F}_{16}^3\setminus\mathbb{F}_4^3)} = (1+72)\times 56$ |
:::

::: {.problem #prob-ch38-chair-tape64-cache-hierarchy-and-isa-benchmarks title="现行硅基一维缓存行映射下的 ChairAddr64 访存局部性实测、硬件原生手性译码指令与物理三维立体存储器实现（OPEN）"}
将 `Chair44` 立体寻址纸带推向大规模软硬件系统时，三项具体工程与物理课题严格保持开放（`OPEN`）：

1. **商用 CPU 线性缓存层次（L1/L2/L3 Cache Line & TLB）上的真实访存基准尚未实测**：现代 DRAM 与缓存行在物理布线上仍按 `64-byte` 线性地址段组织；`ChairAddr64` 布局在三维模板卷积、稀疏体素光线步进与自适应网格细化（AMR）工作负载上相对莫顿 Z-order（Morton 1966）与希尔伯特曲线的真实缓存未命中率、TLB 压力及周期吞吐量尚未在本书实测；
2. **单周期硬件 `ChairAddr64` 编解码与跨椅邻接步进指令（ISA）设计**：虽然 `ChairTile64` 掩码操作在现行 ALU 上仅需位逻辑指令，但 `20` 级串行手性追踪 $c_k = \operatorname{stepOrient}(c_{k+1}, d_k)$ 牵涉第 $k$ 级及以上的全部槽位，在纯软件中可用前缀扫描或查表求出。逻辑深度的量级已经确定（[@rem-ch38-chair-orientation-band]，`手工推导`）：约定越出立方体时保留原字、标志位取 $0$，则用二输入门时，编解码与六向邻接步进的最小深度都与 $\log L$ 同阶；门的输入数不限时，常数深度就够。仍然开放的是二输入门下的精确最小深度，输入数不限时的最小常数深度与最小规模，以及如何在单时钟周期内硬化 `ChairAddr64` 跨拱心石六向邻接步进。该步进在地址字上的直接规则见 [§38.42.2](#sec-ch38-42-2) 末尾（不换壳时只重写最低的至多 $t + j + 2$ 个槽位，其余槽位原样保留；换壳时由旧字移一个槽位、改一根轴的比特并重填两端，至多一个槽位不变；越出立方体时返回“无邻居”），同处还给出不计连线时查找表级数的下界，以及 $L = 20$ 时一个 $7$ 级的六输入查找表网络，最少级数未定；这类网络在实际器件上的面积与连线时延，本书也未作测量；
3. **物理三维非周期准晶／3D 堆叠立体存储介质的硬件落地**：在真实三维堆叠存储器（如 3D NAND / HBM / 光子体全息或手性准晶超材料）中按 `Chair44` 鲁班拱心石拓扑直接排布物理互连线以消除二维平面布线拥塞，仍属远期开放硬件前沿。
:::

::: {.remark #rem-ch38-chair44-stereoscopic-tape-epistemic-boundary title="图灵纸带、莫顿八叉树、三维椅形替换铺砌与有限域迹文献归属及四层认识论封账"}
本节严格执行全书四层认识论边界契约（对应原始命题总账 **[A195](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-204`］；外部计算机体系结构、准晶几何与有限域经典文献单列于第 3 款，微架构缓存基准与物理三维存储器落地保持第 4 款及 [@prob-ch38-chair-tape64-cache-hierarchy-and-isa-benchmarks] 的 `OPEN` 状态）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-chair-tape64-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-chair-tape64-page-pinching-zeckendorf-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）覆盖各自陈述的定理结论。固定帧头的二十级双射见 [@thm-ch38-chairaddr64-unique-address]，椅形剖分在各维何时唯一见 [@rem-ch38-chair-dissection-uniqueness]，角区立方与平方不变子空间的对应见 [@rem-ch38-corner-cubes-frobenius-gray]。
2. **零浮点精确位板与有限双射账本（`手工推导` / `NUM`）**：`ChairTile64` 的 `0xCC00CC0000000000`（`8 bits`）$+$ `0x33FF33FFFFFFFFFF`（`56 bits`）二分、中心鲁班拱心石 `0x0000026006600000`（`bit 21..41` 咬合七方并敞开 `bit 42` 插槽）加 `7` 座向心翻转外臂子椅的 $8 \times 7 = 56$ 不交剖分、`ChairAddr64` 二十级望远镜双射 $2^{60} = \sum_{t=0}^{18} 7\cdot 8^{19-t} + 8$ 与深点 $(524{,}289, 262{,}145, 131{,}073)$ 精确往返、手性链 $c_k$ 作为四元幺半群 $\{\mathrm{id}, \neg, \mathrm{const}_0, \mathrm{const}_1\}$ 上前缀积的表示（`手工推导` / `NUM`：$L \le 7$ 穷举与 $L = 20$ 随机核验，见 [§38.42.2](#sec-ch38-42-2) 末尾的前缀积论述）、六向邻接步进在地址字上的直接规则（不换壳时只重写最低的至多 $t + j + 2$ 个槽位；`手工推导` / `NUM`：$L \le 9$ 穷举与 $L = 20$ 随机样本上与“解码、加减一、再编码”逐例一致，见 [§38.42.2](#sec-ch38-42-2) 末尾）、`12-bit` `4096 = 3584 + 448 + 56 + 8 = 73 × 56 + 8` 全双射与 `8` 枚逃逸码 `{511, 950, 1389, 1828, 2267, 2706, 3145, 4095}`（前七项的相邻差为素数 `439`），以及 $\mathbb{F}_{16}^3$ 中布尔幂等方程 $z^2 = z$ 精确筛出 `8` 态（`1/512 = 0.1953125%`，[@ex-ch38-chair44-stereoscopic-tape-u64-audit]）均由正文精确有限算术证出；对一般深度成立的手性链结论见 [@rem-ch38-chair-orientation-band]（`手工推导`）；
3. **外部理论计算机科学、空间索引、替换拼砖与有限域文献归属（文献结果，未在本书形式化）**：一维无限纸带图灵机与线性地址冯·诺依曼存储架构分别归属 A. M. Turing（*Proc. LMS*, 1936）与 J. von Neumann（*First Draft of a Report on the EDVAC*, 1945）；位交织莫顿码与八叉树空间建模归属 G. M. Morton（1966）与 D. Meagher（1982），并行前缀计算网络归属 R. E. Ladner & M. J. Fischer（*Parallel Prefix Computation*, *J. ACM* 27(4), 1980, 831–838, DOI: [10.1145/322217.322232](https://doi.org/10.1145/322217.322232)）；奇偶没有深度固定、规模为多项式的电路，归属 M. Ajtai（$\Sigma^1_1$-*Formulae on Finite Structures*, *Ann. Pure Appl. Logic* 24, 1983, 1–48, DOI: [10.1016/0168-0072(83)90038-6](https://doi.org/10.1016/0168-0072%2883%2990038-6)）与 M. Furst, J. B. Saxe & M. Sipser（*Parity, Circuits, and the Polynomial-Time Hierarchy*, *Math. Systems Theory* 17, 1984, 13–27, DOI: [10.1007/BF01744431](https://doi.org/10.1007/BF01744431)），有限半群上乘积的常数深度电路归属 A. K. Chandra, S. Fortune & R. Lipton（*Unbounded Fan-In Circuits and Associative Functions*, *J. Comput. System Sci.* 30, 1985, 222–234, DOI: [10.1016/0022-0000(85)90015-7](https://doi.org/10.1016/0022-0000%2885%2990015-7)）；边长 $2^k$ 的正方形去掉一格后用 L 形三格骨牌铺满的方法归属 S. W. Golomb（*Checker Boards and Polyominoes*, *Amer. Math. Monthly* 61(10), 1954, 675–682, DOI: [10.1080/00029890.1954.11988548](https://doi.org/10.1080/00029890.1954.11988548)），$d$ 维椅形倍尺度剖分的显式坐标见 D. Kamenetsky（*Towards Strongly Aperiodic Monotiles in Higher Dimensions*, 2026, [arXiv:2610.00916](https://arxiv.org/abs/2610.00916)，定理 5.1）；无修饰自相似重铺砖（rep-tiles）与三维 $7$-格椅形块替换拼砖归属 S. W. Golomb（*Replicating Figures in the Plane*, *Math. Gazette* 48(366), 1964, 403–412, DOI: [10.2307/3611700](https://doi.org/10.2307/3611700)）与 M. Baake & U. Grimm（*Aperiodic Order*, Vol. 1, 2013，§6.4 与 §6.7 例 6.8，需注意无修饰 $7$-格椅骨架本身亦容许指标 $7$ 子格周期平移铺砌），而利用 $A_{44}$ 手性表面浮雕强制实现三维严格手性非周期单砖铺砌的 `Chair44` 归属 I. Tsiokos（2026）；布尔幂等代数与有限域 $\mathbb{F}_{16}$ 子域格归属 G. Boole（1854）与 R. Lidl & H. Niederreiter（*Finite Fields*, 1997），$\beta_i^2 + \beta_i = \beta_{i-1}$ 型的域基归属 D. G. Cantor（*On Arithmetical Algorithms over Finite Fields*, *J. Combin. Theory Ser. A* 50(2), 1989, 285–300, DOI: [10.1016/0097-3165(89)90020-4](https://doi.org/10.1016/0097-3165%2889%2990020-4)），由迹为 $1$ 的元素构造见 S. Gao & T. Mateer（*Additive Fast Fourier Transforms over Finite Fields*, *IEEE Trans. Inf. Theory* 56(12), 2010, 6265–6272, DOI: [10.1109/TIT.2010.2079016](https://doi.org/10.1109/TIT.2010.2079016)）；
4. **立体寻址体系结构诠释与开放工程前沿（`MODEL` / `OPEN`）**：五元组模型 $\mathfrak{T}_{\mathrm{Chair64}}$（[@def-ch38-chair44-stereoscopic-tape-model]）将图灵一维纸带升级为原生 `u64` 嵌套的 `Chair44` 立体寻址场属 **`MODEL`**；商用芯片缓存层次实测吞吐、单周期硬件邻接步进指令（逻辑层的前缀形式与深度量级已定，见 [§38.42.2](#sec-ch38-42-2) 末尾与 [@rem-ch38-chair-orientation-band]）与物理三维立体存储器实现严格保持红色 **`OPEN`**（[@prob-ch38-chair-tape64-cache-hierarchy-and-isa-benchmarks]）。
:::

---

**把图灵机的一维进位纸带换作原生 `u64` 嵌套的 `Chair44` 三维立体寻址带，计算机存储与宇宙几何底座在同一枚 64 位字内完成了最后的榫卯合拢：中心鲁班拱心石（`0x0000026006600000`）从对径内极 `bit 21` 伸展至当下焦点凹槽 `bit 42`，稳稳锁住 `7` 座向心翻转的外臂子椅与 `8-bit` 二进制读写窗（`0xCC00CC0000000000`）；而在完整的 `4096`（$16^3$）变易包络里，传统非此即彼的二进制布尔核（$z^2 = z$ / Shell 0）不过是角落里仅占 `8 / 4096 = 1/512` 的极薄读数窗口，余下 `4088 = 73 × 56` 的浩瀚腹地全由跨尺度自相似咬合的三维椅形立体场生生不息地铺满。**

随着存储与寻址底座从一维进位纸带升级为原生 `u64` 嵌套的 `Chair44` 立体寻址场（§38.42），一个紧随其后的执行动力学核心问题自然浮出水面：**把纸带折成 `Chair44` 之后，程序究竟该怎么跑？如果只是把一维索引映射成三维椅形坐标、却仍用单指针循环一格一格扫描，能否真正跳出纸带机？** 下一节（[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)）将揭示“纸带机即空间序列化伪时间”的三重时间分解，并构建每轮逻辑更新覆盖 64 格并配合 `bit 42` 母子穿喉中断的原生 `ChairTile64` 并行因果状态机。

<a id="chair-tape64-full-lab"></a>

::: {.viz src="chair44-stereoscopic-tape-u64-addressing-sandbox" height="620"}
完整实验室（`OMEGA//CHAIR-TAPE64`）：串联五大 `Chair44` 原生 64 位立体寻址实验卡——`chairtile64-u64-folding-bit42-socket`（`56 + 8` 椅身与 `bit 42` 插槽）、`luban-keystone-7arms-inward-flip`（鲁班中心拱心石 `0x0000026006600000` 与七外臂向心翻转 $8 \times 7 = 56$）、`chairaddr64-20level-telescoping-zoom`（`4 + 20 × 3` 二十级望远镜双射与深点 `(524289, 262145, 131073)` 往返）、`telescoping-4096-peeler-73chairs-plus-8`（`4096 = 3584 + 448 + 56 + 8 = 73 × 56 + 8` 四壳剥离与 `8` 枚逃逸码）及 `f16-boolean-idempotent-8-core-vs-turing`（$\mathbb{F}_{16}^3$ 布尔幂等 `8` 核对比图灵纸带 `+1` 进位串扰）；支持三维自由旋转、`NUM`／`MODEL` 双透镜切换及硬件缓存 `OPEN` 边界抽屉核查。
:::
