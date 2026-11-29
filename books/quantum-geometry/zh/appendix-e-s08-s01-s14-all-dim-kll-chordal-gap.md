# E.8.1.14 全维度弦图重构的 König–Lewis–Lin 界与严格间隙 {#sec-appe-all-dim-kll-chordal-gap}

三角形上的环量至多为 $1$ 时，一个顶点势能把有限弦图上所有边的残差压到多小？在实赋范空间中，König–Lewis–Lin（KLL）界给出一个只依赖维数的系数。二维的系数 $\frac43$ 可以由六边形范数下的有限路径幂逼近。从维数 $3$ 起，同一维数的所有范数、弦图和增益都可以扣除同一个正量。单位球为正八边形时的精确常数见[附录 E.8.1.13](appendix-e-s08-s01-s13-exact-octagon-constant.md#sec-appe-exact-octagon-constant)。

设 $V$ 是有限顶点集，$G$ 是其上的简单弦图，$x\sim_G y$ 表示相邻。设 $X$ 是有限维实赋范空间，$d=\dim_{\mathbb R}X$。称 $g:V\times V\to X$ 为容许增益，若每条有向边上 $g(y,x)=-g(x,y)$，且每个满足 $x\sim_G y$、$y\sim_G z$、$x\sim_G z$ 的有序三角形上都有 $\|g(x,y)+g(y,z)+g(z,x)\|\le1$。对顶点势 $p:V\to X$，记 $R_p(x,y)=g(x,y)+p(x)-p(y)$。KLL 系数为 $K_d=\frac{2+(d-1)\sqrt{d+2}}{d+1}$，其中算式在实数中进行。

::: {.theorem #thm-appe-kll-strict title="维数至少为三时的统一严格间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_strict_gap_all_dim_ge_three"}
对每个自然数 $d\ge3$，存在实数 $\delta>0$，使得对每个实维数为 $d$ 的赋范空间 $X$、每个有限集 $V$、其上的每个简单弦图 $G$，以及每个容许增益 $g:V\times V\to X$，均存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le K_d-\delta$。
:::

::: {.proof #pf-appe-kll-strict}
取 $\delta=10^{-75}/(\sqrt{d+2})^7$。根号内的量为正，故 $\delta>0$。[@thm-appe-kll-uniform-rate] 给出每组 $X,V,G,g$ 各自所需的顶点势。完整证明由 Lean 内核检查。
:::

## E.8.1.14.1 从球面矩到重构界

用 $I$ 表示有限指标集，$u_i$ 表示 $\mathbb R^d$ 中的欧氏单位向量，$\nu_i$ 表示非负实权重。内积 $\langle u,v\rangle=\sum_{a=0}^{d-1}u_a v_a$ 只用于这些球面坐标。三个加权矩为

$$
\begin{aligned}
M_0&=\left(\sum_i\nu_i\right)^2,\\
M_2&=\sum_{i,j}\nu_i\nu_j\langle u_i,u_j\rangle^2,\\
M_1&=\sum_{i,j}\nu_i\nu_j|\langle u_i,u_j\rangle|.
\end{aligned}
$$

::: {.theorem #thm-appe-kll-spherical-transfer title="球面矩上界导出弦图重构上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.reconstruction_le_of_spherical_bound"}
设 $d\ge2$，$X$ 的实维数为 $d$，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。给定实数 $C$，假设对每个有限指标集 $I$ 以及每组欧氏单位向量 $u_i\in\mathbb R^d$ 和非负实权重 $\nu_i$，只要 $M_0\le d$ 且 $M_2\le1$，就有 $M_1\le C$。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le C$。
:::

::: {.proof #pf-appe-kll-spherical-transfer}
在有向边的有限乘积空间上取最大范数，令 $(Da)(x,y)=a(x)-a(y)$。梯度子空间有限维，因而距离 $\inf_a\|g-Da\|_\infty$ 可以取到。商空间上的赋范泛函给出边对偶泛函 $\phi_i$，满足 $\sum_i\|\phi_i\|\le1$，对每个梯度有 $\sum_i\phi_i((Da)_i)=0$，且在 $a$ 取最佳逼近时有 $\sum_i\phi_i(g_i)=\|g-Da\|_\infty$。标量重构应用于每个归一化泛函，给出绝对值至多为 $1$ 的标量边残差 $r_{ij}$。

以 $\mu_i=\|\phi_i\|$ 记各泛函的范数，把归一化观测乘以 $\sqrt{\mu_i}$，嵌入有限维欧氏边空间。这个线性映射的像维数 $m$ 至多为 $d$。在像空间取正交坐标后，用嵌入的行向量 $P_i$ 写出 $\sum_iP_iP_i^{\mathsf T}=I_m$。令 $\nu_i=\sqrt{\mu_i}\|P_i\|_2$，并将单位行方向补零嵌入 $\mathbb R^d$。零行的权重为零，可任取单位方向。由柯西–施瓦茨不等式，$M_0\le(\sum_i\mu_i)\sum_i\|P_i\|_2^2\le m\le d$。对 $M_2$ 使用 $2ab\le a^2+b^2$，取 $a=\sqrt{\mu_i}\|P_j\|_2$、$b=\sqrt{\mu_j}\|P_i\|_2$，再用行向量恒等式求和，得 $M_2\le\sum_i\mu_i\le1$。

设 $x_j\in X$ 映到 $P_j$。在第 $j$ 个标量拟合中，梯度项的系数 $\sqrt{\mu_i}\langle P_i,P_j\rangle$ 恰为 $\phi_i(x_j)$，故标量势乘上 $x_j$ 后，梯度项在对偶配对中相消。将观测分解到各行方向后，配对写成 $\sum_{i,j}\nu_i\nu_j r_{ij}\langle u_i,u_j\rangle\le M_1\le C$。最后取 $p=-a$，每条边的残差范数都不超过乘积空间的最大范数。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-kll-upper title="通用 König–Lewis–Lin 重构上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_reconstruction_le"}
设 $d\ge2$，$X$ 的实维数为 $d$，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le K_d$。
:::

::: {.proof #pf-appe-kll-upper}
令 $s=1/\sqrt{d+2}$、$c=1/(2s(1+s)^2)$。对 $t=|\langle u_i,u_j\rangle|\in[0,1]$，四次上界与 $t$ 的差为 $c(1-t)(t-s)^2(t+1+2s)$，只在 $s$ 和 $1$ 处为零。上界多项式可写成 $A_d+B_dt^2-cH_4(t)$，其中 $H_4(t)=t^4-\frac{6}{d+4}t^2+\frac{3}{(d+2)(d+4)}$。从单位向量的四次张量幂中去掉迹项，所得张量的内积是 $H_4$。因此，带权的 $H_4$ 双和是一个平方范数。

比较系数可得 $A_d,B_d>0$ 且 $dA_d+B_d=K_d$。求带权双和给出 $M_1\le A_dM_0+B_dM_2\le K_d$，再用 [@thm-appe-kll-spherical-transfer]。完整证明由 Lean 内核检查。
:::

## E.8.1.14.2 二维的最优通用界

::: {.theorem #thm-appe-kll-plane-upper title="二维重构上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_dim_two_le"}
设 $X$ 是二维实赋范空间，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le\frac43$。
:::

::: {.proof #pf-appe-kll-plane-upper}
代入 $d=2$ 得 $K_2=\frac{2+(2-1)\sqrt{2+2}}{2+1}=\frac43$，应用 [@thm-appe-kll-upper] 即可。完整证明由 Lean 内核检查。
:::

取六边形平面 $H=\{z\in\mathbb R^3:z_0+z_1+z_2=0\}$，赋予继承的上确界范数 $\|z\|=\max_{0\le r<3}|z_r|$。其单位球是零和平面与立方体 $[-1,1]^3$ 的交截。

::: {.theorem #thm-appe-kll-hexagon-dim title="六边形平面的实维数" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/KLLGap/Hexagon.finrank_pathHexagon"}
$\dim_{\mathbb R}H=2$。
:::

::: {.proof #pf-appe-kll-hexagon-dim}
投影 $z\mapsto(z_0,z_1)$ 给出到 $\mathbb R^2$ 的线性同构，逆映射为 $(a,b)\mapsto(a,b,-a-b)$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-kll-plane-tight title="任意正容差下的二维有限弦图障碍" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/KLLGap/Hexagon.kll_chordal_dim_two_tight"}
设 $\varepsilon>0$ 为实数。则 $\dim_{\mathbb R}H=2$，且存在自然数 $n$、$\operatorname{Fin}(n)=\{i\in\mathbb N:i<n\}$ 上的简单弦图 $G$ 及函数 $g:\operatorname{Fin}(n)\times\operatorname{Fin}(n)\to H$，使得所有顶点对都有 $g(j,i)=-g(i,j)$，所有有序三角形都有 $\|g(i,j)+g(j,k)+g(k,i)\|\le1$，且对每个顶点势 $u:\operatorname{Fin}(n)\to H$，都有一条有向边 $xy$ 满足 $\frac43-\varepsilon<\|g(x,y)+u(x)-u(y)\|$。
:::

::: {.proof #pf-appe-kll-plane-tight}
维数由 [@thm-appe-kll-hexagon-dim] 给出。取自然数 $m>16/\varepsilon$，在 $3m+3$ 个顶点上取路径三次幂。以 $[i,i+3]$ 表示顶点 $i$，不同顶点的区间相交恰好给出边，故这是区间图，从而是弦图。[@thm-appe-three-tree-path-lower] 的周期增益在所有顶点对上反对称，控制三角环量，并迫使任意势在某条边上的残差范数至少为 $\frac{4m}{3m+4}$。从 $\frac43$ 中减去这个下界得 $\frac{16}{3(3m+4)}<\varepsilon$，故所需严格不等式成立。完整证明由 Lean 内核检查。
:::

## E.8.1.14.3 谱算术与高维上界

四次差值只允许靠近 $s$ 的等角相关和靠近 $1$ 的平行相关以很小的代价出现。对 $d\ge4$，设 $D=d+2$、$q=\sqrt D$、$L=\lceil\log_2 d\rceil+2$，并沿用 $s=1/q$ 与 $c=1/(2s(1+s)^2)$。对布尔值 $b$，令

$$
\begin{aligned}
n&=\begin{cases}2d+1 & d<64,\\ Ld+1 & d\ge64,\end{cases}\\
a&=\lfloor\sqrt{n-1}\rfloor+1,\\
w&=\begin{cases}1/(100nD(n^2+D)) & d<64,\\ 1/(100qa) & d\ge64,\ b=\mathrm{true},\\ 1/(100Da) & d\ge64,\ b=\mathrm{false},\end{cases}\\
\Delta(d,b)&=cw^2\begin{cases}(d-3)/(2D)-2dsw & d<64,\\ 1/(5L) & d\ge64.\end{cases}
\end{aligned}
$$

$w$ 是以 $s$ 为中心的相关带半宽，$\Delta(d,b)$ 是相应的 Seidel 间隙。

::: {.theorem #thm-appe-kll-seidel-gap title="非平方与偶平方参数的显式间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_nonsquare_or_even_square"}
设 $d\ge4$，$b$ 为布尔值。假设若 $b=\mathrm{false}$，则 $d+2$ 不是完全平方数。还假设若 $b=\mathrm{true}$，则存在偶自然数 $k$ 使 $k^2=d+2$。设 $X$ 的实维数为 $d$，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则 $\Delta(d,b)>0$，且存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le K_d-\Delta(d,b)$。
:::

::: {.proof #pf-appe-kll-seidel-gap}
把绝对内积落在 $[s-w,s+w]$ 的不同球面指标连成边。若有 $n$ 个指标两两相邻，取它们内积的符号作整数 Seidel 矩阵 $S$，对角为零，其余元素为 $\pm1$。秩至多为 $d$ 的 Gram 矩阵接近 $I+S/q$，迫使 $S$ 至少有 $n-d$ 个特征值的总平方偏差受控，偏差相对于 $-q$ 计算。

若 $D$ 非平方，特征值 $\pm q$ 互为代数共轭，故重数相同，而 $S^2-DI$ 的非零特征值之积的绝对值为整数，至少为 $1$。若 $q$ 是偶整数，模 $2$ 的秩给出 $-q$ 的重数至多为 $1$，对 $S+qI$ 使用同样的整数乘积界。在所选半宽 $w$ 下，近根的偏差界与其余特征值的界会把相应乘积的绝对值压到 $1$ 以下，排除这样的团。Motzkin–Straus 不等式由团数界控制带内的加权指标对，带外的四次差值再给出 $\Delta(d,b)$。算术估计给出 $\Delta(d,b)\ge1/(2^{100}q^7)>0$，由 [@thm-appe-kll-spherical-transfer] 得到所需顶点势。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-kll-gap-except-seven title="维数至少为四且异于七时的统一速率" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_of_four_le_ne_seven"}
设 $d\ge4$、$d\ne7$，$X$ 的实维数为 $d$，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le K_d-\frac{1}{2^{100}(\sqrt{d+2})^7}$。
:::

::: {.proof #pf-appe-kll-gap-except-seven}
若 $d+2$ 非平方或为偶数的平方，使用 [@thm-appe-kll-seidel-gap] 及其间隙下界。余下的情形是 $d+2=k^2$，其中 $k$ 为奇自然数。由于 $d\ge4$ 且 $d\ne7$，必有 $k\ge5$，即 $d\ge23$。维数无关的弦图重构上界为 $4$，见 [@thm-appe-chordal-uniform-gain-potential]，而 $d\ge18$ 时由 $\sqrt{d+2}\ge447/100$ 得 $K_d\ge4+1/10$。此处 $\sqrt{d+2}=k$，故 $1/10\ge1/(2^{42}k^7)\ge1/(2^{100}k^7)$。完整证明由 Lean 内核检查。
:::

## E.8.1.14.4 三维与七维的间隙及全维速率

维数 $3$ 和 $7$ 分别对应 $d+2=5$ 和 $d+2=9$。在这两个维数，近乎饱和的球面数据可用等角紧框架控制。对一组单位向量，紧性指其外积和是恒等算子的标量倍数，等角性指互异方向的绝对内积相同。

::: {.theorem #thm-appe-kll-gap-three title="三维实赋范空间中的显式间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_dim_three"}
设 $X$ 是三维实赋范空间，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le\frac{1+\sqrt5}{2}-10^{-75}$。
:::

::: {.proof #pf-appe-kll-gap-three}
此时 $K_3=\varphi=(1+\sqrt5)/2$。若最优残差超过所述上界，则其对偶配对也超过该值。球面四次差值展开同时约束总权重亏量、四次调和项和成对差值。归一化权重后，用两条锚线的相关值及法向分量限制单位方向，把大部分质量控制在一个精确二十面体紧框架的 $6$ 条直线附近。

在精确框架的范数下，弦图上的标量拟合与框架坐标约束给出界 $C=\varphi(1-1/100000)$。框架转移取半径 $r=1/2000000$，使缩放后的界 $C(1+2r)/(1-2r)$ 不超过 $(K_3+C)/2$。簇外质量估计及总权重亏量允许转移所需的容差 $10^{-75}$，且 $10^{-75}\le(K_3-C)/2$。这使原对偶配对至多为 $K_3-10^{-75}$，与假设矛盾。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-kll-gap-seven title="七维实赋范空间中的显式间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_dim_seven"}
设 $X$ 是七维实赋范空间，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le\frac52-\frac{1}{4800^2}$。
:::

::: {.proof #pf-appe-kll-gap-seven}
$K_7=\frac52$。若加权绝对内积和低于目标上界，它直接控制最优残差。否则，总权重平方的下界迫使球面数据的秩为 $7$。近饱和数据给出 $28$ 条锚线，其互异绝对内积接近 $1/3$。圆整得到对角为 $3$、其余元素为 $\pm1$ 的对称整数矩阵 $T$。二次缺陷 $T^2-12T$ 的各项为偶整数。对角项为零，平方误差使其余各项的绝对值小于 $2$，故 $T^2=12T$。因此 $T/3$ 的非零特征值均为 $4$，其迹为 $28$，它是一个精确紧框架的 Gram 矩阵。

局部四次矩控制近平行簇的质量，成对误差控制簇内方差和质心 Gram 矩阵。投影到精确框架的行空间给出可逆的线性对齐。在精确框架的范数中，加权标量回路分解控制外向接触，给出拟合界 $\frac52(1-1/300)$。径向与角向误差共用同一个球面亏量预算，转回原对偶配对后仍得上界 $\frac52-1/4800^2$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-kll-uniform-rate title="所有维数至少为三时的显式间隙" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/AllDimKLLChordalGap.kll_chordal_gap_omega_d_neg_seven_halves"}
设 $d\ge3$，$X$ 的实维数为 $d$，$V$ 为有限集，$G$ 是其上的简单弦图，$g:V\times V\to X$ 为容许增益。则存在顶点势 $p:V\to X$，在所有有向边上满足 $\|R_p(x,y)\|\le K_d-\frac{10^{-75}}{(\sqrt{d+2})^7}$。
:::

::: {.proof #pf-appe-kll-uniform-rate}
当 $d=3$ 或 $d=7$ 时，$\sqrt{d+2}\ge1$，所以要扣除的量至多为 $10^{-75}$，而 $10^{-75}\le1/4800^2$。分别使用 [@thm-appe-kll-gap-three] 与 [@thm-appe-kll-gap-seven]。其余维数满足 $d\ge4$ 且 $d\ne7$，用 [@thm-appe-kll-gap-except-seven] 及 $10^{-75}\le2^{-100}$。每种情形都可沿用对应的顶点势。完整证明由 Lean 内核检查。
:::

由二维的有限见证可知，$\frac43$ 是全部二维实范数与有限弦图共用的最优系数。高维定理给出可扣除的正量。若固定目标范数，还可以问精确系数是多少，例如正八边形平面的精确系数为 $\frac{1+\sqrt2}{2}$，见 [@thm-appe-octagon-coefficient]。
