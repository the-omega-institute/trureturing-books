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
满足 $E(r+4)=E(r)$，适用的奇半径为 $r\ge32k+48$。精确格点分子为偶数，所以 $E(r)$ 等于分数差除以二后的向下取整。直接比较这个取整差可得到更小的统一起点。

::: {.theorem #thm-s22-parity-cutoff title="按轴数奇偶性给出的统一起点" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/PhysicalCutoffByAxisParity.physical_cutoff_by_axis_parity"}
设 $k$ 是双侧轴数，目标距离 $D\ge k$ 可达，按完整行序列出精确覆盖的所有行。指定的占用成员模式发生变化，其余模式各至多变化两次。令 $C(k)=2k+2+2(k\bmod 2)$。对每个奇半径 $r\ge C(k)$，若宽度 $r+1$ 和 $r+5$ 各自的最早可达时刻都存在，则 $E(r+4)=E(r)$。
:::

[计时起点下界定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionCutoffLowerBound.physical_lower_bound)说明，对每个 $k\ge8$，都存在一个可达的自然数阈值长方体，使 $E(r+4)=E(r)$ 在奇半径上成立的最小自然数起点恰为 $2\lfloor k/2\rfloor-6$。它的指定占用模式恰好变化三次，其余模式各至多变化两次。

偶数维构造用一个奇数大小的轴块，使格点最优值在块的容量足够时才出现交替误差。奇数维构造加上一条所有获胜行都必须包含的轴。该轴使两个最优得分各增加 $r$，恰好抵消计时分子因轴数增加而多出的 $-r$。因此这族例子在两种维数下都给出统一起点的下界。这个下界并不紧：下文的[偶数轴定理](#thm-s22-sharp-even-axis-cutoff)和[奇数轴定理](#thm-s22-sharp-odd-axis-cutoff)给出的最小统一起点是 $2k-6$ 和 $2k-8$。

### 给定候选起点的有限检验

固定双侧轴数 $k$ 和候选自然数起点 $c$。对上述范围内所有可达长方体、所有完整覆盖行序和所有奇数 $r\ge c$，都有 $E(r+4)=E(r)$，当且仅当下述有限检验全部通过。只考虑向上闭包可由自然数权重和配额表示的非空覆盖。每个覆盖行恰好列一次，至多 $4k-2$ 行。一种指定的成员模式在某行与首行不同，其余模式的成员位各至多变化两次。对每个奇数 $c\le r<32k+48$，检验 $\lfloor(s(r+4)-p_*(r+4))/2\rfloor$ 与 $\lfloor(s(r)-p_*(r))/2\rfloor$ 是否相等。[有限窗口定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FiniteOddRadiusOnset.uniform_physical_cutoff_iff_finite_window)

只保留各行的首次出现，首行、成员变化条件和两个最优得分都保留。若有 $g$ 种占用模式，普通成员位合计至多变化 $2(g-1)$ 次，联合取值至多有 $2g-1$ 种。例外成员位至多使其翻倍。因为 $g\le k$，所以至多有 $4k-2$ 行。把 [@thm-s22-parity-cutoff] 给出的 $C(k)$ 代入有限窗口定理，就覆盖了从 $C(k)$ 开始的比较，故只需检验 $c\le r<C(k)$ 的奇数起始半径。每次依然比较 $r$ 和 $r+4$，后者可以越过窗口上端。

[极小覆盖定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/MinimalCoverCutoff.cutoff_window_minimal_rows)把有限检验缩到覆盖行两两不相包含的情形。保留各条极小行在原行序中的位置，向上闭包、实数最优分和格点最优分都不变。若有两条不同的保留行，按上面的行序传递选出变化的例外模式，再对这个子覆盖作同一检验。若只有一条极小行，行内各轴取上端点，其余轴取下端点。两种最优分都在这组格点标签上达到，分差恒为零，无需检验行序。

对剩余的反链覆盖，[排序权重判据](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SortedCoverCutoff.cutoff_window_sorted_weights)把检验缩到自然数阈值权重按不增顺序排列的情形。对每行和每种占用成员模式施加同一个轴置换，各行保留原位。每种模式包含的轴数不变，在每个位置的成员位也不变。重标轴后，配额不等式、实数可行分数集合和格点最优值都保持不变。要确定起点，仍须覆盖每种符合条件的行序和每个符合条件的奇数起始半径。

非空覆盖的向上闭包可由自然数权重 $w$ 和配额 $q$ 表示，当且仅当它等于某个可达长方体的可行正集族，且该长方体的距离至少为 $k$。构造取边距 $1$ 和 $1+w_i$、距离 $k+q$。反向以边距绝对差为权重，把有符号阈值与总差相加后除以二，再向上取整并在零处截断，得到配额。最早可达时刻的恒等式把分组比较转为计时误差的比较。[覆盖可实现性](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionCutoffLowerBound.natural_threshold_iff_reachable_cover) · [精确误差恒等式](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_gap_eq_grouped_gap)

双侧轴至多三条时，最小的自然数统一起点为零。[三轴起点定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SmallOddRadiusOnset.physical_cutoff_isLeast_iff_eq_zero)

证明保留原覆盖的分组和标签区间。每行都包含某条极小行。标签非负，所以被包含的极小行给出较低或相同的分数，核对极小行就涵盖所有行。极小行两两不可比，Sperner 定理给出至多三条。对这些行作奇偶格点舍入，最多损失一分。格点得分也是实数可行得分，因而两最优值的差在零和一之间。差的一半向下取整为零，有限判据遂给出统一起点零。

双侧轴至多四条时，最小的自然数统一起点为零。[四轴起点定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FourAxisOddRadiusOnset.physical_cutoff_through_four_axes)

四轴估计适用于所有自然半径，包括偶数半径。把分组标签改写为各轴的标签，再取所有极小行。四轴上的极小行彼此不可比，可分为至多三行的族、所有行大小相同的族，以及两种互补的混合星形。若星形由一个三元集和三个二元集组成，把三元集以外那条轴的标签定为半径，其余三个轴的共同标签从半径的一半向上舍入到格点。每类都能找到一个格点赋值，使所有极小行的得分都至少为实数最优阈值减去两分之三。标签非负，所以这条得分界涵盖所有原行。两最优值的差除以二再向下取整，结果为零。[四轴分组取整差定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FourAxisOddRadiusOnset.four_axis_floorGap_eq_zero)

下文的五轴例说明，五是奇半径下出现正分组取整差的最小轴数。正的取整差仍可以四个半径为周期。五轴的最小统一起点仍是零，论证在五轴例子之后。

## 五轴例子

行偏移余数混合时，一拍误差可以达到。取五轴、半径三、左边距全为一、右边距 $(3,4,4,6,2)$、距离 $13$。逐一核对 32 个正集可知，权重 $(2,3,3,5,1)$ 和配额八给出极小获胜行 $012,13,23,034$。按此顺序，各轴的成员位变化次数为 $(2,1,3,1,1)$。

在标签 $x$ 处，四行分数之和是 $2(x_3-x_4)\le4$，标签 $(1,2,2,3,1)$ 使四行得分都为一。若格点的四行得分均至少为一，四行就都得一分，且 $x_3=3$、$x_4=1$。行 $13$ 与 $23$ 同分推出 $x_1=x_2$。代入行 $13$ 得 $x_0=1$，再由行 $012$ 得 $x_1=x_2=2$。格点标签为奇数，因此格点最优分数至多为负一。取标签 $(1,1,1,3,1)$ 可达到负一。格点精确时刻是 $44$，实数公式向下取整给出 $45$。

[正式反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionPeriod.refutes_one_exception_odd_floor)表明，对自然阈值覆盖允许一个例外模式，就足以使奇半径下的计时取整公式失效。

[五轴周期定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionPeriod.actual_period)给出了同一个长方体在奇半径下的完整行为。写 $r=2h+1$，其中 $h\ge1$。实数最优分为 $h$。$h$ 为偶数时格点最优分为 $h-1$，$h$ 为奇数时为 $h-2$。宽度 $2h+2$ 的最早可达时刻等于实数分数代入公式后的向下取整值减去 $h\bmod 2$。所以在这族例子里，恰在 $r\equiv3\pmod4$ 时出现一拍误差。

四行得分之和为 $2(x_3-x_4)$，所以平均分至多为 $h$。取等时标签必须为 $(h,h+1,h+1,2h+1,1)$，这组标签达到实数上界。格点分数都是奇数。$h$ 为奇数时，取等会迫使某个标签取偶数 $h+1$，格点得分因此至多为 $h-2$，而 $(h,h,h,2h+1,1)$ 恰能达到。$h$ 为偶数时，$(h-1,h+1,h+1,2h+1,1)$ 达到 $h-1$。再代入精确的格点计时公式即可得到上述差值。

这个周期例留下了一个对所有五轴覆盖的比较：半径从一变为五时，分组取整差会不会改变？设覆盖的向上闭包由自然数权重和配额给出。取一个列出覆盖中全部行的顺序，允许重复。指定一个实际出现的成员模式，要求它在某一行的取值不同于首行，其余模式各至多变化两次。[五轴首个奇半径比较定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/FiveAxisFirstOddComparison.refutes_first_odd_comparison_gap)表明，此时半径一和五的分组取整差相等。

证明中两处的取整差均为零。半径一的实标签盒和奇偶格点盒是同一个单点。半径五的精确证书用线性不等式把实得分上界压到一个可达格点得分加二以下。按权重排序后，唯一未被证书覆盖的极小行族在任何完整行序中，至少有两个成员模式各变化三次或更多，因而不满足行序条件。上文的有限窗口判准还包括从窗口内其他奇半径开始的比较。

窗口内其余的比较也都成立，所以五轴的最小自然数统一起点是零（计算机辅助的证明，两个不共用代码的程序）。六轴的起点六经 [@thm-s22-axis-count-cutoff] 传到五轴，有限检验只剩从半径一、三、五开始的三次比较，第一次已由上面的定理给出。按轴置换归类后，五轴上可由自然数权重和配额表示的非空反链覆盖共 $118$ 个，其中 $84$ 个有符合条件的行序。对每个覆盖和 $1$ 到 $21$ 的每个奇半径，用有理数线性规划求实数最优分，穷举奇格点求格点最优分。在这 $84$ 个覆盖中，只有上面的周期例有非零的取整差，它排序后的权重是 $(5,3,3,2,1)$，取整差恰在 $r\equiv3\pmod4$ 时为一。其余 $83$ 个覆盖的取整差在这些半径上都是零。所以从半径三和半径五开始的比较也相等。行序条件不能去掉。权重 $(3,2,1,1,1)$ 和 $(3,2,2,1,1)$、配额均为五的两个覆盖没有符合条件的行序。前者就是上面证书之外的行族，取整差从半径一的零变为半径五的一。后者的取整差从半径三的一变为半径七的零。连同下文各定理，每个轴数的最小统一起点都已定出：$k\le5$ 时为零，偶数 $k\ge6$ 时为 $2k-6$，奇数 $k\ge7$ 时为 $2k-8$。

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

## 七轴统一起点的下界

[七轴的半径五反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisCutoffFiveRefutation.refutes_cutoff_through_five)也排除了所有至多为五的自然数统一起点。在上述六轴例子中加入轴零，给它权重十，并把配额提高到十九。其余轴的权重总和为十八，所以每个获胜行都必须包含轴零。去掉这一轴后，仍需达到原配额九。新轴始终出现，原来的例外模式及其变化次数也随行表保留。

给必选轴取半径上界作为标签，实数和格点的最优分数都增加一个半径。在半径五时，两个最优值分别为五和三。在半径九时，两者均为九。因此取整差仍从一降为零。有限窗口判据将这次失败传到七个双侧轴的物理统一起点。

## 七轴的最小统一起点

::: {.theorem #prob-s22-seven-axis-cutoff-six title="六是七轴的充分统一起点" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisCutoffSix.seven_axis_cutoff_six"}
考虑七个双侧轴，目标距离 $D\geq7$ 可达，覆盖精确且行表包含全部覆盖行。一个占用成员模式沿行表变化，其余占用模式至多变化两次。对每个奇数半径 $r\geq7$，若 $r$ 与 $r+4$ 各自的最早可达时刻都存在，则在各自时刻计算的物理取整差相同。
:::

结合半径五的反例，七轴的最小自然数统一起点是六。为覆盖有限窗口，把极小获胜行投影到 $g$ 个互异的普通成员模式上。设不同的投影行有 $u$ 个，将恰有一位不同的行相连后，得到 $c$ 个连通分量。完整行序至少有 $u-1$ 步改变一位或更多，也至少有 $c-1$ 步改变两位或更多。因此必要条件是 $u+c-2\leq 2g$。

证明对筛选后留下的每组行对价格直接核对 $7\to11$。在 $9,13,\ldots,273$ 和 $11,15,\ldots,275$ 的每列中，端点检查确认两端的实数最优分由同一上界达到，格点最优分由同一余数层达到。检查还在每个余数层排除下一格点分数，并确认两个最优分每步增加相同的量，且格点增量为整数。仿射插值由此给出各列恒定的取整差。有限窗口判据把这些比较推广到所有需要的奇数半径。

## 轴数与统一起点

::: {.theorem #thm-s22-axis-count-cutoff title="统一起点可向下传一轴" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/AxisCountCutoff.physical_cutoff_of_succ"}
若某个自然数是增加一条双侧轴后的统一起点，它也是原轴数的统一起点。两边都要求在完整的精确覆盖行表中，指定模式发生变化，其余模式至多变化两次。目标距离须可达且不小于双侧轴数。从该起点起，若某个奇数半径和加四后的半径都存在最早可达时刻，则在各自时刻计算的物理取整差相同。
:::

有限窗口判据把问题化到带权覆盖。给新增轴权重零，使它不出现在任何覆盖行中。它在每行的得分中都取负号。把它的标签取为最小可行值，两种最优分数都减去半径除以二的余数。格点证明还覆盖了新增轴并入既有全缺席模式的情形。于是取整差保持不变。

逐次去轴可把更高轴数的任何有效起点传到六轴。因此，六轴的半径五反例给所有至少六轴的有效起点一个共同下界六。

## 偶数轴的最小统一起点

::: {.theorem #thm-s22-sharp-even-axis-cutoff title="偶数轴的最小统一起点" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SharpEvenPhysicalCutoff.sharp_even_least_cutoff"}
若 $k\ge6$ 为偶数，最小自然数统一起点为 $2k-6$。这里沿用上述可达距离和完整精确覆盖的假设，指定的一种成员模式发生变化，其余模式各至多变化两次。对每个奇半径 $r\ge2k-6$，若两处最早可达时刻都存在，则 $E(r)=E(r+4)$。
:::

把覆盖约化为极小行，按是否包含例外模式把行分成两类。实数最优值和两层格点最优值由同样的四个斜率控制，斜率取决于普通轴在行对中的重叠。极小行互不可比，从而收紧了扣量界。在首个符合条件的奇半径 $2k-5$，若斜率次序反转，行对的扣量就必须达到极端值，与另一对行给出的界冲突。半径增加四时，选中的共同斜率给两个取整最优值带来相同的增量。这个界的最优性适用于有一个例外模式时的物理取整差 $E(r)$。

::: {.theorem #thm-s22-even-axis-cutoff-lower title="偶数轴的统一起点至少为轴数的两倍减六" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/EvenAxisCutoffLowerBound.physical_cutoff_lower_bound"}
设双侧轴数为 $k=t+4$，其中 $t\geq 2$ 为偶数。若自然数 $c$ 是统一起点，则 $c\geq 2t+2=2k-6$。这里的统一起点适用于每个可达距离 $D\geq k$，以及每份完整列出的精确覆盖，其中指定的成员模式发生变化，其余模式至多变化两次。对每个满足 $r\geq c$ 的奇数半径，若 $r$ 与 $r+4$ 都有最早可达时刻，则在各自时刻计算的物理取整差相同。
:::

把 $t$ 条轴放进共享成员模式的一组，保留四条单独的轴。五行依次含有轴 $0,1$，轴 $0,2$，轴 $1,2,3$，轴 $0,3$，以及轴 $0$ 与整组。第三行与第五行互补，所以两行分数之和恒为零。取整差在半径 $2t+1$ 为一，在半径 $2t+5$ 为零。第一处差值源于格点奇偶性：三条单独轴的标签是奇数，组内标签总和是偶数。若五行分数都非负，轴 $0$ 的标签至少为 $2t+3$，超出第一处的半径。

八轴时可取权重 $(11,5,5,5,1,1,1,1)$、配额 $15$。半径九的实数最优分是零，格点最优分是 $-2$。到半径十三，权重本身是合法格点标签，两种最优分都为零。半径九的反例排除了小于十的起点，偶数轴定理给出起点恰为十。

## 奇数轴的最小统一起点

::: {.theorem #thm-s22-sharp-odd-axis-cutoff title="奇数轴的最小统一起点" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SharpOddPhysicalCutoff.sharp_odd_least_cutoff"}
对奇数 $k\ge7$，最小自然数统一起点是 $2k-8$。沿用可达距离、完整精确覆盖以及一个成员模式变化、其余模式各至多变化两次的假设。对每个奇半径 $r\ge2k-8$，若宽度 $r+1$ 和 $r+5$ 的最早可达时刻均存在，则 $E(r+4)=E(r)$。
:::

第一个需要比较的奇半径是 $2k-7$。在这个边界，实数侧的候选项即使换序，向下取整后的值也保持不变。格点侧若发生足以改变取整值的换序，就会迫使两对同类行同时达到亏损上限，从中取出的异类行对却违反最小值条件。三个取整后的最小值因而可以由同一斜率控制，半径加四时的增量相消。降到前一个偶数轴数给出锐利下界。九轴的最小统一起点是十。这里的周期性适用于取整后的计时误差 $E$。

## 两个例外成员模式

固定完整非空的覆盖行序，指定两个不同的占用成员模式，其余模式各至多变化两次。[半径分类定理](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionRadiusClass.gap_period)说明，若存在两分差值，出现差值的正偶半径恰为首个差值半径的正奇数倍。[首个差值半径定理](lean:D5/S3/Combinatorics/Polycubes/GroupedTwoExceptionFirstRadius.gap_iff_odd_half_radius_and_gap_at_two)进一步证明首个半径必为二。若在半径 $2h$ 出现两分差值，按累积权重将紧行作半周配对，可得偶整数的实数最优分是 $2h$ 的倍数。因此半径二已有差值时，全部正偶差值半径恰为 $2,6,10,\ldots$。

奇半径也会出现真实的计时偏差。[六轴反例](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusTwoExceptionRefutation.refutes_two_exception_odd_floor)取无墙长方体的左边距全为 $1$，右边距为 $(2,2,3,3,4,4)$，粗格距离为 $14$。完整最小赢集顺序由掩码 $(29,30,45,46,52,51,56)$ 给出，最低位对应轴 $0$，各列翻转次数为 $(5,6,1,2,2,1)$。半径 $3$ 时，压缩后的格点标签限于 $1$ 或 $3$，枚举 $64$ 个向量得到最优得分 $2$。实数标签 $(1,1,2,2,3,3)$ 在七行均得 $4$，掩码 $52$ 和 $56$ 的平均得分给出上界 $4$。精确格点公式给出最早可达时刻 $48$，实数最优值代入取整公式给出 $49$。这个反例否定了允许两列例外时对所有奇半径套用实数取整公式。 对同一个长方体，[奇半径周期定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusTwoExceptionPeriod.actual_and_real_floor_at_odd_radius)给出每个奇半径 $r\ge3$ 的实数最优分数 $4r/3$，以及格点最优分数 $2(\lfloor2r/3\rfloor-\mathbf{1}_{3\mid r})$。因此实数取整时刻恰在 $r\equiv3\pmod6$ 时比最早可达时刻多一拍，其余奇半径在所述范围内两者相同。这个周期由固定的七行覆盖及三个奇余数类中的可达格点给出。

## 任意固定覆盖的奇半径周期

从半径三起，五轴例子在奇半径上的周期是四，六轴例子的周期是六。把覆盖固定后，即使让任意多个成员模式沿行序变化，取整分差也仍会重复。

::: {.theorem #thm-s22-fixed-cover-odd-floor-period title="固定覆盖的奇半径取整差最终周期" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/ArbitraryCoverOddPeriod.floor_gap_eventual_odd_period"}
固定 $k$ 个双侧轴上的非空有限覆盖和一份完整行序。存在正整数 $q$ 和自然数 $K$，使得对所有 $n\ge K$，在奇半径 $2n+1$ 与 $2(n+q)+1$ 上，实数最优分和格点最优分之差的一半向下取整后相等。
:::

对可达的无墙长方体，若目标距离至少为双侧轴数，且行序列出的是精确覆盖，[填充速率定理](lean:D5/S3/Combinatorics/Polycubes/ConvexFillRate.optimal_fill_rate)保证各个正宽度都有最早可达时刻。[精确误差恒等式](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/OddRadiusOneExceptionEventual.physical_gap_eq_grouped_gap)把每个宽度的计时误差 $E(r)$ 化为对应半径的取整分差。因此同一个 $2q$ 也是 $E(r)$ 从 $r=2K+1$ 起在奇半径上的周期。

在单位容量箱内取一组有理最优标签。清去分母并将方向加倍，可以同步平移两种标签，同时保持格点的奇偶性。实数最优分向下取整后，与格点最优分共享同一个线性上界。两者相对于该上界的整数余量在每个余数类中只能下降，最终各自稳定。此后，两种分数每次增加相同的量，取整分差便重复。结论适用于任意数目的变化成员模式。$q$ 和 $K$ 可以依赖覆盖。仅用轴数也可以给出共同的周期与起始下标。

## 固定轴数下的统一周期

设双侧轴数为 $k$，并令
$$
\begin{aligned}
N&=\max_{0\le d\le k}\left\lfloor\frac{\sqrt{(d+1)^{d+1}}}{2^d}\right\rfloor, &
Q&=\operatorname{lcm}(1,\ldots,N),\\
C&=8(k+1)Q^2, &
B&=\bigl(2(2+2k+2^k)C+1\bigr)^{k+2^k}.
\end{aligned}
$$

::: {.theorem #thm-s22-uniform-physical-odd-period title="固定轴数下的奇半径统一周期与起点" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/UniformOddRadiusPeriod.explicit_common_physical_onset"}
取可达的无墙长方体，距离 $D\ge k$，并给 $k$ 个双侧轴编号。精确覆盖的行序须完整。对每个奇半径 $r\ge 2QB+1$，宽度 $r+1$ 和 $r+2Q+1$ 的最早可达时刻均存在。在各自时刻计算的计时误差满足 $E(r+2Q)=E(r)$。
:::

::: proof
在实数最优点处，先固定已处于整数端点的标签。用参考行减去其余紧行并除以二，再按参考行的符号调整各列，得到系数为零或一的系统。行列式界 $N$ 给出公用的整化倍率 $Q$。在半径下标的每个余数类中，有界整数约束达到稳定值后，两种最优分的增量相同。[分组得分定理](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/UniformOddRadiusPeriod.explicit_common_odd_onset)给出起始下标上界 $QB$。计时恒等式把分差的比较转移到两个最早可达时刻。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-s22-previous-dimension-radius-step title="用低一维的分母界缩短步长" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/PreviousDimensionPeriod.physical_period_at_explicit_onset"}
设 $k\ge1$，记 $Q_j$ 为用 $j$ 条轴代入上式所得的 $Q$。在上述可达性、距离和完整精确覆盖条件下，对每个奇半径 $r\ge 2Q_kB+1$，在宽度 $r+1$ 和 $r+2Q_{k-1}+1$ 各自的最早可达时刻计算误差，有 $E(r+2Q_{k-1})=E(r)$。这里的 $B$ 仍取 $k$ 轴对应的界。
:::

单位箱的齐次最优顶点至少有一个标签达到端点，因此至多有 $k-1$ 个自由标签。较低维的行列式界就足以清去最优方向的分母。这先给出一个最终步长。用已知统一周期把两个半径同时推进到稳定区，再把误差等式带回原起点。七轴时 $Q_6=360{,}360$，给出步长 $720{,}720$。

若要判断给定的步长 $2p$，[有限窗口判据](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/UniformOddRadiusPeriod.physical_common_period_iff_sorted_threshold_window)只需考虑由非增自然数权重和自然数配额表示的非空极小覆盖。轴的子集恰在包含覆盖的一行时达到配额。对每个这样的覆盖，选取一份双射行序，对每个满足 $QB\le n<QB+Q$ 的下标，比较半径 $2n+1$ 和 $2(n+p)+1$ 的分组取整差。窗口中每个余数类恰出现一次。判据回答的是 $2p$ 在上述几何范围内是否为统一的最终步长。

## 六轴的最小共同周期

六轴情形可以精确判定所有共同的最终步长。决定最小步长的是三个覆盖在不同余数类中的误差。

::: {.theorem #thm-s22-exact-six-axis-period title="六轴共同最终步长的整除判据" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisExactPeriod.physicalCommonPeriod_six_iff_dvd"}
取自然数 $p$。具有下述性质的统一下标 $K$ 存在，当且仅当 $60\mid p$。对每个 $n\ge K$，考虑有六条编号双侧轴、目标距离 $D\ge6$ 可达的无墙长方体，取任一精确覆盖及其完整行序。若宽度 $2n+2$ 和 $2(n+p)+2$ 各有最早可达时刻，则在各自时刻计算的误差满足 $E(2(n+p)+1)=E(2n+1)$。
:::

::: proof
齐次单位箱的最优顶点至少有一个标签达到端点。自由标签至多五个，用 $60$ 就能清去最优方向的分母。沿两倍的整数方向平移能保持奇格点，实数最优分取整后的值与格点最优分最终有相同的增量。反过来，三个可达覆盖分别要求共同半径步长被 $6$、$8$ 和 $10$ 整除，它们的最小公倍数是 $120$。完整证明由 Lean 内核检查。
:::

实际半径步长为 $2p$，所以最小的正共同半径步长为 $120$。

::: {.theorem #thm-s22-common-shift-multiple-of-120 title="至少六轴时的必要整除条件" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/CommonPeriodAxisLift.every_common_period_above_six_dvd"}
固定轴数 $k\ge6$ 和自然数 $p$。设有统一下标 $K$，适用于每个有 $k$ 条编号双侧轴且目标距离 $D\ge k$ 可达的无墙长方体，以及任一精确覆盖的完整行序。对每个 $n\ge K$，若宽度 $2n+2$ 和 $2(n+p)+2$ 各有最早可达时刻，则在各自时刻计算的误差相等。此时半径步长 $2p$ 必须被 $120$ 整除。
:::

::: proof
加一条阈值权重为零的轴，且所有覆盖行都不包含它。在奇半径处，实数最优分和格点最优分都减少一，因此取整差不变。所以较高维的共同步长在较低维也必须有效。由六轴的精确判据，步长必须被 $120$ 整除。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-s22-six-axis-period-at-explicit-onset title="从显式起点起可用步长一百二十" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisExactPeriod.six_axis_period_at_explicit_onset"}
在同样的六轴、可达性、距离和完整精确覆盖条件下，取六轴对应的 $Q$ 和 $B$。对每个奇半径 $r\ge 2QB+1$，宽度 $r+1$ 与 $r+121$ 的最早可达时刻均存在。在这两个时刻计算的误差满足 $E(r+120)=E(r)$。
:::

::: proof
用已知的步长 $2Q$ 同时推进两个半径，直到进入步长 $120$ 已稳定的范围。推进前后的误差相同，因此等式也在原来的两个半径上成立。完整证明由 Lean 内核检查。
:::

::: {.theorem #prob-s22-least-six-axis-period-onset title="六轴步长一百二十的最小起点" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SixAxisSharpOnset.physical_step120_from_iff"}
考虑所有具有六条编号双侧轴、距离 $D\ge6$ 可达、且有完整精确覆盖行序的无墙长方体。对每个奇半径 $r\ge c$，若宽度 $r+1$ 与 $r+121$ 均有最早可达时刻，就在这两个时刻比较误差。等式 $E(r+120)=E(r)$ 统一成立，当且仅当自然数截断值 $c\ge6$。因此最小的统一奇起始半径为 $7$。
:::

::: proof
删去冗余行并按阈值权重排序后，证明核对六轴枚举中的全部 1,172 个非空极小覆盖。对使用短平移的覆盖，从不小于 $7$ 的第一个奇半径起，按余数类核对实数与格点得分的界。以半径 $r=2n+1$ 的下标 $n$ 计，这些平移长度都整除 $60$，因而得到共同半径步长 $120$。权重为 $(7,3,3,3,1,1)$、配额为 $9$ 的例子满足 $E(5)=1$、$E(125)=0$，所以半径 $5$ 处的等式不成立。完整证明由 Lean 内核检查。
:::

## 七轴的共同步长

在七轴单位箱中，可以选取一个至多有六个自由标签的最优顶点。六阶零一矩阵的行列式绝对值至多为九。这是经典最大行列式问题中的小阶界。[Browne 等的综述（2021，第 6 节）](https://arxiv.org/html/2104.06756v2#S6)给出了相应的七阶符号矩阵背景。在这里，较紧的行列式界将整化倍率降至 $\operatorname{lcm}(1,\ldots,9)=2520$。

::: {.theorem #thm-s22-seven-axis-step-5040 title="七轴从显式起点可用步长五千零四十" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisBinaryMinorPeriod.physical_step5040_at_explicit_onset"}
在上述可达性、距离 $D\ge7$ 和完整精确覆盖条件下，取原统一界中七轴对应的 $Q$ 和 $B$。对每个奇半径 $r\ge2QB+1$，在宽度 $r+1$ 和 $r+5041$ 的最早可达时刻计算的误差满足 $E(r+5040)=E(r)$。
:::

::: {.theorem #prob-s22-higher-axis-step-120 title="步长一百二十在七轴失效" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisStep120.refutes_step120"}
在 [@thm-s22-common-shift-multiple-of-120] 的七轴范围内，$120$ 无法成为共同的最终半径步长。也就是说，任取统一起点，都存在超过它的奇半径和一个可达精确覆盖，使宽度 $r+1$ 和 $r+121$ 在各自最早可达时刻的误差不同。
:::

取权重 $(7,2,2,2,2,1,1)$、配额 $9$ 的覆盖。在半径 $14h+7$ 处，达到实数最优分 $2h+1$ 会迫使权重二的标签为偶数。格点标签都是奇数，每行的七项带符号和仍是奇数，所以格点最优分至多为 $2h-1$，误差至少为 $1$。在半径 $14(h+9)+1$ 处，格点最优分为 $2(h+9)-1$，实数最优分为 $2(h+9)+1/7$，误差为零。两个半径相差 $120$，差异对每个 $h\ge1$ 都成立。[逐轴降维](lean:D5/S3/Combinatorics/Polycubes/GroupedRounding/CommonPeriodAxisLift.physical_common_period_of_succ)也排除了任意更多轴上的共同步长 $120$。

::: {.theorem #prob-s22-least-seven-axis-common-step title="七轴的最小共同步长是 5040" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisExactPeriod.physical_common_period_seven_iff"}
在同一七轴范围内，令 $p$ 为非负整数。对所有满足条件的矩形和覆盖，存在同一个起点，使每个达到该起点的奇半径 $r$ 都满足 $E(r+2p)=E(r)$，当且仅当 $2520\mid p$。两项误差分别在宽度 $r+1$ 和 $r+2p+1$ 的最早可达时刻计算。因此，最小正共同半径步长是 $5040$。
:::

上面的配额 $9$ 覆盖迫使半步长被 $7$ 整除。权重 $(8,7,6,5,4,3,2)$、配额 $18$ 的覆盖和权重 $(9,7,6,4,4,2,1)$、配额 $17$ 的覆盖，分别迫使半步长被 $8$ 和 $9$ 整除。在每种情形中，若半步长不满足对应的整除条件，重复平移就会从一个半径同余类走到误差不同的另一个同余类。再由六轴情形得到因子 $60$，合起来要求半步长被 $2520$ 整除。从 [@thm-s22-seven-axis-step-5040] 的显式起点反复应用误差等式，得到所有倍数的充分性。

::: {.theorem #prob-s22-least-seven-axis-onset title="七轴步长 5040 在半径 15 处的反例" lean="D5/S3/Combinatorics/Polycubes/GroupedRounding/SevenAxisRadiusFifteen.refutes_radius_fifteen"}
存在一个可达的无墙矩形，恰有七条编号的双侧轴，目标距离至少为七，并有列全的精确覆盖，使得 $E(5055)\ne E(15)$。两项误差分别在宽度 $5056$ 和 $16$ 的最早可达时刻计算。
:::

取权重 $(8,6,5,5,4,2,2)$、配额 $18$ 的阈值覆盖。半径 $15$ 的实数最优分是 $15/2$，奇数格点的最优分是 $5$，所以 $E(15)=1$。半径 $5055$ 的格点分数至少为 $2527$，实数最优分至多为 $5055/2$，所以 $E(5055)=0$。这排除了所有不大于 $15$ 的统一起点，因此最早可能的奇半径是 $17$。
