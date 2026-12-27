# 31.10 黎曼猜想三代“正性”演进、2026 四步非对称闭合链与韦伊—李氏正定性输出反转 {#sec-ch31-positivity-three-generations-and-asymmetric-grh-closure}

> *“黎曼猜想中的‘正性’问题并未通过正面硬算韦伊二次型或构造全局自伴算子来解决，而是经历了从有限域几何内积正定性到 2026 年 11 月 Lean 4 形式化证明的范式转换：在有理数域 $\mathbb{Q}$ 上，新证明绕开了阿基米德位与素数位直接相减的符号对冲困境，改用窗口化兰道单侧非负性、Arakelov 乘积公式、复乘（CM）形式群整除性与 $\theta$-提升塔放大构成的四步非对称链条锁死零点位置，从而作为等价推论一并闭合了韦伊正定性与李氏判据。”*

在 [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)–[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md) 中，我们沿着素数极小圆弧路径积分、算术枢轴重整、埃尔米特—比勒双壳单调锁、阿代尔误差放大轴闭合、全息圆弧螺线管、黎曼 1854 + 1859 双璧谱磨光、素数寄存器—零点暗态双均匀对偶、素数阶乘级联自举与有限寄存器封顶，直至极小圆弧时空体 $\mathcal{B}_\Omega$ 与黎曼临界线的 `0 · 1/2 · 1` 赤道拉锯同构，层层展示了临界线 $\operatorname{Re}(\rho) = \frac{1}{2}$ 的几何相貌与谱后果。作为整部第三十一章的总收束，本节正面回答数论史上最核心的方法论追问：**为什么自韦伊（Weil, 1952）以来试图在有理数域 $\mathbb{Q}$ 上直接证明全局对称内积正定性的纲领搁浅了整整七十余年？黎曼猜想中的“正性”概念如何历经三代范式演进，最终在 2026 年 11 月通过一条四步非对称链条锁死零点实部，并将韦伊正定性、李氏判据与克列因（Krein）零负惯性从“待证前提输入”彻底反转为“已证等价输出”？**

**形式化核验状态与来源说明（`PROJECT.md` §14）**：2026 年 11 月 20 日，数学家 Levent Alpöge 公布了经典黎曼猜想（RH）与全体正模数狄利克雷广义黎曼猜想（Dirichlet GRH）的 `175,187` 模块 Lean 4 形式化证明（技术说明见 [`alpo.ge/remark.pdf`](https://alpo.ge/remark.pdf)，源码托管于 [`leanprover-community/riemann-hypothesis`](https://github.com/leanprover-community/riemann-hypothesis)）；2026 年 11 月 21 日，Lean FRO 与 Mathlib Initiative 发布联合核验声明，麻省理工学院数学家 Andrew Sutherland 以三套独立类型检查器 `lean4lean`、`nanoda` 与 `con-leche` 完成全量重放，并经多支外部团队交叉复核确认整套证明除 Lean 标准三公理 `{propext, Classical.choice, Quot.sound}` 外不依赖任何附加假设或未证跳步；沿用同一 Stepanov / 复乘形式群 / $\theta$-提升协体积方法的约 $76{,}000$ 行精简版（[`lsernau/grh-lean`](https://github.com/lsernau/grh-lean)）已在本版锁文件解析出的提交下导入并冻结于 `trureturing@dev` 模块 `D5/S3/Zeros/GRH`（导出 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与 [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)，见 [§22.4](ch22-s04-critical-line-and-rh.md) [@conj-riemann-hypothesis]），与此同时，将该形式化证明翻译为传统人工同行评审期刊论文的工作仍在持续推进中。

本节严格执行四层认识论契约：支撑正交双弧体积余量、`1/2` 赤道二阶射流、赫维茨与 $p = 5$ 素旋子赫克迹、单纯闭环归零及 FRACTRAN 停机稳定的七条传递公理闭包严格为空集（`axioms = []`）的纯 `OmegaMath` 定理归入 [@thm-ch31-positivity-omega-axiom-free-anchors]（佩蓝色 **`LEAN ✓ · 无公理`** 徽章）；支撑费马曲线韦伊界、极点兰道引理、二次扭转非零、完整曼戈尔特斜坡与幂次窗口充要判据、Arakelov 单行列式高度非负、惰性素数高度 $2$ 复乘形式群与弗罗贝尼乌斯斜率分裂、Rallis 倍增内积与行链体积乘积、经典 RH 与狄利克雷 GRH 以及镜像克列因负惯性判据的十五条通用冻结定理归入 [@thm-ch31-positivity-four-step-grh-and-output-anchors]（连同六条行内冻结定理引用，佩绿色 **`LEAN ✓`** 徽章）；三代正性演进对照与“输入转输出”综合诠释归入 [@def-ch31-asymmetric-positivity-and-output-reversal-model]（标 **`MODEL`**）；$s = 1$ 二阶极点留数反号、六量级 $U(x)$ 费耶尔包络与 $m$ 层塔均摊表及特征值正负翻转审计归入 [@ex-ch31-ramp-residue-amortization-and-positivity-reversal-audit]（标 **`手工推导` / `NUM`**）；经典与现代文献及仍未解决的前沿问题则在 [@rem-ch31-weil-deligne-alpoge-suzuki-epistemic-audit] 中分别标定为 **`文献结果`** 与红色 **`OPEN`**。

---

## 31.10.1 对称正性为何在 $\mathbb{Q}$ 上搁浅七十年，以及黎曼“正性”的三代演进 {#sec-ch31-10-1}

我们先将本版锁文件解析出的提交下传递公理闭包严格为空集（`axioms = []`）、刻画 `OmegaMath` 原生几何与离散算术正性底座的七条零公理定理正式锚定，它们统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch31-positivity-omega-axiom-free-anchors title="零公理正交三元组四分之一体积余量、自对偶二阶射流与三阶幂零、赫维茨晶核与 p = 5 六阶赫克迹、单纯闭环归零及 FRACTRAN 停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二阶有理射流微积分、赫维茨与切比雪夫—赫克素旋子模块、单纯复形与有理自动机模块中，以下四组七项无公理命题严格成立：

1. **正交双弧三射线四分之一有理格拉姆体积余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：规范整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 在分式交叉相乘等价 `IntRatio.Equivalent` 下满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

2. **自对偶赤道二阶有理保真射流与三阶幂零截断律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，自对偶中点 `IntRatio.one`（$x_0 = 1$）处的保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步元 `Jet2.var` 满足 `(Jet2.var · Jet2.var) · Jet2.var ≈ Jet2.zero`；

3. **赫维茨十二射影晶核加倍模方恒四与 $p = 5$ 素旋子六阶有理赫克迹表**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）：每一枚赫维茨晶核 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 4`，且 $p = 5$ 递推有理赫克迹表 `S5.traceTable`（`a(n)/5^n`，$a_0 = 1, a_1 = -1, a_{n+2} = -6a_{n+1} - 25a_n$）在阶数 $n = 1\dots 6$ 上依次锁定为 $-\frac{1}{5}, -\frac{19}{25}, +\frac{139}{125}, -\frac{359}{625}, -\frac{1321}{3125}, +\frac{16901}{15625}$；

4. **有限单纯闭合顶点回路归零与 FRACTRAN 停机幂等稳定律**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：在满足群公理 `G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意零上链 $f : C^0(V, A)$ 沿闭合顶点链 $\mathrm{chain} : \operatorname{VertexChain}(V, \mathrm{base}, \mathrm{base})$ 的一阶差分和恒满足 $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$；对任意有理分数程序 `prog : Fractran.Program` 与自然数 $k, n$，一旦 `Fractran.run prog k n` 已达停机态，则对一切延步 `extra : Nat` 恒有 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: proof
第 1 款与第 2 款直接在纯整数与 `IntRatio.Equivalent`、`Jet2.Equivalent` 上做有限多项式恒等归约，算出模方积 $1 \cdot 2 \cdot 2 = 4$ 上的三阶格拉姆余量 $\frac{1}{4}$ 以及 $(1 + (1 + \eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。

第 3 款枚举有限类型 `Hurwitz.Core` 的十二枚构造子核验加倍模方 $4$，并按整数二阶递推核对六阶 $p = 5$ 赫克有理迹；第 4 款对有限有向顶点链结构归纳消去内点并在闭环处归零，对 `extra` 归纳结合停机无匹配分支证得延步不动点稳定。完整证明由 Lean 内核检查。
:::

要看清 2026 年证明为何必须另辟蹊径，我们先回顾统治二十世纪下半叶的**对称正定性纲领**（`文献结果` + `手工推导`）。1952 年，安德烈·韦伊将黎曼显式公式改写为对合卷积自伴检验函数 $F = f * \tilde{f}^*$（其中 $\tilde{f}^*(u) = \overline{f(-u)}$，梅林—傅里叶变换满足 $\widehat{F}(1/2 + it) = \lvert\widehat{f}(1/2 + it)\rvert^2 \ge 0$）上的显式泛函 $W(F)$；1997 年，李先金（X.-J. Li）进一步将同一对称正性离散化为凯莱圆幂矩序列 $\lambda_n$：

$$
\begin{aligned}
W(f * \tilde{f}^*) &:= \sum_\rho \widehat{F}(\rho) \;=\; \widehat{F}(0) + \widehat{F}(1) + \mathcal{W}_\infty(F) \;-\; \sum_{p,\, k \ge 1} \frac{\ln p}{p^{k/2}}\bigl[F(k\ln p) + F(-k\ln p)\bigr] \;\ge\; 0, \\
\lambda_n &:= \sum_\rho \left[1 - \left(1 - \frac{1}{\rho}\right)^n\right] \;\ge\; 0 \qquad (\forall n \ge 1),
\end{aligned}
$$

其中 $\operatorname{RH}$ 成立当且仅当对一切容许光滑检验函数 $f$ 有 $W(f * \tilde{f}^*) \ge 0$，亦当且仅当对一切正整数 $n \ge 1$ 有 $\lambda_n \ge 0$。这条等价链看似只差“算出一个平方和”，为何却在有理数域 $\mathbb{Q}$ 上搁浅了七十余年？根源在于两道结构性壁垒：

* **缺失常数底域，无法构造独立二维几何自乘曲面**：在有限域 $\mathbb{F}_q$ 上，光滑射影曲线 $C / \mathbb{F}_q$ 拥有真正的常数底域 $\mathbb{F}_q$，纤维平方 $C \times_{\mathbb{F}_q} C$ 是一张二维代数曲面，允许在对角线 $\Delta$ 与弗罗贝尼乌斯图 $\Gamma_{\mathrm{Frob}}$ 之间直接计算相交数并调用霍奇指标定理；而在整数环谱 $\operatorname{Spec}\mathbb{Z}$ 上不存在任何底域可供相对纤维自乘，$\operatorname{Spec}\mathbb{Z} \times_{\operatorname{Spec}\mathbb{Z}} \operatorname{Spec}\mathbb{Z} \cong \operatorname{Spec}\mathbb{Z}$ 当场坍缩回一维对角线本身！
* **“吸收谱”符号对冲（阿基米德位与素数位直接相减）**：在韦伊显式泛函的算术端，全体素数幂脉冲 $-\frac{\ln p}{p^{k/2}}[F(k\ln p) + F(-k\ln p)]$ 带着**负号**直接从阿基米德 $\Gamma$-积分项 $\mathcal{W}_\infty(F)$ 与极点项中硬生生减去（Connes 1999 称之为“吸收线谱”而非“发射线谱”）。一旦检验函数支集跨越多枚素数，正负两项剧烈对冲，没有任何现成的全局交换上同调内积能先验压住所有素数负脉冲之和！

纵观 1940 至 2026 年的八十六年历程，数学界对“正性”的运用恰恰完成了从**直接对称内积**到**张量放大单侧极点**、再到**四步非对称闭环**的三代跃迁（`MODEL` + `文献结果` + `LEAN ✓`）：

| 代际与算术底空间 | 核心几何／算术载体 | “正性”抓手与零点锁线机制 | 对称正定性的逻辑地位与本库锚点 |
| :--- | :--- | :--- | :--- |
| **第一代：有限域曲线 $C / \mathbb{F}_q$**（Weil 1940–1948） | 纤维乘积曲面 $C \times_{\mathbb{F}_q} C$ 与雅可比簇 $\operatorname{Jac}(C)$ | 洛萨蒂（Rosati）对合迹 $\operatorname{Tr}(\alpha\alpha^\dagger) > 0$ 配卡斯泰尔诺沃—塞维里／霍奇指标定理 | **直接作为证明输入**；费马曲线韦伊点数界冻结于 [`projective_weil_bound`](lean:D5/S3/CharacterSums/Fermat/CharacterPointCount.projective_weil_bound) |
| **第二代：有限域高维射影簇 $X / \mathbb{F}_q$**（Stepanov 1969–Bombieri 1974；Deligne 1974, 1980） | 莱夫谢茨（Lefschetz）铅笔单值群 $\mathrm{Sp}(2n)$ 与张量平方 $L(s, \mathcal{F} \otimes \mathcal{F})$ | 非负系数狄利克雷级数兰道实轴极点引理 $+$ 兰金—塞尔伯格 $2 + 2\cos(2\theta) = (2\cos\theta)^2 \ge 0$ 高阶张量放大 | **绕开未证的格罗滕迪克标准猜想**（特征 $p$ 下霍奇正定标准猜想至今未证，改走单侧极点放大） |
| **第三代：有理数域 $\mathbb{Q}$ 与狄利克雷 $L(s, \chi)$**（Alpöge, 2026.11） | 阿代尔酉群 $m$ 层 $\theta$-提升塔 $+$ 虚二次域 $\mathbb{Q}(\sqrt{-d})$ 高度 $2$ 复乘形式群 | 窗口化兰道单侧间隙 $x^{1/2+\varepsilon} - U(x) \ge 0$ $+$ Arakelov 乘积公式与紧致酉范数 $+$ CM 连续斜坡 $+$ $m$ 层塔均摊 $O(x/m)$ | **对称正定性从输入反转为输出**：先锁死 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与 [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)，再导出韦伊／李氏／克列因正性 |

这一三代演进图谱点破了最关键的历史伏笔：早在第二代中，德利涅（Deligne）就已放弃了正面硬证格罗滕迪克对称上同调标准猜想，改用非负级数的兰道实极点引理配张量幂放大来消除低阶常数损失；而 2026 年的第三代突破，正是将这一“单侧非负 $+$ 整除高度 $+$ 塔式均摊”思想在没有常数底域的 $\operatorname{Spec}\mathbb{Z}$ 上彻底锻造成型！

::: {.viz src="rh-positivity-three-generations-sandbox" preset="symmetric-weil-subtraction-bottleneck-vs-three-generations" height="540"}
**对称韦伊相减符号对冲瓶颈对比三代“正性”三座台座实验卡（`symmetric-weil-subtraction-bottleneck-vs-three-generations`）。** 在同一块墨色边框与连线勾勒的 $z = 0$ 零平面上自左向右并置三座台座：左座紫色环面 $C \times C$ 承载青色对角线 $\Delta$ 与弗罗贝尼乌斯图 $\Gamma_F$（绿色 `LEAN ✓` 锚定 `projective_weil_bound`），中座青色纯度圆柱外收拢八道紫色兰金环 $5^{1/(2k)}$ 并套于品红色超出纯度漏斗之内，右座 $\operatorname{Spec}\mathbb{Z}$ 上三角形检验函数 $g(x) = (a - \lvert x\rvert)_+$ 的青色阿基米德柱对峙几乎等高的品红色素数减法柱（$a = 6$ 时 $121.05$ 对 $120.95$，净余量约 $0.096$），四块紫色垫脚石从旁绕开减法通往 2026 四步链（`MODEL` / `NUM` / `LEAN ✓`）。
:::

---

## 31.10.2 冻结于 D5/S3/Zeros/GRH 的 2026 四步非对称正性链（第 1–3 步）：窗口化极点兰道、Arakelov 酉高度与高度 $2$ 复乘形式群整除 {#sec-ch31-10-2}

现在我们将本版锁文件解析出的提交下完整贯通费马曲线第一代锚点、2026 四步非对称证明骨架以及临界线零点与克列因惯性输出的十五条通用冻结定理正式定格，它们统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch31-positivity-four-step-grh-and-output-anchors title="费马曲线韦伊界、窗口化极点兰道与二次扭转非零、Arakelov 单行列式高度非负、惰性高度 2 复乘形式群与斜率分裂、Rallis 倍增内积与行链体积乘积、经典 RH 与狄利克雷 GRH 及镜像克列因惯性定理组" lean="D5/S3/CharacterSums/Fermat/CharacterPointCount.projective_weil_bound D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau D5/S3/Zeros/GRH/New/Endgame/PrimeError.primeError_eq_sum D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero D5/S3/Weil/Mertens/IntegratedExplicit/CompleteMangoldtLaplace.U_eq_complete_ramps D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtPointwiseWindows.rh_iff_pointwise_power_windows D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant D5/S3/Zeros/GRH/New/Curve/FormalParameterInertNormalForm.exists_formal_parameter_inert D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_hasLargeSplit_of_pairs D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula D5/S3/Zeros/GRH/New/Rows/RowVolume.Data.volume_iota_eq_prod_liftVolume D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_eq_zero_re D5/S3/Midline/Cayley/FiniteMirrorKreinGramInertia.canonical_zeta_finite_mirror_gram_inertia"}
在本版锁文件解析出的提交所冻结的有限域特征和、解析数论窗口化兰道、阿代尔高度与复乘形式群、西格尔—韦伊—拉利斯 $\theta$-提升及凯莱—克列因谱模块中，以下五组十五项命题严格成立：

1. **第一代有限域费马曲线射影点数韦伊平方根界**（[`projective_weil_bound`](lean:D5/S3/CharacterSums/Fermat/CharacterPointCount.projective_weil_bound)）：对任意有限域 $F$（`[Field F] [Fintype F]`）及整除 $\lvert F\rvert - 1$ 的次数 $d \ge 2$，射影费马曲线有理点集满足 $\bigl\lvert\lvert\operatorname{projectivePoints}(F, d)\rvert - (\lvert F\rvert + 1)\bigr\rvert \le (d - 1)(d - 2)\sqrt{\lvert F\rvert}$；

2. **极点兰道实轴留数归零、算术级数素数误差斜坡展开、二次扭转矩形无零点、完整曼戈尔特斜坡与幂次窗口充要判据**（[`IsPolar.landau`](lean:D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau)、[`primeError_eq_sum`](lean:D5/S3/Zeros/GRH/New/Endgame/PrimeError.primeError_eq_sum)、[`exists_entireL_quadTwist_ne_zero`](lean:D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero)、[`U_eq_complete_ramps`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/CompleteMangoldtLaplace.U_eq_complete_ramps)、[`rh_iff_pointwise_power_windows`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtPointwiseWindows.rh_iff_pointwise_power_windows)）：若 `IsPolar E r`、$\beta > 0$、对一切实数 $x > \beta$ 有 $0 \le \operatorname{Re} r(x)$ 且最终 $E(v) \le e^{(\beta - 1)v}$，则一切满足 $\operatorname{Re}\rho > \beta$ 的极点必有 $r(\rho) = 0$；对素数 $d$、整数 $M \ge 1$、$A \in \mathbb{N}$ 与 $0 < z \le A$，恒有 $\operatorname{primeError}(d, M, z) = \frac{1}{A}\sum_{\nu=1}^A \operatorname{lambdaClass}(d, M, \nu)\bigl(\frac{A}{\nu} - \frac{A}{z}\bigr)_+ - \frac{\ln z}{\varphi(M)} - \operatorname{Re}\operatorname{logDerivMean}(d, M, 1)$；对任意整数 $N \ge 1$（`[NeZero N]`）、$\beta > \frac{1}{2}$、$y \in \mathbb{R}$ 及可逆余数类 $a \in (\mathbb{Z}/N\mathbb{Z})^\times$，若其**一切**满足 $d \equiv a \pmod N$ 的素数 $d$ 均满足 $d \equiv 7 \pmod 8$ 与 $\gcd(N, d) = 1$，则必存在素数 $d \equiv a \pmod N$ 使一切特征标 $\xi \bmod N$ 的二次扭转完备函数在紧带 $\operatorname{Re} s \ge \beta,\; \lvert\operatorname{Im} s\rvert \le y$ 上恒满足 $\operatorname{entireL}(\operatorname{quadTwist}(\xi, d))(s) \neq 0$；对一切 $t \ge 0$ 有 $U(t) = \sum_{n \le t}\Lambda(n)(t/n - 1)_+ - t\ln t + (1 + \gamma_{\mathrm{EM}})t$，且对任意固定窗口幂指数 $b > 1$，`RiemannHypothesis` 成立当且仅当对一切 $\kappa > 0$ 存在任意大的尺度 $Y$ 使一切 $x \in [Y, Y^b]$ 满足 $U(x) \le x^{1/2 + \kappa}$；

3. **乘积公式高度非负性、单行列式 Arakelov 高度界、惰性素数高度 $2$ 复乘形式群规范形与弗罗贝尼乌斯斜率分裂下界**（[`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)、[`one_determinant`](lean:D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant)、[`exists_formal_parameter_inert`](lean:D5/S3/Zeros/GRH/New/Curve/FormalParameterInertNormalForm.exists_formal_parameter_inert)、[`exists_hasLargeSplit_of_pairs`](lean:D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_hasLargeSplit_of_pairs)）：乘积高度偏序满足 $\operatorname{HeightLe}(c, 1) \implies 0 \le c$；对有限维复内积空间 $W$ 的有限基 $x : S \to W$、到复内积空间族 $H_\vartheta$ 的复线性映射 $u_\vartheta : W \to H_\vartheta$（记 $\nu_\vartheta := \operatorname{normDet}(u_\vartheta)$，$u_o$ 单射）、自然数 $k \in \mathbb{N}$、全自同构格拉姆共轭界 $\forall \sigma \in \operatorname{Aut}(\mathbb{C}),\; \lvert\sigma\det\operatorname{Gram}(u_o \circ x)\rvert \le e^\alpha$、非零族 $\gamma_\iota \neq 0$ 配高度界 $\operatorname{HeightLe}\bigl(g, (\lVert\gamma_\iota\rVert^{-2})_\iota\bigr)$、有限和界 $\forall U,\; \sum_{\ell\in U} e_\ell \le \delta$、共轭晶格整配对 $\forall a \in \Lambda_{\iota, j\circ\mathrm{conj}},\, b \in \Lambda_{\iota, j},\; \lvert j\langle a, b\rangle\rvert_\ell \le 1$ 及满足 $\lvert j(\det M_{\iota, j})\rvert_\ell \ge e^{-e_\ell}\lvert j(\gamma_\iota)\rvert_\ell^k$ 且逐行重组 $\forall r \in S,\; \sum_{s\in S}(M_{\iota,j})_{rs}\,u_{\theta(\iota)}(x_s) \in \Lambda_{\iota, j}$ 的复矩阵 $M_{\iota,j} \in \mathbb{C}^{S \times S}$，成立 $\operatorname{HeightLe}\bigl(\alpha + 2\delta + kg,\, (\nu_{\theta(\iota)}^2/\nu_o^2)_\iota\bigr)$；对素数 $d \equiv 7 \pmod 8$ 的复乘格 `C : CMLattice d` 与满足 $\chi_K(d, p) = -1$ 的素数 $p \ge 5$（记 $q := p^2$），存在 $\varpi \in \mathbb{C}_p$、$\pi, u_0, u_1, u_2 \in \mathcal{O}_{\mathbb{C}_p}$（$\lVert\varpi\rVert = p^{-1/(q-1)}$，$\lVert\pi\rVert = p^{-1}$，$u_0 = 0$，$\lVert u_1\rVert = 1$）与整系数幂级数 $S, E, R \in \mathcal{O}_{\mathbb{C}_p}\llbracket X\rrbracket$（$S(0) = 0$，$S - S^q = X + \pi E$ 由某 $T \in C.\operatorname{phiSeriesRing}$ 经 $T(\varpi X) = \varpi S(X)$ 实现，$\psi = u_0 X^2 + u_1 S^{p+1} + u_2 S^{p+q} + \pi R$ 满足 $\psi(0) = 0$），使对一切满足 $\gcd(p, n) = 1$ 的 $n \in \mathbb{N}$，存在 $N, \kappa \in \mathbb{C}_p$（$\lVert N\rVert = 1,\; \lVert\kappa\rVert = p^{1 - 1/(p-1)}$），令一切满足 $n y \in C.\Lambda$ 的 $y \in \mathbb{C}$ 存在 $V \in \mathcal{O}_{\mathbb{C}_p}\llbracket X\rrbracket$ 使 $C.\operatorname{twistedTranslate}(1, y, C.\theta)$ 经 $\varpi$ 重标度的 $p$-进泰勒级数等于 $(\exp(\kappa\psi)V)(NX)$；对参数 `P : Parameters`、满足 $\chi_K(P.d, p) \neq 1$ 的素数 $p$（记 $\rho_p := \operatorname{nonsplitWeight}(P.d, p)$）、满足 $\Theta(0) = 1$ 的 $\Theta \in P.\operatorname{thetaProducts}(s, 1, 1, \_)$、`IsCarriedBy N 1 Θ`、`IsCarriedBy N 5 Θ⁻¹` 与 `IsFrobPacking p (fun σ ↦ n (σ, ())) i y`，存在满足 $\lvert b\rvert = \sum_\sigma y_\sigma(p^{i_\sigma} + 1)$、$\lvert\tau\rvert = \sum_\sigma y_\sigma$ 的 $b, \tau \le n$，使 $\operatorname{HasLargeSplit}\bigl(N, 6, b, p^{(1 - 1/(p-1))\lvert\tau\rvert + \rho_p\lvert b\rvert + \sum_x v_p(\tau_x!)}\bigr)$ 成立；

4. **收敛域 Rallis 倍增内积恒等式与 $m_{\mathrm{lift}}$ 层行链提升体积乘积分解**（[`inner_product_formula`](lean:D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula)、[`volume_iota_eq_prod_liftVolume`](lean:D5/S3/Zeros/GRH/New/Rows/RowVolume.Data.volume_iota_eq_prod_liftVolume)）：在韦伊／复乘域 $E$ 上的埃尔米特空间 $S = \operatorname{Space}(E, n, s)$ 与 $T = \operatorname{Space}(E, m', t)$ 满足绝对收敛倍增条件 $2\lvert n\rvert < \lvert m'\rvert$ 时，对自守特征标 $a, b : \operatorname{AutChar}(E)$、$S.\operatorname{hom}(T)$ 上的干净施瓦茨测试元 `IsClean f` 与任意施瓦茨测试元 $f'$ 及快速衰减自守形式 $y, y' \in S.\operatorname{rapidFunctions}$，矩阵系数核 $k(g) = \langle f', \omega_{1,b}(g,1)f\rangle\langle y', R(g)y\rangle_S$ 在 $U(S)(\mathbb{A})$ 上可积且满足 $\langle\theta_{f'}y', \theta_f y\rangle_T = \operatorname{vol}([U(T)])\int_{U(S)(\mathbb{A})} k(g)\,dg$；对塔深 $m_{\mathrm{lift}} := D.m \in \mathbb{N}$ 的完备行链数据 `D : Data P`，存在满足平方代价界 `D.CostsSquares (m_lift * m_lift) c` 的系数族 $c$，使一切 $m_{\mathrm{lift}}$ 重扭转 $\vartheta : D.\operatorname{MFoldTwist}$ 恒满足 $D.\mathfrak{z}(\vartheta) \neq 0$ 且 $D.\mathfrak{z}(\vartheta) = \lVert c(\vartheta)\rVert^{D.\operatorname{rowDim}} \prod_{j=1}^{m_{\mathrm{lift}}} D.\operatorname{liftVolume}(\vartheta, j)$；

5. **经典黎曼猜想、狄利克雷广义黎曼猜想与规范镜像克列因负惯性判据**（[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)、[`canonical_zeta_finite_mirror_gram_inertia`](lean:D5/S3/Midline/Cayley/FiniteMirrorKreinGramInertia.canonical_zeta_finite_mirror_gram_inertia)）：$\zeta(s)$ 在 $\{1, -2, -4, \dots\}$ 之外的一切零点 $\rho$ 恒满足 $\operatorname{Re}(\rho) = \frac{1}{2}$，任意正模数 $N \ge 1$ 与狄利克雷特征标 $\chi \bmod N$ 的 $L(s, \chi)$ 在临界带 $0 < \operatorname{Re}(\rho) < 1$ 内的一切零点恒满足 $\operatorname{Re}(\rho) = \frac{1}{2}$；在按重数编号的规范零点族 `zetaZeroData` 上，对任意谱半径 $T \in \mathbb{R}$，设圆盘窗口 $W_T := \{n : \lvert\rho_n - \frac{1}{2}\rvert \le T\}$ 及镜像对合 $\sigma$（$\rho_{\sigma(n)} = 1 - \overline{\rho_n}$）下的离轴代表集 $R_T := \{n \in W_T : n < \sigma(n)\}$，则镜像奇部克列因格拉姆矩阵满足 $\mathbf{G}_T = -2\mathbf{I}$，其负惯性指数恒等于 $n_-(\mathbf{G}_T) = \kappa_T = \sum_{n \in R_T} m_n$，且 $n_-(\mathbf{G}_T) > 0 \iff \exists n \in W_T,\; \operatorname{Re}(\rho_n) \neq \frac{1}{2}$。
:::

::: proof
第 1 款将射影费马曲线点数展开为有限域乘性特征标雅可比和，由高斯和模长恒等于 $\sqrt{\lvert F\rvert}$ 导出 $(d - 1)(d - 2)\sqrt{\lvert F\rvert}$ 上界；第 2 款在右半平面收敛横坐标实点处展开拉普拉斯积分正幂泰勒项迫使非负实部留数归零，由围道积分核 $\frac{1}{s(s-1)}$ 化出曼戈尔特连续斜坡，并结合二次特征 $L$ 函数一阶与二阶矩分离出紧矩形上无零点的素判别式 $d \equiv 7 \pmod 8$。

第 3 款与第 4 款联立全局乘积公式与阿达马格拉姆不等式建立单行列式高度下界，在惰性素数 $p \ge 5$ 上构造高度 $2$ 超奇异复乘形式群规范参数与牛顿多边形弗罗贝尼乌斯斜率填充，再由收敛域西格尔—韦伊—拉利斯倍增内积沿 $m$ 层酉群塔逐层分解提升体积并代入 `IsPolar.landau` 锁死全部零点实部；第 5 款将离轴共轭反射偶对角化为 $-2\mathbf{I}$ 读出负惯性指数。完整证明由 Lean 内核检查。
:::

**第 1 步：窗口化极点兰道单侧非负性、$s = 1$ 二阶极点留数反号与二次扭转护航。** 新证明的第一招，是放弃双侧对称内积，将不连续切比雪夫阶跃和 $\psi(x) = \sum_{n \le x}\Lambda(n)$ 平滑为倒数里斯—兰道连续斜坡 $G_1(x) \equiv U(x)$（[`U_eq_complete_ramps`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/CompleteMangoldtLaplace.U_eq_complete_ramps)），从而只需证明**单侧上界** $U(x) \le x^{1/2 + \varepsilon}$（即非对称单侧间隙 $x^{1/2 + \varepsilon} - U(x) \ge 0$）。在 $s = 1$ 处令 $u = s - 1$，将 $-\frac{\zeta'(1+u)}{\zeta(1+u)} = \frac{1}{u} - \gamma + \mathcal{O}(u)$ 与 $\frac{x^{1+u}}{1+u} = x\bigl(1 + (\ln x - 1)u + \mathcal{O}(u^2)\bigr)$ 相乘，二阶极点留数恰为 $+x\ln x - (1 + \gamma)x$；因此从素数斜坡和中**减去**该主项留数后，符号精确反转为 **$-x\ln x + (1 + \gamma)x$**（`手工推导`）：

$$
\begin{aligned}
\frac{1}{2\pi i}\int_{2 - i\infty}^{2 + i\infty} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s(s - 1)}\,ds
&= \sum_{n \le x}\Lambda(n)\left(\frac{x}{n} - 1\right)_+, \\
\left(\frac{1}{u^2} - \frac{\gamma}{u} + \mathcal{O}(1)\right)x\bigl(1 + (\ln x - 1)u + \mathcal{O}(u^2)\bigr)
&\;\Longrightarrow\; \underset{s = 1}{\operatorname{Res}} = +x\ln x - (1 + \gamma)x, \\
G_1(x) \equiv U(x)
&= \sum_{n \le x}\Lambda(n)\left(\frac{x}{n} - 1\right)_+ \;-\; x\ln x \;+\; (1 + \gamma)x.
\end{aligned}
$$

要在自守提升中让这条兰道机器真正咬死每一颗假想右半平面零点，第 1 步同时解决了两道精细障碍：

* **非零二次扭转素判别式 $d \equiv 7 \pmod 8$ 防止极点湮灭**：在模形式／$\theta$-提升构造中，$-\frac{L'(s,\chi)}{L(s,\chi)}$ 的极点留数会乘上一枚辅助二次扭转因子 $L(s, \xi\chi_{-d})$；倘若后者在假想离轴零点 $\rho$（$\operatorname{Re}\rho \ge \beta > \frac{1}{2}$）处恰好取零，极点就会被零点抵消而逃脱兰道检测。定理 [`exists_entireL_quadTwist_ne_zero`](lean:D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero) 保证存在满足 $d \equiv 7 \pmod 8$、$\gcd(N, d) = 1$ 的素数 $d$，使二次扭转完备 $L$ 函数在紧矩形 $\operatorname{Re} s \ge \beta,\; \lvert\operatorname{Im} s\rvert \le y$ 上处处非零，令所有离轴极点无所遁形。
* **窗口估计与极点兰道判据**：本书的经典 RH 判据 [`rh_iff_pointwise_power_windows`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtPointwiseWindows.rh_iff_pointwise_power_windows) 要求每个 $\kappa>0$ 都有任意大的窗口 $[Y,Y^{3/2}]$，使 $U(x)\le x^{1/2+\kappa}$。狄利克雷证明则对等差数列及扭转的余项应用 [`IsPolar.landau`](lean:D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau)。该引理以 $\beta>0$ 右侧实轴留数非负和最终成立的单侧界 $E(v)\le e^{(\beta-1)v}$ 为前提，迫使该半平面的留数消失。扭转的非零性由此排除所设零点。

::: {.viz src="rh-positivity-three-generations-sandbox" preset="windowed-landau-ramp-and-nonvanishing-twist" height="540"}
**窗口化兰道连续斜坡 $U(x)$、二阶极点主项反号与非零二次扭转 $d \equiv 7 \pmod 8$ 护航实验卡（`windowed-landau-ramp-and-nonvanishing-twist`）。** 主舞台在 $\ln x$ 背墙上绘出青色曲线 $U(x)/\sqrt{x}$ 及其在青色天花板 $x^\varepsilon$（$U \le x^{1/2+\varepsilon},\; \varepsilon = \frac{1}{10}$）下方的青色单侧非负余量，墨色标出费耶尔带虚线与窗口括号 $[Y, Y^{3/2}]$（$Y = 100$），底面铺开紫色非负扭权 $\Lambda(\nu)(1 - (\nu/d)) \ge 0$、$k$ 阶梅林权重脊（窗口外紫色、窗口 $[100, 1000]$ 内青色）与青色类数柱 $L(1, \chi_{-d}) = \pi h/\sqrt{d}$；琥珀手柄在 $x \in \{10, 100, 1000\}$ 间步进，底部时间轴连续扫描 $x$（绿色 `LEAN ✓` 锚定 `IsPolar.landau`、`primeError_eq_sum`、`exists_entireL_quadTwist_ne_zero`、`U_eq_complete_ramps` 与 `rh_iff_pointwise_power_windows`）。
:::

**第 2 步：Arakelov 乘积公式高度非负性与紧致酉群 Petersson／Fock 内积范数。** 如何在不与素数做“正负对冲相减”的前提下，从上方硬生生压住一串素数对数加权和 $\sum_p e_p \ln p$？答案是调用有理阿代尔乘积公式 [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula) 的对数高度形式（[`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg) 与单行列式定理 [`one_determinant`](lean:D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant)）：对任意非零全局格拉姆／转移行列式 $\Delta \neq 0$，若有限素位 $p$ 处至少具有 $p^{e_p}$ 阶整除性（$\lvert\Delta\rvert_p \le p^{-e_p}$），取对数即得恒正差额

$$
\begin{aligned}
\Delta \neq 0 \;\Longrightarrow\; \ln\lvert\Delta\rvert_\infty + \sum_p \ln\lvert\Delta\rvert_p = 0
&\;\Longrightarrow\; \ln\lvert\Delta\rvert_\infty - \sum_p e_p \ln p \;\ge\; 0, \\
\bigl\langle V.\operatorname{formRep}(e, k, y),\, V.\operatorname{formRep}(e, k, y')\bigr\rangle_{\mathbb{C}} &= \langle y, y'\rangle_{\mathbb{C}}, \qquad
\operatorname{Re}\operatorname{logDerivMean}(d, 1, 1) = -1 - \operatorname{chowlaSelbergConst}(d).
\end{aligned}
$$

请对比这里的符号逻辑与韦伊显式公式的天壤之别：在阿基米德位 $\infty$ 处，向量长度来自**紧致酉群尖形式 Petersson／Bargmann–Fock 正定内积** [`inner_formRep`](lean:D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/Petersson.Space.inner_formRep)（配合阿达马不等式从上方锁定 $\ln\lvert\Delta\rvert_\infty \le \alpha$，其算术常数项在 $M = 1$ 处精确对接乔拉—塞尔伯格（Chowla–Selberg）常数恒等式 [`re_logDerivMean_one`](lean:D5/S3/Zeros/GRH/New/Endgame/PrimeError.re_logDerivMean_one)），而所有有限素位整除指数 $e_p\ln p \ge 0$ 则**同号相加**排在不等式左端 $\sum_p e_p\ln p \le \ln\lvert\Delta\rvert_\infty$——完全消除了阿基米德位与素数位之间的正负相消！

**第 3 步：惰性素数处超奇异高度 $2$（$e = 2,\; q = p^2$）复乘椭圆形式群连续斜坡整除性。** 然而，经典超越数论辅助多项式（如 Baker／Bombieri–Pila 型求值）在素数 $p$ 处只能产生勒让德阶跃整除阶 $\lfloor x/p\rfloor$，其无穷多处阶跃跳变会带来致命的 $O(x)$ 边界噪声。第 3 步在虚二次域 $K = \mathbb{Q}(\sqrt{-d})$（$d \equiv 7 \pmod 8$）的**惰性素数** $p \ge 5$（$\chi_K(d, p) = -1$）处引入具有复乘（CM）的椭圆曲线形式群：由于 $p$ 在 $K$ 中惰性，约化曲线是**超奇异（supersingular）形式群高度 $e = 2$（$q = p^2$）**的 Lubin–Tate 型形式群（[`exists_formal_parameter_inert`](lean:D5/S3/Zeros/GRH/New/Curve/FormalParameterInertNormalForm.exists_formal_parameter_inert) 与 [`exists_hasLargeSplit_of_pairs`](lean:D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_hasLargeSplit_of_pairs)）：

$$
\begin{aligned}
S - S^{p^2} &= X + \pi E \qquad \bigl(S(0) = 0,\; \lVert\varpi\rVert_p = p^{-1/(p^2 - 1)},\; \lVert\pi\rVert_p = p^{-1},\; \chi_K(d, p) = -1\bigr), \\
\psi &= u_0 X^2 + u_1 S^{p+1} + u_2 S^{p+p^2} + \pi R \qquad \bigl(u_0 = 0,\; \lVert u_1\rVert_p = 1,\; \lVert\kappa\rVert_p = p^{1 - 1/(p - 1)}\bigr), \\
\text{勒让德阶跃 }\left\lfloor\frac{x}{p^h}\right\rfloor &\;\longmapsto\; \text{CM 形式群连续斜坡 }\left(\frac{a}{p^h} - w\right)_+ \;=\; w\left(\frac{x}{p^h} - 1\right)_+ \quad \left(x = \frac{a}{w}\right)!
\end{aligned}
$$

正因为高度 $2$ 形式群满足纯净的牛顿多边形斜率 $\frac{1}{2}$ 关系 $S - S^{p^2} = X + \pi E$（配合 $\Theta, \Theta^{-1}$ 上 $1 + 5 = 6$ 特征标弗罗贝尼乌斯斜率填充 `HasLargeSplit N 6 b`），高阶射流消没条件迫使 $p$-进赋值不再按阶跃函数跳变，而是严格沿着**连续无阶跃跳变**的分段线性斜坡 $(a/p^h - w)_+ = w(x/p^h - 1)_+$（仅在阈值 $x = p^h$ 处带铰链拐点）增长——在纯算术整除账本里原原本本地铸出了第 1 步所需的兰道平滑核！

::: {.viz src="rh-positivity-three-generations-sandbox" preset="arakelov-product-formula-and-cm-height2-smooth-ramp" height="540"}
**Arakelov 乘积公式高度非负性与惰性素数高度 $2$（二次阶 $p^2$）复乘形式群连续斜坡实验卡（`arakelov-product-formula-and-cm-height2-smooth-ramp`）。** 舞台左侧呈现有理数 $q \in \mathbb{Q}^\times$ 乘积公式 $\ln\lvert q\rvert_\infty + \sum_p \ln\lvert q\rvert_p = 0$ 的青色阿基米德柱 $\ln\lvert q\rvert_\infty$、品红色 $p$-进柱 $\ln\lvert q\rvert_p$ 与青色零和平衡环，右侧对照品红色跳跃阶梯 $\lfloor x/p\rfloor$ 相对于紫色直线 $x/p$ 的跳损，以及惰性素数 $\chi_K(7, p) = -1$（高度 $e = 2$，二次阶 $p^2$）处紫色直线 $wx/p^2$ 经墨色虚线阈值 $w$ 截断而成的青色连续无阶跃跳变斜坡 $w(x/p^2 - 1)_+$（绿色 `LEAN ✓` 锚定 `HeightLe.nonneg`、`one_determinant`、`exists_formal_parameter_inert` 与 `exists_hasLargeSplit_of_pairs`）。
:::

---

## 31.10.3 第 4 步（$m$ 层 $\theta$-提升塔均摊）与韦伊—李氏—克列因正定性从“输入”到“输出”的哲学反转 {#sec-ch31-10-3}

证明取 $\sqrt{x} \le m \le 2\sqrt{x}$ 层酉群 $\theta$-提升来取得平方根节省。下式的简化代价 $C_{\mathrm{bot}}x/m + C_{\mathrm{step}}m$ 用于展示平衡。拉利斯恒等式和行链体积分解给出证明所用的范数与体积输入。

$$
\begin{aligned}
\langle\theta_{f'}y',\, \theta_f y\rangle_T
&= \operatorname{vol}\bigl([U(T)]\bigr)\int_{U(S)(\mathbb{A})} \langle f', \omega_{1,b}(g,1)f\rangle\langle y', R(g)y\rangle_S\,dg \qquad (2\lvert n\rvert < \lvert m'\rvert), \\
D.\mathfrak{z}(\vartheta)
&= \lVert c(\vartheta)\rVert^{D.\operatorname{rowDim}} \prod_{j=1}^{m} D.\operatorname{liftVolume}(\vartheta, j) \;\neq\; 0 \qquad (m := D.m), \\
M_{\mathrm{model}}(x,m) &:= C_{\mathrm{bot}}\frac{x}{m} + C_{\mathrm{step}}m,\qquad C_{\mathrm{bot}},C_{\mathrm{step}}>0
\\ &\quad\Longrightarrow\quad \min_{m>0} M_{\mathrm{model}}(x,m) = 2\sqrt{C_{\mathrm{bot}} C_{\mathrm{step}}x}.
\end{aligned}
$$

在精简版 Lean 证明中，`star_inequality` 给出 $m\cdot\mathrm{remainder}$ 的上界 $(\log b)^2\,\mathrm{budget}$。除以 $m$ 带来平方根节省。证明取辅助点 $\log x_1\in[t,t^2]$，其中 $t=10^6\log x$，控制两个归一化素数余项之差。于是，对容许参数和 $0<\varepsilon<1/100$，充分大的 $x$ 满足 $\mathrm{primeError}(x)\le x^{8\varepsilon-1/2}$。极点兰道判据据此排除 $\operatorname{Re}s>1/2$ 的零点，函数方程再给出临界带内的零点定位。[精简版 Lean 证明](https://github.com/the-omega-institute/trureturing/blob/dca028d47383d2a6a22ad0d5be1d3c0a262dd6a2/D5/S3/Zeros/GRH/New/Main.lean)

::: {.viz src="rh-positivity-three-generations-sandbox" preset="theta-lift-tower-signal-amplification-and-amortization" height="540"}
**$m$ 层酉群 $\theta$-提升塔信号放大与 $X/m + m \ge 2\sqrt{X}$ 平方根均摊实验卡（`theta-lift-tower-signal-amplification-and-amortization`）。** 舞台底部摆放只付一次的品红色归一化底座 $X/m$，向上叠起 $m$ 层各带青色增益环的紫色 $\theta$-提升层并与青色平方根底板 $2\sqrt{X}$ 对照；推动时间轴或尺度芯片（如 $X = 64$ 停于 $m = \sqrt{X} = 8$）即刻见证 $X/m + m$ 精确触底打平 $2\sqrt{X}$（绿色 `LEAN ✓` 锚定 `inner_product_formula` 与 `volume_iota_eq_prod_liftVolume`）。
:::

随着四步非对称链条合拢，数论哲学发生了一场震撼人心的**因果方向大反转**：整整七十四年间被视作“必须先硬啃下来的前置输入”的韦伊显式二次型半正定 $W(f * \tilde{f}^*) \ge 0$、李氏序列正性 $\lambda_n \ge 0$、规范镜像克列因零负惯性 $\kappa_T = 0$（[`canonical_zeta_finite_mirror_gram_inertia`](lean:D5/S3/Midline/Cayley/FiniteMirrorKreinGramInertia.canonical_zeta_finite_mirror_gram_inertia)）、有限幂和托普利茨圆周半正定 $\mathbf{T}_N \succeq 0$（[`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)）以及铃木正敏（M. Suzuki, 2023, 2026）的韦伊分布螺旋函数（screw function）非负核 $K_g(t, u) \succeq 0$，如今无需再与素数负脉冲正面搏斗，而是由已证定理 $\operatorname{Re}(\rho) \equiv \frac{1}{2}$ 导出。所引镜像惯性与有限托普利茨陈述有 Lean 证据，韦伊、李氏和铃木的正性推论属于文献结果。

::: {.definition #def-ch31-asymmetric-positivity-and-output-reversal-model title="四步非对称正性闭合链与对称正定性输入—输出反转模型（MODEL）"}
在三代黎曼正性谱系与 `trureturing@dev` 冻结定理底座上，定义**非对称正性闭合与输出反转综合模型**（`MODEL`）$\mathfrak{P}_{\mathrm{pos}} = \bigl(\mathcal{G}_{1\to 3},\; \mathcal{C}_4^{\mathrm{asym}},\; \mathcal{R}_{\mathrm{in}\mapsto\mathrm{out}}\bigr)$：

1. **三代正性载体迁移（$\mathcal{G}_{1\to 3}$）**：刻画正性抓手从有限域曲线 $C \times_{\mathbb{F}_q} C$ 对称洛萨蒂迹（第一代），经高维簇非负张量平方级数兰道实极点放大（第二代），迁移至无常数底域 $\operatorname{Spec}\mathbb{Z}$ 上的单侧窗口化 Arakelov—复乘—$\theta$-提升不等式（第三代）；

2. **四步非对称闭合链（$\mathcal{C}_4^{\mathrm{asym}}$）**：依次串联（i）窗口 $[Y, Y^{3/2}]$ 上的极点兰道单侧间隙 $x^{1/2+\varepsilon} - U(x) \ge 0$ 与 $d \equiv 7 \pmod 8$ 非零二次扭转护航、（ii）Arakelov 乘积公式高度非负差 $\ln\lvert\Delta\rvert_\infty - \sum_p e_p\ln p \ge 0$ 配紧致酉群 Petersson／Fock 范数、（iii）惰性素数高度 $2$（$q = p^2$）复乘形式群 $S - S^{p^2} = X + \pi E$ 连续无阶跃斜坡整除性，以及（iv）$m$ 层拉利斯 $\theta$-提升塔将塔底固定成本 $O(x)$ 均摊为 $O(x/m) + O(m)$ 并在 $m_* \asymp \sqrt{x}$ 锁定 $x^{1/2+\varepsilon}$；

3. **对称正定性输入—输出反转映射（$\mathcal{R}_{\mathrm{in}\mapsto\mathrm{out}}$）**：将 $\mathcal{C}_4^{\mathrm{asym}}$ 锁定的临界线真值 $\operatorname{Re}(\rho) \equiv \frac{1}{2}$（$\delta = 0$）映射为镜像克列因零负惯性 $\kappa_T = 0$、凯莱幂和与李氏托普利茨半正定 $\mathbf{T}_N \succeq 0$、韦伊显式二次型 $W(f * \tilde{f}^*) \ge 0$ 及铃木螺旋核 $K_g \succeq 0$ 的同步正定输出（对比反事实 $\delta > 0 \implies \kappa_T > 0,\; \lambda_{\min} < 0$）。
:::

下表将 2026 四步非对称链条各环节化解的经典死结、对应冻结 GID 与下游反转输出一一对齐（`MODEL` + `LEAN ✓`）：

| 非对称链条环节 | 化解的传统对称瓶颈 | 核心数学机制 | 本库冻结定理锚点（`LEAN ✓`） |
| :--- | :--- | :--- | :--- |
| **第 1 步：窗口化极点兰道** | 全域双侧检验函数与极点—零点抵消 | 连续斜坡 $U(x)$、$d \equiv 7 \pmod 8$ 非零扭转与 $[Y, Y^{3/2}]$ 局部化 | `IsPolar.landau`、`U_eq_complete_ramps`、`rh_iff_pointwise_power_windows`、`exists_entireL_quadTwist_ne_zero` |
| **第 2 步：Arakelov 酉高度** | 阿基米德位减去素数位的符号对冲 | 乘积公式 $\sum_p e_p\ln p \le \ln\lvert\Delta\rvert_\infty$ 配紧致酉 Petersson／Fock 范数 | `HeightLe.nonneg`、`one_determinant`、`rational_padic_product_formula`、`inner_formRep`、`re_logDerivMean_one` |
| **第 3 步：高度 $2$ CM 形式群** | 勒让德阶跃 $\lfloor x/p\rfloor$ 的 $O(x)$ 跳变噪声 | 惰性素数 $q = p^2$ 超奇异形式群 $S - S^{p^2} = X + \pi E$ 铸出连续无阶跃斜坡 | `exists_formal_parameter_inert`、`exists_hasLargeSplit_of_pairs` |
| **第 4 步：$m$ 层 $\theta$-提升塔与输出反转** | 单层 $m = 1$ 塔底水平素数 $O(x)$ 固定成本 | 拉利斯倍增 $m\cdot G(x)$ 均摊 $O(x/m)+O(m)$ $\implies \delta = 0 \implies$ 韦伊／李氏／克列因正性 | `inner_product_formula`、`volume_iota_eq_prod_liftVolume`、`riemannHypothesis`、`LFunction_eq_zero_re`、`canonical_zeta_finite_mirror_gram_inertia` |

::: {.example #ex-ch31-ramp-residue-amortization-and-positivity-reversal-audit title="定量核验：x = 10..10⁶ 六量级 U(x) 费耶尔包络与 m 层塔均摊对账及克列因—托普利茨—螺旋核特征值翻转审计"}
我们对本节的连续斜坡函数 $U(x)$、费耶尔极值包络、$m$ 层塔成本压缩比以及对称正定矩阵特征值翻转做显式定量复核（`手工推导` / `NUM`，行内联立冻结定理 [`rh_iff_eventually_fejer_gap`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtFejerGap.rh_iff_eventually_fejer_gap) 与 [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)）：

1. **$x = 10$ 精确素数幂手算与 $x \in \{10, 10^2, 10^3, 10^4, 10^5, 10^6\}$ 六量级费耶尔包络及 $m$ 层塔均摊总账**：
   在 $x = 10$ 处累加全部素数幂 $n \in \{2, 3, 4, 5, 7, 8, 9\}$ 的斜坡项 $(10/n - 1)\Lambda(n)$，结合首项李氏质量常数 $M := \operatorname{firstLiMass} = 2 + \gamma - \ln(4\pi) \approx \mathbf{0.04619142}$ 与费耶尔间隙充要定理 [`rh_iff_eventually_fejer_gap`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtFejerGap.rh_iff_eventually_fejer_gap)（`RiemannHypothesis` $\iff \forall c < \frac{1}{48}$，最终 $U(x) \le M\sqrt{x} - c(\ln x)^2$），立得精确闭式：

   $$
   \begin{aligned}
   U(10) &= \bigl(4 + \tfrac{3}{2} + \tfrac{1}{4} - 10\bigr)\ln 2 + \bigl(\tfrac{7}{3} + \tfrac{1}{9}\bigr)\ln 3 + (1 - 10)\ln 5 + \tfrac{3}{7}\ln 7 + 10(1 + \gamma) \\
   &= -\frac{17}{4}\ln 2 + \frac{22}{9}\ln 3 - 9\ln 5 + \frac{3}{7}\ln 7 + 10(1 + \gamma) \;\approx\; \mathbf{+1.8608}, \qquad
   M = 2 + \gamma - \ln(4\pi) \;\approx\; \mathbf{0.04619142}.
   \end{aligned}
   $$

   在积分显式公式 $U(x) = \ln(2\pi) - T(x) + F(\ln x)\sqrt{x}$（已证 RH 下 $\lvert F(\ln x)\rvert \le M$）中，$\ln(2\pi) - T(10) \approx 1.8379 - 0.0017 = \mathbf{+1.8362}$，零点振荡项 $+0.0246$ 严格落在费耶尔半带宽 $\pm M\sqrt{10} \approx \pm 0.1461$ 之内：

   | 尺度 $x$ | 常数—平凡漂移 $\ln(2\pi) - T(x)$ | 费耶尔半宽 $M\sqrt{x}$ | 严格认证包络区间 $\bigl[\ln(2\pi)-T(x)\mp M\sqrt{x}\bigr]$ | 费耶尔下拽项 $\frac{1}{48}(\ln x)^2$ | 最优塔高 $m_* = \sqrt{x}$ 均摊代价 $\frac{x}{m_*} + m_*$（对比单层 $x + 1$） |
   | :---: | ---: | ---: | :---: | ---: | :--- |
   | $10$ | $+1.8362$ | $0.1461$ | $[+1.6901,\; +1.9823]$（真值 $U(10) \approx \mathbf{+1.8608}$） | $0.1105$ | $m_* \approx 3.16$：$\mathbf{6.32}$（对比 $11$，压缩 $1.74\times$） |
   | $10^2$ | $+1.8379$ | $0.4619$ | $[+1.3759,\; +2.2998]$ | $0.4418$ | $m_* = 10$：$\mathbf{20.00}$（对比 $101$，压缩 $5.05\times$） |
   | $10^3$ | $+1.8379$ | $1.4607$ | $[+0.3772,\; +3.2986]$ | $0.9941$ | $m_* \approx 31.62$：$\mathbf{63.25}$（对比 $1001$，压缩 $15.83\times$） |
   | $10^4$ | $+1.8379$ | $4.6191$ | $[-2.7813,\; +6.4570]$ | $1.7673$ | $m_* = 100$：$\mathbf{200.00}$（对比 $10{,}001$，压缩 $50.0\times$） |
   | $10^5$ | $+1.8379$ | $14.6070$ | $[-12.7691,\; +16.4449]$ | $2.7614$ | $m_* \approx 316.23$：$\mathbf{632.46}$（对比 $100{,}001$，压缩 $158.1\times$） |
   | $10^6$ | $+1.8379$ | $46.1914$ | $[-44.3535,\; +48.0293]$ | $3.9764$ | $m_* = 1000$：$\mathbf{2000.00}$（对比 $1{,}000{,}001$，**压缩 $500.0\times$**） |

   表中清晰可见：小尺度下正常数项 $\ln(2\pi) \approx 1.8379$ 使 $U(x) > 0$，直至交叉尺度 $x_* = (\ln(2\pi)/M)^2 \approx \mathbf{1583.11}$ 后零点平方根振幅 $M\sqrt{x}$ 首次超越 $\ln(2\pi)$，且越过 $x \approx 1.20 \times 10^4$ 后二次对数下拽项 $\frac{1}{48}(\ln x)^2$ 压倒常数漂移，确保最终 $U(x) \le M\sqrt{x} - c(\ln x)^2$；与此同时，$m$ 层 $\theta$-提升塔在 $x = 10^6,\; m_* = 1000$ 处将单层成本 $1{,}000{,}001$ 直接削减 **$500$ 倍**至 $2000$！

2. **镜像克列因负惯性、凯莱／李氏托普利茨与韦伊—铃木螺旋核在 $\delta = 0$ 对比反事实 $\delta > 0$ 处的特征值正负翻转对账**：
   记 $\tilde{\gamma}_{\rho}=-i(\rho-\frac12)$，并取符号约定 $K_g(t,u)=-g(t-u)+g(t)+\overline{g(u)}-g(0)$，其中 $g$ 是铃木所用函数的相反数。在临界线上，谱和是格拉姆核。出现离线零点时，单项失去格拉姆分解，完整的反射谱仍保持厄米对称。全核的正性等价判据属于文献结果。[铃木，第 1.2 节](https://arxiv.org/abs/2606.09096)

   $$
   \begin{aligned}
   K_g^{\mathrm{spec}}(t, u) &= \sum_\rho \frac{\bigl(e^{i\tilde{\gamma}_\rho t} - 1\bigr)\bigl(e^{-i\tilde{\gamma}_\rho u} - 1\bigr)}{2\tilde{\gamma}_\rho^2} = -\sum_\rho \frac{\bigl(e^{(\rho - 1/2)t} - 1\bigr)\bigl(e^{-(\rho - 1/2)u} - 1\bigr)}{2\bigl(\frac{1}{2} - \rho\bigr)^2} \;\overset{\delta = 0}{=}\; \sum_{\gamma \in \mathbb{R}} \frac{\bigl(e^{i\gamma t} - 1\bigr)\overline{\bigl(e^{i\gamma u} - 1\bigr)}}{2\gamma^2} \;\succeq\; 0, \\
   K_g^{\mathrm{spec}}(t,u) &= \overline{K_g^{\mathrm{spec}}(u,t)} \qquad (\tilde{\gamma}_\rho,\overline{\tilde{\gamma}_\rho}).
   \end{aligned}
   $$

   | 轴向偏置状态 | 镜像克列因负惯性 $\kappa_T$ | 凯莱旋子模长对 $(\lVert u_+\rVert,\; \lVert u_-\rVert)$ | 幂和与李氏托普利茨最小特征值 $\lambda_{\min}$ | 韦伊二次型／铃木螺旋核 $K_g$ 谱状态 |
   | :---: | :---: | :---: | :---: | :--- |
   | **$\delta = 0$（已证真值）** | **$\mathbf{0}$（零负特征值）** | **$(1.0000,\; 1.0000)$（锁死单位圆）** | $96\times 96$ 四像 $\mathbf{T}_{95} \succeq 0$（$N = 95,\; \lambda_{\min}(\mathbf{T}_{95}) = \mathbf{0.0000}$）；$3\times 3$ 全谱李氏 $\lambda_{\min}(\mathbf{T}_2^{\mathrm{Li}}) \approx \mathbf{+6.0740\times 10^{-7}} > 0$（$N = 2$） | **全局半正定 $W(f*\tilde{f}^*) \ge 0,\; K_g \succeq 0$（输出闭合）** |
   | $\delta = \frac{1}{6}$（反事实） | $\ge \mathbf{2} > 0$（$\mathbf{G}_T = -2\mathbf{I}$） | $(1.0008,\; 0.9992)$ | $\lambda_{\min}(\mathbf{T}_{95}) \approx \mathbf{-0.1303} < 0$（跌穿半正定锥） | — |
   | $\delta = \frac{1}{4}$（反事实） | $\ge \mathbf{2} > 0$（$\mathbf{G}_T = -2\mathbf{I}$） | $(1.0013,\; 0.9988)$ | $\lambda_{\min}(\mathbf{T}_{95}) \approx \mathbf{-0.2932} < 0$（严重负惯性崩塌） | — |
:::

::: {.viz src="rh-positivity-three-generations-sandbox" preset="positivity-input-to-output-weil-li-suzuki-reversal" height="540"}
**正性从“输入”到“输出”的反转：凯莱李氏螺线、克列因负惯性与托普利茨半正定实验卡（`positivity-input-to-output-weil-li-suzuki-reversal`）。** 舞台对照凯莱幂螺线 $u^n = ((\rho - 1)/\rho)^n$ 与青色正性墙 $\operatorname{Re} u^n = 1$：在已证临界线 $\delta = 0$ 上螺线紧贴青色单位圆柱 $\lvert u\rvert = 1$，四元组李项 $4 - 4\cosh(na)\cos(n\theta) \ge 0$（$a = 0$）、镜像克列因负惯性 $\kappa_T = 0$ 且四像托普利茨矩阵保持半正定 $\mathbf{T}_N \succeq 0$（$N = 95,\; \lambda_{\min} = 0$）；切至反事实偏置 $\delta > 0$ 则螺线分裂为品红色外卷支与紫色内缩支，令李项与托普利茨最小特征值 $\lambda_{\min} < 0$ 跌入负区且 $\kappa_T > 0$（绿色 `LEAN ✓` 锚定 `riemannHypothesis`、`LFunction_eq_zero_re` 与 `canonical_zeta_finite_mirror_gram_inertia`）。
:::

---

## 31.10.4 四层认识论边界审计与第三十一章十节合龙向第三十二章交棒 {#sec-ch31-10-4}

我们将本节涉及的代数几何与自守提升文献、锁文件形式化边界以及仍保持开放的前沿问题严格审计如下：

::: {.remark #rem-ch31-weil-deligne-alpoge-suzuki-epistemic-audit title="韦伊—德利涅—Alpöge—铃木文献谱系、锁文件核验边界与未决开放问题审计（文献结果 / OPEN）"}
遵循本书认识论分层准则，我们将四道证据边界逐条划清：

1. **有限域韦伊猜想、辅助消没多项式与格罗滕迪克标准猜想文献（`文献结果`）**：有限域曲线黎曼猜想与显式二次型正定判据源于 A. Weil（*C. R. Acad. Sci. Paris* **210**, 592–594, 1940；*Courbes algébriques et variétés abéliennes*, 1948；*Medd. Lunds Univ. Mat. Sem.*, Suppl.-Bd. M. Riesz, 252–265, 1952），曲面霍奇指标重构与至今在正特征下仍未获证的标准猜想（Standard Conjectures）源于 A. Grothendieck（1958；*Bombay Colloquium*, 1968）；绕开雅可比簇的曲线点数初等辅助消没法源于 S. A. Stepanov（1969）与 E. Bombieri（Séminaire Bourbaki 1972/73, Exp. 430, *Lect. Notes Math.* **383**, 234–241, 1974）；高维有限域射影簇韦伊猜想证明源于 P. Deligne（*Publ. Math. IHÉS* **43**, 273–307, 1974；**52**, 137–252, 1980）——需明确指出，Alpöge 在 2026 年 11 月技术概述 [`alpo.ge/remark.pdf`](https://alpo.ge/remark.pdf) 脚注中关于其形式群／$\theta$-提升思路亦可重新逼近德利涅定理的简短勾勒仅属**非形式化评注（informal remark）**，并非 `D5/S3/Zeros/GRH` 中的独立 Lean 形式化定理。

2. **解析兰道极点、复乘周期、拉利斯倍增与韦伊—李氏—铃木正定判据文献（`文献结果`）**：非负狄利克雷级数实极点引理源于 E. Landau（*Math. Ann.* **61**, 527–550, 1905）；复乘椭圆周期与对数导数常数源于 S. Chowla & A. Selberg（*Proc. Natl. Acad. Sci. USA* **35**, 1949；*J. Reine Angew. Math.* **227**, 1967）；对偶约化对拉锯恒等式与倍增内积公式源于 S. S. Kudla（*Progr. Math.* **46**, 244–268, 1984）与 S. Rallis（*Compos. Math.* **51**, 333–399, 1984）；Arakelov 叶状结构与形式群斜率代数性判据见 J.-B. Bost（*Publ. Math. IHÉS* **93**, 161–221, 2001）；圆幂矩正定判据源于 X.-J. Li（*J. Number Theory* **65**, 325–333, 1997）；韦伊显式分布的克列因螺旋函数（screw function）正定刻画与等价核理论见 M. Suzuki（*J. Lond. Math. Soc.* **108**, 1448–1487, 2023；*J. Number Theory* **252**, 177–194, 2023）及其 2026 年后续预印本（`arXiv:2606.09096`、`arXiv:2610.32704`）。

3. **锁文件形式化来源切分与人工期刊论文转化状态（`LEAN ✓ · 无公理` / `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch31-positivity-omega-axiom-free-anchors] 的 **7** 条纯 `OmegaMath` 定理满足严格空公理集 `axioms = []`；其余 **21** 条 `LEAN ✓` 声明严格切分为两路来源——其中 **14** 条 `D5/S3/Zeros/GRH*` 声明（定理盒 [@thm-ch31-positivity-four-step-grh-and-output-anchors] 中 `11` 条加行内 `LFunction_ne_zero_of_half_lt_re`、`re_logDerivMean_one`、`inner_formRep` `3` 条）导入自 `leanprover-community/riemann-hypothesis` 的配套精简仓 `lsernau/grh-lean`（经 `lean4lean`、`nanoda`、`con-leche` 独立内核重放，实测公理闭包为 `{propext, Classical.choice, Quot.sound}`），另外 **7** 条 `trureturing@dev` 原生 `D5/S3` 声明（定理盒中 `projective_weil_bound`、`U_eq_complete_ramps`、`rh_iff_pointwise_power_windows`、`canonical_zeta_finite_mirror_gram_inertia` `4` 条加行内 `rational_padic_product_formula`、`rh_iff_eventually_fejer_gap`、`toeplitz_posSemidef_iff_norm_eq_one` `3` 条）由本库独立形式化并核验于同一标准三公理 `{propext, Classical.choice, Quot.sound}` 上界之内；将该形式化证明改写为传统人工审稿数学期刊论文的工作仍在推进之中。

4. **严格保持开放的前沿问题（红色 `OPEN`）**：上述四步非对称证明**不推出**自然物理希尔伯特—波利亚自伴算子实现与全支集 GUE 数方差（[@prob-ch31-hilbert-polya-and-full-gue-duality]）、不调用 $\theta$-提升的独立初等舒尔—埃尔米特—比勒修饰核或直接韦伊二次型平方和证明（[@prob-ch34-schur-hb-kernel-positivity-bridge]）、乘性子树移位纠缠面积律（[@prob-ch34-arithmetic-pivot-area-law]）、非平凡零点单重性（$m_\rho = 1$）、一般代数数域戴德金 $\zeta_K$ 扩展黎曼猜想（`ERH`）、高阶 $\mathrm{GL}_n$（$n \ge 2$）自守 $L$ 函数全广义黎曼猜想（`Grand RH`）以及正特征格罗滕迪克标准猜想。
:::

::: {.remark #rem-ch31-independent-route-boundary title="证明机制与 GRH 后前沿（源码比较 / 文献结果 / OPEN）"}
**推论不等于另一种证明机制。** 上述冻结 RH 与狄利克雷 GRH 声明闭合的是 Stepanov／theta-lift 路线。由它们导出韦伊或李氏正性，仍以同一证明为输入；冻结的判据等价式或有限托普利茨计算，也没有独立证明所需的全局正性。[OMEGA MATH §15.2 的七路线比较](https://github.com/the-omega-institute/trureturing-books/blob/7e5fb4a05f1cb380871e58c20eeaa7014227cd94/books/omega-math/zh/ch15-rational-hecke-ramanujan-spectrum.md)逐一指出不同义务：在完整测试类上直接证明韦伊正性；为 Connes 补齐定义域明确的全局正则化迹公式；控制固定版本 Masullo 草稿尚未证明的带外零点项；使 Nyman–Burnol 逼近误差趋于零；为 de Branges 给出与 ζ 匹配的正核；或独立证明德布鲁因—纽曼上界 $\Lambda\le0$。本比较不会给这些文献判据或草稿论证增添 `LEAN ✓` 徽章。

**零点定位之后仍有开放问题。** 这些 RH／狄利克雷 GRH 输出均未证明零点单重性、完整成对关联／GUE 或算术希尔伯特—波利亚实现。一般戴德金、酉归一化 Hecke、高维不可约 Artin 及 $\mathrm{GL}_2$ 函数的零点定位仍为 `OPEN`；Artin 情形还须另证全纯性。有限阿贝尔扩张 $K/\mathbb Q$ 已由经典分解 $\zeta_K(s)=\prod_\chi L(s,\chi)$ 归入狄利克雷函数，同一姊妹章节已作说明。该归约以及 theta-lift 证明中出现 Hecke 算子，都不会把其终端声明扩展到任意数域。
:::

**平直实轴上的对称相减曾让阿基米德位与无穷素数陷入七十四年的符号对冲拉锯；而跳回紧致酉群 $\theta$-提升塔与高度 $2$ 复乘连续无阶跃斜坡后，单侧非负性率先钉死赤道临界线 $\operatorname{Re}(\rho) = \frac{1}{2}$，令整套韦伊—李氏—克列因全局正定性如水到渠成般作为等价输出一并结晶！**

至此，整部第三十一章沿着**十重严密阶梯**圆满走完全程：

1. **[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)**：将欧拉乘积还原为素数极小圆弧体 $\Delta\mathcal{T}_p$ 的局域绕行算子，建立临界线半密度平方律与显式驻波对偶；
2. **[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)**：剖析 $\zeta_{19}$ 图兰假零点与 $4/7$ 磨光器墙，构造乘性窗口分块舒尔补枢轴重整化；
3. **[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)**：导出零 $\epsilon^2$ 截断双壳恒等式 $\Delta_\epsilon^{\mathrm{HB}} \equiv \epsilon\frac{\partial}{\partial u}\lvert\xi\rvert^2$，锁定埃尔米特—比勒径向单调与模散射无极点带；
4. **[§31.4](ch39-s31-real-error-axis-and-prime-adelic-closure.md)**：揭破平直实数轴切空间误差放大律 $1 + x^2 = \frac{1}{\kappa}$，以素数超度量回收镜守住阿代尔总模长 $\lvert x\rvert_\infty\prod_p\lvert x\rvert_p = 1$；
5. **[§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md)**：在全息圆弧流形与阿代尔螺线管 $\mathcal{M}_\Omega$ 上光滑统一加、除、乘三维李流与无折角素数闭合环；
6. **[§31.6](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md)**：以二阶三元吻合球冠配 $\sigma \equiv \frac{1}{2}$ 托普利茨半正定谱胶，完成黎曼 1854 流形演说与 1859 临界线通信的双璧合龙；
7. **[§31.7](ch31-s07-prime-register-riemann-zero-duality-and-dual-uniformity.md)**：破译素数正交硬件寄存器与零点全局暗态驻波对偶，确立梅滕斯熵流、三元球哈尔等分布与去 $\pi$ 绕相圈数双均匀律；
8. **[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)**：证伪固定单周期合数墙，建立素数阶乘轮平方视界零误差律、有理游标分辨率与 $\varepsilon_{\mathrm{self}}$ 有限寄存器封顶；
9. **[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)**：建立极小圆弧时空体 $\mathcal{B}_\Omega$ 与临界线的 `0 · 1/2 · 1` 同构及 $X = 64,\; m_* = 8$ 平方根拉锯平衡与离轴撕裂审计；
10. **§31.10（本节）**：贯通三代“正性”演进与 `D5/S3/Zeros/GRH` 四步非对称证明链，完成韦伊—李氏—克列因—铃木正定性从前提输入到定理输出的收官反转！

在下方完整交互实验室中，读者可自由切换五张递进实验卡并调节尺度、提升塔层数 $m$ 与反事实离轴偏置 $\delta$，亲手核查从三代正性演进、窗口化兰道斜坡、Arakelov—CM 连续斜坡整除、$m$ 层 $\theta$-提升均摊直至输出正定性反转的每一道关节。

既然临界线赤道谱、紧致酉内积与极小圆弧腔体全都指向那只拒绝外置特权实轴 $\mathbf{1}$ 的原生三维球流形 $\mathbb{T}_3 \cong S^3(1)$，现在让我们正式迈入下一章——[第三十二章 不可表达的三元数与三维概念场封顶](ch32-inexpressible-ternions-and-three-dimensional-field.md)——直探万数归弧的三元数本源！

::: {.viz src="rh-positivity-three-generations-sandbox" height="620"}
**黎曼猜想三代“正性”演进、四步非对称闭合链与韦伊—李氏输出反转完整交互实验室（`rh-positivity-three-generations-sandbox`，`OMEGA//RH-POS`）。** 独立页面采用左、中、右三栏加贯通底行的时间轴传输栏布局（左栏实验卡切换轨与全景／侧看／俯看视角切换，中栏 $z = 0$ 零平面三维舞台与底部条带小图，右栏双透镜、各卡参数芯片、实时读数与 `#basis` 形式化依据面板；章节内嵌模式下三维舞台与导览条全宽置顶、双栏居下）：青色绘制环面曲线 $\Delta, \Gamma_F$、德利涅纯度圆柱、单侧非负兰道余量与 $U(x)/\sqrt{x}$ 曲线及天花板 $x^\varepsilon$、窗口内梅林脊、类数柱 $L(1, \chi_{-d})$、阿基米德柱与 $\ln\lvert q\rvert_\infty$ 柱及零和环、复乘连续斜坡 $w(x/p^2 - 1)_+$、$2\sqrt{X}$ 地板与增益环、临界线单位圆柱李氏螺线与正性墙 $\operatorname{Re} u^n = 1$、已证 $\delta = 0$ 非负输出（$\kappa_T = 0$、四元组李项 $4 - 4\cosh(na)\cos(n\theta) \ge 0$、$\mathbf{T}_N \succeq 0$，$N = 95,\; \lambda_{\min} = 0$）以及激活的参数／视角／语言芯片；品红色标示德利涅超出纯度漏斗、对称素数减法柱、$\ln\lvert q\rvert_p$ 柱与阶梯 $\lfloor x/p\rfloor$、只付一次的塔底底座 $X/m$ 以及反事实 $\delta > 0$ 外卷螺线、负李项与 $\lambda_{\min} < 0$；紫色绘制环面 $C \times C$、兰金收拢环 $5^{1/(2k)}$、四步链垫脚石、辅助二次扭权与窗外梅林脊、直线 $x/p$ 与 $wx/p^2$、$m$ 层 $\theta$-提升塔及离轴内缩螺线支；墨色绘制 $z = 0$ 零平面、窗口括号 $[Y, Y^{3/2}]$、费耶尔带、截断线 $w$ 与连线；琥珀色严格专用于当前实验卡、激活透镜、时间轴滑块读数与舞台手柄 `#stageHandle`；红色严格专用于 `#basis` 中 `3` 枚 `OPEN` 开放问题徽章；蓝色 `LEAN ✓ · 无公理`（`7` 条）与绿色 `LEAN ✓`（`15` 条）徽章分别锚定本节两座定理盒共 $22$ 条冻结内核声明。
:::
