# 隐藏或披露纵坐标时检验两种谱制备 {#ou-general-axis-hidden-zero-testing}

`MODEL / ARGUED` 区分两种已知谱制备需要多少次全新观测？隐藏纵坐标时，精确实验化为带擦除的三元符号实验，其临界风险在 $K_Tp_T/\log^2T$ 尺度上服从高斯极限。记录纵坐标后，一致检验的尺度变为 $K_Tp_T$。在下文的[稀疏保留极限](#ou-general-axis-zero-poisson-risks)中，我们给出披露纵坐标与指定比较位的精确 Poisson 风险级数，并证明对不同素数上的固定素数幂，当 $a>0$、$p_T\to0$、$K_Tp_T\to\lambda>0$ 时，每个固定有限字母表相对完整纵坐标都有一致的正渐近风险差距。标签逐次独立编码，允许随 $T$ 变化及使用独立私有随机性。对固定 $0<a<1$、$0<\lambda<\infty$，在观察稳健符号之前编码的[尖锐字母表速率](#ou-general-axis-zero-label-rate)为 $L^{-1}$；[先观察符号再编码](#ou-general-axis-zero-sign-aware-labels)将最优差距降为 $L^{-2}$，并给出两种实验的实际固定 $L$ 极限及符号条件下的确定性区间最优解。[端点扩展](#ou-general-axis-zero-sign-aware-endpoint)将这两个速率延至 $a=1$。这些结论先固定 $L$；末节的[一致截断比较](#ou-general-axis-zero-joint-cutoff)证明相位输运的尖锐速率为 $1/\log T$，并给出 $L$ 随 $T$ 增长时仍保持风险阶的充分范围。[附录 A 的素数校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran)已给出隐藏纵坐标的符号风险，[增长素数集校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)则给出其制备类中的尖锐调用常数。这里结合[伴轴噪声一节](appendix-g-norm-five-general-axis.md#ou-general-axis-companion-noise)的范数五纤维与[变设置一节](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler)的 Landau 轮廓，在同一固定观测约定下比较两个底数。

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

渐近断言沿用[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位和 [C.1 估计](appendix-c.md#尖截断的陆道和)。允许共用几何随 $T$ 变化而产生 $p_T$，但 $a$ 保持固定。对固定素数幂 $q_i>1$，取 $x_{i,T}=q_i\exp(u_{i,T}/T)$，其中 $u_{i,T}\to u_i$，则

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

## 有限区间标签与一位相位对比标签 {#ou-general-axis-zero-height-labels}

`MODEL / ARGUED` 区间标签保留各高度带内的平均相位对比；比较位则可以保留逐点对比的符号。沿用[隐藏／披露实验](#ou-general-axis-hidden-zero-testing)中独立、有放回的抽样、共用几何与噪声，包括稳健符号 $Y$ 及候选曲线 $c_i(\gamma)=\cos(\gamma\log x_{i,T})$。[守卫与相位权重模型](appendix-g-norm-five-general-axis.md#ou-general-axis-guard-and-landau)规定这些曲线；新标签是一项额外记录资源。

**定理（有限标签与相位对比）。** 设 $B=B_T(\gamma)$ 为已知、确定性的有限值标签，两种假设使用同一编码。给定 $B$，前文步骤一的共用中点核在其最不利噪声映射下，从 $(B,Y)$ 恢复原始第一轴／伴轴信道，不恢复潜在纵坐标。因此，其 $K$ 次试验的 Bayes 风险等于记录 $(B,H_v(A),z)$ 的极小极大风险。

对固定分割 $0=t_0<t_1<\cdots<t_m=1$，置 $I_j=(t_{j-1},t_j]$、$w_j=t_j-t_{j-1}>0$，在 $\gamma/T\in I_j$ 时记录 $B=j$。记

$$
N_j(T)=N(t_jT)-N(t_{j-1}T),\qquad
\pi_j=\frac{N_j(T)}{N(T)},\qquad
\theta_{i,j}=a\mathbb E[c_i(\gamma)\mid B=j],\qquad
b_{i,j}=\frac{1+\theta_{i,j}}2.
$$

$\pi_j=0$ 时任取未使用的 $\theta_{i,j}\in[-1,1]$。由零点计数，$\pi_j\to w_j$；单次试验的精确律为

$$
P_i(B=j,Y=s)=\frac{p\pi_j}{2}(1+s\theta_{i,j})\quad(s=\pm1),\qquad
P_i(B=j,Y=0)=\pi_j(1-p).
$$

令 $J_j$ 计数第 $j$ 区间的活跃符号，$J_{\mathrm e}$ 计数全部擦除。这些计数与假设无关：

$$
(J_1,\ldots,J_m,J_{\mathrm e})\sim
\operatorname{Multinomial}(K;p\pi_1,\ldots,p\pi_m,1-p).
$$

给定这些计数，正符号数相互独立，$S_j\sim\operatorname{Bin}(J_j,b_{i,j})$。使用前文定义的二项质量 $B_{k,b}(s)$，精确极小极大风险为

$$
R^{*,B}_{T,K}=\frac12\mathbb E_J
\sum_{s_1=0}^{J_1}\cdots\sum_{s_m=0}^{J_m}
\min\left\{\prod_{j=1}^m B_{J_j,b_{0,j}}(s_j),
\prod_{j=1}^m B_{J_j,b_{1,j}}(s_j)\right\}.
$$

这包括零权重、$p=0$、$K=0$ 及条件偏置相等的情形。擦除的区间标签不携带假设信息；给定擦除，它们有共用概率 $\pi_j$。

沿用同一临界线定位与 [C.1](appendix-c.md#尖截断的陆道和)。对固定素数幂 $q_i$，取 $x_{i,T}=q_i\exp(u_{i,T}/T)$，其中 $u_{i,T}\to u_i$，置 $A_i=a\Lambda(q_i)/\sqrt{q_i}$。若某候选为固定非素数幂底数，则改置 $A_i=0$，此时可令其 $u_i=0$。于是

$$
\log T\,\theta_{i,j}\longrightarrow
-\frac{A_i}{w_j}\int_{I_j}\cos(u_i t)\,dt.
$$

定义连续的极限对比及其区间平均：

$$
f(t)=A_0\cos(u_0t)-A_1\cos(u_1t),\qquad
d_j=\frac1{w_j}\int_{I_j}f(t)\,dt,\qquad
E=\sum_{j=1}^m w_jd_j^2.
$$

对每个 $\kappa\in[0,\infty)$，包括 $E=0$，有

$$
\frac{K_Tp_T}{\log^2T}\longrightarrow\kappa
\quad\Longrightarrow\quad
R^{*,B}_{T,K_T}\longrightarrow\Phi\!\left(-\frac{\sqrt{\kappa E}}2\right).
$$

若该比值趋于无穷且 $E>0$，风险趋于零。所有区间平均在主阶相等（$E=0$）时，不对发散比值断言结论。

**区间标签的证明。** 对各标签条件化步骤一的约化：安全代表与擦除原始记录仍具有同一共用条件核，只需将 $\theta_i$ 换为 $\theta_{i,j}$。未使用分支仍可任取。核输出原始信道并保持标签不变，不模拟纵坐标。对每种允许的相关噪声，稳健解码给出匹配上界。在中点映射下，共用的区间标签、位置与次序可按活跃计数及正符号计数分组，得到有限公式。

对每个正的固定端点 $t_j$，在高度 $t_jT$ 对**同一个** $x_{i,T}$ 应用 C.1，利用[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位取实部并除以 $\sqrt{x_{i,T}}$。相减端点和，主项为

$$
-\frac{a\Lambda(q_i)T}{2\pi\sqrt{x_{i,T}}}
\int_{t_{j-1}}^{t_j}\cos(u_{i,T}t)\,dt.
$$

截断高度为零时，零点和及其积分均恰好为零，无须在高度零应用 C.1。有限个正端点在归一化前的误差为 $O(\log^2T)$。由 $N_j(T)\sim w_jT\log T/(2\pi)$，除以 $N_j(T)$ 即得条件极限，以及在固定区间间一致的 $\theta_{i,j}=O(1/\log T)$。固定非素数幂 $x$ 对应的最近素数幂频率 $\log(x/q)$ 非零，其端点积分有界，故同一极限为零。

置 $\Delta_j=\theta_{1,j}-\theta_{0,j}$、$D_T=\sum_j\pi_j\Delta_j^2$，则 $\log^2T\,D_T\to E$。将步骤二中有理化的亲和度恒等式按区间求和，得到单次试验亲和度 $\mathcal A_T$：

$$
1-\mathcal A_T=\frac p8\sum_j\pi_j\Delta_j^2(1+o(1))
=\frac p8D_T(1+o(1)).
$$

相对误差在这些固定区间及 $p$ 上一致，差为零的项贡献恰为零。前文乘积亲和度界证明：$KpD_T\to0$ 时风险趋于 $1/2$（特别包括有限 $\kappa$ 且 $E=0$）；$KpD_T\to\infty$ 时可一致检验。

对 $0<\kappa E<\infty$，令 $\ell$ 为单次试验中假设一相对于假设零的对数似然：擦除时为零，$(j,s)$ 时为 $\log((1+s\theta_{1,j})/(1+s\theta_{0,j}))$。条件偏置最终均在内部。为直接核对矩，置 $h_i=\theta_{i,j}$、$d=h_1-h_0$，对另一个偏置求条件均值的导数，得

$$
\begin{aligned}
\mathbb E_0[\ell\mid j,\mathrm{active}]
&=-\int_{h_0}^{h_1}\frac{v-h_0}{1-v^2}\,dv
=-\frac{d^2}{2}(1+O(\log^{-2}T)),\\
\mathbb E_1[\ell\mid j,\mathrm{active}]
&=\int_{h_0}^{h_1}\frac{h_1-v}{1-v^2}\,dv
=\frac{d^2}{2}(1+O(\log^{-2}T)),\\
\operatorname{Var}_i(\ell\mid j,\mathrm{active})
&=(1-h_i^2)\bigl(\operatorname{arctanh}h_1-
\operatorname{arctanh}h_0\bigr)^2
=d^2(1+O(\log^{-2}T)).
\end{aligned}
$$

采用定向积分时，$d<0$ 也满足这些公式。条件均值为 $O(d^2)$；跨区间及擦除的混合均值方差为 $O(p\sum_j\pi_j\Delta_j^4)=O(pD_T/\log^2T)$，因而也是 $O(p/\log^4T)$。条件化遂给出

$$
\mathbb E_i\ell=\frac{2i-1}{2}pD_T(1+o(1)),\qquad
\operatorname{Var}_i\ell=pD_T(1+o(1)).
$$

对数的 Taylor 展开给出一致界 $|\ell-\mathbb E_i\ell|=O(1/\log T)$，包括擦除情形。总方差趋于 $\kappa E>0$，故这些中心化、独立、有界的增量满足标量 Lindeberg 条件。因此其总和的极限律为 $\mathcal N((2i-1)\kappa E/2,\kappa E)$。在零处设阈值即得所述高斯风险。这证明全部有限 $\kappa$ 情形，结合亲和度便得所断言的无穷情形。

**细化区间与单次切分。** 在每个被细分的区间上应用 Cauchy--Schwarz，便知细化使 $E$ 增大：它们是 $f$ 的区间平均投影的 $L^2[0,1]$ 范数平方。由 $f$ 的一致连续性，

$$
E\longrightarrow\int_0^1 f(t)^2\,dt
\quad\text{当固定分割的网格趋于零时}.
$$

这是先取固定分割渐近后，极限能量之间的极限，不是关于随 $T$ 变化的分割的断言。对 $r\in(0,1)$ 处的单次单调切分，置 $F(r)=\int_0^r f(t)\,dt$、$M_f=F(1)$（区别于前文的字数 $M$），则

$$
E=\frac{F(r)^2}{r}+\frac{(M_f-F(r))^2}{1-r}
=M_f^2+\frac{[F(r)-rM_f]^2}{r(1-r)}.
$$

在同一素数幂中心，$A_0=A_1=A$、$u_0=\pi$、$u_1=2\pi$ 给出 $f(t)=A(\cos\pi t-\cos2\pi t)$、$M_f=0$ 及 $F(1/2)=A/\pi$。所以 $r=1/2$ 的切分给出 $E=4A^2/\pi^2$，而无标签时的主阶对比为零。

对同一素数幂中心处的精确相反失谐 $x_\pm=q\exp(\pm u/T)$，$u$ 固定，在每个固定分割上 $f$ 均恒为零。更精确地说，两个 C.1 余弦主项在各区间上的积分相同，逆平方根前因子相差 $O(1/T)$，归一化误差为 $O(\log T/T)$。因此

$$
\Delta_j=O(\log T/T),\qquad
\frac{K_Tp_T(\log T)^2}{T^2}\longrightarrow0
\quad\Longrightarrow\quad R^{*,B}_{T,K_T}\longrightarrow\frac12.
$$

确实，前因子差在归一化后的贡献为 $O(1/(T\log T))$，由误差项控制；应用亲和度下界即可。这是单向的低预算结论。

**一位比较标签。** 现在使用确定性、通常非单调的标签

$$
B=\boldsymbol1\{c_1(\gamma)\ge c_0(\gamma)\},\qquad
\Delta(\gamma)=c_1(\gamma)-c_0(\gamma).
$$

这里 $\Delta$ 是逐点曲线差，不是前面的条件偏置差。在同一最不利中点模型下，它的单次总变差恰好保留完整披露高度实验的总变差：

$$
\operatorname{TV}(P_0^{B,Y},P_1^{B,Y})
=\frac{ap}{2}\sum_{b=0}^1
\left|\mathbb E_\gamma[\boldsymbol1\{B=b\}\Delta]\right|
=\frac{ap}{2}\mathbb E_\gamma|\Delta|
=\operatorname{TV}(P_0^{\gamma,Y},P_1^{\gamma,Y}).
$$

这是因为第 $b$ 类内各符号质量差为 $sap\mathbb E[\boldsymbol1\{B=b\}\Delta]/2$，擦除质量相等。绝对差求和再除以二给出第一个等号；每类内 $\Delta$ 符号固定，给出第二个等号，平局贡献为零。条件原始信道核给出相同的单次最优极小极大 Bayes 错误概率。此等式不声称多次试验的精确充分性。

显式的一致规则使用 $W=(2B-1)Y$ 及其已知均值 $\mu_i=\mathbb E_iW$。于是

$$
\mu_1-\mu_0=ap_T\mathbb E_\gamma|\Delta|,\qquad
\operatorname{Var}_i W\le\mathbb E_iW^2=p_T,\qquad
\mathbb E_\gamma|\Delta|\ge\frac12\mathbb E_\gamma\Delta^2.
$$

末项不等式使用 $|\Delta|\le2$。将 $\sum_{k=1}^K W_k$ 与 $K(\mu_0+\mu_1)/2$ 比较，高于阈值时选假设一。Chebyshev 将任一错误概率界为 $4/[Ka^2p_T(\mathbb E|\Delta|)^2]$。对固定 $a>0$，以及步骤四已建立的 $\mathbb E\Delta^2$ 极限为正的分离轮廓，一致检验因此等价于 $K_Tp_T\to\infty$：充分性来自此界，必要性来自同一个全擦除下界 $(1-p_T)^K/2$ 及 $p_T\le1/3$。$a=0$ 时风险仍为 $1/2$。

比较位编码器使用两条已知候选曲线及相位名册。与单调区间标签不同，它先分离逐点符号再平均，故相反失谐仍可区分。这是指定观测模型中的信息比较，并未构造标签编码器的物理实现。

## 稀疏保留时的 Poisson 风险与有限字母表差距 {#ou-general-axis-zero-poisson-risks}

`MODEL / ARGUED` **定理。** 固定不同素数上的两个素数幂 $q_0,q_1>1$，取 $x_{i,T}=q_i$ 及固定 $a\in(0,1]$。沿用本页已配准、精确第一轴的共用几何、环境空间中的对抗伴轴半径，以及全新、独立、有放回的采样。几何可随 $T$ 变化，但同一行的两个假设共用深度、坐标架与噪声界，不另设共用未知干扰参数。将[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线定位与 [C.1 的固定实数 $x$ 估计](appendix-c.md#尖截断的陆道和)结合。设

$$
p_T\longrightarrow0,\qquad K_Tp_T\longrightarrow\lambda\in[0,\infty).
$$

区分三种仪器。披露仪器记录 $(\gamma,H_v(A),z)$，标签仪器记录 $(B,H_v(A),z)$，原有隐藏仪器仅记录 $(H_v(A),z)$。前两种都保留同样的带符号字几何，分别额外披露纵坐标或其所选标签。以下完整风险 $R^{*,\gamma}_{T,K_T}$ 专指第一种仪器。比较位仪器的风险记为 $R^{*,B}_{T,K_T}$，其中

$$
B=\boldsymbol1\{\cos(\gamma\log q_1)\ge\cos(\gamma\log q_0)\}.
$$

令 $h$ 为 $\mathbb T^2=(\mathbb R/2\pi\mathbb Z)^2$ 上归一化的乘积 Haar 测度。记名册相位为 $U_i=\gamma\log q_i\bmod2\pi$，保留符号为 $S=Y\in\{-1,1\}$；在极限公式中，$U=(U_0,U_1)$ 具有分布 $h$。对 $u=(u_0,u_1)$、$s\in\{-1,1\}$，定义保留标记的密度及其 $m$ 标记风险

$$
g_i(u,s)=\frac{1+sa\cos u_i}{2},\qquad
r_m^\gamma=\frac12\sum_{s\in\{-1,1\}^m}
\int_{(\mathbb T^2)^m}\min\left\{\prod_{j=1}^m g_0(u_j,s_j),
\prod_{j=1}^m g_1(u_j,s_j)\right\}\,dh^{\otimes m}.
$$

空乘积及零重积分均取一。再令

$$
\eta=\frac{4a}{\pi^2},\qquad d_i=\frac{1+(2i-1)\eta}{2},\qquad
r_m^B=\frac12\sum_{t=0}^m\min\{B_{m,d_0}(t),B_{m,d_1}(t)\}.
$$

则两个精确极小极大风险满足

$$
\begin{aligned}
R^{*,\gamma}_{T,K_T}&\longrightarrow
\mathcal R_\gamma(\lambda)=e^{-\lambda}\sum_{m=0}^{\infty}\frac{\lambda^m}{m!}r_m^\gamma,\\
R^{*,B}_{T,K_T}&\longrightarrow
\mathcal R_B(\lambda)=e^{-\lambda}\sum_{m=0}^{\infty}\frac{\lambda^m}{m!}r_m^B.
\end{aligned}
$$

对每个 $m$，$r_m^\gamma\le r_m^B$。有 $r_0^\gamma=r_0^B=1/2$、$r_1^\gamma=r_1^B=(1-\eta)/2$，且对每个 $\lambda>0$，$\mathcal R_\gamma(\lambda)<\mathcal R_B(\lambda)$。$\lambda=0$ 时两个极限均为 $1/2$。若改取 $a=0$，所有有限预算与极限风险均为 $1/2$。

更一般地，固定任意整数 $L\ge1$。在每个 $T$，允许任意共用核 $Q_T(\ell\mid\gamma)$ 将纵坐标编码为 $\ell\in\{1,\ldots,L\}$，在观察 $Y$ 之前使用全新私有随机性，并在各试验中独立使用同一个核，不作自适应。令 $R^{*,Q_T}_{T,K_T}$ 为记录 $(\ell,H_v(A),z)$ 的风险。当 $a>0$、$\lambda>0$ 时，存在不依赖这些核的 $\delta_L>0$，使

$$
\liminf_{T\to\infty}\bigl(R^{*,Q_T}_{T,K_T}-R^{*,\gamma}_{T,K_T}\bigr)\ge\delta_L.
$$

核本身无须有极限。这个断言限于上述逐次共用、独立随机化的有限字母表编码，不把指定比较位认作重复检验中的最优二元设计。

**证明。原始记录的精确约化。** 显式复用步骤一的共用中点核。不安全双纤维报告两中心的中点，单纤维与安全纤维报告精确中心，均遵守同一个环境噪声界。在每个 $\gamma$，给定符号 $s$ 的所有 $R$ 个安全代表都有因子 $(1+sa\cos(\gamma\log q_i))/M$。因此，在该映射下，对其中任一代表 $r$，

$$
P_i(r,B=b,Y=s)=\frac{P_i(B=b,Y=s)}R\qquad(s=\pm1),
$$

给定 $\gamma$ 时也成立，随机标签 $\ell$ 亦然。零质量分支沿用步骤一的约定。不安全对的权重相消，所以擦除概率为 $1-p_T$，与 $\gamma$ 无关，其原始条件核也与假设无关。这证明同一个反向核从相应的边信息与 $Y$ 恢复完整原始记录，无须另添干扰参数。固定这个确定性最不利映射时，记录独立同分布。任意允许的、可能相关的噪声下，确定性稳健解码仍给出相同的独立同分布数据。因此解码的上界与共用核的下界相等，披露及标签实验的精确极小极大风险就是相应边信息与 $Y$ 的 Bayes 风险。

保留数 $J_T\sim\operatorname{Bin}(K_T,p_T)$ 与假设无关。给定 $J_T=m$，保留标记独立同分布，擦除标记及保留位置均为辅助数据。给定两个余弦相位后，精确纵坐标的条件律也与假设无关，因为其似然只通过 $g_i$ 依赖这些相位。因此丢弃这部分精确纵坐标不改变完整风险。

**相位极限与 Poisson 求和。** 定义截断名册的归一化相位测度

$$
\mu_T=\frac1{N(T)}\sum_{0<\gamma\le T}
\delta_{(\gamma\log q_0,\gamma\log q_1)\bmod2\pi}.
$$

对任意非零整数对 $(k,l)$，唯一素因子分解给出 $x=q_0^kq_1^l\ne1$。$x>1$ 时，RH 将 $x^\rho$ 化为 $\sqrt x\,e^{i\gamma\log x}$；C.1 的积分主项为 $O_{k,l}(T)$，固定 $x$ 的余项为 $O_{k,l}(\log^2T)$。故未归一化的指数和为 $O_{k,l}(T)$。$x<1$ 时对 $1/x$ 的和取共轭。除以 $N(T)\sim T\log T/(2\pi)$ 后，每个非平凡特征的平均趋于零。三角多项式在连续函数中一致稠密，故 $\mu_T\Rightarrow h$。保留事件与 $\gamma$ 独立，保留标记具有同一相位极限。

对固定 $m$，完整风险的被积函数是相位的连续函数，固定张量积的弱收敛 $\mu_T^{\otimes m}\Rightarrow h^{\otimes m}$ 给出 $r_m^\gamma$。比较位的不连续边界 $\cos u_0=\cos u_1$ 为 Haar 零测集，所以乘以有界连续密度 $g_i$ 后各单标记单元的质量也收敛，有限个单元的乘积给出比较位的固定 $m$ 极限。$J_T\Rightarrow\operatorname{Pois}(\lambda)$；$\lambda=0$ 时也可直接由 $\mathbb E J_T\to0$ 得出。截去 $m>M$ 的风险贡献至多为 $\Pr(J_T>M)/2\le\mathbb E J_T/[2(M+1)]$。期望有界，先取固定 $M$ 的极限，再令 $M\to\infty$，得到两个级数及零端点。

**比较位的闭式。** 在 Haar 极限中，给定一个保留标记置 $D=(2B-1)S$。同时将两个余弦取负并令 $S$ 变号，保持各假设的标记律不变，使 $B$ 翻转而 $D$ 不变。因此在每个假设下 $B$ 公平且与 $D$ 独立。交换两个相位坐标又给出

$$
\mathbb E_iD=(2i-1)\eta,\qquad
\eta=\frac a2\mathbb E_h|\cos U_0-\cos U_1|.
$$

为计算期望，取独立、Haar 均匀的两个角 $\alpha,\beta$。整数映射 $(\alpha,\beta)\mapsto(\alpha+\beta,\alpha-\beta)$ 是满射环面同态，故将 Haar 测度推前为 Haar 测度。余弦差的绝对值成为 $2|\sin\alpha\sin\beta|$，其平均为 $2(2/\pi)^2=8/\pi^2$。于是 $\eta=4a/\pi^2$，$m$ 个 $D$ 中正号数为 $\operatorname{Bin}(m,d_i)$，独立的公平 $B$ 可丢弃，得到 $r_m^B$。前节的单标记全变差恒等式给出 $r_1^\gamma=r_1^B$。重复标记的严格差距由下面更一般的论证给出。

**所有固定有限字母表的一致差距。** 令

$$
\mu_{\ell,T}(U)=\mathbb E_\gamma\!\left[\boldsymbol1\{(U_0,U_1)\in U\}Q_T(\ell\mid\gamma)\right],
\qquad \sum_{\ell=1}^L\mu_{\ell,T}=\mu_T.
$$

在两个保留标记的符号为 $+,-$ 时，实际似然乘积之差为

$$
F(u,v)=g_1(u,+)g_1(v,-)-g_0(u,+)g_0(v,-).
$$

若 $\cos u_0=-b_j,\cos u_1=b_j$、$\cos v_0=-b_k,\cos v_1=b_k$，则直接展开得到 $F(u,v)=a(b_j-b_k)/2$。选择 $L+1$ 个不同的 $b_j\in(1/4,3/4)$，并在这些相位点周围选择两两不交、边界为 Haar 零测集的开邻域 $U_j$。连续性与有限个有序对允许将邻域同时缩小，使每个 $U_j\times U_k$（$j\ne k$）上的 $F$ 都具有 $b_j-b_k$ 的符号且 $|F|\ge c>0$。这也覆盖反向有序对及 $a=1$。置 $u_* =\min_j h(U_j)>0$。由弱收敛，对充分大的 $T$，$\mu_T(U_j)\ge u_*/2$。每个邻域中至少有一个标签的质量不小于 $u_*/(2L)$；抽屉原理给出两个不同邻域 $U_j,U_k$ 共用某个这样的标签 $\ell$。

给完整数据 $(\gamma,S)$ 添加独立的 $Q_T$ 标签不改变其 Bayes 风险。对子测度乘积的所有标签对求和，得到 $\mu_T^{\otimes2}$，所以即使编码依赖相位之外的纵坐标精度，仍可逐单元比较完整风险与标签风险。在两标记单元 $((\ell,+),(\ell,-))$ 内，独立使用同一编码核给出相位基准测度 $\mu_{\ell,T}\otimes\mu_{\ell,T}$。矩形 $U_j\times U_k$ 与 $U_k\times U_j$ 分别使有符号密度积分的正、负部分都至少为 $c u_*^2/(4L^2)$。将整个单元相加时，$\int|F|$ 与 $|\int F|$ 的严格三角不等式使全变差至少损失此数，故两标记 Bayes 风险至少增加

$$
\varepsilon_L=\frac{c u_*^2}{8L^2}>0.
$$

其他保留数下，标签处理也不能降低错误概率。原始报告的额外部分已由同一极小极大核消去。因此

$$
\liminf_{T\to\infty}(R^{*,Q_T}_{T,K_T}-R^{*,\gamma}_{T,K_T})
\ge e^{-\lambda}\frac{\lambda^2}{2}\varepsilon_L>0.
$$

取 $L=2$ 即得指定比较位的严格 Poisson 差距，无须重复另一套严格性证明。该位确实在同一个 $B_1=B_2=1$、$S_1=+,S_2=-$ 单元内将不同幅度混合。$m=0$ 的风险为 $1/2$；$a=0$ 时所有 $g_i$ 相等，这也证明所有退化情形。

**正保留质量的几何实现。** [变设置一节的终端类别构造](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler)在相继严格正弦纪录处，只保留终端类别，给出 $p_T=(5/3)5^{-n_T}$。沿一个固定非平凡轴选择递增纪录深度 $n_T\to\infty$，并以较早半弦最大值为半径，就有正的 $p_T\to0$。对任意有限 $\lambda>0$，取 $K_T=\operatorname{round}(\lambda/p_T)$ 即可，取整使 $K_Tp_T$ 的误差至多为 $p_T/2$；$\lambda=0$ 可取 $K_T=0$。这里调整的是可选试验预算，不要求几何质量本身逼近任意连续目标。

## 有限标签观测的尖锐风险速率 {#ou-general-axis-zero-label-rate}

`MODEL / ARGUED` **命题（尖锐有限字母表速率）。** 沿用[上一节](#ou-general-axis-zero-poisson-risks)的观测实验，固定不同素数上的两个素数幂、$0<a<1$ 与 $0<\lambda<\infty$，并令 $0<p_T\to0$、$K_Tp_T\to\lambda$。冻结的经典 RH 在此仅通过上一节已经建立的截断相位极限 $\mu_T\Rightarrow h$ 使用。在每个截断处，对观察稳健符号之前、逐次独立使用的共用 $L$ 标签编码核取下确界，定义

$$
\Delta_{T,L}=\inf_Q\left(R^{*,Q}_{T,K_T}-R^{*,\gamma}_{T,K_T}\right).
$$

存在 $0<c(a,\lambda)\le C(a,\lambda)<\infty$，使所有充分大的固定整数 $L$ 满足

$$
\frac{c(a,\lambda)}L
\le\liminf_{T\to\infty}\Delta_{T,L}
\le\limsup_{T\to\infty}\Delta_{T,L}
\le\frac{C(a,\lambda)}L.
$$

采用一个不随截断变化的确定性相位分割即可得到上界。下界允许编码器随 $T$ 变化，并允许各次试验使用独立私有随机性。极限次序是先固定 $L$ 再令 $T\to\infty$，随后比较这些界随 $L$ 的变化。当 $\varepsilon\downarrow0$ 时，要使最优风险差距的上极限至多为 $\varepsilon$，标签预算的必要阶与充分阶均为 $\varepsilon^{-1}$，常数依赖 $a,\lambda$。端点 $a=1$ 的尖锐速率不在本命题内；下文的[端点扩展](#ou-general-axis-zero-sign-aware-endpoint)另行证明它。

**证明。固定标签数下的极限转移。** 复用上一节的共用中点极小极大约化及保留数分解。记给定 $J_T=m$ 的标签风险与完整风险为 $r_{m,T}^{Q_T}$、$r_{m,T}^{\gamma}$。数据处理给出每个计数的非负差距，故

$$
R^{*,Q_T}_{T,K_T}-R^{*,\gamma}_{T,K_T}
\ge\Pr(J_T=2)\left(r_{2,T}^{Q_T}-r_{2,T}^{\gamma}\right),
\qquad
\Pr(J_T=2)\longrightarrow e^{-\lambda}\frac{\lambda^2}{2}.
$$

对任意截断与编码器序列，考虑上一节定义的 $L$ 个相位子测度 $\mu_{\ell,T}$。紧环面上的有限测度弱紧性允许取共同子列，使每个子测度收敛到 $\mu_\ell$。由 $\sum_\ell\mu_{\ell,T}=\mu_T\Rightarrow h$，有 $\sum_\ell\mu_\ell=h$，因而

$$
d\mu_\ell=q_\ell\,dh,\qquad q_\ell\ge0,\qquad
\sum_{\ell=1}^Lq_\ell=1\quad h\text{-几乎处处}.
$$

单标记的标签／符号质量为 $\int g_i(u,s)\,d\mu_{\ell,T}(u)$；$g_i$ 连续，故这些质量收敛。独立编码使两标记质量为其乘积，有限求和与取最小值便给出标签两标记风险的收敛；完整两标记风险按上一节收敛。因此，只需对所有这样的 Haar 核证明一致的两标记下界。对下确界，沿实现 $\liminf_T\Delta_{T,L}$ 的截断子列，选取距下确界 $o_T(1)$ 的编码器，再作上述子列提取即可。对下面固定的确定性分割，其单元边界为 Haar 零测集，故每个固定计数的风险均收敛；均值有界的二项保留数满足上一节的尾界，允许随后作 Poisson 求和。

**对数似然的密度。** 以下均在 Haar 极限的 $H_0$ 下计算。置 $x=\cos u_0$、$y=\cos u_1$。符号 $S$ 公平；给定 $S=s$，$x$ 的密度为 $(1+sax)$ 乘以反正弦密度 $[\pi\sqrt{1-x^2}]^{-1}$，而 $y$ 为独立的反正弦变量。定义

$$
R_s(x,y)=\frac{1+say}{1+sax},\qquad Z=\log R_S(x,y),
\qquad D=\log\frac{1+a}{1-a}.
$$

当 $s=+$ 时，$\log(1+ay)$ 的密度为

$$
p(t)=\frac{e^t}{a\pi\sqrt{1-((e^t-1)/a)^2}},
\qquad \log(1-a)<t<\log(1+a),
$$

区间外取零；$\log(1+ax)$ 的倾斜密度为 $k(t)=e^tp(t)$。当 $s=-$ 时同时反射 $x,y$，得到相同的 $Z$ 分布。由于 $a<1$，两个端点均有限，$p,k$ 在端点只有平方根倒数型奇性，故均属于 $L^{4/3}(\mathbb R)$。Young 卷积不等式给出

$$
f_Z=p*\check k\in L^2(\mathbb R),\qquad \check k(t)=k(-t).
$$

在支撑内部 $(-D,D)$ 的每个紧子区间，$f_Z$ 都有一致正下界：$p,k$ 在各自支撑内部有正下界，而卷积中两个区间的交叠长度在该紧子区间上一致为正。对 $m\ge2$ 个独立标记的对数似然和 $W_m=Z_1+\cdots+Z_m$，Cauchy--Schwarz 给出

$$
\|f_{W_m}\|_\infty\le\|f_Z*f_Z\|_\infty
\le\|f_Z\|_2^2=:B_a<\infty,
$$

因为继续与概率分布卷积不会增加 $L^\infty$ 范数。

**确定性上界与低计数。** 取 $n=\lfloor\sqrt{L/2}\rfloor$，将 $[-1,1]^2$ 等分成 $n^2$ 个正方形，再沿比较对角线 $x=y$ 切分。使用半开单元并固定边界归属，至多需要 $2n^2\le L$ 个标签，不足的标签留空。每个标签记录 $y-x$ 的符号，平局按固定约定处理。$m=0$ 时风险恰为 $1/2$；$m=1$ 时，最优似然判决的符号为 $\operatorname{sign}(S(y-x))$，标签与已知符号已保留它，故风险与完整观测完全相等。

在每个非空单元的闭包内固定一个代表点。由

$$
\left|\frac{d}{dz}\log(1\pm az)\right|\le\frac{a}{1-a}
\qquad(-1\le z\le1),
$$

每个可能符号对应的对数比率在真实点与代表点间相差至多 $C_a/n$，其中 $C_a$ 仅依赖 $a$。对 $m\ge2$，用各标签代表点及实际符号计算对数比率之和，再在零处设阈值。它与完整似然检验的判决不同时，必有 $|W_m|\le C_am/n$。任一判决与完整最优检验不同的事件 $E$ 所产生的等先验超额风险恰为

$$
\frac12\mathbb E_0\left[|e^{W_m}-1|\boldsymbol1_E\right].
$$

用 $|e^w-1|\le |w|e^{|w|}$ 及上面的密度界积分，标签最优判决不劣于该代表点检验，故

$$
0\le r_m^Q-r_m^\gamma
\le C_a'\left(\frac mn\right)^2e^{C_am/n}
\le\frac{C_a'}{n^2}m^2e^{C_am}\qquad(m\ge2).
$$

$\sum_{m\ge2}e^{-\lambda}\lambda^m m^2e^{C_am}/m!$ 有限，而 $n$ 与 $\sqrt L$ 可比。这给出 Haar Poisson 风险差距的 $C(a,\lambda)/L$ 上界；固定分割的计数收敛与二项尾界将它转移到 $\limsup_T\Delta_{T,L}$。

**两标记下界的正曲率。** 任取 Haar 核 $q_1,\ldots,q_L$。在 $(-1,1)^2$ 内选择一个与 $x=y$ 分离的小闭矩形 $P$。将实验加细为：完整披露第二个标记，披露第一个标记是否属于 $P$ 的一位信息；在 $P$ 外完整披露第一个标记，在 $P$ 内保留其符号与标签。这里相位属于 $P$ 指其余弦坐标属于 $P$。这个实验比两个标签更有信息：在已披露相位处可按 $q_\ell$ 用独立私有抽样补出缺失标签；同时它可由两个完整标记生成。因此它相对完整观测的风险差距是双标签差距的下界。

对每个符号与标签，在 $P$ 上定义 $H_0$ 子测度、质量及均值

$$
d\nu_{s,\ell}(u)=g_0(u,s)q_\ell(u)\boldsymbol1_P(u)\,dh(u),
\qquad w_{s,\ell}=\nu_{s,\ell}(\mathbb T^2),\qquad
b_{s,\ell}=\frac1{w_{s,\ell}}\int R_s\,d\nu_{s,\ell}
\quad(w_{s,\ell}>0).
$$

零质量时，将 $b_{s,\ell}$ 任取为下面同一紧区间内的固定值。令 $V$ 为独立的第二个完整标记在 $H_0$ 下的似然比，则 $V=e^Z$。加细后，$P$ 内给定 $(s,\ell)$ 的条件似然比为 $b_{s,\ell}V$。置 $\Phi(t)=\mathbb E_0|tV-1|$。由等先验风险公式，加细实验相对完整实验的差距恰为

$$
\frac14\sum_{s,\ell}\left[
\int\Phi(R_s)\,d\nu_{s,\ell}
-w_{s,\ell}\Phi(b_{s,\ell})\right].
$$

前面的密度下界给出 $f_V(v)=f_Z(\log v)/v$ 在 $(e^{-D},e^D)$ 的每个紧子区间上一致为正。$P$ 位于坐标正方形内部，所以存在紧区间 $I\subset(e^{-D},e^D)$ 同时包含两个 $R_s(P)$ 及全部均值。对阈值积分求导得到几乎处处的公式

$$
\Phi''(t)=\frac{2f_V(1/t)}{t^3}\ge\kappa_a>0\qquad(t\in I).
$$

这里 $1/I$ 也是 $(e^{-D},e^D)$ 内的紧区间；同一积分公式给出局部绝对连续的 $\Phi'$，故该下界确实推出 $I$ 上的一致强凸性。对各均值应用强凸性，线性项积分为零，差距因此至少为

$$
c_a\sum_{s,\ell}\int(R_s-b_{s,\ell})^2\,d\nu_{s,\ell}.
$$

由于 $g_0\ge(1-a)/2$，两个符号的权重都控制同一个 $q_\ell h$。记 $\mathcal F=(R_+,R_-)$、$b_\ell=(b_{+,\ell},b_{-,\ell})$，再用 $\sum_\ell q_\ell=1$，可将下界进一步写为

$$
c_a'\int_P\sum_{\ell=1}^Lq_\ell(u)
\|\mathcal F(x,y)-b_\ell\|^2\,dh(u)
\ge c_a'\int_P\min_{1\le\ell\le L}
\|\mathcal F(x,y)-b_\ell\|^2\,dh(u).
$$

**二维面积与统一下界。** 直接微分得到

$$
\det\frac{\partial(R_+,R_-)}{\partial(x,y)}
=\frac{2a^3(y-x)}{(1-a^2x^2)^2}.
$$

在任意一个内部非对角点附近，可将上述 $P$ 取得足够小，使映射及其逆在该闭片上光滑，Jacobian 的绝对值有正下界与有限上界。Haar 测度的余弦坐标密度为

$$
\frac1{\pi^2\sqrt{1-x^2}\sqrt{1-y^2}},
$$

它在 $P$ 上也有正下界。换元后，$\mathcal F$ 将 $h$ 限制在 $P$ 上所得的推前测度，在像内部的某个圆盘 $D_0$ 上控制正数倍的面积测度。将 $P,D_0$ 只按 $a$ 固定，记 $A=|D_0|>0$。对任意 $L$ 个重建点 $b_\ell$，以它们为中心、半径 $\rho=\sqrt{A/(2\pi L)}$ 的 $L$ 个圆盘在 $D_0$ 内至多覆盖 $A/2$ 的面积。其余至少 $A/2$ 的面积与每个重建点的距离都至少为 $\rho$，所以

$$
\int_{D_0}\min_\ell\|z-b_\ell\|^2\,dz
\ge\frac A2\rho^2=\frac{A^2}{4\pi L}.
$$

由此 $r_2^Q-r_2^\gamma\ge\widetilde c_a/L$，对全部随机核一致成立，零质量标签也已包含。固定 $L$ 的弱极限转移与非负的其余计数贡献遂给出

$$
\liminf_{T\to\infty}\Delta_{T,L}
\ge e^{-\lambda}\frac{\lambda^2}{2}\frac{\widetilde c_a}{L}.
$$

这与确定性上界一起证明所述速率。

## 先观察稳健符号的标签：极限与区间最优解 {#ou-general-axis-zero-sign-aware-labels}

`MODEL / ARGUED` **命题（符号先行的尖锐速率与固定字母表极限）。** 沿用[前一命题](#ou-general-axis-zero-label-rate)的不同底素数、固定 $0<a<1$、$0<\lambda<\infty$、$0<p_T\to0$ 与 $K_Tp_T\to\lambda$。现在先得到稳健解码 $Y$。当 $Y=s\in\{-1,1\}$ 时，以共用核 $Q_T(\ell\mid\gamma,s)$ 输出 $\ell\in\{1,\ldots,L\}$；$Y=0$ 时只输出固定的擦除元数据。核仅使用纵坐标及稳健符号，在每个截断处各次试验独立使用同一核及全新私有随机性，不自适应。擦除时不使用不安全纤维的潜在符号。原始记录仍包含 $(H_v(A),z)$，因而仍可读出 $Y$；$L$ 是每个符号可用的标签数，已可见的符号另计。

将前一实验与新实验的最优原始等先验极小极大风险分别记为

$$
\mathsf P_{T,L}=\inf_{Q_T(\ell\mid\gamma)}R^{*,Q_T}_{T,K_T},\qquad
\mathsf A_{T,L}=\inf_{Q_T(\ell\mid\gamma,s)}R^{*,Q_T}_{T,K_T}.
$$

为给出其极限，对 Haar 核 $q_{s,\ell}(u)\ge0$、$\sum_\ell q_{s,\ell}=1$ 定义

$$
\alpha_i(s,\ell)=\int g_i(u,s)q_{s,\ell}(u)\,dh(u),\qquad
\mathcal F_\lambda(\alpha)=\frac{e^{-\lambda}}2
\sum_{m=0}^{\infty}\frac{\lambda^m}{m!}
\sum_{(s_j,\ell_j)_{j=1}^m}
\min\left\{\prod_{j=1}^m\alpha_0(s_j,\ell_j),
\prod_{j=1}^m\alpha_1(s_j,\ell_j)\right\}.
$$

仍采用空乘积约定。令 $\mathsf A_L$ 为所有这些核上的最小值，$\mathsf P_L$ 为增加约束 $q_{+,\ell}=q_{-,\ell}$ 后的最小值。两个最小值均取到，且每个固定 $L\ge1$ 都有实际极限

$$
\mathsf A_{T,L}\longrightarrow\mathsf A_L,\qquad
\mathsf P_{T,L}\longrightarrow\mathsf P_L.
$$

相对同一个完整披露极限 $\mathcal R_\gamma(\lambda)$，记 $d_L^{\rm post}=\mathsf A_L-\mathcal R_\gamma(\lambda)$、$d_L^{\rm pre}=\mathsf P_L-\mathcal R_\gamma(\lambda)$。对所有充分大的 $L$，有正的、仅依赖 $a,\lambda$ 的常数使

$$
\frac{c}{L^2}\le d_L^{\rm post}\le\frac{C}{L^2},\qquad
\frac{c'}L\le d_L^{\rm pre}\le\frac{C'}L.
$$

下界对任意随截断变化的随机核一致成立。两种实验还满足每个截断处的精确比较及其极限：

$$
\mathsf P_{T,L^2}\le\mathsf A_{T,L}\le\mathsf P_{T,L},\qquad
d_{L^2}^{\rm pre}\le d_L^{\rm post}\le d_L^{\rm pre}.
$$

新实验的 Haar 最优解可取为确定性标量区间编码。具体地，置 $Z_s(u)=\log(g_1(u,s)/g_0(u,s))$ 及前文的 $D=\log((1+a)/(1-a))$，每个符号分别选择有序阈值

$$
-D=t_{s,0}\le t_{s,1}\le\cdots\le t_{s,L}=D,\qquad
\alpha_i^{\boldsymbol t}(s,\ell)
=\int_{\{t_{s,\ell-1}<Z_s\le t_{s,\ell}\}}g_i(u,s)\,dh(u).
$$

端点取固定归属约定；Haar 下这些边界均为零测集。则有限维公式为

$$
\mathsf A_L=\min_{\boldsymbol t_+,\boldsymbol t_-}
\mathcal F_\lambda(\alpha^{\boldsymbol t}).
$$

两个符号允许不同的阈值组；重复阈值对应空单元。

**证明。原始记录与保留数。** 在本页已用的同一个中点噪声映射下，给定每个纵坐标 $\gamma$、假设 $i$ 及安全符号 $s$，原始安全报告在该符号的 $R$ 个代表上均匀分布。这一条件律对所有 $\gamma,i$ 相同。新标签仅依赖 $(\gamma,s)$ 及独立随机性，所以再给定标签，条件律仍然是同一均匀律。擦除概率为 $1-p_T$，与纵坐标及假设无关；擦除原始报告的共用条件律是步骤一给出的单纤维质量 $(1/M)/(1-p_T)$ 与不安全中点质量 $(2/M)/(1-p_T)$。新编码器在此只写固定元数据。零质量分支任意定义。因此，一个共用反向核从 $(Y,\ell)$ 恢复该映射下的原始报告，无须恢复纵坐标或潜在不安全符号。

对任意允许的相关噪声，稳健解码及独立编码给出同一独立试验律，提供极小极大上界；固定中点映射及反向核提供匹配下界。这证明原始极小极大风险等于约化实验的 Bayes 风险。保留仍与纵坐标独立，$J_T\sim\operatorname{Bin}(K_T,p_T)$；给定 $J_T=m$，保留标记独立同分布，单标记质量为 $\mathbb E_\gamma[g_i(U,s)Q_T(\ell\mid\gamma,s)]$。擦除数据及保留位置是辅助数据。前符号实验在擦除时的随机标签也只有共用条件律，故可丢弃。

**紧性、恢复与实际极限。** 对任意新编码器序列定义相位子测度

$$
\mu_{s,\ell,T}(E)=\mathbb E_\gamma[
\boldsymbol1_{\{U\in E\}}Q_T(\ell\mid\gamma,s)],\qquad
\sum_{\ell=1}^L\mu_{s,\ell,T}=\mu_T\quad(s=\pm1).
$$

紧环面上的弱紧性给出共同收敛子列；每个符号的极限子测度之和均为 $h$，所以分别为 $q_{s,\ell}h$。前符号实验用同一组子测度，极限保留 $q_{+,\ell}=q_{-,\ell}$。连续的 $g_i$ 使所有单标记质量收敛。独立性使固定计数的序列质量为这些质量的乘积，风险为其有限个最小值之和。统一尾界 $\Pr(J_T>M)/2\le\mathbb E J_T/[2(M+1)]$ 随后将此收敛提升到整个 Poisson 风险。沿下确界的近最优序列提取子列，便得两种最优风险的下极限不小于相应 Haar 下确界。同一紧性论证直接用于总和为 $h$ 的 Haar 子测度；风险级数的尾项一致受控，故两个 Haar 下确界均取到。

反向恢复不能假定一个任意可测核在离散名册上直接收敛。取网格趋零、边界为 Haar 零测集的有限环面分割，将每个 $q_{s,\ell}$ 替换为各单元上的 Haar 平均。单元平均仍为概率核，且在 $L^1(h)$ 中趋于原核：先用连续函数逼近，再用连续函数的一致连续性控制网格误差。因 $g_i$ 有界，单标记质量及 Poisson 风险也随之收敛。对每个固定分割，将这个单元常数核用于名册相位；Haar 零边界与 $\mu_T\Rightarrow h$ 使其全部单标记质量收敛，再应用同一计数尾界。先令 $T\to\infty$，再细化分割，得最优风险的上极限不大于 Haar 最小值。前符号核的相等约束在单元平均下保持。上下界吻合，证明实际固定 $L$ 极限；此处 RH 仅用于已建立的 $\mu_T\Rightarrow h$。

**成对标签的精确模拟与下界。** 每个前符号核也是一个忽略 $s$ 的后符号核，故 $\mathsf A_{T,L}\le\mathsf P_{T,L}$。反向比较时，给定 $\gamma$，在观察符号之前独立预抽两个标签，使用共用 $L^2$ 标签核

$$
\widetilde Q_T((\ell_+,\ell_-)\mid\gamma)
=Q_T(\ell_+\mid\gamma,+)Q_T(\ell_-\mid\gamma,-).
$$

观察到安全符号 $s$ 后只保留 $\ell_s$；擦除时丢弃两者并输出固定元数据。这准确模拟新编码器，各次试验仍使用独立新随机性。约化实验及其原始反向核均相同，所以 $\mathsf P_{T,L^2}\le\mathsf A_{T,L}$。这不是将单个后符号标签冒充前符号标签，而是明确支付 $L^2$ 的字母表预算。取固定 $L$ 极限，再用前一命题的 $d_N^{\rm pre}\ge c'/N$ 于 $N=L^2$，得到 $d_L^{\rm post}\ge c'/L^2$。紧性证明同时表明任意随截断变化的编码序列，其风险差距的下极限至少为 $d_L^{\rm post}$。

**标量网格上界。** 令 $n=\lfloor L/2\rfloor$，将 $[-D,0]$ 与 $[0,D]$ 各分成 $n$ 个等长区间，标签记录实际 $Z_s$ 的区间，代表值保持其正负号。至多使用 $2n\le L$ 个标签。零点固定归属；在 $Z_s=0$ 上任意判决均无超额损失。$m=0$ 时没有损失，$m=1$ 时标签保留最优似然判决。对 $m\ge2$，代表值之和与真实 $W_m$ 相差至多 $mD/n$。前一证明给出的 $\|f_{W_m}\|_\infty\le B_a$ 与超额风险恒等式遂给出

$$
0\le r_m^Q-r_m^\gamma
\le C_a\frac{m^2}{n^2}e^{mD/n}.
$$

该界的 Poisson 加权和为 $O_{a,\lambda}(n^{-2})$。这些固定相位单元具有 Haar 零边界，故也可直接用于截断恢复。结合成对模拟下界，得后符号的尖锐 $L^{-2}$ 速率；前符号的 $L^{-1}$ 速率来自前一命题及刚证明的实际极限。

**为何确定性区间已最优。** 固定一个符号，在 Haar 的 $H_0$ 条件律下记 $X=R_s=e^{Z_s}$，其分布连续且 $\mathbb E_0(X\mid S=s)=1$。任意随机标签的条件质量记为 $w_\ell$，非零质量上的条件均值记为 $b_\ell$；重新编号使 $b_1\le\cdots\le b_L$，零质量标签略去。令 $A_k=\sum_{\ell\le k}w_\ell$，按 $X$ 的递增分位数取质量分别为 $w_\ell$ 的连续区间，其均值记为 $c_\ell$。每个前缀的新单元取走最小的 $A_k$ 质量，所以

$$
E_k:=\sum_{\ell\le k}w_\ell(c_\ell-b_\ell)\le0,
\qquad E_L=0.
$$

具体而言，旧前缀的选择权重介于零与一之间、积分为 $A_k$；在相应分位数 $v$ 的两侧，$(X-v)$ 乘以旧选择权重与最小值区间指标之差均非负，积分即得前缀不等式。对任意凸函数 $\phi$，在旧均值 $b_\ell$ 处选取非递减的次梯度 $d_\ell$，凸性及求和分部给出

$$
\sum_\ell w_\ell[\phi(c_\ell)-\phi(b_\ell)]
\ge\sum_\ell d_\ell w_\ell(c_\ell-b_\ell)
=\sum_{k<L}(d_k-d_{k+1})E_k\ge0.
$$

因此新的条件均值在凸序上支配旧均值。符号在两个假设下均公平，故记录 $(s,\ell)$ 的似然比就是这个条件均值。给定其他独立标记的似然比乘积 $V\ge0$，函数 $t\mapsto|tV-1|$ 凸。逐个独立替换标记、分别对两个符号作上述重排，使每个 $m$ 的 $\mathbb E_0|\prod_jR_j-1|$ 不减；等先验风险 $1/2-\mathbb E_0|\prod_jR_j-1|/4$ 因而不增。同一重排同时适用于所有计数，故也适用于 Poisson 和。分位区间正是 $Z_s$ 的阈值区间。阈值单纯形紧，边界无原子使单标记质量连续，风险级数一致收敛，最小值遂在所示有限维域内取到。

先固定 $L$ 后取截断极限，再令误差容许值 $\varepsilon\downarrow0$，后符号的必要及充分标签阶为 $\varepsilon^{-1/2}$，前符号为 $\varepsilon^{-1}$。这些是本观测模型的信息成本，不给出物理编码实现或 $T,L$ 联合增长结论。

### 端点 $a=1$：无界对数似然 {#ou-general-axis-zero-sign-aware-endpoint}

`MODEL / ARGUED` **扩展。** 对固定 $a=1$ 与 $0<\lambda<\infty$，上述两种实际固定 $L$ 极限、最小值取到、成对模拟及尖锐速率仍成立。后符号最优解仍可用两个符号各自的确定性阈值组表示，此时外端点为 $-\infty,+\infty$。

**密度与局部下界。** 在 $H_0,S=+$ 下，$\log(1+y)$ 及 $\log(1+x)$ 的密度分别为

$$
p(t)=\frac{e^{t/2}}{\pi\sqrt{2-e^t}},\qquad
k(t)=e^tp(t),\qquad t<\log2.
$$

区间外取零。上端点的奇性为平方根倒数，下尾分别按 $e^{t/2}$、$e^{3t/2}$ 衰减，故 $p,k\in L^{4/3}$。于是 $f_Z=p*\check k\in L^2$，且 $m\ge2$ 时仍有一致有界的和密度。在任意紧 $z$ 区间，卷积可限制到一个共同的内部 $t$ 区间，使两个因子均有正下界，故 $f_Z$ 在每个紧区间上一致为正。对 $r\ge1$、$t<\log2$，有

$$
p(t-r)\le C e^{(t-r)/2},\qquad
k(t-r)\le C e^{3(t-r)/2}.
$$

分别用 $f_Z(-r)=\int p(t-r)k(t)\,dt$ 与 $f_Z(r)=\int p(t)k(t-r)\,dt$，其中剩余指数矩有限，得 $f_Z(-r)\le Ce^{-r/2}$、$f_Z(r)\le Ce^{-3r/2}$。交换 $x,y$ 将 $H_0$ 变为 $H_1$ 并将 $Z$ 变号，因此两假设均有 $\Pr_i(|Z|>M)\le Ce^{-M/2}$，且 $H_0$ 的单标记密度在 $|z|\ge1$ 上有界。

前符号的两标记下界只需前一证明中的固定内部非对角片 $P$：$g_0(u,s)\ge(1-\max_P|x|)/2>0$，两个比率范围均为有限正数，Jacobian 非零；刚得的密度正下界仍使 $\Phi$ 一致强凸。其余换元及面积论证逐项适用，给出 $d_L^{\rm pre}\ge c/L$。成对模拟随即给出 $d_L^{\rm post}\ge c/L^2$。

**非均匀标量网格上界。** 对充分大的 $L$，置

$$
n=\lfloor L/2\rfloor,\quad b=\lceil\sqrt n\rceil,\quad
K=n-b,\quad M=n/b-1,\quad z_k=\frac{k}{n-k}\ (0\le k\le K).
$$

在每个半轴上使用端点 $z_0,\ldots,z_K=M$ 的 $K$ 个有限区间及 $M$ 之后的一个终端区间；负半轴用反射。标签数 $2(K+1)\le L$，代表值均保持正负号。有限单元中包含 $z$ 的区间宽度 $d(z)$ 满足

$$
d(z)\le1,\qquad d(z)\le\frac{2(1+|z|)^2}{n},\qquad
\mathbb E_0[d(Z)^2\boldsymbol1_{\{|Z|<M\}}]\le Cn^{-2}.
$$

前两界由 $z_{k+1}-z_k=n/[(n-k-1)(n-k)]$ 及 $b^2\ge n$ 得到，末界来自指数尾部的有限四阶矩。无终端标记时，判决不一致要求 $|W_m|\le\sum_jd(Z_j)$，故至少存在一个 $j$ 使 $|W_m|\le m d(Z_j)$。当 $m\ge3$，给定该标记，其他 $m-1$ 个对数似然的和密度至多为同一个常数 $B$；超额损失中的 $|e^{W_m}-1|\le e^m|W_m|$ 因而在每个这样的带上积分至多为 $C e^m m^2\mathbb E_0d(Z)^2$。对 $m$ 个候选标记求和，得到 $Cm^3e^m/n^2$。

$m=2$ 时，若两个 $|Z_j|\le3$，总宽度为 $O(1/n)$，用完整 $W_2$ 的有界密度得到 $O(n^{-2})$。若某个 $|Z_j|>3$，不一致及 $d\le1$ 推出 $|W_2|\le2$，从而两个 $|Z_j|>1$。在上述两个候选带中，给定一个标记，另一个标记限制在 $|Z|>1$ 的密度有界；同样积分 $|W_2|$，再用宽度平方期望，仍得 $O(n^{-2})$。终端事件的超额风险至多为两假设事件概率之和的一半，即至多 $Cm e^{-M/2}$。$m=0,1$ 因符号保持而无损失。由于 $M$ 与 $\sqrt n$ 可比，Poisson 求和后得到 $d_L^{\rm post}\le C_\lambda/L^2$。再以 $\lfloor\sqrt L\rfloor$ 个后符号标签作成对模拟，得到 $d_L^{\rm pre}\le C_\lambda/L$。

最后，固定 $L$ 的紧性与恢复证明只用了有界连续的 $g_i$，故在 $a=1$ 完全保留。Haar 下比率为零或无穷的集合为零测集；名册上可用 $g_1-e^t g_0$ 的符号定义有限阈值单元，比率为无穷时归入相应终端单元，两个密度同时为零时任意赋标签。相位单元的边界为 Haar 零测集，所以无须对名册上的奇异对数作有界性假设。区间重排证明只需可积的正比率及其均值，因而仍适用；将阈值改用累积分位概率表示，参数域为紧单纯形，$g_i$ 的可积性使单元质量连续，故阈值最优解也取到。$a=0$ 或 $\lambda=0$ 时仍为前文的零差距退化情形。

## 一致截断比较与增长字母表 {#ou-general-axis-zero-joint-cutoff}

`MODEL / ARGUED` 现在允许标签数随名册截断增长。仍固定 $q_i=p_i^{e_i}>1$，其中 $p_0\ne p_1$ 为素数、$e_i\ge1$ 为整数，且 $x_{i,T}=q_i$；沿用本页的范数五原始噪声约定、共同逐次独立随机编码及稳健符号。记 $\lambda_T=K_Tp_T$、$J_T\sim\operatorname{Bin}(K_T,p_T)$。以下比较始终让截断实验与 Haar 实验使用**同一个实际二项计数**。以 $\mathsf H_{T,L}^{\rm pre},\mathsf H_{T,L}^{\rm post},\mathsf H_T^{\rm full}$ 表示将保留相位律 $\mu_T$ 换成 $h$ 后的三种最优风险；截断侧记为 $\mathsf P_{T,L},\mathsf A_{T,L},\mathsf G_T=R^{*,\gamma}_{T,K_T}$。对 $o\in\{\mathrm{pre},\mathrm{post}\}$，分别令 $\mathsf R_{T,L}^{o}=\mathsf P_{T,L},\mathsf A_{T,L}$，并定义

$$
\Delta_{T,L}^{o}=\mathsf R_{T,L}^{o}-\mathsf G_T,\qquad
\Delta_{h,T,L}^{o}=\mathsf H_{T,L}^{o}-\mathsf H_T^{\rm full},\qquad
\alpha_{\rm pre}=1,\quad\alpha_{\rm post}=2.
$$

环面距离 $d$ 取以弧度计的最短角距离之 $\ell^1$ 或上确界范数，$W_1$ 为相应的最小期望距离。下文常数可依赖这两个固定素数幂及距离选择。由冻结的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)与 [C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)，有

$$
w_T:=W_1(\mu_T,h)=\Theta_{q_0,q_1}(1/\log T).
$$

对每个 $L\ge1$、$K_T\ge0$、$a\in[0,1]$ 及两种编码次序，一致成立

$$
\begin{aligned}
|\mathsf R_{T,L}^{o}-\mathsf H_{T,L}^{o}|&\le a\lambda_Tw_T/2,&
|\mathsf G_T-\mathsf H_T^{\rm full}|&\le a\lambda_Tw_T/2,\\
|\Delta_{T,L}^{o}-\Delta_{h,T,L}^{o}|&\le a\lambda_Tw_T.
\end{aligned}
$$

若 $0<p_T\to0$、$\lambda_T\to\lambda\in(0,\infty)$，则对固定 $a\in(0,1]$，两种差距在 $L^{\alpha_o}=o(\log T)$ 时均为 $\Theta_{a,\lambda}(L^{-\alpha_o})$；$L^{\alpha_o}\le c\log T$ 的充分小固定倍数也足够。这里不要求 $p_T$ 或 $\lambda_T$ 有定量收敛速率。对固定 $0<a<1$，还有更强的有限分辨率估计：存在 $\rho_T=C_{q_0,q_1}/\log T$，使得对每个有限 $\Lambda$、$\lambda_T\le\Lambda$ 及充分大 $L,T$，

$$
\begin{aligned}
\Delta_{T,L}^{o}&\le C_{a,\Lambda}
 \left(L^{-\alpha_o}+\rho_TL^{-\alpha_o/2}\right),\\
\Delta_{T,L}^{o}&\ge\Pr(J_T=2)
 \left(c_aL^{-\alpha_o}-C_a\rho_T^2\right).
\end{aligned}
$$

因此在上述稀疏保留极限中，$0<a<1$ 时符号前 $L\le c(\log T)^2$、符号后 $L\le c\log T$ 均保持尖锐风险阶，其中 $c>0$ 足够小。相位的 $1/\log T$ 阶是尖锐结论；这两个字母表范围是充分条件，未断言其必要性。$a=1$ 使用前一个输运比较及其较小增长范围；$a=0$ 时所有风险恰为 $1/2$，差距为零。

**频率盒内的 Landau 估计及求和。** 取 $H=\lfloor c_0\log T\rfloor$，其中 $c_0>0$ 足够小，使 $H(\log q_0+\log q_1)\le\frac14\log T$。对 $0<\|k\|_\infty\le H$，将 $q_0^{k_0}q_1^{k_1}$ 必要时取倒数，写成既约分数 $x=A/B>1$；于是整数 $A,B\le T^{1/4}$，且 $\log x\ge(A-B)/A\ge1/A$。某个 $2$ 的正整数次幂位于 $[x,2x]$，故最近素数幂 $Q\le2x$。记 C.1 的振荡积分为 $\mathcal J_T(v)=\int_0^T e^{ivt}\,dt$。若 $x\ne Q$，则

$$
|\log(x/Q)|\ge\frac{|A-QB|}{\max(A,QB)}\ge\frac1{2A},\qquad
|\mathcal J_T(\log(x/Q))|\le4A.
$$

对任意实数 $x>1$、$T\ge2$，C.1 以最近素数幂 $Q$ 为主项的和式误差至多为 $10^6[x\log^2(3xT)+\log(2T)/\log x]$。这里 $x\le A\le T^{1/4}$ 且 $1/\log x\le A$，故该误差为 $O(T^{1/4}\log^2T)$。上述非共振积分为 $O(A)$，且 $\Lambda(Q)\le\log(2x)$。应用 RH 并除以 $\sqrt xN(T)$，得到整个频率盒上一致的逐特征标公式。

$$
\widehat\mu_T(k)=
-\frac{T}{2\pi N(T)}
\begin{cases}
(\log p_0)q_0^{-|k_0|/2},&k_1=0,\\
(\log p_1)q_1^{-|k_1|/2},&k_0=0,\\
0,&k_0k_1\ne0
\end{cases}
+O_{q_0,q_1}(T^{-3/4}\log T).
$$

唯一分解保证精确素数幂共振只出现在两条坐标轴。对取倒数的频率使用复共轭。这里 $\widehat\mu_T(k)=\int e^{ik\cdot u}\,d\mu_T(u)$。不能仅凭逐项趋零控制密度：盒内有 $O(H^2)$ 项，其余项绝对值之和为 $O(H^2T^{-3/4}\log T)$；两轴主项则由 $\sum_{j\ge1}q_i^{-j/2}<\infty$ 给出 $O(T/N(T))$。

**平滑与尖锐的 $W_1$ 阶。** 对圆周 Haar 测度，设

$$
F_n(t)=\frac1n\left|\sum_{j=0}^{n-1}e^{ijt}\right|^2,\qquad
k_n=F_n^2/\int F_n^2,\qquad n=\lfloor H/2\rfloor.
$$

用 $F_n(t)=\sin^2(nt/2)/(n\sin^2(t/2))$、$|\sin(t/2)|\ge d(t,0)/\pi$ 及 $F_n\le n$，得到 $F_n\le Cn(1+nd(t,0))^{-2}$；当 $d(t,0)\le1/n$ 时又有 $F_n\ge cn$。积分得 $cn\le\int F_n^2\le Cn$，因此

$$
k_n(t)\le Cn(1+nd(t,0))^{-4},\qquad
k_n(t)\ge cn\ (d(t,0)\le1/n),\qquad
\int d(t,0)k_n(t)\,dt/(2\pi)\le C/n.
$$

乘积核 $\mathcal K_n(u)=k_n(u_0)k_n(u_1)$ 非负、积分为一，频谱支撑在 $\|k\|_\infty\le2(n-1)\le H$，每个 Fourier 系数绝对值不超过一。前述绝对求和直接给出平滑密度

$$
f_T=\mu_T*\mathcal K_n,\qquad
\|f_T-1\|_\infty
\le C\left(T/N(T)+H^2T^{-3/4}\log T\right)=O(1/\log T).
$$

给 $U\sim\mu_T$ 添加独立的乘积核抖动，期望距离为 $O(1/n)$；再将密度 $f_T$ 与 Haar 的共同部分配对，其余质量的运输成本至多环面直径乘以 $\operatorname{TV}(f_Th,h)\le\|f_T-1\|_\infty/2$。这构造了成本 $O(1/\log T)$ 的耦合。反向下界使用在这两种距离下均为 $1$-Lipschitz 的 $\cos u_0$：固定频率的公式及零点计数给出

$$
\int\cos u_0\,d\mu_T
=-\frac{\log p_0}{\sqrt{q_0}\log T}+o(1/\log T),\qquad
\int\cos u_0\,dh=0.
$$

任意耦合的成本都至少为这两个期望之差的绝对值，故下界匹配。

**不依赖标签预算的风险输运。** 先按相位条件平均任意纵坐标编码器，得到 $Q_s(\ell\mid u)$；由于 $g_i$ 只依赖相位与符号，这不改变实验。符号前的约束为 $Q_+=Q_-$。在任意两个相位律的耦合 $(U,V)$ 下，定义共同目标编码器 $\overline Q_s(\ell\mid V)=\mathbb E[Q_s(\ell\mid U)\mid V]$，它保留该约束。在 $H_i$ 下，一标记输出律的总变差至多

$$
\frac12\mathbb E\sum_{s,\ell}
|g_i(U,s)-g_i(V,s)|Q_s(\ell\mid U)
=\frac a2\mathbb E|\cos U_i-\cos V_i|
\le\frac a2\mathbb E d(U,V).
$$

完整披露时，按已披露相位的耦合条件核补出另一相位，得到 $(U,V,S)$，这一步以独立于符号的方式进行。扩充前后的实验可用共用核相互生成，故风险相同。两套扩充后的律相对于耦合与符号计数测度的乘积，分别有密度 $g_i(U,s)$ 和 $g_i(V,s)$。对密度差的绝对值积分，得到相同的界。给定观察到的共同计数 $m$，独立张量化至多乘以 $m$；平均得到 $a\lambda_T\mathbb E d(U,V)/2$。等先验风险的变动不超过两个假设总变差的平均值。反向使用同一耦合的条件核，再分别取编码器与耦合的下确界，证明三种风险的界；相减得到差距界。每个截断都适用[前文的原始记录约化](#ou-general-axis-zero-sign-aware-labels)。约化决策规则通过稳健解码读取符号。在可容许的中点映射下，给定安全符号，原始报告在对应的 $R$ 个代表上均匀分布，这对每个纵坐标和两个假设都成立。进一步给定任一种标签时，这个条件分布仍相同。擦除的条件报告律共用，故擦除不提供假设信息。这些约化给出所述等先验原始极小极大风险。

若另外与固定 $\operatorname{Pois}(\lambda)$ 计数比较，每种风险再增加至多 $\frac12\operatorname{TV}(\operatorname{Bin}(K_T,p_T),\operatorname{Pois}(\lambda))$，且

$$
\operatorname{TV}(\operatorname{Bin}(K_T,p_T),\operatorname{Pois}(\lambda))
\le K_Tp_T^2+|\lambda_T-\lambda|.
$$

第一项由逐次 Bernoulli 与 Poisson 耦合并张量化得到；第二项在较小均值的 Poisson 数上添加独立的均值差 Poisson 数。风险条件值在 $[0,1/2]$，故有因子 $1/2$。增长字母表的证明无需这一步：前文的 Haar 条件上界对同一个编码器同时成立，且实际二项计数满足

$$
\mathbb E e^{tJ_T}=(1+p_T(e^t-1))^{K_T}
\le\exp(\lambda_T(e^t-1))\quad(t\ge0).
$$

所以前文的 $m$ 的多项式乘指数上界仍可求和，给出 $CL^{-\alpha_o}$；两标记下界为 $c_a\Pr(J_T=2)L^{-\alpha_o}$。$a=1$ 的非均匀网格也满足这一求和条件。稀疏保留且均值趋于正有限值时，$\Pr(J_T=2)\to e^{-\lambda}\lambda^2/2>0$。再用风险输运界即得全部 $a\in(0,1]$ 的较小增长范围，包括充分小固定倍数。

**有界位移的有限分辨率律。** 以下固定 $0<a<1$。由 $\mathcal K_n$ 在原点附近的下界及 $f_T\le2$，每个边长 $1/n$ 的小方格都有 $\mu_T$ 质量至多 $C/n^2$：在其中心计算卷积即可。对任意中心 $v$，以相对 $v$ 的这种方格覆盖环面，在接缝处缩短边界格，再用乘积衰减界，可得

$$
\int_{\|u-v\|_\infty>K_0/n}\mathcal K_n(v-u)\,d\mu_T(u)
\le C\sum_{\max(|j_0|,|j_1|)>K_0-2}
\prod_{i=0}^1(1+|j_i|)^{-4}\le CK_0^{-3}.
$$

取足够大的固定 $K_0$，截断核至 $\|u\|_\infty\le K_0/n$ 并重新归一化。核的归一化质量有正的常数下界，而 $f_T\ge1/2$ 与尾界保证截断卷积密度上下均被正常数夹住。因此给 $U$ 添加这个独立截断抖动得到 $V$，其律 $\nu_T$ 满足

$$
c h\le\nu_T\le C h,\qquad d(U,V)\le\rho_T=C_{q_0,q_1}/\log T.
$$

由于 $g_i\ge(1-a)/2$，给耦合乘以 $g_i(U,s)$ 以得到 $H_i$ 下的联合律后，$(V,S)$ 的边缘律上下均受 Haar 标记律 $g_i(v,s)h(dv)$ 的正常数倍控制。对数比值 $Z_s$ 及倒数比值 $1/R_s$ 在环面上全局 Lipschitz。

**有限分辨率上界。** 符号后用前文在零处分界的均匀 $Z_s$ 网格，单标记误差至多 $C_a/L$；$m=0,1$ 无损失。令 $W_m(U,S)=\sum_jZ_{s_j}(U_j)$。当 $m\ge2$ 时，代表值检验与完整检验不同时，$|W_m(U,S)|\le C_am/L$，且 $|W_m(V,S)-W_m(U,S)|\le C_am\rho_T$。这一联合律至多为 Haar $H_0$ 标记乘积律的 $C_a^m$ 倍。该乘积律下，[前文的对数似然密度界](#ou-general-axis-zero-label-rate) 对所有 $m\ge2$ 以同一常数 $B_a$ 成立，其中包括 $m=2$。因此

$$
\Pr_0\{|W_m(U,S)|\le C_am/L\}
\le C_a^m B_a C_am(\rho_T+L^{-1}).
$$

在误判带上，超额风险的被积量 $|e^{W_m(U,S)}-1|/2$ 至多为 $C_amL^{-1}e^{C_am/L}$。两式相乘并用二项指数矩求和，得到符号后上界 $C_{a,\Lambda}(L^{-2}+\rho_T/L)$。用 $\lfloor\sqrt L\rfloor$ 个符号后标签的精确成对模拟，得到符号前上界 $C_{a,\Lambda}(L^{-1}+\rho_T/\sqrt L)$。

**离散两标记的曲率。** 取前文 Jacobian 非零的固定内部余弦坐标小块 $P$，远离 $x=y$。仍完整披露第二标记，并对第一标记披露是否在 $P$；在 $P$ 外完整披露，在其内只保留符号和标签。令 $V_2=R_{S_2}(U_2)$ 为第二标记的似然比，在 $H_1$ 下令 $\eta_T$ 为 $1/V_2$ 的律。由于换测度 $dP_1=V_2dP_0$，凸函数恰为

$$
\Phi_T(r)=\mathbb E_0|rV_2-1|=\int|r-t|\,d\eta_T(t).
$$

选择紧区间 $I\subset(e^{-D},e^D)$，包含两个 $R_s(P)$ 的范围和所有单元均值，且端点留有余量。在 Haar $H_1$ 下交换两个相位坐标，会把倒数似然比变为 Haar $H_0$ 下的似然比。前文 $Z_S$ 在 $H_0$ 下的密度在紧集 $\log I\subset(-D,D)$ 上有正下界，取指数后便得到 $I$ 上的正密度下界。结合 Lipschitz 界和对 Haar 标记律的下界，对每个子区间 $A\subset I$ 有

$$
\eta_T(A)\ge c_a(|A|-C_a\rho_T)_+.
$$

具体地，将 $A$ 两端各缩去 $C_a\rho_T$ 后，$V$ 相位的倒数比值落在缩小区间内就保证 $U$ 相位的倒数比值落在 $A$；对缩小区间积分 Haar 密度下界即可。

对 $r,b\in I$，取任意支撑斜率 $d_b\in\partial\Phi_T(b)$。每个绝对值的 Bregman 余项均非负；在 $r,b$ 之间中间一半的结点 $t$ 上，余项至少为 $|r-b|/2$。上式给出

$$
\Phi_T(r)-\Phi_T(b)-(r-b)d_b
\ge c_a|r-b|^2-C_a\rho_T^2.
$$

在 $t=b$ 有原子时也成立：支撑斜率由该原子处 $[-1,1]$ 内的斜率选择给出，其余项仍非负。具体下界先为 $c|r-b|(|r-b|/2-C\rho_T)_+$，再配方得到所示估计。

对每个符号和标签，按截断 $H_0$ 子测度 $d\nu_{s,\ell}=g_0(u,s)Q(\ell\mid u)\boldsymbol1_P\,d\mu_T$ 取均值 $b_{s,\ell}$；零质量单元任取 $I$ 内的值。积分时线性项消失，误差按单元质量求和，总质量至多一，故不产生 $L\rho_T^2$。由前文的精确风险差公式及 $g_0\ge(1-a)/2$，符号前两标记的差距至少为

$$
c_a\int_P\min_{\ell\le L}
\|\mathcal F(u)-b_\ell\|^2\,d\mu_T(u)-C_a\rho_T^2,
\quad \mathcal F=(R_+,R_-),\quad b_\ell=(b_{+,\ell},b_{-,\ell}).
$$

取 $P'\subset\operatorname{int}P$ 为更小的固定内部块；当 $V$ 的余弦坐标在 $P'$ 内时，充分大 $T$ 下 $U$ 在 $P$ 内。$\mathcal F$ 的 Lipschitz 界及 $\operatorname{dist}(z,B)^2\ge\frac12\operatorname{dist}(z',B)^2-\|z-z'\|^2$，将上式中的积分下界为 $c\int_{P'}\min_\ell\|\mathcal F(v)-b_\ell\|^2\,dh(v)-C_a\rho_T^2$。前文的 Jacobian 与圆盘覆盖论证在 $P'$ 上给出 $c_a/L$。故符号前两标记下界为 $c_a/L-C_a\rho_T^2$；精确成对模拟在 $L^2$ 处给出符号后下界 $c_a/L^2-C_a\rho_T^2$。所有其他计数的差距非负，乘以实际 $\Pr(J_T=2)$ 即得所述下界。最后令 $\rho_TL^{\alpha_o/2}$ 小于充分小常数，同时控制上下界，即得更大的充分增长范围。

## 六素数门址的有限高度证明 {#ou-six-prime-address-cutoff-proof}

沿用六素数一节的随机制备、可见记录 $Y$、活跃维数 $d$ 和观测计数 $J_T$。活跃余弦向量记为 $X(u)$，单标记似然比为 $r_y(X(u))$。该节已证明 Haar 对数似然的有界密度和 Haar 网格上界。 [制备与风险界](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-address-rank-risk)

两标记下界利用凸性。令 $R_2$ 为第二完整标记的似然比，$\eta$ 为 $H_1$ 下 $1/R_2$ 的律。换测度给

$$
\Phi(r)=\mathbb E_0|rR_2-1|=\int|r-t|\,d\eta(t).
$$

若 $R_2$ 在 $H_0$ 下的密度是 $g$，则 $\eta$ 的密度是 $g(1/t)/t^3$，在 $1$ 附近有正下界。选定紧区间 $I$ 包含 $1$ 且位于此邻域，故 $\Phi''\ge c_a>0$（分布意义）。两标记 Bayes 风险为 $1/2-\mathbb E_0|R_1R_2-1|/4$；将第一似然比替换成其单元均值的风险损失，正是 $\Phi$ 的 Jensen 差的四分之一。

取足够小的中央余弦盒 $P\subset(-1,1)^d$，使所有 $r_y(P)$ 都在 $\operatorname{int}I$。披露第二标记全部信息及第一标记是否属于 $P$；在 $P$ 外也披露第一标记全部信息，在 $P$ 内仅保留其 $Y$ 与标签。这是原标签实验的加细，其风险差仍下界原差。前置时，$H_0$ 下每个标签在 $P$ 内的余弦均值 $c_\ell$ 不依赖 $y$，所以

$$
\sum_y\pi_y|r_y(x)-r_y(c_\ell)|^2
=\beta^2(x-c_\ell)^\top K(x-c_\ell).
$$

空单元任取中心。$K$ 的最小活跃特征值为正，Haar 余弦密度在 $P$ 上有正下界。因而即使编码随机化，损失仍至少是 $c_a\int_P\min_{\ell\le L}\|x-c_\ell\|^2\,dx$。半径为 $r$ 的 $L$ 个球至多覆盖 $Lv_dr^d$ 体积；取它等于 $|P|/2$，未覆盖的一半体积贡献至少 $r^2|P|/2$，给出 $c_aL^{-2/d}$。后置时固定第一标记的一个有正质量的 $y$，只在 $r_y$ 的一个小区间内作同样加细；该标量的密度有正下界，一维覆盖给 $c_aL^{-2}$。其余计数的数据处理损失均非负，乘以 $\Pr(J_T=2)$ 得 Haar 下界。

**有限高度的相位控制。** 对活跃的 $d=3$ 或 $6$ 个素数，令 $\mu_T$ 为实际角向量律，$h_d$ 为环面 Haar，$N(T)$ 为计解析重数的正纵坐标总数。环面距离采用各坐标最短角距离的最大值。取 $H=\lfloor c_0\log T\rfloor$，使 $H\sum\log p_j\le\frac14\log T$。非零频率 $\|k\|_\infty\le H$ 对应素数乘积，必要时倒置，写成 $z=A_0/B_0>1$，其中 $A_0,B_0\le T^{1/4}$。有 $\log z\ge1/A_0$；若 $Q$ 是 C.1 中最近的素数幂且 $z\ne Q$，则

$$
|\log(z/Q)|\ge(2A_0)^{-1},\qquad
\left|\int_0^T e^{it\log(z/Q)}\,dt\right|\le4A_0.
$$

对所有实数 $z>1$ 和 $T\ge2$，C.1 取最近素数幂时的余项至多为 $10^6[z\log^2(3zT)+\log(2T)/\log z]$。这里 $z\le A_0\le T^{1/4}$ 且 $1/\log z\le A_0$，故余项为 $O(T^{1/4}\log^2T)$。用 RH 除以 $\sqrt zN(T)$ 后，每个频率的余项是 $O(T^{-3/4}\log T)$。唯一分解说明共振只在单素数轴上；第 $j$ 轴的主项为 $-T(\log p_j)p_j^{-|k_j|/2}/(2\pi N(T))$。$O(H^d)$ 个余项绝对求和，加上轴向几何级数，得到总量

$$
O\bigl(H^dT^{-3/4}\log T+1/\log T\bigr)=O(1/\log T).
$$

沿用 Appendix G 的归一化平方 Fejér 核 $k_n=F_n^2/\int F_n^2$，$n=\lfloor H/2\rfloor$，取 $d$ 重乘积。它的 Fourier 系数绝对值至多一，频率支撑在上述盒内，故 $f_T=\mu_T*k_n^{\otimes d}$ 满足 $\|f_T-1\|_\infty=O(1/\log T)$。一维估计 $k_n(t)\le Cn(1+n|t|)^{-4}$、$k_n(t)\ge cn$（$|t|\le1/n$）及一阶矩 $O(1/n)$ 逐坐标成立。由此 $W_1(\mu_T,h_d)=O(1/\log T)$；固定素数轴上的 $\cos u_j$ 均值为 $-(\log p_j)/(\sqrt{p_j}\log T)+o(1/\log T)$，给出匹配下界。

还需有界位移，而非只控平均位移。核在原点附近的下界和 $f_T\le2$ 使任意边长 $1/n$ 的小盒质量至多 $C/n^d$。对这些小盒求和，乘积核在 $\|\cdot\|_\infty>M/n$ 外的卷积尾至多

$$
C\sum_{\max|j_k|>M-2}\prod_{k=1}^d(1+|j_k|)^{-4}\le CM^{-3}.
$$

固定 $M$ 使 $CM^{-3}\le1/4$。由 $1/2\le f_T\le2$，归一化前的截断卷积密度介于 $1/4$ 与 $2$。截断核的质量至少是原核在半径 $1/n$ 立方体内的质量，因此有正常数下界。将截断核归一化后得到耦合 $(U,V)$，其中 $U\sim\mu_T$，$V\sim\nu_T$，且 $c h_d\le\nu_T\le C h_d$、$\|U-V\|_\infty\le\rho_T$。两假设下以 $r_y(U)$ 或 $1$ 提升此耦合；因 $r_y\in[1-a,1+a]$，$V$ 的带标记律与相应 Haar 律上下可比。

记 $W_m(U,Y)=\sum_{j=1}^m\log r_{Y_j}(X(U_j))$。用正文所定网格时，真实检验分歧仍要求 $|W_m(U,Y)|\le C_am\delta$。而抖动改变对数总分至多 $C_am\rho_T$，所以该事件的概率至多 $C_a^m m(\delta+\rho_T)$。超额风险被积函数仍由 $C_a^m m\delta$ 控制。用同一二项指数矩求和，即得有限高度上界 $C_{a,\Lambda}(\delta^2+\rho_T\delta)$。

为迁移下界，令 $\eta_T$ 为真实第二标记的逆似然比在 $H_1$ 下的律。倒数映射 Lipschitz、提升律可比和 Haar 密度正下界给出，对 $I$ 内每个子区间 $B$，

$$
\eta_T(B)\ge c_a(|B|-C_a\rho_T)_+.
$$

具体地，将两端各缩进 $C_a\rho_T$ 后，$V$ 的逆似然比落在缩小区间就迫使 $U$ 的值落在 $B$。置 $\Phi_T(r)=\int|r-t|\,d\eta_T(t)$。对任意 $r,b\in I$ 和支撑斜率 $d_b\in\partial\Phi_T(b)$，各绝对值的 Bregman 余项非负；位于 $r,b$ 间中间一半的结点贡献至少 $|r-b|/2$。于是

$$
\Phi_T(r)-\Phi_T(b)-(r-b)d_b
\ge c_a|r-b|^2-C_a\rho_T^2.
$$

这也包含原子：在 $t=b$ 的斜率取 $[-1,1]$ 中相应值，余项仍非负。对每个标签取真实 $H_0$ 单元均值，积分消去线性项；误差按单元质量加权，总质量至多一，没有 $L\rho_T^2$ 因子。前置时继续用 $K$ 恒等式。取更小的中央盒 $P'\Subset P$；若 $X(V)\in P'$，则充分大 $T$ 时 $X(U)\in P$。对任意中心集 $\mathcal B$，

$$
\operatorname{dist}(X(U),\mathcal B)^2
\ge\tfrac12\operatorname{dist}(X(V),\mathcal B)^2-C_a\rho_T^2.
$$

$\nu_T\ge c h_d$ 和盒内覆盖下界因而给 $c_aL^{-2/d}-C_a\rho_T^2$。后置时固定一个正质量的 $y$，在加细区间内部取正长度的区间 $I'$。若 $Y=y$ 且 $r_y(X(V))\in I'$，则由 Lipschitz 界，充分大 $T$ 时 $r_y(X(U))$ 落入加细区间。应用标量平方距离不等式和 $I'$ 上的 Haar 似然比密度正下界，得到 $c_aL^{-2}-C_a\rho_T^2$。这证明实际两标记下界，随后乘以实际 $\Pr(J_T=2)$。

最后，最优风险的极限不能仅由某个固定编码的极限代替。对相位耦合，将任意源核搬运为 $\overline Q(\ell\mid V)=\mathbb E[Q(\ell\mid U)\mid V]$；后置逐 $y$ 作此操作。前置约束被保持。$H_0$ 输出律一致，$H_1$ 单标记总变差误差至多 $C_a\mathbb E\|U-V\|$。完整观察可共同增广为 $(U,V,Y)$，同样估计适用。独立张量化并平均计数后，每个最优风险的误差至多 $C_a\lambda_T W_1(\mu_T,h_d)$，一致于 $L$；反向搬运并取下确界给出两边不等式。二项计数到 $\operatorname{Pois}(\lambda)$ 的总变差至多 $K_Tp_T^2+|\lambda_T-\lambda|$，风险误差至多其一半，因此固定 $L$ 的实际最优值确实收敛。又 $\Pr(J_T=2)\to e^{-\lambda}\lambda^2/2>0$；令 $\rho_TL^{q_o/2}$ 为充分小常数，就得到声明的联合范围。
