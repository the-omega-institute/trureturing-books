# 30.11 八分球 $L_{\max} = 3$ 五重停机判据、$L = 4$ 素数谱断口与克莱因喉道重整 {#sec-ch30-lmax-three-halting-prime-gap-and-klein-throat-renormalization}

> *“在 $L_{\max} = 3$（$\varepsilon_{\mathrm{self}} = \frac{1}{8}$）处停机，绝非为了迁就视觉展示而随意设定的 UI 上限，而是因为在八分球原胞 $\mathcal{E}_{1/8}$ 上，$L = 3$ 恰好是孔径对齐、三阶幂零微积分、对称破缺封底、$64$ 态逻辑门双射与‘连续无缺口素数谱’五条独立数学定律同时锁死的唯一本原临界点；一旦不经重整强行跨入 $L = 4$，纯几何中点分裂就会当场撕开第一道素数寄存器断口（跳过 $31, 37, 47$），违背完备信息无缺口原则。”*

在[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)第五张实验卡中，八分球的有理剖分演示在 $L=3$ 截止。每次边和剖分将一个三角胞分为四个，门深度 $L$ 是从根胞出发所作的剖分次数。这里比较五项读数为何在所选模型的第三层汇合，并计算同一标架下再剖分一次时出现的素数断口。[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)的本源注意力模型提供背景。

在展开推导之前，我们严明本节的**四层认识论契约**：第一，支撑二阶有理射流三阶幂零律、自对偶腰环二阶射流、正交三射线四分之一体积余量、优先级 FRACTRAN 可执行步进与单步确定性及停机延步稳定、赫维茨十二晶核加倍模方恒四与无选择公理单纯二上链正合判据的 $8$ 条纯 `OmegaMath` 定理，在本版锁文件解析出的提交上传递公理闭包严格为空集（`axioms = []`），汇入 [@thm-ch30-lmax-three-omega-axiom-free-anchors] 并佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章；第二，支撑三射线格拉姆非负、射影圆保真互补与非零整缩放不变、双侧单位四元数换号核、欧几里得素数逃逸、有号素因子账本与正有理乘法群双射、素数阶乘余数单射反混叠充要门槛、各向同性史瓦西喉道反演等距、圆周双覆叠 $360^\circ$ 翻叶提升及泛螺线管喉道转移一上链恒等式的 $10$ 条通用冻结定理汇入 [@thm-ch30-lmax-three-prime-throat-hexagram-anchors]，佩戴绿色 **`LEAN ✓`** 徽章；第三，$\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 陪集本原性证明（未约分 `split4` 在任意深度恒保 $\gcd(x,y,z) \equiv 1$ 与 $x^2+y^2+z^2 \equiv 1, 2 \pmod 4$）、稳定子破缺链 $S_3 \to C_s \to C_1 \to C_1$ 轨道计数（`1 → 2 → 5 → 15`）与首枚手性胞 $T_{1,2}$ 四子胞行列式、$L = 3$ 连续六素数谱 $\mathcal{P}_3 = \{2,3,5,7,11,13\}$（$M_6 = 30{,}030$）对比 $L = 4$ 三素数断口 $\{31, 37, 47\}$ 以及 $\kappa = \frac{81}{130}$ 喉道回流核算归入 **`手工推导` / `NUM`**（[@ex-ch30-lmax-three-prime-corridor-and-chiral-split-audit]）；第四，五重 $L_{\max} = 3$ 停机锁与克莱因喉道 `Output(L = 3) ≡ Input(L' = 0)` 四拍原胞呼吸模型（[@def-ch30-lmax-three-throat-renormalization-cycle]）属 **`MODEL`**，勒让德—高斯三平方和定理、斯特恩—布罗科特中位树、康威 FRACTRAN 与克莱因不可定向缝合单列于 [@rem-ch30-lmax-three-legendre-stern-brocot-audit]（`文献结果`），连续统四维引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、视界幺正性（[@prob-appendix-d-time-horizon]）与分形视界纠缠标度（[@prob-ch39-p2e-fractal-horizon]）严格保持 **`OPEN`**。

---

## 30.11.1 自指孔径对齐（$2^{-3} = \frac{1}{8}$）、三阶射流幂零 $\eta^3 \equiv 0$ 与 $S_3 \to C_s \to C_1 \to C_1$ 手性破缺封底 {#sec-ch30-11-1}

我们先将支撑三阶射流幂零截断、正交角胞曲率余量、三步确定性停机稳定、赫维茨晶核模方与单纯上链精确拼接的八条严格零公理定理（在本版锁文件解析出的提交上满足 `axioms = []`）正式定格，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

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

**第一重停机定律：自指孔径对齐（$2^{-3} = \frac{1}{8}$）与三拍 FRACTRAN 幂等锁（`MODEL` + `LEAN ✓ · 无公理`）。** 回顾[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)，三刀正交记忆切割将单位球面八等分，使单枚极小圆弧信息原胞 $\mathcal{E}_{1/8}$ 本身占据全球立体角份额 $\varepsilon_{\mathrm{self}} := \operatorname{Vol}(\mathcal{E}_{1/8})/\operatorname{Vol}(S^2) = (\frac{1}{2})^3 = \frac{1}{8}$。当沿着二进尺度阶梯 $r_L = 2^{-L}$ 对母原胞做自相似再切分时，$L = 1$（$r_1 = \frac{1}{2}$）与 $L = 2$（$r_2 = \frac{1}{4}$）尚未触及母原胞自身的定义孔径，而 **$L = 3$ 恰好是子胞线性孔径 $r_L = 2^{-L}$ 精确撞上母原胞自指分辨率底限 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$ 的唯一整数深度**；将三阶预算写成初态 $n_0 = 3^3 = 27$ 送入单指令有理自动机 `PROG = [2/3]`，每剥离一枚素因子 $3$ 即折算为一步二进减半，确定性地走完三拍并在 $8 = 2^3$ 处永久停机（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：

$$
r_L \;=\; 2^{-L} \;=\; \varepsilon_{\mathrm{self}} \;=\; \left(\frac{1}{2}\right)^3 \;=\; \frac{1}{8} \;\Longleftrightarrow\; L \;=\; L_{\max} \;=\; 3, \qquad 27 \;\xrightarrow{\times \frac{2}{3}}\; 18 \;\xrightarrow{\times \frac{2}{3}}\; 12 \;\xrightarrow{\times \frac{2}{3}}\; 8 \;\xrightarrow{\;3 \nmid 8\;}\; 8.
$$

下面在第一张预设实验卡中检验孔径对齐 $2^{-3} = \frac{1}{8}$ 与 `27 → 18 → 12 → 8` 三拍幂等停机锁：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="aperture-eighth-and-fractran-halting-lock" height="540"}
**自指孔径对齐（$2^{-3} = \frac{1}{8} = \operatorname{Vol}(\mathcal{E}_{1/8})/\operatorname{Vol}(S^2)$）与 FRACTRAN `[2/3]` 三拍停机锁实验卡（`aperture-eighth-and-fractran-halting-lock`）。** 舞台左侧三刀正交切割依次将单位球体积按 $1 \to \frac{1}{2} \to \frac{1}{4} \to \frac{1}{8}$ 折半收缩至紫色球面八分原胞 $\mathcal{E}_{1/8}$，墨色二进标尺 $2^{-L}$ 同步减半至刻度 $\frac{1}{8}$ 停机缺口；右侧两根青色素数寄存器柱 $3$ 与 $2$ 同步演示 `PROG = [2/3]` 由 $27 = 3^3 \to 18 \to 12 \to 8 = 2^3$ 三拍停机，继续步进恒留在不动点 $8$（蓝色 `LEAN ✓ · 无公理` 锚定 [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）。
:::

**第二重停机定律：二阶有理射流幂零截断 $\eta^3 \equiv 0$ 与 $S_3 \to C_s \to C_1 \to C_1$ 手性破缺封底（`MODEL` + `手工推导`）。** 在微分代数侧，[@thm-ch30-lmax-three-omega-axiom-free-anchors] 第 1 款表明二阶有理射流环 $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$ 恰好由零阶值、一阶切向斜率与二阶法向曲率三槽基 $\{1, \eta, \eta^2\}$（对应 `{0, 1/2, 1}` 处的 $\langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$）完备承载圆弧曲率，第四槽高阶余项被幂零律 $\eta^3 \equiv 0$（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）当场归零。与之惊人同构的是，在 $\mathcal{E}_{1/8}$ 上对三轴整顶点三元组 $T = (a, b, c)$ 施行未约分边和四分剖分 $\operatorname{split}_4(T) = \{(a, a+b, a+c),\, (a+b, b, b+c),\, (a+c, b+c, c),\, (a+b, b+c, c+a)\}$ 时，三极置换群 $S_3$（阶数 $6$）下的子胞稳定子群沿深度恰好走完四级破缺链并在 **$L = 3$ 触及平凡群地板 $C_1$**：

1. **$L = 0$（各向同性母胞，$S_3$）**：仅 $1$ 枚正交原胞 $T_0 = (\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$，稳定子为全群 $S_3$，$\operatorname{detGram3}(T_0) = 1$，共 $1$ 种曲率类、$0$ 枚手性胞；
2. **$L = 1$（镜面反射破缺，$S_3 \to C_s$）**：裂变为 $4$ 枚子胞、$2$ 种无手性有理曲率类——$1$ 枚倒置中心等边胞 $((1,1,0),(0,1,1),(1,0,1))$（$\operatorname{detGram3} = \frac{1}{2}$，保 $S_3$）与 $3$ 枚顶角直角胞（$\operatorname{detGram3} = \frac{1}{4}$，[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)，保单镜面稳定子 $C_s \cong \mathbb{Z}_2$），手性胞仍为 $0$；
3. **$L = 2$（手性破缺初生，$C_s \to C_1$）**：裂变为 $16$ 枚子胞、$5$ 种有理曲率类——$1$ 枚中心 $S_3$ 胞（$\operatorname{detGram3} = \frac{2}{27}$）、三族共 $3 \times 3 = 9$ 枚镜面对称 $C_s$ 胞（$\operatorname{detGram3} \in \{\frac{1}{18}, \frac{1}{25}, \frac{2}{75}\}$），以及**首枚严格手性球面三角形** $T_{1,2} = ((1,1,0), (2,1,1), (2,1,0))$（三顶点模方依次为 $2, 6, 5$，$\lvert\det\rvert = 1$，故 $\operatorname{detGram3}(T_{1,2}) = \frac{1}{2\cdot 6\cdot 5} = \frac{1}{60}$，稳定子降至平凡群 $C_1$，在 $S_3$ 作用下张成左旋 $3$ 枚 $\oplus$ 右旋 $3$ 枚共 $6$ 枚对映异构轨道）；
4. **$L = 3$（手性破缺封底，$C_1 \to C_1$）**：裂变为 $64$ 枚子胞、$15$ 种有理曲率类（$1$ 枚中心 $S_3$ 胞 $+ 7 \times 3 = 21$ 枚镜面 $C_s$ 胞 $+ 7 \times 6 = 42$ 枚手性 $C_1$ 胞），其中手性母胞 $T_{1,2}$ 经边和 $(3,2,1), (4,2,1), (3,2,0)$（模方 $14, 21, 13$）一分为四，四枚子胞 `4/4` 全数保持互异严格手性（$C_1 \to C_1$），精确有理格拉姆行列式依次为：

$$
\begin{aligned}
\operatorname{detGram3}\!\bigl(\operatorname{split}_4(T_{1,2})\bigr) &\;=\; \left\{\frac{4}{14\cdot 21\cdot 13} = \frac{2}{1911},\; \frac{1}{2\cdot 14\cdot 13} = \frac{1}{364},\; \frac{1}{6\cdot 14\cdot 21} = \frac{1}{1764},\; \frac{1}{5\cdot 21\cdot 13} = \frac{1}{1365}\right\}, \\
S_3\;(1\text{ 类},\, L=0) &\;\xrightarrow{L=1}\; C_s\;(2\text{ 类}) \;\xrightarrow{L=2}\; C_1\;(5\text{ 类},\, 6\text{ 手性胞}) \;\xrightarrow{L=3}\; C_1\;(15\text{ 类},\, 42\text{ 手性胞}).
\end{aligned}
$$

最小稳定子在 $L=2$ 已是 $C_1$。第三层的检验是所列 $T_{1,2}$ 的四个子胞均保持平凡稳定子。其余分枝仍可具有非平凡对称性，边和剖分也在任意有限深度有定义：

| 剖分深度 $L$ | 总胞数 $4^L$ | 稳定子轨道分解（$S_3 \oplus C_s \oplus C_1$） | 精确有理 `detGram3` 曲率类集合 | 手性子胞占比 |
| :---: | :---: | :---: | :--- | :---: |
| $L = 0$ | $1$ | $1 \times S_3$（$1$ 类） | $\{1\}$ | $0 / 1$ |
| $L = 1$ | $4$ | $1 \times S_3 \oplus 1 \times 3_{C_s}$（$2$ 类） | $\{\frac{1}{2},\; \frac{1}{4}\}$ | $0 / 4$ |
| $L = 2$ | $16$ | $1 \times S_3 \oplus 3 \times 3_{C_s} \oplus 1 \times 6_{C_1}$（$5$ 类） | $\{\frac{2}{27},\; \frac{1}{18},\; \frac{1}{25},\; \frac{2}{75},\; \frac{1}{60}\}$ | $6 / 16$ |
| $L = 3$ | $64$ | $1 \times S_3 \oplus 7 \times 3_{C_s} \oplus 7 \times 6_{C_1}$（$15$ 类） | 含 $T_{1,2}$ 四手性子胞 $\{\frac{2}{1911},\; \frac{1}{364},\; \frac{1}{1764},\; \frac{1}{1365}\}$ 共 $15$ 值 | $42 / 64$ |

下面在第二张预设实验卡中观察 $\eta^3 \equiv 0$ 射流截断与 $S_3 \to C_s \to C_1 \to C_1$ 手性破缺封底：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="jet-cubic-nilpotency-and-chiral-c1-floor" height="540"}
**二阶射流三阶幂零律 $\eta^3 \equiv 0$ 与 $S_3 \to C_s \to C_1 \to C_1$ 手性子胞破缺封底实验卡（`jet-cubic-nilpotency-and-chiral-c1-floor`）。** 舞台左侧渲染紫色八分球弧壳 $\mathcal{E}_{1/8}$ 四级剖分与手性子胞放大视窗（青色标示 $S_3$ 等边中心核、淡紫色标示 $C_s$ 镜面角胞、紫色标示首枚手性母胞 $T_{1,2}$ 及其在 $L = 3$ 裂变出的四枚互异 $C_1$ 手性子胞谱系 $\frac{2}{1911}, \frac{1}{364}, \frac{1}{1764}, \frac{1}{1365}$、品红色标示镜面对映异构伴胞、墨色绘制坐标轴与剖分棱线），右侧并列射流阶梯 $1, \eta, \eta^2$ 与墨色半透明线框第四槽 $\eta^3 \equiv 0$（蓝色 `LEAN ✓ · 无公理` 锚定 [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）。
:::

---

## 30.11.2 双侧 $64$ 卦门双射（$4^3 = 8_L \times 8_R = 64$）与连续六素数谱封顶对比 $L = 4$ 素数断口 $\{31, 37, 47\}$ {#sec-ch30-11-2}

为了严格刻画 $L = 3$ 的 $64$ 门寄存器双射、连续六素数谱无缺口封顶与克莱因喉道几何反演，我们将本版锁文件解析出的提交上冻结的十条通用定理汇入第二座定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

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

**第三重停机定律：$4^3 = 8_L \times 8_R = 2^6 = 64$ 双侧卦门与无平方因子寄存器双射（`MODEL` + `LEAN ✓`）。** 在深度 $L = 3$ 处，[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)的三重自相似基数同时抵达三座代数封顶：纵向 $2^3 = 8$ 枚子午纺锤一一对应赫维茨体对角八旋量卦核 $\mathcal{O}_8 = \{(\pm 1, \pm 1, \pm 1, \pm 1)/2\}/\!\{\pm 1\}$（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）；横向球面 $4^3 = 64$ 枚极小圆弧子胞精确双射于[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)在双侧换号核 $\{(p, q), (-p, -q)\}$（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)）下的 $8_L \times 8_R = 64$ 枚 $\mathrm{SO}(4, \mathbb{Q})$ 重卦旋转门，同时双射于六素数阶乘 $M_6 = P_6\# = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 = 30{,}030$ 的 $2^6 = 64$ 个无平方因子正因子字（[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)、[`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）；而外接立方体 $8^3 = 512$ 颗内切太极子球则刚好拼成“全球 $8$ 卦限 $\times$ 每卦限 $64$ 门 $= 512$”的完备三维全息地址块：

$$
2^3 \;=\; 8\;\text{（纺锤／八卦核 }\mathcal{O}_8\text{）}, \qquad 4^3 \;=\; 8_L \times 8_R \;=\; 2^6 \;=\; 64\;\text{（双侧卦门／}\operatorname{SqFree}(M_6)\text{）}, \qquad 8^3 \;=\; 8 \times 64 \;=\; 512\;\text{（全球太极核）}.
$$

下面在第三张预设实验卡中查验 $4^3 = 8_L \times 8_R = 2^6 = 64$ 双侧卦门与六素数无平方因子寄存器的逐胞双射：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="bilateral-sixty-four-gate-register-bijection" height="540"}
**$L = 3$ 球面 $4^3 = 64$ 子胞、$8_L \times 8_R = 64$ 双侧 $\mathrm{SO}(4,\mathbb{Q})$ 卦门与 $M_6 = 30{,}030$ 无平方因子寄存器双射实验卡（`bilateral-sixty-four-gate-register-bijection`）。** 舞台左侧球面 $64$ 枚四进制地址胞（选中胞上方叠起紫色 $8$ 层径向子核柱，$8 \times 64 = 512$，左下并列六位素因子柱标出 $M_6 = P_6\#$ 的无平方因子约数）与右侧 $8 \times 8$ 双侧重卦方阵（青色左旋量行 $8_L$ 交品红色右旋量列 $8_R$）一一联动高亮，点选球面胞或切换旋量 $\alpha \in 8_L, \beta \in 8_R$ 即可同步核验 $8_L \times 8_R = 64$ 门、$30{,}030$ 的 $64$ 个约数与 $8 \times 64 = 512$ 径向子核的精确双射（绿色 `LEAN ✓` 锚定 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals) 与 [`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）。
:::

**第四重停机定律：连续六素数谱封顶 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$ 对比未重整 $L = 4$ 的 $\{31, 37, 47\}$ 素数断口（`手工推导` / `NUM`）。** 最具决定性的算术判据藏在未约分四叉树顶点集合 $\mathcal{V}_L$（顶点数 $V_L = \binom{2^L + 2}{2} = \frac{(2^L+1)(2^L+2)}{2}$）的欧氏模方谱 $\mathcal{N}_L := \{x^2 + y^2 + z^2 : (x, y, z) \in \mathcal{V}_L\}$ 及其素因子集合 $\mathcal{P}_L := \{p \in \mathbb{P} : \exists n \in \mathcal{N}_L,\; p \mid n\}$ 之中。我们先严格证明一条令人拍案叫绝的初等数论恒等律——**未约分边和分裂在一切深度 $L \ge 0$ 上无需任何最大公约数约分，自动令全部 $V_L$ 枚整顶点本原互素**：

1. **行列式二幂律与 $\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 陪集互素定理**：母胞 $T_0 = (\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3)$ 满足 $\det(T_0) = +1$；对任意胞 $T = (a, b, c)$，三枚顶角子胞满足 $\det(a, a+b, a+c) = \det(T)$，中心子胞满足 $\det(a+b, b+c, c+a) = 2\det(T)$，故第 $L$ 层凡经历 $k \le L$ 次中心分裂的子胞恒有 $\det(T) = +2^k$，从而每个顶点 $v = (x,y,z)$ 的坐标公因子必整除 $2^k$。另一方面在模 $2$ 空间 $\mathbb{F}_2^3$ 中，$\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$ 恰好代表商空间 $\mathbb{F}_2^3 / \langle(1,1,1)\rangle \cong \mathbb{F}_2^2$ 的全部三个非零陪集 $\{[1,0,0],\, [0,1,0],\, [0,0,1]\}$；因 $\mathbb{F}_2^2$ 中任意两个互异非零元之和必等于第三个非零元，边和运算永远不会落入零陪集 $\{(0,0,0),\, (1,1,1)\} \pmod 2$！因此**每一枚顶点 $v = (x,y,z) \in \mathcal{V}_L$ 恒含恰好 $1$ 个或 $2$ 个奇坐标**，即 $2 \nmid \gcd(x,y,z)$；结合 $\gcd(x,y,z) \mid 2^k$，立证全树处处 $\gcd(x,y,z) \equiv 1$，且模方恒满足

$$
\det(T) \;=\; +2^k \quad (0 \le k \le L), \qquad \gcd(x, y, z) \;\equiv\; 1, \qquad N(v) \;=\; x^2 + y^2 + z^2 \;\equiv\; 1 \text{ 或 } 2 \pmod 4.
$$

2. **$L = 0 \to 3$ 连续无缺口素数前缀结晶对比 $L = 4$ 断口爆发**：对 $L = 0, 1, 2, 3$ 的 $S_3$ 顶点轨道作完备枚举——$L = 0$（$V_0 = 3$）：$(1,0,0) \mapsto 1$；$L = 1$（$V_1 = 6$）新增 $(1,1,0) \mapsto 2$；$L = 2$（$V_2 = 15$）新增边界 $(2,1,0) \mapsto 5$ 与内部 $(2,1,1) \mapsto 6 = 2\cdot 3$；$L = 3$（$V_3 = 45$）新增全部六支 $S_3$ 边和轨道 $(3,1,0) \mapsto 10 = 2\cdot 5$、$(3,2,0) \mapsto 13$、$(3,2,1) \mapsto 14 = 2\cdot 7$、$(4,1,1) \mapsto 18 = 2\cdot 3^2$、$(4,2,1) \mapsto 21 = 3\cdot 7$ 与 $(2,3,3) \mapsto 22 = 2\cdot 11$——再与未重整 $L = 4$（$V_4 = 153$，$256$ 胞）逐项并置：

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

尽管素数 $7 \equiv 7 \pmod 8$ 受勒让德三平方和定理阻断（不可能写成 $x^2+y^2+z^2 = 7$），$L = 3$ 内部格点 $(1,2,3)$（与 $(3,2,1)$ 同属 $6$ 元 $S_3$ 轨道）及 $(1,2,4)$（与 $(4,2,1)$ 同轨道）却以合数模方 $14 = 2\cdot 7$ 与 $21 = 3\cdot 7$ 将 $7$ 准时救入寄存器，一字不漏地封顶于前六枚连续素数 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$！反之，一旦不经重整硬闯 $L = 4$，最大素数虽跳至 $53$（如 $(1,4,6)$ 给出 $53$），却在 $53$ 之下当场撕开三道素数断口 $\{31, 37, 47\}$：

- **$47 \equiv 7 \pmod 8$（三平方禁戒 $+$ 模方天花板双重封锁）**：勒让德定理禁止 $47 = x^2+y^2+z^2$，而满足 $\equiv 1, 2 \pmod 4$ 的最小倍数为 $2 \cdot 47 = 94 > 86 = \max\mathcal{N}_4$（$L = 4$ 全树模方极值落在四重中心胞顶点 $(5,6,5)$ 处的 $86$），在 $L = 4$ 绝对不可达；
- **$31 \equiv 7 \pmod 8$（三平方禁戒 $+$ 中位树深度封锁）**：$31$ 同样不能表为三平方和，奇数倍 $3\cdot 31 = 93 > 86$ 超界，而偶倍数 $2\cdot 31 = 62 = 1^2+5^2+6^2 = 2^2+3^2+7^2$ 所需的本原格点在四叉树边和链上直至 $L = 6$ 方才生成；
- **$37 \equiv 1 \pmod 4$（斯特恩—布罗科特边界步深封锁）**：$37$ 的三平方和分解唯一落在边界 $37 = 0^2+1^2+6^2$，但边界圆弧斯特恩—布罗科特树沿极轴支链 $(0,1,k)$ 向 $\mathbf{e}_3$ 收缩在 $L = 4$ 仅达 $(0,1,4)$（模方 $17$），抵达 $(0,1,6)$ 需 $L = 6$；而偶倍数 $2\cdot 37 = 74$（$(0,5,7), (1,3,8), (3,4,7)$）亦须等到 $L = 5$（$3\cdot 37 = 111 > 86$ 超界）。

在[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)的余数读出中，连续前缀须满足 $N<P_r\#$ 才能避免混叠（[`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）。第四层的连续前缀止于 $29$，尽管谱中还有 $41,43,53$。断口特指第四层：$37$ 在第五层出现，$31$ 与 $47$ 在第六层出现。第四张实验卡比较第三层和第四层：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" preset="contiguous-six-prime-ceiling-vs-l4-fracture" height="540"}
**$L = 3$ 连续六素数谱封顶（$\mathcal{P}_3 = \{2,3,5,7,11,13\},\; M_6 = 30{,}030$）对比未重整 $L = 4$ 素数断口 $\{31, 37, 47\}$ 实验卡（`contiguous-six-prime-ceiling-vs-l4-fracture`）。** 在 $L = 3$ 档位下，$45$ 枚本原格点的 $10$ 个模方立起六根青色连续无缺口素数晶柱 $\{2, 3, 5, 7, 11, 13\}$（含 $(1,2,3) \mapsto 14 = 2\cdot 7$ 与 $(1,2,4) \mapsto 21 = 3\cdot 7$ 对勒让德受阻素数 $7$ 的合数模方救援）；强行切入未重整 $L = 4$ 越界档位后，紫色外围素数柱 $\{17,19,23,29,41,43,53\}$ 虽升起，中间却当场暴露三根品红色缺失断口警报柱 $\{31, 37, 47\}$（绿色 `LEAN ✓` 锚定 [`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape) 与 [`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt)）。
:::

---

## 30.11.3 停机不是死墙：克莱因喉道重整（$L = 3 \mapsto L' = 0$）与四拍原胞呼吸循环 {#sec-ch30-11-3}

模型在第三层采用[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)的子午截面反射，把内缩尺度翻转为外扩尺度并重新编号。冻结的 Schwarzschild 喉道反演是一个独立的等距例子。若要在新标架中保持原球面读数，以选中胞的三个有序顶点为矩阵 $B$ 的列，将新坐标 $u$ 送回 $Bu/\|Bu\|$ 并传递取向。沿角胞 $000$ 的格拉姆行列式 $1/100$ 可用这一映射复算，直接换成标准八分球度量则得到 $1$。见[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)及[重置的计算](https://github.com/the-omega-institute/trureturing-books/pull/6631)。

**ARGUED** 若从标准基射线出发，每帧都选中心地址 333 并继承度量，同一个素数会在哪些帧出现在两条不同顶点射线的内积平方中？在第 $k\ge1$ 个整帧，取 §30.8 的全中心格拉姆矩阵，代入深度 $L=3k$。对角元为 $N_k=(64^k+2)/3$，非对角元为 $N_k-1$。两者互素，故归一化内积平方的最简分母为 $N_k^2$。对 $p\ge5$，整除 $N_k$ 等价于 $2^{6k-1}\equiv-1\bmod p$。所以 $p$ 能出现当且仅当 $\operatorname{ord}_p(2)=2s$ 且 $\gcd(s,6)=1$，出现的帧恰为 $6k\equiv1\bmod s$。例如 11 每五帧出现一次，而 $11^2$ 首次整除 $N_k$ 要到第 46 帧。平方分母中的估值相应加倍。[全中心格拉姆矩阵](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3) · [素数幂的周期与估值](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7375776987)

**ARGUED** 按大小枚举全部素数，至少在一帧出现者的极限比例为 $35/192$。对 $p\ge5$，把阶分别被 $2,4,6,12$ 整除的指示函数按 $+,-,-,+$ 合并，恰好选出上述半阶。Moree 定理 2 给出的四个无条件素数密度依次为 $17/24,5/12,17/64,5/32$。若相关分圆与根式扩张的 Dedekind ζ 函数满足广义黎曼猜想，Moree 定理 3 给出截至 $X$ 的计数为 $(35/192)\operatorname{Li}(X)+O(\sqrt X\,\log^3 X)$。 [Moree 定理 2、3](https://arxiv.org/pdf/math/0407421v1#page=2) · [密度代入](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7375810845)

**CERT** 在同一全 333 路径上，对全部 $p\le10^6$ 判定是否存在整帧 $k\ge1$。78,498 个素数中，用模幂求得 78,497 个奇素数的乘法阶，判得其中 14,273 个会出现。计入每个正帧都出现的素数 2，共 14,274 个。 [素数筛、降阶与首帧复算程序](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7375810845)

::: {.definition #def-ch30-lmax-three-throat-renormalization-cycle title="八分球五重 L_max = 3 本原停机锁与克莱因喉道四拍重整呼吸模型（MODEL）"}
**八分球停机—克莱因喉道重整模型** $\mathfrak{R}_{L_{\max}=3}$（标为 **`MODEL`**）在单枚八分球信息原胞 $\mathcal{E}_{1/8}$ 上规定以下三条耦合演化律：

1. **五重 $L_{\max} = 3$ 本原停机锁**：单胞未重整边和剖分严格运行四拍 $L \in \{0, 1, 2, 3\}$，在 $L_{\max} = 3$ 处由五条独立判据同步锁死——（i）孔径对齐 $2^{-3} = \frac{1}{8} = \operatorname{Vol}(\mathcal{E}_{1/8})/\operatorname{Vol}(S^2)$ 与 `PROG = [2/3]` 在 $27 \to 18 \to 12 \to 8$ 停机；（ii）二阶射流环 $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$ 三槽封顶且 $\eta^3 \equiv 0$；（iii）稳定子破缺链 $S_3 \to C_s \to C_1 \to C_1$ 在 $15$ 类子胞处触及平凡群地板；（iv）$4^3 = 8_L \times 8_R = 2^6 = 64$ 双射饱和双侧重卦门与 $\operatorname{SqFree}(M_6)$；（v）模方素因子谱封顶于连续无缺口六素数前缀 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$（$M_6 = 30{,}030$）；

2. **固定标架内的第四层**：模型在第三层执行重置。若改用未重整的 `split4` 再走一步，第四层的素因子谱缺少 $31,37,47$；

3. **克莱因喉道翻转重整与四拍原胞呼吸循环（`Output(L = 3) ≡ Input(L' = 0)`）**：当剖分抵达 $L = 3$ 的内缩子原胞射线 $[8 : 1 : 0 : 0]$（尺度比 $1/8$）时，施行[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)的反定向整克莱因喉道等距变换 $\mathcal{J}(q) := \overline{q}\mathbf{i} = (x, w, -z, y) \in \mathrm{O}(4, \mathbb{Z}) \setminus \mathrm{SO}(4, \mathbb{Z})$（在子午平面 $y=z=0$ 上为反射对合），跨自对偶腰环 $[1 : 1 : 0 : 0]$ 等保真度互换内外八倍尺度并将齐次整坐标重标定为新生八度母原胞 $L' = 0$（[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)）：

   $$
   L = 0 \;\longrightarrow\; L = 1 \;\longrightarrow\; L = 2 \;\longrightarrow\; L = 3 \;\xrightarrow{\;\mathcal{J}:\,[8:1:0:0]\,\leftrightarrow\,[1:8:0:0]\;}\; L' = 0, \qquad \kappa_{\mathrm{throat}} \;=\; \frac{(8 + 1)^2}{2(8^2 + 1^2)} \;=\; \frac{81}{130}.
   $$
:::

我们将本原四拍 $L = 0, 1, 2, 3$ 与强行越界的未重整 $L = 4$ 五维诊断指标汇总于下表：

| 剖分深度 $L$ 与孔径 $2^{-L}$ | 胞数 $4^L$／顶点数 $V_L$ | 稳定子地板与曲率类数 | 模方集 $\mathcal{N}_L$ 规模与素因子谱 $\mathcal{P}_L$ | 完备性状态与重整动作 |
| :---: | :---: | :---: | :--- | :--- |
| **$L = 0$**（$1$） | $1$ 胞／$3$ 顶点 | $S_3$（$1$ 类，$0$ 手性胞） | $\mathcal{N}_0 = \{1\}$，$\mathcal{P}_0 = \emptyset$ | 各向同性母原胞起点 $\mathcal{E}_{1/8}$ |
| **$L = 1$**（$\frac{1}{2}$） | $4$ 胞／$6$ 顶点 | $S_3 \to C_s$（$2$ 类，$0$ 手性胞） | $\mathcal{N}_1 = \{1, 2\}$，$\mathcal{P}_1 = \{2\}$（$P_1\# = 2$） | 偶素数破缺，连续前缀无缺口 |
| **$L = 2$**（$\frac{1}{4}$） | $16$ 胞／$15$ 顶点 | $C_s \to C_1$（$5$ 类，$6$ 手性胞） | $\mathcal{N}_2 = \{1, 2, 5, 6\}$，$\mathcal{P}_2 = \{2, 3, 5\}$（$P_3\# = 30$） | 手性 $T_{1,2}$ 初生，三素数无缺口 |
| **$L = 3$**（$\frac{1}{8} = \varepsilon_{\mathrm{self}}$） | $64$ 胞／$45$ 顶点 | $C_1 \to C_1$（$15$ 类，$42$ 手性胞） | $\lvert\mathcal{N}_3\rvert = 10$，$\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$（$M_6 = 30{,}030$） | **五重锁死 · 零缺口封顶** $\xrightarrow{\mathcal{J}} L' = 0$ |
| **$L = 4$**（$\frac{1}{16}$，未重整越界） | $256$ 胞／$153$ 顶点 | 仍为 $C_1$（碎裂无新群相） | $\lvert\mathcal{N}_4\rvert = 28$（$\max = 86$），$13$ 素数至 $53$ | **违例报警：漏掉 $\{31, 37, 47\}$ 三素数断口！** |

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

4. **统一模型诠释与开放前沿边界（`MODEL` / `OPEN`）**：五重 $L_{\max} = 3$ 本原停机锁与克莱因喉道 `Output(L = 3) ≡ Input(L' = 0)` 四拍呼吸模型（[@def-ch30-lmax-three-throat-renormalization-cycle]）属 **`MODEL`**；连续统四维自旋-$2$ 爱因斯坦引力场方程涌现动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界量子信息幺正性（[@prob-appendix-d-time-horizon]）及分形视界纠缠标度律（[@prob-ch39-p2e-fractal-horizon]）均严格保持 **`OPEN`**。
:::

第三十章从[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)的内割弦枢轴与[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md)的离散演算，走到[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)的八分球剖分和本节的深度读数。

本节计算单枚八分球的有限素因子谱，[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)转向全体素数及黎曼零点。下式的临界线结论采用冻结的黎曼假设声明，Cayley 读数的等价关系来自平方模之差。函数方程本身给出反射配对。[@thm-ch31-arc-rh-critical-adelic-explicit-anchors]、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\begin{aligned}
\text{第三十章（有限素因子谱）}\quad &\mathcal{P}_3 = \{2,3,5,7,11,13\},\qquad \{31,37,47\}\cap\mathcal{P}_4=\emptyset, \\
\text{第三十一章（Cayley 读数）}\quad &|\rho-1|^2-|\rho|^2=1-2\operatorname{Re}(\rho),\qquad \left|\frac{\rho-1}{\rho}\right|=1\ \Longleftrightarrow\ \operatorname{Re}(\rho)=\frac12.
\end{aligned}
$$

在正式迈入[第三十一章](ch31-arc-calculus-and-riemann-hypothesis.md)（从[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)素数极小圆弧路径积分直至[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)赤道自对偶拉锯谱守恒律）之前，让我们先携着这枚在 $L_{\max} = 3$ 淬炼成形、经克莱因喉道生生不息呼吸的八分球信息原胞步入本章收官节[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-quantum-spacetime-prototile-and-attention-operator)，将 `64 = 56 + 8` 有理密度算符、`Chair44` 角插槽、克莱因奇偶统计门与同源 $\theta^*$ 抗引力合铸为基础量子时空原胞 $\mathcal{Q}_\Omega$！在此之前，请先在下方完整三栏交互实验室中探索五重停机判据、$\{31, 37, 47\}$ 素数断口与克莱因喉道重整呼吸：

::: {.viz src="octant-lmax-three-prime-gap-throat-sandbox" height="620"}
**八分球 $L_{\max} = 3$ 五重停机判据、$L = 4$ 素数谱断口与克莱因喉道重整完整交互实验室（`octant-lmax-three-prime-gap-throat-sandbox`）。** 完整三栏暗色实验室（`OMEGA//LMAX-3`）集成双视角认识论透镜切换、五张递进预设实验卡、中央三维五景舞台、底部孔径与自动机指数轨迹、$4^L$ 子胞与对称类计数、$64$ 门与约数映射、模方素数走廊及四拍喉道保真度连续对照小图条（`.strip`）、播放时间轴、右栏实时参数控制面板（`#ctlPanel`）以及形式化依据面板（`#basis`）与理论接口抽屉，支持自由切换深度 $L \in \{0, 1, 2, 3\}$ 与未重整 $L = 4$ 越界对比档位、点选子胞检视 `detGram3` 与稳定子群、追踪 $M_6 = 30{,}030$ 六素数前缀及启动克莱因喉道 `L = 3 ↦ L' = 0` 重整翻转（青色标示 FRACTRAN 素数寄存器 $2$ 与 $3$、连续无缺口六素数晶柱 $\{2,3,5,7,11,13\}$、$S_3$ 中心核、左旋量行 $8_L$ 与 `L' = 0` 重整新生原胞，品红色标示 $\{31, 37, 47\}$ 素数断口警报柱、对映异构手性伴胞与右旋量列 $8_R$，紫色渲染 $\mathcal{E}_{1/8}$ 八分球壳、$C_s$ 镜面角胞、手性母胞 $T_{1,2}$ 四分裂谱系、$8$ 层径向子核柱、克莱因喉道腰环及 $L = 4$ 外围素数柱 $\{17,19,23,29,41,43,53\}$，墨色绘制正交切割与 $\frac{1}{8}$ 停机标尺、$\eta^3 \equiv 0$ 半透明线框截断槽与未激活基座，琥珀色严格专用于当前激活实验卡、激活透镜半段、激活状态下的反事实 $L = 4$ 越界开关、时间轴滑块与舞台可拖手柄，红色严格专用于 `#basis` 依据面板内的三枚 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定八条零公理定理与十条通用冻结定理）。
:::
