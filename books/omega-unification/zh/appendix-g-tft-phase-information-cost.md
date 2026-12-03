# TFT 素数相位预算与尖锐自适应风险 {#ou-tft-phase-information-cost}

`MODEL / ARGUED` [增长素数集的奇偶校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)使一次完整 TFT 调用的信号增大，但每次也要计算更多素数相位。如果把每个声明的素数坐标计为一个单位，给定总预算能达到怎样的错误率？答案由一个固定有限素数集的最优效率决定，即使允许根据过去的记录自适应选取制备并提前停止，也不能改善其渐近常数。下面给出完整书面推导；这些模型内结论未在本书形式化。

## 制备接口与逐路径预算 {#ou-tft-phase-budget-model}

沿用[完整三槽乘积及其精确符号模拟器](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)，并使用其中引用的冻结经典 RH [@thm-ou-ch03-imported-rh]。所有对数为自然对数。对充分大的 $T$，记

$$
L=\log T,\qquad H=\lfloor\log\log T\rfloor,\qquad
Y=\left\lfloor\frac{L}{20H}\right\rfloor,\qquad
\mathcal P_Y=\{p\le Y:p\text{ 为素数}\}.
$$

每次调用先声明非空 $P\subseteq\mathcal P_Y$，并选择实际逐点定义的实三角多项式 $f\in\mathcal C_T(P)$，其中

$$
|f(\theta)|\le1,\qquad \int f\,d\theta=0,\qquad
\widehat f(m)=0\ \text{若有 }|m_p|\ge H.
$$

积分使用 $P$ 维角环面的归一化 Haar 测度。选择可以依赖过去的全部记录和不依赖 $h$ 的私人随机性，但必须在本次隐藏纵坐标抽出之前完成。随后从 $0<\gamma\le T$ 的零点纵坐标中按解析重数均匀独立重抽，给定固定假设 $h\in\{\pm1\}$，制备奇偶符号

$$
\mathbb E[\tau\mid\gamma,h,P,f]=h f((\gamma\log p)_{p\in P}),\qquad
\mu_T(f)=\frac1{N(T)}\sum_{0<\gamma\le T}f((\gamma\log p)_{p\in P}).
$$

两个新鲜独立公平掩码生成三个槽的符号，执行既定的 $XY^{-1}Z$。调用只提供新鲜完整旋转器的普通操作，隐藏纵坐标、偏移、掩码和控制记录；不能读取中间槽，也不提供设置的相干叠加访问。给定过去记录和已选设置，符号的条件均值恰为 $h\mu_T(f)$，两槽边缘仍然均匀。此前的模拟器用这枚符号和公平掩码复原完整调用，定向 $j$ 探针反向提取符号。因而任意辅助系统、已知插入操作及其反馈，都是相应自适应符号实验的不依赖 $h$ 的处理；直接提取符号也可实现。

第 $i$ 次声明 $P_i$ 的成本为 $|P_i|$，即使 $f_i$ 忽略其中某些坐标也照计。允许停止，但两种假设下均要求几乎必然满足

$$
\sum_{i\le\nu}|P_i|\le B_T.
$$

这是逐路径上界，故调用数至多 $\lfloor B_T\rfloor$。停止规则本身不依赖未知 $h$；停止时刻的分布可以经观测依赖 $h$。记 $R_T(B_T)$ 为所有这些策略与判决的等先验错误率下确界。

## 尖锐预算定理 {#ou-tft-phase-budget-theorem}

对任意固定非空有限素数集 $P$，在独立均匀角变量上定义

$$
G_P(\theta)=2\sum_{p\in P}\log p\sum_{k\ge1}p^{-k/2}\cos(k\theta_p),\qquad
b(P)=\min_{m\in\mathbb R}\mathbb E_{\rm Haar}|G_P-m|.
$$

则存在一个固定非空有限集 $P_*$，使

$$
0<e_*:=\max_{\substack{P\text{ 为非空}\\\text{有限素数集}}}
\frac{b(P)^2}{|P|}
=\frac{b(P_*)^2}{|P_*|}<\infty.
$$

若 $B_T/L^2\to\beta\in[0,\infty)$，则在上述完整调用与逐路径预算模型中，

$$
\boxed{\displaystyle R_T(B_T)\longrightarrow\Phi(-\sqrt{\beta e_*})}.
$$

这里 $\Phi$ 为标准正态分布函数。特别地，对固定 $0<\delta<1/2$，令 $z_\delta=\Phi^{-1}(1-\delta)$，达到错误率至多 $\delta$ 的最小整数相位预算满足

$$
B_\delta(T)\sim\frac{z_\delta^2}{e_*}(\log T)^2.
$$

固定 $P_*$ 上的平衡中位数阈值经费耶尔平滑后重复使用，达到此常数。这里证明最大值由某个有限集取到，并不识别该集。以下依次证明中位数对偶、有限集取到性、一致算术校准、自适应下界和达到性。

## 中位数对偶与有限最优素数集 {#ou-tft-phase-median-efficiency}

对任意可测 $|f|\le1$ 且 $\mathbb Ef=0$，以及任意实数 $m$，

$$
\mathbb E(fG_P)=\mathbb E[f(G_P-m)]\le\mathbb E|G_P-m|.
$$

将 $f$ 反号也允许，故这给出绝对值上界。每个单坐标级数绝对一致收敛。写 $r=p^{-1/2}$，其和为

$$
g_p(\theta)=2\log p\,\frac{r\cos\theta-r^2}{1-2r\cos\theta+r^2}.
$$

分式对 $x=\cos\theta$ 的导数为 $r(1-r^2)/(1-2rx+r^2)^2>0$。均匀角的余弦无原子，故 $g_p$ 无原子；给定其他坐标后，$G_P$ 仍无原子。函数 $m\mapsto\mathbb E|G_P-m|$ 连续且趋于无穷，其极小点正是中位数。取其中一个 $m_P$，无原子性给出

$$
\Pr(G_P>m_P)=\Pr(G_P<m_P)=\tfrac12.
$$

因此 $s_P=\operatorname{sgn}(G_P-m_P)$ 平衡，且

$$
\mathbb E(s_PG_P)=\mathbb E|G_P-m_P|=b(P).
$$

这证明 $b(P)$ 恰为全部可测平衡有界函数的最大绝对配对值。此处放宽函数类只用于 Haar 对偶和后面的平滑；实际制备仍受傅里叶支撑限制。

坐标与谐波的正交性给出

$$
\mathbb EG_P=0,\qquad
\mathbb EG_P^2=\sum_{p\in P}v_p,\qquad
v_p=\frac{2(\log p)^2}{p-1}\longrightarrow0.
$$

取 $m=0$ 并用 Cauchy–Schwarz，得到 $b(P)^2\le\sum_{p\in P}v_p$。给定 $\varepsilon>0$，选有限首部 $F$，使 $p\notin F$ 时 $v_p\le\varepsilon$，则

$$
\frac{b(P)^2}{|P|}\le\frac{\sum_{p\in F}v_p}{|P|}+\varepsilon.
$$

所以当 $|P|\to\infty$ 时，这个效率对所有这样的 $P$ 一致趋零；同时它不超过有限的 $\sup_p v_p$。单素数的正值将在下面直接算出，故效率上确界严格为正。

取逼近该上确界的素数集序列。其基数有界，取子列令基数恒为 $n$。按从小到大排列素数，再逐坐标取子列，每个坐标要么恒定，要么逃向无穷。令 $Q$ 为恒定坐标构成的集。把这些坐标耦合为相同的独立角变量；逃逸项的方差之和趋零，故 $G_P\to G_Q$ 于 $L^2$，其中 $G_\varnothing=0$。对任意可积耦合 $X,Y$，三角不等式给出

$$
\left|\inf_m\mathbb E|X-m|-\inf_m\mathbb E|Y-m|\right|
\le\mathbb E|X-Y|.
$$

因而该子列的效率趋于 $b(Q)^2/n$。若 $Q$ 空，这个极限为零；若 $0<|Q|<n$，则 $b(Q)^2/n\le e_*|Q|/n<e_*$。两者都矛盾。故全部坐标恒定，所得固定集 $P_*$ 取到最大值。

**单素数的精确比较。** $g_p$ 随余弦严格递增，所以中位数是余弦为零时的值

$$
m_{\{p\}}=-\frac{2\log p}{p+1},\qquad
s_{\{p\}}(\theta)=\operatorname{sgn}(\cos\theta).
$$

均匀角下偶次谐波的配对为零，而

$$
\mathbb E[\operatorname{sgn}(\cos\Theta)\cos((2j+1)\Theta)]
=\frac2\pi\frac{(-1)^j}{2j+1}.
$$

将绝对收敛的 $g_p$ 级数逐项积分，得到

$$
b(\{p\})=\frac{4\log p}{\pi}
\sum_{j\ge0}\frac{(-1)^jr^{2j+1}}{2j+1}
=\frac{4\log p}{\pi}\arctan r.
$$

特别地 $b(\{3\})=2\log3/3$，故 $e_*\ge4(\log3)^2/9>0$。原始余弦 $f=\cos\theta$ 的配对为 $\log p/\sqrt p$，阈值与它的比为 $4\arctan r/(\pi r)>1$：$\arctan r$ 在 $[0,1]$ 严格凹，内点位于端点连线 $\pi r/4$ 之上。此比较没有断言单素数在全部素数集中最优。

## 从 Haar 效率到一致算术效率 {#ou-tft-phase-uniform-calibration}

把 $f\in\mathcal C_T(P)$ 延拓为忽略其余素数坐标的函数，即属于此前的完整类 $\mathcal C_T$。[增长频带的一致 Landau 估计](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)因此给出

$$
\mu_T(f)=-a_T\langle f,G_P\rangle+O(T^{-1/2}),\qquad
a_T=\frac{T}{2\pi N(T)},\qquad a_TL\to1.
$$

余项常数对所有允许的 $P,f$ 一致；外部坐标因 $f$ 平衡且每个 $g_p$ 均值为零而不贡献配对。$G_P$ 中 $k\ge H$ 的项也与 $f$ 正交。这里使用的算术输入、尖锐高度截断和零点计数归一化均已在所引小节给出。

定义有限高度效率

$$
e_T=\max_{\substack{\varnothing\ne P\subseteq\mathcal P_Y\\f\in\mathcal C_T(P)}}
\frac{L^2\mu_T(f)^2}{|P|}.
$$

非空子集只有有限多个，每个多项式类有限维、闭且有界，故最大值取到。对偶上界与一致余项给出

$$
\sqrt{e_T}\le a_TL\sqrt{e_*}+O(L/\sqrt T).
$$

反向固定上面取到最优的 $P_*$。对充分大 $T$，$P_*\subseteq\mathcal P_Y$。使用角归一化费耶尔核

$$
K_H(u)=\frac1H\left|\sum_{j=0}^{H-1}e^{iju}\right|^2,\qquad
f_T=\left(\prod_{p\in P_*}K_H\right)*s_{P_*}.
$$

核非负、积分为一，所以 $f_T$ 实值、逐点绝对值不超过一且保持零均值；其频率满足 $|m_p|<H$。固定维数下，费耶尔核为近似恒等核：远离原点的质量趋零，而 $L^1$ 平移连续性控制原点附近的卷积误差。因此 $f_T\to s_{P_*}$ 于 $L^1$。$G_{P_*}$ 有界，故 $\langle f_T,G_{P_*}\rangle\to b(P_*)$。代回一致校准即得

$$
e_T\longrightarrow e_*.
$$

另记 $q_T=\max_{P,f}|\mu_T(f)|$。延拓到完整类给出 $q_T\le A_T\to0$，上面的固定集又给出 $q_T>0$ 对充分大 $T$ 成立。所有这些估计都是设置上的一致估计，所以给定任意过去记录、选定本次 $P_i,f_i$ 后仍成立。

## 自适应停止的尖锐下界 {#ou-tft-phase-adaptive-converse}

取任意一列满足预算的策略。用精确模拟器将其放到符号实验中；允许判决看到全部符号只会降低最优风险。给定过去和本次设置，用已知符号重标记，使新符号 $Z_i$ 的条件均值为 $hs_i$，其中 $s_i=|\mu_T(f_i)|$；零均值时取公平符号。设置与其他随机化的条件核均不依赖 $h$。逐路径有

$$
0\le s_i\le q_T,\qquad
\sum_{i\le\nu}s_i^2\le
\frac{e_T}{L^2}\sum_{i\le\nu}|P_i|\le
V_T:=\frac{e_TB_T}{L^2}.
$$

为得到对所有停止规则统一的比较，在原策略停止后追加人工符号。每一步的偏差平方取 $q_T^2$ 与尚缺的平方和之较小值，直到总和恰为确定的 $V_T$。人工符号在假设 $h$ 下也具有条件均值 $hs_i$。随后追加零偏差符号，使整个记录长度固定为

$$
M_T=\lfloor B_T\rfloor+\left\lceil\frac{V_T}{q_T^2}\right\rceil+1.
$$

长度上界来自原调用至多 $\lfloor B_T\rfloor$ 次，以及人工补足至多 $\lceil V_T/q_T^2\rceil$ 次。这些附加符号只存在于更有信息的比较实验，不记为原模型的免费调用。原记录可由增强记录删除附加部分恢复，原判决可忽略它们，所以增强实验的最优风险不大于原策略的风险。

在同一个固定长度记录空间上，令参考律 $Q_T$ 将每次新符号变为条件公平符号，保持设置、停止与私人随机化的条件核不变。$s_i$ 在 $Z_i$ 生成前可预测。由于最终 $q_T<1$ 且长度有限，原符号实验与参考律相互绝对连续；在两种假设下几乎必然成立的预算约束也在 $Q_T$ 下成立。于是补足后的平方和在 $Q_T$ 下亦恰为 $V_T$。

不依赖 $h$ 的条件核在似然中抵消，故增强实验相对于 $Q_T$ 的密度为

$$
D_h=\prod_{i=1}^{M_T}(1+hs_iZ_i),\qquad
S_T=\sum_{i=1}^{M_T}s_iZ_i.
$$

这包含自适应选择和停止概率；不要求停止时刻在两种假设下同分布。对最终 $q_T\le1/2$，逐项 Taylor 展开给出统一的逐路径界

$$
\log D_h=hS_T-\frac{V_T}{2}+E_h,\qquad
|E_h|\le C\sum_i s_i^3\le Cq_TV_T.
$$

现在设 $B_T/L^2\to\beta<\infty$，故 $V_T\to v:=\beta e_*$。以下直接验证 $Q_T$ 下的正态极限，不需要随机时刻的截断定理。对固定实数 $u$，令

$$
U_k=\exp\!\left(iu\sum_{i\le k}s_iZ_i+
\frac{u^2}{2}\sum_{i\le k}s_i^2\right).
$$

给定第 $k$ 枚符号之前的全部历史，公平性给出的条件乘子为

$$
e^{u^2s_k^2/2}\cos(us_k)=1+O_u(s_k^4).
$$

因此 $\mathbb E(U_k-U_{k-1})$ 的绝对值不超过 $C_u e^{u^2V_T/2}\mathbb E s_k^4$；先对符号、再对设置随机化取条件期望即可。把这 $M_T$ 项相加，使用 $U_0=1$ 及 $\sum s_i^4\le q_T^2V_T$，得到

$$
|\mathbb E_{Q_T}U_{M_T}-1|
\le C_u e^{u^2V_T/2}q_T^2V_T\longrightarrow0.
$$

最终平方和是确定的，所以 $S_T$ 的特征函数趋于 $e^{-u^2v/2}$。于是 $S_T\Rightarrow N(0,v)$，包括 $v=0$ 的退化情形。上述误差界不含策略的其他参数，适用于任意随 $T$ 变化的策略列。

等先验增强实验的最优风险恰为

$$
\widetilde R_T=\frac12\mathbb E_{Q_T}\min(D_+,D_-).
$$

对数展开使被积函数夹在 $e^{-V_T/2-|S_T|}$ 的 $e^{\pm Cq_TV_T}$ 倍之间。函数 $x\mapsto e^{-|x|}$ 有界连续，故若 $X\sim N(0,v)$，

$$
\widetilde R_T\longrightarrow
\frac12e^{-v/2}\mathbb E e^{-|X|}
=\Phi(-\sqrt v).
$$

当 $v>0$ 时，最后一步是把正半轴积分中的 $x^2/(2v)+x$ 配方为 $(x+v)^2/(2v)-v/2$；当 $v=0$ 时，两边均为 $1/2$。每个原策略的风险均不低于对应的增强风险。若策略下确界违背所述下界，就选取一列逼近该下确界的策略，上面的统一论证给出矛盾。因此 $\liminf R_T(B_T)\ge\Phi(-\sqrt{\beta e_*})$。

## 达到性与固定错误率 {#ou-tft-phase-budget-achievability}

重复固定 $P_*$ 与上述 $f_T$，必要时重标记符号，作

$$
n_T=\left\lfloor\frac{B_T}{|P_*|}\right\rfloor
$$

次独立完整调用。记 $\mu_T=|\mu_T(f_T)|$，则 $L\mu_T\to b(P_*)$，而当 $0<\beta<\infty$ 时，

$$
n_T\to\infty,\qquad
n_T\mu_T^2\longrightarrow\beta\frac{b(P_*)^2}{|P_*|}=\beta e_*.
$$

使用[既有二项似然风险的正态极限](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)：单符号偏差趋零，中心化 Bernoulli 项有界，总方差 $n_T(1-\mu_T^2)/4$ 趋于无穷，故 Lindeberg 条件成立，平局质量趋零，风险趋于 $\Phi(-\sqrt{\beta e_*})$。当 $\beta=0$ 时随机猜测给出上界 $1/2$，与下界相合，主定理得证。若 $B_T/L^2\to\infty$，对任意固定 $c>0$ 使用不超过 $cL^2$ 的子预算，再令 $c\to\infty$，由单调性得到风险趋零。

对固定 $0<\delta<1/2$，选 $0<\varepsilon<z_\delta$，取整数预算接近

$$
\frac{(z_\delta-\varepsilon)^2}{e_*}L^2
\quad\text{与}\quad
\frac{(z_\delta+\varepsilon)^2}{e_*}L^2.
$$

前者的最优风险最终严格大于 $\delta$，后者由重复制备最终达到严格小于 $\delta$ 的风险。风险随预算不增，夹逼最小整数预算，再令 $\varepsilon\downarrow0$，得到所述 $B_\delta(T)$ 渐近式。$\delta\ge1/2$ 时零预算足够。最终 $q_T<1$ 时，任意固定有限预算的所有策略都具有严格正风险：至多 $\lfloor B_T\rfloor$ 枚符号的两个密度均不小于 $(1-q_T)^{\lfloor B_T\rfloor}$，共同随机化不会降低这个重叠下界。因此 $\delta=0$ 不能由有限预算达到。

## 固定偏转几何的尖锐相位预算 {#ou-tft-phase-budget-detuned}

`MODEL / ARGUED` 固定[单角偏转通道](appendix-g-tft-rotation-parity.md#ou-tft-rotation-detuned-right-joins)的已知轴、$|s|<1$ 与 $0<\alpha<\pi$，记 $B=s\cos\alpha$、$D^2=1-B^2$。保留本页逐点有界、Haar 平衡的傅里叶制备类、每次隐藏零点前的经典标定选择，以及确定的逐路径相位预算；允许任意量子记忆、并行输入纠缠、自适应操作与停止。令 $R_T^{\rm q}(B_T;\alpha,s)$ 为该类的最优等先验风险。若 $B_T/L^2\to\beta\in[0,\infty)$，则

$$
\begin{aligned}
E_*&=e_*\frac{\sin^2\alpha}{1-B^2},\\
R_T^{\rm q}(B_T;\alpha,s)&\longrightarrow\Phi(-\sqrt{\beta E_*}),\\
B_\delta^{\rm q}(T;\alpha,s)&\sim
\frac{z_\delta^2(1-B^2)}{e_*\sin^2\alpha}L^2
\qquad(0<\delta<1/2).
\end{aligned}
$$

这里只替换完整调用的几何，制备合同与成本保持本页定义。算术输入仍是冻结经典 RH [@thm-ou-ch03-imported-rh]，以及前述有书面推导的[一致 Landau 标定](#ou-tft-phase-uniform-calibration)与零点计数归一化；新的风险与预算式是模型内的书面证明。

**全量子自适应下界。** 给定过去与所选 $f_i$，带符号的通道系数为 $A_i=\sin\alpha\,\mu_T(f_i)$。局部风险节的[精确凸混合模拟](appendix-g-tft-rotation-parity.md#ou-tft-rotation-detuned-local-risk)仍成立：符号 $\ell_i$ 的条件均值为 $hA_i/D$，所选边界通道固定且与 $h$ 无关。已知负号可重标记；零偏置取公平符号。逐次模拟保留所有辅助系统。增广记录包含全部模拟符号，以及按时间顺序保留的设置、观测记录、策略的私人随机性和仅用于非符号核的私人随机性的完整原始历史。每一轮用于抽取潜在符号的随机种子都留在符号核内部；该次抽样只有实现的符号进入增广记录。给定这一完整过去，制备的量子态、所选量子操作及所有非符号条件核（包括经典设置选择与停止）都与 $h$ 无关：每个所选边界通道由其模拟标签固定，而策略核不依赖假设。给定这一过去及所选设置，符号核的条件均值为 $hA_i/D$。因此似然分解恰由这些符号核承载。删除模拟符号与额外加入的私人随机性便恢复原策略的判决与记录，所以让判别者看到全部模拟符号，得到更有信息的自适应符号实验，且

$$
\begin{aligned}
\max_i\frac{|A_i|}{D}&\le\frac{\sin\alpha}{D}q_T\to0,\\
\sum_i\frac{A_i^2}{D^2}
&\le\frac{e_T\sin^2\alpha}{D^2L^2}\sum_i|P_i|
\le V_T^{\rm q}:=\frac{e_T\sin^2\alpha}{D^2}\frac{B_T}{L^2}.
\end{aligned}
$$

把[自适应停止下界](#ou-tft-phase-adaptive-converse)中的最大偏置改为 $q_T\sin\alpha/D$，确定平方预算改为 $V_T^{\rm q}$。该证明的人工补全、共同参考律、特征函数误差与重叠积分逐项适用。由于 $e_T\to e_*$，得一致下界 $\liminf R_T^{\rm q}\ge\Phi(-\sqrt{\beta E_*})$。

**达到性。** 固定前述有限最优集 $P_*$，重复其费耶尔制备 $f_T$，并以已知方向校准信号。取 $n_T=\lfloor B_T/|P_*|\rfloor$，则对 $\beta>0$，

$$
A_{T,*}=\sin\alpha\,|\mu_T(f_T)|\to0,\qquad
n_TA_{T,*}^2\to\beta e_*\sin^2\alpha.
$$

在这 $n_T$ 次新鲜调用上使用局部风险节的并行 Dicke 态；$B=0$ 时改用精确的 $+X$ 符号读取。其风险达到所示极限。$\beta=0$ 由下界与随机猜测处理；预算比趋于无穷时用固定倍数 $L^2$ 的子预算再取极限，风险趋零。以 $\beta=(z_\delta\pm\varepsilon)^2/E_*$ 夹逼并令 $\varepsilon\downarrow0$，得到最小整数预算渐近式。

**经典反馈与一次／两次直角的精确因子。** 若限制为每次独立制备不与辅助系统纠缠的单比特、不保留量子系统，仅用经典反馈与停止，则局部风险节的得分鞅下界适用，因为逐路径

$$
\sum_iA_i^2\le
e_T\sin^2\alpha\,\frac{B_T}{L^2}.
$$

其最大单次系数不超过 $q_T\sin\alpha\to0$，调用数不超过 $\lfloor B_T\rfloor$。重复 $P_*,f_T$ 并恒取 $+X$ 达到下界，故此类的尖锐效率为 $E_*^{\rm cl}=e_*\sin^2\alpha$，风险极限为 $\Phi(-\sqrt{\beta E_*^{\rm cl}})$。旋转页的两次经典反馈改进与这里相容；它没有提高此类的局部渐近效率。

在同一固定 $\alpha$、同一制备与成本下，把 $s\ne0$ 的一次直角系统和 $s=0$ 的两次直角基准比较，得到全量子固定错误率预算的精确渐近比

$$
\frac{B_{\delta,\mathrm{one\ right}}^{\rm q}(T)}
{B_{\delta,\mathrm{two\ right}}^{\rm q}(T)}
\longrightarrow1-s^2\cos^2\alpha.
$$

当 $s\cos\alpha\ne0$ 时该比严格小于一；在 $\alpha=\pi/2$ 处两者都是原效率 $e_*$。相对这个四分之一转角基准，一般有 $\sin^2\alpha/(1-s^2\cos^2\alpha)\le1$，因为分母减去分子为 $(1-s^2)\cos^2\alpha\ge0$，等号恰在 $\alpha=\pi/2$。一次直角的优势比较的是相同偏转角下的两个器件。直角数仍指旋转页展示的标定路径，纠缠判别探针不必沿该路径；轴或角度随 $T$ 变化、实际诱导圆弧度量以及输入纠缠制备成本均需各自的分析。

## 完整调用数与相位成本的差别 {#ou-tft-phase-cost-comparison}

此前的显式增长素数制备使用完整集 $\mathcal P_Y$，每次支付 $d=\pi(Y)$ 个相位；这里 $\pi(Y)$ 是素数计数函数，常数 $\pi$ 仍为圆周率。素数定理和 $H\sim\log\log T$、$\log Y\sim\log\log T$ 给出

$$
d\sim\frac{Y}{\log Y}
\sim\frac{\log T}{20(\log\log T)^2}.
$$

该显式 $f_*$ 制备以 $n_\delta\sim(\pi/2)z_\delta^2L^2/(\log\log T)^2$ 次调用达到固定错误率，所以它的总相位开销为

$$
d\,n_\delta\sim\frac\pi{40}z_\delta^2
\frac{(\log T)^3}{(\log\log T)^4}.
$$

它与尖锐相位预算 $z_\delta^2L^2/e_*$ 的比趋于无穷。这个计算针对所给的全坐标显式制备；此前的调用数最优性没有给所有渐近调用最优策略确定同一个相位成本。固定最优集通过更多次、每次更便宜的调用，达到更低的相位总开销。

[更宽素数得分的直接截断](appendix-a-ordered-mark-native-optimum.md#ou-ordered-clipped-prime-calibration)使用另一函数类，其常数信号须按自己的制备和资源合同分析。傅里叶限制与逐点代表在本页中有实质作用。若去掉频带限制而允许任意逐点有界 Haar 平衡 Borel 函数，固定一个素数 $p$，令

$$
E_T=\{\gamma\log p\pmod{2\pi}:0<\gamma\le T\},\qquad
f_T=\mathbf1_{E_T}.
$$

$E_T$ 有限，故 Haar 测度为零，$f_T$ 的 Haar 均值为零且 $0\le f_T\le1$，但 $\mu_T(f_T)=1$。在同一奇偶制备中一次单相位调用就完美区分两种假设。这反驳了把本页的 $\Theta(\log^2T)$ 相位成本结论无条件扩展到所有这样的 Borel 函数；它也说明只指定 Haar 几乎处处等价类不能确定零点采样均值。

本页的预算始终是逐路径上界。仅限制期望成本的停止模型需要另行分析。零点抽样、相位精度、费耶尔偏移、得分计算、隐藏控制和门操作的价格也须另外指定；这里的尖锐常数对应每个声明素数坐标一次求值的计数。
