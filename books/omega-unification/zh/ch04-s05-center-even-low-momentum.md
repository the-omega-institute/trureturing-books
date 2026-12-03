# 4.5 用低动量系数标定四个中心偶质量倍率 {#sec-ou-ch04-center-even-low-momentum}

**MODEL.** 在十四枚通过 cut-9 筛选的谱中任选一枚，固定质量单位 $\kappa$，从一圈三条逆耦合中扣除已知的轻场、中心奇扇区与标量贡献。给中性矢量塔和荷 $q=2,4,6$ 的三座狄拉克塔各取一个正质量倍率 $M_0,M_2,M_4,M_6$，物理质量为 $\kappa M_q h_{qj}$。 [角积分核](https://github.com/the-omega-institute/trureturing-experiments/blob/aea658e273013491c73199bd8d1d92c277a87801/experiments/ch39-omega-research/replay/ch39-gauge-smooth-multiplier.md) · [十四枚固定谱](https://github.com/the-omega-institute/trureturing-experiments/blob/459a7463240914b03cbe4034f36418fe1e482cfe/experiments/ch39-omega-research/replay/ch39-gauge-split-center-obstruction.md)

**CERT.** 在 $Q=0$ 处，弱通道和超荷通道的 $Q^2$ 系数，加上色通道的 $Q^2,Q^4,Q^6$ 系数，就能唯一确定四个倍率。

**ARGUED.** 若三个通道只取 $Q=0$ 处的 $Q^2,Q^4$ 系数，不同质量也可以给出相同读数。

**ARGUED.** 写 $z=Q^2$。对于质量 $m$，角积分对数的 $z^k$ 系数是 $(-1)^{k-1}m^{-2k}\int K(v)(1-v^2)^k\,dv/(4^k k)$。在固定尺度 $M_Z$ 减去参考值只改变常数项。四座待定质量塔中，只有中性矢量塔进入弱通道，系数为 $-7$，故弱通道的一阶项确定 $M_0$。扣除矢量贡献后，三座狄拉克塔按超荷、弱、色排列的 beta 系数依次为 $(4/15,0,2/3),(16/15,0,2/3),(4/5,0,0)$。除去已知因子，色通道给出荷 2 和 4 两塔的矩之和，超荷通道减去 $2/5$ 倍色通道给出荷 4 和 6 两塔的矩之和。[各荷系数](https://github.com/the-omega-institute/trureturing-experiments/blob/459a7463240914b03cbe4034f36418fe1e482cfe/experiments/ch39-omega-research/replay/ch39-native-center-parity-crossing.py)

**ARGUED.** 每座狄拉克塔保留十六个质量。用 $X_q$ 表示质量平方倒数的均值，以 $r_q,t_q$ 表示这些倒数的二、三阶矩分别除以 $X_q^2,X_q^3$ 的结果。这两个形状系数只由原生高度决定。色通道一阶系数给出 $S=X_2+X_4$。取 $y=X_2/S$，后两阶系数给出归一化矩

$$
 f_2(y)=r_2y^2+r_4(1-y)^2,\qquad f_3(y)=t_2y^3+t_4(1-y)^3 .
$$

**ARGUED.** 取 $a=r_4/(r_2+r_4)$、$m=(y+y')/2$、$d=(y-y')/2$，记 $G_k$ 为 $f_k$ 在 $y,y'$ 处的差商，两点重合时取导数。展开即得

$$
G_3-\frac{3[(t_2-t_4)(m+a)+2t_4]}{2(r_2+r_4)}G_2
= c+(t_2-t_4)d^2,\qquad c=3[t_2a^2-t_4(1-a)^2].
$$

若 $t_2<t_4$，左侧 $G_2$ 前被减去的因子在 $0$ 与 $3t_4/(r_2+r_4)$ 之间。

**CERT.** 对这十四枚谱，Arb 区间计算给出 $t_2<t_4$ 且 $-c/(1+3t_4/(r_2+r_4))>0.0204$。由上式可得，对任意 $y,y'\in[0,1]$，有 $\max_{k=2,3}|f_k(y)-f_k(y')|\ge 0.0204|y-y'|$。上述稳定性界适用于 $S$ 已知时的归一化矩。 [差商与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296559688)

**ARGUED.** 一旦确定 $y$，就能由 $S$ 得到 $X_2,X_4$，再由超荷一阶项得到 $X_6$。各荷倍率为 $M_q=\sqrt{\overline{h_{qj}^{-2}}/X_q}/\kappa$。

**ARGUED.** 构造两套不同的质量时，固定 $M_0$，选择单位使两套均值的中点满足 $X_4=1$。在中点取 $X_2=r_4/r_2$、$X_6=r_4/r_6$，再按荷 $(2,4,6)$ 的次序将三个均值分别平移 $\pm(-\delta,\delta,-\delta)$，其中 $0<\delta<\min(1,r_4/r_2,r_4/r_6)$。两个被观察的荷对都维持原均值之和。由于中点上 $r_2X_2=r_4X_4=r_6X_6$，平移后的两个荷对各自的二阶矩之和也相等。因此三个通道的 $Q^2,Q^4$ 系数逐项相同。单独测得的减法常数也可作为额外数据。

**CERT.** 采用第 11661 枚零点上每个荷塔十六个保留高度的 Arb 区间，取 $\delta=1/20$，两套均值约为 $(1.02282239,1.05,0.83881488)$ 和 $(1.12282239,0.95,0.93881488)$。再测一个色通道的 $Q^6$ 系数即可分辨，归一化后的 $f_3$ 分别落在 $(1.50460832,1.50460835)$ 和 $(1.49799271,1.49799275)$。 [原生谱输入](https://github.com/the-omega-institute/trureturing-experiments/blob/459a7463240914b03cbe4034f36418fe1e482cfe/experiments/ch39-omega-research/replay/ch39-gauge-split-center-obstruction.py)

## 4.5.1 在十四枚候选中辨认未知谱编号 {#sec-ou-ch04-unknown-center-even-spectrum}

**MODEL.** 假定零点编号未知，只知道它属于这十四枚候选。这里要求动量坐标已经标定、原生质量单位已知，而且轻场、中心奇扇区和标量背景可以独立于编号测量或分离。

**ARGUED.** 记扣除这些背景后的弱、色逆耦合响应为 $A_2,A_3$。中性矢量塔的弱、色权重比为 $2:3$，故 $A_3-\tfrac32 A_2$ 在所有动量处都消去中性矢量，并给荷 2 和荷 4 的狄拉克塔相同权重。

**CERT.** 这一投影在 $Q=0$ 处的前四个正阶泰勒系数，即 $Q^2,Q^4,Q^6,Q^8$ 的系数，可以确定谱编号和两塔的质量倍率。

**ARGUED.** 对候选 $n$，在荷 2 和荷 4 两塔中分别取 $h^{-2k}$ 的均值，再分别除以各塔 $h^{-2}$ 均值的 $k$ 次幂，得到 $a_{n,k}$ 和 $b_{n,k}$。投影读数的 $Q^{2k}$ 系数除以带符号的狄拉克角积分因子 $(-1)^{k-1}\int_0^1 K_F(v)(1-v^2)^k\,dv/(4^k k)$ 与 $-16(2/3)/(2\pi)$ 的乘积。这里 $-1/(2\pi)$ 是逆耦合公式的前因子，$2/3$ 是每个能级的 beta 系数，$16$ 将每塔的总和换成均值。所得一阶读数为 $S=X_2+X_4$。其余读数再除以 $S^k$，给出曲线上的一点

$$
 F_n(y)=(f_{n,2}(y),f_{n,3}(y),f_{n,4}(y)),\qquad
 f_{n,k}(y)=a_{n,k}y^k+b_{n,k}(1-y)^k,\quad 0\le y\le1.
$$

**CERT.** 对全部 91 对不同候选及任意 $y,y'\in[0,1]$，均有 $\|F_n(y)-F_{n'}(y')\|_\infty>10^{-9}$。每枚谱上 $H_n=f_{n,3}-19 f_{n,2}/4$ 的导数小于 $-0.06$。区间检验利用 $H_n$ 缩小第二个比例的范围，再在剩余区间检验三个矩的差。因此只要归一化读数的逐坐标误差（计入估计 $S$ 所致的误差）小于 $5\times10^{-10}$，至多有一个编号符合。

**ARGUED.** 取得编号后，上文的反演确定 $y$，弱和超荷的一阶系数再确定另外两座塔的质量倍率。

**CERT.** 若这条投影只测到 $Q^6$，两枚不同的谱可以给出相同读数。对第 11661、13291 枚零点，令两谱的 $f_2$ 相等、$f_3$ 相等，这两个方程存在公共解，两个比例分别位于 $(0.35607,0.35613)$ 和 $(0.39255,0.39265)$。区间检验证明预条件不动点映射将一个矩形严格映入其内部，由此证得解的存在。此时两者的第四个归一化矩相差超过 $0.054$。

**ARGUED.** 两谱取相同的正 $S$ 即可同时匹配一阶项。这个重合例针对单一投影 $A_3-\tfrac32 A_2$。 [谱的分离与相交证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296649198)

**用一阶源响应检验共同质量倍率（ARGUED）。** 固定一枚候选谱，记 $N_q>0$ 和 $H_q(s)>0$ 分别为荷 $q=2,4,6$ 的原生质量平方块和正则归一后的物理质量平方块。设源保持荷块，且三块的 $H_q'(0)=aN_q$ 共用同一个实系数 $a\ne0$。从一圈超荷吸收谱中扣除其余场，再除以各源设置的高能平台。各设置使用同一类时动量平方标尺 $u$，电流权重固定，因此归一化谱 $R_s(u)$ 按 $\tau X=(\operatorname{Tr}X_2+4\operatorname{Tr}X_4+3\operatorname{Tr}X_6)/128$ 对各本征值的贡献取平均。对质量平方 $x$，切口从 $u=4x$ 开始。将归一化狄拉克角权 $\tfrac32(1-v^2)$ 从 $0$ 积到 $y=\sqrt{1-4x/u}$，得到 $r_x=(3y-y^3)/2$。第一条积分用 $du/u^2=y\,dy/(2x)$ 换元，第二条分部积分后用 $u\,dr_x=6x\,dy$，得

$$
F(s)=5\int_0^\infty R_s(u)\frac{du}{u^2}=\tau H(s)^{-1},\qquad
G(s)=\frac16\int_0^\infty[1-R_s(u)]\,du=\tau H(s).
$$

在 $s=0$ 取谱矩和导数，记 $H=H(0)$。取形式变量 $\eta^3=0$，令 $V=\eta aH^{-1}N$。有限射流恒等式 $(I+V)(I-V+V^2)=I+V^3=I$ 给出 $H+\eta aN=H(I+V)$ 的逆 $(I-V+V^2)H^{-1}$，其一次系数为 $-aH^{-1}NH^{-1}$。由 $G'=a\tau N$ 和迹的循环性，得 $F'/G'=-\tau(NH^{-2})/\tau N$。令 $A=\tau N$、$B=GN/A$。展开 $(B-H)B^{-1}(B-H)=B-2H+HB^{-1}H$ 即得

$$
\mathcal D=A\tau N^{-1}-2GF-G^2\frac{F'}{G'}
=G\,\tau\!\left[H^{-1}(B-H)B^{-1}(B-H)H^{-1}\right].
$$

右边为 $G\tau(C^*C)$，其中 $C=B^{-1/2}(B-H)H^{-1}$。各荷块权重严格为正，故 $\mathcal D$ 恰在 $H=B$ 时为零。此时三座塔共用质量倍率 $\sqrt{G/A}/\kappa$，判据允许荷块内有任意厄米混合。 [Omega Math §7.1.1](https://github.com/the-omega-institute/trureturing-books/blob/694e63039ff19f00b568bc1b463f8d8a4c27ad63/books/omega-math/zh/ch07-second-order-jet-calculus.md#L31)

取一个两能级例子，令 $\tau=\operatorname{Tr}/2$、$H=\operatorname{diag}(1,5)$、$N=\left(\begin{smallmatrix}3&2\\2&3\end{smallmatrix}\right)$，在零点附近取 $H(s)=H+sN$。两矩阵的本征值同为 $1,5$，故 $F=\tau N^{-1}=3/5$、$G=A=3$。源导数能探测两矩阵本征基的相对取向。由 $\tau(NH^{-2})=3(1+1/25)/2=39/25$ 得 $F'/G'=-13/25$，代入即得 $\mathcal D=72/25$。用于实际谱时，仍须从同一作用量导出共同源插入和固定电流权重，并控制谱矩及其源导数的高阶圈贡献。

**全局相交、锐反演模与联合低动量分离（CERT / ARGUED）。** 在锚定的原生内符号约定、单侧 $[0,10^{-12}]$ 本征值与中心扰动盒以及归一化极大模范数下，单一投影保留到 $Q^6$ 时全部 $91$ 对候选谱均相交（共 $248$ 个交点），而保留到 $Q^8$ 时的唯一最近谱对为 $(48067,58214)$，距离落在 $(3.930,3.934)\times10^{-7}$ 内。单谱内部的锐 $Q^6$ 反演模在谱 $12610$ 处取到唯一极小值，落在 $(0.02177568,0.02177584)$ 内。联合两路投影及其线性读数之比，仅到 $Q^6$ 即可区分全部 $14$ 个候选谱，最近谱对为 $(12336,22027)$，距离落在 $(8.02,8.10)\times10^{-10}$ 内。 [#5736](https://github.com/the-omega-institute/trureturing-books/issues/5736#issuecomment-7342821117)
