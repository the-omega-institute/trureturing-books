# E.8.1.19 实 $\ell_1$ 的精确 Jung 常数与弦图三次间隙 {#sec-appe-l1-jung-exact-cube-gap}

给定实坐标空间 $\ell_1^d$ 中直径至多为 $1$ 的点云，容纳它所需的最小半径可以有多大？在八维和九维，精确的 Jung 常数都是 $7/8$。十维已冻结的上界为 $25/28$，对接触权重作有限穷举则得到精确值 $7/8$，这一步是计算机辅助的证明。十二维和十三维的精确值与十一维相同，都是 $11/12$，由权重计数和均分估计手工推出。对于半维数 $h\ge7$ 为奇数的 $2h$ 维空间，符号分割给出三次量级的半径改进，再按权重亏量给标签计数，手工推导把改进提高到二次量级。把这些半径界用于弦图重构，就能控制三角缺陷在边上留下的残差。[凸包半径与弦图重构](appendix-e-s08-s01-s15-universal-lp-hull-proj-gap.md#sec-appe-universal-lp-hull-proj-gap)

实空间 $\ell_1^d$ 的范数为 $\|x\|_1=\sum_{k=1}^d |x_k|$。记 $F_d(r)$ 为如下断言。每个非空、直径至多为 $1$ 的有限点云 $S\subset\ell_1^d$ 都有中心 $c\in\ell_1^d$，使所有 $y\in S$ 都满足 $\|y-c\|_1\le r$。把有限点云换成任意非空、直径至多为 $1$ 的点云，得到断言 $A_d(r)$。记 $J(\ell_1^d)=\inf\{r:A_d(r)\}$。正直径的点云可以缩放到直径 $1$，直径为零时取该点为中心即可。

## E.8.1.19.1 符号接触与精确半径

取有限点云的最小包围球，平移其中心至原点，记半径为 $R$。最大距离是有限个仿射函数的最大值，因为 $\|y-c\|_1=\max_{s\in\{-1,1\}^d}s\cdot(y-c)$。若活跃符号向量的凸包不含原点，沿一个严格分离方向移动中心就会同时降低所有活跃值，而非活跃值与最大值之间有正间隙。这与半径最小矛盾。取支撑最小的凸表示，得到 $n\le d+1$ 个仿射无关的符号向量 $s_i$、相应接触点 $y_i$ 和正权重 $\alpha_i$，满足 $s_i\cdot y_i=R$、$\sum_i\alpha_i=1$ 及 $\sum_i\alpha_i s_i=0$。

每个坐标把标签分成正负两个符号组，各组权重均为 $1/2$。对任一标签 $j$，符号平衡给出 $R=\sum_i\alpha_i s_i\cdot(y_i-y_j)$。其中 $i=j$ 的项为零，其余内积至多为 $1$，故 $\alpha_j\le1-R$。由 $1\le n(1-R)$ 得到一般上界 $R\le d/(d+1)$。更具体地，每个符号组至少有 $h$ 个标签，只要 $(h-1)(1-R)<1/2$。

八阶 Sylvester 矩阵给出反向估计。删去全为 $1$ 的一列，其余各列缩放为原来的 $1/8$。任意两行恰在四个坐标不同，距离等于 $1$。各列正负号等多，对任意中心，两种符号对应的平均绝对偏差至少为 $1/8$。七列相加得到半径下界 $7/8$，原点恰好达到该值。补零保留这个半径与直径。更一般地，若存在 $N\ge2$ 阶 Hadamard 矩阵，把一列归一化为全 $1$ 后删去，再按 $1/N$ 缩放，同一论证在 $N-1$ 维达到一般上界 $(N-1)/N$。

当 $2h$ 个接触标签在每个坐标上均分成两组时，均匀权重也使活跃符号平衡。设 $\Phi$ 是各接触点到逐坐标中位数的距离和，$T$ 是无序点对的距离和，$W$ 是恰好把标签均分的坐标间隙长度之和。对每个坐标排序后，一个长度为 $g$、较小侧有 $b$ 个标签的间隙对 $\Phi$ 与 $T$ 分别贡献 $bg$ 和 $b(2h-b)g$。因此 $T\ge(h+1)\Phi-hW$，且 $W\le\Phi/h$。活跃符号平衡给出 $2hR\le\Phi$。

取最长的均分间隙，用其分割的正负符号向量 $v$ 检验距离矩阵。对任一个间隙，若其一侧为 $U$，则该间隙对二次型 $-v^{\mathsf T}Dv/2$ 的贡献为 $g(\sum_{i\in U}v_i)^2$，其中 $D$ 的元素为两点距离。若 $h$ 为奇数，每个均分间隙的符号和平方至少为 $1$，所取间隙的平方为 $h^2$，且其长度至少为 $W/d$。由于该二次型也等于跨越所取分割的距离之和的两倍减去 $T$，令 $c=1+(h^2-1)/d$，便有 $T+cW\le2h^2$。当 $c\le h$ 时，合并不等式得到 $(h+c/h)\Phi\le2h^2$，从而 $R\le h^2/(h^2+c)$。若 $W=0$，取任意均分标签的符号向量即可得到同一结论。

::: {.theorem #thm-appe-l1-jung-finite-eight title="八维有限点云的精确半径" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.finiteJungBound_eight_iff"}
对任意实数 $r$，$F_8(r)$ 当且仅当 $7/8\le r$。
:::

::: {.proof #pf-appe-l1-jung-finite-eight}
Sylvester 点云说明下界，因为任意可行中心到其某一行的距离至少为 $7/8$。反向蕴含中，把任意八坐标点云补上零坐标，应用 [@thm-appe-l1-jung-finite-nine]，再把中心投影回前八个坐标。投影不会增加 $\ell_1$ 距离。因此 $7/8$ 同时是必要且充分的半径。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-finite-nine title="九维有限点云的精确半径" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.finiteJungBound_nine_iff"}
对任意实数 $r$，$F_9(r)$ 当且仅当 $7/8\le r$。
:::

::: {.proof #pf-appe-l1-jung-finite-nine}
同一个 Sylvester 点云给出下界。对于上界，若半径超过 $7/8$，接触证书中的每个活跃坐标符号组 都必须包含至多十个接触标签中的至少五个。于是每个坐标都把接触标签分成五与五。平衡距离估计进一步给出 $75/86$ 的上界，与半径超过 $7/8$ 矛盾。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-bounded-eight title="八维有界点云的精确半径" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_eight_iff"}
对任意实数 $r$，$A_8(r)$ 当且仅当 $7/8\le r$。
:::

::: {.proof #pf-appe-l1-jung-bounded-eight}
固定点云中的一个点，把以它为中心的半径 $r$ 闭球与其余各点的半径 $r$ 闭球求交。由 [@thm-appe-l1-jung-finite-eight]，任意有限个闭球都有公共点。固定的闭球是紧集，故所有闭球也有公共点。有限 Sylvester 点云仍然是下界见证，所以有界点云的 Jung 常数正好为 $7/8$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-bounded-nine title="九维有界点云的精确半径" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_nine_iff"}
对任意实数 $r$，$A_9(r)$ 当且仅当 $7/8\le r$。
:::

::: {.proof #pf-appe-l1-jung-bounded-nine}
对 [@thm-appe-l1-jung-finite-nine] 使用同一紧性论证。Sylvester 见证给出相同的下界。因此九维有界点云的 Jung 常数正好为 $7/8$。完整证明由 Lean 内核检查。
:::

## E.8.1.19.2 十维的覆盖情形

若十维最小半径超过 $25/28$，每个符号组至少含有五个标签，所以 $n$ 为 $10$ 或 $11$。当 $n=10$ 时，偶数标签的平衡估计给出 $R\le125/142$。当 $n=11$ 时，逐坐标翻转符号使正组均含五个标签。若某标签未被任何正组覆盖，把它删去便还原为十个标签的平衡估计。剩下的情形中，五标签正组覆盖全部十一标签。

记 $u=1-R$、$\varepsilon_i=u-\alpha_i$、$\lambda=5u-1/2$ 和 $t=u-\lambda$。每个正组的亏量之和为 $\lambda$，故覆盖性推出 $0\le\varepsilon_i\le\lambda$ 和 $\alpha_i\ge t$。若 $\lambda=0$，则所有亏量均为零，因而 $11u=1$，但此时 $\lambda=0$ 又给出 $5u=1/2$。所以 $\lambda>0$，可将亏量除以 $\lambda$，使每组质量为 $1$，总质量为 $(11u-1)/\lambda>5$。

最小覆盖恰有六组。总质量排除了五组覆盖。若每对不同的组都至少相交于四个标签，则两个组的四标签交集会被所有组共享，与符号向量互异矛盾。因此可从两个并集至少有七个标签的组出发，最多再加四组。最小覆盖中的每一组都有独占标签，计数表明独占标签的总数为六或七。利用各组质量均为 $1$，这两种结构给出一个集合 $B$，每个正组至多漏掉其中一个标签。$B$ 或含五个标签且归一化质量至多为 $2$，或含四个标签且归一化质量至多为 $1$。

下面的距离比较同时用于十维和偶数维。设共有 $2h+1$ 个标签，每个正组有 $h$ 个标签。记 $m=|B|$、$L=\sum_{i\in B}\varepsilon_i/(2t)$。对固定标签 $j$，其余标签的加权符号余量之和为 $\varepsilon_j$。逐坐标展开余量 $1-s_i\cdot(y_i-y_j)$，得到点对距离距 $1$ 的差，加上同号坐标中定向超出的两倍。由于各权重至少为 $t$，在 $B$ 内对无序点对求和后，异号坐标的距离总和至少为 $\binom m2-L$。

在一个坐标中，若 $B$ 内有 $k$ 个负号标签，则异号距离总和为 $k(m-k)$ 乘以 $B$ 内正负两侧的均值之差。将组外正侧低于正均值的坐标值上移到该均值，把组外负侧高于负均值的值下移到该均值。移动后，跨组的异号距离至少为 $G(k)=(m-k)(h+1-k)+k(h-m+k)$ 乘以同一个均值之差。每次移动由定向超出的平均值控制，每项超出在异号距离中至多被计 $m-1$ 次。若每个非平凡分割都满足 $G(k)\ge\rho k(m-k)$，把各坐标相加并扣除移动代价，得到

$$
m(2h+1-m)\ge\rho\left(\binom m2-L\right)-(m-1)L.
$$

左侧来自跨组点对的距离各至多为 $1$。单一符号的坐标对组内异号距离贡献为零。

::: {.theorem #thm-appe-l1-jung-finite-ten title="十维有限点云的审计区间" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.finiteJungBound_ten_interval"}
$F_{10}(25/28)$ 成立。每个满足 $F_{10}(r)$ 的实数 $r$ 都满足 $7/8\le r$。此外， $25/28<17/19$。
:::

::: {.proof #pf-appe-l1-jung-finite-ten}
若 $R>25/28$，则 $\lambda<1/28$ 且 $t>1/14$。五标签组有 $L\le1/2$，可取 $\rho=21/4$。四标签组有 $L\le1/4$，可取 $\rho=17/3$。两种情形均有 $k\le1$，代入跨组不等式分别得到 $30\ge383/8$ 或 $28\ge191/6$，均矛盾。把 Sylvester 下界见证嵌入十维，得到每个可行半径至少为 $7/8$。最后的严格不等式由精确有理数算术得到。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-bounded-ten title="十维有界点云的审计区间" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_ten"}
$A_{10}(25/28)$ 成立。每个满足 $A_{10}(r)$ 的实数 $r$ 都满足 $7/8\le r$。此外， $25/28<17/19$。
:::

::: {.proof #pf-appe-l1-jung-bounded-ten}
由紧性，[@thm-appe-l1-jung-finite-ten] 的上界适用于所有直径至多为 $1$ 的点云。Sylvester 见证为每个有界点云半径上界提供下界。与 $17/19$ 的严格比较沿用审计后的有限点云陈述。完整证明由 Lean 内核检查。
:::

## E.8.1.19.3 半维数为奇数时的三次改进

设 $h$ 为自然数，且 $h\ge7$。令 $H=h^2-h-1$、$u_0=(h-1)/(2H)$，并写

$$
Q_{h,\kappa}=1-u_0-\frac{\kappa}{h^3}.
$$

若 $R>Q_{h,\kappa}$，则 $u=1-R<u_0+\kappa/h^3$，由权重界可知每个符号组至少含 $h$ 个标签。于是 $n=2h$ 或 $2h+1$。前一种情形应用平衡距离估计。后一种情形把各较小的组定为正组，若某标签不在其中任何一组，就删去它再用平衡估计。当 $h$ 为奇数时，这两种平衡情形的半径上界至多为 $1-u_0-1/(4h^2)$，足以得到所需的三次改进。

余下的 $2h+1$ 个标签由含 $h$ 个标签的正组覆盖。此时取 $\lambda=hu-1/2$、$t=u-\lambda$，并选一个正组 $B$。每个标签亏量至多为 $\lambda$，所以其权重至少为 $t$。若 $B$ 中有 $k$ 个标签落在另一坐标的负组，则该负组的总亏量 $(h+1)u-1/2$ 至多为 $(h+2-k)\lambda$。整理得到 $k\lambda\le2\lambda+H(u-u_0)$。这个对整数 $k$ 的限制决定了比较组内与跨组距离时可以统一采用的系数。

::: {.theorem #thm-appe-l1-jung-even title="偶数维度中的三次 Jung 改进" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_even"}
设 $h\ge7$ 且 $h$ 为奇数自然数，则 $A_{2h}(Q_{h,1/10})$ 成立。
:::

::: {.proof #pf-appe-l1-jung-even}
若接触配置违反 $Q_{h,1/10}$，则每个坐标符号组 至少含有 $h$ 个接触点。平衡约化与删去一个标签的论证留下一个由 $h$ 标签符号组 覆盖的 $2h+1$ 接触配置。选定的正组满足 $m=h$ 和 $L=\lambda/(2t)\le21/(16h)$。亏量比较给出 $k\le h/3$，其中 $h=7,9,11$ 用整数界核对。因此对每个分割均可取 $\rho=5/2+3/h$。代入 $\rho$ 和 $L$ 的界，跨组不等式右侧严格大于 $h(h+1)$。再由紧性延伸到 $A_{2h}$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-even-sharp title="大偶数维度中更尖锐的三次 Jung 改进" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.jungBound_even_sharp"}
设 $h\ge13$ 且 $h$ 为奇数自然数，则 $A_{2h}(Q_{h,1/4})$ 成立。
:::

::: {.proof #pf-appe-l1-jung-even-sharp}
证明仍然是从接触配置到夹紧组的约化，但系数提升为 $1/4$。对 $13$ 到 $29$ 之间的有限个奇数，逐一使用精确有理数的划分界。对 $h\ge31$ 的奇数，亏量比较给出 $k\le2h/5$，可取 $\rho=13/6+5/(2h)$。扣除含 $L$ 的两项之前，右侧超过 $h(h+1)$ 的量大于 $2$，而这两项总损失小于 $2$。再由紧性延伸到 $A_{2h}$。完整证明由 Lean 内核检查。
:::

## E.8.1.19.4 从半径界到弦图重构

设 $G=(V,E)$ 为有限简单弦图，增益 $g:V\times V\to\ell_1^d$ 满足 $g(y,x)=-g(x,y)$。假设每个有序三角形上的回路缺陷 $g(x,y)+g(y,z)-g(x,z)$ 的范数至多为 $1$。沿完美消去序的反向插入顶点，已插入的邻点构成团。为新顶点 $x$ 选势时，每个旧邻点 $y$ 给出候选 $c_y=u(y)+g(y,x)$。若旧边残差范数至多为 $C$，则 $c_y-c_z$ 等于旧边残差 $g(y,z)+u(y)-u(z)$ 减去三角缺陷 $g(y,z)+g(z,x)-g(y,x)$，所以候选点云的直径至多为 $C+1$。

若 $0\le q<1$ 且 $F_d(q)$ 成立，缩放后可取半径至多为 $q(C+1)$ 的中心。令 $C=q/(1-q)$，则 $q(C+1)=C$，新边继承同一残差界。没有旧邻点时可将新势取为零。反向边的残差互为相反数。

::: {.theorem #thm-appe-l1-jung-chordal-eight title="八维弦图重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_eight"}
设 $G$ 为 $V$ 上的有限简单弦图，$g:V\times V\to\ell_1^8$ 反对称，且三角回路缺陷 的范数至多为 $1$。则存在势 $u:V\to\ell_1^8$，使每条有向边满足

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le7
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-eight}
使用[@thm-appe-l1-jung-finite-eight] 给出的环境上界 $q=7/8$，代入弦图延拓。固定点公式给出 $q/(1-q)=7$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-chordal-nine title="九维弦图重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_nine"}
设 $G$ 为 $V$ 上的有限简单弦图，$g:V\times V\to\ell_1^9$ 反对称，且三角回路缺陷 的范数至多为 $1$。则存在势 $u:V\to\ell_1^9$，使每条有向边满足

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le7
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-nine}
由 [@thm-appe-l1-jung-finite-nine]，环境半径上界为 $q=7/8$。代入 $q/(1-q)$ 得到边残差界 $7$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-chordal-ten title="十维弦图重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_ten"}
设 $G$ 为 $V$ 上的有限简单弦图，$g:V\times V\to\ell_1^{10}$ 反对称，且三角回路缺陷 的范数至多为 $1$。则存在势 $u:V\to\ell_1^{10}$，使每条有向边满足

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le25/3
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-ten}
由 [@thm-appe-l1-jung-finite-ten] 取 $q=25/28$。固定点换算给出 $q/(1-q)=(25/28)/(3/28)=25/3$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-l1-jung-chordal-even title="由偶数维度三次界得到的弦图重构" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/L1JungExactAndCubeGap.chordal_reconstruction_even"}
设 $h\ge7$ 为奇数。取 $\kappa=1/10$，或在 $h\ge13$ 时取 $\kappa=1/4$。设 $G$ 为 $V$ 上的有限简单弦图，$g:V\times V\to\ell_1^{2h}$ 反对称且三角回路缺陷 的范数至多为 $1$。则存在势 $u:V\to\ell_1^{2h}$，使每条有向边满足

$$
\lVert g(x,y)+u(x)-u(y)\rVert_1\le\frac{Q_{h,\kappa}}{1-Q_{h,\kappa}}
$$

:::

::: {.proof #pf-appe-l1-jung-chordal-even}
当 $\kappa=1/10$ 时用 [@thm-appe-l1-jung-even]，当 $\kappa=1/4$ 时用 [@thm-appe-l1-jung-even-sharp]。给定范围内 $Q_{h,\kappa}$ 非负且严格小于一，因此弦图延拓适用，并给出固定点残差界 $Q_{h,\kappa}/(1-Q_{h,\kappa})$。完整证明由 Lean 内核检查。
:::

## E.8.1.19.5 十维的精确值 {#e81195-十维的开放问题}

直径限制了一个接触点能分到多少权重。把最小包围球的球心移到原点，取范数为 $R$ 的接触点 $y_i$、满足 $s_i\cdot y_i=R$ 的符号 $s_i\in\{\pm1\}^{10}$ 和正权重 $\alpha_i$，其中 $\sum_i\alpha_i=1$、$\sum_i\alpha_i s_i=0$。对每个 $j$ 都有 $R=\sum_i\alpha_i s_i\cdot(y_i-y_j)\le1-\alpha_j$。因而最大权重的可取值若有间隙，就可能一次排除一整段候选半径。

考虑含十一枚标签的极小证书。设每一坐标上人数较少的符号类都含五枚标签，并且这十个类合起来覆盖全部十一枚标签。称每个这样的五元集合为一岸。每岸的权重为 $1/2$。以全一行为首行、十个岸的指示行为其余各行，组成整数矩阵 $B$。极小性保证 $B$ 可逆，因为沿符号向量的仿射依赖调节权重，可在保持平衡的同时让一枚权重降至零。在这类证书中，最大权重超过 $3/28$ 后，第一个可取值为 $4/37$。

这个间隙能用有限计算确定。记 $D=|\det B|$。每个岸行减去全一行的 $5/11$ 倍后，范数平方为 $30/11$，由 Hadamard 不等式得 $D\le\sqrt{11}(30/11)^5<501$。Cramer 公式给出整数 $a_i=2D\alpha_i$。置 $n=14\max_i a_i-3D$、$b_i=\max_j a_j-a_i$、$K=(D+5n)/14$。每岸的 $b_i$ 和为 $K$，全体之和为 $5K-n$。覆盖性给出 $0\le b_i\le K$，至少一项为零。若最大权重严格落在两个端点之间，必有 $0<37n<D$。

计算秩之前，还可以用体积筛去一批候选。令 $S=11\sum_i b_i^2-(5K-n)^2$。在中心化的 $b$ 所定的方向上，每个中心化岸行的投影长度平方都是 $h=D^2/(11S)$，因为两者的内积为 $K-5(5K-n)/11=-D/11$。十行在这个方向上的投影长度平方和为 $10h$，在其余九个正交方向上的平方和为 $10(30/11-h)$。在这组基下对列用 Hadamard 不等式，再以九列平方范数的算术平均值的九次方估计其乘积，得

$$
D^2\le 110h\left[\frac{10}{9}\left(\frac{30}{11}-h\right)\right]^9.
$$

若 $R>8/9$，则最大权重 $m<1/9$。在 $m>3/28$ 的分支，这等价于 $0<9n<D$。总和与体积条件留下 $1{,}369{,}732{,}001$ 个非降整数候选。逐个取出五项和为 $K$ 的全部子集，将其指示行与全一行一起消元。含全一行的非零行列式绝对值至多为 $500$，故模 $503$ 可以判定满秩。满秩候选共 $96$ 个。归一化后，最大权重依次只能是 $4/37,5/46,7/64,9/82,11/100,13/118$，对应候选数分别为 $9,33,28,14,6,6$。例如，$4/37$ 的九个候选给出同一权型 $(8,8,8,8,7,7,7,6,5,5,5)/74$。三枚最轻的标签各自只出现在一个合法岸中，这三岸必须入选。从其余十八岸选七岸，得到 $31{,}824$ 个集合，其中 $11{,}784$ 个满秩。[两个低权端点的精确数表](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

这些基中哪一个能容纳半径接近 $1-m$ 的点云？给定一个基，把符号向量组成矩阵 $A$，其第 $i$ 行为 $(1,s_i)$，并将 $A^{-1}$ 的第 $i$ 列写成 $(\alpha_i,z_i)$。固定最重标签 $j$，令 $v_j=0$，对 $i\ne j$ 令 $v_i=1-s_i\cdot(y_i-y_j)\ge0$。由 $A(1-R,y_j)^T=e_j+v$ 得

$$
\sum_i\alpha_i v_i=\delta=1-m-R,\qquad y_j=z_j+\sum_i v_i z_i .
$$

设 $C=\max_i\|z_i\|_1/\min_i\alpha_i$。最重标签有 $\|z_j\|_1\le1-m+(C-1)\delta$，两枚最重标签有 $\|z_j-z_k\|_1\le1+2C\delta$。数表按这两个最大值和 $C$ 将基归类，每行给出重数及一个由十个岸构成的代表。各岸按字典序从一编号，分数写成分子与分母的整数对。若这两项估计仍容许 $\delta<1/9-m$，可令 $t$ 取 $z_j$ 或 $z_j-z_k$ 的逐坐标符号，零坐标取零。因为 $v_j=0$，$t\cdot(y_j-z_j)$ 介于 $\delta\min_{i\ne j}(t\cdot z_i)/\alpha_i$ 与相应的最大值之间。在 $4/37$ 的权型上，粗估计留下 $72$ 个基。定向估计在这 $72$ 个基上均给 $\delta\ge6/629>1/333=1/9-4/37$。

最大权重为 $5/46$ 时，三种排序权重的分子分别是 $(5,5,5,5,5,4,4,4,3,3,3)$、$(5,5,5,5,4,4,4,4,4,3,3)$ 与 $(10,10,10,9,9,8,8,7,7,7,7)$，分母依次为 $46,46,92$。第三型只有十五个合法岸，选十个所得的 $3{,}003$ 个集合中有 $384$ 个满秩。定向估计给 $\delta\ge2/299>1/414=1/9-5/46$。

前两型有更直接的几何障碍。这里记 $d=41/46-R$。把最重标签的点记为一组，最轻标签的点记为另一组。在每一坐标，按符号分别求两组的均值，用三角不等式比较跨组全距离与重标签组内的异号距离。第二型的非恒号列将四枚重标签分成三与一，两枚轻标签都在少数侧。合计跨组的八个距离及其有向误差，得到 $d\ge3/46$。第一型的五枚重标签，每列负侧或者只有一枚，或者有两枚。将重标签的同号坐标移到离零最近者，记单枚负侧的列宽之和为 $H$。同一跨组距离比较给 $3H\le115d$。三枚轻标签各需一个单枚负侧列，故十种双枚负侧中至少缺一种。对这一对，将圆整后的两两距离表示为分开两点的列宽之和，再消去其余列宽，得到 $H\ge1/4-7d/(2m)$。合并两侧即得 $d\ge15/4232$，也排除了候选半径。[两组距离比较的证明注记](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md)

对 $m\ge7/64$ 的七种权型，同时比较一枚较轻标签 $a$ 与多枚重标签可以排除最后的点形。把一些坐标分别指派给与 $a$ 在该坐标同号的重标签 $j$。令 $t_j$ 在指派给 $j$ 的坐标取 $s_a$ 的符号，其余坐标取零。每个坐标最多使用一次。记 $v_a^{(j)}=1-s_a\cdot(y_a-y_j)$。在指派给 $j$ 的坐标中，$s_{a,k}y_{j,k}$ 超出 $s_{a,k}y_{a,k}$ 的正差之和至多为 $v_a^{(j)}/2$，因为距离减去有向内积包含每个正差的两倍。因此

$$
R\ge\sum_j t_j\cdot z_j+
\delta\sum_{j:t_j\ne0}\min_{i\ne j}
\frac{t_j\cdot z_i-\mathbf 1_{i=a}/2}{\alpha_i}.
$$

例如，权重为 $(9,9,9,8,8,7,7,7,6,6,6)/82$ 时，$5{,}184$ 个满秩基中有十八个通过重标签的定向检验，它们在等权标签置换下等价。按字典序从一编号，一个代表基的十岸编号为 $(1,2,4,6,7,8,9,10,13,16)$。取 $a=7$。第一重标签取第 $5,7$ 坐标正向、第 $10$ 坐标负向，第二、第三重标签分别取第 $9,8$ 坐标负向。代入得 $R\ge44/41-13\delta$。因 $R=73/82-\delta$，必有 $\delta\ge5/328>1/738=1/9-m$。

同一检验对七种权型均排除 $R>8/9$。其中 $(7,7,7,7,6,6,6,5,5,4,4)/64$ 有两岸由最轻标签强制入选，从其余三十岸中选八岸所得的 $5{,}852{,}925$ 个集合里，$1{,}903{,}968$ 个满秩基全都违反重标签的范数或距离条件。逐个检查时，每个坐标可选使 $s_{a,k}z_{j,k}$ 最大的同号重标签，最大值非正时留空。下载整数枚举程序，用 Node.js 加参数 `--eight-ninths` 可复算全部 $96$ 个满秩候选和九种须逐基排除的权型。[逐基精确检验](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-bases.md) · [整数枚举程序](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.mjs)

当 $m\le3/28$ 时，十标签及漏一标签分支已有 $R\le125/142$。最小覆盖若含六个岸，记 $e=25/28-R$。组间距离夹逼要求 $30\ge383/8-(1295/4)e$ 或 $28\ge191/6-(728/3)e$。在 $R>8/9$ 时有 $0\le e<1/252$，两者均不成立。若含五个岸，对六枚饱和标签与五枚轻标签作上述跨组比较，得到 $30\ge135/4-63(25/28-R)$；四枚饱和标签与三枚最轻标签则给出 $12\ge18-56(25/28-R)$。故所有分支都排除候选半径。闭球的有限交紧性将书面上界转移到有界点云。[@thm-appe-l1-jung-bounded-ten] 中已冻结的上界为 $25/28$。[两组距离比较的证明注记](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md)

能否使包围半径与 $8/9$ 再拉开一个确定的间隙？把一个坐标的正、负两侧分别按离原点的距离分层。例如正侧坐标值为 $0,a,b$，其中 $0<a<b$，则宽为 $a$ 的层包含后两个标签，宽为 $b-a$ 的层只含最后一个标签。每层给层内每个点的范数增加一次层宽，也给被它分隔的每一对点的距离增加一次层宽。记层内标签集为 $U$。它是某个五元岸或其补集的非空子集。

给标签选整数 $u_i$，给无序标签对选非负整数 $v_{ij}$。只要每个许可层都满足下式，就可以将它乘以层宽并对所有坐标求和：

$$
\sum_{i\in U}u_i+\sum_{|U\cap\{i,j\}|=1}v_{ij}\ge0.
$$

各接触点的范数都是 $R$，距离至多为一。若 $\sum_i u_i<0$，求和即给出 $R\le\sum_{i<j}v_{ij}/(-\sum_i u_i)$。

固定各坐标的半权岸后，这个逐层问题也能直接构造点云。给每个许可层 $U$ 分配非负宽度 $h_U$。要求每个标签所在层的总宽均为 $R$，每对标签被分开的总宽至多为一。把每个正宽层指定给一个能容纳它的符号侧，在对应坐标上给层中各点加上带符号的 $h_U$。同一点在同一坐标上的增量同号，故其范数恰为 $R$。三角不等式使每个点对的实际距离至多为分离总宽。取范符号的加权和为零，所以任何球心到这组点的最大距离至少为 $R$。因此，允许从候选岸中选取十个坐标时，可实现性等价于存在一组可行层宽，使所有正宽层可由至多十张岸的符号侧容纳。

例如在 $(5^4,4^5,1^2)/42$ 型中，两枚轻标签各强制一张包含全部重标签的岸。每张其余的岸选一个重标签并遗漏一个中标签，把它画成两者之间的边。偶环给岸行的交错依赖。因此满秩时八条边构成连接九个标签的树。反过来，树边的齐次方程迫使所有中标签变量相同，记为 $y$。重标签变量均为 $-4y$，轻标签变量均为 $16y$，而全一行给 $21y=0$，故每棵生成树都满秩。当全部边组成一颗双星，即一个重标签与所有中标签相邻、一个中标签与所有重标签相邻时，整数割证书与一个直径为一的十坐标构造共同给出精确半径 $13/19$。[生成树基的证明注记](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/spanning-tree-bases.md) 按重、中标签分别重标号，全部 $32{,}000$ 棵生成树分为 $28$ 类。逐类重建点云并与对应的整数对偶比较，有且仅有一类达到这个权型的精确最大半径 $89/128$。[二十八类的证书与点云](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/spanning-tree-bases.py)

在 $3/28<m<1/9$ 时有前述十一种权型。在 $m=1/9$ 时取 $D=9n$，同一体积与秩检验从 $377{,}012{,}039$ 个候选中留下 $227$ 个满秩候选，归一化为十八种权型。

有一型需要用到坐标数。权重为 $(2^7,1^4)/18$ 时，每个五元正岸含四重一轻。十个正岸分给四个轻标签，总有一个轻标签 $a$ 出现至多两次。这些岸的负侧各含三个重标签，合起来至多涉及六个。故能选出一个重标签 $j$，使每个含 $a$ 的正岸也含 $j$。按 $\{j\}$、其余六重、$\{a\}$、其余三轻分组，相应的 $u$ 为 $(-28,-28,-14,-14)$。为组对赋予表中的 $v$ 后，全部 $1{,}097$ 个许可层均满足上式，两项总和分别为 $-252$ 和 $222$，得到 $R\le37/42$。对二十九种权型逐一使用整数系数，共涉及 $18{,}788$ 个许可层，各型给出的上界最大为 $479/540$。[整数割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

对 $m=1/9$ 的两种权型，还可利用只有十列这一限制。在 $(2^7,1^4)/18$ 型上，按每个轻标签能够出现在哪些正岸来细分，三种情形的上界为 $55/63,13/15,173/198$。在 $(4^5,3^4,2^2)/36$ 型上，每个含轻标签的正岸恰好漏掉一个重标签。为两枚轻标签各记下所漏重标签的集合。这两个集合的大小及交叠数给出二十六种情形，十四种由割界排除 $R>7/8$。其余情形中，每个不含轻标签的正岸在四枚中等权重标签中选出一对，把它们记为图的一条边。若某个连通分量是二分图，交替取 $\pm1$ 并在该分量外取零，就得到与 $\alpha-\mathbf1/10$ 独立的岸行零向量，违背秩条件。余下六种情形有 $352{,}580$ 套满秩规范基，范数与距离估计排除其中 $330{,}196$ 套，定向投影排除其余 $22{,}384$ 套；单用定向投影也能排除全部这些基。这给出全部二十九型的共同界 $7/8$。[逐基精确检验](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-bases.md) · [逐基检验程序](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-bases.cpp)

把最大权重再提高到 $1/9<m\le9/80$，整数范围相应变为 $D<9n$ 且 $20n\le3D$。体积条件留下 $327$ 组非空的 $(D,n)$ 范围，在 $9{,}708{,}851{,}972$ 个候选中有 $174$ 个满秩，归一化得 $26$ 型。最大权重从小到大为 $17/152,15/134,13/116,11/98,10/89,9/80$，权型数分别为 $1,4,4,9,1,7$。每型同样使用上面的逐层不等式。全部 $15{,}153$ 个许可层给出的各型上界最大为 $571/686$，小于 Sylvester 点云的半径 $7/8$。因此这整个权重区间都不能产生极值点云。[权型、重数与整数割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

在 $9/80<m\le61/540$ 时，$20n>3D$ 且 $135n\le22D$，体积条件留下 $110$ 组非空参数范围。对 $8{,}072{,}997{,}527$ 个候选作秩检验，留下 $164$ 个。归一化后，最大权重为 $8/71$ 的有三型，为 $7/62$ 的有十八型。割证书共覆盖 $12{,}437$ 个带标签的层，两组半径上界的最大值分别为 $37/46$ 与 $346/403$，均低于 $7/8$。[逐型割系数与重数](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/quantum-geometry/replay/jung-five-shore-weights.json)

把五元岸当作指示行，配上全一首行，得到行列式绝对值为 $D$ 的矩阵。把每条岸行乘二再减去首行，就得到十一阶符号矩阵，行列式绝对值为 $2^{10}D$。Orrick 的十一阶最大行列式给出 $D\le320$。五元岸使这个界进一步下降。十条符号行与全一首行的内积都是 $-1$，因此首行在表示绝对内积为三的行对的图中是孤立点。达到 $D=320$ 的三个候选 Gram 矩阵都没有孤立点。结合十一阶行列式谱，得 $D\le315$。[行列式界的证明注记](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/determinant-bounds.md)

五元岸确能达到 $D=315$，但达到时最大标签权重超过 $1/8$。Orrick 表 3 在这个行列式处只有一种 Gram 类。一个显式实现把符号 Gram 写成 $12I-J+4A$，其中 $J$ 为全一阵，$A$ 对应两个孤点与三条三点路径。全一首行是孤点。令 $s$ 表示一枚标签是否在另一孤点岸上，$W$ 为它所在的中心岸数加两倍叶岸数。用逆 Gram 矩阵解平衡方程得 $300\alpha=-20+14s+6W$。按 $s=1,0$ 分组，两组的 $W$ 和分别为 $30,45$，合计平方和为 $555$。若 $m\le1/8$，两组的 $W$ 分别至多为 $7,9$，且所有权重分子 $300\alpha\le36$。每枚标签都在一张半权岸上，故第二组 $W\ge5$，否则一岸五枚分子之和最多为 $4+4\cdot36<150$。于是五个非负整数 $7-W$ 的和为 $5$，六个介于 $0$ 与 $4$ 的整数 $9-W$ 的和为 $9$，而两组平方和合计须为 $56$。后一组平方和至多为 $33$，迫使前一组平方和为 $25$。后一组若有两项为 $4$，平方和为 $33$，否则至多为 $29$，均不能得到所需的 $31$。因此 $R>7/8$ 的分支只需考虑 $D\le312$。 [$D=315$ 的实现与分拆计数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/determinant-bounds.py)

在 $61/540<m\le5/44$ 上，整数条件化为 $135n>22D$ 和 $11n\le2D$。模 $503$ 与模 $509$ 的两次枚举在 $950{,}257{,}805$ 个候选中留下相同的 $324$ 个满秩行，归一化得 $66$ 种权型。其中 $65$ 型的整数割证书覆盖 $37{,}028$ 个许可层，上界最大为 $181/207<7/8$。[十一阶最大行列式](https://doi.org/10.1007/s00184-005-0410-3) · [权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

余下一型的权重是 $(5^4,4^5,2^2)/44$。一个半权五元岸只能含两重三中或四重一轻。两个轻标签各自只在一个岸中出现，满覆盖用去两个坐标，至多留下八个两重三中岸。每个这样的岸漏掉一对中标签，五枚中标签共有十对，至少两对从未作为遗漏对出现。这两对相交或不交。对每一情形，保留符合限制的全部五十个岸，各有 $784$ 个许可层。两张割证书分别给出 $R\le19/22$ 与 $R\le6/7$。若允许全部六十二个岸，割松弛可达到 $289/330>7/8$，故这里用到十维的坐标数。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

在 $5/44<m\le4/35$ 时，还能用到十一阶符号矩阵的行列式谱。Orrick 证明了表 2 中十一阶的归一化行列式绝对值列表是完备的。把 $D$ 限于表内，以 $11n>2D$、$5n\le D$ 筛选平方和范围，得到 $53$ 组参数。模 $503$ 与 $509$ 的枚举各检查 $665{,}428{,}250$ 个候选，留下相同的 $320$ 个满秩行。约分后的 $82$ 型共有 $45{,}629$ 个许可层，全都满足相应的整数割证书，所得上界最大为 $13401/15320<7/8$。[行列式谱，§6 表 2](https://doi.org/10.1007/s00184-005-0410-3) · [权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

继续考察 $4/35<m\le7/61$。同一行列式谱与 $5n>D$、$61n\le13D$ 留下 $38$ 组参数。两个模数下各筛过 $481{,}332{,}061$ 个候选，所得 $320$ 个满秩行化为 $91$ 型。此时 $49{,}783$ 个带标签层的证书上界最大为 $54655/62464$，比 $7/8$ 小 $1/62464$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

在 $7/61<m\le3/26$ 上，两个模数的枚举在 $1{,}208{,}779{,}139$ 个候选中得到相同的 $1{,}174$ 个满秩行，共 $286$ 型。其中 $284$ 型的 $157{,}946$ 个许可层给出 $R\le44799/51200<7/8$。权重为 $(6^4,5^3,4^2,3,2)/52$ 的一型在全层松弛中恰能取到 $7/8$，闭阈值的对偶证书已足以排除更大半径。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

最后一型为 $(3^5,2^5,1)/26$。每个五元岸含四重一轻或三重二中。若至多两种轻岸出现，可限制它们只漏前两枚重标签之一，逐层得到 $R\le7/8$。若至少三种轻岸出现，至多余七个坐标供三重二中岸使用，五个中标签的十对至少缺三对。三条缺边或含两条不交边，或为三角形，或为三叉星；相应上界为 $352/403$、$179/208$、$7/8$。四种情形共检验 $3{,}857$ 层。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

当十个标签在每个坐标恰好五正五负时，选一对异号坐标数最少的标签，记这个数为 $s$。逐坐标切分距离时，每个含 $b$ 个标签的阈值层在本坐标的符号二次型中贡献层宽乘 $b^2$。将这对标签与其余八点间的十六条距离相加，$s\le2$ 时得 $R\le16/19$。若 $s\ge4$，每对距离与直径之差在十列中至少计四次，得 $R\le11/13$。在 $s=3$ 时，对每个外点，两条距离之差在三个五五间隙上的贡献是三个带符号的宽度。其绝对值至少为三宽之和减去最大宽的两倍，给出 $R\le1291/1510$。这是三支的共同上界。若十一标签中有一个标签未被任何五元岸覆盖，删去它后其余十点仍有等权平衡证书，半径相同，故此界也适用。[两组距离比较的证明注记](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md)

在十一标签满覆盖的情形，若 $R>7/8$，按最小覆盖的私有标签及跨组距离作比较，至多五岸即覆盖所有标签。小权重的覆盖界与上述权型的距离估计共同给出 $m>3/26$。在 $3/26<m\le7/60$ 内，整数条件为 $13n>3D$、$15n\le4D$。十一阶行列式谱与体积条件留下 $103$ 组参数范围。模 $503$ 与 $509$ 的枚举各检验 $2{,}720{,}638{,}121$ 个候选，所得 $2{,}209$ 个满秩行按重数一致。由这些行重建半权五元岸，在模 $331$ 下复核秩，归一化得 $729$ 型，其中 $728$ 型的整数割证书覆盖 $393{,}350$ 个许可层，最大的上界为 $22399/25600<7/8$。[两组距离比较的证明注记](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/contact-comparisons.md) · [权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

余下的 $(7^4,6^2,5^2,4,3^2)/60$ 型在全层割松弛中恰能取到 $7/8$。在十个坐标中，含三枚权七、一枚权五和权四标签的岸共有八种候选。把遗漏的权七标签和选中的权五标签作为两个端点，这些岸就是完全二部图 $K_{4,2}$ 的边。四环的两组对边具有相同的岸指示向量和，故十个满秩岸至少遗漏其中一岸。同权标签置换可把它化为一个指定岸。保留其他四十一个候选岸，全部 $813$ 个许可层给出 $240R\le208$，即 $R\le13/15$。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

因此，若 $R>7/8$，必有 $m>7/60$。在 $7/60<m\le2/17$ 上，端点条件为 $15n>4D$ 和 $17n\le5D$，共留下 $88$ 组非空参数范围。模 $503$ 与模 $509$ 的枚举各检验 $3{,}734{,}772{,}051$ 个候选，按重数得到相同的 $3{,}807$ 个满秩行。重建各行的半权五元岸并在模 $331$ 下核对秩，得到 $1{,}277$ 种归一化权型。其中 $1{,}274$ 型的整数割证书覆盖 $687{,}520$ 个带标签层，给出 $R\le44799/51200<7/8$。对权重分子 $(24,23,22,21,20,19,18,16,15,14,12)$，以最重标签为中心，给其他标签分配总质量一。若每张岸至少把质量 $t$ 与中心分开，则每个含中心的层外都有至少 $t$ 的质量。各接触点范数相等，所以含中心而不含标签 $j$ 的层总宽恰为两点距离的一半。按质量加权求和得 $tR\le1/2$。十二张候选岸的最优分离比例为 $3/5$，故此型有 $R\le5/6$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

最后两型说明十个坐标的限制怎样进入割界。对 $(4^4,3^4,2^3)/34$，一种岸选两重三中，另一种选三重一中一轻。若前一种岸遗漏某一重标签对，则可删去含这对的四个候选岸；若六种重标签对齐全，则至多剩四个坐标给轻标签，至少一枚轻标签只出现在至多一个岸中。两种情形给 $R\le175/204$ 和 $R\le538/629$。对 $(4^4,3^5,2,1)/34$，覆盖两枚轻标签至少占两个坐标，因此选取两重三中的岸至多有八个，每个都遗漏一对中标签。十种中标签对中至少一对从未遗漏，保留符合此条件的全部 $75$ 个候选岸，$951$ 个许可层给 $R\le59/68$。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

于是 $R>7/8$ 要求 $m>2/17$。在 $2/17<m\le9/76$ 内，$17n>5D$ 和 $19n\le6D$ 留下 $63$ 组非空范围。两种模数的枚举各检验 $3{,}523{,}238{,}195$ 个候选，给出相同的 $3{,}879$ 个满秩行。按模 $331$ 重建岸行秩并归一化得 $1{,}365$ 型。其中 $1{,}364$ 型的证书覆盖 $725{,}596$ 个带标签层，均给 $R\le44799/51200<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

余下一型的权重分子为 $(22,21,20,19,18,17,16,15,14,13,11)$。十二张候选岸中，十个坐标至少遗漏两张。按标签字典序从一编号，至少有一张遗漏岸的编号异于八。对这十一种遗漏分别选取星心与标签质量，留下的各岸至少把 $26/45$ 的质量与中心分开。因此 $R\le45/52<7/8$，整个分段都已排除。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

若 $R>7/8$，便有 $m=A/(2D)>9/76$。令 $k=38A-9D$，则 $m-9/76=k/(76D)$。当 $k\ge2$ 时，$D\le320$ 使增量大于 $1/(76\cdot249)$。当 $k=1$ 时，$D\equiv21\bmod38$；该剩余类在 $320$ 以下最大的数是 $287$，但十一阶行列式谱将它排除，所以 $D\le249$。于是 $m\ge59/498$，这给出最大权重的一个候选下限。[Orrick, §6, Table 2](https://doi.org/10.1007/s00184-005-0410-3)

进一步要求五元岸行满秩，可以提高这个下限。在 $9/76<m\le5/42$ 上，$19n>6D$ 与 $3n\le D$ 留下 $59$ 组非空范围。模 $503$ 与模 $509$ 的枚举各检验 $4{,}937{,}612{,}145$ 个候选，按重数给出相同的 $5{,}866$ 个满秩行。模 $331$ 逐行复核后得到 $1{,}978$ 种归一化权型，其中十一型达到本段最小的最大标签权重 $41/346$。在 $1{,}969$ 型上，整数割证书覆盖 $1{,}050{,}422$ 个带标签层，给出 $R\le28097/32112<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

余下九型中，六型的全岸最优值严格低于 $7/8$，一型恰为 $7/8$。只有 $(5^3,4^4,3^3,2)/42$ 与 $(5^4,4^3,3^2,2^2)/42$ 的全岸最优值超过该阈值，分别为 $37/42$ 和 $3085/3507$。它们的最大标签权重都等于 $5/42$。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

把四组依权重降序排列，称取两重、两中、一轻的五元岸为混合岸。对第一型，若某个重标签对和某枚轻标签从未同入一张混合岸，余下的 $870$ 层给 $R\le3568/4095$。故 $R>7/8$ 至少需要九张混合岸，才能覆盖三种重标签对与三枚轻标签的九种搭配。最轻标签另需一张取三重、一中、一最轻的岸。十个坐标只能使用这两种行型。给四组依次赋数 $1,-2,2,-1$，则全一行和每张岸行在该向量上的和都为零，矛盾于满秩。

对第二型，若某个中标签对与某枚轻标签从未同入一张混合岸，则有 $R\le28661/32760$。故至少需要六张混合岸。为使上述向量脱离零空间，还需一张取三重、两轻的岸。至多三个坐标可以覆盖两枚最轻标签，每个这样的坐标只覆盖其中一枚。因此一枚最轻标签只有一张入选岸。固定它及这张岸，$855$ 个许可层给 $R\le296/341<7/8$。

因此，$R>7/8$ 的点云必须有 $m>5/42$。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

在 $5/42<m\le11/92$ 上，端点条件为 $D<3n$ 和 $23n\le8D$。十一阶行列式谱与体积界留下 $38$ 组参数范围。模 $503$ 和模 $509$ 的枚举各检验 $2{,}466{,}911{,}788$ 个候选，得到相同的 $4{,}367$ 个满秩行（计重数）。按原标签重建半权岸并在模 $331$ 下检验秩，归一化后共有 $1{,}724$ 种权型。它们的整数割证书覆盖 $909{,}833$ 个许可层，最大的半径界为 $1786/2043<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

这就排除了 $R>7/8$ 且 $m\le11/92$ 的情形。在 $11/92<m\le3/25$ 上，$23n>8D$ 与 $25n\le9D$ 给出 $40$ 个非空参数范围。模 $503$ 和 $509$ 的两次枚举各检验 $3{,}322{,}606{,}595$ 个候选，得到相同的 $5{,}505$ 个满秩行（计重数）。原标签的模 $331$ 秩检验给出 $2{,}239$ 种归一化权型。全岸整数证书覆盖 $1{,}188{,}762$ 个许可层。在其中 $2{,}238$ 型上，最大的半径界为 $445/509<7/8$。

余型 $(6^3,5^3,4^3,3,2)/50$ 说明了坐标数的作用。允许全部 $51$ 张岸时，有理宽度与整数对偶同时给出最优值 $7/8$。在取两枚六、一枚五、两枚四的岸中，有九种选择两枚六与一枚五的搭配。若遗漏某种搭配，余下 $48$ 岸、$852$ 层给 $R\le283/325$。另一种岸取三枚六、一枚五和唯一的二。若三种选五方式中有一种未出现，余下 $50$ 岸、$859$ 层给 $R\le971/1120$。同权标签置换使同一类的各个选择等价。十个坐标无法兼顾两种岸所需的十二种搭配，故此型在十维满足 $R\le283/325<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

直接限制所选岸数还能收紧这组权型的十维界。把 $51$ 张岸中至多 $10$ 张作为一组，$1{,}235$ 张整数对偶在同权置换下给出 $216{,}103$ 个许可集合。它们覆盖每一种十岸选择，各证书的最大半径界为 $587/680$。十坐标的一个有理十一点云给出另一端。每点的范数为 $5677/7002$，点对距离从 $1316/3501$ 到 $1$，各列符号按指定接触权平衡。它所用的十张岸允许 $485$ 个层，整数对偶也给出 $5677/7002$。因此这十张岸的最优值已确定。允许任选十张岸时，这组权型的最优半径处于 $[5677/7002,587/680]$。[权型 $(6^3,5^3,4^3,3,2)/50$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

这组接触权还给出一个维数问题。要用直径为一的十一点达到半径 $7/8$，最少需要多少个平衡符号坐标？每个坐标贡献一张五元半权岸。九张遗漏证书经同权置换给出 $45$ 个必须命中的岸集合，其中六个集合各只有一张岸。其余 $45$ 张岸按三枚分子为六的标签分组，每组 $15$ 张。只含一枚六的岸归入所含标签组，含两枚六的岸归入所遗漏标签组。

只限制其中一组、开放其余所有岸时，选六张岸的 $17$ 个投影覆盖轨道均有严格整数对偶，故每组至少用七张。选七张与八张时，分别只余一个和十四个候选轨道。若至多用 $29$ 张不同的岸，可添加零宽度岸补足到 $29$ 张。扣除六张强制岸，三组大小只能是 $(7,7,9)$ 或 $(7,8,8)$。固定第一组的七岸代表，第二组选七张的十种情形全部被排除。第二组选八张的 $209$ 种情形中余九种，第三组再选八张并满足各投影后，有 $832$ 种搭配，每种都有严格小于 $7/8$ 的整数割界。因此至少要 $30$ 个坐标。

上界由一个 $30$ 坐标的有理点云达到。十一点的范数均为 $7/8$，点对距离从 $19/24$ 到 $1$。各列符号按接触权平衡，故对任意中心，各点到它的加权平均距离至少为 $7/8$，而原点达到此值。于是这组权型所需的坐标数恰为 $30$。[权型 $(6^3,5^3,4^3,3,2)/50$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

少一个坐标会损失多少半径？对同一组接触权，至多 $29$ 个坐标的最优值是 $3631/4150=7/8-1/16600$。有 $198$ 张整数对偶给出这个上界。对每张证书，保留两侧每个非空子集都满足层不等式的岸。同权标签置换产生 $34{,}389$ 个不同的许可岸集合。按上面的三组对岸数排序，再枚举组内子集，每套 $29$ 岸都包含于某个许可集合。下界由一个 $29$ 坐标的有理点云达到。十一点的范数都等于 $3631/4150$，点对距离从 $123/166$ 到 $1$，各列符号仍按接触权平衡。[权型 $(6^3,5^3,4^3,3,2)/50$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

再减去一个坐标时，最优半径降为 $2887/3300$。对 $28$ 个坐标，$303$ 张整数对偶给出 $54{,}997$ 个不同的许可岸集合，每种选择都受这个上界约束。只用 $26$ 个坐标也能达到它。有理十一点的范数均为 $2887/3300$，点对距离从 $8/11$ 到 $1$。加一列或两列零，便能在 $27$ 和 $28$ 坐标中实现同一半径。[权型 $(6^3,5^3,4^3,3,2)/50$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

到 $25$ 个坐标时，最优半径又下降 $1/3300$。这次 $204$ 张整数对偶产生 $36{,}457$ 个许可岸集合，覆盖全部 $25$ 岸选择，得 $R_{25}\le481/550$。达到此界的有理十一点只用 $24$ 个坐标，逐列符号平衡，点对距离从 $8/11$ 到 $1$。因此 $R_{24}=R_{25}=481/550$，而 $26$ 是达到 $2887/3300$ 的最小坐标数。[权型 $(6^3,5^3,4^3,3,2)/50$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-50.md)

在 $3/25<m\le19/158$ 上，$n=14A-3D$ 满足 $25n>9D$ 和 $79n\le29D$。十一阶行列式谱与投影体积界给出 $19$ 个非空参数范围。模 $503$ 与 $509$ 各检验 $2{,}833{,}375{,}086$ 个候选，得到相同的 $2{,}537$ 个满秩行。模 $331$ 在原标签上重算秩，归一化后有 $1{,}041$ 种权型。对这些权型的全部 $545{,}457$ 个许可层，整数割证书给出的最大上界为 $440/503=7/8-1/4024$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

接下来的两段仍可用同一套层不等式处理。在 $19/158<m\le13/108$ 上，$79n>29D$ 和 $27n\le10D$ 给出 $13$ 个非空参数范围。两次枚举各检验 $2{,}617{,}883{,}448$ 个候选，得到相同的 $1{,}815$ 个满秩行。模 $331$ 在原标签上复核后，归一化得 $719$ 型。它们的 $385{,}008$ 个许可层给出的最大割界为 $443/507<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

在 $13/108<m\le23/191$ 上，$27n>10D$ 且 $191n\le71D$。行列式谱与投影体积界只留下 $(D,A)=(245,59),(191,46)$。两次枚举各检验 $138{,}297{,}096$ 个候选，只有后一组出现满秩行。四行给出四种权型，各有十张半权岸。去重后分别有 $487,488,494,495$ 个许可层，对应半径界为 $212/253,421/507,423/506,215/254$，均小于 $7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

在 $23/191<m\le10/83$ 的六个非空参数范围上，两次枚举各检验 $493{,}815{,}867$ 个候选，得到相同的 $1{,}526$ 个满秩行。模 $331$ 在原标签上复核后，最大权重为 $33/274$ 与 $10/83$ 的归一化权型分别有 $217$ 与 $400$ 种。全部 $324{,}889$ 个许可层的证书给出 $R\le443/507<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

在 $10/83<m\le7/58$ 上，$83n>31D$ 且 $29n\le11D$。行列式谱与投影体积界留下 $22$ 个非空参数范围。模 $503$ 与 $509$ 各检验 $2{,}985{,}275{,}414$ 个候选，满秩行的多重集相同。将这 $4{,}168$ 行在原标签上模 $331$ 复核并约去公因子，得到 $1{,}767$ 种权型。其中 $1{,}765$ 型的整数割证书覆盖 $935{,}451$ 个许可层，最大上界为 $114625/131069<7/8$。在权型 $(21,21,20,19,18,16,14,13,12,11,9)/174$ 的全部 $17$ 张岸上，有理层宽和整数对偶给出相同的松弛最优值 $12509/15206<7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) · [依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

余下的 $(7^2,6^3,5^3,4^2,3)/58$ 说明坐标个数为何重要。若允许全部 $44$ 张岸，松弛最优值为 $51/58>7/8$。按权重 $7,6,5,4,3$ 的次序，五元岸上的标签数只有五种可能，依次为 $(1,2,2,0,0)$、$(1,3,0,1,0)$、$(2,0,3,0,0)$、$(2,1,1,1,0)$、$(2,2,0,0,1)$。例如第一型有六种搭配，每种指定一枚权重 $7$ 的标签和两枚权重 $6$ 的标签。若某种搭配的全部岸都缺失，其余岸的整数对偶给出 $R\le26555/30798$。因此，要超过这个值，单是第一型就至少需要六张不同的岸。

对每一型，允许其余四型任取，把本型中至多选三张岸的所有选择按同权标签置换归并。$68$ 个代表覆盖 $2{,}001$ 个有标签子集，每张整数对偶均在原标签上逐层核验。结合缺失搭配的对偶，要使 $R>26555/30798$，五型的岸数分别至少为 $(6,1,0,4,1)$。每个坐标只能选择一张五元岸，故至少需要十二个坐标。于是这个权型在十维和十一维均有 $R\le26555/30798<7/8$。同一组证书表明，要达到 $R\ge7/8$，五型至少需要 $(6,4,1,6,2)$ 张岸，共十九个坐标。[权型 $(7^2,6^3,5^3,4^2,3)/58$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-58.md)

要实现全岸最优值 $51/58$，末型还须取齐三岸，因为只取两岸时 $R\le33113/37816<51/58$。五型于是至少共需二十个坐标。一组二十坐标的有理十一点云达到此界。每点范数均为 $51/58$，直径为 $1$，每列的符号对接触权平衡，所以原点是最优中心。[权型 $(7^2,6^3,5^3,4^2,3)/58$ 所需的坐标数](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/fixed-weights-58.md)

在 $7/58<m\le18/149$ 上，$29n>11D$ 且 $149n\le57D$。行列式谱与投影体积界留下六组参数。模 $503$ 与 $509$ 各检查 $961{,}864{,}569$ 个候选，得到相同的 $168$ 个满秩行。模 $331$ 在原标签上核验后，按最大权重 $25/207,43/356,18/149$ 分组，三组分别有 $2,25,141$ 型。其全部 $82{,}349$ 个许可层上的整数割证书给出 $R\le27/31=7/8-1/248$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md)

在 $18/149<m\le15/124$ 上，$149n>57D$ 且 $31n\le12D$。行列式谱与投影体积条件留下 $13$ 组非空参数范围。模 $503$ 与 $509$ 各检验 $863{,}417{,}289$ 个候选，所得 $3{,}795$ 个满秩行按重数相同。模 $331$ 在原标签上复核后，归一化得 $1{,}548$ 型，共 $818{,}883$ 个许可层。其中 $1{,}547$ 型的整数割证书给出的最大上界为 $111/127<7/8$。余型 $(29,29,28,27,25,24,23,21,13,11,10)/240$ 的 $495$ 个许可层给出 $R\le7/8$。[权型与割证书](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/cut-certificates.md) 对这一型，在全部十一张岸上重解得到整数对偶 $R\le49/64$。其中十张岸的有理十一点云取等，故 $49/64$ 是该权型在十坐标中的精确半径。[依赖十个坐标的权型](https://github.com/the-omega-institute/trureturing-experiments/blob/52dee90ed02abae052531f60bf361c75ff41e41c/experiments/quantum-geometry/appendix-e-l1-jung-notes/coordinate-limits.md)

于是 $R>7/8$ 要求 $A/D>15/62$。若还满足 $A/D<53/219$，则 $s=62A-15D$ 与 $t=53D-219A$ 都是正整数。由 $D=219s+62t\le320$ 得 $s=t=1$，故 $D=281$。十一阶归一化行列式谱在此处从 $280$ 跳到 $282$。因此 $m=A/(2D)\ge53/438$，由 $R\le1-m$ 得 $R\le385/438$。闭球的有限交性质和紧性将上界推广到有界点云。

<a id="prob-appe-l1-jung-ten-exact"></a>

剩下的一段 $53/438\le m<1/8$ 只含有限多个权型，可以全部列出。整数 $2D\alpha_i$ 在每张入选岸上的和为 $D$。约去它们的公因子，把权重写成 $\alpha_i=w_i/(2N)$，其中 $w_1\ge\cdots\ge w_{11}$ 是互素的正整数，每张入选岸的分子和为 $N$。此时 $N$ 整除 $D$，由十一阶符号矩阵的最大行列式 $320\cdot2^{10}$ 得 $N\le320$。投影体积不等式中的 $h$ 只依赖权重之比，左端的 $D$ 因而可以换成 $N$。每枚标签都在某张岸上，岸上其余四枚的分子和至多为 $w_1+w_2+w_3+w_4$，故 $w_i\ge N-(w_1+w_2+w_3+w_4)$。对每个 $N\le320$ 列出满足这些条件的整数组，再要求分子和为 $N$ 的五元岸行与全一行的秩为十一，这一段恰好留下 $54{,}152$ 种权型，其中 $N$ 最大为 $270$。

其中 $54{,}150$ 型各有一张对全部岸有效的整数割证书，给出 $R\le7/8$。另外两型 $(8^2,7^3,6^2,5^2,4,3)/66$ 与 $(11^2,10,9^2,8^2,7^2,5^2)/90$ 的证书要用到坐标数。一张整数对偶只对它的层不等式成立的那些岸有效，所以要超过 $7/8$，十个坐标必须至少选中一张使它失效的岸。把有限张对偶连同它们在同权标签置换下的像放在一起，没有十张岸能同时击中所有这样的失效集合。故这两型在十维也有 $R\le7/8$。

**定理（计算机辅助的证明：手工归约，加上由互不共用代码的程序以精确整数算术核对的有限证书；归约引用了十一阶符号矩阵的最大行列式 $320\cdot2^{10}$）。** 十维的精确值为

$$
J(\ell_1^{10})=\frac78 .
$$

论证分三支。设直径至多为 $1$ 的有限点云的半径 $R>7/8$。每枚标签的权重至多为 $1-R<1/8$，每个符号组的权重为 $1/2$，因此每组至少有五枚标签，接触标签为十枚或十一枚。

第一支是十枚标签，每列恰好五正五负。记 $c_{ij}$ 为标签 $i,j$ 异号的坐标数，$\Delta_{ij}=1-\|y_i-y_j\|_1\ge0$，$h_U$ 为层 $U$ 的宽度，$b=|U|\le5$。每列的符号在十枚标签上和为零，所以第 $k$ 列的符号二次型满足 $-\sum_{i<j}s_{i,k}s_{j,k}\|y_i-y_j\|_1=\sum_U h_U\bigl(\sum_{i\in U}s_{i,k}\bigr)^2$。对十列求和，层 $U$ 在自己那一列贡献 $b^2h_U$，$b$ 为奇数时在其余九列各至少贡献 $h_U$。又因 $\sum_{i<j}c_{ij}=250$，得到

$$
50+\sum_{i<j}(10-2c_{ij})\Delta_{ij}\ \ge\ \sum_U h_U\bigl(b^2+9\cdot\mathbf 1_{2\nmid b}\bigr).
$$

若所有 $c_{ij}\ge4$，左侧至多为 $50+2\sum_{i<j}\Delta_{ij}=140-2\sum_U h_U\,b(10-b)$。再加上 $\tfrac45$ 倍的 $\sum_U h_U\,b(10-b)\le45$，每个 $h_U$ 的系数都至少为 $\tfrac{104}5b$，而 $\sum_U h_U b=10R$，于是 $208R\le176$，即 $R\le11/13$。若某对标签至多在三列异号，其余各列都把它们放在同侧。异号列不足三列时，可添上任意分开这一对的五五分割，补足三个。这样的三个分割在其余八枚标签的置换下有 $57$ 种带次序的位置，每种各有一张整数对偶，允许同侧的全部 $56$ 个分割，都给出 $R\le0.8477$。

第二支是十一枚标签，其中一枚不在任何入选岸上。它在每列都属于六枚标签的一侧。删去它，余下十枚在每列五正五负，等权仍使符号平衡，各点的范数仍为 $R$，故回到第一支。

第三支是入选岸覆盖全部十一枚标签。上述列举从 $m=1/11$ 重做一遍，$m<53/438$ 的部分得到 $15{,}781$ 型，其中四型满足 $m\le3/28$，其余各段的型数与前文逐段相同。连同最后一段，共 $69{,}933$ 型。其中 $69{,}918$ 型由对全部岸有效的对偶直接排除，其余十五型用到坐标至多十个这一限制，都得到 $R\le7/8$。

三支都与 $R>7/8$ 矛盾，所以有限点云的半径至多为 $7/8$，紧性把它推广到有界点云。把 Sylvester 点云补零嵌入十维，得到相反的不等式。

于是 $d=7,8,9,10$ 时 $J(\ell_1^d)$ 都等于 $7/8$。在 $d=11$，十二阶 Hadamard 矩阵使一般上界 $d/(d+1)$ 取等，常数升到 $11/12$。把 $q=7/8$ 代入弦图延拓，十维弦图重构的边残差界降为 $q/(1-q)=7$，与八维和九维相同。这个残差界与十维的精确值依赖同一个计算机辅助的证明，已冻结的十维界仍为 $25/28$ 与 $25/3$。

## E.8.1.19.6 十二维与十三维的精确值 {#sec-appe-l1-jung-twelve-thirteen}

把十一维的 Hadamard 点云补零放进更高维，半径与直径之比仍是 $11/12$。再多一两个坐标，这个比能否变大？在十二维和十三维都不能。

**精确值（`手工推导`）。** 有

$$
J(\ell_1^{11})=J(\ell_1^{12})=J(\ell_1^{13})=\frac{11}{12}.
$$

更一般地，对每个整数 $k\ge2$，$J(\ell_1^{4k+1})\le1-\frac1{4k}$。若存在 $4k$ 阶 Hadamard 矩阵，则 $J(\ell_1^{4k-1})=J(\ell_1^{4k})=J(\ell_1^{4k+1})=1-\frac1{4k}$。

十二维只需数标签。设直径至多为 $1$ 的有限点云的半径 $R>11/12$。E.8.1.19.1 的接触配置至多有十三枚标签，每枚的权重至多为 $1-R<1/12$。每个坐标的正负两岸权重都是 $1/2$，而任意六枚标签的权重之和小于 $1/2$，所以每岸至少有七枚。两岸合计至少十四枚，矛盾。同样的计数对每个偶数维给出 $J(\ell_1^{2h})\le1-\frac1{2h}$：若 $R>1-\frac1{2h}$，每岸至少有 $h+1$ 枚标签，合计超过上限 $2h+1$。

十三维允许十四枚标签，计数本身不再矛盾，但它迫使每个坐标都恰好分成七正七负。这时 E.8.1.19.1 的均分估计适用，取 $h=7$、$d=13$，有 $c=1+48/13=61/13\le7$，于是

$$
R\le\frac{49}{49+61/13}=\frac{637}{698}<\frac{11}{12},
$$

与 $R>11/12$ 矛盾。

一般的 $d=4k+1$ 用同样的办法。令 $h=2k+1\ge5$，则 $d=2h-1$，且 $1-\frac1{4k}=1-\frac1{2h-2}$。若 $R>1-\frac1{2h-2}$，则每枚标签的权重小于 $\frac1{2h-2}$，每岸至少有 $h$ 枚标签。标签至多 $2h$ 枚，所以每个坐标恰好均分。均分估计中 $c=1+\frac{h^2-1}{2h-1}$，而

$$
h-c=\frac{(h-1)(h-2)}{2h-1}\ge0,\qquad
(2h-3)c-h^2=\frac{2(h^2-5h+3)}{2h-1}>0,
$$

第二个不等式用到 $h\ge5$。它等价于 $\frac{h^2}{h^2+c}<1-\frac1{2h-2}$，与 $R$ 的下界矛盾。紧性把有限点云的上界推广到有界点云。低维的上界由补零得到，因为把中心投影回原来的坐标不会增大距离。反向的不等式由 $4k$ 阶 Hadamard 矩阵的点云及其补零给出。$k=3$ 时 $12$ 阶 Hadamard 矩阵存在，便得到上面的三个等式。$k=4$ 时 Sylvester 矩阵给出 $J(\ell_1^{15})=J(\ell_1^{16})=J(\ell_1^{17})=15/16$。

这些结果在文献中已有。据 Li 的引言，偶数维的上界与 Hadamard 矩阵的取等判据由 Dol'nikov 证明，两者合起来给出 $4k-1$ 维与 $4k$ 维的等式。$4k+1$ 维的上界与等式由 Li 证明，其中也包括 $k=1$ 的五维情形。[Dol'nikov，1987](https://doi.org/10.1007/BF01138311) · [Li，2026，定理 1.1 与推论 1.2](https://arxiv.org/abs/2610.14055)

把 $q=11/12$ 代入弦图延拓，十一、十二和十三维的弦图重构都有边残差界 $q/(1-q)=11$。到十四维，标签可以有十五枚，两种论证都不再够用。补零的 Hadamard 点云与 [@thm-appe-l1-jung-even] 给出

$$
\frac{11}{12}\le J(\ell_1^{14})\le Q_{7,1/10}=\frac{130299}{140630}<0.92654,
$$

这个上界还能再降。

## E.8.1.19.7 十四维与二次改进 {#sec-appe-l1-jung-fourteen}

十四维允许接触证书含十五枚标签，而每岸只需七枚。这一枚余量能换来多大的半径？记

$$
u_h=\frac{4h^2-2h-1+\sqrt{12h^2-12h+1}}{8h(h^2-1)} .
$$

**上界（`手工推导`）。** 对每个奇数 $h\ge7$，$J(\ell_1^{2h})\le1-u_h$。特别地，

$$
\frac{11}{12}\le J(\ell_1^{14})\le1-\frac{181+\sqrt{505}}{2688}<0.924304 .
$$

并且，若直径至多为 $1$ 的十四维有限点云半径超过 $11/12$，则它在 E.8.1.19.1 意义下的每个接触配置都恰有十五枚标签，每个坐标都按七比八分开，每枚标签都至少在一个坐标上落在七枚的一侧。

下界是补零的十二阶 Hadamard 点云。$u_h$ 是 $p(u)=4h(h^2-1)u^2-(4h^2-2h-1)u+(h-1)$ 的较大根。令 $u=\frac1{2h}+v$，则

$$
p(u)=4h(h^2-1)v^2+(2h-3)v-\frac1{2h}.
$$

所以 $p\bigl(\frac1{2h}\bigr)<0$，而 $p\bigl(\frac1{2h-2}\bigr)=\frac3{2(h-1)}>0$，即 $\frac1{2h}<u_h<\frac1{2h-2}$。展开得 $u_h=\frac1{2h}+\frac{\sqrt3-1}{4h^2}+O(h^{-3})$，而 $Q_{h,\kappa}$ 只在 $\frac1{2h}$ 之外赢得 $h^{-3}$ 量级。对每个奇数 $h\ge7$ 都有 $1-u_h<Q_{h,1/4}<Q_{h,1/10}$：取 $v=\frac1{2h(h^2-h-1)}+\frac1{4h^3}$，它在 $h\ge7$ 时小于 $\frac{0.85}{h^3}$，代入得 $p<0$。

设直径至多为 $1$ 的有限点云的半径 $R>1-\frac1{2h-2}$，记 $u=1-R$。每枚标签的权重至多为 $u<\frac1{2h-2}$，$h-1$ 枚的权重不足 $1/2$，所以每岸至少有 $h$ 枚。标签总数至多为 $2h+1$，只能是 $2h$ 或 $2h+1$。沿用 E.8.1.19.5 的层：$h_U$ 是层 $U$ 的宽度，每个 $U$ 都含于某个坐标的一侧，每枚标签 $i$ 满足 $\sum_{U\ni i}h_U=R$，两点距离等于恰含其中一点的各层宽度之和。

**$2h$ 枚标签。** 每个坐标都均分。记 $c_{ij}$ 为标签 $i,j$ 异号的坐标数，$\Delta_{ij}=1-\|y_i-y_j\|_1\ge0$，$b=|U|\le h$。各坐标的符号二次型相加，层 $U$ 在自己的坐标上贡献 $b^2h_U$，$b$ 为奇数时在其余 $2h-1$ 个坐标上各至少贡献 $h_U$，所以

$$
2h^2+\sum_{i<j}(2h-2c_{ij})\Delta_{ij}\ \ge\ \sum_U h_U\bigl(b^2+(2h-1)\mathbf 1_{2\nmid b}\bigr).
$$

符号向量互异，故 $c_{ij}\ge1$，又有 $\sum_{i<j}\Delta_{ij}=h(2h-1)-\sum_Uh_Ub(2h-b)$。代入后，$h_U$ 的系数除以 $b$ 等于 $b+(2h-2)(2h-b)$，$b$ 为奇数时再加 $\frac{2h-1}b$，它在 $b=h$ 处最小：$b$ 每减一，前两项增加 $2h-3$，而奇数项在 $b=h$ 处只有 $\frac{2h-1}h<2$，且随 $b$ 减小而增大。这里用到 $h$ 为奇数。由 $\sum_Uh_Ub=2hR$ 得

$$
R\le\frac{h(2h^2-2h+1)}{(2h-1)(h^2+1)} .
$$

右侧小于 $1-\frac1{2h-2}$，因为这等价于 $h^2-6h+3>0$。于是这种情形不会发生。$h=7$ 时右侧为 $\frac{119}{130}<\frac{11}{12}$。

**$2h+1$ 枚标签。** 每个坐标有一岸恰含 $h$ 枚标签，记为 $S$，其补集含 $h+1$ 枚。若某枚标签不在任何坐标的 $S$ 中，删去它，余下 $2h$ 枚在每个坐标上均分，符号向量仍互异，范数仍为 $R$，回到上一种情形。所以可设这些 $S$ 覆盖全部标签。

由 $hu\ge\frac12$ 得 $\lambda=hu-\frac12\ge0$。若 $\lambda=0$，则每个 $S$ 中的权重都等于 $u$，覆盖性使所有权重都等于 $u=\frac1{2h}$，总和便不是 $1$。故 $\lambda>0$。令 $e_i=(u-\alpha_i)/\lambda\ge0$。每个 $S$ 上 $\sum_{i\in S}e_i=1$，由覆盖性 $e_i\le1$。总和为

$$
E=\sum_ie_i=\frac{(2h+1)u-1}{hu-\frac12},
$$

而 $u\le\frac1{2h-2}$ 等价于 $E\ge3$。再令 $f_i=1-e_i\in[0,1]$，对标签集 $U$ 记 $e(U)$ 与 $f(U)$ 为相应的和，于是 $e(U)+f(U)=|U|$。

含标签 $i,j$ 两者的层总宽为 $R-\frac12\|y_i-y_j\|_1\ge R-\frac12$。以 $f_j\ge0$ 加权求和，

$$
\sum_Uh_U|U|f(U)\ \ge\ (2h+1-E)\bigl((2h+1)R-h\bigr).
$$

另一方面，取

$$
a=h-\frac{h+2-E}{hE-2h-1},\qquad c=\frac{(h-1)(h+2-E)}{hE-2h-1},
$$

则每层都满足 $|U|f(U)\le a f(U)+c\,e(U)$。理由如下。在 $S$ 上 $(f,e)=(h-1,1)$，在其补集上 $(f,e)=(h+2-E,E-1)$，直接代入可知两处都取等。由补集上 $f\ge0$ 得 $E\le h+2$，由 $E\ge3$ 得 $c\ge0$ 和 $a\ge h-1\ge h+2-E$。差 $(f+e)f-af-ce$ 对 $f$ 是凸的，对 $e$ 是线性的，所以它在矩形 $0\le f\le f^*$、$0\le e\le e^*$ 上的最大值在角点取得，这里 $(f^*,e^*)$ 是上面两组值之一。四个角点的值依次为 $0$、$-ce^*$、$f^*(f^*-a)$ 和 $0$，都不为正。

对各层求和，利用 $\sum_Uh_Uf(U)=R(2h+1-E)$ 和 $\sum_Uh_Ue(U)=RE$，再把 $S$ 与其补集处的两个等式相加，得到

$$
(2h+1-E)\bigl((2h+1)R-h\bigr)\le R\bigl[h(h-1)+(h+1)(h+2-E)\bigr],
$$

即 $R(2h^2+2h-1-hE)\le h(2h+1-E)$。代入 $E$ 与 $R=1-u$ 并乘以 $\lambda$，这正是 $p(u)\ge0$。因 $u>\frac1{2h}$ 而 $p\bigl(\frac1{2h}\bigr)<0$，必有 $u\ge u_h$。紧性把结论推广到有界点云。证毕。奇数条件不能去掉：$h$ 为偶数且 $2h$ 阶 Hadamard 矩阵存在时，E.8.1.19.6 给出 $J(\ell_1^{2h})=1-\frac1{2h}>1-u_h$。

只看七八分组而不计坐标个数，十五枚标签的界最多能降到哪里？在 $\ell_1^{44}$ 中有一个十五点的例子（`手工推导`）。设 $B_0,\dots,B_{10}$ 是模 $11$ 的非零平方剩余 $\{1,3,4,5,9\}$ 的十一个平移，每两个剩余类恰被其中六个分开。取十一个点对应模 $11$ 的剩余类，再取四个轻点。坐标由平移 $B_b$ 与轻点 $l$ 的搭配标记，共四十四个。$B_b$ 外的六个剩余类取值 $77$，$l$ 取值 $90$，其余八点取值 $-66$。每点的范数为 $3168$，任意两点的距离都是 $3432$。给十一个点各赋权 $2$、四个轻点各赋权 $1$，每列的符号平衡，所以任一中心到各点的加权平均距离至少为 $3168$，而原点取等。半径与直径之比恰为 $\frac{3168}{3432}=\frac{12}{13}$。每个坐标都按七比八分开，每枚标签都落在某个七枚的一侧。所以要让十四维的上界低于 $12/13$，论证必须用到坐标只有十四个。$J(\ell_1^{14})$ 是否等于 $11/12$ 未定。以上推导均未形式化，不计入 Lean 验证。
