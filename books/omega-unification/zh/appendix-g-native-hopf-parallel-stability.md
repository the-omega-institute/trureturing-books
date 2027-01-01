# 近平行霍普夫法向的锐利稳定性

在平行霍普夫法向附近，相同的有序二点分布留下的三投影迹歧义具有锐利阶 $\min(A,\delta)$：偏离平行平面的程度 $A$ 与角度余量 $\delta$ 同时限制信号。线性估计来自轨道坐标抵消后的二次误差；进一步的二点修正使估计也对余量呈线性。在精确平行端点，[奇数阶恢复定理](appendix-g-native-hopf-trace-parity.md#ou-native-hopf-odd-recovery-theorem) 解释了由此产生的刚性。

## 模型与锐利歧义 {#ou-native-hopf-parallel-stability-theorem}

固定 $\sigma=(1,1,1)$ 的带符号原生右因子类，令 $s=\sigma/\sqrt3$，并取 $P=n^\perp$，其中 $n$ 为实单位法向。记 $b=|n\cdot\sigma|$、$A=3-b^2$，以及

$$
\nu_*(b)=\frac{(b-1)^2}{4(2-b)},\qquad
\alpha_*(b)=\arccos(-\nu_*(b)).
$$

归一化四元数状态保留其实际符号。相邻一步为恒等变换或 $x\mapsto\ell x\bar r_\tau$，其中 $\ell=(1+\alpha)/2$、$\alpha\in\{-1,1\}^3$，以及 $r_\tau=(1+\tau)/2$、$\tau=\pm\sigma$。正的行缩放在归一化时消去。对单位时钟 $u$，记 $p(x)=xu\bar x$，并令

$$
\mathcal P(v)=\frac{I+v\cdot\boldsymbol{\sigma}}2,\qquad
\mathcal T_u(x,y,z)=\operatorname{tr}\bigl(\mathcal P(p(x))\mathcal P(p(y))\mathcal P(p(z))\bigr),\qquad
I(x,y,z)=\frac{\det[p(x),p(y),p(z)]}{4}.
$$

这里 $\boldsymbol{\sigma}$ 表示泡利矩阵，$I(x,y,z)$ 是有序迹的虚部。其实部为一加上三个两两布洛赫内积之和的四分之一。下界所用的 23 个冻结滞后目标保留所钉谱输入的假设；匹配构造以这些输入为条件。[原生模型与匹配恒等式](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md) · [有序迹恒等式](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.lean#L52)

对一个平稳律，带符号亏量与给定方向的霍普夫亏量分别为

$$
c_k=\langle x_t,x_{t+k}\rangle,\qquad
d_k=\mathbb E(1-c_k),\qquad
d_k^u=\mathbb E\bigl(1-\langle x_tu\bar x_t,x_{t+k}u\bar x_{t+k}\rangle\bigr).
$$

::: {.theorem #thm-ou-native-hopf-parallel-stability title="近平行歧义的锐利阶与定量界" status="written-proof" proof="pf-ou-native-hopf-parallel-stability" repository="https://github.com/the-omega-institute/trureturing-books" source="The near-parallel stability theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4666"}
设两个平稳律具有相同的正带符号亏量 $d_1>0$，且 $d_1^u=d_1$ 对每个单位时钟 $u\in P$ 都成立，且它们在滞后一步和两步的有序归一化状态二点分布相同。记复三投影迹期望之差的模为 $\mathcal G$，所取时刻为 $0,1,2$，则对每个单位时钟 $u$ 一致满足

$$
\mathcal G\le\frac{128d_1A}{2-b},\qquad
\mathcal G\le\frac{2d_1A}{3(2-b)}\quad(u=\pm s).
$$

若每个相邻带符号角度不超过 $\alpha_*(b)+\delta$，其中 $\delta\ge0$ 且 $0\le A\le(2-\sqrt3)/16$，则另有

$$
\mathcal G\le d_1\min\left\{\frac{128A}{2-b},\,28736\delta\right\}.
$$

反之，对 $0<A\le1/2$ 与 $0<\delta\le1$，存在正常数 $C_{\mathrm{gap}}$，与 $A,\delta$、方位角、指定单位时钟及冻结跨度 $T$ 无关，使同一张原始 735 行表上的两个有限平稳律满足

$$
\mathcal G\ge C_{\mathrm{gap}}\min(A,\delta).
$$

这两个律精确匹配全部 23 个冻结带符号目标与全平面霍普夫目标，在每个滞后处具有相同的有序归一化状态二点分布，且最大采样带符号角度严格小于 $\alpha_*(b)+\delta$。它们可以依赖指定时钟。因此，歧义的上确界具有锐利阶 $\Theta(\min(A,\delta))$，适用范围为 $0<A\le(2-\sqrt3)/16$、$0<\delta\le1$，在正亏量 $d_1(T)$ 下对冻结跨度一致成立。零余量时，只要下确界处的精确匹配存在，本范围内的歧义即为零。
:::

::: {.proof #pf-ou-native-hopf-parallel-stability}

### 到平行轨道的均方距离

令 $r=(1+\sigma)/2$、$C=\{1,r^2,r^{-2}\}$，以及 $\Delta(x,y)=\min_{g\in C}\|y-xg\|$。对相对四元数 $q=\bar x y=c+w$，选择 $w$ 的定向使 $\sigma\cdot w=c-1$。反转定向会交换 $C$ 中的两个非恒等元素。恒等步满足 $\Delta=0$。原生符号等式给出 $c\ge-1/2$，到恒等元素和相应非恒等群元素的距离平方分别为 $2(1-c)$ 与 $2(c+1/2)$。由于这两个非负因子之和为 $3/2$，得到 $\Delta^2\le(8/3)(1-c)(c+1/2)$。在损失加权相邻律 $\beta$ 下，其密度为 $(1-c)/d_1$，锐角矩不等式给出 $\nu=-\mathbb E_\beta c\ge(b-1)^2/[4(2-b)]$。因此

$$
\mathbb E\Delta^2\le \frac83 d_1(1/2-\nu)
\le \frac{2d_1A}{3(2-b)}.
$$

在轴向时钟 $u=\pm s$ 处，符号等式还给出 $\|p(x)-p(y)\|^2=16(1-c)(c+1/2)/3$。将行列式中心移到 $p(y)$ 后，其绝对值不超过 $\|p(x)-p(y)\|\|p(z)-p(y)\|$。取期望，应用柯西–施瓦茨不等式和平稳性，再把两个律的界相加，便得所述轴向估计。实部由二点分布固定。

### 轨道位移的二次误差

称满足 $\Delta<1/4$ 的一步为近步。对近的非恒等步 $y=\ell x r^j$、$j\in\{-1,1\}$，取最接近相对四元数的 $q_0\in C$，该相对四元数记为 $q$。由于 $\bar x\ell x=qr^{-j}$，它与相应群元素的距离至多为 $\Delta$，该元素是 $q_0r^{-j}\in\{r,r^{-1},-1\}$。$\ell$ 的实部为 $1/2$，故最后一种情形被排除。因此，八个单位轴中有一个 $h=\alpha/\sqrt3$ 满足

$$
\theta=\|xs\bar x-h\|\le 2\Delta/\sqrt3,\qquad
\ell\in\{r_h,r_h^{-1}\},\qquad r_h=(1+\sqrt3 h)/2 .
$$

以八个轴为中心、半径为 $1/2$ 的开球冠两两不交，因为轴之间的最小距离为 $2/\sqrt3$。在满足 $\|xs\bar x-h\|<1/2$ 的状态集合上，映射 $x\mapsto r_h x r$ 与 $x\mapsto r_h x r^{-1}$ 交换且保持此距离。由于 $r_h^3=r^3=-1$，两映射的三次方均为恒等。每条有限轨道取字典序最小的状态 $x_0$ 为参考，将轨道上的状态写成

$$
x_{a,j}=r_h^{a+j}x_0 r^{a-j},\qquad (a,j)\in(\mathbb Z/3)^2 .
$$

当 $\theta>0$ 时，这九个标号互异。若某变换稳定一个状态，必有 $r_h^{a+j}=x_0 r^{-(a-j)}\bar x_0$。两侧的轴既不相同也不相反，故两幂都必须为实数。于是 $a+j=a-j=0\bmod 3$，进而 $a=j=0\bmod 3$。当 $\theta=0$ 时，状态只依赖 $a$。近的非恒等步将一个坐标改变 $\pm1$，因为左右幂分别独立取 $\pm1$。恒等步不改变任何坐标。含有非恒等步的连续两个近步留在同一轨道。两步均为恒等的基准情形总有零行列式。

在一条轨道上令 $m=(u\cdot s)(h\cdot x_0 s\bar x_0)$、$k=a-j\bmod3$，以及 $h\cdot p(x_{a,j})=m+z_k$。三个高度 $z_k$ 之和为零，因为将 $u$ 绕 $s$ 的三次旋转平均后得到 $(u\cdot s)s$。每个高度满足 $|z_k|\le\theta$，因为 $\bar x_0 h x_0$ 在垂直于 $s$ 的方向上的投影范数不超过 $\theta$。定义 $\chi(0)=0,\ \chi(1)=1,\ \chi(-1)=-1$，并令

$$
\gamma=\sin(4\pi/3)\bigl(1-(u\cdot s)^2\bigr),\qquad
K(x,y)=\det[h,p(x),p(y)] .
$$

用最短左旋子将 $x_0s\bar x_0$ 旋到 $h$，并将该旋子作用于 $x_0$，得到 $x'_0$，满足 $\|x'_0-x_0\|\le\theta$。相应的 $x'_{a,j}$ 位于对齐轨道上，等于 $x'_0 r^{2a}$。其布洛赫向量每次转过 $4\pi/3$，对应于 $a$ 增加一次，旋转轴为 $h$。轨道映射是四元数等距变换，故每个原状态与其对齐对应状态的距离至多为 $\theta$。在两个夹乘之差中插入混合乘积可知，布洛赫映射是 $2$-利普希茨的。因此 $|K(x_i,x_{i+1})-\gamma\chi(a_{i+1}-a_i)|\le4\theta$，同一轨道内的任意有序二点也满足此界。

对同一轨道内的原状态三元组 $(X_0,X_1,X_2)$，按沿 $h$ 的法向分量展开行列式。三个位于 $h^\perp$ 中的切向向量的行列式为零，故得到精确的循环和 $\sum_i(m+z_{k_i})K(X_{i+1},X_{i+2})$，下标模三。定义

$$
J=\gamma\sum_{i=0}^2 z_{k_i}\chi(a_{i+2}-a_{i+1}).
$$

行列式与三个循环边上的 $mK$ 之和再加 $J$ 之间的差，其绝对值不超过 $12\theta^2$。

量 $J$ 可以分解为两个相邻二点和一个长二点的函数。令 $L(x,y)=0$，适用于保持步和改变 $a$ 的一步。若一步将 $j$ 改变 $\beta=\pm1$，起始下标为 $k$，令 $L(x,y)=\gamma\beta z_{k+\beta}$。于是 $J-L(x,y)-L(y,z)$ 只依赖两步路径的首末状态。逐类验证如下：回返路径的 $J$ 为零，两个 $L$ 抵消。只改变 $a$ 的位移有零 $J$，无论路径含保持步，还是遍历三个不同的 $a$；后一情形利用三个 $z_k$ 之和为零。只改变 $j$ 的位移也有零 $J$，且任意两步路径的 $L$ 之和相同，因为沿完整 $j$ 循环的总和为零。对混合位移 $(\alpha,\beta)$、$\alpha,\beta=\pm1$，记 $g_\beta(k)=z_{k-\beta}-z_k$。先走 $a$ 再走 $j$ 与先走 $j$ 再走 $a$ 两条路径的 $J$ 值之差为

$$
\gamma\chi(\alpha)\bigl(g_\beta(k+\alpha)+g_\beta(k)\bigr).
$$

两条路径的 $L$ 之和的差恰为同一数值。事实上，由 $z$ 的零和性，$L_j(k,\beta)=\gamma[g_\beta(k+2)-g_\beta(k+1)]/3$。其在 $k\mapsto k+1$ 下的增量是 $-\gamma g_\beta(k+2)=\gamma(g_\beta(k+1)+g_\beta(k))$；反向增量给出 $\alpha=-1$ 的公式。这穷尽了可能的位移。若 $\theta=0$，全部 $z$ 为零，故相同分解也适用于三状态轨道。

记由端点确定的余项为 $N(x,z)$。对同一轨道中的二点，任选一条允许的两步路径来定义 $N$；两个坐标的每种位移都有这种路径。在轨道外的二点上将 $mK,L,N$ 延拓为零；对轨道内并非一步移动的二点，也将 $L$ 延拓为零。它们都只依赖归一化状态二点。字典序参考是有限多个映射的最小值，因此选择可测。对齐情形的 $N$ 与 $L$ 均取零。行列式的预测量是三个循环 $mK$ 项加上 $L(x,y)+L(y,z)+N(x,z)$，故其期望只依赖滞后一步和两步的有序二点律。

对由两个近步组成的三元组，利用任一非恒等步的倾斜估计，以及两步恒等时的零误差情形，误差不超过 $16(\Delta(x,y)^2+\Delta(y,z)^2)$。其他三元组的误差至多为 $11$，因为行列式绝对值至多为一，每个 $mK$ 与 $L$ 至多为一，而 $N$ 至多为五。其概率不超过 $16\mathbb E[\Delta(x,y)^2+\Delta(y,z)^2]$。因此，一个律的行列式期望误差至多为 $384\mathbb E\Delta^2$。除以四得到虚部迹，再把两个律的界相加，结合均方估计即得 $128 d_1 A/(2-b)$。

### 原始表上的定量分离

取 $0<A\le1/2$，选择 $n$ 的定向使 $n\cdot\sigma=b$，令 $g=(\sqrt3 n-bs)/\sqrt A$、$e=(\sqrt A\,s-bg)/\sqrt3$。在斜向高度证明中，令 $d_0=1/2-\nu$ 为起始压缩量，$F$ 为垂直于 $s,g$ 的单位轴。有理舍入界的证明给出一个固定池，其重标度矩的凸包包含以重标度起始矩为中心、弗罗贝尼乌斯半径为 $\rho/(60000\sqrt5)$ 的球，其中 $\rho=\min(1,\delta/A)$。事实上，舍入前的内半径为 $\rho/(30000\sqrt5)$，而替代顶点移动至多 $3\rho/10^6$，小于内半径的一半。缩放 $S$ 固定 $s$，并将 $s^\perp$ 乘以 $A^{-1/2}$。池中所有发射都满足严格角度预算与 $c<0$。[舍入矩池](https://github.com/the-omega-institute/trureturing-books/blob/6ac77fb590b97da6086f0a8bfb30237157358d2f/books/omega-unification/en/appendix-g-native-hopf-oblique-height.md#an-oblique-upper-bound-with-exact-rational-moments)

使用有序二点定理中的仿射族 $M(d)$：其迹为 $1-\nu$，$M_{ss}=(1+\nu)/3$，平面压缩为 $dI_P$，且 $F$ 方向没有非对角元。重标度矩为 $SM(d)S/(1+\nu)$。在 $(s,F,g)$ 标架中，$M(d)$ 的导数的 $ss$ 元为零，$FF$ 元为 $1$，$gg$ 元为 $-1$，$sg$ 元为 $-(3+b^2)/(2b\sqrt A)$。最后一式由对 $e^{\mathsf T}M(d)e=d$ 求导得到。由于 $b^2\ge5/2$，重标度并除以 $1+\nu\ge1$ 后，导数的弗罗贝尼乌斯范数至多为 $4/A$。因此 $|d-d_0|\le A\rho/(240000\sqrt5)$ 保证矩仍在同一有理凸包中。池可实现 $[1-\omega,1+\omega]$ 中的每个霍普夫亏量与带符号亏量之比，其中

$$
\omega=\frac{\min(A,\delta)}{120000\sqrt5},\qquad R(d)=2(1-\nu-d).
$$

令 $D$ 为冻结失配矩阵，$\mu(T)=D^{-1}d(T)$、$\mu_*=\inf_T\min_j\mu_j(T)>0$，并令 $a=D^{-1}h_0$，其中滞后向量为 $(h_0)_j=1_{3\nmid j}$、$1\le j\le23$。[一致掩码裕量论证](appendix-g-native-hopf-trace-parity.md#ou-native-hopf-uniform-mask-margin) 在包含端点的闭冻结跨度区间上证明了连续性和正性，所以此下确界是正的最小值。同样的连续性和正性也使冻结的 $d_1(T)$ 具有一致正下界与有限上界。令

$$
\kappa=\min\left\{\frac{\mu_*}{2(1+\|a\|_\infty)},\frac{1}{20(1+\|a\|_1)}\right\},
\qquad \epsilon=\kappa\omega .
$$

面质量 $\epsilon$ 给出 $m_j=\mu_j-\epsilon a_j\ge\mu_j/2>0$，以及 $R_j=(\mu_j-\frac43\epsilon a_j)/m_j$，满足 $|R_j-1|\le\omega/3$。另有 $\epsilon+\sum_jm_j<9/10+1/20$。因此，每个所需的 $R_j$ 都使用同一有理池实现，并留下正的保持质量。两个律使用相同的二元部分与保持部分。四面体面族及其反向族在每个滞后都有相同的有序二点分布。补偿恒等式

$$
D m+\epsilon h_0=d(T),\qquad
D(m_j R_j)_j+\tfrac43\epsilon h_0=d(T)
$$

给出带符号匹配与全平面霍普夫匹配。有限表及其守卫正是有序二点定理中的表与守卫。其面角度为 $\pi/2<\alpha_*(b)+\delta$。[四面体有序二点定理与补偿](https://github.com/the-omega-institute/trureturing-books/blob/dfc41a6235b77e90e02ebfd34723c5485c00dda3/books/omega-unification/en/appendix-g-native-hopf-ordered-pair-laws.md)

对给定时钟，选择一个扭转，使旋转后的坐标为 $(\xi,\eta,\zeta)$，则两个虚部均值之差为 $2\epsilon|\xi\eta\zeta|$。七个固定扭转上的 $|\xi\eta\zeta|$ 最大值在单位球面上连续，并由扭转论证知其处处为正，所以其最小值为正。这证明了一致的 $C_{\mathrm{gap}}\min(A,\delta)$ 间隙。当 $\delta\ge c A$ 且 $c>0$ 固定时，下界关于 $A$ 的阶与上界相同。


### 小余量估计

令 $c_*=-\nu_*(b)$ 为带符号接触标量；它与正的下界间隙常数 $C_{\mathrm{gap}}$ 不同。保留相同的滞后一步精确匹配，以及滞后一步和两步的有序二点律相等条件。由余弦的利普希茨界，相邻角度界蕴含 $c\ge c_*-\delta$，即使角度上界超过 $\pi$ 也成立。在损失权重 $\beta=(1-c)/d_1$ 下，矩不等式给出 $\mathbb E_\beta(c-c_*)\le0$。因此

$$
\mathbb E\!\left[(1-c)(c-c_*)_+\right]
\le d_1\mathbb E_\beta(c_*-c)_+\le d_1\delta .
$$

取 $0\le A\le(2-\sqrt3)/16$，于是 $c_*+1/2=A/[4(2-b)]\le 1/64$。仍用近步阈值 $\Delta<1/4$ 与前述行列式轨道预测量。若一步不是近步，则它到恒等元素及相应非恒等群元素的距离均至少为 $1/4$。两个距离平方公式遂给出 $1-c\ge1/32$ 与 $c+1/2\ge1/32$，故 $c-c_*\ge1/64$。每次出现的滞后一步为这种步的概率至多为 $2048d_1\delta$。

对近的非恒等步，仍用九状态轨道上的坐标 $(a,j)$。$j$ 步对应于最近的相对群元素为恒等的情形。事实上，在轨道证明中，最近相对元素为 $q_0=r^{i+t}$，其中左右指数为 $i,t\in\{-1,1\}$：比较 $q_0r^{-t}$ 与左半单位元确定轴与符号。$j$ 步满足 $i=-t$，而 $a$ 步满足 $i=t$。在近的 $j$ 步上，$1-c=\Delta^2/2$、$c>31/32$，且 $c-c_*>1$。轨道倾斜平方 $\theta^2$ 满足 $\theta^2\le(8/3)(1-c)$。因此，近的 $j$ 步事件上的倾斜平方期望至多为 $8d_1\delta/3$。在完全对齐的轨道上，$j$ 移动是恒等变换，倾斜为零。

固定 $j$，在正倾斜轨道上，令 $R_j$ 为 $p(x_{0,j}),p(x_{1,j}),p(x_{2,j})$ 的行列式减去该三元组的三个循环 $mK$ 项之和。由高度零和性，该三元组有 $J=0$，故 $|R_j|\le12\theta^2$。在同一轨道且同一个 $j$ 的二点上定义修正

$$
B(x_{a,j},x_{a',j})=\frac{R_j}{3}\chi(a'-a).
$$

其余二点及完全对齐轨道上均取零。相同的有限轨道标号保证它可测。在球冠上，它的绝对值不超过 $4\theta^2\le1$。将三个循环 $B$ 项加入前述预测量。对球冠轨道内只使用 $a$ 移动与保持步的三元组，余项 $J$ 以及两个相邻 $L$ 均为零。原长二点修正 $N$ 也为零，因为固定 $j$ 的路径实现每一种相应端点位移。若顶点重复，行列式及每个反对称二点项的循环和均为零。对固定 $j$ 的三个不同顶点，$B$ 的循环和依循环定向等于 $R_j$ 或 $-R_j$。因此，两种情形中修正预测量都精确。对齐轨道原本已精确；球冠外的两个恒等步也给出零行列式与零预测量。

对含至少一个 $j$ 步的近步三元组，修正预测量的行列式误差至多为 $24\theta^2$，由原二次界与三个 $B$ 项得到。在平稳情形下，这些三元组对均值误差的贡献至多为 $24(16/3)d_1\delta=128d_1\delta$，方法是将共同倾斜平方计入任一 $j$ 步出现处。其他三元组的误差至多为 $14$，而出现至少一个非近步的概率至多为 $4096d_1\delta$。一个律的行列式均值误差至多为 $57472d_1\delta$。修正预测量的期望只使用共同的滞后一步和两步有序二点律。除以四并比较两个律后，虚部均值之差至多为 $28736d_1\delta$，实部均值相同。结合 $128d_1 A/(2-b)$ 界与冻结下界构造，得到 $\Theta(\min(A,\delta))$ 阶，适用范围为 $0<A\le(2-\sqrt3)/16$ 与 $0<\delta\le1$，冻结亏量为固定正值 $d_1(T)$。上下界常数可以不同。零余量结论在下确界处的精确匹配存在时成立。
:::
