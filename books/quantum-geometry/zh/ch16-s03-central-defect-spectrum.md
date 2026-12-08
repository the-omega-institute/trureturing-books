# L.2 中央缺陷路径：端点如何约束整个谱 {#sec-central-defect-gap}

Childs 等人同一版本的式 (25)–(27) 使用树深度 $d\ge1$ 与 $2d+2$ 个列，列号为 $j=0,\ldots,2d+1$，列大小为 $N_j=2^{\min(j,2d+1-j)}$。取归一化列向量 $|q_j\rangle=N_j^{-1/2}\sum_{v\text{ 在列 }j}|v\rangle$，并令原图哈密顿量为邻接矩阵的 $\gamma$ 倍、$\gamma=1/\sqrt2$，则文献的列约简给出普通列间权重 $\sqrt2\gamma=1$、中央权重 $2\gamma=\sqrt2$。因而这里的路径参数是 $n=d+1$；列号 $j$ 对应路径的第 $j$ 个零起编号坐标。这一图到路径的对应属于文献约简，尚未在本书完成全部列计数、矩形交织与矩阵指数的精确 Lean 应用；下述定理直接作用于已经明确给定的 $J_n$。

先把“黏合树加速”拆成能分别核对的数学问题。一条路径的谱是否分离、演化能否把概率送到另一端、这段演化能否用给定黑盒高效实现，是三个不同的问题。这里先处理谱分离，再给出端点概率的文献书面证明。取 $n\ge1$，在 $2n$ 个位置 $0,\ldots,2n-1$ 上放置实对称矩阵 $J_n$：对角元为零，相邻位置之间的权重通常为 $1$，只有正中央的边 $(n-1,n)$ 权重为 $\sqrt2$，其余矩阵元为零。这里的 $n$ 是路径顶点数的一半；比较不同文献的树深度记号时，须另作对应。

最小的例子已经能看清对象：

$$
J_1=\begin{pmatrix}0&\sqrt2\\\sqrt2&0\end{pmatrix},
\qquad \lambda_\pm=\pm\sqrt2.
$$

两条谱线相距 $2\sqrt2$。一般 $n$ 的问题是找一个共同下界，控制所有谱线之间的距离，包括重根是否存在，而不预先假定它们互异。矩阵族来自 Childs 等人的 [arXiv:quant-ph/0209131v2，第三节第四小节、式 (42) 与引理 2](https://arxiv.org/abs/quant-ph/0209131v2)；下面给出一个对所有 $n\ge1$ 有效的显式下界，不主张文献新颖性或最优常数。

**先控制半条路径的端点。** 对自由路径，特征向量的坐标满足二阶递推。用 $y(0)=0$ 表示左侧外部边界，右侧以 $y(n+1)=b\,y(n)$ 收口，便得到下述估计。它没有把能量参数 $t$ 限在通常的振荡区间内。

::: {.theorem #thm-robin-endpoint-observability title="有限路径递推的端点控制" lean="D5/S3/Quantum/Matrix/CentralSqrtTwoDefectGap.recurrence_endpoint_observability"}

设 $n\in\mathbb N$、$n\ge1$，$t,b\in\mathbb R$，$y:\mathbb N\to\mathbb R$ 满足 $y(0)=0$，以及

$$
\begin{aligned}
y(j+2)&=t\,y(j+1)-y(j)
&&\bigl(j\in\mathbb N,\ j+2\le n+1\bigr),\\
y(n+1)&=b\,y(n).
\end{aligned}
$$

则

$$
\sum_{j=1}^{n}y(j)^2
\le (1+|b|)^2n^3y(n)^2.
$$
:::

::: proof
当 $|t|\le2$ 时，从右端向左递推，用第二类切比雪夫多项式的界 $|U_k(x)|\le k+1$（$|x|\le1$），可得每个内部坐标满足 $|y(j)|\le(1+|b|)n|y(n)|$。平方后对 $n$ 项求和即得结论。当 $|t|>2$ 时，从左端的零边界出发，递推保证坐标的绝对值沿路径不减；该绝对值论证同时覆盖两侧外部区域。$|t|=2$ 的两条边界包含在第一种情形中。完整证明由 Lean 内核检查。
:::

把 $J_n$ 沿中央对折，镜像相同和镜像相反的向量分别给出两条 $n$ 维路径 $H_+$ 与 $H_-$。二者的普通边仍为 $1$，只有最后一个对角元分别为 $+\sqrt2$ 与 $-\sqrt2$。若 $e$ 是最后一个坐标方向，则

$$
H_+-H_-=2\sqrt2\,ee^{\mathsf T}.
$$

对任一单位特征向量，[@thm-robin-endpoint-observability] 取 $b=\pm\sqrt2$，说明末端坐标的平方至少为 $1/K$，其中 $K=(1+\sqrt2)^2n^3$。这不是预先加入的端点重叠假设，而是从实际递推推出的结论。

::: {.theorem #thm-central-defect-spectral-gap title="中央平方根二缺陷路径的全谱分离" lean="D5/S3/Quantum/Matrix/CentralSqrtTwoDefectGap.central_spectral_gap"}

设 $m\in\mathbb N$，$n=m+1$，$J_n$ 为上述 $2n\times2n$ 实对称矩阵。设实数列表 $\lambda_0,\ldots,\lambda_{2n-1}$ 作为多重集恰为 $J_n$ 的特征多项式的全部根，保留每个根的代数重数。则对任意不同的指标 $i\ne j$，

$$
|\lambda_i-\lambda_j|
\ge \frac{2\sqrt2}{(1+\sqrt2)^2n^3}>0.
$$
:::

::: proof
若 $H_-u=\lambda u$、$H_+v=\mu v$，实对称性和秩一差给出

$$
(\mu-\lambda)\langle u,v\rangle
=2\sqrt2\,u_{n-1}v_{n-1}.
$$

单位归一化给出 $|\langle u,v\rangle|\le1$，端点控制给出 $|u_{n-1}v_{n-1}|\ge1/K$，因而异扇区的谱线至少相距 $2\sqrt2/K$。还必须处理同一扇区中的两条谱线：源码利用秩一更新前后各阈值之上的特征值计数相差至多 $1$；若同扇区有过近的两条谱线，异扇区间距会使该计数差达到至少 $2$，产生矛盾。最后，对折后的和差基给出精确的特征多项式分解，将两个扇区的全部根连同重数送回 $J_n$。完整证明由 Lean 内核检查。
:::

实对称矩阵的谱定理保证上面所需的完整实根列表存在，因此该条件不是空的；结论中的严格正下界进一步推出所有根都是单根。估计对所有 $n\ge1$ 有效，不删除区间外的能量，也不把只对固定根编号成立的渐近式当作统一界。以通常的渐近记号表达，它给出共同常数 $c=2\sqrt2/(1+\sqrt2)^2$ 与阈值 $N=1$。

**有限快门如何压低交叉项。** 每条谱线的相位不断转动；随机选择观测时刻，就是对有限快门内的概率求平均。不同谱线留下的交叉项可以由真实谱隙控制，但还须证明两个端点在每条谱线上的权重相同。以下是 Childs 等人 [arXiv:quant-ph/0209131v2，Section III.D，Lemma 1，式 (42)–(49)，PDF 第 13–14 页](https://arxiv.org/abs/quant-ph/0209131v2) 的加权路径表述，出处为 [10.1145/780542.780552](https://doi.org/10.1145/780542.780552)。用这里的路径记号，Childs 等人给出的充分时长为 $4n/(\varepsilon\delta_n)$。下文经 Lean 验证的均匀窗下界先将实端点系数对应的振荡项配对，所需时长为 $2n/(\varepsilon\delta_n)$。

::: {.theorem #thm-central-defect-endpoint-average title="中央缺陷路径的有限时间端点平均" lean="D5/S3/Quantum/Matrix/Jacobi/ReflectedSpectralWindow.central_defect_endpoint_average"}
设 $n\in\mathbb N$、$n\ge1$，$J_n$ 是以 $0,\ldots,2n-1$ 编号的实对称矩阵：对角元为零，最近邻权重为 $1$，唯独中央边 $(n-1,n)$ 及其对称位置的权重为 $\sqrt2$，其余矩阵元为零。令实数列表 $\lambda_0,\ldots,\lambda_{2n-1}$ 作为多重集恰为 $J_n$ 的全部特征值，保留代数重数，并定义实际最小谱隙

$$
\delta_n=\min_{\substack{0\le i,j<2n\\i\ne j}}
|\lambda_i-\lambda_j|.
$$

则 $\delta_n>0$。将 $J_n$ 逐项嵌入复数得到 $J_n^{\mathbb C}$，令 $U_n(t)=\exp(-itJ_n^{\mathbb C})$ 为实际矩阵指数。对任意实数 $\varepsilon>0$ 与任意实数

$$
\tau\ge\frac{2n}{\varepsilon\delta_n},
$$

其从坐标 $0$ 到坐标 $2n-1$ 的转移概率在 $[0,\tau]$ 上的实均匀平均满足

$$
\frac1\tau\int_0^\tau
\bigl|U_n(t)_{2n-1,0}\bigr|^2\,dt
>\frac{1-\varepsilon}{2n}.
$$
:::

::: proof
以下展开上述 Lemma 1 的反射、归一化与有限窗论证，并保留非对角权重，以说明时间阈值取等号时结论为何仍严格成立。

令 $N=2n\ge2$。实对称谱定理给出与完整特征值列表对应的实标准正交特征基 $v_0,\ldots,v_{N-1}$。[@thm-central-defect-spectral-gap] 适用于 $m=n-1$，保证任意不同指标的特征值距离至少为 $2\sqrt2/((1+\sqrt2)^2n^3)>0$。因此每个特征值都是单根；定义 $\delta_n$ 的集合有限且非空，故其最小值严格为正。这一步没有预设谱互异。

定义坐标反转 $Re_x=e_{N-1-x}$。矩阵的镜像边权相同，所以 $RJ_n=J_nR$，且 $R^2=I$。于是 $Rv_j$ 仍在 $\lambda_j$ 的一维实特征空间内，可写成 $Rv_j=s_jv_j$；由 $R^2=I$ 得 $s_j\in\{-1,1\}$。特别地，

$$
v_j(N-1)=s_jv_j(0).
$$

这从实际矩阵推出端点的谱配对，没有将其作为假设。令 $w_j=v_j(0)^2\ge0$。特征基的标准正交归一化与 $\|e_0\|=1$ 给出 $\sum_jw_j=1$。Cauchy–Schwarz 不等式给出

$$
1=\Bigl(\sum_jw_j\Bigr)^2
\le N\sum_jw_j^2,
\qquad D:=\sum_jw_j^2\ge\frac1N>0.
$$

将 $J_n=\sum_j\lambda_jv_jv_j^{\mathsf T}$ 代入矩阵指数的幂级数，并在同一特征基下逐项求和，得到实际的端点振幅

$$
A(t):=U_n(t)_{N-1,0}
=\sum_j e^{-it\lambda_j}v_j(N-1)v_j(0)
=\sum_j s_jw_j e^{-it\lambda_j}.
$$

这里行指标为到达端点，列指标为出发端点；反射的正负号仍保留在振幅中。$|A(t)|^2$ 是连续实函数，有限区间上的实积分存在。因 $\varepsilon,\delta_n>0$，时间条件给出 $\tau>0$。展开式中的系数为实数，$(i,j)$ 与 $(j,i)$ 对应的虚部相消。非零角频率 $\omega$ 对应的均匀窗余弦因子为

$$
\begin{aligned}
F_\tau(\omega)
&:=\frac1\tau\int_0^\tau \cos(t\omega)\,dt
=\frac{\sin(\tau\omega)}{\tau\omega},\\
|F_\tau(\omega)|&\le\frac{1}{\tau|\omega|}.
\end{aligned}
$$

展开模平方并交换有限和与积分，得

$$
\begin{aligned}
\overline P_\tau
&:=\frac1\tau\int_0^\tau |A(t)|^2\,dt=D+Q_\tau,\\
Q_\tau
&=\sum_{i\ne j}s_is_jw_iw_j
F_\tau(\lambda_i-\lambda_j).
\end{aligned}
$$

每个非对角频率的绝对值至少为 $\delta_n$。保留这些项的总权重，三角不等式给出

$$
\begin{aligned}
|Q_\tau|
&\le\frac{1}{\tau\delta_n}\sum_{i\ne j}w_iw_j
=\frac{1}{\tau\delta_n}(1-D),\\
0&\le1-D<1.
\end{aligned}
$$

令 $a=1/(\tau\delta_n)>0$；时间条件恰给出 $a\le\varepsilon/N$。由于 $D>0$，

$$
\begin{aligned}
\overline P_\tau
&\ge D-a(1-D)\\
&>D-a\\
&\ge\frac1N-a\\
&\ge\frac{1-\varepsilon}{N}.
\end{aligned}
$$

严格的一步来自 $aD>0$，所以当 $\tau=2n/(\varepsilon\delta_n)$ 时结论仍成立。该推导涵盖所有 $\varepsilon>0$，也涵盖 $n=1$ 的两格点路径。
:::

**适用范围。** [@thm-central-defect-endpoint-average] 控制的是这一个加权路径矩阵、从 $0$ 出发、在 $[0,\tau]$ 均匀随机观测的端点概率，不给每个固定时刻的下界。时间条件中的分母是真实最小谱隙 $\delta_n$；将它换成较小的逆立方下界会要求更长的充分观测时间，不能冒充同一时间假设。$n=1$ 是矩阵结论的边界情形，不另作原图约简的断言。要解释成黏合树黑盒算法，仍须前述图到列子空间的约简、物理访问模型、哈密顿量的时间归一化与高效黑盒模拟，还须完整的 `EXIT` 识别、重复测量与成功概率论证；经典下界依赖另一套黑盒论证。完整的算法分离仍属于文献结果。见 [@rem-qsvt-walks-literature]。

**三角形观测窗。** 在 $[0,T]$ 内独立均匀抽取两个时刻，以两者之差的绝对值作为演化时间。当 $T>0$ 时，观测时间在同一区间上的密度为 $2(1-t/T)/T$。角频率 $\omega\ne0$ 的余弦在此窗下的平均值为

$$
\frac{2(1-\cos(\omega T))}{(\omega T)^2}.
$$

::: {.theorem #thm-triangular-spectral-window-relative-error title="三角谱窗的相对误差界" lean="D5/S3/Quantum/Matrix/Jacobi/TriangularSpectralWindow.triangular_relative_error"}
设 $\lambda_j$ 为有限个实频率，任意两个不同索引 $i,j$ 都满足 $|\lambda_i-\lambda_j|\ge\delta>0$，且 $c_j\in\mathbb R$。令 $D=\sum_j c_j^2$，并令 $M_T$ 为 $\left|\sum_j c_j e^{-it\lambda_j}\right|^2$ 的三角窗平均。当 $T>0$ 时，

$$
|M_T-D|\le \frac{\pi^2}{(\delta T)^2}\,D.
$$
:::

::: {.theorem #thm-central-defect-triangular-window title="中央缺陷路径的三角窗端点概率" lean="D5/S3/Quantum/Matrix/Jacobi/CentralDefectTriangularWindow.central_defect_triangular_average"}
对实际的加权路径 $J_n$（$n\ge1$），令 $\delta_n$ 为特征值之间的最小间距。则 $\delta_n\ge 2\sqrt2/((1+\sqrt2)^2 n^3)>0$。对所有 $\varepsilon>0$，若 $T\ge\pi/(\delta_n\sqrt{\varepsilon})$，则 $|(U_n(t))_{2n-1,0}|^2$ 的三角窗平均至少为 $(1-\varepsilon)/(2n)$。
:::

对中央缺陷路径，将相对误差界应用于实端点系数 $c_j=v_j(2n-1)v_j(0)$。

反射对称性给出 $D\ge1/(2n)$。当 $0<\varepsilon<1$ 时，只需 $T\ge\pi/(\delta_n\sqrt{\varepsilon})$，即可保证 $M_T\ge(1-\varepsilon)/(2n)$。当 $\varepsilon\ge1$ 时，同一下界由 $M_T\ge0$ 得到。

把谱线 $\lambda_i$ 排序，对 $i\ne j$ 置 $B_{ij}=|\lambda_i-\lambda_j|^{-2}$，并置 $B_{ii}=0$。复向量 $z_j=c_j e^{-i\lambda_jT}$ 与 $c$ 的平方范数同为 $D$。代入余弦平均公式可得

$$
M_T-D=\frac{2}{T^2}\bigl(c^{\mathsf T}Bc-z^*Bz\bigr).
$$

对 $s>0$，令 $G_s(i,j)=e^{-s|\lambda_i-\lambda_j|}$，$q=e^{-s\delta_n}$，以及 $q_i=e^{-s(\lambda_i-\lambda_{i-1})}$（$i>1$）。取主对角元为 $1$、次对角元为 $-q_i$ 的下双对角矩阵 $L_s$，则 $L_s G_s L_s^{\mathsf T}=\operatorname{diag}(1,1-q_2^2,\ldots)$。右侧对角元都不小于 $1-q^2$，且 $L_s$ 中的加权移位范数至多为 $q$，故 $\|L_s\|\le1+q$，从而 $G_s\ge(1-q)/(1+q)\,I$。绝对行和给出上界 $G_s\le(1+q)/(1-q)\,I$。再用 $B=\int_0^\infty s(G_s-I)\,ds$。两个等范数二次型相减时，对角项抵消。对谱宽 $4q/(1-q^2)$ 以 $s\,ds$ 积分，用到奇数倒数平方和，结果为 $\pi^2/(2\delta_n^2)$。

::: {.theorem #thm-triangular-window-sharp-constant title="实对称演化的三角窗最优常数" lean="D5/S3/Quantum/Matrix/Jacobi/CentralDefectTriangularWindow.triangular_matrix_coefficient_sharp"}
给定 $C<\pi^2$，存在偶数维的实对称矩阵，其谱线等间隔为 $1$，且两个不同坐标态间的三角窗跃迁概率违反系数为 $C$ 的相对误差界。取 $D$ 为这两个坐标态间谱系数的平方和，则这些例子在 $T=\pi$ 时满足 $\pi^2(D-M_T)>CD$。
:::

构造这些例子时，取偶数维 $m$ 和等间距谱线，将特征向量矩阵中的两行分别取成 $1/\sqrt m$ 与 $(-1)^j/\sqrt m$。两行正交，因而可以补成正交矩阵。当 $\delta T=\pi$ 时，相对亏损乘以 $(\delta T)^2$ 等于

$$
8\sum_{\substack{1\le d<m\\d\text{ 为奇数}}}\frac{1-d/m}{d^2}\ \longrightarrow\ \pi^2.
$$

只有两个格点的中央缺陷路径也有可直接计算的例子。当 $\delta_1T$ 是 $\pi$ 的奇数倍时，相对误差恰为 $4/(\delta_1T)^2$。

**中央缺陷路径最小谱隙的精确三次渐近极限（手工推导）。** 令 $b=\sqrt2$。在 $H_\eta$（$\eta=\pm1$）中，边界条件为 $y_0=0$、$y_{n+1}=\eta b y_n$。对带内本征值 $2\cos\theta$，递推解为 $y_j\propto\sin(j\theta)$，故 $\sin((n+1)\theta)=\eta b\sin(n\theta)$。端点 $\pm2$ 要求 $b=(n+1)/n$，这里不成立。正带外解满足 $\sinh((n+1)t)/\sinh(nt)=b$，负解由交替变号得到。该双曲比值严格递增，大于 $e^t$，并在每个固定 $t>0$ 趋于 $e^t$，故当 $n\ge3$ 时存在的正根趋于 $\log b$。带外本征值与谱带的距离趋于 $b+b^{-1}-2>0$。

令 $\alpha_+(\theta)=\arctan(\sin\theta/(b-\cos\theta))$、$\alpha_-(\theta)=-\arctan(\sin\theta/(b+\cos\theta))$。带内方程为 $n\theta=k\pi+\alpha_\eta(\theta)$。两相位在端点为零，导数绝对值至多为 $M=(b-1)^{-1}$。所以 $n>M$ 时，各扇区在每个 $1\le k\le n-1$ 恰有一根。记 $x=k\pi/n$，由 $|\alpha_\eta(\theta)|\le M\sin\theta$ 得 $|\theta_{k,\eta}-x|\le M\sin x/(n-M)$。两相位之差为 $d(x)=\arctan(2b\sin x/(b^2-1))$。反正切的凹性给出 $d(x)\ge d(\pi/2)\sin x$。将相位从实际根移到 $x$ 的误差至多为 $M^2\sin x/(n-M)$，再用余弦的中值定理，得到同一 $k$ 的能隙

$$
2\cos\theta_{k,-}-2\cos\theta_{k,+}
=\frac{2\sin x\,d(x)}{n}\bigl(1+O(n^{-1})\bigr),
$$

其中误差对 $k$ 一致。不同 $k$ 的相邻根在角度上至少相隔 $(\pi-2a)/n$，其中 $a=\arctan M<\pi/2$。全部带内根离角端点至少为 $(\pi-a)/n$，故不同对之间的能隙至少为 $2(\pi-2a)\sin((\pi-a)/n)/n$，量级为 $n^{-2}$。同对能隙的主项随 $\sin x$ 严格增加，$k=2$ 对 $k=1$ 的主项比趋于 $4$。所以充分大的 $n$ 只在 $k=1,n-1$ 取得最小值，两对由谱的变号对称性给出相同间隙。代入 $x=\pi/n$ 得

$$
\lim_{n\to\infty}n^3\delta_n
=\frac{4b\pi^2}{b^2-1}=4\sqrt2\,\pi^2\approx55.83091360 .
$$

这证明 [@thm-central-defect-spectral-gap] 的 $n^{-3}$ 指数最优。该定理的全尺度下界常数为 $2\sqrt2/(1+\sqrt2)^2\approx0.48528137$。直接对角化整个 $J_n$ 所得的有限尺度数值如下，取 $8$ 位小数。

| $n$ | $n^3\delta_n$ |
| --- | --- |
| $10$ | $51.85649329$ |
| $50$ | $58.59732412$ |
| $200$ | $56.63877589$ |

推导见论文一的 *Minimum gap of the central-defect path*。
