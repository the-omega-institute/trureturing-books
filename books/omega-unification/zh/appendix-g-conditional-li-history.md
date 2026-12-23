# 条件李评分与复用记忆

校准随历史改变、装置被重复使用时，什么条件可以替代完整批次的独立性？对[有限李系数估计](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)的同一个评分，只要在每个实际可达历史上校准其条件均值，就有有限确定时域的 RMS 与置信保证。误差分为可预测漂移与鞅噪声；后来的漂移可以依赖先前噪声，因此一般情形保留两者的交叉项。另一条充分路线是对一个完整指定的理想过程证明联合记忆返回，再以全时域累积距离转移风险。单批边缘正确和参考边缘不变均不足以提供这些条件。

具体地，固定评分的端点为 $c\pm R$，原生增益为 $g>0$，令 $K\ge1$ 为确定的有限批数。若实际条件均值满足 $|\mathbb E[X_k\mid\mathcal F_{k-1}]/g-\lambda_n|\le\mathfrak b_k$，且 $K^{-1}\sum_k\mathfrak b_k\le\mathfrak b_*$ 几乎处处，则 $\widehat\lambda_K=(gK)^{-1}\sum_kX_k$ 满足

$$
\begin{aligned}
\operatorname{RMS}(\widehat\lambda_K-\lambda_n)
&\le\mathfrak b_*+\frac R{g\sqrt K},\\
\Pr\!\left\{|\widehat\lambda_K-\lambda_n|>
\mathfrak b_*+\frac Rg\sqrt{\frac{2\log(2/\alpha)}K}\right\}
&\le\alpha,\qquad 0<\alpha<1.
\end{aligned}
$$

下面从原抽样律和实际辨路实验导出 $\mathfrak b_k$，证明这两个界及充分批数，并保留独立同分布（iid）完整批次的更强公式。有限原生例子分别展示持续参考的方差地板、每批新鲜配置位下的 iid 恢复，以及实际条件预算下不能删去的自适应交叉项。

本页的统计结论和反例是 `ARGUED` 书面推导。算术输入沿用[有限 Fejér 估计器所引的经典 RH 冻结声明](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator)；制备、实际条件校准、原生接口、参考过程及其费用均须各自满足明确的 `MODEL` 合同。这里没有实例化物理装置。相位生产的数学与来源继续由[固定指令环的相位制备](appendix-g-fixed-loop-phase-production.md)给出。

## 原条目、原生读数与不变评分

<a id="conditional-li-score"></a>

固定 $n\ge1,b>0,t\ge2$。每个带符号解析零点条目有独立标签 $o$，重数不合并。沿用原律、已知归一化常数及实李约定：

$$
\begin{aligned}
\rho_o&=\tfrac12+i\gamma_o,\quad \gamma_o\ne0,\quad
p_o=\frac A{b^2+\gamma_o^2},\quad A=\frac b{Z_b(0)}>0,\quad \sum_op_o=1,\\
Z_b(0)&=\sum_o\frac b{b^2+\gamma_o^2},\quad
\theta_o=2\arctan\frac1{2\gamma_o},\quad C_j(o)=\cos(j\theta_o),\\
d_n(o)&=1-C_n(o),\qquad \lambda_n=\sum_od_n(o).
\end{aligned}
\tag{1}
$$

正负共轭条目及每个重数都参与最后的实和。取 $\delta=b^2-1/4$，并记

$$
\begin{aligned}
a_0&=n+2\delta>0,\quad a_j=2(n-j)\ (1\le j<n),\quad a_n=-2\delta,\\
I_n&=\{1\le j\le n:a_j\ne0\},\quad
S_n=\sum_{I_n}|a_j|=n(n-1)+2|\delta|,\quad L_n=\sum_{I_n}j|a_j|.
\end{aligned}
\tag{2}
$$

先设 $I_n\ne\varnothing$，空集在末节处理。[有限 Fejér 证明](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator)从 $d_n=d_1|\sum_{r=0}^{n-1}e^{ir\theta_o}|^2$ 出发：双重和中零差出现 $n$ 次，$\pm j$ 各出现 $n-j$ 次，再乘 $b^2+\gamma_o^2=(\gamma_o^2+1/4)+\delta$，得到

$$
\frac{d_n(o)}{p_o}=\frac{a_0+\sum_{I_n}a_jC_j(o)}{2A}.
\tag{3}
$$

因此

$$
0\le d_n(o)\le p_o\frac{a_0+S_n}{2A}.
\tag{4}
$$

归一化直接保证实李和收敛；对有界有限谐波求原律平均得

$$
\lambda_n=\frac{a_0+\sum_{I_n}a_j\mathbb E_p C_j(O)}{2A},\qquad
\left|\lambda_n-\frac{a_0}{2A}\right|\le\frac{S_n}{2A}.
\tag{5}
$$

原生增益保持为

$$
g=g_t=\begin{cases}
\tfrac14\sqrt{1-2^{1-t}},&t\text{ 为奇数},\\
\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ 为偶数},
\end{cases}
\qquad 0<g<\tfrac14,\quad g_2=\tfrac18.
\tag{6}
$$

其[固定探测器证明](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator)取轴态投影 $P_a$、$\sigma_0=(P_y+P_z)/4$、$\sigma_1=(P_x+P_y)/4$ 及 $D_t=\sigma_0-\sigma_1$。两组轴态重叠矩阵为 $2^{-t/2}\left(\begin{smallmatrix}1&1\\1&(-1)^t\end{smallmatrix}\right)$，主角平面上的投影差本征值为 $\pm\sqrt{1-s^2}$，故 $\|D_t\|_1=4g$。取 $Q_t=\operatorname{sgn}D_t$，核上为零，效应 $M=(I+Q_t)/2$ 在核上公平猜测。均值为 $s$ 的切向符号给两路 $\tau_{0,1}=(\sigma_0+\sigma_1)/2\pm sD_t/2$，所以

$$
q(s)=\tfrac12[\operatorname{Tr}(M\tau_0)+\operatorname{Tr}((I-M)\tau_1)]
=\tfrac12+gs.
\tag{7}
$$

一次符号选择供全部 $t$ 份探针共享同一切向，一枚新鲜独立均匀八卦旋子也由整批共享，两路线先验各半。探测器不接收 $O,J$、相位副本、符号、计数、选择记录或路线真值。猜测后才用保留真值形成 $U\in\{0,1\}$，再用保留 $J$ 评分，每次运行均保留；丢弃路线真值便不能形成这个正确性位。

固定已知标称表 $0<v_j\le1$，整个时域不变。保持原补偿评分

$$
\begin{aligned}
T_v&=\sum_{I_n}\frac{|a_j|}{v_j},\quad w_j=\frac{|a_j|}{v_jT_v},\quad
c=\frac{ga_0}{2A},\quad R=\frac{T_v}{4A},\\
X_k&=c+\frac{T_v\operatorname{sgn}(a_{J_k})}{2A}(U_k-\tfrac12)
\in\{c-R,c+R\}.
\end{aligned}
\tag{8}
$$

逐次 $(X_k-c)^2=R^2$，包括仍返回二值 $U_k$ 的故障运行。这是可为负的数值收益，不是概率。准备系数和策略输入均不使用未知李答案。

## 实际历史上的校准合同

<a id="conditional-li-calibration"></a>

取确定有限 $K\ge1$。嵌套经典过滤 $\mathcal F_0\subseteq\cdots\subseteq\mathcal F_K$ 包含完整已保留历史及下一批已选定的装置配置；批前历史不包含该批新抽的 $O,J$ 或批内随机性。策略的私有随机配置可提前揭示并纳入过滤，$X_k$ 对 $\mathcal F_k$ 可测。分析历史寄存器不增加探测器权限；未观测量子记忆用其实际条件态描述，不给它虚构的同时经典取值。

对每个 $k$、几乎每个实际可达批前历史 $h$、每个原条目 $o$ 及活动 $j$，要求：

1. 实际条件律为 $\Pr(O_k=o,J_k=j\mid h)=p_ow_j$，批内持续同一条目，正负与重数标签均保留，每次都有事后评分记录。若用式 (7) 导出正确率，共享旋子、等先验路线、公平平局必须是该历史下的新鲜条件核；偏离部分须计入下面的 $\xi$。
2. 以实际 $q_{k,j}(o,h)=\Pr(U_k=1\mid h,o,j)$ 定义 $y_{k,j}=(q_{k,j}-1/2)/(gv_j)$。存在可预测非负证书 $e_{k,j}(o,h)$ 使 $|y_{k,j}-C_j(o)|\le e_{k,j}$，并满足下文使用的有限性或可积性。

第 1 项的条目抽样部分可用[完整原律的条件源核](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-kernel)实例化：每批重新初始化，相对于固定 $b>0$ 的柯西名运行精确抽样器，并要求公平位条件于完整实际历史和全部相关保留记忆独立。可计算 $b$ 时它是自主算法；任意名则是相对算法。独立供应精确标称 $J$ 才给联合 $p_ow_j$。该证明涵盖每个正概率离散历史及几乎处处核；零概率历史仅约定版本。它不解除本项的记录、批内持续、探测器保密或条件旋子／路线／平局要求，也不由生产者返回证明物理新鲜性。

第二项是足够的直接标量合同，必须校准该历史的实际后验装置，不能以跨历史平均代替。允许输入为已知参数、条目记录、精度与校准证书、过去数据；未知李答案既不能作为常数，也不能编码入初态。若断言对策略类一致成立，就须对其中每个策略及其预算验证这些条件。

**怎样由操作证书得到标量合同？** 沿用[未知混合半径的有限效应及完整证明](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-mixed-radius-effect)。对有理 $0<r_*<1$、$0<\epsilon_j<1$，它用 $k_j=\lceil4j^2/(r_*^2\epsilon_j)\rceil$、$N_j=2k_j$，及严格大于 $N_j+j$ 的最小二次幂 $Q_j$。设置 $\alpha=2\pi\ell/Q_j$ 下，两组 $k_j$ 份分别测 $X_\alpha,Y_\alpha$；正号计数 $a,b$ 给 $W=(2a-k_j+i(2b-k_j))/k_j$、$u(W)=W/|W|$、$u(0)=1$，正号输出概率为 $(1+\operatorname{Re}[e^{ij\alpha}u(W)^j])/2$。

这里须按已选设置解释已有证明：对条件乘积 $\rho(r,\phi)^{\otimes N_j}$，$\rho(r,\phi)=(I+r\cos\phi X+r\sin\phi Y)/2$，中心为 $re^{i(\phi-\alpha)}$，条件均方偏差为 $(2-r^2)/k_j$。在 $r=1,\phi=0,\alpha=\pi$ 处中心是 $-1$，偏差为 $1/k_j$；用 $+1$ 作中心会得 $4+1/k_j$。所引证明的计数多项式次数至多 $N_j$，反射使 Fourier 系数为实数，且 $|j-d|\le N_j+j<Q_j$ 排除别名，精确留下 $h_j(r)\cos(j\phi)$。单位向量幂差和上述条件矩给

$$
0\le1-h_j(r)\le\frac{2j^2(2-r^2)}{k_jr^2}\le\epsilon_j
\quad(r\ge r_*).
$$

这些效应是全副本空间上的固定收缩，谐波结论针对所述乘积输入；没有任意非乘积输入上的协变性断言。

在历史 $h$，设目标同条目乘积为 $\rho(r_{k,o,h},\phi_{k,o,h})^{\otimes N_j}$，其中 $r_{k,o,h}\ge r_*$，圆周相位误差至多 $\delta_{\phi,k}(o,h)$；[有限生产者](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate)实际给更严格的 $r>r_*$。实际联合输入 $\widehat\rho_{k,o,j,h}$ 到目标的迹距离 $D=\|\cdot\|_1/2$ 至多 $\Gamma_{k,j}$。标称衰减以概率 $v_j$ 保留读数，其余公平输出。设实际衰减符号均值 $s_{k,j}$ 满足

$$
|s_{k,j}-v_j\operatorname{Tr}(B_j^{\rm mix}\widehat\rho_{k,o,j,h})|\le\nu_{k,j},
\qquad |q_{k,j}-(\tfrac12+gs_{k,j})|\le\xi_{k,j}.
$$

$\nu$ 必须覆盖复用读出装置的实际作用，只有约化副本态正确不能认证该测量。迹对偶性给符号误差 $2\Gamma$，最短圆周提升上的余弦导数界给 $j\delta_\phi$，跨切口亦有效。除以已知 $gv_j$ 得

$$
\begin{aligned}
e_{k,j}&=\epsilon_j+j\delta_{\phi,k}+2\Gamma_{k,j}
+\frac{\nu_{k,j}}{v_j}+\frac{\xi_{k,j}}{gv_j},\\
\mathfrak b_k(h)&=\frac1{2A}\sum_{I_n}|a_j|\sum_op_oe_{k,j}(o,h).
\end{aligned}
\tag{9}
$$

直接标量合同也用同一 $\mathfrak b_k$ 定义，无须先有此操作证书。补偿从未除以未知半径或 $h_j(r)$。

## 条件均值、漂移与有限风险

<a id="conditional-li-risk"></a>

令 $\mu_{k,o}(h)=\mathbb E[X_k\mid h,O_k=o]$、$\mu_k=\mathbb E[X_k\mid\mathcal F_{k-1}]$。实际条件 $J$ 律及 $T_vw_jv_j=|a_j|$ 给

$$
\begin{aligned}
\mu_{k,o}&=\frac g{2A}\left(a_0+\sum_{I_n}a_jy_{k,j}\right),\\
\mu_k&=\sum_op_o\mu_{k,o},\qquad |\mu_k/g-\lambda_n|\le\mathfrak b_k.
\end{aligned}
\tag{10}
$$

最后一步从式 (5) 相减并求和标量误差，使用的是实际 $q$。对任意有限原条目集 $F$，$m_F=\sum_Fp_o$，精确有

$$
\mathbb E[X_k\mathbf1_{\{O_k\in F\}}\mid h]
=\frac g{2A}\left(a_0m_F+\sum_{I_n}a_j\sum_{o\in F}p_oy_{k,j}(o,h)\right).
\tag{11}
$$

常数项保留 $a_0m_F$。$c>0$、$|X_k|\le c+R$，遗漏绝对一阶矩与二阶矩至多 $(c+R)(1-m_F)$、$(c+R)^2(1-m_F)$；式 (4) 给遗漏李和至多 $(a_0+S_n)(1-m_F)/(2A)$。有限穷尽中 $m_F\to1$，从而在每个历史上合法取得完整原律公式。这些有限集只服务证明，没有操作性截尾、过滤或重新归一化。

逐次端点恒等式还给实际条件矩

$$
\mathbb E[X_k^2\mid\mathcal F_{k-1}]=R^2+2c\mu_k-c^2,\qquad
V_k=\operatorname{Var}(X_k\mid\mathcal F_{k-1})=R^2-(\mu_k-c)^2\le R^2.
\tag{12}
$$

再条件于 $O_k=o$ 用 $\mu_{k,o}$，无条件单批用 $\mathbb EX_k$。各方差上界取等恰在对应实际均值为 $c$。理想原生正确率在 $[1/2-g,1/2+g]\subset(0,1)$，故两个端点均发生；含故障时 $\xi_{k,j}<1/2-g$ 足以保留此正性。某端点消失也不破坏矩恒等式。

保持完整漂移与噪声分解：

$$
\begin{aligned}
\widehat\lambda_K&=(gK)^{-1}\sum_kX_k,\quad d_k=\mu_k-g\lambda_n,\quad D_k=X_k-\mu_k,\\
H_K&=\sum_kd_k,\quad M_K=\sum_kD_k,\quad
\overline{\mathfrak b}_K=K^{-1}\sum_k\mathfrak b_k.
\end{aligned}
\tag{13}
$$

于是

$$
\begin{aligned}
\widehat\lambda_K-\lambda_n&=\frac{H_K+M_K}{gK},\qquad |H_K|\le gK\overline{\mathfrak b}_K,\\
\mathbb EM_K^2&=\mathcal V_K:=\sum_k\mathbb EV_k\le KR^2.
\end{aligned}
\tag{14}
$$

因为 $i<j$ 时 $D_i\in\mathcal F_{j-1}$、$\mathbb E[D_j\mid\mathcal F_{j-1}]=0$，噪声两两正交。精确均方误差为

$$
\mathbb E(\widehat\lambda_K-\lambda_n)^2
=\frac{\mathbb EH_K^2+\mathcal V_K+2\sum_{i<j}\mathbb E[D_id_j]}{g^2K^2}.
\tag{15}
$$

在 $\mathbb E[M_KH_K]$ 中，$j\le i$ 的 $d_j$ 对 $\mathcal F_{i-1}$ 可测，故与 $D_i$ 的项为零；$j>i$ 的后续校准却能依赖已经完成的评分，不能删项。$L^2$ 三角不等式给

$$
\sqrt{\mathbb E(\widehat\lambda_K-\lambda_n)^2}
\le\left\|\frac{H_K}{gK}\right\|_2+\frac{\sqrt{\mathcal V_K}}{gK}
\le\|\overline{\mathfrak b}_K\|_2+\frac R{g\sqrt K},
\tag{16}
$$

右侧有限时成立；实际漂移和噪声有界，可能不在 $L^2$ 的只是宽松预算。若同一确定时域满足 $\overline{\mathfrak b}_K\le\mathfrak b_*$ 几乎处处，则 RMS 至多 $\mathfrak b_*+R/(g\sqrt K)$。对 $\beta>\mathfrak b_*$，充分批数为

$$
K\ge\max\left(1,\left\lceil\frac{R^2}{g^2(\beta-\mathfrak b_*)^2}\right\rceil\right).
\tag{17}
$$

预算若依赖 $K$，它与批数是联合要求，不能据此断言增大 $K$ 必然改善装置。

**固定时域的置信界。** 即使预算随机，对每个 $u>0$ 也有

$$
\Pr\{|\widehat\lambda_K-\lambda_n|>\overline{\mathfrak b}_K+u\}
\le2\exp\left(-\frac{g^2Ku^2}{2R^2}\right).
\tag{18}
$$

证明常数时，条件于过去，置 $\ell(s)=\log\mathbb E[e^{sD_k}\mid\mathcal F_{k-1}]$。条件律有界，允许微分，$\ell(0)=\ell'(0)=0$，$\ell''(s)$ 是指数倾斜后的方差。两端相距 $2R$，倾斜后仍为二点律，故方差 $4R^2p(1-p)\le R^2$。对任意正负 $s$ 积分两次得 $\ell(s)\le s^2R^2/2$；迭代条件期望得 $\mathbb Ee^{sM_K}\le e^{Ks^2R^2/2}$。Markov 不等式在 $s=z/(KR^2)$ 优化，分别界定 $M_K$ 的两尾为 $e^{-z^2/(2KR^2)}$。式 (14) 逐点给事件包含于 $\{|M_K|>gKu\}$，故得式 (18)。

在确定预算下，置信度至少 $1-\alpha$ 的半径为 $\mathfrak b_*+(R/g)\sqrt{2\log(2/\alpha)/K}$。要使其至多 $\beta>\mathfrak b_*$，充分取

$$
K\ge\max\left(1,\left\lceil\frac{2R^2\log(2/\alpha)}{g^2(\beta-\mathfrak b_*)^2}\right\rceil\right).
\tag{19}
$$

这些是确定有限 $K$ 的结论，没有停时或同时对所有 $K$ 的保证。

### 独立完整批次的原强度恢复

<a id="conditional-li-iid"></a>

若完整批次 iid，评分也 iid。取无条件 $\mu=\mathbb EX_1$，以 $\mathfrak b$ 界定 $|\mu/g-\lambda_n|$；例如 $\mathbb E\mathfrak b_k\le\mathfrak b$ 时式 (10) 的塔式法则给此界。端点恒等式的无条件平均给 $\operatorname{Var}X_1=R^2-(\mu-c)^2$，独立性给总方差为 $K$ 倍。因此直接由偏差—方差恒等式，

$$
\mathbb E(\widehat\lambda_K-\lambda_n)^2
=\left(\frac\mu g-\lambda_n\right)^2+\frac{R^2-(\mu-c)^2}{g^2K}
\le\mathfrak b^2+\frac{R^2}{g^2K}.
\tag{20}
$$

这个无条件证明不要求任意允许的扩充过滤都有 $\mu_k=\mu$ 或确定 $H_K$。提前揭示每批独立配置可以使两者随机，下面给出原生实例。取 $v_j=1$，$R=S_n/(4A)$，便完整恢复[已有 iid 保证](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)，包括 $\beta>\mathfrak b$ 时更强的充分批数 $\max(1,\lceil R^2/[g^2(\beta^2-\mathfrak b^2)]\rceil)$。

原来的具体分配也保持：正有理共同 $\epsilon,\delta_\phi$ 分别选在 $\min(1/2,A\beta/(2S_n))$、$\min(1/2,A\beta/(2L_n))$ 的一半至本身之间。上界给理想偏差至多 $\beta/2$，下界保留已有充分费用阶。令 $\zeta=\min(1,A\beta/(8S_n))$，统一 $\Gamma_j,\nu_j,\xi_j/g\le\zeta$ 在 $v_j=1$ 时增加偏差至多 $4\zeta S_n/(2A)\le\beta/4$。故

$$
K\ge\max\left(1,\left\lceil\frac{S_n^2}{4A^2g^2\beta^2}\right\rceil\right)
\quad\Longrightarrow\quad
\mathbb E(\widehat\lambda_K-\lambda_n)^2\le13\beta^2/16.
\tag{21}
$$

此处 $\xi_j\le g\zeta\le g<1/2-g$ 保留端点正性。一般条件预算 $3\beta/4$ 则须用式 (17) 的安全选择 $K\ge16R^2/(g^2\beta^2)$，不能沿用式 (21)。若总带符号漂移确定，或另证 $\mathbb E[M_KH_K]=0$，式 (15) 恢复可加形式；随机但正交的漂移贡献是 $\mathbb EH_K^2$，不是 $(\mathbb EH_K)^2$。条件无偏 $d_k=0$ 时，无须独立性就有 MSE $\mathcal V_K/(g^2K^2)\le R^2/(g^2K)$；可预测性本身不给这些额外消去。

## 全时域联合返回与风险转移

<a id="conditional-li-process"></a>

另行完整指定理想有限过程 $Q$：策略、条件原律 $p_ow_j$ 抽样、相位制备、读出与衰减随机性、批内共享旋子、路线先验、固定探测器及平局、保留真值和事后评分均是它的一部分。先说明 $Q$ 是 iid 还是自适应。实际过程 $P_{\rm act}$ 在自己的历史上执行同一策略。

沿用[生产者的联合返回合同](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary)，但现在覆盖完整 $K$ 批。$R_{\rm mem}$ 列全复用装置、参考、随机源状态及可能反馈的浴；理想协议本来保留的控制器、系统和相关旁观系统则显式留在理想输入输出中。额外记忆的理想态固定为 $\eta$，$\mathcal I_\eta(\sigma)=\sigma\otimes\eta$。实际初始联合态到 $\mathcal I_\eta(\sigma_0^Q)$ 的距离至多 $e_0$。

全电路有确定有限基本槽上限 $L_{\rm proc}$，有界变长字可用恒等槽补齐。每个理想可达槽前历史 $h$ 上，要求

$$
\frac12\|\widehat{\mathcal G}_{a,h}\circ\mathcal I_\eta
-\mathcal I_\eta\circ\mathcal G_{a,h}\|_\diamond\le e_a(h).
\tag{22}
$$

所有映射均完全正、迹保持，并在每个允许控制历史上有定义。实际映射包括对应记忆作用，理想映射包括所需制备、替换及保留输出。定义域包含完整历史与任意保留旁观关联。全 diamond 域足够；受限域也可用，但须先证明不变域包含全部相关可达输入、控制及旁观关联。仅可迹掉永不反馈的环境。保留旗标历史或其他记录时，须比较含这些输出的联合仪器；约化生产信道或正确记录边缘不能代替它。

抽样、读出、旋子、路线、平局和评分的每个操作都在比较范围内。某项可记零误差，须有其完整保留系统／记忆／旁观域上的联合零误差证明；例如真正独立于所有这些系统的外部新鲜随机性。条件经典输出概率相等并不排除与隐藏记忆相关。采用有限或可数记录字母表，包含原条目和有限有理／整数证书；有限时域的历史值域仍可数无穷，以下都是全律和，不是截尾计算。有限槽上限不提供无界高度记录的一致获取时间。

此处的抽象抽样槽须与实际操作模型一致。[精确条目抽样器](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-consumer)几乎必停且期望公平位数有限，但没有确定有限的位查询／普通机步上限；将其展开为基本位操作，不能据此声称有 $L_{\rm proc}$ 上限。若把整个核作为一个抽象槽，仍须在本节完整保留系统／记忆／旁观域上另证式 (22)。

**混合过程的误差累积。** 迹距离在完全正迹保持映射下收缩：其变分式对效应 $0\le E\le I$ 取上确界，而伴随的保单位正映射把效应送到效应。这也证明测量数据处理，旁观系统可一起保留。对实际前态 $\widehat\sigma_{a-1}$ 和 $\mathcal I_\eta(\sigma_{a-1}^Q)$ 先施加同一个实际受控信道，误差不增；再用式 (22) 比较后者与 $\mathcal I_\eta(\sigma_a^Q)$。经典历史块正交，块对角算子的迹范数是各块迹范数之和，故本步增加至多 $\sum_hQ(h)e_a(h)$。归纳得

$$
D(\widehat\sigma_{L_{\rm proc}},\mathcal I_\eta(\sigma_{L_{\rm proc}}^Q))
\le e_0+\sum_{a=1}^{L_{\rm proc}}\mathbb E_Q e_a(H_{a-1}).
\tag{23}
$$

这不假定有误差后的实际记忆仍为乘积，也不假定逐步误差独立。控制策略是保留历史上的信道，故自适应情形也包含在内。测量完整经典记录给

$$
\operatorname{TV}(P_{\rm act},Q)\le
\Delta:=\min\left(1,e_0+\sum_a\mathbb E_Qe_a(H_{a-1})\right).
\tag{24}
$$

记录包括 $O,J$、保留的制备／读出／控制记录、旋子、路线、猜测、用到的平局、$U$ 和评分。供分析保留不等于向探测器披露；确定性的总误差上界也可直接界定 $\Delta$。

若 $0\le f\le C$，由 $\mathbb Ef=\int_0^C\Pr(f>s)\,ds$，两律期望差至多 $C\Delta$。式 (5)、(8) 对每条可能评分记录给

$$
|\widehat\lambda_K-\lambda_n|\le L_{\rm loss}:=\frac Rg+\frac{S_n}{2A}.
\tag{25}
$$

因此

$$
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
\le\mathbb E_Q(\widehat\lambda_K-\lambda_n)^2+\Delta L_{\rm loss}^2,
\tag{26}
$$

每个失败事件的概率至多增加 $\Delta$。若 $Q$ 是已校准 iid 过程，实际均值为 $\mu_Q$、偏差界为 $\mathfrak b_0$，则保留精确方差项：

$$
\mathbb E_{P_{\rm act}}(\widehat\lambda_K-\lambda_n)^2
\le\mathfrak b_0^2+\frac{R^2-(\mu_Q-c)^2}{g^2K}+\Delta L_{\rm loss}^2.
\tag{27}
$$

当 $\Delta<\alpha<1$，置信度至少 $1-\alpha$ 的误差半径为

$$
\mathfrak b_0+\frac Rg\sqrt{\frac{2\log(2/(\alpha-\Delta))}{K}}.
\tag{28}
$$

对 $\beta>\mathfrak b_0$，充分批数是 $\max(1,\lceil2R^2\log(2/(\alpha-\Delta))/[g^2(\beta-\mathfrak b_0)^2]\rceil)$。要 MSE 至多 $\beta^2$，较粗的充分条件为 $\beta^2>\mathfrak b_0^2+\Delta L_{\rm loss}^2$ 及 $K\ge\max(1,\lceil R^2/[g^2(\beta^2-\mathfrak b_0^2-\Delta L_{\rm loss}^2)]\rceil)$。$\Delta$ 必须认证同一 $K$ 时域；固定逐次误差可以随 $K$ 累积。自适应 $Q$ 若满足实际历史合同，则用它的式 (16)、(18)；未校准比较过程不给风险界。$Q$ 自身的有限相位和读出偏差属于其内在偏差，实际到 $Q$ 的偏离属于 $\Delta$。

**全局接近不能直接条件化为一致保证。** 对两律下概率均正的历史事件 $H$，只能保证

$$
\operatorname{TV}(P_{\rm act}(\text{未来}\mid H),Q(\text{未来}\mid H))
\le\min(1,2\Delta/P_{\rm act}(H)).
\tag{29}
$$

对事件 $E$，分别以 $\Delta$ 界定 $E\cap H$ 的概率差和两个归一化概率之差，再用三角不等式即得。例若两律给 $H$ 质量 $\varepsilon$，$Q$ 的未来位总为零、实际位仅在 $H$ 上为一，则联合 TV 是 $\varepsilon$，$H$ 下条件 TV 却为一。这是概率论的条件化例子，不另冒充原生实验。$\Delta=0$ 时共同记录律的条件核几乎处处相同；$\Delta>0$ 时使用无条件转移，或另证实际历史校准。

## 持续参考与新鲜配置的原生对照

<a id="conditional-li-memory-witness"></a>

要反驳的精确断言是：**“完整单批原生边缘正确、批内相位输入是真乘积、每批新鲜抽取原律条目、参考边缘不变，足以给出 iid 均方误差界。”** 单批边缘在这里指迹掉复用参考后，连同全部保留记录的约化实验；缺失的恰是它与参考的联合关系。

取 $n=2,b=1/2,t=2,v_1=1/2$。此时 $a_0=a_1=2,a_2=0$，$J=1$，$g=1/8$、$T_v=4$、$c=g/A$、$R=1/A$。固定有限混合构造 $r_*=1/2$、$\epsilon_1=\delta_\phi=1/20$，则

$$
k_1=320,\quad N_1=640,\quad Q_1=1024,\quad
B_\phi=1280,\quad M_\phi=33716,\quad Q_\phi=43156480.
$$

这里 $M_\phi=\lceil[4(22/7)^2/3]B_\phi/(1/2)\rceil$，每份 $P(o)=m(o)M_\phi<Q_\phi$。每批按同一生产模型给新鲜真乘积副本，混合读数 $Z_k$ 的均值为 $f(o)=h_1(r_o)\cos\phi_o$，$|f-C_1|\le e=1/10$、$|f|\le1$；数学模型内没有其他源或原生残余误差。

先抽一枚公平参考位 $B\in\{-1,+1\}$ 并保持不变。$O_k$ 按完整原 $p$ 相互独立地新抽，且独立于 $B$；其余相位制备、局部设置／输出硬币、保留硬币、原生旋子、路线和平局均新鲜。标称衰减以概率 $1/2$ 保留 $Z_k$，替换分支则输出 $B$。单批中替换符号公平且独立于该批副本／读出／保留记录，所以整个约化单批实验仍精确标称，参考边缘也保持公平；$B$ 与输出符号均不向探测器披露。只缺跨次替换符号的新鲜／解耦承诺，没有丢弃、合并、重加权或批内重抽条目，也没有使用 $\lambda_2$。

令 $\bar f=\mathbb E_pf(O)$、$\mu=g(1+\bar f)/A$。条件于 $B$ 完整批次 iid，式 (7)、(8) 给

$$
\mathbb E[X_k\mid B]=\mu+\frac gA B,\qquad
\operatorname{Cov}(X_i,X_j)=\frac{g^2}{A^2}\quad(i\ne j).
\tag{30}
$$

条件均值相乘并减去 $\mu^2$ 即得协方差。置 $\sigma_B^2=\operatorname{Var}(X_1\mid B)$，全方差公式给每个有限 $K\ge1$ 的精确结果

$$
\begin{aligned}
\operatorname{Var}(\widehat\lambda_K)&=\frac1{A^2}+\frac{\mathbb E\sigma_B^2}{g^2K},\\
\mathbb E(\widehat\lambda_K-\lambda_2)^2
&=(\mu/g-\lambda_2)^2+\frac1{A^2}+\frac{\mathbb E\sigma_B^2}{g^2K}.
\end{aligned}
\tag{31}
$$

方差至少 $1/A^2$，极限恰为 $1/A^2$。每批边缘偏差至多 $\mathfrak b_0=1/(10A)$。取有限 $K=256=4/g^2$，无依据的边缘 iid 上界将给

$$
\mathfrak b_0^2+\frac{R^2}{g^2K}=\frac{13}{50A^2}<\frac1{A^2}
\le\mathbb E(\widehat\lambda_K-\lambda_2)^2.
\tag{32}
$$

这是严格有限反例，不反驳要求独立完整批次的式 (20)。联合返回甚至在原生阶段之前就失败：若输出切向符号为 $S_k$，则 $\mathbb E[BS_k]=1/2$，而同一符号边缘与公平参考的乘积给零。测试范数一可观测量 $BS_k$，联合迹距离至少 $1/4$。将 $B$ 放入分析历史，标称条件衰减立即失败；不观测它，过去输出会更新其后验。此为原衰减接口和原生辨路仪器中的随机参考模型，没有提供硬件端口。

**每批新鲜配置位则不同。** 改用相互独立公平 $B_k$，每批前抽取，仅向校准策略披露；其他完整批次随机性与完整原律 $O_k$ 都独立于它们并跨批独立。包含各自 $B_k$ 的完整批记录 iid。取 $\mathcal F_{k-1}$ 包含先前完整记录和已选 $B_k$；$\mathcal F_k$ 再包含第 $k$ 批记录，若 $k<K$ 还含独立的下一配置 $B_{k+1}$。过滤嵌套且排除本批新鲜条目和批内随机性，但

$$
\mu_k=\mu+\frac gA B_k,\quad
H_K=K(\mu-g\lambda_2)+\frac gA\sum_{k=1}^KB_k,\quad
\operatorname{Var}H_K=\frac{Kg^2}{A^2}>0.
$$

实际条件衰减误差 $\nu_k=1/2$，$\Gamma=\xi=0$，式 (9) 给一致条件预算 $(1/10+(1/2)/(1/2))/A=11/(10A)$，所以该过滤符合合同。无条件单批偏差仍至多 $1/(10A)$，独立性直接恢复式 (20)，方差用 $R^2-(\mu-c)^2$；没有持续参考地板。此对照每批另用一枚新鲜公平配置位并保留于策略记录，与保留硬币分别计费。

## 实际条件预算下的自适应反例

<a id="conditional-li-adaptive-witness"></a>

沿用上一节有限的 $n=2,b=1/2,t=2,v_1=1/2$ 生产与原生接口。设

$$
Y_k=(X_k-c)/R=2U_k-1,\quad
x=g\mathbb E_pf,\quad \vartheta=(g\lambda_2-c)/R=g\mathbb E_pC_1,\quad z=x-\vartheta.
$$

由 $|f|\le1$、$|f-C_1|\le1/10$，有 $|x|\le1/8$、$|z|\le1/80$；$\vartheta$ 的算术等式只用于分析。第一批用标称新鲜公平替换。保留第一批路线真值和评分后，第二批仍独立抽保留硬币，替换分支的符号均值改为 $(4/5)Y_1$，即正号概率依已知过去评分取 $9/10$ 或 $1/10$。其他条目、制备、读出及原生随机性都新鲜，探测器权限和原标签不变。

给定完整过去及 $O_2=o$，实际切向均值 $s_2=f(o)/2+(2/5)Y_1$，故 $\nu_2=2/5$、$\nu_1=0$、$\Gamma=\xi=0$。两批均可用实际一致预算

$$
\mathfrak b=\frac{\epsilon_1+\delta_\phi+\nu_2/v_1}{A}
=\frac9{10A}=\frac9{10}R.
\tag{33}
$$

第一批预算较宽，但没有漏计符号偏差。原生式 (7) 给

$$
\mathbb EY_1=x,\quad \mathbb E[Y_2\mid\mathcal F_1]=x+Y_1/10,\quad
\mathbb EY_1Y_2=x^2+1/10,\quad \mathbb EY_2=11x/10.
$$

因 $(g/R)(\widehat\lambda_2-\lambda_2)=(Y_1+Y_2)/2-\vartheta$，展开平方得

$$
\frac{g^2}{R^2}\mathbb E(\widehat\lambda_2-\lambda_2)^2
=\frac{11}{20}-\frac35x^2+\frac{xz}{10}+z^2\ge\frac{3459}{6400}.
\tag{34}
$$

下界逐项用 $3x^2/5\le3/320=60/6400$、$|xz|/10\le1/6400$、$z^2\ge0$ 和 $11/20=3520/6400$。反之，同一实际预算的 iid 形状会给

$$
\frac{g^2}{R^2}\left(\mathfrak b^2+\frac{R^2}{2g^2}\right)
=\frac{81}{6400}+\frac12=\frac{3281}{6400}<\frac{3459}{6400}.
\tag{35}
$$

差至少 $89/3200$。这里符号经过实际原生探测器，并非另造任意端点硬币。反馈只用已完成评分，不披露隐藏记录，也不以未知均值选硬币；原条件 $p_ow_j$ 抽样和真乘积副本均成立。故式 (16)–(19) 适用，失败的是删去式 (15) 未来漂移交叉项的 iid 替代：$d_2$ 正依赖 $Y_1$。

**抽样新鲜性仍是独立义务。** 另取 $O_*\sim p$ 只抽一次，所有批次复用它，其余制备／读出／原生随机性条件于该条目新鲜。单批边缘仍是 $p$，条件抽样承诺却失败。取 $v_1=1$ 的同一一阶原生消费者，足够准确的有限表给

$$
\operatorname{Var}(\widehat\lambda_K)
=\frac{\operatorname{Var}_pf(O_*)}{A^2}
+\frac{\mathbb E_p\operatorname{Var}(X_1\mid O_*)}{g^2K}.
$$

选两个绝对高度不同的实际正条目；[实际零点支撑](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-finite-phase-access)的无界性保证存在。$C_1=(\gamma^2-1/4)/(\gamma^2+1/4)$ 在 $\gamma>0$ 严格递增，故二者差为正。取正有限 $\epsilon_1,\delta_\phi$，其和小于此差的四分之一，则两个 $f$ 值相差至少该差的一半。由有界性合法展开的 $\operatorname{Var}_pf=\tfrac12\sum_{o,o'}p_op_{o'}(f(o)-f(o'))^2$，这一对给严格正地板。这个例子只隔离抽样义务，不另宣称严格有限误差界违反或数值高度证书。

## 有限时域的资源、误差与边界

<a id="conditional-li-costs"></a>

固定 $n,b,t,A,r_*,\epsilon_j,v_j$ 及确定有限 $K$，策略可以随历史改变认证的生产选择，但不改变评分和标称抽签。取共同 $0<\delta_\phi\le1$，沿用[分离模长、辐角的完整证明](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate)：

$$
B_\phi=\lceil64/\delta_\phi\rceil,\quad
M_\phi=\left\lceil\frac{4(22/7)^2B_\phi}{3(1-r_*)}\right\rceil,\quad
Q_\phi=B_\phi M_\phi,\quad P_k(o,h)=m_k(o,h)M_\phi<Q_\phi.
$$

该生产者的精确坐标为 $z_{m,M}=(\cos(2\pi/M)+i\sin(2\pi/M)/\sqrt3)^{mM}$，认证 $r>r_*$、圆周相位误差小于 $\delta_\phi$，且 $Q_\phi\le[4225(4(22/7)^2/3)/(1-r_*)+65]\delta_\phi^{-2}$。先界定所选 $m<B_\phi$，再考虑精度极限；带符号高度证书的充分误差为 $\delta_\phi/128$，可由[全终止秩区间](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks)的紧凑区间中点给出；这供应数学近似，实际记录及取得它的运行费用另计。此处显示的期望因式分解要求选择独立于 $j$。

对实际选定日程，精确逻辑总数为

$$
\begin{aligned}
N_{\rm copies}=N_{\rm local}&=\sum_{k=1}^KN_{J_k},\\
N_{\rm calls}=N_{\rm clean}&=\sum_{k=1}^KN_{J_k}P_k(O_k,\mathcal F_{k-1}),\\
N_{\rm native}&=Kt.
\end{aligned}
\tag{36}
$$

清洁数计旗标输入，字面替换数另计如下。$N_{\max}=\max_{I_n}N_j$、$\overline N=\sum_jw_jN_j$ 时，最坏上界依次为 $KN_{\max}$、$KN_{\max}Q_\phi$、$Kt$。只用实际条件 $p_ow_j$，无须时间独立性，即得

$$
\mathbb EN_{\rm copies}=K\overline N,\qquad
\mathbb EN_{\rm calls}=\overline N\sum_{k=1}^K
\mathbb E\left[\sum_op_oP_k(o,\mathcal F_{k-1})\right].
\tag{37}
$$

证明是先在抽 $O,J$ 前条件化，再使用与 $j$ 无关的选择。若选择依赖 $j$，改为 $\sum_k\mathbb E\sum_{o,j}p_ow_jN_jP_{k,j}(o,h)$。固定平稳选择则还原为 $K\overline N M_\phi\mathbb E_pm(O)$。只知过程 TV 的实现必须用实际律求期望，或为有界总费用加上其值域宽度乘 $\Delta$ 的转移项，不能代入理想期望。若实际装置服从路径上限，上限仍有效。逻辑调用有界不保证实际获取／运行费用可积。$C_{\rm occ},C_{\rm sample},C_{\rm select},C_{\rm cal},C_{\rm reference}$ 必须满足[按原律及实际历史积分的精确合同](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral)，并按实际发生计初始化、一次性及认证复用费用；该数学抽样器没有提供解析搜索成本增长或装置费用的可积性界。

[原有限消费者的完整费用](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)在本时域逐次保留，具体如下。

- $N_j\le8j^2/(r_*^2\epsilon_j)+2$、$Q_j\le2(N_j+j)$。设置位总数 $\sum_k\log_2Q_{J_k}$；每批两个各 $\lceil\log_2(k_J+1)\rceil$ 位的计数器、$N_J$ 次计数更新及一枚输出硬币，共 $K$ 枚。静态表至多 $\sum_{I_n}Q_j(k_j+1)^2$ 个概率、$2\sum_{I_n}Q_j$ 个轴，共同生产日程有 $M_\phi$ 项。代数概率有有限表达式，校准位复杂度未给。
- 分母 $2^D$ 的最近二进有理舍入每枚输出用 $D$ 枚公平位，符号均值误差至多 $2^{-D}$，计入 $\nu$；舍入后不宣称精确单 Fourier 模。可选衰减的保留／替换硬币另计。持续参考例用一枚跨次位，新鲜配置例每批另用一枚配置位；自适应例还用实际 $9/10$ 或 $1/10$ 符号硬币。其校准和随机位费用仍须给出。
- 原旋子和路线每批用 $3+1$ 枚公平位，至多一枚核平局硬币。完整原 $O$ 抽样器和可能非二进有理 $J$ 抽签各有声明费用；有限逻辑硬币数不是它们的有限最坏随机位或运行时间保证。
- 每份生产初始化信号、探针并用 $P$ 个清洁输入。$P>0$ 时复用旗标需一次初始准备及 $P-1$ 次无条件替换；清洁归还再加一次；$P=0$ 无旗标。流式生产测量并迹掉旧旗标，至多需三枚生产比特，含原生探针为 $t+3$ 枚数据比特，装置、参考及经典空间另计。先存输出需 $N_J$ 枚输出比特，保留全部扩张可占 $N_J(P+2)$ 枚、原生探针另计；这是不同记忆模型。再次反馈的浴须认证，永久弃用的浴可丢弃。
- 经典空间保留设置、谐波、路线、旋子、符号、猜测及生产循环记录；设置索引为 $\lceil\log_2Q_J\rceil$ 位；循环计数器为 $\lceil\log_2B_\phi\rceil$ 和 $\lceil\log_2M_\phi\rceil$ 位，谐波标签为 $\lceil\log_2|I_n|\rceil$ 位。Pell 整数为 $O(\log(1/\delta_\phi))$ 位，两端点评分计数另用 $O(\log(K+1))$ 位及已知实系数的表示／证书。条目及[固定精度紧凑区间](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records)长度无一致上界，但有有限期望长度；后者不界定另行打印的解析证书或工作空间；任意自适应策略或旁观证书可能须保存各记录长度之和，流式评分计数不能代替完整历史。静态表、工作寄存器、保留记录和复用记忆分别计费。
- 在声明的串行时钟上，调用／清洁输入项为 $\sum_kN_{J_k}P_k(O_k,h)(\tau_U+\tau_E)$，另加信号／探针初始化、所需旗标归还、末端对齐、局部读数、计数、硬币、原生制备／探测和事后评分。$C_{\rm occ},C_{\rm select},C_{\rm sample},C_{\rm cal},C_{\rm reference}$ 按实际取得和维持支付；只有认证可复用才共享。固定耦合与信号转动的分解替代完整调用时钟，不重复相加。另行执行原生骨架则每份计 $3m$ 地址或原始弧时钟的 $2\pi m/w$，两者为替代计时，不能替额外联合操作计费；正对数时钟不能为负重叠弧计时。

源误差保持为

$$
d_\ell\le d_{0,\ell}+P(o)(e_{\rm flag}+\nu_{\rm gate}+2d_P)+d_{f,\ell}.
\tag{38}
$$

这是[原信道误差证明](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)的旁观有效初态／旗标／门／对齐合同：$\|W_P-W_{\widetilde P}\|\le2d_P$，酉共轭差、收缩和三角不等式给逐次和。真乘积的张量伸缩及密度因子迹范数一给 $\Gamma_j\le\min(1,\sum_{\ell=1}^{N_j}d_\ell)$；复用量子记忆须有联合／旁观证据，不能只用单份边缘。原 iid 分配 $d_{0,\ell}+d_{f,\ell}\le\zeta/(2N_{\max})$、$e_{\rm flag}+\nu_{\rm gate}+2d_P\le\zeta/(2N_{\max}Q_\phi)$ 仍给 $d_\ell\le\zeta/N_{\max}$，取得证书的装置费用另计。

全时域须累加同一 $K$ 内每次计费的基本误差，包括全部 $N_JP_k$ 次调用及相关读出、抽样、参考操作。$M$ 次使用各误差至多 $e$，只给 $\Delta\le\min(1,e_0+Me)$；单份边缘或单批返回不够。已有[局部替换证明](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary)由被替换系统矩阵单位展开给 $(\operatorname{id}\otimes\mathcal R_0)(\omega_{AE})=\operatorname{Tr}_E\omega_{AE}\otimes|0\rangle\langle0|$，其中 $\mathcal R_0(A)=\operatorname{Tr}(A)|0\rangle\langle0|$。它精确解耦该端口，却不重置另一个相关参考。

<a id="conditional-li-boundaries"></a>

有限原质量穷尽在任何精度极限之前由式 (11) 完成。固定 $n,b,t,A,v_j$，在指定历史逐点 $y_{k,j}(o,h)\to C_j(o)$，由 $|y_{k,j}|\le1/(2gv_j)$、有限活动集和支配收敛得完整条件均值收敛，端点恒等式再给二阶矩与方差收敛。实际均值和 $g\lambda_n$ 均在 $[c-R,c+R]$，后者用式 (5) 的 $|g\lambda_n-c|\le gS_n/(2A)\le R$；平方差故给 $|\operatorname{Var}X-\operatorname{Var}X_{\rm ideal}|\le2R|\mathbb EX-g\lambda_n|$。历史律随参数移动时，分别命名历史上的逐点极限不给积分或一致结论，须用明确时域平均预算或过程证书。

- $K=1$ 已包含且无未来交叉项；$K=0$ 没有平均结论。
- 恰在 $n=1,b=1/2$ 活动集为空：归一化与 $d_1/p_o=1/(2A)$ 给 $\lambda_1=1/(2A)$，用常数 $X=g/(2A)$，无需抽签、生产、原生猜测或方差。$R>0$ 的公式无须使用。
- $t=1$ 时 $P_a=I,D_1=0,g_1=0$，零原生目标用零评分，不除以 $g_1$，此程序不给李估计。
- $n=1,b\ne1/2$ 只用一阶；$b=1/2,n\ge2$ 只略去零顶阶系数。活动 $v_j=0$ 不能求逆；任意小正 $v_j$ 允许，但半径和费用随之增加。负可见度可先反号，$|v|>1$ 不是符号可见度。只略零系数，不略不便条目或失败。
- 理想逐条目目标为零，不迫使每次收益或有偏条件均值为零。始终保留 $C_j$，不按相位事后改成 $|C_j|$。零相位是无限高度极限，不是有限解析条目。
- 混合读数要求已知正半径下界及正有限容差。半径零的输入与相位无关，有限效应在此连续，故包含零或无正下界的趋零半径时，一致谐波误差不能小于一。$r_*=1$ 属于不同的纯态接口，有限非空非混叠生产输出半径小于一；$\epsilon_j=0$ 或零角容差不在此有限保证内。
- 没有同时对所有 $n,t$ 的一致断言，不从量子生产者返回推出新鲜经典抽样，也不从逻辑操作数推出物理运行时间或硬件加速。

实际原生张量端口、相位固定的联合耦合／联合 READ、参考获取与维护、条件经典随机性及无界高度记录获取，仍是已有来源中明确的 `MODEL` 义务。尚无装置证明本页的实际历史校准或全记忆时域比较；这些有限统计结果与记忆边界并不以该物理实例化已经完成为前提。

## 双相位源的 Li 与素数窗口联合估计 {#ou-li-clock-stopped-scalar-optimum}

`MODEL / ARGUED` 在 [标量素数窗口实验](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-stopped-scalar-optimum) 中固定 $n\ge1$，再供应同一出现项的新鲜纯 Cayley 副本。目标条件均值为 $a_n(o)g_h(\gamma_o)$，其中 $a_n(o)=d_n(o)/p_o$、$d_n(o)=1-\cos(n\theta_o)$、$g_h=2\cos(s\gamma)(\cos(h\gamma)-1)/h$、$h=s/k$。两种副本类型由可自适应的经典控制选择。取 Cayley 副本相对于时钟副本的任意固定正价格 $\rho$，记 $C_\rho=C_{\rm clock}+\rho C_{\rm Cayley}$、$V=\operatorname{Var}_p W$。在允许任意有限方差数值分数及几乎必然停止的条件下，最优值满足
$$
\frac4{\pi^2}\le\liminf_{h\downarrow0}\frac{4h^2\inf C_\rho V}{n^4s^2\log^2(1/h)}\le\limsup_{h\downarrow0}\frac{4h^2\inf C_\rho V}{n^4s^2\log^2(1/h)}\le1.
$$

### 光滑 Li 修正与嵌套测量标记

记 $c_n=n^2/(2A)$、$\delta=b^2-1/4$，使用有限 Fejér 恒等式，系数为 $\alpha_0=n+2\delta$、$\alpha_j=2(n-j)$（$1\le j<n$）、$\alpha_n=-2\delta$：
$$
a_n=\frac{\alpha_0+\sum_{j=1}^n\alpha_j\cos(j\theta)}{2A}
=c_n+q_C R(\theta),\qquad q_C=\frac{1-\cos\theta}{2},
$$
其中 $R(\theta)=-A^{-1}\sum_{j=1}^n\alpha_jF_j(\theta)$、$F_j(\theta)=|\sum_{l=0}^{j-1}e^{il\theta}|^2$。第二个等式来自 $1-\cos(j\theta)=(1-\cos\theta)F_j(\theta)$ 及 $\sum_{j=0}^n\alpha_j=n^2$。故 $a_n=c_n+O((1+\gamma^2)^{-1})$，且
$$
L_n(t)=\sum_od_n(o)e^{it\gamma_o}=c_n F_b(t)+G_n(t)
$$
中的 $G_n$ 是偶的实 $C^2$ 函数。事实上 $G_n(t)=\mathbb E_p[(a_n-c_n)e^{it\gamma_o}]$，而 $|1-\cos(j\theta)|\le j^2/[2(\gamma^2+1/4)]$ 由支配收敛给出 $\|G_n''\|_\infty\le\sum_j|\alpha_j|j^2/(4A)$。因此 $L_n'$ 在 $s=\log m$ 的正素数幂跳跃为 $n^2\Lambda(m)/(2\sqrt m)$，且 $\lambda_n-L_n(h)=c_nD(h)+O(h^2)$。所求分数均值 $\Delta_h L_n(s)$ 与孤立跳跃之差为 $O(h)$。更精确地，在 $F_b''$ 的光滑分支绝对值界为 $M_F$ 的孤立窗口上，误差至多为 $h(c_n M_F+\|G_n''\|_\infty)$。这是测度值二阶导数的三角卷积。

先在时钟副本上测量 $X$，负标记概率为 $q_h=(1-\cos(h\gamma))/2$。正结果立即返回零。在负分支上，若 $R=0$ 则取 $Y=c_n$。否则在一个新鲜 Cayley 副本上测量 $X$，负标记概率为 $q_C$。其正结果取 $Y=c_n$，负结果取 $Y=c_n+Z$，其中 $Z$ 为条件均值 $R$ 的独立有界标量。此 $Z$ 可显式构造。展开 $R=r_0+\sum_{l=1}^{n-1}r_l\cos(l\theta)$，用任意固定正权重 $w_l$（和为一）选一个非零谐波，通过停止 Cayley 游走制备选定谐波，再返回 $Z=r_0+r_l X_l/w_l$。若余项恒定则取 $Z=r_0$。[本征探测器](appendix-g-finite-li-phase-access.md) 可在指定正增益 $g$ 下以 $(U-1/2)/g$ 替换 $X_l$。余项的期望额外 Cayley 计数为固定常数 $c_R=\sum_l w_l l^2$，而在固定 $n,b$ 与抽选律时，其条件分数平方一致有界。

若 $Y=0$ 则返回零。否则用新鲜副本制备第 $k$ 时钟谐波，测量 $X_k$，返回 $W=-4YX_k/h$。条件独立性给出 $\mathbb E[W\mid o]=a_n(o)g_h(\gamma_o)$。在零分数处补入隐含的独立读出保持此分数律。条件系数矩满足 $\mathbb E[Y\mid o]=a_n$ 及 $\mathbb E[Y^2\mid o]=c_n^2+q_C K(o)$，其中 $K=2c_nR+\mathbb E[Z^2\mid o]$ 有界。由 $q_hq_C\le h^2/16$，实际二阶矩为 $8c_n^2D(h)/h^2+O(1)$。总均值有界，故 $V$ 也满足同一估计。

时钟计数为 $1+k^2\mathbb E_p[q_h\Pr(Y\ne0\mid o)]$。因 Cayley 正标记上有 $Y=c_n>0$，它与 $1+k^2D(h)/2$ 的差不超过 $k^2\mathbb E_p q_hq_C\le s^2/16$。若余项存在，Cayley 计数为 $D(h)/2+c_R\mathbb E_p q_hq_C=D(h)/2+O(h^2)$。本征版本仅在双负标记分支请求其固定自旋探针，速率为 $O(h^2)$。若 $R=0$，Cayley 与本征探针均无需供应。所有原始批次均计入，包括零分数批次。由 Poisson 尖点得到
$$
C_\rho V\sim A^2c_n^2s^2h^{-2}\log^2(1/h)=\tfrac14n^4s^2h^{-2}\log^2(1/h).
$$
这在如下标量组合类中达到精确最优前导常数：先测量时钟标记，正结果返回零，其后制备条件无偏的实系数 $Y$，仅当 $Y\ne0$ 时以标准新鲜副本制备第 $k$ 时钟谐波。事实上对 $u_o=\Pr(Y\ne0\mid o)$ 与 $m_o=\mathbb E[Y^2\mid o]$ 有 $a_n(o)^2\le u_om_o$。加权 Cauchy–Schwarz 给出 $(C_{\rm clock}-1)\mathbb E W^2\ge(16k^2/h^2)(\mathbb E_p q_h a_n)^2=(4k^2/h^2)[\lambda_n-L_n(h)]^2$。在素数窗口逆界的高位配对上使用 Jensen 不等式得 $\mathbb E W^2\gtrsim h^{-1}\log(1/h)$，故它与 $V$ 的比对允许协议均匀趋于一。这证明受限类逆界前导常数。

### 固定源价格下的非受限逆界

在停止根保真度证明的每个继续步骤上保留源类型标记。若 $c_{r,o}$ 为源 $r$ 的条件期望计数，则末端亏损由 $\sum_r(1-|\langle\psi_{r,o},\psi_{r,o'}\rangle|)\sqrt{c_{r,o}c_{r,o'}}$ 控制，这是先对每种类型的步骤求和再使用 Cauchy–Schwarz。对固定正或负壳 $a\le h|\gamma|\le d$，同号的两个高度 $x,y$ 满足 $|\theta_x-\theta_y|\le h^2|x-y|/a^2$。故对每个固定 $\rho>0$ 及充分小的 $h$，时钟和 Cayley 的重叠亏损分别由 $h^2(x-y)^2/8$ 与 $\rho h^2(x-y)^2/8$ 控制。跨类型使用 Cauchy–Schwarz 即给出同单时钟逆界相同的中心数值分数界，此处条件成本为 $c_{\mathrm{clock,o}}+\rho c_{\mathrm{Cayley,o}}$。

在该壳上，由有限余弦公式及 $\theta'(\gamma)=-1/(\gamma^2+1/4)$，有 $a_n=c_n+O(h^2)$ 与 $a_n'=O(h^3)$。$a_ng_h$ 的导数以前述 $g_h$ 的主导导数乘 $c_n$，加上均匀低阶项。因此对实际正负零点使用同一互不相交配对及 Riemann 和论证，得到下界常数 $4A^2c_n^2s^2/\pi^2$。与嵌套分数结合即证明所列双边界。超出指定组合类的精确最优前导常数仍待确定。

## Cayley 标量均值的尖锐对数可积条件 {#ou-cayley-scalar-logarithmic-threshold}

`MODEL / ARGUED` 保持原有符号出现项律 $p_o=A/(b^2+\gamma_o^2)$，仅供应同一出现项的新鲜独立纯 Cayley 副本。记 $x_o=(1-\cos\theta_o)/2=1/(4\gamma_o^2+1)$、$q_o=1-x_o$。相位无关的停止数值分数协议须在每个出现项实现所求条件均值，且几乎必然停止。对于在 $0\le q<1$ 收敛的实级数 $f(q)=a_0+\sum_{n\ge1}a_nq^n$，若系数最终同号，同时具有有限原律平均副本成本 $C$ 与有限分数方差 $V$ 的协议存在，当且仅当
$$
\sum_{n\ge1}|a_n|\log(n+2)<\infty.
$$
对于任意符号的系数，该条件充分。

### 精确生存抽选

对供应的独立副本重复测量 $X$，负结果概率为 $x_o$。令 $U_n=\mathbb E_p q_o^n$、$U_0=1$、$K_n=\sum_{j=0}^{n-1}U_j$。零点计数给出
$$
U_n=O(\log(n+2)/\sqrt n),\qquad K_n=O(\sqrt n\log(n+2)).
$$
事实上由二进壳求和，$|\gamma|>G$ 的原律质量为 $O(\log(2+G)/G)$。取 $G=\sqrt n$，把剩余大于一的高度分为二进壳 $G/2^{j+1}<|\gamma|\le G/2^j$。每个质量至多 $O(2^j\log(n+2)/\sqrt n)$，且 $q_o^n\le\exp(-n x_o)\le\exp(-4^j/5)$。有界高度的贡献指数小。先对 $j$ 求和得 $U_n$ 界，再对 $n$ 求和得 $K_n$ 界。

令 $B=\sum_{n\ge1}|a_n|$。若 $B=0$，返回 $a_0$。否则以概率 $|a_n|/B$ 抽选 $n\ge1$，再以概率 $1/\sqrt n$ 独立激活，未激活时返回 $a_0$。激活后测量至首次负结果或 $n$ 个副本，以先到者为准。令 $I_n$ 指示 $n$ 次均为正结果。返回 $a_0+B\operatorname{sgn}(a_n)\sqrt n I_n$。由于在选中 $n$ 时激活并生存的概率为 $q_o^n/\sqrt n$，其条件均值恰为 $f(q_o)$，增量的一阶绝对矩条件界为 $B$。实际原律成本与二阶矩为
$$
C=B^{-1}\sum_n |a_n|K_n/\sqrt n,\qquad
\mathbb E_p(Y-a_0)^2=B\sum_n|a_n|\sqrt n U_n .
$$
所列对数条件使两者有限。每次选中的整数几乎必然有限，未激活与提前负结果的分支均作为原始批次计入。

### 同号系数的逆界

由 [中心分数配对不等式](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-stopped-scalar-optimum)，互不相交的出现项对满足 $\sum 2w|f(q_o)-f(q_{o'})|/|\theta_o-\theta_{o'}|\le\sqrt{CV}$，其中 $w=\min(p_o,p_{o'})$。由余项为 $O(\log H)$ 的 Riemann–von Mangoldt 公式，对充分大的固定宽度 $L$，充分高时的每个半开区间 $[H,H+L)$ 至少包含 $c_L\log H$ 个出现项。固定光滑计数增量 $L\log H/(2\pi)$ 超过两个端点余项。在互不相交的块 $[H,H+2L)$（$H=2Lk$）内跨两个半区间配对出现项。两端点高度不同，同高度的重数均处于同一半区间。每对满足 $w\gtrsim H^{-2}$，且 Cayley 相角间隔至多 $|\gamma_o-\gamma_{o'}|/(H^2+1/4)$。

设 $a_n=\sigma b_n$，其中固定 $\sigma=\pm1$、$b_n\ge0$。每对的候选均值差的绝对值为各单项式差的非负和。在整个块中 $q'(\gamma)=8\gamma/(4\gamma^2+1)^2\gtrsim H^{-3}$，且 $n\le H^2$ 时 $q(\gamma)^{n-1}\ge3/4$。故绝对斜率至少为某正固定常数乘 $H^{-3}\sum_{n\le H^2}n b_n$。不相交配对不等式迫使
$$
\sum_{H=2Lk\ge H_0}\frac{\log H}{H^3}\sum_{n\le H^2}n b_n<\infty.
$$
各项非负。用 Tonelli 互换求和后，对充分大的 $n$，$\sqrt n\le H\le2\sqrt n$ 的块贡献至少为某正固定常数乘 $b_n\log n$。这证明必要性。有限系数前缀是 $q$ 的多项式，可在预定有限数量 $X$ 位上取相应生存指标的线性组合，得到有界精确分数。从任一候选协议减去此有限分数保持矩有限，得到最终同号的结论。

### 正幂混合的精确条件

对于 $(0,1]$ 上的有限正测度 $\mu$，考虑均值 $c+\sigma\int x_o^t\,d\mu(t)$。其有限成本、有限方差的条件恰为
$$
\int_{(0,1]}\frac{d\mu(t)}t<\infty .
$$
对 $0<t\le1$，二项系数 $c_n(t)=(-1)^{n+1}\binom tn$ 非负、和为一，且 $x^t=1-\sum_{n\ge1}c_n(t)(1-x)^n$。当 $t<1$ 时，由有限二项式恒等式，第 $N$ 项后的剩余概率为 $\prod_{j=1}^N(1-t/j)\to0$。调和数 $H_n=\sum_{j=1}^n1/j$ 满足 $H_n=\int_0^1(1-q^n)/(1-q)\,dq$。非负 Tonelli 因而给出 $\sum_n c_n(t)H_n=\int_0^1(1-q)^{t-1}dq=1/t$。对 $\mu$ 积分系数得同号生存级数，其对数条件等价于所列逆矩。$t=0$ 的质量为常数贡献。

特别地，$f_a(x)=a\int_0^1t^{a-1}x^t dt$ 在此类中可精确求解，当且仅当 $a>1$。写 $L_x=\log(1/x)$，变量替换 $u=L_xt$ 得 $f_a(x)\sim\Gamma(a+1)L_x^{-a}$。对每个 $a>0$，该族具有公共尾极限零及有限总变差。临界混合 $a=1$ 因逆矩发散而排除。密度为 $t^{a-1}[\log(e/t)]^{-r}$、$a>0$ 时，精确条件为 $a>1$ 或 $a=1$ 且 $r>1$，这是逆矩积分中变量替换 $u=\log(e/t)$ 所得。所述标量制备计数相位副本并采用固定理想随机抽选。

## 由两个固定出现项源取得多个 Green 带宽 {#ou-green-fixed-source-bandwidths}

`MODEL / ARGUED` 令 $g_{\beta,h}$、$W_0,K,d$ 与 $\mathcal H_{\beta,h}$ 为 [精确 Green 窗口](ch03-s04-s09-s01-prime-jump-calibration.md#ou-prime-jump-exact-stopped-green) 中的量。在原出现项律中，固定正带宽 $\beta$ 的比为
$$
r_\beta(\gamma)=\frac{b^2+\gamma^2}{\beta^2+\gamma^2}
=1+xR_\beta(x),\qquad R_\beta(x)=\frac{4(b^2-\beta^2)}{1+(4\beta^2-1)x},
$$
其中 $x=(1-\cos\theta)/2$。其未归一化迹 $\widetilde F_\beta(t)=\mathbb E_p[r_\beta\cos(t\gamma)]$ 满足宽度为 $\beta$、原系数为 $A$ 的显式公式，因为 $p_o r_\beta=A/(\beta^2+\gamma_o^2)$。故
$$
\mathcal H_{\beta,h}\widetilde F_\beta(s)+A\int K(u)B(s+u)du
=A\sum_m\frac{\Lambda(m)}{\sqrt m}K(\log m-s).
$$
这使已有多宽度指数矩反演能在同一原出现项律下测量。[多宽度反演](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)

为构造 $R_\beta$ 的有界系数分数，令 $M=\max(1,4\beta^2)$、$m=\min(1,4\beta^2)$、$\eta=1-m/M$。分母等于 $M(1-\eta v)$，其中 $\beta\ge1/2$ 时 $v=1-x$，否则 $v=x$。按律 $(1-\eta)\eta^N$ 独立抽选 $N\ge0$。在 $N$ 个新鲜 Cayley $X$ 位上，令 $J$ 指示所有结果均为有利结果，$v=1-x$ 时有利指正，$v=x$ 时指负，空积为一。分数 $Z_\beta=4(b^2-\beta^2)J/m$ 的绝对值界为 $4|b^2-\beta^2|/m$，由几何求和知均值为 $R_\beta(x)$，每个出现项的平均 Cayley 成本为 $M/m-1$。此比因而无需另行供应零点分布或另一归一化常数。$\beta=b$ 时使用常系数一。

对一般系数 $a(\gamma)=c+xR$，$c>0$ 已知，设有同一出现项的新鲜有界分数 $Z_R$ 实现 $R$，且 $|Z_R|\le M_R$、逐点平均成本至多 $L_R$。前述构造提供预解式修正，[有限 Li 修正](#ou-li-clock-stopped-scalar-optimum) 提供另一实例。先做概率 $r=(1-\cos(h\gamma)+d)/(2+d)$ 的 Green 接受检验，拒绝时返回零。接受时测量一个新鲜 Cayley $X$ 位，其负指标 $I$ 概率为 $x$。取 $Y=c+IZ_R$，仅在 $I=1$ 时制备余项。若 $Y=0$ 返回零，否则用新鲜副本标准制备第 $k$ 时钟谐波，返回 $W=-2(2+d)YX_k/W_0$。其条件均值为 $a g_{\beta,h}$。因条件系数二阶矩为 $c^2+x(2cR+\mathbb E_o Z_R^2)$，故 $h=s/k\downarrow0$ 时分数二阶矩为 $4(2+d)c^2[D(h)+d]/W_0^2+O(1)$，此处由 Cayley 关系有 $\mathbb E_p[(1-\cos(h\gamma)+d)x]\le h^2/8+d=O(h^2)$。时钟计数为 $1+k^2[D(h)+d]/(2+d)+O(1)$，因 Cayley 正结果总给出 $Y=c$。Cayley 计数至多为 $(D(h)+d)/(2+d)+L_R\mathbb E_p[rx]=O(h\log(1/h))$。常数余项及 $R=0$ 的情形可省略相应未用的请求。

这些 Li 与预解式系数的 Green 总均值有界，由尖点得每个固定正相对价格下的前导方差与平均副本乘积 $A^2c^2s^2h^{-2}\log^2(1/h)$。这个前导常数在先测 Green 标记、再产生无偏实系数并使用标准新鲜谐波制备的组合类内最优。事实上若 $u_o=\Pr(Y\ne0\mid o)$、$v_o=\mathbb E_oY^2$，则 $a(o)^2\le u_ov_o$，且
$$
(C_{\rm clock}-1)\mathbb E W^2\ge
\frac{4(2+d)^2 k^2}{W_0^2}(\mathbb E_p r a)^2.
$$
由余项有界，$\mathbb E_p r a=c[D(h)+d]/(2+d)+O(h^2)$。高位符号分离的配对上，条件均值平方在总质量为 $h\log(1/h)$ 同阶的集合中有正固定倍数的 $h^{-2}$ 下界，故减去有界总均值的平方的相对影响渐近可忽略。得到匹配的受限常数。对任意固定正相对价格的非受限双源标量协议，前述中心配对论证给出同一归一化下界常数 $4/\pi^2$，因为固定重标壳上有 $a=c+O(h^2)$、$a'=O(h^3)$，且 Green 导数具有相同主导项。

### 光滑余项的有界成本读出

对于加权 Li 迹 $L_n=c_nF_b+G_n$，精确 Green 修正除了加上乘 $c_n$ 的已知阿基米德背景积分，还需减去 $\mathcal H_{b,h}G_n(s)$。余项等于 $\mathbb E_p[xR_n g_{b,h}]$，其中 $R_n$ 是有限 Li 余项，也等于 $\int K(u)(G_n''-b^2G_n)(s+u)du$。由 $C^2$ 界，固定 $n,b,s$ 时其为 $O(h)$。直接测量时，先取 Green 接受标记，再取 Cayley 负标记。只有两者均出现时才制备 $Z_R$，且仅其非零时用第 $k$ 谐波并返回 $-2(2+d)Z_RX_k/W_0$，其余返回零。精确均值是余项，分数平方矩至多 $4(2+d)^2M_R^2\mathbb E_p(rx)/W_0^2=O(1)$，时钟成本至多 $1+k^2\mathbb E_p(rx)=O(1)$，Cayley 计数有同前所述的上界。由此在原律下分离全部 Li 修正。最终原子泛函为
$$
\mathcal H_{b,h}L_n(s)-\mathcal H_{b,h}G_n(s)+Ac_n\int K(u)B(s+u)du
=\frac{n^2}{2}\sum_m\frac{\Lambda(m)}{\sqrt m}K(\log m-s).
$$
若仅需修正后的原子泛函，将单时钟 Green 分数乘 $c_n$ 即直接供应此读出。

## 极限量子支撑处的正标量成本 {#ou-positive-score-support-leakage}

`MODEL / ARGUED` 设有限维源对每个保留出现项供应 $\rho_o$ 的独立副本。设一列实际输入满足迹范数收敛 $\rho_{o_j}\to\rho_*$。记 $S$ 为 $\rho_*$ 的支撑上的正交投影、$\varepsilon_o=\operatorname{Tr}[(I-S)\rho_o]$。参数无关的自适应程序返回非负分数 $Y$，精确条件均值为 $f_o$，在每个实际输入上几乎必然停止。若 $f_{o_j}\to0$，则
$$
\Pr_o(Y>0)\le \varepsilon_o\mathbb E_oT,\qquad
C\mathbb E_pY^2\ge\left(\sum_{o:\varepsilon_o>0} p_o\frac{f_o}{\sqrt{\varepsilon_o}}\right)^2 ,
$$
其中 $C=\mathbb E_pT$，零泄漏项具有 $f_o=0$。零泄漏时，即使期望计数无穷，正分数概率亦为零。固定上限 $N$ 的尖锐概率界为 $1-(1-\varepsilon_o)^N$。

证明时，有限事件 $T\le N,Y\ge1/m$ 对应 $N$ 输入单位上的正效应，未用副本补齐。在收敛的实际输入列上其概率至多为 $mf_{o_j}$，故在极限为零。由正性，效应湮灭 $S^{\otimes N}$，所以对支撑在 $S$ 内的任一参考源，其概率为零。固定上限界来自对 $m$ 的并也湮灭此支撑。对于零与一之间的正泄漏，将实际态纯化为 $|a\rangle$，取参考纯化 $|b\rangle=(S\otimes I)|a\rangle/\sqrt{1-\varepsilon_o}$。其边缘态支撑在 $S$ 上，与 $a$ 的重叠平方为 $1-\varepsilon_o$。此参考是针对每个实际出现项的分析选择。

纯化固定初始记忆，在分析中保留丢弃的环境。在实际与参考次归一化向量为 $s_h,r_h$ 的经典历史处，取势 $v_h=|\langle r_h,s_h\rangle|^2/\|r_h\|^2$，若参考质量为零则取零。它介于零与实际质量之间。共同仪器经等距扩张使子历史内积和等于父历史内积，参考质量和等于父历史参考质量。Cauchy–Schwarz 证明子历史势和至少为父历史势。对连续经典结果，使用相对于共同支配测度的密度以及积分 Cauchy–Schwarz 不等式。共同信道在分析中保留纯化，并具有同一观测结果。在继续历史处，新输入使势乘 $1-\varepsilon_o$，损失至多为 $\varepsilon_o$ 乘其实际质量。

从势一开始并保留已停止历史，视界 $N$ 的总势至少为 $1-\varepsilon_o\mathbb E_o\min(T,N)$。由于事件 $T\le N,Y\ge1/m$ 对应的历史参考质量为零，总势至多为 $1-\Pr_o(T\le N,Y\ge1/m)$。取两个单调极限得到第一个不等式。若 $\varepsilon_o=0$，事件效应直接给出零概率。若 $\varepsilon_o=1$，正结果至少需一次查询，因为零查询概率与态无关且为零。对正输出事件应用 Cauchy–Schwarz 得 $f_o^2\le\varepsilon_o\mathbb E_oT\mathbb E_oY^2$，再对原律求和应用 Cauchy–Schwarz 得乘积界。在每个输入上测量 $\{S,I-S\}$、首次泄漏时返回一，可在任意固定上限达到概率界。无需假定参考输入上停止。

### 非负幂混合分数的精确逆平方矩

对于原有符号零点律，稀有事件概率 $x_o=1/(4\gamma_o^2+1)$ 是纯 Cayley 载体相对于其极限纯射线的泄漏。它也是解码擦除 $Z$ 输入相对于其极限坐标射线的泄漏。对于 $(0,1]$ 上有限正测度 $\mu$ 及零基线目标
$$
f_\mu(x)=\int_{(0,1]} x^t d\mu(t),
$$
在任一源上，允许任意自适应量子处理，同时具有有限原律平均输入计数和二阶矩的非负精确数值分数存在，当且仅当 $\int t^{-2}d\mu(t)<\infty$。

必要性由前述界要求 $\mathbb E_p[f_\mu(x)/\sqrt x]<\infty$。在 $0<t\le1$ 上一致有 $\mathbb E_p x^{t-1/2}\asymp t^{-2}$。事实上二进带 $H\le|\gamma|<2H$ 的计数为 $H\log H$ 同阶，原权重为 $H^{-2}$ 同阶，$x$ 为 $H^{-2}$ 同阶。对充分大 $k$ 的 $H=2^k$，带贡献求和一致可比于 $\sum_k k2^{-2kt}\asymp t^{-2}$。有限初始项一致有界。Tonelli 给出逆平方矩条件。

充分性使用每个副本概率为 $x$ 的泄漏位。令 $M=\mu((0,1])$、$b_k=\int(1-t)_k/k!\,d\mu(t)$，其中 $(v)_k$ 为上升阶乘。若 $M=0$ 返回零。否则抽取独立整数上限 $N$，尾概率 $s_k=\Pr(N>k)=b_k/(M\sqrt{k+1})$，$k\ge0$，它们非增，从一开始并趋于零。测试至首次泄漏或上限。在第 $k+1$ 次泄漏时返回 $M\sqrt{k+1}$，否则为零。二项展开给出 $x\sum_{k\ge0}(1-t)_k(1-x)^k/k!=x^t$，Tonelli 证明精确条件均值。对每个固定 $k$，$U_k=\mathbb E_p(1-x)^k=O(\log(k+2)/\sqrt{k+1})$，且 $D_k=\mathbb E_p[x(1-x)^k]=O(\log(k+2)/(k+1)^{3/2})$，由 [生存抽选](#ou-cayley-scalar-logarithmic-threshold) 的尾部估计及 $x e^{-kx}\le O((k+1)^{-1}e^{-kx/2})$ 得到。因此 $C=\sum_k s_kU_k$ 与 $\mathbb E_pY^2=\sum_k b_k^2D_k/s_k$ （略去零尾项）均由 $\sum_k b_k\log(k+2)/(k+1)$ 的常数倍控制。对于 $0<t\le1/2$，由 $0\le y\le1/2$ 上的对数界 $-y-y^2\le\log(1-y)\le-y$，乘积 $\prod_{j=1}^k(1-t/j)$ 一致可比于 $(k+1)^{-t}$。因此此乘积的加权和由积分 $\log x/x^{1+t}$ 知为 $t^{-2}$ 同阶。对于 $1/2\le t\le1$，由单调性一致有限。Tonelli 证明在逆平方矩条件下收敛。上限几乎必然有限，完整原出现项律保留。对数族 $a\int_0^1 t^{a-1}x^t dt$ 的非负分数阈值为 $a>2$。有符号分数的已证阈值为 $a>1$。

## 共同记录本征对中的非负标量信息 {#ou-native-common-erasure-positive}

`MODEL / ARGUED` 使用 [有序本征仪器](appendix-g-native-relative-rotation.md#ou-native-erased-scalar-trichotomy) 的固定已知良好 $X$ 型门址。令 $P_\gamma=|v_\gamma\rangle\langle v_\gamma|$。设生产者供应独立成对的输入，每对的两个原纯输入处于同一出现项，并共享一个公平的隐藏首次历史位。经已知解码器与擦除后，对态为
$$
\Omega_\gamma=\tfrac12(P_\gamma\otimes P_\gamma+XP_\gamma X\otimes XP_\gamma X).
$$
每对为一个计数源单位。在归一化 Bell 基底 $\Phi_\pm=(|00\rangle\pm|11\rangle)/\sqrt2$、$\Psi_\pm=(|01\rangle\pm|10\rangle)/\sqrt2$ 中，它等于
$$
\Omega_\gamma=\tfrac12(|\Phi_+\rangle+u|\Psi_+\rangle)(\langle\Phi_+|+u\langle\Psi_+|)+\tfrac12(1-u^2)|\Phi_-\rangle\langle\Phi_-|.
$$
故极限支撑为同坐标子空间 $\operatorname{span}\{|00\rangle,|11\rangle\}$，泄漏为 $r=u^2/2=2x(1-x)$，恰是测量两个坐标位的异同不匹配概率。[支撑泄漏定理](appendix-g-conditional-li-history.md#ou-positive-score-support-leakage) 即使允许对独立对的任意自适应量子使用，也给出 $\Pr(Y>0)\le r\mathbb E T$。

因此任何非负精确均值 $f_\mu(x)=\int_{(0,1]}x^t d\mu(t)$ 均满足 $C\mathbb E_pY^2\ge(\mathbb E_p[f_\mu(x)/\sqrt r])^2$。因实际支撑上 $r\asymp x$，逆平方矩条件 $\int t^{-2}d\mu(t)<\infty$ 必要。对于原目标 $x^t$，它也充分，构造如下。

当 $M=\mu((0,1])>0$ 时按律 $\mu/M$ 抽取 $t$。前述支撑定理对 $r^t$ 的停止稀有位程序使用上限尾概率 $(1-t)_k/[k!\sqrt{k+1}]$，返回均值 $r^t$ 的非负分数 $Z_t$。由 $r\asymp x$ 时同一二进计数估计，原律计数与二阶矩均在 $0<t\le1$ 上一致为 $O(t^{-2})$。对乘法修正，本征标量证明中的 theta 积分界也排除 $|\gamma|\le2$：该矩形上 $|z(z-1)|\le5$，故 $|\xi(z)-1/2|<5/45$。于是 $|u|<8/17$、$r<32/289$。令 $C_0(z)=2/(1+\sqrt{1-4z})$，即 Catalan 数生成函数。则 $x=(r/2)C_0(r/2)$。对于 $C_0(z)^t=\sum_{n\ge0}d_n(t)z^n$，恒等式 $z(\log C_0)'=((1-4z)^{-1/2}-1)/2$ 表明 $\log C_0$ 系数非负且常数项为零。指数展开给出 $0\le d_n(t)\le d_n(1)\le4^n$，对 $0<t\le1$ 一致成立。

独立以概率 $2^{-n-1}$ 取 $L=n\ge0$，用新不匹配位直到首次失败或 $n$ 次成功。令 $J_n$ 指示全部成功，含空积。分数 $D_t=2^{1-t}d_L(t)J_L$ 非负，均值为 $2^{-t}C_0(r/2)^t$，平均额外对计数至多一，由几何求和得二阶矩至多 $2/(1-8\cdot32/289)=578/33$。条件于 $t,o$ 使用独立流，乘积 $MZ_tD_t$ 具有所求精确条件均值，且逆平方矩有限时原律两矩有限。零测度无需输入。

有符号输出时，共同对具有精确逆一次矩判据。固定 $t$，对不匹配位应用有符号生存彩票，正权 $c_n(t)=(-1)^{n+1}\binom tn$ 之和为一。抽到 $n$ 后以概率 $1/\sqrt n$ 启用，启用时返回 $W_t=1-\sqrt n I_n$，其中 $I_n$ 指示连续 $n$ 次不发生不匹配（首次不匹配即停止）。否则返回一。于是 $\mathbb E_o W_t=r^t$。写 $U_n^{(r)}=\mathbb E_p(1-r)^n$、$K_n^{(r)}=\sum_{j<n}U_j^{(r)}$。由 $r\asymp x$ 的同一生存界得 $\sqrt n U_n^{(r)},K_n^{(r)}/\sqrt n=O(\log(n+2))$。故原律下的对计数 $\sum_n c_n(t) K_n^{(r)}/\sqrt n$ 与二阶矩（至多 $2+2\sum_n c_n(t)\sqrt n U_n^{(r)}$）均由 $\sum_n c_n(t)H_n=1/t$ 在 $t$ 上一致为 $O(1/t)$。按 $\mu/M$ 抽取 $t$ 后，独立乘积 $MW_tD_t$ 的条件均值为 $f_\mu(x)$，由条件于 $o,t$ 的 $D_t^2$ 一致矩界可知 $\int t^{-1}d\mu(t)<\infty$ 时计数及二阶矩均有限。必要性来自纯 Cayley 的逆一次矩判据，因为每个独立共同对可由两个纯输入施加一个共同公平翻转来模拟。

实际本征仪器在生产者可暂时访问两个首次结果记录时可产生共享源。运行两个有序仪器，仅当两个首次结果相同时接受该对，擦除其共同值并保留已知末态平面解码器。每个首次位独立于出现项且公平，故接受概率为 $1/2$。每次尝试均计两槽时，每个接受对耗费四个原纯输入及八个投影槽。此相等检验与暂时记录访问属于供应的生产者契约。

对此非负零尾极限分数构造，完美共享至关重要。在插值 $\Omega_{\kappa,\gamma}=\kappa\Omega_\gamma+(1-\kappa)\mathcal D_X(P_\gamma)^{\otimes2}$ 中，$0\le\kappa<1$ 时极限态正定，其零泄漏排除任一某处为正的非负零尾极限目标。$\kappa=1$ 时精确正混合阈值为上述逆平方矩条件。完美共享源的纯恢复仍不可能。对任意固定有限对数，纯成功映射与 $v_\gamma$ 的共线条件利用各保留分支的纯积振幅，是 $\gamma$ 的有理多项式恒等式。消去分母并利用无限不同实际高度，使恒等式对所有实 $\gamma$ 成立。然而在 $\gamma$ 与 $1/(4\gamma)$ 处对态相同，因为 $Xv_\gamma$ 是后者的射线。一般 $\gamma$ 下目标纯输出不同，故成功输出只能在一般点消失，从而恒等消失。补齐每个有限停止并取可数并，即得到实际出现项上的所述障碍。

### 独占经典标记控制正输出边界

在良好本征 $X$ 门址中，设首次公平历史位 $B$ 由经典有限标记 $t$ 隐藏，$k_{tb}=\Pr(t\mid B=b)$ 与出现项无关。令 $m_t=(k_{t0}+k_{t1})/2$，当 $m_t>0$ 时令 $\lambda_t=(k_{t0}-k_{t1})/(k_{t0}+k_{t1})$。带标记的解码态为这些加权双历史混合的直和。其极限支撑在每个歧义标记（$|\lambda_t|<1$）上为全部量子位，在每个独占标记（$|\lambda_t|=1$）上为纯坐标射线。故泄漏为 $h x$，其中 $h=\sum_{|\lambda_t|=1}m_t$。支撑定理给出 $\Pr(Y>0)\le h x\mathbb E T$。若 $h=0$，非负零尾极限分数均消失。若 $h>0$，等待独占标记，反转其已知翻转并测量稀有事件位 $x$，每个有效位的平均原始计数为 $1/h$。由此正混合的逆平方矩判据为精确条件，下界为 $C\mathbb E_pY^2\ge h^{-1}(\mathbb E_p[f_\mu(x)/\sqrt x])^2$。在本征 $Z$ 门址上，两个隐藏历史趋于同一参考射线，故任一标记信道的泄漏均为 $x$，坐标位直接供应正混合构造。

## 带标签的 Bloch 信息与精确资源价格 {#ou-tagged-bloch-resource-gram}

`MODEL / ARGUED` 第 $i$ 次源调用在经典标签 $t$ 下供应 Bloch 向量为 $A_{it}r$ 的量子位，其中 $r\in\mathbb R^3$、$\|r\|\le1$，已知标签质量 $m_{it}>0$ 之和为一且独立于 $r$。矩阵为已知保幺量子位映射。各调用在给定共同输入 $r$ 时独立。要求在整个球上精确有符号标量均值 $a_0+a^{\mathsf T}r$。定义
$$
G_i=\sum_t m_{it}A_{it}^{\mathsf T}A_{it},\qquad H=\sum_iG_i,\qquad
\Phi_a(H)=\begin{cases}a^{\mathsf T}H^+a,&a\in\operatorname{ran}H,\\+\infty,&\text{其他情形}.\end{cases}
$$
对任意固定有限调用列表，允许联合测量及任意独立初始辅助系统时，最小最坏输入方差恰为 $\Phi_a(H)$。达到该值的分数仅使用各自校准的谱测量。零目标系数仅需常数 $a_0$。$\ker H$ 中的方向经每个正质量条件映射均消失，沿该方向取充分小的相反位移即证值域条件。

在极大混合输入处，联合经典—量子密度 $\tau_0$ 在给定标签支撑上严格正定。其沿 $v$ 的导数为 $(\tau_0L_v+L_v\tau_0)/2$，其中在标签串上 $L_v=\sum_i(A_{i,t_i}v)\cdot\sigma_i$。独立性与 Pauli 平方恒等式给出 $\operatorname{Tr}(\tau_0 L_v^2)=v^{\mathsf T}Hv$。对中心化数值分数 $Y-a_0$，其 POVM 一阶与二阶矩算子 $B,D$ 由算子 Schwarz 不等式（亦可用投影测量扩张）满足 $D\ge B^2$。对精确均值微分给出 $a^{\mathsf T}v=\operatorname{Re}\operatorname{Tr}(\tau_0 B L_v)$。于是
$$
(a^{\mathsf T}v)^2\le\operatorname{Var}_0(Y)\,v^{\mathsf T}Hv .
$$
零输入处方差有限，且其有限维密度严格正定，保证上述矩运算。可行时取 $v=H^+a$。每次调用测量 $(A_{it}v)\cdot\sigma$ 并将结果求和，最后加一次 $a_0$。均值恰为目标，方差为
$$
a^{\mathsf T}H^+a-\sum_i(r^{\mathsf T}G_iv)^2 .
$$
极大混合输入处取等，证明含奇异 Gram 的极小极大定理。

### 可寻址源选择下的价格分配

设有限种类型 $j$ 具有 Gram $G_j$ 与已知正单次价格 $d_j$。预算 $B$ 下固定确定调用表的精确风险是对满足 $\sum_jd_jn_j\le B$ 的非负整数计数取 $\Phi_a(\sum_j n_jG_j)$ 的最小值。对连续价格分配令 $F_j=G_j/d_j$，并定义
$$
\Gamma_a=\min_{w_j\ge0,\ \sum_jw_j=1}\Phi_a\left(\sum_jw_jF_j\right)
=\sup_v\left(2a^{\mathsf T}v-\max_jv^{\mathsf T}F_jv\right).
$$
对处于各 $F_j$ 值域张成空间的非零 $a$，函数 $2a^{\mathsf T}v-\max_jv^{\mathsf T}F_jv$ 由强制性在该空间上取得最大值。其次梯度条件给出 $a=\sum_jw_jF_jv$，其中 $w$ 支撑于达到最大值的类型。写 $M=\sum_jw_jF_j$，则 $Mv=a$ 且 $\Phi_a(M)=a^{\mathsf T}v=\max_jv^{\mathsf T}F_jv$。对半正定 $M'$，变分恒等式 $\Phi_a(M')=\sup_v(2a^{\mathsf T}v-v^{\mathsf T}M'v)$ 给出每种分配的匹配下界。对非零可行 $a$，优化 $v$ 的尺度得到比值形式 $\Gamma_a=\sup_{v:\max_jv^{\mathsf T}F_jv>0}(a^{\mathsf T}v)^2/\max_jv^{\mathsf T}F_jv$。当 $a=0$ 时原问题及所显示的变分对偶均为零。当 $a$ 位于张成空间外时原问题为无穷，沿公共核中与 $a$ 内积非零的方向缩放使变分对偶为无穷。特别地，这些值包括全零 Gram 的设计。

在 $B>0$ 的一致期望价格界 $\sup_r\mathbb E_r C\le B$ 下，最优极小极大方差恰为 $\Gamma_a/B$，包括依经典观测选择下一地址、保留有限维量子记忆且执行联合测量的有限时域协议。证明自适应下界时考虑零输入处方向信息
$$
\mathcal I_v(\tau)=\sup_{L=L^\dagger}\{2\operatorname{Tr}(\partial_v\tau\,L)-\operatorname{Tr}(\tau L^2)\}.
$$
公共的参数无关信道由其保幺伴随的算子 Schwarz 不等式收缩该信息。在经典历史处，设次归一化记忆为 $\tau_h$，局部密度支配保证其方向导数位于其支撑上。接入独立制备的类型 $j$ 源使信息增加 $\operatorname{Tr}(\tau_h)v^{\mathsf T}G_jv$。这是因为其零均值方向对数导数与记忆导数相加，交叉项消失。公式对经典历史逐块成立，连续结果时积分。用空调用填充已停止历史并逐步应用收缩，最终信息至多为 $\mathbb E_0 \sum_k v^{\mathsf T}G_{J_k}v$。有限时域内各源因子在局部被其零输入密度乘以 $(1\pm\|r\|)$ 的上下界控制，故有限方差分数的微分可由支配关系推出，且公共仪器保留该关系。对经典输出应用 Cauchy–Schwarz 得
$$
(a^{\mathsf T}v)^2\le \operatorname{Var}_0(Y)\,\mathbb E_0 C\,\max_j v^{\mathsf T}F_jv .
$$
对方向取上确界即得下界。

为达到此界，使用最优分配 $w$，置 $S=\sum_jw_j/d_j$、$p_j=w_j/(d_j S)$、$\bar d=1/S$。取 $N=\lceil B/\bar d\rceil$ 个独立潜在槽，各以概率 $q=B/(N\bar d)$ 启用。启用槽以概率 $p_j$ 选择 $j$ 并记录地址及标签。未启用槽可表示为固定独立占位量子位并输出零增量，不调用源。其扩展标签信息为 $q\sum_jp_jG_j$。对全体 $N$ 槽应用固定列表定理，以每个输入上期望价格 $B$ 达到风险 $\Gamma_a/B$。价格计入已声明的源单位及投影。分数测量及独立理想随机抽取属于供应操作。共同价格 $d$ 下允许 $N$ 次调用时，可取 $q=1$，独立随机地址在硬计数上限下也达到连续最优值 $\Gamma_a/(Nd)$。不同价格时，期望价格构造的实际成本可能超过预算。无标签的 $X,Z$ 退相干信道价格分别为一、二，预算二下目标为 $r_x+r_z$，存在硬预算缺口。任意硬预算协议均可填充为以概率 $p$ 读取两个 $X$ 符号，或以概率 $1-p$ 读取一个 $Z$ 符号，初始地址独立于输入选择。各分支内状态对易，故条件于完整符号并对两个 $X$ 指标平均不增大损失。整个 Bloch 球上的无偏性迫使分支均值为 $c_X+r_x/p$ 及 $c_Z+r_z/(1-p)$，且 $pc_X+(1-p)c_Z=0$。两个 $X$ 符号的三个二项概率构成至多二次多项式的基，故对称分数唯一为 $c_X+(X_1+X_2)/(2p)$，而 $Z$ 分数为 $c_Z+Z/(1-p)$。在输入与输出符号反转下取平均消去常数且不增大最坏方差。所得方差为
$$
\frac1{2p}+\frac1{1-p}+\frac{r_x^2}{2p}-(r_x+r_z)^2 .
$$
写 $b=1/(2p)$，末尾二次型在单位圆盘上的最大值为其正的最大特征值 $(b-2+\sqrt{b^2+4})/2\ge(\sqrt{17}-3)/4$。前两项最小值为 $3/2+\sqrt2=\Gamma_a/2$，故精确硬预算最优值严格大于期望价格最优值。此预算下每个确定分配均不可识别目标。

### 排他记录与校准的原律方差

对由经典标签独立隐藏的公平 Pauli 翻转 $W\in\{X,Z\}$，按前述构造用 $m_t,\lambda_t$ 表示标签质量与后验差。Gram 沿 $W$ 特征值为一，横向特征值为 $M_2=\sum_t m_t\lambda_t^2$。排他质量 $h=\sum_{|\lambda_t|=1}m_t$ 给出至多 $N$ 次新调用的最优精确纯射线恢复概率 $1-(1-h)^N$，且 $h>0$ 时几乎必然恢复的最小平均计数为 $1/h$。每个实际 Cayley 出现项对应两个不同隐输出射线。给定不含排他标签的任意标签串，乘积态严格正定。其上任何成功 CP 映射的输出支撑独立于出现项，等于其 Kraus 算子值域的张成空间。要求不同纯目标射线因而迫使该映射为零。首次出现排他标签时可撤销已知翻转。通过填充有限停止证明上限界，求和失败概率证明平均计数下界，包括 $h=0$ 时的不可行性。在本征两槽仪器上，对 $0<M_2<1$，具有能见度 $\pm\sqrt{M_2}$ 的对称二元噪声标签与以概率 $M_2$ 揭示该位的标签有相同 Gram，排他质量分别为零与 $M_2$。

原有符号零点律给出单个原副本上的第二个精确优化。在实 Cayley 标架中写 $r_o=(u_o,0,z_o)$、$z_o=2x_o-1$。符号配对给出 $\bar r=(0,0,\zeta)$、$\zeta=\mathbb E_p z_o\in(-1,0)$，因为已认证的界 $|\gamma_o|>1$ 给出 $x_o<1/5$。精确标量 $\zeta$ 为校准数据，其名称可由已认证的有限前缀质量计算，因为 $\mathbb E_p x_o$ 的省略贡献不超过省略概率。设在实平面上的供应映射为 $(u,z)\mapsto(\alpha_t u,\beta_t z)$，并有已知标签质量 $m_t$。要求逐出现项精确均值 $a_0+a_xu_o+a_zz_o$ 时，原律下的最小实际数值方差恰为
$$
V_*=\frac{a_x^2}{J_x}+\frac{a_z^2}{J_z},\qquad
J_x=\sum_t m_t\alpha_t^2,\qquad J_z=\sum_t\frac{m_t\beta_t^2}{1-\zeta^2\beta_t^2}.
$$
分母为零时仅允许对应系数为零，并省略该项。证明时减去整体均值 $a_0+\zeta a_z$。标签 $t$ 处中心化一阶矩算子为 $B_t=c_t I+b_{tx}X+b_{ty}Y+b_{tz}Z$。$u_o$ 的双符号及无限多个不同 $z_o$ 使仿射系数约束精确为
$$
\sum_t m_tc_t=-\zeta a_z,\qquad
\sum_t m_t\alpha_t b_{tx}=a_x,\qquad
\sum_t m_t\beta_t b_{tz}=a_z.
$$
令 $k_t=c_t+\zeta\beta_t b_{tz}$，$\rho_{\mathrm{avg},t}$ 为标签 $t$ 的平均输出态，矩下界 $\sum_t m_t\operatorname{Tr}(\rho_{\mathrm{avg},t} B_t^2)$ 成为 $m_t[k_t^2+b_{tx}^2+b_{ty}^2+(1-\zeta^2\beta_t^2)b_{tz}^2]$ 的和。$k$ 的约束为零均值。取 $k=b_y=0$，以加权 Cauchy–Schwarz 最小化剩余两平方。在有效分量上最优系数为 $b_{tx}=a_x\alpha_t/J_x$、$b_{tz}=a_z\beta_t/[(1-\zeta^2\beta_t^2)J_z]$。测量 $B_t$ 自身并加回整体均值达到该实际方差。方差包含原出现项间的目标变化。

本征 $X$ 有 $(\alpha_t,\beta_t)=(1,\lambda_t)$，本征 $Z$ 有 $(\lambda_t,1)$。对目标 $z_o$，前述相同 Gram 的两个 $X$ 标签信道分别具有实际方差 $1/M_2-\zeta^2$ 与 $(1-\zeta^2)/M_2$。其差严格为 $\zeta^2(1/M_2-1)>0$。这两个信道还具有不同排他质量及相应不同的[非负分数阈值](#ou-native-common-erasure-positive)。独立重抽出现项的重复批次使平均分数方差按批次数下降。同一出现项的重复副本保留出现项间方差。

对同一出现项的两个纯 Cayley 副本，写 $\eta=\mathbb E_p z_o^2$。精确双副本最小值为
$$
V_2=a_x^2(1-\eta/2)+a_z^2((1+\eta)/2-\zeta^2)
=\tfrac12(V_1+\operatorname{Var}_p(a_xu_o+a_zz_o)),
$$
其中 $V_1=a_x^2+(1-\zeta^2)a_z^2$。为验证下界，将减去 $a_0$ 的一阶矩算子压缩到 Bell 坐标 $(\Phi_+,\Phi_-,\Psi_+)$ 的实对称子空间。输入向量为 $(1,z_o,u_o)/\sqrt2$。与复共轭取平均保留一阶矩且不增大二阶矩二次型。利用 $u_o^2+z_o^2=1$，双符号与无限多个不同 $z_o$ 上的仿射均值迫使实对称矩阵对角元为 $(-k,k,k)$，非对角元为 $B_{01}=a_z$、$B_{02}=a_x$、$B_{12}=0$。平方后取平均得二阶矩 $k^2+a_x^2(1-\eta/2)+a_z^2(1+\eta)/2$。减去均值平方 $\zeta^2a_z^2$ 并取最优 $k=0$。对 $a_xX+a_zZ$ 的两次单独测量取平均即达到此值。

在本征应用中，每次独立寻址的完全或部分保留双投影调用具有已声明的原副本加两槽价格。一致有限调用表与期望价格定理需要可寻址的源选择器。圆弧体输运附录中的固定整数词编译器以其守卫素数资源实现另一种有限调用表契约。不可变的首个启用列表具有已述周期障碍。[本征投影价格](appendix-g-native-relative-rotation.md#ou-native-projection-price) · [有序整数执行](appendix-a-arc-body-transport.md)
