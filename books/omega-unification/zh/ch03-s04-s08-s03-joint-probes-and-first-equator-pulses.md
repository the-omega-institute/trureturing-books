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
