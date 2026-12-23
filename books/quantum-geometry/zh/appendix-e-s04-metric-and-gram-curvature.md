# E.4 度规几何、平行四边形极化与格拉姆—球面曲率 {#sec-appe-geometry}

第三条推导链（对应推论 [@cor-ch32-parallelogram-quadratic-and-gram]）检验欧氏与酉度规几何、距离矩阵的内积可实现性，以及平直欧氏公设与非欧球面曲率之间的精确分界：

$$
\|x \pm y\|^2 \;\xrightarrow{\;\text{平行四边形律 (T2)}\;}\; \langle x, y\rangle \;\xrightarrow{\;G \succeq 0\text{ (Layer 1)}\;}\; W = UV\text{ 刚性实现} \;\xrightarrow{\;S(x,x)=1\text{ vs. 仿射平直 (T3)}\;}\; \Omega(\epsilon) > 0\text{ 或 }\Omega = 0.
$$

::: {.remark #rem-appe-geometry-chain title="推导链三审计：平行四边形极化、格拉姆嵌入与球面曲率过剩（LEAN ✓、文献结果与有限反例）"}
**逐步推导链与有限维几何反例。**

1. **平行四边形恒等式与约当—冯·诺依曼极化恢复（`LEAN ✓` + `文献结果` + 二维有限维反例）**：
   在内积空间中，实平行四边形恒等式 [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law) 与拉格朗日—格拉姆恒等式 [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity)（`LEAN ✓`）恒成立；反过来，约当—冯·诺依曼定理（Jordan & von Neumann 1935，`文献结果`）证明赋范线性空间由双线性内积诱导当且仅当其范数满足平行四边形律。
   - **二维 $\ell^1_2$ 曼哈顿范数反例（`手工推导`）**：在二维实平面 $\mathbb{R}^2$ 上赋曼哈顿范数 $\|(u_1, u_2)\|_1 = |u_1| + |u_2|$，取基向量 $e_1 = (1, 0)$、$e_2 = (0, 1)$，直接计算得

     $$
     \|e_1 + e_2\|_1^2 + \|e_1 - e_2\|_1^2 \;=\; 2^2 + 2^2 \;=\; 8 \;\neq\; 4 \;=\; 2\bigl(\|e_1\|_1^2 + \|e_2\|_1^2\bigr).
     $$

     这说明单凭一般赋范距离不足以还原内积相似读数，平行四边形对称性是淘汰 $\ell^p$（$p \neq 2$）各向异性范数的充要桥梁；在复相位侧，公共相位多项式定理 [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem)（`LEAN ✓`）进一步证明低阶相位不变可观测量必然收敛于二次半双线性型。
2. **舍恩伯格半正定判据与格拉姆幺正刚性实现（`文献结果` + `LEAN ✓`）**：
   如 E.1 节反例 (d) 所示，成对余弦值落在 $[-1, 1]$ 内并不保证三点距离可嵌入欧氏空间。舍恩伯格定理（Schoenberg 1935，`文献结果`）给出充要条件：$n$ 点距离表可等距嵌入欧氏空间当且仅当中心化格拉姆矩阵半正定 $G \succeq 0$；一旦 $G = V^\dagger V = W^\dagger W \succeq 0$ 成立，格拉姆幺正延拓定理 [`exists_unitary_mul_eq_of_conjTranspose_mul_eq`](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq)（`LEAN ✓`）保证向量实现刚性唯一至整体幺正变换 $W = UV$。
3. **单位球面归一化、“二生三”载体维数与欧氏平行公设的曲率分岔（`T3` + 第 1 层）**：
   欧几里得第五平行公设（三角形内角和恒等于 $\pi$）**不能**无条件从归一化量子态空间推出——恰恰相反，在**选定定向的环境维数 $D \ge 3$ 实内积载体**上（注意二维平面 $\Lambda^2\mathbb{R}^2 \not\subset \mathbb{R}^2$ 无法容纳面内正交法向，故[§29.6](ch34-s05-triadic-bootstrap.md#sec-ch34-triadic-bootstrap-and-beyond-names) 的“二生三”霍奇星法向自举 $\mathbf{e}_\perp = \star(\mathbf{A}\wedge\mathbf{B})/\sin\epsilon$ 显式依赖定向 $D \ge 3$ 载体，并由[§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability) 完全图 $K_N$ 麦克斯韦—拉曼三维刚性锁 $\Delta E(3) = \Delta E(4) = 0$ 在宏观三维收口），一旦将状态约束在单位球面 $S(x, x) = 1$ 上，[§29.5](ch34-s04-infinitesimal-trihedron.md#sec-ch34-infinitesimal-spherical-trihedron) 构造的倾斜三态球面三面角原胞 $\Delta\mathcal{T}_\epsilon$（步长 $\epsilon \in (0, \frac{\pi}{2}]$；注意必须区分纯正交单位法向组 $(\mathbf{A}, \mathbf{B}, \mathbf{e}_\perp)$ 的格拉姆行列式 $\det G = \sin^2\epsilon$ 与平权倾斜投影态 $\mathbf{P} = \cos\epsilon\,\mathbf{A} + \sin\epsilon\,\mathbf{e}_\perp$ 的三面角格拉姆行列式 $\det G(\mathbf{A}, \mathbf{B}, \mathbf{P}) = \sin^4\epsilon$，且精确循环群对称 $C_3 \subset \mathrm{SO}(3)$ 成立于等边/标准正交对称构型，而一旦抽去 Layer 1 全局半正定条件 $G \succeq 0$，E.1 节反例 (d) 的 $\det S = -3 < 0$ 依然成立）严格产生吉拉尔（Girard）正球面角超（`手工推导` + `文献结果`）：

   $$
   \Omega(\epsilon) \;=\; \alpha + \beta + \gamma - \pi \;=\; 2\arctan\!\left(\tan^2\frac{\epsilon}{2}\right) \;=\; \frac{\epsilon^2}{2} + O(\epsilon^4) \;>\; 0.
   $$

   平直欧氏几何 $\Omega = 0$ 仅在一阶切空间无穷小极限 $\epsilon \to 0^+$ 或放弃单位球面约束的仿射向量空间中成立；零曲率欧氏平面、正曲率球面与负曲率双曲空间构成标准的 `T3` 常曲率几何分岔。
:::

::: {.remark #rem-appe-interference-gram title="干涉律迫使格拉姆半正定，两条消去恒等式随之成立（手工推导）"}
**设定。** 上文第 2 项把格拉姆半正定当作须另外检验的条件。若对象之间还有三元迁移，且读数满足干涉律，半正定就是推论。设非空集 $M$ 带三元运算 $[x, y, z]$ 与实值读数 $\kappa$，记 $c := 2\kappa - 1$。始终假设 $\kappa$ 对称、$\kappa(x, x) = 1$、$\kappa \le 1$，且干涉律成立：

$$
c\bigl(y,\, [x, w, x]\bigr) \;=\; 2\,c(w, x)\,c(y, x) \;-\; c(y, w) \qquad (\forall\, w, x, y \in M).
$$

**干涉律与格拉姆半正定（手工推导）。** 上界 $\kappa \le 1$ 在这里是假设，不由半正定推出。对任意三元运算，单凭干涉律就迫使 $c = 2\kappa - 1$ 的一切格拉姆矩阵半正定，$\kappa = \frac{1 + c}{2}$ 亦然。证明：先有 $\lvert c\rvert \le 1$。若 $\lvert c(w, x)\rvert > 1$，令 $w_0 = x$、$w_1 = [x, w, x]$、$w_{j+1} = [w_j, w, w_j]$，干涉律取 $y = w$ 得 $c(w, w_{j+1}) = 2c(w, w_j)^2 - 1$，这列数趋于无穷，与上界矛盾。再把 $c$ 双线性延拓到 $M$ 上的有限形式线性组合并模去根，得到非退化对称型 $B$ 与映射 $\varphi$，使 $B(\varphi(x), \varphi(y)) = c(x, y)$；干涉律化为 $\varphi([x, w, x]) = \sigma_x\varphi(w)$，其中 $\sigma_x v = 2B(v, \varphi(x))\varphi(x) - v$ 是保 $B$ 的对合。任取有限个点，取它们的像张成的空间 $U_0$，模去 $B|_{U_0}$ 的根得 $U$，令 $\Phi \subset U$ 为 $\varphi(M) \cap U_0$ 的像。$\Phi$ 张成 $U$，在每个 $\sigma_p$（$p \in \Phi$）下不变，且其中 $\lvert B(p, q)\rvert \le 1$，所以 $\Phi$ 有界，这些 $\sigma_p$ 生成的群也有界，闭包是紧群。对该紧群平均得到不变正定内积 $P$，写 $B(u, v) = P(Tu, v)$，则自伴算子 $T$ 与每个 $\sigma_p$ 交换。$\sigma_p$ 的 $+1$ 特征空间是直线 $\mathbb{R}p$，故 $Tp = \lambda_p p$，而 $1 = B(p, p) = \lambda_p P(p, p)$ 给出 $\lambda_p > 0$。$\Phi$ 张成 $U$，所以 $T$ 正定，$B$ 在 $U$ 上正定。所取的点任意，结论成立。

若再要求 $\kappa(x, y) = 1$ 仅当 $x = y$，且结构链连通、读数完备、特征秩有限（定义见[§39.1.2](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2)），则它是单点或圆球面 $S^n$（$n \ge 1$），$c$ 即内积；每个 $n \ge 1$ 都出现。这时 $\varphi$ 把载体等同于有限维单位球面中的紧子集，链连通的紧集连通，它又对点反射封闭，所以是大子球面（[@rem-ch39-axiom-omega-systems-of-other-dimensions]）。再加上法则 (I)（准结合律与两条消去恒等式）与单侧迁移不变，除单点外只剩 $S^1$ 与 $S^3$：由 [@rem-ch39-axiom-omega-round-trip-closing-law]，这时的载体是 $\mathrm{Sp}(1)$ 的连通闭子群（文献结果加手工归约）。

**两条消去恒等式是推论（手工推导）。** 在 [@rem-ch39-axiom-omega-round-trip-closing-law] 的四条中，把法则 (I) 换成只要求准结合律 $[[x, y, z], u, v] = [x, y, [z, u, v]]$，并要求 $\kappa$ 对称；也就是在上面的设定之外，再假设准结合律、$\kappa(x, y) = 1$ 仅当 $x = y$，以及左不变 $\kappa([u, v, x], [u, v, y]) = \kappa(x, y)$。则 $[x, x, z] = z$ 与 $[x, z, z] = x$ 自动成立。记 $T_{x,y} := [x, y, \cdot\,]$，准结合律即 $T_{x,y}T_{z,w} = T_{[x,y,z],\,w}$；左不变与外延分离使每个 $T_{x,y}$ 保 $c$ 且为单射。干涉律取三点相同，得 $c(x, [x, x, x]) = 1$，故 $[x, x, x] = x$，$T_{x,x}^2 = T_{x,x}$，由单射性 $T_{x,x} = \mathrm{id}$。对第二条，取前面证明半正定时的 $\varphi$，记 $p = \varphi(x)$、$q = \varphi(w)$、$t = \langle p, q\rangle$，$T = T_{x,w}$ 诱导线性等距 $L$，且 $Lp = 2tp - q$。令 $X_n = T^{n-1}x$，则 $T_{X_n,w} = T^n$，对 $(X_n, w)$ 用干涉律得 $L^{2n-1}p = 2\langle q, L^{n-1}p\rangle L^{n-1}p - q$。取 $n = 2$ 并令 $r = L^2p - 2tLp + p$，算得 $Lr = -2tr$，故 $\lvert t\rvert \ne \frac{1}{2}$ 时 $r = 0$；$t = \pm\frac{1}{2}$ 时 $L^3p = \mp p$，再取 $n = 3$ 得 $L^2p = \mp q$，仍有 $r = 0$。而 $r = p - Lq$，所以 $\varphi([x, w, w]) = \varphi(x)$，即 $[x, w, w] = x$。
:::
