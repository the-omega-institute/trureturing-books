# 14.3 正交综合征中的逻辑恢复 {#sec-orthogonal-syndrome-recovery}

当环境噪声把原本安居在基准码空间里的逻辑态 $\rho \in M_d(\mathbb{C})$ 踢进了不同的错误通道时，为什么我们能够像外科手术一样把错误剥离、让 $\rho$ 原封不动地复原？

从几何上看，秘密全在于**正交分室（orthogonal syndrome subspaces）**（见图 14 面板 II）。设想物理空间 $\mathbb{C}^n$ 中有 $|s|$ 间两两正交、每间都是 $d$ 维的房间，由一族等距嵌入矩阵 $S_i \in M_{n \times d}(\mathbb{C})$（$i \in s$，$s, n, d$ 均为有限指标集）刻画，满足正交综合征条件：

$$
\forall i, j : s,\qquad S_i^* S_j = \begin{cases} I_d & \text{若 } i = j, \\ 0 & \text{若 } i \neq j. \end{cases}
$$

这意味着：对每一个综合征编号 $i \in s$，$S_i^* S_i = I_d$ 保证 $S_i$ 把 $d$ 维逻辑球体无畸变地等距放进第 $i$ 间综合征子空间；而当 $i \neq j$ 时，$S_i^* S_j = 0$ 保证不同综合征房间之间严格垂直、绝不串门！

::: {.viz src="syndrome-decoding" preset="rooms" height="500"}
**错误把态整个搬进另一间房。** 下面的八个基态按两道校验的读数分成四间房 $S_j = E_jV$（$E \in \{I, X_1, X_2, X_3\}$）。中间的比特翻了，两盏灯都亮；$\alpha\lvert 000\rangle + \beta\lvert 111\rangle$ 的两根青色柱子原样搬进 $(-1,-1)$ 那间房，落在 $\lvert 010\rangle$、$\lvert 101\rangle$ 上，另外三间房空着。
:::

在此几何舞台上，任意携带综合征系数矩阵 $\sigma \in M_s(\mathbb{C})$（允许包含不同错误分支之间的非对角相干项 $\sigma_{jk}$）的受损物理态由**综合征编码映射**给出：

$$
\mathrm{syndromeEncoding}(S, \sigma, \rho) = \sum_{j \in s} \sum_{k \in s} \sigma_{jk}\, S_j \rho S_k^* \in M_n(\mathbb{C}),
$$

而将各综合征房间里的状态重新拉回逻辑空间叠加的**综合征解码映射**定义为：

$$
\mathrm{syndromeDecoding}(S, \mathrm{state}) = \sum_{i \in s} S_i^* \,\mathrm{state}\, S_i \in M_d(\mathbb{C}).
$$

下面的命题证明：无论噪声矩阵 $\sigma$ 与逻辑矩阵 $\rho$ 长什么模样，只要房间之间两两正交，解码映射就能一举抹平全部跨房间的非对角干扰，把输出精确归约为 $\Tr(\sigma) \cdot \rho$！

::: {.proposition #prop-orthogonal-syndrome-recovery title="正交综合征子空间上的精确逻辑恢复恒等式" lean="D5/S3/Quantum/Recovery/OrthogonalSyndromeDecoding.orthogonal_syndrome_recovery"}
设 $s, n, d$ 为有限指标集，族 $S_i \in M_{n \times d}(\mathbb{C})$（$i \in s$）满足正交综合征条件 $S_i^* S_j = \delta_{ij} I_d$。则对任意复矩阵 $\sigma \in M_s(\mathbb{C})$ 与任意复矩阵 $\rho \in M_d(\mathbb{C})$，恒有

$$
\mathrm{syndromeDecoding}\bigl(S,\, \mathrm{syndromeEncoding}(S, \sigma, \rho)\bigr) = \Tr(\sigma)\,\rho.
$$
:::

::: proof
代入定义展开为 $\sum_{i,j,k} \sigma_{jk}(S_i^* S_j)\rho(S_k^* S_i)$；由 $S_i^* S_j = \delta_{ij} I_d$ 与 $S_k^* S_i = \delta_{ik} I_d$，仅 $j = k = i$ 的对角项幸存，求和得 $\bigl(\sum_i \sigma_{ii}\bigr)\rho = \Tr(\sigma)\rho$。完整证明由 Lean 内核检查。
:::

::: {.figure src="ch14-trace-survives"}
**解码之后，$\sigma$ 只剩对角线。** 上面是 $4\times 4$ 的噪声矩阵 $\sigma$：对角线上青色的四格取例 [@ex-repetition-code-syndrome] 第四步的 $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}$，其余十二格是品红的跨房间相干项，全部划掉。四个对角数相加得 $\Tr\sigma = 1$，解码输出 $1 \cdot \rho = \rho$（[@prop-orthogonal-syndrome-recovery]）。相干项取非零值时，在三比特码上的数值核对给出同一个 $\rho$。
:::

[@prop-orthogonal-syndrome-recovery] 的代数结构干净得令人赞叹，在应用时需把握两条精确边界：

1. **无需假设 $\sigma$ 对角、半正定或迹一**：定理对**任意**复矩阵 $\sigma \in M_s(\mathbb{C})$ 和 $\rho \in M_d(\mathbb{C})$ 均成立。哪怕物理噪声是多个错误算子的相干叠加（使得 $\sigma$ 具有非零的非对角元 $\sigma_{jk}$，$j \neq k$），正交投影夹逼 $S_i^* S_j \rho S_k^* S_i$ 也会自动切掉所有 $j \neq k$ 的跨综合征相干项，只留下对角迹和 $\sum_i \sigma_{ii} = \Tr(\sigma)$；特别地，当噪声权重归一化满足 $\Tr(\sigma) = 1$ 时，立刻作为特例给出无缩放的精确恢复 $\mathrm{syndromeDecoding}(S, \mathrm{syndromeEncoding}(S, \sigma, \rho)) = \rho$。

::: {.viz src="syndrome-decoding" preset="mix" height="500"}
**四个分支各回各的，拼回原态。** 取 $\sigma = \operatorname{diag}\bigl(\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}\bigr)$（例 [@ex-repetition-code-syndrome] 第四步）与 $\rho = \lvert +\rangle\langle +\rvert$：不出错、翻第一个、翻第二个、翻第三个四个分支，青色柱子的宽窄就是权重，各进各的房。解码时各自拉回码空间，并排拼成一整根，正好填满虚线：$\Tr(\sigma)\,\rho = \rho$，即 [@prop-orthogonal-syndrome-recovery]。
:::

2. **支持子空间上的代数解码与全空间迹保持信道的区分**：$\mathrm{syndromeDecoding}(S, \cdot) = \sum_{i \in s} S_i^* (\cdot) S_i$ 是在可纠综合征支持集 $\mathcal{W} = \bigoplus_{i \in s} \operatorname{range}(S_i)$ 上定义的解码代数式。由于 $s$ 个 $d$ 维正交房间占用的总维数为 $|s|d \le n$，当 $|s|d < n$（即 $\sum_{i \in s} S_i S_i^* \neq I_n$）时，不能无条件声称仅由 $\{S_i^*\}_{i \in s}$ 构成的映射已在整个 $n$ 维物理空间 $M_n(\mathbb{C})$ 上定义了一个迹保持（CPTP）量子信道；若要延拓为全空间上的迹保持信道，还必须把支持子空间正交补 $I_n - \sum_{i \in s} S_i S_i^*$ 上的附加 Kraus 算子补齐。

### 与综合征分布相容的逻辑相干项 {#sec-repetition-syndrome-inverse}

在三比特重复码中，一个单比特翻转与它的互补双比特翻转有同一个综合征。若三个物理比特分别经历 $X$ 旋转，这两个翻转模式的振幅就进入同一个解码分支。综合征概率给出各分支的范数平方。我们可以求出与这四个概率相容的全部解码信道，从而读出综合征数据对逻辑相干项的约束。

::: {.theorem #thm-repetition-syndrome-inverse title="与三比特重复码综合征相容的逻辑信道" lean="D5/S3/Quantum/Recovery/Repetition/InverseCompatibility.decoded_round_iff_inverseCases"}
将 $\lvert 0\rangle,\lvert 1\rangle$ 编码为 $\lvert 000\rangle,\lvert 111\rangle$。在三个物理比特上分别作用 $e^{-i\theta_j X/2}$，其中 $\theta_j\in[-\pi/2,\pi/2]$，并按每个综合征的最低重量代表纠错。记两个奇偶校验的结果为 $s_{12},s_{23}\in\{1,-1\}$，并写 $m_{12}=\mathbb E s_{12}$、$m_{23}=\mathbb E s_{23}$、$m_{13}=\mathbb E(s_{12}s_{23})$。综合征概率与逻辑输入无关。

如果同一组三个旋转角给出这三个矩，而且把各解码分支相加得到逻辑信道
$$
\rho\longmapsto \frac{1+\tau}{2}\rho+\frac{1-\tau}{2}X\rho X+i\kappa[X,\rho],
\qquad [X,\rho]=X\rho-\rho X,
$$
就称 $(\tau,\kappa)$ 与这三个矩相容。相容的充要条件如下。

- 三个矩都为正时，对 $\{i,j,k\}=\{1,2,3\}$ 令 $x_i=\sqrt{m_{ij}m_{ik}/m_{jk}}$。相容当且仅当每个 $x_i\le1$、$\tau=(x_1+x_2+x_3-x_1x_2x_3)/2$，且 $16\kappa^2=\prod_i(1-x_i^2)$。
- 恰有一个矩为 $a>0$ 且另外两个为零时，或三个矩都为零并取 $a=0$ 时，充要条件为
  $$
  0\le a\le1,\qquad \sqrt a\le\tau\le(1+a)/2,\qquad
  16\kappa^2+4\tau^2=(1+a)^2.
  $$
- 其余三元组均无法出现，包括恰好有两个正分量的情形。

每组相容的 $(\tau,\kappa)$ 都由某组三个旋转角实现。
:::

::: proof
四个分支各自配对了一个最低重量翻转模式及其互补模式。两种振幅均非零时，相对相位为 $\pm i$。交叉项在求分支概率时抵消，在解码信道中则贡献对易子项。令 $x_j=\cos\theta_j$，就得到 $m_{ij}=x_ix_j$ 和 $\kappa=-\prod_j\sin\theta_j/4$。三个矩都为正时，三个两两乘积确定了所有 $x_j$。否则有一个 $x_j$ 为零，另外两个的积为 $a$，和为 $2\tau$，因而是方程的两根 $\tau\pm\sqrt{\tau^2-a}$。定理给出的 $\tau$ 区间保证两根都在 $[0,1]$ 内。将任一旋转角反号会保持全部综合征概率，并使 $\kappa$ 反号。完整证明由 Lean 内核检查。
:::

例如，$(\pi/2,\pi/2,\pi/2)$、$(\pi/2,\pi/2,-\pi/2)$ 与 $(0,\pi/2,\pi/2)$ 都给出均匀的综合征分布。对应的 $(\tau,\kappa)$ 依次为 $(0,-1/4)$、$(0,1/4)$ 与 $(1/2,0)$。

Huang、Doherty 和 Flammia 在相干噪声下量子纠错的研究第 III C 节中给出了非均匀相干旋转到逻辑信道的正向计算。 [Huang–Doherty–Flammia](https://arxiv.org/abs/1805.08227)

**奇数长度时，完整综合征分布能确定什么**

取 $n=2r+1\ge3$ 个物理量子比特，将 $|b\rangle$ 编为 $|b^n\rangle$，各自施加 $e^{-i\theta_i X/2}$，其中 $|\theta_i|\le\pi/2$，然后采用最小重量纠正。以 $s_j\in\{1,-1\}$ 表示第 $j$ 与第 $j+1$ 个位点的奇偶测量结果。记
$$
x_i=\cos\theta_i,\qquad
m_{ij}=\mathbb E\left[\prod_{h=i}^{j-1}s_h\right],\qquad
b_n=\frac{\binom{2r}{r}}{2^{2r}}.
$$
沿用三比特定理中的信道坐标 $(\tau,\kappa)$。设 $Z_i$ 是均值为 $x_i$ 的独立符号变量，记 $T_n(x)$ 为 $\sum_i Z_i$ 的符号期望。

::: {.theorem #thm-odd-repetition-pair-inverse title="奇数长度重复码的相容逻辑信道" lean="D5/S3/Quantum/Recovery/Repetition/OddInverse.positive_triangle_channel_iff D5/S3/Quantum/Recovery/Repetition/OddInverse.sparse_channel_iff D5/S3/Quantum/Recovery/Repetition/OddSyndromeLaw.pair_moment_path D5/S3/Quantum/Recovery/Repetition/OddRound.decoded_round_normal"}
成对矩满足 $m_{ij}=x_ix_j$。若有三个不同位点的三条成对矩均为正，可由 $x_i=\sqrt{m_{ij}m_{ik}/m_{jk}}$ 确定其中一个余弦，然后求其余各项。检验所得余弦都在 $[0,1]$ 内，且所有乘积都符合观测。通过后，相容取值恰为
$$
\tau=T_n(x),\qquad \kappa=\pm\frac{b_n}{2}\prod_i\sqrt{1-x_i^2}.
$$
如果某个余弦等于一，两个符号给出同一个值。若恰有一条正成对矩，记其值为 $a$。若所有成对矩为零，令 $a=0$。在这两种情形下，当 $0\le a\le1$ 时，相容信道恰好满足
$$
2b_n\sqrt a\le\tau\le b_n(1+a),\qquad
\tau^2+4\kappa^2=b_n^2(1+a)^2.
$$
弧上的每一点都可实现。其余成对数据不相容。
:::

物理奇偶结果将翻转子集 $E$ 与其补集归入同一综合征。较轻的代表对应逻辑 Kraus 算子 $a_EI+a_{E^c}X$，其中 $a_E$ 为各位点翻转或不翻转的振幅之积。交叉系数为纯虚数，所以算子的平方范数矩阵为 $(|a_E|^2+|a_{E^c}|^2)I$。对所有较轻代表求和，交错二项式和给出信道的对易项系数 $-(b_n/2)\prod_i\sin\theta_i$。稀疏情形下至多两个余弦 $u,v$ 非零。奇长度多数表决的均值多项式只含奇数次项，一次项系数就是其余 $2r$ 个公平符号打平的概率 $b_n$。于是 $\tau=b_n(u+v)$ 且 $a=uv$。由和与积组成的二次方程在弧上始终给出 $[0,1]$ 中的两个根。

::: {.theorem #thm-odd-repetition-full-law title="完整概率律一致性和五比特均匀律" lean="D5/S3/Quantum/Recovery/Repetition/OddInverse.syndrome_channel_iff D5/S3/Quantum/Recovery/Repetition/OddInverse.uniform_channel_iff D5/S3/Quantum/Recovery/Repetition/OddSyndromeLaw.perturbed_law_counterexample"}
每个偶数大小的位点集合 $i_1<\cdots<i_{2k}$ 定义一个综合征特征，取从 $i_{2j-1}$ 到 $i_{2j}$ 的不相交路径并乘起沿路的奇偶结果。在模型内，特征的期望等于 $\prod_j m_{i_{2j-1},i_{2j}}$。全部这些等式加上成对数据可实现，恰好刻画模型内的分布。

在 $n=5$ 时，均匀综合征律允许 $(0,3/16)$、$(0,-3/16)$ 和 $(3/8,0)$。前两种情况在五个位置都使用边界角，正弦乘积的符号相反。第三种将一处旋转角置零。正且归一化的概率律 $2^{-4}(1+s_1s_3/2)$ 也有同样的全零成对矩，但其 $s_1s_3$ 期望为 $1/2$，模型要求的 $m_{12}m_{34}$ 却为零。
:::

因为测得的奇偶变量服从 $Z_iZ_{i+1}$ 的联合律，路径只留下端点符号。所有特征构成综合征位元概率律的完整 Walsh 基。

Huang、Doherty 与 Flammia 推导了不等相干旋转的正向逻辑信道。Wagner 等人利用综合征关联和 Fourier 矩识别二元或泡利错误参数。这里刻画闭参数区间上带符号相干项和逻辑翻转概率的联合可达集合。[正向信道](https://arxiv.org/pdf/1805.08227) · [二元错误率反演](https://arxiv.org/pdf/2010.02243#page=6) · [泡利矩的可识别性](https://arxiv.org/pdf/2107.14252#page=12)

**测得的综合征能区分哪些逻辑态**

仍用重复编码与独立旋转，现取 $n\ge2$，各旋转角可为任意实数。对逻辑密度矩阵 $\rho$，记 $P_\rho(s)$ 为校正前相邻 $ZZ$ 校验结果 $s=(s_1,\ldots,s_{n-1})$ 的概率。令独立符号 $Z_i$ 的均值为 $\cos\theta_i$，记 $q_\theta(s)$ 为 $(Z_iZ_{i+1})_{i=1}^{n-1}$ 的分布。若 $n$ 为偶数，令 $\chi(s)=\prod_{j=1}^{n/2}s_{2j-1}$，即互不相交的相邻配对上测得的校验符号之积。

::: {.theorem #thm-repetition-syndrome-born-law title="奇数和偶数长度的综合征测量分布" lean="D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_odd D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_even"}
$n$ 为奇数时，每个逻辑输入都满足 $P_\rho(s)=q_\theta(s)$。$n$ 为偶数时，
$$
P_\rho(s)=q_\theta(s)+\frac{(-1)^{n/2}}{2^{n-1}}\,\chi(s)
\left(\prod_{i=1}^n\sin\theta_i\right)\operatorname{Tr}(\rho X).
$$
:::

::: {.proof #pf-repetition-syndrome-born-law}
取属于该综合征的一个计算基位串，令 $E$ 为取值为一的位点集合。第一位与全部相邻校验决定整个位串，故同一结果恰含 $E$ 和 $E^c$ 两个基向量。令 $a_E$ 为各位点振幅之积，在 $E$ 上取 $-i\sin(\theta_i/2)$，其余取 $\cos(\theta_i/2)$。将旋转后的编码限制到这两个基向量对应的行，得到矩阵 $a_E I+a_{E^c}X$。对输入 $\rho$ 应用玻恩规则，得到两个模平方与干涉项 $2\operatorname{Re}(\overline{a_E}a_{E^c})\operatorname{Tr}(\rho X)$。两个模平方相加即 $q_\theta(s)$。

逐位相乘得到 $\overline{a_E}a_{E^c}=(-i)^n(-1)^{|E|}2^{-n}\prod_i\sin\theta_i$。长度为奇数时其实部为零。长度为偶数时，每个位点在互不相交的相邻配对中恰出现一次，故 $(-1)^{|E|}=\chi(s)$，相位为实数。这就给出带符号的干涉修正。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-repetition-syndrome-total-variation title="保留一个奇偶位即可保留综合征的总变差距离" lean="D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_odd D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.born_law_even_tv D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.chi_preserves_tv D5/S3/Quantum/Recovery/Repetition/SyndromeContrast.x_eigenstates_even_tv"}
在同一组角度下比较两个逻辑输入。长度为奇数时，两个分布的总变差距离 $d_{\mathrm{TV}}(P_\rho,P_\sigma)=\tfrac12\sum_s|P_\rho(s)-P_\sigma(s)|$ 为零。长度为偶数时，
$$
d_{\mathrm{TV}}(P_\rho,P_\sigma)
=\tfrac12\left|\prod_i\sin\theta_i\right|
\left|\operatorname{Tr}(\rho X)-\operatorname{Tr}(\sigma X)\right|.
$$
只记录一位 $\chi(s)$ 所得的两个分布具有相同的距离。长度为偶数时，逻辑 $X$ 的两个本征态对应的距离为 $\left|\prod_i\sin\theta_i\right|$。
:::

::: {.proof #pf-repetition-syndrome-total-variation}
两条分布相减时，$q_\theta$ 抵消。偶数长度下，剩余的概率差是一个常数乘以 $\chi(s)$。共 $2^{n-1}$ 个结果，各自的绝对差相同，求和恰好约去相应的分母。在同一符号组内，各差值同号或为零，所以先求和再取绝对值仍得到同一结果。逻辑 $X$ 两个本征态的期望值分别为 $+1$ 和 $-1$。 完整证明由 Lean 内核检查。
:::

两个位点时，结果 $s_1$ 对应的干涉系数为 $-s_1\sin\theta_1\sin\theta_2/2$。偶数长度下，若所有角度都是 $\pi/2$，两个 $X$ 本征态各自确定地产生相反的 $\chi$。只要有一个 $\sin\theta_i$ 为零，所有逻辑输入的综合征分布就相同。Huang、Doherty 与 Flammia 的前向推导给出了统一角和非统一角下的互补分支振幅。这里进一步求出两个测量分布的距离，并证明互不相交配对的校验符号之积精确保留该距离。 [Huang–Doherty–Flammia，式 (34)–(37)](https://arxiv.org/pdf/1805.08227#page=10)

总变差距离比较的是同一次测量下的两种制备。如果之后还要使用完整记录，便有另一个问题。只读出一个奇偶位，能否用同一条随机规则，对每个逻辑态都抽样出分布完全相同的完整记录？

::: {.theorem #thm-repetition-syndrome-parity-reconstruction title="单个测量奇偶位何时能重构完整综合征分布" lean="D5/S3/Quantum/Recovery/Repetition/SyndromeParityReconstruction.reconstruct_iff D5/S3/Quantum/Recovery/Repetition/SyndromeParityReconstruction.reconstruct_length_two"}
固定上述旋转角度及重复码测量。随机重构为 $\chi$ 的每个测量符号指定一个完整综合征概率分布，并且必须对每个逻辑密度矩阵重现完整的测量分布。对于偶数 $n\ge4$，这种重构存在，当且仅当至少一个 $\sin\theta_i$ 为零，或至多一个 $\cos\theta_i$ 非零。$n=2$ 时，任意一对角度都允许重构。
:::

::: {.proof #pf-repetition-syndrome-parity-reconstruction}
干涉非零时，将逻辑 $X$ 两个本征态的重构方程相减。设每个奇偶组有 $M$ 个结果，则两条随机输出分布在 $s$ 处的差是 $\chi(s)/M$。在正号组求和得到一。两条分布均非负且各自归一，所以每条分布都集中于自身对应的奇偶组，并在该组内均匀。这个重构恰好在基准分布于每组内恒定时成立。

任意两个位点的符号乘积由综合征确定。翻转其中一个位点和第三个位点，会保留 $\chi$，同时反转所选两位点的乘积。若基准分布在每组内恒定，该乘积的期望必为零。在独立位点分布下，同一个期望等于 $\cos\theta_i\cos\theta_j$。因此至多一个余弦非零。反过来，若至多一个余弦非零，字串与互补字串的权重相加时，唯一可能出现的一次项抵消，基准分布均匀。干涉为零时，两条随机输出都可采用共同的综合征分布。只有两个位点时，测得的奇偶位确定唯一的相邻校验。完整证明由 Lean 内核检查。
:::

取四个位点的余弦为 $(3/5,3/5,0,0)$、正弦为 $(4/5,4/5,1,1)$。每个奇偶组有四个结果，基准总概率为 $1/2$。前两个符号不同的字串对应一个基准概率为 $2/25$ 的综合征。在该综合征处，同组的解码器条目必须比另一组大 $1/4$，而两者平均必须为 $2/25$。联立可得另一组的条目为 $2/25-1/8=-9/200$，违反非负性。在这个例子中，奇偶位精确保留完整的总变差距离，重构却无法成立。

正交综合征只是最透明的坐标形状：它把系数矩阵先验地写成对角形式。冻结源码还给出了不要求对角化的有限矩形版本。其输入 $E_a$ 是 $n\times d$ 矩阵，输出恢复算子是 $d\times n$ 矩阵；因此它真正跨越了物理空间与逻辑空间的维数边界。

::: {.theorem #thm-finite-kraus-recovery-sufficiency title="有限矩形 Kraus 标量条件给出充分的实际恢复" lean="D5/S3/Quantum/Recovery/FiniteKrausReversibility.scalar_products_construct_left_inverse"}
设 $s, n, d$ 为有限指标集且逻辑空间非空（存在 $v \in d$），有限误差族 $E_a \in M_{n \times d}(\mathbb{C})$（$a \in s$）与系数矩阵 $c \in M_s(\mathbb{C})$ 满足

$$
\sum_{a \in s} E_a^* E_a = I_d, \qquad E_a^* E_b = c_{ab} I_d \quad (a, b \in s).
$$

则存在有限 $r \in \mathbb{N}$ 与恢复 Kraus 族 $A_b \in M_{d \times n}(\mathbb{C})$（$b = 0, \dots, r-1$），满足全物理空间归一 $\sum_b A_b^* A_b = I_n$，且对任意复逻辑矩阵 $X \in M_d(\mathbb{C})$ 精确恢复：

$$
\sum_{b=0}^{r-1} A_b \left(\sum_{a \in s} E_a X E_a^*\right) A_b^* = X.
$$
:::

::: proof
用选定的 $v \in d$ 将 $c$ 写成 Gram 矩阵以证其正半定性，再经厄米谱分解把误差族酉旋为正交分支；丢弃零特征值分支并用 $\sqrt{\lambda}$ 归一化正谱支后，在支撑空间的正交补上补入互补重置行即可得到覆盖全物理空间 $M_n(\mathbb{C})$ 的归一恢复族。完整证明由 Lean 内核检查。
:::

这条充分性结果比 [@prop-orthogonal-syndrome-recovery] 更进一步：系数矩阵 $c$ 允许先含非对角相干再由谱旋转对角化，零谱支被显式移除，且恢复族在物理正交补上补齐而成为全空间保迹恢复（仍限于有限 Kraus 族，不涉及恢复耗时或噪声鲁棒界）。反过来，这一标量条件的**必要性**源于恒等信道的 Kraus 刚性（[`identity_kraus_scalar`](lean:D5/S3/Quantum/Recovery/KrausLeftInverseNecessity.identity_kraus_scalar)）：若恢复族 $A_b$ 与误差族 $E_a$ 复合后恒等还原每个逻辑矩阵 $X$，则所有合成 Kraus 算子 $A_b E_a$ 必为逻辑单位阵的标量倍，由此立刻迫出 $E_a^* E_b = c_{ab} I_d$。

**普通编码记号下的纸面代入（应用推导，不是新增的 Lean 专门检查）。** 设物理维数 $n$ 与逻辑维数 $d$ 都是有限正整数，误差指标集 $s$ 有限。令 $V\in M_{n\times d}(\mathbb{C})$ 满足 $V^*V=I_d$，令物理误差族 $(E_i)_{i\in s}$ 中的 $E_i\in M_n(\mathbb{C})$ 满足 $\sum_iE_i^*E_i=I_n$，并设 $F_i=E_iV\in M_{n\times d}(\mathbb{C})$。若逻辑 Knill–Laflamme 条件为

$$
V^*E_i^*E_jV=\alpha_{ij}I_d,
$$

则两条前提恰好传到上面的矩形定理：

$$
F_i^*F_j=V^*E_i^*E_jV=\alpha_{ij}I_d,
\qquad
\sum_iF_i^*F_i=V^*\left(\sum_iE_i^*E_i\right)V=V^*V=I_d.
$$

取任意逻辑指标 $v\in\{1,\ldots,d\}$ 作为非空见证，于是得到某个有限 $r$ 与恢复族 $(A_t)_{t\in\mathrm{Fin}\,r}$，其中 $A_t\in M_{d\times n}(\mathbb{C})$ 且 $\sum_t A_t^*A_t=I_n$；并对每一个复矩阵 $X\in M_d(\mathbb{C})$ 有

$$
\sum_tA_t\left(\sum_iE_iVXV^*E_i^*\right)A_t^*=X.
$$

括号内是物理 $n\times n$ 输出，左乘右乘 $A_t$ 后的 $X$ 是逻辑 $d\times d$ 输出；两者的边界不能混写成物理空间上的恒等式。
