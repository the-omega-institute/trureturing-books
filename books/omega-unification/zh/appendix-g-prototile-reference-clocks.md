# 参照标架、记忆与有理时钟

[有序八分原胞实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-ordered-octant-chirality)制备三个方向。选择的参照态决定哪些取向测量可以区分它们。

## 镜像读数与参照态

<a id="mirror-arc-qomega-octant-real-reference"></a>

**一个参照比特能让实测量读回多少朝向信息？** `MODEL` 固定计算基，使用[坐标镜像实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-parity-volume-permanent)的两个等先验输入。它们的平均态互为复共轭。共有项只含恒等与同轴双位泡利项，密度差 $\Delta$ 的每一项都恰含一个 $Y$。任何实对称测量对两种输入给出相同的概率，同时观察任意有限个同假设副本时亦然。

`ARGUED` 附加独立参照比特 $\tau=(I+xX+yY+zZ)/2$ 后，实测量可见的差为 $\operatorname{Re}(\Delta\otimes\tau)=\Delta\otimes yY/2$。取其实对称谱投影，最优成功率超出 $1/2$ 的部分恰为无测量限制时的 $|y|$ 倍。制备射影态 $[1:i\nu]$ 就得到 $y=2\nu/(1+\nu^2)$。这给原胞的横向展度一个可操作的读数。若参照处于 $Y$ 的正本征态，令 $S=\operatorname{sign}(\Delta)$ 且零本征值取零。对实矩阵 $S\otimes Y$ 做理想谱投影，按结果条件化后参照仍处于原纯态，因此可重复用于同类测量。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409075808)

<a id="mirror-arc-qomega-mixed-separable-mirror"></a>

**三次分开读，什么时候应当沿同一条对角线？** `MODEL` 在[共同坐标镜像实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-parity-volume-permanent)中，两个输入等先验，密度差为 $(d\chi+eB)/24$。这里 $d=\det V$，$e=h\operatorname{per}V$ 包含隐藏旋转的排列奇偶偏置。设 $0<|d|<|e|$。三个位置各测一次自旋，用三个结果的符号乘积判别，最后按已知的整体符号约定标记输入。

`ARGUED` 全部可分离测量的最优成功率为

$$
P_{\mathrm{sep}}=\frac12+\frac1{12}\max\left\{|e|+|d|,\frac{2|e|}{\sqrt3}\right\}.
$$

当 $|d|/|e|<2/\sqrt3-1$ 时，三个位置都沿体对角线 $(1,1,1)/\sqrt3$ 读。超过分界时，分别沿三个坐标轴读，按 $|e+d|$ 与 $|e-d|$ 中较大者选择偶排列或奇排列。在分界处两法均达到上界。

固定第一个单位读轴 $u=(x,y,z)$，记 $a=e+d$，$b=e-d$。另两读轴 $v,w$ 上的收缩是 $v^TMw$，其中 $M$ 的三行分别为 $(0,az,by),(bz,0,ax),(ay,bx,0)$。令 $p_1=x^2,p_2=y^2,p_3=z^2$，$S_2=\sum_{i<j}p_ip_j$，$S_3=p_1p_2p_3$。直接展开有

$$
F(s)=\det(sI-M^TM)=s(s-a^2)(s-b^2)+s(a^2-b^2)^2S_2-(a^3+b^3)^2S_3.
$$

取 $s=\max\{a^2,b^2,(a+b)^2/3\}$。由 $S_2-9S_3=\sum_{\rm cyc}p_1(p_2-p_3)^2\ge0$，$F(s)$ 的下界为 $S_3$ 的一次函数。在 $0\le S_3\le1/27$ 的两端，下界恰好等于第一个读轴取坐标轴或体对角线时的 $F(s)$。两者均非负，因为这两处的平方奇异值分别是 $a^2,b^2,0$ 与 $(a+b)^2/3,(a^2-ab+b^2)/3,(a^2-ab+b^2)/3$。又有 $\operatorname{tr}(M^TM)=a^2+b^2<2s$，故至多一个特征值达到或超过 $s$。行列式非负给出最大收缩至多 $\sqrt{s}$。每个迹归一的乘积效应所对应的三个布洛赫向量长度至多为一。可分离效应展开为正乘积项后，总迹为 $8$，故等先验成功率至多 $1/2+\sqrt{s}/12$，上述两种读法分别达到两支。

若仪器只允许有理单位读轴，在体对角线严格占优的一侧，坐标轴端的 $F(s)>0$，取等迫使 $S_3=1/27$ 和 $x^2=y^2=z^2=1/3$。有理单位轴可经球极投影任意逼近最优读法。另一侧及分界点可由有理坐标轴精确达到。[证明与两组有理制备](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409225918)

<a id="mirror-arc-qomega-coplanar-prime-reference"></a>

**相同的零点样本能否在共面的原胞重心上留下有符号读数？** `MODEL` 用[三个共面重心](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-parity-volume-permanent)的 $d=0,p=26/33$。在 $0<|\gamma|\le T$ 的黎曼零点纵坐标中按重数抽样，正负号等概率。以同一个 $\gamma$ 设置坐标取样偏置 $h=\sin(\gamma\log m)$ 及参照比特 $(I+rY)/2$ 的 $r=\sin(\gamma\log n)$。两者的均值分别为零。记 $C_x=\mathbb E\cos(\gamma\log x)$，则 $U=\mathbb E[hr]=(C_{m/n}-C_{mn})/2$。若改为独立抽取两个带符号的纵坐标，每个有限截断都给 $U=0$。

`ARGUED` 令 $B$ 为全部六种 $X\otimes Y\otimes Z$ 排列之和。四比特两输入的平均态之差为 $pU\,B\otimes Y/48$。取实有理二元效应 $(I+B\otimes Y/4)/2$，得到正结果概率之差 $13U/66$。用[本书的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[尖截断兰道和](appendix-c.md#尖截断的陆道和)，固定 $m=n\ge2$ 时 $U\to1/2$。同一素数的不同正整次幂给出负的首项，两个不同素数则没有素数幂首项。

`NUM` 对前十万个正纵坐标配对正负号，在公布数表逐项 $\pm3\cdot10^{-9}$ 的输入包络下，$(m,n)=(2,2),(2,4),(2,3)$ 的概率差分别为 $0.102552734,-0.002874921,-0.000005024$，各数的区间半径至多 $10^{-9}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409087372)

<a id="mirror-arc-qomega-octant-clean-pilot"></a>

**观察者留下一份同相位的原胞，能读回多少信息？** `MODEL` 在[纯度下限实验](#mirror-arc-qomega-purity-forces-route-difference)中令八个振幅等大，每个位置的相位独立均匀抽取。对一份施加两种等先验过程之一，保留一份具有相同相位的纯态作参照。单份数据平均后为 $I/8$，单独测量只能猜中一半。若相位已知，两输出差的迹范数为 $D=s(1-s)(3+s)/2$。

`ARGUED` 相位取四次单位根时，联合最优成功率为 $1/2+D/16$；相位只取实符号时为 $1/2+3D/32$。设 $d_{ik}=s^2-s^{|i\oplus k|}$（$i\ne k$），$d_{ii}=0$。四次单位根平均后只留下交换项 $|i,j\rangle\langle j,i|$，其系数为 $d_{ij}/64$，各二维块的迹范数之和为 $D/4$。实符号另外保留由 $|i,i\rangle$ 张成的正交块，其元素为 $d_{ik}/64$，迹范数为 $D/8$。在 $s=1/2$，两种参照的成功率分别为 $135/256$ 和 $277/512$；若重新独立抽取参照的相位，两者都回到 $1/2$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409420386)

<a id="mirror-arc-qomega-glimpse-endpoint-directions"></a>

**同一时刻出发和抵达，只看一次中途方向能辨出绕行吗？** `MODEL` 在单位八分球上从 $x=e_1$ 去 $y=e_3$。直达路匀角速走一段四分之一圈，绕行路在 $t=1/2$ 经过 $e_2$，角速加倍，两路都在全局比较时刻 $t=1$ 抵达。给每路相等先验，把中途方向 $u$ 或 $v$ 编为一个纯量子比特的布洛赫向量。沿用[共同隐藏旋转](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-ordered-octant-chirality)，对三个方向一起均匀施加 $24$ 种保向坐标旋转。中途样本单独平均为 $I/2$。另备两个同标架比特分别编码已知的出发方向和抵达方向。

`ARGUED` 置 $a=x\cdot(u-v),\ b=y\cdot(u-v),\ c=\det[x,u-v,y]$。以出发比特、样本、抵达比特为序，两密度矩阵之差乘 $24$ 后有四重本征值 $a+b$ 和两个二重本征值 $-a-b\pm R$，其中 $R=\sqrt{4(a^2-ab+b^2)+3c^2}$。三者的最优联合成功率为 $1/2+(a+b+R)/24$，只保留出发比特时为 $1/2+a/8$。前半程取 $\alpha=\pi t/2$，有 $a=\cos\alpha-\cos2\alpha,\ b=\sin\alpha,\ |c|=\sin2\alpha$。三者都随 $t$ 增大，成功率对三者都单调不减。后半程由时间反演交换 $a,b$，故中点最佳。此时两端参照给 $1/2+(\sqrt2+\sqrt5)/24$，仅用出发参照给 $1/2+1/(8\sqrt2)$。这里相等的是指定的全局比较时长，样本比特编码当时所处的方向，联合测量据此猜测路线。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409578820)

<a id="mirror-arc-qomega-prime-time-glimpse"></a>

**若观察者连采样时刻也不知道，哪个素数时钟最能增强辨路？** `MODEL` 在[两端参照实验](#mirror-arc-qomega-glimpse-endpoint-directions)中选定整数 $m\ge2$，从 $0<|\gamma|\le T$ 的零点纵坐标按重数、等符号概率抽样，两条路径都在 $t=\{\gamma\log m/(2\pi)\}$ 时被采样。置 $A(t)=(\cos(\pi t/2)+\sin(\pi t/2)-|\cos\pi t|)/2,\ C(t)=|\sin\pi t|$，上划线表示对隐藏时刻取均值。对两个平均态的最优辨别率是 $P_m=1/2+(2\bar A+\sqrt{4\bar A^2+3\bar C^2})/24$，均匀采样给 $P_0=1/2+1/(4\pi)$。

`ARGUED` 以[本书的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)和 [Ford–Zaharescu 推论 5](https://arxiv.org/abs/math/0405459) 作用于上述绝对连续周期函数。固定 $m$，令 $N(T)$ 计正纵坐标，则 $P_m=P_0+(T/N(T))K_m+o_m(T/N(T))$。若 $m=p^j$，系数是 $(\log p)/\pi^2$ 乘以正项级数 $\sum_{k\ge1}m^{-k/2}[1/(4(16k^2-1))+(1-(-1)^k)/(8(4k^2-1))]$。有两个不同素因子的整数给 $K_m=0$。固定素数时各项随 $j$ 递减，对 $x\ge11$ 各 $(\log x)x^{-k/2}$ 也递减。对 $2,3,5,7,11$ 的区间比较给出唯一最大系数 $K_7=0.0076678337$（四舍五入）。

`NUM` 将数表前十万个正纵坐标与负值配对，在每项 $\pm3\cdot10^{-9}$ 的输入包络下，得到 $P_7=0.585322422,\ P_6=0.579572661$，两个读数的半径均小于 $10^{-9}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409630992)

<a id="mirror-arc-qomega-centroid-orientation-census"></a>

**在三级原胞的哪些重心上，观察者应当换一个测量方向？** `MODEL` 使用[局部镜像读数的最优界](#mirror-arc-qomega-mixed-separable-mirror)，在轴排列为偶的 $12$ 种旋转中均匀抽样。对三个不同重心射线，把其方向列作矩阵 $V$。写 $q=|\det V|/\operatorname{per}V$。重心具有正的整数坐标，逐列单位化的因子在分子、分母中消去。三个位点各取一条不同坐标轴优于都取同一条体对角线的条件是 $3(1+q)^2>4$。在共面情形，$d=0$，归一化积和式为正；[纯积和式的乘积测量界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408967175)为 $2/\sqrt3$，同沿体对角线取到该值。临界值 $2/\sqrt3-1$ 无理，故这批重心没有平局。

`NUM` 按整数中点递归三次，以三顶点之和标记每个重心，再用六项整数乘积分别求行列式与积和式。在 $\binom{64}{3}=41664$ 组中，$25760$ 组由三坐标轴取胜，$15904$ 组由公共体对角线取胜，后者包含全部 $684$ 组共面三元组。取保留顶点分支为 $0,1,2$，中央分支为 $3$。将中央子胞的顶点依次取为 $(U,V,W)=(a+b,b+c,c+a)$。体对角线取胜侧最靠近阈值的是 $q=28/181$，例如 $010,211,300$。坐标轴取胜侧最靠近阈值的是 $q=37/239$，例如 $001,211,330$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409245011)

<a id="mirror-arc-qomega-half-probe-stability"></a>

**若探针只读到有限精度，能否约束没测过的方向？** `MODEL` 沿用[半保真度分类](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-uniform-half-gate)的坐标轴及各对坐标的斜率 $1,-1,2$。对 $n$ 维实方阵 $A$，测量 $r(x)=2(x^\top Ax)^2/\|x\|^4-\|Ax\|^2/\|x\|^2$。设各探针的 $|r|$ 都不超过 $\varepsilon$，则任一非零实输入满足 $|r(x)|\le c_n\varepsilon$，其中 $c_n=(11n^2+59n-46)/2$。这个绝对残差同时使用重叠和输出能量。

`ARGUED` 在坐标平面置 $a=A_{ii}, b=A_{jj}, s=(A_{ij}+A_{ji})/2$。展开五个读数可得 $|(a-b)^2-4s^2|\le4\varepsilon$、$|8(a-b)s|\le20\varepsilon$。于是 $(a-b)^2+4s^2\le\sqrt{116}\,\varepsilon$。取对角元极值的中点 $\lambda$ 并置 $E=(A+A^\top)/2-\lambda I$。其各元的绝对值至多为 $\sqrt{11\varepsilon}/2$。对单位 $x$ 写 $r(x)=2(x^\top Ex)^2+x^\top Hx$。由坐标轴和两轴之和可界住 $|H_{ii}|\le13\varepsilon/2,\ |H_{ij}|\le59\varepsilon/2\ (i\ne j)$；行和界给出上式。偶数维 $n\ge4$ 有可逆有理矩阵使全方向与探针的最大残差之比恰为 $n^2/16$，故此组探针维数损失的阶确为二次。八态例中一个未测方向的残差可达最大已测残差的四倍。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410285325)

<a id="mirror-arc-qomega-uncertain-second-fourth"></a>

**同一个门连续走两次或四次，探针误差怎样进入回返读数？** 固定维数 $n\ge2$ 的实方阵 $A$，令 $\varepsilon=\max_{x\in\mathcal P}|r(x)|$，其中 $\mathcal P$ 为前述三斜率探针集。记 $g=\|A\|_2$、$\sigma=\sigma_{\min}(A)>0$ 和 $c_n=(11n^2+59n-46)/2$。对任意非零输入 $x$，两次不中断作用后的回返保真度满足 $\kappa(x,A^2x)\le(c_n\varepsilon/\sigma^2)^2$。在维数固定、最大增益有上界且最小增益有正下界时，四次作用后的回返损失 $1-\kappa(x,A^4x)$ 至多为 $O(\varepsilon)$。这里每一步保留同一标架，中间没有测量或重抽门。

`ARGUED` 令 $\lambda$ 为最大与最小对角项的中点，$E=(A+A^\top)/2-\lambda I$，$B=A-2\lambda I$，$H=2\lambda^2I-B^\top B$，$H'=2\lambda^2I-BB^\top$。展开即得 $\operatorname{sym}(A^2)=2E^2+(H+H')/2$。两个 $H$ 的谱相同，前节估计给出 $\|\operatorname{sym}(A^2)\|_2\le c_n\varepsilon$。四次时，$\|A^4+4\lambda^4 I\|_2=O(\sqrt{\varepsilon})$，投到 $x^\perp$ 后取平方即得回返损失界。四维有理例族能分别达到二次误差和一次误差的阶数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410327778)

## 时钟与退相干

<a id="mirror-arc-qomega-parity-dephasing-agreement"></a>

**在八态原胞内，一次整体衰减何时精确等价于两次局部衰减？** `MODEL` 把八个基态标为三位二进制串。整体去相干对非对角元保留比例 $t$，独立逐位去相干对每一位的非对角元保留比例 $s$，其中 $0<s<1$。取 $t=s^2$。对矩阵元 $|i\rangle\langle j|$，若两个标签相差 $k$ 位，逐位过程的保留比例是 $s^k$。两种过程恰在与 $Z\otimes Z\otimes Z$ 对易的矩阵空间上相等，其中有 $8$ 个对角元和 $24$ 个相差两位的非对角元。[三方向镜像实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-ordered-octant-chirality)的两种平均输入都在这个空间内。

`ARGUED` 换用 $|+\rangle^{\otimes3}$ 输入，再逐位测 $X$。这能读出哪个相位翻转 $Z^u$ 实际发生。整体与逐位过程对该翻转分别赋予概率 $p_u=s^2\mathbf1_{u=0}+(1-s^2)/8$ 和 $q_u=((1+s)/2)^{3-|u|}((1-s)/2)^{|u|}$，其中 $|u|$ 是翻转位数。两信道差的钻石范数至多为 $\sum_u|p_u-q_u|$，而此输入产生八种正交输出，正好达到上界。等先验单次最优成功率为 $1/2+s(1-s)(3+s)/8$，在 $s=1/2$ 时为 $39/64$。这给出等价观测的范围，也给出超出该范围时的读数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409158458)

<a id="mirror-arc-qomega-two-clock-dephasing"></a>

**相同纯度能保留不同的拍号吗？** `ARGUED` 八模原胞的纯度公式也能检验时钟。采用明确的位置耦合，将矩形时钟的 $65$ 格窗口放在 $130$ 格循环记录器上，将翻面时钟的带号向量放在前 $65$ 格，其余格置零。记第 $j$ 拍的纯态投影为 $P_j$，取 $0\le\eta\le1$，观察者按同一位置基施加 $\rho_j=(1-\eta)P_j+\eta\,\operatorname{diag}P_j$。任一拍、任一去相干强度，两种时钟的纯度都等于 $1-\eta(2-\eta)64/65$。这里的 $64/65$ 与八个等权位置的 $7/8$ 同由占据数决定。

观察者在指定的两个时刻各自独立制备一个寄存器，联合态为 $\rho_i\otimes\rho_j$，保留两者并测交换算符，便读到 $\operatorname{Tr}(\rho_i\rho_j)$。若两拍在周期上的距离为 $r\le32$，两读数之差（翻面减矩形）恰为 $\eta(2-\eta)2r/65^2$。两拍不同时，此差在 $0<\eta\le1$ 为正，在 $\eta=0$ 为零。原因在于两个矩形窗口共享 $65-2r$ 个位置，而翻面时钟在各拍占据同样的 $65$ 个位置。完全去相干后，若 $65$ 拍等先验且只能测一份，读位置来猜拍号的最佳成功率分别为 $2/65$ 与 $1/65$。即使各拍纯度相同，观察者记忆中所含的时间信息仍取决于时钟怎样写入这些位置。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407390613)

<a id="mirror-arc-qomega-pure-memory-pell"></a>

**纯记忆可以多接近原位？** `ARGUED` 要求数据中的平面门 $T=A/\sqrt2,\ A=\left(\begin{smallmatrix}1&-1\\1&1\end{smallmatrix}\right)$ 完全精确。记忆初态取 $e_0$，数据取第一坐标射线，设有理正交联合门的最小公分母为 $H$。联合门的这列乘 $H$ 后为整数，指定的纯数据输出迫使每个记忆分量中的数据都落在 $(1,1)$ 射线上，所以联合输出可写为 $(a_0,\ldots,a_{k-1})\otimes(1,1)/H$，其中 $a_j$ 为整数。归一化给出 $2\sum a_j^2=H^2$。测记忆时错过初始位置 $0$ 的概率至少为 $2/H^2$，因为若其余 $a_j$ 全零，便有 $2a_0^2=H^2$，与 $H>0$ 及 $\sqrt2$ 无理矛盾。这个下界适用于任意有限的记忆维数。

取 $a^2-2d^2=-1$，联合门为 $\left(\begin{smallmatrix}a&1\\1&-a\end{smallmatrix}\right)\otimes A/(2d)$。由 $(a,d)=(1,1)$ 递推至 $(3a+4d,2a+3d)$，因矩阵含有分子为 $1$ 的元，最小公分母正是 $2d$。它在 $H=2,10,58,338,\ldots$ 达到下界。连续走两拍，记忆精确返回原射线，数据完成一次正交；中途观测会改变最后的记忆读数。若在指定拍末执行位置投影测量，反复用同一二态佩尔门，将制备以及直到末次读出的历次记忆测量列成有序序列，取两相邻事件的间隔，并平均所有中间读数，设其中有 $k$ 个奇数间隔。每个奇数间隔对应翻转概率 $\epsilon=2/H^2$，偶数间隔恢复原位。故最终错位概率为 $(1-(1-2\epsilon)^k)/2$。在 $H=10$ 时，只在两拍正中多测一次，就将最后错位的概率由 $0$ 提高到 $49/1250$。独立、尚未冻结的 Lean 文件核查整数四元组的齐次范数、两拍和佩尔递推恒等式，以及 $(7,5)$ 实例。分母与测量概率由以上书面计算给出。[整数范数、两拍恒等式及佩尔递推的本地内核核验](https://github.com/the-omega-institute/trureturing-requests/issues/1432#issuecomment-7407895165)。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407869097)

<a id="mirror-arc-qomega-purity-forces-route-difference"></a>

**原胞纯度达到 $1/8$ 时，两种衰减还能给出相同输出吗？** `MODEL` 在[八态去相干实验](#mirror-arc-qomega-parity-dephasing-agreement)中取任意已知纯输入 $\psi$。写 $p_i=|\psi_i|^2$，完全去相干后的纯度为 $C=\sum p_i^2$，相应线性熵为 $S=1-C$。记 $H$ 为整体保留比例 $s^2$ 与逐位保留比例 $s$ 两种输出的希尔伯特—施密特距离平方，其中 $0<s<1$。

`ARGUED` 有可达下界 $H\ge s^2(1-s)^2(3+s^2)\max(0,S-3/4)$。令 $A_{ij}$ 在标签相差一位、三位时分别取 $1,s^2$，其余为零。纯输入给出 $|\rho_{ij}|^2=p_ip_j$，于是 $H=s^2(1-s)^2\sum A_{ij}p_ip_j$。每行和为 $D=3+s^2$。以 $A_{ij}/(8D)$ 为权，$p_i+p_j$ 的均值为 $1/4$，其方差非负即得 $\sum A_{ij}p_ip_j\ge D(1/4-C)$。在 $S\ge3/4$ 一侧，分别在偶、奇两组内取常数概率便可达到下界。在 $S\le3/4$ 一侧，可将纯态放在同一个奇偶组内而使 $H=0$。取 $s=1/2$，四个偶位等幅时纯度 $1/4$、两输出相同；八位全等幅时纯度 $1/8$、任意制备相位都给 $H=13/512$。若初态本身已是对角混态，八个相同占据概率也可以给 $H=0$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409286372)

<a id="mirror-arc-qomega-purity-helstrom-threshold"></a>

**对角纯度刚降到四分之一以下时，两个去相干信道至少有多容易分辨？** `MODEL` 沿用[八槽纯态的两种去相干](#mirror-arc-qomega-purity-forces-route-difference)。固定 $0<s<1$，全局信道以 $s^2$ 保留非对角元，局部信道对汉明距离 $j$ 以 $s^j$ 保留。不加辅助系统，两种信道等先验。取 $C=\sum_i p_i^2$，$\delta=1/4-C$，$g=s(1-s)$，$D=3+s^2$。在给定 $C$ 的全部纯输入中，记两输出迹距离的最小值为 $T_{\min}$。相应的最小最优成功率为 $1/2+T_{\min}/2$。

`ARGUED` 在 $0\le\delta\le1/20$ 上，令 $t_0=(1-\sqrt{1-20\delta})/5$，有

$$
g\sqrt{D\delta/2}\le T_{\min}\le \frac g2\sqrt{Dt_0(1-t_0)}.
$$

按互补位串配对奇偶两组的四个槽，记两组概率向量为 $p,q$。输出差的两个对角块为零。去掉输入相位后，非对角块可取 $gB$，其中 $B=\operatorname{diag}(\sqrt p)M\operatorname{diag}(\sqrt q)$，$M=J-(1+s)I$，$J$ 为四阶全一矩阵。迹距离为 $g\|B\|_*$，这里核范数是奇异值之和。核范数至少为弗罗贝尼乌斯范数，代入已有的希尔伯特–施密特距离界即得下界。主奇偶组的四个槽各取 $(1-t_0)/4$，另一组只取一槽 $t_0$，则 $B$ 只有一个非零列，给出上界。于是 $C$ 从下方趋近 $1/4$ 时，最小迹距离的首项恰为 $g\sqrt{D\delta/2}$。

还能求出平方迹距离的下一项。设较小奇偶组的总概率为 $t$，$q=tv$，$p=(1-t)u+z$，$u=(1/4,1/4,1/4,1/4)$，$Q=\|v\|^2$，$k=1-s^2$。纯度给出 $\delta=t/2-(1/4+Q)t^2-\|z\|^2$。逐项配方得

$$
\|B\|_F^2-\frac D2\delta=\frac D2\left\|z-\frac{kt}{D}(v-u)\right\|^2+
\frac{4(1+s^2)}{D}t^2(Q-1/4).
$$

对达到首项的一列输入，$\|B\|_F^2\ge s^2t(1-t)$，故 $t=O_s(\delta)$ 并且 $z\to0$。由 $M$ 各列的平方和均为 $D$，有 $\|B\|_F^2/t\to D/4$。结合 $t\ge2\delta$ 和首项上界，得到 $t/\delta\to2$，且核范数与弗罗贝尼乌斯范数之比趋于一。对 $v$ 的每个极限点 $v_*$，矩阵 $M\operatorname{diag}(\sqrt{v_*})/2$ 因而为秩一。$M$ 可逆，故 $v_*$ 只占一个槽，$Q\to1$。舍去上式中的平方项便得下侧二次系数。取 $v$ 恰为单槽概率向量，并使 $z=kt(v-u)/D$，则 $B$ 为秩一且平方项消失。对充分小的 $\delta>0$，取上述纯度方程的小正根即得匹配上界：

$$
T_{\min}^2/g^2= D\delta/2+12(1+s^2)\delta^2/D+o_s(\delta^2).
$$

较小组内的概率集中于一个槽是首项最优的必要条件。主组四个槽的轻微偏置还可达到第二项。[有限上界及推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409704701)

<a id="mirror-arc-qomega-proper-clock-rest-intervals"></a>

**在每个采样点都对准的两只钟，中间最多还要偏离多少？** `MODEL` 采用[一次与两次正交路的静态乘积度规](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-orthogonal-clock-match)，沿指定路径向前运动。两路长度为 $1,2$，总坐标时长 $17/4$，终点固有时都是 $15/4$，速度不超过 $4/5$。长路饱和严格凹的钟速函数的詹森上界，速度恒为 $8/17$。短路饱和弦下界 $\sqrt{1-v^2}\ge1-v/2$，只能静止或以 $4/5$ 运动，静止总时长为 $3$。

`ARGUED` 若短路至多静止 $n\ge1$ 段，能达到的最小全程最大钟差为 $3/(17n)$。各静止段的钟差增量总和是 $6/17$；若全程绝对差不超过 $E$，每段最多增加 $2E$。将总时长等分为 $n$ 段，每段先行 $5/(8n)$、停 $3/n$、再行 $5/(8n)$，钟差依次达 $-3/(17n),+3/(17n),0$，恰好达到下界。偶数 $n$ 时，在两钟同读 $15/8$ 的中点，短路到达弧的角平分方向，长路到达正交顶点。[一次方向采样](#mirror-arc-qomega-glimpse-endpoint-directions)的两端参照实验因此仍有 $1/2+(\sqrt2+\sqrt5)/24$ 的辨路成功率。随着 $n$ 增大，两只钟可以一致逼近。同一对绝对连续的钟若处处相等，导数几乎处处相等就迫使两路长度相同。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409681284)

<a id="mirror-arc-qomega-half-turn-prime-products"></a>

**四拍共享同一个零点时会记录哪种乘积？** `MODEL` 数据初态取单位实向量，终测投影到这条数据射线。采用有经典零点寄存器的制备，固定实矩阵 $J^\top=-J, J^2=-I$，两方向的条件概率为 $(1\pm\cos(\gamma\log m_j))/2$。给每一拍的半步门 $U_s=(I+sJ)/\sqrt2$ 选一个整数标签 $m_j>1$。观察者先从高度 $T$ 内带重数的正零点纵坐标均匀抽一个 $\gamma$ 供各拍共享。给定 $\gamma$，各拍独立抽正负方向，条件均值为 $\cos(\gamma\log m_j)$。`ARGUED` 在偶数拍 $n$ 后，将数据投回起始射线的概率为

$$
P=\tfrac12+\frac{(-1)^{n/2}}{2^{n+1}}\sum_{\epsilon\in\{\pm1\}^n} C_{\prod_jm_j^{\epsilon_j}},\qquad C_x=\frac1{N(T)}\sum_{0<\gamma\le T}\cos(\gamma\log x).
$$

这是因为平面上各次转动的角度相加，而 $e^{i\pi s/2}=is$。取共轭零点不改变读数。由[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 将零点实部定为 $1/2$，再用[锐截断兰道和](appendix-c.md#尖截断的陆道和)，各固定 $x>1$ 的 $C_x$ 趋于零，$C_1=1$。

四个标签取 $2,3,5,30$ 时，正负乘积两两互逆，回返率为 $1/2+\sum_{d\mid30}C_{d^2}/16$。极限是 $9/16$，首项修正为 $-T(\log(2)/2+\log(3)/3+\log(5)/5)/(32\pi N(T))$，余项 $O(\log^2(3T)/N(T))$。末标签改为 $31$ 后，极限降到 $1/2$，所有乘积也都避开整数素幂的首项。以表列前十万个正纵坐标计算，两组回返率依次约为 $0.55481698$ 和 $0.50004015$。这里能读出 $2\cdot3\cdot5=30$，依赖于四拍共享同一纵坐标。 这里 $C_x=C_{1/x}$，$x=1$ 单列。对 $r=\max(x,1/x)>1$，冯·曼戈尔特权只在整数素数幂上非零。标签 $31$ 给出八个互逆对代表 $31d^2/30$（$d\mid30$），各计两次。七个是非整数，唯一整数 $930=2\cdot3\cdot5\cdot31$。因此固定这组标签有 $P_{31}(T)=1/2+O(\log^2(3T)/N(T))$。若各拍独立重抽零点，两组标签的初始射线回返率都趋于 $1/2$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407745268)

<a id="mirror-arc-qomega-clock-resolution-arithmetic"></a>

**同一素数时钟在不同时间分辨率下会给出相反偏差吗？** `MODEL` 取[最小最大钟差日程](#mirror-arc-qomega-proper-clock-rest-intervals)的 $n$ 个静止段。给定整数 $m\ge2$，以正负配对、按重数均匀抽取的零点纵坐标设置归一化采样时刻 $u=\{\gamma\log m/(2\pi)\}$。带符号钟差在 $u\mapsto1-u$ 下反号，每个有限截断的均值都为零。读其绝对值则得到 $H(\{nu\})/n$，其中 $d=\min(w,1-w)$，$H(w)=\min(6d/5,(1/2-d)/2)$。均匀时刻给出的绝对钟差均值为 $3/(34n)$。

`ARGUED` 对 $k\ge1$，$H$ 的余弦系数为 $H_k=-[12/5+(-1)^k-(17/5)\cos(5\pi k/17)]/(4\pi^2k^2)$。在[经典 RH 输入](lean:D5/S3/Zeros/GRH.riemannHypothesis)下将 [Ford–Zaharescu 推论 5](https://arxiv.org/abs/math/0405459) 用于这个分段线性的连续函数。固定 $m=p^j,n$，均匀均值的首项修正为 $(T/N(T))L_{m,n}$，其中 $N(T)$ 计正纵坐标，$L_{m,n}=-(\log p)/(n\pi)\sum_{k\ge1}H_km^{-nk/2}$，余项为 $o_{m,n}(T/N(T))$。$m^n$ 是 $2,3,4$ 时该系数为正，其余素数幂均为负。因此固定 $m=2$，只把静止段从两段增加到三段，就翻转了算术偏差的方向。有两个不同素因子的 $m$ 的首项系数为零。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409846831)

<a id="mirror-arc-qomega-clock-speed-regularity"></a>

**把瞬时变速改为有限变速率，终点还能对钟吗？** `MODEL` 延续[两路对钟实验](#mirror-arc-qomega-proper-clock-rest-intervals)的时长 $T=17/4$、长度 $1,2$ 和速度上限 $r=4/5$。现在要求直达路的标量速度绝对连续，$|v'|\le A$，起止速度自由。绕行路仍以恒定标量速度 $8/17$ 通过指定顶点，其固有时为 $15/4$。这里的变速率限制只用于直达路的切向速率。

`ARGUED` 直达路达到最小固有时的速度可取 $v_*(t)=\min(r,\max(0,c+At))$，以路程为一决定 $c$。把任一容许速度按大小递增重排，路程与固有时都保持。当 $A>0$，跨过速度带 $(a,b)$ 至少耗时 $(b-a)/A$，故重排后的速率仍满足相同的利普希茨界。它与 $v_*$ 的差在中间斜坡上单调不增，至多从正变负一次；两者积分相等。以交叉速度处的切线斜率比较交叉两侧的钟速 $\sqrt{1-v^2}$，凹性给出直达固有时的下界。若 $A\ge8/25$，最优日程等待 $3-r/(2A)$，以 $r/A$ 时间从静止匀变至 $r$，再匀速行进 $5/4-r/(2A)$；最后一段仅在 $A>8/25$ 时为正时长，终点最小钟差恰为 $[\arcsin(4/5)/2-2/5]/A$。在较小的有限 $A$ 下钟差同样为正，因为饱和原来的弦下界要求只取 $0,r$ 两种速度，而路程约束和连续性迫使速度在中间范围停留正时长。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7409836690)

<a id="mirror-arc-qomega-midpoint-weak-memory"></a>

**弱中途观测留下多少可恢复的记忆？** `MODEL / ARGUED` 在[二态佩尔实验](#mirror-arc-qomega-pure-memory-pell)中让记忆从 $e_0$、数据从第一坐标纯射线出发，同一二态乘积门连续作用两次，在两个半步之间，只对记忆施加位置去相干 $\Phi_\eta(\rho)=(1-\eta)\rho+\eta\,\operatorname{diag}\rho$，$0\le\eta\le1$。置 $\epsilon=2/H^2,\ L=\epsilon(1-\epsilon)$。第一步后记忆的两个非对角元模方都为 $L$，第二步的正交操作保持纯度。于是终点记忆错位率和线性熵满足 $P_{\rm miss}=2L\eta,\ S_{\rm lin}=2L\eta(2-\eta)=(2-\eta)P_{\rm miss}$。在 $H=10,\eta=1/2$ 时，两读数分别为 $49/2500,147/5000$。只要错位率为正，用单份记忆测位置、用两份同样制备的记忆测纯度，就可从 $\eta=2-S_{\rm lin}/P_{\rm miss}$ 恢复耦合强度。这里 $S_{\rm lin}=1-\operatorname{Tr}\rho^2$；丢弃中途结果，用单份终点记忆投影到另一槽，并在独立的定 $\eta$ 记忆制备上测交换算符。

从 $0<\gamma\le T$ 的正零点纵坐标按重数均匀取样，计数为 $N(T)$，固定 $H,p$ 而令 $T\to\infty$。两份记忆在给定标签后取乘积制备，共享标签是第一种协议的唯一相关，第二种协议则从同一分布独立抽两次。若耦合强度由固定素数 $p$ 和随机正零点纵坐标 $\gamma$ 设为 $\eta=(1-\cos(\gamma\log p))/2$，则两份记忆共享同一 $\gamma$ 时读出平均条件纯度，分别独立抽取 $\gamma$ 时读出平均密度的纯度。后者对应的线性熵比平均条件线性熵高 $2L\,\operatorname{Var}(\eta)=L\,\operatorname{Var}(\cos(\gamma\log p))/2$。用[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 和[兰道和](appendix-c.md#尖截断的陆道和)，频率 $\log p,\log p^2$ 的余弦均值都趋零，熵差于是趋于 $L/4$，在 $H=10$ 时为 $49/10000$。这个熵差 $2L\operatorname{Var}(\eta)$ 非负，恰在 $\operatorname{Var}(\eta)>0$ 时严格为正。两种取样的单份错位率相同。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407939331)

<a id="mirror-arc-qomega-uniform-clock-route-transfer"></a>

**等角速采样得到的素数信号，能否用于终点固有时也相同的路线？** `MODEL` 对[两端参照的零点时钟](#mirror-arc-qomega-prime-time-glimpse)修改直达路，改用[有 $n$ 个静止段的最优对钟日程](#mirror-arc-qomega-proper-clock-rest-intervals)。在实际坐标时刻 $t$，取归一化时刻 $u=4t/17$，记直达者已走路程为 $\ell_n(t)$。绕行路在两种实验中的运动完全相同。

`ARGUED` 两个容许速度 $0,4/5$ 都满足 $v+2\sqrt{1-v^2}=2$，因此有精确的线性关系 $\ell_n(t)=2(t-\tau_D(t))$。绕行钟为 $\tau_B(t)=15t/17$。由 $\ell_n-u=-2(\tau_D-\tau_B)$ 得到弧上角偏差至多 $3\pi/(17n)$。两纯态密度矩阵之差的迹范数等于布洛赫向量的弦距，不超过该角偏差。加上同一组参照比特并对时间与标架平均后，等先验最优辨路成功率的变化至多 $3\pi/(68n)$。这对相同的任意采样时刻分布成立。若 $N(T)/(Tn(T))\to0$，例如取 $n(T)=2\lceil(\log(3T))^2\rceil$，改动量为 $o(T/N(T))$。于是对每个固定的整数标签，终点固有时匹配实验保留原首项系数，系数最大的标签仍为 $7$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410053698)

<a id="mirror-arc-qomega-optimal-twisted-tick"></a>

**翻面时钟的哪种测量最能识别拍号？** `MODEL / ARGUED` 在[带号移位时钟](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-real-clock-twist)中从 $65$ 槽归一化全正等幅向量出发，第 $j$ 拍投影 $P_j$ 来自带号循环移位。位置基去相干产生 $\rho_j=(1-\eta)P_j+\eta\Pi/65$，$0\le\eta\le1$，$\Pi$ 投影到占据的 $65$ 槽。翻面时钟可以把相位中保留的拍号信息精确算到任意去相干强度。前 $65$ 个位置在每一拍的概率均为 $1/65$，故位置去相干后的混合项对拍号的最佳猜测贡献 $\eta/65$。其余部分仍是纯态判别。在 $65$ 拍等先验、只读一份时，成功率为

$$
p(\eta)=(1-\eta)\frac{1}{65^3}\left(\sum_{k=0}^{64}\csc\frac{(2k+1)\pi}{130}\right)^2+\frac{\eta}{65}.
$$

因此从完全相干到完全去相干，成功率从约 $0.2016095653$ 直线下降到 $1/65$。该时钟的纯度在同一过程中按二次式变化。

带号循环移位满足 $S^{65}=-I$，在它的傅里叶基中，初态系数的模为 $a_k=\csc((2k+1)\pi/130)/65$。取每个时刻的系数相位并将模都调为 $1/\sqrt{65}$，便得到一组正交测量向量。其成功率为 $(\sum_k a_k)^2/65$。加权柯西不等式给出 $\bigl(\sum_k a_k\bigr)\operatorname{diag}(a_k)\succeq P_j$，对每个拍号都成立。该算符除以 $65$ 后的迹恰等于测量成功率，所以这个读数达到单份最优。 对任何完备测量 $(M_j)$，取 $Y=(\sum a_k)\operatorname{diag}(a_k)/65$，则 $\sum_j\operatorname{Tr}(M_jP_j)/65\le\sum_j\operatorname{Tr}(M_jY)=\operatorname{Tr}Y$，上述投影测量达到上界。 [推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407473601)

<a id="mirror-arc-qomega-octarcon64-memory-crossing"></a>

**同一个八分弧元，两拍以后，回到起始槽的概率相同就足以认定路径等价吗？** `MODEL` 取[《量子几何》§39.11 的八分弧元](https://github.com/the-omega-institute/trureturing-books/blob/03e01e63d49d9c258fb7c53342ff51c737c1ed70/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)。它以八个整态幅、穿喉次数和有理去相干强度 $\eta$ 记录一帧。固定输入为第零槽、两拍的外部时钟和穿喉计数，在两拍之间施加书中的去相干操作 $D_\eta(\rho)=(1-\eta)\rho+\eta\,\mathrm{diag}(\rho)$。为检验观察者是否复用第一次选中的带符号地址，另行指定 $64$ 个等概率整数射影门。每个门的单拍保真度均为 $1/2$。这套检验门的地址映射由下述构造给出。§38.18 的双侧四元数门有自己的指令表。

`ARGUED` 按顺序取整矩阵 $IIY,IYX,XYZ,YIZ,YXX,YZX,ZYZ$ 为 $J_1,\ldots,J_7$，并置表示克罗内克积。$I=I_2$，$X$ 交换两个坐标，$Y(x,y)=(-y,x)$，$Z(x,y)=(x,-y)$。 输入 $e_0$、两拍间的对角去相干和输出读数均使用这一张量积的字典序坐标基。给定四行整数 $(1,2,2,2,2,4,4)$、$(1,2,2,4,4,2,2)$、$(1,4,4,2,2,2,2)$、$(5,2,2,2,2,2,2)$，任选一行 $b$、三位字 $t$ 和符号 $s$。令 $a_j=s(-1)^{t\cdot j}b_j/7$，其中 $j=1,\dots,7$ 用三位二进制表示，内积模二。门取 $7(I+\sum_j a_j J_j)$。每行平方和为 $49$，每列平方和为 $28$，沃尔什正交性给出 $\mathbb E[aa^\top]=I_7/7$。独立重抽地址时，回返概率恒为 $2/7$；保留同一带符号地址时，回返概率为 $1507\eta/4802$。两者在 $\eta=1372/1507$ 精确相交。采用复算中列出的张量基，以零起编号，此时读到第 $3,5,7$ 槽中任一槽的概率，在保留地址时仍多出 $810/73843$。因此，同一次观察可用另外三个槽检验单个回返端口遗漏的路径记忆。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410703509)

<a id="mirror-arc-qomega-rational-throat-nonattainment"></a>

`MODEL` 另一个有限帧的例子来自[《量子几何》§39.11](https://github.com/the-omega-institute/trureturing-books/blob/03e01e63d49d9c258fb7c53342ff51c737c1ed70/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)的八槽寄存器。采用如下穿喉模型：把非对角元乘 $c=2/3$，再将所得矩阵 $\sigma$ 更新为 $\sigma^2/\operatorname{Tr}(\sigma^2)$。用 $J$ 表示八阶全一矩阵。从等幅态出发，帧始终为 $((1-x)I+xJ)/8$，其中 $x_0=1$。每一拍都使用同一组 $8\times8=64$ 个矩阵位置。

`ARGUED` 由 $J^2=8J$，每拍给出 $x_{n+1}=f(x_n)=(12x_n+24x_n^2)/(9+28x_n^2)$，首拍为 $36/37$。正不动点 $u=(6+\sqrt{57})/14$ 无理。对 $u<x\le1$ 有 $u<f(x)<x$。因 $u>24/25$，在 $[u,1]$ 上对导数 $(4/3)(1-2x/3)(1+14x/3)/(1+28x^2/9)^2$ 逐因子取界得 $0<f'(x)\le1062500/5841889<1/5$。

`ARGUED` 于是 $0<x_n-u\le(1-u)5^{-n}$。任一既约 $p/q\in[0,1]$ 满足 $|28p^2-24pq-3q^2|\ge1$。将二次式按 $u$ 分解，利用 $0<28(p/q+u)-24<32$，得 $|p/q-u|>1/(32q^2)$。因此精确保存第 $n$ 拍的 $x_n$ 需要既约分母 $q_n>\sqrt{5^n/[32(1-u)]}$。这个模型每拍使用同一组 $64$ 个胞，误差逐拍收缩，精确分母所需的位数至少线性增长。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7412696532)

<a id="mirror-arc-qomega-resampled-seven-axes"></a>

**一步读数相同，第二步复用选中的带符号门或从同一组门中独立重抽，平均回返读数相差多少？** `MODEL` 按顺序取整矩阵 $IIY,IYX,XYZ,YIZ,YXX,YZX,ZYZ$ 为 $J_1,\ldots,J_7$，并置表示克罗内克积。$I=I_2$，$X$ 交换两个坐标，$Y(x,y)=(-y,x)$，$Z(x,y)=(x,-y)$。 它们均为斜对称正交矩阵，且两两反对易。每个带符号的射影门 $I_8\pm J_i$ 都有整数项，把任意非零实输入 $x\in\mathbb R^8$ 送到与 $x$ 的保真度为 $1/2$ 的射线。若连续使用同一个带符号门，两步后的射线与输入正交，四步后回到输入射线。若每一步独立等概率重抽十四个带符号门，对同一个纯态，第二步回返的平均保真度为 $2/7$，第四步为 $53/343$。

`ARGUED` 对任意实单位输入 $x$，七个 $J_ix$ 构成其实正交补的一组正交规范基。对实对称密度矩阵，平均作用因而是 $\Phi(\rho)=3\rho/7+\operatorname{Tr}(\rho)I_8/14$。迭代 $k$ 次，回返读数为 $1/8+(7/8)(3/7)^k$。在同分布、独立重抽且正负号对称的实验中，二步读数至少为 $2/7$，因为切空间中迹为一的二阶矩阵秩至多为七。若这七条指定轴必须用 $64$ 个等概率地址编码并保持各轴正负数目相等，最均衡的 $32$ 对地址按 $5,5,5,5,4,4,4$ 分配，二步读数升至 $293/1024$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410599845)

<a id="mirror-arc-qomega-octant-cut-reference"></a>

**观察者只读最后一次切割的输出，需要多大参照才能认出八分球的直达路线？** `MODEL` 取[单位八分球的两条正交路线](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7401288557)。两臂都沿直达路线的逆输运返回原标架，随后在八个有向卦限上施加同一未知的实正交去相干操作 $D(\rho)=(1-\eta)\rho+\eta\sum_l P_l\rho P_l$，其中 $0\le\eta\le1$，两两正交的投影之和为单位矩阵。直达臂总作用为 $I$，绕行臂为置换 $H$。按两个四循环给八槽编号从零起。参照寄存器始终在两臂和去相干操作之外。

`ARGUED` 在首个四循环取 $v=(e_0-e_2)/\sqrt2$、$w=(e_1-e_3)/\sqrt2$ 与 $W=vv^\top+ww^\top$。制备 $(v\otimes|0\rangle+w\otimes|1\rangle)/\sqrt2$，最终投影回同一态。它的四个非零振幅都是 $\pm1/2$。因 $Hv=w,\ Hw=-v$，$HW$ 斜对称，故绕行时每个分支的振幅 $\operatorname{Tr}(P_l HW)/2$ 均为零。直达点击率为 $1-\eta+\eta\sum_l(\operatorname{Tr}(P_lW)/2)^2\ge1-\eta+\eta/8$，因为最多八项非负权重之和为一。完全在坐标基中切割时读到 $1/4$，在翻转第 $3$ 个零起编号坐标的沃尔什基中切割时恰为 $1/8$。若只用一维参照，纯态输入与秩一读出给出秩至多一的矩阵 $HXY^\dagger$；要在每个实切面保持全暗，就须对所有实 $u$ 有 $u^\top HXY^\dagger u=0$，迫使它斜对称，从而为零。混合输入与一般测量由正性逐项归约。因此两维参照是产生这种单侧信号的最小维数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411076062)

<a id="mirror-arc-qomega-two-copy-prime-return"></a>

**同一批零点能让哪个素数在八态测量中先显出偏差？** `MODEL` 在[八维有理误差例](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410285325)中取 $A=I+J+h(I+kJ)P$，其中 $J$ 在相邻坐标对上作四分之一转，$P$ 正交投到奇、偶槽各自常值的二维空间，$0<k<1$ 为有理数且 $h=2(1-k)/(1+k^2)$。令 $q=x^\top Px$，单位输入的一次残差为 $r=2h^2q^2$，两次带符号读数为 $b=x^\top A^2x=2h^2q$，故 $(b-r)/h^2=2q(1-q)$。这是给定同一相位独立制备两份并分别测量时的条件分歧概率。令单位向量 $e,f$ 分别在其像与核，制备两份 $x_\theta=e\cos(\theta/2)+f\sin(\theta/2)$。对固定整数 $m\ge2$，从完整的 $0<\gamma\le T$ 多重集中均匀抽取正零点纵坐标 $\gamma$，令 $\theta=\pm\gamma\log m$。两份制备共享同一相位，各测一次 $P,I-P$。若 $C_a$ 表示 $\cos(\gamma\log a)$ 在该完整多重集上的均值，得到不同结果的概率恰为 $(1-C_{m^2})/4$。若每份独立重抽相位，则概率为 $(1-C_m^2)/2$。

`ARGUED` 取书中冻结的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[附录 C 的兰道公式](appendix-c.md)。记 $N(T)$ 为该多重集按重数计的大小，$\Lambda$ 为冯·曼戈尔特函数。共享相位时，概率相对 $1/4$ 的一阶偏移为 $[T/N(T)]\Lambda(m^2)/(8\pi m)$，余项为 $O_m(\log^2(3T)/N(T))$。对固定素数幂 $m=p^a$，该系数正比于 $(\log p)/p^a$，非素幂系数为零，各素数的系数随指数严格下降。函数 $(\log x)/x$ 在 $x\ge3$ 严格递减，而 $9>8$ 给出 $(\log3)/3>(\log2)/2$，故唯一最大者是 $3$。这里比较的是这台仪器的一阶系数。 `NUM` 对前十万个正零点，$m=2,3,5,6$ 的共享读数依次约为 $0.26032617,0.26090980,0.25958762,0.24998320$。在 $m=3$ 时独立读数约为 $0.49714019$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410441515)

<a id="mirror-arc-qomega-octant-two-cuts"></a>

**连续切两次，只给观察者最后的寄存器，还能找回两条弧的区别吗？** `MODEL` 在直达与绕行都返回原标架后，先按八槽坐标基切割，再按上文翻转坐标 $3$ 的沃尔什基切割。两次切割结果都丢弃。两基任意一对向量的重叠平方均为 $1/8$。两次都完全切割时，对任何输入矩阵 $X$，输出为 $\operatorname{Tr}(X)I_8/8$。因而即使携带任意参照 $R$，观察者在两路都读到 $(I_8/8)\otimes\rho_R$。

`ARGUED` 对上文的二态参照与回返端口，以强度 $\alpha,\beta$ 独立启用两次完全切割。只开第一刀时两路点击率为 $(1/4,0)$，只开第二刀时为 $(1/8,0)$，两刀都开时为 $(1/16,1/16)$，两刀都关时为 $(1,0)$。因此直达减绕行的读数为 $(1-\alpha)(1-\beta)+\alpha(1-\beta)/4+(1-\alpha)\beta/8$。另取第零槽作输入，在第一刀时保存“是否读到第零槽”这一位经典记录。两刀都开时，直达给出是，绕行把第零槽送到第一槽而给出否。只要把这一位交给观察者，就能逐次判对。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411161726)

<a id="mirror-arc-qomega-octant-cut-prime-quotient"></a>

**两只按合数标记的时钟，如何在直达与绕行的读数中显出一个素数？** `MODEL` 把上文两次切割的路线点击率差写成 $g(a,b)=1-3a/4-7b/8+5ab/8$。在完整多重集 $0<\gamma\le T$ 中均匀抽取黎曼零点纵坐标，再等概率取正负号，两钟共用这个带符号样本。令 $u=\cos(\gamma\log12),v=\cos(\gamma\log6)$。在 $s,t=\pm1$ 的四组设置各测一次路线概率差，取 $a=(1+su)/2,b=(1+tv)/2$。给定零点及设置，两次启用切割的开关独立。记四项带权和 $\sum st\,g(a,b)$ 的总体均值为 $K_c$。两钟均改用正弦所得均值记为 $K_s$。

`ARGUED` 逐样本的带权和为 $5uv/8$。记 $C_x$ 为整个截断多重集上 $\cos(\gamma\log x)$ 的均值。三角加法给出 $K_c+K_s=5 C_2/8$、$K_c-K_s=5 C_{72}/8$。取书中冻结的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)及[附录 C.1 的兰道公式](appendix-c.md)，记 $N(T)$ 为多重集大小。前者的一阶项为 $-5(\log2)T/(16\pi\sqrt2\,N(T))$，后者因 $72$ 有两种素因子而一阶项为零。两式余项均为 $O(\log^2(3T)/N(T))$。若两钟独立重抽带符号零点，两个组合都变为 $5 C_{12}C_6/8$。 `NUM` 前十万个正零点给出共享样本下的和约为 $-0.0365111$，差约为 $0.0000450$；独立样本给出约 $1.815\times10^{-10}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411194964)

<a id="mirror-arc-qomega-native-prime-cube"></a>

**八分弧元的两刀比较读出全部 $64$ 个原生地址时，算术修正先出现在哪些地址对上？** `MODEL` 用 [《量子几何》§38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/b75a873078247f3fb765f8100e8a645887f9c25a/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L510-L518) 的六个素数 $P=\{2,3,5,7,11,13\}$ 标记地址 $d_S=\prod_{p\in S}p$，其中 $S\subseteq P$。令每个地址驱动一只相位为 $\gamma\log d_S$ 的时钟，两钟共享同一带符号零点。把上文余弦组与正弦组的和乘以 $8/5$，所得实格拉姆矩阵为 $G_T(S,R)=C_{d_S/d_R}$。这里 $C_x$ 是在完整的 $0<\gamma\le T$ 多重集上的余弦均值。对实权 $c_S$，其二次型就是 $|\sum_S c_S d_S^{i\gamma}|^2$ 的平均，因而任意有限截断都非负。

`ARGUED` 对不同地址，把小于一的比值倒过来。所得数是素数幂，当且仅当两个地址只相差一个素因子 $p$，此时比值就是 $p$。取冻结的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[兰道公式](appendix-c.md)，写 $N=N(T)$ 为多重集大小，$F_p$ 为翻转第 $p$ 位的置换矩阵。在这组固定地址上有
$$G_T=I_{64}-\frac{T}{2\pi N}\sum_{p\in P}\frac{\log p}{\sqrt p}F_p+O_P\big(\log^2(3T)/N\big).$$
一阶修正由六维立方体的边给出，每个素数方向各有 $32$ 条无向边。归一沃尔什向量 $\chi_U(S)=(-1)^{|U\cap S|}/8$ 把一阶矩阵对角化。在有限截断，它的精确二次型为 $\prod_{p\in P}(1+(-1)^{[p\in U]}\cos(\gamma\log p))$ 的均值。 `NUM` 前十万个正零点给出全同号与全奇偶号两种读数约 $0.5236986$ 和 $1.4786742$，对应的一阶近似为 $0.5213648$ 与 $1.4786352$。这些是迹为 $64$ 的格拉姆矩阵的二次型。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411372863)

<a id="mirror-arc-qomega-native-cube-full-spectrum"></a>

**把六个素数方向的一阶近似用于任意地址叠加，最大的有限样本误差有多大？** `NUM` 取前十万个正零点的制表纵坐标，每项输入半径取 $3\times10^{-9}$，以末项作高度 $T$。对 $30030$ 的全部 $64$ 个约数，计算 $365$ 个不同的地址比值，包含 $1$。所得实格拉姆矩阵 $G$ 的最小特征值在 $(0.5236774,0.5236926)$，最大特征值在 $(1.4786674,1.4786826)$。因而若每个零点处的正弦、余弦两个线性分量都可读取，对实地址振幅的采样算子是单射，条件数小于 $1.681$。单独取某次叠加的二次型，只得到那个方向的一个数。

`ARGUED` 把前节按六个素数翻位给出的一阶格拉姆矩阵记为 $G_1$。对全部单位实地址权的最大二次型绝对误差满足 $0.0046074<\|G-G_1\|_2<0.0046226$。复算把 $G$ 舍入到 $10^{-8}$ 网格，逐项用区间算术把误差界在 $4\times10^{-8}$ 内，再用对称矩阵行和控制算子误差。对舍入矩阵及其与舍入一阶矩阵之差，用整数顺序主子式检验移位后的正定性，夹住两个谱端点。上述区间限于这一批输入。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411430171)

<a id="mirror-arc-qomega-native-prime-frame-memory"></a>

**把所有地址位同时按一个未知掩码翻转，下一帧沿用同一掩码能留下什么痕迹？** `MODEL` 每帧先均匀选六位掩码 $t$，给该帧内的两个时钟使用地址表 $G^{(t)}_{ij}=G_{i\oplus t,j\oplus t}$。翻转全部六位使地址 $d$ 变成 $30030/d$，时钟比值因此取倒数，余弦读数不变。上一节的一阶素数立方体以及各个沃尔什方向的对角读数对任意掩码都不变。精确表还包含有限截断的余项。

`NUM` 在前十万个制表正零点上，地址对 $(0,63)$ 的一个总体均值区分 $32$ 类掩码；同一类的两个掩码互为全补。对各表项取 $4\times10^{-8}$ 的误差上界，排序后相邻真值的最小间隔落在 $[9.0\times10^{-7},1.06\times10^{-6}]$。若每帧已取得精确总体均值，比较两帧，就能以 $63/64$ 的等先验成功率区分共用掩码与独立重抽。后者有 $1/32$ 的概率碰巧得到同一类。

`ARGUED` 若每帧只保留一次探测事件，则取直达或绕行、余弦或正弦双钟和两个调制符号，合计十六种等概率设置。将点击位 $X$ 转成 $Y=\mathrm{sgn}(\text{路线})st'(2X-1)$，其中直达取正号，$s,t'$ 是调制符号。给定掩码，其期望仅为 $(5/64)G^{(t)}_{0,63}$。每次用新的零点与仪器样本，在两帧间仅共用掩码时，二位乘积的额外期望为 $(5/64)^2\operatorname{Var}_t(G^{(t)}_{0,63})$。只用这两位，最佳等先验成功率比 $1/2$ 高约 $5.663\times10^{-10}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411629464)

<a id="mirror-arc-qomega-native-parent-phase-sign"></a>

`MODEL` 在 $14\cdot65=910$ 的原生拼接上，取单对共轭零点的纵坐标 $\pm\gamma$，令 $A=\gamma\log14$、$B=\gamma\log65$。

`ARGUED` 两个子门只给出 $\cos A,\cos B$ 时，两个不同的正实高度 $\pi(1/\log14\pm1/\log65)$ 也有相同读数。父门多给出 $\cos(A+B)$，于是能读出 $\sin A\sin B=\cos A\cos B-\cos(A+B)$，固定两个相位的相对符号。若某个正弦为零，该相位本身在共轭下不变。因此两个高度给出同一组三读数时，存在一个共同符号 $\sigma=\pm1$，使 $(\gamma'-\sigma\gamma)(\log14,\log65)\in2\pi\mathbb Z^2$。由素因数分解，$\log14/\log65$ 无理，故 $\gamma'=\sigma\gamma$。这确定的是单对零点的绝对高度；取多对零点的平均会丢失逐对数据。书中核验的经典 RH 给出临界线输入，符号恢复本身只用相位乘法。

`CERT` 对 Odlyzko 的前 $100000$ 个正高度，假定每个表值的绝对误差至多 $3\cdot10^{-9}$，区间复算给出三通道最难分辨的一对为第 $54280$ 与第 $92369$ 个。它们在三通道最大绝对差度量下相距 $(9.8462,9.9284)\cdot10^{-6}$（开区间）。复算将每个余弦值的取整与输入误差合计界为 $2.05\cdot10^{-8}$，再枚举网格相邻格中的全部近邻。该间隔量化了这张表内、逐对读出的有限精度。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412548456)

<a id="mirror-arc-qomega-native-third-fringe"></a>

`MODEL` 在[两个子门与父门的相位读出](#mirror-arc-qomega-native-parent-phase-sign)中，分别制备三条支路。给定零点纵坐标，三个二元读数条件独立，取值 $\pm1$，期望分别是 $\cos A,\cos B,\cos(A+B)$，其中 $A=\gamma\log14$、$B=\gamma\log65$。比较三路共用一个纵坐标与至少一路独立重抽的协议，每次从 $0<\gamma\le T$ 按重数均匀抽取。

`ARGUED` 对每个非零整数对 $(m,n)$，$14^m65^n$ 及其倒数中大于 $1$ 的那个不能是素数幂，因为 $2,7$ 的指数相等，$5,13$ 的指数也相等。由本书的[经典 RH 输入](lean:D5/S3/Zeros/GRH.riemannHypothesis)与附录 C.1 的固定频率 Landau 界，$(A,B)$ 模 $2\pi$ 在高度极限下等分布。三个相位中任意一对也等分布，因为相应整数换基的行列式为 $\pm1$。

`ARGUED` 因此任意一项或两项二元读数的极限联合律在两种协议下相同。共用时，恒等式 $4\cos A\cos B\cos(A+B)=1+\cos(2A)+\cos(2B)+\cos(2A+2B)$ 给出三个符号乘积的极限均值 $1/4$。令 $C_1=\cos A,C_2=\cos B,C_3=\cos(A+B)$，以 $\langle\cdot\rangle_T$ 表示按重数取的有限均值。仅第 $i$ 路重抽时，乘积均值恰为 $\langle C_i\rangle_T\langle C_jC_k\rangle_T$，其中 $i,j,k$ 互异。三路独立时它等于 $\prod_i\langle C_i\rangle_T$。这四种协议的乘积均值均随 $T\to\infty$ 趋于零。共用协议下一个符号三元组 $(s_1,s_2,s_3)$ 的极限概率为 $(1+s_1s_2s_3/4)/8$，重抽协议给出 $1/8$。等先验下，读到正积就判共用，负积就判重抽，单组三读数的最优成功率趋于 $9/16$。

`CERT` 在前十万个正纵坐标上、每项表值允许绝对误差 $3\cdot10^{-9}$ 时，对三种单路独立和三路独立的四种对照，区间复算都给出成功率落在 $(0.5625008,0.5625012)$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413078830)

<a id="mirror-arc-qomega-native-loop-reference"></a>

三条有序闭路 $(14,65,33),(21,26,55),(35,39,22)$ 的地址积都是 $30030$，左右旋子各自的有序乘积均为 $+1$。故对所有输入，终点与同一纵坐标的累计相位相同。三路等先验，在第一原生脉冲后读出。去掉共同右旋子与第一路的左旋子后，三个输出可写为 $gq$，其中 $g\in\{1,I,J\}$，$I,J$ 是相互垂直的单位虚四元数。已知单位输入 $q$ 时，三种输出正交。未知 $q$ 时，单份输出的最坏输入成功率为 $1/3$；用 $24$ 个 Hurwitz 单位元均匀取输入，三种平均密度矩阵均为 $\mathbf1_4/4$。

若另备一份相同的 $q$ 作观察者参照，最优最坏输入成功率升至 $7/12$。在两份寄存器上测量由矩阵 $L_pR_b/2$ 展平得到的正交归一基，其中 $L,R$ 表示左、右乘法，$p\in\{1,I,J,IJ\}$，$b\in\{1,i,j,k\}$。对于每个 $q$，$b=1$ 的概率为 $1/4$，此时 $p=g$。其余情况下 $p\ne g$，每个这样的 $p$ 的总概率均为 $1/4$。在相容的路线中均匀猜测，成功率为 $1/4+(1/2+1/2+1/3)/4$。最优性可由上述 $24$ 态平均验证：三种平均态在同一测量基中对角化，$b\ne1,\ p\ne g$ 的每格概率为 $1/12$，逐格取最大似然即得同一上界。若要求每次给出的路名绝对正确并允许弃答，最优可报出路名的概率为 $1/4$。两寄存器的联合测量可以扰动后续轨道。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412461914)

<a id="mirror-arc-qomega-shared-zero-native-menu"></a>

把[共用纵坐标的相位实验](#mirror-arc-qomega-native-third-fringe)施于全部 $640$ 个有符号作用相同的有序拼接 $(a,b;c)$。每个非平凡地址配一个二元可控相位，各并行用一次。标签 $1$ 的相位恒为零，可先消去。在高度极限下，共用纵坐标保留且仅保留子集地址乘积相同的槽间相干；三处各自独立重抽时只保留对角。记同一子集乘积的最大重数为 $r$。允许辅助参照与联合读出，等先验的最优辨别率为 $1-1/(2r)$：在重数 $h\le r$ 的块上，$r$ 倍完全去相干通道减去恒等通道的逐项乘子矩阵为 $rI_h-J_h\succeq0$，故独立通道至少含 $1/r$ 的共用通道权重；最大块上的等幅态取等，$r=1$ 时两通道相同。

精确枚举给出 $568$ 个 $r=1$、$72$ 个 $r=2$。后者中 $63$ 个有两个相同的非平凡子地址，余下 $9$ 个满足 $ab=c$，须合读三路。对 $568$ 个极限下相同的实验，有限高度仍有区别。令 $H=T/(2\pi N(T))$。附录 C.1 给出的 Landau 项使其中 $54$ 个最优单次辨别优势为 $\Theta(H)$，例如 $(2,385;110)$ 的比为 $1/7$；另有 $36$ 个为 $\Theta(H^2)$，例如 $(2,231;11)$ 中独立抽取的素数读数 $2,11$ 给出两个一阶项的乘积。余下 $478$ 个的优势上界为 $O(\log^2(3T)/N(T))$，其中只有一个有效地址的例子恒为零。这些阶数针对固定门菜单、固定查询次数及三路独立重抽的对照。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413387250)

<a id="mirror-arc-qomega-finite-native-phase-optimum"></a>

[三门相位实验](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-three-phase-entanglement)也可直接在前十万个表列零点高度上做。对 $14,65,910$ 各用一次受控相位，比较三门共用一个高度与指定分组独立重抽高度，两种设备等先验。高度可在正表上均匀抽取，也可补入负高度后均匀抽取。记 $D_{xy}$ 为两种设备作用于矩阵元 $|x\rangle\langle y|$ 的相位乘子之差。对三个“分离一门”的分组及三门全分离，区间计算都给出 $d=|D_{001,110}|>0.999$，其余非对角元（共轭位置除外）绝对值小于 $c=0.005$。由于 $14\cdot65=910$，在 $001,110$ 上等幅制备，再按差矩阵的相位读出，成功率为 $1/2+d/4$。

这个读数达到允许辅助系统时的最优值。将两特殊地址放进主块，余下六个地址的对偶上界对角元至多为 $h=5c+14c^2/d$，主块两项为 $d$。因此距最优值至多 $\epsilon$ 的输入，在主块以外的总概率至多 $4\epsilon/(d-h)$。准许混合制备、每个分量至多纠缠两个查询比特、末端联合读出时，最优成功率落在 $0.62505946$ 至 $0.62505951$（正负表）或 $0.62505970$ 至 $0.62505974$（正表）之间，四种分组都满足相应区间。界限适用于这份有限经验分布。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413806333)

## 圆弧的有理等分

<a id="mirror-arc-qomega-quarter-rational-divisions"></a>

**哪些正交有理端点之间能做等时二分或三分？** `ARGUED` 给定互相正交的有理向量 $x,y$，沿实圆度量中连接其所选正提升的最短四分之一圈弧，匀速行走。设 $D=(y^\top y)/(x^\top x)$。若将它等分成 $n$ 段，首个分点与初态的保真度为 $\cos^2(\pi/(2n))$。若首个分点也是有理射线，它与有理起点的保真度必为有理数，此时 $2\cos(\pi/n)=4\cos^2(\pi/(2n))-2$ 有理。它又是单位根与其逆的和，必为代数整数。$n\ge4$ 时此数严格介于 $1$ 和 $2$ 之间，故等时分点无法全部有理。

二等分要求 $D$ 为有理数的平方，三等分要求 $D=3s^2$，其中 $s>0$ 有理。因为任意内部射线可写为 $x+t y$，其角度 $\theta$ 满足 $t=\tan\theta/\sqrt D$。在三等分情形两个分点依次取 $t=1/(3s),1/s$。两条件均与端点有理代表的缩放无关，同一对端点至多允许其中一种。令 $K$ 为左乘 $\mathbf i+\mathbf j+\mathbf k$，则 $K^2=-3I$，$A=3I+K$ 满足 $A^2=6(I+K),\ A^3=24K$。从 $1$ 出发，依次经过 $[3:1:1:1]$、[《量子几何》历史版本 §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L240) 中的全阳卦旋子 $(+++)$ $[1:1:1:1]$，抵达 $[0:1:1:1]$，每小段保真度都为 $3/4$。两个小段合起来的射影作用是左乘 $u_{+++}=(1+\mathbf i+\mathbf j+\mathbf k)/2$，可由[双侧原生门](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-second-cut)的指令串实现。单个小段的归一化旋转给出 $3/4$，而有理保范原生指令与有理输入的保真度必为有理数的平方。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408230195)

<a id="mirror-arc-qomega-rational-trisection-memory"></a>

**直角弧三等分需要几格能原样返回的记忆？** `MODEL / ARGUED` 沿用[有理三等分的旋子](#mirror-arc-qomega-quarter-rational-divisions)，令 $K$ 为左乘 $\mathbf i+\mathbf j+\mathbf k$、$A=3I+K$。重复应用同一有理正交联合门 $U$，中间保持记忆相干。坐标纯记忆每拍实现数据门、每两拍恢复初始记忆射线。下面的混态及对角记忆则每拍都对任意数据密度 $\rho$ 满足 $U(D\otimes\rho)U^\top=D\otimes(A\rho A^\top/12)$。要在数据上精确执行上节的 $T=A/\sqrt{12}$，允许观察者与数据共同行使有理正交操作。若初始记忆在一个坐标位置，纯数据 $1$ 第一次输出的射线是 $(3,1,1,1)$。联合输出的有理向量必写成 $r\otimes(3,1,1,1)$，故 $\|6r\|^2=3$。两个有理平方之和无法等于 $3$，这是因为整数式 $a^2+b^2=3c^2$ 模 $3$ 会迫使最简解的三项均被 $3$ 整除。因此至少需要三个位置。

三位置足够重复使用同一个门。置 $E=\operatorname{span}(e_0,e_1+e_2)$，以 $P$ 表示其正交投影。令对称算符 $C$ 把 $e_0$ 送至 $e_0+e_1+e_2$，把 $e_1+e_2$ 送至 $2e_0-e_1-e_2$，在 $E^\perp$ 上取零。则 $C^2=3P$，联合门 $C\otimes A/6+(I-P)\otimes I$ 为有理正交矩阵。记忆在 $[1:0:0]$ 与 $[1:1:1]$ 间交替，数据每拍走三分之一段。混态 $D=(P+C/2)/2$ 可每拍复原，其位置概率为 $3/4,1/8,1/8$，纯度为 $7/8$。

若要求位置基中对角的有理记忆每拍原样返回且与数据分离，则每个正概率的重数 $m$ 必为四的倍数。输入最大混合数据后联合门必须保留各概率子空间；再输入坐标数据射线，比较前后的支撑，得到标准有理二次型 $I_m$ 与 $3I_m$ 等距。行列式迫使 $m$ 为偶数。每个四维块因 $K^\top K=3I_4$ 可以消去；消去相同二次型时逐一用关于向量差的有理反射对齐同范向量，再取其正交补。若余下二维，将得到用两个有理平方表示 $3$，矛盾。反向构造在每四个等概率位置上施加 $K\otimes A/6$。因此这种经典记忆的线性熵下界为 $3/4$，四个等权位置可达到。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408290874)

<a id="mirror-arc-qomega-depth-three-equal-clock-field"></a>

**八个等角时间间隔需要哪个坐标域？** `ARGUED` 取标准正交归一的坐标基，沿单位圆从 $e_1$ 到 $e_2$，第 $j$ 拍坐标为 $(\cos(j\pi/(2n)),\sin(j\pi/(2n)))$。首分点的第一坐标 $\cos(\pi/(2n))$ 生成 $\mathbb Q(\zeta_{4n}+\zeta_{4n}^{-1})$；每个正弦也是余角的余弦，两坐标都是 $\pi/(2n)$ 的整数倍角的余弦。在等模坐标平面内，把一条四分之一圈弧分成 $n=2^L$ 个相等角度，$L\ge1$，再约定角速度恒定。首个分点与起点的保真度是 $(1+\cos(\pi/n))/2$。能表示其射线的实坐标域必含 $K=\mathbb Q(\zeta_{2n}+\zeta_{2n}^{-1})$，次数为 $n/2$。反向看，$\sin(\pi/n)=\cos((n/2-1)\pi/n)$ 也在 $K$ 中，因此半角公式给出 $K$ 中的首段斜率 $\tan(\pi/(2n))$。逐段用加角公式即可得到其余内部斜率，终点为有理竖直射线。若要求存下首段的单位向量，则其第一坐标是 $\cos(\pi/(2n))$，所需实分圆域的次数为 $n$。

第三级有八段。令 $c=2\cos(\pi/8)$，其极小多项式 $c^4-4c^2+2$ 在素数 $2$ 处满足艾森斯坦判别。第 $0$ 至第 $8$ 拍相对起点的保真度，代数次数依次为 $1,4,2,4,1,4,2,4,1$。因此起点、中点、终点都有有理射影表示，第二与第六拍用到 $\sqrt2$，四个奇数拍用到四次域。这里核算的是等角度在给定坐标中的精确读数；有理整数边和所造的子胞可以具有不同的角宽。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408371453)

<a id="mirror-arc-qomega-native-arcs-splice"></a>

**能在同一对端点找到一次正交与两次正交，连带符号的原生输运和素数相位都一样吗？** `MODEL` 取[《量子几何》§38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/b75a873078247f3fb765f8100e8a645887f9c25a/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L510-L518) 的地址 $14,65,910$。对每个地址，两侧旋子相同，门在四元数上作共轭。三枚单位旋子依次为 $u=(1+i-j-k)/2$、$v=(1-i-j+k)/2$、$w=(1+i-j+k)/2$。沿直达臂，$G_{910}$ 把 $i$ 送到 $k$；沿另一臂，先经 $G_{14}$ 到 $-j$，再经 $G_{65}$ 到 $k$。每一段的两端都正交。哈密顿乘法给出 $vu=w$，故两臂在任意带符号输入上作用相同。又因 $14\cdot65=910$，对同一个零点纵坐标 $\gamma$，两臂的乘性相位 $N^{i\gamma}$ 也完全相同。

`ARGUED` 取 $L_{a,b}$ 为沿单位球面短弧从 $a$ 到 $b$ 的最小旋转，$T_a$ 为绕 $a$ 正转四分之一圈。直接展开三枚旋子可得
$$G_{14}=L_{i,-j}T_i,\qquad G_{65}=L_{-j,k}T_{-j},\qquad G_{910}=L_{i,k}T_i.$$
绕行臂多带一次正四分之一圈的标架转动，恰好抵消球面短弧的相对输运 $L_{i,k}^{-1}L_{-j,k}L_{i,-j}=T_i^{-1}$。若按同一弧速行走，直达和绕行弧长分别为 $\pi/2$ 和 $\pi$。若另以 $\log N$ 为比较钟，两臂计时相同。全表共有 $640$ 条带符号原生作用相等的一步与两步关系，其中 $9$ 条还保留地址乘积，$54$ 条的乘积偏差取正比值或其倒数后为一个素数，余下 $577$ 条的折合比值含有其他因子结构。这里枚举的是门表，具体 FRACTRAN 程序决定可执行的路径。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411693891)

<a id="mirror-arc-qomega-native-splice-rational-clocks"></a>

**原生门 $14,65,910$ 的两条正交路线，能在有理射线处切换速率，同时对齐外钟和内钟吗？** `MODEL` 沿实单位球的短弧运动，令每条正交边长为 $\ell$。把八分弧元的横向分量解释为沿弧速度 $v(r)=2r/(1+r^2)$，以 $c(r)=(1-r^2)/(1+r^2)$ 作为随行钟速。参数取 $0<r<1$ 的有理数。路长 $s$、实验室时间 $T$ 与积分内钟 $\tau$ 满足 $(T+\tau)/s=1/r$、$(T-\tau)/s=r$。直达臂前后半弧分别取 $1/20,3/4$，换速射线为 $[i+k]$。绕行两边分别取 $3/20,1/4$，在 $[-j]$ 换速。逐段相加，两路均有
$$T=83\ell/15,\qquad \tau=77\ell/15.$$
两臂还保留相同的带符号原生输运与地址相位。在各自第一段结束时读取两只钟，$T_1^2-\tau_1^2$ 分别为 $\ell^2/4$ 与 $\ell^2$，足以辨认路线。

`ARGUED` 在正向、严格低于极限速度、分段匀速且换速射线有理的条件下，两路合计至少需要两次换速。若直达匀速，绕行在相同时间内的平均速率是它的两倍；钟速关于速度严格凹且递减，绕行的累计内钟必较少。若只在直达臂换速，令其前段占路长的 $\lambda$，两段参数为 $a,b$，匀速绕行参数为 $t$。两钟相等要求 $\lambda a+(1-\lambda)b=2t$ 以及 $\lambda/a+(1-\lambda)/b=2/t$。前式迫使 $\lambda$ 有理。有理切换射线还要求 $\tan(\lambda\pi/2)$ 有理，故 $e^{i\lambda\pi}$ 是 $\mathbb Q(i)$ 中的单位根；弧内只有 $\lambda=1/2$。此时 $a,b=t(2\pm\sqrt3)$，与有理参数不相容。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412053187)

<a id="mirror-arc-qomega-native-splice-clocks"></a>

**六个素数各有一个正的计时权重，哪种校准能保留最多条一步与两步的等时关系？** `MODEL` 给地址 $N$ 记时 $\sum_{p_i\mid N}w_i$，其中 $w_i>0$，每次调用没有固定开销，空地址 $1$ 的读数为零。限于前述 $640$ 条带符号原生作用相同的替换。设 $W=\sum_{i=1}^6 w_i$。逐手计算两枚八卦旋子之积，核对左、右手的整体符号，可得恰有
$$9+\#\left\{S\subseteq\{1,\ldots,6\}:\sum_{i\in S}w_i=W/3\right\}$$
条替换等时。事实上，有 $576$ 条替换的六位增量是某个零一向量，每种出现九次。另 $64$ 条的增量为 $3\mathbf1_S-\mathbf1$，每种出现一次。权重取 $\log p_i$ 时，没有子集的素数乘积的三次方等于 $30030$，故只保留九条。

`ARGUED` 六个权重都相等时有 $24$ 条，也是全局唯一达到最大值的比例。权重不全相同时，最多 $19$ 条，正比于 $(1,1,1,1,1,4)$ 或 $(1,1,1,2,2,2)$ 的排列恰能达到。在复算中，任意权重为 $W/3$ 的子集族无包含关系，其中两集不能覆盖六个位置，三集若覆盖则必两两不交。对满足这些必要条件的十元或十一元子集族，把每一行 $3\mathbf1_S-\mathbf1$ 与权向量的内积置零。整数矩阵的精确零空间给出上述分类。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7411791261)

<a id="mirror-arc-qomega-native-clock-midpoint-resolution"></a>

在[有理切换点的双钟例子](#mirror-arc-qomega-native-splice-rational-clocks)中，一只中途时钟即可辨路。设单条正交边长为 $\ell$，直接路线两半的参数为 $a\le b$，绕行两边为 $t\le u$，每条路线内部的执行次序未知。共同的实验室总时 $T$ 与内部总时 $\tau$ 给出 $ab=tu$、$a+b=2(t+u)$，从而 $a<t\le u<b$。在每条路上把较高、较低的内部钟率记为 $h,l$。实验室时刻 $s$ 的两种可能读数为 $U(s)=\min\{hs,\tau-l(T-s)\}$ 与 $L(s)=\tau-U(T-s)$。直接路线的 $h$ 更高而 $l$ 更低，故在 $0<s<T$，两条路线满足 $L_D<L_E\le U_E<U_D$（$D$ 为直接，$E$ 为绕行）。任一精确内点读数都能区分它们。

在时戳精确、钟面有绝对读数误差的模型中，唯一使最小间隔最大的时刻是 $T/2$。每条路线的两段等长，较慢的空间速度持续至少半个实验室总时；在前半段，两路上包络之差就是 $(c(a)-c(t))s$，其中 $c(r)=(1-r^2)/(1+r^2)$。后半段由时间反射给出相同上界，在中点上下两组读数同时达到该界。取 $\ell=1$ 与$(a,b,t,u)=(1/20,3/4,3/20,1/4)$，中点为 $83/30$，最近读数相差 $53120/492027$。时钟绝对误差严格小于 $26560/492027$ 时，两种次序均可辨路；误差达到该值时，最近一对可报出同一读数。这一判别使用所给的分段钟律。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412315354)

<a id="mirror-arc-qomega-klein64-readout-cost"></a>

在[有理穿喉轨道](#mirror-arc-qomega-rational-throat-nonattainment)上，令 $d_n=x_n-x_{n+1}$。只读一次 $x$、绝对误差至多 $2^{-B}$ 时，相邻两拍可保证区分的充要条件为 $2^{1-B}<d_n$。对 $n=0,1,4,10,20,40$，最少位数依次为 $7,9,17,32,58,109$。在正不动点 $u$ 有 $\lambda=f'(u)=(13-\sqrt{57})/32$。因 $\sum_n(x_n-u)<\infty$，泰勒展开给出 $(x_{n+1}-u)/(\lambda(x_n-u))=1+O(x_n-u)$，这些正比值的乘积收敛至正数。故 $d_n\sim C\lambda^n$，其中 $C>0$，每前进一拍，辨别所需的位数平均增加约 $2.554$ 位。

对密度态 $\rho_n=((1-x_n)I+x_nJ)/8$，在八个计算基槽的单次测量中每槽始终等概率。用实 Walsh 基测量，等幅射线的概率为 $(1+7x_n)/8$，其余七个结果等概率。态在同一基中对角化，故对独立制备的多份输入，只数等幅射线的击中次数就保留了最优判别所需的信息。两种时刻等先验时，要将错误率压在固定的 $0<\varepsilon<1/2$ 以下，最优份数为 $\Theta(d_n^{-2})$：两种伯努利均值之差为 $7d_n/8$，阈值检验给出上界；单份平方根亲和度为 $1-O(d_n^2)$，多份亲和度相乘给出下界。令 $Q_{17}$ 表示四舍五入到最近的 $17$ 位二进制小数。若反馈更新 $r_0=1,\ r_{n+1}=Q_{17}(f(r_n))$，第五拍到达不动值 $126858/2^{17}$。若轨道按精确的 $x_{n+1}=f(x_n)$ 演化，只把显示值取为 $Q_{17}(x_n)$，第五、六拍也显示这个数，第七拍起显示 $126857/2^{17}$；精确状态仍逐拍变化。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413184819)

<a id="mirror-arc-qomega-minimum-clock-pointer"></a>

沿用[共同实验室半程的四次读数](#mirror-arc-qomega-native-clock-midpoint-resolution)，边长取 $1$，以 $\mu=77/30$ 校准钟面。直路两种段序的内部读数为 $\mu\pm2863h$，绕路为 $\mu\pm1203h$，其中 $h=32/492027$。让钟指针仅随内部流逝时间作齐次幺正演化，将钟面校准为内部读数等于 $\mu$ 时指针位于 $e_0$，每经过 $h$ 前进一格。由于 $2863\equiv1$、$1203\equiv0\pmod 3$，在半程测量是否处于 $e_0$ 就能逐次判定路线。对循环置换的三个本征相位作连续延拓即可驱动这只钟。

三态在这个时刻和这组段序下是最小的。二能级钟若在间隔 $kh$ 后给出正交态，其两个谱权重必各为一半，每步本征相位之比 $z$ 必满足 $z^k=-1$；将辅助系统保留在纯化中也得到同一必要条件。两路所有读数交叉正交要求 $z^{1660}=z^{4066}=-1$，但 $1660\cdot2033=4066\cdot830$，两边符号相反。若半程保持相干，四种段序在终点都有内部读数 $2\mu$，同一指针经正向演化自动重合。若在半程把二元答案复制到单独的正交记录，终点忽略该记录时，路线干涉的交叉项消失。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413905393)

<a id="mirror-arc-qomega-klein64-streaming-display"></a>

沿用[八槽帧的有理递推](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-klein64-exact-denominator)，令 $x_{n+1}=f(x_n)=(12x_n+24x_n^2)/(9+28x_n^2)$，$x_0=1$。每收到一拍，只把包住 $x_n$ 的区间 $I_n$ 的两端分别代入 $f$，向外舍入到分母 $S_{n+1}=2^{17+3(n+1)}$ 的网格。记 $e_n$ 为区间宽度，$d_n=x_n-x_{n+1}$ 为相邻拍差。在 $[15/16,1]$ 上，$1/7<f'<1/4$ 且 $|(\log f')'|<5$，所以 $d_n\ge 7^{-n}/37$、$e_n\le2^{-16}4^{-n}$。区间上的最大斜率与真实相邻拍间割线斜率之比至多 $\exp(5(e_n+d_n))$。因 $\sum d_n\le1/16$，所有拍的这些因子之积小于 $2$。依次传递各拍的舍入误差便得 $e_n/d_n\le 2\sum_{j=1}^n 2/(S_j d_j)\le1036/2^{17}<1/64$。

等下一拍到达，取 $g=\inf I_n-\sup I_{n+1}$，选择满足 $g/4<\Delta\le g/2$ 的二进网格步长。$\Delta$ 与 $\Delta/2$ 两套网格的舍入分界点相距至少 $\Delta/4>e_n$，至少有一套能让整个 $I_n$ 舍入到同一个值。随读数一并报告采用的网格，误差至多 $d_n/4$，相邻显示值严格递减。这个模型中的观察者只需保存 $O(n)$ 位工作空间，每拍执行常数次整数运算。用整数从第 $0$ 拍连续算到第 $999$ 拍，并在前 $15$ 拍与既约有理数逐一比对；第 $999$ 拍采用步长 $2^{-2558}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7418660902)

<a id="mirror-arc-qomega-octarcon-spectral-basin-switch"></a>

在[三个原生相位门的有限零点表实验](#mirror-arc-qomega-finite-native-phase-optimum)中，给地址 $000$ 初始权重 $a=2/5$，给 $001,110$ 的等幅纯态权重 $b=3/5$，两块之间不放相干。每拍先平均相位信道，再按 Klein64 模型平方归一。三门共用一个高度时，$14\cdot65=910$ 给出相对乘子 $1$。若仅第 $j$ 门重抽高度，则乘子为 $r_0=|\mathbb E L_j^{i\gamma}|^2<10^{-3}$（前十万高度的正表及正负表）。若以概率 $p$ 共用、以概率 $1-p$ 重抽，有效乘子为 $r=p+(1-p)r_0$。

用 $b(I+xX)/2$ 表示两地址块，$X$ 交换它们。未归一的一拍送出 $a^2,\ b^2(1+r^2x^2)/2,\ 2rx/(1+r^2x^2)$，分别是单槽权重、双槽权重和新相干度。初态 $x_0=1$；两拍后双槽权重为 $b^4(1+2r^2+5r^4)/8$，单槽为 $a^4$。于是共用高度时，归一的单槽读数为 $16/97$，任一单门重抽时则超过 $61/100$。

按附录 J.3 的直和竞争律，临界点满足 $g(r_*)=2/3$，其中 $\log g(r)=\sum_{j\ge0}2^{-j-1}\log\tau_j$，$\tau_j=(1+r^2x_j^2)/2$。每项随 $r$ 非减，首项严格递增；一致收敛给出连续性，且 $g(0)=1/2,\ g(1)=1$。因 $\tau_j$ 单调降至 $\max(1/2,r)$，前 $70$ 项及尾项上下界可用区间算术确定 $0.61894379415947<r_*<0.61894379415948$。低于该值时单槽最终占满，高于时双槽占满，临界处二者的极限权重分别为 $r_* /(1+r_*)$ 与 $1/(1+r_*)$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7418896016)

<a id="mirror-arc-qomega-observation-time-two-level"></a>

保持[三态半程时钟](#mirror-arc-qomega-minimum-clock-pointer)的路线、段序和校准单位。只移动实验室观测时刻 $t$，记 $T=83/15$、$z=\min(t,T-t)$，允许按选定的 $z$ 调节二态指针频率 $\omega$。把同一条路的段序对换，能将时刻 $t$ 的读数对应到 $T-t$ 处的终点补数。因而四个跨路线内部钟差同时满足 $\omega\Delta\tau\in(2\mathbb Z+1)\pi$，就足以也必须能作完美的二态辨路。

在 $0<z\le25/48$，四个钟差都是 $256z/69703825$ 的奇数倍，每个这样的时刻都能辨路。在 $25/48<z\le17/8$，一个直路段序已经换速；两个尚未换速的绕路读数与未换速直路的差是 $425Gz,1227Gz$，$G=256/2788153$。两种直路读数相差 $C=448/1203$。前两个系数互素且均为奇数，因此完美辨路当且仅当 $C/(Gz)=48671/(12z)$ 是既约分子为偶数的有理数。

在 $17/8<z\le T/2$，两路各自的段序差已经固定为 $C$ 与 $64/409$，有理最大公因子为 $J=64/492027$。两路分别内部对齐要求 $\omega J=2\pi j$，其中 $j$ 为整数。此时一个跨路钟差是 $Az=(6400/164009)z$；其本征相位差能成为奇数倍 $\pi$，当且仅当 $2Az/J=600z$ 为既约分子为奇数的有理数。于是同一路线在 $z=181/72$ 可以用二态完全辨别，在半程 $83/30$ 则需要三态。对这个区间里的无理 $z$，$jAz/J$ 的小数部分稠密；若允许频率增长，二态错误率可任意逼近零。端点 $z=0$ 的所有钟读数相同。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413905393)

<a id="mirror-arc-qomega-midpoint-optimal-bandwidth"></a>

[半程时钟](#mirror-arc-qomega-minimum-clock-pointer)的四次校准读数为 $\pm mh,\pm nh$，其中 $m=2863,n=1203,N=m+n=4066$。在这些路线和段序中取最坏情形。`ARGUED` 齐次二态指针的最小判错率为 $\sin^2(\pi/(2N))$。为取下界，给直路和绕路分别分配先验 $n/N,m/N$，各自平均两种段序。写 $x=\omega h$ 为两本征角频率之差乘以 $h$。对每条路，任意纯化后的平均指针态都可先以 $(1\pm\cos(kx))/2$ 抽一个符号，再按符号制备两谱分量的叠加，$k=m,n$。因此连同辅助系统做测量也无法超越该符号读数。令 $\alpha=mx-a\pi,\ \beta=nx-b\pi$ 为一种解码下到最近异奇偶目标的有号偏差。因 $mb-na$ 为奇数，$n|\alpha|+m|\beta|\ge\pi$。若两个偏差的绝对值都在 $[0,\pi/2]$ 内，对判错函数 $\sin^2(t/2)$ 用凸性即得下界。任一偏差越过此区间或恒猜一条路，平均误差已经更大。取等幅制备及 $x=605\pi/N$，由于 $605m\equiv-1\bmod N$，两种偏差分别为 $\mp\pi/N$，四次读数均达到此界。

完美三态钟的最小占据角频带宽为 $2\pi/(mh)$。两路输出的张成空间互相正交，而纯化后的轨道至多由三个谱分量张成。因此某条路的两种段序必须给出同一射线；其读数为 $\pm kh$ 时，三条不同谱线均落在间距 $\pi/(kh)$ 的平移格上。取 $-\omega,0,\omega$ 且 $\omega=\pi/(mh)$，令 $\gamma=(m-n)\pi/m$、中心谱权 $p=-\cos\gamma/(1-\cos\gamma)$，其余两权相等。两个跨路钟差的重叠均为 $p+(1-p)\cos\gamma=0$，实现下界。若内部钟时有至多 $\delta$ 的加性偏差，三态钟的错误率至多 $\sin^2(\omega\delta)$（$\omega\delta\le\pi/2$），因为任何未扰动态与扰动后自身的重叠实部至少为 $\cos(\omega\delta)$。故在 $0\le\delta<mh/(2N)$，这一读数优于所有二态钟的最坏误差。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7418746354)

<a id="mirror-arc-qomega-octarcon-fixed-diagonal"></a>

[八槽喉道模型](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-klein64-exact-denominator)中，给定各槽非负布居 $d_i$，假定至少一项为正，并限制在正布居支撑上。令 $K$ 的对角元为 $1$、非对角元为 $0<c\le1$，一拍为 $Q(X)=(K\circ X)^2$。附录 J.3 的有效权重 $G(X)=\lim_n(\operatorname{Tr}Q^n(X))^{1/2^n}$ 决定不相干直和块的胜负。对固定布居的所有实半正定矩阵，权重恰好取遍 $[\max_i d_i,G(H)]$，其中 $H=vv^\top$，$v_i=\sqrt{d_i}$。达到上端的恰是秩一补全，可对每个槽独立改变符号。

二阶主子式给出逐项界 $|X_{ij}|\le H_{ij}$。乘积的三角不等式将上界传到每一拍。若 $X$ 的秩大于一，至少一对格拉姆向量不共线，该位置的不等式严格。由于 $K\circ H$ 在支撑上各项为正，第一次平方使一整行和一整列出现严格差距，第二次平方使所有项出现差距。因此对某个 $\alpha<1$ 有 $|Q^2(X)|\le\alpha Q^2(H)$，由齐次性得 $G(X)\le\alpha^{1/4}G(H)$。对角矩阵给出下端。J.3 的迹乘积在对数尺度上有一致尾界 $2^{-n}\log m$（$m$ 为支撑大小，状态先归一），故沿连接两端的线段能取得中间每个值。

对有理布居、仅容许有理帧时，上端可达当且仅当支撑上所有 $d_i/d_j$ 均为有理数的平方。否则该端点是上确界：在支撑内先混入少量正对角帧，再有理逼近非对角元，就能保持正定并任意靠近。即使 $H$ 含根号，给定有理 $c$ 时也能检验严格的权重比较。取 $A_0$ 为全一矩阵，迭代 $A_{n+1}=(K\circ A_n)\operatorname{diag}(d)(K\circ A_n)$。$G(H)^{2^n}$ 在 $\max_i d_i(A_n)_{ii}$ 与 $\sum_i d_i(A_n)_{ii}$ 两个有理数之间。因而与竞争块无相干的单槽，在权重严格超过 $G(H)$ 时必胜；在等号处，实秩一补全可打平，若上端不能由有理帧达到，单槽对每个有理补全仍胜。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7418749075)

<a id="mirror-arc-qomega-octarcon-first-refresh-position"></a>

在[共用与重抽的原胞实验](#mirror-arc-qomega-octarcon-spectral-basin-switch)中，用归一的等幅纯态初始化双槽。设共用高度的乘子为 $1$，独立重抽时为固定的 $0\le r<1$。在相同的采样顺序上改变单槽参照权重，胜负切换时的初始质量比就是双槽有效权重 $W$。设最初连续 $k$ 拍共用，下一拍首次重抽。令 $A=g(r)$ 为从纯态起每拍重抽的权重，$B=(1+r)/2$。则
$$A^{2^{-k}}\le W\le B^{2^{-k}}.$$
每个共用前缀拍把纯态投影平方成自身，后续权重取一次平方根。首次重抽之后，全重抽的尾序给下端，因为每拍的双槽质量及未归一相干量都随乘子非减；全共用的尾序由连续矩阵平方选取最大本征值，给上端。全程共用时 $W=1$。

这些区间严格分开。若 $r\le1/4$，则 $B^2\le25/64<1/2\le A$。若 $1/4<r<1$，记 $\tau_0=(1+r^2)/2$、$x_1=2r/(1+r^2)$、$\tau_1=(1+r^2x_1^2)/2$。全重抽时此后的单拍迹因子均至少为 $r$，故 $A^4\ge\tau_0^2\tau_1r$。直接展开得到 $256(\tau_0^2\tau_1r-B^8)=(1-r)^3(r^5+11r^4+58r^3+38r^2+21r-1)>0$。因此精确的竞争阈值能确定首次重抽的拍数。若对数阈值的误差至多 $\epsilon$，对所有尾序稳定区分 $k$ 与 $k+1$ 的充要条件是 $2\epsilon<2^{-(k+1)}\log(A/B^2)$。当 $r=0$，首次重抽后的所有操作在这个读数上给出同一结果。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7419156922)

<a id="mirror-arc-qomega-octarcon-acquisition-order"></a>

[零点取样实验](#mirror-arc-qomega-octarcon-spectral-basin-switch)每拍先平均相位信道，再将矩阵平方、归一化。写未归一化双槽块为 $(bI+yX)/2$，其中 $b$ 是块质量，$x=y/b$ 是归一化块内相干度。系数 $u$ 的一拍给出 $(b',y')=((b^2+u^2y^2)/2,uby)$。`ARGUED` 若先用 $u$、后用 $v$，则两拍后
$$b_{uv}=\tfrac{b^4}{8}[(1+u^2x^2)^2+4u^2v^2x^2],\qquad y_{uv}=\tfrac{b^4}{2}uvx(1+u^2x^2).$$
对 $u\ge v$，先用 $u$ 所得两项均较大或相等。后续每拍对这两个非负量单调，因此在给定有限操作清单上，按系数从大到小排序使最终块质量和未归一化相干量同时最大。刚交换的两拍之后，归一化相干度 $y_{uv}/b_{uv}$ 的不等号方向相反，因为 $t/(t^2+4u^2v^2x^2)$ 在 $t=1+u^2x^2\ge2uvx$ 的区间递减。

令 $S$ 表示三门共用零点高度（系数 $1$），$F$ 表示固定一门独立重抽（系数 $0\le r<10^{-3}$）。初始单槽质量 $a=2/5$、双槽质量 $b=3/5$、$x=1$。分别用前缀 $SF$ 和 $FS$，随后接同一无限尾串 $(SF)^\infty$。两拍后的双槽与单槽质量比分别为 $81(1+r^2)/32>2$ 和 $81(1+6r^2+r^4)/128<1$。此后质量比每拍满足 $z^2/2\le z'\le z^2$，所以前者双槽胜，后者单槽胜。从第二拍起，两种调度的累计共抽、拆分次数逐拍相同。两拍尾周期使块内相干度至多乘 $4r$，故两种调度的归一化双槽都趋于 $I/2$，最终质量的归属仍然相反。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7419118260)

<a id="mirror-arc-qomega-octarcon-three-loop-readout"></a>

在[《量子几何》§30.10 的整数射线细分](https://github.com/the-omega-institute/trureturing-books/blob/6e8f6d79fb/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)中，沿同一角点 $(1,0,0)$，在前三层分别取其余两个顶点方向为 $(k,1,0),(k,0,1)$ 的球面三角形，$k=1,2,3$。沿短大圆弧正向平行移动切向标架。顶角为直角，另两角 $\psi$ 满足 $\cos\psi=k/\sqrt{2k^2+1}$。球面角盈给出旋转因子 $z_k=(2k\sqrt{k^2+1}+i)/(2k^2+1)$。顺走或逆走这些闭路，终点均相同。有向终端标架却精确读回各层的净绕数 $n_k$，因为测得的相位 $Z=\prod_k z_k^{n_k}$ 能分别解出每个指数。

令 $K=\mathbb Q(i,\sqrt2,\sqrt5)$，$F_k=\mathbb Q(i\sqrt{k^2+1})$，$w_k=z_k^2\in F_k$。固定 $F_k$ 的四个自同构对其余每一 $w_j$ 恰有两个保持、两个取倒数，故 $N_{K/F_k}(Z^2)=w_k^{4n_k}$。在 $p=3,3,19$（分别对应 $k=1,2,3$）处选取 $i\sqrt{k^2+1}\equiv k\bmod p$ 的分裂素理想，赋值按 $v(p)=1$ 归一。$w_k$ 的分母为 $(2k^2+1)^2$，分子在该处余 $-4$；三个范数的赋值因而分别是 $-8n_1,-16n_2,-8n_3$。这说明净绕数不同必然得到不同的精确标架；净绕数相同的不同顺序则给出同一标架。

如果两条候选路线的绕数差是 $h\ne0$，记 $D=3^{|h_1|}9^{|h_2|}19^{|h_3|}$，$U=\prod z_k^{h_k}$。$D(U-1)$ 为非零代数整数，$U$ 的八个共轭的模均为一。把 $U$ 与复共轭的一对从范数中提出，得到弦距 $|U-1|\ge1/(8D^4)$。对于这对候选路线，弦距误差严格小于 $1/(16D^4)$ 即可辨别；无界绕数之间没有统一的正间距。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419310976)

<a id="mirror-arc-qomega-octarcon-64-face-transport"></a>

把[三层角胞的有向输运](#mirror-arc-qomega-octarcon-three-loop-readout)推广到三级八分球网格中的任意两条同端点边路。沿第一条走、再沿第二条逆行，所得闭路围出一个整数面链。按坐标置换把 $64$ 个正向面分成 $15$ 类，逐类累加有向次数得 $u\in\mathbb Z^{15}$。按 §30.10 的子胞编号，各类最小地址依次为 $000,001,003,010,011,012,013,030,031,033,300,301,303,330,333$，类大小向量为 $m=(3,6,3,6,6,6,6,3,6,3,3,6,3,3,1)$。两路的切向输运完全一致当且仅当 $u\in4\mathbb Zm$。取旋量贝里因子 $e^{-i\Omega/2}$ 时，条件变成 $u\in8\mathbb Zm$，其中 $\Omega$ 为绕行的有向立体角。

证书从每个面的三个顶角恢复角盈。对整数方向 $a,b,c$，置 $A=a\cdot a$、$V=|\det(a,b,c)|$、$s=A(b\cdot c)-(a\cdot b)(a\cdot c)$。角 $a$ 的因子 $e^{2i\alpha_a}=(s+i\sqrt A\,V)/(s-i\sqrt A\,V)$ 位于虚二次域，三角因子相乘便得 $e^{2i\Omega}$。按 $A$ 的平方自由部分分组，对域内各分裂素理想计算赋值。取各域合成域到指定二次域的相对范数时，其余二次域中的因子成对互逆。于是任何乘为单位根的关系，其各组赋值均为零。计算所得 $18$ 行赋值表中，前 $14$ 个类有一个行列式为 $-1024$ 的子式，故这类关系至多张成一条有理直线。全部面恰铺满八分球，角盈合计为 $\pi/2$，因此这条线由 $m$ 张成。它的末项为一，线上整点全是 $m$ 的整数倍。这样，切向闭路读数组为 $\mathbb Z^{14}\oplus\mathbb Z/4$，所述旋量读数组为 $\mathbb Z^{14}\oplus\mathbb Z/8$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7419499070)

<a id="mirror-arc-qomega-octarcon-all-corner-depths"></a>

延续[嵌套角胞的切向输运](#mirror-arc-qomega-octarcon-three-loop-readout)，保留原球面的度规。对每个正整数 $x$，角胞 $(1,0,0),(x,1,0),(x,0,1)$ 的相位为 $z_x=(2x\sqrt{x^2+1}+i)/(2x^2+1)$。任取有限多个不同的 $x$，它们的相位在模单位根意义下乘法独立。沿连续的 $000$ 帧，§30.10 给出的深度是 $x=3j$；因此只取素数帧 $j=p\le X$ 时，生成群的自由秩恰为 $\pi(X)$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 使这个计数具有平滑估计 $\operatorname{Li}(X)+O(\sqrt X\log X)$。

令 $d$ 为 $x^2+1$ 的平方自由部分。在同一个 $d$ 内，负 Pell 方程的正解 $x+y\sqrt d$ 是 $\mathbb Z[\sqrt d]$ 中最小的大于一的单位 $\alpha=a+b\sqrt d$ 的正奇数次幂。正单位离散，除以最小单位的幂即得此分类。置 $h=2a^2+1$，$\rho=\alpha^2=h+\sqrt{h^2-1}$，奇指数 $n$ 对应的相位分母为 $D_n=T_n(h)=(\rho^n+\rho^{-n})/2$。每个正奇数 $n$ 都有素因子首次出现在 $D_n$。在 $n=1$ 时任选 $h$ 的素因子。对 $n>1$ 取 $C_n=\prod_{j\mid n}D_j^{\mu(n/j)}$。若奇素数 $\ell$ 首现于 $D_f$，剩余域中 $\rho^{2f}=-1$ 的最小正指数为 $f$，所以被整除的奇下标恰为 $f$ 的奇数倍。由 $T_{uv}=T_u\circ T_v$ 以及奇素数 $s$ 时 $T_s(Y)=\pm sY+O(Y^3)$ 的整数系数展开，得到 $v_\ell(D_{ft})=v_\ell(D_f)+v_\ell(t)$。莫比乌斯消去表明旧素因子只会在 $n/f$ 是 $\ell$ 的正次幂时贡献一次。若没有新素因子，便有 $C_n\le n$。但 $\log C_n\ge\varphi(n)\log\rho-1/(\rho^2-1)>\log n$，其中奇数 $n$ 有 $\varphi(n)\ge\sqrt n$，而 $\rho\ge3+\sqrt8$。

在 $\mathbb Q(\sqrt{-d})$ 中取 $y\sqrt{-d}\equiv x\bmod\ell$ 的分裂素理想。在这个位置，$z_x^2$ 的分子模 $\ell$ 余 $-4$，赋值是 $-2v_\ell(D_n)$，同域较早各层的相位平方都是单位。对一个有限关系，先用相对范数消去其他二次域的相位，再由每个域中最大的下标倒推，即可逐个确定有向绕数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7420213618)

<a id="mirror-arc-qomega-octarcon-prime-subsum"></a>

在[保留球面度规的素数帧](#mirror-arc-qomega-octarcon-all-corner-depths)上，让每个素数位置 $p$ 至多正向绕一次，单次切向角为 $a_p=\arcsin(1/(18p^2+1))$ 弧度。每个有限二元记录给出不同的精确相位。所有有限读数的闭包却恰好是四个不相交的闭区间。令 $S=\sum_{p\ge5}a_p$，四个区间为 $b_2a_2+b_3a_3+[0,S]$，其中 $b_2,b_3\in\{0,1\}$。总展度不足一弧度，取模一整圈不改变这些区间。

由反正弦导数得 $1/(18p^2+1)\le a_p<1/(18p^2)$。对 $p>25$，两次使用[名倉的素数区间定理](https://doi.org/10.3792/pja/1195570997)，后面两个素数分别小于 $6p/5$、$(6/5)^2p$。它们的角度之和大于 $[(5/6)^2+(5/6)^4]/(19p^2)>1/(18p^2)$。对 $5$ 至 $23$ 的七个素数，累加后面不超过 $200$ 的素数角度下界也得到尾和严格大于当前项。因此从 $5$ 开始，每次选取零或一，都能把尚待表示的角度保持在零与剩余尾和之间；逐项选择可逼近 $[0,S]$ 中任一点。对 $p=2,3$，把 $200$ 以上的素数改用全整数积分上界 $1/(18\cdot200)$，可核验当前角超过整个尾和的间距分别大于 $0.00222$ 和 $0.000835$ 弧度。因而这两次决定具有统一的读数余量。从 $5$ 开始，即使给定所有前面的决定，当前位相反的有限记录也能给出任意接近的读数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7420534418)

<a id="mirror-arc-qomega-octarcon-prime-endpoint-law"></a>

[四个素数帧区间](#mirror-arc-qomega-octarcon-prime-subsum)给出全部可能的终点。`MODEL` 额外约定每个素数帧以独立公平位 $B_p$ 决定是否绕行。固定最初两位，令 $S=\sum_{p\ge5}a_pB_p$，其中 $a_p=\arcsin(1/(18p^2+1))$ 以弧度计。`ARGUED` 区间内部处处有严格正的光滑密度。接近任一端点到距离 $\epsilon$ 以内的条件概率具有渐近式
$$-\log\Pr(S\le\epsilon)\sim\frac{\pi\eta(1/2)^2}{72\,\epsilon\log^2(1/\epsilon)},\qquad
\eta(s)=\sum_{k\ge1}(-1)^{k-1}k^{-s}.$$
此处算一个指定端点，另一端由反转各位得到。写 $X=\sqrt{t/18}$、$F(t)=-\log\mathbb E e^{-tS}$。素数定理将素数求和化为积分，$F,tF',-t^2F''$ 分别渐近于 $X/\log X$ 乘以 $I,I/2,I/4$，其中 $I=\int_0^\infty u^{-1/2}/(1+e^u)\,du=\sqrt\pi\,\eta(1/2)$。取 $F'(t)=\epsilon$ 得指数上界；取 $F'(t)=(1-\delta)\epsilon$，倾斜分布下的相对方差趋零，区间 $[(1-2\delta)\epsilon,\epsilon]$ 的倾斜概率趋于一。换回原分布再令 $\delta\downarrow0$ 即得匹配下界。

特征函数的模为 $\prod_p|\cos(ta_p/2)|$。在 $[\sqrt{|t|/18},2\sqrt{|t|/18}]$ 内有充分多远离一的因子，由傅里叶反演可得光滑密度。将足够靠后的素数按出现序号的奇偶分成两组，各组仍满足同样的衰减估计，且其子和支撑为区间。两组密度的正集分别在开支撑中稠密且开，平移反射后取交可得卷积在和区间内部严格为正。依次添回遗漏的有限项，由此前的严格重叠结论保持内部正性。

固定截断时，读数仍是离散的。`CERT` 取 $5\le p\le139$ 的 $32$ 位，阈值为 $10^{-5}$ 弧度时，恰好 $56$ 个等概率历史满足 $S_{139}\le10^{-5}$。若截断 $P$ 随精度增加，由尾角 $\sum_{p>P}a_p\sim1/(18P\log P)$，只要 $P/X_\epsilon\to\infty$、$X_\epsilon\log X_\epsilon\sim I/(36\epsilon)$，相同的对数渐近式也适用于截断实验。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421035255)

<a id="mirror-arc-qomega-lag-one-prime-protocol"></a>

[素数帧角度](#mirror-arc-qomega-octarcon-prime-subsum)也可以让两个观察者用同一组绕行位来比较路径。`MODEL` 令 $p_i$ 从 $2$ 起按素数递增，记 $A_i=a_{p_i}$。第一条路在 $p_i$ 绕行时，第二条路在下一个实际素数地址 $p_{i+1}$ 绕行，故每个已选位的净读数为 $w_i=A_i-A_{i+1}$。`ARGUED` 余下尾角望远镜求和为 $A_{i+1}$。从 $11$ 起总有 $A_i<2A_{i+1}$，小素数逐个验证，$p_i>25$ 时用 Nagura 的 $p_{i+1}<6p_i/5$。因此从 $11$ 起的子和闭包是 $[0,A]$，$A=a_{11}$。令 $u=a_5-a_7,\ v=a_7-a_{11}$，则 $A<v<u<v+A$。加入 $5,7$ 两位，闭包变为 $[0,A]$、$[v,u+A]$、$[u+v,u+v+A]$，分别对应两位中有零个、一个、两个绕行。中段的 $[u,v+A]$ 同时允许两种次序。$2,3$ 两位分别有正间隙 $a_2-2a_3$、$a_3-2a_5$，故四种平移给出恰好十二个互不相接的区间。最小间隙为 $g=a_7-2a_{11}$，在 $0.00021464$ 至 $0.00021466$ 弧度之间。

暂时失步也能定量检验。假定仅在连续的有限位置 $L,\ldots,R$ 上，第二条路从标称地址 $i+1$ 再落后一格至 $i+2$，或赶回 $i$，其后恢复标称配准。前一种偏差的最大值为 $A_{L+1}-A_{R+2}$，后一种偏差的最小值为 $-(A_L-A_{R+1})$，都由故障段全绕行达到。若故障从素数 $13$ 或更晚开始，每个尾项仍非负，每类读数下端不降，上端至多增加 $a_{17}$。因此十二类之间仍至少相隔 $g-a_{17}>0.00002245$ 弧度。起点 $13$ 是锐的。若在 $11,13,17$ 额外落后一格并始终绕行，$5,7$ 均不绕行的读数闭包包含 $[a_{11}+a_{13}-a_{23}-a_{19},a_{11}+a_{13}-a_{23}]$。另一类正常读数的左端 $v$ 严格落在这里。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421816235)

<a id="mirror-arc-qomega-octarcon-finite-radius-rh"></a>

在[四个素数帧读数区间](#mirror-arc-qomega-octarcon-prime-subsum)中的一个区间里，固定 $2,3$ 两处选择。令 $a(t)=\arcsin(1/(18t^2+1))$。对截止 $X\ge47$，记 $P$ 为不超过 $X$ 的最大素数。有限读数在其自身跨度内的最大相邻间隔恰为 $a(P)$。从最小角开始逆序加入每个角 $w$，读数集及其平移各有一个从最小值到最大值的闭区间。若这两个区间分离，中间间隔是 $w$ 减去原跨度。若这两个区间相交，已有最大间隔足以上界所有新间隔。对相邻素数 $11\le p<q$ 有 $a(p)<2a(q)$（大于 $25$ 用素数区间定理，其余直接算），所以 $a(p)-\sum_{p<q\le X}a(q)$ 随这些素数递增；在 $5,7$ 处仅取到 $47$ 的尾和已超过当前角。所选区间的起点 $B=b_2a(2)+b_3a(3)$ 和 $B+a(P)$ 取得最大间隔。取 $P=47$，单区间的 $8192$ 个读数给出约 $2.51490\times10^{-5}$ 弧度的最大间隔。

若只知道至 $X$ 的记录，要预测仍可继续绕行的终端相位，最坏误差的最小值恰为 $U(X)=\frac12\sum_{p>X}a(p)$。把它加到已知角上就可达到此界；尾部全不绕与尽可能多绕从两端给出下界。素数定理给出 $U(X)\sim1/(36X\log X)$。令 $M(X)=\frac12\int_X^\infty a(t)\,dt/\log t$，$E=\pi-\operatorname{Li}$，$R=2(U-M)$。Stieltjes 分部求和给出 $R(X)=-a(X)E(X)-\int_X^\infty a'(t)E(t)\,dt$。反向由 $dR=-a\,dE$，对固定 $b>1$ 得 $E(X)-E(b)=-R(X)/a(X)+R(b)/a(b)+\int_b^X R(t)(1/a)'(t)\,dt$。因 $a(t)\asymp t^{-2}$、$|a'(t)|\asymp t^{-3}$，大截止上的统一误差界 $U-M=O(X^{-3/2}\log X)$ 与 $E=O(\sqrt X\log X)$ 等价。此处使用书中[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 的素数计数判据。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421007686)

<a id="mirror-arc-qomega-octarcon-registered-graph"></a>

在[原度规的独立角胞相位](#mirror-arc-qomega-octarcon-all-corner-depths)上，选有限个地址作顶点。每条有向边 $e:u\to v$ 表示一次配对观测，贡献相位比 $z_u/z_v$，使用次数 $k_e$ 是 $0$ 到正整数 $m_e$ 之间的整数。终点积中 $z_u$ 的指数等于该地址的出流减入流。各地址相位乘法独立，所以两份记录给出同一精确读数当且仅当它们在每个地址的净流量相同。直接比较 $u,w$ 与先比较 $u,v$、再比较 $v,w$ 正好相等。在只有这三条边且各可用一次的三角形中，八种选择产生七种终点读数。

所有不同读数的数目是 $\sum_F\prod_{e\in F}m_e$，其中 $F$ 遍历底层无向多重图的所有森林，允许孤立顶点；自环及成对的平行边均不能同属森林。删去一条非自环边 $e:u\to v$，把删除后可达的流量按合并 $u,v$ 后的值分组。每组的 $u$ 坐标连续取遍一个整数区间：将两份记录的差按实际可改变的方向分解为连接 $u,v$ 的单位路径和环；逐条改变这些路径即可得到中间的每个值，且各边仍在容量范围内。加回 $e$ 使每组恰增加 $m_e$ 个值。收缩时删去 $e$，保留其余各边的身份与容量，即使出现新的自环或平行边。合并顶点后的净流量恰好是收缩图的可达净流量，因为剩余边的同一组次数在两图中逐项对应。于是计数满足删除和收缩递推 $N(G)=N(G-e)+m_eN(G/e)$，自环不起作用。上面的森林和具有同一递推和无边初值 $1$。

在知道输入历史和终端读数之前固定一组被监测的边，若要从这些边的实际次数及终点读数恢复整个边次数向量，至少要监测 $|E|-|V|+c$ 条边，$c$ 是连通分量数。沿一个未监测的无向环绕行一次，按每条边的固定方向取带符号环流，其正负部分是净流量相同的两份合法二元记录。此法也涵盖自环和平行边围成的二边环；未监测边若构成生成森林，则从叶子递推即可恢复。由此下界能达到。四个地址两两比较、各可用一次时，$64$ 份比较记录给出 $38$ 种终点相位，另记三条合适边的次数就能恢复整份记录。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7421819622)

<a id="mirror-arc-qomega-octarcon-four-state-path-memory"></a>

在[地址配对实验](#mirror-arc-qomega-octarcon-registered-graph)中，取四个地址 $0,1,2,3$，每一对至多比较一次。三条边从 $0$ 指向其余顶点，外侧三边定向为 $1\to2\to3\to1$。每份历史记录这六条边各用过没有。终点相位给出各顶点的净流量。独立枚举得到，$38$ 种相位中有 $24$ 种各对应一份记录，$8$ 种各对应两份，$6$ 种各对应四份。例如取直边 $0\to3$、取直边再加外三角的完整一圈、走 $0\to2\to3$、走 $0\to1\to2\to3$ 这四份记录给出同一读数。所以要逐次无误恢复历史，除终端相位之外，至少还需四种可分辨的记忆状态。若 $64$ 份记录等概率，给定终端相位后剩余的条件熵平均为一比特。

取循环四态指针，从零出发。每使用一条定向的外边，指针前进一步；三条辐边不拨动指针。同相位的两份不同记录相减，得到各边系数为 $-1,0,1$ 的非零环流。非零支撑上各顶点度数为偶数，而原图每个顶点的度数仅为三，故支撑只能是一个三角形或一个四边形。经过中心的三角形、外三角形、四边形分别使两指针读数相差 $\pm1,\pm3,\pm2$，模四均非零。这样一个预先设定的指针便达到最小值。

两个常规比特允许进位，足以实现模四指针。若每条边只许触发固定的两位异或掩码，则三维二元循环空间映到两位，必有非零核。核中的无向环定向后，把正、负部分各作一份合法历史，它们的净流量和异或读数都相同。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7422769196)

<a id="mirror-arc-qomega-octarcon-noisy-four-state"></a>

**MODEL · 四态观察者能容忍多大的读数误差？** 在[四地址比较](#mirror-arc-qomega-octarcon-four-state-path-memory)中选取素数帧 $p=2,3,5,7$，依次标为 $0,1,2,3$。各帧继承的角为 $a_p=\arcsin(1/(18p^2+1))$。把六位历史按有向边 $01,02,03,12,23,31$ 排列，使用一条边就累加起点帧角减终点帧角。设四态指针可准确读取，终点角的加性误差至多为 $\epsilon$ 弧度。怎样让全部 $64$ 条历史都能辨认？

将 $64$ 个真角从小到大排列，保留重数。同一指针读数下能保证的最小角间距，至多等于连续五项的最小跨度 $D$，因为其中至少两项共用一种读数。按排序循环标记 $0,1,2,3$ 即可达到此上界。在这四帧上，区间运算给出 $D=a_5-a_7\approx0.00108479364$ 弧度。例如五条历史 $010001,100101,001001,010011,100000$ 落在这样宽的区间内，所有真角的总跨度小于半圈。观察者还能在沿途达到上界。指针从零出发，每使用一条边就按上述边序加上相应权重 $(0,1,0,2,0,1)$，模四计数。穷举 $4^6$ 个加性方案，其中 $128$ 个能在精确读数下区分全部历史，$36$ 个达到 $D$。因此 $\epsilon<D/2\approx0.00054239682$ 弧度时可保证恢复每一条历史；等号处两个真角可读成同一中点。原来的外圈计数器也能区分精确读数，但最小间距只有约 $0.00027137139$ 弧度。这里的误差界取决于选定的四帧、读数及指针更新规则。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7423887814)

<a id="mirror-arc-qomega-octarcon-joint-calibration"></a>

**MODEL · 四帧的校准也有误差时，数步还管用吗？** 沿用[四地址的角度实验](#mirror-arc-qomega-octarcon-noisy-four-state)。在一次实验内，每帧角度有一个固定的未知偏差，四项各在 $[-\beta,\beta]$ 内任取。终点另有 $[-\epsilon,\epsilon]$ 的读数误差。解码者只知标称角及两个误差界，指针只记录所走的边。对一条历史 $h$，记各点出边数减入边数为 $d_h$。它能给出的终点读数恰好构成以 $d_h\cdot a$ 为中心、半径为 $\epsilon+\beta\lVert d_h\rVert_1$ 的区间（角度在同一张展开图内读出）。四帧共有的漂移因 $\sum_i d_{h,i}=0$ 完全抵消。

令 $D=a_5-a_7$，下标指素数帧。精确恢复全部历史的充要条件为 $2\epsilon+10\beta<D$。条件成立时，只需每走一条边就把指针加一，模四计数。对步数模四相同的任意两条不同历史，逐对核验给出真角间距至少为 $D\max\{1,(\lVert d_h\rVert_1+\lVert d_k\rVert_1)/10\}$，足以分开两个读数区间。反向看，四条历史 $011001,101101,110000,110111$ 的散度同为 $(2,-1,-1,0)$，第五条 $110101$ 的散度为 $(2,-1,-2,1)$。两中心相距 $D$，两类区间半径分别为 $\epsilon+4\beta$ 和 $\epsilon+6\beta$。二者之和达到 $D$ 时，同一角读数可对应这五条历史，任意四个指针标签都必有重复。这也说明了系数 $10$ 来自哪两条误差界。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7423992057)

<a id="mirror-arc-qomega-octarcon-crowded-frames"></a>

**MODEL · 哪些路径历史会在一阶线性校准中消失？** 在[四地址比较实验](#mirror-arc-qomega-octarcon-noisy-four-state)中取继承角点深度 $3(X+jt)$，其中 $j=0,1,2,3$，$t$ 是固定正整数。记 $a(x)=\arcsin(1/(18x^2+1))$。六位历史的边序仍为 $01,02,03,12,23,31$。对充分大的整数 $X$，任何四标签观察者能保证的最大同标签角间距恰好等于
$$D_X=a(X+t)-2a(X+2t)+a(X+3t)\sim\frac{t^2}{3X^4}.$$
每用一条边把指针加一，模四计数，就能达到这个上界。若将 $a$ 换成任意仿射函数，五条不同历史会给出同一真角，即使终点读数精确，四个标签也不足以恢复历史。

如何看出首先起作用的是二阶差分？记 $d_j$ 为地址 $j$ 上出边数减入边数，置 $m_k=(-1)^k\sum_j d_j j^k$。零阶矩恒为零，前三个矩连同零阶矩能唯一确定四个散度。由于 $(-1)^k a^{(k)}(X)\sim(k+1)!/(18X^{k+2})$，两个角及任意两个有向角差的最终大小顺序，由前三矩中第一个不同的数决定。按矩排序，五条历史 $001001,010011,100000,100111,010101$ 一阶矩相同，两端的矩差为 $(0,2,-12)$。其跨度为 $D_X$，故四标签必有两个相遇。逐对检查又给出，同一步数模四的不同历史都至少相隔 $D_X$；只走边 $23$ 与只走边 $12$ 就取到等号。这里的渐近式适用于固定步长的整数深度。在素数帧 $251,257,263,269$ 上也可直接算出该间距，约为 $2.51035\times10^{-9}$ 弧度。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424172924)
