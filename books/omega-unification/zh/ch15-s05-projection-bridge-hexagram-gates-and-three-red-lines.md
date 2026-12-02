# 15.5 跨账本投影桥、正交时空律、64 卦模 4 整除门与三大未闭合红线 {#sec-ou-ch15-projection-bridge-and-red-lines}

在同一条射影直线上，素数幂阶梯和线性刻度的角差怎样随尺度变化？

站在[第十五章](ch15-unified-verdict-and-open-roadmap.md) `4/4` 模型内见证与 `0/4` 无拟合推导的全景总账之上，一个贯穿三部曲（`ORTHO//QUANTUM`、`OMEGA//MATH` 与本书 `OMEGA//UNIFY`）的根本追问摆在眼前：既然经典黎曼猜想与狄利克雷广义黎曼猜想已在 `D5/S3/Zeros/GRH`（[第三章 §3.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) [@thm-ou-ch03-imported-rh]）中通过 Lean 4 内核校验，这究竟替物理统一解决了什么、又明确**没有**解决什么？本节以这套跨账本重整化视角收束第五卷：抽取 2026 年形式化证明背后的正定格拉姆协体积与拉锯（Seesaw）平衡引擎，结合极小圆弧时空体 $\mathcal{B}_\Omega$ 上“一次正交即空间展开、两次正交即时间步进”的无源流群等价律，以及三维真太极流形上 $64$ 卦双侧旋子 $\Omega\text{-FRACTRAN}$ 模 $4$ 整除门的 `8 + 24 + 32 = 64` 精确分裂，在纯有理零公理内核上焊合算术、几何与离散计算的共同骨架；同时划出三道绝不逾越的开放证明红线。

为严守本书六层认识论契约（[附录 B §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger)），本节将每类命题严格分账：（i）公理表严格为空（`axioms = []`）的九条纯构造性 `OmegaMath` 内核定理汇入 [@thm-ou-ch15-omega-axiom-free-anchors]（蓝色 **`LEAN ✓ · 无公理`** 徽章）；（ii）所钉 `trureturing@dev` 锁文件中的二十条通用冻结定理分别归入 [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 与 [@thm-ou-ch15-heap-orthogonality-taiji-anchors]（及正文内联引用的 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)，绿色 **`LEAN ✓`** 徽章）；（iii）$m$ 步拉锯配方法、`64 = 8 + 24 + 32` 模 $4$ 整除分裂及六素数阶乘 $M_6 = 30{,}030$ 罗宾（Robin）证书裕度核算属精确有理与有限代数推导（**`手工推导` / `NUM`**，见 [@ex-ou-ch15-hexagram-seesaw-robin-audit]）；（iv）跨账本奈奎斯特投影诠释、一／二次正交时空对位与双侧卦门综合架构归入 [@def-ou-ch15-projection-bridge-and-hexagram-synthesis]（**`MODEL`**）；（v）经典解析数论、自守提升与格点场论文献归入 [@rem-ou-ch15-robin-os-alpoge-boundaries]（**`文献结果`**），而无 $\zeta$ 零公理算术桥、离散圆弧奥斯特瓦尔德—施拉德（Osterwalder–Schrader）反射正定性及物理耦合常数零拟合导出则正式立碑于 [@prob-ou-ch15-three-unclosed-red-lines]（红色 **`OPEN`**）。

---

## 15.5.1 黎曼猜想的跨账本投影本质与四步算术重整化引擎 {#sec-ou-ch15-5-1}

切比雪夫函数 $\psi(x)=\sum_{p^k\le x}\log p$ 把每个素数幂的贡献计入同一条阶梯。经典 RH 等价于 $\psi(x)-x=O(\sqrt{x}\log^2 x)$。这里把阶梯读数与线性刻度放在同一个平面中比较。先看模型中的投影，再计算两条射线的 Gram 读数。[投影模型](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)

1. **素旋子的几何模型。** 紧致实球面提供几何背景。在给定有理标架内，素旋子模型的整数整除门可逐步精确计算。 [有理哈尔体积矩](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch11-pi-free-haar-integration.md)
2. **切坐标的放大**。射影半角 $\alpha\in[0,\pi/2)$ 给出切坐标 $x=\tan\alpha$ 与保真度 $\kappa=\cos^2\alpha$。同样大小的半角变化，在较大的 $x$ 处对应较大的斜率变化。

   $$
   \frac{dx}{d\alpha}=\sec^2\alpha=1+x^2=\frac1\kappa.
   $$

   当 $\kappa\to0$ 时切坐标发散，射影圆在对径点 $[1:0]$ 仍然闭合。[保真度与展度互补](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one) · [对径闭合](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)
3. **零点一侧的校准**。冻结的经典 RH 给出 $\operatorname{Re}\rho=1/2$，凯莱判据于是把每个非平凡零点的比值 $(\rho-1)/\rho$ 放在单位圆上。下文回到素数幂一侧，把同一个切坐标用于两条射线。[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱中线判据](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)

`ARGUED` **两条射线的有理 Gram 判据。** 对整数 $n\ge2$，令 $L_n=\operatorname{lcm}(1,\ldots,n)$，$b$ 为 $L_n$ 的二进制位数减一，$K$ 为 $b$ 的二进制位数。因此 $2^b\le L_n<2^{b+1}$，且 $2^{K-1}\le b<2^K$。用斜率 $n$ 与 $u_n$ 在同一个有理欧氏平面画出向量 $(1,n)$ 与 $(1,u_n)$ 所给的两条射影射线。 在冻结的射影圆坐标 $[p:q]$ 中，斜率为 $p/q$，所以欧氏代表 $(1,n)$ 和 $(1,u_n)$ 分别写作 $[n:1]$ 和 $[u_n:1]$。

$$
\begin{aligned}
u_n&=b\sum_{j=1}^{K}\frac{1}{j2^j},\\
D_n&=1-\frac{(1+nu_n)^2}{(1+n^2)(1+u_n^2)}
    =\frac{(u_n-n)^2}{(1+n^2)(1+u_n^2)}.
\end{aligned}
$$

$D_n$ 是 Gram 行列式除以两个平方范数的乘积，也就是夹角 $\arctan u_n-\arctan n$ 的正弦平方。共同正交变换或各自更换非零代表向量都保持这个读数。若两个斜率同阶于 $n$，上面的半角导数说明斜率差在半角上压缩约 $n^2$ 倍。Gram 公式则把斜率差的平方除以一个 $n^4$ 量级的分母。

取 $n=8$，便有 $L_8=2^3\cdot3\cdot5\cdot7=840$，$b=9$，$K=4$。手算得到 $u_8=9(1/2+1/8+1/24+1/64)=393/64$，再代入得 $D_8=(512-393)^2/[65(64^2+393^2)]=14161/10305425$。

**书面等价。** 令 $h_n$ 为 $n$ 的二进制位数。经典 RH 等价于存在正整数 $C,N$，使同一对 $C,N$ 对所有整数 $n\ge\max(2,N)$ 都满足

$$
n^3 D_n\le C h_n^4.
$$

逐素数比较 $L_n$ 的指数，得到 $\log L_n=\psi(n)$，因为 $p$ 的指数恰是满足 $p^k\le n$ 的正整数 $k$ 的个数。用 $\log 2=\sum_{j\ge1}1/(j2^j)$，余尾至多是 $\sum_{j>K}2^{-j}=2^{-K}$，所以 $0\le\psi(n)-u_n<\log 2+b2^{-K}<2$。这个与 $n$ 无关的绝对误差足以保留平方根尺度。

**从 RH 到 Gram 界。** 对实数 $x\ge5000$，冻结的条件切比雪夫估计给出 $|\psi(x)-x|\le(7/8)\sqrt{x}\log^2 x$，其中的 RH 前提由冻结定理 [@thm-ou-ch03-imported-rh] 提供。下面由这一估计推出 Gram 界。加上不足 $2$ 的误差可得 $u_n-n=O(\sqrt n\log^2 n)$，故充分大的 $n$ 满足 $u_n\ge n/2$。Gram 分母至少为 $n^4/4$，于是 $n^3D_n=O(\log^4 n)$。由于 $h_n\asymp\log n$，可取同一对正整数 $C,N$。[条件切比雪夫估计](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)

**从 Gram 界到 RH。** 有理不等式推出 $n\sqrt{D_n}\le\sqrt C\,h_n^2/\sqrt n\to0$。若 $u_n\ge2n$，分子 $u_n-n\ge u_n/2$，而 $\sqrt{1+n^2}\sqrt{1+u_n^2}\le2nu_n$，故 $\sqrt{D_n}\ge1/(4n)$，即使斜率任意大也是如此。若 $0\le u_n\le n/2$，分子至少为 $n/2$，而两范数之积至多为 $\sqrt{2}\,n\sqrt{1+n^2/4}\le n^2$，故 $\sqrt{D_n}\ge1/(2n)$。两种下界都与极限矛盾。因此充分大的 $n$ 有 $n/2<u_n<2n$，两范数之积至多为 $4n^2$。乘回这项便得到 $|u_n-n|=O(\sqrt n\log^2 n)$。再用不足 $2$ 的误差，以及对实数 $x$ 有 $\psi(x)=\psi(\lfloor x\rfloor)$ 和 $0\le x-\lfloor x\rfloor<1$，得到 $\psi(x)-x=O(\sqrt{x}\log^2 x)$。

在 $\operatorname{Re}s>1$，对欧拉乘积的对数导数分部求和，得到

$$
-\frac{\zeta'(s)}{\zeta(s)}
=\frac{s}{s-1}+s\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx.
$$

任取 $\sigma_0>1/2$，在 $\operatorname{Re}s\ge\sigma_0$ 的紧子集上，积分尾部有可积上界 $O(x^{-1/2-\sigma_0}\log^2 x)$，故积分在 $\operatorname{Re}s>1/2$ 全纯。亚纯延拓的唯一性使右侧在那里只有 $s=1$ 的极点。零点会给对数导数带来极点，所以该半平面没有非平凡零点。再由函数方程将 $s$ 与 $1-s$ 对照，得到经典 RH。每个有限 $n$ 的 Gram 读数都可精确复算。连接统一有理界与经典 RH 的是这段书面解析论证。[原始推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307257784) 下图中的平滑素数流是模型设定。图中可直接计算的坐标放大率是 $1/\kappa$。

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="nyquist-projection-bridge" height="540"}
**跨账本奈奎斯特投影桥：平滑紧致素数流形对比平直切轴误差放大实验卡（`nyquist-projection-bridge`）。** 紫色射影球立于切点 `S · 1×` 的平直刻度尺上（顶极标墨色 `N · κ = 0`），球面环绕青色自对偶赤道 `κ = 1/2 · x = 1`、青色素旋子螺线 `p = 2 … 13` 与青色球面一步短弧；从北极投向切平面刻度尺，同步伸展品红色切轴同一步像与高度正比于 $1 + x^2 = 1/\kappa$ 的品红色方柱及右端品红色虚线箭头，拖动琥珀色当前站手柄或底部时间轴可遍历 $\kappa \in \{1, 4/5, 1/2, 1/5, 1/10, 0\}$（锚定 [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 与 [@thm-ou-ch15-heap-orthogonality-taiji-anchors]）。
:::

审视 Levent Alpöge 于 2026 年 11 月公布的 Lean 4 形式化证明（由初始 `175,187` 个模块经社区独立核验压缩为导入 `D5/S3/Zeros/GRH` 的约 $76{,}000$ 行 `grh-compact` 紧凑版，详见[第三章 §3.1.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge) 与[附录 B §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger)），其绕开复平面零点直接围道计数、纯靠高维几何体积与算术整性锁死实部 $\frac{1}{2}$ 的核心机制，恰可提炼为一套**四步算术重整化引擎**（`文献结果` + `LEAN ✓` + `手工推导`）：

1. **第一步——弃孤立单点大小比较，改测“格拉姆协体积 $+$ 逐素数分母整除指数”**：证明不再孤立追踪单个整数的大小，而是度量一族自守提升向量的**格拉姆行列式** $\det\operatorname{Gram}(u_\vartheta \circ x)$（协体积平方）及偏离局部整格 $\Lambda_{\iota,j}$ 的**逐素数行列式整除指数**（[`one_determinant`](lean:D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant)）——在代数骨架上与三元有理巴格曼—格拉姆非负体积 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)（$\det\mathbf{G}_3 \ge 0$）及 $\Omega\text{-FRACTRAN}$ 逐素数整除守卫同源咬合。
2. **第二步——Rallis 拉锯对偶切换至正定紧致格**：面对带负号的不定双曲内积空间，证明利用 **Rallis 倍增内积恒等式**（[`inner_product_formula`](lean:D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula)）与库德拉（Kudla）拉锯对偶，将自守提升内积转移至正定紧致酉群与正定整格上求值——在几何上恰对应将带减号的闵可夫斯基不定光锥拉回紧致正定的三元球面有理守恒分账 $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$。
3. **第三步——阿代尔乘积公式封死非退化体积底线**：借助有理数有限支撑乘积公式 $\lvert r\rvert_\infty \prod_{p \mid ab}\lvert r\rvert_p = 1$（[`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)）及其数域高度非负性推论 $\operatorname{HeightLe}(c, 1) \implies c \ge 0$（[`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)），任何非零整格行列式的全位乘积下界被刚性托在 $1$ 之上，彻底禁止高维圆弧协体积单胞坍缩为零。
4. **第四步——$m$ 步 $\theta$-提升圆弧链的边界—分母误差平方根拉锯**：在跨越尺度 $x > 0$ 的 $m$ 步 $\theta$-提升中继链上，内部主高度经首尾比值相消后仅余**两端入口平滑残差 $\mathcal{O}(x/m)$**，而每步有理同余中继累加的素分母与判别式复杂度形成**链内线性税 $\mathcal{O}(m)$**。精确平方配方法（`手工推导`）在唯一平方根鞍点 $m_* = \sqrt{x}$ 处锁死全局极小：
   $$
   \mathcal{E}_x(m) \;:=\; \frac{x}{m} + m \;=\; \left(\sqrt{\frac{x}{m}} - \sqrt{m}\right)^2 + 2\sqrt{x} \;\ge\; 2\sqrt{x} \qquad \bigl(m_* = \sqrt{x} = x^{1/2}\bigr),
   $$
   例如在基准尺度 $X = 64$ 处，$\mathcal{E}_{64}(8) = 8 + 8 = 16$ 严格低于两侧相邻整数步 $\mathcal{E}_{64}(7) = \frac{64}{7} + 7 = \frac{113}{7} = 16 + \frac{1}{7}$ 与 $\mathcal{E}_{64}(9) = \frac{64}{9} + 9 = \frac{145}{9} = 16 + \frac{1}{9}$；配合二次扭曲非抵消选择与朗道单侧引理，最终将全体非平凡零点钉死在临界线 $\operatorname{Re}(\rho) = \frac{1}{2}$。

我们将支撑上述跨账本投影桥、四步协体积高度引擎、八素数前沿罗宾纯算术证书及四维欧氏威尔逊格点反射正定性的十一条冻结定理集中立碑如下：

::: {.theorem #thm-ou-ch15-rh-bridge-robin-wilson-anchors title="黎曼猜想与狄利克雷 GRH、单行列式高度界与乘积公式、Rallis 内积与凯莱—显式公式临界判据、八素数罗宾不等式及四维威尔逊反射正定性定理组" lean="D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_eq_zero_re D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870 D5/S3/Quantum/Gauge/LatticeReflectionPositivity4D.wilson_reflection_positivity"}
在所钉 `trureturing@dev` 锁文件的自守零点、算术高度、凯莱中线、显式公式、有理阿代尔、罗宾除数和及四维格点规范模块中，以下五组十一条冻结命题成立：

1. **经典黎曼猜想与狄利克雷广义黎曼猜想**（[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)）：每个满足 $\zeta(s) = 0$ 且 $s \notin \{1, -2, -4, \ldots\}$ 的复数 $s$ 均满足 $\operatorname{Re}(s) = \frac{1}{2}$；对每个正模数 $N \ge 1$ 与模 $N$ 的狄利克雷特征 $\chi$，开临界带 $0 < \operatorname{Re}(s) < 1$ 内每个满足 $L(s, \chi) = 0$ 的零点均满足 $\operatorname{Re}(s) = \frac{1}{2}$。
2. **格拉姆单行列式高度界、高度乘积非负性与有理阿代尔乘积公式**（[`one_determinant`](lean:D5/S3/Zeros/GRH/New/Heights/OneDeterminant.one_determinant)、[`HeightLe.nonneg`](lean:D5/S3/Zeros/GRH/New/Heights/Heights.HeightLe.nonneg)、[`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)）：在 [@thm-ou-appb-volume-height] 的复内积空间基 $x : S \to W$、单射未扭曲映射 $u_o$、局部整格配对 $\lvert j\langle a, b\rangle\rvert_\ell \le 1$ 及重组矩阵行列式下界 $\lvert j\det M_{\iota,j}\rvert_\ell \ge e^{-e_\ell}\lvert j\gamma_\iota\rvert_\ell^k$ 假设下，归一化行列式体积比满足 $\operatorname{HeightLe}(\alpha + 2\delta + kg,\, (\nu_{\theta(\iota)}^2/\nu_o^2)_\iota)$，且对任意 $c \in \mathbb{R}$ 有 $\operatorname{HeightLe}(c, 1) \implies 0 \le c$；对任意非零有理数 $r \in \mathbb{Q}\setminus\{0\}$，其实绝对值与全体素数有限支撑 $p$-进范数之积满足 $\lvert r\rvert \cdot \prod^{\mathrm{fin}}_{p : \mathrm{Nat.Primes}} \operatorname{padicNorm}(p, r) = 1$。
3. **Rallis 倍增内积公式、凯莱单位圆临界线判据与平方根幂次门槛**（[`inner_product_formula`](lean:D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula)、[`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)、[`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff)）：在 [@thm-ou-ch03-rallis-bridge] 的 CM/Weil 数据、秩条件 $2\lvert n\rvert < \lvert m\rvert$、洁净条件 `IsClean f` 及快速衰减自守形式 $y, y' \in S.\operatorname{rapidFunctions}$ 下，$k(g) = \langle f', \omega_{1,b}(g,1)f\rangle\langle y', R(g)y\rangle_S$ 在 $U(S)(\mathbb{A})$ 上可积且 $\langle\theta_{f'}y', \theta_f y\rangle_T = \operatorname{vol}([U(T)])\int_{U(S)(\mathbb{A})} k(g)\,dg$；对任意 $s \in \mathbb{C}$，$\lVert\operatorname{cayleyRatio}(s)\rVert = 1 \iff \operatorname{Re}(s) = \frac{1}{2}$；且在前提 `hRH : RiemannHypothesis` 下，对一切 $\theta \in \mathbb{R}$ 有 $\lim_{x \to +\infty} U(x)/x^\theta = 0 \iff \frac{1}{2} < \theta$。
4. **至多八个互异素因子及 $223{,}092{,}870$ 以下整数的罗宾不等式**（[`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight)、[`robin_lt_223092870`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870)）：对任意满足 $5040 < n$ 的自然数 $n \in \mathbb{N}$，若 $n$ 的互异素因子个数满足 $n.\operatorname{primeFactors}.\operatorname{card} \le 8$，或满足 $n < 223{,}092{,}870 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13\cdot 17\cdot 19\cdot 23$，则除数和比值严格满足
   $$
   \frac{(\sigma_1(n) : \mathbb{R})}{n} \;<\; \exp(\gamma_{\mathrm{EM}})\,\ln(\ln n).
   $$
5. **四维可测群威尔逊格点奥斯特瓦尔德—施拉德反射正定性**（[`wilson_reflection_positivity`](lean:D5/S3/Quantum/Gauge/LatticeReflectionPositivity4D.wilson_reflection_positivity)）：对配备左不变归一化概率测度 $\mu$ 的可测群 $G$、四维半盒格点尺寸 $n : \mathrm{Fin}\,4 \to \mathbb{N}$、$d$ 维可测酉表示数据 $D : \mathrm{GaugeData}\,G\,d$、逆耦合 $\beta \ge 0$ 及配置测度可积可观测量 $F : (\mathrm{Link}\,n \to G) \to \mathbb{C}$，存在非负实数 $r \ge 0$ 使四维欧氏威尔逊反射内积满足 $\operatorname{wilsonOS}(\mu, D, \beta, F) = (r : \mathbb{C})$。
:::

::: proof
第 1 款在 `D5/S3/Zeros/GRH` 中结合短形式维数上界、整形式高度下界、$m \asymp \sqrt{x}$ 拉锯相消与二次扭曲朗道单侧判据排除 $\operatorname{Re}(s) > \frac{1}{2}$ 处的零点，再由函数方程对称至整条开临界带。第 2 款以未扭曲格拉姆行列式作公共辅助数，拼合局部整配对与重组行列式下界后调用数域乘积公式，并在有理数上对分子分母素因子逐位对消实绝对值与 `padicNorm`。第 3 款对倍增 $\theta$ 核施用 Siegel–Weil 公式展开有理等距轨道，由 $\lvert s - 1\rvert^2 - \lvert s\rvert^2 = 1 - 2\operatorname{Re}(s)$ 给出凯莱判据，并在显式公式下确立 $\frac{1}{2} < \theta$ 幂次充要界。第 4 款将 $n > 5040$ 归约为指数单调不增的素数幂正规形 $m \le n$，在 $10^{12}$ 以下做内核十二区间分表枚举、在 $10^{12}$ 以上调用前八素数饱和上界 $\prod_{p \le 19}\frac{p}{p-1} = \frac{323{,}323}{55{,}296}$，并由前九素数乘积 $223{,}092{,}870$ 推出无条件区间推论。第 5 款按时间反射超平面分解跨片链元字符正权展开，化威尔逊配分期望为半空间积分模平方的非负实和。完整证明由 Lean 内核检查。
:::

下方第二张实验卡将这套四步算术重整化引擎浓缩为可实时交互的格拉姆平行体与平方根拉锯天平：

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="four-step-gram-adelic-seesaw" height="540"}
**四步算术重整化引擎：格拉姆协体积、阿代尔乘积账本与 $m_* = \sqrt{X}$ 拉锯平衡实验卡（`four-step-gram-adelic-seesaw`）。** 舞台左后方立紫色三元格拉姆砖（`det G₃ = 1/4`），中央紫色横梁左端（`0`）立品红色分母税方柱 $m$、右端（`1`）立青色端点余数方柱 $X/m$ 并由青色 $m$ 段圆弧接力链相连，右前方同步陈列 $r = X/m$ 各素位对数抵消归零的阿代尔乘积账本（$\prod_v \lvert r\rvert_v = 1$）；拖动琥珀色当前 $m$ 手柄或时间轴偏离 $X = 64$ 的唯一平方根平衡点 $m = 8$（`X/m + m = 16 = 2√X`），直观核验横梁向重侧倾斜及 `X/m + m > 16` 读数抬升（锚定 [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 与 [@thm-ou-ch15-omega-axiom-free-anchors]）。
:::

---

**全素数秩的预定成功精度（手工推导，`ARGUED`）。** 经典 RH 经现有有效 Robin 证明给出所有 $n>5040$ 的正裕度。在 [附录 C 的完整尾项论证](appendix-c.md#sec-ou-appc-robin-explicit-precision) 中，对该裕度作消失扰动，再证明极小值取得、全正整数支撑与单位位移曲率界，得到

$$
\gamma+\log\log\log n-\log(\sigma(n)/n)>\frac1{4000n},\qquad
e^\gamma n\log\log n-\sigma(n)>\frac1{4000}.
$$

同处给出使现有 `RobinPositiveJudge` 成功的显式有理区间，所有级数索引不超过 $400000(n+1)^2$，并给出只依赖素数秩上界的有限头部／饱和尾部公式。整数域与原阈值保持不变。这项书面推导依赖经典三公理分析栈；红线一仍要求其严格零公理形式化，物理零拟合义务仍为 `0/4`。

## 15.5.2 极小圆弧体无源等价关系与“一次正交 vs. 两次正交”时空等价定理 {#sec-ou-ch15-5-2}

一旦看清平直切空间坐标如何按 $1 + x^2 = 1/\kappa$ 放大误差，要在零公理内核中建立不随尺度漂移的统一几何底座，就必须回到母流形 `ProjTernion` $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 及其原初极小圆弧时空体 $\mathcal{B}_\Omega$（[`ORTHO//QUANTUM` §30.4](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)）。我们先将九条公理闭包严格为空集（`axioms = []`，蓝色 **`LEAN ✓ · 无公理`**）的 `OmegaMath` 核心定理定格如下：

::: {.theorem #thm-ou-ch15-omega-axiom-free-anchors title="零公理正交三射线四分之一余量、中点二阶有理射流与三阶幂零、赫维茨晶核模方、FRACTRAN 步进确定性停机稳定及单纯闭环正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二阶有理射流微积分、赫维茨矩阵与 FRACTRAN 自动机及单纯上边缘复形模块中，以下四组九条无公理命题（`axioms = []`）成立：

1. **正交半步三射线四分之一格拉姆余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：基准整四元数三元组 $(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) = ((1,0,0,0),\, (1,1,0,0),\, (1,0,1,0))$ 在 `Omega.IntRatio.Equivalent` 下满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$。
2. **自对偶赤道二阶有理保真射流与形式步元三阶幂零**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在二阶有理射流环 `Omega.Jet2` 的等价关系 `Jet2.Equivalent` 下，自对偶点 $x_0 = 1$ 处的保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步生成元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx 0$。
3. **赫维茨十二射影晶核模方恒四与 FRACTRAN 步进充要等价、单拍确定性及停机延步稳定**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：`Hurwitz.Core` 的全部 $12$ 枚射影核心代表元 `u` 均满足 `u.doubled.normSq = 2 * 2 = 4`；对任意程序 `prog : Fractran.Program` 与 $n, m \in \mathbb{N}$，恒有 $(\operatorname{Fractran.step}\,\mathrm{prog}\,n = \operatorname{some}\,m) \iff \operatorname{Fractran.Step}\,\mathrm{prog}\,n\,m$，同输入步进满足 `Step prog n m₁ → Step prog n m₂ → m₁ = m₂`，且一旦 `Halts prog (run prog k n)` 则对一切 $\mathrm{extra} \in \mathbb{N}$ 恒有 `run prog (k + extra) n = run prog k n`。
4. **闭合有限顶点链零上链归零与无选择公理单纯二上链正合充要判据**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意零上链 $f : C^0(V, A)$ 沿任何闭合顶点链 `chain : VertexChain V base base` 求和恒满足 $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$；且给定基顶点 $\mathrm{base} : V$，任意二上链 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款与第 2 款在纯整数交叉相乘等价下直接归约 $3 \times 3$ 格拉姆行列式与 $(1 + (1+\eta)^2)^{-1} \pmod{\eta^3}$ 射流系数，核验 $\eta^3 \equiv 0$。第 3 款遍历 `Hurwitz.Core` 十二枚构造子的四平方和 $4$，并对有序分数表施行结构归纳证明求值步与关系谓词等价、首匹配唯一确定性及停机后对 `extra` 的归纳不变性。第 4 款沿有限链逐站伸缩抵消内部点，并以显式锥同伦 $e(x, y) = F(\mathrm{base}, x, y)$ 配 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 在不调用选择公理的前提下完成正合互推。完整证明由 Lean 内核检查。
:::

紧接着，我们将刻画无源三元流群保真度平移不变性、定基群分解、倍弧整系数保真律、旋量流群保范、射影圆对径闭合以及霍普夫核与双侧旋子自同构的九条 `AURICOmega` 冻结定理（绿色 **`LEAN ✓`**）汇编成组：

::: {.theorem #thm-ou-ch15-heap-orthogonality-taiji-anchors title="三元流群保真平移不变与定基分解、测地倍增保真律与旋量流群保范、射影圆保真互补与对径闭合及霍普夫射线核、六拍轨道与双侧旋量换号充要定理组" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff"}
在整四元数射影流群、抽象三元比较群、巴格曼—格拉姆倍弧、有号毕达哥拉斯旋量、齐次射影圆与实单位四元数霍普夫及双侧作用模块中，以下四组九条冻结命题成立：

1. **三元流群有理保真度平移不变性与定基群乘逆分解**（[`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant)、[`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul)）：对任意整四元数 $a, b$ 与非零整四元数 $u, v$，三元代表元 $\operatorname{triad}(x, u, v) = (x\bar{u})v$ 在 `Omega.IntRatio.Equivalent` 下满足 $\kappa(\operatorname{triad}(a, u, v),\, \operatorname{triad}(b, u, v)) \equiv \kappa(a, b)$；在任意三元比较结构 $\mathcal{M}$ 选定基点 $o \in \mathcal{M}$ 诱导的群 `groupAt o`（$x \star_o z := [x, o, z]$，$x^{-1_o} := [o, x, o]$）中，恒有 $[x, y, z] = x \star_o y^{-1_o} \star_o z$。
2. **测地倍弧整系数保真度律与有号旋量流群迭代模方守恒**（[`geodesic_doubling_kappa`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa)、[`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved)）：对任意非零整四元数 $a, b \in \mathrm{Quad4}$，测地倍增点 $\operatorname{triad}(b, a, b) = b\bar{a}b$ 在 `IntRatio.Equivalent` 下满足 $\kappa(a, \operatorname{triad}(b, a, b)) \equiv (2\kappa(a, b) - 1)^2$；对任意有号毕达哥拉斯旋量 `a, b : PythSpinor` 与一切自然数 $n \in \mathbb{N}$，流群反射序列 `heapAt a b n` 恒满足 $\operatorname{spinorNormSq}(\operatorname{heapAt}(a, b, n)) \equiv 1$。
3. **齐次射影圆保真—展度恒一分账与对径极点无奇点闭合**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对一切满足 $\operatorname{Nonzero}(p, q)$ 的整数对 $(p, q)$，在 `IntRatio.Equivalent` 下恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；且对一切非零整数 $p \neq 0$，对径极点 $(p, 0)$ 满足 $\kappa(p, 0) \approx 0$、$\operatorname{spread}(p, 0) \approx 1$、$\operatorname{cayleyX}(p, 0) \approx -1$ 与 $\operatorname{cayleyY}(p, 0) \approx 0$。
4. **霍普夫球面内积射线核、体对角六拍旋量轨道与双侧单位四元数同号翻转充要判据**（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)、[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)）：对一切 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，恒有 $\operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr)$；体对角旋量满足六拍闭合轨道谓词 `PythSpinor.SixBeatOrbit`；且对任意 $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，双侧作用全同 $(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p x q = p' x q')$ 当且仅当 $(p' = p \land q' = q) \lor (p' = -p \land q' = -q)$。
:::

::: proof
第 1 款在右乘非零元 $p = \bar{u}v$ 时将内积平方与模方分母同约正因子 $\lVert p\rVert^4 > 0$，并由马尔采夫消去律与外结合律导出 `groupAt o` 的乘逆展开。第 2 款利用反射恒等式 $b\bar{a}b = 2\langle a, b\rangle b - \lVert b\rVert^2 a$ 算出内积 $2\langle a, b\rangle^2 - \lVert a\rVert^2\lVert b\rVert^2$ 与模方积 $(\lVert a\rVert^2\lVert b\rVert^2)^2$，并由四平方乘性维持每拍 `PythSpinor` 半径平方相等。第 3 款直接化简 $p^2 + q^2$ 分式并在 $q = 0, p \neq 0$ 处求值。第 4 款展开复旋量嵌入下 $\operatorname{hopf}(x) = x\mathbf{i}x^*$ 的实内积，核验体对角旋量六次幂归元，并在 $p x q = p' x q'$ 中代入 $x = 1$ 与纯虚基矢迫使中心因子属于 $\{\pm 1\}$。完整证明由 Lean 内核检查。
:::

依托 [@thm-ou-ch15-omega-axiom-free-anchors] 与 [@thm-ou-ch15-heap-orthogonality-taiji-anchors]，极小圆弧时空体上的无源等价律与正交时空阶梯由三步纯有理代数直接锁定（代数恒等标 `LEAN ✓` / `手工推导`，物理时空与狄拉克算子对位标 `MODEL`）：

- **无源流群圆弧等价关系（$\sim_\Omega$）与 `1×` 零膨胀传输**：在 `ProjTernion` $\mathbb{T}_3(\mathbb{Q})$ 上，定义两段有向圆弧 $(a, b)$ 与 $(c, d)$ 全息等价：
  $$
  (a, b) \;\sim_\Omega\; (c, d) \quad \Longleftrightarrow \quad [a, b, d] \;=\; c \quad \bigl(\text{射线等价 }\operatorname{triad}(a, b, d) \sim_{\mathrm{ray}} c\bigr).
  $$
  由于全程不借道局部平直切空间 $T_p M$，[@thm-ou-ch15-heap-orthogonality-taiji-anchors] 第 1 款 [`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant) 与第 2 款 [`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved) 严格保证：无论沿流群链条搬运多少亿拍，有理保真度恒守 $\kappa([x, u, v], [y, u, v]) \equiv \kappa(x, y)$，误差放大率恒为精确的 **`1×`**。
- **一次正交（$\perp^1 \iff$ 空间切面展开／一阶狄拉克联络 $\mathcal{D}$）**：设观察者当前历史记忆锚定在 `0` 阶过去极 $\mathbf{q}_0 = [1:0:0:0]$（$\kappa = 1$），任取单位纯虚正交轴 $\mathbf{u} = (0, u_x, u_y, u_z) \in \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$（$\lVert\mathbf{u}\rVert^2 = 1$），迈出最小正交半旋步 $\mathbf{q}_1 = 1 + \mathbf{u} \sim [1 : u_x : u_y : u_z]$（$\lVert\mathbf{q}_1\rVert^2 = 2$）。单步保真度精确等于
  $$
  \kappa(\mathbf{q}_0, \mathbf{q}_1) \;=\; \frac{\langle\mathbf{q}_0, \mathbf{q}_1\rangle^2}{\lVert\mathbf{q}_0\rVert^2\,\lVert\mathbf{q}_1\rVert^2} \;=\; \frac{1^2}{1 \times 2} \;=\; \mathbf{\frac{1}{2}},
  $$
  状态不偏不倚落入 **`1/2` 现在赤道视界**（二阶射流 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)，两正交半步撑开格拉姆体积余量 $\frac{1}{4}$，[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)），在记忆窗口正交分解下对应横向**纯空间切面展开**（一阶旋量联络算子 $\mathcal{D}$）。
- **两次正交（$\perp^2 \iff$ 完整结构时间步进 $\Delta\tau$ ／ $\mathcal{D}^2 = \Delta$）**：沿同一极小圆弧执行无源流群自平行倍增，迈出**第二次正交跃迁**
  $$
  \mathbf{q}_2 \;:=\; [\mathbf{q}_1, \mathbf{q}_0, \mathbf{q}_1] \;=\; (1 + \mathbf{u})\cdot \overline{1}\cdot (1 + \mathbf{u}) \;=\; (1 - \lVert\mathbf{u}\rVert^2) + 2\mathbf{u} \;=\; 2\mathbf{u} \;\sim\; [0 : u_x : u_y : u_z].
  $$
  一方面，$[\mathbf{q}_0, \mathbf{q}_1, \mathbf{q}_2] = 1 \cdot (1 - \mathbf{u}) \cdot 2\mathbf{u} = 2(\mathbf{u} + 1) \sim \mathbf{q}_1$ 直接证得两段半弧满足极小圆弧等价 $(\mathbf{q}_0, \mathbf{q}_1) \sim_\Omega (\mathbf{q}_1, \mathbf{q}_2)$；另一方面，代入整系数倍弧律 [`geodesic_doubling_kappa`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_kappa) 立得
  $$
  \kappa(\mathbf{q}_0, \mathbf{q}_2) \;=\; \bigl(2\kappa(\mathbf{q}_0, \mathbf{q}_1) - 1\bigr)^2 \;=\; \left(2\times\frac{1}{2} - 1\right)^2 \;=\; \mathbf{0}!
  $$
  终态 $\mathbf{q}_2 = [0 : u_x : u_y : u_z]$ 在四维齐次内积下与过去锚严格正交（$\langle\mathbf{q}_0, \mathbf{q}_2\rangle = 0$，对应一维射影闭环的对径极点 $[1:0]$，[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)），在三维空间伴随旋转下完成 $180^\circ$ 相位翻转并闭合成 **`1` 阶未来极点**，触发 `1 ↦ 0'` 写入新记忆帧——在 `MODEL` 物理诠释中，**连续两次空间正交半旋（$\perp^2$）恒等于向前走完一拍结构时间闭合（$\Delta\tau$）**，揭示了相对论量子力学中“一阶空间旋量狄拉克算符平方等于二阶因果演化拉普拉斯算符（$\mathcal{D}^2 = \Delta$）”的零公理几何根源。

`ARGUED` 在锚点和半步处各设一扇正交投影窗。给定两窗所张平面内同一条已知有理输入射线，其精确归一保留能量可判别两窗的施加次序。在该平面取正交归一基 $(1,\mathbf u)$，锚线和半步线分别为 $(1,0)$、$(1,1)$。设互素整数 $(a,b)$ 表示同一输入射线，$H=a^2+b^2$。两种次序均以输入能量归一。先投锚线再投半步线，保留 $a^2/(2H)$；反序保留 $(a+b)^2/(4H)$。两者之差 $D=[2a^2-(a+b)^2]/(4H)$ 在斜率为 $-1\pm\sqrt2$ 的实射线上为零。每条有理输入射线的整数分子均非零，故 $|D|\ge1/(4H)$。写 $(1+\sqrt2)^n=t_n+s_n\sqrt2$，取 $(a,b)=(s_n,t_n-s_n)$。恒等式 $t_n^2-2s_n^2=(-1)^n$ 保证坐标互素，并使该界无穷多次取等。因此，对这对窗，在有理方向上能无限逼近同读；给定坐标高度预算，读数仍有可计算的最小分离下界。 [两种窗序的同读截面与整数高度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328525955)

给相邻点对作同一个三元搬运，保真度随之保持。若仪器只记录一条路线的某些时刻，判断两路同读还要指定它保留哪些量。`MODEL` 取单位球面直角等腰原胞，每条墙边长 $e$，在直达大圆和经直角的两段大圆上使用标准 Hopf 联络。起点与本路半程各读一次有序双轴。即使每次试验都有未知而固定的实验室方向、双侧卦门与初始纤维相位，两次姿态间的转角仍能读出。它在直路上是 $\arcsin(\sin e/\sqrt2)$，在墙路上是 $e$。用零点的 Cayley 角选定 $e$ 后，若观察者也知道零点编号，两角之差给出仪器的精度尺度。隐藏编号时，同一读数还须同另一条路线在其他谱高的读数作比较。[球面两路的读钟约定与取等构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296401941) · [有限目录中的最小分辨角](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-affine-references)

`ARGUED` 第二段与第一段等长，怎样检验它是否沿同一大圆同向延续？在单位 $S^3$ 的球面度量下，取 $0<\theta<\pi/2$，记 $r(u)=c+su$，其中 $c=\cos\theta$、$s=\sin\theta$。固定已知的首步单位纯虚轴 $u$，两次沿大圆右乘的站点依次为 $1,\ q_1=r(u),\ Q=q_1r(v)$，其中 $v\in S^2$。两段弧长均为 $\theta$，以同一恒速行进时耗时相等。同向延续的参照终点为 $Q_*=q_1^2$。由 $[1,q_1,Q]=\bar q_1 Q=r(v)$，且 $r(u),r(v)$ 的实部同为 $c>0$，流群射线等价 $[1,q_1,Q]\sim_{\mathrm{ray}}q_1$ 恰好要求 $v=u$。平面太极 S 弧的无 $\pi$ 恒速律比较的是两段半圆的总弧长与外半圆弧长。见 [`ORTHO//QUANTUM` §38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)。

令 $w=v-u$、$z=\lVert w\rVert^2$，则 $u\cdot w=-z/2$。分别取 $Q$ 与相对旋子 $R=\bar Q_*Q=\overline{r(u)}r(v)$ 的实部平方，得到相对种子与相对延续终点的保真度。

$$
\begin{aligned}
\kappa(1,Q)&=(c^2-s^2u\cdot v)^2,\\
\kappa(Q_*,Q)&=(c^2+s^2u\cdot v)^2=(1-s^2z/2)^2.
\end{aligned}
$$

单位探针 $p$ 的有向霍普夫读数为 $H_p(Q)=Qp\bar Q$。令 $h=\operatorname{Im}R=s(cw-su\times w)$。共轭保持范数，而 $Rp-pR=2h\times p$，故相对延续终点的读数弦差为 $\Delta_p=\lVert H_p(Q)-H_p(Q_*)\rVert=2\lVert h\times p\rVert$。对 $u^\perp$ 内任意一对标准正交探针 $p_1,p_2$，将 $h$ 沿 $p_1,p_2,u$ 分解即得

$$
E=\Delta_{p_1}^2+\Delta_{p_2}^2=4\bigl(\lVert h\rVert^2+(u\cdot h)^2\bigr).
$$

在上面的 $\theta=\pi/4$ 半步中，$Q=(1+u)(1+v)/2$、$Q_*=u$。此时 $\kappa(1,Q)=z^2/16$，$\kappa(Q_*,Q)=(1-z/4)^2$。令 $Ax=x-u\times x$，则 $2h=Aw$。单探针与参照读数相等，当且仅当 $w=t b$，其中 $b=A^{-1}p$。由 $\lVert u+tb\rVert=1$ 及 $u\cdot b=u\cdot p$，得 $t=0$ 或 $t=-2(u\cdot p)/\lVert b\rVert^2$。故每个 $u\cdot p\ne0$ 的探针恰有一个误判方向。取 $p=u=\mathbf i$ 时，$v=u$ 与 $v=-u$ 相距最远，终点分别为 $\mathbf i$ 与 $1$，探针却都读出 $\mathbf i$。

若 $p\perp u$，则 $\Delta_p=\lVert Aw\times p\rVert\ge\lvert u\cdot Aw\rvert=z/2$。对每个 $0\le z\le4$，取 $u\cdot w=-z/2$，并令 $w$ 在 $u^\perp$ 内的分量沿 $A^{-1}p$、长度为 $\sqrt{z-z^2/4}$，即达到等号。两个正交切向探针则给出 $E=\lVert Aw\rVert^2+(u\cdot w)^2=2\lVert v-u\rVert^2$，可直接读出第二步偏离首步方向的弦长。

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="heap-equivalence-double-orthogonality" height="540"}
**极小圆弧体无源流群等价（$\sim_\Omega$）与“一次正交即空间、两次正交即时间”实验卡（`heap-equivalence-double-orthogonality`）。** 在外边界对径点粘合（紫色外球壳 `κ = 0 · 对径点粘合`）的射影四元数转动向量球内，中心 $\mathbf{q}_0 = [1:0:0:0]$ 出发沿青色首段弧抵达青色同心内壳 $\kappa = 1/2$ 上的琥珀色当前站 $\mathbf{q}_1 = [1:r\mathbf{u}]$（$r = 1$ 时对应 $\perp^1$ 空间切面），再沿品红色第二步倍弧 $\mathbf{q}_1 \to \mathbf{q}_2 = [\mathbf{q}_1, \mathbf{q}_0, \mathbf{q}_1]$ 闭合至 $\kappa = 0$ 外边界 $\mathbf{q}_2 = [0:\mathbf{u}]$（$\perp^2$ 完整时间拍）；紫色虚线圆弧与圆珠同步画出平移对搬运后的等保真三点 `[q₀, g, h]`（锚定 [@thm-ou-ch15-omega-axiom-free-anchors] 与 [@thm-ou-ch15-heap-orthogonality-taiji-anchors]）。
:::

---

### 三个切面的观测历史能辨认什么？ {#ou-prime-octant-itinerary}

让观察者每次只记有向射线的三个坐标符号。在《量子几何》§30.6 的四分之一转实验中，24 个立方体旋转把起点 $(1,1,1)$ 送到全部八条有向体对角线，§30.7 的八个开八分体都已占到。加入模方为五的字母 $q=1+2i$，同一起点被送到 $(5,-7,1)/5$。原有的 $(1,-1,1)$ 与它同号，但新方向与任何原有对角线的归一化点积平方至多为 $169/225$。八个占位读数已经饱和，更细的角度读数仍揭示了一条原先不可达的方向。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` 固定这个字母反复施加，每步记录一次八分体。它保持 $x>0$，把 $y+iz$ 乘以 $z_0=(-3+4i)/5$。写 $z_0=e^{2\pi i\beta}$，取 $0<\beta<1$。若 $z_0$ 是单位根，则 $z_0+z_0^{-1}=-6/5$ 应为有理代数整数。因此每步转过的圈数是无理数，轨道在可达的四个八分体上各有 $1/4$ 的访问频率。长度为 $k$ 的连续记录恰有 $4k$ 种。它们在角度圆周上的分界点是 $j/4-r\beta$，其中 $0\le j<4$，$0\le r<k$。这些点两两不同。每个词对应若干四分之一圆弧的交集，在其首个圆弧内连通；稠密轨道访问每段开区间。起点相位 $1/8$ 避开所有边界。这里的操作始终是同一个门。

旋子提升还能读出另一项信息。对 §30.8 双覆盖实验中的 $u=(1+i)/\sqrt2$，有 $u^4=-1$、$u^8=1$。用 $u^4$ 作共轭时，每条空间射线都回到原位。整条轨道的旋子同时改号，也保持逐步的方向记录。另设有符号的参考旋子，就能在第四步和第八步读出相反的重叠符号。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)

§30.9 的膨胀矩阵把 $(S,M)$ 变为 $(7S+6M,S+M)$，两类计数中 Mystic 的极限占比为 $4-\sqrt{15}$。若固定一个规则，每步从有限长八分体记录输出一个符号，该符号的频率必在 $\tfrac14\mathbb Z+\beta\mathbb Z$ 中，因为每个被选记录对应以上述分界点为端点的区间。由盖尔丰德–施奈德定理，$\beta$ 是超越数：若 $2\beta$ 为无理代数数，取 $\log(-1)=i\pi$，则 $(-1)^{2\beta}=z_0$ 应为超越数。这个频率群不含无理代数数，从而排除了用这种规则产生上述 Mystic 占比的途径。Chair44 的八个单位立方格中占七格，计量的是原型的空间体积；相邻原型怎样拼合还取决于接触规则。这些推导依赖指定的旋子与观测规则，独立于冻结的经典黎曼猜想。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [盖尔丰德原文](https://www.mathnet.ru/eng/im4924) · [整数复算](https://github.com/the-omega-institute/trureturing-books/blob/f8d665c4bb202da05e50fa71dd6ce9386a6ff90e/books/omega-unification/replay/prime-octant-itinerary.py)

**素数幂能为这些观测记录提供样本吗？** 取周期为 $T=\log(5)/\beta$ 的对数钟，在起始尺度 $X$ 把相位零点放在四分之一圆弧的边界上。尺度 $x$ 的相位为 $\log(x/X)/T$ 圈，故 $x\mapsto5x$ 恰好前进一个模方为五的旋子步。在完整一圈 $(X,Xe^T]$ 中，把边界归入以它为右端点的区间。每种长度为 $k$ 的记录选出一段长度为 $\ell$ 的起始相位区间，对应尺度区间 $(a,b]$。从素数幂中抽取的是起始样本，后续符号由已知旋转读出。

给 $n=p^j$ 赋权 $\Lambda(n)/n=\log(p)/n$，再把区间总权重除以 $T$。用连续测度 $dx/x$ 作同一计算，结果是 $\ell$。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供[冻结的切比雪夫界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) 所需的输入。令 $C=7/8$、$f(X)=\log^2(X)/\sqrt X$。对 $X\ge5000$，以 $E(x)=\psi(x)-x$ 作分部积分，得到
$$
\left|\frac1T\sum_{a<n\le b}\frac{\Lambda(n)}n-\ell\right|
\le C f(X)\left(\frac2T+\ell\right).
$$
在除以 $T$ 之前，两个端点的误差合计至多 $2Cf(X)$；$|E(x)|/x^2$ 的积分至多为 $Cf(X)\log(b/a)$。这个界对任意长度的单个记录成立。要取得概率频率，还须用实测总权重归一化。

`ARGUED / CERT` 若记录的两个端点满足 $b-a>C(\sqrt a\log^2a+\sqrt b\log^2b)$，其中必有算术样本。取 $X=10^{12}$，此判据覆盖**全部 1908 种长度为 477 的记录**。长度增至 478 时，有区间超出该估计的分辨能力。在较小尺度可由精确筛法直接判定。取 $X=5000$，39578 个素数幂样本覆盖长度 92 的全部 368 种记录。长度 93 时恰缺一种，其区间包含的整数是 7130 至 7147。取 $X=10000$，第一种缺失记录的长度为 330。长度 329 时，归一化后的实测频率与几何区间长度之间的总变差为 $0.05313862$。对数钟属于模型选择，大尺度覆盖保证使用冻结的算术界，有限尺度的占位数由筛法给出。[区间界与筛法复算](https://github.com/the-omega-institute/trureturing-books/blob/547f6096b24559f7070254507fdd370d910d9973/books/omega-unification/replay/prime-octant-log-clock.py)

若要在区间 $(a,b]$ 中找到素数，可以从同一个下界中扣除高次素数幂的贡献。对每个 $j\ge2$，满足 $a<m^j\le b$ 的正整数 $m$ 至多有 $1+(b-a)/(j\sqrt a)$ 个，每个素底数的权重 $\log p$ 至多为 $(\log b)/j$。对 $2\le j\le\lfloor\log b/\log 2\rfloor$ 求和，利用 $\sum_{j\ge2}1/j^2<1$，可从切比雪夫增量的下界中扣去
$$
(\log b)\left(\frac{b-a}{\sqrt a}+\log\frac{\log b}{\log 2}\right).
$$
取 $X=10^{12}$，扣除后上述 1908 个区间各自的素数权重 $\sum_{a<p\le b}\log p$ 仍超过 $267496534$，因此每种记录都有素数起点。长度增至 478 时，其中 1911 个区间仍通过这个素数判据。剩余区间含有整数 $1960285590217$，试除至其平方根可验证它是素数。由此全部 1912 种记录都有素数起点。在有限筛查中，两种起点已经可以辨别。取 $X=5000$，首次出现“有高次素数幂而无素数”的记录长度为 457，区间内的整数为 6230 至 6245，唯一的素数幂是 $79^2$。取 $X=10000$，这种区别首次出现于长度 335，区间内的整数为 12166 至 12196，唯一的素数幂是 $23^3$。[素数与高次幂分别复算](https://github.com/the-omega-institute/trureturing-books/blob/a4737ddafe1a14fa7c632b26b9c39a61a9ba271f/books/omega-unification/replay/prime-octant-log-clock.py)

## 15.5.3 三维真太极克利福德—霍普夫流形与 64 卦双侧旋子模 4 整除门分裂 {#sec-ou-ch15-5-3}

将上述一／二次正交等价律嵌入四元齐次三元流形 $[w : x : y : z] \in \mathbb{T}_3(\mathbb{Q})$（详见姊妹卷 [`ORTHO//QUANTUM` §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)），旋量平面 $(w, x)$ 与 $(y, z)$ 的有理保真度分账
$$
\kappa_+(q) \;=\; \frac{w^2 + x^2}{w^2 + x^2 + y^2 + z^2}, \qquad \kappa_-(q) \;=\; \frac{y^2 + z^2}{w^2 + x^2 + y^2 + z^2}, \qquad \kappa_+(q) + \kappa_-(q) \;\equiv\; \mathbf{1}
$$
立即亮出三维真太极的完整拓扑骨架（`手工推导` + `LEAN ✓`，与三维互无偏基碰撞纯度守恒律 $\sum_{b} p_b^2 = 1 + \operatorname{tr}\rho^2$ 的结构对照见 [@rem-ou-ch15-robin-os-alpoge-boundaries] 第 3 条 `文献结果`）：一次正交切出的自对偶分界面 $\kappa_+ = \kappa_- = \frac{1}{2}$（$w^2 + x^2 = y^2 + z^2$）是光滑无折角的**克利福德环面** $\mathcal{T}_{\mathrm{Clifford}} \cong S^1 \times S^1 \subset S^3$，将 $S^3$ 等分为全同的阴阳双实心环体；两环体核心骨线 $C_+ = \{\kappa_+ = 1\}$ 与 $C_- = \{\kappa_- = 1\}$（经 [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 映至霍普夫底球对径两极）呈链环数 $\mathrm{Lk} = +1$ 的**霍普夫互锁**，横截面切出互嵌双鱼眼；而连接 `0` 与 `1`、圆心钉在有理三元地标 $\frac{1}{4}$ 与 $\frac{3}{4}$ 的双半圆**太极 S 弧**，无需引入 $\pi$ 即凭欧氏同位相似比 $\frac{1}{2} + \frac{1}{2} \equiv 1$ 严格保持总弧长与外半圆视界相等，并在当下接点 $u = \frac{1}{2}$ 处共享竖直切向量 $(0, -1)$ 实现零折角曲率反号（闭环差分归零由 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) 锁定）。

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="taiji-clifford-hopf-s-arc" height="540"}
**三维真太极克利福德—霍普夫流形、三拍归元与零 $\pi$ 太极 S 弧实验卡（`taiji-clifford-hopf-s-arc`）。** 球极投影三维舞台切开紫色 $\kappa_+ = \kappa_- = 1/2$ 自对偶克利福德环面，露出青色阳体截面 $V_+$ 与环绕的青色阳脊 $C_+$、品红色阴体外晕 $V_-$ 与竖直穿心的品红色阴脊 $C_-$（$\mathrm{Lk} = +1$），以及紫色八卦节点与三拍大圆轨道 $1 \to \mathbf{h} \to \mathbf{h}^2 \to \mathbf{h}^3 = (-8, 0, 0, 0) \sim 1$；底盘平面太极并列青／品红双鱼与过墨色交点 `u = 1/2` 的零折痕 S 弧，拖动琥珀色当前拍手柄或时间轴可追踪三拍轨道与青／紫双跑者同速合拢（锚定 [@thm-ou-ch15-omega-axiom-free-anchors] 与 [@thm-ou-ch15-heap-orthogonality-taiji-anchors]）。
:::

在整四元数环 $\mathbb{Z}^4$ 中，从 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 锁定的十二枚射影核心代表元中除去四枚坐标轴单位，由三爻符号三元组 $\mathbf{v}_a = (\epsilon_{a,1}, \epsilon_{a,2}, \epsilon_{a,3}) \in \{-1, +1\}^3$（$\lVert\mathbf{v}_a\rVert^2 = 3$，$a \in \{0, 1, \dots, 7\}$）恰好生成 **$8$ 枚八卦本原卦限整旋子** $\mathbf{h}_a = 1 + \mathbf{v}_a = (1, \epsilon_{a,1}, \epsilon_{a,2}, \epsilon_{a,3}) \in \mathbb{Z}^4$：每枚旋子的整数模方恒等于种子素数平方 $\lVert\mathbf{h}_a\rVert^2 = 1 + 3 = \mathbf{4 = 2^2}$，落于克利福德自对偶环面 $\kappa_+(\mathbf{h}_a) = \kappa_-(\mathbf{h}_a) = \frac{2}{4} = \mathbf{\frac{1}{2}}$ 与鱼眼保真层 $\kappa(\mathbf{1}, \mathbf{h}_a) = \mathbf{\frac{1}{4}}$，且连续自乘三拍精确射影归元 $\mathbf{h}_a^3 = (1 + \mathbf{v}_a)^3 = (1 - 9) + (3 - 3)\mathbf{v}_a = (-8, 0, 0, 0) \sim [1:0:0:0]$（对应六拍有号旋量轨道 [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)）。

将作用于内部记忆核的**左旋内卦** $\mathbf{L}_a = 1 + \mathbf{v}_a$ 与作用于外部接收视界的**右旋共轭外卦** $\bar{\mathbf{R}}_b = 1 - \mathbf{v}_b$ 双侧耦合（由 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff) 及实部 $+1 > 0$ 知全部 $64$ 枚算子两两严格互异，非交换词序整除敏感性见 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)），定义 **$8 \times 8 = 64$ 枚双侧有理旋子 $\Omega\text{-FRACTRAN}$ 模 $4$ 整除门**（`手工推导` / `NUM`）：
$$
\mathcal{G}_{a, b}(\mathbf{\Psi}) \;:=\; \frac{\mathbf{L}_a \cdot \mathbf{\Psi} \cdot \bar{\mathbf{R}}_b}{4}, \qquad (a, b) \in \{0,\dots,7\} \times \{0,\dots,7\}.
$$
记内外卦三爻汉明距离为 $d_H(a, b) := \frac{1}{2}\sum_{k=1}^3 \lvert\epsilon_{a,k} - \epsilon_{b,k}\rvert \in \{0, 1, 2, 3\}$，则欧氏内积恒为 $\mathbf{v}_a \cdot \mathbf{v}_b = 3 - 2 d_H(a, b)$。利用纯虚四元数乘法恒等式 $\mathbf{v}_a \mathbf{v}_b = -(\mathbf{v}_a \cdot \mathbf{v}_b) + \mathbf{v}_a \times \mathbf{v}_b$，仅用六行初等向量叉积代数即可将单位种子态 $\mathbf{\Psi} = \mathbf{1} = (1, 0, 0, 0)$ 上的分子 $\mathbf{L}_a \bar{\mathbf{R}}_b \in \mathbb{Z}^4$ 完全算清：
$$
\begin{aligned}
\mathbf{L}_a \bar{\mathbf{R}}_b
&= (1 + \mathbf{v}_a)(1 - \mathbf{v}_b) \;=\; 1 + \mathbf{v}_a - \mathbf{v}_b - \mathbf{v}_a \mathbf{v}_b \\
&= \bigl(1 + \mathbf{v}_a \cdot \mathbf{v}_b\bigr) \;+\; (\mathbf{v}_a - \mathbf{v}_b) \;-\; (\mathbf{v}_a \times \mathbf{v}_b) \\
&= \bigl(4 - 2 d_H(a, b)\bigr) \;+\; (\mathbf{v}_a - \mathbf{v}_b) \;-\; (\mathbf{v}_a \times \mathbf{v}_b) \;\in\; \mathbb{Z}^4.
\end{aligned}
$$
对四分量施加 $\Omega\text{-FRACTRAN}$ 零余数模 $4$ 整除判据 $\mathbf{L}_a \bar{\mathbf{R}}_b \equiv \mathbf{0} \pmod 4$（步进语义锚定 [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)），$64$ 卦当场呈现出零自由参数的 **`32` 玻色整格门 $+$ `32` 费米半整旋量门** 精确对称分裂（`8 + 24 + 32 = 64`）：

- **当 $d_H(a, b) = 0$（$\mathbf{v}_b = \mathbf{v}_a$，共 $8 \times \binom{3}{0} = 8$ 门八纯卦）**：标量部为 $4 - 0 = 4$，虚部 $\mathbf{v}_a - \mathbf{v}_a - \mathbf{v}_a \times \mathbf{v}_a = \mathbf{0}$，故 $\mathbf{L}_a \bar{\mathbf{R}}_a = (4, 0, 0, 0) \equiv \mathbf{0} \pmod 4$，单拍整除通过并输出 $\mathcal{G}_{a,a}(\mathbf{1}) = (1, 0, 0, 0) \in \mathbb{Z}^4$（$\kappa = 1$）。
- **当 $d_H(a, b) = 2$（恰有两爻反号、一爻同号，共 $8 \times \binom{3}{2} = 24$ 门双爻变偶卦）**：标量部为 $4 - 4 = 0$；不妨设第 $1$ 爻同号（$\epsilon_{b,1} = \epsilon_{a,1}$）而第 $2, 3$ 爻反号（$\epsilon_{b,2} = -\epsilon_{a,2},\; \epsilon_{b,3} = -\epsilon_{a,3}$），则 $\mathbf{v}_a - \mathbf{v}_b = (0,\, 2\epsilon_{a,2},\, 2\epsilon_{a,3})$，而叉积 $\mathbf{v}_a \times \mathbf{v}_b = (0,\, 2\epsilon_{a,1}\epsilon_{a,3},\, -2\epsilon_{a,1}\epsilon_{a,2})$！由于 $\epsilon_{a,k} \in \{\pm 1\}$，两项相减使其中一翻转轴精准相消为 $2 - 2 = 0$、另一翻转轴同号叠加为 $\pm 4$，故 $\mathbf{L}_a \bar{\mathbf{R}}_b \in \{(0, \pm 4, 0, 0),\, (0, 0, \pm 4, 0),\, (0, 0, 0, \pm 4)\} \equiv \mathbf{0} \pmod 4$，单拍整除通过并以 $4 : 1$ 满射落入六枚坐标轴纯虚极点 $\mathcal{G}_{a,b}(\mathbf{1}) \in \{\pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\} \subset \mathbb{Z}^4$。这些终点与种子的交叠为零，即 $\kappa(1,Q)=0$。两步因子的轴内积为 $1/3$，在全错卦（$d_H=3$）中两轴才同向。
- **当 $d_H(a, b) \in \{1, 3\}$（单爻变 $24$ 门 $+$ 全错卦 $8$ 门，共 $32$ 门奇变卦）**：标量部 $4 - 2 d_H \in \{+2, -2\} \equiv 2 \pmod 4$，且三纯虚分量各自取 $\pm 2 \equiv 2 \pmod 4$（对 $d_H = 1$，未变两爻的差为 $0$、叉积为 $\pm 2$，变爻的差为 $\pm 2$、叉积为 $0$；对 $d_H = 3$，$\mathbf{v}_b = -\mathbf{v}_a \implies \mathbf{v}_a \times \mathbf{v}_b = \mathbf{0}$ 且 $\mathbf{v}_a - \mathbf{v}_b = 2\mathbf{v}_a$），四分量模 $4$ 余数全为 $2$，故单拍被模 $4$ 整格门严格阻断于半整赫维茨旋量壳 $\mathcal{G}_{a,b}(\mathbf{1}) = (\pm\frac{1}{2}, \pm\frac{1}{2}, \pm\frac{1}{2}, \pm\frac{1}{2}) \notin \mathbb{Z}^4$（$\kappa = \frac{1}{4}$）。按手工推导，从单位种子 $1$ 出发并允许有理中间态。两个归一化因子均属赫维茨单位群 $2T$，故各步仍在群内。其整坐标单位是 $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$。令 $c:2T\to 2T/Q_8\cong\mathbb Z/3\mathbb Z$ 为商映射，$u_a=\mathbf L_a/2$、$u_b=\mathbf R_b/2$。每一步给出 $c(\mathcal G_{a,b}(X))=c(X)+c(u_a)-c(u_b)$。由于 $2T\cap\mathbb Z^4=Q_8$，恰好两枚奇门后回整当且仅当两步增量相消。互换内外卦把增量取反，所以 $32$ 枚奇门的两个非零增量各占 $16$ 枚。$32^2=1{,}024$ 对有序奇门中有 $512$ 对满足此条件，包括全部 $32$ 对镜像门 $\mathcal G_{b,a}\circ\mathcal G_{a,b}$。首次回整也可以发生在第三拍。例如取 $u=(1+i+j+k)/2$，取 $u_a=u,\ u_b=\bar u$（$\mathbf v_b=-\mathbf v_a$），则 $G(X)=uXu$ 从 $1$ 依次到达 $(-1+i+j+k)/2$、$(-1-i-j-k)/2$ 和 $1$。若要求每一步都通过整除检验，这条路径在第一步即被拒绝。

`ARGUED` 在单位种子上，$Q=\mathcal G_{a,b}(1)=(\mathbf L_a/2)(\bar{\mathbf R}_b/2)$。代入 §15.5.2 的比较式，首轴为 $u=\mathbf v_a/\sqrt3$，次轴为 $v=-\mathbf v_b/\sqrt3$，两因子的球面步长为 $\theta=\pi/3$，延续参照为 $Q_*=(\mathbf L_a/2)^2$。于是 $u\cdot v=2d_H/3-1$，$z=4(1-d_H/3)$。在 $E$ 的式中代入 $c=1/2$、$s^2=3/4$ 与 $u\cdot w=-z/2$，得 $E=3z-3z^2/8$。无论在已知首轴的切平面内选哪一对标准正交探针，$E$ 都区分这四个汉明层。同层可有相同终点，例如八门内外同卦均回到 $1$。这些读数来自门在种子 $1$ 上的因子乘积。编译后门的物理路径与时钟另需给定。

| $d_H$（卦类） | 门数 | $4Q\bmod 4$ | 单拍输出 $Q$ | $\kappa(1,Q)$ | $\kappa(Q_*,Q)$ | $E$ | 终点（`MODEL`） |
| :--- | ---: | :---: | :--- | :---: | :---: | :---: | :--- |
| $0$（八纯卦） | $8$ | $(0,0,0,0)$ | 整除，$1$ | $1$ | $1/4$ | $6$ | `0` 阶恒等稳定子 |
| $1$（单爻变） | $24$ | $(2,2,2,2)$ | 余 $2$，半整 | $1/4$ | $0$ | $16/3$ | `1/2` 阶半旋量壳 |
| $2$（双爻变） | $24$ | $(0,0,0,0)$ | 整除，六枚轴极点 | $0$ | $1/4$ | $10/3$ | 与种子零交叠的终点 |
| $3$（全错卦） | $8$ | $(2,2,2,2)$ | 余 $2$，半整 | $1/4$ | $1$ | $0$ | 首步同向延续，$Q=Q_*$ |

**奇偶门址上的相对读数（`ARGUED`）。** 上表划出了同一门空间的两组地址，每组 $32$ 个。对同一个正整数背景 $n$，仅读一组带标签的地址，能辨识哪些信息？按 $p=2,3,5,7,11,13$ 的顺序，前三枚素数对应内卦三爻，后三枚对应外卦三爻，两边均以正号为 $1$、负号为 $0$，记六位为 $x_p$。于是门址为 $d=\prod_p p^{x_p}\mid P$，其中 $P=30030$。因为 $\sum_p x_p\equiv d_H(a,b)\pmod 2$，在恒等种子 $q_0=1$ 上，偶址单拍通过模四整除，奇址的四个输出坐标均为严格半整数。令每个地址另报 $v_d(n)=F(nd)$，其中 $F(k)=\sigma_1(k)/k$，$\sigma_1$ 为正约数和。严格整除只保留偶址，也可以有意选择奇标签上的算术读数。

记 $e_p=\operatorname{ord}_p(n)$，即 $p$ 在 $n$ 中的指数。由除数和的乘法性，六个比值 $r_p(e_p)$ 决定全组相对于地址 $1$ 的读数。

$$
r_p(e)=1+\frac{p-1}{p(p^{e+1}-1)},\qquad
\frac{v_d(n)}{v_1(n)}=\prod_{p\mid d}r_p(e_p).
$$

$r_p(e)$ 严格递减，故未知公共正增益下，全组精确读数确定六个指数。其余素因子的信息被吸收到尺度中。例如 $n=17,19$ 的逐址读数之比恒为 $171/170$，归一化后完全重合。[比值与有限精度的书面推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306281241)

若每次报告满足 $\log y_d=\log v_d(n)+c+\eta_d$，其中 $c$ 是该次测量未知的公共对数增益，$|\eta_d|\le\varepsilon$，则怎样比较两个候选 $n,n'$？对于相应的指数向量 $e,e'$，置 $s_p=\log(r_p(e_p)/r_p(e'_p))$，$L=\sum_p|s_p|$、$a_*=\min_p|s_p|$、$j=\#\{p:s_p>0\}$。全组的逐址对数差极差为 $L$。只读位和为 $b\bmod 2$ 的一组（$b=0,1$）时，极差为

$$
W_b=
\begin{cases}
L,&b\equiv j\pmod 2,\\
L-2a_*,&b\not\equiv j\pmod 2.
\end{cases}
$$

确实，对数差是共同常数加上各 $s_p$ 的子集和。全取正项与其补地址分别达最大、最小值，由于共有六位，二者同奇偶。另一组的两个极值各可通过翻转一个绝对值最小的位取得。若有零差位，翻转它即可无损取极值。允许两个候选各选增益，居中后最小的最大绝对差为极差的一半。逐址误差各可补偿 $\varepsilon$，故共同报告存在当且仅当 $W_b\le4\varepsilon$（全组用 $L$）。达到此条件时，取居中后的逐址中点即可。因此对所有允许误差保证区分的条件是 $4\varepsilon<W_b$。这里 $W_b$ 与 $\varepsilon$ 都以自然对数的无量纲单位计，后者是每址误差预算，对应乘性误差因子在 $[\exp(-\varepsilon),\exp(\varepsilon)]$ 内。

若已知所有 $0\le e_p\le E$（整数 $E\ge1$），令

$$
g=\min_{p\mid P,\,0\le k<E}\log\frac{r_p(k)}{r_p(k+1)}.
$$

仅读偶组、仅读奇组或读全组，能对所有背景唯一恢复六个指数的充要条件均为 $4\varepsilon<g$。若不同的指数向量有一位相同，则两组极差都为 $L\ge g$。若六位全异，则 $L-2a_*\ge4a_*\ge4g$。只改动达到最小间隔 $g$ 的相邻一位，就会在等号处出现共同报告。例取 $E=2$，门槛为 $\exp(4\varepsilon)<33489/33320$，背景 $13$ 与 $169$ 在等号时已不可保证区分。因此精确读数下，任一组都恰好辨识这六个指数。指数无统一上界时，$r_p(e)\to1$，任何正误差预算都会允许混淆。

要看特定候选对的余量，取 $\exp(4\varepsilon)=5/2$，背景 $25025$ 与 $12$ 的 $(\exp W_0,\exp W_1)$ 约为 $(2.675,2.332)$，只有偶组保证区分。背景 $7007$ 与 $90$ 的相应值约为 $(2.237,2.566)$，只有奇组保证区分。两对均可由全组保证区分，且六个指数均不超过 $2$。这个预算高于 $E=2$ 的统一门槛，两对背景仍有各自可用的读法。[奇偶极差公式与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7306708557)

`ARGUED` 接着让零点选定表中的门，只读种子保真度会错过哪些延续？先选定已知单位四元数种子 $X$，再在 $0<\gamma\le T$ 的非平凡零点中按解析重数抽样，每次出现等权。第 3 章的逐词频率律以经典黎曼猜想的冻结定理 [@thm-ou-ch03-imported-rh] 为输入，零点写作 $1/2+i\gamma$。在深度 $d=1$，取 $s_p=+1$ 当 $\cos(\gamma\log p)\ge0$，否则取 $-1$。左卦与右卦的符号向量依次为 $\mathbf v_a=(s_2,s_3,s_5)$、$\mathbf v_b=(s_7,s_{11},s_{13})$。在原估计的范围 $\log T\ge C2^d$ 内，每个门址的概率一致地为 $(1+O(1/\log T))/64$。零点决定门址，给定种子和门址后，两段圆弧及其保真度全由几何决定。[第 3 章的六素数逐词频率律](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

在 $X=1$ 处，记 $h=d_H(a,b)$、$r_a=(1+\mathbf v_a)/2$。仪器按首步左卦 $a$ 设定延续参照 $Q_*=r_a^2$。解码器只接收指定的平方保真度读数，也可获知 $a$。每个 $a$ 有 $\binom{3}{h}$ 个右卦位于第 $h$ 层，故四层各有 $8,24,24,8$ 个门址。只读 $\kappa(1,Q)$ 时，$1$ 与 $0$ 分别确定 $h=0$ 与 $h=2$，而 $1/4$ 对应 $h=1$ 或 $h=3$，其中只有 $h=3$ 延续首弧。对每个 $a$，两种解释分别占三个门址和一个门址。由一致的逐址估计，充分大的 $T$ 下前三址的总概率严格大于后一址。因此在无噪声、误判代价相同的情形，遇到 $1/4$ 就判 $h=1$ 可使错误概率最小。无论判四层还是只判是否延续，有无左卦标签，贝叶斯误差都恰为 $\Pr_T(h=3)=1/8+O(1/\log T)$。

若两次读数各有绝对值至多 $\varepsilon$ 的确定性误差，按最大坐标差选取表中最近的保真度对。四行间的最小距离为 $1/4$，故 $\varepsilon<1/8$ 时必能判对汉明层。等号处，$h=1,2$ 均可报 $(1/8,1/8)$。若只判延续，单读 $\kappa(Q_*,Q)$ 即可。延续时真值为 $1$，其余至多 $1/4$，故 $\varepsilon<3/8$ 时以读数大于 $5/8$ 判延续即可。等号处，$h=2,3$ 均可报 $(1/8,5/8)$。两组歧义都可取同一左卦，故即使给出两次读数与左卦，这两个界仍是锐的。

对任意预先固定的单位种子 $X$，把两段弧 $X\to r_aX\to r_aX\bar r_b$ 同时右乘 $\bar X$。首步因子为 $r_a$，次步因子为 $X\bar r_b\bar X$，二者实部都为 $1/2$，故次弧同向延续首弧的充要条件是 $X\mathbf v_b\bar X=-\mathbf v_a$。每条被该旋转送到立方体体对角线上的体对角线贡献两个门址，对应两个有向端点。若有两条相合，可在两线上各选一个顶点组成一条有向棱。这两个顶点的像仍相邻。立方体的 $24$ 个保向旋转能将一条有向棱送到所有 $24$ 条有向棱，因为两条不共线的端点向量的像唯一确定旋转。于是该旋转保持整个立方体，四条体对角线全部相合。恒等旋转给出八个门址，绕一条体对角线转过充分小的非零角则给出两个。对每个指定门址，满足条件的种子组成一条 Hopf 纤维圆。这些圆的并集是 Haar 零测集，故独立按 Haar 测度抽取种子时，延续概率为零。

固定 $X$ 后，将相合的 $k(X)$ 个门址的概率相加，得到 $\Pr_T(\text{延续}\mid X)=k(X)(1+O(1/\log T))/64$。无相合门址时概率恰为零，有两个或八个时，主项分别是 $1/32$ 或 $1/8$。这里的延续指四元数球面在圆度量下的同向圆弧。编译门的物理路径和用时由其实现决定。

`ARGUED` 还可以固定门集，改为比较输入射线。取 $a\in\mathbb Q^4\setminus\{0\}$，记 $N=\sum a_j^2$。在同一已配准标架中，对独立制备的 $a/\sqrt N$ 副本分别施加 $64$ 个门。每门记录一个精确的标量强度，擦去门址并保留重数。左右单位转子 $l,r$ 的探测线沿 $b=\bar l r$，强度为 $I=\langle a,b\rangle^2/N$。四根坐标轴各出现八次，八根半整探测线各出现四次。任一非零读数都给出同一个有理平方类 $[I]=[N]$。

沿同一虚坐标方向，分别制备起点 $[1:0:0:0]$、半步 $[1:1:0:0]$ 和第二步 $[0:1:0:0]$，每态使用上述全套探测门。起点与第二步各报 $24$ 个零、$32$ 个 $1/4$、$8$ 个一；半步报 $32$ 个零和 $32$ 个 $1/2$。不同范数平方类的完整报告最多共享 $24$ 条，全部为零。若两份原记录都能给出同一份受损报告，至少 $64-e-2t$ 条读数必须在两份原记录中匹配。漏记 $e$ 条、任意替换至多 $t$ 条留存读数时，$e+2t<40$ 保证平方类唯一。等号处可以把半步和第二步的记录改成同一份报告。[逐门计数与共同报告构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322900336)

设 $N=pu^2$，其中 $p$ 为素数，$0\ne u\in\mathbb Q$。任一非零强度约分后，分子与分母中的素因子指数之差仅在 $p$ 处为奇数。例如 $v_7(1/28)=-1$。在该平方类的所有有理输入中，零读数最多有多少？$p=2$ 时为 $32$ 条，奇素数 $p\equiv1,5\pmod8$ 时为 $16$ 条，$p\equiv3\pmod8$ 时为 $8$ 条，$p\equiv7\pmod8$ 时为零。最后一档中，有理正交变换可把任一探测方向送到坐标轴。若强度为零，清分母便有 $A^2+B^2+C^2=pD^2$。若 $D$ 为偶数，模四迫使 $A,B,C$ 全偶，约去共同因子后可取 $D$ 奇。此时模八的三个平方剩余无法相加为七。所以在这一档，任取一门的精确有理强度即可认出 $p$。[其余三档的上界与取等例](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322557257)

`ARGUED` 强度有测量误差时，制备高度影响素数的可辨识性。取平方模长恰为整数 $n\equiv7\pmod8$ 的整四元数 $a$，制备 $x=a/\sqrt n$。八枚单位卦旋子中任取 $l,r$，对归一化旋转读取相对参考态 $1$ 的理想强度 $I=\operatorname{Re}(lx\bar r)^2$。本次门址可以是全部 $64$ 址中的任何一个，报告只含 $I$ 的估计。遍历该整壳的全部输入和门址，可能的理想强度恰为 $j^2/(4n)$，其中 $1\le j\le\lfloor2\sqrt n\rfloor$ 且 $8\nmid j$。偶标号 $j=2k$ 对应坐标探测线，要求 $n-k^2$ 为三个整数平方的和。$4\mid k$ 时该余数模八为七，其余情形模八为三或六，三平方定理恰好允许后两种。对奇标号 $j$，将 $4n-j^2$ 写成三个奇数平方之和，选择这三个数的符号使其与 $j$ 的总和被四整除。四阶 Hadamard 矩阵每一行相对首行改变零个或两个符号，故变换后的四项均可除以四，得到带号坐标和为 $j$ 的整输入，半整探测线达到所需强度。

若已知 $n$ 恰为 $7$ 或 $23$，两类最近的强度是 $1/28$ 和 $1/23$。门址未知，报告值与理想值的绝对误差至多为 $\varepsilon$ 时，$\varepsilon<5/1288$ 保证分辨，等号处两类均可报告中点。若只知 $n=pu^2$，其中未知素数 $p\in\{7,23\}$、正奇整数 $u$ 没有已知上界，则两个候选类的最小强度 $1/(4pu^2)$ 都可以趋于零，因而没有统一的正误差阈值。[整壳强度谱与取等构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7323586544)

`ARGUED` 只用一个标量，怎样判断每拍的状态是否回到整格？从 $q_0=1$ 出发，每拍按归一化门 $q_n=u_{\alpha_n}q_{n-1}\overline{u_{\beta_n}}$ 更新。中间态可为半整，整个轨迹留在单位 Hurwitz 四元数群内。取固定探针 $v=(a,b,c)/D$，其中 $D>0$，四个整数的最大公约数为 $1$，且 $a^2+b^2+c^2=D^2$。将 $v$ 视为纯虚四元数。以 $q=q_n$ 表示第 $n$ 拍更新后的状态，在该拍同步读出 $x=v\cdot(qv\bar q)$，即初始方向与旋转后方向的点积。平方模四只能是零或一，故 $D$ 为奇数且 $a,b,c$ 中恰有一个奇数。整格单位对坐标轴只作符号翻转，$D^2x$ 是三个带符号平方之和，为奇数。半整单位带符号地循环置换三根轴，$D^2x$ 是 $ab,bc,ca$ 的带符号和，为偶数。从第一拍起，首次出现奇数的拍号就是首次回整时间。首拍为奇数就记为一拍回整。若有限记录全部为偶数，只能确定到末拍仍在整格之外。取绝对值仍保留奇偶性。已知 $D$ 时，只要每拍标量读数的绝对误差严格小于 $1/(2D^2)$，将读数放大 $D^2$ 倍后取最近整数即可判别。

对无穷多个分母，等号处已有两个可能的落点。取 $v=(t,t,t+1)/D$。从 $(s,D)=(1,1)$ 反复迭代 $(s,D)\mapsto(7s+12D,4s+7D)$，每次取 $t=(s-1)/3$。递推保持 $s^2-3D^2=-2$ 与 $s\equiv1\pmod3$，故 $2t^2+(t+1)^2=D^2$。令 $u=(1+i+j+k)/2$。首拍取卦旋子标签 $(u_{\alpha_1},u_{\beta_1})=(u,u)$ 得 $u\bar u=1$。取 $(u,\bar u)$ 得 $uu=u^2$。后者使 $(i,j,k)$ 循环至 $(k,i,j)$。两者分别读出 $1$ 与 $1-1/D^2$。中点与两种状态都相容。例如 $v=(6,6,7)/11$ 给出 $1$ 与 $120/121$。 [逐门复算与误差边界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7295939024)

`ARGUED / CERT` 若要辨识整段门字，测量次数还取决于仪器保留哪些记录。取两种初态 $P_0=(i-k)/\sqrt2$ 与 $Q_0=(1+j)/\sqrt2$，让两路施加同一个三拍门字。每拍地址取自 $30030$ 的正因子，六个整除位依次控制左右卦的符号。保留前两拍的真实地址、两路逐拍 Hopf 轴 $qi\bar q$ 在有向 $ij$ 屏上的投影，以及末拍地址的 $2,7,13$ 三个位。再登记末态相对旋量的 $i$ 分量。记该旋量为 $D=P_3^{-1}Q_3$，并登记它是否平行于 $k$。共同左卦在相对旋量中消去，每拍只由右卦共轭更新 $D$。初始相对旋量为 $-i$，因此它始终沿一根带符号的坐标轴。

记末拍追加读数为 $R_{e,b}=e\cdot(P_3 b\bar P_3)$，其中 $e,b$ 各取 $i,j,k$。枚举 $64^3$ 个门字时，沿每个固定前缀更新两路的整数旋转列，再按上段的登记量分组。得到 $131072$ 个单点组和 $65536$ 个二元组。每个二元组恰有两个追加坐标不同，差的绝对值均为 $2$。这两个坐标必为 $(R_{i,k},R_{k,i})$、$(R_{i,k},R_{j,j})$ 或 $(R_{i,j},R_{k,k})$。

若追加曝光的坐标须在试验前固定，而且可能丢失一次已标明的曝光，每组至少要有两个能产生差异的槽。第一类与第三类的坐标互不相交，所以至少需要四次。各测两次 $R_{i,k}$ 和 $R_{k,k}$ 即可达到这个下界。保留原始登记量精确时，删去任一追加槽后，每对的最大坐标差仍为 $2$，故逐项闭误差半宽须严格小于 $1$。例如 $(1,1,1)$ 与 $(1,1,15)$ 在该设计中只由 $R_{i,k}$ 区分，丢掉一份后，剩下两个异号真值的中点在误差半宽 $1$ 时可同时报告。若允许读完原始登记量后选坐标，针对剩下的一对选一项差坐标并测两次就够。这里给出的是门表和指定观测上的辨识界。真实零点如何选出这些词由第 3 章的采样律控制，等时路径上的物理观测还须实现同一套重复制备与带标签读数。[整数复算及差坐标表](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7318491916)

### 门字的返回与终点的辨识 {#ou-native-gate-endpoint-observation}

`ARGUED` 按六个素数相位的 Haar 律选取长度为 $d$ 的门字，每个完整门字的概率为 $64^{-d}$。从 $g=h=1$ 出发，每一拍分别在左右累积因子的左侧乘上该门所选的三爻转子，两者均取自 $\{(1\pm i\pm j\pm k)/2\}$。因而 $g,h$ 是 24 个 Hurwitz 单位上的两个独立游走。其带符号的有序对把输入四元数送到 $F(x)=gx\bar h$。`NUM` 精确有理卷积表明，第三拍的 576 个带符号有序对均有正概率。当 $d\ge1$ 时，指定有序对的概率为 $p_d(2\Re g)p_d(2\Re h)$，其中

$$
 p_d(r)=\frac1{24}+b_r(-1/2)^d+c_r(1/2)^d+e_r(-1/4)^d .
$$

| $r$ | 单位个数 | $b_r$ | $c_r$ | $e_r$ |
|---:|---:|---:|---:|---:|
| $-2$ | 1 | $1/12$ | $-1/6$ | $-1/3$ |
| $-1$ | 8 | $-1/24$ | $-1/12$ | $1/12$ |
| $0$ | 6 | $1/12$ | $0$ | $0$ |
| $1$ | 8 | $-1/24$ | $1/12$ | $-1/12$ |
| $2$ | 1 | $1/12$ | $1/6$ | $1/3$ |

`ARGUED` 在第 $d$ 拍返回带符号的原始单位对，其概率为 $p_d(2)^2$。若要求线性变换为恒等，概率为 $p_d(2)^2+p_d(-2)^2$。事实上在 $1$ 处求 $F$ 的值得 $g=h$，而在每个输入上恒等又要求 $g$ 属于中心 $\{1,-1\}$。若只要求在无向四元数射线上恒等，概率为 $(p_d(2)+p_d(-2))^2$，因为保持每条直线的正交变换只能是带标量符号的恒等变换。下文的响应矩阵证书说明，十二条原生射线已可区分全部 144 种诱导射线映射。这些概率计算指定拍上的返回，包括此前已经返回过的门字。

`NUM` 令 $s=2^{-d}$。当 $d\ge3$ 时，288 个线性变换和 144 个射线映射的分布到各自均匀分布的总变差距离都为 $\frac89s-(-1)^d\frac49s^2$。576 个带符号的有序对对应的距离在偶数深度 $d\ge4$ 时为 $\frac{209}{144}s+\frac{71}{144}s^2-\frac{23}{18}s^3+\frac13s^4$，在奇数深度 $d\ge5$ 时为 $\frac{209}{144}s-\frac{35}{144}s^2-\frac{29}{18}s^3-\frac13s^4$。为得到上表，令 $P$ 表示与八个三爻转子上的均匀测度卷积，$\mu_1$ 表示一步分布。在 24 个单位上作精确有理卷积，得到 $(P-I)(P+I/2)(P-I/2)(P+I/4)\mu_1=0$。投影到这四个不同的特征根，便得到表中的系数（`ARGUED`）。沿中心符号轨道加总有序对的概率，就得到两种可见分布。分别固定步数的奇偶性后，每个轨道的概率与均匀值之差都是关于 $s$ 的至多四次多项式。精确有理计算核验了这些多项式的 Bernstein 系数，在偶数步的区间 $[0,1/16]$ 或奇数步的区间 $[0,1/32]$ 上，每个多项式的系数全非负或全非正。将据此得到的绝对偏差相加并除以二，即得这些步数下的距离公式。第三拍直接卷积给出线性变换和射线映射的距离均为 $17/144$，带符号有序对的距离为 $6481/36864$。[精确卷积、符号轨道与 Bernstein 系数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298808639)

`ARGUED` 按第 3 章的尖截断抽样律，从满足 $0<\gamma\le T$ 的 $\zeta$ 函数的非平凡零点中抽取一个纵坐标 $\gamma$。按解析重数计数，每次出现等权。用同一个 $\gamma$ 确定六个素数相位，再逐拍倍增这些相位得到门字。取充分大的固定常数 $C$。当 $\log T\ge C2^d$ 时，第 3 章以冻结的 RH 定理为临界线依据，得到相对于 Haar 门字概率的误差 $O(2^d/\log T)$，该相对误差界对门字和深度一致。对终点落入任一非空可达集合的全部门字求和，该集合的概率具有相同的相对误差。所得终点律与 Haar 终点律的总变差距离为 $O(2^d/\log T)$。选取 $d=\lfloor\tfrac12\log_2\log T\rfloor$，在上述三种终点约定下，到各自均匀分布的距离都是 $O((\log T)^{-1/2})$。[@thm-ou-ch03-imported-rh] · [尖截断下单个门字的频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

`ARGUED` 同一零点抽样律也能估计一次末态测量错过范数素数的概率。固定有理齐次输入 $a$，设 $N=\sum a_j^2=pr^2$，其中 $p$ 为素数、$0\ne r\in\mathbb Q$。把 $a/\sqrt N$ 送入深度 $d\ge1$ 的门字，左右单位转子为 $g,h$。沿用前述非零强度的判据，末态恰在 $I=\operatorname{Re}(ga\bar h)^2/N=0$ 时失去素数标签。令 $\delta=4^{-d}$。在 Haar 律下，无向探测线 $[\bar gh]$ 的四根坐标轴各有权重 $(1+2\delta)/12$，八根半整方向各有权重 $(1-\delta)/12$。依[单侧旋子卷积](https://github.com/the-omega-institute/trureturing-books/blob/f48cfbdc4b38e06fe89ad5562a98a16f3e22cc2c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)，将零强度的坐标轴与半整线分别按上述权重求和。$d=1$ 时每根权重依次为 $8/64$、$4/64$，正好恢复前述单门计数。对同一范数平方类的所有输入取最大，零读数概率在 $p=2$ 时为 $1/2$，在 $p\equiv1,5\bmod8$ 时为 $(1+2\delta)/6$，在 $p\equiv3\bmod8$ 时为 $(1+2\delta)/12$，在 $p\equiv7\bmod8$ 时恒为零。把上文逐词估计加在各输入的零门字上，在相同高度范围内，前三种最坏概率均获得相对修正 $O(2^d/\log T)$。最后一种在任意门字上均可由一次精确有理强度读数认出 $p$。[探测方向的卷积、四档取等与逐词复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7322894023)

`ARGUED` 同一深度下，前述坐标起点 $q_0$ 与两次半步的终点 $q_2$ 的 Haar 边缘强度分布相同。若将同一个隐藏门字施于两态，相对固定标架的 $1$ 保留配对读数，就能由两个相邻深度的配对均值恢复保真度。取实单位旋量 $x,y$。每次重新制备两态，按上述六素数相位的 Haar 律选取归一化双侧门字。在深度 $d\ge1$，记 $\kappa=(x\cdot y)^2$，$E_d=\mathbb E[(I_x-I_y)^2]$。令 $D=xx^t-yy^t$，$K=\sum_i D_{ii}^2$。探测方向 $b$ 给出强度差 $b^tDb$，而 $\operatorname{tr}D=0$。四根坐标探测线贡献的平方差之和为 $K$。在八根半整线上平均符号乘积，混合项相消，所以十二根线的未加权总和为 $\operatorname{tr}(D^2)=2(1-\kappa)$。代入两族的门字权重后，

$$
 E_d=\frac{1-4^{-d}}6(1-\kappa)+\frac{4^{-d}}4K,\qquad
 \kappa=1-2(4E_{d+1}-E_d).
$$

两种深度可以独立采样，同一深度内两态须共用门字。两份均值各有至多 $\varepsilon$ 的绝对误差时，所得保真度误差至多 $10\varepsilon$。在 §15.5.2 的同方向坐标圆弧上，分别比较起点与一、两次半步的终点，读出 $1/2$ 与 $0$。若只问一拍的两条精确强度是否不同，起点与两步终点的异读概率为 $1/4$，半步与两步终点的异读概率为 $3/4$。[共用门字的辨别概率](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7324647437) · [双深度保真度反演](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7324678178) 第 $89$ 枚零点还可用来比较平滑前后的选门容差。固定每次曝光偏移的边际分布后，两次偏移的联合分布仍会改变临界半径。见[素数窗口的计时标定](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-gate-exposure-bias)。

`ARGUED / CERT` 有限零点窗里，射影分布可以固定，同时消掉带符号门的零迹偏差。这里另取前十二个素数，将同一纵标 $\gamma$ 的 $\operatorname{sgn}\cos(\gamma\log p)$ 每三位分给 $L_1,R_1,L_2,R_2$。冻结的经典 RH 给出归一化相位 $p^{\rho-1/2}=e^{i\gamma\log p}$。两拍终态为 $T(x)=(L_2L_1)x\overline{R_2R_1}$。零迹意味着至少一侧乘积纯虚。对那一侧将两旋子逆序共轭，便把 $T$ 变为 $-T$，同时保持原生地址集合。整数枚举得到 63 个这样的反号对。实际零点在前 512 枚中只呈现了 47 对的两侧，第 1709 枚时为 62 对。第 1710 枚首次补齐，截断高度可取 $2208$。只出现一侧的对无法用逐项严格正权配平。

设 $N=1710$，一对两侧各有 $a,b$ 个样本。分别赋每个样本 $(a+b)/(2Na)$ 和 $(a+b)/(2Nb)$，其余样本仍取 $1/N$。每对总质量维持 $(a+b)/N$，而两侧质量相等。由三角不等式，每对两侧的总质量改变量的绝对值之和至少为 $|a-b|/N$。所给权逐对取等，达到最小总变差 $151/1710$。最后补齐的一对两侧计数为 $1$ 与 $11$，迫使全窗权重的最大最小之比至少为 $11$，上述权恰好取到。由于只在中心对内搬移质量，固定输入的 Hopf 读数及其他换号偶读数保留原分布。权重按实际目录选定。要应用于同一弧体上一次与两次正交，仍须在共同联络和端架下验证两路提升相差中心符号，并独立核对沿程钟时。[零点区间、配平和最优性复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7315388308)

换一种制备限制，能看清单个迹读头遗漏了多少信息。仍以 $4096$ 个等概率两拍地址给出的门分布为目标，只准正零点的权重随高度不增。前 $3870$ 个零点首次足以精确配回全部六个带符号迹档。即使在这些制备中使完整门分布的总变差最小，最小值仍为 $4777109/28409856$，而达到它的门分布还有 $13$ 个独立变化方向。识别整体反号之后仍有 $12$ 个方向。计算中，最优权只能由 $21$ 个均匀前缀混合而成，七个独立等式留下 $14$ 个谱权自由度；其中一个在推到完整门分布时消失，另一个在识别反号时消失。[前缀对偶、有理内点与整数矩阵秩](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314869915)

有限目录也能检验一道门多久会被选中。按升序把前十二个素数分给先后两拍的左右三爻，取同一正零点上的相位余弦符号。在等时圆弧路线的端架实验中，一侧为实单位、另一侧为端点轴纯单位的四种门给出最大的保证迹间距。它们占去 $4096$ 个地址中的 $128$ 个。由 [@thm-ou-ch03-imported-rh] 和固定频率的 Landau 公式，十二个素数相位联合等分布，故按高度尖截断抽到这四种门的概率趋于 $1/32$。前 $512$ 枚正零点实际选中 $11$ 次。

若在同一零点高度上分别读取十二个条件独立的二值结果，使每一位的条件均值为 $\cos(\gamma\log p)$，该概率有定量的收敛界。这 $128$ 个地址在每一位上都恰有一半为正，因此其指标函数按符号乘积展开时，所有单坐标系数均为零。其余非恒定项至少涉及两个不同素数。取条件均值并展开余弦，所得每个频率对应的正有理数或其倒数都含至少两个不同素因子，Landau 公式中的素数幂主项随之消失。每个固定频率只余 $O(\log T)$，项数有限，除以正零点数后得到命中概率 $1/32+O(1/T)$。对全部正零点改用权重 $e^{-t\gamma^2}$，分部求和给出 $1/32+O(\sqrt t)$，其中 $t\downarrow0$。在相同的前 $512$ 枚上，这种概率读数的均值约为 $0.03013999$。[门地址、初次命中与相位平均复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317417199)

如果仪器能检验任意十一位的联合读数，还差哪一个观测量？固定一个零点高度，要求删去哪一位，其余各位的联合分布都等于上述条件独立模型的相应边缘分布。四种最优门的 $128$ 个地址都满足 $\chi(z)=\prod_{j=1}^{12}z_j=1$。实单位一侧的两枚三爻种子须三位全变，纯端点轴一侧须恰有一位改变，两侧合计四次变号。

记 $m_j=\cos(\gamma\log p_j)$，完全独立时的地址概率为 $2^{-12}\prod_j(1+z_jm_j)$，命中率为 $H_0$。若地址分布具有相同的十一位边缘，两份概率之差在每条只翻一位的边上互为相反数，因而处处为 $2^{-12}\lambda_\gamma\chi(z)$。四门的命中率恰为 $H_0+\lambda_\gamma/32$，其中 $\lambda_\gamma=\mathbb E[\chi\mid\gamma]-\prod_j m_j$。测得十二位乘积的均值即可补足这一读数。取 $\lambda_\gamma=\pm\prod_j(1-|m_j|)$，两种选择都保持概率非负和全部十一位边缘。对 $0<\gamma\le T$ 的正零点按重数等权取平均，再令 $T\to\infty$。由零点相位联合等分布，这两种制备的极限命中率分别为 $[1\pm(1-2/\pi)^{12}]/32$。[校验符号与两种可达制备](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327846893)

`ARGUED` §15.5.2 的无原点弧等价还可用于比较同一门字的连续两次作用。按 Haar 律抽取一次门字，记其终点作用为 $F(x)=gx\bar h$，从固定的原生输入射线 $x$ 出发，原样施行整个门字两次。由于 $F$ 是等距变换，按归一化内积平方计算的两段弧 $(x,F(x))$ 与 $(F(x),F^2(x))$ 的保真度总相等。按流群定义，$(a,b)\sim_\Omega(c,d)$ 在射线群中等价于 $ab^{-1}d=c$，也即 $ba^{-1}=dc^{-1}$。令 $E_x=F(x)x^{-1}=g(xhx^{-1})^{-1}$，则 $E_{F(x)}=gE_xg^{-1}$。因此历次定向增量全相等，当且仅当 $g$ 与 $xhx^{-1}$ 在 $A_4$ 中交换，等价地，$h$ 与 $x^{-1}gx$ 交换。对固定输入，64 个单门中恰有 16 个满足条件（`NUM`，直接枚举）。每个左字母可配合绕共轭后同一条体对角线的两个右字母。对深度 $d\ge1$，置 $z=(-1/2)^d$。由三阶商群，单边分布落在 Klein 四元群的概率为 $u=(1+2z)/3$，由上表，单位元的概率为 $e=u/4$。其余三阶元素的概率在四条体对角线上均分。以 $x$ 作共轭保持此分布。交换的有序对可含一个或两个单位元、由两个非平凡二阶元组成，或由同轴的三阶元组成。加总这三类便得到定向增量相等的 Haar 概率

$$
 2e-e^2+(u-e)^2+(1-u)^2/4=\frac{1+(-1/2)^d+4^{-d}}3 .
$$

在 Haar 律下，单门给出 $1/4$，按原顺序重复一个两门门字则给出 $7/16$。在上述适用范围内，按尖截断零点律对相应的逐词频率求和，得到上式的 Haar 概率乘以 $1+O(2^d/\log T)$。[直接按流群定义核验的精确计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298965409)

OmegaMath 的有理射线等价要求两个非零整坐标代表元有共同的非零整倍数，两个缩放因子均可带任一符号。`ARGUED` 在归一化的原生单位中，这恰好将互为对径点的两个单位识别为同一条射线。[有理射线等价的定义](https://github.com/the-omega-institute/omegamath/blob/7c27e57f7671c6739b42c5c0b6639f9dd3108f50/src/OmegaMath/Ternion/Heap/Core.lean#L24-L29)

辨识一个固定未知门字的作用，需要多少次制备？表中取 $d\ge2$，每次可制备十二条 Hurwitz 单位射线中的任一条 $x$，始终对同一终点作精确读数。深度为二时，单侧可到达除 $-1$ 外的所有带符号单位，而 $1$ 已代表这条射线。乘以任一固定卦旋子会置换全部射线，所以在每个深度 $d\ge2$，两侧独立组合可实现全部 144 个射线映射。深度为一时有 64 个射线映射。固定一个纯虚单位 $u$，Hopf 探测器可读出向量 $F(x)u\overline{F(x)}$ 或其无向直线。每个原生输入与相应读数的对应关系构成可见映射。表中列出可见映射数，以及在最坏情形下辨识整个可见映射所需的最少制备次数（`NUM`，精确响应矩阵枚举）。可根据已有读数选取下次输入。

| 读数 | 可见映射数 | 最少制备次数 |
|---|---:|---:|
| 输出四元数射线 | 144 | 3 |
| 坐标轴上的 Hopf 向量 | 72 | 5 |
| 坐标轴上的 Hopf 无向直线 | 3 | 1 |
| 体对角线上的 Hopf 向量或无向直线 | 48 | 3 |
| 其余方向的 Hopf 向量 | 144 | 3 |
| 坐标平面内偏离坐标轴的 Hopf 无向直线 | 72 | 5 |
| 三个坐标均非零且偏离体对角线的 Hopf 无向直线 | 144 | 3 |

`ARGUED` 在纯虚四元数上，十二个原生共轭作用构成四面体旋转群 $A_4$。输出为 $\operatorname{Ad}(g)\operatorname{Ad}(x)\operatorname{Ad}(h)^{-1}u$。两个读数重合，当且仅当相应的相对旋转稳定所测向量或直线。坐标向量的稳定子为二阶，坐标直线的稳定子是正规的 Klein 四元群。三阶商群在这三条直线上正则作用，因此一次输入就确定整个映射。对体对角线，两种读数的稳定子均为三阶。绕坐标轴的半转固定自身轴线，并将垂直平面上的向量变号。三阶旋转只固定相应的体对角线，且没有负实特征值。这些情形穷尽探测器的所有方向。

`ARGUED` 对每种稳定子，将每个原生射线对 $(g,h)$ 在十二种输入上的读数列成一行，合并完全相同的行。一个候选行集合在无需继续制备时即可区分，当且仅当它至多含一行。在 $k$ 次内可区分，当且仅当存在某个输入，使按回答划分的每个子集都可在 $k-1$ 次内区分。`NUM` 在精确响应矩阵上执行此递推，得到表中的下界。在加倍的四元数坐标中，固定制备 $(1,1,1,-1),(1,1,1,1),(2,0,0,0)$ 就能达到全部三次制备的下界。再加上 $(1,1,-1,-1),(1,1,-1,1)$，即可达到两种五次制备的下界。对于只需一次制备的情形，十二种原生输入均可使用。[精确响应矩阵、最优固定输入与自适应下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298888291)

`ARGUED` 若在 144 个射线映射上取均匀先验，则每个探测器的各可见映射也等概率，因为它们各自的原像个数相同。在尖截断零点律下，对相应终点的原像概率求和即可得到各可见映射的概率。

### 三次普通调用识别完整双侧过程 {#ou-bilateral-process-three-calls}

`ARGUED` 对 64 个初等门和全部 144 个原生射影双侧过程，精确识别所需的普通四能级信道调用数都恰为三。恰用三次并行调用时，最小辅助维数都为四。沿用 [D.6 的 Choi 编码](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)，以单位 Hurwitz 四元数 $a,b$ 定义

$$
W(a,b)=U(a)\otimes\overline{U(b)},\qquad
\mathcal W_{a,b}(\rho)=W(a,b)\rho W(a,b)^\dagger,\qquad
W(a,b)J(q)=J(aq\bar b).
$$

每次调用在整个复空间 $\mathbb C^2\otimes\mathbb C^2$ 上作用，输入可与辅助系统纠缠。每次试验保留同一个未知过程，允许任意已知制备、控制与测量。调用槽位具有固定次序，访问资源就是普通 $\mathcal W_{a,b}$ 调用。左右标签可独立取遍各自的候选集。两个酉矩阵定义同一信道，当且仅当它们相差整体相位。非零简单张量的两个因子在标量以外唯一，而 $U(a),U(b)\in\mathrm{SU}(2)$ 的标量歧义各为 $\pm1$，故不同射影对 $([a],[b])$ 给出不同信道，共 $12^2=144$ 个。种子终点 $[a\bar b]$ 不确定整个过程，例如八个 $a=b$ 的初等门都把种子送回 $1$。

先排除至多两次调用。按 [D.7 的纯化与填充论证](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)，保留记录与环境，将提前停止的分支用已知受控交换路由到虚设四能级系统，填满两个普通调用槽位。无需受控未知门。$U(a)$ 在 $a$ 的四个实坐标上线性，$\overline{U(b)}$ 在 $b$ 的四个实坐标上线性，故末态为

$$
\lvert\Psi_{a,b}\rangle=
\sum_{0\le i\le j\le3}\sum_{0\le k\le\ell\le3}
a_i a_j b_k b_\ell\lvert v_{ij,k\ell}\rangle,\qquad
\dim\operatorname{span}\{\Psi_{a,b}\}\le10\cdot10=100<144.
$$

系数向量只由协议决定。初等门的 $a=(1,s_1,s_2,s_3)/2$ 与 $b=(1,t_1,t_2,t_3)/2$ 各有独立符号 $s_i,t_i\in\{\pm1\}$。用 $s_i^2=t_i^2=1$ 化简后，每侧只剩七个次数至多为二的无平方因子单项式 $1,s_1,s_2,s_3,s_1s_2,s_1s_3,s_2s_3$，所以此时末态张成维数至多 $7^2=49<64$。精确可辨识的输出支撑两两正交，其纯化也正交。这两个维数界均容不下全部非零标签态，下界涵盖任意辅助系统和有序自适应已知操作。

三次并行调用后，已知线路置换给出

$$
W(a,b)^{\otimes3}\cong U(a)^{\otimes3}\otimes\overline{U(b)}^{\otimes3}.
$$

在左侧三个比特上使用 [D.7 的单辅助比特探针](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)，在右侧使用该探针及其读出的复共轭。令 $K(g)=((\operatorname{tr}U(g))^3-\operatorname{tr}U(g))/6$。两侧联合输出的重叠为 $K(a^{-1}a')\overline{K(b^{-1}b')}$。D.7 给出 $K$ 在中心外为零，在 $\pm1$ 处为 $\pm1$，因此联合测量精确恢复两个射影标签。两个辅助比特给出辅助维数 $2\cdot2=4$。

再证三次并行调用的辅助下界。记 24 元带符号单位群为 $H$，$H/\{\pm1\}\cong A_4$。初等八卦旋子的射影集合 $S$ 是循环类商 $r\colon A_4\to\mathbb Z/3\mathbb Z$ 的两个非零陪集。对任意 $g\in A_4$，可选 $c\in\{1,2\}$ 使 $c+r(g)\in\{1,2\}$。任取 $r(x)=c$ 就有 $x,xg\in S$，故 $S^{-1}S=A_4$。左右独立选择给出全部 144 个相对类。

对纯联合探针 $\lvert\psi\rangle$，令 $R=\operatorname{tr}_A\lvert\psi\rangle\langle\psi\rvert$ 为六个被查询比特的约化态，并置

$$
V(g,h)=U(g)^{\otimes3}\otimes\overline{U(h)}^{\otimes3},\qquad
f(g,h)=\operatorname{tr}(RV(g,h)).
$$

只在初等集合上精确识别就迫使 $f$ 在四个中心对以外为零，因为所有非平凡相对射影类均已出现，换取带符号提升只改变重叠的符号。中心上 $f(\epsilon,\nu)=\epsilon\nu$，其中 $\epsilon,\nu\in\{\pm1\}$，因为每侧均调用三次。D.7 给出 $U^{\otimes3}\cong U^{\oplus2}\oplus\chi U\oplus\bar\chi U$，其中 $\chi$ 是循环商的非平凡三阶特征。因而 $V$ 的不可约块为四维的

$$
D_{\alpha\beta}(g,h)=\alpha(g)U(g)\otimes\overline{\beta(h)U(h)},
\qquad \alpha,\beta\in\{1,\chi,\bar\chi\}.
$$

设 $M_{\alpha\beta}$ 为重数空间，$\Pi_{\alpha\beta}$ 为等型投影。按 D.7 压缩并取重数空间的部分迹，定义 $R_{\alpha\beta}=\operatorname{tr}_{M_{\alpha\beta}}(\Pi_{\alpha\beta}R\Pi_{\alpha\beta})$。中心上 $D_{\alpha\beta}(\epsilon,\nu)=\epsilon\nu I_4$，故在 $H\times H$ 上作矩阵系数反演，得到

$$
R_{\alpha\beta}=\frac4{576}\sum_{g,h\in H}
f(g,h)D_{\alpha\beta}(g,h)^\dagger
=\frac4{576}\sum_{\epsilon,\nu\in\{\pm1\}}I_4
=\frac{I_4}{36}.
$$

当 $\alpha,\beta\in\{\chi,\bar\chi\}$ 时重数为一，故该部分迹不增加秩。若辅助维数为 $d_A$，纯联合探针满足 $\operatorname{rank}R\le d_A$，压缩又不增加秩，因而 $4=\operatorname{rank}R_{\alpha\beta}\le d_A$。固定 POVM 若精确区分混合探针的各输出，正分解中每个有正权的纯分量对所有标签也具有同样的确定结果，因为错误结果的概率非负。故混合探针也满足下界，固定后处理可拉回为输出 POVM。于是两个候选集的最小辅助维数均恰为四。

此辅助下界限于恰用三次并行调用。若用标签频率估计随机过程律，每次试验内保留一次抽样，跨试验独立重抽。上述资源结论属于理想访问模型，不给出硬件运行时间或性能界。

### 零至三次调用的最优最坏情形成功率 {#ou-bilateral-process-minimax-success}

`ARGUED` 在上述理想访问模型中，令 $p_k$ 为至多 $k$ 次普通调用识别准确过程标签的最优最坏情形成功率。每次试验始终保留同一个未知过程，允许有序自适应已知操作与任意有限辅助系统。概率取自协议的测量随机性，再对承诺标签取最小值，与过程标签的抽样律及硬件噪声分开。精确值为

| 候选数 $N$ / 普通调用数 $k$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $64$ | $1/64$ | $1/4$ | $49/64$ | $1$ |
| $144$ | $1/144$ | $1/9$ | $25/36$ | $1$ |

对任一协议作上述纯化与槽位填充，并将最终读出拉回纯化输出上的 POVM $\{E_x\}_{x=1}^N$。设 $P$ 投影到全部单位输出 $\lvert\Psi_x\rangle$ 的共同张成空间，$d=\operatorname{tr}P$。由 $\lvert\Psi_x\rangle\langle\Psi_x\rvert\le P$ 及 $\sum_xE_x=I$，

$$
\min_x\langle\Psi_x\rvert E_x\lvert\Psi_x\rangle
\le\frac1N\sum_x\operatorname{tr}\bigl(E_x\lvert\Psi_x\rangle\langle\Psi_x\rvert\bigr)
\le\frac{\operatorname{tr}P}{N}.
$$

均匀先验在此只用于上界。零次调用时 $d=1$。一次调用时每侧有四个线性坐标，故 $d\le4^2=16$。两次调用时上节给出 $d\le49$ 或 $100$，得到表中全部非平凡上界。

达到上界的探针与测量均可固定并行实施。将十二条原生射线按上述循环商分成三个四元类，初等集合取其中两个非零类。令 $m=2$ 或 $3$，每侧标签数为 $N_0=4m$，双侧 $N=N_0^2$。一次调用在每侧以 Bell 态 $\Phi$ 为探针，右侧取复共轭。D.6 的归一化 Choi 向量在每个类内组成四维正交基，故这 $m$ 组基的投影和为 $mI_4$，局部紧框架秩为四。

两次并行调用在每侧的两个被查询比特上取下列约化态的任一纯化，右侧连同读出取复共轭，

$$
R=\alpha P_{\mathrm{singlet}}+\frac{1-\alpha}{3}P_{\mathrm{sym}},\qquad
\alpha=\frac1{3m+1}.
$$

单态与对称不可约块的维数分别为一与三，权重在初等集合上为 $1/7,6/7$，在完整集合上为 $1/10,9/10$。相对酉矩阵的迹为 $t$ 时，两块的特征标分别为 $1,t^2-1$，所以局部输出内积为 $\alpha+(1-\alpha)(t^2-1)/3$。原生坐标给出同类不同标签的 $t=0$，异类标签的 $t=\pm1$。因此 Gram 矩阵的对角元为一，同类非对角元为 $u=(4\alpha-1)/3$，异类元为 $\alpha$。各类内坐标和为零的子空间上，特征值 $1-u=4(1-\alpha)/3$ 的重数为 $3m$。在归一化类常数向量上，矩阵的每个元素均为 $4\alpha$，故其谱为 $4m\alpha$ 及 $m-1$ 个零。两个非零特征值均为 $4m/(3m+1)$，局部输出构成秩 $d_0=3m+1$ 的紧框架。

对以上任一局部单位紧框架 $\{\lvert v_x\rangle\}_{x=1}^{N_0}$，记其支撑投影为 $P_0$，则固定测量可取

$$
\sum_x\lvert v_x\rangle\langle v_x\rvert=\frac{N_0}{d_0}P_0,\qquad
E_x=\frac{d_0}{N_0}\lvert v_x\rangle\langle v_x\rvert+\frac{I-P_0}{N_0}.
$$

这些正算子之和为 $I$，每个标签的成功率都为 $d_0/N_0$。左右探针和测量取乘积，一次调用得到 $16/N$，两次得到 $(7/8)^2=49/64$ 或 $(10/12)^2=25/36$。零次调用均匀猜测达到 $1/N$，三次调用用上节的精确识别方案达到一。

### 两次普通调用稳定恢复总体过程律 {#ou-bilateral-process-population-inversion}

`ARGUED` 对上述 64 或 144 个过程，从精确报告概率恢复任意总体过程律，每次抽样所需的普通四能级调用数最少为二。每次试验从同一个未知分布独立重抽双侧标签，并在两次调用内保留该过程。左右标签的联合律可以任意相关。复用上节的两次调用探针和固定乘积测量，以下直接给出总体反演及其尖锐稳定常数。

令循环类数 $m=2$ 或 $3$，每侧标签数 $n=4m$，局部输出张成维数 $d=3m+1$。记上节的局部 Gram 矩阵为 $G$，隐藏标签为 $x$，测量报告为 $y$。输出都在框架支撑内，故测量中补在支撑外的部分不贡献概率，局部响应为

$$
T_{yx}=\Pr(y\mid x)=\frac dn|G_{yx}|^2
=\begin{cases}
d/n,&y=x,\\
(m-1)^2/(nd),&y\ne x\text{ 且同类},\\
1/(nd),&\text{异类}.
\end{cases}
$$

$T$ 对称，每行之和为 $d/n+3(m-1)^2/(nd)+4(m-1)/(nd)=1$。每类内坐标和为零的向量，其特征值是对角元减去同类非对角元，即 $\lambda_w=2(m+1)/d$。各类内为常数且总和为零的对比向量，其特征值是对角元加三个同类非对角元再减四个异类元，即 $\lambda_c=3m/d$。连同全体常数向量上的特征值一，这三类子空间的维数分别为 $3m,m-1,1$，穷尽全部 $n$ 维。因此 $m=2$ 时谱值为 $1,6/7$，$m=3$ 时为 $1,9/10,4/5$，最小特征值分别为 $6/7,4/5$。

反演可用类内平均显式实现。令 $J_k$ 为 $k\times k$ 全一矩阵，$H=\operatorname{diag}(J_4/4,\ldots,J_4/4)$ 含 $m$ 个块，并定义三个正交投影，

$$
\Pi_0=J_n/n,\qquad \Pi_w=I-H,\qquad \Pi_c=H-\Pi_0,
\qquad
T^{-1}=\Pi_0+\frac{d}{2(m+1)}\Pi_w+\frac{d}{3m}\Pi_c.
$$

将任意双侧联合律写成 $n\times n$ 概率矩阵 $P$，行列分别标记左右隐藏标签。给定两个标签后，左右乘积测量的报告条件独立。报告对的总体概率矩阵 $Q$ 因而满足

$$
Q=TPT^{\mathsf T},\qquad P=T^{-1}QT^{-\mathsf T},\qquad
\operatorname{vec}(Q)=(T\otimes T)\operatorname{vec}(P).
$$

这不要求隐藏的左右因子独立。$T\otimes T$ 可逆，对任意两个总体律及其报告律，Frobenius 范数满足

$$
\|P-P'\|_F\le C_m\|Q-Q'\|_F,\qquad
C_2=\left(\frac76\right)^2=\frac{49}{36},\qquad
C_3=\left(\frac54\right)^2=\frac{25}{16}.
$$

这是向量化概率的精确 $\ell^2$ 逆 Lipschitz 常数。取同一类内前两个坐标的单位向量 $v=(e_1-e_2)/\sqrt2$，它在两种情形都属于最小特征值空间。对 $0<\varepsilon<2/n^2$，$P_\pm=J_n/n^2\pm\varepsilon vv^{\mathsf T}$ 均为严格正的概率律，因为扰动总质量为零且每个元素的改变量至多 $\varepsilon/2$。其差在 $T(\cdot)T^{\mathsf T}$ 下恰乘以 $\lambda_w^2$，故上述常数在概率律中取等。在条件过程模型准确时，同一个线性反演对报告概率误差 $\widehat Q-Q$ 给出 $\|T^{-1}\widehat QT^{-\mathsf T}-P\|_F\le C_m\|\widehat Q-Q\|_F$。这是该模型内的误差传播界，不给出硬件误差或有限样本的统一保证。

`ARGUED` 同一固定响应的尖锐总变差放大常数也可精确求出。记 $B=T^{-1}$、$C=B\otimes B$，并定义 $\operatorname{TV}(P,P')=\tfrac12\|\operatorname{vec}(P-P')\|_1$。任意双侧总体律及其报告律满足

$$
\operatorname{TV}(P,P')\le K_m\operatorname{TV}(Q,Q'),\qquad
K_2=\frac{77}{48},\qquad K_3=\frac{10145}{5184}.
$$

关键是 $C$ 在总质量为零的有号向量上的诱导 $\ell^1$ 范数，

$$
K_m=\sup_{\substack{z\ne0\\\mathbf1^{\mathsf T}z=0}}
\frac{\|Cz\|_1}{\|z\|_1}
=\frac12\max_{u,v}\|Ce_u-Ce_v\|_1.
$$

事实上，将非零的 $z$ 分成正负部分，令 $t=\|z\|_1/2$、$\mu=z^+/t$、$\nu=z^-/t$。零质量条件使 $\mu,\nu$ 都是概率向量，故 $Cz=t\sum_{u,v}\mu_u\nu_v(Ce_u-Ce_v)$。三角不等式与 $\sum_{u,v}\mu_u\nu_v=1$ 给出上界。取 $z=e_u-e_v$，其中 $(u,v)$ 使列差范数最大，就在该子空间取等。

上述投影反演给出 $B$ 的对角元、同类非对角元与异类元分别为 $a/D,b/D,c/D$，其中

$$
(a,b,c,D)=
\begin{cases}
(55,-1,-1,48),&m=2,\\
(521,-19,-4,432),&m=3.
\end{cases}
$$

令 $S,W,A$ 分别表示两个局部列标签相同、同类不同、异类。两列逐行配对的分子组成下列多重集 $\mathcal M_X$，方括号内的上标表示重数。

| 类型 $X$ | 多重集 $\mathcal M_X$ |
|---|---|
| $S$ | $(a,a)^{[1]},(b,b)^{[3]},(c,c)^{[4(m-1)]}$ |
| $W$ | $(a,b)^{[1]},(b,a)^{[1]},(b,b)^{[2]},(c,c)^{[4(m-1)]}$ |
| $A$ | $(a,c)^{[1]},(c,a)^{[1]},(b,c)^{[3]},(c,b)^{[3]},(c,c)^{[4(m-2)]}$ |

对左右局部类型为 $X,Y$ 的双侧列对，其列差范数的一半为

$$
F_m(X,Y)=\frac1{2D^2}
\sum_{(x,x')\in\mathcal M_X}\sum_{(y,y')\in\mathcal M_Y}
|xy-x'y'|.
$$

求和计入重数。由 $F_m(X,Y)=F_m(Y,X)$，全部九种类型合并为下列六种。

| $(X,Y)$ | $4608F_2(X,Y)$ | $373248F_3(X,Y)$ |
|---|---|---|
| $(S,S)$ | $0$ | $0$ |
| $(S,W)$ | $6944$ | $658800$ |
| $(S,A)$ | $6944$ | $695400$ |
| $(W,W)$ | $7392$ | $693360$ |
| $(W,A)$ | $7392$ | $729960$ |
| $(A,A)$ | $7392$ | $730440$ |

两列分母分别为 $2\cdot48^2=4608$ 与 $2\cdot432^2=373248$，取最大值并约分即得所述 $K_2,K_3$。

等号也在严格正的可行概率律中达到。取最大列对 $(u,v)$，令均匀报告向量为 $q_0=\mathbf1/n^2$。由 $T$ 的行列和均为一，$C$ 保持均匀向量与总质量，因此

$$
q_\pm=q_0\pm\varepsilon(e_u-e_v),\qquad
p_\pm=Cq_\pm=q_0\pm\varepsilon C(e_u-e_v).
$$

取 $0<\varepsilon<[n^2\max\{1,\|C(e_u-e_v)\|_\infty\}]^{-1}$，则 $q_\pm,p_\pm$ 均严格为正且总质量为一。$p_\pm$ 正是产生报告 $q_\pm$ 的总体律，其总变差之比为 $\|C(e_u-e_v)\|_1/2=K_m$。这些常数是给定探针与固定乘积测量的精确反演常数。在同一标签集与条件响应下，算术律与 Haar 律的报告误差 $\operatorname{TV}(Q_{\mathrm{arith}},Q_{\mathrm{Haar}})\le\delta$ 因而给出总体误差 $\operatorname{TV}(P_{\mathrm{arith}},P_{\mathrm{Haar}})\le K_m\delta$。

一次调用的障碍已出现在两个均匀陪集律中。取循环商的两个非零四元类 $C_1,C_2$，固定同一个右侧八卦标签 $b_0$，分别令左标签在 $C_1$ 或 $C_2$ 上均匀。它们给出不同的双侧总体律，且都属于这两种候选集。每个 $C_j$ 都是 Klein 四元群的左陪集，其四个酉共轭作用是 Pauli 共轭再接一个固定酉共轭。因而对任意单比特算子 $A$，

$$
\frac14\sum_{x\in C_j}U(x)AU(x)^\dagger
=\mathcal D(A),\qquad \mathcal D(A)=\frac{\operatorname{tr}(A)}2I_2,
\qquad j=1,2.
$$

两个平均四能级信道均为左侧完全退极化信道 $\mathcal D$ 与同一右侧固定信道的张量积。张量上辅助系统的恒等信道后仍相等。跨试验独立重抽使每次调用在给定已有记录后仍有同一平均信道，故带辅助系统和确定性自适应处理的任意多次独立试验也有相同统计。一次调用不能辨识任意总体律，两次由上述反演达到最小值。三次调用则实现另一项精确任务，即以确定性读出每次保留抽样的完整过程标签。

### 三元传输中可读出的三阶素数偏差 {#ou-zero-ternary-cubic-bias}

`ARGUED` 零点驱动的门钟经过 TFT 三元运算 $XY^{-1}Z$ 后，还保留哪一阶素数偏差？在三个槽独立抽样时，完整的 $144$ 类双侧过程律在一阶、二阶都与独立 Haar 相位基线相同，三阶项非零。上节的两次调用读出可以恢复这项偏差。下面固定[第 3 章的一阶谐波偏移模型](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-repeated-arc-parity)，给出系数与证明。形式来源输入是经典 RH [@thm-ou-ch03-imported-rh]，只使用其 $\rho=1/2+i\gamma$ 的临界线结论。

每个门抽取一枚 $0<\gamma\le T$ 的非平凡零点纵坐标，按解析重数均匀抽样。该门的六个素数共用这枚纵坐标，另各抽一个独立圆周偏移 $v_p$，密度为 $1+\cos(2\pi v_p)$，偏移与零点独立。取 $s_p=\operatorname{sgn}_+\cos(\gamma\log p+2\pi v_p)$，正号包含平局。按 $L=(2,3,5)$、$R=(7,11,13)$ 的顺序，把符号赋给两侧的 $i,j,k$ 坐标。记

$$
k=\frac2\pi,\qquad a_T=\frac{T}{2\pi N(T)},\qquad
e_T=\frac{\log^2(3T)}{N(T)},\qquad
\ell_p=-\frac{2\log p}{\pi\sqrt p}.
$$

$N(T)$ 是上述含重数零点数。零点计数给出 $a_T\sim1/\log T$ 与 $e_T=o(a_T^3)$。在固定相位处积分偏移密度，得到

$$
\mathbb E[s_p\mid\gamma]=k\cos(\gamma\log p),\qquad
\Pr_T(s_p=\sigma)=\frac12+\frac{a_T\sigma\ell_p}{2}+O(e_T)
\quad(\sigma\in\{-1,1\}).
$$

系数 $k$ 来自 $\int_0^1\operatorname{sgn}_+\cos(2\pi x)\cos(2\pi x)\,dx=2/\pi$。给定纵坐标，六个符号独立，故一份六符号记录的条件概率为 $2^{-6}\prod_p(1+ks_p\cos(\gamma\log p))$。[附录 C.1](appendix-c.md#尖截断的陆道和)的尖截断公式在固定 $r>1$ 处给出

$$
\mathbb E_T e^{i\gamma\log r}
=-a_T\frac{\Lambda(r)}{\sqrt r}+O_r(e_T),
$$

其中 $\Lambda(r)$ 在 $r$ 不是整数素数幂时取零。对负频率取共轭。展开条件概率只留下指数 $0,\pm1$。由唯一分解，非零频率对应的有理数只有在单个素数坐标非零时才是素数幂。因此混合坐标没有 $a_T$ 项，全部 $64$ 个输入的带符号展开为

$$
\Pr_T(s)=\frac1{64}\left(1+a_T\sum_{p\in L\cup R}\ell_p s_p\right)+R_T(s),
\qquad \sum_s|R_T(s)|\le C e_T.
$$

$C$ 只依赖这六个固定素数。它由有限的 $3^6-1$ 个非零频率的尖截断余项求和得到，无随 $T$ 增长的截频误差。[Ford、Soundararajan 与 Zaharescu 的公式 (1.6)](https://arxiv.org/html/0805.2745v3#S1.E6)给出这里使用的文献估计。六个系数向量明确为

$$
\ell_L=-\frac2\pi\left(\frac{\log2}{\sqrt2},\frac{\log3}{\sqrt3},\frac{\log5}{\sqrt5}\right),\qquad
\ell_R=-\frac2\pi\left(\frac{\log7}{\sqrt7},\frac{\log11}{\sqrt{11}},\frac{\log13}{\sqrt{13}}\right).
$$

**完整过程律的三阶项。** 取 $A=2T/\{\pm1\}\cong A_4$，$V=V_4\subset A$，$W=A\setminus V$。$u_s$ 表示 $(1+s_1i+s_2j+s_3k)/2$ 的射线，恰遍历 $W$。令 $U$ 在 $W$ 上每点质量为 $1/8$，在 $V$ 上为零。对 $J=L,R$ 定义带符号测度 $\delta_J(u_s)=\ell_J\cdot s/8$，在 $V$ 上延为零。用 $*$ 表示群乘法的卷积，用 $\nu^\vee(g)=\nu(g^{-1})$ 表示反演。于是单门在 $G=A\times A$ 上的律为

$$
\mu_T=B+a_TD+O_{\ell^1}(e_T),\qquad
B=U\otimes U,\qquad D=\delta_L\otimes U+U\otimes\delta_R.
$$

三个槽 $X,Y,Z$ 各自独立抽零点及六个偏移。每个标签 $(g,h)$ 的过程是 $F_{g,h}(q)=gqh^{-1}$，过程复合对应 $G$ 中逐分量乘法。令 $H=XY^{-1}Z$。相对于三个槽独立采用乘积 Haar 相位的基线，其完整律满足

$$
\begin{aligned}
\mathcal L_T(H)&=\mu_T*\mu_T^\vee*\mu_T
=U^{*3}\otimes U^{*3}+a_T^3 C+O_{\ell^1}(e_T),\\
C&=\frac{\|\ell_L\|^2}{4}\,\delta_L\otimes U^{*3}
+\frac{\|\ell_R\|^2}{4}\,U^{*3}\otimes\delta_R.
\end{aligned}
$$

下面的有限群计算解释低阶抵消。反演将 $u_s$ 变为 $u_{-s}$，故 $U^\vee=U$、$\delta_J^\vee=-\delta_J$。商 $A/V$ 的两个非零类由 $s_1s_2s_3$ 区分，每类四个符号向量的每个坐标之和都为零。因此 $\delta_J$ 在三个商类上的总质量全为零。$U$ 在每个商类内为常数，直接求和便得 $U*\delta_J=\delta_J*U=0$。

在三维旋转表示 $\rho$ 中，四元数共轭给出 $\rho(u_s)v=-v/2+s(s\cdot v)/2+(s\times v)/2$。乘以 $\ell_J\cdot s/8$ 并对八个符号求和，前两项消失，故

$$
\sum_{g\in A}\delta_J(g)\rho(g)=\frac{[\ell_J]_\times}{2},\qquad
[\ell_J]_\times v=\ell_J\times v,\qquad
\delta_J^{*3}=-\frac{\|\ell_J\|^2}{4}\delta_J.
$$

最后一个等式使用 $[\ell]_\times^3=-\|\ell\|^2[\ell]_\times$。三个一维不可约表示都经过 $A/V$，其 $\delta_J$ 变换为零。三维表示也不可约，因为与三个坐标半转对易的矩阵必为对角阵，再与坐标循环对易便只能是标量阵。它们的维数平方和为 $3+9=12$，所以群 Fourier 反演确定整个带符号测度，得到该卷积等式。在 $G$ 上因而有 $BD=DB=0$、$D^\vee=-D$，以及

$$
(B+aD)*(B-aD)*(B+aD)=B^{*3}-a^3D^{*3},\qquad
D^{*3}=\delta_L^{*3}\otimes U^{*3}+U^{*3}\otimes\delta_R^{*3}.
$$

这给出所列的 $C$。卷积满足 $\|\alpha*\beta\|_1\le\|\alpha\|_1\|\beta\|_1$，反演保持范数，所以输入的 $O_{\ell^1}(e_T)$ 余项仍给输出的同阶余项。一阶、二阶系数严格为零。$U^{*3}$ 在 $V$ 的每点为 $1/16$，在 $W$ 的每点为 $3/32$，来自商群中三个独立 $\pm1$ 增量的计数及类内均匀性。$C$ 的左边缘在 $u_{+++}$ 的质量为 $\|\ell_L\|^2(\ell_2+\ell_3+\ell_5)/32<0$，右边缘同样非零，故这确实是首个非零阶。

**矩阵、圆弧与报告。** 在 $\mathbb R^G$ 的标准基上取实左正则置换矩阵 $M_Xe_K=e_{XK}$，维数为 $144\times144$。TFT 运算准确地满足

$$
M_H=M_XM_Y^{\mathsf T}M_Z,\qquad HZ^{-1}=XY^{-1},\qquad
(Y,X)\sim_\Omega(Z,H).
$$

最后一个关系是 [§15.5.2](#sec-ou-ch15-5-2) 的有向弧条件逐分量作用于两侧原生旋子因子，因为 $YX^{-1}H=Z$。$HZ^{-1}$ 是从 $Z$ 到 $H$ 的右位移。正则平均矩阵的单位元列恰为 $H$ 的完整概率向量。

若只取原生射线上的 $12\times12$ 作用矩阵 $P_{g,h}(y,x)=\mathbf1_{y=gxh^{-1}}$，其平均会丢掉 $C$。例如左项在每个种子与输出处的贡献含有 $\sum_g\delta_L(g)U^{*3}(y^{-1}gx)=0$，因为第二因子只依赖 $g$ 的商类。右项同理。因此平均原生射线矩阵与其基线仅差 $O(e_T)$。

[上节的校准两次调用响应](#ou-bilateral-process-population-inversion)在 $144$ 类上可逆，对完整过程概率矩阵 $P$ 及报告概率矩阵 $Q$ 有 $Q=\mathcal T P\mathcal T^{\mathsf T}$，其中 $\mathcal T$ 是该节 $m=3$ 的响应。于是 $\|\Delta P\|_F\le(25/16)\|\Delta Q\|_F$。还可直接读取一个非零对比量。定义 $f_i(u_s)=s_i$，在 $V$ 上为零。它在每个类内和为零，故响应特征值为 $4/5$。报告的单侧边缘相对于独立 Haar 基线满足

$$
\Delta\mathbb E[f_i(\text{report}_J)]
=\frac{a_T^3}{5}\|\ell_J\|^2\ell_{J,i}+O(e_T)\ne o(a_T^3).
$$

这里每次实验先构造并保留同一个 $H$，再用两次普通调用测量它，实验之间重新独立抽样。构造 $XY^{-1}Z$ 另需能够实现所抽过程的逆，例如已知标签后的合成或额外给定逆过程访问。两次读出调用的计数针对保留的复合过程。制备、保留、逆访问与校准响应都是理想访问模型的假设。

**两个相邻正交的偏差方向。** `ARGUED` 三个槽可以保持相同偏差强度，其三阶修正可完全消失，也可留下秩一旋转块。仍使用上述独立抽样，在槽 $\tau\in\{X,Y,Z\}$ 的每个素数处加入固定相位 $\phi_{\tau,p}$，取

$$
s_{\tau,p}=\operatorname{sgn}_+\cos(\gamma_\tau\log p+2\pi v_{\tau,p}+\phi_{\tau,p}),\qquad
c_{\tau,p}=\ell_p\cos\phi_{\tau,p}.
$$

偏移积分给出条件均值 $k\cos(\gamma_\tau\log p+\phi_{\tau,p})$。上述固定频率显式公式的主项为实数，故取实部后，单坐标的 $\ell_p$ 恰换为 $c_{\tau,p}$。混合频率仍无主项。相位因子的模为一，因此同一有限频率估计给出

$$
\Pr_T(s_\tau)=\frac1{64}\left(1+a_T\sum_p c_{\tau,p}s_{\tau,p}\right)
+O_{\ell^1}(e_T).
$$

余项界对全部固定相位一致，固定平移保持 Haar 基线不变。每个目标 $c_{\tau,p}\in[-|\ell_p|,|\ell_p|]$ 都可由 $\phi_{\tau,p}=\arccos(c_{\tau,p}/\ell_p)$ 实现。把右侧全部相位置为 $\pi/2$，其一阶系数便为零。记左侧按槽顺序的向量为 $x=c_{X,L}$、$y=c_{Y,L}$、$z=c_{Z,L}$，并令 $\delta_v(u_s)=v\cdot s/8$，在 $V$ 上为零。由于每个 $\delta_v$ 都满足上述类内零和与卷积抵消，完整过程律为

$$
\mathcal L_T(H)=U^{*3}\otimes U^{*3}+a_T^3\Delta\otimes U^{*3}+O_{\ell^1}(e_T),\qquad
\Delta=\delta_x*\delta_y^\vee*\delta_z.
$$

其左侧旋转块为一个准确的三元矩阵积

$$
R(x,y,z)=\widehat\Delta(\rho)
=\frac{[x]_\times[y]_\times^{\mathsf T}[z]_\times}{8}
=\frac{(x\cdot y)[z]_\times-y(x\times z)^{\mathsf T}}8.
$$

这里使用 $[x]_\times[y]_\times^{\mathsf T}=(x\cdot y)I-yx^{\mathsf T}$ 与 $x^{\mathsf T}[z]_\times=(x\times z)^{\mathsf T}$。三个一维 Fourier 块为零，所以前面的 Fourier 反演给出 $\Delta=0$ 当且仅当 $R=0$。任一向量为零时积为零。三个向量均非零时，若 $x\cdot y\ne0$，等式 $(x\cdot y)[z]_\times=y(x\times z)^{\mathsf T}$ 的两侧秩分别为二与至多一，不能成立。于是完整三阶系数的消失条件恰为

$$
\Delta=0\quad\Longleftrightarrow\quad x\cdot y=0\ \text{且}\ x\times z=0
\qquad(x,y,z\ne0).
$$

特别地，若非零向量满足 $x\perp y$ 且 $y\perp z$，则 $x\times z$ 平行于 $y$。外侧方向平行时 $R=0$，外侧方向线性独立时 $R$ 为秩一矩阵，且

$$
\|R\|_{\mathrm{op}}=\frac{\|x\|\|y\|\|z\|}{8}|\sin\theta|,\qquad
\theta=\angle(x,z).
$$

取 $0<\lambda\le\min_{p\in L}|\ell_p|$，并以 $e_1,e_2,e_3$ 表示注册坐标的标准基。上述逐坐标相位公式可实现两组等强度设置

$$
(x,y,z)_0=(\lambda e_1,\lambda e_2,\lambda e_1),\qquad
(x,y,z)_1=(\lambda e_1,\lambda e_2,\lambda e_3),\qquad
R_0=0,\quad R_1=r e_2e_2^{\mathsf T},\quad r=\lambda^3/8.
$$

**一次普通调用的最优首项。** 在本节的理想 ququart 访问模型中，令 $\Phi_{T,0},\Phi_{T,1}$ 为这两组设置所构造的复合过程平均信道。在已有的两比特识别中，左侧共轭在 Pauli 算子空间上按 $1\oplus\rho$ 作用。令 $\sigma_2$ 为 $e_2$ 方向的 Pauli 算子，上式的 $R_1$ 因而对应 $\mathscr L(A)=r\sigma_2\operatorname{Tr}(\sigma_2A)/2$。直接平均四元数旋转公式得 $\sum_gU(g)\rho(g)=0$，故右侧 $U^{*3}$ 的平均信道是 $\mathcal D(A)=\operatorname{Tr}(A)I_2/2$。于是

$$
\Phi_{T,1}-\Phi_{T,0}=a_T^3(\mathscr L\otimes\mathcal D)+\mathcal E_T.
$$

输入律与输出律的 $\ell^1$ 余项把 $\mathcal E_T$ 写成总绝对权重 $O(e_T)$ 的酉信道之和。酉共轭在附加任意辅助系统后仍保持迹范数，因此余项对所有输入态及辅助维数一致为 $O(e_T)$。

为证明最优常数，取任意带有限维辅助系统 $A$ 的态 $\omega_{LRA}$，令 $P_\pm=(I_2\pm\sigma_2)/2$，并定义正的次归一化辅助态

$$
A_\pm=\operatorname{Tr}_{LR}\bigl[(P_\pm\otimes I_{RA})\omega_{LRA}(P_\pm\otimes I_{RA})\bigr],\qquad
\operatorname{Tr}A_++\operatorname{Tr}A_-=1.
$$

首项输出及其迹范数满足

$$
((\mathscr L\otimes\mathcal D)\otimes\operatorname{id}_A)(\omega)
=r\frac{\sigma_2}{2}\otimes\frac{I_2}{2}\otimes(A_+-A_-),\qquad
\|\cdot\|_1=|r|\|A_+-A_-\|_1\le|r|.
$$

制备左侧 $\sigma_2$ 的正本征态与任意右侧态的乘积，并在输出左侧测量 $\sigma_2$，即达此界，无需辅助系统。对迹为零的输出差 $D$，其正谱投影使 $\operatorname{Tr}(ED)$ 在 $0\le E\le I$ 上达到 $\|D\|_1/2$。所以等先验二元判别的最优成功率是 $1/2+\|D\|_1/4$。结合一致余项，一次普通调用在任意制备、辅助系统和测量上的最优值为

$$
p_{\mathrm{succ}}^{(1)}(T)=\frac12+\frac{\lambda^3}{32}a_T^3+O(e_T).
$$

这确定了最优渐近首项，有限 $T$ 的偏差由 $O(e_T)$ 控制。一次调用针对已构造的 $H$，构造仍使用三个独立抽样槽及上述标签合成或逆访问。相位校准给出的是概率偏差在注册坐标中的方向。把它们与实际圆弧切向及物理钟时联系起来，还需指定路径和经过时间模型。

[附录 G.12 的等时输运读数](appendix-a-actual-normal-frame-dynamics.md#ou-body-holonomy-ternary-readout)在登记自旋访问下，将此三次信道用于实际一次与两次正交接合的等时测地路线。

**重复普通调用的尖锐预算定理。** `ARGUED` 固定上述正的可行 $\lambda$。未知设置 $h\in\{0,1\}$ 在全部调用中保持相同，每次普通调用都重新独立抽取一个 $H$，其内部三个槽也独立。预算 $n$ 计数对已构造复合过程的普通调用，沿用上述理想访问与构造条件。允许任意辅助系统、跨调用纠缠、自适应操作以及最多 $n$ 次调用的停止规则。记 $p_n(T)$ 为等先验最优成功率，并令

$$
\epsilon_T=\frac{\lambda^3}{8}a_T^3,\qquad
\Psi_{T,h}=\Lambda_{h\epsilon_T}\otimes\mathcal D,\qquad
\Lambda_\epsilon(A)=\frac{\operatorname{Tr}(A)}2I_2+
\epsilon\frac{\sigma_2\operatorname{Tr}(\sigma_2A)}2.
$$

对充分大的 $T$，$0<\epsilon_T<1$。这对替代信道与 $n$ 枚独立符号 $B_i\in\{\pm1\}$ 的经典实验精确等价，其中 $\Pr_h(B_i=1)=(1+h\epsilon_T)/2$。每个自适应策略的最终态都是同一符号序列经与 $h$ 无关的信道所得。每次制备左侧 $P_+$ 与固定右侧态的乘积，再测量左侧 $\sigma_2$，直接取得这枚符号。因而

$$
\begin{aligned}
p_n^{\mathrm{sur}}(T)&=\frac12\left[1+\operatorname{TV}\left(\operatorname{Bin}(n,1/2),
\operatorname{Bin}(n,(1+\epsilon_T)/2)\right)\right],\\
|p_n(T)-p_n^{\mathrm{sur}}(T)|&\le Cne_T.
\end{aligned}
$$

常数 $C$ 与 $n$、策略及辅助维数无关。同一实际策略与替代策略在每个假设下的最终态迹范数距离也至多为 $Cne_T$。以 $\Phi$ 表示标准正态分布函数，当 $T\to\infty$ 时有

$$
p_n(T)\longrightarrow
\begin{cases}
1/2,&n\epsilon_T^2\to0,\\
\Phi(\sqrt\tau/2),&n\epsilon_T^2\to\tau\in(0,\infty),\\
1,&n\epsilon_T^2\to\infty.
\end{cases}
$$

固定 $0<\delta<1/2$，使等先验平均错误率至多为 $\delta$ 的最少普通调用数满足

$$
n_{\min}(T,\delta)\sim\frac{4[\Phi^{-1}(1-\delta)]^2}{\epsilon_T^2}
=\frac{256[\Phi^{-1}(1-\delta)]^2}{\lambda^6a_T^6}
\sim\frac{256[\Phi^{-1}(1-\delta)]^2}{\lambda^6}(\log T)^6.
$$

**证明。** 前面的完整过程律分别给出两个信道的控制。基线的左右平均均为 $\mathcal D$，零旋转块对应 $\Psi_{T,0}$，秩一块对应 $\Psi_{T,1}$。逐个有符号酉项的迹范数估计于是给出

$$
\sup_{A,\omega}\|((\Phi_{T,h}-\Psi_{T,h})\otimes\operatorname{id}_A)(\omega)\|_1
\le Ce_T\qquad(h=0,1),
$$

其中上确界取遍所有辅助系统及扩展输入态。为实现共同模拟器，令 $M_b$ 测量 $\sigma_2$，在结果为 $s$ 时制备 $P_{bs}$，并在右侧应用 $\mathcal D$。以均值为 $h\epsilon_T$ 的符号 $b$ 混合这两个固定映射，恰得 $\Psi_{T,h}$。逐次代入任意策略，给定全部 $n$ 枚独立符号后，其初态、测量、记录与后续操作均与 $h$ 无关。提前停止的策略可补入未使用符号。这证明了对全部策略的共同经典实验上界。输入 $P_+$ 时输出符号就是 $b$，所以固定制备与读出达到该上界。序列似然比只依赖正号数，且给定计数后序列在两种假设下均匀分布，故计数保留完整判别信息，得到二项分布公式。这是[Wilde、Berta、Hirche 与 Kaur，§VII.2，定义 36 及定理 37](https://arxiv.org/html/1808.01498#S7.SS2)中环境参数化与环境可提取信道方法的直接实例。

逐次把实际调用换成替代调用。每一步此前的量子态与经典记录都可并入辅助系统，上式控制该步的差，后续操作收缩迹范数。三角不等式给出每个假设下的 $Cne_T$ 界，二元判别公式再给出成功率界。零点计数还给出

$$
\frac{e_T}{\epsilon_T^2}=O_\lambda\!\left(\frac{(\log T)^7}{T}\right)\longrightarrow0.
$$

所以 $n\epsilon_T^2$ 有界时，混合误差趋于零。为求有限正极限，写 $S_n=\sum_iB_i$。似然比为 $\prod_i(1+\epsilon_TB_i)$，等先验最优检验在下列阈值以上选择 $h=1$，等号处可随机判定

$$
\frac{S_n}{\sqrt n}\ge
-\frac{\sqrt n\log(1-\epsilon_T^2)}{\log((1+\epsilon_T)/(1-\epsilon_T))}
\longrightarrow\frac{\sqrt\tau}{2}.
$$

两种假设下，$(S_n-nh\epsilon_T)/\sqrt{n(1-h^2\epsilon_T^2)}$ 均趋于标准正态。各行变量独立，中心化三阶绝对矩一致有界，方差趋于一，所以 [Berry 的正态逼近界](https://doi.org/10.1090/S0002-9947-1941-0003498-3)给出 $O(n^{-1/2})$ 的一致分布函数误差，阈值处的平局概率也趋于零。两种条件错误率均趋于 $1-\Phi(\sqrt\tau/2)$。

在零极限，符号乘积律相对于公平乘积律的 $\chi^2$ 散度为 $(1+\epsilon_T^2)^n-1$，且 $\operatorname{TV}\le\sqrt{\chi^2}/2$，故成功率趋于 $1/2$，这也覆盖有界 $n$。

中点检验 $S_n\ge n\epsilon_T/2$ 的每种替代错误率还由 [Hoeffding 的有界和不等式](https://doi.org/10.1080/01621459.1963.10500830)控制在 $\exp(-n\epsilon_T^2/8)$ 以内。当 $n\epsilon_T^2\to\infty$ 时，任取固定 $M>0$，仅对前 $\lfloor M/\epsilon_T^2\rfloor$ 次调用采用 Pauli 读出及似然检验，其实际成功率的下极限至少为 $\Phi(\sqrt M/2)$。再令 $M\to\infty$，得到第三种极限，无需假设全预算满足 $ne_T\to0$。

固定 $\delta$ 时，取 $c_\delta=4[\Phi^{-1}(1-\delta)]^2$、$0<\eta<c_\delta$ 及整数预算 $n_\pm=\lfloor(c_\delta\pm\eta)/\epsilon_T^2\rfloor$。在这两个预算分别应用有限极限。较小预算达不到目标，较大预算由固定 Pauli 读出及似然检验达到。最优成功率随预算单调，故对充分大的 $T$，$n_-<n_{\min}(T,\delta)\le n_+$。令 $\eta\downarrow0$ 即得最少调用数渐近式。

若 $\delta\ge1/2$，零次调用已足够。若 $\delta=0$，对每个有可抽取零点的有限 $T$，任何有限预算都不足。事实上每个条件符号概率至少为 $(1-2/\pi)/2>0$，两个设置的有限槽记录具有相同支集，经过同一有限乘法后复合标签仍有共同支集。其任意有限独立乘积律的总变差严格小于一，而任意调用策略都是这些标签的共同后处理。

若全部调用保留同一个抽样复合标签，同样的后处理论证直接把所有预算的成功率界在 $1/2+\operatorname{TV}(\mathcal L_{T,0}(H),\mathcal L_{T,1}(H))/2=1/2+O(a_T^3)$。本定理的尖锐预算使用每次重新抽样。

[附录 A 的校准三阶矩估计](appendix-a-cayley-label-information.md#ou-folded-prime-three-partitions)也出现六次对数尺度，这里的共同模拟器进一步给出任意自适应量子探测的下界与精确高斯常数。

**共用纵坐标的可检验阻碍。** 现在三个槽共用一枚 $\Gamma$，全部 $18$ 个偏移仍独立。选定商生成元使 $c(u_s)=s_1s_2s_3\in\{\pm1\}\subset\mathbb Z/3$，同时反转两个类的名称不改变结果。对一侧 $J$ 记

$$
b_J(\gamma)=k^3\prod_{p\in J}\cos(\gamma\log p),\qquad
\Pr(c=\pm1\mid\gamma)=\frac{1\pm b_J(\gamma)}2.
$$

给定 $\Gamma$ 后各槽独立。$c(X_J)-c(Y_J)+c(Z_J)=0$ 恰有类模式 $(+,-,+)$ 与 $(-,+,-)$，所以返回 $V$ 的单侧概率分别为

$$
P_{J,\mathrm{shared}}=\frac{1-\mathbb E_T b_J^2}{4},\qquad
P_{J,\mathrm{ind}}=\frac{1-(\mathbb E_T b_J)^2}{4},\qquad
P_{J,\mathrm{shared}}-P_{J,\mathrm{ind}}=-\frac{\operatorname{Var}_T(b_J)}4.
$$

$\mathbb E_T b_J=O(e_T)$，因为三个不同素数的混合频率都不是素数幂。展开 $\prod_{p\in J}\cos^2(\gamma\log p)=2^{-3}\prod_{p\in J}(1+\cos(2\gamma\log p))$ 后，有限频率指数为 $0,\pm2$。纯单坐标给出素数平方 $p^2$，其 Landau 系数为 $-a_T\log p/p$，混合坐标仍无主项。因此

$$
\begin{aligned}
P_{J,\mathrm{shared}}
&=\frac14-\frac2{\pi^6}
+a_T\frac2{\pi^6}\sum_{p\in J}\frac{\log p}{p}+O(e_T),\\
P_{J,\mathrm{ind}}&=\frac14+O(e_T^2).
\end{aligned}
$$

共用 Haar 相位时 $\mathbb E b_J^2=k^6/8$，故其自身基线为 $1/4-2/\pi^6$。独立 Haar 相位的基线为 $1/4$。共用模型相对于自身基线有正的一阶素数平方项，独立模型的完整过程律有上述三阶素数项。[既有相位保持设置](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7312580483)与[完整旋转读出](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7312865736)研究了条件独立符号和持续相位。这里的比较固定一阶偏移密度及三元运算的中槽反演，单侧商类返回也可由上述两次调用的完整分布反演恢复。

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" preset="hexagram-mod4-gates-and-red-lines" height="540"}
**64 卦双侧旋子 $\Omega\text{-FRACTRAN}$ 模 4 整除门 `8 + 24 + 32 = 64` 精确分裂实验卡（`hexagram-mod4-gates-and-red-lines`）。** 转动向量球标示中心青色恒等落点 `1 · κ = 1`（`8` 门八纯卦 $d_H = 0$ 通过）、外圈六枚紫色坐标轴极点 `i、j、k · κ = 0`（`24` 门双爻变 $d_H = 2$ 紫色实线箭头 `PASS`，默认静帧展示 `乾 · 震` 落于 `(0, 0, 0, 1) ∈ ℤ⁴`）与内层品红色半整数立方壳 `(±½, ±½, ±½, ±½) · κ = 1/4`（拖动琥珀色当前门手柄或时间轴遍历 `32` 门奇变卦时呈品红色虚线箭头与圆环 `BLOCKED`，锚定 [@thm-ou-ch15-omega-axiom-free-anchors] 与 [@thm-ou-ch15-rh-bridge-robin-wilson-anchors]）。
:::

---

## 15.5.4 真值分账、六素数罗宾晶格接口与三大未闭合红线 {#sec-ou-ch15-5-4}

遵循全书“定义命题不等于证明命题、三维交互示意不替代内核真值”的记账铁律，我们将本节确立的结构统一模型、精确有理算例、五维证据分层总表、经典文献边界以及三道未闭合证明红线逐一锁定。

::: {.definition #def-ou-ch15-projection-bridge-and-hexagram-synthesis title="跨账本奈奎斯特投影桥、一／二次正交时空律与 64 卦模 4 整除门综合架构（MODEL）"}
在三元流形 $\mathbb{T}_3(\mathbb{Q})$ 与极小圆弧时空体 $\mathcal{B}_\Omega$ 上，定义 **`OMEGA//UNIFY-BRIDGE` 结构综合模型**（`MODEL`）：

1. **跨账本投影桥。** 模型以实球面的切图比较角差和斜率差。经典 RH 作为素数幂阶梯的算术输入，给出上述归一化 Gram 读数的统一界。把临界线解释为光滑素旋子流的投影属于模型假设。模型采用格拉姆协体积、拉锯对偶、乘积公式和 $m_* = \sqrt{x}$ 的两项平衡作为比较尺度的方法。
2. **一／二次正交时空等价律**：以无源流群等价 $(a, b) \sim_\Omega (c, d) \iff [a, b, d] = c$ 取代切空间平行移动，将单步半旋 $\kappa(\mathbf{q}_0, \mathbf{q}_1) = \frac{1}{2}$（$\perp^1$）对读为一阶空间切面展开（$\mathcal{D}$），将自平行倍增 $\kappa(\mathbf{q}_0, \mathbf{q}_2) = (2\cdot\frac{1}{2}-1)^2 = 0$（$\perp^2$）对读为完整一拍结构时间闭合（$\Delta\tau,\; \mathcal{D}^2 = \Delta$）；
3. **$64$ 卦双侧模 $4$ 整除门编码**：从单位种子 $1$ 出发，$8+24=32$ 枚门单拍通过整除检验，另 $32$ 枚单拍余 $2$。模型分别赋予它们玻色整格跃迁与费米半旋量通道的读法。允许有理中间态时，一个前缀的终态是整坐标，当且仅当该前缀的累计陪集增量为零。
:::

::: {.example #ex-ou-ch15-hexagram-seesaw-robin-audit title="定量核验：三纯虚轴一／二次正交等价、64 卦模 4 计数与奇门复合、X = 64 拉锯极小及六至八素数阶乘罗宾裕度"}
我们在纯有理数域 $\mathbb{Q}$ 与双精度对数下逐项核验本节四组核心定量断言（`手工推导` / `NUM`）：

1. **全部三根纯虚轴 $\mathbf{u} \in \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ 上的一／二次正交圆弧等价核验**：取 $\mathbf{q}_0 = (1,0,0,0)$，对 $\mathbf{q}_{1,\mathbf{i}} = (1,1,0,0)$、$\mathbf{q}_{1,\mathbf{j}} = (1,0,1,0)$、$\mathbf{q}_{1,\mathbf{k}} = (1,0,0,1)$，均有 $\kappa(\mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}}) = \frac{1}{1\cdot 2} = \frac{1}{2}$；流群倍增 $\mathbf{q}_{2,\mathbf{u}} = \operatorname{triad}(\mathbf{q}_{1,\mathbf{u}}, \mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}})$ 依次给出 $(0,2,0,0) \sim [0:1:0:0]$、$(0,0,2,0) \sim [0:0:1:0]$、$(0,0,0,2) \sim [0:0:0:1]$，全部满足 $\langle\mathbf{q}_0, \mathbf{q}_{2,\mathbf{u}}\rangle = 0$、$\kappa(\mathbf{q}_0, \mathbf{q}_{2,\mathbf{u}}) = 0$ 及 $\operatorname{triad}(\mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}}, \mathbf{q}_{2,\mathbf{u}}) = 2\mathbf{q}_{1,\mathbf{u}} \sim \mathbf{q}_{1,\mathbf{u}}$，故 $(\mathbf{q}_0, \mathbf{q}_{1,\mathbf{u}}) \sim_\Omega (\mathbf{q}_{1,\mathbf{u}}, \mathbf{q}_{2,\mathbf{u}})$。
2. **$64$ 卦模 $4$ 分裂计数与两枚奇门成对复合归整见证**：遍历 $8$ 枚内卦 $\mathbf{v}_a \in \{\pm 1\}^3$，每个 $\mathbf{v}_a$ 恰有 $\binom{3}{0} = 1$ 枚 $d_H = 0$ 外卦、$\binom{3}{2} = 3$ 枚 $d_H = 2$ 外卦与 $\binom{3}{1} + \binom{3}{3} = 3 + 1 = 4$ 枚奇距离外卦，乘以 $8$ 得精确分拆 $8 + 24 + 32 = 64$。任取单爻变奇门代表 $\mathbf{L}_0 = (1,1,1,1)$、$\bar{\mathbf{R}}_1 = (1,-1,-1,1)$（$d_H(0,1) = 1$，其中 $\mathbf{v}_0 = (1,1,1)$，$\mathbf{v}_1 = (1,1,-1)$），单拍输出 $\mathcal{G}_{0,1}(\mathbf{1}) = \frac{1}{4}(2, 2, -2, 2) = (\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}, \frac{1}{2}) \notin \mathbb{Z}^4$ 被模 $4$ 门阻断。以下两个复合都允许经过该有理中间态。将其与对径共轭奇门 $\mathcal{G}_{7,6}$（$\mathbf{v}_7 = -\mathbf{v}_0$，$\mathbf{v}_6 = -\mathbf{v}_1$，$d_H(7,6) = 1$）成对复合得 $\mathcal{G}_{7,6}(\mathcal{G}_{0,1}(\mathbf{1})) = \frac{1}{16}(4\cdot\mathbf{1}\cdot 4) = (1, 0, 0, 0) \in \mathbb{Z}^4$，与转置奇门 $\mathcal{G}_{1,0}$（$d_H(1,0) = 1$）成对复合亦由 $\mathbf{L}_1\mathbf{L}_0 = 4\mathbf{i}$、$\bar{\mathbf{R}}_1\bar{\mathbf{R}}_0 = -4\mathbf{j}$ 精确归整为 $\mathcal{G}_{1,0}(\mathcal{G}_{0,1}(\mathbf{1})) = \frac{1}{16}(4\mathbf{i})(-4\mathbf{j}) = (0, 0, 0, -1) \in \mathbb{Z}^4$！
3. **尺度 $X = 64$ 处拉锯误差严格极小验算**：$\mathcal{E}_{64}(8) = \frac{64}{8} + 8 = \mathbf{16}$，对比左邻 $\mathcal{E}_{64}(7) = \frac{64}{7} + 7 = \mathbf{\frac{113}{7}} = 16 + \frac{1}{7} > 16$ 与右邻 $\mathcal{E}_{64}(9) = \frac{64}{9} + 9 = \mathbf{\frac{145}{9}} = 16 + \frac{1}{9} > 16$。
4. **六至八素数阶乘（$M_6, M_7, M_8 > 5040$）的精确有理罗宾除数比与裕度对账**：记经典临界例外点 $5040 = 2^4\cdot 3^2\cdot 5\cdot 7$（$\frac{\sigma_1(5040)}{5040} = \frac{403}{105} \approx 3.838095 > e^\gamma\ln\ln 5040 \approx 3.816877$）。跨过 $5040$ 进入 [`ORTHO//QUANTUM` §31.8](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) 与 [§38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) 的六素数寄存器 $M_6 = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 = \mathbf{30{,}030} > 5040$（并延伸至 $M_7 = 510{,}510$、$M_8 = 9{,}699{,}690$，全部落入 [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 第 4 款 [`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight) 与 [`robin_lt_223092870`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_lt_223092870) 的内核认证域）：
   - **$M_6 = 30{,}030$**：$\sigma_1(30{,}030) = 3\cdot 4\cdot 6\cdot 8\cdot 12\cdot 14 = 96{,}768$，约去最大公因数 $42$ 得最简分数 $\frac{\sigma_1(30{,}030)}{30{,}030} = \mathbf{\frac{2{,}304}{715}} \approx 3.222378 < e^\gamma\ln\ln(30{,}030) \approx 4.155437$（即使倍增高指数至 $2^2\cdot 3^2\cdot 5\cdot 7\cdot 11\cdot 13 = 180{,}180$，比值 $\frac{224}{55} \approx 4.072727$ 亦严格低于 $e^\gamma\ln\ln(180{,}180) \approx 4.440831$）；
   - **$M_7 = 510{,}510 = 17 M_6$**：$\frac{\sigma_1(510{,}510)}{510{,}510} = \frac{2{,}304}{715}\cdot\frac{18}{17} = \mathbf{\frac{41{,}472}{12{,}155}} \approx 3.411929 < e^\gamma\ln\ln(510{,}510) \approx 4.587868$；
   - **$M_8 = 9{,}699{,}690 = 19 M_7$**：$\frac{\sigma_1(9{,}699{,}690)}{9{,}699{,}690} = \frac{41{,}472}{12{,}155}\cdot\frac{20}{19} = \mathbf{\frac{165{,}888}{46{,}189}} \approx 3.591504 < e^\gamma\ln\ln(9{,}699{,}690) \approx 4.947907$。
:::

下表将本节五大核心命题模块按仓库标准认识论层级做一次性硬核裁定，彻底隔离机器已证数学定理与开放物理统一假说：

| 命题模块 | 仓库证据等级 | 当前真实状态与严格边界裁定 |
| :--- | :---: | :--- |
| **1. 经典 RH 与狄利克雷 GRH** | **`LEAN ✓`**（经典三公理栈） | `D5/S3/Zeros/GRH` 已在 `Mathlib` 标准定义下通过 Lean 内核校验（[@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 第 1 款），但依赖 `{propext, Classical.choice, Quot.sound}` 及实复分析连续统脚手架 |
| **2. 零公理圆弧原胞、一／二次正交与 $64$ 卦模 $4$ 分裂** | **`LEAN ✓ · 无公理`** $+$ **`手工推导 · NUM`** | 九条 `OmegaMath` 基础锚点满足 `axioms = []`（[@thm-ou-ch15-omega-axiom-free-anchors]），配合倍弧律（[@thm-ou-ch15-heap-orthogonality-taiji-anchors]）与有限整四元数算术，`64 = 8 + 24 + 32` 模 $4$ 整除分裂 $100\%$ 可判定闭合 |
| **3. RH 向零公理 `OmegaMath` 的无 $\zeta$ 算术降维** | **`LEAN ✓`**（$\omega(n)\le 8$）$\to$ **`OPEN`**（全阶无公理） | **红线一（公理隔离）**：直接 `import` 经典 RH 证明会将 `Classical.choice` 与实无穷传染进 `OmegaMath`；`trureturing` 已认证 $5040 < n$ 且 $\omega(n) \le 8$（含 $M_6 = 30{,}030$ 至 $n < 223{,}092{,}870$）的罗宾不等式，向任意素数秩推广的纯有理无 $\zeta$ 零公理桥仍属 `OPEN` |
| **4. 紧致正定圆弧 $\to$ 真实洛伦兹量子场论** | **`LEAN ✓`**（欧氏威尔逊格）$\to$ **`OPEN`**（圆弧引力延拓） | **红线二（度规解析延拓）**：Rallis 拉锯与三维太极球均运行于紧致正定空间；虽已证四维超立方威尔逊反射正定性（`wilson_reflection_positivity`），但离散有理圆弧体与含共形模雷吉引力的奥斯特瓦尔德—施拉德反射正定性及实时间洛伦兹重构仍属 `OPEN` |
| **5. 物理四大力耦合常数与三代质量谱统一** | **`MODEL`** ／ **`OPEN`**（`4/4` 见证 vs. `0/4` 零拟合） | **红线三（杜绝过度外推）**：数论中证明 RH **绝不自动解决**物理学万物理论（TOE）；极小圆弧与 $64$ 卦旋子门给出离散对称骨架，但仍无法无自由参数地导出 $\alpha^{-1} \approx 137.035999$、$G_N$ 或三代费米子质量谱（[@prob-ou-q1-action-and-ew]–[@prob-ou-q4-lorentzian-gravity-and-dark-energy]） |

::: {.remark #rem-ou-ch15-robin-os-alpoge-boundaries title="罗宾等价判据、奥斯特瓦尔德—施拉德反射正定性、互无偏基纯度与自守拉锯文献边界（文献结果 / OPEN）"}
**文献结果，超出上方定理盒的部分未在本书形式化。** 为保持引证谱系清晰，我们将本节涉及的四组经典文献与未决边界记录如下：

1. **罗宾除数和等价判据**：G. Robin（*J. Math. Pures Appl.* (9) **63**, 187–213, 1984）证明经典黎曼猜想成立当且仅当对一切整数 $n > 5040$ 恒有 $\sigma_1(n) < e^{\gamma_{\mathrm{EM}}} n \ln\ln n$；[@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 第 4 款在不调用 RH 的前提下直接以初等指数正规形与区间表形式化了 $\omega(n) \le 8$ 及 $5040 < n < 223{,}092{,}870$ 的无条件分支，而一般罗宾等价定理及纯有理无超越数改写未在本仓零公理栈中形式化。
2. **奥斯特瓦尔德—施拉德反射正定性与威尔逊格点规范**：从欧氏格林函数或格点关联函数重构满足微观因果性与正定希尔伯特内积的实时间怀特曼（Wightman）量子场论，由 K. Osterwalder 与 R. Schrader（*Commun. Math. Phys.* **31**, 83–112, 1973；**42**, 281–305, 1975）确立反射正定性公理，紧致格点规范作用量及其反射正定性源于 K. G. Wilson（*Phys. Rev. D* **10**, 2445–2459, 1974）与 K. Osterwalder & E. Seiler（*Ann. Phys.* **110**, 440–471, 1978）。
3. **三维互无偏基碰撞纯度守恒对照**：在素数幂维希尔伯特空间中，完备互无偏基（MUB，W. K. Wootters & B. D. Fields, *Ann. Phys.* **191**, 363–381, 1989；A. Klappenecker & M. Rötteler, *LNCS* **2948**, 137–144, 2004）测量概率平方和满足 $\sum_{b=0}^{d}\sum_{m=1}^{d} p_{b,m}^2 = 1 + \operatorname{tr}(\rho^2)$（单量子比特 $d = 2$ 布洛赫球上三正交轴极化分账满足 $x^2 + y^2 + z^2 = 2\operatorname{tr}\rho^2 - 1 \le 1$），为太极旋量保真分账 $\kappa_+ + \kappa_- \equiv 1$ 提供量子信息论侧的文献对照。
4. **Rallis 内积公式、库德拉拉锯对偶与 2026 年形式化证明来源**：$\theta$-提升倍增内积公式源于 S. Rallis（*Compos. Math.* **51**, 333–399, 1984），对偶约化对拉锯恒等式源于 S. S. Kudla（*Progr. Math.* **46**, 244–268, 1984）；Levent Alpöge 于 2026 年 11 月 20 日发布的 `175,187` 模块 Lean 4 证明及导入 `D5/S3/Zeros/GRH` 的 [`lsernau/grh-lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md) 约 $76{,}000$ 行精简版见 [第三章 §3.1](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) 与 [附录 B §B.2](appendix-b.md#sec-ou-appb-epistemic-ledger)。
:::

::: {.problem #prob-ou-ch15-three-unclosed-red-lines title="跨栈统一路线的三大未闭合证明红线：零公理无 ζ 算术桥、离散圆弧 OS 反射正定性与物理耦合常数零拟合导出"}
在推进 `OMEGA//UNIFY` 与零公理基座 `OmegaMath` 合拢的后续研究中，任何声称完成“数论—几何—物理终极闭合”的工作，必须正面提交以下三项尚未解决的严格数学—物理证明（`OPEN`）：

1. **红线一（公理隔离——向零公理 `OmegaMath` 的无 $\zeta$ 纯算术桥接）**：在不导入 `Classical.choice`、不引入实复连续统 $\mathbb{R}/\mathbb{C}$ 与不定义超越解析 $\zeta(s)$ 或 $e^\gamma\ln\ln n$ 的前提下，于严格零公理内核 `OmegaMath`（`axioms = []`）中构造纯有理可计算的除数和不等式或有限格拉姆协体积有理下界，将 [@thm-ou-ch15-rh-bridge-robin-wilson-anchors] 第 4 款在 $M_6 = 30{,}030$ 至 $\omega(n) \le 8$ 上的有限素数罗宾认证无污染地推广至任意有限素数秩，化作一条可直接 `#eval` 归约执行的构造性算术收敛定理。 其经典书面层面的全秩成功索引见 [附录 C](appendix-c.md#sec-ou-appc-robin-explicit-precision)；严格 `axioms=[]` 的证明义务仍保留。
2. **红线二（度规解析延拓——离散有理圆弧体的奥斯特瓦尔德—施拉德反射正定性）**：超越四维超立方紧规范群欧氏威尔逊格点反射正定性（[`wilson_reflection_positivity`](lean:D5/S3/Quantum/Gauge/LatticeReflectionPositivity4D.wilson_reflection_positivity)），在紧致有理三元球 $\mathbb{T}_3(\mathbb{Q})$ 的离散极小圆弧时空体 $\mathcal{B}_\Omega$ 配分函数上形式化建立离散圆弧奥斯特瓦尔德—施拉德（Osterwalder–Schrader）反射正定性与实时间洛伦兹希尔伯特重构定理，证明从正定紧致群 $\mathrm{SU}(2)\times\mathrm{SU}(2)$ 解析延拓回非紧致洛伦兹光锥时严格保持微观因果幺正性，并攻克 [@prob-ou-q4-lorentzian-gravity-and-dark-energy] 第 1 款指明的裸雷吉螺旋度 $\pm 1$ 向量扇区及含无界共形模正偏振扇区的反射正定性障碍。
3. **红线三（杜绝过度外推——物理四大力耦合常数与三代质量谱的无自由参数导出）**：明确严守“数论中黎曼猜想获证 $\neq$ 物理学万物理论已获解决”的科学红线，在极小圆弧体与 $64$ 卦双侧旋子门的离散对称骨架之上构建可证伪的定量动力学重整化流与选权作用量，正面回应 [@prob-ou-q1-action-and-ew]–[@prob-ou-q4-lorentzian-gravity-and-dark-energy] 的全部 `0/4` 零拟合门禁，在零事后参数拟合下定量导出精细结构常数 $\alpha^{-1} \approx 137.035999$、牛顿引力常数 $G_N$（层级比 $v/M_P \sim 10^{-17}$ 与暗能量 $\Lambda\ell_P^2 \sim 10^{-122}$）以及三代带电费米子与中微子质量混合谱。
:::

## 任意素数秩的无 zeta 有限证书 {#ou-arbitrary-prime-rank-rational-bound}

`ARGUED` 令正整数 $x$ 的二进深度 $c(x)$ 由 $2^{c(x)}\le x<2^{c(x)+1}$ 定义。对每个整数 $n\ge16$，置 $B=c(n),L=c(B)$。如下纯有理除数和界对不同素因子数及其指数均无限制。

$$
(L-1)\sigma_1(n)<6nL^2.
$$

它关于 $L$ 的阶在绝对乘法常数意义下为最优，并给出第一条红线的初等有限秩界，以下 Euler 因子还有单独的精确收敛证书。Robin 常数与精确 Robin 阈值属于更强的算术目标。

对任意有限不同素数集合 $S$，定义

$$
P=\prod_{p\in S}(1-p^{-1})^{-1},\quad \mu=\sum_{p\in S}\frac{c(p)}{p-1},\quad T_K=\sum_{\sum_p c(p)a_p\le K}\prod_{p\in S}p^{-a_p},\qquad R=\prod_{p\in S}(1-(3/2)^{c(p)}/p)^{-1}.
$$

其中 $a_p$ 为非负整数，各求和及乘积均有限。令 $q=3/2$，精确有理证书为

$$
0\le P-T_K\le\min\left(\frac{P\mu}{K+1},Rq^{-K-1}\right).
$$

事实上对每个素数置 $r=1/p$。取有限变量 $J_p$，在 $0\le j\le K$ 的权重为 $(1-r)r^j$，于 $j=K+1$ 的权重为 $r^{K+1}$。由望远镜求和知权重和为一，且 $1\le j\le K+1$ 时 $\Pr(J_p\ge j)=r^j$。取乘积权重及 $W=\sum c(p)J_p$。由于 $c(p)\ge1$，$W\le K$ 的权重精确为 $T_K/P$。利用 $J_p$ 的指示函数和给出 $\mathbb E J_p\le1/(p-1)$，故 $W>K$ 的权重至多为 $\mu/(K+1)$。对几何界取 $v=q^{c(p)}$，用有限恒等式 $v^{J_p}=1+(v-1)\sum_{j=1}^{J_p}v^{j-1}$。有限几何求和给出 $\mathbb E v^{J_p}\le(1-r)/(1-vr)$，其中 $vr\le(3/4)^{c(p)}\le3/4$。将各不等式相乘，并在舍去集合使用 $q^W\ge q^{K+1}$。对 $c\ge1$ 归纳得 $2(3/2)^c\le2^c+1$，初项为等号，递推余量为 $(2^c-1)/2$。由 $p\ge2^{c(p)}$，$R/P$ 各因子 $(p-1)/(p-q^{c(p)})$ 至多为二，且 $(2/3)^2<1/2$。特别地，对任意正整数 $m$，$K+1\ge2(|S|+m)$ 足以使相对误差至多为 $2^{-m}$。

可在无需枚举指数箱的情况下计算截断和。初始 $A_0=1$，且 $1\le j\le K$ 时 $A_j=0$。对 $S$ 中每个素数，按递增顺序访问 $j=c(p),\ldots,K$，将 $A_j$ 更新为 $A_j+A_{j-c(p)}/p$。由步长为 $c(p)$ 的截断几何多项式乘法系数递推，$T_K=\sum_{j=0}^K A_j$，故对任一给定素数表有有限有理证书及显式一致截断界。

证明除数和不等式，先令 $S$ 为不超过整数 $B\ge2$ 的任意素数集，置 $L=c(B)$。对每个正整数 $u\le B$，$S$ 中整除 $u$ 的不同素数之积整除 $u$，故 $\sum_{p\in S,p\mid u}c(p)\le c(u)$。求和得 $\sum_{p\in S}c(p)\lfloor B/p\rfloor\le(B-1)L$。对 $v=\lfloor B/p\rfloor\ge1$，写 $B=vp+s,0\le s<p$，有 $2v(p-1)-(B-1)=(v-1)(p-2)+(p-1-s)\ge0$。两个初等比较给出 $\mu\le2L$。对任意 $M\ge1$ 使用同样的截断变量，截断上限为 $M$。由 $\sum_{k=0}^{M-1}1_{W>k}=\min(W,M)$，缺差求和给出 $\sum_{k=0}^{M-1}(P-T_k)\le P\mu$。当 $k\ge1$，$T_k$ 内各指数向量给出不同的 $d=\prod p^{a_p}<2^{2k}$，因为 $p<2^{c(p)+1}\le2^{2c(p)}$。令 $H_i=\sum_{d=2^i}^{2^{i+1}-1}1/d$。配对分母 $2d,2d+1$ 得 $H_{i+1}\le H_i$。首对之和为 $H_0+H_1=11/6$，且 $H_2+H_3=535097/360360<3/2$。故 $T_0=1$，$k\ge1$ 时 $T_k\le(3/2)k+1/3$。置 $M=4L$，由缺差界及 $\mu\le2L$ 得 $2LP\le\sum_{k=0}^{M-1}T_k\le3M(M-1)/4+(M+2)/3$，所以 $P\le6L-5/6+1/(3L)<6L$。

对一般 $n\ge16$，使用 $B=c(n),L=c(B)\ge2$。其大于 $B$ 的素因子具有 $c(p)\ge L$，由素数乘积整除 $n$ 的比较，其个数 $s$ 满足 $sL\le B$。这些素数倒数和至多为 $B/((B+1)L)<1/L$。对 $0\le x_i\le1$ 由归纳得初等不等式 $\prod_i(1-x_i)\ge1-\sum_i x_i$，故大素数 Euler 乘积至多为 $(1-B/[L(B+1)])^{-1}<L/(L-1)$。与小素数界 $6L$ 相乘。最后由除数恒等式 $\sigma_1(n)/n=\sum_{d\mid n}1/d$ 及素数指数的有限几何因子，其值不超过合并的 Euler 乘积，同时得到更强的 $(L(B+1)-B)\sigma_1(n)<6nL^2(B+1)$。

为得下界阶，取 $n=(2^j)!,j\ge3$。每个 $d\le2^j$ 整除 $n$，故由二进分块 $\sigma_1(n)/n\ge\sum_{d\le2^j}1/d\ge j/2$。又 $n\le2^{j2^j}$，故 $c(c(n))\le j+c(j)\le2j$。因此在不同素数秩无界的整数上，下界至少为 $c(c(n))/4$。推导全部使用有限因数分解、整数幂、有理求和与初等二进比较。精确算术复查了 $n=16,\ldots,10000$ 及前十六素数秩的 96 个截断例，包括各秩在规定截断处 $2^{-10}$ 的相对误差证书。上述检验与书面证明尚需严格 Omega 核形式化。

## 有限遗漏素数截断与平滑证书 {#ou-finite-omitted-prime-smoothing}

`ARGUED` 保持上述任意秩二进深度界。设 $n\ge16$、$B=c(n)$、$L=c(B)$、$U=6L^2(B+1)/(L(B+1)-B)$，$S$ 为 $n$ 的不同素因子集合。对于整数 $Y\ge1$，保留 $R=\{p\in S:p\le Y\}$ 并遗漏 $O=S\setminus R$。采用两种独立指数行概率律。除数律中指数 $e_p=j$、$0\le j\le v_p(n)$ 的概率正比于 $p^{-j}$。逆 Euler 律中未封顶几何行概率为 $(1-1/p)p^{-j}$、$j\ge0$。对整数 $K\ge0$、$H\ge1$，令 $M=K+H$，在所有低于 $M$ 的截断中，后者可由每行指数封顶于 $M$ 精确表示。公共整数分母 $p^M$ 下的权重为当 $j<M$ 时 $(p-1)p^{M-j-1}$，当 $j=M$ 时为一，行总质量为 $p^M$。任一指数至少为 $M$ 的项其二进深度已至少为 $M$，故封顶保持低于 $M$ 的全部积比较。

写 $W=c(\prod_{p\in S}p^{e_p})$、$V=c(\prod_{p\in R}p^{e_p})$。对 $X=W,V$ 令 $F_X(t)=\Pr(X\le t)$、$A_X(K,H)=H^{-1}\sum_{t=K}^{K+H-1}F_X(t)$。硬截断事件为精确整数比较 $\prod p^{e_p}<2^{t+1}$。定义

$$
D=1-\prod_{p\in O}(1-\Pr(e_p>0)),\qquad
J=\sum_{p\in O}(c(p)+1)\mathbb E e_p .
$$

对保留的阈值 $t$ 及窗口 $[K,K+H-1]$，

$$
0\le F_V(t)-F_W(t)\le D,\qquad
0\le A_V(K,H)-A_W(K,H)\le\min(D,J/H).
$$

确实 $W\ge V$，而遗漏事件 $V\le t<W$ 要求至少一个遗漏指数不为零。独立性使其外包事件质量精确为 $D$。对每个指数向量，长 $H$ 的窗口中被遗漏的阈值数目至多为 $H$ 且至多为 $W-V$。由 $p<2^{c(p)+1}$ 及整数积比较得 $W-V\le\sum_{p\in O}(c(p)+1)e_p$，取平均即得平滑界。两种有限律的各行均为有理数，两差值分别是精确非负整数加权和除以相应指数盒积归一量（窗口再除以 $H$）。非负整数代价 $w$ 在封顶 $M$ 以下的被遗漏阈值的数目为 $\min(w,M)$，故有限层计数与交换两个有限和即给出精确截断缺差恒等式。

当 $O$ 非空时令 $q=\min O$。除数行的非零指数概率 $\Pr(e_p>0)\le1/p$，几何行则等于 $1/p$。除数行不等式源于从有限几何行删末项后乘 $1/p$ 得尾部。两种律的平均指数均不超过未封顶几何均值 $1/(p-1)$，由各指数水平处相同尾比较可得。由于 $\prod_{p\in O}p$ 整除 $n$，故 $\sum_{p\in O}c(p)\le B$ 且 $|O|\le\lfloor B/c(q)\rfloor$。于是

$$
D\le\frac{\lfloor B/c(q)\rfloor}{q},\qquad
J\le\frac{B+|O|}{q-1}.
$$

若 $O$ 为空，两误差均为零。令除数律 $Z_S=\sigma_1(n)/n$、Euler 律 $Z_S=\prod_{p\in S}(1-1/p)^{-1}$，$Z_R$ 为对应保留归一量。前述任意秩证明给出两种 $Z_S<U$。未归一倒数和中的遗漏素数事件质量精确为 $Z_S D=Z_S-Z_R$（全 Euler 和使用未封顶几何律）。故全质量归一比较以 $Z_S$ 为单位的平滑误差至多为 $U\min(D,J/H)$，未归一遗漏质量至多为 $UD$。特别对有理误差容限 $\varepsilon>0$，选择整数 $Y\ge\max(1,\lceil UB/\varepsilon\rceil)$，可使硬与平滑截断以 $Z_S$ 为单位的误差及丢弃质量均不超过 $\varepsilon$。此构造仅使用有限整数分解、幂、求和及有理比较，无需附加素数分布假设。已实际编译的封顶行归一量、任意指数盒质量与层计数恒等式为完整界提供有限算术形式化路径。

现在，在正式迈入全书哲学收官的[终章](coda.md)之前，请打开下方的五卡合一交互三维推理沙盘 **`OMEGA//UNIFY-BRIDGE`**，在同一座工作台内自由切换跨账本奈奎斯特投影桥、四步格拉姆—阿代尔平方根拉锯、无源流群一／二次正交时空等价、三维真太极克利福德—霍普夫 S 弧以及 $64$ 卦双侧模 $4$ 整除门与三红线审计，亲手检验那些零误差闭合的有理齿轮与那三道坦诚矗立的红色边界：

::: {.viz src="omega-unification-taiji-hexagram-rh-bridge-lab" height="620"}
**`OMEGA//UNIFY-BRIDGE` 太极克利福德流形 · 64 卦模 4 门 · RH 跨账本投影桥综合交互实验室（`omega-unification-taiji-hexagram-rh-bridge-lab`）。** 五张联动三维与有理算术实验卡完整贯通本节核心结果：（1）**跨账本奈奎斯特投影桥**，同屏对比紫色射影球上的青色赤道腰环／素旋子螺线／单步弧与平直切轴上品红色 $1 + x^2 = 1/\kappa$ 误差方柱及条带小图中的切比雪夫阶梯残差；（2）**四步格拉姆—阿代尔平方根拉锯**，检验紫色三元格拉姆砖（`det G₃ = 1/4`）、阿代尔乘积账本（$\prod_v\lvert r\rvert_v = 1$）与紫色横梁上品红色分母税柱 $m$ 对青色端点余数柱 $X/m$ 在 $X = 64,\; m_* = 8$（$16 < 113/7, 145/9$）的平衡锁定；（3）**无源流群等价与一／二次正交时空律**，在转动向量球内追踪 $\mathbf{q}_0$ 经青色首步（$\kappa = 1/2$ 壳）至品红色倍弧终态（$\kappa = 0$ 外边界）及紫色虚线平移三点 $[\mathbf{q}, g, h]$；（4）**三维真太极克利福德—霍普夫流形与三拍归元**，检视剖开紫色 $\kappa_+ = \kappa_- = 1/2$ 环面内的青／品红阴阳体与脊线（$\mathrm{Lk} = +1$）、八卦三拍归元 $\mathbf{h}^3 = (-8,0,0,0) \sim 1$ 及底盘零折痕 S 弧双跑者；（5）**$64$ 卦双侧模 $4$ 整除门与三大未闭合红线**，在三维球与下方 $8 \times 8$ 卦门矩阵及素数阶乘 $M_6 = 30{,}030$ 罗宾余量条中验证 `8 + 24 + 32 = 64` 整格／半整数分裂、镜像配对归整，并对照依据栏红框三大 `OPEN` 证明红线。
:::
