# 参照标架、记忆与有理时钟

[有序八分原胞实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-ordered-octant-chirality)制备三个方向。选择的参照态决定哪些取向测量可以区分它们。

## 镜像读数与参照态

<a id="mirror-arc-qomega-half-probe-stability"></a>

**若探针只读到有限精度，能否约束没测过的方向？** `MODEL` 沿用[半保真度分类](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-uniform-half-gate)的坐标轴及各对坐标的斜率 $1,-1,2$。对 $n$ 维实方阵 $A$，测量 $r(x)=2(x^\top Ax)^2/\|x\|^4-\|Ax\|^2/\|x\|^2$。设各探针的 $|r|$ 都不超过 $\varepsilon$，则任一非零实输入满足 $|r(x)|\le c_n\varepsilon$，其中 $c_n=(11n^2+59n-46)/2$。这个绝对残差同时使用重叠和输出能量。

`ARGUED` 在坐标平面置 $a=A_{ii}, b=A_{jj}, s=(A_{ij}+A_{ji})/2$。展开五个读数可得 $|(a-b)^2-4s^2|\le4\varepsilon$、$|8(a-b)s|\le20\varepsilon$。于是 $(a-b)^2+4s^2\le\sqrt{116}\,\varepsilon$。取对角元极值的中点 $\lambda$ 并置 $E=(A+A^\top)/2-\lambda I$。其各元的绝对值至多为 $\sqrt{11\varepsilon}/2$。对单位 $x$ 写 $r(x)=2(x^\top Ex)^2+x^\top Hx$。由坐标轴和两轴之和可界住 $|H_{ii}|\le13\varepsilon/2,\ |H_{ij}|\le59\varepsilon/2\ (i\ne j)$；行和界给出上式。偶数维 $n\ge4$ 有可逆有理矩阵使全方向与探针的最大残差之比恰为 $n^2/16$，故此组探针维数损失的阶确为二次。八态例中一个未测方向的残差可达最大已测残差的四倍。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410285325)

<a id="mirror-arc-qomega-uncertain-second-fourth"></a>

**同一个门连续走两次或四次，探针误差怎样进入回返读数？** 取前述三斜率探针的最大残差 $\varepsilon$，固定实方阵 $A$，维数为 $n\ge2$。记 $g=\|A\|_2$、$\sigma=\sigma_{\min}(A)>0$ 和 $c_n=(11n^2+59n-46)/2$。对任意非零输入 $x$，两次不中断作用后的回返保真度满足 $\kappa(x,A^2x)\le(c_n\varepsilon/\sigma^2)^2$。在维数固定、最大增益有上界且最小增益有正下界时，四次作用后的回返损失 $1-\kappa(x,A^4x)$ 至多为 $O(\varepsilon)$。这里每一步保留同一标架，中间没有测量或重抽门。

`ARGUED` 令 $\lambda$ 为最大与最小对角项的中点，$E=(A+A^\top)/2-\lambda I$，$B=A-2\lambda I$，$H=2\lambda^2I-B^\top B$，$H'=2\lambda^2I-BB^\top$。展开即得 $\operatorname{sym}(A^2)=2E^2+(H+H')/2$。两个 $H$ 的谱相同，前节估计给出 $\|\operatorname{sym}(A^2)\|_2\le c_n\varepsilon$。四次时，$\|A^4+4\lambda^4 I\|_2=O(\sqrt{\varepsilon})$，投到 $x^\perp$ 后取平方即得回返损失界。四维有理例族能分别达到二次误差和一次误差的阶数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410327778)

## 时钟与退相干

<a id="mirror-arc-qomega-octarcon64-memory-crossing"></a>

**同一个八分弧元，两拍以后，回到起始槽的概率相同就足以认定路径等价吗？** `MODEL` 取[《量子几何》§39.11 的八分弧元](https://github.com/the-omega-institute/trureturing-books/blob/03e01e63d49d9c258fb7c53342ff51c737c1ed70/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)。它以八个整态幅、穿喉次数和有理去相干强度 $\eta$ 记录一帧。固定输入为第零槽、两拍的外部时钟和穿喉计数，在两拍之间施加书中的去相干操作 $D_\eta(\rho)=(1-\eta)\rho+\eta\,\mathrm{diag}(\rho)$。为检验观察者是否复用第一次选中的带符号地址，另行指定 $64$ 个等概率整数射影门。每个门的单拍保真度均为 $1/2$。这套检验门的地址映射由下述构造给出。§38.18 的双侧四元数门有自己的指令表。

`ARGUED` 按顺序取整矩阵 $IIY,IYX,XYZ,YIZ,YXX,YZX,ZYZ$ 为 $J_1,\ldots,J_7$，并置表示克罗内克积。$I=I_2$，$X$ 交换两个坐标，$Y(x,y)=(-y,x)$，$Z(x,y)=(x,-y)$。 输入 $e_0$、两拍间的对角去相干和输出读数均使用这一张量积的字典序坐标基。给定四行整数 $(1,2,2,2,2,4,4)$、$(1,2,2,4,4,2,2)$、$(1,4,4,2,2,2,2)$、$(5,2,2,2,2,2,2)$，任选一行 $b$、三位字 $t$ 和符号 $s$。令 $a_j=s(-1)^{t\cdot j}b_j/7$，其中 $j=1,\dots,7$ 用三位二进制表示，内积模二。门取 $7(I+\sum_j a_j J_j)$。每行平方和为 $49$，每列平方和为 $28$，沃尔什正交性给出 $\mathbb E[aa^\top]=I_7/7$。独立重抽地址时，回返概率恒为 $2/7$；保留同一带符号地址时，回返概率为 $1507\eta/4802$。两者在 $\eta=1372/1507$ 精确相交。采用复算中列出的张量基，以零起编号，此时读到第 $3,5,7$ 槽中任一槽的概率，在保留地址时仍多出 $810/73843$。因此，同一次观察可用另外三个槽检验单个回返端口遗漏的路径记忆。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7410703509)
