# 第三章 三维本原流形锁定与规范整三元数

> *“一维只能沿着圆环前后滑动，二维平面上任何保正定不变内积的换位子都会同时垂直于两根基轴而当场归零；直到第三个自由度立起，非对易旋转才首次合龙——而用规范齐次整四元组 $[w : x : y : z]$ 书写它，连商公理 `Quot.sound` 与无理根号 $\sqrt{2}$ 都一并消失。”*

[第二章](ch02-homogeneous-projective-line.md)虽然用齐次射影闭环 $\mathbb{QP}^1$ 彻底驯服了 $\infty$，却留下一道无法回避的缺口：圆周上的复合运算处处可交换，无法满足母公理 `AXIOM-Ω` 的法则 III（次序敏感非对易性）。本章回答两个决定全书几何命运的核心问题：

1. **为什么配备正定不变型的李代数至少要有三维才能非交换？** 在三维，这一条件又如何锁定叉积？
2. **如何把这颗三维本原流形零公理、零根号、免商集地建在纯整数之上**——构造规范齐次整三元数载体 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$，并精确划清它与经典实阴影完备化之间的边界？

在认识论分层上，本章清晰区分两条轨道：第一节与第四节的**四条经典阴影锚点定理**位于 `Mathlib` 实/复分析侧（官方后端允许的公理上界为 `{propext, Classical.choice, Quot.sound}`，其中同构定理的官方端记录恰为这三条，其余三条的声明行没有公理字段，只能给出这一上界），为三维刚性锁定与完备化边界提供外部对照基准；第二节与第三节的**八条零公理内核定理**（汇总为三个绿色定理盒，仅依赖 `OmegaInit` 与 `OmegaMath`，传递公理闭包为空集）则在纯整数与精确分数上直接锁死了欧拉—拉格朗日四平方乘性、射线流群三元公理、四维拉格朗日恒等式、保真度上界 $\kappa \le 1$、流群平移不变性与绕正交轴各转四分之一圈的锚点的射影三元非交换见证；规范代表元的唯一性与逐分量定律、射影核与有号核的特征秩 $10$ 和 $5$，在第三节随文引用各自的冻结声明，规范代表元的读数性质与其余整锚手算则按对应层级标明（`ARGUED` / `NUM`）。第四节末尾另有两个严格端零公理的定理盒：一个对每对整数给出四个等长且两两内积相同的整四元数，一个证明三维有理单位向量中连正四面体的三个顶点都放不下。

## 3.1 低维退化与三维非阿贝尔锁定：经典阴影侧的冻结锚点 {#sec-ch03-dimension-lock}

先看一个几乎令人难以置信的两行代数事实（冻结声明 [`isLieAbelian_of_finrank_le_two`](lean:D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.isLieAbelian_of_finrank_le_two)，经典侧）：**在一维与二维世界里，只要度量在伴随演化下保持不变且非退化，非对易性就会被几何刚性彻底掐死。**

设 $L$ 是域 $K$ 上的有限维李代数，携带一个满足不变条件

$$
\Phi\bigl([x, y],\, z\bigr) \;=\; -\Phi\bigl(y,\, [x, z]\bigr) \qquad (\forall\, x, y, z \in L)
$$

的双线性型 $\Phi : L \times L \to K$（此处甚至不要求 $\Phi$ 对称）。利用反对称性 $[x, x] = 0$ 与 $[x, y] = -[y, x]$，立刻推出括号 $[x, y]$ 与 $x$、$y$ 在 $\Phi$ 的左侧槽位上同时正交：

$$
\Phi\bigl([x, y],\, x\bigr) \;=\; -\Phi\bigl(y,\, [x, x]\bigr) \;=\; 0, \qquad \Phi\bigl([x, y],\, y\bigr) \;=\; \Phi\bigl(x,\, [y, y]\bigr) \;=\; 0.
$$

现在检查维数 $\dim_K L \le 2$：若存在 $x, y \in L$ 使 $[x, y] \neq 0$，则 $x \neq 0$ 且 $x, y$ 必线性无关（若 $sx + ty = 0$，与 $x$ 取括号得 $t[x, y] = 0 \implies t = 0 \implies s = 0$），从而 $x, y$ 张成整个空间 $L$。但线性泛函 $\Phi([x, y], \cdot)$ 在生成元 $x$ 和 $y$ 上同时为零，故它在整个 $L$ 上恒为零！只要 $\Phi$ 左非退化（即由 $\forall z,\; \Phi(u, z) = 0$ 可推 $u = 0$），就必然导出 $[x, y] = 0$，矛盾！

这就说明，配备左非退化不变双线性型的一维与二维李代数只能交换。二维仿射李代数 $[H,E]=E$ 若要配备正定不变型，便会遇上 $\Phi(E,E)=\Phi([H,E],E)=\Phi(H,[E,E])=0$ 的矛盾。

于是，第一个能够容纳非对易不变几何的维度是 **$3$**。而在三维实李代数中，只要不变双线性型在非零向量上取正值，连结构常数都会被唯一锁死为三维叉乘！以下两条冻结定理位于经典 `Mathlib` 阴影侧，为三维叉乘与泡利结构提供严格的内核刚性基准：

::: {.theorem #thm-ch03-dim3-cross-bracket title="三维正定不变型非交换李代数的叉积锁定（经典阴影锚点）" lean="D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross"}
设 $L$ 为实数域 $\mathbb{R}$ 上的三维非交换李代数（$\dim_{\mathbb{R}} L = 3$ 且非阿贝尔），$\Phi : L \times L \to \mathbb{R}$ 为满足不变性 $\Phi([x, y], z) = -\Phi(y, [x, z])$ 且对一切 $x \neq 0$ 满足 $\Phi(x, x) > 0$ 的双线性型（不预先假设对称）。则存在 $L$ 的一组基 $b_0, b_1, b_2$ 与严格正实数 $c > 0$，使得：

1. 该基关于 $\Phi$ 标准正交：对一切 $i, j \in \{0, 1, 2\}$，$\Phi(b_i, b_j) = \delta_{ij}$；
2. 记 $v_b \in \mathbb{R}^3$ 为 $v \in L$ 在基 $b$ 下的坐标，则对一切 $x, y \in L$，李括号精确等于坐标叉积的正倍数：

   $$
   [x, y]_b \;=\; c\,(x_b \times y_b).
   $$
:::

::: {.proof}
因 $L$ 非交换，取 $x, y$ 使 $[x, y] \neq 0$。由不变性，$\Phi([x, [x, y]], y) = -\Phi([x, y], [x, y]) < 0$，故 $[x, [x, y]] \neq 0$。前述正交观察表明 $x$、$[x, y]$ 与 $[x, [x, y]]$ 两两在 $\Phi$ 的双槽位上正交且均非零；借助正定性将三者分别按正实倍数归一化为 $e_1, e_2, e_3$，立刻得到 $[e_1, e_2] = c\,e_3$（$c > 0$）。三枚两两正交单位向量构成三维空间的一组基，再利用不变性计算 $\Phi([e_2, e_3], e_1) = -\Phi(e_3, [e_2, e_1]) = c\,\Phi(e_3, e_3) = c$ 与 $\Phi([e_3, e_1], e_2) = c$，遂锁死全部基向量循环叉乘关系，双线性延拓即得对一切 $x, y$ 成立。本声明位于经典 `Mathlib` 阴影侧；完整证明由 Lean 内核检查。
:::

[@thm-ch03-dim3-cross-bracket] 顺手就把全部三维非紧非交换候选一扫而空（`ARGUED`）：海森堡代数 $H_3(\mathbb{R})$（$[X, Y] = Z$ 落在中心）导代数是真子代数，而叉积满足 $[L, L] = L$；$\mathfrak{sl}(2, \mathbb{R})$ 的伴随算子 $\operatorname{ad}_H$ 带有实特征值 $\pm 2$，而正倍数叉积对应的反对称矩阵的非零特征值必为纯虚数。三维非阿贝尔正定不变世界只剩下唯一赢家：旋转代数 $\mathfrak{so}(3) \cong \mathfrak{su}(2)$！

另一条经典阴影侧的冻结锚点从完全不同的角度——四维自旋因子上的正定格拉姆读出与相位平衡——再度锁定了同一个三维定向叉积：

::: {.theorem #thm-ch03-spinfactor-cross-lock title="四维自旋因子的三维有向叉积分类（经典阴影锚点）" lean="D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences"}
在四维实自旋因子载体 $E = \mathbb{R} \times \mathbb{R}^3$ 上，配标准约当代数乘积 $\operatorname{jordan}\bigl((s, x), (t, y)\bigr) = (st + x \cdot y,\, s y + t x)$、正锥 $\lVert x\rVert \le s$、序单位范数 $\lvert s\rvert + \lVert x\rVert$ 与全体正评价 $\alpha(s, x) = m s + v \cdot x$（$\lVert v\rVert \le m$）。若全域二元运算 $D : E \to E \to E$ 满足有向二标签复格拉姆半正定条件（`P2 D`）与 $\pm 1$ 相位平方平衡条件（`PB D`），则必存在全局定向 $\varepsilon \in \{\mathrm{plus}, \mathrm{minus}\}$ 使得：

1. 对一切 $(s, x), (t, y) \in E$，$D$ 精确等于对应定向的三维向量叉积通道 $D\bigl((s, x), (t, y)\bigr) = \bigl(0,\, \pm(x \times y)\bigr)$（即 $\operatorname{crossD}(\varepsilon)$）；
2. 同时导出全部结构后果 `Consequences D`（单位元湮灭、平移不变、实双线性、范数界、连续性、任意有限标签复格拉姆半正定以及约当—叉积重结合恒等式）与 $2 \times 2$ 复厄米泡利矩阵实现接口 `MatrixInterfaces`。
:::

::: {.proof}
先由 `P2 D` 在二阶复格拉姆阵上的厄米性与行列式非负性无正则性预设地推出 $D$ 反对称、比例输入归零与零行消去；再结合 `PB D` 在纯向量方向上的刚性分类锁死全局单一符号 $\varepsilon \in \{\mathrm{plus}, \mathrm{minus}\}$ 并推广到含标量分量的全体输入；最后将 $\mathrm{plus}$、$\mathrm{minus}$ 两种定向分别实现为 $2 \times 2$ 厄米矩阵的反序乘积 $BA$ 与正序乘积 $AB$，一次性验证全部有限格拉姆半正定与矩阵接口。本声明位于经典 `Mathlib` 阴影侧；完整证明由 Lean 内核检查。
:::

逆命题同样成立（经典侧冻结声明 [`complete_classification`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_classification)）：`P2 D` 与 `PB D` 同时成立，当且仅当存在定向 $\varepsilon$ 使 $D=\operatorname{crossD}(\varepsilon)$。

下图并置两个层次：低维李代数的不变型约束，以及三维有理射影旋转的整四元数非交换见证。

::: {.figure src="ch03-ternion-3d-lock"}
**低维李代数的括号与整三元数的次序。** 左图的非退化不变型迫使一维与二维李代数的括号归零。右图用两枚整四元数演示三维有理射影旋转的非交换见证。叉积分类与具体射线见证分别见 [@thm-ch03-dim3-cross-bracket] 与 [@thm-ch03-phalf-qhalf-noncommutative]。
:::

## 3.2 规范齐次整三元数流形 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$：免商集、免根号 {#sec-ch03-canonical-ternions}

经典阴影侧的刚性基准告诉我们，三维非阿贝尔几何正是四元数/旋转群的舞台。现在回到我们的零公理裸 CIC 建设任务：**怎样在完全不碰实数 $\mathbb{R}$、不碰平方根、不碰商公理 `Quot.sound` 的前提下，造出这颗三维非阿贝尔流形的可执行整数本体？**

先看为什么“强行把四元组归一为单位向量”会在第一步就碰壁：考虑最简单不过的 $90^\circ$ 绕第一坐标轴旋转的状态 $p_{\mathrm{Half}} = (1, 1, 0, 0)$。它的平方范数是 $1^2 + 1^2 + 0^2 + 0^2 = 2$，而 $2$ 不是整数平方数！如果执意把它变成单位四元数，立刻被迫引入无理数 $\frac{1 + \mathbf{i}}{\sqrt{2}}$，整座零公理有理建筑当场破功。

破局之法与[第二章](ch02-homogeneous-projective-line.md)如出一辙，只是从二维齐次对 $[P : Q] \in \mathbb{QP}^1$ 升维到四维齐次整四元组 $[w : x : y : z] \in \mathbb{QP}^3$——四个整数坐标模去非零缩放，恰好留下**严格 $3$ 个自由度**！更妙的是，只需两条纯整数操作就能把每条射影射线变成全宇宙唯一的规范代表元，彻底甩掉 `Quot.sound`：

1. 计算四元最大公约数 $g = \gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert) \ge 1$，将四个分量同时整除 $g$ 得到互素四元组 $(w', x', y', z')$；
2. 选取符号因子 $s \in \{+1, -1\}$，锁定**第一个非零分量为严格正整数**。

由此得到的规范子类型 `CanonProjTernion` 仅由纯整数构造：四个整数分量的相等逐一可判定，规范谓词取值于 `Prop`、其证明彼此定义等同，故它天生具备零公理可判定相等性，且一切物理观测量与三维旋转都在分子分母中**自动平方消去全部根号**！

::: {.definition #def-ch03-canonical-ternion title="规范齐次整三元数载体、三元迁移与无根号保真度（ARGUED）"}
定义**规范齐次整三元数流形** $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$（书中的规范非零子类型记作 `CanonProjTernion`）为满足规范谓词 $\operatorname{IsCanonical}(w, x, y, z)$ 的整数四元组集合：$(w, x, y, z) \neq (0, 0, 0, 0)$，$\gcd(\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert) = 1$，且第一个非零分量严格大于 $0$。记上述约分并锁正号的规范化算子为 $\operatorname{norm}$。对任意整四元组 $\mathbf{a} = (a_w, a_x, a_y, a_z)$ 与 $\mathbf{b} = (b_w, b_x, b_y, b_z)$（第 2 至第 4 款中的 $\mathbf{a}, \mathbf{b}, \mathbf{c}, \mathbf{p}$ 均要求非零），定义：

1. **纯整数哈密顿乘积与共轭**：$\bar{\mathbf{b}} := (b_w, -b_x, -b_y, -b_z)$，

   $$
   \mathbf{a}\mathbf{b} \;:=\; \begin{pmatrix}
   a_w b_w - a_x b_x - a_y b_y - a_z b_z \\
   a_w b_x + a_x b_w + a_y b_z - a_z b_y \\
   a_w b_y - a_x b_z + a_y b_w + a_z b_x \\
   a_w b_z + a_x b_y - a_y b_x + a_z b_w
   \end{pmatrix}^{\!\top}.
   $$

2. **无原点三元比较迁移**：

   $$
   [\mathbf{a}, \mathbf{b}, \mathbf{c}] \;:=\; \operatorname{norm}\bigl(\mathbf{a}\,\bar{\mathbf{b}}\,\mathbf{c}\bigr).
   $$

3. **无根号纯有理射影保真度**：记欧氏整内积 $\langle\mathbf{a}, \mathbf{b}\rangle := a_w b_w + a_x b_x + a_y b_y + a_z b_z$ 与平方范数 $\lVert\mathbf{a}\rVert^2 := \langle\mathbf{a}, \mathbf{a}\rangle \in \mathbb{Z}_{\ge 1}$，定义

   $$
   \kappa_{\mathrm{proj}}(\mathbf{a}, \mathbf{b}) \;:=\; \frac{\langle\mathbf{a}, \mathbf{b}\rangle^2}{\lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2} \;\in\; \mathbb{Q} \cap [0, 1].
   $$

4. **无根号三维有理伴随旋转**：对任意纯虚向量 $\mathbf{v} = (0, v_x, v_y, v_z) \in \mathbb{Q}^3$，

   $$
   \operatorname{Ad}(\mathbf{p})(\mathbf{v}) \;:=\; \frac{\mathbf{p}\,\mathbf{v}\,\bar{\mathbf{p}}}{\lVert\mathbf{p}\rVert^2} \;\in\; \mathbb{Q}^3, \qquad \operatorname{Ad}(\mathbf{p}) \;\in\; \mathrm{SO}(3, \mathbb{Q}).
   $$
:::

为什么三元迁移 $[\mathbf{a}, \mathbf{b}, \mathbf{c}] = \operatorname{norm}(\mathbf{a}\bar{\mathbf{b}}\mathbf{c})$ 永远不会把三个合法非零整三元数乘成零四元组 $(0, 0, 0, 0)$，又为何左右消去律与外结合律在射影层面上无条件成立？在零公理基础库 `OmegaMath` 中，我们甚至不需要把最大公约数约分硬塞进核心代数定律里：直接在整四元数 `Quaternion` 上取未约分三元代表元 $\operatorname{triad}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := (\mathbf{a}\bar{\mathbf{b}})\mathbf{c}$，并以纯整数缩放关系 `RayEquiv` 刻画有号射影共线（完全不碰 `Quot.sound`），下面四条零公理冻结定理一次性把范数乘性与流群公理钉死在裸 CIC 内核之中：

::: {.theorem #thm-ch03-quaternion-norm-and-heap-laws title="整四元数四平方乘性与射影流群公理" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_assoc"}
设 `Quaternion` 为 `Omega.Int` 上的整四元数类型，配哈密顿乘积 $\mathbf{a}\mathbf{b}$、共轭 $\bar{\mathbf{b}}$、自然数平方范数 $\lVert\mathbf{a}\rVert^2 := \operatorname{normSq}(\mathbf{a}) \in \mathbb{N}$、非零谓词 `Nonzero` 与整数三元代表元 $\operatorname{triad}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := (\mathbf{a}\bar{\mathbf{b}})\mathbf{c}$。称两枚整四元数 $\mathbf{a}, \mathbf{b}$ 满足射影射线等价 $\mathbf{a} \sim_{\mathrm{ray}} \mathbf{b}$（`RayEquiv a b`），若二者均非零且存在非零整数 $k, l \in \mathbb{Z} \setminus \{0\}$ 使 $k\mathbf{a} = l\mathbf{b}$。则在裸 CIC（仅依赖 `OmegaInit` 与 `OmegaMath`，零公理）中，以下四条定理全部成立：

1. **欧拉—拉格朗日四平方乘性**（[`normSq_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul)）：对一切 $\mathbf{a}, \mathbf{b} : \mathrm{Quaternion}$，

   $$
   \lVert\mathbf{a}\mathbf{b}\rVert^2 \;=\; \lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2.
   $$

2. **射线左消去律**（[`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)）：对一切非零 $\mathbf{x}, \mathbf{z} : \mathrm{Quaternion}$，

   $$
   \operatorname{triad}(\mathbf{x}, \mathbf{x}, \mathbf{z}) \;\sim_{\mathrm{ray}}\; \mathbf{z}.
   $$

3. **射线右消去律**（[`triad_right_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption)）：对一切非零 $\mathbf{x}, \mathbf{z} : \mathrm{Quaternion}$，

   $$
   \operatorname{triad}(\mathbf{x}, \mathbf{z}, \mathbf{z}) \;\sim_{\mathrm{ray}}\; \mathbf{x}.
   $$

4. **射线外结合律**（[`triad_assoc`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_assoc)）：对一切非零 $\mathbf{x}, \mathbf{y}, \mathbf{z}, \mathbf{u}, \mathbf{v} : \mathrm{Quaternion}$，

   $$
   \operatorname{triad}\bigl(\operatorname{triad}(\mathbf{x}, \mathbf{y}, \mathbf{z}),\, \mathbf{u},\, \mathbf{v}\bigr) \;\sim_{\mathrm{ray}}\; \operatorname{triad}\bigl(\mathbf{x},\, \mathbf{y},\, \operatorname{triad}(\mathbf{z}, \mathbf{u}, \mathbf{v})\bigr).
   $$
:::

::: {.proof}
第 1 款将乘积 $\mathbf{a}\mathbf{b}$ 的四个整数分量平方展开，交叉项两两精确抵消，化为 $(a_w^2 + a_x^2 + a_y^2 + a_z^2)(b_w^2 + b_x^2 + b_y^2 + b_z^2)$ 并由自然数映射单射性落回 $\mathbb{N}$；由此立见任意三枚非零整四元数的三元积满足 $\lVert\mathbf{a}\bar{\mathbf{b}}\mathbf{c}\rVert^2 = \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\lVert\mathbf{c}\rVert^2 \ge 1$，永不退化为零。第 2、3 款直接利用共轭乘积恒等式 $\mathbf{x}\bar{\mathbf{x}} = \lVert\mathbf{x}\rVert^2\mathbf{1}$ 与 $\bar{\mathbf{z}}\mathbf{z} = \lVert\mathbf{z}\rVert^2\mathbf{1}$，分别得出 $\operatorname{triad}(\mathbf{x}, \mathbf{x}, \mathbf{z}) = \lVert\mathbf{x}\rVert^2\mathbf{z}$ 与 $\operatorname{triad}(\mathbf{x}, \mathbf{z}, \mathbf{z}) = \lVert\mathbf{z}\rVert^2\mathbf{x}$；非零假设保证标量因子 $\lVert\mathbf{x}\rVert^2$ 与 $\lVert\mathbf{z}\rVert^2$ 均非零，按 `RayEquiv` 的定义即与 $\mathbf{z}$、$\mathbf{x}$ 共射线。第 4 款由整四元数乘法结合律直接给出分量逐项相等 $\bigl(((\mathbf{x}\bar{\mathbf{y}})\mathbf{z})\bar{\mathbf{u}}\bigr)\mathbf{v} = (\mathbf{x}\bar{\mathbf{y}})\bigl((\mathbf{z}\bar{\mathbf{u}})\mathbf{v}\bigr)$，再结合 `triad` 的非零闭合性与 `RayEquiv` 自反性即得。本声明仅依赖 `OmegaInit` 与 `OmegaMath`，传递公理闭包为空集。完整证明由 Lean 内核检查。
:::

若重复位置只要求射线相同，可以对它们独立取代表元。比如左吸收中的两个代表元取为 $a\mathbf{x}$ 和 $b\mathbf{x}$，原始输出便是 $ab\lVert\mathbf{x}\rVert^2\mathbf{z}$。同号时，它与 $\mathbf{z}$ 在正有理数缩放下等价。异号时，它与 $-\mathbf{z}$ 等价。右吸收中两个重复位置的标量也以乘积进入结果。在允许任意非零有理数缩放的射线空间里，两种符号给出同一结果。

有了四平方乘性与流群公理，接下来要锁死读数通道：如何不借实数柯西—施瓦茨不等式、全凭整数恒等式证出射影保真度 $\kappa(\mathbf{a}, \mathbf{b}) \le 1$，并确认它在共同流群平移下精确不变？答案藏在四维拉格朗日恒等式里——$\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$ 与 $\langle\mathbf{a}, \mathbf{b}\rangle^2$ 的差值，恰好等于六枚 $2 \times 2$ 普吕克子式（Plücker minors）的整数平方和！这三条定理同样落在零公理 `OmegaInit` 与 `OmegaMath` 内核层中：

::: {.theorem #thm-ch03-lagrange-and-kappa-invariance title="四维拉格朗日恒等式、射影保真度上界与流群平移不变性" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_le_one D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant"}
对整四元数 $\mathbf{a} = (a_w, a_x, a_y, a_z)$ 与 $\mathbf{b} = (b_w, b_x, b_y, b_z)$，记欧氏整内积为 $\langle\mathbf{a}, \mathbf{b}\rangle := \mathbf{a}\cdot\mathbf{b} \in \mathbb{Z}$，在 `Omega.IntRatio` 中定义射影保真度 $\kappa(\mathbf{a}, \mathbf{b}) := \operatorname{IntRatio.value}\bigl(\langle\mathbf{a}, \mathbf{b}\rangle^2,\, \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\bigr)$，并定义六枚 $2 \times 2$ 普吕克子式的平方和为

$$
\begin{aligned}
\operatorname{minorSquares}(\mathbf{a}, \mathbf{b}) \;:=\;& (a_w b_x - a_x b_w)^2 + (a_w b_y - a_y b_w)^2 + (a_w b_z - a_z b_w)^2 \\
&+ (a_x b_y - a_y b_x)^2 + (a_x b_z - a_z b_x)^2 + (a_y b_z - a_z b_y)^2 \;\in\; \mathbb{Z}.
\end{aligned}
$$

则在裸 CIC（仅依赖 `OmegaInit` 与 `OmegaMath`，零公理）中，以下三条定理成立：

1. **四维拉格朗日恒等式**（[`lagrange_identity`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity)）：对一切 $\mathbf{a}, \mathbf{b} : \mathrm{Quaternion}$，

   $$
   \lVert\mathbf{a}\rVert^2\,\lVert\mathbf{b}\rVert^2 - \langle\mathbf{a}, \mathbf{b}\rangle^2 \;=\; \operatorname{minorSquares}(\mathbf{a}, \mathbf{b}).
   $$

2. **射影保真度上界**（[`kappa_le_one`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_le_one)）：对一切非零 $\mathbf{a}, \mathbf{b} : \mathrm{Quaternion}$，在有号分数序关系 `IntRatio.Le` 下满足

   $$
   \kappa(\mathbf{a}, \mathbf{b}) \;\le\; 1.
   $$

3. **流群右平移不变性**（[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)）：对一切 $\mathbf{a}, \mathbf{b}, \mathbf{u}, \mathbf{v} : \mathrm{Quaternion}$，只要 $\mathbf{u}, \mathbf{v}$ 非零，即在 `IntRatio.Equivalent` 下成立

   $$
   \kappa\bigl(\operatorname{triad}(\mathbf{a}, \mathbf{u}, \mathbf{v}),\, \operatorname{triad}(\mathbf{b}, \mathbf{u}, \mathbf{v})\bigr) \;\equiv\; \kappa(\mathbf{a}, \mathbf{b}).
   $$
:::

::: {.proof}
第 1 款在八元整多项式环上直接展开两侧，四对角项 $a_i^2 b_i^2$ 彼此消去，其余十二个平方项 $a_i^2 b_j^2$（$i \ne j$）与六个交叉项 $-2a_i a_j b_i b_j$（$i < j$）恰好配成六枚 $2 \times 2$ 行列式平方 $(a_i b_j - a_j b_i)^2$ 之和。第 2 款由每个整数平方非负立即推出 $\operatorname{minorSquares}(\mathbf{a}, \mathbf{b}) \ge 0$，代入第 1 款即得 $\langle\mathbf{a}, \mathbf{b}\rangle^2 \le \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$；因 $\mathbf{a}, \mathbf{b}$ 非零，分母 $\lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2$ 严格为正，按 `IntRatio.Le` 定义直接证得 $\kappa(\mathbf{a}, \mathbf{b}) \le 1$。第 3 款令 $\mathbf{p} := \bar{\mathbf{u}}\mathbf{v}$；由 $\mathbf{u}, \mathbf{v}$ 非零知 $\mathbf{p}$ 非零且平方范数 $n := \lVert\mathbf{p}\rVert^2 > 0$。结合律给出 $\operatorname{triad}(\mathbf{a}, \mathbf{u}, \mathbf{v}) = \mathbf{a}\mathbf{p}$，而右乘 $\mathbf{p}$ 使内积满足 $\langle\mathbf{a}\mathbf{p}, \mathbf{b}\mathbf{p}\rangle = \langle\mathbf{a}, \mathbf{b}\rangle\,n$（平方放大 $n^2$ 倍），同时由 [@thm-ch03-quaternion-norm-and-heap-laws] 第 1 款使分母满足 $\lVert\mathbf{a}\mathbf{p}\rVert^2\lVert\mathbf{b}\mathbf{p}\rVert^2 = \lVert\mathbf{a}\rVert^2\lVert\mathbf{b}\rVert^2\,n^2$；分子与分母同乘正整数因子 $n^2$ 在 `IntRatio.Equivalent` 中精确消去（若 $\mathbf{a}$ 或 $\mathbf{b}$ 为零则两端同为 `undefined` 亦等价）。本声明仅依赖 `OmegaInit` 与 `OmegaMath`，传递公理闭包为空集。完整证明由 Lean 内核检查。
:::

实际 Lean 载体 `Omega.Ternion.ProjTernion` 只要求代表元的平方范数为正。其三元积保留原始乘积，因此 $p_{\mathrm{Half}}\overline{p_{\mathrm{Half}}}\,p_0=2p_0=(2,0,0,0)$ 与 $p_0$ 共射线，代表元却不同。右消去 $p_0\overline{p_{\mathrm{Half}}}\,p_{\mathrm{Half}}$ 同样得到 $2p_0$。原始外结合律本身已有分量等式，见底层的 `triad_assoc_eq`。

规范模型的桥接由四条冻结声明完成。每条非零整四元数的有理射线上恰有一个规范代表元，即四个分量互素且首个非零分量为正的那一个（[`canonical_representative_unique`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.canonical_representative_unique)）。唯一性的理由很短：若两个互素四元组共射线，写成 $\mathbf{b}=(m/n)\mathbf{a}$，其中 $m,n$ 互素且 $n>0$，则 $n$ 整除 $\mathbf{a}$ 的每个分量，故 $n=1$，再由 $\mathbf{b}$ 互素得 $\lvert m\rvert=1$，首个非零分量取正便强制 $m=1$。于是两个非零整四元数共射线，当且仅当它们的规范代表元逐分量相等（[`ray_iff_canonical_eq`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.ray_iff_canonical_eq)）。三元积对每个槽位的非零缩放只会改变整体标量，因此先把三个输入约分再相乘，最终的规范代表元不变（[`canonical_triad_reduction`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.canonical_triad_reduction)）。对最终代表元施以 $\operatorname{norm}$，射线消去律变成逐分量等式，外结合律也传到规范模型，结果仍是规范代表元（[`canonical_triad_laws`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/CanonicalRay.canonical_triad_laws)）。这四条声明的严格端公理为 `[]`，官方端记有 `propext`。

规范代表元上的读数性质仍由手工推导给出（`ARGUED`）。读数在缩放下不变。六个子式同时为零当且仅当两非零向量共射线，因此 [@thm-ch03-lagrange-and-kappa-invariance] 也给出规范模型的分离。读数平方保证非负，$1$ 与 $\mathbf{i}$ 给出零读数。共同左乘与右乘都让内积和平方范数按同一个正因子伸缩。有限格拉姆半正定性则来自下述投影坐标，二次型等于 $\sum_{i,j}(\sum_k c_k P(\mathbf{a}_k)_{ij})^2$。

**保留符号的四射线手算（`ARGUED`）。** 若只按正有理数缩放取等价类，每条射影射线都有两个提升。给 $1,\mathbf{i},\mathbf{j},\mathbf{k}$ 的射线各选一个提升，以 $s(x)$ 表示所选单位代表元。无论怎样选，$[\mathbf{i},1,\mathbf{i}]$ 所在的射影射线是 $1$ 的射线，而提升后的乘积 $s(\mathbf{i})\overline{s(1)}s(\mathbf{i})=-s(1)$，落在相反的正比例等价类。因而任何统一的选符号规则都无法保全这四条射线上的三元积。

固定中间射线 $y$，将每个所选代表元右乘 $s(y)^{-1}$。此时中间代表元变为 $1$，三元积化为两个平移后外槽代表元的乘积。两个外槽中至少一个等于 $y$ 的七种有序情形都保全三元积。两个外槽相等且异于 $y$ 的三种情形都失败，因为平移后的纯虚基单位平方为 $-1$。其余六种有序情形组成三对，交换外槽会将两个不同纯虚基单位的乘积取反，而射影目标相同，所以每对恰有一种成功。由此，全部 $16$ 种符号选择都恰好保全 $64$ 个有序三元组中的 $40$ 个。

取两个相同的有号提升时，$x\bar x=\lVert x\rVert^2$ 为正标量，所以即使只除去正有理缩放，两条吸收律也成立。若两处只是同一条射影射线，分别取 $x$ 与 $-x$ 就会使左吸收的原始结果翻号。在正有理缩放的商上，每条射影射线保留两个相反的提升。截面从中选定一个，但任意截面都会在 $[\mathbf{i},1,\mathbf{i}]$ 上失配，因为两个同号的 $\mathbf{i}$ 相乘得到 $-1$，使所选的标量提升翻号。

**保留符号时的六射线算例（手推）**。取 $r=-(1+\mathbf{i}+\mathbf{j}+\mathbf{k})/2$、$w=\mathbf{i}-\mathbf{j}$。直接相乘得 $r^3=1$、$w^2=-2$、$wrw^{-1}=r^{-1}$。写 $g_{a,e}=r^aw^e$，其中 $a$ 模 $3$，$e\in\{0,1\}$。三条旋转射线都有非零标量部分，且彼此不同，另外三条射线为纯虚，右乘 $w^{-1}$ 可见它们也两两不同。在只模去正有理数缩放的等价类上，$g_{a,e}g_{b,f}$ 等于 $(-1)^{ef}g_{a+(-1)^e b,e\oplus f}$ 的类，其中 $\oplus$ 表示模 $2$ 加法。模去所有非零有理数缩放时，因子 $(-1)^{ef}$ 消失，得到六阶二面体群。

由于 $y\bar y$ 是正有理数，$x\bar y z$ 与 $xy^{-1}z$ 在这两个商中均给出同一个三元积。输入 $(a,e),(b,f),(c,g)$ 的结果标号为 $(d,h)=(a+(-1)^{e\oplus f}(c-b),e\oplus f\oplus g)$。在保留符号的商中，对应代表元的积额外带有符号 $(-1)^{(e\oplus f)(g\oplus f)}$。任取一个截面，用 $s_e(a)\in\{\pm1\}$ 表示它在 $g_{a,e}$ 前选的符号。实际积与结果处所选提升是否一致，由下面的符号判定，取值为 $+1$ 时一致。

$$
(-1)^{(e\oplus f)(g\oplus f)}s_e(a)s_f(b)s_g(c)s_h(d).
$$

左右消去对每个截面都成立。短见证 $[w,1,w]$ 的射影结果是 $1$，但提升后的积总与截面在 $1$ 处选定的符号相反，因为两个外项的符号相消，而 $w^2=-2$。

还能精确求出最佳截面。令 $C_e(t)=\sum_{a\bmod 3}s_e(a)s_e(a+t)$。固定三个输入的奇偶标号后，每组有 $27$ 个三元组。若四个标号的奇偶值都为 $e$，由 $a-b=d-c$ 得到该组的一致数减去不一致数为 $\sum_t C_e(t)^2$。在其余六组中，每种奇偶值各出现两次。有相同奇偶值的两项可配对，使两对的下标差同为 $t$，于是每组的四符号乘积之和为 $\sum_t C_0(t) C_1(t)$。六组中四组保留这个和，两组将它反号。合计得到一致数减去不一致数为 $\sum_t (C_0(t)+C_1(t))^2$。

总有 $C_e(0)=3$。若 $s_e$ 恒定，则 $C_e(1)=C_e(2)=3$，否则两者都为 $-1$。两组符号都恒定时，$216$ 个有序三元组中有 $162$ 个一致，恰有四个截面达到这个数目。其余六十个截面各有 $130$ 个一致。

**八面体射线截面的精确枚举（`NUM`）。** 用本节的四分之一转动 $t=1+\mathbf{i}$ 可以量化这种失配。令 $G$ 为由 $\{\pm1,\pm\mathbf{i},\pm\mathbf{j},\pm\mathbf{k}\}$ 与 $r=-(1+\mathbf{i}+\mathbf{j}+\mathbf{k})/2$ 生成的二十四元群。$t$ 的共轭作用保持 $G$，且 $t^2=2\mathbf{i}$，故 $G$ 与 $Gt$ 在正有理缩放的商中合成一个四十八元群。两部分的平方范数分别为 $1$ 与 $2$，它们在有理平方类中不同。再识别正负号就得到二十四条八面体旋转射线，各有十二条落在这两个陪集。

对每个有序三元组，用整数哈密顿乘法求出固定提升的产物符号 $\sigma$。再乘以三个输入及输出处的截面符号，结果为 $+1$ 时截面保持该三元积。把每条计数按这四个位置中出现奇数次的指标集合归并，可用整数沃尔什变换逐一求出全部 $2^{24}$ 个截面的保持次数。每个同陪集块的上限都是 $1080/1728$。同时达到这两个上限时，混合三元组至多保持 $5616/10368$。混合块的上限为 $5888/10368$，达到它的 $2304$ 个截面在每个同陪集块中各保持 $1000$ 个。这些截面也恰好达到总上限 $7888/13824$。这里的分数是对相应有序三元组均匀抽样的精确保持概率。

在 $24$ 条八面体旋转射线上，比较两组有号提升时可以独立对两个陪集各作一次整体翻号。这里的有号提升只模去正有理缩放。两个陪集各有 $12$ 条射线，按平方范数的有理平方类 $1$ 与 $2$ 区分。若两组提升在两类中分别有 $m_0,m_1$ 个符号不一致，最少的单独翻号次数为 $\min(m_0,12-m_0)+\min(m_1,12-m_1)$。同时对两组提升施以同一个有号左乘、右乘或取逆，会置换射线并保持或交换两个陪集，故保持这个距离。

一个可以用整数乘法复算的例子（NUM）取 $u=-1-\mathbf{i}-\mathbf{j}-\mathbf{k}$、$v=1+\mathbf{i}$，将提升 $a u^r v^e$ 按 $e=0,1$、$r=0,1,2$、$a=1,\mathbf{i},\mathbf{j},\mathbf{k}$ 依次排列，$a$ 变化最快。将每个陪集首项的符号固定为列表中所取的符号，其余位置按顺序从低位到高位编码，翻号记为 $1$。以 $\mathbf{i},\mathbf{j},u,v$ 的有号左乘与右乘及取逆生成轨道，每一步重新固定首项符号。掩码 $0$ 和 $43$ 各生成一个大小为 $192$ 的轨道，掩码 $1057$ 生成一个大小为 $64$ 的轨道。

从前两个轨道各任取一个元素，数出第三个轨道在距离 $3,6,7,8,9,10,11,12$ 处的元素数目，两次都得到 $2,6,6,12,18,12,6,2$，其余距离的计数为零。直接比较掩码 $0$ 和 $43$ 与目标轨道的固定符号代表元时，普通汉明距离超过 $12$ 的计数分别为 $14$ 和 $16$。允许陪集整体翻号后，两组完整的距离分布相同。

另一种做法是保留有号单位旋量。两种载体及其读数的区别如下，没有附声明的步骤为手工推导。

- **射影商载体 `CanonProjTernion`（$\mathbb{QP}^3 \cong \mathrm{SO}(3, \mathbb{Q})$）**：锁定首非零项为正，把 $+\mathbf{a}$ 与 $-\mathbf{a}$ 粘成同一射线，伴随旋转 $\operatorname{Ad}(\mathbf{p})$ 一一对应有理三维旋转群，即有理矩阵是特殊正交矩阵，当且仅当它是某个非零整四元数的伴随矩阵，而给出同一矩阵的非零整四元数恰好组成一条有理射线（[`special_orthogonal_iff_unique_ray`](lean:D5/S3/Quantum/AURICOmega/RationalRotation/QuaternionRay.special_orthogonal_iff_unique_ray)）；其射线核 $\kappa_{\mathrm{proj}}(\mathbf{a}, \mathbf{b}) = \operatorname{Tr}\bigl(P(\mathbf{a})P(\mathbf{b})\bigr)$（其中 $P(\mathbf{a}) = \frac{\mathbf{a}\mathbf{a}^\top}{\lVert\mathbf{a}\rVert^2} \in \mathrm{Sym}_4(\mathbb{Q})$）的特征秩为 **$10$**，它能写成 $m$ 项有理值函数乘积之和 $\sum_k f_k(\mathbf{a})g_k(\mathbf{b})$，当且仅当 $m\ge10$（[`projective_fidelity_rank_ten`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.projective_fidelity_rank_ten)）。在实单位四元数模正负号的载体上，同式读数 $\langle u,v\rangle^2$ 的特征秩恰为 $10$，已由经典侧冻结声明 [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten) 给出。
- **有号单位旋量（$S^3(\mathbb{Q}) \subset \mathrm{Sp}(1)$）**：保留 $+u$ 与 $-u$ 的区别，承载有号核 $\kappa_{S^3}(u,v)=(1+\langle u,v\rangle)/2$。伴随作用以 $\{\pm1\}$ 为核，二对一覆盖能提升为有理单位旋量的旋转子群。该子群是 $\mathrm{SO}(3,\mathbb{Q})$ 的真子群，见[第五章](ch05-rational-cayley-rotations.md)。有号核在同样的意义上秩为 **$5$**（[`signed_fidelity_rank_five`](lean:D5/S3/Quantum/AURICOmega/RationalSpinor/KernelRank.signed_fidelity_rank_five)），第四章用整五元组作出达到它的格拉姆见证。

用两根相互垂直的指针可以看出这个真子群。绕 $\mathbf k$ 转 $90^\circ$ 时，第一根指针从 $\mathbf i$ 指向 $\mathbf j$。有理单位旋量 $(1+\mathbf k)(1-\mathbf i)/2$ 能使第一根指针到位。若还要求第二根从 $\mathbf j$ 指向 $-\mathbf i$，两根指针就唯一确定了旋转。所有实现它的四元数都是 $1+\mathbf k$ 的标量倍数，而它的平方范数为 $2$，有理标量无法把它化为单位。再转一个直角，射线 $(1+\mathbf k)^2=2\mathbf k$ 就有了有理单位代表 $\mathbf k$。

两根指针还可以量出有限精度的代价。设有理单位旋量的最简坐标为 $(A,B,C,D)/H$，用旋转矩阵之差的算子范数衡量整个标架的误差。相对于上述直角转动，误差平方乘以 $H^2$ 等于 $2(A-D)^2+4B^2+4C^2$。下面的最小误差由有限整数枚举得到（`NUM`）。分母上限从 $2$ 提到 $3$ 时，最小误差由 $\sqrt2$ 降到 $2/3$，达到它的旋量 $(2,1,0,2)/3$ 略微倾斜了转轴。上限提到 $5$ 时，绕原轴的旋量 $(4,0,0,3)/5$ 把误差降至 $\sqrt2/5$。若用第一个正纵坐标的 ζ 零点的相位为这次转动计时，$\gamma_1t=\pi/2$ 给出同一标架实验的时刻。

若在两倍时刻再读一次，须用同一枚旋量 $U$ 比较 $U^2$ 与理想的半转 $R^2$。分母上限为 $10$ 时，轴上的 $(3,0,0,4)/5$ 与稍偏轴的 $(7,1,1,7)/10$ 给出相同的单次误差平方 $2/25$。第二次读数怎样打破平局？令 $x=1-2|AD|/H^2$，则半转误差平方为 $4x(2-x)$。前一枚的 $x=1/25$，误差平方为 $196/625$；后一枚的 $x=1/50$，误差平方降至 $99/625$，也达到了该预算下两次读数取最坏值的最优精度（`NUM`，有限整数枚举）。

同一射线的两次出现可以独立选号。例如 $\mathbf{i}\overline{(-\mathbf{i})}\,1=1\bar{\mathbf{i}}(-\mathbf{i})=-1$。在这两个吸收律算例中，重复输入的两枚代表元分别取了异号，输出也随之翻号。射线等价允许负比例，因此两式在射影商中都给出单位射线。

若要比较整组选号，可取由 $1+\mathbf{i}$ 和 $-1-\mathbf{i}-\mathbf{j}-\mathbf{k}$ 生成的立方体旋转群。它的 $24$ 条射线按平方范数的有理平方类 $1$ 与 $2$ 分成两个 $12$ 元陪集。每条射线选择一个有号提升，并允许在任一陪集内整体翻号。在偶、奇两陪集分别有 $m_0,m_1$ 处选号不同时，所需的最少逐点翻号数为 $\min(m_0,12-m_0)+\min(m_1,12-m_1)$。整体翻号把对应的不同数换成其补数。对两组选号同时作左右平移或取逆，会一起置换两组的射线和提升，因此保持这一距离。

按三元积保号的次数比较这些选号，分别统计全偶、全奇及混合输入的有序三元组。三个输入连同输出在每个陪集内共出现偶数次，因此整体翻号不改变是否保号。整数四元数穷举（NUM）给出两个不可同时改进的计数组 $(1080,1080,5616)$ 和 $(1000,1000,5888)$。前一组在左右平移和取逆下分成三个轨道，大小为 $192,192,64$，任意两轨道之间都至少要翻 $3$ 处，且都能取到这个下界。后一组只有一个 $576$ 元轨道，与前三个轨道的最小距离均为 $8$。特别地，两个同为 $192$ 元的轨道到 $64$ 元轨道等距。

## 3.3 整三元数手算演练：锚点、三拍闭合与非交换见证 {#sec-ch03-worked-calculations}

抽象定义说得再漂亮，不如拿五枚最简单的整四元组亲手算一遍。下面的每一步只用到小学整数加减乘与最大公约数约分，却一口气演完三维非对易旋转、无 $\sqrt{2}$ 伴随作用与三拍精确闭合。

::: {.example #ex-ch03-five-anchors-and-closure title="五枚整三元数锚点、三拍闭合、伴随旋转与非交换见证（NUM）"}
取五枚规范整三元数：

$$
\begin{aligned}
p_0 &= (1, 0, 0, 0), & p_{\mathrm{Half}} &= (1, 1, 0, 0), & q_{\mathrm{Half}} &= (1, 0, 1, 0), \\
p_{\mathrm{Inf}} &= (0, 1, 0, 0), & g_{120} &= (1, 1, 1, 1).
\end{aligned}
$$

逐项手算核验如下：

1. **无根号有理保真度谱**：各锚点平方范数依次为 $1, 2, 2, 1, 4$，相对过去基点 $p_0$ 的保真度直接给出精确分数：

   $$
   \begin{aligned}
   \kappa_{\mathrm{proj}}(p_0, p_0) &= 1, & \kappa_{\mathrm{proj}}(p_0, p_{\mathrm{Half}}) &= \frac{1^2}{1 \cdot 2} = \frac{1}{2}, & \kappa_{\mathrm{proj}}(p_0, q_{\mathrm{Half}}) &= \frac{1}{2}, \\
   \kappa_{\mathrm{proj}}(p_0, p_{\mathrm{Inf}}) &= 0, & \kappa_{\mathrm{proj}}(p_0, g_{120}) &= \frac{1^2}{1 \cdot 4} = \frac{1}{4},
   \end{aligned}
   $$

   且两枚绕正交轴各转四分之一圈的锚点之间的互保真度为 $\kappa_{\mathrm{proj}}(p_{\mathrm{Half}}, q_{\mathrm{Half}}) = \frac{1^2}{2 \cdot 2} = \frac{1}{4}$。

2. **不含 $\sqrt{2}$ 的整系数 $90^\circ$ 伴随旋转**：尽管 $\lVert p_{\mathrm{Half}}\rVert^2 = 2$ 不是平方数，直接计算 $(1 + \mathbf{i})(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})(1 - \mathbf{i}) = 2x\mathbf{i} - 2z\mathbf{j} + 2y\mathbf{k}$，除以 $\lVert p_{\mathrm{Half}}\rVert^2 = 2$ 立即得到纯整数旋转

   $$
   \operatorname{Ad}(p_{\mathrm{Half}})(x, y, z) \;=\; (x,\; -z,\; y), \qquad \operatorname{Ad}(p_{\mathrm{Half}}) \;\in\; \mathrm{SO}(3, \mathbb{Z}),
   $$

   正是绕 $x$ 轴的精确右手 $90^\circ$ 旋转（将 $\mathbf{j} \mapsto \mathbf{k}$、$\mathbf{k} \mapsto -\mathbf{j}$）！同时检查现在倍增：$[p_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}] = \operatorname{norm}\bigl((1 + \mathbf{i})\cdot 1 \cdot (1 + \mathbf{i})\bigr) = \operatorname{norm}(0, 2, 0, 0) = (0, 1, 0, 0) = p_{\mathrm{Inf}}$，把[第二章](ch02-homogeneous-projective-line.md)的一维对径闭环原封不动地嵌进了三维流形。

3. **`g120 = (1, 1, 1, 1)` 三拍射影闭合与左消去核验**：以 $p_0$ 为基点连续复合 $g_{120}$（$\lVert g_{120}\rVert^2 = 4$）：
   - 第二拍：未约分积 $(1 + \mathbf{i} + \mathbf{j} + \mathbf{k})^2 = (-2, 2, 2, 2)$（核对模方：$4 + 4 + 4 + 4 = 16 = 4 \times 4$），除以 $\gcd = 2$ 得 $(-1, 1, 1, 1)$，首非零项为负故翻号得 $g_2 = (1, -1, -1, -1)$；
   - 第三拍：未约分积 $(1 - \mathbf{i} - \mathbf{j} - \mathbf{k})(1 + \mathbf{i} + \mathbf{j} + \mathbf{k}) = (4, 0, 0, 0)$（核对模方：$16 = 4 \times 4$），除以 $\gcd = 4$ 精确回到 $g_3 = (1, 0, 0, 0) = p_0$！（若不锁正号以保留自旋双覆叠，第三拍未翻号积为 $(-1, 1, 1, 1)(1, 1, 1, 1) = (-4, 0, 0, 0) \to (-1, 0, 0, 0)$，须走满六拍才回到 $(+1, 0, 0, 0)$，见 [@thm-ch04-g120-spin-six-beat-orbit]。）
   - 左消去核验：$[p_{\mathrm{Half}}, p_{\mathrm{Half}}, g_{120}] = \operatorname{norm}\bigl((1+\mathbf{i})(1-\mathbf{i})(1+\mathbf{i}+\mathbf{j}+\mathbf{k})\bigr) = \operatorname{norm}(2, 2, 2, 2) = (1, 1, 1, 1) = g_{120}$。

4. **一步纯整数非交换见证**：分别按两种顺序在 $p_0$ 处复合 $p_{\mathrm{Half}}$ 与 $q_{\mathrm{Half}}$：

   $$
   \begin{aligned}
   [p_{\mathrm{Half}},\, p_0,\, q_{\mathrm{Half}}] &= \operatorname{norm}\bigl((1 + \mathbf{i})(1 + \mathbf{j})\bigr) = (1, 1, 1, 1) = g_{120}, \\
   [q_{\mathrm{Half}},\, p_0,\, p_{\mathrm{Half}}] &= \operatorname{norm}\bigl((1 + \mathbf{j})(1 + \mathbf{i})\bigr) = (1, 1, 1, -1).
   \end{aligned}
   $$

   第一行的未约分乘积 $(1 + \mathbf{i})(1 + \mathbf{j}) = (1, 1, 1, 1)$ 已由冻结声明 [`two_half_beat_closure`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.two_half_beat_closure) 在整四元数上证成，官方端与严格端的公理记录均为空；第二行的反序乘积不在该声明之内，由上面的手算给出。

   两者在第四分量上显式分裂（$+1 \neq -1$），互保真度为 $\frac{(1 + 1 + 1 - 1)^2}{4 \cdot 4} = \frac{1}{4}$。三行整数乘法便见证了规范模型的非交换性。
:::

这些锚点生成的立方体旋转群共有 $24$ 条射线，可按是否保持由交替顶点组成的一个固定正四面体分成两个陪集。在正有理数缩放下，每条射线有两个带符号的提升。每条射线选定一个提升后，统计同号的有序三元积，即实际输出与其射线的所选提升相同。依次记三个输入全在第一陪集、全在第二陪集、跨陪集的计数。将各陪集内整体翻号视为同一种选择。整四元数的精确穷举（NUM）表明，达到 $(1080,1080,5616)$ 的选择在左乘、右乘和取逆下分为 $192$、$192$ 和 $64$ 个选择的三个轨道。达到 $(1000,1000,5888)$ 的选择构成一个有 $576$ 个选择的轨道。平移保持三元积，取逆交换两个外侧输入，因此同一轨道内的同号计数只可能交换两个同陪集分量。

上述第 4 款中两枚绕正交轴各转四分之一圈的锚点的次序敏感分裂并不止于手工验算：无需约分、无需商集公理 `Quot.sound`，下面这条冻结在零公理基础库 `OmegaInit` 与 `OmegaMath` 中的见证定理直接在射影射线等价关系 `Ternion.RayEquiv` 上锁死了非交换性：

::: {.theorem #thm-ch03-phalf-qhalf-noncommutative title="绕正交轴各转四分之一圈的锚点的射影三元非交换见证" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.phalf_qhalf_noncommutative"}
在零公理库 `OmegaMath`（仅依赖 `OmegaInit` 与 `OmegaMath`，零公理）中，取整四元数锚点 $p_0 := (1, 0, 0, 0)$、$p_{\mathrm{Half}} := (1, 1, 0, 0)$ 与 $q_{\mathrm{Half}} := (1, 0, 1, 0)$，沿用 [@thm-ch03-quaternion-norm-and-heap-laws] 中的整数三元代表元 $\operatorname{triad}(\mathbf{a}, \mathbf{b}, \mathbf{c}) := (\mathbf{a}\bar{\mathbf{b}})\mathbf{c}$ 与射影射线等价关系 $\sim_{\mathrm{ray}}$（`Ternion.RayEquiv`）。则反序三元积不共射线：

$$
\neg\Bigl(\operatorname{triad}(p_{\mathrm{Half}},\, p_0,\, q_{\mathrm{Half}}) \;\sim_{\mathrm{ray}}\; \operatorname{triad}(q_{\mathrm{Half}},\, p_0,\, p_{\mathrm{Half}})\Bigr).
$$
:::

::: {.proof}
按整数四元数乘法直接展开得 $\operatorname{triad}(p_{\mathrm{Half}}, p_0, q_{\mathrm{Half}}) = (1, 1, 1, 1)$ 与 $\operatorname{triad}(q_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}) = (1, 1, 1, -1)$。反设二者满足 `Ternion.RayEquiv`，则存在非零整数 $k, l \in \mathbb{Z} \setminus \{0\}$ 使 $k(1, 1, 1, 1) = l(1, 1, 1, -1)$。比较标量分量 $w$ 得 $k = l$，比较第四分量 $z$ 得 $k = -l$，从而推出 $l = -l$；在 `Omega.Int` 上该等式迫使 $l = 0$，与 $l \neq 0$ 矛盾。由此直接在不依赖任何经典公理的裸 CIC 内核中见证了 `AXIOM-Ω` 法则 III 在 $\mathbb{T}_3(\mathbb{Q})$ 上的严格非交换性。本声明仅依赖 `OmegaInit` 与 `OmegaMath`，传递公理闭包为空集。完整证明由 Lean 内核检查。
:::

**交换性判据（书面推导）。** 在单位射线 $[1]$ 处，取非零有理四元数代表元 $a=(s,u)$ 与 $b=(t,v)$，其中 $s,t$ 为标量部分，$u,v$ 为向量部分。反序乘积 $ab$ 与 $ba$ 有相同的非零平方范数，因此若共射线，二者只可能相等或互为相反数。由哈密顿乘法，$ab-ba=(0,2u\times v)$，$ab+ba=2(st-u\cdot v,\,sv+tu)$。若 $u\times v\ne0$，则 $sv+tu=0$ 蕴含 $s=t=0$。所以 $[ab]=[ba]$ 当且仅当 $u\times v=0$，或 $a,b$ 都是纯四元数且 $u\cdot v=0$。后一种情形可用 $\mathbf{i}\mathbf{j}=\mathbf{k}$ 与 $\mathbf{j}\mathbf{i}=-\mathbf{k}$ 验算，规范化后两种次序都给出 $(0,0,0,1)$。由 $ab-ba$ 的平方范数还可直接读出反序积的互保真度 $\kappa_{\mathrm{proj}}(ab,ba)=\bigl(1-2\lVert u\times v\rVert^2/(\lVert a\rVert^2\lVert b\rVert^2)\bigr)^2$。独立地以非零有理数缩放两个输入，两个原始乘积同乘一个非零因子，故规范坐标与这一读数均保持不变。

::: {.example #ex-ch03-octahedral-sign-distance title="八面体旋转射线的符号距离（NUM）"}
在 [@thm-ch03-quaternion-norm-and-heap-laws] 的消去律中，同一射线的两次出现可分别选择代表元。只翻转其中一次的符号，原始三元积的符号也随之翻转，两个结果仍在同一条射线上。若在每条射线上保留一个符号选择，可进一步比较整组选择。八面体旋转群的 $24$ 条射线按平方范数的有理平方类 $1$ 和 $2$ 分成两个各含 $12$ 条射线的陪集。按平方类相乘计算，三元积的三个输入与输出合计在每个陪集中出现偶数次，所以整个陪集的翻转保持三元积的符号符合性。若两个选择在两个陪集分别有 $m_0$、$m_1$ 处不同，允许独立翻转陪集后，距离为 $\min(m_0,12-m_0)+\min(m_1,12-m_1)$。

取 $u=-1-\mathbf{i}-\mathbf{j}-\mathbf{k}$、$v=1+\mathbf{i}$。按 $e=0,1$、$r=0,1,2$、$a=1,\mathbf{i},\mathbf{j},\mathbf{k}$ 的次序列出 $a u^r v^e$，其中 $a$ 变化最快。把每个陪集的首项固定为列表给出的符号，余下的翻转从低位到高位编码为位掩码。以 $\mathbf{i},\mathbf{j},u,v$ 分别作左乘与右乘，再加上取逆作为生成操作。每步之后重新固定两个首项的符号。用整数四元数乘法反复执行这些操作，掩码 $0$、$43$ 与 $277639$ 生成的三个轨道分别含 $192$、$192$ 与 $576$ 个符号选择。

从前两个轨道的任一成员到第三个轨道的成员，距离 $8,9,10,11,12$ 对应的计数均为 $6,72,204,216,78$，其余距离的计数为零。上述操作保持允许陪集翻转后的距离，并置换目标轨道的成员，因此各源轨道内的距离分布恒定。若只允许同时翻转全部 $24$ 个符号，从掩码 $0$ 与 $43$ 到目标轨道，距离为 $8$ 的计数分别变成 $2$ 与 $6$。
:::

## 3.4 实连续统阴影的完备化边界：从秩五单射嵌入到单位四元数同构 {#sec-ch03-real-shadow-completion}

在收束第一卷之前，还剩最后一道画龙点睛的检验：**我们用纯整数搭起的三维有理三元数骨架，一旦投射到经典实数分析的阴影世界中，与母公理 `AXIOM-Ω` 的无预设拓扑分类定理究竟是什么关系？**

在经典阴影侧，`TernaryComparison` 从一开始就配备实值读数，并要求消去、结合、对称、分离、非负、双侧不变及对实系数的有限格拉姆半正定。在此载体上，非交换性与链连通性已迫使任一欧氏特征实现的维数至少为 $5$（`five_le_of_hasFeatureRank`）。链连通性指对每个 $\varepsilon>0$，任意两点可由相邻读数 $>1-\varepsilon$ 的有限链相连。若再有触零性及到 $\mathbb{R}^5$ 的特征实现，得到下面的单射结论。

::: {.theorem #thm-ch03-rank-five-embedding title="秩五三元比较结构的单位四元数单射嵌入（经典阴影锚点）" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonRankFive.exists_unitQuaternion_embedding"}
设 $C=(M,\operatorname{tri},\kappa)$ 为上述实值三元比较结构。若 $C$ 非交换、链连通、触零（对每个 $\varepsilon>0$ 都有 $\kappa(x,y)<\varepsilon$ 的一对点），且存在 $\varphi:M\to\mathbb{R}^5$ 使 $\kappa(x,y)=\langle\varphi(x),\varphi(y)\rangle$（`HasFeatureRank 5`），则存在单射 $u:M\to\mathrm{Sp}(1)$，使得对一切 $x,y,z\in M$：

$$
u\bigl(\operatorname{tri}(x, y, z)\bigr) \;=\; u(x)\,u(y)^{-1}\,u(z), \qquad \kappa(x, y) \;=\; \frac{1 + \langle u(x), u(y)\rangle_{\mathbb{R}}}{2}.
$$
:::

::: {.proof}
取特征像的张成子空间 $W \subseteq \mathbb{R}^5$，利用左平移诱导等距锁定闭凸包最小范数不动点 $m \neq 0$，并在正交补 $E = (\mathbb{R} m)^\perp$（维数至多为 $4$）上将左、右平移实现为彼此交换的两族正交等距。结合非交换性与链连通（保证左平移群由不含反号特征向量的元生成），迫使 $\dim_{\mathbb{R}} E = 4$ 并在 $E$ 上建立四元数坐标，导出单射 $q : M \to \mathrm{Sp}(1)$ 使 $\kappa(x, y) = a + (1 - a)\langle q(x), q(y)\rangle$（$a = \lVert m\rVert^2 < 1$）。触零性迫使 $a \le \frac{1}{2}$，而单位四元数幂次实部压至 $-\operatorname{Re} p$ 以下配合链连通性迫使 $a \ge \frac{1}{2}$，唯一锁定 $a = \frac{1}{2}$；取共轭 $u = \bar{q}$ 即把反序积转为正序三元积并保持内积。本声明位于经典 `Mathlib` 阴影侧；完整证明由 Lean 内核检查。
:::

有理单位四元数群 $S^3(\mathbb{Q})$ 给出单射可以有真像的例子（手工推导）。取实值读数 $(1+\langle u,v\rangle)/2$，特征向量为 $(1,u)/\sqrt{2}$。$\mathbf{i},\mathbf{j}$ 见证非交换，$\pm1$ 见证触零。有理球极参数在实参数空间稠密，其像在实单位球面稠密。将实球面上一条连接两端的路径切成足够短的段，并用有理单位点逼近分点，就得到任意精度的有限链。这个可数群满足嵌入定理的全部假设。下面再要求读数完备性（`ReadingComplete`）。若 $\kappa(x_m,x_n)$ 在 $m,n$ 同趋无穷时趋于 $1$，须存在 $a\in M$ 使 $\kappa(x_n,a)\to 1$。在单位四元数像上，这是弦距 $d_\kappa=2\sqrt{1-\kappa}$ 的柯西完备性。

::: {.theorem #thm-ch03-rank-five-isomorphism title="读数完备的秩五三元比较结构同构于单位四元数（经典阴影锚点）" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv"}
在 [@thm-ch03-rank-five-embedding] 的全部假设之上，再设 $C$ 满足读数完备性（`ReadingComplete C`）。则对任意指定基点 $o \in M$，存在双射 $u : M \simeq \mathrm{Sp}(1)$，使得 $u(o) = 1$，且对一切 $x, y, z \in M$ 有

$$
u\bigl(\operatorname{tri}(x, y, z)\bigr) \;=\; u(x)\,u(y)^{-1}\,u(z), \qquad \kappa(x, y) \;=\; \frac{1 + \langle u(x), u(y)\rangle_{\mathbb{R}}}{2}.
$$
:::

::: {.proof}
取 [@thm-ch03-rank-five-embedding] 给出的单射并左乘 $u(o)^{-1}$ 使其满足 $u(o) = 1$；左乘单位四元数保内积且保三元迁移，于是像集 $H$ 构成 $\mathrm{Sp}(1)$ 的非交换链连通子群。由恒等式 $\kappa(a, b) = 1 - \frac{1}{4}\operatorname{dist}(a, b)^2$，任何在 $\mathrm{Sp}(1)$ 中收敛的 $H$ 中序列其原像的读数一致趋于 $1$，读数完备性立即保证极限点落在 $H$ 内，故 $H$ 在 $\mathrm{Sp}(1)$ 中闭。而 $\mathrm{Sp}(1)$ 中任何闭的、链连通的、非交换子群必等于整个 $\mathrm{Sp}(1)$，从而 $u$ 是双射。本声明位于经典 `Mathlib` 阴影侧；完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch03-shadow-boundary title="有理骨架与实阴影的精确分工（MODEL）"}
两条秩五定理都在实值比较结构上起步。完备性补上的是单射之像闭合这一步，在全部共同假设下由此得到满射。对这里的有号有理单位子群，其弦距完备化是实单位球面。规范整三元数用的是秩 $10$ 的平方读数，且会识别对径点。第四章的二次核桥给出二者在有理单位旋量上的读数关系。
:::

**有理圆读数的统一弦距界。**

**书面论证（ARGUMENT，未经 Lean 验证）。** 读数接近 $1$ 能否定量控制两点的弦距？下面在 $S^1=\{\rho\in\mathbb C:|\rho|=1\}$ 上给出一个有限公式的完整比较。对整数 $k\ge2$，令

$$
m=k-1,\qquad C_k=\binom{2k}{k}-1,\qquad
 e_k=\frac1{4C_k},\qquad A_k=2m+2e_k,\qquad D_k=4m,
$$

并定义实值读数

$$
F_k(\rho)=\frac{A_k+\sum_{h=1}^{m}(\rho^h+\rho^{-h})
-e_k(\rho^k+\rho^{-k})}{D_k}.
$$

当 $\rho$ 的实部、虚部均为有理数时，这就是[原生归一化 Laurent 核](https://github.com/the-omega-institute/omegamath/blob/8198d9e54de369d04754f4ceb3c72960398305c8/src/OmegaMath/Matrix/LagrangeSchur/RationalLaurentNormalizedKernel.lean#L33)在参数 $n=k-2$、两点相对值 $\rho=\bar z w$ 处的有理值公式。对任意两个有理单位点 $z,w$，已由 Lean 验证：这个读数总在 $[0,1]$ 之内（[`kernel_bounds`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_bounds)），并且等于 $1$ 当且仅当 $z=w$（[`kernel_eq_one_iff`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_eq_one_iff)）。例如 $k=2$、$z=1$、$w=(3+4i)/5$ 时，读数为 $104/125$。这里把同一个有限式延伸到整个复单位圆，所用的经典分析论证不属于原生内核验证。

写 $d=|1-\rho|^2$，并令 $B_k=(4m)^{-1}\sum_{h=1}^{m}h^2=k(2k-1)/24$。对所有 $\rho\in S^1$ 与所有 $k\ge2$，有统一比较

$$
\frac{75}{608}\,d\ \le\ 1-F_k(\rho)\ \le\ B_kd.
$$

左侧等号恰在以下情形成立：$\rho=1$（任意 $k$），或者 $k=3$ 且 $\rho=-1$。因此，除去对角点 $\rho=1$ 后，商 $(1-F_k(\rho))/d$ 的全族最小值为 $75/608$，仅在 $(k,\rho)=(3,-1)$ 取得。

先设 $\rho\ne1$。记 $d_h=|1-\rho^h|^2$、$L_h=d_h/d$ 及 $R_k=(1-F_k(\rho))/d$。由 $A_k=2m+2e_k$ 直接得到

$$
1-F_k(\rho)=\frac{\sum_{h=1}^{m}d_h-e_kd_k}{4m},\qquad
R_k=\frac{\sum_{h=1}^{m}L_h-e_kL_k}{4m}.
$$

因 $1-\rho^k=(1-\rho)\sum_{j=0}^{k-1}\rho^j$，三角不等式给出 $L_k\le k^2$。还需要对任意 $m\ge1$ 都成立的估计 $\sum_{h=1}^{m}L_h\ge m/2$。取共轭后可写 $\rho=e^{i\theta}$，其中 $0<\theta\le\pi$。令 $Q=\sum_{h=1}^{m}\cos(h\theta)$；所需估计等价于 $Q\le m(1+\cos\theta)/2$。

若 $\theta\le\pi/m$，则每个 $h\theta\in[\theta,\pi]$，故 $Q\le m\cos\theta\le m(1+\cos\theta)/2$。若 $\theta>\pi/m$，置 $s=\sin(\theta/2)$。正弦的凹性给出 $s\ge\sin(\pi/(2m))\ge1/m$，而有限几何和给出

$$
1+2Q=\frac{\sin((m+\tfrac12)\theta)}s\le\frac1s,
\qquad \frac{1/s-1}{2}\le m(1-s^2).
$$

第二个不等式乘以 $2s$ 后等价于 $(1-s)[2ms(1+s)-1]\ge0$，由 $1/m\le s\le1$ 成立。因 $1-s^2=(1+\cos\theta)/2$，两种情形都得到所需的余弦和界。于是

$$
R_k\ge\frac18-b_k,\qquad b_k=\frac{k^2}{16(k-1)C_k}.
$$

中心二项式满足 $\binom{2k+2}{k+1}/\binom{2k}{k}=4-2/(k+1)>3$，故 $C_{k+1}>3C_k$，进而

$$
\frac{b_{k+1}}{b_k}<\frac{(k+1)^2(k-1)}{3k^3}<1\qquad(k\ge2).
$$

这控制了全部无限尾部：当 $k\ge5$ 时，$b_k\le b_5=25/16064$，所以

$$
R_k\ge\frac{1983}{16064}=\frac{75}{608}+\frac{27}{305216}>\frac{75}{608}.
$$

余下三个指标可逐项手算。令 $c=\operatorname{Re}\rho<1$。当 $k=2$ 时，$R_2=(9-c)/40>1/5$。当 $k=4$ 时，$e_4=1/276$、$\sum_{h=1}^{3}L_h=4(c+3/4)^2+7/4$ 且 $L_4\le16$，故 $R_4\ge(7/4-16/276)/12=467/3312>1/8$。当 $k=3$ 时，直接因式分解得到

$$
R_3-\frac{75}{608}=\frac{(c+1)(38-c)}{152}\ge0.
$$

在 $-1\le c<1$ 上，此式仅于 $c=-1$ 为零，即 $\rho=-1$。这也说明最小值由一枚有理单位点取得。最后补回 $\rho=1$：归一化给出 $F_k(1)=1$，未除以 $d$ 的左侧等号对所有 $k$ 都成立。

上界只需在亏量恒等式中舍去非正项 $-e_kd_k$，并用 $d_h\le h^2d$。当 $z,w$ 为有理单位点、$\rho=\bar zw$ 时，每个固定的 $k\ge2$ 都有经 Lean 验证的两侧界（下界 [`kernel_coercivity`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_coercivity)，上界 [`kernel_gap_upper_bound`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.kernel_gap_upper_bound)）：

$$
\frac{d}{5(k-1)}\ \le\ 1-F_k(\rho)\ \le\ \frac{1^2+2^2+\cdots+(k-1)^2}{4(k-1)}\,d.
$$

仍取 $k=2$、$\rho=(3+4i)/5$，则 $d=4/5$，三项依次为 $4/25$、$21/125$、$1/5$。右侧系数就是 $B_k$，闭式 $k(2k-1)/24$ 由平方和公式手工推出。左侧系数在 $k=2$ 时为 $1/5$，胜过统一常数 $75/608$，由 $R_2=(9-c)/40$ 又知它不能再加大（手工推导）。当 $k\ge3$ 时，它至多为 $1/10$，不及 $75/608$。实圆上的两侧比较、统一常数 $75/608$ 及其等号条件仍以本段书面论证为依据。

本节引用的有理核声明共六条，都来自同一模块。它们在严格端的公理为 `[]`，依赖库为 `OmegaInit`、`OmegaMath` 与移植库 `OmegaMathlib`，后者供应核的定义所用的二项式系数。官方端各记有一条 `propext`。

对任意单位圆点列 $(z_j)$ 与每个固定 $k$，代入 $\rho=\bar z_jz_\ell$ 可知：$1-F_k(\bar z_jz_\ell)\to0$ 当且仅当 $|z_j-z_\ell|\to0$（$j,\ell\to\infty$）。因此，该读数的柯西条件与弦距柯西条件相同。对有理单位点列，把上面的有理两侧界夹逼取极限，就得到这两个方向（手工推导）。这项比较不赋予核任意有限阶格拉姆半正定性，也不使有理单位圆成为完备空间；有理单位点的弦距柯西列仍可趋向无理单位点。

**小段凯莱圆弧上的三点格拉姆障碍。**

**书面论证（ARGUMENT，未经 Lean 验证）。** 前面的锐弦距界控制点的分离。对原来的 $k=2$ 读数，一段足够短的圆弧上任意三个不同点，已经给出负的格拉姆行列式。以下只在声明过的实圆扩张中讨论，令

$$
\begin{aligned}
q(t)&=\frac{1+it}{1-it},\\
f_2(x)&=\frac{11+10x-x^2}{20},\\
K(t,s)&=f_2\!\left(\operatorname{Re}(\overline{q(t)}q(s))\right).
\end{aligned}
$$

这里 $t,s$ 为实数。这没有把无理纵坐标识别成高斯有理数，也没有新增原生载体。

先看一个点和两个点：它们的格拉姆矩阵总是半正定。对角元为 $1$，而在 $-1\le x\le1$ 上，

$$
\begin{aligned}
f_2(x)&=\frac{(1+x)(11-x)}{20}\ge0,\\
1-f_2(x)&=\frac{(1-x)(9-x)}{20}\ge0.
\end{aligned}
$$

因此每个非对角元都在 $[0,1]$ 内，二点行列式非负。

这是一般事实在 $k=2$ 时的情形。经 Lean 验证，对每个 $k\ge2$，只要有理单位点 $z_i$ 的个数 $N\le k$，则对任意符号的有理权重 $w_i$ 都有 $\sum_{i,j}w_iw_jF_k(\bar z_iz_j)\ge0$，节点允许重复（[`energy_nonnegative`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.energy_nonnegative)）。例如 $k=2$ 时取 $1$ 与虚数单位 $i$ 为节点，权重为 $1,-1$，由 $F_2(i)=11/20$ 得能量 $2-11/10=9/10$。有理单位点在实圆上稠密，$F_k$ 又连续，所以实单位点与实权重也满足同一不等式（手工推导）。下面的三点障碍表明，$k=2$ 时个数上限 $2$ 不能放宽到 $3$。

现取三个单位圆点 $z_0,z_1,z_2$，令 $K_{ij}=f_2(\operatorname{Re}(\overline{z_i}z_j))$，并记

$$
\begin{aligned}
d&=|z_0-z_1|^2,\qquad &S&=d+e+f,\\
e&=|z_0-z_2|^2,\qquad &U&=de+df+ef,\\
f&=|z_1-z_2|^2,\qquad &T&=def.
\end{aligned}
$$

它们的普通点积格拉姆矩阵秩至多为二。把矩阵元 $1-d/2$、$1-e/2$、$1-f/2$ 代入其零行列式，得到

$$
S^2-4U+T=0.
$$

平方弦距为 $d$ 时，比较读数为 $1-d/5-d^2/80$。令 $a=K_{01}$、$b=K_{02}$、$c=K_{12}$，按 $1+2abc-a^2-b^2-c^2$ 展开比较矩阵的行列式。在代入圆周关系之前，精确的多项式恒等式为

$$
\begin{aligned}
256000\det K
={}&T(36S^2+704S-1536-5T)\\
&-(S^2-4U+T)\bigl(40(S+16)^2-4T\bigr).
\end{aligned}
$$

所以在圆周上，

$$
\det K=\frac{T}{256000}\bigl(36S^2+704S-1536-5T\bigr).
$$

这是恒等式，不是从有限组三点算例推得的结论。

多项式 $36S^2+704S-1536$ 在 $S\ge0$ 上递增。因此，$S\le32/25$ 时，

$$
36S^2+704S-1536-5T\le-\frac{359936}{625}<0.
$$

三个点互不相同时，$d,e,f>0$，故 $T>0$，格拉姆行列式严格为负。这是局部条件，并未声称整个圆周上的任意三点都给出负行列式。

保证这一条件的一个显式凯莱区间是 $|t_i|\le1/5$。由精确弦距公式，

$$
|q(t_i)-q(t_j)|^2
=\frac{4(t_i-t_j)^2}{(1+t_i^2)(1+t_j^2)}
\le4(t_i-t_j)^2.
$$

将三个参数按 $u\le v\le w$ 排序，则

$$
\begin{aligned}
\sum_{i<j}(t_i-t_j)^2
&=(v-u)^2+(w-v)^2+(w-u)^2\\
&\le2(w-u)^2\le\frac8{25}.
\end{aligned}
$$

所以 $S\le32/25$。这个闭区间内任意三个不同参数都给出负行列式。一组具体的实权重是 $(ac-b,ab-c,1-a^2)$，其二次型等于 $(1-a^2)\det K<0$。这些权重不必是有理数。

应用于零点时，使用[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位，并给定实际非平凡零点的不同正纵坐标 $\gamma_j\ge5/2$。此时 $\rho_j=1/2+i\gamma_j$，且

$$
\begin{aligned}
\frac{\rho_j-1}{\rho_j}&=q\!\left(\frac1{2\gamma_j}\right),\\
0<\frac1{2\gamma_j}&\le\frac15.
\end{aligned}
$$

[RH 到临界线的引理](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Weil/ZetaCore/Statement.lean#L146)给出上述实部，其显式参数 `RiemannHypothesis` 由前述冻结定理供应；[现有凯莱恒等式](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Analytic/LiCausalTrichotomy.lean#L393)给出上述相对点公式。这里需要不同高度，重复的重数标签不能代替。因此，任何包含这样一个三点组的目录，首次格拉姆失败的最小点数都是三。在同一组实际节点上，由二次型的连续性可取有理权重近似并保留严格负值；节点和矩阵元仍不必为有理数。

现有的[高处零点窗口定理](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Weil/ZeroInfinitude/WindowZero.lean#L557)给出常数 $R>0,T_0$，使每个 $T\ge T_0$ 附近距离不超过 $R$ 的窗口内都有实际零点纵坐标。取 $H=5/2$、$B=\max(T_0,H+R+1)$，再取窗口中心 $B+j(2R+1)$，其中 $j=0,1,2,\ldots$。这些互不相交的窗口给出任意多个大于 $H$ 的不同纵坐标，无需声称首个零点的数值。这一零点供应不依赖经典黎曼猜想的定理；上文只用该定理把所选零点放在临界线上。行列式结论仍由这里的书面论证负责。

对每个 $k\ge2$，$F_k$ 都有一个 $2k$ 点的失败见证（手工推导）：取全部 $2k$ 次单位根 $\zeta^j$（$\zeta=e^{i\pi/k}$），配权重 $(-1)^j$，则 $0\le h<k$ 的各阶加权和 $\sum_j(-1)^j\zeta^{jh}$ 都为零，$h=k$ 时等于 $2k$，格拉姆能量恰为 $-8k^2e_k/D_k<0$。例如 $k=2$ 时能量为 $-2/5$。

当 $k=2$ 时，这四个单位根 $\pm1,\pm i$ 都是有理点。当 $k\ge3$ 时，其中必有坐标无理的点（手工推导，$\mathbb{Q}(i)$ 里的单位根只有 $\pm1,\pm i$）。只用有理单位点，也能对每个 $k\ge2$ 造出 $2k$ 点的失败见证。取 $z_j=q(j)=(1+ij)/(1-ij)$，$i$ 为虚数单位，权重取整数 $w_j=(-1)^j\binom{2k-1}{j}(1+j^2)^{k-1}$，其中 $0\le j<2k$。经 Lean 验证，这些点都在单位圆上，两两不同，能量恰为（[`witness_energy_negative`](lean:D5/S3/LinearAlgebra/Matrix/RationalLaurentKernel.witness_energy_negative)）

$$
-\,\frac{e_k\,4^{2k-1}\,\bigl((2k-1)!\bigr)^2}{2(k-1)\prod_{j=0}^{2k-1}(1+j^2)}\ <\ 0.
$$

当 $k=2$ 时，四个点为 $1,\ i,\ (-3+4i)/5,\ (-4+3i)/5$，权重为 $1,-6,15,-10$，能量为 $-72/125$。当 $k=3$ 时，能量为 $-4608/4199$。所以在有理单位圆上，$k$ 个节点以内能量必非负，到 $2k$ 个节点就已经可以为负。

上文的局部三点判据只用上面显示的行列式恒等式。它讨论未经逐项平方的原读数，不给出物理识别。

**书面论证（ARGUMENT，未经 Lean 验证）。** 在状态对角线上加入固定修正，还能在实际零点目录上得到一个正核，但几何后果有所不同。由[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个实际非平凡零点可写成 $\rho=1/2+i\gamma$。对不同的正纵坐标令 $z_\gamma=(\rho-1)/\rho$，则

$$
D=\sum_{\gamma>0}|z_\gamma-1|^2
=\sum_{\gamma>0}\frac1{1/4+\gamma^2}<\infty.
$$

这里每个不同高度只计一次。现有的[带重数逆平方可和定理](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.lean#L268)供应有限性：每个重数至少为一，且 $1/(1/4+\gamma^2)\le1/\gamma^2$。前面的窗口定理保证目录无限，各求和项为正还给出 $D>0$。不要求零点像为有理数，也不假定这个和的数值。下面的目录修正计算仍讨论 $F_k$ 的同一个实圆周延拓。

对 $k\ge2$，令 $m=k-1$、$a=e_k/(2m)$、$b=1/(2m)$。对以不同目录状态为指标的有限支撑实权重，记 $s=\sum_iw_i$、$M_h=\sum_iw_iz_i^h$、$U=M_k-s$。展开有限傅里叶公式得

$$
\begin{aligned}
E_k&=\sum_{i,j}w_iw_jF_k(\bar z_i z_j)\\
&=\frac12|s-2aU|^2+b\sum_{h=1}^{m}|M_h|^2-(a+2a^2)|U|^2.
\end{aligned}
$$

由几何级数界 $|z^k-1|\le k|z-1|$ 及柯西--施瓦茨不等式，$|U|^2\le k^2D\sum_iw_i^2$。记 $C_k=\binom{2k}{k}-1$，则 $k\ge2$ 时 $C_{k+1}>3C_k$，所以 $e_kk^2\le1/5$、$a\le1/40$。因此

$$
(a+2a^2)k^2D\le\frac{21D}{200m}\le\frac{21D}{200}.
$$

故同一个修正量 $\lambda=21D/200$ 同时适用于全部 $k\ge2$。在这个目录上定义

$$
R_{k,\lambda}(x,y)=\frac{F_k(\bar x y)+\lambda\mathbf1_{x=y}}{1+\lambda}.
$$

这个核的对角线为一，任意有限大小的格拉姆矩阵都半正定。重复采样时，先按实际状态合并权重：归一化前新增能量是 $\lambda\sum_x|\sum_{i:x_i=x}w_i|^2$。指示函数判断的是状态相等。上述修正量只是充分界，不声称是最小修正。

几何上存在代价。固定 $k$，取 $N$ 个不同目录状态。原有限傅里叶矩阵的秩至多为 $2k+1$，故修正后的矩阵秩至少为 $N-(2k+1)$。无限目录因而给出无界的特征秩。此外，对不同的 $x,y$，

$$
1-R_{k,\lambda}(x,y)\ge\frac{\lambda}{1+\lambda}>0.
$$

由于 $D<\infty$，任何无重复枚举都趋于一，是弦距柯西序列；而修正后读数的柯西序列恰好是最终常值的序列。改变的是柯西结构；原目录作为拓扑子空间本来就是离散的，因为目录点只向不在目录中的 $1$ 聚集。这里得到的是指定目录上的有限支撑半正定证书，不供应 $\ell^2$ 上有界的无限格拉姆算子，也不供应有限秩的圆周或四元数完备化。修正及这些限制的组合结论仍由书面论证负责。

**书面论证（ARGUMENT，未经 Lean 验证）。** 之前的障碍针对原读数。对其标量输出作非线性变换，可以恢复一个已有的正读数。下面的书面计算只恢复这一已有读数，不引入新模型。这里改变了格拉姆矩阵的条目；先前的负行列式仍适用于未改变的原读数。对单位向量 $q,r\in\mathbb R^d$，令 $c=q\cdot r\in[-1,1]$、$y=f_2(c)$，则

$$
\begin{aligned}
u&=\frac{1+c}{2},\\
y&=\frac{u(6-u)}5,\\
\Phi(y)&=3-\sqrt{9-5y}=u.
\end{aligned}
$$

事实上，$9-5y=(3-u)^2$ 且 $2\le3-u\le3$，所以主平方根的符号正确。定义恢复后的读数 $K_\Phi(q,r)=\Phi(f_2(q\cdot r))$。

对任意有限组 $q_i$ 和任意实权重 $w_i$，记 $s=\sum_iw_i$、$A_\ell=\sum_iw_iq_{i,\ell}$。其格拉姆能量为

$$
\begin{aligned}
\sum_{i,j}w_iw_jK_\Phi(q_i,q_j)
&=\frac12\left(s^2+\sum_{\ell=1}^d A_\ell^2\right)\\
&\ge0.
\end{aligned}
$$

这包括重复采样点，并在任意矩阵大小上证明半正定性。特征向量为 $(1,q)/\sqrt2$，故秩至多为 $d+1$。

恢复也保留原来的小缺陷几何。令 $\delta=\|q-r\|^2$，则精确分解与界为

$$
\begin{aligned}
1-y&=\frac{(1-K_\Phi)(5-K_\Phi)}5,\\
1-y&\le1-K_\Phi\le\frac54(1-y),\\
\delta&=4(1-K_\Phi).
\end{aligned}
$$

所以，两两读数趋于一，当且仅当弦距趋于零。原读数与恢复后的读数在给定载体上有相同的柯西序列。这一比较并不证明稠密性，也不添加状态。

在圆周上，特征缩为 $(1,\operatorname{Re}z,\operatorname{Im}z)/\sqrt2$。圆周上任意三个不同点都不共线，故它们恢复后的格拉姆秩恰为三；包含它们的目录的核秩也恰为三。这里的精确秩指各个有限格拉姆矩阵的秩的最大值，而不只是特征映射给出的上界。整个单位四元数球面上的[现有有符号四元数模型](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.lean#L72)具有[五坐标特征实现](https://github.com/the-omega-institute/trureturing/blob/cc79bb363f1a6fb35ea597aa419415430412049b/D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.lean#L166)。其中五个状态 $1,-1,i,j,k$ 给出格拉姆行列式 $1/8$，所以精确秩为五。这是经典实四元数模型。由经典黎曼猜想的冻结定理，实际零点像 $(\rho-1)/\rho$ 仍在一个复单位圆上：三个不同的像给出秩三。它们不供应整个球面、新作用、目录闭合性或物理识别。

在原生有理算术中，只对已认证的实际像解码。在这一已认证的像上，恢复值是在此分支上满足 $5y=u(6-u)$ 的唯一有理数 $u\in[0,1]$。输入必须来自实际有理载体的像；仅有有理性和区间归属并不能供应这份证书。这一关系图不提供一般的有理平方根运算；例如 $\Phi(3/5)=3-\sqrt6$ 是无理数。实际零点的纵坐标也不必为有理数。

**书面论证（ARGUMENT，未经 Lean 验证）。** 有理像的认证还有一个整体层面：每一对读数都能由有理坐标的单位四元数实现，并不保证所有标签能共用一组这样的状态。即使整张表在实数上相容，这个障碍仍会出现。以 $e_1,e_2,e_3,e_4$ 表示标准坐标单位向量，对三个标签 $0,1,2$ 指定内积矩阵 $C$，并令 $Y_{ij}=f_2(C_{ij})$：

$$
\begin{aligned}
C&=\begin{pmatrix}1&0&0\\0&1&1/2\\0&1/2&1\end{pmatrix},\\
Y_{01}=Y_{02}&=\frac{11}{20},\\
Y_{12}&=\frac{63}{80},\\
Y_{ii}&=1.
\end{aligned}
$$

这里的两两实现分别选取见证，不要求预先共享状态。内积为零的每一对可用 $e_1,e_2$；内积为 $1/2$ 的一对可用 $e_1$ 与 $(1,1,1,1)/2$。这些向量都有有理坐标且模长为一。整张表也有同时成立的实数实现：

$$
\begin{aligned}
q_0&=e_1,\\
q_1&=e_2,\\
q_2&=(0,1/2,\sqrt3/2,0).
\end{aligned}
$$

三个向量线性无关，所以 $C$ 正定，且 $\det C=3/4$。但这一行列式本身不能排除有理的 $3\times4$ 格拉姆分解；长方形因子没有行列式必须为有理平方的要求。

真正的障碍来自剩余两个坐标。假设有理单位向量 $q_0,q_1,q_2\in\mathbb Q^4$ 同时实现 $C$。若 $q_0=e_1$，保留坐标；否则取有理的豪斯霍尔德反射

$$
\begin{aligned}
v&=q_0-e_1,\\
H&=I-\frac{2vv^{\mathsf T}}{v^{\mathsf T}v},\\
v^{\mathsf T}q_0&=1-q_{0,1},\\
v^{\mathsf T}v&=2(1-q_{0,1})>0.
\end{aligned}
$$

它满足 $H^{\mathsf T}H=I$、$Hq_0=e_1$，同时保留全部内积及坐标的有理性。变换后的 $q_1$ 与 $e_1$ 正交；在 $e_1^\perp$ 的三个坐标中再作同样的有理反射，就能在固定 $e_1$ 的同时把 $q_1$ 送到 $e_2$；已经等于 $e_2$ 时仍取恒等变换。于是第三个向量必须具有形式

$$
\begin{aligned}
q_2&=(0,1/2,a,b),\\
a,b&\in\mathbb Q,\\
a^2+b^2&=\frac34.
\end{aligned}
$$

这不可能。清除分母，取整数 $A=2Da$、$B=2Db$ 和正整数 $D$，便有 $A^2+B^2=3D^2$。在所有这样的整数解中选取 $D$ 最小者。模三的平方只有零与一，因此 $A$ 与 $B$ 都被三整除；原等式继而迫使 $D$ 也被三整除。将三者同时除以三，得到一个更小的正 $D$，矛盾。两次有理反射只是证明中的坐标变换，不要求把它们实现为四元数门。

由于 $f_2$ 在 $[-1,1]$ 上严格递增，任何通过同一 $f_2$ 内积公式实现 $Y$ 的单位状态组，都必须具有原来的内积矩阵 $C$；换一个逆分支不能避开障碍。因此，这张完全有理的读数表有分别成立的有理两点见证，也有整体的实数见证，却没有整体的有理四维见证。在对称、对角线为一，且“每一对都可在 $\mathbb Q^4$ 中实现，整体可在 $\mathbb R^4$ 中实现”的内积表中，整体的 $\mathbb Q^4$ 实现首次失败的最小状态数恰为三：一个单位状态可取 $e_1$，而只有两个状态时，两两实现的假设本身就给出了整体实现。

最后，这里恢复的是有符号读数：对跖点满足 $K_\Phi(q,-q)=0$。射影读数 $(q\cdot r)^2=(2K_\Phi-1)^2$ 会识别对跖点，是另一个核。

**有理四面体：三维里四条射线放得下，三个单位方向放不下。**

上面那张表的三个内积并不相同。换成最对称的要求，让每两个向量的内积都相等，有理坐标还放得下几个？在三维空间里，正四面体的四个顶点方向就是这样一组，两两内积为 $-1/3$。答案取决于向量住在四维还是三维；在三维里，还取决于要不要求长度化为 $1$。

先造四个点。取整数 $u,v$，在四元数的三个虚坐标上放符号 $+++$、$+--$、$-+-$、$--+$，

$$
\begin{aligned}
P_0&=(u,v,v,v), & P_1&=(u,v,-v,-v),\\
P_2&=(u,-v,v,-v), & P_3&=(u,-v,-v,v).
\end{aligned}
$$

以 $u=1,v=4$ 为例，$P_0=(1,4,4,4)$、$P_1=(1,4,-4,-4)$。平方范数是 $1+3\cdot16=49=7^2$，内积是 $1+16-16-16=-15$。全体除以 $7$，就得到四个坐标有理的单位四元数，两两内积都是 $-15/49$，与 $-1/3$ 只差 $4/147$。取 $u=v=1$，内积变为 $0$，除以 $2$ 便是一组有理标准正交基，其中的 $(1,1,1,1)/2$ 上文已经用过。

::: {.theorem #thm-ch03-tetrahedral-four-points title="四个整四元数的公共范数与公共内积" lean="D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.four_common_norms D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.six_common_dots"}
对一切整数 $u,v$，上述四个整四元数 $P_0,P_1,P_2,P_3$ 满足

$$
\begin{aligned}
\langle P_i,P_i\rangle&=u^2+3v^2 && (0\le i\le3),\\
\langle P_i,P_j\rangle&=u^2-v^2 && (0\le i<j\le3).
\end{aligned}
$$
:::

记 $n=u^2+3v^2$、$c=u^2-v^2$。同一模块还给出三项账目。四点之和是标量 $4u$，虚部全部抵消（[`preparation_sum`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.preparation_sum)）。六个乘积 $P_i\overline{P_j}$（$i<j$）的标量部分都是 $c$，三个虚坐标中恰有一个恒为零，另外两个的绝对值是 $\lvert p\rvert$ 与 $\lvert m\rvert$，其中 $p=2uv+2v^2$、$m=2uv-2v^2$（[`six_ordered_products`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.six_ordered_products) 写出了每个位置和符号）；它们满足 $c^2+p^2+m^2=n^2$（[`product_norm_formula`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.product_norm_formula)）。在例子里，$P_0\overline{P_1}=(-15,0,-24,40)$，而 $225+576+1600=2401=49^2$。

另一条恒等式限定了这一族的公共内积：对一切整数 $u,v$，$(n-c)(n+3c)=16(uv)^2$（[`preparation_field_square`](lean:D5/S3/Quantum/AURICOmega/TetrahedralSquarePreparation.preparation_field_square)）。例子中是 $64\cdot4=256=16^2$。当 $n\ne0$ 时除以 $n^2$，可见比值 $r=c/n$ 使 $(1-r)(1+3r)$ 成为有理平方。

这个条件不只管这一族。对任意有理数 $r<1$，以下三件事等价（手工推导，`ARGUED`）：$\mathbb Q^4$ 中有四个等长非零向量，两两内积与平方长度之比都是 $r$；$\mathbb Q^4$ 中有四个单位向量，两两内积都是 $r$；$(1-r)(1+3r)$ 是有理数的平方。第二件显然推出第一件。必要性来自格拉姆行列式，平方长度为 $\ell$ 时，它既是坐标行列式的平方，又等于 $\ell^4(1-r)^3(1+3r)$，除去非零平方 $\ell^4(1-r)^2$ 即得。反过来，若 $(1-r)(1+3r)=q^2$，取整数比 $u:v=q:(1-r)$，上面的四点就以 $r$ 为公共比值，因为 $v\ne0$，且 $(u^2-v^2)/(u^2+3v^2)=4r/4=r$。长度也总能化为 $1$：右乘 $\overline{P_0}$ 把所有内积乘以 $n$，所以 $P_i\overline{P_0}/n$ 是四个有理单位四元数，两两内积仍为 $c/n=r$。

所以 $r=1/2$ 不行，因为 $5/4$ 不是有理平方；三个两两成 $60^\circ$ 的有理向量 $(1,1,0,0)$、$(1,0,1,0)$、$(1,0,0,1)$ 在 $\mathbb Q^4$ 中等不到第四个同伴。

再看 $u=0$、$v=1$。四点落进纯虚的三维空间，成为 $(1,1,1)$、$(1,-1,-1)$、$(-1,1,-1)$、$(-1,-1,1)$，平方长度为 $3$，内积为 $-1$，比值恰好是 $-1/3$。正四面体的四个**方向**因此全是有理射线。能否换一组朝向，留在三维里而让长度也化为 $1$？布洛赫球面上的状态正是这样的三维单位向量，而那里连三个顶点都放不下。

::: {.theorem #thm-ch03-no-rational-bloch-triangle title="三个有理布洛赫单位向量不能两两取内积负三分之一" lean="D5/S3/Quantum/AURICOmega/RationalBlochTetrahedron.no_rational_bloch_tetrahedral_triangle"}
不存在正整数 $D$ 与三个标量部分为零的整四元数 $a,b,c$ 同时满足

$$
\begin{aligned}
\langle a,a\rangle&=\langle b,b\rangle=\langle c,c\rangle=D^2,\\
3\langle a,b\rangle&=3\langle b,c\rangle=3\langle c,a\rangle=-D^2.
\end{aligned}
$$
:::

::: {.proof}
由 $3\langle a,b\rangle=-D^2$ 可写 $D^2=3t$，其中 $t$ 为正整数，三个内积都是 $-t$。三个向量只有三个可能非零的坐标，所以格拉姆行列式是一个整数 $\delta$ 的平方，直接展开又得 $\delta^2=16t^3$。于是 $(3\delta)^2=3(4tD)^2$，而 $3$ 乘一个非零整数的平方不会是平方数。完整证明由 Lean 内核检查。
:::

除以公分母 $D$，定理说的就是 $\mathbb Q^3$ 中没有三个单位向量两两内积为 $-1/3$。两条定理并不冲突。四点公式允许公共平方长度取任意的 $u^2+3v^2$，$u=0$ 时它是 $3v^2$，长度 $\sqrt3\,\lvert v\rvert$ 是无理数；布洛赫定理则要求长度有理，并把向量限制在三维。

维数这一条也不能去掉（手工推导）。放宽到四维，仍取 $u=0$、$v=1$，上面的 $P_i\overline{P_0}/3$ 依次是

$$
(1,0,0,0),\quad \tfrac13(-1,0,2,-2),\quad \tfrac13(-1,-2,0,2),\quad \tfrac13(-1,2,-2,0)
$$

它们都是有理单位向量，两两内积恰为 $-1/3$。例如第二、三个的内积是 $(1-4)/9$。这也说明 $-1/3$ 的表与前面的表 $C$ 是两道不同的题。它们的行列式 $16/27$ 与 $3/4$ 都是 $3$ 乘有理平方，所以在 $\mathbb Q^3$ 中都不能实现。到了 $\mathbb Q^4$，行列式不再作此限制，前者有上面的解，后者仍被 $a^2+b^2=3/4$ 挡住。

这一段有理四面体所引的七条声明，在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为空；官方端各记有一条 `propext`，定理框的徽章按官方端显示。

下面的影片把本章从维数锁定一路走到实阴影边界。

::: {.film src="four-integers-one-turn"}
**二维里括号只能归零，三维才容得下次序；四个整数加上约分与锁正号，就写出无根号、免商集的三维有理转动（2 分 54 秒）。** 左侧平面里，琥珀色的候选括号 $[x, y]$ 同时与青色的 $x$、$y$ 正交，只能缩为零（紫色，书面论证，示意图）；右侧立起的品红第三轴给出叉积，绿色标签对应 [@thm-ch03-dim3-cross-bracket]（经典 `Mathlib` 侧）。$p_{\mathrm{Half}} = (1, 1, 0, 0)$ 的模方为 $2$，用它共轭再除以 $2$ 得到精确的四分之一圈 $(x, y, z) \mapsto (x, -z, y)$；$(-2, 2, 2, 2)$ 经 $\gcd = 2$ 约分并翻号得到规范名 $(1, -1, -1, -1)$（屏幕计算）。四平方乘性、射线左消去、四维拉格朗日恒等式与 $\kappa \le 1$ 的绿色标签对应 [@thm-ch03-quaternion-norm-and-heap-laws] 与 [@thm-ch03-lagrange-and-kappa-invariance]，算例 $\lvert(1 + \mathbf{i})(1 + \mathbf{j})\rvert^2 = 4$、$\kappa(p_0, p_{\mathrm{Half}}) = 1/2$ 与六个子式平方和 $1 + 1 + 0 + 1 + 0 + 0 = 3$ 为屏幕计算。青色三角形上 $g_{120} = (1, 1, 1, 1)$ 三拍回到 $p_0$，保留符号的紫色六边形要走六拍（[@ex-ch03-five-anchors-and-closure]，屏幕计算）。两种次序的精确整数旋转矩阵与四元组 $(1, 1, 1, 1) \neq (1, 1, 1, -1)$ 并排对照，$k = l$ 与 $k = -l$ 迫使 $l = 0$，绿色标签对应 [@thm-ch03-phalf-qhalf-noncommutative]。最后，圆上的有理点示意有理单位四元数留下的缝隙（手工推导），加上读数完备性后补成 $\mathrm{Sp}(1)$，绿色标签对应 [@thm-ch03-rank-five-isomorphism]（经典侧）；秩 $10$ 的平方读数与对径点粘合按 [@rem-ch03-shadow-boundary] 的诠释标注。
:::

在合上第一卷之前，不妨在下方交互实验卡中亲手检验整三元数的规范化与非交换自锁：切换整四元组输入，观察 `gcd` 最大公约数约分与首非零正号锁定如何将每条射线归约为全宇宙唯一的规范整代表元（彻底免除 `Quot.sound`），并一步对比反序三元迁移 $[p_{\mathrm{Half}}, p_0, q_{\mathrm{Half}}] = (1, 1, 1, 1) \neq (1, 1, 1, -1) = [q_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}]$ 在第四分量上的显式分裂（[@thm-ch03-phalf-qhalf-noncommutative]）与精确分数保真度读数。

::: {.viz src="ternion-cayley-lab" preset="canonical-ternion-noncomm" height="520"}
**规范整三元数约分与非对易三元迁移实时实验。** 在实验室中检验 `gcd` 约分与首非零正号规范化算子 `norm`，并直观对照 $[p_{\mathrm{Half}}, p_0, q_{\mathrm{Half}}] = (1, 1, 1, 1) \neq (1, 1, 1, -1) = [q_{\mathrm{Half}}, p_0, p_{\mathrm{Half}}]$ 的次序敏感分裂、$g_{120} = (1, 1, 1, 1)$ 的三拍射影闭合及精确射影保真度 $\kappa_{\mathrm{proj}}$；对应定理见 [@thm-ch03-quaternion-norm-and-heap-laws] 与 [@thm-ch03-lagrange-and-kappa-invariance]，手算见证见 [@ex-ch03-five-anchors-and-closure]。
:::

至此，第一卷的逻辑地基与齐次有理数系全部落成：我们拥有裸 CIC 地板、观察者精度契约 $\varepsilon_{\mathrm{self}} = 1/M$、AXIOM-Ω 的模型法则、零公理一维射影闭环 $\mathbb{QP}^1$ 与三维规范整三元数载体 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$。进入第二卷[第四章](ch04-heaps-and-lie-triple-curvature.md)，我们将正式拆解无原点流群、李三元曲率与有号旋量双覆叠，把特征秩 $5$ 的双覆叠旋量同样铸造进纯整数零公理代数之中。
