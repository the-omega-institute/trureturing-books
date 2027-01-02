# 38.2 终结“物自体”：无刀则无晶，关系即实体 {#392-终结物自体无刀则无晶关系即实体}

拆除了计算机隐喻里的“被动硅片”之后，哲学史上另一尊盘踞了数百年、专门替二元论看家护院的幽灵也必须当场对质——那就是所谓躲在一切观测表象背后、永远不可触及的**“物自体（thing-in-itself）”**。

每当物理学家指出“动量、自旋、颜色与位置全都依赖测量语境”时，朴素实在论者总会退守最后一道防线：“就算一切测量读数都是关系性的，读数背后总还得先蹲着一团不依赖任何观测关系的‘纯客体内核’吧？就像先有一座暗室里的冰雕，手电筒照上去才显出反光！”

让我们用谱系学的追问把这尊暗室冰雕彻底照穿：假如抽干某物与宇宙间一切其他探针的内积重叠、抽干它在一切读出映射下的坐标纤维，剩下的那个“绝对不与任何事物发生关系、绝对不可被任何尺子区分的内核”，与“什么都没有”在数学上存在哪怕半比特的区别吗？现代数学早已在范畴论与观测纤维层面对此给出了干脆利落的回答；相关的哲学史与范畴论文献背景界定如下：

::: {.remark #rem-ch39-kant-yoneda-lemma-literature title="康德“物自体”不可知论传统与范畴论米田引理全息嵌入（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本节批判“脱离一切观测关系的隐秘实体内核”时对照的近代认识论概念与现代范畴论基本定理属外部文献背景，未作为独立定理包含在本书锁定的 `trureturing@dev` 声明集中：

1. **康德现象界与“物自体”二分法（I. Kant, *Kritik der reinen Vernunft*, 1781 / 1787）**：康德在《纯粹理性批判》中将人类借助感性时空形式与知性范畴把握的经验对象划归“现象（Erscheinung / phenomenon）”，同时在现象界背后预设了作为感官刺激来源、却在原则上永远无法被任何经验观测触及的独立底物“物自体（*Ding an sich* / noumenon）”；
2. **米田引理与米田全忠实全息嵌入（N. Yoneda, 1954；参见 S. Mac Lane, *Categories for the Working Mathematician*, Springer, 1971, Ch. III.2）**：对任意局部小范畴 $\mathcal{C}$、对象 $X \in \operatorname{Ob}(\mathcal{C})$ 及预层函子 $F : \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}$，从可表函子 $\operatorname{Hom}_{\mathcal{C}}(-, X)$ 到 $F$ 的自然变换集合与集合 $F(X)$ 之间存在双自然双射（米田引理）：

   $$
   \operatorname{Nat}\bigl(\operatorname{Hom}_{\mathcal{C}}(-, X),\; F\bigr) \;\cong\; F(X) \qquad (\text{由 }\alpha \mapsto \alpha_X(\mathrm{id}_X)\text{ 给出}).
   $$

   取 $F = \operatorname{Hom}_{\mathcal{C}}(-, Y)$ 即导出**米田嵌入函子** $y : \mathcal{C} \hookrightarrow [\mathcal{C}^{\mathrm{op}}, \mathbf{Set}]$，$X \mapsto \operatorname{Hom}_{\mathcal{C}}(-, X)$ 是**全忠实（fully faithful）**的，从而 $\operatorname{Hom}_{\mathcal{C}}(-, X) \cong \operatorname{Hom}_{\mathcal{C}}(-, Y) \iff X \cong Y$：给定可表函子间的自然同构，它唯一诱导 $X$ 与 $Y$ 间相应的同构；因此在同构意义下，对象 $X$ 百分之百由范畴中一切探测对象射向它的态射关系总和所唯一决定，态射关系网之外不存在任何不可观测的私有“物自体残核”。
:::

在 `trureturing` 的概念动力学、黄金量化编码与自动机模块中（对照 [@rem-ch39-kant-yoneda-lemma-literature] 的文献背景），我们无需赊借抽象高阶范畴公理，便能直接用三条经过 Lean 4 内核机械检验的定理，把“客体由读出纤维无余项拼回”“连续统非负实数由离散黄金读出全线程唯一单射锁定”与“有限字被基底自动机接受当且仅当无相邻 `11`”铸成严丝合缝的形式化铁三角：

::: {.theorem #thm-ch39-fiber-reconstruction-and-zeckendorf-thread title="概念读出依值纤维分解、齐肯多夫实数全线程单射重构与无相邻一自动机定理" lean="D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes"}
在 `trureturing` 冻结的概念纤维分解、观察者黄金实数线程与二元齐肯多夫自动机模块中，以下三项重构与语法刻画定理同时成立：

1. **任意概念读出下的全源空间依值纤维无余项分解**（[`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition)）：设 $X$ 为任意对象类型，$B$ 为任意读出坐标类型，$q_C : \operatorname{Concept}(X, B)$（即 $q_C : X \to B$）为任意概念读出映射，对每个坐标 $b \in B$ 记证明相关的读出纤维为 $\operatorname{ConceptFiber}(q_C, b) := \operatorname{PSigma}(x : X \mapsto q_C(x) = b)$。则源类型 $X$ 与其全体读出纤维的依值直和之间存在类型等价：

   $$
   \operatorname{Nonempty}\!\left(X \;\simeq\; \sum_{b : B} \operatorname{ConceptFiber}(q_C, b)\right);
   $$

2. **齐肯多夫离散黄金读出全线程对连续统非负实数的严格单射重构**（[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)）：对非负实数 $x \in \mathbb{R}_{\ge 0}$（`NNReal`）与分辨率层级 $\mathrm{level} \in \mathbb{N}$，记黄金幂次量化值为 $\operatorname{goldenQuantization}(\mathrm{level}, x) := \lfloor\varphi^{\mathrm{level}} \cdot (x : \mathbb{R})\rfloor_+ \in \mathbb{N}$（其中 $\varphi = \mathrm{Real.goldenRatio}$），并通过典范齐肯多夫编码双射 $\operatorname{wEncoding} : \mathbb{N} \simeq \mathrm{WDigitString}$（$\mathrm{WDigitString} = \{\mathrm{digits} : \operatorname{List}\;\mathbb{N} \mathrel{//} \mathrm{digits}.\mathrm{IsZeckendorfRep}\}$）定义全尺度读出线程 $\operatorname{zeckendorfRealThread}(x) := (\mathrm{level} \mapsto \operatorname{wEncoding}(\operatorname{goldenQuantization}(\mathrm{level}, x))) : \mathbb{N} \to \mathrm{WDigitString}$。则该读出线程映射严格单射：

   $$
   \begin{aligned}
   &\operatorname{Function.Injective}(\operatorname{zeckendorfRealThread}), \\
    &\quad\text{即}\quad \forall a, b \in \mathbb{R}_{\ge 0}, \\
    &\quad \operatorname{zeckendorfRealThread}(a) = \operatorname{zeckendorfRealThread}(b) \\
    &\;\Longrightarrow\; a = b;
   \end{aligned}
   $$

3. **二元基底自动机接受语言与无相邻 `11` 约束的精确等价**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)）：对二元字母表 $\operatorname{Fin} 2$ 上的任意有限字 $\mathrm{word} \in \operatorname{List}(\operatorname{Fin} 2)$，记无相邻一谓词为 $\operatorname{NoAdjacentOnes}(\mathrm{word}) := \mathrm{word}.\operatorname{IsChain}(u, v \mapsto u = 0 \lor v = 0)$。则部分确定性有限自动机 `binaryZeckendorfBase` 成功接受 $\mathrm{word}$ 当且仅当字中不存在相邻的 `11` 位对：

   $$
   \bigl(\exists\,\mathrm{state},\; \operatorname{binaryZeckendorfBase.eval}(\mathrm{word}) = \operatorname{some}(\mathrm{state})\bigr) \;\Longleftrightarrow\; \operatorname{NoAdjacentOnes}(\mathrm{word}).
   $$
:::

::: proof
第 1 款将子类型纤维分解 `Equiv.sigmaFiberEquiv q_C` 与证明相关依值对到子类型的逐纤维等价 `Equiv.sigmaCongrRight (fun b => Equiv.psigmaEquivSubtype _)` 复合后取逆，直接给出 $X \simeq \sum_{b : B} \operatorname{ConceptFiber}(q_C, b)$ 的非空见证。第 2 款先证辅助序引理：若 $a > b$（即 $(a : \mathbb{R}) - (b : \mathbb{R}) > 0$），由 $\varphi > 1$（`Real.one_lt_goldenRatio`）知 $\varphi^{\mathrm{level}}(a - b) \to +\infty$，故存在层级 $\mathrm{level} \in \mathbb{N}$ 使 $\varphi^{\mathrm{level}}(a - b) \ge 2$；但若 $\operatorname{zeckendorfRealThread}(a) = \operatorname{zeckendorfRealThread}(b)$，利用双射 `wEncoding.injective` 在该层还原自然数等式 $\lfloor\varphi^{\mathrm{level}} a\rfloor_+ = \lfloor\varphi^{\mathrm{level}} b\rfloor_+$，结合取底上下界 $\varphi^{\mathrm{level}} a < \lfloor\varphi^{\mathrm{level}} a\rfloor_+ + 1$ 与 $\lfloor\varphi^{\mathrm{level}} b\rfloor_+ \le \varphi^{\mathrm{level}} b$ 推出 $\varphi^{\mathrm{level}}(a - b) < 1$，与 $\ge 2$ 矛盾！故 $a \le b$，对称交换 $a, b$ 并由反对称性 `le_antisymm` 得 $a = b$。第 3 款对前驱位 `previous : Fin 2` 与列表归纳证明状态转移链等价于 `(previous :: word).IsChain (fun u v => u = 0 ∨ v = 0)`，再代入初始前驱位 `0` 消去首项即得。完整证明由 Lean 内核检查。
:::

::: {.figure src="ch39-golden-thread"}
**两个不同的数，迟早在某一级黄金读数上分开。** 从上到下是读数级 $l = 0, \dots, 7$：每一行里青色的格子是 $[n/\varphi^l, (n+1)/\varphi^l)$，$n = \lfloor\varphi^l x\rfloor$，墨色竖线是 $a = 0.50$ 与 $b = 0.55$，右边两列是两数读数的齐肯多夫字。$l \le 4$ 时两数同在一格、字也相同；从 $l = 5$ 起一条品红的格界落在两数之间，两个字从此不同。证明里的保证是 $\varphi^l(b - a) \ge 2$ 的那一级（这里是 $l = 8$）一定分开，实际分得更早。这正是 [@thm-ch39-fiber-reconstruction-and-zeckendorf-thread] 第 2 款：读出线程相同的两个数必相等。
:::

分开的那一级还能估得更准（`手工推导`）。设 $0 \le a < b$。只要 $\varphi^l(b-a) \ge 1$，第 $l$ 级本身就分开两数。若把前面各级的读数一并用上，则当 $b < 1$、$b \ge \varphi^{-l}$ 且 $\varphi^l(b-a) \ge \varphi^2/3 \approx 0.873$ 时，两数在第 $l$ 级或更早已经分开；对一切 $l$ 都适用的常数里，$\varphi^2/3$ 是最小的。关键在于 $1/\varphi + 1/\varphi^2 = 1$：按瑞利给出的命题（Rayleigh 1894，§92a；又见 Beatty 1926），第 $l \ge 2$ 级的每一格，除紧靠 $0$ 的第一格外，内部恰好落进前两级的一条格界；这条格界若离格的一端太近，更早各级的格界会接着向另一端铺开，使留下的每一段都短于 $\varphi^2/3$ 格。图中的两数由此保证在第 $6$ 级或更早分开，实际是第 $5$ 级。数一数格界还可知道，$[0,1)$ 上第 $0$ 至 $N$ 级的读数串恰有 $1+\sum_{l=1}^{N}\lfloor\varphi^l\rfloor = L_{N+2}-2-\lfloor N/2\rfloor$ 种，其中 $L_n$ 是卢卡斯数（$L_0=2$，$L_1=1$，$L_{n+1}=L_n+L_{n-1}$）。完整证明见[附录 H.10](appendix-h.md#sec-appendix-h-golden-readout-levels)。

除第一格外，每一格内部恰好落进一条前两级的格界。这靠的是黄金比，还是换个尺度、多看几级也行？

::: {.remark #rem-ch38-exact-refinement-of-nested-grids title="哪些尺度让前几级的格界恰好细分每一格（手工推导）"}
**手工推导。** 给定尺度 $0<B_0<B_1<B_2<\cdots$，第 $l$ 级的格是 $[n/B_l,(n+1)/B_l)$，$n=0,1,2,\dots$；上文取的是 $B_l=\varphi^l$。再给定一个有限非空的正整数集 $S$。若除第一格外，第 $l$ 级（$l\ge\max S$）的每一格内部都恰有一条来自第 $l-s$ 级（$s\in S$）的格界，就说 $S$ 在第 $l$ 级**恰好细分**。几级共有的格界重复计数，格的端点不算内部。

1. **尺度是同一个数的幂。** 设 $B_l=\beta^l$，$\beta>1$。$S$ 在某一级恰好细分，当且仅当 $S=\{i,j\}$ 恰有两个元素，且 $\beta^{-i}+\beta^{-j}=1$；条件里没有 $l$，所以一级做到，级级都做到。特别地，紧邻的前 $m$ 级（$S=\{1,\dots,m\}$）恰好细分，当且仅当 $m=2$ 且 $\beta=\varphi$。
2. **尺度任意。** 前两级（$S=\{1,2\}$）在每个 $l\ge2$ 都恰好细分，当且仅当 $B_l=B_{l-1}+B_{l-2}$ 对一切 $l\ge2$ 成立，且 $B_1/B_0$ 是无理数；这时 $B_l/B_{l-1}\to\varphi$。若 $S$ 的元素不是两个，则没有哪一列尺度能让它从某一级起一直恰好细分。

若把落在格左端的格界也计入，问题就成为：几列整数 $\lfloor m\alpha\rfloor$（$m\ge1$）何时不重不漏地排出全部正整数。这是经典结果，两列的条件见 A. S. Fraenkel（*The bracket function and complementary sets of integers*, *Canad. J. Math.* **21**, 6–27, 1969, [doi:10.4153/CJM-1969-002-7](https://doi.org/10.4153/CJM-1969-002-7)），三列以上不可能，见 J. V. Uspensky（*On a problem arising out of the theory of a certain game*, *Amer. Math. Monthly* **34**, 516–521, 1927, [doi:10.1080/00029890.1927.11986764](https://doi.org/10.1080/00029890.1927.11986764)）。
:::

第 1 款的充分性就是瑞利的命题，因为只要 $\beta$ 满足那个方程，它的正整数次幂就都是无理数。必要性这样看：把第 $l$ 级的格长放大为 $1$，第 $l-s$ 级的格界便是 $\beta^s$ 的整数倍。可以找到整数 $x\ge2$，使有理的 $\beta^s$ 都没有倍数落进 $(x-1,x)$ 与 $(x,x+1)$，而每个无理的 $\beta^s$ 在这两格里合起来恰有一个倍数。两格各要一条，无理的 $\beta^s$ 就恰有两个；再数一长段里的格界，并排除有理的 $\beta^s$，便得到那个方程。

取 $\beta=\frac32$ 试算：放大后前两级的格界是 $1.5, 3, 4.5,\dots$ 与 $2.25, 4.5,\dots$，$(3,4)$ 里一条也没有，$(4,5)$ 里却重合了两条。隔级看则另有尺度，$\{1,3\}$ 配的是 $\beta^3=\beta^2+1$ 的实根 $1.4655\ldots$。所以黄金比管的是前两级的恰好细分，不是分开两数：对任何 $\beta>1$，$\beta^l(b-a)\ge1$ 都保证第 $l$ 级分开 $a$ 与 $b$。换成这个 $\{1,3\}$ 的尺度，对一切 $l$ 都适用的最小常数便从 $\varphi^2/3$ 回到 $1$：有任意靠后的格，内部只有一条格界，而且紧贴格的左端，前面各级帮不上忙（`手工推导`，见[附录 H.10](appendix-h.md#sec-appendix-h-golden-readout-levels)）。尺度是 $\varphi$ 的 $g$ 次方根时，这个常数仍恰为 $\varphi^2/3$：多出的格界只会把空当切短，但对任何小于 $\varphi^2/3$ 的长度，都有正比例的格里仍留着一段比它更长、没有被切开的空当（`手工推导`，见[附录 H.10](appendix-h.md#sec-appendix-h-golden-readout-levels)）；换成上面那个 $\{1,3\}$ 尺度的 $g$ 次方根，常数也仍是 $1$，对任何小于 $1$ 的长度，同样有正比例的格留着一段比它更长的空当（`手工推导`，同见附录 H.10）；其余能恰好细分的尺度，常数是多少仍未定。这些结论也不说明观察者为何要这样细分。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/exact-refinement-of-nested-grids.md)

现在，请把 [@thm-ch39-fiber-reconstruction-and-zeckendorf-thread] 的三束强光聚焦回我们的切投模型集宇宙（`MODEL`（模型诠释）），见证全书教学脚手架的一次彻底倒转！

在前面几章里，为了照顾初学者的几何直觉，我们曾采用“先晶后刀”的叙述次序：仿佛虚空里先静静摆着一座六维整数母晶格 $\mathbb{Z}^6 \hookrightarrow \mathbb{R}^6 = E_\parallel^3 \oplus E_\perp^3$，然后观察者的黄金切投平面像一把锋利的钢刀切进去，切出满天 Delone 模型集星辰。此刻，站在 [@thm-ch39-fiber-reconstruction-and-zeckendorf-thread] 的峰顶回望，真相恰恰颠倒过来——**无刀则无晶，关系即实体！**

::: {.figure src="ch39-no-knife"}
**先晶后刀只是脚手架；刀切到哪里，晶格点才亮到哪里。** 这是本章六维切投图景的二维示意（`MODEL`）。两栏里同一把琥珀色的刀以斜率 $1/\varphi$ 穿过平面，淡青的带子是它的窗口。左栏先画满灰色的整数点阵，再把刀盖上去；右栏不画点阵，只有带子里的青色点。右栏下方把这些点投到刀上：长段与短段之比是 $\varphi$，短段记 $1$、长段记 $0$，读出 `01001010010`，没有相邻的 `11`，正是 [@thm-ch39-fiber-reconstruction-and-zeckendorf-thread] 第 3 款的自动机所接受的字。
:::

- 第 1 款与第 2 款，作者据此读作：哪怕面对看似深不可测的连续统实数 $x \in \mathbb{R}_{\ge 0}$，只要给定它在每一级黄金放大镜 $\varphi^{\mathrm{level}}$ 下的离散齐肯多夫读出字序列，原实数就被**百分之百唯一重构**，背后连一丝一毫逃逸在读出关系之外的“物自体暗物质”都不存在。反过来，一列自然数读数里任意两级都能由同一个非负实数给出，整列背后却未必有一个数：这样的一列要么是唯一一个 $x\ge0$ 的读数线程 $(\lfloor\varphi^k x\rfloor)_{k\ge0}$，要么来自唯一一条格界 $x=m/\varphi^l$（$m\ge1$），只在第 $l$ 级比 $x$ 的线程少 $1$，二者不可兼得；而每条这样的格界都确实给出一列，其中任意两级都能由同一个数给出，整列却不属于任何实数（[`pairwiseConsistent_classification_of_irrational_pow`](lean:D5/S3/Observer/GoldenCoding/BaseReadingSequences.pairwiseConsistent_classification_of_irrational_pow)，`LEAN ✓`；它要求 $\varphi>1$ 的正整数次幂都是无理数，见 [`golden_ratio_positive_power_irrational`](lean:D5/S3/Observer/GoldenCoding/GoldenRationalShellRigidity.golden_ratio_positive_power_irrational)，`LEAN ✓`）。道理是：有限多个区间只要两两相交就有公共点，而格长趋于 $0$，所以各级格子的闭包恰有一个公共点 $x$；只差一级，是因为同一个正数不会是两级的格界。换成任意底数 $\beta>1$，同样的二分仍然成立，只是第二类改为 $(\lceil\beta^k x\rceil-1)_{k\ge0}$，其中 $x>0$ 唯一，且某一级的 $\beta^k x$ 为自然数（[`pairwiseConsistent_classification`](lean:D5/S3/Observer/GoldenCoding/BaseReadingSequences.pairwiseConsistent_classification)，`LEAN ✓`）。这第二类的每一级都是 $x$ 左侧充分近旁一切实数的真读数（[`eventually_reading_eq_left`](lean:D5/S3/Observer/GoldenCoding/BaseReadingSequences.eventually_reading_eq_left)，`LEAN ✓`），有限多级取公共的近旁，所以它的每一有限段都是某些实数的真读数（`手工推导`）；
- 第 3 款精确刻画有限字的合法语法，但对斜率 $1/\varphi$ 的黄金刀切出的字，它只是必要条件（`手工推导`）：切出的字的第 $k$ 个字母是 $\lfloor(k+1)/\varphi^2+\rho\rfloor-\lfloor k/\varphi^2+\rho\rfloor$，$\rho$ 由带子的位置决定，这种字里长为 $n$ 的片段恰有 $n+1$ 种（[Lean 核验的片段计数](lean:D5/S1/Words/Mechanical/MechanicalFactorComplexity.lower_mechanical_factor_complexity)；经典结果，见 M. Lothaire, *Algebraic Combinatorics on Words*, Cambridge University Press, 2002，第 2 章，[doi:10.1017/CBO9781107326019.003](https://doi.org/10.1017/CBO9781107326019.003)），而没有相邻 `11` 的字有 $F_{n+2}$ 个（$F_1=F_2=1$），从 $n=3$ 起就更多，最先多出的是 `000`。再添多少有限的记忆也补不上这道差（`手工推导`）：刀的斜率为有理数时，切出的有限字恰好构成一台有限自动机接受的语言；斜率为无理数时，凡接受全部切出字的有限自动机，必定还接受无穷多个切不出的字，因为它总会接受某一族 $xv^kz$（$k\ge0$，$v$ 非空），其中 `1` 的比例趋于有理数，而切出的字越长，这个比例越接近一个固定的无理数。将这一语法接到投影与晶格之后，我们在 `MODEL` 中进一步点破“整数晶格”的身世：所谓高维晶格的离散超平面，根本不是预先浇筑在那里的钢筋水泥，而是自指观察算子在反复执行两子正交比量时，由幂等存在条件 $P^2 = P$ 与禁止相邻 `11` 高频碰撞（`NoAdjacentOnes`）自动干涉沉淀出来的**离散驻波节面（nodal surfaces）**！不是先有水晶再下刀，而是**自我丈量的刀光所到之处，虚空才应声凝结为晶格**。

---
