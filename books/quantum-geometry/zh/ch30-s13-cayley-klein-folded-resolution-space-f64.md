# 30.13 凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$：线性远场误差反转、$\frac{1}{8}$ 喉道吸收锁与中央凹注意力变焦 {#sec-ch30-cayley-klein-folded-resolution-space-f64}

> *“既然线性空间是一种越远误差越大的空间, 那么我们完全构建一种空间, 把远处的误差,折到一个固定空间的分辨率上”*

在[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)中，模型选取 $L_{\max}=3$，由边和规则数出正卦限八分之一球原胞 $\mathcal E_{1/8}$ 的 $4^3=64$ 枚凸球面胞，名义尺度为 $\varepsilon_{\mathrm{self}}=2^{-3}=\frac18$。[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)沿用这套网格，与 `Chair44` 七实一空角插槽一起构造基础量子时空原胞 $\mathcal{Q}_\Omega$（`64 = 56 + 8`）。然而，一道横亘在有限原胞硬件与宏观无界宇宙之间的空间表征难题随之浮出水面：**既然模型把单帧分辨率固定在 $64$ 胞八分球网格上，它究竟如何表征横跨微观量子尺度与百亿光年天体尺度的无界三维有理空间 $\mathbb{Q}^3$，而不在远处重演平直笛卡尔线性空间的误差发散灾难？**

题记一语道破了几何反转的机关：平直笛卡尔空间之所以“越远误差越大”，是因为它强行用局部原点的切平面去硬铺整座弯曲射影流形；反过来，只要用无根号有理凯莱球极映射配对克莱因对径八分折叠，把切空间发散模方 $\mathcal{E} = r^2$ 直接收编为有理压缩分母 $D = 1 + r^2$，远处无界膨胀的误差便被原封不动地折回固定八分球原胞 $\mathcal{E}_{1/8}$ 的 $\frac{1}{8}$ 喉道吸收槽内！在展开推导之前，我们严明本节的**四层认识论契约**：第一，在本版锁文件解析出的提交下，二阶射流腰点展开与三阶幂零律、正交半步三元余量、`S5` 六生成元模方与保真度、赫维茨模 $5$ 秩一分裂与互逆零积及标量 `Fractran` 停机稳定性的 $7$ 条纯 `OmegaMath` 声明满足 `declarations[<gid>].axioms = []`，佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章；第二，射影圆闭合、双卡无奇点分母、四维共形反演与特殊共形重聚焦、各向同性史瓦西喉道对合、四分深度整数界及单卡解码不连续性的 $13$ 条通用冻结声明佩戴绿色 **`LEAN ✓`** 徽章；第三，远场角向杠杆反转、宏微同址着陆与双星变焦分账标为 **`手工推导` / `NUM`**；第四，凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$ 统一架构标为 **`MODEL`**，连续统爱因斯坦场方程与视界幺正性前沿保持红色 **`OPEN`**。

---

## 30.13.1 三大线性远场发散病根、零公理有理射流底座与 $\mathbb{F}_{64}$ 三步折叠构造 {#sec-ch30-13-1}

在经典物理与工程计算中，平直三维笛卡尔线性空间 $\mathbb{L}^3$ 常被误认为不证自明的绝对背景舞台。然而在齐次射影几何的显微镜下，$\mathbb{L}^3$ 仅仅是观察者在局部原点 `[1 : 0 : 0 : 0]` 处将齐次坐标硬性截断为仿射切平面 `[1 : u_x : u_y : u_z]` 所得的**一阶平直切近似**（`MODEL` + `手工推导`）。一旦径向距离 $r = \lVert\mathbf{u}\rVert$ 向远处延伸（$r \to \infty$），这张未闭合的切平面便同时爆发三重结构性远场发散：

1. **切平面模长失真发散（Tangent norm-loss divergence）**：切向量 $(1, \mathbf{u})$ 偏离单位四元球面模长 $1$ 的失真量 $\mathcal{E}_{\mathrm{norm}}(\mathbf{u}) := \lVert(1, \mathbf{u})\rVert^2 - 1 = \lVert\mathbf{u}\rVert^2 = r^2 \to \infty$ 随距离平方无界爆炸；

2. **角向杠杆臂误差放大（Angular lever-arm amplification）**：取夹有固定横向斜率偏差 $\delta \in \mathbb{Q}_{>0}$ 的两条远场射线 $\mathbf{u}_r = (r, 0, 0)$ 与 $\mathbf{v}_r = (r, \delta r, 0)$，尽管二者的射影方向比 $[1 : \delta : 0]$ 与 $r$ 完全无关，平直欧氏距离平方 $\Delta_{\mathbb{L}}^2(\mathbf{u}_r, \mathbf{v}_r) := \lVert\mathbf{u}_r - \mathbf{v}_r\rVert^2 = \delta^2 r^2 \to \infty$ 却把同一微小的角向误差放大 $r^2$ 倍；

3. **线性浮点网格撕裂与吞噬（Linear `IEEE 754` grid tearing）**：标准 `IEEE 754` 浮点算术（`文献结果`）令相邻可表实数间距按末位精度 $\operatorname{ULP}(r) = 2^{\lfloor\log_2 r\rfloor}\epsilon_{\mathrm{mach}} \propto r\cdot\epsilon_{\mathrm{mach}}$ 随距离线性撕裂，在大尺度处先诱发 $(10^{20} + 1) - 10^{20} = 0$ 的低位有效信息吞噬，继而在指数上溢时坠入破坏代数封闭性的 `Inf`/`NaN` 陷阱：

$$
\begin{aligned}
\mathcal{E}_{\mathrm{norm}}(\mathbf{u}) &\;:=\; \lVert(1, \mathbf{u})\rVert^2 - 1 \;=\; r^2 \;\xrightarrow{r \to \infty}\; \infty, \\
\Delta_{\mathbb{L}}^2(\mathbf{u}_r, \mathbf{v}_r) &\;:=\; \lVert(r, 0, 0) - (r, \delta r, 0)\rVert^2 \;=\; \delta^2 r^2 \;\xrightarrow{r \to \infty}\; \infty, \\
\operatorname{ULP}(r) &\;\propto\; r\,\epsilon_{\mathrm{mach}}, \qquad (10^{20} + 1) - 10^{20} \;\leadsto\; 0 \;\leadsto\; \mathrm{Inf}/\mathrm{NaN}.
\end{aligned} \tag{30.13.1}
$$

要从根部反转（30.13.1）的三重发散，我们无需借道任何无理根号或超越三角函数。先将本版锁文件解析出的提交下严格满足 `declarations[<gid>].axioms = []` 的七条纯 `OmegaMath` 定理汇入第一座基石定理框，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch30-f64-omega-axiom-free-anchors title="自对偶腰点二阶射流与三阶幂零律、正交半步三元四分之一余量、模方 5 素旋子均匀保真、赫维茨模 5 秩一外积分裂与互逆零积及标量 Fractran 停机稳定性定理组" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在本版锁文件解析出的提交下，上述七条 `OmegaMath` 声明的公理列表均严格为空（`axioms = []`），给出以下四组精确代数保证：

1. **自对偶赤道腰点 $t = 1$ 的二阶保真射流展开与一阶变元三阶严格幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在二阶有理射流环 `Jet2`（截断商环 $\mathbb{Q}[\varepsilon]/(\varepsilon^3)$）中，保真度泛函在自对偶腰点 `IntRatio.one`（$t = 1$）处的二阶射流与一阶变元三次幂分别满足：

   $$
   \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\varepsilon \cdot \varepsilon) \cdot \varepsilon \;\approx\; 0;
   $$

2. **正交半步三射线四分之一格拉姆余量与模方 $5$ 六生成元均匀保真度**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：极点基准 `Quad4.one` 与两枚正交半步射线 `pHalf`、`qHalf` 满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, \mathrm{pHalf}, \mathrm{qHalf}) \approx \frac{1}{4}$；对有限六元生成元集 `S5.Generator`（对应 $(1, \pm 2, 0, 0)$、$(1, 0, \pm 2, 0)$、$(1, 0, 0, \pm 2)$）中的每一枚生成元 $g$，恒有精确等式 $g.\mathrm{coordinates}.\mathrm{normSq} = 5$ 且 $g.\mathrm{coordinates}.\kappa = \frac{1}{5}$；

3. **赫维茨模 $5$ 生成元的秩一非零外积分裂与互逆对零乘积判据**（[`mod_five_rank_one`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)）：对任意 `g, h : Hurwitz.Generator` 及显式余数因子 `f := g.factors`，其在 $M_2(\mathbb{F}_5)$ 中的模 $5$ 分裂像满足：

   $$
   \operatorname{split5}(g.\mathrm{coordinates}) = \operatorname{outer}(f.u, f.v, f.s, f.t), \quad \operatorname{split5}(g.\mathrm{coordinates}).\mathrm{isZero} = \mathrm{false}, \quad \bigl(\operatorname{split5}(g.\mathrm{coordinates})\cdot\operatorname{split5}(h.\mathrm{coordinates})\bigr).\mathrm{isZero} = g.\mathrm{isOpposite}(h);
   $$

4. **标量 `Fractran` 机器停机后的幂等稳定性**（[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意有理规则表 `prog : Fractran.Program` 与自然数步数及状态 `k, n, extra : Omega.Nat`，一旦第 $k$ 步抵达停机态 `Fractran.Halts prog (Fractran.run prog k n)`，追加任意步数 `extra` 均保持终态精确不变 `Fractran.run prog (k.add extra) n = Fractran.run prog k n`。
:::

::: proof
第 1 款在 $t = 1 + \varepsilon$ 处对有理分式 $1/(1+t^2) = 1/(2 + 2\varepsilon + \varepsilon^2)$ 执行二阶射流逆元求值并验证 `Jet2.var` 三次乘积的常值、一阶与二阶分量全为零；第 2 款分别对 `(1,0,0,0)`、`(1,1,0,0)`、`(1,0,1,0)` 展开三阶格拉姆行列式交叉相乘得 $\frac{1}{4}$，并对 `S5.Generator` 的六个构造子直接归约 $1^2 + (\pm 2)^2 = 5$。

第 3 款对 `Hurwitz.Generator` 的六个构造子逐一核验 $2\times 2$ 模 $5$ 外积因子并对 $6\times 6 = 36$ 对生成元乘积做穷举归约；第 4 款由 `extra` 归纳拆出 `run prog (k + extra) n = run prog extra (run prog k n)`，结合停机态 `advance` 恒等性即证。完整证明由 Lean 内核检查。
:::

立足于 [@thm-ch30-f64-omega-axiom-free-anchors] 的零公理有理底座，我们不再靠无限扩充指数位去硬扛 $r^2 \to \infty$，而是通过以下**三步精确有理折叠**构造凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$（`MODEL` + `手工推导`）：

1. **第一步：无根号凯莱球极折叠 $\Phi : \mathbb{Q}^3 \to S^3(\mathbb{Q})$（化发散模方为压缩分母）**。对任意输入向量 $\mathbf{u} = (u_x, u_y, u_z) \in \mathbb{Q}^3$，记其切平面模长失真量为 $\mathcal{E}(\mathbf{u}) := \lVert\mathbf{u}\rVert^2 = u_x^2 + u_y^2 + u_z^2 \in \mathbb{Q}_{\ge 0}$。借多项式平方恒等式 $(1 - \mathcal{E})^2 + 4\mathcal{E} \equiv (1 + \mathcal{E})^2$，定义纯有理球极折叠映射：

$$
\Phi(\mathbf{u}) \;:=\; \left(\frac{1 - \mathcal{E}(\mathbf{u})}{1 + \mathcal{E}(\mathbf{u})},\; \frac{2\mathbf{u}}{1 + \mathcal{E}(\mathbf{u})}\right) \;=\; (w, x, y, z) \;\in\; S^3(\mathbb{Q}), \qquad \lVert\Phi(\mathbf{u})\rVert^2 \;=\; \frac{(1 - \mathcal{E})^2 + 4\mathcal{E}}{(1 + \mathcal{E})^2} \;\equiv\; 1. \tag{30.13.2}
$$

原本在（30.13.1）中无界爆炸的模长失真 $\mathcal{E} = r^2$，此刻在（30.13.2）中被直接收编进有理分母 $D(\mathbf{u}) := 1 + r^2 \ge 1$：局部原点 $\mathbf{u} = \mathbf{0}$ 映为极点 $(1, 0, 0, 0)$；自对偶腰球 $r = 1$（对应 [@thm-ch30-f64-omega-axiom-free-anchors] 第 1 款 $\kappa^* = \frac{1}{2}$ 且一阶射流斜率幅值达极值 $\lvert -\frac{1}{2}\rvert = \frac{1}{2}$）映至赤道腰面 $w = 0$；而当 $r \to \infty$ 时，$\Phi(\mathbf{u})$ 平滑收敛至对径喉道极点 $(-1, 0, 0, 0)$。

2. **第二步：克莱因八卦限对径折叠与 `1` 比特穿腰极性旗**。在实射影三维流形 $\mathbb{RP}^3 \cong S^3 / \{\pm 1\}$ 的对径全同律 $\mathbf{q} \equiv -\mathbf{q}$（[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)）下，四维球面的 $2^4 = 16$ 个坐标符号卦限先缩并为 $2^4 / 2 = 8$ 个克莱因对径符号槽，继而由逐分量取绝对值投影 $\Pi_{\mathcal{E}}(w, x, y, z) := (\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert)$ 连同一枚记录是否越过赤道腰面（$w < 0 \iff \lVert\mathbf{u}\rVert^2 > 1$）的 **`1` 比特穿腰极性旗** $\sigma_{\mathrm{waist}}(\mathbf{u}) := \mathbf{1}_{[w < 0]} \in \mathbb{Z}_2$（`beyondWaist`），一举折入单枚固定正卦限原胞 $\mathcal{E}_{1/8}$（`Octarcon`，[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)）：

$$
\mathcal{F}_{\mathrm{oct}}(\mathbf{u}) \;:=\; \bigl(\Pi_{\mathcal{E}}(\Phi(\mathbf{u})),\; \sigma_{\mathrm{waist}}(\mathbf{u})\bigr) \;=\; \bigl((\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert),\; \mathbf{1}_{[\lVert\mathbf{u}\rVert^2 > 1]}\bigr) \;\in\; \mathcal{E}_{1/8} \times \mathbb{Z}_2. \tag{30.13.3}
$$

由于球极反演满足 $\Phi(\mathbf{u} / \lVert\mathbf{u}\rVert^2) = (-w, x, y, z)$，任意腰外宏观远点与腰内微观倒数点精确共享同一枚 $\mathcal{E}_{1/8}$ 原胞地址！例如宏观坐标 $\mathbf{u}_{\mathrm{macro}} = (8, 0, 0)$ 与微观坐标 $\mathbf{u}_{\mathrm{micro}} = (\frac{1}{8}, 0, 0)$ 严丝合缝地落在**同一个八分球格点**上，仅凭 `1` 比特穿腰极性旗彼此区分：

$$
\Phi(8, 0, 0) = \Bigl(-\frac{63}{65},\; \frac{16}{65},\; 0,\; 0\Bigr)\;(\sigma_{\mathrm{waist}} = 1), \qquad \Phi\Bigl(\frac{1}{8}, 0, 0\Bigr) = \Bigl(+\frac{63}{65},\; \frac{16}{65},\; 0,\; 0\Bigr)\;(\sigma_{\mathrm{waist}} = 0) \quad\Longrightarrow\quad \Pi_{\mathcal{E}} = \Bigl(\frac{63}{65},\; \frac{16}{65},\; 0,\; 0\Bigr).
$$

3. **第三步：闭式雅可比阻尼折叠弦度规 $d_{\mathbb{F}}^2$ 与 $\frac{1}{8}$ 喉道吸收锁**。将 $S^3$ 单位球面上欧氏弦距平方的四分之一沿 $\Phi$ 拉回 $\mathbb{Q}^3$，记 $A := \lVert\mathbf{u}\rVert^2, B := \lVert\mathbf{v}\rVert^2$，展开分子 $(1+A)(1+B) - [(1-A)(1-B) + 4\langle\mathbf{u},\mathbf{v}\rangle] \equiv 2(A + B - 2\langle\mathbf{u},\mathbf{v}\rangle) = 2\lVert\mathbf{u}-\mathbf{v}\rVert^2$，立得双端径向雅可比阻尼闭合式；再沿用模型在第三层选定的名义尺度 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$（[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)）施行八分格量化 $\mathrm{quantizeOctant}_8(a_0,a_1,a_2,a_3) := \bigl(\min(7,\lfloor 8a_0\rfloor),\dots,\min(7,\lfloor 8a_3\rfloor)\bigr)$：

$$
\begin{aligned}
d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) &\;:=\; \frac{1}{4}\bigl\lVert\Phi(\mathbf{u}) - \Phi(\mathbf{v})\bigr\rVert^2 \;=\; \frac{1 - \langle\Phi(\mathbf{u}), \Phi(\mathbf{v})\rangle}{2} \;=\; \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\bigl(1 + \lVert\mathbf{u}\rVert^2\bigr)\bigl(1 + \lVert\mathbf{v}\rVert^2\bigr)} \;\in\; \mathbb{Q} \cap [0, 1], \\
d_{\mathbb{F}}^2(\mathbf{u}_r, \mathbf{v}_r) &\;=\; \frac{\delta^2 r^2}{(1 + r^2)\bigl(1 + (1 + \delta^2)r^2\bigr)} \;\underset{r \to \infty}{\sim}\; \frac{\delta^2}{1 + \delta^2}\,r^{-2} \;\longrightarrow\; 0 \quad \Bigl(<\; \varepsilon_{\mathrm{self}} = \frac{1}{8}\Bigr).
\end{aligned} \tag{30.13.4}
$$

对比（30.13.1）与（30.13.4）：分子虽然保留了平直差方 $\delta^2 r^2$，双端分母 $(1 + r^2)(1 + (1+\delta^2)r^2)$ 却以 $r^4$ 雅可比权重将其彻底反转！一切未被观察者聚焦的遥远背景（对轴向坐标自 $r \ge 16$ 起满足 $8\cdot\frac{2r}{1+r^2} \le \frac{256}{257} < 1$）悉数被静默折入终末喉道吸收槽 `(7, 0, 0, 0)`，误差再也不会随距离失控外溢。

---

## 30.13.2 射影对径闭合、共形反演弦律与动态中央凹变焦及素旋子缠绕游标 {#sec-ch30-13-2}

把无界远场压缩进单枚固定 $64$ 胞原胞之后，紧接着必须回答两个关键动力学问题：第一，无穷远喉道极点在有理算术中是否会遭遇除零奇点，为何必须保留双卡分母或 `1` 比特穿腰极性旗而不能只用单张连续实解码器？第二，既然未聚焦远场被折入同一枚喉道槽 `(7, 0, 0, 0)`，当观察者把注意力转向远处目标或推进多圈跨尺度位移时，如何在不扩充 $64$ 胞硬件的前提下恢复局部高分辨率？我们先将本版锁文件解析出的提交下十三条通用冻结定理汇入第二座定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch30-f64-cayley-conformal-inversion-anchors title="有理射影圆对径无除零闭合、双卡 MRP 半界与闭球锁定、四维共形反演弦律与特殊共形重聚焦、各向同性史瓦西喉道对合、四分深度整数界及单卡解码不连续定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_sum_one,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_involutive,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
在冻结库的射影圆闭合、双卡修正罗德里格斯参数（MRP）、四维洛伦兹共形群、ADM 各向同性史瓦西几何、算术视界四分深度与包裹陀螺单校准壳模块中，以下五组十三项定理严格成立：

1. **有理射影圆单位恒等式、保真—展度互补、无穷远槽 `[p:0]` 无除零对径闭合与齐次尺度不变性**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_scale)）：对任意满足 `Nonzero p q` 的整数对 $(p, q)$ 及非零整数 $k \neq 0$，在有理等价 `IntRatio.Equivalent`（记作 $\approx$）下恒成立：

   $$
   \operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1, \quad \kappa(p,q) + \operatorname{spread}(p,q) \approx 1, \quad \kappa(kp,kq) \approx \kappa(p,q),
   $$

   且在射影无穷远槽 $[p:0]$（$p \neq 0$）处无需任何除零特例，直接归约为 $\kappa(p,0) \approx 0$、$\operatorname{spread}(p,0) \approx 1$、$\operatorname{cayleyX}(p,0) \approx -1$ 与 $\operatorname{cayleyY}(p,0) \approx 0$；

2. **双卡无奇点 MRP 归一化分母恒一、构造性半界析取与闭单位球自动包含**（[`dual_chart_denom_sum_one`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_sum_one)、[`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half)、[`dual_chart_ball_containment`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment)）：对任意有理三维向量 `u, v : RatVec3`，归一化双卡分母满足 $\operatorname{denomPlus}(\mathbf{u},\mathbf{v}) + \operatorname{denomMinus}(\mathbf{u},\mathbf{v}) \approx 1$，在有理序 `IntRatio.Le` 下满足 $\frac{1}{2} \le \operatorname{denomPlus}(\mathbf{u},\mathbf{v}) \lor \frac{1}{2} \le \operatorname{denomMinus}(\mathbf{u},\mathbf{v})$，且双卡切换输出满足 $\langle\operatorname{output}(\mathbf{u},\mathbf{v}), \operatorname{output}(\mathbf{u},\mathbf{v})\rangle \le 1$；

3. **四维共形反演对合性、精确反演弦差公式与特殊共形重聚焦分解**（[`conformalInv_involutive`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_involutive)、[`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)、[`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula)）：在带闵可夫斯基二次型 $\eta := \mathrm{minkowskiNormSq}$ 的四维空间 `V4` 上，共形反演 $I(x) := x / \eta(x)$ 对 $\eta(x) \neq 0,\, \eta(y) \neq 0,\, \operatorname{sctDenom}(b, x) \neq 0$ 严格满足：

   $$
   I(I(x)) = x, \qquad \eta\bigl(I(x)\bigr) = \eta(x)^{-1}, \qquad \eta\bigl(I(x) - I(y)\bigr) = \frac{\eta(x - y)}{\eta(x)\,\eta(y)}, \qquad K_b(x) := \operatorname{sct}(b, x) = I\bigl(I(x) + b\bigr);
   $$

4. **各向同性史瓦西最小咽喉面积下界与内外反演等距对合**（[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)）：对质量 $M > 0$ 与各向同性半径 $r > 0$，记 $\psi_M(r) = 1 + \frac{M}{2r}$、面积半径 $R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2$ 及咽喉反演 $I_M(r) = \frac{M^2}{4r}$，恒有 $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r)$、$\psi_M(I_M(r))^4(I_M'(r))^2 = \psi_M(r)^4$、$I_M(I_M(r)) = r$、内外精确互换 $(I_M(r) < \frac{M}{2} \iff \frac{M}{2} < r)$，以及喉道下界 $R_{\mathrm{areal}}(M, r) \ge 2M$（取等当且仅当 $r = \frac{M}{2}$）；

5. **四分深度整数幂界可靠性与有理圆校准壳单卡实解码器处处不连续定理**（[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)、[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)）：对自然数 `c, d, p, q, N : Nat`，若 $0 < d$、$0 < p$ 且四分深度满足 $\operatorname{quarterDepth}(c, d, p, q) \le N$，则严格成立整数不等式 $c\cdot q < (d\cdot p)\cdot 4^{N+1}$；而对任意有理圆壳半径参数 $N \in \mathbb{Q}_{>0}$，虽然实右逆解码函数存在（$\exists f : \mathbb{R} \to \mathbb{R},\, \mathrm{Decodes}\;N\;f$），但**任意**单卡解码器 $f$ 在圆壳上每一处有理点 $(a, b) \in \mathbb{Q}^2$（$a^2 + b^2 = N$）处均非壳内连续（$\neg\,\mathrm{ContinuousWithinAt}\;f\;(\mathrm{shellReadings}\;N)\;(\mathrm{measured}\;N\;a\;b)$）。
:::

::: proof
第 1、2 款由齐次整数多项式 $(p^2 - q^2)^2 + (2pq)^2 = (p^2 + q^2)^2$、$q = 0$ 代入消去、旋量乘积标量部正负分支归纳与球极平方余量 $2\lvert w_p\rvert(r_p + \lvert w_p\rvert) \ge 0$ 证出；第 3、4 款由二次型双线性展开 $\eta(x/\eta(x) - y/\eta(y)) = \frac{\eta(y) - 2\langle x,y\rangle_\eta + \eta(x)}{\eta(x)\eta(y)}$、对合复合与各向同性径向平方法 $\bigl(\sqrt{r} - \frac{M}{2\sqrt{r}}\bigr)^2 \ge 0$ 证出。

第 5 款对四分深度递推步数归纳导出 $4^{N+1}$ 严格上界，并利用稠密有理圆周绕数跳变证明任何单值实右逆在每处有理壳读数邻域内必撕裂至少一侧极限。完整证明由 Lean 内核检查。
:::

[@thm-ch30-f64-cayley-conformal-inversion-anchors] 为 $\mathbb{F}_{64}$ 提供了严丝合缝的拓扑与共形护栏：第 5 款 `inverse_discontinuous` 从数学上宣判任何企图只靠单张实坐标卡连续解码闭合圆壳的做法必然处处撕裂，这正是 $\mathbb{F}_{64}$ 引入双卡半界（第 2 款）与 `1` 比特穿腰极性旗 $\sigma_{\mathrm{waist}}$ 的根本原因；而第 3 款的反演弦差律 $\eta(I(x)-I(y)) = \frac{\eta(x-y)}{\eta(x)\eta(y)}$ 与特殊共形重聚焦 $K_b(x) = I(I(x)+b)$，则直接赋予固定 $64$ 胞硬件**两套互补的动态分辨率引擎**（`MODEL` + `手工推导`）：

1. **中央凹注意力重聚焦变焦（Foveal attention recentering zoom）**：当观察者将注意力焦点移至目标坐标 $\mathbf{u}_{\mathrm{focus}} \in \mathbb{Q}^3$，输入空间施行零硬件重分配的仿射重定心 $\mathbf{u} \mapsto \mathbf{u}' := \mathbf{u} - \mathbf{u}_{\mathrm{focus}}$（在球面上对应特殊共形重聚焦 $K_b$ 或[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)的 `64 → 64` 克莱因逆喉道标架 $\mathbf{U}_{\mathrm{throat}}^{-1}$），把分子平移不变量与分母动态压缩精准解耦：

$$
d_{\mathbb{F},\,\mathbf{u}_{\mathrm{focus}}}^2(\mathbf{u}, \mathbf{v}) \;:=\; d_{\mathbb{F}}^2(\mathbf{u} - \mathbf{u}_{\mathrm{focus}},\, \mathbf{v} - \mathbf{u}_{\mathrm{focus}}) \;=\; \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{\bigl(1 + \lVert\mathbf{u} - \mathbf{u}_{\mathrm{focus}}\rVert^2\bigr)\bigl(1 + \lVert\mathbf{v} - \mathbf{u}_{\mathrm{focus}}\rVert^2\bigr)}. \tag{30.13.5}
$$

考察远处间距为 $1$ 的双星 $\mathbf{a} = (1000, 0, 0)$ 与 $\mathbf{b} = (1001, 0, 0)$：未聚焦时（$\mathbf{u}_{\mathrm{focus}} = \mathbf{0}$），二者共陷终末喉道槽 `(7, 0, 0, 0)`，折叠弦距仅 $d_{\mathbb{F}}^2(\mathbf{a}, \mathbf{b}) = \frac{1}{1{,}000{,}001 \times 1{,}002{,}002} \approx 9.98 \times 10^{-13} \ll \frac{1}{8}$；一旦焦点锁定 $\mathbf{u}_{\mathrm{focus}} = \mathbf{a}$，主星 $\mathbf{a}' = \mathbf{0}$ 归位极槽 `(7, 0, 0, 0)`（`beyondWaist = false`），伴星 $\mathbf{b}' = (1, 0, 0)$ 瞬间弹上雅可比灵敏度最高的 `[1:1]` 自对偶赤道腰环（$\kappa^* = \frac{1}{2}$，八分槽 `(0, 7, 0, 0)`），弦距跃升至 $d_{\mathbb{F}}^2(\mathbf{0}, (1, 0, 0)) = \frac{1}{2} > \frac{1}{8}$，而旧原点 $\mathbf{0}$ 则退化为 $(-1000, 0, 0)$ 滑入对侧穿腰喉道槽 `(7, 0, 0, 0)`（`beyondWaist = true`）！这一机制横跨三条独立脉络彼此印证：生物视觉的**视网膜中央凹**（仅在约 $2^\circ$ 黄斑中心密集排布高敏视锥细胞、周边视野粗粒汇集并靠眼跳重定心）、J. L. Gustafson（2017）提出的射影实圆锥形精度数制 **`Posit`**（`文献结果`，将比特密度集中于 $\pm 1$ 赤道腰区并以单点无穷远 `NaR` 闭合射影圆，而 $\mathbb{F}_{64}$ 将其推广至三维正卦限加克莱因极性位与动态中央凹平移），以及天体全息与史瓦西咽喉反演 $I_M(r) = \frac{M^2}{4r}$（跨 $r = \frac{M}{2}$ 对调渐近远场与内部咽喉）。

2. **素旋子无消去缠绕游标（Prime-rotor winding vernier）**：若像平直三维环面 $\mathbb{T}^3 = \mathbb{R}^3 / \mathbb{Z}^3$ 那样强行取模折叠 $\mathbf{x} \bmod 1$，虽消除了无穷远溢出，却会付出灾难性的**周期混叠代价**——$\mathbf{x} + \mathbf{n} \equiv \mathbf{x}$（$\forall \mathbf{n} \in \mathbb{Z}^3$），令距离 $1000.25$ 与 $0.25$ 彻底混同。反之，在 $\mathbb{F}_{64}$ 中调用 [@thm-ch30-f64-omega-axiom-free-anchors] 第 2、3 款锁定的 $p = 5$ 赫维茨生成元（模方 $5$、$\kappa = \frac{1}{5}$）及其诱发的毕达哥拉斯有理素旋子 $\mathbf{r}_5 = \frac{1}{5}[3 : 4 : 0 : 0]$：由于模 $5$ 秩一分裂矩阵仅在紧邻共轭逆步处乘积归零（`mod_five_product_zero`），任意 $k$ 步无紧邻互逆消去的宏观推进都会在固定有界原胞 $\mathcal{E}_{1/8}$ 内部刻下既约分母 $5^k$ 的非周期球面游标偏移，永不发生平直环面的整数周期重合混叠：

$$
\mathbf{r}_5^1 = \frac{(3,4,0,0)}{5} \mapsto \Bigl(\frac{3}{5},\frac{4}{5},0,0\Bigr),\quad \mathbf{r}_5^2 = \frac{(-7,24,0,0)}{25} \mapsto \Bigl(\frac{7}{25},\frac{24}{25},0,0\Bigr),\quad \mathbf{r}_5^3 = \frac{(-117,44,0,0)}{125} \mapsto \Bigl(\frac{117}{125},\frac{44}{125},0,0\Bigr) \in \mathcal{E}_{1/8}. \tag{30.13.6}
$$

我们将平直笛卡尔浮点空间、平直环面取模折叠与凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$ 的五项核心指标对照如下：

| 空间表征对比维度 | 平直笛卡尔空间 $\mathbb{L}^3$（`IEEE 754`） | 平直环面取模空间 $\mathbb{T}^3$（$\mathbf{x} \bmod 1$） | 凯莱—克莱因折叠空间 $\mathbb{F}_{64}$（本书 `MODEL`） |
| :--- | :--- | :--- | :--- |
| **空间载体与无穷远拓扑** | 无界仿射切空间，指数溢出坠入 `±Inf`/`NaN` | 三维商立方环面，无无穷远极点 | 固定八分球配极性位 $\mathcal{E}_{1/8} \times \mathbb{Z}_2$，`[p:0] -> (-1,0)` |
| **远场角向误差标度（$r \to \infty$）** | 杠杆平方发散 $\Delta_{\mathbb{L}}^2 = \delta^2 r^2 \to \infty$，$\operatorname{ULP} \propto r\epsilon_{\mathrm{mach}}$ | 局部网格均匀，但彻底抹除全局径向尺度 $r$ | 雅可比阻尼反转 $d_{\mathbb{F}}^2 \sim \frac{\delta^2}{1+\delta^2}r^{-2} \to 0$，喉道 $\frac{1}{8}$ 吸收 |
| **宏观—微观全局区分能力** | 靠有限阶码硬撑，越界即下溢归零或上溢爆炸 | **灾难性周期混叠** $\mathbf{x} + \mathbf{n} \equiv \mathbf{x}$（$\mathbf{n}\in\mathbb{Z}^3$） | 宏微对偶 $\mathbf{u} \leftrightarrow \mathbf{u}/\lVert\mathbf{u}\rVert^2$ 借 `1` 比特极性旗与 $5^k$ 游标分离 |
| **单卡解码连续性与奇点** | 单仿射卡在射影视界处断裂发散 | 每逢整数胞壁 $x_i \in \mathbb{Z}$ 发生锯齿跳变 | 双卡半界 $\ge \frac{1}{2}$ 配克莱因极性位规避 `inverse_discontinuous` |
| **动态注意力重聚焦机制** | 需全局重分配高位字长或重设浮点偏置 | 平移仅改相位，局部网格分辨率恒定不变 | 零重分配 `64 -> 64` 中央凹平移将目标弹上 $\kappa^* = \frac{1}{2}$ 腰环 |

---

## 30.13.3 形式定义、全链路有理对账表、四层认识论封账与第三十一章交棒 {#sec-ch30-13-3}

我们将凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$ 的五元组形式定义、全链路精确有理算术对账与四层认识论边界完整定格如下：

::: {.definition #def-ch30-cayley-klein-folded-resolution-space title="凯莱—克莱因折叠分辨率空间 F_64：有理球极折叠、八分球极性对偶、雅可比阻尼弦度规与中央凹变焦（MODEL）"}
在基础量子时空原胞 $\mathcal{Q}_\Omega$ 选定的 $L_{\max} = 3$（$4^3 = 64$ 胞，名义尺度 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$）固定分辨率硬件之上，定义**凯莱—克莱因折叠分辨率空间**为五元组 $\mathbb{F}_{64} := \bigl(\mathbb{Q}^3,\, \Phi,\, \mathcal{E}_{1/8} \times \mathbb{Z}_2,\, d_{\mathbb{F}}^2,\, \mathrm{quantizeOctant}_8\bigr)$（标为 **`MODEL`**）：

1. **无界有理切输入域 $\mathbb{Q}^3$**：承载相对于当前观察者焦点原点的任意三维有理相对位移 $\mathbf{u} = (u_x, u_y, u_z) \in \mathbb{Q}^3$ 及其切模长失真泛函 $\mathcal{E}(\mathbf{u}) := \lVert\mathbf{u}\rVert^2 \in \mathbb{Q}_{\ge 0}$；

2. **无根号凯莱球极折叠算子 $\Phi$**：按 $\Phi(\mathbf{u}) = \bigl(\frac{1-\mathcal{E}(\mathbf{u})}{1+\mathcal{E}(\mathbf{u})}, \frac{2\mathbf{u}}{1+\mathcal{E}(\mathbf{u})}\bigr) \in S^3(\mathbb{Q})$ 将 $\mathbb{Q}^3$ 精确保模长（$\lVert\Phi(\mathbf{u})\rVert^2 \equiv 1$）映入三维有理球面，并以射影对径槽 $[p:0] \mapsto (-1, 0, 0, 0)$ 无除零封闭无穷远喉道；

3. **克莱因八卦限对径折叠与穿腰极性对 $\mathcal{E}_{1/8} \times \mathbb{Z}_2$**：模去射影对径全同 $\mathbf{q} \equiv -\mathbf{q}$ 后，以 $\mathcal{F}_{\mathrm{oct}}(\mathbf{u}) = \bigl((\lvert w\rvert, \lvert x\rvert, \lvert y\rvert, \lvert z\rvert),\, \mathbf{1}_{[w < 0]}\bigr)$ 将八个符号卦限与跨赤道腰环（$r = 1 \iff \kappa^* = \frac{1}{2}$）的宏微对偶态折入单枚正卦限原胞 $\mathcal{E}_{1/8}$；

4. **雅可比阻尼折叠弦度规 $d_{\mathbb{F}}^2$**：赋予任意两点有界有理弦距平方 $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v}) := \frac{1}{4}\lVert\Phi(\mathbf{u}) - \Phi(\mathbf{v})\rVert^2 = \frac{\lVert\mathbf{u} - \mathbf{v}\rVert^2}{(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2)} \in \mathbb{Q} \cap [0, 1]$；

5. **固定 $\frac{1}{8}$ 八分格量化器 $\mathrm{quantizeOctant}_8$ 与动态变焦接口**：将每个正卦限分量按孔径 $\varepsilon_{\mathrm{self}} = \frac{1}{8}$ 量化至整数八分槽 $\mathrm{quantizeOctant}_8(a_0,a_1,a_2,a_3) := \bigl(\min(7,\lfloor 8a_0\rfloor),\dots,\min(7,\lfloor 8a_3\rfloor)\bigr) \in \{0,\dots,7\}^4$，配合中央凹重定心 $\mathbf{u} \mapsto \mathbf{u} - \mathbf{u}_{\mathrm{focus}}$ 与 $p = 5$ 素旋子缠绕游标 $\mathbf{r}_5 = \frac{1}{5}[3:4:0:0]$ 实现固定 $64$ 胞硬件上的无界多尺度表征。 这里的归中是输入图卡上的平移。比较 [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md) 在单位四元数上使用的左乘 $\overline a p$。 这里的归中是输入图卡上的平移。比较 [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md) 在单位四元数上使用的左乘 $\overline a p$。
:::

我们将 $\mathbb{F}_{64}$ 五元部件的代数映射、内核锚点与物理分辨率职责汇总于下表：

| $\mathbb{F}_{64}$ 五元部件 | 精确有理映射与不变量 | 支撑内核定理锚点 | 固定分辨率物理职责（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **切输入域 $\mathbb{Q}^3$** | $\mathbf{u} \in \mathbb{Q}^3$，失真泛函 $\mathcal{E}(\mathbf{u}) = \lVert\mathbf{u}\rVert^2$ | [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) | 提供相对当前注意焦点的无界有理切偏移输入 |
| **凯莱球极折叠 $\Phi$** | $\bigl(\frac{1-\mathcal{E}}{1+\mathcal{E}}, \frac{2\mathbf{u}}{1+\mathcal{E}}\bigr)$，$\lVert\Phi(\mathbf{u})\rVert^2 \equiv 1$ | [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) | 化发散模方 $r^2$ 为分母 $1+r^2$，无除零闭合喉道 |
| **克莱因极性原胞 $\mathcal{E}_{1/8}\times\mathbb{Z}_2$** | $(\lvert w\rvert,\lvert x\rvert,\lvert y\rvert,\lvert z\rvert)$ 配 `beyondWaist` 位 | [`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half)、[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) | 八卦限折一，分离 $\mathbf{u} \leftrightarrow \mathbf{u}/\lVert\mathbf{u}\rVert^2$ 并规避单卡撕裂 |
| **雅可比阻尼度规 $d_{\mathbb{F}}^2$** | $\frac{\lVert\mathbf{u}-\mathbf{v}\rVert^2}{(1+\lVert\mathbf{u}\rVert^2)(1+\lVert\mathbf{v}\rVert^2)} \in \mathbb{Q}\cap [0,1]$ | [`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry) | 以 $O(r^{-2})$ 阻尼反转远场角向杠杆发散 |
| **八分格量化与变焦游标** | $\min(7,\lfloor 8a_i\rfloor)$，$\mathbf{u}-\mathbf{u}_{\mathrm{focus}}$，$\mathbf{r}_5 = \frac{1}{5}[3:4:0:0]$ | [`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero) | 远场喉道 `(7,0,0,0)` 吸收、中央凹腰环放大与 $5^k$ 游标 |

下面在纯有理算术下逐笔复核折叠分辨率空间 $\mathbb{F}_{64}$ 的全部五组定量基准（`手工推导` / `NUM`）：

::: {.example #ex-ch30-f64-far-field-damping-and-foveal-zoom-audit title="定量核验：非对称测试点弦度规双路闭合、远场杠杆反转、r = 8 对比 1/8 同址着陆、喉道吸收与双星中央凹变焦"}
我们用精确既约分数逐项核验折叠分辨率空间 $\mathbb{F}_{64}$（[@def-ch30-cayley-klein-folded-resolution-space]）的五项基准见证（`手工推导` / `NUM`）：

1. **非对称测试点 $\mathbf{u}_{\mathrm{test}} = (\frac{3}{2}, -\frac{4}{3}, 5)$ 的单位球面锁模与弦度规双路精确吻合**：计算切模方 $\mathcal{E}(\mathbf{u}_{\mathrm{test}}) = \frac{9}{4} + \frac{16}{9} + 25 = \frac{81 + 64 + 900}{36} = \frac{1045}{36}$ 与分母 $1 + \mathcal{E} = \frac{1081}{36}$，并与参考点 $\mathbf{v}_0 = (4, 0, 0)$（$\Phi(\mathbf{v}_0) = (-\frac{15}{17}, \frac{8}{17}, 0, 0)$）逐项比对四维弦距定义与有理阻尼闭式：

   $$
   \begin{aligned}
   \Phi(\mathbf{u}_{\mathrm{test}}) &= \Bigl(-\frac{1009}{1081},\; \frac{108}{1081},\; -\frac{96}{1081},\; \frac{360}{1081}\Bigr), \qquad \lVert\Phi(\mathbf{u}_{\mathrm{test}})\rVert^2 = \frac{1{,}018{,}081 + 11{,}664 + 9{,}216 + 129{,}600}{1081^2} = \frac{1{,}168{,}561}{1{,}168{,}561} = 1, \\
   \frac{1}{4}\bigl\lVert\Phi(\mathbf{u}_{\mathrm{test}}) - \Phi(4,0,0)\bigr\rVert^2 &= \frac{1}{2}\Bigl(1 - \frac{15{,}135 + 864}{1081 \times 17}\Bigr) = \frac{2378}{2 \times 18{,}377} = \mathbf{\frac{1189}{18{,}377}} = \frac{1189 / 36}{(1081 / 36) \times 17} = \frac{\lVert\mathbf{u}_{\mathrm{test}} - (4,0,0)\rVert^2}{\bigl(1 + \lVert\mathbf{u}_{\mathrm{test}}\rVert^2\bigr)(1 + 16)}.
   \end{aligned}
   $$

2. **横向偏差 $\delta = \frac{1}{2}$ 在 $r \in \{1, 4, 16\}$ 上的远场杠杆反转**：对 $\mathbf{u}_r = (r, 0, 0)$ 与 $\mathbf{v}_r = (r, \frac{r}{2}, 0)$，平直距离平方剧烈发散而折叠弦度规沿径向严格单调反比坍缩：

   $$
   \Delta_{\mathbb{L}}^2(r) = \frac{r^2}{4} \in \Bigl\{\mathbf{\frac{1}{4}},\; \mathbf{4},\; \mathbf{64}\Bigr\} \quad\text{对比}\quad d_{\mathbb{F}}^2(r) = \frac{r^2}{(1+r^2)(4+5r^2)} \in \Bigl\{\mathbf{\frac{1}{18}},\; \mathbf{\frac{4}{357}},\; \mathbf{\frac{64}{82{,}497}}\Bigr\}, \qquad d_{\mathbb{F}}^2(16) < d_{\mathbb{F}}^2(4) < d_{\mathbb{F}}^2(1) < \frac{1}{8}.
   $$

3. **宏观 $r = 8$ 对比微观 $r = \frac{1}{8}$ 的原胞同址着陆**：$\mathbf{u}_{\mathrm{macro}} = (8, 0, 0)$ 给出 $\Phi = (-\frac{63}{65}, \frac{16}{65}, 0, 0)$（`beyondWaist = true`），$\mathbf{u}_{\mathrm{micro}} = (\frac{1}{8}, 0, 0)$ 给出 $\Phi = (+\frac{63}{65}, \frac{16}{65}, 0, 0)$（`beyondWaist = false`），二者折叠后精确共落于正卦限同一点 $\bigl(\mathbf{\frac{63}{65}}, \mathbf{\frac{16}{65}}, \mathbf{0}, \mathbf{0}\bigr) \in \mathcal{E}_{1/8}$（八分槽均为 `(7, 1, 0, 0)`）。

4. **远场漂移吸收（`farA = (16, 0, 0)` 对比 `farB = (1000, 0, 0)`）**：由 $\lfloor 8\cdot\frac{255}{257}\rfloor = 7, \lfloor 8\cdot\frac{32}{257}\rfloor = 0$ 与 $\lfloor 8\cdot\frac{999{,}999}{1{,}000{,}001}\rfloor = 7, \lfloor 8\cdot\frac{2000}{1{,}000{,}001}\rfloor = 0$，二者同归终末喉道槽 **`(7, 0, 0, 0)`**，且弦距严格锁在 $\frac{1}{8}$ 自指孔径之内：

   $$
   \Delta_{\mathbb{L}}^2\bigl((16,0,0), (1000,0,0)\bigr) = 984^2 = \mathbf{968{,}256} \quad\text{对比}\quad d_{\mathbb{F}}^2\bigl((16,0,0), (1000,0,0)\bigr) = \frac{968{,}256}{257 \times 1{,}000{,}001} = \mathbf{\frac{968{,}256}{257{,}000{,}257}} < \frac{1}{8}.
   $$

5. **遥远双星中央凹重聚焦（`star1 = (1000, 0, 0)`，`star2 = (1001, 0, 0)`）**：聚焦前两星皆陷于喉道槽 **`(7, 0, 0, 0)`**；将焦点移至 $\mathbf{u}_{\mathrm{focus}} = (1000, 0, 0)$ 后，相对坐标化为 $\mathbf{0}$（槽 `(7, 0, 0, 0)`）与 $(1, 0, 0)$（赤道腰槽 `(0, 7, 0, 0)`），分辨率瞬时放大逾五千亿倍：

   $$
   d_{\mathbb{F}}^2\bigl((1000,0,0), (1001,0,0)\bigr) = \frac{1}{1{,}000{,}001 \times 1{,}002{,}002} = \mathbf{\frac{1}{1{,}002{,}003{,}002{,}002}} \ll \frac{1}{8} \quad\xrightarrow{\;\mathbf{u}_{\mathrm{focus}} = (1000,0,0)\;}\quad d_{\mathbb{F}}^2\bigl(\mathbf{0}, (1,0,0)\bigr) = \mathbf{\frac{1}{2}} > \frac{1}{8}.
   $$

| 定量审计场景 | 输入坐标对 $(\mathbf{u}, \mathbf{v})$ | 平直距离平方 $\Delta_{\mathbb{L}}^2$ | 折叠弦度规 $d_{\mathbb{F}}^2(\mathbf{u}, \mathbf{v})$ | 八分槽量化与极性判定 |
| :--- | :---: | :---: | :---: | :--- |
| **双路恒等校验** | $(\frac{3}{2},-\frac{4}{3},5)$ 对比 $(4,0,0)$ | $\frac{1189}{36}$ | $\mathbf{\frac{1189}{18{,}377}}$ | 弦定义与有理闭式逐位全同 |
| **远场角向杠杆** | $(r,0,0)$ 对比 $(r,\frac{r}{2},0)$，$r=1,4,16$ | $\frac{1}{4} \to 4 \to 64$ | $\mathbf{\frac{1}{18} \to \frac{4}{357} \to \frac{64}{82{,}497}}$ | 全程 $< \frac{1}{8}$，随 $r$ 单调反比坍缩 |
| **宏微倒数同址** | $(8,0,0)$ 对比 $(\frac{1}{8},0,0)$ | $\frac{3969}{64}$ | $\frac{3969}{4225}$ | 同落 $(\frac{63}{65},\frac{16}{65},0,0)$，`beyondWaist`: `true`/`false` |
| **远场喉道吸收** | $(16,0,0)$ 对比 $(1000,0,0)$ | $968{,}256$ | $\mathbf{\frac{968{,}256}{257{,}000{,}257}} < \frac{1}{8}$ | 双双吸收入终末喉道槽 **`(7, 0, 0, 0)`** |
| **双星中央凹变焦** | $(1000,0,0), (1001,0,0)$ 聚焦前后 | $1 \to 1$ | $\mathbf{\frac{1}{1{,}002{,}003{,}002{,}002} \to \frac{1}{2}}$ | 聚焦前共槽 `(7,0,0,0)` $\to$ 聚焦后弹上 `[1:1]` 腰槽 |
:::

::: {.remark #rem-ch30-f64-epistemic-boundary title="凯莱—克莱因折叠分辨率空间 F_64 的经典文献脉络与四层认识论审计（文献结果 / OPEN）"}
本节全部数学推导与物理架构严格按以下四层认识论边界封账：

1. **Lean 4 机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch30-f64-omega-axiom-free-anchors] 收录的 $7$ 条纯 `OmegaMath` 声明满足锁文件 `declarations[<gid>].axioms = []`（佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章）；[@thm-ch30-f64-cayley-conformal-inversion-anchors] 收录的 $13$ 条通用冻结声明（其中射影圆、双卡 MRP 与四分深度声明显式记录为 `[propext]`，共形反演、史瓦西喉道与单校准壳声明以 `{propext, Classical.choice, Quot.sound}` 为公理上界）统一佩戴绿色 **`LEAN ✓`** 徽章；

2. **有理正交参数化、球极紧化与锥形精度算术文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：正交矩阵有理参数化见 A. Cayley（*J. Reine Angew. Math.* **32**, 119–123, 1846）；黎曼球极投影与局部紧空间单点紧化见 B. Riemann（1854）与 P. Alexandroff（*Math. Ann.* **92**, 294–301, 1924）；射影对径不变量纲领见 F. Klein（1872）；标准二进制浮点算术规范见 IEEE Std 754-1985 / 754-2019；射影实圆锥形精度数制 `Posit`（`Unum Type III`）见 J. L. Gustafson & I. Yonemoto（*Supercomput. Front. Innov.* **4**(2), 71–86, 2017）；

3. **精确有理算术与有限代数核验（`手工推导` / `NUM`）**：折叠弦度规多项式分子恒等式、（30.13.4）的 $O(r^{-2})$ 角向阻尼律，以及 [@ex-ch30-f64-far-field-damping-and-foveal-zoom-audit] 中 $\frac{1189}{18{,}377}$ 双路重合、$\frac{1}{18} > \frac{4}{357} > \frac{64}{82{,}497}$ 远场衰减、$(\frac{63}{65}, \frac{16}{65}, 0, 0)$ 宏微同址、$\frac{968{,}256}{257{,}000{,}257} < \frac{1}{8}$ 喉道共槽 `(7,0,0,0)` 与双星变焦 $d_{\mathbb{F}}^2 = \frac{1}{2}$ 均由精确有理算术独立核实；

4. **统一模型建构与两大未闭合开放前沿（`MODEL` / `OPEN`）**：将无界有理空间折入固定 $64$ 胞原胞硬件的五元组 $\mathbb{F}_{64}$（[@def-ch30-cayley-klein-folded-resolution-space]）及中央凹变焦—素旋子游标双机制属本书 **`MODEL`** 理论综合；从离散折叠分辨率网格严格导出连续统 $3+1$ 维动态自旋-$2$ 爱因斯坦场方程及物质耦合（[@prob-ch34-gravity-dynamics-and-coupling]），以及弯曲黑洞／宇宙学视界幺正演化的有限观察者完备重构（[@prob-appendix-d-time-horizon]），仍诚实标为红色 **`OPEN`**。
:::

至此，第三十章十三节从[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)内割弦隧穿与[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md)极小圆弧微积分启程，历经双弧时空体 $\mathcal{B}_\Omega$、八分球原胞 $\mathcal{E}_{1/8}$、太极克莱因喉道、`Spectre`/`Chair44` 强非周期单砖、同源 $\theta^*$ 时间引力、选定的三层截止 $L_{\max}=3$与基础量子时空原胞 $\mathcal{Q}_\Omega$（`64 = 56 + 8`），最终在凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$ 中把无界远场误差彻底收拢进固定 $64$ 胞分辨率，并将全章的自对偶赤道腰环 $r = 1 \iff \kappa^* = 1 - \kappa^* = \frac{1}{2}$ 与连续素数寄存器精准对准下一章的算术核心：

$$
\begin{aligned}
\text{第三十章（折叠原胞 }\mathcal{Q}_\Omega / \mathbb{F}_{64}\text{）}\quad &r = 1 \;\Longleftrightarrow\; w = 0 \;\Longleftrightarrow\; \kappa^* = 1 - \kappa^* = \tfrac{1}{2}, \qquad \mathcal{P}_3 = \{2,3,5,7,11,13\}, \\
\text{第三十一章（临界线谱守恒）}\quad &\lvert\rho - 1\rvert^2 - \lvert\rho\rvert^2 = 1 - 2\operatorname{Re}(\rho), \qquad \Bigl\lvert\frac{\rho - 1}{\rho}\Bigr\rvert = 1 \;\Longleftrightarrow\; \operatorname{Re}(\rho) = \tfrac{1}{2}.
\end{aligned}
$$

顺着这道“空间球极赤道腰环 $r = 1$（$\kappa^* = \frac{1}{2}$）$\longleftrightarrow$ 复平面莫比乌斯单位圆 $\bigl\lvert\frac{\rho - 1}{\rho}\bigr\rvert = 1$（$\operatorname{Re}(\rho) = \frac{1}{2}$）”的几何接力棒，让我们携着自带克莱因折叠喉道与素旋子脉搏的基础量子原胞，正式跨入 **[第三十一章 极小圆弧体切入黎曼猜想](ch31-arc-calculus-and-riemann-hypothesis.md)**（自[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md)素数圆弧路径积分直至[§31.10](ch31-s10-positivity-three-generations-and-asymmetric-grh-closure.md)三代正性与非对称闭合链）！

::: {.viz src="cayley-klein-folded-resolution-f64-sandbox" height="620"}
完整实验室（`OMEGA//F64-FOLD`）：在标准三栏暗色实验室骨架上展开八分之一单位球三维舞台，串联五张递进实验卡（`flat-far-field-divergence-vs-cayley-folding`、`klein-octant-macro-micro-colanding`、`throat-one-eighth-absorption-lock`、`foveal-binary-star-recentering-zoom`、`prime-rotor-five-winding-vernier`）与三层可独立开关图层（`1/8 量化格：立方格与 |w| 球壳`、`平直标尺 L³（品红）`、`折叠路径：平直点 → 折叠点`）；双透镜切换在「`精确有理折叠与 Lean 内核透镜（LEAN ✓ / NUM）`」与「`64 胞固定硬件与中央凹注意透镜（MODEL）`」间原地对照；青色绘制折叠点、弦与 `1/8` 量化格，紫色绘制喉格 `(7, 0, 0, 0)` 与越过腰 `r = 1` 的一侧，品红绘制平直标尺 `L³` 上随 $r^2$ 长大的远场平方距离 $\delta^2 r^2$，琥珀色专用于当前激活卡、时间轴与舞台手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的两枚未决 `OPEN` 边界（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::
