# 八分球门地址、球面面积与兰道边界

从带符号的地址及其整数门字出发，比较逆序或重复标架时的次序、球面面积与相应的级数。

<a id="mirror-arc-octant-register-rotation-obstruction"></a>

**八分球转过三分之一圈后，同一观察者还能接受完全相同的半数门吗？** 用 $R$ 循环置换三个顶点。§30.7 的子胞由顶点射线相加而得，因此 $R$ 在任意深度都把三个角胞符号循环为 $0\to1\to2\to0$，并保留中心符号 $3$。深三处的 $64$ 个地址中，只有 $333$ 可以在这次旋转下不动。其余地址组成 $21$ 个长度为三的轨道。若一次判断只能给出通过或停机，旋转不变的通过集合便只能由完整轨道组成，其大小模三为 $0$ 或 $1$。而 §38.18 的整数种子 $1$ 恰可通过 $32$ 个双侧门，$32\equiv2\pmod3$。因此无论怎样将 $64$ 个门双射到这些地址，总有一次通过判断随 $R$ 改变。此处固定种子与仪器判据，仅旋转待测子胞。[四叉子胞的次序](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [整数门的奇偶判据](ch03-s04-s11-composable-smoothing-windows.md)

`ARGUED` 对任意含 $32$ 个地址的通过集合 $S$，至少有一个选取不完整的三元轨道，每个这样的轨道对对称差 $S\mathbin{\triangle}R S$ 恰好贡献两个地址。所有双射中的最小差是二，取十个整轨道、再从另一三元轨道取两个地址即可。作为具体安装，将每个四叉位写成 $2a_t+b_t$，以 $a$ 为内卦、$b$ 为外卦。通过条件是符号 $1,2$ 合计出现偶数次。直接按 $w\in\{0,1,2,3\}^3$ 枚举并删除重复的 $(w,Rw,R^2w)$ 轨道，得五个三元轨道全通过、十六个三元轨道各通过一个，另有中心 $333$ 通过。于是此安装的对称差为 $32$，在三种观察方位上均匀取平均后，$16$ 个地址的通过概率为 $1$，其余 $48$ 个为 $1/3$。

上述平均需要说明观察者怎样携带方向记忆。取三幅图中仅一幅能通过的局部地址，如 $000$，在每帧指定同一局部地址并由一次成功后的整数状态接续。若首帧均匀抽取方向并将其保持到第 $r$ 帧，所有帧均通过的概率为 $1/3$。若每帧独立重抽一次方向，概率为 $3^{-r}$，这里 $r\ge1$。两种相同的单帧正读数给出了可区分的多帧观察条件。

<a id="mirror-arc-interleaved-octant-gate-domain"></a>

**两个镜像子胞在整数门中读出什么？** 令 §30.7 的三个角胞依次为 $0,1,2$，中心胞为 $3$。`MODEL` 取一项跨章节编码约定。将从根向下的三个四叉位写成 $c_t=2a_t+b_t$，按时间次序把三位 $a$ 交给内卦、三位 $b$ 交给外卦。每卦自下往上排爻，$1$ 表示阳。§38.18 的六素数寄存器依次给这六位配 $2,3,5,7,11,13$。三次选择 $312$ 读为内离 $101$、外兑 $110$，登记数 $770$。地址 $321$ 对调内外卦，登记数 $546$。[四叉子胞](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [卦表与寄存器](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L428)

设 $B_w$ 的三列是地址 $w$ 的整数顶点射线。父胞 $(p,q,r)$ 的中心子胞保留有序列 $(q+r,r+p,p+q)$。交换第二、第三坐标的矩阵为 $P$，同时交换地址符号 $1,2$ 的置换为 $\sigma$。从四个子矩阵逐个得到 $B_{\sigma w}=P B_w P^\top$，因为乘积中相邻的 $P^\top P$ 消去。两个三角形在父球面上互为镜像，立体角的绝对值相同。取四元数 $u_a=(1+(2a_1-1)i+(2a_2-1)j+(2a_3-1)k)/2$，外卦同理。双侧门的有向读数为 $H_{ab}(q)=u_a q\bar u_b$。在 $q=1$ 处，$312$ 输出 $-j$，$321$ 输出 $+j$。一般地交换内外卦会将 $H_{ab}(1)$ 变为它的四元数共轭。这一对输出在单位四元数的射影商中同点，保留旋量符号的仪器可以分辨两者。将此符号差接到同一干涉仪仍须规定参考臂与输运。

现在让观察者每帧指定一个门，仅当结果四个分量都是整数时才准其通过。记 $m$ 为中心选择的次数，$d$ 为两卦的汉明距离。一位 $0$ 给权 $1$，$1,2$ 各给权 $y$，$3$ 给权 $x$，整帧的联合计数多项式为 $(1+2y+x)^3$，单项式为 $x^m y^d$。几何子胞的整数矩阵行列式为 $2^m$。算术侧 $H_{ab}(1)$ 是赫维茨单位，实部为 $1-d/2$。它在整数格中当且仅当 $d$ 为偶数，因为单位中只有整数坐标和全半整数坐标这两类。取偶次 $y$ 项并令 $y=1$，按 $m=0,1,2,3$ 分出的可通过地址数为 $13,15,3,1$。

从种子 $1$ 出发，可通过后状态必在八个带符号的坐标单位中。共轭 $q\mapsto u_a q\bar u_a$ 循环置换带符号的虚轴，任一坐标单位的右乘也只作带符号的坐标置换。利用 $H_{ab}(q)=(u_a q\bar u_a)H_{ab}(1)$，下一帧仍恰有 $32$ 个选择。于是 $r$ 帧有 $32^r$ 个逐步满足整数条件的有序门串。把种子改为 $2$，每步读数始终是某个赫维茨单位的两倍，$64^r$ 个门串全部可通过。两个种子的方向相同，四元数坐标寄存器保留的尺度决定了可继续的地址集合。上述计数遍历外部可指定的门串。给定一张有优先级的分式表时，每步由第一项可执行规则确定。


把上述计数同时按 $r$ 帧的中心选择总数 $K$ 与汉明距离总和 $D$ 分层。对于种子 $1$，每个带符号坐标状态准许同一组偶距离门，故相应有序门串数为
$$
[x^K y^D]\big((1+x)^3+12(1+x)y^2\big)^r .
$$
括号内正是逐帧取 $(1+x+2y)^3$ 中偶次 $y$ 项的结果。种子 $2$ 准许每帧全部门，对应计数为 $[x^K y^D]\,(1+x+2y)^{3r}$。例如两帧若距各为一，总距虽然为二，种子 $1$ 会停在第一帧。逐帧先筛再乘已经排除了这些路径。

<a id="mirror-arc-octant-three-view-joint-law"></a>

**绕八分球对角线从三个方位依次看同一个地址，需要记几次整除读数？** 固定整数种子 $1$，均匀抽取一次三级地址。对同一个地址，分别在方位 $0^\circ,120^\circ,240^\circ$ 虚读同一门是否可执行，每次均从同一初态试算。定义 $b_j=1$ 表示在第 $j$ 个方位可执行。采用逐层拆成内卦、外卦各一位的编码。默认编码下，三个读数的有序结果为 $111,100,010,001$，每种恰有 $16$ 个地址。任意一位提供一比特，任意两位合计两比特。记下前两位，第三位可以精确恢复。这些读数针对三个备选方位，若让第一道门改变了第二次的种子，需重新计算。[三重旋转与门的整除](#mirror-arc-octant-register-rotation-obstruction)

允许每一层自行把四个符号双射到四种二位值。令 $M_i$ 为第 $i$ 层中内外位不同的两个符号。对单个均匀四叉位 $d$，记 $R$ 循环置换三个角、保留中心 $3$。两个指示量 $[d\in M_i],[Rd\in M_i]$ 逐一取遍四种组合。若 $M_i$ 含中心，则 $M_i$ 与其旋转共享中心；若只含两个角，则两集共享一个角。两集大小都为二，交集大小一保证了四格计数各一。第三个指示量满足
$$
[d\in M_i]\mathbin{\oplus}[Rd\in M_i]\mathbin{\oplus}[R^2d\in M_i]=[3\in M_i].
$$
三个角遍历一圈，中心自身被读三次，二者都给出右侧的奇偶值。种子 $1$ 通过当且仅当内外卦三位的总差异数为偶数。因此，令 $q=\bigoplus_{i=1}^{3}[3\in M_i]$，三次通过位总满足 $b_0\oplus b_1\oplus b_2=1\oplus q$。前两方向的合计奇偶位在 $\{0,1\}^2$ 上均匀，因为三个深度由独立均匀的四叉位组成。故四种满足该约束的结果各占四分之一。逐层取值不同的字典可以翻转三元奇偶关系；每对方向的二元联合概率保持四格各四分之一。

<a id="mirror-arc-octant-cyclic-gate-acceptance"></a>

**根八分球按面积均匀取方向，一个固定观察方位的过门概率是多少？** 用《量子几何》§38.18 的双侧旋子门，并按附录 G 的跨章模型将每个四进位地址 $d=2a+b$ 接至内外三爻。对每个测试固定这套接线，从整数种子 $1$ 开始。附录给出了三轴循环 $g$ 的组合计数。在 $w,gw,g^2w$ 三个方位中，16 个字全通过，另外 48 个字只在一个方位通过。后者按通过的方位分成三组，每组 16 个。这里要比较的是这些实际球面子胞的立体角。[附录 G 的过门分类和交错接线](https://github.com/the-omega-institute/trureturing-books/blob/7cd4d22f6d7976268c143ad013f346497bcb641c/books/omega-unification/zh/appendix-g-octant-gate-area.md?plain=1#L5-L17)

令 $A$ 为 16 个全通过子胞的面积占比。它们是 $333$，两个同角步加一个中心步的九个字，以及 $012$ 的六个排列。根八分球的三个轴循环是球面等距，所以三个仅在一个方位通过的集合各占 $(1-A)/3$。因此，在固定方位测试的通过概率精确为 $(1+2A)/3$。复算时对这 16 个字依次将父三角分为三个角子胞及中心子胞，中心列次序取 $(b+d,d+a,a+b)$。将每个正定向子胞的立体角除以 $\pi/2$ 后相加，得到 $A\approx0.25745432694$ 和单个方位通过率约 $0.50496955129$。[有序边和细分](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

固定未知方位后，还可以主动选择测试字。先试 $000$，若被拒绝再试 $111$。两个字各在不同的唯一方位通过，两次均被拒绝就确定为第三个方位。二元门的单次读数最多区分两种情况，因此两次是最坏情形的最少次数。此处的随机面积比例与主动选择字的测试次数对应不同的实验。

<a id="mirror-arc-octant-address-integer-landau"></a>

**允许的整除路径随深度增长多快？** 取[四叉位的内外卦编码](#mirror-arc-interleaved-octant-gate-domain)。在每帧可独立指定一个门的模型中，要求路径每一步都通过整数检验。给中心子胞引入标记 $t>0$，含 $m$ 次中心选择的一帧赋权 $t^m$，它记录几何矩阵行列式 $2^m$ 的指数。[整数寄存器的奇偶判据](ch03-s04-s11-composable-smoothing-windows.md)将初态分成两类。坐标和为偶数时全部 $64$ 个门都可执行。坐标和为奇数时，只有汉明距离为偶数的门可执行。成功一步后范数平方守恒，因此坐标和的奇偶性不变。两类寄存器的一帧权总和分别为

$$
W_{\rm even}(t)=(3+t)^3,\qquad W_{\rm odd}(t)=13+15t+3t^2+t^3.
$$

`ARGUED` 以 $64^r$ 为深度 $r$ 的地址尺度。给每条路径乘上各帧权，合计得到 $W(t)^r$，其中 $W$ 按初态选取。这一数值系数逐项为正。在 $\Re s>\log W(t)/\log64$ 上，直接求和得

$$
D_t(s)=\sum_{r\ge0} W(t)^r 64^{-rs}
     =\frac{1}{1-W(t)64^{-s}}.
$$

沿实轴从右侧靠近收敛边界，各项同号累加。分母在实边界 $s=\log W(t)/\log64$ 处的一阶导数为 $\log64$，故延拓在此有留数 $1/\log64$ 的简单极点。令 $t=1$，种子 $1$ 与 $2$ 的方向相同，收敛横坐标依次为 $5/6$ 与 $1$。这是兰道单侧非负性在可显式求和的地址模型中的算例。读数统计允许的有序门串，各条的权重由中心选择数决定。将这些权重赋给球面面积、贝里振幅或黎曼零点谱，都需要另外给出联系两套测量的公式。

<a id="mirror-arc-octant-area-weighted-landau-boundary"></a>

**局部层号归零后，父胞中的贝里面积在多深的读数里还能看见？** 按 §30.7 的四叉次序，每三次细分记作一帧。把该规则重复到任意有限帧数，是这里对实验卡的延伸。每次以子胞在原球面上的立体角除以父胞立体角，作为有记录的选胞概率。沿地址相乘，深 $r$ 帧的胞 $h$ 恰得权重 $A_h/A_0$，其中 $A_0=\pi/2$。在选定胞内，令两臂比较同一输入射线上的恒等输运与沿正向边界的最短门闭环。后者相位为 $-A_h/2$。在闭环臂加入 $\theta_*=\cos\theta_*$ 的相对偏置和一拍黎曼零点谱相位。按[冻结经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)，以正权 $(1-\Re z_\rho)/\lambda_1$ 对单位相位 $z_\rho=1-1/\rho$ 平均，$\lambda_j=\sum_\rho(1-\Re z_\rho^j)$。共轭配对给出 $K=\lambda_2/(2\lambda_1)-1\simeq0.999196807$。零点按解析重数计，$t_\rho=1-\Re z_\rho=1/(2|\rho|^2)$，零点计数给出 $\sum_\rho t_\rho=\lambda_1<\infty$。固定 $j$ 时 $1-\Re z_\rho^j\le j^2 t_\rho$。由 $\lambda_1=1+(\gamma_E-\log(4\pi))/2<1$，每个 $t_\rho\le\lambda_1$，故 $\Re z_\rho\ge1-\lambda_1$，正权平均严格给出 $K\ge1-\lambda_1>0$。[Li 系数与零点](https://arxiv.org/abs/math/0404394) 所得端口均值是各胞内部二臂干涉强度的经典平均。重新相干合并不同地址须另行指定它们的相对相位。[四叉整数规则](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

$$
F_r=\sum_{|h|=3r}\frac{A_h}{A_0}\,\frac{1+K\cos(\theta_*-A_h/2)}2,\qquad
P_\infty=\frac{1+K\cos\theta_*}2 .
$$

原始递推会对边和取本原代表。三列在模二下始终非零且两两不同，故每条边和有奇坐标。边和的公因子又整除该步的整数行列式，其绝对值为二的幂。两者合起来说明本步无需除去任何因子，下一步的高度确实由原来的高度相加得到。[§30.7 的归纳计算](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

把每条整数顶点射线归一到平面 $x+y+z=1$。设三个原始列的坐标和为 $a,b,c>0$。平面三角形相对根胞的面积为 $|\det B|/(abc)$。保留第一列的角胞占父胞 $bc/((a+b)(a+c))$，另两个角胞轮换指标。中心胞面积比为 $2abc/((a+b)(b+c)(c+a))\le1/4$。深 $n$ 时三个高度的最大最小比至多 $n+1$。初始比为一，保留高度 $a$ 时新高度是 $a,a+b,a+c$，比值至多比原来大一。中心子胞取三个两两和，最大最小比至多为原比。因此下一层每个角胞的面积比至多 $((n+1)/(n+2))^2$，中心胞亦满足此界。连乘给出任意深 $n$ 胞的平面面积至多为根面积的 $(n+1)^{-2}$。始终保留同一原始角的地址恰取等号。

从平面径向投到单位球面，面积雅可比是 $1/(\sqrt3\|x\|^3)$，介于 $1/\sqrt3$ 与 $3$ 之间。平面根面积为 $\sqrt3/2$。于是各胞均有 $A_h\le3\sqrt3/(2(n+1)^2)$，反复保留一角的胞又有 $A_h\ge1/(2(n+1)^2)$。单胞端口相对 $P_\infty$ 的增量为 $K\sin(\theta_*-A_h/4)\sin(A_h/4)>0$。用 $\sin(A_h/4)\ge A_h/(2\pi)$ 保留一个角胞得下界，用 $\sin(A_h/4)\le A_h/4$ 和全体权重之和为一得上界。写 $e_r=F_r-P_\infty$、$n=3r$，则

$$
\frac{K\sin(\theta_*-\pi/8)}{4\pi^2(n+1)^4}\le e_r\le
\frac{3\sqrt3K}{8(n+1)^2}.
$$

选取地址数尺度 $64^r$，置 $H(s)=\sum_{r\ge0}F_r64^{-rs}$。在 $\Re s>0$ 减去 $P_\infty/(1-64^{-s})$ 后，余项 $E(s)=\sum e_r64^{-rs}$ 连续延至虚轴，因为级数在闭右半平面绝对且一致收敛，所定义的函数连续。沿实轴 $\sigma\downarrow0$，$\sigma H(\sigma)\to P_\infty/\log64$。单侧下界又给出 $-E'''(\sigma)=(\log64)^3\sum r^3e_r64^{-r\sigma}\to+\infty$。若 $E$ 在零点附近有亚纯延拓，沿正实轴有界会使奇点可去，与三阶导数发散矛盾。因此这个模型的正端口既有显式的径向首项，去掉该项后仍有实边界奇性。这是带面积权的探测器的书面推导。由[碰撞矩估计](#mirror-arc-octant-collision-moment-berry-regularity)，$e_r=\Theta(r^{-4})$。$E$ 的前两阶导数连续延至闭右半平面，且沿正实轴有 $-E^{(3)}(\sigma)=\Theta(\log(1/\sigma))$。以浮点数遍历 $1,64,4096,262144$ 个胞，分别得到 $F_0=0.999063,\ F_1=0.874207,\ F_2=0.869490,\ F_3=0.869281$，而 $P_\infty\simeq0.869246$。

<a id="mirror-arc-parent-berry-swapped-central-corner-blocks"></a>

**交换角胞和中心胞，哪些观察还能读出先后？** `MODEL` 每帧用三次四分，每个四叉位以高、低两位分别送入内、外卦。取角胞帧 $000$ 与中心帧 $333$。它们的双侧门分别为 $\bar u q u$ 与 $u q\bar u$，其中 $u=(1+i+j+k)/2$。这两个共轭均循环置换三个虚坐标轴，方向互逆，因而对每个整数四元数都可执行。比较先取 $r$ 帧角胞再取 $r$ 帧中心胞与相反的次序。二者对任意输入的终算子都是恒等。种子 $1$ 的每一帧读数也都是 $1$。[三个角胞与中心胞的射线递推](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [卦表与双侧门](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L396)

在父球面上用短大圆弧沿末端子胞的三个顶点绕行一次，量自旋二分之一贝里相位的绝对值 $\phi$，即三角形的半立体角。令 $n=3r$，$J$ 为三阶全一矩阵。两块射线变换分别为
$$
A_n=I+n e_1(e_2+e_3)^\top,\qquad C_n=(2^n/3)J+(-1)^n(I-J/3).
$$
按上述两种先后，每个累计矩阵分别是 $A_nC_n$ 与 $C_nA_n$，行列式都是 $2^n$。对其有序列 $v_i$ 置 $N_i=\|v_i\|$。半立体角公式为 $\tan\phi=2^n/(N_1N_2N_3+\sum_{\rm cyc}(v_i\cdot v_j)N_k)$。$r=1$ 时角胞在前的三列为 $(20,3,3),(18,2,3),(18,3,2)$，给出 $\phi=0.00029061649\ldots$ 弧度。中心胞在前的三列为 $(2,3,3),(9,11,12),(9,12,11)$，给出 $0.00123501242\ldots$ 弧度。在各次归零时携带有序矩阵或其格拉姆矩阵，可在同一父球面度量中重建这项相位。

`ARGUED` 角胞在前时，$A_n C_n$ 每列都是 $(2^n/3)(1+2n,1,1)^\top+O(n)$。中心胞在前时，$C_n A_n$ 第一列为 $(2^n/3)(1,1,1)^\top+O(1)$，其余两列为 $(n+1)(2^n/3)(1,1,1)^\top+O(n)$。各组三列的两两单位内积都趋于一，故半立体角公式的分母渐近 $4N_1N_2N_3$。利用 $\arctan x\sim x$，两种次序依次给出
$$
\phi_{AC,r}\sim\frac{2^{-6r}}{32r^3},\qquad
\phi_{CA,r}\sim\frac{\sqrt3\,2^{-6r}}{12r^2}.
$$

选择深度尺度 $2^r$，对每种次序令 $F(s)=\sum_{r\ge1}\phi_r2^{-rs}$。两者的正系数级数有同一收敛横坐标 $-6$，在实边界本身都收敛。每求一次导数，系数乘 $-r\log2$。角胞在前时 $F'$ 在边界有有限的右极限，$F''$ 从右趋于正无穷。中心胞在前时 $F'$ 已从右趋于负无穷。首次发散都是对数级，因为对应的加权项在边界渐近常数乘 $1/r$，且对 $\epsilon>0$ 有 $\sum_{r\ge1}2^{-r\epsilon}/r=-\log(1-2^{-\epsilon})$。在这个单侧正性算例里，首次发散的导数阶数记录了次序。相位取自末端子胞的边界输运，计算其导数的尺度取自成对的帧数。

<a id="mirror-arc-gate-round-address-Landau"></a>

**同样的 32 个门，每帧都能执行时，在父球面上占多大面积？** 取整数种子 $1$。沿用[逐位交织的门编码](#mirror-arc-interleaved-octant-gate-domain)，每帧外部指定一门，输出属于整数四元数就带入下一帧。经过 $r$ 帧共有 $32^r$ 条通过记录。固定记录的抽样后，在胞内部测量亮端口，取 $P(A)=(1+K\cos(\theta_*-A/2))/2$。$A$ 是根球面上的子胞立体角。正向最短边闭环臂带一额外零点谱拍和相对偏置 $\theta_*=\cos\theta_*$，另一臂作恒等输运。由[经过定向校准的二臂读数](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-attention-li-positive-readout)，谱核 $0<K<1$ 来自登记的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)和 Li 权。$0<A\le\pi/2$ 且 $0<\theta_*<1$ 给出 $1/2\le P(A)\le1$。一次实验的不同地址留在不同记录中。

在相同的通过集合 $\mathcal H_r$ 上，令 $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$ 为等地址抽样的成功亮端概率，$V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$ 为在原八分球均匀选一方向时的对应概率。曲边上的地址歧义只占零面积。第一种实验有 $2^{-r-1}\le U_r\le2^{-r}$。第二种实验中，连续 $r$ 次指定 $000$ 自身就贡献正质量。该门两侧旋子相同，对种子 $1$ 的每次作用都返回 $1$。置 $n=3r$，其原始顶点是 $e_1,ne_1+e_2,ne_1+e_3$，有向行列式为一。短弧三角的固角公式给出
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
因此 $1\ge V_r\ge A_{3r}/\pi$。三帧时门计数为 $32768$，数值遍历给出 $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$。在前三帧，两个数值接近。[§30.7 球面递推](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

对两种仪器都以 $64^r$ 作狄利克雷尺度。夹在两个几何级数之间，$\sum_r U_r64^{-rs}$ 的实收敛横坐标恰为 $-1/6$。对 $\sum_r V_r64^{-rs}$，$V_r\le1$ 保证在 $\Re s>0$ 绝对收敛，单一角胞的多项式下界使每个实 $s<0$ 的通项不能趋零。故实横坐标恰为零。更具体地，在 $\sigma>0$ 逐项求导，负导数 $(\log64)\sum_r rV_r64^{-r\sigma}$ 在 $\sigma\downarrow0$ 时趋于正无穷，因为连续角胞已给出调和级数的下界。由[停机帧的尾概率估计](#mirror-arc-octant-sphere-gate-lifetime)，$V_r\le S_r=O((r+1)^{-1417/1350})$，因此 $\sum_r V_r$ 在 $s=0$ 收敛。两种取样法使用相同的整除门、同一初态和相同相位标定。可观测的差异来自地址所带的概率质量。

<a id="mirror-arc-octant-reversed-loop-average"></a>

**同一条胞边界来回各绕一次，怎样从仪器上分出方向和面积？** 在[按父球面面积抽样的实验](#mirror-arc-octant-area-weighted-landau-boundary)中固定零点谱拍 $k=1$ 及相对偏置 $\theta_*$，两次独立测量只翻转闭环方向。记正向和反向的亮端口为 $P_-$ 和 $P_+$，贝里相位分别为 $-A/2$ 和 $+A/2$。两次端口的均值与差分别给出
$$
(P_-+P_+)/2=(1+K\cos\theta_*\cos(A/2))/2,\qquad
P_- -P_+=K\sin\theta_*\,\sin(A/2).
$$
根八分胞的面积 $A=\pi/2$，此时两次读数约为 $0.999063$ 与 $0.523130$。翻转方向并各读一次，会保留第二个公式的符号信息。若仪器只留两次强度的均值，单胞相对零面积极限 $P_\infty$ 的亏额为 $K\cos\theta_*\sin^2(A/4)$。它从面积的二次项起步。

令 $d_r$ 为上述亏额按父球面面积加权的平均，$n=3r$。重用全体 $A\le3\sqrt3/(2(n+1)^2)$ 及同一个反复保留的角胞 $A\ge1/(2(n+1)^2)$。在下界保留这一胞的权重 $2A/\pi$，并取 $A/(2\pi)\le\sin(A/4)\le A/4$，得到
$$
\frac{K\cos\theta_*}{16\pi^3(n+1)^6}\le d_r\le\frac{27K\cos\theta_*}{64(n+1)^4}.
$$
在本探测器标定下 $K\cos\theta_*>0$。因此 $\sum d_r64^{-rs}$ 及前两阶导数都在闭右半平面连续。沿正实轴趋零时五阶导数趋于负无穷，因为 $\sum r^5d_r$ 发散。由[碰撞矩估计](#mirror-arc-octant-collision-moment-berry-regularity)，$d_r=\Theta(r^{-6})$。三、四阶导数也连续延至闭右半平面。沿正实轴趋零时，五阶导数的绝对值以 $\Theta(\log(1/\sigma))$ 增长。三帧遍历 $262144$ 个胞时，保留方向的正向读数超过 $P_\infty$ 约 $3.56\times10^{-5}$，均分两种方向后读数低于它约 $3.56\times10^{-8}$。两组使用相同的路径和抽样概率，操作上仅改变了方向读数的保存方式。

<a id="mirror-arc-octant-collision-moment-berry-regularity"></a>

**八分球内多条独立方向经过多少层才分到不同子胞？这怎样决定贝里读数的边界导数？** `MODEL / ARGUED` 在[父球面取样实验](#mirror-arc-octant-area-weighted-landau-boundary)中沿用 §30.7 的四子胞整数细分。记深度 $n$ 的子胞在原球面上的面积份额为 $m_w$。对每个固定实数 $s>1$，
$$
\sum_{|w|=n}m_w^s\asymp_s(n+1)^{-2s}.
$$
整数 $s$ 时，左边就是 $s$ 条独立均匀方向在全部 $n$ 次细分后仍占同一子胞的概率。各方向只在根上抽一次。

先在 $x+y+z=1$ 的原三角形取均匀平面面积，记子胞相对其父胞的面积份额为 $f_j$。设计一个可停机的取样过程，每步以概率 $f_j^s$ 进入子胞 $j$，余下概率停机。能走满 $n$ 步的概率恰为深度 $n$ 各平面面积份额的 $s$ 次幂和。将这条路径分段。从根或上一段终点出发，若走中心步就结束本段。若走角步，就沿同一个角尽可能重复，把成功走出的第一个不同步也计入本段，然后重新开始。发生停机时只计算已经走完的步数。

在每一段的起点，三列坐标和（高度）最大值至多为最小值的三倍。根上三者相等。若高度为 $a,b,c$，保留第一角 $\ell\ge1$ 次后得到 $a,B=b+\ell a,C=c+\ell a$。有 $B,C\ge a$，而高度的三角不等式给出 $|B-C|\le a$。改走第二角后得到 $(a+B,B,B+C)$，最大值至多为 $3B$，最小值为 $B$。换第三角同理，走中心步则三个两两和的最大最小比至多为二。三角不等式由四种高度更新保持。

平衡起点的每一角所占份额至多 $(3/4)^2$，例如第一角取 $bc/((a+b)(a+c))$。中心份额为 $2abc/((a+b)(b+c)(c+a))\le1/4$。因此从段首成功走出第一步的总概率至多 $q=(9/16)^{s-1}<1$，能到达第 $i$ 段的概率至多 $q^{i-1}$。同一角连续走 $t$ 步的条件概率为 $[bc/((b+ta)(c+ta))]^s\le[3/(t+3)]^{2s}$。若本段长度 $L_i$ 至少为整数 $u\ge2$，其前 $u-1$ 步必定是同一角。对三个角求和，得到对任意段首统一的尾界 $\Pr(L_i\ge u\mid\text{到达本段})\le C_s(1+u)^{-2s}$，增大常数即可覆盖所有实数 $u\ge0$。

置 $\alpha_i=6/(\pi^2 i^2)$，使 $\sum_i\alpha_i=1$。总步数达到 $n$ 时，至少有一段达到 $\alpha_i n$。对各段求和给出上界 $C'_s n^{-2s}\sum_i q^{i-1}i^{4s}$，级数收敛。从根连续 $n$ 次保留同一角，其平面面积份额为 $(n+1)^{-2}$，单此一胞就给出所需下界。原三角形径向投影的面积密度有正的上下界，两个不等式因而同时适用于球面份额。

回到[正反向平均的读数](#mirror-arc-octant-reversed-loop-average)，令 $A_w=(\pi/2)m_w$，帧数 $r$ 对应 $n=3r$。已定的正校准下，单胞的正向超额与 $A_w$ 同阶，正反平均的缺额与 $A_w^2$ 同阶。再以 $m_w$ 加权求和，前者深度衰减为 $\Theta(r^{-4})$，后者 $d_r=\Theta(r^{-6})$。所以 $\sum_r d_r64^{-rz}$ 的前三阶和第四阶导数均绝对一致收敛到闭右半平面，确定了前文留下的第三、四阶边界正则性。沿实轴 $z=\sigma\downarrow0$，五阶导数为负且绝对值与 $\log(1/\sigma)$ 同阶，来自 $\sum_{r\ge1}e^{-r\sigma\log64}/r$。正向超额的级数同理有连续的前两阶导数，三阶导数在实轴的绝对值以对数阶发散。

## 面积矩与八分球地址的熵

<a id="mirror-arc-octant-address-entropy-orders"></a>

**用一条方向编码地址与用多条方向寻找同胞，对观察者提出相同的记忆需求吗？** `MODEL / ARGUED` 从原八分球均匀抽取一个方向，沿[同一棵细分树](#mirror-arc-octant-collision-moment-berry-regularity)读入 $n$ 个四进制位。对地址面积份额 $m_w$，用自然对数定义 $H_1(n)=\sum_w m_w\log(1/m_w)$ 及 $H_s(n)=\log(\sum_w m_w^s)/(1-s)$（$s>0,\ s\ne1$）。对每个固定 $s>1$，面积矩给出
$$
H_s(n)=\frac{2s}{s-1}\log(n+1)+O_s(1).
$$
而对每个 $0<s\le1$，$H_s(n)=\Theta(n)$。第一式中的常数允许依赖 $s$。

为证明香农熵的线性下界，保留同角重复段的分法，对一条真实方向按球面面积进入每个子胞。每个平衡段首的每一角至少占父球面面积 $1/(48\sqrt3)$，故下一个地址位的条件熵至少为 $h=-\log(1-1/(48\sqrt3))>0$。从这样的起点，段长至少为 $t\ge2$ 时前 $t-1$ 步保留同一角。球面和平面密度之比有常数界，前文的同角面积估计给出 $\Pr(L\ge t\mid\text{段首历史})\le C/(1+t)^2$，故所有段首的条件平均长度均至多为某个有限的 $M$。

记 $J_n$ 为已读位数严格小于 $n$ 时遇到的段首数目，根算一个。由这些段首开始的完整段覆盖前 $n$ 位，且是否计入某个段首由当时的历史决定。逐段条件化得到 $n\le M\,\mathbb E J_n$。由熵的链式法则，每个这样的段首贡献至少 $h$ 的条件熵，得到 $H_1(n)\ge hn/M$。所有地址共有 $4^n$ 个，故 $H_s(n)\le n\log4$。对 $0<s<1$，在抽到的地址上将 Jensen 不等式用于 $\exp((1-s)\log(1/m_w))$，得到 $H_s(n)\ge H_1(n)$，完成剩余范围的估计。

平均无损编码长度由 $H_1$ 控制，例如二进制前缀编码可达到小于 $H_1/\log2+1$ 比特的平均长度，其下界为 $H_1/\log2$。若观察者只问两条独立方向是否落入同一个地址，负对数碰撞概率为 $H_2(n)=4\log(n+1)+O(1)$。两次观察的统计问题不同，即使两者使用完全相同的地址树和根球面面积。

<a id="mirror-arc-octant-collision-leading-berry-constant"></a>

**哪些角点决定面积碰撞及贝里边界导数的首项系数？** `MODEL / ARGUED` 沿用[分段的面积取样](#mirror-arc-octant-collision-moment-berry-regularity)，这次每步直接使用原球面的条件面积份额 $f_j$，以 $f_j^s$ 进入子胞。固定实数 $s>1$。记 $\mathcal E$ 为按该规则开始一段时的所有有限前缀，含空前缀。对 $p\in\mathcal E$，令 $B_p$ 为实际整数列矩阵，$a_{pj}$ 为其第 $j$ 列。则
$$
n^{2s}\sum_{|w|=n}m_w^s\longrightarrow C_s
=\sum_{p\in\mathcal E}\sum_{j=1}^3
 \left(\frac{|\det B_p|}{\pi\lVert a_{pj}\rVert^3}\right)^s .
$$
这些项按入口前缀与角编号相加，同一几何顶点的不同取样历史各有自己的权重。

在平衡入口，每个角至少占父三角形平面面积的 $1/16$。球面与平面面积密度最大最小比至多 $3\sqrt3$，故最大球面子胞份额至多为 $1-1/(48\sqrt3)$。以其 $s-1$ 次方作 $q<1$，就得到前文相同形式的入段概率和段长上界。给定入口 $p$，在第 $j$ 角连续 $t$ 步后的列可依次写成 $a,b+ta,c+ta$。代入球面三角形的半立体角正切公式，分子为 $|\det B_p|$，分母渐近于 $4t^2\lVert a\rVert^3$。因根立体角为 $\pi/2$，该子胞的根面积份额乘以 $t^2$ 后趋于 $b_{pj}=|\det B_p|/(\pi\lVert a\rVert^3)$。

到达特定前缀 $p$ 并连续 $t$ 步保留某角的概率等于相应根面积份额的 $s$ 次幂。本段长至少为 $t$ 的事件介于连续保留某角 $t$ 步和 $t-1$ 步的两个事件之间（$t\ge2$）。因已有统一的条件尾界，先在固定段号内对入口求和，再对段号求和，均可用控制收敛。第 $i$ 段的归一化尾系数被常数乘 $q^{i-1}$ 控制，因此上式所列正级数收敛。

为从单段过渡至总长，先保留前 $M$ 段，未到达的段长取零。任意两段同时超过 $\eta n$ 的概率是 $O_{\eta,s}(n^{-4s})$，只需在较晚段的入口按此前历史条件化，应用统一尾界两次。至少一段达到 $n$ 给出各单段系数之和的下界。反向，若前 $M$ 段合长达到 $(1-\epsilon)n$，而没有一段达到 $(1-2\epsilon)n$，则至少两段达到 $\epsilon n/M$，其中 $0<\epsilon<1/3$。剩余段总长超过 $\epsilon n$ 的概率乘 $n^{2s}$ 后至多为 $C_s'\epsilon^{-2s}\sum_{i>M}q^{i-1}i^{4s}$。先令 $n$、再令 $M$ 趋于无穷，最后令 $\epsilon$ 趋于零，即得总长的首项。只加入口深度至八的正项，$s=2,3$ 的部分和约为 $0.62972992$ 与 $0.14397582$。

设根立体角为 $A_0=\pi/2$，$K$ 为前文谱钟的对比度，$\theta_*$ 为校准偏置。用最大子胞面积趋零及正弦、余弦的一致展开，便有 $r^4(F_r-P_\infty)\to K\sin\theta_*\, A_0 C_2/(4\cdot3^4)$，以及 $r^6d_r\to K\cos\theta_*\,A_0^2 C_3/(16\cdot3^6)$。后一个常数再乘 $-(\log64)^5$，就是五阶导数在正实轴上除以 $\log(1/\sigma)$ 的极限。

<a id="mirror-arc-octant-collision-coefficient-index-one"></a>

**面积矩指数从上方趋近一时，角点首项系数怎样增长？** `MODEL / ARGUED` 对[入口级数给出的 $C_s$](#mirror-arc-octant-collision-leading-berry-constant)，当 $s\downarrow1$ 时有 $C_s\asymp1/(s-1)$。这里先对每个固定的 $s>1$ 取深度极限，再考察该极限的系数。

记入口前缀 $p$ 的根球面份额为 $m_p$。在平衡入口，三列高度互相至多相差三倍，三列的欧氏范数也在固定倍数以内。立体角公式的分母位于三个范数之积与其四倍之间，半立体角的正切在 $[0,1]$ 中，反正切与其自变量在该区间可用正的常数倍互相界定。因此每个角的系数 $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$ 都与 $m_p$ 同阶，比较常数与入口无关。在 $1<s\le2$ 上，$C_s$ 因而与 $\sum_{p\in\mathcal E}m_p^s$ 同阶，常数同样可统一选取。

给定一个入口，记 $\pi_v$ 为按真实球面面积走到下一入口时恰好读出完整段字 $v$ 的条件概率。段几乎必然结束，且 $\max_v\pi_v\le p_*=1-1/(48\sqrt3)$。段字构成四进制前缀码，段长的条件均值由同角重复的平方反比尾界统一控制在 $M$ 以内。由前缀码熵界，$H(\pi)\le M\log4$。写 $\eta=s-1$，对 $\exp(-\eta\log(1/\pi_v))$ 取 $\pi_v$ 加权平均，Jensen 不等式与最大概率界给出
$$
e^{-\eta M\log4}\le\sum_v\pi_v^{1+\eta}\le p_*^\eta.
$$
下一入口的根面积为 $m_p\pi_v$。从根开始逐个段号使用这两条统一界，再将所有段号相加，得到
$$
\frac1{1-e^{-\eta M\log4}}\le\sum_{p\in\mathcal E}m_p^{1+\eta}
\le\frac1{1-p_*^\eta}.
$$
两端在 $\eta\downarrow0$ 时都按 $1/\eta$ 增长。这说明把固定指数的深度渐近用于接近一的指数时，必须保留系数对指数的依赖。

<a id="mirror-arc-octant-collision-posterior-directions"></a>

**只知道多条方向在每一层都占同一子胞，能在原球面上把它们定位到哪里？** `MODEL / ARGUED` 从根独立均匀抽取整数 $s\ge2$ 条方向，条件是它们的前 $n$ 个地址位都相同。记[面积矩首项](#mirror-arc-octant-collision-leading-berry-constant)的角点权重为 $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$，令 $v_{pj}=a_{pj}/\|a_{pj}\|$。这些方向的条件联合分布弱收敛到
$$
\frac1{C_s}\sum_{p\in\mathcal E,\ j=1,2,3} b_{pj}^s\,
\delta_{(v_{pj},\ldots,v_{pj})}.
$$
同一方向由多个入口给出时，应把它们的质量相加。

固定一个入口 $p$ 和角 $j$，取深度 $n$ 的字为 $p$ 后连续保留该角直至第 $n$ 位。原始碰撞概率就是该子胞根面积份额的 $s$ 次幂。按 $n^{2s}$ 放大，其极限为 $b_{pj}^s$。该胞另两条边的列为 $b+t a_{pj},c+t a_{pj}$，其中 $t=n-|p|$，故整个球面子胞收缩到 $v_{pj}$。任取有限组不同的入口与角，当 $n$ 足够大时，所列地址互不相同，因为连续保留一个角的途中没有新的段首。对有界连续读数在这些胞内取条件平均，再扩大有限组。面积矩的总极限 $C_s=\sum b_{pj}^s$ 保证其余条件质量可以任意小。这证明上式，也说明固定深度的连续取样如何产生由角点组成的条件极限。

比较根角 $e_1$ 与根边中点 $m=(1,1,0)/\sqrt2$。根角只有从空字保留角 $0$ 的一条历史。中点属于第一级子胞 $0,1,3$。前两个子胞继续保留该点时分别以 $01,10$ 开启下一段，行列式均为一。中心子胞 $3$ 自己开启下一段，行列式为二。这三条路径此后各只有一个仍含该顶点的子胞。因此 $m$ 与 $e_1$ 的极限质量比为 $(2+2^s)/2^{3s/2}$。用以这两点为中心、互不相交、峰值均为一的连续角窗，先取深度极限，再缩窗。对于两条方向，中点与根角的相对读数为 $3:4$，在仅由这两个窗产生的点击中，中点占 $3/7$。三条方向时该质量比为 $5/(8\sqrt2)$。

## 外边本原方向与整除性

<a id="mirror-arc-octant-rim-zeta-collision"></a>

**只统计八分球三条外边上的同胞角点，能否直接读出经典黎曼零点？** `MODEL / ARGUED` 在[同胞方向的条件极限](#mirror-arc-octant-collision-posterior-directions)中，记实数 $s>1$ 时外边角点对面积矩首项 $C_s$ 的未归一贡献为 $B(s)$。整数 $s\ge2$ 时极限分布在外边上的质量为 $B(s)/C_s$。令 $u=3s/2$、$\beta(u)=L(u,\chi_{-4})$。则
$$
B(s)=\frac{3}{\pi^s}\left[1+(2+2^s)\left(\frac{\zeta(u)\beta(u)}{\zeta(2u)}-1\right)\right].
$$

在一条根边上取两条相邻的原始整数射线。含有整段根边子区间的父胞都是角步的后代，故行列式为一。一层细分在边上插入两端原始向量之和。由根边基向量出发，所得边内顶点恰为所有 $p,q\ge1$、$\gcd(p,q)=1$ 的射线 $(p,q,0)$。具体地，在一对相邻的幺模端点基中，目标射线的两个正整数系数决定应进入哪个半区间。减去较小系数会缩小系数和，直到两者都为一才生成目标中点。新顶点诞生于唯一的边区间，所在的三个子胞行列式为 $1,1,2$。以后每个子胞都只有一个角子胞继续含该点。沿每条这样的无限角历史，段首要么已在诞生子胞，要么出现在首次继续保留该点之时，后一次角步保持行列式。于是边内顶点的系数为 $(2+2^s)\pi^{-s}(p^2+q^2)^{-u}$。三个根角各贡献 $\pi^{-s}$。

对整个平方格求 $\sum'(p^2+q^2)^{-u}$。高斯整数的唯一分解给出 $4\zeta(u)\beta(u)$，因子四来自单位；素数 $2$ 分歧，模四余一的素数分裂，余三的素数惰性。把每个非零向量除以坐标最大公因数，得到原始格点和还须除以 $\zeta(2u)$。四条坐标半轴只留下四个单位点，其余格点按四个象限均分，故正整数对的原始和为 $\zeta(u)\beta(u)/\zeta(2u)-1$。加总三条边得所列公式。数值上 $B(2)\approx0.5681798624$、$B(3)\approx0.1409877896$。

右端给出这一未归一边界系数的亚纯延拓。$s=2/3$ 的实单极点留数为 $3(2+2^{2/3})/\pi^{5/3}$，使用 $\beta(1)=\pi/4$、$\zeta(2)=\pi^2/6$。若 $\rho$ 为 $\zeta$ 的非平凡零点，书中冻结的经典 RH 给出 $\operatorname{Re}\rho=1/2$。在 $s=\rho/3$，分母为零；分子两个因子的自变量实部为 $1/4$，由经典 RH 及书中模四特征的零点结论均非零。$2+2^s$ 的零点实部为一。故每个 $\rho/3$ 都是极点，重数恰为 $\rho$ 的重数。在这里去掉格点公因数的步骤产生了分母 $\zeta(3s)$，提供了从路径地址到零点的明确算术联系。 [本书核验的经典 RH 与 Dirichlet GRH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-rim-divisibility-correlation"></a>

**同一个八分球边界地址的两个互素整除门，其通过率能直接相乘吗？** `MODEL / ARGUED` 沿用[外边角点权重](#mirror-arc-octant-rim-zeta-collision)，用三条边和三个根角的总权重归一。边内地址读 $N=p^2+q^2$，根角读 $N=1$。取面积矩指数 $s>1$、$u=3s/2$，并记 $F=\zeta(u)\beta(u)/\zeta(2u)$。先考虑按高斯单位取商的原始格点，以 $N^{-u}$ 加权，包含质量一的单位类。其总量为 $F$。在这个算术分布下，不同素数的赋值由欧拉乘积独立取样。记整除门 $d\mid N$ 的通过率为 $P_0(d)$。

具体地，若 $x=\ell^{-u}$，分裂素数 $\ell\equiv1\bmod4$ 的局部因子为 $(1+x)/(1-x)$，故 $P_0(\ell^k)=2x^k/(1+x)$ 对 $k\ge1$ 成立。素数二的因子为 $1+x$，故 $P_0(2)=x/(1+x)$、$P_0(4)=0$。模四余三的素数整除概率为零，因为原始高斯整数不能同时让两坐标被该素数整除。

在实际的整座外边目录中，每个边内顶点相对于根角多出因子 $2+2^s$。将总权重除以三条边和该共同因子后，正象限内的权重仍为 $N^{-u}$，而 $N=1$ 的权重变为 $1/(2+2^s)$。因此对所有 $d>1$，真实边界通过率是 $P(d)=A P_0(d)$，其中
$$
A=\frac{F}{F-1+1/(2+2^s)}>1.
$$
若 $d,e>1$ 互素，则 $P(de)=P(d)P(e)/A$。两门各有正通过率时，这给出严格的乘积整除不等式 $P(de)<P(d)P(e)$。其差为 $A(A-1)P_0(d)P_0(e)$，完全来自根角和边内顶点所含扇区数不同。对于 $s=2$，$P_0(2)=1/9,\ P_0(5)=1/63$，实际的 $P(2),P(5),P(10)$ 分别约为 $0.40832094,0.05833156,0.00648128$。这些概率均以外边的极限权重为分母。

<a id="mirror-arc-octant-rim-heat-landau-signs"></a>

**用正的高斯窗扫描原始边界地址，线性主项的余差能长久保持同号吗？** `MODEL / ARGUED` 在[一条根边的原始射线目录](#mirror-arc-octant-rim-zeta-collision)中，对每个 $p,q\ge1$、$\gcd(p,q)=1$ 的地址赋予权重 $\exp(-(p^2+q^2)/X)$，权重只取决于原始整数代表。记总和为 $H(X)$，令 $E(X)=H(X)-3X/(2\pi)$。由冻结的经典 RH 定理 [@thm-ou-ch03-imported-rh] 得到移线所需的无零区域，从而对每个 $\epsilon>0$ 有 $E(X)=O_\epsilon(X^{1/4+\epsilon})$。同一条目所引的冻结狄利克雷零点定理用于排除 $\beta$ 在这些非实极点处的抵消。然而，$E(X)/X^{1/4}$ 的上极限严格为正，下极限严格为负。观测量是在根边上逐个计数的热加权地址数。

令 $D(z)=\zeta(z)\beta(z)/\zeta(2z)-1$。对 $c>1$ 作 Mellin 反演可得 $H(X)=(2\pi i)^{-1}\int_{(c)}\Gamma(z)D(z)X^z\,dz$。移到 $\operatorname{Re}z=1/4+\epsilon$（先取 $0<\epsilon<1/4$），只越过 $z=1$ 的极点，其留数给出 $3X/(2\pi)$。移线时的增长控制如下。远离实轴，在 $\operatorname{Re}w\ge1/2+2\epsilon$ 的固定竖带内，$1/\zeta(w)$ 至多多项式增长。在 $2+it$ 周围取左端仍在 $\operatorname{Re}w>1/2$ 的圆盘，选取 $\log\zeta$ 的解析支。中心值有界，实部上界为 $O_\epsilon(\log(2+|t|))$，因为 $\zeta$ 在这条竖带有多项式增长。Borel–Carathéodory 不等式在稍小的同心圆盘控制整个对数，给出所需倒数估计。分子两因子也只有多项式增长，$\Gamma$ 的指数衰减使新竖线绝对可积。

写 $\alpha=1/4$。对 $X\ge1$ 的余差作变换 $F(z)=\int_1^\infty E(X)X^{-z-1}\,dX$。在 $\operatorname{Re}z>\alpha$ 收敛，延拓等于 $\Gamma(z)D(z)-[3/(2\pi)]/(z-1)$ 再减去 $\int_0^1H(X)X^{-z-1}\,dX$ 这一整函数。$F$ 在实点 $\alpha$ 正则，因为交错级数给出 $\zeta(1/2)\ne0$。对任一非平凡零点 $\rho$，$F$ 在 $z_0=\rho/2$ 有与零点同阶的极点。此处没有抵消的理由已由原始格点公式核验。

若 $E(X)\ge-cX^\alpha$ 最终成立，取该不等式成立后的正尾，对其 Mellin 积分使用三角不等式。对 $t\downarrow0$，实点 $\alpha+t$ 的变换为 $c/t+O(1)$，在 $z_0+t$ 的绝对值至多为该数。截去有限起始区间只改动整函数。在非实点，额外的 $cX^\alpha$ 项贡献有界。若 $z_0$ 为单极点，这迫使 $c\ge|\operatorname{Res}_{z_0}F|>0$。若其阶大于一，则任何有限 $c$ 都不够。将同一论证用于 $-E$ 给出另一侧结论。这样，无需假定全部零点为单零点，正权的平滑地址数也会在无界尺度上越过直线主项的两侧。 [原始格点计数的背景](https://arxiv.org/abs/math/0307279)

<a id="mirror-arc-octant-native-hurwitz-bright-floor"></a>

**§38.18 的 64 个原生双侧旋子能把边地址的多少强度送进标量端口？** `MODEL / ARGUED` 对[原始边地址](#mirror-arc-octant-rim-zeta-collision) $(p,q)$ 置 $g=x+y\mathbf i=(p+iq)/(p-iq)$。固定标量端口，量为 $\operatorname{Re}(h)^2$，互补三维端口的量为 $1-\operatorname{Re}(h)^2$。注意力可为每个地址从 §38.18 选任意 $H_{\alpha,\beta}(g)=u_\alpha g\bar u_\beta$，其中 $u_\sigma=(1+\sigma_1\mathbf i+\sigma_2\mathbf j+\sigma_3\mathbf k)/2$。该仪器对固定地址的最优亮度恰为 $\max(x^2,y^2)$，最小剩余量为 $\min(x^2,y^2)$。

标量输出的平方是 $\langle g,\bar u_\alpha u_\beta\rangle^2$，因为逆正交映射把标量单位拉回到 $\bar u_\alpha u_\beta$。这些方向属于 24 个 Hurwitz 单位，按正负识别得到四条坐标轴与八条半整数方向。逐对相乘，四条轴各出现八次，八条半整数直线各出现四次，合计 64。对于 $g=(x,y,0,0)$，半整数方向上的绝对投影至多 $(|x|+|y|)/2\le\max(|x|,|y|)$，而前两条坐标轴给出等号。在任意多帧中串联这些双侧门，标量拉回仍为 Hurwitz 单位，故在固定全局坐标和同一终端仪器下，上界继续成立。单个门已能达到它。此处允许任意门选择，实际整除前提会限制可选的字。

取 $(p,q)=(12,5)$，则 $g=(119+120\mathbf i)/169$；原生门可达到的最小剩余量为 $14161/28561$。边中项射线稠密，故所有地址上这一最小剩余量的上确界为 $1/2$。这里固定的是 §38.18 的具体旋子及其标量端口。若允许标尺随帧任意旋转，须把新增的旋转计入可用操作。

## 正外边角窗与零点的角向通道

<a id="mirror-arc-octant-positive-rim-window-phase"></a>

**怎样在有限地址数下，用非负探测窗读到主项两侧的余差？** `MODEL / COMPUTED` 在[一条边上的原始格点扫描](#mirror-arc-octant-rim-heat-landau-signs)中，取 $y=(p^2+q^2)/X$，给每个地址权重 $w(y)=e^{-y}(1+\cos(7\log y))$。记总读数为 $H_w(X)$。其 Mellin 窗函数为
$$
W(z)=\Gamma(z)+\tfrac12\{\Gamma(z+7i)+\Gamma(z-7i)\}.
$$
线性主项为 $cX$，其中 $c=3W(1)/(2\pi)\approx0.477488370430527$。这是该探测窗自己的校准值。

直接计算 $1\le p,q\le64$ 内的互素对，以区间算术累加。方框外的总权重至多为
$$
4\left(\int_{64}^\infty e^{-t^2/X}\,dt\right)\left(\int_0^\infty e^{-t^2/X}\,dt\right)
\le \frac{X\sqrt{\pi X}}{64}\, e^{-64^2/X}.
$$
两个因子来自方框两侧的并集上界及 $0\le1+\cos(7\log y)\le2$。所得 $H_w(X)-cX$ 在 $X=16$ 时位于 $(-2.285,-2.284)$，在 $X=32$ 时位于 $(3.594,3.595)$。$X=64,128$ 时分别位于 $(5.041,5.042)$ 和 $(-5.453,-5.452)$。这些符号由完整地址和的包含区间确定。

这一选择还改变了每个复极点对 Mellin 读数的贡献。在 $z_0=\rho/2$，只要 $W(z_0)\ne0$，乘子从 $\Gamma(z_0)$ 变为 $W(z_0)$，最高阶洛朗系数的绝对值按 $|W(z_0)/\Gamma(z_0)|$ 缩放。这对任意重数均成立。用第一条正零点的表列纵坐标 $14.134725142$ 与半径 $3\times10^{-9}$ 的区间，取 $z_0=1/4+i\gamma_1/2$，以 150 比特球算术代入上式得到 $75229.04<|W(z_0)/\Gamma(z_0)|<75229.06$。固定频率 $7$ 使 $W$ 的一个伽玛因子落到接近实轴的位置。有限 $X$ 下的四个计数是所有地址的总响应。 [Odlyzko 零点表和精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-arc-octant-rim-orthogonal-zero-channels"></a>

**把同一个边界地址投到两条正交读出轴后，黎曼零点对应的极点会同时消失吗？** `MODEL / ARGUED` 沿[原始边界地址](#mirror-arc-octant-rim-zeta-collision)取 $p+iq=\sqrt N e^{i\theta}$，在平面读出器中编码单位向量 $(\cos2\theta,\sin2\theta)$。两个正交端口分别记录平方投影 $\cos^2(2\theta)$ 和 $\sin^2(2\theta)$。这两项对坐标轴的四分之一转动和镜面对称都不变。记它们贡献的未归一面积矩系数为 $B_\parallel,B_\perp$。它们之和严格为原来的 $B(s)$，差值按 $\cos4\theta$ 加权。

仍令 $u=3s/2,h=2+2^s$。在绝对收敛处定义 $L_4(u)=\tfrac14\sum_{w\in\mathbb Z[i]\setminus\{0\}}\cos(4\arg w)|w|^{-2u}$。将 $w$ 除以正的坐标最大公因数不改变角度，故
$$
B_\parallel(s)-B_\perp(s)=3\pi^{-s}\left[1+h\left(\frac{L_4(u)}{\zeta(2u)}-1\right)\right].
$$
角加权的分子是整函数。取四次调和齐次多项式 $P(x,y)=x^4-6x^2 y^2+y^4$。令 $\Theta(t)=\tfrac14\sum_w P(w)e^{-\pi t|w|^2}$。对高斯求四次微分，调和性消去低次迹项，傅里叶变换带来的系数为 $(-i)^4=1$，Poisson 求和于是给出 $\Theta(t)=t^{-5}\Theta(1/t)$。零向量没有贡献，因此 $\Theta$ 在无穷大指数衰减，在零点也快于任意幂衰减。它的 Mellin 积分给出 $\pi^{-u-2}\Gamma(u+2)L_4(u)$ 的整延拓。再乘伽玛倒数即可。

在 $s=2/3$，差值正则，因此两端口各自的实留数都是总留数的一半。取黎曼 $\zeta$ 函数的一个重数为 $m$ 的非平凡零点 $\rho$。由[完整外边公式](#mirror-arc-octant-rim-zeta-collision)，两端口之和在 $s=\rho/3$ 有 $m$ 阶极点。每个端口的极点阶又都不超过 $m$，因为此处分母为 $\zeta(3s)$，分子解析。故至少一个端口保留完整的 $m$ 阶极点。单个端口是否发生抵消，取决于 $\zeta(\rho/2)\beta(\rho/2)\pm L_4(\rho/2)$；正交分解和总强度守恒已经足以保证双端口合读的结论。

<a id="mirror-arc-octant-trivial-zero-hidden-angular-poles"></a>

**在哪些平凡零点处，两条正交读数的极点会在总量中互相抵消？** `MODEL / ARGUED` 将[边界角度探测器](#mirror-arc-octant-rim-orthogonal-zero-channels)推广为一对强度 $\cos^2(2h\theta),\sin^2(2h\theta)$，$h\ge1$ 为整数。总量仍为 $B(s)$，差值中的调和分子改为 $L_{4h}(u)=\tfrac14\sum_{w\ne0}\cos(4h\arg w)|w|^{-2u}$，其中 $u=3s/2$。令 $s=-2k/3$，$k$ 为正整数。总量在每个这样的点都正则。分别看两个端口时，恰好在 $1\le k<2h$ 出现留数相反的简单极点；当 $k\ge2h$ 时两个端口都正则。

分母 $\zeta(2u)$ 在 $u=-k$ 有单零点。总量分子为 $\zeta(u)\beta(u)$。当 $k$ 偶时由 $\zeta(-k)=0$、当 $k$ 奇时由奇字符的 $\beta(-k)=0$ 消去分母零点。[黎曼函数反射公式](https://dlmf.nist.gov/25.4) · [狄利克雷函数反射公式](https://dlmf.nist.gov/25.15)

对差值取调和多项式 $\Re(w^{4h})$。高斯 Poisson 公式给出 $\Lambda_h(u)=\pi^{-u-2h}\Gamma(u+2h)L_{4h}(u)$ 整且满足 $\Lambda_h(u)=\Lambda_h(1-u)$，因为傅里叶相位 $(-i)^{4h}=1$。在 $k\ge2h$ 处伽马因子的极点迫使 $L_{4h}(-k)=0$。在 $1\le k<2h$ 处，$\Lambda_h(-k)=\Lambda_h(1+k)>0$。确实对实 $v=1+k\ge2$，坐标轴贡献 $\zeta(2v)$，全部非轴项的绝对和至多 $\zeta(v)\beta(v)-\zeta(2v)$。因 $\zeta(v)<2,\ \beta(v)<1,\ \zeta(2v)>1$，轴项严格大于该上界。两侧的伽马因子均为正有限值，故 $L_{4h}(-k)>0$。边界系数 $2+2^s$ 在所考察的实点也为正。于是差值保留一个简单极点，而总量正则，两端口各有相反的半差留数。最小阶 $h=1$ 只留下 $s=-2/3$ 这一对隐藏极点，且 $L_4(-1)=6L_4(2)/\pi^3$。

<a id="mirror-arc-octant-first-zero-angular-split"></a>

**第一个黎曼零点在两个正交观测方向上各留下多少信号？** `MODEL / ARGUED` 沿用[边界双通道](#mirror-arc-octant-rim-orthogonal-zero-channels)。取虚部最小的上半平面非平凡零点 $\rho_1$，记 $z=\rho_1/2$，$A=\zeta(z)\beta(z)$。在 $s=\rho_1/3$ 处，两个通道各自最高阶洛朗系数占总系数的复数比值为 $q_\pm=(1\pm L_4(z)/A)/2$。可以直接检验两者都接收到这个零点。

把[双通道推导](#mirror-arc-octant-rim-orthogonal-zero-channels)中的调和 theta 积分在 $t=1$ 处分开，对低端作 $t\mapsto1/t$，得到可重算的式子。

$$
I_a(m)=(\pi m)^{-a}\Gamma(a,\pi m),\qquad
\frac{\Gamma(z+2)}{\pi^{z+2}}L_4(z)=
\frac14\sum_{w\ne0} P(w)\big[I_{z+2}(|w|^2)+I_{3-z}(|w|^2)\big].
$$

保留 $0<|w|^2\le20$ 的所有格点。对其余整数 $m>20$，壳上格点数至多 $9m$，$|P(w)|\le m^2$。两项积分的模都由 $\int_1^\infty t^2e^{-\pi mt}\,dt\le e^{-\pi m}$ 控制。因此上式右边的舍入前截尾误差不超过 $(9/2)\sum_{m\ge21}m^3e^{-\pi m}<9.78\cdot10^{-25}$，后一界用首项和公比上界 $e^{-\pi}(22/21)^3$ 得到。在 160 位球算术下以 FLINT 的 `acb.zeta_zero(1)` 包围 $\rho_1$，以 $\beta(z)=4^{-z}[\zeta(z,1/4)-\zeta(z,3/4)]$ 求另一个分子，得到

$$
1.14973<|A+L_4(z)|<1.14975,\qquad
2.93720<|A-L_4(z)|<2.93723.
$$

在同一精度下，对 $\zeta(\rho_1+h)$ 作一阶球算术展开，线性项 $\zeta'(\rho_1)$ 落在 $(0.78329,0.78331)+i(0.12469,0.12471)$ 内，故这个零点是单零点。对 $\zeta(3s)$ 求导时出现的因子 3 与边界系数中的因子 3 抵消，两个端口的实际留数为

$$
C_\pm=\frac{\pi^{-s_0}(2+2^{s_0})}{2\zeta'(\rho_1)}\,[A\pm L_4(z)],\qquad s_0=\rho_1/3 .
$$

带入上述包围可得

$$
\begin{aligned}
C_+&\in(-0.45393,-0.45391)+i(0.28734,0.28736),\\
C_-&\in(-0.59290,-0.59287)+i(1.23777,1.23779).
\end{aligned}
$$

两者均保留一阶极点。$q_+$ 的实部在 $(0.26693,0.26695)$，虚部在 $(0.11440,0.11442)$，且 $q_-=1-q_+$。两个比值满足 $q_++q_-=1$，实际留数满足 $C_++C_-=C_{\rm total}$。复数比值记录谱振荡的幅与相位，正实轴上每个地址的仪器强度仍为非负。这个计算只处理第一个零点。[零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## 一次与两次正交切割的零点读数

<a id="mirror-arc-octant-one-two-cut-zero-readout"></a>

**在同一八分原胞上，一次正交切割与先后两次切割能读出同一个零点信号吗？** `MODEL / ARGUED` 在[边界双通道](#mirror-arc-octant-rim-orthogonal-zero-channels)内设 $B$ 为总读数，$D=B_\parallel-B_\perp$。地址对 $(p,q)$ 与 $(q,p)$ 权重相等，使 $\sin4\theta$ 项相消。固定每个地址的端点及输入权重。一次切割把该地址的单位向量投影到方向 $\beta$ 及其正交补。定义两次切割的仪器如下。先在方向 $\alpha$ 上读取一组正交输出，丢弃第一次的方向标签，按两个实测强度分别将该方向的单位向量送入方向 $\beta$ 的仪器。此条规则明确了中途读出怎样影响随后的输运。

取第二台仪器的首个端口。单次读数为 $B^{(1)}_\beta$，两次读数为 $B^{(2)}_{\alpha,\beta}$，得到
$$
B^{(1)}_\beta=\tfrac12(B+D\cos2\beta),\qquad
B^{(2)}_{\alpha,\beta}=\tfrac12[B+D\cos2\alpha\cos2(\beta-\alpha)].
$$
这是因为第一台仪器的两个输出强度差为 $D\cos2\alpha$，转过 $\beta-\alpha$ 后，同向与换向的传递概率分别为 $\cos^2(\beta-\alpha)$ 与 $\sin^2(\beta-\alpha)$。两式相减给出 $B^{(2)}_{\alpha,\beta}-B^{(1)}_\beta=\tfrac12D\sin2\alpha\sin2(\beta-\alpha)$。两台仪器都把互补端口求和时，总数始终是 $B$。只读一个端口时，两次与一次的读数相等，当且仅当 $D=0$、$\alpha\in(\pi/2)\mathbb Z$、$\beta-\alpha\in(\pi/2)\mathbb Z$ 三项中至少一项成立。在正则点 $D$ 取该点的值。若要求两条级数作为函数恒等，平衡条件是 $D$ 恒为零。这些等式从绝对收敛域解析延拓，在 $s_0$ 处比较同一整数幂 $(s-s_0)^j$ 时，用 $D$ 的实际第 $j$ 个洛朗系数代入。对负幂 $j=-k,\ k\ge1$，若 $D$ 在此正则或极点阶低于 $k$，这个负幂的系数为零。

例如取 $\alpha=\pi/4,\ \beta=0$。[第一个零点](#mirror-arc-octant-first-zero-angular-split)的单次切割复系数占比约为 $0.26694+0.11441i$，加入中间切割后占比恰为 $1/2$。因此可以在固定地址与相同总量下，用单端口读数检验中间是否发生了这种读出。该检验使用给定的观测更新规则，时钟速率与引力场需要各自的动力学输入。

## 不同地址信息下的暗端口

<a id="mirror-arc-octant-unital-first-zero-floor"></a>

**连续多次切割能把第一个零点从一个端口中完全消去吗？** `MODEL / ARGUED` 沿用[两次切割模型](#mirror-arc-octant-one-two-cut-zero-readout)。在实数收敛域，镜面对称地址的强度矩阵之和为 $M=(BI+DZ)/2$，其中 $Z=\operatorname{diag}(1,-1)$。把一次操作写成作用于二阶复矩阵的正线性映射 $\Phi$，要求保迹且 $\Phi(I)=I$，并对每个地址施以同一固定操作。遗忘标签的正交读出、固定酉旋转及它们的有限复合均在此类。允许操作因层级而异，终端用任意秩一正交投影 $P$ 读出。把整段复合的迹对偶作用于 $P$ 得 $E$。由保迹、保单位和正性，有 $0\le E\le I$、$\operatorname{tr}E=1$。于是 $a=\operatorname{tr}(EZ)$ 为 $[-1,1]$ 内的实数，读数为 $(B+aD)/2$。所有 $a$ 都能用一次旋转分析器取得。该关系可逐项延拓到极点系数。

在[第一个零点](#mirror-arc-octant-first-zero-angular-split)，取 $r=L_4(\rho_1/2)/[\zeta(\rho_1/2)\beta(\rho_1/2)]$。一个端口与总量的最高阶系数之比必在复线段 $(1+ar)/2$ 上。其模平方为 $(1+2a\Re r+a^2|r|^2)/4$。由前述区间得 $\Re r+|r|^2\in(-0.197,-0.196)$，所以模平方在整个区间严格递减。两个端点分别给出最小模 $0.29042264\ldots$ 与最大模 $0.74193688\ldots$，都可实现。故无论串联多少次这样的观测，一个端口都保留总谱系数幅度的 $29.042\%$ 以上。该下界针对第一个零点与对全部地址相同的保单位观测规则。按 64 门地址选择不同输运时，矩阵求和须保留各自的权重。

<a id="mirror-arc-octant-adaptive-rational-dark-port"></a>

**把选中的边地址带进下一帧，能否把一个正交端口精确调暗？** `MODEL / ARGUED` [共同观测规则的幅度下界](#mirror-arc-octant-unital-first-zero-floor)指定了各地址使用同一仪器。现在给观察者保存被选中的边地址。对互素地址 $(p,q)$，令 $g(p,q)=(p+iq)/(p-iq)$；它的实部与虚部正是输入的双角单位向量，且都为有理数。按该地址选取平面旋转 $u(p,q)=\overline{g(p,q)}$，就有 $u(p,q)g(p,q)=1$。每个地址都到达第一端口，第二端口的读数逐项为零。因而后者的整个边界级数及其延拓恒为零，前者保留 $B(s)$ 及其全部极点。每个旋转本身都保持总强度。

沿边的中项细分可以逐帧实现这条规则。记相邻两轮选中的方向为 $g_j,g_{j+1}$，取更新旋子 $v_j=\overline{g_{j+1}}g_j$。从 $u_0=\overline{g_0}$ 起，只需保存当前有理地址和旋子，便有 $v_j u_j=\overline{g_{j+1}}$。三层后按 $L=3\mapsto L'=0$ 分组，不影响乘积消去中间因子；在边上连续四批三层细分所生的 $4095$ 个中项方向都可用有理分数逐个核对。跨帧状态包括所选区间在根坐标中的有序原始端点 $A,B$。取 $M=A+B$，从 $M$ 的两个整数坐标计算新的全局方向和旋转。按所选子区间，把 $(A,B)$ 更新为 $(A,M)$ 或 $(M,B)$。在[三层地址重启](#mirror-arc-octant-throat-address-reset)处传给下一帧的正是更新后的有序对，完整分支前缀也可从固定根重建它。[64 个固定原生旋子的读出界](#mirror-arc-octant-native-hurwitz-bright-floor)说明，一般边地址无法仅靠这些旋子的输运把互补端口严格调暗。实现本控制器的精确平面转向需要另加一种操作，例如能按地址独立转向的分析器。用 $\Omega$-FRACTRAN 的寄存器与整除指令计算这些有理旋子参数，是另一个需给出程序的问题。

<a id="mirror-arc-octant-dark-port-address-bits"></a>

**一帧有 64 个门号，跨帧后需要保留多少位才能精确调暗？** `MODEL / ARGUED` 只看八分球的一条根边，要求每个已出生的顶点都可作为输入。限定控制器按存储状态选择一个终端平面旋转，之后读出固定的正交端口。允许任意精度。经过 $d$ 轮边中项细分，端点与所有内点合计需要且只需要 $2^d$ 个可选的有效旋转，等价于最坏情况下 $d$ 位状态选择信息。

每轮每个开区间产生一个严格在两端之间的新中项，并分裂成两个开区间。故第 $d$ 轮末有 $2^d-1$ 个不同内点。把根边方向角记为 $\theta\in[0,\pi/2]$，[被控向量](#mirror-arc-octant-adaptive-rational-dark-port)的方向角为 $2\theta$。在投影直线上，两端的向量张成同一直线，所有内点分别张成不同直线。一个固定旋转把目标亮端口的直线拉回唯一一条输入直线，因此每个可选旋转至多覆盖一个等价类。取固定亮端口为实轴、暗端口为虚轴。对斜率 $q/p$ 的内点，把单位向量 $((p^2-q^2)+2ipq)/(p^2+q^2)$ 乘以它的共轭 $u=((p^2-q^2)-2ipq)/(p^2+q^2)$，得到实数 $1$。两端共用恒等旋转，两个端点的亮端口振幅分别为 $+1$ 和 $-1$，测得的亮端口强度均为一，暗端口强度均为零。这样每一类都由显式有理旋转实现。深度 $3,6,9,12$ 对应的类数分别为 $8,64,512,4096$。每个三层重启使这项最坏情况容量再增三位。这里数的是最终可区别的控制状态；有限个基本门通过组合与寄存器可以合成更多有效旋转。

## 实收敛指数与分裂素数边界

<a id="mirror-arc-octant-collision-prime-real-edges"></a>

**按整个父球面的面积抽取子胞后，素数幂读数的实收敛边界在哪里？** `MODEL / ARGUED` 在[碰撞首项](#mirror-arc-octant-collision-leading-berry-constant)的两种测量中，取 $u_r=F_r-P_\infty$ 或 $u_r=d_r$，相应地有 $u_r\sim D r^{-a}$，指数 $a$ 分别为 $4,6$，首项常数 $D$ 均为正。这次在帧号 $r$ 上使用 von Mangoldt 权重 $\Lambda(r)$，定义 $Z_u(z)=\sum_{r\ge2}\Lambda(r)u_r r^{-z}$。实收敛横坐标分别是 $1-a=-3,-5$，且在实轴上有
$$
\lim_{t\downarrow0}t Z_u(1-a+t)=D.
$$
这里每个 $u_r$ 已对全部深度 $3r$ 的子胞按根球面面积平均。只跟踪一条固定角回路时，有另一组测量指数。 [单条回路的读数](https://github.com/the-omega-institute/trureturing-books/pull/6715)

证明只需在大 $r$ 时将 $r^a u_r$ 夹在 $D-\epsilon$ 与 $D+\epsilon$ 之间，再用 $\sum_{r\ge2}\Lambda(r)r^{-1-t}=-\zeta'(1+t)/\zeta(1+t)=t^{-1}+O(1)$。有限个起始项对上述极限的贡献为零。比较还给出右侧半平面的绝对收敛，而在实边界上正尾发散。兰道单侧非负性使这个实边界成为解析奇点。原先的谱钟对比度已使用书中冻结的经典 RH，此处素数幂权重来自欧拉乘积的对数导数。 [谱钟与面积取样](#mirror-arc-octant-area-weighted-landau-boundary)

要把实轴极限进一步提升为复邻域中的单极点，需要控制余项。为看清所需精度，取同样首项的正序列 $\widetilde u_r=D r^{-a}(1+1/\log r)$。在 $z=1-a+t$ 处，多出的项恰为 $D\log\zeta(1+t)$，因为在每个素数幂 $r=p^k$ 处 $\Lambda(r)/\log r=1/k$。其大小为 $D\log(1/t)+O(1)$，仍有相同的 $tZ$ 极限，但扣去极项后留下了对数奇性。这一例说明，要从面积取样的实边界读出平移后的非实零点，还需关于实际几何余项的解析估计。

<a id="mirror-arc-octant-split-prime-adaptive-natural-boundary"></a>

**只沿一个分裂素数的幂走，逐地址选门会怎样改变端口级数？** `MODEL / ARGUED` 取素数 $P\equiv1\bmod4$，写 $P=\varpi\bar\varpi$、$\theta=\arg\varpi$。$\varpi^k$ 的实虚坐标互素，因为共同的有理素因子必须是 $P$，而其整除需要共轭的两个高斯素因子同时出现。用四分之一转与反射把坐标送回根边，不改变[原生门的最佳剩余强度](#mirror-arc-octant-native-hurwitz-bright-floor)。因此 $\ell_k=(1-|\cos4k\theta|)/2$。角度 $\theta/\pi$ 无理，否则 $\varpi/\bar\varpi$ 为单位根，与两个不同高斯素数的赋值相矛盾。

置 $F(z)=\sum_{k\ge1}\ell_k z^k$。在单位圆上，任意弧段都阻止该函数作亚纯延拓。精确地说，对所有整数 $m$，有
$$
c_0=\tfrac12-\tfrac1\pi,\qquad c_m=\frac{(-1)^m}{\pi(4m^2-1)}\quad(m\ne0),\qquad
\lim_{r\uparrow1}(1-r)F(re^{-8im\theta})=c_m .
$$
将 $(1-|\cos t|)/2$ 在 $t=\pi/2$ 处分段积分可得绝对可和的傅里叶系数 $c_m$，所用基为 $e^{2imt}$。代入 $t=4k\theta$。在第 $m$ 个方向乘 $1-r$ 求径向极限时，其自身模态的几何级数留下 $c_m$。其余模态相位不同，各自趋于零；归一化几何和模至多一，故可逐项取极限。对单位圆上任何其余的 $w$，同一计算给出 $\lim_{r\uparrow1}(1-r)F(rw)=0$，因为所有模态的归一化几何级数都趋于零。每个 $c_m$ 均非零，方向 $e^{-8im\theta}$ 又稠密，因此任何局部亚纯延拓都须在内部有稠密的奇点，与亚纯性矛盾。代 $z=P^{-u}$ 得单一素数幂子序列的自然边界 $\Re u=0$。

对固定的实坐标端口，读数 $\cos^2(2k\theta)$ 只有常数与一对共轭频率，令 $Q(v)=v/(1-v)$，幂级数为 $G(z)=Q(z)/2+[Q(ze^{4i\theta})+Q(ze^{-4i\theta})]/4$。这是有理函数，三个极点互异且均为简单极点。$(1-r)G(rw)$ 在 $w=1$ 的极限为 $1/2$，在 $w=e^{\pm4i\theta}$ 为 $1/4$，其余单位圆方向均为零。取 $P=5,\ \varpi=2+i$ 时，逐点选门给出的前四项 $\ell_k$ 为 $9/25,49/625,1936/15625,112896/390625$。端口选择改变了这个局部观测量的可延拓性。完整边界的黎曼零点结论属于全部互素地址之和，需单独分析。

## 原生 Hurwitz 门的角度精度

边界整射线的门强度和角精度由同一组有理时钟标定。

- <a id="mirror-arc-octant-hurwitz-angular-leakage-law"></a>[在全部可见的互素边地址上，原生门平均有多少强度留在标量端口外？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-hurwitz-angular-leakage-law-detail)
- <a id="mirror-arc-octant-hurwitz-pell-envelope"></a>[哪些有理地址最接近原生门的半强度极限？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-hurwitz-pell-envelope-detail)
- <a id="mirror-arc-octant-native-parity-priority"></a>[固定的“首条可整除门”能否选出每个边地址的最亮结果？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-native-parity-priority-detail)
- <a id="mirror-arc-octant-priority-bit-angular-precision"></a>[输出只有一位优先选择，读出这一位需要多少角精度？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-priority-bit-angular-precision-detail)

## 一次与两次正交的有向旋量读数

<a id="mirror-arc-octant-one-two-cyclic-frame-orientation"></a>

**同一原生门走一次与走两次，换观测角能对齐多少路径信息？** `MODEL / ARGUED` 取 §38.18 的等卦门 $C(h)=u h\bar u$，$u=(1+\mathbf i+\mathbf j+\mathbf k)/2$。在固定基上 $C$ 顺次把 $\mathbf i,\mathbf j,\mathbf k$ 循环置换，固定标量。对[根边输入](#mirror-arc-octant-native-hurwitz-bright-floor) $g=x+y\mathbf i$，一次与两次分别到达 $x+y\mathbf j$ 和 $x+y\mathbf k$。两者的标量强度同为 $x^2$，共同坐标系内的欧氏内积为 $x^2$，故射影重叠（欧氏内积的平方）为 $x^4$。例如 $(x,y)=(3/5,4/5)$ 给出 $81/625$。若外钟为单门分配一拍、为两门各分配半拍，则外部经过时间相等。这一时间表需单独给定。[《量子几何》§38.18.3 双侧门原定义](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247)

允许保持定向的有理正交标尺 $T$ 固定实轴与 $\mathbf i$，并把 $\mathbf j\mapsto\mathbf k,\ \mathbf k\mapsto-\mathbf j$，便能在整条根边上满足 $Tg=g$ 和 $T(Cg)=C^2g$。加入下一次拼接时，$T(C^2g)=x-y\mathbf j$，而 $(C^2)^2Tg=x+y\mathbf j$。对上面的有理输入，这两个端点的射影方向也不同。原生双侧门的任何字若逐点固定实轴与 $\mathbf i$，则它由一个与 $\mathbf i$ 交换的 Hurwitz 单位作共轭，只有 $\pm1,\pm\mathbf i$ 可选。这些操作都把 $\mathbf j$ 保持在同一直线上，达不到 $T$ 的单次端点校准。

若要求同一线性正交标尺 $J$ 逐点固定输入面，即 $J(1)=1$ 且 $J(\mathbf i)=\mathbf i$，并对任意拼接满足 $JC=C^2J$，取实基逐项计算迫使 $J\mathbf j=\mathbf k,\ J\mathbf k=\mathbf j$。这个交换保持范数，行列式为 $-1$，并且确实对任意拼接成立。因此允许观测标尺翻转定向与否，给出了可检验的差别。同一标量切片、同一外部计时、单个端点的重新校准、对全部路径字的统一校准在这个模型中各有明确条件。

<a id="mirror-arc-octant-one-two-signed-spinor-witness"></a>

**把翻向标尺带到旋量层后，一次门与两次门的符号还相同吗？** `MODEL / ARGUED` 沿用[固定输入面、交换 $\mathbf j,\mathbf k$ 的标尺](#mirror-arc-octant-one-two-cyclic-frame-orientation) $J$ 和基本旋子 $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$。在三维虚部上，$J$ 与 $-J$ 对旋转群给出相同的共轭作用。后者是绕 $\mathbf j-\mathbf k$ 轴的半转，可用有理四元数 $n=\mathbf j-\mathbf k$ 实现 $S(h)=nhn^{-1}$，其中 $n^{-1}=(-\mathbf j+\mathbf k)/2$。这里的 $S$ 给旋转标尺间的变换提供了保持单位元的旋量表示。

$S$ 把虚向量 $\mathbf i+\mathbf j+\mathbf k$ 变为其负，因而 $S(u)=\bar u$。由直接相乘可得 $u^3=-1,\ u^6=1$。若每步固定用同一带符号旋子 $u$ 实现 $C$，则对任意 $m\ge0$，
$$
S(u^m)=u^{-m}=(-1)^m\,u^{2m}.
$$
旋转端点的比较对所有 $m$ 都通过；带符号路径在奇数次拼接时相差负号。最短的共同投影闭环取 $m=3$，两路带符号端点为 $-1,+1$。这给 §30.8 的旋量闭环讨论一对具体的有理旋子字。

普通的重叠平方会消去这个符号。若另设一个相位锁定、已知为单位元的等幅参考臂，并规定亮端口为 $\|(1+h)/2\|^2=(1+\Re h)/2$，则 $m=1$ 时两路读数为 $3/4,1/4$，$m=3$ 时为 $0,1$。此读数要求保留相对符号与参考臂。若只观测共轭作用或射影方向，则两路已在 $J$ 标定下对齐。

## 标架重置与父球面上的输运

门编码给每一帧指定一个地址。先在父球面追踪局部标架，再比较贝里闭路，并用校准后的双臂探测器读出定向。

<a id="mirror-arc-octant-throat-address-reset"></a>

**一帧的第三级能否成为下一帧的第零级？** `MODEL` 采用 §30.7 球面四叉树的原始整数射线递推。按源代码数组顺序将前三个角胞和最后的中心胞（内部角标为 −1）本地标为 $0,1,2,3$。按本实验约定每次由更高一级观察者提供新的有限准备预算，并保留父帧。书中给定阈值负责单帧的停止。每帧有四个可见层号 $0,1,2,3$，其中三次分支给出 $4^3=64$ 个地址。把地址以约定的六位码接到 §38.18 的左右两个三位门输入，是一次编码选择。是否实际执行该门仍由程序优先级和整除条件决定。下探时追加该帧地址，并将局部层号重置为零。[§30.7 的整数递推](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

**换基后的球面度量。** 取根球的正交笛卡尔坐标为唯一欧氏参照。令 $A$ 把当前父胞的齐次坐标送到根坐标，令 $B$ 为所选子胞在当前父胞中的相对列矩阵。累积矩阵为 $T=AB$，根球上的方向为 $Tx/\|Tx\|$。继续选局部子胞 $D$ 时更新为 $TD$，其根射线与直接作 $(AB)D=A(BD)$ 相同。父胞的未归一化格拉姆矩阵是 $G_{\rm parent}=A^\top A$；子胞的格拉姆矩阵为 $G=T^\top T=B^\top G_{\rm parent}B$。在和一截面中置 $q=x^\top Gx$，切向量 $v,w$ 各自的分量之和为零。微分归一化映射 $Tx/\|Tx\|$ 得到 $g_x(v,w)=v^\top Gw/q-(v^\top Gx)(w^\top Gx)/q^2$。根帧 $A=I$ 且连续三次选择第一角时，$B$ 的列为 $e_1,3e_1+e_2,3e_1+e_3$。前两列的归一化内积是 $3/\sqrt{10}$。若此后再把该角胞当作局部根，下一帧读角必须使用这个角胞传下的 $G_{\rm parent}$。

三次选中心胞尤其容易检验。令 $J$ 为三阶全一矩阵。中心子胞的矩阵为 $D=J-I$，一帧后 $D^3=3J-I$。它将 $(1,1,1)$ 变成其八倍，因此中心射线是一个精确的射影不动点。在 $\sum_i x_i=1$ 的截面上，写 $x=(1,1,1)/3+h$，其中 $\sum_i h_i=0$。将局部坐标送回父空间并按坐标和归一，得到 $x\mapsto(1,1,1)/3-h/8$。于是深探一轮的逆坐标变换将该截面上的偏差放大八倍并反向。这个中心不动点给出了与 §30.10 的自指角作比较的几何对象；要把迭代次数读成物理钟时还需另定动力学。 这里前向坐标始终取当前父胞自己的和一截面，逆映射仅定义在被选中的中央子三角形上。有非中央前缀时，换回根坐标还需复合该前缀的射影映射。

三个角胞矩阵的行列式都是一，中心胞的行列式为二。在 §30.7 的原始边和递推中边和已是本原向量。于是含 $k$ 次中心选择的单帧有 $\det B=2^k$。若 $x$ 为本原整数向量、正整数 $d$ 整除 $Bx$ 的每个分量，则伴随矩阵恒等式给出 $d\mid\det B$。中心帧与 $x=(1,1,1)$ 恰好达到 $d=8$。这给出每次重整可消去多少公因子的精确有限处检验。单帧只读六位；可逆编址到第 $r$ 帧要区分 $64^r$ 个地址，最坏情形需要 $6r$ 位历史，或可重建同一历史的外部记录。
 上式取 $B$ 为本次三步的相对矩阵，$0\le k\le3$。多帧累积矩阵 $T$ 满足 $|\det T|=2^{\sum k_j}$，同样的伴随矩阵论证给出 $\gcd(Tx)\mid|\det T|$。具体输入应直接计算 $\gcd(Tx)$，例如中央帧在 $x=e_1$ 时只读到一。 [四叉本原性](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [局部注意力与根角](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) · [双侧旋子门](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

<a id="mirror-arc-parent-berry-alternating-block-poles"></a>

**只改变换门的频率，正系数级数的边界能移动多远？** 取[角胞与中心胞两块](#mirror-arc-parent-berry-swapped-central-corner-blocks)。每轮先用 $m$ 个角帧 $000$，再用 $m$ 个中心帧 $333$，连续做 $j$ 轮。两个双侧共轭互逆，故在全部整数四元数上每轮都是恒等算子。在种子 $1$ 上连中间状态也都相同。令 $n=3m,\ L=2^n,\ e=(-1)^n$。一轮的父空间矩阵 $B=A_n C_n$ 各项为正，行列式为 $L$。交换第二、三坐标的反对称方向 $(0,1,-1)$ 是本征值 $e$ 的特征向量。其余二维对称子空间的迹与行列式分别为
$$
T=(1+2m)L+(1-2m)e,\qquad eL.
$$
这是将 $C_n=eI+(L-e)J/3$ 乘以角胞剪切 $A_n$ 后，从总迹减去 $e$、将总行列式除以 $e$ 得到的。较大特征值 $\lambda=(T+\sqrt{T^2-4eL})/2$ 满足 $\lambda>L$，因为特征多项式在 $L$ 的值为 $-2mL(L-e)<0$。另一根为 $eL/\lambda$，其绝对值小于一。

`ARGUED` 设 $P$ 为正矩阵 $B$ 的佩龙谱投影。三个特征值互异，故 $B^j=\lambda^j P+O(1)$。$P$ 的列均为同向正向量，记其长度为 $p_1,p_2,p_3$。用末端三角形的短边界测量自旋二分之一贝里相位的绝对值 $\phi_{m,j}$，半立体角公式给出
$$
q_m=L/\lambda^3,\qquad
\phi_{m,j}=\frac{q_m^j}{4p_1p_2p_3}\big(1+O(\lambda^{-j})\big).
$$
这里 $m$ 固定。分母来自三列长度的乘积与趋于四的角因子，分子来自 $\det B^j=L^j$。弧正切的相对误差为 $O(q_m^{2j})$，由 $\lambda>L$ 可以并入余项。

为使不同分组使用同一深度单位，每个角帧配一个中心帧，读 $2^{mj}$。正级数 $\sum_{j\ge1}\phi_{m,j}2^{-mjs}$ 的收敛横坐标是
$$
\sigma_m=\frac{1}{m}\log_2 q_m .
$$
减去系数为 $q_m^j/(4p_1p_2p_3)$ 的几何级数后，余项在 $\Re s>\sigma_m-\log_2(\lambda)/m$ 解析。实边界有简单极点，留数为 $1/(4p_1p_2p_3m\log2)$。逐对交替时 $m=1$，$\lambda=(25+3\sqrt{73})/2$，$\sigma_1=-10.98593366\ldots$。随着分组长度增加，$\lambda/((1+2m)8^m)\to1$，故 $\sigma_m\to-6$，且每个有限 $m$ 都因 $\lambda>8^m$ 而满足 $\sigma_m<-6$。门的用量与种子记录可以完全一致，分组频率仍然决定这个父球面测量的实极点。

停时的[面积尾项](#mirror-arc-spherical-gate-tail-coefficient)给出另一个例子，可用来比较简单极点与单侧边界奇点。

<a id="mirror-arc-prime-corner-berry-two-shifts"></a>

**对同一个角胞调转闭环，素数幂取样会读到怎样的误差？** 选择整数种子 $1$ 并连续指定门 $000$。同一三位卦在左右两侧共轭，种子始终为 $1$。在父球面读第 $r\ge1$ 帧。其三列为 $e_1,3re_1+e_2,3re_1+e_3$。置 $n=3r$，球面三角的固角为 $A=2\arctan((\sqrt{1+n^2}+n)^{-2})$。这个记录在根八分球上的面积权为 $w=2A/\pi$。用恒等臂作参考，将自指偏置 $\theta_*=\cos\theta_*$ 和一个零点谱拍都加在边界闭环臂上，按两个方向各测一次强度。记 $K=K(1)>0$、$P_\infty=(1+K\cos\theta_*)/2$，两次亮端口为 $P_\mp=(1+K\cos(\theta_*\mp A/2))/2$。[§30.7 的本原顶点](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [定向探测器](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-attention-li-positive-readout)

第一个仪器记 $g_2(r)=wP_-$，第二个仪器记 $g_4(r)=w(P_- -P_+)=wK\sin\theta_*\sin(A/2)$。所选的正向定序保证两个系数都严格为正。用 $A=1/(2n^2)+O(n^{-4})$ 展开。单一端口保留零面积背景，方向差的背景相消，故

$$
g_m(r)=c_m r^{-m}+O(r^{-m-2}),\qquad
c_2=\frac{P_\infty}{9\pi},\qquad c_4=\frac{K\sin\theta_*}{324\pi}.
$$

现在独立指定按帧号的素数幂加权，$\Lambda(p^a)=\log p$（$a\ge1$），其余整数的权为零。一条相同轨道给出两个狄利克雷读数。对 $m=2,4$，在 $\Re s>1-m$ 有

$$
\sum_{r\ge1}\Lambda(r)g_m(r)r^{-s}
=-c_m\frac{\zeta'(s+m)}{\zeta(s+m)}+R_m(s).
$$

余项在 $\Re s>-m-1$ 全纯，因为 $\Lambda(r)\le\log r$ 且系数误差为 $O(r^{-m-2})$。由欧拉乘积的对数导数得到上式在该大半平面的亚纯延拓。实收敛边界 $1-m$ 有留数 $c_m$ 的简单极点。每个非平凡零点 $\rho$ 给出极点 $\rho-m$，留数恰为 $-c_m\,\operatorname{ord}_\rho\zeta$。书中[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出相应的两条实部线 $-3/2,-7/2$。权重 $\Lambda(r)$ 和时间单位如何对应是实验的额外选取。

可以直接在有限素幂窗中复算。由 $\psi(x)=x+O(\sqrt{x}\log^2 x)$ 及分部求和，对 $x\to\infty$ 得

$$
x^{m-1}\sum_{x<r\le2x}\Lambda(r)g_m(r)
=\frac{c_m(1-2^{1-m})}{m-1}+O(x^{-1/2}\log^2 x).
$$

右侧常数分别约为 $0.01537164$、$0.000192865$。取 $x=10000$，实际素幂和给出 $0.01530901$、$0.000191863$。这两个窗读数的变化由定向选读和面积权确定。物理时钟上的时间差仍需另行测量。[Schoenfeld 的切比雪夫函数估计](https://doi.org/10.1090/S0025-5718-1976-0457374-X)

<a id="mirror-arc-octant-four-label-opposite-berry-loops"></a>

**同一个角胞沿边界正转和反转，哪一组标签能读出方向？** 固定恒等参考臂，将一次闭环的相对旋量相位编码为单位圆上的点。本实验把相位送入一个已有标定的经典读出函数。测第 $r$ 帧反复保留的第一角胞，置 $n=3r$。三条整数顶点射线为 $e_1,ne_1+e_2,ne_1+e_3$。由最短边三角形的固角公式，正反边界的半固角绝对值为 $b=\arctan((\sqrt{n^2+1}+n)^{-2})$。在零相位参考下，两个待区分的输入是 $p_\pm=(c,\pm v)$，其中 $c=\cos b,\ v=\sin b$。按有序顶点 $e_1\to ne_1+e_2\to ne_1+e_3\to e_1$ 取正向（每点先单位化）。三个原始列的行列式为 $+1$，最短门积对沿初始正特征射线的作用为 $e^{-ib}$，故正向对应 $p_-=(c,-v)$，反向对应 $p_+=(c,+v)$。在第二标架的 $h=-1$ 标签中，带符号差 $f_{-1}(Rp_+)-f_{-1}(Rp_-)$ 为正，其分子为正的 $30v(5950+10000c)$，所以高读数对应反向。这里 $0<b\le\pi/4$，两点弦长为 $2v$。一次实验若只给出末端射线，读出这种相对相位还需要参考臂。

[四标签圆弧反演的冻结下界](lean:D5/S3/Observer/Conditioning/FourLabelledThroatInverse.sharp_four_output_floor)适用于每一条正长短圆弧。两个固定标架各测 $f_h(x,y)=15|y|/(34+16h x)$，标签 $h=\pm1$；第二标架取 $(({-7x+24y})/25,({-24x-7y})/25)$。最大同标签读数差至少为弦长的 $70/\sqrt{4581161}$。该常数在全部弦中最优。将这里的 $p_\pm$ 送入此仪器，第一标架的两组同标签差都恰为零。第二标架的两个比值可以直接相减算出，因为 $24c>7v$ 使两个分子的绝对值同号：

$$
\frac{|\Delta f_h|}{2v}
 =\frac{15|5950-10000h c|}{(850-112h c)^2-(384v)^2}.
$$

对 $h=-1$，用 $c\ge\sqrt{2}/2>7/10$ 及分母不超过 $962^2$ 得到该比值至少 $15(5950+7000)/962^2>1/5$。这是上述固定相位标架和这族角胞的书面估计。[上游四读数的定义与最优常数](https://github.com/the-omega-institute/trureturing/blob/69ccb32369dc/Blueprint/D5/S3/Observer/Conditioning/FourLabelledThroatInverse.md)

在一帧 $000$ 上，$2v\simeq0.05264983$，第二标架的负标签给出差 $0.01361092$。随着 $r$ 增大，该标签的差与弦长之比趋于 $15\cdot15950/962^2\simeq0.25852456$。若每次该标签读数的绝对误差至多 $\epsilon$，两个真值的误差区间在 $2\epsilon<|\Delta f_{-1}|$ 时不相交；只用上面的统一界，取 $\epsilon<v/5$ 已足够。该条件针对仪器输出的绝对精度。把模型中的读出函数接到物理相位参考需要一个实现和噪声标定。

## 父度量、整数重置与素幂读数

<a id="mirror-arc-octant-reset-gram-phase"></a>

**第三级的输出重新作为第零级的输入，一个缩放常数能把下一层的贝里相位全部还原吗？** `MODEL` 从标准正八分球出发，依 §30.7 的原始整数边和递推连续取三个角步 $000$。父胞的列为 $B=[a,b,d]$，其中 $a=(1,0,0),\ b=(3,1,0),\ d=(3,0,1)$。用正定向的自旋半 Bargmann 相位，即小球面三角形的正半立体角。把父胞三条射线用 $B^{-1}$ 变成三条标准坐标轴，再在这些局部坐标上使用标准球面内积，是一种可检验的重置约定。[§30.7 的有序四分实验](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

`ARGUED` 原球面中，下一步角胞 $0,1$ 的列分别是 $(a,a+b,d+a)$ 和 $(a+b,b,b+d)$。行列式均为一，所有列均已是本原整数向量。将两组列代入正半立体角公式，得

$$
 \begin{aligned}
 \phi_0&=\arctan\!\frac{1}{(4+\sqrt{17})^2},\\
 \phi_1&=\arctan\!\frac{1}{\sqrt{6460}+13\sqrt{38}+19\sqrt{17}+25\sqrt{10}} .
 \end{aligned}
$$

两个分母分别小于 $81$ 和大于 $100$，故 $\phi_0>\phi_1$。局部标准八分球因坐标置换对称而给两个角胞同一相位 $\phi_*=\arctan((1+\sqrt2)^{-2})$。任意实缩放 $k$ 的两路最大绝对误差都至少为 $(\phi_0-\phi_1)/2$，约 $0.00600414$ 弧度。取 $k=(\phi_0+\phi_1)/(2\phi_*)$ 达到这个下界。这里比较的是主值角的实数读数。

重置还可以连同父胞的格拉姆矩阵 $G=B^{\mathsf T}B$ 一起保存。此例的三行为 $(1,3,3),(3,10,9),(3,9,10)$。局部列 $u,v$ 对应的原球面内积为 $u^{\mathsf T}Gv$。对任意局部三列组成的矩阵 $U$，其有向体积为 $\det B\det U$。用这两个量计算范数、两两内积和行列式，即可精确恢复各个对应子胞的原始半立体角。在 §30.10 的分级注意力解释中，这为“保留父级几何”规定了一项可核验的输入。

具体地，令 $g_{ij}=(U^{\mathsf T}GU)_{ij}$，即归一化前各列的格拉姆内积。取两参数反正切便得

$$
 \phi=\operatorname{atan2}\!\left(\det B\det U,\,
 \sqrt{g_{11}g_{22}g_{33}}+g_{12}\sqrt{g_{33}}+
 g_{23}\sqrt{g_{11}}+g_{31}\sqrt{g_{22}}\right).
$$

此处 $\det B=+1$。对于任意满秩父胞，$G$ 确定 $|\det B|$，有向相位另需保存 $\operatorname{sgn}(\det B)$。本文的有序 Bargmann 相位为 $\phi=+\Omega/2$，§30.10 的贝里平行输运约定为 $\gamma_B=-\phi$。同时反转两路相位的符号，最优比例与最大绝对误差保持相同。携带父级度量是这里为保留原球面读数提出的重置方案。[§30.10 的相位约定与分级注意力模型](https://github.com/the-omega-institute/trureturing-books/blob/023a465215e1815abf46a35d3f5521eab500bc8b/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

**重置后的整数门能读到哪些素幂？** `MODEL` 固定根格向量 $v\in\mathbb Z^3$ 及其整数尺度，以任意固定有限地址 $w$ 的三个有序本原顶点为 $B_w$ 的列。第 $n$ 个样本送入 $nv$（$n\ge1$），只记录局部坐标 $B_w^{-1}nv$ 为整数的样本，并赋予权重 $\Lambda(n)$。此处 $n$ 计同一向量的倍数。整数测试允许局部坐标取负值。下文的全 $000$ 路径按帧号加权，球面子胞的成员判定要求局部坐标非负。[有序分胞源码](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L561) · [整数取样协议](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

`ARGUED` 设 $d$ 为 $v$ 的陪集在有限商群 $\mathbb Z^3/B_w\mathbb Z^3$ 中的加法阶。整数测试通过恰好等价于 $d\mid n$。§30.7 已证明边和保持本原，每个角步保持格指数，每个中心步使它加倍。故对任意有限地址 $w$，格指数为 $2^{c(w)}$，其中 $c(w)$ 为中心步数。于是 $d=2^a$ 且 $0\le a\le c(w)$。[§30.7 的格指数推导](https://github.com/the-omega-institute/trureturing-books/blob/f57b54e275dffdd8b33e89aab4673d87483a54f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L350-L354)

`ARGUED` 令 $D_{w,v}(s)=\sum_{n\ge1,\ d\mid n}\Lambda(n)n^{-s}$，其中 $\Lambda(p^j)=\log p$（$p$ 为素数，$j\ge1$），其余权重为零。当 $d=1$，Euler 乘积在 $\Re s>1$ 给出 $D_{w,v}(s)=-\zeta'(s)/\zeta(s)$。该商给出亚纯延拓。在 $s=1$，$\zeta$ 的单极点给出留数一。非负级数随实数 $s\downarrow1$ 发散到无穷，因此其收敛横坐标为 $1$。在重数为 $m$ 的非平凡零点 $\rho$，因子 $(s-\rho)^m$ 的负对数导数给出留数 $-m$。该零点的实部为 $1/2$。[Euler 乘积的对数导数](https://dlmf.nist.gov/27.4.E12) · [ζ 函数的延拓](https://dlmf.nist.gov/25.2.i) · [经典 RH 冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED` 当 $d=2^a>1$，条件 $2^a\mid p^j$ 只在 $p=2$ 且 $j\ge a$ 时成立。在 $\Re s>0$ 对这些项求和，得到 $(\log 2)2^{-as}/(1-2^{-s})$。当实数 $s=0$ 时，求和项恒为 $\log 2$，所以收敛横坐标为零。在 $s_k=2\pi i k/\log 2$（$k\in\mathbb Z$），分母的导数和分子均为 $\log 2$。延拓的极点恰为这些点，都是留数为一的简单极点。这些极点都在虚轴上，故延拓在每个非平凡 ζ 零点处全纯。[素幂筛选推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

`CERT` $033$ 和 $330$ 的格指数均为四。有序列分别为 $((4,1,1),(4,2,1),(4,1,2))$ 和 $((2,1,1),(3,3,2),(3,2,3))$。第一组三列的第一坐标均被四整除，第二组三列的坐标和均被四整除。两个同余核的指数也都是四，因此相应格恰为同余核。对 $v=(0,1,0)$，$033$ 的局部坐标为 $(-1,1,0)$，阶为一，$330$ 的阶为四。对同一 $v$，Cramer 法在全部 64 个深三地址上测试 $n=1,2,4,8$，得到阶 $1,2,4,8$ 的重数依次为 $39,17,7,1$。[评论中的 64 地址 Cramer 整数复算代码](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725) [固定版本的整数复算](https://github.com/the-omega-institute/trureturing-books/blob/e40d67ae5dae3ff331856c793703023b869fc4ab/books/omega-unification/replay/octant-integer-probe-orders.py#L52-L85)

`MODEL` 保持 $v=(0,1,0)$，在 64 个深三地址中等概率抽取一个地址，再对所得级数取平均。 [等权地址抽样约定](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

`ARGUED` 在上述输入与等权抽样下，证书给出第一支权重 $39/64$、二进支权重 $25/64$。由留数的线性性，平均级数在 $s=1$ 的留数为 $39/64$，在重数为 $m$ 的非平凡零点处为 $-39m/64$，在各 $s_k$ 处为 $25/64$。这些系数来自这次的固定向量、深度和地址等权。 [深三地址计数及平均的前两类留数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7378787725)

<a id="mirror-arc-octant-reset-prime-poles"></a>

**跨过第三级重新寻址时，保留父胞度量会怎样改变素幂读数？** `MODEL` 从整数种子 $1$ 开始，每一帧都请求三个角步 $000$。该门作共轭，因而每一帧都保持种子 $1$。比较两种取样约定。第一种在根球面均匀选一次方向，一直使用继承的面积。第二种在每帧选中的胞上重新采用标准八分球的均匀面积，并把逐帧条件概率相乘。两者的门序列完全相同。[重置时的父胞格拉姆矩阵](#mirror-arc-octant-reset-gram-phase)

`ARGUED` 经过 $r$ 帧，原始三列为 $e_1,(3r,1,0),(3r,0,1)$，行列式为一。立体角除以根面积 $\pi/2$ 给出继承权重 $w_r$。局部重新取样的权重为 $q^r$，其中 $q=w_1$。有

$$
 \begin{aligned}
 w_r&=\frac4\pi\arctan\bigl((3r+\sqrt{9r^2+1})^{-2}\bigr)\\
 &=\frac1{9\pi r^2}-\frac1{162\pi r^4}+O(r^{-6}).
 \end{aligned}
$$

此展开来自 $\sqrt{1+u}=1+u/2-u^2/8+O(u^3)$ 及 $\arctan v=v+O(v^3)$。$q$ 约为 $0.03352179$。第十帧继承面积份额约为 $3.53481\cdot10^{-4}$，局部条件概率的乘积约为 $1.79173\cdot10^{-15}$。

按正整数帧号作素幂取样，取 $H(s)=\sum_{r\ge1}\Lambda(r)w_r r^{-s}$。在 $\Re s>-1$ 对 Euler 乘积取对数导数，进而得到 $\Re s>-5$ 上的亚纯延拓

$$
 H(s)=-\frac1{9\pi}\frac{\zeta'(s+2)}{\zeta(s+2)}
      +\frac1{162\pi}\frac{\zeta'(s+4)}{\zeta(s+4)}+E(s).
$$

余项全纯，因为其系数为 $O(r^{-6}\log r)$。在 $s=-1,-3$ 的留数分别为 $1/(9\pi),-1/(162\pi)$，第二处用到 $\zeta(-1)\ne0$。第一处也是原非负级数的收敛边界。书中[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)把两组平移的非平凡零点极点分别置于 $\Re s=-3/2,-7/2$；两组互不相交。对于重新取样的读数，$\sum_{r\ge1}\Lambda(r)q^r r^{-s}$ 在每个紧集上一致绝对收敛，给出整函数。相同整数末态可以伴随这两种不同的算术读数。选择哪个测度是观测模型的一部分。

在上述延拓域内，最靠右的两个实极点是 $-1$ 和 $-3$。第三个实极点为 $s=-4$，来自 $\zeta(-2)=0$ 这个单平凡零点，留数为 $-1/(9\pi)$。此时第二个对数导数在 $s+4=0$ 处正则，因为 $\zeta(0)=-1/2$。

<a id="mirror-arc-octant-reset-segment-extrema"></a>

**相同帧数和重置次数下，怎样分段最容易保留一条地址？** `MODEL` 对[全 $000$ 路径](#mirror-arc-octant-reset-prime-poles)，设 $N\ge m\ge1$，把 $N$ 帧分成 $m$ 个正整数长度 $r_1,\ldots,r_m$。各段开始时重新按标准八分球均匀取样，段内沿用原面积。指定地址的概率是 $\prod_i w_{r_i}$。写 $N=mq+h$，$0\le h<m$。所有这样的拼接满足

$$
 w_q^{m-h}w_{q+1}^{h}\ \le\ \prod_i w_{r_i}\
 \le\ w_1^{m-1}w_{N-m+1}.
$$

`ARGUED` 左端由各段长度相差至多一达到，右端由长度为 $1,\ldots,1,N-m+1$ 的任意排序达到。这两个条件也各自是取等的必要条件。例如 $N=12,m=3$ 时，$(4,4,4)$ 的概率约为 $1.06893\cdot10^{-8}$，$(1,1,10)$ 的概率约为 $3.97211\cdot10^{-7}$。

取半立体角公式的正主值，利用 $\sin(2\arctan z)=2z/(1+z^2)$，可将权重改写为 $w_x=(2/\pi)\arcsin((1+18x^2)^{-1})$，其中 $x\ge0,\ w_0=1$。对 $x\ge1$，$y=(1+18x^2)^{-1}$ 的对数二阶导数为 $36(18x^2-1)/(1+18x^2)^2>0$。$\arcsin y$ 的幂级数是正系数的奇次幂之和。各项严格对数凸，Hölder 不等式对相应数列给出其和的严格对数凸性。首个连接也严格，因为 $w_1^2\le 1/19^2<2/(73\pi)\le w_2$，这里用到 $y\le\arcsin y\le\pi y/2$。故 $w_{n+1}/w_n$ 从 $n=0$ 起严格递增。

对于 $a+1<b$，把长度 $(a,b)$ 换为 $(a+1,b-1)$ 使乘积严格减小。反向操作可以将除一段外的所有段缩到一帧，给出最大值。相同的比值比较还给出任意正整数 $a,b$ 的严格拼接关系 $w_{a+b}>w_aw_b$。这量化了中间重新取样与继承父球面方向所导致的概率差；两种协议下整数末态始终为 $1$。

<a id="mirror-arc-octant-sparse-reset-landau"></a>

**保持同一个整数末态，只在稀疏的帧号重置，素幂级数还能有实奇点吗？** `MODEL` 取[全 $000$ 地址的继承面积](#mirror-arc-octant-reset-prime-poles) $w_j=cj^{-2}+O(j^{-4})$，$c=1/(9\pi)$，并置 $w_0=1$。固定整数 $d\ge2$。只在完成帧 $R_k=2^{d^k}$ 后重置成均匀标准八分球，两个重置之间保留父级度量。令 $P_n$ 为按此规则保留指定地址直到第 $n$ 帧的概率。取 $A_0=w_2$、$A_k=P_{R_k}$，则

$$
 A_k=A_0\prod_{j=1}^k w_{R_j-R_{j-1}},\qquad
 P_n=A_k w_{n-R_k}\quad(R_k\le n<R_{k+1}).
$$

`ARGUED` 对 $H(s)=\sum_n\Lambda(n)P_n n^{-s}$，记 $t_*=1+2/(d-1)$。它的实收敛边界为 $s=-t_*$。级数在该点的值有限，然而非负系数的兰道定理保证该点是奇点。更精确地，边界上增加因子 $(\log n)^m$ 的级数对非负整数 $m$ 收敛，当且仅当 $cd^m<1$。例如 $d=2$ 时边界为 $-3$，函数和前四阶导数从右侧有有限极限，第五阶导数趋于负无穷。

为看出边界从何而来，令 $p=2d/(d-1)=1+t_*$。把每个因子写成 $cR_j^{-2}(1+O(R_{j-1}/R_j+R_j^{-2}))$。误差可求和，而 $\log R_j=d^j\log2$，故 $A_k\sim C_d c^kR_k^{-p}$，其中 $C_d>0$。考察 $s=-t$，只需在 $t_*>1$ 附近取 $t>1$。在 $[R_k,2R_k)$ 中，$\sum_{h\ge0} w_h<\infty$，故该段连同对数因子的贡献至多为常数乘 $A_k R_k^t(\log R_k)^{m+1}$。

在 $[2R_k,R_{k+1})$ 中，$w_{n-R_k}$ 与 $n^{-2}$ 的比值有统一的正上下界。写 $X=R_{k+1}$。由 $\sum_{n\le u}\Lambda(n)=O(u)$ 分部求和得该段贡献至多为常数乘 $A_k X^{t-1}(\log X)^m$。限制到 $[X/2,3X/4]$，素数定理给出同阶正下界（对充分大的 $k$）。于是 $t=t_*$ 时后段贡献与 $(cd^m)^k$ 同阶，前段因 $R_k^{t_*-p}=R_k^{-1}$ 而可求和。稍增 $t$ 后，后段多出 $X^{t-t_*}$，连不带对数的级数也发散；稍减 $t$ 则收敛。端点导数的符号来自对 $n^{-s}$ 求导，取右极限可用单调收敛。这项比较改变的是重置时刻，门、初始种子和素幂权重都相同。

<a id="mirror-arc-octant-spin-center-prime-powers"></a>

**单素幂读头能看到旋量的正闭环吗？** `MODEL` 取[全 $000$ 门和继承面积 $w_n$](#mirror-arc-octant-reset-prime-poles)，沿 §38.18 门表固定左侧提升 $u=(1-i-j-k)/2$。除最终整数态外，观测模型另保留有符号的左侧部分积 $u^n$。哈密顿乘法给出 $u^2=(-1-i-j-k)/2,\ u^3=-1$，故 $u$ 的阶为六。中央值 $-1$ 发生在 $n\equiv3\bmod6$，$+1$ 发生在 $n\equiv0\bmod6$。这正是一次整圈令旋量变号、两次整圈才恢复的一个离散实现。共轭门 $q\mapsto u q\bar u$ 单独无法选定提升的符号；把左因子改取 $-u$ 就改为三阶，故需要明确规定有符号参考。[左右门编码](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 在正整数帧号上用 $\Lambda(n)$ 取样，正中央读数恒为零，因为六的正倍数同时含素因子 $2$ 与 $3$。负中央只看到 $n=3^j,\ j\ge1$。由 $w_n=c n^{-2}+O(n^{-4})$、$c=1/(9\pi)$，它的级数等于 $c\log3/(3^{s+2}-1)$ 加上在 $\Re s>-4$ 全纯的余项，因此在 $s=-2$ 有留数 $c$ 的单极点。

若用两个素幂因子的 Dirichlet 卷积 $(\Lambda*\Lambda)(n)=\sum_{h\mid n}\Lambda(h)\Lambda(n/h)$，正中央第一次在 $n=6$ 可见。对 $6\mid n$，非零项恰有 $n=2^a3^b$，$a,b\ge1$，两个有序分解给出权重 $2\log2\log3$。相应正中央级数在 $\Re s>-2$ 等于

$$
 \frac{2c\log2\log3}{(2^{s+2}-1)(3^{s+2}-1)}+E(s).
$$

面积余项乘上两项收敛几何级数使 $E$ 在 $\Re s>-4$ 全纯。因此 $s=-2$ 的首项是 $2c/(s+2)^2$。一个素幂因子足以看到负中央，正中央恰需两个。所用仪器读的是选定提升的符号；处在种子 $1$ 的寄存器在全部这些帧上都读出 $1$。

<a id="mirror-arc-octant-sparse-natural-boundary"></a>

**稀疏重置造成的奇点只出现于实轴吗？** `MODEL` 沿用[稀疏重置模型](#mirror-arc-octant-sparse-reset-landau)。整数种子始终为 $1$，帧号 $R_k=2^{d^k}$（整数 $d\ge2$）为重置点，$H(s)=\sum_{n\ge1}\Lambda(n)P_n n^{-s}$，$t_*=1+2/(d-1)$。虽然原级数在整条 $\Re s=-t_*$ 上绝对收敛，这条线仍是自然边界，即任何一点都不能跨越作全纯延拓。

`ARGUED` 取整数 $m$ 使 $cd^m\ge1$，其中 $c=1/(9\pi)$。在 $s=-t+i\tau$，用 $D_k(t,\tau)$ 表示 $(-1)^mH^{(m)}(s)$ 对应的第 $k$ 块有限和，因子为 $(\log n)^m$。固定 $\tau$，令 $t$ 靠近 $t_*$ 并从下方趋近。写 $R=R_k,\ X=R^d,\ A_k=P_R$，则

$$
 D_k(t,\tau)=
 c A_k X^{t-1}(\log X)^m X^{-i\tau}
 \left(\frac{1}{t-1-i\tau}+o(1)\right).
$$

这里 $o(1)$ 对 $t\in[t_*-\delta,t_*]$ 一致，取 $0<\delta<1/(2(d-1))$。事实上 $[R,2R)$ 在除以 $A_k X^{t-1}(\log X)^m$ 后至多为常数乘 $R^{d-(d-1)t}\log R$，一致趋零。在 $[\epsilon X,X)$ 上固定 $0<\epsilon<1$，$w_{n-R}=c n^{-2}(1+o(1))$ 且 $\log n/\log X\to1$ 一致成立。素数定理使横坐标 $n/X$、权重 $\Lambda(n)/X$ 的和收敛到区间上的长度积分，对紧参数族 $y^{t-2-i\tau}$ 也一致。在 $[2R,\epsilon X)$ 上，用 $\sum_{n\le u}\Lambda(n)=O(u)$ 分部求和，将归一化后的贡献绝对值控制在 $O(\epsilon^{t_*-\delta-1})$ 内。令 $\epsilon$ 趋零，积分成为 $\int_0^1 y^{t-2-i\tau}\,dy$，即所示系数。

取 $\tau=2\pi b/(d^j\log2)$，其中 $b\in\mathbb Z,\ j\ge0$。对于 $k+1\ge j$，有 $X^{-i\tau}=1$。主项系数的实部在选定的 $t$ 区间有严格正下界，故所有充分靠后的块都具有一致的正实部下界乘 $A_k X^{t-1}(\log X)^m$。在 $t=t_*$，这些量与 $(cd^m)^k$ 同阶。当 $t\uparrow t_*$ 时，对非负块实部用 Fatou 引理，导数的有符号实部趋于正无穷。原函数在边界仍有有限值，但该点的全纯延拓会使导数有界，矛盾。上述 $\tau$ 构成稠密集，故边界的任何开圆盘都含有这样的阻碍。在这条实验路径上，仅改变重置时刻就能产生这种复谱边界。

## 64 子地址树上的停机

<a id="mirror-arc-octant-recursive-stop-budget"></a>

**每次 $L=3\mapsto L'=0$ 都守恒一份预算，能否因此断定所有分支都会在有限帧数内结束？** `MODEL / ARGUED` 沿用《量子几何》§30.7.3 的原始顶点和四分树，以及本章的[三层地址重启](#mirror-arc-octant-throat-address-reset)。在这个有限帧模型上，以下实验另行假设一份守恒的总预算与各帧的独立停止。[§30.7.3 的几何细分](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L314)每个已到达的帧独立地以概率 $p\in(0,1)$ 停下并记入当前份额，否则展开其全部 $b=64$ 个子地址。父份额分成非负的 $b$ 项，和为原份额，分配方式可由当前几何及此前的记录决定。根份额为一。这里采用全分支采样，单个观察者只沿一条选定地址前进对应另一种采样。

令 $U_n$ 是恰到第 $n$ 轮、尚未在此前轮次停下的全部份额之和，$Z_n$ 是这些帧的个数，$U_0=Z_0=1$。条件于第 $n$ 轮作决定前的记录，由独立停止和局部守恒可得 $\mathbb E(U_{n+1}\mid\mathcal F_n)=(1-p)U_n$，而 $\mathbb E(Z_{n+1}\mid\mathcal F_n)=b(1-p)Z_n$。因此 $\mathbb E U_n=(1-p)^n$，$\mathbb E Z_n=[b(1-p)]^n$。$U_n$ 逐轮递减，其极限非负且期望为零，故以概率一所有停下的有限历史共同收足预算一。

从一个帧开始，最终整树停止的概率却是 $f(t)=p+(1-p)t^b$ 在 $[0,1]$ 上的最小不动点，因为第 $n$ 轮前灭绝的概率由 $f$ 从零迭代得到。严格凸性和 $f'(1)=b(1-p)$ 表明，该概率在 $b(1-p)\le1$ 时等于一，在 $b(1-p)>1$ 时严格小于一。例如 $p=1/2$ 时，第 $n$ 轮的平均未结预算为 $2^{-n}$，平均仍在展开的帧数为 $32^n$，并有正概率出现无限分支。无限分支所在的未结部分在预算测度下仍为零。因而“有限帧贡献合计为一”与“每一条可达分支都停机”可以用不同的统计量直接检验。

## 固定一个取样方向的停时

在整段门历史上固定同一根方向，以首次拒绝的帧号定义停时。停时的尾概率决定随后 Dirichlet 级数的系数。

<a id="mirror-arc-octant-sphere-gate-lifetime"></a>

**均匀选取根八分球上的一个方向，沿其唯一地址逐帧执行门，平均要等多少帧才第一次拒绝？** 固定[门历史的面积实验](#mirror-arc-gate-round-address-Landau)的种子 $1$ 和每帧六比特码，边界上的方向可任意择边。沿同一个方向读取全部帧，每次成功后将整数四元数带入下一帧。令 $T$ 是第一次拒绝的帧号（从一计数），$S_r=\Pr(T>r)$。对于这一个取样约定，$\mathbb E T<\infty$，而 $\mathbb E T^2=\infty$。这两个结论只涉及帧数。

先在 $x+y+z=1$ 平面上均匀取点，记相应尾概率为 $S_r^{\rm pl}$。设某父胞的三列整数高度为 $h=(a,b,c)$，即每列的坐标和。孩子按照 $0,1,2,3$ 将高度变为 $(a,a+b,a+c),(a+b,b,b+c),(a+c,b+c,c),(b+c,c+a,a+b)$。写 $hD_w$ 为按三位词 $w$ 更新的高度行。孩子的平面面积除以父胞面积，等于 $2^{k}abc/\prod_i(hD_w)_i$，其中 $k$ 为词中中心位 $3$ 的数目。三个高度满足三角不等式，从根胞开始用四式归纳即可。在深 $n$，最大高度与最小高度之比至多 $n+1$，因为角步使该比值最多增加一，中心步的两两和比值至多是原比值。整数递推中的边和始终本原。[原书 §30.7 的归纳](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

对任何已通过的父胞，下一帧的拒绝词集合 $\mathcal F$ 由数字 $1,2$ 的合计次数为奇数的 32 个词组成。当最小列位于 $0$，以最小高度归一，并可交换角 $1,2$，写高度为 $(1,t,t+\delta)$，其中 $t\ge1,\ 0\le\delta\le1$。对每个 $w\in\mathcal F$ 置 $\ell=(0,1,1)D_w$。把上面的四个显式更新式作三次，得到所有拒绝词的 $\ell_i\ge1$。按 $k=0,1,2$ 分组，对应的 $\sum_{w\in\mathcal F,\ \#3=k}2^k/\prod_i\ell_i$ 分别为 $793/450,10/9,62/225$，和为 $L=1417/450$。这三个有理数可用同一条递推复算：从行 $(0,1,1)$ 出发遍历四个孩子三次，保留奇数差位的叶节点，反转各叶的高度乘积后乘上 $2^k$ 并求和。

每个 $(1,0,\delta)D_w$ 的分量至多 $8$，因为一次更新最多将当前最大值倍增。故 $(hD_w)_i\le(t+8)\ell_i$，而 $abc\ge t^2$。平面上下一帧的拒绝概率至少 $Lt^2/(t+8)^3\ge L/(t+728)$，最后用到 $t\ge1$。若最小列位于 $i=1$ 或 $2$，词 $iii$ 本身即拒绝。保留最小高度 $a$ 三步，另两高度 $b,c$ 变为 $b+3a,c+3a$，故单词拒绝率至少 $bc/((b+3a)(c+3a))\ge1/16$。在第 $r$ 帧已通过时深度为 $3r$，两种情形都给出拒绝概率下界 $L/(3r+729)$。于是

$$
S_r^{\rm pl}\le\prod_{j=0}^{r-1}\left(1-\frac L{3j+729}\right)
=O\!\left((r+1)^{-1417/1350}\right).
$$

上界来自 $\log(1-u)\le-u$ 和调和和估计。径向投影的面积雅可比 $1/(\sqrt3\|x\|^3)$ 在整个根单纯形上有正的上下界，故同一尾部的球面概率 $S_r$ 也满足这个上界。始终选择 $000$ 的子胞每步都通过，其平面相对面积为 $(3r+1)^{-2}$，所以上述雅可比下界又给出 $S_r\ge c(3r+1)^{-2}$，其中 $c>0$。由尾和公式，所有 $0<q<1417/1350$ 的 $\mathbb E T^q$ 有限。$\mathbb E T^2=\sum_{r\ge0}(2r+1)S_r$ 被一条发散的调和和从下控制。前文的亮端通过概率满足 $S_r/2\le V_r\le S_r$，由此 $\sum_r V_r64^{-rs}$ 在 $s=0$ 处收敛，而沿实轴趋近零时导数趋于负无穷。

<a id="mirror-arc-admissible-octant-area-stopping-moments"></a>

**按父球面面积抽一条路径，第一次整除失败要等多少帧？** `MODEL` 在单位球面第一八分区均匀抽取一个方向，沿包含它的子胞逐帧深入。每帧取三个四叉位。把各位的高、低二进制位分别交给内、外卦，从整数四元数种子 $1$ 出发。每次执行成功后的状态仍是带符号坐标单位。可通过的 $32$ 个地址都满足符号 $1,2$ 的总出现数为偶数。子胞共边的零面积集合可任选归属。记 $T$ 为首次失败的帧号，从一开始计数，$S_r=\Pr(T>r)$。[有序四叉递推](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [整数寄存器的奇偶判据](ch03-s04-s11-composable-smoothing-windows.md)

先在平面单纯形 $\sum x_i=1,\ x_i\ge0$ 按面积均匀取点。将母胞的三条整数射线排成矩阵，取每一列的坐标和，得到高度向量 $h=(h_0,h_1,h_2)$。子矩阵 $D$ 的三列记为 $v_i$。将各顶点按列高归一，子、母平面三角形面积之比就是
$$
\frac{\det D\,h_0h_1h_2}{(h\cdot v_0)(h\cdot v_1)(h\cdot v_2)}.
$$
根的三列高相等。每次角选择将其排列成 $(a,a+b,a+c)$ 或对应的置换，中心选择给出三组两两之和，故列高始终满足三角不等式。若最大列高为 $M$，第二大列高至少是 $M/2$。

一个通过且地址不同于 $000$ 的帧将最大、最小列高之比压到 $16$ 以内。其余 $31$ 个可通过地址中，每个子矩阵的每一列至少有两个正分量。原始坐标轴射线要一直保留下来，每次都须选择其唯一所在的角胞，三个四叉位只有 $000,111,222$ 三种可能，其中 $111,222$ 均失败。单位根的列和初值为一，每次射线相加至多翻倍，故一帧的每列坐标和至多为八。于是子列高落在 $[M/2,8M]$ 内。根与每个这样的成功帧都给出一个列高比至多 $16$ 的起点。

`ARGUED` 从每个起点数连续的 $000$ 帧，并把其后的第一个其他帧也算入这一段。若这个其他帧失败便停机，成功便产生下一段起点。在任一起点，第一帧选 $111$ 的条件平面面积为 $h_0h_2/((h_0+3h_1)(h_2+3h_1))\ge\delta=49^{-2}$，因此到达第 $i$ 段的概率至多为 $(1-\delta)^{i-1}$。本段前 $k$ 帧全是 $000$ 的条件概率为
$$
\frac{h_1h_2}{(h_1+3kh_0)(h_2+3kh_0)}\le\frac{16^2}{9k^2},\quad k\ge1 .
$$
这来自角胞的三次剪切逐帧相加。无限重复的条件概率为零。对含末帧的段长 $L_i$，上式给出 $\Pr(L_i>x\mid\text{起点及此前记录})\le 114/x^2$。当 $x\ge2$ 时取 $k=\lfloor x\rfloor\ge x/2$，$0<x<2$ 时直接用概率至多为一。

取权 $a_i=1/(i(i+1))$，其和为一。若 $T>r$，至少一个实际到达的段满足 $L_i>ra_i$。于是对 $r\ge1$，平面面积下有
$$
(1+3r)^{-2}\le\Pr(T>r)\le
\frac{114}{r^2}\sum_{i\ge1}(1-\delta)^{i-1}i^2(i+1)^2 .
$$
下界来自根后连续 $r$ 个 $000$。径向投到球面的面积密度正比于 $\|x\|^{-3}$，而 $1/\sqrt3\le\|x\|\le1$。两种面积只相差有界正因子，因此球面上的 $S_r$ 也有上下界同阶 $r^{-2}$。用 $\mathbb E[T^q]=\sum_{r\ge0}((r+1)^q-r^q)S_r$，得到正阶矩恰在 $0<q<2$ 时有限。一次取样始终沿同一个父方向下探，故论证在换帧时保留了先前地址施加的条件。

<a id="mirror-arc-spherical-gate-tail-coefficient"></a>

**哪些球面顶点贡献了长时间通过的首项？** 延续[首次拒绝帧数的实验](#mirror-arc-admissible-octant-area-stopping-moments)。只在根八分球上均匀抽取一次方向。记录 $T$ 为首次拒绝的帧号，$S_r=\Pr(T>r)$。把连续 $000$ 及终止这段游程的下一帧合为一段。入口前缀 $p$ 为根的空词，或任意末帧成功且异于 $000$、沿途均成功的帧串。以 $B_p$ 为其根坐标整数列矩阵，$a_p$ 为其第一列。则尾部有如下首项：

$$
\lim_{r\to\infty} r^2 S_r
=C_\Omega=\sum_{p}\frac{|\det B_p|}{9\pi\|a_p\|^3}.
$$

**一个固定入口。** 将每列按坐标和归一到根平面 $x+y+z=1$。若三列高度为 $\alpha,\beta,\gamma$，从入口 $p$ 接续 $k$ 次 $000$，后两高度分别增加 $3k\alpha$。这个胞占根平面单纯形的份额为 $|\det B_p|/(\alpha(\beta+3k\alpha)(\gamma+3k\alpha))$。当 $k\to\infty$ 时胞收缩到 $x=a_p/\alpha$。均匀球面测度相对已归一平面测度的密度为 $1/(\pi\|x\|^3)$，在整个根平面单纯形上连续且有正的上下界。对联合事件“先到达入口 $p$，此后至少连续出现 $k$ 个 $000$”的无条件概率乘 $k^2$ 再取极限，得到上式的对应项。第 $k+1$ 帧仍可为 $000$。闭合游程的那一帧只使长度增加一。

**为何不同入口的首项可以相加？** 按出现次序记各段长为 $Z_i$，未到达的段长记为零，则 $T=\sum_i Z_i$ 几乎处处成立。前文的 31 个通过且异于 $000$ 的帧，每个末列至少含两个正坐标，使得每一游程入口的最高与最低列比统一有界。上述条件面积公式和两种测度的密度比由此给出绝对常数 $M$，在任何入口及既有地址历史下，$\Pr(Z_i>x\mid\text{该入口})\le M/(1+x)^2$。每个入口的下一帧立即拒绝的概率有统一正下界，故到达第 $i$ 段的概率至多 $q^{i-1}$，某个 $q<1$。固定 $i$ 的入口互斥，条件尾界允许在它们之和内取极限。第 $i$ 段的尾系数至多 $M q^{i-1}$。

先截取前 $N$ 段。在第 $j$ 段入口，较早的 $Z_i$ 已确定，故 $i<j$ 时两段都长于 $x$ 的概率为 $O((1+x)^{-4})$。固定 $0<\eta<1$。若前 $N$ 段之和超过 $r$，则有一段超过 $(1-\eta)r$，或至少两段超过 $\eta r/N$。单段超过 $r$ 又已足够。用二段的上界、再令 $\eta\downarrow0$，得前 $N$ 段的尾系数恰为它们各自的系数之和。截断后若余段之和超过 $\eta r$，则至少一个 $Z_{N+j}>\eta r/[j(j+1)]$。并集界给出该事件概率乘 $r^2$ 至多 $M\eta^{-2}q^N\sum_{j\ge1}q^{j-1}j^2(j+1)^2$。先令 $N\to\infty$ 消去余段，再令 $\eta\downarrow0$，得到所述公式。

只取终点深度不超过三帧的入口，各层贡献约 $0.035368,0.077469,0.037167,0.016589$，其和约 $0.166592$ 是完整常数的部分和。若沿用面积加权的亮端 $V_r$，深度 $3r$ 的最大固角趋于零，故 $r^2V_r\to P_\infty C_\Omega$。记 $H(s)=\sum V_r64^{-rs}$，则 $H(0)-H(\sigma)\sim P_\infty C_\Omega(\log64)\sigma\log(1/\sigma)$（$\sigma\downarrow0$）。用 $t=\sigma\log64$，在 $r\le1/t$ 写 $1-e^{-tr}=tr+O((tr)^2)$，余尾 $r>1/t$ 在 $r^{-2}$ 权下为 $O(t)$，得到此首项。正性和极限比较允许用 $V_r$ 代替常数乘 $r^{-2}$。

<a id="mirror-arc-conditioned-direction-atoms"></a>

**只给仍在运行的方向拍照，随着帧数增加，照片上会出现什么？** 在根八分球中均匀选取方向 $U$ 一次，种子取 $1$，按同一地址连续下探。条件是前 $r$ 帧的整数门均可执行，写作 $T>r$。若观察者用连续响应函数 $f$ 测量方向，则

$$
\lim_{r\to\infty}\mathbb E[f(U)\mid T>r]
=\frac{1}{C_\Omega}\sum_p
\frac{|\det B_p|}{9\pi\|a_p\|^3}\,
f\!\left(\frac{a_p}{\|a_p\|}\right).
$$

这里 $p$ 取空前缀或末帧成功且异于 $000$ 的所有成功前缀，$a_p=B_pe_1$。同向射线的各项相加。将前文[停机尾常数的推导](#mirror-arc-spherical-gate-tail-coefficient)用于非负测度 $f(U)d\Pr$ 即得此式。具体地，先取 $f\ge0$。一个固定入口后还有至少 $k$ 个连续 $000$ 的胞收缩到 $a_p/\|a_p\|$，故该入口的极限系数乘上该点的 $f$ 值。两段同时很长和其余游程的误差界均至多放大 $\|f\|_\infty$ 倍。对一般连续 $f$ 分别使用其正负部，再除以 $r^2\Pr(T>r)\to C_\Omega$ 即可。

每个有限 $r$ 的条件方向仍有关于球面的面积密度。极限分布集中在可数个整数射线上，这是按连续探测器读数定义的弱收敛。空前缀在 $e_1$ 贡献质量 $1/(9\pi C_\Omega)$。每个非空入口的最后一帧含至少两个不同的父列参与其第一列的正组合，这两列非负且线性无关，故结果不可能位于任何根坐标轴上。因而 $e_1$ 的质量全部来自空前缀，$e_2,e_3$ 的单点质量为零。尽管如此，任意有限帧精确取到 $U=e_1$ 的概率仍为零。这给出区分精确点检验与有限分辨率观察的直接实验。

可以把探测器孔径随帧数一起缩小。令 $y,z$ 是根球坐标 $u_2/u_1,u_3/u_1$，在 $u_1=0$ 时令 $y+z=+\infty$。测量 $y+z\le\lambda/r$，其中 $\lambda\ge0$ 固定。连续 $r$ 帧 $000$ 的整个胞在此平面恰为 $y+z\le1/(3r)$、$y,z\ge0$。原球面在这个坐标中的面积密度是 $(1+y^2+z^2)^{-3/2}$，以根立体角 $\pi/2$ 归一。当 $0\le\lambda\le1/3$，孔径中几乎处处的方向都通过。边界射线的地址并列时，归属规则可能改变门的结果，边界的球面面积为零；缩放面积给出无条件质量 $\sim\lambda^2/(\pi r^2)$（$\lambda=0$ 时恒为零）。更大孔径包含整个连续角胞，并最终落在 $e_1$ 的任意固定闭邻域内。用弱收敛的闭集上界并令邻域缩到一点，得到

$$
\lim_{r\to\infty}\Pr\!\left(y+z\le\lambda/r\mid T>r\right)
=\frac{\min(\lambda,1/3)^2}{\pi C_\Omega}.
$$

例如将分辨阈值 $\lambda$ 从 $1/6$ 调至 $1/3$，极限计数率恰增为四倍。再放宽到 $1/2$ 时，在这一缩放下已达到 $e_1$ 的全部极限质量。这是整数门筛选和角分辨率共同产生的方向统计。

<a id="mirror-arc-gate-tail-prime-power-window-error"></a>

**只在素幂深度读一次停机尾，几何误差能否小于素数计数的误差界？** 仍按[同一父球面方向的停机协议](#mirror-arc-spherical-gate-tail-coefficient)取 $S_n=\Pr(T>n)$，令 $C_\Omega=\lim n^2 S_n$。对正整数深度 $n$，冯·曼戈尔特权 $\Lambda(n)$ 在素数幂 $p^k$ 处为 $\log p$，其他位置为零。要在 $X<n\le 2X$ 的总读数中使用 $C_\Omega/n^2$，先要估计这个替换的误差。

在每一段连续角帧 $000$ 的起点，三根列高 $h_0,h_1,h_2$ 的比值不超过 $16$。令 $x_i$ 为三个顶点在平面单纯形上的归一化坐标。沿 $k$ 个角帧后，第二、三顶点变为 $(3kh_0 x_0+h_jx_j)/(3kh_0+h_j)$，$j=1,2$。两者到 $x_0$ 的距离一致为 $O(1/k)$。球面归一面积密度 $J(x)=1/(\pi\|x\|^3)$ 在整个单纯形上正、有界且利普希茨连续。故在此角柱内用 $J(x_0)$ 取代密度，相对误差为 $O(1/k)$。平面精确条件面积 $h_1h_2/((h_1+3kh_0)(h_2+3kh_0))$ 同样等于 $h_1h_2/(9h_0^2k^2)$ 乘 $1+O(1/k)$。两个估计在所有起点上一致。

设 $L_i$ 为第 $i$ 段的长度，含终结它的最后一帧，未到达的段取零。令 $c_i$ 为第 $i$ 段所有起点对 $C_\Omega$ 的贡献之和。对实数 $x\ge2$ 取 $k=\lfloor x\rfloor$，上式给出 $\Pr(L_i>x)=c_i x^{-2}(1+O(1/x))$，且 $\sum_i c_i=C_\Omega$。到达概率与 $c_i$ 都按 $i$ 几何衰减，这来自平面面积下每个起点的失败率下界及球面密度的有界性。在完整前缀给定时，球面条件尾概率也一致为 $O(x^{-2})$。因此对两个不同的段，同时超过阈值 $a,b\ge2$ 的概率为 $O(a^{-2}b^{-2})$。只须在较晚一段的起点条件化，此时较早一段的长度已知。

`ARGUED` 取 $N=\lceil A\log n\rceil$，其中常数 $A$ 大到使到达第 $N+1$ 段的概率与 $\sum_{i>N}c_i$ 均为 $O(n^{-4})$。设 $h=n^{1/3}$。若至多 $N$ 段的总长超过 $n$，最大段长却小于等于 $n-Nh$，则最大段长至少 $n/N$，并且另有一段超过 $h$。遍历至多 $N^2$ 个有序段对，此事概率为 $O(N^4 n^{-2}h^{-2})$。另一方面，对前 $N$ 段中有一个超过 $n$ 的事件作下界，扣除成对重叠只需 $O(N^2n^{-4})$。用单段尾分别在 $n$ 与 $n-Nh$ 求和夹住总尾，两点的主项之差为 $O(Nh/n^3)$。于是
$$
S_n=\frac{C_\Omega}{n^2}+O\!\left(n^{-8/3}\log^4 n\right).
$$

本书[冻结的经典黎曼猜想定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) [@thm-ou-ch03-imported-rh] 满足 Schoenfeld 定理 10 的前提，由此得到 $\psi(x)=\sum_{n\le x}\Lambda(n)=x+O(\sqrt x\log^2 x)$。对 $n^{-2}$ 作部分求和，主积分 $\int_X^{2X}t^{-2}\,dt=1/(2X)$，端点误差与积分误差均为 $O(X^{-3/2}\log^2 X)$。几何替换另贡献 $O(X^{-5/3}\log^4 X)$，因为这个区间的总素幂权是 $O(X)$。合起来，
$$
\sum_{X<n\le2X}\Lambda(n)S_n=\frac{C_\Omega}{2X}+O\!\left(X^{-3/2}\log^2 X\right).
$$
深度使用普通整数，权重作用于整段存活的球面概率。这一误差比较只涉及所选窗口和观测协议。


定量余项还让这个实际存活序列保留了可定位的算术极点。令 $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$。在 $\Re s>-1$ 用欧拉乘积的对数导数，得
$$
G(s)=-C_\Omega\frac{\zeta'(s+2)}{\zeta(s+2)}+E(s).
$$
由于 $\Lambda(n)\le\log n$，上面的几何误差使 $E$ 在 $\Re s>-5/3$ 绝对且局部一致收敛。于是 $G$ 在这个半平面亚纯延拓，$s=-1$ 的留数为 $C_\Omega$，每个非平凡零点 $\rho$ 在 $s=\rho-2$ 给出留数 $-C_\Omega\operatorname{ord}_\rho\zeta$。经典 RH 将这些移位零点全部置于 $\Re s=-3/2$，在余项解析的区域内部。

## 父球面停机与单侧素幂窗口

<a id="mirror-arc-pure-gate-one-sided-prime-rh"></a>

**若素数幂窗口只有一侧可校准，仍能利用停机尾检验临界线吗？** `ARGUED` 使用[带定量误差的纯几何尾](#mirror-arc-gate-tail-prime-power-window-error) $S_n=\Pr(T>n)$，即根球面上均匀抽一次方向，逐帧执行整数门，在前 $n$ 帧都成功的概率。写 $C=C_\Omega>0$。取 $W(x)=\sum_{x<n\le2x}\Lambda(n)S_n$。这台仪器的输入为球面面积、整除和素幂权；谱亮端的 Li 正性没有进入 $S_n$ 的定义。

书中的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)由[几何尾的切比雪夫估计](#mirror-arc-gate-tail-prime-power-window-error)，给出 $W(x)=C/(2x)+O(x^{-3/2}\log^2x)$。反过来，单独给出上侧或下侧也足以排除临界线右方的零点。精确地，假定某个固定 $A>0$、$X_0\ge2$ 使以下两种不等式中的某一种对所有实数 $x\ge X_0$ 一直成立：$W(x)-C/(2x)\le Ax^{-3/2}\log^2 x$，或 $W(x)-C/(2x)\ge-Ax^{-3/2}\log^2 x$。选定的方向始终相同。有限组观测值只能检验相应范围内的误差。

取 $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$。纯几何误差 $S_n=Cn^{-2}+O(n^{-8/3}\log^4 n)$（$n\to\infty$）给出 $G(s)=-C\zeta'(s+2)/\zeta(s+2)+E(s)$，其中 $E$ 在 $\Re s>-5/3$ 全纯。因为 $n$ 进入窗口恰在 $n/2\le x<n$，对 $0<\Re w<1$ 有

$$
\int_0^\infty W(x)x^{w-1}\,dx=M(w)G(-w),\qquad M(w)=\frac{1-2^{-w}}w .
$$

在 $\Re w>0$ 因子 $M$ 无零点。$G(-w)$ 的主部在 $w=1$ 为 $C/(1-w)$，并且 $M(1)=1/2$，与尾积分中 $C/(2x)$ 的极点恰好抵消。有限区间的积分仅给出整函数，因为 $W(x)$ 在零的某邻域恒为零。对实 $1<w<3/2$，$\zeta(2-w)$ 无零点，可由 $0<u<1$ 时交错 $\eta(u)>0$ 和 $\zeta(u)=\eta(u)/(1-2^{1-u})$ 看出。

按照给定方向，在 $x\ge X_0$ 构成非负函数 $F(x)=Ax^{-3/2}\log^2 x\pm(W(x)-C/(2x))$。其尾梅林变换在所有实 $0<w<3/2$ 都有上述表达式给出的局部全纯延拓：误差包络积分只在 $w=3/2$ 处可能有极点。非负性使变换的实际收敛区域延伸到 $\Re w<3/2$。若实收敛上界 $\alpha<3/2$，取邻近 $\alpha$ 左侧的实点，变换的泰勒系数就是非负的 $\int F(x)x^{w-1}(\log x)^j dx/j!$。在 $\alpha$ 附近全纯使这个级数能略越过 $\alpha$，单调收敛随即给出原积分在那里也收敛，矛盾。这是兰道单侧非负性在此观察量中的用法。

若存在非平凡零点 $\rho$ 满足 $\Re\rho>1/2$，则 $w=2-\rho$ 位于 $1<\Re w<3/2$。对数导数给出不可去的极点，$E(-w)$ 在该点全纯，$M(w)$ 又不为零。这与非负尾变换在该区域的全纯性矛盾。由完成函数关于 $1/2$ 的对称性，全部非平凡零点均在线上。这里的反推说明一个已登记定理可以被怎样的单侧实验界刻画。

## 条件方向与帧号剩余类

<a id="mirror-arc-surviving-angle-spin-three-residues"></a>

**若只保存球面方向和当前整数四元数，能看出走到了第几拍吗？** `ARGUED` 在[长时间仍通过的方向分布](#mirror-arc-conditioned-direction-atoms)中，原球面方向条件于 $T>r$，取样后始终保持相同。把 $Q_r$ 记为第 $r$ 帧的带符号四元数。取地址 $312$。其三列为 $(3,2,3),(3,1,2),(2,1,1)$，行列式为二。首次执行后 $Q_1=-j$。每个 $000$ 帧使 $Q$ 变成 $R(Q)=uQ\bar u$，其中 $u=(1-i-j-k)/2$，$u^3=-1$ 且 $R^3$ 为恒等。因此在这一路径上连续追加 $000$ 时，三个末态依次为 $-j,-i,-k$。在镜像地址 $321$ 上则依次为 $+j,+i,+k$。[双侧门与坐标位序](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

**观察末态时可以丢掉地址。** 对每个通过历史，令 $p$ 截止于最近一次异于 $000$ 的帧，若此前全是 $000$ 则取空前缀。写 $m=|p|$、$q_p$ 为执行到该处的四元数、$x_p=B_pe_1/\|B_pe_1\|$。对 $T>r$，各个 $p$ 是互斥并且穷尽的事件。给定 $p$，余下的 $r-m$ 帧全是 $000$，因此 $Q_r=R^{r-m}(q_p)$。其无条件胞概率乘 $r^2$ 趋于 $c_p=|\det B_p|/(9\pi\|B_pe_1\|^3)$。所有 $c_p$ 之和恰为 $C_\Omega$。归一后，每个离散前缀的概率逐点收敛到 $c_p/C_\Omega$，而这些权重之和为一，故前缀概率在总变差下收敛。给定固定 $p$ 时胞收缩到 $x_p$。于是对 $r\equiv \ell\pmod3$，方向和末态的条件联合律弱收敛到

$$
\frac1{C_\Omega}\sum_p c_p\,\delta_{(x_p,\,R^{\ell-m}q_p)}.
$$

要从角读数分辨三个极限，还须排除别的前缀汇入同一射线。实验卡按父顶点 $a,b,c$ 依次列三个角胞，然后列中心胞；中心胞的列次序明定为 $(b+c,c+a,a+b)$。以下编号采用该数组的次序，§30.7 另给出边和本原性与相容细分。[实验卡的四个有序矩阵](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) 以此遍历深三的 32 个通过地址，只有 $312$ 的第一列是 $(3,2,3)$。继续到更深的入口，其末帧必为其余 31 个可执行帧之一；每个这样的相对矩阵的第一列至少有两个正整数分量。因此新第一射线在当前父胞中是至少两个顶点的严格正组合，不会等于父胞顶点。深三的目标已经是整张细分网格的顶点，以后的相容细分保留它；任何包含它的父胞均以它为顶点。故更深的入口也不能给出目标射线。同理可核查 $321$ 独占 $(3,3,2)$。这项排除只用共享边上相同的本原边和及有限的三位枚举。

令 $x=(3,2,3)/\sqrt{22}$。用以 $x$ 为中心的连续角响应，例如 $f_\epsilon(v)=\max(0,1-\|v-x\|/\epsilon)$，分别记录指示量 $\mathbf1_{Q_r=-j},\mathbf1_{Q_r=-i},\mathbf1_{Q_r=-k}$。先令 $r$ 沿某个模三余数趋向无穷，再令 $\epsilon\downarrow0$。当 $r\equiv1,2,0$ 时，三个通道分别由 $-j,-i,-k$ 取得唯一的正读数 $2/(9\pi\,22^{3/2}C_\Omega)$。该实验只需条件抽样、一个方向窗和四元数末态。其周期来自整数共轭门；把帧号换算成固有时需要另外标定。

## 角窗中的三个观察方位

<a id="mirror-arc-octant-three-view-angular-posterior"></a>

**长时间可执行的路径都穿过同一角窗时，能从末态读回观察方位吗？** `MODEL` 先等概率选择 $k=0,1,2$，整段历史固定使用这个方位。根方向按球面面积独立均匀选一次。令 $g(x,y,z)=(z,x,y)$，在方位 $k$ 中将局部射线 $v$ 读成全局射线 $g^kv$。从整数种子 $1$ 运行，保留到第 $r$ 帧仍可执行的观测。旋转对称保证三个方位的存活概率相等。把角窗中心放在 $x=(3,2,3)/\sqrt{22}$，方向 $v$ 的点击概率取 $\max(0,1-\|v-x\|/\epsilon)$，只记录是否点击。[角位置与有符号末态的条件极限](#mirror-arc-surviving-angle-spin-three-residues)

局部前缀截至最后一个非 $000$ 帧，后续帧全是 $000$。给定存活，前缀的极限质量正比于 $|\det B|/\|Be_1\|^3$，角位置集中于其第一列射线。枚举一帧允许的 32 个字，取使 $g^kBe_1$ 落在目标射线上的各项。下表中的末态为该帧结束时按局部接线得到的整数四元数。 <a id="mirror-arc-octant-aperture-entrance-determinants"></a>

| 方位 $k$ | 局部入口字 | 入口矩阵行列式绝对值 | 一帧末态 |
|---|---|---|---|
| $0$ | $312$ | $2$ | $-j$ |
| $1$ | $303,\ 333$ | $4,\ 8$ | $1,\ 1$ |
| $2$ | $321$ | $2$ | $+j$ |

表中第一列射线在各自局部坐标下依次为 $(3,2,3),(2,3,3),(3,3,2)$。三个都是第一帧形成的网格顶点。以后任一入口的末帧都不是 $000$，其相对第一列至少含两个正项，因而在其父胞内不可能等于父顶点。边界共形细分始终保留旧顶点，所以更深的入口不能为这个目标增添原子。空前缀给出的是坐标轴。

先沿任一固定模三余数令 $r\to\infty$，再令 $\epsilon\to0$。以存活和点击为条件，三个方位的概率为 $2/16,12/16,2/16$。只给一个二元角窗点击消息时，总猜方位 $1$ 达到极限最优正确率 $3/4$。加入局部寄存器的有符号末态，后续 $000$ 共轭会在三个虚单位间循环，同时保留正负号并固定标量 $1$。因此“负虚单位、标量 $1$、正虚单位”三个读数在该极限分别辨认方位 $0,1,2$，条件正确率趋向一。该实验指定了角窗所丢弃的信息和额外读取的整数通道。

<a id="mirror-arc-octant-unique-surviving-orientation"></a>

**根球面只取样一次，一条很长的可执行地址还能同时属于几个固定观察方位？** `MODEL` 每帧使用[同一组三个循环方位测试](#mirror-arc-octant-cyclic-gate-acceptance)。每次成功过门都保持整数范数，因而也保持坐标和的奇偶性，所以从种子 $1$ 出发可以逐帧应用奇失配拒绝规则。令 $S_r$ 为预先固定一个方位并连续执行 $r$ 帧的概率，$U_r$ 为三个固定方位对整条地址都能执行的概率，$M_r$ 为至少一个固定方位能执行的概率。各帧的通过模式只有“全三”或“仅一”。故任两个方位的全程交集就是三者交集。由旋转对称和容斥，$M_r=3S_r-2U_r$。若允许逐帧重新选方位，则每帧总有可执行的选择。

在原根球面面积下有统一估计

$$
 U_r\le\left(1-\frac1{48\sqrt3}\right)^r .
$$

在任一父三角形中，取坐标和最小的列为 $a$，其余两列记为 $b,d$。连续三次保留 $a$ 的纯角字是 $000,111,222$ 之一；它仅在一个方位通过，所以整片子胞从 $U$ 中排除。其边界射线为 $a,b+3a,d+3a$。这里边和无需约分：所有父行列式都是二的幂。根的列模二独立；在独立的三个模二列上作角步保持独立，中心步给出三个不同的非零向量，和为零。后一种情形下，每对之和是第三个，任一步仍给出三个不同的非零向量。任何公共素因子须整除有关行列式，而新列总有奇坐标。这一归纳同时保证实际本原边和与上述列运算一致。

将射线截到 $x+y+z=1$ 的平面，记 $L_v$ 为列 $v$ 的坐标和。沿从 $a$ 通向 $b,d$ 的两条边，保留的线段份额分别为 $L_b/(L_b+3L_a)$ 和 $L_d/(L_d+3L_a)$，均至少 $1/4$。平面面积份额因此至少 $1/16$。由该平面向单位球作径向投影，面积密度正比于 $\|y\|^{-3}$。在正单纯形内 $1/\sqrt3\le\|y\|\le1$，故在父胞中被排除的球面面积份额至少为 $1/(48\sqrt3)$。对每个仍保留的父胞逐帧应用此界便得估计。直接逐胞相加给出前三帧的 $U_r$ 约为 $0.25745433,0.05562076,0.01186731$。

由[父球面存活尾律](#mirror-arc-conditioned-direction-atoms) $S_r\sim C_\Omega/r^2$，有 $M_r\sim3C_\Omega/r^2$。在至少一个固定方位可执行的条件下，方位唯一的概率恰为 $1-U_r/M_r$，趋向一。这里的方位指整条历史使用同一轴选择。

<a id="mirror-arc-octant-orientation-tangent-cuts"></a>

**只读取球面角度，能用两个二元切割把三个方位分开吗？** `MODEL` 沿用[单角窗的三方位实验](#mirror-arc-octant-three-view-angular-posterior)，令 $a=(3,2,3)$。采用同一全局标架，令 $u=(1,0,-1),\ v=(1,-3,1)$。它们互相垂直，且都垂直于 $a$。对实际球面方向 $z$ 读 $X=u\cdot z,\ Y=v\cdot z$。把三个方位的局部入口转为全局字，方位 $0$ 对应 $312$，方位 $1$ 对应 $313,333$，方位 $2$ 对应 $310$。

在目标顶点，以下列出各个全局子胞另外两列的 $(X,Y)$ 值。列向量采用未归一的整数代表，各自归一化只乘以正数。

| 全局子胞 | 两边的 $(X,Y)$ | $\operatorname{sgn}(Y-2X),\operatorname{sgn}(Y+2X)$ |
|---|---|---|
| $312$ | $(1,2),(1,0)$ | $-,+$ |
| $313$ | $(1,2),(-1,2)$ | $+,+$ |
| $333$ | $(-1,-4),(1,-4)$ | $-,-$ |
| $310$ | $(-1,0),(-1,2)$ | $+,-$ |

表中符号针对子胞内部；边界面积为零。两位同号读作方位 $1$，异号按上表读作 $0$ 或 $2$。在先令存活帧数趋于无穷、随后收窄点击角窗的同一实验中，这个纯角度读头的条件正确率趋向一。固定入口的后续纯角步始终留在同一子胞，其他入口对这个点击读数的极限贡献趋零。三种方位都有正的条件质量，因此单个二元结果无法全部辨认。

这两个比较器分别沿 $v-2u,v+2u$ 取符号。两法向量的欧氏内积为 $11-4\cdot2=3$，各自平方长度都是 $19$。所成锐角的余弦为 $3/19$。若仪器只保留穿过目标的两条固定切线的正负号，要区分 $312$ 与 $313$，就必须包含共同边 $Y=2X$；要区分 $310$ 与 $313$，还必须包含 $Y=-2X$。缺少任一边时，相邻两个开扇区各有一部分落在同一符号区域。两侧在极限仍有正质量：对固定入口，后继 $h$ 次 $000$ 的列是 $a',b'+3h a',d'+3h a'$，其中 $a'$ 是目标顶点的局部代表。将切平面的中心投影坐标放大 $h$ 倍，两条边端趋于沿 $b',d'$ 的切向投影的非共线向量，投影面积密度趋于常数。每个内部开子扇区因此都保留正比例质量。两条垂直的符号切线无法同时实现上述两条边界；若读出两条正交轴的实数值 $X,Y$，则可计算两个比较式，恢复表中全部信息。

<a id="mirror-arc-octant-sharp-perpendicular-cut-error"></a>

**若两个二元读头必须相互垂直，最优摆放还会错判多少观察方位？** `MODEL` 使用[同一角窗的切平面实验](#mirror-arc-octant-orientation-tangent-cuts)，只保留通过目标的两条固定直线的正负号。在先取存活帧极限、再缩窄点击窗的条件分布下，所有相互垂直的摆法和所有按两位符号解码的规则中，最小误判率为 $3/88$。它对应的正确率为 $85/88$。

在 $(X,Y)$ 坐标内把切向位移放大同一比例。若入口三列为 $a,b,d$，其后 $h$ 个纯角帧的两条边界射线为 $b+3h a,d+3h a$。将单位方向的 $X,Y$ 放大 $3h\|a\|$ 后，两边端趋于 $b,d$ 的投影值。本例每个入口的全局目标列都是 $(3,2,3)$，面积密度在收缩胞内趋于常数。上节所列 $312,313,333,310$ 的四个切平面三角形的面积依次为 $1,2,4,1$，与各自的入口质量 $2,4,8,2$ 成正比。因此在这个极限中四片合在一起具有统一的面积密度 $1/8$。两片面积为 $2,4$ 的三角形都对应方位 $1$。

设两条切线在 $(X,Y)$ 内的斜率为 $p,-q$，其中 $p,q>0$。物理切平面的正交坐标为 $X/\sqrt2,Y/\sqrt{11}$，故垂直条件为 $pq=11/2$。先取 $p,q\ge2$。此时两者均不超过 $11/4$。右侧符号区域包含整个面积为一的 $312$，并混入 $313$ 的一部分，其面积为 $\int_0^2(y/2-y/p)\,dy=1-2/p$。左侧对称地混入面积 $1-2/q$。上方和下方符号区域都只有方位 $1$。每个区域取质量最大的方位，所得总误判面积是 $2-2/p-2/q$。在 $pq=11/2$、$2\le p\le11/4$ 上，$p+q$ 在端点最大，所以这个误判面积最小为 $3/11$。

若 $p<2$，则 $q>11/4$。仅左侧区域就含有面积为一的 $310$ 和来自 $313$ 的面积 $1-2/q>3/11$，足以使误判超过所求下界。$q<2$ 的情形由反射得到。水平、竖直两轴对应的上方两个象限各有两类同为一的面积，总误判面积为二。故全局最优由 $(p,q)=(2,11/4)$ 或 $(11/4,2)$ 达到；将 $3/11$ 除以总面积八，即得 $3/88$。这个误差来自只保留两次阈值判定及规定两切线垂直的共同约束。

单条过原点的符号切线甚至不能提高 $3/4$ 的最优正确率。上方中央三角形与下方中央三角形关于原点反射后的交集为 $0\le Y\le2,\ |X|\le Y/4$，面积为一。它及其中心反射都属于方位 $1$，二者组成中心对称的面积二集合，所以任何过原点的半平面都至少含一单位方位 $1$ 的面积。另两个方位各自总面积恰为一。对任一单符号结果，猜方位 $1$ 都是最优规则之一。

## 循环轨道上的时钟校准

<a id="mirror-arc-octant-chair-orbit-clock-offsets"></a>

**对 64 门沿三轴循环逐个比钟，一个共同总量能校准多少个钟表零点？** `MODEL / ARGUED` 在每个深度为 $r\ge1$ 的地址 $w$ 上放置实数钟读数 $t_w$。观察者保存全部有向钟差 $t_{gw}-t_w$、所有不动地址的绝对读数和一个不加权总和 $\sum_w t_w$。这里 $g$ 是所有帧共用的同一个三轴循环。在球面地址的每个四进制位上它循环三个角、固定中心。在 Chair44 对照中，每帧使用模四的三个坐标，$g$ 循环坐标。两套实验都有 $64^r$ 个地址，不动地址各有 $F=1$ 和 $F=4^r$ 个。此处按地址计数。 [多帧地址配对](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7374401840)

其余地址组成 $T=(64^r-F)/3$ 个三点轨道。产生相同钟差的两个钟场在每个轨道上相差一个常数。在不动地址上该差已由绝对读数定为零，在三点轨道上剩下 $c_1,\ldots,c_T$。总和只给出 $3\sum_j c_j=0$。因此还需在 $T-1$ 条不同三点轨道各读一次绝对钟，便能唯一校准其余地址。少读一次时，两条未校准轨道可以分别加、减同一个常数。第一帧，球面还需 20 次，Chair44 还需 19 次。第二帧分别需 1364 和 1359 次。若寄存器只记录模三钟值，三点轨道对总和的改变量全为零，因而每一条三点轨道都需要校准。对应的计数在第一帧为 21、20，第二帧为 1365、1360。上游图论推导给出了连通分支常数的通式。 [图观测的纤维](https://github.com/the-omega-institute/trureturing/blob/624b4fc9057975fc8ec7b665122ac4b61979111d/D5/S3/Combinatorics/Graph/Incidence/GraphObservationFiber.lean)

对实值观测，单个三点轨道的局部误差可以精确核算。记三处钟误差为 $e_i$，均值为 $\bar e$，下标取模三。展开平方得到 $\sum_i(e_{i+1}-e_i)^2=3\sum_i(e_i-\bar e)^2$。因此有向钟差的欧氏误差决定去均值钟读数的误差，两者的范数之比为 $\sqrt3$（钟差在分子，两范数同时为零时用平方恒等式）。若以书中的共轭零点对读取一条边，保留正高度 $\gamma$ 的复相位 $e^{i\gamma(t_{gw}-t_w)}$，并限定每条真实钟差的绝对值小于 $\pi/\gamma$，则主辐角除以 $\gamma$ 即还原有向钟差。只合并为实部时，钟差反号会给出相同读数。这个校准实验检验的是观察者能恢复哪些相对读数。 [本书采用的 RH 声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-orbit-calibration-area-gain"></a>

**若全局比钟按球面立体角加权，哪条三点轨道宜由总量反推？** `MODEL / COMPUTED` 在[一帧实值钟实验](#mirror-arc-octant-chair-orbit-clock-offsets)中设有向钟差、固定地址 $333$ 的读数与加权总量都精确。每条三点轨道用其均值 $c_j$ 作待校准量。三轴循环保持球面面积，因此轨道 $j$ 的三个地址具有相等的面积。设轨道占整个根八分球面积的份额是 $m_j$，所有三点轨道的份额之和为 $M$。除轨道 $k$ 外，每条轨道直接测得一次均值，各次测量允许任意不超过 $\epsilon$ 的绝对误差。直接测一个钟值再用已知钟差换算成均值，误差相同。

`ARGUED` 从精确总量扣除固定地址的贡献与其他轨道的加权读数，再除以 $m_k$，所得 $c_k$ 的最坏绝对误差是 $\epsilon(M-m_k)/m_k$。让全部直接读数的误差同号可取到此界。给定观测值，其他均值同时在各自误差区间内从一端走到另一端，并用 $c_k$ 保持总量，可以达到该区间的两个端点。因此任何估计方法都有相同的最坏误差下界。应留下质量最大的轨道由总量反推。若每个地址权重相同，21 条轨道任选其一，误差增益均为 20。

按根八分球立体角加权时，唯一最优轨道为 $300,311,322$。其合计质量约 $0.1010267391$，固定地址 $333$ 的质量约 $0.02554533258$，误差增益约 $8.64551242$。可按[有序子胞的立体角算法](#mirror-arc-octant-cyclic-gate-acceptance)复算排序。对每条三点轨道取字典序最小代表，依次按三位细分得三列 $a,b,c$。计算半立体角的正切 $s=\det(a,b,c)/(\|a\|\|b\|\|c\|+(a\cdot b)\|c\|+(b\cdot c)\|a\|+(c\cdot a)\|b\|)$。给分母中各个整数平方根 $\sqrt n$ 使用端点为 $10^{-12}\lfloor\sqrt{10^{24}n}\rfloor$ 及该数加 $10^{-12}$ 的区间，三范数乘积作为一个整数的平方根计算。21 个代表中，$300$ 给出 $s>0.02645490$，其余 20 个均给出 $s<0.02633405$。每条轨道质量是 $12\arctan(s)/\pi$，排序随 $s$ 严格递增。此处的误差倍数取决于各轨道的权重及所保留的总量。

## 三路素幂端口与帧原点

<a id="mirror-arc-octant-spin-prime-three-character"></a>

**同一条门历史的三种四元数末态接收哪些素数幂？** `ARGUED` 从整数种子 $1$ 出发，先指定 $312$，此后每帧指定 $000$。首帧给出 $-j$，后续门以 $u=(1-i-j-k)/2$ 共轭，使整数末态按 $-j,-i,-k$ 循环，对应帧号 $n\equiv1,2,0\pmod3$。用指定胞在原球面上的面积份额 $w_n$ 加权。首帧三列为 $a=(3,2,3), b=(3,1,2), d=(2,1,1)$，第 $n$ 帧的列为 $a,b+3(n-1)a,d+3(n-1)a$，行列式恒为二。[门编码与镜像](#mirror-arc-interleaved-octant-gate-domain)

固角为 $2\arctan(\det B/D)$，其中 $D$ 是三列范数之积加上每个两列内积乘余列范数。故 $D=36n^2\|a\|^3+O(n)$。以根面积 $\pi/2$ 归一，得到 $w_n=c n^{-2}+O(n^{-3})$，其中 $c=2/(9\pi\,22^{3/2})$。定义 $H_\ell(s)=\sum_{n\ge1,\ n\equiv\ell\pmod3}\Lambda(n) w_n n^{-s}$。冯·曼戈尔特权在 $n=p^j,\ j\ge1$ 处为 $\log p$，别处为零。令 $z=s+2$、$\chi$ 为模三非主实特征。欧拉乘积的对数导数在 $\Re s>-1$ 给出

$$
H_1+H_2=c\left(-\frac{\zeta'(z)}{\zeta(z)}-\frac{\log 3}{3^z-1}\right)+E_+(s),\qquad
H_1-H_2=-c\frac{L'(z,\chi)}{L(z,\chi)}+E_-(s).
$$

$E_\pm$ 在 $\Re s>-2$ 全纯，因为系数误差为 $O(n^{-3}\log n)$。上述恒等式给出该区域的亚纯延拓。在 $s=-1$，和有留数 $c$，差全纯，因为 $L(1,\chi)=\sum_{j\ge0}(1/(3j+1)-1/(3j+2))>0$。两个正端口各有留数 $c/2$。非平凡零点的重数若为 $m$，对应的和或差在平移点的留数为 $-cm$。和所读取的 $\zeta$ 零点由书中的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)置于平移线 $\Re s=-3/2$。差中使用模三非主特征，其导子为三。单独冻结的[本原狄利克雷零点声明](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive)给出，凡 $0<\Re z<1$ 且 $L(z,\chi)=0$ 均有 $\Re z=1/2$，故 $H_1-H_2$ 中相应的极点位于 $\Re s=-3/2$。

第三个端口只收到帧号 $3^j$，故 $H_0=c\log3/(3^{s+2}-1)+E_0(s)$，先在 $\Re s>-2$ 求和。误差项为 $\sum_{j\ge1}O(3^{-3j})3^{-js}$，在 $\Re s>-3$ 全纯。在该区域，第三路极点为 $-2+2\pi i k/\log3$（$k\in\mathbb Z$），留数均为 $c$。用实际素幂枚举 $10000<n\le20000$，把三路加权和分别乘 $10000$，得到 $0.00016878934,\ 0.00017258210,\ 0.00000001944$，第三路只取到 $19683=3^9$。本实验给整数帧号指定了素幂权，几何权则完全由原始顶点确定。

<a id="mirror-arc-octant-frame-origin-area-residual"></a>

**给帧号平移一个常数，能把固定门历史的球面面积精确校准成平方反比吗？** `ARGUED` 取[三个素幂读数](#mirror-arc-octant-spin-prime-three-character)所用的 $312$ 后接 $000$ 历史。$w_n$ 是第 $n$ 帧球面子胞占初始八分球的面积份额，$c=2/(9\pi\,22^{3/2})$。在所有常平移中，只有 $t=n-26/33$ 能消去三阶项。在这一帧坐标下仍有

$$
w_n/c=t^{-2}-\frac{5}{17424}t^{-4}+O(t^{-5}).
$$

用中心投影在 $a=(3,2,3)$ 的单位方向处取切平面，并以切点为原点。写 $A=a\cdot a=22$，$b=(3,1,2)$，$d=(2,1,1)$，$P$ 为向 $a^\perp$ 的正交投影。每条过球心的射线在平面上截得一点。子胞的三个像是 $0,\ v_b/(n-\alpha),\ v_d/(n-\beta)$，其中 $v_x=Px/(3\sqrt A)$，$\alpha=1-a\cdot b/(3A)=49/66$，$\beta=1-a\cdot d/(3A)=55/66$。它们来自第 $n$ 帧的三列 $a,b+3(n-1)a,d+3(n-1)a$。平面三角形面积正比于 $1/[(n-\alpha)(n-\beta)]$。其展开的三阶项唯一决定平移量 $\delta=(\alpha+\beta)/2$。令 $h=(\beta-\alpha)/2=1/22$，平移后的分母为 $t^2-h^2$。

将平面面积还原为球面面积时，面积元还要乘 $(1+\|y\|^2)^{-3/2}$。在以 $0,v_b,v_d$ 为顶点的三角形上对 $\|y\|^2$ 取均匀面积平均，得到 $(\|v_b\|^2+v_b\cdot v_d+\|v_d\|^2)/6$。三个内积依次为 $19/4356,11/4356,11/4356$。缩小子胞的两条边为 $t^{-1}v_x+O(t^{-2})$，故球面面积元给相对二阶系数贡献 $-41/17424$，平面分母贡献 $h^2=36/17424$。两项相加便是上式的余项系数。直接代入立体角公式，在 $n=100,10000$ 时，$t^4(w_n/c-t^{-2})$ 分别约为 $-0.00028654044,-0.00028695634$。这项检验只用整数门和球面面积；把离散帧读成观察者的固有时另需时钟模型。

## 贝里极点与有限整除乘积

<a id="mirror-arc-octant-berry-dark-port-poles"></a>

**同一条贝里回路用两种方式读相位，素幂级数的实极点还会重合吗？** `ARGUED` 对[固定地址的第 $n$ 个球面三角形](#mirror-arc-octant-frame-origin-area-residual)，沿三条短大圆弧闭合，取定向使自旋 $1/2$ 的 Bargmann 相位为正半立体角 $\phi_n=\pi w_n/4$。这里 $w_n$ 是该三角形面积占根八分球面积 $\pi/2$ 的份额。用等幅双臂和可调参考相位建立读出模型。取正交参考相位时读归一化端口差 $X_n=\sin\phi_n$；把参考相位调回零时，读暗端口概率 $Y_n=(1-\cos\phi_n)/2$。两次使用同一个三角形与同一个几何相位。[《量子几何》§30.10 的三点 Bargmann 回路](https://github.com/the-omega-institute/trureturing-books/blob/8b0b5f905ab602b1dfdc3934afa2cc6abe9530e5/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

由[固定地址的面积律](#mirror-arc-octant-frame-origin-area-residual) $w_n=c n^{-2}+O(n^{-3})$ 和两种读出在零相位处的泰勒展开，
$$
 X_n=K_2 n^{-2}+O(n^{-3}),\quad Y_n=K_4 n^{-4}+O(n^{-5}),\qquad
 K_2=\frac{\pi c}{4}=\frac{1}{18\,22^{3/2}},\quad K_4=\frac{K_2^2}{4}.
$$
取 $Z_{2,n}=X_n,\ Z_{4,n}=Y_n$，对 $k=2,4$ 分别定义 $H_k(s)=\sum_{n\ge1}\Lambda(n) Z_{k,n}n^{-s}$。在 $\Re s>1-k$，Euler 乘积给出
$$
 H_k(s)=-K_k\frac{\zeta'(s+k)}{\zeta(s+k)}+E_k(s).
$$
余项级数逐项有界于常数乘 $n^{-(\Re s+k+1)}\log n$，故 $E_k$ 在 $\Re s>-k$ 全纯。按所选定向，两个序列的系数均非负。实轴收敛边界上的兰道奇点分别为 $-1,-3$，都是留数为 $K_k$ 的单极点。每个重数为 $m$ 的非平凡零点 $\rho$ 给出 $s=\rho-k$ 处留数 $-m K_k$ 的极点。书中[经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)使它们分别落在 $\Re s=-3/2,-7/2$。对同一条回路，两组谱线的横移量相差二，来源是仪表对小相位的一阶或二阶响应。把帧号用作 $\Lambda$ 的整数自变量，是这项算术取样的约定。

<a id="mirror-arc-octant-berry-divisor-overlap"></a>

**同一只贝里读头能从乘积缺额读出两个整数是否互素吗？** `ARGUED` 固定[上述两种读数](#mirror-arc-octant-berry-dark-port-poles)中的任意一种，记为 $Z_n$。沿 $312$ 后反复取 $000$，每次留下的角子胞都是真子三角形，面积严格减小。相位处在 $0<\phi_n<\pi/2$，故 $X_n=\sin\phi_n$ 和 $Y_n=(1-\cos\phi_n)/2$ 均严格递减且为正。对正整数 $N$，按整除关系取有限乘积

$$
 P_Z(N)=\prod_{p^j\mid N,\ j\ge1}p^{Z_{p^j}},\qquad W_Z(N)=\log P_Z(N).
$$

乘积遍历素数 $p$ 及其整除 $N$ 的各次正幂，$P_Z(1)=1$。这一定义给出 $P_Z(MN)\le P_Z(M)P_Z(N)$，取等当且仅当 $M,N$ 互素。

具体地，令 $\Delta_Z=W_Z(M)+W_Z(N)-W_Z(MN)$。对每个共有素数 $p$ 写 $a=v_p(M),\ b=v_p(N)$。则

$$
\begin{aligned}
 \Delta_Z&=\sum_{p\mid\gcd(M,N)}\log p\sum_{j=1}^{b}\bigl(Z_{p^j}-Z_{p^{a+j}}\bigr)\\
 &\ge\sum_{p\mid\gcd(M,N)}(\log p)(Z_p-Z_{p^2}).
\end{aligned}
$$

逐素数拆开有限乘积便得等式。内层各项严格为正，在 $a,b\ge1$ 时以 $a=b=1$ 为唯一最小点。这也给出下界取等的完整条件。$M=12,N=18$ 时，缺额为 $(\log2)(Z_2-Z_8)+(\log3)(Z_3-Z_{27})$，相位正交读数约为 $0.00036678001$，暗端口约为 $2.65658\cdot10^{-8}$。对只共享一个大素数且两侧指数均为一的情形，读数 $Z_{k,n}$ 的缺额渐近于 $K_k(\log p)/p^k$。两只读头都能在精确算术下判定互素，随 $p$ 增大所需的绝对分辨率分别由 $k=2,4$ 控制。该有限乘积判据只用读数的单调性。

## 离开子胞与角向读数的精度

<a id="mirror-arc-central-frame-observation"></a>

**同一中心地址的两条顶点射线能分辨到第几帧？** `ARGUED` 先辨认子胞的帧号，再看固定方向何时离开子胞。沿标准基出发、每帧连取三次中心子胞（地址 $333$）并继承根球面度量。令 $t=64^k$，两条不同编号的单位顶点射线 $u_k,v_k$ 的平方内积为 $F_k=((t-1)/(t+2))^2$。令 $A_k=\|\operatorname{proj}_{v_k^\perp}u_k\|=\sqrt{1-F_k}$。相邻帧的平方内积读数也见《量子计算的几何直觉》§30.10 的并行稿。 [标架重置](#mirror-arc-octant-throat-address-reset) · [中心路径的读数与精度](https://github.com/the-omega-institute/trureturing-books/blob/de6711abf94c1bbe504a6004274c4333734dea7a/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#L132-L134)

`MODEL` 已知候选是真帧 $k$ 或 $k+1$，其中 $k\ge1$。前两行各取一次实数读数，绝对误差上限 $2^{-b}$ 分别施加于所选仪器的输出，$b$ 为非负整数。若要辨认连续前缀，则已知真帧在第 $1$ 至 $H$ 帧之间，仍只取一次同样的读数。第三行每次独立制备真帧的 $u,v$，对 $u$ 作由 $v$ 张成的直线及其正交补的二元投影测量，正交补一侧算作点击，其概率为 $1-F$。试验次数预先固定，判决可以使用独立随机数。[绝对误差模型](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376604699) · [二元投影模型](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

| 读数与正确率要求 | 最小精度或固定试验次数 |
| --- | --- |
| 直接测 $F_k$，对任意允许误差都判对 | $b=6k-1$ |
| 直接测 $A_k$，对任意允许误差都判对 | $b=3k$ |
| 记录二元投影的点击结果，两种真帧各自的正确率均至少为 $19/20$ | $n_k=\lceil\log(19)/\log(F_{k+1}/F_k)\rceil$ |

`ARGUED` 前两行能保证判对当且仅当真值间距严格大于 $2^{1-b}$。两个闭误差区间即使只在端点相切也会给出同一合法读数。写 $q(t)=t(1-F_k)=(6+3/t)/(1+2/t)^2$，则 $6(32/33)^2<q(t)<6$。将该界用于 $\sqrt{q(t)}-\sqrt{q(64t)}/8$，得到 $2<\sqrt t(A_k-A_{k+1})<4$，故 $A$ 读数的最小精度为 $3k$ 位。同一个 $q$ 界给出 $4<t(F_{k+1}-F_k)=q(t)-q(64t)/64<6$，故 $F$ 读数的最小精度为 $6k-1$ 位。两个序列各自单调，所以一次读数可逐一辨认的最长连续前缀分别为 $1+\lfloor(b+1)/6\rfloor$ 帧和 $1+\lfloor b/3\rfloor$ 帧。对带噪的 $F$ 做后处理时，重合区间内的同一读数仍会给出同样的输出分布。[误差区间与尖锐界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376604699)

`ARGUED` 第三行记早、晚帧的无点击概率为 $a=F_k$ 和 $c=F_{k+1}$。有 $n$ 次试验时，任一串结果在晚帧与早帧下的概率比至多为 $(c/a)^n$，全程无点击时取等。对每串结果乘以判晚帧的条件概率再求和，得到晚帧正确率至多为 $(c/a)^n$ 乘以早帧误判率。由 $19/20\le(c/a)^n/20$ 得 $n\ge n_k$。

`ARGUED` 令 $z=\sqrt{c/a}-1=189t/((64t+2)(t-1))$。由 $\log(1+z)>z/(1+z)$ 得 $(t+2)\log(1+z)>189t/(64t-1)>\log19$，最后一步用到下段复算给出的 $\exp(189/64)>19$。因此 $n_k\le t/2+1$。又 $1-c<6/(64t)$，故 $1-c^{n_k}\le n_k(1-c)<(t/2+1)6/(64t)\le99/2048<1/20$。有点击就判早帧，全程无点击就以概率 $19/(20c^{n_k})$ 判晚帧。晚帧正确率恰为 $19/20$，早帧误判率为 $(19/20)(a/c)^{n_k}\le1/20$。因为 $t\log(c/a)=2t\log(1+z)\to189/32$，所以 $n_k/64^k\to32\log(19)/189$。[似然比界与达到下界的判别器](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

`CERT` 取 $x=189/64$，指数级数的前九项 $\sum_{j=0}^{8}x^j/j!$ 的有理和大于 $19$。余项为正，所以这个固定输入的证书给出 $\log 19<189/64$。上段对每个 $k\ge1$ 都使用这一常数界。[指数级数前九项的有理和](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

`CERT` 取 $b=32$，公开复算用有理数检验第 1 至 400 对相邻帧的间距，覆盖此前缀判定所需的全部边界。直接测 $F$ 和 $A$ 的连续前缀分别为六帧和十一帧。[间距与前缀复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376604699) · [根式间距的严格上界复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376943329)

`CERT` 对 $(k,n)=(1,33),(2,2043)$，用整数幂交叉相乘可核对 $(c/a)^{n-1}<19\le(c/a)^n$ 和 $c^n\ge19/20$。这两个二元投影算例的最少固定次数分别为 33 和 2043。[相邻整数幂与零点击概率的复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7376688402)

<a id="mirror-arc-octant-linear-readout-exit"></a>

**同一个线性读数可以对应相差一帧的两条门历史吗？** `ARGUED` 沿用[固定门历史的切平面](#mirror-arc-octant-frame-origin-area-residual)，把球面方向的中心投影写成 $y=\xi v_b+\eta v_d$。考虑 $312$ 子胞内部的方向，取 $\xi,\eta>0$，并避开各帧边界。第 $n$ 帧仍在 $312$ 后接 $n-1$ 个 $000$ 所指定的子胞中，当且仅当

$$
(n-\alpha)\xi+(n-\beta)\eta<1,\qquad
\alpha=49/66,\quad\beta=55/66.
$$

这是该平面三角形两条正坐标轴截距的方程。令 $S=\xi+\eta$，$q=\eta/S$。最后一个保留这条地址的整数帧为 $\lfloor F\rfloor$，其中 $F=1/S+\alpha+(\beta-\alpha)q$。这里按约定排除了 $F$ 为整数的边界，离开指定地址之后仍可进入别的门。这个读数检验的是何时首次偏离指定门历史。

给定任意整数 $M\ge2$，固定 $S=1/(M-26/33)$。分别选取 $q=1/4$ 和 $3/4$，所得 $F$ 为 $M-1/44$ 和 $M+1/44$。两个方向在第 $M-1$ 帧仍同属指定子胞，到第 $M$ 帧恰有第二个方向留在其中。两者的原始球面射线均可用有理坐标表示，因为乘 $\sqrt{22}$ 后的代表向量为 $a+(\xi Pb+\eta Pd)/3$。例如 $M=8$ 时，标量读数同为 $33/238$，末次保留帧分别是 $7$ 和 $8$。这个算例固定了所读的线性泛函。它说明角位置的第二个分量能改变整数帧判定。要把判定差换算成钟差，仍需指定沿途如何计时。

在边界上，开三角形最后满足 $n<F$ 的帧是 $\lceil F\rceil-1$，闭锥最后满足 $n\le F$ 的帧是 $\lfloor F\rfloor$。若 $F$ 本身是整数，两种判定相差一帧；共享边上的实际地址还取决于边界归属约定。

可以直接用整数列检验这两个方向。令 $D=33M-26$，取代表 $r_-=2Da+(14,-9,-8)$ 和 $r_+=2Da+(12,-3,-10)$。在 $B_n=[a,b+3(n-1)a,d+3(n-1)a]$ 中，依次将第一、二、三列替成 $r_\pm$，所得三个行列式分别为 $(132(M-n)-3,33,11)$ 和 $(132(M-n)+3,11,33)$，共同分母 $\det B_n=2$。第 $M-1$ 帧六项均正，第 $M$ 帧的第一项分别为 $-3,+3$，第 $M+1$ 帧则两条射线的第一项均负。作为边界对照，取 $q=1/2$，代表 $2Da+(13,-6,-9)$ 在第 $M$ 帧给出 $(0,22,22)$。

首次改变三位地址的帧是末次保留帧加一。[整数机的停机帧 $T$](#mirror-arc-octant-sphere-gate-lifetime)记录首次整除拒绝。在两条射线最后保留的父胞，其替列行列式分别为 $(129,33,11)$ 和 $(3,11,33)$。依实验的顶点次序各作三次边和细分，第一条接到 $003$，第二条接到 $221$。在种子 $1$ 的协议中，前者含零个失配位对，通过第 $M$ 帧；后者含三个失配位对，在第 $M+1$ 帧首次被拒绝。

<a id="mirror-arc-octant-angular-readout-conditioning"></a>

**一个固定的线性读头能判定多少个帧边界？** `ARGUED` 取[同一 $312$ 子胞](#mirror-arc-octant-linear-readout-exit)的内部，观察坐标为 $(\xi,\eta)$。记 $\ell_n=(n-\alpha)\xi+(n-\beta)\eta$，其中 $\alpha=49/66,\ \beta=55/66$。要判断一个给定的 $n\ge2$，一次线性读数 $\ell_n$ 加上阈值 $1$ 就足够。若要在整个子胞内部同时判断两个不同帧 $m>n\ge2$，任何一个预先固定的标量线性读数都不足，即使允许对这个数作任意解码。每条边界在子胞内部都有一段线段。如果观察方向的系数向量与边界法向量不平行，穿过该线段内点的某条等读数线就在边界两侧各有一点。两个帧的法向量构成的行列式是 $(m-n)(\beta-\alpha)>0$，故固定读头至多对齐一条边界。

两拍各保留一个阈值判定前的实数读数 $x=\ell_n,\ y=\ell_m$，则可反解两个角坐标。例如第二个坐标满足

$$
\eta=\frac{(n-\alpha)y-(m-\alpha)x}{(m-n)(\beta-\alpha)}.
$$

若两次原始读数各有至多 $\varepsilon$ 的绝对加性误差，$\eta$ 的最坏绝对误差就是 $G_{n,m}\varepsilon$，其中 $G_{n,m}=(m+n-2\alpha)/[(m-n)(\beta-\alpha)]$；两次误差取等大反号时达到此界。相邻读数 $m=n+1$ 的增益随 $n$ 线性增长。将间隔改成 $m=2n$，增益变成 $33-22\alpha/n$，始终小于 $33$。例如 $(n,m)=(8,9)$ 和 $(8,16)$ 的增益分别为 $512/3$ 和 $743/24$。这两种方案采用相同的绝对读数精度。误差放大在这里可以归因于所选读头与帧间距，等预算路径的物理钟差则需要独立的计时数据。

这两个角坐标还可用真正垂直的方向读取。因为 $v_d\cdot(v_b-v_d)=0$，故 $y=S v_d+\xi(v_b-v_d)$ 给出切平面内的正交分解。沿 $(1,0,-1)/\sqrt2$ 和 $(1,-3,1)/\sqrt{11}$ 的投影分别是 $(\sqrt{11}/66)S$ 和 $(\sqrt{8}/66)\xi$。因此前一实验相同的 $S$ 也对应相同的第一条正交投影；加读第二条便能恢复 $\ell_n=(n-\beta)S+(\beta-\alpha)\xi$，判定任意给定的帧。
