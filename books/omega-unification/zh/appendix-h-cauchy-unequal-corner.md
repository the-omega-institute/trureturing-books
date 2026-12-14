# 不等长 Cauchy 角块的迹范数 {#sec-ou-cauchy-unequal-corner}

有限窗中的一个实际格边将参考态的压缩区间分成两个相邻区间。用距格边的距离作坐标，跨边块的核只依赖于这两个距离之和。本节沿用二阶 Cauchy 对照的全迹范数约定。 [精确模型与 Bloch 纤维](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

设 $a>0$、$L,R\in[0,\infty]$，且 $m=\min(L,R)<\infty$。记 $M=\max(L,R)$，以 $H_b$ 表示复 Lebesgue 空间 $L^2(0,b)$，其中 $H_0=\{0\}$，$b=\infty$ 时取开半直线 $(0,\infty)$。算子 $C_{a,L,R}\colon H_R\to H_L$ 的核为

$$
K_a(u,v)=\frac{1}{a-i(u+v)},\qquad 0<u<L,\quad 0<v<R.
$$

在全线空间上，可对输入作限制并对输出作零延拓。延拓的核在开矩形外为零，有限端点是 Lebesgue 零测集。这一实现保持所有非零奇异值。内积对第二个变量线性，$\|\cdot\|_1$ 为奇异值之和，即全迹范数。对数均为自然对数。

## 可测长边的尾部估计 {#sec-ou-cauchy-tail}

当输入侧延伸到半直线时，可用同一个估计控制从任意有限位置开始的尾部。

::: {.lemma #lem-ou-cauchy-corner-tail lean="D5/S3/Analytic/Fourier/CauchyCornerTail.cauchy_corner_tail_trace" title="可测 Cauchy 尾部的迹范数上界"}

设 $a>0$、$m,N\ge0$，且 $J\subset(N,\infty)$ 为可测集。在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $T$ 为核

$$
\mathbf 1_{(0,m)}(u)\,\mathbf 1_J(v)\,\frac1{a-i(u+v)}
$$

给出的积分算子。该核在 $\mathbb R^2$ 上平方可积，算子 $T$ 为迹类，并且

$$
\|T\|_1\le \sqrt{\pi}\sqrt{\frac{m}{a+N}}.
$$

:::

::: {.proof #pf-ou-cauchy-corner-tail}

把 Laplace 参数旋转 $\pi/4$，再用一对互为倒数的权重 $w^{-1/4}$、$w^{1/4}$ 分配正时间变量。两个因子的平方积分均有限。较长一侧的积分可以取到整个 $(N,\infty)$，所以 Hilbert–Schmidt 乘积界只依赖于 $a$、阈值 $N$ 和短边长度 $m$。完整证明由 Lean 内核检查。

:::

当输入从正阈值开始时，同一尾部算子在正则化参数经过零时仍为迹类。

::: {.lemma #lem-ou-cauchy-tail-regularizer-trace-norm lean="D5/S3/Analytic/Fourier/CauchyCornerTailContinuity.cauchy_corner_tail_regularizer_trace_norm" title="Cauchy 尾部对正则化参数的迹范数连续性"}

设 $m\ge0$、$N>0$，且 $a,c\in\mathbb R$。对 $r\in\{a,c\}$，令 $D_r$ 为复 Lebesgue 空间 $L^2(\mathbb R)$ 上的积分算子，其核在 $(0,m)\times(N,\infty)$ 上为 $(r-i(u+v))^{-1}$，在其余位置为零。两个核均平方可积，两个算子均为迹类。其差也是迹类，且满足

$$
\|D_a-D_c\|_1\le \frac{|a-c|}{2N}\sqrt{\frac{2m}{N+2m}}.
$$

:::

::: {.proof #pf-ou-cauchy-tail-regularizer-trace-norm}

在两个核的支撑集上，都有 $|(r-i(u+v))^{-1}|\le v^{-1}$，由此得到平方可积性。对算子之差，把正时间 $t$ 的 Laplace 被积函数写成两个特征 $\sqrt t\,e^{-(N/2+u)t}$、$\sqrt t\,e^{-(v-N/2)t}$ 与乘子 $i(e^{-iat}-e^{-ict})/t$ 的乘积。由单位圆上的弦长界，乘子的模不超过 $|a-c|$。未乘此乘子的两个特征的 Hilbert–Schmidt 范数平方分别为 $m/[N(N+2m)]$ 和 $1/(2N)$。乘积估计给出所述迹范数界。由可测尾部估计，$D_1$ 是迹类。再与 $D_1$ 比较，便知两个原算子均为迹类。完整证明由 Lean 内核检查。

:::

正则化参数为零时，迹范数的精确值只取决于比值 $m/N$。

::: {.lemma #lem-ou-cauchy-tail-zero-trace-norm lean="D5/S3/Analytic/Fourier/CauchyCornerTailZero.cauchy_corner_tail_zero_trace_norm" title="Cauchy 尾部在零正则化时的精确迹范数"}

设 $m\ge0$、$N>0$。令 $D_0$ 为复 Lebesgue 空间 $L^2(\mathbb R)$ 上的积分算子，其核在 $(0,m)\times(N,\infty)$ 上为 $i/(u+v)$，在其余位置为零。该核平方可积，$D_0$ 为迹类，且
$$
\|D_0\|_1=\log\!\left(\sqrt{1+m/N}+\sqrt{m/N}\right)=\operatorname{arsinh}\sqrt{m/N}.
$$

:::

::: {.proof #pf-ou-cauchy-tail-zero-trace-norm}

当 $m>0$ 时，令 $h=\sqrt{m(m+N)}$、$k=h-m$、$b=(h+m)/(h-m)$。代换 $r=2h/(u+k)-1$ 与 $s=2h/(v-k)+1$ 把两侧的支撑区间分别变为 $(1,b)$。对 $t>0$，用相应的雅可比平方根为拉普拉斯特征 $e^{-rt}$ 和 $e^{-st}$ 加权。所得特征算子 $F$、$G$ 满足 $D_0=iF^*G$。代换表明，时间变量上的两个 Gram 算子相等，即 $FF^*=GG^*$。因此 $(F^*G)^*(F^*G)=(G^*G)^2$，从而 $|D_0|=G^*G$。对输入特征的模平方先沿 $t$ 积分，再沿 $s$ 积分，得到 $\operatorname{tr}(G^*G)=\int_1^b(2s)^{-1}\,ds=\tfrac12\log b$。由 $b=(\sqrt{1+m/N}+\sqrt{m/N})^2$ 即得公式。当 $m=0$ 时，输出区间为空，迹范数为零。 完整证明由 Lean 内核检查。

:::

同一个尾算子的 Hilbert–Schmidt 范数平方给出了带符号频移之间的精确比较。

::: {.lemma #lem-ou-cauchy-tail-first-squared-moment lean="D5/S3/Analytic/Fourier/CauchyCornerTailMoment.cauchy_corner_tail_first_squared_moment" title="Cauchy 尾的第一平方谱矩"}

设 $m\ge0$，$N>0$，$a\in\mathbb R$。在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $D_a$ 的核在 $(0,m)\times(N,\infty)$ 上为 $1/(a-i(u+v))$，在矩形外延拓为零。对每个 $a$，该核都平方可积，Gram 算子 $D_a^*D_a$ 属于迹类。记 $E(a)=\operatorname{Re}\operatorname{tr}(D_a^*D_a)$，则
$$
E(a)=\int_0^m\!\int_N^\infty\frac{dv\,du}{(u+v)^2+a^2}, \qquad E(0)=\log(1+m/N).
$$
对任意 $a,c\in\mathbb R$，成立
$$
E(c)<E(a)\ \Longleftrightarrow\ m>0\ \text{且}\ |a|<|c|, \qquad E(c)=E(a)\ \Longleftrightarrow\ m=0\ \text{或}\ |a|=|c|.
$$
对每个带符号频移，扣除二次项后的余项满足
$$
0\le E(a)-E(0)+\frac{a^2}{6}\bigl[N^{-2}-(N+m)^{-2}\bigr] \le\frac{|a|^4}{20}\bigl[N^{-4}-(N+m)^{-4}\bigr].
$$

:::

::: {.proof #pf-ou-cauchy-tail-first-squared-moment}

Gram 算子的迹等于核的模平方积分。被积函数只通过 $a^2$ 依赖于频移。若 $|a|<|c|$，则矩形上对应于 $a$ 的被积函数严格较大。当 $m>0$ 时矩形的测度为正。当 $m=0$ 时，每个频移下的积分都是零。

记 $h=u+v$。利用标量恒等式
$$
\frac1{h^2+a^2}=\frac1{h^2}-\frac{a^2}{h^4} +\frac{a^4}{h^4(h^2+a^2)}
$$
可将末项夹在 $0$ 与 $|a|^4/h^6$ 之间。对 $h^{-2}$、$h^{-4}$、$h^{-6}$ 先关于 $v$ 积分，再关于 $u$ 积分，即得到对数和两个端点差。完整证明由 Lean 内核检查。

:::

对非零的实平移 $a$，令 $b=|a|$。在循环迹积分中，每条边把两个相邻的输出坐标与同一个输入坐标配对。由 $a-i(u+v)=-i(u+v+ia)$，每条边的两个因子中的常数相位相消。沿边相加得到循环乘积的一支实值相位 $-\operatorname{sgn}(a)\Theta$，其中 $\Theta$ 如下定义。单条边的相位差的绝对值会随输入远离截点而减小。沿整个循环相加后，上升边与下降边的数量决定了可达到的相位范围。

::: {.lemma #lem-ou-cauchy-tail-cycle-phase-range lean="D5/S3/Analytic/Fourier/CauchyCornerTailPhase.cauchy_corner_tail_phase_range" title="半线 Cauchy 尾的精确循环相位范围"}

设 $m,N,b>0$，且 $k\ge2$ 为整数。对 $1\le i\le k$，取 $0<u_i<m$ 和 $v_i>N$，并令 $u_{k+1}=u_1$。记
$$
\Theta(u,v)=\sum_{i=1}^k\left[
\arctan\frac{b}{u_i+v_i}-\arctan\frac{b}{u_{i+1}+v_i}
\right],
\qquad
q=\left\lfloor\frac{k}{2}\right\rfloor,\qquad
R=\arctan\frac{b}{N}-\arctan\frac{b}{N+m}.
$$
当这些坐标在上述开区间中变化时，$\Theta$ 的值域恰为 $(-qR,qR)$。

:::

::: {.proof #pf-ou-cauchy-tail-cycle-phase-range}

先把每条边的输入设为 $N$。此时相位差沿循环相消，正项与负项的绝对值总和相等。每条边的参考相位差的绝对值至多为 $R$。正负两类中较少的一类至多有 $q$ 条边。换回实际输入 $v_i>N$ 后，非零的边相位差保留符号，绝对值严格缩小。因此相位和位于开区间内。

让输出在两个靠近 $0$ 和 $m$ 的水平之间交替，将 $q$ 条不跨循环末端的上升边赋予接近 $N$ 的输入，其余边赋予趋于无穷的输入。这样便逼近 $qR$，交换两组输入可逼近 $-qR$。奇数阶多出一条两端输出坐标相等的边。对开区间内任给的相位，取两个足够接近端点的内部配置，使它们的相位分居目标值两侧。逐坐标线性插值后，介值定理给出所求相位。完整证明由 Lean 内核检查。

:::

在虚平移下，交错乘积的两个延拓 Cauchy 因子给出一个实核。设 $N>0$，取 $a=i(N-\delta)$，其中 $0\le\delta\le N$，并写成 $v=N+w$。两个分母分别为 $u+w+\delta$ 和 $2N+x+w-\delta$。下面的分解给出这个核的有限子式怎样随坐标次序变号。

::: {.lemma #lem-ou-cauchy-tail-ordered-minors lean="D5/S3/Analytic/Fourier/CauchyCornerTailOrderedMinors.cauchy_corner_tail_minor_factorization" title="Cauchy 尾子式的符号分解"}

设 $k\ge0$，$A,C$ 是两组长为 $k$ 的正实数，记 $V(Y)=\prod_{i<j}(Y_j-Y_i)$。则
$$
\det\!\left[\int_0^\infty \frac{dw}{(A_i+w)(C_j+w)}\right]_{i,j=1}^{k} = V(A)V(C)\,J(A,C),\qquad J(A,C)>0,
$$
其中
$$
J(A,C)=\frac1{k!}\int_{(0,\infty)^k}\frac{V(W)^2}{\displaystyle\prod_{i,j=1}^{k}(A_i+W_j)(C_i+W_j)}\,dW .
$$

:::

::: {.proof #pf-ou-cauchy-tail-ordered-minors}

把两个有限 Cauchy 行列式展开后逐项积分，所得等于左边行列式的 $k!$ 倍。有限 Cauchy 行列式公式给出两个外部差乘积和 $V(W)^2$。在 $2i-1<W_i<2i$ 的长方体内，$W$ 的坐标两两不同，因此正分母下的被积函数严格为正。完整证明由 Lean 内核检查。

:::

子式的符号因此等于 $V(A)V(C)$ 的符号。若任一坐标组含有重复值，子式为零。若输出和输入坐标 $U,X$ 各自严格递增且位于 $(0,m)$，取 $A_i=U_i+\delta$、$C_i=2N+X_i-\delta$，得到严格正子式。这个结论也覆盖 $\delta=0$ 和 $\delta=N$。

### 有序子式的对数曲率 {#sec-ou-cauchy-tail-minor-curvature}

把平移参数写成 $a=ib$，并让 $b$ 在整个闭区间 $[-N,N]$ 上变化。固定 $N,m>0$ 和整数 $k\ge1$，记 $\Omega_k(m)=\{0<u_1<\cdots<u_k<m\}$。对 $U,X\in\Omega_k(m)$，设

$$
K_b(U,X)=\det\!\left[\int_0^\infty\frac{dw}{(N-b+U_i+w)(N+b+X_j+w)}\right]_{i,j=1}^k,\qquad L_{U,X}(b)=\log K_b(U,X).
$$

子式的符号分解给出 $K_b(U,X)>0$。每组固定坐标在 $b=\pm N$ 处仍有正的分母偏移，因此端点的导数取实参数的普通导数。令 $C_k=k^2(3k^2-1)/((4k^2-1)(N+m)^2)$。

::: {.theorem #thm-ou-cauchy-compound-sharp-curvature lean="D5/S3/Analytic/Fourier/CauchyCompoundSharpness.continuedCauchyCompound_curvature_sInf" title="对数曲率的精确下确界"}

在 $b\in[-N,N]$ 和 $U,X\in\Omega_k(m)$ 上，$L_{U,X}''(b)$ 的下确界为 $C_k$。

:::

::: {.theorem #thm-ou-cauchy-tail-minor-curvature-sequences lean="D5/S3/Analytic/Fourier/CauchyCompoundSharpness.continuedCauchyCompound_minimizing_iff" title="趋近曲率下确界的序列"}

若每个 $b_n\in[-N,N]$ 且 $U_n,X_n\in\Omega_k(m)$，则 $L_{U_n,X_n}''(b_n)\to C_k$ 当且仅当 $b_n\to0$，且两组坐标都逐坐标趋于 $m$。

:::

在紧化积分的加权分布下，曲率等于倒数因子乘积的对数对 $b$ 的二阶导数的均值，加上同一分布下该对数的一阶导数的方差。正的四阶矩控制偏移的平方和，迫使逼近下确界的坐标合拢。取两组相同的严格递增坐标，让它们在零平移时从下方趋于 $m$，就能逼近该下确界。

::: {.theorem #thm-ou-cauchy-tail-minor-chord-modulus lean="D5/S3/Analytic/Fourier/CauchyCompoundSharpness.continuedCauchyCompound_chordModulus_isGreatest" title="闭区间上的最佳共同凸性常数"}

使每对 $U,X\in\Omega_k(m)$ 的函数 $b\mapsto L_{U,X}(b)-Cb^2/2$ 在 $[-N,N]$ 上凸的最大实数 $C$ 是 $C_k$。

:::

::: {.theorem #thm-ou-cauchy-leading-spectral-products lean="D5/S3/Analytic/Fourier/CauchyCompound/LeadingSpectrum.continuedCauchyCompoundOp_leadingEigenvalueProducts" title="领先特征值乘积及其严格对数凸性"}

固定 $N,m>0$ 并取 $b\in[-N,N]$。记 $A_b$ 为复空间 $L^2(0,m)$ 上的积分算子，其标量核是 $K_b$ 的行列式中的积分。对 $k\ge1$，记 $T_{b,k}$ 为带 Lebesgue 测度的复空间 $L^2(\Omega_k(m))$ 上以 $K_b$ 为核的算子。零阶的有序区域 $\Omega_0(m)$ 只有空元组，赋予它单位质量，空行列式为 $1$，因此 $T_{b,0}$ 为恒等算子。$A_b$ 有严格递减的正特征值 $\lambda_0(b),\lambda_1(b),\ldots$。去掉前 $n$ 个这样的值后，其余谱值的模至多为 $\lambda_n(b)$。对每个 $k\ge0$，$T_{b,k}$ 的谱半径是 $\Lambda_k(b)=\prod_{j<k}\lambda_j(b)$，其中空乘积 $\Lambda_0(b)=1$。对每个 $k\ge1$，函数 $b\mapsto\log\Lambda_k(b)-C_kb^2/2$ 在 $[-N,N]$ 上严格凸。

:::

同一曲率下界也控制领先特征值的乘积。证明用乘积空间的反对称子空间识别行列式算子，再依次分离领先标量特征直线。正的左、右特征函数把核不等式传给谱半径。

令输出与输入坐标相同，再让平移参数趋近上端点。记 $d=2N$ 和 $\delta=N-b$。标量核沿对角线的积分可以直接求出有限部分。

::: {.theorem #thm-ou-cauchy-endpoint-operator-trace lean="D5/S3/Analytic/Fourier/CauchyEndpointTrace.window_operator_trace" title="连续 Cauchy 窗算子的迹"}

设 $N,m>0$、$b\in[-N,N]$。将标量核 $K_b(u,x)=\int_0^\infty dw/[(N-b+u+w)(N+b+x+w)]$ 在 $(0,m)^2$ 外延拓为零。复 Lebesgue 空间 $L^2(\mathbb R)$ 上的对应算子可分解为两个 Hilbert–Schmidt 算子的乘积 $B_-^*B_+$，是迹类，且其迹为 $\int_0^m K_b(u,u)\,du$。当 $b\ge0$ 时取 $e=1/4$，否则取 $e=-1/4$。两因子的核在 $w>0$、$0<u<m$ 上分别为 $w^e/(N-b+u+w)$ 与 $w^{-e}/(N+b+u+w)$，其余位置均取零。

:::

::: {.theorem #thm-ou-cauchy-diagonal-finite-part lean="D5/S3/Analytic/Fourier/CauchyEndpointDiagonal.diagonalIntegral_loss_isBigO" title="Cauchy 核对角积分的有限部分"}

固定 $N,m>0$。令 $A_\delta$ 为平移参数 $b=N-\delta$ 时，标量核沿 $0<u<m$ 对角线的积分，并记 $I_0=m\log(1+d/m)+d\log(1+m/d)$。当 $\delta\downarrow0$ 时，
$$
A_0-A_\delta=\frac{\delta\log(N/\delta)}d +\delta\left(\frac{1+\log(m/N)+\log(1+m/d)}d-\frac{2I_0}{d^2}\right) +O\!\left(\delta^2(1+\log(N/\delta))\right).
$$

:::

部分分式分解给出对角核 $\log((d+u-\delta)/(u+\delta))/(d-2\delta)$。对数项来自把原函数 $v\log v-v$ 代入平移后的自变量 $u+\delta$ 的下端点。在端点 $\delta=0$，对角核为 $d^{-1}\log(1+d/u)$，因此下面的变换可直接用于这一对角剖面。

::: {.theorem #thm-ou-cauchy-positive-log-mellin lean="D5/S3/Analytic/Asymptotics/PositiveLogMellin.hasMellin_log_one_add_div" title="正比值对数的 Mellin 变换"}

若 $a>0$ 且 $0<\operatorname{Re}s<1$，积分 $\int_0^\infty u^{s-1}\log(1+a/u)\,du$ 绝对收敛，其值为 $\pi a^s/[s\sin(\pi s)]$。这里 $a^s=\exp(s\log a)$。

:::

### 实正则化参数下的估计

回到实正则化参数 $a>0$。尾部估计控制长边超出正方形的部分所带来的误差。在正方形上则以平移 Carleman 算子作比较。设 $m\ge0$，令 $S$ 和 $B_a$ 分别为同一复 Lebesgue 空间 $L^2(\mathbb R)$ 上的 Cauchy 角块和平移 Carleman 积分算子。它们的核在 $(0,m)\times(0,m)$ 上分别为

$$
K_S(u,v)=\frac{1}{a-i(u+v)},\qquad K_{B_a}(u,v)=\frac{1}{a+u+v}.
$$

两个核在开正方形之外均为零。

::: {.lemma #lem-ou-cauchy-carleman-square-trace lean="D5/S3/Analytic/Fourier/CauchyCornerSquare.carleman_square_trace" title="平移 Carleman 正方形的迹范数"}

设 $a>0$、$m\ge0$。$B_a$ 的核在 $\mathbb R^2$ 上平方可积，$B_a$ 为正的迹类算子，且

$$
\|B_a\|_1=\frac12\log(1+2m/a).
$$

:::

::: {.proof #pf-ou-cauchy-carleman-square-trace}

取 $w>0$、$0<u<m$ 上的 Laplace 特征 $e^{-(a/2+u)w}$，在其余位置取零。相应的 Hilbert–Schmidt 算子 $A$ 给出 Gram 分解 $B_a=A^*A$。特征模平方的积分等于 $\operatorname{Tr}B_a=\|B_a\|_1$，先对 $w$ 积分便得到 $\int_0^m(a+2u)^{-1}\,du$。完整证明由 Lean 内核检查。

:::

::: {.lemma #lem-ou-cauchy-square-comparison lean="D5/S3/Analytic/Fourier/CauchyCornerSquareComparison.cauchy_corner_square_comparison" title="Cauchy 正方形的迹范数比较"}

设 $a>0$、$m\ge0$。$S$ 与 $B_a$ 的核均在 $\mathbb R^2$ 上平方可积，$S$ 与 $S-iB_a$ 均为迹类，且同时有

$$
\|S-iB_a\|_1\le\sqrt2,\qquad \left|\|S\|_1-\frac12\log(1+2m/a)\right|\le\sqrt2.
$$

:::

::: {.proof #pf-ou-cauchy-square-comparison}

$S$ 与 $iB_a$ 的旋转 Laplace 表示共用空间指数因子。将系数之差分成等模的两个权重，得到两个 Hilbert–Schmidt 算子的乘积。系数估计与空间积分给出乘积的迹范数上界 $\sqrt2$，再由反三角不等式和 Carleman 迹范数公式得到对数估计。完整证明由 Lean 内核检查。

:::

把 Laplace 系数估计按固定的无量纲时间分段，可以收紧统一上界。

::: {.lemma #lem-ou-cauchy-square-strict-upper lean="D5/S3/Analytic/Fourier/CauchyCornerSquareComparison.cauchy_corner_square_comparison_improved" title="Cauchy 正方形比较的显式改进上界"}

设 $a>0$、$m\ge0$。$S$ 和 $B_a$ 的核平方可积，且 $S$ 与 $S-iB_a$ 都属于迹类。令 $U=\sqrt2(1-e^{-2}/2)$。则

$$
\|S-iB_a\|_1\le U,\qquad
\left|\|S\|_1-\frac12\log(1+2m/a)\right|\le U,\qquad U<\sqrt2.
$$

:::

::: {.proof #pf-ou-cauchy-square-strict-upper}

在旋转 Laplace 分解中取 $\rho=1/\sqrt2$。系数差的模至多为 $2e^{-\rho at}\min(\rho at,1)$。先对空间变量积分后，用 $a e^{-\rho at}$ 控制两个 Hilbert–Schmidt 范数平方的积分密度，并在 $t>2/(\rho a)$ 将该密度减半。积分得到 $U$，从而控制乘积的迹范数。反三角不等式给出对数误差界。完整证明由 Lean 内核检查。

:::

::: {.theorem #thm-ou-cauchy-square-logarithmic-finite-part lean="D5/S3/Analytic/Fourier/CauchyCornerFinitePart.cauchy_corner_finite_part" title="对称 Cauchy 角的对数有限部分"}

在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $C_r$ 为正则化参数等于 $1$、核在 $(0,r)^2$ 上等于 $(1-i(u+v))^{-1}$ 且在其余部分为零的算子。以 $\|\cdot\|_1$ 记全迹范数，定义

$$
F(r)=\|C_r\|_1-\frac12\log(1+2r),\qquad
h(x)=\frac{1}{\sqrt{1+4x^2}}-\frac{1}{1+2x}.
$$

有 $F(0)=0$。对任意 $0\le r\le R$，

$$
F(R)-F(r)\ge \int_r^R h(x)\,dx.
$$

若 $r<R$，则 $F(r)<F(R)$。当 $r\to\infty$ 时，$F(r)$ 收敛到某个 $d\in[0,\sqrt2]$。

:::

::: {.proof #pf-ou-cauchy-square-logarithmic-finite-part}

将 $C_R$ 分别压缩到 $(0,r)$ 与 $(r,R)$。这两个对角块的迹范数之和至多为 $\|C_R\|_1$。对新增区间的压缩乘以相位 $(1-2ix)/|1-2ix|$，旋转 Laplace 分解把乘相位后的算子写成两个 Hilbert–Schmidt 算子的乘积。对平方列和作实极化，再积分两个核的乘积，得到实迹 $\int_r^R(1+4x^2)^{-1/2}\,dx$。该相位乘子的算子范数至多为一，所以实迹不超过新增对角块的迹范数。减去比较算子的对数增量得到所述积分下界。由于 $h(x)>0$ 对每个 $x>0$ 成立，增长严格。方形比较给出上界 $\sqrt2$，由单调性得到有限极限。完整证明由 Lean 内核验证。

:::

::: {.theorem #thm-ou-cauchy-finite-part-strict-upper lean="D5/S3/Analytic/Fourier/CauchyCornerFinitePart.cauchy_corner_finite_part_improved" title="Cauchy 有限部分的改进上界"}

中心化迹范数 $F(r)$ 在 $r\to\infty$ 时收敛到极限 $d$，且

$$
0\le d\le\sqrt2(1-e^{-2}/2).
$$

:::

::: {.proof #pf-ou-cauchy-finite-part-strict-upper}

有限部分收敛定理给出极限。取 $a=1$，改进的正方形比较对所有 $r\ge0$ 给出 $F(r)$ 的上界，该上界传到极限。完整证明由 Lean 内核检查。

:::

下面的显式界给出有限截断与极限之间仍有多少差距。

::: {.theorem #thm-ou-cauchy-finite-part-residual lean="D5/S3/Analytic/Fourier/CauchyCornerFinitePartResidual.cauchy_corner_finite_part_residual" title="Cauchy 角有限部分的显式余量下界"}

沿用对数有限部分定理中的 $F(r)$ [@thm-ou-cauchy-square-logarithmic-finite-part]，令

$$
B(r)=\frac{\log 2-\operatorname{arsinh}(2r)+\log(1+2r)}{2}.
$$

存在 $d\in[\tfrac12\log 2,\sqrt2]$，使得 $F(r)\to d$ 当 $r\to\infty$。对每个 $r\ge0$，

$$
0<B(r)\le d-F(r),\qquad
\lim_{r\to\infty}rB(r)=\frac14.
$$

:::

::: {.proof #pf-ou-cauchy-finite-part-residual}

令 $G(r)=\tfrac12\log 2-B(r)$。求导得到对数有限部分定理中的增量密度，因此对 $0\le r\le R$，有 $G(R)-G(r)\le F(R)-F(r)$。对 $r\ge0$，不等式 $\sqrt{1+4r^2}<2+2r$ 给出 $G(r)<\tfrac12\log 2$。令 $t=1/(2r)$，则对 $r>0$，

$$
B(r)=H(t),\qquad
H(t)=\frac12\log\frac{2(1+t)}{1+\sqrt{1+t^2}}.
$$

由 $H(0)=0$ 和 $H'(0)=1/2$，有 $G(r)\to\tfrac12\log 2$ 且 $rB(r)=H(t)/(2t)\to1/4$。在增量不等式中令 $R\to\infty$，得到 $B(r)\le d-F(r)$。再取 $r=0$ 得到 $d\ge\tfrac12\log 2$。完整证明由 Lean 内核检查。

:::

固定实数 $a>0$ 和 $m\ge0$。在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，用 $T_J$ 表示由下列零延拓核给出的积分算子。

$$
\mathbf 1_{(0,m)}(u)\,\mathbf 1_J(v)\,\frac1{a-i(u+v)}.
$$

::: {.lemma #lem-ou-cauchy-rectangle-comparison lean="D5/S3/Analytic/Fourier/CauchyCornerRectangle.cauchy_corner_rectangle_comparison" title="Cauchy 矩形的有符号迹范数比较"}

设 $a>0$、$m\ge0$，且 $J$ 为满足 $(0,m)\subseteq J\subseteq(0,\infty)$ 的可测集。$T_J$ 的核在 $\mathbb R^2$ 上平方可积，$T_J$ 为迹类，且

$$
-\sqrt2
\le \|T_J\|_1-\frac12\log(1+2m/a)
\le \sqrt2+\sqrt\pi\sqrt{\frac{m}{a+m}}.
$$

取 $J=(0,M)$ 且 $m\le M<\infty$，即得零延拓的 $C_{a,m,M}$ 的比较。取 $J=(0,\infty)$，即得半直线情形。

:::

::: {.proof #pf-ou-cauchy-rectangle-comparison}

在阈值 $0$ 处使用尾部估计，得到 $T_J$ 的核平方可积且 $T_J$ 为迹类。令 $P$ 为乘以 $(0,m)$ 的示性函数的正交投影。由于 $(0,m)\subseteq J$，在输入侧作压缩得到 $T_JP=S$。由 $\|P\|\le1$ 和迹范数的理想不等式，$\|S\|_1\le\|T_J\|_1$。

由集合包含关系可得 $J\cap(-\infty,m)=(0,m)$。除去零测截面 $v=m$ 后，按输入变量拆分积分核，得到算子等式 $T_J=S+T_{J\cap(m,\infty)}$。三角不等式给出迹范数的上界，其中尾项由阈值 $m$ 处的尾部估计控制。将正方形比较的绝对值界拆为两个单侧界，再分别应用压缩和尾部估计，即得所述有符号界。完整证明由 Lean 内核检查。

:::

::: {.lemma #lem-ou-cauchy-half-line-convergence lean="D5/S3/Analytic/Fourier/CauchyCornerRectangle.cauchy_corner_half_line_convergence" title="Cauchy 半直线截断的迹范数收敛"}

设 $a>0$、$m\ge0$。$T_{(0,\infty)}$ 及每个实数 $N$ 对应的 $T_{(0,N)}$ 的核均在 $\mathbb R^2$ 上平方可积，相应算子均为迹类。对每个实数 $N\ge0$，$T_{(N,\infty)}$ 的核也平方可积，且在 $L^2(\mathbb R)$ 上有算子等式和全迹范数界

$$
T_{(0,\infty)}-T_{(0,N)}=T_{(N,\infty)},\qquad
\|T_{(0,\infty)}-T_{(0,N)}\|_1
\le \sqrt\pi\sqrt{\frac{m}{a+N}}.
$$

固定 $a$ 和 $m$，截断在全迹范数下收敛，即

$$
\lim_{N\to+\infty}\|T_{(0,\infty)}-T_{(0,N)}\|_1=0.
$$

:::

::: {.proof #pf-ou-cauchy-half-line-convergence}

在阈值 $0$ 处应用尾部估计，得到半直线核及各截断核的平方可积性和相应算子的迹类性质。对任意 $N\ge0$，在输入坐标 $v=N$ 处拆分半直线核。该截面为零测集，因此半直线算子等于截断算子与尾部算子之和。在阈值 $N$ 处应用尾部估计，得到尾部核的平方可积性及差算子的全迹范数界。固定 $a$ 与 $m$ 时，该上界随 $N\to+\infty$ 趋于零，从而得到全迹范数下的收敛。完整证明由 Lean 内核检查。

:::

输入截在 $N$ 时，远尾算子的全迹范数就是截断误差。秩一近似给出首项，第二个奇异值也进入首个相对修正。[@lem-ou-cauchy-half-line-convergence]

::: {.lemma #lem-ou-cauchy-far-tail-correction lean="D5/S3/Analytic/Fourier/CauchyCornerTailCorrection.cauchy_corner_far_tail_correction" title="Cauchy 远尾迹范数的首个相对修正"}

设 $a,m,N>0$，且 $\tau=\sqrt{a^2+m^2}/N\le 1/2$。在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $T$ 为以下核确定的积分算子。

$$
K(u,v)=\frac{\mathbf 1_{(0,m)}(u)\,\mathbf 1_{(N,\infty)}(v)}{a-i(u+v)}.
$$

该核平方可积，$T$ 属于迹类。其全迹范数 $n_N=\|T\|_1$ 满足

$$
\left|\frac{n_N}{\sqrt{m/N}}-\left(1-\frac{m}{6N}\right)\right|
\le \frac{4(a^2+m^2)}{3N^2}.
$$

:::

::: {.proof #pf-ou-cauchy-far-tail-correction}

在支撑矩形内写 $z=u+ia$，于是 $K=i/(v+z)$。用秩至多为二的核 $i/v-iz/v^2$ 近似 $K$，记近似算子为 $F$、余项核为 $R$。有

$$
R+\frac{z}{v}R=\frac{iz^2}{v^3}.
$$

各核在矩形外置零。等式左边第二项对应在余项算子的两侧乘以截断后的 $z$ 和 $1/v$，两个乘法算子的范数之积至多为 $\tau$。右端是秩一核。由 $|z|^2\le a^2+m^2$ 及 $\int_N^\infty v^{-6}\,dv=1/(5N^5)$，其迹范数至多为 $\sqrt{m/N}\,\tau^2/\sqrt5$。用迹范数的理想性质估计乘法项，再用 $1-\tau\ge1/2$，得到

$$
\frac{\|T-F\|_1}{\sqrt{m/N}}\le \frac{2}{\sqrt5}\tau^2\le\tau^2.
$$

输出侧取 $(0,m)$ 上归一化的常数与中心坐标。输入侧的三个矩为 $\int_N^\infty v^{-j}\,dv=N^{1-j}/(j-1)$，其中 $j=2,3,4$。令 $r=m/N$、$b=a/N$。两行的 Gram 矩阵 $G$ 满足

$$
\operatorname{Tr}G=r\left(1-\frac r2+\frac{r^2}{9}+\frac{b^2}{3}\right),
\qquad \det G=\frac{r^4}{144}.
$$

由 $\|F\|_1^2=\operatorname{Tr}G+2\sqrt{\det G}$，归一化范数 $x=\|F\|_1/\sqrt{m/N}$ 满足

$$
x^2-\left(1-\frac r6\right)^2=\frac{r^2}{12}+\frac{b^2}{3}.
$$

由于 $r\le\tau\le1/2$，有 $x\ge1-r/6\ge11/12$。除以 $x+1-r/6\ge1$，得 $|x-(1-r/6)|\le\tau^2/3$。用反三角不等式加入余项界 $\tau^2$ 即得结论。完整证明由 Lean 内核检查。

:::

**手工推导。** 由半直线截断的算子恒等式，$n_N=\|T_{(0,\infty)}-T_{(0,N)}\|_1$。固定 $a,m>0$ 时，截断误差因此具有展开

$$
n_N=\sqrt m\,N^{-1/2}-\frac{m^{3/2}}6N^{-3/2}+O_{a,m}(N^{-5/2}).
$$

当 $N\ge2\sqrt{a^2+m^2}$ 时，绝对余项至多为 $4\sqrt m(a^2+m^2)/(3N^{5/2})$。[@lem-ou-cauchy-half-line-convergence] [@lem-ou-cauchy-far-tail-correction]

再保留一项，便能看出短边宽度 $m$ 和正则化参数 $a$ 对第二阶系数的不同影响。

::: {.lemma #lem-ou-cauchy-far-tail-second-correction lean="D5/S3/Analytic/Fourier/CauchyCornerTailSecondCorrection.cauchy_corner_far_tail_second_correction" title="Cauchy 远尾迹范数的第二阶相对修正"}

设 $a,m,N>0$，且 $\delta=\sqrt{a^2+m^2}/N\le 1/8$。在复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $T$ 为以下核确定的积分算子。

$$
K(u,v)=\frac{\mathbf 1_{(0,m)}(u)\,\mathbf 1_{(N,\infty)}(v)}{a-i(u+v)}.
$$

该核平方可积，$T$ 属于迹类。其全迹范数 $n_N=\|T\|_1$ 满足

$$
\left|\frac{n_N}{\sqrt{m/N}}-
\left(1-\frac{m}{6N}+\frac{3m^2/40-a^2/6}{N^2}\right)\right|
\le 5\delta^3.
$$

:::

::: {.proof #pf-ou-cauchy-far-tail-second-correction}

在支撑矩形内令 $z=u+ia$。取零延拓核 $i/v-iz/v^2+iz^2/v^3$ 所定义的秩至多为三的算子 $F$。余项核 $R$ 满足

$$
R+\frac{z}{v}R=-\frac{iz^3}{v^4}.
$$

右端是秩一核，迹范数至多为 $\sqrt{m/N}\,\delta^3$。左端第二项对应乘以截断后的 $z$ 和 $1/v$，两个乘法算子的范数之积至多为 $\delta$。因此 $\|T-F\|_1/\sqrt{m/N}\le\delta^3/(1-\delta)\le 8\delta^3/7$。

把 $F$ 除以 $\sqrt{m/N}$，将其前三个奇异值记为 $s_1,s_2,s_3$。记 $p=\sum_j s_j$、$q=\sum_{j<k}s_js_k$、$d=s_1s_2s_3$，并记 $U=\sum_j s_j^2$、$V=\sum_{j<k}s_j^2s_k^2$。直接展开得

$$
p^2=U+2q,\qquad q^2=V+2dp.
$$

对 $j=0,1,2$，在各自的支撑区间 $(0,m)$ 和 $(N,\infty)$ 上取分离因子

$$
f_j(u)=\frac{i}{\sqrt m}\left(\frac{z}{N}\right)^j,
\qquad g_j(v)=\frac{(-1)^j\sqrt N\,N^j}{v^{j+1}}.
$$

将两组因子分别作零延拓，$F/\sqrt{m/N}$ 的核就是 $\sum_{j=0}^2 f_j(u)\overline{g_j(v)}$。令 $r=m/N$、$b=a/N$。在输出侧令 $t=u/m$，在输入侧令 $x=N/v$，得到两组因子的 Gram 矩阵元素

$$
(G_{\mathrm{out}})_{jk}=\int_0^1\overline{(rt+ib)^j}(rt+ib)^k\,dt,
\qquad (G_{\mathrm{in}})_{jk}=\int_0^1(-x)^{j+k}\,dx=\frac{(-1)^{j+k}}{j+k+1}.
$$

令 $B=G_{\mathrm{in}}G_{\mathrm{out}}$，则 $U=\operatorname{Re}\operatorname{Tr}B$、$V=(U^2-\operatorname{Re}\operatorname{Tr}(B^2))/2$、$d^2=\det B$。将这些量代入上述两个恒等式作标量估计，得到 $|p-(1-r/6+3r^2/40-b^2/6)|\le 3\delta^3$。用反三角不等式加入余项，得到所述的 $5\delta^3$ 界。完整证明由 Lean 内核检查。

:::

**手工推导。** 由半直线截断的算子恒等式，固定 $a,m>0$ 时，截断误差 $n_N$ 满足

$$
n_N=\sqrt m\,N^{-1/2}-\frac{m^{3/2}}6N^{-3/2}
+\sqrt m\left(\frac{3m^2}{40}-\frac{a^2}{6}\right)N^{-5/2}
+O_{a,m}(N^{-7/2}).
$$

当 $N\ge8\sqrt{a^2+m^2}$ 时，绝对余项至多为 $5\sqrt m\,(a^2+m^2)^{3/2}N^{-7/2}$。[@lem-ou-cauchy-half-line-convergence] [@lem-ou-cauchy-far-tail-second-correction]

把短边坐标的原点移到中点，就能对每个有限秩给出明确的截断误差界。

::: {.lemma #lem-ou-cauchy-centered-rank-approximation lean="D5/S3/Analytic/Fourier/CauchyCornerCenteredRank.cauchy_corner_centered_rank_approximation" title="Cauchy 远尾的中点有限秩逼近"}

设 $a,m,N>0$，令 $k\ge0$ 为整数。令 $D$ 为复 Lebesgue 空间 $L^2(\mathbb R)$ 上的积分算子，其核在 $(0,m)\times(N,\infty)$ 上为 $1/(a-i(u+v))$，在支撑外为零。记

$$
S=N+\frac m2,\qquad q=\frac{m}{2\sqrt{a^2+S^2}},\qquad
H=\sqrt{\frac ma\arctan\frac aS}.
$$

该核平方可积，$D$ 属于迹类，且 $q<1$。存在秩至多为 $k$ 的迹类算子 $Q$，使得

$$
\|D-Q\|_1\le\frac{H q^k}{\sqrt{2k+1}(1-q)}.
$$

:::

::: {.proof #pf-ou-cauchy-centered-rank-approximation}

在支撑内令 $x=u-m/2$、$z=v+m/2+ia$。核为 $i/(z+x)$。取前 $k$ 个分离项 $i(-x)^jz^{-j-1}$ 的和，每项在支撑外置零。每项至多为秩一，因此其和给出所需的秩界。余项核 $R$ 满足

$$
R+\frac{x}{z}R=i(-x)^kz^{-k-1}.
$$

两个乘法算子的范数之积至多为 $q$。输出侧的平方矩是 $m(m/2)^{2k}/(2k+1)$，输入侧的逆平方积分为 $\arctan(a/S)/a$。再由 $|z|\ge\sqrt{a^2+S^2}$，等式右侧对应的迹范数至多为 $Hq^k/\sqrt{2k+1}$。应用迹范数的理想性质，将乘法项移到估计的左侧，得到所述误差界。完整证明由 Lean 内核检查。

:::

::: {.lemma #lem-ou-cauchy-thin-leading lean="D5/S3/Analytic/Fourier/CauchyCornerThin.cauchy_corner_thin_leading" title="Cauchy 角块短边情形的迹范数首项估计"}

取正则化参数 $a=1$，设 $0\le r<1$。若 $J=(0,s)$ 且实数 $s\ge r$，取 $\theta=\arctan s$。若 $J=(0,\infty)$，取 $\theta=\pi/2$。在全线的复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $T$ 为由下列零延拓核给出的积分算子。

$$
\mathbf 1_{(0,r)}(u)\,\mathbf 1_J(v)\,\frac{1}{1-i(u+v)}.
$$

该核在 $\mathbb R^2$ 上平方可积，$T$ 为迹类，且有全迹范数估计

$$
\left|\|T\|_1-\sqrt{r\theta}\right|
\le \frac{\sqrt{r\theta}\,r}{\sqrt3(1-r)}.
$$

当 $r>0$ 时，还有相对误差界

$$
\left|\frac{\|T\|_1}{\sqrt{r\theta}}-1\right|
\le \frac{r}{\sqrt3(1-r)}.
$$

:::

::: {.proof #pf-ou-cauchy-thin-leading}

在阈值 $0$ 处应用尾部估计，得到核的平方可积性及 $T$ 的迹类性质。 [@lem-ou-cauchy-corner-tail]

令 $b(v)=(1-iv)^{-1}$。在分母中令 $u=0$，得到算子 $T_0$，其核为 $\mathbf 1_{(0,r)}(u)\mathbf 1_J(v)b(v)$。由 $\int_J |b(v)|^2\,dv=\int_J (1+v^2)^{-1}\,dv=\theta$ 和秩一范数公式，$\|T_0\|_1=\sqrt{r\theta}$。令 $g(u)=iu\,\mathbf 1_{(0,r)}(u)$，用 $M_f$ 表示乘以 $f$ 的算子。对 $D=T-T_0$，标量预解式恒等式给出 $D=M_g(T_0+D)M_b$。

由 $\int_0^r u^2\,du=r^3/3$，有 $\|M_g T_0\|_1=\sqrt{\theta r^3/3}$。结合 $\|M_g\|\le r$、$\|M_b\|\le1$，迹范数的理想不等式给出 $\|D\|_1\le\sqrt{\theta r^3/3}+r\|D\|_1$。移项后应用反三角不等式，即得绝对误差界。$r=0$ 时输出区间为空，$T=0$。$r>0$ 时 $\theta>0$，除以 $\sqrt{r\theta}$ 即得相对误差界。完整证明由 Lean 内核检查。

:::

::: {.lemma #lem-ou-cauchy-thin-correction lean="D5/S3/Analytic/Fourier/CauchyCornerThinCorrection.cauchy_corner_thin_correction" title="Cauchy 角块短边情形的首个相对修正"}

取正则化参数 $a=1$，设 $0<r\le1/2$。有限长边取 $J=(0,s)$，其中 $s$ 为满足 $r\le s$ 的实数，并令 $\theta=\arctan s$。半直线长边取 $J=(0,\infty)$，并令 $\theta=\pi/2$。沿用首项估计中的零延拓，在全线的复 Lebesgue 空间 $L^2(\mathbb R)$ 上令 $T$ 为积分算子，其核在 $(0,r)\times J$ 上为 $(1-i(u+v))^{-1}$，在其余位置为零。 [@lem-ou-cauchy-thin-leading]

该核在 $\mathbb R^2$ 上平方可积，$T$ 为迹类，其全迹范数满足

$$
\left|\frac{\|T\|_1}{\sqrt{r\theta}}-1
-r\,\frac{-\sin^2\theta+\sqrt{(\theta^2-\sin^2\theta)/3}}{4\theta}\right|
\le 4r^2.
$$

:::

::: {.proof #pf-ou-cauchy-thin-correction}

令 $q(v)=(1-iv)^{-1}$，$p(v)=i q(v)^2$。核在短边变量 $u$ 上的前两项 $q(v)$ 和 $up(v)$ 分别给出秩一算子 $T_0$ 和 $T_1$，两项均在 $(0,r)\times J$ 外取零。令 $F=T_0+T_1$。在输出侧对 $1$ 和 $u$ 作正交归一化，得到 $F$ 的两行核 $\sqrt r\,(q+rp/2)$ 和 $r^{3/2}p/\sqrt{12}$。

记 $B=\int_J|q|^2\,dv$、$D=\int_J|p|^2\,dv$、$Z=\int_J\overline q\,p\,dv$。两行的 Gram 矩阵 $G$ 的迹为两行范数的平方和。用第二行消去第一行中的 $p$ 项，Gram 行列式保持不变，因而

$$
\operatorname{Tr}G=rB+r^2\operatorname{Re}Z+\frac{r^3}{3}D,\qquad
\det G=\frac{r^4}{12}(BD-|Z|^2).
$$

代换 $v=\tan t$ 后，两种长边的积分上限均为 $\theta$，得到 $B=\theta$、$D=(\theta+\sin\theta\cos\theta)/2$、$\operatorname{Re}Z=-\sin^2\theta/2$ 和 $\operatorname{Im}Z=D$。于是 $BD-|Z|^2=(\theta^2-\sin^2\theta)/4$。

$G$ 的两个特征值给出 $F$ 的奇异值平方，因此 $\|F\|_1^2=\operatorname{Tr}G+2\sqrt{\det G}$。令 $E_0=\sqrt{r\theta}$，令 $k$ 为相对修正项中 $r$ 的系数的两倍。代入各矩得 $(\|F\|_1/E_0)^2=1+rk+r^2D/(3\theta)$，其中 $|k|\le1/2$、$0\le D/\theta\le1$。与 $(1+rk/2)^2$ 比较并除以 $\|F\|_1/E_0+1+rk/2$，得到至多 $2r^2$ 的线性化误差。

再用一次首项证明中的预解式恒等式，余项满足 $\|T-F\|_1\le r\|T-T_0\|_1\le E_0 r^2/(\sqrt3(1-r))\le 2E_0r^2$。由反三角不等式，从 $\|F\|_1/E_0$ 换回 $\|T\|_1/E_0$ 至多再增加 $2r^2$ 的误差。完整证明由 Lean 内核检查。

:::

::: {.lemma #lem-ou-cauchy-thin-deficit lean="D5/S3/Analytic/Fourier/CauchyCornerThinSign.cauchy_corner_thin_deficit" title="Cauchy 角块短边情形的相对迹范数亏量"}

取正则化参数 $a=1$，设实数 $r,\theta,\ell$ 满足 $0<r\le\ell/960$。有限长边取 $J=(0,s)$，其中 $s$ 为满足 $r\le s$ 的实数，并令 $\theta=\arctan s$、$\ell=\min(s,1)$。半直线长边取 $J=(0,\infty)$，并令 $\theta=\pi/2$、$\ell=1$。

在全线的复 Lebesgue 空间 $L^2(\mathbb R)$ 上，令 $T$ 为由下列零延拓核给出的积分算子。

$$
\mathbf 1_{(0,r)}(u)\,\mathbf 1_J(v)\,\frac{1}{1-i(u+v)}.
$$

该核在 $\mathbb R^2$ 上平方可积，$T$ 为迹类，其全迹范数满足

$$
\frac{r\ell}{240}
\le 1-\frac{\|T\|_1}{\sqrt{r\theta}}
\le \frac{r\ell}{2}.
$$

:::

::: {.proof #pf-ou-cauchy-thin-deficit}

有限长边情形下，在 $[0,\ell]$ 上对 $(1+t^2)^{-1}\ge 1/2$ 积分，得到 $\theta\ge\ell/2$。当 $s\le1$ 时，$\arctan s\le s$。当 $s>1$ 时，$\arctan s<\pi/2<8/5$。半直线情形下，$\ell=1$，且 $1/2\le\pi/2<8/5$。因此两种情形均有 $0<\ell\le1$、$\ell/2\le\theta\le(8/5)\ell$ 和 $0<\theta\le\pi/2$。

首个相对修正项中 $r$ 的系数为 $-b(\theta)$，其中

$$
b(\theta)=\frac{\sin^2\theta-\sqrt{(\theta^2-\sin^2\theta)/3}}{4\theta}.
$$

由 $\theta-\theta^3/6\le\sin\theta\le\theta$，有 $\theta^2-\sin^2\theta=(\theta-\sin\theta)(\theta+\sin\theta)\le\theta^4/3$，所以根式至多为 $\theta^2/3$。正弦函数的凹性给出弦线下界 $\sin\theta\ge 2\theta/\pi$。由 $\pi^2<10$ 得 $\sin^2\theta\ge(2/5)\theta^2$，故分子至少为 $\theta^2/15$。又因根式非负且 $\sin^2\theta\le\theta^2$，分子至多为 $\theta^2$。除以 $4\theta$，再用上述角度界，得到

$$
\frac{\theta}{60}\le b(\theta)\le\frac{\theta}{4},
\qquad
\frac{\ell}{120}\le b(\theta)\le\frac{2\ell}{5}.
$$

由 $r\le\ell/960\le1/2$，首个相对修正的估计给出核的平方可积性及 $T$ 的迹类性质。记相对亏量为 $d=1-\|T\|_1/\sqrt{r\theta}$，同一估计给出 $|d-rb(\theta)|\le4r^2$。 [@lem-ou-cauchy-thin-correction]

厚度条件保证二次误差至多为线性亏量的一半。

$$
4r^2\le\frac{r\ell}{240}\le\frac{rb(\theta)}{2}<rb(\theta).
$$

于是 $d\ge r\ell/120-r\ell/240=r\ell/240$，且 $d\le 2r\ell/5+r\ell/240\le r\ell/2$。完整证明由 Lean 内核检查。

:::

前一条亏量估计要求 $r\le\ell/960$。两边一起变短时，正方形 $r=s\le1$ 始终有 $r/\ell=1$。要控制这类角块的亏量，可以把核的两个变量同时分离，使余项保留一个短边因子 $r$，从而与 $r(r+s)$ 量级的亏量比较。 [@lem-ou-cauchy-thin-deficit]

::: {.lemma #lem-ou-cauchy-thin-joint lean="D5/S3/Analytic/Fourier/CauchyCornerThinJoint.cauchy_corner_thin_joint" title="两边均短的 Cauchy 角块联合估计"}

取正则化参数 $a=1$。设实数 $r,s$ 满足 $0<r\le s$ 和 $\delta=r+s\le1/2$。记 $E_0=\sqrt{r\arctan s}$。在全线的复 Lebesgue 空间 $L^2(\mathbb R)$ 上，取零延拓核

$$
K(u,v)=\mathbf 1_{(0,r)}(u)\,\mathbf 1_{(0,s)}(v)\,\frac{1}{1-i(u+v)}.
$$

该核在 $\mathbb R^2$ 上平方可积，记其见证为 $h_K$。由 $K$ 和 $h_K$ 给出的积分算子 $T$ 具有迹类见证 $h_T$。记 $n=\|T\|_1$ 为 $T$ 的全迹范数，则下列三个界同时成立。

$$
\begin{aligned}
\left|\frac{n}{E_0}-\left(1-\frac{r\delta}{6}\right)\right|&\le 2\delta^4,\\
\left|\frac{n}{E_0}-\left(1-\frac{r\delta}{6}\right)\right|&\le 7r\delta^3,\\
\left|\frac{n}{\sqrt{rs}}-\left(1-\frac{r^2+rs+s^2}{6}\right)\right|&\le 3\delta^4.
\end{aligned}
$$

:::

::: {.proof #pf-ou-cauchy-thin-joint}

首项估计给出核的平方可积性、$T$ 的迹类性质，以及在当前条件下的 $\|T\|_1\le 2E_0$。 [@lem-ou-cauchy-thin-leading]

令 $q(x)=(1-ix)^{-1}$、$g(x)=xq(x)^2$，并记 $\kappa=uvq(u)q(v)$。将 $(1-iu)(1-iv)$ 与 $1-i(u+v)$ 比较，在矩形上得到 $(1+\kappa)K=q(u)q(v)$。写成 $K=q(u)q(v)-\kappa K$，再对右端的 $K$ 应用一次此式，得

$$
K(u,v)=q(u)q(v)-g(u)g(v)+\kappa^2 K(u,v).
$$

各项均在矩形外取零。记前两项给出的秩至多为二的算子为 $F$。余项为 $M_{(u q(u))^2}T M_{(v q(v))^2}$，其中 $M_f$ 表示乘以 $f$ 的算子，两个乘子在各自区间外取零。由 $|q|\le1$，这两个乘法算子的算子范数分别至多为 $r^2$ 和 $s^2$。迹范数的理想不等式给出 $\|T-F\|_1\le r^2s^2\|T\|_1$。因此由反三角不等式，两个迹范数除以 $E_0$ 后相差至多 $2r^2s^2$。

沿用首个相对修正中的两行 Gram 恒等式，在输出侧将 $q,g$ 正交归一化。对长度为 $t$ 的一侧，令 $A_t=\arctan t$。代换 $x=\tan y$，得 $q,g$ 的平方范数分别为 $A_t$、$B_t=(A_t-\sin A_t\cos A_t)/2$，内积 $\langle q,g\rangle=M_t+iB_t$，其中 $M_t=\sin^2 A_t/2$。这一对函数的 Gram 行列式为 $\Delta_t=(A_t^2-\sin^2 A_t)/4$。记两行的 Gram 矩阵为 $G$。 [@lem-ou-cauchy-thin-correction]

$$
\|F\|_1^2=\operatorname{Tr}G+2\sqrt{\det G}
=A_r A_s-2M_r M_s+3B_r B_s+2\sqrt{\Delta_r\Delta_s}.
$$

除以 $E_0^2$ 后，二次项分别为反正切因子给出的 $-r^2/3$、实部交叉矩给出的 $-rs/2$ 及行列式根式给出的 $rs/6$，合为 $-r\delta/3$。记 $H=1-r\delta/6$。矩的估计将 $(\|F\|_1/E_0)^2$ 与 $H^2$ 之差的绝对值分别控制在 $3\delta^4/2$ 和 $6r\delta^3$ 以内。除以 $\|F\|_1/E_0+H\ge23/24$，再计入 $2r^2s^2$，用 $rs\le\delta^2/4$ 和 $s\le\delta$ 得到前两个界。

换用 $\sqrt{rs}$ 作分母时，原比值乘上 $\sqrt{\arctan s/s}$。这个因子介于 $0$ 与 $1$ 之间，与 $1-s^2/6$ 相差至多 $s^4/5$。用 $(1-s^2/6)H$ 作近似时，二次修正再添 $-s^2/6$，交叉项为 $r\delta s^2/36$。因此总误差至多为 $2\delta^4+s^4/5+r\delta s^2/36\le3\delta^4$。完整证明由 Lean 内核检查。

:::

::: {.lemma #lem-ou-cauchy-thin-uniform-deficit lean="D5/S3/Analytic/Fourier/CauchyCornerThinJoint.cauchy_corner_thin_uniform_deficit" title="Cauchy 角块短边情形的一致相对迹范数亏量"}

取正则化参数 $a=1$，设实数 $r,\theta,\ell$ 满足 $0<r\le1/19200$。有限长边取 $J=(0,s)$，其中 $s$ 为满足 $r\le s$ 的实数，并令 $\theta=\arctan s$、$\ell=\min(s,1)$。半直线长边取 $J=(0,\infty)$，并令 $\theta=\pi/2$、$\ell=1$。在全线的复 Lebesgue 空间 $L^2(\mathbb R)$ 上，取零延拓核

$$
K(u,v)=\mathbf 1_{(0,r)}(u)\,\mathbf 1_J(v)\,\frac{1}{1-i(u+v)}.
$$

该核在 $\mathbb R^2$ 上平方可积，记其见证为 $h_K$。由 $K$ 和 $h_K$ 给出的积分算子 $T$ 具有迹类见证 $h_T$，且其全迹范数满足

$$
\frac{r\ell}{240}
\le 1-\frac{\|T\|_1}{\sqrt{r\theta}}
\le \frac{r\ell}{2}.
$$

:::

::: {.proof #pf-ou-cauchy-thin-uniform-deficit}

若有限长边满足 $s\le1/20$，则 $\delta=r+s\le1/10$。联合估计给出两个见证。此时 $E_0=\sqrt{r\theta}$，令 $d=1-\|T\|_1/E_0$。由第二个界及 $7r\delta^3\le r\delta/12$，得到

$$
\frac{r\delta}{12}\le d\le\frac{r\delta}{4}.
$$

再用 $s\le\delta\le2s$ 和 $\ell=s$，即得 $r\ell/240\le d\le r\ell/2$。 [@lem-ou-cauchy-thin-joint]

若有限长边满足 $s>1/20$，则 $\ell=\min(s,1)\ge1/20$，故 $r\le1/19200\le\ell/960$。半直线情形取 $\ell=1$，也满足 $r\le\ell/960$。在这两种情形下，前一条要求 $r\le\ell/960$ 的亏量估计直接给出两个见证和所需的区间界。 [@lem-ou-cauchy-thin-deficit]

完整证明由 Lean 内核检查。

:::

对每个允许的长边，后一条引理给出同一个短边上限 $1/19200$。给定 $\ell$ 时，分离条件可允许较大的 $r$，例如 $\ell=1$ 时可取到 $1/960$。两条新引理均在 $a=1$ 的坐标中陈述。一般尺度和两边互换由下文书面证明中的“伸缩与转置”处理。 [@thm-ou-cauchy-unequal-corner]

::: {.theorem #thm-ou-cauchy-unequal-corner status="written-proof" proof="pf-ou-cauchy-unequal-corner" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H, Trace Norm of a Cauchy Corner with Unequal Sides and its proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/2005" title="不等长 Cauchy 角块的统一对数估计与短边展开"}

算子 $C_{a,L,R}$ 为迹类，且 $m=0$ 时为零。令 $r=m/a$、$s=M/a$，约定 $\arctan(\infty)=\pi/2$。对所有上述边长，

$$
\left|\|C_{a,L,R}\|_1-\frac12\log(1+2r)\right|
\le \sqrt2+\sqrt\pi .
$$

当 $0<r\le1/2$ 时，令 $E_0=\sqrt{r\arctan s}$。下式对所有 $s\ge r$ 一致成立，包括 $s=\infty$。

$$
\left|\frac{\|C_{a,L,R}\|_1}{E_0}-1\right|
\le \frac{r}{\sqrt3(1-r)} .
$$

在 $a=1$ 的坐标中，令 $q,p$ 为下式的标量核。这里的 $q$ 仅用于短边展开，单格函数 $q(b)$ 沿用交叉模型中的定义。 [交叉模型](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

$$
\begin{aligned}
q(v)&=(1-iv)^{-1}, & p(v)&=i q(v)^2,\\
B&=\int_0^s |q(v)|^2\,dv=\arctan s, &
D&=\int_0^s |p(v)|^2\,dv, &
Z&=\int_0^s \overline{q(v)}\,p(v)\,dv.
\end{aligned}
$$

短边展开的首个相对修正为

$$
\frac{\|C_{a,L,R}\|_1}{E_0}
=1+\frac r2\left[
\frac{\operatorname{Re}Z}{B}
+\frac1{\sqrt3}\sqrt{\frac D B-\frac{|Z|^2}{B^2}}\right]+O(r^2).
$$

这里 $O(r^2)$ 的常数为绝对常数。$s=\infty$ 时 $r$ 的系数严格为负，故首项的相对误差无法对长边一致地改进为 $o(r)$。只考虑有限长边时也有这一结论。

:::

::: {.proof #pf-ou-cauchy-unequal-corner}

本定理的书面证明由 loning 给出。

## 伸缩与转置

$m=0$ 时矩形为空，算子为零。以下设 $m>0$。固定短边变量，沿长边对核的模平方积分，所得积分至多为 $\int_0^\infty(a^2+x^2)^{-1}\,dx=\pi/(2a)$。因此核平方可积，算子的 Hilbert–Schmidt 范数平方至多为 $m\pi/(2a)$。

对正边长 $b$，酉算子 $U_b\colon H_b\to H_{b/a}$ 由 $(U_b f)(x)=\sqrt a\,f(ax)$ 给出。积分的 Jacobian 因子 $a$ 与核分母中的因子 $a$ 抵消，得到

$$
U_L C_{a,L,R} U_R^*=C_{1,L/a,R/a}.
$$

记 $J_b$ 为 $H_b$ 上的逐点复共轭。取伴随会交换核的变量并对核取共轭，故转置为 $J_R C_{a,L,R}^*J_L=C_{a,R,L}$。取伴随以及对奇异值分解中的输入和输出向量取共轭均保持奇异值。因此可将短边放在输出侧。

## 旋转 Laplace 积分与长边尾部

令 $\zeta=(1+i)/\sqrt2$、$\rho=\operatorname{Re}\zeta=1/\sqrt2$。由 $\overline\zeta/\zeta=-i$，直接积分得

$$
\frac{1}{a-ix}
=\zeta\int_0^\infty e^{-a\zeta w}e^{-\overline\zeta xw}\,dw,\qquad x\ge0.
$$

给定有限的 $N$，其中 $0\le N\le M$，将此公式用于 $(0,m)\times(N,M)$ 上的 $x=u+v$。被积算子为 $\zeta e^{-a\zeta w}(f_w\otimes g_w)$，其中 $f_w(u)=e^{-\overline\zeta uw}$、$g_w(v)=e^{-\zeta vw}$。秩一算子 $f\otimes g$ 将 $h$ 映为 $f\langle g,h\rangle$，其核为 $f(u)\overline{g(v)}$，全迹范数为 $\|f\|_2\|g\|_2$。当 $w>0$ 时，

$$
\|f_w\|_2\le\sqrt m,\qquad
\|g_w\|_2\le
\left(\int_N^\infty e^{-2\rho vw}\,dv\right)^{1/2}
=\frac{e^{-\rho Nw}}{\sqrt{2\rho w}} .
$$

在 $w>0$ 的任一紧子区间上，可用区间左端点给出的实指数衰减控制两个向量。由控制收敛和秩一范数公式，被积算子关于 $w$ 在迹范数下连续。其范数的积分至多为

$$
\frac{\sqrt m}{\sqrt{2\rho}}\int_0^\infty
w^{-1/2}e^{-\rho(a+N)w}\,dw
=\sqrt\pi\,\sqrt{\frac{m}{a+N}},
$$

其中用了高斯积分及 $2\rho^2=1$。因此该 Bochner 积分在迹类中收敛，包括 $M=\infty$ 的情形。用有界且支撑有界的两个测试函数配对，配对积分的绝对值可由两函数的绝对值之积乘以 $e^{-\rho aw}$ 控制。这个控制函数可积，故 Fubini 定理给出上述标量核。再用稠密性及核的平方可积性，得到算子等式。取 $N=0$ 即得整个角块为迹类。任意可测输入尾部的同一上界见 [@lem-ou-cauchy-corner-tail]。

## 正方形比较与压缩

Carleman 迹范数公式给出对数主项，正方形比较控制正方形角块的迹范数与该主项之差。压缩与尾部估计再处理长边多出的部分。 [@lem-ou-cauchy-carleman-square-trace] [@lem-ou-cauchy-square-comparison]

令 $S=C_{a,m,m}$，并令 $B_a$ 为 $H_m$ 上以 $(a+u+v)^{-1}$ 为核的平移 Carleman 算子。记 $h_w(u)=e^{-wu}$。实 Laplace 表示为

$$
B_a=\int_0^\infty e^{-aw}(h_w\otimes h_w)\,dw .
$$

向量在 $w>0$ 时连续，且被积算子的迹范数至多为 $me^{-aw}$。积分在迹类中收敛，核由同样的测试函数配对确定。被积算子为正，迹为 $e^{-aw}\|h_w\|_2^2$。由迹在迹范数下的连续性及 Tonelli 定理，

$$
\|B_a\|_1=\operatorname{Tr}B_a
=\int_0^m\int_0^\infty e^{-(a+2u)w}\,dw\,du
=\frac12\log(1+2m/a).
$$

由于 $\zeta/\overline\zeta=i$，系数 $\zeta e^{-a\overline\zeta w}$ 配上秩一核 $e^{-\overline\zeta(u+v)w}$，积分给出 $iB_a$。对 $S$ 使用前一节的表示，两者共用同一个秩一核。被积算子的范数至多为 $me^{-\rho aw}$，故前述收敛和核识别的论证仍适用。沿 $\overline\zeta$ 到 $\zeta$ 的线段对指数求导并积分，得到

$$
|e^{-a\zeta w}-e^{-a\overline\zeta w}|
\le 2\rho aw\,e^{-\rho aw}.
$$

秩一核的迹范数为 $\int_0^m e^{-2\rho uw}\,du\le(2\rho w)^{-1}$，从而

$$
\|S-iB_a\|_1\le\int_0^\infty a e^{-\rho aw}\,dw=\sqrt2.
$$

这一比较沿用相邻格的正方形证明。 [相邻格角块的迹范数](appendix-h-cauchy-crossover.md#sec-ou-cauchy-large-product-adjacent-blocks)

在 $L^2(\mathbb R)$ 上，记 $P_I$ 为乘以区间 $I$ 的示性函数的正交投影。令 $C=C_{a,m,M}$。由 $S=CP_{(0,m)}$ 得 $\|S\|_1\le\|C\|_1$。这里用到正交投影对迹范数的收缩性，可将秩一范数公式逐项用于奇异值分解得到。取 $N=m$ 的尾部估计给出

$$
0\le\|C\|_1-\|S\|_1
\le\sqrt\pi\,\sqrt{\frac{m}{a+m}} .
$$

由正方形比较、反三角不等式及 $\|iB_a\|_1=\|B_a\|_1$，即得定理中的对数估计。

限制任一边对应于在该侧乘以正交投影，故迹范数随区间增大而单调不减。当 $m$ 固定且 $N\to\infty$ 时，同一尾部估计给出零延拓的 $C_{a,m,N}$ 在迹范数下趋于 $C_{a,m,\infty}$。更一般地，若两个区间嵌套增大至允许的极限矩形，控制收敛保证两侧投影强收敛。先取极限角块的有限秩逼近，再将各侧投影作用于逼近算子的秩一项，即得有限秩部分在迹范数下收敛。三角不等式和投影的收缩性把余下的误差控制为有限秩逼近误差的两倍，故这些角块在迹范数下趋于极限角块。

## 短边展开与首个相对修正

在 $a=1$ 的坐标中取矩形 $(0,r)\times(0,s)$，其中 $0<r\le1/2$。由 $|q(v)|\le1$，核可逐点展开为

$$
\frac{1}{1-i(u+v)}
=\frac{q(v)}{1-iuq(v)}
=\sum_{k=0}^\infty u^k i^k q(v)^{k+1}.
$$

记 $T_k$ 为第 $k$ 项对应的算子。在 $(0,s)$ 上有 $\|q^{k+1}\|_2\le\|q\|_2=\sqrt B$，包括 $s=\infty$。对 $u^{2k}$ 积分并使用秩一范数公式，得到

$$
\|T_k\|_1\le E_0\frac{r^k}{\sqrt{2k+1}},\qquad
\|T_0\|_1=E_0 .
$$

因此算子级数在迹范数下绝对收敛。各项标量核的绝对值之和由 $|q(v)|/(1-r)$ 控制，该函数在矩形上平方可积。控制收敛给出核在 $L^2$ 下的极限，故迹范数级数的和就是 Cauchy 角块。由反三角不等式，

$$
\left|\|C_{1,r,s}\|_1-E_0\right|
\le\sum_{k\ge1}\|T_k\|_1
\le E_0\frac{r}{\sqrt3(1-r)} .
$$

从 $k=2$ 开始求和给出余项上界 $E_0r^2/(\sqrt5(1-r))$。令 $F=T_0+T_1$，其核为 $q+up$。用正交归一的输出向量 $1/\sqrt r$ 及 $\sqrt{12}(u-r/2)/r^{3/2}$ 表示 $F$，两行的标量核为

$$
\sqrt r\,(q+rp/2),\qquad \frac{r^{3/2}}{\sqrt{12}}\,p.
$$

$FF^*$ 在这两个向量张成的空间上的矩阵 $G$ 是两行的 Gram 矩阵。矩阵元为一行与另一行的复共轭之积的积分。两行范数的平方和给出迹。从第一行减去第二行的适当倍数，消去第一行中的 $p$ 项，Gram 行列式保持不变。于是

$$
\operatorname{Tr}G=rB+r^2\operatorname{Re}Z+\frac{r^3}{3}D,\qquad
\det G=\frac{r^4}{12}(BD-|Z|^2).
$$

$G$ 的两个特征值是 $F$ 的奇异值的平方，必要时计入零。将这两个平方根之和平方，得到

$$
\frac{\|F\|_1^2}{rB}
=\frac{\operatorname{Tr}G+2\sqrt{\det G}}{rB}
=1+r\left[\frac{\operatorname{Re}Z}{B}
+\frac1{\sqrt3}\sqrt{\frac D B-\frac{|Z|^2}{B^2}}\right]
+\frac{r^2D}{3B}.
$$

Cauchy–Schwarz 不等式给出 $|Z|^2\le BD$，而 $|p|\le|q|$ 给出 $0\le D\le B$。方括号内的量介于 $-1$ 与 $1+1/\sqrt3$ 之间。对 $0<r\le1/2$，平方比值至少为 $1-r\ge1/2$，且有绝对上界。在此固定区间上对平方根作 Taylor 展开，得到 $\|F\|_1/E_0$ 的一致展开。由 $k\ge2$ 的迹范数余项上界，同一展开适用于 $\|C_{1,r,s}\|_1/E_0$。

当 $s=\infty$ 时，代换 $v=\tan\theta$ 给出 $B=\pi/2$、$D=\int_0^{\pi/2}\cos^2\theta\,d\theta=\pi/4$。由 $\overline q p=(-v+i)/(1+v^2)^2$ 积分得 $Z=-1/2+i\pi/4$。此时 $r$ 的系数为

$$
\frac12\left[-\frac1\pi+\frac1{\sqrt3}\sqrt{\frac14-\frac1{\pi^2}}\right]<0 .
$$

将根式项与 $1/\pi$ 平方比较，严格不等式由 $\pi<4$ 得出，而 $\pi/4=\int_0^1(1+t^2)^{-1}\,dt<1$。因此半直线上首项的相对误差有非零的线性项。由于 $B,D,Z$ 随 $s\to\infty$ 收敛到各自的半直线值，充分大的固定有限 $s$ 也给出非零系数，故相对误差在有限长边上同样无法一致地成为 $o(r)$。

当 $0<r\le s\to0$ 时，由 $0\le s-\arctan s\le s^3/3$ 得 $\|C_{a,L,R}\|_1=\sqrt{rs}\,(1+O(r+s^2))$。当 $r\to0$ 且 $s\to\infty$ 时，有限 $s$ 满足 $\pi/2-\arctan s=\int_s^\infty(1+t^2)^{-1}\,dt\le1/s$，故 $\|C_{a,L,R}\|_1=\sqrt{\pi r/2}\,(1+O(r+1/s))$，其中 $1/\infty=0$。固定 $s>0$ 时，$\sqrt r$ 的首项系数为随 $s$ 严格递增的 $\sqrt{\arctan s}$。

:::

## 有限窗中实际格边的切割代价

沿用先移除截断的精确二阶模型，窗宽参数为 $A>0$。令 $I=(-1,1)$，$P$ 为乘以 $I$ 的示性函数的投影，$K_A$ 为符号 $\mathbf1_{\{\xi>0\}}e^{-2\xi/A}$ 的全线协方差乘子。参考态是 $\sigma=X/W$，其中 $X=(K_AP)^*(K_AP)=PK_A^2P$，$W=\operatorname{Tr}X$。在 $v$ 坐标的 Lebesgue 测度下，酉 Fourier 约定给出 $X$ 在 $I$ 上的核。 [精确模型与 Bloch 纤维](appendix-h-cauchy-crossover.md#sec-ou-cauchy-crossover-model)

$$
\frac1{2\pi}\int_0^\infty e^{-4\xi/A}e^{i\xi(v-v')}\,d\xi
=\frac1{2\pi(4/A-i(v-v'))}.
$$

这是正秩一积分，向量 $v\mapsto e^{i\xi v}$ 在 $L^2(I,dv)$ 上连续依赖于 $\xi$，平方范数为 $2$。因此被积算子的全迹范数为 $(1/\pi)e^{-4\xi/A}$，积分即得 $W=A/(4\pi)$。作坐标变换 $t=Av/4$，对应的酉映射为 $f(v)\mapsto\sqrt{4/A}\,f(4t/A)$。核乘上 Jacobian 因子 $4/A$ 并除以 $W$，得到 $\sigma$ 在宽度归一化坐标中的核

$$
\frac2A\,\frac1{1-i(t-t')},\qquad t,t'\in J_A=(-A/4,A/4).
$$

在 $J_A$ 的一个子区间内于 $t=c$ 切割。令右侧长度为 $L$、左侧长度为 $R$。对右侧输出取 $u=t-c$，对左侧输入取 $v=c-t'$。平移和反射保持 Lebesgue 测度，且 $t-t'=u+v$。因此右上块除去系数 $2/A$ 后为 $C=C_{1,L,R}$。由参考态的自伴性，另一块是它的伴随。在右、左子空间组成的直和上，切割所删去的算子为

$$
\frac2A
\begin{pmatrix}0&C\\ C^*&0\end{pmatrix}.
$$

不带系数的矩阵的平方为 $\operatorname{diag}(CC^*,C^*C)$。取正平方根再取迹，得该次切割在参考态上的全迹范数代价恰为 $(4/A)\|C\|_1$，一侧长度为零时代价为零。 [Cauchy 切割与等长格](appendix-h-cauchy-finite-window.md#sec-ou-cauchy-finite-window-cuts)

有限窗证明先在中心切开，再在一个半窗中选取舍弃端点区域的实际格边。令 $d=1-|v|$、$z=\sqrt d$、$h=\sqrt{\log(eA)/A}$。当 $0<\ell\le1$ 时，普通格的边界为 $z_j=e^{-j\ell/2}$（$0\le j\le n$），其中采用以下任一种取整。

$$
n=\left\lfloor\frac{\log A-\log 2}{\ell}\right\rfloor
\qquad\text{或}\qquad
n=\left\lfloor\frac{\log A}{\ell}\right\rfloor .
$$

充分大的 $A$ 满足 $z_0=1>10h$，且两种取整均给出 $z_n\le\sqrt{2e/A}<10h$。沿 $z_j$ 递减的顺序，记最后一个满足 $z_j\ge10h$ 的边界为 $z_*$。它的下一格边低于 $10h$，故 $10h\le z_*<10e^{\ell/2}h$。端点一侧 $z<z_*$ 的 $t$ 长度为 $m=Az_*^2/4$，半窗其余部分的长度为 $M=A(1-z_*^2)/4$。当 $A$ 充分大时，两者分别为短边与长边，且对 $0<\ell\le1$ 一致有

$$
25\log(eA)\le m<25e\log(eA),\qquad M\sim A/4 .
$$

因此这一次半窗切割的全迹范数代价为

$$
\frac4A\|C_{1,L,R}\|_1
=\frac2A\log(1+2m)+O(A^{-1})
=\frac2A\log\log A+O(A^{-1}).
$$

也可在同一个半窗内取 $\ell=A^{-2}$，于首个普通格边 $d=e^{-\ell}$ 切割。充分大的 $A$ 下，两种取整均包含这条格边。与中心相邻的格长度为 $m=(A/4)(1-e^{-A^{-2}})$，半窗其余长度为 $M=(A/4)e^{-A^{-2}}$。由指数的 Taylor 展开，$m=(4A)^{-1}(1+O(A^{-2}))$，且 $M\sim A/4$。令 $r=m$、$s=M$，使用长边趋于无穷的短边估计，得到全迹范数代价

$$
\frac4A\|C_{1,L,R}\|_1
=\sqrt{2\pi}\,A^{-3/2}\bigl(1+O(A^{-1})\bigr).
$$

这两个代价均针对参考态的一次格边切割。有限窗整体误差还涉及其余切割及交叉证明中的其他逼近误差。 [平方根距离网格与参考态误差](appendix-h-cauchy-finite-window.md#sec-ou-cauchy-finite-window-reference)

两侧长度均有限时，还可使用[有限矩形的几何平均界](appendix-h-cauchy-finite-window.md#lem-ou-cauchy-corner-trace)。
