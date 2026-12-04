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

## 圆弧的有理等分

<a id="mirror-arc-qomega-quarter-rational-divisions"></a>

**哪些正交有理端点之间能做等时二分或三分？** `ARGUED` 给定互相正交的有理向量 $x,y$，沿实圆度量中连接其所选正提升的最短四分之一圈弧，匀速行走。设 $D=(y^\top y)/(x^\top x)$。若将它等分成 $n$ 段，首个分点与初态的保真度为 $\cos^2(\pi/(2n))$。若首个分点也是有理射线，它与有理起点的保真度必为有理数，此时 $2\cos(\pi/n)=4\cos^2(\pi/(2n))-2$ 有理。它又是单位根与其逆的和，必为代数整数。$n\ge4$ 时此数严格介于 $1$ 和 $2$ 之间，故等时分点无法全部有理。

二等分要求 $D$ 为有理数的平方，三等分要求 $D=3s^2$，其中 $s>0$ 有理。因为任意内部射线可写为 $x+t y$，其角度 $\theta$ 满足 $t=\tan\theta/\sqrt D$。在三等分情形两个分点依次取 $t=1/(3s),1/s$。两条件均与端点有理代表的缩放无关，同一对端点至多允许其中一种。令 $K$ 为左乘 $\mathbf i+\mathbf j+\mathbf k$，则 $K^2=-3I$，$A=3I+K$ 满足 $A^2=6(I+K),\ A^3=24K$。从 $1$ 出发，依次经过 $[3:1:1:1]$、[《量子几何》历史版本 §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L240) 中的全阳卦旋子 $(+++)$ $[1:1:1:1]$，抵达 $[0:1:1:1]$，每小段保真度都为 $3/4$。两个小段合起来的射影作用是左乘 $u_{+++}=(1+\mathbf i+\mathbf j+\mathbf k)/2$，可由[双侧原生门](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-second-cut)的指令串实现。单个小段的归一化旋转给出 $3/4$，而有理保范原生指令与有理输入的保真度必为有理数的平方。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408230195)
