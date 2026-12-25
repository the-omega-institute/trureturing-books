# J.4 混合的帧：重排之后是六十四个槽上的一拍 {#sec-klein64-mixed-frames}

[J.3](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames) 的帧都是一张纯的振幅表：两个寄存器上的纯态，行标一侧的边缘态就是当前这一拍的态。帧源给出的若是两个寄存器上的混合态，同一个装置给出什么？还落不落进对角槽？行与镜像之间的关联又起什么作用？

答案可以先用一段话说出。把帧的指标重排一下，八个槽上的混合的帧就是六十四个行标对上的一个态，一拍是那上面带乘积去相干的同一个一拍。没有去相干时，一拍把帧的算子施密特系数逐个平方，归宿是行与镜像不相关的两份同样的态，这个态一般是混合的。有去相干时，[J.3 一般的去相干一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)的结论整节搬过来：每条轨道收敛；任何去相干矩阵下，几乎所有混合的帧都落进行与镜像不相关的乘积 $\rho\otimes\rho$，$\rho$ 支在去相干分不开的一类槽里，可以是混合态；均匀去相干下，这就是八个对角槽的帧。对称的例子里看得最清楚：贝尔帧、白噪声与经典的全相关表张成的三参数族可以精确解出；有去相干时只要混进一点噪声，从第一拍之后起，贝尔帧的权重与经典关联的权重之比每拍至少减半，归宿是一张经典的概率表，是哪一张只看白噪声的初始权重。

记号沿用 J.3：$c=1-\eta$，$f=cJ+\eta I$（$f_{ii}=1$，$f_{ij}=c$），$D_\eta$，$T_\eta$，$\widetilde T_\eta$。帧 $\Omega$ 是行标、镜像两个寄存器上的 $64\times64$ 实对称半正定、迹为一的矩阵，元写成 $\Omega_{(i,j),(k,l)}$，其中 $i,k$ 是行标，$j,l$ 是镜像标签。纯的表 $t$ 对应 $\Omega=tt^{\!\top}$，这里 $t$ 看作 $64$ 维向量。记 $u=\tfrac1{\sqrt8}\sum_ie_i\otimes e_i$，$v=\sum_ie_{(i,i)}$。贝尔帧 $uu^{\!\top}$ 就是视界 $I_8/8$ 的那张表。

**装置（`MODEL`，同 J.3）。** 取独立的两份帧，把两个镜像寄存器投影到 $u$ 上，再对两个行标寄存器做标签滤波；两个行标寄存器组成新的帧。去相干矩阵 $C$ 沿用 J.3 一般的去相干一节的设定：实对称、半正定、对角元为一、各元非负。标签滤波是在标签基下对角的算子，把标签 $(i,i')$ 的振幅乘以 $C_{ii'}$；因为 $0\le C_{ii'}\le1$，它是做得出来的滤波。均匀的情形 $C=f$。

## 重排：混合的帧是六十四个槽上的态

一拍要把两份帧的镜像寄存器缩并起来。在 $\Omega$ 原来的排法下这不是矩阵乘法；换一种排法就是：行标的一对作行，镜像标签的一对作列。这种指标的重新排列在文献里称为重排（realignment）。

**结论（手工推导）。** 记 $K_{(i,k),(j,l)}=\Omega_{(i,j),(k,l)}$。一拍是

$$
K'\propto(C\otimes C)\circ\bigl(KK^{\!\top}\bigr),\qquad(C\otimes C)_{(i,k),(i',k')}=C_{ii'}C_{kk'} .
$$

这是 J.3 一般的去相干一节里拍中态的递推 $\sigma\mapsto C\circ\sigma^2$，槽换成 $64$ 个行标对，去相干矩阵换成 $C\otimes C$。$C\otimes C$ 仍满足那一节的设定；$(C\otimes C)_{(i,k),(i',k')}=1$ 当且仅当 $C_{ii'}=C_{kk'}=1$，所以它的类是 $C$ 的两个类的乘积 $A\times A'$。

证明。缩并之后 $(i,i'),(k,k')$ 上的元是 $\tfrac18\sum_{j,l}\Omega_{(i,j),(k,l)}\Omega_{(i',j),(k',l)}=\tfrac18(KK^{\!\top})_{(i,k),(i',k')}$，滤波把它乘以 $C_{ii'}C_{kk'}$；把新的帧照同样的方式重排，就是上式。克罗内克积保持实对称与半正定，对角元仍为一，各元仍非负。

重排之后有几件事可以直接读出，后面各节都要用到。

- 合法的帧。记 $P$ 为把行标对 $(i,k)$ 换成 $(k,i)$ 的置换矩阵。$\Omega$ 对称等价于 $PKP=K$。$K_0$ 本身不必对称；第一拍之后 $K$ 对称半正定（舒尔乘积定理），并与 $P$ 交换。
- 归一。$\operatorname{Tr}\Omega=v^{\!\top}Kv$，$\operatorname{Tr}K=8\,u^{\!\top}\Omega u\le8\operatorname{Tr}\Omega$。所以沿帧的轨道 $v^{\!\top}Kv\ge\tfrac18\operatorname{Tr}K$，极限也如此。
- 权重。记 $A_{ik}$ 为 $\Omega$ 里行标取 $(i,k)$ 的 $8\times8$ 块，$\lVert A_{ik}\rVert^2$ 为它各元的平方和。$K_0K_0^{\!\top}$ 在 $(i,k)$ 处的对角元是 $\lVert A_{ik}\rVert^2$，迹是 $\operatorname{Tr}\Omega^2$。
- 对角元。$K$ 在行标对 $(i,k)$ 处的对角元是 $\Omega_{(i,i),(k,k)}$：$i=k$ 时是行标与镜像标签都取 $i$ 的概率 $q_{ii}$，$i\ne k$ 时是 $\lvert ii\rangle$ 与 $\lvert kk\rangle$ 之间的相干。$\Omega$ 半正定给出 $\Omega_{(i,i),(k,k)}^2\le q_{ii}\,q_{kk}$：非对角的行标对上的对角元不超过两个对角的行标对上的对角元的几何平均，所以它永远不单独领先。这对每一拍的合法的帧都成立。
- 纯的表。$\Omega=tt^{\!\top}$ 给出 $K=t\otimes t$（这里 $t$ 按 $8\times8$ 矩阵，不必对称），一拍之后是 $(C\circ tt^{\!\top})\otimes(C\circ tt^{\!\top})$：回到 J.3 的迭代。
- 算子施密特分解。$K_0$ 的奇异值分解 $K_0=\sum_ks_k\,a_kb_k^{\!\top}$ 就是 $\Omega=\sum_ks_k\,A_k\otimes B_k$，其中 $A_k$、$B_k$ 是把 $a_k$、$b_k$ 排成的 $8\times8$ 矩阵，$(A\otimes B)_{(i,j),(k,l)}=A_{ik}B_{jl}$；$A_k$ 之间、$B_k$ 之间按“各元乘积之和”的内积两两正交、模为一。$s_k$ 称为帧的算子施密特系数。纯的表 $t=\sum_a\tau_a\,x_ay_a^{\!\top}$（施密特系数 $\tau_a$）给出 $tt^{\!\top}=\sum_{a,b}\tau_a\tau_b\,(x_ax_b^{\!\top})\otimes(y_ay_b^{\!\top})$，所以它的算子施密特系数是 $64$ 个乘积 $\tau_a\tau_b$。

## 没有去相干时：算子施密特系数逐拍平方

去相干关掉（$C$ 各元为一）时，J.3 的一拍是 $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$：本征值逐拍平方，纯的表逐拍变纯。混合的帧这时也有同样简单的解，只是平方的是算子施密特系数，归宿是两份不相关的同样的态，这个态不必是纯的。

**结论（手工推导）。** $C$ 各元为一时，$n\ge1$ 拍之后

$$
\Omega_n\propto\sum_ks_k^{2^n}A_k\otimes A_k .
$$

最大的系数 $s_1$ 唯一时，帧收敛到 $\rho\otimes\rho$，$\rho=A_1/\operatorname{Tr}A_1$ 是一个密度矩阵，一般是混合态。纯的表时最大的系数是 $\tau_1^2$，$A_1=x_1x_1^{\!\top}$ 是 $tt^{\!\top}$ 的最大本征矢的投影，$\rho$ 是纯态：这就是 J.3 的逐拍变纯。

证明。$K_1\propto K_0K_0^{\!\top}=\sum_ks_k^2\,a_ka_k^{\!\top}$，此后每拍把它平方，本征矢不动，本征值逐拍平方；把 $a_ka_k^{\!\top}$ 重排回去就是 $A_k\otimes A_k$。$s_1$ 唯一时，$K_n$ 按迹归一后收敛到 $a_1a_1^{\!\top}$。由第一节的归一，$(\operatorname{Tr}A_1)^2=v^{\!\top}a_1a_1^{\!\top}v\ge\tfrac18$，所以帧也收敛，极限是 $A_1\otimes A_1/(\operatorname{Tr}A_1)^2$。它是合法的帧的极限，所以对称半正定。$W\otimes W$ 对称时 $W^{\!\top}=\pm W$；反对称的矩阵迹为零，而 $\operatorname{Tr}A_1\ne0$，所以 $A_1$ 对称。$A_1\otimes A_1$ 的本征值是 $A_1$ 的本征值两两之积，它们都非负，当且仅当 $A_1$ 的本征值同号。于是 $\rho$ 半正定、迹为一。

所以 J.3 的逐拍变纯，靠的是纯的表里行与镜像之间完全的关联。一般的帧的归宿是行与镜像不相关的两份同样的态；这个态纯不纯，由最大的算子施密特系数对应的那个算子决定。

**例（手工推导）：各向同性的帧。** 取 $\Omega=\lambda\,uu^{\!\top}+(1-\lambda)I_{64}/64$，$-\tfrac1{63}\le\lambda\le1$。$uu^{\!\top}$ 的重排是 $I_{64}/8$，$I_{64}/64$ 的重排是 $vv^{\!\top}/64$，所以 $K=\tfrac18\bigl(\lambda I_{64}+(1-\lambda)\hat v\hat v^{\!\top}\bigr)$，$\hat v=v/\sqrt8$。算子施密特系数是 $\tfrac18$（一个，算子是 $I_8/\sqrt8$）与 $\tfrac\lambda8$ 的绝对值（$63$ 个）。没有去相干的一拍把 $\lambda$ 换成 $\lambda^2$。$\lambda<1$ 时，无论多接近一，帧都收敛到完全混合的 $(I_8/8)\otimes(I_8/8)$，$\lambda\ne0$ 时帧的纯度 $\lambda^2+(1-\lambda^2)/64$ 逐拍下降：贝尔帧在这个方向上不稳定。$\lambda=1$ 时各系数相等，贝尔帧不动。

## 均匀的去相干：几乎所有混合的帧落进对角槽的帧

去相干对所有非对角元一视同仁时，混合的帧最终落到哪里？与纯的表相同：每条轨道收敛，几乎所有混合的帧落进八个对角槽的帧。完全没有相干的帧也有同样形状的闭合帧和临界强度，只是强度从 $\eta$ 换成 $1-c^2$。纯的表回到 J.3 的迭代 $T_\eta$（第一节）。

$C=f$ 时，第一节的去相干矩阵是 $F=f\otimes f$：两个行标对每有一个位置不同，保留率就乘一个 $c$。$f=cJ+\eta I$ 半正定，所以 $F$ 满足 [J.3 一般的去相干一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)的设定，而那一节的证明不依赖槽数。所以：

1. 帧不纯时，每条轨道也都收敛到单独一个闭合帧。
2. $0<\eta<1$ 时 $F$ 的每一类只有一个行标对。八个对角槽的帧 $e_i\otimes e_i$（行标对 $(i,i)$）吸引，它们在全部混合的帧里的乘子是 $c$（$7$ 重）与 $c^2$（$28$ 重），其余为零。帧的轨道到得了的其余闭合帧都有大于 $1$ 的乘子，并且失稳方向不离开合法的帧所在的子空间。
3. 过半必胜照搬。行标对 $(i,k)$ 的权重是 $\lVert A_{ik}\rVert^2/\operatorname{Tr}\Omega^2$（第一节）。只要 $\lVert A_{ii}\rVert^2>\tfrac12\operatorname{Tr}\Omega^2$，轨道就落进槽 $i$ 的帧。
4. 完全没有相干的帧是槽对上的一张概率表 $q_{ij}$，$K$ 只支在对角的行标对上，那里的保留率是 $c^2$：$q'\propto D_{\eta'}(qq^{\!\top})$，$\eta'=1-c^2$；一拍之后 $q_n\propto D_{\eta'}\rho_n$，$\rho_n$ 是 $T_{\eta'}$ 的轨道，$\rho_1=qq^{\!\top}/\operatorname{Tr}(qq^{\!\top})$。这时缩并等于“两份的镜像标签相等才留下”，滤波等于“行标不等时以概率 $c^2$ 留下”，整个一拍是经典的。
5. $0<\eta<1$ 时，按勒贝格测度，几乎所有混合的帧都落进八个对角槽的帧之一。测度取在迹为一的 $64\times64$ 对称矩阵构成的 $2079$ 维仿射空间上，混合的帧是其中半正定的部分。$\eta=1$ 时规则是完整的：第一拍之后 $K$ 是对角的，对角元是各行标对的权重，此后逐拍平方再归一；半正定给出 $\lVert A_{ik}\rVert^2\le\lVert A_{ii}\rVert\,\lVert A_{kk}\rVert$，所以 $\lVert A_{ii}\rVert$ 最大的槽（唯一时）胜出。

例：$\eta=\tfrac13$ 时 $\eta'=\tfrac59$，概率表 $q_{ii}=\tfrac3{80}$、$q_{ij}=\tfrac1{80}$（$i\ne j$）是闭合帧：$qq^{\!\top}$ 的对角元是 $\tfrac1{400}$，非对角元是 $\tfrac3{1600}$，后者乘以 $c^2=\tfrac49$ 得 $\tfrac1{1200}$，两者之比仍是 $\tfrac13$。它对应八个槽的等幅块在强度 $\tfrac59$ 下的根 $x=\tfrac34$。所以各元非负的带相干闭合帧（以及用对角的 $\pm1$ 变号能变成各元非负的）和它们的临界强度，要的不是量子相干，是两份相遇时镜像一侧的相关：相关的概率表已经够了，只是强度从 $\eta$ 换成 $1-c^2$。符号消不掉的闭合帧才用得着相干，例如三个以上的槽上取负根的等幅块：它的非对角元全为负，变号消不掉。

证明。$f$ 半正定，所以 $F$ 半正定。第 1 条是那一节的第 1 条；帧随 $K$ 一同收敛，见下面的（一）。第 2 条：那一节第 3 条给出的乘子是保留率 $F_{(0,0),(i,k)}=f_{0i}f_{0k}$ 与 $0$；合法的帧从第一拍起在交换两个寄存器之下不变，扰动里 $(0,i)$ 与 $(i,0)$ 合成一个方向，$(i,k)$ 与 $(k,i)$ 合成一个方向。其余闭合帧见下面的（二）。第 3 条是那一节的第 4 条，权重见第一节。第 4 条把 $K$ 代入即得：$K$ 在对角的行标对上的块就是 $q$，一拍之后 $q_1\propto D_{\eta'}\rho_1$，$q_2\propto D_{\eta'}\bigl((D_{\eta'}\rho_1)^2\bigr)\propto D_{\eta'}(T_{\eta'}\rho_1)$，依此类推。

第 5 条不能从那一节的第 5 条直接读出。由第一节，第一拍之后的 $K$ 都落在 $V_P$ 里：与 $P$ 交换、迹为一的对称矩阵全体，$1071$ 维，而六十四个槽的态空间是 $2079$ 维。那一节的零测集在 $V_P$ 里不必零测，$V_P$ 里也确有别的吸引的闭合帧：$c<1/\sqrt2$ 时，$\tfrac12(E_{aa}+E_{a'a'})$（$a=(i,k)$、$a'=(k,i)$、$i\ne k$）唯一大于 $1$ 的乘子 $2$ 沿 $E_{aa}-E_{a'a'}$，不在 $V_P$ 里，其余乘子是 $2c^2$、$c$、$c^2$ 和 $0$。所以把收敛一节的四步放在 $V_P$ 里重做，要补三件事。

- （一）帧的轨道到不了这样的闭合帧。那一节的递推把 $K$ 按自己的迹归一，帧按 $\operatorname{Tr}\Omega=v^{\!\top}Kv$ 归一；由第一节，沿帧的轨道 $v^{\!\top}Kv\ge\tfrac18\operatorname{Tr}K$，极限也如此。所以 $K$ 收敛时帧也收敛，而且极限至少有一个对角的行标对带权重：半正定的 $K$ 在对角的行标对上的对角元若全为零，$v^{\!\top}Kv$ 就是零；由第一节的“对角元”一条，这时 $K$ 的对角元全为零，$K$ 只能是零。
- （二）这样的闭合帧除了八个对角槽的帧，都有一个大于 $1$ 的乘子，本征矢在 $V_P$ 的方向上。记闭合帧为六十四个槽上的 $\rho$，$\sigma=F\circ\rho$。线性化一节的判据限制到与 $P$ 交换的对称矩阵上照样成立，因为那里的两个算子都与 $P$ 的共轭交换，而 $\sigma$ 在其中；那一节第 2 条的方向 $Z=\operatorname{diag}(z)\,\sigma+\sigma\operatorname{diag}(z)$ 在 $z$ 对 $P$ 不变时也在其中。有两个对角的行标对 $o$、$o'$ 带权重时，取 $z=e_o/b_o-e_{o'}/b_{o'}$，两者不同类。只有一个对角的行标对 $o$ 带权重、另有带权重的 $a=(j,k)$（$j\ne k$）时，$a'=(k,j)$ 也带权重；取 $z=s\,e_o-t\,(e_a+e_{a'})$，$s,t>0$，$s\,b_o=2t\,b_a$。记 $d=\rho_{aa}=\rho_{a'a'}$、$g=\rho_{aa'}$、$r=\rho_{oa}=\rho_{oa'}$；半正定性用在向量 $xe_o+e_a+e_{a'}$ 上给出 $r^2\le\rho_{oo}(d+g)/2$，又 $F_{oa}\le c$、$F_{aa'}=c^2$，所以 $z^{\!\top}Bz=s^2\rho_{oo}^2-4st\,F_{oa}r^2+2t^2(d^2+c^2g^2)\ge s^2\rho_{oo}^2-2st\,c\,\rho_{oo}(d+g)+2t^2(d^2+c^2g^2)>0$，最后一步因为 $c^2(d+g)^2\le2c^2(d^2+g^2)<2(d^2+c^2g^2)$。
- （三）第一拍不把正测度的帧压进零测集。$\Omega\mapsto K_1$ 是有理映射；在 $\Omega=uu^{\!\top}$ 处 $K_0$ 是单位矩阵的倍数，导数是 $X\mapsto F\circ(X+X^{\!\top})$ 再归一，$X$ 取遍满足 $PXP=X$、$v^{\!\top}Xv=0$ 的矩阵（不必对称）。$F$ 各元为正，归一只消去单位矩阵的方向，而 $v^{\!\top}Xv=0$ 时 $X+X^{\!\top}$ 不是单位矩阵的非零倍数，所以它映满 $V_P$ 的切空间。于是这个导数在一个零测集之外处处映满，$V_P$ 里零测集的原像是零测集。

其余照搬：$V_P$ 在那一节的 $S$ 下不变；$I_{64}/64\in V_P$，所以奇异的 $K$ 在 $V_P$ 里零测；$S$ 在 $V_P$ 的正定部分上是局部微分同胚，那一节的计算对 $V_P$ 的切向量照样成立；覆盖只对满足 $v^{\!\top}Kv\ge\tfrac18\operatorname{Tr}K$ 的不稳定闭合帧做，它们构成紧集。浮点检验（`NUM`）：八个槽上随机取的混合的帧 $120$ 个（秩从 $1$ 到 $64$，$c=0.2,\ 0.5,\ 0.8,\ 0.95$ 各 $30$ 个）全部落进对角槽的帧；其中 $93$ 条轨道上帧的纯度有下降的一拍。

## 贝尔帧加噪声：一个解得出来的三参数族

上一节说的是“几乎所有”；对称的帧落在零测的例外里，要单独看。[J.3 的对称保护一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)里，平移不变的纯的表中，视界 $I_8/8$ 恰在 $\eta>\tfrac12$ 时吸引，它的那张表就是贝尔帧。帧不纯时，对称性还保得住贝尔帧吗？保不住。只要混进一点白噪声或经典的关联，从第一拍之后起，贝尔帧的权重与经典关联的权重之比每拍至少减半（$c=1$ 时改看它与白噪声的权重之比），归宿是一张经典的概率表；是哪一张，只看白噪声的初始权重，门槛由强度 $\eta'=1-c^2$ 下 $T_{\eta'}$ 的临界强度换算而来。

**设定。** 三个帧：贝尔帧 $uu^{\!\top}$；白噪声 $I_{64}/64=(I_8/8)\otimes(I_8/8)$；经典的全相关表 $\Gamma=\tfrac18\sum_iE_{ii}\otimes E_{ii}$（行标与镜像标签相同，八种等概率）。三者在行、镜像两侧同时做的任何置换下都不变，行的边缘态都是 $I_8/8$，只差在行与镜像的关联上：相干的、没有、经典的。取 $\Omega=a\,uu^{\!\top}+b\,I_{64}/64+g\,\Gamma$，$a,b,g\ge0$，$a+b+g=1$；记 $k=c^2$，$s=b(2-b)$。

**结论（手工推导）。** 这个族在一拍（均匀去相干）下不变，

$$
a'\propto a^2,\qquad b'\propto k\,s,\qquad g'\propto g(2a+g)+\frac{(1-k)\,s}8 ,
$$

归一使三者之和为一。三个右边之和是 $1-\tfrac78(1-k)s$，只依赖 $b$。所以白噪声的权重自己演化，与 $a$、$g$ 怎样分配无关：

$$
b'=\varphi(b)=\frac{k\,s}{1-\tfrac78(1-k)\,s},
$$

$\varphi$ 把 $[0,1]$ 单调递增地映到自身。于是：

1. $g'/a'\ge(g/a)(2+g/a)$：只要 $g>0$，经典关联与贝尔帧的权重之比每拍至少翻倍。$b>0$、$c<1$ 时一拍之后 $g>0$；$c=1$ 时 $b'/a'=(b/a)(2-b)/a\ge2b/a$。所以除了 $a=1$，贝尔帧的权重都趋于零。贝尔帧处的线性化是 $(\delta b,\delta g)\mapsto\bigl(2k\,\delta b,\ 2\,\delta g+\tfrac{1-k}4\,\delta b\bigr)$：沿 $\Gamma$ 方向（$\delta b=0$）的乘子是 $2$；乘子 $2k$ 的方向是 $\delta g=-\delta b/8$，即把贝尔帧的权重移给白噪声里行标与镜像标签不同的那一部分 $I_{64}/64-\Gamma/8$。
2. $a=0$ 的面是经典的帧：$q_{ij}=\tfrac b{64}$（$i\ne j$），$q_{ii}=\tfrac b{64}+\tfrac g8$。除贝尔帧外，一拍的不动点都在这个面上：$b=0$（即 $\Gamma$，对应 $T_{\eta'}$ 的视界 $I_8/8$），以及
   $$
   Q(b)=7(1-k)\,b^2-(14-22k)\,b+(8-16k)=0
   $$
   在 $(0,1]$ 里的根；$b=1$ 只在 $c=1$ 时是根，那时它是白噪声。$Q$ 的判别式是 $4(9k^2+14k-7)$。这正是 [J.3 临界强度一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)里八个槽的等幅块在保留率 $k$ 下的方程，根的对应是 $b=8kx/(1+7kx)$。
3. 设 $0<c<1$。$b_n$ 单调地收敛到 $\varphi$ 的一个不动点，所以帧收敛到 $b_\infty I_{64}/64+(1-b_\infty)\Gamma$（$a_0<1$ 时）。$b_\infty$ 只由 $b_0$ 决定：
   - $k<k_c=(4\sqrt7-7)/9\approx0.398$（$c<0.631$，$\eta>0.369$）时 $Q$ 没有实根，$b_n$ 降到零，归宿是 $\Gamma$。
   - $k_c\le k<\tfrac12$ 时 $Q$ 的两根 $b_-\le b_+$ 都在 $(0,1)$ 里：$b_0<b_-$ 时归宿是 $\Gamma$，$b_0=b_-$ 时停在 $b_-$，$b_0>b_-$ 时到 $b_+$。这是双稳。
   - $k\ge\tfrac12$（$c\ge1/\sqrt2\approx0.707$，$\eta\le0.293$）时 $Q$ 在 $(0,1)$ 里只有一根 $b_+$（$k=\tfrac12$ 时是 $\tfrac67$），$b_0>0$ 就到 $b_+$，$b_0=0$ 时是 $\Gamma$。

   换成 $\eta'=1-k$，两个门槛 $k_c$ 与 $\tfrac12$ 就是 J.3 的 $\eta_c(8)=(16-4\sqrt7)/9$ 与 $\tfrac12$。贝尔帧起初占多少权重，只影响走多快，不影响落到哪里。$c=1$ 时 $\varphi(b)=b(2-b)$，$b_0>0$ 就趋于一，归宿是白噪声，与第二节的各向同性的例子一致。
4. 例：$\eta=\tfrac13$，$k=\tfrac49$，在双稳窗口里，$Q$ 的根是 $b_-=\tfrac27$ 与 $b_+=\tfrac45$，分别对应等幅块的根 $x=\tfrac3{28}$ 与 $x=\tfrac34$。$b=\tfrac45$、$g=\tfrac15$ 就是上一节的概率表 $q_{ii}=\tfrac3{80}$、$q_{ij}=\tfrac1{80}$。从 $a=b=\tfrac12$ 出发，三拍依次是 $(\tfrac{24}{61},\tfrac{32}{61},\tfrac5{61})$、$(\tfrac{576}{2321},\tfrac{1280}{2321},\tfrac{465}{2321})$、$(\tfrac{2985984}{29656169},\tfrac{17213440}{29656169},\tfrac{9456745}{29656169})$；$\tfrac12>\tfrac27$，所以极限是 $(0,\tfrac45,\tfrac15)$。从 $a=\tfrac9{10}$、$b=\tfrac1{10}$ 出发，$\tfrac1{10}<\tfrac27$，极限是 $\Gamma$。

证明。三个帧的重排是 $uu^{\!\top}\mapsto I_{64}/8$，$I_{64}/64\mapsto vv^{\!\top}/64$，$\Gamma\mapsto\Delta/8$，其中 $\Delta=\sum_ie_{(i,i)}e_{(i,i)}^{\!\top}$ 是对角的行标对上的投影。记 $K=\alpha I+\beta vv^{\!\top}+\gamma\Delta$（$\alpha=\tfrac a8$，$\beta=\tfrac b{64}$，$\gamma=\tfrac g8$）。用 $v^{\!\top}v=8$、$\Delta v=v$、$\Delta^2=\Delta$：

$$
K^2=\alpha^2I+(2\alpha\beta+8\beta^2+2\beta\gamma)\,vv^{\!\top}+(2\alpha\gamma+\gamma^2)\Delta .
$$

按元乘以 $f\otimes f$：$I\mapsto I$，$\Delta\mapsto\Delta$，$vv^{\!\top}\mapsto k\,vv^{\!\top}+(1-k)\Delta$，因为 $vv^{\!\top}$ 在 $(i,i),(i',i')$ 上的元是一，保留率是 $f_{ii'}^2$。代回 $a,b,g$，并用 $a+b+g=1$（$2a+b+2g=2-b$），即得三式。三式之和里 $a^2+g(2a+g)=(a+g)^2=(1-b)^2$，所以和是 $(1-b)^2+ks+\tfrac{1-k}8s=1-\tfrac78(1-k)s$。$s$ 在 $[0,1]$ 上随 $b$ 递增，$\varphi$ 的分子随 $s$ 递增，分母随 $s$ 递减且不小于 $\tfrac18$，所以 $\varphi$ 递增；$\varphi(1)=k/\bigl(1-\tfrac78(1-k)\bigr)\le1$。

第 1 条：$g'/a'=\bigl(g(2a+g)+\tfrac{1-k}8s\bigr)/a^2\ge(g/a)(2+g/a)$。$c=1$ 时 $2-b=1+a+g\ge1+a\ge2a$。$a<1$ 时 $b+g>0$，所以 $g/a$ 或 $b/a$ 从某一拍起每拍至少翻倍，而 $g,b\le1$，故 $a\to0$。贝尔帧附近，归一的分母是 $1-\tfrac74(1-k)b$ 加二阶项，$g'\approx2g+\tfrac{1-k}4b$，$b'\approx2kb$；矩阵 $\bigl(\begin{smallmatrix}2k&0\\(1-k)/4&2\end{smallmatrix}\bigr)$ 的本征值 $2k$ 的本征矢是 $(8,-1)$。白噪声的帧写成 $b\,I_{64}/64=b\,(I_{64}/64-\Gamma/8)+\tfrac b8\Gamma$，所以 $\delta g=-\delta b/8$ 的扰动就是 $\delta b\,(I_{64}/64-\Gamma/8)$ 减去贝尔帧的同样权重。

第 2 条：$a>0$ 的不动点由第 1 条只能是 $a=1$。$a=0$、$b\ne0$ 时不动点方程 $\varphi(b)=b$ 即 $k(2-b)=1-\tfrac78(1-k)b(2-b)$，乘以 $8$ 整理即得 $Q(b)=0$。对应关系：由上一节第 4 条，经典的帧 $q\propto D_{\eta'}\rho$；$\rho=(1-x)I_8/8+xJ/8$ 给出 $q_{ii}=1/\bigl(8(1+7kx)\bigr)$、$q_{ij}=kx/\bigl(8(1+7kx)\bigr)$，与 $q_{ij}=\tfrac b{64}$ 比较得 $b=8kx/(1+7kx)$，代入后 $Q$ 化为 $8(7k^2x^2-6k^2x+1-2k)/(1+7kx)^2$，括号里正是 J.3 那一节 $m=8$ 的方程把 $c$ 换成 $k$。

第 3 条：$b>0$ 时 $\varphi(b)-b=-b\,Q(b)/\bigl(8-7(1-k)s\bigr)$，所以 $\varphi(b)>b$ 恰在 $Q(b)<0$ 处。$Q(0)=8-16k$，$Q(1)=1-k>0$，$k<\tfrac12$ 时 $Q$ 的顶点 $(14-22k)/\bigl(14(1-k)\bigr)$ 在 $(0,1)$ 里。$\varphi$ 递增，所以 $b_n$ 单调，收敛到 $\varphi$ 的一个不动点：$\varphi(b_0)>b_0$ 时升到 $b_0$ 之上最近的不动点，$\varphi(b_0)<b_0$ 时降到 $b_0$ 之下最近的不动点。$k<k_c$ 时 $Q>0$；$k_c\le k<\tfrac12$ 时 $Q(0)>0$，两根都在 $(0,1)$ 里，$Q$ 在两根之间为负；$k\ge\tfrac12$ 时 $Q(0)\le0<Q(1)$，$(0,1)$ 里恰有一根。三种情形由此读出。$a\to0$ 由第 1 条。

浮点检验（`NUM`）：$c=0.3,\ \tfrac23,\ 0.9$ 时，三参数的公式与八个槽上帧的一拍逐拍比较，六拍之内逐元相差不到 $2\times10^{-15}$。

行的边缘态自始至终是 $I_8/8$，从行这一侧看不出任何变化；变的只是行与镜像的关联，从相干的变成经典的。

## 一般的去相干矩阵：稳定的归宿是不相关的乘积

三参数族的归宿是经典的表，那是因为均匀去相干的每一类只有一个槽。[J.3 一般的去相干一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)说，去相干分不开的槽之间相干留得住，归宿是那一类里的纯态。帧不纯时归宿是什么？几乎总是行与镜像不相关的两份同样的态，支在一类里，可以是混合的。

**结论（手工推导）。** 在六十四个行标对上没有大于 $1$ 的乘子的闭合帧里，合法的帧恰是

$$
\Omega=\rho\otimes\rho,\qquad\rho\ \text{是支在单独一类里的密度矩阵（可以是混合态）} .
$$

记这一类为 $A$。它们的乘子是 $1$、$C_{ij}C_{kl}$（行标对 $(j,l)$ 不在 $A\times A$ 里，$i,k\in A$）与 $0$。每类一个槽时（均匀去相干，$0<\eta<1$）就是八个对角槽的帧 $E_{ii}\otimes E_{ii}$。

证明。由 J.3 那一节第 3 条，$C\otimes C$ 下没有大于 $1$ 的乘子的闭合帧恰是类内纯态 $K=ww^{\!\top}$，$w$ 支在一类 $A\times A'$ 上，乘子也由那一条给出。把 $w$ 排成矩阵 $W$，重排回去是 $\Omega=W\otimes W$。同第二节，它是合法的帧当且仅当 $W$ 对称、各本征值同号。$W$ 的行支在 $A$ 里、列支在 $A'$ 里，对称就要求 $A=A'$，于是 $\rho=W/\operatorname{Tr}W$。反过来，$\rho\otimes\rho$ 显然是闭合帧：行与镜像不相关，缩并镜像只给出一个因子 $\tfrac18\operatorname{Tr}\rho^2$，两个行标寄存器上仍是 $\rho\otimes\rho$，滤波在一类之内不起作用。

**结论（手工推导）：几乎所有混合的帧落进不相关的乘积。** 对 J.3 一般的去相干一节设定里的任何 $C$，按勒贝格测度，几乎所有混合的帧的轨道都收敛到某个 $\rho\otimes\rho$，$\rho$ 是支在单独一类里的密度矩阵。每类一个槽时，这就是第三节第 5 条。

证明。J.3 那一节第 1 条给出每条轨道收敛到单独一个闭合帧；那一节第 5 条的零测论证要在合法的帧所在的子空间里重做，理由同第三节：合法的帧一拍之后都与 $P$ 交换，这样的矩阵在全空间里是零测集。重做的三步里，（一）（三）与第三节的（一）（三）相同，只有（二）要换成对一般的 $C$ 成立的论证。

先选基。记 $\widetilde C=C\otimes C$，它的类是 $A\times A'$；$P$ 把 $A\times A'$ 换成 $A'\times A$，并保持 $\widetilde C$。记 $C_{XY}$ 为类 $X$、$Y$ 之间的保留率。由 J.3 那一节的协变性，每一类里的基可以任意转动。取一组与 $P$ 相容的基：对角的类 $A\times A$ 里取 $P$ 的本征矢（$Pe=\pm e$）；$A\ne A'$ 时，在 $A\times A'$ 里任取一组标准正交基，在 $A'\times A$ 里取它在 $P$ 下的像。以下的“槽”指这组基矢，$k'$ 记槽 $k$ 在 $P$ 下的像（对角的类里 $k'=k$）。在这组基下，J.3 线性化一节的判据与恒等式照旧：$B_{kl}=\widetilde C_{kl}\rho_{kl}^2$，$b_k=\sum_lB_{kl}$，$Z=W\sigma+\sigma W$，$W=\operatorname{diag}(z)$。与 $P$ 交换的态满足 $\rho_{k'l'}=\pm\rho_{kl}$，所以 $B$ 与 $b$ 在 $k\mapsto k'$ 下不变；$z_{k'}=z_k$ 时 $Z$ 与 $P$ 交换。线性化与 $P$ 的共轭交换，所以判据的证明限制在与 $P$ 交换的矩阵上逐字成立：只要找到满足 $z_{k'}=z_k$、$\sum_kz_kb_k=0$ 与 $z^{\!\top}Bz>0$ 的 $z$，就有一个不离开这个子空间的大于 $1$ 的乘子。

（一）到得了的闭合帧在某个对角的类上有权重：由第三节的（一），对角的行标对上有权重，而对角的行标对都属于对角的类。

（二）到得了的闭合帧若不是类内纯态，就有这样的 $z$。由（一），分下面三种情形。

（甲）权重全在一个类里。由（一），它是对角的类 $A\times A$。类内没有去相干，闭合方程 $\tau\rho=\sigma^2=\rho^2$ 给出 $\rho=\Pi/r$，$\Pi$ 是秩 $r$ 的投影，与 $P$ 交换；不是类内纯态就是 $r\ge2$。在这一类里取同时使 $\Pi$ 与 $P$ 对角的基，把 $\Pi$ 的像里的两个基矢取作槽 $1$、$2$，令 $z=e_1-e_2$：$b_1=b_2=r^{-2}$，$z^{\!\top}Bz=2r^{-2}>0$。

（乙）两个对角的类 $A\times A$、$A_1\times A_1$（$A\ne A_1$）上都有权重。各取一个带权重的槽 $o$、$a$，令 $z=e_o/b_o-e_a/b_a$。J.3 那一节第 2 条的计算给出 $z^{\!\top}Bz\ge2\bigl(\rho_{oo}\rho_{aa}-\widetilde C_{oa}\rho_{oa}^2\bigr)/(b_ob_a)>0$，因为 $\widetilde C_{oa}=C_{AA_1}^2<1$，而 $\rho_{oa}^2\le\rho_{oo}\rho_{aa}$。

（丙）对角的类 $A\times A$ 与一个非对角的类 $A_1\times A_2$（$A_1\ne A_2$）上都有权重。取带权重的槽 $o\in A\times A$、$a\in A_1\times A_2$，令 $z=s\,e_o-t\,(e_a+e_{a'})$，$s,t>0$，$s\,b_o=2t\,b_a$。记 $d=\rho_{aa}=\rho_{a'a'}$，$g=\rho_{aa'}$，$r=\rho_{oa}$（$\rho_{oa'}=\pm r$），$x=C_{AA_1}$，$y=C_{AA_2}$，$w=C_{A_1A_2}$；于是 $\widetilde C_{oa}=\widetilde C_{oa'}=xy$，$\widetilde C_{aa'}=w^2$，

$$
z^{\!\top}Bz=s^2\rho_{oo}^2-4st\,xy\,r^2+2t^2\bigl(d^2+w^2g^2\bigr).
$$

半正定给出 $\lvert g\rvert\le d$ 与 $2r^2\le\rho_{oo}\,(d+\lvert g\rvert)$。后者是 $\rho$ 在 $e_o$ 与 $(e_a\pm e_{a'})/\sqrt2$ 上的二阶主子式：符号取使这两个向量之间的元为 $\sqrt2\,r$ 的那个，后一个向量上的对角元是 $d\pm g\le d+\lvert g\rvert$。所以

$$
z^{\!\top}Bz\ge s^2\rho_{oo}^2-2st\,xy\,\rho_{oo}\,(d+\lvert g\rvert)+2t^2\bigl(d^2+w^2g^2\bigr),
$$

右边作为 $(s,t)$ 的二次型正定，只要 $x^2y^2(1+\kappa)^2<2(1+w^2\kappa^2)$，$\kappa=\lvert g\rvert/d\in[0,1]$。这总成立。先注意 $xy<1$：$A_1\ne A_2$，$A$ 不能同时等于两者。

- $x^2y^2\le w^2$ 时，$(1+\kappa)^2\le2(1+\kappa^2)$ 给出左边不超过 $2x^2y^2(1+\kappa^2)\le2x^2y^2+2w^2\kappa^2<2+2w^2\kappa^2$。
- $x^2y^2>w^2$ 时，记右边减左边为 $h(\kappa)$。用 $1+\kappa\ge2\kappa$，$h'(\kappa)=4w^2\kappa-2x^2y^2(1+\kappa)\le4\kappa\,(w^2-x^2y^2)\le0$，所以 $h$ 在 $\kappa=1$ 处最小，$h(1)=2\bigl(1+w^2-2x^2y^2\bigr)$。这时 $A$、$A_1$、$A_2$ 两两不同（$A=A_1$ 时 $x=1$、$y=w$，$A=A_2$ 时同理，都落在上一种情形里），$C$ 在这三个类上的三阶主子式非负：$(w-xy)^2\le(1-x^2)(1-y^2)\le(1-xy)^2$，所以 $w\ge2xy-1$。$xy\ge\tfrac12$ 时 $1+w^2-2x^2y^2\ge1+(2xy-1)^2-2x^2y^2=2(1-xy)^2>0$；$xy<\tfrac12$ 时 $2x^2y^2<\tfrac12$。

均匀情形里 $A$ 等于 $A_1$ 或 $A_2$ 时 $xy=w=c$，否则 $xy=c^2$、$w=c$，都落在第一种里；第三节（二）的第二种情形就是它。

（三）同第三节的（三），只是 $V_P$ 换成对称、与 $P$ 交换、在 $\widetilde C$ 为零处为零的矩阵：贝尔帧处第一拍的导数是 $X\mapsto\widetilde C\circ(X+X^{\!\top})$ 再归一，映满这个空间的切空间：对切空间里的 $Y$，记 $Y'$ 为在 $\widetilde C\ne0$ 处等于 $Y$ 除以 $\widetilde C$、其余处为零的矩阵，取 $X=\tfrac12(Y'+\lambda I)$，$\lambda=-\tfrac18v^{\!\top}Y'v$；则 $PXP=X$，$v^{\!\top}Xv=0$，$\widetilde C\circ(X+X^{\!\top})=Y+\lambda I$，归一消去单位矩阵的倍数。$\widetilde C$ 有零元时第三节（三）的理由用不上，这个写法对任何 $C$ 都成立。

其余照搬 J.3 那一节第 5 条：到得了、又不是类内纯态的闭合帧构成紧集（那一节第 4 条），各有不离开子空间的失稳方向；$K_0$ 的行列式不恒为零（贝尔帧处 $K_0=I_{64}/8$），所以对几乎所有初始的帧 $K_0$ 可逆，$K_0K_0^{\!\top}$ 正定，舒尔乘积定理保持正定，第一拍之后的帧落在一拍是局部微分同胚的正定部分里。于是极限几乎必然是到得了的类内纯态 $K=ww^{\!\top}$，由上一条结论它就是 $\rho\otimes\rho$。

这有两点含义。

- J.3 说没有读出的那部分保持相干并且逐拍变纯。那是纯的表的结论。帧不纯时，没有读出的那一类里的归宿是不相关的两份 $\rho$，$\rho$ 一般是混合的：变纯靠的是行与镜像的关联，关联不完全时就变不纯。
- 若帧源只给密度态 $\rho$ 的副本，把 $\rho\otimes\rho$ 当作第一张帧、此后把镜像留着，第一拍的行的边缘态是 $\widetilde T_\eta\rho$（J.3）：缩并之后两个行标寄存器上是 $\rho\otimes\rho$，滤波再丢掉第二个寄存器，正是 J.3 得到 $\widetilde T_\eta$ 的那一步。此后帧按本页的一拍演化。乘积的帧在全部混合的帧里是零测的，第三节的“几乎所有”管不到它们，本节的新结论同样管不到这个零测子集；浮点检验（`NUM`）：八个槽上随机的 $\rho$（秩从 $1$ 到 $8$），$c=0.2,\ 0.5,\ 0.8,\ 0.95$ 各 $30$ 个，帧 $\rho\otimes\rho$ 全部落进对角槽的帧。

上面结论的浮点检验（`NUM`）：四个槽，两类 $\{0,1\},\{2,3\}$、类间保留率 $\tfrac12$ 时，随机的混合的帧 $300$ 个（秩为一、二到四、十六的各 $100$ 个）全部收敛到某个 $\rho\otimes\rho$，$\rho$ 支在一类里；秩为一的帧给出纯态，满秩的帧给出的 $\rho$ 的纯度在 $0.500$ 到 $0.594$ 之间。类为 $\{0,1,2\},\{3\}$、类间 $0.7$ 时同样全部收敛；这个样本里满秩的 $100$ 个都落进三个槽的那一类，$\rho$ 的纯度在 $0.336$ 到 $0.411$ 之间，秩为二到四的帧里有 $9$ 个落进单独一个槽的那一类，$\rho$ 自然是纯态。三、四个槽上随机取的去相干矩阵（有的带零元，有的带大小为二的类）共 $300$ 例，各配一个随机的混合的帧：$294$ 例在六万拍内收敛到支在一类里的 $\rho\otimes\rho$；其余 $6$ 例收敛得慢，六万拍时与 $\rho\otimes\rho$ 的偏差在 $10^{-11}$ 到 $2\times10^{-6}$ 之间，比四千拍时小，没有反例。

## 保留率可以取负时：隔一拍比较 {#sec-appendix-j-two-beat-comparison}

滤波也可以给一对标签乘上负的因子。[J.3 一般的去相干一节](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)的例子说明，这时轨道可以在两个态之间来回，不收敛。还会不会有更长的周期，或者永不落定的轨道？不会：不比较相邻两拍，改为比较相隔两拍的态，就仍有一个只升不降的有理量。

**设定。** 本节的 $C$ 是 $m\times m$ 实对称半正定矩阵，对角元为一，各元可正可负；半正定给出 $\lvert C_{ij}\rvert\le1$。态 $\rho$ 实对称半正定、迹为一，$\sigma=C\circ\rho$，一拍是 $T\rho=\sigma^2/\operatorname{Tr}\sigma^2$。$\operatorname{Tr}\sigma=1$，舒尔乘积定理保证 $\sigma$ 半正定，所以下面的分母都不为零，每一拍都有定义。纯的表取 $m=8$；混合的帧从第一拍之后起取 $m=64$，$C$ 换成 $C\otimes C$。记

$$
\ell(\rho)=\frac{\operatorname{Tr}\bigl((C\circ\sigma^2)^3\bigr)}{(\operatorname{Tr}\sigma^3)^2}.
$$

**结论（手工推导，第 2 条用到 J.3 收敛一节引用的 Łojasiewicz 梯度不等式）。**

1. $\ell(\rho)\le\ell(T\rho)\le1$。第一个等号成立当且仅当 $C\circ T^2\rho=C\circ\rho$，这时 $T^3\rho=T\rho$。
2. 偶数拍的态与奇数拍的态各自收敛，一拍把两个极限互换。所以每条轨道收敛到一个闭合帧，或收敛到两个态逐拍交替的循环；周期只能是一或二。
3. $C$ 各元非负时，$\Lambda(\rho)\le\ell(\rho)\le\Lambda(T\rho)$，$\Lambda$ 是 J.3 的单调量，两个极限相同。只要有一个元 $C_{ij}=-a<0$，$\Lambda$ 就不再管用：取 $\rho=\tfrac12(e_i+e_j)(e_i+e_j)^{\!\top}$，$a<1$ 时 $\Lambda$ 在这一拍严格下降，$a=1$ 时分母 $\operatorname{Tr}\rho\sigma$ 为零。

周期只能是一或二这一点，也是 S. Poljak 与 D. Turzík，*On systems, periods and semipositive mappings*（1984），定理 1.1（第 600 页）的特例，[dml.cz/dmlcz/106328](http://dml.cz/dmlcz/106328)；那里不讨论收敛。

证明。记 $\lVert A\rVert$ 为各元平方和的平方根，$\lVert A\rVert_3=(\operatorname{Tr}A^3)^{1/3}$（$A$ 半正定）。

先准备一个不等式。设 $X,Y$ 半正定，$\lVert X\rVert_3=\lVert Y\rVert_3=1$。J.3 单调量一节的恒等式给出 $3\bigl(1-\operatorname{Tr}X^2Y\bigr)=\operatorname{Tr}\bigl[(Y-X)(Y+2X)(Y-X)\bigr]$。又 $Y^2-X^2$ 是 $(Y-X)(X+Y)$ 的对称部分，$X+Y$ 的本征值不超过 $2$，$X+Y\preceq Y+2X$，所以

$$
1-\operatorname{Tr}X^2Y\ \ge\ \tfrac16\lVert Y^2-X^2\rVert^2 .
$$

第 1 条。记第 $n$ 拍的态为 $\rho_n$，$\sigma_n=C\circ\rho_n$，$X_n=\sigma_n/\lVert\sigma_n\rVert_3$，$G_n=X_n^2$，$\mu_n=\lVert C\circ G_n\rVert_3$。则 $C\circ G_n=\mu_nX_{n+1}$，$\rho_{n+1}=G_n/\operatorname{Tr}G_n$，$\ell(\rho_n)=\mu_n^3$。按元乘以实对称的 $C$ 是自伴的，所以

$$
\mu_{n-1}=\operatorname{Tr}\bigl((C\circ G_{n-1})\,G_n\bigr)=\operatorname{Tr}\bigl(G_{n-1}\,(C\circ G_n)\bigr)=\mu_n\operatorname{Tr}\bigl(X_{n-1}^2X_{n+1}\bigr),
$$

$$
\mu_n-\mu_{n-1}=\mu_n\bigl(1-\operatorname{Tr}X_{n-1}^2X_{n+1}\bigr)\ \ge\ \tfrac{\mu_n}6\,d_n^2,\qquad d_n=\lVert G_{n+1}-G_{n-1}\rVert .
$$

不升当且仅当 $X_{n+1}=X_{n-1}$；$\sigma_{n+1}$ 与 $\sigma_{n-1}$ 的迹都是一，所以这就是 $\sigma_{n+1}=\sigma_{n-1}$，于是 $\rho_{n+2}=\rho_n$。上界：$\lvert C_{ij}\rvert\le1$ 给出 $\mu_n\le\lVert C\circ G_n\rVert\le\lVert G_n\rVert=(\operatorname{Tr}X_n^4)^{1/2}\le1$。

第 2 条。若某个 $d_n=0$，轨道从此以二为周期。否则 $\mu_n$ 严格升到某个 $\mu^*$，$d_n\to0$。在 $\operatorname{Tr}X^3,\operatorname{Tr}Y^3>0$ 的对称矩阵对上取实解析函数

$$
F(X,Y)=\frac{\operatorname{Tr}\bigl(X^2\,(C\circ Y^2)\bigr)}{(\operatorname{Tr}X^3)^{2/3}(\operatorname{Tr}Y^3)^{2/3}},\qquad F(X,Y)=F(Y,X),\qquad F(X_{n+1},X_n)=\mu_n .
$$

在 $(X_{n+1},X_n)$ 处，对 $X$ 的梯度是 $2\mu_nX_{n+1}^2-2\mu_nX_{n+1}^2=0$；对 $Y$ 的梯度是 $X_nE+EX_n$，其中 $E=C\circ G_{n+1}-\mu_nX_n=C\circ(G_{n+1}-G_{n-1})-(\mu_n-\mu_{n-1})X_n$。由 $\mu_n-\mu_{n-1}=\operatorname{Tr}\bigl((G_{n+1}-G_{n-1})(C\circ G_n)\bigr)\le d_n$，梯度的范数不超过 $Kd_n$，$K=2(1+\sqrt m)$。

记 $z_n$ 为 $X_{n+1},X_n$ 组成的对，偶数标号的在前；$y_n$ 为相应的 $G$ 的对。从 $y_{n-1}$ 到 $y_n$ 只换掉一个分量，所以 $\lVert y_n-y_{n-1}\rVert=d_n$。$z_n$ 在紧集里，取聚点 $z^*$ 和相应的 $y^*$，$F(z^*)=\mu^*$。Łojasiewicz 梯度不等式给出 $z^*$ 的一个邻域与常数 $L>0$、$\vartheta\in(0,1)$，使 $\lvert F-\mu^*\rvert^{1-\vartheta}\le L\lVert\nabla F\rVert$。记 $r_n=\mu^*-\mu_n>0$，$\kappa=\mu_0/6$，$b=LK/(\vartheta\kappa)$。$z_n$ 在邻域里时，由 $t\mapsto t^\vartheta$ 的凹性，

$$
r_n^\vartheta-r_{n+1}^\vartheta\ \ge\ \vartheta r_n^{\vartheta-1}\,\kappa d_{n+1}^2\ \ge\ \frac{d_{n+1}^2}{b\,d_n},\qquad\text{所以}\qquad d_{n+1}\le\tfrac12d_n+\tfrac b2\bigl(r_n^\vartheta-r_{n+1}^\vartheta\bigr).
$$

从 $n=N$ 起求和，$\sum_{n>N}d_n\le d_N+b\,r_N^\vartheta$。半正定平方根连续，所以 $y_n$ 离 $y^*$ 足够近时 $z_n$ 就在邻域里；取 $N$ 使 $\lVert y_N-y^*\rVert+d_N+b\,r_N^\vartheta$ 足够小，归纳可知此后不出邻域，上面的求和对所有后面的拍成立。于是 $\sum d_n<\infty$，$G_{2k}$ 与 $G_{2k+1}$ 各自收敛，$\operatorname{Tr}G_n\ge\operatorname{Tr}X_n^3=1$ 保证极限不为零，$\rho_{n+1}=G_n/\operatorname{Tr}G_n$ 随之按奇偶各自收敛。一拍连续，所以把两个极限互换。

第 3 条。$C$ 各元非负时，$\langle A,B\rangle=\operatorname{Tr}\bigl(A\,(C\circ B)\bigr)$ 是半正定的双线性形式。记 $q=\operatorname{Tr}\rho\sigma$，$q'=\operatorname{Tr}\bigl(\sigma^2(C\circ\sigma^2)\bigr)$，$t=\operatorname{Tr}\sigma^3$，$t'=\operatorname{Tr}\bigl((C\circ\sigma^2)^3\bigr)$。柯西–施瓦茨不等式给出 $t^2\le q\,q'$，准备好的不等式给出 $q'^3\le t^2t'$。于是 $\Lambda(\rho)=t^2/q^3\le q'^3/t^4\le t'/t^2=\ell(\rho)$，$\Lambda(T\rho)=t'^2/q'^3\ge t'/t^2$。两个极限以二为周期，$\Lambda$ 在其上不变，由 J.3 它们是同一个闭合帧。$C_{ij}=-a$ 时，$i$、$j$ 两槽上对角元为 $\tfrac12$、非对角元为 $\tfrac x2$ 的态给出 $\Lambda=\tfrac12(1+3a^2x^2)^2/(1-ax^2)^3$，一拍把 $x$ 换成 $-2ax/(1+a^2x^2)$；从 $x=1$ 出发，$a<1$ 时 $\lvert x\rvert$ 变小，$\Lambda$ 随 $x^2$ 递增，所以下降。

**两拍循环何时出现（手工推导）。** 只要某个 $C_{ij}=-a<-\tfrac12$，上式中 $x^2=(2a-1)/a^2$ 的态就与 $-x$ 的态逐拍交替。只有两个槽时，这个条件也是必要的。槽更多时不必要：八个槽，$s=(-1,1,\dots,1)$，$C_{ij}=\tfrac25s_is_j$（$i\ne j$），对角元为 $\tfrac18$、非对角元为 $\tfrac1{16}$ 的态与它按 $s$ 变号的态逐拍交替。实矩阵这个条件也不能放宽：$C$ 取复的埃尔米特矩阵 $uu^*$、$\lvert u_i\rvert=1$ 时，纯态的相位每拍转动，任何周期都会出现，$u_2/u_1=\tfrac{3+4i}5$ 时不收敛。

## 尚未证明的部分

- 乘积的帧 $\rho\otimes\rho$ 在均匀去相干下是否几乎都落进对角槽的帧，只有一般的去相干矩阵一节的浮点检验。
- 落进哪一个槽（或哪一个 $\rho$），只有第三节的过半必胜与 $\eta=1$ 的完整规则，没有一般的规则。
- 第四节的三参数族之外，对称的混合的帧（例如在行与镜像上各自平移不变的帧）的归宿没有分类。
