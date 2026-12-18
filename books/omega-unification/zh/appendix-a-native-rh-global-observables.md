# 全局 RH 谱实现与观测

完整有符号 RH 读数 $F=K/M$（$M=K(0)>0$）与平方读数 $h=F^2$，在有限原生轨道的全时域必要检验中是否不同？
它们的谱测度不同，生成的离散加法群也可能不同，但对所有实值加性映射的两个检验分别等价：对应映射的小时间差亏量下极限恰好加倍，一阶绝对矩则同时有限或同时无穷。
关键是先匹配两个实际频率群上的全部映射，再比较卷积谱。
以下先证明一般有限轨道约束，再给出这一完整比较及其零频后果，最后区分有限门顶点观测与沿原生圆弧连续观测的实现及代价。
RH、完整谱展开、零点计数和尖点展开沿用已有数学输入；这里的比较为 `ARGUED` 书面推导。

## 有限原生轨道在全时域的纯点谱约束

`ARGUED` 原始有符号门的作用为 $Q\mapsto lQ\bar r$，左右因子属于由 24 个 Hurwitz 单位构成的群。每个样本可独立选取初始四元数，此后各站均位于其有限双侧群轨道中。令 $Q(t)$ 为 $t\in\mathbb R$ 处的随机单位四元数。假设其有符号平稳 Gram 核具有纯点谱
$$
\mathbb E\langle Q(s),Q(t)\rangle
=\int e^{i(t-s)\gamma}\,d\mu(\gamma),\qquad
\mu=\sum_{\gamma\in\Sigma}m_\gamma\,\delta_\gamma,\quad
m_\gamma>0,\quad \sum_\gamma m_\gamma=1.
$$
这里 $\Sigma$ 可数且关于零对称，谱质量也对称。对完整 RH 核，按 `ActualKernelGlobalStrictPositivity.actual_cosine_hasSum` 合并相等的有符号零点虚部并除以 $M=K(0)$，得到相应的频率与权重。记 $\Lambda=\operatorname{span}_{\mathbb Z}\Sigma$。

### 对频率加性映射的必要条件

对任一在 $\Sigma$ 上非零的加性映射 $a:\Lambda\to\mathbb R$，上述有限轨道实现必满足
$$
\liminf_{u\downarrow0}\frac{1}{u}
\sum_{\gamma\in\Sigma}m_\gamma[1-\cos(u a(\gamma))]>0.
$$
特别地，
$$
\sum_{\gamma\in\Sigma}m_\gamma|a(\gamma)|=\infty .
$$

在随机四元数坐标的复化 $L^2$ 空间中，Gram 恒等式使 $e_t(\gamma)=e^{it\gamma}\mapsto Q(t)$ 延拓为从 $L^2(\mu)$ 到观测向量闭复张成空间的等距映射。指数函数在 $L^2(\mu)$ 中总稠密，因为与所有指数正交的向量给出傅里叶变换恒零的有限复测度。记单点指示函数在此映射下的像为 $F_\gamma$。这些向量两两正交，并满足 $\|F_\gamma\|_2^2=m_\gamma$、$F_{-\gamma}=\overline{F_\gamma}$ 及 $Q(t)=\sum_\gamma e^{it\gamma}F_\gamma$，级数在 $L^2$ 中收敛。

时间特征标 $\gamma\mapsto e^{it\gamma}$ 在离散群 $\Lambda$ 的紧特征标群 $\widehat{\Lambda}$ 中稠密。紧交换群的任何真闭子群均有非平凡零化子，而若 $\lambda\in\Lambda$ 满足对每个实数 $t$ 都有 $e^{it\lambda}=1$，则 $\lambda=0$。由可数性知 $\widehat{\Lambda}$ 可度量。定义
$$
Q_a(t)=\sum_{\gamma\in\Sigma}e^{it a(\gamma)}F_\gamma .
$$
对固定的 $t$，其相位构成 $\Lambda$ 的一个特征标。用时间特征标逼近此相位，由正交性和支配收敛得到原始观测 $Q(t_j)$ 在 $L^2$ 中趋于 $Q_a(t)$。再取几乎处处收敛子序列。有限样本轨道为闭集，因此 $Q_a(t)$ 几乎必然属于 $Q(0)$ 的同一有限轨道。对任意预先选定的可数时刻集，可同时使用这一性质。

令 $\Delta_a(u)=\sum_\gamma m_\gamma[1-\cos(u a(\gamma))]$。由正交性，$\mathbb E\|Q_a(t+u)-Q_a(t)\|^2=2\Delta_a(u)$，且 $Q_a$ 在 $L^2$ 中连续。以 $d$ 记样本有限轨道中不同状态的最小间距，单点轨道取 $d=+\infty$。通过比较有限组两两距离并忽略零距离可知这是可测的正随机变量。若 $u_j\downarrow0$ 且 $\Delta_a(u_j)/u_j\to0$，固定 $T>0$ 并令 $n_j=\lfloor T/u_j\rfloor$。在 $\{d\ge\epsilon\}$ 上，若 $Q_a(0)$ 与 $Q_a(n_j u_j)$ 不同，则该分割中至少一对相邻状态的差范数达到 $\epsilon$。并集界与二阶矩给出概率上界 $2n_j\Delta_a(u_j)/\epsilon^2$，趋于零。由 $L^2$ 连续性，$Q_a(T)=Q_a(0)$ 在 $\{d\ge\epsilon\}$ 上几乎必然成立。再令 $\epsilon\downarrow0$ 即得几乎必然相等。对在 $\Sigma$ 上非零的 $a$，可取 $T>0$ 使某个支持频率满足 $T a(\gamma)\notin2\pi\mathbb Z$。于是 $\mathbb E\|Q_a(T)-Q_a(0)\|^2=2\Delta_a(T)>0$，矛盾。由于 $(1-\cos(ub))/u\le |b|$ 且对固定 $b$ 该商趋于零，支配收敛给出一阶矩必须发散。

证明使用有限轨道条件及全时域的精确二点恒等式。对重新赋予频率的观测族，只用到了选定时刻的同轨道性及 $L^2$ 连续性。

### 原谱与平方谱的加性检验比较

先把上述一般谱具体化。令 $I$ 索引每一个有符号非平凡零点出现项，保留解析重数。
已有 RH 谱输入给出实且非零的虚部 $\gamma_k$，以及

$$
\begin{aligned}
w_k&=(1/4+\gamma_k^2)^{-1},\qquad p_k=w_k/M,\\
M&=\sum_{k\in I}w_k\in(0,\infty),\\
\mu&=\sum_{k\in I}p_k\delta_{\gamma_k}
=\sum_{\gamma\in\Sigma}m_\gamma\delta_\gamma,\\
m_\gamma&=\sum_{\gamma_k=\gamma}p_k,\\
F(t)&=K(t)/M=\int e^{it\gamma}\,d\mu(\gamma).
\end{aligned}
$$

这里 $\Sigma$ 始终指正质量原子的集合，不取拓扑闭包；$\mu$ 对称、总质量为一且 $\mu(\{0\})=0$。
若某个有符号虚部的重数为 $r_\gamma$，则 $m_\gamma=r_\gamma/[M(1/4+\gamma^2)]$。
每个正虚部出现项的共轭频率对质量仍是后文的 $a_\gamma/M=2/[M(1/4+\gamma^2)]$。
这些定义不改变 $K$、权重、$M$ 或全实数时间域。

平方读数的谱概率恰为卷积 $\mu_2=\mu*\mu$。具体地，

$$
\begin{aligned}
\Sigma_2&=\Sigma+\Sigma,\qquad
\mu_2=\sum_{\lambda\in\Sigma_2}n_\lambda\delta_\lambda,\\
n_\lambda&=\sum_{\substack{\gamma,\eta\in\Sigma\\\gamma+\eta=\lambda}}m_\gamma m_\eta\\
&=\frac{1}{M^2}\sum_{\substack{k,l\in I\\\gamma_k+\gamma_l=\lambda}}w_kw_l,\\
\int e^{it\lambda}\,d\mu_2(\lambda)&=F(t)^2=h(t).
\end{aligned}
$$

原级数由 $\sum_kp_k=1$ 绝对一致收敛，乘积级数由 $\sum_{k,l}p_kp_l=1$ 控制，故相乘和按相等频率和重排均合法。
Tonelli 定理给出 $\sum_\lambda n_\lambda=1$；每一对支持原子都贡献正质量，因此原子集合确实是 $\Sigma_2$。
将两个频率同时取反还给出 $n_{-\lambda}=n_\lambda$，所以平方谱也对称。
这里是所有有序出现项对：重数 $r_\gamma,r_\eta$ 给出 $r_\gamma r_\eta$ 个交叉项，自配对给出 $r_\gamma^2$ 个。
不同虚部对具有同一个和时也全部相加；没有删除、相消或重新归一化。

特别地，平方谱的零频质量为

$$
\begin{aligned}
\kappa&=\mu_2(\{0\})=\sum_{\gamma\in\Sigma}m_\gamma^2
=\frac12\sum_{\gamma>0}\beta_\gamma^2,\\
\beta_\gamma&=2m_\gamma,\qquad \sum_{\gamma>0}\beta_\gamma=1.
\end{aligned}
$$

故 $0<\kappa\le1/2$，等号 $\kappa=1/2$ 当且仅当原谱只有一个共轭频率对。
这是因为 $1-\sum\beta_\gamma^2=\sum_{\gamma\ne\eta>0}\beta_\gamma\beta_\eta$，每项非负。
已有累积零点计数趋于无穷，而有界高度内的计数及每个解析重数有限，所以实际完整谱有无穷多个不同正虚部，给出 $0<\kappa<1/2$。
这是谱质量的陈述，零频原子保留在总质量一的 $\mu_2$ 中。

现在比较实际的离散群

$$
\Lambda=\operatorname{span}_{\mathbb Z}\Sigma,\qquad
\Lambda_2=\operatorname{span}_{\mathbb Z}\Sigma_2.
$$

两者均按离散代数群处理，即使它们在通常实数拓扑中稠密，也不要求下面的映射在该拓扑下连续。
固定 $\gamma_*\in\Sigma$。对称性及
$\gamma+\eta=(\gamma-\gamma_*)+(\eta-\gamma_*)+2\gamma_*$ 给出

$$
\Lambda_2=\operatorname{span}_{\mathbb Z}
\bigl(\{\gamma-\gamma_*:\gamma\in\Sigma\}\cup\{2\gamma_*\}\bigr),
\qquad 2\Lambda\subseteq\Lambda_2\subseteq\Lambda.
$$

因此 $\Lambda/\Lambda_2$ 由所有支持频率的同一个陪集生成，该陪集的阶至多为二。
更具体地，$\Lambda_2$ 恰由至少有一个偶数系数总和表达式 $\sum_j z_j\gamma_j$ 的元素组成：频率对之和有偶数总和，反向则用上式的差及 $2\gamma_*$ 表示。
于是 $\Lambda_2=\Lambda$ 当且仅当存在有限整数关系 $\sum_jz_j\gamma_j=0$，其中 $\sum_jz_j$ 为奇数。
奇数关系消去上述唯一可能的二阶陪集；反之，将 $\gamma_*$ 写成频率对之和的整数线性组合，再移项，就得到奇数关系。
若不存在这种关系，系数总和模二定义良好的满同态 $\varepsilon:\Lambda\to\mathbb Z/2\mathbb Z$，其核恰为 $\Lambda_2$，所以指数为二。
这里不选择实际黎曼虚部属于哪一种情形。

群可能不同，但全部实值加性映射有典范对应：

$$
\begin{aligned}
\operatorname{Hom}(\Lambda,\mathbb R)&\longrightarrow
\operatorname{Hom}(\Lambda_2,\mathbb R),\\
a&\longmapsto b=a|_{\Lambda_2},\\
a(\lambda)&=\tfrac12 b(2\lambda)\qquad (\lambda\in\Lambda).
\end{aligned}
$$

最后一行给出反向映射。它由 $2\Lambda\subseteq\Lambda_2$ 定义，显然可加；在 $\Lambda_2$ 上由 $b(2\lambda)=2b(\lambda)$ 恢复 $b$。
任何延拓都必须满足 $2a(\lambda)=b(2\lambda)$，故唯一。
若 $a(\gamma)\ne0$，则 $2\gamma\in\Sigma_2$ 且 $b(2\gamma)=2a(\gamma)\ne0$；若 $a$ 在 $\Sigma$ 上为零，它在整个 $\Lambda$ 上为零。
所以这个双射恰好匹配两个检验各自要求的「在支持上非零」映射。
两群还有同一个有理张成空间 $V$。清除有限个分母后，每个 $v\in V$ 都可写为 $v=\lambda/n$，其中 $\lambda\in\Lambda$，$n$ 为正整数。
每个映射唯一延拓为 $V$ 上的有理线性映射：取值 $a(\lambda)/n$，交叉相乘验证与表示无关。
给虚部指定值 $\gamma\mapsto x_\gamma$ 定义允许的映射，当且仅当保持每一个实际整数关系。
反向的构造是 $a(\sum_jz_j\gamma_j)=\sum_jz_jx_{\gamma_j}$；两个表达式之差是一条关系，故取值与表示无关，并且可加。
重数增加质量，不增加独立赋值的自由度。
这里使用实数加法群中唯一的除以二，不把两群本身等同。

固定对应的 $a,b$，令 $\xi_a=a_*\mu$ 为像测度。它是对称概率；所有被映射合并的原子，包括映到零的原子，都仍保留。
因为 $b(\gamma+\eta)=a(\gamma)+a(\eta)$，上述非负双重求和给出 $b_*\mu_2=\xi_a*\xi_a$。
其原子及零频质量明确为

$$
\xi_a(\{x\})=\sum_{a(\gamma)=x}m_\gamma,\qquad
(b_*\mu_2)(\{0\})=\sum_{x\in a(\Sigma)}\xi_a(\{x\})^2.
$$

第二式将所有满足 $a(\gamma)+a(\eta)=0$ 的有序对归组，再用 $\xi_a(\{-x\})=\xi_a(\{x\})$；它也包括原频率不相反却映成相反值的对。
定义

$$
\begin{aligned}
\varphi_a(u)&=\sum_\gamma m_\gamma\cos(u a(\gamma)),\\
\Delta_a(u)&=1-\varphi_a(u),\\
\Delta^{(2)}_b(u)&=\sum_\lambda n_\lambda[1-\cos(u b(\lambda))]\\
&=1-\varphi_a(u)^2\\
&=(1+\varphi_a(u))\Delta_a(u)
=2\Delta_a(u)-\Delta_a(u)^2.
\end{aligned}
$$

对称性使 $\varphi_a$ 为实值且 $|\varphi_a|\le1$。
每个 $a(\gamma)$ 都是有限实数，故由总质量一及支配收敛，$\varphi_a(u)\to1$；这不需要有限一阶矩或 $a$ 的拓扑连续性。
对于任意 $0<\epsilon<2$，充分小的正 $u$ 满足

$$
(2-\epsilon)\frac{\Delta_a(u)}u
\le\frac{\Delta^{(2)}_b(u)}u
\le(2+\epsilon)\frac{\Delta_a(u)}u.
$$

各商非负。取下极限再令 $\epsilon\downarrow0$，得到

$$
\liminf_{u\downarrow0}\frac{\Delta^{(2)}_b(u)}u
=2\liminf_{u\downarrow0}\frac{\Delta_a(u)}u
\quad\text{在 }[0,+\infty]\text{ 中成立}.
$$

下极限为零时上界给出零；有限正值时两界夹出两倍；为无穷时下界给出无穷。
这是对每一个匹配映射的结论，没有把映射的全称量词与极限交换。

一阶绝对矩要另行比较。记

$$
J_a=\sum_\gamma m_\gamma|a(\gamma)|,\qquad
J^{(2)}_b=\sum_\lambda n_\lambda|b(\lambda)|.
$$

在积测度 $\xi_a\times\xi_a$ 上记坐标为 $X,Y$。Tonelli 定理给出 $J^{(2)}_b=\mathbb E|X+Y|$，对称性又给出 $\mathbb E|X+Y|=\mathbb E|X-Y|$。
逐点恒等式 $(|x+y|+|x-y|)/2=\max(|x|,|y|)$ 可分两种情形验证：若 $|x|\ge|y|$，分子的和为 $2|x|$，另一情形交换 $x,y$。
因此有

$$
J^{(2)}_b=\mathbb E\max(|X|,|Y|),\qquad
J_a\le J^{(2)}_b\le2J_a.
$$

这些非负积分恒等式和不等式允许无穷值；积测度只是卷积的积分表示，不假定零点相位独立，也不构造原生过程。
它们立即给出 $J_a<\infty\iff J^{(2)}_b<\infty$ 及 $J_a=\infty\iff J^{(2)}_b=\infty$。

若 $J_a=0$，正质量性使 $a$ 在支持上为零，两个矩均为零。
若 $0<J_a<\infty$，则 $J^{(2)}_b=J_a$ 当且仅当所有支持原子上的 $|a(\gamma)|$ 为同一个常数 $c>0$。
事实上差为 $\mathbb E(|Y|-|X|)_+$；其为零迫使每一对正质量原子的模长按该方向有序，交换这对原子即迫使相等。反向在恒定模长时由最大值公式直接成立。

同在有限矩情形，$2J_a-J^{(2)}_b=\mathbb E\min(|X|,|Y|)$；任何 $a(\gamma)\ne0$ 的正质量对角项使其严格为正。
故非零映射满足 $J_a\le J^{(2)}_b<2J_a$，而有限情形的上端等号只属于零映射。
恒定模长的非零情形有 $\xi_a=(\delta_c+\delta_{-c})/2$，故 $\varphi_a(u)=\cos(cu)$，两个亏量除以 $u$ 都趋零。

当 $J_a=\infty$ 时两个矩都无穷，不对其作差或断言严格大小。

以 $\mathcal P(\theta)$ 表示谱概率 $\theta$ 对每一个在其支持上非零的实加性映射均满足正下极限检验，以 $\mathcal A(\theta)$ 表示这些映射的一阶绝对矩全部发散。
每次均使用该谱自身的离散生成群。由上面的映射双射，分别有

$$
\mathcal P(\mu)\iff\mathcal P(\mu_2),\qquad
\mathcal A(\mu)\iff\mathcal A(\mu_2).
$$

从原谱向平方谱用限制，从平方谱向原谱用唯一延拓，正下极限由两倍公式传递，矩的发散由两侧界传递。
失败见证也在两个方向匹配：正下极限检验的失败恰是某个合格映射的下极限为零；矩检验的失败恰是某个合格映射具有有限矩。
对任一个谱，若矩有限，由 $0\le(1-\cos(ux))/u\le|x|$ 及逐点趋零，支配收敛给出亏量除以 $u$ 趋零。
因此 $\mathcal P$ 蕴含 $\mathcal A$；这里不把矩发散反推为正下极限。
零映射在两边均被排除，其亏量和矩恒零。若一般谱退化为 $\delta_0$，两群均为零群，两个全称检验均为空真；实际 RH 谱不属于此退化情形。

对实际数据，非空可数对称支持、正质量和归一化已由完整谱输入逐项满足，故上述比较无需简单零点或任何独立性假设。
记 $U=M-K$。普通缩放 $a(\lambda)=c\lambda$、$c\ne0$ 确实通过正下极限检验：由给定尖点展开及偶性，

$$
\frac{\Delta_a(u)}u
=\frac{U(|c|u)}{Mu}
=\frac{|c|}{2M}\log(1/u)+O_c(1)\longrightarrow\infty.
$$

平方谱对应映射的下极限也无穷，两个矩也都发散。
然而全部抽象映射的检验仍需判定：是否存在非零赋值 $\gamma\mapsto x_\gamma$，保持所有关系 $\sum_jz_j\gamma_j=0\Rightarrow\sum_jz_jx_{\gamma_j}=0$，却使加权亏量的下极限为零，或使 $\sum_\gamma m_\gamma|x_\gamma|$ 有限？
这里没有给出这样的实际见证，也没有证明它不存在；普通缩放不能替代这一全称问题。实际奇数关系是否存在同样未定，但不影响已证明的对应。

复用前面的有限轨道约束，若任一读数在该模型内有精确全时域有符号 Gram 实现，则其谱通过两个必要检验，因而另一个谱也通过。
任何一个合法的失败见证都会在该有限轨道类中同时排除两种读数；通过检验则没有给出任一种读数的原生实现、正谐波分解或全部全局障碍的分类。
这里的假设是每个样本在原始 Hurwitz 双侧门群的同一个有限轨道中。
任意 $S^3$ 路径具有局部有限锐角步，并不能保证这个全局有限轨道条件。后文的圆弧内部连续观测使用另一种观测类。

记 $\widehat\theta(t)=\int e^{it\lambda}\,d\theta(\lambda)$。两种谱都给出实正半定 Gram 核：对有限个实系数 $c_j$ 和实时间 $t_j$，

$$
\sum_{i,j}c_ic_j\widehat\theta(t_i-t_j)
=\int\left|\sum_jc_je^{it_j\lambda}\right|^2d\theta(\lambda)\ge0,
\qquad \theta\in\{\mu,\mu_2\}.
$$

有限和的交换由 $(\sum_j|c_j|)^2$ 控制。这种 Gram 正性与标量逐点非负不同；$h\ge0$ 另由平方得到。
尖点使充分小的正时差处 $0<F(t)<1$，故 $F,h$ 都是连续非恒定实函数。介值定理使其值域含一个非退化区间，因而在全实数时间域上都不是有理值读数。
允许有理系数作 Gram 检验不改变这一点，也没有建立有理数域上的秩断言。
时间堆仍是 $[s,t,u]=s-t+u=u-t+s$，其外槽交换性不因读数平方而改变。
这些谱比较不提供原生控制、物理零模、完整 Law III 或物理统一的推论。

### 障碍与平稳观测因子

取 $a(\lambda)=\lambda$，即可排除带有非零频率的有限谱。更一般地，若某个正频率 $\gamma_0$ 不属于其余正频率的有理线性张成空间，可构造有理线性映射，使其在 $\gamma_0$ 上取一，在其余正频率上取零。限制到 $\Lambda$ 后有有限的一阶矩，与必要条件矛盾。因此正频率有理独立足以排除非恒定全局实现。加权一阶矩条件也适用于在无穷多个频率上非零的映射。对完整黎曼谱应用该条件，取决于各频率间实际成立的加性关系。

若轨道律平稳，所有观测生成时间平移作用的一个纯点因子。事实上，$F_\gamma$ 的各坐标是复化时间平移的特征函数。坐标观测位于频率属于 $\Lambda$ 的特征函数闭线性张成空间。该空间内有界元素的乘积仍在其中。先用模长的平移不变函数截断特征函数，得到有界特征函数，再依次于 $L^2$ 中用有限有界特征函数和逼近各因子，利用乘积的特征频率相加。由于有限个观测坐标的联合分布具有紧支撑，坐标多项式在观测生成的 $L^2$ 空间中稠密。因此所有标量柱观测都有支撑于 $\Lambda$ 的纯点谱，自相关是 Bohr 殆周期函数。高阶相关中，特征分量的乘积允许频率相加。

当目标谱在零处无原子时，还可得到逐轨道的必要条件。由频率展开和支配收敛，$T^{-1}\int_0^T Q(t)\,dt$ 在 $L^2$ 中趋零。每个平均值都是确定时刻观测的凸组合的 $L^2$ 极限，因而几乎必然属于该样本有限轨道的凸包。取几乎处处收敛的子序列可知该凸包包含零。

平方谱需要保留不同的零频结论。对目标谱 $\theta\in\{\mu,\mu_2\}$ 的一个假定有限轨道实现，以 $Z_\lambda$ 记其正交频率分量，满足 $\|Z_\lambda\|_{L^2}^2=\theta(\{\lambda\})$；无零原子时置 $Z_0=0$。
原谱情形的这些分量就是上面的 $F_\gamma$。由 Gram 恒等式得到的 $L^2$ 连续性，时间平均可定义为 $L^2$ Bochner 积分，且

$$
\frac1T\int_0^TQ(t)\,dt
=Z_0+\sum_{\lambda\ne0}
\frac{e^{iT\lambda}-1}{iT\lambda}Z_\lambda
\longrightarrow Z_0\quad\text{于 }L^2.
$$

非零频率的系数模长至多一且逐项趋零，正交性与总质量一给出此极限。
对每个固定 $T$，确定时刻的 Riemann 凸组合在 $L^2$ 中逼近积分；取几乎处处收敛子序列，利用样本有限轨道凸包的闭性，使该平均值几乎必然落在此凸包中。
再令 $T$ 取正整数并取几乎处处收敛子序列，就得到 $Z_0\in\operatorname{conv}O$ 几乎必然成立，其中 $O$ 是该实现的样本轨道。
整个论证只用可数多个确定时刻，不要求样本路径可积或连续。
对原谱，$\mathbb E\|Z_0\|^2=0$ 恢复 $0\in\operatorname{conv}O$。
对平方谱，得到的是 $\mathbb E\|Z_0\|^2=\kappa$，并非逐样本 $\|Z_0\|^2=\kappa$；这也不排除凸包另有零点。
两者是各自假定实现的结论，不共用一个已构造轨道。零频质量不贡献加性亏量或矩，因为映射把零送到零，但它仍决定这个平方范数期望，不能删去再归一化。

### 独立标签平移网格的全时域障碍

平移独立标签网格可以在短跨度内实现谱核。在全直线上的平稳网格混合中，给定正且有限的格宽 $a$，若条件标签平均为 $\bar q$，则条件相关为 $\|\bar q\|^2+(1-\|\bar q\|^2)(1-|t|/a)_+$。当 $|t|\to\infty$ 时每个条件相关均有极限，由有界收敛，任意概率混合仍有极限，包括混入恒定路径的情况。完整归一化 RH 核由尖点知非恒定，且余弦级数绝对一致收敛使其 Bohr 殆周期。有正无穷极限的 Bohr 殆周期函数必为常数，因为对任意固定时刻可以选择趋于无穷且误差趋零的近似周期，再对平移时刻取极限。因此全时域独立标签网格混合无法实现完整谱核，且该结论无需假设零点之间的加性关系。

### 精确谐波例子与谱的充分条件

固定 $\omega>0$。在周期圆上依次取六个零标量高度的单位法向量，其分子为
$$
(i+j),\quad(i+k),\quad(-j+k),\quad(-i-j),\quad(-i-k),\quad(j-k),
$$
均除以 $\sqrt2$，构成正六边形。原始门地址依次为 $(1,910,462,1,910,462)$。每条边重叠为 $1/2$，其规定短弧全程标量高度为零。以每单位时间 $\omega/(2\pi)$ 圈推进相位，并把初相位取为均匀随机变量。所得平稳过程在每个有界区间内只执行有限次门。

记六个标签的离散 Fourier 系数为 $C_r=\sum_{j=0}^5q_j e^{-2\pi i r j/6}/6$。递推式 $q_{j+2}-q_{j+1}+q_j=0$ 将其支撑限制于 $r\equiv\pm1\bmod6$。Parseval 恒等式与标签的实数性给出 $\|C_1\|^2=\|C_{-1}\|^2=1/2$。对周期阶跃函数逐格积分，当 $n\ne0$ 时将 $C_n$ 乘以 $6(1-e^{-2\pi in/6})/(2\pi in)$。因此共轭频率对 $\pm n\omega$ 的总质量恰为
$$
\frac{9}{\pi^2n^2}\qquad(n\ge1,\ n\equiv\pm1\bmod6),
$$
其余质量均为零，特别是零频原子为零。还可只选对顶点 $q_0$ 与 $-q_0$，在各半周期交替取值，每次翻转时执行三门字 $(1,910,462)$ 或其逆。对二值方波的两个常值区间积分得到共轭频率对的质量 $8/(\pi^2n^2)$，其中 $n\ge1$ 为奇数，其余质量为零。

对基频与周期律作概率混合，所得谱恰为对应谱测度的混合。额外零频质量可以由恒定轨道给出。因此任何允许上述正谐波分解的对称概率测度在此原生模型中均可全局实现。每个具有正混合质量的谐波列必须完整落在目标支撑内。对完整 RH 谱，上述加性必要条件和谐波充分条件仍分别有待判定。

## 沿原生圆弧连续运行的全时域 RH Gram 实现

`ARGUED` 令 $K$ 为完整修正 RH 谱核，$M=K(0)>0$，$U=M-K$。对按解析重数计入的正虚部 $\gamma$，记 $a_\gamma=2/(\gamma^2+1/4)$。完整余弦展开给出 $K(x)=\sum_{\gamma>0}a_\gamma\cos(\gamma x)$ 与 $\sum_{\gamma>0}a_\gamma=M$。

六个零标量高度的原生单位法向量分子依次为
$$
i+j,\qquad i+k,\qquad -j+k,\qquad -i-j,\qquad -i-k,\qquad j-k
$$
分母均为 $\sqrt2$。循环记为 $q_0,\ldots,q_5$，对应的原始门地址为 $(1,910,462,1,910,462)$。有 $\langle q_0,q_1\rangle=1/2$ 及 $q_{j+2}=q_{j+1}-q_j$。令 $u=q_0$、$v=(2q_1-q_0)/\sqrt3$，得到一对正交归一的纯虚四元数，且
$$
q_j=u\cos(j\pi/3)+v\sin(j\pi/3).
$$
六条规定短弧由此拼成大圆 $q(\theta)=u\cos\theta+v\sin\theta$ 的六个连续扇区。每段法向角为 $\pi/3$，全程标量高度为零，实际长度为 $\rho_0\pi/3$，其中 $\rho_0=1/\sqrt2-1/2$。符号重放核验了六个原生门端点变换及圆的参数化。

每个样本按质量 $a_\gamma/M$ 抽取一次正虚部 $\Gamma$，并独立抽取模 $2\pi$ 均匀相位 $\Phi$。对每个实站点时刻取连续法向量
$$
Q(t)=q(\Phi+\Gamma t).
$$
样本沿规定的短弧顺序运行，实际速度恒为 $\rho_0\Gamma$。每个有界时间区间只经过有限个扇区。时间平移后，给定 $\Gamma$ 的相位仍均匀，故轨道律平稳。由正交归一性，$\langle Q(s),Q(t)\rangle=\cos(\Gamma(t-s))$，从而
$$
\mathbb E\langle Q(s),Q(t)\rangle=K(t-s)/M
\qquad(s,t\in\mathbb R).
$$
完整谱平移向量的闭线性张成空间与相应 $Q(t)$ 在 $L^2$ 中的闭线性张成空间由该恒等式得到实 Hilbert 等距映射。轨道允许在门弧内部连续观测。六个门顶点确定扇区，观测空间包含整个圆。

任何精确实现这一全时域 Gram 核的常速圆轨道律均具有同样的绝对角速度分布。其余弦变换确定一个有限对称测度，该测度将正角速度质量平分到两个符号，并保留零速质量。由傅里叶变换的唯一性，可再恢复 $[0,\infty)$ 上的原分布。下面的一阶矩公式表明，精确律在任意正跨度 $H$ 上均具有无限期望实际弧长。

## 常速圆轨道的最小期望弧长

设 $[0,\infty)$ 上的角速度律为 $\nu$，记 $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$ 及 $m_1(\nu)=\int\gamma\,d\nu(\gamma)$。取均匀初相位后，以抽得的恒定角速度遍历相同的六个扇区。零速对应恒定轨道。固定跨度 $H>0$ 的期望实际长度为 $H\rho_0m_1(\nu)$，在满足 $\sup_{0\le x\le H}|C_\nu(x)-K(x)/M|\le\delta$ 的律中记其下确界为 $\mathcal L_H(\delta)$。当 $\delta\downarrow0$ 时，记 $D=\log(1/\delta)$，有
$$
\mathcal L_H(\delta)
=\frac{H\rho_0}{2\pi M}\bigl(D+\log D\bigr)^2+O_H(D).
$$
因此 $\log^2(1/\delta)$ 的主项系数为 $H\rho_0/(2\pi M)$。

下界使用非负积分恒等式
$$
\int_0^\infty\frac{1-\cos y}{y^2}\,dy
=\int_0^\infty t\left(\int_0^\infty e^{-ty}(1-\cos y)\,dy\right)dt
=\int_0^\infty\frac{dt}{1+t^2}=\frac{\pi}{2}.
$$
由 Tonelli 定理和变量缩放可得如下等式，允许两边同为无穷
$$
m_1(\nu)=\frac{2}{\pi}\int_0^\infty\frac{1-C_\nu(x)}{x^2}\,dx.
$$
固定 $h_0\in(0,\min(H,1/2)]$。当正容差充分小时取 $b=\delta/D<h_0$。在 $[b,h_0]$ 上有 $1-C_\nu(x)\ge U(x)/M-\delta$。由尖点展开 $U(x)=\frac x2\log(1/x)-c_0x+O(x^2)$，得到
$$
m_1(\nu)\ge \frac{\log^2(1/b)}{2\pi M}
-O_H(\log(1/b))-\frac{2\delta}{\pi b}.
$$
此处 $\log(1/b)=D+\log D$、$\delta/b=D$，下界对可行角速度律一致成立。当 $\delta=0$ 时，在 $[b,h_0]$ 上积分再令 $b\downarrow0$，即可得一阶矩无穷。

为证上界，令 $N_+(T)$ 为正虚部不超过 $T$ 的零点数，计入重数。固定版本数学库中的累积 Riemann–von Mangoldt 估计给出
$$
N_+(T)=B(T)+O(\log^2T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right).
$$
由 $N_+(T)=O(T\log T)$，对 $w(t)=2/(t^2+1/4)$ 作 Stieltjes 分部积分，有
$$
R_T=\sum_{\gamma>T}a_\gamma=O(\log T/T).
$$
这是因为 $w(t)N_+(t)\to0$，且 $\int_T^\infty |w'(t)|N_+(t)\,dt=O(\log T/T)$。对 $f(t)=2t/(t^2+1/4)$ 作同一分部积分，得到
$$
\sum_{\gamma\le T}\gamma a_\gamma
=\frac{\log^2T}{2\pi}+O(\log T).
$$
从固定正下端点积分 $f(t)B'(t)$，其中 $f(t)=2/t+O(t^{-3})$、$B'(t)=\log(t/(2\pi))/(2\pi)$，即可得其主项。累积余项的贡献有界，因为 $f(T)O(\log^2T)=O(\log^2T/T)$ 且 $\int^\infty |f'(t)|\log^2t\,dt<\infty$。$N_+$ 已计入全部解析出现项。

保留 $\gamma\le T$ 的各项目标质量，将被截去的概率 $R_T/M$ 移到零速。所得余弦变换与目标之差非负，而且对任意实数参数至多为 $2R_T/M$。取 $T=A D/\delta$，其中固定常数 $A$ 充分大，即满足所需容差。其一阶矩为
$$
\frac{1}{M}\sum_{\gamma\le T}\gamma a_\gamma
=\frac{(D+\log D)^2}{2\pi M}+O(D),
$$
因为 $\log T=D+\log D+\log A$。将匹配的一阶矩上下界乘以 $H\rho_0$，得到所述下确界渐近式。下界只用 $[0,H]$ 内的时差，同一上界构造可在全实线上一致逼近。

## 与全部平稳前向圆轨道的代价比较 {#sec-rh-stationary-class-comparison}

`ARGUED` 常速律为每个样本抽取一次速度；若允许样本沿同一圆停留、变速和继续前向绕行，最小代价可以更低。
仍固定完整 $F=K/M$、实际半径 $\rho_0$、原实站点时间、六个前向扇区及整个 $[0,H]$ 的一致误差。
以 $V_H(\delta)$ 表示在所有实平移平稳 Borel 连续圆路径律中的期望实际长度下确界，
路径具有局部绝对连续的非递减实提升，紧区间逐样本行程有限；允许任意潜变量依赖、无界非负变速和无限均值。
实际长度计入所有整圈，不能以这一完整类的谱一阶矩替代。

[平稳前向圆轨道的逼近与实际代价](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-periodic)证明：
每个有限均值律都能在同一个 $[0,H]$ 上由有限平稳周期分段线性提升混合逼近，相关一致收敛且平均实际速率双边收敛。
对每个固定 $H>0$、$\delta>0$，有限代价严格可行性与凸余量使完整类、有限周期类的闭与严格四个下确界相等。
[有符号时差测度对偶](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-dual)在正容差取到最大值，
但不蕴含原始最小律或有限支撑乘子。

对每个固定 $H>0$，[任意固定跨度的前向圆轨道对数代价](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
给出严格可行的连续路径律。结合全类下界，与上面的常速结果比较，令 $D=\log(1/\delta)$，有

$$
V_H(\delta)=\Theta_H(D),\qquad
\mathcal L_H(\delta)=\frac{H\rho_0}{2\pi M}(D+\log D)^2+O_H(D).
$$

在[实际导数所保证的非空范围](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-horizon)
$0<H\le H_{\rm grid}$ 内，令 $\alpha\in(\pi/2,\pi)$ 满足 $\tan(\alpha/2)=\alpha$，
$\kappa_{\rm circ}=(1-\cos\alpha)/\alpha$，则

$$
V_H(\delta)=\frac{H\rho_0}{2M\kappa_{\rm circ}}D+o_H(D),\qquad
\frac{D V_H(\delta)}{\mathcal L_H(\delta)}\longrightarrow\frac\pi{\kappa_{\rm circ}}.
$$

这里 $\kappa_{\rm circ}$ 是几何损失常数，区别于前面的平方谱质量 $\kappa$。
[完整上界证明](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-sharp)使用有限旋转块、对数渐消和非负剩余密度，
每个竞争律均具有正转向时长；[二值基准](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-binary)保留其自身的精确代价展开。
局部值函数余项这里只得到 $o_H(D)$。一般跨度的最优系数、小正容差最小律及唯一性、值的有界余项或第二项、对偶内原子极值仍未确定。
零容差下完整类精确可行而每个律期望实际长度无穷；常路径的零代价阈值与严格边界见[容差分析](appendix-a-native-rh-stationary-circle-cost.md#sec-rh-circle-slack)。
[高斯模型混合、固定阈值与前向网格](appendix-a-native-rh-gaussian-mixtures.md)给出该子类的实际路径代价，并在所列四个计数条件下给出有限时窗误差下界与必要的粗网格模型比例。
以下限速与固有时结果继续针对其各自的常速类。

## 常速原生圆轨道的尖锐限速阶

`ARGUED` 在六扇区原生圆上，以 $\nu$ 表示每个样本抽取一次的恒定角速度的概率律，初相位均匀。其期望 Gram 核为 $C_\nu(x)=\int\cos(\gamma x)\,d\nu(\gamma)$。固定 $H>0$，记 $T_H(\delta)$ 为使某个支撑于 $[0,T]$ 的 $\nu$ 满足 $\sup_{|x|\le H}|C_\nu(x)-K(x)/M|\le\delta$ 的角速度上限 $T$ 的下确界。实际速度上限为 $\rho_0 T_H(\delta)$，其中 $\rho_0=1/\sqrt2-1/2$。有
$$
\frac{\log(4/3)}{2\pi M}\le
\liminf_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le
\limsup_{\delta\downarrow0}\frac{\delta T_H(\delta)}{\log(1/\delta)}
\le\frac{2}{\pi M}.
$$

令 $f(y)=(1-|y-2|)_++(1-|y+2|)_+$。它在 $[-1,1]$ 上恒零，支撑包含于 $[-3,-1]\cup[1,3]$。按 $\widehat\psi(y)=\int_{\mathbb R}e^{-ixy}\psi(x)\,dx$ 的约定，反变换为
$$
\psi(x)=\frac{2\cos(2x)(1-\cos x)}{\pi x^2},
$$
在零处取连续值。将两个 $[-1/2,1/2]$ 的示性函数卷积，所得帐篷平移到 $\pm2$，即得该式。$f,\psi$ 均可积。余弦损失积分给出 $\|\psi\|_1\le2$，而 $|\psi(x)|\le4/(\pi x^2)$。记 $\psi_T(x)=T\psi(Tx)$，则其 $L^1$ 范数同样至多为二，且
$$
\int_{|x|>H}|\psi_T(x)|\,dx\le\frac8{\pi TH}.
$$
用 $f(\gamma/T)$ 测试可行速度律 $\nu$ 的对称延拓，所得积分为零。记 $\mu$ 为归一化 RH 核的对称谱概率，每个正虚部出现项的共轭频率对质量为 $2/[M(\gamma^2+1/4)]$。用傅里叶反演及 Fubini 定理，并用 $[-H,H]$ 上的误差界和全线上的绝对误差界二，得到
$$
\int f(\gamma/T)\,d\mu(\gamma)
\le2\delta+\frac{16}{\pi TH}.
$$

固定版本中的正虚部累积计数包含解析重数，主项为 $B(u)=u(\log(u/(2\pi))-1)/(2\pi)$，余项为 $O(\log^2u)$。权重 $2f(u/T)/(u^2+1/4)$ 在 $[T,3T]$ 上连续、两端为零，分段导数为 $O(T^{-3})$。对累积余项作 Stieltjes 分部积分，贡献为 $O(\log^2T/T^2)$。对 $B'(u)\,du$ 积分给出
$$
\int f(\gamma/T)\,d\mu(\gamma)
=\frac{\log T}{\pi M T}
\int_1^3\frac{f(y)}{y^2}\,dy+O(T^{-1})
=\frac{\log(4/3)}{\pi M}\frac{\log T}{T}+O(T^{-1}).
$$
若 $\delta\downarrow0$ 时仍存在一列有界的可行 $T$，则 $1-C_\nu(x)\le T^2x^2/2$ 在充分小的固定 $x\in(0,H]$ 处与 $1-K(x)/M\sim x\log(1/x)/(2M)$ 矛盾。故 $T$ 趋于无穷，且
$$
2\delta T\ge\frac{\log(4/3)}{\pi M}\log T-O_H(1).
$$
这先给出 $\delta T$ 的正常数下界，再给出 $\log T\ge\log(1/\delta)+O(1)$。对趋近下确界的可行上限应用这些不等式，即得左端系数。

为证右端系数，分部积分给出 $R_T=\sum_{\gamma>T}2/(\gamma^2+1/4)\sim\log T/(\pi T)$。其主项来自在 $(T,\infty)$ 上对 $B'(u)\,du$ 积分，累积余项贡献为 $O(\log^2T/T^2)$。把被截去的尾部概率 $R_T/M$ 移到零速，全实线上的 Gram 误差至多 $2R_T/M$。故对任意固定 $A>2/(\pi M)$，取 $T=A\log(1/\delta)/\delta$，充分小的 $\delta$ 下即满足容差，得到右端系数。

## 固有时 RH 相关及其有界坐标时谱

`ARGUED` 使用既有超静态度量 $-c^2dt^2+g_B$，其中 $c>0$。六扇区原生圆的实际弧长元为 $\rho_0|d\theta|$。按完整 RH 正虚部概率律抽取 $\Gamma$，独立抽取均匀初相位 $\Phi$。把相位 $\theta(\tau)=\Phi+\Gamma\tau$ 赋予各样本自身的固有时 $\tau$，并在每个样本上同步 $\tau=0$ 与 $t=0$。

由度量关系 $c^2d\tau^2=c^2dt^2-\rho_0^2d\theta^2$，向未来运行的时间关系唯一为
$$
t=\tau\sqrt{1+(\rho_0\Gamma/c)^2}.
$$
记 $B=c/\rho_0$，坐标时角速度为
$$
\Omega=\frac{\Gamma}{\sqrt{1+(\Gamma/B)^2}}\in(0,B).
$$
轨道沿相同的原生弧运行，每个有限 $\Gamma$ 的样本均为类时轨道。任一时钟的时移均保持给定 $\Gamma$ 时匀相位的分布，故轨道律分别在两种时钟下平稳。固有时下期望 Gram 核恰为 $K(x)/M$。坐标时下为 $\mathbb E\cos(x\Omega)$，即将同一正虚部概率律按速度映射推前后所得分布的余弦变换。

坐标时角速度律具有有界支撑，其余弦变换可延拓为整函数。短时差处的损失为
$$
1-\mathbb E\cos(x\Omega)=\tfrac12\mathbb E(\Omega^2)x^2+O(B^4x^4).
$$
固有时下，$x\downarrow0$ 时损失满足 $1-K(x)/M\sim x\log(1/x)/(2M)$。故对所有充分小的正时差，固有时损失严格大于坐标时损失。长为 $H$ 的坐标时间区间上的期望实际弧长为 $H\rho_0\mathbb E\Omega<cH$。由 $\Gamma$ 的一阶矩发散，在任意正固有时跨度内，期望实际弧长无穷。

端点 $B$ 处没有原子。对 $0<\epsilon<B$，求逆速度映射给出开端点邻域内的精确质量
$$
\mathbb P(\Omega>B-\epsilon)=\frac1M\sum_{\gamma>T_\epsilon}a_\gamma,\qquad
T_\epsilon=\frac{B-\epsilon}{\sqrt{1-(1-\epsilon/B)^2}}.
$$
由于 $T_\epsilon\sim B^{3/2}/\sqrt{2\epsilon}$，正虚部谱尾估计 $R_T\sim\log T/(\pi T)$ 给出
$$
\mathbb P(\Omega>B-\epsilon)
\sim\frac{\sqrt{\epsilon}\log(1/\epsilon)}{\sqrt2\,\pi M B^{3/2}}
\qquad(\epsilon\downarrow0).
$$
所得谱仍为纯点谱，其正频率在 $B$ 处聚积，且具有上述质量渐近。

### 统一亚光速裕度与平均坐标时间

统一坐标速度上限 $\beta c$（$0<\beta<1$）等价于固有时角速度上限 $T=B\beta/\sqrt{1-\beta^2}$。固定跨度 $H$，在固有时 Gram 容差 $\delta$ 下，可行裕度 $1-\beta$ 的上确界为
$$
1-\frac{T_H(\delta)}{\sqrt{B^2+T_H(\delta)^2}}
=\Theta_H\!\left(\left[\frac{\delta}{\log(1/\delta)}\right]^2\right).
$$
这是由角速度上限的双边估计得到的，因为 $T_H(\delta)\to\infty$ 时左侧渐近于 $B^2/(2T_H(\delta)^2)$。

固定固有时长 $H$，样本经历的坐标时间为 $H\sqrt{1+(\Gamma/B)^2}$，它与 $H\Gamma/B$ 的差属于 $[0,H]$。因此，在满足该跨度固有时 Gram 容差的分布中，平均坐标时间的下确界与平均实际弧长下确界除以 $c$ 的差至多为 $H$。记 $D=\log(1/\delta)$，得到
$$
\frac{H}{2\pi MB}(D+\log D)^2+O_H(D).
$$
若要求精确的固有时 RH 核，则任意正固有时长所需的平均坐标时间均为无穷。

## 固有时与坐标时的局部同步

`ARGUED` 对有符号原生圆的两种时钟读数保留同一随机初相位和同一 RH 正虚部 $\Gamma$。其概率律对每个出现项赋予质量 $a_\gamma/M$，其中 $a_\gamma=2/(\gamma^2+1/4)$、$M=K(0)$。按超静态固有时模型，令 $B=c/\rho_0$、$\Omega=\Gamma/\sqrt{1+(\Gamma/B)^2}$。交叉时钟的期望重叠为
$$
S(\tau,t)=\mathbb E\cos(\Gamma\tau-\Omega t).
$$
记 $m_2=\mathbb E\Omega^2>0$、$L=\log(1/\tau)$。对任意固定 $r>0$，当正 $\tau$ 充分小时，$S(\tau,\cdot)$ 在 $[-r,r]$ 上有唯一最大点 $t_*(\tau)$，且它为正内点，满足
$$
t_*(\tau)=\frac{B}{2\pi M m_2}\,\tau L^2+O(\tau L).
$$
相对于在 $t=0$ 读数的增益及同步后的损失分别为
$$
\begin{aligned}
S(\tau,t_*)-S(\tau,0)
&=\frac{B^2}{8\pi^2 M^2m_2}\,\tau^2 L^4+O(\tau^2 L^3),\\
1-S(\tau,t_*)
&=\frac{U(\tau)}{M}
-\frac{B^2}{8\pi^2 M^2m_2}\,\tau^2 L^4+O(\tau^2 L^3)
\sim\frac{\tau L}{2M},
\end{aligned}
$$
其中 $U=M-K$。同一个 $t_*(\tau)$ 也是 $[0,r]$ 上的唯一最大点。

### 初始坐标时导数

由 $0<\Omega<B$，可在期望内对坐标时求各阶导数。特别地，
$$
A(\tau)=\partial_t S(\tau,0)=\mathbb E[\Omega\sin(\Gamma\tau)].
$$
令 $X=1/\tau$。计入重数的正虚部计数满足 $N_+(X)=O(X\log X)$。原生圆的加权分部求和估计给出
$$
\mathbb P(\Gamma>X)=O(\log X/X),\qquad
\mathbb E[\Gamma\,\mathbf1_{\Gamma\le X}]
=\frac{\log^2 X}{2\pi M}+O(\log X).
$$
由 $\gamma^3a_\gamma\le2\gamma$，截断三阶矩满足 $\mathbb E[\Gamma^3\mathbf1_{\Gamma\le X}]=O(X^2\log X)$。因此在 $A(\tau)$ 中省去 $\Gamma>X$ 的代价为 $O(\tau L)$。在 $\Gamma\le X$ 上，以 $\Gamma\tau$ 替换 $\sin(\Gamma\tau)$ 的代价为 $O(\tau^3 X^2\log X)=O(\tau L)$。又因在无穷远处 $B-\Omega=O_B(\Gamma^{-2})$，函数 $\Gamma(B-\Omega)$ 有界，故截断一阶矩中以 $B$ 替换 $\Omega$ 的代价为 $O(\tau)$。综合得到
$$
A(\tau)=\frac{B}{2\pi M}\tau L^2+O(\tau L)>0
$$
对充分小的正 $\tau$ 成立。

### 一致的坐标时曲率与最优重叠

令 $D(\tau,t)=-\partial_t^2 S(\tau,t)=\mathbb E[\Omega^2\cos(\Gamma\tau-\Omega t)]$。对实数 $a,b$，圆弦的三角不等式给出
$$
1-\cos(a-b)\le 2(1-\cos a)+2(1-\cos b).
$$
由 $\mathbb E[1-\cos(\Gamma\tau)]=U(\tau)/M$ 和 $\Omega^4\le B^2\Omega^2$，得到一致界
$$
0\le m_2-D(\tau,t)\le 2B^2U(\tau)/M+B^2m_2t^2.
$$
在满足 $0<r_0\le1/(2B)$ 的任意固定区间 $[-r_0,r_0]$ 上，当 $\tau$ 充分小时有 $m_2/2\le D(\tau,t)\le m_2$。一阶导数在该区间严格递减，在零点为正，且
$$
\partial_t S(\tau,r_0)=A(\tau)-\int_0^{r_0}D(\tau,u)\,du<0
$$
对充分小的 $\tau$ 成立。故此区间只有一个临界点，且它是最大点。恒等式 $A(\tau)=\int_0^{t_*}D(\tau,u)\,du$ 先给出 $A(\tau)/m_2\le t_*\le 2A(\tau)/m_2$。由于 $U(\tau)/M=O(\tau L)$、$t_*^2=O(\tau^2L^4)=o(\tau L)$，在 $0\le u\le t_*$ 上一致有 $D(\tau,u)=m_2+O(\tau L)$。因此
$$
t_*=\frac{A(\tau)}{m_2}\bigl(1+O(\tau L)\bigr),\qquad
S(\tau,t_*)-S(\tau,0)
=\int_0^{t_*}uD(\tau,u)\,du
=\frac{A(\tau)^2}{2m_2}\bigl(1+O(\tau L)\bigr).
$$
代入一阶导数的渐近式即得上述公式。由 $S(\tau,0)=K(\tau)/M$ 可得同步后的损失。将固定版本库中含线性系数 $c_0$ 的尖点式代入，还得到
$$
1-S(\tau,t_*)=\frac{\tau L}{2M}-\frac{c_0\tau}{M}
-\frac{B^2}{8\pi^2 M^2m_2}\tau^2L^4+O(\tau^2L^3).
$$

为将唯一性推广到任意固定 $[-r,r]$，取 $r_0=\min(r,1/(2B))$。对每个固定的 $t\ne0$，有 $S(0,t)<1$。若取到等号，所有不同的压缩后虚部均须落在 $(2\pi/t)\mathbb Z$ 内，与压缩后集合无穷且有界矛盾。故 $S(0,t)$ 在紧集 $r_0\le|t|\le r$ 上一致小于一。又有 $\sup_t|S(\tau,t)-S(0,t)|\le(\mathbb E|e^{i\Gamma\tau}-1|^2)^{1/2}=\sqrt{2U(\tau)/M}$。由于 $S(\tau,0)\to1$，充分小的 $\tau$ 下，$[-r,r]$ 上的最大点只能位于严格凹区间内。

### 同步率的低阶系数

`ARGUED` 沿用 $A(\tau)=\partial_t S(\tau,0)$、$m_2=\mathbb E\Omega^2$、$L=\log(1/\tau)$，并记 $d=\log(2\pi)$。计入解析重数的正虚部计数 $N_+$ 满足累积 Riemann–von Mangoldt 界
$$
N_+(u)=\frac{u}{2\pi}(\log u-d-1)+O(\log^2 u).
$$
令 $n(u)=(\log u-d)/(2\pi)$、$g_B(u)=2u\Omega(u)/(u^2+1/4)$，其中 $\Omega(u)=u/\sqrt{1+(u/B)^2}$。有限部分
$$
C_B=\lim_{T\to\infty}\left[
\sum_{0<\gamma\le T}g_B(\gamma)-\frac{B}{2\pi}(\log T)^2
+\frac{Bd}{\pi}\log T\right]
$$
存在，截断误差为 $O_B(\log^2 T/T)$。事实上，$g_B(u)=2B/u+O_B(u^{-3})$ 且 $g'_B(u)=O_B(u^{-2})$。对 $u\ge1$，计数余项 $E(u)=N_+(u)-u(\log u-d-1)/(2\pi)$ 为 $O(\log^2(2u))$。在 $(T,R]$ 上分部积分，得到 $\int g_B\,dE$ 的尾部由 $|g_B(T)E(T)|+\int_T^\infty |g'_B(u)E(u)|\,du=O_B(\log^2 T/T)$ 控制。另一个余项 $(g_B(u)-2B/u)n(u)$ 在无穷远处绝对可积。参考原函数为 $(2B/u)n(u)$ 从 $1$ 到 $T$ 的积分，所有不超过 $1$ 的出现项直接计入 $C_B$。

从原子权重为 $g_B(\gamma)$ 的测度中减去 $[1,\infty)$ 上的 $(2B/u)n(u)\,du$，以 $F_B(u)$ 表示累积余项。于是 $F_B(0)=0$，且 $u\ge1$ 时 $F_B(u)-C_B=O_B(\log^2(2u)/u)$。令 $k(v)=\sin v/v$ 且 $k(0)=1$，分部积分给出
$$
\int_0^\infty k(\tau u)\,dF_B(u)
=C_B-\int_0^\infty (F_B(u)-C_B)\tau k'(\tau u)\,du
=C_B+O_B(\tau L^2).
$$
由 $F_B$ 有界且 $k$ 衰减，无穷远端边界项为零。由 $v\le1$ 时 $|k'(v)|=O(v)$、$v\ge1$ 时 $|k'(v)|\le2/v$，绝对收敛的导数积分在 $[0,1]$、$[1,1/\tau]$、$[1/\tau,\infty)$ 三段上的贡献分别为 $O_B(\tau^2)$、$O_B(\tau L^2)$、$O_B(\tau L^2)$。

$MA(\tau)/\tau$ 中的参考项为
$$
\frac B\pi\int_\tau^\infty \frac{\sin x}{x^2}(\log x+L-d)\,dx .
$$
对 $0<s<1$，分部积分及 Laplace 正则化的余弦积分给出
$$
\int_0^\infty x^{s-2}\sin x\,dx=\frac{\Gamma(s)\cos(\pi s/2)}{1-s}.
$$
减去 $1/s$ 等价于在 Mellin 加权前从 $\sin x/x^2$ 中减去 $\mathbf 1_{(0,1)}(x)/x$，所得函数在 $s=0$ 附近解析。其常数项与线性项系数为
$$
c_1=1-\gamma_E,\qquad c_2=1-\gamma_E+\frac{\gamma_E^2}{2}-\frac{\pi^2}{24}.
$$
所以 $\sin x/x^2$ 和 $(\sin x/x^2)\log x$ 在 $[\tau,\infty)$ 上的积分分别为 $L+c_1+O(\tau^2)$ 与 $-L^2/2+c_2+O(\tau^2L)$。令
$$
P_B(L)=\frac{L^2}{2}+(c_1-d)L+c_2-dc_1+\frac{\pi C_B}{B},
$$
即得
$$
A(\tau)=\frac{B\tau}{\pi M}P_B(L)+O_B(\tau^2L^2).
$$

在 $0\le t\le t_*(\tau)=O_B(\tau L^2)$ 上，一致曲率界给出 $-\partial_t^2 S(\tau,t)=m_2+O_B(\tau L)$。由唯一局部最大点的驻点和增益积分公式，得到
$$
\begin{aligned}
t_*(\tau)&=\frac{B\tau}{\pi M m_2}P_B(L)+O_B(\tau^2 L^3),\\
S(\tau,t_*)-S(\tau,0)
&=\frac{B^2\tau^2}{2\pi^2 M^2m_2}P_B(L)^2+O_B(\tau^3 L^5).
\end{aligned}
$$
因此多项式的平方给出 $\tau^2$ 阶重叠增益的五个对数系数。由精确基准损失 $U(\tau)/M$ 减去此增益，可得同步后的损失，其主项仍为 $\tau L/(2M)$。

## 从完整素数核恢复时钟同步系数

`ARGUED` 设 $K$ 是修正后的算术核，$M=K(0)$。正零点纵坐标按解析重数计数，每次出现的权重为 $a_\gamma=2/(\gamma^2+1/4)$。用本库冻结的[黎曼猜想](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Zeros/GRH.lean#L18)将零点相位化为实数。将[积分显式公式](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.lean#L280)中的共轭零点配对，得到 $K(t)=\sum_{\gamma>0}a_\gamma\cos(\gamma t)$ 与 $\sum a_\gamma=M$。$K$ 的算术表达保留全部 Mangoldt 斜坡项和平凡零点修正。

对 $b>0$ 定义
$$
H(b)=b\int_0^\infty e^{-bt}(M-K(t))\,dt
=\sum_{\gamma>0}\frac{a_\gamma\gamma^2}{\gamma^2+b^2},
\qquad H(0)=M.
$$
因 $0\le 1-\cos(\gamma t)\le 2$ 且总质量有限，求和与积分可以交换。令 $B=c/\rho_0$ 与 $\Omega=\Gamma/\sqrt{1+(\Gamma/B)^2}$，局部同步定理的坐标时钟曲率为
$$
m_2(B)=\mathbb{E}\Omega^2=\frac{B^2H(B)}{M}.
$$
另令 $R(b)=b^{-1}(\xi'/\xi)(1/2+b)$。在 $w=-ib$ 处应用[正纵坐标平方预解式](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Zeros/Resolvent/XiSquareExteriorRemainder.lean#L353)，再与 $\xi(1/2+iw)$ 复合，得到 $R(b)=\sum_{\gamma>0}2/(\gamma^2+b^2)$。部分分式恒等式给出
$$
H(b)=\frac{b^2R(b)-M/4}{b^2-1/4}\quad (b\ne 1/2),\qquad
H(1/2)=M+\tfrac14R'(1/2).
$$
在 $1/2$ 处使用 $R(1/2)=M$ 连续延拓。对 $b>1/2$，取 $s=1/2+b$，由绝对收敛的 $\zeta'/\zeta(s)=-\sum_{n\ge2}\Lambda(n)n^{-s}$ 加上完备化因子的对数导数计算 $\xi'/\xi$。完整算术核的积分在整个正半轴上给出同一个 $H$。

### 同步有限部分的算术表达

记 $d=\log(2\pi)$，保留原定义的纵坐标硬截断
$$
C_B=\lim_{T\to\infty}\left[\sum_{0<\gamma\le T}
a_\gamma\gamma\Omega(\gamma)-\frac{B}{2\pi}\log^2 T+
\frac{Bd}{\pi}\log T\right].
$$
它有如下绝对收敛的算术表达式
$$
\frac{C_B}{B}=\frac{2}{\pi}\left[
\int_0^1 H(\sqrt{B^2+u^2})\,du+
\int_1^\infty\left(H(\sqrt{B^2+u^2})-\frac{\log u-d}{2u}\right)du
\right]-\frac{\pi}{8}.
$$
冻结的[尖点二次余项界](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L337)给出
$$
M-K(t)=\tfrac12t\log(1/t)-\tfrac12(\gamma_E-1+d)t+O(t^2).
$$
在拉普拉斯积分中代入 $x=bt$，再用 $\int_0^\infty xe^{-x}\log x\,dx=1-\gamma_E$，得到 $H(b)=(\log b-d)/(2b)+O(b^{-2})$。在 $0<t\le1/2$ 积分二次余项，在外侧用 $|K(t)|\le M$，即可控制该误差。第二个被积函数在无穷远处为 $O_B(u^{-2})$。

为求截断修正，令 $s_\gamma=\sqrt{\gamma^2+B^2}$，$W_B(x)=\sum_{s_\gamma\le x}a_\gamma\gamma^2/s_\gamma$。使用保留重数的计数式 $N_+(T)=T(\log T-d-1)/(2\pi)+O(\log^2(2T))$ 作分部求和，得到
$$
W_B(x)=\frac{\log^2 x}{2\pi}-\frac{d\log x}{\pi}
+\frac{C_B}{B}+O_B(\log^2(2x)/x).
$$
因为 $a_\gamma\gamma^2/s_\gamma=2/\gamma+O_B(\gamma^{-3})$，作为纵坐标函数的导数为 $O_B(\gamma^{-2})$，计数余项的边界项和尾积分均为 $O_B(\log^2(2x)/x)$。把纵坐标的截断点从 $x$ 移到 $\sqrt{x^2-B^2}$，主项仅改变 $O_B(x^{-2}\log x)$。

由 Tonelli 定理，
$$
\frac2\pi\int_0^T H(\sqrt{B^2+u^2})\,du
=\sum_\gamma\frac{a_\gamma\gamma^2}{s_\gamma}\frac2\pi\arctan(T/s_\gamma)
=\frac2\pi\int_0^\infty\frac{W_B(Tv)}{1+v^2}\,dv.
$$
在这个概率密度下，$\mathbb{E}v^z=\sec(\pi z/2)$（$|z|<1$），所以 $\log v$ 的均值为零，方差为 $\pi^2/4$。二次多项式的积分使常数增加 $\pi/8$。在 $Tv\ge1$ 的区域按 $v=1$ 分割，积分 $\log^2(2Tv)/(Tv)$ 得到 $O_B(\log^3 T/T)$ 的误差。在 $Tv<1$ 的区域，$W_B$ 有界，余项积分为 $O_B(T^{-1}\int_0^1(1+|\log x|^2)dx)$。扣除截断多项式和增加的 $\pi/8$，即得上式。

当 $B$ 趋向无穷时，
$$
m_2(B)=\frac{B}{2M}(\log B-d)+\frac{7-M}{4M}+o(1),\qquad
\frac{C_B}{B}=-\frac{\log^2(B/2)}{2\pi}+
\frac{d}{\pi}\log(B/2)-\frac{\pi}{12}+\frac{7-M}{4B}+o(B^{-1}).
$$
冻结的[尖点二次极限](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L183)给出 $K(t)$ 的 $t^2$ 项系数 $(M-7)/8$。经拉普拉斯缩放，$H(b)=(\log b-d)/(2b)+(7-M)/(4b^2)+o(b^{-2})$。在 $b=\sqrt{B^2+u^2}$ 处积分第二项并乘 $2/\pi$，得到 $(7-M)/(4B)$。由于 $b\ge B$，余项的积分为 $o(B^{-1})$。主项积分中代入 $u=B\sinh v$，令 $r=\operatorname{arsinh}(T/B)$，剩余的积分为
$$
\frac{1}{\pi}\left[\frac{r^2}{2}+(\log(B/2)-d)r+
\int_0^r\log(1+e^{-2v})\,dv\right].
$$
将最后的被积函数展开为绝对可积的指数级数，积分极限为 $\pi^2/24$。再用 $r=\log T-\log(B/2)+o(1/\log T)$，扣除截断项和 $\pi/8$。

### 算术读出的稳定性

两个修正余弦核有相同质量 $M$，若其一致误差至多为 $\epsilon$，相应的 $m_2(B)$ 之差至多为 $B^2\epsilon/M$。若两核还有相同的尖点主项，且在正半轴满足 $|K_1(t)-K_2(t)|\le L t^2$，则积分公式给出
$$
|C_{B,1}/B-C_{B,2}/B|
\le\frac2\pi\int_0^\infty\min\!\left(\epsilon,\frac{2L}{B^2+u^2}\right)du
\le\frac4\pi\sqrt{2L\epsilon}.
$$
各核使用同一硬截断减项并满足上述截断比较式时，该结论也适用。仅凭一致误差无法在这类谱上控制有限部分。把固定正纵坐标 $\gamma_0$ 的质量 $\delta$ 移到新频率 $G$，余弦核至多改变 $2\delta$。扰动解析且在零点二阶消失，因此保留两个尖点主项。$C_B/B$ 的变化为
$$
\delta\left(\frac{G^2}{\sqrt{G^2+B^2}}-\frac{\gamma_0^2}{\sqrt{\gamma_0^2+B^2}}\right),
$$
固定 $\delta$ 后，变化随 $G$ 趋于无穷而无限增大。这个例子改变的是正谱分布，仍保留基准尖点与总质量。固定 $B,L>0$，当 $\epsilon$ 趋于零时取 $\delta=\epsilon/2$ 与 $G=\sqrt{2L/\delta-\gamma_0^2}$。由 $|1-\cos x|\le x^2/2$ 得到二次界 $Lt^2$，此时 $C_B/B$ 的变化渐近于 $\sqrt{L\epsilon}$。因此在正谱类中围绕实际核扰动时，平方根估计的指数仍是最优的。

## 从时钟同步系数恢复素数幂

`ARGUED` 同步系数随速度参数 $B$ 的变化可分辨各个算术项。总质量固定为 $M=K(0)$。记 $K_{\rm bg}$ 为修正算术核去掉全部 Mangoldt 斜坡项后的显式背景。对 $t\ge0$，完整斜坡公式给出
$$
K(t)=K_{\rm bg}(t)+\sum_{n\ge2}K_n(t),\qquad
K_n(t)=\Lambda(n)\left(\frac{e^{t/2}}n-e^{-t/2}\right)\mathbf1_{t\ge\log n}.
$$
[完整斜坡公式](https://github.com/the-omega-institute/trureturing/blob/f502f1537f064bbb9b04ea7f9192ac11ed073b7e/D5/S3/Weil/Mertens/IntegratedExplicit/CompleteMangoldtLaplace.lean#L81)

背景保留初等项和平凡零点项，其零点附近的展开与 $K$ 相同。对 $b>1/2$，非零斜坡项在 $H(b)=b\int_0^\infty e^{-bt}(M-K(t))dt$ 中的贡献为
$$
-F_n(b),\qquad F_n(b)=\frac{b\,\Lambda(n)n^{-b-1/2}}{b^2-1/4}.
$$
从 $\log n$ 到无穷分别积分两个指数，乘 $b\Lambda(n)$ 前的积分差为 $n^{-b-1/2}((b-1/2)^{-1}-(b+1/2)^{-1})$。单独积分斜坡项在 $b\le1/2$ 时发散。在 $b>1/2$ 时可对正项用 Tonelli 定理，由 $\Lambda(n)\le\log n$ 得到收敛。对应的 $m_2(B)$ 项为 $-B^2F_n(B)/M$。

令 $J_B=C_B/B$，用同一个收敛公式将 $K$ 换成 $K_{\rm bg}$，定义 $J_{\rm bg}(B)$。当 $B>1/2$，正差 $P(B)=J_{\rm bg}(B)-J_B$ 满足
$$
P(B)=\sum_{n\ge2}P_n(B),\qquad
P_n(B)=\frac{2\Lambda(n)}{\pi\sqrt n}
\int_0^\infty\frac{B^2\cosh^2 v}{B^2\cosh^2 v-1/4}\,
             e^{-B\log(n)\cosh v}\,dv .
$$
在 $P=(2/\pi)\int_0^\infty\sum_n F_n(\sqrt{B^2+u^2})du$ 中代入 $u=B\sinh v$。这些正积分的总和收敛。由 $\cosh v\ge1+v^2/2$，$e^{-a\cosh v}$ 的积分不超过 $e^{-a}\sqrt{\pi/(2a)}$。有理因子介于 $1$ 和 $(1-1/(4B^2))^{-1}$ 之间，因此级数可由 $\sum_{n\ge2}n^{-B-1/2}\sqrt{\log n}$ 乘一个只依赖 $B$ 的常数控制。完整修正核的 $J_B$ 仍对所有 $B>0$ 有定义。

### 精确反演与首个未扣除的素数幂

记 $F=\sum_n F_n$。换元 $y=B^2+u^2$ 得到
$$
P(\sqrt{x})=\frac1\pi\int_x^\infty\frac{F(\sqrt{y})}{\sqrt{y-x}}\,dy,\qquad x>1/4.
$$
再次作半阶积分。由 Tonelli 定理和 $\int_x^y((y-v)(v-x))^{-1/2}\,dv=\pi$，
$$
\int_x^\infty\frac{P(\sqrt v)}{\sqrt{v-x}}\,dv=\int_x^\infty F(\sqrt{y})\,dy.
$$
对 $x$ 取负导数即恢复 $F(\sqrt{x})$。这里 $F$ 在 $b>1/2$ 的任意紧子区间一致收敛，所以连续。因而可恢复每个实数 $s>1$ 处绝对收敛的 Dirichlet 级数 $\sum_n\Lambda(n)n^{-s}$。在无穷远处，指数衰减率确定首个非零项的下标，乘回指数因子得到系数；扣除该项后重复，即得全部权重。

同步曲线在反演前已有相同的素数幂次序。对固定的 $n$ 且 $\Lambda(n)>0$，在 $P_n(B)$ 的积分中取 $v=w/\sqrt{B\log n}$。有理因子一致趋于一，$\mathcal K_0$ 的高斯积分估计给出
$$
P_n(B)\sim \sqrt{\frac{2}{\pi B}}\frac{\Lambda(n)}{\sqrt{n\log n}}\,n^{-B}.
$$
设已扣除小于 $q$ 的所有素数幂的精确响应，$q$ 是第一个剩余素数幂。若下一个为 $r>q$，则 $n\ge r$ 的相对贡献为 $O((q/r)^B)$。固定 $B_0>1/2$，在 $B\ge\max(B_0,1)$ 时，尾项由以下式子乘一个常数控制
$$
B^{-1/2}r^{-(B-B_0)}
       \sum_{n\ge r}\frac{\Lambda(n)n^{-B_0-1/2}}{\sqrt{\log n}}.
$$
于是可从余量 $P_{\ge q}$ 读出首项衰减率和系数
$$
-\lim_{B\to\infty}\frac{\log P_{\ge q}(B)}B=\log q,\qquad
\lim_{B\to\infty}\sqrt{\frac{\pi B}2}\,q^BP_{\ge q}(B)
 =\frac{\Lambda(q)}{\sqrt{q\log q}}.
$$
由跨速度参数的精确数据即可恢复完整核中的素数幂。每次扣除都使用前一项的完整响应。

## 从有界速度区间反演素数响应

`ARGUED` 从钟响应中扣除已知背景和指标小于 $q\ge2$ 的所有精确已知项。记其余系数为 $0\le a_n\le\log n$，并设
$$
g(x)=\frac{\sqrt x}{x-1/4},\qquad f(x)=g(x)\sum_{n\ge q}a_n n^{-\sqrt x-1/2},\qquad
p(x)=P_{\ge q}(\sqrt x)=\frac1\pi\int_x^\infty\frac{f(y)}{\sqrt{y-x}}\,dy.
$$
完整 Mangoldt 斜坡对应 $a_n=\Lambda(n)$。设扣除后的读数 $\widetilde p(B^2)$ 在 $[b_0,L]$ 上可测，其中 $1/2<b_0<L$，逐点误差至多为 $\epsilon$。该误差包含背景扣除的不确定性。

设 $V=L^2$。对 $b_0^2\le x-h<x+h<V$，定义
$$
A_V(u)=\int_u^V\frac{\widetilde p(v)}{\sqrt{v-u}}\,dv,\qquad
\widehat f(x)=\frac{A_V(x-h)-A_V(x+h)}{2h}.
$$
以 $a_n=\log n$ 替换 $f$ 的全部系数，所得上包络在 $x-h$ 的二阶导数记为 $M_2$。设 $U=\widetilde p(V)+\epsilon$、$d=V-x-h$、$\ell=\log q$，则
$$
\widehat f-E_{\mathrm{noise}}-E_{\mathrm{cut}}-M_2h^2/6
\ \le\ f(x)\ \le\ \widehat f+E_{\mathrm{noise}},
$$
其中
$$
E_{\mathrm{noise}}
=\frac{\epsilon}{h}\bigl(2\sqrt{2h}+\sqrt{V-x-h}-\sqrt{V-x+h}\bigr)
\le 2\sqrt{2}\,\epsilon h^{-1/2},
\qquad
E_{\mathrm{cut}}
=U\min\left\{d^{-1/2},\frac{L/\ell+1/\ell^2}{d^{3/2}}\right\}.
$$

完整的第二次 Abel 积分是 $\int_u^\infty f(y)\,dy$，其对称差分等于 $f$ 在 $[x-h,x+h]$ 上的平均。将 $g(y)$ 展开为 $\sum_{k\ge0}4^{-k}y^{-k-1/2}$。各求和项和每个 $n^{-\sqrt y}$ 的零、一、二阶导数分别取符号 $+,-,+$，绝对值均不增。乘积法则给出整个平均区间上的 $0\le f''(y)\le M_2$。在 $y>1/4$ 的紧子区间上，所有级数及其前两阶导数都一致收敛，比较级数为 $n^{-\sigma-1/2}$ 乘以 $\log n$ 的固定次幂，其中 $\sigma>1/2$。由凸性和 Taylor 公式，平均值介于 $f(x)$ 与 $f(x)+M_2h^2/6$ 之间。

被截去的 Abel 积分 $T(u)=\int_V^\infty p(v)(v-u)^{-1/2}\,dv$ 随 $u$ 增大。截断使估计值增加 $(T(x+h)-T(x-h))/(2h)$，增量至多为 $\tfrac12\int_V^\infty p(v)(v-x-h)^{-3/2}\,dv$。在钟响应的正双曲余弦积分表示中，有理因子 $B^2\cosh^2 w/(B^2\cosh^2 w-1/4)$ 随 $B$ 递减。对 $n\ge q$ 和 $B\ge L$，指数因子相对于 $L$ 处的比值至多为 $\exp(-(B-L)\log q)$。因此 $v\ge V$ 时有 $p(v)\le U\exp(-\ell(\sqrt v-L))$。用一控制指数项即得第一式截断界。再用 $d^{-3/2}$ 控制分母因子并代换 $v=B^2$，得到第二式。噪声的差分核在 $[x-h,x+h)$ 上为正，在 $(x+h,V]$ 上为负。其精确 $L^1$ 范数给出 $E_{\mathrm{noise}}$，在两段取相反符号的噪声可达到该界。固定内部点 $x$，当 $\epsilon$ 趋于零时取 $h$ 正比于 $\epsilon^{2/5}$，噪声与平均误差之和为 $O(\epsilon^{4/5})$。截断误差由 $E_{\mathrm{cut}}$ 单独计入。

对平方速度 $v_0=b_0^2<\cdots<v_m=V$ 的有限采样也可计算误差界。若读数 $y_i$ 的误差至多为 $\epsilon$，则单调性给出 $[v_i,v_{i+1}]$ 上的 $y_{i+1}-\epsilon\le p(v)\le y_i+\epsilon$。在各区间取常值 $(y_i+y_{i+1})/2$，将其误差界 $\epsilon+(y_i-y_{i+1})/2$ 代入噪声积分。区间权重是两个平方根倒数的差的积分，在 $x-h$、$x+h$ 处分段即可精确计算。端点上界仍为 $U=y_m+\epsilon$。

若要求单个系数的界，令 $b=\sqrt x$、$W=q^{b+1/2}f(x)/g(x)$。将 $f$ 的两侧界乘以同一正因子，得到 $W^-\le W\le W^+$。若其余大于 $q$ 的指标均不小于 $r>q$，则
$$
\max\left(0,W^--\sum_{n\ge r}(\log n)(q/n)^{b+1/2}\right)
\ \le\ a_q\ \le\ \min(\log q,W^+).
$$
因 $(\log t)t^{-b-1/2}$ 在 $t\ge3$ 上递减，求和上界可用首项加从 $r$ 到无穷的积分。也可用第二个内部速度控制尾项。若 $b_1<b_2$ 给出读数区间 $[W_i^-,W_i^+]$，并令 $\rho=(q/r)^{b_2-b_1}$，则
$$
a_q\ge\frac{W_2^- -\rho W_1^+}{1-\rho},\qquad a_q\le W_2^+.
$$
逐项比较即得 $0\le W_2-a_q\le\rho(W_1-a_q)$。

在该系数类中，任一开放速度区间上的精确连续数据唯一确定系数序列。双曲余弦积分在 $\operatorname{Re}B>1/2$ 上全纯。在 $\operatorname{Re}B\ge\sigma>1/2$ 的紧子集上，有理因子的绝对值至多为 $(1-1/(4\sigma^2))^{-1}$，前述实速度 $\sigma$ 的 Gaussian 界控制整个积分级数。由恒等定理得到整个实半直线 $B>1/2$ 上的响应，再由完整 Abel 反演及 Dirichlet 系数唯一性得到序列。

### 固定最高速度时的系数误差界

设同一系数类中的两个序列在 $q$ 以下一致，在整个 $[b_0,L]$ 上与同一组读数的误差均至多为 $\epsilon$，且 $q$ 以上的差异只出现在不小于 $r>q$ 的指标。总可取 $r=q+1$。固定 $1/2<\sigma<b_0$ 并定义
$$
M=\sqrt{\frac{2}{\pi\sigma}}\frac{q^\sigma}{1-1/(4\sigma^2)}
         \sum_{n\ge q}\sqrt{\log n}\,n^{-\sigma-1/2},
\quad
\tau=\log\frac{M}{2q^L\epsilon},
\quad
c=\frac{2(b_0-\sigma)}{1+\log\!\big(4(L-\sigma)/(L-b_0)\big)} .
$$
若 $0<2q^L\epsilon<M$，则任一满足 $B>L$ 且 $B\log q\ge1$ 的实数 $B$ 都给出
$$
|a_q-a'_q|
\le \frac{\pi e\sqrt{q\log q}}{2}\,M\sqrt B
      \left(\exp\!\left(-\frac{c\tau}{B+L-2\sigma}\right)
                        +(q/r)^{B-\sigma}\right).
$$
令 $\eta=\log(r/q)$，当 $\tau$ 充分大时取 $B=\sqrt{c\tau/\eta}$。由 $B^2/(B+L-2\sigma)\ge B-(L-2\sigma)$，固定速度区间以及 $q,r,\sigma$ 时，可行系数集的直径至多为 $O(\tau^{1/4}\exp(-\sqrt{c\eta\tau}))$。

令 $R(z)=e^{z\log q}(P_{\ge q}(z)-P'_{\ge q}(z))$。Gaussian 界给出闭半平面 $\operatorname{Re}z\ge\sigma$ 上的 $|R|\le M$，因为对 $n\ge q$ 有 $(q/n)^{\operatorname{Re}z}\le (q/n)^\sigma$。观测区间上 $|R|\le2q^L\epsilon$。在沿 $[b_0,L]$ 切开的开半平面上取调和函数
$$
w(z)=\frac1D\int_{b_0}^L\log\left|\frac{z+t-2\sigma}{z-t}\right|\,dt,
\qquad
D=(L-b_0)\left(1+\log\frac{4(L-\sigma)}{L-b_0}\right).
$$
它在竖直边界上为零，并在无穷远处一致趋于零。切口处的连续边界值至多为一，因为此处 $|z+t-2\sigma|\le2(L-\sigma)$，且 $-\log|z-t|$ 的积分在区间中点最大。对 $\log(|R|/M)+\tau w$ 用最大值原理，得到 $|R(z)|\le M e^{-\tau w(z)}$。当 $B>L$ 为实数，被积函数为 $\log(1+2(t-\sigma)/(B-t))\ge2(b_0-\sigma)/(B+L-2\sigma)$，故 $w(B)\ge c/(B+L-2\sigma)$。

在实速度 $B$ 处，同一 Gaussian 界将 $R$ 的 $n\ge r$ 部分控制在 $M(q/r)^{B-\sigma}$ 以内。单位权重响应满足 $q^B\kappa_q(B)\ge 2e^{-1}/(\pi\sqrt{qB\log q})$。将双曲余弦积分限制到 $0\le v\le(B\log q)^{-1/2}\le1$，用 $\cosh v\le1+v^2$，并以一为有理因子下界即可。将 $R$ 本身及尾项的界除以上述响应下界，得到系数估计。

### 初始有限段系数的同时误差界

若两个候选序列都符合 $[b_0,L]$ 上的同一组数据，则无需假设共同前缀，也可比较任一固定 $N\ge2$ 之前的系数。上式中的 $M$ 与 $\tau$ 取 $q=2$。在 $B+j$ 处，其中 $0\le j\le N-2$，将响应差写成
$$
P(B+j)-P'(B+j)
=\sum_{n=2}^{N}\frac{\kappa_n(B+j)}{\kappa_n(B)}\,\kappa_n(B)(a_n-a'_n)
 +\sum_{n>N}\kappa_n(B+j)(a_n-a'_n).
$$
对有限段内的每个 $n$，前述钟反演的大 $B$ 渐近式给出 $\kappa_n(B+j)/\kappa_n(B)\to n^{-j}$。极限矩阵是以互异的 $1/2,\ldots,1/N$ 为节点的 Vandermonde 矩阵。它的逆和 $B$ 充分大时各矩阵的逆，在最大行和范数下有统一上界。

取 $q=2$ 的延拓界将各行左侧同时控制在 $M2^{-B}\exp(-c\tau/(B+N-2+L-2\sigma))$ 以内。Gaussian 界将各行尾项控制在 $B^{-1/2}(N+1)^{-B}$ 的常数倍以内。应用有界矩阵逆，再使用 $\kappa_n(B)$ 的下界，对 $2\le n\le N$ 一致得到
$$
|a_n-a'_n|
\le C_N\left[
  \sqrt B\,(n/2)^B\exp\left(-\frac{c\tau}{B+N-2+L-2\sigma}\right)
  +(n/(N+1))^B\right],
$$
其中 $C_N$ 还依赖固定的速度区间与 $\sigma$。当 $\tau$ 充分大时取 $B=\sqrt{c\tau/\log((N+1)/2)}$。初始有限段的可行系数集在最大范数下的直径至多为
$$
O\left(\tau^{1/4}\exp\left[
-\log((N+1)/N)\sqrt{\frac{c\tau}{\log((N+1)/2)}}
\right]\right).
$$
该界比较所有与测量区间相容的序列，$B+j$ 处的值仅通过解析延拓进入推导。

### 有限个速度的精确读数仍有系数歧义

在上述正系数类中，给定任意有限个两两不同的速度 $B_i>1/2$，存在在各速度处都与 Mangoldt 响应完全相同，而在任一指定指标 $q$ 处改变了 $a_q$ 的响应。改动可仅涉及 $q$ 和有限个更大的指标，并可任意小。

以 $\kappa_n(B)$ 记指标 $n$ 取单位权重时的响应。对每个固定的 $B>1/2$，有
$$
\kappa_n(B)\sim \sqrt{\frac{2}{\pi B}}\,
   \frac{(1-1/(4B^2))^{-1}}{\sqrt{\log n}}\,n^{-B-1/2}
\qquad(n\to\infty).
$$
在双曲余弦积分中取 $v=w/\sqrt{B\log n}$。Gaussian 界依旧适用，有理因子趋于 $(1-1/(4B^2))^{-1}$。设 $v_n=(\kappa_n(B_i))_i$。对每个非零实向量 $d$，当 $n$ 足够大时，$d\cdot v_n$ 的符号由满足 $d_i\ne0$ 的最小 $B_i$ 所对应的 $d_i$ 决定。

从 Mangoldt 权重出发，可在非素数幂处增加系数，也可在素数处减少系数。对任一非零 $d$，这两类指标都无界，因此其中一类给出 $n>q$，使允许的带符号响应向量与 $d$ 的点积严格为负。满足这一条件的 $d$ 构成单位方向球面上的开覆盖，可取有限子覆盖。由超平面分离定理，零点在对应有限个向量的凸包内部，因而这些向量生成整个响应空间的正锥。选取 $q$ 处允许的符号 $s=1$ 或 $-1$，将 $-s v_q$ 写成上述尾部向量的非负线性组合。将此组合及 $q$ 处的改动同乘一个充分小的正数，所有系数仍在 $[0,\log n]$ 中，且在列出的每个速度处响应改动为零。该歧义针对上述系数类，精确 Mangoldt 序列是其中一个候选。

一致噪声给同一正系数类带来分辨率限制。考虑仅在 $q$ 处相差 $\alpha$ 的两个序列，其中 $0<\alpha\le\log q$。它们在 $[b_0,L]$ 上的最大距离是 $\alpha\kappa_q(b_0)$，其中 $\kappa_q$ 是 $q$ 处系数取一时的响应。Gaussian 界给出
$$
\alpha\kappa_q(b_0)
\le \alpha\sqrt{\frac{2}{\pi b_0}}(1-1/(4b_0^2))^{-1}\frac{q^{-b_0-1/2}}{\sqrt{\log q}}.
$$
若右端至多为 $2\epsilon$，两条曲线的中点同时符合两组系数的误差约束。任何估计器在该类上的最坏系数误差至少为 $\alpha/2$。在算术应用中，上述反演区间用于 RH 钟恒等式中的精确 Mangoldt 系数。

## 素数系数的不确定性如何随速度采样数缩小

`ARGUED` 沿用有界速度反演的系数类与观测区间 $[b_0,L]$。对两个候选响应令 $R(z)=2^z(P(z)-P'(z))$。固定 $1/2<\sigma<b_0$，并用前述 $q=2$ 时在 $\operatorname{Re}z\ge\sigma$ 上的 $|R(z)|\le M$。对区间内 $m$ 个两两不同的速度 $B_i$，定义
$$
b_i(z)=\frac{z-B_i}{z+B_i-2\sigma},\qquad
\Xi_m=\sum_{i=1}^m\prod_{j\ne i}|b_j(B_i)|^{-1},\qquad
\gamma=2(b_0-\sigma).
$$
若两个候选在各读数处的误差均至多为 $\epsilon$，记 $E=2^{L+1}\epsilon$。每个 $B>L$ 都有
$$
|R(B)|\le E\Xi_m+(M+E\Xi_m)
 \exp\!\left(-\frac{\gamma m}{B+L-2\sigma}\right).
$$

各因子 $b_i$ 在半平面中模长至多为一，在边界上模长为一，并在 $B_i$ 有一阶零点。取全纯插值函数
$$
I(z)=\sum_i R(B_i)\prod_{j\ne i}\frac{b_j(z)}{b_j(B_i)} .
$$
它在采样点与 $R$ 一致，且在整个半平面上有 $|I|\le E\Xi_m$。将 $R-I$ 除以 $\prod_i b_i$ 并填去采样点处的可去奇点。最大值原理将所得商控制在 $M+E\Xi_m$ 内，因为因子在竖直边界上模长为一，有限乘积在半平面的大圆弧上一致趋于一。对 $B>L$，各因子满足
$$
0<b_i(B)=1-\frac{2(B_i-\sigma)}{B+B_i-2\sigma}
 \le\exp\!\left(-\frac{\gamma}{B+L-2\sigma}\right).
$$
相乘即得所述界。若在估计前先对各分子求和，可用 $2(m^{-1}\sum_i B_i-\sigma)$ 替换 $\gamma$。若数据精确，$E=0$，此界对任意 $m$ 个不同的采样速度都成立。

一种明确的采样方式可控制噪声放大。令 $h=(L-b_0)/2$，并取 $B_i=(b_0+L)/2+h\cos\theta_i$，其中 $\theta_i=(2i-1)\pi/(2m)$。以这些速度为根的首一多项式是 $h^m2^{1-m}T_m((z-(b_0+L)/2)/h)$。它在 $B_i$ 处的导数绝对值为 $m(h/2)^{m-1}/\sin\theta_i$。定义 $\Xi_m$ 的乘积中，每个分子 $B_i+B_j-2\sigma$ 至多为 $2(L-\sigma)$。因此 $\Xi_m\le A^{m-1}$，其中 $A=8(L-\sigma)/(L-b_0)$。当 $0<E<M$ 时取 $m=1+\lfloor\log(M/E)/(2\log A)\rfloor$。此时 $E\Xi_m\le\sqrt{ME}$，且 $E\Xi_m\le M A^{-(m-1)}$。

对任一固定系数段 $2,\ldots,N$，在 $B,B+1,\ldots,B+N-2$ 应用上述界，再使用有界 Vandermonde 逆矩阵。令 $\eta=\log((N+1)/2)$、$d=\log((N+1)/N)$、$C=N-2+L-2\sigma$、$B_*=\sqrt{\gamma m/\eta}$。当 $m$ 充分大时取 $B=B_*-C/2-\log B_* /(4\eta)$。由 $B_*^2/(B+C)\ge2B_*-(B+C)$ 得 $\eta B-\gamma m/(B+C)\le-\tfrac12\log B_*$。第一项除以 $e^{-dB}$ 后，因子 $\sqrt B\exp(\eta B-\gamma m/(B+C))$ 有界。Gaussian 尾项已是 $O(e^{-dB})$。因此在精确采样下，可行系数段在最大范数下的直径至多为
$$
O\!\left(m^{d/(8\eta)}\exp\left[-d\sqrt{\frac{\gamma m}{\eta}}\right]\right).
$$
当 $E$ 趋于零时，所给出的有噪声采样设计也满足该界。单个系数界中的额外插值项至多是 $\sqrt B(N/2)^B M A^{-(m-1)}$ 的固定常数倍，衰减快于所列速率。有限精确采样的歧义因此可随采样增加而缩小。在有界噪声下，按对数增长的选点数已足以得到该界。

同一平衡也可加强前面的连续数据估计。令 $H_0=1+\log(4(L-\sigma)/(L-b_0))$、$G=(L+b_0-2\sigma)/H_0$。在切口势函数的积分中使用 $\log((B+t-2\sigma)/(B-t))=2\operatorname{artanh}((t-\sigma)/(B-\sigma))\ge 2(t-\sigma)/(B-\sigma)$，得 $w(B)\ge G/(B-\sigma)$。在有限段估计中以 $G\tau$ 替换 $\gamma m$，以 $N-2-\sigma$ 替换 $C$，得到 $O(\tau^{d/(8\eta)}\exp(-d\sqrt{G\tau/\eta}))$，其中 $d$ 与 $\eta$ 沿用上文定义。

### 每个读数只需一个尾部指标的精确歧义

对 $m$ 个递增速度，可将以 Mangoldt 系数为基准的精确歧义限制在目标指标 $q$ 和 $m$ 个更大的指标。选取 $q$ 处允许的改动符号 $s$。对大的整数 $T$，在 $[T^i,2T^i]$ 中选取 $n_i$，其中 $1\le i\le m$。当 $-s(-1)^{i-1}$ 为负时选素数，为正时选六的倍数。Bertrand 公设给出所需素数，每个充分大的区间也都包含六的倍数。

在以 $v_{n_i}=(\kappa_{n_i}(B_j))_j$ 为列的矩阵中，由大指标渐近式，对列作正比例缩放后，各元素是 $T^{-iB_j}$ 乘以随 $T$ 增长有统一正下界和有限上界的因子。由重排不等式，反序排列在所有排列 $(i_j)_j$ 中唯一最小化 $\sum_j B_j i_j$，其行列式项因此主导其余项。在以 $v_q$ 替换第 $i$ 列的 Cramer 分子中，将该列移到第一列。它的指数为零，其余指数严格递增，故排序后的分子仍与反序排列同号。移回该列后，$v_q$ 在此基下的对应系数取符号 $(-1)^{i-1}$。因此实现 $-sv_q$ 的修正恰取所选的允许符号。将目标改动与这些修正同乘一个充分小的正数，即可保留系数界，并在给定的 $m$ 个速度处完全匹配响应。

## 哪些速度读数能确定零点权重

`ARGUED` 考虑支撑在实际零点纵坐标、总质量相同且等于 $M$ 的对称正谱。设 $\{B_n\}$ 是互不相同的正速度，且 $B_n\to\infty$。由坐标曲率的精确读数 $m_2(B_n)$ 唯一确定谱分布，当且仅当 $\sum_n B_n^{-1}=\infty$。当级数收敛时，可在实际谱的任意小邻域内构造正权重，使其零点支撑、所有这些曲率读数和任意预先指定的有限固有时窗口内的核都一致。有界的无限速度集合也能唯一确定谱分布。

### 唯一性

令 $\nu$ 为两个等质量谱分布之差，$k(t)=\int\cos(t\gamma)d\nu(\gamma)$，$h(b)=\int\gamma^2/(\gamma^2+b^2)d\nu(\gamma)$。在 $B$ 的曲率差为 $B^2h(B)/M$。因总质量相同，对实数 $b>0$ 有
$$
\frac{h(b)}b=-\int_0^\infty e^{-bt}k(t)\,dt .
$$
右侧在 $\operatorname{Re}b>0$ 全纯，在 $\operatorname{Re}b>\delta$ 的界为 $\|\nu\|_{\rm TV}/\delta$。用 $z=(b-\delta-1)/(b-\delta+1)$ 把后一半平面映到单位圆盘。所有充分大的 $B_n$ 的像满足 $1-|z_n|=2/(B_n-\delta+1)$。当 $\sum B_n^{-1}=\infty$ 时，这些零点违反非零有界全纯函数的 Blaschke 条件。因此读数相等推出 $h\equiv0$，经拉普拉斯与傅里叶变换唯一性得到 $\nu=0$。

有界的无限速度集合存在聚点。若聚点为正，可直接用恒等定理。若聚点为零，使用实际纵坐标正下界 $\gamma_{\min}>0$。由 $(1+b^2/\gamma^2)^{-1}$ 的幂级数，$h$ 全纯延拓到 $|b|<\gamma_{\min}$。

### 具有相同稀疏读数的正权重

设 $\sum B_n^{-1}<\infty$。从前一节取实际支撑上非零且快速衰减的带符号改动 $\nu$，使其变换 $\phi$ 在 $[-A-1,A+1]$ 消失。选一个权重非零的频率 $\gamma_*$，再取 $N$ 使 $\sum_{n>N}4/B_n<\min(1,\pi/(2|\gamma_*|))$。对 $n>N$，令 $u_n$ 为 $[-2/B_n,2/B_n]$ 上的均匀概率测度。对 $m>N$ 构造
$$
\phi_m=\prod_{j=1}^{m}(1-B_j^{-2}\partial_t^2)
 \left(\phi * (u_{N+1}*u_{N+1})*\cdots*(u_m*u_m)\right).
$$
卷积扩大的支撑宽度至多为 $\sum_{n>N}4/B_n$，故 $\phi_m$ 在 $[-A,A]$ 仍消失。其各阶导数有界。因函数及其导数在零点都消失，在正半轴分部积分表明每个微分因子把拉普拉斯变换乘以 $1-b^2/B_j^2$。所以该变换在每个 $j\le m$ 对应的 $B_j$ 为零。

频率 $\gamma$ 处作用在 $\nu$ 上的乘子是
$$
\prod_{j=1}^N(1+\gamma^2/B_j^2)
 \prod_{n=N+1}^m(1+\gamma^2/B_n^2)\operatorname{sinc}^2(2\gamma/B_n),
\qquad \operatorname{sinc}(x)=\frac{\sin x}{x}.
$$
第二个乘积的各因子均在 $[0,1]$。若 $|x|\ge1/\sqrt3$，用 $\operatorname{sinc}^2(2x)\le1/(4x^2)$。若 $|x|\le1/\sqrt3$，由交错泰勒界与凸函数 $(1+y)^{-1/2}$ 在零点的切线下界，得 $0\le\operatorname{sinc}(2x)\le1-(28/45)x^2\le(1+x^2)^{-1/2}$。所以在每个频率无穷乘积收敛。在 $\gamma_*$ 处，由 $N$ 的选取各尾因子为正，且偏离一的量为 $O_{\gamma_*}(B_n^{-2})$，故乘积极限为正。

因 $\nu$ 快速衰减，第一个乘积的有限次多项式仍给出各阶绝对矩的可积上界。由控制收敛，带符号测度在总变差下收敛到实际支撑上的非零测度，变换一致收敛。极限在给定观测窗上消失，且在每个 $B_n$ 处拉普拉斯变换为零。其总质量为零，相对于原谱的权重比有界。加入任意小的非零倍数，便可保持原支撑的正权重以及全部曲率读数。

该构造还可保留任意有限组附加有限部读数。取 $N$ 使 $\sum_{n>N}6/B_n<1$，把半宽 $2/B_n$ 改为共用 $c\in[2,3]$ 的 $c/B_n$，避开使某个 sinc 因子在实际纵坐标处消失的可数个 $c$。由 sinc 在 $[0,\sqrt3]$ 的单调性与同一个大参数界，因子界仍成立。极限乘子于是对每个实际纵坐标为正。合成构造中排除有限低频只施加有限个线性条件，所以初始带符号改动可取自无限维空间。将光滑紧支撑卷积核统一缩放，可避开其傅里叶变换在所有选取纵坐标处的零点，保留该空间的无限维性。尾乘子在这个空间内是单射。每个附加有限部读数只施加一个线性条件，因此仍有非零的允许扰动。

### 重整化系数的读数

若两个谱之差满足 $\int|\gamma|d|\nu|<\infty$，则相同的唯一性论证也适用于 $C_B/B$ 的读数。速度集合可以是有界无限集合或满足 $\sum B_n^{-1}=\infty$ 的无界序列。其读数差为
$$
j(B)=\int\frac{\gamma^2}{\sqrt{\gamma^2+B^2}}d\nu(\gamma).
$$
在 $\operatorname{Re}B>0$ 取平方根主支。在 $\operatorname{Re}B>\delta$ 内，若 $|\gamma|\le2|B|$，由 $|\gamma^2+B^2|=|B+i\gamma||B-i\gamma|$ 得被积函数模至多为 $2|B||\gamma|/\delta$。若 $|\gamma|>2|B|$，其模至多为 $2|\gamma|$。因此 $j(B)/(1+B)$ 在每个右移半平面有界全纯。正频率下界又允许在零点延拓。用 Blaschke 条件或恒等定理得 $j\equiv0$。

由 $z^{-1/2}$ 的积分表示，$j(B)$ 是 $q^{-1/2}\int\gamma^2e^{-q\gamma^2}d\nu/\sqrt\pi$ 关于 $B^2$ 的拉普拉斯变换。绝对收敛来自 $\int|\gamma|d|\nu|<\infty$。由唯一性，$\int\gamma^2e^{-q\gamma^2}d\nu=0$ 对所有 $q>0$ 成立。固定任意 $q_0>0$，把 $\gamma^2e^{-q_0\gamma^2}d\nu$ 推送到 $x=\gamma^2$，再对这个有限测度使用拉普拉斯变换唯一性。结合对称性和正频率下界得到 $\nu=0$。上面的逆向构造针对曲率读数。
