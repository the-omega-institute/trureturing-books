# J.6 独立退极化下的立方体翻面 {#sec-depolarized-cube-antipode}

沿立方体的一个未知顶点 $v$ 制备五个量子比特。每个比特独立地以概率 $q$ 落在对跖态。实验要输出原定方向的对跖态，最后沿 $v$ 测量就能计数翻面错误。[第 39.11 节](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cube-antipode) 给出了纯输入时的装置。混合输入还能占据总自旋较低的空间，装置如何处理这部分输入会改变错误率。

::: {.theorem #thm-klein64-depolarized-cube title="独立退极化顶点的最优翻面误差" status="written-proof" proof="pf-klein64-depolarized-cube" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.6, Reversing independently depolarized cube vertices" request="https://github.com/the-omega-institute/trureturing-requests/issues/1527"}
记 $P_v=(I+v\cdot\sigma)/2$、$\rho_{r,v}=(I+r v\cdot\sigma)/2$，其中 $0\le r\le1$。考虑在八个纯顶点上均准确输出 $P_{-v}$ 的保迹量子信道 $\Phi$。以五个独立副本为输入，八个顶点中最大的错误概率 $\operatorname{tr}(P_v\Phi(\rho_{r,v}^{\otimes5}))$ 的最小值为
$$
E(r)=\frac12-\frac{85r}{192}-\frac{25r^3}{288}+\frac{17r^5}{576}.
$$
同一信道在全部半径上同时达到此值。单份制备误差 $q=(1-r)/2$ 趋于零时，翻面误差为 $(10/9)q+O(q^2)$。
:::

::: {.proof #pf-klein64-depolarized-cube}
令 $p=1-q$。按总自旋测量，将五比特的张量积拆成 $s=5,3,1$ 个比特的对称幂，其重数分别为 $1,4,5$，即相邻二项式系数之差。每个副块上的输入为 $(pq)^{(5-s)/2}\operatorname{Sym}^s(\rho_{r,v})$，这里的对称幂是张量积在对称空间上的未归一化限制。这可在 $v$ 的本征基内逐个权重核对。各块可以独立选用保迹信道。把装置在立方体旋转群上取平均，会使八个方向的误差相等并保留纯态校准。因此可逐块求平均误差的下界，再合成达到最坏误差下界的装置。[量子 Schur 分解](https://arxiv.org/abs/quant-ph/0407082)

在 $s=5$ 块，八个纯态的校准已唯一确定信道。在以 $v$ 为极轴的 Dicke 基中，测得错误方向的效应算子有六个对角元
$$
(d_0,\ldots,d_5)=(0,2/3,1/4,3/4,1/3,1).
$$
可由纯态构造直接求出这些数。取实顶点坐标 $z>0$、$z^2=2-\sqrt3$，令 $x=(z+t)/(1-zt)$。用构造中的多项式对 $(P_a,Q_a)$ 与系数矩阵 $C$，取 $(1-zt)^5(P_a(x)+zQ_a(x))$ 的 $t^j$ 系数组成列 $h_j$。这是将 $((1,z)+t(-z,1))^{\otimes5}$ 送入信道的各多项式算子，再与 $(1,z)$ 取内积的系数。故 $d_j=h_j^T C h_j/(\binom5j(1+z^2)^6)$。用 $z^4=4z^2-1$ 化简即得上表。该块的误差贡献为 $c_5=\sum_j d_jp^{5-j}q^j$。[纯态校准的唯一性](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428705188)

在 $s=3$ 块，信道的 Choi 矩阵为正，迹为四，其与输入输出系综矩阵 $H$ 的配对给出平均误差。在输入端对转置矩阵作自旋反演的酉共轭，$r$ 变为 $-r$，故 $H$ 是 $\rho_{-r,v}^{\otimes3}\otimes P_v$ 在前三个自旋的对称空间上对八个方向的平均。令 $B=\sum_{i=1}^3\sigma_i\cdot\sigma_4$、$T=\mathbb E[(v\cdot\sigma)^{\otimes4}]$。奇数阶矩消失，二阶矩为 $I_3/3$，展开得
$$
16H=(1+r^2)I-(r/3)B-r^3T .
$$
三个输入自旋与输出耦合成总自旋二或一，$B$ 的特征值分别为 $3,-5$。四个因子的乘积 $(v\cdot\sigma)^{\otimes4}$ 表示绕 $v$ 转半圈。在自旋一上，三维旋转矩阵 $R_v=2vv^T-I$ 的均值是 $-I/3$。将自旋二写成对称无迹张量 $A$，旋转后的平均是 $-A/3+4\mathbb E[vv^T(v^TAv)]$。顶点的三坐标平方恒为 $1/3$，符号独立。因此 $T$ 在无迹对角部分的特征值为 $-1/3$，在非对角部分为 $5/9$。比较三个特征值，$H$ 在非对角部分达到最小值 $(1+r^2-r-5r^3/9)/16$。

该三维最小子空间的投影与立方体旋转可交换，其输出偏迹为标量。事实上，输入自旋 $3/2$ 绕 $z$ 轴转直角有四个不同特征值，在此基中绕 $y$ 轴转直角的矩阵首行四项非零，因此与二者都可交换的矩阵必为标量。投影乘以 $4/3$ 即得输出偏迹为 $I_4$ 的 Choi 矩阵，达到块误差 $c_3=(1+r^2-r-5r^3/9)/4$。

最后，在 $s=1$ 块，系综矩阵为 $(I-(r/3)\sigma_1\cdot\sigma_2)/4$。三重态投影乘以 $2/3$ 后偏迹为 $I_2$，达到该块的误差下界 $c_1=(1-r/3)/2$。带入重数，总误差为 $c_5+4pq\,c_3+5(pq)^2c_1$，展开即得 $E(r)$。所选投影均与 $r$ 无关。[完整计算及各块界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428853247)
:::

在 $r=0$ 时，八种制备给出同一输入，最优最坏误差为 $1/2$。在 $r=1$ 时，只有总自旋 $5/2$ 的块有权重，误差为零。两端之间的公式依赖五份独立制备这一假设。

取沿 $v$ 恰有一个激发的对称 Dicke 态。它的每个单比特边缘态正是 $\rho_{3/5,v}$，但整个输入落在 $j=1$ 的对称态上，故错误概率固定为 $2/3$。同样边缘态的五份独立制备给出的最优值为 $E(3/5)=681/3125$。

同一个单比特制备误差，究竟能隐藏多大的五体误差？若实验只校准了各个边缘态，最坏情形可直接算出。

::: {.theorem #thm-klein64-correlated-cube title="仅固定边缘态时的最优最坏误差" status="written-proof" proof="pf-klein64-correlated-cube" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.6, Reversing cube inputs with fixed marginals" request="https://github.com/the-omega-institute/trureturing-requests/issues/1529"}
保留八个纯顶点上的精确校准，允许五比特联合输入为任意密度矩阵，只要求每个边缘态都是 $(1-q)P_v+qP_{-v}$，其中 $0\le q\le1/2$，$v$ 为未知顶点。记 $t=5q$。在所有这样的输入与顶点上取最坏值，再对保迹信道取最小值，得到错误概率
$$
G(t)=\begin{cases}
3t/4 & 0\le t\le12/11,\\
(\sqrt{2(4-t)}+\sqrt{t-1})^2/9 & 12/11\le t\le2,\\
1 & 2\le t\le5/2 .
\end{cases}
$$
同一信道在所有 $q$ 上达到此界。特别地，单份制备错误率达到 $2/5$ 时，联合制备就能令翻面必然出错。
:::

::: {.proof #pf-klein64-correlated-cube}
令 $J$ 为沿 $-v$ 的激发个数算子，边缘态给出 $\mathbb E J=t$。上一证明的系数列给出对称空间的错误效应 $F_{ij}=h_i^T C h_j/(\sqrt{\binom5i\binom5j}(1+z^2)^6)$。同样用 $z^4=4z^2-1$ 化简，唯一非零的非对角元为共轭对 $F_{14},F_{41}$，其模平方为 $2/9$。选取相位，在 $j=1,4$ 上这就是向量 $u=(\sqrt{2/3},\sqrt{1/3})$ 的秩一投影。若 $j=4$ 的权重为 $s$，则 $t=1+3s$，正性给出的最大误差为 $(\sqrt{2(1-s)/3}+\sqrt{s/3})^2$，由两项同相的纯态达到。

此凹弧在 $s=1/3$ 达到一。以 $D=\operatorname{diag}(1,4)$ 表示该块上的 $J$，$D^{-1/2}uu^*D^{-1/2}$ 的最大特征值是 $2/3+1/12=3/4$，故从原点引出的切线斜率为 $3/4$。取向量正比于 $D^{-1}u$ 即达等号，这时 $s=1/33$、$t=12/11$。将切线、其后直至峰值的凹弧和高度一的水平线接起来，并将水平线延至 $t=5$，得到凹函数。它同时覆盖剩余激发数 $j=0,2,3,5$ 的对角点。跨块的相干项对 $J$ 和 $F$ 的期望都没有贡献，故此函数给出全部对称输入的上界。

弧上纯态的两个激发数相差三，取任一单比特边缘态后交叉项消失，所需边缘态逐个成立。切点态与 $j=0$ 混合得到第一段；峰值态与 $j=5$ 混合得到最后一段。这些输入对一切满足校准的信道都达到所述误差。为在全空间实现相同保证，先测量输入是否在对称空间内，在其中使用已确定的信道，在正交补上输出 $I/2$。该测量与 $J$ 可交换。正交补中 $J$ 的谱落在 $[1,4]$，此区间上 $G\ge1/2$。对两个测量结果的条件激发均值应用凹性，即得任意联合输入的上界 $G(t)$。[完整边界及达到等号的输入](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428957211)

还可让独立制备的最优装置同时达到这个最坏界。在 $s=3$ 块中，完整的激发数写为 $J'=I+\operatorname{diag}(0,1,2,3)$。沿顶点轴转 $120$ 度保留错误效应 $F$，因此只有 $j=0,3$ 可以耦合。由 $F_{00}=c_3(1)=1/9$ 及 $0\le F\le I$，得 $|F_{03}|^2\le1/9$。在这对指标上，$(J'+2I)/4-F$ 的对角元至少为 $23/36,1/2$，其积大于 $1/9$；另外两项上 $(J'+2I)/4\ge I$。故激发数均值为 $x$ 时，块误差至多 $\min(1,(x+2)/4)\le G(x)$，最后一步用 $G(1)=3/4$、$G(2)=1$ 和凹性。在 $s=1$ 块，激发数落在 $[2,3]$，其上 $G=1$。再按总自旋各块取平均，就得到同一台装置对两类制备各自的最优保证。[共同最优信道](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429032505)
:::

## 用两份输入读出三个量子比特的奇字质量 {#sec-klein64-word-parity-readout}

对一个量子比特，自旋翻转把三个非恒等厄米 Pauli 矩阵都变号。对三个量子比特，记 $P_x$ 为 $I,X,Y,Z$ 的三重张量积。每个八分片的三级细分给出 $64$ 个三字母词，把中心记为 $I$，三个角分别记为 $X,Y,Z$。其中 $36$ 个词有奇数个非恒等字母。正交 Pauli 展开给出一种选胞规则：将每个展开系数的平方除以全部系数的平方和。它所需的基和[正交矩阵槽读出](appendix-j.md#sec-klein64-finite-structure)各有明确定义。[字乘法与符号](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437167785)

::: {.theorem #thm-klein64-word-parity-readout title="奇字质量、纯度与两副本测量" status="written-proof" proof="pf-klein64-word-parity-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437211032" request="https://github.com/the-omega-institute/trureturing-requests/issues/1613"}
对三个量子比特的密度矩阵 $\rho$，令 $P=\operatorname{tr}(\rho^2)$，$w=\sum_{x\text{ 奇}}|\operatorname{tr}(P_x\rho)|^2/(8P)$。二者的全部可达值恰为
$$
0\le w\le\tfrac12,\qquad \frac{1}{8(1-w)}\le P\le\frac{1}{2(1-w)} .
$$
在独立制备的 $\rho\otimes\rho$ 上，一种固定的三结果投影测量即可从结果概率同时恢复 $P,w$。特别地，每个纯态都把一半质量放在奇字上。若每次重复使用同一个固定测量并读取其完整结果分布，同时确定 $P,w$ 所需的最小结果数为：单副本 $64$ 个，任意有限 $n\ge2$ 份独立同态副本均为 $3$ 个。
:::

::: {.proof #pf-klein64-word-parity-readout}
取 $J=(i\sigma_y)^{\otimes3}$，令 $\Theta=JK$，其中 $K$ 为计算基下的复共轭。由 $\Theta^2=-I$，与 $\Theta$ 对易的密度矩阵 $B=(\rho+\Theta\rho\Theta^{-1})/2$ 的特征值成对出现，每一对都有正交的特征向量。Pauli 正交性及自旋翻转的符号给出 $\operatorname{tr}(B^2)=P(1-w)$ 和 $\operatorname{tr}(\rho\Theta\rho\Theta^{-1})=P(1-2w)\ge0$。成对的谱给出 $1/8\le\operatorname{tr}(B^2)\le1/2$。反过来，在四对这样的基向量上取对角布居 $\lambda_i(1+t)/2,\lambda_i(1-t)/2$，其中 $\lambda_i\ge0,\sum_i\lambda_i=1$。令 $t^2=w/(1-w)$，再选布居使 $\sum_i\lambda_i^2/2=P(1-w)$。后者连续覆盖 $[1/8,1/2]$，所以区域内每个点都能达到。

写 $\Phi_8=\sum_a|a,a\rangle/\sqrt8$ 与 $\Omega_J=(I\otimes J)\Phi_8$。由 $J^T=-J$，$\Omega_J$ 落在反对称子空间。把两个副本投影到对称子空间、$\Omega_J$ 的直线以及剩余的反对称子空间。交换算子的期望给出第一项概率 $p_{\rm sym}=(1+P)/2$，Bell 向量的期望给出第二项 $p_\Omega=P(1-2w)/8$。故 $P=2p_{\rm sym}-1$，$w=(1-8p_\Omega/P)/2$。[自旋翻转](https://doi.org/10.1103/PhysRevA.64.042315) · [可达域与测量证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437211032)

单副本若不能恢复全部密度矩阵，测量映射的核含某个非零无迹厄米矩阵 $H$。$I/8$ 与足够小的 $I/8+tH$ 给出同一分布，纯度却相差 $t^2\operatorname{tr}(H^2)$。所以结果单纯形至少有 $63$ 维。对 $63$ 个非恒等厄米 Pauli 字 $A_i$，取效应 $(I+\epsilon A_i)/64$ 及 $(I-\epsilon\sum_i A_i)/64$，其中 $0<\epsilon<1/63$，即可恢复全态。对任意有限 $n$，在 $I/8$ 附近取正交归一的无迹偶、奇 Pauli 方向 $A,B$。对小的正 $s,t$，态 $I/8+sA+tB$ 满足 $P=1/8+s^2+t^2$ 与 $Pw=t^2$。这两个量区分一个开方形中的每一点。二结果测量的单个独立概率连续，无法将方形内的一条圆周连续单射到实线。对 $n>2$ 只测前两份即达界。
:::

::: {.theorem #thm-klein64-parallel-word-readout title="平行字算子的两副本概率边界" status="written-proof" proof="pf-klein64-parallel-word-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437315384" request="https://github.com/the-omega-institute/trureturing-requests/issues/1613"}
对三级四元数字，用三个无向坐标轴的置换作输运，并在每个四元数因子上采用带符号的角置换自同构。要求密度矩阵绕每一条闭路输运后保持不变。令 $E=P(1-w),F=Pw$。平行态恰好实现
$$
\frac18\le E\le\frac12,\qquad 0\le F\le E-\frac{\max(0,1-\sqrt{24E-3})^2}{32}.
$$
因此在 $w=1/2$ 时必须有 $P\ge1/3$，且可取等。例如 $|0\rangle\langle0|\otimes I_4/4$ 的纯度为 $1/4$，自旋翻转后的支撑与原支撑正交。两副本测得 $p_{\rm sym}=5/8,\ p_\Omega=0$，即排除了这种平行性。[所用输运与平行算子](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437211297)
:::

::: {.proof #pf-klein64-parallel-word-readout}
有理平行算子代数是 $\mathbb Q(\sqrt{-2})\oplus M_3(\mathbb Q)$。在八维复表示中，首项分裂为两条由 $\Theta$ 对换的直线，后三维实重数空间张量一个二维因子。因此平行密度可写成 $a\oplus b\oplus(B\otimes I_2)$，自旋翻转给出 $b\oplus a\oplus(\bar B\otimes I_2)$。用实正交基对角化 $B$ 的实部，写成 $B=\operatorname{diag}(c_1,c_2,c_3)+iK$，其中 $c_1\ge c_2\ge c_3\ge0$，$K$ 实反对称。令 $r_0=a+b,\ r_i=2c_i$，四数之和为一。则 $E=\sum_i r_i^2/2$，$F=(a-b)^2/2+4\sum_{i<j}K_{ij}^2$。在正支撑上，$B\succeq0$ 等价于 $\sum_{i<j}K_{ij}^2/(c_i c_j)\le1$，因为三阶实反对称矩阵只有一对非零奇异值或为零；零对角元使对应行列消失。因此固定 $r$ 时，取 $b=0$ 且仅 $K_{12}=\sqrt{c_1c_2}$ 非零，即达 $F_{\max}=r_0^2/2+r_1r_2$。同时缩小 $a-b$ 与 $K$ 即得所有中间值。

差额为 $E-F_{\max}=((r_1-r_2)^2+r_3^2)/2$。其余三项的平方和至少为 $(1-r_3)^2/3$，故 $r_3\ge\max(0,1-\sqrt{24E-3})/4$。$E\le1/6$ 时令 $r_0=r_1=r_2$ 可取等。$E\ge1/6$ 时取 $r_3=0,r_1=r_2=x,r_0=1-2x$，让 $x$ 遍历 $[0,1/3]$ 即得全部边界。若预先保证平行，单副本的最小结果数降为 $11$：平行厄米空间有 $1+1+9=11$ 个实维数，用上一定理的核方向论证与小扰动效应即可得到必要性与可达性。两副本仍恰需三个结果，可在两条直线的布居差与直线总布居这两个方向上作开方形检验。[完整证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437315384)
:::

**改变子午环的符号。** 在逐条字线的几何置换固定后，有理输运共有八种符号提升。令 $k$ 为带有锥符号的字位数，取值 $0,1,2,3$。对每个 $1/8\le E\le1/2$，可达的 $F$ 都从零连续填到下表上端；$k=0$ 由上式给出。

| $k$ | $F$ 的最大值 | $w=1/2$ 时可达的纯度 |
|---|---|---|
| $0$ | 本定理的上界 | $[1/3,1]$ |
| $1$ | $0$ | 无 |
| $2$ | $r^2/6$，$r=(3\pm\sqrt{24E-3})/4$；$E\le1/6$ 取加号，否则取减号 | $1/3$ |
| $3$ | $E\le1/4$ 时为 $(1+\sqrt{8E-1})^2/16$，其余为 $1/2-E$ | $1/2$ |

$k=1$ 的标量块维数为 $2,2,4$，自旋翻转固定每块。$k=2$ 的标量块维数为 $2,3,3$，后二者对换；记它们的总权为 $r$，则 $E=(1-r)^2/2+r^2/6$，将其权重全放在一侧可得 $F=r^2/6$。$k=3$ 的密度为 $I_2\otimes(B\oplus aI_2)$。对 $B$ 的实部特征值 $c_1\ge c_2$，令 $r=2(c_1+c_2),d=2(c_1-c_2)$。于是 $4E=(1-r)^2+r^2+d^2$ 且 $4F\le r^2-d^2$。消去 $d$ 后右侧对 $r$ 为凸二次式，低段在 $d=0$ 的较大根取最大值，高段在 $r=1$ 取最大值。两种情况下都可令奇分量连续减小至零。[八种输运与固定代数](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437383445) · [四条边界的取等条件](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437417499)
