# 垂直平面精确 Hopf 匹配所需的高度

固定一个原生右因子类，以 $\sigma\in\{-1,1\}^3$ 表示。在带符号的整平面匹配问题中，令 $P=n^\perp$，其中 $\|n\|=1$ 且 $n\cdot\sigma=0$。该情形的角度下确界为 $\alpha_0=\arccos(-1/8)$。记 $H_\delta(P,\sigma)$ 为所有可行方案的全整状态高度上界的下确界。可行方案使用原生守卫门表，对每个冻结跨度给出一个定常律，在 23 个采样滞后上同时匹配带符号目标及 $P$ 中所有单位轴的 Hopf 目标，并要求最大采样角严格小于 $\alpha_0+\delta$。[尖锐角度定理及冻结模型](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/zh/appendix-g-native-hopf-lift-infimum.md)

## 垂直平面的高度定律 {#ou-native-hopf-perpendicular-height-law}

在冻结模型中，24 个站点的间距为 $T/41$，其中 $T\in[0.059999999,0.060000001]$。下文的有限载体沿用 23 个二值掩码、带相位标签的本原整数载荷，以及周期上限 41。已有掩码证书给出的权重均为正且总和小于一，首滞后的带符号目标也严格为正。

::: {.theorem #thm-ou-native-hopf-perpendicular-height title="垂直平面精确 Hopf 匹配所需的高度" status="written-proof" proof="pf-ou-native-hopf-perpendicular-height" repository="https://github.com/the-omega-institute/trureturing-books" source="The perpendicular height law" request="https://github.com/the-omega-institute/trureturing-requests/issues/4628"}

对以弧度计的 $0<\delta\le1$，以下不等式对整个平面族及每个右因子类统一成立。

$$
\frac{1}{63^{1/4}\sqrt\delta}\le H_\delta(P,\sigma)\le\frac{39150}{\sqrt\delta}.
$$

下界对任意原始门表在单一跨度上即成立。上界复用尖锐角度定理中的固定 711 行门表。给定 $\delta$ 后，至多十二对二值循环载荷只依赖 $\sigma$，可供全部垂直平面和冻结跨度共用。混合权重依赖平面和跨度。冻结模型允许实数混合概率。

:::

::: {.proof #pf-ou-native-hopf-perpendicular-height}

## 下界

对一对有贡献的相邻归一化状态 $x,y$，写 $\bar x y=c+w$。门行使用负号右因子时，在下述矩计算中把 $w$ 换成 $-w$。原生标量恒等式为 $w\cdot\sigma=c-1$。用与 $1-c$ 成正比的权重重新定义概率，置 $k=\mathbb E c$ 和 $M=\mathbb E[ww^{\mathsf T}/(1-c)]$。每个冻结跨度的首个带符号目标都严格为正，因此此重加权有定义。Hopf 亏量为 $2(1-c^2-(u\cdot w)^2)$。沿 $u=\sigma/\sqrt3\in P$ 的精确匹配给出

$$
\frac{1-k}{3}=u^{\mathsf T}Mu=\frac12+k.
$$

第一个等号用到 $w\cdot\sigma=c-1$，所以 $k=-1/8$。

设 $V$ 是高度至多 $H$ 的完整整数源状态，$G$ 是实际触发的门行字母。正有理行缩放在归一化时消去，因此在对 $w$ 取符号之前有 $c+w=\bar V G(V)/\|V\|^2$。半单位元的左乘或右乘矩阵的每个元素均为 $\pm1/2$。两个矩阵乘积的每个分子都是四个符号之和，故元素属于 $\tfrac12\mathbb Z$。恒等字母也满足此结论。因此 $c$ 的分母整除 $2\|V\|^2$，且 $w$ 有理。

若 $c=-1/8$，向量 $z=(w+3\sigma/8)/(3/4)$ 将是 $\sigma^\perp$ 中的有理单位向量。逐坐标变号后，将它用互素整数写为 $(a,b,-a-b)/d$，就会有 $d^2=2(a^2+ab+b^2)$。这个等式先迫使 $d$ 为偶数，再迫使 $a$ 和 $b$ 都为偶数，与互素矛盾。有贡献的标量均值为 $-1/8$，因此至少有一个有贡献的 $c$ 严格更小。对相应的状态写 $c=m/(2\|V\|^2)$，得到

$$
-\frac18-c=\frac{-\|V\|^2-4m}{8\|V\|^2}\ge\frac{1}{8\|V\|^2}\ge\frac{1}{8H^2}.
$$

设 $\alpha=\arccos c>\alpha_0>\pi/2$。余弦在 $[\alpha_0,\alpha]$ 内的导数绝对值至多为 $\sin\alpha_0=\sqrt{63}/8$，因此 $\alpha-\alpha_0\ge1/(\sqrt{63}H^2)$。每个满足严格角度预算的方案都有 $H>63^{-1/4}\delta^{-1/2}$。对所有方案取下确界即得定理中的弱不等式。

## 上界

设 $E=\sigma^\perp$，记 $\Pi_E$ 为到该平面的正交投影，并取单位向量 $u\in E\cap P$。令 $d_0,d_1,d_2$ 分别是将 $(1,-1,0),(1,0,-1),(0,-1,1)$ 按 $\sigma$ 逐坐标变号得到的向量。记 $e_i=d_i/\sqrt2$。在 $E$ 的一组正交单位基下，这三个方向为 $(1,0),(1/2,\sqrt3/2),(1/2,-\sqrt3/2)$，满足

$$
\lambda_i=\frac23(e_i\cdot u)^2,\qquad
\sum_i\lambda_i=1,\qquad
\sum_i\lambda_i e_i e_i^{\mathsf T}=\frac14\Pi_E+\frac12uu^{\mathsf T}.
$$

若 $u=(a,b)$，三个投影平方之和为 $3/2$。加权矩阵的两个对角元分别为 $1/4+a^2/2$ 和 $1/4+b^2/2$，非对角元为 $ab/2$。某个权重为零时，恒等式仍成立。

对 $j\ge1$ 的连续幂 $(1+\sqrt2)^j=p_j+q_j\sqrt2$，正整数满足 $p_j^2-2q_j^2=(-1)^j$ 及 $q_{j+1}=p_j+q_j<3q_j$。取使 $q_j>\delta^{-1/2}$ 的最小下标 $j$。由 $q_1=1$ 得较大的分母满足 $q_{j+1}\le9\delta^{-1/2}$。对 $k=j,j+1$，置 $h_k=p_k/(3q_k)$。两个 $h_k^2$ 严格夹住 $2/9$。线性插值得到满足 $\sum_k a_k h_k^2=2/9$ 的概率 $a_k$。定义

$$
t_{i,k,\epsilon}=-\sigma/3+\epsilon h_kd_i,
\qquad \theta_{i,k,\epsilon}=\lambda_i a_k/2,
\qquad \epsilon\in\{-1,1\}.
$$

在按 $\theta$ 加权的二阶矩 $Q=\sum\theta tt^{\mathsf T}$ 中，相反符号的交叉项抵消。由 $\|d_i\|^2=2$ 得

$$
Q=\frac{\sigma\sigma^{\mathsf T}}9+\frac49\left(\frac14\Pi_E+\frac12uu^{\mathsf T}\right).
$$

其迹为 $7/9$，在 $P=\operatorname{span}\{\sigma,u\}$ 上的压缩为 $I_P/3$。

对每个原子 $t$，定义单位四元数 $q(t)=(1+t)^{-1}(t-1)=c+w$，其中

$$
c=\frac{\|t\|^2-1}{1+\|t\|^2},\qquad
w=\frac{2t}{1+\|t\|^2}.
$$

因为 $q_k>1$，所以 $\|t\|^2=7/9+2(-1)^k/(9q_k^2)<1$，标量为负。在包含这些值的区间 $5/9\le s\le1$ 上，映射 $c(s)=(s-1)/(s+1)$ 的导数绝对值至多为 2，$\arccos$ 在其像上的导数绝对值也至多为 2。因此每个异位样本的角度超过下确界至多 $8/(9q_k^2)<\delta$。将 $\theta$ 换成亏量权重 $\beta=\theta(1+\|t\|^2)/(1+7/9)$，其和为一。对单位轴 $v$，Hopf 亏量除以 $1-c$ 等于 $4(\|t\|^2-(v\cdot t)^2)/(1+\|t\|^2)$。因此其在 $P$ 上按 $\beta$ 加权的均值恰为

$$
\frac{4((7/9)-(1/3))}{1+7/9}=1.
$$

### 线性高度与守卫门表

记 $r=(1+\sigma)/2$。对纯虚四元数 $A=d_0$，有 $rA=A\bar r$。当 $t\cdot\sigma=-1$ 时，还有 $\bar r(1+t)\bar r=t-1$。为验证后式，置 $B=\sigma/2$，此时 $\bar r^2=-1/2-B$、$Bt+tB=1$ 且 $BtB=(3/4)t+B$。从而

$$
rA(1+t)\bar r=A(t-1)=A(1+t)q(t).
$$

将 $A(1+t)$ 乘以 $3q_k$ 得到整数向量，再除以坐标的正最大公因子得到本原向量 $X$。对应的 $Y=rX\bar r$ 的相对四元数为 $q(t)$。由 $r$ 施行的共轭固定标量坐标，并在虚部上以整数正交矩阵 $(-I+\sigma\sigma^{\mathsf T}+[\sigma]_\times)/2$ 作用，其中 $[\sigma]_\times v=\sigma\times v$。所以 $Y$ 也是整数本原向量，且范数相等。我们有

$$
\|X\|\le 3q_k\|A\|\sqrt{1+\|t\|^2}\le6q_k.
$$

这个界直接使用 $t$ 的分母。

复用尖锐角度定理式 (14)–(15) 的原掩码、标签和 711 个门行。一个掩码的相邻标签为 $g,g'$，位为 $b,b'$，对应门行是 $(g'/g)G^{b'-b}$，其中 $G(X)=rX\bar r$。相邻标签互素。因为载荷在字母作用后仍为本原，源标签为 $g$ 的门行在标签为 $t'$ 的状态上通过，当且仅当 $g$ 整除 $t'$。按源标签递减排列时，预定门行总是第一个通过。全局互异的标签给出至多 41 的完整掩码周期。单位状态使用未缩放的保持门。完整状态高度至多为 $725\cdot6\,q_{j+1}\le39150\delta^{-1/2}$。

对跨度 $T$，令 $D$ 为冻结的 23 滞后掩码异位矩阵，置 $\mu(T)=D^{-1}d(T)$。尖锐角度定理通过其固定依赖验证，冻结区间上每个分量都严格为正且总和小于 $9/10$。把掩码 $\ell$ 与该组载荷的总循环质量定为 $\mu_\ell(T)\beta/(1-c)$，均分给各相位，剩余质量留给保持态。由于每个 $c<0$ 且亏量权重总和为一，掩码总质量小于一。同位样本的亏量都为零。异位样本在两个读取顺序下的带符号标量和 Hopf 亏量相同，所以带符号目标为 $D\mu(T)$，且由精确的亏量恒等式，Hopf 目标亦相同。每个 $T$ 仅用一个定常律，就能覆盖每个滞后和每个单位轴 $v\in P$。

:::

## 与已有结果的关系

固定门表、冻结跨度和尖锐角度来自上述固定版本的角度定理。Experiments 先前的固定平面和有理平面高度定理研究逐对最短提升下的相对 Hopf 读数误差。这里的定理固定读数精确性，量化整个垂直平面族的带符号四元数角度余量。[固定平面高度定理](https://github.com/the-omega-institute/trureturing-experiments/pull/4668) · [有理平面高度定理](https://github.com/the-omega-institute/trureturing-experiments/blob/6c5c6ff9531448ddf596d7287e5d1b4549a889ef/experiments/omega-native-hopf-rational-planes/README.md)

## 精确算术复核

取 $\sigma=(1,-1,1)$、$u=(1,-2,-3)/\sqrt{14}$、$\delta=1/1000$。构造使用的两个 Pell 分母为 70 和 169，三个方向的权重依序为 $1/42,16/42,25/42$。十二对载荷得到 8,520 个互异的带标签状态及一个保持态。用整数算术将 710 个带地址门行分别作用于这 8,521 个状态，共得到 6,049,910 次比较，核对每次守卫判定及各状态指定的后继。完整状态高度的最大平方为 $480393917500$。固定的区间算术核对了冻结跨度区间上 23 个掩码权重及保持质量的严格正性。连续平面族的结论由上述精确矩恒等式给出。
