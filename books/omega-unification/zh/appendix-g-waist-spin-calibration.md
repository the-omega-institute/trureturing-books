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

## 只保留无向直线读数，还能恢复多少信息？ {#ou-waist-unoriented-winding}

相对旋子 $s=(180-19i)/181$ 所给的转角 $\theta\in[0,\pi]$ 满足 $h=\sin^2(\theta/2)=361/32761$。若仪器看不出指针的正反，可用无向直线 $[n]$，记录损失 $1-\langle Rgn,Sgn\rangle^2$。这里 $R,S$ 是两路在共同坐标中的运输，$g$ 遍历十二个正四面体安装。先问只存均值能否恢复两路的相对角。[实际路线与相对角](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327938251)

::: {.theorem #thm-ou-waist-mixed-lines title="坐标线与体对角线的混合均值" lean="D5/S3/Geometry/UnitQuaternions/TetrahedralLineCalibration.line_calibration_law"}
以 $2/5$ 的概率选择坐标线、$3/5$ 的概率选择体对角线，再对每类直线在十二种安装上均匀平均。对任意相对转轴，混合损失为 $M(h)=(32/15)h(5/4-h)$。它至少是 $(8/15)h$，半转时取等号。
:::

实际路径的 $h<1/4$，相同均值对应的另一代数根 $5/4-h$ 超过 $1$。所以单圈数值 $468898568/16099246815$ 已经确定相对角。对于可交换的闭路运输，把两条闭路各完整重复两次，参数变为 $T(h)=4h(1-h)$。若两个不同参数在一圈和两圈都给出相同均值，则一圈要求 $h+h'=5/4$，两圈进一步要求 $T(h)+T(h')=5/4$，从而 $hh'=5/16$。唯一的一对是 $(5\pm\sqrt5)/8$，即相对角 $72^\circ$ 与 $144^\circ$。圈数为五的倍数时两者读数都为零，其余整数圈数都给出 $2/3$。即使由之前的均值决定下一次跑几圈，这对角仍无法分开。[整数圈与单圈反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328758483)

将允许的输入限于原生 Hurwitz 旋转与这对腰球路径的相对旋转所生成的群，精确读数有额外的算术信息。记单位旋子的标量分量为 $w$，取保真度 $s=w^2=1-h$。均值为 $M=8(1+3s-4s^2)/15$，候选根为 $(3\pm\sqrt{25-30M})/8$。每个可达旋子都有有理坐标。若两根都是非负有理数的平方，则有 $u^2+v^2=3/4$。清分母后模三考察平方剩余，两个分子和公分母都须被三整除，与最简性矛盾。因此噪声为零时，选取有理平方就能唯一恢复 $s$。[有理旋子群与保真度的选根](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330343850)

一次读数若受绝对值至多 $\epsilon>0$ 的确定性误差扰动，选根的稳定性取决于容许的门深。腰球旋转绕同一轴的幂稠密于该轴的旋转圆，原生旋转又可把这条轴送到另一条坐标轴，由此生成的旋转在 $\mathrm{SO}(3)$ 中稠密。门深不限时，两输入可给同一观测恰当且仅当它们的理想均值相差至多 $2\epsilon$。在整个 $s\in[0,1]$ 上，两个相距 $d$ 的保真度，其理想读数差的最小绝对值为 $(32/15)d\max(0,d-3/4)$。以可行保真度集合的上下确界中点解码，并用有理群逼近任意满足严格噪声界的一对参数，可得可达输入上绝对误差上确界的精确值。闭包是实旋转群，逼近闭包中的极值对并不要求可数的可达群中存在取得该值的一对。公式为
$$
R(\epsilon)=\tfrac12\min\left\{1,\tfrac38+\sqrt{\tfrac9{64}+\tfrac{15}{16}\epsilon}\right\}.
$$
可达的有理旋子用精确值解码，故 $R(0)=0$。对任何正噪声，靠近闭包中碰撞对的可达输入给出上述上确界，故 $R(\epsilon)$ 的右极限为 $3/8$。任意实旋转本身就可能有完全相同的无噪声读数。实际腰球对的 $s_*=32400/32761$ 靠近一。只要求排除 $s\le3/8$ 的另一分支时，原生半转已达到该分支的最小读数 $8/15$，故两支在该实例上仍能分开的条件恰为 $\epsilon<(8/15-M(s_*))/2=270578880/1073283121$。若门串最多调用该腰球旋子五次，夹在其间的原生控制次数不限，整数枚举给出 $304$ 个不同的 $s$。此有限集合上精确恢复每个 $s$ 的临界噪声半径约为 $6.45850\times10^{-7}$，即不同读数最小间距的一半。[噪声界与有限深度枚举](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330446432)

若要恢复完整旋转，可在信号前依次设置已知原生控制。十二条 Hurwitz 单位旋子线 $[u]$ 给出带标签的均值 $M((u\cdot q)^2)$。四条坐标线构成一组正交基，八条 $(1,a,b,c)/2$ 按符号乘积 $abc=\pm1$ 再分成两组正交基，异基向量的内积平方恒为 $1/4$。每组任选三条，精确读数按有理平方选根给出 $t_u=(u\cdot q)^2$，第四项由同基四项之和为一补出。三组基下的无迹对角矩阵子空间两两正交，合计九维，张满无迹实对称四阶矩阵。因此 $qq^{\mathsf T}=\sum_u t_u uu^{\mathsf T}-I/2$，这九次预设读数便确定旋转。遗漏同一基中的两条线时，取它们为两种原生输入，所有受测线对两者都给出相同读数，故在仅从这十二条原生线预选设置的模型中，九次最少。[九个固定设置的反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330695391)

到了实旋转闭包，十二个带标签的读数可以在不同保真度下完全相同。两输入在每条坐标线上的坐标平方要么相等，要么相加为 $3/4$。各自四项之和都是一，所以若有改变，只能有两项互换。若其中一项是标量坐标，记互换的平方为 $a^2,b^2$，令 $z=(a^2-b^2)^2$。对每种可能的坐标符号，八条半整数线上的同读方程都推出 $z(16z-5)(2z-1)=0$。保真度差的绝对值只能为 $0,\sqrt5/4,1/\sqrt2$，且三者都能达到。最大值取在 $q=(2+\sqrt2,-2+\sqrt2,\sqrt2,\sqrt2)/4$ 与交换其前两坐标所得的旋子上。二者内积为零，对应旋转之间的短弧角为 $\pi$。任意正噪声下，可达输入能逼近这对旋转，直至两者可以给出共同观测。反过来，噪声递减至零时，紧性保证可共用观测的任意输入对的极限都在理想读数上逐项相同。用可行保真度上下界的中点解码，十二个控制的最坏保真度绝对误差在零点的右极限恰为 $1/(2\sqrt2)$。按旋转间短弧角衡量，任意正噪声下的最坏误差至少为 $\pi/2$。[代数消元与两对同读实例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330869827)

要找全同读的旋转对，可换到至少一个坐标平方不同的基。上式对 $qq^{\mathsf T}$ 的反演保证这样的基一定存在，换基只会置换十二条控制线。若 $z=5/16$，余下两个坐标平方为 $0,1/4$。若 $z=1/2$，两者均为 $1/8$。遍历符号、坐标置换与三组基，恰有 $120$ 个二点纤维。其中 $48$ 对旋子提升的内积绝对值为 $1/4$，另 $72$ 对内积为零。其余每个旋转的读数都唯一。每个双点集都装得进半径 $\pi/2$ 的测地球，由紧性，噪声趋零时也得到相应的渐近上界。因此旋转角度的最优最坏误差右极限恰为 $\pi/2$。

再加一个固定控制即可分开这些旋转对。记腰球旋子为 $W_x=(180,19,0,0)/181$，通过原生门转动其轴便有 $W_y=(180,0,19,0)/181$。只须增加 $[W_x^2W_y]$ 上的一个读数，就能区分全部 $120$ 对。旋转群紧致，由此十三项读数在其像上的逆一致连续。若该附加控制只调用一次腰球旋子，至少仍有 $32$ 对同读。允许两次调用时至少还剩十对，恰好三次时共有 $1872$ 条可用控制线，其中 $576$ 条足以区分全部旋转对。若每条附加控制最多只能调用一次腰球旋子，要分开这些旋转对就至少要加三行，允许两次则最少加两行。[同读分类与控制门的精确枚举](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330994577) · [浅门设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331235413)

第十三个控制还使小噪声下的误差具有线性界。沿旋转的切方向，变化的平方 $\dot t_u\ne0$ 只有在 $t_u=3/8$ 时才能让 $M(t_u)$ 一阶不变。取一组含变化平方的基，同基四项导数之和为零，故必有两项正在变化，二者都等于 $3/8$。经有符号置换，可写 $q=\sqrt{3/8}(1,1,c,d)$，并把切向量缩放为 $(1,-1,e,f)$，其中 $c^2+d^2=2/3$。选取符号 $j,k$ 使 $0<|jc+kd|<2$。在两条半整数线 $(1,-1,\pm j,\pm k)/2$ 上，平方都严格介于零与 $3/8$ 之间。若它们的读数也一阶不变，就须同时有 $2+(je+kf)=0$ 与 $2-(je+kf)=0$。因此原生十二项读数处处具有满切秩。在配有旋转角测地距离的紧流形 $\mathrm{SO}(3)$ 上，这个光滑读数映射的单位切向量像长度有一致正下界，给出局部逆的统一界。第十三项分开全部同读对；紧性再将远离对角线的读数差下界与局部界结合，得到从最大读数误差到测地误差的全局 Lipschitz 界。噪声半径 $\epsilon$ 趋于零时，最优最坏旋转角误差与 $\epsilon$ 同阶。[切方向的反演与小噪声界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331054353)

若允许自由选择全部控制，七个有限门串就能在整个旋转群上给出 Lipschitz 逆，每串只调用一次腰球旋子。检验的方法是对两个候选单位旋子取 $x=q+r$、$y=q-r$。在方向 $h$ 同读时，要么 $h\cdot x=0$，要么 $h\cdot y=0$，要么 $8[(h\cdot x)^2+(h\cdot y)^2]=3\|h\|^2(\|x\|^2+\|y\|^2)$。按顺序取七条整数方向 $(0,0,19,180)$, $(180,0,19,0)$, $(161,199,-161,-199)$, $(199,-161,-161,199)$, $(19,180,0,0)$, $(0,19,180,0)$, $(161,-161,199,-199)$。任取四条都线性独立。对每个五元子集 $S$，存在明确列出的整数权重，使 $\sum_{i\in S} w_i(3I/8-h_ih_i^{\mathsf T}/\|h_i\|^2)$ 正定。若五行都满足第三种二次式，对 $x,y$ 按相同权重求和便与正定性矛盾。因此每个非零向量至多被三行消去，满足第三种二次式的行至多四条。约去交换 $x,y$ 的对称后，余下 $665$ 种分配。对每种分配的二次方程，精确的有理线性代数运算都推出 $x=y=0$。同一证书也排除了读数一阶不变的切方向。[七个物理控制及完整秩验算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331507075)

若有缺测，所需的控制还取决于是否知道丢了哪一项。上述指定七行中任删一行，剩余六项即使标签完整，也可由两个不同旋转给出。增加整数方向 $(25199,38879,32761,32761)$ 的一行，该行只需两次腰球调用，此时八行中任取七行都具有 Lipschitz 逆，故可以容忍一个已知位置的缺测。若允许一个数值被任意改写且位置未知，第九行可取沿三个坐标轴的腰球乘积 $W_iW_j^2W_k^3$，共六次调用。九行中任取七行仍能稳定确定旋转，故也容许两个已知位置的缺测。两个候选若都在九个观测中符合至少八项，就必定至少有七项相同，从而是同一旋转。[六行同读对](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331572157) · [一个已知位置的缺测](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331663108) · [一个位置未知的错读](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332017131)

若每条导频轴都有自己的未知相位原点，还能读出原始保真度吗？写实四元数 $q=(w,v)$。在轴向量 $n$ 上，用 $(x,yn)$ 作 Hamilton 左乘，其中 $x^2+y^2=1$。所得标量分量为 $z=wx-(n\cdot v)y$。对单位信号与单位轴，混合线损失的标定值 $2-15M/4=8z^4-6z^2$ 给出一条可扫描的曲线。轴内允许用一次固定的平面旋转改变整条曲线的相位原点。[导频与原始保真度的物理读法](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330686245)

::: {.theorem #thm-ou-blind-axis-fidelity title="独立相位原点下的轴扫描与正交三轴恢复" lean="D5/S3/Geometry/UnitQuaternions/BlindAxisFidelity.phase_criterion D5/S3/Geometry/UnitQuaternions/BlindAxisFidelity.frame_recovery"}
设 $A(q,n)=w^2+(n\cdot v)^2$。对任意实四元数 $q,p$ 及实轴向量 $n$，两条 $8z^4-6z^2$ 曲线可整体移相重合，当且仅当 $A(q,n)=A(p,n)$。若三个轴 $n_i$ 是方阵 $R$ 的行且 $R^\mathsf{T}R=I$，则 $\sum_i A(q,n_i)=\|q\|^2+2w^2$。因而对等范数信号，三条曲线允许各自移相后仍逐轴同读，就有相同的平方标量分量。
:::

单位旋子的保真度可由三轴总和减一再除以二恢复。对上面的腰面相对旋子，三条坐标轴的读数依次为 $1,32400/32761,32400/32761$。零振幅的轴也适用同一判据。若只要求安装轴线性独立，下面的原生门实物算例会给出另一种结果。

::: {.theorem #thm-ou-oblique-pilot-obstruction title="斜置三轴上的原生门同读对" lean="D5/S3/Geometry/UnitQuaternions/BlindAxisFidelity.native_obstruction"}
把 $(1,1,-1),(1,-1,1),(3,1,-5)$ 分别归一化，得到三个线性独立的单位轴。有两个原生门词的乘积分别为 $(1+i+j+k)/2$ 与 $i$，平方标量分量依次为 $1/4$ 与 $0$。二者的三项 $A$ 同为 $(1/3,1/3,9/35)$，对应的三条完整扫描曲线均可逐轴移相重合。在这组安装上，任何仅用三项 $A$ 的解码器都无法对所有原生门词恢复保真度。
:::

再问两种参考线能否区分。将同一对路线共同旋转，使相对转轴在仪器中为 $a=(2,3,6)/7$。固定参考线为 $n=(1,2,3)/\sqrt{14}$ 或交换其前两坐标得到的 $n'$，各读十二个安装。这两个假设的均值相同。保留重复值的重数，容许各坐标误差由对手任意联合选取。若每个损失都有绝对值至多 $\eta$ 的未知误差，而仪器保存全部十二个实数、擦去安装标签，将两组无扰值分别排序为 $x_i,y_i$。首次出现共同观测的半径为 $\max_i|x_i-y_i|/2$。排序匹配使最大配对距离最小，逐对中点给出临界时的共同读数。在这里它是 $792581765877/252541371805058\approx0.00313842$。[十二项读数的无标签比较](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328636415)

方差为何能检出坐标的交换？令 $D(v)=(v_1^2-v_2^2)(v_1^2-v_3^2)(v_2^2-v_3^2)$。对十二种安装的有符号内积 $p=a\cdot gn$，将 $n$ 换成 $n'$ 前后，六次幂**总和**之差为 $60D(a)D(n)$，八次幂总和之差为 $112D(a)D(n)$，这里 $a,n$ 都是单位向量。把损失 $1-(1-2h+2hp^2)^2$ 代入。均值相同，将平方损失总和之差除以十二，就得到方差差 $(2h)^3(20-64h/3)D(a)D(n)$。在 $h=15/16$ 时这一统计量对所有方向都失去区分力。冻结的五通道证书验证了所用轨道和与测量多项式的整系数恒等式。[镜像轨道的冻结多项式](lean:D5/S3/Geometry/UnitQuaternions/TetrahedralMirrorVariance.mirror_variance_law) · [在单位方向上的代入](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328422647)

若只保存十二个受扰读数的经验方差，临界半径降至约 $7.42704\times10^{-6}$。在这一区间，每个读数偏离本组均值的符号固定。沿这些符号向内、向外各取误差盒一角，分别达到较大方差的最小值与较小方差的最大值，求二者第一次相等即可。小角极限给出同一差别的尺度。在上述固定轴和参考线下，完整读数的临界半径是 $(99/343)h+O(h^2)$，只看方差则是 $(46656000/763894957)h^2+O(h^3)$。实际腰球对上保留十二个实数可将容许误差放大约 $422.57$ 倍。[两个方差区间的精确相交条件](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328911587)

## 擦去门设置的标签后，两个时钟能否辨认分段圈数？ {#ou-waist-staggered-lap-clock}

`MODEL` 把两条同端同钟的腰球闭路各分成三段，正整数 $a,b,c$ 表示每段重复的圈数。在两个分界上分别插入已知双侧门，各门的右侧地址在两条路径上共用。第一插入的左门定为 $u=(1+i+j+k)/2$，第二插入的左门取 $\bar u$ 或 $j\bar u$。各做一次实验，比较两路末态的重叠平方，随后擦去这两个预设的标签。记 $C_t+iS_t=((180+19i)/181)^t$，$U_t+iV_t=((3060+869i)/3181)^t$。所得无序对为 $(C_aC_bC_c\pm S_aS_cU_b)^2$。在这里，同一实验的两路共用全部门设置。[两种门设置与有理读数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332069405)

`ARGUED` 精确读数能恢复 $b$ 及无序的 $\{a,c\}$。平方分母中 $181$ 的指数给出 $2(a+b+c)$。令 $n=a+b+c$，按剩余类 $(-1)^n\bmod 19$ 选取两个有理平方根的符号。在 $181$ 上方取 $i\equiv19$ 的高斯素位，$(180+19i)/181$ 在该位有非零赋值，其共轭赋值相反。因此 $C_j,S_j$ 对每个正 $j$ 的有理分母中 $181$ 的指数均为 $j$。两项 $C_aC_bC_c$ 和 $S_aS_cU_b$ 的赋值分别为 $-n$ 和 $-(a+c)$，在和或差中不能抵消。中相位约化为 $176$，其平方的阶为 $15$，故 $176^{2b}\ne-1$，实部 $U_b$ 为单位。两有符号根之差为 $\pm2S_aS_cU_b$，分母给出 $a+c$。两数之和除以 $C_b$ 再减 $C_{a+c}$，则得到 $C_{|a-c|}$。只看一刻时，有限精度会使不同的圈数历史相混。以 $(q,q,3q)$ 和 $(2q,q,2q)$ 为例，记两对平方读数各自排序后的最大坐标差的一半为 $R$。每项有闭绝对误差 $\epsilon$ 时，它们能给出同一份记录的条件恰为 $R\le\epsilon$。

固定素数 $p$，以正零点驱动时钟 $q=\lfloor\gamma\log p/(2\pi)\rfloor$，按重数计入各零点，取 $q>0$。`ARGUED` 在 [@thm-ou-ch03-imported-rh] 下，先让截高趋于无穷，再令 $\epsilon\downarrow0$，上述两种历史可混的零点比例渐近于 $4\sqrt2\log(1+\sqrt2)\sqrt\epsilon/\pi^2$。写 $t=\gamma\log p/(2\pi)$，令 $e^{i\tau}=(3060+869i)/3181$。因两相位在 $181,3181$ 上方分别有独有的非零赋值，$1,\alpha/(2\pi),\tau/(2\pi)$ 有理线性无关。三环面坐标 $(t,t\alpha/(2\pi),t\tau/(2\pi))$ 的每个非零整数频率给出固定 $y\ne1$ 的和 $\sum_{0<\gamma\le T} y^{i\gamma}$。在经典 RH 下定频 Landau 公式给 $O_y(T)$，按重数的零点计数 $N(T)\sim T\log T/(2\pi)$，故 Weyl 判据给出三环面上的均匀分布。给定 $\{t\}$ 后，取整只将末两坐标平移，仍保 Haar 测度，舍去 $q=0$ 仅删有限项。靠近 $q\alpha\in\pi\mathbb Z$ 时，令 $d$ 为到该集合的距离、$v=|U_q|$，有 $R=d^2(1+v)+O(d^4)$，其中 $e^{i\alpha}=(180+19i)/181$。这个二次回归给出平方根律。`CERT` 在前 $1024$ 个正零点取 $p=2$，$\epsilon=10^{-2},10^{-3},10^{-4}$ 时，可混的数目依次为 $85,5,0$。[零点驱动的单钟与区间计数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332300003)

再在 $q+1$ 取一次同样的无序对，保留两个时钟的标签。同一候选的三个圈数都按新的时钟值替换。`CERT` 即使允许两刻的中段余弦各自变化，同刻在两种历史中取同一值，逐项绝对误差至多 $7\times10^{-6}$ 时仍总能区分这两种历史。为在全部整数圈数上得到统一界，让第一时刻的相位 $x$ 遍历整个圆。[一刻碰撞判据](lean:D5/S3/Geometry/AngularReadouts/StaggeredPulseCollision.pulse_collision)给出指定中段余弦 $v$ 时的检验。记 $h=\cos^2x$、$P=h(h-1)(8h^2-7h+1)$、$Q=32h^2-32h+7$。两对无序读数重合，当且仅当 $P+(1-h)^2(1-8h)v^2=0$ 且 $v\cos(x)h(h-1)Q=0$。因此，写 $w=v^2$，存在某个 $w\in[0,1]$ 使读数重合，当且仅当 $PQ=0$。这使 $e^{2ix}$ 在 $181$ 上方的素位为单位，错开一圈乘上的 $e^{2i\alpha}$ 在该位有非零赋值，故整个紧相位域上两刻不能同时给出零间距。对相位作区间覆盖给出上述统一容限。[两刻的正间距与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332416267)

在实际两次测量中，中段相位也随时钟一起前进。写 $e^{i\tau}=(3060+869i)/3181$，则 $q$ 时的相位对 $(x,y)=(q\alpha,q\tau)$ 到 $q+j$ 时变为 $(x+j\alpha,y+j\tau)$。`CERT` 将两刻半间距的较大者在整个相位环面上取最小，便得逐项可容误差的上确界 $G_j$。整数圈数的相位对稠密，故任意小于 $G_j$ 的误差能分开所有整数圈数，任意大于 $G_j$ 的误差都在某些圈数上产生歧义。150 位区间算术以闭方框覆盖环面得到严格下界，再以明确的一对相位给出严格上界。结果为 $0.001040<G_1<0.001043$ 与 $0.008900<G_2<0.008905$。[联动相位的全域区间与上界见证](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332499487)

## 同一零点相位上的两次曝光 {#ou-waist-correlated-exposures}

同轴旋转还有一种保留方向的读法。取 $f(t)=\cos t+\cos 2t$，两次曝光共用实际零点相位 $t_i=\gamma_i\log x+\alpha$，其中安装偏角 $\alpha$ 未知。已知腰球参考角满足 $e^{i\eta}=(32039+6840i)/32761$。将参考曝光绕 $k$ 圈，读取 $f(t_i+k\eta)f(t_i+\theta)$。若权重之和为一并消去前四阶复相位矩，积化和差给出带标签的相关均值 $C_k(\theta)=[\cos(\theta-k\eta)+\cos(2\theta-2k\eta)]/2$，安装偏角在平均后消失。[配对曝光与有限相位校准](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330558984)

两个参考设置总有一对有向角同读。取三个不同圈数，若它们不成等差数列，就能区分所有有向角。若成等差数列，公差为 $\ell$，可区分的条件恰为 $|\cos(\ell\eta)|\le1/4$。例如取 $(-2,-1,2)$，三维读数向量间的欧氏距离至少为相位弦长的 $0.0069245$ 倍。允许七圈后，$(-7,0,7)$ 把该系数提高到至少 $0.4269463$。这些证书来自两候选角 $m\pm h$ 的差分式，其在每个设置上的零点满足 $\sin(m-k\eta)[1+4\cos h\cos(m-k\eta)]=0$。[三次设置的分类与连续角度界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331328244)

若两次曝光本身带独立的零均值高斯误差，记其共同方差为 $u>0$，观测记为 $A,B$，不同记录间误差独立。在第一曝光使用零圈参考 $k=0$，取非负权重 $\sum_i w_i=1$ 消去前六阶相位矩。若参考改为 $k$ 圈，下式估计的相对角余弦为 $\cos(\theta-k\eta)$。统计量 $2(A^2-u-1)B+2A(B^2-u-1)-2AB$ 的加权平均对每个 $\alpha,\theta$ 都无偏给出 $\cos\theta$。在所有满足此要求的至多三次多项式中，若把条件噪声方差再对两个角独立均匀平均，该式达到最小值 $(38u+52u^2+16u^3)\sum_i w_i^2$。取 $x=\sqrt2$ 与前 512 个正零点，使 $\sum_i w_i^2$ 最小的六阶校准权重全为正，等效样本数 $1/\sum_iw_i^2$ 约为 $470.0342634$。因此 $u=1$ 时，这套实验的平均条件方差约为 $106/470.0342634$。[最优三次去偏](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331259409) · [实际零点目录的权重](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331198964)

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
