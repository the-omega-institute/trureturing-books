# 有序二点分布相同的三点取向

## 有序二点分布定理 {#ou-native-hopf-ordered-pair-theorem}

::: {.theorem #thm-ou-native-hopf-ordered-pair-laws title="有序二点分布相同的三点取向" status="written-proof" proof="pf-ou-native-hopf-ordered-pair-laws" repository="https://github.com/the-omega-institute/trureturing-books" source="The ordered-pair theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4644"}

固定 $\sigma=(1,1,1)$ 所代表的原生右因子符号类。对实单位法向量 $n$，令 $P=n^\perp$，并设 $0<b=|n\cdot\sigma|<\sqrt3$。记 $A=3-b^2$ 和 $\alpha_*=\arccos(-(b-1)^2/[4(2-b)])$。在冻结的 23 滞后模型中，同一张 735 行原生整数门表满足以下结论。任取 $P$、角度余量 $0<\delta\le1$ 和指定的单位时钟轴 $u$，对每个冻结跨度 $T$，都存在两个满足下列三项条件的平稳律。

1. 两个平稳律都在全部 23 个滞后上精确匹配带符号目标和 $P$ 上的所有 Hopf 目标，且采样中最大的带符号角度严格小于 $\alpha_*+\delta$。
2. 在每个滞后上，两个平稳律都给出相同的两个归一化四元数状态的**有序**联合分布。
3. 取时刻 $0,1,2$ 的三个状态，对时钟轴 $u$ 计算有序三投影算子迹。其虚部的两个期望互为相反数，且均非零。

两种平稳律所用的完整整数状态高度均不超过
$$
\max\!\left\{1450\left\lceil\frac{2000000}{\min(1,\delta/A)\sqrt A}\right\rceil,\,881\sqrt{13}\right\}.
$$
这对平稳律可以依赖 $u$。每个平稳律同时匹配 $P$ 上每根轴的 Hopf 目标；有序二点分布相同这一性质也适用于 $P$ 之外的观测。

:::

冻结输入为 $d_s(T)=1-K(sT/41)/K(0)$，其中 $1\le s\le23$、$T\in[0.059999999,0.060000001]$，谱核 $K$ 是前文基于 RH 冻结的谱核。23 个二元掩码共含 710 个相位。它们的循环失配矩阵 $D$ 可逆。前文证明了 $\mu(T)=D^{-1}d(T)$ 的每个分量在整个跨度区间内有正下界，且 $\sum_j\mu_j(T)<9/10$。下文沿用这些谱输入及有限掩码输入。[冻结目标与 711 行门表](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

::: {.proof #pf-ou-native-hopf-ordered-pair-laws}

## 四面体定向边界给出的可逆二点分布

记 $x_0=1,x_1=i,x_2=j,x_3=k$。对于不同的 $x=x_a$、$y=x_b$，相对四元数 $w=\bar x y$ 是带符号的坐标单位。取 $\tau\in\{\sigma,-\sigma\}$ 使 $w\cdot\tau=-1$。令 $r=(1+\tau)/2$ 和 $\ell=y r\bar x$，则 $\ell$ 的实部等于 $wr$ 的实部，即 $1/2$。左右乘以四元数基元只置换各坐标及其符号。因此 $\ell$ 的三个虚坐标均为 $\pm1/2$。原生门 $G_{ab}(v)=\ell v\bar r$ 把 $x_a$ 送到 $x_b$，且在四元数坐标上是整数带符号置换。对任一基元 $v$，乘积 $\ell v\bar r$ 的坐标是半整数且范数为一。为验证其整数性，取带符号基元 $s_0$ 使 $v=x_a s_0$，于是
$$
G_{ab}(v)=x_b r s_0\bar r.
$$
由矩阵 $(-I+\tau\tau^{\mathsf T}+[\tau]_\times)/2$ 可见，$r=(1+\tau)/2$ 的共轭作用固定实部基元，并对虚部基元作带符号置换。因此每个基元的像仍是带符号的基元。

使用四个定向面
$$
F_+=\bigl((1,2,3),(0,3,2),(0,1,3),(0,2,1)\bigr)
$$
并由 $F_-$ 表示逐面反转循环顺序后得到的面集。每个面用三道对应的原生门构成一个带门控的三周期。为新增的 24 个相位分配不同的标签，依次取大于 725 的最小 24 个素数，最大者为 881。每行的缩放因子为后继标签除以源标签。保留原有的 710 行二元寻址门和单位保持行，并按源标签递减排列寻址门。新表共有 $710+24+1=735$ 行。对带标签的本原载荷，门行通过当且仅当源标签整除当前标签。这是因为整数带符号置换保持本原性，且每行的源标签与后继标签互素。所有原有门行和相位仍产生指定的首次通过输出。每个新轨道在完整状态上的首次回返周期都是三。

新增载荷也可以取 $x_a S$，其中 $S$ 为以下七个整数四元数之一
$$
1,\quad 1\pm\sigma,\quad 1\pm 2\sigma,\quad 2\pm\sigma,
$$
此处把 $\sigma$ 看作纯四元数。每个载荷均为本原，范数至多为 $\sqrt{13}$。同一组门将 $x_a S$ 送到 $x_b S$，因为 $S$ 与 $r$ 交换。选择右扭转不改变门表或通过条件。新增完整状态的高度至多为 $881\sqrt{13}$。

对任一面集，给四个周期等量分配质量，并在各周期内部均匀选取相位。当滞后 $s\equiv0\bmod 3$ 时，每个顶点都恰好三次产生有序对 $(a,a)$。当 $s\equiv1\bmod 3$ 时，共用一条无向边的两个面以相反方向经过该边。所以十二条有向边各出现一次。当 $s\equiv2\bmod 3$ 时，这些有序对的两个分量对调，计数不变。因此，两组面的归一化状态在每个滞后上都有相同的有序二点分布。施加共同的右扭转 $S/\|S\|$ 后，此等式继续成立。

记 $h_s=1_{3\nmid s}$，则新增部分的带符号亏量是 $h_s$。当 $3\nmid s$ 时，十二条有向边的相对四元数实部均为零，其虚部沿三条坐标轴各出现四次，符号可异。共同的右扭转一起旋转三条轴，保持它们在任一单位向量上的投影平方之和为一。因此，对任一单位时钟轴，新增部分的 Hopf 亏量都为 $4h_s/3$。新增周期的最大采样角度为 $\pi/2<\alpha_*+\delta$。

## 全部冻结滞后的精确补偿

选定 $n$ 的方向，使 $b=n\cdot\sigma>0$。斜向高度构造在仿射平面 $\sigma\cdot t=-1$ 上给出固定的一组有理参数 $t_i$，至多 40 个。它们都满足严格角度预算，且标量重叠 $c_i=(\|t_i\|^2-1)/(1+\|t_i\|^2)$ 为负。相应矩的凸包在仿射空间 $\sigma^{\mathsf T}Q\sigma=1$ 中包含 $Q=M/(1+\nu)$ 的相对开邻域。舍入前的十个顶点围成的凸包包含一个相对球。舍入使替代顶点的移动量小于球半径的一半，故每个方向上新的支撑函数都至少达到同心半径减半球的支撑函数。应用逆缩放后，邻域性质保持成立。[缩放与舍入后的矩多面体](https://github.com/the-omega-institute/trureturing-books/blob/6ac77fb590b97da6086f0a8bfb30237157358d2f/books/omega-unification/en/appendix-g-native-hopf-oblique-height.md#an-oblique-upper-bound-with-exact-rational-moments)

使用标准正交基 $e=(\sigma-bn)/\sqrt A,\ f=n\times e,\ n$。固定 $\nu$，将平面压缩系数从 $d_0=1/2-\nu$ 改为靠近 $d_0$ 的实数 $d$。令 $M(d)$ 的对角元为 $d,d,1-\nu-2d$，其 $en$ 与 $ne$ 元均为
$$
\frac{1+\nu-Ad-b^2(1-\nu-2d)}{2b\sqrt A},
$$
其他非对角元为零。于是有 $\operatorname{tr}M(d)=1-\nu$、$\sigma^{\mathsf T}M(d)\sigma=1+\nu$ 和 $M(d)|_P=d I_P$。在 $d_0$ 处，它正是高度定理中的矩阵。因此只要 $d$ 足够接近 $d_0$，$Q(d)=M(d)/(1+\nu)$ 仍在原来的矩多面体内。

对一个凸表示 $Q(d)=\sum_i\theta_i t_i t_i^{\mathsf T}$，定义
$$
\beta_i=\frac{\theta_i(1+\|t_i\|^2)}{1+\operatorname{tr}Q(d)}.
$$
这些权重之和为一。二元初态对的相对四元数虚部为 $w_i=(1-c_i)t_i$。由此有 $\sum_i\beta_i c_i=-\nu$ 和 $\sum_i\beta_i w_iw_i^{\mathsf T}/(1-c_i)=M(d)$，第二个等式可由 $1-c_i=2/(1+\|t_i\|^2)$ 与 $1+\operatorname{tr}Q(d)=2/(1+\nu)$ 得到。对于单位向量 $v$，失配的 Hopf 亏量为 $2(1-c_i^2-(v\cdot w_i)^2)$。将它除以带符号亏量 $1-c_i$，再对 $v\in P$ 按 $\beta$ 加权求平均，得到
$$
R(d)=2(1-\nu-d).
$$
当 $d_0$ 时，该比值等于一。改变 $d$ 可实现以一为中心的开区间内的亏量比，所用有理初态对、角度界和高度界相同。

令 $a=D^{-1}h$，并给任一面集分配正的总概率 $\epsilon$。记
$$
m_j=\mu_j(T)-\epsilon a_j,\qquad
R_j=\frac{\mu_j(T)-\tfrac43\epsilon a_j}{m_j}.
$$
当 $\epsilon>0$ 足够小时，所有 $m_j>0$，所有 $R_j$ 均在上述开区间内，且 $\epsilon+\sum_jm_j<1$。$\mu(T)$ 的 23 个分量都有统一正下界，比值区间也与 $T$ 无关。因此固定 $P,\delta$ 后，同一个充分小的 $\epsilon$ 可用于整个冻结跨度区间。对每个 $j$，选取实现 $R_j$ 的亏量权重 $\beta_{j,i}$，并赋予相应二元周期概率 $m_j\beta_{j,i}/(1-c_i)$，均匀分配到各相位。由于 $c_i<0$，二元周期的概率总和至多为 $\sum_jm_j$。在给面集分配 $\epsilon$ 后，把其余质量放在单位保持态上。两个平稳律使用相同的二元部分和保持部分。乘以循环失配矩阵得到
$$
Dm+\epsilon h=d(T),\qquad D(m_jR_j)_j+\tfrac43\epsilon h=d(T),
$$
两式分别是带符号亏量向量，以及 $P$ 上每个单位轴的 Hopf 亏量向量。补偿保持两个平稳律有序二点分布相同的性质。

## 三点取向读出

令 $u'=S u\bar S/\|S\|^2=(\xi,\eta,\zeta)$。四个 Hopf 向量 $p_a=x_a u'\bar x_a$ 的坐标为
$$
(\xi,\eta,\zeta),\quad(\xi,-\eta,-\zeta),\quad(-\xi,\eta,-\zeta),\quad(-\xi,-\eta,\zeta).
$$
三个对应秩一量子比特投影算子乘积的迹虚部，是其有序 Bloch 行列式的四分之一。二元周期和保持态的三点样本至多含有两个投影算子，虚部贡献为零。由行列式的多线性，$F_+$ 中四个面的行列式之和为
$$
\det[p_1-p_0,\ p_2-p_0,\ p_3-p_0]=-16\xi\eta\zeta.
$$
三个时刻的循环重编号保持每个行列式，反转次序则改变其符号。因此两个完整平稳律的期望迹虚部分别为 $-\epsilon\xi\eta\zeta$ 与 $+\epsilon\xi\eta\zeta$。[Lean 中的冻结有序迹恒等式](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.lean#L52)

只需选择一个 $S$，使 $u'$ 三个坐标均非零。上述扭转将 $u$ 绕 $\sigma/\sqrt3$ 旋转，给出模 $2\pi$ 互异的七个角度。半角正切为 $\sqrt3\,t$，其中 $t=0,\pm1,\pm2,\pm1/2$。若 $u$ 与旋转轴平行，它本来就没有零坐标，且右扭转固定 $u$。否则，由于每根坐标基向量在 $\sigma^\perp$ 上的投影非零，轨道中每个坐标的变化部分都是振幅非零的正弦函数。每个坐标在整个轨道上至多有两个零角。因此七个候选角度中至多六个不合用，至少一个能使给定的 $u$ 的三个坐标乘积非零。取 $n=(3,4,0)/5$ 和 $u=(12,-9,20)/25$ 时，恒等扭转就产生互为相反数的 $\pm432\epsilon/3125$。

:::
