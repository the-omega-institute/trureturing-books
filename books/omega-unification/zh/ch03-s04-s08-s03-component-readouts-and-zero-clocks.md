# 有理分支读数与零点钟

<a id="mirror-quarter-native-bridge-observation"></a>

**在相同总时长内，中途记录一次正交连通分支，会改变最后重逢的概率吗？** `MODEL` 把[三模相干结点](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-coherent-cut)放到双侧旋子门可以执行的整数壳上。取 24 个有符号 Hurwitz 单位作为正交量子基。在整数寄存器中用 $2x$ 表示测站 $x$。令 $A$ 为实内积为零的测站之间的邻接矩阵，它在[三个正交分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)之内移动。在 §38.18 的六素数编码中，地址 $1001=7\cdot11\cdot13$ 的左右旋子为 $(\bar H,H)$，地址 $30=2\cdot3\cdot5$ 给出逆门。前者在归一化测站上执行 $Vx=\bar Hx\bar H$，其中 $H=(1+i+j+k)/2$。双倍测站的中间和最终旋子乘积均为整数坐标，因为 Hurwitz 单位在乘法下封闭。$V^3=I$，每步的分支标签前进一位，24 个点组成八个三循环。

规定哈密顿量 $\mathsf H=aA+b(V+V^{-1})$，$a,b$ 为实数，取 $\hbar=1$。这里选定的跃迁振幅和探测器给出了有限路径求和实验。任取初态支撑在一个分支上。每个分支含有八个模式。$A$ 保持分支又与等距变换 $V$ 对易，其演化不影响分支概率。置 $B=V+V^{-1}$，则 $B^2=B+2I$。故 $e^{-ibtB}$ 中 $I$ 的系数为 $(e^{-2ibt}+2e^{ibt})/3$，$V,V^{-1}$ 的系数各为 $(e^{-2ibt}-e^{ibt})/3$。三个像分别位于三个分支，对任意初始内部态，到另两个分支的概率各为 $c(t)=4\sin^2(3bt/2)/9$，留在原分支的概率为 $1-2c(t)$。

`ARGUED` 设 $b\ne0$，在 $T=2\pi/(3|b|)$ 读出分支。只在终点探测时，返回原分支的概率为一。若在 $T/2$ 再作一次分支投影并丢弃结果，走完半程后各分支的概率为 $(1,4,4)/9$，以初始分支居首。每个被选中的态又支撑在单个分支上，所以第二程服从相同转移律。重逢时返回原分支的概率为 $(1^2+4^2+4^2)/81=11/27$，另两支各为 $8/27$。推广至任意总时长 $s$ 和 $n$ 个等时段，每段后读取分支，共有 $n-1$ 次中途记录和一次终端读数，最终返回概率为

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

这是每段三态转移矩阵在常量方向上有特征值一、在零和子空间上有特征值 $(1+2\cos(3bs/n))/3$ 的结果。在固定 $s$ 下，$1-P_n(s)=2b^2s^2/n+O(n^{-2})$。此处“观察”的可执行含义是记录分支的投影仪器；它可让同一分支内的八个测站继续相干。单独读到终端频率 $11/27$，也与[其他相干损失机制](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-record-tomography)相容。

<a id="mirror-quarter-native-zero-clock-three-returns"></a>

**同一段钟时能否分辨中途观测与重抽谱纵标？** `MODEL` 在[双侧卦门分支实验](#mirror-quarter-native-bridge-observation)中，校准两段相等的时长 $t$ 和跃迁系数 $b=\gamma$。每次试验从宽度一的带符号泊松零点律独立抽样，独立于初态和分支测量；固定制备机制。写 $F(u)=\mathbb E\cos(u\gamma)$，每个正零点及其负伴合计的权重为 $2/((1+\gamma^2)Z)$，计入重数。冻结的经典 RH 声明给出临界线实部 $1/2$，谱纵标采用实际虚部。把纵标作为跃迁系数是额外的制备。记录两段后是否回到初始分支。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

设 $f=F(3t),g=F(6t)$。同一抽样贯穿两段、只在终点观测时，返回概率为 $P_0=(5+4g)/9$。在中点作一次分支投影并丢弃结果时，每段的分支转移矩阵在零和子空间上的特征值为 $\lambda=(1+2\cos(3\gamma t))/3$。两段保持同一纵标时，返回概率为 $P_1=(1+2\mathbb E\lambda^2)/3$；第二段独立重抽纵标时为 $P_2=(1+2(\mathbb E\lambda)^2)/3$。因此
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
第二个式子度量投影后跨两段的谱关联。第一个式子比较保持同一谱样本时中途是否测量分支，其符号取决于时长。

`CERT` 取 $t=\log(2)/3$。用[前 10142 个表列正高度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)，每个高度留 $3\cdot10^{-9}$ 半径，累加 $Z_n=\sum w_\gamma$、$S_n(u)=\sum w_\gamma\cos(u\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$。配对的 $\xi$ 乘积给出总质量 $Z=\xi'(3/2)/\xi(3/2)$。对 $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$ 的对数导数作区间计算，得 $0.04613592806046257535<Z<0.04613592806046257537$。两种 $u$ 的遗漏分子绝对值都至多为此上端点减去 $\inf Z_n$。用同一 $Z$ 区间除所得分子区间，代入返回率后有
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
在这一个时长设置下，机制的总体返回率区间相距均大于 $0.09198$。若返回频率与真概率之差小于 $0.0459$，取最近区间即可鉴别。在理想投影与独立重复试验的模型下，880 次返回比特已足以使误判概率小于 $5\%$，由 $2\exp(-2\cdot880\cdot0.0459^2)<0.05$。该次数是充分界。[完整谱质量界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

**实际泊松钟何时能完整复现读数？** 上面的两段实验用到宽度一的余弦均值 $F$。取 Lean 中实际非平凡零点的枚举 $\rho_i$（$i\in\mathbb N$），保留正负纵标和解析重数，记 $\gamma_i=\operatorname{Im}\rho_i$。经典 RH 给出 $\operatorname{Re}\rho_i=1/2$。在实宽度参数 $\eta$ 下，记 $w_\eta(i)=1/(\eta^2+\gamma_i^2)$，$Y_\eta(s)=\sum_{i\in\mathbb N}w_\eta(i)\cos(\gamma_i s)$ 为实际迹。物理制备取 $\eta>0$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

::: {.theorem #thm-ou-actual-clock-spectral-average title="归一化实际迹等于全谱余弦平均" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonClockPeriods.actualTrace_normalized_eq_spectral"}
对任意 $\eta,s\in\mathbb R$，按 Lean 的全定义除法约定（除以零得零），有

$$
\frac{Y_\eta(s)}{Y_\eta(0)}
=\sum_{i\in\mathbb N}
  \frac{w_\eta(i)}{\sum_{j\in\mathbb N} w_\eta(j)}\cos(\gamma_i s).
$$
:::

::: proof
在零滞后处，各余弦项都等于一，故 $Y_\eta(0)=\sum_{j\in\mathbb N}w_\eta(j)$。将除以该总质量写入每一项即得等式。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-actual-clock-periods title="实际迹的周期只有零" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonClockPeriods.actualTrace_periodic_iff"}
设 $\eta,T\in\mathbb R$ 且 $\eta>0$。$Y_\eta(s+T)=Y_\eta(s)$ 对每个 $s\in\mathbb R$ 成立，当且仅当 $T=0$。
:::

::: proof
对这条正宽度全谱实际迹，在正滞后处，不可微点恰为素数幂的对数。[素数幂折点定理](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonPrimePowers.classify)

若 $T>0$ 是周期，$\log 2$ 和 $\log 3$ 的折点平移后仍是折点，所以 $2e^T$ 与 $3e^T$ 都是素数幂。两者之差 $e^T$ 是大于一的整数，其任一素因子既须为 $2$ 又须为 $3$，矛盾。若 $T<0$ 是周期，则 $-T$ 是正周期。零平移恒成立。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-actual-clock-strict-visibility title="非零滞后的绝对可见度严格小于一" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonClockPeriods.actualTrace_strict_visibility"}
设 $\eta,s\in\mathbb R$，$\eta>0$ 且 $s\ne0$，则 $\lvert Y_\eta(s)/Y_\eta(0)\rvert<1$。
:::

::: proof
经典 RH 给出半宽度 $\eta=1/2$ 的谱和在零滞后处收敛。正宽度的每项权重均为正，且至多为半宽度对应权重的 $\max(1,1/(4\eta^2))$ 倍。因此总质量有限且为正，除以它便得到概率权重。归一化平均若等于 $+1$，则每个 $\cos(\gamma_i s)$ 都等于 $+1$，余弦加法公式给出整条迹的周期 $s$。平均若等于 $-1$，则每个余弦都等于 $-1$，倍角公式给出周期 $2s$。两种情形都与周期定理矛盾。完整证明由 Lean 内核检查。
:::

宽度一时，$F(s)=Y_1(s)/Y_1(0)$，所以下面的参考比特从单位可见度出发，经谱平均后在非零滞后处的绝对可见度为 $|F(s)|<1$。整条迹的平移周期要求每个滞后的读数都复现。单个读数仍可重复，例如偶性给出 $F(s)=F(-s)$。严格不等式允许读数任意接近一。[书中的近回返见证](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)

<a id="ou-klein64-shared-phase-recovery"></a>

**同一个零点纵标作用在几份参考比特上，才能重新辨认路径？** `MODEL` 在零退相干下，取 Klein64 制备的两个四槽半部 $(a,sa)$，其中 $a=(-1,-1,1,0)$，路径符号 $s=\pm1$ 等先验。归一化后，首比特因子是 $(|0\rangle+s|1\rangle)/\sqrt2$，余下两比特的因子是同一个 $a/\sqrt3$。沿用[上文的宽度一对称带符号泊松律](#mirror-quarter-native-zero-clock-three-returns)，以 [@thm-ou-ch03-imported-rh] 给出的临界线为输入，按重数从实际零点纵标中抽取 $\gamma$，且抽样与 $s$ 独立。装置另行施加相对相位 $\gamma t$，使首比特变为 $|\psi_s(\gamma,t)\rangle=(|0\rangle+s e^{i\gamma t}|1\rangle)/\sqrt2$。每批共用一个未读出的 $\gamma$，给定它后分别制备 $k$ 份首比特。[Klein64 相干参考制备](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433077285)

记 $F(u)=\mathbb E\cos(u\gamma)$。由于纵标律对称，复指数的均值就是 $F(u)$。二进制串 $x,y$ 对应的平均密度矩阵元为

$$
(\rho_s^{(k)})_{xy}=2^{-k}s^{|x|-|y|}F((|x|-|y|)t),
$$

其中 $|x|$ 是汉明重量。相位平均只依赖重量之差，正是[共用纵标的 Toeplitz Gram 规则](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram)在重量指标上的应用。

::: {.theorem #thm-ou-klein64-shared-phase-recovery title="共用对称相位时的三份参考比特判别" status="written-proof" proof="pf-ou-klein64-shared-phase-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D.5, Three-copy reference-bit discrimination with a shared symmetric phase" request="https://github.com/the-omega-institute/trureturing-requests/issues/1567"}
对上述等先验、条件乘积制备，有限份数的公式适用于任意对称的纵标概率律。令 $f=F(t)$、$g=F(3t)$。在每批共用一次抽样时，用 $k$ 份参考比特判别 $s$ 的最优成功率为

$$
\begin{aligned}
P_1=P_2&=\frac{1+|f|}{2},\\
P_3&=\frac12+\frac{\sqrt{15f^2+g^2+6|f(f-g)|}}8 .
\end{aligned}
$$

当 $f=0$ 时，共用抽样有 $P_3=1/2+|g|/8$，逐比特独立重抽则在任意份数下都只能达到 $1/2$。当 $f=0$ 或 $g<f<0$ 时，三份共用抽样的最优成功率可由各比特的局部 Pauli $X$ 测量及其结果乘积达到。
:::

::: {.proof #pf-ou-klein64-shared-phase-recovery}
设 $\Delta_k=\rho_+^{(k)}-\rho_-^{(k)}$。等先验下，判为 $+$ 的效应 $E$ 给出成功率 $1/2+\operatorname{Tr}(E\Delta_k)/2$。在 $\Delta_k$ 的正特征空间上投影使此式最大，由 $\operatorname{Tr}\Delta_k=0$ 得 Helstrom 公式 $P_k=1/2+\|\Delta_k\|_1/4$，其中 $\|\cdot\|_1$ 是迹范数。

矩阵元相减后仅保留奇数重量差。制备态都支撑在对称子空间，取归一化的 Dicke 基 $|D_j^{(k)}\rangle$，即重量为 $j$ 的各计算基矢的等幅叠加。对一份比特，$\Delta_1=fX$。对两份，按重量 $0,1,2$ 排列，差矩阵只有相邻重量之间的元 $f/\sqrt2$，特征值为 $0,\pm f$。对三份，按偶重量 $(0,2)$ 和奇重量 $(1,3)$ 排列，差矩阵的两个对角块为零，偶行奇列的块为

$$
C=\frac14\begin{pmatrix}
\sqrt3 f & g\\
3f & \sqrt3 f
\end{pmatrix}.
$$

差矩阵的非零特征值是 $C$ 的非零奇异值及其相反数。两个奇异值之和的平方为 $\operatorname{Tr}(CC^*)+2|\det C|$，代入即得 $P_3$。

给定 $\gamma,s$，单份 $X$ 读数的均值为 $s\cos(\gamma t)$。三份读数乘积的均值在取谱平均后为 $s(3f+g)/4$，由 $\cos(3u)=4\cos^3u-3\cos u$ 得出。把乘积乘以 $\operatorname{sgn}(3f+g)$ 作为所猜的符号，可达 $1/2+|3f+g|/8$，零均值时任猜。当 $f=0$ 或 $g<f<0$ 时，根号内的式子恰为 $(3f+g)^2$。逐比特独立重抽时，平均态是 $[(I+s f X)/2]^{\otimes k}$，在 $f=0$ 时两种制备都给出 $I/2^k$。
:::

`CERT` 用 Odlyzko 表的前 $10142$ 个正纵标，各取 $3\cdot10^{-9}$ 的包络半径，并沿用上文由配对 $\xi$ 乘积得到的总质量区间 $0.04613592806046257535<Z<0.04613592806046257537$。记 $w_\gamma=2/(1+\gamma^2)$，表内质量和为 $Z_n$。对任意实参数，余下全部余弦分子项的绝对和至多为 $\sup Z-\inf Z_n$，因为每项的绝对值至多为该项的正权重。用该尾界向两侧扩张表内分子区间，再除以同一个总质量区间。以这些输入作 Arb 区间计算得 $F(0.062)>0.0046$ 与 $F(0.065)<-0.0020$，对 $[0.062,0.065]$ 的 $32$ 个等分区间逐个计算则得 $F(3t)<-0.16$。有限总质量给出余弦级数的一致收敛，故 $F$ 连续。介值定理给出至少一个 $t_*\in(0.062,0.065)$ 满足 $F(t_*)=0$。在这样的根处，一份和两份都只有 $1/2$ 的成功率。三份共用纵标时只测各自的 $X$，以乘积的反号判决，最优成功率高于 $0.52$。独立重抽在此处仍给出完全混合态。[全谱尾界与根的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433140470) · [纵标表与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

同一套输入也给出可直接设定的有理时长 $t=13/200$。在此处区间包络为

$$
\begin{aligned}
-0.013563 &< F(t) < -0.002008,\\
-0.189815 &< F(3t) < -0.178260 .
\end{aligned}
$$

于是 $g<f<0$。在这批共用纵标的参考制备中，即使允许对两份作联合测量，成功率也低于 $0.507$。三份只需分别测 $X$，对乘积取反，便以高于 $0.523$ 的成功率达到该三份制备的最优值。这里直接把时长定在区间的有理端点即可。[固定时长的全谱证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433140470)

<a id="ou-klein64-dyadic-route-sign"></a>

**只读实部时，怎样对每个未知相位都辨认出路径符号？** `MODEL` 在前面的 Klein64 参考比特实验中，给定路径符号 $s\in\{-1,1\}$ 和本次共用的相位 $\theta=\gamma t$。现在允许把相位乘以选定的正整数 $k$。读取泡利 $X$ 得到 $\pm1$，其条件均值为 $s\cos(k\theta)$。这一增益是测量模型的设定。我们先比较同一制备下各增益的精确均值，再给出每次至多读三个比特的判别方法。

::: {.proposition #prop-ou-dyadic-route-sign title="实余弦读数的路径符号分离" status="written-proof" proof="pf-ou-dyadic-route-sign" source="Omega Unification, Appendix D.5, Separation of route signs by real cosine readings" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1572"}
取非空有限正整数增益集 $K$，记 $v_2(k)$ 为 $k$ 含有的因子 $2$ 的个数。令 $M=\{(\cos(k\theta))_{k\in K}:\theta\in\mathbb R\}$。两种符号的均值集合 $M$ 和 $-M$相交，当且仅当 $K$ 中出现至多两个不同的 $v_2(k)$。对 $K=\{1,2,4\}$，两集合在最大范数下的距离为 $r$，其中 $r$ 是 $[0,1/2]$ 内方程 $-4r^4+4r^3+9r^2+r-2=0$ 的唯一根。
:::

::: {.proof #pf-ou-dyadic-route-sign}
若正号在相位 $\theta$ 的读数等于负号在 $\phi$ 的读数，余弦和公式说明，每个 $k$ 至少使 $k(\theta+\phi)$、$k(\theta-\phi)$ 之一为 $\pi$ 的奇数倍。乘同一个括号得到奇数倍的增益，两两之比是奇数之比，故其 $v_2$ 相等。反过来，若仅有两个指数 $a,b$，取 $\theta+\phi=\pi/2^a$、$\theta-\phi=\pi/2^b$ 即可。只有一个指数时令 $b=a$。

写 $T(x)=2x^2-1$、$V(x)=(x,T(x),T(T(x)))$。所求距离是 $\|V(x)+V(y)\|_\infty$ 在 $[-1,1]^2$ 上的最小值。令 $u=x+y$、$v=T(x)+T(y)$。第三个坐标展开为 $-2+v^2+8u^2+4vu^2-4u^4$。若三坐标的绝对值均不超过 $d\le1/2$，则第三个坐标至多为 $-2+9d^2+4d^3-4d^4$，因为 $z(2+d-z)$ 在 $0\le z\le d^2$ 上递增。该上界必须至少为 $-d$。所得四次多项式在 $[0,1/2]$ 上严格递增，两端异号，故 $d\ge r$。取 $x,y=(r\pm\sqrt{2+r-r^2})/2$，二者在 $[-1,1]$ 内，三坐标恰为 $(r,r,-r)$，达到下界。
:::

`ARGUED` 数值上 $0.40070306<r<0.40070307$。若每个均值的绝对测量误差都小于 $r/2$，选择最近的符号曲线总能给出正确答案。最近点之间的中点说明，误差等于 $r/2$ 时可能无法判别。将本书引用的经典 RH 冻结声明和兰道公式用于固定 $t\ne0$，每个非零整数频率在正零点上的相位和为 $O(H)$，而高度 $H$ 以下的零点计数为 $\Theta(H\log H)$。由魏尔判据，正零点的相位在圆周上稠密。因此，即使两种符号各自的未知相位都限于实际零点，均值集合间距离的下确界仍为 $r$。[@thm-ou-ch03-imported-rh]

`ARGUED` 还能直接消去隐藏相位。记三个条件均值为 $A=sx$、$B=sT(x)$、$C=sT(T(x))$，两次使用倍角公式给出 $4A^2B-2B-C=s$。以 $4/7$ 的概率在增益 $(1,1,2)$ 上分别读三个条件独立、共用相位的比特，输出读数乘积。以 $2/7$ 或 $1/7$ 的概率分别选增益 $2$ 或 $4$，读一个比特并将符号反转。每次在观察相位前随机选定操作，因而对每个 $s,\theta$，输出的条件期望都是 $s/7$，答对概率都是 $4/7$。各次实验之间可以重抽零点。[判据与推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433492871)

**方向标签要有多可靠，两个增益才分得清正负号？** 在上文的实余弦读数上再记录正交分量。设方向标签取值 $\pm1$，与相位独立，判对概率为 $(1+\beta)/2$。同一未知相位 $\theta$ 在增益 $k=1,2$ 上给出总体复均值 $s(\cos k\theta+i\beta\sin k\theta)$，其中 $s=\pm1$。每个均值允许落入同样大的欧氏误差圆盘。判别符号时，两个候选可以使用不同的隐藏相位。

::: {.proposition #prop-ou-dyadic-orientation-margin title="带不完全方向标签的双增益抗噪半径" status="written-proof" proof="pf-ou-dyadic-orientation-margin" source="Omega Unification, Appendix D.5, Two-gain noise radius with an imperfect orientation label" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1578"}
令 $b=\beta^2$，$0\le\beta\le1$，并令 $b_*=(9+\sqrt{33})/24$。用两个复读数误差模长的最大值作距离，正负符号像之间的半距为
$$
D(\beta)=
\begin{cases}
\beta(\sqrt{b+8}-\beta)/4,& b\le b_*,\\
\sqrt{1+3b}/4,& b\ge b_*.
\end{cases}
$$
误差半径严格小于 $D$ 时符号唯一。达到 $D$ 时，一对最近读数的逐坐标中点同时容许两种符号。
:::

::: {.proof #pf-ou-dyadic-orientation-margin}
设两种符号的相位分别为 $\theta,\phi$，记 $x=|\cos((\theta-\phi)/2)|$，$y=|\cos((\theta+\phi)/2)|$。和角与差角可独立选取，所以 $(x,y)$ 遍历单位正方形。用和差化积公式，两个增益下的半距分别为 $x\sqrt{b+(1-b)y^2}$ 与 $|2x^2-1|\sqrt{b+(1-b)(2y^2-1)^2}$。求其最大值的最小值时，可将 $y^2>1/2$ 换为 $1-y^2$。设 $t=1-2y^2$，则 $0\le t\le1$。记 $a=(1+b-(1-b)t)/2$，$v=b+(1-b)t^2$。对 $b>0$，固定 $t$ 后存在唯一的最优 $x\in(0,1/\sqrt2)$，使递增的 $x\sqrt a$ 与递减的 $(1-2x^2)\sqrt v$ 相等。超过该区间后两个半距都递增。对 $r\ge0$、$a\ge2r^2$，代入 $x=r/\sqrt a$ 可知，此最优半距至少为 $r$ 当且仅当
$$
F=(a-2r^2)^2v-r^2a^2\ge0 .
$$

先取 $b\ge b_*$，$r^2=(1+3b)/16$，于是 $a\ge b\ge2r^2$。直接展开得
$$
64F=(1-b)(2t-1)^2\,\cdot\,
\bigl[4(1-b)^2t^2-2(1-b)(1+3b)t+2b^2+3b-1\bigr].
$$
因 $b_*>3/7$，括号在 $[0,1]$ 上单调不增。它在 $t=1$ 处的值为 $12b^2-9b+1\ge0$。取 $x=y=1/2$ 即达到 $r$。

对 $0<b<b_*$，取 $r=\beta(\sqrt{b+8}-\beta)/4$。这等价于 $b=2r^2/(1-r)$，故 $a\ge b\ge2r^2$，且 $0<r<(1+\sqrt{33})/16<3/7$。代入 $b$ 后，令 $K(t)=4(1-r)^3F/[(1-t)(1+r)(2r-1)]$。消去因子后它是三次多项式，其判别式为
$$
4r^2(8r^2-r-1)(32r^4+28r^3+3r+1)(r+1)^3(2r-1)^3(r-1)^7<0 .
$$
故 $K$ 只有一个实根，且该根为单根。两个端值 $K(0)=r^2(2r-1)(8r^3-7r^2+2r+1)$ 与 $K(1)=8r^3(4r^3-r^2+2r-1)$ 均为负。前者用到凹函数 $1+2r-7r^2$ 在 $[0,1/2]$ 两端均为正。后者用到括号内的函数严格递增，在 $3/7$ 时仍为 $-4/343$。所以 $K$ 在 $[0,1]$ 上为负，$F\ge0$。令 $y=0$、$x=(\sqrt{b+8}-\beta)/4$ 即取等。

在分界点 $b=b_*$，两支所列的相位对都取等。对 $b=1$，任意 $y$ 配 $x=1/2$ 给出半距 $1/2$。对 $b=0$，两项同时为零恰在 $(x,y)=(0,1/\sqrt2)$ 或 $(1/\sqrt2,0)$，故零误差也容许双解。两种符号的像紧致，最近对一定存在，由三角不等式和最近对中点得到误差半径结论。
:::

当 $\beta=1/2$ 时，半径为 $(\sqrt{33}-1)/16\approx0.296535$。当 $\beta=4/5$ 时，最近相位对已换到第二支，半径为 $\sqrt{73}/20\approx0.427200$。[多项式恒等式、判别式与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434282552)

<a id="mirror-quarter-bridge-mixture-two-times"></a>

**只看末端分支，怎样估计三种制备各占多少？** `MODEL` 每次试验先用固定概率 $(w_0,w_1,w_2)$ 选择[三种制备](#mirror-quarter-native-zero-clock-three-returns)之一，依次为只测终点且保持纵标、中点投影且保持纵标、中点投影且重抽纵标。两种时长使用同一组概率，给定机制后的谱抽样及投影均沿用前节的标定。对半段时长 $t_q=\log(q)/3$，写 $f=F(\log q),g=F(\log(q^2))$，则三个纯制备的末端返回率分别为
$$
 P_{0q}=(5+4g)/9,\quad P_{1q}=(15+8f+4g)/27,\quad P_{2q}=(9+2(1+2f)^2)/27 .
$$
只用一个时长时，观测值在二维权重单纯形内部留下一个自由方向。用两个时长，令 $a_q=P_{0q}-P_{2q}$，$b_q=P_{1q}-P_{2q}$，从实测返回率 $y_q$ 得 $z_q=y_q-P_{2q}$。把两行 $(a_q,b_q)$ 依次写作 $(a,b),(c,d)$，相应的 $z_q$ 写作 $z,z'$。只要 $D=ad-bc\ne0$，反演式为
$$
 \widehat w_0=(dz-bz')/D,\quad \widehat w_1=(az'-cz)/D,\quad
 \widehat w_2=1-\widehat w_0-\widehat w_1.
$$
在谱模板精确标定时，各返回率的绝对误差至多为 $\delta$，则各权重绝对误差至多为 $K\delta$。此线性反演的精确最大范数放大倍数为 $K=\max\{|d|+|b|,|c|+|a|,|c-d|+|a-b|\}/|D|$，包括从归一条件求出的第三个权重。

`CERT` 固定第一行 $q=2$。完整宽度一谱在第二行取 $q=3$ 时有 $-0.00772<D<-0.00296$ 且 $54.24<K<150.04$。改取 $q=121=11^2$ 时，第二行三个纯返回率分别位于 $(0.47437,0.48007)$、$(0.59452,0.60031)$、$(0.48814,0.49382)$，且 $0.02074<D<0.02402$、$K<10.88$。两个设置下均独立抽取同一机制混合，前一个时长已足以让三个纯制备给出相异返回率，而第二个时长提供辨认三项比例所需的另一行。

复算时，用前 10142 个正高度的 $3\cdot10^{-9}$ 区间计算 $F$ 的相应余弦分子，逐项加入前节的遗漏质量界。对每一行直接计算 $a_q=(4+12g-8f-8f^2)/27$、$b_q=(4+4g-8f^2)/27$ 和 $a_q-b_q=8(g-f)/27$，再做行列式及 $K$ 的区间运算。若只用此零表重新归一来标定 $(2,121)$ 的模板，其逆放大倍数小于 $9.765$。比较归一前缀和完整谱的六个纯返回率区间，各项误差小于 $0.00331$；非负混合的每个返回率因而也满足同一界。用这个前缀反演完整谱数据时，各权重误差至多为 $9.765(\delta+0.00331)$。前项来自返回率测量，后项是采用有限校准表的确定性预算。[零点表及全谱尾界](#mirror-quarter-native-zero-clock-three-returns)

<a id="ou-klein64-spectral-visibility"></a>

**对比度也未知时，要读多少个谐波才能辨认路径符号？** `MODEL` 在正整数增益上读取 [Klein64 参考位](#ou-klein64-shared-phase-recovery)。先取单一相位，让满对比度的正路径取 $\theta=\pi/4$，负路径取 $\theta=3\pi/4$。前三个均值同为 $(1/\sqrt2,0,-1/\sqrt2)$，第四个均值分别为 $-1$ 与 $+1$。一般地，记带符号可见度为 $u=s(1-\eta)\in[-1,1]$，其中 $s$ 为输运符号，$\eta$ 为相干损失比例。设各增益使用同一组至多 $m\ge1$ 个相位与同一组正权 $w_\ell$，权重之和为一。第 $k$ 个均值为 $y_k=u\sum_\ell w_\ell\cos(k\theta_\ell)$。零增益能直接读出 $u$，这里仅使用正增益。

::: {.lemma #lem-ou-visibility-flat-floor title="接触点格拉姆矩阵的谱底重数" lean="D5/S3/Observer/Tomography/ToeplitzFlatFloorMultiplicity.toeplitz_flat_floor_multiplicity"}
取 $M<N+1$ 个单位复接触点 $z_r$、正权 $a_r$ 和实数 $\omega$。以 $0\le j,k\le N$ 编号，元素为 $\omega\delta_{jk}+\sum_r a_r z_r^j\overline{z_r^k}$ 的矩阵等于 $\omega I$ 加上分析矩阵（元素为 $\sqrt{a_r}\,\overline{z_r^j}$）的伴随与自身的乘积。它的最小谱值为 $\omega$，对应特征空间的维数至少为 $N+1-M$。
:::

::: {.proof #pf-ou-visibility-flat-floor}
分析矩阵 $C$ 将 $N+1$ 维输入映入 $M$ 维输出，其核的维数至少为 $N+1-M$。在核上，平移后的矩阵恰为数乘 $\omega$。任一方向上的二次型都至少为 $\omega$ 乘以该向量的模方，因为余项为 $\|Cx\|^2$。完整证明由 Lean 内核检查。
:::

::: {.proposition #prop-ou-klein64-spectral-visibility title="由连续谐波恢复带符号可见度" lean="D5/S3/Observer/Tomography/CosineVisibility.recover_visibility_as_negative_median D5/S3/Observer/Tomography/CosineVisibility.visibilityEstimate_error D5/S3/Observer/Tomography/CosineVisibility.visibility_minimax_lower D5/S3/Observer/Tomography/CosineVisibility.visibility_first_gains_collision"}
将对称矩阵 $A$ 的行列从 $0$ 编到 $4m$，令对角元为零，非对角元为 $y_{|i-j|}$。则 $u=-\operatorname{median}\lambda(A)$。若各均值的绝对误差至多为 $\epsilon\ge0$，所有估计方法中最小的最坏绝对误差为 $\min(4m\epsilon,1)$。只给前 $4m-1$ 个正增益时，正负两种单位可见度能产生完全相同的无噪声读数。
:::

::: {.proof #pf-ou-klein64-spectral-visibility}
写 $G_{ij}=\sum_\ell w_\ell\cos((i-j)\theta_\ell)$。由余弦差角公式，每个相位贡献两个外积，分别由分量为 $\cos(j\theta_\ell)$ 与 $\sin(j\theta_\ell)$ 的向量给出。因此 $G$ 的秩至多为 $2m$，对角元全为一。由 $A=u(G-I)$，它的 $4m+1$ 个特征值中至少有 $2m+1$ 个等于 $-u$，对 $u=0$ 亦然。加入噪声后，扰动矩阵每行元素的绝对值之和至多为 $4m\epsilon$，其谱范数和中间特征值的位移均受此数控制。若 $4m\epsilon<1$，将恢复值截到 $[-1,1]$ 内。否则直接估计为零。

为证明误差界可达，将除一以外的 $(4m+1)$ 次单位根分为两组，每组 $m$ 对共轭根，在本组内每对权重为 $1/m$。对所有 $1\le k\le4m$，两组根的 $k$ 次幂总和为 $-1$。每对根只取一次余弦，所以第一组取可见度 $+h$、第二组取 $-h$ 时，前者减后者的每个读数都等于 $-h/(2m)$。取 $h=\min(4m\epsilon,1)$，两组读数的中点与两者均相容，任何估计在其中一组上的绝对误差至少为 $h$。考察无噪声情形时，改用 $z^{4m}=-1$ 的全部 $4m$ 个根，依旧分组。对 $1\le k<4m$，它们的幂和为零，故两种相反符号给出相同的读数。

完整证明由 Lean 内核检查。
:::

`ARGUED` 若已知 $|u|\ge v_0>0$ 且 $v_0\le1$，保证辨清符号的精确条件为 $\epsilon<v_0/(4m)$。取等号时，令 $h=v_0$ 即得上述中点歧义。在本书引入的经典 RH 下，固定 $t\ne0$，由兰道公式，到高度 $H$ 为止，正零点纵坐标的每个固定非零谐波之和为 $O_{k,t}(H)$。零点数的量级为 $\Theta(H\log H)$，因此韦尔判据给出相位 $\gamma t$ 模 $2\pi$ 的稠密性。若实验允许从这些相位中选取原子并指定权重，即可任意逼近上述极端配置。对权重已定的无穷[零点谱格拉姆矩阵](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram)，还须控制秩或谱尾。此处测得输运相对于参考位的符号。要比较两条路径的固有时，还需独立的时钟读数。 [@thm-ou-ch03-imported-rh]

**完整零点钟能保住相对传播的符号吗？** `MODEL` 沿用
[共用相位的 Klein64 参考比特](#thm-ou-klein64-shared-phase-recovery)。
令路径符号 $s=\pm1$ 的均值 $u\in[-1,1]$ 表示两种相对传播的有符号可见度。
独立于 $s$ 抽取带符号的零点纵标 $\gamma$，按重数给每次出现分配质量
$1/((1+\gamma^2)Z)$。在临界线上，按共轭对写出 $\xi(1/2+z)$ 的乘积，
在 $z=1$ 取对数导数，得到

$$
Z=\sum_{\gamma}\frac{1}{1+\gamma^2}=\frac{\xi'(3/2)}{\xi(3/2)}.
$$

在探测时长 $t$，增益 $k$ 将相位乘为 $kt\gamma$。令
$F_k(t)=\mathbb E\cos(kt\gamma)$，则参考比特的 Pauli $X$ 条件均值是
$s\cos(kt\gamma)$，平均读数是 $y_k=uF_k(t)$。[本书采用的经典 RH 结论][ou-full-clock-rh]

::: {.proposition #prop-ou-full-clock-transport-sign title="全谱零点钟的符号与标定" status="written-proof" proof="pf-ou-full-clock-transport-sign" source="Omega Unification, Appendix D.5, Transport sign and calibration on the full zero clock" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1575"}
对任意对称相位概率律，令 $F_k$ 为其实余弦矩，$F_0=1$。
正偶数 $K$ 给出 $n=K+1=2q-1$。在指标 $0,\ldots,K$ 上，
归一化 Toeplitz Gram 矩阵为 $G_{ab}=F_{|a-b|}$。
令 $B=u(G-I)$，即对角线为零、其余项为读数 $y_{|a-b|}$。
若 $\widehat u$ 是 $B$ 的中位特征值取负，则

$$
\widehat u=u(1-\lambda_q(G)),
$$

其中 $\lambda_q$ 从大到小计数。若保留 $j$ 个共轭相位对（余弦原子），
遗漏质量为 $\delta$，则当 $q>2j$ 时，

$$
0\le\lambda_q(G)\le\frac{n\delta}{q-2j}.
$$

标定时可用任意整数 $K\ge1$。若某个相位原子质量至少为 $p\in(0,1]$，
则 $c=\max_{1\le k\le K}|F_k|$ 满足尖锐下界

$$
c\ge\max\!\left(0,\frac{(K+1)p-1}{K}\right).
$$

若向量 $(F_k)_{k=1}^K$ 已知且 $c>0$，每项读数的加性误差绝对值
至多为 $\varepsilon\ge0$，则估计 $u\in[-1,1]$ 的最坏情形绝对误差
最小为 $\min(1,\varepsilon/c)$。
:::

::: {.proof #pf-ou-full-clock-transport-sign}
减去 $I$ 将 $G$ 的特征值整体平移。$u<0$ 时，乘以 $u$ 反转排序，
而 $q$ 位于奇数列的中央。故两种非零符号都满足
$\widehat u/u=1-\lambda_q(G)$，$u=0$ 时估计也为零。

相位 $\theta$ 的一对共轭点贡献
$\cos((a-b)\theta)=\cos(a\theta)\cos(b\theta)+\sin(a\theta)\sin(b\theta)$。
这是两个外积之和，因而半正定，秩至多为二。保留部分的秩至多为 $2j$。
遗漏矩阵 $T$ 半正定，且对角元都是 $\delta$，故迹为 $n\delta$。
秩扰动的特征值交错给出 $\lambda_q(G)\le\lambda_{q-2j}(T)$。
后者至多是最大的 $q-2j$ 个特征值的均值，故至多为 $n\delta/(q-2j)$。
对任意可数纯原子纵标律，固定 $j$，令偶数 $K$ 趋于无穷，右端趋于
$2\delta$。再增大 $j$ 使 $\delta$ 趋于零，便得到与时长无关的一致收敛。

令 $n=K+1$，把非负 Fejér 核
$L_n(x)=|\sum_{a=0}^{n-1}e^{iax}|^2/n$ 的中心移到该原子。
由于 $L_n(0)=n$，其积分至少为 $np$。对称性使傅里叶系数为实数。
展开核，用三角不等式将积分上界写为
$1+2c\sum_{k=1}^{K}(1-k/n)=1+Kc$，即得下界。
若 $p\ge1/n$，在单位根 $1$ 处放质量 $p$，在其余 $n$ 次单位根上
均分剩余质量，每项前 $K$ 阶系数均为 $(np-1)/K$。
若 $p\le1/n$，用全部 $n$ 次单位根上的均匀律，前 $K$ 阶系数全为零。
两种分布都关于共轭对称。

取 $|F_k|=c$ 的坐标，用读数除以 $F_k$ 后截到 $[-1,1]$，误差至多为
$\varepsilon/c$。恒估为零给出误差上界 $1$。反过来，令
$m=\min(1,\varepsilon/c)$，则 $u=\pm m$ 都允许观测向量为零。
任何估计在这两个值中至少对一个误差不小于 $m$。
:::

`CERT` 取 $K=4$、$t=1/8$，全谱中位值 $\lambda_3(G)>1.15495$，
所以对任意非零 $u$，无误差的中位估计都会反转其符号。
证书用前 10142 个正纵标及其共轭，保留全谱的归一化分母 $Z$。
保留矩阵的前五个矩分别距
$(99422,-19445,-10809,8489,13036)/10^5$ 不到 $10^{-5}$。
相应整数 Toeplitz 矩阵减去 $115500 I$ 后，顺序主子式的符号为
$(+,-,-,+,+,+)$，其中含空子式。两次变号给出两个负特征值，
所以近似矩阵缩放后的中位值大于 $1.155$。
每行的绝对误差和小于 $5\cdot10^{-5}$，也界定了特征值的扰动。
补回遗漏的半正定项只会抬高中位值。[全谱反转证书][ou-full-clock-tail]

`CERT` 在 $t=4/25$，同一保留矩阵的中位值低于 $0.85005$，
加上遗漏矩阵的迹仍小于 $0.88$，故全谱中位值也低于 $0.88$。
将 $[1/8,4/25]$ 分成 32 个子区间，对各段的首阶保留余弦和作区间包围，
再加遗漏质量，所得上界均低于 $-0.13$。由于总质量有限，各矩的余弦级数
一致收敛，故中位值随 $t$ 连续。区间内部必有一点使 $\lambda_3(G)=1$，
此时所有 $u$ 的中位读数都为零，首阶增益仍满足 $F_1<-0.13$。
[中位读数消失的数值证书][ou-clock-blind]

`CERT` 余项界给出两组对所有时长都成立的充分增益数。
$K=198$、$j=15$ 时，$\lambda_q(G)<0.998226$，足以在无误差时保住符号。
$K=40{,}568$、$j=4{,}307$ 时，$\lambda_q(G)<0.038174$，
也就是非零可见度的相对偏差小于 $0.038174$。[全谱尾质量证书][ou-full-clock-tail]

已知 $F_k(t)$ 时，可以直接用标定系数的符号和大小恢复可见度。
例如，在同一 $t$ 用已知 $u=1$ 的参考制备，就能分别标定这些系数。
首个正纵标单独占有的概率质量大于 $0.10794876$。
映到相位后，重合只会增加该原子的质量。由 Fejér 界，
在任意时长，前九个增益至少有一个满足 $|F_k(t)|>0.00883196$。
相对传播的有符号可见度由这些比特读数估计。比较两条路径的固有时
需要另行比较时钟。[首纵标质量与九项标定界][ou-clock-calibration]

[ou-full-clock-rh]: ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh
[ou-full-clock-tail]: https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434023840
[ou-clock-calibration]: https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434047808
[ou-clock-blind]: https://github.com/the-omega-institute/trureturing-requests/issues/1575#issuecomment-7434113379

<a id="mirror-native-bridge-signed-revival"></a>

**任意多次分支读数都相同，两种传播还能在终点分开吗？** `MODEL` 在[24 个有符号测站](#mirror-quarter-native-bridge-observation)上比较两个作用。一个是双侧门 $Vx=\bar Hx\bar H$，满足 $V^3=I$。另一个是左乘 $Sx=Hx$，满足 $S^3=P$，其中 $P|x\rangle=|-x\rangle$ 对换对跖点。两者都将分支前移一位。对 $Z=V,S$ 分别取哈密顿量 $aA+b(Z+Z^{-1})$。初态位于一个给定分支，每次投影只读分支。

`ARGUED` $P$ 与分支投影及两种演化均对易。在 $P=+I$ 的子空间上，$S$ 满足与 $V$ 相同的三循环恒等式。在 $P=-I$ 的子空间上改用 $-S$，它的立方也是 $I$，只把耦合 $b$ 的符号翻转。每段到各分支的概率仅依赖 $\sin^2(3bt/2)$，而分支探测消去两个奇偶子空间之间的交叉项对概率的贡献。每次分支记录后，给定结果的态又支撑在单一分支。因此两种传播在任意指定的读数时刻都给出相同的整串分支记录分布。

改在终点分辨有符号测站。设 $a=0$、$b>0$，等待 $\tau=2\pi/(3b)$，中途保持相干。写 $\Pi_\pm=(I\pm P)/2$、$\omega=e^{2\pi i/3}$。双侧门演化为 $\omega I$，左乘演化为 $\omega\Pi_++\bar\omega\Pi_-$。输入 $|1\rangle$ 时，前者读到 $|-1\rangle$ 的概率为零，后者为 $|\omega-\bar\omega|^2/4=3/4$。等先验下，单次最优测量的错误率是 $(2-\sqrt3)/4$。理由是两输出态的内积绝对值最小为 $1/2$，由两个奇偶分量等重的输入达到，随后用二元纯态的 Helstrom 测量。

两次并行调用还可完全区分。令 $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$，制备 $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$。两个探针各自在同一初始分支。忽略已知公共相位，三项在两种演化下的相对相位为 $1,\omega,\omega^2$，所以两输出的内积为零。这个检验要求保留对跖点的相干性，并在终点联合测量两个探针。

<a id="ou-klein64-resonant-phase-readout"></a>

**三次读数能消去同一随机相位，同时保留输运符号吗？** `MODEL` 在 [Klein64 参考位实验](#ou-klein64-shared-phase-recovery)中，令两条路线的符号 $s=\pm1$ 等可能，可见度大小为 $0\le v\le1$。每次试验共用一个隐藏相位 $\theta$，在给定 $s,\theta$ 时独立制备各参考位。正整数增益 $k$ 在试验前选定，该位沿泡利 $X,Y$ 轴的读数均值分别为 $sv\cos(k\theta)$、$sv\sin(k\theta)$，沿 $Z$ 轴的均值为零。先想象增益 $1,1,2$ 的三个钟面。前两根指针的角度相加，恰好追上第三根指针。怎样用每根指针一次二值读数检验这个关系？

::: {.proposition #prop-ou-klein64-resonant-phase-readout title="共用相位的三参考位共振判别" status="written-proof" proof="pf-ou-klein64-resonant-phase-readout" source="Omega Unification, Appendix D.5, Resonant sign discrimination with three common-phase reference bits" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1577"}
固定三个正整数增益。允许任意联合测量，先对两种符号的正确率取平均，再取所有相位中的下确界。若重排后 $c=a+b$，这个最坏正确率的最大值为 $1/2+v^3/8$。其余三元组以及任何一个或两个正增益的最大值均为 $1/2$。
:::

::: {.proof #pf-ou-klein64-resonant-phase-readout}
若 $c=a+b$，按增益 $(a,b,c)$ 的次序，等概率选择 $XXX,XYY,YXY,YYX$ 四组测量轴中的一组。将三个正负读数相乘，选中最后一组时再反号，用结果猜 $s$。展开 $\Re[e^{ia\theta}e^{ib\theta}e^{-ic\theta}]=1$ 即得这四个带符号的乘积项。因此对每个相位，输出的条件均值均为 $sv^3/4$，判断正确的概率为 $1/2+v^3/8$。

任一测量的最坏正确率至多为它在均匀相位下的均值。对 $d\le3$ 个参考位和计算基二进制字 $x$，记 $q(x)=\sum_j k_jx_j$。均匀相位平均后，密度矩阵只保留 $q(x)=q(y)$ 的元素，值为 $2^{-d}(sv)^{d_H(x,y)}$，其中 $d_H$ 是汉明距离。只有奇距离能区分符号。距离一会改变正增益之和。距离三要求两个互补子集的增益和相等，即一项等于其余两项之和。按 $c=a+b$ 排序时，仅有无序字对 $110,001$ 满足条件。两种符号的平均密度矩阵之差仅在这对非对角位置取 $v^3/4$，迹范数为 $v^3/2$。由等先验二元判别公式得到上述上界。其余情形的平均态相同，公平猜测达到上界 $1/2$。
:::

`ARGUED` 现在保留增益 $1,1,2$ 和四组测量轴，允许三个相位分别取 $\theta_1,\theta_2,\theta_3$。乘积输出的条件均值变为 $sv^3\cos(\theta_1+\theta_2-2\theta_3)/4$。在本书的经典 RH 输入下，按 $1/(1+\gamma^2)$ 给每个带符号零点纵坐标赋权并归一化，令 $F(t)=\mathbb E\cos(t\gamma)$。每一组共用一次抽样，各组相互独立。三个位全共用、仅前两位共用、仅第三位与其中一位共用，以及三位全部重抽，对应的均值依次为 $sv^3/4$ 乘以 $1,\ F(2t)^2,\ F(t)^2,\ F(t)^2F(2t)$。 [@thm-ou-ch03-imported-rh]

`CERT` 在校准试验中记录所制备的符号 $s$，以 $s$ 乘以带符号的乘积输出作为分数，并取 $v>0$。该分数的均值为上述条件均值再乘以 $s$。若重新公平抽取符号并隐藏标签，单看乘积的正负始终等可能。取 $t=1/8$。使用前 $10142$ 对纵坐标的公布误差，以 $\xi'(3/2)/\xi(3/2)$ 归一化，并以遗漏的总权重夹住余下的每个余弦和，得 $-0.004566<F(t)^2F(2t)<-0.003608$。因此三次独立重抽的平均分数为负，全共用的平均分数为正。若全共用与全重抽的试验占比分别为 $q,1-q$，记 $B=F(t)^2F(2t)$，平均分数在 $q_*=-B/(1-B)$ 过零，且 $0.00359<q_*<0.00455$。这个读数可以检验参考位是否共用一个零点。比较两条路径经历的固有时，还需时钟读数。[零点区间与复算程序](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434243963)

<a id="mirror-quarter-zero-clock-frequent-observation"></a>

**在固定总时长内越来越频繁地读出分支，两种零点钟是否都会回到出发分支？** `MODEL` 沿用[双侧卦门与零点钟](#mirror-quarter-native-zero-clock-three-returns)。总时长为 $s\ne0$，分为 $n$ 个等时段，各段末端作理想分支投影。给每个正纵标及其负伴以概率 $2/[Z(1+\gamma^2)]$，按重数计，$Z$ 为全部配对权之和。令 $\lambda(x)=(1+2\cos x)/3$。给定纵标时，转移矩阵在零和子空间的特征值为 $\lambda(3s\gamma/n)$。整程保留同一次抽样与逐段独立重抽的返回率分别为

$$
P_{\rm keep}=\tfrac13+\tfrac23\mathbb E[\lambda(3s\gamma/n)^n],\qquad
P_{\rm draw}=\tfrac13+\tfrac23[\mathbb E\lambda(3s\gamma/n)]^n.
$$

`ARGUED` 在完整谱上，保持纵标使 $P_{\rm keep}\to1$，逐段重抽使 $P_{\rm draw}\to1/3$。两者还有可比较的速率。固定 $s$ 时，
$$
1-P_{\rm keep}\sim\frac{|s|}{Z\sqrt{3\pi}}\frac{\log n}{\sqrt n},
\qquad P_{\rm draw}-\tfrac13=n^{-|s|/Z+o(1)}.
$$

对第一式取 $L=\sqrt n$。[正纵标计数公式](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出 $N(T)\sim T\log T/(2\pi)$。在任意紧区间 $0<\varepsilon\le y\le R$，测度 $(L/\log L)\Pr(|\gamma|/L\in dy)$ 弱收敛到 $dy/(\pi Z y^2)$。令 $y=|\gamma|/L$，则 $1-\lambda(3sy/L)^n$ 局部一致趋于 $1-e^{-3s^2y^2}$。由 $|\lambda|\le1$ 及幂差分解，该核全局受 $\min(2,3s^2y^2)$ 控制。用同一计数公式分部求和，缩放后的两端积分分别为 $O_s(\varepsilon)$ 和 $O((1+\log R)/R)$。因而可取极限，使用 $\int_0^\infty(1-e^{-3s^2y^2})\,dy/y^2=|s|\sqrt{3\pi}$ 得首式。对第二式，将同一计数代入中心余弦核，得 $1-\mathbb E\cos(u\gamma)\sim |u|\log(1/|u|)/(2Z)$，其中 $\int_0^\infty(1-\cos y)\,dy/y^2=\pi/2$。代入 $u=3s/n$ 后取 $n$ 次幂即得。全程使用同一测量，极限的分化来自纵标跨时段的关联。

<a id="mirror-quarter-zero-clock-memory-scale"></a>

**记录次数增加时，同一个零点钟要保留多少段，才能在终点看出记忆？** `MODEL` 保持[逐段读取分支](#mirror-quarter-zero-clock-frequent-observation)的装置、完整配对谱和非零总时长 $s$。每 $k$ 段共用同一次纵标抽样，各块独立重抽，取 $k\mid n$。令 $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$。全部 $n/k$ 个块的转移矩阵在零和子空间上相乘，返回概率为 $(1+2\theta_{n,k}^{\,n/k})/3$。

`ARGUED` 记 $C_s=|s|\sqrt{3/\pi}/Z$。当 $k/(\log n)^2$ 分别趋于零、有限正数 $v$ 和无穷时，返回率分别趋于
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
因此固定总时长和同一观测频率后，只改变跨段复用同一纵标的次数便能产生三种极限。

对于 $k\to\infty$，取 $L=n/\sqrt k$。把纵标写为 $Ly$ 时，单块核为 $1-\lambda(3sy/\sqrt k)^k$。它局部一致趋于 $1-e^{-3s^2y^2}$，且受 $\min(2,3s^2y^2)$ 控制。用前节的缩放计数及尾界，得 $1-\theta_{n,k}\sim C_s\log(L)/L$。这是趋零量，取 $n/k$ 次幂后的指数主项为 $-C_s\log(n/\sqrt k)/\sqrt k$。在临界尺度上 $\log(n/\sqrt k)\sim\log n$。若 $k=K$ 固定，令 $S_K$ 为 $K$ 个独立均匀取值于 $\{-1,0,1\}$ 的整数之和，$\lambda(x)^K=\mathbb E\cos(x S_K)$。代入中心余弦核的短时式，得 $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$。因 $\mathbb E|S_K|>0$，有界块长也给出第一种极限。

<a id="ou-clock-sharing-separable"></a>

**时钟之间的成对关系相同，分处两间实验室的观察者还能读出什么？** `MODEL` 在 [Klein64 参考位实验](#ou-klein64-shared-phase-recovery)中，比较等先验的两种制备。制备 I 以 $1/3$ 的概率让三个位共用一个时钟，其余试验中三次独立抽样。制备 II 每次等概率选一对共用，余下一位独立抽样。任意指定的一对在两种制备下都以 $1/3$ 的概率共用。每次试验另抽一个独立公平的路线符号 $s=\pm1$ 并隐藏。对可见度 $0<v\le1$，各位在给定符号和纵坐标后独立制备，其密度矩阵的对角元均为 $1/2$，右上元为 $sv e^{-it\Gamma}/2$。各独立抽样使用同一个对称谱律。增加第四位时，让它复用第三位的纵坐标，并独立制备其量子态。

::: {.proposition #prop-ou-clock-sharing-separable title="隐藏路线符号后辨别时钟共用的最优正确率" status="written-proof" proof="pf-ou-clock-sharing-separable" source="Omega Unification, Appendix D.5, Optimal discrimination of clock sharing with a hidden route sign" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1583"}
只用原三个位，最优正确率为 $1/2$。令 $F(t)=\mathbb E\cos(t\Gamma)$，以 $c,e,f,g$ 依次表示 $F(t),F(2t),F(3t),F(4t)$，并置
$$
 A=(1-e)(1+e-2c^2),\qquad B=c(2ce-c-f),\qquad C=g-e^2-2cf+2c^2e .
$$
四位联合测量的最优正确率为 $1/2+v^4G/96$，其中 $G=|A|+2|B|+|C|$。将四个位任意分给两个非空实验室，允许室内联合测量、室间经典通信，即可达到此值。若测量的每个效应都在四个位上完全可分，最优正确率为 $1/2+v^4 L/96$，其中
$$
 L=\max_{-1\le r\le1}\left(\sqrt{A^2+B^2+2ABr}+\sqrt{B^2+C^2+2BCr}\right).
$$
选定四个赤道轴逐位测量即可达到 $L$ 对应的正确率。两种最优值相等当且仅当 $B=0$ 或 $AC\ge0$。
:::

::: {.proof #pf-ou-clock-sharing-separable}
公平符号平均消去计算基中所有奇汉明距离的矩阵元。距离为零或二时，矩阵元至多涉及两个抽样，其联合律在两种制备下相同。因此原三位的平均态相同。四位之差 $\Delta=\rho_{\rm I}-\rho_{\rm II}$ 仅在互补二进制字之间可能非零。第三、四位指数符号相反时，它们的相位抵消。对余下四对选择使最后两项指数符号均为负的方向。前两项依次取 $++,+-,-+,--$ 时，矩阵元为 $v^4(A,B,B,C)/48$。例如 $++$ 时全共用的相位因子为一，仅共用一对的三项之和为 $e^2+2c^2$，全重抽项为 $c^2e$。每个互补字对形成一个二阶块，两个特征值为该矩阵元及其相反数。等先验正确率 $1/2+\|\Delta\|_1/4$ 遂给出联合上界。

两间实验室可先各自投影到本地字与其补字张成的平面。这保留了所有相关相干项。交换平面编号后，两个逻辑位至多剩下两对互补相干项。其符号分别由两个赤道测量角的和与差匹配。两角可独立选取以实现所需的和与差，然后比较两位结果的乘积，即可在每块达到最优正确率。

现在将完全可分测量的所有效应细分为带正权的秩一乘积效应。单位乘积向量在各互补字对上的振幅乘积具有同一模长，至多为 $1/16$，各单比特取赤道态时可达。四个非零项的相位给出一个可调的整体相位与两个单位复数 $x,y$，相对系数为 $1,x,y,xy$。所有细分效应的迹之和为 $16$，故总变差的相应上界由 $\max_{|x|=|y|=1}|A+B(x+y)+Cxy|$ 给出。具体地，每个单位乘积向量上的 $|\langle\Delta\rangle|$ 至多为该最大值的 $2v^4/(16\cdot48)$ 倍。选择取到最大值的赤道乘积基时，翻转任一读数仅改变总符号，各项均可达界。先对 $y$ 求最大值得 $|A+Bx|+|B+Cx|$，令 $r=\Re x$ 即得 $L$。当 $B\ne0$ 且 $AC<0$ 时，两项取到各自上限所需的 $r$ 互为相反数，其余情形可同时取到。
:::

`CERT` 对本书经典 RH 输入的全体带符号零点，按 $1/(1+\gamma^2)$ 赋权并归一化。取 $t=\log3$ 得 $A>0,B<0,C>0$，逐位读数达到联合最优值。取 $t=\log5$ 得 $A>0.5711,-B>0.1289,-C>0.1632$。记 $a=|A|, b=|B|, d=|C|$。将两项三角不等式的差分别有理化，在 $AC<0$ 时得 $G-L\ge2\min(ab/(a+b),bd/(b+d))$（此处 $a,b,d>0$）。因此此时两室联合与逐位可分测量的最优正确率之差超过 $0.0015v^4$。计算以区间包住前 $10142$ 对纵坐标，用归一化总质量控制全部遗漏项。这里辨别的是时钟共用方式，比较两条路线的固有时还需独立读数。 [@thm-ou-ch03-imported-rh] [全谱复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434628734)

<a id="mirror-quarter-zero-clock-height-scale"></a>

**同样逐段重抽，有限零点表和完整谱为什么会给出不同的返回率？** `MODEL` 在[频繁分支读出](#mirror-quarter-zero-clock-frequent-observation)中，每次独立抽样只取 $0<\gamma\le H$ 的零点对，并用这段目录自己的权重和 $Z_H$ 归一。令 $\mathbb E_H$ 表示这种抽样，$m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$。终点返回率为 $(1+2m_{n,H}^{\,n})/3$。总时长 $s\ne0$ 固定。

`ARGUED` 同时增加观测次数 $n$ 和截止高度 $H$。若 $H\log H/n\to v$，其中 $0\le v\le\infty$，则
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
无穷端点的指数因子按零计。临界高度约为常数倍的 $n/\log n$。若只用一份固定且非空的零点目录，返回率趋于一。

证明从截断谱二阶矩开始。因为 $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$，有 $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$。当 $H=o(n)$，余弦的二阶展开在全部保留纵标上一致，故 $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$。这给出有限 $v$ 的结论。对于 $H\log H/n\to\infty$，只用 $h=\min(H,n/\sqrt{\log n})$ 以下的非负损失；$h=o(n)$ 且 $h\log h/n\to\infty$，这部分已使 $n(1-m_{n,H})\to\infty$。同时 $m_{n,H}\to1$，因为先固定一个有限低频目录再控制其上方的完整谱尾即可。于是 $m_{n,H}^{\,n}\to0$。此界使用投影后逐段独立重抽的机制，故实验上可分别调节可用谱带和观测频率。

<a id="mirror-quarter-short-time-clock-cutoff"></a>

**时延缩短时，四份参考比特能分辨什么？** `MODEL` 沿用[四比特时钟共用实验](#prop-ou-clock-sharing-separable)，第四个时钟复用第三次抽样。可见度 $0<v\le1$ 在整个实验中固定。每次试验独立抽取一个公平隐藏符号，由四个比特共用。记 $P_{\rm joint}$ 为联合测量所能达到的最大成功率，每一种两实验室分割都有协议达到该值。记 $P_{\rm sep}$ 为四个位点采用完全可分测量时的最大成功率。所辨别的标签是时钟的共用方式。

::: {.proposition #prop-ou-short-time-clock-cutoff title="短时二分优势与移动截断边界" status="written-proof" proof="pf-ou-short-time-clock-cutoff" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D.5, Short-time bipartite advantage and moving-cutoff boundary" request="https://github.com/the-omega-institute/trureturing-requests/issues/1583"}
前述[四比特判别命题](#prop-ou-clock-sharing-separable)给出 $P_{\rm joint}-P_{\rm sep}=v^4(G-L)/96$。其中 $A,B,C$ 由 $F(t),F(2t),F(3t),F(4t)$ 决定。下文的 $C_H$ 将同一公式应用于重新归一后的截断时钟。

对完整的成对零点钟，正纵标按重数计数，权重为 $2/((1+\gamma^2)Z)$，其中 $Z=\xi'(3/2)/\xi(3/2)$。当 $t\downarrow0$ 时，

$$
P_{\rm joint}-P_{\rm sep}
\sim \frac{v^4}{48Z^2}t^2\log^2(1/t).
$$

任意固定的有限对称正权谱，只要含有至少两个不同绝对值的纵标，就存在充分小的正 $t$ 区间，使 $P_{\rm joint}=P_{\rm sep}$ 恒成立。

对移动截断 $H=H(t)$，保留 $0<\gamma\le H$ 并重新归一。令 $\ell=\log(1/t)$，若 $Ht/\ell\to y\in(0,\infty)$，则第四谐波系数满足

$$
\frac{C_H}{t}\longrightarrow
\frac{1}{\pi Zy}-\frac{\log(729/256)}{2Z}.
$$

写成

$$
y_* = \frac{2}{\pi\log(729/256)},
$$

当 $y<y_*$ 时两种最优值相等，当 $y>y_*$ 时联合测量严格占优，两者均在充分小的 $t$ 下成立。在 $y=y_*$ 处，结论取决于 $H(t)$ 的更细尺度。
:::

::: {.proof #pf-ou-short-time-clock-cutoff}
沿用[四比特命题](#prop-ou-clock-sharing-separable)的互补字块证明和成功率判据。两个最优成功率相等的充要条件是 $B=0$ 或 $AC\ge0$。

对完整时钟，使用书中[已发表的临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)以及[黎曼--冯·曼戈尔特零点计数](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)。由已发表的宽度一展开，对每个固定正整数 $k$，存在与 $k$ 无关的常数 $b$，使

$$
1-F(kt)=\alpha kt\left[\log(1/t)+b-\log k\right]
+O\!\left(t^2\log^2(1/t)\right),
\qquad \alpha=\frac1{2Z}.
$$

置 $H_0=\alpha t\log(1/t)$。把它代入 $A,B,C$ 并直接展开，得到

$$
A\sim4H_0^2,\qquad B\sim-2H_0,
\qquad C\sim-\alpha t\log(729/256).
$$

$C$ 的 $t\log(1/t)$ 线性项抵消，因为对 $\delta_k=1-F(kt)$，其线性部分为 $-\delta_4-2\delta_1+2\delta_3$。因此当 $t$ 足够小时 $A>0$、$B<0$、$C<0$。定义 $L$ 的凹目标函数在 $r=1$ 处的导数为

$$
-\frac{A(-B)}{-B-A}+\frac{(-B)(-C)}{-B-C}.
$$

由于 $A\ll -C\ll -B$，这个导数为正，最大值在 $r=1$ 处取得，且 $G-L=2A$。代入两个成功率公式，便得到
$v^4t^2\log^2(1/t)/(48Z^2)$ 的渐近差。

对有限对称谱写 $m_j=\mathbb E\Gamma^j$，并令 $V=m_4-m_2^2$。至少两个不同绝对纵标且权重为正时 $V>0$。在零点作余弦级数展开，得到

$$
A=m_2Vt^6+O(t^8),\qquad
B=-2Vt^4+O(t^6),\qquad
C=4Vt^4+O(t^6).
$$

所以在充分小的区间内 $A>0$、$C>0$。由相等判据，两种最优值在整个区间内完全相等。

最后处理移动截断。定义遗漏尾项

$$
R_k=\sum_{\gamma>H}\frac{2\cos(kt\gamma)}{Z(1+\gamma^2)},
\qquad D=R_0,
$$

则重新归一后的保留谱矩为
$F_H(kt)=(F(kt)-R_k)/(1-D)$。由带 $O(\log x)$ 余项的黎曼--冯·曼戈尔特公式作分部求和，得到

$$
D=\frac{\log(H/(2\pi))+1}{\pi ZH}
+O\!\left(\frac{\log H}{H^2}\right).
$$

对每个固定 $k\ge1$，同样的求和及两次分部积分给出

$$
R_k=-\frac{\log(H/(2\pi))\sin(ktH)}{\pi Z\,ktH^2}
+O\!\left(\frac{\log H}{t^2H^3}+\frac{\log H}{H^2}+\frac{t\log H}{H}\right).
$$

$C(c,e,f,g)=g-e^2-2cf+2c^2e$ 在 $(1,1,1,1)$ 处的梯度为 $(2,0,-2,1)$。在 $Ht/\ell\to y$ 的尺度下，这些估计给出

$$
C_H=C+D-2R_1+2R_3-R_4+o(t/\ell).
$$

与完整时钟展开结合，便有

$$
\frac{C_H}{t}\longrightarrow
\frac{1}{\pi Zy}-\frac{\log(729/256)}{2Z}.
$$

同一组估计还给出 $A_H\sim t^2\ell^2/Z^2>0$ 与 $B_H\sim-t\ell/Z<0$。因此 $C_H$ 的符号决定相等判据，从而得到阈值 $y_*$。

在分界值处，记 $y(t)=Ht/\ell$，它趋于 $y_*$。此时 $C/t=-1/(\pi Zy_*)+O(t\ell^2)$，$D/t=1/(\pi Zy(t))+O(\log\ell/\ell)$，$R_k/t=O(1/\ell)$，故

$$
\frac{C_H}{t}=\frac1{\pi Z}\left(\frac1{y(t)}-\frac1{y_*}\right)+O\!\left(\frac{\log\ell}{\ell}\right).
$$

取 $y(t)=y_*(1-\ell^{-1/2})$，则对充分小的 $t$ 有 $C_H>0$，两种最优值相等。取 $y(t)=y_*(1+\ell^{-1/2})$，则 $C_H<0$，联合测量严格占优。同一条截断曲线也能在两种结论之间反复交替。令 $H$ 为方程 $tH=y_*[\log(H/(2\pi))+1]$ 的较大解，$D$ 的主项便恰好抵消完整时钟的首项，剩下边界振荡项

$$
\frac{C_H}{t}=\frac{1}{\pi Zy_*^2\ell}\left[2\sin u-\tfrac23\sin(3u)+\tfrac14\sin(4u)\right]+o\!\left(\frac1\ell\right),
\qquad u=tH.
$$

当 $t\downarrow0$ 时，$u$ 连续地趋于无穷。方括号在 $u\equiv\pi/2$ 与 $u\equiv3\pi/2\pmod{2\pi}$ 处分别等于 $8/3$ 与 $-8/3$，所以两种符号都在任意小的 $t$ 处出现。
:::

[完整时钟与有限谱的推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434740119) · [移动截断推导](https://github.com/the-omega-institute/trureturing-requests/issues/1583#issuecomment-7434784686)

<a id="mirror-quarter-class-finite-resolution"></a>

**有理正交路径的三个分支，能用有限精度的方向读数分辨吗？** `ARGUED` 从 $p=1$ 标定角度。在[有理正交图](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)中，$K$ 含有约分后公分母为奇数的测站，另两类的公分母都为 $2\bmod4$。若终点的公分母至多为 $B\ge2$，记 $T$ 为不超过 $B$ 且模四余二的最大整数。则从 $1$ 到另外任一类的最近角距恰为
$$
\arccos(1-1/T).
$$
事实上，任一这样的终点 $q=(a,x,y,z)/D$ 有 $a\le D-1$，故 $\langle1,q\rangle\le1-1/T$。对每个 $D\equiv2\bmod4$，$2D-1\equiv3\bmod8$ 可由三个奇数平方相加得到。取 $q=(D-1,x,y,z)/D$，便有范数一，首坐标保证公分母已约分。四元数共轭交换非平凡的两个分支，并保持实部。取 $D=T$ 同时证明两类均能达到等号。例如 $B=14$ 时，$(13,5,1,1)/14$ 和它的共轭达到该界。[三平方表示的形式化证明](https://isa-afp.org/entries/Three_Squares.html)

取消分母上限后，这个精确离散标签无法由连续角度函数读出。将有理三元组 $t=(2u,2v,2w)/m$（$m$ 为正奇数）代入球极参数 $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$，得到的单位四元数分母为奇数。这些 $t$ 在 $\mathbb R^3$ 稠密，所以 $K$ 在实单位球面稠密；左乘 $H$ 或 $H^2$ 使其余两个分支也稠密。任何在每条有理正交边上取值不变、又能连续延拓到整个实球面的实标量，都因在稠密分支上恒定而处处恒定。实验若比较两侧都含误差的方向，判断阈值还要计入双方的角误差。

<a id="mirror-quarter-class-two-station-distance"></a>

**如果出发与到达的有理测站都可选择，哪两个不同正交分支能靠得最近？** `ARGUED` 记三个分支为 $C_0=K,C_1=HK,C_2=H^2K$。对 $j\ne k$，指定两端公分母的奇数部分 $d,e$。在 $C_0$ 中分母为该奇数，在 $C_1,C_2$ 中为它的两倍。取 $p\in C_j,q\in C_k$，则两点间最小弦长平方恰为 $1/(de)$。事实上，相对四元数 $r=\bar p q$ 属于非平凡分支，约分分母只含一个因子二，其奇数部分整除 $de$。于是 $\operatorname{Re}r<1$ 且 $1-\operatorname{Re}r\ge1/(2de)$，弦长平方是后者的两倍。

为达到此界，令 $M=2de$，如[固定端点构造](#mirror-quarter-class-finite-resolution)那样取 $x^2+y^2+z^2=2M-1$ 的奇数解。目标相对单位为 $r=(M-1,x,y,z)/M$。必要时取共轭，便可指定它的分支为 $C_{k-j}$，下标按模三计算。Hurwitz 整环 $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ 中的 $\alpha=de\,r$ 具有范数 $N(\alpha)=(de)^2$。对每个奇素数 $\ell\mid de$，$\ell$ 均不能整除 $\alpha$，因为两倍实部 $M-1$ 与 $\ell$ 互素。

可在 $R$ 中写 $\alpha=\beta\delta$，其中 $N(\beta)=d^2$、$N(\delta)=e^2$。理由如下。$R$ 按范数可作欧几里得除法：将商的四坐标舍入到整数，平方误差至多一；若等于一，商本身就是半整数格点，可精确选取。对于 $\ell\mid N(a)$ 且 $a\notin\ell R$，右理想 $aR+\ell R=gR$ 的生成元是公共左因子，故 $N(g)\mid\ell^2$。若 $N(g)=1$，有 $au+\ell v=1$，取范数模 $\ell$ 得矛盾。若 $N(g)=\ell^2$，则 $\ell$ 为 $g$ 乘以一个单位，迫使 $a\in\ell R$。所以 $N(g)=\ell$。按重数剥下 $d^2$ 的每个素因子即可；若余因子可被 $\ell$ 整除，中心性将推出 $\alpha$ 也可被整除。此步骤也适用于 $d,e$ 含有公共素因子。

现在取 $p_0=\bar\beta/d,\ q_0=\delta/e$，其相对单位正是 $r$。同时左乘 $H$ 的同一次幂，把两点移入 $C_j,C_k$。两端的奇分母部分各自整除 $d,e$，而相对实部 $(M-1)/M$ 已约分，迫使两者恰为 $d,e$。这同时验证了所需高度和最小弦长。

若只规定两个高度均至多为 $B\ge2$，令 $O$ 为不超过 $B$ 的最大奇数，$T$ 为不超过 $B$ 的最大模四余二整数。$C_0$ 到另一类的最小弦长为 $\sqrt{2/(OT)}$，两个非平凡类之间为 $2/T$。例如 $B=14$，测站 $(12,5,0,0)/13$ 到 $(13,5,1,1)/14$ 的弦长平方为 $1/91$。将后一测站的第三坐标变号，则两个分母为 14 的测站弦长平方为 $1/49$。两个测站可变时的最小距离随 $1/B$ 缩小，而固定在 $1$ 的标定距离随 $1/\sqrt B$ 缩小。

<a id="mirror-quarter-zero-clock-joint-resolution"></a>

**频繁测量时，谱带变窄和同一零点被多次复用，都能增加返回率。怎样区分两者？** `MODEL` 同时调节[探测高度](#mirror-quarter-zero-clock-height-scale)和[零点复用段数](#mirror-quarter-zero-clock-memory-scale)。总时长为 $s$，每段结束都记录分支。每 $k$ 段独立抽取一次截至高度 $H$ 的纵标，$k\mid n$。考虑 $k\sim v(\log n)^2$、$H\sim c\,n/\log n$，其中 $c,v$ 有限且为正。令 $P(s)$ 为极限返回率，其对比度的负对数为
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` 在块长计算中令 $L=n/\sqrt k$，谱只截取到 $y=H/L\to c\sqrt v$。缩放零点计数的极限密度连续，截点没有原子，而 $Z_H\to Z$。单块损失与 $(\log L/L)I_s(c\sqrt v)/(\pi Z)$ 等价，乘以 $n/k$ 后得到上式。固定 $v$ 增加 $c$ 至无穷时，积分趋于 $|s|\sqrt{3\pi}$。固定 $c$ 令 $v\downarrow0$，则 $D(s)\to3cs^2/(\pi Z)$，与单独调节两个参数的极限相接。

若 $Z$ 已知，两个绝对值不同且非零的时长足以求回 $c,v$。取 $0<s_1<s_2$，观察比值 $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$，其中 $b=c\sqrt v$。对 $a_i=3s_i^2$，函数 $(1-e^{-a_2z})/(1-e^{-a_1z})$ 在 $z>0$ 上严格递减，因为其对数导数为 $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$。积分之比是被积函数之比在 $(0,b)$ 上的正权平均，也随 $b$ 严格下降，端值分别为 $(s_2/s_1)^2$ 和 $s_2/s_1$。测得内点比值便唯一确定 $b$，继而 $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$，$c=b/\sqrt v$。这一反演使用已标定的极限返回率。

<a id="ou-five-point-clock-tail"></a>

**零点表之外的概率放在哪里，会改变两间实验室看到的结果吗？** `MODEL` 在 Klein64 的四比特时钟实验中，一次实验的时延为 $t$。记书中宽度为一的配对零点钟为 $F(t)=Z^{-1}\sum_{\gamma>0}2\cos(t\gamma)/(1+\gamma^2)$，其中 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$，重零点按重数计算。实测只用高度 $H$ 以下（含 $H$）的零点，照原权重保留。把余下的概率 $D$ 平分给相位圆上的五次单位根。每点带 $D/5$，五支单位矢量绕一周相加为零，升到二、三、四次幂也一样。因此总概率恰为一，仪器所读的前四个谐波恰等于原表的部分和。五点随本次观测的相位坐标指定。关于同一组三比特怎样共享时钟，用第四比特复用第三个时钟作参照，见[实验与判据](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434628734)。

::: {.proposition #prop-ou-five-point-clock-tail title="配对零点钟的五点补全与截断高度" status="written-proof" proof="pf-ou-five-point-clock-tail" source="Omega Unification, Appendix D.5, Five-point completion and the cutoff height of the paired zero clock" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1587"}
使一至四阶复傅里叶矩同时为零的离散正概率测度，在相位圆上至少需要五个不同点。恰有五个点时，测度是旋转后的正五边形上的均匀分布。对上述补全，记前四个余弦矩为 $c,e,f,g$，依次对应 $t,2t,3t,4t$，令 $C=g-e^2-2cf+2c^2e$。取 $y>0$，按 $H=y\sqrt{\ell}/t$ 截断，$\ell=\log(1/t)$，$\tau=tH$。令

$$
 P(u)=2\sin u-\tfrac23\sin(3u)+\tfrac14\sin(4u),\qquad
 y_c=\sqrt{\frac{2\max_{u}P(u)}{\pi\log(729/256)}} .
$$

当 $t\downarrow0$，有 $C/t=-\log(729/256)/(2Z)+P(\tau)/(\pi Zy^2)+o(1)$。当 $y>y_c$ 时，所有充分小的正时延均有 $C<0$。当 $0<y\le y_c$ 时，正负两种符号均在任意小的正时延出现。在上述等先验、非零可见度的实验中，对于充分小的正时延，负号对应两间实验室内允许联合测量时优于四个比特逐个测量，正号对应两者最优成功率相等。
:::

::: {.proof #pf-ou-five-point-clock-tail}
将离散测度的不同支点写成 $z_j$，权重写成 $w_j>0$，并置 $V_{rj}=\sqrt{w_j}z_j^r$，$0\le r\le4$。矩条件给出 $VV^*=I_5$，故至少要有五列。恰有五列时矩阵酉，每列模方和给出 $5w_j=1$，列间正交给出 $\sum_{r=0}^4(z_j\overline z_m)^r=0$（$j\ne m$）。所有点的比值都是五次单位根。反向结论由等比和直接得到。

记 $R_k$ 为 $F(kt)$ 中高度超过 $H$ 的尾和，$u=\log(H/(2\pi))$。五点补全后，第 $k$ 个矩为 $F(kt)-R_k$，$1\le k\le4$。用黎曼–冯·曼戈尔特计数公式将零点换成密度 $\log(x/(2\pi))/(2\pi)$。对计数余项 $O(\log x)$ 分部积分，误差为 $O(\log H/H^2+t\log H/H)$。将分母换成 $x^2$ 再对余弦积分分部三次，得到

$$
 R_k=\frac{t}{\pi Z}\left[-\frac{u\sin(k\tau)}{k\tau^2}
 +\frac{(2u-1)\cos(k\tau)}{k^2\tau^3}
 +O\!\left(\frac{u}{\tau^4}\right)\right]+O\!\left(\frac{\log H}{H^2}+\frac{t\log H}{H}\right).
$$

[全谱钟在零时延的展开](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出 $1-F(kt)=kt(\ell+b-\log k)/(2Z)+O(t^2\ell^2)$，其中 $b$ 为常数。代入 $C$ 后，$t\ell$ 项相消，留下 $-t\log(729/256)/(2Z)+O(t^2\ell^2)$。$C$ 在四个全一矩处的梯度为 $(2,0,-2,1)$。令 $Q(u)=2\cos u-\tfrac29\cos(3u)+\tfrac1{16}\cos(4u)$。从全谱矩减去 $R_k$，利用 $u=\ell+\log\tau-\log(2\pi)$，便得更细的展开

$$
 \frac{C}{t}=-\frac{\log(729/256)}{2Z}
 +\frac{P(\tau)}{\pi Zy^2}-\frac{2Q(\tau)}{\pi Zy^3\sqrt{\ell}}
 +O_y\!\left(\frac{\log\ell}{\ell}\right).
$$

每个模 $2\pi$ 的相位都沿 $\tau=y\sqrt\ell$ 重复出现。在 $y=y_c$ 时须判定极大相位的二阶项。取 $x=\cos\tau$，有 $P'=1+8x(x-1)^2(x+1)$。其导数对 $x$ 为 $8(x-1)(4x^2+x-1)$，故可按单调区间隔离全部根。在 $[-1,1]$ 内二根分别落在 $(-0.967,-0.966)$ 与 $(-0.114,-0.113)$。将两根逐次二分并检查正负两个正弦分支，前一根对应 $|P|<0.18$，后一根的正弦正支对应 $2.7251<\max P<2.7252$，且 $-0.246<Q<-0.245$。故此相位在临界值给出 $C>0$，负的极小相位给出 $C<0$。阈值两侧的符号直接来自首项。

最后，$A=(1-e)(1+e-2c^2)\sim t^2\ell^2/Z^2$，$B=c(2ce-c-f)\sim-t\ell/Z$，因为各 $R_k=O_y(t)$。实验的最优成功率相等当且仅当 $B=0$ 或 $AC\ge0$，这给出所述观测结论。
:::

`ARGUED` 例如 $y=1$ 时，改变时延能反复得到两种实验结果；$y=3/2$ 时，充分短的时延一律保留全谱的联合测量优势（$y_c\approx1.28756$）。这个例子检验零点表截断和观测切片的误差。用相位结果确定两条圆弧的固有时或平行输运，还需要另行给出相应的读数。

<a id="mirror-quarter-zero-clock-calibration-corners"></a>

**若相干可见度也有误差，哪些素数幂读数能辨认中途发生了什么？** `MODEL` 在[三种零点钟制备](#mirror-quarter-native-zero-clock-three-returns)中依次记权重为 $w_0,w_1,w_2$，总和为一。它们对应整程相干保持、中途测量并保留纵标、中途测量后重抽纵标。扫描 $x=3t$，其中 $t$ 为每个半程的时长。读数为 $Y(x)=V\sum_iw_iP_i(x)+g(x)$，可见度 $V>0$ 固定且未知，背景 $g$ 连续可微。令 $\Delta(x)$ 为 $Y$ 的右导数减左导数。显式公式在 $x=\log m$ 给 $F'$ 的跃变 $J_m=\Lambda(m)/(Z\sqrt m)$。[完整谱中的素数幂斜率](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 置 $C_i=Vw_i$、$L=\log2$。在 $L/2$ 只有 $F(2x)$ 产生折点。在 $\log p$（$p=2,4$）处，$F(x)$ 与 $F(2x)$ 都有折点，其跃变量分别为 $J_p$ 与 $2J_{p^2}$。由于背景的一阶导数连续，得到
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
两式相减给 $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$。将它代回即可求 $C_1=B_2-[1+2F(L)]C_2$、$C_0=(A-C_1)/3$、$V=\sum_i C_i$、$w_i=C_i/V$。已校准的谱界给出 $0.31648<F(2L)-F(L)<0.34252$，所以该反演也适用于某个制备权重为零的情况。若 $V$ 已知，只需前两个扫描位置，$C_2=(3V-A-2B_2)/(1-4F(L))$。[配对零点余弦的区间标定](#mirror-quarter-native-zero-clock-three-returns)

固定有限零点表给出光滑的余弦多项式。上述跃变使用完整谱的总体读数。有限采样若以对称差分估计折点，高度值的绝对误差 $\epsilon$ 在半宽 $h$ 上最多贡献 $4\epsilon/h$；控制其余偏差还需要给出一侧曲率界和背景导数在窗口内的变化量。

<a id="mirror-quarter-class-local-resolution"></a>

**只考察某个实方向附近的测站，能改善最难区分的两个分支之间的距离吗？** `ARGUED` 固定实单位球面上的任一非空开集 $U$。把两端测站都限制在 $U$ 中，分母上限仍为 $B$。则[全局最小弦长](#mirror-quarter-class-two-station-distance)的首项系数在这个窗口内也能达到。$C_0$ 与任一非平凡类之间为 $\sqrt2/B+O_U(B^{-3/2})$，两个非平凡类之间为 $2/B+O_U(B^{-3/2})$。

先取正奇数 $n$、$D=(n^2+1)/2$，构造三点
$$
p=(D-1,n,0,0)/D,\qquad q_\pm=(D,n,\pm1,1)/(D+1).
$$
它们分别占据三个分支并都趋于 $1$。将原始测站 $A/E$ 提升为 $X=(E,A)$；双线性型 $\ell(X,Y)=E_XE_Y-A_X\cdot A_Y$ 给出弦长平方 $2\ell(X,Y)/(E_XE_Y)$。从 $p$ 到两点的配对均为一，两点之间为二。

在 $U$ 中选一有理方向，其原始提升为 $u$。以 $P=(1,1,0,0,0)$ 表示参考提升。若 $P$ 的方向已经落在 $U$，直接用上述三点。否则，选非零整向量 $w=(0,\mathbf w)$ 满足 $\ell(w,u)=0$，置 $d=-\ell(w,w)>0$。对 $m\in4\mathbb Z$ 作变换
$$
S_m X=X+m[\ell(X,u)w-\ell(X,w)u]+\tfrac12m^2d\,\ell(X,u)u .
$$
这是先对 $w$ 再对 $w+(md/2)u$ 作双线性型反射的复合，故保持 $\ell$。它与逆 $S_{-m}$ 都是整矩阵且模四等于单位阵，保持提升的原始性、测站的分支标签及未来零锥。因 $\ell(P,u)>0$，$S_mP$ 的方向随 $m\to\infty$ 趋于 $u$ 的方向。固定一个使其落入 $U$ 的 $m$。

把此变换同时用于三点的提升。所得三方向都趋于 $S_mP$ 的方向，各高度都有相同正首项 $a n^2$，余项为 $O_U(n)$。于是对所有充分大的 $B$ 都可选奇数 $n$ 使三个高度均在 $[B-O_U(\sqrt B),B]$。配对仍为一、一、二。代入弦长公式给出所述上界，再用全局下界即可。该结论固定了开窗口，允许达到误差项所需的高度随窗口变化。

<a id="mirror-quarter-class-coherent-query-count"></a>

**若测站以自旋门作用在探针上，要查询多少次才能分出一对已知候选？** `MODEL` 以标准二维酉表示编码两个无噪声单位四元数 $p,q$。已知这两个候选，给出其中一个的黑箱。全局符号不影响对应量子信道，取 $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$。两相对本征相位可取为 $\pm\delta$。允许相干探针、无噪声控制及末端联合测量。

`ARGUED` 最少需要 $N_*=\lceil\pi/(2\delta)\rceil$ 次查询来完美分辨。当 $N<N_*$ 时，等先验最小错误率为 $(1-\sin(N\delta))/2$。对任何单次输入，即使带辅助系统，两输出纯态夹角也至多为 $\delta$，因为相对门的期望是 $e^{i\delta},e^{-i\delta}$ 的凸组合，绝对值至少为 $\cos\delta$。把两种自适应电路逐次替换为对方的门，纯化测量并用射影角的三角不等式，最终夹角至多 $N\delta$。并行使用 $N$ 次时，可在全正与全负两个本征张量上各给一半概率，达到内积 $\cos(N\delta)$。阈值处 $\pi/2\le N_*\delta<\pi$（$\delta=\pi/2$ 时取单次）。两端本征相位的平均实部非正，而中间一对相位的平均实部非负：偶数次时可取零相位，奇数次时取 $\pm\delta$。适当加权可使内积为零。这给出可实施的并行测量。

对于[分母至多为 $B$ 的跨分支候选](#mirror-quarter-class-two-station-distance)，令 $O$ 为上限内最大奇数，$T$ 为上限内最大模四余二数。将任意测站换成对跖点保持分支和分母，故最小射影角为 $\delta_B=\arccos(1-1/(OT))$。于是在所有已校准的跨分支二选一问题中，最难一对的查询数为 $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$。例 $B=14$ 时，$\cos\delta_B=181/182$，15 次相干调用可完美分开。若另行限制每次制备独立的最优单次纯探针，$N$ 个输出的内积为 $(181/182)^N$。即使保留末端联合测量，也需要 151 次才能把等先验错误率降至 $5\%$。这些次数适用于已知两候选的实验。

<a id="mirror-quarter-hopf-axis-parity"></a>

**丢弃旋子的纤维相位，只留下它把 $i$ 送往的方向，还能读出正交分支吗？** `ARGUED` 对有符号有理单位四元数 $q$ 读 $v=q i\bar q$。将纯单位 $v=(A i+B j+C k)/D$ 约到最小正公分母。$D$ 必为奇数，$A,B,C$ 中恰有一个奇数：三个平方模四的和不能在有奇项时为零，而范数一又迫使它们中恰一项为奇。在 $i,j,k$ 三个位置出现奇数，分别对应 $q$ 属于[三个正交分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)中的 $K,HK,H^2K$。对于 $q\in K$，模二约化后 $q$ 是四个坐标单位之一，其共轭作用固定 $i\bmod2$。再左乘 $H=(1+i+j+k)/2$ 使输出虚坐标循环 $i\to j\to k\to i$。将方向整体取负保持这一判别。这是对精确有理坐标的读数。

哪些方向确实能由这样的旋子产生？写 $v=x i+y j+z k$。若 $v\ne-i$，令 $g=(1-v i)/2$，则 $g i=v g$，$N(g)=(1+x)/2$。所有非零有理解 $q i=vq$ 恰为 $g c$，其中 $c$ 是交换 $i$ 的非零有理复数。范数一的解存在，当且仅当 $(1+x)/2$ 是两个有理平方的和，因为高斯有理数的范数在取逆下封闭。正有理数满足此条件，当且仅当每个模四余三素数的赋值都是偶数；清分母再用整数的两平方和分类即可。$v=-i$ 时直接取 $q=j$。例如 $v=(i+2j+2k)/3$ 是有理单位方向，但 $(1+x)/2=2/3$ 在素数三处的赋值为奇数，从 $i$ 出发没有有理单位提升。[冻结的两平方和分类](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="mirror-quarter-hopf-dark-zero-budget"></a>

**要做多少次暗端口试验，才能分辨霍普夫轴的小偏转？** `MODEL` 取参考旋量 $1$ 和另一制备 $q=(D-1+b i+j+k)/D$，其中 $b$ 为正奇数，$D=(b^2+3)/2$。其范数为一。沿 $i$ 测量布洛赫方向为 $v=q i\bar q$ 的量子位，暗端口概率为 $u=(1-v\cdot i)/2=2/D^2$。另一台仪器接受单独标定的延迟输入，参考制备取零，另一制备取 $u$。每轮独立试验都从指定的宽度一泊松零点谱重抽一个有符号纵坐标。以 $F$ 记其余弦均值，暗端口概率为 $P=(1-F(u))/2$。两种实验的理想参考都只会出亮。两种制备等先验时，只要出现一次暗结果，最优判别便选另一制备。若其暗概率为 $p>0$，固定做 $m$ 轮的平均误判率为 $(1-p)^m/2$。[单轴观测](#mirror-quarter-hopf-axis-parity)

`CERT` 下表给出平均误判率至多 $5\%$ 的最少轮数，区间表示该最少轮数的上下界，含两端。目录按前 10,142 对零点自身的总质量归一化。

| 制备 | 直接测轴 | 目录延迟 | 完整谱延迟 |
|---|---:|---:|---:|
| $b=5$，$D=14$，$u=1/98$ | 225 | 13 | 12 |
| $b=49$，$D=1202$，$u=1/722402$ | 1,663,391 | 10,869,425 | 25,263–25,451 |

将每个已列正纵坐标圈在半径 $3\cdot10^{-9}$ 的区间内，令 $w_\gamma=2/(1+\gamma^2)$，对 $w_\gamma\sin^2(\gamma u/2)$ 求和，再除以前缀质量。完整谱使用 $S=1/8$ 的端点标定和已有的正格林核。令 $C=\cosh S$，对其正则源项 $f$ 使用同一组初等不等式，得到
$$
-1.84<-2\cosh(S/2)+\frac1{4C}-\frac{7SC}{12}
\le f(x)\le-2+\frac{e^{S/2}}4+\frac{SC}{12}<-1.72 .
$$
格林核对 $f$ 的积分因此介于 $-1.84J$ 与 $-1.72J$ 之间，$J$ 为该核对常数一的积分。代入得两行完整谱暗概率依次落在 $(0.1755479,0.1775390)$ 和 $(0.00009047057,0.00009114311)$ 内。用概率区间的原精度计算 $\lceil\log10/[-\log(1-p)]\rceil$，再舍入展示的概率端点。[格林核与端点标定](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` 固定探测器仅凭一份未知输出量子位，能取得这样的增益吗？令 $E$ 为暗结果的效应算子，$\lvert+i\rangle$ 为亮参考态。参考态的暗概率为零，由正性得 $E\lvert+i\rangle=0$。再由 $0\le E\le I$ 得 $E\le I-\lvert+i\rangle\langle+i\rvert$。故这一量子位上的最大暗概率恰为 $u$，沿轴直接测量即达此界。$D=14$ 时，同一损失 $1/98$ 对应的完整谱暗概率超过 $0.175$。其轮数预算以制备端另行提供延迟为条件。

<a id="mirror-quarter-hopf-fixed-resolution"></a>

**参考旋子固定为 $1$，只读一根霍普夫轴需要多精细的角度分辨率？** `ARGUED` 比较 $i$ 与 $q i\bar q$ 所在的无向直线，其中 $q=(a+bi+cj+fk)/D$ 属于另外任一正交分支，约分分母 $D\le B$，$B\ge2$。四个分子都是奇数。两轴夹角的锐角记为 $\theta$，则
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
这是因为两条定向单位向量的内积为 $(a^2+b^2-c^2-f^2)/D^2$。最小值的分子可能为二，下一种可能至少为十。

设 $D_*$ 为上限内满足 $D\equiv2\bmod4$ 且 $D^2-2$ 可写成两个整数平方和的最大 $D$。则最小夹角恰为 $2\arcsin(\sqrt2/D_*)$。用 $D^2-2=a^2+b^2$ 的表示并令 $c=f=1$，即有原始解，且共轭给出另一个分支。这一选择优于所有分子至少为十的候选，证明如下。取 $F_t=2(t^2+t+1)$、$t\ge0$ 整数，则 $(F_t-1)^2+(2t+1)^2+2=F_t^2$。若 $T$ 是上限内最大模四余二数，选 $F_t\le T<F_{t+1}$，便有 $T\le F_t+4t\le5F_t/3$。所以 $10/T^2>2/F_t^2$。最优点必取分子二，继而由 $D_*$ 达到。[可达分支与两平方和检验](#mirror-quarter-hopf-axis-parity)

因 $F_{t+1}-F_t=O(\sqrt{F_t})$，这一最小角距为 $\sqrt8/B+O(B^{-3/2})$。作为同一标定的参照，[完整旋子的角距](#mirror-quarter-class-finite-resolution)具有 $B^{-1/2}$ 的尺度。两种读数都能精确指认分支，但只取一根轴会使不同分支在实角度上更接近。

<a id="mirror-quarter-hopf-two-station-resolution"></a>

**两端测站都可以移动时，单轴读数会把两个不同分支拉得多近？** `ARGUED` 在[单轴夹角公式](#mirror-quarter-hopf-fixed-resolution)中以相对旋子 $r=\bar p q=(a+bi+cj+fk)/m$ 代替 $q$。若两端分母的奇数部分为 $d,e$，则 $m\mid M=2de$。四个分子均为奇数，故两条无向轴的最短弦长至少为 $\sqrt8/M$。在两端分母均至多为 $B$ 的条件下，$C_0$ 与任一非平凡类间的最小轴夹角为 $(\sqrt8+o(1))/B^2$，两个非平凡类间则为 $(2\sqrt8+o(1))/B^2$。

为达到首项，取 $b^2+3=4de$，则 $r=(M-1+bi+j+k)/M$ 的范数为一，夹角为 $2\arcsin(\sqrt2/M)$。其实部具有全分母 $M$，故[Hurwitz 整环的因子分解构造](#mirror-quarter-class-two-station-distance)可将它分配到指定的两端高度；共轭可交换非平凡的相对分支。两个非平凡类的情形取 $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$。选最大的 $n$ 使 $2d\le B$，则两端高度均为 $B-O(\sqrt B)$，得到 $M\sim B^2/2$。

在一端分母为奇数的情形，取 $u^2-2v^2=-1$ 的正奇数解，使 $v$ 与 $B^{1/6}$ 同阶。这可从 $(1,1)$ 用递推 $(u,v)\mapsto(3u+4v,2u+3v)$ 完成。因 $u,v$ 互素，$xv-yu=2$ 有奇数解，保持奇性的步幅为 $(2u,2v)$。令
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2 .
$$
它们满足 $4de-b^2=3$，$d,e$ 均为奇数。沿此等差数列取最大正 $x$，使 $d,2e$ 都不超过 $B$。由 $y=(vx-2)/u$ 及 $u^2=2v^2-1$，两高度的差为 $O(B/v^2+\sqrt B/v+1)$。每次推进两高度的改变量均为 $O(v\sqrt B)$，所以两个高度都为 $B-O(B^{2/3})$。这给 $M\sim B^2$。最后用小角弦长与角度之比趋于一即得两种常数。例如 $p=(6-2j+3k)/7,\ q=(5+i-j+3k)/6$ 给出 $r=(41+9i+j+k)/42$，其定向轴内积已达 $440/441$。

<a id="mirror-quarter-three-label-universal-probe"></a>

**只知道一个自旋门的分母上限，不预先给出两个候选，怎样读出它属于哪个正交分支？** `MODEL` 黑箱提供同一个无噪声 $SU(2)$ 门，单位四元数分母不超过 $B\ge2$。给定 $B$ 可以枚举有限目录，符号相反的两站同属一类。[不同分支的最小射影角](#mirror-quarter-class-coherent-query-count)记为 $\delta_B$。先估计门的方向，再输出距估计值最近的目录测站的类别。若角误差小于 $r=\delta_B/2$，返回的类别必正确。

`ARGUED` 每轮并行调用 $2m$ 次，使所有整数自旋 $j=0,\ldots,m$ 都可用。在每个自旋空间取一份不可约表示及同维辅助空间，令 $d_j=2j+1$、$\Phi_j$ 为两者上的归一化最大纠缠态。输入各 $\Phi_j$ 的等幅相干叠加。用 Haar 概率测度在 $SU(2)$ 上作协变读出，其种子向量为 $\sum_j d_j\Phi_j$。群平均消去不同自旋之间的交叉项，并在每个自旋与辅助空间之积上给出单位算子，故这是一项归一化测量。由表示特征标，估计值相对于真门的密度为 $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$，其中 $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$。Haar 径向密度为 $2\sin^2\theta/\pi$。折叠到射影角 $\delta=\min(\theta,\pi-\theta)$，利用奇数频率正弦和可得精确密度
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
所以 $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$，对所有未知输入成立。选 $m+1\ge16\cot r/\pi$ 可令每轮误判概率至多 $1/4$。独立重复 $K$ 轮并取多数，误判概率至多 $e^{-K/8}$。固定目标误差 $0<\varepsilon<1/2$，查询数上界随 $B$ 线性增长；允许变化的误差时，上界为 $O(B\log(1/\varepsilon))$。反过来，三类判别必须也能区分目录中最近的跨类已知二选一，自适应查询角界给出固定误差下 $\Omega(B)$ 的下界。这里计数的是门的调用，目录枚举和协变读出的实现属于另一项资源。

<a id="mirror-quarter-hopf-rational-orbits"></a>

**改变仪器的起始方向，哪些有理切片可以由同一个旋子相连？** `ARGUED` 对有理纯单位 $w\ne-i$ 定义 $g_w=(1-wi)/2$、$\sigma(w)=N(g_w)=(1+w_i)/2$；取 $g_{-i}=j$、$\sigma(-i)=1$。这里 $N$ 为四坐标的平方和。用 $L(w)$ 记录 $\sigma(w)$ 在模四余三的素数上赋值为奇数的那些素数。给定起始轴 $n$ 和读出轴 $v$，有理单位 $q$ 使 $q n\bar q=v$ 的充要条件就是 $L(n)=L(v)$。事实上 $g_w i=w g_w$，故所有非零有理输运元都是 $g_v z g_n^{-1}$，其中 $z\in\mathbb Q(i)^\times$。将其范数取为一，等价于 $\sigma(n)/\sigma(v)$ 是高斯有理数的范数。这正是[两平方和判据](#mirror-quarter-hopf-axis-parity)。在输运存在时，两读数的奇坐标位置之差按模三给出 $q$ 的分支。每个素数标签的轨道都含有三种奇坐标位置，因为 $H$ 会循环坐标。

所有由模四余三素数组成的有限集合都能出现。令 $M$ 为所选素数的乘积，由四有理平方和表示取有理四元数 $a$ 满足 $N(a)=M$。则 $w=a i a^{-1}$ 是有理纯单位，且 $g_w^{-1}a$ 交换 $i$，从而 $\sigma(w)$ 和 $M$ 相差一个高斯有理范数因子。例如 $(i+2j+2k)/3$ 和 $(-i+2j+2k)/3$ 均有标签 $\{3\}$，有理单位 $(2+j+2k)/3$ 将前者送至后者。[冻结的四有理平方和表示](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

若要同时匹配两对非平行输入与输出 $(n_1,v_1),(n_2,v_2)$，还须检验一个平方条件。先核对两对轴的格拉姆矩阵相同，再解有理线性方程 $a n_r=v_r a$，$r=1,2$。格拉姆条件确定一个保定向的实转动，故有非零实解；两个非平行虚四元数的公共交换元只有实标量，解空间维数为一。有理行消元给出非零有理生成元 $a$。共同单位提升存在，当且仅当 $N(a)$ 是有理平方；存在时为 $\pm a/\sqrt{N(a)}$。取 $i\mapsto i$ 和 $j\mapsto(-3j+4k)/5$，两项各自可制备，格拉姆矩阵及奇位置移位也一致。共同生成元却是 $1+2i$，范数为五，故两次读数不能来自同一个有理单位旋子。

<a id="mirror-quarter-hopf-two-input-risk"></a>

**只有独立制备的自旋态可读时，增加一根正交输入轴能节省多少次重复？** `MODEL` 已知两个跨分支候选 $p,q$，等先验。一次使用把指定输入方向的正自旋态送给未知门，保留输出，可在末端联合测量。设相对旋子 $r=(a+bi+cj+fk)/m$ 已约分。输入 $+i$ 时两纯输出的平方重叠为 $F_i=1-(c^2+f^2)/m^2$。输入 $+j$ 时为 $F_j=1-(b^2+f^2)/m^2$。给定 $N$ 个独立的同样探测单元，若单元平方重叠为 $F$，等先验最优错误率为 $(1-\sqrt{1-F^N})/2$。

`ARGUED` 只输入 $+i$ 时，最难一对在高度上限 $B$ 下需要 $\Theta(B^4)$ 份输出才能达到固定的错误率 $0<\varepsilon<1/2$。这是因为[双端单轴构造](#mirror-quarter-hopf-two-station-resolution)使 $1-F_i$ 达到 $B^{-4}$ 量级，而所有跨分支候选均有 $c^2+f^2\ge2$、$m\le B^2$。改用每轮独立制备 $+i,+j$ 各一份，单元平方重叠为 $F_iF_j$。由于 $|a|\le m-1$，
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
所以 $O(B^2)$ 轮足够。反向取[完整旋子距离的达界对](#mirror-quarter-class-two-station-distance)，其 $a=m-1$ 且 $m$ 与 $B^2$ 同阶。对这对候选，$1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$。故两轴所需轮数确为 $\Theta(B^2)$，每轮含两次调用。两项结论都保留了指定输入方向上的单次制备限制。

<a id="mirror-quarter-hopf-spectrum-band"></a>

**把细小的霍普夫轴读数差编码为延迟后，零点钟需要多宽的谱带才能辨认它？** `MODEL` 固定零假阳性的两种已知制备。对[可动测站的单轴例子](#mirror-quarter-hopf-two-station-resolution)，令 $u$ 为正自旋参考端口的失配概率。直接沿参考轴测量时，暗概率为 $u$。另一个实验在制备端把该损失独立地标定为延迟 $u$，用[中心配对零点钟](#mirror-quarter-zero-clock-frequent-observation)照射平衡干涉端口。相对于零延迟，暗概率为 $p(u)=[1-F(u)]/2$。每轮重抽零点，零延迟端口理想消光。等先验时 $N$ 轮的最优错误率为 $(1-p)^N/2$。

`ARGUED` 完整谱下 $p(u)\sim u\log(1/u)/(4Z)$，其中 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ 按重数计。固定非空有限目录、且在目录内重新归一，则 $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$。两端可动时可取 $u$ 与 $B^{-4}$ 同阶；在这族制备上，达到固定错误率的轮数在完整谱下为 $\Theta(B^4/\log B)$，在固定目录下为 $\Theta(B^8)$，直接测轴则为 $\Theta(B^4)$。

将截止高度也随 $u\downarrow0$ 增大。若 $Hu\to0$，余弦展开在目录内一致，$\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ 给出 $p_H(u)/u\sim uH\log H/(4\pi Z)$。故 $uH\log H\to v$ 时比值趋于 $v/(4\pi Z)$。若 $Hu$ 趋于正数或无穷，取 $0<\alpha<\liminf Hu$ 并只计 $\alpha/(2u)<\gamma<\alpha/u$ 的项，令 $\alpha<1$。此区间零点数与 $\log(1/u)/u$ 同阶，每项质量与 $u^2$ 同阶，且 $1-\cos(u\gamma)$ 有正下界。因此 $p_H(u)/u$ 趋于无穷。比较的是两个已规定输入资源的实验：零点钟的延迟必须由制备端提供，直接测轴只接收自旋输出。

<a id="ou-uniform-fourth-circle"></a>

**若每个地址出现的机会相同，一张有理相位表要多长？** 每条记录存一枚平面单位旋子 $z=x+iy$，其中 $x,y$ 为有理数。抽中一条记录后，把旋子连续作用四次，读取实、虚两个分量。若这两个分量的均值都为零，就称表消去了第四谐波。同一旋子可以占用多个地址。

::: {.proposition #prop-ou-uniform-fourth-divisibility title="第四谐波给出的整除界" lean="D5/S3/Arith/Congruence/RationalTangentPanel.sharp_panel_size"}
设正整数 $r$ 为公共半径，有限组整数坐标 $(a_j,b_j)$ 满足 $a_j^2+b_j^2=r^2$，各点的重数为自然数 $w_j$。若 $\sum_j w_j(a_j+i b_j)^4$ 的实部与虚部均为零，则 $2304\mid\sum_j w_j$。 当 $r=5$ 时，给 $(5,0),(3,4),(3,-4)$ 三点分别赋重数 $1054,625,625$，总表长恰为 $2304$，四次幂总和的实部和虚部均为零。
:::

::: proof
对任一有限有理单位相位表，取坐标的正公共分母 $r$，写成 $z_j=(a_j+i b_j)/r$。第四矩总和乘以 $r^4$，即得 [@prop-ou-uniform-fourth-divisibility] 中的整数坐标和。逐条计数，或把重复项合为重数，都有表长 $N=\sum_j w_j$。因此各点原始分母可以不同。这组三点的一次幂实部的加权分子为 $1054\cdot5+2\cdot625\cdot3=9020$。下面的同余计算还给出了 64 地址读数中保留下来的分量。

对每点写 $(x,y)=(a/c,b/c)$，其中 $a^2+b^2=c^2$，三整数互素。若 $c$ 是偶数或 $3\mid c$，分别模 $4$ 或模 $3$ 可知两条直角边都有同一公因数。因此分母与 $6$ 互素。模 $16$ 的奇数平方只有 $1,9$，偶数平方只有 $0,4$，故偶数边必被 $4$ 整除。另有一条边被 $3$ 整除。令 $s=xy/4$，则 $s$ 的分母为奇数，且

$$
 \operatorname{Re}(z^4)=1-128s^2,\qquad
 \operatorname{Im}(z^4)=16s(x^2-y^2).
$$

由于 $x^2-y^2\equiv1\pmod2$，虚部总和为零给出 $\sum s\equiv0\pmod2$。实部总和为零给出 $N=128\sum s^2$。又因 $s^2\equiv s\pmod2$，有 $256\mid N$。在模 $9$ 可逆的分母下，$\operatorname{Re}(z^4)=1-8x^2y^2\equiv1\pmod9$，故 $9\mid N$。两者合起来给出 $2304\mid N$。

完整证明由 Lean 内核检查。
:::

::: {.proposition #prop-ou-uniform-fourth-circle title="同时消去前四阶谐波的共轭对称表" lean="D5/S3/Arith/Congruence/RationalTangentFourMoments/Attainment.four_harmonics_attained"}
对每个正的 $2304$ 的倍数 $N$，都存在一张 $N$ 项有理单位圆相位表，其中每个相位和它的复共轭出现次数相同。这个多重集同时满足 $\sum_{j=1}^N z_j^k=0$，$1\le k\le4$。
:::

::: {.proof #pf-ou-uniform-fourth-circle}
Lean 构造在半径为五的圆上取十个点，并给每个点赋以下正整数次数，共轭两点各取同一次数。将整数坐标除以五，再按次数重复各相位。零阶总和为 2304，一至四阶的加权整数幂实部与虚部都为零。对各表项等概率取样时，对应分子除以表项数与 $5^k$ 的乘积。将每点次数乘以同一个正整数，即得到表长为 2304 的任意正倍数的构造。

| 相位 | 每点次数 |
| --- | ---: |
| $1$ | $358$ |
| $-1$ | $288$ |
| $\pm i$ | $204$ |
| $(3\pm4i)/5$ | $300$ |
| $(-3\pm4i)/5$ | $225$ |
| $(-4\pm3i)/5$ | $100$ |

完整证明由 Lean 内核检查。
:::

因此，若将 Klein64 的每个地址等概率读成一枚有理平面单位旋子，第四谐波的实部一定非零。若所有坐标的最小公共分母为 $D$，其实部均值的绝对值至少为 $D^{-4}$。事实上 $D$ 为奇数，而整数 $D^4\sum_j\operatorname{Re}(z_j^4)$ 模 $128$ 同余于 $64$。若不限制分母，可取两组四次单位根乘以互为共轭的有理旋子，各点重复八次；当前者的转角趋于 $\pi/8$ 时，第四谐波读数可任意接近零。[有限分辨率下的读数](https://github.com/the-omega-institute/trureturing-requests/issues/1590#issuecomment-7435251770)将这个结论用于双侧门时，须指定从门到该平面相位的读数。 精确冻结结论是 64 个有理单位相位的四次幂复数和非零；上述实部及分母估计仍是独立的算术推导。[复数和非零](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/EqualWeightFourth.equal_weight_fourth)。

<a id="mirror-quarter-hopf-fixed-copy-instrument"></a>

**能否只用自旋输出模拟[零点钟暗端口](#mirror-quarter-hopf-dark-zero-budget)，不另外输入延迟？** `MODEL` 给仪器 $m$ 份相同的纯自旋态，$u$ 是它与亮参考态的平方重叠损失。要求在参考态上零误报，且响应不依赖绕参考轴的方位。若只校准一个已知备择 $u>0$，暗概率的最大值是 $1-(1-u)^m$：暗效应在全亮参考张量上为零，故至多是其正交补投影，而该投影可直接达到上界。对 $0<u<1$，模拟指定概率 $0<p(u)<1$ 的最少份数是 $\lceil\log(1-p(u))/\log(1-u)\rceil$；达到上界后按已标定概率随机保留点击即可。完整零点钟的短时式给出 $m\sim\log(1/u)/(4Z)$。

`ARGUED` 若要求同一仪器对未知 $u$ 工作，对参考轴方位取平均后，任意暗效应在对称子空间的激发数基底上对角化。因此可实现的响应恰是
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
反过来，测量激发数 $k$ 后以概率 $e_k$ 触发暗端口就得到该式。固定 $m$ 的 $h(u)/u$ 在零点附近有界，完整零点钟的 $p(u)/u$ 却随 $\log(1/u)$ 增长。因此任何固定份数都无法在趋零的一串正损失上精确复现该响应。

对于已知的有限目录 $u_1,\dots,u_r\in(0,1)$，情形不同。假定互异项目的目标值 $p_j$ 都在 $(0,1)$。令 $\Delta$ 为 $\{0,1,u_1,\dots,u_r\}$ 的最小间距，$s=\min_j\min(p_j,1-p_j)$。若 $m\ge(2/\Delta^2)\log(4/s)$，可用同一仪器逐项精确匹配。取互不相交的计数区间 $|k/m-u_j|<\Delta/2$，记 $A_{ij}$ 为真实值 $u_i$ 时落入区间 $j$ 的二项概率。Hoeffding 界给 $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$，故 $\|I-A\|_\infty\le2\eta$。在区间外令暗概率为零，区间内令其为 $c_j$。解 $Ac=p$，则 $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$，所有 $c_j$ 均在 $[0,1]$。这样可同时判读所有目录项并保持参考态零误报。

**64 个等权地址能精确记录几阶单模矩？** 沿用[有限份输入的占据数测量](#mirror-quarter-hopf-fixed-copy-instrument)。每制备一份输入，独立地从 64 个地址中等概率抽取一个，其中 48 个制备归一化四元数行 $A=(1,1)/\sqrt2$，另 16 个制备 $B=(1,\mathbf i)/\sqrt2$。将两行各展开为八个实坐标，内积为 $\langle A,B\rangle=1/2$。抹去地址后，单份输入的密度算符为 $\rho=(3|A\rangle\langle A|+|B\rangle\langle B|)/4$，二维支撑为 $V=\operatorname{span}\{A,B\}$。这 $n$ 份输入构成乘积态 $\rho^{\otimes n}$。独立于其制备，在对称子空间 $\operatorname{Sym}^n(V)$ 的 $n+1$ 个正交占据模式中等概率选一个，并记录该模式是否命中。将全对称测量概率除以模式数 $n+1$，所得读数是留存率 $R$ 的 $n$ 阶矩，其中 $R$ 均匀分布于 $[(4-\sqrt7)/8,(4+\sqrt7)/8]$。令 $x=8R-4$。均匀目标在这个中心坐标的各阶矩记为 $\mu_j$。

::: {.theorem #thm-ou-klein64-quadrature-exact-degree-seven lean="D5/S3/Quantum/AURICOmega/OctarconQuadrature.sharp_single_mode_degree" title="64 个等权有理地址的精确阶数"}
对任意非负整数 $j$，令

$$
\mu_j=\begin{cases}7^{j/2}/(j+1),&j\ \text{为偶数},\\0,&j\ \text{为奇数}.\end{cases}
$$

存在 64 个有理数 $x_i$，允许重复，各自满足 $x_i^2\le7$，并且对每个 $0\le j\le7$ 都有 $\sum_i x_i^j=64\mu_j$。对于任意 64 个有理数，总有一个 $0\le j\le8$ 使这个等式失效。
:::

::: {.proof}
取下表每个整数 $k$ 对应的两个地址 $x=\pm k/45$，保留重数。奇阶矩由对称性相消，直接求和得到零、二、四、六阶幂和依次为 $64,448/3,3136/5,3136$。最大分子满足 $119^2<7\cdot45^2$。若一直精确到八阶，把所有 $x_i$ 通分到最小正公分母 $d$。低阶矩迫使各分子同奇偶，并排除除奇分子、奇分母外的情形。此时每个分子 $a_i$ 都使 $(a_i^2-d^2)^4$ 被 $4096$ 整除，而目标各矩给出的总和为 $349184d^8/45$，其 $2$ 进赋值仅为十。完整证明由 Lean 内核检查。
:::

~~~text
5 13 19 19 21 23 23 29 29 33 33 35 53 53 53 61
61 61 69 71 73 77 79 93 97 97 101 101 107 107 109 119
~~~

这张表使用自由选取的有理留存标签 $R=1/2+x/8$。若每个地址只允许单段有理圆弧钟速 $R=(1-\nu^2)/(1+\nu^2)$，约分后分母为奇数，每项 $R$ 和 $R^2$ 在模二下同余。目标在 64 个地址上的前两阶幂和 $32$ 与 $55/3$ 的奇偶性不同。因此单段圆弧约束已在二阶造成障碍。[单模归一化与测量约定](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7428277214) · [原生钟速的算术条件](https://github.com/the-omega-institute/trureturing-requests/issues/1535) · [输入制备](https://github.com/the-omega-institute/trureturing-books/issues/7637#issuecomment-7427966491)

**每个地址只用一个原生钟速时，给定进制能精确复现哪些矩？** [@thm-ou-klein64-quadrature-exact-degree-seven] 的自由有理标签可以在 64 个地址上匹配到七阶。沿用同一个均匀目标，把每个标签限定为一个有理单位圆点的第一坐标。此时，地址数随进制的幂增大，精确阶数的上限由进制所含的素因子决定。

::: {.theorem #thm-ou-native-circle-radix lean="D5/S3/Quantum/AURICOmega/NativeClock/NativeCircleRadix.exact_native_circle_radix" title="原生圆钟的精确矩与地址进制"}
令 $X$ 均匀分布在 $I=[(4-\sqrt7)/8,(4+\sqrt7)/8]$ 上。每个等概率地址取一个速度 $r_i=C(\nu_i)=(1-\nu_i^2)/(1+\nu_i^2)$，其中 $\nu_i\in\mathbb Q\cap[0,1]$，且 $r_i$ 严格位于 $I$ 内。速度可以重复。对整数 $d\ge0$，令 $\mathcal N_d$ 为能满足

$$
\frac1N\sum_{i=1}^N r_i^k=\mathbb E X^k\qquad(0\le k\le d).
$$

的正整数地址数 $N$ 的集合，并令 $g_d=\gcd\mathcal N_d$。素数 $p$ 首次整除所有可行地址数的阶数为

$$
d(p)=
\begin{cases}
1,&p=2,\\
2,&p=3,\\
(p+3)/2,&p\ge7,\quad p\equiv3\pmod4,\\
\infty,&p\equiv1\pmod4 .
\end{cases}
$$

因而 $g_d$ 的素因子恰是满足 $d(p)\le d$ 的 $p$。对整数进制 $B\ge2$，存在深度 $h\ge1$ 使 $B^h\in\mathcal N_d$，当且仅当 $g_d$ 的每个素因子都整除 $B$。条件满足时，所有充分大的 $h$ 都可行。
:::

::: {.proof #pf-ou-native-circle-radix}
先确定每个素数何时整除所有地址数。对 $2$ 和 $3$，直接用低阶矩与达到界限的配置。对分裂素数，选取具有指定的负 $p$-进赋值的有理原生速度，同时保持求积权重为正。对惰性素数，用有限域多项式证明整除条件，再用低于该次数的构造证明界限恰好达到。把这些结果代入地址数加法半群的进制判据，就得到可行深度的条件。

完整证明由 Lean 内核检查。

:::

用 $X=(4+\sqrt7\,u)/8$ 表示目标，其中 $u$ 在 $[-1,1]$ 上均匀分布。展开后奇次项相消，得到

$$
\mathbb E X^k=\frac1{8^k}\sum_{j=0}^{\lfloor k/2\rfloor}\binom{k}{2j}\frac{4^{\,k-2j}7^j}{2j+1}.
$$

零阶只要求总质量为一，任意正地址数都可用区间内的速度 $C(4/7)=33/65$ 实现。若 $\nu=a/b$ 已约分，速度为 $(b^2-a^2)/(b^2+a^2)$。$a,b$ 奇偶不同时分母为奇数，两者皆奇时分母仅有一个因子 $2$ 且可约去。故均值 $1/2$ 从一阶起迫使 $N$ 为偶数。模 $3$ 时，$a^2+b^2$ 是单位，二阶矩 $55/192$ 迫使 $3\mid N$。一阶可以用 $60$ 个 $33/65$ 和 $4$ 个 $5/13=C(2/3)$ 达到。两种速度都在区间内部，均值为 $1/2$，而 $3\nmid64$。 [精确目标矩积分](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.raw_moment_integral) · [素数 2 的临界阶](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentPopulations.two_onset) · [素数 3 的临界阶](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentPopulations.three_onset)。

设 $p\ge7$ 且 $p\equiv3\pmod4$。模 $p$ 时 $-1$ 无平方根，故 $a^2+b^2$ 是单位。写圆点为 $(r,q)=((b^2-a^2)/(b^2+a^2),2ab/(b^2+a^2))$。约化后令 $z=r+iq\in\mathbb F_{p^2}$，其中 $i^2=-1$。因 $i^p=-i$，有 $z^p=r-iq=z^{-1}$，故 $z^{p+1}=1$ 且 $r=(z+z^{-1})/2$。令 $m=(p+1)/2$，取第二类切比雪夫多项式 $U_j$，并设 $H(x)=(x^2-1)U_{m-1}(x)$。当 $z\ne\pm1$ 时，

$$
U_{m-1}(r)=\frac{z^m-z^{-m}}{z-z^{-1}}=0.
$$

其余两点由 $x^2-1$ 消去。$H$ 的次数为 $m+1=(p+3)/2$。到此阶的目标矩都有与 $p$ 互素的分母，因为公式中 $2j+1\le(p+5)/2<p$。匹配到该阶便给出 $0\equiv N\mathbb E H(X)\pmod p$。 [惰性素数处原生孔径多项式](lean:D5/S3/Quantum/AURICOmega/NativeClock/PrimeLocalCircle.inert_reduced_aperture) · [目标矩的局部整性](lean:D5/S3/Quantum/AURICOmega/NativeClock/PrimeLocalCircle.nativeTargetMoment_prime_local)。

为验算 $e_p=\mathbb E H(X)$ 的剩余类，取 $t^2=7$、$x_\pm=(4\pm t)/8$、$w=(1+x)/2$、$v=(x-1)/2$。在特征 $p$ 中，代入 $x=(z+z^{-1})/2$ 并用 $(z\pm1)^p=z^p\pm1$，得到第一类切比雪夫多项式 $T_m(x)=w^m+v^m$。由 $T_m'=mU_{m-1}$ 得到 $H$ 的一个原函数

$$
F(x)=8w^{m+1}(w/5-1/3)+8v^{m+1}(v/5+1/3).
$$

当 $p>7$ 时，$e_p=4(F(x_+)-F(x_-))/t$。两端的 $w$ 之积为 $137/256$，$v$ 之积为 $9/256$。依勒让德符号 $(7/p),(137/p)$ 取值 $(+,+),(+,-),(-,+),(-,-)$ 代入，若 $e_p=0$，则 $p$ 分别须整除 $539,481603,19,778181$ 中对应的数。四种情形的代数展开见原证明。符合条件的素因子连同 $p=7$ 为 $7,11,19,331,2351,16607$。用 $T_0=1$、$T_1=x$、$T_{j+1}=2xT_j-T_{j-1}$ 在 $\mathbb F_p[t]/(t^2-7)$ 中递推，得到

$$
e_p=2[t]\left(\frac{T_{m+2}(x_+)}{m+2}-\frac{2T_m(x_+)}m+\frac{T_{m-2}(x_+)}{m-2}\right),
$$

其中 $[t]$ 取按 $t^2=7$ 降次后的一次项系数。此式来自 $4H=U_{m+1}-2U_{m-1}+U_{m-3}$ 和 $T_j'=jU_{j-1}$。在有理系数下先取端点差并除以 $t$，再约化，故 $p=7$ 也适用。所得余数依次为 $6,8,10,50,55,15328$。于是 $e_p$ 非零，$p$ 必整除 $N$。[四种勒让德符号的计算与递推核对](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432558528) [惰性素数的地址数整除性](lean:D5/S3/Quantum/AURICOmega/NativeClock/InertMomentForcing.inert_dvd_of_address_count)。

为构造正权重，取目标的 $s$ 个高斯求积节点，即次数为 $s$ 的正交多项式的根。若区间内变号根不足 $s$ 个，用这些根的一次因子之积乘该正交多项式，得到区间内同号的非零多项式，违背正交性。故节点互异且均在内部。多项式除法和正交性给出到 $2s-1$ 阶的精确性。各拉格朗日基多项式的平方积分等于相应权重，权重严格为正。只要求匹配到 $s-1$ 阶时，权重由范德蒙德方程唯一确定，节点小幅移动仍保持正权重。有理节点给出有理权重，通分后可按整数重数分配到等概率地址。 对应冻结步骤给出内部严格正的目标求积权重、互异节点上的拉格朗日矩方程、这些权重的连续性，以及有理权重嵌入实数时的一致性。[正权重](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.positive_target_weights) · [精确矩方程](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.exact_moments) · [连续性](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.continuousAt_weight) · [有理至实权重一致性](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.weight_cast)。

对上述惰性素数取 $s=m+1$。模 $p$ 的单位圆有 $p+1$ 个点。同一第一坐标对应互为相反数的两个第二坐标，第一坐标 $\pm1$ 各对应一个单点，故恰有 $s$ 个第一坐标。将它们逐一分配给高斯节点，为每个剩余类选择一个圆点及其射影参数 $[a:b]$，其中 $[1:0]$ 对应 $r=-1$。其余圆点都由反解 $a/b=q/(1+r)$ 取得。固定模 $p$ 的参数代表，取任意大的正分母 $b$ 落在指定类，再取指定类中的分子 $a$，使它与目标实参数乘以 $b$ 相差至多 $p$。约分保持射影类。由于 $C$ 将 $(0,1)$ 连续双射到 $(0,1)$，可把严格内点速度选在高斯节点附近。互异的模 $p$ 节点使范德蒙德行列式为单位，目标矩的分母也与 $p$ 互素。因此正有理权重有与 $p$ 互素的公分母，给出匹配到 $m$ 阶且 $p\nmid N$ 的地址数。 [指定剩余类中的有理逼近](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.approximate_mod_class) · [局部正有理权重产生地址数](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.population_of_positive_local_weights) · [惰性素数的精确临界阶](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentInertOnset.sharp_inert_onset)。

对于分裂素数 $p\equiv1\pmod4$ 和固定 $d\ge1$，取 $d+1$ 个高斯节点的小邻域。先在第一处选有理原生速度 $r_0$，令 $Y=X-r_0$，取整数 $L\ge0$，使 $v_p(r_0)$ 和各 $\mathbb E Y^k$（$1\le k\le d$）的赋值都至少为 $-L$。在其余邻域选速度 $r_j$，使 $v_p(r_j)=-a_j$，其中 $L<a_1<\cdots<a_d$ 为整数。这里 $v_p$ 是归一化赋值，$v_p(p)=1$。把 $-1$ 的一个平方根逐级提升到模 $p^{a_j}$。每一步因导数 $2\nu$ 是单位，恰有一个提升仍是根。在模 $p^{a_j+1}$ 选一个不再是根的提升。这一参数类有 $v_p(1+\nu^2)=a_j$ 且 $1-\nu^2$ 为单位。取任意大且模 $p^{a_j+1}$ 为 $1$ 的分母，再在指定类中取分子，便可在满足赋值的同时逼近目标实参数。

记 $y_j=r_j-r_0$，则 $v_p(y_j)=-a_j$。对 $j>0$，拉格朗日基多项式为

$$
\ell_j(Y)=\frac{Y}{y_j}\prod_{\substack{1\le k\le d\\k\ne j}}\frac{1-Y/y_k}{1-y_j/y_k}.
$$

分子因子的系数在 $p$ 处整，分母因子的倒数也在 $p$ 处整，因为 $v_p(y_j/y_k)=a_k-a_j\ne0$。因此 $\ell_j$ 无常数项，各系数的赋值至少为 $a_j>L$。权重 $\mathbb E\ell_j(Y)$ 具有正赋值，余下的权重 $1-\sum_{j>0}\mathbb E\ell_j(Y)$ 是单位。所有权重都严格为正，可用与 $p$ 互素的公分母分配地址。这对任意固定阶数成立。[分裂素数构造与进制判据](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432621902) [与分裂素数互素的正可行地址数](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentSplitOnset.split_prime_population)。

正有理求积保证 $\mathcal N_d$ 非空。拼接两组地址时，各阶幂和相加，故 $\mathcal N_d\cup\{0\}$ 对加法封闭。取有限个可行地址数，其最大公因数已等于 $g_d$，并各除以 $g_d$。选其中一个商 $a$。这些商的非负整数和在模 $a$ 下构成有限群的子群，又因最大公因数为 $1$ 而遍及所有剩余类。每类选一个这样的和，再加上任意倍数的 $a$，就覆盖了所有充分大的整数。因此所有充分大的 $g_d$ 的倍数都可行。如果 $g_d$ 的素因子都整除 $B$，则 $g_d\mid B^h$ 对所有充分大的 $h$ 成立。缺少任一素因子时，任何正次幂都不可行。 [进制判据及最终每个深度均可行](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentPopulations.radix_iff)。

基数 $64$ 缺少素因子 $3$，最高只能匹配到一阶。基数 $6$ 缺少 $7$，最高到四阶。基数 $42$ 缺少 $11$，最高到六阶。基数 $462$ 缺少 $19$，最高到十阶。每个上限都可在充分深的地址上达到。

<a id="mirror-quarter-rest-to-rest-gyro"></a>

**允许每次转弯前停稳，两只等时重逢的真实陀螺还会指向不同方向吗？** `MODEL` 沿用[一段与两段的比较](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-equal-clock-onboard-turn)，让质点沿无挠矩导轨作纵向加速，弧间换向时速度为零。在静态时空中，$e_0$ 为静止观察者的单位时间向量，$e$ 为按空间弧长归一的大圆切向。以快度 $\eta$ 表示四速度，则
$$
U=\cosh\eta\,e_0+\sinh\eta\,e,\qquad
E=\sinh\eta\,e_0+\cosh\eta\,e.
$$
由于 $e$ 沿大圆平行，$\nabla_U U=\dot\eta E$、$\nabla_U E=\dot\eta U$，导数取固有时。垂直于该弧的空间平行轴沿途也为 Fermi–Walker 输运轴。每段起讫均静止时，纵轴 $E$ 在两端都回到相应的空间切向。因此一段的自由陀螺在起讫静止标架之间实现空间平行输运。在静止点换轨且不给陀螺施加冲量矩，可以逐段拼接这个结论。

`ARGUED` 有一个有限推力的等钟时程。对每条单位弧，先以恒定固有加速度 $a$ 加速至快度 $\eta>0$，再以相同大小减速至静止。取 $a=2(\cosh\eta-1)$ 便使路程为一。实验室用时为 $\coth(\eta/2)$，固有时为 $2\eta/a$，两者之差为
$$
d(\eta)=\frac{\sinh\eta-\eta}{\cosh\eta-1}.
$$
此函数严格递增，因为其导数的符号与 $\eta-2\tanh(\eta/2)>0$ 相同。折线的两段均取 $\eta=\log2$，每段用三个实验室时间单位，$a=1/2$。直接路线选唯一满足 $d(\eta_*)=2d(\log2)$ 的快度。它在 $\log4$ 与 $\log5$ 之间，运动时间小于 $5/3$，其余时间静止等待。两钟在 $T=6$ 时均读出 $8\log2$，沿途固有加速度大小均小于 $16/5$，速度连续。加速度允许分段跳变。初始轴 $j$ 到达 $i$ 时仍分别为 $j$ 与 $-1$，两者可在共同静止标架内直接比较。

<a id="mirror-quarter-equal-clock-thrust-threshold"></a>

**若两条路线遵守同一推力上限，等固有时重逢最早能发生在什么时候？** `MODEL` 在[逐段静止进出的大圆实验](#mirror-quarter-rest-to-rest-gyro)中，限制固有加速度大小至多 $A>0$，每段向前走一单位长度，允许静止等待。令 $b=1+4/A,\ w_A=1/\sqrt b$。以 $0<w\le w_A$ 表示巡航快度的半角双曲正切。先以 $A$ 加速、再巡航、最后以 $A$ 减速的单段时长及钟损失分别为
$$
t(w)=\tfrac12(w^{-1}+bw),\qquad L(w)=bw-(b-1)\operatorname{atanh}w.
$$
写 $D=L(w_A)$，定义 $w_*$ 为 $(0,w_A)$ 中满足 $L(w_*)=D/2$ 的唯一解。最早的等钟重逢时刻为 $T_*=w_*^{-1}+bw_*$。例如 $A=1/2$ 时，两段都以最快方式走完需时 $6$；要与单段路线上的钟读数一致，至少需时约 $9.52780$。

`ARGUED` 在长一的弧上用弧长 $x$ 参数化。快度 $\eta$ 满足 $|d\cosh\eta/dx|\le A$，两端静止给出 $\cosh\eta(x)\le1+A\min(x,1-x)$。沿此包络行驶使运动时间最短、钟损失最大，所得分别为 $\sqrt b$ 和 $D$。为求给定时长下的最小损失，置 $g=1/v$。运动时长为 $\int g\,dx$，钟损失为 $\int h(g)\,dx$，其中 $h(g)=g-\sqrt{g^2-1}$ 严格凸且递减。给定正乘子 $\lambda$，逐点最小化 $h(g)+\lambda g$，解为包络所需的 $1/v$ 与常值 $1/v_{\rm cruise}$ 两者之大。各段取同一乘子，使全部运动时间用尽，即得全局最小损失。对巡航快度 $\eta$，两加速段总长度为 $2(\cosh\eta-1)/A$，实验室时间为 $2\sinh\eta/A$，固有时为 $2\eta/A$；加上余下的巡航距离得到上式。

给定总时长 $T\ge n\sqrt b$，$n$ 段的最小损失是 $nL(w)$，其中 $t(w)=T/n$。最大值为 $nD$。连续调高 $w$ 至 $w_A$，把节省的时间用于静止，即达到中间所有损失。两段路线的最小损失从 $2D$ 严格降至零，首次与单段损失区间相交时恰为 $D$。在阈值处，单段采用最大损失并等待，两段采用相同的最小损失巡航。此后给两条路线增加相同的等待即可。

<a id="mirror-quarter-signed-midpoint-and-two-probes"></a>

**若中途经过的点未知，能从两条等钟路线的续行位置把它找回来吗？** `MODEL` 在[等钟标定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)中，以 $m=bj+ck$ 代替中途点 $j$，其中 $b^2+c^2=1$。初始指针取 $+i$，双方从 $i$ 沿随身指针续行一个象限。直接路线到 $-1$，折线到 $-m$。因为 $i$ 在第一段 $1\to m$ 恒定，在第二段 $m\to i$ 从初始切向 $i$ 转为 $-m$，读取折线的有向末端就恢复了 $b,c$ 的符号。

`ARGUED` 若装置只读两末端的内积，令 $n=i\times m=bk-cj$，取初始单位指针 $a$。相对输运绕 $n$ 旋转一个直角，因此续行角 $\theta$ 给出
$$
D_a=\cos^2\theta+\sin^2\theta\,(a\cdot n)^2 .
$$
任意次数的这种读数对 $m,-m$ 都相同。已知 $j,k$ 平面的标架时，只需两支平面内的探针即可恢复无向直线。写 $n=j\cos\phi+k\sin\phi$，取 $\sin\theta\ne0$，令 $u_a=2(D_a-\cos^2\theta)/\sin^2\theta-1$。对 $a=j$ 与 $q=(3j+4k)/5$ 有
$$
\cos(2\phi)=u_j,\qquad \sin(2\phi)=(25u_q+7u_j)/24 .
$$
单支探针有镜面对称歧义；再加一支与它垂直的探针仍只得到同一倍角余弦的相反数。上述有理探针测到了第二个独立分量。
