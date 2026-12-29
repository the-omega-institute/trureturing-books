# S.22 例外模式下的填充时刻舍入 {#sec-appendix-s-22}

本附录给出分数界及其在[§38.48.2](ch38-s48-s02-frozen-anchors-elevator-and-renormalization.md#sec-ch38-48-2) 中的应用。

::: {.theorem #thm-ch38-one-exception-residue-loss lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionResidueLoss.single_exception_residue_loss" title="一个例外成员模式下的分数界"}
任取自然数半径，将非空覆盖的全部行排成一个顺序，并指定一个实际出现的成员模式。设其余每个模式的成员位至多变化两次。对任一可行的实数分组分数阈值 $s$，都存在可达的整数格点阈值 $p\ge s-3$。若原行偏移模四同余，同一个 $p$ 还满足 $p\ge s-1$。
:::

::: {.proof}
反射组计数后，从每行减去定向根行的共同偏移。各行所余的偏移差可分成四的倍数以及 $\{0,2\}$ 中的余数。先去掉余数，损失至多两分。再将指定计数舍入到整数，并在这一切片上优化其余区间列，损失至多再增加一分。加回共同偏移抵消最初的减法。恢复非负余数保留所得下界。原行偏移模四同余时，余数全为零。
:::

在 §38.48.2 的无墙矩形中取奇半径。设可行方向非空，$D\ge k$，每条覆盖行都可行，每个可行正集都包含一条覆盖行，且宽度 $r+1$ 时存在可达时刻。设 $s$ 是实数最优分数，$p_*$ 是格点最优分数。整数计数在实数容量箱内仍可行，所以 $0\le s-p_*\le3$。精确时刻的分子 $2(r+1)D-kr+p_*$ 是偶数。除以二、向下取整并截到非负数时，实数估计至多比最早可达时刻晚一拍。各行偏移模四同余时，$s-p_*\le1$ 保证两个时刻相等。

## 一个例外模式下的精确得分

假设指定模式在某一行与根行不同。反射根行未包含的模式计数。记反射后根行偏移的奇偶性为 $p$，反射后第 $i$ 行偏移与 $p$ 之差的一半为 $a_i$，指定模式的容量为 $c$。

求[实数最优分](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionOptima.grouped_real_optimum_one_exception)时，给每行配置高度偏移 $a_i/2$。一对行的代价由两个高度偏移之和，以及两行均与根行一致的常规模式的容量之和构成。一对行可以重复。按指定模式上与根行不同的行数是零、一或二，分别取行对代价的最小值 $L,N,R$。固定指定计数 $z$ 后，三类上界变为 $L+z,N,R-z$。在 $0\le z\le c$ 内优化得到
$$
s=p+2\min\{N,L+c,R,(L+R)/2\}
$$

求[格点最优分](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionOptima.grouped_integer_optimum_one_exception)还要求行序列出覆盖的每一行。对余数 $e\in\{0,1\}$，取高度偏移 $\lfloor(a_i-e)/2\rfloor$，以同样方式求得三个最小值 $L_e,N_e,R_e$。最大的整数阈值为
$$
p+2\max_{e\in\{0,1\}}\bigl[e+\min\{N_e,L_e+c,R_e,\lfloor(L_e+R_e)/2\rfloor\}\bigr]
$$
固定整数 $z$ 后，余下的区间问题存在整数最优解。由于 $z$ 必须是整数，公式中的平均值要向下取整。两式给出两个得分最优值。比较实际时刻时仍需满足上文的长方体与覆盖条件。

在任意自然半径 $r$，只要行序列出覆盖中的每一行，[实数阈值等价](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/RealAxisScores.real_score_iff_axis_labels)就允许直接使用一组共同的轴标签。给每条轴取 $r\bmod 2\le x_i\le r$。覆盖行 $S$ 的分数是 $\sum_{i\in S}x_i-\sum_{i\notin S}x_i$。存在一组标签使每行的分数都至少为 $s$，恰好意味着 $s$ 在分组实数盒内可行。

同一成员模式的轴在每一行符号相同，所以把这些轴标签相加，得到的组标签保留了每行的分数。反过来，把组标签平均分给该组各轴，就能恢复一组可行的轴标签。格点标签的奇偶条件和单例外行序的变化次数仍须各自核对。

若每条原行都包含至少一条保留行，只需考察由这些保留行组成的子覆盖。[生成子覆盖定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/RealGeneratingSubcover.real_scores_generating_subcover)表明，只要两边都有非空的完整行序，哪怕删行后各轴重新分组，两边的实数可行阈值集合也相同。因为轴标签非负，一条原行的得分至少与它所包含的保留行一样高。保留所有极小行就满足这个条件。

奇偶格点的最优分也保持不变。给定任意自然半径，只允许各轴标签在原区间内以二为步长取值。组标签的每个允许值都能拆到轴上：从各轴的下端点出发，把所需的整数个增量分给尚未达到上端点的轴。于是无论采用哪套分组，都可以用同一套轴标签检验整数阈值。由于每条原行都包含一条保留行，满足保留行的阈值就满足全部原行，反向由子集关系立即成立。只要两边的行序非空且列全各自的覆盖，可行的整数阈值相同，所以格点最优分相同。

假设原行序中，除了指定模式，其余每个成员模式都至多变化两次。取原覆盖的一个子覆盖，按所选位置在原行序中的先后列出保留行。将旧模式分别与子覆盖求交，即可得到全部新模式。[行序传递定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OneExceptionSubcoverOrder.retained_order_one_exception)给出，指定模式的像以外，每个新模式都至多变化两次。若该像在保留行序中仍有变化，就可以沿用它作为指定模式。若该像恒定，则所有新模式都满足这个界。此时若某条保留行与首行不同，可以取一条区分这两行的轴，指定这条轴的新模式为变化的例外模式。应用周期定理仍要求列全子覆盖，并有一个变化的指定模式。

### 奇半径下的统一周期起点

对固定行序，记覆盖中的轴数为 $k$，在奇半径 $r$ 的实数和格点最优分分别为 $s(r)$ 和 $p_*(r)$。[分数差周期定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.grouped_gap_mod_four_above)给出
$$
s(r+4)-p_*(r+4)=s(r)-p_*(r)\qquad(r\ge 32k+48,\ r\text{ 为奇数}).
$$
这里行序必须列全非空覆盖，指定的占用模式须在某一行与根行不同，其余模式的成员位至多变化两次。分别写 $r=4t+1$ 或 $r=4t+3$ 后，行对公式中的有限个线性项在充分大的 $t$ 上各自确定最小项。两个最优分数随后都按一次式变化。分数差始终介于零与三之间，因此它们在同一余数类上的斜率相同。

[计时周期定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_floor_mod_four_above)把这个周期传到无墙长方体。此时 $k$ 是双侧轴数。设可行方向非空，$D\ge k$，每条覆盖行可行，且每个可行正集都包含一条覆盖行。最早可达时刻 $T(r)$ 对每个宽度 $r+1$ 都存在。实数公式向下取整与它的差
$$
E(r)=\left\lfloor\frac{2(r+1)D-kr+s(r)}{2}\right\rfloor-T(r)
$$
满足 $E(r+4)=E(r)$，适用的奇半径仍为 $r\ge32k+48$。精确格点分子为偶数，所以 $E(r)$ 等于分数差除以二后的向下取整。$32k+48$ 是充分的统一起点。

[计时起点下界定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionCutoffLowerBound.physical_lower_bound)说明，对每个 $k\ge8$，都存在一个可达的自然数阈值长方体，使 $E(r+4)=E(r)$ 在奇半径上成立的最小自然数起点恰为 $2\lfloor k/2\rfloor-6$。它的指定占用模式恰好变化三次，其余模式各至多变化两次。

偶数维构造用一个奇数大小的轴块，使格点最优值在块的容量足够时才出现交替误差。奇数维构造加上一条所有获胜行都必须包含的轴。该轴使两个最优得分各增加 $r$，恰好抵消计时分子因轴数增加而多出的 $-r$。因此这族例子在两种维数下都给出统一起点的下界。对 $k\ge8$，最小统一起点介于 $2\lfloor k/2\rfloor-6$ 与 $32k+48$ 之间，精确值仍待确定。

### 给定候选起点的有限检验

固定双侧轴数 $k$ 和候选自然数起点 $c$。对上述范围内所有可达长方体、所有完整覆盖行序和所有奇数 $r\ge c$，都有 $E(r+4)=E(r)$，当且仅当下述有限检验全部通过。只考虑向上闭包可由自然数权重和配额表示的非空覆盖。每个覆盖行恰好列一次，至多 $4k-2$ 行。一种指定的成员模式在某行与首行不同，其余模式的成员位各至多变化两次。对每个奇数 $c\le r<32k+48$，检验 $\lfloor(s(r+4)-p_*(r+4))/2\rfloor$ 与 $\lfloor(s(r)-p_*(r))/2\rfloor$ 是否相等。[有限窗口定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FiniteOddRadiusOnset.uniform_physical_cutoff_iff_finite_window)

只保留各行的首次出现，首行、成员变化条件和两个最优得分都保留。若有 $g$ 种占用模式，普通成员位合计至多变化 $2(g-1)$ 次，联合取值至多有 $2g-1$ 种。例外成员位至多使其翻倍。因为 $g\le k$，所以至多有 $4k-2$ 行。上界 $32k+48$ 约束每次比较的起始半径，$r+4$ 可以越过上界。已证明的周期覆盖从上界开始的比较。

[极小覆盖定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/MinimalCoverCutoff.cutoff_window_minimal_rows)把有限检验缩到覆盖行两两不相包含的情形。保留各条极小行在原行序中的位置，向上闭包、实数最优分和格点最优分都不变。若有两条不同的保留行，按上面的行序传递选出变化的例外模式，再对这个子覆盖作同一检验。若只有一条极小行，行内各轴取上端点，其余轴取下端点。两种最优分都在这组格点标签上达到，分差恒为零，无需检验行序。

对剩余的反链覆盖，[排序权重判据](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SortedCoverCutoff.cutoff_window_sorted_weights)把检验缩到自然数阈值权重按不增顺序排列的情形。对每行和每种占用成员模式施加同一个轴置换，各行保留原位。每种模式包含的轴数不变，在每个位置的成员位也不变。重标轴后，配额不等式、实数可行分数集合和格点最优值都保持不变。要确定起点，仍须覆盖每种符合条件的行序和每个符合条件的奇数起始半径。

非空覆盖的向上闭包可由自然数权重 $w$ 和配额 $q$ 表示，当且仅当它等于某个可达长方体的可行正集族，且该长方体的距离至少为 $k$。构造取边距 $1$ 和 $1+w_i$、距离 $k+q$。反向以边距绝对差为权重，把有符号阈值与总差相加后除以二，再向上取整并在零处截断，得到配额。最早可达时刻的恒等式把分组比较转为计时误差的比较。[覆盖可实现性](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionCutoffLowerBound.natural_threshold_iff_reachable_cover) · [精确误差恒等式](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_gap_eq_grouped_gap)

双侧轴至多三条时，最小的自然数统一起点为零。[三轴起点定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SmallOddRadiusOnset.physical_cutoff_isLeast_iff_eq_zero)

证明保留原覆盖的分组和标签区间。每行都包含某条极小行。标签非负，所以被包含的极小行给出较低或相同的分数，核对极小行就涵盖所有行。极小行两两不可比，Sperner 定理给出至多三条。对这些行作奇偶格点舍入，最多损失一分。格点得分也是实数可行得分，因而两最优值的差在零和一之间。差的一半向下取整为零，有限判据遂给出统一起点零。

双侧轴至多四条时，最小的自然数统一起点为零。[四轴起点定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FourAxisOddRadiusOnset.physical_cutoff_through_four_axes)

四轴估计适用于所有自然半径，包括偶数半径。把分组标签改写为各轴的标签，再取所有极小行。四轴上的极小行彼此不可比，可分为至多三行的族、所有行大小相同的族，以及两种互补的混合星形。若星形由一个三元集和三个二元集组成，把三元集以外那条轴的标签定为半径，其余三个轴的共同标签从半径的一半向上舍入到格点。每类都能找到一个格点赋值，使所有极小行的得分都至少为实数最优阈值减去两分之三。标签非负，所以这条得分界涵盖所有原行。两最优值的差除以二再向下取整，结果为零。[四轴分组取整差定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FourAxisOddRadiusOnset.four_axis_floorGap_eq_zero)

下文的五轴例说明，五是奇半径下出现正分组取整差的最小轴数。正的取整差仍可以四个半径为周期。一般轴数的最小统一起点仍待确定。

## 五轴例子

行偏移余数混合时，一拍误差可以达到。取五轴、半径三、左边距全为一、右边距 $(3,4,4,6,2)$、距离 $13$。逐一核对 32 个正集可知，权重 $(2,3,3,5,1)$ 和配额八给出极小获胜行 $012,13,23,034$。按此顺序，各轴的成员位变化次数为 $(2,1,3,1,1)$。

在标签 $x$ 处，四行分数之和是 $2(x_3-x_4)\le4$，标签 $(1,2,2,3,1)$ 使四行得分都为一。若格点的四行得分均至少为一，四行就都得一分，且 $x_3=3$、$x_4=1$。行 $13$ 与 $23$ 同分推出 $x_1=x_2$。代入行 $13$ 得 $x_0=1$，再由行 $012$ 得 $x_1=x_2=2$。格点标签为奇数，因此格点最优分数至多为负一。取标签 $(1,1,1,3,1)$ 可达到负一。格点精确时刻是 $44$，实数公式向下取整给出 $45$。

[正式反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionPeriod.refutes_one_exception_odd_floor)表明，对自然阈值覆盖允许一个例外模式，就足以使奇半径下的计时取整公式失效。

[五轴周期定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionPeriod.actual_period)给出了同一个长方体在奇半径下的完整行为。写 $r=2h+1$，其中 $h\ge1$。实数最优分为 $h$。$h$ 为偶数时格点最优分为 $h-1$，$h$ 为奇数时为 $h-2$。宽度 $2h+2$ 的最早可达时刻等于实数分数代入公式后的向下取整值减去 $h\bmod 2$。所以在这族例子里，恰在 $r\equiv3\pmod4$ 时出现一拍误差。

四行得分之和为 $2(x_3-x_4)$，所以平均分至多为 $h$。取等时标签必须为 $(h,h+1,h+1,2h+1,1)$，这组标签达到实数上界。格点分数都是奇数。$h$ 为奇数时，取等会迫使某个标签取偶数 $h+1$，格点得分因此至多为 $h-2$，而 $(h,h,h,2h+1,1)$ 恰能达到。$h$ 为偶数时，$(h-1,h+1,h+1,2h+1,1)$ 达到 $h-1$。再代入精确的格点计时公式即可得到上述差值。

这个周期例留下了一个对所有五轴覆盖的比较：半径从一变为五时，分组取整差会不会改变？设覆盖的向上闭包由自然数权重和配额给出。取一个列出覆盖中全部行的顺序，允许重复。指定一个实际出现的成员模式，要求它在某一行的取值不同于首行，其余模式各至多变化两次。[五轴首个奇半径比较定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FiveAxisFirstOddComparison.refutes_first_odd_comparison_gap)表明，此时半径一和五的分组取整差相等。

证明中两处的取整差均为零。半径一的实标签盒和奇偶格点盒是同一个单点。半径五的精确证书用线性不等式把实得分上界压到一个可达格点得分加二以下。按权重排序后，唯一未被证书覆盖的极小行族在任何完整行序中，至少有两个成员模式各变化三次或更多，因而不满足行序条件。上文的有限窗口判准还包括从窗口内其他奇半径开始的比较。

## 六轴的首次比较

[六轴反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisFirstOddComparisonRefutation.refutes_first_odd_cutoff)说明，在单例外条件下，最小自然数统一起点至少为二。取自然数权重 $(9,4,4,2,2,1)$ 和配额 $13$。最低位对应轴零，极小获胜行依次是 $(3,5,62,25)$，没有遗漏。各列变化 $(2,3,2,1,1,2)$ 次。轴一给出发生变化的例外模式，轴三和轴四的模式相同。

半径一时，两个标签盒是同一个单点。半径五时，实数标签 $(5,2,2,1,1,1)$ 在每行都得二分。四行得分之和为 $2(x_0-x_5)$，至多为八，所以实数最优分为二。格点得分都是偶数。若每行至少得二分，四行便都必须恰得二分，进而推出 $x_1=x_2=2$。但单轴的格点标签为奇数。格点标签 $(5,1,1,1,1,1)$ 的最低行得分为零，因此格点最优分为零。

分组取整差由零变为一。精确计时恒等式把这个差的变化传到对应可达长方体在两个半径上的最早可达时刻偏差。所有至多为一的起点都包含这次失败的比较。

## 六轴起点至少为六

[半径五的反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisCutoffFiveRefutation.refutes_cutoff_through_five)排除了所有至多为五的自然数起点。取权重 $(7,3,3,3,1,1)$ 和配额 $9$，极小获胜行按掩码 $(3,5,14,9,49)$ 排列。轴一的模式变化三次，其余模式至多变化两次，最后两轴的模式相同。

第三行和第五行互补，任意标签向量都不能让这两行同时得正分。半径五时，实数标签 $(5,2,2,3,1,1)$ 的最低行得分为零。奇格点上的行得分均为偶数。若每行至少得零分，互补行迫使 $x_0+x_4+x_5=x_1+x_2+x_3$。其余三行分别给出 $x_1,x_2,x_3$ 都至少为 $x_4+x_5$。这三个标签是奇数，$x_4+x_5$ 是至少为二的偶数。代回等式便得到 $x_0\ge7$，超过半径五的上界。格点标签 $(3,1,1,1,1,1)$ 的最低行得分为 $-2$，因此格点最优分为 $-2$。

半径九时，权重本身就是合法格点标签，最低行得分为零。因此取整差从半径五的一降为半径九的零。有限窗口判据把这次失败的比较传到物理起点。

## 六轴的最小统一起点

在单例外模式的假设下，六个双侧轴的最小自然数统一起点恰为六。[六轴截止定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisCutoffSix.six_axis_cutoff_six)假设目标距离 $D\ge 6$ 可达，覆盖精确，并且行表包含每条覆盖行。一个占用模式沿行表变化，其余每个占用模式至多变化两次。从七开始，对每个奇数半径 $r$，若 $r$ 与 $r+4$ 各自的最早可达时刻都存在，那么在各自时刻计算的物理取整差相同。

不增权重使获胜族对前缀计数的支配关系向上封闭。取每个候选族的包含极小行，再按例外模式在两行中的出现情况比较三类行对。实数最优值由四个上界决定，格点最优值还要比较两个余类。在 $7,11,\ldots,243$ 和 $9,13,\ldots,241$ 两段上，端点证书给出了贯穿各段且达到最优值的实数上界、达到格点最优分数的余类，以及排除下一个更高格点分数的上界。这些量沿各段仿射变化，取整差在每段内保持恒定。有限窗口判据把这两段的比较延伸到所有需要的奇数半径。

## 两个例外成员模式

固定完整非空的覆盖行序，指定两个不同的占用成员模式，其余模式各至多变化两次。[半径分类定理](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionRadiusClass.gap_period)说明，若存在两分差值，出现差值的正偶半径恰为首个差值半径的正奇数倍。[首个差值半径定理](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionFirstRadius.gap_iff_odd_half_radius_and_gap_at_two)进一步证明首个半径必为二。若在半径 $2h$ 出现两分差值，按累积权重将紧行作半周配对，可得偶整数的实数最优分是 $2h$ 的倍数。因此半径二已有差值时，全部正偶差值半径恰为 $2,6,10,\ldots$。

奇半径也会出现真实的计时偏差。[六轴反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusTwoExceptionRefutation.refutes_two_exception_odd_floor)取无墙长方体的左边距全为 $1$，右边距为 $(2,2,3,3,4,4)$，粗格距离为 $14$。完整最小赢集顺序由掩码 $(29,30,45,46,52,51,56)$ 给出，最低位对应轴 $0$，各列翻转次数为 $(5,6,1,2,2,1)$。半径 $3$ 时，压缩后的格点标签限于 $1$ 或 $3$，枚举 $64$ 个向量得到最优得分 $2$。实数标签 $(1,1,2,2,3,3)$ 在七行均得 $4$，掩码 $52$ 和 $56$ 的平均得分给出上界 $4$。精确格点公式给出最早可达时刻 $48$，实数最优值代入取整公式给出 $49$。这个反例否定了允许两列例外时对所有奇半径套用实数取整公式。 对同一个长方体，[奇半径周期定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusTwoExceptionPeriod.actual_and_real_floor_at_odd_radius)给出每个奇半径 $r\ge3$ 的实数最优分数 $4r/3$，以及格点最优分数 $2(\lfloor2r/3\rfloor-\mathbf{1}_{3\mid r})$。因此实数取整时刻恰在 $r\equiv3\pmod6$ 时比最早可达时刻多一拍，其余奇半径在所述范围内两者相同。这个周期由固定的七行覆盖及三个奇余数类中的可达格点给出。
