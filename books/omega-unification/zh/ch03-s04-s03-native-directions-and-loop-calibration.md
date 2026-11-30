# 3.4.1.1.3 原生方向与闭路校准

有限门族能检验哪些旋转，闭合路径又能测出什么？下文从可选方向和闭路耗时出发，讨论几何相位、曲率与带符号的谱读数。

## 3.4.1.1.3.1 原生门能检验哪些方向？ {#calibration-ou-four-leg-native-axes}

`ARGUED` 六个方向同时漏检曲率，存在精确的角次数门槛。在每个带符号轴点 $p$ 上，选取将 $i$ 移至 $p$ 的原生左标架平移，平移同一组两门比较。将实测极限系数除以参考值 $(1+\sqrt5)/4$。参考联络在左平移下不变，所以归一化读数为 $\kappa(p)$。如果球面上的曲率乘子是总次数不超过三的多项式的限制，这六个读数的均值恰为一。因为球面和六点集都关于原点对称，奇数总次数的单项式在两者上的平均均为零。混合二次矩也消失，每个坐标平方在两种平均下均为 $1/3$。全局曲率积分固定了球面均值。因此至少有一项归一化读数达到或超过一。全部六项均可消失的最低多项式次数为四，[霍普夫构造中的曲率乘子](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-phase)即给出实例。

若进一步允许连续可调的左标架旋转，便可在整个球面上均匀取样，代价是扩大可用的标架控制。对任意光滑乘子，此时带符号归一化读数的均值为一，均方为 $1+\operatorname{Var}(\kappa)$。因此参考常曲率给出最小均方相位系数。由连续性，取等须有 $\kappa=1$ 处处成立。底球单连通，两个同曲率的圆联络之差，是底球上恰当一形式的拉回，故沿所有闭路所得相位都相同。这些结论针对所选联络及这一族路径相对读数。

单一原生门也能给出闭路检验，无需先指定直达和折线两条路线。由 $q=w+ri$ 出发，其中 $0<r<1$、$w=\sqrt{1-r^2}$。连续执行三次门 $30030$。其共轭作用将 $i$ 送到 $j$，把 $j$ 送到 $k$，再把 $k$ 送回 $i$。仍用短大圆弧连接相邻制备。三段的弧角都是 $a=\arccos(1-r^2)$。闭路求和时，关于虚部位置的线性项具有相同的 $a/\sin a$ 因子，故首尾相消。三个有向叉积中，只有先 $j$ 后 $k$ 的一项对 $i$ 分量有贡献。因此参考联络的积分恰为

$$
J=-r^2a/\sin a=-a\tan(a/2).
$$

重复执行门 $1$ 得到反向回路，给出 $-J$。两条闭路的门作用均将任意初始旋子复原。在本制备上的对数耗时也同为 $3T(a)$，而只要 $0<a<\pi/2$，它们的相对水平相位就不同。若等概率选择定向，带符号正弦的均值消失，余弦损失仍为 $1-\cos J>0$。这一读数使用指定的短弧、参考霍普夫联络，以及保留的定向记录或上述随机混合。

这六个霍普夫方向实已覆盖**所有由两条原生单指令构成的缩小直角**的极限中心，即使两条弧长不等、输入为任意实旋子也成立。设 $q_1=g_1q$、$q_2=g_2q_1$，其中 $g_j(q)=L_jqR_j^{-1}$。两段的弦长均为正，分别记为 $\delta_1,\delta_2$，假设短测地弧在顶点构成直角。若 $3\delta_1+\delta_2<1/\sqrt3$，则存在一个保定向立方旋转的提升 $q_*$，两条指令都固定它，即 $g_1q_*=g_2q_*=q_*$，且

$$
\operatorname{dist}_{S^3}(q,q_*)\leq\arcsin(2\delta_1+\delta_2).
$$

分别取各左右经卦旋子的单位虚轴。由 $q$ 的共轭作用，第一条右轴与对应左轴的距离至多为 $2\delta_1/\sqrt3$。对于第二对，先用 $|g_2q-q|\leq2\delta_1+\delta_2$，再乘以相同的换算系数 $2/\sqrt3$。左右两侧轴间点积之差因此小于 $2/3$，而点积都在网格 $\{-1,-1/3,1/3,1\}$ 上，故二者相同。若两轴平行，第二门只能等于第一门或其逆。原生门的阶整除三，连用两次得到的两段及端点重叠都等于同一个 $s$，与短正弧直角所需的 $s=s^2$ 矛盾。逆门则回到起点，也无法形成这种短正弧直角。对两种非平行点积中的任一种，$24$ 个保定向立方旋转在具有该点积的 $24$ 个有序轴对上自由且传递地作用。唯一相配的旋转有一个提升，同时是两条指令的不动点。

比较 $q$ 与这个立方标架，记相对旋转角为 $\theta\in[0,\pi]$。两条右轴中至少有一条与旋转轴夹角的正弦不小于 $1/\sqrt3$，因为这两个轴投影算子之和的最大特征值为 $1+1/3$。两条轴位移中的较大者因此至少为 $2\sin(\theta/2)/\sqrt3$。由前述误差界，$\sin(\theta/2)\leq2\delta_1+\delta_2$。选取两个提升中较近的一个，就得到上式的距离界。其霍普夫像为带符号的坐标轴点，而且六个方向都可由原生标架平移达到。因此，若光滑联络在这六点的邻域内处处平坦，则每个充分小的原生直角与其端点间的直达短弧相比，霍普夫相位都严格平凡。这个结论覆盖两条单指令的任意制备，并使用上述测地弧插值。

`ARGUED` 若每条腿允许执行任意长的原生门串，再以最短大圆弧连接该串的首末旋子，缩小直角路径的极限霍普夫方向仍恰为上述六个坐标方向。设两条腿的弦距 $\delta_1,\delta_2$ 均为正（弦距取首末旋子的欧氏距离），共同拐点为 $q_1$。当 $\delta_1+\delta_2<1/2$ 时，存在一个同时被两串固定的立方体旋转提升 $q_*$，满足

$$
\operatorname{dist}_{S^3}(q_1,q_*)\le
\arcsin\!\left(\sqrt{1+1/\sqrt3}\,\max(\delta_1,\delta_2)\right).
$$

每串的作用写成 $LqR^{-1}$，其中 $L,R$ 是 Hurwitz 单位元。在共同拐点测量两串各自的位移，分别恰为 $\delta_1,\delta_2$，因为第一串是等距变换。于是 $|q_1R_j\bar q_1-L_j|=\delta_j$。实部取半整数且相差小于 $1/2$，故相等。可同时换号使实部非负。正腿排除恒等作用，剩下的单位虚轴为坐标轴或体对角线，虚部模长分别为 $1$ 或 $\sqrt3/2$。因此每一对单位轴的配准误差至多为 $2\delta_j/\sqrt3$。

两右轴的点积与两左轴的点积相差小于 $1/\sqrt3$。固定有序轴类型后，允许的不同点积之间至少相隔 $2/3$，故点积相等。平行轴必须同类，给出重复作用或互逆作用。互逆作用及重复半转都回到起点。重复三阶作用的三条边则有相同端点内积 $s$，而直角要求 $s=s^2$，与短正腿矛盾。其余各类有序轴对在固定点积下都只有一个由 $24$ 个元素组成的立方体正旋转轨道，故有旋转精确配准两对轴。取其较近提升 $q_*$。非平行轴的点积绝对值至多为 $1/\sqrt3$，相对旋转轴与这两轴之一夹角的正弦至少为 $\sqrt{(1-1/\sqrt3)/2}$。代入轴位移公式即得上界。原单门构型已实现全部六个方向。

`CERT` 若记录门串内部的逐门轨迹，内部顶点可以离开极限点的任意小邻域。在趋于 $1$ 的上述原生直角制备上，于第一条腿前连续插入三次门 $30$。令 $L=(1+i+j+k)/2$，该门的作用为 $q\mapsto LqL$。因 $L^3=-1$，三次插入对每个输入都是恒等作用。第一次插入后旋子却趋于 $L^2$，到 $1$ 的弦距为 $\sqrt3$，固定轴霍普夫方向由 $i$ 趋向 $k$。因此计算逐门输运时，还需保留内部门和所走的弧。

用一次右卦寻址还可以同时检验两个横向坐标。从同一个已制备标架引出两条续弧，令公平右卦 $h=(1+ai+bj+ck)/2$ 和其共轭 $\bar h$ 分别作用在同一入射体轴，三个符号各自独立，并与制备独立。以体轴 $i$ 为例，$abc=1$ 时，两条出射轴依次是 $cj,bk$；$abc=-1$ 时，依次是 $-bk,-cj$。因而两个横向坐标各被读到一次，次序均匀，符号独立。两个坐标霍普夫分析轴分别独立、均匀地抽取，且与制备和寻址符号独立。给定制备、两条出射方向和两个分析轴，用独立副本作两次条件独立的单态比较，各比较起点参照与对应的终点。[右卦互补寻址的四元数计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273093915)

按位置、入射切向和两个横向坐标的顺序，第一种制备等概率取 $(7,7,1,1)/10$ 或 $(7,1,5,5)/10$，第二种固定取 $(7,5,1,5)/10$。三者都是有理单位向量。单独一条续弧只读到一个随机横向坐标，两种制备都等概率给出平方 $1/100$ 或 $1/4$。互补寻址则能看到两坐标是否同时大：第一种制备的横向平方乘积均值比第二种大 $(1/4-1/100)^2/2$。张角分别为 $d_1,d_2$ 时，独立符号消去了内积的奇次交叉项；给定制备与出射方向，设 $u$ 为参照与终点的内积。对独立选取的均匀坐标分析轴求平均后，每条支路的单态点击概率为 $(1-u^2)/3$。两路的条件点击概率可相乘，所得联合点击概率差为 $2\sin^2d_1\sin^2d_2/625$。取两段的半角正切都等于 $1/2$，差值就是 $512/390625$。若总体点击概率的绝对误差至多 $1/M$，则两读数的闭误差区间从 $M=1526$ 起分离。[有理制备与精度计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7273239846)

[整数方形与旋子重建](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md)。

- <a id="ou-right-corner-coordinate-height"></a>[有理方形的直角界与读数](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-right-corner-coordinate-height)
- <a id="ou-native-integer-square-observers"></a>[整数方形的计时与输运](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-integer-square-observers)
- <a id="ou-native-square-reflection"></a>[方形读数相同的两种制备](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-square-reflection)
- <a id="ou-native-square-single-gate"></a>[用单门辨认反射制备](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-square-single-gate)
- <a id="ou-native-return-tomography"></a>[用保留地址的门读数重建旋子](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography)

## 恒速 S 弧的校准与分割反演 {#ou-native-s-arc-calibration}

`MODEL` 对《量子几何》§38.18 的恒速 S 弧，[校准后的相对纤维输运](ch03-s04-poisson-preparations-and-clock-readouts.md)具有已知轴 $i$。固定半径 $R>0$，当内部分割点变化时，$q=e^{-i\Phi}$ 的相位严格单调地遍历 $0<\Phi<F_R=2\pi R^2/(1+R^2)$。此时原生门回返测量所需地址更少。$q$ 的共轭作用将横向平面转过 $-2\Phi$。直接代入门读数公式可得

$$
4b_{30030}-3=\cos(2\Phi),\qquad
4b_{6006}-3=\sin(2\Phi).
$$

两个右卦均为 $+++$，两个左卦依次为 $+++$、$++-$。

`ARGUED` 固定一个地址即可辨认所有内部分割点，恰当且仅当 $0<R\leq1/\sqrt3$。当 $2F_R\leq\pi$ 时，余弦在所观测区间上严格递减。对任一地址，两符号三元组的横向分量必平行或正交，所以单个回返读数只能是常数加有符号的单一余弦项或单一正弦项。二者在长度大于 $\pi$ 的区间上均非单射。对 $1/\sqrt3<R\leq1$ 恰需两个地址，上式中的一对即足够。对 $R>1$，即使保留全部原生门的地址标签，也存在两个不同分割点给出全部相同的读数，因为它们的纤维角相差 $\pi$。取 Cayley 半径校准 $R=|(\rho-1)/\rho|$ 时，经典黎曼猜想将每个非平凡零点置于边界 $R=1$。在此处两个地址能确定每个内部分割点，而趋近两端点时的读数对具有相同极限。

`ARGUED` 在黎曼猜想给出的校准半径上，若读数带噪声，如何分辨趋近两个端点的分割？记 $a=R^2$、$x=1-2p$。两个内半圆盘通量中的根式均为 $\sqrt{(1+a)(1+ax^2)}$。将通量相减，得到相位及其导数的闭式

$$
\Phi_R(p)=\frac{\pi a}{1+a}+\frac{\pi a x}{\sqrt{(1+a)(1+ax^2)}},
\qquad
-\Phi'_R(p)=\frac{2\pi a}{\sqrt{1+a}(1+ax^2)^{3/2}}.
$$

对已展开的相位，设 $y=(\Phi_R-\pi a/(1+a))\sqrt{1+a}/(\pi a)$，则 $x=y/\sqrt{1-ay^2}$，且 $p=(1-x)/2$。

设仪器能在第二个已知半径 $0<R<1$ 的坐标图中复现同一分割比例 $p$。此处的两个原生正交分量给出 $U_R(p)=e^{2i\Phi_R(p)}$。对闭区间内任意两个分割比例，弦距有一致下界

$$
|U_R(p)-U_R(p')|\geq \frac{2\sin F_R}{1+a}|p-p'|.
$$

这是因为相位斜率的最小绝对值为 $2\pi a/(1+a)^2$，且在 $0\leq z\leq F_R<\pi$ 上有 $\sin z/z\geq\sin F_R/F_R$。特别地，取 $R=1/\sqrt3$ 可使两个端点的向量反向，弦距至少为分割比例之差绝对值的 $3/2$ 倍。若两个候选各自对同一实测正交分量向量的欧氏拟合误差均至多为 $\varepsilon$，则该半径下它们的分割比例相差至多 $4\varepsilon/3$。正交分量向量的各坐标都取原生门读数的 $4b-3$。

足够小的半径下，额外测一次回返也有全局线性误差界。取正弦分量地址 $6006$。若 $0<R<1/\sqrt7$，则 $|db_{6006}/dp|$ 的最小值恰为 $\pi a\cos(2F_R)/(1+a)^2>0$，在 $p=0$ 达到。相位导数的绝对值在两端点最小，余弦因子在 $p=0$ 最小。当 $R=1/\sqrt7$ 时，该导数在一个端点为零。半径更大时，正弦分量在内部出现转折，而余弦分量在端点处总有零斜率。由于每个单门只读一个分量，$1/\sqrt7$ 是用一条原生门使整个闭分割区间上的反演满足一致 Lipschitz 条件的最优半径上限。辅助半径属于新增的实验控制。

对整个闭分割区间，$R=1/\sqrt3$ 实际上是使最坏情形弦距增益最大的唯一半径。其精确界为 $|U_R(p)-U_R(p')|\geq2|p-p'|$。因此，若两个候选各自对同一归一化正交分量向量的拟合误差均至多为 $\varepsilon$，则它们的比例之差至多为 $\varepsilon$。

为求最优常数，记 $h=|p-p'|$、$\Delta=|\Phi_R(p)-\Phi_R(p')|$。在此半径上相位总变化为 $\pi/2$，斜率绝对值介于 $m=3\pi/8$ 与 $M=\pi/\sqrt3$。对 $0\leq h\leq1/2$，由此范围内正弦的单调性与凹性，$\sin\Delta\geq\sin(mh)\geq 2h\sin(m/2)\geq h$。对 $1/2\leq h\leq1$，取 $u=1-h$。分割区间被略去的两部分合计产生的相位变化至多为 $Mu$。故 $\sin\Delta\geq\cos(Mu)\geq1-M^2u^2/2\geq1-u=h$，其中用到 $M<2$。弦距为 $2\sin\Delta$，取两个端点可达等号。对任意半径，端点弦距至多为 $2$。当 $R<1$ 时，仅 $F_R=\pi/2$ 能使其达到 $2$。当 $R\geq1$ 时，闭区间内有重合相位。这一最优性假设两个校准正交分量采用相同的欧氏权重。

`MODEL` 在黎曼猜想给出的校准半径 $R=1$ 上，带符号的外部旋子参照还能在同一坐标图中分辨端点。对连续提升 $q=e^{-i\Phi}$，取与 $1$ 的有符号 AXIOM-Ω 比较，以及原生地址 $6006$。在校准后的坐标中，两者报告 $Y=(2\kappa(q,1)-1,\,4b_{6006}-3)=(\cos\Phi,\sin2\Phi)$。第一分量区分分割区间两端的提升，第二分量在两端仍有非零斜率。

对任意 $p,p'\in[0,1]$，该读数对满足 $\|Y(p)-Y(p')\|\geq|p-p'|/2$。事实上，记 $m=(\Phi+\Phi')/2$、$d=|\Phi-\Phi'|/2$。两个分量差的绝对值为 $2\sin m\sin d$ 和 $4|\cos2m|\cos d\sin d$。若 $\sin m\geq1/2$，第一项至少为 $\sin d$。否则由 $d\leq\min(m,\pi-m)$ 得 $\cos d\geq\sqrt3/2$，且 $|\cos2m|\geq1/2$，故第二项至少为 $\sin d$。最后，由 $|\Phi'_1|\geq\pi/2$ 得 $2\sin d\geq2|\Phi-\Phi'|/\pi\geq|p-p'|$，即得所述一致反演界。

在 $R=1$ 的整个闭区间上，单个固定的带符号旋子参照无法给出 Lipschitz 反演。它的读数为常数加 $\Phi$ 的单一正弦波，所覆盖区间长为 $\pi$。其导数在闭区间内至少有一处为零，或读数本身恒定。上述两项观测将带符号提升作为额外的物理数据。每个原生门对两个端点提升给出的回返读数都相同。

### 由互补分割反演半径 {#ou-complementary-s-arc-scales}

`MODEL` 未知分割比例时也可估计基准半径。在每个可控尺度上，将互补比例 $p$ 和 $1-p$ 的两个正交分量相位相乘。记 $a=R^2>0$，把半径平方乘以一个已知的 $s>0$。按上述 $U$ 的符号约定，乘积为 $W_s(a)=\exp[2\pi i f_s(a)]$，其中 $f_s(a)=2sa/(1+sa)$。它只依赖半径。这里一次观测指在一个指定尺度上得到完整的复乘积。

`ARGUED` 要确定任意正且有限的 $a$，预先固定的尺度恰需三个。若根据第一次读数选择第二个尺度，则两次足够。为求两个固定尺度留下的歧义，把第一个吸收到单位中，记另一个为 $s\ne1$。两个半径平方 $a<b$ 在第一尺度上给出相同乘积，恰当且仅当 $f_1(b)-f_1(a)=1$，因为该函数严格递增，值域为 $(0,2)$。由此得到 $0<a<1$ 及 $b=(1+3a)/(1-a)$。在第二尺度上相等同样要求 $2s(b-a)=(1+sa)(1+sb)$。联立两式得 $(s-1)(1-sab)=0$。对每个 $s\ne1$，恰有一对无序候选不能区分，因为 $a(1+3a)/(1-a)$ 从零严格增至无穷。其中较小的候选满足 $3sa^2+(s+1)a-1=0$。

第三个不同尺度无法对同一对候选满足该乘积条件。反过来，第一次精确读数至多给出两个候选。若为 $a,b$，选择异于 $1/(ab)$ 及首个单位尺度的新尺度即可分辨。上述碰撞同时给出次数下界。这些次数对应仪器在每个尺度保留互补观测的完整复乘积。求出 $R$ 后，再取有效半径小于 $1/\sqrt7$ 的坐标图，即可用单地址稳定恢复共同的分割比例。

第二个自适应尺度还可使首轮留下的两个精确候选位于探测圆的相对两端。对给出相同读数的 $0<a<1<b$，其比满足 $b/a\geq9$，且在 $a=1/3,b=3$ 时取等，因为 $b-9a=(1-3a)^2/(1-a)$。在尺度 $s$ 上，展开后的两相位之差以周为单位为

$$
D_s=\frac{2s(b-a)}{(1+sa)(1+sb)}.
$$

在 $s=0$ 处为零，在 $s=1$ 处等于一。令 $D_s=1/2$，得到 $ab s^2+(5a-3b)s+1=0$。介于零与一之间的根为 $s=2/[3b-5a+\sqrt{(3b-5a)^2-4ab}]$。此时两个乘积的弦距为 $2$，达到可能的最大值。这一尺度选择假设首轮候选值已精确给定。

若各次绝对读数误差可以在给定界内任意取值，则任何有限次、尺度均为有限正数的自适应观测，都无法在所有 $a>0$ 上给出一致反演。固定误差界 $\varepsilon>0$，向协议依次提供全为一的乘积记录，它将选出一列有限尺度。在各个尺度上，$a\downarrow0$ 时有 $W_s(a)\to1$，而 $a\to\infty$ 时也有 $W_s(a)\to1$。因此对于任意小及任意大的候选半径，同一记录与各自的预测都可相差不到 $\varepsilon$。这一论证允许每个尺度依赖此前全部实测乘积。若事先将 $a>0$ 限制在一个紧区间，则三个不同的固定尺度确实具有一致连续的反演，由精确单射性与紧性即得。

`ARGUED` 当 S 弧附近的输运曲率与钟速都随位置变化时，互补分割仍能分别测到它们。取盘心为原点，$e$ 为直径的正向，$n$ 为上半盘法向（在盘平面内）。令 $r=pR,s=(1-p)R$。在左侧半径 $r$ 画上半圆，在右侧半径 $s$ 画下半圆。设闭路的带符号、已展开相位 $P_p$ 为曲率密度 $k$ 在“上半盘减左上小半盘加右下小半盘”上的积分，$C$ 为全盘积分。对正的标量计时密度 $w$，令 $D_p$ 为外半圆的 $\int w\,ds$ 减去两段内弧的积分。用 $D_p^\pi$ 表示装置绕盘心转过半周后的同一测量。这里的局部相位与标量计时是两项可独立标定的物理假设。

令 $m=1-p$，取 $Q=P_p+P_m-C$ 和 $W=(D_p+D_m-D_p^\pi-D_m^\pi)/2$。若 $k,w$ 三次连续可微，盘内三阶导数的算子范数分别不超过 $M_k,M_w$，则

$$
|Q-rsR(\pi\partial_e k+4\partial_n k)|\le\pi M_k R^5/15,\qquad
|W-4R^2\partial_n w|\le2\pi M_w R^4/3 .
$$

导数均在盘心取值。中央对称把一个分割的相位区域送到互补分割区域的盘内补集，所以 $Q$ 的积分权重为奇函数，绝对值至多为一。一个分割区域的面积一阶矩为 $rsR(\pi e/2+2n)$，互补分割给出同一结果。对时钟，$D_p$ 的有符号弧长一阶矩为 $4sR\,n$；转半周消去所有偶次项。将三阶 Taylor 余项在盘上或各弧上积分即得误差界。若各单项相位、计时的绝对读数误差分别至多为 $\epsilon,\eta$，还应在右侧分别加 $3\epsilon,2\eta$。把装置再转四分之一周，便得到两组正交方向的导数读数。

`ARGUED` 在同一平面图中，给定正的计时密度 $w$ 与可测的相位曲率密度 $k$，能否把两者解释为同一局部度量的长度与平行移动？规定钟测量 $w\,ds$，度量便为 $g=w^2(dx^2+dy^2)$。再规定相位是有向切向标架的 Levi-Civita 旋转角，且已校准其符号与增益。按正向回路的旋转通量等于高斯曲率乘度量面积的约定，在单连通盘上对此类回路读数相容，当且仅当

$$
k=-\Delta\log w .
$$

因为高斯曲率为 $-w^{-2}\Delta\log w$，面积元为 $w^2dx\,dy$。若等式成立，两个联络的一形式在该盘内相差一个闭形式，因而相差一项精确微分，所有闭路相位一致。若所有足够小圆盘的通量一致，除以盘面积取极限即得逐点等式。开路相位还需指定端点标架。[共形曲率方程](https://arxiv.org/pdf/0801.2866)

在 §38.18 的霍普夫图中，$k(z)=2/(1+|z|^2)^2$。一个相容的钟为 $w_*(z)=(1+|z|^2)^{-1/2}$。全部相容的正钟恰为 $w_*e^h$，其中 $\Delta h=0$，因为两解的对数之差调和。若在中心为原点的整盘上另要求径向对称和中心光滑，径向调和函数只能是常数，再用 $w(0)=1$ 即唯一确定 $w_*$。只在平面图中取恒定的计时密度会给出零度量曲率，而本图的霍普夫通量处处为正；两种观测仍可由分别标定的钟与联络实现。

取径向解 $w_*$，把半径 $R$、中心在原点的外半圆与内弧对比较。固定 $0<p<1$，置 $r=pR,s=(1-p)R$。外圆上 $|z|^2$ 的弧长积分为 $\pi R^3$，两段内弧之和为 $\pi R(r^2+s^2)$。用 $w_*=1-|z|^2/2+O(|z|^4)$ 积分，外路时间减内路时间等于 $-\pi p(1-p)R^3+O(R^5)$。这给出了区分径向共同度量与恒定平面速率的计时读数。

`ARGUED` 局部钟速密度乘上任意调和函数的指数，都会保留曲率通量密度 $-\Delta\log w$。能否在未知这个因子时，直接由计时确定相位增益？设 $w>0$ 在闭圆盘 $|z|\le\rho$ 的邻域内为 $C^3$，并满足 $-\Delta\log w=2g/(1+|z|^2)^2$。在圆周每个中心 $x$ 取单位外法向 $n$，沿半径 $r$ 的外向和内向半圆用同一把标量钟 $w\,ds$ 计时，记作 $T^+,T^-$。两半圆的直径都平行于该处边界切线。令

$$
G_r(x)=\frac{\pi(T^--T^+)}{2r(T^-+T^+)},\qquad
\lim_{r\downarrow0}\frac{1}{2\pi\rho}\int_{|x|=\rho}G_r(x)\,ds
=\frac{g\rho}{1+\rho^2}.
$$

成对展开计时密度，偶次项在分子抵消，得到 $(T^--T^+)/(4r^2)=-\partial_n w+O(r^2)$。两段之和满足 $(T^-+T^+)/(2\pi r)=w+O(r^2)$。正的下界和紧致性使 $G_r=-\partial_n\log w+O(r^2)$ 在圆周上一致成立。由散度定理，外法向读数的积分等于盘内相位曲率的总通量。对给定的径向曲率密度积分即得上式。这个均值对未知的调和因子不敏感。若 $g>0$，至少有一个边界点 $x$ 满足 $\lim_{r\downarrow0}G_r(x)>0$。未归一化的时间差本身以 $O(r^2)$ 趋零。是否有同一个物理时钟同时满足此曲率方程和弧长计时规则，仍需实验校准。

`ARGUED` 整圈的镜像读数还确定盘内时钟受调和因子影响的部分。令 $G(\theta)=\lim_{r\downarrow0}G_r(\rho e^{i\theta})$，以 $\langle f\rangle$ 表示对 $\theta$ 的均匀平均。另外测定中心的绝对计时密度 $w(0)$。由边界均值求出 $g=(1+\rho^2)\langle G\rangle/\rho$。对盘内半径 $0<s<\rho$ 与方位 $\phi$ 有

$$
\log\frac{w(se^{i\phi})}{w(0)}
=-\frac g2\log(1+s^2)-2\rho\sum_{m\ge1}
\frac{(s/\rho)^m}{m}\,\langle G(\theta)\cos m(\theta-\phi)\rangle .
$$

函数 $\log w+(g/2)\log(1+|z|^2)$ 在盘内调和。它在边界的外法向导数为 $\langle G\rangle-G$。按圆周傅里叶模式展开，该导数的第 $m$ 个非零模式乘以 $(\rho/m)(s/\rho)^m$，就给出内部调和函数的相应模式。中心读数补足常数项。

若边界 $G$ 的归一化均方根误差至多为 $\epsilon$，中心标定精确，则上述对数比值的最大点误差为 $\epsilon$ 乘以

$$
\sqrt{\left[\frac{1+\rho^2}{2\rho}\log(1+s^2)\right]^2+
2\rho^2\sum_{m\ge1}\frac{(s/\rho)^{2m}}{m^2}}.
$$

这是从边界数据到该点读数的线性泛函的范数，由常数项及各余弦模式的正交性得到。令误差与该泛函的积分核成正比便取等。只有边界差分可测时，整体计时倍率仍由独立的绝对读数确定。

若放开对曲率形状的假设，一圈能确定多少？取一个光滑函数 $\psi$，其支集藏在盘内一小块远离圆心的区域。把钟速密度从 $w$ 改为 $we^\psi$，圆心、整个边界邻域及其所有足够小的镜像半圆读数都保持相同。共同度量的曲率通量密度却从 $k$ 变成 $k-\Delta\psi$。若原密度 $k$ 在该小块有严格的正下界，缩小扰动仍可保持曲率为正。

`ARGUED` 同一仪器也可沿不同半径扫描。记 $G(s,\theta)$ 为以 $se^{i\theta}$ 为中心、沿径向朝外与朝内的一对半圆在半径趋零时的归一化读数。对任意光滑的正标量钟速密度，把 $G=-\partial_s\log w$ 沿一条射线积分，得到

$$
\log\frac{w(re^{i\theta})}{w(0)}=-\int_0^rG(s,\theta)\,ds .
$$

若每个读数的误差至多为 $\epsilon$，则盘内该点对数比值的误差至多为 $r\epsilon$。这个界可以达到，把 $\log w$ 增加 $\epsilon x$，沿正实轴就有等号。若还假设共同度量的输运律 $k=-\Delta\log w$，则半径 $r>0$ 处曲率通量密度的圆周平均为

$$
\langle k(r,\cdot)\rangle=\frac1r\frac{d}{dr}\bigl(r\langle G(r,\cdot)\rangle\bigr).
$$

这是散度定理及圆盘通量对半径的求导。后一种恢复对测量误差更敏感。取光滑的径向对数密度增量 $u_N(r)=\epsilon(1-\cos(Nr))/N$，其中 $N$ 为正整数。每个半圆极限读数的改变量均至多为 $\epsilon$，圆心处曲率通量密度的改变量却为 $-2\epsilon N$。因此将钟速的稳定恢复进一步解释成局部相位曲率的精密测量，需要额外的空间分辨率或正则性信息。

`ARGUED` 即使时钟的调和因子未知，四次转向也能检验共同度量。固定分割 $0<p<1$，在同一中心把整个实验依次转过四分之一周，取四个外路时间减内路时间的平均 $\overline D_R$。若计时密度 $w$ 四次连续可微，则

$$
B:=\lim_{R\downarrow0}\frac{2\overline D_R}{\pi p(1-p)R^3}=\Delta w .
$$

对固定位置向量 $z$，四个朝向的 Taylor 展开消去奇次项。二次项平均为 $|z|^2\Delta w/4$，与朝向无关。用上面的弧长二阶矩差 $2\pi p(1-p)R^3$ 即得公式；四阶余项沿弧积分后为 $O(R^5)$，所以在相除后的读数中只留下 $O(R^2)$ 偏差。

在同一中心，绝对计时给出 $w_0=\lim_{R\downarrow0}T_{\rm outer}/(\pi R)>0$，前述两种正交朝向的 $W$ 给出梯度 $g=\nabla w$。于是计时数据对局部曲率通量密度的预测为

$$
k_{\rm clock}=\frac{|g|^2}{w_0^2}-\frac{B}{w_0}.
$$

可将它与闭路相位给出的 $k_{\rm phase}=\lim_{R\downarrow0}C/(\pi R^2)$ 在同一点比较。该检验保留梯度平方项：即使 $k_{\rm phase}>0$，只要调和因子使 $|g|^2>w_0^2k_{\rm phase}$，平均时间差也可以为正。在图原点取 $w=w_*e^{cx}$，便有 $w_0=1$、$|g|^2=c^2$、$B=c^2-2$，而相位曲率始终为 $2$。因此只看时间差的符号，无法检验共同度量；合并三个计时读数则给出逐点判据。

`ARGUED` 若把这个局部检验推广到完整的霍普夫基球，能否仍将单位纤维相位当作单位切向转角？把平面图补上无穷远一点，要求计时度量光滑、正定，并在同一共形结构内。固定正向，设每个小回路的切向转角都等于其霍普夫通量的常数 $g$ 倍。按章中标定，霍普夫通量在半径 $R$ 的盘上是 $2\pi R^2/(1+R^2)$，在整个基球上为 $2\pi$。高斯–博内公式给光滑球面度量的总曲率 $4\pi$，于是必须 $g=2$。这里可用局部展开的带符号通量求和，绕数保留在求和中。[球面的高斯–博内公式](https://u.math.biu.ac.il/~katzmik/egreglong.pdf)

此比例确实能实现。取 $w(z)=c/(1+|z|^2)$，其中 $c>0$，则 $-\Delta\log w=4/(1+|z|^2)^2=2k$。换到图 $\zeta=1/z$ 后，长度密度仍为 $c/(1+|\zeta|^2)$，所以度量平滑穿过第二极。任何另一相容正密度与它的比值是全局光滑正函数，其对数在球面上调和，故为常数。全局假设因而把时钟留给标定的自由度缩减为一个时间尺度。原先单位增益的局部径向解 $w_*$ 在第二极附近的长度密度渐近于 $1/|\zeta|$，与光滑补点不相容。

在此球面模型中，切向旋转的角度大小是 $2\Phi_R(p)$。本节的原生地址 $30030,6006$ 已提供这个倍角的余弦和正弦，故模 $2\pi$ 的转角可从两项返回概率直接读取。水平提升采用 $e^{-i\Phi_R(p)}$ 时，相应的有向共轭旋转为 $-2\Phi_R(p)$；方向由标架约定确定。将切向标架的转角解释为实际物理时钟或时空输运，还需要相应的物理标定。

`ARGUED` 在这个由全局相位相容性选出的度量上，直接弧与两段正交弧究竟共享哪些读数？密度 $c/(1+|z|^2)$ 给出半径 $s=c/2$ 的轮圆球面。取等长直角球面三角形，每条臂的物理长度为 $\ell$，写 $\alpha=\ell/s<\pi/2$。斜边长度为 $d=s\arccos(\cos^2\alpha)$。若时间按 $T(L)=-K\log\cos(L/s)$ 计量且 $K>0$，则 $T(d)=2T(\ell)$。同时，切向标架绕此三角形的旋转角大小等于球面盈角

$$
E=2\arctan\!\left(\tan^2(\alpha/2)\right)
=\frac{\ell^2}{2s^2}+O((\ell/s)^4).
$$

公式可从直角球面三角形的半角面积公式得到，或在三个顶点的单位向量上取标量三重积除以一加三组内积之和，所得为 $\tan(E/2)=\sin^2\alpha/(1+\cos\alpha)^2$。对数计时完全相等时，霍普夫相位差的大小仍为 $E/2$。若取共同恒速 $v>0$，两段时间之和减去直接时间则为 $\delta=(2\ell-d)/v=(2-\sqrt2)\ell/v+O(\ell^3/(vs^2))$。这里比较的是同一球面上的最短测地弧。

把这一时间差以固定的共同单位送入本章在经典 RH 下的完整对称泊松零点谱，两路保留同一个零点。若其小延迟展开为 $1-\Re F(t)\sim(A/2)|t|\log(1/|t|)$，且 $s,v$ 固定，则恒速计时的平均余弦损失满足

$$
\lim_{\ell\downarrow0}
\frac{1-\Re F(\delta)}{\ell\log(s/\ell)}
=\frac{A(2-\sqrt2)}{2v}.
$$

采用上述对数计时的同一仪器给出零损失。因而当弧缩小时，恒速计时读数与切向标架的几何相位各有自己的可测尺度；将两个读数解释为同一种物理时间需要额外的转换规律。

`ARGUED` 在全局相容的球面钟上，还可直接比较 §38.18 原来的平面 S 弧及外半圆。这些是图中指定的曲线，长度用 $c\,|dz|/(1+|z|^2)$ 测量。给定 $r=pR,s=(1-p)R$，记折路时间与外路时间之比为 $H$。外路时间为 $\pi cR/(1+R^2)$。在内半圆上，分母形如 $1+r^2+s^2\pm2rs\cos\theta$。两种符号在半周上的倒数积分都等于 $\pi/\sqrt{(1+R^2)(1+(r-s)^2)}$；可用 $\tan(\theta/2)$ 代换逐项积分。因此

$$
H=\sqrt{\frac{1+R^2}{1+R^2x^2}},\qquad x=1-2p .
$$

每个内部分割的折路都比外路用时长。对称分割给唯一最大比值 $\sqrt{1+R^2}$，趋近任一端点时比值趋于一。相反，平面恒速计时给所有分割同一比值一。

令 $\xi=(P_p-P_{1-p})/(P_p+P_{1-p})$，两项须为在同一增益下读取的有向展开通量。代入上文的互补通量公式得 $\xi=xH$。同一次计时比与这一相位比即可求得

$$
p=\frac{1-\xi/H}{2},\qquad R^2=\frac{H^2-1}{1-\xi^2}.
$$

对 $R>0$ 的内部分割有 $H>1$、$|\xi|<1$，所以反演唯一；反过来任意这样的读数对都给出一个允许的半径与分割。通量比消去共同相位增益，时间比消去 $c$。知道绝对外路时间后，还可用其公式标定 $c$。在退化的端点处，$H=1$、$|\xi|=1$，这两项比例失去半径信息。

`ARGUED` 在章节的 Cayley 标定 $R=|(\rho-1)/\rho|$ 下，上述两个可观测比例满足一个可检验的消元关系。写 $\rho=\beta+i\gamma$，排除 $\rho=0,1$，在同一原生实验中使用内部分割和此前的球面钟。对任何这样的谱参数，

$$
H^2+\xi^2-2=(R^2-1)(1-\xi^2)
=\frac{1-2\beta}{|\rho|^2}(1-\xi^2).
$$

第一个等式来自半径的反演公式，第二个等式直接由两个复数模平方之差给出。因此对经典 RH 的每个非平凡零点，两项读数都落在 $H^2+\xi^2=2$、$H>1$ 的弧上，任意内部分割均如此。在已校准模型内，某一谱参数只要在一个内部分割满足圆方程，就有 $\beta=1/2$。此单点判据测的是已选参数与读数的相容性。恒定平面速率给 $H=1$，用它代替球面钟会改变这个检验。

记 $\mathcal E=H^2+\xi^2-2$。对保持 $R$ 不变的各分割，$|\mathcal E|$ 在对称分割 $p=1/2$ 达到最大，因为此时 $\xi=0$；当 $R=1$ 时各分割均给零。若两项比值的绝对测量误差都至多 $\epsilon$，则 $|\widehat{\mathcal E}-\mathcal E|\le 2\epsilon(H+|\xi|)+2\epsilon^2$。在 RH 圆弧上 $H+|\xi|\le2$。对于人工设置的偏离直线参数，残差由 $|\rho|^{-2}$ 抑制；校准频率越高，区分同样大小的横向偏离需要越高精度。

### 如何给霍普夫纤维计时？ {#ou-native-fiber-clock-readouts}

霍普夫投影 $H(q)=qi\bar q$ 把一整圈纤维送到基球上的一个点。固定标准水平分布和水平尺度 $a$，基球半径为 $a/2$。怎样测出纤维尺度 $b$？从 $1$ 执行地址 $(15,6,6,10)$，用短的轮圆大弧连接相邻的带符号旋子，以同一度量速率 $v>0$ 行进。前两步经 $j$ 到 $-1$，投影绕基球大圆一周，用时 $T_H=\pi a/v$。后两步经 $-i$ 回到 $1$，基球读数一直停在 $i$。在齐性 Berger 度量下，这段用时与 $T_H$ 之比就是 $b/a$。[三条四门闭路的轨迹和计时](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-circuits)

若纤维尺度随基点变为 $f>0$，同一条混合闭路给出 $f(i)/a$。要判断整个度量是否轮圆，可固定任一原生门，改变初态与短弧方向。若门在每个输入上都保持所有短弧的用时，便有 $f=a$ 处处成立。[任意原生门的长度畸变界](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-distortion)

要把实验局限在一个极点附近，取 $w=\sqrt{1-r^2}$、$0<r<1$，从 $w+ri$ 连续执行三次门 $30030$。令 $r$ 趋于零，三段弧同时缩短。用一段同角度水平弧的时间作单位，闭路读数趋于 $1+\sqrt{2(1+\kappa_0^2)}$，其中 $\kappa_0=f(i)/a$。因此从这一点附近的读数也能标定当地的纤维钟。[三门计时与有限半径标定](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-shrinking)

在同一个基点再制备 $w-ri$。对每个初态分别重复门 $30030$ 三次、门 $910$ 三次，保持路径和速率标定相同。若 $\kappa=f/a$ 三次连续可微，两种正负初态的时间差分别给出沿 $j-k$ 与 $j+k$ 的方向导数，从而确定极点处的梯度。时间差随 $r^2$ 缩小，读出梯度需要相应的计时精度。[梯度反演与误差](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-gradient)

### S 弧拼接后保留哪些读数 {#ou-s-arc-repeated-observations}

`ARGUED` 哪些与外半圆弧同时到达的 S 弧，也具有相同的带地址标架回返读数？对两条路线采用同一终端校准，将相对纤维乘子 $e^{-i\Phi_R(p)}$ 与恒等比较。全部带标签回返读数差的均方根为 $|\sin\Phi_R(p)|/\sqrt8$。对单次走过的 $0<p<1$，由于 $0<\Phi_R<F_R<2\pi$，该差只能在 $\Phi_R=\pi$ 时消失。若 $a=R^2>1$，恰有一个这样的分割比例，即

$$
p_*=\frac12\left[1-\frac1{\sqrt{a(a^2+a-1)}}\right].
$$

若 $a\leq1$，每个内部分割的差均为正。上式来自在 $\pi$ 处反演已展开的相位。当 $a\downarrow1$ 时，这个唯一比例满足 $p_*=a-1+O((a-1)^2)$。因此在经典黎曼猜想与 Cayley 校准下，每个非退化 S 弧单次比较都同时到达，但可由投影输运分辨。

若仪器将共基点比较拼接 $m$ 圈后再读出，相对乘子为 $e^{-im\Phi_R(p)}$。投影输运为恒等的内部分割数恰为 $\lceil 2ma/(1+a)\rceil-1$，它等于对 $\Phi_R=k\pi/m$ 数出满足 $0<k<mF_R/\pi$ 的整数。在 $R=1$ 时，这类分割有 $m-1$ 个。若使用若干个正的重复次数，令 $d$ 为其最大公因数。由贝祖恒等式，全部回返比较都与恒等一致，恰当且仅当 $d\Phi_R/\pi$ 为整数。特别地，两个互素次数可以消除重复拼接额外造成的重合。这里要求每次复现相同分割，且纤维相位在拼接中不被重置。

若只在重复绕行后观测，恢复单圈横向相位有多稳定？设 $z,w$ 为两条候选路径的单位复相位。对相邻的正重复次数 $m,m+1$，全圆上的最优弦距不等式为

$$
|z-w|\leq 2\cos\!\left(\frac{\pi}{2m+1}\right)
\max\bigl(|z^m-w^m|,\ |z^{m+1}-w^{m+1}|\bigr).
$$

取两圈与三圈时，系数为 $(1+\sqrt5)/2$。该界度量单位圆相位。若要反推分割比例，还可与校准所得的弦距下界联用。

为证明此式，取 $x=\tfrac12|\arg(z\bar w)|\in[0,\pi/2]$。各弦距均为对应正弦绝对值的二倍。$m=1$ 时直接用第一项读数即可，取 $z=-w$ 达到等号。对 $m\geq2$ 记 $v=\pi/(2m+1)$。若 $x\leq v$，则 $\sin(mx)\geq\sin x$。若 $v\leq x\leq2v$，则由 $mx\in[mv,\pi-v]$ 得 $\sin(mx)\geq\sin v$，且 $\sin x\leq\sin(2v)$。最后，当 $2v\leq x\leq\pi/2$ 时，由周期为 $\pi$ 的圆周上的三角不等式，$mx,(m+1)x$ 至少有一项到 $\pi\mathbb Z$ 的距离不小于 $x/2$。故较大的正弦绝对值至少为 $\sin(x/2)$，两边弦距之比至多为 $2\cos(x/2)\leq2\cos v$。在 $x=2v$ 处，两个正弦绝对值均为 $\sin v$，达到等号。因此即使单独一个重复次数容许精确重合，增大所用的相邻次数也始终保有小于二的一致系数。

[周期探针与旋转轴的分布](ch03-s04-s06-periodic-probes-and-rotation-axes.md)。

- <a id="ou-projective-periodic-harmonics"></a>[投影相位上的算术探针](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-projective-periodic-harmonics)
- <a id="ou-periodic-so3-extension"></a>[从单一相位轴到任意标架旋转](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)
- <a id="ou-axis-cusp-maximum"></a>[两条腿各自选轴时，什么分布给出最大损失？](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-axis-cusp-maximum)
- <a id="ou-native-axis-cusp-minimum"></a>[哪种原生标架给出最小损失？](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-axis-cusp-minimum)
- <a id="ou-axis-law-transport"></a>[两个观察者能通过共用随机标架恢复回返吗？](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-axis-law-transport)

### 给两段正交轴旋转同一只钟 {#ou-native-orthogonal-turn-clock}

`MODEL` 用可直接校准的三维标架给“一次与两次”规定一个实验。单段在时间 $T$ 内以恒定角速率转过 $0<\theta\leq\pi$，旋转轴可任选。另一路径保持同样的角速率与总时间，沿垂直坐标轴 $i,j$ 各用一半时间。两条路径都从同一个标架出发，比较终点的相对旋转。这里的正交指两段有向转轴垂直，§38.18 的离散门提供参照轴，段内角度可连续调节。

`ARGUED` 两段合成的四元数实部是 $\cos^2(\theta/4)$，故合成有主角 $\beta$。单段沿合成轴旋转时得到最小相对角 $\delta_{\min}$，任何其他轴由旋转距离的反三角不等式给出同一下界。具体为

$$
\beta(\theta)=2\arccos(\cos^2(\theta/4)),\qquad
\delta_{\min}=\theta-\beta(\theta)
\sim (1-1/\sqrt2)\theta .
$$

因为 $\cos^2(\theta/4)=(1+\cos(\theta/2))/2>\cos(\theta/2)$，每个正角都留下差值。在这一计时约定下，最优轴对应的算术损失 $1-K(\delta_{\min})$ 除以 $\theta\log(1/\theta)$ 趋于 $(A_{\rm P}\kappa/4)(1-1/\sqrt2)$。几何角差先于任何黎曼零点的选取就已确定。

如果只要求终点一致，给正交两段各分配角 $\alpha$ 并让单段沿合成轴旋转，有

$$
\alpha=2\arccos\sqrt{\cos(\theta/2)},\qquad
q_j(\alpha)q_i(\alpha)=c^2+sc(i+j)-s^2 k,\quad
c=\cos(\alpha/2),\ s=\sin(\alpha/2).
$$

这时 $2\alpha/\theta\to\sqrt2$。固定角速率时，两段共需的时长与单段时长之比也趋于 $\sqrt2$。在 $0<\alpha<\pi$ 内，合成轴为体对角线当且仅当 $\alpha=\pi/2$，此时 $\theta=2\pi/3$。在 $\alpha=\pi$ 时合成轴为坐标轴 $-k$。这些轴重合检验与某个中间角能否由一枚原生离散门施加，分别需要几何和门字的证据。

`ARGUED` 在上述 $\alpha=\pi$ 的端点，等价性可以直接用 §38.18 的地址检验。写 $C_u(q)=u q u^{-1}$，选取左右旋子相同的原生门。下列各条地址从左到右执行，

$$
W_i=(1,33),\qquad W_j=(1,65),\qquad W_k=(1,14).
$$

它们在左右因子中同时给出 $-i,-j,-k$。因此先执行 $W_i$ 后执行 $W_j$，两边的因子都是 $(-j)(-i)=-k$，与 $W_k$ 完全相同。次序颠倒时因子为 $(-i)(-j)=k$。两种次序对每个输入四元数都给出同一个 $C_k(q)$，而能独立追踪单侧旋子符号的观察者可辨别两种次序。枚举八个左右相同的地址，两两组合后，每个坐标轴的半周共轭恰有八组这样的两指令实现。一枚原生门的作用为三阶，因而坐标半周的二阶作用至少需要两枚。

`MODEL` 若每个地址占用同一时长 $\tau>0$，直接执行 $W_k$ 的计数时钟为 $2\tau$，走两段的计数时钟为 $4\tau$。这里给出一次与两次正交轴操作在终点门作用上等价的具体见证。测量单侧提升、指令时长或中间顶点，各自增加了终点作用没有记录的观察量。

`ARGUED` 同一套门还可检验能否同时配平终点与指令钟。在六条线中逐位翻转正负号，使每个左右因子都取逆。对地址 $n$，其逆门地址为 $30030/n$。于是可以比较下列两个四指令程序，

$$
(1,33,1,65),\qquad(1,14,30030,1).
$$

前者先做 $i$ 轴半周再做 $j$ 轴半周，后者先做 $k$ 轴半周再执行一门及其逆门。两者的左右提升均为 $(-k,-k)$，若每指令占时 $\tau$，终点时刻均为 $4\tau$。在后一路径上，最后两个指令可选任一地址和它的逆地址，给出 $64$ 种终点和指令时长相同的有序填充。

采用有理输入 $q=(3+4i)/5$，在 $2\tau$ 时第一条路线的状态仍为 $q$，第二条路线达到 $(3-4i)/5$。二者的实内积为 $-7/25$，即使忽略整体符号，中点的射影距离仍为 $\arccos(7/25)>0$。终点与整条程序用时相同的观察者会判它们等价，读出中点的观察者可以将它们区分。填充给路径加入一次可观测的往返，因此上述计数本身并未给未填充的单条恒速圆弧增加时长。

### 十九点壳能否实现最短提升的同钟比较？ {#ou-fixed-shell-log-clock-gap}

取[第一章的十九点壳](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell)，半径平方为 $R=867$，保留平方弦长不超过 $804$ 的边。在每条边上选取生成该球面转动的最短旋子，令旋子角 $\alpha$ 等于球心角的一半，并采用时钟 $T(\alpha)=-K\log\cos\alpha$，$K>0$。对保留三角形的直路 $AC$ 和折路 $ABC$，记平方弦长 $AB,BC,AC$ 依次为 $x,y,z$。在这个具体处方下，没有一组三点给出相同时钟。

`ARGUED` 由半角公式 $\cos^2\alpha=1-x/(4R)$，有

$$
\frac{T_{AB}+T_{BC}-T_{AC}}{K}=-\frac12\log r,\qquad
r=\frac{(4R-x)(4R-y)}{4R(4R-z)}.
$$

若 $r=1$，必有 $4R(x+y-z)=xy$，所以 $3\cdot17^2$ 整除 $xy$。在保留的平方弦长中，$17$ 的倍数只有 $68,136,544$，三者都只有一个因子 $17$ 且均不被 $3$ 整除。因此两个弦长必须各贡献一个因子 $17$，其积却缺少因子 $3$。同一整除障碍也排除了壳面球面三角形在 $B$ 处的直角，其条件为 $2R(x+y-z)=xy$。

`CERT` 精确比较给出可测尺度。枚举壳上所有三点，保留三条边均满足弦长界的 $529$ 组，每组依次取各顶点作中点，共 $1587$ 个比较。把上述有理数的 $\max(r,1/r)$ 取最小，得 $868/867$，共 $6$ 组取到，故最小绝对钟差为 $(K/2)\log(868/867)$。一组坐标是 $A=(1,5,29), B=(13,13,23), C=(17,7,23)$，对应 $(x,y,z)=(244,52,296)$。这个偏差量化了在固定离散壳、最短提升与给定计时律下寻找同钟路线的限制。

### 正交转轴何时在旋量球上产生直角？ {#ou-native-halfturn-spinor-corner}

`ARGUED` 让两段按 $C_i$ 后接 $C_j$ 执行，把每段的两个端点用短大圆弧连接。在单位旋量 $q=w+xi+yj+zk$ 上，三个依次到达的点为 $q,C_iq,C_kq$。记相邻实内积依次为 $a,b$，首尾实内积为 $c$。在 $0<a,b<1$ 的范围内，弧在中点的两条切线垂直当且仅当 $c=ab$，因为将首尾点分别投影到中点切平面后，内积为 $c-ab$。坐标计算给出

$$
a=1-2(y^2+z^2),\quad b=1-2(x^2+z^2),\quad c=1-2(x^2+y^2),\qquad
c-ab=4(w^2z^2-x^2y^2).
$$

因此在这个范围内，正交轴程序产生旋量球直角当且仅当 $|wz|=|xy|$。例如

$$
q_t=\frac{1+ti+tj+t^2 k}{1+t^2},\qquad
a=b=\frac{1-t^2}{1+t^2},\qquad c=a^2,\qquad 0<t<1.
$$

每段弧长 $\ell=2\arctan t$，首尾弧长 $d=\arccos(a^2)$。令有理数 $t$ 从正侧趋零，四元数坐标保持有理，直角始终精确。两段用时与直达用时在对数钟 $-K\log(\text{重叠量})$ 下完全相等，在共同恒速钟下的比 $2\ell/d$ 趋于 $\sqrt2$。取 $t=1/2$ 得 $q=(4+2i+2j+k)/5$、$a=b=3/5$、$c=9/25$，三个可区分的端点给出手算检验。这里同时检验了门轴和态路径的正交性，并指定了观察弧段的时钟。

`ARGUED` 在这族端点与对数用时相同的实验里，沿两条短弧前进，再沿直达弧反向闭合，可以测得两种路径的相对霍普夫输运。固定联络 $\langle q^{-1}dq,i\rangle$ 并按 $q_t,C_iq_t,C_kq_t,q_t$ 定向。端点为 $p,r$ 的短弧若长为 $h$，联络积分为 $h\,\operatorname{Im}_i(\bar p r)/\sin h$。代入上一段的坐标，三条边的虚部分子依次为 $0,-\sin\ell\cos\ell,\sin\ell$。总积分为

$$
J=-\ell\cos\ell+\frac{d}{\sqrt{1+\cos^2\ell}}
=\frac{2}{3}\ell^3+O(\ell^5),\qquad d=\arccos(\cos^2\ell).
$$

从 $\cos d=\cos^2\ell$ 展开得 $d=\sqrt2\,\ell(1-\ell^2/12+O(\ell^4))$。代回可见一阶项相消。相对水平相位为 $e^{-iJ}$，故对所有充分小的正 $\ell$，能读出此相位的观察者都可分辨两条路径。这里测得的三阶量依赖指定的纤维方向与沿三条短弧的输运约定。

`MODEL` 把上述实验的纤维方向也作为观察者的校准量。对固定单位向量 $n=(n_i,n_j,n_k)$，选取联络 $\langle q^{-1}dq,n\rangle$。沿同一条三角回路的积分为 $J_n=n\cdot V$。和前面一样逐边读取虚部，但保留所有分量，得到

$$
V=\left(f-\ell\cos\ell,\quad f\cos\ell-\ell,\quad \ell\sin\ell\right),
\qquad f=\frac{d}{\sqrt{1+\cos^2\ell}} .
$$

`ARGUED` 当 $\ell$ 趋零时，$V_k=\ell^2+O(\ell^4)$，$V_i=2\ell^3/3-\ell^5/15+O(\ell^7)$，$V_j=-\ell^3/3-\ell^5/15+O(\ell^7)$。因此 $n_k\ne0$ 的固定观察者在二阶即可辨别路径。若 $n_k=0$ 且 $2n_i\ne n_j$，首次差别在三阶。剩下的固定单位方向平行于 $(1,2,0)$，此时 $J_n=-n_i\ell^5/5+O(\ell^7)$。每个固定方向都能在所有充分小的正尺度上区分这族路径；若预先只给一个尺度，则仍可选择垂直于当次 $V$ 的方向，使读数恰为零。

### 把两种正交次序拼成闭合矩形 {#ou-native-halfturn-rectangle-flux}

在同一组四个顶点上，可以比较[有序三元补角](#ou-native-ternary-rectangle)、[重复绕圈的时钟](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-fixed-time)和[输运的算术扫描](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)。

`ARGUED` 取 $w,x,y>0$ 并令 $|wz|=xy$。写 $u=\arctan(x/w)$、$v=\arctan(y/w)$，满足单位范数的两个输入恰为 $q_+=e^{iu}e^{jv}$ 与 $q_-=e^{jv}e^{iu}$。两者只差 $k$ 分量的符号。令 $a=2u,b=2v$，取 $0<a,b<\pi/2$。在两种输入上，$C_i$ 翻转 $v$，$C_j$ 翻转 $u$。比较先做 $C_i$ 与先做 $C_j$ 的两条路线，再沿后一路线倒走，得到参数矩形 $(u,v),(u,-v),(-u,-v),(-u,v),(u,v)$。每条边都是短大圆弧，弧长依次为 $b,a,b,a$，四个内角都是直角。两个输入具有完全相同的边长、对角线长度和这些弧的对数时间。

对同一单位纤维方向 $n$，积分 $\langle q^{-1}dq,n\rangle$ 得 $n\cdot V_\pm$，其中

$$
V_+=2a\sin b\,k,\qquad V_-=2b\sin a\,k .
$$

在第一种输入上，向量值形式为 $(i\cos(2v)+k\sin(2v))\,du+j\,dv$；第二种为 $i\,du+(j\cos(2u)-k\sin(2u))\,dv$。把四边相加即得公式。当 $a\ne b$，由于 $\sin x/x$ 在此区间严格递减，两个积分对任何 $n_k\ne0$ 的观察者均不同。在 $a=b$ 时两个矩形的向量积分完全相同。任取 $a,b$，$i,j$ 平面中的纤维方向都给出零积分。这里比较的是提升后的实数积分；只读圆周相位时还要按整周识别。

### 同一个原生矩形能否区分两路的切标架？ {#ou-native-invariant-frame-rectangle}

`MODEL` 保持上述原生门、右角与短大圆弧，沿每条弧用双不变联络 $\nabla^\lambda_XY=\lambda[X,Y]$ 输运切标架，其中 $X,Y$ 为左不变场。两种门序列都到达 $C_kq$，在前述对数钟下也都与直达弧等时。比较按两种顺序输运至终点的标架，相当于测量四边闭路的回转。

`ARGUED` 在 $q_+=e^{iu}e^{jv}$ 上，将左平移坐标中的切向量 $V$ 改写为 $W=\operatorname{Ad}_{e^{jv}}V$。平行方程 $dV=-\lambda[q^{-1}dq,V]$ 在这个标架中变为

$$
dW=-\lambda[i,W]\,du+(1-\lambda)[j,W]\,dv .
$$

从 $(a/2,b/2)$ 出发，先将 $v$ 减少 $b$，再将 $u$ 减少 $a$，沿剩下两边返回。记 $A=e^{\lambda ai}$、$B=e^{(1-\lambda)bj}$。在 $W$ 标架中，闭路的作用是由 $A^{-1}BA B^{-1}$ 共轭。它的实部为 $1-2s_+^2$。在 $q_-=e^{jv}e^{iu}$ 上改用 $\operatorname{Ad}_{e^{iu}}V$ 可得实部 $1-2s_-^2$，其中

$$
s_+=\sin(\lambda a)\sin((1-\lambda)b),\qquad
s_-=\sin((1-\lambda)a)\sin(\lambda b).
$$

因此标架回转 $H_\pm$ 的迹为 $4(1-2s_\pm^2)^2-1$。用整套标架观察时，两条路径的输运完全相同恰在 $s_\pm^2\in\{0,1\}$ 时发生。对 $0<\lambda<1$ 和 $0<a,b<\pi/2$，两种制备都留下可测的标架差。在这个范围内，同一直接路径至多与两个顺序中的一个同时满足终点、对数钟及切标架等价。

在整条实参数族上，有限个正方形能否检出平坦性？取 $a=b=h$，其中 $0<h<\pi/2$。闭路标架恒等的条件简化为

$$
\lambda h\in\pi\mathbb Z\quad\text{或}\quad(1-\lambda)h\in\pi\mathbb Z .
$$

确实，若两个正弦的绝对值都为一，其相位之和 $h$ 必须是 $\pi$ 的整数倍，与角长范围矛盾。一个尺度总会漏过无穷多个非平坦参数；例如 $\lambda=m\pi/h$ 对任意整数 $m$ 都通过该测试。

用同一联络分别测 $h_1=\pi/(3\sqrt2)$ 和 $h_2=\pi/(3\sqrt3)$，则两个闭路标架都恒等当且仅当 $\lambda=0$ 或 $\lambda=1$。若两个尺度都是 $\lambda h_i$ 为 $\pi$ 的整数倍，无理尺度比迫使 $\lambda=0$；若都是 $(1-\lambda)h_i$ 为整数倍，则 $\lambda=1$。交叉选择将给出 $1=3m\sqrt2+3n\sqrt3$，其中 $m,n$ 为整数，与 $1,\sqrt2,\sqrt3$ 在有理数上线性无关矛盾。这两种联络的曲率为零，因而沿任意两条同首末点的路径输运都相同。将两个 $h_i$ 同时除以任意正整数，论证依旧成立，故可以在任意小角域内实施这个两尺度判据。它使用精确的理想标架读数。

精确判据的两次读数，在有限分辨率下能否一致地排除大曲率？固定上面的两个角长，取 $\sqrt{2/3}$ 的连分数收敛子 $n/m$，再取 $\lambda=3m\sqrt2$。第一个正方形的标架精确复原。对第二个，$|m\sqrt{2/3}-n|<1/m$ 给出 $|\sin(\lambda h_2)|\leq\pi/m$。用迹差 $E=3-\operatorname{tr}H=16s^2(1-s^2)$ 计量偏离，则第二次读数满足 $E\leq16\pi^2/m^2$，而曲率系数 $|\lambda(\lambda-1)|$ 随 $m$ 无界增长。

如果事先知道 $|\lambda|\leq L$，对任意 $0<h\leq\pi/[4(L+1)]$，一个正方形就给出可用于误差预算的界：

$$
\frac{192}{\pi^4}\lambda^2(1-\lambda)^2h^4
\ \leq\ E\ \leq\
16\lambda^2(1-\lambda)^2h^4 .
$$

这时两个相位的绝对值都至多为 $\pi/4$，故 $|s|\leq1/2$。对每个因子使用 $2|x|/\pi\leq|\sin x|\leq|x|$ 即得。只要仪器给出的 $E$ 上界是 $\delta$，便有 $|\lambda(1-\lambda)|\leq\pi^2\sqrt{\delta/192}/h^2$。弧缩短时，要维持同一曲率判别能力，迹读数的绝对误差需按 $h^4$ 或更快下降。

在参数范围 $0<\lambda<1$ 内，除了检出曲率，还能恢复 $\lambda$ 本身。固定不等边长 $0<b<a<\pi/2$，分别制备上面带标签的 $q_+,q_-$，读出两个闭路迹。这时 $0<s_\pm\leq\sin(\lambda\pi/2)\sin((1-\lambda)\pi/2)\leq1/2$，所以由 $E_\pm=16s_\pm^2(1-s_\pm^2)$ 可以唯一恢复正数 $s_\pm$。两者之比满足

$$
\log\frac{s_+}{s_-}=G(\lambda)-G(1-\lambda),\qquad
G(z)=\log\frac{\sin(az)}{\sin(bz)} .
$$

因 $x\cot x$ 在 $(0,\pi/2)$ 严格递减，故 $G'(z)=a\cot(az)-b\cot(bz)<0$。右边关于 $\lambda$ 严格递减，在 $\lambda=1/2$ 处为零。一个已知长宽的矩形、两次带标签的制备和两个迹读数，就足以在这个参数区间唯一确定联络。交换两个制备的标签会把答案变为 $1-\lambda$。在 $\lambda=0,1$ 两端，所有闭路标架读数都恒等，二者需要开路径上的标架比较或扭率观测来区分。

### 一条直接弧与两条正交弧，何时输运同一个标架？ {#ou-native-direct-broken-frame-alias}

`ARGUED` 现在直接比较三角形的两条路线。设在左平移坐标下两腿的增量分别为 $g=e^{aU}$、$h=e^{bV}$，其中单位虚轴 $U,V$ 不平行，$0<a,b<\pi$；直接短弧的增量是 $gh$，角长为 $0<d<\pi$。用各自沿短弧选定的对数定义实数幂。对双不变联络 $\nabla^\lambda$，两路的完整切标架输运相同，当且仅当以下两个条件之一成立：

$$
\lambda(a,b,d)\in\pi\mathbb Z^3,\qquad
(\lambda-1)(a,b,d)\in\pi\mathbb Z^3 .
$$

沿增量 $g$ 的标架输运在左坐标中由 $g^{-\lambda}$ 共轭。两路相同等价于 $g^\lambda h^\lambda=\pm(gh)^\lambda$。若右边为实数，左边为实数就要求 $g^\lambda$ 与 $h^{-\lambda}$ 代表同一射线。由于其轴不平行，这只可能在两者均为实时发生，于是得到第一个条件。

若右边有非零虚部，其轴平行于 $\operatorname{Im}(gh)$。在基底 $U,V,U\times V$ 中，$\operatorname{Im}(gh)$ 的第三个系数是 $\sin a\sin b\ne0$。对 $\operatorname{Im}(g^\lambda h^\lambda)$，三个系数依次为

$$
\sin(\lambda a)\cos(\lambda b),\quad
\cos(\lambda a)\sin(\lambda b),\quad
\sin(\lambda a)\sin(\lambda b).
$$

两轴平行迫使第三个系数非零。前两个系数分别除以第三个，得到 $\cot(\lambda b)=\cot b$ 及 $\cot(\lambda a)=\cot a$。于是 $g^\lambda=\pm g$、$h^\lambda=\pm h$，还须有 $(gh)^\lambda=\pm gh$，得到第二个条件。反向代入可验证两条件的充分性。特别地，对 $0<\lambda<1$，每个这样的非退化三角形都能区分直接与折线输运，即使正交三角形的两路对数钟已经相等。

反复切换矩形尺度并非直接比较三角形所必需。回到原生半周旋转 $C_i,C_j$ 的有理输入 $q_t=(1+ti+tj+t^2k)/(1+t^2)$，其中 $t=1/n$，$n\geq2$ 为偶整数。直达 $C_k$ 与依次执行 $C_i,C_j$ 的终点相同。两腿等长 $a=2\arctan(1/n)$，直接短弧长为 $d=\arccos(\cos^2a)$。三角形为非退化直角三角形，两路对数钟相等。它们的完整切标架输运精确相同，当且仅当 $\lambda=0$ 或 $\lambda=1$；单个这样的制备已足以作此判定。

事实上，令 $s=(n^2-1)/(n^2+1)$，则 $\cos a=s$、$\sin a=2n/(n^2+1)$。故 $e^{ia}\in\mathbb Q(i)$，而 $\sin d=\sin a\sqrt{1+s^2}$ 给出 $e^{id}\in\mathbb Q(\sqrt{-2(n^4+1)})$。对偶整数 $n$，$2(n^4+1)$ 模四余二，不可能是平方数。这两个不同二次域的交是 $\mathbb Q$。若 $a/d$ 有理，$e^{ia},e^{id}$ 的某两个正整数次幂相同，公共值只能是有理单位圆点 $\pm1$。这会迫使 $2\cos a$ 为代数整数，但它是严格介于一和二之间的有理数。因此 $a/d$ 无理，前述三角形判据的两个分支仅留下 $\lambda=0,1$。取 $n=2$ 得 $(\cos a,\cos d)=(3/5,9/25)$；令偶数 $n$ 增大即可将整个比较缩到任意小弧上。

固定上述任一个三角形，有限精度仍可能误认。取 $d/a$ 的连分数收敛子 $j/m$，并设 $\lambda=m\pi/a$。两腿的末标架在左平移坐标中都由实四元数共轭，直接路径的迹差则为 $4\sin^2(m\pi d/a)\leq4\pi^2/m^2$。因而在任意给定的正容差下，都存在曲率任意大却能通过这个单三角形测试的参数。

### 保留全部卦门对称，有限次检验还能决定全局平坦性吗？ {#ou-native-finite-frame-symmetry}

`ARGUED` 上面的单三角形判据使用了**所有**左右平移下的不变性。如果只要求 §38.18 的有限原生门群对称，则任何有限条指定的大圆弧都允许一个解析反例。令 $\mathcal P$ 为这些弧所在的二维线性平面及其全部原生门像组成的有限集。在单位旋量球上定义

$$
f(q)=c\prod_{P\in\mathcal P}\|\operatorname{pr}_{P^\perp}q\|^2 .
$$

每个原生门正交地置换这些平面，故 $f$ 在门群下不变。它沿所有测试弧为零，而有限个真平面不能覆盖整个球，所以可选 $c>0$ 使 $\max f=M$，其中 $M>1$ 任取。

在左平移坐标中，给平坦联络 $\nabla^0$ 加上双线性张量 $f(q)[X,Y]$，得到 $\nabla^f$。每个双侧旋转对左坐标施加同一个保括号旋转，因此全部原生门仍保持该联络。叉积形式的附加项保持度量，并因 $[X,X]=0$ 而保留所有带原参数的大圆测地线。沿预先选择的每一条弧，$\nabla^f$ 的标架输运与 $\nabla^0$ 逐点相同。对左不变场，其曲率却为

$$
R^f(X,Y)Z=(Xf)[Y,Z]-(Yf)[X,Z]+f(f-1)[[X,Y],Z].
$$

在 $f=M$ 的最大点前两项消失，后一项的系数是 $M(M-1)$，可任意大。故即使给出所有原生门的对称、相同的大圆速率、相同的对数钟及有限次理想标架检验，仍须另外约束联络的空间变化，才可从这些局部观测推出全局平坦性。

### 遍及球面的标架比较能确定什么？ {#ou-frame-spatial-curvature-control}

`ARGUED` 如果把比较扩展到每一点，度量与同参数大圆本身能把输运限制到什么范围？设联络光滑、保持圆球度量，且具有与 $\nabla^0$ 相同的带参数测地线。在一点取差张量 $A=\nabla-\nabla^0$。测地线方程给出 $A(X,X)=0$，极化后 $A$ 在前两个输入上反对称。度量相容又使 $\langle A(X,Y),Z\rangle$ 在后两个输入上反对称。因此它是三形式。在定向三维切空间上三形式只有一个独立系数，故在左平移坐标中有唯一光滑实函数 $f$ 使 $A(X,Y)=f(q)[X,Y]$。上面的可变系数族于是给出了全部这样的联络。

令 $X,Y$ 为任意一对正交单位左不变场，记 $Z=X\times Y$。代入曲率式得到

$$
R^f(X,Y)Y=4f(1-f)X-2(Yf)Z .
$$

在同一点，只需一对无穷小正交方向就可从标架回转恢复切面分量 $K(q)=\langle R^f(X,Y)Y,X\rangle=4f(q)(1-f(q))$。若在每一点该分量都为零，则 $f(q)\in\{0,1\}$；球面连通，故恰有两个全域选项 $f\equiv0,1$。两者都实际给出平坦输运。这条全域结论使用了处处的无穷小方向比较。

也有稳定版本。若在整个球上都测得 $|K(q)|\leq\epsilon<1$，则 $f$ 不可能经过 $1/2$，因为在那里 $K=1$。连续性使全域处在同一侧。由 $(2f-1)^2=1-K$ 可知存在同一个 $j\in\{0,1\}$ 使

$$
\sup_q |f(q)-j|\leq \frac{1-\sqrt{1-\epsilon}}2 .
$$

取常数 $f=(1-\sqrt{1-\epsilon})/2$ 即达此界。这个误差界控制联络的系数；控制系数的空间导数还要使用上式中的横向回转分量。

若观察者只能在不同基点抽样，如何得到全域误差界？假设 $0\leq f\leq1$，沿圆球角距离的 Lipschitz 常数至多为 $L>0$，并以归一化球面体积平均 $K=4f(1-f)$，记平均值为 $\mu$。单位三球上半径 $r\in[0,\pi]$ 的球占比为 $v(r)=(r-\sin r\cos r)/\pi$。如果存在一点 $f=1/2$，则在该点半径 $r_0=\min(\pi,1/(4L))$ 内都有 $1/4\leq f\leq3/4$。于是 $\mu\geq3v(r_0)/4$。测得低于这个阈值的平均值，就能确定全域处在同一平坦分支一侧。

此时取同一侧的平坦常数 $j\in\{0,1\}$，令 $m=\max_q|f(q)-j|$。半径 $\min(\pi,m/(2L))$ 的峰值邻域中，$|f-j|\geq m/2$，且 $K\geq2|f-j|$。因此

$$
\mu\geq m\,v\!\left(\min\!\left(\pi,\frac{m}{2L}\right)\right).
$$

对固定 $L$，因 $v(r)\sim2r^3/(3\pi)$，当 $\mu\to0$ 时有 $m=O((L^3\mu)^{1/4})$。四次根的阶可以达到：在一个小测地球内放置高度为 $m$、半径与 $m/L$ 成比例的固定形状光滑径向凸起，球外取零。选取归一化形状的斜率上界即可满足所给 Lipschitz 限制。凸起中央一个固定比例的区域仍有高度至少 $m/2$，故其平均曲率与 $m^4/L^3$ 同阶。以上界针对真实空间平均，有限样本还需计入抽样误差。

### 用一对已标定方向恢复空间变化 {#ou-frame-horizontal-recovery}

`ARGUED` 同一对左不变正交方向 $X,Y$ 若能在各基点重复使用，完整的**带符号**无穷小标架回转还能决定空间变化。继续取 $Z=X\times Y$，于是 $[X,Y]=2Z$。除上述 $K$ 外，算子 $R^f(X,Y)$ 给出

$$
Xf=-\tfrac12\langle R^f(X,Y)X,Z\rangle,\qquad
Yf=-\tfrac12\langle R^f(X,Y)Y,Z\rangle,\qquad
Zf=\tfrac12\{X(Yf)-Y(Xf)\}.
$$

前两式由曲率公式得到，第三式来自左不变场的李括号。若另一个光滑联络 $\nabla^g$ 在每一点这同一个平面上都给出相同的算子，则 $f-g$ 的三个方向导数都为零，故 $g=f+c$，其中 $c$ 为常数。切面分量也相同，代入 $K=4f(1-f)$ 得 $c(1-2f-c)=0$。所以非恒定的 $f$ 由这组观测唯一决定。对常系数，恰有 $f$ 与 $1-f$ 的歧义，两者在 $f=1/2$ 时重合。

还有一个恢复步骤。只要 $Xf$ 或 $Yf$ 在一点非零，取相应方向 $D$，就有 $f=(1-(DK)/(4Df))/2$。从该点起，已恢复的三个方向导数给出其余各点的值。若处处 $Xf=Yf=0$，李括号保证 $f$ 为常数。这个辨识使用带定向的标架读数及其基点变化；单独测量标架旋转角的绝对值会丢失求方向导数所用的符号。

[零点谱读数与素数平滑](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)。

- <a id="ou-native-right-frame-rh-clock"></a>[配对零点探针能读出这个三角形的输运差吗？](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)
- <a id="ou-native-frame-phase-gram"></a>[缩短弧时，零点相位比较还剩多少分辨率？](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram)
- <a id="ou-index-covolume-route-comparison"></a>[双侧比较与标定读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-index-covolume-route-comparison)
- <a id="ou-native-paired-harmonic-memory"></a>[分开读取各段时钟，能否判定它们共用了同一个零点？](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-paired-harmonic-memory)
- <a id="ou-native-proper-route-marginals"></a>[每条较短子路径都已标定，整段拼接还有自由度吗？](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-proper-route-marginals)
- <a id="ou-rh-prime-smoothing-window"></a>[已验证的 RH 对平滑后的素数余项给出什么？](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)

### 无原点三元比较能否判定第四个角？ {#ou-native-ternary-rectangle}

`ARGUED` 按《量子几何》§39.1 的 AXIOM-Ω 四元数表示，三元运算为 $[X,Y,Z]=X\bar YZ$，读数为 $\kappa_\Omega(X,Y)=(1+\langle X,Y\rangle)/2$。把上面的矩形记为 $Q=q_\pm,A=C_iQ,B=C_jQ,C=C_kQ$。两个输入之间只需反射 $k$ 坐标即可把四个顶点逐一对应，因而所有两两读数都相同。现在从已知的 $A,Q,B$ 按两种次序补出第四点，再用同一读数与实际的 $C$ 比较，得到

$$
q_+:\ [B,Q,A]=C,\qquad q_-:\ [A,Q,B]=C,\qquad
|[A,Q,B]-[B,Q,A]|=2\sin a\sin b .
$$

例如在 $q_+$ 上，$B\bar Q A=e^{-iu}e^{jv}e^{-jv}e^{-iu}e^{iu}e^{-jv}=C$。对 $q_-$，次序交换。要算两种预测相距多远，可把 $Q$ 在计算中平移到单位旋量，令 $x=\bar Q A,\ y=\bar Q B$。两种预测的弦长是 $|xy-yx|=2|\operatorname{Im}x\times\operatorname{Im}y|$。这两个虚部垂直，长度分别为 $\sin b,\sin a$。所以正确次序读数为一，反向次序为 $1-\sin^2a\sin^2b$。在 $a=b=2\arctan(1/2)$ 的有理例中，后者为 $369/625$。对于每个正的非退化矩形，一个有序三元运算和一次比较便可分辨这两种补角；仅记录六项两两读数则会将二者识别在一起。

`ARGUED` 这个次序判据可以只用四个带标签的单位旋量写出。按 $Q,A,B,C$ 排列坐标行，令 $M$ 为所得实矩阵，$G=MM^\top$，即 $G_{XY}=2\kappa_\Omega(X,Y)-1$。采用 $(1,i,j,k)$ 的定向，写 $D=\det M$。则

$$
2\kappa_\Omega([A,Q,B],C)-1
=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}+D,\qquad
D^2=\det G .
$$

交换 $A,B$ 只改变 $D$ 的符号。证明时将四个旋量同时左乘 $\bar Q$，实内积与定向都保持。把平移后的 $A,B,C$ 的虚部分别记为 $u,v,w$，乘积 $AB$ 的交叉项与 $C$ 的内积贡献 $(u\times v)\cdot w=D$。其余点积项合并即得上式。因此两个有序读数之差恰为 $D$。即使只读两两比较，也可算出差的模 $\sqrt{\det G}$。

这给出四个制备的精确唯一性范围。相同的 $G$ 确定一个正交变换将第一组带标签旋量映至第二组，因为相应向量之间的线性映射在其张成空间上保内积。若 $G$ 满秩，允许的整体坐标变换保定向时，这些构形分成两个类，$D$ 的一个符号位即可选定。一次有序三元读数可提供该位。秩不足时，任一延拓可借助在正交补内的反射选为保定向，于是只有一个类，两种有序读数也相同。此分类使用有符号单位旋量以及带标签的比较数据。

[射线目录与镜像对比度](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md)。

- <a id="ou-native-ternary-projective-reading"></a>[有符号旋量与射线的次序比较](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-native-ternary-projective-reading)
- <a id="ou-ray-gram-cycle-signs"></a>[射线目录缺少哪些符号？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-gram-cycle-signs)
- <a id="ou-ray-three-step-optimum"></a>[多一次三元运算能提高多少分辨率？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-three-step-optimum)
- <a id="ou-mirror-joint-reachability"></a>[两个镜像上的联合可达闭包](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-mirror-joint-reachability)
- <a id="ou-ray-congruence-obstruction"></a>[只能逼近满幅的有理射线例子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-congruence-obstruction)
- <a id="ou-norm30-mod-four"></a>[平方范数为三十时，读数能精确相差一吗？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-norm30-mod-four)
- <a id="按整数高度计数哪些中心只能逼近满幅"></a>[按整数高度计数，哪些中心只能逼近满幅？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-integer-hub-height)
- <a id="缩短中心弧时需要多少次操作才能分辨镜像"></a>[缩短中心弧时，需要多少次操作才能分辨镜像？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-shrinking-arc-cost)
- <a id="有限次能恰好分辨的中心也可以任意靠近恒等射线吗"></a>[有限次能恰好分辨的中心，也可以任意靠近恒等射线吗？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-finite-unit-contrast)
- <a id="ou-ray-rh-binary-transport"></a>[原始读数已经相差一时，算术探针能保留多少？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-binary-transport)
- <a id="ou-ray-native-joint-subgroup"></a>[原生四面体中心的精确满幅读数](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup)
- <a id="ou-ray-ternary-depth-classification"></a>[哪些四维射线目录确实需要第二次合成？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-ternary-depth-classification)
- <a id="ou-ray-rh-biased-comparison"></a>[成对零点的算术投影能否读出镜像符号？](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-biased-comparison)
- <a id="ou-native-signed-spinor-reference"></a>[有符号旋量比较的原生参照](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-native-signed-spinor-reference)

[带时钟的矩形与观察者读数](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)。

- <a id="ou-native-rectangle-fixed-time"></a>[固定总时间的矩形重复实验](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-fixed-time)
- <a id="ou-native-rectangle-prime-slopes"></a>[从矩形输运扫描到素数幂](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)
- <a id="ou-native-rectangle-spectral-memory"></a>[何时重新抽取零点纵坐标？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-spectral-memory)
- <a id="ou-native-padding-hopf-ticks"></a>[每条指令都读取一次，哪个霍普夫方向最灵敏？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-padding-hopf-ticks)
- <a id="ou-native-word-error-transport"></a>[线性化在何时放大误差？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)
- <a id="ou-native-right-loop-frame-budget"></a>[固定对数钟时与固定速率下的标架输运](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)
- <a id="ou-unlabeled-native-return-histogram"></a>[擦去地址后还能辨认什么](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-unlabeled-native-return-histogram)
- <a id="ou-unlabeled-native-spectral-probe"></a>[用配对零点读出无地址门数据](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-unlabeled-native-spectral-probe)

若仪器保留每枚零点的高度标签，可以问一个逐尺度的问题：两套制备各自都能对上读数，整段尺度能否共用一次标架校准？在这个 `MODEL` 中，取不同正零点的尺度 $t_j=1/(2\gamma_j)$。两臂有共同的相位参考。每批至多六份相对旋量共用一枚均匀四面体右门，各份可独立选择自旋极化方向与合束相位。这台仪器在单一尺度上的全部端口分布确定旋量至四面体共轭。设两套制备的四个坐标在包含 $0$ 和各 $t_j$ 的同一开区间上实解析。若每个高度的全部端口分布相等，从十二种四面体旋转中选出的一种必在无穷多个不同高度上把两份旋量对齐。那些尺度趋于 $0$，解析恒等定理便让这一次标定适用于整个区间。[单尺度的六探针判别](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7274649547)

实验中还须问，读数只相差一点时会怎样。前两处尺度约为 $0.03537$ 和 $0.02378$。在两者之间取 $c=0.03$，令 $h(t)=(t/c)^2\epsilon^2/((t-c)^2+\epsilon^2)$，沿一个固定轴制备单位旋量 $(1-h^2,2h,0,0)/(1+h^2)$。它在零尺度与恒等制备有相同的值和一阶导数。在每个实际取样点，$|t_j-c|>1/200$；取 $\epsilon=10^{-8}$，两份制备在任意预设六探针上的报告律总变差小于 $1.3\times10^{-21}$。但在 $c$ 处旋量的实部为零。把六个合束相位一齐校到恒等制备的亮端，恒等制备六次全亮的概率为一，另一份只有 $1/64$。所以，即使响应是四次有理函数，精确读数给出的共同标定仍可对取样误差极为敏感。[全部谱高的误差界与缺口中的读数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7275078292)

## 3.4.1.1.3.2 固定耗时下的原生闭路 {#calibration-ou-native-clock-loops}

`ARGUED` 即使整个门字实现恒等作用，读取中间指令也能改变霍普夫相位。取门 $30$，左旋子为 $L=(1+i+j+k)/2$，右旋子为 $\bar L$，故将 $q$ 送至 $LqL$。由于 $L^3=-1$，重复三次可将任何输入复原。取输入 $q=1$，令 $u=(i+j+k)/\sqrt3$。门依次经过 $1,L^2,L^4,1$，每一步都沿有向大圆 $e^{tu}$ 上角度为 $2\pi/3$ 的短弧前进。参考霍普夫联络沿该大圆的读数是 $\langle u,i\rangle\,dt=dt/\sqrt3$。一个完整门字给出

$$
J=2\pi/\sqrt3.
$$

在同一个制备上插入任意个数 $n$ 的这种恒等门字，所实现的门作用相同。如果记录了中间短弧，相应水平相位 $e^{-2\pi i n/\sqrt3}$ 在圆上稠密，因为 $1/\sqrt3$ 是无理数。这些逐条指令的弧具有端点重叠 $-1/2$，超出了前述对数钟要求正重叠的定义域，在其上仍能定义水平输运。因此在规定的输运模型中，仅要求端点作用等价，就容许一整组在圆上稠密的相位。

即使每段的重叠均为正，路径拼接也会积累一种在等耗时下增长的歧义。仍在上述同一 $q=w+ri$ 制备上，使用门 $30030$ 的三次循环及逆门 $1$ 的三次循环。写 $b=a\tan(a/2)>0$。重复 $n$ 圈，每圈任选一种定向。每条历史都恢复旋子，在正的对数钟下耗时均恰为 $3nT(a)$。若选正向共 $k$ 圈，相对于全逆向历史，其相位遍历 $\{e^{2ikb}:0\leq k\leq n\}$，因为正向联络积分为 $-b$，反向为 $b$。

若 $b/\pi=p/d$ 是最简分数，不同等时相位的数目为 $\min(n+1,d)$。若 $b/\pi$ 为无理数，则恰有 $n+1$ 个，并且对每个预定的角容差，充分多圈后这些相对相位在该容差内覆盖整个圆。后一结论来自无理旋转的稠密性和圆的紧致性。随 $a$ 从 $0$ 增至 $\pi/2$，$b$ 从 $0$ 严格递增至 $\pi/2$，所以共振角组成可数稠密集。任意小的正弧长范围内都能选择非共振弧，例如对整数 $N\geq3$ 取 $b/\pi=\sqrt2/N$。每条历史都沿途测量投影路径和水平联络。在每个重复数上固定总正耗时和端点作用后，仍可得到上述随圈数增长的相位集。

在缩小圆弧的同时，把总的物理钟读数固定在一个指定值，相位还能展宽到什么范围？固定 $t>0$ 和 $K>0$，记 $H=t/(3K)$，对每个重复数 $n$ 制备共同弧角 $a_n=\arccos(e^{-H/n})$。每条由 $n$ 个正向或反向三门循环组成的历史都恰好耗时 $t$，并返回本次制备的初始旋子；当 $n$ 增大时，该旋子趋于 $1$。记 $b_n=a_n\tan(a_n/2)$。提升后的联络读数组成等距集合 $\{(2k-n)b_n:0\leq k\leq n\}$。令 $x=-\log\cos a$，则 $a\tan(a/2)=x-x^2/6+O(x^3)$，故两端趋于 $\pm H$，且 $nb_n=H-H^2/(6n)+O(n^{-2})$。间距 $2b_n$ 趋于零，因而全部实数极限读数恰为 $[-t/(3K),t/(3K)]$。对 $2\pi$ 取模后，当且仅当 $t\geq3\pi K$ 时，覆盖整个相位圆。

对每个有限正弧角均有严格不等式 $a\tan(a/2)<-\log\cos a$。两边之差（右减左）的导数为 $\int_{a/2}^a\sec^2 v\,dv-(a/2)\sec^2(a/2)>0$。所以有限历史的读数位于极限端点之间。如何选取定向也会影响观测。若每圈定向独立且等概率，提升读数的均值为零，方差为 $nb_n^2\leq H^2/n$，故均方收敛到零。即使正耗时完全相同，可控定向与无偏随机定向也能给出不同的极限相位观测。上述阈值使用这族原生三门循环、指定的对数钟和联络。

覆盖整个相位圆所需的时间依赖于允许使用哪些原生循环。存在一个阈值更低的四门恒等字。由 $q=w+rj$ 出发，依次执行门地址 $14,910,14,910$。四个共轭旋子的乘积为 $-1$，因此对所有旋子都实现恒等作用。本制备的虚部方向在共同半径 $r$ 上依次经过 $j,k,-j,-k,j$。每对相邻顶点的重叠均为 $s=1-r^2=\cos a>0$。各个有向叉积在 $i$ 方向上都贡献 $r^2$，线性项则首尾相消。参考联络积分和耗时分别恰为 $-4a\tan(a/2)$ 和 $4T(a)$。逆向执行四步，积分随之变号。三维测地弧的转角接近直角，其精确内角余弦为 $-(1-s)/(1+s)$。

在固定总时间 $t$ 下，取 $a_n=\arccos(e^{-t/(4Kn)})$，每一圈可选择任一定向，共执行 $n$ 圈。使用上文同一种网格加密论证，提升读数的全部极限构成 $[-t/K,t/K]$。因此，只要 $t\geq\pi K$ 即可在极限中覆盖整个圆，其中包括小于三门循环阈值的时间。这一系数来自多边形的四个有向面积贡献。以上分别给出两族指定回路的可达集；若要对所有允许路径寻优，还需独立的界。

## 3.4.1.1.3.3 路径拼接处的正交条件 {#calibration-ou-native-right-junctions}

`ARGUED` 要求**每一个**接缝都精确正交，会改变路径拼接的规则。回到 [$A>B$ 的制备](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)，记 $p=(A,B,0)$、$u=(0,A,B)$、$v=(-B,0,A)$。将三门 $30030,14,65$ 重复两遍，虚部方向在共同半径 $r$ 上依次经过 $p,u,v,-p,-u,-v,p$。这六门实现恒等作用。相邻顶点重叠均为 $s$，隔一步的顶点重叠均为 $s^2$，重复整圈时的接缝也满足这两式，故各个转角都是直角。这些方向的有向叉积之和为 $2(1+AB)(1,-1,1)$。用 $r^2(1+AB)=1-s^2$，得到参考霍普夫联络积分恰为 $J=-2a\sin a$，每圈正钟时为 $6T(a)$。

在此制备的十二方向四面体轨道中，有向的第一条边决定整条等弧长直角路径。相邻点的虚部方向点积须为 $AB$，隔一步的点积须为 $-AB$。除 $\pm AB$ 外，可能的点积仅有 $\pm1$ 和 $\pm(A^2-B^2)$，在整个 $0<AB<1/3$ 内这些值互异。例如 $p,u$ 之后，与 $u$ 点积为 $AB$ 的邻点是 $(\pm A,B,0)$ 及 $(\pm B,0,A)$。只有 $v$ 还与 $p$ 点积为 $-AB$。直接枚举证实全部 $48$ 条有向边均有唯一续步，并把它们分为八条有向六环，各环的带符号 $i$ 向面积和绝对值相同。在这条轨道上，若一圈走完立即反向且保持同一正弧长，就会在接缝处破坏直角条件。

固定耗时 $t$，取 $a_n=\arccos(e^{-t/(6Kn)})$，不重置方向地拼接 $n$ 圈。保持所有转角为直角的路径，其提升积分的可能极限恰为 $\pm2t/(3K)$，因为每一整圈都保持定向且 $a_n\sin a_n\sim t/(3Kn)$。若计时方案明确允许在圈与圈之间重置入射方向，则每圈的定向可分别选为正或反，极限读数遂布满 $[-2t/(3K),2t/(3K)]$。两种实验使用相同的顶点、时钟、圈内直角和总耗时；区别在于对接缝的约束。

唯一续步具有有限的角容差。在十二方向轨道上固定相邻重叠 $s$，记候选续步的内角为 $\psi$。若第一和第三个顶点的虚部方向点积为 $d$，则 $\cos\psi=r^2(d+AB)/(1-s^2)$。记 $D=A^2-B^2>0$。每条边有三种共同的候选点积 $d=1,AB,-AB$，第四种为 $-D,+D$ 中的一个。先经过 $p=(A,B,0)$ 再到 $u=(0,A,B)$ 时，第四种为 $-D$。逐顶点枚举邻点可知，这个符号各对应 $24$ 条有向边。在每条边上，$d=-AB$ 都是唯一的直角续步。遍历所有边，错误续步绝对余弦的最小值为

$$
g(s)=\min\left\{\frac{s}{1+s},\frac{\sqrt{4+4s-3s^2}-s}{2(1+s)}\right\}.
$$

第一支来自 $d=AB$，在 $s$ 不超过 $(1+\sqrt{13})/6$ 时最小。第二支来自 $d=-D$，从该值起最小。例如 $g(1/2)=1/3$。当 $a\to0$ 时，全轨道的最小间隔 $g(\cos a)$ 趋于 $(\sqrt5-1)/4=\sin(\pi/10)$，故极限中整条轨道上最接近直角的错误续步也与直角相差 $18$ 度。

若直接读取端点重叠，则所有边上的最小间隔为 $(1-s^2)g(s)\sim a^2\sin(\pi/10)$。若每个候选的重叠绝对观测误差至多为 $\delta$ 且 $s$ 精确标定，则当 $2\delta<(1-s^2)g(s)$ 时，给相对 $s^2$ 的偏差设阈值即可辨出每一条边的正确续步。在达到该最小值的边上，正确续步与最近错误续步的两个误差区间一旦重叠，就能产生同一个观测值。

`ARGUED` 若要保持上述两个极限相位，**每个**接缝究竟要有多接近直角？如果可随目标相位选择重置位置，只需一次方向重置，就能实现 $[-2t/(3K),2t/(3K)]$ 中的每个极限读数。取 $n$ 个六门循环，前 $k$ 圈取同一定向，余下 $n-k$ 圈取反向。至多只有一个接缝失去正交，带符号圈数已为 $2k-n$。反向处的第一条新边沿上一条边原路返回，其内角为零，故 $|\cos\psi|=1$；其余受检内角的余弦都为零。因此对任何有限 $p>0$，在 $6n-1$ 个内部接缝上，转角残差的 $p$ 次幂平均至多为 $1/(6n-1)$，趋于零。但在相同总耗时下，提升读数的极限仍布满整个区间。在本实验中，按间隔统一控制每个接缝和控制整条路径的平均偏差，所得结果不同。

也可采用统计假设。设路径有 $M=6n-1$ 个内部接缝，给定此前续步全都正确时，各接缝续步错误的概率至多为 $p_n$。由此至少发生一次错误的概率至多为 $Mp_n$，无须独立性。固定钟时下 $a_n^2\sim t/(3Kn)$，因此 $p_n=o(a_n^2)$ 足以保证路径以趋于一的概率始终保持一种严格定向。若各接缝的错误标志独立且概率均为 $p_n$，则全程无错的精确概率为 $(1-p_n)^M$，在 $Mp_n\to c$ 时趋于 $e^{-c}$。这里考察的是不中断的正交续步概率。一旦发生错误，最终相位还依赖后续指令。

## 3.4.1.1.3.4 改变取向时的几何相位 {#calibration-ou-right-loop-orientations}

`ARGUED` 对固定弧长 $0<a<\pi/2$，任何光滑霍普夫主圆联络都能在某个取向上看到这个六边直角回路的非零相位。这里假设可以任选单位四元数 $S$，把整条旋子路径 $P_a$ 左乘 $S$，同时保持被测联络固定。这要求连续改变制备与路径的标架。每个 $SP_a$ 仍闭合，弧长、直角和拼接处均保持。对复合 $m\ge1$ 圈后的相位同 $1$ 的弦距，在光滑联络与取向之间有精确界

$$
\inf_{\alpha'}\max_{S\in SU(2)}
  \left|1-\exp\!\left(-im\oint_{SP_a}\alpha'\right)\right|
  =2|\sin(m a\sin a)|.
$$

写 $\alpha'=\alpha+n^*\beta$，其中 $n$ 为霍普夫映射，$\beta$ 为基面上的光滑一形式。参考联络 $\alpha$ 左不变。按归一化 Haar 概率取 $S$，所诱导的基面旋转使 $\beta$ 的拉回平均为旋转不变的一形式。绕每个基点法向的半转反转切平面内的每个向量，故此平均形式处处为零。因此连续实函数 $S\mapsto\oint_{SP_a}\alpha'$ 的平均值为参考积分 $-2a\sin a$。取向空间紧且连通，某个取向恰好给出这个值。将同一取向的回路拼接 $m$ 次即得下界，参考联络在每个取向上都达到等号。特别地，单圈界在整个开弧长区间内为正。取 $m=2$ 时，唯一满足 $2a\sin a=\pi/2$ 的弧角保证每个光滑主联络都存在一个取向，其二圈相位恰为 $-1$。

一次转直角与直达短弧之间，能够观测到哪些霍普夫相位？在 AXIOM-Ω 的圆旋子几何上，将直角顶点置于 $1$，两端点为 $x=\cos a+u\sin a$、$y=\cos b+v\sin b$，其中 $u,v$ 是正交的单位虚方向且 $0<a,b<\pi/2$。直达弧长为 $c=\arccos(\cos a\cos b)$。对数钟在每种取向下都给出相同耗时。沿 $x$ 到 $1$ 再到 $y$ 前进，沿直达短弧从 $y$ 回到 $x$。记 $h=c/\sin c$。对于参考霍普夫联络，有向积分等于下列向量的 $i$ 分量，

$$
V=(-a+h\cos b\sin a)u+(b-h\cos a\sin b)v+h\sin a\sin b\,(u\times v).
$$

两条径向弧给出 $-au+bv$，返回弧给出 $h\operatorname{Im}(\bar y x)$，其中系数 $h\sin a\sin b$ 为正。允许遍历所有取向的正交对 $(u,v)$，记 $L=|V|$，则实数积分恰好遍历 $[-L,L]$，其中包含零。若均匀旋转该正交对，积分在此区间上均匀分布，因为单位向量均匀旋转后沿固定方向的分量在 $[-1,1]$ 上均匀分布。若重复整数次 $m>0$，平均相位为 $\sin(mL)/(mL)$。

当联络未知时，上述计算也给出精确界。除了改变直角取向，还允许将每组比较任意左平移。对光滑主霍普夫联络记平移后的闭路积分为 $J'$。固定一对有向切矢后，按 Haar 概率在左平移上求平均，因底球一形式的旋转平均消失，所得等于参考积分。由此至少一次平移精确达到参考值。于是当切矢取向变化时，对于这个未知联络，$[-L,L]$ 中每个读数都可达到。参考联络本身的可达集恰为该区间，故

$$
\inf_{\alpha'}\max_{\rm placements}|1-e^{-imJ'}|=2\sin\bigl(\min(mL,\pi)/2\bigr).
$$

这里的实验位置包括基点和切标架的变化。由此，对任意这样的联络，均可能在一次放置中观察到相位相等，同时在相同正弧长和相同耗时下，总能找到另一种放置，测出非零相对相位。

## 3.4.1.1.3.5 由圆形路径反演曲率 {#calibration-ou-hat-curvature-inversion}

`ARGUED` 有限大小的回路也可以检验观察者能辨识霍普夫联络的哪些空间变化。允许从输入 $1$ 执行门 $30$ 的循环，并允许连续左标架平移。其大圆为 $q(u)=e^{u v}$，其中 $v=(i+j+k)/\sqrt3$、$0\leq u\leq2\pi$。投影方向绕 $v$ 转过角度 $2u$，且高度恒为 $c=1/\sqrt3$，故以正向将球帽边界描画两遍。曲率为 $-\kappa\omega/2$ 时，水平相位为 $\exp(iM_c\kappa(p))$，其中 $p$ 为球帽中心，$M_c\kappa(p)=\int_{p\cdot n\geq c}\kappa(n)\,d\omega(n)$。对于参考联络，直接计算的提升积分 $2\pi/\sqrt3$ 与两遍球帽的通量 $-2\pi(1-1/\sqrt3)$ 相差一整圈。若在所有帽心连续获知圆值相位，则其取值的实数提升在均值指定为 $2\pi(1-c)$ 后唯一，因为帽心所在球面单连通，且曲率乘子的均值为一。

更一般地，在指定的 $-1<c<1$ 处将一个纬线圆走两遍，再扫描其帽心。对 $\ell$ 次球谐，球帽积分将该分量乘以 $2\pi\int_c^1P_\ell(u)\,du$，这可由旋转对称性及在极点处评价带谐函数得到。这里 $P_\ell$ 是 Legendre 多项式。对 $\ell\geq1$，积分其微分方程可得上式去除 $2\pi$ 后的积分为 $(1-c^2)P'_\ell(c)/[\ell(\ell+1)]$。因此该次球谐不可见当且仅当 $P'_\ell(c)=0$。在半球处所有正偶数次分量都消失，在单位曲率乘子上加一个绝对值任意小的 $P_2(n\cdot i)$ 倍数，所有帽心处的相位均不变。原生高度 $1/\sqrt3$ 可见这一分量。在一个可数高度集之外，全部次数的乘子都非零，故一次精确的连续扫描可恢复光滑曲率并将联络确定到规范等价。就一般扫描而言，上述结论使用了额外的标架与纬度控制。[NIST 球谐加法公式](https://dlmf.nist.gov/14.30#E9)

从球帽扫描精确反演曲率，噪声放大量也可以计算。减去已知的平均曲率信号，记 $f=\kappa-1$。允许扫描全部帽高与帽心，并读取实数提升 $M_cf$。对扫描数据采用平方范数 $\int_{-1}^1\|M_cf\|_{L^2(S^2)}^2\,dc/(1-c^2)$。对光滑的零均值曲率偏差，它是有限的，因为在两端的极限球帽上信号均为零。对每个 $\ell\geq1$ 次球谐，扫描使输入范数乘以精确因子

$$
\sigma_\ell=2\pi\sqrt{\frac{2}{\ell(\ell+1)(2\ell+1)}}.
$$

将上文的球帽乘子平方后对 $c$ 积分，即可算出此因子。对 Legendre 方程分部积分给出 $\int_{-1}^1(1-c^2)P'_\ell(c)^2dc=2\ell(\ell+1)/(2\ell+1)$。因此在最高次数为 $D\geq1$ 的空间上，反演算子的精确范数为 $1/\sigma_D$，按 $D^{3/2}$ 增长。这里的放大量针对提升后的加权扫描数据中的加性误差。

只扫一个纬度与扫两个纬度，在有限带宽下也有区别。因奇数 $\ell$ 的 $P'_\ell(0)\ne0$，半球扫描对各奇数次均有响应。对每个正偶数次，乘子 $2\pi\int_c^1P_\ell$ 在 $c=0$ 处的导数为 $-2\pi P_\ell(0)\ne0$。所以给定任意截止次数 $D\geq2$，再加上一个高度 $c=\epsilon$，只要 $|\epsilon|>0$ 足够小，即可辨识不超过 $D$ 的每个次数。对两组提升扫描给予相同权重且固定 $D$，当 $\epsilon\to0$ 时，反演算子的范数为 $1/|\epsilon|$ 量级。移动极小的纬度就能解除退化，同时可测的新信息对误差相应更敏感。

<a id="calibration-ou-right-spectral-orientations"></a>[旋转标架下的带符号零点读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations)

接续阅读[球面时钟定律](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-positive-right-clock)。

## 带标签卦门的旋子读出 {#ou-labeled-gate-spinor-readout}

若保留门标签，就能用《量子几何》§38.18 的克利福德环面分割探测隐藏旋子。对单位四元数 $q$，令 $R_q$ 以共轭作用于纯虚四元数。两个实心环面所对应的带符号份额差为 $2\kappa_+(q)-1=i\cdot R_q i$。采用设置 $q\mapsto a q\bar b$，读数变为 $(R_a^{-1}i)\cdot R_q(R_b^{-1}i)$。单个卦门的两个探针轴可独立遍历 $\pm j,\pm k$。因此全部单门设置给出的，是 $R_q$ 横向子矩阵的四个带已知符号的矩阵元。这些读数仍有歧义。三爻旋子 $u_{+++}$ 与 $u_{+--}$ 的横向子矩阵相同，即使把正负识别，两者仍然不同。

若每种设置可在同一输入的新副本上执行两条带标签的指令，任一探针轴都能取 $\pm i,\pm j,\pm k$ 中的任意值。这可由三爻逆轴置换合成两次看出，左右选择彼此独立。此时带符号读数可恢复全部九个矩阵元，进而确定 $q$ 至相差一个符号。对上述无法区分的一对，先执行编码 $30030$ 再执行 $2310$，得到的份额差分别为 $+1$ 和 $-1$。对这种探测器，每种设置至多两门已足够，只许每种设置使用一个门则不足。这项实验假定已知门标签，可以重复制备输入，并可测量连续的带符号份额差。

**六个固定坐标读数足够，五个仍会发生碰撞。** 每种设置在同一旋子的新副本上执行两条带标签的指令，再读取一个有符号的份额差。校正已知符号后，每种设置读出 $R_q$ 的一个矩阵元。读取指标为 $j,k$ 的两列。由于 $R_q$ 保定向，两列的叉积给出指标为 $i$ 的第一列。证明下界时，任意五种设置至少漏掉四格，其中必有两格分属不同行和不同列。若每一对格都同行或同列，整组只能在一行或一列内。将这两格补成一个置换矩阵的非零位置，选取三个非零项的符号使行列式为 $+1$。同时反转漏读的这两项，行列式和全部已读矩阵元保持原值。所得是两个不同转动，对应的是符号等价下仍不同的旋子。

如果仪器在整批测量中带有一个未知零点，右卦的旋转还能分开多少种？用两段等长正弧沿两根固定正交轴先后测量自旋。首测的正负符号各以一半概率出现，待测门的标签与初态自旋独立。记两次测量之间右卦的共轭旋转为 $R$。在其前后插入已知门，把带符号坐标矩阵元 $c_j(R)$ 选作两次符号的相关系数。各档报告一个带绝对误差的时钟期望值 $b+Kc_j(R)+e_j$，其中零点 $b$ 对全部制备相同，增益 $K$ 已知，每档误差满足 $|e_j|\le\eta$。对候选 $R,S$ 写 $d_j=c_j(R)-c_j(S)$。两份记录可以相同，当且仅当 $|K|(\max_j d_j-\min_j d_j)\le4\eta$，因为可以用一个常数同时逼近所有 $Kd_j$，最小的最大残差是极差的一半。

右卦生成的 12 个旋转分属三种循环置换，每种置换有四种符号。允许反转探针方向并读取全部坐标时，两种不同置换的极差为 $2$，同一置换中两种不同符号的极差为 $4$。取双侧素数幂热迹 $P_v$，宽度参数为高斯方差 $v=1/64$。取素数地址 $t=\log 2$，按共同恒速将每段弧长换成预算 $h$。在上述无偏制备中，总增量为 $+2h$ 或 $-2h$ 的概率各为 $(1+c_j(R))/4$，其余增量为零。取热迹的期望便得到 $K=[P_v(t+2h)+P_v(t-2h)-2P_v(t)]/4$。固定 $\eta=10^{-3}$，每段预算依次为 $1/128,1/256,1/512$ 时，$|K|$ 约为 $0.00569304,0.00142823,0.00035737$。可保证逐一辨认的最大子集于是依次含 12、4、1 个旋转。只取原生 64 门覆盖的八个右旋转，三个数相应为 8、4、1。[共同偏移下的探针、区间复算和短弧界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277817259)

**五项自适应读数可恢复旋子（手工推导，`ARGUED`）。** 读出完整的第一列 $u$，选绝对坐标最大的指标 $\ell$。再读第二列 $v$ 中指标不同于 $\ell$ 的两项。由正交性 $u_\ell v_\ell=-\sum_{s\ne\ell}u_s v_s$ 求出缺项 $v_\ell$，其中 $|u_\ell|\ge1/\sqrt3$。取两列的叉积复原末列。

同一规则在小噪声下给出一致的线性误差界。根据第一列的观测值选取 $\ell$，设两个候选转动拟合所有五项读数的误差均至多为 $\eta$。每个候选的第一列都满足 $|u_\ell|\ge1/\sqrt3-2\eta$。两条正交等式相减给出缺项差的上界
$$
|v_\ell-v'_\ell|\le\frac{2(\sqrt2+\sqrt3)\eta}{1/\sqrt3-2\eta}
\qquad \left(0\le\eta<\frac1{2\sqrt3}\right).
$$
分子用到 $v$ 的两个已读坐标和 $u$ 的三个坐标的欧氏差。结合叉积，当 $\eta\to0$ 时，两候选的射影旋子距离至多为 $\eta$ 的常数倍。

四项自适应读取仍无法覆盖所有旋子。将输入转动限制在行列式为 $+1$ 的带符号置换矩阵。第一问给出零。若第二问与第一问分属不同行列，第二次也给零会留下三个置换位置模式，每个有四种符号。余下两个三值回答无法分开十二个候选。若第二问与第一问同行或同列，第二次答零留下两个模式，该行或该列的必占位置相同。第三问总有一个回答留下至少四个候选。若所问位置在两个模式里都被占据，则任一符号各有四个候选。若至少一个模式没有占据该位置，零答至少有四个候选。第四问的三种回答无法分开这四个候选。重复询问也会保留歧义。

读取两列全部六项的固定方案在射影旋子距离 $\min(\|q-q'\|,\|q+q'\|)$ 下具有一致误差界。对两个候选旋子取 $d=|\langle q,q'\rangle|$，令 $n$ 为 $R_q^{\mathsf T}R_{q'}$ 的单位转轴。所读两列的差的平方和为 $4(1-d^2)(1+(n\cdot i)^2)\ge4(1-d^2)$。因此，若两个候选的六个矩阵元各自相差至多 $\varepsilon$，其射影距离至多为 $\sqrt3\,\varepsilon$，因为 $2(1-d)\le2(1-d^2)$。这里用到已标定探针轴的有向读数，每种设置允许串联两条原有门指令。

**六个固定读数的锐噪声界（手工推导，`ARGUED`）。** 共同观测由六个标量组成，每项可在各自的误差区间内扰动，绝对误差至多为 $\eta\ge0$。两候选能产生同一受扰观测，恰好要求清洁读数逐项相差至多 $\varepsilon=2\eta$。取每项的中点即可给出共同观测。两个候选的射影距离锐界为
$$
\sqrt{2\left(1-\sqrt{\max(0,1-\tfrac32\varepsilon^2)}\right)}.
$$
把六个矩阵元之差的平方和与 $4(1-d^2)$ 比较即得上界。取 $n=(j+k)/\sqrt2$，并取共同转动 $U$ 使 $i$ 映为 $(i+j+k)/\sqrt3$。令两个候选转动为 $U\operatorname{Rot}_n(\alpha)$ 与 $U\operatorname{Rot}_n(-\alpha)$，其中 $0\le\alpha\le\pi/2$。两者在 $j,k$ 列的差分别为 $n\times j,n\times k$ 经 $U$ 作用后乘 $2\sin\alpha$。六个已读矩阵元之差的绝对值均为 $\sqrt{2/3}\sin\alpha$，而旋子射影距离为 $\sqrt{2(1-\cos\alpha)}$，故上界可达。当 $\varepsilon\ge\sqrt{2/3}$ 时该距离取最大值 $\sqrt2$。小 $\varepsilon$ 时斜率为 $\sqrt{3/2}$。若每项观测的误差分别至多为 $\eta$，两个候选存在共同观测的充要条件是六项无噪读数逐项相差至多 $2\eta$。

## 用三个标定标架恢复平方读数中的旋转 {#ou-three-common-calibrations}

`ARGUED` 一个固定标架 $F$ 读取 $F^{\mathsf T}RF$ 的九个带位置标签的逐项平方，输入和输出使用同一组基。三个固定标架足以恢复任意正旋转 $R$，从而把单位旋子恢复到整体符号。以平方项最大误差为自变量，统一的两点逆估计具有最优指数 $1/3$。

给定任意两个标架，选一根轴 $n$，使它垂直于每个标架的一根基轴。比较绕 $n$ 转 $\pm\theta$ 的两个旋转，其中 $0<\theta<\pi$。在标架 $F$ 中记 $u=F^{\mathsf T}n$。由 Rodrigues 公式，对角项的平方差为零，六个非对角项的平方差绝对值同为
$$
4(1-\cos\theta)|\sin\theta|\,|u_1u_2u_3|.
$$
在所选两个标架中，这个值均为零。对任一共用标架，$|u_1u_2u_3|\leq1/(3\sqrt3)$，所以 $\theta\to0$ 时差值至多为 $\theta^3$ 量级。当 $\theta$ 为充分小的正数时，两旋子在整体符号下的距离为 $2\sin(\theta/2)$。增加共用标架也保留这个三次量级，因而无法提高统一的逆估计指数。

为证充分性，取四元数分子 $(1,0,0,0)$、$(1,2,3,4)$ 和 $(1,2,4,6)$，单位化后取共轭作用给出的旋转。任意不同标架的轴之间，内积绝对值严格介于零与一之间。从每个标架各取一轴，所得三轴张成纯虚四元数空间。可用整数核对这些条件。取单位矩阵的列，以及行分别为 $(-10,2,11),(10,-5,10),(5,14,2)$ 和 $(-47,4,32),(28,-23,44),(16,52,17)$ 的两个矩阵的列，三个分母依次为 $1,15,57$。对标架对 $01,02,12$，列内积绝对值的最小和最大值分别给出区间 $[4,28]/30$、$[4,52]/57$ 和 $[20,1702]/1710$。27 组轴的最小绝对行列式为 $40/1710$。把后两个整数矩阵的列逐对取叉积，再取所有叉积分量绝对值中的最小值，除以 $15\cdot57$ 即得。

设 $p,q$ 是具有相同平方表的两旋子的单位代表。[单标架双侧符号分类](ch03-s04-poisson-preparations-and-clock-readouts.md)在每个标架 $j$ 给出匹配 $U(b_j)=a_j$，其中 $U(z)=p zq^{-1}$。带符号的单位四元数 $a_j,b_j$ 或为实数，或为相应标架的轴。保持行列式的对角符号变换提升为实单位，或绕相应轴半转的四元数。$U$ 是正交映射。对不同标架的一对向量，内积绝对值为 $1$、$0$ 或严格处在两者之间，依次对应其中有零个、一个或两个纯虚向量。三个配对的计数相同，因而逐一确定两边向量的类型。若有一组匹配为实向量，则 $U(1)=\pm1$。若三组均为纯虚向量，则两边各自张成纯虚空间，从正交补也得到 $U(1)=\pm1$。故 $p=\pm q$。

若三个标架合起来的最大平方项误差为 $h$，单标架逆估计允许选取符号，使 $\|U(b_j)-a_j\|\leq\epsilon=8h^{1/3}$。这里单位旋子在整体符号下的距离至多为相应旋转矩阵 Frobenius 距离的一半。配对内积绝对值最多改变 $2\epsilon$。当 $2\epsilon<4/855$ 时，上述区间足以区分三种配对类型，强制两边逐一匹配。若有实向量匹配，旋子距离至多为 $\epsilon$。若全为纯虚向量，$U(1)$ 与每根 $a_j$ 的内积绝对值至多为 $\epsilon$。以三根 $a_j$ 为行的矩阵，其逆矩阵的 Frobenius 范数由余子式公式至多为 $\sqrt3/(4/171)$。于是 $\|\operatorname{Im} U(1)\|\leq3\epsilon/(4/171)$，而 $p$ 到 $\{q,-q\}$ 的距离至多为此范数的 $\sqrt2$ 倍。较大的 $h$ 可用旋子商空间的直径控制，统一估计包括零元素与半转在内。

用[门字双回零实验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)获取这些平方表时，每个已知标架的提升 $f_j$ 对应制备 $f_j^{-1}qf_j$。当记录的左右循环移位均为零，每条保留的门字记录都给出对应平方项，其值为记忆份额与 $1/2$ 的差平方的四倍。测量和准确份额均在 $[0,1]$ 且相差至多 $\eta$ 时，平方项误差至多为 $4\eta$。理想保留概率在深度 $d\geq2$ 时至少为 $1/16$。以经典 RH 为条件，高度 $T$ 以下的零点给出的实际保留概率与理想值相差 $O((2^d+1)/\log T)$。一旦记录获保留，该恒等式就精确成立。实验假设各已知标定下的制备固定且门字移位可读。推广到一般极小圆弧还需要标定输运与钟。

### 恒等旋转附近的误差放大 {#ou-three-common-frames-near-identity}

`ARGUED` 仍使用同一组三标架，记平方项最大误差为 $h$。取标量部分为正的旋子 $q=(w,v)$、$p=(t,z)$，记 $r=\max(\|v\|,\|z\|)$。当 $0<r\leq1/2$ 时，去掉整体符号后的旋子距离至多为 $C h/r^2$。对某个固定 $c>0$，若 $h < c r^3$，该距离至多为 $C' h/r$。两处常数都与具体制备无关。

在这一范围内，旋转矩阵的每个对角项至少为 $1/2$，所以相应对角项之差至多为 $h$。在任意正交标架中，旋子某一轴分量的平方等于一加上对应对角项、再减另两项所得结果的四分之一。因此每根标架轴 $a$ 都满足 $|(a\cdot(v-z))(a\cdot(v+z))|\leq 3h/4$。从第零、第一标架的六根轴中任取三根，绝对行列式至少为 $2/15$。混合三元组用到上文的跨标架内积。由余子式估计，任一单位方向在六轴上的投影绝对值至多有两项小于 $2/45$。因此把 $v-z$ 与 $v+z$ 分别单位化后，至少有一根轴对两个方向的投影绝对值都达到 $2/45$。两向量中较大的范数至少为 $r$，故较小的范数至多为 $Kh/r$，其中 $K=6075/16$。有零向量时该界直接成立。

若较小者为 $v+z$，可取 $\|v\|=r$。在每个标架选一根使 $v$ 的投影绝对值最小的轴。所选三轴的绝对行列式至少为 $4/171$，故至少有一个标架使 $v$ 在三轴上的投影绝对值都达到 $\rho r$，其中 $\rho=4/513$。若 $\|v+z\|\geq\rho r/2$，刚得到的估计给出 $h\geq(\rho/(2K))r^3$。否则 $z$ 的三个分量分别与 $v$ 的对应分量异号。此标架上两旋子的带方向平方项差 $R_{21}^2-R_{12}^2=16w v_1v_2v_3$ 异号。由 $w\geq\sqrt3/2$ 得 $h\geq4\sqrt3\rho^3 r^3$。所以误差低于这两个三次阈值中的较小者时，只需按实际方向比较 $v,z$。求 $\sqrt{1-\|v\|^2}$ 的微分可见，从纯虚坐标回到正标量旋子的距离因子至多为 $2/\sqrt3$。若出现相反方向的情形，旋子距离至多为 $4r/\sqrt3$，从而得到统一的 $h/r^2$ 界。

$r^{-2}$ 的放大倍数在 $r$ 趋零时是最优的。相反向量 $z=-v$ 的旋子距离为 $2r$，平方项差为 $r^3$ 量级，下界来自所选标架，上界来自上述三次项公式。若有一端固定为恒等旋转，间距则满足 $2r^2\leq h\leq4r^2$。下界可取满足 $|a\cdot v|^2\leq r^2/3$ 的一根轴，再用 $1+R_{ii}\geq3/2$。对上界，各对角项均满足 $1-R_{ii}^2\leq4r^2$，非对角项的平方至多为同行对角项平方的亏损。固定恒等端点时，最优逆估计指数为 $1/2$。
