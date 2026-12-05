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

上界对该模态选定一组切面宽度，每次独立均匀取相位偏移。下界针对任意相位分布，允许自适应选取宽度和偏移。当 $H\ge2$ 时，同一组窄切面宽度可同时估计 $0<\|n\|_\infty\le H$ 的全部模态，尖锐的联合调用数为 $H^5\epsilon^{-2}(\log H+\log(1/\delta))$ 量级。有限素数窗口有明确的频率间隔时，这个读数可以检验指定的整数关系。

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
