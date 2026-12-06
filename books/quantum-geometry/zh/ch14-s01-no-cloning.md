# 14.1 不可克隆：保内积与平方内积 {#sec-no-cloning-overlap}

为什么经典世界可以随手复印一页纸上的文字，而量子世界却绝不允许一台通用机器把任意未知纯态 $\psi$ 精确复制成两份 $\psi \otimes \psi$？

传统的科普解释常常诉诸“测量会破坏量子态”，但这并没有触及幺正演化本身最底层的几何症结。真正的理由连测量都不需要提，它直接写在希尔伯特空间内积的两条基本性质里：

1. **线性等距演化必须保内积不变**：如果复制过程由联合空间 $H \otimes_{\mathbb{C}} H$ 上的一个复线性等距变换 $U$ 实现，那么在 $U$ 作用前后，任意两个输入态之间的内积重叠度 $z = \langle\phi, \psi\rangle_{\mathbb{C}}$ 必须分毫不差地保持原值 $z$；
2. **张量积克隆会把内积自动平方**：一旦状态 $\psi$ 与 $\phi$ 被各自复制成双份张量积 $\psi \otimes \psi$ 与 $\phi \otimes \phi$，根据张量积空间的内积乘法律，两份输出之间的内积立刻变成两个因子内积的乘积 $\langle\phi, \psi\rangle_{\mathbb{C}} \cdot \langle\phi, \psi\rangle_{\mathbb{C}} = z^2$！

一面要求“保内积 $z$”，一面又要求“变成平方 $z^2$”，两相碰撞，立刻逼出代数方程 $z = z^2$。在整个复平面 $\mathbb{C}$ 上，满足等于自身平方的数只有两个：**$z = 1$（两向量完全相同）或 $z = 0$（两向量严格正交）**！

下面的定理在无需假定空间完备或有限维的一般复内积空间 $H$ 上，完整形式化了这一不可克隆内积判据（内积在第一槽共轭线性、第二槽线性）。

::: {.theorem #thm-no-cloning-overlap title="量子不可克隆定理的内积判据" lean="D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion"}
设 $H$ 为任意复内积空间，$U$ 为张量积空间 $H \otimes_{\mathbb{C}} H$ 上的复线性等距同构，$\psi, \phi, \mathrm{blank} \in H$ 为单位向量（$\norm{\psi} = \norm{\phi} = \norm{\mathrm{blank}} = 1$）。若同一个算子 $U$ 与空白态 $\mathrm{blank}$ 同时实现精确向量克隆

$$
U\bigl(\psi \otimes_{\mathbb{C}} \mathrm{blank}\bigr) = \psi \otimes_{\mathbb{C}} \psi, \qquad
U\bigl(\phi \otimes_{\mathbb{C}} \mathrm{blank}\bigr) = \phi \otimes_{\mathbb{C}} \phi,
$$

则 $\langle\phi, \psi\rangle_{\mathbb{C}} = \langle\phi, \psi\rangle_{\mathbb{C}}^2$，从而两向量要么完全相等（$\phi = \psi$）、要么严格正交（$\langle\phi, \psi\rangle_{\mathbb{C}} = 0$）。
:::

::: proof
记 $z = \langle\phi, \psi\rangle_{\mathbb{C}}$。由 $U$ 保内积与纯张量内积乘法律，输入内积 $z \cdot \norm{\mathrm{blank}}^2 = z$ 等于输出内积 $z^2$，即 $z(z - 1) = 0$。若 $z = 0$ 则正交；若 $z = 1$，则 $\norm{\phi - \psi}^2 = 1 - 2\operatorname{Re}(1) + 1 = 0$，故 $\phi = \psi$。完整证明由 Lean 内核检查。
:::

观察图 14 面板 I：在实非负重叠截面 $z = \cos\vartheta \in [0, 1]$ 上，保内积要求输出停在对角直线 $y = z$ 上，而双份张量积却把输出拽到了抛物线 $y = z^2$ 上。整条抛物线与对角线只交于两个端点 $(0, 0)$ 与 $(1, 1)$，在中间一切倾斜叠加方向 $0 < z < 1$（例如 $\vartheta = 45^\circ$ 时 $z = \frac{1}{\sqrt{2}} \approx 0.7071$，而 $z^2 = 0.5$）上，两曲线之间都裂开了一道不可弥合的几何鸿沟 $z - z^2 > 0$！

在引用 [@thm-no-cloning-overlap] 时，必须严格把握以下四条数学边界：

1. **复内积 $z \in \mathbb{C}$ 与实重叠截面 $\cos\vartheta$ 的区分**：定理中的 $z = \langle\phi, \psi\rangle_{\mathbb{C}}$ 一般是复数；仅当我们在取定实正交相位规范使 $z = \cos\vartheta \in [0, 1]$ 的截面上讨论时，方程 $z = z^2$ 才写为 $\cos\vartheta = \cos^2\vartheta$。同时切勿将希尔伯特空间重叠角 $\vartheta$ 与单比特布洛赫球面夹角 $\theta_{\mathrm{Bloch}}$ 混为一谈：由[第二章](ch02-born-rule.md)半角公式 $|\langle\phi, \psi\rangle|^2 = \cos^2(\theta_{\mathrm{Bloch}}/2)$，纯比特的布洛赫球面夹角是希尔伯特射线角的两倍（$\theta_{\mathrm{Bloch}} = 2\vartheta$）。
2. **精确向量相等与射影射线版本的区别**：[@thm-no-cloning-overlap] 的克隆前提要求严格的**向量等式** $U(\psi \otimes \mathrm{blank}) = \psi \otimes \psi$ 与 $U(\phi \otimes \mathrm{blank}) = \phi \otimes \phi$（使用同一个 $U$ 与同一个 $\mathrm{blank}$），因此当 $z = 1$ 时推出的是严格的向量同一 $\phi = \psi$，而非相差任意相位 $e^{i\alpha}$ 的“共线”。若讨论允许克隆输出带状态相关全局相位 $e^{i\alpha(\psi)}\psi \otimes \psi$ 的射影射线版本，则需对内积取模 $|\langle\phi, \psi\rangle| = |\langle\phi, \psi\rangle|^2$ 并另行固定相位规范。
3. **空间一般性**：定理对任意复内积空间 $H$ 成立，无需假定有限维或完备性。
4. **必要条件不等于通用克隆器构造**：$z \in \{0, 1\}$ 是存在满足两条克隆等式的线性等距算子 $U$ 的**必要条件**，不能反过来把该判据曲解为已构造出某种通用克隆装置。

把这四条边界放回整章的路线上看：精确复印既然走不通，本章便转而把逻辑态藏进互相垂直的综合征房间（[14.3 节](ch14-s03-logical-recovery.md)）。下面的短片把这两步连起来演一遍。

::: {.film src="no-cloning-syndromes"}
**复印不了，就藏进房间（2 分 29 秒）。** 紫色框里的复印机与转盘是比方：转盘把整个空间刚性地转动，白色的 $\psi$ 与灰色的 $\varphi$ 之间青色的重叠 $z$ 始终不变。配上同一张单位白纸，输入的重叠是 $z \cdot 1 = z$，两份拷贝的重叠却是 $z \cdot z$；取 $z = 0.6$，重叠得降到 $0.36$，夹角得从 $53.13^\circ$ 张到 $68.90^\circ$（品红的扇形），品红的缺口 $z - z^2$ 只在 $0$ 与 $1$ 处合上，最大值 $\frac{1}{4}$ 在 $z = \frac{1}{2}$。由此落到 [@thm-no-cloning-overlap]：两个被精确复制的单位态要么相同、要么正交。随后三比特码把 $\mathbb{C}^8$ 分成四间互相垂直的二维房（示意），每间房的两盏灯是综合征读数，亮起（品红）表示 $-1$；错误 $X_2$ 把琥珀色的箭头整个搬进 $(-,-)$ 那间房，钥匙 $S_i^*$ 只开自己那间（钥匙是比方）。把中间比特轻推一下（$\cos\theta\, I - i\sin\theta\, X_2$，$\cos^2\theta = 0.7$），噪声矩阵 $\sigma$ 的对角是青色的 $0.70$ 与 $0.30$，品红的交叉项 $\pm i\sqrt{0.21} \approx \pm 0.46i$ 在解码时被划掉，交回 $(0.70 + 0.30)\rho = \rho$（[@prop-orthogonal-syndrome-recovery]）。片尾列出边界：判据只是必要条件，近似复制的 $\frac{5}{6}$ 保真度是文献结果，未在本书形式化；这套码只防由单个比特翻转拼成的错误，防不了相位翻转；这里四间房铺满 $\mathbb{C}^8$（$\sum_i S_iS_i^* = I_8$），钥匙本身就是完整的信道。片中的数都标为屏幕计算（NUM），不是证明。
:::

第 4 条边界说，[@thm-no-cloning-overlap] 只是必要条件。那么反过来问：既然精确克隆做不到，近似克隆在文献中如何构造，代价又落在哪里（[@rem-buzek-hillery-isometry-literature]）？

::: {.remark #rem-buzek-hillery-isometry-literature title="Bužek–Hillery 通用 1→2 克隆等距与 5/6 最优性边界"}
**文献结果，未在本书形式化。** Bužek 与 Hillery（1996）构造了一台对一切输入一视同仁的通用 $1 \to 2$ 克隆机（单拷贝最优保真度由 Gisin 与 Massar 于 1997 年证明；出处见 [@ex-buzek-hillery-three-marginals]）。它使用输入、空白副本与辅助“机器”比特 $M$ 三个量子比特，把单位态 $\psi$（及其正交单位态 $\psi^\perp$）等距映至

$$
\lvert\psi\rangle \;\longmapsto\; \sqrt{\tfrac{2}{3}}\;\lvert\psi\rangle\lvert\psi\rangle\lvert\psi^\perp\rangle_M \;-\; \sqrt{\tfrac{1}{3}}\;\frac{\lvert\psi\rangle\lvert\psi^\perp\rangle + \lvert\psi^\perp\rangle\lvert\psi\rangle}{\sqrt{2}}\;\lvert\psi\rangle_M .
$$

对两个克隆体求偏迹，机器比特落在约化态 $\frac{1}{3}\lvert\psi\rangle\langle\psi\rvert + \frac{2}{3}\lvert\psi^\perp\rangle\langle\psi^\perp\rvert$ 上。在纯态重叠（平方保真度）约定 $F_j = \langle\psi\rvert\rho_j\lvert\psi\rangle$ 下，任意有限 Kraus 保迹 $1\to 2$ 克隆信道在六个泡利本征态上的两克隆体联合平均保真度均不超过 $5/6$（对应开方保真度 $\sqrt{5/6}$），从而对每个信道都存在最坏纯输入满足 $\min\{F_1, F_2\} \le 5/6$；而 Bužek–Hillery 信道对一切纯输入一致达到 $F_1 = F_2 = 5/6$。该最坏共同保证的平方和证明另有独立的外部 MIT 许可 Lean 仓库 [qubit-cloning-lean](https://github.com/JD-Jones-ASES/qubit-cloning-lean/tree/f619a52e67849f80205127e3ba7877f7f7658e50) 形式化（未并入本书工具链，此处不主张本地内核复核）；下文 [@thm-cloning-machine-spectrum] 的本书形式化范围严格限于所定义机器约化态的谱与熵。
:::

Lean 模块 `D5/S3/Quantum/CloningMachine` 直接把这一候选机器约化态矩阵定义出来，并证明它的谱与输入无关。

::: {.definition #def-cloning-machine-reduced-state title="正交补比特、克隆机的机器约化态与机器熵" lean="D5/S3/Quantum/CloningMachine.orthogonalQubit D5/S3/Quantum/CloningMachine.machineReducedState D5/S3/Quantum/CloningMachine.binaryEntropyBits D5/S3/Quantum/CloningMachine.machineEntropy"}
对单比特态向量 $\psi = (\psi_0, \psi_1) \in \mathbb{C}^2$：

1. **正交补比特** [`orthogonalQubit`](lean:D5/S3/Quantum/CloningMachine.orthogonalQubit)：$\psi^\perp := (-\overline{\psi_1},\, \overline{\psi_0})$；
2. **机器约化态** [`machineReducedState`](lean:D5/S3/Quantum/CloningMachine.machineReducedState)：
   $$
   \rho_M(\psi) \;=\; \frac{1}{3}\,\psi\,\psi^{*} \;+\; \frac{2}{3}\,\psi^\perp\,(\psi^\perp)^{*};
   $$
3. **二元比特熵** [`binaryEntropyBits`](lean:D5/S3/Quantum/CloningMachine.binaryEntropyBits) $h_2(p) = -p\log_2 p - (1 - p)\log_2(1 - p)$，以及**机器熵** [`machineEntropy`](lean:D5/S3/Quantum/CloningMachine.machineEntropy) $= h_2(\frac{1}{3})$。
:::

::: {.theorem #thm-cloning-machine-spectrum title="克隆机机器约化态的输入无关谱与机器熵的闭式" lean="D5/S3/Quantum/CloningMachine.orthogonal_qubit_inner D5/S3/Quantum/CloningMachine.machine_reduced_is_density D5/S3/Quantum/CloningMachine.machine_reduced_det D5/S3/Quantum/CloningMachine.machine_reduced_spectrum D5/S3/Quantum/CloningMachine.machine_entropy_closed_form"}
沿用 [@def-cloning-machine-reduced-state] 的记号：

1. **正交性**（无需归一化）：$\psi^* \psi^\perp = 0$；
2. 若 $\psi$ 为单位向量（$\psi^* \psi = 1$），则 $\rho_M(\psi)$ 是迹一正半定密度矩阵，行列式为 $\det\rho_M(\psi) = \frac{2}{9}$，且在 $\mathbb{C}$ 上的谱恰为与输入无关的 $\bigl\{\frac{1}{3},\, \frac{2}{3}\bigr\}$；
3. **机器熵闭式**：$h_2(\frac{1}{3}) = \log_2 3 - \frac{2}{3}$。
:::

::: proof
正交性由点积展开直接得到。单位归一化时，两项外积正半定且迹和为 $\frac{1}{3} + \frac{2}{3} = 1$；直接展开 $2\times 2$ 行列式得 $\frac{2}{9}$，故特征多项式为 $X^2 - X + \frac{2}{9} = (X - \frac{1}{3})(X - \frac{2}{3})$，谱为 $\{\frac{1}{3}, \frac{2}{3}\}$；最后将 $\log_2\frac{1}{3} = -\log_2 3$ 与 $\log_2\frac{2}{3} = 1 - \log_2 3$ 代入二元熵即得 $\log_2 3 - \frac{2}{3}$。完整证明由 Lean 内核检查。
:::

[@thm-cloning-machine-spectrum] 严格证明的是 [@def-cloning-machine-reduced-state] 中给定 $2\times 2$ 矩阵的密度态性质、行列式、输入无关谱与机器熵闭式；它与三比特克隆等距偏迹之间的对应见下例（[@ex-buzek-hillery-three-marginals]）。

::: {.example #ex-buzek-hillery-three-marginals title="Bužek–Hillery 克隆机的三个边缘态：克隆体保真度 5/6，机器比特反向收缩到 1/3"}
**文献结果，未在本书形式化**（V. Bužek 与 M. Hillery，Phys. Rev. A **54**, 1844, 1996；最优性见 N. Gisin 与 S. Massar，Phys. Rev. Lett. **79**, 2153, 1997；亦见 [@rem-buzek-hillery-isometry-literature]）。下面的三个边缘态由该克隆等距直接求偏迹得到，并已对随机输入态作数值核对。

记输出态为 $\lvert\Omega\rangle = \sqrt{\frac{2}{3}}\,\lvert\psi\psi\rangle\lvert\psi^\perp\rangle_M - \sqrt{\frac{1}{3}}\,\lvert S\rangle\lvert\psi\rangle_M$，其中 $\lvert S\rangle = \frac{1}{\sqrt{2}}\bigl(\lvert\psi\psi^\perp\rangle + \lvert\psi^\perp\psi\rangle\bigr)$。

- **机器比特。** $\lvert\psi\psi\rangle$ 与 $\lvert S\rangle$ 正交，对两个克隆体求偏迹时交叉项消失，剩下 $\rho_M = \frac{2}{3}\lvert\psi^\perp\rangle\langle\psi^\perp\rvert + \frac{1}{3}\lvert\psi\rangle\langle\psi\rvert$，正是 [@def-cloning-machine-reduced-state] 中的 $\operatorname{machineReducedState}\ \psi$。
- **单个克隆体。** 两项的机器因子 $\lvert\psi^\perp\rangle$ 与 $\lvert\psi\rangle$ 正交，对机器求偏迹后克隆对处于混合态 $\frac{2}{3}\lvert\psi\psi\rangle\langle\psi\psi\rvert + \frac{1}{3}\lvert S\rangle\langle S\rvert$。再对另一个克隆体求偏迹：$\lvert\psi\psi\rangle$ 贡献 $\lvert\psi\rangle\langle\psi\rvert$，$\lvert S\rangle$ 贡献 $\frac{1}{2}\bigl(\lvert\psi\rangle\langle\psi\rvert + \lvert\psi^\perp\rangle\langle\psi^\perp\rvert\bigr)$，合计

  $$
  \rho_{\mathrm{clone}} \;=\; \Bigl(\frac{2}{3} + \frac{1}{6}\Bigr)\lvert\psi\rangle\langle\psi\rvert + \frac{1}{6}\,\lvert\psi^\perp\rangle\langle\psi^\perp\rvert \;=\; \frac{5}{6}\,\lvert\psi\rangle\langle\psi\rvert + \frac{1}{6}\,\lvert\psi^\perp\rangle\langle\psi^\perp\rvert .
  $$

设输入的布洛赫矢量为单位向量 $\vv{r}$（于是 $\lvert\psi^\perp\rangle$ 对应 $-\vv{r}$）：

| 子系统 | 约化态的本征值 | 布洛赫矢量 | 与输入的保真度 $\langle\psi\rvert\rho\lvert\psi\rangle$ | 熵（比特） |
| :---: | :---: | :---: | :---: | :---: |
| 输入 | $1,\ 0$ | $\vv{r}$ | $1$ | $0$ |
| 克隆体一、克隆体二 | $\frac{5}{6},\ \frac{1}{6}$ | $\frac{2}{3}\,\vv{r}$ | $\frac{5}{6} \approx 0.8333$ | $0.6500$ |
| 机器比特 | $\frac{2}{3},\ \frac{1}{3}$ | $-\frac{1}{3}\,\vv{r}$ | $\frac{1}{3}$ | $\log_2 3 - \frac{2}{3} \approx 0.9183$ |

机器一行的本征值与熵即 [@thm-cloning-machine-spectrum] 的结论 2 与 3。数值核对（三个随机输入态）：克隆体保真度 $0.833333$，克隆体与机器的布洛赫收缩因子 $0.666667$ 与 $-0.333333$，机器谱 $\{0.333333,\ 0.666667\}$，行列式 $0.222222$；上式在计算基上的线性延拓与对一般 $\psi$ 的表达式只差整体相位，并保持内积。

由此可见，精确克隆受 [@thm-no-cloning-overlap] 的 $z = z^2$ 判据阻断；而在上述近似克隆方案中，每个克隆体的布洛赫矢量均匀收缩到 $\frac{2}{3}$，机器比特则携带着长度为 $\frac{1}{3}$ 的反向布洛赫矢量与输入方向无关的熵 $\log_2 3 - \frac{2}{3} \approx 0.918$ 比特，三个边缘态的混合度均源于三体纯态纠缠。
:::

::: {.figure src="ch14-approx-clone"}
**近似克隆的代价：克隆体缩到 2/3，机器反向带走 1/3。** 琥珀色的点是球皮上的输入 $\vv{r}$；青色的箭头是每个克隆体的布洛赫矢量 $\frac{2}{3}\vv{r}$，落在青色虚线圆上；品红的箭头是机器比特的 $-\frac{1}{3}\vv{r}$，落在半径 $\frac{1}{3}$ 的品红虚线圆上。三个矢量由克隆等距求偏迹算出。文献结果，未在本书形式化；机器比特的谱见 [@thm-cloning-machine-spectrum]。
:::
