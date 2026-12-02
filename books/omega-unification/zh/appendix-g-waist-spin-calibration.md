# G.12.1 腰面自旋的素数壳标定与原生门读数

## 能否从一批随机输入读出同一个末端夹角？

取另一对能对齐端点且总长相同的球腰路线，沿共同法向比较自旋。一次转弯与两次转弯的单位自旋分别为 $(745+144i)/\sqrt{575761}$、$(756+65i)/\sqrt{575761}$。记任一路的单位自旋为 $e^{i\alpha}$。给定奇素数 $p$，从约分后分母恰为 $p$ 的有理单位四元数中均匀抽一个 $x$。先用路线自旋左乘 $x$，再施加同一已登记的原生双侧门。在同一末态上取两个探针 $(1,1,1,1)/2,(1,-1,1,1)/2$ 的内积平方之积，其期望记为 $M$。[两条球腰路线的标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322491856)

壳的四阶偏差为 $\delta_p=\mathbb E\sum_i x_i^4-1/2$。调和四元 theta 级数与权六新形式 $\eta(2z)^{12}=\sum_{n\ge1}a_n e^{2\pi inz}$ 给出 $\delta_p=(a_p^2-p^5-p^4)/(2p^5(p+1))$。例如 $p=3$ 的壳有 96 个点，直接求和得 $\delta_3=-5/54$。按坐标独立换号消去奇次单项式，再枚举门的两个地址，可得 $M=1/16+(\delta_p/16)\sigma\sin(4\alpha)$。64 个门中，32 个给 $\sigma=0$，另有 16 个给 $+1$、16 个给 $-1$。这些系数来自有理四次式的手算与有限枚举。[四阶矩与门地址的复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322986093)

选取已知 $\sigma\delta_p\ne0$ 的门，一次标定便给出 $Y=(16M-1)/(\sigma\delta_p)=\sin(4\alpha)$。若已知相位来自固定的有理平方半径，单看 $Y$ 能否稳定恢复 $X=\cos(4\alpha)$？固定 $N\in\mathbb Q_{>0}$，写 $a,b\in\mathbb Q$、$a^2+b^2=N$，取 $X+iY=(a+ib)^4/N^2$。前述两条路径的整数分子满足 $N=575761$。记 $E_N$ 为这个相位壳可达的全部 $Y$ 值。

::: {.theorem #thm-ou-shell-single-calibration title="单标定的精确解码与镜像极限" lean="D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.mirror_sequence D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
每个壳点都有 $X\ne0$，而且存在同一壳上的有理点列，其读数趋于 $Y$、水平分量趋于 $-X$。存在函数 $f:\mathbb R\to\mathbb R$，使壳上所有相位满足 $f(Y)=X$。每个这样的精确解码器在 $E_N$ 的每一点相对于 $E_N$ 都不连续。
:::

::: proof
相同的纵坐标只允许单位圆上两种水平坐标 $X,-X$。若两个同壳有理相位给出镜像，则两个未取四次方的有理相位的乘积经 $N$ 归一化后，有一个有理坐标的平方为 $1/2$，与 $\sqrt2$ 的无理性矛盾。因而每个可达读数决定唯一水平分量。取趋于 $\pi/4$ 的有理 Cayley 旋转作用于 $a-ib$。所得壳点的归一化四次相位趋于 $-X+iY$，而 $X\ne0$，这就排除了相对连续性。完整证明由 Lean 内核检查。
:::

在给正号的门上，已知 $\delta_p\ne0$ 时，首次读数给出 $\sin(4\alpha)$。若装置还能重放相对自旋 $e^{i\beta}=(180+19i)/181$，第二次读数给出 $\sin(4\alpha+4\beta)$。由 $\sin(4\beta)=438293520/1073283121\ne0$ 可解出 $\cos(4\alpha)$。将两次原始读数的误差合为向量 $e$。从原始读数到平面相位向量的线性反演将欧氏误差至多放大 $16/(|\delta_p|\sqrt{1-|\cos4\beta|})$ 倍。这是精确的算子范数，因为扣除偏置、除以增益后的两行都是单位向量，内积为 $\cos4\beta$。对两路恢复的单位向量 $v=(\cos4\alpha,\sin4\alpha)$ 作保真比较，$(1+v_1\cdot v_2)/2=(32039/32761)^2$。这也就是沿同一条横向参考线直接量得的末端线平方保真度。[相位标定的有理反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323116393) · [横向参考线的直接计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322331470)

**同一安装能分辨中段吗？** `MODEL` 对两次转向均成直角且转向符号不受限的三段腰面路线，取出发切向登记的单位旋子及正标量提升。设端点与原有标定给出标量分量和轴向分量的平方，以及横向分量的长度平方。横向信号与指向 $j$ 的原生参考共用同一个未知正交安装。哪些读数可以还原物理中段的长度？

::: {.theorem #paired-waist-aperture-cross-recovery lean="D5/S3/Geometry/UnitQuaternions/PairedApertureElimination.cross_recovery"}
对仪器坐标中的任意实四元数 $(a,b,c,d)$，令 $K=a^2+b^2$、$S=c^2+d^2$、$h=2ab$、$y=2cd$。三个固定原生门读出 $u=c^2$ 和 $P_\pm=(a+b\pm(c+d))^2/4$。已知 $a^2,b^2,S$，记 $z=2(P_++P_-)-(K+S)$、$p=P_+-P_-$、$v=(z^2-4a^2b^2-4u(S-u))/2$。若 $K\ne S$，则 $y=(p^2-KS-Sz-v)/(K-S)$。任意两输入若六项记录全同，乘积对 $(h,y)$ 要么依原序相等，要么交换后相等。当 $b^2<a^2$ 时，若补测的 $(a-b+\eta(c+d))^2/4$ 也相等，则 $y$ 相等，其中 $p\ge0$ 时取 $\eta=1$，其余取 $\eta=-1$。
:::

::: proof
展开得 $z=h+y$、$p^2=(K+h)(S+y)$、$v=hy$，消去 $h$ 即得商式。同一记录确定 $h,y$ 各自的平方以及两者之和，故至多留下交换。若交换给出不同的 $y$，必有 $h=-y$ 且 $K=S$。此时 $(c+d)^2=(a-b)^2$，又因 $(a+b)(a-b)>0$，按 $p=(a+b)(c+d)$ 选择符号便使第四读数等于 $S+y$。完整证明由 Lean 内核检查。
:::

回到单位旋子模型，记 $(c,d)=R(q_j,q_k)$，参考态 $(c_0,d_0)=R(1,0)$ 给出 $u_0=c_0^2$ 和 $P_0=(c_0+d_0)^2/4$。沿共同参考方向的投影平方为 $q_j^2=[S+(2u-S)(2u_0-1)+y(4P_0-1)]/2$，安装 $R$ 的两种取向均适用。由 $\sin^2(B/2)=q_j^2+b^2$ 及 $0<B<L<\pi$ 即可求出中段角长 $B$。[三次信号曝光与参考态标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333676199)

::: {.theorem #paired-waist-aperture-balanced-collision lean="D5/S3/Geometry/UnitQuaternions/PairedApertureElimination.balanced_obstruction"}
对任意实数 $a,b$，输入 $(a,b,a,-b)$ 与 $(a,-b,a,b)$ 的六项记录相同，横向交叉项依次为 $-2ab,2ab$。取正号的第四读数分别为 $(a-b)^2,(a+b)^2$。在 $|b|<a$ 的单位输入中，存在两组相同记录对应不同的 $y$，其按对比值选定的第四读数为 $1/5$ 和 $4/5$。不存在能在这一整类输入上从六项记录恢复 $y$ 的函数。
:::

::: proof
代入可知横向坐标平方及两个对角读数分别相等。令 $a=3/\sqrt{20}$、$b=1/\sqrt{20}$。两个输入都是单位四元数，对比值均为正，故第四门取正号。若对同一份记录解码，它得同时给出两个互为相反数的非零交叉项。完整证明由 Lean 内核检查。
:::

`ARGUED` 给定准确的原有标定，把每个带误差的信号读数先裁入 $[0,1]$，再按裁后的 $P_+,P_-$ 选第四门并开平方。并列时选正号。在 $a>|b|$ 时，以 $F$ 记选中的第四读数，无噪声公式为 $|c+d|=\sqrt{\max(P_+,P_-)}+\sqrt{F}-a$。若 $a-|b|\ge\lambda>0$，每项读数误差至多 $\epsilon\le\lambda^2/4$，选错门号便意味着 $|c+d|\le2\epsilon/\lambda$。把恢复的幅度裁入 $[0,\sqrt{2S}]$，可使 $y$ 的误差至多为 $16\sqrt{2S}\,\epsilon/\lambda$。在所有满足 $a>|b|$ 的单位四元数上，将每项信号读数的绝对误差限为 $\epsilon>0$。令 $E(\epsilon)$ 为使用该协议的全部记录估计 $y$ 的最小最坏绝对误差。取 $A=1+t,B=1-t$，将 $(A,B,A,-B)$ 与 $(A,-B,-A,-B)$ 同除以 $2\sqrt{1+t^2}$。令 $t\downarrow0$，可在任意正容差内令两组记录逐项相同，两目标却分别趋于 $-1/2$ 与 $1/2$。反向取界时，$S\le1/2+14\epsilon$ 便估计为零，其余用前三个裁后读数消元，得到 $1/2\le E(\epsilon)\le1/2+14\epsilon$。计入最初的 $u$ 读数，第四次自适应曝光已经测到 $Q_+$ 或 $Q_-$ 中的一项。第五次曝光取另一门号，合起来得到 $Q_\pm=(a-b\pm(c+d))^2/4$，则对所有单位输入都有 $y=P_++P_-+Q_++Q_--1$，误差至多为 $4\epsilon$。[误差界与同读反例族](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335999924)

对沿已知单位参考方向 $\theta$ 的物理投影平方，这五个固定地址给出 $(|\cos2\theta|+2|\sin2\theta|)\epsilon$ 的误差界。旧标定与参考方向均准确，曝光数只计新增的信号读数。若须对所有单位四元数和所有已知参考方向一致恢复投影，预先选址时五个地址最少。取 $\theta=\pi/8$。十二条无向轴是四条坐标轴与八条 $(1,\pm1,\pm1,\pm1)/2$。将 $(1,\pm1,\pm1,\pm1)$、$(1,\pm1,\pm\sqrt2,0)$ 和 $(1,\pm1,0,\pm\sqrt2)$ 除以二得十六个边界输入。任选四轴，总有两输入的四读相同而投影相差 $1/(2\sqrt2)$。把首分量增大 $t>0$ 再归一化，各读数的变化至多 $4t$，投影差仅除以 $1+t+t^2$。令 $t$ 趋零，严格内域的最坏误差在任意正容差下仍至少为 $1/(4\sqrt2)$。若按返回值选门，三次曝光就足够。$a=b=0$ 时，取 $u$ 和 $(c+d)^2/4$ 已可恢复。$|a|\ne|b|$ 时先测 $u$，四个幅度已知，至多再取两个对角门就能在八种符号状态中判明 $cd$ 的符号。$a=|b|>0$ 时先测 $P_+$。若首读 $P_+\ne a^2$，再取 $P_-$。非零差 $P_+-P_-$ 强制 $b=a$，给出 $c+d=(P_+-P_-)/(2a)$。差为零则必有 $b=-a$，此时 $(c+d)^2=4P_+$。最后测 $u$。首读恰为 $a^2$ 时，$(c+d)/a$ 只有 $0,-4,2,-2$ 四个候选，其后读数的相等关系只可能在 $2S/a^2=0,4,8,16,20,32$ 处改变，每种情况都可用至多两门分辨。对带噪报告，每一步保留满足误差界的全部输入，以有限门集中最小化后续最坏目标误差的门继续。单位输入与参考方向的紧性，以及每个极限标定都有精确三步树，给出最坏误差随容限一致趋零。两步下界可在参考 $(3,4)/5$ 上看到：将 $(10,\pm1,\pm1,\pm3)$ 及交换后两幅度的全部十六个输入除以 $\sqrt{111}$。任取首门，总有一种首读具有如下性质。对每个可选第二门，可在这个首读的输入中找到第二次读数也相同、目标却不同的一对；这对输入可随第二门改变。[全部 495 种预选四址设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336132572) · [最优自适应恢复](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336381550)

`ARGUED / CERT` 在 $S=1/2$ 处确有固定安装下的实际路线同读。取 $A=3/\sqrt{20},B_0=1/\sqrt{20}$。两组三个严格正长的球面弧段各作两次正交转向，总角长同为 $L\approx2.32661567$，端点内积均为零。各自出发标架中的横向向量有相同长度，二者内积等于 $A^2-B_0^2$。这与 $(A,-B_0),(A,B_0)$ 的 Gram 矩阵相同，故用同一个正交安装可得旋子 $(A,B_0,A,-B_0)$ 与 $(A,-B_0,A,B_0)$。三项 $(u,P_+,P_-)$ 均为 $(9/20,9/20,1/20)$，中段角长却分别约为 $0.83113516$ 和 $1.49548051$。第四个地址 $(q_0-q_i+c+d)^2/4$ 读出 $1/5$ 和 $4/5$。取两段 $\pi/2,L-\pi/2$ 再作一次正交转向，也给出总角长 $L$ 和正交端点，可在相同弧速下作等时参照。[两条三段路径的根式构造与区间复核](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333710206)

**只保存平方孔径时，能否辨认路线？** `MODEL` 在共同安装中，一次与两次正交路线的终端自旋 $s=A+Bi$ 分别为 $(745+144i)/\sqrt{575761}$、$(756+65i)/\sqrt{575761}$。给定高度 $t$，六个地址符号 $w_j=\pm1$ 独立，均值为 $\cos(t\log p_j)$，其中 $p_j=2,3,5,7,11,13$。前三位取 $l=(1,w_1,w_2,w_3)/2$，后三位同法取 $r$。仪器只报告 $\operatorname{Re}(ls\bar r)^2$。按这两条路线的读数组合将 64 种地址分为五类，类别大小 $16,8,16,16,8$，对应读数依次为 $0,B^2,(A-B)^2/4,(A+B)^2/4,A^2$。代入上述两对 $(A,B)$ 即得每路五值互异，两路只共享零。各类概率 $p_i(t)$ 是该类地址的 $\prod_j(1+w_j\cos(t\log p_j))/64$ 之和。`CERT` 在 $[992,1008]$ 的 12 个实际零点中，取排名 644、649、651、652、653，令五项类别概率逐项等于均匀扫描所得概率，所得五权约为 $0.072421,0.290953,0.010256,0.255110,0.371260$。每选四点，其四列与目标构成的行列式均非零，故五点最少。 [平方孔径与五点校准](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334916816)

`ARGUED` 两路线等先验，组内保持同一路线及两路通用的抽高律。分类者只见带误差的数值。扰动者可对每条路线的每次真实地址，在真读数的闭 $\epsilon$ 区间内选择报告。设 $x_i,y_i$ 为第一、二路第 $i$ 类的读数。两类有共同报告恰当 $|x_i-y_j|\le2\epsilon$。代入上述有理读数，第一路能与第二路至少一类重合的类别，在 $0\le\epsilon<16511/1151522$ 时只有 $\{0\}$，从此门槛至 $\epsilon<14535/575761$ 为 $\{0,1,4\}$，达到后一门槛则为全部五类。每个所列类别也都能与第二路的同类共报。记所列类在高度 $t$ 的总概率为 $a(t)$。把整个报告向量能由第二路产生的情况判给第二路。犯错只可能来自第一路的各次地址全落入这些类。反向让两路使用同一组高度及地址，并在这些类逐项报告两路真值的中点，便形成等质量的共同报告。给定高度后各次重新独立抽门，所以两界相等。各次独立重抽高度时，最坏扰动下的最小误判率为 $(\mathbb E a)^n/2$，全组共用隐藏高度时为 $\mathbb E[a^n]/2$。在均匀扫描的中档误差、两次曝光时，两者约为 $0.116475$ 和 $0.118193$。 [精度阈值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334957128) · [组内时钟与风险矩](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335104556)

`CERT` 原窗口即使全取 12 个零点，精确匹配单次五项概率后，中档共高双次风险也至多约 $0.118023$。令 $\gamma_k$ 为按正纵标排序、计重数的第 $k$ 个零点高度。保持扫描目标 $[992,1008]$，只扩展同中心的采样闭窗。取五项类别概率及低、中两档共高双次风险为目标，首次可行半宽为 $\gamma_{657}-1000\approx9.806591$。在此之前，一个线性泛函把可用的第 641 至 656 个零点与目标严格分开。新加入第 657 个零点后，644、645、646、651、652、653、657 七点的解全为正。17 个可用零点中全部 12,376 种六点选择与目标组成的行列式均非零。

`ARGUED` 固定正窗宽与正整数 $N$，目标改为各移动窗口自身的均匀扫描。需同时匹配的齐次坐标是五项概率及 $p_0^k,(p_0+p_1+p_4)^k$（$2\le k\le N$）。五概率和为一。各次幂在第一余弦坐标的最高次系数不成比例，各单次类别的单轴 Walsh 系数都为零。每个非恒组合都有涉及至少两轴的余弦模式，其中两种符号变体的非零对数频率之比无理，这由唯一素因子分解得到。固定窗宽的平均不能同时消去这两支，故移动均值的仿射维数为 $2N+2$。冻结的经典 RH 结论 [@thm-ou-ch03-imported-rh] 给出 Littlewood 计数余项 $S(T)=O(\log T/\log\log T)$ 的前提，因而每个固定长度的充分高小段都含零点。连续均值到各支撑超平面的距离在相位紧集上有统一正下界。在足够细的小段中各取零点，凸分离与 Carathéodory 定理遂给每个充分高窗口的 $2N+3$ 点正权上界。任意更小节点集的仿射包只能在孤立中心截到解析目标；有界区间内只需考虑有限多个节点集。除局部有限的例外中心外，节点数因此恰为 $2N+3$。[经典零点计数余项及文献](ch12-shared-arithmetic-clock.md) [最小采样半宽](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335154330) · [各观测次数的节点数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335189479)

`ARGUED / CERT` 令每组共用同一隐藏高度，给定该高度后各次独立重抽地址。若只指定正整数 $n$ 这一个组长的两档风险，权重可按这个组长另选。对 $1\le n\le16$，每个长度在十二个零点中都存在正权三点解，而全部 66 个点对的行列式逐一排除了两点解。以各档窗内零点上的最大模糊概率归一化，第十七阶连续矩分别大于 $1.0486,1.0231$。概率空间上 $L^n$ 范数单调不减，故此后两档连续风险均超出各自的离散上界。两档模糊概率的最大值均在约 $995.794$ 的高度，分别约为 $0.628837,0.661589$；离散零点最大值分别小于 $0.485223,0.530393$。连续性给出各自一个正长度小区间，其上概率处处高于离散最大值。比较这些指数底数，任意零点加权的风险相对于连续扫描的比都趋于零。 [首次失效的组长](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335454505) · [两种采样的衰减速率](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335357458)

离开共同法向的复平面后，可以把四条坐标轴当作探针一起运输。对单位四元数 $q$，令 $T(q)=\sum_{e\in\{1,i,j,k\}}(qe)^{\otimes4}$。原始四阶张量抹去了每条轴的符号和四轴的次序。一次额外的已知右乘标定能消除多少歧义？

::: {.theorem #thm-ou-waist-quaternion-quartic-frame title="四阶标架的距离与双标定" lean="D5/S3/Geometry/UnitQuaternions/QuaternionQuarticFrame.quartic_frame_law"}
给定单位四元数 $q,r$，记 $s=\bar q r$，$P(s)=\sum_{j=0}^{3}s_j^4$，$h=2-2\max_j|s_j|$，$k=2-2|s_0|$，$t=s_0^2$。单次测量的平方距离 $A=\|T(q)-T(r)\|_F^2=8(1-P(s))$ 满足 $6h\le A\le16h$。两张量相等当且仅当 $s\in\{\pm1,\pm i,\pm j,\pm k\}$。取 $u=(1+2i+2j)/3$，令 $B=A+\|T(qu)-T(ru)\|_F^2$。则
$$
B=8\bigl(2-P(s)-P(\bar u s u)\bigr),\qquad
\frac89(1-t)(1+35t)\le B\le16(1-t^2)-\frac{16}{3}(1-t)^2 .
$$
此外 $\tfrac49k\le B\le32k$，且 $B=0$ 当且仅当 $r=\pm q$。
:::

::: proof
每副正交标架的张量范数平方为 $4$。交叉项是两副标架内积的四次方之和，等于 $4P(s)$，因为相对旋转的四列是 $s$ 坐标的带符号置换。这给出单次距离与八个可混淆的符号轴。第二次标定把相对四元数换成 $\bar u s u$。上式的下界对 $t<1$ 严格为正，故只有中心的两个符号还能给出相同的两次读数。完整证明由 Lean 内核检查。
:::

对上面的两枚平面自旋，代入得 $s=(180-19i)/181$，从而单次张量距离 $\sqrt A=13680/32761$。这是张量的 Frobenius 距离，与前段的末端线保真度使用不同的读数。[有理路径与张量计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324282167)

在相对旋子 $s=(180-19i)/181$ 的这组路线中，未知探针朝向还能用三个四阶矩设置来处理。对 $p=3,7,23$ 分别在 $\sum_j u_j^2=p^2$ 的本原整四维向量中均匀取样，归一化为 $u/p$。三壳的混合权重依次为 $754236511551/17682836251648$、$385935635950571/1060970175098880$、$629780348455249/1060970175098880$。用输入 Hopf 坐标 $(X,W)$ 作基准，在两个输出中都消去第一条路线的全部横向相位，使第一路横向乘子为 $1$。两路逐样本保留 $X$，横向分量分别为 $W$ 和 $s^2 W$。此后施加原生双侧门 $(h,k)$，同一探针 $n$ 的拉回为 $\bar h n k$。记 $P_{abc}(n)$ 为三地址 $a,b,c$ 中最大的四阶标量矩绝对差。四分之一转对称性消去方向权重为一、二、三的各项，余下的横向矩为 $\mathbb E W^4=-175392442826/3574557718839$。`ARGUED` 令 $L$ 为 $\bar h n k$ 的 $j$ 分量加上 $i$ 倍的 $k$ 分量，在此基准下单门的有符号四阶差为 $(\mathbb E W^4/8)\operatorname{Re}[(s^8-1)\bar L^4]$，取绝对值就得到下述门分数的标定。冻结定理从乘上该因子的门分数开始。[三壳的物理标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325190559)

::: {.theorem #thm-ou-three-native-quartic-margin title="共同未知方向下的最优三门四阶余量" lean="D5/S3/Geometry/UnitQuaternions/NativeQuarticMargin.triple_margin D5/S3/Geometry/UnitQuaternions/NativeQuarticMargin.pair_blind"}
令 $Q=\|n\|^2$，$g_0=535423030043077792576800/1046952471862851297731608003$。令 $S_{abc}(n)$ 为三个已标定门分数的绝对值之最大者。任意三地址都有某个非零实方向使 $S_{abc}(n)\le g_0 Q^2$。对所有实方向均有 $S_{abc}(n)\ge g_0Q^2$，当且仅当三地址的横向线性式类别按四分之一转等价后是 $\{-x+iz,-y,-x-iz\}$ 或 $\{-x+iy,-z,-x-iy\}$，其中 $n=(x,y,z)$。达到界限的无序地址组三元组共有 $256$ 个。任意两地址都有一个非零整数方向，使两个门分数同时为零。
:::

::: proof
两个获胜类别族都含一对共轭方向和一根轴；对应的四次式给出对所有方向的齐次下界。其余类别组三元组各有一个给出严格上界的整数方向。两族各有 $4\cdot8\cdot4$ 种地址选择。对两地址，四次式的一个线性零因子各给出一个整系数平面；两个过原点的平面有非零整数公共方向。这两个冻结声明验证了标定门分数的最优界和两门公共盲向。完整证明由 Lean 内核检查。
:::

若每条候选路线允许拟合自己的安装，一组固定地址能排除所有共同报告吗？把第一条路线上的安装写成单位向量 $x$，第二条写成 $y$。一次带标签的测量给出两个待比较的数 $\langle a,x\rangle$、$\langle b,y\rangle$。两条主行等长，就能先把这一次读数对齐。其余各对测量行每对至多消去一个自由维度。

::: {.theorem #thm-ou-waist-matched-row-collision title="两种安装在一个子空间上同读" lean="D5/S3/Geometry/WrappedGyroscope/MatchedRowCollision.aligned_collision"}
设 $E$ 是 $d$ 维实内积空间，$a,b\in E$ 且 $\|a\|=\|b\|$。另给 $m<d$ 对向量 $(A_i,B_i)$。存在正交线性同构 $R:E\to E$ 及线性子空间 $K\subseteq E$，使 $Ra=b$、$d\le\dim K+m$，而且 $K$ 含有单位向量。对一切 $x\in K$，有 $\langle a,x\rangle=\langle b,Rx\rangle$，并且对每一个 $i$ 都有 $\langle A_i,x\rangle=\langle B_i,Rx\rangle$。
:::

::: proof
取关于 $(a-b)^\perp$ 的反射。等长条件使它把 $a$ 送到 $b$，在 $a=b$ 时它是恒等映射。令 $K$ 为 $m$ 个线性形式 $x\mapsto\langle A_i,x\rangle-\langle B_i,Rx\rangle$ 的共同核。秩至多为 $m$，所以核中有非零向量，归一化后即给出所需的两个单位安装 $x,Rx$。完整证明由 Lean 内核检查。
:::

`MODEL` 每条路线的安装可从所有单位四元数中独立选取，并在整张地址表上固定。定理中的 $R$ 只构造一对允许的方向 $x,Rx$。实际选择的是这两个方向，仪器无须实现反射本身。对本节的两个腰球末态，任一固定地址都给一对单位四维行。因此任取四个地址都能拟合出逐项相等的有符号内积，平方和同一点击响应均保留此相等关系。

`CERT` 对响应 $8(1+3u-4u^2)/15$，其中 $u$ 为平方内积，按六位符号字典序、正号在前、从零编号，地址 $4,11,15,17,24,27,28$ 已能分开所有拟合。令 $L=(1,\ell_1,\ell_2,\ell_3)$、$H=(1,r_1,r_2,r_3)$ 分别取地址的前后三个符号。地址的两行分别为 $L(745,144,0,0)\bar H$ 与 $L(756,65,0,0)\bar H$，共同除以 $4\sqrt{575761}$。两个平方内积 $u,v$ 同读时，要么带符号的内积相等或互为相反数，要么 $u+v=3/4$。后一分支至多出现五次时，约去同时反转第二个安装后，共 1,086 组齐次系统。模 1009 的满秩检验把每组的非零共同根排除。选六条后一分支时，七种六元子集各有两个加权矩阵，四个顺序主子式均为正，故同样排除。

反向检验从 32 种不同的无向地址行对中选六种。在两侧分别作有符号坐标置换，产生 64 个共同的地址置换，906,192 种选择归为 14,848 个轨道。对每个代表取六条带符号的线性等式，在其整数核找到两个独立向量。在这个二维空间上，二次型 $\|x\|^2-\|y\|^2$ 的行列式非正，从而有等范数非零解。共同归一化即得六项同读。这给出上述独立、全单位球安装模型中恰需七个预定带标签地址的结论。[行生成、分支秩与六地址轨道检验的完整程序](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336469736)

## 固定相对旋子时的配对次序差

现在固定相对旋子 $s=(180-19i)/181$，看每个地址在同一输入上的两次序差。从八个实部为正的 Hurwitz 半单位中选取左右门旋子 $h,k$，下文以 $g=(h,k)$ 表示地址。令 $G_g(x)=hx\bar k$、$H(x)=xi\bar x$，以 $C_g(x)=\|H(G_g(x))-G_g(H(x))\|^2$ 表示两次序输出的平方弦长。[两路线的共同输入与读数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326479938)

::: {.theorem #thm-ou-paired-hopf-native-support title="单地址次序差的精确闭区间" lean="D5/S3/Geometry/UnitQuaternions/PairedHopfSupport.paired_range"}
对固定地址，$D_g(x)=C_g(sx)-C_g(x)$ 在单位自旋 $x$ 上的全部取值恰为闭区间 $[-b_g,b_g]$。写 $a=\bar k h$，则 $b_g=(76/181)\sqrt{a_j^2+a_k^2}$。半宽 $0,76/(181\sqrt2),76/181$ 的地址数依次是 $16,32,16$。
:::

::: proof
令 $t=\bar i\bar k i k$。酉乘法保持弦长，故 $D_g(x)=-2\langle\bar s a s-a,xt\bar x\rangle$。第一项的长度是 $(38/181)\sqrt{a_j^2+a_k^2}$，后一个纯单位指针随 $x$ 遍历整个二球面。标量投影取到区间两端及其间每个值。分类两个门旋子的轴向与符号给出三个重数。完整证明由 Lean 内核检查。
:::

在同一对路线、同一输入和固定的相对旋子 $s=(180-19i)/181$ 下，还可以反推输入自旋。选取四个分别读取两个列向量之两个坐标的地址，保留每项次序差的符号。撤去共同尺度 $76/181$ 和已知的正交行标架后，读数给出输入自旋 $q$ 的旋转在 $j,k$ 平面上的子矩阵 $B$。因此恢复精度取决于从这个平面块能区分哪些自旋。[四地址的物理读数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326720251)

::: {.theorem #thm-ou-paired-square-plane-block title="平面旋转块的符号歧义与逆误差" lean="D5/S3/Geometry/UnitQuaternions/PairedComplexSquareInverse.plane_block_law"}
写 $q=a+bi+cj+dk$，令 $z=a+bi$、$w=c+di$。从平面块可读出
$$
z^2=\tfrac12[B_{11}+B_{22}+i(B_{21}-B_{12})],\qquad
w^2=\tfrac12[B_{11}-B_{22}+i(B_{21}+B_{12})].
$$
两个右端 $Z,W$ 可实现当且仅当 $|Z|+|W|=1$。原像由两个独立的平方根符号决定，通常有四个自旋，任一分量为零时有两个。对两个自旋，分别选取两分量的最短符号弦长，取平方和的平方根为商距离 $d$，令 $\Delta=\|B-B'\|_F$。全局有 $d^2\le\Delta\le 2\sqrt2\,d$，逆估计的最优 Hölder 指数为 $1/2$。若两个自旋的两个复分量模长均至少为 $m$，其中 $0<m\le1/\sqrt2$，则 $d\le\Delta/(2m)$，且此系数可达。
:::

::: proof
代入 $qj\bar q$ 和 $qk\bar q$ 的平面坐标即得两条平方公式。每个平方只留下一个独立的符号选择。又有 $\Delta^2=2(|z^2-z'^2|^2+|w^2-w'^2|^2)$。要估计第一项，把 $|z^2-z'^2|$ 写成 $|z-z'|\,|z+z'|$，第二项同理。在内区，两个因子中较大的至少为 $\sqrt2\,m$。取共同的 $z=\sqrt{1-m^2}$，令另一分量依次为 $m,im$，即可达到内区界。令 $m$ 趋向零，这组例子也给出全局逆估计的指数限制。[平面块的反演与误差计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326781850)完整证明由 Lean 内核检查。
:::

在旋转空间中，平面块给出的候选集是 $\{X,JXJ\}$，其中 $J$ 是绕第一坐标轴的半转。现在把同一输入经一个原生门词制备后，再读一次平面块。记门词两侧按时间次序形成的旋转为 $A,B$，则第二次的候选集在 $AXB^{-1}$ 处读取。`ARGUED` 平面块给出连续旋转的候选集。下述冻结声明将候选集写成三维坐标空间的可逆映射集合，并对原生门词计数。[两次四数观测的物理标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327103405)

::: {.theorem #thm-ou-native-two-frame-order title="第二个标架何时消除平面块歧义" lean="D5/S3/Geometry/UnitQuaternions/TwoFrameIntertwiner.native_ambiguity D5/S3/Geometry/UnitQuaternions/TwoFrameIntertwiner.native_word_counts"}
令 $U=A^{-1}JAJ$、$V=B^{-1}JBJ$。冻结陈述取 $X,Y\in\mathrm{Equiv.Perm}(\mathrm{Axis})$，其中 $\mathrm{Axis}=\mathbb R^3$ 是全体实坐标三元组。约定 $X$ 的单标架候选集为 $\{X,JXJ\}$。两者在前后两个标架均有相同的候选集，当且仅当 $Y=X$，或同时满足 $Y=JXJ$ 与 $UX=XV$。若两侧门词都把无向第一坐标轴送回自身，第二组保留原来的全部歧义。若恰有一侧送回，前后读数合在一起唯一确定旋转。对长度为 $n$ 的单侧门词，送回该轴的个数 $m_n$ 满足 $3m_n=8^n+2(-4)^n$。两侧地址独立，故长度二的双侧门词中，双返回、恰一返回和双不返回的个数依次为 $1024,2048,1024$。
:::

::: proof
把 $JXJ$ 与 $X$ 分别送到第二个标架，消去两侧可逆因子即得 $UX=XV$。返回的一侧给出恒等算子，未返回的一侧给出非平凡半转，所以恰一侧返回时互联等式无法成立。每次单侧施门向三个无向坐标轴中的另外两个分别转移四种地址，在三个状态上迭代即得返回数公式。完整证明由 Lean 内核检查。
:::

## 从原生门读数恢复相对旋转

固定门地址 $g$。在每条路线上，把该路的输入送入两种操作次序，测量两个输出之间的平方弦距。两路的输入分别为 $x$ 与 $sx$，带符号的配对差为 $D=C_g(sx)-C_g(x)$。记相对旋子为 $s=s_0+u$，门方向为 $\alpha=\operatorname{Im}(\bar k h)$，转动后的指针为 $p$，并记 $R=\operatorname{Ad}_{\bar s}$。配对差为 $D=-2p^\mathsf{T}(R-I)\alpha$，可达半宽为 $b_g=4|u\times\alpha|$。取 $h_0=(1+i+j+k)/2$，共同输入 $1,h_0,\bar h_0$ 将地址指针转至一组正交单位基。因此三次配对差的平方和等于 $b_g^2$。[三种标定制备](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327355737)

要估计轴张量 $uu^\mathsf{T}$，按门方向的实际长度使用平方半宽 $q_g=b_g^2/16$。三个坐标轴各测一次，四个体对角方向各测两次。设另一个旋子的虚部为 $v$，置 $H=uu^\mathsf{T}-vv^\mathsf{T}$。将 $q_g(u)-q_g(v)=|\alpha|^2\operatorname{tr}H-\alpha^\mathsf{T}H\alpha$ 按这十一次观测展开，得
$$
\mathbb E(\Delta q_g)^2=\frac{\|H\|_F^2+3(\operatorname{tr}H)^2}{11}.
$$
对每单位 $\|H\|_F^2$，最小平方分离度为 $1/11$，转角相同而轴向不同的非平凡旋子可达到此值。任取分配，若轴向与对角的总权重为 $a,d$，分别用三种无迹对角差及三种坐标剪切矩阵取平均，即得这一最小值至多为 $\min(a/3,d/8)\le1/11$。等号要求 $a=3/11,d=8/11$，故十一次是达到最优值的最小等权预算；逐项读取三种输入时共需三十三个配对差。[平方半宽的最优测量分配](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327535687)

保留符号时，两个整行就决定 $R$。在前两行各读三个坐标轴，第三行由前两行的有向叉积给出。在指针限于三个坐标方向的固定实验中，五种标量设置无法分辨全部旋转。按固定指针 $p=e_j$ 给五个设置分组。已知非零门方向 $\alpha$ 时，由 $D=-2p^\mathsf T(R-I)\alpha$ 标定得到 $p\cdot\alpha-D/2=p^\mathsf T R\alpha$，所以门方向探测的是 $R$ 的第 $j$ 行。按组大小递减排列并记住原有行号，第二组至多有两个方向，第三组至多一个。让第二组对应的行垂直于本组方向，第三组对应的行垂直于第二组所选的行和本组已有的方向。两行均取单位长度，再按原有行序补成正定向标架。同时翻转所选的两行即得另一旋转，五个读数全都相同。若 $P$ 为两行的投影，两个不同旋转 $R,S$ 满足 $\|P(R-S)\|_F^2/\|R-S\|_F^2\in[1/2,1]$，因为 $(R-S)(R-S)^\mathsf T$ 是相对转轴正交补上投影的标量倍数。两端均可取到，故按 Frobenius 距离衡量，已标定两行读数的最坏反演因子为 $\sqrt2$。相应旋子仍有整体符号歧义。[有符号原生门的测量设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327640147)
