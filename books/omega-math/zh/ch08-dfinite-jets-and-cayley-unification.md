# 第八章 任意阶 D-有限微分射流与马青有理包络

[第七章](ch07-second-order-jet-calculus.md)证明了在二阶幂零射流商环 $\mathcal{J}_2(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^3)$ 中，任意有理函数的状态、联络与曲率都可以通过有限步有理四则运算精确读出，无需半步 $\epsilon\text{-}\delta$ 极限。然而，数学与物理中遍布指数、正弦、余弦与反正切等经典“超越函数”，传统教科书往往以此作为不得不引入实数连续统 $\mathbb{R}$、无穷级数与超越常数 $\pi, e$ 的终极理由。

本章将这一成见彻底翻转。循着斯坦利（R. P. Stanley，1980）的 D-有限（differentiably finite）幂级数代数框架，我们把二阶射流推广至任意截断阶 $N \in \mathbb{N}$ 的有限有理多项式商环 $J_N(\mathbb{Q}) = \mathbb{Q}[\eta]/(\eta^{N+1})$ 与统一有理系数流 `JetSeq`：本章在原点构造的指数、正弦、余弦与反正切射流，在任意截断阶 $N$ 下，都是由初值与纯有理线性微分递推唯一锁定的有限多项式，其普适莱布尼茨律、指数加法律与求逆律、毕达哥拉斯恒等式以及反正切微分方程均已由零公理内核定理认证。更令人惊叹的是，我们在 `OmegaInit` 与 `OmegaMath` 零公理内核中进一步认证了**有理凯莱圆的单位模与耦合微分方程唯一性、普适形式复合链式法则以及对一切截断阶 $N$ 成立的凯莱—三角代数大一统**，并认证了一条全程不出现 $\pi$ 或反三角函数的**纯有理马青切线链**，再以交替双边包络按需把有理区间宽度收窄至 $1.57 \times 10^{-25}$ 以下。

## 8.1 任意阶 D-有限微分射流环与基本代数律 {#sec-ch08-dfinite-jet-ring}

要让射流留在有理域，微分方程和所选展开点的初值都得给出有理数据。设 $f$ 满足 $m$ 阶线性方程 $\sum_{j=0}^m p_j(x)f^{(j)}(x)=0$，其中 $p_j\in\mathbb{Q}[x]$。在有理普通点 $a$（即 $p_m(a)\ne0$），整条泰勒系数流有理，当且仅当 $f(a),f'(a),\ldots,f^{(m-1)}(a)$ 都有理。这可直接手推：将方程微分 $n$ 次，在 $a$ 处解出最高阶项 $p_m(a)f^{(m+n)}(a)$，其余项仅含较低阶导数、有理多项式导数与整数二项式系数。逐阶递推后除以 $k!$ 即得有理泰勒系数 $f^{(k)}(a)/k!$。这些系数可直接装进截断多项式商环。

换一个有理展开点，初值可能已经出域。譬如 $f(x)=\sqrt{1+x}$ 满足 $2(1+x)f'(x)=f(x)$，在普通点 $0$ 有 $f(0)=1$，而在另一普通点 $1$ 处，$f(1)=\sqrt{2}$、$f'(1)=\sqrt{2}/4$。以下冻结定律针对形式系数流及所列初值。

::: {.definition #def-ch08-dfinite-jets title="任意阶 D-有限有理微分射流环与四枚标准生成多项式"}
对任意自然数 $N \in \mathbb{N}$，定义 **$N$ 阶有理微分射流环**为截断商环

$$
J_N(\mathbb{Q}) \;:=\; \mathbb{Q}[\eta]/(\eta^{N+1}) \;=\; \left\{\,\sum_{k=0}^{N} c_k \eta^k \;\middle|\; c_k \in \mathbb{Q}\,\right\}, \qquad \eta^{N+1} \equiv 0.
$$

定义纯代数形式导数算子 $D : J_N(\mathbb{Q}) \to J_{N-1}(\mathbb{Q})$（记作 $f \mapsto f'$）为 $D\!\left(\sum_{k=0}^N c_k \eta^k\right) := \sum_{k=1}^N k c_k \eta^{k-1}$（$N = 0$ 时取零映射）。在零公理 `OmegaMath` 中，将所有截断阶统一表示为有理系数流 `JetSeq := ℕ → IntRatio`，系数流等价 `Equivalent` 指对一切 $k \in \mathbb{N}$ 成立 $f_k \equiv g_k$，而截断至 $N$ 阶等价 `EquivalentAt N` 指对一切 $k \le N$ 成立 $f_k \equiv g_k$（对各系数皆有限的流，即在 $J_N(\mathbb{Q})$ 中同余）；乘法取柯西卷积 $(f \cdot g)_k = \sum_{i=0}^k f_i g_{k-i}$，形式导数取 $(Df)_k = (k+1) f_{k+1}$。四枚标准 D-有限射流生成元由其各阶有理系数唯一确定：

$$
\begin{aligned}
\mathrm{Exp}(a)_n &= \frac{a^n}{n!}, &
\mathrm{Cos}_{2k} &= \frac{(-1)^k}{(2k)!},\quad \mathrm{Cos}_{2k+1} = 0, \\
\mathrm{Sin}_{2k+1} &= \frac{(-1)^k}{(2k+1)!},\quad \mathrm{Sin}_{2k} = 0, &
\mathrm{Atan}_{2k+1} &= \frac{(-1)^k}{2k+1},\quad \mathrm{Atan}_{2k} = 0,
\end{aligned}
$$

将其截断至 $k \le N$ 即得 $J_N(\mathbb{Q})$ 中的有限多项式 $\mathrm{Exp}_N(a\eta)$、$\mathrm{Cos}_N(\eta)$、$\mathrm{Sin}_N(\eta)$ 与 $\mathrm{Atan}_N(\eta)$。
:::

无需引入任何实收敛半径或解析延拓，上述有理系数流的全部核心微积分定律——涵盖任意截断阶 $N$ 的莱布尼茨律、指数加法律与求逆律、三角微分律、毕达哥拉斯恒等式以及反正切微分方程——均已在零公理 `OmegaInit` 与 `OmegaMath` 内核中冻结认证：

::: {.theorem #thm-ch08-dfinite-calculus-laws title="任意阶 D-有限有理射流的普适微积分基本定律" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_mul_equivAt D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_exp D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_cos D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_sin D5/S3/Quantum/AURICOmega/OmegaJetCalculus.exp_add D5/S3/Quantum/AURICOmega/OmegaJetCalculus.exp_inverse D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cos_sq_add_sin_sq D5/S3/Quantum/AURICOmega/OmegaJetCalculus.atan_ode"}
在零公理有理系数流载体 `Omega.JetSeq`（记 `oneAddEtaSq` 为 $1 + \eta^2$）上，以下五组恒等式全部以空公理闭包严格成立：

1. **任意截断阶莱布尼茨律**（[`deriv_mul_equivAt`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_mul_equivAt)）：对一切 $N \in \mathbb{N}$ 及一切 $f, g \in \mathrm{JetSeq}$，截至 $N$ 阶（含）系数逐项等价：

   $$
   D(f \cdot g) \;\equiv_N\; (Df)\cdot g + f \cdot (Dg).
   $$

2. **指数与三角形式微分律**（[`deriv_exp`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_exp)、[`deriv_cos`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_cos)、[`deriv_sin`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.deriv_sin)）：对一切 $a \in \mathrm{IntRatio}$，全阶等价

   $$
   D\bigl(\mathrm{Exp}(a)\bigr) \;\equiv\; a \cdot \mathrm{Exp}(a), \qquad D(\mathrm{Cos}) \;\equiv\; -\mathrm{Sin}, \qquad D(\mathrm{Sin}) \;\equiv\; \mathrm{Cos}.
   $$

3. **指数加法律与有限参数求逆律**（[`exp_add`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.exp_add)、[`exp_inverse`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.exp_inverse)）：对一切 $a, b \in \mathrm{IntRatio}$ 有 $\mathrm{Exp}(a)\cdot\mathrm{Exp}(b) \equiv \mathrm{Exp}(a + b)$；特别地，对任意有限有理参数 $a$（$a.\mathrm{Finite}$）有

   $$
   \mathrm{Exp}(a)\cdot\mathrm{Exp}(-a) \;\equiv\; 1.
   $$

4. **精确代数毕达哥拉斯恒等式**（[`cos_sq_add_sin_sq`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cos_sq_add_sin_sq)）：全阶等价

   $$
   \mathrm{Cos}\cdot\mathrm{Cos} + \mathrm{Sin}\cdot\mathrm{Sin} \;\equiv\; 1.
   $$

5. **反正切有理微分方程**（[`atan_ode`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.atan_ode)）：全阶等价

   $$
   (1 + \eta^2)\cdot D(\mathrm{Atan}) \;\equiv\; 1.
   $$
:::

::: {.proof}
莱布尼茨律按柯西卷积第 $k$ 项展开 $(k+1)\sum_{i=0}^{k+1} f_i g_{k+1-i} = \sum_{i=1}^{k+1} i f_i g_{k+1-i} + \sum_{i=0}^k f_i (k+1-i) g_{k+1-i}$ 并平移求和指标即对一切 $k \le N$ 逐项证毕。指数与三角导数由 $(k+1) \cdot \frac{1}{(k+1)!} = \frac{1}{k!}$ 及虚数单位幂坐标循环直接核验。指数加法律在每阶 $m$ 借二项式系数归纳化简 $\sum_{j=0}^m \frac{a^j}{j!}\frac{b^{m-j}}{(m-j)!} = \frac{(a+b)^m}{m!}$；当 $a$ 有限时 $a + (-a) \equiv 0$ 且 $\mathrm{Exp}(0) \equiv 1$，给出求逆律。对 $\mathrm{Cos}^2 + \mathrm{Sin}^2$ 施以莱布尼茨律与三角微分律得导数恒零，配以常数项 $1^2 + 0^2 = 1$ 及有理数特征零的零导数刚性（$(k+1)c_{k+1} = 0 \implies c_{k+1} = 0$）逐阶锁死为 $1$。反正切微分律由 $D(\mathrm{Atan})$ 的交替偶次系数与 $1 + \eta^2$ 逐阶伸缩相消即得。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch08-stanley-dfinite title="D-有限幂级数环的文献脉络"}
**文献结果，未在本书形式化。** 将满足有限阶多项式系数线性微分方程的幂级数统称为 D-有限（differentiably finite / holonomic）级数，并证明其在加法、乘法、阿达马积及代数函数复合下封闭，源自 R. P. Stanley（*Differentiably finite power series*, *European J. Combin.* **1**(2), 175–188, 1980）。本节将其限制在纯有理截断环 $J_N(\mathbb{Q})$ 内，从而彻底绕开实数收敛域与超越数值构造。
:::

## 8.2 凯莱—三角代数大一统与 $\eta = 1/2$ 截断对账 {#sec-ch08-cayley-trig-unification}

在传统数学里，三角函数 $(\cos\theta, \sin\theta)$ 似乎天生属于超越分析，而有理凯莱圆周映射 $t \mapsto \bigl(\frac{1-t^2}{1+t^2}, \frac{2t}{1+t^2}\bigr)$ 似乎只是一条初等代数技巧。现在我们揭示两者在任意阶射流环 $J_N(\mathbb{Q})$ 内的深层同一性。首先，在零公理齐次射影圆上，凯莱像恒落单位圆已由所钉内核零公理定理严格锁定：

::: {.theorem #thm-ch08-cayley-circle-unit title="齐次有理凯莱圆的单位模恒等式" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit"}
设 $p, q \in \mathbb{Z}$ 为不全为零的带号整数（满足 `Nonzero p q`，即 $p \neq 0 \lor q \neq 0$）。在有理比值载体 `IntRatio` 上记平方和分母 $\operatorname{normSq}(p, q) = p^2 + q^2$ 与凯莱坐标

$$
\operatorname{cayleyX}(p, q) = \frac{q^2 - p^2}{p^2 + q^2}, \qquad \operatorname{cayleyY}(p, q) = \frac{2pq}{p^2 + q^2}.
$$

则两坐标平方和在比值等价关系 `IntRatio.Equivalent` 下恒等于单位 $1$：

$$
\operatorname{cayleyX}(p, q)^2 + \operatorname{cayleyY}(p, q)^2 \;\sim\; 1.
$$
:::

::: {.proof}
在纯整数算术中展开恒等式 $(q^2 - p^2)^2 + (2pq)^2 = q^4 - 2p^2 q^2 + p^4 + 4p^2 q^2 = (p^2 + q^2)^2$；由于条件 `Nonzero p q` 保证分母 $p^2 + q^2$ 为严格正自然数，平方和分子与分母平方精确相等，按 `IntRatio.Equivalent` 交叉相乘立得与 $1/1$ 等价，全程不依赖任何经典公理。完整证明由 Lean 内核检查。
:::

现在我们将这一零公理有理凯莱圆与 $J_N(\mathbb{Q})$ 中的 D-有限三角射流直接对接。因 $1 + \eta^2$ 的常数项为 $1 \neq 0$，其在有理系数流 `Omega.JetSeq` 中的逆乘积给出两条纯整数系数流 $\mathrm{CayleyCos}$ 与 $\mathrm{CayleySin}$（记作 $U, V$）：

$$
U(\eta) \;:=\; \frac{1 - \eta^2}{1 + \eta^2} \;\equiv\; 1 + 2\sum_{k \ge 1} (-1)^k \eta^{2k}, \qquad
V(\eta) \;:=\; \frac{2\eta}{1 + \eta^2} \;\equiv\; 2\sum_{k \ge 0} (-1)^k \eta^{2k+1}.
$$

在零公理 `OmegaInit` 与 `OmegaMath` 内核中，两条有理凯莱射流的耦合微分方程以及它们在任意截断阶 $N$ 下的初值唯一性均已冻结认证：

::: {.theorem #thm-ch08-cayley-ode-uniqueness title="有理凯莱射流耦合微分方程与任意截断阶唯一性" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cayley_cos_ode D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cayley_sin_ode D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cayley_unique_at"}
在 `Omega.JetSeq` 中记 `CayleyCos` 为 $1 + 2\sum_{k \ge 1}(-1)^k \eta^{2k}$、`CayleySin` 为 $2\sum_{k \ge 0}(-1)^k \eta^{2k+1}$。以下三条零公理命题严格成立：

1. **有理凯莱耦合微分方程组**（[`cayley_cos_ode`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cayley_cos_ode)、[`cayley_sin_ode`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cayley_sin_ode)）：在全部次数上逐项等价

   $$
   (1 + \eta^2)\cdot D(\mathrm{CayleyCos}) \;\equiv\; (-2)\cdot\mathrm{CayleySin}, \qquad
   (1 + \eta^2)\cdot D(\mathrm{CayleySin}) \;\equiv\; 2\cdot\mathrm{CayleyCos}.
   $$

2. **任意截断阶初值唯一性**（[`cayley_unique_at`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.cayley_unique_at)）：对任意截断阶 $N \in \mathbb{N}$ 及任意一对有理系数流 $f, g \in \mathrm{JetSeq}$，若满足初值条件 $f_0 \equiv 1$、$g_0 \equiv 0$，且对一切 $k < N$ 满足耦合方程

   $$
   \bigl((1 + \eta^2)\cdot Df\bigr)_k \;\equiv\; (-2 g)_k, \qquad
   \bigl((1 + \eta^2)\cdot Dg\bigr)_k \;\equiv\; (2 f)_k,
   $$

   则 $(f, g)$ 在截至 $N$ 阶（含）的全部系数上强制等同于 $(\mathrm{CayleyCos}, \mathrm{CayleySin})$：

   $$
   f \;\equiv_N\; \mathrm{CayleyCos} \quad \land \quad g \;\equiv_N\; \mathrm{CayleySin}.
   $$
:::

::: {.proof}
耦合微分方程由 `CayleyCos` 与 `CayleySin` 的交错整数系数直接代入 $(1 + \eta^2) D(\cdot)$ 按奇偶次数逐项相消验证。对于唯一性，按次数 $k$ 强归纳：初值锁定 $k = 0$ 处 $f_0 \equiv 1 = \mathrm{CayleyCos}_0$、$g_0 \equiv 0 = \mathrm{CayleySin}_0$；设对一切 $j \le k$（$k < N$）结论已成立，比较方程在第 $k$ 阶的系数 $(k+1) f_{k+1} + (k-1) f_{k-1} \equiv -2 g_k$ 与 $(k+1) g_{k+1} + (k-1) g_{k-1} \equiv 2 f_k$（$k = 0$ 时无 $k-1$ 项），由于右端与低阶项均已分别等同于 `CayleyCos`、`CayleySin` 且乘子 $k + 1 \ge 1$ 在有理数中可逆，立得 $f_{k+1} \equiv \mathrm{CayleyCos}_{k+1}$ 且 $g_{k+1} \equiv \mathrm{CayleySin}_{k+1}$，归纳至 $N$ 证毕。完整证明由 Lean 内核检查。
:::

现在我们将形式复合算子与普适形式链式法则本身一并纳入使用 `OmegaInit` 与 `OmegaMath` 的严格端 D5 形式化（`strict_omega.axioms: []`）：对任意系数皆有限的有理流 $f, g \in \mathrm{JetSeq}$（即对一切 $k \in \mathbb{N}$ 满足 `IntRatio.Finite`）且内层常数项为零（$g_0 \equiv 0$），将形式复合 $(\mathrm{compose}\;f\;g)_n := \bigl(\sum_{k=0}^{n} f_k \cdot g^k\bigr)_n$ 定义为有限截断求和，即可对一切截断阶 $N \in \mathbb{N}$ 直接冻结普适链式法则与**凯莱—三角代数大一统**：

::: {.theorem #thm-ch08-cayley-composition-unification title="形式复合链式法则与任意阶凯莱—三角代数大一统" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.deriv_compose_equivAt D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.cos_two_atan_eq_cayley D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.sin_two_atan_eq_cayley"}
在所引 D5 声明（`strict_omega.axioms: []`）使用的有理系数流载体 `Omega.JetSeq` 上，记柯西卷积幂为 $g^k := \mathrm{power}\;g\;k$，有限截断复合为 $(\mathrm{compose}\;f\;g)_n := \bigl(\sum_{k=0}^{n} f_k \cdot g^k\bigr)_n$。以下三条零公理恒等式对**一切自然数截断阶 $N \in \mathbb{N}$** 严格成立：

1. **任意截断阶形式复合链式法则**（[`deriv_compose_equivAt`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.deriv_compose_equivAt)）：对一切 $N \in \mathbb{N}$ 与一切系数有限的有理流 $f, g \in \mathrm{JetSeq}$（满足 `Finite f`、`Finite g`）且 $g_0 \equiv 0$，截至 $N$ 阶（含）逐项等价

   $$
   D(\mathrm{compose}\;f\;g) \;\equiv_N\; \bigl(\mathrm{compose}\;(Df)\;g\bigr) \cdot Dg.
   $$

2. **凯莱—余弦代数大一统**（[`cos_two_atan_eq_cayley`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.cos_two_atan_eq_cayley)）：对一切 $N \in \mathbb{N}$，截至 $N$ 阶（含）逐项等价

   $$
   \mathrm{compose}\;\mathrm{Cos}\;(2\,\mathrm{Atan}) \;\equiv_N\; \mathrm{CayleyCos}.
   $$

3. **凯莱—正弦代数大一统**（[`sin_two_atan_eq_cayley`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.sin_two_atan_eq_cayley)）：对一切 $N \in \mathbb{N}$，截至 $N$ 阶（含）逐项等价

   $$
   \mathrm{compose}\;\mathrm{Sin}\;(2\,\mathrm{Atan}) \;\equiv_N\; \mathrm{CayleySin}.
   $$
:::

::: {.proof}
先证形式复合链式法则。因 $g$ 系数有限且 $g_0 \equiv 0$，对幂次 $k$ 归纳得所有低于 $k$ 阶的系数恒为零（$n < k \implies (g^k)_n \equiv 0$），故部分和复合 $\mathrm{partialCompose}\;f\;g\;m = \sum_{k=0}^{m-1} f_k \cdot g^k$ 只要截断项数满足 $m > n$ 即在第 $n$ 阶精确稳定于 $(\mathrm{compose}\;f\;g)_n$。另一方面，由莱布尼茨律（[@thm-ch08-dfinite-calculus-laws]）对 $k$ 归纳证得幂次求导公式 $D(g^{k+1}) \equiv (k+1)\,g^k \cdot Dg$，对有限和逐项线性相加即得 $D(\mathrm{partialCompose}\;f\;g\;(m+1)) \equiv \mathrm{partialCompose}\;(Df)\;g\;m \cdot Dg$。取 $n \le N$ 并配合上述截断稳定性，即对一切 $n \le N$ 锁定 $(D(\mathrm{compose}\;f\;g))_n \equiv \bigl(\mathrm{compose}\;(Df)\;g \cdot Dg\bigr)_n$。

再证凯莱—三角大一统。令内层流为 $g := 2\,\mathrm{Atan}$，其各项有限且常数项 $g_0 \equiv 0$；由 [@thm-ch08-dfinite-calculus-laws] 的反正切微分方程乘以 $2$ 得 $(1 + \eta^2)\cdot Dg \equiv 2$。对任意系数有限的外层流 $f$ 应用前述链式法则并与 $1 + \eta^2$ 相乘，立得 $(1 + \eta^2)\cdot D(\mathrm{compose}\;f\;g) \equiv 2\cdot\mathrm{compose}\;(Df)\;g$。分别取 $f = \mathrm{Cos}$ 与 $f = \mathrm{Sin}$，代入 $D(\mathrm{Cos}) \equiv -\mathrm{Sin}$、$D(\mathrm{Sin}) \equiv \mathrm{Cos}$ 以及常数项 $(\mathrm{compose}\;\mathrm{Cos}\;g)_0 \equiv 1$、$(\mathrm{compose}\;\mathrm{Sin}\;g)_0 \equiv 0$，恰满足 [@thm-ch08-cayley-ode-uniqueness] 所需的全部初值与耦合微分方程假设；调用唯一性定理 `cayley_unique_at` 即对任意 $N \in \mathbb{N}$ 同时证毕两式。完整证明由 Lean 内核检查。
:::

这一零公理恒等式在 $J_N(\mathbb{Q})$ 中写作 $\mathrm{Cos}_N\bigl(2\,\mathrm{Atan}_N(\eta)\bigr) \equiv \frac{1 - \eta^2}{1 + \eta^2} \pmod{\eta^{N+1}}$ 与 $\mathrm{Sin}_N\bigl(2\,\mathrm{Atan}_N(\eta)\bigr) \equiv \frac{2\eta}{1 + \eta^2} \pmod{\eta^{N+1}}$，彻底颠倒了传统认知：**不是有理凯莱映射在“近似”超越三角函数，而是无穷级数三角函数在与反正切级数复合、绕了一大圈之后，不过是在低效地重新展开本就一步闭式的有理凯莱分数！**（这是本章对上述复合恒等式的解读。）

大一统恒等式里的转角是 $2\arctan\eta$，不是 $\eta$ 本身。若先给定有理转角 $\theta = m/n$，再问怎样用分式逼近 $e^{i\theta}$，就轮到**帕德近似**登场：它用分式代替多项式截断。$[k/j]$ 档取分子次数至多 $k$、分母次数至多 $j$ 的分式，要求它在原点的展开与原级数直到 $k+j$ 次逐项吻合。指数级数 $\mathrm{Exp}(1)$ 的 $[1/1]$ 档与 $[2/2]$ 档是

$$
R_1(x) = \frac{2 + x}{2 - x}, \qquad R_2(x) = \frac{12 + 6x + x^2}{12 - 6x + x^2}.
$$

把 $R_2$ 展开，得 $1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \frac{x^5}{144} + \cdots$，到五次项才与 $\frac{x^5}{120}$ 分开。取 $x = 1$，$R_2(1) = \frac{19}{7} \approx 2.714286$，同样吻合到四次的多项式给出 $\frac{65}{24} \approx 2.708333$，而 $e \approx 2.718282$：误差约为 $0.0040$ 与 $0.0099$。

转动时分式还有一个好处。令 $x = i\theta$，分子与分母互为共轭，所以值总在单位圆上；多项式截断则一般会离开圆周，例如 $\bigl\lvert 1 + i\theta - \frac{\theta^2}{2}\bigr\rvert^2 = 1 + \frac{\theta^4}{4}$。代入 $\theta = m/n$（$n \ge 1$）并通分，两档都是一个高斯整数的平方除以它的模平方：

$$
R_1(i\theta) = \frac{(2n + mi)^2}{4n^2 + m^2}, \qquad R_2(i\theta) = \frac{(c + di)^2}{c^2 + d^2}, \quad c = 12n^2 - m^2,\; d = 6mn.
$$

因此 $R_1(i\theta)$ 正是 [@thm-ch08-cayley-circle-unit] 在 $(p, q) = (m, 2n)$ 处的凯莱点，也就是取 $\eta = \theta/2$。两档之间差多少，可以用[第四章](ch04-heaps-and-lie-triple-curvature.md)的射影射线核 $\kappa_{\mathrm{proj}}$（[@thm-ch04-pythspinor-lift-and-quadratic-bridge]）来量：它是归一化内积的平方，**亏量** $1 - \kappa_{\mathrm{proj}}$ 便是两点夹角正弦的平方。先算 $\theta = 1$：两点是 $\bigl(\frac{3}{5}, \frac{4}{5}\bigr)$ 与 $\bigl(\frac{85}{157}, \frac{132}{157}\bigr)$，内积为 $\frac{255 + 528}{785} = \frac{783}{785}$，亏量为 $1 - \bigl(\frac{783}{785}\bigr)^2 = \frac{3136}{616225} = \bigl(\frac{56}{785}\bigr)^2$。下面的定理对每个有理转角给出这个数，并回答它何时为零。

::: {.theorem #thm-ch08-planar-pade-deficit title="平面提升的射影亏量与头两档帕德圆点的精确差距" lean="D5/S3/Quantum/AURICOmega/PlanarPadeDeficit.planar_phi_projective_deficit D5/S3/Quantum/AURICOmega/PlanarPadeDeficit.pade_one_two_projective_deficit D5/S3/Quantum/AURICOmega/PlanarPadeDeficit.pade_one_two_deficit_zero_iff"}
对整数 $a, b$，记整四元数 $\ell(a, b) := \operatorname{liftNum}(a, b, 0, 0) = (a^2 - b^2,\, 2ab,\, 0,\, 0)$，并记 $\kappa(\mathbf{p}, \mathbf{q}) = \langle\mathbf{p}, \mathbf{q}\rangle^2 / (\lVert\mathbf{p}\rVert^2\lVert\mathbf{q}\rVert^2)$。以下等价均取自 `IntRatio.Equivalent`。

1. **平面提升的亏量公式**（[`planar_phi_projective_deficit`](lean:D5/S3/Quantum/AURICOmega/PlanarPadeDeficit.planar_phi_projective_deficit)）：设 $a, b, c, d \in \mathbb{Z}$，$(a, b) \ne (0, 0)$ 且 $(c, d) \ne (0, 0)$。令 $s = ac + bd$、$t = ad - bc$，则以 $\ell(a, b)$、$\ell(c, d)$ 为分子的旋量 $\Phi(a, b, 0, 0)$、$\Phi(c, d, 0, 0)$ 满足

   $$
   1 - \kappa_{\mathrm{proj}}\bigl(\Phi(a, b, 0, 0),\, \Phi(c, d, 0, 0)\bigr) \;\sim\; \frac{(2st)^2}{(s^2 + t^2)^2}.
   $$

2. **两档帕德圆点的亏量**（[`pade_one_two_projective_deficit`](lean:D5/S3/Quantum/AURICOmega/PlanarPadeDeficit.pade_one_two_projective_deficit)）：设 $m \in \mathbb{Z}$，$n$ 为正整数。令 $s = 4n(6n^2 + m^2)$、$t = m^3$，则

   $$
   1 - \kappa\bigl(\ell(2n,\, m),\; \ell(12n^2 - m^2,\, 6mn)\bigr) \;\sim\; \frac{(2st)^2}{(s^2 + t^2)^2}.
   $$

3. **亏量为零的判据**（[`pade_one_two_deficit_zero_iff`](lean:D5/S3/Quantum/AURICOmega/PlanarPadeDeficit.pade_one_two_deficit_zero_iff)）：在第 2 款的条件下，

   $$
   1 - \kappa\bigl(\ell(2n,\, m),\; \ell(12n^2 - m^2,\, 6mn)\bigr) \;\sim\; 0 \quad\Longleftrightarrow\quad m = 0.
   $$
:::

::: {.proof}
把平面四元数看作高斯整数，$\ell(a, b) = (a + bi)^2$，而 $\overline{(a + bi)}(c + di) = s + ti$，所以两点的相对四元数是 $\ell(s, t)$，虚部为 $2st$，模为 $s^2 + t^2$。范数乘积减去内积平方恰是相对四元数虚部的平方，这就是第 1 款。代入 $(a, b, c, d) = (2n, m, 12n^2 - m^2, 6mn)$，交叉项相消后只剩 $s = 4n(6n^2 + m^2)$ 与 $t = m^3$。因 $s > 0$，亏量为零迫使 $m^3 = 0$。完整证明由 Lean 内核检查。
:::

这三条声明在严格端只用到 `OmegaInit` 与 `OmegaMath`，记录为 `strict_omega.axioms: []`；官方端记录为 `axioms: ["propext"]`，页面徽章显示的是官方端。$\theta = 1$ 时 $s = 28$、$t = 1$，公式给出 $\bigl(\frac{56}{785}\bigr)^2$，与上面的手算一致。射影核把对径点也读成同一条射线，所以第 3 款说的是：只要 $\theta \ne 0$，两档的圆点既不重合，也不互为对径。第 1 款的 $\Phi$ 按 Lean 的取法保留未约分的分子，而[第四章](ch04-heaps-and-lie-triple-curvature.md)的 $\Phi$ 约去公因子；$\kappa$ 不随正倍数改变，公式对两种取法都成立。

定理的陈述只涉及两个整数点；它们就是 $R_1(i\theta)$ 与 $R_2(i\theta)$，这由前面的通分得到，属手工推导。定理也没有谈到 $e^{i\theta}$ 本身，与真转角的关系同样是手工推导（以下设 $\theta > 0$，$\theta < 0$ 时对称）：第二档比第一档多转 $2\arctan\frac{t}{s} = 2\arctan\frac{\theta^3}{4(6 + \theta^2)}$，小角主项为 $\frac{\theta^3}{12}$；第一档落后真转角 $\theta - 2\arctan\frac{\theta}{2}$，主项同样是 $\frac{\theta^3}{12}$，第二档只落后约 $\frac{\theta^5}{720}$。所以在小角处，两档的差距几乎就是第一档自己的误差，亏量的主项为 $\frac{\theta^6}{144}$。

回到截断多项式：下面的算例展示了求值后的坐标误差。除另引定理处外，本节各例以及其间“公分母预算”一段的结论均为手工推导与整数穷举（`NUM`），不计入 Lean 验证。

::: {.example #ex-ch08-midpoint-tolerance-jumps title="四元数中点的共用分母何时下降，何时出现并列"}
取 [@ex-ch07-midpoint-drift-audit] 的中点 $P=(11+6U)/25$，其中 $U=3i+2j+k$ 且 $U^2=-14$。选取两个不同的有理单位四元数 $z,w$，使 $zw=wz=P^2$，并使两者在 $1,i,j,k$ 基底中的每个坐标与 $P$ 相差至多 $\epsilon$。记 $L$ 为能同时消去两因子全部坐标分母的最小正整数。

令 $\sigma=U/6$。有限几何和给出 $1+2\sum_{r=1}^{N}\sigma^r-P=-2\sigma^{N+1}(1+\sigma)/(1+7/18)$。二、三、四阶的最大坐标误差分别为 $7/25$、$49/225$ 和 $49/450$。将它们用作容差，表中对应的最小 $L$ 分别为 $1425$、$3175$ 和 $8775$。

每行的结果从所列容差起生效，持续到下一行的容差之前。最后一行适用于其后所有容差。数对 $(a,b)$ 表示因子 $(a+bU)/L$。

| 容差下端点 | 最小 $L$ | 达到最小值的无序因子对 |
| :---: | :---: | :--- |
| $49/450$ | $8775$ | $(2999,2204)$ 与 $(4679,1984)$ |
| $694/5625$ | $5625$ | $(1781,1426)$ 与 $(3125,1250)$ |
| $526/3175$ | $3175$ | $(871,816)$ 与 $(1879,684)$ |
| $358/1425$ | $1425$ | $(269,374)$ 与 $(941,286)$ |
| $38/75$ | $375$ | $(-25,100)$ 与 $(311,56)$ |
| $212/225$ | $225$ | $(-113,52)$ 与 $(223,8)$ |
| $322/225$ | $225$ | 保留上一对，并加入 $(-223,-8)$ 与 $(113,-52)$ |

可用整数逐项复核。第一行的因子对在四阶容差下已可行，此后只需检查 $L\le8775$。因 $P^2=(-383+132U)/625$ 的最简分母为 $625$，必有 $625\mid L^2$，即 $25\mid L$。两因子都与 $P^2$ 交换，故其虚部沿 $U$。对每个 $L=25,50,\ldots,8775$，枚举 $14b^2\le L^2$ 的整数 $b$，对 $L^2-14b^2$ 的每个整数平方根 $a$ 检查另一因子的分子。由 $w=\overline zP^2$ 得 $c=(-383a+1848b)/625$ 与 $d=(132a+383b)/625$。

保留 $c,d$ 均为整数、$(a,b)\ne(c,d)$、$\gcd(L,a,b,c,d)=1$ 的无序对。每对从容差 $\max(|25a-11L|,3|25b-6L|,|25c-11L|,3|25d-6L|)/(25L)$ 起可用。所得 $108$ 对按此容差依次进入，每次取最小 $L$ 并保留该分母下的全部并列，便得到表中各行。
:::

::: {.example #ex-ch08-cayley-first-product-tolerance title="两步凯莱乘积的最小坐标误差"}
取 $t=2/5$，精确凯莱步为 $P=(21+20i)/29$。三阶规范截断的最大坐标误差是 $32/725$。以此为每一步的容差，并要求两个有理复数因子各自的最小公分母至多为 $28$。这里的最小公分母是能同时消去两坐标分母的最小正整数。

相对于目标 $P^2=(41+840i)/841$，乘积的最小最大坐标误差是 $1/841$。唯一达到此值的无序因子对是 $z=(5+5i)/7$ 与 $w=(11+10i)/15$。乘积为 $1/21+i$，有号坐标误差为 $(-20/17661,1/841)$，模长平方偏差 $\bigl\lvert\lvert zw\rvert^2-1\bigr\rvert$ 为 $1/441$。

可用整数验算端点。把因子写成 $(a+bi)/d$，其中 $1\le d\le28$、$\gcd(a,b,d)=1$，并令 $493d\le725a\le557d$、$468d\le725b\le532d$。用分母 $D=df$ 写两因子的乘积为 $(X+Yi)/D$。若虚部误差至多为 $1/841$，则 $0\le D-Y\le2D/841<2$，因为 $D\le784$。51 个因子组成的无序对中，有 29 对满足 $D-Y=0$，另有 15 对满足 $D-Y=1$ 且 $2D\ge841$。其中只有上述因子对还满足实部条件 $\lvert841X-41D\rvert\le D$。它的虚部误差恰为 $1/841$，故任何更小的容差都无法达到。

若两步共用同一个因子，则 $z^2$ 的最小最大坐标误差增至 $E=1851/142129$，仅由 $z=(19+18i)/26$ 达到。平方为 $(37+684i)/676$，有号坐标误差为 $(3401/568516,1851/142129)$，模长平方偏差为 $12249/456976$。

平方的实部为 $(a+b)(a-b)/d^2$。若实部误差至多为 $E$，该实部为正且至多为 $8780/142129$。由 $a+b\ge961d/725$ 与 $d\le28$ 可知 $a-b=1$、$d\ge22$。在剩余分母内，只有 $(16+15i)/22$ 和 $(19+18i)/26$ 的平方满足虚部容差，其中只有后者也满足实部容差，其虚部误差恰为 $E$。

若允许两个因子不同，但要求一个正整数 $d\le28$ 能同时消去四个坐标的分母，则最小误差为 $5158/613089$。唯一达到此值的无序因子对是 $(19+19i)/27$ 与 $(20+18i)/27$，其四个坐标的最小公分母为 $27$。乘积为 $(38+722i)/729$，有号坐标误差为 $(2069/613089,-5158/613089)$。因此，共用分母的最小误差严格介于各自选分母与共用因子时的最小误差之间。

取最小公分母 $d$，把两因子写成 $(a+bi)/d$ 与 $(c+ei)/d$，要求 $\gcd(a,b,c,e,d)=1$。分子 $a,c$ 和 $b,e$ 分别落在上面给出的实部和虚部区间内。令 $X=ac-be$、$Y=ae+bc$。将乘积误差的分母消去，误差至多为 $5158/613089$ 等价于 $729|841X-41d^2|$ 与 $729|841Y-840d^2|$ 均至多为 $5158d^2$。逐一验算 $133$ 个无序因子对，虚部不等式留下 $20$ 对，其中只有上面给出的因子对满足实部不等式，其虚部误差的绝对值恰好达到容差。
:::

::: {.example #ex-ch08-cayley-jet-denominator title="达到射流截断精度的最小公分母"}
有限几何和给出的截断误差也可用作保模计算的精度门槛。取 $t=2/5$，记 $C(u)=(1-u^2+2iu)/(1+u^2)$，则精确步为 $P=C(t)=(21+20i)/29$。将两个有限和乘以 $1+t^2$ 后相减，得到截断值减精确值的有号误差。若 $N=2m$，误差为 $(-1)^m\varepsilon_N(t,-1)$；若 $N=2m+1$，误差为 $(-1)^m\varepsilon_N(1,t)$，其中 $\varepsilon_N=2t^{N+1}/(1+t^2)$。这也是 $N\ge2$ 时两坐标误差绝对值的最大值。

仿照第七章的中点步，要求有理因子 $z,w$ 各自严格保模，并要求 $z\ne w$、$zw=P^2$。当四个坐标相对 $P$ 的误差绝对值都不超过 $\varepsilon_N$ 时，最小公分母为 $d_N=29(q^2+1)/2$，其中 $q$ 是满足下式的最小正奇数。

$$
29\varepsilon_N(q^2+1)\ge40+42q.
$$

唯一的无序最优因子对是 $PC(1/q),PC(-1/q)$。以下是几阶的精确算例。

| 阶数 $N$ | 误差上限 $\varepsilon_N$ | $q$ | 最小公分母 $d_N$ |
| :---: | :---: | :---: | :---: |
| $2$ | $16/145$ | $15$ | $3\,277$ |
| $4$ | $64/3625$ | $83$ | $99\,905$ |
| $12$ | $16384/1416015625$ | $125\,171$ | $227\,182\,799\,009$ |

手工推导如下。因 $\varepsilon_N\le16/145<20/29$，两个因子都在第一象限。由单位模长与精确乘积，交换次序后可写成 $PC(u),PC(-u)$，其中 $u=p/k\in(0,1)$ 是既约分数。设 $C(u)=(R+iS)/D$ 为本原整数三元组。由互素性，$D=(k^2+p^2)/g$ 为奇数，且仅在 $p,k$ 均为奇数时 $g=2$，其余情形 $g=1$。由 $P^2$ 的虚部可知公分母必为 $29m$。因 $29m(z+w)$ 与 $29m(z-w)$ 的坐标均为整数，得到 $D\mid2mR$ 与 $D\mid2mS$，故 $D\mid m$。因此这对因子的最小公分母恰为 $29D$。

四个坐标的最大误差为 $E(u)=(40u^2+42u)/(29(1+u^2))$，在 $0<u<1$ 上严格递增。上式给出 $E(1/q)\le\varepsilon_N$，且 $q\ge15$。前一个奇数 $q-2$ 超出误差上限，故任一可行参数满足 $p/k<1/(q-2)$。若 $p\ge2$，则 $D>2((q-2)^2+1)>(q^2+1)/2$。若 $p=1$ 且 $k$ 为偶数，则 $D\ge(q-1)^2+1>(q^2+1)/2$。若 $p=1$ 且 $k$ 为奇数，则 $k\ge q$，且只有 $k=q$ 取得最小公分母。

在四元数中也可用截断误差来定容差。取 [@ex-ch07-midpoint-drift-audit] 中的参数 $\sigma=(1/2,1/3,1/6)$，记 $r=\|\sigma\|_2^2=7/18$。沿 $t\sigma$ 展开凯莱式，在 $t=1$ 处求值，到十四阶为止的标量部与向量部分别为 $1+2\sum_{k=1}^7(-r)^k$ 与 $2\sigma\sum_{k=0}^6(-r)^k$。减去精确中点 $P=(11,18,12,6)/25$，有限等比和给出的误差为 $(2r,-2\sigma)(-r)^7/(1+r)$，最大坐标误差为 $\varepsilon=823543/850305600$。

选一个有理单位四元数 $R$，要求 $(PR,\bar RP)$ 和 $(P\bar R,RP)$ 各含两个不同的因子，且每个因子与 $P$ 的各坐标之差的绝对值都至多为 $\varepsilon$。两对因子的有序乘积都恰为 $P^2$。整数穷举给出四个因子的最小公分母 $18609075$，只有 $R=(744362,\pm(535,152,1086))/744363$ 取得此值，其中向量部整体取同一符号。取正向量部时，两对因子的最大坐标误差依次为 $18022/18609075$ 与 $18023/18609075$。

为复算端点，写 $25P=X=(11,b)$、$b=(18,12,6)$，并将 $R=T/D=(D-s,V)/D$ 写成最简形式。每对因子的最小公分母都是 $25D$。若素数 $\ell\ne5$ 能同时约去 $25D$ 与两因子分子 $XT,\bar TX$，则由 $\bar X(XT)=625T$ 得 $\ell$ 同时整除 $D$ 和 $T$ 的每个坐标。若素数为 $5$，则由 $XT+\overline{\bar TX}=22T$ 和 $\|T\|_2^2=D^2$ 得到同样的矛盾。将 $T$ 换成 $\bar T$ 即覆盖另一对。

因两因子相异，$s>0$。由 $\|PR-P\|_2^2=2s/D\le4\varepsilon^2$ 可知，在公分母预算 $20000000$ 内，整数 $s$ 只能为 $1$，且 $533025\le D\le800000$。枚举平方范数为奇数的整数向量 $V$，取 $D=(\|V\|_2^2+1)/2$，每对 $\{V,-V\}$ 只保留首个非零坐标为正的向量。对两种取向取最大值，各坐标的上界由对应的偏移量与点积或叉积项的绝对值相加得到。两个符号都符合容差，恰当且仅当
$$
M(V)=\max\left\{11+|b\cdot V|,\ \max_{1\le j\le3}\bigl(|(b\times V)_j|+|b_j|+11|V_j|\bigr)\right\}
\le25D\varepsilon.
$$
先用 $M(V)\le19370$ 限制末坐标的整数区间，再用上式逐一验算，得到 $307983$ 个符号对，其中仅上面给出的符号对达到最小公分母。
:::

::: {.example #ex-ch08-cayley-primitive-shared-denominator title="本原有理圆点的最小公分母"}
上一例用 $P=(21+20i)/29$ 的截断误差反求最小公分母。现在让圆点随本原毕达哥拉斯三元组变化，先给定公分母预算，再求最小误差。取正整数 $a,b,h$，满足 $a^2+b^2=h^2$ 且 $\gcd(a,b,h)=1$。记 $P=(a+bi)/h$、$m=\min(a,b)$、$M=\max(a,b)$，并令 $C(u)=(1-u^2+2iu)/(1+u^2)$。要求两个相异的有理单位因子 $z,w$ 满足 $zw=P^2$。公分母是使四个坐标都化为整数的最小正整数乘数，误差取四个坐标相对 $P$ 的最大绝对偏差。

预算 $B<h$ 时无解。若 $B\ge h$，取满足 $h(q^2+1)/2\le B$ 的最大正奇数 $q$。唯一使误差最小的无序因子对为 $\{PC(1/q),PC(-1/q)\}$，最小误差和该对的公分母分别为

$$
E_B=\frac{2(m+Mq)}{h(1+q^2)},\qquad d=\frac{h(q^2+1)}{2}.
$$

由本原性与平方等式可知 $a,b,h$ 两两互素，且模 $4$ 可知两条直角边奇偶相异，故 $h$ 为奇数。$P^2$ 的虚部 $2ab/h^2$ 已约分，因此任何公分母 $d$ 都满足 $h^2\mid d^2$，从而 $h\mid d$。两个相对因子都是单位圆点，乘积为一，故互为共轭，可写作 $z/P=(R+iS)/D$ 与 $w/P=(R-iS)/D$，其中 $\gcd(R,S,D)=1$ 且 $D>0$。等式 $R^2+S^2=D^2$ 模 $4$ 可知 $D$ 为奇数。若 $d=hj$，则 $d(z+w)=2j(a+bi)R/D$ 与 $d(z-w)=2ij(a+bi)S/D$ 的坐标均为整数。由 $\gcd(a,b)=1$ 得 $D\mid 2jR$ 且 $D\mid 2jS$，进而 $D\mid j$。反过来，$hD$ 也能使四个坐标都化为整数，因此就是最小公分母。

因子相异，故相对单位点既非 $1$ 也非 $-1$。交换两个因子可使 $S>0$，此时取 $u=S/(D+R)$，便有 $z/P=C(u)$。将 $u$ 写成最简分数 $u=p/k>0$。三项 $k^2-p^2,2kp,k^2+p^2$ 的公因数没有奇素因子，且模 $4$ 可知仅在 $p,k$ 同为奇数时恰有因子 $2$。因此 $D=(k^2+p^2)/2$（同为奇数）或 $D=k^2+p^2$（奇偶相异）。若 $u\ne1$，$p,k$ 中较大的整数至少为 $2$，同为奇数时至少为 $3$，所以 $D\ge5$。因此 $h\le B<5h$ 时只有 $q=1$ 所给的因子对 $\{iP,-iP\}$。

置 $A=2u^2/(1+u^2)$、$L=2u/(1+u^2)$。两个坐标的最大偏差分别为 $(aA+bL)/h$ 和 $(bA+aL)/h$。当 $0<u\le1$ 时，$L\ge A$，故总误差为 $(mA+ML)/h$。在这个区间内 $A$ 严格递增，$L=2/(u+1/u)$ 也递增，所以总误差严格递增。当 $u>1$ 时，$A>1$，故误差大于 $M/h$。若 $B\ge5h$，可取 $u=1/3$ 得误差 $(m+3M)/(5h)<M/h$，所以只需在 $0<u\le1$ 内最小化。

此时 $q\ge3$，且 $B/h<((q+2)^2+1)/2$。若 $p/k\le1/q$ 且 $p\ge2$，则 $k\ge pq$，从而 $D\ge2(q^2+1)>((q+2)^2+1)/2$。若 $p=1$ 且 $k$ 为偶数，则 $k\ge q+1$，同样有 $D\ge(q+1)^2+1>((q+2)^2+1)/2$。若 $p=1$ 且 $k$ 为奇数，预算直接给出 $k\le q$。故 $1/q$ 是最小的可行参数，其误差即为 $E_B$。

再把截断误差用作容差。令 $t=b/(h+a)$，则 $0<t<1$ 且 $C(t)=P$。截断有限和 $J_N(t)=1+2\sum_{j=1}^N(it)^j$ 满足 $J_N(t)-P=-2(it)^{N+1}(1+it)/(1+t^2)$，因此对一切 $N\ge0$，最大坐标误差为 $\varepsilon_N=2t^{N+1}/(1+t^2)$。要让两个因子都落在这一容差内，只需取满足

$$
h\varepsilon_N(q^2+1)\ge 2(m+Mq)
$$

的最小正奇数 $q$，这时最小公分母为 $h(q^2+1)/2$。

例如 $t=3/4$ 时 $P=(7+24i)/25$。二阶、三阶的容差分别为 $27/50$ 和 $81/200$，都介于 $q=5$ 的误差 $127/325$ 与 $q=3$ 的误差 $79/125$ 之间，故最小公分母同为 $325$，最优因子对为 $\{(-36+323i)/325,(204+253i)/325\}$，其中一个因子的实部为负。四阶容差 $243/800$ 介于 $q=7$ 的误差 $7/25$ 与 $q=5$ 的误差 $127/325$ 之间，最小公分母升至 $625$。
:::

::: {.example #ex-ch08-cayley-half-truncation title="有理点 $\eta = 1/2$ 映射到 $(3/5, 4/5)$ 的五档截断误差表"}
取 $\eta = \frac{1}{2}$。未截断的零公理有理凯莱映射（[@thm-ch08-cayley-circle-unit]，取 $p = 1, q = 2$）一步命中精确毕达哥拉斯有理点 $\bigl(\frac{3}{5}, \frac{4}{5}\bigr)$，误差恒为 $0/1$。若改将 $J_N(\mathbb{Q})$ 中次数至多 $N$ 的规范多项式代表元 $U_N(\eta)$、$V_N(\eta)$ 在非零点 $\eta = \frac{1}{2}$ 处求值（注意非零点求值不下沉至商环），则截断余项在 $N = 2, 4, 6, 8, 12$ 处呈现精确的等比交错分数（手工推导）：

| 截断阶 $N$ | 规范多项式值 $U_N(\frac{1}{2})$ | 精确余弦误差 $U_N(\frac{1}{2}) - \frac{3}{5}$ | 规范多项式值 $V_N(\frac{1}{2})$ | 精确正弦误差 $V_N(\frac{1}{2}) - \frac{4}{5}$ |
| :---: | :---: | :---: | :---: | :---: |
| $2$ | $1/2$ | $-1/10$ | $1$ | $+1/5$ |
| $4$ | $5/8$ | $+1/40$ | $3/4$ | $-1/20$ |
| $6$ | $19/32$ | $-1/160$ | $13/16$ | $+1/80$ |
| $8$ | $77/128$ | $+1/640$ | $51/64$ | $-1/320$ |
| $12$ | $1229/2048$ | $+1/10240$ | $819/1024$ | $-1/5120$ |

可见每将截断阶提高 $2$，规范截断多项式误差恰好乘以公比 $-\frac{1}{4}$；若不作模 $\eta^{N+1}$ 二次截断而直接嵌套求值 $\bigl(\mathrm{Cos}_N(2\,\mathrm{Atan}_N(\frac{1}{2})),\; \mathrm{Sin}_N(2\,\mathrm{Atan}_N(\frac{1}{2}))\bigr)$，则在 $N = 12$ 处仍残留有号误差 $+1.235579 \times 10^{-5}$ 与 $-9.267049 \times 10^{-6}$——而原生有理凯莱分数在一步之内早已精准落定于 $(\frac{3}{5}, \frac{4}{5})$。

同样的截断误差可以作为逐步选取有理近似的容差。取 $t=2/5$，精确步进为 $P=(21+20i)/29$，三阶多项式求值的最大坐标误差为 $32/725$。让两步各自满足这个容差，并要求每步的两个坐标能用同一个不超过 $28$ 的正整数清除分母。此时分母约束作用在两个因子上，允许乘积使用更大的分母。

例如 $z_1=(5+5i)/7$ 和 $z_2=(7+7i)/10$ 的最大坐标误差分别为 $5/203$ 和 $7/290$，均满足上述逐步条件。两者的模平方分别为 $50/49$ 和 $49/50$，相乘正好为 $1$，所以 $z_1z_2=i$。精确值 $P^2=(41+840i)/841$ 的实部仍与该乘积相差 $41/841$，超过逐步容差 $32/725$。即使两步后的模恰为 $1$，也须另行核对坐标误差。
:::

::: {.example #ex-ch08-cayley-first-exact-grid title="两个不同因子精确相乘所需的最小公分母"}
取 $t=2/5$，精确凯莱步为 $P=(21+20i)/29$。三阶截断 $(1-2t^2)+i(2t-2t^3)$ 的最大坐标误差为 $32/725$。允许两个不同的有理复数因子 $z,w$，令它们相对 $P$ 的各坐标误差都不超过 $32/725$。在 $zw=P^2$ 的条件下，能同时消去四个坐标分母的最小正整数 $d$ 为 $1160$。唯一的无序因子对是 $(800+800i)/1160$ 与 $(881+799i)/1160$。它们的有号坐标误差分别为 $(-40,0)/1160$ 和 $(41,-1)/1160$，模长平方分别为 $800/841$ 与 $841/800$，乘积恰为单位模长的精确步 $P^2=(41+840i)/841$。

为核查最小性，写 $z=(a+bi)/d$、$w=(c+ei)/d$。$\operatorname{Im}(P^2)$ 的既约分母 $841$ 必须整除 $d^2$，故 $d=29m$。对每个 $1\le m\le40$，取满足 $493m\le25a\le557m$ 与 $468m\le25b\le532m$ 的整数对 $(a,b)$。由 $(a+bi)(c+ei)=(41+840i)m^2$ 求出唯一可能的另一因子。

$$
(c,e)=\frac{m^2}{a^2+b^2}(41a+840b,\ 840a-41b).
$$

保留落在同一容差框内的整数对 $(c,e)$，并要求按字典序 $(a,b)<(c,e)$，使每个相异因子组成的无序对恰好计一次。逐一核查 $145200$ 个候选，$m<40$ 时无解，$m=40$ 时仅得上述因子对。

若像第 7 章的中点步那样要求每一步都保持单位模长，仍用同一个闭容差框并要求两因子相异，最小公分母升至 $17777=29\cdot613$。唯一的无序因子对来自绕 $P$ 的两个反向凯莱转动：

$$
z=P\frac{612+35i}{613}=\frac{12152+12975i}{17777},\qquad
w=P\frac{612-35i}{613}=\frac{13552+11505i}{17777}.
$$

由 $612^2+35^2=613^2$ 可知两因子都具有单位模长，且 $zw=P^2$。两因子的最大坐标误差为 $755/17777<32/725$。

单位模长将上面的网格核查缩减为整数平方检验。对每个 $1\le m\le613$ 和容差框内的整数 $a$，仅当 $d^2-a^2$ 是完全平方数且其正平方根 $b$ 落在容差框内时保留 $(a,b)$。此时 $a^2+b^2=d^2$，上式的系数化为 $1/841$。沿用相同的整性、容差与字典序判据。共检验 $481793$ 个平方候选，$m<613$ 时无解，$m=613$ 时仅得上述一对。

若把公分母预算压到 $17776$，允许坐标误差取任意值，仍要求两因子不同、逐步保模且乘积为 $P^2$，那么最小的最大坐标误差是 $713/15805>32/725$。唯一的无序因子对来自参数为 $\pm1/33$ 的反向凯莱转动。

$$
\begin{aligned}
z&=P\frac{544+33i}{545}=\frac{10764+11573i}{15805},\\
w&=P\frac{544-33i}{545}=\frac{12084+10187i}{15805}.
\end{aligned}
$$

这对因子的最大偏差出现在 $w$ 的虚部。用达到的误差 $713/15805$ 作闭容差框，沿用上述整数平方检验，只需扫描 $1\le m\le612$。共检验 $490804$ 个平方候选，容差框内仅得上述一对，因此任何更小的容差都无法实现。
:::

**公分母预算下的最小误差。** 仍要求两个因子相异、各有单位模长且满足 $zw=P^2$。给定公分母预算 $B\ge145$（整数），令 $M=\lfloor B/29\rfloor$，取满足 $(q^2+1)/2\le M$ 的最大正奇数 $q$。相对 $P$ 的四个绝对坐标误差中，最大值的最小值为

$$
E_B=\frac{40+42q}{29(1+q^2)}.
$$

记 $C(u)=(1-u^2+2iu)/(1+u^2)$。唯一的无序最优因子对是 $PC(1/q),PC(-1/q)$，其最小公分母为 $29(q^2+1)/2$。最优误差只在这些公分母阈值下降。

预算 $145$ 时，$PC(1/3),PC(-1/3)$ 给出误差 $83/145<20/29$。有界分母的单位圆有理点只有有限多个，故最优因子对存在，且两因子的实部和虚部均为正。因此 $\operatorname{Re}(z/P)>0$，又因 $w/P=\overline{z/P}$ 且两因子相异，交换次序后可写成 $z=PC(u),w=PC(-u)$，其中 $u=\operatorname{Im}(z/P)/(1+\operatorname{Re}(z/P))=p/k\in(0,1)$，且 $p/k$ 已约至最简。

将 $C(u)$ 写成既约整数三元组 $(R+iS)/D$。因 $p,k$ 互素，$k^2-p^2,2pk,k^2+p^2$ 没有公奇素因子。同为奇数时，$k^2+p^2$ 模 $4$ 余 $2$，所以 $D=(k^2+p^2)/2$。否则 $D=k^2+p^2$。两种情形下 $D$ 均为奇数。公分母 $d$ 必为 $29m$，而 $d(z+w)$ 与 $d(z-w)$ 的坐标为整数，结合 $\gcd(42,40)=2$，得到 $D\mid 2mR$ 和 $D\mid 2mS$。由 $\gcd(R,S,D)=1$ 及 $D$ 为奇数可知 $D\mid m$。反过来，$29D$ 能消去四个分母，故最小公分母恰为 $29D$，预算条件即 $D\le M$。

设 $p/k\le1/q$。若 $p\ge2$，则 $k\ge pq$，故 $D\ge2(q^2+1)>M$。若 $p=1$ 且 $k$ 为偶数，则 $k\ge q+1$，故 $D\ge(q+1)^2+1>M$。这两个不等式都来自 $q\ge3$ 和 $M<((q+2)^2+1)/2$。若 $p=1$ 且 $k$ 为奇数，预算直接给出 $k\le q$，而 $k=q$ 可行。因此可行的最小正参数为 $1/q$。

令 $A=2u^2/(1+u^2)$、$L=2u/(1+u^2)$。两个因子的最大实部偏差和最大虚部偏差分别为 $(21A+20L)/29$ 和 $(20A+21L)/29$。在 $0<u<1$ 上，$L>A$，所以最大坐标误差是 $E(u)=(40u^2+42u)/(29(1+u^2))$。对 $0<u<v<1$ 有

$$
29(1+u^2)(1+v^2)(E(v)-E(u))
=(v-u)(40(v+u)+42(1-uv))>0.
$$

严格单调性给出最小误差及其唯一的无序因子对。

这套“纯有理形式幂级数系数 $\to$ 经典实分析阴影”的双向结构，也同样照亮了经典自指超越方程 $\cos\theta = \theta$ 的道蒂不动点 $\theta^* \approx 0.739085$。这个数是超越数（文献结果，未在本书形式化）：由林德曼—魏尔斯特拉斯定理，非零代数数的余弦必为超越数，故 $\theta^*$ 若为代数数便与 $\cos\theta^*=\theta^*$ 矛盾。在所钉内核中，经典实分析层面的冻结定理揭示：哪怕是超越数 $\theta^*$，其全部展开系数依然诞生于纯有理形式幂级数环 $\mathbb{Q}[[X]]$ 的形式复合逆：

::: {.theorem #thm-ch08-dottie-rational-inverse-endpoint title="道蒂余弦不动点的有理形式复合逆级数端点收敛定理" lean="D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint"}
在有理形式幂级数环 $\mathbb{Q}[[X]]$ 中，定义奇次反正弦形式幂级数 $\mathrm{arcsine} = \sum_{n=0}^{\infty} \alpha_n X^n$，其中偶次项 $\alpha_{2k} = 0$、奇次项 $\alpha_{2k+1} = \binom{2k}{k} / \bigl(4^k (2k+1)\bigr)$，并置正向级数 $\mathrm{forward} := 2X + 2\,\mathrm{arcsine} \in \mathbb{Q}[[X]]$ 及其形式复合逆 $\mathrm{inverse} \in \mathbb{Q}[[X]]$（满足 $\mathrm{forward}(\mathrm{inverse}(X)) = X$）。则存在唯一正实数 $\theta \in (0, 1)$ 满足 $\cos\theta = \theta$（对一切 $t > 0$ 且 $\cos t = t$ 必有 $t = \theta$），且纯有理系数级数在 $\pi$ 处绝对可和并收敛于 $\theta$：

$$
\sum_{n=0}^{\infty} \bigl\lvert(\operatorname{coeff}_n(\mathrm{inverse}) : \mathbb{R})\bigr\rvert\,\pi^n < \infty, \qquad \sum_{n=0}^{\infty} (\operatorname{coeff}_n(\mathrm{inverse}) : \mathbb{R})\,\pi^n = \theta.
$$
:::

::: {.proof}
将复平面映射 $z \mapsto z + \sin z$ 借收缩迭代 $z \mapsto (w + z - \sin z)/2$ 在开盘 $\lvert w\rvert < \frac{7}{4}$ 上唯一求逆，证明复合函数 $y \mapsto \sin(\mathrm{selectedInverse}(y/2))$ 在闭盘 $\lvert y\rvert \le \frac{13}{4}$ 上全纯且在实轴上取实值；借幂级数复合逆唯一性将其泰勒系数逐项等同于有理形式逆级数 $\mathrm{inverse}$ 的系数；最后因 $\pi < \frac{13}{4}$ 落于收敛圆盘内部，在 $y = \pi$ 处求值即得绝对可和性并满足 $\cos\theta = \theta$ 及在 $(0, \infty)$ 上的唯一性。完整证明由 Lean 内核检查。
:::

请注意 [@thm-ch08-cayley-circle-unit] 与 [@thm-ch08-dottie-rational-inverse-endpoint] 的认识论分层：前者驻留在零公理 `OmegaMath` 内核中，连 $\pi$ 与 $\mathbb{R}$ 都从未提及；后者则架起通往经典实分析阴影层的严格桥梁——它说明在经典弧度坐标下被迫陷入超越数 $\theta^*$ 的自指方程，在系数的底层基因上依然是 $\mathbb{Q}[[X]]$ 的有理对象。换到本书原生的保真度坐标 $\kappa \in [0, 1]$（$\cos\theta = 2\kappa - 1$），这个点落在 $\kappa = \frac{1 + \theta^*}{2} \approx 0.869543$，仍是超越数。对合 $\kappa \mapsto 1 - \kappa$ 的自对偶不动点则是另一个点：它由线性有理方程 $\kappa = 1 - \kappa \iff \kappa^* = \frac{1}{2}$ 给出，对应 $\cos\theta = 0$（手工推导）。


::: {.example #ex-ch08-quaternion-commuting-denominator title="四元数中点在对易条件下的最小公共分母"}
沿用 [@ex-ch07-midpoint-drift-audit] 的参数 $\sigma=i/2+j/3+k/6$ 和中点 $P=(11,18,12,6)/25$，坐标顺序为 $1,i,j,k$。四阶规范多项式 $1+2\sum_{r=1}^{4}\sigma^r$ 与 $P$ 的最大坐标误差是 $49/450$，由 $\sigma^2=-7/18$ 直接算得。取两个不同的有理单位四元数 $z,w$，要求 $zw=wz=P^2$，且两者各坐标与 $P$ 的对应坐标相差至多 $49/450$。同时消去八个坐标分母的最小正整数至少为 $8775$，恰有下列一对在两种次序下达到：

$$
\frac{(2999,6612,4408,2204)}{8775},\qquad
\frac{(4679,5952,3968,1984)}{8775}.
$$

它们各自的最大坐标误差为 $862/8775$ 和 $818/8775$。仅要求有序乘积 $zw=P^2$ 时，$(832,1066,594,547)/1575$ 与 $(532,1286,594,437)/1575$ 依次相乘也满足两因子的范数和容差条件。这两个因子互不对易。

令 $U=3i+2j+k$，则 $U^2=-14$。两个因子都与非实四元数 $P^2$ 对易。四元数交换子的虚部是虚部向量叉积的两倍，故两个因子都属于 $\mathbb{Q}+\mathbb{Q}U$。写 $R=\overline P z=(A+BU)/D$，其中 $\gcd(A,B,D)=1$，$D>0$，并且 $z=PR$、$w=\overline R P$。取公分母 $25D$，记 $X=11+6U$，则两分子为 $X(A+BU)$ 和 $(A-BU)X$。若素数 $p\ne5$ 同时整除公分母和两分子的全部坐标，因 $X\overline X=625$，便有 $p\mid A,B,D$。若 $p=5$，将第二分子取共轭后与第一分子相加，得 $22(A+BU)$，故 $5\mid A,B$，再由 $A^2+14B^2=D^2$ 得 $5\mid D$。两种情形都与互素矛盾，所以最小公共分母恰为 $25D$。

$R=1$ 会使两因子相同，$R=-1$ 会超出容差。其余有理点由 $\lvert B\rvert/(D+A)=m/n$ 参数化，其中 $m,n$ 为互素正整数。约分前，相对四元数的标量分子、虚部系数分子和分母为 $n^2-14m^2$、$\pm2mn$ 和 $n^2+14m^2$。三者的最大公因数整除 $14$。事实上，公共素因子除 $2$ 外必整除 $m$ 或 $n$，由互素性和分母可知它只能是 $7$，且只出现一次。因子 $2$ 也只可能在 $n$ 为偶数时出现一次。

两实部误差绝对值的较大者为 $(308m^2+168mn)/(25(n^2+14m^2))$。容差要求 $49n^2-3024mn-4858m^2\ge0$。若 $n\le63m$，左侧至多为 $63mn-4858m^2\le-889m^2$，所以 $n>63m$。若公共分母至多为 $8775$，则 $D\le351$，且 $n^2+14m^2\le14\cdot351$。因此 $m=1$，$64\le n\le70$。前六个整数都不是 $7$ 的倍数，约分因子至多为 $2$，无法使 $D\le351$。$n=70$ 给出 $A=349$、$B=\pm10$、$D=351$。代入 $z,w$ 即得所列两种次序。
:::

::: {.example #ex-ch08-cayley-product-tolerance title="两步凯莱乘积的坐标容差与平方模偏差"}
取 $t=2/5$，精确凯莱步为 $P=(21+20i)/29$。三次截断求值的最大坐标误差为 $\epsilon=32/725$。选择两个有理复数 $z,w$，要求每个因子的最小公分母至多为 $28$、两个坐标各自与 $P$ 相差至多 $\epsilon$，同时要求乘积的两个坐标各自与 $P^2=(41+840i)/841$ 相差至多 $\epsilon$。

在这些条件下，平方模偏差 $\bigl\lvert\lvert zw\rvert^2-1\bigr\rvert$ 的最小值为 $1/419904$，唯一达到它的无序因子对为 $(18+17i)/24$ 和 $(19+18i)/27$。乘积为 $(36+647i)/648$，其两个坐标的有号误差分别为 $103/15138$ 和 $-193/544968$。

可用整数算术复核。将因子写成 $(a+bi)/d$，取 $1\le d\le28$、$\gcd(a,b,d)=1$，分子范围由 $493d\le725a\le557d$ 与 $468d\le725b\le532d$ 给出。对于因子 $(a+bi)/d$ 与 $(c+ei)/f$，偏差的分子为 $\lvert(a^2+b^2)(c^2+e^2)-(df)^2\rvert$，分母为 $(df)^2$。若偏差为正且至多为 $1/648^2$，则 $648\le df\le784$，所以该整数必为 $1$。在满足这一分母范围的十一组无序分母对中，仅上述因子对给出整数 $1$。平方模恰为 $1$ 的七组无序因子对中，六组乘积为 $i$，一组为 $(36+323i)/325$。两种乘积的最大坐标误差分别为 $41/841$ 和 $16951/273325$。因此，保持因子的约束时，乘积容差放宽到 $41/841$ 才首次允许平方模恰为 $1$。
:::

::: {.example #ex-ch08-quaternion-truncation-denominator title="四元数中点的三、四阶截断容差与最小公共分母"}
回到 [@ex-ch07-midpoint-drift-audit] 的中点 $P=X/25$，其中 $X=(11,18,12,6)$，凯莱参数为纯虚四元数 $\sigma=i/2+j/3+k/6$。设 $J_N=1+2\sum_{k=1}^N\sigma^k$。由有限几何和及 $\sigma^2=-7/18$ 得 $J_N-P=-2\sigma^{N+1}(1+\sigma)/(1+7/18)$，所以三阶与四阶的最大坐标误差 $\epsilon_N=\lVert J_N-P\rVert_\infty$ 分别为 $49/225$ 和 $49/450$。

要求两个不同的有理单位四元数 $z,w$ 满足有序乘积 $zw=P^2$，且各自与 $P$ 的最大坐标距离至多为 $\epsilon_N$。容差减半时，能同时清除两者坐标分母的最小正整数由 $475$ 增至 $1575$。两个分母上的有序解分别有 $4$ 个和 $1$ 个。四阶的唯一一对按顺序为 $(832,1066,594,547)/1575$ 和 $(532,1286,594,437)/1575$。

这个最小性可用整数穷举来核验。写 $R=\bar P z=(A,V)/D$ 为既约的单位四元数，便有 $z=PR$、$w=\bar R P$。两者以 $25D$ 为分母的分子为 $X(A,V)$ 和 $(A,-V)X$。若某个素数同时整除 $25D$ 与这两个分子的所有坐标，且该素数异于 $5$，则 $X$ 在模该素数下可逆，因为 $X\bar X=625$，这与 $(A,V)/D$ 既约矛盾。若该素数为 $5$，将第二个分子共轭后加到第一个上，得到 $22(A,V)$。模 $5$ 因而 $(A,V)$ 的各坐标都为零，这同样与单位范数等式和既约性矛盾。所以最小公共分母正是 $25D$。

令 $s=D-A$。单位范数与四个坐标的误差界给出 $2s/D=\lVert R-1\rVert_2^2=\lVert z-P\rVert_2^2\le 4\epsilon_N^2$。由于两因子不同，$s\ge 1$。三阶只需检验 $11\le D\le19$，四阶只需检验 $43\le D\le63$，在各自区间内均有 $s=1$。此时令 $b=(18,12,6)$，枚举 $\lVert V\rVert_2^2=2D-1$ 的整数向量，并以 $\lfloor25D\epsilon_N\rfloor$ 为上界检验误差分子

$$
C(V)=\max\Bigl\{11+\lvert b\cdot V\rvert,\ \max_{1\le j\le3}\bigl(\lvert(b\times V)_j-b_j\rvert+11\lvert V_j\rvert\bigr)\Bigr\}.
$$

首次通过的 $D$ 分别为 $19$ 和 $63$。三阶在 $D=19$ 处通过的 $V$ 为 $(-1,0,-6)$、$(1,6,0)$、$(-1,-6,0)$、$(1,0,-6)$，四阶在 $D=63$ 处只有 $(-10,0,5)$ 通过。
:::

::: {.example #ex-ch08-midpoint-denominator-endpoint title="四元数中点在千分之一容差下的最小公分母"}
取 [@ex-ch07-midpoint-drift-audit] 中的中点 $P=(11,18,12,6)/25$。选取两个不同的有理单位四元数 $z,w$，要求 $zw=P^2$，且两者的各坐标与 $P$ 的对应坐标相差至多 $1/1000$。使八个坐标同时成为整数的最小清分母因子为 $17428025$。达到该值的有序对只有一组：

$$
z=\frac{(7650938,12565594,8351236,4190693)}{17428025},\qquad
w=\frac{(7685702,12554198,8348024,4167571)}{17428025}.
$$

两因子的最大坐标误差分别为 $17416/17428025$ 和 $17428/17428025$。

沿用 [@ex-ch08-quaternion-truncation-denominator] 的相对四元数 $R=(D-s,V)/D$。公共分母为 $25D$。当 $s=1$ 时，最大坐标误差为 $C(V)/(25D)$。

相对四元数取 $D=698453$、$s=1$、$V=(520,148,1051)$ 时，两因子的最大坐标误差为 $17453/17461325$，故只需考虑 $D\le698453$。由 $\lVert z-P\rVert_2^2=2s/D$ 及四个坐标误差的上界，有 $s\le 2D/10^6<2$。两因子不同，故 $s=1$。因此 $V=(x,y,u)$ 的平方长度 $q=x^2+y^2+u^2$ 为奇数，且 $999999\le q=2D-1\le1396905$。

可用整数穷举复算。令 $x,y$ 在 $[-1181,1181]$ 内逐一取整数。对每一对取值，将 $C(V)\le17461$ 的四项限制各写成关于 $u$ 的区间，取其交集。对交集内使 $q$ 为奇数且落在上述范围内的各整数 $u$，代入 $D=(q+1)/2$ 并检验 $40C(V)\le D$。共有 13 组通过，其中最小的 $D$ 为 $697121$，只在 $V=(518,146,1051)$ 处取得。代回上述乘法即得这一有序对。
:::

::: {.example #ex-ch08-midpoint-denominator-jump title="中点误差容限收紧时的分母跳跃"}
**书面推导与整数穷举（ARGUED / NUM）。** 沿用 [@ex-ch08-midpoint-denominator-endpoint] 的因子和坐标误差，下表给出收紧容限 $\epsilon$ 时的最小共用分母。

| 误差容限 $\epsilon$ | 最小共用分母 |
| --- | ---: |
| $1162/1162275\le\epsilon<17428/17428025$ | $17434125$ |
| $17428/17428025\le\epsilon\le1/1000$ | $17428025$ |

因此，将误差条件从不超过 $17428/17428025$ 改成严格小于它，最小分母增加 $6100$。严格条件下仅有一组有序因子达到最小值。

$$
z=\frac{(7653658,12569999,8354118,4192144)}{17434125},\qquad
w=\frac{(7688350,12558625,8350950,4169000)}{17434125}.
$$

可用整数穷举推得这两个区间。把相对四元数 $\bar Pz$ 写成既约形式 $(D-s,V)/D$，其中 $V=(x,y,u)$。置 $X=25P$、$T=(D-s,V)$，则两因子在分母 $25D$ 下的分子为 $XT$ 和 $\bar TX$。若素数 $p\ne5$ 可从分母及两个分子同时约去，则 $p\mid D$，且由 $X\bar X=625$ 得 $p$ 整除 $T$ 的每个坐标。因两个分子中的第一个加上第二个的共轭等于 $22T$，若 $p=5$ 可同时约去，则 $5$ 整除 $T$ 的每个坐标，再由 $\lVert T\rVert_2^2=D^2$ 得 $5\mid D$。两种情形都与既约性矛盾，故最小共用分母为 $25D$。

在容限 $1/1000$ 下，上述有序对给出上界 $D\le697365$。由 $\lVert z-P\rVert_2^2=2s/D\le4/10^6$ 及两因子不同可知 $s=1$。令 $q=\lVert V\rVert_2^2$，则 $q=2D-1$ 为奇数且 $999999\le q\le1394729$。置 $b=(18,12,6)$，在分母 $25D$ 下的最大误差分子为

$$
C(V)=\max\bigl\{11+|b\cdot V|,\ \max_j\bigl(|(b\times V)_j-b_j|+11|V_j|\bigr)\bigr\}.
$$

令 $x,y$ 逐一遍历 $[-1180,1180]$ 内的整数。对每一对取值，取 $C(V)\le17434$ 的四项限制给出的 $u$ 区间之交集。只保留满足上述奇数平方和范围及 $40C(V)\le D$ 的整数点。仅余 $(518,146,1051)$ 与 $(517,144,1052)$，其最大误差分别为 $17428/17428025$ 和 $1162/1162275$。两点恰在各自的误差阈值进入容许集合，故表中区间的左右端点可直接由比较得到。
:::

## 8.3 纯有理马青切线链与无 $\pi$ 交替双边包络 {#sec-ch08-machin-brackets}

最后，假使下游工程或跨学科对照确实需要按给定有理精度视界 $\varepsilon_{\mathrm{self}}$ 估测传统弧度制中的圆周率常数 $\pi$，我们是否必须先假设实数 $\pi$ 存在？完全不必。只需把[第二章](ch02-homogeneous-projective-line.md)的齐次射影圆乘法写回仿射有理正切运算，整条经典的马青公式便化作一条分母处处非零的有限整数等式链与可任意收紧的纯有理交替包络。

::: {.definition #def-ch08-rational-tangent-law title="有理正切加减法与纯有理马青交替包络"}
对满足 $uv \neq 1$ 与 $uv \neq -1$ 的有理数 $u, v \in \mathbb{Q}$，分别定义**有理正切加法**与**有理正切减法**：

$$
u \oplus v \;:=\; \frac{u + v}{1 - uv}, \qquad u \ominus v \;:=\; \frac{u - v}{1 + uv}.
$$

对任意有理数 $x \in (0, 1) \cap \mathbb{Q}$ 与正整数 $M \ge 1$，记 $M$ 项截断交替和 $A_M(x) := \sum_{k=0}^{M-1} \frac{(-1)^k x^{2k+1}}{2k+1} \in \mathbb{Q}$。对任意正整数 $M \ge 1$，利用正项严格单调递减的交替奇偶界，定义纯有理上下端点

$$
\begin{aligned}
L_M &:= 16 \min\!\bigl(A_M(\tfrac{1}{5}),\; A_{M+1}(\tfrac{1}{5})\bigr) - 4 \max\!\bigl(A_M(\tfrac{1}{239}),\; A_{M+1}(\tfrac{1}{239})\bigr) \;\in\; \mathbb{Q}, \\
U_M &:= 16 \max\!\bigl(A_M(\tfrac{1}{5}),\; A_{M+1}(\tfrac{1}{5})\bigr) - 4 \min\!\bigl(A_M(\tfrac{1}{239}),\; A_{M+1}(\tfrac{1}{239})\bigr) \;\in\; \mathbb{Q},
\end{aligned}
$$

称闭区间 $[L_M, U_M] \subset \mathbb{Q}$ 为 **$M$ 阶无 $\pi$ 马青有理包络**，其精确有理宽度为 $W_M := U_M - L_M \in \mathbb{Q}_{>0}$。
:::

从单一种子有理数 $t_1 = \frac{1}{5}$ 出发，仅作三次纯有理加减运算，便得到**分母处处非零、全程不出现 $\pi$ 或 $\arctan$ 的有限马青切线链**：

$$
t_1 = \frac{1}{5} \;\longmapsto\; t_2 = t_1 \oplus t_1 = \frac{2/5}{24/25} = \frac{5}{12} \;\longmapsto\; t_4 = t_2 \oplus t_2 = \frac{5/6}{119/144} = \frac{120}{119} \;\longmapsto\; t_4 \ominus \frac{1}{239} = \frac{120 \cdot 239 - 119}{119 \cdot 239 + 120} = \frac{28561}{28561} = 1.
$$

末步约分前分子与分母严格同等于 $28561 = 13^4$，一举抵达自对偶锚点 $1$（即齐次射影圆上的赤道点 $[1 : 1]$）。这一有限整数切线链已在零公理 `OmegaInit` 与 `OmegaMath` 内核中冻结认证：

::: {.theorem #thm-ch08-machin-rational-chain title="纯有理马青切线链直抵自对偶锚点" lean="D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.machin_rational_chain"}
在零公理有理比值载体 `Omega.IntRatio` 上，以齐次圆群乘法诱导的有理正切加减法 `tangentAdd`（$\oplus$）与 `tangentSub`（$\ominus$）定义马青切线链

$$
\mathrm{machinChain} \;:=\; \left(\left(\frac{1}{5} \oplus \frac{1}{5}\right) \oplus \left(\frac{1}{5} \oplus \frac{1}{5}\right)\right) \ominus \frac{1}{239}.
$$

则 $\mathrm{machinChain}$ 在 `IntRatio.Equivalent` 下等价于整数 $1$：

$$
\mathrm{machinChain} \;\equiv\; 1.
$$
:::

::: {.proof}
经齐次圆群乘法逐次倍增：首步把 $(1, 5)$ 自乘得 $(10, 24)$，与约简代表 $(5, 12)$ 等价；次步把 $(5, 12)$ 自乘得 $(120, 119)$；末步减去有理数 $1/239$（即与 $(-1, 239)$ 作齐次圆群乘法）得未约简整数对 $(28561, 28561)$，因 $28561 = 13^4 > 0$，交叉相乘立得与 `IntRatio.ofInt 1` 等价。完整证明由 Lean 内核检查。
:::

在此零公理切线链之上，利用相邻部分和之差恰为第 $M$ 项绝对值 $\lvert A_{M+1}(x) - A_M(x)\rvert = \frac{x^{2M+1}}{2M+1}$，上下端点之差当场化为精确闭式有理宽度（[`machin_width`](lean:D5/S3/Analysis/IntervalStreams/MachinEnclosure.machin_width)）：

$$
W_M \;=\; U_M - L_M \;=\; \frac{16}{5^{2M+1}(2M+1)} \;+\; \frac{4}{239^{2M+1}(2M+1)} \;\in\; \mathbb{Q}_{>0}.
$$

在纯有理世界内部，这套嵌套区间列 $[L_1, U_1] \supset [L_2, U_2] \supset \cdots$ 满足严格的有理不等式 $L_M < L_{M+1} < U_{M+1} < U_M$（[`machin_strictly_nested`](lean:D5/S3/Analysis/IntervalStreams/MachinEnclosure.machin_strictly_nested)），且只要观察者提出任何正有理精度预算 $\varepsilon_{\mathrm{self}} = p/q > 0$，有限次乘法即可挑出使 $W_M < \varepsilon_{\mathrm{self}}$ 的阶数 $M$：当 $p/q \le 4$ 时，$M \ge \bigl\lfloor\frac{1}{4}\log_2\frac{4q}{p}\bigr\rfloor + 1$ 就都够用（[`machin_width_below`](lean:D5/S3/Analysis/IntervalStreams/MachinEnclosure.machin_width_below)）——**全程无需假定实数 $\pi$ 作为已完成无穷小数先验存在**。以上三条声明从 $M = 0$ 起成立，严格端公理为 `[]`，官方端记有 `propext`；它们只谈有理区间，不提 $\pi$。仅当经单向阴影函子 $\Pi_{\mathbb{R}}$ 投射至经典实分析时，由 $\tan(4\arctan\frac{1}{5} - \arctan\frac{1}{239}) = 1$ 及 $0 < 4\arctan\frac{1}{5} - \arctan\frac{1}{239} < \frac{\pi}{2}$ 才将这一嵌套有理族的交点认作传统常数 $\pi$。

下图将本章两条纯有理收敛机制并置对照：左侧展示 $\eta = \frac{1}{2}$ 处 $J_N(\mathbb{Q})$ 规范截断多项式如何以公比 $-\frac{1}{4}$ 逼近一步命中的凯莱圆点 $(\frac{3}{5}, \frac{4}{5})$，右侧展示无 $\pi$ 马青有理区间 $[L_M, U_M]$ 的精确宽度收缩。

::: {.figure src="ch08-dfinite-machin-brackets"}
**D-有限凯莱截断收敛与无 $\pi$ 马青有理包络收缩。** 左侧对照一步命中的有理凯莱圆点 $(\frac{3}{5}, \frac{4}{5})$（[@thm-ch08-cayley-circle-unit]）与 $J_N(\mathbb{Q})$ 规范多项式在 $\eta = \frac{1}{2}$ 处随截断阶 $N = 2, 4, 6, 8, 12$ 呈现的 $-\frac{1}{4}$ 交错几何误差衰减（[@thm-ch08-cayley-ode-uniqueness]、[@thm-ch08-cayley-composition-unification]、[@ex-ch08-cayley-half-truncation]）；右侧展示由纯有理马青切线链（[@thm-ch08-machin-rational-chain]）驱动的嵌套有理区间 $[L_M, U_M]$ 及其精确宽度 $W_M = \frac{16}{5^{2M+1}(2M+1)} + \frac{4}{239^{2M+1}(2M+1)}$ 随阶数 $M$ 的几何收缩。
:::

::: {.example #ex-ch08-machin-width-table title="无 $\pi$ 马青有理包络宽度 $W_M$ 的七档精确收缩表"}
在首阶 $M = 1$ 处，纯分数算术直接给出精确闭区间 $[L_1, U_1] = \bigl[\frac{281476}{89625},\; \frac{651864872}{204778785}\bigr]$（端点四舍五入至六位小数为 $3.140597$ 与 $3.183264$），精确有理宽度为 $W_1 = \frac{218431204}{5119469625} \approx 4.266676 \times 10^{-2}$。随截断阶 $M$ 递增，精确宽度 $W_M$ 每步缩小逾 $25$ 倍：比值 $W_{M+1}/W_M$ 恒小于 $\frac{1}{25}$（[`machin_width_ratio`](lean:D5/S3/Analysis/IntervalStreams/MachinEnclosure.machin_width_ratio)，公理记录同上），且趋于 $\frac{1}{25}$（手工推导）。至 $M = 17$ 时已收紧至 $1.57 \times 10^{-25}$ 量级（精确有理算术核验）：

| 阶数 $M$ | $5$-主项分母 $5^{2M+1}(2M+1)$ | 精确包络宽度 $W_M$（七位有效数字） | 等效十进制锁定精度 |
| :---: | :---: | :---: | :---: |
| $1$ | $375$ | $4.266676 \times 10^{-2}$ | 约 $1$ 位 |
| $2$ | $15{,}625$ | $1.024000 \times 10^{-3}$ | 约 $3$ 位 |
| $4$ | $17{,}578{,}125$ | $9.102222 \times 10^{-7}$ | 约 $6$ 位 |
| $6$ | $15{,}869{,}140{,}625$ | $1.008246 \times 10^{-9}$ | 约 $9$ 位 |
| $8$ | $12{,}969{,}970{,}703{,}125$ | $1.233619 \times 10^{-12}$ | 约 $12$ 位 |
| $12$ | $7{,}450{,}580{,}596{,}923{,}828{,}125$ | $2.147484 \times 10^{-18}$ | 约 $17$ 位 |
| $17$ | $1.018634 \times 10^{26}$ | $1.570731 \times 10^{-25}$ | 逾 $24$ 位 |

即便在 $M = 17$ 处，所有计算依然是有限位整数分子与分母的四则运算，不触碰半个超越数或无穷极限。
:::

## 8.4 从局部代数射流走向全域无细分积分 {#sec-ch08-bridge-to-ch09}

走完第七章与第八章，微积分的“微分”一翼已在纯有理域内彻底脱胎换骨：二阶射流环 $\mathcal{J}_2(\mathbb{Q})$ 精确锁住了状态、联络与曲率的 `{0 · 1/2 · 1}` 同步读出，而任意阶 D-有限射流环 $J_N(\mathbb{Q})$ 给出了指数、正弦、余弦与反正切在原点的有理截断；配合有理凯莱切线链，还能逐阶收紧圆周率包络。

::: {.film src="jets-of-any-order"}
**从一行有理系数到马青切线链：任意阶射流不借 $\pi$ 讲清三角函数与圆周率（2 分 52 秒）。** 片中先把 $N$ 阶射流画成一行 $N + 1$ 个有理系数，求导即把每个系数左移一格并乘以原来的次数；指数、余弦、正弦与反正切四行系数逐格列出，余弦平方加正弦平方在 $0$ 至 $12$ 阶逐格算得 $1, 0, 0, \dots$（青色 NUM，屏幕计算），绿色 LEAN ✓ 只给每一阶都成立的毕达哥拉斯恒等式（[@thm-ch08-dfinite-calculus-laws]）。随后单位圆上的品红色弦把 $t = \frac{1}{2}$ 送到琥珀色点 $\bigl(\frac{3}{5}, \frac{4}{5}\bigr)$（[@thm-ch08-cayley-circle-unit]）；余弦行与两倍反正切行复合后，阶乘与奇数分母相消只剩 $\pm 2$，与 CayleyCos 逐格相等（[@thm-ch08-cayley-composition-unification]），“级数只是在重新展开分式”以紫色框标为本章解读。$\eta = \frac{1}{2}$ 处的截断误差表与公比 $-\frac{1}{4}$（[@ex-ch08-cayley-half-truncation]）、无 $\pi$ 包络的端点与逐阶宽度柱状图（[@ex-ch08-machin-width-table]）均为屏幕上的精确重算；马青切线链 $\frac{1}{5} \mapsto \frac{5}{12} \mapsto \frac{120}{119} \mapsto \frac{28561}{28561} = 1$ 带绿色 LEAN ✓（[@thm-ch08-machin-rational-chain]）；只有在经典阴影中才把嵌套区间的交点称作 $\pi$，标为紫色论证。
:::

在下面的交互实验卡中，读者可以亲自步进调节截断阶 $N = 2, 4, \dots, 12$ 与马青包络阶数 $M$：在 $\eta = \frac{1}{2}$ 处实时对比一步精确命中的有理凯莱点 $\bigl(\frac{3}{5}, \frac{4}{5}\bigr)$ 与规范多项式 $U_N(\frac{1}{2})$、$V_N(\frac{1}{2})$ 逐档收敛至 $\bigl(+\frac{1}{10240}, -\frac{1}{5120}\bigr)$ 的分数余项，同时沿着纯有理马青切线链 $\frac{1}{5} \mapsto \frac{5}{12} \mapsto \frac{120}{119} \mapsto \frac{28561}{28561} = 1$ 观测无 $\pi$ 包络宽度 $W_M$ 以每步逾 $25$ 倍的幅度向零收窄。

::: {.viz src="dfinite-algebraic-schur-lab" preset="dfinite-cayley-machin" height="520"}
**D-有限凯莱统一与无 $\pi$ 马青包络实验卡（`dfinite-cayley-machin`）。** 步进切换截断阶 $N = 2 \dots 12$，在有理点 $\eta = \frac{1}{2} \mapsto \bigl(\frac{3}{5}, \frac{4}{5}\bigr)$ 处实时对照一步闭式凯莱有理点与 $J_N(\mathbb{Q})$ 截断多项式的精确分数误差（[@thm-ch08-dfinite-calculus-laws]、[@thm-ch08-cayley-ode-uniqueness]、[@thm-ch08-cayley-composition-unification]），并递增马青阶数 $M$ 追踪有理切线链（[@thm-ch08-machin-rational-chain]）与嵌套区间 $[L_M, U_M]$ 宽度 $W_M$ 的收缩过程。
:::

剩下的另一翼同样关键：如果微分的原子不再是平直切线，那么**积分、斯托克斯定理与光滑流形本身**，能否也彻底摆脱无限加密的黎曼矩形、平直切板 $T_p M \cong \mathbb{R}^n$ 与非解析 $C^\infty$ 隆起函数？这正是[第九章](ch09-telescoping-stokes-and-arc-manifold.md)的主题——我们将用流群精确伸缩消去、无选择公理单纯形锥同伦与吻合三元球流形 $\mathcal{M}_\Omega$，为第三卷画上圆满句号。
