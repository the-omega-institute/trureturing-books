# 平行霍普夫法向的奇偶阶投影迹

在平行霍普夫法向处，滞后一步的精确匹配强制产生三状态轨道。于是，每个奇数阶有序投影迹的期望都由低一阶的归一化状态联合分布确定。偶数阶则不同：一张固定的 725 行原生表给出相同的三点分布与不同的四投影均值，且对观察平面内所有时钟一致成立。[近平行稳定性定理](appendix-g-native-hopf-parallel-stability.md#ou-native-hopf-parallel-stability-theorem) 定量描述了离开此端点后三投影迹刚性的损失。

## 模型与观察量

固定 $\sigma=(1,1,1)$、$s=\sigma/\sqrt3$ 及原始带符号原生右因子类。原生映射执行首个输出为整数的行。非恒等归一化步形如 $x\mapsto\ell x\bar r_\tau$，其中 $\ell=(1+\alpha)/2$、$\alpha\in\{-1,1\}^3$，以及 $r_\tau=(1+\tau)/2$、$\tau=\pm\sigma$。对实单位向量 $n$，令 $P=n^\perp$、$b=|n\cdot\sigma|$，以及 $\alpha_*(b)=\arccos(-(b-1)^2/[4(2-b)])$。完整整数状态包含相位标签；以下联合律观察保留符号的归一化状态，而不观察整数标签。这些联合律相等比低阶标量迹期望相等更强。

对有限构造，使用冻结的 23 掩码循环失配矩阵 $D$、目标 $d(T)$ 及逆权重 $\mu(T)=D^{-1}d(T)$，其中 $\mu_j(T)>0$ 且 $\sum_j\mu_j(T)<9/10$。所有匹配结论都保留此所钉谱输入的假设。[锐角定理与冻结掩码数据](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

## 轨道刚性给出的奇数阶恢复 {#ou-native-hopf-odd-recovery-theorem}

::: {.theorem #thm-ou-native-hopf-odd-recovery title="平行法向处的奇数阶恢复" status="written-proof" proof="pf-ou-native-hopf-odd-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="The odd-order recovery theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4668"}
令 $P=s^\perp$。若一个平稳律在 $P$ 的每个单位轴处，将正的带符号滞后一步亏量与霍普夫亏量匹配，则几乎每条归一化轨道都位于同一个右轨道 $x\{1,q,q^{-1}\}$，其中 $q=(-1-\sigma)/2$ 的阶为三。对每个单位时钟 $u$、奇数 $m\ge3$ 及有序时刻表 $t_1,\ldots,t_m$，复有序 $m$ 投影迹的期望由该时刻表中至多 $m-1$ 个坐标的全部有序归一化状态律确定。时刻允许重复。特别地，若两个这样的平稳律在滞后一步和两步的有序二点律相同，则它们在时刻 $0,1,2$ 的三投影迹期望相同。假设要求滞后一步精确匹配；不需要全滞后匹配或角度限制。
:::

::: {.proof #pf-ou-native-hopf-odd-recovery}

### 完整的平行轨道论证

使用损失加权相邻律 $\beta$，其密度为 $(1-c)/d_1$，其中 $c$ 为带符号相对标量，$d_1>0$ 为带符号亏量。记 $\nu=-\mathbb E_\beta c$ 及 $M=\mathbb E_\beta[ww^{\mathsf T}/(1-c)]$，选择相对虚部的定向使 $\sigma\cdot w=c-1$。滞后一步精确性给出

$$
\operatorname{tr}M=1-\nu,\qquad
s^{\mathsf T}Ms=(1+\nu)/3,\qquad
M|_P=(1/2-\nu)I_P .
$$

在 $\mathbb R s\oplus P$ 中取全迹，得到 $1-\nu=(1+\nu)/3+2(1/2-\nu)$，故 $\nu=1/2$。带符号约束与 $\|w\|^2=1-c^2$ 蕴含 $(c-1)^2\le3(1-c^2)$，所以每个有贡献的原生标量满足 $c\ge-1/2$。其损失加权均值为 $-1/2$，故在有贡献的步上几乎处处有 $c=-1/2$。带符号约束的等号情形给出 $w=-\sigma/2$。撤销定向约定后，每个有贡献的步都是右乘 $q=(-1-\sigma)/2$ 或 $q^{-1}=(-1+\sigma)/2$。零亏量步满足 $c=1$，不改变归一化状态。由于 $q^3=1$，平稳性及这些概率为一的相邻事件的可数交，保证整条轨迹位于同一个轨道 $x\{1,q,q^2\}$。

对固定时钟，轨道的三个布洛赫向量位于同一个仿射平面。取它们的质心 $a$ 为轨道参考点。对其中任意三个向量 $p_0,p_1,p_2$，多线性给出

$$
\det[p_0,p_1,p_2]
=\det[a,p_1,p_2]+\det[a,p_2,p_0]+\det[a,p_0,p_1],
$$

因为 $\det[p_0-a,p_1-a,p_2-a]=0$。归一化状态确定其轨道，故两个律使用相同的 $a$ 选择。每项都是一个有序归一化状态二点的函数。三个相应二点分布相等便确定行列式的期望；三投影迹的实部已由两两布洛赫内积的均值固定。对连续三元组，平稳性将所需二点间隔归结为一步与两步。

### 全部奇数阶

对单位时钟 $u$，令 $H_s(x)=xs\bar x$、$H_u(x)=xu\bar x$。使用 $\mathcal P(v)=(I+v\cdot\boldsymbol{\sigma})/2$，其中 $\boldsymbol{\sigma}$ 为三个泡利矩阵。轨道轴 $h=H_s(x)$ 沿轨迹不变，并可从每个单独的归一化状态恢复；其质心 $a=(u\cdot s)h$ 也一样。对每个时刻 $t$，写成

$$
P_t=\mathcal P(H_u(x_t)),\qquad
B=\mathcal P(a),\qquad
T_t=P_t-B=\tfrac12(H_u(x_t)-a)\cdot\boldsymbol{\sigma}.
$$

向量 $H_u(x_t)-a$ 垂直于 $h$，因为 $H_u(x_t)\cdot h=u\cdot s$。因此对合 $U=h\cdot\boldsymbol{\sigma}$ 与 $T_t$ 反交换。对任意奇数 $m\ge3$ 和任意有序时刻表 $t_1,\ldots,t_m$，迹的循环性与 $U^2=I$ 给出

$$
\operatorname{tr}(T_{t_1}\cdots T_{t_m})
=\operatorname{tr}(UT_{t_1}\cdots T_{t_m}U)
=(-1)^m\operatorname{tr}(T_{t_1}\cdots T_{t_m})=0 .
$$

按给定顺序展开 $\operatorname{tr}\prod_{i=1}^m(B+T_{t_i})$，只留下由 $m$ 个时间位置的真子集索引的项。非空子集项只使用那些位置的状态，因为 $B$ 可由其中任一个状态计算。空子集项 $\operatorname{tr}(B^m)$ 可从任一观察到的状态读取。因此，复迹的期望由指定时刻表中至多 $m-1$ 个坐标的全部有序归一化状态律确定。时刻重合时，或轴向时钟使每个 $T_t$ 都为零时，论证仍然适用。

:::

在轴向时钟 $u=\pm s$ 处，每个投影在其轨道上恒定，所以所有长度的迹都为一。对非轴向时钟，下文的偶数阶构造在精确平行法向给出正间隙。奇数阶恢复只使用滞后一步精确匹配；偶数阶见证还使用冻结目标和正掩码裕量。

## 偶数阶分离 {#ou-native-hopf-even-order-theorem}

::: {.theorem #thm-ou-native-hopf-fourth-trace title="相同三点律与不同四投影迹" status="written-proof" proof="pf-ou-native-hopf-fourth-trace" repository="https://github.com/the-omega-institute/trureturing-books" source="The even-order separation theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4667"}
存在一张固定的 725 行原始表，以及常数 $\epsilon>0$，与 $P,T,\delta$ 无关，使对每个观察平面、冻结跨度 $T$ 及严格角度余量 $\delta>0$，都有两个完整状态周期至多为 41 的平稳律，精确匹配全部 23 个带符号目标与全平面霍普夫目标，且最大采样带符号角度严格小于 $\alpha_*(b)+\delta$。它们在任意三个时刻的有序归一化状态联合分布相同。对每个单位时钟 $u\in P$，偶律在时刻 $0,1,2,3$ 的有序四投影迹期望，比奇律大一个至少为 $\epsilon/16$ 的实数。同一对律适用于全部这些时钟。若 $b=\sqrt3$，它们在精确角度 $2\pi/3$ 处成立，差值为 $3\epsilon/32$。

对每个偶数 $4\le l\le40$，存在一张独立的 $711+2^l-2$ 行表，以及该阶专属的常数 $\epsilon_l>0$。其两个平稳律的完整状态周期至多为 41，在任意 $l-1$ 个时刻具有相同的有序归一化状态联合律，并满足同样的 23 个指定滞后的精确匹配和角度界。连续有序 $l$ 投影均值间隙至少为 $\epsilon_l\,2^{2-3l/2}$，对 $P$ 中每个单位时钟都成立；在精确平行角度处，它等于 $\epsilon_l(2/3)2^{2-l}(3/4)^{l/2}$。不同阶使用不同的表，且 $\epsilon_4=\epsilon$。在精确平行法向和任意非轴向单位时钟处，间隙仍为正；轴向时钟处每个迹均为一。
:::

::: {.proof #pf-ou-native-hopf-fourth-trace}

### 奇偶分布

循环读取长度为四的二进制字。第一种分布均匀取偶校验的八个字，第二种分布均匀取奇校验的八个字。两者均在循环平移下不变。固定任意 $k<4$ 个不同位后，每个奇偶类还各有 $2^{3-k}$ 种补全。因此，将时间下标模四并处理重复下标后可知，这两个分布在任意三个整数时刻都相同。滞后 $k$ 的共同失配概率为 $h_k=\tfrac12\,1_{4\nmid k}$。

将两个符号映到归一化四元数状态 $x,y$。对时钟 $u$，令 $p(x)=xu\bar x$ 及 $g=|\langle\psi_x,\psi_y\rangle|^2=(1+p(x)\cdot p(y))/2$，其中 $\psi_x,\psi_y$ 为两个布洛赫投影的单位旋量代表。若闭合四符号字沿边发生的符号改变次数为 $m$，则四个秩一投影的有序乘积之迹为 $g^{m/2}$。这是因为两个方向的改变次数相等，相应重叠成共轭对出现。偶类中，两个字满足 $m=0$，四个字满足 $m=2$，两个字满足 $m=4$；每个奇字均满足 $m=2$。因此偶类减奇类的期望为

$$
\frac{2+4g+2g^2}{8}-g=\frac{(1-g)^2}{4}.
$$

### 原生表与冻结权重

锐角定理的 711 行表包含单位保持行。对奇偶分布中的每个非常值循环轨道添加一个带守卫的循环。偶类有以 $0011$ 为代表的四循环，以及以 $01$ 为代表的二循环；字 $0000$ 与 $1111$ 在两个无标签本原载荷上使用单位保持行。奇类有以 $0001$ 与 $0111$ 为代表的两个四循环。这四个新循环使用 14 个不同相位标签，即大于 725 的前 14 个素数，最大标签为 821。在各自奇偶类内，赋予周期 $p$ 的循环概率 $p/8$，并采用均匀的完整状态相位。这恰好实现上述相应均匀字分布。

从零到一的一步使用 $G(X)=rX\bar r$，其中 $r=(1+\sigma)/2$；从一到零使用 $G^{-1}$，相同符号上使用恒等变换。将其输出乘以后继标签与源标签之比。$G$ 与 $G^{-1}$ 均为整数带符号置换并保持本原性。给定本原载荷乘其相位标签，由于源标签与后继标签互素，指定行输出整数向量当且仅当其源标签整除输入标签。按源标签递减排列即可选中预定行。没有新素数标签整除旧标签，也没有大于一的旧标签整除新素数。无标签本原载荷只通过单位保持行。由于标签互异，新增非常值循环首次回返恰在所述周期。总行数为 $711+14=725$。[原生二元提升与守卫论证](https://github.com/the-omega-institute/trureturing-books/blob/6ac77fb590b97da6086f0a8bfb30237157358d2f/books/omega-unification/en/appendix-g-native-hopf-oblique-height.md)

使用锐角定理已有的有理发射对 $(x_i,y_i)$，对应于指定的 $P,\delta$；在 $b=\sqrt3$ 处使用其精确等号对。本原等范数整数代表在归一化之前满足 $y_i=G(x_i)$。在归一化记号下，写 $c_i=\langle x_i,y_i\rangle<0$、$\lambda_i=1-c_i\ge1$，并令 $\beta_i$ 为总和为一的损失权重。记此对的旋量重叠平方为 $g_i(u)$，精确矩压缩给出

$$
\sum_i\frac{\beta_i}{\lambda_i}\,2(1-g_i(u))=1
\qquad (u\in P,\ \|u\|=1).
$$

对 $b<\sqrt3$，该定理在每个严格余量下提供有理混合，包括 $b=0$。对 $b=\sqrt3$，单个等号对满足 $c=-1/2$，相对四元数为 $(-1-\sigma)/2$。它有 $g=1/4$，对 $s^\perp$ 中每个单位时钟成立，且 $\lambda=3/2$。

### 一致的掩码裕量 {#ou-native-hopf-uniform-mask-margin}

对谱核展开使用冻结的经典黎曼猜想。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)在所钉展开式 $K(t)=\sum_j w_j\cos(\gamma_jt)$ 中，权重满足 $w_j>0$ 与 $\sum_j w_j=K(0)<\infty$，这是取 $t=0$ 得到的。各项绝对值由 $w_j$ 控制，故级数一致收敛，$K$ 连续。于是冻结目标 $d_k(T)=1-K(kT/41)/K(0)$ 及其有限线性变换 $D^{-1}d(T)$ 都连续。所钉正性证书给出 $\mu_j(T)>0$，在紧跨度区间 $[0.059999999,0.060000001]$ 的每一点，包括两端点，均成立。因此有限多个连续函数有共同的正最小值 $\mu_*=\min_T\min_j\mu_j(T)$。[冻结余弦展开](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelGlobalStrictPositivity.lean#L38)

令 $a=D^{-1}(h_k)_{k=1}^{23}$，并取

$$
\epsilon=\min\left\{\frac{\mu_*}{2(1+\|a\|_\infty)},\frac{1}{20(1+\|a\|_1)}\right\},
\qquad m_j(T)=\mu_j(T)-\epsilon a_j.
$$

在旧掩码 $j$ 处，两个律都使用循环概率 $m_j\beta_i/\lambda_i$，对应于发射 $i$。赋予发射 $i$ 的奇偶块质量 $\epsilon\beta_i/\lambda_i$，并如上分配到各字。由于 $m_j\ge\mu_j/2$，这些概率非负。其总和至多为 $\sum_jm_j+\epsilon<19/20$，故用共同的单位保持填满剩余质量。奇偶块的带符号贡献为 $\epsilon h$，因为 $\beta_i$ 之和为一。其霍普夫贡献也为 $\epsilon h$，由精确重叠恒等式知这对 $P$ 中每个时钟都成立。旧掩码在两律中都贡献 $Dm$。因此 $Dm+\epsilon h=d(T)$ 验证全部匹配。每个非平凡采样角度都等于某个保留发射对的角度。精确平行角度，以及各个严格斜向或垂直界均得到保持。两个律中的旧掩码与额外保持项完全相同，而每个奇偶块在每个有序三元组上相同，从而得到所述相等性。

总间隙为 $\epsilon\sum_i\beta_i(1-g_i(u))^2/(4\lambda_i)$。由柯西–施瓦茨不等式及 $\sum_i\beta_i/\lambda_i\le1$，

$$
\sum_i\frac{\beta_i}{\lambda_i}(1-g_i(u))^2
\ge
\frac{\bigl(\sum_i\beta_i(1-g_i(u))/\lambda_i\bigr)^2}{\sum_i\beta_i/\lambda_i}
\ge\frac14 .
$$

故间隙在整个平面上一致至少为 $\epsilon/16$。对精确平行发射，它为 $\epsilon(2/3)(3/4)^2/4=3\epsilon/32$。这种分离在精确平行角度仍然存在，此时[奇数阶恢复](#ou-native-hopf-odd-recovery-theorem) 却从有序二点确定三投影迹期望。

### 偶数阶

同一构造分离所有偶数阶 $4\le l\le40$。将长度四替换为长度 $l$ 的均匀奇偶校验类。所得律在任意 $l-1$ 个时刻相同，包括时间余数重复的情况。共同失配向量为 $h^{(l)}=(\tfrac12\,1_{l\nmid k})_{k=1}^{23}$。对每个阶 $l$，在 711 行基表上，为每个非常值旋转类添加一个带标签循环，最小周期为 $p\mid l$，类内概率为 $p/2^{l-1}$，从而形成独立的表。每个轨道按其中每个字增加一行，而两个常值字使用单位保持行，因此新增 $2^l-2$ 行。故阶 $l$ 的表共有 $711+2^l-2$ 行。新增周期不超过 40，原有周期仍至多为 41。标签计数描述的是存在性构造。

对此表取

$$
a^{(l)}=D^{-1}h^{(l)},\qquad
\epsilon_l=\min\left\{\frac{\mu_*}{2(1+\|a^{(l)}\|_\infty)},\frac{1}{20(1+\|a^{(l)}\|_1)}\right\},
\qquad m_j^{(l)}(T)=\mu_j(T)-\epsilon_l a_j^{(l)} .
$$

于是 $m_j^{(l)}\ge\mu_j/2$、$\sum_jm_j^{(l)}+\epsilon_l<19/20$，且 $Dm^{(l)}+\epsilon_l h^{(l)}=d(T)$。这些式子给出正循环质量与正保持质量，并通过相同重叠恒等式实现两种精确匹配。特别地，$\epsilon_4=\epsilon$。

定义 $K=\begin{pmatrix}1&\sqrt g\\\sqrt g&1\end{pmatrix}$、$E=\operatorname{diag}(1,-1)$。对循环字 $w$，其长度为 $l$，沿其闭合边的 $K$ 元素乘积为 $g^{m/2}$，即有序迹。在每个位置插入 $E$ 会将此乘积乘以该字的奇偶符号。展开矩阵迹并利用 $(EK)^2=(1-g)I$，单个发射对中偶类减奇类的期望为

$$
2^{1-l}\operatorname{tr}((EK)^l)=2^{2-l}(1-g)^{l/2}.
$$

对 $W=\sum_i\beta_i/\lambda_i\le1$，在权重 $(\beta_i/\lambda_i)/W$ 下用詹森不等式及相同重叠恒等式，得到 $\sum_i(\beta_i/\lambda_i)(1-g_i)^{l/2}\ge W(1/(2W))^{l/2}\ge 2^{-l/2}$。因此，间隙至少为 $\epsilon_l\,2^{2-3l/2}$，对 $P$ 内所有单位时钟成立。在精确平行角度处，其值为 $\epsilon_l(2/3)2^{2-l}(3/4)^{l/2}$。

对精确平行法向处的非轴向时钟，单个发射对满足 $1-g=(3/4)(1-(u\cdot s)^2)>0$，故其偶数阶间隙为正。在 $u=\pm s$ 处，轨道投影恒定，每个长度的迹均为一。这些事实与上面证明的奇数阶恢复相容。
:::
