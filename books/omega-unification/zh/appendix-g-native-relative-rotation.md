# 从原生门读数恢复相对旋转

`MODEL / ARGUED` 先看末端旋子的虚部半径能否从六次曝光中分辨。固定 Hopf 分析轴 $i$，对送入分析器的单位旋子 $q$ 读出 $(1+\langle qi\bar q,i\rangle)/2$。两种路线拟合各自选择一个虚部轴向。按 $(-1,-1,-1)$ 起算的字典序给三元号组编号，门址为 $8\ell+r$，$\ell,r$ 分别为左、右号组。每次曝光各用一个双门词，按写出的顺序施门，正负门词依序配对。正曝光的门词为 $(1,1),(0,16),(8,10)$，负曝光的门词为 $(1,25),(0,8),(8,18)$。对单位旋子 $w+xi+yj+zk$，其中 $w>0$，依次取三对正负读数的半差，得到 $F=(wx+yz,wy+xz,wz+xy)$。同一对曝光共用的加性偏置在半差中抵消。仪器先算半差，再只存排序后的三个绝对值和半差乘积是否为负这一位。[冻结的 Hopf 读数公式](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)

取前文素数壳标定所用的两个等时旋子的虚部半径 $r=144/\sqrt{575761}$、$s=65/\sqrt{575761}$。设 $d(t)=t\sqrt{1-t^2}/\sqrt3-t^2/3$，$\Delta=d(r)-d(s)$。保留乘积符号后，共报意味着两组受扰半差可以重排，并可同时翻转偶数个坐标的符号。无误差时，这些对齐方式下的欧氏距离至少为 $\sqrt3\,\Delta$。沿两输入之间的弦积分可得此界。导数的最小特征值在同半径的负体对角线上达到，沿该方向积分恰给出 $\sqrt3\,\Delta$。

若各次曝光的独立加性误差都限于 $[-\epsilon,\epsilon]$ 且读数不截断，三对半差总共可把两组预测拉近 $2\sqrt3\,\epsilon$。负体对角线上可取共同中点，故首次共报在 $\epsilon=\Delta/2\approx0.02437077$。若每份报告只允许一对曝光受扰，这一对的两个加性误差可在 $[-\epsilon,\epsilon]$ 内分别选取，共同偏置保持固定，拉近距离至多为 $2\epsilon$，所以 $\epsilon<\sqrt3\,\Delta/2\approx0.04221141$ 时仍能分辨。取两轴同沿 $i$ 且仅首对有误差，两组半差为 $(107280/575761,0,0)$ 和 $(49140/575761,0,0)$。在 $\epsilon=29070/575761\approx0.05048970$ 时取共同中点即可共报。这个区间约束的是末端读数的首次共报误差。[门词复算与逐对误差界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386380974)

## 从原生门计数到单次终端点击 {#ou-waist-native-gate-sample-bounds}

`MODEL` 若每次只读一个点击位，就要把总体概率的间隔换成有限样本的判别精度。每卷固定 $500<\gamma\le2000$ 内 1248 个正零点纵标之一。每次独立抽取两枚有序原生门。每枚门的六只素数钟 $p=2,3,5,7,11,13$ 独立给出符号，正号概率为 $\cos^2(4\gamma\log p)$。设双门复合为 $q\mapsto Lq\bar R$，用 $L^{-1},R^{-1}$ 分别把分析轴 $i$ 转回得到两根带符号的坐标轴。按左、右的顺序，轴对 $(k,j),(i,k),(j,i)$ 分别读出 $F$ 的三个坐标，轴符号之积给出正负极性，剩余轴对统记为「其他」。

`ARGUED / NUM` 在未刷新钟位的门对中，只记录六种带极性通道与「其他」的七类计数。若要对每一个固定高度至少以 $99.9\%$ 的概率认对，至少需 $934\,457$ 次试验。这个下界来自最难区分的一对七类分布的 Hellinger 亲和系数。若每只钟在两枚门中的正号另行累计，六个计数已保留全部原生符号用于辨认高度的似然信息，$477$ 次足以达到同一逐高度目标。上界逐高度求和，控制任一其他高度赢过真实高度的似然概率。设两高度的单次概率向量为 $p,q$，亲和系数 $A=\sum_i\sqrt{p_iq_i}$。七类计数在目录序号 565、1087 处给出 $1-A\approx2.95490146\times10^{-6}$。必要次数由 $A^{2N}\le4\alpha(1-\alpha)$ 得到，其中 $\alpha=10^{-3}$。充分次数取各高度的竞争项之和 $\sum_{k\ne j}A_{jk}^N$ 的最大值不超过 $\alpha$ 的首个整数。[七类分布与六钟似然](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386301927)

若还要收齐六个带极性的通道，每次将第一枚门的 $2,13$ 位与第二枚门的 $3,5,7$ 位分别换成独立公平位，其余原生位照常抽取并计数。给定任一原生门对，32 种等概率刷新结果在六个通道中的计数为 $1,1,2,2,2,2$，余下 22 种落在「其他」。通道类别因此与原生位独立。用余下原生位的六钟计数识别高度，用容斥计算漏收通道的概率。在同一卷的 $618$ 次试验内，两项同时成功的概率对每个高度都至少为 $99.9\%$。[五位刷新与同卷联合成功率](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386461180)

`ARGUED / NUM` 判别终端路线时，将路线及其未知轴在全卷固定，用同样的五位刷新独立重复制备。每次保留通道标签，落在三个循环轴对之一时只读一个 Bernoulli 点击位。每轴两种极性等概率，到达率合计依次为 $1/16,1/8,1/8$。把负极性的点击翻位再按轴合并，所得均值为 $1/2+F_j$。这要求两极性的原始概率共享该轴的加性零点，且加偏置后仍在 $[0,1]$ 内。对于任一路线及任一固定轴，达到 $99.9\%$ 的判对率至少需 $7\,282$ 次试验，$77\,637$ 次足够，次数都包含落入「其他」的试验。两条路线都沿负体对角轴时，三通道的翻位后概率分别同为 $1/2-d(r)$ 或 $1/2-d(s)$。这对具体制备给出二点检验下界。上界在每个通道实际到达次数下用 Hoeffding 界估计 $F_j$，按到达次数取平均，再分配三个坐标的容差，使联合误差球的半径小于两组预测间距的一半。前面的逐次加性扰动半宽约束总体概率，这里的误差来自有限次点击的抽样。若轴 $i$ 的到达率为 $\rho_i$，分得坐标容差 $a_i$，则总失败概率至多为 $2\sum_i(1-\rho_i+\rho_i e^{-2a_i^2})^N$。稀有轴与两个常见轴的容差分别约为 $0.02924557$ 与 $0.02152324$。所引区间计算用未舍入的值，在 $N=77\,637$ 时把上界压到 $10^{-3}$ 以下。[终端单比特检验与样本上下界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386550469)

## 共同输入的配对弦距

若用共同输入来恢复相对旋转，固定门地址 $g$。在每条路线上，把该路的输入送入两种操作次序，测量两个输出之间的平方弦距。两路的输入分别为 $x$ 与 $sx$，带符号的配对差为 $D=C_g(sx)-C_g(x)$。记相对旋子为 $s=s_0+u$，门方向为 $\alpha=\operatorname{Im}(\bar k h)$，转动后的指针为 $p$，并记 $R=\operatorname{Ad}_{\bar s}$。配对差为 $D=-2p^\mathsf{T}(R-I)\alpha$，可达半宽为 $b_g=4|u\times\alpha|$。取 $h_0=(1+i+j+k)/2$，共同输入 $1,h_0,\bar h_0$ 将地址指针转至一组正交单位基。因此三次配对差的平方和等于 $b_g^2$。[三种标定制备](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327355737)

要估计轴张量 $uu^\mathsf{T}$，按门方向的实际长度使用平方半宽 $q_g=b_g^2/16$。三个坐标轴各测一次，四个体对角方向各测两次。设另一个旋子的虚部为 $v$，置 $H=uu^\mathsf{T}-vv^\mathsf{T}$。将 $q_g(u)-q_g(v)=|\alpha|^2\operatorname{tr}H-\alpha^\mathsf{T}H\alpha$ 按这十一次观测展开，得
$$
\mathbb E(\Delta q_g)^2=\frac{\|H\|_F^2+3(\operatorname{tr}H)^2}{11}.
$$
对每单位 $\|H\|_F^2$，最小平方分离度为 $1/11$，转角相同而轴向不同的非平凡旋子可达到此值。任取分配，若轴向与对角的总权重为 $a,d$，分别用三种无迹对角差及三种坐标剪切矩阵取平均，即得这一最小值至多为 $\min(a/3,d/8)\le1/11$。等号要求 $a=3/11,d=8/11$，故十一次是达到最优值的最小等权预算；逐项读取三种输入时共需三十三个配对差。[平方半宽的最优测量分配](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327535687)

保留符号时，两个整行就决定 $R$。在前两行各读三个坐标轴，第三行由前两行的有向叉积给出。在指针限于三个坐标方向的固定实验中，五种标量设置无法分辨全部旋转。按固定指针 $p=e_j$ 给五个设置分组。已知非零门方向 $\alpha$ 时，由 $D=-2p^\mathsf T(R-I)\alpha$ 标定得到 $p\cdot\alpha-D/2=p^\mathsf T R\alpha$，所以门方向探测的是 $R$ 的第 $j$ 行。按组大小递减排列并记住原有行号，第二组至多有两个方向，第三组至多一个。让第二组对应的行垂直于本组方向，第三组对应的行垂直于第二组所选的行和本组已有的方向。两行均取单位长度，再按原有行序补成正定向标架。同时翻转所选的两行即得另一旋转，五个读数全都相同。若 $P$ 为两行的投影，两个不同旋转 $R,S$ 满足 $\|P(R-S)\|_F^2/\|R-S\|_F^2\in[1/2,1]$，因为 $(R-S)(R-S)^\mathsf T$ 是相对转轴正交补上投影的标量倍数。两端均可取到，故按 Frobenius 距离衡量，已标定两行读数的最坏反演因子为 $\sqrt2$。相应旋子仍有整体符号歧义。[有符号原生门的测量设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327640147)

## 第一正零点的三站有向读数 {#ou-oriented-three-station-reading}

**首个正纵标上的有向三站读数（`MODEL / ARGUED / CERT`）。** 取 $\gamma\in[14.134724,14.134726]$。在有序谱模 $(-\gamma,+\gamma)$ 上，将腰面两条等时路线平行移动所得的正交切线外部标定为 $u_+=(4,3)/5$、$u_-=(-3,4)/5$ 所张的射线。令 $H=\operatorname{diag}(-\gamma,\gamma)$，$P_\pm(t)=x_\pm(t)x_\pm(t)^*$，其中 $x_\pm(t)=e^{itH}u_\pm$。[腰面路线与平行移动](https://github.com/the-omega-institute/trureturing-books/blob/dd24bf8517ff21ca6310334989b9d9e740fb0238/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3) · [正零点纵标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

在时刻 $s$ 的两个互补端口 $P_+(s),P_-(s)$ 上测量时刻 $t$ 的制备。两路的有序概率分别为 $(r,1-r)$ 和 $(1-r,r)$，其中 $r=1-(576/625)\sin^2(\gamma(t-s))$。抹去端口次序后，每对时刻的读数都相同。保留测站次序，从同一路取三份相干制备，令 $C_\pm=\operatorname{Tr}(P_\pm(t_1)P_\pm(t_2)P_\pm(t_3))$。展开三个内积的乘积，得到 $C_-=\overline{C_+}$ 和

$$
\operatorname{Im} C_+=\frac{4032}{15625}\sin\bigl(\gamma(t_2-t_1)\bigr)\sin\bigl(\gamma(t_3-t_2)\bigr)\sin\bigl(\gamma(t_3-t_1)\bigr).
$$

在布洛赫球上，该虚部也是三个布洛赫向量的有向体积的四分之一。[三投影迹的布洛赫公式](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch)

以 $t_p=R+\log(p)/8$ 布置 $2,3,5,7$ 四站。每次三站读数共用同一个 $R$，同时平移三个时刻只会把投影作共同酉共轭。任失一站且知道失去哪一站时，按余下素数次序读取 $\operatorname{Im}C_\pm$。正路的最小理想读数由 $(3,5,7)$ 取得，介于 $0.113134$ 与 $0.113135$ 之间。每站定时误差至多 $10^{-4}$ 时，三个内积各变动至多 $2\gamma\,10^{-4}$，乘积误差至多 $6\gamma\,10^{-4}$。若有向均值的报告误差另至多 $0.01$，两路报告仍分别为正、为负，绝对值均大于 $0.094653$。 [独立区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360564813)

## 反号延迟下的装调与报告阈值 {#ou-waist-opposite-delay-mounting}

`MODEL` 每圈先走所选路线，再逆走共同参考路线。设两种比较圈在同一有向切平面上的输运为恒等与转角 $\theta=2\arctan(19/180)$ 的旋转。在超静态时空中以同一恒定亚光速行进，每圈的坐标时与固有时分别相同。指针在试验内随各圈连续输运，试验间复位。[等长腰面路线的输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [相对转角的标定](appendix-g-waist-spin-calibration.md#ou-waist-unoriented-winding)

由经典 RH [@thm-ou-ch03-imported-rh]，从计重的实际带符号零点 $|\gamma|\le4096$ 按 $\operatorname{sinc}^4(\gamma/20)$ 归一化抽样。两档 $j=1,2$ 等概率，延迟 $t_1=\log2$、$t_2=-\log2$。另抽独立均匀数，以概率 $1/2+\cos(\gamma t_j)/4$ 走 $j$ 圈，否则走 $j+1$ 圈。余弦的偶性使两档选择较少圈数的边缘概率同为 $p$，且每档内两种圈数的概率均为正。隐藏圈数、纵坐标和计时记录，只读指针相对分析器的较暗投影平方 $F(x)=\min(\cos^2x,\sin^2x)$ 的总体分布。每路分别拟合每档的固定装调角，档间变化按模 $\pi/2$ 界于 $D$。

`ARGUED` 若 $0\le D\le\theta$，旋转路线两档的圈后角对各相隔 $\theta$，两中点的差在 $[\theta-D,\theta+D]$。因 $2\theta<\pi/4$，至少一档的中点距折点集 $(\pi/4)\mathbb Z$ 至少 $(\theta-D)/2$。把角折到 $[0,\pi/4]$ 后，两端之间的区间包含 $[D/2,\theta-D/2]$ 或其向上平移。因 $\sin^2x$ 的导数在 $[0,\pi/4]$ 上递增，向上平移只会增大或保持亮度差，故两端的亮度差至少为 $\sin^2(\theta-D/2)-\sin^2(D/2)=\sin\theta\sin(\theta-D)$。擦去档位后，恒等路线的两个折角至多相距 $D$。因此 $D<\theta/2$ 时无法无误差覆盖旋转路线的两端。保留档位时，每档恒等亮度只有一个值，所以 $D<\theta$ 时也无法无误差共报。

在 $D=\theta/2$，恒等路线用 $\theta/4,3\theta/4$，亮度为 $L=1/362$ 与 $H=292681/11859482$。旋转路线的初始相对角取 $-7\theta/4,-9\theta/4$，两档的圈后亮度依次为 $(H,L)$ 与 $(L,H)$，每对首值的条件概率均为 $p$。擦去档位后，两路线各以一半概率读到 $L,H$。在 $D=\theta$，旋转路线可把每档的两个圈后角都置于下折点的两侧、距折点 $\theta/2$，两档与恒等路线都读到 $\sin^2(\theta/2)$。所以两种无噪声装调阈值分别恰为 $\theta/2$ 与 $\theta$。

在 $D=\theta/2$ 保留档位时，若每次报告的绝对亮度误差至多 $\varepsilon$，且误差可随隐藏分支变化，共报要求同档两个旋转亮度都落在一个恒等亮度的 $2\varepsilon$ 邻域内。由上面的折角界，其亮度跨度至少为 $H-L$。让恒等路线两档都取 $(H+L)/2$，各分支报告两路对应理想亮度的中点，恰达到临界误差 $(H-L)/4=32490/5929741$。若将亮度解释为记忆份额，还须把分析器的两个投影标定为所保留的记忆线与其正交补。[锐界推导与有理算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336670168)

## 合并托普利茨读数的共享曝光误差 {#ou-waist-pooled-toeplitz-clock}

`MODEL` 仍取端点配准且等长的一转、两转腰球路线，沿各段大圆平行输运同一个起始指针。两路在超静态模型中同时出发，以同一恒定亚光速运行并瞬时转向，固有时相等。经典黎曼猜想给出 $\rho=1/2+i\gamma$，所以 $z_\rho=(\rho-1)/\rho$ 是单位相位。每路整组固定一个带符号的零点标签，把 $z_\rho^{24}$ 的相位并入该路自行拟合的原点 $w$。[两条腰球路线的标定](appendix-g-waist-spin-calibration.md) · [经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)

仪器另行标定四次曝光的角偏移。以 $t=18/\sqrt{19379421721}$ 弧度为单位，一转、两转分别取 $p=(-2,-2,-2,6)$、$q=(-4,0,0,4)$。两种路线解释在第 $j$ 次曝光共用误差 $te_j$，$|e_j|\le r$。三个分析器同时读出或同步重放，对跖重放也沿用同一个 $e_j$。两路的电子偏置均为零，各有整组恒定的增益 $g\in[4/5,1]$。

三个分析器的 $e^{i\theta}$ 依次为 $1,(35+12i)/37,(7+24i)/25$。令 $x=p+e$、$y=q+e$，每次相位为 $\phi=w+\theta+tx_j$ 或 $w+\theta+ty_j$，并在 $\phi+\pi$ 重放。对互补端口 $s=\pm1$，在四次幂分别为 $e^{i\phi}$ 和 $si$ 的单位圆点上放质量 $g/2$ 和 $1/2$。总质量 $c_0=(1+g)/2$、四阶矩 $c_4=(ge^{i\phi}+si)/2$，所以 $\{0,4\}$ 托普利茨主子式为 $c_0^2-|c_4|^2=g(1-s\sin\phi)/2$。将 48 项合并排序，保留重数。记录关于 $g/2$ 对称。上半部减去 $g/2$ 再乘 $2/g$，就得到 12 个 $|\sin\phi|$，每个出现两次。[圆周矩的托普利茨正性](lean:D5/S3/Weil/TestFunctions/LiCurvatureCriterion.circle_moment_toeplitz_posSemidef)

`ARGUED` 先比较四次曝光的相位。对任一配对，优化原点差后，最大绝对差等于四个配对差的半极差。交叉配对可交换而不增大最大差，故按排序配对即可。对共享误差取最小，所得相位距离为 $tF(r)$，其中

$$
F(r)=\max\{0,\min(6-2r,\max(2-r/2,4/3))\}.
$$

当 $0\le r\le4/3$，第四项都是最大项，配对差为 $2$。若 $e_2,e_3$ 至少一项非负，相应的 $y$ 项给出至多 $r-2$ 的配对差。若两项均为负，其中至少一项配到 $x_2$ 或 $x_3$，也给出该上界。$e=(r,0,-r,0)$ 达到半极差 $2-r/2$。在 $4/3\le r\le3$，若第四项彼此配对，差值为 $2$，其余三个差值总和为 $-2$，半极差至少为 $4/3$。若第四项各与别项配对，就有一正一负两个差，绝对值均至少为 $6-2r$。沿用 $r=4/3$ 的见证可达到平台值 $4/3$，直至 $r=7/3$。随后 $e=(1,-1,r,-r)$ 给出排序差 $(0,0,2r-6,6-2r)$。

`ARGUED` 三个分析器使合并排序后的读数仍保有间隔。按模 $\pi$ 计，三个分析角、六个含重复指标的无序和、任一非恒等置换下的三个有序差，在各自的组内均相隔超过 $0.33$ 弧度。有理旋转给出组内间隔的最小正弦绝对值 $12/37$。记归一化排序距离为 $D$，只须考虑 $r\le3$、$D\le t/4$。将各曝光的读数替换成各分析器的未偏移中心，两路合计改动至多 $16t$。折叠角在 $[0,\pi/2]$ 上相差 $d$ 时，读数至少相差 $1-\cos d$，而 $1-\cos(1/12)>(65/4)t$。由此两个候选的三组中心须能作角差小于 $1/12$ 弧度的直接或反射配对。

反射配对只能使用一个无序和目标，非恒等置换最多使用一个直接差目标。三循环因而无解。对换须反射互换的一对，并直接配对固定项。恒等置换也至少有一个直接配对。因此两原点之差在零模 $\pi$ 的 $1/12$ 弧度内。两原点和的相反数距至多一个无序和目标不足 $4/25$ 弧度，涉及至多两个分析器。余下至少一组的四次曝光在完整读数中只能同轴直接配对，因为 $\frac{1}{12}+16t<\frac{4}{25}$，且 $\frac{2}{12}+16t<0.33$。该组配对的角差 $d$ 小于 $1/12$。相位中点 $m$ 满足 $\operatorname{dist}(2m,\pi\mathbb Z)\ge 4/25-16t$，且相位正弦同号。于是 $2|\cos m\sin(d/2)|$ 至少为 $|d|\sin((4/25-16t)/2)(1-(1/12)^2/24)>|d|/13$（$d\ne0$），给出 $D\ge tF(r)/13$。

将两路上半部各自减去 $g_1/2,g_2/2$，得向量 $H_1,H_2$。由对称性，原始排序距离为 $|g_1-g_2|/2+\|H_1-H_2\|_\infty$。把第二个居中向量缩放到第一路的增益，至多改动 $|g_1-g_2|/2$。故原始排序距离至少为 $(g_1/2)D\ge 2tF(r)/65$。当 $r=5/2$ 时 $F(r)=1$，两份报告各自每项主子式再有严格小于 $t/65$ 的绝对读数误差，仍能辨路。这给出读数误差的充分界。[分段间距、分析器分离与增益界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342680001)

在 $r=3$ 取 $e=(1,-1,3,-3)$，两路曝光偏移均排成 $t(-3,-1,1,3)$。取相同原点和增益，48 项全同。因为 $r<3$ 时 $F(r)>0$，首次精确共报的共享角误差半径恰为 $3t$。若改为允许两种路线解释各用一组曝光误差，分别取 $(-1,1,1,-1)$ 及其相反数，半径 $t$ 已足以精确共报。`NUM` 分析器角距及两项共报见证均可用有理运算复核，阈值适用于上述确定性标定模型。[主子式共报见证与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342680001)

## 共用高度误差下的腰面谐波 {#ou-waist-shared-height-harmonics}

`MODEL` 将 G.12.1 的两条等长腰面路线的单位自旋 $s_a$ 编码为 $q_a=(1+j)s_a/\sqrt2$。两旋量的普通 Hopf 读数相同。经喉道 $J(q)=\bar q i$ 后，在腰面的 Hopf 复坐标约定下得到 $v_a=-s_a^2$。若用双读小节的坐标 $V$，这里在赤道上取 $v=-i\bar V$。取共同赤道相位 $\mu=-s_1s_2$ 为参考，得到 $v_1/\mu=e^{i\beta}$、$v_2/\mu=e^{-i\beta}$，其中 $e^{i\beta}=s_1/s_2=(180+19i)/181$。右乘 $e^{it_\gamma/2}$ 在两路的该复坐标上都加相位 $t_\gamma=(\log 2)(\gamma+e_\gamma)$。[腰面自旋的标定](appendix-g-waist-spin-calibration.md) · [喉道双读](appendix-g-klein-octant-loop-calibration.md#ou-klein-hopf-octant-lift)

由 [@thm-ou-ch03-imported-rh] 取临界线上的全部 $0<\gamma\le T$，按解析重数计，以 $1-\gamma/T$ 归一化为三角权重。扰动高度时权重固定。每个不同纵坐标的误差 $e_\gamma$ 由两路和所有阶数共用，设 $|e_\gamma|\le4/(3n)$，$n=\log(T/(2\pi))-3/2$。先取有标签的 $k$ 次幂，再取总体均值。记 $M_k=\mathbb E e^{ikt_\gamma}$、$a_k=2\sin(k\beta)$，两路复均值之差为 $ia_kM_k$，虚部读数之差为 $D_k=a_k\Re M_k$。各 $a_k$ 均非零，因为单位根若有有理的迹 $2\cos\beta$，该迹必为整数，而此处为 $360/181$。

`ARGUED` 尖截断陆道和与零点计数按截断高度积分，分别给出三角加权的频率和与总量。无扰动时 $nM_k\to-(\log 2)2^{-k/2}$，而 $\theta=\gamma\log 2$ 的加权模一圈分布趋于均匀。置 $U=n(\log 2)e_\gamma$。一阶展开给出 $n\Re M_k=-(\log 2)2^{-k/2}-k\mathbb E[U\sin(k\theta)]+o(1)$，虚部为 $n\Im M_k=k\mathbb E[U\cos(k\theta)]+o(1)$，余项对允许的误差一致。[尖截断的陆道和](appendix-c.md#尖截断的陆道和)

前两阶可同时精确归零。令 $r=2^{-1/2}$，取 $(1-z^2)/z=r/2$ 的解 $z\in(0,1)$。函数 $\operatorname{sgn}[\sin\theta(z+\cos\theta)]$ 的前两阶正弦矩为 $2z/\pi,\,2(1-z^2)/\pi$，余弦矩为零。用 $-(\log 2)\pi r/(2z)$ 缩放即可抵消所需首项。以 $\sin\theta(z+\cos\theta)$ 作对偶检验给出相同的范数下界。把符号函数平滑后补回所需的矩，再微调前两阶正弦、余弦系数。有限高度下缩放后的矩映射导数趋于对角阵，沿这两类系数的对角元分别为 $-k/2$ 和 $k/2$，因此微调可使有限高度的复矩严格为零。所得最小碰撞半径乘以 $n$ 趋于 $\pi(1+\sqrt{33})/16<4/3$，所以给定预算内充分大的 $T$ 均可碰撞。

读取至第八阶时，将两路带标签的虚部均值作差，再取

$$
B=-2\sum_{k=1}^{8}(1-k/9)\frac{\sin(k\pi/4)}{k a_k}\,D_k .
$$

这组六个非零系数对应第 $1,2,3,5,6,7$ 阶。高度误差的一阶贡献是 $\mathbb E[U g(\theta)]$，其中 $g$ 是均值为一的非负费耶尔核的两次平移之半差，平移量为 $\pm\pi/4$。在均匀相位律下，$|g|$ 的均值至多为一，故这一项的绝对值至多为 $(4/3)\log 2+o(1)$。`NUM` 有理复算给出未扰动的 $nB$ 极限为 $(1133/840)\log 2$，并将每路各项误差对 $B$ 的合计增益界在 $28$ 以内。因此 $nB\ge(13/840)\log 2+o(1)$，即使每路每项再有至多 $1/(10000n)$ 的绝对读数误差，间隔仍为正。以上是充分大高度的总体均值结论。单次读数的判决概率另需抽样与噪声律。[矩抵消、费耶尔对照与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357919336)

## 同标签零互协方差与相位偏差椭圆 {#ou-waist-zero-diagonal-bias-ellipse}

`MODEL` 在共同的有向横向标架中标定等时两路的复单位读数 $z_A,z_B$，以 $z_B\overline{z_A}=e^{i\theta}$ 表示二倍相对自旋。与[独立高斯误差下的三次去偏](appendix-g-waist-spin-calibration.md#ou-waist-correlated-exposures)相比，这里的相位已知，读数取自两路拟合系数的总体乘积。按重数保留同一有限窗内的正零点高度 $\gamma_i$ 作为配对标签。临界线定理 [@thm-ou-ch03-imported-rh] 给出 $\rho_i=1/2+i\gamma_i$。令 $\psi_i=\gamma_i\log\sqrt2$，两路使用同一个满列秩设计矩阵 $X$，行向量为 $(1,\cos\psi_i,-\sin\psi_i,\cos2\psi_i,-\sin2\psi_i)$。各路分别拟合常数和二次谐波。以最小二乘算子的两条基频行为 $L$，将每路的两个基频系数合成复数 $\widehat z_A,\widehat z_B$。假定无噪声时这两个系数对恰好给出 $z_A,z_B$。

每路原始误差 $\varepsilon_A,\varepsilon_B$ 均为零均值，边际协方差各为 $uI$，其中 $u>0$。设 $H=\operatorname{Cov}(\varepsilon_B,\varepsilon_A)/u$，同标签零互协方差就是 $\operatorname{diag}H=0$。不同标签间的互协方差可以变化。联合协方差半正定恰好要求 $\|H\|_2\le1$，且每个这样的 $H$ 都可由联合高斯误差实现。总体乘积只用到这些二阶矩。对任一共用的实秩二滤波器 $L$，写 $G=LL^{\mathsf T}$、$a=\operatorname{tr}G$、$b=2\sqrt{\det G}$，以及 $V=G^{-1/2}L$、$P=V^{\mathsf T}V$、$Q=I-P$。记 $h_i=P_{ii}$，即第 $i$ 个标签在滤波行空间上的投影长度平方。

`ARGUED` 展开总体读数 $\mathbb E[\widehat z_B\overline{\widehat z_A}]$。若 $F=LHL^{\mathsf T}$，偏差为 $u(\operatorname{tr}F+i(F_{21}-F_{12}))$。将实、虚偏差分别除以 $ua,ub$，得到归一化坐标 $(r,t)$。记 $J$ 为平面上使 $(1,0)$ 转向 $(0,1)$ 的四分之一转动。在单位方向 $(c,s)$ 上求最大投影，由 $G^{1/2}JG^{1/2}=\sqrt{\det G}J$，这等价于将 $K=VHV^{\mathsf T}$ 与 $cG/a+sJ/2$ 作 Frobenius 配对。后一个矩阵的行列式为 $c^2\det G/a^2+s^2/4>0$。其 Frobenius 范数平方加两倍行列式为 $c^2+s^2=1$，故两个奇异值均为正且和为一。由极分解得唯一达界压缩 $K=cI+sJ$。所以允许任意互协方差时，偏差填满半轴为 $ua,ub$ 的椭圆。

达界的 $K$ 保持行空间中向量的长度。由 $H$ 和 $H^{\mathsf T}$ 都是压缩算子，行空间与其正交补之间的两个交叉块都必须为零。因此单位圆上的 $(c,s)$ 能在零对角约束下实现，当且仅当存在对称压缩算子 $W=QWQ$，满足 $W_{ii}=-ch_i$。正交补上的块可取其对称部分，既保留对角线，也不增大范数。这里 $sV^{\mathsf T}JV$ 是反对称的，对角线为零。虚轴两端 $c=0$ 总可取 $W=0$。若正实轴端点有补偿 $W_0$，沿圆周取 $W=cW_0$，再用凸性填满整个圆盘。反过来，保留整个椭圆就必须能补偿正实轴端点。 [偏差椭圆与边界补偿](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331522634) · [零对角约束的充要条件](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

`ARGUED / CERT` 对正实轴端点，可令 $W_0=-Q\operatorname{diag}(d)Q$，解方程 $\sum_jQ_{ij}^2d_j=h_i$。因为 $Q^2=Q$，该方程组第 $i$ 行的对角占优余量为 $(1-h_i)(1-2h_i)$。设 $m=\max_i h_i$。当 $m\le1-1/\sqrt2$ 时，方程有唯一解，且绝对值最大的分量满足 $\|d\|_\infty\le m/[(1-m)(1-2m)]\le1$。一个可用的标定窗取影片所列的 128 个标称高度。该表对应的标称设计满足 $\lambda_{\min}(X^{\mathsf T}X)>36$，由有理区间计算给出。若前 128 行的实际高度与该表逐项相差至多 $1/4$，由于行对高度的导数范数为 $\sqrt5\log2/2$，设计扰动的 Frobenius 范数小于 $9/4$，因而最小奇异值大于 $15/4$。追加行只增加半正定的 Gram 项。因 $L$ 的行空间包含于 $X$ 的列空间且 $X$ 各行的平方范数为 $3$，有 $h_i<3/(15/4)^2=16/75$，足以保留完整椭圆。放入指定区间是对高度的标定假设。 [标称高度表](https://github.com/the-omega-institute/trureturing-books/blob/c57e643bfa3e3389a7ceacfaca50d57a56963f24/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

`ARGUED` 三个标签就能给出被截去实轴端点的精确算例。取 $L$ 的两行为 $(\sqrt3,-\sqrt3,0)$ 与 $(1,1,-2)$，则 $G=6I$，$Q=\mathbf 1\mathbf 1^{\mathsf T}/3$，其中 $\mathbf 1=(1,1,1)^{\mathsf T}$。由 $\operatorname{tr}H=0$ 得 $r=\operatorname{tr}(PH)/2=-\operatorname{tr}(QH)/2$，故 $|r|\le1/2$。反之，取 $H=r(P-2Q)+tV^{\mathsf T}JV$，对角线为零，两个对角块的范数分别为 $\sqrt{r^2+t^2}$ 和 $2|r|$。归一化偏差恰填满 $r^2+t^2\le1$、$|r|\le1/2$ 的截盘。这样比较实轴上相反的两相位时，首次同报方差是无对角限制时的两倍。 [三标签截盘的精确构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

当两种候选各自拟合允许的 $H$ 时，由偏差集合的凸性与中心对称性，两总体读数集合相交恰在无噪声均值差落入两倍偏差集合时。镜像相位 $e^{\pm i\theta}$ 的差沿虚轴，所以即使椭圆被截去一部分，首次相交仍在 $u=|\sin\theta|/b$。在完整椭圆下，若比较 $e^{i\theta}$ 与 $1$，门槛为 $\tfrac12\sqrt{((1-\cos\theta)/a)^2+(\sin\theta/b)^2}$。取 $B$ 为一次转弯、$A$ 为两次转弯，有 $e^{i\theta}=(32039+6840i)/32761$。若两个候选共用同一个固定的 $H$，它们的共同偏差在求差时消去。这些相交门槛只描述总体乘积读数。 [相对自旋与总体相交门槛](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

## 共用隐藏安装角时的六次奇偶读出 {#ou-waist-six-calibrated-route}

`MODEL` 取腰球上两条同速、等长且有共同到达切向 $T$ 的大圆弧路线。各自平行移动出发切线后，一条输运线垂直于 $T$，另一条沿 $T$。把终点切平面等距标定到同一横向旋子平面。校准块制备 $\mathbb RT$，信号块制备该路线的输运线。角度按 $\pi$ 取模，所以正交路线给信号块的二倍角加上 $\pi$。 [《量子计算的几何直觉》§30.8.3 的两条等时路线](https://github.com/the-omega-institute/trureturing-books/blob/69228236d71a19c60f699941b2be222b7149412f/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L489)

沿用[三曝光读出](appendix-g-waist-spin-calibration.md#ou-waist-shared-phase-triple)的门 $U,V$。每条记录抽一次均匀且隐藏的安装角 $\theta\in\mathbb R/\pi\mathbb Z$，校准与信号两块共用它。两块各自独立地按同一规律抽取高度 $\gamma$ 和单位根延迟 $D$，两者彼此独立，也独立于安装角。各自在块内保留这次抽样。以 $Z=e^{2i(\theta+\gamma\log p)}D$ 为每块在平行输入时的相位，正交输入使信号块的 $Z$ 取反。给定两块保留的相位及所选门，每次重新抽取一个伯努利位，点击率为 $U=(1+\Re Z)/2$ 或 $V=(1+\Im Z)/4$。令 $M_j=\mathbb E D^j\,\mathbb E p^{2ij\gamma}$，假设 $M_1=0$、$M_3\ne0$。

`ARGUED` 固定一条反馈记录，每次选用的区块及门已由该记录的前缀确定。一个区块的曝光次数限制了它在二倍安装角上的傅里叶阶数。块内取期望后，一阶项由 $M_1=0$ 消去。路线切换只改变信号块的奇阶项，而共同均匀安装角只保留两块阶数互为相反数的乘积。首个可能贡献的奇阶是三，要求两块各至少曝光三次。因此至多五次曝光时，所有反馈记录逐格同分布。此结论也适用于提前停止，或用独立于安装和相位的随机种子选门。

六次曝光中，只有两块各读三次的叶子可能有概率差。设两块的 $V$ 门数分别为 $k,l$，令 $v_0=(1,0)$、$v_1=(0,1/2)$、$v_2=(-1/4,0)$、$v_3=(0,-1/8)$。三次点击率相乘时，系数 $1/32$ 来自门 $U$ 的斜率 $1/2$ 的三次方与 $\cos^3 x$ 的三阶系数 $1/4$。每个 $V$ 为此项引入四分之一转动和因子 $1/2$，每个未点击反转符号。三阶相位向量随安装角均匀转动，其二阶矩矩阵为 $|M_3|^2I/2$。翻转信号块的奇阶项给出叶概率差 $\pm |M_3|^2(v_k\cdot v_l)/1024$，故每叶绝对差至多 $|M_3|^2/1024$。满深叶至多有 $64$ 个，混合协议也服从同一总变差上界。两块各测三次 $U$ 时每个叶子都达界，且概率差的符号只依赖两块点击数的奇偶是否相同。只保留这一位，便取得精确最优总变差 $|M_3|^2/32$。 [五次同分布与六次达界的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353734086)

`NUM` 在 $500<\gamma\le1000$ 的 380 个高度上等权取样。延迟律取二次与三次单位根均匀律的等权混合，于是 $M_1=0$、$M_3(p)=\sum_\gamma p^{6i\gamma}/760$。在 $p=2647$ 时，六次最优总变差约为 $0.00013819046$，衡量的是单条记录的两个概率律的距离。 [有限零点窗复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353692840)

若两块各自重抽独立的均匀安装角，则任意有限曝光深度都同分布，因为每块各自只保留零阶。若改用共用安装角及未知的相邻高度耦合，配对谐波的系数由该耦合决定，低阶项可被消去。 [相邻高度耦合的 162 次门槛](appendix-g-waist-spin-calibration.md#ou-waist-adjacent-clock-depth)
