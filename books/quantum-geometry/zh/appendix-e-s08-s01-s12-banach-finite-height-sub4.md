# E.8.1.12 有限高 Banach 重构严格低于 $4$ 与周期带渐近尖锐性 {#sec-appe-banach-finite-height-sub4}

已有结果给出有限弦图实 Banach 重构的锐常数 $4$。若指定有根团树的高度上界 $h$，每个三角形的环量范数仍以 $1$ 为界，能否把所有边的残差一致压到 $4$ 以下？可以。沿根路径数祖先出生组，可以得到两个随高度变化的正间隙，取较大者便给出统一的严格上界。反向用带权周期带构造有限见证，得到普适归一化间隙的单侧上界，并在周期带族内求得最优的渐近常数 $2\sqrt2$。 见[附录 E.8.1.5](appendix-e-s08-s01-s05-sharp-chordal-banach-four.md#sec-appe-sharp-chordal-banach-four)。

## E.8.1.12.1 前驱出生组的路径计数

在有根团树中，顶点的**出生袋**是在通往任一含该顶点的袋的根路径上，第一个含该顶点的袋。包含同一顶点的袋连成子树，所以这个选择与路径终点无关。出生袋相同的顶点组成一个**出生组**。沿广度优先层向后追踪前驱时，可把同一出生组的前驱合并为一个选择。若各层分别有 $n_1,\ldots,n_m$ 个候选出生组，则长度为 $k$ 的路径数至多为 $\prod_{i=1}^k n_i$。

对任意自然数列表 $n=(n_1,\ldots,n_m)$，令 $F(n)=\sum_{k=1}^m\prod_{i=1}^k n_i$，空列表的值为 $0$。若首项为 $j$、余表为 $t$，则 $F(j::t)=j(1+F(t))$。下列两个界都允许列表为空，也允许其中有零项。

::: {.theorem #thm-appe-cohort-path-three-halves title="底数为 $3/2$ 的路径计数界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/FiniteHeight/CohortPathCount.SimpleGraph.cohort_path_count_le_three_halves"}
对任意自然数列表 $n$ 及 $h\in\mathbb N$，若 $\sum_i n_i\le h$，则将 $F(n)$ 视为实数时有 $F(n)\le 2((3/2)^h-1)$。
:::

::: {.proof #pf-appe-cohort-path-three-halves}
设 $a=3/2$、$C=2$。逐项核对 $j=0,1,2,3$ 可得 $j\le a^j$，而 $j\ge3$ 时由 $j+1\le(4/3)j\le aj$ 继续归纳。对列表归纳，记 $A=a^{\sum t}\ge1$，则 $F(j::t)\le j(1+C(A-1))$。当 $j=0$ 时此项为零。当 $j=1$ 时，用 $1\le C(a-1)A$ 将它界在 $C(aA-1)$ 以内。当 $j\ge2$ 时，因 $j(C-1)\ge C$ 且 $j\le a^j$，它至多为 $C(jA-1)\le C(a^jA-1)$。空列表取等号。最后由 $\sum_i n_i\le h$ 放大指数。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-cohort-path-cube-root-three title="底数为 $\sqrt[3]{3}$ 的路径计数界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/FiniteHeight/CohortPathCount.SimpleGraph.cohort_path_count_le_cube_root_three"}
对任意自然数列表 $n$ 及 $h\in\mathbb N$，若 $\sum_i n_i\le h$，则将 $F(n)$ 视为实数时有 $F(n)\le 3(3^{h/3}-1)$，其中 $h/3$ 是实数指数。
:::

::: {.proof #pf-appe-cohort-path-cube-root-three}
取 $a=3^{1/3}$、$C=3$。由立方比较得 $a\ge4/3$ 和 $a^2\ge2$，且 $a^3=3$，故 $j\le a^j$ 仍由前几个整数和 $j+1\le(4/3)j$ 得到。又有 $C(a-1)\ge1$、$C\ge2$，故上一证明中的列表归纳给出 $F(n)\le C(a^{\sum_i n_i}-1)$。由 $a\ge1$ 和 $a^h=3^{h/3}$ 得到所求。完整证明由 Lean 内核检查。
:::

## E.8.1.12.2 有限高的一致残差界

设 $V$ 是有限类型，$I$ 是任意类型，$G$ 与 $T$ 分别是 $V$ 和 $I$ 上的简单图。团树 $(T,K)$ 由树 $T$ 和团袋 $K:I\to\mathcal P(V)$ 组成。袋覆盖所有顶点和边。若一条简单树路径两端的袋都含有某顶点，则路径上的每个袋都含有它。选根 $r\in I$ 与 $h\in\mathbb N$，要求对每个 $b\in I$ 有 $\operatorname{dist}_T(r,b)\le h$。以下三个高度界都假设 $G$ 为弦图，且 $(T,K)$ 为这样的团树。

目标空间 $E$ 是带实赋范空间结构的赋范交换加法群。令 $g:V\times V\to E$，对所有有序点对满足 $g(y,x)=-g(x,y)$。有序三角形 $(x,y,z)$ 指 $xy,yz,xz$ 都是边。假设每个这种三角形都满足 $\|g(x,y)+g(y,z)-g(x,z)\|\le1$。记势 $u:V\to E$ 的残差为 $R_u(x,y)=g(x,y)+u(x)-u(y)$。

::: {.theorem #thm-appe-banach-height-three-halves title="由 $3/2$ 路径计数得到的残差界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_le_sub_four_three_halves"}
在上述有限高重构假设下，存在势 $u:V\to E$，使每条有向边 $xy$ 都满足

$$
\|R_u(x,y)\|\le 4-\frac{1}{4(3/2)^h-3}.
$$
:::

::: {.proof #pf-appe-banach-height-three-halves}
在每个连通分量中，从出生袋深度最小的顶点作广度优先分层。前驱的出生袋沿祖先路径严格回退。不同前驱层的候选袋集合互不相交，总数至多为 $h$。在距离 $0,1$ 的层令计数 $F_x=0$。其余各层给每个前驱出生组选一个代表 $p$，令 $F_y$ 为这些代表的 $1+F_p$ 之和，再以该和归一化得到权重 $\omega_{yp}$。同组顶点有相同的计数，故对从 $x$ 到 $y$ 的跨层边，代表 $p$ 满足 $F_y\omega_{yp}=1+F_x$。初段乘积和给出 $F_x\le B=2((3/2)^h-1)$。见 [@thm-appe-cohort-path-three-halves]。

在一层未访问的连通区域中，前驱所在的边界是团，并有共同的锚点。把锚点的累积增益加上从锚点经前驱到顶点的两条边的增益。两条这样的路径取值之差由两个三角环量控制，故这些取值的直径至多为 $2$。以相同的前驱权重平均，得到初始势 $u_0$。跨层边可对接一个共同取值，两端各付至多 $2$，给出残差界 $4$。同层相邻两点的前驱集合因弦性而嵌套，匹配公共前驱付至多一个三角环量，余下的平均距离至多为 $2$，给出同层界 $3$。同组点的权重和前驱相同，逐项匹配只付一个三角环量，界为 $1$。根边的残差为零。

令 $\delta=1/(1+2B)$，把 $u_0(y)$ 向前驱势沿边搬运所得的加权均值移动比例 $\delta F_y/2$。共同取值的对接使该均值与 $u_0(y)$ 相距至多 $2$，所以每个顶点的位移至多为 $\delta F_y$。根边不动，同层边的两端总位移至多为 $2\delta B=1-\delta$。在深层跨层边上，来自 $x$ 出生组的代表项残差至多为 $2$，由同组界 $1$ 再加一个三角环量得到。其余项至多为 $4$。因此在后端获得的改进为 $\delta F_y\omega_{yp}=\delta(1+F_x)$，扣除前端至多 $\delta F_x$ 的位移还余 $\delta$。每条边都在某个连通分量内，可拼合各分量的势。代入 $B$ 即得所列分母。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-banach-height-cube-root-three title="由 $\sqrt[3]{3}$ 路径计数得到的残差界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_le_sub_four_cube_root_three"}
在上述有限高重构假设下，存在势 $u:V\to E$，使每条有向边 $xy$ 都满足

$$
\|R_u(x,y)\|\le 4-\frac{1}{6\cdot3^{h/3}-5},
$$

其中 $h/3$ 是实数指数。
:::

::: {.proof #pf-appe-banach-height-cube-root-three}
前一证明中的权重恒等式和边残差估计对任何统一计数上界 $B\ge0$ 都成立。由 [@thm-appe-cohort-path-cube-root-three]，可取 $B=3(3^{h/3}-1)$。把这个 $B$ 代入 $1+2B$ 得到分母 $6\cdot3^{h/3}-5$。完整证明由 Lean 内核检查。
:::

令 $a_h=1/(4(3/2)^h-3)$、$b_h=1/(6\cdot3^{h/3}-5)$。

::: {.theorem #thm-appe-banach-height-strict-four title="单个势实现严格低于 $4$ 的一致界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_strict_lt_four"}
在上述有限高重构假设下，有 $4-\max(a_h,b_h)<4$，且存在势 $u:V\to E$，使每条有向边 $xy$ 都满足 $\|R_u(x,y)\|\le4-\max(a_h,b_h)$。
:::

::: {.proof #pf-appe-banach-height-strict-four}
因 $h\ge0$，两个分母均至少为 $1$，故 $\max(a_h,b_h)>0$。当 $a_h\ge b_h$ 时，取 [@thm-appe-banach-height-three-halves] 给出的势。当 $b_h\ge a_h$ 时，取 [@thm-appe-banach-height-cube-root-three] 给出的势。等号时两种选择都满足所需的上界。完整证明由 Lean 内核检查。
:::

若每个袋从祖先继承的顶点同属一个出生组，则可在该组中选一个枢点来延伸势。此时不需要用高度计数控制各组的权重。

::: {.theorem #thm-appe-banach-height-single-cohort title="单出生组继承时的残差界 $2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_single_cohort_retention_le_two"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单图，$(T,K)$ 为 $G$ 的团树，根为 $r\in I$，其中 $T$ 是任意类型 $I$ 上的简单图。取上述赋范目标空间 $E$ 和满足上述斜对称性与三角环量界的增益 $g$。若对每个 $b\in I$ 和 $x,y\in K(b)$，只要 $x,y$ 的出生袋都异于 $b$，两者的出生袋便相同，则存在势 $u:V\to E$，使每条有向边 $xy$ 上有 $\|R_u(x,y)\|\le2$。
:::

::: {.proof #pf-appe-banach-height-single-cohort}
若袋有继承顶点，从中选枢点 $p$，按出生深度递归，令新生顶点 $y$ 取势 $u(p)+g(p,y)$。若袋没有继承顶点但非空，选袋内枢点并以零为基值。空袋无须赋值。同组边的残差是以枢点为第三点的三角环量。若枢点与端点重合，则由斜对称性知环量为零。对不同组的一条边，将它定向为从早出生的 $x$ 指向晚出生的 $y$。$x$ 和枢点 $p$ 都是 $y$ 出生袋的继承顶点，属于同组。$xy$ 的残差等于 $xp$ 的残差减去三角形 $(x,p,y)$ 的环量，因而范数至多为 $1+1=2$。逆向边的残差范数相同。完整证明由 Lean 内核检查。
:::

## E.8.1.12.3 普适系数与有限周期带见证

给定 $h\in\mathbb N$、$\theta\in\mathbb R$ 和布尔参数 $d$，记 $\mathcal O_h(\theta;d)$ 表示存在如下见证。顶点类型 $V$ 有有限枚举，$G$ 是其上的简单弦图，且有以 $r$ 为根、高度至多 $h$ 的团树 $(T,K)$。目标 $E$ 带赋范交换加法群与实赋范空间结构，并且完备。若 $d$ 为真，则还要求 $E$ 在 $\mathbb R$ 上有限维。存在满足上述斜对称性与单位三角环量界的增益 $g:V\times V\to E$，使对每个势 $u:V\to E$，都有某条有向边 $xy$ 满足 $\theta<\|R_u(x,y)\|$。定义 $C_{\mathrm{Ban}}(h)=\sup(\{0\}\cup\{\theta\in\mathbb R:\mathcal O_h(\theta;\mathrm{false})\})$。加入 $0$ 保证取上确界的集合非空。

::: {.theorem #thm-appe-banach-height-coefficient title="普适有限高系数的上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_coefficient_le"}
对每个 $h\in\mathbb N$，有 $C_{\mathrm{Ban}}(h)\le4-\max(a_h,b_h)$。
:::

::: {.proof #pf-appe-banach-height-coefficient}
对任一见证，用 [@thm-appe-banach-height-strict-four] 给出的势检验其全称量词。见证边的残差严格大于 $\theta$，同时不超过 $4-\max(a_h,b_h)$。两个分母至少为 $1$，故这个上界也盖住集合中的 $0$。取上确界即得结论。完整证明由 Lean 内核检查。
:::

带宽为 $w$、每个剩余类有 $q$ 次完整跳跃的周期带，其带权迹与总质量之比记为 $D(w,q)$。对 $w,q\in\mathbb N$，定义

$$
D(w,q)=\frac{(4w-2)q+3w-1}{w(q+1)+1-1/w}.
$$

商式中的运算都在实数中进行，沿用除以零得 $0$ 的全函数约定。以下用到的周期带都有 $w\ge1$，此时总质量为正。

::: {.theorem #thm-appe-banach-height-periodic-witness title="周期带阈值以下的有限维见证" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_periodic_band_ge_dwt"}
设 $w,q,h\in\mathbb N$，$1\le w$、$1\le q$，且 $w(q+1)\le h$。对任意实数 $\theta<D(w,q)$，命题 $\mathcal O_h(\theta;\mathrm{true})$ 成立。
:::

::: {.proof #pf-appe-banach-height-periodic-witness}
取 $R=(\theta+D(w,q))/2$。滚动团历史的有限实现以初始历史为根，每步延长一段历史，故其团树的根距离至多为 $w(q+1)$。有限链构造把重构阻碍归约为局部行不等式。完整跳跃及末跳的质量取 $1$。在每个非零剩余类上，按末端年龄对有符号次序余链加一个势差，使首跳在边约束中也可用质量 $1/w$。调大有限历史参数，使局部化误差小于 $(D(w,q)-R)/2$。若一个根归一化的链势在所有边上满足界 $R$，则可对局部化后的各行求加权和。相邻跳跃的势差逐项消去，共同起点与终点上的剩余类和为零。由此带权迹至多为总质量乘以 $R+(D(w,q)-R)/2$，与两者之比为 $D(w,q)$ 矛盾。有限链阻碍给出有限维完备目标中的增益，并对每个势给出残差至少为 $R$ 的边。由 $R>\theta$ 得到严格见证。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-banach-height-periodic-coefficient title="周期带比值给出普适系数的下界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.weighted_periodic_band_ratio_le_banach_coefficient"}
设 $w,q,h\in\mathbb N$，$1\le w$、$1\le q$，且 $w(q+1)\le h$。则 $D(w,q)\le C_{\mathrm{Ban}}(h)$。
:::

::: {.proof #pf-appe-banach-height-periodic-coefficient}
对每个 $\theta<D(w,q)$，在两者之间取一个实数 $\eta$。[@thm-appe-banach-height-periodic-witness] 给出的有限维见证也满足 $\mathcal O_h(\eta;\mathrm{false})$，故 $\theta<\eta\le C_{\mathrm{Ban}}(h)$。所有严格小于 $D(w,q)$ 的阈值都满足这个比较，推出所列闭下界。完整证明由 Lean 内核检查。
:::

## E.8.1.12.4 宽度选择与渐近范围

令 $M=w(q+1)+1-1/w$。用质量的 $4$ 倍减去迹可得 $4-D(w,q)=(2q+w+5-4/w)/M$。高度约束下，增大宽度 $w$ 会压低主要的 $2/w$ 项，却会增大约为 $w/h$ 的另一项。这两项在 $w$ 接近 $\sqrt{2h}$ 时达到平衡。

::: {.theorem #thm-appe-banach-height-gap-floor title="取整宽度给出的有限高间隙界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_gap_le_two_sqrt_two"}
设 $h\in\mathbb N$ 且 $8\le h$。令 $w=\lfloor\sqrt{2h}\rfloor$，取自然数下整，则

$$
4-C_{\mathrm{Ban}}(h)\le \frac2w+\frac{w+5}{h-w+1}.
$$

右侧各项在实数中计算。
:::

::: {.proof #pf-appe-banach-height-gap-floor}
取 $q=\lfloor h/w\rfloor-1$。因为 $h\ge8$，有 $w\ge4$ 和 $2w\le h$，故 $q\ge1$ 且 $w(q+1)\le h$。自然数除法的余数至多为 $w-1$，故 $M\ge h-w+1>0$，同时 $M\ge wq$。于是 $2q/M\le2/w$，而 $(w+5-4/w)/M\le(w+5)/(h-w+1)$。相加给出周期带的间隙上界，由 [@thm-appe-banach-height-periodic-coefficient] 传给普适系数。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-banach-height-gap-eventual title="普适归一化间隙的最终上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_gap_eventually_lt"}
对每个实数 $\varepsilon>0$，存在 $H\in\mathbb N$，使所有 $h\in\mathbb N$、$h\ge H$ 都满足

$$
\sqrt h\,(4-C_{\mathrm{Ban}}(h))<2\sqrt2+\varepsilon.
$$
:::

::: {.proof #pf-appe-banach-height-gap-eventual}
在 [@thm-appe-banach-height-gap-floor] 的取整宽度下，$w/\sqrt h\to\sqrt2$ 且 $w/h\to0$。乘以 $\sqrt h$ 后，$2/w$ 项趋于 $2/\sqrt2$，而另一项化为 $(w/\sqrt h+5/\sqrt h)/(1-w/h+1/h)$，趋于 $\sqrt2$。两项之和最终严格小于 $2\sqrt2+\varepsilon$，从而控制普适归一化间隙。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-banach-height-periodic-sharp title="周期带族内的渐近尖锐性" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.weighted_periodic_band_asymptotic_sharp"}
对每个实数 $\varepsilon>0$，存在 $H\in\mathbb N$，使每个 $h\in\mathbb N$、$h\ge H$ 同时满足下列两条。

- 对所有 $w,q\in\mathbb N$，若 $0<w$、$0<q$、$w(q+1)\le h$，则 $2\sqrt2-\varepsilon<\sqrt h\,(4-D(w,q))$。
- 存在 $w,q\in\mathbb N$，满足 $0<w$、$0<q$、$w(q+1)\le h$ 且 $\sqrt h\,(4-D(w,q))<2\sqrt2+\varepsilon$。
:::

::: {.proof #pf-appe-banach-height-periodic-sharp}
取整宽度的估计直接控制所选周期带的间隙。按 [@thm-appe-banach-height-gap-eventual] 中的极限计算，得到存在性上界。为对所有允许的带宽给出下界，令 $n=w(q+1)\le h$。若 $w\ge2$，由算术—几何平均不等式有 $2(q+1)+w\ge2\sqrt2\sqrt n$，而间隙的分子至少为 $2(q+1)+w$、分母至多为 $n+1$。函数 $t\mapsto\sqrt t/(t+1)$ 在 $t\ge1$ 上递减，故 $4-D(w,q)\ge2\sqrt2\sqrt h/(h+1)$。若 $w=1$，则 $4-D(1,q)=2$，同一弱不等式直接成立。乘以 $\sqrt h$ 得到 $2\sqrt2\,h/(h+1)$，最终严格大于 $2\sqrt2-\varepsilon$。取两侧所需高度的较大者。完整证明由 Lean 内核检查。
:::

因此，对周期带求最优时，归一化间隙趋于 $2\sqrt2$。对所有有限弦图取普适系数时，已给出的是归一化间隙的最终上界。相同尺度下的普适下界是另一项极值问题。
