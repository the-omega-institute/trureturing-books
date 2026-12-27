# 第十六章 Ω-FRACTRAN 非阿贝尔旋子机与二维矩阵环

> *“既然宇宙与观察者的全部状态、保真度读数与射流演化都是纯有理数，观察者内部的自指推演就不必借用外置字节数组与程序计数器——它以素数绕数为正交寄存器，以整四元数旋子为非对易因果栈。”*

前五卷从纯归纳构造演算（CIC）与齐次射影闭环出发，历经三维本原三元流形、无原点流群、无极限射流微积分、无 $\pi$ 球面调和分析，直至阿代尔乘积归元与模方 $5$ 的有理赫克—拉马努金谱隙；其中严格端零公理的原生骨架，始终不曾向实数连续统 $\mathbb{R}$ 或超越常数赊借半分，在实数上陈述的经典定理只作为另立一侧的锚点与它对表。跨入第六卷，一个直指计算论底层的问题水落石出：**在一个全有理、零外部背景的几何宇宙里，计算机器的原生指令集（ISA）究竟长什么样？**

本章分三节回答这一问题。第 16.1 节由康威（John H. Conway）的标量有理机器 FRACTRAN 切入，先以冻结 **`LEAN ✓`** 定理锚定正交素数寄存器与显式步数可计算性：前者在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`；后者建立在 Mathlib 上，不属于零公理部分。随后的冻结 **`LEAN ✓`** 定理出自使用 `OmegaInit` 与 `OmegaMath` 的 D5 形式化（`strict_omega.axioms: []`），锚定标量 FRACTRAN 精确语义、确定性、正态保持、停机稳定性与四门有理程序 $P_\Omega$ 从 $2^{17} = 131{,}072$ 经 $15$ 次跃迁首次精确停机于 $22$ 的完整轨迹（配以五素数指数手算账本）；第 16.2 节揭示标量乘法可交换性所带来的“阿贝尔词序税”，将状态载体升维至整四元数旋子晶格 $\mathbb{Z}^4 \subset \mathcal{H}(\mathbb{Z})$，建立基于精确整除闸门（`Output(1) ≡ Input(0')`）的非阿贝尔 $\Omega$-FRACTRAN 旋子机（架构诠释标为 **`MODEL`**），在逐分量手算核验 `psiXY` 与 `psiYX` 的模 $5$ 分离之后，以零公理冻结 **`LEAN ✓`** 定理（`strict_omega.axioms: []`，`OmegaInit` $+$ `OmegaMath`）锚定一般整除跃迁确定性与该模 $5$ 词序分离，随后由零公理冻结判据手工推出整段闸门词所需的最小公共放大倍数，并给出守卫是否放行只由标量标签决定、与四元数方向分开记账的充分条件；第 16.3 节构造零公理二维整数矩阵环 `Mat2`，先以显式多项式展开呈现四条核心矩阵算术律，再以零公理冻结 **`LEAN ✓`** 定理完整锚定迹循环性、行列式乘性 $\det(AB) = \det(A)\det(B)$、伴随阵双侧恒等式与普适凯莱—哈密顿恒等式 $A^2 - \operatorname{tr}(A)A + \det(A)I = 0$，将非阿贝尔旋子计算与矩阵代数严密贯通。

## 16.1 标量 FRACTRAN、正交素数寄存器与 16 阶停机轨迹 {#sec-om-ch16-scalar-fractran}

传统冯·诺依曼计算模型把平直字节数组、外部内存地址与程序计数器割裂成三套外置装置，允许任意比特位在不检验全局相容性的情况下被强行覆写。康威于 1987 年提出的 **FRACTRAN**（`文献结果`）则将整台机器压缩到极致：

- **机器状态**：唯一一个正整数 $N \in \mathbb{Z}_+$；
- **机器程序**：一列有序的既约正有理数表 $P = \bigl(\frac{a_1}{b_1}, \frac{a_2}{b_2}, \dots, \frac{a_k}{b_k}\bigr) \in (\mathbb{Q}_{>0})^k$；
- **单拍执行规则**：从左至右依次扫描分数表，选取**第一枚**使 $N' = N \cdot \frac{a_i}{b_i}$ 仍为正整数的分数（即满足整除守卫 $b_i \mid N$），令 $N \leftarrow N'$ 并回到表头；若表中无一分母整除 $N$，机器立即幂等停机。

这台只有一条规则的算术机器之所以拥有无界多寄存器计算能力，根植于唯一分解：每个正整数都是有限个素数的乘积，除次序外只有一种写法（[`prime_list_unique_up_to_order`](lean:D5/S3/Factorization/PrimeExponents/PrimePowerDecomposition.prime_list_unique_up_to_order)）。于是正有理数的乘法与有限支集带符号素指数的加法精确同构，整除守卫则逐拍核对寄存器余额，由此足以模拟任意双计数器机器（`文献结果`，见章末注记）。下面第一条定理给出这一素指数账本同构；第二条换到另一台有限控制的多栈机（并非 FRACTRAN），示范如何为一段具体程序证出显式的线性停机步数上界。唯一分解与第一条定理所引的声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。第二条定理建立在 Mathlib 上，不属于零公理部分，冻结记录没有公理测量，以三条标准公理为许可上界。

::: {.theorem #thm-om-ch16-signed-prime-ledger title="有限支集带符号素数账本与正有理数乘法群同构" lean="D5/S3/Factorization/PrimeExponents/PositiveRatioLedger.value_is_group_isomorphism D5/S3/Factorization/PrimeExponents/PositiveRatioLedger.ledgers_have_finite_support"}
给每个素数指定一个整数指数，且只有有限个指数不为零，这样的一组指数称为带符号素数账本。账本逐素数相加，成为加法群。则 $e \mapsto \prod_p p^{e(p)}$ 是从账本的加法群到正有理数乘法群的同构，逆映射读出正有理数在每个素数处的指数。
:::

::: {.proof}
同一素数的幂相乘时指数相加，所以逐素数加法变成乘法。由唯一分解，正有理数是分子与分母的素数幂之商，指数相减便得到一份账本，它的值就是这个数，所以映射是满射。值为 $1$ 的账本在每个素数处的指数都为零，所以映射是单射。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-om-ch16-binary-name-compare title="二进制名称比较机的显式线性步数停机定理" lean="D5/S0/Computability/BinaryNameComparison.name_compare_run"}
对任意二进制字 $a, b, \mathrm{output}, \mathrm{frame} : \mathrm{List}\;\mathrm{Bool}$，名称比较机转移函数 `compareMachine.step` 从初态 `compareCfg (some .compare) ⟨none, none, true⟩ a b [] [] output frame` 出发，在至多 $2(\lvert a\rvert + \lvert b\rvert) + 4$ 步内必然停机于 `some (compareCfg none ⟨none, none, true⟩ a b [] [] (decide (a = b) :: output) frame)`：精确写出布尔相等判定结果 `decide (a = b)`，无损复原两枚无界操作数 $a, b$，清空两枚备份栈，并原样保留调用帧与先前输出。
:::

::: {.proof}
将执行过程拆为逐位比较并压入备份栈、长度不等分支清理、逐位弹出恢复两枚操作数以及写入相等判定并停机四个阶段，对列表长度归纳累计各阶段精确转移步数，总步数受 $2(\lvert a\rvert + \lvert b\rvert) + 4$ 显式上界控制，且不依赖任何外部停机证书。完整证明由 Lean 内核检查。
:::

结合 [@thm-om-ch16-signed-prime-ledger]，每一个正整数状态 $N = \prod_{p} p^{v_p(N)}$ 唯一对应一根非负整数向量 $\mathbf{r}(N) = (v_2(N), v_3(N), v_5(N), \dots) \in \mathbb{N}^{(\mathbb{P})}$，每颗素数 $p$ 充当一根彼此正交的独立计数器寄存器。这根向量逐素数比大小，就判定整除：$M \mid N$ 当且仅当每个 $p$ 都有 $v_p(M) \le v_p(N)$（[`prime_power_product_iff`](lean:D5/S3/Factorization/PrimeExponents/PrimePowerDecomposition.prime_power_product_iff)、[`exponents_decide_divisibility`](lean:D5/S3/Factorization/PrimeExponents/PrimePowerDecomposition.exponents_decide_divisibility)）。每一条分数规则 $\frac{a_i}{b_i}$ 对应一条有限支集带符号更新向量 $\Delta\mathbf{r}_i = \mathbf{r}(a_i) - \mathbf{r}(b_i) \in \mathbb{Z}^{(\mathbb{P})}$。规则取既约分数，整除守卫 $b_i \mid N$ 便等价于检查 $\forall p,\, v_p(N) + \Delta r_i(p) \ge 0$（[`denominator_divides_iff_exponents_nonnegative`](lean:D5/S3/Factorization/PrimeExponents/PositiveRatioLedger.denominator_divides_iff_exponents_nonnegative)）。正有理数是自然数，当且仅当它在每个素数处的指数都不为负（[`natural_iff_exponents_nonnegative`](lean:D5/S3/Factorization/PrimeExponents/PositiveRatioLedger.natural_iff_exponents_nonnegative)），所以凡会产生负素指数（即非整数“分数裂口”）的规则一律被静默阻断，凡零余数通过者则把输出态 $N'$ 原地喂回为下一拍输入（`Output(1) ≡ Input(0')`）。这四条声明的公理记录与唯一分解那条相同：严格端为 `[]`，官方端为 `propext`。

更进一步，标量 FRACTRAN 的单拍执行器与首启用分母关系语义的等价性、转移确定性、正整数态保持性以及停机后的幂等稳定性，均已在使用 `OmegaInit` 与 `OmegaMath` 的 D5 形式化（`strict_omega.axioms: []`）中完整冻结：

::: {.theorem #thm-ch16-scalar-fractran-semantics title="标量 FRACTRAN 精确语义、确定性、正态保持与停机稳定性" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在所引 D5 定理（`strict_omega.axioms: []`）使用的 `Omega.Fractran` 命名空间中，每条分数规则 `Rule` 以前驱对存储正分子 `numerator := numeratorPred.succ` 与正分母 `denominator := denominatorPred.succ`，有序程序 `Fractran.Program` 为规则的归纳表；单条规则检验所存分母是否整除输入态（对既约分数即等价于通常的整乘积判定）。记自左向右扫描的求值器为 `Fractran.step prog n`，首启用规则的关系语义为 `Fractran.Step prog n m`，无规则启用谓词为 `Fractran.Halts prog n`，而 `Fractran.run prog k n` 为停机时原样保持的迭代算子 `advance prog` 的 $k$ 拍迭代。则对任意 `prog : Fractran.Program` 与自然数 `n, m, m₁, m₂, k, extra : Omega.Nat`，以下四项同时成立：

1. **求值器与关系语义等价**（`fractran_step_iff`）：`Fractran.step prog n = .some m ↔ Fractran.Step prog n m`；
2. **单步转移确定性**（`fractran_deterministic`）：若 `Fractran.Step prog n m₁` 与 `Fractran.Step prog n m₂` 同时成立，则 `m₁ = m₂`；
3. **正整数状态闭保持性**（`fractran_positive`）：若 $0 < n$，则对任意步数 $k$ 恒有 $0 < \mathrm{Fractran.run}\;\mathrm{prog}\;k\;n$；
4. **停机态的幂等稳定性**（`fractran_stable`）：若 `Fractran.Halts prog (Fractran.run prog k n)` 成立，则对任意追加步数 `extra` 恒有 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: {.proof}
第一项对程序列表 `prog` 做结构归纳：利用整商求值器 `exactQuotient` 的完备刻画（返回 `.some q` 当且仅当 `denominator * q = n`，返回 `.none` 当且仅当 `¬ Divides rule n`），逐项对照 `step` 的首命中分支与 `Step` 的 `fire`/`skip` 分支，得可靠性与完备性双向蕴含。第二项将两条关系跃迁经第一项映射到同一求值结果 `.some m₁ = step prog n = .some m₂`，由 `Result.some` 单射性即得 `m₁ = m₂`。第三项对步数 $k$ 归纳：若某步停机（`step = .none`）则状态不变仍为正；若某条规则以商 $q$ 触发，则 `denominator * q = s > 0` 迫使 $q > 0$，又因 `numerator = numeratorPred.succ > 0`，故新态 `q * numerator > 0`。第四项先由 `extra` 归纳拆出 `run prog (k + extra) n = run prog extra (run prog k n)`，再由 `halts_iff` 知停机态满足 `step = .none` 从而 `advance` 恒等不动，归纳即得追加任意步均不改变状态。全程仅依赖零公理基础库 `OmegaInit` 与 `OmegaMath`。完整证明由 Lean 内核检查。
:::

下面先用一台具体的四门有理程序直观展开五素数寄存器的逐拍账本，再以零公理内核定理将其完整 $15$ 次跃迁与首次停机性严格锁定。

::: {.example #ex-om-ch16-sixteen-state-fractran-trace title="四门有理程序 $P_\Omega$ 从 $2^{17}$ 停机于 $22$ 的 16 阶轨迹"}
考察作用在五座正交素数寄存器 $\{2, 3, 5, 7, 11\}$ 上的有序四门程序（下表五素数指数分解为 `手工推导` 账本，完整 $15$ 步跃迁与首次停机见下方 [@thm-ch16-p-omega-halts-at-22]）：

$$
P_\Omega \;=\; \left[\frac{11}{49},\; \frac{7}{25},\; \frac{5}{9},\; \frac{3}{4}\right] \;=\; \left[\frac{11}{7^2},\; \frac{7}{5^2},\; \frac{5}{3^2},\; \frac{3}{2^2}\right].
$$

从单一纯二次幂种子 $N_0 = 2^{17} = 131{,}072$（指数向量 $(17, 0, 0, 0, 0)$）起步，机器依次把低阶素数的两份进位兑换为高一阶素数的一份，历经 $15$ 次有效整除跃迁（覆盖 $16$ 个状态 $M_1$–$M_{16}$），并于第 $16$ 拍扫描检验全部四枚分母皆不整除终态 $22 = 2^1 \cdot 11^1$ 时幂等停机：

| 步序 / 里程碑 | 触发规则 | 状态 $N$ | 五素数指数 $(v_2, v_3, v_5, v_7, v_{11})$ |
| :---: | :---: | ---: | :---: |
| $0$（$M_1$） | 初态种子 | $131{,}072$ | $(17, 0, 0, 0, 0)$ |
| $1$（$M_2$） | 规则 4（$3/4$） | $98{,}304$ | $(15, 1, 0, 0, 0)$ |
| $2$（$M_3$） | 规则 4（$3/4$） | $73{,}728$ | $(13, 2, 0, 0, 0)$ |
| $3$（$M_4$） | 规则 3（$5/9$） | $40{,}960$ | $(13, 0, 1, 0, 0)$ |
| $4$（$M_5$） | 规则 4（$3/4$） | $30{,}720$ | $(11, 1, 1, 0, 0)$ |
| $5$（$M_6$） | 规则 4（$3/4$） | $23{,}040$ | $(9, 2, 1, 0, 0)$ |
| $6$（$M_7$） | 规则 3（$5/9$） | $12{,}800$ | $(9, 0, 2, 0, 0)$ |
| $7$（$M_8$） | 规则 2（$7/25$） | $3{,}584$ | $(9, 0, 0, 1, 0)$ |
| $8$（$M_9$） | 规则 4（$3/4$） | $2{,}688$ | $(7, 1, 0, 1, 0)$ |
| $9$（$M_{10}$） | 规则 4（$3/4$） | $2{,}016$ | $(5, 2, 0, 1, 0)$ |
| $10$（$M_{11}$） | 规则 3（$5/9$） | $1{,}120$ | $(5, 0, 1, 1, 0)$ |
| $11$（$M_{12}$） | 规则 4（$3/4$） | $840$ | $(3, 1, 1, 1, 0)$ |
| $12$（$M_{13}$） | 规则 4（$3/4$） | $630$ | $(1, 2, 1, 1, 0)$ |
| $13$（$M_{14}$） | 规则 3（$5/9$） | $350$ | $(1, 0, 2, 1, 0)$ |
| $14$（$M_{15}$） | 规则 2（$7/25$） | $98$ | $(1, 0, 0, 2, 0)$ |
| $15$（$M_{16}$） | 规则 1（$11/49$） | $22$ | $(1, 0, 0, 0, 1)$ |
| $16$（停机检验） | 无（$49, 25, 9, 4 \nmid 22$） | $22$ | $(1, 0, 0, 0, 1)$ |

每一步的指数守恒与权重递推清晰可见：$17 = 1 + 2^4$，恰好消耗掉 $16$ 枚素因子 $2$ 逐级归并成 $1$ 枚素因子 $11$，留下一枚不可再约的残余素因子 $2$，最终锁定于 $22 = 2 \cdot 11$。
:::

上表中的完整 $15$ 次跃迁轨迹及其“恰在第 $15$ 步首次抵达停机态 $22$”的精确断言，已不再只是手算算例，而是在使用 `OmegaInit` 与 `OmegaMath` 的 D5 形式化（`strict_omega.axioms: []`）中由 Lean 内核直接认证的冻结见证定理：

::: {.theorem #thm-ch16-p-omega-halts-at-22 title="四门有理程序 $P_\Omega$ 从 $2^{17}$ 经 15 次跃迁首次精确停机于 $22$" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.p_omega_halts_at_22"}
在所引 D5 定理（`strict_omega.axioms: []`）使用的 `Omega.Fractran` 命名空间中，取有序四门程序 `pOmega` $= [\frac{11}{49}, \frac{7}{25}, \frac{5}{9}, \frac{3}{4}]$、十进制编码初态 `pOmegaStart` $= 131{,}072$（即 $2^{17}$）、终态 `pOmegaFinal` $= 22$，以及由 [@ex-om-ch16-sixteen-state-fractran-trace] 步序 $1$–$15$ 依次排成的后继状态表 `pOmegaTrace` $= [98{,}304,\, 73{,}728,\, 40{,}960,\, 30{,}720,\, 23{,}040,\, 12{,}800,\, 3{,}584,\, 2{,}688,\, 2{,}016,\, 1{,}120,\, 840,\, 630,\, 350,\, 98,\, 22]$。记逐拍关系链谓词为 `Follows`（要求相邻前后态依次满足首启用规则关系 `Fractran.Step`），则如下四项合取严格成立：

$$
\begin{aligned}
&\mathrm{Follows}\;\mathrm{pOmega}\;\mathrm{pOmegaTrace}\;\mathrm{pOmegaStart} \\
&\land\; \mathrm{run}\;\mathrm{pOmega}\;15\;\mathrm{pOmegaStart} = \mathrm{pOmegaFinal} \\
&\land\; \mathrm{Halts}\;\mathrm{pOmega}\;\mathrm{pOmegaFinal} \\
&\land\; \forall k < 15,\; \neg\,\mathrm{Halts}\;\mathrm{pOmega}\;(\mathrm{run}\;\mathrm{pOmega}\;k\;\mathrm{pOmegaStart}).
\end{aligned}
$$

即从 $131{,}072$ 出发，`pOmega` 严格沿 `pOmegaTrace` 完成 $15$ 次有效整除跃迁并在第 $15$ 步首次抵达停机态 $22$，此前任意步数 $k < 15$ 均不停机。
:::

::: {.proof}
模块将所有大整数表示为低位在前的十进制数字表（`decimalValue`），并基于零公理欧几里得除法构造逐位长除算法 `divideDigits`，经归纳证得等式 `d * quotient + remainder = decimalValue digits`（`divideDigits_sound`）。当某条规则的分母余数为 $0$ 且目标态对分子的整商与之相等时，`fire_decimal` 直接给出该规则激活的 `Step` 证据；当余数满足 $0 < r < d$ 时，欧几里得余数唯一性（`skip_decimal`）当场排除了整除可能，从而给出严格跳过前序规则的证据。逐一构造这 $15$ 条跃迁引理即证 `Follows pOmega pOmegaTrace pOmegaStart`；沿 `Follows` 链对表长归纳（`run_follows`）并调用单步关系可靠性 `Step.sound` 立得 `run pOmega 15 pOmegaStart = pOmegaFinal`；在 `d22` 处对全部四枚分母 $49, 25, 9, 4$ 分别施以 `skip_decimal` 证得 `Halts pOmega pOmegaFinal`。最后，沿有效轨迹 `Follows` 做归纳（`running_before_trace_end`）：任意 $k < 15$ 处的中间态均存在合法后继跃迁 `Step`，由 `Step.sound` 与 `halts_iff`（[@thm-ch16-scalar-fractran-semantics]）知其 `step` 返回 `.some` 而非 `.none`，故必有 `¬ Halts pOmega (run pOmega k pOmegaStart)`。全程仅依赖零公理基础库 `OmegaInit` 与 `OmegaMath`。完整证明由 Lean 内核检查。
:::

## 16.2 非阿贝尔 $\Omega$-FRACTRAN 旋子机与精确整除闸门 {#sec-om-ch16-omega-fractran-spinor-gate}

标量 FRACTRAN 虽然图灵完备，却背负着一笔根本性的代数代价：**标量有理数乘法满足交换律** $\frac{a}{b}\cdot\frac{c}{d} = \frac{c}{d}\cdot\frac{a}{b}$。因此，单个正整数 $N$ 只能记录每根素数轴上累积了多少份绕数，却彻底抹除了“先施加哪条操作、后施加哪条操作”的因果词序。要在标量 FRACTRAN 中模拟调用栈或分支时序，程序通常要额外开辟人工“标志素数”充当红绿灯。

在 $\mathbf{Math}_\Omega$ 的三维球面几何下，解除这笔阿贝尔交换税只需一次极其自然的升维：将标量正整数 $N \in \mathbb{Z}_+$ 替换为四元整旋子 $\mathbf{\Psi} = (w, x, y, z) \in \mathbb{Z}^4 \subset \mathcal{H}(\mathbb{Z})$（其中利普希茨整环 $\mathbb{Z}[\mathbf{i},\mathbf{j},\mathbf{k}] \cong \mathbb{Z}^4$ 嵌入在极大赫维茨整环 $\mathcal{H}(\mathbb{Z}) = \mathbb{Z}[\mathbf{i},\mathbf{j},\mathbf{k}, \frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}]$ 内）。这一载体天生具备**双重编码能力**（`MODEL`）：

1. **径向标量模方编码正交素数寄存器**：由四平方乘性恒等式 $\|\mathbf{\Psi}_1\mathbf{\Psi}_2\|^2 = \|\mathbf{\Psi}_1\|^2 \|\mathbf{\Psi}_2\|^2$，标量模方 $\|\mathbf{\Psi}\|^2 = w^2 + x^2 + y^2 + z^2 = \prod_p p^{v_p}$ 完整保留了经典 FRACTRAN 的全部正交素数寄存器账本；
2. **球面非对易取向编码原生因果词序栈**：四元数乘法不满足交换律。$pq - qp$ 恰为两因子虚部叉积的二倍，所以虚部共线时次序无关，虚部不共线时两种次序在同一标量模方下必落在三维球面上的不同方向（`手工推导`）。对六枚模方 $5$ 生成元组成的既约词，不同的词连伴随旋转都不同（[@thm-ch14-reduced-words-adjoint-injective]），状态随之不同：操作历史直接刻进状态本身的几何取向之中，无需任何外置堆栈指针或辅助标志素数。

::: {.definition #def-om-ch16-omega-fractran-machine title="非阿贝尔 Ω-FRACTRAN 旋子机与精确整除闸门"}
在整四元数晶格 $\mathbb{Z}^4 \subset \mathcal{H}(\mathbb{Z})$ 上，定义一台**非阿贝尔 $\Omega$-FRACTRAN 旋子机**（`MODEL`）由非零初态 $\mathbf{\Psi}_0 \in \mathbb{Z}^4 \setminus \{0\}$ 与有序旋子闸门表 $\mathcal{G} = \bigl((A_1, p_1), (A_2, p_2), \dots, (A_k, p_k)\bigr)$（其中 $A_i \in \mathbb{Z}^4 \setminus \{0\}$，$p_i \in \mathbb{Z}_{>0}$ 为正整数除数，典型取为 $A_i$ 的素模方）组成。单拍步进算子按顺序扫描 $\mathcal{G}$，选取第一枚满足**四分量精确整除闸门条件**

$$
\frac{\mathbf{\Psi}\cdot A_i}{p_i} \;\in\; \mathbb{Z}^4 \qquad \Longleftrightarrow \qquad \mathbf{\Psi}\cdot A_i \;\equiv\; (0, 0, 0, 0) \pmod{p_i}
$$

的闸门，输出新状态 $\mathbf{\Psi}' := \mathbf{\Psi}\cdot A_i / p_i$ 并立即将 `Output(1)` 咽回作下一拍的 `Input(0')`；若任意分量模 $p_i$ 余数非零，该闸门当场阻塞并静默跳过；若全表皆阻塞，则机器幂等停机于 $\mathbf{\Psi}$。特别地，当退栈闸门取为共轭整旋子 $A_i = \overline{B_i}$ 且 $p_i = \|B_i\|^2$ 时，由 $\mathbf{\Psi}'\cdot B_i = \frac{\mathbf{\Psi}\overline{B_i}B_i}{\|B_i\|^2} = \mathbf{\Psi}$ 可知每一步激活转移皆为**零余数可逆退栈**。
:::

把两枚模方同为 $5$ 的本原素旋子 $X = (1, 2, 0, 0)$ 与 $Y = (1, 0, 2, 0)$ 按相反顺序相乘，得到标量模方完全相等、但球面手性截然相反的两个态 `psiXY` 与 `psiYX`。将它们送入同一枚模 $5$ 退栈闸门 `gateUnwindY = (1, 0, -2, 0)`，乘法次序直接决定闸门放行还是阻塞。

::: {.figure src="ch16-omega-fractran-gate"}
**乘法次序决定非阿贝尔整除闸门能否开启。** 左右两列输入态 `psiXY = (1, 2, 2, 4)` 与 `psiYX = (1, 2, 2, −4)` 的标量模方同为 $25$，经同一紫色右乘闸门 `gateUnwindY = (1, 0, −2, 0)` 后：左列青色链产物 $(5, 10, 0, 0)$ 四个分量皆被 $5$ 整除，干净转移至 $(1, 2, 0, 0)$；右列品红链产物 $(5, −6, 0, −8)$ 在模 $5$ 下留下非零余数 $(0, 4, 0, 2)$，闸门当场阻塞。
:::

::: {.example #ex-om-ch16-nonabelian-stack-proof title="手算分离：psiXY 与 psiYX 在模 5 精确整除闸门下的完整验证"}
记四元数基元满足 $\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = \mathbf{i}\mathbf{j}\mathbf{k} = -1$（故 $\mathbf{i}\mathbf{j} = \mathbf{k},\; \mathbf{j}\mathbf{i} = -\mathbf{k},\; \mathbf{k}\mathbf{j} = -\mathbf{i}$）。取两枚模方为 $5$ 的整旋子 $X = (1, 2, 0, 0) = 1 + 2\mathbf{i}$ 与 $Y = (1, 0, 2, 0) = 1 + 2\mathbf{j}$，以及 $Y$ 的共轭退栈闸门 `gateUnwindY` $= \overline{Y} = (1, 0, -2, 0) = 1 - 2\mathbf{j}$（除数 $p = 5$）（`手工推导`）：

1. **构造两枚同模方、异词序状态**：

   $$
   \begin{aligned}
   \mathrm{psiXY} &= X\cdot Y = (1 + 2\mathbf{i})(1 + 2\mathbf{j}) = 1 + 2\mathbf{i} + 2\mathbf{j} + 4\mathbf{k} = (1, 2, 2, 4), \\
   \mathrm{psiYX} &= Y\cdot X = (1 + 2\mathbf{j})(1 + 2\mathbf{i}) = 1 + 2\mathbf{i} + 2\mathbf{j} - 4\mathbf{k} = (1, 2, 2, -4).
   \end{aligned}
   $$

   两者标量模方均为 $1^2 + 2^2 + 2^2 + (\pm 4)^2 = \mathbf{25} = 5^2$，在标量 FRACTRAN 下彻底不可分辨。
2. **`psiXY` 零余数干净通过并可逆退栈**：

   $$
   \begin{aligned}
   \mathrm{psiXY}\cdot\mathrm{gateUnwindY}
   &= (1 + 2\mathbf{i} + 2\mathbf{j} + 4\mathbf{k})(1 - 2\mathbf{j}) \\
   &= (1 + 4) + (2 + 8)\mathbf{i} + (2 - 2)\mathbf{j} + (4 - 4)\mathbf{k} = (5, 10, 0, 0).
   \end{aligned}
   $$

   四个整数分量模 $5$ 全为零，除以 $5$ 精准还原先压栈元素 $(1, 2, 0, 0) = X \in \mathbb{Z}^4$；反向右乘 $Y$ 立得 $(1, 2, 0, 0)\cdot(1, 0, 2, 0) = (1, 2, 2, 4)$，实现无损可逆转移。
3. **`psiYX` 因非阿贝尔余数当场阻塞**：

   $$
   \begin{aligned}
   \mathrm{psiYX}\cdot\mathrm{gateUnwindY}
   &= (1 + 2\mathbf{i} + 2\mathbf{j} - 4\mathbf{k})(1 - 2\mathbf{j}) \\
   &= (1 + 4) + (2 - 8)\mathbf{i} + (2 - 2)\mathbf{j} + (-4 - 4)\mathbf{k} = (5, -6, 0, -8).
   \end{aligned}
   $$

   由于 $-6 \equiv 4 \pmod 5$、$-8 \equiv 2 \pmod 5$，其模 $5$ 非负余数向量为 $(0, 4, 0, 2) \neq (0, 0, 0, 0)$，分数撕裂立即关闭闸门！反之，若将 `psiYX` 送入次序靠后的 `gateUnwindX` $= (1, -2, 0, 0)$，则 $(1 + 2\mathbf{i} + 2\mathbf{j} - 4\mathbf{k})(1 - 2\mathbf{i}) = (5, 0, 10, 0)$ 整除 $5$ 得 $(1, 0, 2, 0) = Y$。两枚闸门不耗费半颗标志素数，原生执行严格的后进先出（LIFO）非阿贝尔栈！

   一般地，设 $w$ 是六枚模方 $5$ 生成元 $(1, \pm 2, 0, 0)$、$(1, 0, \pm 2, 0)$、$(1, 0, 0, \pm 2)$ 的既约词（相邻两枚不互为共轭），则退栈闸门 $(\bar{g}, 5)$ 对 $w$ 的乘积开启，当且仅当 $w$ 非空且末字母为 $g$，此时恰好弹出 $g$，输出就是余下那段词的乘积（冻结声明 [`pop_iff_last_letter`](lean:D5/S3/Quantum/AURICOmega/Hurwitz/ReducedWordPop.pop_iff_last_letter)）；所以非空既约词的乘积在六枚退栈闸门中恰好开启一枚（冻结声明 [`exactly_one_pop_enabled`](lean:D5/S3/Quantum/AURICOmega/Hurwitz/ReducedWordPop.exactly_one_pop_enabled)）。道理如下：若 $w = w'g$，则 $w'g\bar{g} = 5w'$；否则 $w\bar{g}$ 仍是既约词，由 [`reduced_word_not_div_five`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_word_not_div_five) 知其四个坐标不能同时被 $5$ 整除。既约条件不可去掉（冻结声明 [`reducedness_is_necessary`](lean:D5/S3/Quantum/AURICOmega/Hurwitz/UnreducedWordPopRefutation.reducedness_is_necessary)）：$X\overline{X} = Y\overline{Y} = (5, 0, 0, 0)$，两段历史已无从分辨。
:::

上述手算不仅是一次直观验算：整四元数旋子闸门的一般转移确定性（对任意态、任意旋子与任意非零整数分母，合法整除跃迁唯一确定后继态），以及等模方异词序双态 `psiXY` 与 `psiYX` 在模 $5$ 退栈闸门 `gateUnwindY` 下的严格分离，均由冻结的 D5 模块 `OmegaBargmannHaarHecke` 给出，所引声明的严格端记录为 `strict_omega.axioms: []`。

::: {.theorem #thm-ch16-quaternion-fractran-gate title="非阿贝尔四元数 Ω-FRACTRAN 闸门的确定性与模 5 词序分离" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic, D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation"}
在所引 D5 声明（`strict_omega.axioms: []`）使用的整四元数类型 `Quad4` 上，记整除跃迁关系 `Step psi A p q`（刻画态 `psi` 经旋子 `A` 与非零自然数分母 `p` 精确整除转移至后继态 `q`）及启用谓词 `Enabled psi A p`（存在后继态 `q : Quad4` 使该跃迁成立）。则以下两项结论同时成立：

1. **单步整除跃迁的确定性**（`quaternion_fractran_deterministic`）：对任意 `psi, A, q₁, q₂ : Quad4` 与整数 `p : Int`，若 `p ≠ 0` 且同时满足 `psi * A = p • q₁` 与 `psi * A = p • q₂`，则必有 `q₁ = q₂`。
2. **等模方异词序双态的模 5 精确分离**（`quaternion_fractran_order_separation`）：取 `psiX = (1, 2, 0, 0)`、`psiXY = (1, 2, 2, 4)`、`psiYX = (1, 2, 2, -4)` 与 $Y$ 轴退栈闸门 `gateUnwindY = (1, 0, -2, 0)` 及分母 $5$，则有

   $$
   \begin{aligned}
   &\mathrm{psiXY}.\mathrm{normSq} = 5^2 \;\land\; \mathrm{psiYX}.\mathrm{normSq} = 5^2 \\
   &\land\; \mathrm{Step}\;\mathrm{psiXY}\;\mathrm{gateUnwindY}\;5\;\mathrm{psiX} \\
   &\land\; \neg\,\mathrm{Enabled}\;\mathrm{psiYX}\;\mathrm{gateUnwindY}\;5,
   \end{aligned}
   $$

   即两枚相反词序状态共享模方 $5^2 = 25$，而分母为 $5$ 的退栈闸门 `gateUnwindY` 将 `psiXY` 干净转移至 `psiX` 同时阻塞 `psiYX`。
:::

::: {.proof}
第一部分：由 `psi * A = p • q₁` 与 `psi * A = p • q₂` 经等式传递性得 `p • q₁ = p • q₂`。在零公理整数环 `Omega.Int` 上逐分量展开，四个坐标分别满足 $p a_1 = p a_2$，即 $p(a_1 - a_2) = 0$；因 `p ≠ 0` 且整数环无零因子，左消去 `p` 即得四分量逐一相等，从而 `q₁ = q₂`。

第二部分：直接由整四元数模方定义计算得 `psiXY.normSq` $= 1^2 + 2^2 + 2^2 + 4^2 = 25 = 5^2$ 与 `psiYX.normSq` $= 1^2 + 2^2 + 2^2 + (-4)^2 = 25 = 5^2$。对 `psiXY` 展开四元数乘积得 `psiXY * gateUnwindY` $= (5, 10, 0, 0) = 5 \cdot (1, 2, 0, 0) = 5 \cdot \mathrm{psiX}$，结合 $5 \neq 0$ 立得 `Step psiXY gateUnwindY 5 psiX`。对 `psiYX` 展开得 `psiYX * gateUnwindY` $= (5, -6, 0, -8)$；若反设 `Enabled psiYX gateUnwindY 5` 成立，则存在整四元数 $q = (w, x, y, z) : \mathrm{Quad4}$ 满足 $5 \cdot q = (5, -6, 0, -8)$，尤其第二分量必满足 $5x = -6$。但对任意整数 $x$，若 $x \le -2$ 则 $5x \le -10 < -6$，若 $x \ge -1$ 则 $5x \ge -5 > -6$，导出矛盾，故 `¬ Enabled psiYX gateUnwindY 5`。全程仅依赖 `OmegaInit` 与 `OmegaMath` 中的零公理整数算术。完整证明由 Lean 内核检查。
:::

由此，非阿贝尔 $\Omega$-FRACTRAN 闸门不仅在概念层作为免标志素数的原生 LIFO 因果栈（`MODEL`），其核心整除确定性与模 $5$ 词序分离律本身亦以零公理内核定理稳固锚定。

### 16.2.1 初态放大多少倍，整段闸门才能一路整除 {#sec-om-ch16-clearing-scale}

闸门说“不整除”，并不等于这条路走不通，也可能只是初态的刻度太粗。固定一串闸门 $(A_1, p_1), \dots, (A_n, p_n)$，按次序逐拍施用、不许跳过，记第 $k$ 拍之后的有理状态为 $\mathbf{\Psi}_k = \mathbf{\Psi}_0 A_1\cdots A_k/(p_1\cdots p_k)$。乘法对标量倍是线性的，所以把初态放大 $s$ 倍，每一拍的状态也都放大 $s$ 倍；机器能走完全程，当且仅当 $s\mathbf{\Psi}_1, \dots, s\mathbf{\Psi}_n$ 都是整四元数。问题化为：最小的正整数 $s$ 是多少？

::: {.example #ex-om-ch16-clearing-scale-run title="被阻塞的 psiYX 放大到 15 倍后走完三道闸门"}
从上面被挡住的 $\mathrm{psiYX} = (1, 2, 2, -4)$ 出发，依次施用 $(\overline{Y}, 5)$、$(Y, 1)$、$(C, 3)$，其中 $C = (1, 2, 2, 0)$、$\|C\|^2 = 9$。把每拍的有理状态写成 $\frac{a}{b}\,\mathbf{r}$，其中 $\frac{a}{b}$ 既约，$\mathbf{r}$ 是四个坐标没有公因子的本原整四元数（`手工推导`）：

| 拍 | 有理状态 $\frac{a}{b}\,\mathbf{r}$ | $M = \lVert\mathbf{r}\rVert^2$ | $N = \lVert\mathbf{\Psi}_k\rVert^2$ | $M/\gcd(M, N) = b^2$ |
| :---: | :---: | ---: | ---: | :---: |
| $1$ | $\frac{1}{5}(5, -6, 0, -8)$ | $125$ | $5$ | $125/5 = 5^2$ |
| $2$ | $(1, 2, 2, -4)$ | $25$ | $25$ | $25/25 = 1^2$ |
| $3$ | $\frac{1}{3}(-7, 12, -4, -4)$ | $225$ | $25$ | $225/25 = 3^2$ |

三拍的分母是 $5, 1, 3$，最小公倍数为 $15$。放大 $15$ 倍，沿途是

$$
\begin{aligned}
(15, 30, 30, -60) &\to (15, -18, 0, -24) \\
&\to (15, 30, 30, -60) \to (-35, 60, -20, -20),
\end{aligned}
$$

一路整除。只看终点会误判：终态的分母是 $3$，可放大 $3$ 倍在第一拍就卡住，因为 $(15, -18, 0, -24)$ 不被 $5$ 整除；放大 $5$ 倍则卡在第三拍。
:::

表中有两条规律，各由一条定理给出：单独一拍需要的倍数恰是既约分母 $b$ 的倍数；而 $b$ 不必通分去找，两个模方就能定出它的平方。

::: {.theorem #thm-ch16-reduced-scale-denominator title="本原方向的放大判据与既约分母的模方公式" lean="D5/S3/Quantum/AURICOmega/PrimitiveNormGuard.clears_reduced_scale_iff_dvd, D5/S3/Quantum/AURICOmega/PrimitiveNormGuard.reduced_denominator_square_gcd"}
设 $a, b$ 为自然数，$\gcd(b, a) = 1$。

1. **放大判据**（`clears_reduced_scale_iff_dvd`）：设整四元数 $\mathbf{r}, \mathbf{v}$ 的四坐标内积满足 $\mathbf{r}\cdot\mathbf{v} = 1$。则对任意自然数 $s$，存在整四元数 $\mathbf{q}$ 使 $b\,\mathbf{q} = (as)\,\mathbf{r}$，当且仅当 $b \mid s$。
2. **分母的模方公式**（`reduced_denominator_square_gcd`）：设自然数 $N, M$ 满足 $N b^2 = M a^2$，且 $b > 0$、$M \neq 0$。则 $\gcd(M, N)\cdot b^2 = M$。
:::

::: {.proof}
第一项在等式两边与 $\mathbf{v}$ 作内积，得 $b\,(\mathbf{q}\cdot\mathbf{v}) = as$，故 $b \mid as$，由互素得 $b \mid s$；反向把 $s = bk$ 代入，取 $\mathbf{q} = (ka)\,\mathbf{r}$。第二项由互素逐次约去 $b$ 的因子，得到自然数 $k$ 使 $M = kb^2$、$N = ka^2$，而 $\gcd(b^2, a^2) = 1$，所以 $\gcd(M, N) = k$。完整证明由 Lean 内核检查。
:::

条件 $\mathbf{r}\cdot\mathbf{v} = 1$ 就是“本原”的证书：四个坐标的最大公因子为 $1$ 时，贝祖等式给出这样的 $\mathbf{v}$（`手工推导`），例如 $(5, -6, 0, -8)$ 可配 $(-1, -1, 0, 0)$。第二项用于闸门时，取 $M = \|\mathbf{r}\|^2$、$N = \|\frac{a}{b}\mathbf{r}\|^2$，并要求 $N$ 是整数。第一项取 $s = 1$，条件就成为 $b = 1$，再由第二项把它换成 $M \mid N$，就是不放大时的判据 [`literal_scale_iff_primitive_norm_divides`](lean:D5/S3/Quantum/AURICOmega/PrimitiveNormGuard.literal_scale_iff_primitive_norm_divides)：$\frac{a}{b}\mathbf{r}$ 本身是整四元数，当且仅当 $\|\mathbf{r}\|^2 \mid N$。表中第一拍 $125 \nmid 5$，正是 `psiYX` 被挡住的原因。

整段程序要求同一个 $s$ 清掉每一拍的分母，下面的定理说这些 $s$ 恰好是某一个数的全部倍数。

::: {.theorem #thm-ch16-common-clearing-scale title="一串分母的公共放大倍数及其平方" lean="D5/S3/Quantum/AURICOmega/PrimitiveNormGuard.all_prefix_lcm_and_square"}
设 $b_1, \dots, b_n$ 为有限个正自然数。则存在正自然数 $\ell$，使以下两项对任意自然数 $s$ 同时成立：

1. 每个 $b_k$ 都整除 $s$，当且仅当 $\ell \mid s$；
2. 每个 $b_k^2$ 都整除 $s$，当且仅当 $\ell^2 \mid s$。
:::

第一项说明 $\ell$ 就是最小公倍数；第二项说明平方之后的最小公倍数恰是 $\ell^2$。两条定理接起来（`手工推导`）：若每拍的模方 $N_k$ 都是整数，先由 $b_k^2 = M_k/\gcd(M_k, N_k)$ 只用模方算出各拍分母的平方，它们的最小公倍数就是 $\ell^2$，而初态的放大倍数可行当且仅当它是 $\ell$ 的倍数。上例中 $25, 1, 9$ 的最小公倍数为 $225 = 15^2$。

### 16.2.2 标签寄存器与方向各走各的 {#sec-om-ch16-tagged-route}

放大倍数并非只能一次付清的代价，它本身就能当寄存器用。把状态写成 $t\,\mathbf{\Phi}$：自然数标签 $t$ 是一台标量 FRACTRAN 的状态，整四元数 $\mathbf{\Phi}$ 是方向。一条**带标签的双侧规则**由左右两枚整四元数 $A, B$、普通分母 $d$、守卫 $g$ 与输出标签 $t'$ 组成，它要求找到整四元数 $\mathbf{R}$ 使

$$
(g d)\,\mathbf{R} \;=\; t'\, A\,(t\,\mathbf{\Phi})\,\overline{B}.
$$

$A = 1$ 时方向部分就是本节的右乘闸门 $(\overline{B}, d)$。希望的情形是：方向部分用掉 $d$，守卫 $g$ 只检查标签 $t$。但若 $\mathbf{\Phi}$ 或 $A, B$ 自己带有 $g$ 的素因子，守卫就可能被方向部分蒙混过关。下面的定理给出排除这种情形的条件。

::: {.theorem #thm-ch16-tagged-bilateral-guard title="带标签双侧规则的守卫判据" lean="D5/S3/Quantum/AURICOmega/TaggedBilateralDivisibility.tagged_step_requires_guard, D5/S3/Quantum/AURICOmega/TaggedBilateralDivisibility.tagged_step_iff"}
设 $A, B, \mathbf{\Phi}, \mathbf{W}$ 为整四元数，$g, d, t, t'$ 为自然数，满足互素条件 $\gcd\bigl(g,\, t'\,\|B\|^2\|A\|^2\,\lvert\mathbf{\Phi}\cdot\mathbf{W}\rvert\bigr) = 1$。

1. **守卫必要**（`tagged_step_requires_guard`）：若某个整四元数 $\mathbf{R}$ 满足 $(gd)\,\mathbf{R} = t'\,A(t\mathbf{\Phi})\overline{B}$，则 $g \mid t$。
2. **守卫判据**（`tagged_step_iff`）：若另有整四元数 $\mathbf{\Phi}'$ 使 $A\mathbf{\Phi}\overline{B} = d\,\mathbf{\Phi}'$，则这样的 $\mathbf{R}$ 存在，当且仅当 $g \mid t$。
:::

::: {.proof}
两边与 $A\mathbf{W}\overline{B}$ 作内积。双侧乘法只把内积放大常数倍：$(A\mathbf{\Phi}\overline{B})\cdot(A\mathbf{W}\overline{B}) = \|A\|^2\|B\|^2(\mathbf{\Phi}\cdot\mathbf{W})$，于是 $g$ 整除 $t\cdot t'\|A\|^2\|B\|^2\lvert\mathbf{\Phi}\cdot\mathbf{W}\rvert$，由互素条件只能整除 $t$。反向若 $t = gm$，取 $\mathbf{R} = (t'm)\,\mathbf{\Phi}'$ 即可。完整证明由 Lean 内核检查。
:::

第一项不要求方向部分整除：方向卡不卡住，都不能替标签付守卫的账。第二项的反向还给出新状态 $\mathbf{R} = \frac{t' t}{g}\,\mathbf{\Phi}'$，也就是标签按标量规则 $\frac{t'}{g}$ 更新，方向按 $\mathbf{\Phi} \mapsto \mathbf{\Phi}'$ 更新（`手工推导`）。互素条件不可去掉：取 $A = X$、$B = Y$、$\mathbf{\Phi} = \mathrm{psiXY}$、$d = t = t' = 1$、$g = 5$，则 $A\mathbf{\Phi}\overline{B} = (-15, 20, 0, 0) = 5\,(-3, 4, 0, 0)$，规则照样放行，而 $5 \nmid 1$；由 $\mathrm{psiXY} = XY$ 得 $A\mathbf{\Phi}\overline{B} = X^2\,(Y\overline{Y}) = 5X^2$，这个 $5$ 来自右侧的 $Y\overline{Y} = \|B\|^2 = 5$，与标签无关。

单步判据里的 $\mathbf{W}$ 是一件见证：$\mathbf{\Phi}\cdot\mathbf{W}$ 与 $g$ 互素，说明 $\mathbf{\Phi}$ 自身不含 $g$ 的素因子。连走多步时状态一直在变，见证要不要每步重找？若方向部分每步都保持模方，就不用，把见证也送过同一条规则即可。

::: {.theorem #thm-ch16-transported-witness-coprime title="见证沿保模方路线的搬运与逐拍互素" lean="D5/S3/Quantum/AURICOmega/TaggedBilateralPrefixWitness.dot_after_bilateral_step, D5/S3/Quantum/AURICOmega/TaggedBilateralPrefixWitness.transported_guard_coprime_prefix"}
1. **一步搬运**（`dot_after_bilateral_step`）：设整四元数 $A, B, \mathbf{\Phi}, \mathbf{W}, \mathbf{\Phi}'$ 与自然数 $d \neq 0$ 满足 $\|B\|^2\|A\|^2 = d^2$ 与 $A\mathbf{\Phi}\overline{B} = d\,\mathbf{\Phi}'$。则 $\mathbf{\Phi}'\cdot(A\mathbf{W}\overline{B}) = d\,(\mathbf{\Phi}\cdot\mathbf{W})$。
2. **逐拍互素**（`transported_guard_coprime_prefix`）：给定自然数 $n, g$，整四元数列 $A_i, B_i, \mathbf{\Phi}_i$，自然数列 $d_i$ 与初始见证 $\mathbf{W}_0$，满足 $\gcd(g, \lvert\mathbf{\Phi}_0\cdot\mathbf{W}_0\rvert) = 1$，且对每个 $i < n$ 有 $d_i \neq 0$、$\|B_i\|^2\|A_i\|^2 = d_i^2$、$A_i\mathbf{\Phi}_i\overline{B_i} = d_i\,\mathbf{\Phi}_{i+1}$ 与 $\gcd(g, d_i) = 1$。则存在以 $\mathbf{W}_0$ 为首项的整四元数列 $\mathbf{W}_i$，对一切 $i$ 有 $\mathbf{W}_{i+1} = A_i\mathbf{W}_i\overline{B_i}$，且对一切 $i \le n$ 有 $\gcd(g, \lvert\mathbf{\Phi}_i\cdot\mathbf{W}_i\rvert) = 1$。
:::

::: {.proof}
第一项由上一定理证明中的内积公式得 $d\,(\mathbf{\Phi}'\cdot\mathbf{W}') = d^2(\mathbf{\Phi}\cdot\mathbf{W})$，其中 $\mathbf{W}' = A\mathbf{W}\overline{B}$，再约去非零的 $d$。第二项对 $i$ 归纳：每拍的读数只多乘一个与 $g$ 互素的 $d_i$。完整证明由 Lean 内核检查。
:::

::: {.example #ex-om-ch16-tagged-route title="两步带标签路线：方向交换词序，标签从 9 走到 4"}
取 $X = (1, 2, 0, 0)$、$Y = (1, 0, 2, 0)$，方向路线为 $(A_0, B_0) = (X, Y)$、$(A_1, B_1) = (Y, X)$，每步 $d = 5$，满足 $\|A_i\|^2\|B_i\|^2 = 25 = 5^2$；每步都带标签规则 $\frac{t'}{g} = \frac{2}{3}$（`手工推导`）。

1. **方向与见证**：从 $\mathbf{\Phi}_0 = \mathrm{psiXY} = (1, 2, 2, 4)$ 与 $\mathbf{W}_0 = (1, 0, 0, 0)$ 出发，

   $$
   \begin{aligned}
   \mathbf{\Phi}_1 &= (-3, 4, 0, 0), & \mathbf{W}_1 &= (1, 2, -2, -4), & \mathbf{\Phi}_1\cdot\mathbf{W}_1 &= 5, \\
   \mathbf{\Phi}_2 &= (1, 2, 2, -4) = \mathrm{psiYX}, & \mathbf{W}_2 &= (-7, -16, 16, -8), & \mathbf{\Phi}_2\cdot\mathbf{W}_2 &= 25.
   \end{aligned}
   $$

   读数 $1, 5, 25$ 每步乘 $5$，始终与守卫 $3$ 互素。
2. **标签**：于是每一步放行当且仅当 $3$ 整除当时的标签。取 $t = 9$，标签走 $9 \to 6 \to 4$，终态为 $4\,\mathrm{psiYX} = (4, 8, 8, -16)$；取 $t = 3$，第一步后标签为 $2$，第二步受阻。能走完两步的标签恰是 $9$ 的倍数。
:::

两条定理合起来（`手工推导`）：方向路线逐拍整除且保模方时，只要守卫 $g$ 与各步的 $d_i$、带守卫 $g$ 的各条规则的输出标签及初始读数都互素，带守卫 $g$ 的那几步能否放行就完全由标量标签决定，更新也只是第 16.1 节那条单拍规则 $\frac{t'}{g}$。方向一侧按四元数乘法演化，标签一侧按标量规则演化，两本账互不干扰。

以上两小节所引声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为空（`strict_omega.axioms: []`）；官方端的同名记录含 `propext`，页面徽章读的是官方端。

## 16.3 二维整数矩阵环与普适凯莱—哈密顿恒等式 {#sec-om-ch16-mat2-cayley-hamilton}

为了把四元数旋子机与线性代数及有限域分裂表示直接接轨，在零公理基础层上只需构造由四枚整数打包而成的二维矩阵环 $\mathrm{Mat}_2(\mathbb{Z})$。记矩阵

$$
A \;=\; \begin{pmatrix} a & b \\ c & d \end{pmatrix}, \qquad B \;=\; \begin{pmatrix} e & f \\ g & h \end{pmatrix} \;\in\; \mathrm{Mat}_2(\mathbb{Z}),
$$

定义零公理算子：迹 $\operatorname{tr}(A) := a + d$、行列式 $\det(A) := ad - bc$、单位阵 $I := \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$，以及伴随矩阵 $\operatorname{adj}(A) := \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$。无需任何特征值存在性定理、复数代数闭域或线性空间的基底选择，纯整数环四则恒等展开立即呈现四条核心算术律：

1. **迹的循环不变性**：

   $$
   \operatorname{tr}(AB) \;=\; (ae + bg) + (cf + dh) \;=\; (ea + fc) + (gb + hd) \;=\; \operatorname{tr}(BA);
   $$

2. **行列式的严格乘性**：

   $$
   \begin{aligned}
   \det(AB) &= (ae + bg)(cf + dh) - (af + bh)(ce + dg) \\
            &= ad(eh - fg) - bc(eh - fg) \;=\; (ad - bc)(eh - fg) \;=\; \det(A)\det(B);
   \end{aligned}
   $$

3. **伴随矩阵双侧恒等式**：直接逐元相乘即见非对角元 $b d - b d = 0$ 与 $c a - c a = 0$ 恒等消去，对角元恰为 $ad - bc$，故

   $$
   A\,\operatorname{adj}(A) \;=\; \operatorname{adj}(A)\,A \;=\; \det(A)\,I;
   $$

4. **普适凯莱—哈密顿恒等式**：观察线性恒等式 $A + \operatorname{adj}(A) = \begin{pmatrix} a+d & 0 \\ 0 & a+d \end{pmatrix} = \operatorname{tr}(A)\,I$，两侧同乘 $A$ 并代入伴随恒等式即得

   $$
   A^2 - \operatorname{tr}(A)\,A + \det(A)\,I \;=\; A\bigl(A + \operatorname{adj}(A) - \operatorname{tr}(A)\,I\bigr) \;=\; \mathbf{0}.
   $$

这条两行证毕的纯多项式恒等式，恰恰是四元数旋子与二维矩阵计算之间的黄金桥梁。一方面，任意整四元数 $q = w + x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$ 与其共轭 $\bar{q} = w - x\mathbf{i} - y\mathbf{j} - z\mathbf{k}$ 满足 $q + \bar{q} = 2w$ 且 $q\bar{q} = \|q\|^2$，因而满足完全同构的二次特征方程 $q^2 - 2w\,q + \|q\|^2 = 0$——伴随阵 $\operatorname{adj}(A)$ 正是四元数共轭 $\bar{q}$ 在 $\mathrm{Mat}_2$ 中的孪生化身！另一方面，第十四章在模 $5$ 有限域 $\mathbb{F}_5$（$2^2 \equiv -1 \pmod 5$）中使用分裂映射 $\mathbf{i} \mapsto \begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix}$、$\mathbf{j} \mapsto \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$，[@thm-ch14-hurwitz-mod5-splitting] 冻结了六枚生成元之像的非零秩一外积形式与两两零乘积的判据。这枚映射把加法、乘法、零与单位元都原样搬过去（冻结声明 [`splitting_ring_homomorphism`](lean:D5/S3/Quantum/AURICOmega/Hurwitz/SplittingModFive.splitting_ring_homomorphism)）。因为 $2$ 在 $\mathbb{F}_5$ 中可逆，每个模 $5$ 的二阶矩阵都有写得出的原像；两个整四元数的像相同，当且仅当二者相差某个整四元数的 $5$ 倍；像为零矩阵，当且仅当四个坐标皆被 $5$ 整除（冻结声明 [`splitting_surjective_fibres`](lean:D5/S3/Quantum/AURICOmega/Hurwitz/SplittingModFive.splitting_surjective_fibres)）。这几条合起来就是环同构 $\mathbb{Z}[\mathbf{i},\mathbf{j},\mathbf{k}]/(5) \cong \mathrm{Mat}_2(\mathbb{F}_5)$（写成商环的一步为 `手工推导`）。在模 $5$ 的意义下，标量模方对应行列式，实部的二倍对应矩阵迹，共轭对应伴随阵（冻结声明 [`splitting_norm_trace_conjugate`](lean:D5/S3/Quantum/AURICOmega/Hurwitz/SplittingModFive.splitting_norm_trace_conjugate)）。于是 `psiXY` 与 `psiYX` 的模 $5$ 整除闸门就此直接化为 $2\times 2$ 矩阵的零矩阵检验。

上述全部四条二维整数矩阵算术律——迹循环不变性、行列式乘性、伴随阵双侧恒等式与普适凯莱—哈密顿恒等式——均已在使用 `OmegaInit` 与 `OmegaMath` 的 D5 形式化（`strict_omega.axioms: []`）中正式冻结：

::: {.theorem #thm-ch16-mat2-cayley-hamilton title="二维整数矩阵环的迹循环、行列式乘性、伴随恒等式与凯莱—哈密顿定理" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.trace_mul_comm D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.adjugate_identities D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton"}
在所引 D5 声明（`strict_omega.axioms: []`）使用的二维整数矩阵结构 `Omega.Mat2` 上，记矩阵乘积 `A.mul B`、标量倍乘 `Mat2.scale`、单位阵 `Mat2.one`、零阵 `Mat2.zero`、迹 `A.trace := a + d`、行列式 `A.det := ad - bc` 与伴随阵 `A.adj := ⟨d, -b, -c, a⟩`。则对任意 `A, B : Mat2`，以下四条恒等式普遍成立：

1. **迹的循环不变性**（`trace_mul_comm`）：

   $$
   (A.\mathrm{mul}\;B).\mathrm{trace} = (B.\mathrm{mul}\;A).\mathrm{trace};
   $$

2. **行列式的严格乘性**（`mat2_det_mul`）：

   $$
   (A.\mathrm{mul}\;B).\mathrm{det} = A.\mathrm{det}.\mathrm{mul}\;B.\mathrm{det};
   $$

3. **伴随矩阵双侧恒等式**（`adjugate_identities`）：

   $$
   A.\mathrm{mul}\;A.\mathrm{adj} = \mathrm{Mat2.scale}\;A.\mathrm{det}\;\mathrm{Mat2.one}
   \qquad \text{且} \qquad
   A.\mathrm{adj}.\mathrm{mul}\;A = \mathrm{Mat2.scale}\;A.\mathrm{det}\;\mathrm{Mat2.one};
   $$

4. **普适凯莱—哈密顿恒等式**（`cayley_hamilton`）：

   $$
   \bigl((A.\mathrm{mul}\;A).\mathrm{sub}\;(\mathrm{Mat2.scale}\;A.\mathrm{trace}\;A)\bigr).\mathrm{add}\;(\mathrm{Mat2.scale}\;A.\mathrm{det}\;\mathrm{Mat2.one}) = \mathrm{Mat2.zero}.
   $$

:::

::: {.proof}
第一项直接按矩阵乘法展开两条迹和式 $(ae + bg) + (cf + dh)$ 与 $(ea + fc) + (gb + hd)$，仅凭零公理整数加乘交换结合律（`Int.add_add_add_comm` 与 `Int.mul_comm`）一步重排相等。第二项先用四项展开引理 `expand` 分别展开 $(ae + bg)(cf + dh)$ 与 $(af + bh)(ce + dg)$，由左侧公项消去引理 `sub_common_left` 精确抵消共有交叉项 $(ac)(ef) + (bd)(gh)$，再将余下的 $(ad)(eh) + (bc)(fg) - \bigl((ad)(fg) + (bc)(eh)\bigr)$ 逆向因式分解为 $(ad - bc)(eh - fg) = A.\mathrm{det}\cdot B.\mathrm{det}$。第三项以矩阵分量外延性 `Mat2.ext` 分别核对 $A\operatorname{adj}(A)$ 与 $\operatorname{adj}(A)A$ 的四个分量：非对角元由加法逆元精确抵消为 $0 = \det(A)\cdot 0$，两枚对角元均化为 $ad - bc = \det(A)\cdot 1$。第四项同样由 `Mat2.ext` 逐元展开：两条非对角分量按 $(ab + bd) - (a + d)b + \det(A)\cdot 0 = 0$ 恒等消去，两条对角分量按 $((a^2 + bc) - (a + d)a) + (ad - bc) = 0$（及 $a, d$ 对换）由整数环分配律与逆元律消去为零。全程仅依赖零公理基础库 `OmegaInit` 与 `OmegaMath`。完整证明由 Lean 内核检查。
:::

::: {.example #ex-om-ch16-mat2-numeric-audit title="二维整数矩阵环四律的显式整数核验"}
取 $A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$ 与 $B = \begin{pmatrix} 1 & -2 \\ 5 & 3 \end{pmatrix}$（`手工推导`）：

- $\operatorname{tr}(A) = 6$，$\det(A) = 8 - 3 = 5$；$\operatorname{tr}(B) = 4$，$\det(B) = 3 - (-10) = 13$；
- 乘积 $AB = \begin{pmatrix} 17 & 5 \\ 21 & 10 \end{pmatrix}$ 与 $BA = \begin{pmatrix} 0 & -5 \\ 13 & 27 \end{pmatrix}$ 均具相同迹 $\operatorname{tr}(AB) = \operatorname{tr}(BA) = 27$，且 $\det(AB) = 170 - 105 = 65 = 5 \times 13 = \det(A)\det(B)$；
- 平方 $A^2 = \begin{pmatrix} 7 & 18 \\ 6 & 19 \end{pmatrix}$，代入凯莱—哈密顿式得 $A^2 - 6A + 5I = \begin{pmatrix} 7-12+5 & 18-18 \\ 6-6 & 19-24+5 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$，全程零除法、零根号、零公理。
:::

迹与行列式还回答一个更古老的问题：把 $A$ 看作分式变换 $x \mapsto \frac{ax + b}{cx + d}$，哪些点不动？去分母得二次方程 $c x^2 + (d - a)x - b = 0$，其判别式 $(d - a)^2 + 4bc$ 看上去与四个元素各自有关，其实只取决于迹与行列式。

::: {.theorem #thm-ch16-fixed-form-discriminant title="不动点二次型的判别式等于迹平方减四倍行列式" lean="D5/S3/PrimeForms/FixedFormDiscriminant.fixedFormDiscriminant_eq"}
对任意整数 $a, b, c, d$，

$$
(d - a)^2 + 4bc \;=\; (a + d)^2 - 4\,(ad - bc).
$$

即 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 的不动点二次型 $c x^2 + (d - a)x - b$ 的判别式为 $\operatorname{tr}(A)^2 - 4\det(A)$。
:::

用上例的 $A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$ 手算：方程是 $x^2 + 2x - 3 = 0$，判别式 $4 + 12 = 16 = 6^2 - 4\cdot 5$，两个不动点 $1$ 与 $-3$ 都是有理数。行列式为 $-1$ 时判别式化为 $\operatorname{tr}(A)^2 + 4$（[`det_neg_one_fixed_form_disc`](lean:D5/S3/PrimeForms/FixedFormDiscriminant.det_neg_one_fixed_form_disc)）；斐波那契矩阵 $\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ 的判别式是 $5$，不动点满足 $x^2 = x + 1$，正是黄金比及其共轭。这与[第十二章的判别式](ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-quadpoly-extensions)是同一个数：凯莱—哈密顿恒等式说 $A$ 满足 $\alpha^2 = \operatorname{tr}(A)\,\alpha - \det(A)$，把那里的参数对取为 $(\operatorname{tr}(A), -\det(A))$，$\Delta = b^2 + 4c$ 就成为 $\operatorname{tr}(A)^2 - 4\det(A)$。所以当这个数不是完全平方数时，$A$ 没有有理不动点，要写出不动点就得进入那座二次扩张域（`手工推导`）。这两条声明的严格端公理记录同样为空，官方端记有 `propext`。

::: {.remark #rem-om-ch16-literature-boundaries title="文献结果与证据分层说明"}
**文献结果，未在本书形式化。** 经典标量语言 FRACTRAN 及其通过模拟双计数器机器确立的图灵完备性见 J. H. Conway（“FRACTRAN: A Simple Universal Programming Language for Arithmetic,” in *Open Problems in Communication and Computation*, Springer, 1987, pp. 4–26）与 M. L. Minsky（*Ann. of Math.* **74**, 437–455, 1961）；极大整四元数环 $\mathcal{H}(\mathbb{Z})$ 的算术分解见 A. Hurwitz（*Nachr. Ges. Wiss. Göttingen*, 313–340, 1896）。本章中 [@thm-om-ch16-binary-name-compare] 对应所钉 `trureturing` 建立在 Mathlib 上的冻结 **`LEAN ✓`** 声明，[@thm-om-ch16-signed-prime-ledger]、[@thm-ch16-scalar-fractran-semantics]、[@thm-ch16-p-omega-halts-at-22]、[@thm-ch16-quaternion-fractran-gate]、[@thm-ch16-reduced-scale-denominator]、[@thm-ch16-common-clearing-scale]、[@thm-ch16-tagged-bilateral-guard]、[@thm-ch16-transported-witness-coprime]、[@thm-ch16-mat2-cayley-hamilton] 与 [@thm-ch16-fixed-form-discriminant] 则在使用 `OmegaInit` 与 `OmegaMath` 的 D5 形式化（`strict_omega.axioms: []`）中以冻结 **`LEAN ✓`** 声明分别锚定素数账本与正有理数的同构、标量 FRACTRAN 精确语义与停机稳定性、四门程序 $P_\Omega$ 从 $2^{17}$ 经 $15$ 次跃迁首次停机于 $22$ 的完整轨迹、非阿贝尔四元数闸门确定性与 `psiXY`/`psiYX` 模 $5$ 词序分离、本原方向的放大判据与既约分母的模方公式、正自然数表及其平方表的公共倍数判据、带标签守卫的整除判据与见证搬运，以及 `Mat2` 的迹循环、行列式乘性、双侧伴随恒等式、凯莱—哈密顿恒等式与不动点二次型的判别式公式；[@ex-om-ch16-nonabelian-stack-proof] 中一般既约词的退栈判据与第 16.3 节模 $5$ 分裂映射的同态、满射与纤维性质，所引声明的严格端公理记录同样为 `[]`（官方端记有 `propext`）；[@ex-om-ch16-sixteen-state-fractran-trace] 中的五素数指数分解、[@ex-om-ch16-nonabelian-stack-proof] 中的逐分量展开与 `gateUnwindX` 伴随核验，[@ex-om-ch16-clearing-scale-run] 与 [@ex-om-ch16-tagged-route] 的逐拍数值，由上述判据推出整段闸门词的可行放大倍数恰为各拍既约分母最小公倍数的倍数，由守卫判据与见证搬运推出标签与方向分开记账，由第 16.3 节的同态与纤维写出商环同构，以及具体数值示例 [@ex-om-ch16-mat2-numeric-audit] 为精确整数 **`手工推导`**；将非阿贝尔 $\Omega$-FRACTRAN 阐释为观察者原生机器语言属 **`MODEL`**。
:::

下面的短片把本章的三台机器依次跑一遍：标量 FRACTRAN、非阿贝尔整除闸门与二维整数矩阵环。

::: {.film src="the-spinor-machine"}
**一个数只记得“有多少”，一枚整四元数旋子还记得“谁先谁后”（2 分 49 秒）。** 标量 FRACTRAN 只保存一个正整数，每拍乘上第一枚使其保持整数的分数；分解质因数后，五座素数寄存器 $2, 3, 5, 7, 11$ 画成青色格柱，$\frac{3}{4}$ 的更新向量 $(-2, +1, 0, 0, 0)$ 从 2 号柱取走两格、给 3 号柱添上一格，整除守卫即任何寄存器不得低于零（品红虚线格）。右侧十六行账本随寄存器逐拍步进：$P_\Omega$ 从 $2^{17} = 131{,}072$ 经 $15$ 次跃迁停于 $22 = 2 \cdot 11$，$17 = 16 + 1$（屏幕计算，与 [@ex-om-ch16-sixteen-state-fractran-trace] 逐行一致）；绿色标签指向 [@thm-ch16-p-omega-halts-at-22] 与 [@thm-ch16-scalar-fractran-semantics] 中的停机稳定性。$3 \cdot 5 = 5 \cdot 3$ 抹去次序，标志素数为示意，整四元数状态的双重编码属 `MODEL`（紫色）。$X = 1 + 2\mathbf{i}$、$Y = 1 + 2\mathbf{j}$ 给出 $XY = (1, 2, 2, 4)$ 与 $YX = (1, 2, 2, -4)$，两枚虚部箭头一青一品红，模方同为 $25$；闸门右乘 $1 - 2\mathbf{j}$ 再除以 $5$：青色一列得 $(5, 10, 0, 0)$、余数全零而放行还原 $X$，品红一列得 $(5, -6, 0, -8)$、余数 $(0, 4, 0, 2)$ 而盖上 BLOCKED 印章，闸门 $1 - 2\mathbf{i}$ 把 $YX$ 退回 $Y$（[@ex-om-ch16-nonabelian-stack-proof]，后进先出的读法属 `MODEL`）；绿色标签指向 [@thm-ch16-quaternion-fractran-gate]。最后 $A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$、$B = \begin{pmatrix} 1 & -2 \\ 5 & 3 \end{pmatrix}$ 的 $AB$ 与 $BA$ 迹同为 $27$、$\det(AB) = 65 = 5 \times 13$、$A^2 - 6A + 5I$ 为琥珀色零矩阵（[@ex-om-ch16-mat2-numeric-audit]，屏幕计算），绿色标签指向 [@thm-ch16-mat2-cayley-hamilton]。
:::

读者可在下方的交互实验卡中把本章的标量有理计算与二维整数矩阵环并排跑通：逐拍回放四门 FRACTRAN 程序 $P_\Omega$ 从 $2^{17} = 131{,}072$ 经 $15$ 次整除跃迁精准停机于 $22$ 的完整素指数账本，并实时改动整数矩阵 $A, B \in \mathrm{Mat}_2(\mathbb{Z})$ 的元素，逐分量核验迹循环、行列式乘性、双侧伴随阵与凯莱—哈密顿恒等式 $A^2 - \operatorname{tr}(A)A + \det(A)I = 0$。

::: {.viz src="adelic-arithmetic-observer-lab" preset="scalar-fractran-and-mat2" height="520"}
**标量 FRACTRAN 轨迹与 `Mat2` 凯莱—哈密顿实验卡（`scalar-fractran-and-mat2`）。** 逐拍步进四门有理程序 $P_\Omega = [\frac{11}{49}, \frac{7}{25}, \frac{5}{9}, \frac{3}{4}]$ 从初态 $131{,}072 = 2^{17}$ 经 $15$ 次有效整除跃迁首次收敛至幂等停机态 $22 = 2 \cdot 11$ 的五素数指数演化（[@thm-ch16-scalar-fractran-semantics]、[@thm-ch16-p-omega-halts-at-22]、[@ex-om-ch16-sixteen-state-fractran-trace]），并同步调节二维整数矩阵 $A, B \in \mathrm{Mat}_2(\mathbb{Z})$ 的整数分量，现场核对迹循环性 $\operatorname{tr}(AB) = \operatorname{tr}(BA)$、行列式乘性 $\det(AB) = \det(A)\det(B)$、双侧伴随恒等式 $A\operatorname{adj}(A) = \det(A)I$ 与普适凯莱—哈密顿恒等式 $A^2 - \operatorname{tr}(A)A + \det(A)I = \mathbf{0}$（[@thm-ch16-mat2-cayley-hamilton]、[@ex-om-ch16-mat2-numeric-audit]）。
:::

有了以正交素数寄存器与非阿贝尔旋子栈合一的原生计算语言，下一章将视角从指令集抬升至整座自包含主体本身：当观察者所能接收的一切信息都封闭在内部、没有任何外部端口时，时间、空间、引力梯度与推理行动如何从同一枚有理保真度梯度中一体涌现。
