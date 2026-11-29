# D.5.19 路径联合探针与首次赤道脉冲

## D.5.19.1 端点指针与旋子的相干控制

<a id="joint-probe-coherent-pointer-half"></a>

**[随机选择半圈](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-native-semicircle-mixture-gap)留下了指针偏差。若到终点才相干擦除路线记录，能否精确复现双直角输运？** `MODEL` 把三分量指针制备成可相干读出的三维态，固定共同端点参考系，校准各支路的时钟、相位及辅助记录。控制寄存器一次选择一条原有平滑半圈。制备和末端成功投影分别是单位向量，成功分支作用为 $K=\sum_n z_n H_n$，其中 $\sum_n|z_n|\le1$ 来自柯西不等式。

`ARGUED` 取 $w=(i+j)/\sqrt2$、$n_\pm=(i+j\pm k)/\sqrt3$。代入 $H_n=I-2nn^\mathsf T$ 得
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
按概率 $3/8,3/8,1/4$ 的平方根制备三条路线，在 $k$ 支路加负号，再投影回原控制态。由上式 $K=H_w/2$，每个指针输入的成功率都为 $1/4$。成功后，连同与指针纠缠的参考态在内，所得输运与双直角目标完全一致。

这个成功率可从两个矩阵元直接限制。令 $L(X)=X_{kk}-X_{ij}$，每个原有轴向或体对角半圈都有 $|L(H_n)|\le1$，目标则有 $L(H_w)=2$。若 $K=cH_w$，便有 $2|c|\le\sum_n|z_n|\le1$。所以在一次受控选路、一次秩一成功投影的实验中，$1/4$ 已经最优。逐次登记成功旗标仍可辨认这种制备。

<a id="joint-probe-shared-control-spin-or-pointer"></a>

**若同一组平滑路径既要供指针读取，又要允许改用自旋，[相干擦除](#joint-probe-coherent-pointer-half)还有效吗？** `MODEL` 固定书中[左不变自旋参考](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-right-joins-bisector-spin)。有向半圈的自旋输运为 $S_n=-n$，反向选择 $-n$ 使自旋矩阵变号。探针可处于指针与自旋两个可区分扇区的直和，目标在两个扇区分别为 $H_w,S_w$。两者的参考相位均已校准。

`ARGUED` 只用自旋时，对 $n_\pm=(i+j\pm k)/\sqrt3$ 等幅制备和擦除，成功自旋算子为 $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$。对任意允许半圈有 $|n\cdot w|\le\sqrt{2/3}$，因此将成功算子的自旋系数投向 $w$ 即知 $2/3$ 已是最佳成功概率。

现在要求一个控制在两个扇区都给相同的成功振幅。沿用[指针实验](#joint-probe-coherent-pointer-half)在三条无向线上的概率 $3/8,3/8,1/4$ 和第三条线的负号。每条体对角线上正、反方向的条件概率之差取 $\sqrt{2/3}$，在 $k$ 线上则各半。指针不受方向翻转影响。自旋的 $k$ 分量相消，而两体对角线给出 $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$。同一个成功操作于是为 $(H_w\oplus S_w)/2$，对任意扇区叠加成功率都是 $1/4$。指针扇区已经给出同样的上界。

<a id="joint-probe-shared-path-tensor-witness"></a>

**观察者让指针和自旋沿同一路线同时穿行，[两者任选其一的模拟](#joint-probe-shared-control-spin-or-pointer)能否保留全部联合读数？** `MODEL` 两件探针同时存在，每条受控平滑半圈对它们施行 $H_n\otimes S_n$。终点可相干比较过程振幅。一次选路后擦除地址所得算子属于这些张量积的复线性张成空间。仍取 $w=(i+j)/\sqrt2$。

`ARGUED` 对指针算子 $A$ 取矩阵元之差 $h(A)=A_{kk}-A_{ii}$。对自旋算子 $B$ 取其四元数 $j$ 系数的负值 $s(B)$，对复振幅线性延拓。用已标定的过程参考可读取线性泛函 $h\otimes s$。在一条半圈上它等于
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
对任一原有轴向，该式为零；对每条体对角线，$n_i^2=n_k^2$，也为零。任意相干权重求和都保留这个零。双直角目标 $H_w\otimes S_w$ 却给出 $1/\sqrt2$。因此使用同一个平滑路线标号输运两件探针时，没有任何非零成功振幅可精确复制整个联合输运。

若改成两件探针各用独立选路控制，[指针成功率](#joint-probe-coherent-pointer-half) $1/4$ 和[自旋成功率](#joint-probe-shared-control-spin-or-pointer) $2/3$ 给出同时成功的概率 $1/6$。两次实验的差别可以追溯到一个具体操作：两件探针是否必须同行。

<a id="joint-probe-coherent-pointer-rh-delay"></a>

**[相干半圈复现双直角指针](#joint-probe-coherent-pointer-half)时，怎样发现其中一条钟与其他支路失步？** `MODEL` 取单位球面与时间的超静态直积，光速为一。双直角路长 $3\pi/2$，以 $3/5$ 匀速在 $T=5\pi/2$ 到达，固有时为 $2\pi$。两条体对角半圈以 $4/5$ 行进，在到达前各停留 $5\pi/4$，两项计时都与折行路相同。第三条 $k$ 半圈改为以 $3/5$ 行进并停留 $5\pi/6$，同时抵达，固有时为 $13\pi/6$。故只有第三支多出 $D=\pi/6$ 的固有时。抹去其余可区分记录，让共同的零点钟在该支保留相位 $e^{i\delta}$，其中 $\delta=g\gamma D$。

`ARGUED` 成功操作变成 $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$。在两次制备中分别把指针对准 $w=(i+j)/\sqrt2$ 和 $v=(i-j)/\sqrt2$。按[归一化的配对零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)求平均，每次尝试的成功率为
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
在零增益处，两种制备都给 $1/4$。增益增大后，显式公式使成功率之差的全谱曲线在 $g=6\log2/\pi$ 遇到首个正素数折点，右导数减左导数为 $-\pi\eta\log2/(12Z\sqrt2)$。这次测量只需分别登记两种指针输入下的控制成败数。

<a id="joint-probe-rational-second-catalog-tensor"></a>

**[同行探针的联合读数](#joint-probe-shared-path-tensor-witness)区分了原有半圈。若允许同一组门从另一个有理方位实际出发，结论怎样改变？** `MODEL` 折行目标和观测坐标都固定。再给实验台一个绕 $k$ 主动旋转的门设置，余弦 $3/5$、正弦 $4/5$。连同原设置，可选的平滑赤道方向包含
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
每个分支都让两件探针沿同一条路线，并在同一已校准的末端参考系中相干擦除。

`ARGUED` 置 $a=(7,-7,35,5)/(24\sqrt2)$。分别展开 $i,j$ 平面内的四个独立三次系数，得 $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$，其中 $w=(i+j)/\sqrt2$。缩并两个指标还给出 $\sum_r a_r n_r=w$。由于 $H_n=I-2nn^\mathsf T$、$S_n=-n$，这两个恒等式合起来即有 $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$。令 $L=\sum_r|a_r|=9/(4\sqrt2)$。制备、读出均使用幅值 $\sqrt{|a_r|/L}$，各支再加 $a_r$ 的符号，则成功率为 $1/L^2=32/81$，对所有联合输入相同。

这一精确输运还能与单一路线的可达性直接比较。任意有理正交变换若把一条坐标轴或一条体对角线送到 $w$ 所在线，就须把相应整向量送到 $(\lambda,\lambda,0)$，其中 $\lambda$ 为有理数。保范性要求 $2\lambda^2=1$ 或 $3$，两者均无有理解。这里四条有理方位的振幅相加，仍足以精确给出目标的联合读数。

<a id="joint-probe-rational-joint-success-supremum"></a>

**[多加一个有理方位](#joint-probe-rational-second-catalog-tensor)之后，保留联合输运的精确性，能把成功概率推到一吗？** `MODEL` 固定面对角目标 $w=(i+j)/\sqrt2$，允许有限多个有理空间旋转实际改变门的可选方位。控制只选一路，末端只读一个相干成功端口。先选四条半圈，方向依次是 $i,j,ci+sj,-si+cj$，其中 $c,s>0$ 为有理数且 $c^2+s^2=1$。

`ARGUED` 展开四个三阶张量。将它们合成为 $w^{\otimes3}$ 的一组系数为
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
照前节合成指针与自旋的联合输运，成功率为 $L^{-2}$，其中 $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$。令有理参数 $r$ 趋于 $\sqrt2-1$，取 $c=(1-r^2)/(1+r^2),\ s=2r/(1+r^2)$，则 $L\to1$。每个设置在成功支路上都精确给出目标，逐渐趋于一的是成功率。

若某个有限设置真的成功率为一，记各支的联合酉算子为 $U_n=H_n\otimes S_n$，相干系数为 $z_n$。由 $\sum|z_n|\le1$ 及所有 $U_n$ 的希尔伯特–施密特范数相同，三角不等式的等号要求每个非零支路仅差一个相位就等于 $U_w$。简单张量相等使相应的指针反射成比例；它们的迹均为一，故反射相等并要求 $n=\pm w$。由[有理方位的保范条件](#joint-probe-rational-second-catalog-tensor)，这样的单一路线不可达。因此一是此类精确模拟成功率的上确界，任一有限有理设置的成功率都严格小于一。

<a id="joint-probe-joint-choi-one-sided"></a>

**[指针与自旋同行](#joint-probe-shared-path-tensor-witness)时，能否在一次端点测量中得到一个只在双直角目标上出现的结果？** `MODEL` 将六维联合探针与六维参考制成最大纠缠态。沿方向 $n$ 输运后，归一化过程向量为 $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$。在端点测量原有平滑半圈过程向量张成空间的正交补。所有原有平滑路线及其相干组合在这一端口的计数都为零。

`ARGUED` 设 $d=m\cdot n$。两过程向量的内积为 $d(4d^2-1)/3$，因为指针矩阵积的迹为 $4d^2-1$，自旋矩阵内积为 $2d$。为用整数方向计算，记 $V_a=\|a\|^3 v_{a/\|a\|}$。其格拉姆内积为
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
取目标方向向量 $a=i+j$，$\|V_a\|^2=8$。令 $b_\pm=i+j\pm k$。将
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
和 $V_a$ 分别与三个坐标轴及四个无向体对角代表取内积。按上述公式，各读数逐项相同：在 $i,j$ 上均为 $2/3$，在 $b_+,b_-$ 上均为 $20/3$，其余为零。故 $B$ 是正交投影，且 $\|B\|^2=4$。双直角目标在所测端口出现的概率为 $(8-4)/8=1/2$。若某个测量结果对所有平滑半圈零误报，它的正效应算子必须消去这些向量的整个张成空间，故在上述固定制备下，检出概率至多为 $1/2$。

<a id="joint-probe-uniform-address-joint-synthesis"></a>

**[四条有理方位的精确合成](#joint-probe-rational-second-catalog-tensor)需要怎样的地址资源？** `MODEL` 制备并投影回 $N=64^m$ 个地址串上的均匀态，$m\ge1$。为每个地址设置一个译码结果：选择前述四条实际半圈之一，并附 $+1$ 或 $-1$。这个读头以六十四为地址基数，具体的地址到路径映射由实验给定。设第 $j$ 条路线所得正负地址数之差为 $d_j$，成功算子为 $N^{-1}\sum_j d_j U_j$，$U_j=H_{n_j}\otimes S_{n_j}$。

`ARGUED` 四个 $U_j$ 线性独立。对指针取部分迹可以读出一次系数，因 $\operatorname{tr}H_n=1$；再从原矩阵元扣除一次项，就能读出 $n^{\otimes3}$。四条平面方向的三阶张量线性独立，可由四个不同斜率的齐次三次范德蒙德矩阵验证。故精确合成所需的净地址数只能是 $(7,-7,35,5)$ 的倍数。四个整数互素，该倍数也必须为整数。每用一个正倍数消耗至少 $54$ 个地址，所以可用最大倍数 $t=\lfloor N/54\rfloor$。所余 $N-54t$ 为偶数，分为正负相反、指向同路的地址对即可相消。由此最佳成功率为
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
一层六十四地址给 $P_1=9/32$。随着控制位数增加，$P_m$ 趋于 $32/81$；因 $54$ 含素因子三，有限的 $64^m$ 都不能让余数消失。

<a id="joint-probe-double-catalog-joint-optimum"></a>

**在[余弦 $3/5$、正弦 $4/5$ 的两组方位](#joint-probe-rational-second-catalog-tensor)中，把体对角半圈也用上，能否提高联合探针的成功率？** `MODEL` 每次控制可从两组设置的全部轴向与体对角方向中选择一条平滑半圈，让指针与自旋同行。读出一个相干成功端口，要求对每个输入都精确施行 $U_w=H_w\otimes S_w$。

`ARGUED` 写 $n=(x,y,z)$，取三次多项式
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
它是联合过程振幅上的线性读数：对指针取部分迹先得到自旋的一次系数，从联合矩阵元中消去一次项即可得到 $n^{\otimes3}$ 的各项。在 $i,j,(3i+4j)/5,(-4i+3j)/5$ 四个平面方向上，$f$ 依次为 $1,-1,1,1$；在 $k$ 上为零。取体对角线未归一化的平面坐标 $(\pm1,\pm1)$ 或其旋转像，代入三次式得到 $\pm9/2$ 或 $\pm5/2$。还原单位向量再除以 $3\sqrt3$，绝对值至多 $\sqrt3/2$。方向反转只改变符号。

因此每个可选半圈都有 $|f(n)|\le1$，折行目标却有 $f(w)=9/(4\sqrt2)$。若控制给出成功算子 $cU_w=\sum_n z_n U_n$，则 $|c| f(w)\le\sum_n|z_n|\le1$。成功概率的上界是 $32/81$，[四轴构造](#joint-probe-rational-second-catalog-tensor)已经达到。在任何达到上界的控制中，体对角半圈的参与权重都必须为零。

<a id="joint-probe-perfect-one-shot-shared-probe"></a>

**若观察者可以改变[同行探针的制备](#joint-probe-joint-choi-one-sided)，能否把双直角的检出概率从一半推到一？** `MODEL` 已知目标的有向平分点 $w=(i+j)/\sqrt2$，令 $t=(i-j)/\sqrt2$。在同一方向 $d$ 上制备一个自旋一相干态作为三分量指针，并制备一个同向的自旋二分之一态。对 $d=+k,-k,+t,-t$ 四种制备分别取权 $1/6,1/6,1/3,1/3$，用四个正交的参考标签保存其相干纯化，记整个输入为 $\Psi$。终点测量投到已知目标输出 $(U_w\otimes I)\Psi$ 的概率。

`ARGUED` 设 $a=w\cdot n$，相对自旋旋子为 $g=(-w)^\dagger(-n)=-wn=a-w\times n$。它的三维旋转 $R(g)$ 正是相对指针输运，因为 $R(-n)=-H_n$。故联合相对输运是 $R(g)\otimes g$。自旋一相干态可写成两个同向自旋二分之一态的对称积。对同向的三份自旋因子，矩阵元因而是一次因子 $a\pm i(w\times n)\cdot d$ 的三次方，正负号取决于自旋约定。把相反方向成对求和会消去虚部。设 $b=t\cdot n,\ c=k\cdot n$，目标输出与试探输出的内积化为
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
对轴向 $i,j$，有 $a^2=b^2,c=0$；对轴向 $k$ 有 $a=0$；在体对角线上，要么 $a=0$，要么 $b=0$ 且 $a^2=2c^2$。所有原有平滑半圈的内积均为零，其相干组合也为零。双直角目标的内积为一。故这项理想端点测量一次就能分辨指定目标与这些平滑路线。实验用到了已知平分方向、同行输运以及保留至读出的相干参考标签。

<a id="joint-probe-unknown-bisector-universal-port"></a>

**事先只知道实验台的三条坐标轴，不知道双直角路线是哪条面对角，[同行探针](#joint-probe-joint-choi-one-sided)一次能有多大把握识别转折？** `MODEL` 六条无向面对角线中任一条都可能是平分轴。指针与自旋一同走一次，允许携带参考系统。要求同一成功端口对每条原有平滑半圈都零误报，评价六种目标中最低的检出概率。

`ARGUED` 实验台的立方体旋转将六种目标彼此交换。把任意策略在这些转动下平均并保留设置标号，其每个目标的检出率都是原策略的平均值。还可将所得输入纯化。六维探针分解为自旋 $3/2$ 和 $1/2$ 两个扇区，它们在立方体的二重覆盖群上仍不可约且互不等价。可用特征标复核：在恒等、六个四分之一转、八个三分之一转和九个半转上，自旋 $3/2$ 的特征标绝对值为 $4,0,1,0$，自旋 $1/2$ 为 $2,\sqrt2,1,0$，两个特征标的内积为零。因此对称化的探针约化密度矩阵由一个数 $p$ 确定，即自旋 $3/2$ 扇区的权重，两个扇区内都均匀。

记 $d=m\cdot n$。比较两种归一化输运输出时，两扇区分别给出 $2d^3-d$ 和 $d$，总内积为 $G_p(d)=2p\,d^3+(1-2p)d$。令 $v_n$ 为单位方向的输出，记 $V_a=\|a\|^3 v_{a/\|a\|}$。对 $a=i+j$ 作[平滑方向的正交投影](#joint-probe-joint-choi-one-sided)，仍得 $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$：将 $G_p$ 分别代入与七条原有方向的内积便可验证。残差满足 $\|V_a-B\|^2=6p$，而 $\|V_a\|^2=8$。零误报端口须消去整个平滑输出空间，故最高检出率为 $3p/4$。取纯化的均匀自旋 $3/2$ 输入及该空间正交补的投影，同一个端口就在六条线上都达到 **$3/4$**。

## D.5.19.2 在首次赤道交点读取路点顺序

<a id="joint-probe-first-hit-pulse-reads-order"></a>

**经过 $i,j$ 和经过 $j,i$ 的两条路线具有同一个平分点。一次沿途操作能否辨认先后？** `MODEL` 两路从 $p=1$ 到 $-p$，都以 $3/5$ 走三段四分之一大圆，坐标时长为 $5\pi/2$、固有时为 $2\pi$。它们的末端指针、自旋及只读总固有时的零点钟分别一致。设置一个首次到达赤道即触发的理想脉冲，对指针沿 $p$ 的分量翻转相位，作用为 $I-2pp^\mathsf T$。在赤道的每一点，$p$ 都是单位切向量，这个操作无须先知道触发点是 $i$ 还是 $j$。

`ARGUED` 设 $u$ 为第一个接点，$P_u$ 为北极到 $u$ 的平行输运。首段使 $P_uu=-p$，故把脉冲拉回输入参考系得到 $P_u^{-1}(I-2pp^\mathsf T)P_u=I-2uu^\mathsf T$。在末端除去两路共有的已知输运 $H_w$，剩下的正是这一操作。取初态 $x=(i+k)/\sqrt2$：若先到 $i$，得到 $(-i+k)/\sqrt2$；若先到 $j$，得到 $(i+k)/\sqrt2$。两态正交，故一次理想读出便足以区分这对次序。这里新加入的可观测量来自在首次穿越点实施的脉冲。 这个脉冲在实切空间中的行列式为负一。若改用绕极方向的空间半转，算子相差一个总负号，两种末态射线仍正交。

<a id="joint-probe-first-hit-rh-order-clock"></a>

**两路总固有时完全相同，把[首次赤道脉冲](#joint-probe-first-hit-pulse-reads-order)接到零点钟上还能辨认接点的次序吗？** `MODEL` 比较先 $i$ 后 $j$ 与先 $j$ 后 $i$ 两条路。取 $\delta=g\gamma$，依[采用冻结经典 RH 的零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取带符号纵坐标，其归一特征函数为 $F_\eta$。在首次穿越赤道时，把沿极方向的指针分量乘以 $e^{i\delta}$。两路长度、行速、总固有时及末端校准均相同。输入取 $x=(i+k)/\sqrt2$，在校准输出中探测 $y=(-i+k)/\sqrt2$。

`ARGUED` 若先到 $i$，校准后的输出为 $(e^{i\delta}i+k)/\sqrt2$；若先到 $j$，输出恒为 $x$。配对谱使 $F_\eta(g)$ 为实数。对隐藏的 $\gamma$ 平均，前一条路的密度矩阵在 $x,y$ 基底上有权重 $(1+F_\eta(g))/2,(1-F_\eta(g))/2$。因此 $y$ 端口从不将先 $j$ 误报为先 $i$，在先 $i$ 时以 $[1-F_\eta(g)]/2$ 检出。这也是该输入下的最佳零误报检出率，因为任何零误报效应都须消去 $x$。若两种次序等概率并要求每次给出猜测，最优正确率为 $(3-F_\eta(g))/4$。在全谱读出的第一个正素数折点 $g=\log2$，$y$ 端口概率右导数减左导数为 $-\eta\log2/(2Z\sqrt2)$。产生差异的是脉冲作用的位置，原路径之间的总钟差为零。

<a id="joint-probe-first-hit-all-ordered-classes"></a>

**[首次穿越时的相位脉冲](#joint-probe-first-hit-pulse-reads-order)能把全部二十四种有序接点分到多细？** `MODEL` 每次首次命中时将极方向分量乘以同一个已知 $z=e^{i\delta}$。对同一条未知路线反复制备，测定完整的三维指针过程到总相位。以 $i,j$ 平面为例，记两个有向接点的坐标符号之积为 $s=\pm1$，第三轴 $k$ 固定不动。

`ARGUED` 末端算子为 $H_w[I+(z-1)uu^\mathsf T]$，其中 $u$ 是第一个接点。以 $k$ 分量归一化总相位，在 $i,j$ 平面中先走 $i$ 轴与先走 $j$ 轴分别给出
$$
-s\begin{pmatrix}0&1\\z&0\end{pmatrix},\qquad
-s\begin{pmatrix}0&z\\1&0\end{pmatrix}.
$$
唯一非零的对角元位于旁观轴，故三个坐标平面可直接分开。在每个平面上，$z\ne\pm1$ 时两处非对角元唯一决定 $s$ 和先经过哪条轴，三平面合计十二种不同过程，每种只剩接点同时反向的二重简并。若 $z=1$，每平面只剩符号积可见；若 $z=-1$，翻转符号积并交换先后会使矩阵相同。两者都只给六种过程。单独区分一对已知顺序时最鲜明的半周相位，在全目录辨认中反而重新合并了不同路线。

<a id="joint-probe-two-hit-echo-clock-sharing"></a>

**若把[零点脉冲](#joint-probe-first-hit-rh-order-clock)施加两次，一次在进入赤道时，一次在离开时，第二次会加强还是擦除次序读数？** `MODEL` 在 $u$ 首次到达赤道，在 $v$ 开始离开赤道。两个事件都对沿极方向 $p$ 的分量加相位。沿 $u$ 到 $v$ 的整段，$p$ 是同一个平行切向量。因此把两次脉冲拉回初始参考系，都作用在 $u$ 上，只需将相位相加。仍读取先 $i$ 路线的 $y$ 端口，先 $j$ 的该端口恒暗。

`ARGUED` 若共用同一 $\gamma$ 且两次增益同号，端口概率为 $[1-F_\eta(2g)]/2$；若使用相反增益，全部相位逐试次抵消。若各自独立抽取零点，无论增益是否同号，概率均为 $[1-F_\eta(g)^2]/2$。令 $\alpha$ 为共钟同号的试次份额，$\beta$ 为共钟反号的份额，剩余份额 $q=1-\alpha-\beta$ 独立抽样，便有
$$
P(g)=\frac{1-\alpha F_\eta(2g)-\beta-qF_\eta(g)^2}{2}.
$$
全谱曲线在 $g=(\log2)/2$ 处的右导数减左导数为 $-\alpha\eta\log2/(Z\sqrt2)$，因为独立项在此光滑。用此跃量定出 $\alpha$，再选一个 $F_\eta(g)^2\ne1$ 的增益，将测得的 $2P(g)-\alpha[1-F_\eta(2g)]$ 除以 $1-F_\eta(g)^2$ 就得到 $q$。从而三种份额都可辨认。这个比较需要确知是同一条先 $i$ 路线，并在两处按规定施加相位。

## D.5.19.3 从成功的端点测量辨认角平分线

<a id="joint-probe-six-bisector-rays"></a>

**[统一的赤道平分轴探测](#joint-probe-unknown-bisector-universal-port)成功后，保留下来的联合态还能告诉我们是哪条线吗？** `MODEL` 六条轴先验等概率，以 $i+j,i-j,i+k,i-k,j+k,j-k$ 为代表，除以 $\sqrt2$ 后作为单位方向。在自旋 $3/2$ 实验的成功端口，记归一化残差为 $r_1,\ldots,r_6$。探测成功率对六条线相同，故没有改变先验。

`ARGUED` 用上一节的 $G_1$ 减去平滑分量，再除以残差范数，得六个方向的格拉姆矩阵
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
逐项相乘得 $G^2=2G$，且迹为六，所以六个态张成三维空间，满足 $\sum_a|r_a\rangle\langle r_a|=2I$。取六个测量效应 $|r_a\rangle\langle r_a|/2$，每个输入正确辨向的概率都是 $1/2$。任何六结果测量的平均正确率至多为各效应迹之和除以六，即 $3/6$。这就给出成功读出后的最佳正确率。把检出和辨向合并计数，每次尝试既确认转折、又正确猜中目标线的概率为 $3/8$；各接点的先后次序仍由同一条线共享。

<a id="joint-probe-k-successful-bisector-memories"></a>

**若[同一面对角平分轴](#joint-probe-six-bisector-rays)在 $k$ 次独立成功的探测中保持固定，记忆可怎样合读？** `MODEL` 六条线先验等概率，每次成功后保留一份纯态 $r_a$。令 $t=2^{-k}$。联合记忆 $r_a^{\otimes k}$ 的格拉姆矩阵 $G_k$ 是单份矩阵的逐项 $k$ 次方。

`ARGUED` 当 $k$ 为奇数，非对角的符号保留，$G_k$ 的特征值为 $1+2t,1-2t$，各重三。当 $k$ 为偶数，只剩三对相互正交的方向，其他非对角项都为 $t$。由三个二点组的邻接矩阵得特征值 $1+4t,1-2t,1$，重数分别为一、二、三。以 $X$ 表示由六个输入列向量组成的矩阵。平方根测量的列为 $XG_k^{-1/2}$，逆在支撑上取。对称性使 $\sqrt{G_k}$ 的对角元同为 $h=\operatorname{tr}\sqrt{G_k}/6$，故猜中概率为 $h^2$。上界也相同：在输入支撑上取对偶算子 $Y=h\sqrt{XX^\dagger}/6$，每个输入 $x$ 都有 $\langle x|Y^{-1}|x\rangle=6$，从而 $Y\ge |x\rangle\langle x|/6$；其迹为 $h^2$。

若要求给出的线标号永远正确并允许报告“不确定”，可在立方体旋转下平均实验，使每条线的确定率相同。以概率 $s$ 输出六个正交标号，失败支路的格拉姆矩阵必须为 $G_k-sI\ge0$；反过来，任何这样的半正定余量都给出一个等距实现。因此最佳确定率为 $1-2^{1-k}$。一份成功记录只允许猜测，两份成功记录已有一半概率无误认出方向。这些是条件概率。若从头独立尝试 $k$ 次，则全部 $k$ 个转折探测端口都成功的概率还要计入 $(3/4)^k$。

<a id="joint-probe-one-traversal-unambiguous-label-obstruction"></a>

**在一次联合输运后，能否偶尔报出一条具体平分轴，且对所有其他平分轴与所有平滑路线都绝无误报？** `MODEL` 未知路线在[六条面对角线](#joint-probe-six-bisector-rays)和原有平滑半圈之间取值。允许任意输入、参考系统与端点测量。每次只让指针和自旋同行一次。

`ARGUED` 先用完整六维最大纠缠输入把过程算子写为向量。这种向量化是单射。对每条面对角减去它在平滑空间上的投影，所得归一化残差的格拉姆矩阵仍为[六线矩阵](#joint-probe-six-bisector-rays)：把 $G_p(d)$ 中的 $p$ 取为 $2/3$，残差内积按同一因子缩放。故残差满足 $\sum_b |r_b\rangle\langle r_b|=2I$。将此式作用在 $r_a$ 并扣去自身一项，得 $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$。于是每个目标**过程算子**都在其余五个目标与平滑过程的线性张成空间内。这个线性关系对任意输入与参考仍成立。某个端点效应若对其余所有过程都零误报，也必消去所要标记的目标。

当同一路线可走两次，[双份成功记忆](#joint-probe-k-successful-bisector-memories)给出一种具体办法。每次转折检测以 $3/4$ 成功，两次都成功后，六个方向以 $1/2$ 的条件概率无误标出。因此对任一目标，每对尝试能以 $9/32$ 的概率报出正确平分轴，对平滑路线和其他方向均无误报。

## D.5.19.4 最优脉冲与两次行程的精确顺序读数 {#joint-first-optimal-readout}

<a id="joint-probe-first-hit-quarter-phase-catalogue"></a>

**在[十二类有序路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-first-hit-all-ordered-classes)之间辨认，一次穿越时给指针加多少相位最好？** `MODEL` 十二类先验相等。把指针与三维参考制成最大纠缠态，首次到达赤道时加 $z=e^{i\delta}$。输出中的三个坐标平面有互不相交的矩阵元支撑，可以准确读出平面。每个平面的四个归一化过程向量可写为 $(1,-s,-sz)/\sqrt3$ 和 $(1,-sz,-s)/\sqrt3$，其中 $s=\pm1$。

`ARGUED` 置 $c=\cos\delta$。任意两种不同制备的内积绝对值只可能是 $1/3,|1+2c|/3,|1-2c|/3$。选 $c=0$ 使最大重叠最小，此时每对同平面过程态的迹距离为 $2\sqrt2/3$。四个态的框架算子，也就是四个秩一态投影之和，其三个本征值为 $4/3,4(1+c)/3,4(1-c)/3$。交换两个非对角坐标、或同时翻转它们的符号，都会置换输入。因此[对称平方根测量](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-k-successful-bisector-memories)达到最佳猜测概率
$$
P(\delta)=\frac{\bigl(1+\sqrt{1+c}+\sqrt{1-c}\bigr)^2}{12}.
$$
四分之一周相位 $z=\pm i$ 给出 $P=3/4$。每个平面的四个过程态在三维子空间内形成等角紧框架。同一个赤道切口用不同相位照明，读出的次序信息会随之改变。 在 $z=1$ 或 $z=-1$ 时，十二个等概率路线标号只对应六个不同的过程，式中的正确率也计入同一过程代表两个标号所带来的歧义。

<a id="joint-probe-all-inputs-first-hit-bound"></a>

**[四分之一周脉冲](#joint-probe-first-hit-quarter-phase-catalogue)配合最大纠缠输入时正确率为 $3/4$。改用任意参考系统，一次穿越能否做得更好？** `MODEL` 仍以首次赤道相遇为唯一触发点，对沿极点方向的分量施加一个预设相位。十二种路线类等概率，观察者须猜出一个完整的类标号。允许事先制备任意指针与参考的联合态。

`ARGUED` 即使额外告诉观察者目标属于哪个坐标平面，这个平面的四个完整过程矩阵也都在同一个三维算子空间内：一个基元是旁观轴的对角项，另外两个是平面内的正向与反向矩阵元。把四个矩阵作用在任意一个纯化输入上，只能产生至多三维的输出线性空间。四个标签的平均正确率至多为四个测量效应在该空间上的迹之和除以四，即至多 $3/4$。辅助系统的维数不会改变这个上界。[已构造的读头](#joint-probe-first-hit-quarter-phase-catalogue)在每个类别上都达到 $3/4$，也就同时解决了最佳平均与最佳最坏情形的辨认问题。接点共同反向的两条轨迹仍共享一个过程标签。

<a id="joint-probe-two-traversals-exact-order-class"></a>

**若允许同一条未知路线独立走两遍，能否突破[单次辨认的 $3/4$ 上界](#joint-probe-all-inputs-first-hit-bound)，把十二类全部精确认出？** `MODEL` 各让一根三维指针在首次到赤道时受控相移，第一遍用 $+i$，第二遍用 $-i$。为避免与坐标轴混淆，这里的 $i$ 表示复数虚单位。联合输入与参考制备为 $\sum_{a,b}\sqrt{W_{ab}}\,|a,b\rangle|a,b\rangle_R$，其中 $a,b$ 遍历三条坐标轴。每个对角权重 $W_{aa}=1/12$，六个非对角权重均为 $1/8$，总和为一。保持参考直到末端合读。

`ARGUED` 固定一个坐标平面，给两条平面轴赋值 $e=1,-1$，给旁观轴赋值零。对照[两种次序的矩阵](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-first-hit-all-ordered-classes)，四个类别相对于同平面一个基准类的输入相位可依次写成 $\mathrm i^{m e(a)}$，其中 $m=0,1,2,3$。第二遍脉冲共轭，两遍合起来的相位为 $\mathrm i^{m(e(a)-e(b))}$。差值模四均匀分布：三个对角格合计给余数零以 $1/4$，两条平面轴之间的两个有序格合计给余数二以 $1/4$，另外四格将余数一与三各分到 $1/4$。四个特征标的正交性使同平面的四个联合输出两两正交。

若两类的坐标平面不同，它们执行不同的轴交换，在每个同名输入基向量上的输出标签都不相同；保留参考便使两类联合态也正交。因此在承诺两次使用同一未知类别、相位和参考均已校准的实验中，一次末端投影测量能精确读出十二类。两接点同时反向仍代表同一类。

## D.5.19.5 零点钟误差、相关探针与拒收信号 {#joint-first-zero-clock-and-rejection}

<a id="joint-probe-two-quarter-pulse-rh-noise"></a>

**在[两遍精确读出](#joint-probe-two-traversals-exact-order-class)中，两次脉冲若受同一个零点钟扰动，会把目标错认成什么？** `MODEL` 保持理想的权重与末端投影，改用一对共轭脉冲 $\mathrm i e^{i\delta}$ 与 $-\mathrm i e^{-i\delta}$，$\delta=g\gamma$。以[全谱泊松权](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取一个带符号零点。相位不改变各平面的支撑，平面间始终无串扰。

`ARGUED` 以先过 $i$ 轴为例。把九个输入格按 $e(a)-e(b)$ 模四分组，各组带噪振幅之和为
$$
\frac14,\qquad \frac{1+e^{i\delta}}8,\qquad \frac{\cos\delta}4,\qquad \frac{1+e^{-i\delta}}8 .
$$
同平面四个读出振幅是这四项的离散傅里叶变换。距离原标号两个位置的项逐次为零，因为偶数组与奇数组的和相等。正负零点配对使另外两个邻类等概率。记 $F_1=F_\eta(g),F_2=F_\eta(2g)$，则每次尝试的四类标号与拒收端口齐为
$$
P_{\rm 正确}=(3+4F_1+F_2)/8,\quad
P_{\rm 两个邻类各自}=(1-F_1)/8,\quad
P_{\rm 对类}=0,\quad P_{\rm 拒收}=(3-2F_1-F_2)/8 .
$$
这些概率总和为一。正确与拒收概率的首个正素数折点均在 $g=(\log2)/2$，导数跃量分别为 $+\eta\log2/(4Z\sqrt2)$ 与其相反数。邻类概率的第一个正折点则在 $\log2$。这些增益位置来自全谱显式公式；有限零点表只能给出平滑读数。

<a id="joint-probe-two-cut-required-input-correlations"></a>

**[两遍精确辨向](#joint-probe-two-traversals-exact-order-class)使用了相关的输入权重。这种相关性是否为实验所必需？** `MODEL` 保持首次赤道相遇的两次共轭四分之一周脉冲，使用一般的并行输入。将它与参考一起纯化，记两根指针在坐标基底上的联合概率为 $W_{ab}$。要对十二类无误判读，同一平面的四个联合输出必须正交。

`ARGUED` 这一平面的相对过程在输入基底上是对角的，故正交条件只约束 $W$。四个特征标内积为零，等价于 $e(a)-e(b)$ 在模四意义下均匀。对平面轴 $i,j$ 与旁观轴 $k$，余数零给 $\sum_aW_{aa}=1/4$，余数二给 $W_{ij}+W_{ji}=1/4$，余数一给 $W_{ik}+W_{kj}=1/4$。三个平面都须满足这些等式。若令 $D_{ab}=W_{ab}-1/8$（$a\ne b$），前两类条件给出 $D_{ab}=-D_{ba}$。其余等式要求 $D_{ik}=D_{jk}$、$D_{ij}=-D_{jk}$ 及 $D_{ij}=D_{ik}$，所以所有非对角格都恰为 $1/8$。三个对角格只须非负且合计 $1/4$；为每个输入对保留正交参考标签时，这些权重也足够。

若两遍独立制备，则 $W_{ab}=p_aq_b$。每个非对角格相等且为正，迫使两个边缘都均匀，格权重变为 $1/9$，与所需的 $1/8$ 矛盾。这给出此并行读法所需的跨遍关联约束。

<a id="joint-probe-neighbor-rejection-region"></a>

**在[两次共轭脉冲](#joint-probe-two-quarter-pulse-rh-noise)的实验中，只测一个增益就能核对哪些噪声模型？** `MODEL` 容许任意对称校准相位 $\delta$。记 $N$ 为两个邻类的总概率，$R$ 为拒收概率，另置 $X=1-\cos\delta\in[0,2]$。由端口公式，
$$
\mathbb E X=4N,\qquad \mathbb E X^2=4(3N-R).
$$

`ARGUED` 由 $(\mathbb EX)^2\le\mathbb EX^2\le2\mathbb EX$ 得全部可行读数落在
$$
0\le N\le\tfrac12,\qquad N\le R\le3N-4N^2 .
$$
每个边界都可实现。下界令相位只取零和 $\pi$，取 $\pi$ 的概率为 $2N$。上界令余弦固定为 $1-4N$，相位对称取相反两值。以同一个 $N$ 混合这两个分布可填满上下界之间的每一点。故端口直接读出余弦亏量的方差 $4(3N-R-4N^2)$，而同一对内部概率允许多个不同的相位分布。配对零点钟在每个增益都须满足这项可行性检验。

<a id="joint-probe-controlled-spin-lifts-common-reversal"></a>

**[两遍指针测量](#joint-probe-two-traversals-exact-order-class)已经识别十二类，如何进一步辨认两个接点同时反向的两条路线？** `MODEL` 共同反向保持脉冲指针输运，却使有向平分点从 $w$ 变为 $-w$。在固定的自旋参考系里，两条路的自旋算子 $S_w=-w$ 和 $S_{-w}=-S_w$ 相差一个总负号。若只调用端点的量子通道，任意固定次数的调用与辅助系统都给出相同统计，因为通道对算子总相位不敏感。

`ARGUED` 在第一遍加一个校准过的自旋旁路。控制为零时自旋经单位参考支路，为一时自旋随未知路线输运；两种情况下指针都照常走指定路线并接受脉冲。将控制制备成等幅叠加并对齐支路时钟与所有附带记录。对于任意自旋输入 $\psi$，末端多保留的态为 $(|0\rangle\psi+|1\rangle S_w\psi)/\sqrt2$，与两遍指针读数可分别保存。解出十二类后，在其中选定一个约定方向 $w_0$，在控制为一的支路施以 $S_{w_0}^\dagger$。若路线采用该方向，控制读为正叠加；若路线共同反向，则读为负叠加。两者正交，故同样两遍即可在此参考设置下分出二十四条有向路线。若旁路另有未知固定相位，改动该相位 $\pi$ 和共同反向会给出同一记录，因而校准属于这项结论的条件。

<a id="joint-probe-only-rejection-recovers-zero-clock"></a>

**[两遍读头](#joint-probe-two-quarter-pulse-rh-noise)若只登记“拒收”，还能查出零点钟的谱吗？** `MODEL` 各增益沿用相同的对称相位频率分布。记 $D(g)=1-F(g)$。拒收概率 $R(g)=[2D(g)+D(2g)]/8$ 对十二个真实路线标号相同，不需要登记哪一个邻类被误报。

`ARGUED` 解出 $D(g)=4R(g)-D(2g)/2$ 并迭代，得
$$
D(g)=4\sum_{j=0}^{m-1}(-1/2)^j R(2^jg)+(-1/2)^m D(2^m g).
$$
最后一项绝对值至多 $2^{1-m}$。若每个拒收率测得的绝对误差至多 $\epsilon$，略去末项所得估计误差不超过 $8(1-2^{-m})\epsilon+2^{1-m}$，所需增益最高为 $2^{m-1}g$。精确知道所有正增益的拒收概率，便可还原 $F$；对称概率分布由其特征函数唯一确定。

对书中[全谱泊松零点钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，取整数 $n\ge2$。在 $g=\log n$ 处，基频与倍频分别读取 $n$ 与 $n^2$。拒收曲线右导数减左导数为 $-\eta[\Lambda(n)/\sqrt n+\Lambda(n^2)/n]/(4Z)$。两项均可由同一个算术函数核对；若 $n$ 不是素数幂，此处导数连续。

## D.5.19.6 稀有误差中的拒绝份额与增长的零点表 {#joint-first-zero-cutoff-rejection}

<a id="joint-probe-rejected-fraction-small-gain"></a>

**[双遍端点读头](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-two-quarter-pulse-rh-noise)在小增益下很少出错。只看出错的尝试，全谱零点钟和有限零点表给出的拒收比例相同吗？** `MODEL` 令 $N$ 为报出任一邻类的概率，$R$ 为拒收概率，记 $D(g)=1-F(g)$。由四个读出口的概率有 $N=D(g)/4$ 和 $R=[2D(g)+D(2g)]/8$。在 $D(g)>0$ 时，出错样本中被拒收的份额为
$$
\frac{R}{R+N}=\frac{2+r}{4+r},\qquad r=\frac{D(2g)}{D(g)} .
$$

`ARGUED` 对任何对称的相位抽样，$1-\cos(2x)=2(1-\cos x)(1+\cos x)$ 给出 $0\le r<4$。严格上界来自 $D(g)>0$：在有正贡献的样本上 $\cos x<1$。对于固定的有限零点表，二阶矩 $V>0$，故 $D(g)=Vg^2/2+O(g^4)$，增益趋零时拒收份额趋于 $3/4$。对于完整泊松配对谱，小增益尖点给出 $D(g)\sim c_\eta |g|\log(1/|g|)$，故 $r\to2$，同一拒收份额趋于 $2/3$。两类钟的总错误率都趋于零，但从错误样本内部仍可读出截断与全谱的差别。

<a id="joint-probe-moving-zero-cutoff-crossover"></a>

**[有限表和全谱的拒收比例](#joint-probe-rejected-fraction-small-gain)之间，若逐步增高零点表，能否得到一个可计算的过渡？** `MODEL` 正负纵坐标保留到高度 $H$ 并以总质量 $Z_H$ 归一化，固定泊松宽度 $\eta>0$。令 $g\downarrow0$，同时 $gH\to a$，其中 $0<a<\infty$。比较 $g$ 与 $2g$ 时使用同一张表。定义
$$
J(a)=\int_0^a\frac{1-\cos u}{u^2}\,du .
$$

`ARGUED` 配对后，$D_H(g)=1-F_{\eta,H}(g)$ 为 $2\eta/Z_H$ 乘上正纵坐标的和 $\sum_{\gamma\le H}(1-\cos(g\gamma))/(\eta^2+\gamma^2)$。黎曼–冯·曼戈尔特计数的主项是 $T\log T/(2\pi)$。把 $u=g\gamma$ 限在 $[\epsilon,a]$ 内，缩放后的计数测度 $g\,dN(u/g)/\log(1/g)$ 弱趋于 $du/(2\pi)$。靠近原点的剩余项由 $1-\cos(g\gamma)\le g^2\gamma^2/2$ 控制，对 $g\log(1/g)$ 归一后其上极限为 $O(\epsilon)$。先令 $g$ 趋零，再令 $\epsilon$ 趋零，并用 $Z_H\to Z$，得
$$
\frac{D_H(g)}{g\log(1/g)}\ \longrightarrow\ \frac{\eta}{\pi Z}J(a),\qquad
\frac{D_H(2g)}{D_H(g)}\ \longrightarrow\ r(a)=\frac{2J(2a)}{J(a)} .
$$
于是错读中被拒收的份额趋于 $(2+r(a))/(4+r(a))$。当 $a\downarrow0$，有 $J(a)\sim a/2$，份额趋于 $3/4$；当 $a\to\infty$，因 $J(\infty)=\pi/2$，份额趋于 $2/3$。每个有限 $a>0$ 都给出严格介于两者之间的份额。

## 子午线相位与正交路径的观测 {#probes-meridian-and-orthogonal-observations}

<a id="joint-probe-arc-klein-prime-endpoint-history-multiplicity"></a>

**每条指令历程等权时，同一投影端点收到多少条路径？** `MODEL` 沿用[素转子与喉口的子午线实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree)。固定 $S$ 个旋转 $A$、$M\ge1$ 个喉口 $J$，从 $1$ 出发，让每个不同的排列等概率发生。这个抽样约定可以在实验中指定。以 $JA=A^{-1}J$ 把终点写成 $A^eJ^{M\bmod2}(1)$。不同 $e$ 给出不同投影射线，坐标平方窗只读出 $|e|$。

`ARGUED` 按从右向左作用的算子写出排列。$M$ 个喉口把旋转分进 $M+1$ 个空档。把各个 $J$ 移向右端时，从左端数起，旋转的指数符号依次为正、负、正、负。正号空档有 $p=1+\lfloor M/2\rfloor$ 个，负号空档有 $q=\lceil M/2\rceil$ 个。若有 $k$ 个旋转落在负号空档，则 $e=S-2k$。分别向两组有编号的空档分配旋转，每档允许取零，这给出终点的历程条数
$$
N_{S-2k}=\binom{S-k+p-1}{p-1}\binom{k+q-1}{q-1},\qquad 0\le k\le S.
$$
总数为 $\binom{S+M}{M}$。所有空档在均匀排列下对称，故每档平均有 $S/(M+1)$ 个旋转，有向指数的均值为 $(p-q)S/(M+1)$。

第一层 $(7,1)$ 的每条端点射线恰有一条历程。第二层 $(55,8)$ 的有向指数均值已增至 $55/9$。单看最外一对，$N_{55}/N_{-55}=\binom{59}{4}/\binom{58}{3}=59/4$。对 $e>0$，平方窗口给 $|e|$ 的概率为 $(N_e+N_{-e})/\binom{S+M}{M}$，若出现 $e=0$ 则只计一次。要分别估计两侧的频率，可逐次记录抽到的指令序列，在每条序列的独立复现上估计坐标平方与对角投影概率，用预先校准的读数对辨认端点，再对序列计数。若丢弃序列标记而只汇总一个对角端口，只会得到各端点投影概率的加权平均。这里数的是门的抽象排列。若要据此计算物理干涉，还须为每条历程指定复振幅及相对相位。

<a id="joint-probe-arc-klein-prime-zero-pair-quadrature"></a>

**把同一素数钟读在一对共轭零点上，还能读出喉口次序的方向偏差吗？** `MODEL` 在[子午线门实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree)中均匀抽取含 $S\ge1$ 个旋转、$M\ge1$ 个喉口的排列，用 $p_e$ 表示端点有向指数 $e$ 的概率。给每个有记录的排列赋予单位相位 $\exp(iet)$，读其平均 $F(t)=\sum_e p_e\exp(iet)$。这是对已标记历程的相位平均。令 $C(t)=\operatorname{Re}F(t)$。

`ARGUED` 奇数个喉口给出相同数目的正、负空档，互换两组便有 $p_e=p_{-e}$。若 $M=2h$，则 $h+1$ 个正空档对应 $h$ 个负空档。令 $e=S-2k>0$。分别向两组空档分配旋转，得到 $p_e/p_{-e}=(S-k+h)/(k+h)$，从而
$$
p_e-p_{-e}=\frac{e}{S+M}(p_e+p_{-e}),\qquad
\operatorname{Im}F(t)=-\frac{C'(t)}{S+M}.
$$
第二式由有限余弦和逐项求导得到。它给出一次校验：按上述均匀协议制备时，扫描余弦读数所得的斜率预测同一刻度处的正弦读数。

选定素数 $\ell$，由书中采用的[经典 RH 冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点写为 $\rho=1/2+i\gamma$。以归一化素数因子 $\ell^{\rho-1/2}$ 作刻度，即 $t=\gamma\log\ell$。共轭零点给 $-t$。在这一对上等权平均恰得 $[F(t)+F(-t)]/2=C(t)$，有向正弦读数消去，即使原门序列具有偏差也如此。分别保留带正负标记的两次读数，可在实测 $\sin$ 分量非零处检验偏差。每对零点的计算都不需要取无限和。

<a id="joint-probe-arc-klein-three-history-phase-port"></a>

**三条历程时长相等，某个端点的探测概率能否降到零？** `MODEL` 在[素转子与喉口的子午线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree)上取一次旋转 $A$ 与两次喉口 $J$。每条指令占一个实验室节拍。三个算子乘积 $AJJ,JAJ,JJA$ 均从 $1$ 出发，从右往左作用。借助 $J^2=1$ 与 $JAJ=A^{-1}$，三条历程按序到达指数 $+1,-1,+1$。另设一个寄存器，以两个正交标签记录指数。这项记录可由已知指令字计算。子午线上的两条实际射线可以有非零重叠。

把三个已知门字编码成正交基态 $|1\rangle,|2\rangle,|3\rangle$。等幅制备历程后，用可逆查表将各自的指数写入标签寄存器，并将临时记录复原到同一个状态。这样只需实现有限的标签运算。校准三条支路的固定相位后，以旋钮制备联合态

$$
|\Psi_\phi\rangle=(|1,+\rangle+e^{i\phi}|2,-\rangle+e^{2i\phi}|3,+\rangle)/\sqrt3 .
$$

在历程寄存器上只读出等幅端口 $|u\rangle=(|1\rangle+|2\rangle+|3\rangle)/\sqrt3$，并读出指数标签。`ARGUED` 投影后的两个振幅为 $(1+e^{2i\phi})/3$、$e^{i\phi}/3$。端口与标签的联合概率为

$$
P(u,+)=\tfrac49\cos^2\phi,\qquad P(u,-)=\tfrac19 .
$$

调至 $\phi=\pi/2$，原有两条历程抵达的正号标签在这个端口完全变暗。若预先对历程寄存器作完全消相干，同两个联合概率为 $2/9,1/9$，且与旋钮无关。两套制备编码相同的三拍指令字及其端点重数，制备和探测所花的时间另计。区分两套制备的实验读数来自相位扫描及指定的合束端口。

<a id="joint-probe-klein-two-primes-detect-every-nonreal-zero"></a>

**固定两只素数钟，能否保证每对非实零点都有一只有方向读数？** `MODEL` 在[子午线门实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-word-growth-and-octree)中等概率选取 $AJJ,JAJ,JJA$。只含一旋转、一喉口时，两种排列的指数一正一负。这里用三个指令，已能得到有向偏差。从 $1$ 出发，其有向端点指数依次为 $+1,-1,+1$。对记录下来的指数 $e$，素数钟 $\ell$ 取相位 $\exp(ie\gamma\log\ell)$。这里 $\gamma>0$ 是非平凡零点的纵坐标。[书中采用的经典 RH 冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)使 $\ell^{\rho-1/2}$ 本身成为单位相位。

`ARGUED` 等权相位平均为 $F(t)=\cos t+i\sin(t)/3$，其中 $t=\gamma\log\ell$。若 $\ell=2,3$ 两只钟的虚部同时为零，就会有正整数 $m,n$ 满足 $\gamma\log 2=m\pi$、$\gamma\log 3=n\pi$。消去 $\gamma$ 得 $2^n=3^m$，与唯一素因数分解矛盾。因此对于每个正纵坐标，至少有一只钟的虚部非零。保留其正、负纵坐标标签，两次读数的虚部相反；将两次钟读数等权平均，则 $[F(t)+F(-t)]/2=\cos t$。

非共振证明只用了有向权重和实数 $\gamma>0$。在 $\gamma=0$ 处两只钟的虚部都为零。在指定紧窗 $0<a\le\gamma\le b<\infty$ 上，两只钟虚部绝对值的最大值是连续正函数，故有依赖窗口的正下界。在实际零点上也能量化两只钟同时接近实轴的频率。取 $0<\epsilon<1/3$，对 $0<\gamma\le T$ 按重数计数。对非零整数对 $(r,s)$，唯一分解给出 $\lambda=r\log2+s\log3\ne0$。在 $x=\exp|\lambda|$ 处使用[附录 C.1 的 Landau 公式](appendix-c.md)，并用临界线位置归一化，每个这样的相位和均为 $O_\lambda(T)$。除以 $N(T)\sim T\log T/(2\pi)$ 后极限为零。由 Weyl 判据，两相位在二维环面上等分布。单个均匀相位满足 $|\sin t|\le3\epsilon$ 的份额为 $2\arcsin(3\epsilon)/\pi$，边界为零测集。两只钟虚部的绝对值同时至多为 $\epsilon$ 的极限份额因而为 $[2\arcsin(3\epsilon)/\pi]^2$。每个正阈值都有正份额，所以存在无界的实际零点纵坐标序列，使两只钟虚部绝对值的最大值趋于零。

<a id="joint-probe-arc-orthogonal-area-uniform-detour"></a>

**中间点的方位完全未知时，一个固定面积读数能辨出一次正交和两次正交吗？** `MODEL` 沿用[两条时钟匹配的正交弧路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching)。在半径 $R$ 的圆 $3$ 维球面上取单位正交方向 $p,q$。直达路线由 $Rp$ 到 $Rq$；绕行路线经 $Rm$，其中 $m$ 是 $\operatorname{span}(p,q)^\perp$ 内任意单位向量。各段取短大圆弧，允许停等。选一个单位二形式 $B$，用欧氏外积空间的内积记录

$$
I_B(\Gamma)=\frac12\int_\Gamma\langle B,x\wedge dx\rangle .
$$

若 $B$ 是一个有向平面的单位面积形式，读数就是该平面投影中的有向面积积分。两条开路取同一原点和同一对端点，故其读数之差与原点无关。停等和保向重参数化都保留读数。

`ARGUED` 对任意正交单位向量 $u,v$，按 $x=R(u\cos\theta+v\sin\theta)$ 从 $0$ 到 $\pi/2$ 积分，得到 $\tfrac12\int x\wedge dx=(\pi R^2/4)u\wedge v$。对绕行相加，再作直达减绕行，结果为

$$
\Delta_B(m)=\frac{\pi R^2}{4}\langle B,p\wedge q-(p-q)\wedge m\rangle .
$$

选 $B=p\wedge q$ 就得到对所有 $m$ 都相同的差 $\pi R^2/4$。这个设置还最大化最坏情形的绝对差。实际上，令 $a=\langle B,p\wedge q\rangle$，用 $b\in\operatorname{span}(p,q)^\perp$ 表示线性函数 $m\mapsto\langle B,(p-q)\wedge m\rangle$。因为 $m$ 走遍一圈，该函数的值域是 $[-\|b\|,\|b\|]$。归一化后的最小绝对差为 $\max(0,|a|-\|b\|)\le1$，等号仅在 $B=\pm p\wedge q$ 取得。因此选端点平面时，两种路线各有绝对误差至多 $\epsilon$ 的单次读数，在 $\epsilon<\pi R^2/8$ 时一定可分；等号处两误差区间刚好相交。该读数需要记录沿途的投影，给按端点和钟读数配对的路线增加了一项可检验的路径数据。

<a id="joint-probe-prime-two-offsets-gate-hand-zero-sign"></a>

**把门方向反过来，与把零点换成共轭零点，可以用同一组观测分辨吗？** `MODEL` 在[子午线门序列的相位平均](#joint-probe-arc-klein-prime-zero-pair-quadrature)中，等概率选取 $AJJ,JAJ,JJA$，端点指数为 $+1,-1,+1$。把三者的指数同时反号作为另一种门制备，记两种制备的标签为 $\alpha=\pm1$。选取已标定的正零点纵坐标 $\gamma>0$ 和素数 $\ell$，置 $t=\gamma\log\ell$，用 $\sigma=\pm1$ 标记这对共轭零点。观察者在指数为 $e$ 的每条历程上施加相位因子 $\exp(ie\delta)$。两次设置 $\delta=0,\pi/2$，各自记录平均相位的实部和虚部。带符号的偏移取决于各条历程的指数。

`ARGUED` 写 $b=1/3$。在设置 $\delta$，令 $u=\sigma t+\delta$，对反号制备后的三个指数 $(\alpha,-\alpha,\alpha)$ 求平均，得 $(2e^{i\alpha u}+e^{-i\alpha u})/3$。两次复读数按顺序为

$$
Y_{\alpha,\sigma}=(\cos t+i\alpha b\sigma\sin t,\;-\sigma\sin t+i\alpha b\cos t).
$$

在 $\mathbb C^2$ 取欧氏距离。只翻转 $\alpha$、只翻转 $\sigma$、两者都翻转时，两读数向量距离的一半依次为

$$
b,\qquad \sqrt{1+b^2}\,|\sin t|,\qquad \sqrt{\sin^2 t+b^2\cos^2 t}.
$$

第三项至少为 $b$。因此总误差以欧氏范数计时，四个标签组合的最小半间距为 $\min(1,\sqrt{10}|\sin t|)/3$。误差球半径严格小于这个数时可恢复两个标签；达到该数时最近一对的中点可由任一方产生。即使零点标签未知，单独辨认门方向仍有恒定的 $1/3$ 半间距。若 $\sin t=0$，同一门制备的两个零点标签给出完全相同的读数。在这个共振刻度，欧氏误差严格小于 $1/3$ 时仍能辨认门方向。

## 面积、时钟与正交轨道的采样 {#joint-probe-area-clock-and-orthogonal-sampling}

<a id="joint-probe-arc-area-midpoint-tolerance"></a>

**折线路线的转接点只近似正交时，端点平面的面积判别能容忍多大偏差？** `MODEL` 在[端点平面的有向面积实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-area-uniform-detour)中，$p,q$ 是正交单位向量，绕行的转接方向改为一般单位向量 $m$。约束 $|\langle p,m\rangle|,|\langle q,m\rangle|\le d$，并保持两段都是短大圆弧。误差参数 $d$ 以点积计。直达读数减绕行读数等于投影闭路 $Rp\to Rq\to Rm\to Rp$ 的有向面积。

`ARGUED` 若 $m$ 在端点平面以外，三点在 $\operatorname{span}(p,q,m)$ 的圆球面上围成一个具有内点的球面三角形。取 $h$ 为 $m$ 的垂直于端点平面的单位分量方向。把三维空间定向为 $(p,q,h)$，于是 $\langle m,h\rangle>0$。三条短弧围出的凸三角形由 $p,q,m$ 的非负线性组合归一化得到。边界顺序 $p,q,m$ 给出球面的外向定向，因为 $\det(p,q,m)>0$。三角形内点的外法向 $n=x/R$ 均满足 $\langle n,h\rangle>0$。由 Stokes 公式，闭路的有向投影面积等于三角形上的积分 $\int\langle n,h\rangle\,dA$，严格为正。

若 $0\le d<1/\sqrt2$，则 $|\langle p,m\rangle|^2+|\langle q,m\rangle|^2\le2d^2<1$，所有许可中间点都在端点平面以外。短弧随端点连续变化，许可集合紧致，故读数差有依赖 $d$ 的严格正下界。到 $d=1/\sqrt2$，取 $m=(p+q)/\sqrt2$，两段短弧恰好把直达弧平分，读数差为零。于是在这一点积容差下，$1/\sqrt2$ 是最坏情形失去可辨性的精确边界。在边界例中，沿途空间曲线也重合；若额外测量停留时间，仍须规定中间点的时钟协议。

<a id="joint-probe-detour-area-sharp-midpoint-gap"></a>

**中间点的两个点积都容许误差 $d$ 时，面积仪需要多准？** `MODEL` 在[近似正交的中间点实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-area-midpoint-tolerance)中，取 $0\le d<1/\sqrt2$，记 $a=\langle p,m\rangle,\ b=\langle q,m\rangle$。端点平面的面积读数在两条路线之间有如下最小差值：

$$
G(d)=R^2\left(\frac{\pi}{4}-\frac{d\arccos d}{\sqrt{1-d^2}}\right).
$$

`ARGUED` 取非负权重 $s=1-u-v,u,v$，记 $z=sp+uq+vm$。在平面三角形 $D=\{u,v\ge0,\ u+v\le1\}$ 上用 $Rz/\|z\|$ 参数化对应的球面三角形。沿 $m$ 在端点平面外的分量选取单位法向方向 $h$，置 $c=\sqrt{1-a^2-b^2}>0$。在基 $(p,q,h)$ 下，$\det(z,q-p,m-p)=c$。径向投影的面积元为 $R^2 c\,du\,dv/\|z\|^3$。再乘球面外法向在 $h$ 上的分量 $vc/\|z\|$，有向投影面积成为

$$
R^2(1-a^2-b^2)\int_D\frac{v\,du\,dv}{(s^2+u^2+v^2+2v(sa+ub))^2}.
$$

在 $|a|,|b|\le d$ 上，前因子以 $1-2d^2$ 为最小值，而积分的分母在 $a=b=d$ 逐点最大。因此最小面积恰在两个点积都取 $d$ 时得到。若 $d>0$，任何一个点积严格小于 $d$ 都会在三角形内点严格缩小分母。

对这一最坏中间点，每段大圆弧的圆心角为 $\arccos d$。从单位方向 $x$ 到 $y$ 的短弧在端点平面上的有向面积读数为 $R^2\theta\langle p\wedge q,x\wedge y\rangle/(2\sin\theta)$，其中 $\theta=\arccos\langle x,y\rangle$。两段的外积读数均为 $d$。用直达读数 $\pi R^2/4$ 减去两段之和，即得 $G(d)$。因此单次面积读数的绝对误差严格小于 $G(d)/2$ 就能保证分辨。等号处，最坏中间点与直达路线的误差区间接触。

<a id="joint-probe-orthogonal-snapshot-count-by-wait"></a>

**若两张快照之间允许停等，多少次中途观测才能保证看到正交绕行？** `MODEL` 采用[一次与两次正交实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching)中的短大圆弧作为轨道。在半径 $R$ 的球面上取两两正交的单位方向 $p,q,m$。直达轨道从 $Rp$ 到 $Rq$，绕行轨道经 $Rm$。允许所有向前运动、速度至多为 $w>0$ 且满足 $x(0)=Rp$、$x(T)=Rq$ 的速率表。可在任一端点或途中停等，停等时长可为零或正值，全部计入 $T$。取 $T\ge t_*=\pi R/w$。固定的实验室拍摄时刻为 $0=t_0<t_1<\cdots<t_k<t_{k+1}=T$，每次拍摄均记录到 $\operatorname{span}(p,q)$ 的正交投影。记 $H=\max_j(t_{j+1}-t_j)$。两条路线各自选择许可的速率表。

`ARGUED` 直达投影到原点的距离恒为 $R$。绕行在任一开弧内的投影半径严格小于 $R$，在公共转接点处为零。因此两路线在所有观测时刻给出相同的位置投影，当且仅当两者能把整次绕行藏进一个间隔。这里考察容许速率表中是否存在这样一对。若所有读数相同，绕行必在每个采样时刻处于起点或终点；从最后一次采到起点到首次采到终点，间隔至少为 $t_*$。反过来，任何长度至少为 $t_*$ 的间隔都可容纳两条路线分别完成全部行程，其余时间在端点停等。于是保证每对路线至少有一张照片不同的充要条件为 $H<t_*$。因为 $H\ge T/(k+1)$，均匀采样实现所需的最小中途照片数

$$
k_{\min}=\lfloor T/t_*\rfloor .
$$

还有一个可直接用于选仪器的误差界。设 $H<t_*$，取绕行经过转接点的一个时刻，最近的采样时刻距离它至多 $H/2$。转接点与任一端点之间至少需要 $t_*/2$，故这张照片是中途拍摄的。由速限，拍摄时绕行位置与转接点的弧角至多 $wH/(2R)<\pi/2$，其投影半径至多 $R\sin(wH/(2R))$。直达与绕行在这张照片上的投影位置至少相距 $R[1-\sin(wH/(2R))]$。逐张的欧氏误差若严格小于该量之一半，就能保证整串照片可分。这一误差界只须知道最长观测间隔。

<a id="joint-probe-orthogonal-equal-proper-time-hidden-gap"></a>

**若两只钟还必须积累相同固有时，至少要有多长的观测空档，才能把一次和两次正交藏在里面？** `MODEL` 采用[钟读数匹配的正交弧](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching)及其超静态度规，光速取一。直达弧长 $L=\pi R/2$，绕行总长 $2L$。两者各用一张向前运行的速率表，满足 $0\le v\le w<1$，其中 $w>0$。在固定实验室时刻 $0,T$，位置分别为 $Rp,Rq$。两端及途中都可停等零或正时长，全部计入 $T$。预先选定 $k$ 个中途时刻，加上 $0,T$ 的固定快照，每次记录位置在端点平面的正交投影，记最长采样间隔为 $H$。

`ARGUED` 直达投影始终在半径 $R$ 的圆周上。绕行恰好在两个端点达到这个投影半径。因此若两组快照完全相同，两条路线必须在同一对相邻快照之间各走完全程，其他时段均在端点静止。这些共同的静止时段给两只钟增加相同的固有时。所以能否给出相同的快照和总固有时，等价于能否在一个空档中完成钟匹配。

令 $a=(1-\sqrt{1-w^2})/w$。在长度 $h$ 的空档内，令 $u=L/h$。对给定平均速率 $v_0\le w$，由 $\sqrt{1-v^2}$ 的凹性及其在 $0,w$ 两端的弦，单位实验室时间的固有时可取整个区间 $[1-av_0,\sqrt{1-v_0^2}]$。下端由限速巡航加停等取得，上端由匀速取得；按时间混合两种同均速方案可得到中间值。于是两条路线可匹配恰当且仅当 $2u\le w$ 且 $1-au\le\sqrt{1-4u^2}$。用 $w=2a/(1+a^2)$ 化简，得到所需的最短空档

$$
H_*=\frac{L(4+a^2)}{2a}.
$$

假定 $T\ge H_*$，从而确有固有时相等的路线可供比较。一对这样的路线能在每张快照上都相同，恰当且仅当 $H\ge H_*$，等号也能取得。故均匀采样所需的最少中途照片数为 $\lfloor T/H_*\rfloor$。例如 $w=12/13$、$T=6L$ 时，$H_*=10L/3$。只在 $3L$ 加拍一张就能保证辨出所有固有时匹配的路线。若只固定实验室时间，绕行可以在 $2L/w=13L/6$ 内完成，两条路线都可藏在前半段。

<a id="joint-probe-arc-proper-time-prime-snapshot-probability"></a>

**对一对事先固定、固有时相同的路线，用一个零点来安排多张快照，有多大机会拍到绕行？** `MODEL` 在[钟匹配的观测空档实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-orthogonal-equal-proper-time-hidden-gap)中保持 $T,L,w,H_*$ 的含义。速率表先固定，允许端点停等，位置投影按精确值读出。取互异素数 $\ell_1,\ldots,\ell_k$。从 $0<\gamma\le X$ 的实际零点纵坐标中按重数均匀抽取一个，在 $t_j=T\{\gamma\log\ell_j/(2\pi)\}$ 拍摄，花括号表示小数部分。拍摄时刻可按时间排序。

`ARGUED` 直达路线的投影半径始终为 $R$。绕行投影半径小于 $R$ 的时刻构成一个区间，其长度记为 $h$。区间内包含两段弧的全部运动和任何途中停等。直达路线的总钟差损失 $T-\tau$ 至多为 $aL$，其中 $a=(1-\sqrt{1-w^2})/w$。由凹性，绕行走完 $2L$ 的总钟差损失至少为 $h-\sqrt{h^2-4L^2}$。固有时相等遂给出 $h\ge H_*$。界可以取得：绕行在这段时长内匀速走完两弧，直达以速限走完一弧并停等，两者在其余时段都静止于端点。

使用[书中的经典 RH 冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非零整数向量对应的频率 $\lambda=\sum_j n_j\log\ell_j$ 因唯一分解而非零。在 $x=\exp|\lambda|$ 应用[附录 C.1 的固定频率 Landau 公式](appendix-c.md)，并用临界线位置归一化，得到相位和 $O_\lambda(X)$。除以 $N(X)\sim X\log X/(2\pi)$ 后趋于零。由 Weyl 判据，$k$ 个小数部分的联合分布趋于单位立方体上的均匀分布。上述内段的边界在每个坐标中仅有两个点。故至少一张照片给出半径小于 $R$ 的极限概率恰为 $1-(1-h/T)^k$，对所有预先固定的钟匹配路线，其尖锐下界为

$$
1-(1-H_*/T)^k .
$$

例如 $w=12/13,\ T=6L$，用 $2,3$ 两只素数钟，下界为 $65/81$。这计算的是对零点抽样的极限频率；若允许看见抽样时刻后再决定运动时间表，就要使用固定快照的最长空档判据。

<a id="joint-probe-arc-area-phase-optimal-coupling"></a>

**面积只通过一个周期相位显现时，怎样设定仪器增益？** `MODEL` 沿用[中间方向可偏离正交的面积实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-detour-area-sharp-midpoint-gap)。取 $0<d<1/\sqrt2$。固定同一个面积原点和相位参考，设仪器对路线 $\Gamma$ 返回单位复数 $\exp(i\kappa I(\Gamma))$，可选耦合 $\kappa>0$。这里 $I$ 是有向端点平面中的空间面积积分。停等期间（包括端点停等）有 $dx=0$，按此面积读出规则，停等贡献的相位为零。

`ARGUED` 写 $L=G(d)$ 为已求出的最小面积差。令 $a,b$ 表示中间方向与两个端点方向的点积，$f(x)=\arccos(x)/\sqrt{1-x^2}$。直达减绕行的面积差为 $R^2[\pi/4-(b f(a)+a f(b))/2]$。函数 $f$ 在 $(-1,1)$ 上为正且递减，因为换元 $x=\cos\theta$ 后，$\theta/\sin\theta$ 的导数符号由 $\sin\theta-\theta\cos\theta>0$ 给出。因此 $b f(a),a f(b)$ 均不小于 $-d f(-d)$，并在 $a=b=-d$ 同时取等号。整个点积方形 $[-d,d]^2$ 都有对应的单位中间方向。由连续性，许可面积差恰好填满 $[L,U]$，其中 $U=R^2[\pi/4+d f(-d)]$。

面积差为 $\Delta$ 的两条路线给出的相位弦距是 $2|\sin(\kappa\Delta/2)|$。要使最坏弦距为正，整个角区间 $[\kappa L,\kappa U]$ 必须落在相邻两个周期间隔点 $2k\pi,2(k+1)\pi$ 之间。对固定的 $k\ge0$，离任一间隔点的最小角距是 $\kappa L-2k\pi$ 与 $2(k+1)\pi-\kappa U$ 的较小者。调到两者相等时达到最大值 $\pi[1-(2k+1)(U-L)/(U+L)]$，只考虑确实能容纳整个区间的周期。这个值随 $k$ 递减，故全局最优为

$$
\begin{aligned}
\kappa_* &= \frac{2\pi}{L+U}, \\
\min_{\Delta\in[L,U]}|1-e^{i\kappa_*\Delta}| &= 2\sin\!\left(\frac{\pi L}{L+U}\right).
\end{aligned}
$$

若用复平面中的绝对距离界定读数误差，小于该最坏弦距的一半即可保证分辨直达与绕行。

<a id="joint-probe-orthogonal-single-scheduled-position-sample"></a>

**只能在一个预先选定的实验室时刻拍一张投影，怎样保证认出绕行？** `MODEL` 在[正交弧实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-octant-clock-matching)中，半径为 $R$，直达路线从 $Rp$ 到 $Rq$，绕行经与二者正交的 $Rm$。两路线均沿短弧向前运行，可停等，速率上限为 $w>0$。两条路线在实验室时刻 $0$ 都位于 $Rp$、在 $T$ 都位于 $Rq$，计时区间内允许在任一端点停等。取 $wT/R\ge\pi$ 以容纳绕行。在最短运行时间 $wT/R=\pi$ 下，绕行必须全程以速限运行；正时长停等需要更长的运行时间。在预定时刻 $0\le t\le T$ 拍下位置在端点平面上的两个坐标。这项比较规定的是实验室时间和速限，每条路径按自身速率表运行。

`ARGUED` 直达投影始终在半径 $R$ 的四分之一圆上。若绕行已累计行过弧度 $\theta$，其投影半径为 $R|\cos\theta|$。前半程投影在 $p$ 轴，后半程在 $q$ 轴。令 $a=wt/R,\ b=w(T-t)/R$。此时绕行可达的累计弧度恰为 $[\max(0,\pi-b),\min(\pi,a)]$；每个值都可用限速内的运动和停等实现。置 $M=\min(\pi,\max(a,b))$，其中 $\pi/2\le M\le\pi$。该区间上的最大投影半径为 $-R\cos M$。若 $b\ge a$，左端点取得这个半径；同一时刻直达路线可停在 $Rp$，余下时间足以走完直达弧。若 $a\ge b$，右端点及 $Rq$ 给出对称构造。因此两种可能投影集合的最小欧氏间距恰为

$$
D(t)=R(1+\cos M).
$$

当 $\pi R/w\le T<2\pi R/w$ 时，唯一最佳采样时刻为 $T/2$。两坐标合计的欧氏误差小于 $R[1+\cos(wT/(2R))]/2$ 就足以分辨；在等号处，最近一对位置的误差圆盘相切。若 $T\ge2\pi R/w$，每个固定采样时刻都有一对在端点给出完全相同投影的允许速率表。一次快照的失效阈值由可停等的时间预算决定。

<a id="joint-probe-arc-finite-prime-catalogue-worst-start"></a>

**在书中已有的有限纵标表上，最难观察的绕行会被多少行拍到？** `MODEL` 取[双素数快照实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability)的 $w=12/13,\ T=6L$。钟匹配所容许的最短绕行内部时段占整个实验的 $b=5/9$。任意起点 $0\le s\le1-b$ 都能用两端可选的停等实现，较长内部时段总包含一个这样的开区间。以影片文件的 128 行十进制数作为精确输入，每行等权。对一行 $g$ 和素数 $\ell$ 取 $u=\{g\log\ell/(2\pi)\}$。若该行所选的任一 $u$ 落入 $(s,s+b)$，就计一次命中。[影片纵标文件](https://github.com/the-omega-institute/trureturing-books/blob/04de747acc1348ccb08aad4183f7eea3c39d6960/books/omega-unification/films/two-quaternion-clocks/data/zeros.json)

`ARGUED` 在所有起点中，单用素数 $2$ 至少命中 $71$ 行，单用 $3$ 至少命中 $70$ 行，两者合用至少命中 $101$ 行。三者都取得下界：单用 $3$ 时可取 $s=0$，另外两种取 $s=887/2000$。双钟的有限表最坏命中率为 $101/128$，它与实际零点等分布给出的渐近值对应于不同的取样规模。

这些整数可用有理区间复算。把每个 $u$ 从外侧包在 $10^{-8}$ 网格上的 $[l,r]$。对每一行，把所选素数给出的开区间 $(r-b,l)$ 取并，得到保证命中的起点集合。在 $0,1-b$ 和落入二者之间的各区间端点处，逐点统计覆盖它的行数并取最小值即可。相邻端点之间计数恒定；开区间的端点处计数至多为任一侧的相邻计数。在上述达到下界的有理起点，用较大的区间 $(l-b,r)$ 再数可能命中的行，所得上界也是 $71,70,101$。

围住相位时可取 $\log\ell=2\operatorname{atanh}z$，其中 $z=(\ell-1)/(\ell+1)$。取幂级数前 $36$ 项，余项上界为 $2z^{73}/[73(1-z^2)]$。对 $\pi=16\arctan(1/5)-4\arctan(1/239)$，各取交错级数前 $18$ 项，用下一项夹住余项。逐行求商后，两端的整数部一致，再向外取整到相位网格。本计算验证的是文件中存储的小数；解释为实际零点的有限高度证书还需要纵标本身的包围区间与计数证明。

<a id="joint-probe-orthogonal-clock-matched-band-dwell"></a>

**若照片只能分辨离端点圆周较远的位置，钟匹配还能保证多长的可见时段？** `MODEL` 使用[固有时匹配的正交弧](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-orthogonal-equal-proper-time-hidden-gap)，令 $D=2L=\pi R$，实验室时长 $T\ge H_*$，要求 $x(0)=Rp$、$x(T)=Rq$。两端停等均可选，时长允许为零，所有停等计入 $T$。以绕行的转接点为中心，取沿轨道两侧各长 $R\eta$ 的中央区，其中 $0<\eta<\pi/2$。其总弧长为 $d=2R\eta$。在区内，投影半径至多 $R\sin\eta$；直达轨道的投影半径恒为 $R$。若每张照片的位置误差严格小于 $R(1-\sin\eta)/2$，中央区的读数与直达读数一定可分。

`ARGUED` 设绕行在中央区的总时长为 $h$。最短可能时长位于 $d/w\le h\le Td/D$。在此范围，两侧其余距离的总长 $D-d$ 也能在剩余时间内走完。固定 $h$ 后，由凹性，绕行可取得的最大固有时为

$$
P(h)=\sqrt{h^2-d^2}+\sqrt{(T-h)^2-(D-d)^2}.
$$

中央区以 $d/h$ 巡航，两段区外弧都以 $(D-d)/(T-h)$ 巡航，并令绕行的停等时长为零，即取得此值。直达路线另选自己的停等时间。直达轨道的最小固有时是 $Q=T-aL$，其中 $a=(1-\sqrt{1-w^2})/w$。绕行的最大固有时至多为 $\sqrt{T^2-D^2}$，小于直达轨道的最大值。直达路线在两端值之间的固有时均可取得，所以恰当且仅当 $P(h)\ge Q$ 时，此 $h$ 能实现钟匹配。随 $h$ 从 $d/w$ 上升至 $Td/D$，区内速度降向全程均速，区外速度升向同一值；对 $P$ 求导可得这段上严格递增，终点导数为零。因此若 $P(d/w)\ge Q$，最短时长就是 $d/w$；否则是上述区间内使 $P(h)=Q$ 的唯一根。

例如取 $w=12/13,\ T=6L,\ \eta=\pi/4$。区内、外距离均为 $L$，$Q=16L/3$。写 $h=3L+x$，在等式 $P(h)=Q$ 中两根式的平方差为 $12Lx$。用其和与差消去根式，较小的解给出

$$
h_{\min}=L\left(3-\frac83\sqrt{\frac8{17}}\right).
$$

它严格大于速限单独给出的 $13L/12$。这个增加量来自两只钟必须积累同一固有时。

## 素数时钟、标定与路径读数 {#joint-probe-prime-clock-and-calibrated-routes}

<a id="joint-probe-arc-two-prime-shared-trigger"></a>

**两只素数钟共用一台触发器，能多识别多少次正交绕行？** `MODEL` 在[用两只素数钟观测同钟绕行](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability)的模型中，设最短绕行内部占实验室总时长的比例为 $b$，起点为 $s\in[0,1-b]$。对同一零点，两只钟同时受到一个未知偏移 $\delta\in[-e,e]$；换一个零点即可换一个偏移。时间单位为整个实验时长，越界读数截至端点。一行的命中条件是，对每个容许的 $\delta$，至少有一只钟的偏移后快照落在开区间 $(s,s+b)$。设 $0\le2e\le\min(b,1-b)$。取黎曼 ζ 函数非平凡零点的正纵坐标，按纵坐标从小到大抽样，按解析重数计数，两只钟的极限相位在单位正方形中联合均匀。对每个预先固定的 $s$ 取极限频率，再在 $s$ 中取最小值。

`ARGUED` 若两钟误差可独立选取，至少有一只钟的相位须在 $(s+e,s+b-e)$ 内。命中频率为 $P=1-(1-b+2e)^2$。共用触发器时还有一种成功情形。设一只钟的相位为 $s+x$，另一只为 $s+b+y$，其中 $x,y\in[-e,e]$。在这两个边缘带内，前者在 $\delta>-x$ 时命中，后者在 $\delta<-y$ 时命中。除去面积为零的边界，二者覆盖所有偏移恰当且仅当 $y<x$。两只都靠左或都靠右时，总可以同向移出窗口。由于 $2e\le1-b$，至多一个边缘带有正长度的一段落在观测域外。任一固定次序的成功面积在未截短时为 $2e^2$；受截后最小值在 $s=0$ 或 $1-b$ 达到。在 $s=0$，积分为 $\int_0^e(x+e)\,dx=3e^2/2$，右端情形由反射给出。两钟交换次序再贡献同样面积。故共用触发器的最坏极限频率为 $P+3e^2$。

取 $b=5/9,\ e=1/20$，两种协议的最坏极限频率分别是 $5699/8100$ 和 $23039/32400$。两者相差 $3/400$。实验即使有同样的钟、同样的路线和同样大的计时误差，共用触发器使最不利起点处能保证识别绕行的零点样本比例增加 0.75 个百分点。

<a id="joint-probe-arc-all-starts-even-readout"></a>

**同一个末端读数，什么时候在每个起点都看不出多走了一次正交弧？** `MODEL` 沿用[有限开口的四分之一弧实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-hop-finite-aperture)。在单位四元数球面 $S^3$ 上，从 $p$ 均匀走到 $p^\perp$ 内的单位二球。第二步从第一步的终点按同一规则抽取。观察者预先固定一个连续实值函数 $f$，在终点 $x$ 读出 $f(x)$。比较每个起点对应的一步平均 $Pf(p)$ 与两步平均 $P^2f(p)$。这里比较期望，函数 $f$ 对全部起点相同。

`ARGUED` 在所有起点都有 $Pf=P^2f$，恰好等价于存在一个常数 $c$ 使 $f(x)+f(-x)=2c$ 对每个 $x$ 成立。因此，如果观察者只能读取射影旋量 $[x]=\{x,-x\}$，每个非常数的连续读数都能在某个起点区分两种平均。举例来说，固定单位参照 $a$，取 $f(x)=\langle a,x\rangle^2$，从 $p=a$ 出发，一步的读数恒为零，两步的平均为 $1/3$。这是对一个观测切片的检验，不需要给圆弧指定物理时钟。

可以逐阶算出哪些平均相同。球谐函数由对称无迹张量 $H$ 与 $x^{\otimes d}$ 缩并得到。奇数阶在对径平均时消失。若 $d=2r$，记 $Q=I-pp^\mathsf T$。均匀二球的 $2r$ 阶矩是把 $2r$ 个指标两两配对、每对填入一个 $Q$ 后求和，再除以 $3\cdot5\cdots(2r+1)$。这可由三维标准高斯的方向与半径独立、以及高斯配对公式得到。将各项与 $H$ 缩并，含 $I$ 的收缩均为迹而消失，每一项留下 $(-1)^rH(p,\ldots,p)$。共有 $(2r-1)!!$ 个配对，故一步在 $2r$ 阶上的乘数为 $\lambda_{2r}=(-1)^r/(2r+1)$，常数乘数为一。两步乘数为 $\lambda_{2r}^2$。正偶数阶的这两个数全都不同。均匀有序正交对的分布可交换，故 $P$ 对归一化球面测度自伴；球谐的完备性就将逐阶判据推广到每个连续读数。若读数可随起点重新设定，须另外规定标定方法。[Funk–Radon 变换的球谐分析](https://doi.org/10.1007/s11854-024-0348-x)

<a id="joint-probe-arc-first-128-zero-shutter-jitter"></a>

**快门有计时误差时，前 128 个零点还能识别多少次绕行？** `MODEL` 两条路线共享端点和固有时。取前文速度上界 $12/13$、总时长 $T=6L$ 的比较，将实验室时间除以 $T$。绕行路线在两端之间至少占据一个长 $b=5/9$ 的开区间 $(s,s+b)$，其中 $0\le s\le4/9$，最短时长可达到。先固定路线和起点，再依次使用正零点纵标 $\gamma_n$，$1\le n\le128$。每个纵标给出两次快照，名义时刻为 $u_{n,p}=\{\gamma_n\log(p)/(2\pi)\}$，$p=2,3$。第 $n$ 行只要一次快照落在绕行内部便记一行。每只快门每次可独立早到或迟到至多 $\eta T$，越过实验起止时刻的读数截到端点。快照精确记录位置投影在两端点张成平面上的半径。在半径为 $R$ 的球面上，直达路线的投影半径处处为 $R$，绕行内部各点都严格小于 $R$，途中停等也可观测。每个更长的绕行内部都含有一个长 $b$ 的开区间，放宽窗口保留其中全部命中。在[固有时相同的最短绕行](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability)中，把余下时长分配给两端点的停等，即可使最短窗口从任意许可的 $s$ 开始，两端各自可停等零时长。因此最短窗口也给出全部容许路线的精确最坏值。以下计算只计在一切容许误差下仍有保证的行数。

| 单次计时误差上限 $\eta$ | 双钟保证命中的最少行数 | 达到该数的起点 $s$ |
| --- | --- | --- |
| $0$ | $101$ | $4/9$ |
| $1/1000$ | $101$ | $4/9$ |
| $1/100$ | $101$ | $217/500$ |
| $1/20$ | $95$ | $0$ |

`ARGUED` 可以用区间算术复算这张表。python-flint 0.8.0 取 128 位工作精度，调用 `acb.zeta_zeros(1, 129)`。相邻纵标的包围区间严格分离，第 128、129 个纵标分别位于 $(283.21,283.22)$ 和 $(284.83,284.84)$；高度 284 将样本截在两者之间。对每个相位 $u$，先确认取小数部分之前的整数部唯一，再确认 $k=\lfloor10^{10}u\rfloor$ 唯一，取 $[l,r]=[k,k+1]/10^{10}$。这一做法直接包围零点及其相位。[FLINT 函数说明](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

一次快照对所有误差都有保证，当且仅当 $u\in(s+\eta,s+b-\eta)$。故这只钟保证命中的真实起点集合，包含 $(r-b+\eta,l-\eta)$，又包含于 $(l-b+\eta,r-\eta)$。分别用内外区间对同一行的两只钟取并，再统计覆盖每个起点的行数。同一行的两个误差可以独立选取，这使取并恰好给出逐行保证。内区间的覆盖数只会在端点改变，故在 $0,4/9$ 和域内全部内区间端点取最小值即可，开端点仍按严格不等式计数。在表中各个有理起点，外区间的行数与这个下界相等。仅使用素数 $2$ 或 $3$ 且 $\eta=0$ 时，同一算法分别给出 $71$ 和 $70$。这些整数描述给定有限样本的观测能力。将快门时刻与实际观测装置对应，是模型另需检验的一步。

<a id="joint-probe-arc-two-moments-all-starts"></a>

**若同一只表既记平均值也记波动，一次和两次正交还会处处等价吗？** `MODEL` 在[各起点共用同一读数的实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-starts-even-readout)中，用同一个连续实值仪表 $f$ 测终点，重复制备以估计均值和方差。固定起点后分别做一步与两步实验。若在每个起点两项统计都相同，$f$ 必为常数。因此任一非常数连续读数，在某个起点可以通过均值或方差揭示多走的一步。

`ARGUED` 设两个均值处处相同。由一步、两步赤道平均的奇偶判据，$f=c+h$，其中 $h(-x)=-h(x)$。方差也处处相同时，二阶原点矩处处相同，所以同一判据还要求 $f^2$ 的偶部为常数。直接计算，该偶部是 $c^2+h(x)^2$。若 $h$ 在某点非零，沿一条连接该点与对径点的弧，连续性迫使 $h$ 过零；这与 $h^2$ 为正的常数矛盾。故 $h$ 恒为零。这个论证只用两个矩，也就适用于要求整个读数分布相同的实验。

若观察者只保留一个不连续的方向比特，结果会变。按照固定坐标顺序，取单位四元数第一个非零坐标的正负号 $\sigma(x)$，则 $\sigma(-x)=-\sigma(x)$ 处处成立。一步与两步的终点分布各自对径对称，故在每个起点，两种路线的读数都在 $+1,-1$ 各占一半。这个符号切片给出全分布等价的非常数仪表，也指出上述连续性条件的作用。

<a id="joint-probe-arc-one-two-orthogonal-inverse-gain"></a>

**正交平均在哪个方向压低误差，反过来重建时又会把误差放大多少？** `MODEL` 在[一步与两步端点平均](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-all-starts-even-readout)中，将各起点上的平均差记为 $D=(P-P^2)f$。用归一化球面测度的 $L^2$ 范数度量覆盖全部起点的观测误差。求解对象是无常数项的偶读数，球谐最高次数为给定偶数 $N\ge2$。这样可以逐阶由 $D$ 恢复 $f$。

`ARGUED` 在正偶数阶 $n$ 上，写 $\lambda_n=(-1)^{n/2}/(n+1)$，则平均差的幅度乘数为 $a_n=|\lambda_n(1-\lambda_n)|$。正向计算的最坏放大系数是 $4/9$，由二阶谐波达到。反向计算的精确误差放大系数是 $1/\min_{2\le n\le N,\ n\ {\rm even}} a_n$。当 $N=2$ 时为 $9/4$。当 $N=4j$ 或 $4j+2$ 且 $j\ge1$ 时为 $(4j+1)^2/(4j)$。所以把分辨率从四阶提高到六阶，最坏逆误差系数仍为 $25/4$；提高到八阶才增为 $81/8$。

具体地，对 $n=4j>0$ 有 $a_n=n/(n+1)^2$，而 $a_{n+2}=(n+4)/(n+3)^2$。后者减前者的分子在通分后恰为 $4$。各组首项 $n/(n+1)^2$ 随 $n\ge4$ 严格下降；二阶项单独为 $4/9$，所有更高项均较小。不同阶在 $L^2$ 中正交，故单独取达到极值的那一阶就是锋利例子。这里线性平均压低输入扰动。要求从平均差复原更细的空间变化，才产生随带宽增长的逆误差。

<a id="joint-probe-arc-native-tick-readout-law-gap"></a>

**六十四门的仪表要保留哪些标签，才分得出一拍和两拍？** `MODEL` 从十二个射影旋子标签 $x\in A_4$ 中任选起点，每一拍独立、等概率抽取一个原生地址。按[原生门的转移律](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-fractional-clock-gate-law)，终点分为三个各含四个标签的陪集。仪表用同一个确定函数 $f$ 给每个标签指定一种输出。令 $\mu_i$ 为第 $i$ 个陪集内四个输出各取权 $1/4$ 所得的分布，$\bar\mu=(\mu_1+\mu_2+\mu_3)/3$。对同一起点重复试验，比较一拍和两拍的完整输出分布。

`ARGUED` 若起点属于陪集 $i$，经过 $t=1,2$ 拍所得的读数分布为 $\bar\mu+4^{-t}(\mu_i-\bar\mu)$。因为终点在每个陪集内均匀，而三个陪集间的转移保留常数分量、每拍将零和分量乘 $1/4$。所以在所有起点上两种输出分布都相同，恰好要求三个陪集各自的四个输出构成相同的多重集。举例来说，在各陪集内分别把四个标签赋予数字 $1,2,3,4$，观察者每拍后都能读到两比特，却不能由这个末端读数的分布分辨拍数。

若多重集不同，在最容易区分的起点，两分布之间的总变差至少为 $1/32$，至多为 $1/8$。总变差按事件概率之差的最大绝对值定义。选一个在三个陪集出现次数 $n_i$ 不全相等的输出，令 $\bar n=(n_1+n_2+n_3)/3$。三个整数若极差至少为二，则 $\max_i|n_i-\bar n|\ge1$；极差为一时，一侧有两个相同整数，最大偏差为 $2/3$。这一事件在一拍与两拍的概率差为 $3|n_i-\bar n|/64$。仅给一个标签亮灯的二值仪表达到下界。另一方面，$\bar\mu$ 中有 $1/3$ 来自 $\mu_i$，故 $\|\mu_i-\bar\mu\|_{\rm TV}\le2/3$；乘上 $1/4-1/16=3/16$ 即得上界。输出陪集名的仪表达到上界。这里检验的是独立抽取原生门地址的端点分布。

<a id="joint-probe-arc-two-blind-cuts-same-endpoint"></a>

**两位观察者各自看不出走了一拍还是两拍，把同一终点的读数对齐以后能看出吗？** `MODEL` 使用[十二个射影标签上的六十四门实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-fractional-clock-gate-law)，每拍独立均匀抽取地址。将三个四元陪集标为 $C_0,C_1,C_2$。在每个陪集内任选两个标签记作 $u=0$，余下两个记作 $u=1$。第一只仪表读 $F=u$，第二只读 $G=u\mathbin{\oplus}\mathbf1_{C_0}$，其中 $\oplus$ 是模二加法。两只仪表可共同读取一个终点，不改变经典门抽样。

`ARGUED` 无论给定哪一个输入和哪一个输出陪集，两只仪表的单独读数都各为公平比特。对只保留 $F$ 的观察者，即使把许多拍后的比特按顺序记下来，每一步的新比特在给定全部过去状态后仍然公平；故任意固定次数的读数是独立公平的。观察者若在相邻两次读数之间插入一个未记录的原生门拍，同一串记录仍有同样的分布。单独使用 $G$ 也一样。

在同一终点共同读取时，$F\oplus G=\mathbf1_{C_0}$。从 $C_0$ 中的任意初态出发，一拍后该事件概率为 $1/2$；两拍后为 $1/3+(2/3)4^{-2}=3/8$。因此同一终点的联合读数在一拍与两拍间有 $1/8$ 的总变差。给定异或结果后，$F$ 是公平比特，$(F,G)$ 的剩余分布与拍数无关，所以 $1/8$ 也是精确值。若两只仪表各自读取一次独立重复制备，两读数的联合分布在两种拍数下都是均匀的四种组合。这个实例把“同一空间的两个观测切片”落实为可检验的操作要求，即保留它们是否来自同一个终点。

<a id="joint-probe-arc-prime-clocks-reused-trigram-returns"></a>

**同一个黎曼零点驱动两拍六十四门时，交换左右卦能使什么返回原位？** `MODEL` 取书中[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，对正纵坐标 $\gamma$ 和最小的十二个素数 $p=2,3,\ldots,37$ 记录符号 $2(\lfloor\gamma\log(p)/\pi\rfloor\bmod2)-1$。从小到大每三个素数一组，依次给出四个三爻旋子 $L,R,U,V$；每组三个符号 $(a,b,c)$ 编为 $(1+ai+bj+ck)/2$。从 $q=1$ 起，两拍各作一次[原生双侧门](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-fractional-clock-gate-law) $q\mapsto lqr^{-1}$。第一拍地址为 $(L,R)$。观察三个返回条件，即射影标签落回单位元所在的四元陪集 $H$，射影标签为 $[1]$，以及带符号旋子恰为 $+1$。两个门拍各占一个程序时钟节拍。

| 第二拍地址 | 等权地址中三个返回频数（分母 4096） | 前 128 个正纵标中的三个返回频数 |
| --- | --- | --- |
| $(U,V)$ | $1536,\ 384,\ 240$ | $48,\ 11,\ 6$ |
| $(L,V)$ | $1024,\ 256,\ 64$ | $35,\ 10,\ 1$ |
| $(L,R)$ | $2048,\ 512,\ 512$ | $62,\ 11,\ 11$ |
| $(R,L)$ | $4096,\ 1024,\ 1024$ | $128,\ 24,\ 24$ |

`ARGUED` 第一列计数遍历全部 $8^4$ 个四元组，未用到的旋子也照常遍历。若第二拍为 $(A,B)$，用整数四元数乘出 $W=(2A)(2L)\overline{(2R)}\,\overline{(2B)}$，实际旋子为 $W/16$。三个条件分别是 $W$ 恰有一个非零坐标、三个虚坐标全零、$W=(16,0,0,0)$。第二列只将循环输入改为按纵标递增、按解析重数计的前 128 个零点。用 128 位区间算术调用 `acb.zeta_zeros(1, 129)`，第 128、129 个纵标分居 284 两侧，逐个验证上式全部整数部唯一。在[素数钟联合等分布](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability)中，地址由十二维环面的半开半周期盒给出，边界为零测集。因此除以 4096 的计数也是沿正零点的极限频率。[零点区间函数](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

交换地址的两拍输出为交换子 $RLR^{-1}L^{-1}$。三个陪集组成交换群 $A_4/H$，故陪集必返回。精确旋子等于 $+1$ 需要两个三爻旋子可交换，即其虚部向量平行。对每个 $L$，八种 $R$ 中恰有两种满足这一条件。要得到 $-1$ 则须反交换；两旋子的实部均为 $1/2$，反交换会要求两个虚部互为相反数，这时乘积恰为 $1$。所以在交换地址协议中，射影恒等与带符号恒等同时发生。粗测陪集时每次都闭合，精测旋子时等权地址中只有四分之一闭合。

在书库根目录运行 `python3 books/omega-unification/replay/trigram-prime-clock-returns.py`，即可用整数重算四种两拍地址的三列返回计数、共轭端点的全部差向量，以及最优单轴探针的最小间距。安装 `python-flint==0.8.*` 后，在同一命令末尾加上 `--zeros`，即可用 128 位区间运算逐行重算前 128 个正零点的返回计数，并给出两种平滑抽样方案的平均返回概率区间。[复算源码](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/trigram-prime-clock-returns.py)

<a id="joint-probe-arc-swapped-gates-dark-port"></a>

**每条路径都走两拍时，64 种门地址能在同一个探测端口完全相消吗？** `MODEL` 取[交换两拍地址](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-clocks-reused-trigram-returns)得到的旋子 $C(L,R)=RLR^{-1}L^{-1}$。给每一行独立的正交地址标签 $|j\rangle$；给七种实际末态 $1,\pm i,\pm j,\pm k$ 配置正交的计算寄存器标签 $|C_j\rangle$。从 $N$ 行等幅叠加出发，规定路径相位 $w_j=\pm1$，末态为 $N^{-1/2}\sum_j w_j|j\rangle|C_j\rangle$。现在对地址寄存器投影到等幅态 $N^{-1/2}\sum_j|j\rangle$，将投影成功记作一次探测。64 个等权地址取 $N=64$；用零点驱动时，每个正纵标保留自己的行号，包括地址相同的行。

`ARGUED` 设 $n_q$ 为终止在 $q$ 的行数，$b_q=\sum_{j:C_j=q} w_j$。未归一化的成功振幅为 $\sum_q (b_q/N)|q\rangle$，探测概率为 $\sum_q b_q^2/N^2$。绕过地址投影、只测末端寄存器时，读到 $q$ 的概率为 $n_q/N$。各条路径的门拍数相同时，这两套读数仍依赖记录和相位协议。

固定标签顺序 $(1,+i,-i,+j,-j,+k,-k)$。对 64 个地址逐一做四元数乘法，计数 $n_q=(16,8,8,8,8,8,8)$。全部相位取正时，地址投影成功率为 $5/32$；成功子样本中末态为 $1$ 的概率为 $2/5$。改取左右三爻的六个虚部符号之积为 $w_j$，七个 $b_q$ 全部为零，投影端口完全变暗。可用同一循环核对，把每对三爻的符号积累加到其交换子的标签即可。

改用前 128 个正纵标经前六个素数编出的地址，$n_q=(24,16,25,21,18,9,15)$。各符号相乘时得到 $b_q=(-2,6,-1,-1,2,1,-9)$，投影成功概率为 $1/128$。全部相位取正则为 $79/512$。这是一项明确指定等幅制备、相位及投影的有限路径求和；把相同的读数对应到实际时空探测器，需要给出实施这些操作的物理过程。

<a id="joint-probe-arc-rotor-prime-power-height-contrast"></a>

**能否从同一套双侧门的两种观测设置直接读出素数幂权重？** `MODEL` 固定整数 $m\ge2$，用地址 $(L,R)$ 和 $(R,L)$ 连走两拍，记录旋子是否回到 $+1$。给定正零点纵标 $\gamma$ 后，左右三爻的第一对共用同一符号，第二对独立取号且均值均为 $\cos(\gamma\log m+\phi)$，第三对各取独立公平符号。各对用独立随机源。取标定相位 $\phi=0,\pi/2$，分别记条件返回概率为 $P_0(\gamma),P_{\pi/2}(\gamma)$。同一行在两种设置下都测量。用高度 $T$ 归一化差值总和，记为 $D_m(T)=T^{-1}\sum_{0<\gamma\le T}(P_{\pi/2}-P_0)$，纵标按解析重数计。

`ARGUED` 返回要求三对的左右符号乘积相同。第一对乘积为一，第三对为独立公平比特，故 $P_\phi=(1+\cos^2(\gamma\log m+\phi))/4$。两种设置之差为 $-\cos(2\gamma\log m)/4$。将[书中核验的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)用于[附录 C.1 的显式公式](appendix-c.md)，取 $x=m^2$ 并除以 $\sqrt x=m$。若 $m$ 为素数幂，取到共振，积分恰为 $T$，$\Lambda(m^2)=\Lambda(m)$；若 $m$ 有至少两个不同素因子，最近素数幂的振荡积分对 $T$ 有界。于是对每个固定 $m$ 有

$$
D_m(T)=\frac{\Lambda(m)}{8\pi m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

`CERT` 用 128 位的 `acb.zeta_zeros(1, 129)` 分离相邻纵标，直接对前 128 项累加 $-\cos(2\gamma\log m)/(4\cdot284)$。高度 284 正好计入前 128 个正纵标。用 128 位区间算术求上式左端，$m=2,4,6$ 的值依次在 $(0.013813,0.013815)$、$(0.002978,0.002981)$、$(-0.000880,-0.000877)$ 中。相应极限为 $\log2/(16\pi)$、$\log2/(32\pi)$ 和零。

若在每一行、每种设置只做一次独立的实际门抽样，用两次返回指示量的差代替概率差，得到估计 $\widehat D_m$。记所计零点数为 $N(T)$。若 $N(T)=0$，两个和都为零。若 $N(T)>0$，对于 $u>0$，Hoeffding 不等式给出 $\Pr(|\widehat D_m-D_m|\ge u)\le2\exp[-u^2T^2/N(T)]$，因为差值来自 $2N(T)$ 个值域长度为一的独立项。若每种设置在每行另有至多 $\epsilon_T$ 的系统性概率偏差，归一化后的偏差上界为 $2\epsilon_T N(T)/T$。故抽样波动趋于零，且 $\epsilon_T=o(1/\log T)$ 足以使标定偏差也趋于零。这使推导得到的素数幂权重与实际运行这套随机门实验所需的精度可以分别核验。

<a id="joint-probe-arc-prime-gram-joined-leg-defect"></a>

**两段素数钟各自有实的相位读数，把它们相乘能否得到完整路径的读数？** `MODEL` 取不同的固定素数 $p,q$，给同一正零点纵标 $\gamma$ 配三个标签 $m_a=1,p,pq$，对应相位 $2\gamma\log m_a$。每行等权计数，纵标至多为 $T$ 并按解析重数计，行数记为 $N(T)>0$。记 $G_{ab}$ 为相位差的余弦平均。这个矩阵半正定，因为每一行的三个平面单位向量都给出一个格拉姆矩阵。把同一个零点及其同一个共轭符号用于两段，整条路径的实读数为 $G_{13}$。若两段独立抽取零点并各自独立等概率选择共轭符号，则两次复相位的期望均为实数，乘积的平均为 $G_{12}G_{23}$。

`ARGUED` 取 $h_T=T/(2\pi N(T))$、$A=\log(p)/p$、$B=\log(q)/q$。从[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[附录 C.1](appendix-c.md)在 $p^2,q^2,(pq)^2$ 的三个固定频率估计可得

$$
G=I-h_T
\begin{pmatrix}0&A&0\\ A&0&B\\0&B&0\end{pmatrix}
+O_{p,q}\!\left(\frac{\log T}{T}\right).
$$

前两个频率是素数幂，第三个含两个不同素因子，余项逐元成立。于是 $G_{13}=O_{p,q}(\log T/T)$；对独立重抽的读数，相乘后留下 $ABh_T^2$ 的主项。因 $h_T\log T\to1$，有 $(\log T)^2(G_{13}-G_{12}G_{23})\to-AB$。同一个正矩阵还给出一个可校准的不敏感方向：将标签 $1,pq$ 分别以 $B,-A$ 加权，中间标签的权重取零，一阶频移矩阵就把这个组合送到零。另两条正交方向的特征值偏移为 $\pm h_T\sqrt{A^2+B^2}+O_{p,q}(\log T/T)$。

当 $p=2,q=3,T=284$ 时，对 128 个正纵标的包围区间计算给出 $G_{13}\in(0.00779,0.00780)$，而 $G_{12}G_{23}\in(0.01427,0.01428)$。两种观测使用相同的素数与零点表，拼接时是否保留同一行和同一相位符号决定了可观测差。

## 零点采样、门读数与端点时钟 {#joint-probe-zero-shutters-gate-readouts-and-station-clocks}

<a id="joint-probe-arc-zero-index-at-shutter-threshold"></a>

**要保证在前 128 个零点上识别至少 100 次绕行，快门最多可以差多少？** `MODEL` 采用[双素数钟快照](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability)，时间以整个实验时长为单位，记 $b=5/9$，$u_{n,p}=\{\gamma_n\log p/(2\pi)\}$，$p=2,3$。两只快门逐次独立地容许误差 $e$，成功要求落在开区间内。第 $n$ 行最能容错的那只快门到最近边界的有符号距离为

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

记按从大到小排列后的第 $k$ 个值为 $m_{(k)}(s)$。要让每个起点都有至少 $k$ 行经受所有误差，恰需 $e<e_k$，其中 $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$。严格不等式来自碰到窗口边界的快照可以错过绕行。

`ARGUED` 对前 128 个真实零点，临界的两行都出现在 $s=0$。保持 101 行的阈值是 $e_{101}=b-u_{108,2}$，约为总时长的 $2.313516\%$。保持 100 行的阈值为 $e_{100}=b-u_{25,3}$，约为 $2.732009\%$。达到后一个阈值时，第 25 个零点的素数三快门可以恰在绕行结束时触发，这一行的素数二快门已经在窗口之外。

以下有限比较给出核验方法。各 $m_n$ 及其次序统计量都由直线 $u_i-s$、$s+b-u_j$ 分段构成，$i,j$ 遍历 256 个相位。最小值只须检查两个域端点及域内的 $s=(u_i+u_j-b)/2$。同斜率的线没有孤立交点。用 128 位区间算术包围正零点，逐个认证 $h_i=\lfloor10^{10}u_i\rfloor$，以 $(h_i+1/2)/10^{10}$ 作相位中点。取一个计数单位 $1/(36\cdot10^{10})$，相位和候选起点的中点误差各至多 18 个单位，候选处的次序统计量误差至多 36 个单位，因为上述最小、最大和排序取值都对一致误差为 1-Lipschitz。保留离域不超过 18 单位的全部候选。在 $k=101,100$ 两种情况下，除固定起点零外的候选中点读数，都比零处的读数至少高 $37354544$ 个单位。在零处，两项中点读数依次是 $8328656522$ 与 $9835232690$ 个单位，和相邻名次的间距均大于 $32000000$ 个单位。直接比较两只钟到两侧边界的距离，即得到上面的零点编号与右边界公式。[零点区间函数](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

<a id="joint-probe-arc-two-native-address-negative-lift-bit-cost"></a>

**两拍原生门在射影上闭合、在旋子上却差一个负号，第二个地址至少要改几爻？** `MODEL` 从 $q=1$ 出发，先作用 $(L,R)$，再作用 $(A,B)$，每个三爻旋子为 $(1+u)/2$，纯虚向量 $u$ 的三个坐标各为 $\pm1$。令 $x$ 为 $A$ 与 $L$ 相异的爻数，$y$ 为 $B$ 与 $R$ 相异的爻数。末态是 $AL(BR)^{-1}$。若要把门记录解释为连续自旋路径，对每个单位三爻指定从 $1$ 到该旋子的短大圆弧；一拍内沿左右两条弧同时作双侧作用，次拍从前一拍的末态出发。

`ARGUED` 两个三爻相差 $x$ 位，其积的实部为 $(1-(3-2x))/4=(x-1)/2$。若带符号末态为 $-1$，必须有 $AL=-BR$，故 $x+y=2$。若末态为 $+1$，则 $AL=BR$，故 $x=y$。只要求射影上返回时，这两类都算闭合。恰有两爻改变可以达到负号。例如按虚部的 $i,j,k$ 次序，依次取 $L=(---),R=(--+),A=(+--),B=(-++)$，直接相乘得 $AL=-BR$。

具体次数也能逐项检验。枚举四个三爻各自的八种符号，若 $AL$ 与 $BR$ 相反就按 $(x,y)$ 加一，得到 $(0,2),(1,1),(2,0)$ 的次数分别是 $24,96,24$。若二者相同，则 $(0,0),(1,1),(2,2),(3,3)$ 的次数依次为 $8,96,72,64$。因此在 $x=y=1$ 且已知射影闭合的等权子样本，两类符号恰好各一半。沿规定的连续提升，终止于 $-1$ 的字在 $SO(3)$ 上给出非平凡闭路；重放同一字还会将 $-1$ 送回 $+1$，因为双侧作用与整体变号可交换。这给[射影咽喉与自旋复原](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-spin-periodic-unfolding-control)提供了可由六爻地址逐次核对的闭路实验。

<a id="joint-probe-arc-depth-four-missing-prime-exact-gap"></a>

**缺少范数十三的弧时，走四枚范数五旋子，最近能把霍普夫方向送到哪里？** `MODEL` 在[缺弧生成实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-klein-throat-prime-denominator-gap)中，目标为 $T=(3,4,12)/13=H(t)$，其中 $t=(2,2,-1,2)$，$H(v)=vi\bar v/\|v\|^2$。从 $1$ 开始，恰用 $d$ 次范数五的原生左乘，期间及末端允许任意既定的咽喉门和带符号坐标置换。所得整数四元数 $v$ 的模方仍为 $5^d$。观测量是单位二球上 $H(v)$ 到目标的弦距。

`ARGUED` 写 $\bar t v=(a,b,c,e)$，$k=c^2+e^2$。用 $t/\sqrt{13}$ 的逆旋转同时作用于两方向，目标变成 $i$。由霍普夫公式，另一方向在 $i$ 轴上的分量是 $1-2k/(13\cdot5^d)$。故弦距平方恰为 $4k/(13\cdot5^d)$，并且 $13\cdot5^d-k=a^2+b^2$。精确到达要求 $13\mid5^d$，故 $k>0$。若 $d\equiv0,4\pmod6$，$13\cdot5^d-1$ 模九分别为三或六。平方和被三整除时，两个整数都须被三整除，其平方和因而被九整除。故这些深度无法达到 $k=1$。

深度四时可以给出精确最小值。此时 $13\cdot5^4=8125$。小于八的正两平方和只有 $1,2,4,5$。去掉 $1$ 或 $4$ 后得到 $8124,8121$，各只含一次因子三。去掉 $2$ 后得到 $8123\equiv3\pmod4$。去掉 $5$ 后得到 $8120=7\cdot1160$，其中 $7\nmid1160$；因 $-1$ 模七不是平方，七若整除两个平方之和，就同时整除其两项的底数。四种余数均不能作为 $a^2+b^2$。另一方面，先左乘 $1-2i$ 两次，再左乘 $1-2j$ 两次，得到 $(9,12,12,-16)$。施以允许的带符号置换得 $v=(-12,16,12,9)$，则 $\bar t v=(14,89,-2,2)$，确有 $k=8$。深度四的最短弦距因此为 $4\sqrt{2}/(25\sqrt{13})$。这个例子在同一观察球面上量出了缺少生成弧所留下的有限深度间隙。

<a id="joint-probe-arc-zero-catalogue-dephasing-invisible-total"></a>

**有限零点表上，所有相干性都丢掉了，总点击率还能与完全相干时一模一样吗？** `MODEL` 用[两拍门的有符号路径和](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-swapped-gates-dark-port)，取前 128 个正纵标为等幅行标签，路径相位是左右三爻六个符号的乘积。制备完成后只让地址寄存器退相干：以概率 $\eta$ 保留原态，以概率 $1-\eta$ 完全去掉不同行之间的非对角元，$0\le\eta\le1$。然后将地址投回等幅态，既记录成功旗标，也可在成功时读取旋子标签。

`ARGUED` 若一个末端有 $n_q$ 行，路径符号和为 $b_q$，同时点击并读出 $q$ 的概率是 $[(1-\eta)n_q+\eta b_q^2]/128^2$。在 $(1,+i,-i,+j,-j,+k,-k)$ 的固定次序下，实际计数为 $n=(24,16,25,21,18,9,15)$，而 $b^2=(4,36,1,1,4,1,81)$。两组数的和恰好都为 128。因此用这张有限零点表做实验，只记录成功旗标时，任何 $\eta$ 都给出同一个点击率 $1/128$。

给成功样本添加一位末端读数即可恢复参数。若旋子标签属于 $\{+i,-k\}$ 就点亮它，其条件亮灯概率为 $(31+86\eta)/128$。这两个标签正好是 $b_q^2-n_q>0$ 的全部位置，故在完全退相干与完全相干两端，成功样本上这个二值仪表的概率差 $43/64$ 达到完整末端分布的总变差。用全体试次做分母，记录“成功且亮灯”，差值相应为 $43/8192$。这里可见性取决于保存哪一位末端信息，也取决于成功样本如何归一化。相等的总点击率是这 128 行的精确算术性质。

<a id="joint-probe-arc-smooth-gate-prime-square-bias"></a>

**平滑地选取三爻符号时，黎曼显式公式能预测两拍旋子返回率的偏差吗？** `MODEL` 两拍地址依次为 $(L,R)$、$(R,L)$。在纵标 $\gamma$ 上，给素数 $p$ 的符号取值 $\pm1$，条件均值设为 $c_p=\cos(\gamma\log p)$，即取正号的概率为 $(1+c_p)/2$。这是一种可调的随机读出。记左右三爻的三对符号乘积为 $d_1,d_2,d_3$。末态回到 $+1$ 恰好要求三个 $d_i$ 全相同，因为两个旋子的虚部必须平行。回到 $+1$ 的指标等于 $(1+d_1d_2+d_1d_3+d_2d_3)/4$。余弦在正负纵标上的取值相同。用 $N(T)$ 表示高度 $T$ 以内的正纵标数，按解析重数计；下文对各行的条件返回概率取等权平均。

`ARGUED` 先给左卦的三爻分配素数 $2,3,5$，右卦为 $7,11,13$，给定 $\gamma$ 后六次随机取号独立。每个非恒定期望项都是四个不同素数余弦的乘积。展开成指数后，各项频率为 $\lambda=\sum_{j=1}^4\pm\log p_j$。唯一分解给出 $\lambda\ne0$，且 $x=\exp|\lambda|$ 不是素数幂。用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)将[附录 C.1 的 Landau 和](appendix-c.md)除以 $\sqrt x$。对每个固定的非共振 $x$，最近素数幂给出的振荡积分有界，余项为 $O_x(\log^2 T)$。因 $N(T)\sim T\log T/(2\pi)$，六枚不同素数的平均返回概率为 $1/4+O(\log T/T)$。

仅改变取号方式即可留下素数平方的贡献。第一对直接共用一个符号，令 $d_1=1$。第二对由两个独立取号器共读素数 $p=2$ 的同一相位；第三对各读 $q=3,r=5$，这些取号器在给定 $\gamma$ 后独立。条件返回概率化为 $(1+c_p^2)(1+c_qc_r)/4$。由于 $c_p^2=(1+\cos(2\gamma\log p))/2$，唯一非恒定的素数幂共振是 $x=p^2$，系数为 $1/8$。故第二种制备的平均返回概率为

$$
\frac38-\frac{\log p}{16\pi p}\frac{T}{N(T)}
   +O\!\left(\frac{\log T}{T}\right).
$$

在 $p=2$ 时，以 128 位区间算术计算前 128 个正纵标的条件返回概率，两种平均值分别落在 $(0.246910,0.246912)$ 与 $(0.368944,0.368946)$。这里的样本量以零点行数计，重复取号的随机性已在每行内求了期望。

<a id="joint-probe-arc-swapped-prime-conjugate-optimal-probe"></a>

**两拍交换地址后，哪一根探针最能读出共轭零点留下的方向差？** `MODEL` 在[两拍交换左右卦的实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-clocks-reused-trigram-returns)中，用前六个素数给同一正零点编出 $L,R$。分别用这枚零点与其共轭另做一次制备。假定各个 $\gamma\log(p)/\pi$ 均非整数，则换 $\gamma$ 为 $-\gamma$ 使每一比特翻转，三爻旋子变为各自的共轭。固定带符号的四元数标架。要在一对已知候选之间辨认所用零点的符号，只准读取一个实数 $\langle a,\operatorname{Im}q\rangle$，其中单位方向 $a$ 对全部地址相同。

`ARGUED` 两个候选末态分别为 $C=RLR^{-1}L^{-1}$ 与 $C'=R^{-1}L^{-1}RL$。它们分别是 $(RL)(R^{-1}L^{-1})$ 和反序乘积，彼此共轭，实部始终相等。在全部 64 个 $(L,R)$ 中，16 对给出同一末态，24 对给出互为负号的纯虚末态，余下 24 对落在不同坐标轴。可直接对八组符号三元组的两个独立选择，用前述整数四元数乘法复算。非零的虚部差全部是 $\pm2e_i$ 和 $\pm e_i\pm e_j$（$i<j$），其中每个带符号的单轴差出现四次，每个带符号的双轴差出现两次。在前 128 个正零点上，逐项以区间算术确认六枚素数的相位都严格避开比特边界。这三类的实测行数依次为 $24,53,51$。

对 $a$ 的坐标绝对值重新排序，写为 $0\le x\le y\le z$。要让所有不重合的候选都至少相隔 $d$，必须有 $2x\ge d,\ y-x\ge d,\ z-y\ge d$；差向量的完整清单也保证这三个条件充分。平方相加给出 $1\ge(1^2+3^2+5^2)d^2/4$，方向 $a=(1,3,5)/\sqrt{35}$ 达到最大值 $d=2/\sqrt{35}$。故对任何一对不同候选，单个标量读数的绝对误差严格小于 $1/\sqrt{35}$ 即可辨认符号；到该误差时最近两读数的中点变得含混。这项解码以已知候选地址和有符号参照为条件。

<a id="joint-probe-arc-dark-port-best-memory-bit"></a>

**记录哪一位路径信息，才能使六十四门的全暗端口最亮？** `MODEL` 在[两拍等时的暗端口](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-swapped-gates-dark-port)中，64 个地址等幅制备，每行相位 $w_j$ 为左右三爻六个符号的乘积。末端 $q$ 收到 $n_q$ 行，其中正负相位各半。观察者将一个确定的地址比特 $m_j\in\{+1,-1\}$ 复制到两个正交记忆态，保留全部试次。在记忆未被读取时对地址寄存器作原来的等幅投影。记录行为只复制比特，不另加相位。

`ARGUED` 对每个终点，原有带符号行和为零。令 $t_q=\sum_{j\to q} w_jm_j$。两个记忆分支内的带符号行和分别为 $t_q/2,-t_q/2$，因此总点击率是

$$
P(m)=\frac{1}{2\cdot64^2}\sum_q t_q^2
 \ \le\ \frac{1}{2\cdot64^2}\sum_q n_q^2=\frac5{64}.
$$

等号恰好要求对每一个终点都存在符号 $s_q$ 使 $m_j=s_qw_j$ 对所有到达该点的行成立。这样一个比特就能达到上界。完整复制六位地址时，每一行都有自己的记忆标签，总点击率为 $1/64$；粗细不同的记忆分别保留了不同的路径干涉项。

若只容许读取六个地址位中某些位的奇偶性，忽略固定的整体翻转，一共有 63 种非空选择。把每个选择的符号乘积代入 $t_q$，所得点击率 $0,1/256,1/128,1/64,3/128,5/128,5/64$ 依次出现 $20,24,6,6,3,3,1$ 次。复算时枚举两组三爻的全部符号，按交换子 $q=RLR^{-1}L^{-1}$ 分组，对每个掩码累加 $w_jm_j$ 即可。单独记录六爻中的任意一爻，端口都保持全暗；记录六爻的总奇偶性达到唯一的奇偶读数最大值。

<a id="joint-probe-arc-common-endpoint-clock-reconstruction"></a>

**只读到达终点的钟，能否恢复途中何时沿哪个方向变慢？** `MODEL` 在[八分球钟实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-octant-clock-metric)的固定实验室标架上取空间均匀、随时间变化的度规：$A=1,b=0,C(t)=\operatorname{diag}(1+d(t),1-d(t),1)$。设 $d$ 连续、以 $T$ 为周期、$|d|<1$，$0<s<1/\sqrt3$。在时长 $T$ 的每次重复制备中，用速度 $s e_1$ 走一个长为 $T/2$ 的可移动时间窗，窗外用 $s e_2$；时间窗在模 $T$ 的圆上从 $c$ 开始。若窗跨过零点，就在同一次实验的开头和末尾沿第一轴走。所有路线从原点出发并到达同一事件 $(T,sT/2,sT/2,0)$。记末钟总固有时为 $R(c)$。实验需要可重现的度规时程和标定过的实验室切换时刻。

`ARGUED` 置 $a=1-s^2$，两轴钟率为 $f_1(t)=\sqrt{a-s^2d(t)}$ 和 $f_2(t)=\sqrt{a+s^2d(t)}$，记 $r=f_1-f_2$。则

$$
R(c)=\int_0^T f_2(t)\,dt+\int_c^{c+T/2}r(t)\,dt,\qquad
R'(c)=r(c+T/2)-r(c).
$$

若各向异性每半周期反号，即 $d(t+T/2)=-d(t)$，则 $r(c)=-R'(c)/2$。由 $f_1^2+f_2^2=2a$ 和 $f_1^2-f_2^2=-2s^2d$ 可直接反解

$$
d(c)=\frac{R'(c)}{2s^2}\sqrt{a-\frac{R'(c)^2}{16}}.
$$

因此只要知道精确的全体末钟读数 $R(c)$，就可逐点恢复这种反号的时程。所有八分球方向 $s\epsilon$ 的瞬时平方钟率却始终是 $1-3s^2$，与 $d$ 无关。

半周反号是一项实质性条件。任取 $0<d_0<1$，两种时程 $d(t)=\pm d_0\sin(4\pi t/T)$ 具有半周期 $T/2$。每个移动窗都包括 $r$ 的一个完整周期，而两种时程在这个周期上只相差一次平移，故两者的 $R(c)$ 完全相同且不随 $c$ 改变。这个对照把已知端点、终点钟读数与中途速率的可辨识范围分开了。

<a id="joint-probe-arc-octant-clock-optimal-diagonal-recovery"></a>

**补测两个方向的钟时，怎样使对角度规误差最小？** `MODEL` 在[八分球钟标定](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-octant-clock-metric)中，先把静止钟与八个原有平方钟率视为精确。余下参数是空间度规对角线的扰动 $h=(h_1,h_2,h_3)$，$h_1+h_2+h_3=0$。两次补测的实验室速度都取固定模长 $s>0$，允许任意方向且均在类时域。对两个平方钟率组成的向量，容许欧氏误差至多为 $\epsilon$。以欧氏范数衡量重建出的 $h$ 的误差。

`ARGUED` 对方向 $u$ 置 $\alpha_i=u_i^2$；第二个方向给出 $\beta_i$。两行都是概率向量。补测的扰动读数为 $-s^2(\alpha\cdot h,\beta\cdot h)$。在单位迹零平面上，这个映射的最小增益至多是 $s^2/\sqrt3$。理由是每个概率向量至多一个坐标严格大于 $2/3$，故必有某坐标 $j$ 在两行中都不超过 $2/3$。取单位迹零向量 $h=(3e_j-\mathbf1)/\sqrt6$，两项内积的绝对值都至多 $1/\sqrt6$。选两个不同的坐标轴补测时，在基 $(1,-1,0)/\sqrt2,(1,1,-2)/\sqrt6$ 中（取轴一和二），去掉 $s^2$ 后的两个奇异值是 $1,1/\sqrt3$，这个上界可达。

因此全部两方向设计中，最好的逆误差因子是 $\sqrt3/s^2$。对轴向选取，通过反演可保证误差至多 $\sqrt3\,\epsilon/s^2$。沿最小奇异方向取两个对称的小度规扰动，两个误差球在读数中点相交，说明这个局部界是精确的。最优选择也可以是斜向的：令两方向的坐标平方分别为 $(0,t,1-t)$ 与 $(0,1-t,t)$，$0\le t\le1$。在迹零平面上，去掉 $s^2$ 后的奇异值为 $1/\sqrt3,|2t-1|$；只要 $|2t-1|\ge1/\sqrt3$，它们达到同一最优精度。

<a id="joint-probe-arc-prime-clock-octant-design-frequency"></a>

**用共轭零点与用一对正交方向补测局部钟，能得到同样的度规信息吗？** `MODEL` 在[八分球钟的两方向补测](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-clock-optimal-diagonal-recovery)中，设静止和八个原读数精确，实验室补测速率的模长固定为 $s$，仅余空间对角线的迹零部分待定。给定非平凡零点的正纵标 $\gamma$ 和素数 $p$，令 $\theta=\gamma\log p$，取单位方向 $u(\theta)=(0,\cos\theta,\sin\theta)$。若第二方向用共轭纵标得到的 $u(-\theta)$，则两方向的坐标平方逐一相同，补测至多给出一个独立方程。若在同一平面改用 $u(\theta+\pi/2)$ 配对，两个坐标平方互换。

`ARGUED` 正交配对的两个奇异值为 $s^2/\sqrt3$ 和 $s^2|\cos(2\theta)|$。当且仅当 $\cos^2(2\gamma\log p)\ge1/3$ 时，它达到所有两方向方案中最好的逆误差因子 $\sqrt3/s^2$。沿正纵标按解析重数计数，依据[书中的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[固定频率的素数钟等分布](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-proper-time-prime-snapshot-probability)，对每个固定素数，达到最优的极限比例为 $P=2\arccos(1/\sqrt3)/\pi$。两个不同素数的相位联合均匀，角度边界为零测集。若在读钟前按已知纵标从素数二、三中选择较好的配对，每行仍只做两次补测，达到最优的极限比例升为 $1-(1-P)^2$，约为 $0.84647$。

`CERT` 取 python-flint 的 128 位工作精度，用 `acb.zeta_zeros(1, 129)` 确认高度 284 包含前 128 个正纵标。对前 128 项及 $p=2,3$ 用区间算术判断 $\cos^2(2\gamma\log p)-1/3$ 的符号，256 个区间到零的距离均大于 $0.00247$。两素数都达到最优的有 44 行，只素数二达到的 32 行，只素数三达到的 36 行，两者都未达到的 16 行。因此可在 112 行上选得最优配对。这里用零点相位选择方向；钟率依然来自所测的局部度规。

<a id="joint-probe-arc-all-half-route-clock-equivalence"></a>

**允许把半段沿第一轴的时间拆成许多段，所有共端点路线合起来还会漏掉什么？** `MODEL` 在[移动时间窗的终点钟](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-common-endpoint-clock-reconstruction)中保留相同的度规、速度和终点，允许任意连续的 $T$ 周期时程 $|d(t)|<1$。把第一轴使用的时段换成有限个区间的并 $S\subset[0,T]$，总长度恒为 $T/2$，其余时间沿第二轴行进。记钟率差为 $r=f_1-f_2$，两率之和在一周期的积分为 $H=\int_0^T(f_1+f_2)\,dt$。每条路线都有配对路线 $S^c$。

`ARGUED` 对各个拼接顺序，末钟的精确读数都是

$$
R(S)=\frac H2+\int_0^T\left(\mathbf1_S(t)-\frac12\right)r(t)\,dt .
$$

两种时程在所有这些路线上的读数逐一相等，当且仅当它们的 $H$ 相同且 $r$ 相差一个常数。加上互补路线的读数就得到 $H$。要比较时刻 $t,u$，取分别位于两处的等长度小区间 $I,J$，再在两者之外选相同的有限区间并 $E$ 使 $E\cup I$ 和 $E\cup J$ 的总长均为 $T/2$。相减后除以小区间长度，令长度趋零，得到 $r(t)-r(u)$。连续性给出端点的单侧值。反向判断由公式中权函数的积分为零直接得到。

即使没有规定半周反号，这里至多还剩两种完整的度规时程。选定 $t_0$，由各段交换确定 $r_0(t)=r(t)-r(t_0)$。设 $a=1-s^2$，则任意可行常数 $c$ 必满足

$$
H=\int_0^T\sqrt{4a-(r_0(t)+c)^2}\,dt .
$$

因为 $f_1^2+f_2^2=2a$，右侧就是正的两率之和的积分。可行 $c$ 落在一个区间内，上式右侧作为 $c$ 的函数严格凹，故同一高度至多有两个解。每个解唯一给出 $d=-r\sqrt{a-r^2/4}/s^2$。两种可能确能出现：恒定时程 $d=\delta$ 与 $d=-\delta$（$0<\delta<1$）使所有这些末钟逐一相同。在 $t_0$ 再读一次沿第一轴的瞬时钟率即可确定 $d(t_0)$ 和 $c$，从而恢复整段时程。

<a id="joint-probe-arc-clifford-common-endpoint-clock-carrier"></a>

**共端点的两轴钟实验能否放在克利福德环面上，并回到同一条霍普夫纤维？** `MODEL` 在单位球面 $S^3\subset\mathbb C^2$ 上取 $q=(e^{i\alpha},e^{i\beta})/\sqrt2$，初态 $q_0=(1,1)/\sqrt2$。取 $0<s<1/\sqrt3$。在 $S\subset[0,T]$ 的各时段，令 $(\dot\alpha,\dot\beta)=(\sqrt2s,0)$；在补集令其为 $(0,\sqrt2s)$，两个集合各占总时长的一半。每一段均为环面坐标圆上的弧。时空度规取 $-dt^2+h_t$，其中 $h_t$ 是 $(1+d(t))|dz_1|^2+(1-d(t))|dz_2|^2$ 在球面切空间上的限制，$d$ 连续且 $|d|<1$。[§38.18 的克利福德与霍普夫几何](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 置 $\theta=sT/\sqrt2$。每条路线的两个相位角都增加 $\theta$，旋子精确到达同一末态 $e^{i\theta}q_0$。在 $H(q)=(2\Re(z_1\bar z_2),2\Im(z_1\bar z_2),|z_1|^2-|z_2|^2)$ 下，投影在赤道，其相位 $\alpha-\beta$ 有零净增量，闭合且绕数为零。标准圆球霍普夫联络 $A_0=\Im(\bar z_1dz_1+\bar z_2dz_2)$ 在环面上等于 $(d\alpha+d\beta)/2$。因此 $A_0(\dot q)=s/\sqrt2$ 在每个运动段恒定，积分为 $\theta$。两种圆弧方向的瞬时固有时率分别为 $\sqrt{1-s^2-s^2d(t)}$ 和 $\sqrt{1-s^2+s^2d(t)}$，按其运行时段积分即得到[共同终点的钟记录](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-common-endpoint-clock-reconstruction)。

还可以用 $h_t$ 来指定另一种水平输运。取纤维生成元 $V=(iz_1,iz_2)$，在空间方向置 $A_d=h_t(V,\cdot)/h_t(V,V)$，在实验室时间方向置 $A_d(\partial_t)=0$。环面上 $h_t(V,V)=1$，因而沿路径有

$$
\int A_d=\theta+\frac{s}{\sqrt2}\int_0^T(2\mathbf1_S(t)-1)d(t)\,dt .
$$

从 $q_0$ 出发沿同一投影的水平提升在 $e^{-i\int A_d}q(T)$ 结束。在这个模型中，可以比较旋子端点、投影绕数、所选联络给出的水平提升相位，以及随身钟沿路线积累的固有时。实验若要读取水平相位，还需一个标定过的相位参照以及与其比较的操作。

## 直角转向的时钟与霍普夫相位 {#joint-probe-clifford-clock-and-hopf-phase}

<a id="joint-probe-arc-clifford-one-two-turns-clock-and-transport"></a>

**一条路线拐一次直角，另一条拐两次：同钟和同输运能否各自单独成立？** `MODEL` 使用[克利福德环面的两组坐标圆弧](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)，第一轴运行的时间集合分别取 $S_1=[0,T/2]$ 和 $S_2=[0,T/4]\cup[3T/4,T]$。第一条路线先走第一轴再走第二轴；第二条依次走第一、第二、第一轴。两轴对每一时刻的空间度规 $h_t$ 都正交，故这两条分段光滑路线在开时间段内分别有一次、两次直角转向。两者在相同的实验室时刻走到同一旋子；标准圆球霍普夫联络的积分也相同。

`ARGUED` 两个时序的差只发生在 $I=[T/4,T/2]$ 与 $J=[3T/4,T]$，各长 $h=T/4$。令 $a=1-s^2$、$g(v)=\sqrt{a-s^2v}-\sqrt{a+s^2v}$。第一条减第二条的固有时差为 $\int_I g(d)-\int_J g(d)$，度规所定联络积分之差为 $\sqrt2s(\int_I d-\int_J d)$。固定 $0<c<1$ 和 $0<\eta<\min(c,1-c)$，令 $J$ 上的时程为 $d(t)=c+\eta\sin(2\pi(t-3T/4)/h)$。

先令 $I$ 和其余时间上的 $d=c$。两区间的 $d$ 均值同为 $c$，所以度规联络给出相同的水平末端。因 $g$ 在 $(0,1)$ 上严格递减且严格凹，$J$ 上 $g(d)$ 的均值严格小于 $g(c)$。这一次，两只随身钟给出不同的读数。

再保留 $J$ 的时程，在 $I$ 上用常值 $c_*$，使 $g(c_*)$ 等于 $J$ 上 $g(d)$ 的均值。单调性及严格凹性保证恰有一个 $c<c_*<c+\eta$。在其余两个时间段连续连接 $c$ 与 $c_*$，使时程以 $T$ 为周期。这样两条路线严格同钟，却有非零的联络积分差 $\sqrt2 s h(c_*-c)$。取 $\sqrt2 s h\eta<2\pi$ 即可保证水平末端连模 $2\pi$ 也不同。这两种制备给出同一对正交转向路径上，固有时与所选输运各自独立的可检验条件。

<a id="joint-probe-arc-common-endpoint-phase-noise"></a>

**相位只有有限精度时，交换两段短圆弧能把局部时程读到多准？** `MODEL` 在[克利福德环面的水平输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)中，设 $d$ 在一个周期的时间圆上为 $L$-Lipschitz，$L>0$。用一次独立钟标定给出 $d(t_0)$ 的精确值。每条路线的水平末端相位有至多 $\delta$ 弧度的圆周误差。取分别以 $t,t_0$ 为中心的两个不相交时间窗 $I,J$，各长 $h$。选两条共端点路线，第一轴的时间集合仅交换 $I$ 与 $J$，总长度仍为 $T/2$。

`ARGUED` 选择相减的定向后，两条路线的真实相位差等于 $\sqrt2 s\int_I d-\sqrt2 s\int_J d$ 模 $2\pi$。因 $|d|<1$，在 $2\sqrt2s h+2\delta<\pi$ 时，主值可解出真实小角及至多 $2\delta$ 的读数误差。用相位差除以 $\sqrt2 s h$ 并加回 $d(t_0)$。每个居中窗的平均值和中心值之差至多是 $Lh/4$，故得到的 $d(t)$ 有绝对误差界

$$
\frac{\sqrt2\,\delta}{s h}+\frac{Lh}{2}.
$$

若 $h=(2\sqrt2\,\delta/(sL))^{1/2}$ 符合窗口分离、大小及解缠条件，此界成为 $2^{3/4}\sqrt{L\delta/s}$。它适用于固定的两个不同时间点和足够小的正角误差。

对这一测量协议，平方根阶无法被一个统一的更小阶替代。以零时程为参照，在远离 $t_0$ 处取一个峰高 $x$、两侧斜率绝对值 $L$ 的三角脉冲，底宽 $2x/L$、面积 $x^2/L$。对每条容许路线，其相位变化至多 $s x^2/(\sqrt2 L)$。取 $x=(2\sqrt2 L\delta/s)^{1/2}$，并令 $\delta$ 足够小使脉冲可容纳且 $x<1$。全部路线的两组相位读数逐一相距至多 $2\delta$，故可同时报告各对角度的中点。两种时程在 $t_0$ 的钟标定相同，在峰处却相差 $x$，任一估计器在其中一种情形有至少 $x/2$ 的误差。本下界使用全部水平相位与一次局部钟标定这组数据。

<a id="joint-probe-arc-joint-clock-hopf-phase-history"></a>

**在同一条霍普夫纤维上会合，同时读随身钟和水平输运，能否确定沿途的整体时程？** `MODEL` 采用[克利福德环面的双圆弧路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)，对每个长度为 $T/2$ 的有限区间并 $S$ 测量两项数据：末钟 $R_d(S)$ 和度规所定联络的水平末端相位 $U_d(S)\in U(1)$。允许相位只读到模 $2\pi$。实验室时程和标定速度 $s$ 在每次制备中复现。令 $\sigma_S=2\mathbf1_S-1$、$a=1-s^2$、$g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$。连续时程 $d$ 的值在 $(-1,1)$ 内。

`ARGUED` 给出相同全部两类记录的两个时程若有一个非常数，两者必逐时刻相等。证明可用短区间的交换。令两条设置除等长小区间 $I,J$ 的一次互换之外完全相同，比较两时程各自的水平相位之比。依据环面上的联络公式，若两时程 $d,\tilde d$ 数据相同，则

$$
\sqrt2s\left(\int_I(d-\tilde d)\,dt-\int_J(d-\tilde d)\,dt\right)
 \ \in\ 2\pi\mathbb Z .
$$

区间长度趋零时左侧趋零，足够短时它只能为零。除以长度取极限可知 $\tilde d=d+k$，$k$ 为常数。对同两条设置相减末钟读数，完全相同的交换论证又给出 $g(\tilde d)-g(d)$ 为常数。

非常数连续 $d$ 的值域包含一段具有内点的区间，因而 $g'(x+k)=g'(x)$ 在该区间的内点成立。这里 $g'(x)=-s^2[(a-s^2x)^{-1/2}+(a+s^2x)^{-1/2}]/2$ 随 $|x|$ 严格递减。在整段上 $|x+k|=|x|$ 只能有 $k=0$。若 $d$ 恒定，各半程对输运贡献的各向异性项抵消，末钟之和由 $\sqrt{a-s^2d}+\sqrt{a+s^2d}$ 确定，其值随 $|d|$ 严格下降。此时 $d$ 与 $-d$ 给出完全相同的联合记录，除此之外没有别的时程。辨识结果要求能改变路线、获取全部这些精确读数；其中一项是角相位，论证直接处理了它的缠绕。

<a id="joint-probe-arc-clifford-two-turn-algebraic-witness"></a>

**一次与两次直角转向的钟差、相位差，能给出带单位标定的精确数值吗？** `MODEL` 取[同一克利福德环面上的两条路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-one-two-turns-clock-and-transport)，用实验室时间单位标定 $T=4$、基准速度 $s=1/2$。两段不同的时间窗是 $I=[1,2]$ 与 $J=[3,4]$。在 $J$ 上，从 $d=1/2$ 匀速升至 $3/4$，再匀速降至 $1/4$，最后升回 $1/2$，三段斜率的绝对值均为一。于是 $d$ 在 $[1/4,3/4]$ 上的停留时间密度恒为二。定义 $g(v)=(\sqrt{3-v}-\sqrt{3+v})/2$。

`ARGUED` 对 $J$ 直接积分，钟率差的均值为

$$
m=2\int_{1/4}^{3/4}g(v)\,dv
=\frac{11\sqrt{11}+13\sqrt{13}-27-15\sqrt{15}}{12}.
$$

若 $I$ 上置 $d=1/2$，则两条路线的度规联络积分差为零，第一条减第二条的钟差为 $g(1/2)-m$。若 $I$ 上改置 $d=x_*=-2m\sqrt{3-m^2}$，则 $g(x_*)=m$，两只钟严格相同，联络积分差为 $(x_*-1/2)/\sqrt2$ 弧度。两种制备均可在 $[0,1]$ 和 $[2,3]$ 上作线性连接，使整个度规时程连续且首尾相接；这些连接段对路线间的两个差值都没有贡献。

`CERT` 将上述根式以 128 位区间算术求值，得到 $0.00013097<g(1/2)-m<0.00013099$，$0.50044893<x_*<0.50044896$，以及 $0.00031744<(x_*-1/2)/\sqrt2<0.00031747$。因此以已标定的绝对钟读数辨认第一种制备中的两条候选路线时，单次误差小于钟差的一半足以保证区分。对第二种制备使用有参照的水平相位读数，同一判据以相位差的一半为阈值。

<a id="joint-probe-arc-finite-grid-three-turn-reconstruction"></a>

**把一拍切成有限格，怎样从终点相位重建每格的平均度规差？** `MODEL` 在[同端点环面实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)中，把 $T$ 等分为 $2N$ 格，$N\ge2$，格长 $\Delta=T/(2N)$。从零编号，以 $D_i$ 记第 $i$ 格内 $d(t)$ 的平均值。各次实验共享一个未知的相位零点，观测量取两次终点相位之差。选定相位方向使交换第一轴时间格 $i\to j$ 所得角增量为 $\sqrt2s\Delta(D_j-D_i)$。若每个相位的角误差至多 $\eta$，且 $2\sqrt2s\Delta\max_i|D_i|+2\eta<\pi$，每次交换的主值都能读出正确的实数分支。

`ARGUED` 做两组实验，每次在指定格走第一轴，其余时间走第二轴。第一组为滑动半窗 $W_k=\{k,\ldots,k+N-1\}$，$0\le k\le N$。从 $W_i$ 移到 $W_{i+1}$ 测得 $D_{i+N}-D_i$。第二组以 $r=N-1$ 为参考格，取 $Q_j=(W_0\setminus\{r\})\cup\{N+j\}$，$0\le j<N-1$。从 $W_0$ 移到 $Q_j$ 测得 $D_{N+j}-D_r$。这里每个角差都除以 $\sqrt2s\Delta$。两组共 $2N$ 个设置，每条路线至多三次转向，与原来路径有同一旋子终点和同一实验室总时间。

把格当作顶点，所测的 $2N-1$ 个差构成一棵树。每个后半拍顶点都直接连到 $r$，其中末格通过第一组的最后一次交换连到 $r$。每个其余的前半拍顶点都连到自己的后半拍对应点。因此从 $r$ 最多经过两条边便能恢复每个 $D_i-D_r$，逐格误差至多 $4\eta/(\sqrt2s\Delta)$。在只读相位差的实验中，$K$ 个设置至多给出 $K-1$ 个独立实对比，而全部格平均差有 $2N-1$ 维。在任何可局部解缠的开集内至少需要 $2N$ 个设置。取 $N=32$ 得到一项具体的 64 格设计，任意格内波形只通过其平均值进入读数。

<a id="joint-probe-arc-clifford-clock-quadratic-invisibility"></a>

**共端点时钟与相位能唯一辨认时程时，有限精度能否统一保证辨认？** `MODEL` 对连续非恒定时程，上文已用相位和钟的联合读数证明精确观测的单射性。对于常值时程，读数保留正负歧义。 在[同一霍普夫纤维的联合读数](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-joint-clock-hopf-phase-history)中取 $u(t)=\cos(2\pi t/T)$。固定 $0<c<1$，比较两个光滑、非常数的度规时程 $d_\pm(t)=\pm c+\epsilon u(t)$，其中 $0<\epsilon<1-c$。仍用第一轴占半个总时长的所有有限区间并 $S$。记 $a=1-s^2$、$g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$，用钟读数的上确界差比较两种制备。

`ARGUED` 所有度规联络的末端相位在这两种制备间逐条相同，因为 $\int_0^T(2\mathbf1_S-1)\,dt=0$ 消掉了恒定差 $2c$。两轴钟率之和是 $d$ 的偶函数。由 $u(t+T/2)=-u(t)$，两制备的钟率之和在整个周期上的积分精确相等。因而每条路线的钟差等于 $\int_0^T(\mathbf1_S-1/2)[g(c+\epsilon u)+g(c-\epsilon u)]\,dt$。固定 $c,s,T$ 并令 $\epsilon\downarrow0$，方括号内的函数一致展开为 $2g(c)+g''(c)\epsilon^2 u^2+O(\epsilon^4)$。常数项被权函数消去；又因 $u^2=(1+\cos(4\pi t/T))/2$，有

$$
\sup_{|S|=T/2}|R_{d_+}(S)-R_{d_-}(S)|
 =\frac{T|g''(c)|}{2\pi}\epsilon^2+O(\epsilon^4).
$$

取 $\cos(4\pi t/T)>0$ 的时段即达到二阶项的最大值；这是容许的有限区间并。对 $c>0$ 有 $g''(c)<0$，故二阶系数非零。两种时程本身始终相差 $2c$。所以当允许非常数时程任意逼近常值时，全部精确记录的可辨识性并不给出统一的有限误差恢复界。在此例中相位通道完全重合，最灵敏的终点钟差只按变化振幅的平方出现。

<a id="joint-probe-arc-three-turn-clock-and-phase-sufficiency"></a>

**同端点实验至少要允许几次直角转向，才能辨认每个连续的非恒定度规时程？** `MODEL` 在[克利福德环面的钟与相位实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-joint-clock-hopf-phase-history)中，每条路共走实验室时间 $T$，沿两条正交坐标线各走 $H=T/2$。取 $0<s<1/\sqrt2$、连续 $|d(t)|<1$，令 $S$ 为走第一轴的时间集。只数出发和到达之间的转向。实验员可以在各次重复中改变转向的时刻，读取终点固有时及有共同相位基准的水平输运。三次是精确读数下的最小转向上限。

`ARGUED` 设 $d,\tilde d$ 的全部读数相同。对相位取 $f=\tilde d-d$，对钟取 $f=g(\tilde d)-g(d)$，其中 $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$。在任一连续改变的路径族内，两次设置的读数相减，给出 $\int_S f(t)\,dt$ 与设置无关。相位的比例系数绝对值为 $\sqrt2s$，模 $2\pi$ 的读数足以推出该结论，因为连续变化的整数绕数只能恒定。沿第一轴连续走 $[b,b+H]$ 最多转两次。对起点 $0<b<H$ 求导得到 $f(b+H)=f(b)$。故任一盲区时程差在整个观测区间内以 $H$ 为周期延拓。

取 $0<a<H$，再走三次转向的路径

$$
S(a,b)=[0,a]\cup[b,b+H-a],\qquad a<b<a+H .
$$

对 $b$ 求导得 $f(b+H-a)=f(b)$。此处 $b$ 走过完整的半周期，故周期延拓后的 $f$ 对每个 $0<a<H$ 都具有周期 $H-a$，连续性给出 $f$ 恒定。相位因此确定 $\tilde d=d+k$，钟又给出 $g(d+k)-g(d)$ 恒定。若 $d$ 非恒定，其值域含有开区间，在该区间上 $g'(x+k)=g'(x)$。$g'$ 随 $|x|$ 严格递减，故 $k=0$。常值时程仅余 $d$ 与 $-d$ 的符号歧义，终点钟确定其绝对值。

为何两次仍不够？取 $d_\pm(t)=\pm\epsilon\sin(4\pi t/T)$，$0<\epsilon<1$。至多两次转向时，$S$ 或其补集总是一段长度 $H$ 的区间。两个时程的相位修正均为零，钟读数也相同，因为完整半周期内积分的两种轴向速率在换号时正好互换。改用 $S=[0,T/4]\cup[T/2,3T/4]$，两时程对度规联络积分的修正分别为 $\pm\sqrt2s\epsilon T/\pi$。取 $\epsilon$ 足够小便能在圆值相位上读出差别。此结果给出每条路径的转向数上限，恢复任意连续时程仍使用一族精确实验。

<a id="joint-probe-arc-prime-square-one-two-turn-holonomy"></a>

**可否用一次与两次直角转向的水平相位差，在固定整数频率的高度极限中辨认素数幂？** `MODEL` 在[克利福德环面的共端点路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-clifford-common-endpoint-clock-carrier)上，分别用 $S_1=[0,T/2]$ 与 $S_2=[0,T/4]\cup[3T/4,T]$ 走第一轴，补集走第二轴。令一次与两次转向的时序在每行都相同。以已知正零点纵标 $\gamma$ 和固定整数 $m\ge2$ 设定度规参数

$$
d_\gamma(t)=\epsilon\cos(2\pi t/T-3\pi/4+2\gamma\log m),\qquad 0<\epsilon<1 .
$$

这是由零点选择的一组实验输入。用同一相位参照读取水平末端，将符号标定为第一条减第二条的度规联络积分，记作 $\Delta_\gamma$。

`ARGUED` 两时序仅交换 $I=[T/4,T/2]$ 和 $J=I+T/2$。在 $J$ 上调制反号，而 $I$ 的中心位于 $3T/8$。直接积分得

$$
\Delta_\gamma=\sqrt2s\left(\int_I d_\gamma-\int_J d_\gamma\right)
=\frac{2s\epsilon T}{\pi}\cos(2\gamma\log m).
$$

当 $2s\epsilon T/\pi<\pi$ 时，主值相位读数就给出该带符号实数。两条路线在每一行都到达同一旋子，标准圆球联络的相位差为零。

现在用高度 $X$ 归一化，按解析重数计入 $0<\gamma\le X$。利用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在[附录 C.1 的显式公式](appendix-c.md)中取固定 $x=m^2$、除以 $m$ 并取实部，得到

$$
\frac1X\sum_{0<\gamma\le X}\Delta_\gamma
=-\frac{s\epsilon T}{\pi^2m}\Lambda(m)
+O_{m,s,\epsilon,T}\!\left(\frac{\log^2 X}{X}\right).
$$

当 $m$ 是素数幂时共振积分等于 $X$，当 $m$ 含至少两个不同素因子时最近素数幂的积分有界。取 $s=\epsilon=1/2,\ T=2\pi$，此时标定后两路线的相位差振幅恰为一弧度。用[已核验的高度归一化门对比量 $D_m(284)$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-rotor-prime-power-height-contrast)乘以 $-4$，在 $m=2$ 时相位和除以高度约为 $-0.05526$，在 $m=6$ 时约为 $0.00351$。相应极限分别为 $-\log2/(4\pi)$ 和零。这里零点驱动可标定的度规时程，推得的是这套输运协议中的相位信号。

<a id="joint-probe-arc-three-turn-minimum-dwell-invisible-intervals"></a>

**若每次转向后都必须沿选定方向走满一段时间，哪些时刻的度规差还能辨认？** `MODEL` 在[至多三次转向的同端点实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-three-turn-clock-and-phase-sufficiency)中，令每条直线方向的运动段，包括首段和末段，都至少持续 $h>0$。每轴总时长仍为 $H=T/2$，取 $h<H/2$。对第一轴起步的三转向路线，四段时长依次是 $a,c,H-a,H-c$，其中 $a,c$ 可在 $[h,H-h]$ 内独立变化。沿另一轴起步只交换轴名。

`ARGUED` 设两连续时程的终点相位在所有允许路线上相同，记其差为 $f$。第一轴时间集为 $[0,a]\cup[a+c,H+c]$。在参数矩形内连续变动时，模 $2\pi$ 的相位等式使下式保持恒定。

$$
F(a,c)=\int_0^a f(t)\,dt+\int_{a+c}^{H+c}f(t)\,dt .
$$

两偏导为零给出 $f(a)=f(a+c)=f(H+c)$。由于 $a,c$ 可独立选择，在所有能发生转向的时刻

$$
K_h=[h,H-h]\ \cup\ [2h,2H-2h]\ \cup\ [H+h,2H-h]
$$

上，$f$ 都取同一个常数。端点处用连续性。滑动半窗的两次转向和单独的中点转向已落在此并集内。因此相位确定 $K_h$ 上各时刻之间的度规差。当 $h\le T/6$ 时三个区间首尾相接或重叠，得到完整的 $[h,T-h]$。当 $T/6<h<T/4$ 时，中间又出现两个开隙 $(H-h,2h)$ 和 $(2H-2h,H+h)$。

每条允许路线在 $K_h$ 的每个补区间内始终沿同一轴运动。在任一这样的开隙内选一个有紧支撑的非对称光滑脉冲 $d$，把脉冲在该隙内作时间反转，并在其余时间保持相同。新旧时程逐点有差异，但该隙上的 $\int d$ 和两轴固有时率各自的积分均保持不变。于是全部相位读数和全部终点钟都相同。任意正的最短停留时间都会在出发和抵达附近留下这种歧义。

<a id="joint-probe-arc-three-turn-rational-band-calibration"></a>

**三次直角转向都安排在有理时刻时，哪些偶次谐波能被看见？** `MODEL` 在[克利福德环面的三转向实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-three-turn-clock-and-phase-sufficiency)中取 $H=T/2$，设第一轴时间集为 $S=[0,a]\cup[a+c,H+c]$，其中 $0<a,c<H$。输入的度规时程为 $d(t)=\epsilon\cos(\omega_k t+\phi)$，$\omega_k=2\pi k/H$，$k$ 为正整数。用同一输入比较三转向与第一轴占 $[0,H]$ 的一次转向实验。分别制备 $\phi=0$ 与 $\phi=\pi/2$，从两个相位差读数取欧氏长度，并除以 $\epsilon s/\sqrt2$，定义响应 $G_k$。实际读数取足够小的已知振幅以便解缠。用两种输入相位，可避免单个实分量恰好为零。

`ARGUED` 一次转向在这些频率上给出零修正。三转向的复积分 $\int_S e^{i\omega_k t}dt=(e^{i\omega_k a}-1)(1-e^{i\omega_k c})/(i\omega_k)$，而两路线相减给出两倍该积分。于是

$$
G_k=\frac{4H}{\pi k}\left|\sin(\pi k a/H)\sin(\pi k c/H)\right| .
$$

无论预先选多少个有理时刻方案，只要方案数有限，取所有分母的一个公倍数为 $k$ 就使这些读数同时为零。若预先指定频带 $1\le k\le K$，则可仅用一套有理时刻给每个频率正的响应下界。令 $\alpha=(\sqrt5-1)/2$ 并取首个 $q\ge4K$ 的斐波那契数，以前一个斐波那契数作 $p$。选择 $a=c=Hp/q$。例如 $K=64$ 时只需在半拍的 $233/377$ 处规定这个时长。

若 $m$ 是最近于 $k\alpha$ 的整数，$\alpha'=(-1-\sqrt5)/2$ 是共轭根，则 $|(k\alpha-m)(k\alpha'-m)|=|m^2+km-k^2|\ge1$ 且 $|k\alpha'-m|\le\sqrt5 k+1/2<3k$，故 $\|k\alpha\|\ge1/(3k)$，这里 $\|\cdot\|$ 表示到最近整数的距离。相邻斐波那契数满足 $|\alpha-p/q|<1/q^2$（令 $q=F_n$，则 $|F_n\alpha-F_{n-1}|=\alpha^n<1/F_n$）。因此对 $k\le K$ 有 $\|kp/q\|\ge1/(3k)-k/q^2>1/(4k)$。代入 $|\sin(\pi x)|\ge2\|x\|$ 得到 $G_k\ge H/(\pi k^3)$。转向时刻均是半拍的有理份额。频带上端的仪表灵敏度仍需与这个下界比较。
