# 附录 B 克利福德代数速查手册 {#附录-b克利福德代数速查手册}

本附录汇集了贯穿全书的克利福德几何代数（Clifford Geometric Algebra）核心恒等式：从单量子比特布洛赫球面所属的三维欧氏几何代数 $\mathcal{Cl}_{3,0}(\mathbb{R})$，到二维泡利辛相表 $\mathbb{F}_2^{2n}$，再到第五部狭义相对论与狄拉克旋量所使用的时空代数 $\mathcal{Cl}_{1,1}(\mathbb{R})$ 与 $\mathcal{Cl}_{1,3}(\mathbb{R})$。每一条恒等式均标注其精确的认识论状态：凡对应本仓库已锁定 `trureturing@dev` 定理的条目均附有 `LEAN ✓` 与 GID 链接，其余公理定义与经典代数背景则明确标为 `definition` 或 `文献结果`。

---

## B.1 基本几何积与等级分解（$\mathcal{Cl}_{3,0}(\mathbb{R})$） {#sec-appendix-b-geometric-product}

::: {.remark #rem-appendix-b-cl3-grades-literature title="三维克利福德代数分级公理与基片分解（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化（标准克利福德代数教材定义与恒等式；单比特外尔星代数与布洛赫分解的形式化锚点见表 B.6）。** 在三维欧氏向量空间 $\mathbb{R}^3$ 上，克利福德代数 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 由三条正交单位基向量 $e_1, e_2, e_3$ 生成，满足正定平方律与反交换正交律：

$$
e_1^2 = e_2^2 = e_3^2 = +1, \qquad e_i e_j = -e_j e_i \quad (i \neq j).
$$

对任意两个一阶向量 $\mathbf{u} = \sum_{i=1}^3 u_i e_i$ 与 $\mathbf{v} = \sum_{j=1}^3 v_j e_j$，其**几何积（geometric product）**统一了对称的标量内积（grade $0$）与反对称的双向量外积（grade $2$）：

$$
\mathbf{u}\mathbf{v} = \mathbf{u}\cdot\mathbf{v} + \mathbf{u}\wedge\mathbf{v},
$$

其中：

$$
\mathbf{u}\cdot\mathbf{v} = \frac{1}{2}(\mathbf{u}\mathbf{v} + \mathbf{v}\mathbf{u}) = \sum_{i=1}^3 u_i v_i \quad (\text{标量，衡量共线投影}),
$$

$$
\mathbf{u}\wedge\mathbf{v} = \frac{1}{2}(\mathbf{u}\mathbf{v} - \mathbf{v}\mathbf{u}) = (u_1 v_2 - u_2 v_1)e_{12} + (u_2 v_3 - u_3 v_2)e_{23} + (u_3 v_1 - u_1 v_3)e_{31} \quad (\text{双向量，衡量有向旋转面积}).
$$

整个八维代数按外积阶数（grade $k \in \{0, 1, 2, 3\}$）直和分解为四个子空间，维数遵循帕斯卡二项式系数 $\binom{3}{0} + \binom{3}{1} + \binom{3}{2} + \binom{3}{3} = 1 + 3 + 3 + 1 = 8$：

| 等级 (Grade $k$) | 子空间名称 | 维数 $\binom{3}{k}$ | 标准基片（Basis Blades） | 3 比特掩码 $m = b_0 + 2b_1 + 4b_2 \in \operatorname{Fin} 8$ | 平方值 $B^2$ | 几何与物理意义 |
| :---: | :--- | :---: | :--- | :---: | :---: | :--- |
| $0$ | 标量（Scalars） | $1$ | $1$ | `000` ($0$) | $+1$ | 内积实部、概率幅模平方与迹 |
| $1$ | 向量（Vectors） | $3$ | $e_1,\; e_2,\; e_3$ | `001` ($1$), `010` ($2$), `100` ($4$) | $+1$ | 布洛赫球面测量轴与反射平面法向 |
| $2$ | 双向量（Bivectors） | $3$ | $e_{12},\; e_{13},\; e_{23}$ | `011` ($3$), `101` ($5$), `110` ($6$) | $-1$ | 有向旋转平面、李代数 $\mathfrak{su}(2)$ 生成元 |
| $3$ | 伪标量（Pseudoscalar） | $1$ | $I_3 = e_{123} = e_1 e_2 e_3$ | `111` ($7$) | $-1$ | 三维有向体积元、手性算子与中心虚数单位 |

:::

::: {.figure src="appb-grades"}
**八块基片按阶数分成 $1 + 3 + 3 + 1$：一个点、三条线、三块面、一个体。** 阶数 $0$ 是标量 $1$；阶数 $1$ 是三支青色的箭头 $e_1, e_2, e_3$；阶数 $2$ 是三块品红的面 $e_{12}, e_{13}, e_{23}$，各由两条坐标轴张成；阶数 $3$ 是紫色的单位立方体 $e_{123} = I_3$。每栏底下是维数与平方：前两栏平方 $+1$，后两栏平方 $-1$，与上表一致。文献结果，未在本书形式化。
:::

---

## B.2 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 的 3 比特异或与 $8\times 8$ 基片乘法表 {#sec-appendix-b-cayley-table}

::: {.remark #rem-appendix-b-cayley-table-literature title="3 比特掩码异或法则与八维基片凯莱表（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 若将每个基片编码为 3 比特掩码 $a, b \in \{0, 1, \dots, 7\}$（第 $i-1$ 比特指示是否含因子 $e_i$），则两个基片 $E_a$ 与 $E_b$ 的克利福德乘积由**按位异或（XOR）**目标索引 $a \oplus b$ 与**跨位逆序对计数（inversion parity）**完全决定：

$$
E_a E_b = (-1)^{\operatorname{inv}(a, b)}\, E_{a \oplus b}, \qquad \operatorname{inv}(a, b) = \#\bigl\{(i, j) \in \{1, 2, 3\}^2 \;\big|\; i > j,\; a_i = 1,\; b_j = 1\bigr\}.
$$

下表给出 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 全部 $8$ 个标准基片的 $8\times 8$ 完整乘法凯莱表（行代表左因子 $E_a$，列代表右因子 $E_b$）：

| $E_a \backslash E_b$ | $1$ (`000`) | $e_1$ (`001`) | $e_2$ (`010`) | $e_3$ (`100`) | $e_{12}$ (`011`) | $e_{13}$ (`101`) | $e_{23}$ (`110`) | $e_{123}$ (`111`) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$1$ (`000`)** | $+1$ | $+e_1$ | $+e_2$ | $+e_3$ | $+e_{12}$ | $+e_{13}$ | $+e_{23}$ | $+e_{123}$ |
| **$e_1$ (`001`)** | $+e_1$ | $+1$ | $+e_{12}$ | $+e_{13}$ | $+e_2$ | $+e_3$ | $+e_{123}$ | $+e_{23}$ |
| **$e_2$ (`010`)** | $+e_2$ | $-e_{12}$ | $+1$ | $+e_{23}$ | $-e_1$ | $-e_{123}$ | $+e_3$ | $-e_{13}$ |
| **$e_3$ (`100`)** | $+e_3$ | $-e_{13}$ | $-e_{23}$ | $+1$ | $+e_{123}$ | $-e_1$ | $-e_2$ | $+e_{12}$ |
| **$e_{12}$ (`011`)** | $+e_{12}$ | $-e_2$ | $+e_1$ | $+e_{123}$ | $-1$ | $-e_{23}$ | $+e_{13}$ | $-e_3$ |
| **$e_{13}$ (`101`)** | $+e_{13}$ | $-e_3$ | $-e_{123}$ | $+e_1$ | $+e_{23}$ | $-1$ | $-e_{12}$ | $+e_2$ |
| **$e_{23}$ (`110`)** | $+e_{23}$ | $+e_{123}$ | $-e_3$ | $+e_2$ | $-e_{13}$ | $+e_{12}$ | $-1$ | $-e_1$ |
| **$e_{123}$ (`111`)** | $+e_{123}$ | $+e_{23}$ | $-e_{13}$ | $+e_{12}$ | $-e_3$ | $+e_2$ | $-e_1$ | $-1$ |

:::

::: {.figure src="appb-cayley"}
**乘积落在哪一块由掩码异或决定，正负号由逆序对的个数决定。** 行是左因子 $E_a$，列是右因子 $E_b$，每个基片旁写着它的三位掩码；每格是 $E_a E_b$，青色的格子符号为 $+$，品红的格子符号为 $-$。第一行与第一列全是青色；对角线上 $1, e_1, e_2, e_3$ 平方为 $+1$，$e_{12}, e_{13}, e_{23}, e_{123}$ 平方为 $-1$；$64$ 格中 $40$ 格为正、$24$ 格为负。细线按阶数把行与列分成 $1 + 3 + 3 + 1$ 块：两个向量相乘只落在标量或双向量上，两个偶数阶的基片相乘仍是偶数阶。每一格都由脚本按 $(-1)^{\operatorname{inv}(a, b)} E_{a \oplus b}$ 算出，并与上表逐格核对。文献结果，未在本书形式化。
:::

---

## B.3 伪标量 $I_3$、逆序自同构 $\widetilde{A}$、旋量与 ZYZ 欧拉合成 {#sec-appendix-b-rotors-and-zyz}

::: {.remark #rem-appendix-b-rotors-zyz-literature title="霍奇对偶、逆序反自同构、旋量双覆盖与 ZYZ 欧拉合成（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化（标准三维几何代数与 $\mathrm{SU}(2)\to\mathrm{SO}(3)$ 旋量恒等式；本书中复结构平方 $-1$ 与双轴有限交替字合成定理的形式化锚点见表 B.6）。**

1. **伪标量 $I_3 = e_1 e_2 e_3$ 与霍奇对偶（Hodge Duality）**：
   - 平方性质：$I_3^2 = (e_1 e_2 e_3)(e_1 e_2 e_3) = -1$；
   - 中心交换性：在三维空间中，$I_3$ 与全部一阶向量、二阶双向量均对易（$e_i I_3 = I_3 e_i$），故 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 的中心为 $\mathbb{R} \oplus \mathbb{R} I_3 \cong \mathbb{C}$；
   - 向量与双向量的对偶互换：

     $$
     e_{23} = e_1 I_3, \qquad e_{31} = -e_{13} = e_2 I_3, \qquad e_{12} = e_3 I_3, \qquad \mathbf{u}\wedge\mathbf{v} = (\mathbf{u}\times\mathbf{v})\,I_3.
     $$

2. **逆序反自同构（Reversion $\widetilde{A}$）**：
   将基片内向量因子的排列顺序完全颠倒（满足 $(AB)^{\sim} = \widetilde{B}\,\widetilde{A}$），在等级 $k$ 子空间上的符号因子为 $(-1)^{k(k-1)/2}$：

   $$
   \langle A\rangle_0^{\sim} = +\langle A\rangle_0, \qquad \langle A\rangle_1^{\sim} = +\langle A\rangle_1, \qquad \langle A\rangle_2^{\sim} = -\langle A\rangle_2, \qquad \langle A\rangle_3^{\sim} = -\langle A\rangle_3.
   $$

3. **三维旋量（Rotor）与双面夹心作用**：
   设 $\hat{B}$ 为满足 $\hat{B}^2 = -1$ 的单位双向量（代表有向旋转平面），绕 $\hat{B}$ 平面旋转角度 $\theta$ 的单位旋量属于偶子代数 $\mathcal{Cl}_{3,0}^+(\mathbb{R}) = \operatorname{span}\{1, e_{23}, e_{31}, e_{12}\} \cong \mathbb{H}$：

   $$
   R(\theta, \hat{B}) = \exp\left(-\frac{\theta}{2}\hat{B}\right) = \cos\frac{\theta}{2} - \hat{B}\sin\frac{\theta}{2}, \qquad \widetilde{R}(\theta, \hat{B}) = \cos\frac{\theta}{2} + \hat{B}\sin\frac{\theta}{2}, \qquad R\widetilde{R} = \cos^2\frac{\theta}{2} + \sin^2\frac{\theta}{2} = 1.
   $$

   对任意三维向量 $\mathbf{v} \in \mathbb{R}^3$，双面夹心映射 $\mathbf{v} \mapsto R\mathbf{v}\widetilde{R}$ 保持 $\mathbf{v}$ 为纯一阶向量且严格保持欧氏内积（当 $\theta = 2\pi$ 时 $R(2\pi) = -1$，但 $(-1)\mathbf{v}(-1) = +\mathbf{v}$，体现 $S^3 \to \mathrm{SO}(3)$ 的二重覆盖）。

4. **ZYZ 欧拉旋量分解与级联律**：
   以基本双向量 $B_z = e_{12}$ 与 $B_y = e_{31} = -e_{13}$ 生成绕 $Z$ 轴和 $Y$ 轴的基本旋量：

   $$
   R_z(\alpha) = \cos\frac{\alpha}{2} - e_{12}\sin\frac{\alpha}{2}, \qquad R_y(\beta) = \cos\frac{\beta}{2} - e_{31}\sin\frac{\beta}{2}.
   $$

   它们满足同轴半角加法律 $R_z(\alpha)R_z(\gamma) = R_z(\alpha + \gamma)$、$R_y(\alpha)R_y(\beta) = R_y(\alpha + \beta)$、逆元相消律 $R_z(\alpha)R_z(-\alpha) = 1$，以及任意单比特门的三因子 ZYZ 合成（对任意 $\mathrm{U}(2)$ 门至多相差一个全局相位）：

   $$
   R_{\mathrm{ZYZ}}(\alpha, \beta, \gamma) = R_z(\alpha)\,R_y(\beta)\,R_z(\gamma), \qquad R_{\mathrm{ZYZ}}(\alpha, 0, \gamma) = R_z(\alpha + \gamma).
   $$
:::

---

## B.4 泡利矩阵对应与 2 比特辛内积相表 {#sec-appendix-b-pauli-symplectic}

::: {.remark #rem-appendix-b-pauli-isomorphism-literature title="$\mathcal{Cl}_{3,0}(\mathbb{R}) \cong M_2(\mathbb{C})$ 泡利表示同构（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化（单比特外尔星代数生成元恒等式见表 B.6 中的 `qubit_weyl_star`）。** 通过将 $e_1, e_2, e_3$ 映射为三枚泡利矩阵 $\sigma_x, \sigma_y, \sigma_z$，并将伪标量 $I_3 = e_1 e_2 e_3$ 映射为复矩阵中的 $i I_2$（满足 $\sigma_x \sigma_y \sigma_z = i I_2$），实八维克利福德代数 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 与 $2\times 2$ 复矩阵代数 $M_2(\mathbb{C})$ 建立标准同构。
:::

在稳定子与克利福德电路计算中，单比特泡利算子 $P \in \{I, X, Z, Y\}$ 用二元域向量 $(x, z) \in \mathbb{F}_2^2$ 编码为 $P(x, z) = i^{xz} X^x Z^z$。两个泡利算子 $p = (x_1, z_1)$ 与 $q = (x_2, z_2)$ 的群索引乘积就是**按位异或** $(x_1 \oplus x_2, z_1 \oplus z_2)$，而它们的对易/反对易关系由**辛内积（symplectic inner product）**

$$
\omega(p, q) = x_1 z_2 \oplus z_1 x_2 \in \mathbb{F}_2, \qquad P(p)P(q) = (-1)^{\omega(p, q)} P(q)P(p)
$$

完全裁决（[`pauli_word_mul`](lean:D5/S3/Quantum/Codes/StabilizerGenuineEntanglementCommutationRank.pauli_word_mul)）：

| 左因子 $P(p)$ $\backslash$ 右因子 $P(q)$ | $I = (0,0)$ | $X = (1,0)$ | $Z = (0,1)$ | $Y = (1,1)$ |
| :---: | :---: | :---: | :---: | :---: |
| **$I = (0,0)$** | $+I$ ($\omega=0$) | $+X$ ($\omega=0$) | $+Z$ ($\omega=0$) | $+Y$ ($\omega=0$) |
| **$X = (1,0)$** | $+X$ ($\omega=0$) | $+I$ ($\omega=0$) | $-iY$ ($\omega=1$) | $+iZ$ ($\omega=1$) |
| **$Z = (0,1)$** | $+Z$ ($\omega=0$) | $+iY$ ($\omega=1$) | $+I$ ($\omega=0$) | $-iX$ ($\omega=1$) |
| **$Y = (1,1)$** | $+Y$ ($\omega=0$) | $-iZ$ ($\omega=1$) | $+iX$ ($\omega=1$) | $+I$ ($\omega=0$) |

---

## B.5 相对论时空代数 $\mathcal{Cl}_{1,1}(\mathbb{R})$ 与 $\mathcal{Cl}_{1,3}(\mathbb{R})$ {#sec-appendix-b-spacetime-algebra}

::: {.remark #rem-appendix-b-sta-lorentz-literature title="四维时空代数 $\mathcal{Cl}_{1,3}(\mathbb{R})$、双曲助推旋量与洛伦兹李括号（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化（其中双曲余弦—正弦闵氏差守恒律已由下引 `bogoliubov_norm_conservation` 形式化验证，零光锥二次型刚性见表 B.6 `eq_smul_minkowski_of_null`）。** 在第五部第 17–18 章中，我们将正定欧氏度规升级为闵可夫斯基度规 $\eta_{\mu\nu} = \operatorname{diag}(+1, -1, -1, -1)$，生成四维时空代数（Spacetime Algebra, STA）$\mathcal{Cl}_{1,3}(\mathbb{R})$（其二维光锥切片即 $\mathcal{Cl}_{1,1}(\mathbb{R})$）：

1. **狄拉克生成元 $\gamma_\mu$ 与度规反对易律**：

   $$
   \gamma_0^2 = +1, \qquad \gamma_1^2 = \gamma_2^2 = \gamma_3^2 = -1, \qquad \gamma_\mu \gamma_\nu + \gamma_\nu \gamma_\mu = 2\eta_{\mu\nu}.
   $$

2. **时空劈裂（Spacetime Split）与相对空间基向量 $\boldsymbol{\sigma}_k$**：
   定义类时双向量 $\boldsymbol{\sigma}_k = \gamma_k \gamma_0$（$k = 1, 2, 3$），则：

   $$
   \boldsymbol{\sigma}_k^2 = (\gamma_k \gamma_0)(\gamma_k \gamma_0) = -\gamma_k^2 \gamma_0^2 = -(-1)(+1) = +1, \qquad \boldsymbol{\sigma}_j \boldsymbol{\sigma}_k = -\boldsymbol{\sigma}_k \boldsymbol{\sigma}_j \quad (j \neq k).
   $$

   因此，$\mathcal{Cl}_{1,3}(\mathbb{R})$ 的偶子代数 $\mathcal{Cl}_{1,3}^+(\mathbb{R})$ 同构于三维欧氏克利福德代数 $\mathcal{Cl}_{3,0}(\mathbb{R})$！四维伪标量 $I_4 = \gamma_0 \gamma_1 \gamma_2 \gamma_3 = \boldsymbol{\sigma}_1 \boldsymbol{\sigma}_2 \boldsymbol{\sigma}_3$ 满足 $I_4^2 = -1$。
3. **双曲旋量（Hyperbolic Boost Rotor）与洛伦兹变换**：
   由于 $\boldsymbol{\sigma}_1 = \gamma_1 \gamma_0$ 满足 $\boldsymbol{\sigma}_1^2 = +1$，沿 $x^1$ 轴快度为 $\eta$ 的洛伦兹助推旋量展开为双曲余弦与双曲正弦：

   $$
   L(\eta) = \exp\left(\frac{\eta}{2}\gamma_1\gamma_0\right) = \cosh\frac{\eta}{2} + \gamma_1\gamma_0\sinh\frac{\eta}{2}, \qquad L(\eta)\widetilde{L}(\eta) = \cosh^2\frac{\eta}{2} - \sinh^2\frac{\eta}{2} = 1.
   $$

   双面夹心作用 $x^\mu \gamma_\mu \mapsto L(\eta)(x^\mu \gamma_\mu)\widetilde{L}(\eta)$ 自动保持闵可夫斯基二次型 $Q(x) = (x^0)^2 - (x^1)^2 - (x^2)^2 - (x^3)^2$ 不变（离散双曲模差守恒核见 [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)）。
4. **洛伦兹群六维双向量李代数对易关系**：
   记空间旋转生成元 $J_k = \frac{1}{4}\varepsilon_{klm}\gamma_l\gamma_m$（即 $J_1 = \frac{1}{2}\gamma_2\gamma_3,\; J_2 = \frac{1}{2}\gamma_3\gamma_1,\; J_3 = \frac{1}{2}\gamma_1\gamma_2$，满足 $J_k^2 = -1/4$）与洛伦兹助推生成元 $K_k = \frac{1}{2}\gamma_k\gamma_0$（满足 $K_k^2 = +1/4$），则对易括号为：

   $$
   [J_i, J_j] = \varepsilon_{ijk} J_k, \qquad [J_i, K_j] = \varepsilon_{ijk} K_k, \qquad [K_i, K_j] = -\varepsilon_{ijk} J_k.
   $$

   第三式 $[K_i, K_j] = -\varepsilon_{ijk} J_k$ 正是两次不同方向洛伦兹助推合成出空间托马斯进动（Thomas precession）的几何根源。
:::

::: {.figure src="appb-spacetime-split"}
**时空代数的偶数部分与 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 的八块基片一一对上。** 顶上是生成元的平方 $\gamma_0^2 = +1$、$\gamma_1^2 = \gamma_2^2 = \gamma_3^2 = -1$。左列是 $\mathcal{Cl}_{1,3}(\mathbb{R})$ 偶数部分的基片，右列是 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 的基片，线旁的小数字是两边的阶数，最右是两边相同的平方。青色线：时间—空间双向量 $\boldsymbol{\sigma}_k = \gamma_k\gamma_0$（阶数 $2$）对向量 $e_k$（阶数 $1$），平方 $+1$；品红线：纯空间双向量 $\boldsymbol{\sigma}_j\boldsymbol{\sigma}_k$ 对 $e_{jk}$，平方 $-1$；紫色线：$\boldsymbol{\sigma}_1\boldsymbol{\sigma}_2\boldsymbol{\sigma}_3 = \gamma_0\gamma_1\gamma_2\gamma_3$（阶数 $4$）对 $e_{123}$（阶数 $3$），平方 $-1$。脚本核对了这一对应逐格保持 B.2 的乘法表。文献结果，未在本书形式化。
:::

两次绕正交轴转动留下的那一项，可以从自由输运的完整标架读出来。在平直时空让旅行者从原点沿 $+e_y$ 出发，先绕 $+e_z$ 走一整圈，再绕 $+e_x$ 走一整圈，两圈各占总弧长 $L$ 的一半。拿一条同长的闭合平面路径来比较，要求它从同一事件出发，起终切向也都是 $+e_y$。若两路在弧长比例 $u=s/L$ 处都有相同的正速率，它们就有相同的返回事件和随行钟读数。每条路上携带两根有标签、不平行的陀螺轴。出发时逐轴对齐，终点时相对同一实验室的无旋助推标架读出两根轴的方向，由此确定完整空间姿态。两圈各自产生大小为 $A,B$ 的反向转角。旋子按行进次序相乘，

$$
 q=(\cos(B/2)-i\sin(B/2))(\cos(A/2)-k\sin(A/2)),\qquad q_j=-\sin(A/2)\sin(B/2).
$$

单平面路径的法向始终垂直于初切向，所以它的旋子 $j$ 分量恒为零。用 $c([q],[r])=\min(\|q-r\|,\|q+r\|)$ 量终态标架的弦距。将 $q$ 正交投影到 $j=0$ 的截面。若投影非零，归一化便得到最近射影姿态。若投影为零，截面上的所有姿态都同样近。两种情形的距离都是 $D=\sqrt{2-2\sqrt{1-q_j^2}}$。

例如，依 [@conj-riemann-hypothesis] 写实际正零点为 $\rho=1/2+i\gamma$，取 $\lambda=1/(4\gamma^2)$，令洛伦兹因子满足 $\Gamma-1=e^{-\lambda u}/100$。若 $g(t)=\int_0^1e^{-ts}\,ds$，以 $\Gamma-1$ 为权，分别对两段的有向曲率积分，得到 $A=(\pi/50)g(\lambda/2)$ 和 $B=Ae^{-\lambda/2}$。首枚正零点给 $D\approx0.000985403$。在这个正标尺上，允许自交、多次绕行的闭合平面路径可以达到该距离。若要求比较路径本身只走一个整圆，转角的大小便由总长和共同速率固定，能达到的最小距离约为 $0.0130274$。两只钟在两项比较中都同读，两根轴确定的终态标架仍能区分它们。这一算例采用费米–沃克输运的手工推导。[旋子距离、闭合取等轨迹与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7267236684)

如果各次试验还要共用一条平面轨道，可以把法向固定为 $n=(i+k)/\sqrt2$。将双圈旋子 $q$ 投影到 $\operatorname{span}(1,n)$ 后归一化，所得姿态按上述弦距在这个固定平面内最优。给定任意有限组互异的实际正谱高，一条允许自交的闭合轨道可在每个标尺下达到各自的平面内最优姿态。把弧段等长配对，让每对在对应弧长处的切向互为反向，位移就逐对抵消。调节各对弧段的曲率，可以对以 $\Gamma-1$ 加权的有向转角做插值，使它在各标尺上取到所需的值。每次试验中，两路从同一事件出发，总长同为 $L$，起终切向同为 $+e_y$，并在同一 $u$ 处取相同速率，因此返回事件相同，实验室钟与随行钟的读数也分别相合。试验之间只更换两路共用的速率曲线。

从任意无限组互异的实际谱高 $\gamma$ 中，都能选出趋于无穷的一列，标尺 $\lambda$ 沿这一列趋于零。权重 $\Gamma-1$ 一致趋于 $1/100$。对一条固定的、切向连续且总绝对曲率有限的闭合轨道，沿 $-n$ 计的陀螺转角此时趋于 $2\pi w/100$，其中 $w\in\mathbb Z$ 是切向绕法向的有向圈数。固定平面内的最优转角则趋于 $2\arctan(\sqrt2\tan(\pi/100))$。按 $2\pi$ 周期计，这个极限到所有可能的绕数角的最小距离约为 $0.0259966$ 弧度。因此，对每条这样的轨道，实际谱高充分大时，它的终态与该平面内最优终态之间的角隙至少为这个距离的一半。[手工推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7268354581)

若把 §38.18 的同一个随机双侧卦门作用在两根有标签的非平行轴上，再擦去门标签，绕数限制也会出现在整体姿态的概率律中。沿用上文的起事件、初始标架、切向 $+\mathbf j$ 和共同速度处方 $\Gamma(u)=1+e^{-\lambda u}/100$，以经典黎曼猜想下的实际零点高度取 $\lambda=1/(4\gamma^2)$。每次试验中，双圈和平面闭路仍然同长、同钟。现在允许选平面法向，但必须在看任何谱高之前固定法向和整条闭路。以最短旋转角作代价，保留两个读数律的概率权重。对每个谱高求最优配对，再对全部谱高取上确界。如果配对的代价取最坏角距 $W_\infty$，绕一圈的圆便达到所有闭路中的最小值，约为 $0.0260713746$ 弧度，任何共同正门深都给出同一值。[全谱输运与绕数极限](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7269495097)

若每次配对改取平均角距 $W_1$，简单闭路的最小值依然相同。它的切向只绕一周，绕数为 $+1$ 或 $-1$。允许自交后，在门深三可把最小值降至约 $0.0166566003$ 弧度。实现它的路线先后完成四十九圈，切向始终向同一方向转动。全谱高处的限制给出一个几何代价。任何改善原值的路线，其绕数模 $100$ 必须为 $49$ 或 $51$，故总绝对转角至少为 $98\pi$。四十八个小圆再接两段半圆和两段直线，可以让切向连续、路线闭合并恰好用足这个转角。这里的最坏谱值是随高度趋于无穷的极限。[取等路线与总转角下界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7269683463)

---

## B.6 核心恒等式与形式化状态总览表 {#sec-appendix-b-identity-catalog}

::: {.remark #rem-appendix-b-epistemic-boundary title="克利福德速查手册的形式化边界声明"}
本速查手册混合两种证据等级。凡标注 `LEAN ✓` 并附有具体 GID 链接的恒等式（下表 B.1–B.10），均直接对应 `trureturing@dev` 提交 [{commit}](trureturing:) 下经由 Lean 4 内核验证并冻结的定理（详见 [附录 C](appendix-c.md)）。而一般维数克利福德代数 $\mathcal{Cl}_{p,q}(\mathbb{R})$ 的通用分级公理、3 比特掩码 $8\times 8$ 展开表的显式枚举以及四维时空代数 $\mathcal{Cl}_{1,3}(\mathbb{R})$ 的连续李代数括号（下表 B.11，标注为 `definition` 或 `文献结果`）则作为服务读者计算演练的经典代数参考工具呈现：

| 序号 | 代数体系 | 恒等式 / 定律名称 | 精确公式 | 认识论标签与 `trureturing@dev` 锚点 |
| :---: | :---: | :--- | :--- | :--- |
| B.1 | $\mathcal{Cl}_{3,0}$ / $M_2(\mathbb{C})$ | 单比特外尔算子反对易与对合律 | $ZX = -XZ,\; X^\dagger = X,\; Z^\dagger = Z,\; X^2 = Z^2 = I$ | `LEAN ✓` ([`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star)) |
| B.2 | $M_2(\mathbb{C})$ | 量子比特代数无一维复特征标 | $\operatorname{IsEmpty}(M_2(\mathbb{C}) \to_{\mathbb{C}} \mathbb{C})$ | `LEAN ✓` ([`qubit_matrix_algebra_has_no_character`](lean:D5/S3/Quantum/FiniteDimensional.qubit_matrix_algebra_has_no_character)) |
| B.3 | $M_2(\mathbb{C})$ | 非对易泡利算子无公共非零本征态 | $X\psi = x\psi \land Z\psi = z\psi \implies \psi = 0$ | `LEAN ✓` ([`pauli_observables_have_no_common_eigenvector`](lean:D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector)) |
| B.4 | $\mathcal{Cl}_{3,0}$ / Bloch | 反自伴幺正复结构平方等于 $-1$ | $J^\dagger = -J \land J^\dagger J = I \implies J^2 = -I$ | `LEAN ✓` ([`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)) |
| B.5 | $\mathcal{Cl}_{3,0}$ / Bloch | 平衡幺正和的叉积项反自伴性 | $\begin{aligned}&S=A+B,\\&SS^\dagger=I,\\&AA^\dagger=I/2,\\&BB^\dagger=I/2\\&\implies(AB^\dagger)^\dagger\\&\qquad=-AB^\dagger\end{aligned}$ | `LEAN ✓` ([`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum)) |
| B.6 | $\mathcal{Cl}_{3,0}$ / Bloch | 厄米量子态的实三维布洛赫分解 | $\rho = \frac{1}{2}(I + r_x X + r_y Y + r_z Z),\; \|\mathbf{r}\| \le \operatorname{Tr}(\rho)$ | `LEAN ✓` ([`bloch_geometry_of_isHermitian`](lean:D5/S3/Quantum/Information/ActualPureQubitGeometry.bloch_geometry_of_isHermitian), [`norm_bloch_le_trace_of_posSemidef`](lean:D5/S3/Quantum/Information/ActualPureQubitGeometry.norm_bloch_le_trace_of_posSemidef)) |
| B.7 | $\mathbb{F}_2^{2n}$ / Pauli | 多比特泡利词乘法与对易秩恒等式 | $P(a)P(b) = \text{phase}(a,b)\,P(a \oplus b)$ | `LEAN ✓` ([`pauli_word_mul`](lean:D5/S3/Quantum/Codes/StabilizerGenuineEntanglementCommutationRank.pauli_word_mul)) |
| B.8 | $\mathrm{SO}(3)$ | 双非共线轴完整转动圆的有限字生成 | $a,b\in\mathbb{R}^3,\ \langle a,b\rangle^2<\|a\|^2\|b\|^2$；任意 $R\in\mathrm{SO}(3)$ 都是绕 $a$ 或 $b$ 的转动组成的某个有限字之积 | `LEAN ✓` ([`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)) |
| B.9 | $\mathcal{Cl}_{1,1}$ / $\mathcal{Cl}_{1,3}$ | 博戈留波夫双曲旋量范数守恒 | $\cosh^2 r - \sinh^2 r = 1$（从而双曲旋量保闵氏差 $|\alpha'|^2 - |\beta'|^2 = |\alpha|^2 - |\beta|^2$，这一推论未形式化） | `LEAN ✓` ([`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)) |
| B.10 | $\mathcal{Cl}_{1,3}$ | $\mathbb R\times\mathbb R^d$ 上实二次型的闵氏零锥刚性 | $\begin{aligned}&(\forall v,\\&\eta(v,v)=0\\&\implies Q(v)=0)\\&\implies\exists c\in\mathbb{R},\\&Q=c\,\eta\end{aligned}$ | `LEAN ✓` ([`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)) |
| B.11 | $\mathcal{Cl}_{3,0}$ / $\mathcal{Cl}_{1,3}$ | 8 维基片凯莱表、霍奇对偶与洛伦兹李括号 | $E_a E_b = (-1)^{\operatorname{inv}(a,b)}E_{a\oplus b},\; [K_i, K_j] = -\varepsilon_{ijk}J_k$ | `definition` / `文献结果`（标准克利福德代数教材恒等式） |

:::
