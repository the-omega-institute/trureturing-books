# E.8.1.19 实 $\ell_1$ 的精确 Jung 常数与弦图三次间隙 {#sec-appe-l1-jung-exact-cube-gap}

给定实坐标空间 $\ell_1^d$ 中直径至多为 $1$ 的点云，容纳它所需的最小半径可以有多大？在八维和九维，精确的 Jung 常数都是 $7/8$。十维已冻结的上界为 $25/28$，接触权重与距离约束给出书面上界 $8/9$。对于半维数 $h\ge7$ 为奇数的 $2h$ 维空间，符号分割给出三次量级的半径改进。把这些半径界用于弦图重构，就能控制三角缺陷在边上留下的残差。[凸包半径与弦图重构](appendix-e-s08-s01-s15-universal-lp-hull-proj-gap.md#sec-appe-universal-lp-hull-proj-gap)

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

## E.8.1.19.5 十维的开放问题

直径限制了一个接触点能分到多少权重。把最小包围球的球心移到原点，取范数为 $R$ 的接触点 $y_i$、满足 $s_i\cdot y_i=R$ 的符号 $s_i\in\{\pm1\}^{10}$ 和正权重 $\alpha_i$，其中 $\sum_i\alpha_i=1$、$\sum_i\alpha_i s_i=0$。对每个 $j$ 都有 $R=\sum_i\alpha_i s_i\cdot(y_i-y_j)\le1-\alpha_j$。因而最大权重的可取值若有间隙，就可能一次排除一整段候选半径。

考虑含十一枚标签的极小证书。设每一坐标上人数较少的符号类都含五枚标签，并且这十个类合起来覆盖全部十一枚标签。称每个这样的五元集合为一岸。每岸的权重为 $1/2$。以全一行为首行、十个岸的指示行为其余各行，组成整数矩阵 $B$。极小性保证 $B$ 可逆，因为沿符号向量的仿射依赖调节权重，可在保持平衡的同时让一枚权重降至零。在这类证书中，最大权重超过 $3/28$ 后，第一个可取值为 $4/37$。

这个间隙能用有限计算确定。记 $D=|\det B|$。每个岸行减去全一行的 $5/11$ 倍后，范数平方为 $30/11$，由 Hadamard 不等式得 $D\le\sqrt{11}(30/11)^5<501$。Cramer 公式给出整数 $a_i=2D\alpha_i$。置 $n=14\max_i a_i-3D$、$b_i=\max_j a_j-a_i$、$K=(D+5n)/14$。每岸的 $b_i$ 和为 $K$，全体之和为 $5K-n$。覆盖性给出 $0\le b_i\le K$，至少一项为零。若最大权重严格落在两个端点之间，必有 $0<37n<D$。

计算秩之前，还可以用体积筛去一批候选。令 $S=11\sum_i b_i^2-(5K-n)^2$。在中心化的 $b$ 所定的方向上，每个中心化岸行的投影长度平方都是 $h=D^2/(11S)$，因为两者的内积为 $K-5(5K-n)/11=-D/11$。十行在这个方向上的投影长度平方和为 $10h$，在其余九个正交方向上的平方和为 $10(30/11-h)$。在这组基下对列用 Hadamard 不等式，再以九列平方范数的算术平均值的九次方估计其乘积，得

$$
D^2\le 110h\left[\frac{10}{9}\left(\frac{30}{11}-h\right)\right]^9.
$$

若 $R>8/9$，则最大权重 $m<1/9$。在 $m>3/28$ 的分支，这等价于 $0<9n<D$。总和与体积条件留下 $1{,}369{,}732{,}001$ 个非降整数候选。逐个取出五项和为 $K$ 的全部子集，将其指示行与全一行一起消元。含全一行的非零行列式绝对值至多为 $500$，故模 $503$ 可以判定满秩。满秩候选共 $96$ 个。归一化后，最大权重依次只能是 $4/37,5/46,7/64,9/82,11/100,13/118$，对应候选数分别为 $9,33,28,14,6,6$。例如，$4/37$ 的九个候选给出同一权型 $(8,8,8,8,7,7,7,6,5,5,5)/74$。三枚最轻的标签各自只出现在一个合法岸中，这三岸必须入选。从其余十八岸选七岸，得到 $31{,}824$ 个集合，其中 $11{,}784$ 个满秩。[两个低权端点的精确数表](../assets/jung-five-shore-weights.json)

这些基中哪一个能容纳半径接近 $1-m$ 的点云？给定一个基，把符号向量组成矩阵 $A$，其第 $i$ 行为 $(1,s_i)$，并将 $A^{-1}$ 的第 $i$ 列写成 $(\alpha_i,z_i)$。固定最重标签 $j$，令 $v_j=0$，对 $i\ne j$ 令 $v_i=1-s_i\cdot(y_i-y_j)\ge0$。由 $A(1-R,y_j)^T=e_j+v$ 得

$$
\sum_i\alpha_i v_i=\delta=1-m-R,\qquad y_j=z_j+\sum_i v_i z_i .
$$

设 $C=\max_i\|z_i\|_1/\min_i\alpha_i$。最重标签有 $\|z_j\|_1\le1-m+(C-1)\delta$，两枚最重标签有 $\|z_j-z_k\|_1\le1+2C\delta$。数表按这两个最大值和 $C$ 将基归类，每行给出重数及一个由十个岸构成的代表。各岸按字典序从一编号，分数写成分子与分母的整数对。若这两项估计仍容许 $\delta<1/9-m$，可令 $t$ 取 $z_j$ 或 $z_j-z_k$ 的逐坐标符号，零坐标取零。因为 $v_j=0$，$t\cdot(y_j-z_j)$ 介于 $\delta\min_{i\ne j}(t\cdot z_i)/\alpha_i$ 与相应的最大值之间。在 $4/37$ 的权型上，粗估计留下 $72$ 个基。定向估计在这 $72$ 个基上均给 $\delta\ge6/629>1/333=1/9-4/37$。

最大权重为 $5/46$ 时，三种排序权重的分子分别是 $(5,5,5,5,5,4,4,4,3,3,3)$、$(5,5,5,5,4,4,4,4,4,3,3)$ 与 $(10,10,10,9,9,8,8,7,7,7,7)$，分母依次为 $46,46,92$。第三型只有十五个合法岸，选十个所得的 $3{,}003$ 个集合中有 $384$ 个满秩。定向估计给 $\delta\ge2/299>1/414=1/9-5/46$。

前两型有更直接的几何障碍。这里记 $d=41/46-R$。把最重标签的点记为一组，最轻标签的点记为另一组。在每一坐标，按符号分别求两组的均值，用三角不等式比较跨组全距离与重标签组内的异号距离。第二型的非恒号列将四枚重标签分成三与一，两枚轻标签都在少数侧。合计跨组的八个距离及其有向误差，得到 $d\ge3/46$。第一型的五枚重标签，每列负侧或者只有一枚，或者有两枚。将重标签的同号坐标移到离零最近者，记单枚负侧的列宽之和为 $H$。同一跨组距离比较给 $3H\le115d$。三枚轻标签各需一个单枚负侧列，故十种双枚负侧中至少缺一种。对这一对，将圆整后的两两距离表示为分开两点的列宽之和，再消去其余列宽，得到 $H\ge1/4-7d/(2m)$。合并两侧即得 $d\ge15/4232$，也排除了候选半径。[两组距离的逐列估计与消元](https://github.com/the-omega-institute/trureturing-books/issues/6020#issuecomment-7357622658)

对 $m\ge7/64$ 的七种权型，同时比较一枚较轻标签 $a$ 与多枚重标签可以排除最后的点形。把一些坐标分别指派给与 $a$ 在该坐标同号的重标签 $j$。令 $t_j$ 在指派给 $j$ 的坐标取 $s_a$ 的符号，其余坐标取零。每个坐标最多使用一次。记 $v_a^{(j)}=1-s_a\cdot(y_a-y_j)$。在指派给 $j$ 的坐标中，$s_{a,k}y_{j,k}$ 超出 $s_{a,k}y_{a,k}$ 的正差之和至多为 $v_a^{(j)}/2$，因为距离减去有向内积包含每个正差的两倍。因此

$$
R\ge\sum_j t_j\cdot z_j+
\delta\sum_{j:t_j\ne0}\min_{i\ne j}
\frac{t_j\cdot z_i-\mathbf 1_{i=a}/2}{\alpha_i}.
$$

例如，权重为 $(9,9,9,8,8,7,7,7,6,6,6)/82$ 时，$5{,}184$ 个满秩基中有十八个通过重标签的定向检验，它们在等权标签置换下等价。按字典序从一编号，一个代表基的十岸编号为 $(1,2,4,6,7,8,10,11,13,16)$。取 $a=7$。第一重标签取第 $5,7$ 坐标正向、第 $10$ 坐标负向，第二、第三重标签分别取第 $9,8$ 坐标负向。代入得 $R\ge44/41-13\delta$。因 $R=73/82-\delta$，必有 $\delta\ge5/328>1/738=1/9-m$。

同一检验对七种权型均排除 $R>8/9$。其中 $(7,7,7,7,6,6,6,5,5,4,4)/64$ 有两岸由最轻标签强制入选，从其余三十岸中选八岸所得的 $5{,}852{,}925$ 个集合里，$1{,}903{,}968$ 个满秩基全都违反重标签的范数或距离条件。逐个检查时，每个坐标可选使 $s_{a,k}z_{j,k}$ 最大的同号重标签，最大值非正时留空。下载整数枚举程序，用 Node.js 加参数 `--eight-ninths` 可复算全部 $96$ 个满秩候选和九种须逐基排除的权型。[七种权型的计数与距离检验](https://github.com/the-omega-institute/trureturing-books/issues/6020#issuecomment-7358905771) · [整数枚举程序](../assets/jung-five-shore-weights.mjs)

当 $m\le3/28$ 时，十标签及漏一标签分支已有 $R\le125/142$。最小覆盖若含六个岸，记 $e=25/28-R$。组间距离夹逼要求 $30\ge383/8-(1295/4)e$ 或 $28\ge191/6-(728/3)e$。在 $R>8/9$ 时有 $0\le e<1/252$，两者均不成立。若含五个岸，对六枚饱和标签与五枚轻标签作上述跨组比较，得到 $30\ge135/4-63(25/28-R)$；四枚饱和标签与三枚最轻标签则给出 $12\ge18-56(25/28-R)$。故所有分支都排除候选半径。闭球的有限交紧性将书面上界转移到有界点云。[@thm-appe-l1-jung-bounded-ten] 中已冻结的上界为 $25/28$。[覆盖类型与饱和权重](https://github.com/the-omega-institute/trureturing-books/issues/6020#issuecomment-7356574880) · [十维书面上界的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/6020#issuecomment-7359298604)

::: {.problem #prob-appe-l1-jung-ten-exact title="确定十维 $\ell_1$ 的 Jung 常数"}
十维 Jung 常数 $J(\ell_1^{10})$ 的精确值是多少？已知

$$
\frac78\le J(\ell_1^{10})\le\frac89<\frac{25}{28}.
$$

下端点由 Sylvester 点云见证，上述权重与距离估计给出这个区间的上端点。八维和九维的精确值均为 $7/8$，在奇半维数下偶维上界为 $Q_{h,\kappa}$。弦图重构的残差上界在八维和九维为 $7$，十维的冻结界为 $25/3$，将书面半径界代入 $r/(1-r)$ 则得 $8$，相应偶维为 $Q_{h,\kappa}/(1-Q_{h,\kappa})$。
:::
