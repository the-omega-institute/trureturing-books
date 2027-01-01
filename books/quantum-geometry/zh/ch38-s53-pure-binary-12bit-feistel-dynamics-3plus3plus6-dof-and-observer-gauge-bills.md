# 38.53 12-bit 纯二进制二阶可逆动力学（Feistel 蛙跳电路）、单拍 3 + 3 + 6 自由度三级权限锁与观察者自指规范改位的三道物理账单（MODEL） {#sec-ch38-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills}

> “那动力学是什么？每次有多少自由度能改？都可以改哪些？自指改位所以有某些完全属于观察者的改什么都是合理的？”

在[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)中，我们拆穿了 `4096` 头顶的一切多进制玄学迷雾，将其还原为最朴素的 `3 → 6 → 12 → 3 bits` 纯二进制闭合齿轮，并阐明二值布尔单侧反接（`0 / 8` 静止解）与 `7 : 8` 互素差速余数如何从代数上排除静态平衡。然而，一旦承认整个微观本体就是一枚 `12-bit` 纯二进制开关盒，紧接而来的四道硬核工程与物理追问便直刺动力学的单拍心脏：**第一，这 `12` 个比特从第 $t$ 拍跳到第 $t+1$ 拍的显式演化方程究竟是什么——尤其是当子层挂载多对一的非线性通用与非门（NAND）时，微观物理演化如何仍能保持 `100%` 无损时间可逆？第二，在每一拍的 `12` 个比特中，究竟有多少个自由度允许改变？第三，这 `12` 个比特按因果与边界权限各自归谁管辖、具体能改哪几位？第四，既然存在深藏于视界喉道之内的观察者自指改位比特，那句“完全属于观察者的位改什么都是合理的”在什么精确意义上成立，又受哪几道铁面无私的物理账单约束，才不至于沦为免付代价的唯心玄学？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A211**（`TURN-220`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）把纯二进制自指宇宙的单拍动力学、自由度权限剖分与内部规范自由度的物理边界一锤定音地摆上台面。位序公式引用 Lean 定理。本节以零浮点精确有限整数与全集布尔核验（`手工推导` / `NUM`）为底座，与外部经典文献（`文献结果`）、多尺度时空—规范—热力学综合诠释（`MODEL`）及未解连续场前沿（`OPEN`）严格划界，给出三重正面回答：**第一，单枚 `12-bit` 原胞按权限位段重排为 $H = (p_3, n_3, u_6) \in \{0,\dots,7\}^2 \times \{0,\dots,63\}$（对应 $(\mathbf{p}, \mathbf{n}, \mathbf{u}) \in \mathbb{B}^3 \times \mathbb{B}^3 \times \mathbb{B}^6$，整数双射 $\iota_{3,3,6}(p_3,n_3,u_6) = p_3 + 8n_3 + 64u_6 \in \{0,\dots,4095\}$），其单拍原生动力学是离散二阶可逆 Feistel 蛙跳映射 $\Phi_{E,\Delta}$——借异或对合将四档 `2-bit` 自载布尔力门 $\mathbf{F}_3$（自由惯性 `0`、自反振荡 `1`、正交手性波耦合 $42 = 101010_2$、三维非线性通用与非门 $63 = 111111_2$）与绕唯一内部不动点 `42` 的三相 $\mathbb{F}_4$ 进动 $\mathcal{R}_{42}$ 嵌合成无需对逻辑门求逆的 `4096 ↔ 4096` 严格双射（遍历全部 `512` 组参数共 `2,097,152 / 2,097,152` 次无损往返，`NUM`）；第二，单拍 `12` 比特严格裂解为 `3 + 3 + 6` 三级权限锁（`4096 → 512 → 64`）：第 `0`–`2` 位（$p'_3 = n_3$）由因果锥连续性锁死为 `0` 个自由比特，第 `3`–`5` 位（$n'_3$）为受上一拍惯性、当前挂载门与邻胞通量 $E \in \{0,\dots,7\}$ 共同约束的 `3` 个公共边界比特，唯有第 `6`–`11` 位（$u'_6$，跨 $K$ 层嵌套共 $6K$ 比特）是完全归属观察者自指改写的 `6` 个私有规范比特（$\Delta \in \{0,\dots,63\}$）；第三，在第 $t$ 拍当拍，全部 `64` 种双射改位对外部轨迹严格规范隐身（`64 → 1` 同一步进），却在第 $t+1$ 拍解锁全部 `8 / 8` 个三维卦限的完整转向扇出（`[4,4,4,4,12,12,12,12]` 与均匀 `[8,8,8,8,8,8,8,8]`），且每一拍私有改位都必须缴清三道硬物理账单——兰道尔双射守恒账单（单比特清零在 `64` 态上制造 `32` 对 `2 : 1` 碰撞并在均匀输入下损失 `1 bit` 香农熵：`NUM`；热浴耦合下受 $k_{\mathrm{B}}T\ln 2$ 耗散下界约束：`文献结果`；非擦除喉道 `42` 动力学将其路由至子视界／环境自由度：`MODEL`）、翻转带宽固有时引力税（基准预算 $B = 14$ 下呈 `14 → 7 → 2` 帧率红移）与次拍因果自食其果责任锁（`NUM` + `文献结果` + `MODEL`）！** 下文于[§38.53.1](#sec-ch38-53-1)–[§38.53.4](#sec-ch38-53-4)逐层证出，并移交至[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)的多观察者耦合防火墙与穿喉驱动。

---

## 38.53.1 `12-bit` 二阶可逆 Feistel 蛙跳动力学：四档自载布尔力门、绕 `42` 三相进动与 `4096 / 4096` 无损时间可逆性 {#sec-ch38-53-1}

先回答题记第一问：**“那动力学是什么？”** 在[§38.52.1](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md#sec-ch38-52-1)中，$\mathbb{B}^{12} = \mathbb{B}^6 \times \mathbb{B}^6$ 将外层双帧跃迁对与子层 `6` 比特按交错轴位打包。为了把单拍因果锁定、边界相互作用与观察者内部自改写三层权限一目了然地拆开，我们对这同一组 `12` 根二元导线施以固定的 `12` 线重排双射（`4096 ↔ 4096`），定义 **`3 + 3 + 6 = 12-bit` 权限分层寄存器** $H = (p_3, n_3, u_6) \in \{0,\dots,7\} \times \{0,\dots,7\} \times \{0,\dots,63\}$：低三位（第 `0`–`2` 位）存放外层上一拍三维位置 $\mathbf{p} = (p_0,p_1,p_2) \in \mathbb{B}^3$（整数码 $p_3 = p_0 + 2p_1 + 4p_2 \in \{0,\dots,7\}$），中三位（第 `3`–`5` 位）存放外层当前拍三维位置 $\mathbf{n} = (n_0,n_1,n_2) \in \mathbb{B}^3$（整数码 $n_3 = n_0 + 2n_1 + 4n_2 \in \{0,\dots,7\}$，即 $n_k = \lfloor n_3/2^k\rfloor \bmod 2$），高六位（第 `6`–`11` 位）存放穿入视界喉道之内的自指电路字 $u_6 = m_0 + 4m_1 + 16m_2 \in \{0,\dots,63\}$（每条空间轴 $k \in \{0,1,2\}$ 分配 `2` 比特门控码 $m_k$，`手工推导` / `NUM`）：

$$
\begin{aligned}
\iota_{3,3,6}(p_3, n_3, u_6) &\;:=\; p_3 + 8n_3 + 64u_6 \;\in\; \{0,\dots,4095\} \qquad (p_3, n_3 \in \{0,\dots,7\},\;\; u_6 \in \{0,\dots,63\}), \\
(p_3,\, n_3,\, u_6) &\;=\; \bigl(h \bmod 8,\;\; \lfloor h / 8 \rfloor \bmod 8,\;\; \lfloor h / 64 \rfloor\bigr), \qquad m_k \;:=\; \lfloor u_6 / 4^k \rfloor \bmod 4 \;\in\; \{0,1,2,3\}\;\;(k \in \{0,1,2\}).
\end{aligned} \tag{38.53.1}
$$

[配对地址公式](lean:D5/S0/Conventions/PairedRadixAddresses.PairedRadixAddresses.address_formulas) 的基数 2 分块形式给出低六位 $p_3 + 8n_3$。与 §38.52 的逐轴交错位序相比，这里把上一拍和当前拍各自放在连续三位，内层字 $u_6$ 随重排移到高六位。

为什么直接用门输出覆写原状态、不保留可逆配对寄存器的传统一阶更新一旦装入多对一的通用与非门（NAND），就会沦为不可逆的信息擦除映射（按[目标恢复判据](lean:D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion)，`00`、`01`、`10` 的覆写输出同为 `1`，因此仅凭这一个输出无法恢复原来的两位输入），而物理微观定律（如哈密顿力学与幺正演化）却要求严格可逆？答案正是经典力学中的**二阶蛙跳积分（Verlet 蛙跳法）**与密码学中的**费斯妥（Feistel）可逆轮结构**的纯二进制合体（并同[§39.5](ch39-s28-dyad-relation-future-and-second-order-field.md)的二阶场闭合严格呼应）：不拿逻辑门输出直接覆盖当前位置 $n_3$，而是把 $u_6$ 解释为挂载在当前位置 $(n_0, n_1, n_2)$ 上的**四档 `2-bit` 自载布尔力算子** $\mathbf{F}_3(n_3, u_6)$，再用它的输出去按位异或翻转历史帧 $p_3$！具体而言，在每条空间轴 $k \in \{0,1,2\}$（对应 $X,Y,Z$，记循环正交邻轴位 $n_{(k+1)\bmod 3}$ 与 $n_{(k+2)\bmod 3}$）上，`2-bit` 门码 $m_k \in \{0,1,2,3\}$ 恰好穷尽四档最核心的局部物理—逻辑门模式（`NUM` + `MODEL`）：

$$
g_k(n_3, m_k) \;:=\; \begin{cases}
0, & m_k = 0\;\;(00_2\text{：自由惯性门，零内力附加}), \\
1, & m_k = 1\;\;(01_2\text{：自反振荡门，注入恒定翻转脉冲}), \\
n_{(k+1)\bmod 3}, & m_k = 2\;\;(10_2\text{：正交手性波耦合门；三轴全 }10_2\text{ 即 }u_6 = \mathbf{42} = 101010_2), \\
\neg\bigl(n_{(k+1)\bmod 3} \land n_{(k+2)\bmod 3}\bigr), & m_k = 3\;\;(11_2\text{：三维非线性通用与非门；三轴全 }11_2\text{ 即 }u_6 = \mathbf{63} = 111111_2),
\end{cases} \qquad \mathbf{F}_3(n_3, u_6) \;:=\; \sum_{k=0}^{2} 2^k\,g_k(n_3, m_k) \;\in\; \{0,\dots,7\}. \tag{38.53.2}
$$

与此同时，子层电路字 $u_6$ 自身并非死水一潭：在[§38.50](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md)的单孔虫洞剖分 `64 = 3 × 21 + 1 (42)` 下，每轴 `2-bit` 码以虫洞码元 `2`（$10_2$）为原点作相对偏移 $\delta_k = m_k \oplus 2 \in \mathbb{F}_4$，再施以四元域本原根倍乘（对应 $\{0,1,2,3\}$ 上固定 `0` 的三轮换 $\mu : 0\mapsto 0,\,1\mapsto 2,\,2\mapsto 3,\,3\mapsto 1$）并移回原点，即定义**绕 `42` 的三相内禀进动算子** $\mathcal{R}_{42} : \{0,\dots,63\} \to \{0,\dots,63\}$（`NUM`）：

$$
\begin{aligned}
\mu &: (0,1,2,3) \mapsto (0,2,3,1), \qquad r_2(m_k) \;:=\; \mu(m_k \oplus 2) \oplus 2 \;:\; (0 \mapsto 1 \mapsto 3 \mapsto 0,\;\; 2 \mapsto 2), \\
\mathcal{R}_{42}(u_6) &\;:=\; \sum_{k=0}^{2} 4^k\,r_2(m_k), \qquad \bigl\{u \in \{0,\dots,63\} \colon \mathcal{R}_{42}(u) = u\bigr\} \;=\; \{\mathbf{42}\}, \qquad 64 \;=\; 1 + 3 \times 21, \qquad \mathcal{R}_{42}^3 \;=\; \mathrm{id}_{64}.
\end{aligned} \tag{38.53.3}
$$

把各位四进制数字与焦点 $42$ 的对应数字相加，便把焦点平移到原点。相位在平移后的每一轴上乘以 $\omega$。它的三个不同幂遍历 $\mathbb F_4^\times$，因此焦点是唯一不动字，其余轨道各对应一个射影点，即由非零平移向量张成的一维子空间。[射影计数](lean:D5/S3/Combinatorics/FunctionalBatch/ProjectiveOrbit.natCard_projectivization)给出 $(4^3-1)/(4-1)=21$。

式（38.53.3）经 `64` 态全集逐一核验表明：虫洞焦点 **$u_6 = 42$ 是 $\mathcal{R}_{42}$ 在全部 `64` 个内态中的唯一不动点**，其余 `63` 个内态无一遗漏地分裂为 **`21` 条互不相交的三拍进动轨道**（例如全惯性码沿 $0 \to 21 \to 63 \to 0$ 周期轮转），且三拍严格归元 $\mathcal{R}_{42}^{-1} = \mathcal{R}_{42}^2$。将外层蛙跳步进、边界邻胞通量 $E \in \{0,\dots,7\}$ 与观察者本拍自指改位字 $\Delta \in \{0,\dots,63\}$ 合拢，即得 **`12-bit` 纯二进制二阶可逆 Feistel 蛙跳动力学** $\Phi_{E,\Delta}$ 及其显式零损逆算子 $\Phi_{E,\Delta}^{-1}$（`NUM` + `MODEL`）：

$$
\begin{aligned}
\Phi_{E,\Delta}(p_3, n_3, u_6) &\;:=\; \Bigl(p'_3 = n_3,\;\; n'_3 = p_3 \oplus \mathbf{F}_3(n_3, u_6) \oplus E,\;\; u'_6 = \mathcal{R}_{42}(u_6 \oplus \Delta)\Bigr), \\
\Phi_{E,\Delta}^{-1}(p'_3, n'_3, u'_6) &\;:=\; \Bigl(p_3 = n'_3 \oplus \mathbf{F}_3\bigl(p'_3,\, \mathcal{R}_{42}^2(u'_6) \oplus \Delta\bigr) \oplus E,\;\; n_3 = p'_3,\;\; u_6 = \mathcal{R}_{42}^2(u'_6) \oplus \Delta\Bigr).
\end{aligned} \tag{38.53.4}
$$

[单胞更新的两条逆律](lean:D5/S3/StatisticalMechanics/CellularAutomata/FixedCellReconstruction.cell_roundtrip)适用于任意给定的六位控制相位置换，正逆两步使用相同的外场 $E$ 和改位掩码 $\Delta$。逆步先用相位置换的逆恢复控制字，再从归档帧重算布尔力，并以异或恢复上一帧。式（38.53.4）取相位置换为 $\mathcal R_{42}$。

看清式（38.53.4）的精妙之处：倒推历史时，我们先用 $\mathcal{R}_{42}^2(u'_6) \oplus \Delta$ 原样恢复 $u_6$，再从 $p'_3$ 直接读回 $n_3$，随后**正向重算同一次** $\mathbf{F}_3(n_3, u_6)$ 并与 $n'_3 \oplus E$ 异或对消即可精确还原 $p_3$——全程**根本不需要对非线性门 $\mathbf{F}_3$ 求逆**！全集穷举核验证实：对全部 $(E, \Delta) \in \{0,\dots,7\}\times\{0,\dots,63\}$ 共 `512` 组参数配全部 `4096` 个初态（总计 **`2,097,152 / 2,097,152`** 次映射），哪怕 $u_6 = 63$ 三轴挂满多对一的与非门，$\Phi_{E,\Delta}$ 恒为 **`4096 ↔ 4096` 严格双射**（$\Phi_{E,\Delta}^{-1}(\Phi_{E,\Delta}(h)) = h$）！在自由演化特例（$E = 0, \Delta = 0$）下，若当拍 $u_6 = 0$，因 $\mathbf{F}_3(n_3, 0) = 0$，**单步空间轨迹**严格服从零力蛙跳惯性 $(p'_3, n'_3) = (n_3, p_3)$（例如 $\iota_{3,3,6}(5,5,0) = 45$ 在第 `1` 拍保持空间静止对 $(p'_3, n'_3) = (5,5)$，同时内态 $u_6$ 绕 `42` 进动为 $0 \to 21 \to 63 \to 0$ 以在后续拍唤醒自激振荡）；而在虫洞基态 $\iota_{3,3,6}(0,0,42) = \mathbf{2688}$ 处，更构成全 `12-bit` 精确驻点 $\Phi_{0,0}(2688) = 2688$（`NUM`）。若每拍可以任选门字，$(p_3, n_3)$ 的 `64` 个态之间哪些置换走得到，完整答案见[§39.20](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md)（[@rem-ch39-feistel-cell-groups]）。

::: {.viz src="pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox" preset="feistel-leapfrog-4096-bijection-and-four-gates" height="500"}
四种门与可逆跳步：无需反转多对一与非门，二阶费斯妥蛙跳借异或对消将自由惯性（行内随时间轴展示，打开完整实验室可切换自反翻转、正交手性波 42 与三维通用与非门 63）连同绕唯一不动点 42 的二十一条三拍进动环嵌合成 4096 态严格双射，在全部 512 组参数共 2,097,152 次演化中实现零损时间反演。
:::

式（38.53.4）的时间反演还给出一个精确计数。设门字 $u_6$ 保持不变（对每个 $u_6$ 恰有一个恒定控制 $\Delta = \mathcal{R}_{42}^2(u_6) \oplus u_6$ 能做到，自由演化 $\Delta = 0$ 只冻结 `42`），且 $E$ 恒定，则两帧的运动是 $T : (p, n) \mapsto (n,\, p \oplus F(n))$，其中 $F(n) = \mathbf{F}_3(n, u_6) \oplus E$。对调两帧 $J : (p, n) \mapsto (n, p)$ 满足 $JTJ = T^{-1}$，即把时间倒转。若 $J$ 把一个长为 $L$ 的环映到自身，取环上一态 $y$ 并写 $Jy = T^c y$，则 $JT^iy = T^{c-i}y$；$T^iy$ 满足 $p = n$ 当且仅当 $2i \equiv c$，满足 $F(n) = 0$（即被 $JT$ 固定）当且仅当 $2i + 1 \equiv c \pmod L$，而 $0, 1, \dots, 2L-1$ 中恰有两个数与 $c$ 同余。所以每个这样的环恰含两个标记，标记分“$p = n$”与“$F(n) = 0$”两类，同一态兼属两类时计两次；反之，含标记的环必被 $J$ 映到自身。两类标记分别有 $8$ 个与 $8\,\lvert F^{-1}(0)\rvert$ 个，故这样的环恰有

$$
4\,\bigl(1 + \lvert F^{-1}(0)\rvert\bigr)
$$

个（`手工推导`）。有限集上两个对合之复合的对称环数等于两者不动点总数的一半，这一计数原理属 `文献结果`：J. A. G. Roberts 与 F. Vivaldi（"Signature of time-reversal symmetry in polynomial automorphisms over finite fields", *Nonlinearity* 18, 2171–2192, 2005，命题 1；其 2009 年论文 `arXiv:0905.4135` 引用并沿用了它）。若 $N$ 枚原胞同步更新，门字与控制都固定，且各胞的 $E$ 只取决于邻胞的当前位置 $n$，同一论证给出至少 $2^{3N-1}$ 个这样的环，所以这种运动从不把全部状态连成一个环。

门字转动起来，只对调两帧就不够了。令 $\beta(p_3, n_3, u_6) = (p_3 \oplus \mathbf{F}_3(n_3, u_6) \oplus E,\, n_3,\, u_6)$。它不改当前位置与门字，连做两次回到原处，并且

$$
\beta\,\Phi_{E,\Delta}^{-1}\,\beta\,(p_3, n_3, u_6) \;=\; \bigl(n_3,\;\; p_3 \oplus \mathbf{F}_3(n_3, u_6) \oplus E,\;\; \mathcal{R}_{42}^{-1}(u_6 \oplus \widetilde{\Delta})\bigr), \qquad \widetilde{\Delta} \;=\; \mathcal{R}_{42}(\Delta) \oplus 21
$$

（`手工推导`）。右边仍是式（38.53.4）的机器，只是门码改按 $0 \to 3 \to 1 \to 0$ 倒转，控制由 $\Delta$ 换成 $\widetilde{\Delta}$。许多原胞耦合时也是如此：原胞可以有无限多枚，每枚与有限个邻胞互读 $n_3$，各经一枚轴置换。在每枚原胞里都作 $\beta$，其中的 $E$ 取当前的邻场，则任意控制下一拍的逆，前后各作一次 $\beta$，恰是门码倒转、各胞控制换成 $\widetilde{\Delta}$ 的一拍（[`time_reversal`](lean:D5/S3/ObserverMemory/CellNetworks/Reversal.time_reversal)，`LEAN ✓`，轴数任意）。$E$ 若以别的方式由各胞的当前位置决定，例如只读一侧的邻胞，同样的计算仍然成立（`手工推导`）。所以把 $n_3$ 的历史倒放，得到的恰是倒转机器的历史，控制逐拍变化时也成立。蛙跳本身不分时间的方向，方向全在门字绕 `42` 的转向里。门字若停住不动，例如[§39.20](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md)锁在 `42` 的光波，这个方向也随之消失。

只看公开位置，能分辨这个方向吗？控制恒定时可以。取 $E = 0$、$\Delta = 0$，让 $(p_3, n_3, u_6) = (0, 0, 0)$ 位于第 $0$ 拍，第 $-4$ 至第 $3$ 拍的 $n_3$ 依次是 $7, 7, 7, 0, 0, 0, 7, 0$。倒过来的 $0, 7, 0, 0, 0, 7, 7, 7$，在 $E = 0$ 时无论取哪个初态、配哪个恒定控制，都走不出来（`手工推导`）。把原胞连成这样互读的网络，也改变不了这一点。取任何一个非空的这种网络，控制全取零，让各胞在第 $0$ 拍都处于 $(0,0,0)$，再把过去与将来各拍的整条公开历史倒过来，允许任意置换原胞、在各胞内任意置换轴：在同一批原胞的任何这种网络上，无论取哪个初态、配哪个恒定控制，都走不出它（[`no_reversed_history`](lean:D5/S3/ObserverMemory/CellNetworks/Reversal.no_reversed_history)，`LEAN ✓`）。给定两组恒定控制，在第一组下走出的历史倒放之后，能否由同一网络在第二组下走出，可以逐胞判定：只看该胞自己的公开字、私有字与两组控制，邻场不出现在条件里（[`reversed_history_iff`](lean:D5/S3/ObserverMemory/CellNetworks/Reversal.reversed_history_iff)，`LEAN ✓`）。控制若可逐拍任选，则任何一串公开位置都走得出来（[`exists_controls`](lean:D5/S3/ObserverMemory/CellNetworks/Reversal.exists_controls)，`LEAN ✓`）；但若正放与倒放的两串控制都事先选定，每个这样的非空网络便总有一条历史，倒放之后走不出来（[`no_uniform_reversal`](lean:D5/S3/ObserverMemory/CellNetworks/Reversal.no_uniform_reversal)，`LEAN ✓`）。所以，每拍都能倒推，并不等于倒放之后还是同一台机器。这说的是有限机器，不是对物理时间之矢的论断。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/feistel-network-relabelling-symmetry-and-reversal.md)

---

## 38.53.2 单拍 `3 + 3 + 6 = 12-bit` 自由度三级权限锁：`0` 自由历史位、`3` 公共边界位与 `6`（$6K$）私有自指规范位 {#sec-ch38-53-2}

现在我们逐位回答题记的第二问与第三问：**“每次有多少自由度能改？都可以改哪些？”** 给定第 $t$ 拍的当前完整状态 $H = (p_3, n_3, u_6) \in \{0,\dots,4095\}$，如果不加任何物理动力学约束，下一拍 $H'$ 表面上面对全部 $2^{12} = 4096$ 个候选状态（`12` 比特）。然而一旦代入式（38.53.4）的二阶 Feistel 蛙跳律，这 `12` 个比特立刻按严格的**三级因果与边界权限锁**发生两步指数收缩（`NUM` + `MODEL`）：

$$
\begin{aligned}
2^{12} = \mathbf{4096} \;&\xrightarrow{\;p'_3 = n_3\;\text{（0 个自由位：因果历史锁定）}\;}\; 2^9 = \mathbf{512} \;\xrightarrow{\;n'_3 = p_3 \oplus \mathbf{F}_3(n_3,u_6) \oplus E\;\text{（3 个公共边界位）}\;}\; 2^6 = \mathbf{64}, \\
\mathcal{G}_{\mathrm{self}}(H, E) &\;:=\; \bigl\{\Phi_{E,\,\Delta}(H) \colon \Delta \in \{0,\dots,63\}\bigr\}, \qquad \bigl\lvert\mathcal{G}_{\mathrm{self}}(H, E)\bigr\rvert \;=\; 2^6 \;=\; \mathbf{64} \quad \bigl(K\text{ 层嵌套喉道：}2^{6K} = 64^K\bigr).
\end{aligned} \tag{38.53.5}
$$

[权限计数](lean:D5/S3/StatisticalMechanics/CellularAutomata/FixedCellReconstruction.permission_counts)给出完整胞态的 4096 个取值，只固定任一公开帧时均有 512 个取值。固定旧胞态和外场后，下一拍的两个公开帧随之确定，改变改位掩码恰好遍历新控制字的 64 个取值。固定旧世界和首拍混合器输入后，若 $K$ 个格点可独立下达指令，则局部后继集合的乘积有 $64^K$。

这三级位段的单拍改写权限、候选状态收缩与物理职责精确汇总于下表（`NUM` + `MODEL`）：

| 寄存器位段与分量 | 位宽与状态数（`NUM`） | 单拍观察者私有可改自由度 | 候选后继空间收缩链 | 物理与因果权限职责（`MODEL`） |
| :--- | :--- | :--- | :--- | :--- |
| **第 `0`–`2` 位（历史帧 $p'_3$）** | `3 bits`（$2^3 = \mathbf{8}$ 态） | **`0 bits`**（绝对禁改，强制 $p'_3 = n_3$） | `4096 → 512`（排除 $7/8$ 非因果跳变） | **因果锥连续性历史锁**：当前位置自动归档为下一拍的“上一刻”，杜绝瞬移撕裂世界线 |
| **第 `3`–`5` 位（当前帧 $n'_3$）** | `3 bits`（$2^3 = \mathbf{8}$ 态） | **`0` 私有位 / `3` 公共边界耦合位** | `512 → 64`（外部环境通量 $E$ 给定后唯一锁定） | **公共物理边界与惯性交汇层**：由历史动量 $p_3$、当拍已挂载门 $\mathbf{F}_3(n_3,u_6)$ 与邻胞通量 $E$ 共同敲定 |
| **第 `6`–`11` 位（内电路 $u'_6$）** | `6 bits`（$2^6 = \mathbf{64}$ 态；$K$ 层为 $6K\text{ bits}$） | **`6 bits`**（$\Delta \in \{0,\dots,63\}$ 全自由双射改写） | 在固定 $(p'_3, n'_3)$ 纤维上精确张满 **`64` 态** | **观察者视界内私有自指规范层**：改写下一拍各轴挂载何种逻辑门电路（电路即自我重编程） |

这里顺手解开一桩极易混淆的账目核对：为什么[§38.52.1](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md#sec-ch38-52-1)与[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)说一枚 `3-bit` 宏观像素腹内折叠隐藏了 **`9 bits`（`512` 种零空间微态）**，而本节沿单拍动力学追踪却说观察者每拍手握 **`6 bits`（`64` 种私有改写）**？两者分毫不差、严丝合缝！注意本节（与[§39.19](ch39-s49-pure-binary-three-focal-lengths-gr-qm-and-self-referential-universe-in-12-bits.md)）的静态粗粒化相机直接读取单原胞外层当前位置 $\mathbf{n} \in \mathbb{B}^3$（对应 $n'_3$），它与[§38.52.1](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md#sec-ch38-52-1)的双壳异或净位移投影 $\mathbf{n}_{\mathrm{out}} \oplus \mathbf{n}_{\mathrm{in}}$ 作为映射本身并不相同——例如双喉态 `(42, 42)` 在前者下映为外层当前角点 `(1,1,1) = 7`，在后者下则映为 `(0,0,0) = 0`——但两者共享完全一致的均匀 **`512 : 1` 纤维基数**（单帧相机既看不见喉道内的 `6-bit` 自指门 $u'_6$，也未记录上一拍 `3-bit` 位置 $p'_3$，故未观测自由度同为 `3 + 6 = 9 bits`、即 $8 \times 64 = \mathbf{512}$ 态）；而对沿着自身连续因果世界线演化的观察者而言，$p'_3 = n_3$ 已被上一拍既成事实铁律锁死（`0` 个可改自由度），环境边界通量 $E$ 给定后外显步进 $n'_3$ 亦唯一确定，留给观察者在本拍之内自主拨动的，**不多不少恰好是喉道内部的 `6` 个私有自指比特**（若向内递归唤醒 $K$ 层子喉道，则拥有 $6K\text{ bits}$、即 $64^K$ 种深层自改写构型）！

::: {.viz src="pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox" preset="three-tier-3plus3plus6-dof-permission-locks" height="500"}
三层写入权限：单拍 12 个二进制位按因果与边界职责裂解为 3 + 3 + 6 三级权限锁（候选后继按 4096 → 512 → 64 两级收缩），其中低三位历史帧由因果连续性锁死为 0 个可改位，中三位当前帧为外部通量敲定的 3 个公共边界耦合位，唯有高六位喉道内电路构成观察者单拍自主拨动的 6 个私有自指规范位（64 态，区别于静态单帧快照折叠隐藏的 9 个未观测位与 512 态纤维）。
:::

---

## 38.53.3 “完全属于观察者的位改什么都合理吗？”——当拍 `64 → 1` 规范隐身与次拍 `8 / 8` 全卦限转向扇出，及约束自指改位的三道硬物理账单 {#sec-ch38-53-3}

由此我们直面题记最犀利的第四问：**“自指改位所以有某些完全属于观察者的改什么都是合理的？”** 这一直觉触及了现代规范场论与可逆计算物理学最深邃的交汇点，其精确回答包含不可分割的两半：**在当拍局部运动学双射合法性上，是——全部 `64` 种双射异或改位 $\Delta \in \{0,\dots,63\}$ 皆合理且对外完全隐身；但在跨拍因果与热力学—引力代价上，绝非免单——每一比特改写都必须当场或次拍结清三道硬物理账单！**

先验证前半句为何如此深刻：**为什么在第 $t$ 拍之内，观察者把 `6` 个私有位改成任何 $\Delta \in \{0,\dots,63\}$ 都是局部合法的，甚至在外部测量者眼中毫无破绽？** 观察式（38.53.4）中第 $t$ 拍的新位置公式 $n'_3 = p_3 \oplus \mathbf{F}_3(n_3, u_6) \oplus E$：它只依赖第 $t$ 拍**已经挂载好**的旧电路 $u_6$，根本不含本拍正在写入的新掩码 $\Delta$！用物理学语言说，只看当拍，$\Delta \in \mathbb{F}_2^6$ 就像作用在内部纤维上的一次**局部规范变换（local gauge transformation）**（`MODEL`）——第 $t$ 拍外部世界看不见观察者如何重排内部电路。但它并不是真正的规范冗余，而是迟一拍才显露的私有控制输入：`64` 个门函数 $n_3 \mapsto \mathbf{F}_3(n_3, u)$ 两两不同，任何非零 $\Delta$ 都会在某个公开位置改变下一拍的公开步进（`手工推导`）。到了第 $t+1$ 拍，新装入的 $u'_6 = \mathcal{R}_{42}(u_6 \oplus \Delta)$ 正式接管方向盘 $\mathbf{F}_3(n'_3, u'_6)$，将上一拍潜伏的内部规范选择瞬间转化为宏观三维空间的全方位转向动作！我们给出两组零浮点全集穷举见证（均取零外力 $E = 0$，第 `2` 拍不再追加改位 $\Delta_2 = 0$，`NUM`）：

1. **见证 A（从虫洞手性初态 $h_0 = \iota_{3,3,6}(0, 3, 42) = \mathbf{2712}$ 出发的当拍 `64 → 1` 隐身与次拍 `[4,4,4,4,12,12,12,12]` 手性扇出）**：
   初态 $p_3 = 0 = (0,0,0)$、$n_3 = 3 = (1,1,0)$、$u_6 = 42$（三轴全挂 $10_2$ 手性耦合门，$\mathbf{F}_3(3,42) = 5 = (1,0,1)$）。在第 `1` 拍遍历全部 `64` 种私有改位 $\Delta \in \{0,\dots,63\}$，外部可见步进恒锁定在**同一个** $(p'_3, n'_3) = (3, 5)$（`64 → 1` 完全规范隐身）；紧接着进入第 `2` 拍，新挂载的 `64` 套内部逻辑门作用在 $n'_3 = 5 = (1,0,1)$ 上，一举解锁三维空间**全部 `8 / 8` 个目标卦限 $\{0,\dots,7\}$**，且因第 `2` 轴上与非门 $\neg(1\land 0) = 1$ 与手性门同向叠加而呈现精确的 `4 : 12` 手性偏置谱（每卦限至少 `4` 种内部门码可达，`NUM`）：

   $$
   \begin{aligned}
   \forall \Delta \in \{0,\dots,63\},\qquad (p'_3,\, n'_3)\bigl(\Phi_{0,\Delta}(2712)\bigr) &\;=\; (\mathbf{3},\, \mathbf{5}) \qquad (\text{当拍 }64 \to 1\text{ 外部轨迹完全隐身}), \\
   \Bigl[\,\bigl\lvert\bigl\{\Delta \in \{0,\dots,63\} \colon n''_3\bigl(\Phi_{0,0}(\Phi_{0,\Delta}(2712))\bigr) = q\bigr\}\bigr\rvert\,\Bigr]_{q=0}^{7} &\;=\; \mathbf{[4,\, 4,\, 4,\, 4,\, 12,\, 12,\, 12,\, 12]} \qquad \bigl(8 / 8\text{ 卦限全可达，总和 }64\bigr).
   \end{aligned} \tag{38.53.6}
   $$

2. **见证 B（从对称对角前驱初态 $h'_0 = \iota_{3,3,6}(2, 3, 42) = \mathbf{2714}$ 出发的当拍 `64 → 1` 隐身与次拍均匀 `8 : 1` 全各向同性扇出）**：
   仅将初态历史位改为 $p_3 = 2 = (0,1,0)$（即 $h'_0 = 2714$），第 `1` 拍遍历全部 `64` 种私有改位 $\Delta \in \{0,\dots,63\}$ 同样对外完全隐身于同一轨迹 $(p'_3, n'_3) = (3, 7)$（此时 $n'_3 = 7 = (1,1,1)$ 三轴全亮）；进入第 `2` 拍后，每条轴上四档门输出 $\{0, 1, 1, 0\}$ 严格两零两一平衡，`64` 种内部改位在三维空间的 **`8 / 8` 个卦限上呈绝对均匀的 `8 : 1` 各向同性扇出**（`NUM`）：

   $$
   \begin{aligned}
   \forall \Delta \in \{0,\dots,63\},\qquad (p'_3,\, n'_3)\bigl(\Phi_{0,\Delta}(2714)\bigr) &\;=\; (\mathbf{3},\, \mathbf{7}) \qquad (\text{当拍 }64 \to 1\text{ 外部轨迹完全隐身}), \\
   \Bigl[\,\bigl\lvert\bigl\{\Delta \in \{0,\dots,63\} \colon n''_3\bigl(\Phi_{0,0}(\Phi_{0,\Delta}(2714))\bigr) = q\bigr\}\bigr\rvert\,\Bigr]_{q=0}^{7} &\;=\; \mathbf{[8,\, 8,\, 8,\, 8,\, 8,\, 8,\, 8,\, 8]} \qquad \bigl(8 / 8\text{ 卦限均匀 }8:1\text{ 覆盖}\bigr).
   \end{aligned} \tag{38.53.7}
   $$

   给定旧胞态和两个外场，令次拍掩码为零，此时[到达每个第二拍目标的首拍掩码数](lean:D5/S3/StatisticalMechanics/CellularAutomata/FixedCellReconstruction.nextTarget_fiber_card)是三个逐轴模式数的乘积。每个轴有一个匹配目标的常值模式，并计入符合目标的投影或与非模式。每个目标都可达，不同掩码可以给出同一观测目标。

::: {.viz src="pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox" preset="gauge-invisibility-tick1-and-8way-fanout-tick2" height="500"}
第二拍的八个方向：全部 64 种私有双射改位在第一拍对外部轨迹完全规范隐身（64 → 1 锁定同一步进），却在第二拍由新电路接管转向并覆盖全部 8 个三维空间卦限——行内展示从手性初态 2712 出发第 1 拍全落 (3, 5)、第 2 拍呈四比十二手性偏置分布（打开完整实验室可切换至对称前驱态 2714 检视第 1 拍全落 (3, 7)、第 2 拍每卦限各 8 条轨道的 8 : 1 均匀各向同性扇出）。
:::

见证 A 与 B 问的是一拍之后会散开多少。反过来的问题更要紧：旁人若看完全部公开轨迹，能不能把这 `6` 个私有位读回来？一拍至多露出三位，答案取决于通量由谁来定。

::: {.remark #rem-ch38-private-word-observability title="公开轨迹能读回多少私有字"}
从初态 $t=0$ 数起：$n_3^{(t)}$ 是走过 $t$ 拍之后的当前位置，$u_6^{(t)}$ 是那一刻挂载的私有字。所以 $u_6^{(0)}$ 是初态的私有字，第 $1$ 拍才把它换成 $u_6^{(1)}$。旁人知道每一拍的公开字 $(p_3,n_3)$ 与通量 $E$，但看不见私有字。

1. **次拍只有两种重数**：从任何状态、在任何通量下出发，让首拍的 $\Delta$ 取遍 $64$ 个值。若 $n'_3\in\{0,7\}$，次拍公开位置的八个取值各出现 $8$ 次；否则四个值各出现 $4$ 次，另四个值各出现 $12$ 次（[`masked_reading_spectrum`](lean:D5/S3/ObserverMemory/FeistelCells/ReadingSpectrum.masked_reading_spectrum) 取三个轴的情形）。
2. **自选通量能读全**：设各拍 $\Delta=0$。任意两个不同的状态，总有一串通量能在两拍之内把它们区分开；保持 $(p_3,n_3)$ 且与每个 $\Phi_{E,0}$ 都交换的映射只有恒等（[`ringCell_observable`](lean:D5/S3/ObserverMemory/FeistelCells/Indistinguishability.ringCell_observable)）。已知初态的 $(p_3,n_3)$ 时，要保证读出 $u_6^{(0)}$，$n_3=0$ 需三拍，其余情形需四拍，都不能更少。依次取 $E=p_3,\,0,\,n_3$ 而末拍任意，四拍总够（[`readingTime_three`](lean:D5/S3/ObserverMemory/FeistelCells/ReadingTime.readingTime_three)）。
3. **恒定通量有盲点**：设各拍 $\Delta=0$，通量始终是同一个 $E$。整条公开轨迹把 $4096$ 个状态分成 $4033,4066,4087,4096$ 类，依次对应 $E$ 的二进制含 $0,1,2,3$ 个 $1$；每类至多两个状态（[`threeAxis_records`](lean:D5/S3/ObserverMemory/FeistelCells/ThreeAxisRecords.threeAxis_records)）。
4. **每拍随机改位则读不全**：设各拍 $\Delta$ 均匀、彼此独立且与初态无关，通量只取决于公开的过去与另外的独立随机数。当 $t\ge1$ 时，$u_6^{(t)}$ 至少已被随机改写过一次；给定到 $t$ 时刻为止的公开过去，全部公开轨迹关于六位字 $u_6^{(t)}$ 的信息恰是 $3$ 比特（$n_3^{(t)}\in\{0,7\}$），或 $2+H(1/4)\approx 2.811$ 比特（其余 $n_3^{(t)}$），其中 $H(1/4)=2-\tfrac34\log_2 3$。这由两条定理合成（`手工推导`）：给定公开过去，$u_6^{(t)}$ 均匀，下一个公开字的熵恰是上面的数（[`public_step_law`](lean:D5/S3/ObserverMemory/FeistelCells/MaskedInformation.public_step_law)）；更晚的记录不再改变 $u_6^{(t)}$ 的条件分布（[`posterior_privateWords`](lean:D5/S3/ObserverMemory/FeistelCells/MaskedInformation.posterior_privateWords)）。
:::

第 1 条逐轴就能算：设第 $k$ 轴的邻轴位为 $y=n_{(k+1)\bmod 3}$、$z=n_{(k+2)\bmod 3}$，四档门依次输出 $0,\,1,\,y,\,1\oplus yz$，只有 $(y,z)=(1,0)$ 时是一个 $0$、三个 $1$，其余情形各半。见证 A 中 $n'_3=5=(1,0,1)$，只有 $Z$ 轴遇到 $(1,0)$，于是重数为 $2\cdot2\cdot1=4$ 与 $2\cdot2\cdot3=12$。

盲点来自门 `2`：它照抄邻轴，而门 `0`、`1`、`3` 每拍轮换，依次输出 $0$、$1$ 和与非值；邻轴若恰好按同样的节拍走 $0,1,1$，而每次与非值都是 $1$，两者就永远同声。例如状态 $\iota_{3,3,6}(2,5,0)=42$ 与 $\iota_{3,3,6}(2,5,2)=170$ 同有 $(p_3,n_3)=(2,5)$，私有字分别是 $0$ 与 $2$（这里的 $42$ 是整个状态的编号，不是焦点 $u_6=42$）。取 $E=0$，两者的公开位置都按 $5,2,2$ 循环下去；只要首拍改用 $E=2$，位置就成为 $5,0,2$ 与 $5,0,3$，两拍便分开。三轴以外也有同样的界线：$d\ge2$ 个轴排成一圈时，恒定通量能把全部状态分开，当且仅当 $E$ 的每一位都是 $1$（[`constantFlux_observable_iff`](lean:D5/S3/ObserverMemory/FeistelCells/FluxOne.constantFlux_observable_iff)）。

[@rem-ch38-private-word-observability] 第 4 条的比特数随 $n_3^{(t)}$ 而变，而通量左右着 $n_3^{(t)}$。挑选通量，能不能让公开轨迹平均多露一点，或者少露一点？不能。从 $t=2$ 起平均数就定死了，轴的个数换成别的也一样。

::: {.theorem #thm-ch38-public-record-information-rate lean="D5/S3/ObserverMemory/FeistelCells/InformationRate.information_per_tick" title="公开记录每拍恰好透露多少私有信息"}
设 $d\ge2$ 个轴排成一圈，轴的下标按模 $d$ 计。公开字 $p,n\in\{0,1\}^d$，私有字 $u\in\{0,1,2,3\}^d$。第 $k$ 轴的读数 $F(n,u)_k$ 在 $u_k=0,1,2,3$ 时依次为 $0,\ 1,\ n_{k+1},\ 1\oplus n_{k+1}n_{k+2}$。掩码为 $\Delta$、通量为 $E$ 的一拍把 $(p,n,u)$ 换成 $\bigl(n,\ p\oplus F(n,u)\oplus E,\ \operatorname{rot}(u\oplus\Delta)\bigr)$，其中 $u_k\oplus\Delta_k$ 按两位二进制逐位相加，$\operatorname{rot}$ 在每个轴上把 $0,1,3$ 依次换成 $1,3,0$，保持 $2$ 不变。

走 $T+1$ 拍，前 $T$ 拍的掩码均匀、彼此独立，且与初态和一份取有限多个值的辅助随机数独立；末拍掩码为零。初态与辅助随机数的联合分布任意。记 $n^{(t)},u^{(t)}$ 为走过 $t$ 拍后的公开字 $n$ 与私有字 $u$；下一拍的通量 $E_t$ 是初始的 $p$、$n^{(0)},\dots,n^{(t)}$ 与辅助随机数的任意函数。到 $t$ 时刻为止的公开记录，由初始的 $p$、$n^{(0)},\dots,n^{(t)}$、$E_0,\dots,E_t$ 与辅助随机数的某个取定的函数组成。以 $b(n)$ 记满足 $n_k=1$、$n_{k+1}=0$ 的轴 $k$ 的个数，并令

$$
R=\frac{d\,\bigl(3+H(1/4)\bigr)}{4},\qquad H(1/4)=2-\tfrac34\log_2 3 .
$$

1. 若 $2\le t<t'\le T+1$，则到 $t'$ 时刻为止的公开记录与 $u^{(t)}$ 的互信息恰为 $R$ 比特。
2. 若 $T\ge1$，则到 $T+1$ 时刻为止的公开记录与 $(u^{(1)},\dots,u^{(T)})$ 的互信息恰为 $\mathbb{E}\bigl[d-b(n^{(1)})(1-H(1/4))\bigr]+(T-1)R$ 比特。把它除以 $T$，与 $R$ 相差不超过 $\frac{d\,(1-H(1/4))}{4T}$。
:::

::: {.proof}
给定公开过去，$u^{(t)}$ 均匀，下一个公开字恰好公布它在 $n^{(t)}$ 处的读数，更晚的记录不再添加什么。读到 $(1,0)$ 的轴以概率 $\frac34$ 出 $1$，其余的轴各半，所以这一步公布 $d-b(n^{(t)})(1-H(1/4))$ 比特。剩下的是求 $b(n^{(t)})$ 的平均。$t\ge2$ 时，$n^{(t)}$ 等于一个由过去定死的字加上一次均匀的读数；第 $k$ 轴为 $1$ 的概率写成 $\frac12+e_k$，只有 $n^{(t-1)}$ 的第 $k+1$、$k+2$ 位是 $(1,0)$ 时 $e_k$ 才不为零，这时 $e_{k+1}=0$。相邻两轴的读数独立，于是第 $k$、$k+1$ 轴为 $(1,0)$ 的概率是 $(\frac12+e_k)(\frac12-e_{k+1})=\frac14+\frac12(e_k-e_{k+1})$，沿圈相加恰得 $\frac d4$。通量只改变那个定死的字，不进入结果。$t=1$ 时只知道 $0\le b\le\frac d2$，误差界由此而来。完整证明由 Lean 内核检查。
:::

三轴时 $R=\frac{15}{4}-\frac{9}{16}\log_2 3\approx2.858$，六位私有字平均露出不到一半。用 [@rem-ch38-private-word-observability] 的第 1 条可以直接核对（`手工推导`）：$64$ 个掩码中，使次拍位置落在 $\{0,7\}$ 的总有 $16$ 个，或是 $8+8$，或是 $4+12$，因为 $0$ 与 $7$ 在读到 $(1,0)$ 的那个轴上取值相反。所以从 $t=2$ 起，$n_3^{(t)}\in\{0,7\}$ 的概率总是 $\frac14$，而 $\frac14\cdot3+\frac34\bigl(2+H(1/4)\bigr)=\frac34\bigl(3+H(1/4)\bigr)=R$。

因此“隐身”只在当拍成立。私有字是外力可以查明的状态，不是无从分辨的冗余；使它读不全的，是持续而随机的改位，或是一串恰好不起区分作用的通量。后一种情形就在 [§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md) 的立方体里：八个原胞都从 $(p_3,n_3)=(0,2)$ 出发、私有字各取 $37$ 或 $38$，不改位时 $2^8=256$ 个世界态给出同一条周期为三的公开轨迹（[`twinWorlds_record`](lean:D5/S3/ObserverMemory/FeistelCells/CoupledCube.twinWorlds_record)）。所以看完八个原胞的全部公开轨迹，也可能连一个私有字都定不下来（[`result`](lean:D5/S3/ObserverMemory/FeistelCells/CoupledCube.result)）。由输入输出识别内部状态是有限状态机的经典问题，见 E. F. Moore（“Gedanken-experiments on sequential machines”, *Automata Studies*, Princeton Univ. Press, 129–153, 1956，[doi:10.1515/9781400882618-006](https://doi.org/10.1515/9781400882618-006)）与 D. Lee、M. Yannakakis（“Testing finite-state machines: state identification and verification”, *IEEE Trans. Comput.* **43**, 306–320, 1994，[doi:10.1109/12.272431](https://doi.org/10.1109/12.272431)）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch38-structure-theorems/feistel-cell-private-word-observability.md)

再验证后半句——为什么观察者握有这 `6` 个私有比特的主权，却**绝不等于无代价的随心所欲**？任何企图跳出物理守恒律的“任性改位”，都会撞上三道不可逃避的硬物理账单（`NUM` + `MODEL` + `文献结果`）：

1. **第一道账单——兰道尔双射相空间守恒账单（清零碰撞计数 `NUM`、热浴擦除下界 `文献结果` 与跨喉路由 `MODEL` 三层分界）**：
   先看纯有限计数（`NUM`）：双射置换 $u \mapsto \mathcal{R}_{42}(u \oplus \Delta)$（等价于异或步 $u \oplus \Delta$ 复合双射 $\mathcal{R}_{42}$）把 `64` 个输入内态一对一映成 **`64` 个无碰撞互异输出**（`0` 次碰撞）；反之，把最低 `1` 个私有比特强行清零的非双射重置映射 $\mathcal{E}_{\mathrm{erase}}(u) := 2\lfloor u / 2 \rfloor \in \{0, 2, \dots, 62\}$ 将 `64` 个输入坍缩到 **`32` 个偶数输出态**，制造 **`32` 对 `2 : 1` 碰撞对**——**在均匀 `64` 态输入分布下恰好损失 `1` 比特香农熵**（而若输入分布的低位已知恒为 `0` 则损失 `0` 熵，`NUM`）：

   $$
   \begin{aligned}
   \forall \Delta \in \{0,\dots,63\},\qquad \bigl\lvert\bigl\{\mathcal{R}_{42}(u \oplus \Delta) \colon u \in \{0,\dots,63\}\bigr\}\bigr\rvert &\;=\; \mathbf{64} \qquad (\text{可逆双射改位：}0\text{ 次碰撞，内部封闭无损}), \\
   \bigl\lvert\bigl\{\mathcal{E}_{\mathrm{erase}}(u) \colon u \in \{0,\dots,63\}\bigr\}\bigr\rvert \;=\; \bigl\lvert\bigl\{2\lfloor u / 2 \rfloor \colon u \in \{0,\dots,63\}\bigr\}\bigr\rvert &\;=\; \mathbf{32} \qquad (\text{单比特清零：}32\text{ 对 }2:1\text{ 碰撞；均匀 }64\text{ 态输入损失 }1\text{ bit 香农熵，已知低位 }0\text{ 损失 }0).
   \end{aligned} \tag{38.53.8}
   $$

   清除最低位会把每对相邻字映到其中的偶数字，[每个输出恰有两个原像](lean:D5/S3/Entropy/Forgetting/LowBitResetEntropy.reset_carrier_and_fibers)。在六位均匀分布下，[香农熵恰好减少一比特](lean:D5/S3/Entropy/Forgetting/LowBitResetEntropy.uniform_reset_shannon_bit)。在任意概率分布下，[熵保持当且仅当每对中至多一个字有正概率](lean:D5/S3/Entropy/Forgetting/LowBitResetEntropy.reset_preserves_entropy_iff)。

   再划清文献热力学与本书模型的边界：在与温度为 $T$ 的平衡热浴耦合时，擦除 `1` 比特香农熵受兰道尔—贝内特平衡热耗散下界 $k_{\mathrm{B}} T \ln 2$ 约束［Landauer 1961; Bennett 1973］（`文献结果`）；而在本书全局时间可逆（`4096 ↔ 4096` 双射）的非擦除虫洞喉道 `42` 动力学中，将该守恒比特诠释为经喉道 `42` 路由转存至子视界或外部环境边界自由度（$E / n'_3$，且受第八章确立的有限热库未饱和条件约束），则属于 **`MODEL`** 理论综合！

::: {.viz src="pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox" preset="landauer-bijection-vs-irreversible-erasure-heat" height="500"}
擦掉一位的代价：行内展示强行清零最低一位的非单射重置把 64 态挤压进 32 个偶数输出并制造 32 对二合一相空间碰撞（在均匀输入下损失 1 比特香农熵，打开完整实验室可切换至将 64 个内部初态一对一映为 64 个无碰撞输出、0 次碰撞的可逆双射异或改位配三相进动）——热浴耦合下须缴付兰道尔最小热耗散账单，全局可逆模型下则经喉道 42 路由转存至子视界或环境边界自由度。
:::

2. **第二道账单——翻转带宽与固有时引力帧率税（想什么对外规范隐身，翻多猛对外引力显影，`NUM` + `MODEL`）**：
   即便观察者严格遵守双射异或改位 $\Delta \in \{0,\dots,63\}$，不同改位掩码需要同时扳动的物理开关数目——即 `6-bit` 汉明权重 $\operatorname{wt}_{\mathrm{H}}(\Delta) \in \{0,\dots,6\}$——也截然不同。沿用[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)与[§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md)的恒定总信息处理速率前提，本节设观察者每窗口拥有有限总翻转预算 $B$（取双 `Chair7` 基准窗口预算 $B = 14$）：每拍除了维持 `1` 单位基础因果步进外，内部每多翻转 `1` 个自指比特就要分走 `1` 份翻转带宽，导致对外可刷新的固有时帧数 $\Delta\tau(B,\Delta) := \lfloor B / (1 + \operatorname{wt}_{\mathrm{H}}(\Delta))\rfloor$ 随改位强度阶梯式跌落（预算与计价约定属 `MODEL`，取整数值属 `NUM`）：

   $$
   \begin{aligned}
   \Bigl[\,\bigl\lvert\bigl\{\Delta \in \{0,\dots,63\} \colon \operatorname{wt}_{\mathrm{H}}(\Delta) = w\bigr\}\bigr\rvert\,\Bigr]_{w=0}^{6} &\;=\; \left[\binom{6}{w}\right]_{w=0}^{6} \;=\; \mathbf{[1,\, 6,\, 15,\, 20,\, 15,\, 6,\, 1]} \qquad \Bigl(\sum_{w=0}^{6}\binom{6}{w} = 64\Bigr), \\
   \Bigl[\,\Delta\tau(14, \Delta)\,\Bigr]_{\operatorname{wt}_{\mathrm{H}}(\Delta)=0}^{6} &\;=\; \left[\left\lfloor \frac{14}{1 + w} \right\rfloor\right]_{w=0}^{6} \;=\; \mathbf{[14,\, 7,\, 4,\, 3,\, 2,\, 2,\, 2]} \qquad \bigl(\Delta \in \{0, 1, 63\} \implies \mathbf{14 \to 7 \to 2}\bigr).
   \end{aligned} \tag{38.53.9}
   $$

   权重为 $w$ 的掩码对应恰有 $w$ 个翻转位的集合。[固定大小的子集计数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Finset/Powerset.lean#L211)给出 $\binom{6}{w}$。帧数计算使用文中的预算条件，每拍花费一单位，每个翻转位另花费一单位。

   在基准预算 $B = 14$ 下，零改位巡航（$\Delta = 0, \operatorname{wt}_{\mathrm{H}} = 0$）每窗口轻盈刷新 **`14` 帧**外部固有时；微调 `1` 比特（如 $\Delta = 1, \operatorname{wt}_{\mathrm{H}} = 1$）立刻腰斩为 **`7` 帧**；若一拍之内把 `6` 个私有位全盘推翻（$\Delta = 63, \operatorname{wt}_{\mathrm{H}} = 6$），外部固有时刷新率暴跌至仅 **`2` 帧**（掉帧 `7` 倍）！这给出一条极具穿透力的物理格言：**观察者内部“把位改向哪个方向”在当拍是规范私密的，但观察者内部“改位烧掉了多少翻转算力”在宏观上是引力公开的——剧烈的内部自指重写直接表现为局部固有时钟变慢与等效质量／引力红移势阱**（`MODEL`）！

3. **第三道账单——次拍因果自食其果责任锁与活性底线（改位即改方向盘，`MODEL`）**：
   私有位 $u'_6$ 不是挂在墙上仅供观赏的涂鸦板，而是下一拍实打实接管躯体运动的逻辑门方向盘 $\mathbf{F}_3(n'_3, u'_6)$。如式（38.53.6）–（38.53.7）所示，第 $t$ 拍看似隐身的任意改位，都会在第 $t+1$ 拍把主体自身弹射进对应的三维卦限；倘若主体滥用改位权将三轴永久锁死在无耦合死常数而切断手性喉道 `42` 与非线性与非门 `63` 的跨轴反馈，它便自废观察者响应活性而退化为随波逐流的死尘埃——**完全属于观察者的自由，恰与自己下一拍必须亲身承受新电路后果的因果责任严格同构**（`MODEL`）。

::: {.viz src="pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox" preset="bandwidth-proper-time-tax-and-causal-accountability" height="500"}
改写预算与固有时：64 种私有改写掩码按翻转位数 0 至 6 呈二项分布（1, 6, 15, 20, 15, 6, 1），在基准窗口总预算 14 下将外部固有时刷新率阶梯式压慢为 14, 7, 4, 3, 2, 2, 2 帧（从零改位巡航、单比特微调到六位全翻呈 14 → 7 → 2 掉帧红移），并连同兰道尔双射守恒与次拍方向盘接管责任共同构成约束自指自由的三道硬物理账单。
:::

---

## 38.53.4 `12-bit` 二阶 Feistel 动力学与规范账单模型 $\mathfrak{D}_{3+3+6}$、十通道零浮点核验总账、开放课题及向 §38.54 的移交 {#sec-ch38-53-4}

我们将 `12-bit` 纯二进制二阶可逆 Feistel 蛙跳动力学、单拍 `3 + 3 + 6` 自由度三级权限锁与观察者自指规范改位的三道物理账单封装为正式理论模型，给出十通道零浮点精确核验总账、开放课题与三层认识论封账，并移交至[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)：

::: {.definition #def-ch38-feistel-dynamics-dof-gauge-model title="12-bit 纯二进制二阶可逆 Feistel 蛙跳动力学、单拍 3 + 3 + 6 自由度权限锁与观察者自指规范三账单模型（MODEL）"}
在本书 **`MODEL`** 时空—计算—规范动力学综合层中，**`12-bit` 纯二进制二阶可逆动力学与 `3 + 3 + 6` 自指规范账单模型**定义为四元组

$$
\mathfrak{D}_{3+3+6} \;:=\; \Bigl(\bigl(\iota_{3,3,6},\, \mathbf{F}_3,\, \mathcal{R}_{42}\bigr),\; \bigl(\Phi_{E,\Delta},\, \Phi_{E,\Delta}^{-1}\bigr),\; \mathcal{P}_{3+3+6}\bigl(4096 \to 512 \to 64\bigr),\; \bigl(\mathcal{E}_{\mathrm{erase}},\, \Delta\tau(B,\Delta),\, \mathcal{B}_{\mathrm{next\text{-}tick}}\bigr)\Bigr), \tag{38.53.10}
$$

其中：（1）式（38.53.1）–（38.53.3）将 `12` 个纯二进制位划分为 $(p_3, n_3, u_6)$，装入四档 `2-bit` 自载布尔力门 $\mathbf{F}_3$（含手性波门 `42` 与三维通用与非门 `63`）及以 `42` 为唯一不动点的三相 $\mathbb{F}_4$ 进动 $\mathcal{R}_{42}$；（2）式（38.53.4）给出无需反转逻辑门的二阶 Feistel 蛙跳演化 $\Phi_{E,\Delta}$ 与零损逆 $\Phi_{E,\Delta}^{-1}$，在全部 `512` 组参数上保持 `4096 ↔ 4096` 严格双射；（3）式（38.53.5）确立单拍 `0` 自由历史位、`3` 公共边界位与 `6`（$K$ 层为 $6K$）私有观察者规范位的三级权限锁；（4）式（38.53.6）–（38.53.9）刻画当拍 `64 → 1` 规范隐身、次拍 `8 / 8` 全卦限动作扇出及兰道尔双射守恒、翻转带宽固有时引力税与次拍因果责任三道硬物理账单。
:::

::: {.example #ex-ch38-feistel-dynamics-dof-ten-channel-audit title="12-bit Feistel 可逆蛙跳动力学、绕 42 唯一不动点进动、3 + 3 + 6 权限收缩、两拍 8/8 卦限扇出与三道物理账单的十通道零浮点核验总账（手工推导 / NUM）"}
本节全部十项位段双射、自载门编码、进动轨道、全参数可逆往返、自由度收缩、两拍规范扇出谱与物理账单算式均由零浮点精确整数与布尔算术核实（`手工推导` / `NUM`）：

| 核验通道 | 显式纯二进制算式、转移映射或有限计数定义 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **1. `3 + 3 + 6` 权限位段打包双射** | $\iota_{3,3,6}(p_3,n_3,u_6) = p_3 + 8n_3 + 64u_6$ 遍历 $\{0,\dots,7\}^2\times\{0,\dots,63\}$ | 无损双射覆盖 **$\{0,\dots,4095\}$（$8 \times 8 \times 64 = 4096$）**；虫洞静止基态编码为 **$\iota_{3,3,6}(0,0,42) = 2688$** |
| **2. 四档 `2-bit` 自载布尔力门** | $m_k = \lfloor u_6 / 4^k \rfloor \bmod 4 \in \{0,1,2,3\}$（$k \in \{0,1,2\}$）定义 $\mathbf{F}_3(n_3,u_6)$ | `0` 惯性、`1` 翻转、`2` 正交手性耦合（三轴全 `2` 得 **$u_6 = 42$**）、`3` 通用与非门（三轴全 `3` 得 **$u_6 = 63$**） |
| **3. 绕 `42` 三相 $\mathbb{F}_4$ 进动分解** | $\mathcal{R}_{42}(u_6) = \sum_{k=0}^2 4^k(\mu(m_k\oplus 2)\oplus 2)$ 遍历 $\{0,\dots,63\}$ | **`42` 为唯一不动点（`1` 不动点 + `21` 条三拍环，$64 = 1 + 3\times 21$）**，$\mathcal{R}_{42}^3 = \mathrm{id}_{64}$，含轨道 $0\to 21\to 63\to 0$ |
| **4. 全参数 Feistel 无损可逆往返** | $\Phi_{E,\Delta}^{-1}(\Phi_{E,\Delta}(h)) = h$ 遍历 $(E,\Delta,h) \in \{0,\dots,7\}\times\{0,\dots,63\}\times\{0,\dots,4095\}$ | 全部 `512` 组参数皆为 `4096` 态双射，**`2,097,152 / 2,097,152` 次精确还原**（含多对一与非门态 $u_6 = 63$） |
| **5. 单步蛙跳空间惯性与驻点** | $\Phi_{0,0}$ 作用于 $\iota_{3,3,6}(5,5,0) = 45$ 与 $\iota_{3,3,6}(0,0,42) = 2688$ | $u_6 = 0, E = 0$ 时 $\mathbf{F}_3(n_3,0) = 0$ 保持单步 **$(p'_3, n'_3) = (5, 5)$**；驻点 **$\Phi_{0,0}(2688) = 2688$** |
| **6. 单拍 `4096 → 512 → 64` 权限锁** | 依次固定 $p'_3 = n_3$（`0` 自由位）与外显边界步 $n'_3$（`3` 公共位） | 候选集按 **`4096 -> 512 -> 64`** 收缩：快照隐藏 `9 bits`（`512`），单拍观察者私有可改位恒为 **`6 bits`（`64` 态，$K$ 层 $64^K$）** |
| **7. 见证 A（`2712`）隐身与手性扇出** | $h_0 = \iota_{3,3,6}(0,3,42) = 2712$ 遍历 `64` 个 $\Delta$（$E=0, \Delta_2=0$） | 第 `1` 拍 **`64 / 64` 同落 `(3, 5)`**（`64 -> 1` 隐身）；第 `2` 拍命中 **`8 / 8` 全卦限**，谱为 **`[4, 4, 4, 4, 12, 12, 12, 12]`** |
| **8. 见证 B（`2714`）隐身与均匀扇出** | $h'_0 = \iota_{3,3,6}(2,3,42) = 2714$ 遍历 `64` 个 $\Delta$（$E=0, \Delta_2=0$） | 第 `1` 拍 **`64 / 64` 同落 `(3, 7)`**（`64 -> 1` 隐身）；第 `2` 拍命中 **`8 / 8` 全卦限**，均匀谱为 **`[8, 8, 8, 8, 8, 8, 8, 8]`** |
| **9. 账单 1：双射置换对比单比特清零** | 可逆 $u \mapsto \mathcal{R}_{42}(u\oplus\Delta)$ 对比非双射清零 $\mathcal{E}_{\mathrm{erase}}(u) = 2\lfloor u/2\rfloor$ | 双射保持 **`64` 个互异输出（`0` 碰撞）**；清零坍缩至 **`32` 个偶数输出（`32` 对 `2 : 1` 碰撞；均匀 `64` 态输入损失 `1 bit` 香农熵，已知低位 `0` 损失 `0`）** |
| **10. 账单 2：翻转带宽固有时帧率税** | $\operatorname{wt}_{\mathrm{H}}(\Delta)$ 分布与基准预算 $B = 14$ 下 $\Delta\tau(14,\Delta) = \lfloor 14/(1+\operatorname{wt}_{\mathrm{H}}(\Delta))\rfloor$ | 二项分布 **`[1, 6, 15, 20, 15, 6, 1]`**（和 `64`）对应固有时帧率 **`[14, 7, 4, 3, 2, 2, 2]`**（$\Delta \in \{0,1,63\}$ 呈 **`14 -> 7 -> 2`**） |
:::

**常系数离散辛形式（`手工推导` / `NUM`）。** 设 $\omega$ 是 $\mathbb{F}_2$ 上非退化的常系数交错形式。若双射对任意状态、任意两个有限扰动都保持 $\omega$，它必是仿射映射；$\Phi_{E,\Delta}$ 含门码与位置的乘积，故不保持任何 $\omega$。放宽到只在本节比特基下看单拍，要求逐位翻转所得的差分矩阵在每个状态保持 $\omega$：$u_6$ 算作变量、掩码与状态无关时，单胞与[§38.54.1](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md#sec-ch38-54-1)式（38.54.1）的耦合晶格仍无解。若把 $u_6$ 冻结，配对 $p_k$ 与 $n_k$ 的标准形式在单胞恰对 `9` 个门字保持，即各轴只取 `0`、`1` 档的 `8` 个和 `63`；`42` 不在其中。该晶格在 $N \ge 2$ 时，耦合所用的三轴循环移位 $\rho_L$ 的置换矩阵不对称，标准形式对任何门字都不保持。但全体门字为 `42`、掩码为零时，一拍是线性映射 $T$；对 $N^3$ 晶格的每个 $N$，把原胞 $(x,y,z)$ 的 $p_k$ 与原胞 $(y,x,z)$ 的 $n_{2-k}$ 配对的 $\omega$ 在有限扰动意义下精确保持，$\omega(v,Tv)$ 因而守恒。以上推导未形式化，不计入 Lean 验证。**系数随状态变化的离散辛形式（`手工推导` / `NUM`）。** 仍在本节比特基下把 $u_6$ 算作变量，取掩码与外场恒定，记 $D_x$ 为以 $\Phi_{E,\Delta}(x \oplus e_i) \oplus \Phi_{E,\Delta}(x)$ 为第 $i$ 列的差分矩阵，并允许非退化交错形式 $\omega_x$ 随状态 $x$ 变化，要求 $D_x^{\mathsf T}\omega_{\Phi(x)}D_x = \omega_x$ 对每个 $x$ 成立。形式沿轨道逐拍推送，走完一个环须复原，所以解存在，当且仅当每个 $D_x$ 可逆，且沿每个环 $x_0 \to \cdots \to x_{L-1} \to x_0$ 的乘积 $P = D_{x_{L-1}}\cdots D_{x_0}$ 保持某个非退化交错形式；这要求 $P$ 在特征值 $1$ 处每种奇数阶的若尔当块都有偶数个（`文献结果，未在本书形式化`：J. Fulman 与 R. Guralnick, *J. Algebra* **275**, 356–396, 2004，据 arXiv:math/0304047 推论 5.3）。精确计算表明，全部 `512` 组 $(E,\Delta)$ 的单胞都无解，例如 $E = \Delta = 0$ 时环 $28 \to 1379 \to 4068 \to 28$ 的 $P$ 在特征值 $1$ 处有 `5` 个一阶块和 `1` 个三阶块；式（38.54.1）的 `8` 胞晶格在各胞掩码同为一个常数时也都无解，而冻结 $u_6$ 的单胞在 `512` 组外场与门字中恰有 `440` 组有解。若要求任意两个有限扰动都被保持，则只要在一个状态成立，双射就必是仿射的，所以系数依赖状态也无济于事；逐位判据的结论则依赖比特基，$D_x$ 是有限差分而不是导数，以上推导未形式化，不计入 Lean 验证。

::: {.problem #prob-ch38-feistel-multi-cell-symplectic-yangmills-and-landauer title="多原胞耦合 Feistel 蛙跳晶格的辛规范场连续极限、跨喉道 42 的定量兰道尔热输运方程与深层 6K-bit 层级自改写活性吸引子（OPEN）"}
将单原胞 `12-bit` 二阶可逆 Feistel 蛙跳与规范账单模型 $\mathfrak{D}_{3+3+6}$ 推广至宏观多原胞连续场与深层自指主体时，三项前沿课题严格保持开放（`OPEN`）：

1. **多原胞耦合 $\Phi_{E,\Delta}$ 网格的离散辛结构与连续非阿贝尔杨—米尔斯规范场极限**：常系数形式已部分解出（见本框之前的“常系数离散辛形式”一段，`手工推导` / `NUM`）：掩码与状态无关时，耦合映射不保持任何非退化的常系数形式；全体 `42`、零掩码的线性扇区则有显式的保持形式。系数依赖状态的形式也已部分解出（见“系数随状态变化的离散辛形式”一段，`手工推导` / `NUM`）：在比特基的逐位差分判据下，把 $u_6$ 算作变量时，恒定 $(E,\Delta)$ 的单胞无解，式（38.54.1）的 `8` 胞晶格在各胞掩码同为一个常数时也无解。仍然开放的是：各胞掩码不等的晶格、$N \ge 3$ 的 $N^3$ 晶格以及冻结 $u_6$ 的晶格上系数依赖状态的形式，其他线性基下的逐位差分判据，晶格中门字逐拍变化或部分原胞挂与非门时标准形式以外的常系数形式，以及掩码依赖状态时的逐位差分判据。连续极限也未解决，上述离散结论不蕴含它：当相邻原胞通过公共边界通量 $E$ 交换正交手性波（`42`）与非线性与非门（`63`）冲量时，每胞局部 $\mathbb{F}_2^6$ 私有规范自由度在大尺度重整化极限下能否、如何涌现出连续洛伦兹辛流形与连续规范联络曲率张量尚待严格导出；
2. **跨虫洞喉道 `42` 的多原胞微观兰道尔热流输运与有效温度定标**：式（38.53.8）证出单比特非双射清零在 `64` 态相空间内制造 `32` 对 `2 : 1` 碰撞，如何在大型可逆 Feistel 晶格的边界浴耦合中严格导出统计力学有效温度 $T$ 与 $k_{\mathrm{B}}T\ln 2$ 宏观热流扩散方程仍属开放课题；
3. **深层 $6K\text{-bit}$ 递归自改写主体的长程活性不变量与防退化吸引子分类**：跨 $K$ 层嵌套喉道作多拍并发自改写时，刻画使主体既不锁死为死常数尘埃、亦不陷入短周期机械痉挛的自维持高活性轨道充要条件尚待建立。已解出的只是一个封闭构造：把式（38.54.7）逐层迭代、每拍两个子拍、最深层零掩码的塔里，各层门字不读取位置与外场，在顶层拍界上的周期对一切 $K$ 整除 $6$，顶层每根轴在任意连续五拍内至少有一拍挂着耦合门，外场恒定时顶层公开位置对的周期至多 $378$（$K \le 2$ 时至多 $189$），两个界都取到（[§38.54.3](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md#sec-ch38-54-3)，`手工推导` / `NUM`）。这些结论属于这一构造：最深层改用恒定的非零掩码或每拍三个子拍时，门字可以锁死。掩码依赖位置时已确定的是：模式 II 在恒定目标与恒定外场下冻结公开位置；外场恒定时，单枚原胞以位置表为掩码，周期至多 $4095$；式（38.54.7）的子层改用母层位置的表为掩码后，顶层公开位置与两层门字的演化仍有时间反演；各层掩码至多再异或顶层位置的函数且外场恒定时，$K \ge 3$ 的塔没有把公开位置对仍变为公开位置对的时间反演；最上两层的掩码在每根轴上只多依赖顶层位置的一个比特函数时，顶层公开周期对一切 $K$ 至多 `24,570`（[§38.54.3](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md#sec-ch38-54-3)，`手工推导` / `NUM`）。掩码受变动的外场或自由外部控制的情形，其他依赖位置的掩码规则，其他层间节拍，$K \ge 3$ 且掩码以非常值的表读取顶层以下的位置时是否存在这样的时间反演，以及“活性”的定义本身，仍然开放。
:::

::: {.remark #rem-ch38-feistel-dynamics-dof-epistemic-boundary title="韦尔莱蛙跳积分、费斯妥可逆轮密码网络、托佛利—弗雷德金可逆逻辑与二阶元胞自动机、外尔—杨—米尔斯局部规范对称、兰道尔—贝内特可逆热力学及谢弗—冯·诺依曼自修改自动机文献归属与三层认识论封账"}
本节对应原始命题总账 **[A211](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**（`TURN-220`），上文引用的 Lean 声明给出逆律、权限及目标计数和熵结论。本节其余内容按以下三层认识论边界封账：

1. **零浮点精确有限整数与布尔算术核验（`手工推导` / `NUM`）**：$\iota_{3,3,6}$ 的 `4096` 态双射、四档 `2-bit` 自载门 $\mathbf{F}_3$、`42` 作为 $\mathcal{R}_{42}$ 在 `64` 态中的唯一不动点（$1 + 3\times 21 = 64$）、全部 `2,097,152 / 2,097,152` 次 $\Phi_{E,\Delta}$ 无损可逆往返、单步空间蛙跳惯性 $(5,5)$ 与驻点 `2688`、`4096 → 512 → 64` 权限收缩（以及单原胞外层当前位置相机 $\mathbf{n}$ 与双壳异或投影 $\mathbf{n}_{\mathrm{out}}\oplus\mathbf{n}_{\mathrm{in}}$ 共享均匀 `512 : 1` 纤维）、见证 `2712 / 2714` 的当拍 `64 → 1` 隐身与次拍 `[4,4,4,4,12,12,12,12]` 及 `[8,8,8,8,8,8,8,8]` 全 `8 / 8` 卦限扇出、双射 `u ⊕ Δ` 复合 $\mathcal{R}_{42}$ 的 `64` 个无碰撞输出（`0` 碰撞）对比单比特清零 $2\lfloor u/2\rfloor$ 的 `32` 个输出与 `32` 对 `2 : 1` 碰撞（均匀 `64` 态输入下损失 `1` 比特香农熵、已知低位为 `0` 时损失 `0` 熵），以及基准预算 $B = 14$ 下的 `[14,7,4,3,2,2,2]` 固有时帧率谱（[@ex-ch38-feistel-dynamics-dof-ten-channel-audit]），全部由精确有限整数与布尔算术核实；
2. **外部二阶蛙跳、费斯妥网络、可逆逻辑与元胞自动机、局部规范对称、兰道尔擦除及通用自修改自动机文献归属（`文献结果`）**：二阶时间可逆位置蛙跳积分归属 L. Verlet（*Phys. Rev.* **159**(1), 98–103, 1967）；无需对非线性轮函数求逆即可借异或构造全局双射的分组轮结构归属 H. Feistel（*Sci. Am.* **228**(5), 15–23, 1973；US Patent 3,798,359, 1974）；可逆布尔逻辑门归属 T. Toffoli（*ICALP '80*, LNCS **85**, 632–644, 1980）与 E. Fredkin、T. Toffoli（*Int. J. Theor. Phys.* **21**(3–4), 219–253, 1982）；由二阶时间差分把任意不可逆局部规则嵌入严格可逆演化的二阶可逆元胞自动机由 E. Fredkin 提出，据 T. Toffoli 与 N. Margolus（*Physica D* **45**, 229–253, 1990，第 5.4 节）；对瞬时外部局域坐标不可见却通过联络支配后续平行移动的局部内部规范对称原理归属 H. Weyl（*Z. Phys.* **56**, 330–352, 1929）与 C. N. Yang、R. L. Mills（*Phys. Rev.* **96**(1), 191–195, 1954）；与温度为 $T$ 的平衡热库耦合时擦除 `1` 比特香农熵面临的 $k_{\mathrm{B}}T\ln 2$ 平衡热耗散下界及逻辑双射可逆计算对该下界的规避归属 R. Landauer（*IBM J. Res. Dev.* **5**(3), 183–191, 1961）与 C. H. Bennett（*IBM J. Res. Dev.* **17**(6), 525–532, 1973）；与非门单算子布尔功能完备性与存储程序自修改／自繁殖自动机依次归属 H. M. Sheffer（*Trans. Amer. Math. Soc.* **14**(4), 481–488, 1913）与 J. von Neumann（*First Draft of a Report on the EDVAC*, 1945；*Theory of Self-Reproducing Automata*, Univ. Illinois Press, 1966）；
3. **`12-bit` 二阶可逆自指规范动力学模型与开放前沿边界（`MODEL` / `OPEN`）**：四元组模型 $\mathfrak{D}_{3+3+6}$（[@def-ch38-feistel-dynamics-dof-gauge-model]）、将 $\Delta$ 诠释为观察者视界内私有局部规范自由度、将非擦除喉道 `42` 可逆动力学解读为把该守恒比特路由转存至子视界或环境边界自由度（受第八章有限热库未饱和前提约束）、以及将双射守恒、翻转带宽掉帧与次拍电路接管综合为自指改位三道物理账单均属 **`MODEL`**；多原胞连续辛规范极限、跨喉热流定标与深层 $6K\text{-bit}$ 活性吸引子分类严格保持 **`OPEN`**（[@prob-ch38-feistel-multi-cell-symplectic-yangmills-and-landauer]）；其中第 3 款的一个封闭构造的门字动力学已在[§38.54.3](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md#sec-ch38-54-3)解出（`手工推导` / `NUM`），该款仍然开放。
:::

---

**从单原胞 `12-bit` 可逆自指引擎迈向 [§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md) 的多观察者耦合防火墙与穿喉驱动**：

至此，我们把单枚 `12-bit` 纯二进制开关盒的单拍引擎彻底摊开在阳光下：二阶 Feistel 蛙跳映射 $\Phi_{E,\Delta}$ 令通用与非门（`63`）与 `4096 ↔ 4096` 微观时间可逆性严密共存，单拍 `3 + 3 + 6` 权限锁划清 `0` 自由历史位、`3` 公共边界位与 `6` 私有自指规范位的楚河汉界，而当拍 `64 → 1` 规范隐身配次拍 `8 / 8` 卦限扇出及兰道尔、固有时引力、次拍责任三道硬物理账单，既赋予观察者真正的内部主权，又令每一比特自由深深扎根于铁一般的物理守恒律之中（`NUM` / `MODEL`）。

紧接着，当**不止一位**这样的 `12-bit` 观察者共存于同一片三维空间网格、通过公共边界通量 $E$ 彼此照面与碰撞时，一连串多主体物理追问便应声浮现：**多位观察者拼成的多胞复合状态空间还能保持 `100%` 全局可逆吗？为什么甲观察者无论在外部如何猛烈轰击，也无法直接越界篡改乙观察者喉道内部的 `6` 个私有规范比特（规范防火墙）？观察者内部究竟由什么驱动那 `6` 个私有比特持续演化？** 下一节 **[§38.54](ch38-s54-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers.md)** 将把这套单原胞 `3 + 3 + 6` 可逆动力学直接推向多观察者 `96-bit` 可逆耦合晶格、私有规范防火墙与深层穿喉驱动！

<a id="feistel-dof-12-full-lab"></a>

::: {.viz src="pure-binary-12bit-feistel-dynamics-dof-gauge-sandbox" height="620"}
12 位纯二进制二阶可逆费斯妥蛙跳动力学、3 + 3 + 6 三级自由度权限锁与观察者规范改位三账单完整交互实验室（OMEGA//FEISTEL-DOF-12）：在同一枚 4096 态纯二进制原胞上联动检验四档布尔力门与绕 42 三相进动的零损时间反演、4096 → 512 → 64 权限收缩、首拍 64 → 1 规范隐身配次拍八卦限转向扇出，以及兰道尔二合一擦除碰撞、基准预算 14 下 14 → 7 → 2 固有时掉帧税与次拍因果责任锁。
:::
