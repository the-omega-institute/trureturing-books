# 隐藏或披露纵坐标时检验两种谱制备 {#ou-general-axis-hidden-zero-testing}

`MODEL / ARGUED` 区分两种已知谱制备需要多少次全新观测？隐藏纵坐标时，精确实验化为带擦除的三元符号实验，其临界风险在 $K_Tp_T/\log^2T$ 尺度上服从高斯极限。记录纵坐标后，一致检验的尺度变为 $K_Tp_T$。在下文的[稀疏保留极限](#ou-general-axis-zero-poisson-risks)中，我们给出披露纵坐标与指定比较位的精确 Poisson 风险级数，并证明对不同素数上的固定素数幂，当 $a>0$、$p_T\to0$、$K_Tp_T\to\lambda>0$ 时，每个固定有限字母表相对完整纵坐标都有一致的正渐近风险差距。标签逐次独立编码，允许随 $T$ 变化及使用独立私有随机性。对固定 $0<a<1$、$0<\lambda<\infty$，[尖锐字母表速率](#ou-general-axis-zero-label-rate)进一步将最优差距定为 $L^{-1}$ 阶，先固定标签数 $L$，再令截断 $T\to\infty$。[附录 A 的素数校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran)已给出隐藏纵坐标的符号风险，[增长素数集校准](appendix-a-ordered-mark-native-optimum.md#ou-ordered-growing-prime-calibration)则给出其制备类中的尖锐调用常数。这里结合[伴轴噪声一节](appendix-g-norm-five-general-axis.md#ou-general-axis-companion-noise)的范数五纤维与[变设置一节](appendix-g-norm-five-general-axis.md#ou-general-axis-varying-sampler)的 Landau 轮廓，在同一固定观测约定下比较两个底数。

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

假设相同的 RH 与 [C.1](appendix-c.md#尖截断的陆道和)。对固定素数幂 $q_i$，取 $x_{i,T}=q_i\exp(u_{i,T}/T)$，其中 $u_{i,T}\to u_i$，置 $A_i=a\Lambda(q_i)/\sqrt{q_i}$。若某候选为固定非素数幂底数，则改置 $A_i=0$，此时可令其 $u_i=0$。于是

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

对每个正的固定端点 $t_j$，在高度 $t_jT$ 对**同一个** $x_{i,T}$ 应用 C.1，在 RH 下取实部并除以 $\sqrt{x_{i,T}}$。相减端点和，主项为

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

`MODEL / ARGUED` **定理。** 固定不同素数上的两个素数幂 $q_0,q_1>1$，取 $x_{i,T}=q_i$ 及固定 $a\in(0,1]$。沿用本页已配准、精确第一轴的共用几何、环境空间中的对抗伴轴半径，以及全新、独立、有放回的采样。几何可随 $T$ 变化，但同一行的两个假设共用深度、坐标架与噪声界，不另设共用未知干扰参数。假设[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与 [C.1 的固定实数 $x$ 估计](appendix-c.md#尖截断的陆道和)，并设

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

采用一个不随截断变化的确定性相位分割即可得到上界。下界允许编码器随 $T$ 变化，并允许各次试验使用独立私有随机性。极限次序是先固定 $L$ 再令 $T\to\infty$，随后比较这些界随 $L$ 的变化。当 $\varepsilon\downarrow0$ 时，要使最优风险差距的上极限至多为 $\varepsilon$，标签预算的必要阶与充分阶均为 $\varepsilon^{-1}$，常数依赖 $a,\lambda$。端点 $a=1$ 的尖锐速率不在本命题内；上一节的正差距结论仍覆盖它。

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
