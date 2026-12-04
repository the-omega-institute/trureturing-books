# 参照标架、记忆与有理时钟

[有序八分原胞实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-ordered-octant-chirality)制备三个方向。选择的参照态决定哪些取向测量可以区分它们。

## 时钟与退相干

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
