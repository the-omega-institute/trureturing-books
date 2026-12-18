# 从一条原生半步链的带符号回返识别持久倾斜参数

沿 [H.7.1 的原生半步链](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs)一直走下去。每次精确回到起始旋子时，读出至此的全部带符号状态和地址。能否由这一条历史识别保留的标记，并把持久律与每步使用当前源点后验的诊断律区分开？**对每个有理单位旋子、每个全支撑零点出现项先验和每个有限正增益，在先验、增益及相应的相对权重已标定时，一条无限历史几乎必然足以区分两律。在持久律下，能识别的恰是有效倾斜参数。** 两种制备的单条带地址边的分布相同，回返时累积弱输运的分布又有[共同的 Haar 弱极限](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar)。区别保存在各回返段的第一条指令中。

原门在有限轨道上有[不随状态改变的时长直方图](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-reflection-and-elapsed-time.md#L194-L217)。[原门的时钟识别论证](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-g-native-population-clock-calibration.md#L9-L61)用到了给定标记后各步时长独立同分布这一性质，且有 Hurwitz 例外。半步却能改变高度。从 $1$ 出发，左右三元组分别有一、二、三个符号不同时，按下式算出的重叠值依次为 $5/6,2/3,1/2$，都合法。第一种情形的后继实部为 $5/6$，分母多了因子三。实际回返让我们反复观测同一起点的转移行，用三个合法重叠值检验其曲率。这个检验也适用于 Hurwitz 初态。

## 1. 实验与主定理

本节沿用原文[定理与观测条件](https://github.com/the-omega-institute/trureturing-books/blob/8bbf63b089a513fe8d80913a1581bc54f1d073d3/books/omega-unification/zh/appendix-h-native-return-observer.md#L7-L53)及[完整证明](https://github.com/the-omega-institute/trureturing-books/blob/8bbf63b089a513fe8d80913a1581bc54f1d073d3/books/omega-unification/zh/appendix-h-native-return-observer.md#L55-L285)的编号。第 2 至 4 节从回返段的首地址识别一次抽到的类。第 5 节另问，若已知第一段的全部概率，能否反推出各类的混合权重？第 6、7 节说明有限记录能提供的证据及等候回返的代价。

在 Hamilton 四元数中取 $ij=k$，$x\cdot y=\operatorname{Re}(x\bar y)$，$Q=S^3\cap\mathbb Q^4$，$\mathcal B=\{\pm i\pm j\pm k\}$，符号独立。保留全部 $64$ 个有序地址 $a=(\alpha,b)\in\mathcal B^2$，同一后继的不同地址仍分别计数。令

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\\
M_ax&=v_\alpha x\bar v_b=(3+\alpha)x(3-b)/12,\\
s_a(x)&=x\cdot M_ax=\frac{9+\alpha\cdot(xb\bar x)}{12}.
\end{aligned}
$$

每一步单独要求 $0<s_a(x)<1$。从 $q_0=q\in Q$ 开始，记录 $q_0,a_0,q_1,\ldots,a_{n-1},q_n$，其中 $q_{i+1}=M_{a_i}q_i$。取

$$
\begin{aligned}
&\sigma_0=0,\qquad \sigma_{j+1}=\inf\{n>\sigma_j:q_n=q\},\\
&W_j=(a_{\sigma_{j-1}},\ldots,a_{\sigma_j-1})\quad(j\ge1).
\end{aligned}
$$

空集下确界为无穷。只在完成回返时读取该段，$-q$ 不算回返。段界不触发重置，读数不含标记。

令 $\mathcal O$ 逐项标记所有非平凡 zeta 零点，正负纵坐标分列，解析重数逐次计入。经典 RH [@thm-ou-ch03-imported-rh] 在此给出 $1/2+i\gamma_\ell$ 的形式。[H.7.1 的独立零点计数输入与中心点排除](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md#L56-L57)给出可数无穷的出现项，$0<|\gamma_\ell|<\infty$ 且绝对值无界。每个有界区间只有有限个不同纵坐标，否则由连续性，其闭包内的聚点也给出零点，而该零点处 Taylor 展开的首个非零项保证它是孤立零点。

固定 $\sum_\ell p_\ell=1$，每个 $p_\ell>0$，$0<\kappa<\infty$，$z_\ell=\kappa|\gamma_\ell|$。按 H.7.1 的制备（见第 2 节），用高度流 $L$、状态边缘 $\mu$ 和双边缘缩放标定公共相对权重 $w$ 与联合分布 $\Pi$。记 $\mathcal Z=\{z_\ell:\ell\in\mathcal O\}$，用 $\star$ 单列诊断链。合法地址上各核为

$$
\begin{aligned}
K_z(x,a)&=\frac{w(s_a(x))s_a(x)^z}{D_z(x)},\\
D_z(x)&=\sum_{a\ {\rm legal}}w(s_a(x))s_a(x)^z,\\
K_\star(x,a)&=\frac{L(x,a)}{\mu(x)}.
\end{aligned}
$$

禁用地址的概率为零。写 $P_c$ 为给定 $q$ 后始终使用核 $K_c$ 的观测律，$c\in\mathcal C=\mathcal Z\cup\{\star\}$。实际持久律与诊断核分别为

$$
\begin{aligned}
P_{\rm per}&=\sum_{\ell}\pi_q(\ell)P_{z_\ell},\\
\pi_x(\ell)&=\frac{\Pi(x,\ell)}{\mu(x)},\\
K_\star(x,a)&=\sum_\ell\pi_x(\ell)K_{z_\ell}(x,a).
\end{aligned}
$$

为比较完整历史律，记 $P_\eta=\sum_{c\in\mathcal C}\eta_cP_c$，$\eta$ 为任一给各类分配质量的概率向量。比较时始终保持上述标定。实际持久律对应 $\eta_\star=0$，$\eta_z=\sum_{z_\ell=z}\pi_q(\ell)$。

::: {.theorem #thm-ou-apph-native-return-observer title="从一条原生链的带符号回返识别倾斜参数与诊断律" status="written-proof" proof="pf-ou-apph-native-return-observer" repository="https://github.com/the-omega-institute/trureturing-books" source="Native signed-return observer theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2257"}

对以上所有 $q,p,\kappa$，有以下结论。

1. 几乎必然所有回返时刻同时有限。存在一列共同的可测判决，第 $n$ 项只用前 $n$ 个完整回返段。在每个 $P_c$ 下，判决几乎必然从某项起恒等于 $c$。在持久律下由此识别所抽标记的 $|\gamma_\ell|=z_\ell/\kappa$，符号和同一绝对纵坐标内的重数标签不可区分。诊断律与实际持久律互相奇异。
2. 两个混合的完整历史律相等，当且仅当类质量逐项相同。甚至**第一个完整回返段的精确分布**相同也等价于此。无限历史律之间的全变差距离恰为类概率向量的全变差距离。
3. 固定有限条指令、固定有限个完整回返段、按同一观测规则在几乎必然有限的停时取得的记录，在所有这些律下分别互相绝对连续。任何一次这样的读数都不能无误认证不同的类或制备。实际持久律与诊断律从同一 $q$ 的第一步完全一致，第二步已能使分布不同。
4. 固定标定和起点时，按回返段数可对诊断与持久的二元判决给出对全部实际倾斜参数一致的指数误差界。识别具体类有逐类指数界。任一固定指令预算或有限原始时长预算下，都有不同的高倾斜参数使观测律任意接近。即使预算改成固定正整数个完整回返段，也不能对所有起点和所有倾斜参数保证正的两两检验优势。
:::

::: {.proof #pf-ou-apph-native-return-observer}
**2. 主定理证明的起点与回返段分解**

由 $b^2=-3$ 得 $|v_b|=1$，$v_{-b}=\bar v_b$，$v_b^2=(1+b)/2$。有理双侧公式保持 $Q$，取实部给出上面的重叠公式。两个虚向量长度均为 $\sqrt3$，故 $1/2\le s\le1$。严格条件恰好排除 $M_ax=x$，也就是 $\alpha x=xb$，每个 $b$ 至多排除一个 $\alpha$。$1/2$ 和 $2/3$ 均合法。逆地址 $a^{-1}=(-\alpha,-b)$ 保持重叠值。相邻两步无需再通过原门的准入条件。

**归一化。** 写 $d$ 为 $x$ 的最小正公分母，$\nu_p$ 为素数赋值，$m=\nu_3(d)$，$d_0=d/(2^{\nu_2(d)}3^m)$。双侧作用 $x\mapsto l x\bar r$ 的两侧各取 Hurwitz 单位（八个带符号坐标单位与十六个各坐标为 $\pm1/2$ 的单位）。记轨道上的最小分母为 $h(x)=d_0 3^m$。取

$$
\begin{aligned}
Z_0&=\sum_{x\in Q}h(x)^{-6},\\
\mu(x)&=h(x)^{-6}/Z_0,\\
c_0(x)&=\frac{d_0^{-6}}{(400/3)Z_0}.
\end{aligned}
$$

对合法的 $s=s_a(x)$ 定义

$$
\begin{aligned}
e&=\max(0,-\nu_3(s)),\\
F(s)&=
\begin{cases}
27^{-e}&e\ge1,\\
74/9&e=0,\ s\ne1/2,\\
148/9&s=1/2,
\end{cases}\\
L(x,a)&=c_0(x)F(s).
\end{aligned}
$$

禁用位置的边质量直接置零。带符号球面与逐地址准入恰为[回返输运定理附录 A](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/zh/appendix-h-native-return-haar.md#L234-L266)的条件，故上述高度公式成立，$0<Z_0<\infty$，$\sum_a L(x,a)=\mu(x)$。正逆两步的矩阵元都在 $\mathbb Z[1/6]$，所以 $d_0$ 沿边不变，逆行保持 $L$。[半步链的类定理](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-mark-tails.md#L305-L350)还说明相同 $d_0$ 的点相通。以下只用逐点常返性。

在实际达到的合法值集 $I$ 上令 $r_s=\sum_{x,a:s_a(x)=s}L(x,a)$。$r,p$ 为可数集上的逐项正概率，$s^{z_\ell}$ 的每一项有限且正。[回返输运定理附录 B](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/zh/appendix-h-native-return-haar.md#L268-L286)因此给出唯一的数组

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\\
\sum_\ell T_{s\ell}&=r_s,\\
\sum_s T_{s\ell}&=p_\ell .
\end{aligned}
$$

有限正因子只差互逆的常数倍。固定一个 $B_{\ell_0}=1$，令 $w(s)=F(s)A_s/r_s$，在 $(0,1)\setminus I$ 上补为一即为 Borel 函数。每个有限 $z\ge0$ 的行和 $D_z$ 有限且正。合法边上有

$$
\begin{aligned}
E(x,a,\ell)&=L(x,a)T_{s\ell}/r_s=c_0(x)B_\ell w(s)s^{z_\ell},\\
\Pi(x,\ell)&=\sum_a E(x,a,\ell)=c_0(x)B_\ell D_{z_\ell}(x)>0,\\
\frac{F(s)}{w(s)}&=\sum_\ell B_\ell s^{z_\ell}.
\end{aligned} \tag{1}
$$

对标记求和还原 $L$，对边按 $s$ 分组求和得到 $p_\ell$，非负性允许换序。逆行逐项保持 $E$，所以 $K_{z_\ell}=E/\Pi$ 与 $K_\star$ 分别有处处为正的不变概率 $\Pi(\cdot,\ell)/p_\ell$ 与 $\mu$。原制备只从 $p$ 抽一次标记，再依该条件不变概率取初态。给定 $q$ 所得的后验和给定当前源点 $x$ 的单边平均正是第 1 节两式。诊断链每一步使用该平均，亦即用 $F$ 的零倾斜行。

**实际回返。** 用有限历史柱集生成观测 $\sigma$ 代数，记前 $n$ 条指令产生的为 $\mathcal F_n$。固定核下合法词的概率是各行相应项之积，可按地址次序以这些条件比例递归细分 $[0,1)$ 的半开区间来实现。各 $\sigma_j$ 是停时，因为到第 $n$ 步已有几次回返可由 $\mathcal F_n$ 确定。任给的前 $j$ 段等于指定完整段的事件是拼接词的柱集。无穷等待时可另记缺失符号。因此段、段长、段首地址都是可测的，反过来在无限次回返的集合上，拼接恢复整条历史，每条有限前缀由至多相同数目的段确定。

以上正是[回返输运定理第 2 节的常返性](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/zh/appendix-h-native-return-haar.md#L104-L122)与[第 5 节的回返段分解](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/zh/appendix-h-native-return-haar.md#L202-L206)所用的正向过程。每个固定核的不变概率在 $q$ 为正，故从 $q$ 出发所有 $\sigma_j$ 同时有限，几乎必然成立。若 $\mathcal W_q$ 是从 $q$ 到 $q$ 且中途不访 $q$ 的非空合法词集，$a_c(u)$ 是沿词 $u$ 的概率乘积，则

$$
\begin{aligned}
&P_c(W_1=u_1,\ldots,W_n=u_n)=\prod_{j=1}^n a_c(u_j),\\
&\sum_{u\in\mathcal W_q} a_c(u)=1.
\end{aligned}
$$

拼接边界恰好由访问确定，故此独立同分布结论包括随机长度。对 $\eta$ 求和保持常返性，联合概率是乘积的混合。特别地，记 $\mathsf A_j=a_{\sigma_{j-1}}$，$R_c=K_c(q,\cdot)$，则各 $\mathsf A_j$ 在 $P_c$ 下独立同分布，行向量为 $R_c$。第一段几乎必然完成，所以取段首不产生按段长的偏倚。

**3. 三个重叠值分离全部条件行**

任取 $x\in Q$，固定 $b$，写 $u=xb\bar x$。向量 $u$ 有理且模为 $\sqrt3$，故至少有两个非零坐标。设非零坐标的绝对值为 $t_1,\ldots,t_r$，$S=\sum_i t_i$。从所有非零坐标均取相反符号开始，依次翻转，$\alpha\cdot u$ 依次取

$$
-S,\quad -S+2t_1,\quad\ldots,\quad S .
$$

这些数严格递增。$r=2$ 时 $S\le\sqrt6<3$，三项都合法。$r=3$ 时 $S\le3$，四项中至多最后一项被排除。因此每一行都有三个地址 $a_i$，重叠值 $s_1<s_2<s_3$ 均合法。对任意这样的选取，对在合法地址上为正的概率行 $R$ 定义 $x_i=\log s_i$ 与 $y_i=\log(R(a_i)/w(s_i))$。

若 $R=K_z(x,\cdot)$，则 $y_i=z x_i-\log D_z(x)$，故两点斜率唯一给出 $z$。若 $R=K_\star(x,\cdot)$，由 (1)，$y_i$ 等于 $\log G_i$ 加同一个常数，其中 $G_i=\sum_\ell B_\ell s_i^{z_\ell}$ 有限且正。取 $0<\theta<1$ 使 $x_2=(1-\theta)x_1+\theta x_3$。以 $h_{i\ell}=B_\ell s_i^{z_\ell}/G_i$ 记归一化项，则

$$
\begin{aligned}
\frac{G_2}{G_1^{1-\theta}G_3^\theta}
&=\sum_\ell h_{1\ell}^{1-\theta}h_{3\ell}^{\theta}\\
&<\sum_\ell\big((1-\theta)h_{1\ell}+\theta h_{3\ell}\big)=1.
\end{aligned} \tag{2}
$$

逐项加权算术平均与几何平均不等式的等号要求两列概率逐项相同，即 $(s_3/s_1)^{z_\ell}$ 不随 $\ell$ 变化。实际倾斜参数有无穷多个不同值，至少一项严格，故可数求和仍严格。这证明了诊断行的中间读数严格低于弦，且无须对无穷和求导。若只有一个倾斜值，(2) 取等号，诊断就与该条件核相同。

特别地，有不同类的混合在段首已有依赖。对某个地址 $a$，$R_c(a)$ 在有质量的类上不恒定，此时相邻两段首是否取 $a$ 的指标的协方差等于 $\operatorname{Var}_\eta R_c(a)>0$。把后验平均放到每个回返段内会丢掉这一项。

**4. 从段首到整条历史**

用上确界范数比较地址行。令 $R_\infty$ 为 $q$ 处最大合法重叠值的所有地址上的均匀分布。把 $D_z(q)$ 的各项除以最大重叠值的 $z$ 次幂，得到 $R_z\to R_\infty$ 当 $z\to\infty$。相同重叠值有相同权重，故并列时保留每个地址。由第 3 节，$R_\infty$ 在某些合法地址上为零，其余各实际行在所有合法地址上为正。因 $\mathcal Z$ 在有界区间中有限，

$$
\mathcal R=\{R_c:c\in\mathcal C\}\cup\{R_\infty\}
$$

是可数紧集，每个实际行都是孤立点。事实上，无穷多个不同参数总有趋于无穷的子列，极限行只能是 $R_\infty$。于是

$$
d_c=\inf_{R\in\mathcal R\setminus\{R_c\}}\|R-R_c\|_\infty>0
\qquad(c\in\mathcal C).
$$

特别是 $d_\star$ 同时隔开诊断与所有倾斜行。无穷参数只用于比较。

令 $\widehat R_n(a)=n^{-1}\sum_{j=1}^n\mathbf1_{\{\mathsf A_j=a\}}$。在 $\mathcal R$ 中选最近行，按固定枚举取第一个极小者，若选中 $R_\infty$ 则输出预先固定的某个实际倾斜类。紧性保证取到，有限频数表使判决可测。若 $\|\widehat R_n-R_c\|_\infty<d_c/2$，三角不等式保证唯一正确。二元判决可直接在 $\|\widehat R_n-R_\star\|_\infty<d_\star/2$ 时输出诊断，其余输出持久。对每一类，只要经验行到真行的距离严格小于 $d_\star/2$，二元判决即正确。

在 $P_c$ 下对每个地址，中心化指标 $X$ 均值为零、落在 $[-1,1]$。指数函数在此区间受两端连线控制，故 $\mathbb E e^{tX}\le\cosh t\le e^{t^2/2}$，末项由 $(2k)!\ge2^k k!$ 逐项比较。把 $n$ 个独立因子的界相乘，对和与负和使用指数 Markov 不等式，取 $t=u>0$，再对 $64$ 个地址取并，得

$$
P_c(\|\widehat R_n-R_c\|_\infty\ge u)\le128 e^{-nu^2/2}.
\tag{3}
$$

所以两种错误概率分别至多 $\min(1,128e^{-nd^2/8})$，其中识别具体类用 $d_c$，二元检验用 $d_\star$。这些常数依赖起点及标定。对每个正有理 $u$，从 $N$ 起发生一次偏差的概率至多为 (3) 的级数尾，趋于零。取可数交知几乎必然 $\widehat R_n\to R_c$，两个判决都最终正确。

集合 $\mathcal H_c=\{\text{所有回返均完成且 }\widehat R_n\to R_c\}$ 可测且两两不交。$P_b(\mathcal H_c)=\mathbf1_{\{b=c\}}$，从而 $P_\eta(\mathcal H_c)=\eta_c$。这给出无限历史上的类读数，在其余零概率集合任意定义即可。对实际持久混合，它几乎必然给出那一次抽到的类，取每个条件错误事件的零概率加权求和即可。具体类的有限样本错误概率也趋于零，因为在任意有限类集上可逐项取极限，其余项的总贡献不超过该集合外的质量，再穷尽类集。二元界则可直接加权。

用事件概率差绝对值的上确界定义全变差。对任意事件，混合概率之差不超过 $\sum_{\eta_c>\xi_c}(\eta_c-\xi_c)$，反向同界。取对应的 $\mathcal H_c$ 之并达到此界。因此

$$
\|P_\eta-P_\xi\|_{\rm TV}=\frac12\sum_c|\eta_c-\xi_c|.
\tag{4}
$$

更一般地，$P_\eta\ll P_\xi$ 当且仅当 $\eta$ 赋正质量的每个类也有正的 $\xi$ 质量，两律互相奇异当且仅当二者没有共同的正质量类。这由各 $\mathcal H_c$ 与共同正质量分量直接得到。特别是 $P_{\rm per}$ 与 $P_\star$ 互相奇异，每个 $P_z$ 却是 $P_{\rm per}$ 的正质量分量。一次实现不能无误区别该分量与包含它的混合。若用前 $n$ 段的判决落入 $\{c:\eta_c>\xi_c\}$ 作为检验事件，以上有限集与尾质量论证说明概率差趋于 (4)。观测记录随段数增加而延长，且都是完整历史的函数，故对应的全变差距离单调不减并趋于 (4)。

**5. 一个完整回返段的分布能确定什么**

这里给定的是 $W_1$ 的**全部概率**。要由此恢复任意 $\eta$，我们在第一次回到 $q$ 之前找到可反复经过的边。

从 $q$ 任选合法地址 $a$ 到 $x\ne q$。固定 $b\in\mathcal B$，将八个左地址分成四对 $\{\alpha,-\alpha\}$。写 $u=xb\bar x$。至多一对有 $|\alpha\cdot u|=3$，因为这要求 $u=\pm\alpha$。也至多一对有 $\alpha\cdot u=0$。否则适当翻转其中一个三元组的全部符号后，两个正交于 $u$ 的三元组只差一位。相减知 $u$ 该坐标为零，其余两坐标绝对值相等，平方各为 $3/2$，不可能为有理数的平方。又因 $\alpha\mapsto v_\alpha x\bar v_b$ 单射，至多一对中有一步到达 $q$。故可选剩余的一对，记

$$
\begin{aligned}
b_\pm&=(\pm\alpha,b),\\
y_\pm&=M_{b_\pm}x,\\
s_\pm&=s_{b_\pm}(x).
\end{aligned}
$$

两步各自合法，$s_+\ne s_-$，$y_\pm\ne q$。令 $V_\pm$ 表示从 $x$ 按 $b_\pm$ 出发立即按逆地址返回 $x$ 的两字词，令

$$
\begin{aligned}
r_c^\pm&=K_c(x,b_\pm)K_c(y_\pm,b_\pm^{-1}),\\
r_c&=(r_c^+,r_c^-).
\end{aligned}
$$

两后继满足 $y_-=v_{-\alpha}^2y_+=(1-\alpha)y_+/2$。共轭作用 $u'\mapsto h u'\bar h$，$h=(1-\alpha)/2$，将虚坐标作带符号置换。事实上写 $h=(1+d)/2$，$d=-\alpha$，展开得 $(-u'+d(d\cdot u')+d\times u')/2$。矩阵对角元为零，其余元素为 $0,\pm1$，又保持长度，故为带符号置换。于是把左地址同样共轭、右地址不变，就将 $y_+$ 的重叠值逐一配到 $y_-$，连同严格准入条件和重数一起保持。故 $D_z(y_+)=D_z(y_-)$。结合逆行重叠相等得到

$$
\frac{r_z^+}{r_z^-}
=\left(\frac{w(s_+)}{w(s_-)}\right)^2
\left(\frac{s_+}{s_-}\right)^{2z}.
\tag{5}
$$

因而 $r_z$ 对实际倾斜参数单射。$r_\star$ 即使与某个 $r_z$ 重合，下面的最后一个地址仍能将二者分开。

对任意 $i,j\ge0$ 及 $x$ 处的合法地址 $d$，考察 $W_1$ 以 $a V_+^i V_-^j d$ 开头的概率，允许恰在 $d$ 处结束。此前没有回到 $q$，此后几乎必然完成第一段。因此把所有符合前缀的完整词概率相加，得到

$$
\sum_c \eta_c K_c(q,a)(r_c^+)^i(r_c^-)^j K_c(x,d).
\tag{6}
$$

让 $i,j$ 遍历非负整数，(6) 就给出 $r_c$ 的每个单项式的加权和，取有限线性组合便得到每个多项式的加权和。对每个候选 $r\in[0,1]^2$ 取多项式 $(1-\|v-r\|_2^2/2)^N$，它在该方形上介于零与一之间，逐点趋于 $\mathbf1_{\{r\}}(v)$。先在有限类集上取极限，再用集外的 $\eta$ 质量控制尾项，故 (6) 确定向量

$$
\sum_{c:r_c=r}\eta_c K_c(q,a)K_c(x,\cdot).
$$

由 (5) 至多有两个候选类。若有两个，第 3 节说明两概率行不同，求和归一性又说明它们线性无关。因此各系数唯一，除以正的 $K_c(q,a)$ 即得各 $\eta_c$。反过来类质量当然确定段分布。这一推断用到了无界长度的前缀概率族。

相反，固定长度 $N$ 的指令历史只有有限种，设为 $m$ 种。选取 $m+1$ 个不同倾斜类，它们的历史概率向量线性相关。对关系的所有坐标求和知系数和为零，分出正负部分并以同一正总量归一化，得到两个不同类混合在这一级完全相同。此处改变的是比较混合 $\eta$，所有核保持不变。

**6. 有限记录、预测与标记质量**

每个合法有限词在每种固定核下均有正概率，每个有限回返段组亦然。虽然固定条数的指令只有有限种记录，任意固定的正回返次数却允许可数无穷多种记录，且第 5 节的往返词可在最终沿 $a^{-1}$ 回到 $q$ 前重复任意多次。设 $T$ 为各概率律共用的、关于 $(\mathcal F_n)$ 的停时，事件 $\{T=n\}$ 是长 $n$ 柱集之并。每个实际停下的前缀在所有核下触发同一决定且都有正概率，$T=0$ 也包括在内。故停在有限时刻的记录所给的次概率测度互相绝对连续。若各律下都几乎必然停下，这就给出全部停时记录的等价性，也传给任何可测读数。若允许永不停下，该事件须另行处理。特别地，有限记录上任意两律的全变差严格小于一，因为至少有一个共同正质量原子，概率差至多为一减去该原子的两质量中较小者。

**前两步。** 持久与诊断的第一步均为 $R_\star$。对任意合法 $a:q\to x$，记 $f_\ell=K_{z_\ell}(x,a^{-1})$。逐标记逆行对称给出

$$
\begin{aligned}
&P_{\rm per}(a,a^{-1})-P_\star(a,a^{-1})\\
&\qquad=\frac{\mu(x)}{\mu(q)}\operatorname{Var}_{\pi_x}(f_\ell)>0.
\end{aligned} \tag{7}
$$

这里括号表示前两条指令。事实上，第一步连同标记的概率为 $\mu(x)\pi_x(\ell)f_\ell/\mu(q)$，诊断在第二步取 $f$ 的后验平均。若逆地址的重叠值在 $x$ 处非最大，则其概率随 $z\to\infty$ 趋零却始终为正。若为最大，则除以最大重叠值的 $z$ 次幂后，分母中至少有一个严格递减项，其余不增，所以概率严格增加。无界支撑与全正后验保证方差严格正。故两步起的固定指令分布不同，第一段也已包含这项区别。第 3 节还表明，每个 $P_z$ 在第一步的分布就与这两者及其他倾斜类的分布不同。

**后验。** 对任何实际停下的前缀 $u$，记 $g_c(u)$ 为沿此前缀的核乘积。持久标记后验为

$$
\frac{\pi_q(\ell)g_{z_\ell}(u)}
{\sum_j\pi_q(j)g_{z_j}(u)} .
\tag{8}
$$

分母正且至多为一。给定相同 $z$，由 $p_\ell=B_\ell\sum_s A_s s^z$ 及 (1)，类内条件质量始终为 $p_\ell/\sum_{j:z_j=z}p_j$。给定该类后整条历史的条件律也相同，故即使读完无限历史，类内仍为这些比例。不同符号之间无需假定等质量。若在保持各类先验总质量的同时重新正分配类内质量，按新旧质量比调整对应 $B_\ell$ 即可保留两边缘约束，$A_s$ 不变。重新固定归一化至多改变 $w$ 的共同倍数，类后验及隐去标记后的律都不变。

在任意有限记录后，从当前状态继续，条件于类仍使用原核，类权重由 (8) 聚合，或在一般混合下正比于 $\eta_c g_c(u)$。对同一当前状态，未来全部观测律相等恰好要求更新后的类权重相等，这是把第 4 节应用于该状态的结果。未来回返到这个状态也能由后续历史确定。

实际上，沿一条历史更新的类后验几乎必然集中到真类。固定 $\eta_c>0$，记 $H_n$ 为第 $n$ 段完成时第 4 节判为 $c$ 的事件。在 $P_c$ 下 $H_n$ 最终成立，且 $\sum_{b\ne c}\eta_b P_b(H_n)\to0$，后者由逐类收敛和尾质量界得到。给定 $\epsilon>0$，在 $H_n$ 上找从 $\sigma_n$ 起类 $c$ 以外的后验质量首次至少为 $\epsilon$ 的指令时刻。其有限停下事件记为 $J_n$。按互斥停止前缀求和，(8) 的类版本给出

$$
\begin{aligned}
\epsilon\eta_c P_c(J_n)
&\le\epsilon P_\eta(J_n)\\
&\le\sum_{b\ne c}\eta_b P_b(J_n)\\
&\le\sum_{b\ne c}\eta_b P_b(H_n)\longrightarrow0 .
\end{aligned}
$$

若在 $P_c$ 下有无穷多次这样的偏差且 $H_n$ 最终成立，则从某项起每个 $J_n$ 都发生，其概率至多为 $\liminf_n P_c(J_n)=0$。对正有理 $\epsilon$ 取概率一事件的可数交，再对真类加权求和，得到结论。在持久律下，(8) 保持类内比例，故出现项后验到真类内上述条件分布的全变差距离恰为真类外的后验质量，趋于零。

**7. 回返次数、指令预算与原始时长**

按[半步原始时钟的定义](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-mark-tails.md#L14-L25)记 $\tau=-\log s$，$S_N$ 为前 $N$ 步的时长和。每步 $0<\tau\le\log2$。每个回返段首的时长至少为 $-\log\max_{a\ {\rm legal}}s_a(q)>0$，所以无限次回返耗时无穷。第 5 节中可反复插入同一对正时长指令，故首次回返的步数和耗时都没有确定的有限上界。

**等待代价。** 对固定核取第 2 节的不变概率 $\lambda$。在平稳起点下，把截至 $N$ 的最后一次访问 $q$ 分到各可能时刻 $N-k$，由互斥性有

$$
\lambda(q)\sum_{k=0}^{N}P_c(\sigma_1>k)\le1.
$$

这里每个含因子 $\lambda(q)$ 的项正是在该时刻位于 $q$ 且随后 $k$ 步不访 $q$ 的概率。让 $N$ 增大并将整数段长写成尾指标之和，得 $\mathbb E_c\sigma_n\le n/\lambda(q)$，其中用到了同分布的段长。对诊断取 $\lambda=\mu$。实际持久律下，按 $\pi_q$ 加权给出同一个上界 $n/\mu(q)$，因为

$$
\sum_\ell\pi_q(\ell)\frac{p_\ell}{\Pi(q,\ell)}=\frac1{\mu(q)}.
$$

因此在指令预算 $N>0$ 内用前 $n$ 段，未完成时任意判决，错误上界可在第 4 节相应界上加 $n/(N\lambda(q))$，实际持久混合用其混合错误界并取 $\lambda=\mu$。原始时长预算 $T>0$ 下，完成恰好在边界时也计入，用 $S_{\sigma_n}\le\sigma_n\log2$，加项可取 $n\log2/(T\lambda(q))$。两者均由 Markov 不等式得到。令 $n$ 趋于无穷且为预算的低阶量即可得到一致性。沿任一具有无限次回返且判决最终正确的历史，直接使用预算内全部已完成段也最终正确，因为完成段数趋于无穷。

**高倾斜参数。** 任给 $q$ 和有限 $N$，可到达的前缀只有有限个。在每一行，$z\to\infty$ 时的极限为最大合法重叠地址上的均匀选择。有限乘积逐项收敛，故长 $N$ 的分布在全变差下收敛。任给 $\epsilon>0$，可取两个不同的实际高倾斜参数使其距离小于 $\epsilon$。等先验二元检验的成功概率至多 $(1+\epsilon)/2$，因为若按事件 $A$ 判第一种，成功概率是 $(1+P(A)-P'(A))/2$，独立随机化可再取平均。

即使允许读取越过固定原始时长预算的那条指令，在给定 $q,T$ 时仍有一个足够长的确定有限前缀。为证此点，假设某条无限合法历史的总时长有限。则 $s\to1$，故步长 $\|q_{j+1}-q_j\|=\sqrt{2(1-s)}\to0$。取紧球面上的聚点 $x$。不固定 $x$ 的地址只有有限个，在 $x$ 的某邻域内其位移有共同正下界。可取该邻域为开球，若这类地址为空则任取开球。足够晚再进入球时，以后只能走固定 $x$ 的地址，因为这些正交变换保持到 $x$ 的距离，使轨道留在球内。该距离只能恒为零，否则 $x$ 不能为聚点。这违反严格准入。若耗时不超过 $T$ 的前缀可任意长，有限分支性就允许逐步选择仍有任意长延伸的一支，得到上述不可能的无限历史。故预算内步数有界，再加一步即可。于是预算读数作为有限前缀的函数仍满足上述不可区分性界。

**固定段数另需论证。** 给出一个固定有理起点，使任意固定有限段数的完整记录也有上述高参数障碍。固定 $b\in\mathcal B$，令 $M=M_{(b,b)}$。这是绕 $b$ 轴将虚部旋转 $\pi/3$ 的共轭作用，标量部分不动。确实 $v_b=\cos(\pi/6)+(b/\sqrt3)\sin(\pi/6)$，展开共轭即保持轴向分量并将垂直分量 $w'$ 变为 $w'\cos(\pi/3)+(b/\sqrt3)\times w'\sin(\pi/3)$。

在实单位圆 $x(t)=\cos t+(b/\sqrt3)\sin t$ 上选一点 $x_*$，使固定它的地址恰为 $(b,b),(-b,-b)$。因为若右侧为 $\pm b$，左侧必须与之相同。其余右侧向量有非零垂直分量，绕轴旋转 $2t$ 后在一周内只能有限次等于某个指定左侧向量，避开有限多个参数即可。其他地址在 $x_*$ 的重叠值都严格小于一。由连续性，充分靠近 $x_*$ 时，$M,M^{-1}$ 对应的两个相等重叠值严格大于所有其余值，相等性来自正交性。

在此邻域内取以 $x_*$ 为球心的小球，再在球内取不在该圆上的有理单位点 $q$。这样的点存在，因为 $(1-|u|^2,2u)/(1+|u|^2)$ 将 $\mathbb R^3$ 参数化到除去一个点的球面，逆映射为虚部除以一加标量部，而有理参数稠密。$M^j q$ 全在球内，因 $M$ 固定球心，且恰有六个不同点，因为垂直分量非零。两个最优地址在六点都合法。极限选择因此在六点环上等概率走正反方向。从任一点连续六次正向就保证至少一次正时刻访问 $q$，逐块条件避免概率至多 $1-2^{-6}$，所以从任一给定块开始连续 $m$ 块不访 $q$ 的概率至多为 $(1-2^{-6})^m$。令 $m\to\infty$，再对起始块取可数并，可知仅有有限次回返的事件概率为零。

给定有限段数，每组指定完整词的概率是有限乘积，趋于这个比较过程的相应概率。极限在可数词组上总质量为一。取承载极限质量至少 $1-\epsilon$ 的有限集，在集内逐项收敛，集外两者的质量之和上极限至多 $2\epsilon$。故有全变差收敛，任意两个充分高的不同实际倾斜类又可任意接近。这个例子已排除跨所有起点的统一优势，无须假定每个起点的极限选择都常返。主定理得证。
:::

## 8. 标定与物理范围

本论证使用精确指令记录、带符号相等检验和给定 $p,\kappa$ 所确定的相对权重。斜率读数本身用到权重比，转换为绝对纵坐标还要用到增益。若放开公共权重的标定，仅在条件行的公式中同时以 $z+t$ 和 $w(s)s^{-t}$ 替换 $z,w(s)$ 就能保持各概率不变，前提是新参数仍在允许范围内。这项代数恒等式不保证另一套 H.7.1 零点制备存在。上述判决是对精确概率的数学构造，带噪仪器的性能、有限精度可计算性及物理计时换算均需另外的依据。

固定权重让倾斜参数趋于无穷时，每行选择最大的合法重叠值。改为在各高度截断内等权计数并重新标定，若 $T\kappa_T\to\infty$，则秩为整条历史选定一个重叠值，[它甚至可以是 $1/2$](appendix-h-native-zero-counting-limit.md#ou-native-zero-cycle)。缺失的合法槽使这一极限与所有有限乘积极限可分。要[比较两个有限乘积极限](appendix-h-native-zero-counting-limit.md#ou-native-zero-identification)，可以同时恢复整条合法轨道上的经验行。若两套行相同，式 (10) 中两个变换的指数增长率就迫使倾斜参数的支撑宽度相等。这一宽度恰为乘积极限。即使如此，同一标定下的等高符号与重数槽仍不可分辨。

一条持久标记路径中的经验行趋于所抽类的行。它不能代替[第 15.2 节的多次独立制备](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L58-L70)来测定总体的物质响应频率，也不给出选择先验、增益或联合权重的物理原理。这里给出指定模型内的书面证明，未增加形式内核验证结论。[H.7.6 的四项要求](https://github.com/the-omega-institute/trureturing-books/blob/b8d8683e9641cae19e7f604679b110afe044e3b1/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md#L560-L564)仍是 **4/4 MODEL 见证，0/4 第一性原理推导**。

1. 共同作用量须在不事后拟合的条件下决定规范耦合与重阈值匹配、绝对尺度、Higgs 质量及电弱层级。
2. 须选出恰好三代手征粒子，并给出严格局域、规范不变、无倍增子的四维相互作用测度。
3. 同一真空中可迁移的味动力学须解释重部门反馈、轻子与中微子混合及保护质子的紫外六维算符系数。
4. 洛伦兹极限须给出无质量自旋二、牛顿常数归一化，并在控制电弱势和截断依赖下非循环地导出小正宇宙学常数。
