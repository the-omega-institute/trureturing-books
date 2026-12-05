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
