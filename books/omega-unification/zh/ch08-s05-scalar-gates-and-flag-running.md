# 8.5.5 标量谱门控障碍与有序标架跑动预算 {#sec-ou-ch08-scalar-gates-flag-running}

本节作为 [第 8.5.4 节](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-dynamical-z3-higgs-blind-transfer-strong-cp) 与 [味侧未解边界](ch08-flavor-boundaries-and-gates.md#prob-ou-ch08-common-flavor-law) 的延续，记录两项边界结果：已校准壳层上固定基底两腿标量门的任意次数不可行性，以及在有无一次瞬时双重态旋转两种情形下的有序标架 `IC24` 跑动预算下界。

## 固定基底两腿标量门的不可行性 {#sec-ou-ch08-scalar-two-leg-impossibility}

在未软化壳层上固定已校准的三特征标 Higgs 构型与锚定循环基底（定义见追踪补充材料 §2.1 与 §6A 壳层谱部分）时，作用于两个狄拉克端的标量函数演算门无法合成精确的上夸克基准矩阵。第一个壳层的每个裸上夸克重叠模均大于 $127/1000$。全部三个指定的非零对角元迫使每个端因子非零，因此所有非对角元均保留。这排除了固定基底矩阵处方下的任意标量次数；允许自由基底或仅由质量和混合不变量指定的合成问题仍待解决。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

对仅由混合不变量指定的合成问题，可考察两窗各有一个凯莱门的模型。两窗采用同一高度单位和家族质量标签，取 $h>0$，写 $W_r(h)=U_r^\dagger\operatorname{Ad}(h+\lambda_r n_r)V_r$。每窗各有固定的幺正质量标架 $U_r,V_r$、固定的实单位轴 $n_r$ 和正尺度 $\lambda_r$。在同一高度配对记录一次钟点击和一次味跃迁。给定 $h$，假设二者条件独立，成功率分别为 $k_j(h)=h^2/(h^2+j^2A^2)$ 和 $P_{r,ab}(h)=|(W_r)_{ab}|^2$。两窗共用标定的钟尺度 $A>0$ 与高度律 $q$，因而联合均值为 $\mathbb E_q[k_jP_{r,ab}]$。[共同算术钟](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

有理四元数的齐次伴随公式为 $\operatorname{Ad}(p)v=pv\bar p/\lVert p\rVert^2$。[Omega Math §5.3](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/omega-math/zh/ch05-rational-cayley-rotations.md#L189)

在实数上令 $u=\lambda_r n_r$，用 $uv=-u\cdot v+u\times v$ 展开 $(h+u)v(h-u)$，得到向量部 $(h^2-\lVert u\rVert^2)v+2h(u\times v)+2(u\cdot v)u$。除以 $h^2+\lambda_r^2$ 即得旋转。四元数范数乘性保证正交性。两侧固定幺正标架保持幺正性，矩阵元的分子在 $h$ 中仍至多二次。把每个分子乘以其系数共轭的多项式，得到 $P_{r,ab}$ 的实分子至多四次，分母为 $(h^2+\lambda_r^2)^2$。

对同一矩阵元，若差 $f=P_{1,ab}-P_{2,ab}$ 非零，通分所得分母恒正，分子次数至多八。记分子的正奇重根为 $b_1,\ldots,b_m$，取

$$
Q(h)=\pm\frac{\prod_{\ell=1}^m(h^2-b_\ell^2)}{\prod_{j=1}^8(h^2+j^2A^2)}.
$$

$f$ 与 $Q$ 在同一组正高度变号，故可选整体符号使 $fQ\ge0$。按 $h^2$ 作部分分式展开，用 $(h^2+j^2A^2)^{-1}=(1-k_j)/(j^2A^2)$ 可知 $Q$ 属于 $1,k_1,\ldots,k_8$ 的张成空间。普通均值及八拍联合均值相等便给出 $\mathbb E_q[fQ]=0$。若支撑至少有九个不同的高度，其中至少一处避开分子的根，且其某个正概率邻域上 $fQ>0$。这与零均值矛盾，故 $f$ 恒为零。

将检验用于左上 $2\times2$ 的四项，行列和均为一便给出全部九项模方在每个正高度相等。若尺度相异，两分母互素，每个公共模方只能是多项式，由分子次数界可知它必为常数。因此任一模方随高度变化，就迫使 $\lambda_1=\lambda_2$。壳作用仍须给出质量标架、单门形式、共同高度律与条件联合响应。区分 CP 共轭还需随共轭变号的带符号观测量。

## `IC24` 约束下的有序标架跑动预算 {#sec-ou-ch08-ic24-flag-running-budgets}

在 [第 8.5 节](ch08-flavor-boundaries-and-gates.md#prob-ou-ch08-common-flavor-law) 设定的同一公共环境标识下的成对高能标幺正对齐条件下，变分跑动被积量 $\|[K,\Lambda]\|_{\mathrm{op}}/\delta$ 在等距常谱间距处取得下界 $\|[K,\mathrm{diag}(0,1,2)]\|_{\mathrm{op}}$。

在同一高能标对齐条件下，当四个单谱标架均连续跑动时，IC24 窗口要求平滑预算之和大于 $0.5948$ 弧度。若一个扇区发生一次瞬时双重态旋转（其余各段保持单谱且平滑），其未动本征线仍可用于整行或整列的比较。在同一高能标对齐条件下，此时平滑预算之和超过 $0.353$ 弧度，两个配对平滑预算中的较大者超过 $0.1765$ 弧度。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)
