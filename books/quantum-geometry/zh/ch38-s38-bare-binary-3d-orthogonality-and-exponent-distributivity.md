# 38.38 褪去 8、64、4096 的十进制投影：裸二元 2³ 与三维正交分配律 (A × B)³ ≅ A³ × B³ {#sec-ch38-bare-binary-3d-orthogonality-and-exponent-distributivity}

> “其实应该没有8 64 4096, 应该全部都是裸的2^3, (2\*2)^3 = 2^3 \* 2^3, (2^3\*2)^3 = 2^3^3\* 2^3 , 这些乘后的数字把结构都投影没了. 分析下来, 可以看到, 无非就是二元与三维正交的组合”

前五节（[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)–[§38.37](ch38-s37-dualism-as-4096-projection-spacetime-visible-dark-and-fourfold-logic.md)）借着数基塔 $(8, 64, 4096)$、$42$、$512$ 与 $\mathtt{0xAAA}_{16} = 2730$ 展开了三级平方闭环、单侧克莱因瓶、衔尾降秩与二元论投影的全景。行到这里，题记直接把“数字迷雾”也剥得干干净净：**将 $(2^3),\; (2\times 2)^3,\; (2^3\times 2)^3$ 乘开只保留扁平十进制基数 `8`、`64`、`4096`（并在其上套用一维整数标量算术、在跨轴进位处诱发串扰）是一次抹除张量括号边界并引入进位串扰的投影**（注：按题记上下文 $(2^3\times 2)^3 = (2^3)^3 \times 2^3$，记法 `2^3^3` 指左结合幂 $(2^3)^3 = 512$ 而非右结合指数塔 $2^{(3^3)} = 2^{27}$）。一旦拒绝只看乘开后的标量基数、退回未展平的裸代数载体，整座体系的层级构造便只需两枚最朴素的原语——**二元区分 $\mathbf{2} = \{0, 1\}$** 与 **三维正交 $(\cdot)^3$**——配笛卡尔闭范畴中一条零算术的纯连线同构律 $(A \times B)^3 \cong A^3 \times B^3$（并在裸原砖 $\mathbf{2}^3 = \mathbb{F}_2^3$ 内部承载无进位的 $\mathbb{F}_2$ 纯布尔叉积）！

全节严格恪守四层认识论契约：本节 $8$ 项零公理定理组（蓝色 **`LEAN ✓ · 无公理`**）与 $14$ 项通用冻结定理组（组级绿色 **`LEAN ✓`**）精确对应本版锁文件解析出的冻结提交；展平位权编码 $\operatorname{flat}_8$ 本身虽双射可逆，但在其上施加一维整数标量加法 $+1$ 一旦跨轴进位便诱发跨轴进位串扰（`1 + 1 = 2` 将纯 $X$ 轴状态串入 $Y$ 轴，而 `0 + 1 = 1` 不跨轴；对比裸 $\mathbf{2}^3$ 局部翻转 $\operatorname{flip}_X$ 或打包字按位异或 `n ^ 1`）、$\mathbb{F}_2^3$ 上用 $\mathbb{F}_2$ 布尔域运算（$\oplus, \cdot$）构造的无进位纯布尔叉积的基闭合与自湮灭（并严明特征 $2$ 下的对称性 $a\times b = b\times a$ 区别于 $\mathbb{R}^3$ 带符号反对称）、零算术纯连线分配同构 $\operatorname{unzip}_3 / \operatorname{zip}_3$ 在二阶 $64/64$ 枚基算符索引对与三阶 $4096/4096$ 元组上的双侧逆恒等、免除法的三阶右投影均匀纤维 $\lvert(\mathbf{2}^3)^3\rvert = 512$（在 [§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md) 单项基域解码 $\iota_{16}$ 下与域迹逐位重合）以及 $42, 21, 2730, 1365$ 作为各向同性交替二元模式的十进制残影均由正文直接代数推导与零浮点显式见证证出（标为 **`手工推导` / `NUM`**）；将物理层级塔、经典—量子基索引分裂及粗粒化归元重释为“单一裸砖 $\mathbf{2}^3$ 的 $1, 2, 4$ 份纯连线重排”的五元综合架构标为 **`MODEL`**；笛卡尔闭范畴指数律与特征 $2$ 李代数及维度几何文献单列为 **`文献结果`**；从无符号特征 $2$ 裸布线 $\mathbf{2}^3$ 正则抬升出带符号非阿贝尔连续规范群、洛伦兹度规与动力学作用量的桥梁严格保持 **`OPEN`**。

---

## 38.38.1 八项零公理内核锚点与“乘开数字”为何销毁结构：跨轴进位串扰与裸 2³ 纯布尔正交架 {#sec-ch38-38-1}

为本节确立零公理形式基石，我们沿用本版锁文件官方声明级公理列表严格为空集（`[]`）的八项核心定理（整体佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章），涵盖劳维尔自应用逃逸包、三槽射流三次幂零截断与腰点展开、模五分裂秩一外积与反向生成元零积刻画、赫维茨十二核模方恒四、正交半步三射线格拉姆行列式与四面体镜面方差读出律：

::: {.theorem #thm-ch38-bare-binary-3d-omega-axiom-free-anchors title="劳维尔自应用逃逸包、二阶射流三次归零与腰点、模五秩一外积与零积刻画、赫维茨十二核与正交三射线余量及四面体镜面方差读出律零公理定理组" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Geometry/UnitQuaternions/TetrahedralMirrorVariance.mirror_variance_law"}
在本版锁文件解析出的提交所钉零公理内核中，以下八项声明（官方声明公理列表均为空集 `[]`）同时成立：

1. **劳维尔自应用对角展开、逃逸等价、无不动点映射普遍逃逸与二元捕获见证**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：对任意映射 $f : Y \to Y$ 与双参数表 $g : A \to A \to Y$，逐点满足 $\operatorname{diagonal}(f, g)(a) = f(g(a, a))$，$\operatorname{IsEscaped}(f, g) \iff \operatorname{diagonal}(f, g) \notin \operatorname{range}(g)$；若 $\forall y,\; f(y) \neq y$ 则对一切 $g$ 皆逃逸，而存在一个布尔自映射与单元素索引布尔目录的组合不发生逃逸；
2. **有理二阶射流三次幂零截断与自指腰点展开**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：步元三次乘积 $(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$，且有理折叠度规在腰点 $1$ 处精确满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
3. **模五分裂矩阵非零秩一外积分解与反向生成元乘积归零充要刻画**（[`mod_five_rank_one`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)）：对每一枚赫维茨生成元 $g$，模 $5$ 分裂二阶矩阵满足非零秩一外积分解；对任意两枚生成元 $g, h$，其分裂矩阵乘积为零当且仅当二者互为相反生成元；
4. **赫维茨十二核加倍模方恒四、正交半步三射线格拉姆行列式余量 $\frac{1}{4}$ 与四面体镜面通道方差读出一致律**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`mirror_variance_law`](lean:D5/S3/Geometry/UnitQuaternions/TetrahedralMirrorVariance.mirror_variance_law)）：每一枚 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 4`；指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价；五种四面体镜面通道 `s : Channel` 皆严格满足读出一致谓词 `Agrees s (readout s)`。
:::

::: proof
第 1 款展开对角映射与值域定义并以反证法结合 `Bool`/`Unit` 常值表见证证出；第 2、4 款在整数交叉相乘等价关系与五通道整多项式正规形下直接化简证出；第 3 款对有限赫维茨生成元集逐枚验算模 $5$ 分裂二阶矩阵外积与相反对乘积归零充要条件证毕。完整证明由 Lean 内核检查。
:::

依托上述零公理锚点（其中 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 给出指定半步三元组的归一化格拉姆行列式恰为 $\frac{1}{4}$，三条射线因而不退化，[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package) 在无额外公理下给出 `Bool` 二元骨架对角行为），我们首先正面剖析题记的第一句断语：**为什么把 $2^3,\; (2\times 2)^3,\; (2^3\times 2)^3$ 乘开写成十进制标量 `8`、`64`、`4096`，就会把底层结构“投影没了”？**（下述进位串扰、因子歧义与 $\mathbb{F}_2^3$ 纯布尔叉积核算均属 **`手工推导` / `NUM`**，其本体论去魅诠释属 **`MODEL`**）：

1. **遗忘因子括号与一维标量加法 $+1$ 诱发的“跨轴进位串扰”（`手工推导` / `NUM`）**：
   设最小二元区分集为 $\mathbf{2} := \{0, 1\} \cong \mathbb{F}_2$，三维正交构造子为 $\operatorname{Ortho}_3(A) := A \times A \times A = A^3$（记分量有序三元组为 $(x, y, z)$）。在**未乘开的裸原砖 $\mathbf{2}^3 = \{0, 1\}_X \times \{0, 1\}_Y \times \{0, 1\}_Z$** 中，三根轴严格正交解耦——对 $X$ 轴施加局部二元翻转 $\operatorname{flip}_X(x, y, z) := (x \oplus 1, y, z)$，作用在纯 $X$ 轴基元 $e_X = (1, 0, 0)$ 上得 $(0, 0, 0)$，$Y$ 轴与 $Z$ 轴读数严格纹丝不动（$y = 0,\; z = 0$）。需严格区分**双射位权编码本身**与**一维整数标量算术**：位权打包映射 $\operatorname{flat}_8(x, y, z) := x + 2y + 4z \in \{0,\dots,7\}$ 自身是无损双射（`1` 唯一解码回 $(1,0,0)$，且在打包字上直接做按位异或 $n \oplus 1$ 仍保持零串扰的 $X$ 轴翻转 $1 \mapsto 0$）；真正击穿正交隔离壁的，是遗忘三维因子结构后，在扁平标量区间 $\{0,\dots,7\}$ 上套用**一维整数加法 $+1$** 触发的**进位（Carry）**：

   $$
   \operatorname{flat}_8(e_X) = 1 \;\xrightarrow{\;+1\;}\; 2 \;=\; \operatorname{flat}_8(e_Y),\qquad
   \operatorname{flat}_8(1, 1, 0) = 3 \;\xrightarrow{\;+1\;}\; 4 \;=\; \operatorname{flat}_8(e_Z)! \tag{38.38.1}
   $$

   仅仅执行一次一维标量 $+1$，状态就从纯 $X$ 轴凭空跳到了纯 $Y$ 轴（$(1,0,0) \mapsto (0,1,0)$），在 $3 + 1 = 4$ 处更一口气同时翻转了 $X, Y, Z$ 三根原本毫不相干的正交轴！更精确地说，当 $n \ge 2$ 时，$n$ 位字上的加法 $v \mapsto v + c \pmod{2^n}$（$0 \le c < 2^n$）是 $\mathbb{F}_2$-仿射映射当且仅当 $2^{n-2} \mid c$（[`add_const_affine_iff`](lean:D5/S1/Digit/ConstantAdditionAffinity.add_const_affine_iff)，`LEAN ✓`），是按位异或平移当且仅当 $c \in \{0, 2^{n-1}\}$（[`add_const_eq_xor_iff`](lean:D5/S1/Digit/ConstantAdditionAffinity.add_const_eq_xor_iff)，`LEAN ✓`）。理由如下：若 $2^{n-2} \mid c$，只有最高两位改变，且改变是仿射的；若 $c$ 的最低非零位是第 $k \le n-3$ 位（位号从 $0$ 起），则 $v + c$ 在 $v = 0,\, 2^k,\, 2^{k+1},\, 2^k + 2^{k+1}$ 处的四个值按位异或后第 $k+2$ 位为 $1$，而仿射映射的这一异或恒为 $0$；至于平移，它在 $v = 0$ 处的值只能是 $c$，但只要 $c$ 含第 $k < n-1$ 位，$v = 2^k$ 处就有进位，$v + c \ne v \oplus c$。一般地（关于代数次数的论断为 `手工推导`，其差分形式由下文所引定理验证），设 $c \ne 0$ 的最低非零位为第 $k$ 位，则 $v + c$ 的第 $i$ 位（$0 \le i \le n-1$）作为 $v$ 各位 $v_0, \dots, v_{n-1}$ 的布尔函数，代数次数恰为 $\max(1, i-k)$：该位等于 $v_i \oplus c_i$ 再异或进入第 $i$ 位的进位；$i \le k$ 时没有进位，$i > k$ 时进位只依赖 $v_k, \dots, v_{i-1}$ 这 $i-k$ 位，且在它们的 $2^{i-k}$ 种取值中恰有 $c'$ 种产生进位，$c'$ 是 $c$ 的第 $k$ 至 $i-1$ 位所成的奇数；而一个 $m$ 元布尔函数的代数正规形中 $m$ 个变量之积的系数等于它取值为 $1$ 的点数的奇偶，所以单项式 $v_k v_{k+1} \cdots v_{i-1}$ 的系数为 $1$，$i \ge k+2$ 时它是该位唯一的最高次项。于是整个加法的代数次数为 $\max(1, n-1-k)$（$c = 0$ 时为 $1$）；因为每做一次按位异或差分 $f(v) \oplus f(v \oplus u)$ 次数至少降一，而沿互不相同的坐标方向 $j_1, \dots, j_r$ 的 $r$ 阶差分在 $v = 0$ 处的值就是单项式 $v_{j_1} \cdots v_{j_r}$ 的系数，所以对每个 $d \ge 1$，次数不超过 $d$、所有 $d+1$ 阶差分恒为零与 $2^{n-1-d} \mid c$（$d \ge n-1$ 时约定这一条恒成立）三者等价，$d = 1$ 的四点异或就是上面的仿射判据。其中后两者的等价对一切字长 $n$、常数 $c$ 与 $d \ge 1$ 成立，并可逐位陈述：第 $i$ 位的所有 $d+1$ 阶差分恒为零当且仅当 $2^{i-d} \mid c$（$d \ge i$ 时恒成立），而第 $i$ 位的一阶差分总不全为零（[`add_const_xorDiff_iff`](lean:D5/S1/Digit/ConstantAdditionDegree.add_const_xorDiff_iff)，`LEAN ✓`）。最高次项也有差分形式：$k < i \le n-1$ 时，第 $i$ 位沿坐标方向 $k, k+1, \dots, i-1$ 的 $i-k$ 阶差分在每个 $v$ 处都等于 $1$；若 $i \ge k+2$，沿任何另一组 $i-k$ 个坐标方向（可重复，不计次序）的差分恒为 $0$（[`add_const_top_cube`](lean:D5/S1/Digit/ConstantAdditionDegree.add_const_top_cube)，`LEAN ✓`）。这一次数也可由各位代数正规形的闭式直接读出（文献结果，未在本书形式化：A. Braeken、I. Semaev，*The ANF of the Composition of Addition and Multiplication mod $2^n$ with a Boolean Function*，FSE 2005，LNCS 3557，Springer，2005，第 112–125 页，定理 1 与注 1，[10.1007/11502760_8](https://doi.org/10.1007/11502760_8)）。经 $\operatorname{flat}_8$ 解码，模 $8$ 的 $+1$ 就是 $(x, y, z) \mapsto (x \oplus 1,\; y \oplus x,\; z \oplus xy)$（`手工推导`），$Z$ 轴上的二次项 $xy$ 使它不是仿射映射，因而更不是轴向翻转的复合。同理，若只保留已经乘开的十进制基数 `4096` 而丢弃编码约定与张量括号边界——单凭基数 `4096` 根本无法区分它是一维长带 $4096^1$、十二维散点超立方 $2^{12}$、二阶平方 $64^2$、三轴十六态 $16^3$，还是嵌套正交骨架 $(2^3 \times 2)^3 \cong (2^3)^3 \times 2^3$。

   更一般地，对两条不同坐标轴，各自只读写本轴的两个更新可交换，每次更新保持其余坐标不变。例如令 $U_i^f(x)$ 把坐标 $i$ 改成 $f(x_i)$，则当 $i\ne j$ 时 $U_i^f U_j^g(x)=U_j^g U_i^f(x)$。钉版 Mathlib 的 `Function.update_comm` 证明两个不同坐标的替换可交换。更新值 $f(x_i)$ 和 $g(x_j)$ 各自只依赖本轴，由另一轴的更新保持不变。 [钉版坐标替换定理](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Function/Basic.lean#L783)

::: {.viz src="bare-binary-3d-orthogonality-wiring-sandbox" preset="carry-crosstalk" height="500"}
交互三维视图（`OMEGA//BARE-2CUBED`）：对比裸 $\mathbf{2}^3$ 上无进位的局部翻转 $\operatorname{flip}_X$（`n ^ 1`）与展平标量 $\operatorname{flat}_8$ 上的一维加法 $+1$（跨轴进位引发 `1 + 1 = 2` 跳入 $Y$、`3 + 1 = 4` 跳入 $Z$）。点击舞台示例芯片可切换输入，打开完整实验室可自由调参并查看实时读数与 `MODEL` 透镜。
:::

2. **裸原砖 $\mathbf{2}^3 = \mathbb{F}_2^3$ 上的无进位 $\mathbb{F}_2$ 纯布尔叉积与特征 $2$ 精确边界（`手工推导` / `NUM`）**：
   为什么底层原语恰好是 **二元 `2`** 配 **三维正交 `^3`**？因为若底数退化为 `1`，则 $1^3 = 1$ 丧失一切状态对比；而唯有在正整数维度 $d = 3$ 处，两两正交坐标平面数 $\binom{d}{2} = \frac{d(d-1)}{2}$ 与坐标轴数 $d$ 严格相等（$\frac{d(d-1)}{2} = d \iff d = 3$，呼应[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)）。直接在裸 $\mathbf{2}^3 = \mathbb{F}_2^3$ 上用有限域 $\mathbb{F}_2$ 的加法（逻辑异或 $\oplus$）与乘法（逻辑与 $\cdot$）——不含任何跨位整数进位或整数除法，但严格属于 $\mathbb{F}_2$ 双线性布尔运算而非纯坐标重连线——定义**纯布尔叉积**：

   $$
   \mathbf{a} \times_{\mathbb{F}_2} \mathbf{b} \;:=\; \bigl(a_y b_z \oplus a_z b_y,\;\; a_z b_x \oplus a_x b_z,\;\; a_x b_y \oplus a_y b_x\bigr) \;\in\; \mathbf{2}^3. \tag{38.38.2}
   $$

   钉版 Mathlib 把三维叉积定义为任意交换环上的双线性映射。`cross_apply` 给出三个分量的减法公式。在 $\mathbb F_2$ 中由 `CharTwo.neg_eq` 得 $-t=t$，因此该定义给出式（38.38.2）的三个异或分量。交错性与雅可比恒等式分别是 `cross_self` 与 `jacobi_cross` 的特例。后者的循环和是右嵌套的，利用特征二下的交换对称性并重排循环项，即得下文的左嵌套形式。下面再按本节的轴顺序写出循环和非结合性的具体证据。 [双线性定义与分量](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/CrossProduct.lean#L46-L64) · [交错性](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/CrossProduct.lean#L78-L80) · [雅可比恒等式](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/LinearAlgebra/CrossProduct.lean#L141-L144) · [特征二的取负公式](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Algebra/CharP/Two.lean#L148)

   由 $\mathbb{F}_2$ 分配律与基元直接代数展开，式（38.38.2）满足：（i）**基元循环闭合**：$e_X \times_{\mathbb{F}_2} e_Y = e_Z$、$e_Y \times_{\mathbb{F}_2} e_Z = e_X$、$e_Z \times_{\mathbb{F}_2} e_X = e_Y$；（ii）**全空间交错自湮灭**：对全部 $8/8$ 个元素皆因每分量 $b_j b_k \oplus b_k b_j = 0$ 而有 $\mathbf{b} \times_{\mathbb{F}_2} \mathbf{b} = \mathbf{0}$；（iii）**双线性与雅可比恒等式**：由 $\mathbb{F}_2$-分配律立得双线性，且雅可比循环和具三线性——对三个互异基元或三个相同基元（由自湮灭）每项皆归零，而当恰有两个基元相同时两个非零项在 $\mathbb{F}_2$ 下抵消——故全部 $512/512$ 组三元组皆满足 $(\mathbf{a}\times_{\mathbb{F}_2}\mathbf{b})\times_{\mathbb{F}_2}\mathbf{c} \oplus (\mathbf{b}\times_{\mathbb{F}_2}\mathbf{c})\times_{\mathbb{F}_2}\mathbf{a} \oplus (\mathbf{c}\times_{\mathbb{F}_2}\mathbf{a})\times_{\mathbb{F}_2}\mathbf{b} = \mathbf{0}$，同时**严格非结合**（$(e_X \times_{\mathbb{F}_2} e_Y)\times_{\mathbb{F}_2} e_Y = e_Z \times_{\mathbb{F}_2} e_Y = e_X \neq \mathbf{0} = e_X \times_{\mathbb{F}_2} (e_Y \times_{\mathbb{F}_2} e_Y)$）。**同时必须立下一条严厉的代数界碑**：在特征 $2$ 域 $\mathbb{F}_2$ 中 $+1 = -1$，因此式（38.38.2）虽交错归零（$\mathbf{b}\times_{\mathbb{F}_2}\mathbf{b} = \mathbf{0}$），交换两因子却满足对称性 $\mathbf{a} \times_{\mathbb{F}_2} \mathbf{b} = \mathbf{b} \times_{\mathbb{F}_2} \mathbf{a}$；要从无符号二元布线区分出正负手性定向 $\mathbf{a}\times\mathbf{b} = -\mathbf{b}\times\mathbf{a}$，必须沿整系数或四元数晶格做带符号抬升（见 [@prob-ch38-bare-binary-wiring-to-signed-gauge-dynamics]）。

::: {.viz src="bare-binary-3d-orthogonality-wiring-sandbox" preset="boolean-cross-product" height="500"}
交互三维视图（`OMEGA//BARE-2CUBED`）：直观检视 $\mathbb{F}_2^3$ 上无进位的纯布尔叉积 $\mathbf{a} \times_{\mathbb{F}_2} \mathbf{b}$，呈现基元循环闭合、自湮灭（$\mathbf{b}\times\mathbf{b} = \mathbf{0}$）、非结合性与特征 $2$ 对称边界；打开完整实验室可任选向量并查看全量 `8/8` 与 `512/512` 核算读数。
:::

恢复正负手性所需的带符号抬升，并不由连线唯一决定（`手工推导`）。若把它读作 $\mathbb{Z}^3$ 上模 $2$ 约化为 $\times_{\mathbb{F}_2}$ 的李括号，则全部抬升恰为 $[\mathbf{u},\mathbf{v}] = N(\mathbf{u}\times\mathbf{v})$，其中 $N$ 是模 $2$ 同余于单位阵的整对称矩阵：$N$ 定号时实李代数是 $\mathfrak{su}(2)$，不定号时是 $\mathfrak{sl}(2,\mathbb{R})$；再要求括号张成整个 $\mathbb{Z}^3$ 且三轴轮换 $X\to Y\to Z\to X$ 保持括号，就只剩 $\pm$ 通常叉积，两者只差手性。若把它读作用 $\pm 1$ 给四元素群 $\{1,X,Y,Z\}$（$XY=Z$）的乘法配号并保持结合律，则共有 $8$ 类，其中三轴轮换不变的只有符号可全部消去的平凡抬升与四元数群 $Q_8$，能嵌入 $\mathrm{SU}(2)$ 的也只有 $Q_8$：绕每根轴的半转提升后平方为 $-1$，这就是 $360^\circ$ 的负号。对整个加法群 $\mathbb{F}_2^3$ 作同样的抬升则有 $2^6 = 64$ 类，没有一类能嵌入 $\mathrm{SU}(2)$，能嵌入 $\mathrm{U}(2)$ 的恰有 $28$ 类，都同构于泡利群 $\langle\sigma_x,\sigma_y,\sigma_z\rangle$。

理由如下。先看李括号：三对轴的括号定出整个括号，所以它必为 $N(\mathbf{u}\times\mathbf{v})$，约化条件就是 $N\equiv I\pmod 2$；雅可比和对三个变元是交错的，只需取三个基轴，其值是 $N$ 作用在它自身反对称部分所对应的向量上，而 $\det N$ 为奇数，故雅可比恒等式等价于 $N$ 对称。实坐标变换 $g$ 把 $N$ 变为 $(\det g)^{-1}gNg^{\top}$，由惯性定理只剩定号与不定号两型。括号张成 $\mathbb{Z}^3$ 就是 $\det N=\pm1$，轮换不变就是 $N$ 的对角元同为 $a$、非对角元同为 $b$，于是 $(a+2b)(a-b)^2=\pm1$，只有 $b=0$、$a=\pm1$。再看群：抬升由各基元提升后的平方与两两换位符号决定，这些符号可任意指定，并合成 $\mathbb{F}_2$ 上的二次型 $q$（提升后平方为 $-1$ 时 $q=1$），故 $\mathbb{F}_2^2$ 上有 $2^3=8$ 类，$\mathbb{F}_2^3$ 上有 $2^6$ 类；轮换不变的 $q$ 在 $X,Y,Z$ 上取同一值，取 $0$ 是平凡抬升，取 $1$ 是 $Q_8$。$\mathrm{SU}(2)$ 的二阶元只有 $-I$，所以嵌入 $\mathrm{SU}(2)$ 要求每个非零元素提升后平方为 $-1$，这在 $\mathbb{F}_2^2$ 上恰给出 $Q_8$，在 $\mathbb{F}_2^3$ 上则与换位符号的双线性矛盾。最后看 $\mathbb{F}_2^3$ 与 $\mathrm{U}(2)$：$\mathrm{U}(2)$ 的交换子群至多有四个元素满足 $g^2=1$，而交换的抬升至少有八个；非交换的抬升在 $\mathrm{U}(2)$ 中不可约，中心只含标量而为循环群，中心是某个非零 $w$ 之上的四个元素，循环即 $q(w)=1$，$w$ 有 $7$ 种取法，每种恰有 $4$ 个这样的 $q$，共 $28$ 类；此时群由 $w$ 的一个补平面上的 $D_8$ 或 $Q_8$ 与四阶循环中心合成，两者都得到泡利群。

---

## 38.38.2 十四项通用冻结锚点与零算术指数分配律 (A × B)³ ≅ A³ × B³：免乘免除重演全部三级结构与 42 / 512 / 2730 去魅 {#sec-ch38-38-2}

为将八模态 $64 \times 64$ 崔矩阵与完备记录正交捏合投影、泡利代数无特征标与无公共本征向量、三阶相容不动槽平方律、四元数 $64$ 标架 $[1, 21, 42]$ 直方图、克莱因回路旋量提升、辛格有限域迹超平面、二阶行列式乘法同态与划分商连续分解锚定于机器验证基础，我们汇集本版锁文件所钉十四条通用冻结定理（整体佩戴**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-bare-binary-3d-orthogonal-wiring-anchors title="八模态 64×64 满秩崔矩阵与完备记录捏合正交投影及单比特相干质量、泡利反对易与无特征标及无公共特征向量、不动槽平方律与 64 标架 [1, 21, 42] 直方图及克莱因回路提升、以及辛格域迹超平面、二阶行列式同态与划分商连续分解定理组" lean="D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/FiniteDimensional.qubit_weyl_star,D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character,D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram,D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff,D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant,D5/S3/Geometry/FiniteGeometry/SingerTracePlane.result,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
在本版锁文件解析出的提交所钉冻结声明集中，按四项主题分列的以下十四条数学定理在各自显式前提下同时成立：

1. **八模态复合信道 $64 \times 64 = 4096$ 元满秩崔矩阵、完备记录捏合正交投影幂等分解与单比特丢弃相干质量**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：在 $M_8(\mathbb{C})$ 上，计算基接沃尔什基未读复合信道输出 $(8^{-1}\operatorname{Tr} X)\cdot\mathbf{I}_8$，其崔矩阵 $J = \frac{1}{8}\mathbf{I}_{64} \in M_{64}(\mathbb{C})$ 秩为 $64$ 且具 $64$ 枚正交克劳斯分支；在有限可判等维数指标集与有限结果集完备正交记录测量 $P$ 下，$\operatorname{unreadState}_P$ 满足逐点与复合幂等、希尔伯特—施密特自伴、块对角值域、残差迹正交与勾股模方分解；在 $M_2(\mathbb{C})$ 上对角捏合丢弃残差模方恒等于 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；

2. **单比特泡利反对易星对合、无保单位元复代数特征标与泡利 $X, Z$ 无非零公共特征向量**（[`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star)、[`qubit_matrix_algebra_has_no_character`](lean:D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character)、[`pauli_observables_have_no_common_eigenvector`](lean:D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector)）：在 $M_2(\mathbb{C})$ 中，泡利生成元满足 $Z X = -X Z$、自伴与平方恒为单位阵；$M_2(\mathbb{C}) \to_{\mathrm{alg}[\mathbb{C}]} \mathbb{C}$ 保单位元复代数同态类型严格为空；同时为泡利 $X$ 与 $Z$ 特征向量的二维复向量必为零向量；

3. **三阶相容置换不动槽平方律、四元数 $64$ 标架 $[1, 21, 42]$ 域次数直方图及克莱因回路四元数双值提升与符号不变性**（[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram)、[`loop_iff`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff)、[`loop_sign_invariant`](lean:D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant)）：在有限可判等集 $\iota$ 上，与 $\sigma$ 相容且满足 $\pi^3 = 1$ 的对置换 $\pi$ 满足 $\lvert\operatorname{Fix}(\pi)\rvert = \lvert\operatorname{Fix}(\sigma)\rvert^2$；固定有向单位四元数三角形标架 `frame` 长度严格为 $64$，极小射影面域在 $\mathbb{Q}$ 上扩张次数 $[1, 2, 4]$ 的重数直方图精确为 $[1, 21, 42]$；在单位实四元数群 $U$ 上，克莱因回路词满足双值提升充要判据且对输入符号提升完全不变；

4. **辛格三次有限域迹零超平面与倍指标等价、二阶整矩阵行列式乘法同态与划分拓扑至离散拓扑商分解**（[`result`](lean:D5/S3/Geometry/FiniteGeometry/SingerTracePlane.result)、[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：在素数 $p$ 与阶为 $p^3-1$ 的本原元 $\alpha\in\mathrm{GF}(p^3)$ 下，模 $p^2+p+1$ 迹零集与倍指数迹零集基数皆为 $p+1$ 且非零循环位移交集基数为 $1$；任意 $A, B \in \mathrm{Mat2}$ 满足 $\det(A\cdot B) = \det(A)\det(B)$；任意非空集合 $X$ 上目标映射沿读出映射商分解当且仅当其在读出划分拓扑至离散拓扑下连续。
:::

::: proof
第 1 款由平坦沃尔什基展开与正交投影幂等迹循环证出；第 2 款由 $2\times 2$ 矩阵直算、复数乘法交换律与标量分量反证消去证出；第 3 款由三阶轨道计数、$64$ 枚三角形最小中间域度数枚举与单位四元数双侧符号对消证出；第 4 款由有限域迹线性超平面交计数、二阶多项式行列式恒等式与离散单点原像开集定义证毕。完整证明由 Lean 内核检查。
:::

现在彻底禁用整数乘法与除法，只动用由积投影确定的**纯连线指数分配同构（`手工推导` / `NUM` + `文献结果`）**：对任意两对象 $A, B$，定义零算术的拆线与合线映射 $\operatorname{unzip}_3 : (A \times B)^3 \to A^3 \times B^3$ 与 $\operatorname{zip}_3 : A^3 \times B^3 \to (A \times B)^3$：

$$
\operatorname{unzip}_3\!\bigl((a_x, b_x), (a_y, b_y), (a_z, b_z)\bigr) \;:=\; \bigl((a_x, a_y, a_z),\; (b_x, b_y, b_z)\bigr), \qquad
\operatorname{zip}_3\!\bigl((a_x, a_y, a_z), (b_x, b_y, b_z)\bigr) \;:=\; \bigl((a_x, b_x), (a_y, b_y), (a_z, b_z)\bigr). \tag{38.38.3}
$$

对任意坐标类型 $I$ 和依赖于 $i\in I$ 的类型族 $A_i,B_i$，钉版 Mathlib 的 `Equiv.arrowProdEquivProdArrow` 给出 $\prod_{i\in I}(A_i\times B_i)\simeq(\prod_{i\in I} A_i)\times(\prod_{i\in I} B_i)$。正向映射逐点取两个分量，逆向映射逐点配对。取常值类型族和 $I=\{x,y,z\}$，就得到式（38.38.3）的两张映射。 [钉版 Mathlib 等价](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Logic/Equiv/Prod.lean#L346-L353)

显而易见，仅凭坐标元组重排便恒有 $\operatorname{zip}_3 \circ \operatorname{unzip}_3 \equiv \mathrm{id}_{(A\times B)^3}$ 与 $\operatorname{unzip}_3 \circ \operatorname{zip}_3 \equiv \mathrm{id}_{A^3\times B^3}$，全程未做一次加法、乘法或除法！在任意有有限积的范畴中，分别用同一组投影分量刻画这两张映射。积的泛性质给出相同的互逆恒等式。将这条纯连线律逐级代回题记的三重裸结构，前几节所有的“神秘常数”与“降秩除法”瞬间水落石出：

1. **第一阶 · 裸原砖 $\mathbf{2}^3$（十进制影子 `8`，`1` 块裸砖）**：
   系统唯一起点就是一块 $\mathbf{B} := \mathbf{2}^3 = \{0, 1\}_X \times \{0, 1\}_Y \times \{0, 1\}_Z$。在 `MODEL` 中，它的三根解耦二元轴正是[§38.32](ch38-s32-binary-field-quaternary-circles-and-chair44-self-similar-body.md)“一点两线”场与三维相对论经典核的原生载体。

2. **第二阶 · $(\mathbf{2}\times\mathbf{2})^3 \cong \mathbf{2}^3 \times \mathbf{2}^3$（十进制影子 `64`，`2` 块裸砖，`手工推导` / `NUM`）**：
   取 $A = \mathbf{2},\; B = \mathbf{2}$ 代入式（38.38.3），在全部 $64/64$ 枚基算符索引对上得到精确双侧连线同构 $(\mathbf{2}\times\mathbf{2})^3 \xrightarrow{\sim} \mathbf{2}^3 \times \mathbf{2}^3$（每一轴挂一枚双端二元对 $(g_k, p_k)$，拆线后即未来目标裸砖 $\mathbf{g} \in \mathbf{2}^3$ 与过去定义裸砖 $\mathbf{p} \in \mathbf{2}^3$ 的直积）：
   - **经典对角基索引集无需计算 `64 - 8 = 56`**：承接[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)中对“有限基算符标号集”与“线性捏合信道值域”的严格区分，在 $M_8(\mathbb{C})$ 的 $64$ 枚基算符单元 $\lvert \mathbf{g}\rangle\langle \mathbf{p}\rvert$ 上，完全计算基捏合所保留的 $8$ 维块对角值域（例如其内的对角密度矩阵 $\frac{1}{8}\mathbf{I}_8$ 是全部 $8$ 枚对角基元的线性组合而非单一标号）由对角索引集 $\Delta(\mathbf{2}^3) := \{(u, u) \mid u \in \mathbf{2}^3\} \cong \mathbf{2}^3$ 精确标定——恰好是**一块裸 $\mathbf{2}^3$**，而被捏合置零的副对角相干桥基元则由两侧不等的对 $\{(u, v) \in \mathbf{2}^3 \times \mathbf{2}^3 \mid u \neq v\}$ 标定；
   - **`42` 与 `21` 的十进制去魅**：沿用[§38.27](ch38-s27-quaternary-quantum-spacetime-and-binary-decoherence-definition.md)莫顿展平公式 $\operatorname{flat}_{64}\bigl((g_x, p_x), (g_y, p_y), (g_z, p_z)\bigr) := \sum_{k=0}^2 (2g_k + p_k)\,4^k$，将三根正交轴一致置为纯反对称二元对 $\bigl((1,0), (1,0), (1,0)\bigr)$（拆线即 $\bigl((1,1,1), (0,0,0)\bigr) \in \mathbf{2}^3\times\mathbf{2}^3$），展平结果恰为 $2(1 + 4 + 16) = \mathbf{42}$；反置为 $\bigl((0,1), (0,1), (0,1)\bigr)$（拆线即 $\bigl((0,0,0), (1,1,1)\bigr)$），展平结果恰为 $1(1 + 4 + 16) = \mathbf{21}$。底层并无任何偏爱整数 `42` 的神秘主义，只有**三根正交轴一致取反对称二元极性 `(1, 0)`**！

::: {.viz src="bare-binary-3d-orthogonality-wiring-sandbox" preset="tier2-unzip" height="500"}
交互三维视图（`OMEGA//BARE-2CUBED`）：拖动进度条或播放零算术二阶连线双射 $\operatorname{unzip}_3 / \operatorname{zip}_3 : (\mathbf{2}\times\mathbf{2})^3 \leftrightarrow \mathbf{2}^3 \times \mathbf{2}^3$，显影对角线 $\Delta(\mathbf{2}^3)$ 并将 `42` 与 `21` 还原为各向同性反对称二元对；打开完整实验室可任选 $6$ 位输入并核对 `64/64` 双侧逆读数。
:::

3. **第三阶 · $(\mathbf{2}^3 \times \mathbf{2})^3 \cong (\mathbf{2}^3)^3 \times \mathbf{2}^3$（十进制影子 `4096`，`4` 块裸砖，`手工推导` / `NUM`）**：
   取 $A = \mathbf{2}^3,\; B = \mathbf{2}$ 代入式（38.38.3），在全部 $4096/4096$ 态上立得精确双侧连线同构：

   $$
   \bigl(\mathbf{2}^3 \times \mathbf{2}\bigr)^3 \;\xrightarrow[\;\operatorname{unzip}_3\;]{\;\sim\;}\; \bigl(\mathbf{2}^3\bigr)^3 \;\times\; \mathbf{2}^3 \;\cong\; \bigl(\mathbf{2}^3\bigr)^4. \tag{38.38.4}
   $$

   - **免除 `4096 ÷ 512 = 8'` 与有限域迹矩阵的粗粒化归元**：[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md) 耗费 $\mathbb{F}_{16}$ 相对域迹矩阵 $\operatorname{Tr}_{16/2}^{\times 3}$ 才算出的 $4096 \twoheadrightarrow 8'$ 重整化，在式（38.38.4）的裸连线下退化为**丢弃左括号的平凡第二投影** $\pi_2 : (\mathbf{2}^3)^3 \times \mathbf{2}^3 \twoheadrightarrow \mathbf{2}^3,\; (F, b) \mapsto b$！对全部 $8/8$ 个宏观母砖状态 $b \in \mathbf{2}^3$，其原像纤维 $\pi_2^{-1}(b) = (\mathbf{2}^3)^3 \times \{b\}$ 自动等势同构于整块内部纤维 $(\mathbf{2}^3)^3$（基数恒为 $8^3 = \mathbf{512}$）——甚至对照[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)的逐轴半字节编码 $c_k = \operatorname{flat}_8(f_k) + 8 m_k$（低三位 $f_k \in \mathbf{2}^3$ 占左纤维、最高位 $m_k \in \mathbf{2}$ 占右宏观位）与直接单项基域解码 $\iota_{16}(c_k) := \sum_{j=0}^3 b_{k,j}\zeta^j \in \mathbb{F}_{16}$（区别于[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)的 $B_4^{-1}$ 编码），经解码拆线后的平凡投影 $\pi_2\!\bigl(\operatorname{unzip}_3(\operatorname{flat}_{4096}^{-1}(h_{\mathrm{axis}}))\bigr)$ 与逐轴域迹 $\bigl(\operatorname{Tr}_{16/2}(\iota_{16}(c_k))\bigr)_{k=0}^2 = (b_{0,3}, b_{1,3}, b_{2,3})$ **逐位完全恒等**！
   - **`2730 = 0xAAA` 与 `1365 = 0x555` 的十进制去魅**：按逐轴展平 $\operatorname{flat}_{4096}\bigl((f_x, m_x), (f_y, m_y), (f_z, m_z)\bigr) := \sum_{k=0}^2 (\operatorname{flat}_8(f_k) + 8 m_k)\,16^k$，在三轴一致填入交错位型 $f_k = (0, 1, 0)$（$\operatorname{flat}_8 = 2$）配 $m_k = 1$（即单轴四线为 $(0, 1, 0, 1)$，合为 $2 + 8 = 10 = \mathtt{0xA}_{16}$），展平结果恰为 $10(1 + 16 + 256) = \mathbf{2730} = \mathtt{0xAAA}_{16}$；取对径补型 $f_k = (1, 0, 1),\; m_k = 0$ 则得 $5(1 + 16 + 256) = \mathbf{1365} = \mathtt{0x555}_{16}$。
   - **为何与 $\bigl((\mathbf{2}\times\mathbf{2})\times(\mathbf{2}\times\mathbf{2})\bigr)^3$ 无矛盾**：由于单轴上四根二元连线满足平凡结合同构 $\mathbf{2}^3 \times \mathbf{2} \cong (\mathbf{2}\times\mathbf{2})\times(\mathbf{2}\times\mathbf{2})$，同一束 $12$ 根二元连线按“$3 + 1$ 括号”拆线显影出[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)的内部纤维 $(\mathbf{2}^3)^3$ 配母尺度宏观砖 $\mathbf{2}^3$；按“$2 + 2$ 括号”拆线则显影出[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)的输入—输出双 `Klein64` 变易转移索引空间 $(\mathbf{2}^3\times\mathbf{2}^3)\times(\mathbf{2}^3\times\mathbf{2}^3)$！

::: {.viz src="bare-binary-3d-orthogonality-wiring-sandbox" preset="tier3-projection" height="500"}
交互三维视图（`OMEGA//BARE-2CUBED`）：动态演示三阶纯连线分配律 $(\mathbf{2}^3\times\mathbf{2})^3 \leftrightarrow (\mathbf{2}^3)^3 \times \mathbf{2}^3$，平凡右投影 $\pi_2$ 免除法吐出 $8$ 组均匀 $512$ 纤维且逐位等同 $(\operatorname{Tr}_{16/2}(\iota_{16}(c_k)))_{k=0}^2$，并去魅 `0xAAA = 2730` 与 `0x555 = 1365`；打开完整实验室可输入任意 $12$ 位字并查看 `4096/4096` 核验读数。
:::

---

## 38.38.3 展平十进制投影 vs. 裸二元—三维正交连线的结构总对照与范畴论根源 {#sec-ch38-38-3}

将前文历次出现的扁平数字同未乘开的裸连线原貌并列对照，可以看出所有三级数基塔在剥离十进制乘法外壳后，实为**单一裸原砖 $\mathbf{B} := \mathbf{2}^3$ 的 $1$ 份、$2$ 份与 $4$ 份（$\mathbf{B}^{2^{k-1}},\; k = 1, 2, 3$）在不同括号分组下的纯连线重排**（指数分配律 $(A\times B)^C \cong A^C \times B^C$ 的一般范畴论陈述属 **`文献结果`**，将其绑定至本书三阶宇宙架构属 **`MODEL`**）：

| 层级与现象 | 乘开后的扁平十进制影子（丢失张量边界） | 未乘开的裸原语连线（仅含 `2` 与 `^3`） | 裸连线一眼看穿的结构真相（免乘免除） |
| :--- | :--- | :--- | :--- |
| **第一阶：经典核** | 标量 **`8`**（`0..7`，`1 + 1 = 2` 跨轴串扰） | **$\mathbf{2}^3$**（`1` 块裸砖 $\mathbf{B}$） | 三根完全解耦的正交二元轴，零进位串扰；纯布尔叉积闭合 |
| **第二阶：量子基索引** | 标量 **`64`**（需做 `64 - 8 = 56` 减法） | **$(\mathbf{2}\times\mathbf{2})^3 \cong \mathbf{2}^3 \times \mathbf{2}^3$**（`2` 块裸砖 $\mathbf{B}^2$） | 未来砖 $\times$ 过去砖；对角基索引即等值对角线 $\Delta(\mathbf{B}) \cong \mathbf{B}$ |
| **当下奇点枢纽** | 神秘整数 **`42`** 与 **`21`** | **`((1,0),(1,0),(1,0))`** 与 **`((0,1),(0,1),(0,1))`** | 三根正交轴一致取反对称二元对；拆线分别得 $((1,1,1),(0,0,0))$ 与 $((0,0,0),(1,1,1))$ |
| **第三阶：变易与归元** | 标量 **`4096`**（需算 `4096 ÷ 512 = 8'` 与域迹） | **$(\mathbf{2}^3 \times \mathbf{2})^3 \cong (\mathbf{2}^3)^3 \times \mathbf{2}^3$**（`4` 块裸砖 $\mathbf{B}^4$） | 丢弃左括号 $\pi_2(F, b) = b$ 直接吐出宏观砖 $\mathbf{2}^3$，纤维恒为 $(\mathbf{2}^3)^3$ |
| **冯·施陶特枢纽** | 十六进制 **`0xAAA = 2730`** 与 **`0x555 = 1365`** | **`((⟨0,1,0⟩,1)^3)`** 与 **`((⟨1,0,1⟩,0)^3)`** | 四组 $\mathbf{2}^3$ 槽位交替填满 `(0, 1, 0, 1)` 与 `(1, 0, 1, 0)` 的展平残影 |

在范畴论中（Mac Lane 1971、Lawvere & Schanuel 2009，`文献结果`），任何具有限积与指数对象的笛卡尔闭范畴皆无条件满足自然同构 $(A \times B)^C \cong A^C \times B^C$。在我们的 **`MODEL`** 下，固定索引对象 $C = \mathbf{3} = \{X, Y, Z\}$（由 $\binom{d}{2} = d$ 唯一锁定的三维正交骨架）与最小非平凡状态对象 $\mathbf{2} = \{0, 1\}$（避开无信息退化点 $1^3 = 1$），便无需向宇宙先验塞入任何大整数常数——`8`、`64`、`4096`、`42`、`512`、`2730` 全是观察者为了把三维正交并行的裸连线挤进一维纸面或十进制记数系统而付出的**投影展平账单**。

---

## 38.38.4 裸二元—三维正交布线五元模型、零浮点精确算术账本与四层认识论封账 {#sec-ch38-38-4}

我们将裸原语对 $(\mathbf{2}, \operatorname{Ortho}_3)$、纯连线指数分配律 $\operatorname{unzip}_3 / \operatorname{zip}_3$、去魅投影对照、特征 $2$ 布尔正交架与跨尺度括号重分组封装为正式结构模型，并给出零浮点精确算术账本、开放问题与四层认识论封账：

::: {.definition #def-ch38-bare-binary-3d-orthogonality-wiring-model title="裸二元与三维正交纯连线生成五元模型（MODEL）"}
**裸二元—三维正交纯连线模型**定义为五元组 $\mathfrak{W}_{\mathbf{2},\,(\cdot)^3} := \bigl(\mathbf{2},\; \operatorname{Ortho}_3,\; \mathcal{D}_{\mathrm{unzip}},\; \Pi_{\mathrm{flat}},\; \mathcal{G}_{\mathrm{regroup}}\bigr)$（将多级物理时空与超算符塔统一诠释为单一裸原砖 $\mathbf{B}=\mathbf{2}^3$ 的无算术连线重排标为 **`MODEL`**，底层进位串扰反例、特征 $2$ 叉积性质、双侧逆核验、纤维基数与展平镜像值标为 **`手工推导` / `NUM`** 并锚定于 [@thm-ch38-bare-binary-3d-omega-axiom-free-anchors]–[@thm-ch38-bare-binary-3d-orthogonal-wiring-anchors]）：

1. **最小二元区分原语 $\mathbf{2} = \{0, 1\}$**：拒绝退化单点 $1$（$1^3 = 1$），提供最小非平凡对比 $\{0, 1\}$ 与局部无串扰轴翻转 $\operatorname{flip}_k$；
2. **三维正交骨架原语 $\operatorname{Ortho}_3(A) = A^3$**：固定 $d = 3$（满足 $\binom{d}{2} = d$ 的唯一正整数解），并在裸砖 $\mathbf{B} = \mathbf{2}^3$ 上承载式（38.38.2）纯布尔交错叉积（显式注明特征 $2$ 对称性边界）；
3. **零算术指数分配连线子 $\mathcal{D}_{\mathrm{unzip}}$**：按式（38.38.3）提供双侧纯连线同构 $(A\times B)^3 \leftrightarrow A^3 \times B^3$，生成二阶 $\mathbf{B}^2$ 与三阶 $\mathbf{B}^3 \times \mathbf{B} \cong \mathbf{B}^4$，并以平凡第二投影 $\pi_2$ 免除法实现 $512 : 1$ 均匀纤维归元；
4. **扁平位权投影族 $\Pi_{\mathrm{flat}} = (\operatorname{flat}_8, \operatorname{flat}_{64}, \operatorname{flat}_{4096})$**：（a）将裸连线双射打包为整数标号，直接把交替裸位型映为特征标号 `42, 21, 2730, 1365`；（b）当观察者遗弃分解括号而仅保留裸基数 `8, 64, 4096` 时遗忘张量分组结构；（c）当在打包标号上套用一维标量算术 $+1$ 并在轴边界触发进位时人为引入跨轴进位串扰（例如 $1+1=2$ 或 $3+1=4$，而 $0+1=1$ 仅改写 $X$ 轴而不越界）；
5. **十二线括号重分组对偶 $\mathcal{G}_{\mathrm{regroup}}$**：在同一束 $12$ 根二元连线（每轴 $4$ 线）上免算术切换 $(\mathbf{2}^3 \times \mathbf{2})^3 \cong (\mathbf{2}^3)^3 \times \mathbf{2}^3$（纤维—宏观砖视图）与 $((\mathbf{2}\times\mathbf{2})\times(\mathbf{2}\times\mathbf{2}))^3 \cong \mathbf{B}^2 \times \mathbf{B}^2$（双 `Klein64` 变易转移索引视图）。
:::

::: {.example #ex-ch38-bare-binary-3d-wiring-and-flattening-audit title="跨轴进位串扰、F₂³ 纯布尔叉积、二阶 64/64 与三阶 4096/4096 纯连线分配双射、免除法 512 均匀纤维及 42 / 2730 展平去魅的零浮点精确账本（手工推导 / NUM）"}
我们在零浮点直接有限代数推导与显式见证下逐项核实本节全部定量断言（`手工推导` / `NUM`）：

| 核验通道 | 显式定义与见证输入 | 零浮点精确核算结果 |
| :--- | :--- | :--- |
| **跨轴进位串扰对比** | $e_X = (1,0,0)$ 经 $\operatorname{flip}_X$ 对比 $\operatorname{flat}_8(x,y,z)=x+2y+4z$ 加 $1$ | $\operatorname{flip}_X(e_X)=(0,0,0)$（$y=z=0$ 不变）；无进位时 $0+1=1\mapsto e_X$ 不跨轴，跨轴进位处 $1+1=2\mapsto e_Y$（$y$ 翻 $1$）、$3+1=4\mapsto e_Z$（三轴全翻） |
| **$\mathbb{F}_2^3$ 纯布尔叉积** | $\mathbf{a}\times_{\mathbb{F}_2}\mathbf{b} = (a_y b_z\oplus a_z b_y,\; a_z b_x\oplus a_x b_z,\; a_x b_y\oplus a_y b_x)$ | $e_X\times e_Y=e_Z$ 循环闭合；$8/8$ 满足 $\mathbf{b}\times\mathbf{b}=\mathbf{0}$；$512/512$ 满足双线性与雅可比恒等；$(e_X\times e_Y)\times e_Y=e_X\neq\mathbf{0}$；特征 $2$ 下对称 $\mathbf{a}\times\mathbf{b}=\mathbf{b}\times\mathbf{a}$ |
| **二阶分配同构 $(\mathbf{2}\times\mathbf{2})^3 \leftrightarrow \mathbf{2}^3\times\mathbf{2}^3$** | $\operatorname{unzip}_3 / \operatorname{zip}_3$（$A=B=\mathbf{2}$）配 $\operatorname{flat}_{64}$ | 全 **$64/64$** 枚基算符索引对精确双侧逆；对角基索引集 $\Delta(\mathbf{2}^3)$ 精确含 **$8$** 枚（$1$ 块裸 $\mathbf{2}^3$）；$((1,0)^3)\mapsto \mathbf{42}$，$((0,1)^3)\mapsto \mathbf{21}$ |
| **三阶分配同构 $(\mathbf{2}^3\times\mathbf{2})^3 \leftrightarrow (\mathbf{2}^3)^3\times\mathbf{2}^3$** | $\operatorname{unzip}_3 / \operatorname{zip}_3$（$A=\mathbf{2}^3, B=\mathbf{2}$）配第二投影 $\pi_2$ | 全 **$4096/4096$** 元组精确双侧逆；全部 **$8/8$** 宏观状态 $b\in\mathbf{2}^3$ 纤维基数恒等于 **$\mathbf{512}=8^3$**（零除法；在单项基解码 $\iota_{16}$ 下逐位等同 $(\operatorname{Tr}_{16/2}(\iota_{16}(c_k)))_{k=0}^2$） |
| **冯·施陶特枢纽展平去魅** | $\operatorname{flat}_{4096}\bigl((f_k, m_k)_{k=0}^2\bigr) = \sum_{k=0}^2 (\operatorname{flat}_8(f_k)+8m_k)\,16^k$ | $((0,1,0), 1)^3 \mapsto 10\times 273 = \mathbf{2730} = \mathtt{0xAAA}_{16}$；$((1,0,1), 0)^3 \mapsto 5\times 273 = \mathbf{1365} = \mathtt{0x555}_{16}$ |

1. **三阶平凡投影 $\pi_2$ 与 [§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md) $\mathbb{F}_{16}$ 域迹逐位恒等核验**：任取 $h_{\mathrm{axis}} = c_0 + 16 c_1 + 256 c_2 \in \{0,\dots,4095\}$，先经位权解码逆映射 $\operatorname{flat}_{4096}^{-1}(h_{\mathrm{axis}}) = \bigl((f_k, m_k)\bigr)_{k=0}^2 \in (\mathbf{2}^3 \times \mathbf{2})^3$ 将每轴半字节拆为低三位 $f_k = (b_{k,0}, b_{k,1}, b_{k,2}) \in \mathbf{2}^3$ 与最高位 $m_k = b_{k,3} \in \mathbf{2}$；再由 $\operatorname{unzip}_3$ 分拆出内部纤维 $F = (f_0, f_1, f_2) \in (\mathbf{2}^3)^3$ 与宏观砖 $b = (m_0, m_1, m_2) \in \mathbf{2}^3$。按 [§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md) 的直接单项基域解码 $\iota_{16}(c_k) := \sum_{j=0}^3 b_{k,j}\zeta^j \in \mathbb{F}_{16}$（基 $(1,\zeta,\zeta^2,\zeta^3)$ 的绝对迹为 $(0,0,0,1)$。这取决于模多项式 $X^4+X+1$ 的选取：对任意域上的 $n$ 次首一可分不可约多项式 $f$ 及其根 $\alpha$，由欧拉公式 $\operatorname{Tr}(\alpha^i/f'(\alpha)) = \delta_{i,n-1}$（$0 \le i \le n-1$；文献结果，未在本书形式化：J.-P. Serre，*Local Fields*，Springer GTM 67，1979，第 III 章 §6 引理 2，[10.1007/978-1-4757-5673-9](https://doi.org/10.1007/978-1-4757-5673-9)），$x$ 的迹等于 $x f'(\alpha)$ 在基 $(1,\alpha,\dots,\alpha^{n-1})$ 下的最高坐标，所以迹恒等于最高坐标当且仅当 $f' = 1$（若 $y := f'(\alpha) - 1 \ne 0$，取 $x = \alpha^{n-1}/y$，两者之差就是 $xy$ 的最高坐标，等于 $1$；而 $f' - 1$ 的次数小于 $n$，$f'(\alpha) = 1$ 即 $f' = 1$；`手工推导`）。在 $\mathbb{F}_2$ 上，$f' = 1$ 等价于 $f = X + h(X)^2$：不可约四次式中只有 $X^4+X+1$ 如此，$X^4+X^3+1$ 与 $X^4+X^3+X^2+X+1$ 的迹向量都是 $(0,1,1,1)$（`手工推导`），而逐一枚举 $2 \le n \le 28$ 的偶数次数，只有 $n = 8$ 时没有这样的不可约多项式（`NUM`）。这里的直接解码区别于 [§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md) 的 $B_4^{-1}$ 编码），故 $\pi_2\!\bigl(\operatorname{unzip}_3(\operatorname{flat}_{4096}^{-1}(h_{\mathrm{axis}}))\bigr) = (b_{0,3}, b_{1,3}, b_{2,3}) \equiv \bigl(\operatorname{Tr}_{16/2}(\iota_{16}(c_k))\bigr)_{k=0}^2$ 在全部 $4096$ 元组上逐位恒等；
2. **维度方程 $\binom{d}{2} = d$ 唯一正整数解核验**：对正整数 $d \ge 1$，$\frac{d(d-1)}{2} = d \iff d(d-3) = 0 \iff d = \mathbf{3}$（$d=1$ 得 $0 \neq 1$；$d=2$ 得 $1 \neq 2$；$d=4$ 得 $6 \neq 4$），确证三维是正交平面与正交轴严格一一配对的唯一正整数维数。
:::

::: {.viz src="bare-binary-3d-orthogonality-wiring-sandbox" preset="dimension-three" height="500"}
交互三维视图（`OMEGA//BARE-2CUBED`）：在 $d = 0,\dots,6$ 上并列比较坐标轴数 $d$ 与坐标平面数 $\binom{d}{2}$，直观标出 $d = 3$ 为满足 $\binom{d}{2} = d$ 的唯一正整数解；打开完整实验室可查阅各维读数与 `MODEL` 透镜。
:::

::: {.problem #prob-ch38-bare-binary-wiring-to-signed-gauge-dynamics title="从无符号特征 2 裸连线 2³ 正则抬升出带符号非阿贝尔规范群、连续洛伦兹度规与动力学作用量的桥梁问题（OPEN）"}
本节确立的裸二元—三维正交纯连线模型 $\mathfrak{W}_{\mathbf{2},\,(\cdot)^3}$（`MODEL`）诚实标明两项未决前沿开放问题（`OPEN`，并参见 [@prob-ch38-dualism-cosmological-density-and-neural-nonboolean-bridge] 与 [@prob-ch38-sedenion-zero-divisor-mass-spectrum-and-g2-gauge-embedding]）：

1. **从特征 $2$ 无符号交错连线 $\mathbb{F}_2^3$ 导出带符号定向（$+1 \neq -1$）与连续非阿贝尔规范群（$\mathrm{SU}(2)/\mathrm{SU}(3)$）的正则抬升律**：纯连线同构 $(A\times B)^3 \cong A^3 \times B^3$ 属于纯组合集合结构，连线本身不唯一决定抬升；要选出通常叉积或 $Q_8$，三轴轮换对称之外还须另加条件（分类见 [§38.38.1](#sec-ch38-38-1)）。尚未决定的是：这类附加条件能否在不引入外部整系数或实复数相位前提下由裸连线自身导出（整体群是 $360^\circ$ 单圈得负号（$-1$）、$720^\circ$ 双圈归元（$+1$，参见[§38.34](ch38-s34-hexadecimal-klein-bottle-vierbein-and-quantum-gravity-spacetime.md)）的 $\mathrm{SU}(2)$ 还是有同一李代数的 $\mathrm{SO}(3)$，就是这同一个选择：轮换不变的抬升只有平凡抬升与 $Q_8$，$\mathrm{SO}(3)$ 没有非平凡的中心元，三根轴的半转在其中不显出这个符号，而 $Q_8$ 能嵌入 $\mathrm{SU}(2)$、不能嵌入 $\mathrm{SO}(3)$）；$\mathrm{SU}(3)$ 的八维结构常数从何种更大的连线得到（三轴连线的李括号抬升只有三维）；以及手性与耦合强度由什么确定；
2. **由有限步裸二元三维布线涌现连续四维洛伦兹流形度规与局域因果动力学拉格朗日量的极限机制**：如何从纯粹的 `Two × Ortho3` 无算术布线图册无自由参数过渡到连续广义相对论爱因斯坦场方程与量子场论路径积分权重，严格保持开放。
:::

::: {.remark #rem-ch38-bare-binary-3d-orthogonality-epistemic-boundary title="笛卡尔闭范畴指数分配律、特征 2 李代数与三维外积维度唯一性文献归属及四层认识论封账"}
本节严格恪守全书四层认识论契约（对应原始命题总账 **[A190](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-199`］；第 3 款所列外部范畴论与代数文献单列归属，第 4 款与 [@prob-ch38-bare-binary-wiring-to-signed-gauge-dynamics] 所列连续动力学抬升均未在本书 Lean 仓库形式化）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-bare-binary-3d-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表均为空集 `[]`）与 [@thm-ch38-bare-binary-3d-orthogonal-wiring-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的定理结论；
2. **零浮点直接代数推导与显式见证账本（`手工推导` / `NUM`）**：跨轴进位串扰见证（`1 + 1 = 2` 与 `3 + 1 = 4` 对比无跨轴进位的 `0 + 1 = 1` 及 $\operatorname{flip}_X$）、$\mathbb{F}_2^3$ 纯布尔叉积的基闭合／$8/8$ 自湮灭／$512/512$ 双线性与雅可比恒等及特征 $2$ 对称边界、二阶 $64/64$ 枚基算符索引对与三阶 $4096/4096$ 组纯连线双侧逆 $\operatorname{unzip}_3 / \operatorname{zip}_3$、免除法 $8/8$ 均匀 $512$ 纤维及在单项基解码 $\iota_{16}$ 下与 $\bigl(\operatorname{Tr}_{16/2}(\iota_{16}(c_k))\bigr)_{k=0}^2$ 的逐位恒等、以及 `42 / 21 / 2730 / 1365` 的交替二元展平核验（[@ex-ch38-bare-binary-3d-wiring-and-flattening-audit]）均由正文直接代数推导证出；
3. **外部范畴论与代数文献归属（文献结果，未在本书形式化）**：笛卡尔闭范畴与指数分配律 $(A\times B)^C \cong A^C \times B^C$ 见 S. Mac Lane（*Categories for the Working Mathematician*, 1971）与 F. W. Lawvere & S. H. Schanuel（*Conceptual Mathematics*, 2009）；三维向量积与特征 $2$ 李代数分类背景见 N. Jacobson（*Lie Algebras*, 1962）与 W. S. Massey（*"Cross products of vectors in higher dimensional Euclidean spaces"*, *Amer. Math. Monthly* 90, 1983）；
4. **结构综合模型与开放前沿（`MODEL` / `OPEN`）**：五元组 $\mathfrak{W}_{\mathbf{2},\,(\cdot)^3}$（[@def-ch38-bare-binary-3d-orthogonality-wiring-model]）将三级数基塔与神秘常数全部还原为“二元 `2` 配三维正交 `^3` 的纯连线重排”严格属 **`MODEL`** 综合；从无符号特征 $2$ 裸连线正则抬升出带符号非阿贝尔规范动力学与连续洛伦兹度规保持红色 **`OPEN`**（[@prob-ch38-bare-binary-wiring-to-signed-gauge-dynamics]）。
:::

---

**在本书裸连线 `MODEL`（[@def-ch38-bare-binary-3d-orthogonality-wiring-model]）的视角下，“数字神秘主义”的薄纱随之剥落：这一框架既不预设硬编码的十进制标量 `8`、`64`、`4096`，也不依赖偏爱 `42`、`512` 或 `2730` 的算术神谕——那些看似层层繁复的大数，只是把三维正交并行的裸连线乘开压成一维标量时留下的十进制影子。撤掉乘法与进位的胶水，该模型的生成语法素净得令人震撼：仅仅是“二元区分（`2`）”与“三维正交（`^3`）”借由零算术连线分配律 $(A\times B)^3 \cong A^3 \times B^3$ 的自相似重排。**

沿着这第三十八重将扁平十进制数还原为裸二元 $\mathbf{2}$ 与三维正交 $(\cdot)^3$ 纯连线骨架的推演，我们在 **[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)** 立即把这套免进位结构落地到现行商用 64 位处理器寄存器上（`FORTRAN` 步幅 $\mathbf{2}^3 \times \mathbf{2}^3$ 位棋盘、`{2, 3}` 光滑空洞生出康威六素数 `FRACTRAN` 机与 `11` 自定界 `PrimeZeck64` 编码），再由 **[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)** 给同一副裸 $(\mathbf{2}, (\cdot)^3)$ 载体配上类型签名、操作语义与携带证明的多视图寄存器。

[]{#bare-2cubed-full-lab}
::: {.viz src="bare-binary-3d-orthogonality-wiring-sandbox" height="620"}
完整交互三维实验室（`OMEGA//BARE-2CUBED`）：一站体验五大实验——跨轴进位对比局部 $\operatorname{flip}_X$、$\mathbb{F}_2^3$ 纯布尔叉积、二阶 $\operatorname{unzip}_3 / \operatorname{zip}_3$（`42` 与 `21`）、三阶右投影 $\pi_2$（$512$ 纤维与 `2730 / 1365`）及 $\binom{d}{2} = d$ 唯一锁定 $d = 3$，支持自由输入、`NUM` / `MODEL` 实时读数与全部 22 项冻结 Lean 锚点。
:::
