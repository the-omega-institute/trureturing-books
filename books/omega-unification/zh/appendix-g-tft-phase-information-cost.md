# TFT 素数相位预算与尖锐自适应风险 {#ou-tft-phase-information-cost}

`MODEL / ARGUED` [增长素数集的奇偶校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)使一次完整 TFT 调用的信号增大，但每次也要计算更多素数相位。如果把每个声明的素数坐标计为一个单位，给定总预算能达到怎样的错误率？答案由一个固定有限素数集的最优效率决定，即使允许根据过去的记录自适应选取制备并提前停止，也不能改善其渐近常数。下面给出完整书面推导。随后用可移相切面建立另一种观测实验，推导整数频率关系的恢复条件和不同频率范围所需的完整调用数。两种实验的结果均为模型内书面推导。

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

$E_T$ 有限，故 Haar 测度为零，$f_T$ 的 Haar 均值为零且 $0\le f_T\le1$，但 $\mu_T(f_T)=1$。在同一奇偶制备中一次单相位调用就完美区分两种假设。这反驳了把上述 $\Theta(\log^2T)$ 相位成本结论无条件扩展到所有这样的 Borel 函数；它也说明只指定 Haar 几乎处处等价类不能确定零点采样均值。

上述素数坐标预算始终是逐路径上界。仅限制期望成本的停止模型需要另行分析。零点抽样、相位精度、费耶尔偏移、得分计算、隐藏控制和门操作的价格也须另外指定；这里的尖锐常数对应每个声明素数坐标一次求值的计数。

## 用三个可移相的切面读出整数关系 {#ou-tft-integer-relations}

`MODEL / ARGUED` 逐一扫描相位偏移时，固定半圆切面仍可能看不见三个频率之间的整数关系。改变切面宽度后，可以从总体响应逐个读出整数模态。三个指标均非零时，在误判风险 $\delta$ 下检测尺度为 $\epsilon$ 的扰动，完整 TFT 调用数的量级为

$$
\frac{\prod_j |n_j|^2}{\min_j |n_j|}\,\epsilon^{-2}\log(1/\delta).
$$

上界对该模态选定一组切面宽度，每次独立均匀取相位偏移。下界针对任意相位分布，允许自适应选取宽度和偏移。当 $H\ge2$ 时，同一组窄切面宽度可同时估计 $0<\|n\|_\infty\le H$ 的全部模态，尖锐的联合调用数为 $H^5\epsilon^{-2}(\log H+\log(1/\delta))$ 量级。 完整量子调用有一个[支撑判据](#ou-tft-relation-choi-support)，使某些增益低于一的情形仍保持五次方调用数。有限素数窗口有明确的频率间隔时，这个读数可以检验指定的整数关系。

### 观测模型与傅里叶系数 {#ou-tft-relation-coefficients}

令 $\mathbb T=\mathbb R/(2\pi\mathbb Z)$，相位向量 $X\in\mathbb T^3$ 服从任意概率分布。对 $0<\tau<\pi$，定义 $s_\tau(u)$ 在模 $2\pi$ 的区间 $|u|<\tau$ 内取 $+1$，在区间外取 $-1$。两个端点采用任一约定都给出相同的相位平均。另定义常值函数 $s_0=-1$、$s_\pi=+1$。每次先选宽度，再独立于彼此及历史抽取新的隐藏 $X$ 和公开均匀偏移 $\phi$。完整读数为

$$
Y=\prod_{j=1}^3 s_{\tau_j}(X_j+\phi_j).
$$

要用 TFT 信道给出这一个比特，将原始三个符号逐项乘以独立抽取、乘积为一的均匀符号掩码。给定 $Y$ 后，四种符号组等概率出现，任意两槽的符号边缘分布都均匀。给定 $Y$ 可按此掩码规则和已知几何模拟普通信道。在单位增益下，定向分析器精确读出 $Y$。这两个操作给出与直接观测奇偶比特相同的实验，也适用于每次独立制备的重复调用。[单位增益的几何条件与定向读出](appendix-g-tft-rotation-parity.md#ou-tft-rotation-perfection)

区间符号的归一化傅里叶系数为 $c_0(\tau)=2\tau/\pi-1$，以及 $c_\ell(\tau)=2\sin(\ell\tau)/(\pi\ell)$（$\ell\ne0$）。对 $n\in\mathbb Z^3$ 记 $A_n=\prod_j c_{n_j}(\tau_j)$、$b=A_0$ 和 $m_n=\mathbb E e^{i n\cdot X}$。每次调用独立于 $X$ 均匀抽取 $\phi$。若 $n\ne0$，则

$$
\mathbb E Y=b,\qquad
\mathbb E\big[(Y-b)e^{-i n\cdot\phi}\big]=A_n m_n.
$$

固定 $X$，将三个积分变量分别平移 $X_j$。三个区间积分给出对应系数，平移贡献 $e^{in\cdot X}$，常数 $b$ 在非零模态的积分为零。被积函数有界，因此离散的素数分布和奇异的环面分布都适用。

对正频率向量 $a$，取轨道 $t\mapsto at\bmod2\pi$ 的闭包上不变的 Haar 分布。$n\cdot a=0$ 时 $m_n=1$，否则 $m_n=0$。这是因为平移 $at$ 保持 Haar 测度，并将特征标的积分乘以 $e^{itn\cdot a}$。令每个 $\tau_j/\pi$ 均为无理数，所有系数均非零，精确扫描即可给出完整的整数关系格。若针对指定模态，可在非零指标处选 $\tau_j=\pi/(2|n_j|)$，在零指标处选 $\tau_j=\pi$。

半圆宽度下，非零偶指标的系数和 $c_0$ 均为零。设 $\Lambda=\{n:n\cdot a=0\}$ 以及全奇关系集合 $V=\Lambda\cap((1,1,1)+2\mathbb Z^3)$。完整偏移响应的非零傅里叶系数恰好位于 $V$。若 $v\in V$，由 $\Lambda$ 的饱和性有 $V=v+2\Lambda$，因为两个全奇关系的差除以二仍是整数关系。因此 $(V-V)/2=\Lambda$。若 $V$ 为空，半圆响应恒为零。精确扫描要么恢复整个整数关系格，要么得到零响应。例如 $a=(1,\sqrt2,2+\sqrt2)$ 的关系格由 $(2,1,-1)$ 生成，三个半圆切面的乘积均值在每个偏移下都为零。事实上，任取非空槽子集，符号乘积的 Haar 均值均为零。它的傅里叶支集要求入选坐标的指标为奇数，其余坐标的指标为零。原始整数关系及其任一非零倍数恰好三个坐标均非零，且首坐标为偶数。对不连续的符号函数，可先取各因子的 Fejér 均值。各坐标边缘分布均匀，Fejér 均值的模不超过一，逐项相减后，单因子的 $L^1$ 收敛保证乘积积分收敛。因此，在每个偏移下，三符号联合分布都与三个独立公平符号相同。改用宽度 $(\pi/4,\pi/2,\pi/2)$ 后，$(2,1,-1)$ 的系数变为非零。

### 指定模态的尖锐调用数 {#ou-tft-relation-call-cost}

设各 $n_j$ 均非零，记 $q=\min_j |n_j|$、$K=\prod_j |n_j|$。当 $A_n\ne0$ 时，估计量

$$
Z=\frac{(Y-b)e^{-in\cdot\phi}}{A_n}
$$

的期望为 $m_n$，二阶矩为 $(1-b^2)/|A_n|^2$。由 $|e^{-in\cdot\phi}|=1$ 与 $Y$ 的无条件均值 $b$，这个二阶矩与相位分布无关。取 $\tau_j=\pi/(2|n_j|)$ 后，$|A_n|=(2/\pi)^3/K$，并且 $1-b^2\le2\sum_j |n_j|^{-1}\le6/q$。因此 $Z$ 的实部和虚部方差均不超过 $6(\pi/2)^6 K^2/q$。将独立调用分组，对实部和虚部分别取组均值的中位数。当组大小至少为方差上界的 $8/\eta^2$ 倍时，切比雪夫不等式给出单组估计误差超过 $\eta$ 的概率至多 $1/8$。$r$ 组的中位数失准要求至少一半的组失准，概率至多 $2^r(1/8)^{r/2}$。对实、虚部取 $\eta=\epsilon/(8\sqrt2)$，区分 $m_n=0$ 与 $|m_n|\ge\epsilon/2$ 所需调用数为 $O(K^2\epsilon^{-2}q^{-1}\log(1/\delta))$。

下界允许任意公开设定、自适应选择和使用上述掩码的普通完整调用。令 $P_0$ 为 $\mathbb T^3$ 上的均匀分布，令 $P_1$ 相对 $P_0$ 的密度为 $1+\epsilon\cos(n\cdot x)$，其中 $0<\epsilon\le1/2$。两者的模态均值分别为 $0$ 和 $\epsilon/2$。固定设定后，奇偶比特的均值分别为 $b$ 和 $b+\epsilon A_n\cos(n\cdot\phi)$。若 $|b|=1$，两个分布的读数都为常数。其余情形用 $\log u\le u-1$ 将相对熵上界为卡方散度，可得第二个比特分布相对于第一个的相对熵不超过 $\epsilon^2|A_n|^2/(1-b^2)$。

记 $x=\max_j\min(\tau_j,\pi-\tau_j)/\pi\in[0,1/2]$。于是 $1-b^2\ge4x(1-x)\ge2x$。取达到 $q$ 的坐标，其非零系数的分子绝对值至多为 $2\min(1,\pi qx)$，另外两个分子绝对值至多为 $2$。当 $x>0$ 时，$\min(1,(\pi qx)^2)/x\le\pi q$，故单次调用的相对熵至多为 $32\epsilon^2q/(\pi^5 K^2)$。给定历史和当前设定，按相对熵的链式法则，$N$ 次自适应调用的相对熵仍至多为这个界的 $N$ 倍。由奇偶比特模拟完整调用，同一上界也适用于带辅助系统的协议。若两种误判概率均至多为 $\delta\le1/4$，则二元决策本身的相对熵至少为 $(1-2\delta)\log((1-\delta)/\delta)$，它至少为 $\log(1/\delta)$ 的常数倍。由此得到与估计量同阶的下界。这个下界属于上述奇偶实验中任意相位分布的检验问题。对理想轨道 Haar 分布还可得到关系专用的下界。设 $n$ 为原始整数向量，含正负指标且各指标均非零。比较全环面 Haar 分布与 $\{x:n\cdot x=0\pmod{2\pi}\}$ 上的 Haar 分布。两者都能由正频率向量实现：后一种从 $n^\perp$ 的正向量中避开与该平面相交的可数个额外有理超平面即可。固定设定下两种奇偶均值之差是绝对收敛的级数 $\sum_{k\ne0} A_{kn}e^{ikn\cdot\phi}$，其傅里叶系数由前述积分恒等式给出。子环面上各坐标边缘均匀，单个区间平移 $d$ 时改变成员身份的归一测度至多为 $|d|/\pi$，故响应连续，因而级数与响应在每个偏移下均相等。将前述系数界应用于 $kn$，在 $|b|<1$ 时有 $|A_{kn}|/\sqrt{1-b^2}\le\sqrt{32q/(\pi^5K^2)}\,|k|^{-5/2}$。对 $k\ne0$ 求和可得单次相对熵至多为 $q/K^2$ 的普适常数倍，自适应设定亦然。因此，检验这两种理想 Haar 分布所需的调用数恰为 $K^2q^{-1}\log(1/\delta)$ 量级。若给定关系向量非原始，先约去各指标的共同最大公因数。

若指定的定向读数有已知对称增益 $0<|g|<1$，设报告的比特 $Y_g$ 在给定 $Y$ 时条件均值为 $gY$。此时无偏估计量将 $(Y-b)/A_n$ 换成 $(Y_g-gb)/(gA_n)$，其二阶矩为

$$
(1-b^2)/|A_n|^2+(g^{-2}-1)/|A_n|^2.
$$

由 $|A_n|\le(2/\pi)^3/K$，第二项至少为 $K^2$ 的正的、依赖增益的常数倍。同一组宽度达到 $K^2$ 量级。对指标盒估计，固定增益下方差界也从 $H^5$ 量级变为 $H^6$。在相同的余弦备择下，观测均值差乘以 $g$，参考方差至少为 $1-g^2$。单次相对熵故至多为 $\epsilon^2/K^2$ 的依赖增益的常数倍。由相同二元检验论证得到固定增益下同阶的调用数下界。这些界适用于指定的定向二值分析器。

### 用同一批调用同时估计全部模态 {#ou-tft-relation-simultaneous}

设整数 $H\ge2$。在任意相位分布上，同时估计所有满足 $0<\|n\|_\infty\le H$ 的 $m_n$，要求各项复数误差在模长意义下均至多为 $\epsilon/8$，成功概率至少为 $1-\delta$。当 $0<\epsilon\le1/2$、$0<\delta\le1/4$ 时，极小极大的调用数为 $H^5\epsilon^{-2}(\log H+\log(1/\delta))$ 量级。

上界在每次调用中统一使用 $\tau_j=\pi/(2H)$。由正弦的凹性，$1\le|\ell|\le H$ 时 $\sin(\pi|\ell|/(2H))\ge|\ell|/H$，故 $|c_\ell|\ge2/(\pi H)$。零指标系数的模为 $1-1/H\ge2/(\pi H)$。因此整个指标盒都有 $|A_n|\ge(2/(\pi H))^3$，同时 $1-b^2=1-(1-1/H)^6\le6/H$。用同一批调用对每个模态使用分组估计量。对实部、虚部及至多 $(2H+1)^3-1$ 个模态取并集界，即得上界。

要证 $\log H$ 项的下界，在上述余弦备择中让 $n$ 遍历 $\{\lceil H/2\rceil,\ldots,H\}^3$，共有 $M\ge8$ 个分布。每个分布在这些正指标上恰有一个非零系数，大小为 $\epsilon/2$。因此同时估计成功时，取阈值 $\epsilon/4$ 即可识别所选指标。令 $J$ 为均匀随机指标，$D$ 为调用记录。Fano 不等式给出 $I(J;D)\ge(1-\delta)\log M-\log 2$。各记录分布相对于均匀相位参考分布的平均相对熵，减去记录混合分布相对于该参考的相对熵，正是 $I(J;D)$。由于各非零指标介于 $H/2$ 和 $H$，每个备择的单次相对熵上界均为 $O(\epsilon^2/H^5)$。于是调用数至少为 $H^5\epsilon^{-2}\log H$ 的常数倍。取 $n=(H,H,H)$ 的两分布检验再给出 $\log(1/\delta)$ 项。两项下界的最大值至少为它们总和的一半。固定对称增益 $0<|g|<1$ 时，将同一指标盒估计量和备择分布用于二值分析器，可得联合调用数为 $H^6\epsilon^{-2}(\log H+\log(1/\delta))$ 量级。[Scarlett 与 Cevher 的 Fano 不等式与参考分布界](https://arxiv.org/abs/1901.00555)

### 完整量子调用与 Choi 支撑判据 {#ou-tft-relation-choi-support}

在可移相切面实验中，也可以用每个隐藏奇偶值 $\sigma\in\{+1,-1\}$ 制备一个已知有限维普通量子信道 $\mathcal E_\sigma$。这两个信道在整个实验中固定。在 TFT 模型中，它们就是每次重新均匀抽取偶掩码后、给定奇偶值的随机酉信道。观测者可用过去的记录选择设定，保留任意辅助系统，并在各次调用之间施加已知操作。每次重新抽取隐藏相位。调用接口不提供相干访问随机符号或内部制备。令 $J_\pm=(\mathrm{id}\otimes\mathcal E_\pm)(|\Phi\rangle\langle\Phi|)$ 为归一化的 Choi 态，其中 $|\Phi\rangle$ 是输入与等维参照系统上的最大纠缠态。

设整数 $H\ge2$。记 $L=H^5\epsilon^{-2}(\log H+\log(1/\delta))$，其中 $0<\epsilon\le1/2$、$0<\delta\le1/4$。在前述同时估计问题中，若 $\operatorname{supp}J_+\ne\operatorname{supp}J_-$，极小极大的完整调用数为 $\Theta(L)$；若支撑相同而 $J_+\ne J_-$，调用数为 $\Theta(HL)$；若 $J_+=J_-$，调用不含相位分布的信息。常数可依赖于固定的信道。对各指标均非零的单个模态，相应量级分别为 $K^2q^{-1}\epsilon^{-2}\log(1/\delta)$ 与 $K^2\epsilon^{-2}\log(1/\delta)$。

**支撑不等。** 存在一个符号 $\sigma$，使 $J_\sigma$ 在 $J_{-\sigma}$ 的核上有正权重。事实上，正算子在另一正算子的核上权重为零时，前者的支撑包含在后者内。令 $P$ 为投影到该核的正交投影，记 $\eta=\operatorname{Tr}(PJ_\sigma)>0$。每次将最大纠缠态的一半送入信道，再在联合输出上测量投影 $P$。所得事件指标 $D$ 的条件均值为 $\eta(1+\sigma\theta(\phi))/2$，其中 $\theta(\phi)=\mathbb E[Y\mid\phi]$。因此对每个非零模态，

$$
\mathbb E\left[\frac{2\sigma(D-\mathbb ED)e^{-in\cdot\phi}}{\eta A_n}\right]=m_n.
$$

这个估计量的二阶矩不超过 $4\mathbb ED/(\eta^2|A_n|^2)=2(1+\sigma b)/(\eta |A_n|^2)$。对单模态或整个指标盒取前文所用窄宽度，并使非零的 $b$ 与 $-\sigma$ 同号。必要时将其中一个宽度替换为 $\pi-\tau$，这会翻转 $c_0$ 的符号，并保留所有非零 Fourier 系数的模。对单模态有 $1+\sigma b\le3/q$，对指标盒有 $1+\sigma b\le3/H$。分组估计量因此达到相应的调用数上界。给定隐藏奇偶比特即能施加相应的已知信道，即使输入与辅助系统纠缠也成立。逐次模拟将完美奇偶实验的调用数下界转移到这里。

**支撑相等。** 若 $J_+$ 与 $J_-$ 支撑相同，则它们在共同支撑上均正定。有限维下存在正数 $c_+,c_-$，使 $J_+\succeq c_+J_-$、$J_-\succeq c_-J_+$。选取足够接近一的固定 $0<g<1$，使 $(1-g)/(1+g)\le\min(c_+,c_-)$，并定义

$$
\mathcal F_\pm=\frac{(1+g)\mathcal E_\pm-(1-g)\mathcal E_\mp}{2g}.
$$

由上述不等式，其 Choi 矩阵半正定，且由线性性知两个信道均保迹。对每个带符号偏差 $\theta\in[-1,1]$，

$$
\frac{1+\theta}2\mathcal E_++\frac{1-\theta}2\mathcal E_-
=\frac{1+g\theta}2\mathcal F_++\frac{1-g\theta}2\mathcal F_- .
$$

故每次条件均值为 $g\theta$ 的独立二值读数都可模拟完整调用，并保留辅助量子系统。将各次调用逐个替换，即使设定依赖过去的记录，也能将固定增益的下界用于所有允许的量子策略。若两个信道不同，可在 Choi 态上选择一个固定二值测量，使其事件概率 $d_\pm$ 不同。每次用新的最大纠缠探针后，事件指标 $D$ 的条件均值为 $u+v\theta(\phi)$，其中 $u=(d_++d_-)/2$、$v=(d_+-d_-)/2\ne0$。对每个非零 $n$，估计量 $Z_n=(D-(u+vb))e^{-in\cdot\phi}/(vA_n)$ 的均值为 $m_n$，二阶矩至多为 $1/(4v^2|A_n|^2)$，故所选宽度达到上述量级的上界。若两个信道相同，任意偏差下的混合信道都相同，完整调用记录也就与相位分布无关。

**一般旋转轴几何。** 当旋转角在 $(0,\pi)$ 内，取纯虚四元数 $U=a\tan(\alpha/2)$、$V=-b\tan(\beta/2)$ 和 $W=c\tan(\gamma/2)$。取共同的正归一化因子后，实四元数坐标下的四个条件 Walsh 系数向量为

$$
M_\sigma=[1+\sigma UVW,\ U+\sigma VW,\ V+\sigma UW,\ W+\sigma UV].
$$

Choi 支撑是这些向量化像的复线性张成空间。四元数酉算子的向量化将四个坐标基向量对应到正交归一的 Bell 基，并作固定的复线性延拓，因此可在实坐标中检验秩与张成空间是否相同。将两个奇偶值的系数求和、求差，所得联合张成空间由

$$
1,\ U,\ V,\ W,\ UV,\ UW,\ VW,\ UVW
$$

生成。如果至少两个旋转轴不平行，这个张成空间就是四维全空间。两个虚向量、两者四元数积的虚部，以及标量方向线性无关。因此两个条件 Choi 支撑不同，当且仅当实坐标行列式 $\det M_+$、$\det M_-$ 中至少一个为零。若两个行列式均非零，两个支撑都是全空间，此时两个信道相同当且仅当旋转公式中的三重叉乘项为零。

若三个轴共线，条件支撑至多二维。记三个非零无符号半角为 $\theta_j\in(0,\pi/2)$，将方向符号吸收到奇偶标签中。翻转两坐标符号使角度改变 $2(\pm\theta_j\pm\theta_k)$。每对坐标在任一奇偶值下都出现两种相对符号，所以一维支撑要求 $2(\theta_j-\theta_k)$ 与 $2(\theta_j+\theta_k)$ 均为 $\pi$ 的整数倍。结合角度范围可得任意一对都满足 $\theta_j=\theta_k=\pi/4$。在这组四分之一转角下，两个支撑为垂直直线。其余内点角度三元组的两个支撑都是同一个二维空间。若任一旋转角的正弦为零，由旋转公式可知两个条件信道相同，与轴的选择无关。

**两两正交的旋转轴。** 取 $a=i$、$b=-j$、$c=k$，旋转角在 $(0,\pi)$ 内，半角正切参数为 $p=\tan(\alpha/2)$、$q=\tan(\beta/2)$ 和 $r=\tan(\gamma/2)$。在本段中这三个字母表示半角正切值。符号向量 $x$ 所对应的四元数词为

$$
\frac{(1+x_1pi)(1+x_2qj)(1+x_3rk)}
{\sqrt{(1+p^2)(1+q^2)(1+r^2)}}.
$$

固定 $\sigma=x_1x_2x_3$ 后，四个 Walsh 函数 $1,x_1,x_2,x_3$ 在均匀条件四元组上正交归一。展开分子后，对应系数向量为 $1-\sigma pqr$、$(p+\sigma qr)i$、$(q-\sigma pr)j$、$(r+\sigma pq)k$。四个基四元数向量化后给出正交归一的 Bell 基。对条件纯 Choi 态求平均，所有非对角项均消失，因此条件 Bell 字母的概率精确为

$$
\frac{((1-\sigma pqr)^2,(p+\sigma qr)^2,(q-\sigma pr)^2,(r+\sigma pq)^2)}
{(1+p^2)(1+q^2)(1+r^2)}.
$$

完整条件 Choi 支撑不同当且仅当四个方程 $pqr=1$、$p=qr$、$q=pr$、$r=pq$ 中至少一个成立。各参数均为正，每个零系数都只属于一个奇偶值。其余情形两个支撑都为全空间，且单次几何增益为正，故两个信道不同。两个支撑互不相交当且仅当四个方程均成立，等价于 $p=q=r=1$。若三轴取相反的定向，将奇偶标签翻转后仍得到同一分类。

例如取 $(p,q,r)=(2,2,1/4)$。按上述四个四元数坐标排序，两个条件 Bell 分布为 $(0,100,36,289)/425$ 和 $(64,36,100,225)/425$。标量 Bell 字母只出现在第二种奇偶下，条件概率为 $64/425$。由于两两正交的旋转轴满足 $\|J_aJ_bJ_c\|=1$，几何增益是三个角的正弦乘积，等于 $128/425$。[旋转模型中的单次最优增益](appendix-g-tft-rotation-parity.md#ou-tft-rotation-one-call) 因此即使固定增益低于一，完整调用的有限指标盒指数仍为五。此判据取决于两个条件信道的支撑及完整调用允许取得的信息。

**失谐的尖锐尺度。** 支撑不等可以因任意小的角度扰动而消失。对 $a=i,b=j,c=k$，取 $\gamma=\pi/2$、$\alpha=t+d$、$\beta=t-d$，其中 $0<t\le\pi/3$、$|d|\le t/2$。记

$$
\nu=\tfrac12\sin^2 d,\qquad \eta=\tfrac12(\sin^2t-\sin^2d)>0,\qquad z=\cos\alpha\cos\beta.
$$

奇偶偏差为 $\theta$ 时，Bloch 矩阵为 $\operatorname{diag}(0,2\eta\theta,z)$。完整实验等价于按下列概率抽取 Bell 字母

$$
\left(\frac{1+z+2\eta\theta}{4},\
\nu+\frac{\eta(1-\theta)}{2},\
\nu+\frac{\eta(1+\theta)}{2},\
\frac{1+z-2\eta\theta}{4}\right).
$$

条件信道是对应的 Pauli 混合。由字母可以模拟任意输入的完整调用，Bell 探针又可直接读出字母。当 $d=0$ 时，两个条件支撑的交空间为二维，每个支撑各有一个独有的字母。

这个参数族的联合指标盒极小极大调用数为

$$
\Theta\left(\left[\frac{H^5}{\eta}+\frac{\nu H^6}{\eta^2}\right]\epsilon^{-2}(\log H+\log(1/\delta))\right),
$$

其中常数对 $t,d$ 一致。若只估计各指标均非零的一个模态，将括号中两项换成 $K^2/(\eta q)+\nu K^2/\eta^2$，对数因子换成 $\log(1/\delta)$。为证上界，将第三个 Bell 字母对应的事件记为 $D$。对偏移取平均，其均值为 $\nu+\eta(1+b)/2$，且 $\mathbb E[(D-\mathbb ED)e^{-in\cdot\phi}]=(\eta/2)A_n m_n$。中心化估计量的二阶矩至多为 $(4\nu/\eta^2+2(1+b)/\eta)/|A_n|^2$。在窄宽度下，对指标盒有 $1+b\le3/H$，对单个选定模态有 $1+b\le3/q$。用同一估计量及并集界得到所述调用数。

下界中余弦备择与均匀参考分布在任意固定设定下的偏差之差为 $\epsilon A_n\cos(n\cdot\phi)$。均匀相位参考分布的两个中间字母概率为 $\nu+\eta(1-b)/2$ 与 $\nu+\eta(1+b)/2$。两个外侧字母概率至少为 $\cos^2t/2\ge1/8$。每个概率的改变量绝对值至多为 $\eta\epsilon|A_n|/2$。故单次调用的卡方散度至多为

$$
\epsilon^2 |A_n|^2\min\left(\frac{\eta}{1-b^2},\frac{\eta^2}{\nu}\right)
$$

的普适常数倍，其中 $\nu=0$ 时去掉第二项。若 $|b|=1$，相位读数为常数，散度为零。若 $|b|<1$，两个中间概率的倒数先分别上界为 $2/[\eta(1\pm b)]$，再在 $\nu>0$ 时上界为 $1/\nu$，即得上述不等式。由于 $\eta,\nu\le1/2$，两个外侧字母的贡献同时满足两种上界。由前述切面系数估计，得到单次调用的相对熵至多为 $C\epsilon^2 K^{-2}\min(\eta q,\eta^2/\nu)$。对 Bell 字母记录使用自适应链式法则、二分布检验和同一组 Fano 备择，便有相应下界。其中两项的最大值至少为其和的一半。

固定正的 $t$ 时，若 $\nu>0$，两种量级的交接发生在 $H$ 为 $\eta/\nu$ 的量级处，当 $d\to0$ 时它渐近等于 $\sin^2t/d^2$。当 $d=0$ 时，只剩五次方项。该参数族的几何增益为 $2\eta$，在 $d=0$ 附近保持为正。

### 有向标架不变量与实际球面接续 {#ou-tft-relation-frame-support}

四元数行列式判据可以仅用三个轴的内积、有向体积和三个弧角表示。对单位轴 $a,b,c$ 和 $0<\alpha,\beta,\gamma<\pi$，记

$$
r=a\cdot b,\quad s=b\cdot c,\quad z=a\cdot c,\quad d=rs,\quad
\zeta=z-d,\quad T=a\cdot(b\times c),\quad R=1-r^2,\quad S=1-s^2 .
$$

Gram 恒等式给出 $T^2+\zeta^2=RS$。记 $p=\sin\alpha\sin\beta\sin\gamma$，定义

$$
\begin{aligned}
f_\sigma={}&R\cot^2\gamma+S\cot^2\alpha
 +(\zeta\csc\beta+d\cot\beta)^2-\cot^2\beta\\
&-2\sigma T\csc\beta\cot\alpha\cot\gamma .
\end{aligned}
$$

三个轴非全共线时，两个条件 Choi 支撑不同当且仅当 $f_+f_-=0$。每个归一化的条件 Choi 态都满足

$$
\det J_\sigma=\frac{p^4 f_\sigma^2}{256}.
$$

计算时取有向标准正交坐标，使 $b=e_3$、$a=(u,0,r)$、$c=(v,w,s)$，从而 $u^2=R$、$v^2+w^2=S$、$\zeta=uv$、$T=-uw$。记 $l=\tan(\alpha/2)$、$m=\tan(\beta/2)$、$n=\tan(\gamma/2)$ 和 $N=(1+l^2)(1+m^2)(1+n^2)$。前述判据的四个未归一化四元数坐标列为

$$
M_\sigma=\begin{pmatrix}
1-\sigma uwlmn & \sigma smn &-\sigma(rs+uv)ln &\sigma rlm\\
\sigma(rv+su)lmn&ul+\sigma wmn&-\sigma rwln&vn\\
\sigma rwlmn&-\sigma vmn&\sigma(rv-su)ln&wn+\sigma ulm\\
\sigma(rs-uv)lmn&rl&-m+\sigma uwln&sn
\end{pmatrix}.
$$

展开行列式，按 $l,m,n$ 的幂合并同类项，再利用 $u^2+r^2=v^2+w^2+s^2=1$，得到

$$
\begin{aligned}
\sigma\det M_\sigma={}&l^2m^2R(1-n^2)^2
 +m^2n^2S(1-l^2)^2\\
&+l^2n^2\big[(\zeta(1+m^2)+d(1-m^2))^2-(1-m^2)^2\big]\\
&-\sigma Tlmn(1+m^2)(1-l^2)(1-n^2).
\end{aligned}
$$

由半角公式，右端等于 $4l^2m^2n^2 f_\sigma$。Walsh 正交性给出 Bell 基下归一化 Choi 态 $M_\sigma M_\sigma^{\mathsf T}/N$，故 $\det J_\sigma=(\det M_\sigma)^2/N^4$。代入 $p=8lmn/N$ 即得所示恒等式。这个计算也给出了完全以坐标表示的不变量复算。

对实际球面路径，沿用先绕 $c$、再绕 $b$ 逆向、最后绕 $a$ 的时间次序，符号为 $x_j\in\{\pm1\}$。每段沿相应角度的球面极小大圆弧运行，旋转的入射点必须垂直于对应的旋转轴。若 $b,c$ 不平行，第一个中间点必须为

$$
v_1=\pm\frac{b\times c}{\sqrt S}.
$$

第二个中间点为 $v_2=R_b(-x_2\beta)v_1$。因此 $v_2\perp a$ 当且仅当

$$
T\cos\beta+x_2\zeta\sin\beta=0.
$$

这个条件也充分。取初始点 $R_c(-x_3\gamma)v_1$，末点 $R_a(x_1\alpha)v_2$，三段旋转均沿所需的极小弧。两个接续处切向内积的绝对值分别为 $|s|$ 与 $|r|$，因为每个公共中间点都垂直于相邻的两个轴。

先设 $R,S>0$，且一个符号词有上述实际路径。相容条件及 $T^2+\zeta^2=RS$ 给出 $\xi=T/\sin\beta=\pm\sqrt{RS}$ 和 $\zeta=-x_2\xi\cos\beta$。代入行列式公式得

$$
f_\sigma=
\left(\sqrt S\cot\alpha-\sigma\operatorname{sgn}(T)\sqrt R\cot\gamma\right)^2
-\left[1-(d-x_2\xi)^2\right]\cot^2\beta .
$$

方括号内非负，可由 $(r,\sqrt R)$ 与 $(s,\pm\sqrt S)$ 的 Cauchy--Schwarz 不等式得到。若恰有一个直角接续，则 $d=0$，方括号内等于 $1-RS=r^2+s^2$。若有两个直角接续，则 $R=S=1$、$d=0$，方括号内为零。此时两个条件 Choi 支撑不同当且仅当

$$
|\cot\alpha|=|\cot\gamma|,
\quad\text{即}\quad
\alpha=\gamma\ \text{或}\ \alpha+\gamma=\pi .
$$

这个结论使用单个符号词的实际极小弧相容性，针对整个奇偶条件实验。若 $R=0$ 或 $S=0$ 且剩余一对轴不平行，通过选择第一个中间射线或其像垂直于相应轴，总能构造实际相容路径。此边界下行列式表达分别化为 $S(\cot^2\alpha-\cot^2\beta)$ 或 $R(\cot^2\gamma-\cot^2\beta)$。

最后区分每个符号词各自选取探针和共用起点的情况。对于两个直角接续，要求两种中间符号均各自存在实际路径时，有 $T\cos\beta=\zeta\sin\beta=0$。因 $T^2+\zeta^2=1$，三个轴必须两两正交，且 $\beta=\pi/2$。若起点可以依赖于符号词，两端角度仍可任取。若要求单个初始点适用于所有符号词，两个可能的第一个中间点位于同一直线 $b\times c$，而旋转 $R_c(2\gamma)$ 保持该直线。由内点角度条件必有 $\gamma=\pi/2$。反之满足这些条件时，取初始点在 $b$ 的直线上，所有符号词均有两个直角接续。此时支撑不等条件进一步化为 $\alpha=\pi/2$。前一判据使用指定符号词实际路径的存在性，共用起点则要求一个探针适用于所有符号。两个支撑结论均针对每次重新抽取隐藏掩码的普通信道。

### 支撑边界附近的一致调用数 {#ou-tft-relation-soft-support}

固定信道的调用指数还可定量刻画。对两个归一化的单比特 Choi 态，记

$$
m=\lambda_{\min}(J_++J_-)>0,\qquad
\lambda_*=\min_{\sigma=\pm1}\lambda_{\min}(J_\sigma),\qquad
L=\epsilon^{-2}(\log H+\log(1/\delta)).
$$

若 $\lambda_*\le m/4$，指标盒的极小极大调用数 $N_*$ 满足

$$
c(H^5+\lambda_*H^6)L\le N_*
\le C(H^5/m+\lambda_*H^6/m^2)L,
$$

其中 $c,C>0$ 为普适常数，$H,\epsilon,\delta$ 沿用前述范围。在满足 $m\ge m_0>0$ 的任一参数族上，这两个界给出支撑边界附近一致的调用数量级。

取某个 $J_\sigma$ 对应最小值 $\lambda_*$ 的单位特征向量 $v$。用最大纠缠探针测量到 $v$ 的投影，在该奇偶值下的事件概率为 $\nu=\lambda_*$，在相反奇偶值下至少为 $m-\lambda_*$。两者的差 $\eta$ 至少为 $m/2$。将后一奇偶值标为正后，事件条件均值为 $\nu+\eta(1+\theta)/2$。取窄切面宽度，必要时将其中一个取补宽，使 $1+b\le3/H$。中心化事件估计量的二阶矩至多为 $(4\nu/\eta^2+2(1+b)/\eta)/|A_n|^2$。同时分组估计量给出上界。

证下界时，由 $J_\sigma\preceq I$ 与 $J_\sigma\succeq\lambda_* I$ 得到 $J_+\succeq\lambda_*J_-$ 及其反向不等式。当 $\lambda_*>0$，前面的精确信道模拟可取 $g=(1-\lambda_*)/(1+\lambda_*)$，否则直接取 $g=1$。对余弦备择，模拟符号的单次相对熵至多为

$$
\frac{\epsilon^2|A_n|^2}{1-b^2+g^{-2}-1},
\qquad g^{-2}-1=\frac{4\lambda_*}{(1-\lambda_*)^2}.
$$

由于 $\lambda_*\le1/4$，分母的新增项与 $\lambda_*$ 同阶。前述切面系数界给出单次相对熵上界 $C\epsilon^2K^{-2}\min(q,1/\lambda_*)$，其中 $q=\min_j|n_j|$、$K=\prod_j|n_j|$，$\lambda_*=0$ 时去掉第二项。对正指标的 Fano 备择族，此上界至多为 $\epsilon^2/(H^5+\lambda_*H^6)$ 的常数倍。逐次模拟、自适应链式法则和二元置信检验给出下界。旋转模型中非全共线的轴和内点角度使两个支撑之和为全空间，前文已有证明。靠近支撑边界时，正的 $\lambda_*$ 对应的转折频率截点为 $1/\lambda_*$ 量级。

### 秩、Hopf 纤维与双直角接续的稳定性 {#ou-tft-relation-rank-stability}

在内点角度下，若三个轴非全共线，则 $f_\sigma\ne0$ 时 $J_\sigma$ 的秩为四。若 $f_\sigma=0$，当 $\beta\ne\pi/2$ 时秩为三，当 $\beta=\pi/2$ 时秩为二。此类 Choi 态的秩至少为二。两个支撑不等时，它们的交空间维数为 $\operatorname{rank}J_++\operatorname{rank}J_--4$。秩对 $(2,2)$ 对应交空间为零的两个子空间，其正交性由前述完美奇偶读出条件决定。

为证秩的结论，取固定符号乘积 $\sigma$ 的四个单位四元数词，以符号为 $(+1,\sigma,+1)$ 的词为参照。对四个词施加相同的左右单位四元数乘法保持实张成空间的维数，并将参照变为 $1$。具体地，左乘 $e^{-a\alpha/2}$，右乘 $e^{-c\gamma/2}e^{\sigma b\beta/2}$。记

$$
A=e^{-a\alpha},\quad B=e^{\sigma b\beta},\quad
C=e^{-\sigma b\beta/2}e^{-c\gamma}e^{\sigma b\beta/2},
$$

则四个变换后的词为 $1,X=AB,Y=BC,Z=AC$。若其张成空间维数至多为二，则包含于某个单位虚四元数 $u$ 所生成的 $\operatorname{span}_{\mathbb R}\{1,u\}$。这是复数子代数，故 $B^{-2}=X^{-1}ZY^{-1}$ 也属于其中。若 $\beta\ne\pi/2$，$B^{-2}$ 的虚部非零，迫使 $b$ 和 $B$ 属于该子代数，随后 $A=XB^{-1}$ 和 $C=B^{-1}Y$ 也属于其中。由角度为内点可知 $a,b,c$ 共线，产生矛盾。

当 $\beta=\pi/2$ 时，$B^2=-1$，故 $Z=-XY$。若 $X,Y$ 的虚部线性无关，$XY$ 的虚部有一个非零叉乘分量垂直于两者，四个词于是张成全部四元数空间。若两者虚部线性相关，四个词同属一个复数子代数。秩为一需要 $X,Y$ 均为实数，此时 $A,C$ 的轴都平行于 $b$，再次得到共线。因此在此中间角下，每个行列式为零的态的秩均为二。

中间四分之一转角下的边界可直接由标量判据确定。若 $R>0$，则

$$
R f_\sigma=(R\cot\gamma-\sigma T\cot\alpha)^2
+\zeta^2(\cot^2\alpha+R).
$$

取零当且仅当 $\zeta=0$ 且 $R\cot\gamma=\sigma T\cot\alpha$。若 $R=0$、$S>0$，条件为 $\alpha=\pi/2$。$R>0$ 的公式也覆盖 $S=0$。故两个秩均为二当且仅当 $\beta=\pi/2$、$\zeta=0$ 和 $R\cot^2\gamma+S\cot^2\alpha=0$。三个轴非全共线时，可能的秩对为 $(4,4),(4,3),(3,4),(3,3),(4,2),(2,4),(2,2)$。例如，通常的两两正交轴和角度给出两个满秩。前述半角正切 $(2,2,1/4)$ 给出 $(3,4)$，失谐族在 $d=0$ 给出 $(3,3)$。若三轴两两正交、$\beta=\pi/2$ 且 $\alpha=\gamma=t\ne\pi/2$，则秩对在可能的标签互换下为 $(2,4)$。三个四分之一转给出 $(2,2)$。改变一个轴的符号会交换两个奇偶标签。交空间公式由两个支撑之和为全空间得到。

秩二具有直接的 Hopf 几何含义。相对于四个单位四元数代表中的任意一个，其余代表均位于某个单位虚四元数 $u$ 生成的圆子群中。以共同参照 $q_0$ 将各词写为 $q_0e^{\theta_j u}$ 后，各词都将纯态 Bloch 向量 $u$ 送到 $q_0uq_0^{-1}$。这里参照与输入方向可以依赖于固定的奇偶值。反过来，若一个纯态输入经随机酉信道后得到纯态输出，四个酉变换必须将该输入送至同一纯态输出，因为单位 Bloch 向量的凸组合只有在各向量相同时模长才为一。相对四元数因而属于输入向量的稳定子圆。对非全共线的轴，这恰好对应秩二。三球面中这条圆是对应输入和输出方向的 Hopf 纤维。

**四次方的泄漏尺度。** 固定 $t\in(0,\pi)$ 且 $t\ne\pi/2$，令 $\beta$ 取自 $(0,\pi)$ 的某个紧子区间，并取

$$
a=\sin\beta\,i-\cos\beta\,k,\quad b=j,\quad c=k,
\qquad\gamma=t,\qquad \alpha=t+\Delta .
$$

对任一首槽符号 $x_1$，符号词 $x_2=x_3=+1$ 都有两个实际直角接续。取起点 $\cos t\,i-\sin t\,j$ 后，两个中间点为 $i$ 与 $\cos\beta\,i+\sin\beta\,k$。这里起点用于实现指定符号词，信道实验仍使用全部隐藏符号。

记 $h=\sin\beta$、$k_0=\cos\beta$、$x=\sin^2(\Delta/2)$，以及

$$
L=x+\tfrac12 k_0^2\sin(t+\Delta)\sin t,\qquad
\eta=\tfrac12 h^2\sin(t+\Delta)\sin t.
$$

当 $|\Delta|$ 充分小时，关于所选 $\beta$ 紧区间一致地，两个条件 Choi 态的最小特征值为

$$
\nu=\frac{L-\sqrt{L^2-h^2 x^2}}2.
$$

为见此，取半角正切 $l=\tan(\alpha/2)$、$m_0=\tan(\beta/2)$、$n=\tan(\gamma/2)$ 及 $N=(1+l^2)(1+m_0^2)(1+n^2)$。在标量与 $i,j,k$ 坐标中，四个 Walsh 列分为 $(1,j)$ 和 $(i,k)$ 两块，分别对应列 $(0,2)$ 和 $(1,3)$。两块分别为

$$
E_\sigma=\frac1{\sqrt N}
\begin{pmatrix}
1+\sigma lm_0nh&\sigma lnk_0\\
\sigma lm_0nk_0&-m_0-\sigma lnh
\end{pmatrix},
\quad
D_\sigma=\frac1{\sqrt N}
\begin{pmatrix}
lh-\sigma m_0n &-\sigma lm_0 k_0\\
-lk_0 &n-\sigma lm_0h
\end{pmatrix}.
$$

其条件 Choi 块为 $D_\sigma D_\sigma^{\mathsf T}$。对 $\sigma=+1$，利用 $h=2m_0/(1+m_0^2)$，平方之前的行列式为 $-m_0(l-n)^2/N=-hx/2$。Choi 块的迹为

$$
\frac{(1+m_0^2)(l^2+n^2)-4lm_0nh}{N}
=x+\tfrac12 k_0^2\sin\alpha\sin\gamma=L .
$$

较小特征值恰为 $\nu$。$\sigma=-1$ 的同一块等于这个块加上 $\eta I$，直接相减两个对角平方项并核对共同的非对角项即可得到。另一块的差方向相反，由同一 Walsh 展开的标量行和 $j$ 行得到。在 $\Delta=0$ 时标量判据给出 $f_+=0$ 和 $f_-=4\cot^2t>0$，因而 $J_-$ 在所选紧区间上一致正定。连续性和块比较使得 $|\Delta|$ 充分小时，$J_-$ 的全部特征值以及 $J_+$ 的第一块特征值均有正的统一下界。故第二块的较小特征值确为两个条件态的最小特征值。

将较小根有理化可得一致的量级

$$
\nu\asymp\frac{\Delta^4}{\cos^2\beta+\Delta^2},
$$

其中 $\Delta=0$ 时取零。若 $\Delta\ne0$，有理化公式 $h^2x^2/[2(L+\sqrt{L^2-h^2x^2})]$ 的分母介于 $2L$ 与 $4L$。固定 $\beta\ne\pi/2$ 时，首项为 $\sin^2\beta\,\Delta^4/(32\cos^2\beta\sin^2t)$，而在 $\beta=\pi/2$ 时精确为 $\sin^2(\Delta/2)/2$。

在这里两个条件态之和有一致的最小正特征值，$\nu$ 在 $\Delta=0$ 附近一致地趋小。由谱调用数界，完整指标盒实验的极小极大调用数为

$$
\left(H^5+H^6\frac{\Delta^4}{\cos^2\beta+\Delta^2}\right)
\epsilon^{-2}(\log H+\log(1/\delta))
$$

的量级，常数依赖于 $t$ 和所选角度紧区间，$\Delta=0$ 时商定义为零。固定非四分之一转的中间角时，转折尺度为 $|\Delta|\asymp H^{-1/4}$，中间角为四分之一转时则为 $H^{-1/2}$。两个尺度下，所实现的两次实际直角接续始终存在。

### 有限素数窗口 {#ou-tft-relation-prime-window}

在 $B<\log p\le B+T$ 内按 $(\log p)/p$ 归一化抽取素数，取 $X=a\log p\bmod2\pi$。记 $\lambda=n\cdot a$、$E=B+T$，总权重记为 $W$。在任意正权重窗口内，精确关系给出 $m_n=1$。反过来，若窗口含两个相异素数且 $m_n=1$，单位圆上凸组合取等迫使 $\lambda\log p$ 与 $\lambda\log q$ 均属于 $2\pi\mathbb Z$。素因子唯一分解保证两对数之比无理，故 $\lambda=0$。若窗口只有一个素数，反向结论可能不成立。对非零模态，记

$$
R(u)=e^{-u}\big(\vartheta(e^u)-e^u\big),\qquad
r(u)=8(1+u)^2e^{-u/2},\qquad
I(B)=16\big((B+1)^2+4(B+1)+8\big)e^{-B/2}.
$$

这里 $\vartheta(x)=\sum_{p\le x}\log p$。冻结的经典 RH 界给出 $u\ge0$ 时的 $|R(u)|\le r(u)$。直接积分得 $I(B)=\int_B^\infty r(u)\,du$。[素数权重估计](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-phase-prime-window-error)

对数坐标下的加权素数测度满足 $dM=du+dR+R\,du$。因此，在 $(B,E]$ 上对 $e^{i\lambda u}$ 分部积分给出精确误差式

$$
\int_{(B,E]} e^{i\lambda u}\,dM(u)-\int_B^E e^{i\lambda u}\,du
=e^{i\lambda E}R(E)-e^{i\lambda B}R(B)+(1-i\lambda)\int_B^E e^{i\lambda u}R(u)\,du.
$$

设 $D_0=r(B)+r(E)+I(B)$、$D_\lambda=D_0+|\lambda|I(B)$。半开区间约定在端点为素数时也与原窗口一致。特别地，$|W-T|\le D_0$。若 $T>D_0$，利用连续均值的模至多为一，得到

$$
\left|m_n-e^{i\lambda(B+T/2)}\operatorname{sinc}(\lambda T/2)\right|
\le\frac{D_\lambda+D_0}{T-D_0},
$$

其中 $\operatorname{sinc}(z)=\sin z/z$，在 $z=0$ 处取一。若 $|\lambda|T\ge4$ 且最后的误差界不超过 $1/16$，则非零模态满足 $|m_n|\le9/16$。用复数误差至多为 $1/8$ 的估计量，以 $3/4$ 为阈值即可将其与精确关系区分。

对不加限制的频率三元组，在每次独立均匀移相的实验里，一致的有限次检验需要间隔条件。例如取 $a=(1,\sqrt2,2+\sqrt2)$、$a'=(1,\sqrt2,2+\sqrt2+\xi)$ 和 $n=(2,1,-1)$。每次使用同一素数和偏移作耦合。一个区间在圆上平移 $\Delta$ 后，对称差的长度至多为 $2|\Delta|$，所以每次调用奇偶比特不同的条件概率至多为 $|\xi|(B+T)/\pi$。该界适用于抽取本次偏移之前选定的任意宽度。耦合一直保持到首次不同时，$N$ 次调用记录的总变差距离至多为 $N|\xi|(B+T)/\pi$。非共振频率趋近精确共振时，此界趋于零。

### 实际零点的有限整数范围 {#ou-tft-relation-ordinate-box}

`CERT` 取 Odlyzko 表的第 $1,4,5$ 行，中心误差至多为 $3\cdot10^{-9}$。将表中中心扩大 $10^9$ 倍得 $h=(14134725142,30424876126,32935061588)$。对满足 $\|n\|_\infty\le986$ 的非零整数向量，$|h\cdot n|-3\|n\|_1$ 的整数最小值为 $18831$，在 $(550,-170,-79)$ 及其相反数达到。因此，实际零点三元组对这个范围的每个非零模态都有 $|n\cdot a|\ge18831/10^9$。[零点来源和行号约定](ch15-s05-s04-spin7-gate-address.md#ou-spin-coordinate-four-zero-prefix)

固定前两坐标后至多需检查第三坐标的两个候选。将 $n$ 与 $-n$ 视为一对。若 $(i,j)\ne(0,0)$，选取满足 $i>0$ 或 $i=0,j>0$ 的代表。由于 $h_3>3$ 且 $|k|$ 的 Lipschitz 常数为一，误差扣除后的差额在实变量 $k\le -(h_1i+h_2j)/h_3$ 上严格递减，在另一侧严格递增。因此只需检查拐点下取整和上取整，超出整数区间 $[-986,986]$ 时截到边界。$i=j=0$ 的最小值为 $h_3-3$。下列整数复算也给出高度 $987$ 时的失败结果。此时 $(138,987,-971)$ 的线性组合区间包含零。

~~~text
for H in [986, 987]:
    best = h3 - 3
    for i = 0,...,H:
        for j = (1 if i == 0 else -H),...,H:
            k0 = floor(-(h1*i + h2*j)/h3)
            for k in [clip(k0,-H,H), clip(k0+1,-H,H)]:
                best = min(best, abs(h1*i+h2*j+h3*k)-3*(i+abs(j)+abs(k)))
    assert best == (18831 if H == 986 else -2278)
~~~

当 $B\ge50$、$T\ge300000$ 时，已认证范围内的每个非零模态均有 $|m_n|<0.36$。事实上 $|\lambda|<77000$，且 $u\ge50$ 时 $r(u)<4\cdot10^{-7}$，$I(B)<7\cdot10^{-7}$。后两界由单调性和 $e>19/7$ 得出。连续均值的模至多为 $2/((18831/10^9)T)\le0.354027$，素数权重造成的误差小于 $2\cdot10^{-7}$。有限证书确定了这一结论覆盖的整数向量范围。
## 原生反转重置后的两次查询信息 {#ou-native-reversal-two-query-risk}

`MODEL / ARGUED` 取[原生双侧门](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query) $H_{a,b}(q)=u_aq\bar u_b$，其中 $u_a=(1+a_1i+a_2j+a_3k)/2$，$a,b\in\{\pm1\}^3$。均匀选取其隐藏双位 $s=(\prod_j a_j,\prod_j b_j)$，再在相应的十六门块内均匀选取初始门。观察者恰作两次普通门信道调用，中间进行已知次数 $r\ge0$ 的[原生反转重置](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversed-history-parity-memory)。给定当前门，每次重置与查询装置独立，观察者不获得重置标签。允许任意相干参考记忆、中间操作和反馈。同时正确猜出**两位**的最优概率为

$$
S_r=\frac14+\frac34\,5^{-r}.
$$

最大最坏块正确率也等于此值。两次调用间进行零次、一次和两次重置的正确率分别为 $1,2/5,7/25$。

### 任意策略的上界

记块内每个元素 $D_{gh}=1/16$，重置核为 $P=(I+K\otimes K)/10$，其中 $K$ 是四顶点完全图的邻接矩阵。其特征值为 $1,1/5,-1/5$，常数空间是特征值 $1$ 的特征空间。因此

$$
P^r=\begin{cases}
(1-5^{-r})D+5^{-r}I,&r\text{ 为偶数},\\
(1-5^{-(r-1)})D+5^{-(r-1)}P,&r\text{ 为奇数}.
\end{cases}
$$

对任意固定查询策略，令 $f_s(g,h)\in[0,1]$ 表示两次调用分别作用指定门 $g,h$ 时猜出双位 $s$ 的概率，其中计入全部内部随机性和中间测量。条件正确率是按初始均匀律和转移核对 $f_s$ 求平均，因此关于转移核是仿射的。在 $D$ 下，两次门是在同一隐藏块内独立均匀重抽的。每个块的平均信道均为同一完全退极化信道，带参考系时亦然。因此任意策略的记录律均与 $s$ 无关，等先验正确率为 $1/4$。在 $I$ 下，正确率至多为一，[两个纠缠载荷可达到一](appendix-g-native-phase-readouts.md#mirror-arc-octant-entangled-two-midpoint-payloads)。于是偶数分支给出所述最优值。

一次重置时 $P_{gh}\le(8/5)D_{gh}$，因为十个允许的下一门各以概率 $1/10$ 出现。利用 $f_s$ 的非负性，$P$ 下的等先验正确率至多为 $(8/5)(1/4)=2/5$。奇数分支进而给出上界 $S_r$。这一论证覆盖任意有限记忆规模的自适应策略。

### 双载荷达到上界

记 $B=\{1,i,j,k\}$，$K_{x,y}(q)=xq\bar y$。制备两个四维载荷上的实单位态 $\operatorname{vec}(K_{i,i})/2$，将一个载荷保留在记忆中直至第二次调用。选择第二个门作用在矩阵左侧的向量化次序，联合输出为

$$
\tfrac12\operatorname{vec}(H_{c,d}K_{i,i}H_{a,b}^{t})=
\tfrac12\operatorname{vec}(K_{u_ci\bar u_a,\,u_di\bar u_b}).
$$

在十六向量基 $\operatorname{vec}(K_{x,y})/2$（$x,y\in B$）上测量。其正交归一性由双侧迹公式 $\operatorname{tr}(K_{x,y}^{t}K_{v,w})=4\langle x,v\rangle\langle y,w\rangle$ 得出。

固定 $a$，同一符号积类中的四个 $c$ 给出正交的单侧旋子。商 $u_c\bar u_a$ 为带符号坐标单位，$c=a$ 时为单位元。不同三元符号恰在两处相异，故商的实部为零。由乘积公式其虚部坐标均为 $1/2$ 的整数倍，三个这种坐标的平方和为一时，只有一个坐标的模为一。右乘 $\bar u_a$ 保持正交性，因此三个备选项给出相异的虚部坐标射线。$u_ai\bar u_a$ 的 $i,j,k$ 坐标为 $(0,(a_1a_2+a_3)/2,(a_1a_3-a_2)/2)$，故当符号积为 $+1$ 时它是带符号的 $j$ 轴，为 $-1$ 时是带符号的 $k$ 轴。因此 $u_ci\bar u_a$ 遍历四条坐标射线，三个 $c\ne a$ 的备选项恰遍历其余三条射线。右侧同理。

称单侧不变门对应的射线为目标射线，位 $+1$ 对应 $j$，位 $-1$ 对应 $k$。一次重置后测得两个目标射线的概率为 $1/10$，两侧均偏离各自目标的九个射线对也各以概率 $1/10$ 出现。在每一侧将 $k,1$ 赋给猜测 $+1$，将 $j,i$ 赋给猜测 $-1$。无论真值是哪一位，其三个非目标射线中恰有两个被赋给正确猜测。因此十个可能的射线对中恰有四个使两位同时猜对，每个块的正确率均为 $2/5$。

在 $D$ 下，由上述四射线计算，十六个测量射线对服从均匀律。上述奇数重置规则和偶数重置规则（将 $j$ 赋给 $+1$，$k$ 赋给 $-1$，$1,i$ 各赋给一位）在每个块中的正确率均为 $1/4$。根据已知次数 $r$ 的奇偶性选用相应规则，转移核恒等式给出每个块均可达到 $S_r$，从而也证明最坏块的最优值。两个符号积精确守恒，而两次调用共同恢复双位相对于均匀猜测的最优优势按 $5^{-r}$ 衰减。

### 最优恢复指定的一位

若只要求恢复指定的一位，例如左侧符号积，同一两次调用实验中的最优正确率为

$$
T_r=\frac12+\frac{3-(-1)^r}{4}\,5^{-r}.
$$

双位与单个指定比特的两个最优策略可采用不同输入。为界定一次重置后的单比特正确率，额外告知观察者实际发生的是哪一分支。以概率 $1/10$ 两侧均不变，正确率至多为一。以概率 $9/10$ 两侧分别独立变成各自的三个其他标签之一。在变化分支中固定右侧的门序列分布，将左侧转移写为 $(4D_1-I_1)/3$，其中 $D_1$ 表示在四个左标签中独立均匀重抽，$I_1$ 表示保留。即使把右侧序列告知观察者，$D_1$ 下左位仍隐藏。对每个固定的右标签 $b$，$q\mapsto u_aq\bar u_b$ 的平均信道与左位无关，因为四个 $u_a$ 构成同一实四维空间的正交归一基，而门矩阵关于 $u_a$ 线性。在任一此种基上展开信道平均，均给出相同的矩阵乘积和。独立重抽左标签使这一论证逐次适用，即使两次调用间有反馈。因此替换为 $D_1$ 的实验正确率为 $1/2$。替换为 $I_1$ 的实验正确率非负，利用正确率关于左侧转移核的仿射性，得到变化分支正确率至多为 $(4(1/2)-0)/3=2/3$。一次重置的正确率至多为 $1/10+(9/10)(2/3)=7/10$。

为达到该界，将输入改成 $\operatorname{vec}(K_{i,1})/2$，仍在上述十六向量基上测量。右侧报告是 $u_d\bar u_b$ 的射线，恰在 $d=b$ 时为 $1$，否则为虚部坐标射线，因此可精确读出分支。若门不变，左侧报告仍为目标射线。若两侧均变化，左侧报告在其三条非目标射线上均匀分布。不变分支中将 $j$ 赋给 $+1$，$k$ 赋给 $-1$。变化分支中采用反向赋值，将 $k,1$ 赋给 $+1$，$j,i$ 赋给 $-1$。对任一左位真值，两分支的条件正确率分别为一和 $2/3$。当独立重抽时，左侧报告均匀且与右侧报告独立，两分支的均衡赋值（在不变分支也将 $1,i$ 各赋给一位）给出 $1/2$。保留同一门时这一方案精确读出左位。代入转移核恒等式的两分支，对任意 $r$（含零）得到 $T_r$，并在每个奇偶块中均达到该值。

## 隐藏重置次数与两次查询的完整谱信息 {#ou-native-reversal-spectral-mixtures}

`MODEL / ARGUED` 在前述两次调用实验中，令 $R$ 是取非负整数的随机变量，具有任意已知概率律，预先抽取且与奇偶双位、初始门、重置转移随机性和装置独立。观察者可以不知道其实际取值。定义两个谱矩

$$
x=\mathbb E[5^{-R}],\qquad y=\mathbb E[(-1/5)^R].
$$

正确猜出双位与猜出指定一位的等先验最优概率分别为

$$
S=\frac14+\frac34x,\qquad T=\frac12+\frac{3x-y}{4}.
$$

告知 $R$ 的实际取值也不能改善这两个正确率。对 $R$ 取条件期望即以固定次数的各最优值的平均为上界。双位目标仍用双载荷输入 $\operatorname{vec}(K_{i,i})/2$。若两个测量射线都属于 $\{j,k\}$，分别赋给对应位。若恰有一个属于 $\{j,k\}$，将此射线赋给相反的位，另一位公平猜测。若两个射线都不属于该集合，则两位独立公平猜测。保留同一门时，这一规则精确读出双位。一次重置时，两个目标射线的结果贡献 $1/10$ 的正确率。其余九个非目标射线对中，一个两侧均在 $\{j,k\}$ 内，给出错误答案，四个恰有一侧在该集合内，条件正确率为 $1/2$，四个两侧均不在，正确率为 $1/4$。总正确率为 $1/10+2/10+1/10=2/5$。独立均匀重抽时，每个块的正确率仍为 $1/4$。因此同一规则同时达到每个块内全部固定次数最优值。指定一位时，前述构造的右侧标记已经读出不变或变化分支，同一规则适用于 $I,P,D$。故两个方案均在隐藏次数时达到条件平均上界。

### 对任意两次查询策略充分的经典测量

对每侧符号类的四个标签，记 $A=\mathbf1\mathbf1^t/4$，$C=I_4-A$。对 $R$ 平均后的块内转移矩阵为

$$
Q=A\otimes A+xC\otimes C+y(A\otimes C+C\otimes A).
$$

固定初始门，令 $L\in\{0,1,2\}$ 为后继门与其不同的侧数。这三类分别有 $1,6,9$ 个后继。矩阵 $Q$ 中对应的每个转移概率分别为 $(1+9x+6y)/16$、$(1-3x+2y)/16$ 和 $(1+x-2y)/16$。因此 $L$ 的概率律为

$$
q(x,y)=\frac1{16}(1+9x+6y,\ 6(1-3x+2y),\ 9(1+x-2y)).
$$

给定初始门和 $L$，后继在相应类内均匀选取。只要两种候选实验有相同的奇偶双位先验与块内均匀初始律，初始门和奇偶双位的分布就与 $L$ 和重置次数律无关。因此，可以从 $L$ 经同一个随机映射生成两个实验的完整门序列。任意策略的记录又是该序列的同一个随机映射，故其全变差距离由两种候选 $q$ 律的全变差距离控制。

该界对任意两个重置次数律均可达，无需知道隐藏奇偶双位。制备双载荷输入 $\operatorname{vec}(K_{1,1})/2$，测量上述位移坐标射线。输出射线的两因子为 $u_c\bar u_a$ 和 $u_d\bar u_b$ 的射线。由前述商的计算，各侧标签未变时且仅在此时，其射线为 $1$。计数非单位射线便精确读出 $L$。因此所有两次调用策略的最大全变差距离为

$$
\frac{|9\Delta x+6\Delta y|+6|-3\Delta x+2\Delta y|+9|\Delta x-2\Delta y|}{32}.
$$

两种律的先验概率相等时，最优二元辨识正确率为一半加该距离的一半。全变差为零当且仅当 $\Delta x=\Delta y=0$，故两个矩是此重置次数实验的两次调用观测的完整不变量。在独立重复试验中，同一测量逐次给出充分统计量。给定逐次测得的 $L$ 值，利用共同的条件门律即可模拟任意其他策略的记录。上述最优正确率也可恢复 $x=4(S-1/4)/3$ 及 $y=3x-4(T-1/2)$。或者用测得的概率 $q_0,q_1$ 解两个线性方程，得到 $x=(8q_0-4q_1+1)/9$ 和 $y=(4q_0+2q_1-1)/3$。

### 谱矩的精确可达域

令 $a=(x+y)/2$、$b=(x-y)/2$，分别为偶数与奇数重置次数的加权质量。可达域为三角形

$$
a\ge0,\qquad b\ge0,\qquad a+5b\le1,
$$

去掉原点。每个有限偶数次数对其加权质量的贡献至多为一，每个奇数次数至多为 $1/5$，由此得到必要条件。由于 $5^{-R}>0$ 几乎处处成立，故 $a+b>0$。对充分性，偶数轴上的每个 $0<a\le1$ 均可由 $1,5^{-2},5^{-4},\ldots$ 中相邻两项凸组合得到。奇数轴上同理使用 $5^{-1},5^{-3},\ldots$。若 $a,b>0$，在次数零上赋概率 $a$，在奇数次数上赋总概率 $1-a$。所需的条件奇数矩 $b/(1-a)$ 属于 $(0,1/5]$，故相邻两个奇数次数便足够。于是每个可达谱均有一个至多三点支撑的代表律。等号 $a+5b=1$ 成立当且仅当全部质量落在次数零和一上。缺失的顶点 $(0,0)$ 属于闭包，对应独立重抽门的实验。两次调用一般无法辨明同一等价类内的完整次数律。

### 经典零点上的两个正谱读数

将隐藏次数的重置实验重复 $n$ 轮，各轮独立抽取同律次数，始终保留同一个奇偶块，只查询初始门与终端门。平均转移核为 $Q^n$，两个非常数特征值为 $x^n,y^n$。由前述最优正确率，对 $n\ge0$，归一化的双位正确率余量为 $j_n=x^n$，指定一位的余量为 $h_n=(3/2)x^n-(1/2)y^n$。除几乎必然 $R=0$ 的无重置律外，有 $0<x<1$、$|y|\le x$。记 $K_t(\theta)=(1-t^2)/(1-2t\cos\theta+t^2)$，两个余量序列的对称傅里叶级数给出

$$
W_J=K_x,\qquad W_T=\tfrac32K_x-\tfrac12K_y.
$$

两核的圆周平均均为一，且严格为正。对 $W_T$ 的正性，由可达三角形得 $y\le x$、$3x-2y\le1$。由于 $(-1,1)$ 上有 $x/(1+x^2)\ge y/(1+y^2)$，比值 $K_x/K_y$ 关于 $\cos\theta$ 单调不减，最小值在 $\theta=\pi$ 处，为 $(1-x)(1+y)/[(1+x)(1-y)]$。此值大于 $1/3$，因为

$$
1-2x+2y-xy\ \ge\ \tfrac32x(1-x)>0.
$$

$Q^n$ 在任意固定初始门处的返回概率为 $(1+9x^n+6y^n)/16$。减去 $1/16$ 后除以初始余量 $15/16$，得傅里叶核 $(3K_x+2K_y)/5=(9W_J-4W_T)/5$。当 $R=1$ 时，恰为[归一化原生返回核](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversal-return-landau-law)。

在[冻结的经典 RH 输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)下，固定素数 $p$，记 $u=x/\sqrt p$、$v=y/\sqrt p$。对核 $W$ 定义缩放漂移

$$
d_p(W)=-\frac{\pi}{\log p}\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}(W(\gamma\log p)-1),
$$

其中正零点纵坐标按重数计。则

$$
d_p(W_J)=\frac{u}{1-u},\qquad d_p(W_T)=\frac32\frac{u}{1-u}-\frac12\frac{v}{1-v}.
$$

为取此极限，将傅里叶和截断于 $L=\lceil2\log\log Y/(-\log x)\rceil$。两个系数序列的模均由 $2x^n$ 控制，由 $N(Y)=O(Y\log Y)$ 得除以 $Y$ 后的中心尾项为 $O_x(x^L\log Y)=o(1)$。每个保留频率 $p^n$ 的高度归一化余弦主项为 $-\log(p)/(2\pi p^{n/2})$。用于原生返回核的 Gonek 一致 Landau 估计给出趋于零的总误差，因为 $p^L$ 由 $\log Y$ 的某个固定次幂控制。对几何级数求和即得上述两个漂移。特别是当 $R=1$ 时，$u=1/(5\sqrt p)$、$v=-u$，两漂移归为 $u/(1-u)$ 与 $u(2+u)/(1-u^2)$。

记 $d_J=d_p(W_J)$、$d_T=d_p(W_T)$，则在单个素数上的两极限即可恢复两次查询的完整谱矩

$$
x=\sqrt p\,\frac{d_J}{1+d_J},\qquad y=\sqrt p\,\frac{3d_J-2d_T}{1+3d_J-2d_T}.
$$

对固定素数 $p$，此反解在整个混合区域内具有统一的条件控制。映射 $z\mapsto\sqrt p\,z/(1+z)$ 在 $[-1/(1+\sqrt p),1/(\sqrt p-1)]$ 上导数至多为 $\sqrt p(1+1/\sqrt p)^2$，这一区间包含归一化漂移 $u/(1-u)$ 与 $v/(1-v)$ 的可能取值。因此可从理想极限读数稳定地恢复两个谱矩。对被排除的几乎必然 $R=0$ 的律，序列为常数，两个平均为一的密度均变为零角处的单位点质量。独立重抽门的闭包点 $x=y=0$ 给出常数核及零漂移。

## 同一隐藏重置次数的查询层级 {#ou-native-shared-count-moment-hierarchy}

`MODEL / ARGUED` 如[隐藏次数实验](#ou-native-reversal-spectral-mixtures)一般，在每个试验中预先抽取一个非负整数 $R$，在 $n$ 次普通门信道调用之间的每个间隔均使用同一次数。给定实际的 $R$，各间隔按 $P^R$ 演化，给定当前门时各间隔的转移随机性独立。初始门在隐藏奇偶块内均匀选取。定义

$$
M_k=\mathbb E[5^{-kR}],\qquad N_k=\mathbb E[(-1)^R5^{-kR}]\quad(k\ge1).
$$

两个 $R$ 律对每种 $n$ 次调用策略（含相干记忆与自适应操作）产生相同输出统计，当且仅当它们的 $M_k,N_k$ 在 $1\le k\le n-1$ 全部相同。这一判据也包括只调用一次、矩集合为空的情形。每增加一次调用，不可辨识的等价类严格细化。全部阶次共同确定完整的概率律。

### 上界及精确谱矩读数

块内指定的 $n$ 门历史的概率为初始均匀概率与 $n-1$ 个转移概率之积。$P^R$ 的每个元素均关于 $X=5^{-R}$、$Y=(-1)^RX$ 仿射，故其乘积是 $X,Y$ 的次数至多为 $n-1$ 的多项式。每个单项式 $X^iY^j$ 等于 $5^{-(i+j)R}$ 乘以 $(-1)^{jR}$。对历史概率求平均只需上述矩及归一化条件。给定历史，任意策略的条件输出律与候选次数律无关，故矩相同足以保证含自适应调用的操作等价。

为证明必要性，使用 $n$ 个独立最大纠缠标签输入，联合输出为 $v_{a_1b_1},\ldots,v_{a_nb_n}$。如[单次奇偶位实验](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query)，到 $u_{a_j}\otimes u_{b_j}$ 的固定等距映射使左右因子分离。在隐藏块的每一侧，标签构成正交归一基。对左因子路径上任选的相邻边集，将其分为连续段，对各段所含的全部槽实施循环置换。该置换在乘积态上的期望等于各循环上内积的乘积，恰在所有选取的相邻对左标签相同时为一，否则为零。对任意选取的右侧边集独立实施同样的置换。两侧置换张量积的期望就是全部指定等式同时成立的概率。置换未必为 Hermitian 算子，其 Hermitian 部分具有相同实期望，且是谱落在 $[-1,1]$ 内的观察量。

对每条边令 $E$ 为左标签相同的指示量、$F$ 为右标签相同的指示量。给定 $R$，转移矩阵每行的标签相同与否的分类概率相同，因此各边的 $(E,F)$ 给定 $R$ 后独立。$E,F$ 的均值均为 $(1+3Y)/4$，$EF$ 的均值等于 $(1+9X+6Y)/16$。两个线性得分

$$
\xi=\frac{(4E-1)(4F-1)}9,\qquad \eta=\frac{4E-1}3
$$

的条件均值分别为 $X,Y$。展开不同边上任意此种得分之积，其期望可表示为前述置换测量得到的等式事件概率的线性组合。因此，以 $k+1$ 次调用，在连续 $k$ 条边上取全部 $\xi$ 的乘积，或取前 $k-1$ 条边的 $\xi$ 与最后一条边的 $\eta$ 的乘积，便分别精确得到 $M_k,N_k$。这是一族在分别重复的试验上实施的期望值测量。所有观察量及参考输入均独立于隐藏奇偶块和次数律。若所列矩之一不同，就有一个有界观察量期望不同，从而有允许的输出统计不同。

### 层级的严格性与次数律的恢复

固定 $n\ge1$。取 $n+1$ 个相异节点 $t_j=5^{-2j}$（$0\le j\le n$），令 $w_j=1/\prod_{i\ne j}(t_j-t_i)$。对单项式 $t^k$ 作 Lagrange 插值并比较最高次项系数，得到

$$
\sum_{j=0}^n w_jt_j^k=0\quad(0\le k<n),\qquad \sum_{j=0}^n w_jt_j^n=1.
$$

由常数恒等式，正系数和负系数的绝对值总和相同且非零。用此总和分别归一化两个符号部分，并将所得概率赋给偶数次数 $2j$。两个概率律的支撑不交。由于次数均为偶数，它们的无符号矩和带符号矩至 $n-1$ 阶相同，而 $n$ 阶矩不同。因此 $n$ 次调用不可辨识，$n+1$ 次可辨识。其联合支撑的 $n+1$ 个节点最少：对至多 $n$ 个相异节点，$0,\ldots,n-1$ 阶普通 Vandermonde 矩阵具有满列秩，故无符号矩相同已强制概率相同。对无范围约束的完整次数律，一般不存在确定它的统一有限调用次数。

对完整矩序列，记 $\mu_r=\Pr(R=r)$。仅用无符号矩，即可逐个确定各概率

$$
\mu_r=\lim_{k\to\infty}5^{kr}\left(M_k-\sum_{j<r}\mu_j5^{-kj}\right)\qquad (r\ge0).
$$

极限前的量等于 $\mu_r+\sum_{j>r}\mu_j5^{-k(j-r)}$，其中尾项至多为 $5^{-k}$。若该式中更低次数的概率已知，一个有限的 $k$ 阶矩就给出具有同一误差上界的上估计。该式证明任意非负整数概率律的唯一性。

若已知几乎必然 $R\le B$，其中 $B\ge1$ 为整数，则在精确总体统计的意义下，恰需 $1+\lceil B/2\rceil$ 次调用才足以辨识每个此类律。记已测的最高矩阶为 $d$，每阶的偶数及奇数部分为 $(M_k+N_k)/2$、$(M_k-N_k)/2$。当 $B=2m$ 时，有 $m+1$ 个偶数节点和 $m$ 个奇数节点。利用节点非零的可逆 Vandermonde 矩阵，$1,\ldots,m$ 阶即可确定奇数节点的概率。归一化条件继而给出偶数部分的零阶矩，用 $0,\ldots,m$ 阶确定偶数节点的概率。当 $B=2m+1$ 时，每个奇偶类有 $m+1$ 个节点，$1,\ldots,m+1$ 阶分别确定两类的全部概率。为证明必要性，若最高阶低于所述阈值，则在 $B+1$ 维坐标中至多有 $1+2d$ 个独立线性方程（含归一化）。由于 $1+2d<B+1$，存在非零实零空间方向。将全部 $B+1$ 个次数上的均匀律沿该方向作足够小的相反扰动，得到两种相异的有效律，且它们具有相同矩。等价定理说明该调用次数下不可辨识。$B=0$ 时仅有一个已知概率律。

若还要求观测矩在所有无范围约束的次数律中验证 $R\le B$，则统一的尖锐阈值为 $2+\lfloor B/2\rfloor$ 次调用，包括 $B=0$。对每个奇偶符号 $\sigma\in\{+1,-1\}$ 定义 $f_\sigma(t)=\prod_{0\le r\le B,\,(-1)^r=\sigma}(1-5^rt)$，空积取一。在自己的奇偶网格 $t=5^{-r}$ 上，多项式对不超过 $B$ 的次数为零，对超过 $B$ 的次数严格为正。两多项式常数系数均为一，最大次数为 $1+\lfloor B/2\rfloor$。因此其按奇偶加权之和的期望由归一化及至该次数的测量矩确定。期望为零即强制次数上界，前述 Vandermonde 反演随后确定该上界内的概率律。对奇数 $B$，先前的下界已经证明必要性。对偶数 $B=2m$，取在 $0,2,\ldots,2m$ 上为正的概率律，再加入节点 $2m+2$。这 $m+2$ 个偶数节点上的 Lagrange 零空间方向保持至 $m$ 阶的全部矩。选取使新节点增加正概率的符号，并以足够小的比例保持旧节点非负。所得无范围约束的律通过 $m+1$ 次调用的全部检验，却违反次数上界。这也证明偶数 $B$（含零）情形的必要性。

### 在素数时钟上区分共用次数与独立抽取次数

观察者跨越 $k$ 个间隔而只调用初始门与终端门时，共用 $R$ 的归一化最优双位正确率余量为 $M_k$，而各间隔独立抽取同律次数时为 $M_1^k$。对应的首尾转移核分别为 $\mathbb E[P^{kR}]$ 与 $(\mathbb E[P^R])^k$。即使中间也发生调用，此处得分仅使用首尾两个输出并丢弃中间输出。 [连续反转调用](appendix-g-finite-trigram-channel-moments.md#ou-native-three-call-parity-recovery)研究使用全部中间输出时的恢复。特别地，$M_2-M_1^2=\operatorname{Var}(5^{-R})$，因此只要次数律非常数，三次调用即可区分两种制备的精确总体统计。固定任意阻尼 $\lambda\in(0,1)$，对应的两个平均为一的正谱密度为

$$
W_{\rm shared}(\theta)=\mathbb E[K_{\lambda5^{-R}}(\theta)],\qquad W_{\rm independent}(\theta)=K_{\lambda M_1}(\theta).
$$

它们在正整数阶 $k$ 的对称傅里叶系数分别是 $\lambda^kM_k$、$(\lambda M_1)^k$。阻尼在抽样前固定，即使 $\Pr(R=0)>0$，两密度仍有限。[同一一致 Landau 论证](#ou-native-reversal-spectral-mixtures)适用，因为两系数序列的模均不超过 $\lambda^k$，在对数截断的分母中使用 $-\log\lambda$。固定素数 $p$，令 $s=\lambda/\sqrt p$、$F(t)=t/(1-t)$。在冻结的经典 RH 下，其缩放漂移为

$$
d_p(W_{\rm shared})=\mathbb E[F(s5^{-R})],\qquad d_p(W_{\rm independent})=F(sM_1).
$$

在 $0\le t<1$ 上有 $F''(t)=2/(1-t)^3>0$。严格 Jensen 不等式给出漂移的正间隙，当且仅当 $R$ 非常数。共用次数核在每个素数处的漂移是解析级数 $\sum_{k\ge1}M_kz^k$ 在 $z=\lambda/\sqrt p$ 处的值。若两个次数律在无穷多个相异素数的漂移相同，这些自变量在单位圆盘内趋于零，解析恒等定理即给出全部 $M_k$ 相同。前述恢复公式随后确定完整概率律。因此该给定谱核的完整素数时钟漂移数据可区分任意共用次数律。这里采用固定正阻尼和总体极限读数。
