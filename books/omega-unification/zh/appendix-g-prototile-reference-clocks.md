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

<a id="mirror-arc-qomega-shared-zero-native-menu"></a>

`MODEL` 把[共用纵坐标的相位实验](#mirror-arc-qomega-native-third-fringe)施于全部 $640$ 个有符号作用相同的有序拼接 $(a,b;c)$。每个非平凡地址配一个二元可控相位，各并行用一次。标签 $1$ 的相位恒为零，可先消去。`ARGUED` 在高度极限下，共用纵坐标保留且仅保留子集地址乘积相同的槽间相干；三处各自独立重抽时只保留对角。记同一子集乘积的最大重数为 $r$。允许辅助参照与联合读出，等先验的最优辨别率为 $1-1/(2r)$：在重数 $h\le r$ 的块上，$r$ 倍完全去相干通道减去恒等通道的逐项乘子矩阵为 $rI_h-J_h\succeq0$，故独立通道至少含 $1/r$ 的共用通道权重；最大块上的等幅态取等，$r=1$ 时两通道相同。

`CERT` 精确枚举给出 $568$ 个 $r=1$、$72$ 个 $r=2$。后者中 $63$ 个有两个相同的非平凡子地址，余下 $9$ 个满足 $ab=c$，须合读三路。`ARGUED` 对 $568$ 个极限下相同的实验，有限高度仍有区别。令 $H=T/(2\pi N(T))$。附录 C.1 给出的 Landau 项使其中 $54$ 个最优单次辨别优势为 $\Theta(H)$，例如 $(2,385;110)$ 的比为 $1/7$；另有 $36$ 个为 $\Theta(H^2)$，例如 $(2,231;11)$ 中独立抽取的素数读数 $2,11$ 给出两个一阶项的乘积。余下 $478$ 个的优势上界为 $O(\log^2(3T)/N(T))$，其中只有一个有效地址的例子恒为零。这些阶数针对固定门菜单、固定查询次数及三路独立重抽的对照。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413387250)

<a id="mirror-arc-qomega-native-three-phase-entanglement"></a>

`MODEL` 给[三路读数实验](#mirror-arc-qomega-native-third-fringe)的每个地址配一个可控相位操作 $\operatorname{diag}(1,e^{i\theta})$，在八槽寄存器中并行各用一次。这是在原生门的素数地址上加设的观测协议。`ARGUED` 三路共用高度时，槽 $x=(x_1,x_2,x_3)$ 的相位为 $(x_1+x_3)A+(x_2+x_3)B$。`CERT` 八槽中只有 $a=110,b=001$ 这一对不同的槽给出相同的两个整数系数。`ARGUED` 至少一路独立重抽后，不同槽的系数向量全部可分。由上述高度等分布，两种极限平均通道之差只保留矩阵的 $ab,ba$ 两块。

`MODEL` 取等先验，允许辅助寄存器和联合读出。`ARGUED` 写 $p_x=\operatorname{Tr}\rho_{xx}$，两种输出之差的迹范数为 $2\|\rho_{ab}\|_1\le2\sqrt{p_ap_b}$，该界由输入纯化及迹范数对偶性得到。把三个相位查询的输入量子比特分作 $k$ 组，允许的输入为各组乘积态的凸混合，每组内可纠缠并携带私有参照。对每个乘积态，各组的互补子串使该几何平均逐组至多 $1/2$。凸性把迹范数上界延伸到混合态，每组对两条互补子串作等幅叠加即可取等。于是同一高度与重抽高度的最优成功率为 $1/2+2^{-k-1}$。三组分别制备时为 $9/16$，一对联合制备时为 $5/8$，三路联合制备时为 $3/4$。最后一种制备在槽 $110,001$ 上的齐次整数坐标为 $(1,1)$，其余为零，共用高度在每个纵坐标上都精确保存它们的相对相位。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413264731)

<a id="mirror-arc-qomega-native-loop-reference"></a>

三条有序闭路 $(14,65,33),(21,26,55),(35,39,22)$ 的地址积都是 $30030$，左右旋子各自的有序乘积均为 $+1$。故对所有输入，终点与同一纵坐标的累计相位相同。三路等先验，在第一原生脉冲后读出。去掉共同右旋子与第一路的左旋子后，三个输出可写为 $gq$，其中 $g\in\{1,I,J\}$，$I,J$ 是相互垂直的单位虚四元数。已知单位输入 $q$ 时，三种输出正交。未知 $q$ 时，单份输出的最坏输入成功率为 $1/3$；用 $24$ 个 Hurwitz 单位元均匀取输入，三种平均密度矩阵均为 $\mathbf1_4/4$。

若另备一份相同的 $q$ 作观察者参照，最优最坏输入成功率升至 $7/12$。在两份寄存器上测量由矩阵 $L_pR_b/2$ 展平得到的正交归一基，其中 $L,R$ 表示左、右乘法，$p\in\{1,I,J,IJ\}$，$b\in\{1,i,j,k\}$。对于每个 $q$，$b=1$ 的概率为 $1/4$，此时 $p=g$。其余情况下 $p\ne g$，每个这样的 $p$ 的总概率均为 $1/4$。在相容的路线中均匀猜测，成功率为 $1/4+(1/2+1/2+1/3)/4$。最优性可由上述 $24$ 态平均验证：三种平均态在同一测量基中对角化，$b\ne1,\ p\ne g$ 的每格概率为 $1/12$，逐格取最大似然即得同一上界。若要求每次给出的路名绝对正确并允许弃答，最优可报出路名的概率为 $1/4$。两寄存器的联合测量可以扰动后续轨道。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7412461914)

## 圆弧的有理等分

<a id="mirror-arc-qomega-quarter-rational-divisions"></a>

**哪些正交有理端点之间能做等时二分或三分？** `ARGUED` 给定互相正交的有理向量 $x,y$，沿实圆度量中连接其所选正提升的最短四分之一圈弧，匀速行走。设 $D=(y^\top y)/(x^\top x)$。若将它等分成 $n$ 段，首个分点与初态的保真度为 $\cos^2(\pi/(2n))$。若首个分点也是有理射线，它与有理起点的保真度必为有理数，此时 $2\cos(\pi/n)=4\cos^2(\pi/(2n))-2$ 有理。它又是单位根与其逆的和，必为代数整数。$n\ge4$ 时此数严格介于 $1$ 和 $2$ 之间，故等时分点无法全部有理。

二等分要求 $D$ 为有理数的平方，三等分要求 $D=3s^2$，其中 $s>0$ 有理。因为任意内部射线可写为 $x+t y$，其角度 $\theta$ 满足 $t=\tan\theta/\sqrt D$。在三等分情形两个分点依次取 $t=1/(3s),1/s$。两条件均与端点有理代表的缩放无关，同一对端点至多允许其中一种。令 $K$ 为左乘 $\mathbf i+\mathbf j+\mathbf k$，则 $K^2=-3I$，$A=3I+K$ 满足 $A^2=6(I+K),\ A^3=24K$。从 $1$ 出发，依次经过 $[3:1:1:1]$、[《量子几何》历史版本 §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L240) 中的全阳卦旋子 $(+++)$ $[1:1:1:1]$，抵达 $[0:1:1:1]$，每小段保真度都为 $3/4$。两个小段合起来的射影作用是左乘 $u_{+++}=(1+\mathbf i+\mathbf j+\mathbf k)/2$，可由[双侧原生门](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-second-cut)的指令串实现。单个小段的归一化旋转给出 $3/4$，而有理保范原生指令与有理输入的保真度必为有理数的平方。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408230195)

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

<a id="mirror-arc-qomega-rational-throat-nonattainment"></a>

`MODEL` 另一个有限帧的例子来自[《量子几何》§39.11](https://github.com/the-omega-institute/trureturing-books/blob/03e01e63d49d9c258fb7c53342ff51c737c1ed70/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)的八槽寄存器。采用如下穿喉模型：把非对角元乘 $c=2/3$，再将所得矩阵 $\sigma$ 更新为 $\sigma^2/\operatorname{Tr}(\sigma^2)$。用 $J$ 表示八阶全一矩阵。从等幅态出发，帧始终为 $((1-x)I+xJ)/8$，其中 $x_0=1$。每一拍都使用同一组 $8\times8=64$ 个矩阵位置。

`ARGUED` 由 $J^2=8J$，每拍给出 $x_{n+1}=f(x_n)=(12x_n+24x_n^2)/(9+28x_n^2)$，首拍为 $36/37$。正不动点 $u=(6+\sqrt{57})/14$ 无理。对 $u<x\le1$ 有 $u<f(x)<x$。因 $u>24/25$，在 $[u,1]$ 上对导数 $(4/3)(1-2x/3)(1+14x/3)/(1+28x^2/9)^2$ 逐因子取界得 $0<f'(x)\le1062500/5841889<1/5$。

`ARGUED` 于是 $0<x_n-u\le(1-u)5^{-n}$。任一既约 $p/q\in[0,1]$ 满足 $|28p^2-24pq-3q^2|\ge1$。将二次式按 $u$ 分解，利用 $0<28(p/q+u)-24<32$，得 $|p/q-u|>1/(32q^2)$。因此精确保存第 $n$ 拍的 $x_n$ 需要既约分母 $q_n>\sqrt{5^n/[32(1-u)]}$。这个模型每拍使用同一组 $64$ 个胞，误差逐拍收缩，精确分母所需的位数至少线性增长。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7412696532)

<a id="mirror-arc-qomega-klein64-readout-cost"></a>

`ARGUED` 在[有理穿喉轨道](#mirror-arc-qomega-rational-throat-nonattainment)上，令 $d_n=x_n-x_{n+1}$。只读一次 $x$、绝对误差至多 $2^{-B}$ 时，相邻两拍可保证区分的充要条件为 $2^{1-B}<d_n$。`CERT` 对 $n=0,1,4,10,20,40$，最少位数依次为 $7,9,17,32,58,109$。`ARGUED` 在正不动点 $u$ 有 $\lambda=f'(u)=(13-\sqrt{57})/32$。因 $\sum_n(x_n-u)<\infty$，泰勒展开给出 $(x_{n+1}-u)/(\lambda(x_n-u))=1+O(x_n-u)$，这些正比值的乘积收敛至正数。故 $d_n\sim C\lambda^n$，其中 $C>0$，每前进一拍，辨别所需的位数平均增加约 $2.554$ 位。

`ARGUED` 对密度态 $\rho_n=((1-x_n)I+x_nJ)/8$，在八个计算基槽的单次测量中每槽始终等概率。用实 Walsh 基测量，等幅射线的概率为 $(1+7x_n)/8$，其余七个结果等概率。态在同一基中对角化，故对独立制备的多份输入，只数等幅射线的击中次数就保留了最优判别所需的信息。两种时刻等先验时，要将错误率压在固定的 $0<\varepsilon<1/2$ 以下，最优份数为 $\Theta(d_n^{-2})$：两种伯努利均值之差为 $7d_n/8$，阈值检验给出上界；单份平方根亲和度为 $1-O(d_n^2)$，多份亲和度相乘给出下界。`CERT` 令 $Q_{17}$ 表示四舍五入到最近的 $17$ 位二进制小数。若反馈更新 $r_0=1,\ r_{n+1}=Q_{17}(f(r_n))$，第五拍到达不动值 $126858/2^{17}$。若轨道按精确的 $x_{n+1}=f(x_n)$ 演化，只把显示值取为 $Q_{17}(x_n)$，第五、六拍也显示这个数，第七拍起显示 $126857/2^{17}$；精确状态仍逐拍变化。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413184819)

<a id="mirror-arc-qomega-klein64-exact-denominator"></a>

`ARGUED` [八槽穿喉递推](#mirror-arc-qomega-rational-throat-nonattainment)给出的第 $n$ 拍帧有 $64$ 个固定矩阵位置，而精确寄存器的位数还可单独算出。记 $x_n=p/q$ 为既约分数。下一拍的分子分母在约分前分别为 $P=12p(q+2p)$ 与 $Q=9q^2+28p^2$。从 $x_1=36/37$ 起，$p$ 偶、$q$ 奇，故 $Q$ 奇。若异于 $2,3$ 的公共素因子整除 $p$，则由 $Q$ 知它也整除 $q$；若它整除 $q+2p$，代入 $Q$ 得 $64p^2$，仍矛盾。若 $3\nmid p$，则 $3\nmid Q$；若 $p=3s$，则 $Q/9=q^2+28s^2$ 模 $3$ 为 $1$ 或 $2$，且 $9\mid P$。因此公因数恰为 $1$ 或 $9$，约分保持上述奇偶性。

`ARGUED` 由于 $24/25<x_n\le1$，既约分母满足 $3q_n^2<q_{n+1}\le37q_n^2$（$n\ge1$）。取二进制对数并迭代，得到分母位数为 $\Theta(2^n)$。`CERT` 前七拍分母需 $6,13,27,59,120,244,490$ 位。`ARGUED` 同一序列到实不动点的误差逐拍几何收缩，但要把每一拍作为准确有理数保存，位数支出按指数增长。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7412696532)
