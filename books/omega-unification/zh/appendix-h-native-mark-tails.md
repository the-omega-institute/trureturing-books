# 全局原始钟下零点绝对高度的尾概率

只读零点标记，能分辨按指令次数和按用时抽样吗？能。只问“零点的绝对高度是否达到给定门槛”就够了。对每个充分高的门槛，按用时抽到肯定答案的概率都严格较小。即使看不到门的起点，这个差别仍然存在。

若同时读出带符号的零点出现项和当前指令的**完整时长**，还能找回按次数抽样的分布吗？用时越长，指令越容易被看到。用时长的倒数加权并归一化，就能从这对读数的平稳分布[精确恢复全部历元标记律](#ou-mark-duration-recovery)。对事先选定的任一有界复值标记函数 $f$，从同一平稳悬挂独立抽取 $N\ge1$ 次，这样估计历元均值的[均方误差](#ou-mark-duration-risk)至多为 $45(\log 2)\|f\|_\infty^2/N$。

若完整时长只能按格宽 $\epsilon$ 向上取整呢？仍用所报时长的倒数加权。对 $0<\epsilon\le\log 2$，[校正后的总体分布](#ou-mark-rounded-recovery)与历元律的全变差距离小于 $45\epsilon/(4+45\epsilon)$。即使指令可以任意短，[均方误差界](#ou-mark-rounded-risk)中 $1/N$ 的系数也保持不变，只须另加一个随格宽平方趋零的项。

## 零点标记的尾概率不等式 {#ou-mark-tail-law}

**模型与结论。** 沿用[逐因子对半的门](appendix-a-native-factor-halving.md#ou-factor-half-operators)与[全局原始钟](appendix-a-native-factor-halving.md#ou-factor-half-suspension)的 `MODEL`。以下是模型内的手工推导 `ARGUED`。

在有符号有理单位球 $Q=S^3\cap\mathbb Q^4$ 上，用全部 64 个有序门址 $a=(\alpha,\beta)$。两个纯虚三元组的各坐标独立取 $\pm1$，后继重合也分别计数。由四元数乘法取标量部得

$$
\begin{aligned}
M_aq&=(3+\alpha)q(3-\beta)/12,\\
s=s_a(q)&=q\cdot M_aq=(9+\alpha\cdot(q\beta\bar q))/12.
\end{aligned}
$$

各门址共用一个逐点有限、严格正的 Borel 权 $w:(0,1)\to(0,\infty)$，对所有状态和标记都相同。严格守卫 $0<s<1$ 内才取 $b_z(q,a)=w(s)s^z$ 和时长 $\tau=-\log s$，守卫外置 $b_z=0$，不求 $w$ 的值。用[原来的行和与核](appendix-a-native-factor-halving.md#ou-factor-half-degree) $D_z(q)=\sum_a b_z(q,a)$、$K_z(q,a)=b_z(q,a)/D_z(q)$。因 $1/2\le s\le1$，只禁用不动位置。每个 $\beta$ 至多有一个这样的 $\alpha$，故各行和在有限 $z\ge0$ 时有限且正。

这里 $q\beta\bar q$ 和 $\alpha$ 的长度都是 $\sqrt3$，反向和同向分别给出 $s=1/2$ 和 $s=1$，也只有这两种情形能取到相应端点。两侧因子 $3+\alpha,3-\beta$ 的模平方都是 12，故 $M_a$ 保持单位模，$s=1$ 恰指 $M_aq=q$。

令 $H$ 为 [24 个 Hurwitz 单位](#ou-mark-tail-count)，$G$ 为 $q\mapsto lq\bar b$（$l,b\in H$）给出的作用群。若固定所有点，固定 $1$ 先给出 $l=b$，与 $i,j,k$ 交换又迫使 $l=\pm1$。故只有同时翻号不改变作用，共有 $24^2/2=288$ 个不同作用。$q$ 和 $-q$ 仍分别计数。记 $h(Gq)$ 为该轨道能达到的最小正公共坐标分母。取[逐点高度律](appendix-a-native-factor-halving.md#ou-factor-half-degree) $\mu(q)=h(Gq)^{-6}/Z$，其中 $Z=\sum_{q\in Q}h(Gq)^{-6}\in(0,\infty)$。

[完整的零点准备](appendix-a-native-factor-halving.md#ou-factor-half-product)用经典 RH [@thm-ou-ch03-imported-rh] 给出的 $1/2+i\gamma_\ell$，保留正负两侧和每个解析重数位置。任取实中心 $u_0$、宽度 $a_0>0$，令 $p_\ell$ 正比于 $a_0/(a_0^2+(u_0-\gamma_\ell)^2)$，也允许按原准备混合分别归一化的律。该节用计重数的右闭计数式及两侧的二进分段求和证明了归一化和支撑无界。每项概率都正，$0<|\gamma_\ell|<\infty$。只抽一次 $\ell$，沿整条路径保持。固定 $0<\kappa<\infty$，每步用 $K_{z_\ell}$，其中 $z_\ell=\kappa|\gamma_\ell|$。

设 $\Pi(q,\ell)\ge0$ 是任意平稳历元联合律，两边缘为 $\mu,p$。每条边在 $[0,\tau)$ 内一直显示有符号起点，按全部路径的时长一起归一化。令 $\rho_{\rm mark}$ 为此时的标记律。存在有限门槛 $y_0>0$，使每个有限 $y\ge y_0$ 都有

$$
\begin{aligned}
E_y&=\{\ell:z_\ell\ge y\},\\
\rho_{\rm mark}(E_y)&<p(E_y).
\end{aligned}
$$

门槛可依赖于 $w$，换成绝对高度门槛就是 $y_0/\kappa$。不等式比较尾内出现项的总质量，未断言其中每一项都减少。历元上确能[同时实现两个边缘](appendix-a-native-factor-halving.md#ou-factor-half-margins)，这里容许满足条件的全部联合律。我们不要求普通时间的起点律仍为 $\mu$。

**证明思路。** 倾斜量越大，同一沟通类内越偏向短时边。但不同标记可以落在完全不同的类上。我们先比较各类内实际分到的尾部与该类整体的平均用时。然后用高度律给出的两端分布，证明除有限多个类外，各类的平均用时都与全局均值隔开一段距离。这样只须在余下的有限多个类中逐类增大倾斜量。

## 在每个类内比较实际分到的尾部 {#ou-mark-tail-mixtures}

历元概率和期望以下都计入按核所抽的门址，即用 $\Pi(q,\ell)K_{z_\ell}(q,a)$。按[两种归一化及其悬挂证明](appendix-a-native-factor-halving.md#ou-factor-half-suspension)，双向不爆炸，逐边对年龄积分给出

$$
\begin{aligned}
t_\ell(q)&=\sum_{a:\,0<s_a(q)<1}K_{z_\ell}(q,a)\tau(q,a),\\
T&=\sum_{q,\ell}\Pi(q,\ell)t_\ell(q)=\mathbb E\tau,\\
\rho(q,\ell)&=\Pi(q,\ell)t_\ell(q)/T.
\end{aligned}
$$

合法时长都正，最大值 $\log2$ 只在 $s=1/2$ 取得。$\mu(1)>0$，而在 $1$ 处重叠 $5/6$ 的门址对每个标记都有正概率，故 $0<T<\log2$。用距最大时长的差额来比较均值。置

$$
\begin{aligned}
X&=2s-1,\qquad 0\le X<1,\\
\Delta&=\log2-\tau=\log(1+X),\\
B&=\mathbb E\Delta=\log2-T.
\end{aligned}
$$

每个有限门槛都有 $p(E_y)>0$。对上式中的 $\rho$ 求和即得

$$
\frac{\rho_{\rm mark}(E_y)}{p(E_y)}
=\frac{\log2-\mathbb E(\Delta\mid E_y)}{T}.
$$

因此只须证明尾部的平均差额严格大于 $B$。我们将在两者之间放入同一个数 $1/20$。

### 包括零格的边分布 {#ou-mark-tail-edges}

由[合法门字](appendix-a-native-factor-halving.md#ou-factor-half-words)，半步群 $\Gamma=\langle M_a\rangle$ 的轨道恰是闭沟通类。标记持久，故对每个标记都能用[总度判据](appendix-a-native-factor-halving.md#ou-factor-half-degree)。$\mu$ 逐点为正，每类都在至少一个标记下有正质量，所以每类的 $S_C(0)$ 都有限，其中 $S_C(z)=\sum_{q\in C}D_z(q)$。界 $2^{-z}D_0\le D_z\le D_0$ 保证任意有限 $z\ge0$ 下都可归一化。

令 $u_{C\ell}=\sum_{q\in C}\Pi(q,\ell)$。[条件律分类](appendix-a-native-factor-halving.md#ou-factor-half-product)给出

$$
\begin{aligned}
\sum_\ell u_{C\ell}&=\mu(C),\\
\sum_C u_{C\ell}&=p_\ell,\\
\Pi(q,\ell)&=u_{C\ell}\frac{D_{z_\ell}(q)}{S_C(z_\ell)}
\qquad(q\in C).
\end{aligned}
$$

仍要求逐点有 $\sum_\ell\Pi(q,\ell)=\mu(q)$。若 $u_{C\ell}=0$，对应的点质量全为零。只有在 $u_{C\ell}>0$ 时才对这个格作条件化。乘上 $K_{z_\ell}$，行和消去，所得带址边的条件律正是下式在 $z=z_\ell$ 的值。

$$
\begin{aligned}
P_{C,z}(q,a)&=b_z(q,a)/S_C(z)\qquad(q\in C),\\
g_C(z)&=\mathbb E_{P_{C,z}}\Delta .
\end{aligned}
$$

对于 $z'>z$，因共用 $w$，只须将此边律乘以 $s^{z'-z}$ 再归一。故

$$
g_C(z')-g_C(z)
=\frac{\operatorname{Cov}_{P_{C,z}}(\Delta,s^{z'-z})}
{\mathbb E_{P_{C,z}}s^{z'-z}}\ge0.
$$

分母为正。取两个独立样本，两个函数各自的样本差相乘再取期望，得到协方差的两倍。两函数有界且同为 $s$ 的严格增函数，所以只要有两种不同的合法重叠就严格为正，只有一种时为零。

### 可变的类权重 {#ou-mark-tail-weights}

写 $B_C=\sum_\ell u_{C\ell}g_C(z_\ell)/\mu(C)$，即在历元已知所属类时的平均差额。令 $U_C(y)=\sum_{\ell\in E_y}u_{C\ell}$。将类内尾部与全类比较，有

$$
\begin{aligned}
&\mu(C)\left(\sum_{\ell\in E_y}u_{C\ell}g_C(z_\ell)-U_C(y)B_C\right)\\
&\quad=\sum_{\ell\in E_y,\ j\notin E_y}
u_{C\ell}u_{Cj}\big(g_C(z_\ell)-g_C(z_j)\big)\ge0.
\end{aligned}
$$

展开左边，两个下标都在尾内的项互相抵消。双重和的绝对值之和至多 $\mu(C)^2\log2$，余项满足 $z_\ell\ge y>z_j$。等于门槛的出现项全部计入。若尾部或补集在本类的质量为零就取等。两边都有正质量且重叠不止一种时严格不等。整个比较允许类权重随标记变动。

## 高度律带来的严格间隔 {#ou-mark-tail-gap}

先列出本节要用的三个算术事实，随后逐一证明。

- [高度计数](#ou-mark-tail-count)给出每个奇高度 $h$ 的有符号点数 $24h^2\prod_{p\mid h}(1+1/p)$，乘积遍及素因子。只有奇高度。对左乘 $H$ 不变的事件，只用本原整数分子 $q=x/h$、$|x|^2=h^2$ 作均匀平均就得到全层比例。
- [沟通类分类](#ou-mark-tail-classes)给出每个与六互素的正整数 $D$ 恰对应一个类 $C_D$，由高度 $D3^n$ 的全部点组成，$n=0,1,\ldots$。称高度 $D$ 的一层为底层。
- [四平方的方向分布](#ou-mark-tail-directions)给出当 $D$ 趋于无穷且与六互素时，即使指定 $x\bmod3$ 为任一范数模三为一的剩余类，底层本原整数分子的方向 $x/D$ 也趋于圆球上的均匀分布。

### 为什么全局平均用时接近最大值 {#ou-mark-tail-overall}

高度一层恰是 $H$。若一条边两端都在 $H$ 中，重叠便是一个 Hurwitz 单位的实部。合法值只能是 $1/2$，差额为零。因此 $\Delta>0$ 时至少一端在 $H$ 外。平稳性使两端的历元分布都是 $\mu$，所以

$$
B\le 2(\log2)\mu(Q\setminus H).
$$

用点数乘以逐点质量，把其余各层与高度一层相比，得到

$$
\begin{aligned}
\frac{\mu(Q\setminus H)}{\mu(H)}
&=\sum_{\substack{h\ge3\\2\nmid h}} h^{-4}
       \prod_{p\mid h}(1+1/p)\\
&\le\left(\sum_{\substack{k\ge1\\2\nmid k}} k^{-4}\right)
    \left(\sum_{\substack{d\ge1\\2\nmid d}} d^{-5}\right)-1.
\end{aligned}
$$

把乘积展开为无平方因子约数的倒数和，放宽到全部约数，再写 $h=kd$ 即得上界。指数 $j=4,5$ 的奇数和分别至多为

$$
1+3^{-j}+\tfrac12\int_3^\infty t^{-j}\,dt,
$$

因为从五起每项都不超过它前面长为二的区间上的平均值。两界为 $55/54,1955/1944$，乘积减一为 $2549/104976<1/40$。故 $\mu(Q\setminus H)<1/40$，从而 $B<1/20$。

### 底层为何限制长时指令 {#ou-mark-tail-bottom}

用 $\Pr_D$ 表示在历元给定类 $C_D$ 后的概率，仍包括所抽的门址。类间没有边，故给定起点在此类等同于给定终点在此类。由平稳性，两端各自的分布都为 $\mu|_{C_D}/\mu(C_D)$。这里没有假定隐去标记后仍是 Markov 链。

由高度计数，底层以上的总质量与底层质量之比为

$$
(1+1/3)\sum_{n\ge1}3^{-4n}=\frac1{60}.
$$

所以每一端不在底层的概率都是 $1/61$。若两端同在底层，坐标分母都不含三，点积 $s$ 的既约分母也不含三。长时指令要求 $X=2s-1$ 小。两项要求合起来，能选的门址就少了。

对 $0\le t\le1/8$，记 $F_D(t)$ 为底层中存在某个门址使 $s$ 的分母不含三且 $X\le t$ 的起点比例。左乘 $H$ 只会在重叠公式中将 $\alpha$ 作偶数次翻号或循环置换及其复合，故此事件左乘不变。于是可用 $q=x/D$ 的本原整数分子来算。由[三进零层的计算](appendix-a-native-factor-halving.md#ou-factor-half-height)，此处 $N(x)=D^2$ 与三互素，分母条件等价于

$$
\alpha\cdot(x\beta\bar x)\equiv0\pmod3.
$$

固定 $x\bmod3$。模三可逆的 $x$ 把 $\beta$ 变成非零的纯虚向量 $x\beta\bar x$，其平方长度 $3D^4$ 被三整除，故三个坐标都非零。每个 $\beta$ 只有与此向量模三同号或整体反号的两种 $\alpha$ 合格。所得 16 个门址中，$(\alpha,\beta)$ 与 $(-\alpha,-\beta)$ 给出相同重叠。因此取并集时至多需检验八个投影，转移核仍计全部 64 个门址。

在均匀圆球 $S^3$ 上，$q\beta\bar q$ 均匀分布在半径 $\sqrt3$ 的二球面上。因为左乘单位四元数保持圆球测度，而[轴角共轭](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)给出所有三维旋转。相对于 $\alpha$ 方向的极角 $\theta$ 具有正比于 $\sin\theta\,d\theta$ 的分布，故

$$
X=\frac{3+\alpha\cdot(q\beta\bar q)}6
  =\frac{1+\cos\theta}{2}
$$

在 $[0,1]$ 上均匀。边界 $X=t$ 的测度为零，包括 $t=0$。在每个剩余类内，用方向分布的极限对至多八个事件取并集上界，再对有限多个剩余类取加权平均，得 $\limsup_D F_D(t)\le8t$。投影间无须独立。这里和下文的 $D$ 都沿与六互素的正整数趋于无穷。

给定起点在底层时，它逐点均匀。加入两端不在底层的两项例外概率，得到

$$
\begin{aligned}
\Pr_D\{X\le t\}&\le 2/61+(60/61)F_D(t),\\
\liminf_D\Pr_D\{X>t\}&\ge b-8t,\qquad b=59/61 .
\end{aligned}
$$

第二行把 $F_D(t)$ 的系数放大到一。由 $\log(1+X)=\int_0^1\mathbf1_{\{t<X\}}\,dt/(1+t)$，先用 Tonelli，再在固定区间 $[0,b/8]$ 上用 Fatou 引理和 $1/(1+t)\ge8/9$，可得

$$
\begin{aligned}
\liminf_D B_{C_D}
&\ge \frac89\int_0^{b/8}(b-8t)\,dt\\
&=\frac{b^2}{18}>\frac1{20}.
\end{aligned}
$$

最后一步用 $20\cdot59^2=69620>66978=18\cdot61^2$。这个下界只用了端点律。具体地，在积分前也可用 $\max(0,b-F_D(t))$ 代替 $\Pr_D\{X>t\}$ 作下界，得到与边流无关的同一估计。因此充分大的 $D$ 都有 $B_{C_D}>1/20$，且所需的 $D$ 下界可与具体耦合无关。

### 其余各类共用一个有限门槛 {#ou-mark-tail-cutoff}

在其余每个类 $C$ 中选一个合法门址和起点，使重叠 $s_0\ge3/4$。事实上任选起点和 $\beta$，按 $q\beta\bar q$ 的分量符号选 $\alpha$，零位任取，点积为正且至多为三。等于三时两向量相同，翻转一个符号使点积变为一。于是 $3/4\le s_0<1$。

将这一个位置留在归一化分母中，得到

$$
P_{C,z}\{s\le2/3\}
\le\frac{S_C(0)}{w(s_0)}
      \left(\frac{2/3}{s_0}\right)^z
\longrightarrow0.
$$

前因子有限，底数至多 $8/9$。补集上 $\Delta>\log(4/3)>1/20$，最后的不等式可在 $[0,1/3]$ 上积分 $1/(1+t)$ 得到。于是 $g_C(z)$ 最终大于 $1/20$。只取有限多个类所需门槛的最大值，就有一个共同的有限 $y_0>0$。这里只比较有限倾斜量，前因子随 $w$ 而变。

现固定任一有限 $y\ge y_0$。对充分大的 $D$ 用[类内尾部比较](#ou-mark-tail-mixtures)和 $B_{C_D}>1/20$，对余下各类用刚才的逐项界。每类都有

$$
\sum_{\ell\in E_y}u_{C\ell}g_C(z_\ell)\ge U_C(y)/20,
$$

且 $U_C(y)>0$ 时严格大于。各项非负，左边至多 $U_C(y)\log2$。可数个 $U_C(y)$ 之和为 $p(E_y)>0$，故至少一项为正。求和后仍严格，除以尾概率得

$$
\mathbb E(\Delta\mid E_y)>1/20>B .
$$

代回[概率比](#ou-mark-tail-mixtures)便得到所述方向的严格不等式。下面补全所用的算术证明。先数点，再用一个固定模数的四平方估计处理两件事。它在模 $D^2$ 下给出沟通类所需的乘子，在模三下给出底层的方向分布。

## 每层有多少个有符号点 {#ou-mark-tail-count}

由[分母中因子二的消去](appendix-a-native-factor-halving.md#ou-factor-half-height)，高度就是最小正分母的奇数部分。为同时计入整数和半整数分子，取 Hurwitz 整四元数环

$$
\mathcal O=\mathbb Z^4\cup(\mathbb Z+\tfrac12)^4.
$$

范数 $N(A)=A\bar A$ 取整数值，半整数情形用四个奇平方之和被四整除即可。共轭保持此环。加法群由坐标单位和 $\eta=(1+i+j+k)/2$ 生成，$\eta^2=\eta-1$，两侧乘坐标单位只作带符号的置换，故乘法也封闭。单位恰为范数一的元素 $H$。

### 左理想与奇模数下的矩阵 {#ou-mark-tail-ideals}

每个非零左理想都形如 $\mathcal O A$。在理想中取范数最小的非零元 $A$。任取理想中的 $Y$，用 $\mathcal O$ 中一点 $B$ 逼近 $YA^{-1}$，使距离严格小于一。逐坐标取最近整数时距离至多为一，等号只在四个坐标都为半整数时出现，那时可直接取该点。故余项 $Y-BA$ 属于理想且范数小于 $N(A)$，只能为零。右乘 $A$ 在四维把长度放大 $\sqrt{N(A)}$ 倍，比较格的基本域体积给出指数 $[\mathcal O:\mathcal O A]=N(A)^2$。

对任一奇数 $m>1$，模 $m$ 有环同构

$$
\mathcal O/m\mathcal O\simeq M_2(\mathbb Z/m\mathbb Z).
$$

先取 $u^2+v^2\equiv-1\pmod m$。模每个素因子 $p$，平方集与负一减平方集各有 $(p+1)/2$ 个元素，故相交。解的某一坐标非零。若已有模 $p^j$ 的解，在该坐标 $c$ 上加 $p^j t$，平方和的增量模 $p^{j+1}$ 为 $2cp^j t$。$2c$ 模 $p$ 可逆，故可选 $t$ 逐位提升。最后用中国剩余定理合并。

由于二可逆，四个坐标单位在模 $m$ 下就是一组基。将 $1$ 送到单位矩阵，令

$$
\begin{aligned}
i&\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\\
j&\longmapsto\begin{pmatrix}u&v\\v&-u\end{pmatrix}.
\end{aligned}
$$

两矩阵平方均为 $-I$ 且反对易。它们与 $I$ 及二者之积张成全体矩阵，因为对称无迹部分的两个方向 $(u,v),(v,-u)$ 的行列式为一，而二可逆。迹是标量坐标的两倍，故共轭对应伴随矩阵，范数对应行列式。

### 从行生成的直线数到点数 {#ou-mark-tail-lines}

以下 $p$ 均指素数。奇高度 $h$ 的点恰为 $A/h$，其中

$$
\begin{aligned}
&A\in\mathcal O,\qquad N(A)=h^2,\\
&A\notin p\mathcal O\quad(p\mid h).
\end{aligned}
$$

确实，最小分母只能是 $h$ 或 $2h$，后一种的本原分子四坐标全奇，故 $hq\in\mathcal O$。在奇素数处二为单位，所以能约去某个 $p\mid h$ 当且仅当 $hq\in p\mathcal O$。这也证明了反向。

设 $h>1$。将这样的 $A$ 模 $h^2$ 化为矩阵。在每个 $p^e\Vert h^2$ 上，它有一个单位元素作主元，行列式为零。用主元所在行消去另一行的对应分量，剩余分量由行列式为零也消失。于是两行生成一条直线，即由有单位坐标的行生成的秩一直和项。各个素数幂上的直线由中国剩余定理合并。

因 $\bar A A=h^2$，左理想 $\mathcal O A$ 包含 $h^2\mathcal O$。它模 $h^2$ 的像恰为两行都在该直线上的全体矩阵，因为左乘可独立地对两行作线性组合。反过来，指定这样一条直线，取这批矩阵的原像就得到左理想。每行在 $h^4$ 种可能中有 $h^2$ 种，故指数为 $h^4$。其生成元的范数必为 $h^2$，且在每个 $p\mid h$ 处都不被 $p$ 整除，否则理想中所有矩阵模该素数都为零。所得行直线也就是原来指定的直线。

同一左理想的生成元彼此为左倍数，范数相同，故恰差一个左单位。模 $p^e$ 时有单位坐标的行有 $p^{2e}-p^{2e-2}$ 个。生成同一直线的行恰为其中一行的 $p^e-p^{e-1}$ 个不同单位倍。因此直线总数为

$$
\prod_{p^e\Vert h^2}
\frac{p^{2e}-p^{2e-2}}{p^e-p^{e-1}}
=h^2\prod_{p\mid h}(1+1/p).
$$

每个非零生成元左乘 $H$ 得 24 个不同点。$h=1$ 时直接有 24 个单位，与空乘积一致。

每个左单位轨道都有整数分子代表，因为消去二只用了左乘。整数分子的范数是奇平方，模四可知恰有一个奇坐标。八个轴向单位保持整性，十六个半整数单位都使每个坐标成为非整数的半整数。因此每轨道**恰有八个**整数分子。左乘不变的事件在这三分之一的代表中和全层中占比相同，状态本身仍逐点计数。特别地，本原整数向量的总数为

$$
N_h^*=8h^2\prod_{p\mid h}(1+1/p)\ge8h^2 .
$$

这个下界没有用沟通类分类。

## 高度中与六互素的部分恰好标识沟通类 {#ou-mark-tail-classes}

记 $\mathcal O_3=\mathcal O[1/3]$，$\mathcal U=\{U\in\mathcal O_3:N(U)=1\}$。先说明 $\Gamma$ 可以在左右两侧独立地乘以任意 $\mathcal U$ 中的元素。令

$$
\begin{aligned}
F_\alpha&=(3+\alpha)/2,\\
N(F_\alpha)&=3,\\
v_\alpha&=F_\alpha/\sqrt3 .
\end{aligned}
$$

由[半步群的偶长词分解](appendix-a-native-factor-halving.md#ou-factor-half-words)，平方给出原门，故可单侧乘以 $H$。另一侧用逆元对补齐，就能单侧实现任意偶长的 $v_\alpha$ 词。右因子在作用时要取共轭，而共轭恰是单位范数群中的求逆。

模三时 $F_\alpha$ 给出非零、迹和行列式都为零的二阶矩阵。因此矩阵秩为一，平方为零，核等于像。两个这样的矩阵若行直线相同，核便相同，像也相同。它们从同一个一维商空间映到同一条直线，所以成比例。模三的非零比例只有 $\pm1$，故符号三元组按整体正负配对，恰给出四条不同的行直线，也就是全部四条。

左理想 $\mathcal O F_\alpha$ 包含 $3\mathcal O$，模三的像是两行都在对应直线上的全体矩阵。任一范数被三整除的元素模三后秩至多一，所以可在右边提出某个 $F_\alpha$，零矩阵也可以。每次除法使范数除以三。对 $A/3^n\in\mathcal U$，$A\in\mathcal O$ 的范数是 $3^{2n}$。连续提出 $2n$ 个因子后只余一个 Hurwitz 单位，故 $A/3^n$ 是一个单位乘以偶长的 $v_\alpha$ 词。这就证明了两侧乘子的可用性。

### 从模平方的行直线到精确的有理点 {#ou-mark-tail-lifting}

[高度分解](appendix-a-native-factor-halving.md#ou-factor-half-height)已证明 $h(Gq)=D3^n$ 中与六互素的 $D$ 在每条 $\Gamma$ 轨道上恒定。反过来，取 $D$ 相同的 $q,q'$，令

$$
\begin{aligned}
A&=Dq,\\
A'&=Dq',\\
N(A)&=N(A')=D^2 .
\end{aligned}
$$

二者都在 $\mathcal O_3$ 中，因高度精确，在每个 $p\mid D$ 处模 $p$ 都非零。设 $D>1$，固定 $m=D^2$。三模 $m$ 可逆，故上述矩阵表示仍适用，$A,A'$ 各生成一条行直线。

**提升乘子。** 对任一与六互素的固定 $m>1$，$\mathcal U$ 模 $m$ 映满 $\mathrm{SL}_2(\mathbb Z/m\mathbb Z)$。确实，把给定矩阵写成范数模 $m$ 为一的四元数 $r$。由有限单位群中三的周期性，有任意大的 $R=3^n\equiv1\pmod m$。由下一节的[固定模数计数](#ou-mark-tail-directions)，对充分大的这种 $R$，存在本原整数向量 $x\equiv r\pmod m$ 且 $N(x)=R^2$。于是 $x/R\in\mathcal U$ 模 $m$ 正是 $r$。这里先固定 $D$，无需对增长的模数作一致估计。

在每个素数幂分量上，将两条直线的生成行各补成行列式一的矩阵的首行，有单位坐标就能做到。以第一矩阵的逆乘第二矩阵，所得右乘子把第一条行直线送到第二条。用中国剩余定理合并，再按上段提升为 $U\in\mathcal U$。模 $D^2$ 时，$A'$ 的每行都是 $AU$ 的行的线性组合。由 $(AU)\overline{AU}=D^2$ 得 $A'\overline{AU}\equiv0\pmod{D^2}$。因此

$$
\begin{aligned}
V&=\frac{A'\overline{AU}}{D^2}\in\mathcal O_3,\\
N(V)&=1,\\
VqU&=q'.
\end{aligned}
$$

最后一式由 $V(AU)=A'$ 得出。$D=1$ 时取 $U=1$，无需任何同余就能用同一公式。故每个 $C_D$ 内两点都在同一轨道，进而由合法门字互通。[高度计数](#ou-mark-tail-count)保证每个所列的层都非空。

## 固定模数下四平方的剩余类与方向 {#ou-mark-tail-directions}

固定奇数 $m>1$，令 $R$ 取与 $m$ 互素的正奇数。设

$$
\mathcal A_R=\{r\in(\mathbb Z/m\mathbb Z)^4:|r|^2\equiv R^2\pmod m\}.
$$

记 $N_R^*(r)$ 为 $|x|^2=R^2$、$x\equiv r\pmod m$ 的本原整数向量数。对每个 $r\in\mathcal A_R$ 及 $0<\epsilon<1/4$，有

$$
N_R^*(r)=\frac{N_R^*}{|\mathcal A_R|}+O_{m,\epsilon}(R^{7/4+\epsilon}).
$$

在每个这样的剩余类内，$x/R$ 的均匀经验分布趋于 $S^3$ 的归一化圆球测度。[独立的点数下界](#ou-mark-tail-count) $N_R^*\ge8R^2$ 将保证充分大时每个允许的剩余类都出现。

先不要求本原性。对四元实齐次多项式 $P$，写

$$
S_r(P)=\sum_{\substack{x\in\mathbb Z^4,\ |x|^2=R^2\\x\equiv r\ (m)}}P(x/R).
$$

若 $P$ 的球面均值为零，我们要证 $S_r(P)=O_{P,m,\epsilon}(R^{7/4+\epsilon})$。若 $P=1$，对任意允许的 $r,r'$，要证差 $S_r(1)-S_{r'}(1)$ 满足同一界。这样安排是为了在估计前先消去零频。

### 把圆分成有理数附近的小弧 {#ou-mark-tail-arcs}

本节用 $q$ 表示分母。置 $e(v)=\exp(2\pi i v)$，$e_q(v)=e(v/q)$，并定义

$$
\begin{aligned}
f_t(v)&=P(v)\exp(-\pi|v|^2)e(t|v|^2),\\
\widehat f_t(\xi)&=\int_{\mathbb R^4}f_t(v)e(-v\cdot\xi)\,dv .
\end{aligned}
$$

整数频率的正交性给出

$$
\begin{aligned}
&\exp(-\pi)S_r(P)\\
&\quad=\int_{\mathbb R/\mathbb Z} e(-R^2\theta)
\sum_{x\equiv r\ (m)} f_0(x/R)e(\theta|x|^2)\,d\theta .
\end{aligned}
$$

高斯衰减保证绝对收敛。积分只留下 $|x|^2=R^2$，此时高斯因子正是 $\exp(-\pi)$。

在圆上按顺序列出分母 $q\le R$ 的既约分数 $b/q$，相邻两分数以分子、分母分别相加所得的分数为界。对 $q>1$，左右邻居的分母 $q_-,q_+$ 分别是 $(R-q,R]$ 中同余于 $b^{-1},-b^{-1}\pmod q$ 的唯一整数。事实上，取分子 $(bq_--1)/q,(bq_++1)/q$，与原分数构成的行列式绝对值为一。严格夹在其间的分数，其分子分母向量在这组整基下的系数均为正整数，故分母至少是两分母之和，超过 $R$。

于是小弧向左和向右的长度分别为 $1/[q(q+q_-)]$ 和 $1/[q(q+q_+)]$。在 $0/1$ 两边的相邻分母都是 $R$。略去零测的分界点，弧内位移 $\delta=\theta-b/q$ 满足 $|\delta|\le1/(qR)$。固定 $q>1$ 和非零 $\delta$ 时，要求弧容纳该位移，只是给相应一侧的邻居分母一个上界。因此入选的 $b$ 恰为逆元落在模 $q$ 的某个循环区间内的单位，负号只反转区间。$\delta=0$ 时全部入选。

### 陪集展开与零频消去 {#ou-mark-tail-cosets}

取 $t=R^2\delta$，在每条弧上将 $x$ 按模 $mq$ 的向量 $c$ 分组。被积函数化为

$$
\begin{aligned}
&e(-R^2\delta)e_q(-bR^2)\left(\frac{R}{mq}\right)^4\\
&\quad{}\times\sum_{k\in\mathbb Z^4}\widehat f_t(Rk/(mq))G_r(b,q,k),\\
&G_r(b,q,k)=\sum_{\substack{c\bmod mq\\ c\equiv r\ (m)}}
 e_q(b|c|^2)e_{mq}(k\cdot c).
\end{aligned}
$$

具体地，将 $f_t(x/R)$ 按各坐标周期 $mq$ 作周期化。对一个周期积分并换元，得第 $k$ 个 Fourier 系数 $(R/(mq))^4\widehat f_t(Rk/(mq))$。在 $c$ 处求值给出正号相位 $e_{mq}(k\cdot c)$。高斯及各阶导数快速衰减，周期化后反复分部积分给出绝对可和的系数。固定 $R$ 时小弧有限，$t$ 有界，这些估计在各弧上一致，故能逐项积分。

为说明级数确实还原周期函数，在缩放后的单位环面上用四个一维 Fejér 核的乘积作卷积。一维核 $n^{-1}|\sum_{j=0}^{n-1}e(ju)|^2$ 积分为一，由几何级数公式，在零的任意邻域外质量趋零。乘积核也如此。由一致连续性，卷积一致趋于原函数。核是三角多项式，故系数相同的两个连续函数卷积后相同，取极限即相同。

若 $P$ 齐次且球面均值为零，按半径积分即得 $\widehat f_t(0)=0$。对计数差，只须证明 $G_r(b,q,0)$ 与允许的 $r$ 无关。模 $m$ 时 $r'\bar r/R^2$ 的范数为一，左乘把 $r$ 送到 $r'$。将此四元数提升到模 $mq$ 且仍使范数为一。在 $m$ 的每个素因子处，至少有一个坐标是单位，二倍该坐标也为单位，按上面的逐位修正法即可提升到所需幂次。在其余素数幂上取恒等元，再用中国剩余定理合并。因此即使 $m,q$ 不互素，左乘仍以共轭为逆，在两个求和集合间给出保范数的双射，二次相位相同。零频于是消去。

### 对入选分子求和 {#ou-mark-tail-sums}

令 $d$ 为所有满足 $p\Vert q$ 且 $p\nmid 2mR$ 的素数的乘积，写 $q=d n$，则 $(d,n)=1$。记 $\omega(d)$ 为不同素因子个数。令 $\mathcal I(q,\delta)$ 为上文入选的既约分子集合。对固定的 $q,\delta,k,r$，我们将证明

$$
\begin{aligned}
&\left|\sum_{b\in\mathcal I(q,\delta)}
   e_q(-bR^2)G_r(b,q,k)\right|\\
&\qquad\ll_m \log(2q)\,q^3\,2^{\omega(d)}d^{-1/4}.
\end{aligned}
$$

$q=1$ 时只有一项且模 $m$ 的 $c$ 已指定，界显然成立。$q>1$ 时在 $b^{-1}$ 上展开循环区间的示性函数。以 $1/q$ 归一的 Fourier 系数，常数项至多为一，其余由几何和公式在 $1\le j<q$ 时至多为 $O(1/\min(j,q-j))$，因为 $|1-e_q(j)|=2|\sin(\pi j/q)|$。系数绝对值之和为 $O(\log(2q))$。故只须对附加因子 $e_q(jb^{-1})$ 的完全和给出与 $j$ 无关的界。

取 $r$ 的整数代表，把 $c$ 写成 $r+my$，$y$ 走遍模 $q$ 的四维向量。这一参数化不要求 $m,q$ 互素。除去常数因子 $e_{mq}(k\cdot r)$，对模 $q$ 的单位 $b$ 和向量 $y$ 所求和的项为

$$
e_q\big(b(|r+my|^2-R^2)+k\cdot y+jb^{-1}\big).
$$

中国剩余定理把和分成模 $n$ 与各个模 $p\mid d$ 的因子。对每个互素分量，局部相位乘以其余分量乘积在该模下的逆元。

**模 $n$ 的因子。** 固定单位 $b$ 后每个坐标给出二次和，二次项系数 $A$ 是 $m^2$ 乘一个单位。对任意线性项系数 $B'$，

$$
\left|\sum_{v\bmod n}e_n(Av^2+B'v)\right|^2
\le n\gcd(2A,n).
$$

展开模平方，令两个变量相差 $h$，剩余的线性和除非 $2Ah\equiv0\pmod n$ 都为零。合格的 $h$ 有 $\gcd(2A,n)\le2m^2$ 个。四个坐标相乘，再对至多 $n$ 个 $b$ 求和，得 $O_m(n^3)$，也包括偶模数。模数一的因子取一。

**模 $p\mid d$ 的因子。** 记局部相位的单位乘子为 $c_p$。换元 $v=r+my$，线性项系数向量为 $c_p m^{-1}k$。逐坐标配方，略去一个与 $b$ 无关、模长为一的因子，得到

$$
\begin{aligned}
&\sum_{b\in\mathbb F_p^\times}G(c_p b)^4
 e_p(Ab+B'/b),\\
&A=-c_p R^2,\\
&B'=c_p\left(j-\frac{|k|^2}{4m^2}\right),\\
&G(a)=\sum_{v\bmod p}e_p(av^2).
\end{aligned}
$$

这里分式在 $\mathbb F_p$ 中计算。$a\ne0$ 时，模平方的差分计算只留下 $h=0$，故 $|G(a)|=\sqrt p$。令 $\chi$ 为二次特征，$\chi(0)=0$。用 $1+\chi(v)$ 计平方根，常数部分求和为零，特征部分以 $av$ 换元得 $G(a)=\chi(a)G(1)$。所以四次幂与 $b$ 无关，模为 $p^2$。

余下的和记为 $K(A,B')=\sum_{b\ne0}e_p(Ab+B'/b)$。对 $A\ne0$，有 $|K(A,B')|\le2p^{3/4}$。为此把 $|K|^4$ 对所有 $A,B'\bmod p$ 求和。由正交性，结果等于 $p^2$ 乘以满足以下条件的两个有序对的选法数。四个元素都非零，两对的和相同，倒数和也相同。若公共和非零，除以倒数和就得到积，故每个第一对至多对应两种第二对。若公共和为零，两对共 $(p-1)^2$ 种选法。因此

$$
\sum_{A,B'\bmod p}|K(A,B')|^4\le3p^2(p-1)^2.
$$

缩放变量可知 $(uA,B'/u)$ 处的值相同，$u\ne0$ 给出 $p-1$ 个不同参数对。故 $|K(A,B')|^4\le3p^2(p-1)$，也包括 $B'=0$。这里 $A=-c_pR^2\ne0$，乘回四次幂得到局部界 $2p^{3-1/4}$。将各因子相乘，再计入区间展开的代价，就得到本节开头的界，$d=1$ 时取空乘积。

### 非零频率的总贡献 {#ou-mark-tail-frequencies}

对某个 $c>0$ 有

$$
|\widehat f_t(\xi)|\ll_P(1+|t|)^{-2}
\exp\left(-\frac{c|\xi|^2}{(1+|t|)^2}\right).
$$

先取 $P=1$，令 $a=1-2it$，变换为 $a^{-2}\exp(-\pi|\xi|^2/a)$。事实上，对实 $a>0$，一维高斯变换 $F$ 分部积分后满足 $F'(\xi)=-2\pi\xi F(\xi)/a$，将积分平方后用极坐标得 $F(0)=a^{-1/2}$。取四维乘积，再由局部高斯控制下的解析延拓，公式在 $\operatorname{Re}a>0$ 仍成立。乘以坐标相当于对相应频率求导再除以 $-2\pi i$，同一控制允许积分下求导。因 $|a|\ge1$，多项式带来的因子至多是常数乘 $(1+|\xi|/|a|)$ 的固定次幂。由 $\operatorname{Re}(1/a)=|a|^{-2}$，减小指数中的正常数即可吸收这些幂。

对 $u>0$，

$$
\sum_{k\in\mathbb Z^4\setminus\{0\}}\exp(-c|k|^2/u^2)\ll_c u^4.
$$

$u\ge1$ 时四个一维和分别与积分比较即可。$u<1$ 时先提出 $\exp(-c/(2u^2))$，余下用 $u=1$、常数 $c/2$ 的高斯和控制，提出的因子是 $O_c(u^4)$。取 $u=mq(1+|t|)/R$，于是

$$
\begin{aligned}
&\int_{|t|\le R/q}\sum_{k\ne0}|\widehat f_t(Rk/(mq))|\,dt\\
&\qquad\ll_{P,m}(q/R)^4\int_0^{R/q}(1+t)^2\,dt
\ll_{P,m}q/R,
\end{aligned}
$$

这里 $R/q\ge1$。在同一个 $q,\delta$ 处先对入选的 $b$ 求和，此时变换因子与 $b$ 无关。将[分子和的界](#ou-mark-tail-sums)与上式合并，计入 $d\delta=dt/R^2$，幂次部分给出 $R^{-2}(R/q)^4 q^3(q/R)=R$。因此两种应用的非零频率总贡献都至多为常数乘

$$
R\sum_{q\le R}\log(2q)\,2^{\omega(d)}d^{-1/4}.
$$

固定 $n$，先对 $d\le R/n$ 求和。任取 $\eta>0$，有 $2^{\omega(d)}\ll_\eta d^\eta$，只须将满足 $p^\eta<2$ 的有限多个素数吸收到常数中。由 $\sum_{d\le Y}d^{-1/4}\ll Y^{3/4}$，这部分除对数外至多为 $O_\eta(R^\eta(R/n)^{3/4})$。

可能的 $n$ 中，整除 $2mR$ 的素数可有任意指数，其余素数一旦出现，指数至少为二。记这些 $n$ 的集合为 $\mathcal N$。因此

$$
\begin{aligned}
\sum_{n\in\mathcal N} n^{-3/4}
&\le\prod_{p\mid 2mR}(1-p^{-3/4})^{-1}\\
&\quad{}\times\prod_{p\nmid 2mR}
\left(1+\frac{p^{-3/2}}{1-p^{-3/4}}\right)
\ll_{m,\eta} R^\eta .
\end{aligned}
$$

第二个乘积由 $\sum_{j\ge2}j^{-3/2}<\infty$ 一致控制。第一个乘积中充分大的素数各贡献至多 $p^\eta$，这些不同素数的积至多为 $2mR$，小素数的代价有固定上界。取 $\eta=\epsilon/3$，再用 $\log(2R)\ll_\eta R^\eta$，得到要求的 $O_{P,m,\epsilon}(R^{7/4+\epsilon})$。

### 除去公因子，再取方向极限 {#ou-mark-tail-primitive}

若素数整除 $x$ 的全部坐标，它也整除 $R$。对 $R$ 的素因子作容斥。对每个无平方因子的 $l\mid R$，在 $l$ 整除全部坐标的项中改用 $x/l$，半径变为 $R/l$，剩余类变为 $l^{-1}r\bmod m$。因 $(R,m)=1$，逆元存在，新剩余类在新半径下仍允许，方向不变。由 $\sum_{l\ge1}l^{-7/4-\epsilon}<\infty$，均值为零的和与计数差在限制到本原点后都保持同阶误差，半径一可直接放入常数。

对计数差的第二个剩余类取平均，就得到本节开头的计数式。因 $|\mathcal A_R|\le m^4$ 且 $7/4+\epsilon<2$，每个允许的剩余类最终都有至少常数乘 $R^2$ 个本原点。除以本类点数，球面均值为零的齐次多项式的平均值趋于零。

对于偶次齐次多项式，减去球面均值乘以 $|v|^{\deg P}$ 就归到刚才的情形。奇次的球面均值由反足对称性为零。按次数相加，就有任意多项式的平均值收敛。要处理球面连续函数 $f$，在 $[-1,1]^4$ 的非零点用 $f(v/|v|)\min(1,2|v|)$ 延拓，在零点取零。把立方体缩放到 $[0,1]^4$，在每个点以四个坐标为成功概率，取四个独立的 $n$ 次二项试验的成功比例。延拓函数在此随机向量上的期望由二项展开是坐标的多项式。四个比例的方差之和至多 $1/n$，故距给定点超过 $\delta>0$ 的概率至多 $1/(n\delta^2)$。用函数的一致连续性控制近处，以两倍上确界范数乘该概率控制远处，就得到一致多项式逼近。这证明了连续函数的方向极限。

最后，对[底层投影](#ou-mark-tail-gap)的事件 $X\le t$，分别在 $[t-\delta,t]$ 与 $[t,t+\delta]$ 上用从一线性降至零的连续函数作下、上界，区间外向两侧延拓为一和零。先取方向极限，再令 $\delta\downarrow0$，因 $X=t$ 的圆球测度为零，两界相合。这里固定 $m=3$ 而取 $R=D$。先前[提升乘子](#ou-mark-tail-classes)时固定 $m=D^2$ 而取 $R=3^n$，只用了计数部分。至此严格尾概率不等式的两个算术用途都已得到证明。

## 从完整时长恢复历元标记律 {#ou-mark-duration-recovery}

**观测假设。** 沿用[尾概率不等式的全部条件](#ou-mark-tail-law)，以下仍是 `MODEL` 内的手工推导 `ARGUED`。对每个允许的共用权、完整零点准备和有限正增益，取任一满足条件的平稳历元联合律 $\Pi$。不要求每个权都容许这样的联合律。标记与沟通类可以相关，也允许[类与标记的格子](#ou-mark-tail-edges)质量为零。

记 $\mathcal L$ 为可数的零点出现项集。在普通时间只读出 $(\ell,r)$。其中 $\ell\in\mathcal L$ 区分正负号和同一零点的各个重数位置，$r=\tau(q,a)$ 是当前指令从开始到结束的实际总用时。起点、门址、沟通类、已经过的时间和剩余时间都不可见。这里把完整时长作为额外读数，未假定已有相应的物理探针。

同一对量在指令历元和普通时间的分布分别记为 $P_0,P$，定义在离散的 $\mathcal L$ 与 Borel 区间 $(0,\log 2]$ 的乘积上。对合法门址 $a\in\mathcal A(q)$，记

$$
\Lambda(q,\ell,a)=\Pi(q,\ell)K_{z_\ell}(q,a).
$$

[全局悬挂](appendix-a-native-factor-halving.md#ou-factor-half-suspension)在 $0\le v<\tau$ 上的质量元是 $\Lambda(q,\ell,a)\,dv/T$，其中[同一个均值](#ou-mark-tail-mixtures)满足 $0<T=\mathbb E_\Lambda\tau<\log 2$。对任一非负可测函数 $g$，先积掉年龄 $v$，端点为零测集，得到

$$
\begin{aligned}
\int g\,dP
&=\frac1T\sum_{q,\ell}\sum_{a\in\mathcal A(q)}
  \Lambda(q,\ell,a)\,\tau\,g(\ell,\tau)\\
&=\frac1T\int r\,g(\ell,r)\,dP_0 .
\end{aligned}
$$

各门址分别计数。即使许多条边给出同一对读数，它们也都乘上同一个 $r/T$。上式从非负简单函数由单调收敛得到，非负各项可任意换序。零格不贡献质量，无须在其上取条件律。因 $0<r/T<\infty$，两律的零测集相同。

取 $W=1/r$。对任意 $E\subseteq\mathcal L$，代入 $W$ 和 $W\mathbf 1_{\{\ell\in E\}}$。历元各行门址概率和为一，$\Pi$ 的标记边缘为 $p$，故

$$
\begin{aligned}
m&=\mathbb E_P W=1/T,\\
\mathbb E_P[W\mathbf 1_{\{\ell\in E\}}]&=p(E)/T,\\
\mathcal R(P)(E)
&=\frac{\mathbb E_P[W\mathbf 1_{\{\ell\in E\}}]}{\mathbb E_P W}=p(E).
\end{aligned}
$$

分母有限且正。对不交并的部分和用单调收敛，可知 $\mathcal R(P)$ 是可数可加的概率律。即便倾斜量相同，各出现项也逐项恢复。这个比值只用观测律 $P$，不用输入 $p,w,\kappa,\Pi,T$ 或任何条件平均用时。原始读数仍满足 $P(\ell\in E_y)<\mathcal R(P)(E_y)$（每个充分高的有限 $y$），[原始起点律也仍然改变](appendix-a-native-factor-halving.md#ou-factor-half-global-clock)。

### 短指令的倒数权有多大 {#ou-mark-duration-moment}

固定一个门址，[有理点的稠密性](appendix-a-native-factor-halving.md#ou-factor-half-clock)允许 $x>0$ 趋于零，此时 $s=1-x/2$ 从下方趋于一。每个这样的起点都有正的 $\mu$ 质量，合法门址在各个有限倾斜量下都能以正概率选到。因此 $W$ 没有统一上界。要控制抽样误差，只需估计

$$
\mathbb E_P W^2=\frac1T\,\mathbb E_\Lambda\frac{1}{\tau} .
$$

这是上面的非负积分公式取 $g=1/r^2$，尚未假定二阶矩有限。关键是用有理点的高度控制它能走的最短指令。

令 $h=h(Gq)$。由[奇高度的表示](#ou-mark-tail-lines)，$A=hq$ 属于 [Hurwitz 整四元数环](#ou-mark-tail-count) $\mathcal O$，允许四个坐标都是半整数。用[半步因子](#ou-mark-tail-classes) $F_\alpha=(3+\alpha)/2\in\mathcal O$，取 $U=F_\alpha A\overline{F_\beta}$。因 $\mathcal O$ 对乘法和共轭封闭，$U\in\mathcal O$。于是

$$
\begin{aligned}
M_aq&=\frac{U}{3h},\\
6h^2s&=2A\cdot U\\
&=|A+U|^2-|A|^2-|U|^2\in\mathbb Z ,
\end{aligned}
$$

最后一步用了 $\mathcal O$ 中每个元素的模平方都是整数。合法时 $6h^2(1-s)$ 是正整数，故

$$
\tau=\int_s^1\frac{dt}{t}>1-s\ge\frac1{6h^2}.
$$

这包括 $s=1/2$。$s=1$ 的门址已禁用，$s=0$ 不会出现，守卫外既不求权也不取时长倒数。

[逐层计数](#ou-mark-tail-lines)给出高度一的 24 个单位，故 $Z\ge24$。计入每层全部有符号点，以下各和取正奇数，乘积取素因子，得

$$
\begin{aligned}
\mathbb E_\mu h^2
&=\frac{24}{Z}\sum_h\frac1{h^2}
   \prod_{b\mid h}(1+1/b)\\
&\le\sum_h\frac1{h^2}\sum_{d\mid h}\frac1d\\
&=\left(\sum_k k^{-2}\right)\left(\sum_d d^{-3}\right)
\le\frac{15}{8}.
\end{aligned}
$$

乘积展开只取无平方因子的约数，放宽到所有约数后写 $h=kd$，非负性允许分离两和。对 $j=2,3$ 和奇数 $n\ge3$，有 $n^{-j}\le\tfrac12\int_{n-2}^n t^{-j}\,dt$，故相应的和至多为 $1+1/[2(j-1)]$，分别为 $3/2$ 和 $5/4$。

先对门址求和，再用 $\sum_\ell\Pi(q,\ell)=\mu(q)$，就有

$$
\begin{aligned}
\mathbb E_\Lambda(1/\tau)&\le6\mathbb E_\mu h^2\le45/4,\\
\frac{\mathbb E_P W^2}{m^2}
&=T\,\mathbb E_\Lambda(1/\tau)<\frac{45}{4}\log 2 .
\end{aligned}
$$

这个界对全部允许的准备一致，无须对零点高度或倾斜量另加矩条件。

### 独立抽样的均方误差 {#ou-mark-duration-risk}

在看到数据前固定任一有界函数 $f:\mathcal L\to\mathbb C$，记 $F=\|f\|_\infty$、$\theta=p(f)=\sum_\ell p_\ell f(\ell)$。从**同一平稳悬挂的独立副本**各读一次，得到 $N\ge1$ 对 $(\ell_i,r_i)$。沿同一条路径反复读数会一直读到同一个 $\ell$，不满足这个抽样条件。将恢复公式用于经验分布，得到

$$
\begin{aligned}
\widehat\theta_N
&=\frac{\sum_{i=1}^N f(\ell_i)/r_i}{\sum_{i=1}^N 1/r_i},\\
\mathbb E|\widehat\theta_N-\theta|^2
&\le \frac{45(\log 2)F^2}{N}.
\end{aligned}
$$

为证此界，令 $Y=Wf(\ell)$。由 $|Y|\le FW$，可对实部、虚部分别用绝对收敛求和，得 $\mathbb E_P Y=m\theta$，且 $Y$ 二阶可积。用横线表示样本均值。每个 $W_i$ 有限且至少为 $1/\log 2$，故比值处处有定义。它是 $f(\ell_i)$ 的凸组合，模至多为 $F$。由 $\widehat\theta_N\bar W=\bar Y$ 得

$$
m(\widehat\theta_N-\theta)
=(\bar Y-m\theta)-\widehat\theta_N(\bar W-m).
$$

对 $V=Y,W$，展开中心化样本均值的模平方。不同副本的中心化项与另一项的共轭之积因独立而期望为零，余下 $N$ 个对角项给出

$$
\mathbb E|\bar V-\mathbb E_P V|^2
=\frac{\mathbb E_P|V|^2-|\mathbb E_P V|^2}{N}.
$$

因此用 $|u-v|^2\le2|u|^2+2|v|^2$，无须分子与分母独立，就有

$$
\begin{aligned}
m^2\mathbb E|\widehat\theta_N-\theta|^2
&\le \frac{2}{N}\left(\mathbb E_P|Y|^2+F^2\mathbb E_P W^2\right)\\
&\le \frac{4F^2}{N}\mathbb E_P W^2 .
\end{aligned}
$$

代入[倒数权的二阶矩界](#ou-mark-duration-moment)即得结论，$F>0$ 时所给上界为严格上界。常函数的误差恒为零。反过来，每个出现项都有正的普通时间概率，所以 $N$ 次全读到该项的概率为正。若均方误差为零，每个这样的事件都迫使 $f(\ell)=\theta$。

当 $N=1$ 时估计值就是 $f(\ell_1)$。取充分高的尾事件的指示函数，期望便严格小于目标值。精确恢复针对总体分布，有限样本的保证针对每个预先选定的函数。

## 完整时长向上取整后能恢复到什么精度 {#ou-mark-rounded-recovery}

取整使同一格内的长短指令得到同一个权。最短的那些指令究竟损失了多少质量？控制这个损失只需上面已经求出的一个量，即历元上时长倒数的均值。它还同时控制抽样误差。

**读数与结论。** 沿用[完整时长的模型与历元律](#ou-mark-duration-recovery)，以下仍是 `MODEL` 内的手工推导 `ARGUED`。记 $L=\log 2$。在看到数据前固定格宽 $0<\epsilon\le L$ 和有界函数 $f:\mathcal L\to\mathbb C$，令 $F=\|f\|_\infty$。目标是 $\theta=p(f)$，相应级数绝对收敛，因为 $\sum_\ell p_\ell|f(\ell)|\le F$。

在普通时间只报告 $(\ell,u)$。$\ell$ 仍区分两侧及每个解析重数位置，$u$ 由当前指令的实际完整时长 $r$ 给出

$$
u=\epsilon\lceil r/\epsilon\rceil .
$$

记这对读数的平稳律为 $P_\epsilon$。对读数空间上任一概率律 $R$，用同一公式校正每个事件 $E\subseteq\mathcal L$ 的概率。将它用于总体律，得到

$$
\begin{aligned}
\mathcal R_\epsilon(R)(E)
&=\frac{\mathbb E_R[\mathbf 1_{\{\ell\in E\}}/u]}
        {\mathbb E_R[1/u]},\\
\nu_\epsilon&=\mathcal R_\epsilon(P_\epsilon).
\end{aligned}
$$

取**同一平稳悬挂的 $N\ge1$ 个独立副本**，各读一次。将同一公式用于这些读数的经验分布，再对 $f$ 积分，得到

$$
\widehat\theta_{N,\epsilon}
=\frac{\sum_{i=1}^N f(\ell_i)/u_i}{\sum_{i=1}^N 1/u_i}.
$$

两种比值都可把 $u$ 换成格号 $u/\epsilon$，公因子会消去。计算时看不到 $r$、起点、门址、类、年龄或剩余时间，也无须输入准备参数、$p,w,\kappa,\Pi,T$ 或任何条件均值。沿同一条路径反复读数，标记始终不变，不能代替独立副本。

对[全部允许的准备、共用权、有限正增益和平稳联合律](#ou-mark-tail-law)，一致地有

$$
\begin{aligned}
D_\epsilon&=\frac{45\epsilon}{4+45\epsilon},\\
\|\nu_\epsilon-p\|_{\mathrm{TV}}&<D_\epsilon,\\
\mathbb E|\widehat\theta_{N,\epsilon}-\theta|^2
&\le F^2\left(\frac{45\log 2}{N}+4D_\epsilon^2\right).
\end{aligned}
$$

$F>0$ 时均方误差也严格小于所给上界。因而可以在[增加样本的同时缩小格宽](#ou-mark-rounded-limits)，无须规定两者的相对速度。

**格子与端点。** 共分 $J=\lceil L/\epsilon\rceil$ 格。对 $k=1,\ldots,J$，第 $k$ 格是 Borel 集 $((k-1)\epsilon,k\epsilon]\cap(0,L]$，报告 $k\epsilon$。正的整倍数原样报告。第一格容纳任意短的合法指令，零时长不会出现。末格即使不足一格，$r=L$ 时仍报告 $J\epsilon$，不截回 $L$。守卫外不定义读数和倒数。于是

$$
\begin{aligned}
0&\le u-r<\epsilon,\\
r&\le u\le J\epsilon<L+\epsilon,\\
\frac1{J\epsilon}&\le\frac1u\le\frac1\epsilon .
\end{aligned}
$$

读数空间是离散的 $\mathcal L\times\{k\epsilon:1\le k\le J\}$。两个分母都有限且严格为正。对不交事件的部分并，分子由单调收敛给出可数可加性，取全集又与分母相同，故校正后仍是概率律。

当 $\epsilon=L$ 时，所有读数的权都相同。样本比值退化为算术平均，总体校正给出普通时间的原始标记律 $\rho_{\rm mark}$。[充分高处的严格尾差](#ou-mark-tail-law)说明此时 $\nu_L\ne p$。

### 取整损失的质量与全变差 {#ou-mark-rounded-loss}

先写清楚按什么律求平均。对于每个 $x\in Q$ 和每个 $\ell$，[持久标记的平稳性](appendix-a-native-factor-halving.md#ou-factor-half-product)在这里是

$$
\Pi(x,\ell)=\sum_q\ \sum_{\substack{a\in\mathcal A(q)\\M_aq=x}}
                 \Pi(q,\ell)K_{z_\ell}(q,a).
$$

按 $p$ 取一次标记，起点的条件律为 $\Pi(\cdot,\ell)/p_\ell$。上式把通向 $x$ 的门址逐个计入。对所有合法门址求和，带址历元律 $\Lambda=\Pi K_{z_\ell}$ 就还原为 $\Pi$，两边缘恰是 $\mu,p$。以下容许任何这样的联合律，包括[类与标记的零格](#ou-mark-tail-edges)，无须假定每个 $w$ 都能实现这两个边缘。

由[双向不爆炸](appendix-a-native-factor-halving.md#ou-factor-half-words)和[全局悬挂的平稳性](appendix-a-native-factor-halving.md#ou-factor-half-suspension)，当前带址边与年龄的质量元仍为 $\Lambda(q,\ell,a)\,dv/T$，$0\le v<r$，其中 $0<T=\mathbb E_\Lambda r<L$。对读数的非负可测函数 $g$ 有

$$
\mathbb E_{P_\epsilon}g(\ell,u)
=\frac1T\mathbb E_\Lambda\big[r\,g(\ell,\epsilon\lceil r/\epsilon\rceil)\big].
$$

对事件逐边积掉年龄便得此式。年龄端点为零测集，时长在分格端点的原子则按右闭规则全部计入。非负简单函数逼近与单调收敛给出一般情形，Tonelli 允许重排非负各项。绝对可积的复值函数可分实部、虚部处理。

同一对读数可能来自多条边，每条边仍各乘自己的 $r/T$。这个因子严格为正且有限，故读数事件为零测集当且仅当其历元原像为零测集。无须在零格上取条件律，每个出现项在普通时间都有正概率。

**每条边保留的比例。** 乘上 $1/u$ 后，除去公共因子 $1/T$，剩下 $t=r/u$。令 $a_\epsilon=\mathbb E_\Lambda t$，$\delta=1-a_\epsilon$。有 $0<t\le1$，等号 $t=1$ 恰在 $r$ 为格宽的整倍数时成立。记 $C=45/4$。由[倒数矩估计](#ou-mark-duration-moment)，

$$
\mathbb E_\Lambda(1/r)\le 6\mathbb E_\mu h^2\le C.
$$

这里用的是[奇高度逐层计数](#ou-mark-tail-lines)和合法边上 $6h^2(1-s)$ 为正整数。既不要求时长有统一正下界，也不要求对无界的 $z_\ell$ 取矩。即使在第一格，由 $u-r<\epsilon$ 也有

$$
\begin{aligned}
1&\le t^{-1}<1+\epsilon/r,\\
1&\le a_\epsilon\mathbb E_\Lambda(t^{-1})
   <a_\epsilon(1+C\epsilon).
\end{aligned}
$$

第二行左边对 $\sqrt t,1/\sqrt t$ 用 Cauchy–Schwarz 不等式，两者由第一行和倒数矩界都平方可积。右边来自第一行的严格不等式对概率律积分。解得 $a_\epsilon>1/(1+C\epsilon)$，故 $\delta<D_\epsilon$。

Cauchy–Schwarz 取等要求 $t$ 几乎处处为常数。$\delta=0$ 更要求几乎处处 $t=1$。这里两者都不可能。在起点 $1$，两个符号三元组相差 $j$ 位时，$s=1-j/6$，共有 $8\binom3j$ 个门址。除去 $j=0$，其余每个门址在每一行都有正概率。因 $\mu(1)>0$，$L$ 与 $\log(6/5)$ 都有正的历元质量。两者之比为无理数，否则会有正整数 $m,n$ 满足 $2^m=(6/5)^n$，与素因子分解矛盾。两个报告值的比却是有理数，故 $t$ 不可能恒定，特别是 $\delta>0$。

**归一化的影响。** 用非负测度 $\xi$ 记录各出现项损失的质量。把倒数权代入读数积分式，对每个 $E\subseteq\mathcal L$ 得

$$
\begin{aligned}
\xi(E)&=\mathbb E_\Lambda[(1-t)\mathbf 1_{\{\ell\in E\}}],\\
\xi(\mathcal L)&=\delta,\\
T\mathbb E_{P_\epsilon}(1/u)&=a_\epsilon,\\
a_\epsilon\nu_\epsilon(E)
&=\mathbb E_\Lambda[t\mathbf 1_{\{\ell\in E\}}]\\
&=p(E)-\xi(E).
\end{aligned}
$$

故 $\nu_\epsilon-p=\delta\nu_\epsilon-\xi$。右侧相减的两份质量各为 $\delta$。差的各项绝对可和，总和为零。取所有正差项组成的事件就达到最大绝对差，等于绝对值之和的一半。于是

$$
\begin{aligned}
\|\nu_\epsilon-p\|_{\mathrm{TV}}
&=\sup_{E\subseteq\mathcal L}|\nu_\epsilon(E)-p(E)|\\
&=\tfrac12\sum_\ell|\nu_\epsilon(\{\ell\})-p_\ell|
<\delta<D_\epsilon .
\end{aligned}
$$

严格性来自抵消。因 $t>0$ 且每个 $p_\ell>0$，$\nu_\epsilon$ 在每项上都为正。可数集上的 $\xi$ 总质量为正，至少有一个正原子，在该项就有严格抵消。

固定格宽下，$\nu_\epsilon=p$ 当且仅当 $\xi=\delta\nu_\epsilon$。损失为正本身不能判定归一后的偏差。对指定的 $f$，绝对求和给出 $|\nu_\epsilon(f)-\theta|\le2F\|\nu_\epsilon-p\|_{\mathrm{TV}}$。这个偏差为零当且仅当 $\xi(f)=\delta\nu_\epsilon(f)$。

### 为什么抽样项的系数不变 {#ou-mark-rounded-risk}

只在证明中将分子、分母同乘未知的 $T$。以下用 $X,Y$ 表示一次普通时间读数给出的

$$
\begin{aligned}
X&=T/u,\\
Y&=Xf(\ell).
\end{aligned}
$$

期望取自 $P_\epsilon$ 或相应的独立乘积律。由[读数积分式与损失测度](#ou-mark-rounded-loss)，

$$
\begin{aligned}
\mathbb E X&=1-\delta,\\
\mathbb E Y&=\theta-\xi(f),\\
\mathbb E X^2&=T\mathbb E_\Lambda(r/u^2)\\
&\le T\mathbb E_\Lambda(1/r)<LC,\\
\mathbb E|Y|^2&\le F^2\mathbb E X^2 .
\end{aligned}
$$

这里 $u\ge r>0$，故对非负平方先用积分式再用倒数矩界即可。由 $|Y|\le FX$，一次矩的复值积分也绝对收敛。格宽趋零时，不需要给 $1/u$ 找一个共同的逐点上界。

用横线表示样本均值，简写 $\widehat\theta=\widehat\theta_{N,\epsilon}$。比值 $\bar Y/\bar X$ 是所读函数值的凸组合，故 $|\widehat\theta|\le F$。将两个样本均值分别与原来的历元目标 $\theta$ 和总质量 $1$ 比较，得到

$$
\widehat\theta-\theta
=(\bar Y-\theta)-\widehat\theta(\bar X-1).
$$

这样两处取整误差都进入差值，无须再除以保留下来的质量 $a_\epsilon$。对 $V=X,Y$ 和任一常数 $c\in\mathbb C$，

$$
\mathbb E|\bar V-c|^2
=\frac{\mathbb E|V|^2-|\mathbb E V|^2}{N}
 +|\mathbb E V-c|^2.
$$

事实上，中心化的均值与常数偏移之间的交叉项期望为零。展开中心化均值的模平方，二阶矩保证各乘积可积。不同副本的中心化项与另一项的共轭之积因独立而期望为零。其余 $N$ 项各给出 $\mathbb E|V|^2-|\mathbb E V|^2$，再除以 $N^2$ 即得上式。

用 $|b-d|^2\le2|b|^2+2|d|^2$ 和 $|\xi(f)|\le F\delta$，可得

$$
\begin{aligned}
\mathbb E|\widehat\theta-\theta|^2
&\le 2\mathbb E|\bar Y-\theta|^2+2F^2\mathbb E|\bar X-1|^2\\
&\le 4F^2\left(\frac{\mathbb E X^2}{N}+\delta^2\right)\\
&\le 4F^2\left(\frac{LC}{N}+D_\epsilon^2\right).
\end{aligned}
$$

最后一步在 $F>0$ 时严格，且 $4LC=45\log 2$。因 $|\theta|\le F$，还可与 $4F^2$ 取较小值。推导无须假设分子与分母独立，也没有用到比值无偏。

$N=1$ 时无论格宽如何，比值就是 $f(\ell_1)$，期望为 $\mathbb E_\Lambda[r f(\ell)]/T$。取充分高的尾事件的指示函数，期望就严格低于目标。对每个有限 $N$，常函数都恰好给出目标值，只有零函数使所列误差上界也为零。反过来，每个出现项都有正概率在全部 $N$ 个独立副本中同时出现。此时比值等于该项的函数值。均方误差若为零，就必有每项的 $f(\ell)=\theta$。

### 缩小格宽与增加样本 {#ou-mark-rounded-limits}

**总体。** 当 $\epsilon\to0$ 时，$D_\epsilon\to0$。[全变差界](#ou-mark-rounded-loss)对所有允许的模型一致，因而恢复整个可数标记律，保留每个符号和重数位置。这一步直接控制所有事件，无须交换逐项极限与无穷求和，也无须各次分格相互嵌套。

**固定格宽。** 样本比值的均方极限是 $\nu_\epsilon(f)$。确实，$\bar X\ge T/(J\epsilon)>0$，而 $Y-\nu_\epsilon(f)X$ 由总体比值公式知均值为零，且二阶可积。把这些中心化量的样本均值除以 $\bar X$，得到

$$
\mathbb E|\widehat\theta_{N,\epsilon}-\nu_\epsilon(f)|^2
\le\left(\frac{J\epsilon}{T}\right)^2
\frac{\mathbb E|Y-\nu_\epsilon(f)X|^2}{N}.
$$

**联合极限。** 对任意 $N\to\infty$、$\epsilon\to0$ 的序列，[有限样本界](#ou-mark-rounded-risk)给出对每个预先选定的 $f$ 一致于模型的均方收敛，目标是 $p(f)$。对任一 $\eta>0$，由 Markov 不等式，

$$
\Pr\big(|\widehat\theta_{N,\epsilon}-p(f)|>\eta\big)
\le \frac{F^2}{\eta^2}\left(\frac{45\log 2}{N}+4D_\epsilon^2\right)
\longrightarrow 0 .
$$

每一批内部须从同一平稳悬挂独立取样，各批之间无须指定耦合。总体分布的保证不推出经验分布的期望全变差界，函数也不能看过数据再选。这里没有断言固定正格宽或有限样本下一般能精确恢复，也没有断言无偏性、最优性或隐藏参数可辨识。读数与独立副本都是模型假设，未给出物理测量或抽样装置。

## 哪些准备仍能保留标记 {#ou-mark-tail-boundary}

若先把每个标记的[条件悬挂](appendix-a-native-factor-halving.md#ou-factor-half-suspension)按自己的平均用时 $m_\ell$ 归一，再按 $p_\ell$ 混合，就逐项保留 $p$。若只有一个有效倾斜量 $z_*$，包括另取零增益时的 $z_*=0$，则用[指定倾斜量的权](appendix-a-native-factor-halving.md#ou-factor-half-height)即可使 $\mu\otimes p$ 在历元平稳。各标记下起点律与核都相同，因而 $m_\ell=T$，连全局归一化也保留标记。此时[起点律仍会改变](appendix-a-native-factor-halving.md#ou-factor-half-global-clock)。

完整零点律和有限正增益给出无界的逐项有限倾斜量。对这一准备，全局原始钟仅凭标记就能与历元抽样区分。这里既未改动门的用时，也未改动[两次同址半步的几何比较](ch15-s05-s03-spin-minimizing-arc-signs.md#ou-spin-factor-halving)。这个概率差别没有选定物理时钟或主联络。
