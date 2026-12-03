# I.2.1 所选级别的中心特征与 Hecke 投影

从[正重数类型与分裂 Hecke 分离](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram)出发，考察同一构造对所有所选级别中心特征的作用。以下为纸面推导。

**这些分裂处系数能识别整个所选级别的中心特征吗？** 记所选剩余群的中心为 $A=\prod_w k_w^\times$。对 $a\in A$，沿用上面的射线类构造，在每个所选处规定 $\alpha\equiv a_w$，在其共轭处规定 $\alpha\equiv1$。所选处与其共轭处互不相交。将所得最高项 Hecke 算子除以无穷处标量 $\chi_\infty(\alpha/\bar\alpha)$，它在级别空间上的作用就是 $a$ 的逆平移。若 $a$ 的阶为 $m$，把归一化算子记为 $U_a$。对目标中心特征 $\eta$，算子
$$
E_{a,\eta}=\frac1m\sum_{j=0}^{m-1}\eta(a)^j U_a^j
$$
在满足 $\omega(a)=\eta(a)$ 的类型上为一，在其余类型上为零。取 $A$ 的一组生成元，相应算子是中心中的平移，彼此交换。各投影的乘积恰选出目标中心特征的子空间。

同一个中心特征投影可含多个正重数的原始类型。在大小为 $q$ 的所选剩余域上，完全原始指数是模 $q^r-1$ 的单位，其在 $k_w^\times$ 上的限制由模 $q-1$ 的指数决定。中国剩余定理给出单位群上的满射，每条纤维有 $\varphi(q^r-1)/\varphi(q-1)$ 个指数。乘以 $q$ 在单位指数上的轨道长度为 $r$，且保持标量特征。因此每个原始标量特征对应 $\varphi(q^r-1)/(r\varphi(q-1))$ 个完全原始标签。这里该数大于一。数据给出 $r\ge3$，并由所选素数同余与 $2^s\mid N_1$ 得 $q\ge128$。将各素数幂的下界相乘得到 $\varphi(n)\ge\sqrt{n/2}$。所以标签数至少为 $\sqrt{(q^r-1)/2}/[r(q-1)]$，该式在 $r=3$ 已大于一，随后随 $r$ 递增。[可容许数据](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean#L39-L55) · [Green 标签](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/Lib/LocalGL/Green/FrobeniusOrbits.lean#L37-L77)

从一个正重数的平衡标签组出发，在同一标量特征纤维中只换掉一个所选标签。两组的所选级别中心特征一致，恒等轨道贡献的正重数也相同。由上述构造得到的每个中心探针在两组上的标量相同。标签刚性保证它们实际出现的完整球面本征系集合互不相交。要指出区分两组的素位及系数，还需要额外的 Hecke 数据。

## 同一中心特征内的归一化带符号零点读数 {#ou-hecke-primitive-type-clock}

`ARGUED` 用完整的所选剩余群 $H=\prod_w\mathrm{GL}_r(k_w)$，在同一标量中心特征内分辨一个不可约类型。记 $V_g$ 为 $g\in H$ 在定号辅助提升上的[酉目标作用](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram)，取一个实际出现的不可约类型 $\tau$，其特征标为 $\chi_\tau$。群代数投影及其对应的对合为
$$
E_\tau=\frac{\dim\tau}{|H|}\sum_{g\in H}\overline{\chi_\tau(g)}\,V_g,
\qquad J=2E_\tau-I.
$$
由特征标正交性，投影在 $\tau$ 分量上是恒等，在其余类型上为零。酉性保证这是正交投影。由提升的等变性和单射性，$\tau$ 型的非零纯源向量提升后，得到 $J$ 的非零 $+1$ 本征向量。另一个实际出现类型的非零纯源向量提升后，得到 $-1$ 本征向量。这两个类型可以在剩余群的中心上具有相同的标量特征。

`MODEL` 对临界线上零点 $\tfrac12+i\gamma$，取 Cayley 相位 $c_\gamma=(\tfrac12+i\gamma-1)/(\tfrac12+i\gamma)$。在提升态之外制备二态辅助系统 $(|0\rangle+c_\gamma|1\rangle)/\sqrt2$。令辅助因子上的算子满足 $Y|0\rangle=i|1\rangle$、$Y|1\rangle=-i|0\rangle$。以同一提升态的总强度归一化，$J\otimes Y$ 的期望为
$$
\pm\operatorname{Im}c_\gamma=\pm\frac{\gamma}{\gamma^2+1/4}.
$$
给定正纵坐标时，读数的符号区分两种类型。若类型和纵坐标的符号都未知，同时反转二者会保持读数。分子是所示带符号读数乘以 $\|Lx\|^2$，分母是 $\|Lx\|^2$，故读数无需极化 Gram 矩阵的交叉项。实验需要指定的乘积制备，并能对非零提升态作上述测量。对[位于 $[14,44]$ 的八个已获证书的正零点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)，任一类型的绝对读数至少为 $176/7745$，因为 $\gamma/(\gamma^2+1/4)$ 在 $\gamma>1/2$ 时单调递减。对任意非平凡黎曼 $\zeta$ 零点，[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) 给出上述临界线结论。所选处之外的具体分离 Hecke 系数和物理圆弧实现仍需另行解决。

::: {.example #ou-theta-squared-height-gap title="用量化高度差校正两次制备"}
`MODEL / CERT` 取同一标量中心特征中两个不同类型的归一化正交提升向量。在带标签的素数端口 $2,3,5$ 上等幅叠加这两条线。对样本内的共同相位原点和两线互换取平均，保留各端口间的 Gram 项作为态的期望值。两份制备分别做这项平均，单个端口的两线权重始终各为 $1/2$。

取宽度 $1/4$ 的连续高度带，将带中心的两段素数相位差校准为 $0,\pi/2$。以[等长腰面路线的有向输运角](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)驱动相位，设仪器在相邻端口间施加的路线相移为 $s=\pm1.5\cdot10^{-5}$，正号对应一次转弯。记 $A=4\log(3/2)$、$B=4\log(5/3)$。两份样本取高度带的两端，令 $u_{1,2}=s\mp A/8$、$v_{1,2}=s\mp B/8$。第 $i$ 份的三个 Gram 项是 $x_i=\cos u_i$、$y_i=-\sin v_i$、$z_i=-\sin(u_i+v_i)$。

独立标定给出高度半差的平方 $D$。记 $c_f=\cos(f\sqrt D)$。先校正两个均值，再用它们校正跨样本的乘积项。

$$
\begin{aligned}
S_1 &= -\frac{y_1+y_2}{2c_B}, &
S_2 &= -\frac{z_1+z_2}{2c_{A+B}},\\
S_0 &= \frac{-x_1y_2-x_2y_1-c_{B-A}S_2}{c_{A+B}},\\
S_3 &= \frac{-x_1z_2-x_2z_1-c_{2A+B}S_1}{c_B}.
\end{aligned}
$$

精确的 $D$ 给出中点处 $v-u,v,u+v,2u+v$ 的正弦，依次对应 $S_0,S_1,S_2,S_3$。将 $[0,1/64]$ 等分成 $32768$ 格，本例用最后一格的中点 $1/64-2^{-22}$ 代入。取加权读数 $S_0-0.344957704 S_1+0.094974858 S_2-0.012235137 S_3$，一次、两次转弯分别得约 $-2.87565\cdot10^{-6}$、$+2.87565\cdot10^{-6}$。若按同高规则置 $D=0$，则分别得约 $+1.01030\cdot10^{-7}$、$-1.01030\cdot10^{-7}$。这些数值是联合读出的期望分数。[推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360568352)
:::

`MODEL` 也可以只选定一个剩余共轭类来读出类型。取 $g\in H$，并从 $H$ 均匀抽取 $a$。在同一 Cayley 标记的 $|1\rangle$ 支上，把 $V_{aga^{-1}}$ 作用于提升态。令 $X$ 交换两个标记态，在重复制备上测量正交的两项读数 $X,Y$。记纯类型 $\tau$ 的维数为 $d_\tau=\dim\tau$，则归一化并平均后的复读数为
$$
\mathbb E\langle X\rangle+i\mathbb E\langle Y\rangle
 =c_\gamma\,\frac{\chi_\tau(g)}{d_\tau}.
$$
平均前，$c_\gamma$ 后的因子是 $V_{aga^{-1}}$ 的矩阵系数除以该提升态的范数平方。共轭平均与不可约作用交换。在该类型的一份副本上取迹，标量即为 $\chi_\tau(g)/d_\tau$，各副本的标量相同。

`ARGUED` 对标量中心特征相同的两个不等价类型 $\tau,\sigma$，由特征标正交性得到
$$
\frac1{|H|}\sum_{g\in H}
\left|\frac{\chi_\tau(g)}{d_\tau}-\frac{\chi_\sigma(g)}{d_\sigma}\right|^2
=d_\tau^{-2}+d_\sigma^{-2}.
$$
在标量中心元上，被求和项为零。因此至少有一个非中心共轭类使复读数的差值绝对值至少为 $\sqrt{d_\tau^{-2}+d_\sigma^{-2}}$，其中用到了 $|c_\gamma|=1$。比较共轭类代表元上的已知有限群特征标，即可选择这个类。把 $\gamma$ 和 $-\gamma$ 两次实验的复读数相减，相当于把各归一化特征标乘以 $2i\gamma/(\gamma^2+1/4)$。保持同一共轭类，并使用上文已经验证的正零点窗口，所得两类型读数的差值绝对值至少为 $(352/7745)\sqrt{d_\tau^{-2}+d_\sigma^{-2}}$。这些界使用指定的受控剩余群作用和带符号标签的相位制备。

### 选择正则椭圆共轭类 {#ou-hecke-regular-elliptic-gap}

`ARGUED` 对上文只在一个所选处有区别的两组标签，可在该处从 $\mathbb F_{q^r}^{\times}$ 的满次数元素所给的乘法映射中选择分离共轭类。记 $N=q^r-1$。两个局部原始标签对应互不相交的乘法特征 Frobenius 轨道，各有 $r$ 项。在满次数元素 $x$ 的乘法映射上，局部 Green 特征标等于轨道在 $x$ 处的值之和，再乘共同符号 $(-1)^{r-1}$。由标量乘法公式可得此式，因为向量空间在 $\mathbb F_q[x]$ 上是一维。代入恒等元，同一公式给出共同维数 $D_q=\prod_{i=1}^{r-1}(q^i-1)$。[标量乘法公式](https://github.com/the-omega-institute/trureturing/blob/3b498b9733b761b960c3c665a4032dd513cd15ae/D5/S3/Zeros/GRH/Lib/LocalGL/Green/CuspidalAtScalars.lean#L42) · [Green 特征标的符号](https://github.com/the-omega-institute/trureturing/blob/3b498b9733b761b960c3c665a4032dd513cd15ae/D5/S3/Zeros/GRH/Lib/LocalGL/Green/GreenTau.lean#L72)

记 $P$ 为整个循环群上两轨道和之差，略去共同符号。由 $2r$ 个不同特征的正交性，$P$ 的均方为 $2r$，且 $|P|\leq2r$。设落在真子域中的元素数为 $B$。真子域的扩张次数至多是 $\lfloor r/2\rfloor$，故由等比和得 $B/N\leq q^{1-\lceil r/2\rceil}/(q-1)$。对允许的域阶 $q\geq128$ 和秩 $r\geq3$，被去掉的均方贡献满足
$$
4r^2 B/N\leq 16r/[q(q-1)]\leq r/1016.
$$
这里 $n=\lceil r/2\rceil\geq2$ 给出 $r\leq2n$ 和 $n\leq2q^{n-2}$。因此至少有一个保留的共轭类在归一化前的间距不小于 $\sqrt{(2-1/1016)r}$。其余所选处均取恒等元后，那些张量因子在归一化特征标中约去。因此受控复读数的间距至少为 $\sqrt{(2-1/1016)r}/D_q$。

有限搜索可用 $\mathbb F_{q^r}^{\times}$ 的生成元幂 $x=\xi^k$。对每个整除 $r$ 的素数 $p$，若 $N$ 都不能整除 $k(q^{r/p}-1)$，则保留 $k$。这样排除了极大真子域，也就排除了所有真子域。在保留的指数上比较两个轨道和，直到证实间距严格大于 $\sqrt r$。当秩为三时唯一的真子域是 $\mathbb F_q$，共同的标量特征使 $P$ 在其非零元素上为零。此时正则元素上的均方恰为 $2rN/[N-(q-1)]$。共轭类搜索只需有限群特征数据。在上文已获证书的零点窗口内，使用纵坐标的两个符号可把归一化分离下界乘以至少 $352/7745$。

### 均匀抽取正则元素时所需的重复次数 {#ou-hecke-regular-elliptic-samples}

`MODEL` 固定两种类型，并给定一个模为一的 Cayley 相位。每次重复均匀抽取一个非零满次数元素 $x$，保留其标签，独立抽取隐藏的共轭元，然后读取所得二态标记的一项 Pauli 正交分量。两种类型的复标记坐标分别是 $c_\gamma\chi_\tau(m_x)/D_q$ 和 $c_\gamma\chi_\sigma(m_x)/D_q$，其中 $m_x$ 是乘法映射。记坐标差的绝对值为 $g(x)$，并令 $S=\mathbb E g(x)^2$。由轨道和的计算，
$$
\frac{(2-1/1016)r}{D_q^2}\leq S\leq
\frac{2r}{(1-B/N)D_q^2}.
$$
上界舍去了真子域的非负贡献。任一标记坐标的模至多为 $a=r/D_q\leq1/2$。

`ARGUED` 若要求两种类型的错误概率各至多为 $0<\eta<1/2$，该实验中至多需独立制备 $\lceil 8\log(1/\eta)/S\rceil$ 份。测量方向取为两复坐标之差的赤道方位，差为零时任取。两个期望值相差 $g(x)$，故条件 Bernoulli 分布的总变差距离为 $g(x)/2$。由 Cauchy–Schwarz，两分布的亲和度，即相应概率乘积的平方根之和，至多为 $1-g(x)^2/8$。对可见标签取平均后，单次联合分布的亲和度至多为 $1-S/8$。以一为阈值做似然比检验，在错误事件上用似然比的平方根估计，两种错误概率各至多为联合亲和度的独立制备次数次幂。

即使允许自适应选择单份制备上的正交分量，也至少需要 $n\geq2(1-2\eta)^2(1-a^2)/S$ 次。给定历史和当前标签，条件 Bernoulli 相对熵至多为 $g(x)^2/(1-a^2)$。成功概率为 $p_1,p_2$ 时，相对熵至多为 $(p_1-p_2)^2/[p_2(1-p_2)]$，而 $p_2$ 介于 $(1-a)/2$ 和 $(1+a)/2$ 之间。任一类型的下一标签均匀分布，故链式法则给出总相对熵上界 $nS/(1-a^2)$。两种错误界要求总变差至少为 $1-2\eta$，由 Pinsker 不等式可得下界。对固定 $\eta$，所需次数的锐量级是 $D_q^2/r$。该次数对应规定的均匀标签分布、独立隐藏的共轭元和逐份标记读出。

### 同时恢复类型与未知的共同相位 {#ou-hecke-regular-elliptic-phase}

`ARGUED` 相位未知时，仍可预先固定二态标记的测量轴。令 $F(x)$ 为正则乘法映射上两个未归一化 Green 特征标组成的列向量，并在同一均匀标签分布下设 $G=\mathbb E[\overline{F}F^{\mathsf T}]$。在整个循环群上，轨道和的 Gram 矩阵是 $rI$。设剔除的比例为 $\beta=B/N$，由两个分量的逐点界，剔除部分的 Gram 矩阵范数至多为 $2r^2\beta$。故 $\lambda_{\min}(G)\geq(1-1/2032)r$，且 $\lambda_{\max}(G)\leq r/(1-\beta)$。

对每份新制备等概率选择固定的 $X$ 或 $Y$ 轴，把测得的 $b=\pm1$ 分别编码成 $2b$ 或 $2ib$，记为 $Z$。对未知共同相位 $c$ 与类型 $j$，写成 $\vartheta=c e_j$。$Z$ 的条件均值为 $F(x)^{\mathsf T}\vartheta/D_q$。独立重复 $n$ 次后的估计及其均方误差为
$$
\widehat\vartheta=D_qG^{-1}\frac1n\sum_{k=1}^n\overline{F(x_k)}Z_k,
\qquad
\mathbb E\|\widehat\vartheta-\vartheta\|^2
 =\frac{4D_q^2\operatorname{tr}(G^{-1})-1}{n}.
$$
均值来自 Gram 恒等式，二阶矩用到 $|Z|^2=4$。选择模较大的坐标并将其归一化到单位模。这给出两个单位坐标圆的并集上的最近点，误差至多是原估计误差的两倍。弦误差至多为 $\varepsilon\leq1/2$ 时，类型必然正确。由 Markov 不等式，在固定失败概率下，$D_q^2/(r\varepsilon^2)$ 的量级已足够。

若候选相位在 $\varepsilon$ 尺度上有近邻，则同一量级也是必要的。固定类型，弦距离为 $d$ 的两个相位的条件 Bernoulli 相对熵至多为 $d^2|F_j(x)|^2/[D_q^2(1-a^2)]$。结合链式法则、$\lambda_{\max}(G)$ 的界与 Pinsker 不等式，取大于 $2\varepsilon$ 且与 $\varepsilon$ 同阶的 $d$ 即得 $D_q^2/(r\varepsilon^2)$ 量级的下界。对黎曼 ζ 函数全部非平凡零点的带符号纵坐标，取 $[1/(2\varepsilon),3/(4\varepsilon)]$ 内某个纵坐标的两个符号。当 $\varepsilon$ 充分小时，Riemann–von Mangoldt 计数保证该窗口非空。两个 Cayley 相位的弦距离介于 $(32/15)\varepsilon$ 和 $4\varepsilon$。固定有限相位表时，最小相位间距为正，可用来确定判别所需的精度。

`MODEL` **五个素数通道容许一处无标记故障。** 用同一条弦闭合钉定的一折与两折腰环路径。在共同速度下，两条路径的端点、用时和固定起点法线钟的末端读数都相同。在共同定向标架中，有向自旋相位相差 $\alpha=\arctan(21/220)$。取 Petersson 测度和所选级别群作用相同的两个 theta 目标副本，从同一标量中心特征内实际出现的两个不等价类型中分别取单位向量 $w_0,w_1$。记 $a=w_0\otimes w_1$、$b=w_1\otimes w_0$，令 $S$ 交换两个副本。在 $a,b$ 张成的平面上用 $U=(I-iS)/\sqrt2$ 制备 $(a-ib)/\sqrt2$。[腰环的有向平移](appendix-a-waist-genus-one.md#ou-waist-pinned-spin-gap)

在素数 $p$ 的通道上，将 $b$ 臂乘以 $e^{i(x_p-t)}$，其中 $x_p=\phi+4\gamma\log p+\sigma\pi h_p/2$。用共轭零点 $1/2\pm i\gamma$ 制备素数相位，$\phi$ 为各通道共用的未知安装相位，$x_p$ 的末项正是仪器的路径相移 $\sigma\alpha g_p=\sigma\pi h_p/2$。一折取 $\sigma=-1$，两折取 $+1$。对 $p=(3,5,7,11,13)$ 依次取 $h_p=(3/100)(2,1,-2,0,-1)$。施加 $U^*$ 后，两端口的份额为 $(1\pm\cos(x_p-t))/2$。保留素数和设置标签，在 $t=0,\pi/4$ 各取无序端口份额之差的平方，得到 $y_p=((1+\cos 2x_p)/2,(1+\sin 2x_p)/2)$。第二次交换前，无论取哪条路径，第一寄存器在两个类型上的概率质量均为 $1/2$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`CERT` 对首两枚正纵坐标与两条路径组成的四个候选，逐一比较各个三通道组。若每种解释至多允许一个通道任意失效，两种解释就至少共享三个正常通道。固定谱高时，通道 $3,5,11$ 的倍相位差落在长 $3/50$ 圈的弧内。平移相对安装相位使弧居中，两端的相位差便是 $\pm3/100$ 圈。在这三个通道报告两组预测读数的中点，剩下两个通道各取一个不同候选的精确读数。此时两种解释在正常通道的欧氏误差均不超过 $\tfrac12\sin(3\pi/100)$。在这四个候选中，任一三通道组的最短弧都不可能更短，故误差严格低于此界时可以唯一辨认。[首两枚正纵坐标区间](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [三通道比较与数值界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365133064)

`ARGUED` 对任意实数 $\gamma>0$，三个通道的精确读数一致就能确定路径和谱高。若有两个不同解，两个素数对数差的比值必为有理数，与唯一分解矛盾。在这个连续范围内，四个通道可让两个不同谱高在两处吻合，再分别给出其余两处的读数。对全部正零点纵坐标，由兰道界和零点计数，两条路径各自的四个相位比 $e^{2i(x_p-x_3)}$（$p\ne3$）都按 Haar 测度均匀分布。对齐素数 $3$ 的相位后，可在无界高的一列零点上让另一条路径的读数趋近指定读数，因此统一误差容限为零。[含上端点的兰道包络](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

`ARGUED` **四阶矩与多个类型。** 带符号四阶矩按有序对的和计数，两种轨道内的和与混合和的系数依次为 $+1,+1,-2$。当秩为 $r=3$ 且 $q\ge5$ 时，四阶矩最小为 $54$，故正则椭圆类的读数差至少为 $3/D_q$，且每对容许参数 $(q\ge128,r\ge3)$ 的峰值都严格超过其正则均方。将上文的两类型均方误差公式推广到同一标量中心特征下的 $M$ 个标签，当 $r$ 为素数时正则 Gram 矩阵为 $G_M=(rI_M-r^2\beta\mathbf1\mathbf1^{\mathsf T})/(1-\beta)$，同一随机正交分量估计量的均方误差为 $(4D_q^2\mathrm{tr}(G_M^{-1})-1)/n$。若共同相位可任取，单个共轭类上的类型分离由特征值模之差决定，该差可能在所有类上恒为零（例如 $q=131,r=4$）。 [#5745](https://github.com/the-omega-institute/trureturing-books/issues/5745#issuecomment-7342709878)
