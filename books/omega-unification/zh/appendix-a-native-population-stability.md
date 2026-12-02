# G.8.2 原生总体校准的稳定性

`ARGUED` [有限总体识别论证](appendix-a-hopf-fiber-clocks.md#ou-native-finite-population-calibration)已经说明，最短时长的前 $2m-2$ 个前缀概率能同时确定正增益和轨道内的相对权重。这些概率有小误差时，参数会偏离多少？在任一预先声明的正参数紧盒上，逆映射满足统一 Lipschitz 界。下面证明全正域上的光滑性和处处满列秩，再用近、远两类割线建立紧盒逆界，并将它传到原路径的有限时域概率预测。逆常数的存在性有完整证明；其数值尚未确定。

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

这组推导将原总体识别推进到紧盒内的参数与预测误差控制。它依赖既定几何、完整谱律和原核；从极小圆弧体到这些路径的保域、保连接及保时钟识别，以及物理制备与校准，仍须由各自的论证或观测建立。这里没有给出数值条件证书、有限时刻渐近余项或完整统一的证明。
