# 用高斯零点尾读取重叠钟

## 高斯尾部的临界时窗 {#ou-actual-prime-tail-critical-rms}

在冻结的 RH 输入下，取带解析重数的带符号非平凡零点纵坐标。设 $z=vH^2$，令 $H\to\infty$、$z\to\infty$ 且 $vH\log(2+H)\to0$。带符号素数显式公式中被截去的高斯尾项为
$$
 D_H(t)=-2\operatorname{Re}\sum_{\gamma>H}m_\gamma e^{-v\gamma^2/2}e^{i\gamma t}.
$$
记 $A_H=2\sum_{\gamma>H}m_\gamma e^{-v\gamma^2/2}$。各和均采用严格截断。固定 $A>0$ 和实中心 $\theta$，在 $t=(z/H)(\theta+x)$、$-A\le x\le A$ 上观测。实际尾项的归一化平方均方根有精确极限
$$
 \lim \frac{1}{2A A_H^2}\int_{-A}^{A}|D_H((z/H)(\theta+x))|^2\,dx
 =\frac{\arctan(\theta+A)-\arctan(\theta-A)}{4A}.
$$
该比较直接使用被截去的实际系数。极点项和伽马背景是显式公式中的另外两项。[带符号高斯尾项的约定](appendix-h-actual-theta-clock-errors.md#ou-gaussian-arithmetic-tail-nodes)

将正零点的超出量写为 $r=2\beta H(\gamma-H)$，把 $\gamma>H$ 上的权重 $m_\gamma e^{-\beta\gamma^2}$ 归一为概率测度 $\mu_{\beta,H}$。对 $\beta=v/2$ 或 $v$，其特征函数在紧区间上一致收敛到 $(1-is)^{-1}$。零点计数满足 $N_+(u)=u(\log(u/(2\pi))-1)/(2\pi)+O(\log^2(2+u))$。主项密度变到 $r$ 坐标后，给出 $e^{-r-r^2/(4\beta H^2)}[1+\log(1+r/(2\beta H^2))/\log(H/(2\pi))]$。用 $e^{-r}$ 替换时，总质量的相对误差为 $O(1/(\beta H^2))$。对严格 Stieltjes 尾积分分部，在 $|s|\le B$ 上把计数误差的相对影响界为 $O_B(\beta H\log(2+H))$，并保留 $H$ 处的边界项。对 $e^{isr}$ 求导只给同一指数衰减界再乘一个至多为 $B$ 的因子。归一化即得所述收敛。

在 $\beta=v/2$ 时，归一化实际尾项为
$$
 -\operatorname{Re}\!\left(e^{iz(\theta+x)}
              \widehat{\mu}_{v/2,H}(\theta+x)\right).
$$
在观测区间上一致用 $(1-i(\theta+x))^{-1}$ 替换特征函数。实部平方后得到模方的一半及一个载波为 $e^{2iz(\theta+x)}$ 的积分项。分部积分使后者趋零，剩余积分给出反正切公式。

## 同一尺度的 Hilbert 扰动范数

扰动系数的平方范数为 $\sum_{|\gamma|>H}m_\gamma|c_\gamma|^2$，读数为用这些系数加权的带符号高斯和，均方测度仍是 $dx/(2A)$。把该算子记为 $T_H$，并设 $S_H=\sum_{|\gamma|>H}m_\gamma e^{-v\gamma^2}$，则
$$
 \lim\frac{\|T_H\|^2}{S_H}=\frac12\|\mathcal P_A\|,\qquad
 (\mathcal P_A f)(x)=\int_{-A}^{A}\frac{f(y)}{1-i(x-y)/2}\frac{dy}{2A}.
$$
有限 $H$ 的协方差核使用 $\beta=v$，中心相位在 $T_HT_H^*$ 中相消。由 $x-y$ 上特征函数的一致收敛，归一化协方差在算子范数中等于两项调制之和的一半，加上趋零误差。若 $M_z$ 表示乘以 $e^{izx}$，则两项为 $M_z\mathcal P_A M_z^*$ 与 $M_{-z}\overline{\mathcal P_A}M_{-z}^*$。该核是秩一傅里叶核对 $e^{-r}\,dr$ 的积分，连续且为正，所以 $\mathcal P_A$ 及其平方根均紧。把两项写成平方根行算子与其伴随之积。交换乘法顺序后，对角块为 $\mathcal P_A$ 和 $\overline{\mathcal P_A}$，非对角块 $\mathcal P_A^{1/2}M_{-2z}\overline{\mathcal P_A}^{1/2}$ 的范数趋零。傅里叶衰减给出 $M_{-2z}$ 弱收敛到零，两侧紧因子可在范数中用有限秩算子近似。块算子范数遂趋于 $\|\mathcal P_A\|$。按正负号作共轭配对得到复 Hilbert 算子的实形式，因此实输出子空间具有同一范数。

### 高斯尾部扰动与连续读出窗宽 {#sec-ou-gaussian-tail-window-width}

高斯尾部模型给出了一个与碰撞计数相邻的问题。连续读出窗越宽，固定平方范数的系数扰动最多能造成多大的均方误差？模型中，截尾点以上的正频率偏移缩放为 $r$ 后，极限权重是 $e^{-r}\,dr$，其中 $r\ge0$。频率 $r/2$ 在读出点 $x,y$ 的相位差为 $r(x-y)/2$。对该相位差取平均得到协方差核 $(1-i(x-y)/2)^{-1}$。

::: {.theorem #thm-ou-gaussian-tail-window-width title="归一化高斯尾部扰动算子的严格窗宽比较" lean="D5/S3/Analytic/Fourier/CauchyWindowOperator.physical_window_operator_strict_comparison"}
对每个 $A>0$，令 $P_A$ 为核 $(1-i(x-y)/2)^{-1}$ 在复希尔伯特空间 $L^2([-A,A],dx/(2A))$ 上的积分算子，积分使用概率测度 $dy/(2A)$。记 $L(A)=\|P_A\|$。对任意 $0<A<B$，

$$
\frac{A}{B}L(A)<L(B)<L(A).
$$
:::

::: proof
为比较两个不同的窗，把读出区间都缩放到 $[-1,1]$ 并使用测度 $du/2$。对单位向量 $f$，记 $F_f(s)=\int_{-1}^1 f(u)e^{-isu}\,du/2$。柯西–施瓦茨不等式给出 $|F_f|\le1$，Plancherel 恒等式给出 $\int_{\mathbb R}|F_f(s)|^2\,ds=\pi$。令 $p_A(s)=(2/A)e^{-2s/A}$（$s>0$），并在 $s\le0$ 时取零。由核的指数积分表示和 Fubini 定理，$P_A$ 的二次型为

$$
q_A(f)=\int_0^\infty p_A(s)|F_f(s)|^2\,ds.
$$

这个二次型非负，其在单位球面上的上确界就是 $L(A)$。常值向量给出 $L(A)>0$。

令 $c=A/B$。直接积分可得 $p_B=cp_A+(1-c)(p_A*p_B)$。对 $t\ge0$ 记 $h_f(t)=\int_0^\infty p_A(s)|F_f(s+t)|^2\,ds$。相位调制保留 $f$ 的范数，故 $h_f(t)\le L(A)$。另一方面，Tonelli 定理和 Plancherel 恒等式给出 $\int_0^\infty h_f(t)\,dt\le\pi$。取 $R>\pi/L(A)$，则卷积项相对于 $L(A)$ 的亏损至少为 $p_B(R)(RL(A)-\pi)$，对所有单位向量都是同一个正下界，取上确界后仍得严格下降。

比较另一侧时，取 $0<2\delta<A L(A)$。在 $s\ge\delta$，权重 $B p_B(s)$ 至少是 $A p_A(s)$ 的 $e^{2\delta(1/A-1/B)}$ 倍。由 $|F_f|\le1$，区间 $[0,\delta]$ 对 $Aq_A(f)$ 的贡献至多 $2\delta$。写 $k=e^{2\delta(1/A-1/B)}-1$，便有 $Bq_B(f)\ge(1+k)Aq_A(f)-2k\delta$。取上确界得到 $BL(B)>AL(A)$。

完整证明由 Lean 内核检查。
:::

增加半宽会严格降低极限最坏扰动的平方增益，而两窗增益之比 $L(B)/L(A)$ 严格大于 $A/B$。应用到带解析重数的高斯零点尾部时，令截尾高度 $H\to\infty$、$vH^2\to\infty$、$vH\log(2+H)\to0$，其中 $v$ 是高斯窗参数。对每个固定半宽，正负频率在这个极限中给出的归一化平方增益是 $L(A)/2$。

当 $A\downarrow0$，缩放后的核一致趋于常数 $1$，所以 $L(A)\to1$。当 $A\to\infty$，Plancherel 恒等式给出 $AL(A)\le2\pi$。用 $e^{i\sqrt A u}$ 调制一个固定的单位向量，频率随之平移 $\sqrt A$。平移回原积分变量再用控制收敛定理，得到 $AL(A)\to2\pi$。因此宽窗模型的归一化平方增益以 $\pi/A$ 为渐近首项。

### 短窗增益的饱和 {#sec-ou-gaussian-tail-window-short}

归一化极限平方增益为 $L(A)/2$。下面的估计给出 $A$ 接近零时的前两项修正。

::: {.theorem #thm-ou-gaussian-tail-window-short title="短窗增益展开及双侧误差界" lean="D5/S3/Analytic/Fourier/CauchyWindowShort.physical_window_operator_short_expansion"}
对 $0<A\le 1/2$，令 $P_A$ 为上文定义的物理概率窗算子，记 $L(A)=\|P_A\|$ 和 $S(A)=1-A^2/12+19A^4/720$。则

$$
S(A)-\frac{17}{560}A^6\le L(A)\le S(A)+\frac{35}{1728}A^6.
$$
:::

::: proof
先把窗缩放到带概率测度 $du/2$ 的 $[-1,1]$。记 $t=Au/2$、$s=Aw/2$ 和 $D=(1-it)(1+is)$，则 Cauchy 核的分母为 $D-ts$。将其倒数按 $ts/D$ 展开到二次项。保留的三项给出三个正的秩一算子。由于 $|D|$ 和 $|D-ts|$ 都至少为一，且 $|ts|\le A^2/4$，余项核的绝对值至多为 $A^6/64$。这也是余项算子范数的上界。

首项向量的范数平方按四阶展开为 $1-A^2/12+A^4/80$，误差从六阶开始。它与另两个向量的内积模方再贡献 $A^4/72$。在首项向量的正交补上估计 Rayleigh 商，控制继续优化产生的误差。合并上下界便得到式中的两个常数。
:::

对范围内每个固定的 $A$，先取截尾极限，再把上下界各除以二。归一化平方增益在 $S(A)/2-(17/1120)A^6$ 与 $S(A)/2+(35/3456)A^6$ 之间。取未经调制的常数输入时，在概率窗中对 $A(u-w)/2$ 的平方取平均，得到原 Rayleigh 商的二次系数 $-1/6$。优化后该系数为 $-1/12$。

### 有限窗宽的误差界 {#sec-ou-gaussian-tail-window-deficit}

半宽为 $A$ 时，极限平方增益为 $L(A)/2$。它与宽窗近似 $\pi/A$ 的差为 $D(A)/(2A)$，其中 $D(A)=2\pi-A L(A)$。

::: {.theorem #thm-ou-gaussian-tail-window-deficit title="高斯尾部增益的宽窗误差" lean="D5/S3/Analytic/Fourier/CauchyWindowDeficit.physical_window_operator_deficit"}
沿用上文概率窗上的复 $L^2$ 算子 $P_A$，记 $L(A)=\|P_A\|$。对每个 $A>0$ 和每个整数 $n\ge 1$，
$$
2\pi-A(1-e^{-2\pi/A})\ \le\ D(A)\ \le\ \frac{8\pi n}{A}+8\cdot4^{-n}.
$$
:::

::: proof
在单位窗内，任一单位向量的傅里叶密度总质量为 $\pi$，且逐点至多为一。权重 $e^{-2s/A}$ 在正半轴递减。在同样的质量与高度约束下，以高度一填满 $[0,\pi]$ 时，加权积分最大。由此得到算子范数的上界和 $D(A)$ 的下界。

为估计另一侧，把 $e^{-nu^2}$ 截断到 $[-1,1]$。由 Plancherel 恒等式和高斯函数在空间及频率上的尾界，可控制频带 $[-2n,2n]$ 外的质量。调制后，频带移至 $[0,4n]$。配对中心 $2n$ 两侧等距的频率，两处的平均权重至少为中心权重。用这个测试向量得到 $A L(A)\ge2\pi e^{-4n/A}(1-2e^{-2n})$。再用 $1-e^{-x}\le x$ 和指数尾界得到所述上界。
:::

当 $A\ge4$ 时，取 $n=\lceil\log_4 A\rceil$，极限平方增益的误差至多为 $(4\pi\lceil\log_4 A\rceil+4)/A^2$。这个估计适用于在上述截尾假设下、对各固定 $A$ 取极限所得到的增益。

### 宽窗增益的首个修正项 {#sec-ou-gaussian-tail-wide-remainder}

宽窗误差的首项是对数项。沿用 $D(A)=2\pi-A L(A)$。当 $A\to\infty$ 时，书面估计给出
$$
A D(A)=4\log A+O\bigl((\log A)^{1/3}\bigr),
\qquad
\frac{L(A)}2=\frac{\pi}{A}
-\frac{2\log A}{A^2}
+O\!\left(\frac{(\log A)^{1/3}}{A^2}\right).
$$
先对每个固定的 $A$ 取高斯尾部的截尾极限，再对 $A$ 使用这个展开。

$D(A)$ 的下界使用单位窗上的压缩 Hilbert 变换，并作坐标变换 $x=\tanh t$。采用角频率约定，新坐标中的负频权重为 $(1+e^{\pi\xi})^{-1}$。把傅里叶变换坐标之间的积分核沿围道平移 $-i\eta$，保留其在 $t$ 方向的衰减。代换 $\sin v=\tanh t$ 后，下列角积分控制该核的振幅。

::: {.theorem #thm-ou-sine-gaussian-integral title="正弦高斯积分上界与等号条件" lean="D5/S3/Analytic/Fourier/SineGaussianIntegral.angularIntegral_le"}
设 $b\ge0$，令 $J(b)=\int_{-\pi/2}^{\pi/2}e^{-b\sin^2 v}\,dv$。则 $J(b)\le\pi/\sqrt{1+b}$，等号恰在 $b=0$ 时成立。
:::

::: proof
对 $J$ 关于 $b$ 求导，得到同一权重下二阶正弦矩的相反数。对 $\sin v\cos v\,e^{-b\sin^2 v}$ 关于 $v$ 的导数积分，可将该矩与 $J$ 和四阶正弦矩联系起来。因此
$$
\frac{d}{db}\bigl(\sqrt{1+b}\,J(b)\bigr)
=-\frac{b}{\sqrt{1+b}}\int_{-\pi/2}^{\pi/2}\sin^4 v\,e^{-b\sin^2 v}\,dv.
$$
该导数在 $b>0$ 时为负，且 $J(0)=\pi$。
:::

在围道估计中，物理频率 $s\ge0$ 对应 $b=s\tan\eta$。角积分给出 $(1+s\eta)^{-1/2}$ 阶的因子。取 $\eta$ 为 $(\log A)^{-1/3}$ 阶，并对阈值以下的各个频率截点积分，得到总泄漏为 $O((\log A)^{1/3})$。估计 $D(A)$ 的上界时，在变换后的坐标中选取频域包络有紧支集且宽度为 $w$ 的试探态，并乘上固定宽度的高斯函数。将频率平移 $(\log A)/\pi+w$ 后，负频质量为 $O(A^{-1})$。空间局域化与频移的代价为 $(\log A)/w^2+w$ 阶，取 $w=(\log A)^{1/3}$ 即得相同阶的余量。 [算子范数的书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9255#issuecomment-7541430656) · [角积分上界](https://github.com/the-omega-institute/trureturing-books/issues/9255#issuecomment-7541490788)

### 宽窗增益的 Airy 系数 {#sec-ou-gaussian-tail-airy}

书面证明给出了宽窗误差的下一项。令 \(\lambda_D\) 为算子 \(-d^2/d\rho^2+\rho\) 在半轴 \((0,\infty)\) 上的单位向量最低能量，边界条件为 \(\rho=0\) 处取零。它等于 Airy 函数 \(\operatorname{Ai}\) 最大负零点的绝对值。于是
$$
A D(A)=4\log A+4\pi^{2/3}\lambda_D(\log A)^{1/3}
+o\bigl((\log A)^{1/3}\bigr).
$$
所以极限平方增益为
$$
\frac{L(A)}2=\frac{\pi}{A}-\frac{2\log A}{A^2}
-\frac{2\pi^{2/3}\lambda_D(\log A)^{1/3}}{A^2}
+o\!\left(\frac{(\log A)^{1/3}}{A^2}\right).
$$
先在固定 \(A\) 下取高斯尾部的截尾极限。

在坐标 \(x=\tanh t\) 中，令 \(k=(\log A-3\log\log A)/\pi\)、\(w=k^{1/3}\)。两个频率变量都以 \(k\) 为中心，按 \(w\) 缩放。\(\tanh t\) 的三次项给出从变换后频率 \(\rho\) 到物理频率 \(\sigma\) 的极限 Airy 核 \(\operatorname{Ai}(\rho-\sigma)\)。近极小试探态集中在 \(\rho\ge0\)。在物理频率中，围道估计控制负侧一阶矩，单调递增的精确指数乘子控制远右侧的质量。这两项估计共同保证极限态的范数为一。

带权 Airy 恒等式把极限一阶谱矩写成两个非负的热差分。一个使用位置权重 \(\rho_+=\max(\rho,0)\)。另一个使用频率权重 \(u^2\)，作用在指数衰减后的试探态的傅里叶变换上。下面的估计给出极限的带权能量。

::: {.theorem #thm-ou-gaussian-tail-heat-moment title="由两个热差分得到极限带权能量" lean="D5/S3/Analytic/Fourier/HeatDifferenceMoments.weightedMoment_add_le_liminf"}
设 \(\mu\) 为 \(\mathbb R\) 上的测度，\(a,b\) 为关于 \(\mu\) 几乎处处可测的非负实权重。设 \(f,g,g_n\in L^2(\mu;\mathbb C)\)，且 \(g_n\) 在 \(L^2\) 中收敛到 \(g\)。设 \(\gamma_n>0\)、\(\gamma_n\to0\)，并对 \(z\ge0\) 记 \(W_\gamma(z)=(1-e^{-\gamma z})/\gamma\)。则
$$
\int a|f|^2\,d\mu+\int b|g|^2\,d\mu
\le \liminf_{n\to\infty}
\left(\int W_{\gamma_n}(a)|f|^2\,d\mu
+\int W_{\gamma_n}(b)|g_n|^2\,d\mu\right).
$$
各矩和下极限均在扩充非负实数中取值。
:::

::: proof
先选取使两项之和趋向下极限的子列，再由 \(L^2\) 强收敛选取几乎处处收敛的子列。由于对每个 \(z\ge0\) 均有 \(W_\gamma(z)\to z\)，将 Fatou 引理用于两个被积函数之和即可。Airy 证明取 Lebesgue 测度、\(a(\rho)=\rho_+\) 和 \(b(u)=u^2\)。Plancherel 定理给出衰减后的傅里叶变换在 \(L^2\) 中的强收敛，两个热差分之和趋于一阶谱矩。
:::

有限的二阶频率矩给出 \(L^2(\mathbb R)\) 弱导数。因此零延拓有连续代表，并在原点取零。这使下界具有 Dirichlet 能量。为得到匹配的上界，取支撑于 \(\rho>0\) 的光滑频率包络，并在 \(t\) 坐标乘上固定高斯函数。该试探态在极限中给出相同的能量。 [书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9292#issuecomment-7547448332) · [Airy 积分恒等式](https://arxiv.org/pdf/0906.3666#page=21)

### 宽窗中的高阶读出模态 {#sec-ou-gaussian-tail-airy-modes}

书面证明给出了每个固定谱序号的宽窗展开。令 \(\mu_j(A)\) 为 \(P_A\) 的第 \(j\) 大特征值，按重数计，并记 \(\operatorname{Ai}\) 的负零点为 \(a_1>a_2>\cdots\)。先在固定 \(A\) 下取高斯截尾极限，再增大 \(A\)。对固定的 \(j\ge1\)，记 \(L=\log A\)，则
$$
A[2\pi-A\mu_j(A)]
=4L+4\pi^{2/3}(-a_j)L^{1/3}+o(L^{1/3}),
$$
$$
\mu_j(A)-\mu_{j+1}(A)
=\frac{4\pi^{2/3}(a_j-a_{j+1})L^{1/3}}{A^2}
+o(L^{1/3}/A^2).
$$
去掉前 \(j-1\) 个读出模态后，\(P_A\) 的最大 Rayleigh 商为 \(\mu_j(A)\)。相邻谱隙为正，因此当 \(A\) 充分大时，每个固定序号的特征值都是单重的。

令 \(k=(L-3\log L)/\pi\)、\(w=k^{1/3}\)。在变换后频率中，第 \(j\) 个缩放模态所在的一维子空间收敛到 \(p_j(\rho)=\operatorname{Ai}(\rho+a_j)/|\operatorname{Ai}'(a_j)|\) 在 \(\rho>0\) 上的零延拓所张成的子空间。这里收敛指两个正交投影的算子范数之差趋于零。物理频率中的缩放模态对应的投影，收敛到 \(p_j\) 经 Airy 变换所得的一维子空间的投影。

为求变分上界，将一个固定的 \(j\) 维光滑包络空间映射为高斯衰减的试探态。Gram 矩阵和能量矩阵的收敛给出该试探空间单位球面上范数和能量的一致收敛。为求下界，对前 \(j\) 个特征向量提取同一子列。有界能量的紧性论证给出强收敛，并保留这些向量的正交性。极限 \(j\) 维空间的最大 Airy 能量至少为 \(-a_j\)。

::: {.theorem #thm-ou-gaussian-tail-airy-gap title="谱隙控制所选模态之外的残差" lean="D5/S3/HilbertOperators/HilbertBasisRayleighGap.rayleigh_gap"}
设 \((e_i)_{i\ge0}\) 为实或复内积空间的一组 Hilbert 基。设 \(w_i\in[0,\infty]\)、\(0\le a\le b<\infty\)，且 \(w_k=a\)、当 \(i>k\) 时 \(w_i\ge b\)。若对 \(i<k\) 有 \(\langle e_i,f\rangle=0\)，则在扩充非负实数中有
$$
\sum_{i\ge0}w_i|\langle e_i,f\rangle|^2
\ge a\|f\|^2+(b-a)\|f-\langle e_k,f\rangle e_k\|^2.
$$
当 \(a<b\) 时，上式左侧至多为 \(a\|f\|^2\)，当且仅当 \(f=\langle e_k,f\rangle e_k\)。
:::

::: proof
减去第 \(k\) 个分量后，第 \(k\) 个坐标为零，后续坐标保持原值。前面的坐标由假设为零。分别对原向量和残差应用 Parseval 恒等式。所有非零坐标的权重至少为 \(a\)，后续坐标的权重再至少增加 \(b-a\)。谱隙严格为正时，达到能量阈值迫使残差为零。若向量在所选特征方向上，能量等于该阈值。
:::

在 Dirichlet Airy 基下应用谱隙估计。第 \(j\) 个极限模态的前 \(j-1\) 个坐标为零，能量至多为 \(-a_j\)，正谱隙迫使它在第 \(j\) 个特征方向之外的分量为零。若改为在缩放后的变换频率中要求与前 \(j-1\) 个极限模态正交，也得到相同的极限增益和模态。 [固定阶数的书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9314#issuecomment-7551745410) · [经典 Dirichlet 谱](https://arxiv.org/abs/2205.09275)

### 多少个模态能保留指定比例的迹 {#sec-ou-gaussian-tail-trace-capture}

复算子 \(P_A\) 的迹为一。在测度为 \(du/2\) 的单位概率窗上，它的二次型是傅里叶能量 \(|F_f(s)|^2\) 在 \(s>0\) 上对密度 \(r e^{-rs}\) 的平均，其中 \(r=2/A\)，\(F_f(s)=\int_{-1}^1 f(u)e^{-isu}\,du/2\)。每个傅里叶相位的范数都是一。对一组标准正交基用 Parseval 恒等式，再用 Tonelli 定理交换求和与积分，得到算子迹等于密度的积分。仍先固定 \(A\)，取高斯截断极限。

记 \(S_k(A)=\sum_{j=1}^k\mu_j(A)\)，并设 \(S_0(A)=0\)。它是投影到 \(k\) 个正交模态时可保留的最大迹比例。令 \(T=2\pi/A\) 和 \(b=T/(e^T-1)\)。对每个整数 \(k\ge 0\)，有限窗宽下有
$$
0\le 1-e^{-Tk}-S_k(A)
\le (1-b)(1-e^{-Tk})+\frac{2T}{\pi^2}\sum_{j=1}^k\frac{e^{-Tj}}{j}.
$$
当 \(A\to\infty\) 时，右端有与 \(k\) 无关的上界 \(E(T)=1-b+(2T/\pi^2)\log(1/(1-e^{-T}))=O(\log A/A)\)。特别地，若 \(k/A\to c\ge0\)，则 \(S_k(A)\to1-e^{-2\pi c}\)。

Ky Fan 变分公式把 \(S_k\) 写成 \(k\) 个标准正交向量的二次型之和的最大值。Bessel 不等式给出相应傅里叶密度之和至多为一，角频率下的 Plancherel 恒等式给出总质量 \(k\pi\)。在正半轴上用递减指数权重积分时，将密度一填满 \((0,k\pi)\) 给出上界。下界采用标准正交模态 \(f_j(u)=e^{i\pi ju}\)，其中 \(1\le j\le k\)。它们的傅里叶轮廓是 \(\operatorname{sinc}(s-\pi j)\)。

::: {.theorem #thm-ou-gaussian-tail-shifted-sinc-energy title="平移 sinc 平方的加权能量下界" lean="D5/S3/Analytic/Fourier/CauchyWindowSincTrace.shifted_sinc_sq_energy_ge"}
对任意 \(r,R>0\)，令 \(\operatorname{sinc}(0)=1\)，则
$$
r e^{-rR}\left(\pi-\frac{2}{R}\right)
\le \int_0^\infty r e^{-rs}\operatorname{sinc}^2(s-R)\,ds.
$$
:::

::: proof
把能量积分限制到 \(0<s<2R\)，将偏移 \(s-R\) 与 \(R-s\) 配对。提取 \(e^{-rR}\) 后，两处的指数因子平均值至少为一。sinc 平方在全实线上的质量为 \(\pi\)，而 \([-R,R]\) 外每一侧的尾部质量至多为 \(\int_R^\infty t^{-2}\,dt=1/R\)。
:::

在下界中代入 \(r=2/A\) 和 \(R=\pi j\)。主项求和得 \(b(1-e^{-Tk})\)，其余各项给出所列有限窗宽误差。

固定 \(0<\varepsilon<1\)。令 \(K_\varepsilon(A)\) 为保留迹比例 \(1-\varepsilon\) 所需的最小秩。当 \(E(T)<\varepsilon\) 时，
$$
\left\lceil\frac{\log(1/\varepsilon)}{T}\right\rceil
\le K_\varepsilon(A)
\le \left\lceil\frac{\log(1/(\varepsilon-E(T)))}{T}\right\rceil.
$$
因此 \(K_\varepsilon(A)=A\log(1/\varepsilon)/(2\pi)+O_\varepsilon(\log A)\)。例如，保留一半的迹需要 \(A\log 2/(2\pi)+O(\log A)\) 个模态。若 \(k/A\to c>0\)，单个模态的增益还满足 \(A\mu_k(A)\to2\pi e^{-2\pi c}\)。由特征值的顺序，用前后两组各 \(\lfloor hA\rfloor\) 个模态的平均值夹住增益。先固定 \(0<h<c\) 令 \(A\to\infty\)，再令 \(h\downarrow0\)。 [书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9349#issuecomment-7560954236) · [Ky Fan 变分原理](https://doi.org/10.1073/pnas.37.11.760)

### 为什么迹的误差需要对数因子 {#sec-ou-gaussian-tail-trace-deficit}

记 \(d_k(A)=1-e^{-2\pi k/A}-S_k(A)\)。前面的估计给出 \(A\to\infty\) 时对所有 \(k\) 一致的 \(O(\log A/A)\) 上界。为了得到下界，比较 \(P_A\) 的谱与几何比较谱的二阶矩。

::: {.theorem #thm-ou-gaussian-tail-kernel-square title="概率窗上的平方核积分" lean="D5/S3/Analytic/Fourier/CauchyWindowTraceSquare.physical_window_kernel_sq_integral"}
设 \(A>0\)，令 \(\nu_A\) 为 \([-A,A]\) 上的概率测度 \(dx/(2A)\)。下列两个积分
$$
\iint\frac{d\nu_A(x)d\nu_A(y)}{1+((x-y)/2)^2},
\qquad
\iint \left|\frac{1}{1-i(x-y)/2}\right|^2\,d\nu_A(x)d\nu_A(y)
$$
都等于 \(2\arctan(A)/A-\log(1+A^2)/A^2\)。
:::

::: proof
复核的模平方等于实柯西轮廓。在乘积概率测度下，\(t=x-y\) 在 \([-2A,2A]\) 上的密度为 \((2A-|t|)/(4A^2)\)，由平移后两个区间的重叠长度给出。由偶性及代换 \(t=2u\)，积分等于 \((2/A^2)\int_0^A(A-u)/(1+u^2)\,du\)。利用反正切和对数的原函数即得所列公式。
:::

由于 \(P_A\) 自伴，Parseval 恒等式和 Tonelli 定理把这个积分写成 \(\operatorname{Tr}(P_A^2)=\sum_j\mu_j(A)^2\)。令 \(q=e^{-2\pi/A}\)。比较特征值 \(v_j=(1-q)q^{j-1}\) 的平方和是 \(\tanh(\pi/A)\)，比算子谱的平方和多 \(\Delta_A=(2\log A+2)/A^2+O(A^{-3})\)。分部求和给出
$$
\Delta_A+\sum_{j\ge1}(v_j-\mu_j(A))^2
=2(1-q)\sum_{j\ge1}v_j d_j(A).
$$
权重 \(v_j\) 的总和为一，且 \(2(1-q)\sim4\pi/A\)。因此最大秩亏损满足
$$
\liminf_{A\to\infty}\frac{A}{\log A}\sup_{k\ge0}d_k(A)\ge\frac{1}{2\pi}.
$$
取一个固定的比例秩区间，使几何权重在区间外的总量足够小，再用一致上界控制外部贡献。这样可在该比例秩区间内找到同阶的亏损。

每个预先指定的比例 \(k/A\to c>0\) 也有下界。令 \(\lambda_0=e^{-2\pi c}\)。在傅里叶坐标中，空间窗给出带正弦核的正交投影。跨越零频跳跃的两个固定相邻区间之间，Hilbert–Schmidt 范数的平方以 \(\log A/(2\pi^2)\) 增长。阈值 \(\lambda=e^{-2\pi k/A}\) 给两个区间分配正权重。把跨区间的重叠分解到保留与舍弃子空间，得到
$$
\liminf_{A\to\infty}\frac{A}{\log A}d_k(A)\ge\frac{\lambda_0(1-\lambda_0)}{\pi}.
$$
固定 \(0<\varepsilon<1\)，把这个结论用于 \(\ell_A=A\log(1/\varepsilon)/(2\pi)\) 附近的秩。当 \(k=\lceil\ell_A+C\log A\rceil\) 时，几何比较值比 \(1-\varepsilon\) 高 \((2\pi\varepsilon C+o(1))\log A/A\)。若 \(C<(1-\varepsilon)/(2\pi^2)\)，足够宽的窗中亏损超过这段差值。因此
$$
\liminf_{A\to\infty}\frac{K_\varepsilon(A)-\ell_A}{\log A}\ge\frac{1-\varepsilon}{2\pi^2}.
$$
前面的秩上界给出同样的对数级修正。 [书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9362#issuecomment-7563195163)

### 平方态的端点亏损 {#sec-ou-gaussian-tail-square-boundary}

将概率窗酉移到单位窗 $I=[-1,1]$，记 $X_A=(A/(2\pi))U_AP_AU_A^*$，其中 $(U_Af)(u)=f(Au)/\sqrt2$。比较迹归一化的平方态 $\rho_A=X_A^2/T$ 与半宽减半的态 $\sigma_A=X_{A/2}/Q$，其中 $T=\operatorname{Tr}X_A^2$、$Q=A/(4\pi)$、$\delta_A=1-T/Q$。书面证明给出
$$
\|\rho_A-\sigma_A\|_1\sim2\delta_A\sim\frac4\pi\frac{\log A}{A}.
$$
记 $\Pi$ 为乘以 $\mathbf1_I$ 的正交投影，$K_A$ 为实线上角频率乘子 $\mathbf1_{\{s\ge0\}}e^{-2s/A}$ 对应的算子。正亏损 $E_A=X_{A/2}-X_A^2=\Pi K_A(1-\Pi)K_A\Pi$ 的迹 $Q-T=(\log A+1)/(2\pi^2)+O(A^{-2})$ 来自上面的平方核积分。令 $\eta_A=E_A/(Q-T)$。混合式 $\sigma_A=(1-\delta_A)\rho_A+\delta_A\eta_A$ 给出迹范数上界 $2\delta_A$。

亏损的空间密度正比于 $F_b(d)+F_b(2-d)$，其中 $d=1-|u|$、$b=2/A$、$F_b(d)=\int_d^\infty(b^2+s^2)^{-1}\,ds$。这是将核的模平方积分到窗外所得。归一化亏损中，$-\log d/\log A$ 的分布函数与 $[0,1]$ 上均匀分布的误差一致为 $O(1/\log A)$。左右两侧恰好各半，且与深度独立。两端宽度 $1/\log A$ 的乘法投影测得的概率差渐近于 $\delta_A$，给出匹配的迹范数下界。最优空间投影也是两端条带，空间总变差等于 $\frac{2}{\pi A}(\log A-\log\log A-\log2+O(1/\log A))$。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9584#issuecomment-7578119658)

### 迹缺口的二元熵曲线 {#sec-ou-gaussian-tail-trace-entropy}

对数误差的系数随保留模态数而变。记 \(T=2\pi/A\)，\(H(t)=-t\log t-(1-t)\log(1-t)\)，端点取 \(H(0)=H(1)=0\)。在固定 \(A\) 先取高斯截断极限后，复概率窗算子满足
$$
\sup_{k\in\mathbb{Z}_{\ge 0}}\left|\frac{A\,d_k(A)}{\log A}
-\frac{H(e^{-Tk})}{\pi}\right|\longrightarrow 0
\qquad (A\to\infty).
$$
这是对所有整数秩一致的绝对误差估计。固定 \(k>0\) 时，前面的 Airy 展开给出更细的尺度 \(d_k(A)\sim4k\log A/A^2\)。

把 \(P_A/T\) 写成傅里叶乘子 \(e^{-2\xi}\mathbf{1}_{\xi>0}\) 在空间窗 \([-A,A]\) 上的压缩。给定阈值 \(t\)，函数 \(f_t(s)=\max(s-t,0)\) 只计入特征值超过阈值的那一段。迹的对数项由 \(f_t\) 相对端点弦线的积分给出。

::: {.theorem #thm-ou-gaussian-tail-hinge-entropy title="正部函数的弦差积分等于负二元熵" lean="D5/S3/Analytic/Fourier/CauchyWindowHingeEntropy.hinge_chord_integral"}
对每个 \(t\in[0,1]\)，函数
$$
s\longmapsto\frac{\max(s-t,0)-s(1-t)}{s(1-s)}
$$
在 \((0,1)\) 上勒贝格可积，积分等于 \(-H(t)\)。
:::

::: proof
当 \(0<t<1\) 时，被积式在 \(0<s<t\) 上化为 \(-(1-t)/(1-s)\)，在 \(t<s<1\) 上化为 \(-t/s\)。各自的分母在积分区间上都有正下界。积分得到 \((1-t)\log(1-t)+t\log t\)。当 \(t=0\) 或 \(t=1\) 时，分子恒为零。
:::

标准 Wiener–Hopf 行列式给出多项式的对数迹系数。跨越空间窗边界的 Schatten 估计让平滑近似对所有阈值一致有效，也覆盖两个端点。连续频率的正部迹加上 \(kt\) 后为 \(T^{-1}(1-t+t\log t)+kt\)，在 \(t=e^{-Tk}\) 处最小，区间内部的二阶导数至少为 \(1/T\)。压缩后的正部迹与连续频率上的正部迹相差至多 \(O(\log A)\)，所以压缩后的极小阈值与 \(e^{-Tk}\) 相差至多 \(O(\sqrt{T\log A})\)，常数与秩无关。比较两个极小值便得到上式。 [书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9403#issuecomment-7566251490) · [标准行列式渐近](https://arxiv.org/pdf/2611.24656v1#page=18)

最大迹缺口渐近于 \((\log 2/\pi)\log A/A\)。因为 \(H\) 只在 \(1/2\) 取到最大值，与最大缺口相差 \(o(\log A/A)\) 的秩序列恰好满足 \(k/A\to \log 2/(2\pi)\)。固定 \(0<\varepsilon<1\) 时，保留 \(1-\varepsilon\) 比例的迹所需最小秩为
$$
K_\varepsilon(A)=\frac{A}{2\pi}\log\frac1\varepsilon
+\frac{H(\varepsilon)}{2\pi^2\varepsilon}\log A+o_\varepsilon(\log A).
$$
例如保留一半的迹时，除了首项 \(A\log 2/(2\pi)\)，还需要 \((\log 2/\pi^2)\log A+o(\log A)\) 个模态。

### 概率窗的 Rényi 谱熵 {#sec-ou-gaussian-tail-renyi}

迹为一的算子 \(P_A\) 把各模态的特征值 \(\mu_j(A)\) 排成一组概率权重。固定 \(A\) 先取高斯截断极限。对 \(\alpha>0\) 且 \(\alpha\ne1\)，定义
\(\mathcal H_\alpha(A)=\log(\sum_j\mu_j(A)^\alpha)/(1-\alpha)\)。
当 \(\alpha=1\) 时定义 \(\mathcal H_1(A)=-\sum_j\mu_j(A)\log\mu_j(A)\)，其中 \(0\log 0=0\)。这些和在每个有限宽度 \(A>0\) 都收敛。

当 \(A\to\infty\) 时，
$$
\mathcal H_\alpha(A)=\log\frac{A}{2\pi}+\frac{\log\alpha}{\alpha-1}
+C_\alpha\frac{\log A}{A}+o\!\left(\frac{\log A}{A}\right),
\qquad
C_\alpha=\frac{\alpha}{\pi}\int_0^1
\frac{1-s^{\alpha-1}}{(\alpha-1)(1-s)}\,ds.
$$
余项在正阶数的任一紧区间上一致。阶数 \(1\) 处，首项后的常数取 \(1\)，积分中的商取连续延拓 \(-\log s/(1-s)\)。

证明使用 \(F_\alpha(s)=(s^\alpha-s)/(1-\alpha)\) 的迹，并令 \(F_1(s)=-s\log s\)。把 \(\alpha\) 限制在正阶数的紧区间后，只需在 \(s=0\) 附近平滑。跨空间窗边界的 Schatten 估计同时控制这一步的迹误差和小阶数的可积性。在对数展开之前保留整体因子 \(1-\alpha\)，便得到穿过阶数 \(1\) 的一致余项。 [书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9461#issuecomment-7570697905)

::: {.theorem #thm-ou-gaussian-tail-bose-coefficient title="带 Gamma 权重的 Bose 积分" lean="D5/S3/Arith/Robin/PrimePrefixMacroProfile.Bose.actual_prefix_q_integral_binding"}
对任意实数 \(u>0\)，函数
$$
t\longmapsto \frac{t}{1-e^{-t}}\frac{e^{-t}t^{u-1}}{\Gamma(u)}
$$
在 \((0,\infty)\) 上勒贝格可积，积分等于 \(u\,\operatorname{Re}\zeta(1+u)\)。
:::

取 \(u=1\) 并代入 \(s=e^{-t}\)。因为 \(\Gamma(1)=1\)，阶数 \(1\) 的系数积分变为 \(\int_0^\infty t/(e^t-1)\,dt=\zeta(2)=\pi^2/6\)，所以 \(C_1=\pi/6\)。阶数 \(2\) 的被积式恒为 \(1\)，给出 \(C_2=2/\pi\)。这也可直接从前面的平方核公式求得，因为此时 \(\mathcal H_2(A)=-\log\operatorname{Tr}(P_A^2)\)。一致余项的范围限于固定的正阶数紧区间，随 \(A\) 增大的阶数可进入由最大特征值控制的区间。

### 增长阶 Rényi 熵与 Airy 热迹 {#sec-ou-gaussian-tail-renyi-airy-heat}

上一节的展开适用于固定的正阶数紧区间。在下面的增长阶尺度上，相对最大特征值的谱隙决定归一化幂迹。

固定物理半宽 $A$ 和中心 $\theta$，先取高斯截尾极限 $H\to\infty$、$z=vH^2\to\infty$、$vH\log(2+H)\to0$。对正零点 $\gamma>H$，取正比于 $m_\gamma e^{-v\gamma^2}$ 的概率权重，其中 $m_\gamma$ 为解析重数。去掉载波后，得到全权重的复概率窗算子 $P_A$，它在 $L^2([-A,A],dx/(2A))$ 上的核为 $(1-i(x-y)/2)^{-1}$。这个正算子是单位向量 $x\mapsto e^{irx/2}$ 的秩一投影对 $e^{-r}\,dr$（$r\ge0$）的平均，故 $\operatorname{Tr}P_A=1$。以下取此极限算子的幂，再令 $A\to\infty$。

记 $L=\log A$，将特征值按复重数排为 $\mu_1(A)\ge\mu_2(A)\ge\cdots>0$。令 $\lambda_j=-a_j$，其中 $a_1>a_2>\cdots$ 为 $\operatorname{Ai}$ 的负零点。$\lambda_j$ 是半轴算子 $-d^2/d\rho^2+\rho$ 在原点取 Dirichlet 边界条件时的特征值。记以最低能级为零点的热迹为

$$
Z(\tau)=\sum_{j\ge1}\exp\!\bigl[-2\pi^{-1/3}\tau(\lambda_j-\lambda_1)\bigr].
$$

沿用谱熵记号 $\mathcal H_\alpha(A)$，并令 $\mathcal H_\infty(A)=-\log\mu_1(A)$。若 $\alpha_A>0$ 且 $\alpha_A L^{1/3}/A\to\tau>0$，则

$$
\begin{aligned}
\frac{\operatorname{Tr}(P_A^{\alpha_A})}{\mu_1(A)^{\alpha_A}}
&\longrightarrow Z(\tau),\\
\frac{A}{L^{1/3}}\left(
\mathcal H_{\alpha_A}(A)-\frac{\alpha_A}{\alpha_A-1}\mathcal H_\infty(A)
\right)&\longrightarrow-\frac{\log Z(\tau)}{\tau}.
\end{aligned}
$$

取精确阶数 $\alpha_A=\tau A/L^{1/3}$ 时，两个极限在 $(0,\infty)$ 的每个紧子集上一致。将 $\mu_1(A)^\alpha$ 从幂迹中提出，即得熵的中心项。对 $\alpha>1$，减去 $\alpha\mathcal H_\infty(A)/(\alpha-1)$ 后，余项恰为归一化幂迹的对数除以 $1-\alpha$。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9510#issuecomment-7572409562)

要把固定谱序号的展开用于整个幂迹，先给靠近谱顶的模态计数。对充分大的 $A$，记

$$
k=\frac{L-3\log L}{\pi},\qquad w=k^{1/3},\qquad
m_j=\frac{A(2\pi-A\mu_j(A))}{4\pi},\qquad E_j=\frac{m_j-k}{w}.
$$

对每个固定 $j$，前面的 Airy 展开给出 $E_j\to\lambda_j$。书面证明用两次频率截断控制 $E_j\le E$ 的模态数。下面的估计把截断的范数误差转为计数上界。

::: {.theorem #thm-ou-gaussian-tail-heat-trace-count title="由两次截断误差得到正交归一模态计数" lean="D5/S3/Quantum/Analysis/TraceClass/TruncationCount.card_mul_sq_retention_le_tsum"}
设 $H$ 是完备的复赋范内积空间，$I$ 是有限指标集，$(v_i)_{i\in I}$ 是 $H$ 中的标准正交族，$(h_j)_{j\in W}$ 是以子集 $W\subseteq H$ 为指标集的 Hilbert 基。设 $U,P,Q:H\to H$ 是有界复线性算子，且 $\|U\|\le1$、$\|P\|\le1$。取实数 $a,b$，满足 $a\ge0$、$b\ge0$、$a+b\le1$。假设对每个 $i\in I$，

$$
\|Uv_i\|=1,\qquad \|v_i-Qv_i\|\le a,\qquad \|Uv_i-PUv_i\|\le b.
$$

若实数族 $(\|PUQh_j\|^2)_{j\in W}$ 可求和，则

$$
|I|(1-a-b)^2\le \sum_{j\in W}\|PUQh_j\|^2.
$$

其中 $|I|$ 为有限集 $I$ 的基数，在不等式中取实数值。
:::

将谱模态置于变换后的频率坐标中，令 $U$ 为到物理频率的等距传输。输入投影 $Q$ 保留 $\xi\ge k$，输出投影 $P$ 保留 $0\le s\le k+wR$，其中 $R$ 取 $1+E$ 的充分大的固定倍数。

对 $0\le E\le L^2$ 和充分大的 $A$，书面证明把输入舍弃的质量（范数平方）界为 $1/16$。对未截断的传输，输出端在 $s<0$ 和 $s>k+wR$ 各舍弃至多 $1/8$ 的质量。两处的输出质量相加，再和输入质量分别开平方，得到 $a=1/4$ 和 $b=1/2$。所以每个模态保留的范数至少为 $1/4$。

围道估计给出截断传输 $PUQ$ 的 Hilbert–Schmidt 范数平方为 $O((1+E)^3)$。将上面的不等式应用于该谱子空间的任一有限标准正交特征向量族，便得到

$$
N_A(E)=\#\{j:E_j\le E\}\le C_2(1+E)^3,\qquad 0\le E\le L^2.
$$

由 $\mu_j(A)=(2\pi/A)(1-2m_j/A)$ 得到全谱适用的不等式

$$
\log\frac{\mu_j(A)}{\mu_1(A)}\le -\frac{2w}{A}(E_j-E_1).
$$

对固定 $j$，由 $E_j\to\lambda_j$ 和 $w/L^{1/3}\to\pi^{-1/3}$ 还得到 $(A/L^{1/3})\log(\mu_j/\mu_1)\to-2\pi^{-1/3}(\lambda_j-\lambda_1)$。在 $E_j\le L^2$ 时，计数界与全谱对数不等式为归一化幂迹各项提供与 $A$ 无关的可和上界 $C e^{-c j^{1/3}}$，常数可在 $(0,\infty)$ 的任一 $\tau$ 紧区间上统一选取。

对 $E_j>L^2$，把 $(\mu_j/\mu_1)^\alpha$ 分解为 $(\mu_j/\mu_1)^{\alpha-1}$ 与 $\mu_j/\mu_1$ 的乘积，用全谱对数不等式界住第一项。迹为一给出这些剩余因子之和至多为 $1/\mu_1(A)=O(A)$。当 $\alpha=\tau A/L^{1/3}$ 时，$\tau$ 在 $(0,\infty)$ 的任一紧区间内，$E_1$ 有界且 $(\alpha-1)w/A$ 有一致的正下界，因此整个高能尾部为 $O(Ae^{-cL^2})$。这样，范围止于 $(\log A)^2$ 的计数和迹为一的归一化共同把固定序号的极限推广到完整幂迹。

### 观测窗随截尾点缩小时 {#sec-ou-gaussian-tail-signed-crossover}

令 $A,Z\in\mathbb R$。实偏移量 $R$ 的概率律为 $\mu$，且二阶矩有限。记均值和方差为 $m$ 与 $\sigma^2$。在带测度 $du/2$ 的单位概率窗 $[-1,1]$ 上，设 $C$ 是具有下列核的复积分算子。
$$
C(u,w)=\int_{\mathbb R}\cos\bigl(A(Z+r/2)(u-w)\bigr)\,d\mu(r).
$$
物理半宽 $A>0$ 时，坐标 $x=Au$、$y=Aw$ 对应归一化测度 $dx/(2A)$。

::: {.theorem #thm-ou-gaussian-tail-signed-covariance title="带符号增益的均值中心化比较" lean="D5/S3/Analytic/Fourier/SignedCosineCovariance.abs_norm_signedCovariance_sub_sinc_le"}
算子范数满足
$$
\left|\|C\|-\frac{1+|\operatorname{sinc}(2AZ+Am)|}{2}\right|
\le \frac{1/3+1/\sqrt5}{8}\,A^2\sigma^2.
$$
这里 $\operatorname{sinc}(0)=1$，当 $t\ne0$ 时 $\operatorname{sinc}(t)=\sin(t)/t$。
:::

::: proof
把偏移量取为 $m$ 时，两支载波的单位相位向量为 $u\mapsto e^{\pm i A(Z+m/2)u}$。其内积为 $\operatorname{sinc}(2AZ+Am)$。两个向量的 Gram 矩阵的特征值为 $1\pm|\operatorname{sinc}(2AZ+Am)|$，协方差给每个相位向量的权重为 $1/2$。在均值处展开后，Taylor 一次项的平均为零。剩余核的绝对值至多为 $A^2\sigma^2(u-w)^2/8$。核为 $(u-w)^2$ 的算子范数为 $1/3+1/\sqrt5$，可从它在 $1,u,u^2$ 张成空间上的作用算出。
:::

本附录的正频高斯尾部取 $Z=vH^2$。对 $\gamma>H$，偏移量为 $R=2vH(\gamma-H)$，权重正比于 $m_\gamma e^{-v\gamma^2}$。在本附录的截尾条件下，严格尾部的矩估计给出 $m\to1$ 和 $\sigma^2\to1$。计算不超过二阶的矩时，将密度乘以 $r^j$，并用相同的 Stieltjes 分部积分，在 $H$ 处取右连续的零点计数。由控制收敛，平滑部分归一化后的各阶矩趋于 $j!$。 [矩估计的推导](https://github.com/the-omega-institute/trureturing-books/issues/9196#issuecomment-7533406339)于是若 $A\to0$ 且 $AZ\to\tau<\infty$，归一化平方增益趋于 $(1+|\operatorname{sinc}(2\tau)|)/2$。在 $\tau=0$ 时极限为 $1$，在 $\tau=k\pi/2$ 且整数 $k\ge1$ 时为 $1/2$。特别地，取 $v=H^{-3/2}$ 和 $A=H^{-1}$，平方增益趋于 $1$，而把同一序列代入固定窗宽极限对应的函数 $L(A)/2$ 得到 $1/2$。

### sinc 零点附近的偶、奇模态增益 {#sec-ou-gaussian-tail-sinc-parity}

在 sinc 重叠的非零零点，确定性参考算子的偶、奇试探模态增益都为 $1/2$。随机偏移会以不同幅度改变这两个增益。令 $t=A(Z+m/2)$、$X=R-m$、$d=t-b$，其中 $b=n\pi/2$ 且 $n\ge1$。单位窗的反射保持协方差算子，因此总增益是偶、奇子空间增益的较大值。

对于固定偏移 $u$，记 $I_e(b,u)$ 为 $\cos(bx)\cos((b+u)x)$ 在 $[-1,1]$ 上按 $dx/2$ 的均值。将两个余弦换成正弦即得 $I_o(b,u)$。频率 $b$ 的偶、奇参考向量的范数平方都为 $1/2$。因此频率 $b+u$ 下这两个试探增益之差为 $2(I_e^2-I_o^2)$。

::: {.theorem #thm-ou-gaussian-tail-parity-gap title="偶奇试探增益差的有限误差界" lean="D5/S3/Analytic/Fourier/GaussianParityTrialGap.abs_trial_gap_sub_quadratic_le"}
若 $b>0$ 且 $\sin(2b)=0$，则对每个实数 $u$，
$$
\left|2\big(I_e(b,u)^2-I_o(b,u)^2\big)
-\cos(2b)\left(\frac{u}{b}-\frac{u^2}{2b^2}\right)\right|
\le \left(\frac{2}{3b}+\frac{7}{2b^3}\right)|u|^3 .
$$
:::

::: proof
由积化和差公式，$I_e+I_o=\operatorname{sinc}(u)$，$I_e-I_o=\operatorname{sinc}(2b+u)$。当 $|u|\le b$ 时，这两个量乘积的两倍等于 $2\cos(2b)u\operatorname{sinc}(u)^2/(2b+u)$。利用 $|\operatorname{sinc}(u)|\le1$ 和 $1-\operatorname{sinc}(u)\le u^2/6$ 控制将 sinc 平方替换为 $1$ 的误差，再将所得有理式展开到二次项，余项为三阶。当 $|u|>b$ 时，绝对误差至多为 $2+|u|/b+u^2/(2b^2)\le 7|u|^3/(2b^3)$。
:::

这里的偏移是 $u=d+AX/2$。令 $k=2b$、$s=(-1)^n$。假设 $A\to0$ 时 $d/A^2\to\kappa$、$\mathbb E X^2\to\sigma^2$，且中心化偏移的平方一致可积。偶、奇模态的增益分别为
$$
g_{e,o}=\frac12+
 A^2\left[-\frac{\sigma^2}{24}+\frac{\sigma^2}{8k^2}
 \ \pm\ s\left(\frac{\kappa}{k}-\frac{\sigma^2}{4k^2}\right)\right]+o(A^2),
$$
其中偶模态取加号。带符号项为正时，充分小的 $A$ 下偶模态主导。该项为负时奇模态主导。

由积化和差公式，各子空间的精确试探增益为 $\tfrac12(\operatorname{sinc}(u)\pm\operatorname{sinc}(k+u))^2$ 的期望。在期望内进行泰勒展开即可得到上述二阶项。二阶余项除以 $u^2$ 后有界，且在零点趋于零，因此可用一致可积性控制大的偏移。未扰动算子在每个子空间都是谱隙为 $1/2$ 的正秩一算子。若扰动的范数为 $\varepsilon$，且一个单位试探向量的正交分量范数为 $r$，它的瑞利商比参考向量的瑞利商至多大 $2\varepsilon r-(1/2-2\varepsilon)r^2$。配方得到增益误差为 $O(\varepsilon^2)$。中心化和相位偏移给出 $\varepsilon=O(A^2)$，从而把试探增益的展开转为实际增益的展开。

若三阶绝对矩有限，对有限误差界取期望可直接控制带符号的增益差。二次近似的期望为 $s[d/b-(d^2+A^2\operatorname{Var}(X)/4)/(2b^2)]$。当 $\varepsilon\le1/8$ 时，瑞利商估计给出的两个增益误差都在 $[0,4\varepsilon^2]$ 内，因此实际增益差与二次近似之差的绝对值至多为 $(2/(3b)+7/(2b^3))\mathbb E|u|^3+4\varepsilon^2$。

若四阶矩有界，并取精确调谐 $d=A^2\operatorname{Var}(X)/(4k)$，则增益之差满足
$$
g_e-g_o =
\frac{sA^3\mathbb E X^3}{4}\left(\frac{1}{k^3}-\frac{1}{3k}\right)+O(A^4).
$$
将精确的试探增益差 $2\mathbb E[\operatorname{sinc}(u)\operatorname{sinc}(k+u)]$ 再展开一阶即可得到该式。严格高斯尾部的三阶中心矩趋于 $2$，四阶矩由严格尾部 Stieltjes 积分给出一致上界。在这一调谐下，$n$ 为奇数时偶模态主导，$n$ 为偶数时奇模态主导。调谐使用严格尾部分布的实际均值和方差。 [推导与例子](https://github.com/the-omega-institute/trureturing-books/issues/9221#issuecomment-7537751831)

## 匹配几何钟差的校准读法

共终点的一转和二转有重叠钟差 $K\log\rho$。取对数钟输入的增益为 $z/(HK\log\rho)$，并将一转的中心登记为零。二转在缩放窗口的中心便为一。在 $A=1$ 时，两者归一化平方能量的极限分别是 $\pi/8$ 和 $\arctan(2)/4$。区间复演核验了差值大于 $0.115$。这是在校准对数钟区间上对带符号尾项进行的能量比较。[精确的重叠钟差](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-literal-seam-turns)

## 含校准误差的有限截断能量分离 {#ou-actual-prime-tail-finite-rms}

固定 RH 输入，沿用实际带符号高斯尾 \(D_H\) 及其总绝对权 \(A_H\)。取 \(H\ge10^8\)、\(z=vH^2\ge1000\)、\(d=vH\le10^{-5}\)。对 \(c=0,1\)，在 \(t=d(b+g(c+x))\) 观测，\(x\) 在 \([-1,1]\) 均匀分布。将钟差 \(K\log\rho\) 缩放为一后，这两个中心对应已登记的一转与二转重叠钟。允许共同的登记偏移 \(|b|\le0.01\) 和相对增益误差 \(|g-1|\le0.01\)。以 \(E_c\) 表示相应区间上 \(|D_H(t)|^2/A_H^2\) 的平均值，则
$$
 E_0-E_1>0.092.
$$
即使给两个区间分别加上加权 \(\ell^2\) 范数至多为 \(0.01 A_H/\sqrt{S_H}\) 的系数扰动，平方能量差仍大于 \(0.05\)。仅测量一个区间时，用阈值 \(0.335\) 即可区分。即使两个中心分别有各自允许的偏移和增益，中心零的能量仍大于 \(0.36\)，而中心一的能量小于 \(0.31\)。

记 \(\ell=\log(H/(2\pi))\)、\(M=\ell/(2\pi d)\)。令 \(r=d(u-H)\)，并写 \(W_s(r)=e^{-r-r^2/(2z)}e^{isr}\)。在严格截断 \(\gamma>H\) 上带重数地求和 \(W_s(d(\gamma-H))\)，得到平滑项与 Stieltjes 余项。对 \(u\ge e\)，有 \(|N_+(u)-u\log(u/(2\pi e))/(2\pi)|\le B(u)\)，其中 \(B(u)=0.1038\log u+0.2573\log\log u+9.3675\)。[Hasanalizade、Shen 与 Wong，推论 1.2](https://arxiv.org/abs/2107.06506)

平滑积分除以 \(M\) 后，与 \((1-is)^{-1}\) 各点相差至多 \((1+1/\ell)/z\)。其相对于 \(e^{-r}dr\) 的密度为 \(e^{-r^2/(2z)}(1+\log(1+r/z)/\ell)\)，两项修正分别用 \(r^2/(2z)\) 和 \(r/(z\ell)\) 控制并积分。\(B\) 对 \(\log u\) 的导数小于一，因此 \(B(H+r/d)\le B(H)+r/z\)。又有 \(|W_s'(r)|\le e^{-r}(1+|s|+r/z)\)。在 \((H,\infty)\) 上分部积分时，保留由右连续计数 \(N_+(H)\) 给出的边项。该项绝对值在除以 \(M\) 前至多为 \(B(H)\)。积分导数界得到 \(|s|\le2.03\) 上的总误差
$$
 \epsilon=\frac{1+1/\ell}{z}
 +\frac{B(H)(2+2.03+1/z)+(1+2.03+2/z)/z}{M}.
$$
在 \(H=10^8\) 处有 \(\ell>16\) 和 \(B(H)/\ell<3/4\)。由于 \(B\) 对 \(\log H\) 的导数小于 \(3/4\)，后一式对更大的 \(H\) 仍成立。区间复算由此验证 \(\epsilon<0.00126\)。同一误差界在 \(s=0\) 控制归一化，故精确归一化权重的特征函数偏离 \((1-is)^{-1}\) 至多 \(2\epsilon/(1-\epsilon)\)。

在 \(s=b+g(c+x)\) 处，归一化实尾是该特征函数乘 \(e^{izs}\) 后的实部取负。两个特征函数的模均至多为一，故替换精确特征函数使每个区间的平方能量改变至多 \(4\epsilon/(1-\epsilon)\)。近似值平方后由 \(m(s)=1/(2(1+s^2))\) 的均值和载波项构成。用 \(|(1-is)^{-2}|\le1\) 和 \(|((1-is)^{-2})'|\le2\)，在长度为 \(2g\) 的 \(s\) 区间分部积分，载波绝对值至多为 \((2+4g)/(8gz)\)。由于 \(|m'|<1/3\)，把两个均值的自变量从 \(c+x\) 改为 \(b+g(c+x)\) 的合计误差至多为 \((2|b|+\tfrac32|g-1|)/3\)，这里 \(|x|\) 和 \(|1+x|\) 的均值分别为 \(1/2\) 和 \(1\)。从 \(\pi/8-\arctan(2)/4\) 扣除两个截断误差与校准误差，所得下界大于 \(0.092\)。

对每个系数扰动，协方差的迹界 \(\|T_H\|^2\le S_H\) 给出归一化输出 RMS 范数的变化至多为 \(0.01\)。由带符号尾的三角不等式，未扰动的归一化输出 RMS 范数至多为一。因此每个平方能量的变化至多为 \(2(0.01)+(0.01)^2\)。从有限截断下界扣去两次这一误差，仍大于 \(0.05\)。

为得到单区间判别阈值，对两个中心分别估算。中心零从 \(\pi/8\) 扣除截断误差、扰动误差及 \((0.01+0.005)/3\)。中心一将截断误差、扰动误差及 \((0.01+0.01)/3\) 加到 \(\arctan(2)/4\)。区间复算分别验证这两条界。

## 用八个采样点实现有限截断能量判别

沿用相同的截断、增益、登记偏移和系数扰动界。取四个中点 \(x_j=-1+(2j-1)/4\)，\(1\le j\le4\)，在下列时刻成对采样
$$
 t_{j,\pm}=d\left(b+g\left(c+x_j\pm\frac{\pi}{4z}\right)\right).
$$
每个时刻允许偏差至多 \(d/[500(z+1)]\)。将八次读数的平方除以 \(A_H^2\) 后取平均。在这些误差下，所得统计量在中心零时大于 \(0.338\)，在中心一时小于 \(0.333\)，故仍可用阈值 \(0.335\) 判别。

记 \(s_j=b+g(c+x_j)\)、\(q(s)=(1-is)^{-1}\)。给定的 \(b,g,z\) 界保证含时刻误差的所有采样点都在 \(|s|\le2.03\) 内。将精确归一化尾替换为 \(-\operatorname{Re}(e^{izs}q(s))\)，每次读数的平方至多改变 \(4\epsilon/(1-\epsilon)\)。这一近似的模至多为一，对 \(s\) 的导数至多为 \(z+1\)，故时刻误差使平方读数改变至多 \(0.004\)。接下来将一对读数中的 \(q(s)\) 都固定为 \(q(s_j)\)。由 \(|q'|\le1\)，每次平方读数至多再改变 \(g\pi/(2z)\)。

包络固定后，一对读数的平方均值等于 \(m(s_j)=|q(s_j)|^2/2\) 加上
$$
 \frac12\operatorname{Re}\!\left(e^{2izs_j}q(s_j)^2\right)\cos\!\left(\frac{\pi g}{2}\right).
$$
附加项的绝对值至多为 \(\pi|g-1|/4\)。由 \(|m''|\le1\)，\(m(b+g(c+x))\) 的四点中点平均值与积分平均值之差至多为 \(g^2/96\)。由 Cauchy–Schwarz 不等式，系数扰动使每个归一化读数改变至多 \(0.01\)，使其平方改变至多 \(0.0201\)。对两个中心分别加总这些误差和校准误差，即得所述界。

## 两个采样点区分两种谱钟

直接判别时，在中点 \(x=0\) 取一对名义偏移 \(x_\pm=\pm\pi/(4z)\)，沿用同样的时刻、登记偏移、增益和系数扰动界。取两次归一化读数的平方均值。固定包络后得到 \(m(b+gc)\)，它与 \(m(c)\) 的差至多为 \((|b|+c|g-1|)/3\)。由 \(m(0)=1/2\) 与 \(m(1)=1/4\)，复算得到中心零的均值大于 \(0.458\)，中心一的均值小于 \(0.296\)，可沿用阈值 \(0.335\)。

在上述登记偏移范围内，要对所有情形作确定性判别，至少需要两个读数。任取一个名义采样点 \(x\in[-1,1]\)，固定 \(g=1\)，时刻和系数均取精确值。对每个 \(c=0,1\)，允许的 \(b\) 使 \(zs=z(b+c+x)\) 扫过一个长度为 \(0.02z\ge20\) 的区间，其中既有 \(e^{izs}=1\) 的相位，也有 \(e^{izs}=-1\) 的相位。在该区间 \(|s|\le2.01\)，并且
\[
 \operatorname{Re}\widehat{\mu}_{v/2,H}(s)
 \ge \frac{1}{1+2.01^2}-\frac{2\epsilon}{1-\epsilon}>0 .
\]
因此精确归一化尾在两个相位符号相反。由连续性，两个中心各自都有某个允许的登记偏移使读数为零，一次读数便可能无法区分。

## 连续窗口上的精确登记等价关系

允许名义中心 \(c\) 在 \([0,1]\) 内变化。沿用有限截断范围，两条无噪声记录
\[
 x\longmapsto \frac{D_H(d(b+g(c+x)))}{A_H}
\]
在开区间内相同，当且仅当增益 \(g\) 和登记截距 \(h=b+gc\) 相同。这里 \(|b|\le0.01\)、\(0.99\le g\le1.01\)。因此与连续记录相容的中心恰为
\[
 [0,1]\cap\left[\frac{h-0.01}{g},\frac{h+0.01}{g}\right].
\]

由高斯衰减和零点计数，级数局部一致绝对收敛，每条记录都是 \(x\) 的整函数。开区间上的相等推出全实轴上的相等。任取实频率 \(\omega\)，把记录乘 \(e^{-i\omega x}\) 后在 \([-X,X]\) 上取均值，再令 \(X\) 趋无穷。绝对可和性允许逐项取极限，只有频率匹配的项留下。记录的正频率恰为 \(dg\gamma\)，其中 \(\gamma>H\)。各频率的系数为非零实权乘 \(e^{id\gamma h}\)。最小正频率确定 \(g\)。固定相同增益后，各系数相等给出 \(d\gamma(h-h')\in2\pi\mathbb Z\)。

若 \(h\ne h'\)，被截去的全部正零点纵坐标须落在间距为 \(2\pi/(d|h-h'|)\) 的格点上。由 \(|h-h'|\le1.03\) 及 \(d\le10^{-5}\)，该间距大于二。但显式计数误差 \(B\) 给出
\[
 \liminf_{U\to\infty}\frac{N_+(U+2)-N_+(U)}{\log U}
 \ \ge\ \frac1\pi-2(0.1038)>0.
\]
除以 \(\log U\) 后，平滑计数差趋于 \(1/\pi\)，而两端误差的极限上界为 \(2(0.1038)\)。因此充分大的每个区间 \((U,U+2]\) 都包含正零点纵坐标。间距大于二的格点有无穷多个这么长的空区间，故 \(h=h'\)。反过来，相同增益和截距使每个 \(x\) 对应的自变量相同。在登记偏移全允许范围内变化 \(b\)，就得到上述相容中心集合。

## 用三次带符号读数稳定恢复截距与载波相位

保持有限截断 \(H\ge10^8\)、\(z\ge1000\)、\(d\le10^{-5}\) 及相同系数和时刻误差界。取 \(c\in[0,1]\)、\(|b|\le0.01\)、\(0.99\le g\le1.01\)，记 \(h=b+gc\) 与 \(s=h+0.34g\)。在下列名义窗口坐标取得归一化带符号读数 \(y_-,y_0,y_+\)。
$$
 x_- = 0.34-\frac{\pi}{2z},\qquad x_0=0.34,\qquad
 x_+=0.34+\frac{\pi}{2z}.
$$
构造 \(Q=-y_0+i(y_+-y_-)/2\)。将 \(|Q|\) 截至 \(a(s)=(1+s^2)^{-1/2}\) 在 \([0.3266,1.3634]\) 上的值域，再在该区间求解 \(a(\widehat s)=|Q|_{\mathrm{clipped}}\)。所得 \(\widehat h=\widehat s-0.34\) 满足
$$
 |\widehat h-h|<0.065 .
$$
同样三次读数给出的 \(\arg Q\) 与 \(zs+\arctan s\) 模 \(2\pi\) 相差小于 \(0.03\) 弧度。每个相容相位分支把 \(s\) 限制在长度至多 \(0.06/z\) 的区间。截距误差界允许增益在给定区间内未知。

把自变量 \(s'\) 处归一化的受扰实尾写成 \(-\operatorname{Re}(e^{izs'}A(s'))\)。其中 \(A\) 包括去载波的原尾 \(\widehat\mu_{v/2,H}\) 和三次读数共用的同一组系数扰动的包络。对 \(r=d(\gamma-H)\)，记 \(\nu_p\) 为在 \(\gamma>H\) 上按 \(\exp(-pr-pr^2/(2z))\) 带重数加权并归一化所得的概率测度，取 \(p=1,2\)。下文的 Stieltjes 估计给出 \(\mathbb E_{\nu_1}r<1.002\) 和 \(\mathbb E_{\nu_2}r^2<0.502\)。对正纵坐标及其带符号共轭配对使用 Cauchy–Schwarz 不等式，得到扰动包络和其导数的绝对上界分别为 \(0.01\) 和 \(0.01\sqrt{\mathbb E_{\nu_2}r^2}\)。故 \(|A|\le1.01\)、\(|A'|<1.01\)，且在观测范围上 \(|A(s')-(1-is')^{-1}|\le0.01+2\epsilon/(1-\epsilon)\)。复扰动取实部也满足同样结论，因为带符号共轭投影压缩加权范数。

为估计矩，将严格截断计数应用于 \(W_{p,k}(r)=r^k e^{-pr-pr^2/(2z)}\)，并将未归一化的和除以 \(M=\ell/(2\pi d)\)。当 \(k=0\) 时，可先舍去正的密度修正，再用 \(e^{-pr^2/(2z)}\ge1-pr^2/(2z)\)，故平滑项至少为 \(1/p-1/(p^2z)\)。Stieltjes 误差至多为
$$
 \frac{1}{M}\left[B(H)+\int_0^\infty (B(H)+r/z)p(1+r/z)e^{-pr}\,dr\right].
$$
当 \(k=1,2\) 时，平滑项不超过 \(r^k e^{-pr}(1+r/(z\ell))\) 的积分。因 \(W_{p,k}(0)=0\)，截断边项为零。其余误差用 \((B(H)+r/z)/M\) 乘 \(e^{-pr}(k r^{k-1}+p r^k+pr^{k+1}/z)\) 后积分。将多项式对指数权积分，再代入前文的 \(B(H)/\ell<3/4\) 与 \(\ell>16\)，就得到两个归一化矩的界。

先考虑三个时刻精确的受扰读数。实迹关于 \(s'\) 的导数绝对值至多为 \(1.01(z+1)\)，故单次时刻误差使归一化读数改变至多 \(1.01/500\)。再将两次偏移读数的包络固定为 \(s\) 处的值，每个实读数至多改变 \(\|A'\|_\infty g\pi/(2z)\)。设 \(B=e^{izs}A(s)\)，理想固定包络的两个正交分量为 \(-y_0=\operatorname{Re}B\) 及 \((y_+-y_-)/2=\operatorname{Im}B\sin(\pi g/2)\)。复算给出
$$
 |Q-e^{izs}(1-is)^{-1}|
 \ \le\ \frac{2\epsilon}{1-\epsilon}+0.01
 +\frac{\sqrt2\cdot1.01}{500}
 +\|A'\|_\infty\frac{g\pi}{2z}
 +1.01\left(1-\cos\!\left(\frac{\pi\cdot0.01}{2}\right)\right).
$$
在所用区间，\(a\) 的导数绝对值为仅有一个极大点的 \(s/(1+s^2)^{3/2}\)，故下界为 \(0.28053\)。将模长截入值域内不会扩大误差。由中值定理及 \(|0.34(g-1)|\le0.0034\) 得到截距误差界。若复数位于以 \(w\) 为中心、半径 \(e<|w|\) 的圆盘，两者辐角差至多为 \(\arcsin(e/|w|)\)。将此用于 \(w=e^{izs}(1-is)^{-1}\) 和上式，即得相位误差。再由 \(zs+\arctan s\) 的导数大于 \(z\)，得到各相位分支的区间长度界。

若每次读数可分别受到同一预算范围内的系数扰动，同一估计器仍有 \(|\widehat h-h|<0.08\)。此时固定原包络 \(\phi\)。逐点的 Cauchy–Schwarz 界使各次独立扰动对 \(Q\) 的总影响至多为 \(\sqrt2\cdot0.01\)。精确原尾关于窗口自变量的导数至多为 \(1.002(z+1)\)，且 \(|\phi'|<1.002\)。用这两个界分别控制时刻误差与包络变化，再用 \(|\phi|\le1\) 控制正交分量损失。复算沿用同一斜率下界验证新的截距误差。

## 固定次数受扰读数下的精确载波混叠

固定正整数 \(n\) 与相对系数扰动界 \(\kappa>0\)。在临界窗口中取 \(z\to\infty\)、\(vH\log(2+H)\to0\)。沿该极限充分往后，任何只在 \([-1,1]\) 内取至多 \(n\) 次带符号标量读数的确定性协议，都有两个允许的登记截距给出完全相同的记录。时刻和停止条件可依赖此前读数。两个情形均可取精确时刻、\(g=1\)、\(b=0\)，只在其中一个情形加入一组系数扰动 \(c\)，其相对预算明确为 \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\)。两截距相差整数个载波周期，且差值有一个仅依赖 \(n,\kappa\) 的正下界。因此在固定正扰动界下，固定有限读数协议的最坏截距误差沿此极限有正下界。

沿用矩估计中的归一化测度 \(\nu_1,\nu_2\)，令 \(\phi(s)=\int e^{irs}\,d\nu_1(r)\)。先取无扰动截距 \(h_0=1/2\)。选取 \(0<\Delta\le1/4\) 且 \(z\Delta\in2\pi\mathbb Z\)，令 \(h_1=h_0+\Delta\)。在 \(h_0\) 上运行协议，记其互异的采样节点为 \(x_1,\ldots,x_m\)，其中 \(m\le n\)。令 \(s_j=h_1+x_j\)。只需让去载波扰动包络 \(P(s_j)\) 插值下列复数
$$
 f(s_j)=\phi(s_j-\Delta)-\phi(s_j).
$$
两者在每个共同名义节点的载波相位相同，取实部即给出相同的标量读数。确定性协议因而选择相同的后续时刻并作出相同的停止决策。

把扰动包络记作 \(P(s)=\int u(r)e^{irs}\,d\nu_2(r)\)。写 \(w_\gamma=e^{-v\gamma^2/2}\)，取正纵坐标的系数改变量 \(c_\gamma=(A_H/S_H)w_\gamma u(d(\gamma-H))\)，在负纵坐标取其共轭。由 \(S_H/2=\sum_{\gamma>H}m_\gamma w_\gamma^2\)，直接展开可得带符号加权系数范数 \(\|c\|_{\ell^2(m)}=(A_H/\sqrt{S_H})\|u\|_{L^2(\nu_2)}\)，且包络的归一化与所需一致。

为使节点可以任意接近，对排好序的互异节点取 Newton 差商。对于 \(0\le k<m\)，记 \(\mathcal D_k F=[s_1,\ldots,s_{k+1}]F\) 与 \(v_k(r)=\mathcal D_k(e^{ir\,\cdot})\)。Hermite–Genocchi 积分公式使 \(v_k(r)\) 关于全部节点连续延拓至有重合的情形，也给出 \(|\mathcal D_k f|\le \Delta\,\mathbb E_{\nu_1}r^{k+1}/k!\)。因为求 \(k\) 阶导数得到
$$
 f^{(k)}(s)=\int (ir)^ke^{irs}(e^{-ir\Delta}-1)\,d\nu_1(r).
$$
\(\nu_1\) 的各个固定阶矩沿临界极限都有界。将严格截断分部积分用于 \(r^j e^{-r-r^2/(2z)}\)，再除以 \(M\)，由控制收敛知平滑的 \(j\) 阶矩趋于 \(j!\)，而沿用上一节的导数界可得余项 \(O_j(vH\log(2+H))\)。同一归一化下的质量趋于一。

在 \(0\le r\le1\) 上设 \(G_{kj}=\int_0^1 v_k(r)\overline{v_j(r)}\,d\nu_2(r)\)。由平方高斯权的临界窗口特征函数极限，\(\nu_2\) 的极限密度为 \(2e^{-2r}\)。对 \([-1,2]^m\) 内每个有序节点组，包括节点重合时，极限 Gram 矩阵都正定。因为 \(k\) 阶差商消去低于 \(k\) 次的单项式，并把 \(k\) 次单项式送到一，所以 \(r=0\) 附近 \(v_k(r)=(ir)^k/k!+O(r^{k+1})\)。任意非平凡线性组合的最低非零阶证明这些函数在 \([0,1]\) 上线性无关。密度为正，故矩阵正定。由节点组的紧性，对每个 \(m\le n\) 都有统一的极限最小特征值正下界。实际 Gram 矩阵关于节点一致收敛到这些极限矩阵。由节点连续性，紧区间上的 \(v_k\overline{v_j}\) 在一致范数下组成紧族。由于极限测度在端点无原子，弱收敛给出截在 \([0,1]\) 后对每个函数的积分收敛，再取有限一致网即可得到一致性。

取 \(u=\mathbf1_{[0,1]}\sum_j\alpha_j\overline{v_j}\)，令 \(G\alpha=(\mathcal D_k f)_k\)。此时各阶 \(\mathcal D_k P=\mathcal D_k f\)，故 \(P(s_j)=f(s_j)\)。其平方范数为 \((\mathcal D f)^*G^{-1}(\mathcal D f)\)。由统一的最小特征值界及矩界，存在与节点选择无关的有限常数 \(C_n>0\)，使沿临界极限充分往后时 \(\|u\|\le C_n\Delta\)。令 \(\delta=\min(1/4,\kappa/(2C_n))\)，并取
$$
 \Delta=\frac{2\pi}{z}\left\lfloor\frac{\delta z}{2\pi}\right\rfloor .
$$
充分往后有 \(\delta/2\le\Delta\le\delta\)，而扰动在容许范围内。由于记录相同，至少一个截距估计的误差达到 \(\Delta/2\ge\delta/4\)。

### 三读数估计器的显式碰撞

在有限截断假设下，取截距估计器的三个名义采样坐标并固定 \(g=1\)。若截距为 \(1/2\) 与 \(1/2+\Delta\)，其中 \(0<\Delta\le1/4\) 且 \(z\Delta\in2\pi\mathbb Z\)，则有一组共同的带符号系数扰动，归一化范数小于 \(25\Delta\)，使三个读数完全相同。因此 \(z\ge16000\) 时，一个完整载波周期可藏在 \(0.01\) 的扰动界内。若 \(z\ge32000\)，取不超过 \(0.0004\) 的最大 \(2\pi/z\) 整数倍，便得到截距至少相差 \(0.0002\) 的相同记录。

令 \(a=\pi/(2z)\)，\(s\) 为平移后截距对应的中间自变量。对三个复插值取值，记中点值为 \(D_0\)，除以 \(2a\) 的中心一阶差分为 \(D_1\)，除以 \(a^2\) 的中心二阶差分为 \(D_2\)。独立组合 \(D_0,\ D_0+2iD_1,\ D_0+4iD_1-2D_2\) 的频率函数为 \(e^{irs}p_j(r)\)，其中
$$
 p_0=1,\qquad p_1=1-\frac{2\sin(ar)}a,\qquad
 p_2=1-\frac{4\sin(ar)}a+\frac{4(1-\cos(ar))}{a^2}.
$$
此处对整个测度 \(\nu_2\) 建立插值 Gram 矩阵。取 \(a=0\) 与极限指数密度 \(2e^{-2r}\)，多项式 \(L_0=1,L_1=1-2r,L_2=1-4r+2r^2\) 的 Gram 矩阵为恒等矩阵。Taylor 界给出 \(|p_1-L_1|\le a^2r^3/3\)、\(|p_2-L_2|\le a^2(2r^3/3+r^4/6)\)。

有限界来自严格截断的矩估计。未归一化的 \(k\) 阶矩除以 \(M\) 后，平滑近似为 \(F_{p,k}=k!/p^{k+1}\)。平滑误差至多为 \(pF_{p,k+2}/(2z)+F_{p,k+1}/(z\ell)\)，Stieltjes 误差沿用前述导数与截断边项的界。以 \(E_{p,k}\) 表示两项误差之和，归一化给出
$$
 \left|\mathbb E_{\nu_p}r^k-pF_{p,k}\right|
 \le \frac{E_{p,k}+pF_{p,k}E_{p,0}}{1/p-E_{p,0}} .
$$
复算使用至八阶的包围界。将其用于 \(L_iL_j\)，再以 Cauchy–Schwarz 控制 Taylor 误差，得到 \(G-I\) 的最大绝对行和小于 \(0.23\)，故最小特征值大于 \(0.77\)。

对 \(f\) 施加各个目标组合，所得绝对值至多为 \(\Delta\mathbb E_{\nu_1}(r|p_j(r)|)\)。分别用 \(1,\ 1+2r,\ 1+4r+2r^2\) 控制三个频率函数的绝对值。复算给出三个矩界的欧氏范数除以 Gram 下界平方根小于 \(25\)。在整个测度上求解 Gram 系统即得所述扰动代价。负纵坐标取共轭系数，保留实输出。

### 固定绝对系数预算的换算

\(\nu_1,\nu_2\) 的质量估计也给出
$$
 A_H\sim 2e^{-z/2}M,\qquad S_H\sim e^{-z}M,\qquad
 \frac{A_H}{\sqrt{S_H}}\sim 2\sqrt M.
$$
除以 \(M\) 并去除截断点的指数因子后，两项平滑质量分别趋于 \(1\) 与 \(1/2\)。因此固定的绝对预算 \(\|c\|_{\ell^2(m)}\le\kappa_{\rm abs}\) 对应相对预算 \(\kappa_{\rm abs}\sqrt{S_H}/A_H\)，后者趋于零。沿满足 \(z\sqrt{S_H}/A_H\to\infty\) 的临界窗口极限，同一证明给出间隔至少达到 \(\kappa_{\rm abs}\sqrt{S_H}/A_H\) 这一量级的碰撞。具体在选取载波周期时用 \(\delta=\kappa_{\rm abs}\sqrt{S_H}/(2C_n A_H)\)，最坏误差最终至少为 \(\kappa_{\rm abs}\sqrt{S_H}/(8C_n A_H)\)。

## 达到载波周期精度所需的采样次数下界

沿用有限截断范围。设正整数 \(n\le z\)，\(\kappa\) 为前述范数不等式的相对系数预算，并满足
$$
 d\le \frac{65536^{-n}}{1600n^2},
 \qquad
 \frac{2\pi}{z}\,2^{12n^2}\le\kappa .
$$
任何至多取 \(n\) 次带符号读数的确定性协议都有一对精确碰撞，截距恰好相差一个载波周期 \(2\pi/z\)。因此最坏截距误差至少为 \(\pi/z\)。在满足 \(d\le z^{-\alpha}\) 的临界窗口极限中，若 \(\alpha>0\) 与 \(\kappa>0\) 固定，要让最坏误差严格低于 \(\pi/z\)，读数次数至少按 \(\Omega(\sqrt{\log z})\) 增长。

沿用 \(h_0=1/2\) 与 \(h_1=1/2+2\pi/z\) 的插值构造，但将扰动支集限于 \(0<r\le\rho=64^{-n}\)。设实现的互异节点数为 \(m\le n\)，把 \(k\) 阶 Newton 泛函乘以 \(k!/(i\rho)^k\)。从频率函数中去掉共同相位 \(e^{irh_1}\) 后，所得函数为
$$
 v_k(r)=(r/\rho)^k\,\mathbb E e^{ir\xi_k},\qquad 0\le k<m,
$$
其中 \(\xi_k\) 是以均匀单纯形权重对 \([-1,1]\) 内名义节点作凸组合。故对 \(t\in[0,1]\) 有 \(|v_k(\rho t)-t^k|\le\rho\)。

将多项式 \(p(t)=\sum_{k=0}^{m-1}\beta_k t^k\) 展开到正交归一的移位 Legendre 多项式 \(\sqrt{2j+1}P_j(2t-1)\)。\(P_j(2t-1)\) 的 \(t^k\) 系数为 \((-1)^{j-k}\binom jk\binom{j+k}k\)，绝对值至多为 \(8^j\)。对归一化系数矩阵使用 Cauchy–Schwarz 得
$$
 \|\beta\|_2\le n\sqrt{2n}\,8^n\|p\|_{L^2[0,1]}
 \le 32^n\|p\|_{L^2[0,1]} .
$$
将各项换成 \(v_k(\rho t)\) 所产生的组合误差，其 \(L^2[0,1]\) 范数至多为 \(\rho\sqrt n\|\beta\|_2\)，进而至多为 \(32^{-n}\|\beta\|_2/2\)。所得组合的平方范数故至少为 \(32^{-2n}\|\beta\|_2^2/4\)。

估计截断范围内的归一化 Gram 矩阵时，先把平方权的原始和除以 \(M\)，并去除截断点的指数因子。在 \([0,\rho]\) 上，平滑密度 \(e^{-2r-r^2/z}(1+\log(1+r/z)/\ell)\) 至少为 \(1/2\)，故平滑 Gram 二次型至少为 \(65536^{-n}\|\beta\|_2^2/8\)。为控制严格截断的 Stieltjes 误差，记 \(Q(r)=|\sum_k\beta_kv_k(r)|^2\)。由 \(|v_k|\le1\)、\(|v'_k|\le k/\rho+1\)，有 \(Q\le n\|\beta\|_2^2\) 和 \(|Q'|\le2n(n/\rho+1)\|\beta\|_2^2\)。在 \((0,\rho]\) 上对 \(e^{-2r-r^2/z}Q\) 分部积分，两端绝对值与导数绝对值积分的总和至多为 \(10n^2\|\beta\|_2^2\)。由于 \((B(H)+\rho/z)/M<2\pi d\)，误差至多为 \(100dn^2\|\beta\|_2^2\)。由 \(d\) 的上界，仍有下界 \(65536^{-n}\|\beta\|_2^2/16\)。用同一零阶矩界，平方权总质量在去除截断因子并除以 \(M\) 后小于一。故归一化 Gram 的最小特征值至少为 \(65536^{-n}/16\)。

当 \(1\le j\le n\le z\) 时，第一权重的矩满足 \(\mathbb E_{\nu_1}r^j<2j!\)。沿用前述矩方法，除以 \(M\) 后的平滑分子至多为 \(j![1+(j+1)/(z\ell)]\)。Stieltjes 误差在归一化前除以 \(j!M\) 后，至多为
$$
 2\pi d\left[
 \frac{B(H)}{\ell}\left(2+\frac{j+1}{z}\right)
 +\frac{2j+1+(j+1)(j+2)/z}{z\ell}\right].
$$
所以分子除以 \(M\) 后小于 \(1.1j!\)，同样尺度下的零阶质量大于 \(0.99\)。位移 \(\Delta\) 的目标差商经缩放后，欧氏范数至多为 \(2\sqrt n\,n!\rho^{-(n-1)}\Delta\)。求解 Gram 系统在归一化系数范数下的代价至多为
$$
 8\sqrt n\,n!\,256^n64^{n(n-1)}\Delta
 \ \le\ 2^{12n^2}\Delta .
$$
因此给定预算容许 \(\Delta=2\pi/z\) 的精确碰撞。当 \(d\le z^{-\alpha}\) 且 \(\alpha>0\) 固定时，对不超过适当常数乘以 \(\sqrt{\log z}\) 的 \(n\)，上述 \(d\) 与预算不等式最终都成立，即得读数次数下界。

## 读数次数的对数下界

沿用有限截断假设和相对系数预算 \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\)，设整数 \(1\le n\le z\)。若
$$
 d\le \frac{2^{-2571n}}{200n^2},
 \qquad
 \frac{2\pi}{z}\,2^{1288n}\le\kappa ,
$$
则任何使用至多 \(n\) 次带符号读数的确定性协议，都存在两组完全相同的读数，其截距相差 \(2\pi/z\)。故最坏截距误差至少为 \(\pi/z\)。若 \(d\le z^{-\alpha}\)，且 \(\alpha>0\)、\(\kappa>0\) 固定，要把最坏误差压到 \(\pi/z\) 以下，读数次数至少按 \(\Omega(\log z)\) 增长。

仍取截距 \(h_0=1/2\)、\(h_1=h_0+2\pi/z\)，把扰动频率范围取为 \(0<r\le n\)。若原始运行使用了 \(m\le n\) 个互异名义节点 \(x_1,\ldots,x_m\)，将 \(k\) 阶 Newton 差商 \(\mathcal D_k\) 乘以 \(k!/(in)^k\)。估计 Gram 矩阵时消去共同相位 \(e^{irh_1}\)。令 \(r=nt\)，所得函数为 \(v_k(nt)=t^k\mathbb E[e^{int\xi_k}]\)，其中 \(\xi_k\in[-1,1]\) 是前 \(k+1\) 个节点以均匀单纯形权重作出的凸组合。

对任意系数向量 \(\beta\)，写 \(F(t)=\sum_{k=0}^{m-1}\beta_k v_k(nt)\)，记 Taylor 系数为 \(a_j\)。在名义节点坐标上定义泛函 \(\mathcal L=\sum_k\beta_k k!(in)^{-k}\mathcal D_k\)，则 \(a_j=(in)^j\mathcal L(X^j)/j!\)。Newton 多项式 \(P_k(X)=\prod_{\ell=1}^k(X-x_\ell)\) 在 \(u=k\) 时有 \(\mathcal D_u P_k=1\)，在 \(u\ne k\) 时为零。因此
$$
 \beta_k=\sum_{j=0}^{k}a_j\,\frac{j!}{k!}(in)^{k-j}[X^j]P_k(X).
$$
因 \(|[X^j]P_k|\le\binom{k}{j}\)，逆矩阵元素的绝对值至多为 \(n^{k-j}/(k-j)!\)。这一卷积界的 \(\ell^1\) 和至多为 \(e^n\)，故 \(\|(a_0,\ldots,a_{m-1})\|_2\ge e^{-n}\|\beta\|_2\)。

取 \(J=256n\)，将 \(F\) 截到 \(J-1\) 阶，记为 \(F_{<J}\)。移位 Legendre 多项式的系数界给出
$$
 \|F_{<J}\|_{L^2[0,1]}\ge32^{-J}e^{-n}\|\beta\|_2
 \ge2^{-1282n}\|\beta\|_2 .
$$
对 \(0\le t\le1\)，每个 \(v_k(nt)\) 的截断尾一致地小于等于 \(\sum_{l\ge J-k}n^l/l!\)。当 \(l\ge255n\) 时，\(n^l/l!\le(en/l)^l\le2^{-6l}\)。\(F\) 的总余项至多为 \(2\sqrt n\,2^{-1530n}\|\beta\|_2\)，小于 \(2^{-1282n}\|\beta\|_2/2\)。从而
$$
 \|F\|_{L^2[0,1]}\ge2^{-1283n}\|\beta\|_2.
$$

去除截断点指数因子并除以 \(M\) 后，\([0,n]\) 上平方权的平滑密度至少为 \(e^{-2n-n^2/z}\ge2^{-5n}\)。用 \(dr=n\,dt\) 可得平滑 Gram 二次型至少为 \(2^{-2571n}\|\beta\|_2^2\)。对 Stieltjes 误差，去共同相位后的函数在 \([0,n]\) 内满足 \(|v_k|\le1\) 和 \(|v_k'|\le k/n+1\le2\)。故线性组合的模平方至多为 \(n\|\beta\|_2^2\)，其导数绝对值至多为 \(4n\|\beta\|_2^2\)。高斯密度因子至多为一，其导数绝对值至多为四。在 \((0,n]\) 上，两端项与导数积分之和至多为 \(10n^2\|\beta\|_2^2\)，再乘 \((B(H)+n/z)/M<2\pi d\)。误差至多为 \(100dn^2\|\beta\|_2^2\)。结合 \(d\) 的上界和平方权总质量界，归一化 Gram 的最小特征值至少为 \(2^{-2572n}\)。

对 \(\Delta=2\pi/z\)，第 \(k\) 个缩放后的插值目标绝对值至多为 \(\Delta n^{-k}\mathbb E_{\nu_1}r^{k+1}\le2\Delta\)。这里用到 \(\mathbb E_{\nu_1}r^{k+1}\le2(k+1)!\) 及 \((k+1)!\le n^k\)。Gram 解在归一化系数范数下的代价至多为 \(2\sqrt n\,2^{1286n}\Delta\le2^{1288n}\Delta\)。因此原确定性运行中的实读数完全相同。当 \(d\le z^{-\alpha}\) 且 \(\alpha,\kappa>0\) 固定时，对不超过适当正数乘以 \(\log z\) 的读数次数 \(n\)，两个条件最终均成立。

在正纵坐标取 \(c_\gamma=(A_H/S_H)e^{-v\gamma^2/2}u(d(\gamma-H))\)，在负纵坐标取 \(c_{-\gamma}=\overline{c_\gamma}\)。插值空间中的任意复函数 \(u\) 经此构造都给出实带符号尾。带符号加权系数范数为 \((A_H/\sqrt{S_H})\|u\|_{L^2(
u_2)}\)。

## 达到载波周期精度的多项式读数下界

沿用有限截断假设和相对系数预算 \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\)。设正整数 \(n\) 满足
$$
 4096n\le z,\qquad dn\le2^{-31},\qquad
 \frac{2\pi}{z}\,2^{20}n^{3/2}\le\kappa .
$$
任意至多取 \(n\) 次带符号标量读数的确定性协议，都存在一对截距相差一个载波周期 \(2\pi/z\) 而读数完全相同的记录。最坏截距误差因而至少为 \(\pi/z\)。特别地，若 \(\alpha>0\) 和 \(\kappa>0\) 固定且 \(d\le z^{-\alpha}\)，要将误差压到 \(\pi/z\) 以下，读数次数至少按 \(\Omega(z^{\min(\alpha,\,2/3)})\) 增长。

### 有限截断 Gram 矩阵的相对误差控制

沿用乘过 \(k!/(in)^k\) 并去掉共同截距相位的 Newton 频率函数 \(v_k\)。对长度 \(m\le n\) 的任意系数向量 \(\beta\)，令 \(F(t)=\sum_k\beta_kv_k(nt)\)，并写 \(W(t)=e^{-nt-n^2t^2/(2z)}F(t)\)。函数的 \(\|\cdot\|_2\) 指 \([0,1]\) 上的范数。由前述 Newton 与 Legendre 估计，\(\|F\|_2\ge2^{-1283n}\|\beta\|_2\)。在实区间上计入高斯因子得 \(\|W\|_2\ge2^{-1286n}\|\beta\|_2\)。

为相对 \(\|W\|_2^2\) 控制计数误差，取 \(W\) 的低于 \(J=2048n\) 阶 Taylor 多项式 \(P\)。在复圆 \(|t|=2\) 上，\(v_k(nt)=t^k\mathbb E[e^{int\xi_k}]\) 和 \(n\le z\) 给出 \(|W(t)|\le\sqrt n\,2^n e^{6n}\|\beta\|_2\le2^{11n}\|\beta\|_2\)。由 Cauchy 系数界，
$$
 \|W-P\|_\infty\le2\cdot2^{11n-J}\|\beta\|_2,\qquad
 \|(W-P)'\|_\infty\le2(J+1)2^{11n-J}\|\beta\|_2 .
$$
二者均至多为 \(\|W\|_2\)，故 \(\|P\|_2\le2\|W\|_2\)。移位正交归一 Legendre 基给出 \(\|P\|_\infty\le J\|P\|_2\) 和 \(\|P'\|_2\le2J^2\|P\|_2\)。第一式通过 \(|P_j|\le1\) 与求和 \(\sum_{j<J}(2j+1)\) 得到。第二式用第 \(j\) 个移位归一基多项式的导数平方范数 \(2(2j+1)j(j+1)\)。在 \([-1,1]\) 上，由端点值与分部积分将 \(P'_j\) 展开到 \(P_k\)，可知系数在 \(k<j\) 且奇偶不同处为 \(2k+1\)，从而 \(\int_{-1}^1(P'_j)^2=j(j+1)\)。再用 Cauchy–Schwarz 即得导数界。因此
$$
 \|W\|_\infty\le3J\|W\|_2,\qquad \|W'\|_2\le5J^2\|W\|_2 .
$$

在 \(0<r\le n\) 上，去除截断指数因子并除以 \(M\) 后，平滑 Gram 二次型至少为 \(n\|W\|_2^2\)。对 Stieltjes 误差，令 \(t=r/n\)，将 \(|W(t)|^2\) 对计数余项分部积分。两端项至多为 \(18J^2\|W\|_2^2\)，导数积分至多为 \(2\|W'\|_2\|W\|_2\le10J^2\|W\|_2^2\)。乘上 \((B(H)+n/z)/M<2\pi d\)，总误差至多为 \(56\pi d J^2\|W\|_2^2\)。当 \(dn\le2^{-31}\) 时，该误差至多为 \(\tfrac12n\|W\|_2^2\)。同样尺度下平方权总质量至多为一，故 \(\nu_2\) 在 \((0,n]\) 上的 Gram 矩阵最小特征值至少为 \(2^{-2573n}\)。

### 先对高斯尾的主要部分重相位

写 \(\mu=M^{-1}\sum_{\gamma>H}m_\gamma\delta_{d(\gamma-H)}\) 与 \(Z_p=\int e^{-pr-pr^2/(2z)}\,d\mu\)，则 \(d\nu_p=Z_p^{-1}e^{-pr-pr^2/(2z)}\,d\mu\)，且 \(Z_1>0.99\)、\(Z_2<1\)。取 \(\Delta=2\pi/z\)，所需包络修正为
$$
 f(s)=\int (e^{-ir\Delta}-1)e^{irs}\,d\nu_1(r).
$$
令 \(R=4096n\)，取
$$
 u_0(r)=\mathbf1_{(0,R]}(r)\,\frac{Z_2}{Z_1}e^{r+r^2/(2z)}(e^{-ir\Delta}-1)
$$
精确实现 \(0<r\le R\) 的修正。其 \(L^2(\nu_2)\) 平方范数至多为 \((Z_2/Z_1^2)\Delta^2\int_{(0,R]}r^2\,d\mu\)。因 \(R\le z\)，该区间上的 \(\mu\) 平滑密度至多为二。将计数余项用于 \(r^2\)，含 \(R\) 处边项所得误差至多为 \(4\pi d R^2\)。故 \(r^2\) 的整个积分至多为 \(R^3\)，即 \(\|u_0\|_{L^2(\nu_2)}\le2\Delta R^{3/2}\)。

对 \(r>R\) 的余项只需在实现的采样节点插值。第 \(k\) 阶泛函经 \(k!/(in)^k\) 缩放后，其目标绝对值至多为
$$
 \Delta e^{-R/2} n^{-k}\,\mathbb E_{\nu_1}[r^{k+1}e^{r/2}]
 \le\Delta e^{-R/2}2^{n+2}.
$$
最后一步用严格截断矩估计 \(\mathbb E_{\nu_1}[r^j e^{r/2}]\le2^{j+2}j!\)，其中 \(1\le j\le n\)。具体将计数界用在 \(r^j e^{-r/2-r^2/(2z)}\) 上。除以 \(M\) 后的平滑分子至多为 \(2^{j+1}j![1+2(j+1)/(z\ell)]\)。将 Stieltjes 误差再除以 \(2^{j+1}j!\)，至多为
$$
 2\pi d\left[
 \frac{B(H)}{\ell}\left(1+\frac{2(j+1)}{z}\right)
 +\frac{2j+1+4(j+1)(j+2)/z}{z\ell}\right].
$$
结合 \(Z_1>0.99\) 得到倾斜矩估计，再用 \((k+1)!\le n^k\)。

用前述 Gram 特征值界在 \((0,n]\) 上求余项插值解 \(u_1\)。其范数至多为 \(2^{1287n}\sqrt n\,\Delta e^{-2048n}2^{n+2}\le\Delta\)。于是 \(\|u_0+u_1\|\le(2R^{3/2}+1)\Delta\le2^{20}n^{3/2}\Delta\)，落在系数预算内。重相位后的包络在所有实现采样点相同，载波平移又为整数周期，因此带符号读数及确定性的自适应决策完全相同。若 \(d\le z^{-\alpha}\)，对不超过适当固定倍数 \(z^{\min(\alpha,2/3)}\) 的正整数 \(n\)，三个条件最终均成立。

### 在带符号系数模型中实现插值

沿用载波混叠构造的正纵坐标插值空间。对 \(\gamma>H\) 写 \(w_\gamma=e^{-v\gamma^2/2}\)、\(r_\gamma=d(\gamma-H)\)，令 \(u=u_0+u_1\)。正纵坐标取 \(c_\gamma=(A_H/S_H)w_\gamma u(r_\gamma)\)，负纵坐标取 \(c_{-\gamma}=\overline{c_\gamma}\)。权重与重数的对称性给出
$$
\begin{aligned}
\sum_{|\gamma|>H}m_\gamma|c_\gamma|^2
 &=2\frac{A_H^2}{S_H^2}\sum_{\gamma>H}m_\gamma w_\gamma^2|u(r_\gamma)|^2\\
 &=\frac{A_H^2}{S_H}\int |u|^2\,d\nu_2 .
\end{aligned}
$$
这里 \(\nu_2\) 在正纵坐标的质量为 \(2m_\gamma w_\gamma^2/S_H\)。因此配对系数满足原有带符号预算及其常数。归一化带符号读数的改变量是 \(e^{izs}P(s)\) 的实投影，整体符号与原读数相同，其中 \(P(s)=\int u(r)e^{irs}\,d\nu_2(r)\)。在每个实数 \(s\) 处，负纵坐标贡献都是正纵坐标贡献的共轭，所以正侧复包络匹配即得到实际标量读数匹配。

先在无扰动截距 \(h_0=1/2\) 上运行自适应协议，取其实际使用的互异名义节点 \(x_j\)。设 \(h_1=h_0+\Delta\)、\(g=1\)、\(b=0\)、\(s_j=h_1+x_j\)。由 \(z\ge4096\)，两个截距均在许可范围。插值满足 \(P(s_j)=\phi(s_j-\Delta)-\phi(s_j)\)，其中 \(\phi\) 为原来的正侧包络。由于 \(e^{iz(s_j-\Delta)}=e^{izs_j}\)，这些节点上的两种复载波表达相同，实投影也相同。对采样顺序作归纳，即可重现节点与停止决策。所有采样使用同一组配对系数。

## 谱补偿前的素数窗尺度

记 \(G_v(t)=(2\pi v)^{-1/2}e^{-t^2/(2v)}\)。完整双侧测度在每个 \(\pm\log N\) 处具有质量 \(\Lambda(N)/\sqrt N\)，以高斯读取所得记作 \(P_v\)。在有限截断的临界窗口，未补偿读数在 \(|s|\le2.03\) 上一致满足
$$
 0\le\frac{P_v(ds)}{A_H}\le2\sqrt z\,e^{-2\cdot10^9 z}.
$$
这个界适用于扣除极点项、Gamma 项和保留零点谐波之前的素数幂读数。 [双侧素数窗的归一化与显式公式](ch03-s04-s04-prime-frequency-clock-filters.md)

令 \(t=ds\)、\(a=\log2-|t|\)。由 \(d\le10^{-5}\) 和 \(v=d^2/z\le10^{-13}\)，有 \(a^2/2>0.24\) 和 \(a/v>2\)。对 \(\log N\) 的任一符号，它到 \(t\) 的距离的平方至少为 \((a+\log(N/2))^2\)，故高斯指数因子至多为 \(e^{-a^2/(2v)}(2/N)^2\)。权重 \(\Lambda(N)/\sqrt N\) 至多为 \(\log N/\sqrt N\le2/e<1\)。用 \(\sum_{N\ge2}N^{-2}\le1\) 对两侧求和，得
$$
 P_v(t)\le8v^{-1/2}e^{-0.24/v}.
$$
严格零点尾的质量界给出 \(A_H=2Me^{-z/2}Z_1\)，其中 \(Z_1>0.99\)。由 \(d/\sqrt v=\sqrt z\) 及 \(M=\ell/(2\pi d)\)、\(\ell>16\)，将上界除以 \(A_H\) 得 \(2\sqrt z\,e^{z/2-0.24/v}\)。再用 \(z/2-0.24/v\le-2\cdot10^9 z\) 即得结论。

因此，若未补偿素数读数的加性误差预算至少为 \(2A_H\sqrt z\,e^{-2\cdot10^9 z}\)，两条路径在整个校准窗内都可能报告零。对补偿后的谱读数，显式公式将 \(D_H\) 写为 \(P_v\) 扣除极点与 Gamma 背景及保留零点谐波。测量哪一个量决定谱估计应采用哪一个误差预算。

## 共用系数扰动时的连续登记可辨识性

在有限截断范围内固定 \(H,v\)，取精确时刻、\(|b|\le0.01\)、\(0\le c\le1\) 及 \(0.99\le g\le1.01\)。允许整条记录共用一组有限带符号加权 \(\ell^2\) 范数的系数扰动 \(c_\gamma\)，负纵坐标取共轭。任一开区间上的完整带符号记录确定 \(g\)、\(h=b+gc\) 及每个互异纵坐标对应的系数。名义中心的相容范围仍是 \([0,1]\cap[(h-0.01)/g,(h+0.01)/g]\)。

由高斯衰减和 Cauchy–Schwarz，受扰记录局部一致绝对收敛为整函数。开区间上相同的记录因而在所有名义实时间相同。沿用前述方法，在越来越长的区间上乘 \(e^{-i\omega x}\) 取均值，确定每个频率系数 \(C(\omega)\)。有限加权范数和重数至少为一给出 \(c_\gamma\to0\)，故只有有限个正频系数会消失。对于充分大的正频率 \(\omega=dg\gamma\)，系数模长为 \(m_\gamma e^{-v\gamma^2/2}|1+c_\gamma|/A_H\)。由 \(m_\gamma\le N_+(\gamma)=O(\gamma\log\gamma)\)，
$$
 \lim_{\omega\to\infty,\ C(\omega)\ne0}
 \frac{-2\log|C(\omega)|}{\omega^2}
 =\frac{v}{d^2g^2}=\frac{1}{zg^2}.
$$
即使扰动消去了靠近截断点的一些频率，极限仍确定正增益。

若两份记录相同，固定已相等的增益后，傅里叶系数相等使得 \(e^{id\gamma(h-h')}=(1+c'_\gamma)/(1+c_\gamma)\to1\)，其中 \(\gamma\) 遍历充分大的正纵坐标。若 \(\tau=d(h-h')\ne0\)，取任意大的 \(U\) 使 \(\tau U\equiv\pi\bmod 2\pi\)。由前述显式零点计数，充分大的每个 \((U,U+2]\) 都含一个纵坐标。因 \(2|\tau|\le2.06\cdot10^{-5}\)，这些纵坐标处的相位一直在 \(-1\) 附近，与趋于一矛盾，故登记截距相同。相位及增益固定后，各傅里叶系数又确定 \(1+c_\gamma\)，包括消失频率处的零值。保持 \(h\) 不变并在容许范围内改变 \(b\)，即得名义中心区间。

### 连续记录的稳定性界

取 \(\Delta=2\pi/z\)，固定 \(\kappa>0\)，令 \(R=\min\{z,(\kappa/(2\Delta))^{2/3}\}\) 并假设 \(R\ge1\)。存在两份完整记录，均满足系数预算 \(\|c\|_{\ell^2(m)}\le\kappa A_H/\sqrt{S_H}\)，时刻精确，且 \(b=0\)、\(g=1\)。它们的截距相差 \(\Delta\)，但归一化实迹的一致差至多为
$$
 8\Delta e^{-R/2}.
$$
如果还允许一致加性幅度误差 \(4\Delta e^{-R/2}\)，以两份实迹的均值作为报告就得到相同的完整记录。

沿用有限碰撞证明的重相位扰动 \(u_0\)，只在 \(0<r\le R\) 上使用，其范数至多为 \(2\Delta R^{3/2}\le\kappa\)。一整周期平移保持载波相位，余下差值的绝对值至多为
$$
 \Delta\int_{r>R}r\,d\nu_1(r)
 \le\Delta e^{-R/2}\mathbb E_{\nu_1}[r e^{r/2}]
 \le8\Delta e^{-R/2}.
$$
倾斜一阶矩界在有限截断范围内一致成立。固定 \(\kappa\) 并取足够大的 \(z\) 时，\(R=(\kappa z/(4\pi))^{2/3}\)。因此即使拥有完整的连续记录，要稳定达到载波周期精度，幅度误差容限也可能需要随 \(z^{2/3}\) 指数缩小。

## 全实轴上的精确分离尺度

固定相对系数预算 \(\kappa_0,\kappa_1\ge0\)，令 \(K=\kappa_0+\kappa_1>0\)。在有限截断范围内取 \(z\to\infty\) 与 \(d\log(2+H)\to0\)。固定 \(b=0\)、\(g=1\)、\(\Delta=2\pi/z\)、\(h_0=1/2\)、\(h_1=h_0+\Delta\)。记 \(\epsilon_*\) 为这两个截距的归一化带符号记录在全实轴上的一致距离下确界，两份记录各自允许一组共用系数扰动，其预算为 \(\|c^{(i)}\|_{\ell^2(m)}\le\kappa_i A_H/\sqrt{S_H}\)。则
$$
 R_*=\left(\frac{6K^2}{\Delta^2}\right)^{1/3},
 \qquad
 \lim\frac{-\log\epsilon_*}{R_*}=1 .
$$
上界的构造也适用于任意有限观测窗。下界使用全实轴的观测。

### 消去一个频率区间的代价

沿用 \(r=d(\gamma-H)\)、测度 \(\mu\) 和质量 \(Z_p\)，令 \(d\nu_p=Z_p^{-1}e^{-pr-pr^2/(2z)}\,d\mu\)。在此极限中 \(Z_1\to1\)、\(Z_2\to1/2\)。将名义时间平移 \(h_1\)，写 \(s=x+h_1\)。因 \(z\Delta=2\pi\)，归一化带符号差值等于载波 \(e^{izs}\) 乘 \((w+v)d\nu_2\) 的变换后取负实部，其中
$$
 w(r)=\frac{Z_2}{Z_1}e^{r+r^2/(2z)}(e^{-ir\Delta}-1),
 \qquad
 v(r)=e^{-ir\Delta}u_0(r)-u_1(r).
$$
由带符号系数换算，包络 \(u_i\) 的 \(L^2(\nu_2)\) 范数至多为 \(\kappa_i\)，故 \(\|v\|\le K\)。反过来，按 \(\kappa_0/K\) 与 \(\kappa_1/K\) 分配，并在 \(u_0\) 中补入相位，即可将球内任意 \(v\) 写成上式。

当 \(R\) 是 \(R_*\) 的固定正倍数时，有 \(R\to\infty\)、\(R/z\to0\)、\(\Delta R\to0\)。对 \([0,1]\) 上任一固定连续可微函数 \(\chi\)，将 \(0<r\le R\) 上的 \(\mu\) 经 \(y=r/R\) 缩放并除以 \(R\)，其 \(\chi\) 积分趋于 \(\int_0^1\chi(y)\,dy\)。因为 \(r\) 坐标下的平滑密度为 \(1+\log(1+r/z)/\ell\)，而分部积分给出缩放前绝对误差上界 \((B(H)+R/z)(2\|\chi\|_\infty+\int_0^1|\chi'(y)|\,dy)/M\)。因此
$$
 \int_{(0,R]} |w(r)|^2\chi(r/R)\,d\nu_2(r)
 =\frac{\Delta^2R^3}{2}\left(\int_0^1 y^2\chi(y)\,dy+o(1)\right).
$$
这里高斯权在 \(|w|^2 d\nu_2\) 中精确抵消，且在 \(0<r\le R\) 内 \(|e^{-ir\Delta}-1|^2=(r\Delta)^2(1+o(1))\) 一致成立。

取 \(0<\eta<1\)、\(R=(1-\eta)R_*\) 及 \(v=-w\mathbf1_{(0,R]}\)。其范数趋于 \(K(1-\eta)^{3/2}\)，故在两份预算范围内。记录的一致差至多为 \(\Delta\int_{r>R}r\,d\nu_1(r)\le C\Delta(R+1)e^{-R}\)。平滑密度给出 \(r e^{-r}(1+r/(z\ell))\) 在 \(r>R\) 上的积分。计数余项分部积分用到导数界 \((1+r+r^2/z)e^{-r}\) 及 \(R\) 处的边项。由 \(B(H+r/d)\le B(H)+r/z\) 及 \(R\le z\)，该误差至多为 \(Cd(R+1)e^{-R}\)。归一化质量 \(Z_1\) 一直有正下界。

### 区分两份记录的 Fourier 试验

取 \(R=(1+\eta)R_*\)。选一个支集在 \((0,1)\) 内的固定光滑函数 \(\chi\)，满足 \(0\le\chi\le1\)，并在加权积分意义上充分接近一，使 \(3(1+\eta)^3\int_0^1 y^2\chi(y)^2\,dy>1\)。令 \(a(r)=w(r)\chi(r/R)\)。由范数公式，\(\|a\|\) 最终比 \(K\) 大一个固定正量。对任意容许差包络，
$$
 \operatorname{Re}\int(w+v)\overline a\,d\nu_2
 \ \ge\ \|a\|^2-K\|a\|.
$$
这用到 \(0\le\chi^2\le\chi\) 以及对 \(v\) 项的 Cauchy–Schwarz 界。

定义 \(Q(z+r)=\overline{a(r)}\) 于 \(0<r<R\)，其余处为零，并取其 Fourier 逆变换 \(L\)。按 \(\int L(s)e^{i\omega s}\,ds=Q(\omega)\) 的惯例，以 \(L\) 对实带符号差作积分得 \(-\tfrac12\int(w+v)\overline a\,d\nu_2\)。因 \(Q\) 的支集位于 \(z\) 之上，负频项不参与。所有谱系数绝对可和。直接积分及两次分部积分给出 \(\|L\|_1\le(\|Q\|_1+\|Q''\|_1)/\pi\)。在 \(Q\) 的支集上，\(w\) 的指数因子至多为 \(e^{R+R^2/(2z)}\)。因为 \(R/z\le1\)，前两阶导数也由常数倍控制。于是 \(\|L\|_1\le C_\chi R e^{R+R^2/(2z)}\)，且 \(R^2/z=o(R)\)。由积分所得标量的正下界，得 \(\epsilon_*\ge\exp(-(1+\eta)R_*+o(R_*))\)。构造又给出 \(\epsilon_*\le\exp(-(1-\eta)R_*+o(R_*))\)。令 \(\eta\) 趋于零，即得结论。

## 有限窗内具有相同的指数阶

沿用全实轴定理的两个截距、系数预算与 \(R_*\)。记 \(\epsilon_I\) 为名义观测窗 \([-1,1]\) 上一致距离的下确界。则
$$
 \liminf\frac{-\log\epsilon_I}{R_*}\ge1,\qquad
 \limsup\frac{-\log\epsilon_I}{R_*}\le\frac{9}{4\theta},
 \qquad
 \theta=\frac{\sqrt3}{3(\cosh(4\pi)+1/2)}>0 .
$$
特别地，固定 \(K>0\) 时，有限窗距离为 \(\exp[-\Theta(z^{2/3})]\)。第一个不等式来自将先前的全实轴构造限制到有限窗。

### 在固定带域内延拓

对一组容许记录，令 \(D(s)\) 为平移 \(h_1\) 后的带符号差，并在复数 \(\zeta\) 上令 \(F(\zeta)=e^{-iz\zeta}D(\zeta)\)。由高斯衰减，两者都是整函数。当 \(\zeta=t-iy\)、\(0\le y\le3/4\) 时，\(F\) 的正频项包络为 \((w+v)e^{yr}d\nu_2\)。其绝对积分至多为
$$
 2\int e^{3r/4}\,d\nu_1(r)
 +K\left(\int e^{3r/2}\,d\nu_2(r)\right)^{1/2}.
$$
负频项带有 \(e^{-(2z+r)y}\)，可用未倾斜的质量 \(\int d
u_1=\int d
u_2=1\) 及 Cauchy–Schwarz 不等式控制。两个倾斜质量均由严格计数界一致控制。倾斜后高斯权的线性衰减率分别为 \(1/4\) 与 \(1/2\)。平滑积分可用密度因子 \(1+r/(z\ell)\) 的指数积分估计。计数余项分部积分涉及相同衰减率和至多二次多项式。质量 \(Z_1,Z_2\) 有统一正下界。因此闭带域内 \(|F|\le C_K\)，其中 \(C_K\ge1\)。

若 \([-1,1]\) 上的观测距离为 \(\epsilon\)，则带域顶边在 \([h_1-1,h_1+1]\) 上满足 \(|F|\le\epsilon\)，该区间含 \([0,1]\)。在高为 \(3/4\) 的带域内，对次调和函数 \(\log|F|\) 应用调和测度形式的两常数定理，在零点处取极限。整个带域上的界控制其余边界。在深度 \(a=1/2\) 的横线上，\(|t|\le2\) 的点对应 \([0,1]\) 的调和测度至少为 \(\theta\)。具体地，取 \(B=3/4\)，顶边 Poisson 核为 \(\sin(\pi a/B)/(2B[\cosh(\pi(t-x)/B)-\cos(\pi a/B)])\)。在指定范围内 \(|t-x|\le3\)，对 \(0\le x\le1\) 积分即得下界。因此在 \(|t|\le2\) 时，\(|F(t-ia)|\le C_K^{1-\theta}\epsilon^\theta\)。若 \(\epsilon\ge C_K\)，所求下界直接成立。

### 集中在延拓窗内的检验

取 \(R=2R_*\)，并对实数 \(r\) 定义
$$
 \chi_R(r)=\frac1{\sqrt{2\pi R}}\int_0^R e^{-(r-u)^2/(2R)}\,du,\qquad
 q(r)=\frac{Z_2}{Z_1}(e^{ir\Delta}-1)e^{r/2+r^2/(2z)}\chi_R(r).
$$
\(\chi_R\) 在 \([0,1]\) 内取值，并在 \([R/4,3R/4]\) 上一致趋于一。对 \(r>0\) 令 \(A(r)=w(r)\chi_R(r)\)。由高斯权消去与严格计数界，\(\|A\|_{L^2(\nu_2)}^2\ge(13/4+o(1))K^2\)。其中仅中间子区间的贡献在相对误差 \(o(1)\) 下即为 \((\Delta^2R^3/2)\int_{1/4}^{3/4}y^2\,dy=(13/4)K^2\)。再由 \(\chi_R^2\le\chi_R\)，得到 \(\operatorname{Re}\int(w+v)\overline A\,d\nu_2\) 有固定正下界。

最终有 \(R<z\)，故在实轴两端，\(\chi_R\) 的高斯衰减压过 \(e^{r^2/(2z)}\)。因此 \(q\) 及其导数可积，且 \(A\in L^2(
u_2)\)。定义 \(L\) 使 \(\int L(t)e^{iut}\,dt=q(u)\)。对 \(F(t-ia)L(t)\) 积分时，负频项使用 \(q(-2z-r)\)，其贡献为 \(o(1)\)。这是因为当 \(u<0\) 时 \(\chi_R(u)\le\sqrt{R/(2\pi)}e^{-u^2/(2R)}\)。一旦 \(R<z\)，即有 \(|q(u)|\le C\sqrt R\)，再用因子 \(e^{-(2z+r)a}\) 即得估计。正频项恰为 \(-\tfrac12\int(w+v)\overline A\,d\nu_2\)，因为 \(r>0\) 时 \(q(r)e^{ar}=\overline A(r)\)。整个积分的绝对值故有统一正下界。

估计 \(L\) 时，对 \(\chi_R\) 中的每个高斯配方，再取 Fourier 逆变换。频率方差为 \(V=(1/R-1/z)^{-1}\)。对积分参数 \(u\in[0,R]\)，线性项系数 \(1/2+u/R\le3/2\)，故高斯前因子至多为 \(e^{9V/8}\)。乘子 \(e^{ir\Delta}-1\) 给出以 \(\Delta\) 和零为中心的两个核之差。由于 \(V/R\to1\)，逐点有
$$
 |L(t)|\le C R e^{9V/8}
 \left(e^{-V(t-\Delta)^2/2}+e^{-Vt^2/2}\right).
$$
由此 \(\|L\|_1\le C\sqrt R e^{9V/8}\)，且 \(\int_{|t|>2}|L(t)|\,dt=o(1)\)。后者用到足够大的 \(z\) 下，\([-2,2]\) 外 \(|t-\Delta|\ge7/4\)，而 \(49/32>9/8\)。结合延拓区间内的 \(F\) 界与其余带域的一致界，区分积分的绝对值至多为 \(C_K^{1-\theta}\epsilon^\theta\|L\|_1+o(1)\)。正下界推出 \(-\log\epsilon\le(9/(4\theta)+o(1))R_*\)，对所有容许对一致成立，故得有限窗结论。

### 幅度误差预算的推论

全实轴与有限窗的论证适用于任意满足 \(\Delta=2\pi j/z\to0\) 的正整数 \(j\) 序列。证明所用的 \(R_*\to\infty\)、\(R_*/z\to0\) 与 \(R_*\Delta\to0\) 仍成立。

设归一化实迹还允许一致加性幅度误差 \(E\to0\)，且 \(\log(1/E)=o(z^{2/3})\)。取不超过 \(K(\log(1/E))^{-3/2}\) 的最大载波周期整数倍为 \(\Delta\)。给定假设使取整误差可略，故 \(R_*\sim6^{1/3}\log(1/E)\)。全实轴构造给出一对实迹，距离为 \(o(E)\)，截距距离渐近于 \(K(\log(1/E))^{-3/2}\)。以两份实迹的均值报告即可在允许误差内得到相同观测。因此最坏截距误差至少为 \((1/2+o(1))K(\log(1/E))^{-3/2}\)。反过来，在 \(\Delta\to0\) 的载波周期平移族中，如果两份实迹距离至多为 \(2E\)，有限窗下界迫使 \(\Delta=O(K(\log(1/E))^{-3/2})\)。

### 更小的有限窗指数常数

同一论证将 \(-\log\epsilon_I/R_*\) 的上极限压到
$$
 \Omega_0^{-1},\qquad
 \Omega_0=\frac12\left(\tanh\frac{\pi}{4}+\tanh\frac{3\pi}{4}\right).
$$
特别地 \(\Omega_0^{-1}<1.23\)。这适用于同一对参考截距和上面的小载波周期平移。

固定 \(0<\beta<1/16\)，取带高 \(B=1-\beta^2\)、横线深度 \(a=1-\beta\) 与延拓半径 \(L=\sqrt\beta\)。倾斜权的线性衰减率 \(1-B,2(1-B)\) 仍为正，故对固定 \(\beta\) 的解析带域界一致成立。充分大的 \(z\) 下，顶边观测区间含 \([-1/2+\sqrt\beta,3/2-\sqrt\beta]\)。记 \(\theta_\beta\) 为深度 \(a\) 处所有 \(|t|\le L\) 的点对该区间的最小调和测度。在带域 Poisson 核中，\(\sin(\pi a/B)/\beta\to\pi\)，且 \(\cos(\pi a/B)\to-1\)。核除以 \(\beta\) 后在所需有界坐标内一致趋于 \(\pi/[2(\cosh(\pi x)+1)]\)。在极限区间积分即得 \(\theta_\beta/\beta\to\Omega_0\)。

任取固定 \(\eta>0\)，现在取 \(R=(1+\eta)R_*\)，并在平滑截断 \(\chi_R\) 中用方差 \(4R\) 的高斯。先在 \([0,R]\) 的任一内部子区间估计连续范数下界，再扩到整个 \([0,R]\)，得到 \(\liminf\|w\chi_R\|\ge K(1+\eta)^{3/2}>K\)。乘子 \(q\) 的线性项 \(r/2\) 改为 \(\beta r\)。每个高斯取 \(\sigma^2=4R\)、\(V=(1/\sigma^2-1/z)^{-1}\)，则前因子的精确对数为
$$
 \frac V2\left(\beta+\frac{u}{\sigma^2}\right)^2-\frac{u^2}{2\sigma^2},
 \qquad 0\le u\le R .
$$
它随 \(u\) 递增。由 \(V/\sigma^2\to1\)，最大值为 \((\beta+2\beta^2+o(1))R\)。故 Fourier 核的 \(L^1\) 范数至多为 \(\exp[(\beta+2\beta^2+o(1))R]\)。在 \([-L,L]\) 外，以 \(0,\Delta\) 为中心的两个高斯再给出指数 \(-(2\beta+o(1))R\)。由于 \(\beta+2\beta^2<2\beta\)，外部积分趋于零。又因为 \(4R<z\) 及深度 \(a\) 的指数阻尼，负频项仍为 \(o(1)\)。

用这个带域进行区分积分，得到
$$
 \limsup\frac{-\log\epsilon_I}{R_*}
 \le (1+\eta)\frac{\beta+2\beta^2}{\theta_\beta}.
$$
先对有限截断序列取极限，再令 \(\eta,\beta\) 趋于零，即得所述常数。

### 线性次数的固定读数保留两假设的分离尺度

对本节相差载波周期的两个假设，令 \(J=\lceil4z\rceil\)、\(N=8J\)，在 \(x_j=\cos(\pi j/N)\)、\(0\le j\le N\) 处采样。当 \(z\) 充分大时，即使每份记录各受一组容许的共享系数扰动，两种无幅度噪声的采样向量仍相距至少 \(\tfrac12e^{-1.23R_*}\)。所以若单次加性幅度误差严格低于 \(\tfrac14e^{-1.23R_*}\)，同一份观测无法同时符合两种解释。

对名义区间内任意两条容许实迹，包括增益不同的情形，其差值 \(f\) 都有如下范数估计。对围绕 \([-1,1]\) 的半径 \(3/2\) 的 Bernstein 椭圆，\(x\) 的虚部绝对值至多为 \(5/12\)。由 \(g\le1.01\)，\(h+gx\) 的虚部绝对值至多为 \(1/2\)。用倾斜 \(1/2\) 的高斯尾估计及 Cauchy–Schwarz，得 \(|f(x)|\le C_K e^{z/2}\)，其中 \(C_K\) 对容许扰动和登记参数一致。将 Chebyshev 展开截到 \(J\) 阶得到 \(P\)，则
$$
 \|f-P\|_\infty\le4C_Ke^{z/2}(3/2)^{-J}\le4C_Ke^{-z}.
$$
第一式来自对椭圆上的 \(f((w+w^{-1})/2)\) 使用 Cauchy 系数界，后一式用到 \(4\log(3/2)>3/2\)。

三角多项式 \(P(\cos\theta)\) 的阶数至多为 \(J\)。Bernstein 不等式给出的导数界为 \(J\|P\|_\infty\)。\([0,\pi]\) 中每一点距最近的采样角至多为 \(\pi/(2N)\)，故 \(\max_j|P(x_j)|\ge(1-\pi/16)\|P\|_\infty\)，从而
$$
 \max_j|f(x_j)|\ge\tfrac34\|f\|_{\infty,[-1,1]}-8C_Ke^{-z}.
$$
对相差载波周期的两个假设，充分大时已有 \(\|f\|_\infty\ge e^{-1.23R_*}\)。由于 \(R_*=O(z^{2/3})\)，多项式近似误差在此尺度上可略，因而得到所述采样分离与误差预算。

## 增益未知时的有效有限网格证书

在有限截断范围内固定 \(H,v\) 及共享相对系数预算 \(\kappa\)。假设严格截断的归属、有限个零点纵坐标的包围界和重数均可核验，因而能够带严格余项计算高斯和。下述方法对任意指定的正截距精度都会终止，允许 \(0.99\le g\le1.01\)。它返回的网格大小取决于固定的谱输入。

将参数 \(p=(h,g)\) 的归一化带符号记录写为 \(f_p+L_gu\)。其中 \(f_p\) 为未扰实迹，\(L_g\) 作用于带权共轭配对的实 Hilbert 空间，且 \(\|u\|\le\kappa\)。用等距变换将截距相位吸收入 \(u\)。在有限网格 \(X=(x_1,\ldots,x_N)\) 上，行协方差 \(G_g=L_gL_g^*\) 的元素为
$$
 (G_g)_{ij}=\frac1{S_H}\sum_{|\gamma|>H}m_\gamma e^{-v\gamma^2}
 \cos\!\big(dg\gamma(x_i-x_j)\big).
$$
对另一参数 \(q=(h',g')\)，令 \(a=(f_p-f_q)|_X\)，\(B(u,w)=(L_gu-L_{g'}w)|_X\)。则
$$
 Q_X(p,q)=a^\mathsf T(2I+G_g+G_{g'})^{-1}a
 =\min_{u,w}\left(\|u\|^2+\|w\|^2+\tfrac12\|a-B(u,w)\|^2\right).
$$
配方得极小点 \(B^*(2I+BB^*)^{-1}a\)。所以每次加性误差至多为 \(\sigma\) 时，两个参数若能给出同一报告，必有 \(Q_X\le2\kappa^2+2N\sigma^2\)。

对目标截距直径 \(\eta>0\)，使用 \([-1,1]\) 中嵌套的二分网格 \(X_r\)。当 \(|h-h'|\ge\eta/2\) 时，\(Q_{X_r}(p,q)\) 递增到无穷。否则，有界的极小值给出极小系数对的弱极限。逐个有限网格取极限，可知其残差在全部互异二分节点上的平方和有界。残差连续，若在某区间非零就会违反这个界。于是连续记录在截距不同下相等，与前述可辨识性矛盾。参数对集合紧，而连续函数的超水平集嵌套且覆盖该集合，故上述发散是一致的。

为作有限搜索，给 \(B_1=(d/A_H)\sum m_\gamma|\gamma|e^{-v\gamma^2/2}\) 与 \(B_2=(d/\sqrt{S_H})(\sum m_\gamma\gamma^2e^{-v\gamma^2})^{1/2}\) 作严格上界。它们分别控制 \([-1,1]\) 内 \(f_p\) 的坐标导数和 \(L_g\) 单行的增益导数。取 \(C\ge1+B_1+B_2\)。若 \(p,q\) 的四个坐标各改动至多 \(\delta\)，则 \(\sqrt{Q_X}\) 的变化至多 \(4NC\delta\)。证明可将一边的极小点代入另一边的变分式，再交换两边。每个极小系数对的范数至多为 \(2\sqrt N\)，数据差变化至多 \(4\sqrt N B_1\delta\)，行映射的算子范数变化至多 \(\sqrt{2N}B_2\delta\)。

在第 \(r\) 层取坐标覆盖半径 \(\delta_r=2^{-3r}/(1+C)\) 的有限参数网格。对网格中满足 \(|h-h'|\ge\eta-2\delta_r\) 的参数对，以 \(2^{-r}\) 的精度求 \(\sqrt{Q_{X_r}}\) 最小值的严格下界 \(m_r\)。当 \(m_r-4N_rC\delta_r>\sqrt2\kappa\) 即停止。一致发散保证终止，严格余量结合 \(Q_X\) 的界给出允许的幅度误差。精确时刻下，相容截距组成非空紧集，直径小于 \(\eta\)。其区间中点误差小于 \(\eta/2\)，数值上可用正则化残差 \((y-f_p)^\mathsf T(I+G_g)^{-1}(y-f_p)\) 和带严格数值界的参数盒包住这个区间。由此得到以所述可核验谱输入为条件的有限证书。

## 用对数次数的带符号读数恢复增益

沿用 \(z\ge1000\) 的有限截断范围，取范数至多为 \(0.01\) 的共享相对系数扰动，且登记参数满足 \(h=b+gc\in[-0.01,1.02]\)、\(g\in[0.99,1.01]\)。每次读数所用缩放自变量可有至多 \(1/[500(z+1)]\) 的误差，归一化带符号幅度可有至多 \(0.001\) 的加性误差。在名义区间 \([-1,1]\) 内选一组固定的 \(O(\log z)\) 个带符号标量读数，所得增益估计误差小于 \(0.081/z\)。在上述幅度误差下，确定性规则达到此精度所需读数也有同阶下界。即使得到允许时标误差的完整记录，最坏增益误差也至少为 \(1/[500(z+1)]\)。

对任一名义中心 \(x\)，若 \(x\pm\pi/(2z)\) 均在区间内，取前证三点复统计量 \(Q=-y_0+i(y_+-y_-)/2\)。中心自变量 \(s=h+gx\) 处，受共同系数扰动的包络 \(A\) 满足 \(|A|\le1.01\)、\(|A'|<1.01\)，且 \(|A(s)-(1-is)^{-1}|\le0.01+2\epsilon/(1-\epsilon)\)。此处 \(|s|\le2.03\)。\(Q\) 与 \(e^{izs}A(s)\) 的距离沿用前证的正交读数界，去除包络模型项，再为加性幅度误差加上 \(\sqrt2\cdot0.001\)。区间复算给出相对于 \(e^{izs}A(s)\) 的角度误差小于 \(0.015\) 弧度。相对于 \((1-is)^{-1}\)，包络模型造成的相位误差小于 \(0.03\) 弧度。因此每组三点给出 \(zs+\arctan s\) 模 \(2\pi\) 的相位，误差小于 \(0.045\) 弧度。另在 \(x=0.34\) 取三点，用前证估计截距 \(\widehat h\)。加性误差至多将先前的截距界增加 \(\sqrt2\cdot0.001/0.28053\)，截入容许区间后仍有 \(|\widehat h-h|<0.07\)。

取 \(T=1-2/z\)，固定基准中心 \(x_a=-T\)。基线长度 \(\ell\) 从 \(1/z\) 开始逐次加倍，末次截到 \(2T\)。每条基线在 \(x_b=x_a+\ell\) 取一组三点，并复用基准三点。所有名义偏移均在 \([-1,1]\) 内。\(Q(x_b)\overline{Q(x_a)}\) 的辐角模 \(2\pi\) 后，与下式相差至多 \(0.16\) 弧度。
$$
 \Phi_\ell(g)=zg\ell+\arctan(\widehat h+gx_b)-\arctan(\widehat h+gx_a).
$$
两个角度误差合计至多 \(0.09\)，两个反正切之差对 \(h\) 的导数绝对值至多为一。对 \(g\) 求导时，反正切部分等于 \(x/(1+(\widehat h+gx)^2)\) 在两个中心的差。写 \(s=\widehat h+gx\)，这个表达式对 \(x\) 的导数为 \((1+s^2)^{-1}-2gx\,s/(1+s^2)^2\)。由 \(|gx|\le1.01\)，其绝对值至多为 \(1+1.01\cdot3\sqrt3/8<2\)。故 \((z-2)\ell\le\Phi_\ell'(g)\le(z+2)\ell\)。

对首条基线，取距 \(\Phi_\ell(1)\) 最近的观测相位提升。正确的提升与预测相距至多 \(0.16+(z+2)\ell\cdot0.01<\pi\)。对任一基线，将提升后的读数截入 \(\Phi_\ell\) 在 \([0.99,1.01]\) 上的值域并反解，所得增益估计的误差至多为 \(0.16/((z-2)\ell)\)。用它预测下一条基线的相位。由于长度至多加倍，正确提升与新的预测相距至多为 \(0.16[1+2(z+2)/(z-2)]<\pi\)。归纳可知每步选取都正确，最终误差至多为 \(0.16/[2T(z-2)]<0.081/z\)。

为证明读数次数下界，固定 \(h=1/2\)，令系数与时标误差均为零。未扰补偿读数落在 \([-1,1]\)，容许的加性误差可把每次读数舍入到最近的 \(0.002\) 的整数倍，故每次至多有 1001 种答案。允许区间内可选 \(\lfloor z/10\rfloor+1\) 个间隔为 \(0.2/z\) 的增益。最坏误差小于 \(0.081/z\) 的确定性规则必须给这些增益不同的舍入记录。即使允许提前终止，\(n\) 次读数也至多产生 \(1002^n\) 种记录，遂得对数下界。

对时标误差造成的歧义，设 \(\tau=1/[500(z+1)]\)。在同一 \(h=1/2\) 处取增益 \(1+\tau\) 与 \(1-\tau\)，每次读数处的时标误差分别取 \(-\tau x\) 与 \(+\tau x\)。两份记录在每个名义坐标都读取同一自变量 \(h+x\)，且两边的系数与幅度扰动均可取零。因此最坏增益误差至少为 \(\tau\)。
