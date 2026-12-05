# 有限整数高度能把 64 门的角间隔逼近到什么精度？ {#ou-rational-gate-probe-height}

在同一已校准的标架中，用一个四元数输入探测全部 64 个双侧卦门，并读取完整的射影输出方向。设 $F(Q)$ 为不同门地址在输入直线 $Q$ 上的最大绝对归一化内积。两次输出重合时，其内积绝对值为 $1$。实输入的最小值为 $t_*=(18+\sqrt5)/22$。给定有理输入 $Q$，取其互素整数代表 $q$，用平方范数 $h(Q)=\sum_{j=0}^3q_j^2$ 衡量制备高度。整体反号保留这个高度。[实输入的最优角间隔](#prop-ou-optimal-hexagram-line-gap)

::: {.proposition #prop-ou-rational-gate-probe-height title="有理探针的最优相关误差与高度预算的倒数同阶" status="written-proof" proof="pf-ou-rational-gate-probe-height" repository="https://github.com/the-omega-institute/trureturing-experiments" source="rational-gate-height.md, Uniform lower bound and Constructive upper bound (a6d00dfac3d6)" request="https://github.com/the-omega-institute/trureturing-requests/issues/1632"}
设 $E(H)=\min_{h(Q)\le H} F(Q)-t_*$，极小值遍取预算内的有理输入。对每个实数 $H\ge48$，有

$$
\frac{c}{H}\le E(H)\le\frac{24\sqrt{10}}{H},\qquad c=\min\!\left\{\frac{919822}{10^6}-t_*,\frac{1}{16000}\right\}>0.
$$

实输入与预算内最优有理输入的最小门间角度之差为 $\Theta(H^{-1})$。对所有门地址和所有容许扰动统一保证最近线解码唯一，允许的角误差须严格小于实际最小角间隔的一半。达到半角时，最近一对输出都可以经容许扰动到达同一个中点。若以整数代表的长度 $B=\sqrt H$ 作为预算，角间隔损失的阶为 $B^{-2}$。
:::

::: {.proof #pf-ou-rational-gate-probe-height}
先求下界。将 $Q$ 化至实最优命题中的闭基本域，写成 $(1,x,y,z)$，并记 $d=\max(|x-x_*|,|y-y_*|,z)$。左右立方旋转、共轭与取逆的合成在射影上形如 $AqB$ 或 $A\bar qB$。每个立方旋子都有平方范数为 $1,2$ 或 $4$ 的整数代表。四元数范数相乘，约去公因子只会减小平方范数。因此基本域内的互素代表 $(w,p_x,p_y,p_z)$ 满足 $0<w^2\le16H$。最优点的第二个向量坐标 $y_*=(7-\sqrt5)/22$ 满足 $11y_*^2-7y_*+1=0$。此方程两根都无理，整数 $11p_y^2-7p_yw+w^2$ 的绝对值至少为 $1$。基本域内 $0\le y,y_*\le\sqrt2-1$，所以 $|11(y+y_*)-7|\le7$。相减后因式分解得到 $d\ge|p_y/w-y_*|\ge1/(7w^2)\ge1/(112H)$。

实最优命题的区间证书给出两种可能。若 $F\ge919822/10^6$，即得一个严格的常数下界。其余点满足 $d<1/1000$。设 $N=1+x^2+y^2+z^2<2$。在后一范围，三个取到最优值的相关分子中至少一个减去 $t_*N$ 后的值达到 $d/50-6d^2\ge7d/500$。这里 $1/50$ 是证书对所有可行单位方向给出的下界，$6d^2$ 控制二次余项。除以 $N$ 得 $F-t_*\ge7d/1000\ge1/(16000H)$。合并两种情况即得 $c/H$。[实最优值的整数区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7438354766)

上界可以直接构造。因为 $x_*+3y_*=1$ 且 $1/y_*=(7+\sqrt5)/2$，有 $y_*=[0;4,\overline{1}]$。从 $1/4$ 起取连分数收敛分数 $p/q$，则 $|p/q-y_*|<q^{-2}$，$0<p/q\le1/4$，相邻分母之比至多为 $2$。取满足 $q\le\sqrt{H/3}$ 的最大收敛分母。$H\ge48$ 保证它存在，后一个分母超过预算，故 $q>\sqrt{H/3}/2$。取整数四元数 $(q,q-3p,p,0)$，其分量互素，平方范数至多为 $3q^2\le H$。

这条有理直线与最优直线在首坐标为 $1$ 的仿射图中相距 $\sqrt{10}|p/q-y_*|$。该图中归一化映射的导数是正交投影除以向量长度，而线段上每个向量的范数都至少为 $1$，因此归一化至多按原距离移动。对单位输入 $u$，每个绝对重叠度都是 $|\langle u,G_i^\top G_j u\rangle|$，其中两门的相对矩阵是正交矩阵。分别改变内积的两个变量，便得利普希茨常数 $2$。有限个重叠度取最大值仍有相同的界。因此 $F-t_*\le2\sqrt{10}/q^2<24\sqrt{10}/H$。在 $t_*\in(0,1)$ 的邻域，$\arccos$ 的导数绝对值有正的上下界，所以相关量的阶也给出了角间隔损失的阶。[完整证明](https://github.com/the-omega-institute/trureturing-experiments/blob/a6d00dfac3d6f3e66bd9720b9c4cddbda677b0f3/experiments/ch39-omega-research/replay/route-readout-certificates/rational-gate-height.md)
:::
