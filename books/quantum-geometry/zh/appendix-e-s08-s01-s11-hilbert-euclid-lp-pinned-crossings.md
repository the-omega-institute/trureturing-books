# E.8.1.11 Hilbert、有限维欧氏与实 $L_p$ 的钉住团越界见证 {#sec-appe-hilbert-euclid-lp-pinned-crossings}

若每个三角形的环量至多为 $1$，有没有一张有限弦图，使任何顶点势都无法把所有边的残差压到给定阈值？上一节给出了 Hilbert 重构系数的上界。本节从下方给出有限见证：Hilbert 目标可越过 $153225/100000$，每个维数 $d\ge2$ 的欧氏空间和实 $L_p[0,1]$ 中每个实指数 $p>1$ 也都有各自的严格越界见证。这些越界见证沿坐标线粘贴同一个弦图模板，使一个有限对偶流给出的严格下界在复制后的图上仍然成立。见[附录 E.8.1.10](appendix-e-s08-s01-s10-hilbert-global-sub-jung.md#sec-appe-hilbert-global-sub-jung)。

## E.8.1.11.1 从钉住团到有限词核

对简单图 $G$，写 $ij\in E(G)$ 表示 $G$ 中的邻接关系。有序三角形 $(i,j,k)$ 要求 $ij,jk,ik\in E(G)$。增益 $g$ 定义在所有有序点对上，斜对称指对所有 $i,j$ 有 $g_{ji}=-g_{ij}$。三角环量为 $g_{ij}+g_{jk}-g_{ik}$，势 $u$ 给出的边残差为 $g_{ij}+u(i)-u(j)$。

模板 $T$ 的顶点是互不相交的两类 $A\sqcup B$，其中 $A$ 是共同钉住的团，$B$ 是新顶点。对 $n\in\mathbb N$，词核含所有长度为 $n+1$ 的 $A$-词，任意两个不同词相邻。坐标线 $l$ 由一个可变坐标与其余 $n$ 个固定字母指定，所有线组成 $\mathcal L_n$。每条线上粘贴一个模板副本，把模板的 $A$ 顶点按可变坐标的字母与线上的词对应，把 $B$ 顶点保存在该线的副本内。得到的图 $G_n$ 的顶点类型为 $V_n=A^{n+1}\sqcup(\mathcal L_n\times B)$。词核中不同词之间的增益取首个不同坐标上的模板增益，词核的对角增益为零。涉及新顶点的点对沿所属坐标线取模板值，在点对不共属该线时取零。记复制的增益为 $g_n$。

以下三条增益定理共用这些模板条件。$A,B$ 均有有限枚举（Fintype），$A$ 非空，$X$ 是带实赋范空间结构的赋范交换加法群。$T$ 为 $A\sqcup B$ 上的简单弦图，$A$ 的左嵌入像是团。模板增益 $g_0:(A\sqcup B)^2\to X$ 斜对称，其在 $A$ 的所有有序点对上的范数至多为 $1$，每个有序三角形的环量范数也至多为 $1$。

取连续实线性对偶 $X^*$ 值的斜对称流 $\phi:(A\sqcup B)^2\to X^*$，在非邻接点对上取零，在 $A$ 的所有有序点对上也取零。每个 $b\in B$ 的散度 $\sum_j\phi_{bj}$ 为零。质量 $M=\frac12\sum_{i,j}\|\phi_{ij}\|$ 为正，其中对偶范数为算子范数。记 $N=\frac12\sum_{i,j}\phi_{ij}((g_0)_{ij})$，两处求和均遍及所有有序点对。

::: {.theorem #thm-appe-pinned-word-core-bound title="词核复制的有限残差下界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.pinned_word_core_reconstruction"}
在上述模板条件下，对每个 $n\in\mathbb N$，$G_n$ 是弦图，$g_n$ 斜对称，且在 $G_n$ 的每个有序三角形上环量范数至多为 $1$。对任意势 $u:V_n\to X$ 和实数 $R\ge0$，若每条有向边 $ij$ 都有 $\|(g_n)_{ij}+u(i)-u(j)\|\le R$，则

$$
\frac{N-M b_n}{M+M b_n}\le R,\qquad b_n=\sqrt{\frac{|A|-1}{n+1}},
$$

其中基数与词长在根式内按实数计算。
:::

::: {.proof #pf-appe-pinned-word-core-bound}
词核是完全图，各副本沿团粘贴，故弦性保持。含新顶点的三角形在一个副本内。对仅含词的三角形，看三个词首次出现差异的坐标。若该坐标只有两个不同字母，两项增益相消，余下一项受钉住团的边界控制。若有三个不同字母，环量来自模板的一个三角形。交换点对时增益变号。

每条坐标线上，流与残差的配对至多为 $MR$。在所有线上取平均。新顶点的势项因散度为零而消去。词核势项可以减去一个共同的枢轴势，因为总散度为零。由词核的边增益界和残差界，势与枢轴势之差的范数至多为 $1+R$。设词长为 $L=n+1$、字母数为 $s=|A|$。每个字母的出现次数在均匀词中的方差为 $L(1/s)(1-1/s)$。总散度为零，故可将次数减去期望。把线上的求和改为词上的求和，每个词对应 $L$ 条线，每条线含 $s$ 个词。结合钉住团上各散度范数之和至多为 $M$，用柯西－施瓦茨不等式将线平均中势项的绝对值控制在 $M b_n(1+R)$ 以内。因此 $N\le MR+M b_n(1+R)$。以正数 $M+M b_n$ 作除数即得结论。完整证明由 Lean 内核检查。
:::

根式修正随词长增长而趋零。这个极限给出统一上限的必要条件，也能用严格余量选出一个有限的词长。

::: {.theorem #thm-appe-pinned-uniform-cap title="统一词核残差上限的必要条件" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.pinned_ratio_le_uniform_word_core_cap"}
在上述模板条件下，设实数 $R\ge0$。若对每个 $n\in\mathbb N$ 都存在势 $u:V_n\to X$，使 $G_n$ 的每条有向边 $ij$ 满足 $\|(g_n)_{ij}+u(i)-u(j)\|\le R$，则 $N/M\le R$。
:::

::: {.proof #pf-appe-pinned-uniform-cap}
若 $R<N/M$，则 $N-MR>0$。取有限的 $n$ 使 $M b_n(1+R)<N-MR$，有限下界便严格大于 $R$，与该词长下所给势的残差上限矛盾。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-pinned-word-core-crossing title="由对偶流的严格余量得到有限越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.exists_pinned_word_core_crossing"}
在上述模板条件下，设 $R$ 为实数且 $0\le R<N/M$。则存在 $n\in\mathbb N$ 和实数 $Q>R$，使 $G_n$ 为弦图，$g_n$ 斜对称，在每个有序三角形上的环量范数至多为 $1$，并且对每个势 $u:V_n\to X$，都存在 $G_n$ 的一条有向边 $ij$ 满足 $Q<\|(g_n)_{ij}+u(i)-u(j)\|$。
:::

::: {.proof #pf-appe-pinned-word-core-crossing}
取 $n$ 使 $M b_n(1+R)<N-MR$，并取 $Q$ 为 $R$ 与有限下界的中点。若某个势在每条边上的残差范数都至多为 $Q$，则 [@thm-appe-pinned-word-core-bound] 给出的下界至多为 $Q$，与中点的选取矛盾。弦性、斜对称与环量界也由该定理得到。完整证明由 Lean 内核检查。
:::

复制还保留团树的根距。这里，图 $T$ 的团树由一棵指标树 $S$ 与团袋族 $K$ 给出。团袋覆盖所有顶点和边。若一条简单树路径的两端袋含某顶点，路径上的每个袋都含该顶点。

::: {.theorem #thm-appe-pinned-word-core-tree title="词核复制保留团树的根距" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.pinned_word_core_cliqueTree"}
设 $A,B,I$ 为类型，$T$ 是 $A\sqcup B$ 上的简单图，$S$ 是 $I$ 上的简单图，$K$ 为以 $I$ 为指标的袋族，且 $(S,K)$ 是 $T$ 的团树。设 $r\in I$ 的袋 $K(r)$ 恰为 $A$ 的左嵌入像。任取 $n\in\mathbb N$。对每条坐标线取一份 $S$ 的副本，用同一个新根 $\ast$ 代替各副本的根 $r$，得到图 $S_n$。记 $\iota_l(i)$ 为线 $l$ 的副本中指标 $i$ 的像。给 $\ast$ 配上整个词核，给其他指标配上相应模板袋在该线副本中的像，所得袋族与 $S_n$ 一起构成 $G_n$ 的团树。对每条线 $l$ 与每个 $i\in I$，有 $\operatorname{dist}_{S_n}(\ast,\iota_l(i))=\operatorname{dist}_S(r,i)$。对任意 $h\in\mathbb N$，若原树每个指标到 $r$ 的距离至多为 $h$，则新树每个指标到 $\ast$ 的距离也至多为 $h$。
:::

::: {.proof #pf-appe-pinned-word-core-tree}
词核袋覆盖所有核边，其他边由对应副本的袋覆盖。新顶点只出现在本线副本中，原树的路径性质继续成立。一个词若属于某个非根袋，其在该副本中的原像也属于模板根袋，故从该袋到新根的路径持续含有这个词。于是跨副本的路径也满足袋的交集条件。副本外的路径只能经共同的根来回，根到副本内各点的距离沿原树路径取得。每个新指标是根或某个副本的指标，故高度上界保留。完整证明由 Lean 内核检查。
:::

## E.8.1.11.2 Hilbert 目标与团星形树

对赋范交换加法群 $X$，记 $\mathcal C(X,R)$ 为如下严格越界命题。存在 $m\in\mathbb N$、$\mathrm{Fin}(m)$ 上的简单弦图 $G$、斜对称增益 $g:\mathrm{Fin}(m)^2\to X$，以及实数 $Q>R$。每个有序三角形的环量范数至多为 $1$，且对每个 $u:\mathrm{Fin}(m)\to X$，都存在 $G$ 的有向边 $ij$ 使 $Q<\|g_{ij}+u(i)-u(j)\|$。图、增益与严格余量先于势选定。

::: {.theorem #thm-appe-pinned-crossing-mono title="严格越界随阈值降低而保持" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.StrictChordalCrossing.mono"}
设 $X$ 为赋范交换加法群，$R,Q\in\mathbb R$。若 $\mathcal C(X,Q)$ 且 $R\le Q$，则 $\mathcal C(X,R)$。
:::

::: {.proof #pf-appe-pinned-crossing-mono}
沿用同一张图、增益与严格余量。原余量严格大于 $Q$，由 $R\le Q$ 可知它也严格大于 $R$。完整证明由 Lean 内核检查。
:::

对块大小函数 $s:\mathrm{Fin}(h)\to\mathbb N$，记 $H(s)$ 为坐标由 $\{(r,j):r\in\mathrm{Fin}(h),\ j\in\mathrm{Fin}(s(r))\}$ 标记的实欧氏空间，使用完整坐标空间的欧氏范数。不同块彼此正交。令 $s_3=(37,47,72)$，令 $s_{14}$ 为 $\mathrm{Fin}(14)$ 上恒取 $131072$ 的函数。两套正交单纯形模板将三角环量约束与对偶流余量化为有理数比较。

::: {.theorem #thm-appe-hilbert-pinned-three-halves title="Hilbert 残差严格越过 $3/2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.hilbert_pinned_crossing_three_halves"}
有 $\mathcal C(H(s_3),3/2)$。
:::

::: {.proof #pf-appe-hilbert-pinned-three-halves}
高度 $3$ 的证书给出斜对称增益及支撑在边上的对偶流。证书检查了钉住团上的增益界、三角形环量界、流在新顶点处的平衡、钉住团内的零流及正质量。取词长 $10^{16}$，含词长修正的对偶下界严格大于 $7503/5000$。在该数与下界之间取一个共同余量，把有限顶点重新编号为 $\mathrm{Fin}(m)$，再由 [@thm-appe-pinned-crossing-mono] 把阈值降到 $3/2$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-hilbert-pinned-153225 title="Hilbert 残差严格越过 $153225/100000$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.hilbert_pinned_crossing_153225"}
有 $\mathcal C(H(s_{14}),153225/100000)$。
:::

::: {.proof #pf-appe-hilbert-pinned-153225}
高度 $14$ 的有理证书在同样的归一化与流平衡条件下，取词长 $10^{100}$，给出严格超过 $6129/4000$ 的修正对偶下界。由于 $6129/4000=153225/100000$，在阈值与下界之间选取同一个余量即可对所有势使用有限下界。重新编号后得到所需见证。完整证明由 Lean 内核检查。
:::

高度 $2$ 的模板揭示了有限块趋大时的标量机制。写 $r=\sqrt2$、$a=\sqrt{1+2\sqrt2}$，并定义 $v_2=(3+2\sqrt2)/(2a)$。

::: {.theorem #thm-appe-pinned-height-two-minimax title="高度二单纯形的标量极小极大值" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.height_two_simplex_scalar_minimax"}
对任意实数 $z,t$，若 $0\le z$、$0\le t$、$t\le r$ 且 $z^2+t^2\le(1+r)^2$，则存在实数 $p$ 使 $\max(|p|,\sqrt{(z-p)^2+t^2})\le v_2$。此外，对每个实数 $p$ 都有 $v_2\le\max(|p|,\sqrt{(a-p)^2+r^2})$，并且 $148939/100000<v_2$。
:::

::: {.proof #pf-appe-pinned-height-two-minimax}
恒等式 $2av_2=(1+r)^2=a^2+r^2$ 给出 $r\le v_2\le a$。当 $z\le v_2$ 时取 $p=z$。当 $z>v_2$ 时，令 $b=\sqrt{(1+r)^2-t^2}$，则 $b\ge a$ 且 $z\le b$。取 $p=v_2$，由 $(z-v_2)^2+t^2\le (b-v_2)^2+t^2\le v_2^2$ 得到上界。在 $(z,t)=(a,r)$ 时，若 $|p|\ge v_2$，第一项已足够。否则 $p<v_2\le a$，第二项至少为 $\sqrt{(a-v_2)^2+r^2}=v_2$。此处取 $p=v_2$ 达到等号。最后，对 $r$ 作有理上下夹逼，并以平方比较给 $a$ 取有理上界，再在 $2av_2=3+2r$ 中比较，即得严格的有理下界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-pinned-height-two-crossing title="高度二标量值以下的有限越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.height_two_simplex_limit_crossing"}
对实数 $R$，若 $0\le R<v_2$，则存在自然数 $m\ge2$，使 $\mathcal C(H(s),R)$ 成立，其中 $s:\mathrm{Fin}(2)\to\mathbb N$ 恒取 $m$。
:::

::: {.proof #pf-appe-pinned-height-two-crossing}
由 $0\le R/v_2<1$，可取 $m\ge2$ 使 $1/m<1-(R/v_2)^2$。因此 $R<\sqrt{1-1/m}\,v_2$。等大的两个单纯形块给出归一化模板及平衡流，其配对严格大于 $R$ 乘以质量。正配对保证质量为正，于是 [@thm-appe-pinned-word-core-crossing] 给出一个有限词长及统一余量。将顶点编号为 $\mathrm{Fin}(k)$ 即得严格越界。完整证明由 Lean 内核检查。
:::

团星形树给出一个可统一选势的图类。每个非根袋都直接连到根袋，叶袋的选择只需兼顾它与根袋的公共部分。 这里使用带父映射的团树结构（CliqueTree）。袋为有限团，覆盖所有顶点与边。每个顶点有一个含它的最高袋，其他含它的袋的父袋也必须含它。节点秩是互异的自然数，沿父映射严格递减。

::: {.theorem #thm-appe-hilbert-clique-star title="团星形树的 Hilbert 重构上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.hilbert_star_of_cliques_gain_potential"}
设 $V$ 为有限类型（Finite），$I$ 为类型，$G$ 为 $V$ 上的简单图，$E$ 是带实内积空间结构的赋范交换加法群。给定 $G$ 上以 $I$ 为指标、带父映射的根式团树 $T$ 与 $r\in I$，假设 $r$ 无父节点，且每个 $i\ne r$ 的父节点为 $r$。设 $g:V^2\to E$ 斜对称，且每个有序三角形的环量范数至多为 $1$。令

$$
B=2-\frac{2-\sqrt2}{1+\sqrt{1+2\sqrt2}-\sqrt2}.
$$

则存在 $u:V\to E$，使每条有向边 $ij$ 都满足 $\|g_{ij}+u(i)-u(j)\|\le B$，并且 $B<1621/1000$。
:::

::: {.proof #pf-appe-hilbert-clique-star}
根袋用枢轴选势，使根边残差范数至多为 $1$。对分隔集非空的叶袋，每个新顶点从分隔集各点得到一组候选势，云的直径至多为 $2$。对相邻新顶点，按这条边的增益平移后，对应候选点的距离至多为 $1$。每组候选点的最小包围球半径至多为 $\sqrt2$。用加权平方距离恒等式控制两组中心之间的边残差，得到 $\sqrt{1+2\sqrt2}$。改用同一个分隔点的候选势时，这两类边的上限分别为 $2$ 和 $1$。在两种势之间插值，使通向分隔集的边和新顶点之间的边具有同一个上界 $B$。分隔集为空时，叶袋独立选枢轴。对根式中的正量作平方比较得到 $B<1621/1000$。完整证明由 Lean 内核检查。
:::

## E.8.1.11.3 固定欧氏维数中的越界

词核复制使用与模板相同的目标坐标。因而可以先在所需维数中实现模板，再用复制保留该维数中的严格余量。

::: {.theorem #thm-appe-pinned-euclidean-plane title="平面欧氏越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclideanPlane_pinned_crossing"}
有 $\mathcal C(\mathbb R^2,116557/100000)$，其中 $\mathbb R^2$ 带欧氏范数，并且 $2/\sqrt3<116557/100000$。
:::

::: {.proof #pf-appe-pinned-euclidean-plane}
平面有理模板把 $8$ 个顶点分为 $5$ 个钉住顶点与 $3$ 个新顶点。其证书检查增益范数、三角环量、流的支撑与平衡，并给出严格超过阈值乘以质量的配对。由 [@thm-appe-pinned-word-core-crossing] 得到有限见证。将 $2/\sqrt3$ 写为 $\sqrt{4/3}$ 后，通过平方比较与正阈值的大小。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-pinned-euclidean-all-dimensions title="每个维数 $d\ge2$ 的欧氏 Jung 阈值越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclidean_all_dimensions_pinned_crossing"}
对每个自然数 $d\ge2$，有 $\mathcal C(\mathbb R^d,\sqrt{2d/(d+1)})$，其中 $\mathbb R^d$ 带欧氏范数，根式中的 $d$ 按实数计算。
:::

::: {.proof #pf-appe-pinned-euclidean-all-dimensions}
$d=2$ 时，用平面见证及阈值单调性。$d\ge3$ 时，以正则单纯形作第一组点，以轴向平移后的一个面作第二组点。在实欧氏空间中用内积把向量流变为对偶流，再作斜对称化。配对保持给定值，质量至多为证书的质量上界。模板估计保证钉住团与三角形的归一化、两个新顶点的流平衡，以及配对严格大于 $\sqrt{2d/(d+1)}$ 乘以质量。因而可沿坐标线复制，得到有限严格见证。完整证明由 Lean 内核检查。
:::

单独的低维证书可以给出更高的阈值。它们实现最后一块单纯形时，只使用该维数内剩余的正交坐标。

::: {.theorem #thm-appe-pinned-euclidean-three title="三维欧氏越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclideanThree_pinned_crossing"}
有 $\mathcal C(\mathbb R^3,12408/10000)$，其中 $\mathbb R^3$ 带欧氏范数，并且 $\sqrt{3/2}<12408/10000$。
:::

::: {.proof #pf-appe-pinned-euclidean-three}
证书用 $2$ 个轴向坐标与其正交的 $1$ 维两点单纯形实现增益及对偶流。它验证归一化、支撑、平衡、正质量以及指定词长下的修正比值严格大于 $12408/10000$。有限复制给出越界，重排欧氏坐标将见证送到 $\mathbb R^3$。将正阈值平方并与 $3/2$ 比较，得到所述严格不等式。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-pinned-euclidean-eleven title="十一维欧氏越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.euclideanEleven_pinned_crossing"}
有 $\mathcal C(\mathbb R^{11},14145/10000)$，其中 $\mathbb R^{11}$ 带欧氏范数，并且 $\sqrt2<14145/10000$。
:::

::: {.proof #pf-appe-pinned-euclidean-eleven}
证书将 $7$ 维单纯形放在与 $4$ 个轴向坐标正交的子空间。归一化增益与平衡流的修正比值在指定词长下严格超过 $14145/10000$。有限复制与坐标等距重排给出 $\mathbb R^{11}$ 中的见证。比较正阈值的平方与 $2$，即得严格不等式。完整证明由 Lean 内核检查。
:::

## E.8.1.11.4 全指数实 $\ell_p$ 与 $L_p[0,1]$

对实数 $p>1$，记阈值 $
ho_p=2^{1/\min(p,p/(p-1))}$，并以 $p$ 对应的非负扩展实数指数 $\operatorname{ofReal}(p)\ge1$ 赋予有限坐标空间实 $\ell_p$ 范数。这里 $\ell_p(D)$ 的坐标类型为 $D$，$L_p[0,1]$ 是相对于限制在闭区间 $[0,1]$ 上的勒贝格测度、取实值并按几乎处处相等取商的空间。定理所用的指数证明均由各自的 $p$ 假设得到。

::: {.theorem #thm-appe-pinned-lp-signed-pair title="指数 $p\ge2$ 的带符号点对见证" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.lp_signed_pair_pinned_crossing"}
对每个实数 $p\ge2$，以该假设推出的 $\operatorname{ofReal}(p)\ge1$ 赋予坐标空间范数结构。存在类型 $D$（Lean 的 Type）及其有限枚举（Fintype），使 $\mathcal C(\ell_p(D),\rho_p)$。
:::

::: {.proof #pf-appe-pinned-lp-signed-pair}
在不相交的坐标块中取两组归一化带符号点对。在用这些点组成的模板上，以 Hölder 共轭指数给出范数化对偶泛函，并加入平衡新顶点所需的转移流。转移量在零处的一阶估计给出正余量，随后选足够多的有限接触点，使质量为正且配对与质量之比严格大于 $\rho_p$。模板满足钉住团的增益界、单位环量界与流的支撑条件。由 [@thm-appe-pinned-word-core-crossing] 选取有限词长，再把顶点编号为有限序数。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-pinned-lp-all-exponents title="每个实指数 $p>1$ 的有限坐标越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.lp_all_exponents_pinned_crossing"}
对每个实数 $p>1$，以该假设推出的 $\operatorname{ofReal}(p)\ge1$ 赋予坐标空间范数结构。存在类型 $D$（Lean 的 Type）及其有限枚举（Fintype），使 $\mathcal C(\ell_p(D),\rho_p)$。
:::

::: {.proof #pf-appe-pinned-lp-all-exponents}
$p\ge2$ 时直接用带符号点对见证，包含 $p=2$。当 $1<p<2$ 时，改用共享坐标的两组 Walsh 接触点，以共轭指数构造对偶流。先选转移参数使配对相对于质量的余量为正，再选有限的 Walsh 坐标规模，使余量在有限模板上仍严格为正。模板的完全消去序给出弦性，增益和流满足复制定理的归一化、平衡与支撑条件。因此有限复制把严格余量传给一张有限弦图。完整证明由 Lean 内核检查。
:::

把有限坐标向量实现为阶梯函数时，还需要把任意函数值势送回有限坐标。这一步由等距嵌入的压缩左逆完成。

::: {.theorem #thm-appe-pinned-lp-unit-interval title="单位区间实 $L_p$ 的严格越界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertEuclideanLpPinnedCrossings.SimpleGraph.lp_unit_interval_pinned_crossing"}
对每个实数 $p>1$，以该假设推出的 $\operatorname{ofReal}(p)\ge1$ 赋予函数空间范数结构。则 $\mathcal C(L_p[0,1],\rho_p)$ 成立。
:::

::: {.proof #pf-appe-pinned-lp-unit-interval}
取有限坐标见证。若坐标类型为空，所有增益均为零，零势便与非负阈值上的严格越界矛盾。设坐标数为 $k>0$，把区间分成 $k$ 个等长小区间，端点的零测差异无关。线性嵌入 $e$ 将坐标 $x_i$ 送为第 $i$ 格上的常值 $k^{1/p}x_i$，因而等距。令 $P$ 将每格的积分乘以 $k^{1-1/p}$。逐格对凸函数 $|x|^p$ 用 Jensen 不等式，再对坐标的 $p$ 次方求和，得到 $\|Pf\|_p\le\|f\|_p$，且 $Pe$ 为恒等映射。将增益用 $e$ 送入 $L_p[0,1]$ 保持斜对称与环量界。给定任意函数值势 $u$，对有限坐标势 $Pu$ 应用原见证，在所得边上由 $P$ 的压缩性得出同一个严格余量。完整证明由 Lean 内核检查。
:::

## E.8.1.11.5 与最优 Hilbert 系数的关系

**手工推导。** 全局可行系数必须同时适用于高度 $14$ 见证的具体欧氏目标与有限弦图。由 [@thm-appe-hilbert-pinned-153225]，存在一个固定的 $Q>153225/100000$，任何全局可行系数都必须大于 $Q$，故其下确界满足 $C_{\mathrm{Hilb}}^*\ge Q>153225/100000$。结合 [@thm-appe-hilbert-global-sub-jung] 可得

$$
\frac{153225}{100000}<C_{\mathrm{Hilb}}^*\le\frac{241361}{100000}.
$$

精确系数仍是 [@prob-appe-hilbert-global-optimal] 所问的开放问题。下一节把下界提高到 $1.5507$。

## E.8.1.11.6 允许提前断开的单纯形树

高度 $14$ 的模板里，两个新顶点只要前缀相容就相邻。让较早的新顶点提前与后来的新顶点断开，图仍是弦图，三角形却减少，对增益的约束随之放宽。

取整数 $h\ge1$、$q\ge2$，并对 $0\le s<h$ 取整数 $d_s$，满足 $s<d_s\le h$。对 $1\le r\le h$，取中心单纯形向量 $e_r(1),\dots,e_r(q)$，满足 $\langle e_r(i),e_r(j)\rangle=\delta_{ij}-1/q$，不同的 $r$ 彼此正交。钉住团由全部长为 $h$、字母取自 $\{1,\dots,q\}$ 的词 $x$ 组成。对每个长为 $s<h$ 的前缀 $y$，有一个新顶点 $b_s(y)$，与所有以 $y$ 开头的词相邻。当 $s<t$ 时，$b_s(y)$ 与 $b_t(z)$ 相邻，当且仅当 $t<d_s$ 且 $y$ 是 $z$ 的前缀。全取 $d_s=h$ 就回到不断开的情形。

给定实数 $a_s(r)$（$r>s$）与 $g_{st}(r)$（$s<t<d_s$，$r\le t$），其余位置取 $0$。沿一个词 $x$ 的各个前缀，令

$$
\begin{aligned}
g(b_s,x)&=\sum_r a_s(r)e_r(x_r),\qquad g(b_t,b_s)=\sum_r g_{st}(r)e_r(x_r),\\
g(x,x')&=-\tfrac12\sum_{r>t}a_t(r)\bigl(e_r(x_r)-e_r(x'_r)\bigr),
\end{aligned}
$$

其中 $t+1$ 是 $x,x'$ 首次不同的坐标，增益按斜对称延拓。要求

$$
\begin{aligned}
&\sum_{r>t}a_t(r)^2\le2, &&\sum_{r>t}\bigl(2a_s(r)-a_t(r)\bigr)^2\le2\quad(s<t),\\
&\sum_r\bigl(a_s(r)-a_t(r)+g_{st}(r)\bigr)^2\le1\quad(s<t<d_s), &&\sum_r\bigl(g_{st}(r)+g_{tu}(r)-g_{su}(r)\bigr)^2\le1,
\end{aligned}
$$

最后一式对两两相邻的层 $s<t<u$ 成立。再给定实数 $f_{st}(r)$（$s<t<d_s$，$r\le t$，其余位置取 $0$）与 $B_s(r)$（$1\le r\le h$），满足平衡条件 $B_s(r)=\sum_{t>s}f_{st}(r)-\sum_{u<s}f_{us}(r)$（$r\le s$）。记

$$
N=\sum_{s,r}B_s(r)a_s(r)+\sum_{s<t}\sum_r f_{st}(r)g_{st}(r),\qquad \Lambda=\sum_s\|B_s\|+\sum_{s<t}\|f_{st}\|,
$$

其中各行取欧氏范数。

**命题（手工推导，依赖冻结定理 [@thm-appe-pinned-word-core-crossing]）。** 若以上条件成立，$R\ge0$ 且 $N>R\Lambda$，则 $C_{\mathrm{Hilb}}^*>R$。

证明。先看弦性。按 $t$ 从大到小删去 $b_t$，最后删词。此时 $b_t$ 的邻点是延长它的词，以及满足 $s<t<d_s$ 的前缀顶点 $b_s$。若 $b_s,b_{s'}$ 都是这样的邻点，$s<s'$，则 $s'<t<d_s$，两者相邻。所以邻域是团。

再看环量。组合 $\sum c_{r,i}e_r(i)$ 的范数平方至多为 $\sum c_{r,i}^2$。第一组不等式给出 $\|g(x,x')\|\le1$。三角形 $b_s,x,x'$ 的环量是 $\sum_{r>t}\bigl(a_s(r)-\tfrac12a_t(r)\bigr)\bigl(e_r(x_r)-e_r(x'_r)\bigr)$，$s\le t$，由前两组控制。三角形 $b_t,b_s,x$ 与三个新顶点的三角形分别对应后两组。三个词若在同一坐标两两分开，环量为零。否则设第三个词在坐标 $t+1$ 离开，$x,x'$ 到坐标 $t'+1>t+1$ 才分开，环量为 $\tfrac12\sum_{r>t'}\bigl(a_t(r)-a_{t'}(r)\bigr)\bigl(e_r(x_r)-e_r(x'_r)\bigr)$。在 $r>t'$ 上，$a_t-a_{t'}$ 的范数至多为 $\|a_t-\tfrac12a_{t'}\|+\tfrac12\|a_{t'}\|\le\sqrt2$，所以环量范数至多为 $1$。

最后看流。对每个词 $x$，沿 $b_s\to x$ 送 $\sum_rB_s(r)e_r(x_r)$，沿 $b_t\to b_s$ 送 $\sum_rf_{st}(r)e_r(x_r)$，再对所有词取平均。在 $b_s(y)$ 处，$r\le s$ 的系数由平衡条件抵消，$r>s$ 的项由 $\sum_ie_r(i)=0$ 平均为零。故流在新顶点处散度为零，在钉住团内为零。它与增益的配对是 $(1-1/q)N$，质量至多为 $\Lambda$。取 $q$ 足够大使 $(1-1/q)N>R\Lambda$，再用 [@thm-appe-pinned-word-core-crossing]，就得到一张有限弦图与某个 $Q>R$，使每个势都有一条边的残差大于 $Q$。

下表是一份 $h=7$ 的整数证书，$(d_0,\dots,d_6)=(3,4,6,7,7,7,7)$。所有数以 $10^{-3}$ 为单位，每行按 $r$ 递增列出，$a_s$ 从 $r=s+1$ 起，$g_{st}$ 与 $f_{st}$ 从 $r=1$ 起。在 $r>s$ 时只有 $B_6(7)=534$ 非零，其余的 $B_s(r)$ 由平衡条件算出。

| 行 | 数值 | $f_{st}$ |
| :--- | :--- | :--- |
| $a_0$ | $1069,\,546,\,534,\,186,\,241,\,284,\,312$ | |
| $a_1$ | $1044,\,463,\,511,\,261,\,335,\,499$ | |
| $a_2$ | $1083,\,214,\,463,\,535,\,526$ | |
| $a_3$ | $898,\,422,\,548,\,843$ | |
| $a_4$ | $976,\,574,\,845$ | |
| $a_5$ | $1120,\,861$ | |
| $a_6$ | $1413$ | |
| $g_{01}$ | $-1844$ | $-9$ |
| $g_{02}$ | $-1740,\,-841$ | $-17,\,-7$ |
| $g_{12}$ | $-6,\,-1711$ | $0$ |
| $g_{13}$ | $-192,\,-1790,\,-719$ | $-9,\,-34,\,-11$ |
| $g_{23}$ | $-185,\,91,\,-1704$ | $0$ |
| $g_{24}$ | $-223,\,-101,\,-1832,\,-319$ | $-8,\,-3,\,-25,\,-2$ |
| $g_{25}$ | $-203,\,-92,\,-1762,\,-326,\,-605$ | $-9,\,-4,\,-30,\,-2,\,-6$ |
| $g_{34}$ | $-1,\,-224,\,113,\,-1287$ | $0$ |
| $g_{35}$ | $8,\,-221,\,146,\,-1302,\,-639$ | $0$ |
| $g_{36}$ | $-70,\,-265,\,-95,\,-1513,\,-702,\,-913$ | $-9,\,-34,\,-11,\,-84,\,-27,\,-32$ |
| $g_{45}$ | $7,\,3,\,22,\,10,\,-1602$ | $0$ |
| $g_{46}$ | $-76,\,-34,\,-255,\,-36,\,-1681,\,-898$ | $-8,\,-3,\,-25,\,-2,\,-79,\,-27$ |
| $g_{56}$ | $-82,\,-37,\,-276,\,-45,\,-57,\,-1897$ | $-9,\,-4,\,-30,\,-2,\,-6,\,-103$ |

**计算机辅助的证明。** 表中的数满足全部不等式，环量范数平方的上界最大为 $0.999126$。由 $N=1.540102$ 与 $\Lambda\le1.000998$ 得 $C_{\mathrm{Hilb}}^*>1.538$。同类的 $17$ 层证书以 $10^{-5}$ 为单位，数据较长，此处不列，它给出 $N=1.5506811309$ 与 $\Lambda\le0.999984$。因此

$$
1.5507<C_{\mathrm{Hilb}}^*\le2.41361.
$$

两份证书都由不共用代码的程序以整数算术核对。一类检查上面的系数不等式与 $N>R\Lambda$，另一类直接在词与前缀上计算三角形的环量，并核对弦性与流的平衡。从证书到有限弦图的一步由上面的命题完成，它依赖冻结的词核越界定理。
