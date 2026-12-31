# 30.11 八分球的三层模型截止、$L = 4$ 素数谱断口与克莱因喉道重整 {#sec-ch30-lmax-three-halting-prime-gap-and-klein-throat-renormalization}

> *“在 $L_{\max} = 3$（$\varepsilon_{\mathrm{self}} = \frac{1}{8}$）处停机，绝非为了迁就视觉展示而随意设定的 UI 上限，而是因为在八分球原胞 $\mathcal{E}_{1/8}$ 上，$L = 3$ 恰好是孔径对齐、三阶幂零微积分、对称破缺封底、$64$ 态逻辑门双射与‘连续无缺口素数谱’五条独立数学定律同时锁死的唯一本原临界点；一旦不经重整强行跨入 $L = 4$，纯几何中点分裂就会当场撕开第一道素数寄存器断口（跳过 $31, 37, 47$），违背完备信息无缺口原则。”*

[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 第五张卡用三层边和剖分展示八分球。每个三角胞分为四个，门深度 $L$ 数从根胞起的剖分步数。与 [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) 共用视界 $M_\Omega=15$ 后，阈值为 $\varepsilon_{\mathrm{self}}=1/15$，最大保留深度由 $2^{-3}\ge1/15>2^{-4}$ 得到。名义步长 $1/8$ 同时等于八分球的面积份额。下文在一个固定标架中比较第三层与继续剖分所得的第四层。 本源注意力模型见 [§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)。

在展开推导之前，我们严明本节的**四层认识论契约**：第一，支撑二阶有理射流三阶幂零律、自对偶腰环二阶射流、正交三射线四分之一体积余量、优先级 FRACTRAN 可执行步进与单步确定性及停机延步稳定、赫维茨十二晶核加倍模方恒四与无选择公理单纯二上链正合判据的 $8$ 条纯 `OmegaMath` 定理，在本版锁文件解析出的提交上传递公理闭包严格为空集（`axioms = []`），汇入 [@thm-ch30-lmax-three-omega-axiom-free-anchors] 并佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章；第二，支撑三射线格拉姆非负、射影圆保真互补与非零整缩放不变、双侧单位四元数换号核、欧几里得素数逃逸、有号素因子账本与正有理乘法群双射、素数阶乘余数单射反混叠充要门槛、各向同性史瓦西喉道反演等距、圆周双覆叠 $360^\circ$ 翻叶提升及泛螺线管喉道转移一上链恒等式的 $10$ 条通用冻结定理汇入 [@thm-ch30-lmax-three-prime-throat-hexagram-anchors]，佩戴绿色 **`LEAN ✓`** 徽章；第三，$\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 陪集本原性证明（未约分 `split4` 在任意深度恒保 $\gcd(x,y,z) \equiv 1$ 与 $x^2+y^2+z^2 \equiv 1, 2 \pmod 4$）、稳定子破缺链 $S_3 \to C_s \to C_1 \to C_1$ 轨道计数（`1 → 2 → 5 → 15`）与首枚手性胞 $T_{1,2}$ 四子胞行列式、$L = 3$ 连续六素数谱 $\mathcal{P}_3 = \{2,3,5,7,11,13\}$（$M_6 = 30{,}030$）对比 $L = 4$ 三素数断口 $\{31, 37, 47\}$ 以及 $\kappa = \frac{81}{130}$ 喉道回流核算归入 **`手工推导` / `NUM`**（[@ex-ch30-lmax-three-prime-corridor-and-chiral-split-audit]）；第四，选定的三层截止 $L_{\max} = 3$与克莱因喉道 `Output(L = 3) ≡ Input(L' = 0)` 四拍原胞呼吸模型（[@def-ch30-lmax-three-throat-renormalization-cycle]）属 **`MODEL`**，勒让德—高斯三平方和定理、斯特恩—布罗科特中位树、康威 FRACTRAN 与克莱因不可定向缝合单列于 [@rem-ch30-lmax-three-legendre-stern-brocot-audit]（`文献结果`），连续统四维引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、视界幺正性（[@prob-appendix-d-time-horizon]）与分形视界纠缠标度（[@prob-ch39-p2e-fractal-horizon]）严格保持 **`OPEN`**。

---

## 30.11.1 名义孔径、二阶射流与手性胞的初现 {#sec-ch30-11-1}

我们先将支撑三阶射流幂零截断、正交角胞格拉姆余量、FRACTRAN 单步确定性与停机后稳定、赫维茨晶核模方与单纯上链精确拼接的八条严格零公理定理（在本版锁文件解析出的提交上满足 `axioms = []`）正式定格，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch30-lmax-three-omega-axiom-free-anchors title="零公理二阶射流三阶幂零与腰环二阶射流、正交三射线四分之一余量与赫维茨晶核、FRACTRAN 步进确定性与停机延步稳定及单纯二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理二阶射流微积分、四元数巴格曼合成、赫维茨与 FRACTRAN 自动机及单纯上边缘模块中，以下四组八项无公理命题严格成立：

1. **一阶形式步元三阶幂零截断与自对偶腰环二阶有理射流**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在二阶有理射流商载体 `Omega.Jet2` 的等价关系 `Jet2.Equivalent` 下，形式一阶生成元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 严格满足三次乘积归零 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \langle 0, 0, 0\rangle$，且自对偶锚点 $x_0 = 1$（`IntRatio.one`）处的保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；

2. **正交赤道三元组四分之一格拉姆余量与赫维茨十二晶核加倍模方恒四**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：规范整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 在 `IntRatio.Equivalent` 下满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；每一枚射影赫维茨核心代表元 `u : Hurwitz.Core` 的加倍整坐标满足 `u.doubled.normSq = 2 * 2 = 4`；

3. **优先级 FRACTRAN 可执行单步等价、单步确定性与停机后延步不动点稳定**（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意有理分数程序 $\mathrm{prog} : \mathrm{Fractran.Program}$ 与自然数状态 $n, m \in \mathbb{N}$，可执行步进满足 $\operatorname{Fractran.step}(\mathrm{prog}, n) = \operatorname{some}(m) \iff \operatorname{Fractran.Step}(\mathrm{prog}, n, m)$；若 $\operatorname{Step}(\mathrm{prog}, n, m_1)$ 且 $\operatorname{Step}(\mathrm{prog}, n, m_2)$ 则必有 $m_1 = m_2$；且一旦第 $k$ 步到达停机态 $\operatorname{Halts}(\mathrm{prog}, \operatorname{run}(\mathrm{prog}, k, n))$，对一切附加步数 $\mathrm{extra} \in \mathbb{N}$ 恒有 $\operatorname{run}(\mathrm{prog}, k + \mathrm{extra}, n) = \operatorname{run}(\mathrm{prog}, k, n)$；

4. **无选择公理有限单纯二上链正合充要判据**（[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 与显式基点 $\mathrm{base} \in V$ 上，任意二上链 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款与第 2 款在纯整数交叉相乘等价 `Jet2.Equivalent` 与 `IntRatio.Equivalent` 下直接完成有限算术归约，验证 $\eta^3 \equiv 0$、$(1 + (1 + \eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$、模方积 $1 \cdot 2 \cdot 2 = 4$ 上的三阶格拉姆余量 $\frac{1}{4}$，并对 `Hurwitz.Core` 的十二枚有限构造子逐一核验加倍模方 $4$。

第 3 款对有限分数表结构归纳：首枚满足分母整除的指令唯一确定商状态，无匹配指令时 `Halts` 使后续任意 `extra` 步恒保持原状态；第 4 款以显式顶点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合上链恒等式 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地完成充要互推。完整证明由 Lean 内核检查。
:::

**孔径对齐（$2^{-3}=\frac18$，`MODEL`）与 FRACTRAN 轨迹（`手工推导`）。** 三道正交切割把单位球面八等分，根胞 $\mathcal{E}_{1/8}$ 占球面面积的 $\frac18$。模型令名义二进线尺度 $r_L=2^{-L}$ 与这份面积比例在数值上相等，解得 $L=3$。边和分点一般不等分圆弧。第三层 $\mathbf e_1$ 到 $\mathbf e_2$ 的边上，$(3,1,0)$ 与 $(2,1,0)$ 两个相继分点距 $\mathbf e_1$ 分别约 $18.4^\circ$ 与 $26.6^\circ$。把选定的步数写进 FRACTRAN 初态 $3^k$，程序 `[2/3]` 在 $j$ 步后读出 $2^j3^{k-j}$（$0\le j\le k$），恰在第 $k$ 步停机。取 $k=3$ 得下列轨迹。[@thm-ch30-lmax-three-omega-axiom-free-anchors] 第 3 款的 `LEAN ✓ · 无公理` 结论是通用的单步等价、确定性及停机后延步稳定性。

$$
r_L=\frac18\ \Longleftrightarrow\ L=3,\qquad 27\xrightarrow{\times\frac23}18\xrightarrow{\times\frac23}12\xrightarrow{\times\frac23}8\quad(3\nmid8).
$$

第一张预设实验卡并排显示面积份额与名义线尺度的对齐，以及从 $27$ 出发的 FRACTRAN 轨迹。

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="aperture-eighth-and-fractran-halting-lock" height="540"}
**自指孔径对齐（$2^{-3} = \frac{1}{8} = \operatorname{Vol}(\mathcal{E}_{1/8})/\operatorname{Vol}(S^2)$）与 FRACTRAN `[2/3]` 三拍停机锁实验卡（`aperture-eighth-and-fractran-halting-lock`）。** 舞台左侧三刀正交切割依次将单位球体积按 $1 \to \frac{1}{2} \to \frac{1}{4} \to \frac{1}{8}$ 折半收缩至紫色球面八分原胞 $\mathcal{E}_{1/8}$，墨色二进标尺 $2^{-L}$ 同步减半至刻度 $\frac{1}{8}$ 停机缺口；右侧两根青色素数寄存器柱 $3$ 与 $2$ 同步演示 `PROG = [2/3]` 由 $27 = 3^3 \to 18 \to 12 \to 8 = 2^3$ 三拍停机，继续步进恒留在不动点 $8$（蓝色 `LEAN ✓ · 无公理` 锚定 [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）。
:::

**射流阶数（`MODEL`）与稳定子计数（`手工推导`）。** 选定二阶有理射流商 $\mathcal{J}_2(\mathbb{Q})=\mathbb{Q}[\eta]/(\eta^3)$ 后，保留的三个系数对应 $1,\eta,\eta^2$，三次项归零。一般地，截到 $n$ 阶给出 $\eta^{n+1}=0$。[@thm-ch30-lmax-three-omega-axiom-free-anchors] 第 1 款验证二阶射流中的三次幂零，并给出腰点保真度的三个系数。在 $\mathcal{E}_{1/8}$ 上对整顶点三元组 $T = (a, b, c)$ 作未约分边和四分剖分 $\operatorname{split}_4(T) = \{(a, a+b, a+c),\, (a+b, b, b+c),\, (a+c, b+c, c),\, (a+b, b+c, c+a)\}$，便可逐层对照坐标置换群 $S_3$ 下的子胞稳定子。

1. **$L = 0$（各向同性母胞，$S_3$）**：仅 $1$ 枚正交原胞 $T_0 = (\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$，稳定子为全群 $S_3$，$\operatorname{detGram3}(T_0) = 1$，共 $1$ 种曲率类、$0$ 枚手性胞；
2. **$L = 1$（镜面反射破缺，$S_3 \to C_s$）**：裂变为 $4$ 枚子胞、$2$ 种无手性有理曲率类——$1$ 枚倒置中心等边胞 $((1,1,0),(0,1,1),(1,0,1))$（$\operatorname{detGram3} = \frac{1}{2}$，保 $S_3$）与 $3$ 枚顶角直角胞（$\operatorname{detGram3} = \frac{1}{4}$，[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)，保单镜面稳定子 $C_s \cong \mathbb{Z}_2$），手性胞仍为 $0$；
3. **$L = 2$（手性破缺初生，$C_s \to C_1$）**：裂变为 $16$ 枚子胞、$5$ 种有理曲率类——$1$ 枚中心 $S_3$ 胞（$\operatorname{detGram3} = \frac{2}{27}$）、三族共 $3 \times 3 = 9$ 枚镜面对称 $C_s$ 胞（$\operatorname{detGram3} \in \{\frac{1}{18}, \frac{1}{25}, \frac{2}{75}\}$），以及**首枚严格手性球面三角形** $T_{1,2} = ((1,1,0), (2,1,1), (2,1,0))$（三顶点模方依次为 $2, 6, 5$，$\lvert\det\rvert = 1$，故 $\operatorname{detGram3}(T_{1,2}) = \frac{1}{2\cdot 6\cdot 5} = \frac{1}{60}$，稳定子降至平凡群 $C_1$，在 $S_3$ 作用下张成左旋 $3$ 枚 $\oplus$ 右旋 $3$ 枚共 $6$ 枚对映异构轨道）；
4. **$L = 3$（手性子胞继续细分，$C_1 \to C_1$）**：裂变为 $64$ 枚子胞、$15$ 种有理曲率类（$1$ 枚中心 $S_3$ 胞 $+ 7 \times 3 = 21$ 枚镜面 $C_s$ 胞 $+ 7 \times 6 = 42$ 枚手性 $C_1$ 胞），其中手性母胞 $T_{1,2}$ 经边和 $(3,2,1), (4,2,1), (3,2,0)$（模方 $14, 21, 13$）一分为四，四枚子胞 `4/4` 全数保持互异严格手性（$C_1 \to C_1$），精确有理格拉姆行列式依次为：

$$
\begin{aligned}
\operatorname{detGram3}\!\bigl(\operatorname{split}_4(T_{1,2})\bigr) &\;=\; \left\{\frac{4}{14\cdot 21\cdot 13} = \frac{2}{1911},\; \frac{1}{2\cdot 14\cdot 13} = \frac{1}{364},\; \frac{1}{6\cdot 14\cdot 21} = \frac{1}{1764},\; \frac{1}{5\cdot 21\cdot 13} = \frac{1}{1365}\right\}, \\
S_3\;(1\text{ 类},\, L=0) &\;\xrightarrow{L=1}\; C_s\;(2\text{ 类}) \;\xrightarrow{L=2}\; C_1\;(5\text{ 类},\, 6\text{ 手性胞}) \;\xrightarrow{L=3}\; C_1\;(15\text{ 类},\, 42\text{ 手性胞}).
\end{aligned}
$$

平凡稳定子 $C_1$ 在 $L=2$ 首次出现。第三层中，所列 $T_{1,2}$ 的四个子胞继续保持平凡稳定子，别的分枝仍可保有非平凡对称性。第四层照常细分，可数出 $210$ 枚平凡稳定子胞。

| 剖分深度 $L$ | 总胞数 $4^L$ | 稳定子轨道分解（$S_3 \oplus C_s \oplus C_1$） | 精确有理 `detGram3` 曲率类集合 | 手性子胞占比 |
| :---: | :---: | :---: | :--- | :---: |
| $L = 0$ | $1$ | $1 \times S_3$（$1$ 类） | $\{1\}$ | $0 / 1$ |
| $L = 1$ | $4$ | $1 \times S_3 \oplus 1 \times 3_{C_s}$（$2$ 类） | $\{\frac{1}{2},\; \frac{1}{4}\}$ | $0 / 4$ |
| $L = 2$ | $16$ | $1 \times S_3 \oplus 3 \times 3_{C_s} \oplus 1 \times 6_{C_1}$（$5$ 类） | $\{\frac{2}{27},\; \frac{1}{18},\; \frac{1}{25},\; \frac{2}{75},\; \frac{1}{60}\}$ | $6 / 16$ |
| $L = 3$ | $64$ | $1 \times S_3 \oplus 7 \times 3_{C_s} \oplus 7 \times 6_{C_1}$（$15$ 类） | 含 $T_{1,2}$ 四手性子胞 $\{\frac{2}{1911},\; \frac{1}{364},\; \frac{1}{1764},\; \frac{1}{1365}\}$ 共 $15$ 值 | $42 / 64$ |

第二张预设实验卡并列展示选定的二阶射流与 $T_{1,2}$ 的四个手性子胞。

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="jet-cubic-nilpotency-and-chiral-c1-floor" height="540"}
**二阶射流三阶幂零律 $\eta^3 \equiv 0$ 与 $S_3 \to C_s \to C_1 \to C_1$ 手性子胞破缺封底实验卡（`jet-cubic-nilpotency-and-chiral-c1-floor`）。** 舞台左侧渲染紫色八分球弧壳 $\mathcal{E}_{1/8}$ 四级剖分与手性子胞放大视窗（青色标示 $S_3$ 等边中心核、淡紫色标示 $C_s$ 镜面角胞、紫色标示首枚手性母胞 $T_{1,2}$ 及其在 $L = 3$ 裂变出的四枚互异 $C_1$ 手性子胞谱系 $\frac{2}{1911}, \frac{1}{364}, \frac{1}{1764}, \frac{1}{1365}$、品红色标示镜面对映异构伴胞、墨色绘制坐标轴与剖分棱线），右侧并列射流阶梯 $1, \eta, \eta^2$ 与墨色半透明线框第四槽 $\eta^3 \equiv 0$（蓝色 `LEAN ✓ · 无公理` 锚定 [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）。
:::

---

## 30.11.2 第三层的 $64$ 个地址、六素数前缀与第四层断口 $\{31, 37, 47\}$ {#sec-ch30-11-2}

下列定理组给出四元数换号、素因子分解、余数读出与喉道反演所用的通用结论，均在本版锁文件解析出的提交上冻结，并佩戴绿色 **`LEAN ✓`** 徽章。

::: {.theorem #thm-ch30-lmax-three-prime-throat-hexagram-anchors title="三射线格拉姆非负与射影圆保真缩放、双侧四元数换号核、欧几里得素数逃逸与有理素因子账本、素数阶乘单射门槛及史瓦西喉道反演与双覆叠螺线管上链定理组" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle"}
在冻结库的巴格曼—格拉姆几何、射影圆闭包、四元数自同构、算术视界与素因子编码、洛伦兹喉道几何及双覆叠螺线管拓扑模块中，以下五组十项定理严格成立：

1. **三射线格拉姆行列式非负、射影圆保真—展度恒一与非零整齐次缩放不变**（[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)）：对任意非零整四元数 $a, b, c \in \mathrm{Quad4}$，恒有 $0 \le \operatorname{detGram3}(a, b, c)$；在 `IntRatio.Equivalent` 下，对一切满足 $\operatorname{Nonzero}(p, q)$ 的整数对 $(p, q)$ 恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$，且对任意整数 $p, q \in \mathbb{Z}$ 与非零整数缩放因子 $k \neq 0$ 恒有 $\kappa(k p, k q) \approx \kappa(p, q)$；

2. **双侧单位四元数正交作用同号/反号核判据**（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)）：对任意单位四元数 $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，双侧旋转作用全同 $(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p x q = p' x q')$ 当且仅当 $(p' = p \land q' = q) \lor (p' = -p \land q' = -q)$；

3. **欧几里得有限素数表逃逸与有号素因子指数账本到正有理乘法群同构**（[`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape)、[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)）：对任意满足 $0 < s.\mathrm{prod}$ 的有限自然数表 $s : \mathrm{NatList}$，必存在素数 $p \in \mathbb{N}$ 满足 $\operatorname{IsPrime}(p)$、$p \mid (s.\mathrm{prod} + 1)$ 且 $p \notin s$；有限支撑有号素数指数加群到正有理数乘法群的典范映射 $\mathrm{primeExponentEquivPositiveRational} : (\mathbb{P} \to_0 \mathbb{Z}) \simeq_+ \mathrm{Additive}\,\mathbb{Q}_{>0}^\times$ 严格为双射（`Function.Bijective`）；

4. **前 $r$ 素数阶乘余数读出单射反混叠充要视界**（[`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）：对一切自然数 $N, r \in \mathbb{N}$，前 $r$ 枚素数余数读出 $\operatorname{residueReading}(r)$ 在整数闭区间 $\operatorname{Set.Icc}(0, N)$ 上单射无混叠，当且仅当区间上界严格低于素数阶乘 $N < \operatorname{primePrefixProduct}(r) = P_r\#$；

5. **各向同性史瓦西喉道反演等距、圆周双覆叠 $360^\circ$ 翻叶提升与泛螺线管三提升一上链恒等式**（[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle)）：对 $M > 0, r > 0$，记 $\psi_M(r) = 1 + \frac{M}{2r}$、$R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2$ 与喉道反演 $I_M(r) = \frac{M^2}{4r}$，恒有 $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r)$、$\psi_M(I_M(r))^4(I_M'(r))^2 = \psi_M(r)^4$、$I_M(I_M(r)) = r$、$(I_M(r) < \frac{M}{2} \iff \frac{M}{2} < r)$ 且面积半径在喉道腰环 $r = \frac{M}{2}$ 取唯一极小值 $2M$；单位圆平方双覆叠下整圈回路 $\operatorname{Circle.exp}(2\pi t)$ 自 $w_0 = 1$ 的唯一连续提升必达负叶 $\tilde{\gamma}(1) = -1$；泛螺线管上共享同一底投影的任意三支截面提升 $s_\alpha, s_\beta, s_\gamma$ 唯一确定核值转移差 $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma}$ 并逐点满足一上链闭合律 $k_{\alpha\gamma}(u) = k_{\alpha\beta}(u) + k_{\beta\gamma}(u)$。
:::

::: proof
第 1 款由四维拉格朗日—格拉姆平方和分解及整数交叉相乘验证 $q^2 + p^2 = p^2 + q^2$ 与 $(kq)^2(p^2+q^2) = q^2((kp)^2+(kq)^2)$（$(p,q)=(0,0)$ 时两端同为 `undefined`）；第 2 款取 $x = 1$ 结合单位四元数中心 $Z(\mathrm{Sp}(1)) = \{\pm 1\}$ 证出；第 3 款取 $s.\mathrm{prod} + 1 > 1$ 的最小素因子以互素余 $1$ 排除 $p \in s$，并由正整数唯一素因子分解商化至 $\mathbb{Q}_{>0}^\times$ 得双射。

第 4 款若 $N \ge P_r\#$ 则 $0$ 与 $P_r\#$ 同余碰撞，反之由前 $r$ 枚互异素数中国剩余定理唯一恢复 $[0, P_r\# - 1]$ 内整数；第 5 款代入 $I_M'(r) = -\frac{M^2}{4r^2}$ 与 $(\sqrt{r} - \frac{M}{2\sqrt{r}})^2 \ge 0$ 证得喉道内外等距反演，并以半角提升 $\operatorname{Circle.exp}(\pi t)$ 及交换群减法伸缩恒等式证得翻叶与一上链闭合。完整证明由 Lean 内核检查。
:::

**$64$ 个地址的等势（`手工推导` / `MODEL`）。** 每层有 $4^L$ 张细面，也有 $2^L\times 2^L$ 个矩阵单位槽，两者在每个深度都等势。第三层可选一套编号，将细面、[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的 $8_L\times8_R$ 双侧卦门与六素数乘积 $M_6=30{,}030$ 的 $2^6$ 个无平方因子正约数联动。同一深度的 $2^3=8$ 个纵向分支与赫维茨体对角八旋量卦核也等势，后者取四个坐标均为 $\pm\frac12$ 的旋量并按整体换号取商。[@thm-klein64-slot-symmetry] 给出了更强的对称性要求。若所有坐标置换都要保持矩阵单位所对应箭头的复合或反转复合次序，这样的编号恰在正偶数深度存在。第三层的一套编号至多保留由一个坐标镜面生成的子群。下文用三胞模型说明地址的一种算符读法。

**细分层与泡利因子（手工推导）。** 采用 [§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#rem-ch39-axiom-omega-one-clock-for-composites) 的复合读数，每个二能级因子的射线核 $\tfrac12(1+\mathbf u\cdot\mathbf v)$ 有常数和三个轴分量。乘积核每加入一个因子就给原有读数接上这四项之一。因此在这个读法中，第 $\ell$ 层的地址位对应第 $\ell$ 个二能级因子。取同一条规则用于每个面，并要求规则与所有坐标置换相容。中央子面在所有置换下固定，故对应常数。角 $i$ 被互换另外两轴的置换固定，在余下三个分量中只有第 $i$ 轴有同一性质。选好因子的读取顺序后，这条逐层对应由此唯一。$2^L$ 数复合态空间的维数，$2^d$ 数坐标符号卦限，它们在 $L=d$ 时相等。


**从复合到独立读数（MODEL）。** 这里采用三个二能级胞复合、共同的门逐胞作用这一输入。在此读法中，第三层的 $64$ 个细面各给一个独立读数，换背景也按同样的因子次序逐层作用。每层的常数和三个轴读数组成四维基，三层的张量积给出 $4^3=64$ 个基向量。单个自旋 $7/2$ 球面也能提供 $64$ 个独立读数，因为从角动量 $0$ 到 $7$ 的球谐维数之和是 $\sum_{j=0}^7(2j+1)=64$。复合读法依赖这些读数如何随换框变换，细面计数本身只给出维数。

按迹正交归一的泡利基，整空间的归一化迹配对是 $64$ 个坐标乘积之和，各格同权。单个自旋 $7/2$ 球面上，与所有转动交换的算符只有常数一维。三胞的共同作用中，自旋 $3/2$ 出现一次，自旋 $1/2$ 出现两次，交换代数 $\mathbb C\oplus M_2(\mathbb C)$ 的维数为 $5$。

若从 $64$ 个读数与整空间的迹出发，还须给定这两个类型的扇区及同一比较律。设单重扇区的维数为 $d$，双重扇区每份维数为 $e$，则 $d+2e=8$。常值扇区读数为 $1$，其余扇区的读数为 $t\in[-1,1]$，故归一化迹读数为 $(d+2et)/8$。非负且触零要求 $d=2e$，于是 $d=4,e=2$。这与三个二能级因子在共同转动下的分解一致，给出到相容换基为止的复合读法。这里用到的约束是整空间的迹与扇区上的比较律。

**细面的地址群（手工推导）。** 恒等与三个坐标轴的半周转动将测量方向 $(1,1,1)$ 分别送到它自身与 $(1,-1,-1),(-1,1,-1),(-1,-1,1)$。这些转动在球面上可跨越卦限。这里用测量结果逐位给细面加标签：中央记恒等，角 $i$ 记绕轴 $i$ 的半周转动。去掉相位的泡利串从全中央地址逐一标出所有细面。相乘时按位计算，同一个角相乘得中央，两个不同的角相乘得第三个角。因此地址群为 $V_4^L\cong(\mathbb Z/2)^{2L}$，第三层为 $V_4^3$。矩阵单位则按前文所说的箭头复合。

$K$ 个不同素数之积的无平方因子正约数，相乘后去掉平方因子，构成 $(\mathbb Z/2)^K$。它与细面地址群同构的充要条件 $K=2L$，正是两个集合等势的条件。要求逐一配对是模型的地址约定。每层选定两个素数 $p,q$ 时，三角可标成 $p,q,pq$，哪个角用乘积也由编号决定。[§38.18.4](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) 给出六个二元位的另一套编号示例。

$$
4^3=8_L\times 8_R=2^6=64,\qquad 8\times4^3=8^3=512.
$$

末一式是孔径对齐的计数形式。在三维，把 $8$ 个卦限各自的 $4^L$ 张细面合起来，数目与 $2^{3L}$ 个子立方体相等的条件同样是 $L=3$。第三张预设实验卡演示一套选定的编号。

**第三层的共同视界（手工推导）。** 深度关系 $L=\lfloor\log_2 M_\Omega\rfloor$ 在第三层给出 $8\le M_\Omega<16$。下文从顶点半周转动的旋量范数算出六素数寄存器，恰可写成 $p\le M_\Omega$ 的素数前缀，其中 $13\le M_\Omega<17$。两个范围相交，整数视界 $13,14,15$ 都给出同一深度和同一寄存器。第三张实验卡采用 $M_\Omega=15$。

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="bilateral-sixty-four-gate-register-bijection" height="540"}
**$L = 3$ 球面 $4^3 = 64$ 子胞、$8_L \times 8_R = 64$ 双侧 $\mathrm{SO}(4,\mathbb{Q})$ 卦门与 $M_6 = 30{,}030$ 无平方因子寄存器双射实验卡（`bilateral-sixty-four-gate-register-bijection`）。** 舞台左侧球面 $64$ 枚四进制地址胞（选中胞上方叠起紫色 $8$ 层径向子核柱，$8 \times 64 = 512$，左下并列六位素因子柱标出 $M_6 = P_6\#$ 的无平方因子约数）与右侧 $8 \times 8$ 双侧重卦方阵（青色左旋量行 $8_L$ 交品红色右旋量列 $8_R$）一一联动高亮，点选球面胞或切换旋量 $\alpha \in 8_L, \beta \in 8_R$ 即可同步核验 $8_L \times 8_R = 64$ 门、$30{,}030$ 的 $64$ 个约数与 $8 \times 64 = 512$ 径向子核的精确双射（绿色 `LEAN ✓` 锚定 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals) 与 [`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）。
:::

**六素数前缀与第四层断口（`手工推导` / `NUM`）。** 固定本节的边和规则。记未约分四叉树的顶点集为 $\mathcal V_L$，顶点数为 $V_L=\binom{2^L+2}{2}$。采用欧氏二次型得到模方集 $\mathcal N_L=\{x^2+y^2+z^2:(x,y,z)\in\mathcal V_L\}$，再取素因子集 $\mathcal P_L=\{p\in\mathbb P:\exists n\in\mathcal N_L,\ p\mid n\}$。这里计入一切正指数。先核对顶点的本原性。

1. **行列式二幂律与 $\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 陪集互素定理**：母胞 $T_0 = (\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 满足 $\det(T_0) = +1$；对任意胞 $T = (a, b, c)$，三枚顶角子胞满足 $\det(a, a+b, a+c) = \det(T)$，中心子胞满足 $\det(a+b, b+c, c+a) = 2\det(T)$，故第 $L$ 层凡经历 $k \le L$ 次中心分裂的子胞恒有 $\det(T) = +2^k$，从而每个顶点 $v = (x,y,z)$ 的坐标公因子必整除 $2^k$。另一方面在模 $2$ 空间 $\mathbb{F}_2^3$ 中，$\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$ 恰好代表商空间 $\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 的全部三个非零陪集 $\{[1,0,0],\, [0,1,0],\, [0,0,1]\}$；因 $\mathbb{F}_2^2$ 中任意两个互异非零元之和必等于第三个非零元，边和运算永远不会落入零陪集 $\{(0,0,0),\, (1,1,1)\} \pmod 2$！因此**每一枚顶点 $v = (x,y,z) \in \mathcal{V}_L$ 恒含恰好 $1$ 个或 $2$ 个奇坐标**，即 $2 \nmid \gcd(x,y,z)$；结合 $\gcd(x,y,z) \mid 2^k$，立证全树处处 $\gcd(x,y,z) \equiv 1$，且模方恒满足

$$
\det(T) \;=\; +2^k \quad (0 \le k \le L), \qquad \gcd(x, y, z) \;\equiv\; 1, \qquad N(v) \;=\; x^2 + y^2 + z^2 \;\equiv\; 1 \text{ 或 } 2 \pmod 4.
$$

2. **$L = 0 \to 3$ 的无缺口素数前缀与 $L = 4$ 的断口**：对 $L = 0, 1, 2, 3$ 的 $S_3$ 顶点轨道作完备枚举——$L = 0$（$V_0 = 3$）：$(1,0,0) \mapsto 1$；$L = 1$（$V_1 = 6$）新增 $(1,1,0) \mapsto 2$；$L = 2$（$V_2 = 15$）新增边界 $(2,1,0) \mapsto 5$ 与内部 $(2,1,1) \mapsto 6 = 2\cdot 3$；$L = 3$（$V_3 = 45$）新增全部六支 $S_3$ 边和轨道 $(3,1,0) \mapsto 10 = 2\cdot 5$、$(3,2,0) \mapsto 13$、$(3,2,1) \mapsto 14 = 2\cdot 7$、$(4,1,1) \mapsto 18 = 2\cdot 3^2$、$(4,2,1) \mapsto 21 = 3\cdot 7$ 与 $(2,3,3) \mapsto 22 = 2\cdot 11$——再与未重整 $L = 4$（$V_4 = 153$，$256$ 胞）逐项并置：

$$
\begin{aligned}
L = 1\;(V_1 = 6):&\; \mathcal{N}_1 = \{1, 2\} \implies \mathcal{P}_1 = \{2\}\;(P_1\# = 2), \quad L = 2\;(V_2 = 15):\; \mathcal{N}_2 = \{1, 2, 5, 6\} \implies \mathcal{P}_2 = \{2, 3, 5\}\;(P_3\# = 30), \\
L = 3\;(V_3 = 45):&\; \mathcal{N}_3 = \{1, 2, 5, 6, 10, 13, 14, 18, 21, 22\} \implies \mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}\;\;(M_6 = P_6\# = 30{,}030,\;\text{零缺口！}), \\
L = 4\;(V_4 = 153):&\; \lvert\mathcal{N}_4\rvert = 28\;\bigl(\max\mathcal{N}_4 = 86 = 5^2 + 6^2 + 5^2\bigr) \implies \mathcal{P}_4 = \{2,3,5,7,11,13,17,19,23,29,41,43,53\}\;\text{漏掉 }\mathbf{\{31, 37, 47\}}!
\end{aligned}
$$

看清这幅算术奇观的分水岭：在 $L = 3$ 处，全部 $V_3 = 45$ 枚本原格点恰好按 $10$ 个模方分解为 $10$ 条互不相交的 $S_3$ 置换轨道（轨道基数之和 $3 + 3 + 6 + 3 + 6 + 6 + 6 + 3 + 6 + 3 = 45$，无一遗漏）：

| 首次出现层 | 代表本原格点 $(x, y, z)$ | $S_3$ 轨道大小 | 欧氏模方 $N(v) = x^2+y^2+z^2$ | 素因子分解与寄存器贡献 |
| :---: | :---: | :---: | :---: | :--- |
| $L = 0$ | $(1, 0, 0)$ | $3$ | $1$ | 单位极轴基准（无素因子） |
| $L = 1$ | $(1, 1, 0)$ | $3$ | $2$ | 解锁偶素数 $p_1 = 2$ |
| $L = 2$ | $(1, 2, 0)$／$(1, 1, 2)$ | $6 + 3$ | $5,\; 6 = 2\cdot 3$ | 解锁 $p_3 = 5$ 与合数救援 $p_2 = 3$ |
| $L = 3$（边界） | $(0, 1, 3)$／$(0, 2, 3)$ | $6 + 6$ | $10 = 2\cdot 5,\; 13$ | 解锁奇素数 $p_6 = 13$ |
| $L = 3$（手性棱） | $(1, 2, 3)$／$(1, 2, 4)$ | $6 + 6$ | $14 = 2\cdot 7,\; 21 = 3\cdot 7$ | **双路合数模方救回勒让德受阻素数 $p_4 = 7$** |
| $L = 3$（对称核） | $(1, 1, 4)$／$(2, 3, 3)$ | $3 + 3$ | $18 = 2\cdot 3^2,\; 22 = 2\cdot 11$ | 解锁 $p_5 = 11$，**零缺口合拢 $\mathcal{P}_3 = \{2,3,5,7,11,13\}$** |

尽管素数 $7 \equiv 7 \pmod 8$ 受勒让德三平方和定理阻断（不可能写成 $x^2+y^2+z^2 = 7$），$L = 3$ 内部格点 $(1,2,3)$（与 $(3,2,1)$ 同属 $6$ 元 $S_3$ 轨道）及 $(1,2,4)$（与 $(4,2,1)$ 同轨道）却以合数模方 $14 = 2\cdot 7$ 与 $21 = 3\cdot 7$ 将 $7$ 纳入前六枚连续素数 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$！在固定标架下继续到 $L=4$，最大素数增至 $53$（如 $(1,4,6)$ 给出 $53$），其下缺少三个素数 $\{31, 37, 47\}$：

- **$31 \equiv 7 \pmod 8$**。$31$ 不能表为三平方和，$3\cdot31=93$ 已超出第四层模方上界。$62=1^2+5^2+6^2=2^2+3^2+7^2$ 的两种本原方向中，$(1,5,6)$ 到第六层才成为顶点，而 $(2,3,7)$ 是第五层胞 `3**11` 的中心方向。这里依 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 的列次序读取地址，`*` 表示中心。该胞的三个顶点 $(1,2,4),(3,5,12),(4,5,12)$ 之和是 $4(2,3,7)$。中心子胞保留同一中心方向，且该方向一直在胞的内部，故在整个树中都不会成为顶点。
- **$37 \equiv 1 \pmod 4$（斯特恩—布罗科特边界步深封锁）**：$37$ 的三平方和分解唯一落在边界 $37 = 0^2+1^2+6^2$，但边界圆弧斯特恩—布罗科特树沿极轴支链 $(0,1,k)$ 向 $\mathbf{e}_3$ 收缩在 $L = 4$ 仅达 $(0,1,4)$（模方 $17$），抵达 $(0,1,6)$ 需 $L = 6$；而偶倍数 $2\cdot 37 = 74$（$(0,5,7), (1,3,8), (3,4,7)$）亦须等到 $L = 5$（$3\cdot 37 = 111 > 86$ 超界）。

**第三层的素因子集合（有限计算）。** 第三层的特点是 $\mathcal P_3$ 恰好等于前 $2L=6$ 个素数。按本节的顶点与模方定义，以精确整数逐层枚举并分解模方，$L=1,\ldots,12$ 的 $|\mathcal P_L|$ 依次为 $1,3,6,13,32,89,239,698,2075,6195,18715,57158$。在这十二层中，只有第三层满足 $|\mathcal P_L|=2L$，并且这六个素数恰是最小的六个。第一、二、三层都有无缺口前缀。这个计算依赖所取的二次型。例如，同一棵树改取 $xy+yz+zx$ 时，忽略坐标轴上的零值，第二层的正值只见到素因子 $2$ 与 $5$，缺少 $3$。

**顶点半周转动的寄存器。** 对欧氏二次型 $Q(v)=x^2+y^2+z^2$，有理转动 $x\mapsto qxq^{-1}$ 的旋量范数为四元数模方 $N(q)$ 在 $\mathbb Q^\times/(\mathbb Q^\times)^2$ 中的类（文献结果，未在本书形式化）。取与 $q$ 的虚部正交的非零有理纯四元数 $u$，则 $u^{-1}q$ 也是纯四元数。纯四元数的共轭作用是相应法向反射的负值，因此 $q=u(u^{-1}q)$ 的作用是两次反射。两根法向的模方相乘即为 $N(q)$。因此旋量范数随转动复合相乘，绕顶点方向 $v$ 的半周转动则给出 $[Q(v)]$。附录 B 的[范数守恒](appendix-b.md#sec-appendix-b-identity-catalog)描述的是博戈留波夫变换所保留的闵氏差。 [O. T. O’Meara, *Introduction to Quadratic Forms*, Springer, 1973，§55](https://doi.org/10.1007/978-3-662-41922-9_5)

[§31.8.2](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md#rem-ch31-8-spinor-register-reading) 把寄存器读数定义为随有理门复合相乘、且在有理换框下不变的读数。旋量范数给出这类读数的通用形式。下文的生成元决定各层实际用到的平方类。

在这个几何定义中，第 $L$ 层寄存器由截至该层的**顶点**半周转动生成。读数只保留模方分解中指数为奇数的素数，再按平方类相乘。胞心不参与生成。在第三层，上表的模方 $2,5,13$ 直接给出三个独立的素数类，$6,14,22$ 分别乘 $2$ 的类再去平方，给出 $3,7,11$。其余模方都只含这六个素因子，所以群恰由 $30{,}030$ 的 $64$ 个无平方因子正约数表示。这个具体深度同时满足地址群同阶与共同视界的条件。

**哪些线性细分给出同一组素数（计算辅助证明）。** 在 §30.7 的六置换对称线性自相似族 $T_\lambda$ 中，取正有理数 $\lambda=p/q$。只用截至第三层的顶点半周转动，按模方中指数为奇数的素因子记录素数。在这个族内，第三层出现的素数全部不超过 $13$ 当且仅当 $\lambda=1$。此时上表确实给出最小的六个素数。细面与约数的配对仍需选基。用于逐位编号的 $64$ 个泡利串在各轴半周转动的读法下，每一位的旋量范数均为 $[1]$。[细分规则](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

设 $s=p+q$。把每条边的新列 $\lambda(a+b)$ 递推三次，按坐标置换整理为十类。四类模方与参数无关，分别是 $1,2,6,22$。其余六类的模方分别与下列数处于同一平方类。

$$
 B,\quad AB,\quad C,\quad 2D,\quad 2G,\quad F,
$$

其中 $A=p^2+q^2$、$B=s^2+p^2$、$C=(p+2q)^2+s^2$、$D=p^2+2s^2$、$G=q^2+3pq+3p^2$、$F=(q+3p)^2+5p^2$。因为 $B$ 已单独出现，只需再检验 $A$。用互素坐标对在小素数处检验各二次型，$A,B,C,D,G,F$ 的无平方因子部分分别须整除 $130,130,130,66,273,210$。对这些组合做局部平方类筛选，留下七组。六组各由一条秩零曲线排除，其唯一斜率为零、无穷或负数。最后一组满足 $A=2w^2$、$B=5u^2$、$C=13v^2$。高斯整数中的模 $8$ 计算只留一组因子平方类。它把有理斜率落到一条秩一椭圆曲线的同一陪集上，再由素数 $61$ 处的椭圆 Chabauty 得到 $\lambda=1$。[有理平方类复算](https://github.com/the-omega-institute/trureturing-experiments/tree/3d248501d84652c7f997dfde8257bf207658db9c/experiments/quantum-geometry/octant-squareclass-replay) · [高斯下降与 Chabauty 复算](https://github.com/the-omega-institute/trureturing-experiments/tree/7024b92d9727e03deae87de3c2eb8a07c079af30/experiments/quantum-geometry/octant-gaussian-descent)

在有界搜索 $p^2+q^2\le8.1\times10^{13}$ 中，可将满足 $A$ 的平方类条件的互素对写成 $q+ip=\varepsilon\alpha\xi^2$，其中 $\varepsilon$ 是高斯单位，$N$ 表示高斯范数。若一个奇素数分裂成两个共轭高斯素因子，互素性保证其中至多一个整除 $q+ip$。惰性素数整除 $q+ip$ 就会同时整除两坐标，素数 $2$ 则只有 $1+i$ 这一个素因子（差一个单位）。因此取各高斯素因子的奇数次部分作为 $\alpha$，其范数就是 $A$ 的无平方因子部分。枚举 $N(\alpha)\mid130$、$N(\xi)\le9\times10^6$ 即覆盖这个有界搜索中的所有候选。由上面的全族判据，这个范围内也只有 $(p,q)=(1,1)$ 满足六个条件。

**两种有限性判据（文献结果，未在本书形式化）。** 固定 $A,B,D$ 的无平方因子部分，它们的六个根两两不同，三个平方根给出 $\lambda$ 直线的八重覆盖。每根上有四点，各有分歧指数 $2$，故光滑射影模型的亏格为 $5$。Faltings 定理断言数域上亏格至少为 $2$ 的光滑射影几何连通曲线只有有限个该数域有理点。在更强的口径下，要求所有素因子都不超过 $13$，此时 $A,B$ 只含 $2,5,13$。设 $x=q+ip$、$y=q+(1+i)p$，在 $\mathbb Q(i)$ 中取 $S$ 为无穷位及 $2,5,13$ 上方的有限位。把 $2iy=(1+2i)x-\bar x$ 除以 $\bar x$，便得到 $S$-单位方程 $u+v=1$。该方程只有有限组 $S$-单位解，而 $x/\bar x$ 决定 $p/q$。这两步分别给出有限性。上面的唯一性由精确复算给出。[Faltings，定理 7](https://doi.org/10.1007/BF01388432) · [Evertse，定理 1 的三项情形](https://www.numdam.org/item/CM_1984__53_2_225_0/)

这给模型所选的 $\lambda=1$ 提供了一个等价的寄存器判据。等权相加给出两门之间模方最小的本原门，也是对细分不另赋端点权重的一种选择。这个选择超出母模型法则 (I)(II)。视界的最小记法和两子丈量的两点结构各有依据，等权细分需要另行选定。允许逐边重定端点权重时，按范数归一的规则也给出相同的前三层，从第四层开始给出另一棵树。端点等范数时，对称性确定等弧中点。一般有理端点仍可采用依赖范数的其他权重，范数归一的这棵树能否覆盖所有有理轴仍待判定。[有理轴与范数归一](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

**保坐标和的细分（有限核对）。** 在线性族中取 $\lambda=1/2$，从坐标和为 $1$ 的根顶点出发，每次取平面中点。第 $L$ 层顶点方向可用坐标和为 $2^L$ 的非负整数三元组枚举。约成本原三元组后，提取模方中指数为奇数的素因子，前五层分别得到 $1,3,7,18,49$ 个素数，均与 $2L$ 不同。第三层的七个素数是 $2,3,5,11,13,17,19$，其中缺少 $7$。按无平方因子范数归一的规则给出与本原边和相同的第三层寄存器，见 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)。

**哪些门决定第三层的寄存器？** 这个计算依赖门的定义域、换框的系数域和生成元。

- **有理方向。** 只用模方为 $1$ 的有理四元数时，第一层的轴 $(1,1,0)$ 无法用有理数倍归一。按方向取纯四元数时，这个半周转动直接给出平方类 $[2]$。
- **有理换框。** 若把旋量范数的系数域扩到 $\mathbb Q(\sqrt2)$，$2$ 变成平方，其他五个素数位仍独立。因为 $(a+b\sqrt2)^2$ 为有理数时 $ab=0$，原来有理的平方类中只有 $[1]$ 与 $[2]$ 合并。寄存器缩为 $32$ 个类。
- **顶点生成元。** 取顶点半周转动是几何模型的约定。较浅的胞心只给出已有的类。若把第三层胞心也加入，枚举各胞三顶点之和的模方、取平方类并在模 $2$ 下消元，得到 $11$ 个独立素数位 $\{2,3,5,7,11,13,17,19,23,29,107\}$，共 $2^{11}$ 个类（有限计算）。因此上文第三层与细面数相合的计算适用于指定的生成元。

**生成元与门群（手工推导）。** 记 $t_v$ 为绕方向 $v$ 的半周转动。上述几何约定把截至第 $L$ 层造出的顶点算符当作生成元，允许它们的任意乘积。一个方向的胞地址深度与它的半周转动首次进入门群的深度可以不同。以根胞中心为例，两根正交轴 $a=(1,-1,0)$、$b=(1,1,-2)$ 的叉积为 $2(1,1,1)$，故 $t_at_b=t_{(1,1,1)}$。分别用 $t_{\mathbf e_1}$、$t_{\mathbf e_3}$ 共轭 $t_{(1,1,0)}$、$t_{(1,1,2)}$ 就得到 $t_a,t_b$。展开为六个因子，全部来自前两层的顶点及根顶点。因而有些胞心门已经在顶点生成的群中。

**根胞的轴与四条体对角线（手工推导）。** 保持根胞三条无向轴的门是行列式为 $1$ 的带符号置换，按 [§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md) 的五类共 $1+3+6+6+8=24$ 个。其中九个半周转动分别绕三根坐标轴与六根 $(1,\pm1,0)$ 型轴，落在根八分体的恰是第零、第一层的六个顶点。体对角线上的非恒等门是两个三阶转动。以根胞中心 $(1,1,1)$ 为轴的半周转动把 $\mathbf e_1$ 送到 $(-1,2,2)/3$，超出了保持三根轴的门群。

对四条无向体对角线，坐标轴半周转动作双对换，棱中点轴半周转动作单对换，坐标轴四分之一周转动作四循环，体对角线的三阶转动作三循环。前两类半周转动的旋量范数分别为 $[1]$、$[2]$，坐标轴四分之一周转动的四元数代表（例如 $1+i$）有模方 $2$，三阶转动因阶为奇数而取 $[1]$。所以奇置换恰对应 $[2]$，偶置换对应 $[1]$。这项判据只用到了根胞的对称群。更深层的寄存器仍由上文的生成元约定决定。

**逐层取满时的寄存器计数（手工推导与文献结果）。** 对整数 $\ell\ge1$，将视界从 $2^\ell-1$ 增至 $2^{\ell+1}-1$，新进寄存器数是 $\pi(x)-\pi(x/2)$，其中 $x=2^{\ell+1}-1$，因为 $x/2$ 的整数部分为 $2^\ell-1$。前三次分别收进 $\{2,3\}$、$\{5,7\}$、$\{11,13\}$。从第四次起，$x\ge31$，拉马努金的下界保证每次至少三个。这里用到 $x\ge17$ 时 $\pi(x)-\pi(x/2)\ge3$（文献结果，未在本书形式化）。第四层细分树缺少 $31,37,47$ 则来自有限枚举。 [拉马努金 1919，§2，页 182](https://ramanujan.sirinudi.org/Volumes/published/ram24.html)

**允许的深度（手工推导）。** 更一般地，细面数与无平方因子约数数目相等要求 $\pi(M_\Omega)=2\lfloor\log_2 M_\Omega\rfloor$。由 $\pi(32)=11$ 和拉马努金在 $x\ge11$ 时给出的 $\pi(x)-\pi(x/2)\ge2$，逐次翻倍得到 $\pi(2^L)\ge2L+1$（$L\ge5$），排除这批深度。前五层逐个数素数，$L=0,1,2,3,4$ 分别允许 $1$、$3$、$7$、$13$ 至 $15$、$19$ 至 $22$。对 $L=1,2,4$，树的素因子数分别为 $1,3,13$，与寄存器数 $2,4,8$ 不同。第三层的两个集合恰好一致。这个算术核对使用每层四个子面的规则。采用 [§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md) 的三个二能级因子时，每层对应一个因子，恰读三层。

**取门约定的比较（有限计算）。** 对采用同一规则的每个胞 $(a,b,c)$，可先在根胞选一组本原非负整方向 $G$，再把每个 $g\in G$ 读成 $g_1a+g_2b+g_3c$ 的半周转动轴。若 $G$ 包含三个顶点，则第四层至少有顶点给出的 $13$ 个独立素数位。第五层起前缀的个数已排除共同视界。前三层逐一核对其余 $1{,}720$ 个坐标均不超过 $12$ 的候选方向。每加入一个候选，就会在这些层各带入一个含前 $2L$ 个素数之外素因子的平方类。因此在此搜索范围内，只有 $G$ 取三个顶点才在某层满足深度、素数前缀和地址数三项条件，通过的是第三层。

生成规则也可以随深度选择。以下结果取 $\lambda=1$，枚举至第六层，按模方的素数指数奇偶求平方类群的秩。

| 取门的约定 | 三项条件同时成立的深度 |
| :--- | :--- |
| 只取截至本层的顶点 | 第三层 |
| 顶点加深度至多 $L-2$ 的胞心 | 第三层 |
| 只取本层首次出现的顶点 | 第三层 |
| 顶点加深度至多 $L-1$ 的胞心 | 第一层、第三层 |
| 顶点加本层首次出现的胞心 | 第二层 |

首次出现按方向计算，中央子胞继承的胞心不重复计入新生方向。前三层共有 $16$ 个不同的较浅胞心方向，它们的读数已经在第三层寄存器中。在第三层枚举互素 $1\le p,q\le16$ 的 $159$ 个 $\lambda=p/q$ 时，前六素数恰为寄存器生成基的情形均取 $\lambda=1$，并且取顶点生成，或加入深度至多 $1$ 或 $2$ 的胞心。取到第三层的全部胞心时，这些参数中没有一个给出同样的前缀。第三层的计数因此是在选定生成元和细分系数之后核对的。

在[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)的余数读出中，使用前 $r$ 枚素数时，$[0,N]$ 上的单射性等价于 $N<P_r\#$。这条冻结结论适用于给定前缀。第四层的连续前缀止于 $29$，谱中还有 $41,43,53$。第四层所缺的 $37$ 在第五层出现，$31$ 与 $47$ 在第六层出现。这三个素数到第六层全都补齐，但第 $4$ 至 $400$ 层各有缺口，逐层见证见下文。第三层是否重置由模型指定。第四张实验卡比较第三层和第四层。

**任一素数的首次出现层（手工推导）。** 记 $d(\ell)$ 为素数 $\ell$ 首次整除某个顶点模方的深度。沿第一角走 $k$ 步，再沿第二角走 $m$ 步，得到顶点 $(k(m+1),m,1)$。对奇素数 $\ell$，模 $\ell$ 的 $a^2$ 与 $-1-b^2$ 各取 $(\ell+1)/2$ 个值，因此有 $a^2+b^2+1=0$ 的解。必要时把 $b$ 换成 $-b$，使 $b\ne -1$。令 $m\equiv b$、$k\equiv a/(b+1)$。利用 $a$ 的符号自由度取 $0\le k\le(\ell-1)/2$、$0\le m\le\ell-1$，就有 $d(\ell)\le 3(\ell-1)/2$。$\ell=2$ 在第一层的 $(1,1,0)$ 出现。

相应的模方是 $Q(k,m)=k^2(m+1)^2+m^2+1$。在上述解上，若 $k\not\equiv0$，则 $\partial_k Q=2k(m+1)^2\not\equiv0$。若 $k\equiv0$，则 $m^2\equiv-1$，故 $\partial_m Q\not\equiv0$。将相应参数加 $\ell$ 会改变 $Q$ 模 $\ell^2$ 的值，所以在原顶点和新顶点中，至少一个的模方恰被 $\ell$ 整除一次。这就证明每个素数也会出现在旋量范数读数中。如果按奇数次整除计首次出现层，此构造给出的通用上界为 $3(\ell-1)/2+\ell$。

深度 $L$ 以内的最大顶点模方是 $X_L=(4^L+2)/3$。第一层的最大模方为 $2$。以后每个新顶点满足 $N(a+b)=2N(a)+2N(b)-N(a-b)$。若 $N(a-b)\ge2$，便得到 $N(a+b)\le4X_L-2$。若 $N(a-b)=1$，两端模方奇偶不同，而 $X_L$ 为偶数，界仍成立。只走中央步时三列的模方始终相同，两列之差的模方保持为 $2$，故逐层取等。因此 $d(\ell)\ge\lceil\log_4(3\ell-2)\rceil$。

平方和给两个更短的上界。$\ell\equiv1\pmod 4$ 时，写 $\ell=x^2+y^2$，取根棱上的 $(x,y,0)$。$\ell\equiv1\pmod 3$ 时，写 $\ell=m^2+mn+n^2$，取第一层内棱上的 $(m+n,m,n)$，其模方为 $2\ell$。这两个表示来自高斯整数与艾森斯坦整数中的分裂。两种环都可以通过将两系数舍入到最近整数作欧几里得除法。对应的本原四次或六次单位根使定义多项式模 $\ell$ 分裂，因而 $\ell$ 在环中可约，非平凡因子的模方为 $\ell$。用单位及共轭可把坐标取到第一象限或 $60^\circ$ 扇区。棱上的逆地址每步使两个互素坐标的最大值至少减一，直至两者都为 $1$。这给出 $\lfloor\sqrt{\ell}\rfloor$ 与 $1+\lfloor\sqrt{\ell}\rfloor$ 两个上界，分别计入从根棱或从第一层内棱出发的深度。这两种构造下的模方中，$\ell$ 的指数都是 $1$。

**有限素数范围内的四层余量（NUM）。** 对每个素数 $\ell<56{,}189{,}339$，都有 $d(\ell)\le\lceil\log_4(3\ell-2)\rceil+4$。整数枚举按坐标和角标签的同步置换归并地址，保留各深度出现的顶点模方。对每个素数，在深度 $\min\{17,\lceil\log_4(3\ell-2)\rceil+4\}$ 之内查找它的倍数，范围内的 $3{,}349{,}056$ 个素数均有见证。这里的整除允许任意正指数。[枚举源码](https://github.com/the-omega-institute/trureturing-experiments/blob/bcd11d0b28a4dda77d7fca43137db6953deb6f3b/experiments/quantum-geometry/octant-prime-depth-certificate/replay.cc) · [核验程序](https://github.com/the-omega-institute/trureturing-experiments/blob/bcd11d0b28a4dda77d7fca43137db6953deb6f3b/experiments/quantum-geometry/octant-prime-depth-certificate/verify.py)

**大小窗口与棱上的类条件（手工推导）。** 对 $L\ge1$，以 $S_L$ 记大小允许的窗口，并沿用前文的素因子集 $\mathcal P_L$。顶点模方至多为 $X_L$，且模 $4$ 余 $1$ 或 $2$。因此 $S_L$ 包含 $2$、不超过 $X_L$ 的 $1\bmod4$ 素数，以及不超过 $X_L/2$ 的 $3\bmod4$ 素数。前三层窗口分别是 $\{2\}$、$\{2,3,5\}$、$\{2,3,5,7,11,13,17\}$。逐个核对第三层的顶点模方，得到 $\mathcal P_3=S_3\setminus\{17\}$。于是第三层具有连续的允许窗口，而窗口中只漏掉最大素数则来自这一次有限枚举。

窗口恰在 $L\le3$ 时为前缀。第 $4$ 至 $7$ 层，在 $(X_L/2,X_L]$ 中依次找到两类素数对 $(47,53)$、$(179,181)$、$(691,701)$、$(2767,2777)$，每对前者模 $4$ 余 $3$、后者余 $1$。对 $L\ge8$，取 $x=X_L/2$ 和 $r=7/5$。由 Bennett、Martin、O’Bryant 与 Rechnitzer 的 [推论 1.6](https://arxiv.org/abs/1802.00085v3)，在 $\log x\ge8$ 时，每个 $(x,rx]$ 内两类素数都存在。下端计数上界小于上端计数下界，因为 $r\log x/(\log x+\log r)>1+5/(2\log x)$。分别在 $(x,rx]$ 取余 $3$ 的素数，在 $(rx,r^2x]$ 取余 $1$ 的素数。前者在窗口外，后者在窗口内，因为 $r^2x<2x=X_L$。

**角步给出的对数首现层（文献定理的应用）。** 记 $d_1(\ell)$ 为素数 $\ell$ 恰好一次整除顶点模方的首次层深。则 $d(\ell)$ 和 $d_1(\ell)$ 同为 $\Theta(\log\ell)$。上面的最大模方同时给出两者的下界。为得上界，将第 $i$ 个角步写成对三列矩阵右乘 $A_i=I+X_i$，其中 $X_i=\sum_{j\ne i}E_{ij}$。正向角步字的第一列就是对应深度的一个顶点。三个 $A_i$ 生成的群在 $\mathrm{SL}_3$ 中 Zariski 稠密。因为 $X_i^2=0$，整数幂沿 $I+tX_i$ 取到无穷多个点，故其闭包的 Lie 代数含 $X_i$。取三个 $X_i$、三个 $[X_i,X_j]$（$i<j$）、$[X_1,[X_2,X_3]]$ 及 $[X_2,[X_1,X_3]]$。逐行展开各矩阵并去掉 $(3,3)$ 元，以这八个向量为行的行列式为 $32$，故它们张成 $\mathfrak{sl}_3$。

对称步 $A_i^{\pm1}$ 的同余像有统一谱隙 $\epsilon>0$。对每个奇素数 $\ell$，模 $\ell^2$ 的像群 $G$ 是整个 $\mathrm{SL}_3(\mathbb Z/\ell^2\mathbb Z)$（[`map_reduction_cornerGroup`](lean:D5/S3/LinearAlgebra/Matrix/CornerSteps/CongruenceLevel.map_reduction_cornerGroup) 取 $n=3$、$q=\ell^2$）。为把对称步的界用于角步，令 $T$ 为在 $I,A_1,A_2,A_3$ 中均匀取一步的算符。$T^*T$ 给六个对称步各至少 $1/16$ 的权重，其余部分仍是平移的非负组合。所以在零均值子空间，$\lVert Tf\rVert_2^2\le(1-3\epsilon/8)\lVert f\rVert_2^2$。从单位元出发，经过 $O(\log |G|)$ 步后，每个点的概率与 $1/|G|$ 相差小于 $1/|G|$，故每个元素都有这么长的正向字。删去单位步，且 $|G|\le\ell^{18}$，得到 $O(\log\ell)$ 的角步长度。[Bourgain 与 Varjú，定理 1](https://doi.org/10.1007/s00222-011-0345-4)

最后，对奇素数 $\ell$ 取 $a^2+b^2+1=0\bmod\ell$ 的解。$a,b$ 中至少一项模 $\ell$ 非零，在该项上加 $\ell$ 会使模方在模 $\ell^2$ 下改变非零倍的 $\ell$。原向量与提升向量中至少有一个 $v=(a',b',1)$ 的模方恰好被 $\ell$ 整除一次。以 $v,e_1,e_2$ 为列的矩阵行列式为一，故可用上述正向字在模 $\ell^2$ 下实现。该字的第一列即给出所需顶点。例外的 $\ell=2$ 沿用前面的显式构造，可并入统一常数。

**从窗口判定实际缺口（手工推导）。** 若素数 $q\equiv3\pmod4$ 大于 $X_L/2$，则唯一可能不超过 $X_L$ 的正倍数是 $q$ 本身，而它的余数排除了顶点模方。因此若另有 $p\in\mathcal P_L$ 且 $p>q$，$q$ 就是实际缺口。第四层取 $q=47$。此时 $X_4=86$，$47$ 的首个合乎模方同余条件的倍数 $94$ 已超过上界，而顶点 $(1,4,6)$ 的模方为素数 $53$。

**第 $4$ 至 $400$ 层的逐层见证（NUM）。** 每层从 $X_L/2$ 往上找第一个模 $4$ 余 $3$ 的素数 $q$。固定第一步走第一角，接着选一或两步走任意角，其余步骤一律走中央，按边和规则计算候选胞的三个整数顶点。在每层都找到一个模方为素数 $p$ 的顶点，满足 $X_L/2<q<p\le X_L$。例如第五层可取 $q=179$，顶点 $(14,8,3)$ 给出 $p=269$。两枚素数均经 FLINT 的素性检验确认。每个见证 $p$ 在对应模方中恰出现一次，因此缺口也适用于只保留奇指数的旋量范数读数。对第 $400$ 层以后的每个深度都有缺口，仍是开放问题。

**计数判据（NUM 见证的另一种检验）。** 记 $A_L$ 为逐胞累加的顶点模方之和，重复顶点按出现次数计，$\pi(t)$ 为不超过 $t$ 的素数数目。设实际出现的素数 $p$ 满足 $p/2\ge F_{2L+1}$ 和 $(p/2)^2\ge X_L$，其中 $F_1=F_2=1$。如果

$$
\pi(p-1)-\pi(p/2)>\frac{A_L}{18p}+\frac{2^L+1}{2},
$$

则 $(p/2,p)$ 内有缺口。沿根棱的两坐标在第 $L$ 层至多为 $F_{L+1},F_L$（从大到小），故边界顶点模方至多为 $F_{2L+1}$。每个内部顶点属于六个同层胞。新内棱中点在棱的每一侧进入三个子胞，旧顶点在每个相邻胞里只进入一个子胞。三个坐标互异的顶点按置换成六点一组，有两个相等时成三点一组。每组三点在任一固定坐标镜面上恰有一枚顶点。一个镜面上的每个对称胞沿镜线分成两个对称子胞，所以该镜线至多有 $2^L+1$ 个顶点。于是大于 $T=p/2$ 的不同模方至多有 $A_L/(36T)+(2^L+1)/2$ 个。一个模方至多含有一个大于 $T$ 的素因子。若区间内的素数更多，其中必有一个未出现。这个判据给出可检验的不等式，逐层见证采用上面的窗口判据。

另一个必要条件来自产生顶点的棱。若 $v=ma+nb$ 且 $m,n$ 互素，令 $D=|a\times b|^2$。当 $\ell$ 整除 $N(v)$ 时，$N(a)N(v)-(a\cdot v)^2=n^2D$ 及对 $b$ 的同式表明 $-D$ 在模 $\ell$ 下为平方，允许取零。这里可在两式中选取 $\ell$ 不整除的系数。棱上模方的二元二次型判别式为 $-4D$。为了考察第 $L$ 层新顶点，计算第 $L-1$ 层各棱的 $D$。第 $1$ 层得到 $1$，第 $2$ 层新增 $3$，第 $3$ 层新增 $5,9,11$，第 $4$ 层新增 $13,17,19,27,41,43$。这一条件与大小窗口共同筛选候选素数，实际出现还由顶点坐标决定。

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="contiguous-six-prime-ceiling-vs-l4-fracture" height="540"}
**$L = 3$ 连续六素数谱封顶（$\mathcal{P}_3 = \{2,3,5,7,11,13\},\; M_6 = 30{,}030$）对比未重整 $L = 4$ 素数断口 $\{31, 37, 47\}$ 实验卡（`contiguous-six-prime-ceiling-vs-l4-fracture`）。** 在 $L = 3$ 档位下，$45$ 枚本原格点的 $10$ 个模方立起六根青色连续无缺口素数晶柱 $\{2, 3, 5, 7, 11, 13\}$（含 $(1,2,3) \mapsto 14 = 2\cdot 7$ 与 $(1,2,4) \mapsto 21 = 3\cdot 7$ 对勒让德受阻素数 $7$ 的合数模方救援）；强行切入未重整 $L = 4$ 越界档位后，紫色外围素数柱 $\{17,19,23,29,41,43,53\}$ 虽升起，中间却当场暴露三根品红色缺失断口警报柱 $\{31, 37, 47\}$（绿色 `LEAN ✓` 锚定 [`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape) 与 [`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）。
:::

---

## 30.11.3 第三层的克莱因喉道重整（$L = 3 \mapsto L' = 0$）与四拍原胞呼吸循环 {#sec-ch30-11-3}

**为什么至少要三个不可约胞才能分清次序（手工推导）。** 取母模型的左迁移为共同换框。换框逐胞作用，无背景算符与共同门对易。每个胞取 $S^3$ 的一个非平凡不可约表示时，单胞的无背景算符都是标量。两个胞按克莱布什—戈丹规则分解，每种总自旋只出现一次，故无背景算符仍可交换。加入第三个胞后，前两个胞的两个相邻自旋 $k,k+1$ 与第三胞的自旋 $j_3>0$ 耦合，都含自旋 $k+j_3$，从而出现重数至少为二的扇区。

三个二能级胞具体分成单重自旋 $3/2$ 与双重自旋 $1/2$，交换代数为 $\mathbb C\oplus M_2(\mathbb C)$。三层重整化在重数空间上给出一个关系胞，其算符代数与一个二能级张量因子的算符代数同为 $M_2(\mathbb C)$。若允许可约胞，两个胞便可能有不对易的无背景算符。例如自旋 $\tfrac12$ 与 $0\oplus1$ 复合，已含两份自旋 $\tfrac12$ 和一份自旋 $\tfrac32$。

在三胞的厄米读数中，除恒等算符外有三个两两比较 $B_{ij}=\boldsymbol\sigma_i\cdot\boldsymbol\sigma_j$ 和一个手性 $\chi=\boldsymbol\sigma_1\cdot(\boldsymbol\sigma_2\times\boldsymbol\sigma_3)$。它们的泡利串支撑不同，故线性独立，连同恒等恰填满五维交换代数的厄米部分。直接相乘得到 $[B_{12},B_{23}]=-2i\chi$。三轴的两两内积在镜映下保持，手性的符号在镜映下翻转。由此第三层首次出现顺序可见的无背景比较。

**关系胞上的四元数门（手工推导）。** 记自旋 $3/2$ 与 $1/2$ 的投影为 $P,Q$，两边各占四维。令 $s_1,s_2,s_3$ 为重数二的关系胞上的泡利矩阵，在 $P$ 扇区取零。于是 $s_1s_2=i s_3$，且 $s_j^2=Q$。对单位四元数 $x=(x_0,\mathbf x)$，取
$$
g(x)=P+x_0 Q-i\,\mathbf x\cdot\mathbf s.
$$
泡利矩阵的乘法给出 $g(x)g(y)=g(xy)$，因此三元迁移为 $g(x)g(y)^{-1}g(z)=g(xy^{-1}z)$。两个扇区的实迹分别贡献 $4$ 与 $4\langle x,y\rangle$，所以 $\operatorname{Re}\operatorname{Tr}(g(x)^*g(y))/8=(1+\langle x,y\rangle)/2$，正好是母模型的读数。在整体迹配对下，门的特征坐标为 $(1,x_0,x_1,x_2,x_3)/\sqrt2$。实线性张成中的一维来自固定扇区，四维来自关系胞上的四元数。

**点、射线与置换读数。** 母模型的点是单位四元数 $x\in S^3$，三胞的无背景门 $g(x)$ 是它的算符表示。单个二能级胞上的纯态是射线，可由 $x$ 的霍普夫像 $h(x)=x i x^{-1}\in S^2$ 表示。这里一个二能级胞指一个张量因子，§39.2 的“四元数原胞”指一份母模型。[母模型的载体与读数](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2) · [霍普夫商与射线](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)

**射线读数的限制（手工推导）。** 若 $S^2$ 上的射线读数 $(1+a\cdot b)/2$ 容许满足法则 (I)(II) 的迁移，按法则 (I) 选定原点所得的群就以左迁移在球面上自由且传递地作用。按法则 (II)，每个左迁移都保持内积。取一组正交归一基，其像仍为正交归一基，任意向量与这些基向量的内积决定其像，所以左迁移延拓成 $\mathbb R^3$ 上的正交变换。三维行列式为 $+1$ 的正交变换都有球面不动点，自由作用便使行列式映射的核只含恒等。左迁移群至多有两个元素，与它在 $S^2$ 上的传递性矛盾。

令 $P_a$ 为布洛赫向量 $a$ 的纯态投影，则两个因子的对换在相应乘积态上的期望为 $\operatorname{Tr}(P_aP_b)=(1+a\cdot b)/2$。把对换嵌入三胞后，自旋 $1/2$ 的两份分别来自被交换两胞的单态与三重态，对换在这两份上的本征值为 $-1,+1$。重数空间上的行列式为 $-1$，将对换排除在 $g(S^3)$ 之外。

令轮换 $C$ 把 $v_1\otimes v_2\otimes v_3$ 送到 $v_2\otimes v_3\otimes v_1$。它固定全对称的自旋 $3/2$ 扇区，又是两个对换之积，在自旋 $1/2$ 的重数空间上行列式为 $+1$，所以 $C=g(\omega)$ 对某个 $\omega\in S^3$ 成立。对乘积态 $P_a\otimes P_b\otimes P_c$ 取这个门的期望，缩并三个张量指标即得 $\operatorname{Tr}(P_aP_bP_c)$。它的虚部为 $\det(a,b,c)/4$，逆向轮换使虚部反号。这是某一个母模型点的门在三条射线上的期望。母模型自身比较的是点 $x,y,z$ 的迁移 $xy^{-1}z$。[三角读数公式](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch)

两层的次序差可以各自出现。取 $(x,y,z)=(i,1,j)$，两种迁移给出 $k$ 与 $-k$，而 $h(i)=h(1)$ 使射线行列式为零。取 $p=(1+i+j+k)/2$，$(x,y,z)=(p,1,p^2)$ 的两个迁移相同，三个霍普夫像 $(j,i,k)$ 的行列式却是 $-1$。胞数的下界来自表示的重数。迁移的三个输入在任何胞数的实现里都只指定三点间的关系。

厄米读数的实基是 $P,Q,s_1,s_2,s_3$。门张成的实基是 $P,Q,-is_1,-is_2,-is_3$。两个五维空间在同一交换代数中相交于 $P,Q$ 的二维实空间，其余三个方向相差因子 $i$。

**相位与迹的权重（手工推导）。** 完整的无背景幺正门群是 $U(1)\times U(2)$。在含 $g(S^3)$ 的闭连通子群中，一般门可写为 $e^{i\alpha}P+e^{i\beta}(x_0Q-i\,\mathbf x\cdot\mathbf s)$。把门的每个整数次幂同 $g(S^3)$ 中的门比较，归一化实迹能低至 $(\cos(n\alpha)-|\cos(n\beta)|)/2$。读数非负要求 $\cos(n\alpha)\ge0$ 对所有整数 $n$ 成立，故 $e^{i\alpha}=1$。剩余子群的行列式像是连通的闭圆周子群，只能是平凡群或整个圆周。两种情形分别给出 $SU(2)$ 与 $U(2)$。后者的特征秩为九，因为它的门张成固定扇区的一维和 $M_2(\mathbb C)$ 的八个实维。极小特征秩条件选出秩五的 $SU(2)$。此处也可用秩至多八的结论，因为上面的 $g$ 同时保持迁移与读数。见 [§39.4 的四元数模型极大性](ch39-s27-self-contained-ternion-particle-and-no-exterior.md#thm-ch39-axiom-omega-quaternion-model-maximality)。

对两个扇区分别归一化，再用权重 $w,1-w$ 混合，门读数为 $w+(1-w)\langle x,y\rangle$。非负要求 $w\ge1/2$，在对径上触零要求等号。由于两个扇区同为四维，这正是整空间的归一化迹。相位也可从次序差中消去。任意三元比较的正反次序之差是一个群交换子，故每块的行列式为一。反过来，关系胞上行列式为一的对角矩阵 $\operatorname{diag}(e^{it},e^{-it})$ 是半角对角门与交换两轴的幺正门的交换子。经酉对角化，$g(S^3)$ 的每个门都如此得到。

::: {.remark #rem-ch30-11-order-and-lyndon-counts title="胞的次序与林登词素数"}
**手工推导。** 给两个单胞基矢记号 $a<b$，则 $L$ 胞张量的基矢是长度 $L$ 的词。忘掉次序后，只留下 $L+1$ 个多重集。同一多重集的置换轨道各有一个对称和，轨道内两词之差张成这个和的正交补。于是对称与次序差两部分的维数分别为 $L+1$ 和 $2^L-L-1$。三胞时四个轨道的大小为 $1,3,3,1$，对称部分是自旋 $3/2$，次序差部分是自旋 $1/2$。上文的四元数门 $g(x)$ 只在次序差部分作用。对 $L\ge1$，等维条件 $2^L=2(L+1)$ 仅在 $L=3$ 成立，因为从 $L=2$ 起，两边之差逐步严格增大。

**文献结果与冻结声明。** 林登词是严格小于自身每个非平凡循环移位的非空词。有限词可写为按字典序不增的林登词之积。原刊以标准序列及其后缀表述，见 Chen–Fox–Lyndon（1958）§1，定理 1.4 与引理 1.6。分解存在性可从最小非空后缀 $u$ 得出。它本身是林登词，递归分解余下前缀后，其末因子 $v$ 若小于 $u$，则 $vu<u$，与 $u$ 的最小性矛盾。这里若 $v$ 恰为 $u$ 的真前缀，写 $u=vs$，用 $u<s$ 得 $vu<vs=u$。分解唯一性由冻结的 [不增林登分解唯一性](lean:D5/S1/Words/Complexity/LyndonBrackets/LyndonFactorizationUnique.nonincreasing_lyndon_factorization_unique) 给出。[Chen–Fox–Lyndon 原刊](https://doi.org/10.2307/1970044)

$q\ge2$ 个字母上的长度 $n$ 林登词个数为 $M(q,n)=n^{-1}\sum_{d\mid n}\mu(d)q^{n/d}$。Witt（1937）第 152 页定理 3 给出自由李代数的同次维数，第 153 页比较有限域上的首一不可约多项式计数，式 (11)–(14) 给出乘积与反演。按长度计数，唯一分解给出形式恒等式 $1/(1-qz)=\prod_{n\ge1}(1-z^n)^{-M(q,n)}$。[Witt 原刊](https://doi.org/10.1515/crll.1937.177.152)

**两种计数的误差。** 每个本原循环轨道有 $n$ 个词，因此 $q^n-nM(q,n)$ 等于循环周期小于 $n$ 的词数。按循环周期至多 $\lfloor n/2\rfloor$ 求和，得到 $0\le q^n-nM(q,n)<2q^{n/2}$。在算术一侧，忘掉素因子的先后顺序给出正整数的自由交换幺半群，见 [§31.7 的冻结分解定理](ch31-s07-prime-register-riemann-zero-duality-and-dual-uniformity.md#thm-ch31-prime-register-riemann-zero-duality-anchors) 第 2 款。素数计数使用 [§22.4 的冻结黎曼猜想](ch22-s04-critical-line-and-rh.md#conj-riemann-hypothesis) 与 [Schoenfeld 的文献估计](ch22-s04-critical-line-and-rh.md#rem-rh-grh-direct-consequences) 第 3 款，给出 $\pi(x)=\operatorname{li}(x)+O(\sqrt{x}\ln x)$。这里的林登词计数来自词的周期。六素数寄存器取自细分顶点的模方，目前两种读数之间没有已建立的对应。
:::

**从母模型恢复共同门的表示（手工推导）。** 在特征空间 $\mathbb R\oplus\mathbb H$ 上，共同换框作左乘 $L_u(y)=uy$，点 $x$ 作右迁移 $R_x(y)=yx^{-1}$，两者都固定常值坐标。结合律给出 $L_uR_x=R_xL_u$。右迁移的内积读数在任何单位原点均相同。在四元数部分，$R_x^*R_y$ 的实迹是 $4t$，其中 $t=\langle x,y\rangle$。若把常值方向扩成 $D$ 维并使用整个空间的归一化实迹，读数变为 $(D+4t)/(D+4)$。非负要求 $D\ge4$，触零要求 $D=4$。

取复振幅时，四元数部分复化为 $M_2(\mathbb C)$。左乘在两列上各作用一次，所以已有两份自旋 $1/2$。记 $y\in S^3$ 在自旋 $1/2$ 扇区里对应的归一化态为 $\lvert y\rangle$，则共同的门把它送到 $\lvert uy\rangle$，无背景门 $g(x)$ 把它送到 $\lvert yx^{-1}\rangle$。再要求无背景厄米读数只占母模型所需的五维。交换代数的实厄米维数等于各自旋重数的平方和。新四维扇区的不可约维数分法为 $4$、$3+1$、$2+2$、$2+1+1$、$1+1+1+1$，与既有两份自旋 $1/2$ 合并后相应维数为 $5,6,16,13,20$。因此新扇区只能是自旋 $3/2$，共同门的作用与三个二能级胞上的 $u^{\otimes3}$ 幺正等价。

| 三胞表示 | 母模型 |
| --- | --- |
| 共同的门 | 左迁移 $L_u$ |
| 无背景的门 | 点的右迁移 $R_x$ |
| 自旋 $1/2$ 扇区 | 四元数载体的复线性张成 |
| 关系胞 | 右迁移作用的重数空间 |
| 自旋 $3/2$ 扇区 | 扩成四维的常值方向 |

这一步用到整体迹、无背景读数维数及复振幅。表示的同构只定到与共同门对易的幺正换基。单个胞的算符怎样嵌入八维空间由复合模型给出。例如一个因子上的泡利矩阵可以把对称的单激发态送出全对称扇区，故它一般与总自旋投影不对易。

**复合何时给出整空间迹（手工推导）。** 双侧不变的读数在相对门上是共轭不变线性泛函。四元数共轭可翻转每条虚轴，所以三个虚坐标都被消去，留下两个实标量的权重。自比为一、非负且触零使两个权重各为 $1/2$。将常值扇区换成三维或五维的不可约表示，点仍在其上作恒等，对易读数仍是五维，点之间仍得到 $(1+t)/2$。此时常值扇区在整个空间的归一化迹中分别占 $3/7$ 或 $5/9$。母模型的法则本身容许这些例子。

现在保留五维交换代数 $\mathbb C\oplus M_2(\mathbb C)$，并要求至少两个因子的复合，每个因子至少二维，共同门逐因子作用。把所有因子分成两组。结果恰有三个不可约成分，其重数为一与二。若两组都不可约，克莱布什—戈丹分解无重复。若两组都可约，至少已有四个成分。余下的情形中，一组是至少二维的不可约表示。另一组若有三个成分，三个都必须是一维，乘积会给同一个表示三份。若有两个成分，贡献数必须是一份和两份。只贡献一份的成分是一维，其余那一份必须在两项分解中再次出现。设不可约那组维数为 $a$，另一非平凡成分维数为 $b$。分解的项数是 $\min(a,b)=2$，又要出现原来的 $a$ 维表示，所以 $b$ 为奇数。因此 $a=2$，而与 $b$ 维表示相乘得到 $b-1,b+1$ 两个维数，必须有 $b=3$。这就给出 $2$ 维乘 $(1+3)$ 维，等价于三个二能级因子的共同转动。

因此在这套复合条件下，单重和双重自旋扇区都占四维。母模型确定的等权两块迹与整个八维空间的归一化迹重合。

**四胞的迹读数（手工推导）。** 现在同时要求比较结构取无背景幺正群的全部次序差，读数取归一化整体实迹。在每个重数空间，次序差的行列式为 $1$。反过来，对角化任一特殊幺正矩阵，再用循环置换与对角幺正矩阵的交换子便可实现任意行列式为 $1$ 的对角谱。四个二能级胞的自旋 $2,1,0$ 扇区的重数为 $1,3,2$，所以次序差的实迹至少为 $5-3\cdot3/2-2=-3/2$。这里 $SU(2)$ 的实迹下界为 $-2$，而 $SU(3)$ 的为 $-3/2$。后一个界可令三个相位为 $a,b,-a-b$，将余弦和写成 $2\cos((a+b)/2)\cos((a-b)/2)+2\cos^2((a+b)/2)-1$，其最小值为 $-3/2$。

令 $P_j$ 为总自旋 $j$ 的投影，门 $P_2+e^{2\pi i/3}P_1-P_0$ 取到这个界，归一化读数是 $-3/32$。把该门与其余胞上的恒等算符作张量积，它仍是次序差，归一化迹也相同。因此任何 $L\ge4$ 都违反非负性。三个胞的两个扇区等维，关系胞上的 $-I$ 则使最低读数恰为零。在上述全体次序差与整体迹的读法下，三层由这些条件共同确定。

**两种定出胞数的条件（手工推导）。** 上面的迹论证把候选限于二能级胞，取全部次序差与归一化整体实迹。它用非交换排除 $L\le2$，用非负性排除 $L\ge4$。在同一类二能级胞中，也可取全部次序差、用母模型的极小特征秩条件。若读数完备、触零且链连通，[§39.1 的秩五同构定理](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#thm-ch39-axiom-omega-complete-rank-five-isomorphism)把比较结构同构到单位四元数。把两边单位元对齐后，保迁移的同构保留群中心。对于 $L\ge4$，自旋 $L/2-1$ 的重数为 $L-1$，全部次序差群因此含一个 $SU(L-1)$ 直因子，中心至少有三个元素。单位四元数群的中心只有两个元素，所以这条论证也排除 $L\ge4$，所用的是极小秩。

放宽迹论证的二能级条件，取两个自旋 $1/2$ 与一个自旋 $1$。总自旋 $0,1,2$ 的重数依次是 $1,2,1$，三个扇区的维数为 $1,6,5$。次序差只作用于中间扇区，其重数空间为 $SU(2)$。从整体实迹得到的最小读数为 $(1-6+5)/12=0$，比较仍非交换。二能级条件承载了迹论证的适用范围。

模型在第三层采用[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)的子午截面反射，把内缩尺度翻转为外扩尺度并重新编号。在子午平面上，这个反射对任意 $k>0$ 都互换 $[k:1]$ 与 $[1:k]$，两者相对于腰环 $[1:1]$ 的保真度同为 $\frac{(k+1)^2}{2(k^2+1)}$。沿用第三层的名义尺度取 $k=2^3=8$，便得到 $\frac{81}{130}$。冻结的 Schwarzschild 喉道反演是一个独立的等距例子。若要在新标架中保持原球面读数，以选中胞的三个有序顶点为矩阵 $B$ 的列，将新坐标 $u$ 送回 $Bu/\|Bu\|$ 并传递取向。沿角胞 $000$ 的格拉姆行列式 $1/100$ 可用这一映射复算，直接换成标准八分球度量则得到 $1$。见[§30.10.1](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#sec-ch30-10-1)。

**ARGUED** 若从标准基射线出发，每帧都选中心地址 333 并继承度量，同一个素数会在哪些帧出现在两条不同顶点射线的内积平方中？在第 $k\ge1$ 个整帧，取 §30.8 的全中心格拉姆矩阵，代入深度 $L=3k$。对角元为 $N_k=(64^k+2)/3$，非对角元为 $N_k-1$。两者互素，故归一化内积平方的最简分母为 $N_k^2$。对 $p\ge5$，整除 $N_k$ 等价于 $2^{6k-1}\equiv-1\bmod p$。所以 $p$ 能出现当且仅当 $\operatorname{ord}_p(2)=2s$ 且 $\gcd(s,6)=1$，出现的帧恰为 $6k\equiv1\bmod s$。例如 11 每五帧出现一次，而 $11^2$ 首次整除 $N_k$ 要到第 46 帧。平方分母中的估值相应加倍。[全中心格拉姆矩阵](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3)。素数幂 $p^e$ 也可采用同一判据。模奇素数幂的唯一二阶元为 $-1$，因此将乘法阶换成 $\operatorname{ord}_{p^e}(2)$ 即可。模 $11$ 与 $121$ 的阶分别为 $10$ 与 $110$，对应的整帧周期为 $5$ 与 $55$。此外，$N_k$ 模 $3$ 为 $1$，在 $2$ 处的估值为 $1$。

**ARGUED** 按大小枚举全部素数，至少在一帧出现者的极限比例为 $35/192$。对 $p\ge5$，把阶分别被 $2,4,6,12$ 整除的指示函数按 $+,-,-,+$ 合并，恰好选出上述半阶。Moree 定理 2 给出的四个无条件素数密度依次为 $17/24,5/12,17/64,5/32$。若相关分圆与根式扩张的 Dedekind ζ 函数满足广义黎曼猜想，Moree 定理 3 给出截至 $X$ 的计数为 $(35/192)\operatorname{Li}(X)+O(\sqrt X\,\log^3 X)$。 [Moree 定理 2、3](https://doi.org/10.7169/facm/1538186603)

**数值复算** 对全 333 路径，筛出 $10^6$ 以内的全部 $78{,}498$ 个素数。对每个 $p\ge5$，先置 $o=p-1$，将 $p-1$ 分解。遍历其素因子 $q$，只要 $q\mid o$ 且 $2^{o/q}\equiv1\bmod p$ 就以 $o/q$ 替换 $o$。所得 $o$ 为 $2$ 的乘法阶。保留 $o$ 为偶数且 $\gcd(o/2,6)=1$ 的 $14{,}273$ 个素数。再计入每帧都出现的 $2$，总数为 $14{,}274$。

::: {.definition #def-ch30-lmax-three-throat-renormalization-cycle title="八分球三层截止与克莱因喉道四拍重整呼吸模型（MODEL）"}
**八分球停机—克莱因喉道重整模型** $\mathfrak{R}_{L_{\max}=3}$（标为 **`MODEL`**）在单枚八分球信息原胞 $\mathcal{E}_{1/8}$ 上规定以下三条耦合演化律：

1. **单帧模型截止 $L_{\max}=3$。** 单枚八分球按边和规则走过 $L\in\{0,1,2,3\}$。孔径对齐是模型的尺度约定，FRACTRAN 初态 $27$ 写入三步预算，$\eta^3\equiv0$ 来自选定的二阶射流。稳定子计数表明平凡稳定子在第二层已出现。第三层的 $64$ 张细面与 $8_L\times8_R$ 个卦门等势，细面与 $2^6$ 个无平方因子约数的等势则正是本节的六素因子计数。

2. **固定标架内的第四层**：模型在第三层执行重置。若改用未重整的 `split4` 再走一步，第四层的素因子谱缺少 $31,37,47$；

3. **克莱因喉道翻转重整与四拍原胞呼吸循环（`Output(L = 3) ≡ Input(L' = 0)`）**：当剖分抵达 $L = 3$ 的内缩子原胞射线 $[8 : 1 : 0 : 0]$（尺度比 $1/8$）时，施行[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)的反定向整克莱因喉道等距变换 $\mathcal{J}(q) := \overline{q}\mathbf{i} = (x, w, -z, y) \in \mathrm{O}(4, \mathbb{Z}) \setminus \mathrm{SO}(4, \mathbb{Z})$（在子午平面 $y=z=0$ 上为反射对合），跨自对偶腰环 $[1 : 1 : 0 : 0]$ 等保真度互换内外八倍尺度并将齐次整坐标重标定为新生八度母原胞 $L' = 0$（[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)）：

   $$
   L = 0 \;\longrightarrow\; L = 1 \;\longrightarrow\; L = 2 \;\longrightarrow\; L = 3 \;\xrightarrow{\;\mathcal{J}:\,[8:1:0:0]\,\leftrightarrow\,[1:8:0:0]\;}\; L' = 0, \qquad \kappa_{\mathrm{throat}} \;=\; \frac{(8 + 1)^2}{2(8^2 + 1^2)} \;=\; \frac{81}{130}.
   $$
:::

下表对照未重整的前五层，并标出模型选定的重置点。

| 剖分深度 $L$ 与名义尺度 $2^{-L}$ | 胞数 $4^L$／顶点数 $V_L$ | 最小稳定子与曲率类数 | 模方集 $\mathcal{N}_L$ 规模与素因子谱 $\mathcal{P}_L$ | 有限谱与模型动作 |
| :---: | :---: | :---: | :--- | :--- |
| **$L = 0$**（$1$） | $1$ 胞／$3$ 顶点 | $S_3$（$1$ 类，$0$ 手性胞） | $\mathcal{N}_0 = \{1\}$，$\mathcal{P}_0 = \emptyset$ | 各向同性母原胞起点 $\mathcal{E}_{1/8}$ |
| **$L = 1$**（$\frac{1}{2}$） | $4$ 胞／$6$ 顶点 | $S_3 \to C_s$（$2$ 类，$0$ 手性胞） | $\mathcal{N}_1 = \{1, 2\}$，$\mathcal{P}_1 = \{2\}$（$P_1\# = 2$） | 偶素数破缺，连续前缀无缺口 |
| **$L = 2$**（$\frac{1}{4}$） | $16$ 胞／$15$ 顶点 | $C_s \to C_1$（$5$ 类，$6$ 手性胞） | $\mathcal{N}_2 = \{1, 2, 5, 6\}$，$\mathcal{P}_2 = \{2, 3, 5\}$（$P_3\# = 30$） | 手性 $T_{1,2}$ 初生，三素数无缺口 |
| **$L = 3$**（$2^{-3}=\frac18$） | $64$ 胞／$45$ 顶点 | $C_1 \to C_1$（$15$ 类，$42$ 手性胞） | $\lvert\mathcal{N}_3\rvert = 10$，$\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$（$M_6 = 30{,}030$） | **选定在此重置** $\xrightarrow{\mathcal{J}} L' = 0$ |
| **$L = 4$**（$\frac{1}{16}$，未重整） | $256$ 胞／$153$ 顶点 | $C_1$（$51$ 类，$210$ 手性胞） | $\lvert\mathcal{N}_4\rvert = 28$（$\max = 86$），$13$ 素数至 $53$ | **缺 $\{31, 37, 47\}$** |

下面在定量算例中逐笔核对模方谱、手性四子胞行列式与克莱因喉道 $\kappa = \frac{81}{130}$ 回流账本：

::: {.example #ex-ch30-lmax-three-prime-corridor-and-chiral-split-audit title="定量核验：L = 1..4 模方素数走廊、手性母胞 T_{1,2} 四分裂行列式与 81/130 克莱因喉道重整对账"}
我们用纯整数与精确有理算术逐条复核本节三大定量支柱（`手工推导` / `NUM`）：

1. **顶点数、$L = 3$ 合数模方救回 $7$ 与 $L = 4$ 天花板阻断 $47$**：由三角网格点数公式 $V_L = \binom{2^L+2}{2}$ 得 $V_0 = 3, V_1 = 6, V_2 = 15, V_3 = 45, V_4 = 153$。在 $L = 3$ 处，$\mathcal{N}_3$ 的 $10$ 个模方中 $14 = 3^2+2^2+1^2 = 2\cdot 7$、$21 = 4^2+2^2+1^2 = 3\cdot 7$ 与 $22 = 2^2+3^2+3^2 = 2\cdot 11$ 绕开单素数三平方障碍凑齐 $M_6 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 = 30{,}030$；而在 $L = 4$ 处，四重中心顶点 $(2,1,1)+(1,2,1)+(1,1,2) \mapsto \dots \mapsto (5,6,5)$ 给出全树模方上确界 $\max\mathcal{N}_4 = 5^2 + 6^2 + 5^2 = 86 < 94 = 2 \cdot 47$：

   $$
   V_3 = \binom{10}{2} = 45,\quad \prod_{p \in \mathcal{P}_3} p = 30{,}030;\qquad V_4 = \binom{18}{2} = 153,\quad \mathcal{N}_4 \cap \{37,62,74\} = \emptyset,\quad \max\mathcal{N}_4 = 86 < 94 = 2 \cdot 47.
   $$

2. **首枚手性胞 $T_{1,2}$ 及其 $L = 3$ 四枚手性子胞的精确格拉姆行列式**：取 $a = (1,1,0)$（$\lVert a\rVert^2 = 2$）、$b = (2,1,1)$（$\lVert b\rVert^2 = 6$）、$c = (2,1,0)$（$\lVert c\rVert^2 = 5$），三阶整矩阵行列式 $\det[a,b,c] = +1$，故 $\operatorname{detGram3}(T_{1,2}) = \frac{1^2}{2\cdot 6\cdot 5} = \frac{1}{60}$；三条边和 $m_{ab} = (3,2,1)$（模方 $14$）、$m_{bc} = (4,2,1)$（模方 $21$）、$m_{ca} = (3,2,0)$（模方 $13$）张成中心胞（$\lvert\det\rvert = 2$）与三枚顶角胞（$\lvert\det\rvert = 1$），给出互不相等的四枚有理曲率值：

   $$
   \operatorname{detGram3}(T_{1,2}) = \frac{1}{60} \;\xrightarrow{\;\operatorname{split}_4\;}\; \left\{\frac{4}{14\cdot 21\cdot 13} = \frac{2}{1911},\; \frac{1}{2\cdot 14\cdot 13} = \frac{1}{364},\; \frac{1}{6\cdot 14\cdot 21} = \frac{1}{1764},\; \frac{1}{5\cdot 21\cdot 13} = \frac{1}{1365}\right\}.
   $$

3. **$k = 8$ 克莱因喉道回流保真度与按需欧几里得素数逃逸**：在 $k = 2^3 = 8$ 处，$\mathcal{J}(8,1,0,0) = (1,8,0,0)$ 将内缩 $\frac{1}{8}$ 射线翻回外扩 $8$ 倍射线，二者对 `1/2` 腰环 $[1:1:0:0]$ 共享保真度 $\kappa = \frac{(8+1)^2}{2(64+1)} = \frac{81}{130}$ 与展度 $\operatorname{spread} = \frac{(8-1)^2}{2(64+1)} = \frac{49}{130}$；若在新八度 $L' = 0$ 上按需扩充素数阶乘账本，[`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape) 对 $M_6 = 30{,}030$ 一步构造出新素数因子：

   $$
   \kappa\bigl([8:1:0:0],[1:1:0:0]\bigr) + \operatorname{spread}\bigl([8:1:0:0],[1:1:0:0]\bigr) \;=\; \frac{81}{130} + \frac{49}{130} \;=\; 1, \qquad M_6 + 1 \;=\; 30{,}031 \;=\; 59 \times 509.
   $$
:::

下面在第五张预设实验卡中体验 `L = 0 → 1 → 2 → 3` 经克莱因喉道 $\mathcal{J}$ 翻回 `L' = 0` 的四拍原胞呼吸循环：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="klein-throat-renormalization-breathing-cycle" height="540"}
**克莱因喉道翻转重整（`L = 3 ↦ L' = 0`）与四拍原胞呼吸循环实验卡（`klein-throat-renormalization-breathing-cycle`）。** 舞台中央紫色不可定向克莱因喉道将左侧抵达 $L_{\max} = 3$ 停机底限的 $\frac{1}{8}$ 内缩子原胞 `[8:1:0:0]` 沿自对偶腰环 `[1:1:0:0]`（$\kappa = \frac{81}{130},\; \operatorname{spread} = \frac{49}{130}$）无缝反演翻回右侧青色新生宏观八分原胞 `L' = 0`（`[1:8:0:0]`），避开品红色未重整 $L = 4$ 断口支路，闭合成零缺口四拍呼吸环（绿色 `LEAN ✓` 锚定 [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 与 [`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle)）。
:::

---

## 30.11.4 四层认识论审计与向 §30.12 基础量子时空原胞 $\mathcal{Q}_\Omega$ 的交棒 {#sec-ch30-11-4}

我们将本节全部形式化内核声明、数论与拓扑经典文献、精确有理算术推导及开放物理边界封入四层认识论审计框：

::: {.remark #rem-ch30-lmax-three-legendre-stern-brocot-audit title="三平方和定理、斯特恩—布罗科特树、FRACTRAN 与克莱因喉道的文献脉络及四层认识论审计（文献结果 / OPEN）"}
本节全部论断按以下四层认识论契约严格分界：

1. **Lean 4 机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch30-lmax-three-omega-axiom-free-anchors] 收录的 $8$ 条纯 `OmegaMath` 定理满足锁文件映射 `declarations[<gid>].axioms = []`（佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章）；[@thm-ch30-lmax-three-prime-throat-hexagram-anchors] 收录的 $10$ 条通用冻结定理（公理闭包以 `{propext, Classical.choice, Quot.sound}` 为许可上界，其中 `detGram3_nonneg`、`kappa_add_spread_eq_one`、`kappa_scale` 与 `euclid_prime_escape` 仅依赖更小子集）统一佩戴绿色 **`LEAN ✓`** 徽章；

2. **三平方和数论、互素中位树、有理自动机与不可定向拓扑文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：正整数表为三整数平方和当且仅当 $n \neq 4^a(8b + 7)$ 的充要判据由 A.-M. Legendre（*Essai sur la théorie des nombres*, 1797/1798）与 C. F. Gauss（*Disquisitiones Arithmeticae*, 1801）确立；既约正有理数中位生成树见 M. A. Stern（*J. Reine Angew. Math.* **55**, 193–220, 1858）与 A. Brocot（*Revue Chronométrique* **3**, 186–194, 1861）；FRACTRAN 有理分数通用自动机见 J. H. Conway（*Open Problems in Communication and Computation*, Springer, 3–27, 1987）；双莫比乌斯带缝合不可定向闭曲面见 F. Klein（*Math. Ann.* **21**, 141–218, 1882）；

3. **精确有理与组合算术推导（`手工推导` / `NUM`）**：$\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 陪集互素性（$\gcd(x,y,z) \equiv 1$ 与 $N(v) \equiv 1, 2 \pmod 4$）、稳定子破缺链 $S_3 \to C_s \to C_1 \to C_1$ 曲率类计数（`1 → 2 → 5 → 15`）、$T_{1,2}$ 四子胞行列式 $\{\frac{2}{1911}, \frac{1}{364}, \frac{1}{1764}, \frac{1}{1365}\}$、$\mathcal{N}_1 \dots \mathcal{N}_4$ 素数谱与 $\{31, 37, 47\}$ 断口成因及 $\kappa = \frac{81}{130}$ 喉道对账均由初等精确算术独立核验；

4. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：选定的三层截止 $L_{\max}=3$ 与克莱因喉道 `Output(L = 3) ≡ Input(L' = 0)` 四拍呼吸模型（[@def-ch30-lmax-three-throat-renormalization-cycle]）属 **`MODEL`**；连续统四维自旋-$2$ 爱因斯坦引力场方程涌现动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）及分形视界纠缠标度律（[@prob-ch39-p2e-fractal-horizon]）均严格保持 **`OPEN`**。
:::

第三十章从[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)的内割弦枢轴与[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md)的离散演算，走到[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)的八分球剖分和本节的深度读数。

本节计算单枚八分球的有限素因子谱，[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)转向全体素数及黎曼零点。下式的临界线结论采用冻结的黎曼假设声明，Cayley 读数的等价关系来自平方模之差。函数方程本身给出反射配对。[@thm-ch31-arc-rh-critical-adelic-explicit-anchors]、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\begin{aligned}
\text{第三十章（有限素因子谱）}\quad &\mathcal{P}_3 = \{2,3,5,7,11,13\},\qquad \{31,37,47\}\cap\mathcal{P}_4=\emptyset, \\
\text{第三十一章（Cayley 读数）}\quad &|\rho-1|^2-|\rho|^2=1-2\operatorname{Re}(\rho),\qquad \left|\frac{\rho-1}{\rho}\right|=1\ \Longleftrightarrow\ \operatorname{Re}(\rho)=\frac12.
\end{aligned}
$$

在正式迈入[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)（从[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)素数极小圆弧路径积分直至[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)赤道自对偶拉锯谱守恒律）之前，让我们先携着这枚在 $L_{\max} = 3$ 淬炼成形、经克莱因喉道生生不息呼吸的八分球信息原胞步入本章收官节[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-quantum-spacetime-prototile-and-attention-operator)，将 `64 = 56 + 8` 有理密度算符、`Chair44` 角插槽、克莱因奇偶统计门与同源 $\theta^*$ 抗引力合铸为基础量子时空原胞 $\mathcal{Q}_\Omega$！在此之前，请先在下方完整三栏交互实验室中探索模型截止与各项读数、$\{31, 37, 47\}$ 素数断口与克莱因喉道重整呼吸：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" height="620"}
**八分球的三层截止 $L_{\max} = 3$、$L = 4$ 素数谱断口与克莱因喉道重整完整交互实验室（`octant-lmax-three-prime-gap-throat-sandbox`）。** 完整三栏暗色实验室（`OMEGA//LMAX-3`）集成双视角认识论透镜切换、五张递进预设实验卡、中央三维五景舞台、底部孔径与自动机指数轨迹、$4^L$ 子胞与对称类计数、$64$ 门与约数映射、模方素数走廊及四拍喉道保真度连续对照小图条（`.strip`）、播放时间轴、右栏实时参数控制面板（`#ctlPanel`）以及形式化依据面板（`#basis`）与理论接口抽屉，支持自由切换深度 $L \in \{0, 1, 2, 3\}$ 与未重整 $L = 4$ 越界对比档位、点选子胞检视 `detGram3` 与稳定子群、追踪 $M_6 = 30{,}030$ 六素数前缀及启动克莱因喉道 `L = 3 ↦ L' = 0` 重整翻转（青色标示 FRACTRAN 素数寄存器 $2$ 与 $3$、连续无缺口六素数晶柱 $\{2,3,5,7,11,13\}$、$S_3$ 中心核、左旋量行 $8_L$ 与 `L' = 0` 重整新生原胞，品红色标示 $\{31, 37, 47\}$ 素数断口警报柱、对映异构手性伴胞与右旋量列 $8_R$，紫色渲染 $\mathcal{E}_{1/8}$ 八分球壳、$C_s$ 镜面角胞、手性母胞 $T_{1,2}$ 四分裂谱系、$8$ 层径向子核柱、克莱因喉道腰环及 $L = 4$ 外围素数柱 $\{17,19,23,29,41,43,53\}$，墨色绘制正交切割与 $\frac{1}{8}$ 停机标尺、$\eta^3 \equiv 0$ 半透明线框截断槽与未激活基座，琥珀色严格专用于当前激活实验卡、激活透镜半段、激活状态下的反事实 $L = 4$ 越界开关、时间轴滑块与舞台可拖手柄，红色严格专用于 `#basis` 依据面板内的三枚 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定八条零公理定理与十条通用冻结定理）。
:::
