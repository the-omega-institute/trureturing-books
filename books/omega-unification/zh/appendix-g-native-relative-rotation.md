# 从原生门读数恢复相对旋转

## 匿名实窗与 Hopf 读数 {#ou-waist-anonymous-radius-readouts}

四个带地址的强度可用符号加权分离各坐标的乘积。若记录器只保留强度的顺序统计量，还能识别半角正弦 $r$ 吗？先取同一零角标架的完整四地址半转块，以固定实秩一窗 $v$ 测四次 $|\langle v,q\rangle|^2$。比较半径 $0<s<r$ 时，允许两个候选独立选择单位轴和原生零角标架。以排序后最大逐项差的最小值为分离度。让 $r\to0$、$s/r\to1$，用 $r^2-s^2$ 归一化，所有固定窗的最佳下极限是 $1/12$。窗 $(3+i+j+k)/\sqrt{12}$ 及其 Hurwitz 根系对称像达到此值。逐次绝对强度误差的首次共报半径是分离度的一半。[带标签的四地址标定](appendix-g-s-arc-common-native-readout.md#ou-four-labeled-waist-intensities)

`ARGUED` 根反射可将任一单位窗写成 $(X,u,v,w)$，其中 $0\le u\le v\le w$、$X\ge u+v+w$。以 $u$ 为标量分量时，在相近的两个半径上交换长短虚坐标，可使四个去标量幅度逐项相同至多相差排列。平方后只剩标量项 $u\sqrt{1-r^2}$ 的变化，给出归一化上界 $u^2\le1/12$。若最小分量为零，可使报告重合。对最优窗，三个正交根基中的分量绝对值以 $1/\sqrt{12}$ 为单位分别为 $(0,2,2,2)$ 和两组 $(1,1,1,3)$。小半径下，非零标量分量 $a$ 使四个幅度同号，绝对值的平均为 $a\sqrt{1-r^2}$，给出归一化下界 $a^2\ge1/12$。零标量时，四项强度的均值恰为 $r^2/3$。不同标量绝对值的中心在零角处已分开。[中心分组与二阶界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7384887452)

### 单门的三解与双门的锐界 {#ou-waist-anonymous-hopf-radii}

复直线窗改读总体概率。把输入与读出的 Bloch 极向固定为 $i$，在每次曝光前只施一枚门，三次的地址依次为 $0,10,8$。各项概率乘二减一，按空间坐标次序 $(x,z,y)$ 得到旋转矩阵的三个上三角元 $(a,b,c)=(R_{12},R_{13},R_{23})$。在恒等旋转附近取对角元正支，置 $u=\sqrt{1-a^2-b^2}$、$v=\sqrt{1-b^2-c^2}$。行正交与定向给出 $R_{22}=(uv-abc)/(1-b^2)$，故 $r^2=(3-u-v-R_{22})/4$。交换 $a,c$ 保留迹，只需逐一试哪个值是 $b$。`ARGUED / NUM` 取三个上三角元的多重集为 $\{1/100,2/100,3/100\}$，这三个指派都可实现，$r^2$ 分别约为 $0.000351563301$、$0.000351631308$、$0.000351644583$。在离散零点窗中，对 $500<\gamma\le2000$ 的 $1248$ 个正纵标，用 $r(\gamma)=(1+4\gamma^2)^{-1/2}$ 制备。令 $H$ 为三个居中概率。区间算术以 $\|H\|^2+2H_1H_2H_3$ 为对称统计量，分开全部 $778128$ 对不同半径的理想报告集。[单门三解与有限目录](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7385352756)

`MODEL / ARGUED` 先看末端旋子的虚部半径能否从六次曝光中分辨。固定 Hopf 分析轴 $i$，对送入分析器的单位旋子 $q$ 读出 $(1+\langle qi\bar q,i\rangle)/2$。两种路线拟合各自选择一个虚部轴向。按 $(-1,-1,-1)$ 起算的字典序给三元号组编号，门址为 $8\ell+r$，$\ell,r$ 分别为左、右号组。每次曝光各用一个双门词，按写出的顺序施门，正负门词依序配对。正曝光的门词为 $(1,1),(0,16),(8,10)$，负曝光的门词为 $(1,25),(0,8),(8,18)$。对单位旋子 $w+xi+yj+zk$，其中 $w>0$，依次取三对正负读数的半差，得到 $F=(wx+yz,wy+xz,wz+xy)$。同一对曝光共用的加性偏置在半差中抵消。仪器先算半差，再只存排序后的三个绝对值和半差乘积是否为负这一位。[冻结的 Hopf 读数公式](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)

取前文素数壳标定所用的两个等时旋子的虚部半径 $r=144/\sqrt{575761}$、$s=65/\sqrt{575761}$。设 $d(t)=t\sqrt{1-t^2}/\sqrt3-t^2/3$，$\Delta=d(r)-d(s)$。保留乘积符号后，共报意味着两组受扰半差可以重排，并可同时翻转偶数个坐标的符号。无误差时，这些对齐方式下的欧氏距离至少为 $\sqrt3\,\Delta$。沿两输入之间的弦积分可得此界。导数的最小特征值在同半径的负体对角线上达到，沿该方向积分恰给出 $\sqrt3\,\Delta$。

若各次曝光的独立加性误差都限于 $[-\epsilon,\epsilon]$ 且读数不截断，三对半差总共可把两组预测拉近 $2\sqrt3\,\epsilon$。负体对角线上可取共同中点，故首次共报在 $\epsilon=\Delta/2\approx0.02437077$。若每份报告只允许一对曝光受扰，这一对的两个加性误差可在 $[-\epsilon,\epsilon]$ 内分别选取，共同偏置保持固定，拉近距离至多为 $2\epsilon$，所以 $\epsilon<\sqrt3\,\Delta/2\approx0.04221141$ 时仍能分辨。取两轴同沿 $i$ 且仅首对有误差，两组半差为 $(107280/575761,0,0)$ 和 $(49140/575761,0,0)$。在 $\epsilon=29070/575761\approx0.05048970$ 时取共同中点即可共报。这个区间约束的是末端读数的首次共报误差。[门词复算与逐对误差界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386380974)

上述物理路线的门槛来自虚部半径的一个连续界。`ARGUED` 加法偏置为零时，只用前三个正向门词即可。对 $Y=(x,y,z)$、$t=\|Y\|$，排序前的居中概率是 $F(Y)=\sqrt{1-t^2}\,Y+(yz,xz,xy)$。令 $D_\pm(t)=t\sqrt{1-t^2}/\sqrt3\pm t^2/3$，上文的 $d$ 就是 $D_-$。对称导数的最小特征值至少为

$$
\frac{1-2t^2}{\sqrt{1-t^2}}-\frac{2t}{\sqrt3}=\sqrt3 D_-'(t).
$$

第一项来自径向导数，第二项来自二次项沿单位方向 $e$ 的二次型 $2Y\cdot(e_y e_z,e_x e_z,e_x e_y)$。在 $0\le t\le1/2$ 上，下界非负。给定 $0\le s<r\le1/2$，坐标置换与 $F$ 可交换，故可把排序匹配移到输入端。沿连接两个输入的弦积分，半径随弧长的变化率绝对值至多为一，因此沿弦方向的读数差至少为 $\sqrt3[D_-(r)-D_-(s)]$。换成最大坐标差后，两个负体对角输入 $Y=-t(1,1,1)/\sqrt3$ 取得精确下界 $D_-(r)-D_-(s)$。每份报告的各项可独立受绝对误差时，两份报告在这一差值的一半首次共报。写 $t=\sin u$，则 $D_-(\sin u)=\cos(2u-\pi/3)/3-1/6$。取 $u=\pi/6\pm h$、$h>0$ 足够小，两根负体对角输入的半径不同，理想报告却相同，故 $1/2$ 是锐上限。[双门锐界及其半径反例](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7385435962)

### 擦去六次曝光的极性后还剩什么？ {#ou-waist-anonymous-hopf-polarity}

`ARGUED` 若六次线性曝光在一份报告内共用一个未知加法偏置，只存六个原始数的排序，则地址和极性同时消失。居中列表由 $\{\pm F_1,\pm F_2,\pm F_3\}$ 组成，偏置平移整个列表。由于排序后关于中心成对对称，两个候选各自拟合偏置也不能缩小最大坐标差。比较归结为三个排序绝对值，且 $\|F(Y)\|_2/\sqrt3\in[D_-(t),D_+(t)]$。两区间分开时，范数差给出间隔，大半径取负体对角、小半径取正体对角即达界。若 $D_-(r)<D_+(s)$，把半径 $r$ 的轴从负体对角连续转到正坐标轴。沿这条路径，$-F(Y)$ 从半径 $s$ 球的像的内部走到外部。起点是某个 $t<s$ 的正体对角的像，终点是 $F(-r e_i)$。由弦积分所得的单射性和内点处的正定导数，越过像的边界时必有半径 $s$ 的输入给出同样的绝对值。等号时两根相反的体对角已共报。故首次共报的逐次绝对误差是 $\max\{0,D_-(r)-D_+(s)\}/2$。`NUM` 两条等时路线的阈值约为 $0.02192473$。上述两个零点窗共有 $95$ 对半径在零误差时碰撞，全为相邻高度。[极性擦除的精确间隔与目录](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7385630114)

若先求三对互补曝光的实测半差，偏置可逐对变化。同一对内共用的偏置消去，逐次误差至多 $\epsilon$ 时半差误差也至多 $\epsilon$。排序绝对值加上位 $[m_1m_2m_3<0]$，恰好保留坐标置换与偶数次变号下的等价类。若含零，可利用零坐标把匹配补成偶数次变号。该位由受扰读数计算，允许误差改变它。由于 $F$ 也与偶数次变号可交换，同一份有误差的报告意味着两组理想读数可在这些变换下匹配到 $2\epsilon$ 以内。负体对角上的中点由每对内等量反向的曝光误差实现。因此在整个 $0\le s<r\le1/2$ 上恢复锐界 $[D_-(r)-D_-(s)]/2$。少了这一个位，前面的精确碰撞仍在。[实测极性位与带零坐标的匹配](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7385630114)

## 从带符号的次序差恢复旋转 {#ou-waist-signed-order-recovery}

若用共同输入来恢复相对旋转，固定门地址 $g$。在每条路线上，把该路的输入送入两种操作次序，测量两个输出之间的平方弦距。两路的输入分别为 $x$ 与 $sx$，带符号的配对差为 $D=C_g(sx)-C_g(x)$。记相对旋子为 $s=s_0+u$，门方向为 $\alpha=\operatorname{Im}(\bar k h)$，转动后的指针为 $p$，并记 $R=\operatorname{Ad}_{\bar s}$。配对差为 $D=-2p^\mathsf{T}(R-I)\alpha$，可达半宽为 $b_g=4|u\times\alpha|$。取 $h_0=(1+i+j+k)/2$，共同输入 $1,h_0,\bar h_0$ 将地址指针转至一组正交单位基。因此三次配对差的平方和等于 $b_g^2$。[三种标定制备](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327355737)

要估计轴张量 $uu^\mathsf{T}$，按门方向的实际长度使用平方半宽 $q_g=b_g^2/16$。三个坐标轴各测一次，四个体对角方向各测两次。设另一个旋子的虚部为 $v$，置 $H=uu^\mathsf{T}-vv^\mathsf{T}$。将 $q_g(u)-q_g(v)=|\alpha|^2\operatorname{tr}H-\alpha^\mathsf{T}H\alpha$ 按这十一次观测展开，得
$$
\mathbb E(\Delta q_g)^2=\frac{\|H\|_F^2+3(\operatorname{tr}H)^2}{11}.
$$
对每单位 $\|H\|_F^2$，最小平方分离度为 $1/11$，转角相同而轴向不同的非平凡旋子可达到此值。任取分配，若轴向与对角的总权重为 $a,d$，分别用三种无迹对角差及三种坐标剪切矩阵取平均，即得这一最小值至多为 $\min(a/3,d/8)\le1/11$。等号要求 $a=3/11,d=8/11$，故十一次是达到最优值的最小等权预算；逐项读取三种输入时共需三十三个配对差。[平方半宽的最优测量分配](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327535687)

保留符号时，两个整行就决定 $R$。在前两行各读三个坐标轴，第三行由前两行的有向叉积给出。在指针限于三个坐标方向的固定实验中，五种标量设置无法分辨全部旋转。按固定指针 $p=e_j$ 给五个设置分组。已知非零门方向 $\alpha$ 时，由 $D=-2p^\mathsf T(R-I)\alpha$ 标定得到 $p\cdot\alpha-D/2=p^\mathsf T R\alpha$，所以门方向探测的是 $R$ 的第 $j$ 行。按组大小递减排列并记住原有行号，第二组至多有两个方向，第三组至多一个。让第二组对应的行垂直于本组方向，第三组对应的行垂直于第二组所选的行和本组已有的方向。两行均取单位长度，再按原有行序补成正定向标架。同时翻转所选的两行即得另一旋转，五个读数全都相同。若 $P$ 为两行的投影，两个不同旋转 $R,S$ 满足 $\|P(R-S)\|_F^2/\|R-S\|_F^2\in[1/2,1]$，因为 $(R-S)(R-S)^\mathsf T$ 是相对转轴正交补上投影的标量倍数。两端均可取到，故按 Frobenius 距离衡量，已标定两行读数的最坏反演因子为 $\sqrt2$。相应旋子仍有整体符号歧义。[有符号原生门的测量设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327640147)

## 较小互补份额的有理反演 {#ou-waist-folded-tetrahedral-shares}

[腰面投影的均值和方差](appendix-g-waist-spin-calibration.md#ou-waist-unoriented-winding)在 $h=15/16$ 时都看不见镜像。若每次只保存较小的互补份额，还能利用完整的十二项读数吗？在同一标架中固定参考线的有理单位代表 $a$ 与有理单位转轴 $n$。将 $n$ 逐一置于十二种安装 $gn$，其中 $g$ 为循环坐标置换和偶数个坐标换号。令 $c$ 为转角余弦，记 $d_g=a\cdot gn$、$B_g=c+(1-c)d_g^2$。仪器取投影份额 $y_g=B_g^2$ 和互补份额 $1-y_g$ 的较小值 $z_g$，并只保留十二个 $z_g=\min(y_g,1-y_g)$ 的多重集。

`ARGUED` 独立标定 $c=-7/8$，即 $h=(1-c)/2=15/16$，则 $B=(15d^2-7)/8$。两个不同的 $d^2$ 给出同一 $B^2$，必有 $d^2+d'^2=14/15$。非零有理平方和的 $3$ 进赋值是偶数，因为提出最小的三的偶次幂后，至少一项为单位，平方和模三为 $1$ 或 $2$。而 $14/15$ 的赋值为 $-1$。端口擦除可能引入的另一种同读要求 $B^2+B'^2=1$。若任一 $d$ 的约分分母含三，对应的 $B$ 有负赋值，平方和也有负赋值。若两者分母都不含三，则 $B\equiv B'\equiv1\pmod3$，平方和余 $2$。所以可试取 $y=z$ 或 $1-z$，从 $(7\pm8\sqrt y)/15$ 中筛出唯一可行的有理平方 $d^2\in[0,1]$。[有理折叠反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344012413)

每个排列下，允许的换号可使三项点积贡献同号，至多相差整体反号。于是两类镜像各自的最大 $d_g^2$ 由坐标幅值的最大配对和决定。若 $a,n$ 的幅值三元组各自两两不同，重排不等式给出唯一最大的排列，只在一个奇偶类中出现。若任一三元组有重复值，交换两个并列坐标会在两类间逐项配对，连重数也相同。此判据确定的是经标定的相对镜像类。固定记忆与实 Gram 秩时的算术可达性另由两组反例刻画，同一范数五轨道可以异秩，同秩也可异轨。[记忆、实 Gram 秩与范数五轨道](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

`ARGUED / NUM` 取 $n=(1,4,8)/9$，比较 $a=(2,3,6)/7$ 与 $a'=(3,2,6)/7$。原始份额的均值与方差都相同，两组最大 $d_g^2$ 分别为 $3844/3969$ 和 $3481/3969$。逐项绝对误差可任意联合变化时，排序匹配最小化最大逐项差，故首次共报半径为 $10047281/224042112$。在此半径，逐项取两份已排序列表的中点即可共报。若轴改为 $(1,2,2)/3$，两个多重集完全相同，但恒等安装分别给出 $440135/1382976$ 和 $9409/21609$，带安装标签即可区分。[未折叠份额的方差恒等式](lean:D5/S3/Geometry/UnitQuaternions/TetrahedralMirrorVariance.mirror_variance_law) · [分数与锐半径的精确计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344012413)

实际两条路线的正余弦设置 $c=534289/575761,567311/575761$ 属于另一项标定。采用首个轴向与这两种参考线得到四类有限目录，四份列表两两不同，最小排序间距为 $1225830472547200/248672288443556061$。有理反演的模三论证专用于 $c=-7/8$。相对旋子 $(180-19i)/181$ 的整次重放余弦具有奇数分母，也不会到达这一标定。[两种转角的有限目录](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344012413)

## 擦去安装标签的配对功率 {#ou-waist-shared-clock-paired-powers}

`MODEL` 沿等时腰面路线到达共同端点后，在共同标架中重放相对旋子 $(180-19i)/181$。以二转臂的有向单位指针 $a$ 为参考，一转臂在十二种原生安装中均匀抽取转轴 $gn$，得到带符号重叠 $B=c+(1-c)(a\cdot gn)^2$，其中 $c$ 是重放转角的余弦。二转基准为 $B=1$。两路按相同亚光速行进，在静态乘积时空中保持相同经过时间和固有时，到达后使用同一读出时序。每次另外独立抽取一个分布已知的时钟偏置 $U$，两个通道使用同一个 $U$。仪器保留有序功率 $P_\pm=(B\pm U)^2$，擦去安装和时钟标签。

`ARGUED` 取零角相位原点，按解析重数等概率抽取 $0<\gamma\le21.1$ 的正零点。由经典 RH，把 $U=\Re(2^{\rho-1/2})$ 写成 $\cos(\gamma\log2)$。已标定的两枚零点均给出 $U<-2/5$，故 $P_+-P_-=4BU$ 给出 $B$ 的反号和零值。开方后，令 $M=(\sqrt{P_+}+\sqrt{P_-})/2$、$d=(\sqrt{P_+}-\sqrt{P_-})/2$，便有相同的幅值多重集 $\{M,|d|\}=\{|B|,|U|\}$。在每个符号类内，将两项幅值各计一次，再从这份总质量为二的分布中扣去已知的 $|U|$ 分布，即得该类中 $|B|$ 的分布。独立抽样保证扣去的时钟律在每类相同。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [@ex-ou-first-two-ordinates-prime-certificate] · [余弦区间与配对反演](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344051767)

对任意相互独立的 $B,U\in[-1,1]$，已知 $U$ 的分布时，这一有序功率联合律对任意 $B$ 的分布可逆，当且仅当时钟律在反射下不对称。幅值池化给出任意偶测试函数的期望。对奇函数 $f,h$，用 $\operatorname{sgn}(d)=\operatorname{sgn}(BU)$ 得

$$
\begin{aligned}
\mathbb E[h(M)h(d)]&=\mathbb E[h(B)]\,\mathbb E[h(U)],\\
\mathbb E[f(M)h(d)+f(d)h(M)]&=
\mathbb E[f(B)]\,\mathbb E[h(U)]+\mathbb E[h(B)]\,\mathbb E[f(U)] .
\end{aligned}
$$

非对称时可取奇 Lipschitz 函数 $h$ 使 $\mathbb E h(U)\ne0$。先由第一式恢复 $\mathbb E h(B)$，再由第二式恢复所有奇 Lipschitz 期望。时钟律对称时，任何一对常值 $B=\pm b$ 共报。即便时钟律不对称，交换 $B$ 的符号只会交换两个功率，因此擦去通道次序也会让这对常值共报。若取消独立性，即使已知不对称的边缘时钟律，也可共报。取 $b=1/2$，在 $(B,U)=(b,b),(-b,b),(-b,-b),(b,-b)$ 上分别赋权 $(1,3,2,0)/6$ 和 $(3,1,0,2)/6$。两组都有 $\Pr(U=b)=2/3$，有序功率律也相同，但 $\Pr(B=b)$ 分别为 $1/6,5/6$。这里反演的是总体律。原始功率逐通道误差至多 $\epsilon$ 时，投影到 $[0,4]$ 后开方，所得报告在最大坐标距离下移动至多 $\sqrt\epsilon$，故两理想开方总体律的 $W_1$ 距离超过 $2\sqrt\epsilon$ 时仍可分离。[对称时钟、通道擦除与稳定性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344051767)

取 $a=(2,3,6)/7$，九次相干重放后的 $c=\Re\bigl(((180-19i)/181)^{18}\bigr)\approx-0.316648321$。轴 $n=(3,4,12)/13$ 与同轨道上的 $n'=(-4,12,-3)/13$ 只会重新排列十二项重叠，因此配对功率的总体律完全相同。在恒等安装上，两点积分别是 $90/91$ 和 $10/91$，所得带符号重叠一正一负，约为 $0.971222$ 和 $-0.300749$。这使指定安装上的符号仍有歧义。与交换前两坐标的镜像轴 $(4,3,12)/13$ 比较，`NUM` 原轴与镜像的 $\mathbb E[((P_+-P_-)/4)^3]$ 之差在 $(-0.00464,-0.00463)$，因此这两种镜像有不同的总体律。[九次重放的有理同报对](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344051767)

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
