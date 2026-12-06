# 14.2 Pauli 字与稳定子综合征 {#sec-pauli-syndrome-parity}

既然 [@thm-no-cloning-overlap] 禁止我们把任意未知叠加态 $\alpha\lvert 0\rangle + \beta\lvert 1\rangle$ 复制成 $(\alpha\lvert 0\rangle + \beta\lvert 1\rangle)^{\otimes 3}$，量子纠错码究竟靠什么施展魔法？

诀窍在于：**不复制整个叠加态，而是只把正交基嵌入多体纠缠空间**（例如将 $\lvert 0\rangle \mapsto \lvert 000\rangle$、$\lvert 1\rangle \mapsto \lvert 111\rangle$ 线性延拓为 $\alpha\lvert 0\rangle + \beta\lvert 1\rangle \mapsto \alpha\lvert 000\rangle + \beta\lvert 111\rangle$），然后不再测量任何会暴露 $\alpha, \beta$ 的局部单比特方向线，而是专门测量多体**泡利字（Pauli words）**的联合奇偶校验面！

::: {.figure src="ch14-syndrome-table"}
**校验读出错在哪一位，读不出 $\alpha$、$\beta$。** 四行依次是错误 $I$、$X_1$、$X_2$、$X_3$；每行左边是 $E\lvert 000\rangle$，右边是 $E\lvert 111\rangle$，被翻的那一位描成品红；每串旁的两盏灯是 $g_1 = Z_1Z_2$ 与 $g_2 = Z_2Z_3$，亮起（品红）表示读数 $-1$。四种错误亮四组不同的灯；同一行左右两串亮的灯一样，所以读灯分不出 $\lvert 000\rangle$ 与 $\lvert 111\rangle$，也就碰不到 $\alpha$、$\beta$。灯亮不亮的规则是下文 [@lemma-pauli-word-phase] 之后的模 $2$ 奇偶。
:::

为了在任意有限模式数 $N \in \mathbb{N}$ 与任意局部能级数 $p \ge 1$（**$p$ 不必为素数，$N$ 允许为 $0$**）的一般框架下刻画这套代数，源码模块 `StabilizerGenuineEntanglementCommutationRank` 将一个 $N$ 模式模 $p$ 泡利字 $w$ 定义为三元组 $(\mathrm{phase}, x, z) \in \mathbb{Z}_p \times \mathbb{Z}_p^N \times \mathbb{Z}_p^N$（依次为离散相位、位移翻转指数向量与时钟相位指数向量）。

记 $p$ 次本原单位根 $\omega_p = \exp(2\pi i / p)$。在单个 $p$ 能级模式上，循环移位矩阵 $X$ 与对角时钟矩阵 $Z = \operatorname{diag}(\omega_p^j)$ 组成单模 Weyl 算子 $D(e, f) = X^e Z^f$（固定次序先 $Z$ 后 $X$）。由此，泡利字 $w$ 在 $N$ 模式空间上对应的算子为

$$
\bigl(\mathrm{pauliWordOperator}(w)\bigr)_{u, v} = \omega_p^{w.\mathrm{phase}} \prod_{n=0}^{N-1} D(w.x_n, w.z_n)_{u_n, v_n},
$$

而形式字乘积 $\mathrm{wordMul}(a, b) = (a.\mathrm{phase} + b.\mathrm{phase},\; a.x + b.x,\; a.z + b.z)$ 按分量在 $\mathbb{Z}_p$ 中相加。

当两个泡利字算子相乘时，每个模式 $n$ 上左侧的 $Z^{a.z_n}$ 跨过右侧的 $X^{b.x_n}$ 归并为标准次序 $X^{a.x_n + b.x_n} Z^{a.z_n + b.z_n}$，按 Weyl 关系 $Z^{a.z_n} X^{b.x_n} = \omega_p^{a.z_n b.x_n} X^{b.x_n} Z^{a.z_n}$ 吐出一枚交叉相位：

::: {.lemma #lemma-pauli-word-phase title="多模广义泡利字算子的乘法与交叉相位引理" lean="D5/S3/Quantum/Codes/StabilizerGenuineEntanglementCommutationRank.pauli_word_mul"}
设 $N \in \mathbb{N}$、$p \ge 1$。对任意两个 $N$ 模式模 $p$ 泡利字 $a, b$，其矩阵算子乘积满足

$$
\mathrm{pauliWordOperator}(a) \cdot \mathrm{pauliWordOperator}(b)
= \omega_p^{\sum_{n=0}^{N-1} a.z_n \cdot b.x_n} \cdot \mathrm{pauliWordOperator}\bigl(\mathrm{wordMul}(a, b)\bigr),
$$

其中指数和先在 $\mathbb{Z}_p$ 中求模再取 $\{0, \dots, p-1\}$ 代表元。
:::

::: proof
在每个模式 $n$ 上利用 $Z^{a.z_n} X^{b.x_n} = \omega_p^{a.z_n b.x_n} X^{b.x_n} Z^{a.z_n}$ 与 $X^p = Z^p = I_p$ 归并单模 Weyl 乘积，对所有模式连乘并把固有相位并入 $\mathrm{wordMul}(a, b)$ 即得。完整证明由 Lean 内核检查。
:::

请仔细留意 [@lemma-pauli-word-phase] 中的精妙分工：

1. **绝不能漏掉外部交叉相位标量**：在源码定义中，形式加法 $\mathrm{wordMul}(a, b)$ 的 `phase` 字段只负责把两人原有的相位 $a.\mathrm{phase} + b.\mathrm{phase}$ 相加；所有因非对易跨越产生的交叉相位 $\omega_p^{(\sum_n a.z_n b.x_n).\mathrm{val}}$ **全部以标量数乘 $\bullet$ 的形式立在 $\mathrm{pauliWordOperator}(\mathrm{wordMul}(a,b))$ 外部**。哪怕在最熟悉的多量子比特情形 $p = 2$（$\omega_2 = -1$）下，单模算子依然严格按 $X^{x_n} Z^{z_n}$ 排列，每一次 $Z X = -X Z$ 都会通过指数 $(a.z_n \cdot b.x_n).\mathrm{val}$ 贡献一个负号 $(-1)$，绝不能在计算中忽略。
2. **从双向交叉相位差导出辛内积与稳定子综合征**：由于 $\mathrm{wordMul}(a, b) = \mathrm{wordMul}(b, a)$，若我们将 [@lemma-pauli-word-phase] 正向乘一次 $(a \cdot b)$、反向乘一次 $(b \cdot a)$，两者的唯一差别就在于外部指数从 $\sum_n a.z_n b.x_n$ 变成了 $\sum_n b.z_n a.x_n$！特别地，当 $p = 2$ 时，稳定子校验算子 $a$ 与错误算子 $b$ 是对易（特征值 $+1$，无警报）还是反对易（特征值 $-1$，拉响警报），完全由模 $2$ 二元辛奇偶校验和

   $$
   \langle a, b\rangle_{\mathrm{symp}} = \sum_{n \in \mathrm{Fin}\,N} \bigl(a.z_n b.x_n + a.x_n b.z_n\bigr) \pmod 2
   $$

   决定！需要强调的是，[@lemma-pauli-word-phase] 本身是泡利字算子的精确代数乘法引理；至于如何利用这套综合征在不破坏逻辑态的前提下完整恢复受损信息，还需要引入码空间与正交综合征投影的恢复架构——这正是下一节的主题。

::: {.viz src="syndrome-decoding" preset="single" height="500"}
**一盏灯指出翻了哪一个比特。** 三比特重复码的两道校验 $g_1 = Z_1Z_2$、$g_2 = Z_2Z_3$ 跨在相邻两个比特之上。第一个比特翻了（品红的 X），只有跨在它上面的 $g_1$ 亮起（品红），$g_2$ 不亮：$X_1$ 与 $g_1$ 反对易、与 $g_2$ 对易，正是上式的模 $2$ 奇偶，交叉相位来自 [@lemma-pauli-word-phase]。解码器照灯翻回第一个比特（琥珀色），青色的柱子回到码空间，落在虚线上。
:::
