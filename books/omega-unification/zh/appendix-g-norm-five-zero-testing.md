# 隐藏或披露纵坐标时检验两种谱制备 {#ou-general-axis-hidden-zero-testing}

`MODEL / ARGUED` 区分两种已知谱制备需要多少次全新观测？隐藏纵坐标时，精确实验化为带擦除的三元符号实验，其临界风险在 $K_Tp_T/\log^2T$ 尺度上服从高斯极限。记录纵坐标后，一致检验的尺度变为 $K_Tp_T$。[附录 A 的素数校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran)已给出隐藏纵坐标的符号风险，[增长素数集校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)则给出其制备类中的尖锐调用常数。这里结合[伴轴噪声一节](appendix-g-norm-five-general-axis.md#ou-general-axis-companion-noise)的范数五纤维与[变设置一节](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler)的 Landau 轮廓，在同一固定观测约定下比较两个底数。

**采样与仪器记录。** 固定满足 $N(T)>0$ 的 $T$；$N(T)$ 按解析重数计数高度不超过 $T$ 的正零点纵坐标。未知假设 $i\in\{0,1\}$ 在全部 $K\ge0$ 次试验中保持不变，两种假设的先验概率相等。两个已知假设仅在 $x_{i,T}>1$ 上不同，共用本原轴、深度 $n\ge1$、伴轴、已配准接收坐标架、闭噪声半径 $\epsilon$ 及耦合 $a\in[0,1]$。记

$$
M=6\cdot5^{n-1},\qquad R=R_{n,\epsilon},\qquad p=\frac{2R}{M}.
$$

每次试验都从这个按重数计的名册中独立、均匀地**有放回**抽取一个纵坐标，再按前文规定的条件权重抽取一个新字：单纤维字的权重为 $1/M$，每个双纤维中守卫为一／零的代表分别具有权重 $(1\pm a\cos(\gamma\log x_{i,T}))/M$。仪器只记录精确的第一条有向轴 $H_v(A)$ 与伴轴报告 $z$，其中 $\|z-W(A)\|_2\le\epsilon$；不记录整数状态、守卫、相位、计时或纵坐标。噪声可以依赖真实字，也可以跨试验相关。独立有放回采样是本模型的选择，与上一节在每个纵坐标处各抽一个字不同。

**定理（有限风险与隐藏纵坐标的边界）。** 定义

$$
\theta_{i,T}=\frac a{N(T)}\sum_{0<\gamma\le T}\cos(\gamma\log x_{i,T}),\qquad
b_i=\frac{1+\theta_{i,T}}2.
$$

以 $R^*_{T,K}$ 表示对决策规则取下确界、对所有合格噪声取上确界的等先验错误概率。稳健解码器 $Y=f_{n,\epsilon}(A)$ 的概率为

$$
\Pr_i(Y=0)=1-p,\qquad
\Pr_i(Y=+1)=\frac p2(1+\theta_{i,T}),\qquad
\Pr_i(Y=-1)=\frac p2(1-\theta_{i,T}).
$$

原始实验的极小极大风险恰好等于独立抽取 $K$ 个上述三元变量的风险。具体而言，令 $B_{j,b}(s)=\binom js b^s(1-b)^{j-s}$ 表示二项概率质量，在 $b=0,1$ 时也按二项分布解释，则

$$
R^*_{T,K}=\frac12\sum_{j=0}^K\Pr\{J=j\}
\sum_{s=0}^j\min\{B_{j,b_0}(s),B_{j,b_1}(s)\},
\qquad J\sim\operatorname{Bin}(K,p).
$$

给定 $J=j$，正符号个数 $S$ 的分布为 $\operatorname{Bin}(j,b_i)$。这个计数公式包括 $p=0$、$K=0$ 以及有限偏置相等 $\theta_{0,T}=\theta_{1,T}$ 的情形，三者的风险均为 $1/2$。零概率计数直接用其概率质量处理，无须使用未定义的对数似然。

渐近断言使用与前文相同的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 和 [C.1 估计](appendix-c.md#尖截断的陆道和)。允许共用几何随 $T$ 变化而产生 $p_T$，但 $a$ 保持固定。对固定素数幂 $q_i>1$，取 $x_{i,T}=q_i\exp(u_{i,T}/T)$，其中 $u_{i,T}\to u_i$，则

$$
\theta_{i,T}\log T\longrightarrow\beta_i
=-\frac{a\Lambda(q_i)}{\sqrt{q_i}}\operatorname{sinc}(u_i),
\qquad \operatorname{sinc}(0)=1.
$$

若底数是固定的大于一的非素数幂，则相应地有 $\beta_i=0$。若 $\delta=\beta_1-\beta_0\ne0$，则对 $\kappa\in[0,\infty]$，

$$
\frac{K_Tp_T}{(\log T)^2}\longrightarrow\kappa
\quad\Longrightarrow\quad
R^*_{T,K_T}\longrightarrow
\Phi\!\left(-\frac{|\delta|\sqrt\kappa}{2}\right),
$$

其中 $\Phi$ 为标准正态分布函数；$\kappa=0$ 时右端为 $1/2$，$\kappa=\infty$ 时为 $0$。当 $p_T>0$ 时，将 $K_T=\kappa(\log T)^2/p_T$ 取整即可实现任意有限正 $\kappa$；零与无穷极限也可以实现。这里不对 $\beta_i$ 相等的情形断言渐近结论，有限公式仍然适用。

**证明，步骤一：完整原始记录的共用信道。** 安全双纤维中的两个闭伴轴球互不相交，所以对每个合格报告，稳健符号都正确；其余纤维一律解码为零。因此即使噪声相关，解码仍给出上述独立三元变量，三元 Bayes 规则给出极小极大风险的上界。

下界使用同一个确定性噪声映射：单纤维和安全纤维报告精确伴轴，每个不安全双纤维报告两中心的中点。后者合格，正是因为其半弦长不超过 $\epsilon$。在此映射下，给定任一非零解码符号，原始记录在相应的 $R$ 个安全代表上均匀分布；给定零，每个单纤维记录的质量为 $(1/M)/(1-p)$，每个不安全中点记录的质量为 $(2/M)/(1-p)$。这些条件律不依赖 $i$：不安全纤维内的成对权重相消，每个安全纤维则具有相同的符号因子。$R>0$ 而某个符号的概率为零时（包括 $\theta_i=\pm1$），将其未使用的核分支仍定义为其 $R$ 个代表上的同一均匀律。$p=0$ 时任意选取未使用的非零分支，只需零分支。这就得到一个从符号到原始记录的共用核。在各次试验中独立应用它，便能模拟这个合格映射下的完整原始律。因此，原始记录的决策规则在该映射下不可能优于三元 Bayes 风险。上下界吻合，证明了等号，也覆盖更大的相关噪声类。非零符号的位置与假设无关；给定 $(J,S)$ 后，两种假设下的符号次序都均匀分布。按此分组乘积概率质量，即得有限公式。

**步骤二：亲和度与两个端点。** C.1、RH 及 $N(T)\sim T\log T/(2\pi)$ 给出所示的 $\beta_i$。置 $\Delta=\theta_{1,T}-\theta_{0,T}$，暂略下标 $T$。单次试验的精确亲和度为

$$
A=1-p+\frac p2\left(\sqrt{(1+\theta_0)(1+\theta_1)}
+\sqrt{(1-\theta_0)(1-\theta_1)}\right).
$$

将两个平方根之差有理化，得到

$$
\begin{aligned}
1-A&=\frac{p\Delta^2}{4}\left[
\frac1{(\sqrt{1+\theta_1}+\sqrt{1+\theta_0})^2}
+\frac1{(\sqrt{1-\theta_1}+\sqrt{1-\theta_0})^2}\right]\\
&=\frac{p\Delta^2}{8}(1+o(1)).
\end{aligned}
$$

末行用了 $\theta_i=O(1/\log T)$，且关于 $p$ 一致。对乘积律 $P,Q$，附录 A 的亲和度不等式为

$$
1-A^K\le\operatorname{TV}(P,Q)\le\sqrt{1-A^{2K}},\qquad
\frac{1-\sqrt{1-A^{2K}}}{2}\le R^*_{T,K}\le\frac{A^K}{2}.
$$

由 $\Delta\log T\to\delta$，有 $Kp\Delta^2\to\kappa\delta^2$。$\kappa=0$ 时，$A^K\to1$，下界趋于 $1/2$；$\kappa=\infty$ 时，$A^K\to0$，上界趋于零。

**步骤三：高斯常数。** 设 $0<\kappa<\infty$。最终 $|\theta_i|<1$，故对保留符号 $s\in\{-1,1\}$，假设一相对于假设零的对数似然为

$$
\log\frac{1+s\theta_1}{1+s\theta_0}
=s\Delta-\frac{\theta_1^2-\theta_0^2}{2}
+O\!\left(|\Delta|\max_i|\theta_i|^2\right);
$$

擦除符号的贡献为零。令 $U=\sum_{r=1}^K Y_r$，求和后在假设 $i$ 下得到

$$
L=\frac{2i-1}{2}J\Delta^2+\Delta(U-\theta_iJ)
+O\!\left(J|\Delta|\max_i|\theta_i|^2\right).
$$

这里 $Kp\to\infty$ 且 $\operatorname{Var}(J)\le Kp$，所以 $J/(Kp)\to1$ 依概率成立。余项为 $O_{\Pr}(1/\log T)$。独立的中心化标记符号 $Y_r-\theta_i|Y_r|$ 方差为 $p(1-\theta_i^2)$，绝对值至多为二。各项除以 $\sqrt{Kp}$ 后均被 $2/\sqrt{Kp}\to0$ 控制，故满足标量 Lindeberg 条件，其和除以 $\sqrt{Kp}$ 后收敛到标准正态分布。因此

$$
L\ \xrightarrow{\mathrm d}
\mathcal N\!\left(\frac{2i-1}{2}\kappa\delta^2,\kappa\delta^2\right).
$$

极限律在零点没有原子。$L$ 为正时选择假设一，平局任意处理，就得到所述等先验极限。预算取整使 $Kp/\log^2T$ 的变化至多为 $p/\log^2T\to0$。取 $K=0$ 或将 $(\log T)^3/p_T$ 取整，分别给出两个端点例子。

**步骤四：披露纵坐标后改变了什么。** 考虑第二种仪器：采样与噪声约定不变，但每次记录 $(\gamma,H_v(A),z)$，仍不记录其他状态、相位或计时。给定 $\gamma$，步骤一给出同样的共用信道约化，此时给定保留符号后的条件符号均值为 $a c_i(\gamma)$，其中

$$
c_i(\gamma)=\cos(\gamma\log x_{i,T}),\qquad
Z_T=\mathbb E_\gamma\bigl(c_1(\gamma)-c_0(\gamma)\bigr)^2.
$$

取固定中心 $q_i>1$，不必为素数幂，并令 $x_{i,T}=q_i\exp(u_{i,T}/T)$，其中 $u_{i,T}$ 有界且趋于 $u_i$。在相同 RH 与 C.1 输入下，

$$
Z_T\longrightarrow
\begin{cases}
1,&q_0\ne q_1,\\
1-\operatorname{sinc}(u_1-u_0),&q_0=q_1.
\end{cases}
$$

为验证这个极限，将每个 $\cos^2$ 展开为 $(1+\cos(2\cdot))/2$，并将 $2c_0c_1$ 展开为和频与差频的余弦之和。当正频率的指数保持在 $(1,\infty)$ 的某个紧子集内时，C.1 除以 $\sqrt{x}N(T)$ 使每个归一化余弦平均一致趋于零。负频率用共轭处理。这覆盖平方项、和频项，以及中心不同时的差频项。中心相同时，差频为 $(u_{1,T}-u_{0,T})/T$。零点计数给出对 $0<s\le1$ 有 $N(sT)/N(T)\to s$，所以按重数加权的 $\gamma/T$ 经验分布收敛到 $[0,1]$ 上的均匀测度。有界失谐的余弦函数一致收敛，于是其平均趋于 $\int_0^1\cos((u_1-u_0)t)\,dt=\operatorname{sinc}(u_1-u_0)$，公式得证。

若 $a>0$ 固定，且极限轮廓不同（中心不同，或同中心而 $u_1\ne u_0$），这个极限为正，因为 $u\ne0$ 时 $\operatorname{sinc}(u)<1$。下列得分只使用披露记录及稳健解码：

$$
V=(c_1-c_0)\left[Y-\frac a2(c_0+c_1)|Y|\right],\qquad
\mathbb E_iV=\frac{2i-1}{2}ap_TZ_T,\qquad
\mathbb E_iV^2\le16p_T.
$$

确实，$\mathbb E_i(Y\mid\gamma)=ap_Tc_i$ 与 $\mathbb E_i(|Y|\mid\gamma)=p_T$ 给出均值；$|c_1-c_0|\le2$，方括号在保留符号上绝对值至多为二，在其他情况下为零。解码符号不受噪声影响，故独立采样使这些得分在每种合格噪声下均独立。按 $\sum V$ 的符号选择假设，由 Chebyshev 不等式，两种假设下的错误概率均至多为 $64/(a^2K_Tp_TZ_T^2)$。所以 $K_Tp_T\to\infty$ 足以对所有合格噪声一致实现风险趋零。

在本模型中，这也是一致检验的必要条件。已有的类别计数给出

$$
C_n\le\sum_{d=0}^{n-1}a_d=5^{n-1},\qquad
p_T=\frac{2R}{M}\le\frac{2C_n}{6\cdot5^{n-1}}\le\frac13.
$$

在共用中点映射下，$K$ 个符号全部擦除的事件概率为 $(1-p_T)^K$；给定此事件，两种假设下的原始条件律相同，也包括披露的纵坐标，因为擦除概率 $1-p_T$ 不依赖 $\gamma$。因此，这种仪器也满足 $R^*_{T,K}\ge(1-p_T)^K/2$。对 $0\le p\le1/3$，有 $-\log(1-p)\le3p/2$，所以 $K_Tp_T$ 的一个有界子序列就会阻止风险趋于零。故在正质量行、$a>0$ 且轮廓不同的条件下，披露纵坐标的一致检验等价于 $K_Tp_T\to\infty$。对隐藏纵坐标的仪器，当 $\delta\ne0$ 时，亲和度与高斯极限则表明一致检验等价于 $K_Tp_T/\log^2T\to\infty$（必要性在有界子序列上应用这些极限）。同中心的两个相反非零失谐因 sinc 为偶函数而具有相等的隐藏主阶均值，但披露轮廓仍不同；披露结论适用，而隐藏情形的异 $\beta$ 定理不适用。若 $a=0$，共用信道下两种仪器的律均与假设无关，任意预算的极小极大风险都为 $1/2$。记录纵坐标是一项额外模型资源；这些统计结论并不构造物理采样器或读出装置。

`CERT` **有限概率控制。** 在 $v=i,n=2,\epsilon=4/5$ 时，$p=1/15$。使用有理替代偏置 $\theta_0=-1/5$、$\theta_1=1/3$。取公分母 $450$，共用中点信道有 26 种原始记录：20 个单纤维权重 $(15,15)$、四个擦除中点权重 $(30,30)$、一个安全正符号权重 $(12,20)$、一个安全负符号权重 $(18,10)$；括号依次列出假设零／一的分子。三元权重为 $(420,420),(12,20),(18,10)$。对每个 $K=0,1,2,3,4$，枚举原始序列及三元序列，分别相乘整数权重，对两假设乘积的较小者求和，再除以 $2\cdot450^K$。另按所示二项公式中的 $(J,S)$ 分组，得到完全相同的有理风险；$K=1$ 时为 $221/450$。这个步骤说明可用整数运算复现有限控制。它检查这些替代偏置的概率约化，不把它们认作真实有限 zeta 零点名册的偏置，也不认证渐近定理。
