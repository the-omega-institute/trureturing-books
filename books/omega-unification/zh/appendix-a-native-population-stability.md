# G.8.2 原生总体校准的稳定性

`ARGUED` 制备已知时，[有限总体识别论证](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration)已经说明，最短时长的前 $2m-2$ 个前缀概率能同时确定正增益和轨道内的相对权重。这些概率有小误差时，参数会偏离多少？在任一预先声明的正参数紧盒上，逆映射满足统一 Lipschitz 界。下面证明全正域上的光滑性和处处满列秩，再用近、远两类割线建立紧盒逆界，并将它传到原路径的有限时域概率预测。逆常数的存在性有完整证明；其数值尚未确定。

当原 Poisson 制备的宽度和中心也未知，[扩大参数盒的结论](#ou-native-unknown-preparation-stability)证明：有限、依盒而定的原前缀足以识别增益、相对权重、宽度平方与中心平方，并在这些坐标中满足 Lipschitz 逆界。证明先分离全部无限矩的切向量，再抽取有限满秩块，最后分别控制近、远参数对。中心零点包含在内；中心绝对值在此处只能获得平方根界。

增益趋零时，若比较方可重新标定同一组未知相对权重，还剩多少可见差异？[零增益边界的完整记录展开](#ou-native-zero-record-law)给出两个尺度：单次完成的 $\kappa\log^2(1/\kappa)$ 漂移被零增益权重精确吸收；每个固定长度至少为二的联合记录留下 $\kappa\log(1/\kappa)$ 的依赖信号。因此[固定记录的独立路径检测尺度](#ou-native-zero-detection)是 $n\kappa^2\log^2(1/\kappa)$。若可预先选择增长的共同记录长度，[完成预算结论](#ou-native-growing-record-budget)则证明：预算上限 $B_0(k)$ 支持一致检测，当且仅当 $kB_0(k)\to\infty$；实现它的分配与检验无需知道真实权重。其机制是用较长记录分辨不同独立制备所保留的条件行；一条路径或固定条数的路径仍有精确的碰撞障碍。正参数紧盒的联合逆界也不能对趋零的增益下界保持一致。以下均为既定 `MODEL` 内的 `ARGUED` 书面推导。

## 原实验、参数与结论 {#ou-native-stability-setting}

`MODEL` 固定一个已知、非例外的完整有限原生轨道 $O$。保留全部 64 地址、严格守卫 $0<u_\alpha(q)=q\cdot g_\alpha q<1$、原时长 $\tau_\alpha(q)=-\log u_\alpha(q)$ 和所有地址重数。设轨道的不同时长与原合法地址数为

$$
T_O=\{t_1<\cdots<t_m\},\qquad m\ge2,\qquad c_j=c_O(t_j)>0.
$$

共轭保持时长直方图，故 $c_j$ 不随当前轨道点改变。各个被取到的权重均严格正且有限。令

$$
b_j=c_jw(e^{-t_j}),\quad r_j=b_j/b_1,\quad
d_j=t_j-t_1>0\quad(2\le j\le m),\qquad d_1=0.
$$

每条路径从已知射线的指令历元开始，起始射线与标记独立。独立制备之间相互独立；一条路径只抽一次隐藏标记 $\Lambda$，此后一直保留。使用原有的完整、已知 Poisson 律

$$
p_\lambda=\frac{a m_\lambda}{Z_a(u_0)}
\left[\frac1{a^2+(u_0-\lambda)^2}+\frac1{a^2+(u_0+\lambda)^2}\right],
\qquad a>0,
$$

其中 $\lambda$ 遍历全部不同的正零点纵坐标，$m_\lambda$ 是重数；两种符号已合并，$\sum_\lambda p_\lambda=1$，支撑无限且各质量为正。[经典 RH 的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，即 `D5/S3/Zeros/GRH.riemannHypothesis`，给出这些零点的临界线位置。制备、持久性和原始钟单位仍是上述实验的独立前提。

令 $\eta_j=\log r_j$，使用固定原始时长单位中的欧氏坐标

$$
\theta=(\kappa,\eta_2,\ldots,\eta_m)\in
\mathcal D=(0,\infty)\times\mathbb R^{m-1},\qquad N=2m-2.
$$

原条件时长概率和总体矩映射为

$$
\begin{aligned}
S_\theta(\lambda)&=\sum_{j=2}^m e^{\eta_j-\kappa d_j\lambda},\qquad
x_\theta(\lambda)=(1+S_\theta(\lambda))^{-1},\\
f_{\theta,\lambda}(t_1)&=x_\theta(\lambda),\qquad
f_{\theta,\lambda}(t_j)=x_\theta(\lambda)e^{\eta_j-\kappa d_j\lambda}\quad(j\ge2),\\
F_h(\theta)&=\sum_\lambda p_\lambda x_\theta(\lambda)^h
=\Pr_\theta(\tau_1=\cdots=\tau_h=t_1),\quad 1\le h\le N,\\
F(\theta)&=(F_1(\theta),\ldots,F_N(\theta)).
\end{aligned}
$$

对时长类 $j$ 中的每个地址，记原地址核为 $K_{\theta,\lambda}(q,\alpha)=f_{\theta,\lambda}(t_j)/c_j$。给定标记时，时长序列条件独立同分布，这是[原核的直方图论证](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)的结论；射线序列不必独立。这里没有谱截断、标记刷新或地址删除。

**紧盒稳定性结论（书面推导）。** $F$ 在 $\mathcal D$ 上为 $C^\infty$、单射，且每点 $\operatorname{rank}DF=m$。任取非空盒

$$
B=[\kappa_-,\kappa_+]\times\prod_{j=2}^m[\eta_j^-,\eta_j^+],
\qquad 0<\kappa_-\le\kappa_+<\infty,
\qquad -\infty<\eta_j^-\le\eta_j^+<\infty,
$$

存在有限常数 $L_B$，使所有 $\theta,\theta'\in B$ 满足

$$
\|\theta-\theta'\|_2\le L_B\|F(\theta)-F(\theta')\|_2.
$$

参数和矩向量都取欧氏范数。常数依赖固定轨道、完整先验、盒端点及单位选择，覆盖盒的所有面、棱和角，也允许某些区间退化。以下各节给出它的全部依赖。

## 全谱求导为何不需要谱矩 {#ou-native-stability-smoothness}

取 $\mathcal D$ 内任一紧邻域，将增益下界记为 $a_*>0$；各权重比在该邻域有有限上界。每个正阶参数导数 $\partial^\alpha(x_\theta^h)$ 都是有限项之和；各项分母为 $(1+S_\theta)$ 的正整数次幂，分子至少含一个 $e^{\eta_j-\kappa d_j\lambda}$，并可能含 $\lambda$ 的有限次幂。增益求导引入 $-d_j\lambda$，对数比求导只保留相应指数项；反复使用乘积及链式法则便得到这一结构。因分母至少为一，其他指数因子在该邻域有界，存在与 $\lambda$ 无关的 $C_{\alpha,h}$ 和非负整数 $q$，使

$$
|\partial^\alpha(x_\theta(\lambda)^h)|
\le C_{\alpha,h}(1+\lambda^q)e^{-a_*d_2\lambda}.
$$

右端在 $\lambda\ge0$ 上有有限上界。乘上 $p_\lambda$ 后得到可求和的一致控制；零阶函数本身在 $[0,1]$ 内。支配收敛因而允许逐项求任意有限阶导数，并证明各阶导数连续。对差商可先在稍大的正邻域内用均值定理控制，再应用同一支配界。这证明 $F\in C^\infty(\mathcal D)$，也使下文导数与无限和的交换合法。

[原律尾估计](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)为 $\Pr(\Lambda>T)\sim A\log T/T$，$A=a/(\pi Z_a(u_0))>0$。Tonelli 恒等式 $\mathbb E\Lambda=\int_0^\infty\Pr(\Lambda>T)\,dT$ 给出 $\mathbb E\Lambda=\infty$。所需控制来自正增益的指数衰减，不能改用有限一阶谱矩这一不成立的前提。

## 切向零点界与满列秩 {#ou-native-stability-rank}

先证明要用的零点界。若 $a_1,\ldots,a_k$ 是不同实数，$P_j$ 是非零的一次以下实多项式，则非零函数

$$
G(\lambda)=\sum_{j=1}^kP_j(\lambda)e^{-a_j\lambda}
$$

至多有 $2k-1$ 个不同实零点。这些函数块线性无关：按 $a_j$ 递增排列，将恒等式除以衰减最慢的指数，令 $\lambda\to\infty$。其余多项式乘指数趋零，故第一个多项式也必须趋零，只能恒为零；逐项重复即可。

零点界按块数归纳。$k=1$ 时就是一次多项式的零点界。$k>1$ 时将 $G$ 除以 $e^{-a_1\lambda}$ 并求两次导数，第一个多项式消失。其余每个多项式被送到 $(D+a_1-a_j)^2P_j$，其中 $D=d/d\lambda$。对非零 $b$，$D+b$ 在一次以下多项式空间可逆，故这些块仍非零，指数仍不同。归纳假设使新函数至多有 $2k-3$ 个不同零点。若原函数有 $2k$ 个不同零点，连续两次 Rolle 定理会给出至少 $2k-2$ 个新零点，矛盾。任取有限个零点的同一论证也排除无限多个零点。

现在固定 $\theta\in\mathcal D$ 和方向 $v=(v_0,v_2,\ldots,v_m)$。置

$$
\begin{aligned}
H_v(\lambda)&=\sum_{j=2}^m r_j(v_j-v_0d_j\lambda)e^{-\kappa d_j\lambda},\\
\dot x(\lambda):=D_vx_\theta(\lambda)&=-x_\theta(\lambda)^2H_v(\lambda),\\
(DF(\theta)v)_h&=h\sum_\lambda p_\lambda
x_\theta(\lambda)^{h-1}\dot x(\lambda).
\end{aligned}
$$

不同 $d_j$ 给出不同指数。由块线性无关，$H_v\equiv0$ 会迫使全部 $v_0d_jr_j=0$ 和 $v_jr_j=0$，即 $v=0$。若 $v\ne0$，删去零块后应用上界，$H_v$ 至多有 $2(m-1)-1=N-1$ 个不同实零点。

反设 $v\ne0$ 而 $DF(\theta)v=0$。只列出 $\lambda>0$ 中 $\dot x$ 真正变号的零点 $\ell_1<\cdots<\ell_k$；$k\le N-1$。又因

$$
\frac{d}{d\lambda}x_\theta(\lambda)
=\kappa x_\theta(\lambda)^2\sum_{j=2}^m r_jd_je^{-\kappa d_j\lambda}>0,
$$

可选择一次整体符号，使多项式

$$
Q(s)=\varepsilon\prod_{i=1}^k(s-x_\theta(\ell_i)),\qquad
\varepsilon\in\{1,-1\},
$$

满足 $Q(x_\theta(\lambda))\dot x(\lambda)\ge0$，在 $H_v$ 的有限零点以外严格为正。空乘积取一；跨过每个真变号点，两个因子同时变号，相切零点不改变符号。因 $\deg Q\le N-1$，可写 $Q(s)=\sum_{h=1}^N a_hh s^{h-1}$，于是

$$
\sum_\lambda p_\lambda Q(x_\theta(\lambda))\dot x(\lambda)
=\sum_{h=1}^N a_h(DF(\theta)v)_h=0.
$$

左端绝对收敛，因为 $Q$ 在 $[0,1]$ 上有界而 $\dot x$ 已有一致界。无限正质量支撑不能全落在有限零点内，故左端至少一项严格正、其余非负，矛盾。因此 $\ker DF(\theta)=\{0\}$，列秩为参数维数 $m$。

## 从局部导数到紧盒全局割线 {#ou-native-stability-secants}

单射性使用[已有多项式分隔证明](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration)。该证明实际上只使用 $F_1,\ldots,F_N$ 相等：两组指数和之差若非零，至多有 $N-1$ 个零点；对它们最短时长概率的变号交点构造次数至多 $N$ 的多项式 $P$，使 $P(x)-P(y)$ 处处非负且在 $x\ne y$ 时严格正。等矩使其全谱平均为零，无限正质量支撑迫使指数和恒等。再由指数线性无关及系数正性，最小指数 $\kappa d_2=\kappa'd_2$ 给出相同增益，其余系数给出相同的 $r_j$。所以 $F(\theta)=F(\theta')$ 当且仅当 $\theta=\theta'$；这里不从导数满秩推出全局单射。

在固定紧盒 $B$ 上，连续性和满秩给出

$$
\sigma_B=\min_{\theta\in B}\sigma_{\min}(DF(\theta))>0,
$$

其中 $\sigma_{\min}$ 是最小奇异值。若 $B$ 只有一点，逆界显然成立。否则令 $D_B=\operatorname{diam}B>0$。$DF$ 在 $B$ 上一致连续，可取 $0<\rho\le D_B$，使距离至多 $\rho$ 的点满足 $\|DF(\theta)-DF(\theta')\|_{\rm op}\le\sigma_B/2$。盒是凸集，对 $h=\theta'-\theta$ 且 $\|h\|_2\le\rho$，积分 Taylor 公式给出

$$
\begin{aligned}
F(\theta')-F(\theta)
&=DF(\theta)h+\int_0^1[DF(\theta+sh)-DF(\theta)]h\,ds,\\
\|F(\theta')-F(\theta)\|_2&\ge(\sigma_B/2)\|h\|_2.
\end{aligned}
$$

较远点对属于紧集 $\{(\theta,\theta')\in B^2:\|\theta-\theta'\|_2\ge\rho\}$。它不含对角线，连续性与单射性使

$$
\delta_B(\rho)=\min_{\substack{\theta,\theta'\in B\\
\|\theta-\theta'\|_2\ge\rho}}
\|F(\theta)-F(\theta')\|_2>0.
$$

故可取 $L_B=\max\{2/\sigma_B,D_B/\delta_B(\rho)\}$；若选用的远点对集合为空，就省略后一项。盒边界仍在开域 $\mathcal D$ 内，所用邻域导数和线段公式也覆盖所有边界点。远点对这一步保证全局结论；单独把最小奇异值下界沿线段积分不能控制向量积分中的抵消。

这构造了有限的实数 $L_B$，但尚未给出 $\sigma_B$ 或 $\delta_B(\rho)$ 的认证数值下界。浮点 Jacobian、有限网格或一个拟合点的满秩不能替代这些全盒界。

## 报告误差、拟合残差与独立路径 {#ou-native-stability-errors}

设真实 $\theta\in B$，报告 $y\in\mathbb R^N$ 满足 $\|y-F(\theta)\|_2\le\epsilon$。对任意 $\widehat\theta\in B$，将实际拟合残差记为 $\xi=\|F(\widehat\theta)-y\|_2$。三角不等式和紧盒逆界给出

$$
\|\widehat\theta-\theta\|_2\le L_B(\epsilon+\xi)=:E.
$$

报告若在 $F(B)$ 之外就没有字面意义的逆像，必须声明所选拟合及其残差。紧性保证最小残差拟合存在；真实参数是候选，所以其残差至多 $\epsilon$，参数误差至多 $2L_B\epsilon$。若优化只达到最小残差加 $\tau\ge0$，则上界为 $L_B(2\epsilon+\tau)$。若 $y\in F(B)$ 且精确反演，则 $\xi=0$，没有因子二。这些是拟合的数学性质，不指定求解算法。

每个矩概率误差至多 $\delta$ 时，可取 $\epsilon=\sqrt N\delta$。若同一带标签时长记录的两个总体律满足 $\operatorname{TV}(Q_N,\widetilde Q_N)\le\delta$，每个最短前缀事件的误差也至多 $\delta$，故同样适用。这里及下文约定 $\operatorname{TV}(P,Q)=\sup_A|P(A)-Q(A)|$；在离散共同字母表上等于概率质量差的 $\ell^1$ 范数的一半。

参数界直接给出 $|\widehat\kappa-\kappa|\le E$ 和 $|\widehat\eta_j-\eta_j|\le E$，从而

$$
e^{-E}\le\widehat r_j/r_j\le e^E.
$$

因 $r_j=(c_j/c_1)w(e^{-t_j})/w(e^{-t_1})$，已知的重数相消，同一乘性界适用于物理权重比的估计。增益相对误差至多 $E/\kappa_-$。所有等矩情形在原权重中恰对应同一增益和轨道内一个共同正倍数；共同权重尺度、轨道外权重、纵坐标符号与同一纵坐标内的出现标签仍不可见。

**有限独立制备。** 对 $n$ 条独立、各保留前 $N$ 次完成的原路径，令 $I_{i,h}$ 指示第 $i$ 条路径的前 $h$ 个时长均为 $t_1$，并令 $\widehat M_h=n^{-1}\sum_iI_{i,h}$。对固定 $h$，这是均值 $F_h(\theta)$ 的独立 Bernoulli 观测；同一路径中的不同 $h$ 无需独立。

为明确概率界，Bernoulli 变量 $I$ 的中心化对数矩母函数在零处及其一阶导数均为零，二阶导数是指数倾斜后的 Bernoulli 方差，至多 $1/4$。积分两次得 $\mathbb E e^{s(I-\mathbb EI)}\le e^{s^2/8}$。独立相乘并用指数 Markov 不等式，在正负两侧各取 $|s|=4\delta$，得单个频率的偏差概率至多 $2e^{-2n\delta^2}$。再对 $N$ 个频率用并集界，便有

$$
\Pr\!\left(\max_{1\le h\le N}|\widehat M_h-F_h(\theta)|>\delta\right)
\le2N e^{-2n\delta^2}.
$$

因此 $0<\alpha<1$ 时，对 $\widehat M$ 作紧盒最小残差拟合，以至少 $1-\alpha$ 的概率满足

$$
\|\widehat\theta-\theta\|_2
\le2L_B\sqrt{\frac{N\log(2N/\alpha)}{2n}}.
$$

独立性来自不同制备，不能把同一路径的连续完成当作独立的总体重抽。上述条件概率界尚含未定数值的 $L_B$，没有给出认证的数值样本量；共同正支撑也仍排除有限数据的普遍零错误参数证书。

## 原路径的有限时域预测 {#ou-native-stability-prediction}

参数误差如何影响同一原过程？令

$$
R_B=\sum_{j=2}^m e^{\eta_j^+},\qquad
A_B=\frac{R_B}{e\kappa_-},\qquad
K_B=\sqrt{A_B^2+\frac{m-1}{16}},
$$

其中 $e$ 是自然对数的底数。固定当前状态和有限标记 $\lambda$，记 $f_j=f_{\theta,\lambda}(t_j)$，并用 $\mathbb E_f$ 表示对这一个时长类分布取平均。地址条件分布在每类内均匀。增益方向的单步总变差导数为

$$
\frac12\sum_\alpha|\partial_\kappa K_{\theta,\lambda}(q,\alpha)|
=\frac\lambda2\mathbb E_f|d-\mathbb E_fd|
\le\lambda\mathbb E_fd
\le\sum_{j=2}^m r_j\lambda d_je^{-\kappa d_j\lambda}
\le A_B.
$$

第一个不等式由 $d\ge0$ 及 $|d-\mathbb E_fd|\le d+\mathbb E_fd$ 得到；最后用 $s e^{-\kappa_-s}\le1/(e\kappa_-)$，$s=d_j\lambda$。每个 $\eta_j$ 方向的相应导数为 $f_j(1-f_j)\le1/4$。沿盒内线段积分，再用 Cauchy–Schwarz，得到对所有状态、所有有限标记一致的界

$$
\operatorname{TV}(K_{\theta,\lambda}(q,\cdot),K_{\theta',\lambda}(q,\cdot))
\le A_B|\kappa-\kappa'|+\frac14\sum_{j=2}^m|\eta_j-\eta_j'|
\le K_B\|\theta-\theta'\|_2.
$$

令 $\mathcal P_\theta^{(\ell)}$ 为从同一个已知历元起点开始的前 $\ell$ 次完成的完整地址路径律。先在两过程抽取同一个原始标记，再在路径尚未分歧时逐步最大耦合单步地址选择；每步分歧概率至多上述界。对有限步用并集界，再对同一个完整 $p$ 混合，得到

$$
\operatorname{TV}(\mathcal P_\theta^{(\ell)},\mathcal P_{\widehat\theta}^{(\ell)})
\le\min\{1,\ell K_BE\}.
$$

这保持每条路径的持久标记，也保留全部地址。完整射线、原始时长和源保持时钟记录都是同一地址记录的确定函数，故总变差在这些读出下不增。在历元开始的固定原始钟预算 $T$ 内，$\ell=\lfloor T/t_1\rfloor+1$ 次选择足以包含跨预算指令，所以同一有限界适用。对取值于 $[a_g,b_g]$ 的可测读数 $g$，层析积分 $\mathbb Eg=a_g+\int_{a_g}^{b_g}\Pr(g>s)\,ds$ 进而给出

$$
|\mathbb E_\theta g-\mathbb E_{\widehat\theta}g|
\le(b_g-a_g)\min\{1,\ell K_BE\}.
$$

这是固定制备下未条件化的有限记录预测。任意罕见历史的后验条件化可能放大误差，需要额外的正似然下界；整个无限未来也没有由此获得统一总变差界。$K_B$ 是给定盒端点后的显式前向界，组合后的矩到预测界仍含未定数值的 $L_B$。

## 概率误差与计时误差的接口 {#ou-native-stability-observation}

最短前缀事件要求每次原完成均被看见，并正确识别同一个时长标签。[完整射线及跳跃时刻合同](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)能提供精确时长；仅有端点快照、漏掉中间跳跃、选择性保留或平稳／Palm 隐藏年龄起始，均不自动提供上述总体律。

小的加性时长误差本身不是小的事件概率误差：将每个真实 $t_1$ 都报告为 $t_1+\varepsilon$，其中 $\varepsilon\ne0$ 任意小，就会使按字面相等判断的最短前缀频率为零。一个充分的附加解码合同是已知有限时长集合，令 $g=\min_{j<m}(t_{j+1}-t_j)>0$，每个时长误差严格小于 $g/2$，再按最近时长分类；此时标签精确。若每个完成时刻的误差至多 $\delta_t$，时长差的误差至多 $2\delta_t$，故 $2\delta_t<g/2$ 足够。

更一般地，若读出合同给出前 $h$ 次完成中任一标签错误的概率至多 $\beta_h$，将真实和报告记录耦合即得 $|M_h^{\rm report}-M_h|\le\beta_h$。先把这一偏差与频率估计误差合并，再形成矩向量的误差预算；无需假定标签错误彼此独立。这里没有给出实际仪器的此类预算。带噪射线同样需要已声明的度量、误差和解码间隔。

未知外部时钟比例也须另行处理。若标签独立于该钟而正确解码，$F$ 仍以固有 $d_j$ 识别固有增益；若把报告间隔 $s d_j$ 代入同一指数族，匹配参数就是 $\kappa/s$。概率稳定性不能代替单位换算或物理时钟标定。

## 未知 Poisson 制备的有限前缀与紧盒逆界 {#ou-native-unknown-preparation-stability}

沿用[同一制备族的总体等价分类](appendix-g-native-population-clock-calibration.md#ou-population-unknown-preparation)中的 $A=a^2$、$V=u^2$、$s=A+V$、$c=A-V$、$R_{A,V}$、$\mathcal S$ 和完整质量 $p_{A,V}$。轨道、严格守卫、全部地址、实际时长与重数、原始单位及每路径的持久标记保持不变。令

$$
\xi=(\kappa,\eta_2,\ldots,\eta_m,A,V),\qquad
M_h(\xi)=\sum_\lambda p_{A,V}(\lambda)x_\theta(\lambda)^h,\qquad
\Phi_H(\xi)=(M_1(\xi),\ldots,M_H(\xi)).
$$

**结论（`ARGUED`）。** 对每个预声明非空紧盒

$$
\mathcal B=[\kappa_-,\kappa_+]\times\prod_{j=2}^m[\eta_j^-,\eta_j^+]
\times[A_-,A_+]\times[V_-,V_+],\qquad
\kappa_->0,\quad A_->0,\quad 0\le V_-\le V_+,
$$

所有端点有限、各下端点不超过上端点，存在整数 $H_{\mathcal B}<\infty$ 和常数 $L_{\mathcal B}<\infty$，使

$$
\|\xi-\xi'\|_2\le L_{\mathcal B}
\|\Phi_{H_{\mathcal B}}(\xi)-\Phi_{H_{\mathcal B}}(\xi')\|_2
\qquad(\xi,\xi'\in\mathcal B).
$$

因此前 $H_{\mathcal B}$ 次原完成的精确总体律在盒内识别该参数商。区间允许退化，包括 $V_-=V_+=0$。长度和常数依赖轨道、完整零点集合与重数、单位及盒；这里证明存在性，没有求值或最优性。全域共同有限长度是否存在、已知制备的 $2m-2$ 是否仍足够，均未由此建立或否定；盒外比较参数也未被这一有限结论排除。

### 全谱光滑性与无限切向分离 {#ou-native-unknown-preparation-tangents}

先证明可求导。原[零点计数与全谱尾估计](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)给出计重数的正零点计数 $N_+(T)=O(T\log T)$，所以按倍增区间求和有 $\sum_\lambda m_\lambda/\lambda^2<\infty$：第 $k$ 个区间 $[2^k,2^{k+1})$ 的和为 $O(k2^{-k})$，有限低标记不影响收敛。在盒的稍大邻域内，$A>0$、$s>0$；允许 $V$ 稍为负数以覆盖中心边界。这只用于求导的数学延拓，实验及比较参数仍满足 $V\ge0$。分母

$$
D(y)=y^2+2cy+s^2=(y+s)^2-4Vy
$$

在全部实际 $y=\lambda^2$ 上严格正：$V<0$ 时显然；$V\ge0$ 时它等于 $[A+(\lambda-u)^2][A+(\lambda+u)^2]$，其中取 $u=\sqrt V$。有界参数下，大 $y$ 的首项 $y^2$ 给出一致下界，有限低标记则由连续性给出一致正下界。写成 $R=y^{-1}(1+s/y)/(1+2c/y+s^2/y^2)$，在充分大 $y$ 时括号分母一致至少为 $1/2$，且任意固定阶参数导数都一致有界。因此 $|\partial^\alpha R_{A,V}(y)|\le C_\alpha/y$，低标记可并入常数。归一量 $\mathcal S$ 在紧邻域有正下界，故

$$
|\partial^\alpha p_{A,V}(\lambda)|\le C_\alpha\frac{m_\lambda}{\lambda^2}.
$$

结合[正增益的指数衰减导数界](#ou-native-stability-smoothness)，乘积求导后的每一项都有可求和的一致控制。差商先用稍大邻域内的均值定理，再用支配收敛，证明每个 $M_h$ 光滑，且在 $V=0$ 附近有开邻域的光滑延拓。特别对任意参数方向，$\sum_n|\dot p_n|<\infty$ 及 $\sum_np_n|\dot x_n|<\infty$；这里 $p_n=p_{A,V}(\lambda_n)$、$x_n=x_\theta(\lambda_n)$，点表示该方向导数。没有假定发散的一阶谱矩有限。

现在假设 $D M_h(\xi)v=0$ 对所有 $h\ge1$ 成立。归一化也给出 $D M_0v=0$。泛函

$$
\mathcal L(\varphi)=\sum_{n\ge1}
[\dot p_n\varphi(x_n)+p_n\dot x_n\varphi'(x_n)]
$$

在 $C^1[0,1]$ 范数下有界，且在所有多项式上为零。为将此结论延到 $C^1$，先用[矩唯一性证明中的多项式逼近](appendix-g-native-population-clock-calibration.md#ou-population-unknown-preparation)一致逼近连续的 $\varphi'$，记逼近多项式为 $q_k$。取 $P_k(z)=\varphi(0)+\int_0^zq_k(t)\,dt$，则 $P_k\to\varphi$ 在 $C^1$ 范数中成立，所以 $\mathcal L(\varphi)=0$。

每个 $x_n$ 都孤立。在只含该原子的开区间内取光滑支撑函数，先使其在 $x_n$ 的值为零、导数为一，得到 $p_n\dot x_n=0$；再使值为一、导数为零，得到 $\dot p_n=0$。例如将 $(z-x_n)$ 或一乘以在 $x_n$ 附近恒为一的光滑截断即可。于是所有 $\dot x_n=\dot p_n=0$。

由原核直接求导，

$$
\dot x(\lambda)=-x(\lambda)^2
\sum_{j=2}^m r_j(\dot\eta_j-\dot\kappa d_j\lambda)e^{-\kappa d_j\lambda}.
$$

[一次多项式乘指数的零点界](#ou-native-stability-rank)使括号中的和在无限多个 $\lambda_n$ 为零时必恒为零。指数块线性无关，$r_j,d_j>0$，故 $\dot\kappa=\dot\eta_j=0$。另一方面，$\dot p_n=0$ 给出 $\dot R/R=\dot{\mathcal S}/\mathcal S$ 在全部 $y_n=\lambda_n^2$ 成立。这是有理恒等式，左侧在无穷远趋零，故 $\dot{\mathcal S}=0$、$\dot R=0$。后一个导数的分子为

$$
\dot sD(y)-(y+s)(2\dot c\,y+2s\dot s).
$$

常数系数是 $-s^2\dot s$，故 $\dot s=0$；再比 $y^2$ 系数得 $\dot c=0$。因此 $\dot A=\dot V=0$，无限矩导数的核在全部 $m+2$ 个环境方向中为零，包含 $V=0$。使用平方中心坐标正是保留这个边界秩的关键。

### 有限秩抽取与近、远割线 {#ou-native-unknown-preparation-secants}

固定一点 $\xi$。有限维空间中的递减子空间 $\ker D\Phi_H(\xi)$ 的交为零，故某个有限 $H$ 时核已为零：维数只能下降有限次，最后一次下降之后，等维的递减子空间彼此相等，遂等于零交集。满列秩在邻域保持。对 $\mathcal B$ 取有限覆盖并取其中长度的最大值，得到同一个 $h_0$，使 $D\Phi_{h_0}$ 在全盒满列秩。因此

$$
\sigma=\min_{\xi\in\mathcal B}\sigma_{\min}(D\Phi_{h_0}(\xi))>0.
$$

若盒是单点，结论显然。否则由导数一致连续性选 $0<\rho\le\operatorname{diam}\mathcal B$，使盒内距离至多 $\rho$ 的点之导数相差至多 $\sigma/2$。凸盒中的线段 Taylor 余项遂给出

$$
\|\Phi_{h_0}(\xi')-\Phi_{h_0}(\xi)\|_2
\ge(\sigma/2)\|\xi'-\xi\|_2\qquad(\|\xi'-\xi\|_2\le\rho).
$$

这里使用余项控制，不能直接把奇异值下界沿线段积分并忽略向量抵消。远点对集合 $\mathcal C=\{(\xi,\xi')\in\mathcal B^2:\|\xi-\xi'\|_2\ge\rho\}$ 紧且不含对角线。[全部矩的全域单射性](appendix-g-native-population-clock-calibration.md#ou-population-unknown-preparation)使每个远点对至少有一个不同的 $M_h$。该差非零在点对的开邻域保持；有限子覆盖遂选出有限多个这样的 $h$。令 $H_{\mathcal B}$ 为它们与 $h_0$ 的最大值，就有

$$
\delta=\min_{(\xi,\xi')\in\mathcal C}
\|\Phi_{H_{\mathcal B}}(\xi)-\Phi_{H_{\mathcal B}}(\xi')\|_2>0,
\qquad
L_{\mathcal B}=\max\{2/\sigma,\operatorname{diam}(\mathcal B)/\delta\}.
$$

若没有远点对，省略后一项。增加坐标不会减小近点对的输出范数，所以同一个长度同时控制两类割线。这完成有限长度和全盒逆界的证明，覆盖退化区间及中心面；它没有把紧性本身当作有限单射性的证明，也没有给出数值认证的 $\sigma,\delta$。

### 独立制备拟合与中心的度量 {#ou-native-unknown-preparation-fit}

简记 $H=H_{\mathcal B}$、$L=L_{\mathcal B}$。若 $\|y-\Phi_H(\xi)\|_2\le\epsilon$，任一盒内拟合的实际残差为 $\zeta=\|\Phi_H(\widehat\xi)-y\|_2$，则 $\|\widehat\xi-\xi\|_2\le L(\epsilon+\zeta)$。紧性保证最小残差拟合存在，其误差至多 $2L\epsilon$。对 $n$ 条独立制备路径，每条保留 $H$ 次完成，用最短前缀频率 $\widehat M_h$ 拟合。[既有独立 Bernoulli 频率证明](#ou-native-stability-errors)原样给出

$$
\Pr\!\left(\max_{1\le h\le H}|\widehat M_h-M_h|>\varepsilon\right)
\le2H e^{-2n\varepsilon^2},\qquad
\|\widehat\xi-\xi\|_2\le
2L\sqrt{\frac{H\log(2H/\alpha)}{2n}}
$$

其中后一个界对最小残差拟合以至少 $1-\alpha$ 的概率成立，$0<\alpha<1$。同一路径内各前缀无需独立。$H,L$ 未求值，故这不是数值样本量认证，也未指定拟合算法；任意有限实际记录的共同正支撑仍排除普遍零错误证书。

若平方坐标误差界记为 $E$，则增益和各 $\eta_j$ 误差至多 $E$，原相对权重误差满足 $e^{-E}\le\widehat r_j/r_j\le e^E$，且

$$
|\widehat a-a|\le\frac{E}{2\sqrt{A_-}},\qquad
\big||\widehat u|-|u|\big|\le\sqrt{|\widehat V-V|}\le\sqrt E.
$$

若 $|u|,|\widehat u|\ge v_->0$，后一界可改为 $E/(2v_-)$。穿过中心时一般没有中心绝对值的 Lipschitz 逆：在原完整 Pell 轨道取 $\kappa=a=1$、所有被取权重为一，比较 $u=h$ 与 $u=0$。前述 $\ell^1$ 光滑性给出 $\operatorname{TV}(p_{1,h^2},p_{1,0})=O(h^2)$，下标仍为 $(A,V)$。相同条件核的混合是概率核，故任意有限长度的完整原记录总变差也至多为 $O(h^2)$，而中心绝对值相差 $|h|$。任意固定有限组有界总体读数的差都为 $O(h^2)$，从而否定该 Lipschitz 断言。对包含这条参数线的所选有限满秩前缀，逆界又给出输出差至少 $h^2/L$，所以输出差为 $\Theta(h^2)$；平方根指数在这里达到。

### 宽度塌缩及边界范围 {#ou-native-unknown-preparation-boundaries}

宽度正下界也有实际族内的原因。仍取原完整 Pell 轨道，选择一个实际纵坐标 $\lambda_*$，设 $u=\lambda_*$、$a\downarrow0$。在原成对核中去掉共有因子 $a/Z_a(u)$ 后，中心项至少为 $m_{\lambda_*}/a^2$。其余成对核之和一致有界：有限低纵坐标与 $\lambda_*$ 隔离，大纵坐标由 $C m_\lambda/\lambda^2$ 控制。因此 $1-p_{a^2,\lambda_*^2}(\lambda_*)=O(a^2)$。取固定 $\Delta>0$，比较

$$
\kappa'=\kappa+\Delta,\qquad
r_j'=r_j e^{\Delta d_j\lambda_*}.
$$

这些是固定正有限权重，且两原条件地址核在 $\lambda_*$ 恰好相同。两混合记录律共享质量 $p_{a^2,\lambda_*^2}(\lambda_*)$ 的同一分量，故每个有限长度的总变差均至多 $O(a^2)$，同时增益距离恒为 $\Delta$。每个 $a>0$ 仍保留全部实际标记和地址。这排除去掉宽度下界后的、以记录总变差或固定有限组有界读数衡量的统一 Lipschitz 逆；它是条件数退化，不是某个有限正宽度的精确碰撞。

在 $\kappa=0$，制备完全不可见，完整时长行仍识别所有权重比；$m=1$ 时增益和制备始终不可见。[固定制备的非紧饱和与零增益障碍](#ou-native-stability-boundaries)也通过固定 $a,u$ 成为扩大族内的障碍。以下零增益展开与增长预算结果继续使用各自固定的完整先验，不是在未知制备间作最坏情形优化。未知制备结论只扩大同一个全谱 Poisson 族的参数，没有刷新标记、增加有符号传感器或改变原观察合同。参数商的统计识别与物理制备、钟单位和完整统一的选择仍有明确区别。

## 非紧饱和与零增益边界 {#ou-native-stability-boundaries}

固定有限对数比 $\eta$，比较 $\theta_k=(k,\eta)$ 与 $\theta_k'=(k+1,\eta)$。两参数距离恒为一，而每个有限 $\lambda>0$ 都满足 $x_{\theta_k}(\lambda),x_{\theta_k'}(\lambda)\to1$。由 $0\le x^h\le1$ 的支配收敛，两矩向量都趋向 $(1,\ldots,1)$，相互距离趋零。这反驳全域 $\mathcal D$ 上存在统一逆 Lipschitz 常数的说法，甚至排除全域逆的一致连续性。每个有限 $k$ 仍使用全部原标记和合法边，极限只用于比较。固定增益并将所有 $\eta_j$ 同时趋于 $+\infty$，再比较相差一的共同平移，也使两矩向量同趋于零而参数距离保持 $\sqrt{m-1}$。移动紧盒可以有越来越差但仍有限的条件常数。

在 $\kappa\downarrow0$ 时，支配收敛只先给出连续延拓

$$
x_0=(1+\sum_{j=2}^m r_j)^{-1},\qquad
F_h(0,\eta)=x_0^h.
$$

当 $m\ge3$，不同的正比值向量可以有同一个和，因此这个 $F$ 丢失个别比值；$m=2$ 没有这项和的歧义。较丰富的完整时长行仍满足 $r_j=f_0(t_j)/f_0(t_1)$，所以零增益并不抹掉该行中的权重比。并且 $F_2-F_1^2$ 在零增益为零，在正增益因 $x_\theta(\Lambda)$ 非常数而严格正，故精确总体矩能区分这一边界。

正域上的光滑性不能延到这个重尾边界。对每个有限标记，$\kappa$ 方向的右差商趋向

$$
h\lambda x_0^{h+1}\sum_{j=2}^m r_jd_j.
$$

因差商非负，Fatou 引理和 $\mathbb E\Lambda=\infty$ 使 $F_h$ 在零处的右差商趋于 $+\infty$；没有有限的增益导数，更不能将该列写成零。$m=1$ 的常时长轨道则是另一情形：增益始终不可见。零权重、无限权重、改变或未知的先验及改变的制备均在本结论之外。

### 零增益附近的完整有限记录 {#ou-native-zero-record-law}

现在固定真实的正有限权重，让增益 $k=\kappa\downarrow0$；比较的零增益权重可随 $k$ 改变，但对所有独立路径共用一组。仍用上述轨道的实际 $t_j,c_j$、固定原始单位和完整先验 $p$。例如，[完整 Pell 轨道的直方图](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)给出

$$
\begin{array}{c|rrrrrrrr}
e^{-t_j}&17/18&8/9&5/6&2/3&5/9&1/2&5/18&2/9\\
c_j&4&2&4&8&4&2&8&8
\end{array}.
$$

这里的推导保留实际全部时长类，不用两时长替身。对 $z\ge0$，定义零增益行、有限指数族和它在零处的导数

$$
\pi_j=\frac{b_j}{\sum_i b_i},\qquad
f_j(z)=\frac{\pi_j e^{-d_jz}}{\sum_i\pi_i e^{-d_iz}},\qquad
\bar d=\sum_i\pi_i d_i,\qquad v_j=f_j'(0)=\pi_j(\bar d-d_j).
$$

于是 $\sum_jv_j=0$，$f(k\lambda)$ 就是原条件时长行。对固定整数 $\ell\ge1$，在字母表 $\{1,\ldots,m\}^{\ell}$ 上置

$$
G_\ell(z)=f(z)^{\otimes\ell},\qquad
P_\ell=\pi^{\otimes\ell},\qquad
Q_\ell(k)=\mathbb E_pG_\ell(k\Lambda).
$$

这就是前 $\ell$ 次完整完成的精确总体概率向量。对 $\sum_jh_j=0$ 定义乘积族切向量

$$
T_\ell(h)=\sum_{r=1}^{\ell}
\pi^{\otimes(r-1)}\otimes h\otimes\pi^{\otimes(\ell-r)},
\qquad G_\ell'(0)=T_\ell(v).
$$

[原完整先验的尾式](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)不仅给出等价，还给出可积余项：

$$
\begin{aligned}
\overline p(T):=\Pr(\Lambda>T)
&=A\frac{\log T+b_0}{T}+O\!\left(\frac{\log T}{T^2}\right),\\
A&=\frac{a}{\pi Z_a(u_0)}>0,\qquad b_0=1-\log(2\pi),\\
L&=\log(1/k),\qquad \beta=\frac A2 kL^2,\qquad \epsilon=AkL.
\end{aligned}
$$

**完整向量的两项展开。** 对每个固定 $\ell$，在任一有限维范数下都有

$$
\begin{aligned}
Q_\ell(k)&=P_\ell+\beta T_\ell(v)+\epsilon B_\ell+O(k),\\
B_\ell&=b_0G_\ell'(0)
+\int_0^1\frac{G_\ell'(z)-G_\ell'(0)}z\,dz
+\int_1^\infty\frac{G_\ell'(z)}z\,dz.
\end{aligned}
$$

所有向量积分逐坐标理解。为证明收敛和余项，取 $G_\ell$ 的一个坐标 $g$。单行归一化分母至少为 $\pi_1>0$，有限指数和直接给出：$g'$ 有界，$g'(z)-g'(0)=O(z)$ 于零附近，$g'(z)=O(e^{-d_2z})$ 于无穷远。因而 $g'$ 绝对可积。由 $g(k\lambda)-g(0)=\int_0^{k\lambda}g'(z)\,dz$，绝对积分界 $\int_0^\infty|g'(z)|\overline p(z/k)\,dz\le\int_0^\infty|g'(z)|\,dz$ 允许交换原无限和与积分，得到

$$
\mathbb E_pg(k\Lambda)-g(0)
=\int_0^\infty g'(z)\overline p(z/k)\,dz.
$$

选固定 $T_0>1$，使尾式在 $T\ge T_0$ 成立。区间 $0<z<kT_0$ 贡献 $O(k)$；尾式余项贡献的绝对值至多

$$
Ck\|g'\|_\infty\int_{T_0}^\infty\frac{\log T}{T^2}\,dT=O(k).
$$

剩余主项是 $Ak\int_{kT_0}^\infty g'(z)(L+\log z+b_0)\,dz/z$。在此积分中写 $g'(z)=g'(0)\mathbf1_{z<1}+r(z)$。常数部分的积分等于 $g'(0)(L^2/2+b_0L+O(1))$。又因 $r(z)=O(z)$ 于零附近、在 $z>1$ 指数衰减，$\int|r(z)|/z\,dz$ 和 $\int|r(z)\log z|/z\,dz$ 都有限。将其积分下端补到零，在乘上 $k$ 后的误差为 $O(k^2L)$；其余不带 $L$ 的积分是 $O(k)$。这就给出所示 $B_\ell$ 和 $O(k)$。拆分点 $z=1$ 是固定单位中的积分补偿，不改变任何谱质量。整个证明没有对无限的一阶谱矩求导。

### 精确拟合单次完成，保留联合依赖 {#ou-native-zero-residual}

令 $\mu_k=Q_1(k)$ 为精确单次完成行。每个分量严格正。任意正概率行 $q$ 都可由合法零增益权重实现：在有限个不同的 $e^{-t_j}$ 上取 $w_0(e^{-t_j})=Cq_j/c_j$，$C>0$，其他位置保持原正有限函数。此有限修改给出一份对全轨道共用的正有限权重函数；若原函数可测，修改后仍可测。故零增益比较族恰是全部 $q^{\otimes\ell}$，其中 $q_j>0$、$\sum_jq_j=1$。特别地，$q=\mu_k$ 在 $\ell=1$ 时对任意增益精确匹配，任意多个独立的单次完成路径也无法区分两者。

记 $\Delta(z)=f(z)-\pi$，并置

$$
\begin{aligned}
H_\ell(z)&=G_\ell(z)-P_\ell-T_\ell(\Delta(z)),\\
R_\ell&=\int_0^\infty\frac{H_\ell(z)}{z^2}\,dz.
\end{aligned}
$$

$H_\ell(z)=O(z^2)$ 于零附近，在无穷远有界，故该积分绝对收敛。单次展开给出 $\mu_k-\pi=\beta v+\epsilon B_1+O(k)$；乘积展开的二阶余项是 $O(\beta^2)=o(k)$。因 $H_\ell(0)=H_\ell'(0)=0$，分部积分时两端 $H_\ell(z)/z$ 均趋零，从而

$$
B_\ell-T_\ell(B_1)
=\int_0^\infty\frac{H_\ell'(z)}z\,dz
=R_\ell,\qquad
Q_\ell(k)-\mu_k^{\otimes\ell}=\epsilon R_\ell+O(k).
$$

$H_\ell$ 的总质量和每个单坐标边缘恒为零，所以 $R_\ell$ 也有这些性质。$R_1=0$；对两次完成，

$$
R_2=\int_0^\infty\frac{\Delta(z)\Delta(z)^{\mathsf T}}{z^2}\,dz,
\qquad
C_{11}:=(R_2)_{11}=\int_0^\infty\frac{(f_1(z)-\pi_1)^2}{z^2}\,dz>0.
$$

这是半正定矩阵。因 $m\ge2$ 且各权重正，$f_1(z)$ 从 $\pi_1$ 严格增加，故所示严格不等式成立。任意固定 $\ell\ge2$ 的 $R_\ell$ 都以 $R_2$ 为任意一对坐标的边缘，因而非零。特别地，现有前缀读数满足

$$
V_k:=F_2(k,\eta)-F_1(k,\eta)^2
=\operatorname{Var}_p(f_1(k\Lambda))
=\epsilon C_{11}+O(k).
$$

对每个 $k>0$，$f_1(k\lambda)$ 在无限正质量支撑上非常数，故 $V_k>0$；任一零增益乘积律的该协方差为零。这证明两次完成已足以区分零与正增益，而不是声称两次完成识别所有正参数；原 $N=2m-2$ 的识别结论保持原范围。一个孤立的标量 $F_h$ 则可由零增益行的 $q_1=F_h^{1/h}$ 匹配。

较长记录不能只保留二阶交互：展开 $(\pi+\Delta(z))^{\otimes\ell}$，$H_\ell$ 恰为所有至少两个位置放置 $\Delta(z)$、其他位置放置 $\pi$ 的张量之和。各项在除以 $z^2$ 后均可积，全部进入同一 $\epsilon$ 阶的 $R_\ell$，不能按 $k$ 的更高次幂删掉。

### 允许全部权重重新标定后的信息距离 {#ou-native-zero-profiles}

以下所有下确界遍历全部正概率行 $q$，允许 $q=q(k)$。对同一有限字母表上的正概率向量 $U,W$，约定自然对数和

$$
\begin{aligned}
D(U\|W)&=\sum_J U_J\log(U_J/W_J),\\
\chi^2(U\|W)&=\sum_J (U_J-W_J)^2/W_J,\\
H^2(U,W)&=\frac12\sum_J(\sqrt{U_J}-\sqrt{W_J})^2
=1-\sum_J\sqrt{U_JW_J}.
\end{aligned}
$$

总变差仍是 $\|U-W\|_1/2$。对固定 $\ell\ge2$，定义有限正数

$$
I_\ell=\sum_J\frac{R_\ell(J)^2}{P_\ell(J)},\qquad
c_\ell=\frac12\min_{\sum_jh_j=0}\|R_\ell-T_\ell(h)\|_1.
$$

精确的首项为

$$
\begin{aligned}
\inf_qD(Q_\ell(k)\|q^{\otimes\ell})
&=\frac{\epsilon^2}{2}I_\ell+o(\epsilon^2),\\
\inf_qD(q^{\otimes\ell}\|Q_\ell(k))
&=\frac{\epsilon^2}{2}I_\ell+o(\epsilon^2),\\
\inf_q\chi^2(Q_\ell(k)\|q^{\otimes\ell})
&=\epsilon^2I_\ell+o(\epsilon^2),\\
\inf_qH^2(Q_\ell(k),q^{\otimes\ell})
&=\frac{\epsilon^2}{8}I_\ell+o(\epsilon^2),\\
\inf_q\operatorname{TV}(Q_\ell(k),q^{\otimes\ell})
&=\epsilon c_\ell+o(\epsilon).
\end{aligned}
$$

反向 $\chi^2$ 也有同一首项。$\ell=1$ 时所有这些下确界精确为零。

**全局优化为何能局部化。** $q=\mu_k$ 已分别给出 $O(\epsilon^2)$ 的四种二次距离上界和 $O(\epsilon)$ 的总变差上界。记亲和度为 $\mathcal A(U,W)=\sum_J\sqrt{U_JW_J}$。Jensen 不等式给出 $D(U\|W)\ge-2\log\mathcal A(U,W)\ge2H^2(U,W)$；Cauchy–Schwarz 给出 $\operatorname{TV}^2\le2H^2$ 和 $\operatorname{TV}\le\sqrt{\chi^2}/2$。故对任一达到上述量级的候选，边缘化不增总变差，迫使 $\|q-\mu_k\|_1=O(\epsilon)$。这同时排除远处和单纯形边界的候选，而不是预先把未知权重限制在一个盒内。

因此只需写 $q=\mu_k+\epsilon h$，其中 $h$ 有界、和为零；有界 $h$ 的所有这些行在充分小 $k$ 时均为正。乘积的有限 Taylor 展开一致给出

$$
Q_\ell(k)-q^{\otimes\ell}
=\epsilon\{R_\ell-T_\ell(h)\}+o(\epsilon).
$$

对趋于严格正 $P_\ell$ 的两向量，各坐标的对数、平方根和倒数的 Taylor 公式分别给出差向量的二次型系数 $1/2,1/8,1$，权重均为 $1/P_\ell(J)$；余项对有界 $h$ 一致为 $o(\epsilon^2)$。这里展开的是两向量的差，不将较大的共同 $\beta$ 漂移误算为残差。Fisher 内积 $\langle U,W\rangle_{P_\ell}=\sum_JU_JW_J/P_\ell(J)$ 满足

$$
\langle R_\ell,T_\ell(h)\rangle_{P_\ell}=0,\qquad
\|T_\ell(h)\|_{P_\ell}^2=\ell\sum_jh_j^2/\pi_j.
$$

第一式逐位置等于 $\sum_j(h_j/\pi_j)$ 乘以 $R_\ell$ 的相应零边缘；第二式中的交叉项因 $\sum_jh_j=0$ 消失。故二次型的最小值是 $I_\ell>0$，在 $h=0$ 处取得。前向 KL 更有精确恒等式

$$
D(Q_\ell(k)\|q^{\otimes\ell})
=D(Q_\ell(k)\|\mu_k^{\otimes\ell})+\ell D(\mu_k\|q),
$$

所以其唯一精确最优行就是 $\mu_k$。总变差则必须单独取所示 $\ell^1$ 最小值，不能沿用 KL 的最优性。$T_\ell(h)$ 的一个单坐标边缘是 $h$，故 $\|T_\ell(h)\|_1\ge\|h\|_1$，最小化是强制有界的，有限维连续性保证取得最小值。若最小值为零，边缘化迫使 $h=0$，又会迫使 $R_\ell=0$，与两坐标边缘矛盾。因此 $c_\ell>0$。将实际近最优候选局部化、取其有界 $h$ 的收敛子列给出下界；取任一切向最小值的 $h$ 给出上界，完成全部下确界渐近的证明。

### 独立路径、置信水平与概率噪声 {#ou-native-zero-detection}

用已有的前两个最短前缀频率 $\widehat M_1,\widehat M_2$，设 $\widehat V=\widehat M_2-\widehat M_1^2$。每条路径至少保留两次完成，独立样本单位是路径。由[前述 Bernoulli 证明](#ou-native-stability-errors)及两项并集界，对 $0<\alpha<1$，令

$$
\delta_n=\sqrt{\frac{\log(4/\alpha)}{2n}},\qquad
\Pr(|\widehat V-V_k|>3\delta_n)\le\alpha.
$$

这是因为两个频率各偏差至多 $\delta_n$ 时，平方项误差至多 $2\delta_n$。以 $\widehat V>3\delta_n$ 拒绝零增益，对每一零增益权重行的第一类错误至多 $\alpha$；若实际 $V_k>6\delta_n$，第二类错误也至多 $\alpha$。充分的符号样本界是 $n>18\log(4/\alpha)/V_k^2$。常数 $C_{11}$ 是未求值的收敛模型积分，这不是仪器的认证数值样本量。

更明确地，若在看数据前声明信号下界 $s_n>0$，对备择要求 $V_k\ge s_n$，以 $\widehat V>s_n/2$ 拒绝，则两类错误各至多 $4e^{-ns_n^2/18}$。因此 $ns_n^2\to\infty$ 给出一致检测。对固定真实权重的趋零备择，$V_k\sim\epsilon C_{11}$；选择相应的预声明信号下界便得到 $n\epsilon^2\to\infty$ 的充分尺度。这不声称一个未经调节的消失显著性水平能同时适配每种未知的趋零速度。

该平方尺度也是必要的。取合法且跨路径共用的零行 $\mu_k$，一条路径的亲和度为

$$
\mathcal A_k=\mathcal A(Q_\ell(k),\mu_k^{\otimes\ell})
=1-\epsilon^2I_\ell/8+o(\epsilon^2).
$$

独立 $n$ 条路径使亲和度精确变成 $\mathcal A_k^n$。把 $U-W=(\sqrt U-\sqrt W)(\sqrt U+\sqrt W)$ 代入 Cauchy–Schwarz 可得 $\operatorname{TV}(U,W)\le\sqrt{1-\mathcal A(U,W)^2}$。简单两点检验的最小等先验平均错误是 $(1-\operatorname{TV})/2$，因为逐记录选择似然较大的一方使两类错误之和为 $\sum\min(U,W)=1-\operatorname{TV}$。故 $n\epsilon^2\to0$ 时平均错误趋于 $1/2$；$n\epsilon^2$ 有界时，$\mathcal A_k^{2n}$ 保持正下界，错误不能趋零。这一合法零增益序列已经给出整个复合零族的检测下界。共同正支撑还保证任何有限 $n$ 都没有普遍零错误证书。

若概率报告有已声明的每记录总变差误差 $\rho$，则前两个前缀各偏差至多 $\rho$，协方差偏差至多 $3\rho$。若报告路径也独立、具有这一共同报告律，以上风险界用 $\delta_n+\rho$ 替换 $\delta_n$ 即可。仅给出单条路径误差而允许跨路径报告任意相关，不足以使用独立路径集中界。若只讨论总体概率向量，记 $\Delta_k=\inf_q\operatorname{TV}(Q_\ell(k),q^{\otimes\ell})$：半径 $\rho$ 的两族报告球在 $2\rho<\Delta_k$ 时不交，在 $2\rho>\Delta_k$ 时可取某个零律与备择的中点使其相交。在充分小 $k$ 时，闭单纯形上的总变差最小值存在，且边缘下界排除边界最优行，故 $2\rho=\Delta_k$ 时也取得中点。锐首项阈值是 $\epsilon c_\ell/2$。时间误差须先满足[时长标签解码合同](#ou-native-stability-observation)，不能直接充当此概率误差。

### 增长记录与预先声明的完成预算 {#ou-native-growing-record-budget}

同一路径内多看几次，减少的是对其条件行的抽样误差；增加独立路径，才增加谱标记的独立抽取次数。现在固定原轨道、完整先验和一个未知但不随 $k\downarrow0$ 改变的真实正行 $\pi$，沿用 $f,Q_\ell,P_\ell$。预先声明整数 $n=n(k)\ge1$、共同的有限整次完成长度 $\ell=\ell(k)\ge1$ 及检验 $0\le\phi_k\le1$；$\phi_k$ 表示拒绝零增益的概率。此处 $B=n\ell$ 是完成数，原假设和备择的数据律分别为

$$
\mathsf N_q=q^{\otimes B},\qquad
\mathsf P_{k,\pi}=Q_\ell(k)^{\otimes n},\qquad
\alpha_k=\sup_{\substack{q_j>0\\\sum_jq_j=1}}\mathbb E_{\mathsf N_q}\phi_k,
\qquad \beta_{k,\pi}=\mathbb E_{\mathsf P_{k,\pi}}(1-\phi_k).
$$

同一个 $q$ 必须跨全部路径共用，但可随 $k$ 重新标定；[每个正行的合法权重实现](#ou-native-zero-residual)已经覆盖这个全局复合原假设。$\beta_{k,\pi}$ 是第二类错误，与前面展开系数 $\beta$ 区分。一致检测指 $\alpha_k,\beta_{k,\pi}\to0$：原假设风险对全部正行一致，备择功效对每一个固定真实正行逐点成立。$k$ 是看数据前声明的趋零目标尺度，不是从数据取得的未知速率适配。

**完成预算结论。** 对每个预声明、逐点有限的预算上限 $B_0(k)$，存在 $n\ell\le B_0$ 的等长设计及同一套不使用真实权重的检验，使上述两类错误对每个固定 $\pi$ 趋零，当且仅当 $kB_0(k)\to\infty$。可使 $n\ell/B_0\to1$。必要性约束每一种等长分配，充分性构造一种分配；它不保证所有满足 $kB\to\infty$ 的分配有效。下面先证明任意路径数的障碍及全长度比较界，再完成两个方向的证明。

**持久原子的精确障碍。** 令

$$
S_n=\sum_\lambda p_\lambda^n>0.
$$

在事件 $\Lambda_1=\cdots=\Lambda_n=\lambda$ 上，全部记录恰有一个合法共同行 $q_\lambda=f(k\lambda)$，事件质量为 $p_\lambda^n$。因此对任意 $k>0$、有限 $n,\ell$ 及检验，

$$
\beta_{k,\pi}\ge\sum_\lambda p_\lambda^n
\mathbb E_{q_\lambda^{\otimes B}}(1-\phi_k)
\ge(1-\alpha_k)S_n.
$$

这里逐项比较的是全实验共用一行的合法原假设，没有给不同路径配不同零行。$S_1=1$，故单条路径无论多长，其功效至多为统一原假设水平。$Q_\ell(k)$ 对每个单独乘积行的总体律分离，与从一条实现路径构造统一有效的检验是两件事：前者允许混合总体，后者受上述凸混合不等式约束。选任一原先验原子 $p_*>0$，有 $S_n\ge p_*^n$；故有界路径数不可能使两类错误同时趋零。

### 对每个有限长度一致的合法零行界 {#ou-native-all-length-hellinger}

我们直接从完整混合律证明：存在依赖固定轨道、先验和真实 $\pi$ 的有限 $C_\pi,k_\pi>0$，使

$$
H^2(Q_\ell(k),P_\ell)\le\min\{1,C_\pi k\ell\},
\qquad 0<k<k_\pi,\quad \ell\in\mathbb N,\quad\ell\ge1.
$$

比较行是合法的 $q=\pi$，无需将固定长度展开的余项视为对 $\ell$ 一致。置 $Z=k\Lambda$、$s(z)=\min(z,1)$、$D=d_m>0$。由完整尾律，可选固定 $T_0>1,C_p$，使 $\overline p(T)\le C_p\log T/T$ 对 $T\ge T_0$ 成立。Tonelli 给出

$$
a_k:=\mathbb E s(Z)=\int_0^1\overline p(z/k)\,dz
\le kT_0+C_pk\int_{kT_0}^1\frac{\log(z/k)}z\,dz
=O(kL^2).
$$

另对 $kT_0\le h\le1$，$\Pr(Z>h)\le C_pkL/h$。这些是原完整先验的有界尾积分；$\mathbb E\Lambda$ 仍为无穷。

为控制混合似然，定义

$$
\begin{aligned}
W(z)&=\sum_j\pi_je^{-d_jz},\qquad \psi(z)=\log W(z),\\
K(z,w)&=\sum_j\frac{f_j(z)f_j(w)}{\pi_j}
=\frac{W(z+w)}{W(z)W(w)}.
\end{aligned}
$$

有限和微分给出 $\psi''(z)=\operatorname{Var}_{f(z)}(d)\in[0,D^2/4]$；上界由 $(d-0)(D-d)\ge0$ 取期望再配方得到。因为 $\psi(0)=0$，两次积分给出

$$
0\le\log K(z,w)=\int_0^z\int_0^w\psi''(u+v)\,dv\,du
\le C_0zw,\qquad C_0=D^2/4.
$$

又有 $1\le K(z,w)\le R:=1/\pi_1$：$W(z+w)\le W(z)$ 且 $W(w)\ge\pi_1$。在范数 $\|a\|_\pi^2=\sum_j a_j^2/\pi_j$ 下，有限指数族的有界导数及概率行的有界性给出 $\|f(z)-\pi\|_\pi\le C s(z)$，从而

$$
0\le K(z,w)-1
=\sum_j\frac{(f_j(z)-\pi_j)(f_j(w)-\pi_j)}{\pi_j}
\le C s(z)s(w).
$$

具体而言 $f_j'=f_j(\sum_i f_id_i-d_j)$，故在 $[0,1]$ 上积分可用 $|f_j'|\le D$；在 $z\ge1$ 用概率行的有限范数界即可。所有常数均与记录长度无关。

对任一有效标记混合律 $\nu$，令 $M_\ell=\mathbb E_\nu f(Z)^{\otimes\ell}$。对有限字母表逐项展开并取两个独立的解析副本 $Z,Z'$，得到精确恒等式

$$
1+\chi^2(M_\ell\|P_\ell)
=\sum_J\frac{M_\ell(J)^2}{P_\ell(J)}
=\mathbb E_{\nu\otimes\nu}K(Z,Z')^\ell.
$$

对每个有限 $\ell$，被积函数至多为 $R^\ell$，交换期望合法；解析副本不表示路径内刷新标记。选固定 $c>0$ 使 $c\log R\le1/2$。当 $1\le\ell\le cL$ 时，用 $K^\ell-1\le\ell R^{\ell-1}(K-1)$ 得

$$
\chi^2(Q_\ell(k)\|P_\ell)
\le C\ell R^\ell a_k^2
\le C\ell k^{3/2}L^4=o(k\ell).
$$

最后的比值界对这一整段长度一致，因为 $k^{1/2}L^4\to0$。

对 $cL<\ell\le1/k$，取

$$
h=\min\left\{1,\sqrt{\frac{L}{2C_0\ell}}\right\},\qquad
\rho=\Pr(Z>h),\qquad
Q_\ell=(1-\rho)Q_{\le h}+\rho Q_{>h}.
$$

这是原混合律的精确分解。该范围内 $h/k\to\infty$ 一致，且

$$
\rho\le CkL/h
\le C\{kL+k\sqrt{\ell L}\}=O(k\ell),\qquad
\sup_{cL<\ell\le1/k}\rho=O(kL+\sqrt{kL})\to0.
$$

所以低侧条件律有正归一量 $1-\rho\ge1/2$，且 $\mathbb E[Z\mid Z\le h]\le2a_k$。若尾侧质量为零就省略它。对低侧 $z,w\le h$，有 $C_0\ell h^2\le L/2$，故上述恒等式及 $e^x-1\le xe^x$ 给出

$$
\begin{aligned}
\chi^2(Q_{\le h}\|P_\ell)
&\le C_0\ell e^{C_0\ell h^2}
\{\mathbb E[Z\mid Z\le h]\}^2\\
&\le C\ell k^{3/2}L^4=o(k\ell).
\end{aligned}
$$

平方根的凹性使 $H^2$ 对混合凸；逐坐标的 $(\sqrt a-\sqrt b)^2\le(a-b)^2/b$ 又给出 $H^2\le\chi^2/2$。因此

$$
H^2(Q_\ell,P_\ell)
\le(1-\rho)H^2(Q_{\le h},P_\ell)+\rho H^2(Q_{>h},P_\ell)
\le\tfrac12\chi^2(Q_{\le h}\|P_\ell)+\rho
\le Ck\ell.
$$

尾侧以其全部原质量 $\rho$ 入账，并未丢弃、刷新或重新制备任何标记。最后 $\ell>1/k$ 时用 $H^2\le1\le k\ell$；充分小 $k$ 有 $cL<1/k$，上述范围覆盖全部有限长度。取合并后的 $C_\pi\ge1$，并同时使用 $H^2\le1$，即得所需界。

### 预算必要性与不使用权重的实现 {#ou-native-completion-budget-proof}

**每种分配都须满足的下界。** 记刚证得的单路径距离为 $h_\ell=H^2(Q_\ell,P_\ell)$。跨路径独立性使合法共同行 $q=\pi$ 的全数据亲和度精确为 $(1-h_\ell)^n$。对任意检验，简单两点界和复合原假设的上确界给出

$$
\alpha_k+\beta_{k,\pi}
\ge1-\operatorname{TV}(Q_\ell^{\otimes n},\pi^{\otimes B})
\ge1-\sqrt{1-(1-h_\ell)^{2n}}.
$$

若 $kB\to0$，则 $1-(1-h_\ell)^n\le nh_\ell\le C_\pi kB\to0$，总变差趋零，简单两点的最优等先验平均错误趋于 $1/2$。更一般地，若某子列 $kB\le M<\infty$，取整数 $N>\max\{1,2C_\pi M\}$。$n\ge N$ 时 $h_\ell\le C_\pi M/n<1/2$，$\log(1-h_\ell)\ge-2h_\ell$，所以上式至少为 $1-\sqrt{1-e^{-4C_\pi M}}>0$。$n<N$ 时，碰撞界给出 $\alpha_k+\beta_{k,\pi}\ge S_n\ge p_*^N>0$。这覆盖所有分配，甚至允许检验知道真实行。故一致检测必有 $kB\to\infty$；若 $B\le B_0$，也必有 $kB_0\to\infty$。

**有限条件集中界。** 给定 $n,\ell,u>0$，令

$$
Y_i=\frac1\ell\sum_{r=1}^{\ell}\mathbf1_{\{\tau_{ir}=t_1\}},\qquad
\phi=\mathbf1_{\{\max_iY_i-\min_iY_i>2u\}},\qquad
e_{n,\ell,u}=2n e^{-2\ell u^2}.
$$

等号归入接受。给定任意完整标记向量，各 $Y_i$ 是 $\ell$ 个条件 IID Bernoulli 的平均；[已证明的矩母函数界](#ou-native-stability-errors)在均值 $f_1(k\Lambda_i)$ 上逐条适用。因此任意标记下

$$
\Pr\!\left(\max_i|Y_i-f_1(k\Lambda_i)|>u\mid\Lambda_1,\ldots,\Lambda_n\right)
\le e_{n,\ell,u}.
$$

此界对所有有限标记一致，平均后不变。原假设下各均值相同，故 $\alpha\le e_{n,\ell,u}$，对全部正 $q$ 一致。置 $r_a(k)=\overline p(a/k)$。$f_1$ 严格递增，因为 $f_1'(z)=f_1(z)\sum_j f_j(z)d_j>0$。若 $\delta_\pi:=f_1(2)-f_1(1)>4u$，出现一个 $k\Lambda_i\le1$ 的路径和一个 $k\Lambda_i>2$ 的路径，就在上述集中事件上迫使拒绝。独立制备给出有限功效界

$$
\beta_{k,\pi}\le e_{n,\ell,u}+(1-r_2(k))^n+r_1(k)^n.
$$

这两组标记只是完整先验内用于估计功效的事件；没有选择性制备、观测或保留。

**舍入、预算与极限。** 若 $M(k):=kB_0(k)\to\infty$，对充分小 $k$ 预先取

$$
\ell=\left\lceil L\sqrt M\right\rceil,\qquad
n=\left\lfloor B_0/\ell\right\rfloor,\qquad
u=\sqrt{\frac{\log(2n/k)}{2\ell}}.
$$

这些量只用目标 $k$、预算和实际时长标签，不使用 $\pi$、零行或已实现标记。因 $L\sqrt M\to\infty$ 及 $B_0/\ell\sim\sqrt M/(kL)\to\infty$，最终 $n\ge2$，且

$$
\begin{aligned}
\ell&\sim L\sqrt M,\qquad n\sim\frac{\sqrt M}{kL},\\
0\le B_0-n\ell&<\ell,\qquad \frac{n\ell}{B_0}\to1,\\
\log n&=L+\tfrac12\log M-\log L+o(1),\qquad
u^2=O\!\left(\frac{L+\log M}{L\sqrt M}\right)\to0.
\end{aligned}
$$

最后由 $M^{-1/2}\to0$、$\log M/\sqrt M\to0$ 得到，不需要对预算的增长速度另加限制。集中项精确为 $e_{n,\ell,u}=k$。完整尾律对固定 $a>0$ 给出 $r_a(k)\sim(A/a)kL$，所以 $nr_2(k)\sim(A/2)\sqrt M\to\infty$，$r_1(k)\to0$。对每个固定正 $\pi$，$\delta_\pi>0$，最终满足严格功效条件，且

$$
\alpha_k\le k\to0,\qquad
\beta_{k,\pi}\le k+e^{-nr_2(k)}+r_1(k)^n\to0.
$$

这完成预算等价。固定 $\ell\ge2$ 的原结论仍要求 $Bk^2L^2\to\infty$；允许增长长度后，存在性门槛是 $kB_0\to\infty$。例如 $B_0=(\log L)^2/k$ 时，上述设计的 $\ell\sim L\log L$、$n\sim\log L/(kL)$ 可行，而 $B_0k^2L^2\to0$，每个固定长度设计在同预算下都趋于简单比较不可分辨。

### 固定路径数的长度边界 {#ou-native-fixed-path-collisions}

碰撞下界还说明，花费任意多完成数于固定条数路径不能实现一致检测。它在何种长度下可达到？固定 $n$ 和真实正 $\pi$。若 $\ell k^2\to\infty$，在同一极差检验中取 $u=k(\ell k^2)^{-1/4}$；此时 $u/k\to0$，$\ell u^2=\sqrt{\ell k^2}\to\infty$，统一原假设水平趋零。对每个固定、不全相等的有限标记向量，有限指数族在零处的导数给出

$$
\max_i f_1(k\lambda_i)-\min_i f_1(k\lambda_i)
=kv_1(\max_i\lambda_i-\min_i\lambda_i)+o(k),\qquad
v_1=\pi_1\bar d>0.
$$

故该向量下的条件功效趋一；全相等的向量是合法零行，条件拒绝概率至多 $e_{n,\ell,u}\to0$。这些条件概率均在 $[0,1]$ 内，对完整可数先验 $p^{\otimes n}$ 用支配收敛，得 $\beta_{k,\pi}\to S_n$。无需全谱的最小零点间隔或有限谱矩；$n=1$ 时正确返回 $S_1=1$。

另一侧可用同一似然核给出完整短证。给定固定标记向量 $\boldsymbol\lambda$，令 $\mathcal L_{k,\boldsymbol\lambda}$ 为条件全记录相对合法零律 $\pi^{\otimes B}$ 的似然比，则

$$
\mathbb E_{\pi^{\otimes B}}\mathcal L_{k,\boldsymbol\lambda}^2
=\prod_{i=1}^n K(k\lambda_i,k\lambda_i)^\ell
\le\exp\!\left(C_0\ell k^2\sum_i\lambda_i^2\right).
$$

若 $\ell k^2\to0$，每个固定向量下此二阶矩趋一，$\operatorname{TV}\le\sqrt{\mathbb E\mathcal L^2-1}/2$ 给出条件总变差趋零。混合的总变差至多条件总变差的平均；以一为控制对 $p^{\otimes n}$ 用支配收敛，得 $\operatorname{TV}(\mathsf P_{k,\pi},\pi^{\otimes B})\to0$。若仅有 $\ell k^2\le M<\infty$，对每个固定向量，Cauchy–Schwarz 则给出

$$
\mathbb E[\phi_k\mid\boldsymbol\lambda]
\le\exp\!\left(\tfrac12 C_0M\sum_i\lambda_i^2\right)\sqrt{\alpha_k}\to0
\quad\text{当 }\alpha_k\to0.
$$

这里随机化检验也满足 $\mathbb E_{\pi^{\otimes B}}\phi_k^2\le\mathbb E_{\pi^{\otimes B}}\phi_k\le\alpha_k$。条件功效仍以一控制，故完整混合的功效也趋零，即 $\beta_{k,\pi}\to1$。这是固定 $n$、有界 $\ell k^2$ 下对该合法零律的单向相邻性（contiguity）结论；没有求出正临界尺度上的固定水平风险曲线。碰撞下界所允许的非平凡消失水平功效在 $\ell k^2\to\infty$ 时达到。

### 两个正增益之间也不存在趋零一致的联合逆界 {#ou-native-zero-inverse}

这个结论不需要把一个比较参数放在定义域外。保持真实 $\eta_j=\log(\pi_j/\pi_1)$，定义 $\eta_j^0(k)=\log(\mu_{k,j}/\mu_{k,1})$，比较

$$
\theta_k=(k,\eta),\qquad \theta_k'=(k^2,\eta^0(k)).
$$

单次展开和对数的有限 Taylor 公式给出

$$
\eta_j^0(k)-\eta_j=-\beta d_j+O(\epsilon),\qquad
\|\theta_k-\theta_k'\|_2\sim\beta\|(d_2,\ldots,d_m)\|_2.
$$

此处 $v_j/\pi_j-v_1/\pi_1=-d_j$，$\beta^2=o(k)$，$k=o(\beta)$。两行始终处于同一正内点邻域。还须控制第二个正增益相对其零行的变化。记 $f_{q,j}(z)=q_je^{-d_jz}/\sum_iq_ie^{-d_iz}$。由 $f_{q,j}'=f_{q,j}(\sum_i f_{q,i}d_i-d_j)$，有 $\|f_q'\|_1\le2d_m$，乘积导数的 $\ell^1$ 范数至多 $2\ell d_m$。积分此界，并用两概率向量距离至多二，得 $\|f_q(z)^{\otimes\ell}-q^{\otimes\ell}\|_1\le C\min(z,1)$，可取 $C=2\max\{\ell d_m,1\}$，对所有正行 $q$ 一致。用尾积分恒等式，

$$
\mathbb E_p\min(k^2\Lambda,1)
=k^2\int_0^{1/k^2}\overline p(T)\,dT=O(k^2L^2)=o(k).
$$

因此第二个正增益记录律为 $\mu_k^{\otimes\ell}+O(k^2L^2)$；两正参数记录律之差为 $\epsilon R_\ell+O(k)$。对固定 $\ell\ge2$，其任一固定概率向量范数为 $\Theta(kL)$，而参数距离是 $\Theta(kL^2)$。参数距离与记录距离之比按 $L$ 发散。现有 $N$ 维前缀向量也保留这一阻碍：第一分量之差是 $o(\epsilon)$，第二分量之差是 $\epsilon C_{11}+O(k)$，其他有限个分量均为 $O(\epsilon)$。所以即使权重留在正内点邻域，$L_B$ 也不能对趋零的增益下界一致有界。每个固定正紧盒的证明仍完整有效；这里研究的是增益与未知权重的联合反演，不是已知权重条件下的增益单参数阻碍。

### 完整记录、制备方式与边界 {#ou-native-zero-record-contract}

统计比较没有改变原生动力学。从已知起点递归跟随一个合法地址词 $\boldsymbol\alpha$，设其时长类词为 $J=(j_1,\ldots,j_\ell)$。每步该类有 $c_{j_h}$ 个地址，故精确地址似然为

$$
\Pr_{k,w}(\boldsymbol\alpha)
=\frac{Q_\ell(k)(J)}{\prod_{h=1}^{\ell}c_{j_h}}.
$$

每个类词恰有 $\prod_hc_{j_h}$ 个兼容地址词。给定类词，逐步在实际当前状态的该类地址中均匀选择，得到一个与参数无关的重建核；反过来地址词确定类词。按这些有限纤维求和，所有上述距离在两种记录之间精确相等，故其权重下确界也相等。这是每个有限 $\ell$ 的精确恒等式，因而也适用于每个预声明的 $\ell(k)$ 以及 $n$ 条路径的乘积。对完整地址检验先按该核条件平均，得到同风险的时长词检验；故预算下界约束全部原记录，上界检验则直接从这些记录读出时长。[完整射线及精确跳跃时刻](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)既是地址记录的函数，又恢复时长词，同样保留这些距离与风险。端点稀疏读出、隐藏完成或未知噪声解码则可能丢失信号。

主要公式始终从普通指令历元制备，固定完成次数后停止。为与[既有平稳／Palm 制备](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)比较，记 $m_t(z)=\sum_jt_jf_j(z)$、$\bar m_k=\mathbb E_pm_t(k\Lambda)$。以 $p$ 为历元 Palm 标记律的平稳悬挂，在随机时间截面的标记律是 $p_\lambda m_t(k\lambda)/\bar m_k$；若从时间分量混合的标记律 $p$ 出发再汇集事件，其历元标记律反而正比于 $p_\lambda/m_t(k\lambda)$。包含截面的指令还按时长加权，且有隐藏年龄；其剩余时长不是一个完整的 $t_j$。这些均值时长倾斜和初始剩余段要求各自的似然，不能沿用上面的普通历元系数。

在精确零增益处，完整时长行仍识别权重比，前缀摘要则保留前述 $m\ge3$ 的和歧义。$\ell=1$ 时 $q=\mu_k$ 精确匹配任意 $n$ 条路径；常时长 $m=1$ 时 $v=R_\ell=0$，任意增益和记录长度均不可见。非例外轨道的正权重与完整先验使每个固定 $\ell\ge2$ 的系数严格正。那些展开和权重优化渐近固定 $\ell$；增长长度的预算结论使用另证的全长度界，不替换其余项。每个有限 $n,\ell$ 的时长词字母表有限，全部词在每个正零行及备择下概率严格正，故仍无普遍零错误的有限证书。

备择功效不能对全部正权重一致。对任何逐点有限的 $B(k)$，取合法正行 $\pi(k)$，使 $B(k)(1-\pi_1(k))\to0$，其余坐标保持正。因 $f_1(z)\ge\pi_1$，备择和合法共用零行 $q=\pi$ 对全体 $B$ 次均为最短时长这一词的概率都至少为 $\pi_1^B$，所以

$$
\operatorname{TV}(\mathsf P_{k,\pi(k)},\pi(k)^{\otimes B})
\le1-\pi_1(k)^B\le B(1-\pi_1(k))\to0.
$$

重建核把同一障碍传给完整原记录；每个有限参数仍保留全部合法地址。这不与固定真实权重的逐点预算结论冲突。所有设计中，实际累积字面时长还逐路径满足

$$
t_1B\le\sum_{i=1}^n\sum_{r=1}^{\ell}\tau_{ir}\le t_mB.
$$

因此在这个固定轨道及单位中，完成成本和累积原始时长相差固定因子；这不是并行路径的墙钟时间，也未给制备或仪器赋予成本。零或无限权重、改变或未知的先验、标记刷新和选择性保留不满足本实验；预算定理的设计类是预声明的共同整次长度，不涉及不等长、适应分配或数据依赖停止的最优性。最优常数、正临界尺度的风险曲线与实际仪器误差预算仍未确定。

这些结果依赖原核和完整谱概率律。经典 RH 给出所用零点的临界线位置；静态 Omega、Hopf 或 Gram 恒等式并不给出抽样、持久性或物理增益。从极小圆弧体到这些路径的保域、保连接及保时钟识别，以及物理制备与校准，仍须各自的论证或观测；此处的书面渐近和风险界不是完整统一或数值条件证书。

### 在同一零点上比较两个原生标架 {#ou-native-prime-paired-noncoincidence}

对 XYZ 和 XYX 使用同一个正零点纵坐标。固定互异素数，取空间角 $a=\gamma\log p_1$、$b=\gamma\log p_2$、$c=\gamma\log p_3$。四次读数 $J_4(R)=\sum_{r,s}R_{rs}^4$ 在原生双侧作用下不变。令 $s=\sin b$、$t=\cos b$ 及 $s_u=\sin(2u)$、$c_u=\cos(2u)$，则逐点差为

$$
F=J_4(R_{XYZ})-J_4(R_{XYX})=(t-s)s_as_c\big[(2+st)c_ac_c-\tfrac74(t+s)s_as_c\big].
$$

两个日程的混合二阶子块经列变号和重排后均为 $R_2(a)\operatorname{diag}(1,z)R_2(c)$，其中 $R_2$ 表示平面旋转，$z$ 分别取 $s,t$。记 $P_u=\sin^2u\cos^2u$、$Q_u=1-2P_u$，子块四次和为 $Q_aQ_c(1+z^4)+24P_aP_cz^2-(\sin(4a)\sin(4c)/4)(z+z^3)$。其余五项的四次和分别为 $t^4(Q_a+Q_c)+s^4$、$s^4(Q_a+Q_c)+t^4$。相减得到因式分解。[首阶算术修正](appendix-a-native-haar-moment-denominators.md#ou-native-frame-prime-order)

**精确重合条件。** 对任意正实数 $\gamma$ 和互异素数，两个标架属于同一原生轨道当且仅当 $c=\gamma\log p_3\in(\pi/2)\mathbb Z$。原生空间旋转的坐标置换为偶置换，三个符号的乘积为 $+1$。它们保持积和式，其差分解为

$$
\operatorname{per}(R_{XYZ})-\operatorname{per}(R_{XYX})=\tfrac12s_as_c(t+s)(2-3st).
$$

展开积和式得到 $\tfrac12s_as_c(3t^3-3t^2s-t+2s)$，再用 $s^2+t^2=1$ 即得上式。末项 $2-3st$ 严格为正。若轨道相同且 $s_as_c\ne0$，则 $t+s=0$。第四读数方程此时要求 $c_ac_c=0$，使两个不同的素数角同为 $\pi$ 的有理倍数。这与两素数对数之比为无理数矛盾。

若 $s_a=0$，共同的首转动正规化原生空间群，因而可通过共轭左作用消去。由同一无理性，$b,c$ 的正弦与余弦均非零，故剩余两个矩阵的唯一零项分别位于第二行第三列与第二行第一列。固定第二行的偶置换只能是恒等。将第三列移到第一列要求首行两项满足 $|s|=|t|$，这会使 $a,b$ 同为 $\pi$ 的有理倍数。故只剩 $s_c=0$。此时两个末转动都是底层置换奇偶性相同的正定向带符号置换，其商是原生作用，故完整标架右等价。旋子提升的中心符号也是原生作用。

该精确条件给出实际零点上 $O(1/\log T)$ 的重合比例。这里使用冻结的临界线定理，将 Landau 和中的 $x^\rho$ 写成 $\sqrt{x}x^{i\gamma}$。在角度 $4c$ 使用非负 Fejér 核，次数 $M=\lfloor\log T/(32\log p_3)\rfloor$，均值为一且在零点的值为 $M+1$。对 $c$ 的模态次数至多为 $4M$，由单素数 Landau 界得实际均值 $O(1)$，故 $4c=0$ 的原子质量至多为 $O(1/(M+1))$。 [临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [精确因式分解](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-prime-paired-noncoincidence.py)

角环面归一化 Haar 测度满足 $m\{|F|\le\epsilon\}=O(\epsilon(1+\log(1/\epsilon))^2)$。固定 $b,c$，括号可写作 $r\sin(2a+\phi)$，其中 $r\sin\phi=(2+st)c_c$。由 $|\sin\phi|\le |\sin(2a)|+|\sin(2a+\phi)|$，在分母非零时，$a$ 的条件测度至多为 $C\min(1,\epsilon/(|t-s|\,|s_c c_c|))$。两个分母因子有简单零点且对应独立角度。任一因子不超过 $\epsilon$ 的区域测度为 $O(\epsilon)$，其余区域对两个截断倒数积分，各得一个对数因子。在 $a=c=0$、$b=\pi/4$ 附近，三个外部因子分别简单为零，括号远离零，因此局部下界也达到这个阶。

以临界线定理为输入，对含重数且包含右端点的实际零点截断 $(0,T]$ 使用素数相位律。取 $M=\lfloor(\log T)/(8\sum_j\log p_j)\rfloor$，在 $|k|_\infty\le M$ 上，傅里叶系数与含素数幂修正的有界密度系数之差为 $O(T^{-3/4})$。带宽 $M$ 的 Fejér 核乘积在半径 $1/M$ 的立方窗中有固定正质量。将 $1_{\{|F|\le\epsilon+C/M\}}$ 与该核卷积并乘固定常数，即逐点控制 $1_{\{|F|\le\epsilon\}}$。系数误差相加为 $O(M^3T^{-3/4})$。所得容差界的阶为 $(\epsilon+1/\log T)(1+\log(1/(\epsilon+1/\log T)))^2$。[Landau 尖截断](appendix-c.md#尖截断的陆道和)

### 配对原生轨道距离的锐容差 {#ou-native-prime-paired-orbit-tolerance}

沿用同一零点产生的两个标架 $AR_k(c),AR_i(c)$，其中 $A=R_i(a)R_j(b)$。令 $d_{\rm nat}$ 为对第一个标架施加原生左、右作用 $U,V$ 后的最小转角距离。在均匀角环面上有

$$
m\{d_{\rm nat}<\varepsilon\}=\frac{2\sqrt2}{\pi}\varepsilon+
\frac{\sqrt2}{\pi^2}\varepsilon^2\log(1/\varepsilon)+o(\varepsilon^2\log(1/\varepsilon)).
$$

当 $U=I$ 时，距离等于 $Q(c)=R_k(-c)R_i(c)$ 到原生空间旋转群的距离。记 $x=\cos(c/2)$、$y=\sin(c/2)$。它的提升 $(x^2,xy,-y^2,-xy)$ 恰在四个四分之一转剩余类 $c_0$ 上为 Hurwitz 单位，且四个 $Q(c_0)$ 互异。当 $\varepsilon$ 充分小时，由紧性和群的离散性，只需在四个邻域中分别计算到 $Q(c_0)$ 的距离。相对标架共轭于 $R_k(-\delta)R_i(\delta)$，其中 $\delta=c-c_0$，转角为 $2\arccos(\cos^2(\delta/2))=\sqrt2|\delta|+O(|\delta|^3)$。四个区间的半宽都是 $\varepsilon/\sqrt2+O(\varepsilon^3)$，得到上述首阶系数。

固定 $U\ne I,V$，比较 $A^{-1}UA$ 与 $R_i(c)V^{-1}R_k(-c)$。若 $w$ 是 $V^{-1}$ 的 Hurwitz 提升，第二个四元数的实部为

$$
h(c)=\tfrac12(w_0+w_2)+\tfrac12(w_0-w_2)\cos c+\tfrac12(w_3-w_1)\sin c.
$$

转角距离小于 $\varepsilon$ 时，四元数可选符号使欧氏距离为 $O(\varepsilon)$。于是 $h(c)$ 距 $U$ 的提升实部或其相反数至多 $O(\varepsilon)$。第一个四元数的单位虚方向 $W=R_j(-b)R_i(-a)v$ 也必须落入第二个单位虚方向或其相反方向附近、半径 $O(\varepsilon)$ 的球冠。这里 $v$ 是 $U$ 提升的转轴，其虚部范数至少为 $\sqrt3/2$。

对非常数 $h$ 的正则水平，实部条件对 $c$ 的测度代价为 $O(\varepsilon)$。固定 $c$ 后，球冠对 $(a,b)$ 的代价为 $O(\varepsilon)$。若 $v$ 不平行于 $i$，固定 $b$ 的 $a$ 轨迹是固定正半径的圆。若 $v$ 平行于 $i$，$b$ 轨迹是大圆。两种情形中落入球冠的参数长度均由其直径乘固定常数控制，合计为 $O(\varepsilon^2)$。

若 $h$ 为常数，则 $w_0=w_2$、$w_3=w_1$，故 $w$ 与 $U$ 的提升都是半单位。目标轴的 $j$ 分量恒为 $\pm1/\sqrt3$。这是第一个转轴的 $j$ 分量的正则水平，后者随 $a$ 作振幅 $\sqrt{2/3}$ 的正弦变化。所以投影对 $a$ 的代价为 $O(\varepsilon)$，而半径至少为 $1/\sqrt3$ 的 $b$ 轨迹给出 $O(\varepsilon)$。对于 $U$ 的半单位提升，若实部水平发生相切，$j$ 投影的 $a$ 代价可能达到 $O(\sqrt\varepsilon)$。$b$ 代价仍为 $O(\varepsilon)$，实部相切给出 $c$ 代价 $O(\sqrt\varepsilon)$。这些情形也给出 $O(\varepsilon^2)$。

若 $U$ 的提升是半转，剩下的相切水平为 $h=0$。此时 $h$ 非常数且 $w_0w_2=(w_3-w_1)^2/4$。由 Hurwitz 单位表，$w=\pm1$、$w=\pm j$，或 $w$ 为满足 $w_0=w_2$、$w_1=-w_3$ 的半单位。实部在四分之一转 $c_0$ 处为零。当 $\delta=c-c_0$ 较小时，目标轴距 $\pm j$ 的横向距离与 $|\delta|$ 同阶。前两种情形的 $i,k$ 分量互为相反数且正比于 $\sin c$，半单位情形为 $\pm w_1\cos c$。实部条件给出 $|\delta|\ll\sqrt\varepsilon$。若 $U$ 绕 $i$，其共轭轴的 $j$ 分量为零，无法进入球冠。若 $U$ 绕 $j$ 或 $k$，关于 $j$ 的极角在 $[0,\pi]$ 上均匀，而给定极角时方位角由 $b$ 给出均匀分布。球冠的极角代价为 $O(\varepsilon)$，方位角代价为 $O(\min(1,\varepsilon/|\delta|))$。对 $\delta$ 积分得到 $O(\varepsilon^2\log(1/\varepsilon))$。

每个四分之一转 $c_0$ 恰有一个这样的 $V$。忽略共同符号，在 $c_0=0,\pi$ 时它的逆提升分别为 $j,1$，另外两处是上述满足 $w_1\sin c_0=w_0$ 的半单位。绕 $j,k$ 的左半转分别要求 $|\cos a|$ 或 $|\sin a|$ 接近一，因此在极点附近的 $a$ 区间互不相交。八项可直接相加。目标轴距极点的极角为 $\alpha=|\delta|/\sqrt2+O(|\delta|^3)$。固定 $0<\eta<1/4$，在 $\varepsilon^{1-\eta}\le|\delta|\le\varepsilon^{1/2+\eta}$ 上，实部为 $o(\varepsilon)$。由四元数转角条件，两个球冠的角半径均为 $(1+o(1))\varepsilon/2$。因极角与方位角均匀，球冠内相对球面面积的密度为 $(1+o(1))/(2\pi^2\sin\alpha)$，故两球冠的条件概率合计为 $(1+o(1))\varepsilon^2/(4\pi\alpha)$。用密度 $1/(2\pi)$ 对各 $c_0$ 两侧积分并汇总八项，得到二阶主项的 $1-4\eta$ 倍及更低阶误差。这一范围位于四个恒等左作用区间之外。球冠上界给出略去部分的估计 $O(\eta\varepsilon^2\log(1/\varepsilon)+\varepsilon^2)$。令 $\eta$ 趋于零即得二阶系数。恒等左作用的排除阈值乘任意固定正倍数也适用。

转到含重数的实际正零点时，沿用 $M\asymp\log T$ 的精确截断 Landau 频率盒。固定作用的距离对角变量满足 Lipschitz 界。对扩大到 $\varepsilon+C/M$ 的事件取 Fejér 上界，非恒等左作用的贡献为 $O((\varepsilon+1/M)^2\log(2/(\varepsilon+1/M)))$。各系数由扩大事件的体积乘常数控制，低频误差总和至多为该体积的 $O(M^3T^{-3/4})$ 倍。对 $U=I$ 的四个区间，用一维三角多项式上下界，体积误差为 $O(1/M)$，素数幂密度修正为 $O((\varepsilon+1/M)/\log T)$。因此当 $\varepsilon\to0$ 且 $\varepsilon\log T\to\infty$ 时，实际比例渐近于 $(2\sqrt2/\pi)\varepsilon$。同一估计在更小容差下给出一致上界 $O(\varepsilon+1/\log T)$。

当 $\varepsilon^2\log(1/\varepsilon)\log T\to\infty$ 时，二阶系数也能传递到实际零点。此时恒等左作用的区间误差 $O(1/\log T)$ 低于二阶项。额外事件有两个 Lipschitz 条件，非恒等左作用距离小于 $\varepsilon$、恒等左作用距离至少为 $\varepsilon$。令 $h=\varepsilon(\log T)^{-1/4}$，将两个边界向外或向内移 $Ch$，再分别用支撑半径为 $h$ 的光滑非负概率核卷积所得的示性函数。两个上下界有同样的二阶均值。若 $E$ 是对应的卷积前事件，傅里叶系数为 $O_A(m(E)(1+h|k|)^{-A})$。Landau 盒内误差为 $o(m(E))$，盒外误差至多为 $O_A(m(E)h^{-3}(hM)^{3-A})$。尺度条件最终给出 $\varepsilon>(\log T)^{-3/5}$，取充分大的固定 $A$ 可使盒外误差为 $o(m(E))$。

### 观察者商上只读取中间素数的观测量 {#ou-native-prime-middle-normalizer}

沿用[同一零点上的 XYZ 和 XYX 配对](#ou-native-prime-paired-noncoincidence)、三个互异的固定素数、解析重数及截止区间 $(0,T]$。对转动矩阵 $R$ 记 $P(R)=\operatorname{per}(R)$、$J_4(R)=\sum_{r,s}R_{rs}^4$，定义

$$
M(R)=512\left(P(R)^2-\frac5{14}J_4(R)+\frac{109}{224}\right).
$$

该读数在旋子双侧 Hurwitz 作用的整个正交正规化子下不变。保定向正规化子的两个 Spin 因子属于二元八面体群，因为共轭须保持由 Hurwitz 群四阶元素指定的三条虚坐标轴。两个因子在转动矩阵上分别施加左、右正定向带符号置换。该置换保持 $J_4$，至多改变恒积的符号。四元数共轭给出反定向部分，并把转动矩阵转置。

对 XYZ 置 $\sigma=-1$，对 XYX 置 $\sigma=+1$。角环面的归一化 Haar 测度下，$M$ 的均值为零，$a,c$ 的边际投影恒为零，$b$ 的投影为

$$
24\cos(4b)+\sigma\bigl(15\cos(2b)+9\cos(6b)\bigr).
$$

具体地，$P^2$ 的 Haar 均值为 $49/256$，中心化后的两端投影均为 $(15/256)\cos(4t)$，中间投影为 $(47/256)\cos(4b)+\sigma[(55/512)\cos(2b)+(9/512)\cos(6b)]$。这些系数来自六次式 $P=e_1^3-8e_1 e_2+48e_3$，其中 $e_\ell$ 是四个旋子坐标平方的初等对称多项式。取半角变量 $X=A,B,C$，轴 $v$ 的提升分子写作 $(X^2+1)-iv(X^2-1)$、分母为 $2X$，系数中的 $i$ 为复数单位。按 Hamilton 法则相乘三个分子四元数，再代入六次式的平方。以 $8^{12}(ABC)^{12}$ 为分母，常数项分子为 $13153337344$。读取频率 $m$ 时，将所选变量的指数置为 $12+2m$，其余两项为 $12$。两个外轴唯一的正频率为 $m=4$，分子均为 $2013265920$。中间轴 $m=2,4,6$ 的分子依次为 $\sigma\,3690987520$、$6308233216$ 与 $\sigma\,603979776$。负频率的分子与之相同。已有 $J_4$ 的均值为 $243/128$，中心化后的两端投影为 $(21/128)\cos(4t)$，中间投影为 $(49/128)\cos(4b)+\sigma(7/32)\cos(2b)$。[四次幂投影](appendix-a-native-haar-moment-denominators.md#ou-native-frame-prime-order)

记 $a_T=T/(2\pi N(T))$。由冻结的临界线输入及锐截止 Landau 盒，

$$
\mathbb E_T M
=-a_T\log(p_2)\left[\frac{24}{p_2^2}+
                 \sigma\left(\frac{15}{p_2}+\frac9{p_2^3}\right)\right]
  +O(T^{-3/4}).
$$

所用频率固定，混合 Fourier 系数的首个算术项为零。对 XYZ，括号为 $-3(5p_2-3)(p_2-1)/p_2^3<0$，对 XYX 则为正。故充分大的 $T$ 下，两条路线的实际均值异号，并且首项系数仅依赖 $p_2$。取原生观察者商后，两条配对路线仍有算术差异。[锐高度截止 Landau 输入](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)
