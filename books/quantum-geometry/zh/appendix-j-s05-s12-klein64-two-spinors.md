# J.5.12 单叶是一对旋量：纠缠、贝尔读数与闭合帧的端点 {#sec-klein64-two-spinors}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 与它的子页证明的，都是单叶的态的谱的长时间行为：最大本征值、离平谱的距离、正区、闭合帧。一叶的 $\mathbb R^4=\mathbb H$ 由左乘与右乘自带 $\mathbb C^2\otimes\mathbb C^2$ 的结构：$\mathrm iL_a$ 与 $-\mathrm iR_a$ 是两组互相交换的泡利矩阵，门在这个分解里是局域酉变换，至多再交换两端。那么这些谱的定理，在两个旋量的语言里说的是什么：两端什么时候纠缠，什么时候违背 CHSH 不等式；哪些对每一条门序列成立，哪些只是几乎必然？

答案如下。一叶的态恰是两个旋量上两端边缘都为 $I/2$ 的态，纯态都是最大纠缠态；[J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families) 的 $\mathsf K$ 不差任何符号地就是两个旋量的关联矩阵，九个矩阵 $P_{b,k}$ 都是两体关联；$T_{u,v}$ 是局域酉变换，$J$ 与 $G_{u,v}$ 是交换两端再接局域酉变换，四元数共轭就是交换两端（差一个负号）；$D_\eta$ 是两端按同一个随机数各做一次泡利转动的混合。所以纠缠与贝尔读数都只是谱的函数：并发度是 $\max(0,2\lambda_1-1)$，纠缠当且仅当最大本征值超过 $\tfrac12$；CHSH 组合的最大期望的平方是 $8[(\lambda_1-\lambda_4)^2+(\lambda_2-\lambda_3)^2]$；负区里的态都可分；平谱周围半径 $1/\sqrt3$ 的球里全是可分态，半径锐利。门与 $D_\eta$ 不增加并发度，$\Theta$ 能把可分态变成纠缠态。穿喉之前的振幅表是四个旋量上的向量，三种配对的施密特系数依次是本征值、$\tfrac12$ 连同 $\mathsf K$ 的奇异值的一半、$\lvert\tfrac12-\lambda_t\rvert$，最后一组就是部分转置的读数。顶点族是 Werner 族：$\eta\le\tfrac12$ 时对每个 $p_0>0$ 与每一条门序列最终一直纠缠，$\eta<\eta_{\mathrm{CHSH}}\approx0.4888$ 时最终一直违背 CHSH；$\tfrac12<\eta\le\eta_c(4)$ 时对每一条门序列成立要求 $p_0>x_-$，否则有门序列使它永不纠缠（$p_0<x_-$ 时趋于平谱），所以只是几乎必然；恰在分界处纠缠的拍所占份额几乎必然趋于零，期望个数是 $\sqrt N$ 的量级。

对一般的单叶的态，$0.6\le c<1$ 时最大本征值不小于 $\tfrac{25}{32}$ 的态对每一条门序列永远纠缠且永远违背 CHSH（计算机辅助的证明），所以纠缠持续的门槛 $c_{\mathrm E}^\sharp\le0.6$；$c\ge c_1$ 时最大本征值不低于 $\hat\lambda_+$ 的态同样如此（手工推导）。在根标架上对角、在正区里的态，比之和每拍至多变成两个显式的值中较大的一个，比之和小于一时两个值都取得到；由此，从纯的根线出发，$c\ge c_\flat=0.502068\ldots$ 时对每一条门序列永远有 $\operatorname{conc}>x_*$，$\tfrac12<c<c_\flat$ 时这条下界不成立，$c<c_{\mathrm{sep}}=0.500387\ldots$ 时纯的根线沿某条门序列经过可分的态，$c\ge0.50038775$ 时对每一条门序列永远纠缠（计算机辅助的证明），所以纯的根线保持纠缠的门槛落在宽 $5.6\times10^{-7}$ 的区间里，纠缠持续的门槛严格大于 $\tfrac12$；对正区里的一切态与每一条门序列，$c>0.519000\ldots$ 时最终一直纠缠，$c>0.526820\ldots$ 时 $\liminf\operatorname{conc}\ge x_*$（与纯的根线相同，不能再改进），$c\ge0.55$ 时最终一直违背 CHSH。

几乎必然的读法：$2^{-3/2}\le c<1$ 时正区里的态无穷多次纠缠，$2^{-3/2}\le c<c_{\mathrm{sep}}$ 时也无穷多次可分，$\tfrac12<c<c_\flat$ 时 $\liminf\operatorname{conc}<x_*$；$c<2^{-3/2}$ 时只有有限拍纠缠。J.3 的闭合帧分支在权重 $w=\tfrac12$ 处终止，对每个 $m,k$ 都是；一叶之内这正是可分的边界：等幅闭合帧的上支满足 $(2\lambda_1-1)^2+\tfrac{4(m-1)}{m^2}(\eta/c)^2=1$，两槽时 CHSH 的最大值满足 $\operatorname{chsh}^2=8-4(\eta/c)^2$。两个槽的闭合帧在自己的行下只有一个不稳定方向，就是两个槽的布居差，每拍乘以 $1/c$。

没有证明的有：纠缠持续的最好门槛 $c_{\mathrm E}^\sharp$ 只夹在 $c_{\mathrm{sep}}$ 与 $0.6$ 之间；$c_{\mathrm{sep}}\le c<0.50038775$ 时纯的根线是否对每一条门序列都保持纠缠；不在根标架上对角的纯初态在 $c\ge c_\flat$ 时是否仍有 $\operatorname{conc}\ge x_*$；$c_{\mathrm{sep}}\le c\le0.519000\ldots$ 时正区里的一切态是否对每一条门序列最终一直纠缠（只在三个点上证明了）。详见最后一节。

下面的结论除标明为计算机辅助的证明的几处外，都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导；计算机辅助的证明依赖于程序实现了所述的算法，不是形式验证；用到的文献结果是 Hill–Wootters 的魔基、Wootters 的并发度公式、R. Horodecki、P. Horodecki 与 M. Horodecki 的 CHSH 判据、Peres 与 M. Horodecki、P. Horodecki、R. Horodecki 的部分转置判据，各处标明并给出处；第 5 条的证明另用到莱维零一律与反向的法图引理，出处照 J.5.8；Werner、R. Horodecki 与 M. Horodecki、两篇纠缠提纯的文章只用于命名与对照；引用 J.3、J.3.1、J.5、J.5.3、J.5.4、J.5.8、J.5.9 的地方写明出处；「相对转动」与标明的几处读法是解释；数值（`NUM`）另列。

**记号。** 沿用 J.5：$c=1-\eta$；$D_\eta$；$\Theta(R)=R^2/\operatorname{Tr}R^2$；门 $T_{u,v}(q)=uq\bar v$、$J(q)=\bar q\,i$、$G_{u,v}=J\circ T_{u,v}$ 与八个半整单位的集合 $S$；四元数共轭 $C$；$L_a$、$R_a$、九个矩阵 $P_{b,k}$、系数 $\zeta_{b,k}$、列号 $\epsilon=(1,1,-1)$ 与比特分解里的 $X,Z,W$（「九个矩阵的方阵」）；随动坐标、当拍的行及其马尔可夫链、$E_a$（「随动坐标里的一拍」）；三个模 $m_l$ 与 $Q$（「六个标架上的本征值」）；顶点族的极化 $p$、$\Psi$、$\Phi_4(y)=\Psi(cy)$（「顶点族：只剩一个极化」）；$x_\pm$（结论 5）；$\Lambda$；正区（结论 6）；比 $r_l$、$g$、$r_*$、$x_*=\sqrt{2c-1}/c$、$x^{(i)}$、$\mathcal B_*$（「根标架旁的同步」）；$\varpi$、$\mathcal F$、$\hat\lambda_\pm$、$c_1=\tfrac13(8\sqrt2-9)$（「从顶点到根的通道」第 7 条）。沿用 J.5.3：$\mathsf K_{aa'}=\operatorname{Tr}(\tau L_aR_{a'})$、$\operatorname{rot}(u)$、$\operatorname{cof}$。沿用 J.3：$\Phi_m$、$\eta_c(m)$，闭合帧的块的大小 $m$、$\lambda_+$ 的重数 $k$ 与 $\mu=\lambda_+/\delta$（只在「闭合帧的端点」一节这样用，那里的 $k$ 不是四元数单位，也不是列号），拍中态 $\sigma=D_\eta\rho$，镜像寄存器、振幅表 $\lvert V_\sigma\rangle$、$\Pi_=$、$\Pi_{\ne}$；J.3 记 $\tau=\operatorname{Tr}\sigma^2$，本页的 $\tau$ 照 J.5 是单叶的态，那个数直接写成 $\operatorname{Tr}\sigma^2$。沿用 J.5.9：$z_\circ$、$\mathsf O_N^+$。

本页另引入的记号只在本页有效：$\Sigma^{\mathrm L}_a=\mathrm iL_a$、$\Sigma^{\mathrm R}_a=-\mathrm iR_a$（$a\in\{i,j,k\}$）；$\mathbb C^2$ 上的泡利矩阵 $\mathrm p_i,\mathrm p_j,\mathrm p_k$（依次是通常的 $x,y,z$ 三个，$\mathrm p_k=\operatorname{diag}(1,-1)$），基 $\lvert0\rangle,\lvert1\rangle$ 与同构 $\mathsf M$；单叶的态的本征值 $\lambda_1\ge\lambda_2\ge\lambda_3\ge\lambda_4$；并发度 $\operatorname{conc}$ 与 CHSH 组合的最大期望 $\operatorname{chsh}$；对右端的部分转置 $\mathrm T_{\mathrm R}$；四个旋量 $\mathrm L,\mathrm R,\mathrm L',\mathrm R'$，向量 $\lvert\Omega\rangle$，单态 $\lvert\mathrm s_0\rangle$ 与三重态 $\lvert\mathrm s_a\rangle$；$\eta_{\mathrm{CHSH}}$；闭合帧上的权重 $w$；纯态的系数矩阵 $\mathsf K(q)$；门槛 $c_{\mathrm E}^\sharp$；根标架上的 $\beta$、比之和 $\varsigma$、$\varsigma_\pm$ 与两个门槛 $c_\flat$、$c_{\mathrm{sep}}$（「一般的单叶态」第 3 条），一拍的界 $S_1$ 与两个门槛 $c_{(1)}'$、$c_{(1)}$（同处 (b)；它们与 J.5 的 $c_1$ 不是同一个量），块的坐标 $\mathsf T$、$\mathsf d_1$、$\mathsf d_2$、$\mathsf E$（同节第 5 条的证明）；这里的 $\varsigma$、$\varsigma_\pm$、$\beta$ 与 J.5 的 $\varsigma_0$、$\varsigma_*$ 以及 J.5.3 的 $\beta$、$\varsigma_*$ 不是同一个量。

## 一叶的四维就是两个旋量

**两组泡利三元组（手工推导；魔基是文献结果）。**

1. $\Sigma^{\mathrm L}_a$、$\Sigma^{\mathrm R}_a$ 都是厄米矩阵，平方为 $I$；$\Sigma^{\mathrm L}_i\Sigma^{\mathrm L}_j=\mathrm i\,\Sigma^{\mathrm L}_k$，$\Sigma^{\mathrm R}_i\Sigma^{\mathrm R}_j=\mathrm i\,\Sigma^{\mathrm R}_k$，及其轮换；两组互相交换，并且 $\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'}=L_aR_{a'}$。所以两组都是右手的泡利三元组，有唯一（差一个相位）的酉映射 $\mathsf M:\mathbb C^4\to\mathbb C^2\otimes\mathbb C^2$，使 $\mathsf M\Sigma^{\mathrm L}_a\mathsf M^\dagger=\mathrm p_a\otimes I_2$，$\mathsf M\Sigma^{\mathrm R}_a\mathsf M^\dagger=I_2\otimes\mathrm p_a$：$\Sigma^{\mathrm L}$ 只作用在第一个因子（左旋量），$\Sigma^{\mathrm R}$ 只作用在第二个（右旋量）。取定相位后，四个坐标的像是

   $$
   \mathsf M1=\tfrac1{\sqrt2}\bigl(\lvert01\rangle-\lvert10\rangle\bigr),\quad \mathsf Mi=\tfrac{\mathrm i}{\sqrt2}\bigl(\lvert00\rangle-\lvert11\rangle\bigr),\quad \mathsf Mj=\tfrac1{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr),\quad \mathsf Mk=-\tfrac{\mathrm i}{\sqrt2}\bigl(\lvert01\rangle+\lvert10\rangle\bigr),
   $$

   四个贝尔态各乘一个相位，这就是文献里的“魔基”（与 Hill–Wootters 的写法只差次序与一个符号）。
2. 门。单位四元数 $u=u_0+u_1i+u_2j+u_3k$ 的左乘是 $\mathsf ML_u\mathsf M^\dagger=(u_0-\mathrm i\,\vec u\cdot\vec{\mathrm p})\otimes I_2$，右乘 $R_{\bar v}$ 是 $I_2\otimes(v_0-\mathrm i\,\vec v\cdot\vec{\mathrm p})$，两者都在 $\mathrm{SU}(2)$ 里；所以 $T_{u,v}=L_uR_{\bar v}$ 是局域酉变换。$\mathsf MC\mathsf M^\dagger=-\mathrm{SWAP}$：四元数共轭就是交换两端，差一个负号。于是 $\mathsf MJ\mathsf M^\dagger=-\mathrm i\,(I_2\otimes\mathrm p_i)\,\mathrm{SWAP}$，$G_{u,v}$ 是交换两端再接局域酉变换，行列式为 $-1$。$\mathbb R^4$ 的每个转动都是某个 $L_uR_{\bar v}$（J.5.3「按左右指标排」末段），所以都是局域的；行列式为 $-1$ 的正交变换都是一个转动乘以 $C$，即交换两端再接局域酉变换。
3. 一叶的态恰是两端边缘都为 $I/2$ 的态。$\mathbb C^4$ 上的厄米矩阵对十六个两两正交的厄米矩阵 $I$、$\Sigma^{\mathrm L}_a$、$\Sigma^{\mathrm R}_a$、$\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'}$ 展开，系数为实数。实对称的 $\tau$ 与纯虚反对称的 $\Sigma^{\mathrm L}_a=\mathrm iL_a$ 的迹内积为零，所以两端的边缘都是 $I/2$；反过来，两端边缘为 $I/2$ 的厄米矩阵只剩 $I$ 与九个 $\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'}=L_aR_{a'}$，后者是实对称的，所以它是实对称矩阵。维数也对上：$1+9=10$。“在这个基下为实”这一条因此不是另加的条件。纯态的两个边缘都是 $I/2$，所以一叶的每个纯态都是最大纠缠态；十二条顶点线与十二条根线在 $\mathsf K$ 里的归属见 J.5.3「按左右指标排」第 4 条。
4. 关联矩阵。$\mathsf K_{aa'}=\operatorname{Tr}(\tau L_aR_{a'})=\operatorname{Tr}(\tau\,\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'})=\operatorname{Tr}\bigl(\mathsf M\tau\mathsf M^\dagger\,\mathrm p_a\otimes\mathrm p_{a'}\bigr)$，不差任何符号地就是两个旋量的关联矩阵，$\mathsf M\tau\mathsf M^\dagger=\tfrac14\bigl(I+\sum_{a,a'}\mathsf K_{aa'}\,\mathrm p_a\otimes\mathrm p_{a'}\bigr)$。纯态的 $\mathsf K=-\operatorname{rot}(q)$ 行列式为 $-1$（J.5.3 第 4 条），与“最大纠缠态在两端都取右手标架时关联矩阵的行列式为 $-1$”一致。这类两端边缘为 $I/2$ 的态在文献里叫 T 态。$\widehat\Theta(\mathsf K)$ 的余子式闭式、门在 $\mathsf K$ 上的作用、奇异值与 $Q$ 都在 J.5.3「按左右指标排」第 2、3、5 条，这里只是换了读法。
5. 九个矩阵都是两体关联。$P_{b,k}=\pm L_aR_{a'}=\pm\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'}$，经过 $\mathsf M$ 是 $\pm\mathrm p_a\otimes\mathrm p_{a'}$，符号与指标照「九个矩阵的方阵」第 4 条（那里已经说了行是偶置换、列是奇置换）。不带符号时，一条偶置换线上的三个 $\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{\pi(a)}$ 之积是 $-I$，奇置换线上是 $+I$。所以，无论九个符号怎样取，只要三行的乘积都是 $+I$，九个符号之积按行算就是 $(-1)^3$，按列算就是三列乘积的符号之积，三列乘积里必有奇数个 $-I$：列号 $\epsilon=(1,1,-1)$ 的乘积为 $-1$ 是被迫的，这就是 Mermin–Peres 方阵的奇偶性。在比特分解里方阵含单比特算符，在这里九个全是两体关联；两种分解由 $\mathsf M$ 酉等价，但不是局域等价的。

证明。第 1 条：$L_a^2=R_a^2=-I$，$L_iL_j=L_k$，$R_iR_j=-R_k$（$R_iR_jq=qji$），$L$ 与 $R$ 交换，代入即得。有了两组交换的右手三元组，取 $\Sigma^{\mathrm L}_k$、$\Sigma^{\mathrm R}_k$ 的公共 $(+1,+1)$ 本征向量（四个联合本征空间都是一维的，因为 $\tfrac14(I\pm\Sigma^{\mathrm L}_k)(I\pm\Sigma^{\mathrm R}_k)$ 的迹为一）作 $\lvert00\rangle$ 的原像，用两端的降算子 $\tfrac12(\Sigma_i-\mathrm i\Sigma_j)$ 造出其余三个，就得到 $\mathsf M$；四个像逐个代入验证（精确算术）。第 2 条：$L_u=u_0I+\sum_au_aL_a=u_0I-\mathrm i\sum_au_a\Sigma^{\mathrm L}_a$，$R_{\bar v}=v_0I-\sum_av_aR_a=v_0I-\mathrm i\sum_av_a\Sigma^{\mathrm R}_a$。$C$ 在 $\mathsf M1$ 上是 $+1$、在其余三个上是 $-1$，而 $\mathsf M1$ 是单态（交换下反对称），其余三个是三重态（对称），所以 $\mathsf MC\mathsf M^\dagger=-\mathrm{SWAP}$；$J=R_iC$，$R_i=\mathrm i\,\Sigma^{\mathrm R}_i$。第 3 条：十六个矩阵两两的乘积是另一个（差一个相位）或其迹为零，迹内积是 $4\delta$；$\operatorname{Tr}(\tau L_a)=0$ 因为 $\tau$ 对称、$L_a$ 反对称。第 5 条：$\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{\pi(a)}$ 三项之积是 $\bigl(\Sigma^{\mathrm L}_{a_1}\Sigma^{\mathrm L}_{a_2}\Sigma^{\mathrm L}_{a_3}\bigr)\bigl(\Sigma^{\mathrm R}_{\pi(a_1)}\Sigma^{\mathrm R}_{\pi(a_2)}\Sigma^{\mathrm R}_{\pi(a_3)}\bigr)$，右手三元组按 $(a_1,a_2,a_3)$ 的次序之积是 $\mathrm i$ 乘以这个排列的符号，两个因子之积是 $-\operatorname{sgn}(\pi)\,I$；逐格的符号与乘积另用精确算术核对过。

魔基是文献结果，不在本书形式化：S. Hill 与 W. K. Wootters，*Entanglement of a pair of quantum bits*，Phys. Rev. Lett. 78，5022（1997），[10.1103/PhysRevLett.78.5022](https://doi.org/10.1103/PhysRevLett.78.5022)。“T 态”的名字取自 R. Horodecki 与 M. Horodecki，*Information-theoretic aspects of inseparability of mixed states*，Phys. Rev. A 54，1838（1996），[10.1103/PhysRevA.54.1838](https://doi.org/10.1103/PhysRevA.54.1838)，这里只用名字。

**去相干是同一个随机数的两次泡利转动（手工推导）。** 共轭 $q\mapsto gq\bar g$（$g=i,j,k$）在坐标 $1,i,j,k$ 下依次是 $\operatorname{diag}(1,1,-1,-1)$、$\operatorname{diag}(1,-1,1,-1)$、$\operatorname{diag}(1,-1,-1,1)$，等于 $-\Sigma^{\mathrm L}_g\Sigma^{\mathrm R}_g$。四个对角符号矩阵的对角元排成一个哈达玛矩阵，对共轭取平均就是取对角部分，所以

$$
D_\eta(\tau)=c\,\tau+\eta\cdot\tfrac14\Bigl(\tau+\sum_{g\in\{i,j,k\}}\bigl(\Sigma^{\mathrm L}_g\Sigma^{\mathrm R}_g\bigr)\,\tau\,\bigl(\Sigma^{\mathrm L}_g\Sigma^{\mathrm R}_g\bigr)\Bigr):
$$

以权重 $c+\tfrac\eta4,\tfrac\eta4,\tfrac\eta4,\tfrac\eta4$ 混合四个局域酉变换 $I$、$\mathrm p_i\otimes\mathrm p_i$、$\mathrm p_j\otimes\mathrm p_j$、$\mathrm p_k\otimes\mathrm p_k$，即两端按同一个随机数各绕同一条轴转半圈。同样的式子对六条线的每一条成立：$\tfrac14\bigl(\tau+\sum_{O}O\tau O\bigr)$（$O$ 取遍那条线上的三个矩阵）就是向 $I$ 与那条线张成的空间的正交投影，也就是在那个标架上取对角部分（精确核对）。第 $b$ 行的三个矩阵是 $\pm\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{\pi(a)}$，$\pi$ 是那一行的偶置换，所以随动坐标里的 $E_b$ 是两端按同一个随机数转半圈，只是右端的轴按 $\pi$ 换了名字（第 1 行是恒等，另两行是三轮换）；根标架上的去相干是奇置换的同一件事。行与列的不对称不来自去相干的形式，而来自两件事：计算基恰是一个顶点标架（第 1 行）；门把顶点标架换成顶点标架（J.5「门在方阵上的作用」）。

**当拍的行在 $2T/Q_8$ 上（手工推导）。** 二十四个单位组成二元四面体群 $2T$，$Q_8=\{\pm1,\pm i,\pm j,\pm k\}$ 是正规子群，商是 $\mathbb Z_3$；三个陪集恰是三个顶点标架（轴标架是 $Q_8$，两个半整标架各是一个陪集），$S$ 的八个元四个在一个非零陪集里、四个在另一个里。记 $[h]$ 为 $h$ 所在的陪集。$G_{u,v}(h)=\overline{uh\bar v}\,i=v\bar h\bar u\,i$，所以 $G_{u,v}$ 在陪集上不是平移，而是反射 $x\mapsto[v]-[u]-x$（$[i]=0$，$[\bar h]=-[h]$；对 $64$ 个门与 $24$ 个单位精确核对）。以轴标架为 $0$，当拍的行满足 $a_n=a_{n-1}+(-1)^{n-1}\bigl([v_n]-[u_n]\bigr)$，$a_0=0$：步长的符号逐拍交替。$[v]-[u]$ 的分布是 $0$ 占 $\tfrac12$、$\pm1$ 各占 $\tfrac14$，关于零对称，所以符号交替不改变分布，留在原行的概率 $\tfrac12$、换到另两行各 $\tfrac14$，与 J.5 相同。

## 谱的读数

记 $m_1=\lambda_1+\lambda_2-\lambda_3-\lambda_4$，$m_2=\lambda_1-\lambda_2+\lambda_3-\lambda_4$，$m_3=\lambda_1-\lambda_2-\lambda_3+\lambda_4$：这是 J.5「六个标架上的本征值」以最大本征值的向量作标号 $0$ 时的三个模，$m_1\ge m_2\ge\lvert m_3\rvert$（$m_1-m_2=2(\lambda_2-\lambda_3)$，$m_2\mp m_3$ 是 $2(\lambda_3-\lambda_4)$ 与 $2(\lambda_1-\lambda_2)$）。

**纠缠与贝尔读数都只是谱的函数（手工推导，用到文献结果）。** 设 $\tau$ 是单叶的态。

1. 局域等价于贝尔对角态。有单位四元数 $u,v$，使 $T_{u,v}^{-1}\tau\,T_{u,v}^{-\top}$ 在坐标 $1,i,j,k$ 上对角，对角元就是 $\tau$ 的本征值；经过 $\mathsf M$，它是以本征值为权重的四个贝尔态的混合。$\mathsf K$ 的奇异值是 $m_1,m_2,\lvert m_3\rvert$，$\det\mathsf K=-m_1m_2m_3$。
2. 部分转置。$(\mathsf M\tau\mathsf M^\dagger)^{\mathrm T_{\mathrm R}}$ 的本征值是 $\tfrac12-\lambda_1,\dots,\tfrac12-\lambda_4$。所以 $\tau$ 纠缠（$\mathsf M\tau\mathsf M^\dagger$ 不是乘积态的凸组合）当且仅当 $\lambda_1>\tfrac12$。
3. 并发度 $\operatorname{conc}(\tau)=\max(0,2\lambda_1-1)$。
4. CHSH。两端各取两个 $\pm1$ 值的测量 $A,A'$ 与 $B,B'$，记 $\operatorname{chsh}(\tau)$ 为 $\operatorname{Tr}\bigl(\tau(AB+AB'+A'B-A'B')\bigr)$ 的最大值。则

   $$
   \operatorname{chsh}(\tau)^2=4\bigl(m_1^2+m_2^2\bigr)=8\bigl[(\lambda_1-\lambda_4)^2+(\lambda_2-\lambda_3)^2\bigr],
   $$

   违背 CHSH 不等式当且仅当方括号大于 $\tfrac12$；纯态是 $2\sqrt2$。给定 $\lambda_1\ge\tfrac14$ 时 $\operatorname{chsh}(\tau)\ge\tfrac{2\sqrt2}3(4\lambda_1-1)$，在 $\lambda_2=\lambda_3=\lambda_4$ 时取等。秩为二的贝尔对角态 $(\tfrac{1+x}2,\tfrac{1-x}2,0,0)$ 有 $\operatorname{conc}=x$、$\operatorname{chsh}=2\sqrt{1+x^2}$，对每个 $x>0$ 都违背。
5. 负区里都是可分态。称 $\lambda_1+\lambda_4\le\lambda_2+\lambda_3$（即 $m_3\le0$）的态在负区里；结论 6 的正区就是 $m_3>0$，在那里 $\det\mathsf K<0$，与纯态同号。$m_3\le0$ 给出 $\lambda_1+\lambda_4\le\tfrac12$，从而 $\lambda_1\le\tfrac12$：负区（含边界）里的态都可分，纠缠的态都在正区里。

证明。第 1 条：由 J.5.3「按左右指标排」第 5 条，$\mathsf K=-U_1\operatorname{diag}(m')\,U_2^{\!\top}$，$U_1,U_2$ 是转动；每个转动都是某个 $\operatorname{rot}(u)$（绕单位轴 $n$ 转 $\theta$ 取 $u=\cos\tfrac\theta2+n\sin\tfrac\theta2$），而 $T_{u,v}$ 把 $\mathsf K$ 换成 $\operatorname{rot}(u)\mathsf K\operatorname{rot}(v)^{\!\top}$（同处第 3 条）。所以有 $T_{u,v}$ 使共轭之后 $\mathsf K=-\operatorname{diag}(m')$，这时 $\tau$ 只含 $L_iR_i$、$L_jR_j$、$L_kR_k$，即方阵第 1 行，在轴标架上对角；本征值不变。轴标架上的三个模就是 $m'$（J.5.3 同处），换一个向量作标号 $0$ 只是同时改变两个模的符号，所以 $\{\lvert m'_l\rvert\}=\{m_1,m_2,\lvert m_3\rvert\}$，$\det\mathsf K=-m'_1m'_2m'_3=-m_1m_2m_3$。第 2 条：转置把 $\mathrm p_j$ 变号、不动 $\mathrm p_i,\mathrm p_k$，所以部分转置仍只含 $\mathrm p\otimes\mathrm p$ 项，系数矩阵是 $\mathsf K\operatorname{diag}(1,-1,1)$；照第 1 条把它对角化，模中有一个变号，由逆沃尔什变换，本征值从 $\lambda_t$ 变成 $\tfrac12-\lambda_t$。两个量子比特上，部分转置半正定是可分的必要条件（Peres），也是充分条件（M. Horodecki、P. Horodecki、R. Horodecki）。第 3 条：对 $\rho=\mathsf M\tau\mathsf M^\dagger$，$(\mathrm p_j\otimes\mathrm p_j)\bar\rho(\mathrm p_j\otimes\mathrm p_j)=\rho$，因为 $\mathrm p_j\bar{\mathrm p}_a\mathrm p_j=-\mathrm p_a$、两端的负号相消、$\mathsf K$ 是实的、没有单旋量项。所以 Wootters 公式里 $\rho\tilde\rho=\rho^2$，平方根的本征值就是 $\lambda_t$，$\operatorname{conc}=\max(0,\lambda_1-\lambda_2-\lambda_3-\lambda_4)$。第 4 条：Horodecki 判据说 $\operatorname{chsh}$ 是关联矩阵最大两个奇异值的平方和的平方根的两倍；由第 1 条是 $2\sqrt{m_1^2+m_2^2}$，又 $m_1^2+m_2^2=2[(\lambda_1-\lambda_4)^2+(\lambda_2-\lambda_3)^2]$。下界：$\lambda_4\le\tfrac13(1-\lambda_1)$，所以 $\lambda_1-\lambda_4\ge\tfrac13(4\lambda_1-1)$，再丢掉 $(\lambda_2-\lambda_3)^2$。第 5 条：四个本征值之和为一。

所用的文献结果，未在本书形式化：W. K. Wootters，*Entanglement of formation of an arbitrary state of two qubits*，Phys. Rev. Lett. 80，2245（1998），[10.1103/PhysRevLett.80.2245](https://doi.org/10.1103/PhysRevLett.80.2245)（并发度公式）；R. Horodecki、P. Horodecki 与 M. Horodecki，*Violating Bell inequality by mixed spin-1/2 states: necessary and sufficient condition*，Phys. Lett. A 200，340（1995）（CHSH 判据）；A. Peres，*Separability criterion for density matrices*，Phys. Rev. Lett. 77，1413（1996），[10.1103/PhysRevLett.77.1413](https://doi.org/10.1103/PhysRevLett.77.1413)；M. Horodecki、P. Horodecki 与 R. Horodecki，*Separability of mixed states: necessary and sufficient conditions*，Phys. Lett. A 223，1（1996）（部分转置判据的两半）。

**平谱旁的可分球（手工推导）。** $\lvert\zeta\rvert\le1/\sqrt3$（即纯度不超过 $\tfrac13$）的单叶的态都可分，半径不能放大。证明：记 $d=\lambda-\tfrac14(1,1,1,1)$，$\sum_td_t=0$，$\lvert d\rvert^2=\sum_t\lambda_t^2-\tfrac14=\tfrac14\lvert\zeta\rvert^2$；和为零的四维向量的最大分量不超过 $\sqrt{3/4}\,\lvert d\rvert$，所以 $\lambda_1\le\tfrac14+\tfrac{\sqrt3}4\lvert\zeta\rvert\le\tfrac12$。极化为 $p$ 的顶点族的态有 $\lvert\zeta\rvert=\sqrt3\,p$、$\lambda_1=\tfrac14(1+3p)$：$p=\tfrac13$ 恰在边界上，$p>\tfrac13$ 就纠缠，所以半径锐利。推论：[J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论三对每一条门序列保证的公共下界 $\liminf_n\lvert\zeta(n)\rvert\ge z_\circ(c)$ 满足 $z_\circ\le1/\sqrt3$（同处第 3 条），落在这个球里，所以它从不足以保证纠缠。

**一拍里的三步对纠缠做什么（手工推导；末句是解释）。** 门是局域酉变换与交换两端，不改变谱，也就不改变 $\operatorname{conc}$ 与 $\operatorname{chsh}$。$D_\eta$ 是局域酉变换的凸组合；最大本征值是凸函数，$\operatorname{chsh}$ 是一族线性函数的上确界，也是凸的，两者都在局域酉变换下不变，所以 $D_\eta$ 不增加 $\lambda_1$，不增加 $\operatorname{conc}$，也不增加 $\operatorname{chsh}$。$\Theta$ 不是线性映射：$\Theta(\tau)$ 纠缠当且仅当 $\lambda_1^2>\lambda_2^2+\lambda_3^2+\lambda_4^2$。例：谱 $(\tfrac25,\tfrac15,\tfrac15,\tfrac15)$ 可分，$\Theta$ 之后是 $(\tfrac47,\tfrac17,\tfrac17,\tfrac17)$，$\operatorname{conc}=\tfrac17$：$\Theta$ 能把可分态变成纠缠态。分界 $c=2^{-3/2}$ 是平谱处线性化的门槛（结论 3），在平谱旁可分球的内部，所以它不是纠缠的门槛；这是解释。

## 穿喉在四个旋量上：振幅表的三种配对

[J.3「一拍做得出来」](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)把拍中态 $\sigma$ 读作槽与镜像寄存器上的振幅表 $\lvert V_\sigma\rangle=\sum_{s,t}\sigma_{st}\,e_s\otimes e_t$，丢掉镜像寄存器就是 $\Theta(\sigma)$。一叶之内，槽是两个旋量 $\mathrm L,\mathrm R$，镜像寄存器是另一对 $\mathrm L',\mathrm R'$；镜像上的两组泡利三元组就是同样的 $\Sigma^{\mathrm L}_a$、$\Sigma^{\mathrm R}_a$ 作用在镜像那一份上，经过同一个 $\mathsf M$。$\sigma$ 也是单叶的态，它的本征值记为 $\lambda_t$，系数矩阵记为 $\mathsf K(\sigma)$。

**三种配对（手工推导，用到上一节的文献结果）。**

1. 槽与镜像之间的最大纠缠向量是两个单态之积。$\lvert\Omega\rangle=\sum_te_t\otimes e_t$ 满足 $(\Sigma^{\mathrm L}_a\otimes I+I\otimes\Sigma^{\mathrm L}_a)\lvert\Omega\rangle=0$ 与 $(\Sigma^{\mathrm R}_a\otimes I+I\otimes\Sigma^{\mathrm R}_a)\lvert\Omega\rangle=0$，所以 $\lvert\Omega\rangle=2\,\lvert\mathrm s_0\rangle_{\mathrm{LL'}}\lvert\mathrm s_0\rangle_{\mathrm{RR'}}$，$\lvert\mathrm s_0\rangle=\tfrac1{\sqrt2}\bigl(\lvert01\rangle-\lvert10\rangle\bigr)$ 是单态。对每个实正交矩阵 $O$ 有 $(O\otimes O)\lvert\Omega\rangle=\lvert\Omega\rangle$，在这里就是单态的转动不变性。
2. 左左′｜右右′。记三重态 $\lvert\mathrm s_a\rangle=(\mathrm p_a\otimes I_2)\lvert\mathrm s_0\rangle$。则

   $$
   \lvert V_\sigma\rangle=(\sigma\otimes I)\lvert\Omega\rangle=\tfrac12\Bigl(\lvert\mathrm s_0\rangle_{\mathrm{LL'}}\lvert\mathrm s_0\rangle_{\mathrm{RR'}}+\sum_{a,a'}\mathsf K(\sigma)_{aa'}\,\lvert\mathrm s_a\rangle_{\mathrm{LL'}}\lvert\mathrm s_{a'}\rangle_{\mathrm{RR'}}\Bigr),
   $$

   在（单态，三个三重态）的基里系数矩阵是 $\tfrac12\bigl(1\oplus\mathsf K(\sigma)\bigr)$，施密特系数是 $\tfrac12$ 与 $\mathsf K(\sigma)$ 的奇异值的一半。
3. 槽｜镜像：施密特系数是 $\lambda_1,\dots,\lambda_4$。交叉的配对（左右′｜左′右）：系数矩阵是 $(I_2\otimes\mathrm p_j)\,(\mathsf M\sigma\mathsf M^\dagger)^{\mathrm T_{\mathrm R}}\,(\mathrm p_j\otimes I_2)$，两个 $\mathrm p_j$ 分别作用在右′与左′上，施密特系数是 $\lvert\tfrac12-\lambda_t\rvert$。三组的平方和相等：$\sum_t\lambda_t^2=\tfrac14\bigl(1+\lVert\mathsf K(\sigma)\rVert^2\bigr)=\sum_t(\tfrac12-\lambda_t)^2$，后一个等号用到 $\sum_t\lambda_t=1$。
4. 读法。三组数依次是谱、关联矩阵与部分转置三种读法。纯态当且仅当槽｜镜像是乘积；平谱当且仅当左左′｜右右′是乘积；可分的边界 $\lambda_1=\tfrac12$ 当且仅当交叉配对的施密特秩小于 $4$，纠缠当且仅当部分转置的本征值 $\tfrac12-\lambda_1$ 为负。穿喉就是把槽｜镜像这一组系数的平方读成下一个态的本征值。

证明。第 1 条：$\Sigma^{\mathrm L}_a=\mathrm iL_a$ 是纯虚反对称的，而 $(Y\otimes I)\lvert\Omega\rangle=(I\otimes Y^{\!\top})\lvert\Omega\rangle$，所以 $(\Sigma^{\mathrm L}_a\otimes I)\lvert\Omega\rangle=-(I\otimes\Sigma^{\mathrm L}_a)\lvert\Omega\rangle$；两个旋量上总自旋为零的向量只有单态，四个旋量上左左′与右右′的总自旋都为零的向量只有两个单态之积；系数 $2$ 由范数 $\langle\Omega\vert\Omega\rangle=4$ 与 $\mathsf M$ 的相位定出（精确核对）。$(O\otimes O)\lvert\Omega\rangle=\sum_tOe_t\otimes Oe_t=\lvert\Omega\rangle$。第 2 条：$\sigma=\tfrac14\bigl(I+\sum\mathsf K(\sigma)_{aa'}\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'}\bigr)$，把 $\Sigma^{\mathrm L}_a\Sigma^{\mathrm R}_{a'}\otimes I$ 作用在两个单态之积上；$\lvert\mathrm s_0\rangle,\lvert\mathrm s_a\rangle$ 是规范正交基，因为单态的边缘是 $I_2/2$、$\langle\mathrm s_0\vert\mathrm p_a\mathrm p_b\otimes I_2\vert\mathrm s_0\rangle=\delta_{ab}$。第 3 条：$\lvert V_\sigma\rangle$ 的系数矩阵就是 $\sigma$。交叉配对：在四个旋量的指标里，$\lvert\Omega\rangle$ 是两个单态之积，单态的系数是 $\tfrac1{\sqrt2}\mathrm i\,\mathrm p_j$，所以 $\lvert V_\sigma\rangle$ 的分量是 $\mathsf M\sigma\mathsf M^\dagger$ 的矩阵元，右端的两个指标在镜像一侧各经过一次 $\mathrm p_j$；按左右′｜左′右重排，行指标是（左，右′）、列指标是（左′，右），这正是对右端的部分转置（等式另用精确算术核对过）。它的本征值是 $\tfrac12-\lambda_t$（上一节第 2 条），所以奇异值是 $\lvert\tfrac12-\lambda_t\rvert$；平方和由 $\sum_t\lambda_t^2=\tfrac14(1+\lvert\zeta\rvert^2)$ 与 $\lvert\zeta\rvert=\lVert\mathsf K\rVert$ 得到。第 4 条：秩一当且仅当只有一个系数不为零；$\mathsf K(\sigma)=0$ 当且仅当平谱；$\lambda_1\ge\lambda_2$ 且 $\lambda_1+\lambda_2\le1$，所以 $\tfrac12-\lambda_t=0$ 对某个 $t$ 成立当且仅当 $\lambda_1=\tfrac12$；$\Theta(\sigma)=\sigma^2/\operatorname{Tr}\sigma^2$，而槽｜镜像的施密特系数就是 $\sigma$ 的本征值。

**标签相等的投影是四体奇偶的公共本征空间（手工推导；对照是解释）。** 一叶之内，J.3 的 $\Pi_==\sum_t(e_t\otimes e_t)(e_t\otimes e_t)^{\!\top}$ 满足

$$
\Pi_==\tfrac14\Bigl(I+\sum_{g\in\{i,j,k\}}\bigl(\Sigma^{\mathrm L}_g\Sigma^{\mathrm R}_g\bigr)\otimes\bigl(\Sigma^{\mathrm L}_g\Sigma^{\mathrm R}_g\bigr)\Bigr),
$$

因为方阵第 1 行的三个矩阵是 $-\Sigma^{\mathrm L}_g\Sigma^{\mathrm R}_g$，连同 $I$ 在计算基上的对角元排成哈达玛矩阵。三个四体算符 $\mathrm p_g\otimes\mathrm p_g\otimes\mathrm p_g\otimes\mathrm p_g$ 两两交换，生成克莱因四元群，$\Pi_=$ 是它们的公共 $+1$ 本征空间（四维）上的投影；J.3 的滤波是 $\Pi_=+c\,\Pi_{\ne}=cI+\eta\,\Pi_=$。对照（解释）：两份拷贝的纠缠提纯递推在两端各做一次受控非门（左控左′、右控右′），再测量并比较第二对的结果；受控非门把靶上的 $\mathrm p_k$ 共轭成控制与靶上的 $\mathrm p_k\otimes\mathrm p_k$，所以比较的结果就是一个四体奇偶 $\mathrm p_k^{\otimes4}$，而这一步是两侧各自的操作加经典通信，不能从可分态造出纠缠。这里的滤波要求两个独立的奇偶，跨左左′｜右右′的算子施密特秩是 $4$，不是两侧各自的滤波之积。两种递推见 C. H. Bennett、G. Brassard、S. Popescu、B. Schumacher、J. A. Smolin 与 W. K. Wootters，Phys. Rev. Lett. 76，722（1996），[10.1103/PhysRevLett.76.722](https://doi.org/10.1103/PhysRevLett.76.722)；D. Deutsch、A. Ekert、R. Jozsa、C. Macchiavello、S. Popescu 与 A. Sanpera，Phys. Rev. Lett. 77，2818（1996），[10.1103/PhysRevLett.77.2818](https://doi.org/10.1103/PhysRevLett.77.2818)（文献结果，只用于对照，未在本书形式化）。

## 顶点族是 Werner 族

顶点族 $\tau=(1-p)\,I/4+p\,qq^{\!\top}$ 的谱是 $\tfrac14(1+3p),\tfrac14(1-p),\tfrac14(1-p),\tfrac14(1-p)$。$qq^{\!\top}$ 是最大纠缠的纯态，所以这一族局域等价于 Werner 族（R. F. Werner，Phys. Rev. A 40，4277（1989），[10.1103/PhysRevA.40.4277](https://doi.org/10.1103/PhysRevA.40.4277)，只用名字）。由上一节，$0\le p\le1$ 时 $\operatorname{conc}=\max\bigl(0,\tfrac12(3p-1)\bigr)$、$\operatorname{chsh}=2\sqrt2\,p$：纠缠当且仅当 $p>\tfrac13$，违背 CHSH 当且仅当 $p>1/\sqrt2$。结论 5 的 $x_\pm=\tfrac13\bigl(1\pm\sqrt{4-3\eta^2/c^2}\bigr)$（因为 $4c^2-3(1-c)^2=c^2+6c-3$），$x_+>\tfrac13$ 当且仅当 $\eta<\eta_c(4)$。记

$$
\eta_{\mathrm{CHSH}}=\frac{\vartheta_{\mathrm C}}{1+\vartheta_{\mathrm C}},\qquad \vartheta_{\mathrm C}=\sqrt{\sqrt2-\tfrac12},\qquad \eta_{\mathrm{CHSH}}=0.48879049383297765\ldots,
$$

它是 $x_+=1/\sqrt2$ 的解：$x_+>1/\sqrt2$ 当且仅当 $\eta^2/c^2<\sqrt2-\tfrac12$。

**纠缠的相图（手工推导）。** 设 $0<p_0\le1$，$0<\eta<1$。

1. $\eta>1-2^{-3/2}$：几乎必然 $p_n\to0$，从某一拍起永远可分、不违背 CHSH（结论 5 第 1 条）。
2. $\eta_c(4)<\eta\le1-2^{-3/2}$：几乎必然 $\liminf p_n=0$、$\limsup p_n=1$（结论 5 第 2、4 条），所以纠缠与 CHSH 的违背几乎必然各自无穷多次消失又重现。恰在分界 $c=2^{-3/2}$ 处更多一点：纠缠的拍（$p_n>\tfrac13$）所占的份额几乎必然趋于零，前 $N$ 拍里纠缠的拍数 $\mathsf O_N^+(\tfrac13)$ 的期望是 $\sqrt N$ 的量级（J.5.9 结论八第 2、4 条：概率为一的事件上 $\tfrac1N\mathsf O_N(\varepsilon)\to0$；下界的主项是 $\tfrac3{16}\sqrt N$，上界是 $\sqrt{\mathsf C_{\mathrm o}N}/\mathsf m_{1/3}$）。
3. $\tfrac12<\eta\le\eta_c(4)$：几乎必然最终一直纠缠，$\liminf\operatorname{conc}=\tfrac12(3x_+-1)$；$x_+<\tfrac23<1/\sqrt2$，所以 CHSH 的违背几乎必然无穷多次消失又重现。对每一条门序列：$p_0>x_-$ 时最终一直纠缠（$\eta=\eta_c(4)$ 时 $x_\pm=\tfrac13$，$p_0>\tfrac13$ 推出每一拍都纠缠）；$p_0\le x_-$ 时不成立，每拍都走到半整顶点的门序列给出 $p_n=\Phi_4^n(p_0)\le x_-\le\tfrac13$，$p_0<x_-$ 时 $p_n\to0$。
4. $0<\eta\le\tfrac12$，对每一个 $p_0>0$ 与每一条门序列：$\liminf p_n\ge x_+\ge\tfrac23$，所以最终一直纠缠，$\liminf\operatorname{conc}\ge\tfrac12(3x_+-1)$。其中 $\eta<\eta_{\mathrm{CHSH}}$ 时最终一直违背 CHSH，$\liminf\operatorname{chsh}\ge2\sqrt2\,x_+>2$；$\eta_{\mathrm{CHSH}}<\eta\le\tfrac12$ 时几乎必然 $\liminf p_n=x_+<1/\sqrt2$ 而 $\limsup p_n=1$，CHSH 的违背无穷多次消失又重现；$\eta=\eta_{\mathrm{CHSH}}$ 时 $x_+=1/\sqrt2$，$\liminf\operatorname{chsh}\ge2$，几乎必然取等。$p_0\ge x_+$（例如正文的初态 $p_0=1$）时，从第 $0$ 拍起每一拍都如此（结论 5 第 3 条）。这一条比结论 5 的“几乎必然”强。

证明。第 3 条的几乎必然部分：由结论 5 第 3 条，几乎必然从某一拍起 $p_n\ge x_+$ 且 $\liminf p_n=x_+$、$\limsup p_n=1$；$\eta<\eta_c(4)$ 时 $x_+>\tfrac13$。$\eta=\eta_c(4)$ 时 $x_+=\tfrac13$，另需：$\limsup p_n=1$ 给出某一拍 $p_N>\tfrac13$，而下面的 (∗) 说此后每一拍都有 $p_{n+1}\ge\Phi_4(p_n)>\tfrac13$（$\Phi_4$ 递增，$\Phi_4(\tfrac13)=\tfrac13$）。第 3、4 条的“对每一条门序列”：(∗) 每一拍 $p_{n+1}$ 是 $\Psi(p_n)$ 或 $\Psi(cp_n)=\Phi_4(p_n)$，$\Psi$ 递增，所以 $p_{n+1}\ge\Phi_4(p_n)$；$\Phi_4$ 递增，归纳得 $p_n\ge\Phi_4^n(p_0)$，对一切门序列。又

$$
\Phi_4(y)-y=-\frac{y\,\bigl(3c^2y^2-2c^2y+(1-2c)\bigr)}{1+3c^2y^2},
$$

所以 $\Phi_4(y)>y$ 恰在 $(x_-,x_+)$ 与 $(0,1]$ 的交上。$c\ge\tfrac12$ 时 $x_-\le0$（$c=\tfrac12$ 时 $x_-=0$、$x_+=\tfrac23$），所以对 $p_0\in(0,x_+)$，$\Phi_4^n(p_0)$ 单调增，极限是 $\Phi_4$ 在 $(0,1]$ 上的不动点，只能是 $x_+$；对 $p_0\ge x_+$，$\Phi_4^n(p_0)\ge x_+$。$\tfrac12<\eta<\eta_c(4)$ 时 $0<x_-<x_+$，$p_0\in(x_-,x_+)$ 同理。于是 $\liminf p_n\ge x_+$。反例：从轴顶点出发，下一个顶点是半整顶点的门有一半；从半整顶点出发有四分之三（J.5「门把二十四胞的顶点互换」），所以每拍都走到半整顶点的门序列存在，沿它 $p_n=\Phi_4^n(p_0)$，$p_0\le x_-$ 时一直不超过 $x_-$，$p_0<x_-$ 时单调降到 $0$。$\eta_{\mathrm{CHSH}}$：$x_+>1/\sqrt2$ 化为 $\sqrt{4-3\eta^2/c^2}>\tfrac3{\sqrt2}-1$，平方即得；$\eta\le\tfrac12$ 时 $x_+\ge\tfrac23$。

## 一般的单叶态

**纠缠与 CHSH 的长时间（手工推导；第 2 条 (b)、第 3 条 (iv) 与 (b) 末尾的三个点是计算机辅助的证明；阈值的小数是 `NUM` 求根）。**

1. 分界以下。$c<2^{-3/2}$ 时任何单叶的态几乎必然落到平谱（结论 4 第 1 条），所以几乎必然从某一拍起永远可分，也不违背 CHSH。
2. 一切单叶的态。(a) 纯度引理的读数。「从顶点到根的通道」第 7 条说：$c\ge c_1$ 时，对每一条门序列，$\lambda_1\ge\hat\lambda_+$ 的态永远如此，$\lambda_1>\hat\lambda_-$ 的态的最大本征值的下极限不小于 $\hat\lambda_+$。两个根都大于 $\tfrac12$，$\hat\lambda_+$ 随 $c$ 递增，$\hat\lambda_+(c_1)=\tfrac14(2+\sqrt2)$。所以 $c\ge c_1$ 时，对每一条门序列：$\lambda_1\ge\hat\lambda_+$ 的态永远纠缠、永远违背 CHSH，

   $$
   \operatorname{conc}\ge2\hat\lambda_+-1\ge\tfrac{\sqrt2}2,\qquad \operatorname{chsh}\ge\tfrac{2\sqrt2}3\bigl(4\hat\lambda_+-1\bigr)\ge\tfrac13\bigl(4+2\sqrt2\bigr)\approx2.276;
   $$

   $c=0.8$ 时 $\hat\lambda_+=\tfrac{16}{17}$，两个下界是 $\tfrac{15}{17}$ 与 $\tfrac{94\sqrt2}{51}\approx2.607$。$\lambda_1>\hat\lambda_-$ 的态最终一直纠缠、最终一直违背 CHSH。(b) 计算机辅助的证明：$0.6\le c<1$ 时，最大本征值不小于 $\tfrac{25}{32}$ 的单叶的态，对每一条门序列、每一拍仍如此；于是它们永远纠缠且永远违背 CHSH，

   $$
   \operatorname{conc}\ge\tfrac9{16},\qquad \operatorname{chsh}\ge\tfrac{2\sqrt2}3\Bigl(4\cdot\tfrac{25}{32}-1\Bigr)=\tfrac{17\sqrt2}{12}\approx2.0035 .
   $$

   所以 $c_{\mathrm E}^\sharp\le0.6$（「尚未证明的部分」(a)）。两个上界的证据不同：$c_1\approx0.7712$ 来自 (a)，是手工推导；$0.6$ 来自 (b)，是计算机辅助的证明，适用的初态也更多（$\tfrac{25}{32}<\tfrac14(2+\sqrt2)\le\hat\lambda_+$），只是 $c\ge c_1$ 时 (a) 的下界更高。
3. 根标架的正区。设 $\tfrac12<c<1$，态在某个根标架上对角、在结论 6 的正区里；只对这样的态。以最大本征值的向量作标号 $0$，记 $\varsigma=r_1+r_2+r_3$，则 $\lambda_1=1/(1+\varsigma)$，所以纠缠当且仅当 $\varsigma<1$，$\operatorname{conc}=(1-\varsigma)/(1+\varsigma)$。记 $\beta=(1-c)/(1+c)$，于是 $g(r)=\bigl((\beta+r)/(1+\beta r)\bigr)^2$；「根标架旁的同步」的一拍是 $\sqrt{r_a'}=(\beta+r_a)/(1+\beta r_a)$，$\sqrt{r_b'}=(r_b+\beta r_{\bar b})/(1+\beta r_a)$，$\sqrt{r_{\bar b}'}=(r_{\bar b}+\beta r_b)/(1+\beta r_a)$。一拍不等式：对每一拍，

   $$
   \varsigma'\ \le\ \max\Bigl\{\,g(\varsigma),\ \beta^2+(1+\beta^2)\varsigma^2\Bigr\},
   $$

   $\varsigma<1$ 时两支都取得到：比全在 $r_a$ 上（两个槽的情形）时是 $g(\varsigma)$，$r_a=0$ 且另两个比只有一个不为零时是 $\beta^2+(1+\beta^2)\varsigma^2$。记 $s=\sqrt{2c-1}$，则 $x_*=2s/(1+s^2)$，$r_*=\bigl((1-s)/(1+s)\bigr)^2$ 是 $g$ 在 $(0,1)$ 里的不动点，$\beta=(1-s^2)/(3+s^2)$，$1/(1+r_*)=\tfrac12(1+x_*)$。(i) 记 $c_\flat$ 为 $\beta^2+(1+\beta^2)r_*^2=r_*$ 在 $(\tfrac12,1)$ 里的根：这个方程化为 $(s-1)^3(s^5+s^4+8s^3+8s^2+15s-1)=0$，$s$ 是五次式唯一的实根，等价地 $c^5+5c^4+7c^3+3c^2+4c-4=0$，$c_\flat=0.50206835780909114\ldots$；左边减右边在 $c<c_\flat$ 时为正、在 $c>c_\flat$ 时为负。$c_\flat\le c<1$ 时集合 $\{\varsigma\le r_*\}$ 对三行都不变，即 $\lambda_1\ge\tfrac12(1+x_*)$、$\operatorname{conc}\ge x_*$；从纯的根线（$\varsigma=0$）出发，对每一条门序列每一拍都有 $\operatorname{conc}>x_*$，下确界 $x_*$ 由同一行一直当拍逼近而取不到。记 $\varsigma_\pm=\bigl(1\pm\sqrt{1-4\beta^2(1+\beta^2)}\bigr)/\bigl(2(1+\beta^2)\bigr)$ 为 $\beta^2+(1+\beta^2)\varsigma^2=\varsigma$ 的两根，$c\ge c_\flat$ 恰是 $\varsigma_-\le r_*\le\varsigma_+$：$\varsigma(0)<\varsigma_+$ 的态，对每一条门序列 $\limsup\varsigma\le r_*$，即 $\liminf\operatorname{conc}\ge x_*$。(ii) $\tfrac12<c<c_\flat$ 时这条下界不成立：从纯的根线出发让同一行 $a$ 一直当拍，$r\to(r_*,0,0)$；换到另一行 $b$ 的那一拍把 $(r_*,0,0)$ 送到 $(r_*^2,\beta^2,\beta^2r_*^2)$，$\lambda_1=1/\bigl(1+\beta^2+(1+\beta^2)r_*^2\bigr)<\tfrac12(1+x_*)$，由连续性，同一行当拍足够多拍再换行就低于 $\tfrac12(1+x_*)$。(iii) 记 $c_{\mathrm{sep}}$ 为 $\beta^2+(1+\beta^2)r_*^2=1$ 在 $(\tfrac12,1)$ 里的根，等价地 $r_*^2=2c/(1+c^2)$，$s$ 满足 $s^8-4s^7+4s^6-28s^5-10s^4-60s^3+4s^2-36s+1=0$，$c_{\mathrm{sep}}=0.50038719114644157\ldots$。$\tfrac12<c<c_{\mathrm{sep}}$ 时 (ii) 的门序列在换行的那一拍给出 $\varsigma'>1$、$\lambda_1<\tfrac12$：纯态沿这条门序列经过可分的态。

   (iv) 计算机辅助的证明：$c\ge0.50038775$ 时，从纯的根线出发，对每一条门序列、每一拍都有 $\lambda_1>\tfrac12$；$c\ge c_\flat$ 一段就是 (i)。与 (iii) 合起来，纯的根线对每一条门序列保持纠缠的门槛落在 $[c_{\mathrm{sep}},0.50038775]$ 里，区间宽 $5.6\times10^{-7}$。

   下面的 (a)、(b)、(c) 对正区里的一切初态成立，不要求 $\varsigma(0)<\varsigma_+$。(a) 粗的界：「根标架旁的同步」第 2 条 (a) 说对每一条门序列 $\limsup_n\max_lr_l(n)\le r_*$。$r_*$ 随 $c$ 递减，$r_*=\tfrac13$ 恰在 $c=4-2\sqrt3$，所以 $c>4-2\sqrt3$ 时最终一直纠缠。这个数等于 $\eta_c(4)$ 只是算术：$r_*=\tfrac13$ 等价于 $x_*=\tfrac12$，即 $(\eta/c)^2=\tfrac34$（$x_*^2=1-\eta^2/c^2$），而 $\eta=\eta_c(4)$ 是 $(\eta/c)^2=\tfrac43$；两处的 $\eta/c$ 互为倒数，取倒数正是把 $c$ 与 $\eta$ 互换。(b) 细的界：由 (a)，对每个 $\varepsilon>0$，三个比最终都不超过 $r_*+\varepsilon$。三个比都不超过 $R\le1$ 的态再走一拍，

   $$
   \varsigma'\ \le\ S_1(R)=\max\Bigl\{\beta^2+2(1+\beta)^2R^2,\ g(R)+\frac{2(1+\beta)^2R^2}{(1+\beta R)^2}\Bigr\},
   $$

   所以对每一条门序列 $\limsup\varsigma\le S_1(r_*)$。记 $c_{(1)}'=0.5190002221645479\ldots$ 为 $8c^5+11c^4-4c^3-6c^2+4c-1$ 唯一的正根，$c_{(1)}=0.5268205795882267\ldots$ 为 $4c^{13}+32c^{12}+113c^{11}+153c^{10}+173c^9+57c^8+75c^7-57c^6+59c^5-53c^4+52c^3-48c^2+20c-4$ 在 $(\tfrac12,1)$ 里唯一的根；$\tfrac12<c<1$ 时 $S_1(r_*)<1$ 恰在 $c>c_{(1)}'$，$S_1(r_*)<\varsigma_+$ 恰在 $c>c_{(1)}$，两处都要严格不等号。$c>c_{(1)}'$ 时对每一条门序列最终一直纠缠，$\liminf\operatorname{conc}\ge(1-S_1(r_*))/(1+S_1(r_*))$；$c>c_{(1)}$ 时某一拍起 $\varsigma<\varsigma_+$，由 (i)，$\limsup\varsigma\le r_*$、$\liminf\operatorname{conc}\ge x_*=(1-r_*)/(1+r_*)$，与从纯的根线出发时相同，而从纯的根线出发、同一行一直当拍时 $\operatorname{conc}\to x_*$，所以这个下界不能再改进。更低的保留率上另有三个点（计算机辅助的证明）：$c=0.503$ 时对每一条门序列 $\limsup\varsigma\le r_*$；$c=0.502$（低于 $c_\flat$）与 $c=0.5021$ 时对每一条门序列最终一直纠缠，$c=0.502$ 时最终一直有 $\lambda_1\ge0.5577$。(c) CHSH：「根标架旁的同步」第 7 条说，对每一条门序列，$r(n)$ 与一个只有一个比不为零、那个比是 $g^{\mathfrak n}(0)\le r_*$ 的态之差，上极限不超过 $\mathcal B_*$，$0.55\le c<1$ 时可换成 $r_*^2$（[J.5.4](appendix-j-s05-s04-klein64-root-limit-set.md#sec-klein64-root-limit-set) 第 6 条）；它的下界给出 $r_a(n)\ge g^{\mathfrak n}(0)\ge g(0)=\bigl(\tfrac{1-c}{1+c}\bigr)^2$。$c\ge0.55$ 时另两个比的上极限不超过 $r_*^2<g(0)$，而 (b) 给出 $\limsup\varsigma\le r_*$。按大小排好代入上一节第 4 条，

   $$
   \liminf_n\frac{\operatorname{chsh}(n)^2}8\ \ge\ \frac{(1-r_*^2)^2+\bigl(g(0)-r_*^2\bigr)^2}{(1+r_*)^2},
   $$

   右边在 $c=0.55$ 处是 $0.53316\ldots>\tfrac12$，在 $[0.55,1)$ 上随 $c$ 递增（50 位网格上的 `NUM` 核对；右边等于 $\tfrac12$ 的根 $0.54431\ldots$ 在这一条的适用范围之外）。所以 $0.55\le c<1$ 时对每一条门序列最终一直违背 CHSH。
4. 极限点的读数（解释）。「根标架旁的同步」第 3、7 条说态贴近 J.3 两个槽的轨道：每换一次当拍的行，就相当于从纯的根线重新出发，朝本征值为 $\tfrac12(1\pm x_*),0,0$ 的闭合帧走。所以贴近的那个态的 $\operatorname{conc}$ 是 $x^{(\mathfrak n)}$，在 $x_*$ 与 $x^{(1)}=2c/(1+c^2)$ 之间，$\operatorname{chsh}=2\sqrt{1+(x^{(\mathfrak n)})^2}$；误差由上一条的 $\mathcal B_*$ 或 $r_*^2$ 控制。例：$c=0.7$ 时 $\operatorname{conc}$ 在 $0.904$ 与 $0.940$ 之间，$\operatorname{chsh}$ 在 $2.695$ 与 $2.744$ 之间。并发度接近 $1$、CHSH 接近 $2\sqrt2$ 只在 $c\to1$ 时发生。
5. 周期的门序列与几乎必然的读法。态在某个根标架上对角、在正区里。(i) 周期的门序列：$\tfrac12<c<c_\flat$ 时，同一行 $a$ 当拍 $N$ 拍、再换到行 $b$ 一拍、如此循环的门序列 $(a^Nb)^\infty$（$N$ 足够大）使从纯的根线出发的态 $\liminf\lambda_1<\tfrac12(1+x_*)$；$\tfrac12<c<c_{\mathrm{sep}}$ 时它使态无穷多拍可分。(ii) 无穷多次纠缠：$2^{-3/2}\le c<1$ 时，几乎必然有无穷多拍纠缠，并且有依赖于轨道的 $\kappa>0$ 使 $\operatorname{conc}\ge\kappa$ 无穷多次；正区上的每一个平稳概率都给纠缠的态正的质量。$c<2^{-3/2}$ 时几乎必然只有有限拍纠缠（第 1 条），所以“几乎必然无穷多次纠缠”的分界恰是 $2^{-3/2}$。(iii) 换行的那一拍：$\tfrac12<c<1$ 时几乎必然 $\limsup\varsigma\ge\beta^2+(1+\beta^2)r_*^2$。于是 $\tfrac12<c<c_{\mathrm{sep}}$ 时几乎必然有无穷多拍可分；$2^{-3/2}\le c\le\tfrac12$ 时由 [J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「分界到 $\tfrac12$」第 2 条，态几乎必然无穷多次任意接近平谱，平谱旁的态可分。连同 (ii)，$2^{-3/2}\le c<c_{\mathrm{sep}}$ 时纠缠几乎必然无穷多次消失又重现。$\tfrac12<c<c_\flat$ 时几乎必然 $\liminf\operatorname{conc}<x_*$，所以“对正区里的一切初态与每一条门序列 $\liminf\operatorname{conc}\ge x_*$”在 $\tfrac12<c<c_\flat$ 时不成立。(iv) $\tfrac12<c<1$ 时几乎必然 $\liminf\operatorname{conc}\le x_*$；所以 $c>c_{(1)}$ 时，以及 $c\ge c_\flat$ 且某一拍起 $\varsigma<\varsigma_+$ 时，几乎必然 $\liminf\operatorname{conc}=x_*$。

证明。第 2 条：$h(\lambda)=2\varpi^2\lambda^2-(2\varpi+\varpi^2)\lambda+1$ 在 $\lambda=\tfrac12$ 处是 $1-\varpi>0$，顶点在 $(2+\varpi)/(4\varpi)>\tfrac12$，所以两根都大于 $\tfrac12$。$h$ 在 $\lambda_\circ=(1+\varpi)/(2\varpi)$ 处是 $\tfrac12(1-\varpi)>0$，$\lambda_\circ$ 在顶点右边，所以 $\hat\lambda_+<\lambda_\circ$；对 $\varpi$ 隐函数求导，$d\hat\lambda_+/d\varpi$ 与 $1+\varpi-2\varpi\hat\lambda_+>0$ 同号。$c_1$ 处 $\varpi=2\sqrt2-2$，重根 $(2+\varpi)/(4\varpi)=\tfrac14(2+\sqrt2)$。下极限的情形：$\hat\lambda_+>\tfrac12$ 且对应的 CHSH 下界大于 $2$，严格不等式在下极限里留有余量。

第 3 条的一拍不等式：$(r_b+\beta r_{\bar b})^2+(r_{\bar b}+\beta r_b)^2=(1+\beta^2)(r_b+r_{\bar b})^2-2(1-\beta)^2r_br_{\bar b}\le(1+\beta^2)(\varsigma-r_a)^2$，所以 $\varsigma'\le\varphi(r_a)$，$\varphi(u)=\bigl[(\beta+u)^2+(1+\beta^2)(\varsigma-u)^2\bigr]/(1+\beta u)^2$。$\varphi$ 是 $y=1/(1+\beta u)$ 的二次式，$y^2$ 的系数是分子在 $u=-1/\beta$ 处的值，非负，所以 $\varphi$ 对 $y$ 凸，在 $u\in[0,\varsigma]$ 的端点取最大：$u=\varsigma$ 给出 $g(\varsigma)$，$u=0$ 给出 $\beta^2+(1+\beta^2)\varsigma^2$；取等的情形由恒等式里 $r_br_{\bar b}=0$ 读出。(i)：右边的两支都随 $\varsigma$ 递增；$g(r_*)=r_*$，$c\ge c_\flat$ 时 $\beta^2+(1+\beta^2)r_*^2\le r_*$，所以 $\varsigma\le r_*$ 推出 $\varsigma'\le r_*$，$\varsigma<r_*$ 推出 $\varsigma'<r_*$；纯的根线一拍后 $\varsigma=g(0)=\beta^2<r_*$。同一行一直当拍时 $r_a=g^n(0)\uparrow r_*$。对 $\varsigma\in(r_*,\varsigma_+)$，$g(\varsigma)<\varsigma$（$g$ 在 $(0,1)$ 里只有 $r_*$ 一个不动点，$g(1)=1$），$\beta^2+(1+\beta^2)\varsigma^2<\varsigma$，所以上界的迭代 $u_{n+1}=\max\{g(u_n),\beta^2+(1+\beta^2)u_n^2\}$ 单调降到 $r_*$，而 $\varsigma(n)\le u_n$。$c_\flat$ 与 $c_{\mathrm{sep}}$ 的多项式与符号：把 $c=(1+s^2)/2$ 代入后约去分母 $(1+s)^4(s^2+3)^2$，精确计算。(iii)：$\varsigma'>1$ 时 $\lambda_0<\tfrac12$，而 $r_l\le1$，所以 $\lambda_0$ 就是最大本征值。

第 3 条 (a)：$\lambda_1\ge1/(1+3\max_lr_l)$；$r_*=s_*^2$，$s_*=(1-c)/(c+\sqrt{2c-1})$，$c=4-2\sqrt3$ 时 $\sqrt{2c-1}=2-\sqrt3$，$s_*=(2\sqrt3-3)/(6-3\sqrt3)=1/\sqrt3$。

第 3 条 (b)：第 $a$ 行当拍时 $\varsigma'=\bigl[(\beta+r_a)^2+(r_b+\beta r_{\bar b})^2+(r_{\bar b}+\beta r_b)^2\bigr]/(1+\beta r_a)^2$；分子对 $r_b,r_{\bar b}$ 递增，分母与它们无关，取 $r_b=r_{\bar b}=R$，后两项之和是 $2(1+\beta)^2R^2$。记 $M=S_1(R)$；$R\le1$ 时两支都小于 $4$，而 $\beta<\tfrac13$，所以 $(\beta+u)^2+2(1+\beta)^2R^2-M(1+\beta u)^2$ 是 $u$ 的凸二次式（$u^2$ 的系数 $1-M\beta^2>0$），在 $u\in[0,R]$ 的两端不大于零，于是整段不大于零，即 $\varsigma'\le M$。三个比都不超过 $r_*+\varepsilon$ 之后，此后每一拍 $\varsigma\le S_1(r_*+\varepsilon)$；$S_1$ 连续，令 $\varepsilon\to0$。门槛：把 $c=(1+s^2)/2$ 代入，第二支等于 $1$ 化为 $2s^5-s^4+8s^3-6s^2+6s-1=0$，第二支是 $(1+\beta^2)E^2-E+\beta^2=0$ 的根（即等于 $\varsigma_-$ 或 $\varsigma_+$）化为 $(s-1)^3P_{13}(s)=0$，$P_{13}$ 是一个 $13$ 次不可约多项式；两者在 $(0,1)$ 里各恰有一根，那里第二支等于 $1$ 与 $\varsigma_+$，对应的 $c$ 就是 $c_{(1)}'$ 与 $c_{(1)}$，上面两个关于 $c$ 的多项式是消去 $s$ 的结式。第一支等于 $1$ 只在 $c=0.5141\ldots$，等于 $\varsigma_+$ 只在 $c=0.5196\ldots$，都在相应的门槛之下；$c\to\tfrac12$ 时 $r_*\to1$，第二支趋于 $3$，$c\to1$ 时两支都趋于零（多项式、不可约性与 $(0,1)$ 里的根数都由精确计算核对）。所以 $S_1(r_*)<1$ 恰在 $c>c_{(1)}'$，$S_1(r_*)<\varsigma_+$ 恰在 $c>c_{(1)}$。$S_1(r_*)<\varsigma_+$ 时取 $\varepsilon$ 使 $S_1(r_*+\varepsilon)<\varsigma_+$，三个比都不超过 $r_*+\varepsilon$ 之后的下一拍起 $\varsigma<\varsigma_+$，从那一拍起用 (i)（$c_{(1)}>c_\flat$）。(c)：本征值是 $\lambda_1(1,r_a,r_b,r_{\bar b})$，$r_a$ 最终最大；$\lambda_1-\lambda_4\ge\lambda_1(1-r_*^2)$，$\lambda_2-\lambda_3\ge\lambda_1\bigl(g(0)-r_*^2\bigr)$，$\lambda_1=1/(1+\varsigma)$ 而 $\limsup\varsigma\le r_*$（(b)，$0.55>c_{(1)}$），各带一个趋于零的误差。

第 2 条 (b) 的证明分三步。(1) 松弛（手工推导）。设 $\tau$ 是单叶的态，$\lambda=\lambda_1(\tau)$，$v$ 是一个单位的最大本征向量（本征值重时任取一个），$\varsigma=(1-\lambda)/\lambda$。当拍的行在随动坐标里是某个标架 $\{q_t\}$ 上的去相干（「去相干是同一个随机数的两次泡利转动」）：拍中态是 $\sigma=c\tau+\eta\Delta$，$\Delta=\sum_t\langle q_t,\tau q_t\rangle q_tq_t^{\!\top}$；门是正交共轭，不改变谱。记 $w_t=\langle q_t,v\rangle^2$，$d_t=\langle q_t,\tau q_t\rangle/\lambda$。由 $\operatorname{Tr}(\tau\Delta)=\operatorname{Tr}\Delta^2$，$\operatorname{Tr}\sigma^2=c^2\operatorname{Tr}\tau^2+(1-c^2)\lambda^2\lvert d\rvert^2$；又 $\operatorname{Tr}\tau^2\le\lambda^2(1+\varsigma^2)$，$\lambda_1(\sigma)\ge v^{\!\top}\sigma v=\lambda(c+\eta\,w\cdot d)$。$\Theta(\sigma)$ 的最大本征值是 $\lambda_1(\sigma)^2/\operatorname{Tr}\sigma^2$，所以一拍之后的 $\varsigma'=(1-\lambda_1')/\lambda_1'$ 满足

$$
\varsigma'\ \le\ \Phi=\frac{c^2(1+\varsigma^2)+(1-c^2)\lvert d\rvert^2}{(c+\eta\,w\cdot d)^2}-1 .
$$

约束：$w$ 在单纯形里；$\tau\succeq\lambda vv^{\!\top}$ 给 $d_t\ge w_t$；$\tau\preceq\lambda I$ 给 $d_t\le1$；$\tau\preceq\lambda vv^{\!\top}+\lambda_2(I-vv^{\!\top})$ 与 $\lambda_2\le1-\lambda$ 给 $d_t\le w_t+\varsigma(1-w_t)$；$\sum_td_t=1+\varsigma$。这里只用到 $\tau$ 在这组基里的对角元，所以对任意一组正交基都成立。(2) 顶点化归（手工推导）。固定 $c,\varsigma,w$，$\Phi+1=\Phi_{\mathrm n}(d)/\Phi_{\mathrm d}(d)^2$，分子 $\Phi_{\mathrm n}$ 是 $d$ 的凸二次式，$\Phi_{\mathrm d}=c+\eta\,w\cdot d\ge c>0$。$\Phi_{\mathrm n}-M\Phi_{\mathrm d}^2$ 的二次部分 $(1-c^2)I-M\eta^2ww^{\!\top}$ 的本征值是 $1-c^2$ 与 $1-c^2-M\eta^2\lvert w\rvert^2$，而 $\lvert w\rvert\le1$，所以 $M<(1+c)/(1-c)$ 时水平集 $\{\Phi_{\mathrm n}\le M\Phi_{\mathrm d}^2\}$ 是凸的。$d$ 的可行集是一个等式加四个坐标区间给出的多面体，顶点至少有三个坐标在区间的端点上：自由的坐标取哪一个、另三个各取哪一端，共三十二类。取 $M$ 为顶点上 $\Phi+1$ 的最大值；若 $M<(1+c)/(1-c)$，凸的水平集含全部顶点，从而含整个多面体，$\Phi$ 在多面体上的最大值就在顶点上。

(3) 分支定界（计算机辅助的证明）。在五维的盒 $(c,\varsigma,w_1,w_2,w_3)$ 上取三十二类顶点处 $\Phi$ 的区间上界；$w_4=1-w_1-w_2-w_3$，由置换对称取 $w_1\ge w_2\ge w_3\ge w_4$；$c$ 也是分支的变量，所以对 $c$ 是真正的区间覆盖。分子对 $c^2$ 是仿射的，取 $c$ 的两端中较大的值；分母 $c+\eta X$（$X=w\cdot d\le1$）对 $c$ 不减，取左端；全程向上舍入，下界取 $-\mathrm{up}(-x)$。$c\in[0.6,0.62]$ 用了约 $1.46\times10^8$ 个盒，$c\in[0.62,1]$ 约 $8.4\times10^6$ 个，都证出 $\varsigma\le0.28$ 时顶点上 $\Phi<0.28$。于是 $M<1.28<4\le(1+c)/(1-c)$，第 (2) 步的条件成立（先由分支定界得到顶点上的界，再推出整个多面体上的界，没有循环），整个多面体上 $\varsigma'\le\Phi<0.28$，即 $\lambda_1'>1/1.28=\tfrac{25}{32}$。另一套独立写成的程序在 $[0.6,1]$ 上用 $27$ 个 $c$ 区间也全部通过。两个下界由「谱的读数」第 3、4 条得出。这个松弛本身到不了更低：阈值取 $0.28$ 时它能通过的最小的 $c$ 约为 $0.5937$，$c=0.59$ 时已有可行点使 $\Phi\approx0.2834>0.28$；$c=0.6$ 时松弛在 $\{\varsigma\le0.28\}$ 上的最大值约为 $0.2742$（`NUM`）。

第 3 条 (iv) 与 (b) 末尾三个点的证明（计算机辅助的证明）。方法是胞腔外包：把态按排好序的三个比记，划成小立方体（胞腔）；每个胞腔在三行下的像用盒子包住，各坐标对每个变量单调，所以盒子由角点给出；$c$ 取一个区间（$\beta$ 随之取区间），全程向外舍入。一切比都小于一时标号 $0$ 一直是最大本征值的向量，$\lambda_1=1/(1+\varsigma)$。(iv)：从原点所在的胞腔出发，反复加入像盒碰到的胞腔，直到并集在三行下前向不变；它含原点，所以含从纯的根线出发的一切可达的态。$[0.50039,0.5021]$ 分成 $19$ 段，胞腔边长 $2^{-11}$ 到 $2^{-13}$，两套独立写成的实现逐位一致；$[0.50038775,0.50039]$ 分成三段，边长 $2^{-14}$ 到 $2^{-16}$，只有一套实现（定向舍入）。每一段的并集上一切比不超过 $0.8946$，$\sup\varsigma<1$，最差的一段上不超过 $0.99993$。(b) 末尾：胞腔边长 $2^{-8}$，从立方体 $[0,R_0]^3$（$R_0$ 略大于 $r_*$）与正区相交的胞腔出发，每次取上一次各胞腔的像碰到的胞腔，只与正区求交（正区不变）。由 (a)，正区里的每条轨道有限拍后进入 $[0,R_0]^3$。$c=0.503$ 时第 $7$ 次起 $\sup\varsigma\le0.7422<\varsigma_+=0.7741$，所以再过 $7$ 拍 $\varsigma<\varsigma_+$，然后用 (i)。$c=0.502$、$0.5021$ 时迭代停在一个集合上，再取它在三行下的前向不变的闭包，闭包上一切比小于一，$\sup\varsigma$ 依次不超过 $0.7930$ 与 $0.7852$，所以此后每一拍 $\lambda_1$ 依次不小于 $1/1.7930>0.5577$ 与 $1/1.7852$。三个点的上界由两套独立写成的实现得到，数字一致；$0.502$、$0.5021$ 处的前向不变闭包只由定向舍入的那一套算过。

第 5 条的证明。块的坐标：第 $a$ 行当拍时，四个本征值按 $\{0,a\}$、$\{b,\bar b\}$ 两两配对，每一对 $(p,p')$ 去相干后是 $\tfrac12\bigl(p+p'\pm c(p-p')\bigr)$，再平方（这是「根标架旁的同步」那一拍的来历）。记 $\mathsf T=(r_b+r_{\bar b})/(1+r_a)$ 为两对之和的比，$\mathsf d_1=(1-r_a)/(1+r_a)$、$\mathsf d_2=\lvert r_b-r_{\bar b}\rvert/(r_b+r_{\bar b})$ 为两对各自的对比度（$r_b+r_{\bar b}=0$ 时记 $\mathsf d_2=0$），$\mathsf E=\mathsf d_1/\mathsf T$。则

$$
\mathsf d_i'=\frac{2c\,\mathsf d_i}{1+c^2\mathsf d_i^2}\ (i=1,2),\qquad \mathsf T'=\mathsf T^2\,\frac{1+c^2\mathsf d_2^2}{1+c^2\mathsf d_1^2},\qquad \mathsf E'=\frac{2c}{\mathsf T\,(1+c^2\mathsf d_2^2)}\,\mathsf E ,
$$

纠缠当且仅当 $\mathsf E>1$，$\operatorname{conc}=(\mathsf d_1-\mathsf T)/(1+\mathsf T)$；换回比，这一拍之后纠缠当且仅当 $2c(1-r_a^2)>(r_b+r_{\bar b})^2+c^2(r_b-r_{\bar b})^2$（精确核对）。$m_a=\lambda_0(1+r_a)(1-\mathsf T)$，$m_b+m_{\bar b}=2\lambda_0(1+r_a)\mathsf d_1$，$\lvert m_b-m_{\bar b}\rvert=2\lambda_0(1+r_a)\mathsf d_2\mathsf T$，所以正区恰是 $\mathsf T<1$ 且 $\mathsf d_1>\mathsf d_2\mathsf T$。

引理（同一行连续当拍）。设 $0<c<1$，态在正区里，三个模都不小于 $\mu_0>0$。本征值之和为一，所以 $\mathsf T=(1-m_a)/(1+m_a)\le\mathsf T_0=(1-\mu_0)/(1+\mu_0)$，$\mathsf d_1=(m_b+m_{\bar b})/(1+m_a)\ge\mu_0$，$\mathsf E\ge\mu_0$。由 $\mathsf d_1>\mathsf d_2\mathsf T$，

$$
\frac{\mathsf T'}{\mathsf T}\ \le\ \frac{\mathsf T\,(1+c^2\mathsf d_2^2)}{1+c^2\mathsf d_2^2\mathsf T^2}\ \le\ \frac{\mathsf T\,(1+c^2)}{1+c^2\mathsf T^2}\ <\ 1 :
$$

中间的式子对 $\mathsf d_2^2$ 递增（$\mathsf T\le1$），而 $\mathsf d_2\le1$；最右边对 $\mathsf T\in[0,1]$ 递增，$\mathsf T<1$ 时小于一。所以第 $a$ 行连续当拍 $n$ 拍之后 $\mathsf T\le\mathsf T_0\bigl(\mathsf T_0(1+c^2)/(1+c^2\mathsf T_0^2)\bigr)^n$。每拍 $\mathsf E'/\mathsf E\ge x^{(1)}/\mathsf T$，$x^{(1)}=2c/(1+c^2)$：$\mathsf T\le1$ 时不小于 $x^{(1)}$，$\mathsf T\le\tfrac12x^{(1)}$ 时不小于 $2$。记 $n_1$ 为使上面的界不超过 $\tfrac12x^{(1)}$ 的最小的 $n$，$N_0=n_1+\bigl\lfloor\log_2\bigl(1/(\mu_0(x^{(1)})^{n_1})\bigr)\bigr\rfloor+1$：第 $a$ 行连续当拍 $N_0$ 拍之后 $\mathsf E>1$，即纠缠；再一拍 $\mathsf E\ge2$，$\mathsf T\le\tfrac12\mathsf d_1$，$\operatorname{conc}\ge\mathsf d_1/(2+\mathsf d_1)\ge\tfrac13\mu_0(x^{(1)})^{N_0+1}$（$\mathsf d_1'\ge x^{(1)}\mathsf d_1$）。$N_0$ 只依赖 $c$ 与 $\mu_0$。

(i)：换行的那一拍之后，另两个比都不超过 $\beta^2$ 加一个随 $N$ 趋于零的量（第 3 条 (ii)）；下一段第 $a$ 行连续当拍时 $r_a$ 留在 $[0,r_*]$ 里并由 $g$ 一致地升向 $r_*$（$g^n(0)\le r_a\le r_*$），另两个比中较大的那个每拍至多变成它的平方的 $(1+\beta)^2$ 倍，所以超指数地趋于零。于是每次换行那一拍的 $\varsigma$ 在 $N\to\infty$ 时对各个周期一致地趋于 $\beta^2+(1+\beta^2)r_*^2$，再用第 3 条 (ii)、(iii)。

(ii)：先要一个被无穷多次访问、三个模都有正下界的集合。$2^{-3/2}<c<1$ 时，J.5.8「平稳概率与尾」第 1 条给出一个有漂移的李雅普诺夫函数，它的每个下水平集都是三个模有正下界的紧集（同处第 1 条的证明）；照 J.5.8「分界到 $\tfrac12$」第 3 条证明的第一步（马尔可夫不等式与反向的法图引理），几乎必然有一个这样的下水平集被无穷多次访问。$c=2^{-3/2}$ 时，J.5.8「恰在分界处：正区上仍有平稳概率」第 4 条说，从任一状态出发到达一个三个模都有正下界的紧集的期望拍数有限；由强马尔可夫性，它几乎必然被无穷多次访问。在每一次访问，给定此前的历史，接下来 $N_0+1$ 拍都是同一行的条件概率不小于 $\tfrac14\cdot2^{-N_0}$（留在原行的概率 $\tfrac12$，换到另一行的概率 $\tfrac14$）；照 J.5.8「分界到 $\tfrac12$」第 2、3 条证明里莱维零一律的用法，这样的一段几乎必然出现无穷多次，由引理，每一段的末尾纠缠，$\operatorname{conc}$ 有只依赖 $c$ 与 $\mu_0$ 的正下界。平稳概率 $\pi$ 支在正区上，所以有 $\mu_0>0$ 使 $\pi\{\min_lm_l\ge\mu_0\}>0$；由平稳性，纠缠的态的质量不小于它乘以 $\tfrac14\cdot2^{1-N_0}$。

(iii)：取 (ii) 里 $\tfrac12<c<1$ 时被无穷多次访问的集合，三个模都不小于 $\mu_0$。其上 $1-r_l=2(m_{l'}+m_{l''})/(1+\sum_km_k)\ge\mu_0$（J.5.8「正区的闭包与三足」的恒等式）。$c>\tfrac12$ 时 $g$ 递增，在 $[0,1]$ 上的不动点只有 $r_*$ 与 $1$，所以 $g^n\to r_*$ 在 $[0,1-\mu_0]$ 上一致；另两个比之和 $(1+r_a)\mathsf T\le2\mathsf T$ 由引理一致地趋于零。所以第 $a$ 行连续当拍 $N$ 拍把这个集合一致地送到 $(r_*,0,0)$ 旁，再换到行 $b$ 一拍，由连续性，$\varsigma$ 一致地接近 $\beta^2+(1+\beta^2)r_*^2$（第 3 条 (ii)）。这样的 $N+1$ 拍在每次访问之后出现的条件概率不小于 $\tfrac14\cdot2^{1-N}\cdot\tfrac14$，由莱维零一律几乎必然出现无穷多次。$\varsigma>1$ 时 $\lambda_0<\tfrac12$，而正区里标号 $0$ 一直是最大本征值的向量，所以态可分；$\varsigma\le1$ 时 $\operatorname{conc}=(1-\varsigma)/(1+\varsigma)$，而 $(1-r_*)/(1+r_*)=x_*$。$c<c_{\mathrm{sep}}$ 时 $\beta^2+(1+\beta^2)r_*^2>1$，$c<c_\flat$ 时它大于 $r_*$，所以 $\liminf\operatorname{conc}\le\max\bigl(0,(1-\beta^2-(1+\beta^2)r_*^2)/(1+\beta^2+(1+\beta^2)r_*^2)\bigr)<x_*$。

(iv)：第 $a$ 行连续当拍 $N$ 拍之后 $r_a\ge g^N(0)$，所以 $\varsigma\ge g^N(0)$，$\operatorname{conc}\le(1-g^N(0))/(1+g^N(0))$；$g^N(0)\uparrow r_*$，同一行连续当拍 $N$ 拍的段几乎必然无穷多次出现（同上），所以 $\liminf\operatorname{conc}\le x_*$。另一半是第 3 条 (b) 与 (i)。

## 闭合帧的端点

**椭圆（手工推导）。** J.3「二次方程定出比值」的 $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$，换成秩 $k$ 投影上的权重 $w=k\mu/m$（块的迹归一之后，$w=k\lambda_+$），乘以 $k/m^2$ 得 $w^2-w+k(m-k)\eta^2/(m^2c^2)=0$，即

$$
(2w-1)^2+\frac{4k(m-k)}{m^2}\cdot\frac{\eta^2}{c^2}=1 .
$$

两根之和为一，两支由对合 $w\leftrightarrow1-w$（线上的权重与线外的权重对调）互换，二次式在这个对合下不变，所以重根只能落在它的不动点：分支的端点恰在 $w=\tfrac12$，对每个 $m,k$ 都是；那里 $\eta/c=m/\bigl(2\sqrt{k(m-k)}\bigr)$，$k=1$ 时就是 $\eta_c(m)=m/(1+\sqrt{m-1})^2$。$k=1$ 的等幅块 $(1-x)I_m/m+xJ_m/m$ 的 $w=\bigl(1+(m-1)x\bigr)/m$，J.3 的临界重根 $x_c=\tfrac{m-2}{2(m-1)}$ 正是 $w=\tfrac12$，J.3 关于 $x$ 的二次式等于 $-\tfrac{m^2c^2}{m-1}\bigl[w(1-w)-\tfrac{(m-1)\eta^2}{m^2c^2}\bigr]$。这个椭圆已经隐含在 [J.3.1](appendix-j-s03-s01-klein64-arithmetic-index.md) 命题「有理相干固定帧的保留率判据」里：那里的判别式 $1-4p(1-p)q$（$p=k/m$，$q=\eta^2/c^2$）就是 $(2w-1)^2$。新的只有两点：端点恰在 $w=\tfrac12$；以及下面一叶之内的读法。

**一叶之内，端点就是可分的边界（手工推导）。** 设闭合帧只有一块，块的大小 $m\le4$，其余的槽为零，于是它是单叶的态。

1. $k=1$，上支（$w\ge\tfrac12$）。本征值是 $w$、$(m-1)$ 个 $\tfrac{1-w}{m-1}$ 与 $4-m$ 个零，$\lambda_1=w$，所以带号的并发度 $2\lambda_1-1$ 满足

   $$
   (2\lambda_1-1)^2+\frac{4(m-1)}{m^2}\cdot\frac{\eta^2}{c^2}=1,\qquad m=2,3,4\ \text{时系数依次为}\ 1,\ \tfrac89,\ \tfrac34 .
   $$

   $\eta<\eta_c(m)$ 时上支纠缠，$\eta=\eta_c(m)$ 时端点恰在可分的边界上（$\operatorname{conc}=0$）：一叶之内等幅闭合帧的上支，只要在端点之前就是纠缠的，分支在可分的边界上终止。
2. 下支与秩二。$m=3,4$、$k=1$、$w\le\tfrac12$ 时 $\lambda_1=\max\bigl(w,\tfrac{1-w}{m-1}\bigr)\le\tfrac12$，可分；$m=4$、$k=2$ 时本征值是两个 $\tfrac w2$ 与两个 $\tfrac{1-w}2$，$\lambda_1\le\tfrac12$，恒可分；$k=m-1$ 只是把两个本征值的名字对调。$m=2$ 时两支是同一对态（换 $\Pi$ 为它的补）。
3. 两个槽。谱是 $\bigl(\tfrac{1+x_*}2,\tfrac{1-x_*}2,0,0\bigr)$，$x_*^2=1-\eta^2/c^2$，所以 $\operatorname{conc}=x_*$，而

   $$
   \operatorname{chsh}^2=4\bigl(1+x_*^2\bigr)=8-4\,\frac{\eta^2}{c^2}:
   $$

   齐雷尔松界的亏量恰是 $4\eta^2/c^2$。$\eta<\tfrac12$ 时相干的闭合帧存在且 $\operatorname{chsh}>2$，$\eta=\tfrac12$ 时它退成 $\tfrac12(E_{11}+E_{22})$，$\operatorname{chsh}=2$。
4. 三个与四个槽。三个槽的谱是 $\bigl(w,\tfrac{1-w}2,\tfrac{1-w}2,0\bigr)$，$\operatorname{chsh}=2\sqrt2\,w=\sqrt2\bigl(1+\sqrt{1-\tfrac89\eta^2/c^2}\bigr)$。四个槽的等幅块是 Werner 态，$p=x_+$，$\operatorname{chsh}=2\sqrt2\,x_+=\tfrac{2\sqrt2}3\bigl(1+\sqrt{4-3\eta^2/c^2}\bigr)$。

“上支吸引”只沿等幅线成立（J.3「根的位置」）；在整个态空间里，恰有 $m$ 个槽带权重的闭合帧至少有 $m-1$ 个失稳方向（J.3「失稳方向不少于面的维数」），所以这里的上支不是稳定的归宿。

**$\operatorname{Tr}\sigma^2\le c$ 的完全刻画（手工推导）。** 设 $0<\eta<1$，$\rho$ 是 J.3 的闭合帧，$\sigma=D_\eta\rho$。若 $\rho$ 至少有一块带两个不同的本征值，则 $\operatorname{Tr}\sigma^2\le c$，等号当且仅当 $\rho$ 就是两个槽上带相干的闭合帧（其余的槽为零）。若没有这样的块，$\rho=I_N/N$ 是 $N$ 个槽上的平谱，$\operatorname{Tr}\sigma^2=1/N$，与 $c$ 无关（对角槽 $N=1$ 给出 $1>c$）。J.3「一个只升不降的量」里单块的 $\operatorname{Tr}\sigma^2\le c$ 与「骨架」里两槽的 $\operatorname{Tr}\sigma^2=c$ 是这里的特例。

证明。带两个本征值的块上，$\sigma$ 的本征值 $s=c\lambda+\eta\delta$ 满足 $(\operatorname{Tr}\sigma^2)\lambda=s^2$（J.3「每块至多两个特征值」），即 $cs^2-(\operatorname{Tr}\sigma^2)s+(\operatorname{Tr}\sigma^2)\eta\delta=0$；两根 $s_\pm>0$ 之和是 $\operatorname{Tr}\sigma^2/c$。重数 $k,m-k\ge1$，其余的块贡献非负，所以 $s_++s_-\le ks_++(m-k)s_-\le\operatorname{Tr}\sigma=1$；等号要求 $k=m-k=1$，且这一块承担全部的迹。没有这样的块时 $\rho$ 是对角的，$(\operatorname{Tr}\sigma^2)\lambda_t=\lambda_t^2$，非零的 $\lambda_t$ 都相等。

## 相对转动（解释）

记 $\mathsf K(q)=-\operatorname{rot}(q)$ 为纯态 $qq^{\!\top}$ 的系数矩阵（J.5.3 第 4 条）。对一切单位四元数 $a,p$，

$$
\mathsf K(\bar a\,p)=-\mathsf K(a)^{\!\top}\mathsf K(p),
$$

因为 $\operatorname{rot}$ 是同态，$\operatorname{rot}(\bar a)=\operatorname{rot}(a)^{\!\top}$。读法：纯态 $qq^{\!\top}$ 是两端标架之间的一次相对转动，左端沿 $\operatorname{rot}(q)n$、右端沿 $n$ 测量时结果完全反相关；门在两端各换一次标架（$T_{u,v}$：$\mathsf K\mapsto\operatorname{rot}(u)\mathsf K\operatorname{rot}(v)^{\!\top}$），$J$ 另把两端对调（转置）；混合态 $\tau=\sum_t\lambda_tq_tq_t^{\!\top}$ 的 $\mathsf K$ 是这些相对转动按本征值的平均，再取负。这是读法，不是定理。正文 [§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2) 的单胞 CHSH 律用的是三刀二进制寄存器 $\mathbb Q^2\otimes\mathbb Q^2\otimes\mathbb Q^2$ 的分解；在叶内同样按二进制位分成的比特分解里，$64$ 个 $T_{u,v}$ 的算子施密特秩都是 $4$，$G_{u,v}$ 的是 $2$ 或 $4$，门不是局域的；本页的读数用的是左右乘给出的分解（那里 $T_{u,v}$ 的是 $1$），两种读数不是同一个量。

## 数值（`NUM`）

- 阈值（50 位精度，二分求根；$c_\flat$、$c_{\mathrm{sep}}$、$c_{(1)}'$、$c_{(1)}$ 是对多项式的实根做精确隔离后取的位数）：$c_{(1)}'=0.51900022216454791811\ldots$，$c_{(1)}=0.52682057958822675047\ldots$；「一般的单叶态」第 3 条 (c) 的下界在 $c=0.55$ 处是 $0.53316\ldots$，等于 $\tfrac12$ 的根是 $0.54431051749510468\ldots$，同一个下界在 $[0.55,1)$ 的 $4000$ 个等距点上严格递增，$g(0)>r_*^2$ 在这些点上都成立；$\eta_{\mathrm{CHSH}}=0.48879049383297765\ldots$；$c_1=0.77123616632825346\ldots$，$\hat\lambda_+$ 在 $[c_1,1)$ 的 $2001$ 个点上递增（与上面的证明一致）。
- 第 3 条 (b)、(c) 的下界，$c=0.6,\ 0.7,\ 0.8,\ 0.9$：$S_1(r_*)$ 是 $0.2078,\ 0.0577,\ 0.0168,\ 0.0031$，远小于 $\varsigma_+$ 的 $0.874,\ 0.938,\ 0.975,\ 0.994$，所以 $\liminf\operatorname{conc}$ 的下界是 $x_*=0.7454,\ 0.9035,\ 0.9682,\ 0.9938$；$\liminf\operatorname{chsh}$ 的下界是 $2.418,\ 2.686,\ 2.783,\ 2.820$（$c=0.55$ 时 $2.065$）。$c_{(1)}'<c\le c_{(1)}$ 时用 $(1-S_1(r_*))/(1+S_1(r_*))$，它从 $0$ 升到 $0.1091$，而那里的 $x_*$ 在 $0.3756$ 与 $0.4396$ 之间。
- 最坏的门序列（弱证据）。在随动坐标里对当拍的行做束搜索（每拍保留最大本征值最小的 $200$ 个态与随机的 $200$ 个，深 $60$ 拍；$150$ 个随机纯态加轴顶点、半整顶点、根线与 $(1,1,1,-1)/2$ 四个纯态，双精度浮点），每条行序列都由某条门序列实现。能到达的最小的最大本征值：$c=0.47$ 时 $0.428<\tfrac12$（纯态失去纠缠）；$c=0.50,\ 0.55,\ 0.60,\ 0.70,\ 0.80$ 时依次约为 $0.589,\ 0.788,\ 0.873,\ 0.952,\ 0.984$，另跑 $c=0.52$、$0.85$ 得 $0.6930$、$0.9922$。$c\ge0.55$ 的几个数正是「一般的单叶态」第 3 条 (i) 的 $\tfrac12(1+x_*)$（$c=0.52$ 时略高于它的 $0.6923$）；$c=0.50$ 的 $0.589$ 是同一行当拍 $60$ 拍的 $\tfrac12(1+x^{(60)})$，搜索不够深，看不见换行之后的下降（(ii)、(iii)）。所以这些数不能当作纯态永远纠缠的证据。$\{\lambda_1\ge\tfrac12(1+x_*)\}$ 对一般的单叶的态不是一拍不变的：$c=0.6$ 时有最大本征值恰为 $\tfrac12(1+x_*)=0.872678$ 的秩二态，一拍后最大本征值是 $0.871776$（局部搜索找到）。
- 核对时的注意：双精度浮点下直接从纯的根线让同一行连续当拍，$c=0.6$ 时最大本征值可在一千拍以内回到 $1$（哪一行、第几拍取决于门的选法），离开了闭合帧；在比的坐标里算没有这个问题。原因（手工推导，50 位数值核对）：两个槽的闭合帧（当拍的行的标架里两个对角元各为 $\tfrac12$、槽间相干为 $\tfrac12x_*$，其余为零）在自己的行下，一拍的线性化的谱是 $1/c$、$\tfrac12(1\pm cx_*)$（各两重）、$(1-c)/c$ 与 $0$（三重）。唯一不稳定的方向是两个槽的布居差：去相干不动对角，平方之后再除以 $\operatorname{Tr}\sigma^2=\tfrac12(1+c^2x_*^2)=c$，所以它每拍恰好乘以 $1/c$；它在闭合帧的本征基里是非对角的，离开根标架上的对角族，舍入误差沿它放大。布居差与槽内相干两个方向的乘子就是 J.5 结论 2 第 3 条里两个槽的 $-1/c$ 与 $(1-c)/c$（那里 $s$ 逐拍变号）。
- 一拍最坏的函数。记 $\Xi_c(\varsigma)$ 为比之和是 $\varsigma$（即 $\lambda_1=1/(1+\varsigma)$）的一切单叶的态一拍之后比之和的上确界。局部优化（八个参数，多起点；三套独立写成的程序）给出两个门槛。$c_{\mathrm{univ}}\approx0.56712$：在它之上有 $\varsigma_0\approx0.288$ 使 $\{\varsigma\le\varsigma_0\}$ 对一切单叶的态一拍不变，在它之下数值上对每个 $\varsigma$ 都有 $\Xi_c(\varsigma)>\varsigma$，没有最大本征值的下水平集是一拍不变的；$\Xi_c(\varsigma)-\varsigma$ 在 $\varsigma\approx0.288$ 处有一个尖的极小。$c_\lozenge\approx0.6105575$：在它之上 $\Xi_c(r_*)=r_*$，即 $\{\lambda_1\ge\tfrac12(1+x_*)\}$ 对一切单叶的态一拍不变（只在两个槽的闭合帧处取等），在它之下不是；这个数由一族秩二的态的闭式算出（$40$ 位），一般的优化在它两侧与这一族同值。局部优化只给 $\Xi_c$ 的下界，所以这两个门槛都只是数值。
- 纠缠的拍所占的份额（第 5 条 (ii) 的旁证）。根标架正区里随机取初态，每个 $c$ 六十四条链各二十万拍，丢掉前两万拍：$c=2^{-3/2}$ 时 $0.897$，$c=0.36$ 时 $0.927$，$c=0.40$ 时 $0.996$；$c=0.45$ 时可分的拍极少（份额在四位小数下为 $1.0000$），$c=0.48$ 与 $0.50$ 时这些运行里没有出现可分的拍（$c\le\tfrac12$ 时可分的拍几乎必然无穷多次出现，后两个 $c$ 只是在这样的规模里看不到；$c=\tfrac12$ 时为什么极稀，见 J.5.8「分界到 $\tfrac12$」第 2 条之后的说明）。对照：顶点族恰在分界处纠缠的拍所占的份额几乎必然趋于零（「顶点族是 Werner 族」第 2 条）。

## 尚未证明的部分

- (a) 纠缠持续的门槛。记 $c_{\mathrm E}^\sharp$ 为这样的 $c$ 的下确界：存在 $\lambda_{\mathrm a}<1$，使最大本征值不小于 $\lambda_{\mathrm a}$ 的每一个单叶的态，对每一条门序列、每一拍都有 $\lambda_1>\tfrac12$。已证 $c_{\mathrm{sep}}\le c_{\mathrm E}^\sharp\le0.6$：上界是「一般的单叶态」第 2 条 (b)，计算机辅助的证明（手工推导的上界是同处 (a) 的 $c_1\approx0.7712$）；下界：$c\le\tfrac12$ 时有最大本征值为一的态沿某条门序列无穷多次任意接近平谱（J.5.9 结论六第 2 条的证明），$\tfrac12<c<c_{\mathrm{sep}}$ 时纯的根线沿某条门序列经过可分的态（「一般的单叶态」第 3 条 (iii)）。纯的根线只剩 $c_{\mathrm{sep}}\le c<0.50038775$ 这一段没有证明（同处 (iv)）。不在根标架上对角的纯初态在 $c\ge c_\flat$ 时是否仍有 $\operatorname{conc}\ge x_*$，没有证明；$c<c_\lozenge\approx0.6106$ 时集合 $\{\lambda_1\ge\tfrac12(1+x_*)\}$ 对一般的态不是一拍不变的（「数值」），所以一拍之内做不到。卡在：第 2 条 (b) 的松弛本身到不了约 $0.5937$ 以下；任何只看一拍、只用最大本征值的水平集的论证到不了 $c_{\mathrm{univ}}\approx0.567$ 以下（两者都是 `NUM`），再往下要看多拍或用更细的不变集；J.5.9 结论三的 $\lvert\zeta\rvert$ 下界落在可分球里，纯度引理的二次式在 $c<c_1$ 时没有实根。
- (b) 根标架正区里的一切初态。“对每一条门序列最终一直纠缠”在 $c>c_{(1)}'$ 与 $c=0.502,\ 0.5021,\ 0.503$ 时已证，$c<c_{\mathrm{sep}}$ 时不成立（「一般的单叶态」第 5 条 (iii)），$[c_{\mathrm{sep}},c_{(1)}']$ 的其余部分没有证明。“对每一条门序列 $\liminf\operatorname{conc}\ge x_*$”在 $c>c_{(1)}$ 与 $c=0.503$ 时已证，$\tfrac12<c<c_\flat$ 时不成立（同处），$[c_\flat,c_{(1)}]$ 的其余部分没有证明。
