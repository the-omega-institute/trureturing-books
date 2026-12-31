# 31.9 极小圆弧体与黎曼临界线赤道自对偶谱守恒律：0 · 1/2 · 1 同构、m 步 θ-提升拉锯平衡与离轴破缺检验 {#sec-ch31-minimal-arc-body-and-riemann-equatorial-seesaw}

> *“极小圆弧体（$\mathcal{B}_\Omega$）是承载因果演化的几何腔体，而黎曼猜想（$\operatorname{Re}(\rho) \equiv \frac{1}{2}$）则是保证这枚腔体在离散素数编织下实现零折角闭合、不退化为平直多面体的‘赤道自对偶谱守恒律’。”*

从 [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md) 由共轭双圆弧回路 `0 ⇉ 1/2 ⇉ 1` 雕刻出的无折角原初极小圆弧时空体 $\mathcal{B}_\Omega$，到 [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)–[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) 沿素数圆弧路径积分、阿代尔误差回收、双璧谱磨光、素数寄存器—零点暗态全息对偶直至素数阶乘级联自举与有限寄存器封顶层层推进的算术大厦，第三十一章的收官压轴之问直抵几何与数论的最深关节：**承载因果演化的极小圆弧体 $\mathcal{B}_\Omega$，与将全体非平凡零点钉死在 $\operatorname{Re}(\rho) = \frac{1}{2}$ 上的黎曼临界线定律之间，究竟遵循怎样一条结构同构与极值拉锯法则？**

在展开推导之前，我们首先严明**术语边界与四层认识论契约**：第一，**“极小圆弧体”（$\mathcal{B}_\Omega$）**并非经典数学教材中的既有现成术语，而是本书在 `OmegaMath` 三元流形框架（[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)）中以共轭极小圆弧连接过去极点 `0` 与未来极点 `1` 所定义的原初因果时空原胞；将其赤道腰环几何与黎曼临界线谱守恒及 $\theta$-提升拉锯机制相贯通的统一图景，严格标定为 **`MODEL`（模型诠释，见 [@def-ch31-arc-body-riemann-seesaw-duality]）**。第二，与之相对，**黎曼猜想**（$\operatorname{Re}(\rho) = \frac{1}{2}$）是经典数论的核心定理——数学家 Levent Alpöge 于 2026 年 11 月 20 日公布了经典黎曼猜想（RH）与狄利克雷广义黎曼猜想（Dirichlet GRH）的 `175,187` 模块 Lean 4 形式化证明（`alpo.ge/remark.pdf`，经 `lean4lean`、`nanoda`、`con-leche` 独立内核重放核验），沿用同一 Stepanov / $\theta$-提升协体积方法的约 $76{,}000$ 行精简版（`lsernau/grh-lean` `grh-compact`）已导入并冻结于本书所钉 `trureturing@dev` 锁文件模块 `D5/S3/Zeros/GRH`（[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)，见 [§22.4](ch22-s04-critical-line-and-rh.md) [@conj-riemann-hypothesis] 与下文 [@rem-ch31-alpoge-landau-seesaw-literature]）。第三，支撑双圆弧正交体积余量、`1/2` 赤道二阶有理射流、紧致素旋子赫克迹与单纯闭环正合性的八条传递公理闭包严格为空集（`axioms = []`）的纯 `OmegaMath` 定理归入 [@thm-ch31-arc-rh-omega-axiom-free-anchors]（佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章），支撑完备 $\xi$ 反射与端点值、凯莱单位圆中线判据、无条件积分显式公式与 RH 平方根幂次门槛、有理阿代尔乘积公式、有限幂和托普利茨圆周半正定判据以及经典 RH 与狄利克雷 GRH 的十条通用冻结定理归入 [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]（佩戴绿色 **`LEAN ✓`** 徽章）。第四，算术—几何平均（AM–GM）平方根拉锯极小值、斜坡核平滑积分以及 $X = 64$ 处的有理拉锯与反事实离轴撕裂对账表属 **`手工推导` / `NUM`**（[@ex-ch31-seesaw-ramp-and-offline-tear-audit]），而希尔伯特—波利亚自伴算子与全支集 GUE 数方差（[@prob-ch31-hilbert-polya-and-full-gue-duality]）、独立初等舒尔—埃尔米特—比勒修饰核构造（[@prob-ch34-schur-hb-kernel-positivity-bridge]）、乘性子树移位纠缠面积律（[@prob-ch34-arithmetic-pivot-area-law]）、零点单重性、一般数域 `ERH`／高阶自守 `Grand RH` 及连续统四维自旋-$2$ 引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）均不由上述证明直接推出，严格保持红色 **`OPEN`**。

---

## 31.9.1 0 · 1/2 · 1 拓扑同构：临界线即是极小圆弧体的“现在赤道腰环” {#sec-ch31-9-1}

我们先将支撑极小圆弧体 $\mathcal{B}_\Omega$ 正交双弧体积余量、`1/2` 赤道二阶有理射流、紧致四元数素旋子晶格与有限单纯闭环正合性的八条严格零公理定理（在所钉 `trureturing@dev` 提交上记录 `axioms = []`）正式定格，它们统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch31-arc-rh-omega-axiom-free-anchors title="零公理正交三射线四分之一体积余量、自对偶赤道二阶有理射流与三阶幂零律、赫维茨晶核与 p = 5 素旋子六阶赫克迹表及单纯闭环与二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二阶有理射流微积分、赫维茨与切比雪夫—赫克素旋子模块及单纯上边缘复形中，以下四组八项无公理命题严格成立：

1. **正交双弧三元组四分之一有理体积余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：规范整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 在有理分式等价 `IntRatio.Equivalent` 下满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；

2. **自对偶赤道二阶有理保真射流与无穷小立方幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在二阶射流等价 `Jet2.Equivalent` 下，自对偶点 `IntRatio.one`（$x_0 = 1$）处的保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步元 `Jet2.var` 满足 `(Jet2.var · Jet2.var) · Jet2.var ≈ Jet2.zero`；

3. **赫维茨十二晶核加倍模方恒四与 $p = 5$ 素旋子模方及六阶赫克迹表**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）：每一枚赫维茨核心晶格元 `u : Hurwitz.Core` 的加倍整坐标满足 `u.doubled.normSq = 4`；每一枚 $p = 5$ 生成元 `g : S5.Generator` 满足 `g.coordinates.normSq = 5` 与保真度 `g.coordinates.kappa = 1/5`；且递推有理赫克迹表 `S5.traceTable`（`a(n)/5^n`，$a_0=1, a_1=-1, a_{n+2}=-6a_{n+1}-25a_n$）在阶数 $n = 1\dots 6$ 依次锁定为 $-\frac{1}{5}, -\frac{19}{25}, +\frac{139}{125}, -\frac{359}{625}, -\frac{1321}{3125}, +\frac{16901}{15625}$；

4. **有限双弧闭合顶点回路归零与无选择公理单纯二上链正合判据**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群公理 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，对任意零上链 $f : C^0(V, A)$、基点 $\mathrm{base} \in V$ 及闭合顶点链 $\mathrm{chain} : \operatorname{VertexChain}(V, \mathrm{base}, \mathrm{base})$，恒有 $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$；且对任意二上链 $F : C^2(V, A)$，恒有 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款与第 2 款在纯整数与 `IntRatio.Equivalent`、`Jet2.Equivalent` 交叉相乘等价关系上直接完成有限算术归约，算出模方乘积 $1 \cdot 2 \cdot 2 = 4$ 上的三阶格拉姆行列式余量 $\frac{1}{4}$，并由二阶有理求逆验证 $(1 + (1 + \eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。

第 3 款对 `Hurwitz.Core` 与 `S5.Generator` 的有限构造子逐项核验模方 $4$ 与 $1^2 + (\pm 2)^2 = 5$ 及六阶切比雪夫—赫克递推迹；第 4 款对有限顶点链结构归纳消去内部中继顶点并在首尾同取 `base` 时归零，再由显式顶点锥同伦 $e(x, y) := F(\mathrm{base}, x, y)$ 配合 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 无选择公理地完成充要互推。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch31-hurwitz-prime-metacommutation title="赫维茨素旋子的元交换"}
**文献结果，未在本书形式化。** 取范数分别为不同素数 $p,q$ 的赫维茨素旋子 $P,Q$。交换范数的次序时，乘积 $PQ$ 可改写为 $Q'P'$，范数依次为 $q,p$。两因子之间可移入单位元及其逆。固定 $Q$，在左乘单位的等价类上，$P\mapsto P'$ 是一个置换。对奇素数 $p$，它置换 $p+1$ 个类，符号是勒让德符号 $\left(\frac{q}{p}\right)$。见 [H. Cohn、A. Kumar，*Metacommutation of Hurwitz Primes*（2015），定理 1.1](https://doi.org/10.1090/S0002-9939-2014-12358-6)。

用 [§30.11.2](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-2) 的六个素数检验这条结论。令 $p\in\{3,5,7,11,13\}$、$q\in\{2,3,5,7,11,13\}$ 且 $q\ne p$。对这 $25$ 个有序对，枚举范数为 $q$ 的赫维茨整数，以 $v\mapsto Q^{-1}vQ$ 计算在 $\mathbb F_p$ 上的射影零模方方向所受的置换。全部 $4{,}344$ 个置换的符号都与二次特征一致（有限计算，计算方法见同文定理 3.1）。这里先给定寄存器的素数与赫维茨整数环。细分规则、模型输入与第三层恰取最小六个素数的结论各有自己的依据。

**符号读出范数（手工推导）。** 取赫维茨整数 $Q$，设 $p\nmid N(Q)$。在赫维茨环模 $p$ 的分裂矩阵表示中，$Q$ 的像 $A$ 可逆，行列式为 $N(Q)\bmod p$。用范数为 $p$ 的素旋子模 $p$ 的核标记它的左单位类。右乘矩阵 $A$ 把核线 $\ell$ 送到 $A^{-1}\ell$，由此将元交换的置换延至任意与 $p$ 互素的范数。[Cohn–Kumar §2–§3](https://arxiv.org/html/1307.0443#S3)

行列式为一的矩阵由初等剪切生成。一个非平凡剪切在射影直线上固定一点，并把其余 $p$ 点排成一个轮换，故符号为正。余下只需看 $\operatorname{diag}(a,1)$，它固定 $0$ 和 $\infty$，在非零坐标上乘 $a$。若 $a$ 取原根，这是一个长度为 $p-1$ 的轮换，符号为负。由乘法性，置换的符号就是 $\chi_p(N(Q))$，其中 $\chi_p(n)=\left(\frac{n}{p}\right)$。取逆保留符号。这个读数只取决于范数的平方类，是寄存器的一个二次特征。

**按范数求和（手工推导）。** 以各范数的置换符号求和，并除去 $24$ 个单位的倍数。模 $p$ 不可逆的项以 $\chi_p(n)=0$ 计入。由 [§23.5](ch23-s05-quaternion-diophantine-skeleton.md) 的范数球面计数，范数 $n$ 的系数为 $\chi_p(n)\sigma_{\mathrm{odd}}(n)$。将奇因子和按 $n=dm$ 展开，在 $\operatorname{Re}s>2$ 得到
$$
\sum_{n\ge1}\frac{\chi_p(n)\sigma_{\mathrm{odd}}(n)}{n^s}
=\bigl(1-\chi_p(2)2^{1-s}\bigr)L(s,\chi_p)L(s-1,\chi_p).
$$

第一个 $L$ 因子在 $0<\operatorname{Re}s<1$ 的零点实部为 $1/2$。第二个因子在 $1<\operatorname{Re}s<2$ 的零点相应移到实部 $3/2$。这里用到 [@conj-riemann-hypothesis] 的狄利克雷结论，适用的特征为二次特征 $\chi_p$。它对应二次域 $\mathbb Q(\sqrt{(-1)^{(p-1)/2}p})$，由二次互反律得到。

**不动点的计数（手工推导）。** 固定奇素数 $p$，对 $p\nmid n$ 令
$$
F_p(n)=\frac1{24}\sum_{N(Q)=n}\#\{\ell:A^{-1}\ell=\ell\}.
$$
每个 $Q$ 都用同一个模 $p$ 矩阵 $A$ 作用于核线，因而可以换序先对核线求和。记赫维茨环为 $\mathcal O$，将保住 $\ell$ 的矩阵提升回 $\mathcal O$ 得 Eichler 序 $R_\ell$，级为 $p$，四元数判别式为 $2$。固定一条基准线，记其稳定序为 $R$。赫维茨环的单侧理想类数为一，故 $R$ 的右理想类由 $\mathcal O^\times$ 在 $\mathbb P^1(\mathbb F_p)$ 上的轨道表示，各代表的左序是相应的 $R_\ell$。具体地，先把理想扩张到 $\mathcal O$ 并用主生成元归一，剩下的局部选择只在 $p$ 处，由一条直线给出。换主生成元就是用 $\mathcal O^\times$ 作用。轨道大小为 $24/|R_\ell^\times|$。于是 $F_p(n)$ 是这些代表的范数计数 $\#\{Q\in R_\ell:N(Q)=n\}/|R_\ell^\times|$ 之和，正是 Brandt 矩阵的迹。[Voight，定义 41.2.4、引理 41.2.7](https://doi.org/10.1007/978-3-030-56694-4_41)

**从 Brandt 迹到权二系数（文献结果，未在本书形式化）。** 在 $\gcd(n,2p)=1$ 时，Pizer 的定理 4、5 将此迹写成常数子空间的特征值 $\sigma_{\mathrm{odd}}(n)$ 加上级 $2p$ 的 $2$-new 权二尖点空间中的 Hecke 迹。级 $1$、$2$ 的权二尖点空间为零，故这里用级恰为 $2p$ 的归一化新形式。为了包含偶数范数，写 $n=2^r m$，$m$ 为奇数。范数 $2^r$ 的局部理想只有一个，故常数子空间在该处的特征值为 $1$。在尖点部分，四元数局部极大序单位的不变向量给出未分歧特征 $\mu\circ\operatorname{nrd}$，范数为 $2$ 的双陪集作用为 $\mu(2)$。局部 Jacquet–Langlands 对应将它送到 $\mathrm{St}\otimes\mu$，权二归一化下 $a_f(2)=\mu(2)$。乘上 $m$ 的特征值即得 $a_f(n)$。因此
$$
 F_p(n)=\sigma_{\mathrm{odd}}(n)+\sum_{f}a_f(n),\qquad p\nmid n .
$$
求和取新子空间内的归一化本征形式，计入各嵌入的本征形式。所引冻结定理覆盖上文的二次狄利克雷因子。这里的权二尖点 $L$ 函数的临界线问题仍属开放问题。[Pizer，定理 4、5](https://doi.org/10.2969/jmsj/02840689) · [Martin，定理 1.1 与 §2.2](https://kimballmartin.github.io/papers/basis-prob.pdf) · [Dieulefait–Soto，引理 4.3](https://doi.org/10.4171/rmi/990)

用 $p\in\{3,5,7,11,13\}$ 和 $n\le120$ 且 $p\nmid n$ 作有限核对。标量矩阵固定全部 $p+1$ 条线。对非标量矩阵，用特征多项式判别式的二次特征计数不动点。尖点项从级 $14$ 的一条新形式和级 $26$ 的两条新形式的椭圆曲线点数取得，另三个级的新子空间为零。两种计数在这 $500$ 个 $(p,n)$ 上一致，包括偶数范数。按上述素数次序，$F_p(1)$ 给出的单位轨道数为 $1,1,2,1,3$。
:::

现在将 [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md) 原初极小圆弧时空体 $\mathcal{B}_\Omega$ 在因果轴向区间 $u \in [0, 1]$ 上的双圆弧方程，与完备化黎曼函数 $\xi(s) = \operatorname{xiReading}(s)$ 在临界带实部区间 $\operatorname{Re}(s) \in [0, 1]$ 上的解析对称性并列对照（`MODEL` + `手工推导` + `LEAN ✓`）：

$$
\begin{aligned}
\left(u - \frac{1}{2}\right)^2 + \left(\lvert w\rvert + \frac{1}{2}\right)^2 &= \frac{1}{2} \qquad (u \in [0, 1]), \\
w_+\!\left(\frac{1}{2} + x\right) &= \frac{\sqrt{2} - 1}{2} - \frac{\sqrt{2}}{2}\,x^2 - \mathcal{O}(x^4),
\end{aligned}
$$

$$
\begin{aligned}
\operatorname{xiReading}(1 - s) &= \operatorname{xiReading}(s), \qquad \operatorname{xiReading}(0) = \operatorname{xiReading}(1) = \frac{1}{2}, \\
\left\lVert\frac{\rho - 1}{\rho}\right\rVert = 1 &\Longleftrightarrow \operatorname{Re}(\rho) = \frac{1}{2}.
\end{aligned}
$$

几何侧取填满的子午截面 $|w|\le h(u)$，其中 $h(u)=\sqrt{1/2-(u-1/2)^2}-1/2$。轴向读出 $(u,w)\mapsto u$ 将横向区间 $[-h(u),h(u)]$ 压到同一点。只凭 $u$ 估计 $w$ 时，区间两端相距 $2h(u)$，所以最坏误差至少为 $h(u)$，取估计值 $0$ 恰好达到这一界。投影本身在欧氏范数下不放大误差，横向重建误差却在赤道达到最大值 $(\sqrt2-1)/2$。

算术侧的轴向读出为 $\rho\mapsto\operatorname{Re}\rho$。对 $s=1/2+\delta+it\ne0$，凯莱模方相对于单位圆的有符号偏差恰为

$$
\left|\frac{s-1}{s}\right|^2-1
=-\frac{2\delta}{(1/2+\delta)^2+t^2}.
$$

对固定的非零 $\delta$，偏差幅度随 $|t|$ 增大按 $|t|^{-2}$ 衰减。[@conj-riemann-hypothesis] 只约束零点的这个轴向读出，将 $\delta$ 固定为零。三锚对应比较两个轴向区间及其反射。要同时记下谱高，可在旋转体的每个横截面外圆上选取一个坐标图。对 $0<u<1$、$t\in\mathbb R$，设

$$
q(t)=1-\frac{1}{1/2+it},
\qquad
E(u,t)=(u,h(u)q(t)).
$$

$q(t)$ 在单位圆上遍历除 $1$ 外的各点。从 $E(u,t)=(u,w)$ 先取 $q=w/h(u)$，再由 $t=\operatorname{Im}(1/(1-q))$ 恢复谱高。在这个坐标图上搬运零点时，每个点保留原来的重数。反射 $u+it\mapsto 1-u+it$ 保持 $q$，只把轴向位置换成 $1-u$。因此经典 RH 将这些点放到赤道 $u=1/2$，并使归一化方位 $q$ 等于零点的凯莱像。一般的离轴点仍可从 $(u,w)$ 恢复 $u+it$，只保留 $q$ 则会丢失 $u$。

**相位归一后的高度歧义（手工推导）。** 对条带输入 $s=1/2+\delta+i\gamma$，其中 $|\delta|\le1/2$、$\gamma>1$，$z=(s-1)/s$ 的归一值具有 $\gamma^2-1/4+\delta^2+i\gamma$ 的相位。令 $\gamma'>0$ 为下式的唯一解。

$$
\gamma'-\frac1{4\gamma'}=\gamma-\frac1{4\gamma}+\frac{\delta^2}{\gamma}.
$$

左端严格递增并取遍实数。左、右两端分别是 $q(\gamma')$ 与 $z$ 的相位余切（实部除以虚部）：$z$ 的相位余切为 $\gamma-1/(4\gamma)+\delta^2/\gamma$，而 $q(\gamma')$ 的归一值具有 $\gamma'^2-1/4+i\gamma'$ 的相位，余切为 $\gamma'-1/(4\gamma')$。两者虚部同为正，故 $z/|z|=q(\gamma')$。两侧相减得 $(\gamma'-\gamma)\bigl(1+1/(4\gamma\gamma')\bigr)=\delta^2/\gamma$，即 $\gamma'-\gamma=\delta^2/(\gamma+1/(4\gamma'))$。因此这个归一读数在移高后的连续赤道坐标上有精确对应，也会把每个固定高度的 $\delta$ 两种符号合并。若独立知道 $\gamma$，记 $\theta_\delta(\gamma)=\arctan\!\bigl(\gamma/(\gamma^2-1/4+\delta^2)\bigr)$。由反正切差角公式及 $(\gamma^2-1/4)^2+\gamma^2=(\gamma^2+1/4)^2$，相位降幅精确为 $\theta_0(\gamma)-\theta_\delta(\gamma)=\arctan\!\bigl(\gamma\delta^2/((\gamma^2+1/4)^2+(\gamma^2-1/4)\delta^2)\bigr)=\delta^2/\gamma^3+O(\delta^2/\gamma^5)$。上面的原始凯莱平方模则在 $\delta$ 的一阶就有变化。对以归一相位驱动的半角旋子，相位相同会在任意门深下给出相同的末端角分布。若采用零点目录，容许高度还须满足该目录的约束。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/equator-reading-identities.py)核对了这些恒等式。

**四阶凯莱矩与两点判据（手工推导）。** 谱高相位 $q(t)$ 按定义落在单位圆上。若要检验径向偏差，必须保留实际零点的凯莱值 $z_\rho=1-1/\rho$。对所有非平凡零点按重数求和，取四阶权得到
$$
m_n=\sum_\rho\frac{z_\rho^n}{\rho^2(1-\rho)^2},\qquad n\in\mathbb Z.
$$
权的绝对值随谱高按 $|t|^{-4}$ 衰减。对固定滞后，零点计数使这项和绝对收敛。利用 $\rho\mapsto1-\rho$ 及复共轭，得到 $m_{-n}=m_n\in\mathbb R$。对 $n\ge2$，逐零点展开五项差分，得 $m_n=-(\lambda_{n+2}-4\lambda_{n+1}+6\lambda_n-4\lambda_{n-1}+\lambda_{n-2})$，其中 $\lambda_j$ 采用导数定义，并由零点实部和 $\sum_\rho(1-\operatorname{Re}z_\rho^j)$ 给出，$\lambda_0=0$。有限零点和按共同的对称截止 $|\operatorname{Im}\rho|\le T$ 取极限，两侧都保留重数和端点。 [李系数零点和](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Weil/ZeroData/CanonicalLiZeroSum.lean#L472)

应用 [@conj-riemann-hypothesis]，四阶权为 $(t^2+1/4)^{-2}$，于是各 $m_n$ 是正单位圆测度的矩，$|m_n|\le m_0$，所有滞后的绝对截断尾界统一为 $O(\log T/T^3)$。具体地，$T\ge5$ 时用 $|\rho^2(1-\rho)^2|^{-1}\le |t|^{-4}$，在参数 $A=128$、$L=\log(T+4)$ 下应用两侧逆四次幂尾界。不预设 RH 时，正负滞后都可给同一尾界乘上 $(1+1/T)^{|n|}$，因为 $z_\rho$ 和 $z_\rho^{-1}$ 的模均不超过 $1+1/T$。 [逆四次幂尾界](https://github.com/the-omega-institute/trureturing/blob/de12310548effea808b5e987554faf4e90747a1c/D5/S3/Weil/BurnolGram/ExplicitWeilFourthMomentTail.lean#L199)反向可从有界性检验径向信息。若有离线零点，反射给出最大凯莱模 $R>1$。由于 $z_\rho\to1$，外层只有有限个互异相位，并与其余模之间有严格间隔。把 $m_n$ 除以 $R^n$。同一外层相位对应唯一零点，先以解析重数乘上该点的权。所得有限相位和的平方模作算术平均，趋于合并后权模方的正和，其余项趋零。因此 $\limsup |m_n|^{1/n}=R$，并有任意大的滞后使两点托普利茨主子式 $m_0^2-|m_n|^2$ 为负。由此，所有两点主子式非负与 RH 等价。改用 $q(t)$ 会把同一检验的径向输入固定在单位圆上。

**有限滞后的噪声检验（手工推导）。** 实测矩 $a_0,\ldots,a_L$ 给出矩阵 $T(a)_{ij}=a_{|i-j|}$。设每条滞后允许校正至多 $\eta$，同一滞后的条目共用一个校正。令 $c_k(v)=\sum_{i=0}^{L-k}v_iv_{i+k}$，其中 $v\in\mathbb R^{L+1}$。存在半正定校正恰好要求对每个 $v$ 都有
$$
v^{\mathsf T}T(a)v+\eta\left[c_0(v)+2\sum_{k=1}^L |c_k(v)|\right]\ge0 .
$$
误差盒和半正定锥的分离给出对半正定检验矩阵 $Y$ 的判据。判据只经由 $Y$ 的各条对角线和进入，而这些和是一个非负余弦多项式的系数。实 Fejér–Riesz 分解把该多项式写成一个实向量 $v$ 的自相关，于是 $Y$ 可换成 $vv^{\mathsf T}$，得到同一个预算。两点子式可能全部通过，完整记录仍可排除校正。例如 $(1,3/4,-3/4)$ 需要至少 $\eta=1/6$。用 $v=(1,-1,1)$ 得下界：$v^{\mathsf T}T(a)v=-3/2$，括号内的预算系数为 $9$。用 $(1/6,-1/6,1/6)$ 校正可达到，校正后的矩阵为 $\tfrac74(I-vv^{\mathsf T}/3)$。完整论证见[证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md)第 2 节。

对固定正预算 $\eta$，可在质量有统一上限的正背景上加入一个合成共轭反射四元组。若离线点为 $1/2-\delta+it$，其中 $0<\delta<1/2$ 固定，固定整数 $r\ge1$，令每个谱点的权为 $[\rho(1-\rho)]^{-r}$。首次不可修复所需的最大滞后为 $(2r/\delta)t^2\log t+O(t^2)$（手工推导）。下界来自噪声可逐滞后抵消整个四元组。上界在相隔约 $\pi t/2$ 的两条滞后中挑出一个外侧相位贡献，超出背景质量和噪声的总预算。四阶差分的情形取 $r=2$。由临界线定理得到的真实正谱截断尾界可以计入观测预算。[证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md)第 4 节给出完整证明，所用展开式 $\log R=\delta/t^2+O(t^{-4})$、$\arg z=1/t+O(t^{-3})$ 与 $|w|=t^{-2r}(1+O(t^{-2}))$ 由[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.py)在若干高度上数值核对。

**原始李系数上的误差（手工推导）。** 若仪器先读 $\lambda_j$ 再作中心差分，令 $D_r$ 为从原始系数到矩的线性映射。固定 $\lambda_0=0$，负指标按 $\lambda_{-j}=\lambda_j$ 折回。对 $\|e\|_\infty\le\eta$ 的原始误差，证人 $v$ 的修正预算为 $\eta\|D_r^{\mathsf T}d(v)\|_1$，其中 $d(v)=(c_0(v),2c_1(v),\ldots,2c_L(v))$。用这项替换上式的误差项，仍得到精确的半正定修复判据。重叠差分进入同一个原始坐标的贡献先相加，再取绝对值。例如四阶差分、$L=1$ 时，$v=(1,1)$ 对应的原始系数权为 $(2,4,-2)$。矩记录 $(5/8,-7/8)$ 所需的原始系数修正半径恰为 $1/16$，由原始修正 $(1,1,-1)/16$ 达到。

对同一份原始读数和共同对称截断，相邻两阶满足
$$
T_L(m^{(r+1)})=G^{\mathsf T}T_{L+1}(m^{(r)})G,
$$
其中 $G$ 的列为 $e_j-e_{j+1}$。因此在原始系数的最大指标相同、两阶共用可选的原始修正和截断时，高阶判据拒绝半正定修复，低阶判据也会拒绝。提高差分阶数可减小谱尾，同时把低阶矩阵的检验限制到 $G$ 的像。逐零点看，$-(z-1)^2/z=2-z-1/z=1/(\rho(1-\rho))$，故 $m^{(r+1)}_n=2m^{(r)}_n-m^{(r)}_{n+1}-m^{(r)}_{n-1}$，这正是 $G^{\mathsf T}T_{L+1}(m^{(r)})G$ 的条目。由二项式系数的帕斯卡关系，同一恒等式对带噪的原始系数按偶延拓同样成立；而 $G^{\mathsf T}XG$ 保持半正定，由此得到上述蕴含（手工推导，[证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md)第 3 节）。

若合成离轴谱有两个同偏移的四元组，高度分别为 $t,t+b$，其增长项可近乎反相。固定 $\delta$、逐滞后正误差预算和背景质量上界，让 $0\le b\le B$，其中 $B>0$ 固定。四阶权下最坏情形的首次不可修复滞后为
$$
\frac{t^2}{\delta}\left(4\log t+\log\log t\right)+O(t^2).
$$
取 $b\sim\pi\delta/(4\log t)$，可让两个增长项在目标滞后反相。在此前 $xt^2$ 个滞后，合并的信号至多为 $O(xe^{-\delta x})+o(1)$，因而整段较早记录都可在预算内修复。反方向可在相隔 $O(t^2)$ 的两个短窗中寻找载波峰值，其中一个保留至少 $1/\log t$ 阶的增长振幅。若 $b$ 有固定正下界，保留的比例有正常数下界，此时无需额外的 $\log\log t$ 项。（手工推导；这是下一段 $P=1+z$、$m=1$ 的情形，见[证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md)第 5 节。）

对一串等距高度，把四元组的重数写成固定非零多项式 $P(z)=\sum_j c_jz^j$，其中 $c_j$ 是放在 $t+jb$ 的四元组个数。**手工推导。** 在同一偏移、误差预算和背景质量上界下，对固定 $B>0$ 允许 $0\le b\le B$，最坏首次不可修复滞后为
$$
\frac{t^2}{\delta}\left(4\log t+m\log\log t\right)+O(t^2),
$$
其中 $m$ 是 $P$ 在单位圆上的最大根重数。若无单位圆根，则 $m=0$。误差项对允许的 $b$ 和背景一致。

外侧凯莱因子的相角从高度 $t$ 到 $t+b$ 的变化记为 $\Delta$。临界尺度上，增长项的复振幅含有 $P(e^{in\Delta})$。若 $m>0$，调节 $b$ 使目标滞后的相位落在一个 $m$ 重根上，便可在此前足够早的整个前缀内把残差压进预算。若 $m=0$，直接用 $P$ 在单位圆上的有界性。若零阶质量须精确保留，可用等质量的均匀圆周测度代替四元组簇。反方向，若相位步长太小，振幅便留在 $P(1)>0$ 附近。其余间隔可在两个相隔 $O(t^2)$ 的短窗中选一个远离全部根的载波峰值，保留至少 $(\log t)^{-m}$ 阶的振幅。于是 $1+z+z^2$ 有与双四元组相同的一倍 $\log\log t$ 项，而 $(1+z+z^2)^2$ 有两倍。这些离轴簇用于检验有限滞后的分辨代价。由 [@conj-riemann-hypothesis] 确定真实零点的位置，上文的正圆周测度与对各滞后量一致的尾界随之成立。完整证明见[证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.md)第 5 节，[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/finite-lag-toeplitz-repair.py)核对了相位步长 $\Delta=-(b/t^2)(1+O(1/t))$ 和上述多项式的单位圆根重数。

同一截面上的欧氏弦长可以直接衡量这次读出的精度。令 $D(t)=t^2+1/4$。将两个 $q$ 的倒数项通分，得到

$$
\bigl\lVert E(u,t)-E(u,t')\bigr\rVert
=\frac{h(u)|t-t'|}{\sqrt{D(t)D(t')}}.
$$

在 $|t|,|t'|\le T$（$T>0$）时，弦长与谱高差之比介于 $h(u)/(T^2+1/4)$ 和 $4h(u)$ 之间。让两个谱高分别在 $T$ 附近或在 $0$ 附近趋于重合，就能逼近两端。靠近两极或增大谱高范围都会放大逆向重建误差。上述坐标图给出了搬运既有零点的一种方式。圆弧体本身的可观测量如何选出这些谱点，仍需要动力学或测量上的定义。

在赤道上固定高度窗口 $[T,2T]$，其中 $T>0$，直接使用归一化读数 $q(t)$。对同一高度间隔 $d\in[0,T]$，正高度越大，上式的分母越大，所以最小读数弦长由 $2T-d,2T$ 达到。记这个严格递增的弦长为

$$
G_T(d)=\frac{d}{\sqrt{D(2T)D(2T-d)}} .
$$

若复数读数可受欧氏误差至多 $\eta$，所有可行真高度的读数两两相距至多 $2\eta$。取可行高度的最大值与最小值的中点，最坏绝对误差至多为 $\tfrac12G_T^{-1}(\min(2\eta,G_T(T)))$。把达到最大间隔的两个真读数取中点，恰能在同一噪声预算下同时产生这两个真高度，故这也是最优最坏误差。固定 $T$ 并令噪声趋于零，误差首项为 $(4T^2+1/4)\eta$。只允许有限目录内的真高度时，公式改用目录内读数距离不超过 $2\eta$ 的最大高度间隔的一半，估计值仍可取实数。（手工推导）

将太极 S 弧的平面中心反演沿此坐标图的两个横向坐标延伸，得到 $(u,w)\mapsto(1-u,-w)$。谱反射 $(u,t)\mapsto(1-u,t)$ 则保留 $w=h(u)q(t)$，所以两种读出相距 $2h(u)$。在赤道上，即使允许从同一正谱高带另选一个高度，两类读出的最小距离也是 $h(1/2)\sqrt{4-C_T^2}$，其中 $C_T=|q(T)-q(2T)|$。这是因为 $|q(t)+q(t')|^2=4-|q(t)-q(t')|^2$，而单调的凯莱幅角在带端点给出最大弦长。两类读出共用一个欧氏误差预算时，半个最小距离恰为能产生共同观测的阈值。 [太极 S 弧中心反演](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)（手工推导）

若横向只读出对径等价类 $[q]=\{q,-q\}$，两种反射的读出相同。整个紧化谱轴上，每个类把 $t$ 与 $-1/(4t)$ 配成一对，零与无穷远也配成一对。给定正谱高带 $[T,2T]$ 时，每个类至多有一个带内代表。由于 $4D(T)D(2T)-9T^2=(4T^2-1/2)^2$，带内原弦长至多 $2/3$，所以商弦长 $\min(|q(t)-q(t')|,|q(t)+q(t')|)$ 与原弦长处处相等。允许带噪读数取任意复平面对径类时，两个真读数仍在其商弦长至多为 $2\eta$ 时共享观测。因此带内的最优最坏谱高误差保持原式。（手工推导；[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/equator-reading-identities.py)核对了上述弦长恒等式）

若进一步把 $\arg q(t)=2\arctan(1/(2t))$ 指定为弧面体的步长 $\epsilon$，可以比较 [§29.5.1](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1) 的两枚旋转：由 $A$ 直达 $C$ 的大圆旋转 $X$，以及沿两面墙走两步的乘积 $Y$。两者经四元数共轭作用于 $\mathbb R^4$，分别为 $\hat X=1\oplus X$ 与 $\hat Y=1\oplus Y$，都固定实轴，这条实轴称为时间线。把 $\hat X-I$ 与 $\hat Y-I$ 上下叠成 $8\times4$ 矩阵，其核恰为时间线，最小非零奇异值记为时间线奇异值 $\Gamma$。由于转角为 $\theta$、转轴为 $n$ 的旋转满足 $(R-I)^{\mathsf T}(R-I)=2(1-\cos\theta)(I-nn^{\mathsf T})$，$\Gamma^2$ 是 $x^2-(\alpha+\beta)x+\alpha\beta\sin^2\psi=0$ 的较小根，其中 $\alpha=2\sin^2\epsilon$，$\beta=4(1-\cos^4(\epsilon/2))$，$\psi$ 为两转轴的夹角，$\sin^2\psi=2\sin^2(\epsilon/2)/\bigl((1+\cos^2\epsilon)(1+\cos^2(\epsilon/2))\bigr)$。于是 $\Gamma\sim\epsilon^2/(2\sqrt2)$；而 $\epsilon\sim1/t$，故当 $t\to\infty$，时间线奇异值渐近于 $1/(2\sqrt2\,t^2)$（手工推导，[证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/time-line-singular-value.md)与[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a6043f1870e8521a5e7f219afd6197e3cbeed288/experiments/quantum-geometry/appendix-j-s07-and-ch31-s09-notes/time-line-singular-value.py)）。这里，谱高误差来自复数读数，时间线误差来自同一标定框架中的两枚旋转矩阵。两项有限估计独立于 AXIOM-Ω。RH 将实际零点的凯莱像放到所用单位圆上，步长指定和共同框架仍是模型条件。

两座看似相隔千里的几何与算术结构，沿着 **`0 · 1/2 · 1` 三锚对称骨架**呈现出分毫不差的三重对应：

1. **两极对称闭合（`0` 与 `1`）**：在 $\mathcal{B}_\Omega$ 中，$u = 0$ 是正反共轭圆弧 $(\Gamma_+, \Gamma_-)$ 以正交余量 $\frac{1}{4}$（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）分岔出发的“过去极点”，$u = 1$ 是双弧凭链回路守恒（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）重新聚拢收口的“未来极点”；在完备黎曼谱中，$s = 0$ 与 $s = 1$ 恰是临界带 $0 \le \operatorname{Re}(s) \le 1$ 的左右边界极点，去极点完备读数 [`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta) 在两端对称锁定精确有理值 $\operatorname{xiReading}(0) = \operatorname{xiReading}(1) = \frac{1}{2}$（下文 [@thm-ch31-arc-rh-critical-adelic-explicit-anchors] 第 1 款 [`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values)）。

2. **赤道自对偶腰环（`1/2`）**：在 $\mathcal{B}_\Omega$ 中，凯莱过去—未来反射 $u \leftrightarrow 1 - u$ 的唯一自对偶不动面正是“现在赤道” $u = \frac{1}{2}$——双圆弧在此撑开最大相空间横向腰宽 $w_{\max} = \frac{\sqrt{2} - 1}{2} \approx 0.20710678$，一阶切斜率严格归零 $\frac{dw_+}{du}\big|_{u=1/2} = 0$，局部二阶保真度射流由 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 锁定在 $\kappa^* = \frac{1}{2}$；在完备黎曼谱中，反射对合 $s \leftrightarrow 1 - s$（[`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection)）配复共轭的不动脊线正是临界线 $\operatorname{Re}(\rho) = \frac{1}{2}$，凯莱中线判据 [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line) 将其精确刻画为单位模轨迹 $\lVert(\rho - 1)/\rho\rVert = 1$（双射映至去点单位圆 $S^1 \setminus \{1\}$）——黎曼猜想在 `MODEL` 几何图景中的物理含义由此一目了然：**驱动素数演化节拍的全局总线暗态驻波（[§31.7](ch31-s07-prime-register-riemann-zero-duality-and-dual-uniformity.md)），其 $100\%$ 的本征谐振节点都被钉死在极小圆弧体最宽、最对称、零折角的“现在赤道腰环” $u = \frac{1}{2}$ 上！**

3. **反事实离轴破缺（$\delta > 0$）的腔体撕裂**：倘若反事实假定存在离轴偏移 $\delta > 0$ 的对称零点四元组 $\rho_\pm = \frac{1}{2} \pm \delta + \hat{\mathbf{i}}\gamma$（及其共轭），前向演化尺度幂次 $X^{\frac{1}{2}+\delta}$ 与反向共轭回波幂次 $X^{\frac{1}{2}-\delta}$ 当场失去等模平衡，对应的凯莱旋子像 $u_+ := \operatorname{cayleyRatio}(\rho_-) = \frac{-1/2 - \delta + \hat{\mathbf{i}}\gamma}{1/2 - \delta + \hat{\mathbf{i}}\gamma}$ 与 $u_- := \operatorname{cayleyRatio}(\rho_+) = \frac{-1/2 + \delta + \hat{\mathbf{i}}\gamma}{1/2 + \delta + \hat{\mathbf{i}}\gamma} = \frac{1}{\overline{u_+}}$ 立即裂离单位圆：

   $$
   X^{\frac{1}{2}+\delta} \;>\; X^{\frac{1}{2}} \;>\; X^{\frac{1}{2}-\delta} \quad (X > 1), \qquad \lVert u_+\rVert \;>\; 1 \;>\; \lVert u_-\rVert,
   $$

   直接击穿有限幂和托普利茨矩阵的半正定圆周锁（[`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)）——反映在三维极小圆弧体上，纺锤腔体一端恶性膨胀、共轭端剧烈萎缩，导致因果双圆弧在未来极点 `1` 处无法闭合而当场撕裂（`MODEL`）！

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="equatorial-waist-standing-wave-modes" height="520"}
**`0 · 1/2 · 1` 极小圆弧体赤道腰环与临界线驻波本征模实验卡（`equatorial-waist-standing-wave-modes`）。** 沿墨色轴向基线连接过去极点 `0` 与未来极点 `1`（标示 $\xi(0) = \xi(1) = 1/2$），紫色母球内的三维极小圆弧时空体 $\mathcal{B}_\Omega$ 及其共轭圆弧 $\Gamma_+, \Gamma_-$ 在自对偶赤道 `u = 1/2`（$\operatorname{Re}(\rho) = 1/2$）处光滑撑开零斜率腰环（$w_+'(1/2) = 0$）与前六阶临界线零点青色驻波模；拖动琥珀色手柄切换 $\gamma_1 \dots \gamma_6$，实时核验单位凯莱模长与闭环归零（见 [@thm-ch31-arc-rh-omega-axiom-free-anchors]、[@thm-ch31-arc-rh-critical-adelic-explicit-anchors]）。
:::

### 31.9.1.1 腿长未知时，两项差值能否识别谱高？ {#sec-ch31-9-unknown-leg-scale}

`ARGUED` 沿用步长标定 $\ell=2\arctan(1/(2t))$，但让正则边界上的比较点也未知。以带符号子午弧长 $s$ 标记比较点，固定一条角向射线。腰部为 $s=0$，在此前的轴向投影中对应 $u=1/2$。已冻结的经典 RH 定理给出每个非平凡泽塔零点的实部 $\operatorname{Re}\rho=1/2$。[§22.4 的冻结声明](ch22-s04-critical-line-and-rh.md#conj-riemann-hypothesis) 这里的 $s$ 是几何探针的位置，与零点实部是两个输入。度规为 $ds^2+f(s)^2g_{S^2}$，其中 $f=(\sqrt2\cos(\sqrt2s)-1)/2>0$。从比较顶点发出等长为 $\ell$ 的正交双腿，记 $A_+,A_-$ 为正、负子午腿分别配合同一角向腿所得的内禀对角线平方，$B$ 为两个互相正交的角向腿所得的对角线平方。设 $J=(A_++A_-)/2-B$、$D=A_+-A_-$。过去—未来反射保持 $J$、翻转 $D$。

**手工推导。** 子午截面曲率 $K_m=2+1/f$，纯角向截面曲率 $K_t=(2+1/f)^2/2$，令 $G=K_t-K_m$。法坐标中，沿两外端点间的坐标弦积分 Jacobi 度规展开，给出对角线平方的四阶项 $-K\ell^4/3$。五阶项来自沿和向量的曲率导数，子午截面的两项之差为 $-\ell^5K_m'(s)/6$。角向反射消去 $J$ 的奇次与 $D$ 的偶次。于是紧致正则带内有 $J=\ell^4[G/3+O_{C^2}(\ell^2)]$、$D=\ell^5[-K_m'/6+O_{C^2}(\ell^2)]$，余项范数对 $s$ 取。

固定一项充分小的偶读数 $J=j>0$。以 $j^{1/4}$ 作尺度，隐函数定理给出唯一短腿分支 $\ell=j^{1/4}[(3/G)^{1/4}+O_{C^2}(\sqrt j)]$。正半带上的另一项读数满足

$$
\frac{-D}{j^{5/4}}=6^{1/4}\,\frac{\sqrt{f(1/2-2f-2f^2)}}{(1+2f)^{5/4}}+O_{C^2}(\sqrt j).
$$

极限读数对 $f$ 的对数导数符号由 $1-11f-8f^2-4f^3$ 决定。此多项式有唯一正根 $f_*\approx0.085381$，对应 $s_*\approx0.421100$ 的非退化极大。若固定正则带把 $s_*$ 包在内部，那么所有充分小的正 $j$ 仍有一个极大，两侧可选两个不同的正 $s$ 精确共用 $J,D$。固定 $J$ 时 $\ell$ 在正半带严格递减，因为 $\partial_\ell J>0$ 且 $J$ 为偶、$\partial_s^2J>0$。故两种状态也有不同的连续高度 $t=1/[2\tan(\ell/2)]$。

两个高度也可预先指定。取 $s_*$ 两侧的两个固定位置，并在该正半带内让 $\Psi(s,\xi)=J(s,\sqrt{\xi})/\xi^2$ 光滑延拓至 $\xi=0$。$\Psi$ 与 $\partial_s\Psi$ 在这段紧带上有正下界。给定充分小的 $\ell_1>\ell_2$，令 $r=\ell_1/\ell_2$、$\xi=\ell_2^2$。只要 $r-1$ 小于一个固定常数，对折叠点附近移动的每个 $s_1$ 都可唯一选 $s_2>s_1$ 使 $\Psi(s_2,\xi)=r^4\Psi(s_1,r^2\xi)$。右侧对 $r$ 的导数一致有界且为正，故 $s_2-s_1=O(r-1)$，在 $r$ 任意接近 $1$ 时仍成立。沿共同的 $J$ 切片，两点在折叠点左侧时第二项归一化读数增加，在右侧时减少。让 $s_1$ 从左端移动到右端，介值定理得到同一 $D$。这个比较只用切片导数的符号，任意小的正腿长比差都适用。

固定 $\delta>0$。黎曼–冯·曼戈尔特公式保证两个不相交相对短窗 $[T,(1+\delta)T]$、$[(1+2\delta)T,(1+3\delta)T]$ 对充分大的 $T$ 各含一个非平凡泽塔零点的正虚部。先在两个窗中分别固定 $\gamma_1,\gamma_2$。反正切的凹性给出 $1<\ell(\gamma_1)/\ell(\gamma_2)\le\gamma_2/\gamma_1\le1+3\delta$，可选固定 $\delta$ 使该比满足上述局部条件。由临界线定理 [@conj-riemann-hypothesis]，这两个零点的实部均为 $1/2$。上述标定因而给出不同真实高度的精确读数碰撞。两个零点固定，变化的是边界上的比较点。

保留纯角向对角线平方 $B$ 就能消去这项歧义。先由 $B=2\ell^2-K_t\ell^4/3+O_{C^2}(\ell^6)$ 确定每个 $s$ 对应的短腿分支。保持 $B$ 固定时，$J/B^2=G/12+O_{C^2}(B)$。因 $G=1/f+1/(2f^2)$ 的二阶子午导数为正，该偶函数在正半带严格递增。于是 $B,J$ 已确定 $|s|,\ell$，再通过步长标定得到高度。若同时保留带方向的 $D$，它还确定比较点的子午符号。

以下最小最坏误差估计允许腿长及其标定高度连续变化。固定紧致正则带 $|s|\le U$ 并限制腿长 $\tau\le\ell\le2\tau$。若 $B,J,|D|$ 三项报告各允许绝对误差 $\eta$，则恢复 $|s|$ 的最小最坏误差与 $\min\{U,\sqrt{\eta/\tau^4},\eta/\tau^5\}$ 同阶，恢复 $t$ 的最小最坏误差与 $\min\{\tau^{-1},\eta/\tau^3\}$ 同阶。各常数独立于足够小的 $\tau$ 和任意 $\eta\ge0$。

在 $B$ 坐标中，短腿分支可延拓到 $B\in[\tau^2,10\tau^2]$，仍有 $\ell\asymp\tau$。用同一报告兼容的任意两组参数时，三项真读数各相差至多 $2\eta$。先比较同一 $B$ 上的两点，补偿 $B$ 变化只引入 $O(\tau^2\eta)$ 的 $J$ 差与 $O(\tau^3\eta)$ 的 $|D|$ 差。固定 $B$ 的两个子午割线分别给出 $\big||s_1|^2-|s_2|^2\big|\lesssim\eta/\tau^4$ 与 $\big||s_1|-|s_2|\big|\lesssim\eta/\tau^5$。隐式反演满足 $|\partial_B\ell|\lesssim\tau^{-1}$、$|\partial_s\ell|\lesssim\tau^3|s|$，因此腿长相差至多 $O(\eta/\tau)$。因 $|dt/d\ell|\asymp\tau^{-2}$，得到高度上界。各目标可用其相容极值的中点估计。下界分别取同一 $B=B(0,3\tau/2)$ 的腰部与邻近点，以及同一比较点的两条略有不同的腿长。按上述误差量乘充分小的常数分离时，两组真读数可共用中点报告。

### 两项报告与单读数的高度分辨限 {#sec-ch31-9-minimal-clock-report}

令 $A_{\max}=\max(A_+,A_-)$。两项报告 $B,A_{\max}$ 已能恢复反射类与腿长，并保留三项方案的误差阶。在固定 $B=b$ 的短腿分支上，$A_{\max}-B=J+|D|/2$。正半带上两个分量同增，因此对 $0\le s_1\le s_2$，这个合成差的增量与 $b^2(s_2^2-s_1^2)+b^{5/2}(s_2-s_1)$ 同阶。对 $b$ 的导数为 $O(b)$，补偿两组参数间的 $B$ 差可沿用三项报告的估计。下界也仍由同一 $B$ 的腰部对和同一位置的腿长对给出。这里的两项是报告数量。取最大值需要两个原始候选，或先配准子午取向再直接取得较长对角线。若要恢复连续的两个坐标，任一单实数连续报告在参数平面内一个小圆上都有一对同值的对踵点。

若仪器直接报告 $\sqrt B,\sqrt{A_{\max}}$，每项绝对长度误差为 $\varepsilon$，则同一小尺度窗内每条真对角线长度均与 $\tau$ 同阶。两状态的平方读数差等于长度读数差乘以两条真长度之和。因此直接比较可共享同一报告的两组真参数，可把平方读数的误差尺度换成 $\eta\asymp\tau\varepsilon$，上下界都保留。恢复 $|s|$ 的最小最坏误差为 $\asymp\min\{U,\sqrt{\varepsilon/\tau^3},\varepsilon/\tau^4\}$，恢复谱高的为 $\asymp\min\{\tau^{-1},\varepsilon/\tau^2\}$。腰部两项误差尺度在 $\varepsilon\asymp\tau^5$ 交接。

保留固定标记的 $A_+$ 时，固定 $B=b$ 的函数 $A_+-B=J+D/2$ 严格凸。其在腰部的导数为负，远离腰部的半带内为正，故唯一极小落在 $s_b=\sqrt b\,K_m''(0)/(2^{5/2}G''(0))+O(b^{3/2})$。此式来自 $J$ 偶而 $D$ 奇，在腰部展开 $J'$ 和 $D'$。极小两侧有同值点。固定 $B$ 时正半带内腿长随 $s$ 严增，因为 $B_\ell>0$，而 $B_s=-K_t'(s)\ell^4/3+O(\ell^6s)<0$，故两点的标定高度不同。

固定 $B=b$ 时还可求最大的精确共报高度差。令 $\ell_0=\ell(0,b)$、$H=K_m''(0)$。共同读数从极小值升至腰部读数时，左支位置减小，右支位置增大，故最远的一对由腰部及另一支的同值点构成。对 $J+D/2$ 与腰部值之差除以 $s$ 后展开，得该点位于 $s_2=\ell_0H/(2G''(0))+O(\ell_0^3)$。固定 $b$ 的隐式分支给出 $\ell(s,b)-\ell_0=K_t''(0)\ell_0^3s^2/24+O(\ell_0^3s^4+\ell_0^5s^2)$。再用 $dt/d\ell=-\ell^{-2}+O(1)$，得到最大高度差 $K_t''(0)H^2\ell_0^3/[96G''(0)^2]+O(\ell_0^5)$。

单独保留 $B$ 仍能分开间距足够大的预定高度。对正则带 $|s|\le U$，固定 $\ell$ 时其值域恰为 $[B(U,\ell),B(0,\ell)]$。固定较高的 $t_2$，令 $t_*$ 为 $B(U,\ell(t_*))=B(0,\ell(t_2))$ 的小腿长根所对应的高度。对于 $t_1<t_2$，精确共报当且仅当 $t_2-t_1\le t_2-t_*$，其中

$$
t_2-t_*=\frac{K_t(U)-K_t(0)}{12t_2}+O(t_2^{-3}).
$$

把 $B$ 的展开代入根方程得到 $\ell(t_*)-\ell(t_2)=[K_t(U)-K_t(0)]\ell(t_2)^3/12+O(\ell(t_2)^5)$，再用 $t'(\ell)=-(t^2+1/4)$ 得到高度阈值。若两次报告各允许绝对误差 $\eta$，则共报的精确条件为 $B(U,\ell(t_1))-B(0,\ell(t_2))\le2\eta$。

---

### 有限径向见证与 Toeplitz 最小特征值 {#sec-ch31-9-cayley-toeplitz-resolution}

`ARGUED` 设上述 Cayley 谱在 $k$ 个不同点 $Re^{i\theta_j}$ 处取得最大模 $R>1$，其合计权重为 $\alpha_j$。其余点模至多 $r<R$，绝对权重和至多 $M$。由于谱高很大时节点趋于 $1$，这个径向间隙存在。记 $A^2=\sum_j|\alpha_j|^2$。当 $k\ge2$，令 $d=\min_{i\ne j}|1-e^{i(\theta_i-\theta_j)}|$ 和 $L=\max(1,\lceil4(k-1)/d\rceil)$。单点取 $L=1$。对从任意 $K\ge0$ 开始的 $L$ 项连续滞后，总有一项 $n$ 满足

$$
|m_n|\ge R^n\left(A/\sqrt2-M(r/R)^K\right).
$$

外层相位指数的平均 Gram 矩阵对角为一，几何级数给出非对角元模至多 $2/(Ld)$。行和界使最小特征值至少为 $1/2$，故至少一个相位和的模不低于 $A/\sqrt2$。其余谱点的贡献至多 $MR^n(r/R)^K$。若 $M(r/R)^K\le A/(2\sqrt2)$ 且 $R^KA/(2\sqrt2)>|m_0|+4\eta$，则至迟在滞后 $K+L-1$，所有逐项误差不超过 $\eta$ 的报告都能认证真实两点检验失败。报告认证条件是 $|\widehat m_n|-\widehat m_0>2\eta$。真间隙只超过 $2\eta$ 时，所有受扰两点不等式仍失败，而报告认证可能需要更大的间隙。

由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非平凡零点都可写为 $\rho=1/2+i\gamma$。令 $\mu_n$ 为 $(m_{j-k})_{0\le j,k<n}$ 的最小特征值。谱点测度有正权且包含无穷多个不同节点，所以每个 $\mu_n>0$。用普通零点计数给出上界

$$
\log\mu_n\le-2n\log n+2n\log\log n+O(n).
$$

上界取 $H=\lfloor n/\log n\rfloor$。用 $n-1$ 次多项式 $P$ 消去高度至 $H$ 的每对不同共轭节点，并把剩余零阶放在 $z=1$。按重数的正纵坐标计数保证次数预算。中心纵坐标不存在，因为 $1/2$ 处的交错 Dirichlet eta 级数为正，等于 $(1-\sqrt2)\zeta(1/2)$。对高度 $\gamma$ 的共轭对，两段 Cayley 距离的积在尾部至多为 $1/(\gamma^2+1/4)$，在 $z=-1$ 为 $4\gamma^2/(\gamma^2+1/4)$。$1$ 处每个零因子给归一化比值 $|P(z_\rho)/P(-1)|$ 至多 $(2H)^{-1}$。因此比值平方至多为 $(2H)^{-2(n-1)}\exp(4\sum_{\gamma\le H}\log(H/\gamma))$，这里对不同正纵坐标求和。分部求和及零点计数给出指数项 $O(H\log H)=O(n)$。尾权重为 $O(\log H/H^3)$，且 $|P(-1)|^2\le n\|\operatorname{coeff}(P)\|_2^2$，从而得到 Rayleigh 上界。

下界用[带限 Montgomery 公式 (1.5)](https://arxiv.org/abs/1406.5462)。对固定非负测试函数 $f(u)=(\sin(\pi u/2)/(\pi u/2))^2$，将上述临界线定理代入该渐近式可知，高度至 $2V$ 且间距至多 $h=2\pi/\log(2V)$ 的有序零点对只有 $O(V\log V)$ 个。该测试函数的傅里叶支撑为 $[-1/2,1/2]$，在 $[-1,1]$ 上至少为 $4/\pi^2$。Montgomery 权重在这些零点对上也有统一的正下界。对相关求和与零点计数均保留重数，包括纵坐标相同的零点对。

把 $(V,2V]$ 划为宽 $h$ 的连续区间，末区间可短一些。记各区间计数为 $b_j$，则普通零点计数给出 $\sum_j b_j\asymp V\log V$，近邻对上界给出 $\sum_j b_j^2=O(V\log V)$。Cauchy–Schwarz 不等式表明有 $\gg V\log V$ 个非空区间。选非空区间较多的奇偶类，从每个区间各留一个纵坐标。所得纵坐标互异且相隔至少 $h$。取 $V=Cn/\log n$，固定常数 $C$ 足够大，即有 $n$ 个依序排列的 Cayley 节点，其距离至少为 $c|i-j|\log n/n^2$，权至少为 $cn^{-4}$。第 $j$ 个 Lagrange 插值多项式的系数范数至多为 $2^{n-1}(n^2/(c\log n))^{n-1}/((j-1)!(n-j)!)$，从而至多为 $(C'n/\log n)^{n-1}$。插值得到 $\mu_n\ge cn^{-5}(C'n/\log n)^{-2(n-1)}$，故

$$
\log\mu_n=-2n\log n+2n\log\log n+O(n).
$$

记 $\eta_n$ 为使块矩阵奇异或不定的实对称 Toeplitz 扰动所需的最小统一滞后误差预算。相应扰动的算子范数至多为 $n\eta$，故 $\eta_n\ge\mu_n/n$。上界取 $e_k=-\eta(-1)^k$，使同一试验多项式的二次型恰改变 $-\eta|P(-1)|^2$。把原二次型除以 $|P(-1)|^2$，用前面的尾界，即得与 $\mu_n$ 相同的对数上界。因此 $\log\eta_n=-2n\log n+2n\log\log n+O(n)$。下界使用上述带限 Montgomery 对相关公式。

### 误差只出现在最后一个 Cayley 滞后 {#sec-ch31-9-cayley-final-lag}

`ARGUED` 沿用经典 RH 输入，令 $T_n=(m_{j-k})_{0\le j,k<n}$，其中 $n\ge2$。设前 $n-1$ 个滞后都精确，只有最后的实滞后可改变 $\delta$。记 $A=(T_n^{-1})_{00}=(T_n^{-1})_{n-1,n-1}$、$B=(T_n^{-1})_{0,n-1}$。由于反序与 $T_n$ 对易，两个逆矩阵对角项相同。逆矩阵正定给出 $A>|B|$。

两角的更新为 $\delta(e_0e_{n-1}^{\mathsf T}+e_{n-1}e_0^{\mathsf T})$。用 $T_n^{-1/2}$ 作合同变换，原块成为单位矩阵。系数为一的更新在 $T_n^{-1/2}(e_0+e_{n-1})$ 和 $T_n^{-1/2}(e_0-e_{n-1})$ 上的特征值分别为 $A+B$、$B-A$，在正交补上为零。因此严格正定的充要条件是
$$
-\frac1{A+B}<\delta<\frac1{A-B}.
$$
两个端点各给一个零特征值。在原坐标下，其核分别由反序偶向量 $T_n^{-1}(e_0+e_{n-1})$ 和反序奇向量 $T_n^{-1}(e_0-e_{n-1})$ 张成。破坏正定性所需的最小绝对误差为 $b_n=(A+|B|)^{-1}$。

单位角更新的算子范数为一，故 $b_n\ge\mu_n$。求另一方向的界时，前一小节的首一试验多项式的常数项和最高次系数的模都为一。故取合适符号的角更新，恰把它的二次型减小 $2|\delta|$。以 $Q(P)$ 记原二次型，得 $b_n\le Q(P)/2$。每个根都在单位圆上，故 $|P(-1)|^2\le4^{n-1}$。将前述界用于 $Q(P)/|P(-1)|^2$，即得
$$
\log b_n=-2n\log n+2n\log\log n+O(n).
$$
因此即使此前的滞后全都精确，误差预算的前两个对数项也相同。这里的误差加在最后的报告值上。

### Cayley 滞后的精确加权容错预算 {#sec-ch31-9-cayley-weighted-lag-budget}

`ARGUED` 沿用[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位及四阶加权 Cayley 矩。每个节点 $z_\rho=(\rho-1)/\rho$ 都在开右半平面。事实上，对 $s=1/2+it$、$|t|\le1/2$，交错 Dirichlet eta 级数给出 $\eta_{\rm Dir}(s)/s=\sum_{k\ge1}\int_{2k-1}^{2k}x^{-3/2}e^{-it\log x}\,dx$。到 $x=e^\pi$ 之前余弦非负，$[1,2]$ 内的实部贡献大于 $(7/4)(1-1/\sqrt2)>1/2$，尾部绝对值至多为 $2e^{-\pi/2}<1/2$。故临界线上 $|t|\le1/2$ 无零点。临界线上 $\operatorname{Re}z_\rho=1-1/[2(t^2+1/4)]$，在每个零点对应的节点上为正。

令 $T_n=(m_{j-k})_{0\le j,k<n}$、$D=\operatorname{diag}(1,-1,\ldots,(-1)^{n-1})$、$S=DT_nD$。对正且共轭对称的节点测度，实首一正交多项式 $P_j=(z-a)Q$ 对 $Q$ 正交，给出 $a=\int z|Q|^2\,d\mu/\int|Q|^2\,d\mu$。根 $a$ 的实部为正。每个实根和每对共轭根都给出系数严格交错的因子。令 $C$ 按升幂排列归一正交多项式的系数，则 $CT_nC^\top=I$、$T_n^{-1}=C^\top C$。对矩阵元 $(i,k)$，每一非零乘积的符号都是 $(-1)^{i+k}$，且最后一行对每个位置均有贡献。故 $S^{-1}$ 逐项严格为正。

给实滞后误差的约束 $|e_k|\le\eta w_k$，其中 $w_k\ge0$，令 $W_{ij}=w_{|i-j|}$ 且 $W\ne0$。首次失去严格正定性的精确预算为

$$
\eta_*=\rho(S^{-1}W)^{-1}
=\lambda_{\max}(S^{-1/2}WS^{-1/2})^{-1}.
$$

由 $D$ 共轭后的误差矩阵 $F$ 满足逐项界 $|S^{-1}F|\le\eta S^{-1}W$。逐次取幂比较给出谱半径上界 $\eta\rho(S^{-1}W)$。低于 $\eta_*$ 时，$S+tF$ 在 $0\le t\le1$ 始终非奇异，因连续性仍正定。在 $\eta_*$ 处取 $e_k=-\eta_*(-1)^kw_k$，使 $F=-\eta_*W$。非负矩阵 $S^{-1}W$ 有正的 Perron 特征值，故 $S-\eta_*W$ 奇异且半正定。统一权重给出交错秩一误差和 $\eta_n=1/K_n(-1,-1)$，其中 $K_n$ 是次数小于 $n$ 的再生核。稀疏权重适用于任意指定的带误差滞后集。

对离散 Cayley 测度，节点只在 $1$ 聚集，故 $L^2(\mu)$ 上乘以 $z-1$ 的算子紧。记 $\varphi_j$ 为首项系数为正的正交归一多项式，则实 Verblunsky 参数满足 $\sqrt{1-\alpha_j^2}=\langle(z-1)\varphi_j,\varphi_{j+1}\rangle\to0$，因为紧算子把此正交归一列送至范数趋零。系数交错给出 $\operatorname{sgn}\alpha_j=(-1)^j$。在 $-1$ 处，Szegő 递推给出

$$
\frac{|\varphi_{j+1}(-1)|^2}{|\varphi_j(-1)|^2}
=\frac{1+|\alpha_j|}{1-|\alpha_j|}\longrightarrow\infty.
$$

故末项主导 $K_n(-1,-1)=\sum_{j<n}|\varphi_j(-1)|^2$。精确统一容错预算满足 $\eta_n\sim|\varphi_{n-1}(-1)|^{-2}$，且 $\eta_{n+1}/\eta_n\to0$。

### 反射 Cayley 四元组的两滞后分辨率 {#sec-ch31-9-two-lag-quartet-resolution}

取由 $\rho=1/2+\alpha+i\gamma$ 生成并在共轭和反射下封闭的合成四元组，其中 $0<|\alpha|<1/2$、$\gamma>0$。写 $z=(\rho-1)/\rho=e^{u+i\theta}$，同高的反射点 Cayley 坐标为 $e^{-u+i\theta}$。取等权或四次权 $w=[\rho(1-\rho)]^{-2}=W+iZ$。反射点的权为 $\bar w$。由[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，实际非平凡零点全在临界线上。每个对称有限截断的等权零点给出单位圆上的正矩测度。整个零点多重集用四次权时矩有限，因为权为 $O(\gamma^{-4})$，高度 $T$ 以内的零点计数为 $O(T\log T)$。[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

若 $W>0$，令 $\tau=Z/W$、$a=m_1/m_0$、$b=m_2/m_0$、$x=\cos\theta$、$y=\sin\theta$、$C=\cosh u$、$S=\sinh u$。四元组给出 $a=Cx-\tau Sy$ 与 $b=(C^2+S^2)(x^2-y^2)-4\tau SCxy$。二阶实 Toeplitz 块恰在 $2a^2-1\le b\le1$ 时半正定。权虚部的一阶项在下边界亏量中抵消。
$$
g=2a^2-1-b=2(1+\tau^2)S^2y^2.
$$
若 $W<0$，对角元为负。若 $W=0$，非零一阶矩 $-4ZSy$ 与零对角也使矩阵不定。投到单位相位后，同高反射点合并。当 $W>0$，投影后的四次权在两相共轭点上各合为正质量 $2W$，归一化相位矩块半正定。

令 $B=\gamma^2+1/4+\alpha^2$、$P=B^2-\alpha^2$。直接得 $S=-\alpha/\sqrt P$、$y=\gamma/\sqrt P$、$g=2(1+\tau^2)\alpha^2\gamma^2/P^2$。当 $\gamma\ge2$，四次权满足 $W>0$，且 $\tau=2k/(1-k^2)$、$k=2\alpha\gamma/(\gamma^2+1/4-\alpha^2)$。两种权均在 $0<|\alpha|<1/2$ 上一致地给出 $g=2\alpha^2\gamma^{-6}(1+O(\gamma^{-2}))$。

在 $\gamma\ge2$ 时有 $0<g<a<1$。等权的 $a$ 为 $B(B-1/2)/P$，四次权修正为 $0\le\tau\alpha\gamma/P\le4/(3P)$，小于等权到一的差 $(B/2-\alpha^2)/P$。另有 $P\ge\gamma^4$、$|\tau|\le4/3$。在 $(a,b)$ 的 $\ell^\infty$ 度量中，到半正定区域的精确距离是 $(4a+1)\epsilon-2\epsilon^2=g$ 的较小非负根。由于 $g<a$ 且 $b+g<1$，误差方形最先接触区域的角点是 $(a-\epsilon,b+\epsilon)$。距离首项为 $(2/5)\alpha^2\gamma^{-6}$。

光学距离取两条欧氏弦距的最大值。在克利福德—霍普夫坐标中，将原始矩对编码为 $p=1+ai+bj$，并读出它对 $i,j$ 的归一化共轭。两轴保留两个原坐标，因为反演用带号横向分量除以 $2/(1+a^2+b^2)$。沿 $(v,w)$ 的微分最大弦速为 $2\sqrt{\max(v^2,w^2)+(bv-aw)^2}/(1+a^2+b^2)$。半正定下边界在 $(a,b)=(1,1)$ 的梯度为 $(-4,1)$。在此弦速度量下，其对偶范数是 $3\sqrt{10}/2$，由对 $-3v-(v-w)$ 使用柯西–施瓦茨不等式得到，方向 $(-3,-2)$ 取等。此方向也使上边界保持松弛。在 $(1,1)$ 的邻域中，坐标光滑且反演有界，最近比较的参数位移为 $O(g)$，故光学距离为 $2g/(3\sqrt{10})(1+O(\gamma^{-2}))$。这个编码模型中的两条有向读数对原始两矩亏量的分辨尺度为 $\alpha^2\gamma^{-6}$。原本的单位相位投影在进入此坐标前便合并四元组。代数和有理样例可用 `experiments/quantum-geometry/replay/two-lag-cayley-quartet-resolution.py` 复算。[克利福德—霍普夫读数](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)

### 逐滞后误差与 Cayley 最小特征值 {#sec-ch31-9-cayley-lag-eigenvalue-ratio}

`ARGUED` 继续使用上述临界线定位，记 $\mu_n$ 为 $T_n$ 的最小特征值，$\eta_n=1/K_n(-1,-1)$ 为统一实滞后误差预算。则

$$
\frac{\mu_n}{\eta_n}\sim\sqrt{\pi n}.
$$

次数 $m$ 的首一正交多项式 $P_m$ 是乘以 $z$ 在次数小于 $m$ 的空间上的压缩算子的特征多项式。在单项式基下，算子将其余单项式提升一阶，将末个单项式送至 $z^m-P_m$。取迹的实部便得 $\sum_{P_m(a)=0}(1-\operatorname{Re}a)=\sum_{j<m}\langle(1-\operatorname{Re}z)\varphi_j,\varphi_j\rangle$。对 Cayley 节点，由零点计数有 $\sum_\ell(1-\operatorname{Re}z_\ell)=\frac12\sum_\ell|1-z_\ell|^2<\infty$，故 Bessel 不等式给此迹一致上界。根都在支撑的凸包内，且 $1-|a|^2\le2(1-\operatorname{Re}a)$。

把 $P_m$ 的绝对系数归一为总和一。每个实根给出 $(x+a)/(1+a)$ 在零和一次的两个权重，每对共轭根给出 $(x^2+2\operatorname{Re}a\,x+|a|^2)/(1+2\operatorname{Re}a+|a|^2)$ 在零、一次和二次的三个权重。全体系数是这些独立整数变量的分布卷积。在 $a=1$，两种因子分别贡献方差 $1/4$ 和 $1/2$，偏离量至多为常数乘 $1-\operatorname{Re}a$。总方差因而是 $V_m=m/4+O(1)$。由紧支撑在开右半平面的条件，每个因子在零和一次的概率都有统一正下界。

令 $\chi_r$ 为每个因子的特征函数。$\prod_r|\chi_r(t)|^2$ 在 $[-\pi,\pi]$ 上不超过 $e^{-cm t^2}$，在零的固定邻域内其对数为 $-V_m t^2+O(m t^4)$。由 Parseval 恒等式，归一系数平方和等于 $(2\pi)^{-1}\int_{-\pi}^{\pi}\prod_r|\chi_r(t)|^2dt$，渐近于 $1/\sqrt{\pi m}$。归一因子是 $|P_m(-1)|$，所以

$$
\|\operatorname{coeff}\varphi_m\|_2^2\sim\frac{|\varphi_m(-1)|^2}{\sqrt{\pi m}}.
$$

由前一节的 Szegő 递推，相邻平方取值之比趋于无穷，平方系数范数也有同样性质。再生核渐近于末项平方取值，而 $\lambda_{\max}(T_n^{-1})$ 介于末项平方系数范数与全部平方系数范数之和之间，两者渐近相等。用 $K_n(-1,-1)$ 除以 $\lambda_{\max}(T_n^{-1})$ 即得上式。

### 哪些 Cayley 高度可到达带符号双侧端点 {#sec-ch31-9-native-cayley-single-endpoint}

固定虚单位方向 $u=(u_1,u_2,u_3)$，令 $h=\cos\alpha+\sin\alpha\,u$。考察是否存在单位起点四元数 $q$ 与赫维茨单位 $L,R$ 使 $h=q^{-1}Lq\overline R$。固定 $R=r_0+\mathbf r$，则 $hR$ 的标量部为 $r_0\cos\alpha-(u\cdot\mathbf r)\sin\alpha$。左单位的标量部取 $0,\pm1/2,\pm1$。每个值都对应一个完整的共轭纬面，两个极点的纬面为单点。

这五个纬面的极角间距至少为 $\pi/6$。极角是到 $1$ 的球面距离，从 $R$ 到 $hR$ 至多改变 $\alpha$。当 $0<\alpha<\pi/6$ 时，匹配只能使用 $R$ 自身的标量部，因此 $u\cdot\mathbf r=-r_0\tan(\alpha/2)$。轴向右单位给出 $u_i=0$，半整数右单位给出 $|\epsilon\cdot u|=\tan(\alpha/2)$，其中 $\epsilon\in\{-1,1\}^3$。标量单位在此邻域只给出极点。[双侧旋子门表](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

对任意模型高度 $\gamma>0$，令 $\alpha_\gamma=2\arctan(1/(2\gamma))$。若实际非平凡零点的正纵坐标为 $\gamma$，取冻结的经典黎曼猜想定理 [@conj-riemann-hypothesis] 为输入，得到 $\rho=1/2+i\gamma$，故 $\alpha_\gamma=\arg((\rho-1)/\rho)$。当 $\gamma>(2+\sqrt3)/2$ 时，三个坐标均非零的固定轴能够匹配，当且仅当某个符号三元组满足 $\gamma=1/(2|\epsilon\cdot u|)$ 且 $0<|\epsilon\cdot u|<2-\sqrt3$。至多两个不同的值可通过筛选。设绝对坐标依次为 $a\ge b\ge c>0$，四个带符号和的绝对值为 $a+b+c$、$a+b-c$、$a-b+c$ 与 $|a-b-c|$。前两个至少为 $a\ge1/\sqrt3$。后两个可同时通过，例如 $(12,10,1)/\sqrt{245}$ 给出几何高度 $\sqrt{245}/6$ 和 $\sqrt{245}/2$。

若允许轴依赖于给定参数，则此范围内任意两个不同的几何高度均可匹配。将它们各取两倍再取倒数，按大小记作 $0<d<e<2-\sqrt3$。令 $c=(e-d)/2$、$A=(e+d)/2$ 和 $a,b=(\sqrt{2-2c^2-A^2}\pm A)/2$。由 $\sqrt{2-2c^2-A^2}>1>A+2c$，这给出一个单位向量的三个有序正坐标，且 $a-b+c=e$，$a-b-c=d$。借助前述定理的临界线定位，这个构造也适用于两个给定的不同实际零点纵坐标，起点四元数可为每个目标分别选取。固定轴能否匹配某个实际高度，取决于相应的几何等式。

固定右因子和目标标量 $t$，使两个单位四元数的虚部同向即可最小化弦距离。所得距离为

$$
2\left|\sin\!\left(\frac{\arccos(\operatorname{Re}(hR))-\arccos t}{2}\right)\right|.
$$

当 $0<\alpha<\pi/12$ 时，每个右因子最近的标量纬面是它自己的纬面。若轴有零坐标，对右因子取最小所得距离为零。若每个坐标都非零而某个带符号和为零，最小距离为 $\alpha^2/(2\sqrt3)+O(\alpha^4)$。在对应半整数右因子上，标量部绝对值从 $1/2$ 变为 $(\cos\alpha)/2$。若坐标及带符号和均非零，最小距离为 $C(u)\alpha+O(\alpha^2)$，其中 $C(u)$ 是 $\min_i|u_i|$ 与 $\min_\epsilon|\epsilon\cdot u|/\sqrt3$ 中较小者。两项分别来自轴向纬面与半整数纬面。方向 $(1,2,3)/\sqrt{14}$ 和 $(1,2,4)/\sqrt{21}$ 分别给出二次情形和线性系数 $1/\sqrt{63}$。

由 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点位于临界线上。代入实际高度对应的 $\alpha_\gamma$，二次情形和线性情形的距离阶分别为 $\gamma^{-2}$ 与 $\gamma^{-1}$。这里的读出是在起点四元数可自由选择时，一个带符号端点的弦距离。固定门词、Hopf 提升或时钟会指定额外的数据。

## 31.9.2 为什么锁死在 1/2？从 2026 形式化证明架构看圆弧链的三大“拉锯平衡” {#sec-ch31-9-2}

如 [§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md) 四次对称整函数反例所示，单凭反射方程 $\xi(s) = \xi(1 - s)$ 本身并不足以阻止零点滑出临界线。为了严格锚定下文对临界线锁死机制的剖析，我们将本书锁文件中关于完备 $\xi$ 端点与反射、凯莱单位圆与托普利茨半正定判据、积分显式公式与平方根阈值、有理阿代尔乘积守恒以及经典 RH 与狄利克雷 GRH 的十条通用冻结定理（绿色 **`LEAN ✓`**）完整列出：

::: {.theorem #thm-ch31-arc-rh-critical-adelic-explicit-anchors title="完备 ξ 读数反射与端点值、凯莱单位圆中线与幂和托普利茨圆周判据、无条件积分显式公式与 RH 平方根幂次门槛、有理阿代尔乘积公式及黎曼猜想与狄利克雷 GRH 定理组" lean="D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta D5/S3/Zeros/CompletedZeta.xi_reading_reflection D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_eq_zero_re"}
在完备黎曼 $\xi$ 函数、凯莱中线几何、积分显式公式、有理数阿代尔嵌入、托普利茨矩阵半正定与狄利克雷 $L$ 函数零点框架下，以下五组十项冻结命题严格成立：

1. **完备 $\xi$ 读数展开、全平面反射对称与两极有理端点值**（[`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta)、[`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection)、[`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values)）：对一切满足 $s \neq 0$ 且 $s \neq 1$ 的 $s \in \mathbb{C}$，$\operatorname{xiReading}(s) = \frac{1}{2}s(s - 1)\operatorname{completedZetaReading}(s)$；对一切 $s \in \mathbb{C}$ 恒有 $\operatorname{xiReading}(1 - s) = \operatorname{xiReading}(s)$；且两端点精确取有理值 $\operatorname{xiReading}(0) = \frac{1}{2}$ 与 $\operatorname{xiReading}(1) = \frac{1}{2}$；

2. **凯莱比单位圆临界线充要判据与有限幂和托普利茨半正定圆周锁**（[`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)、[`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)）：对任意 $s \in \mathbb{C}$，凯莱比 $\operatorname{cayleyRatio}(s) = \frac{s - 1}{s}$（按 Lean 全函数除法在 $s = 0$ 处取值 $0$）满足 $\lVert\operatorname{cayleyRatio}(s)\rVert = 1 \iff \operatorname{Re}(s) = \frac{1}{2}$；对满足倒共轭置换不变 $u(\sigma(j)) = (\overline{u(j)})^{-1}$ 的任意有限非零复数族 $u : \operatorname{Fin}\,m \to \mathbb{C}$ 及满足 $\lvert\operatorname{range}(u)\rvert \le N + 1$ 的 $N \in \mathbb{N}$，幂和托普利茨矩阵 $[p_{j-k}]_{0 \le j,k \le N}$（$p_n = \sum_j u_j^n$）半正定当且仅当对一切 $j$ 有 $\lVert u(j)\rVert = 1$；

3. **积分显式公式与平方根幂次门槛**（[`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)、[`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)）：对一切实数 $y > 0$，按重数遍历全体非平凡零点的积分显式和 $\operatorname{actualH}(y) = \sum_\rho \frac{e^{y\rho}}{\rho(1 - \rho)}$ 无条件恒等于 $U(e^y) - \ln(2\pi) + \operatorname{trivialT}(y)$；用 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 填入幂次门槛定理的参数 `hRH : RiemannHypothesis`（即 `riemannZeta` 除负偶数 $-2(n+1)$ 与 $1$ 外的全体零点均满足 $\operatorname{Re}(\rho) = \frac{1}{2}$），对一切实数 $\theta \in \mathbb{R}$ 有 $\lim_{x \to +\infty} U(x)/x^\theta = 0 \iff \frac{1}{2} < \theta$；

4. **非零有理数阿代尔有限乘积守恒公式**（[`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)）：对一切非零有理数 $x \in \mathbb{Q} \setminus \{0\}$，其实绝对值与遍历全体素数的有限支撑乘积 `finprod` 满足 $\lvert x\rvert \cdot \prod^{\mathrm{fin}}_{p : \mathrm{Nat.Primes}} \operatorname{padicNorm}(p, x) = 1$；

5. **黎曼猜想与狄利克雷广义黎曼猜想**（[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)）：每个满足 $\zeta(\rho) = 0$ 且 $\rho \notin \{1, -2, -4, \ldots\}$ 的复数 $\rho$ 均满足 $\operatorname{Re}(\rho) = \frac{1}{2}$（`RiemannHypothesis`）；且对每个正模数 $q \ge 1$ 与模 $q$ 的狄利克雷特征 $\chi$，开临界带 $0 < \operatorname{Re}(\rho) < 1$ 内每个满足 $L(\rho, \chi) = 0$ 的零点亦满足 $\operatorname{Re}(\rho) = \frac{1}{2}$（`DirichletLZerosOnLine`）。
:::

::: proof
第 1 款由 `completedRiemannZeta₀` 去极点恒等式、对称性 $\Lambda_0(1 - s) = \Lambda_0(s)$ 与多项式因子 $s(s - 1)$ 在 $s \in \{0, 1\}$ 处归零直接给出；第 2 款由恒等式 $\lvert s - 1\rvert^2 - \lvert s\rvert^2 = 1 - 2\operatorname{Re}(s)$ 及拉格朗日插值检验向量对单位圆秩一正权外积分解双向证得。

第 3 款在 `WholeFormula` 中由 $\operatorname{Re}(s) = 2$ 竖直拉普拉斯变换对消与 $L^1$ 傅里叶反演导出无条件显式恒等式，并在 `RHPowerThreshold` 中使用 `hRH` 确立 $\frac{1}{2} < \theta$ 充要门槛；第 4 款对分子分母素因子分解逐素数对消实绝对值与 `padicNorm` 有限乘积证得恒等于 $1$；第 5 款在 `D5/S3/Zeros/GRH` 中由 $\theta$-提升协体积不等式导出的单侧加权素数余项界配合极性朗道引理的实留数符号条件与二次扭曲的不抵消性，给出 $\operatorname{Re}(s) > \frac{1}{2}$ 处的不消失性（主特征排除 $s = 1$），再由函数方程排除左半临界带零点并在模 $q = 1$ 处推出经典结论。完整证明由 Lean 内核检查。
:::

现在审视 2026 年 11 月 Levent Alpöge 公布的 Lean 4 形式化证明架构及其在 `D5/S3/Zeros/GRH`（约 $76{,}000$ 行 `lsernau/grh-lean` 紧凑版与配套导读专著 *Symmetry on the Critical Line*）中的模块化实现：为什么全体非平凡零点被分毫不差地锁死在 $\sigma = \frac{1}{2}$，而不是 $\frac{3}{5}$ 或 $\frac{4}{7}$？其底层由三大环环相扣的数学引擎驱动，而每一台引擎都在 `OmegaMath` 的极小圆弧几何中亮出清晰的结构对应（`手工推导` / `MODEL`）：

### 31.9.2.1 朗道单侧正性与无折角斜坡平滑核 {#sec-ch31-9-2-1}

若直接对冯·曼戈尔特函数做平直硬截断 $\psi(x) = \sum_{n \le x} \Lambda(n)$，不连续阶跃核 $\mathbf{1}_{u \ge 1}$ 的梅林变换仅为 $\frac{1}{s}$，在竖直线上仅按 $\mathcal{O}(\lvert t\rvert^{-1})$ 慢衰减并激发出剧烈的边界吉布斯—图兰假零点尖刺（[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)）。反之，将不连续阶跃替换为在 $u = 1$ 处连续闭合的**分段线性斜坡平滑核** $k_{\mathrm{ramp}}(u) := (u - 1)_+ = \max(u - 1, 0)$，构造积分平滑和 $\psi_1(x) = \sum_{n \le x}\Lambda(n)\bigl(\frac{x}{n} - 1\bigr)$。这里 $\Lambda(p^j)=\log p$（$p$ 为素数，$j\ge1$），其余情形取零。扣除主项后得到 $U(x)=\psi_1(x)-x\log x+(1+\gamma)x$，其中 $\gamma$ 为欧拉常数。斜坡核的梅林变换具有二次竖直衰减。第二式的 `hRH` 由冻结的 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供。

$$
\begin{aligned}
\int_1^\infty (u - 1)\,u^{-s}\,\frac{du}{u} &= \frac{1}{s - 1} - \frac{1}{s} = \frac{1}{s(s - 1)} \qquad (\operatorname{Re}(s) > 1), \\
\lim_{x \to +\infty}\frac{U(x)}{x^\theta} = 0 &\Longleftrightarrow \theta > \frac{1}{2},
\end{aligned}
$$

第一式的分母对应积分显式公式中的零点权重 $1/(\rho(1-\rho))$。第二式表明对每个 $\beta=\tfrac12+\varepsilon$（$\varepsilon>0$），$x^\beta-U(x)$ 在充分大的 $x$ 上非负，起点可依赖于 $\varepsilon$。令 $v=\log x$ 并除以 $e^v$，同一不等式写成 $e^{-v}U(e^v)\le e^{(\beta-1)v}$。[`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)、[`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)

冻结的广义黎曼猜想证明使用二次扭曲的余项。取素数 $d\equiv7\pmod8$ 与正整数 $M$，且 $(M,d)=1$。设 $\chi_d(n)=(n/d)$，权重 $w(n)=\Lambda(n)(1-\chi_d(n))$ 用于 $n\equiv1\pmod M$，其余取零。若 $C_{d,M}=\operatorname{Re}\operatorname{logDerivMean}(d,M,1)$，则对 $x>0$，斜坡尺度下的带扭曲余项为 $A_{d,M}(x)=R_w(x)-x\log x/\varphi(M)-xC_{d,M}$，其中 $R_w(x)=\sum_n w(n)(x/n-1)_+$。冻结引理以 $E(v)=e^{-v}A_{d,M}(e^v)=\operatorname{primeError}(d,M,e^v)$ 给出留数函数为 $r$ 的 `IsPolar` 表示。[`primeError_eq_sum`](lean:D5/S3/Zeros/GRH/New/Endgame/PrimeError.primeError_eq_sum)、[`isPolar_primeError`](lean:D5/S3/Zeros/GRH/New/Endgame/PrimeError.isPolar_primeError)

对 $\beta>0$，极性朗道引理同时要求 $E(v)\le e^{(\beta-1)v}$ 最终成立，以及对每个实数 $x>\beta$ 有 $\operatorname{Re}r(x)\ge0$。前一条件在斜坡尺度下等价于 $x^\beta-A_{d,M}(x)\ge0$ 最终成立。由此可推出 $\operatorname{Re}\rho>\beta$ 时 $r(\rho)=0$。留数含原函数与扭曲函数在同一点的零点重数之差，因此还需选择在目标处不消去重数的扭曲，才可从留数消失排除该零点。[`IsPolar.landau`](lean:D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.IsPolar.landau)、[`exists_entireL_quadTwist_ne_zero`](lean:D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/ZeroFreeTwist.exists_entireL_quadTwist_ne_zero)

在几何对照下（`MODEL`），用连续斜坡核抹除阶跃尖刺，恰如极小圆弧体 $\mathcal{B}_\Omega$ 用二阶光滑圆弧腰部（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）一举消除平直光锥小菱形 $\diamondsuit$ 在赤道中点 $u = \frac{1}{2}$ 处的 $90^\circ$ 导数折角棱 $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$（[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)）！

八分球地址给出了一个可精确核验的正系数模型。给长度 $L$ 的地址 $w$ 赋权 $D(w)^{-t}$，其中 $t\ge0$，$D(w)$ 是三个本原列的格指数。将同层权重全部记在整数 $n=4^L$ 上，其余系数取零。每层的三个角分支保持指数，一个中心分支使指数加倍，故 $a_{4^L}=(3+2^{-t})^L$。在收敛半平面，狄利克雷级数为 $1/[1-(3+2^{-t})4^{-s}]$，实收敛横坐标 $\log_4(3+2^{-t})$ 处确有简单极点。这个地址模型同时满足系数非负和整数格体积下界，横坐标严格大于 $1/2$。实际素数余项的半平面控制还用到上文的单侧估计。（手工推导：[§30.7.3](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-3) 给出中心胞次数为 $k$ 的地址有 $\binom{L}{k}3^{L-k}$ 个、格指数为 $2^k$，由二项式定理 $\sum_k\binom{L}{k}3^{L-k}2^{-kt}=(3+2^{-t})^L$；因 $3+2^{-t}>2$，横坐标大于 $1/2$。）

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="landau-ramp-smoothing-vs-diamond-crease" height="520"}
**朗道单侧正性斜坡平滑核对比平直阶跃与菱形 $90^\circ$ 折角实验卡（`landau-ramp-smoothing-vs-diamond-crease`）。** 左台并置半透明品红色外切光锥小菱形 $\diamondsuit$ 在 `u = 1/2` 处的品红色 $90^\circ$ 折角环（$\Delta w' = -2$）与紫色极小圆弧体 $\mathcal{B}_\Omega$ 的青色光滑腰环（$\Delta w' = 0$），右板对照品红色阶跃虚线 $1[t \ge 1]$、青色连续斜坡 $(t - 1)_+$ 与墨色插值核；将琥珀色手柄由 $\lambda = 0$ 推至 $\lambda = 1$，折角斜率跳变 $-2(1-\lambda)$ 与 $t = 1$ 处品红色尖刺高 $1 - \lambda$ 同步归零（见 [@thm-ch31-arc-rh-omega-axiom-free-anchors]、[@thm-ch31-arc-rh-critical-adelic-explicit-anchors]）。
:::

### 31.9.2.2 自守格拉姆行列式上界与阿代尔乘积公式刚性下界 {#sec-ch31-9-2-2}

算术 $\theta$ 提升论证中的余体积界适用于在相应假设下选取的非退化辅助数据。模 $1$ 的 `HypsAlt` 构造使用 $\theta$ 提升、伽罗瓦表示、余体积界与局部匹配。下面的欧氏格拉姆计算给出一个具体对照。[@rem-ch31-alpoge-landau-seesaw-literature] [附录 M.1 的算术输入](ch34-s28-s03-s01-sampling-windows.md#sec-ch34-s28-s03-s01-sampling-windows)

取三个非零整四元数 $a,b,c$，内积取 $\mathbb R^4$ 上的标准欧氏内积。记 $(v_1,v_2,v_3)=(a,b,c)$，令 $G=[\langle v_i,v_j\rangle]$。归一化前的格拉姆行列式是整数 $N=\det G$，并记 $P=\lVert a\rVert^2\lVert b\rVert^2\lVert c\rVert^2>0$。把 $G$ 的第 $i$ 行和第 $i$ 列各除以 $\lVert v_i\rVert$，便得到单位向量的格拉姆矩阵。它的行列式 $\operatorname{detGram3}(a,b,c)=N/P$ 是这三个单位向量张成的平行体的体积平方。由 $x^{\mathsf T}Gx=\lVert\sum_i x_i v_i\rVert^2$ 可知，$G$ 半正定，且 $N>0$ 当且仅当 $a,b,c$ 线性无关。阿达马不等式给出 $N\le P$。

设非零有理行列式 $q$ 的既约分母整除正整数 $D$。那么 $Dq$ 是非零整数，对每个素数 $p$ 都有 $\operatorname{padicNorm}(p,Dq)\le 1$。对 $Dq$ 应用乘积公式，得到 $\lvert Dq\rvert=\left(\prod_p^{\mathrm{fin}}\operatorname{padicNorm}(p,Dq)\right)^{-1}\ge 1$，所以 $\lvert q\rvert\ge 1/D$。当 $N>0$ 时，整数下界 $N\ge1$ 除以 $P$ 就给出归一化下界 $1/P$。[`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)

$$
\begin{aligned}
0\le N/P &\le 1,\\
1/P\le N/P &\le 1 \qquad (N>0).
\end{aligned}
$$

对 $(\mathbf{1},p_{1/2},q_{1/2})$，范数平方分别为 $1,2,2$，且 $N=1$，所以归一化行列式恰好达到下界 $1/P=1/4$。冻结的正交三元组结果用 `IntRatio.Equivalent` 表达同一个等式。[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)

对 $(\mathbf{1},p_{1/2},p_{1/2}^{2})$，第三个向量等于 $2(p_{1/2}-\mathbf{1})$，所以三者线性相关。此时 $P=8$，而 $N/P=0$。正下界以 $N>0$ 为前提。

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="gram-covolume-adelic-product-floor" height="520"}
**格拉姆余体积阿达马上界与阿代尔乘积公式整性地板实验卡（`gram-covolume-adelic-product-floor`）。** 三条青色单位向量张成的紫色平行体，其体积平方为归一化格拉姆行列式 $N/P$。其中 $N=\det G$ 由原来的整四元数 $a,b,c$ 计算，$P=\lVert a\rVert^2\lVert b\rVert^2\lVert c\rVert^2$ 是它们的范数平方之积。虚线立方体标出阿达马上界 $1$。当 $N$ 是正整数时，青色地板 $1/P$ 给出 $N/P$ 的下界。拖动琥珀色手柄可切换五组三元组。`(1, pHalf, qHalf)` 的 $N=1$、$P=4$，所以 $N/P=1/4$ 恰好达到下界。第五站的共线倍增给出 $N=0$、$P=8$、$N/P=0$，图上标出参考值 $1/8$（见 [@thm-ch31-arc-rh-omega-axiom-free-anchors]、[@thm-ch31-arc-rh-critical-adelic-explicit-anchors]）。
:::

### 31.9.2.3 m 步 θ-提升链的平方根最小作用量拉锯平衡 {#sec-ch31-9-2-3}

**平方根指数在拉锯代价模型中如何出现？** 2026 证明架构中的自守内积控制涉及库德拉（Kudla）的**拉锯对偶恒等式（seesaw identity）**、$\theta$-提升（theta-lift）与正定紧致群／正定整格（`文献结果`，见上节）。本书的紧致三维球面赫维茨晶核与拉马努金素旋子赫克格（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)、[`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces)）提供几何对照。在尺度 $x>0$ 上，以 $m$ 步中继链定义两股反向拉扯的玩具代价（`MODEL`）：

- **两端入口切向误差 $\mathcal{E}_{\mathrm{end}}(m):=\frac{x}{m}$**：以反比下降模拟中继加密时首尾极点 `0` 与 `1` 的入口残差；
- **中段分母曲率税 $\mathcal{E}_{\mathrm{mid}}(m):=m$**：以线性增长模拟中继步数增加时的中段代价，类比有理阿代尔分母复杂度。

将两个模型代价相加，平方配方法（AM–GM 不等式，`手工推导`）对正实数 $m$ 给出唯一全局极小值：

$$
\mathcal{E}_{\mathrm{total}}(m; x) \;=\; \frac{x}{m} + m \;=\; \left(\sqrt{\frac{x}{m}} - \sqrt{m}\right)^2 + 2\sqrt{x} \;\ge\; 2\,x^{\mathbf{1/2}},
$$

$$
\frac{x}{m}=m \quad \Longleftrightarrow \quad m=m_*=\sqrt{x} \quad \Longrightarrow \quad \mathcal{E}_{\mathrm{total}}(m_*;x)=2\sqrt{x}.
$$

若将 $m$ 限制为正整数，相邻差为 $\mathcal E_{\mathrm{total}}(m+1;x)-\mathcal E_{\mathrm{total}}(m;x)=1-x/[m(m+1)]$。差值随 $m$ 严格递增，故当且仅当 $x=m(m+1)$（$m\ge1$ 为整数）时有两个并列最优步数 $m,m+1$。例如 $x=2$ 时，$m=1,2$ 的总代价均为 $3$。

在极小圆弧几何视角下（`MODEL`），正如琴森凸性使连接 `0` 与 `1` 的 $m$ 段圆弧链在等步角对称分配时取得最小累积正矢，步数过少（$m\ll\sqrt{x}$）时入口模型代价占优，步数过多（$m\gg\sqrt{x}$）时分母模型代价占优。连续模型在 $m_*=\sqrt{x}$ 达成 `1 : 1` 等权平衡。实际 RH 证明的指数来自算术单侧估计。附录 M.1 所述模 $1$ 的论证在 `TopG` 族与模 $1$ 宿主等相应假设下，固定损失指数 $e_D=2,e_L=0$，对每个充分小的 $\varepsilon>0$，以 $m\le x^{1/2+\varepsilon/2}$ 及群大小、特征权重和误差界导出 $U(x)\le x^{1/2+9\varepsilon}$，在任意晚的整段窗口 $[Y,Y^{3/2}]$ 上成立。取充分小的 $\varepsilon>0$ 并应用单侧窗口判据，得到 RH。$x/m+m$ 的最小值只给出本模型的平方根尺度。[附录 M.1 的算术单侧估计及假设](ch34-s28-s03-s01-sampling-windows.md#sec-ch34-s28-s03-s01-sampling-windows)

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="theta-lift-m-step-seesaw-sqrt-balance" height="520"}
**$m$ 步 $\theta$-提升链拉锯代价模型（MODEL）与 $x^{1/2}$ 平方根鞍点实验卡（`theta-lift-m-step-seesaw-sqrt-balance`）。** 在基准尺度 $X = 64$ 下，左台紫色纺锤 $\mathcal{B}_\Omega$ 上并列两端品红色切向喇叭 $X/m$、$m$ 根紫色中段横档与青色总误差链，底部墨色拉锯横梁两端悬挂 $X/m$ 与 $m$，右板同步绘制品红色曲线 $X/m$、紫色直线 $m$ 与青色总和包络；在唯一平方根鞍点 $m_* = \sqrt{X} = 8$（`8 + 8 = 16 = 2√64`）处链条贴合纺锤且横梁持平，拖动右端琥珀色手柄偏离 $m_*$ 即可直观对比欠剖分与过剖分的双向失衡（见 [@thm-ch31-arc-rh-omega-axiom-free-anchors]）。
:::

### 哪些有限 Li 读数保留径向偏移？ {#sec-ch31-9-li-radial-projection}

由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非平凡泽塔零点 $\rho$ 的实部均为 $1/2$，故其 Cayley 旋子 $z=1-1/\rho$ 位于单位圆上。为比较[Li 矢高模型](ch34-s30-arc-body-calculus-and-finite-stokes.md#prop-ch34-li-sagitta-frozen)的有限读数，取相位为 $\pm\theta_j$、径向对数为 $\pm\eta_j$ 的合成四重组。径向投影把两种半径都置为一，并保留各项重数。一组对第 $n$ 项 Li 和的贡献为 $4-4\cos(n\theta_j)\cosh(n\eta_j)$，与投影和之差为 $-4\cos(n\theta_j)(\cosh(n\eta_j)-1)$。

取 $K$ 个四重组，令 $\theta_j=(2j+1)\pi/(2K)$、$0\le j<K$，并固定共同径向偏移 $\eta>0$。这 $2K$ 个单位相位是 $z^{2K}=-1$ 的全部根。它们的第 $n$ 次幂和为零，除非 $n=2Km$，此时为 $2K(-1)^m$。故前 $2K-1$ 个 Li 读数与单位相位投影完全相同。第 $2K$ 项首次不同，第 $4K$ 项首次为负。

对 $K$ 个四重组，首次差异的序号已达上界。原旋子和投影旋子的首一根多项式均为 $4K$ 次，常数项为一。四重组对取倒数封闭，所以系数回文。Newton 恒等式由前 $2K$ 个幂和确定前 $2K$ 个系数，其余由回文确定。若这些 Li 读数也一致，则两组带重数的根必相同。

**用有限矩阵识别离圆（手工推导）。** 对按重数计的 $K$ 个四重组，取 $m_n=(4K)^{-1}\sum_z z^n$。有限 Li 读数给出 $m_n=1-\Lambda_n/(4K)$，并有 $m_0=1$、$m_{-n}=m_n\in\mathbb R$。令 $x=(z+z^{-1})/2$，将共轭的 $x$ 归为一类，共得 $r\le K$ 类。那么矩阵 $T=(m_{j-i})_{0\le i,j\le 2r}$ 半正定当且仅当全部旋子在单位圆上。

对实系数多项式 $f(z)=\sum_{j=0}^{2r}c_jz^j$，有

$$
c^{\mathsf T}Tc=\frac1{4K}\sum_z f(z)f(z^{-1}).
$$

若每个旋子在单位圆上，右边是模平方的平均。若有非实的 $x$，取 $f(z)=z^rP(x)$，其中 $P$ 为次数至多 $r$ 的实多项式。在每类代表上要求 $\operatorname{Re}P(x)=0$。$r$ 个齐次条件容许非零解。若解在全部代表上取零，共轭对称性会给出多于 $r$ 个根。因此至少一个 $P(x)$ 为非零纯虚数。每个四重组的贡献为 $\operatorname{Re}(P(x)^2)/K$，总和严格为负。

若所有代表 $x$ 为实数且有 $x_*\notin[-1,1]$，以次数为 $r-1$ 的多项式 $Q$ 在其余代表上取零，再令 $f(z)=z^r(z-z^{-1})Q(x)$。各项为 $-4(x^2-1)Q(x)^2$，仅 $x_*$ 留下负项。其余情形中 $x\in[-1,1]$，而 $z^2-2xz+1=0$ 的两根均在单位圆上。

前述共同径移例给出 $T_{2K-1}=I$。加入第 $2K$ 阶矩后，单位向量 $(e_0+e_{2K})/\sqrt2$ 的二次型变成 $1-\cosh(2K\eta)$，所以统一的 $2K$ 界达到。此例的矩阵正性在第 $2K$ 阶就失效，单个 Li 读数到第 $4K$ 阶才出现负值。

若每个实际相位偏离标定值 $\theta_j$ 达 $\Delta_j$，同一个向量给出

$$
1+m_{2K}=1-\frac1K\sum_j\cos(2K\Delta_j)\cosh(2K\eta_j).
$$

设每个相位误差独立满足 $|2K\Delta_j|\le q_j\le\pi/2$，并且误差区间内的制备在模型中均可取。使该二次型最大的选择在区间端点，故最坏情形只需将余弦替换成 $\cos q_j$。若最后一阶矩的测量误差至多为 $\varepsilon$，记录的二次型小于 $-\varepsilon$ 即可认证负性。在小偏移下，二次型的首项为 $2K\sum_j(\Delta_j^2-\eta_j^2)$。相位漂移与径移在同一阶竞争。

由逆映射 $\rho=1/(1-z)$，当 $z=e^\eta e^{i\theta}$ 时，横向偏移与高度分别为

$$
\operatorname{Re}\rho-\tfrac12=-\frac{\sinh\eta}{2(\cosh\eta-\cos\theta)},\qquad
\operatorname{Im}\rho=\frac{\sin\theta}{2(\cosh\eta-\cos\theta)}.
$$

当 $\cos\theta<e^{-|\eta|}$ 时，各点在开临界带内。取 $\eta=\alpha(\pi/(2K))^2$，其中 $0<\alpha<1/2$ 固定，即满足此条件。最小相位处的横向偏移绝对值趋于 $\alpha$，高度渐近于 $2K/\pi$。在这个合成比较中，即使横向偏移趋于固定非零值，起初的有限读数仍完全一致。

若预先标定相位并允许各个 $\eta_j$ 独立变化，$K$ 个指定读数即可恢复径移平方 $u_j=\eta_j^2$。取 $\nu_0=2K$、$\nu_i=i$，其中 $1\le i<K$。正交余弦矩阵 $U$ 的第零行恒为 $1/\sqrt K$，其余元素为 $\sqrt{2/K}\cos(i\theta_j)$。因 $\cos(2K\theta_j)=-1$，第 $2K$ 项 Li 残差提供常数行。将各项残差除以 $-2\nu_i^2$ 并按行归一，常数行再变号，得到

$$
F_i(u)=\sum_j U_{ij}\frac{2(\cosh(\nu_i\sqrt{u_j})-1)}{\nu_i^2}.
$$

$U^{\mathsf T}F(u)$ 的首项为 $u$。第 $m\ge2$ 次项为 $2U^{\mathsf T}\operatorname{diag}(\nu_i^{2m-2})Uu^{\circ m}/(2m)!$。于是，在 $0\le u_j\le M$ 的盒上，余项 $R(u)=U^{\mathsf T}F(u)-u$ 的欧氏 Lipschitz 常数至多为 $\sinh z/z-1$，其中 $z=2K\sqrt M$。当 $z\le1$ 时，归一化读数映射的 Lipschitz 下界为 $2-\sinh1$。若比较点须在开临界带内，选择估计闭盒的各坐标上界，使 $\cos\theta_j<e^{-\eta_j}$ 在盒内处处成立。

若标定的单位圆基线已知，且每个原始 Li 读数的误差至多为 $\varepsilon$，则归一化后的欧氏误差至多为

$$
\varepsilon\left[\frac1{64K^5}+\frac1{2K}\sum_{n=1}^{K-1}\frac1{n^4}\right]^{1/2}.
$$

对归一化数据 $y$，迭代 $v\mapsto\Pi(U^{\mathsf T}y-R(v))$，其中 $\Pi$ 是到容许盒的坐标投影。投影不扩张距离，该映射为压缩映射。所得平方径移误差至多为归一化读数误差除以 $2-\sinh1$。开平方即可得出各径移的误差界。由区域不变性，少于 $K$ 个连续实读数无法识别开 $K$ 维盒内的任意径移。共同径移恰好不出现在前 $K-1$ 个所选频率中，第 $2K$ 项给出这个自由度。

---

## 31.9.3 极小圆弧体与黎曼临界线的四重对偶总表及离轴破缺定量审计 {#sec-ch31-9-3}

我们将极小圆弧体与黎曼临界线赤道谱守恒及 $m$ 步拉锯平衡模型、四重对偶总表、冻结定理与经典文献边界及精确有理对账算例正式汇总如下：

::: {.definition #def-ch31-arc-body-riemann-seesaw-duality title="极小圆弧体与黎曼临界线赤道自对偶谱守恒及 m 步拉锯平衡模型（MODEL）"}
在三元流形 $\mathbb{T}_3 \cong S^3(1)$ 与原初极小圆弧时空体 $\mathcal{B}_\Omega$ 上，定义**赤道自对偶谱守恒与拉锯平衡综合模型**（`MODEL`）$\mathfrak{S}_{\mathrm{ARC\text{-}RH}} = \bigl(\mathcal{B}_\Omega,\; \{0, \frac{1}{2}, 1\},\; k_{\mathrm{ramp}},\; \det\mathbf{G},\; \mathcal{E}_{\mathrm{total}}(m; x)\bigr)$：

1. **`0 · 1/2 · 1` 腔体—临界带三锚映射**：将 $\mathcal{B}_\Omega$ 的过去出发极点 $u = 0$、光滑最大腰宽赤道 $u = \frac{1}{2}$（$\Delta w_+'(\frac{1}{2}) = 0$）与未来闭合极点 $u = 1$ 对读为完备 $\xi(s)$ 的边界端点 $\{0, 1\}$（$\xi(0) = \xi(1) = \frac{1}{2}$）与凯莱单位圆临界脊线 $\operatorname{Re}(\rho) = \frac{1}{2}$（$\lVert(\rho - 1)/\rho\rVert = 1$）；

2. **斜坡消刺与格拉姆—阿代尔非退化体积夹逼**：以连续斜坡核 $k_{\mathrm{ramp}}(u) = (u - 1)_+$（梅林核 $\frac{1}{s(s-1)}$）对读 $\mathcal{B}_\Omega$ 消除平直菱形 $90^\circ$ 中点折角棱，并以非退化格拉姆余体积的正下界 $\det\mathbf{G} \ge \mathcal{F}_{\mathrm{Adelic}}(D) > 0$ 对读阿代尔乘积守恒与正交双弧体积非退化；

3. **$m$ 步中继链平方根代价模型**：对尺度 $x>0$，玩具总代价 $\mathcal{E}_{\mathrm{total}}(m;x):=\frac{x}{m}+m\ge2\sqrt{x}$ 在正实数 $m_*=\sqrt{x}$ 处唯一等权最小，整数步数在 $x=m(m+1)$ 时可能并列。平方根尺度与 $\sigma=\frac12$ 作模型对照，实际 RH 的指数来自上文引用的算术单侧估计。以 $\delta>0$ 时的幂次分裂 $X^{1/2+\delta}-X^{1/2-\delta}>0$ 表征反事实离轴腔体撕裂（$X>1$）。
:::

下表沿四个结构维度汇总 $\mathcal{B}_\Omega$ 几何性质、黎曼临界线与 2026 证明架构核心机制及反事实离轴破缺后果（`MODEL`）：

| 对偶与审计维度 | 极小圆弧时空体 $\mathcal{B}_\Omega$（`OmegaMath` 原胞） | 黎曼猜想 $\operatorname{Re}(\rho) \equiv \frac{1}{2}$ 与 2026 证明架构机制 | 反事实破缺后果（假想存在离轴零点 $\delta > 0$） |
| :--- | :--- | :--- | :--- |
| **1. 因果与对称结构** | `0 ⇉ 1/2 ⇉ 1` 共轭双圆弧（$Q = \frac{1}{2}$），赤道 $u = \frac{1}{2}$ 跨过去—未来自对偶镜像 | $\xi(s) = \xi(1 - s)$，$\xi(0) = \xi(1) = \frac{1}{2}$，非平凡零点全锁在单位圆脊线 $\sigma = \frac{1}{2}$ | 正逆演化模长失衡 $X^{1/2+\delta} \neq X^{1/2-\delta}$，双圆弧在极点 `1` 撕裂不闭合 |
| **2. 体积与非退化锁** | 母公理格拉姆半正定 $\det\mathbf{G}_n \ge 0$，正交双弧余量 $\operatorname{detGram3} = \frac{1}{4} > 0$ | 自守辅助向量格拉姆行列式阿达马上界配非退化情形的整性／乘积公式正下界 $N\ge1$ | 幂和托普利茨核跌入负特征值 $\lambda_{\min} < 0$，圆弧胞坍缩为零体积平直片 |
| **3. 最优步数与 `1/2` 模型尺度** | 琴森凸性使 $m$ 段圆弧链在对称等分步角处最小化累积正矢 | 拉锯代价（`MODEL`）$\frac{x}{m}+m$ 在正实数 $m_*=\sqrt{x}$ 处最小，为 $2\sqrt{x}$。实际 RH 指数见附录 M.1 的算术单侧估计 | 边界切向误差发散（$m \ll \sqrt{x}$）或中间素分母复杂度雪崩（$m \gg \sqrt{x}$） |
| **4. 各向同性谱磨光** | 赫维茨／LPS 素旋子（`hurwitz_core_unit`、`lps_hecke_traces`）编织无折角圆弧纺锤 | 狄利克雷 GRH 保证全部模 $q$ 互素同余类 $\pi(X; q, a)/X$ 一致 $O(X^{-1/2}\ln(qX))$ 平方根相消 | 素数分布出现方向性偏聚褶皱，流形退化出 $90^\circ$ 光锥小菱形折角尖刺 |

::: {.remark #rem-ch31-alpoge-landau-seesaw-literature title="冻结的 RH 与狄利克雷 GRH、经典数论与自守提升文献及未决开放前沿边界（文献结果 / OPEN）"}
为严守本书认识论分层契约，我们将冻结定理、经典数学文献与未决开放边界明确区分如下：

1. **经典解析数论、行列式与自守拉锯对偶文献（`文献结果`，超出 [@thm-ch31-arc-rh-omega-axiom-free-anchors]–[@thm-ch31-arc-rh-critical-adelic-explicit-anchors] 的部分未在本书锁文件形式化）**：完备 $\xi(s)$ 函数方程与临界线猜想源于 B. Riemann（1859）；非负系数狄利克雷级数在收敛横坐标实轴点必有奇点的单侧正性引理源于 E. Landau（*Math. Ann.* **61**, 527–550, 1905）；正定格拉姆行列式对角积上界源于 J. Hadamard（*Bull. Sci. Math.* **17**, 240–246, 1893）；正交—辛／酉群对偶约化对的 $\theta$-提升拉锯恒等式（seesaw dual reductive pairs）源于 S. S. Kudla（*Progr. Math.* **46**, 244–268, 1984）；紧致四元数拉马努金素旋子图源于 A. Lubotzky, R. Phillips & P. Sarnak（*Combinatorica* **8**, 261–277, 1988）。

2. **2026 年 Lean 4 形式化证明来源、锁文件冻结导入与证明导读文献（`LEAN ✓` + `文献结果`）**：经典黎曼猜想与全体正模数狄利克雷广义黎曼猜想由 Levent Alpöge 于 2026 年 11 月 20 日发布的 `175,187` 模块 Lean 4 形式化证明确立（技术说明见 [`alpo.ge/remark.pdf`](https://alpo.ge/remark.pdf)，经 2026 年 11 月 21 日 Lean 与 Mathlib 联合声明核验并由 `lean4lean`、`nanoda`、`con-leche` 独立内核重放，见 [§22.4](ch22-s04-critical-line-and-rh.md) [@conj-riemann-hypothesis]）；沿用同一 Stepanov / $\theta$-提升协体积方法的约 $76{,}000$ 行精简版（[`lsernau/grh-lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md)）已导入并冻结于 `trureturing@dev` 模块 `D5/S3/Zeros/GRH`（导出 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与 [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)，仅依赖标准三公理 `{propext, Classical.choice, Quot.sound}`，佩绿色 `LEAN ✓` 徽章；证明架构导读专著见 *Symmetry on the Critical Line: How the Riemann Hypothesis Is Proved*，[`rh.trureturing.org`](https://rh.trureturing.org/riemann-hypothesis/en/)）。将冻结定理 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 代入 [@thm-ch31-arc-rh-critical-adelic-explicit-anchors] 第 3 款 [`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff) 消去前提 `hRH` 得到无条件 $\lim_{x\to\infty} U(x)/x^\theta = 0 \iff \theta > \frac{1}{2}$，属一步 `手工推导`。

3. **严格保持开放的前沿问题（红色 `OPEN`）**：上述形式化证明**不推出**希尔伯特—波利亚自伴算子谱实现与无限制全支集 GUE 数方差（[@prob-ch31-hilbert-polya-and-full-gue-duality]）、不调用 $\theta$-提升证明的独立初等舒尔—埃尔米特—比勒修饰因子构造（[@prob-ch34-schur-hb-kernel-positivity-bridge]）、跨算术枢轴乘性子树移位纠缠面积律（[@prob-ch34-arithmetic-pivot-area-law]）、非平凡零点单重性、一般代数数域戴德金 $\zeta_K$ 扩展黎曼猜想（`ERH`）与高阶自守 $L$ 函数全广义黎曼猜想（`Grand RH`），亦不推出连续统四维自旋-$2$ 引力动力学涌现（[@prob-ch34-gravity-dynamics-and-coupling]）。
:::

::: {.example #ex-ch31-seesaw-ramp-and-offline-tear-audit title="定量核验：X = 64 处七档步数拉锯有理极小表、斜坡平滑积分与反事实离轴撕裂对账"}
我们以精确有理算术与双精度复核本节三组核心读数（`手工推导` / `NUM`）：

1. **尺度 $X = 64$ 下七档中继步数 $m \in \{1, 2, 4, 8, 16, 32, 64\}$ 的精确有理拉锯平衡表**：

   | 步数 $m$ | 入口误差 $\mathcal{E}_{\mathrm{end}}(m) = \frac{64}{m}$ | 分母曲率税 $\mathcal{E}_{\mathrm{mid}}(m) = m$ | 总误差 $\mathcal{E}_{\mathrm{total}}(m) = \frac{64}{m} + m$ | 失衡差 $\bigl\lvert\frac{64}{m} - m\bigr\rvert$ | 圆弧链几何状态诊断 |
   | :---: | ---: | ---: | ---: | ---: | :--- |
   | $1$ | $64$ | $1$ | $65$ | $63$ | 单步硬折线：两极切向入口误差爆表 |
   | $2$ | $32$ | $2$ | $34$ | $30$ | 欠剖分：极点入口张力远大于分母税 |
   | $4$ | $16$ | $4$ | $20$ | $12$ | 近鞍点左侧：入口误差仍占 $4:1$ 主导 |
   | **$8$** | **$8$** | **$8$** | **$16 = 2\sqrt{64}$** | **$0$** | **赤道平方根鞍点 $m_* = \sqrt{64} = 8$：`8 = 8` 精确拉锯握手** |
   | $16$ | $4$ | $16$ | $20$ | $12$ | 近鞍点右侧：中段分母税反超为 $4:1$ |
   | $32$ | $2$ | $32$ | $34$ | $30$ | 过剖分：素分母累积税吞噬平滑收益 |
   | $64$ | $1$ | $64$ | $65$ | $63$ | 极端碎化：分母复杂度与 $m = 1$ 对称失控 |

2. **斜坡平滑核精确积分与 $X = 64,\; \gamma_1 \approx 14.13472514$ 处三档离轴偏移 $\delta \in \{0, \frac{1}{6}, \frac{1}{3}\}$ 腔体撕裂对账**：
   对连续斜坡核 $(X/t - 1)_+$ 积分立得精确闭式（对比硬阶跃核在 $t = X$ 处的单位跳变 $\Delta = 1$）：

   $$
   \begin{aligned}
   \int_1^X \left(\frac{X}{t} - 1\right)\frac{dt}{t} &= X - 1 - \ln X, \\
   X = 64 \;\Longrightarrow\; 63 - 6\ln 2 &\approx \mathbf{58.841117}, \qquad X = 1 + \eta \;\Longrightarrow\; \frac{1}{2}\eta^2 - \mathcal{O}(\eta^3).
   \end{aligned}
   $$

   固定 $X = 64 = 2^6$ 与首颗零点纵坐标 $\gamma_1 \approx 14.13472514$，核验三档偏移 $\delta$ 下的正逆振幅与凯莱模长分裂：

   | 离轴偏移 $\delta$ | 对称实部对 $(\frac{1}{2}+\delta,\; \frac{1}{2}-\delta)$ | 前向振幅 $64^{\frac{1}{2}+\delta}$ | 反向振幅 $64^{\frac{1}{2}-\delta}$ | 振幅比与极点 `1` 撕裂量 $\Delta A$ | 凯莱旋子模长对 $(\lVert u_+\rVert,\; \lVert u_-\rVert)$ |
   | :---: | :---: | :---: | :---: | :---: | :---: |
   | **$0$（真值）** | $(\frac{1}{2},\; \frac{1}{2})$ | **$8$** | **$8$** | **$1 : 1$，零撕裂 $\Delta A = \mathbf{0}$** | **$(1.0000,\; 1.0000)$（锁死单位圆）** |
   | $\frac{1}{6}$（反事实） | $(\frac{2}{3},\; \frac{1}{3})$ | $16$ | $4$ | $4 : 1$，撕裂开口 $\Delta A = \mathbf{12}$ | $(1.0008,\; 0.9992)$（$\mathbf{T}_N$ 失稳） |
   | $\frac{1}{3}$（反事实） | $(\frac{5}{6},\; \frac{1}{6})$ | $32$ | $2$ | $16 : 1$，撕裂开口 $\Delta A = \mathbf{30}$ | $(1.0017,\; 0.9983)$（腔体崩裂） |
:::

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" preset="counterfactual-offline-delta-spindle-tear" height="520"}
**反事实离轴偏移 $\delta > 0$ 凯莱裂像与极小圆弧体极点撕裂实验卡（`counterfactual-offline-delta-spindle-tear`）。** 默认停驻于反事实离轴站 $\delta = 1/6$（$X = 64$，`16 − 4 = 12`）：左侧凯莱盘上青色单位圆内外分别裂开品红色圆外像 $\lVert u_+\rVert \approx 1.0008 > 1$ 与紫色圆内像 $\lVert u_-\rVert \approx 0.9992 < 1$（$96 \times 96$ 幂和托普利茨最小特征值跌入负区 $\lambda_{\min} \approx -0.1303 < 0$），右侧品红色前向半支鼓胀至 $X^{1/2+\delta} = 16$、紫色共轭半支收缩至 $X^{1/2-\delta} = 4$（青色虚影标示 $\delta = 0$ 处 `8 = 8` 闭合纺锤），在未来极点 `1` 处豁开撕裂缺口 $\Delta = 12$；拖动琥珀色手柄回至 $\delta = 0$ 即刻恢复零折角闭合，推至 $\delta = 1/3$ 则缺口扩至 $\Delta = 30$（见 [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]）。
:::

---

**在本书的几何图像（MODEL）中，$\mathcal{B}_\Omega$ 的光滑腰环充当鼓面，临界线零点的虚部 $\gamma_n$ 标记想象中的泛音。腰环的位置由圆弧给定，零点的实部由本节引用的算术定理给定。**

在下面的完整三维交互实验室 `OMEGA//ARC-RH` 中，请自由切换双透镜并依次巡览全部五张递进实验卡——从 `0 · 1/2 · 1` 赤道腰环驻波模、朗道斜坡平滑消刺、非退化格拉姆余体积阿代尔正下界、$m$ 步 $\theta$-提升拉锯代价模型的平方根鞍点（`X = 64, m* = 8, 8 + 8 = 16`）直至反事实离轴 $\delta > 0$ 的纺锤撕裂检验——至此，第三十一章前九节从素数极小圆弧路径积分、算术枢轴隧穿、埃尔米特—比勒单调锁、实数误差放大轴阿代尔闭合、全息圆弧螺线管、黎曼 1854 + 1859 谱磨光、素数寄存器—零点暗态双均匀对偶、素数阶乘级联自举与有限寄存器封顶，直至极小圆弧体与黎曼赤道谱守恒律的几何—算术主干已全线合拢！

接下来，在全章压轴收束节 [§31.10 黎曼猜想三代“正性”演进、2026 四步非对称闭合链与韦伊—李氏正定性输出反转](ch31-s10-positivity-three-generations-and-asymmetric-grh-closure.md) 中，我们将解剖为什么对称内积正性在 $\mathbb{Q}$ 上搁浅七十余年，并看清 `D5/S3/Zeros/GRH` 的四步非对称链条如何将韦伊—李氏正定性从“前提输入”彻底反转为“定理输出”，随后再正式迈入 [第三十二章 不可表达的三元数与三维概念场封顶](ch32-inexpressible-ternions-and-three-dimensional-field.md)！

::: {.viz src="minimal-arc-body-riemann-seesaw-sandbox" height="620"}
**极小圆弧时空体 $\mathcal{B}_\Omega$ 与黎曼临界线赤道拉锯守恒完整交互实验室（`minimal-arc-body-riemann-seesaw-sandbox`，`OMEGA//ARC-RH`）。** 支持在双透镜间自由切换并遍历五张实验卡：紫色绘制三维极小圆弧时空体 $\mathcal{B}_\Omega$、格拉姆平行体、拉锯中段横档 $m$ 以及离轴圆内像 $u_-$ 与收缩半支 $X^{1/2-\delta}$；青色绘制 `u = 1/2` 赤道零点驻波、凯莱单位圆、连续斜坡 $(t - 1)_+$、单位向量与整性地板（退化或插值时为参考面）、总误差链 $2\sqrt{X}$ 及 $\delta = 0$ 虚影纺锤；品红色标示外切光锥小菱形 $\diamondsuit$ 与 $90^\circ$ 折角棱、阶跃跳变、两端喇叭 $X/m$ 以及离轴圆外像 $u_+$、鼓胀半支 $X^{1/2+\delta}$ 与极点撕裂开口 $\Delta$；墨色绘制轴向基线、插值核、阿达马单位立方上界与拉锯横梁；琥珀色严格专用于激活控件与舞台交互手柄；红色严格专用于右栏依据面板与理论抽屉中的 `OPEN` 开放问题徽章；蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定本节全部十八条冻结内核定理。
:::
