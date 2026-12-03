# 由原生横向探针恢复轴向预算

以下比较采用原生霍普夫探针读数的标定盒距。[原生门校准](appendix-a-native-gate-calibration-and-clocks.md)

## 仿射制备反演的精确误差增益 {#ou-waist-affine-exact-gain-derivation}

`ARGUED` 令制备参数 $t$ 取在 $\mathbb R^d$ 中一个含内点的区域。若单次报告的概率向量为 $p(t)=b+At$，并且 $A$ 满列秩，便可用奇异值标定反演。整轮保持同一 $t$，条件独立曝光 $n\ge1$ 次。比较两份制备，假设其次数低于 $n$ 的各矩都相等。记最高矩的差为 $\Delta M_n$，完整 $n$ 次记录概率张量的差为 $\Delta R_n$。展开条件概率乘积，所有低次项抵消，故

$$
\Delta R_n=A^{\otimes n}\Delta M_n,\qquad
\|\Delta M_n\|_F\le\sigma_{\min}(A)^{-n}\|\Delta R_n\|_F .
$$

这个增益可由两组合法制备精确达到。取对应最小奇异值的单位右奇异向量 $v$，在制备域内选 $n+1$ 个等距点 $t_j=t_*+jh v$，$0\le j\le n$。按 $(-1)^{n-j}$ 的正负，把权重 $\binom nj/2^{n-1}$ 分给两组。每组权重和都是一。$n$ 阶前向差分消去所有低次矩，最高矩差为 $(n!h^n/2^{n-1})v^{\otimes n}$，正好达到上述范数比。

`CERT` 取四个报告，$b=(1,1,1,1)/4$，两个斜率列分别为 $(1,-1,0,0)/8$ 与 $(0,0,1,-1)/16$，参数在 $[-1,1]^2$。两次曝光的精确增益是 $128$。若仅报告第一个结果是否出现，单次比特率只依赖第一参数。四角等权和同符号对角两点等权具有相同的第一参数分布，因而给出任意长度的相同比特律。它们的二阶混合矩分别为零与一，两次完整报告中“先第一结果、再第三结果”的概率差为 $1/128$。[有限差分构造与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346619912)

### 固定制备表上的精确增益 {#ou-waist-catalogue-exact-gain-derivation}

`ARGUED` 若参数只能从非空表 $\{t_1,\ldots,t_N\}$ 选取，由低阶矩相同的两份制备所能产生的最高矩差，其方向恰由子空间

$$
S_n=\left\{\sum_j c_j t_j^{\otimes n}:
          \sum_j c_j t_j^{\otimes k}=0\text{ 对所有 }0\le k<n\right\}
$$

给出。约定 $t_j^{\otimes0}=1$。非零矩差的系数 $c$ 具有相等的正负总质量，分别归一化便得到两份制备，产生同方向的矩差。若 $S_n=\{0\}$，低阶矩已经确定第 $n$ 阶矩。否则把 $A^{\otimes n}$ 限制在 $S_n$ 上。该限制为单射时，最坏反演增益是其最小奇异值的倒数，由一对归一化制备达到。有非零核时，某两份制备的完整记录相同，其最高矩不同。这里允许 $A$ 本身降秩，因为实际制备表决定了需要辨认的方向。

对同一直线上的 $n+1$ 个不同参数点，用标量坐标 $s_j$ 表示其在线上的位置。取系数 $c_j=1/\prod_{k\ne j}(s_j-s_k)$。这是 Lagrange 基多项式的最高次系数，所以 $\sum_jc_j s_j^k=0$ 对 $k<n$ 成立，而 $\sum_jc_j s_j^n=1$。再分开归一化正负权重便得到等低阶矩的两份准备。

`CERT` 沿用上述四报告模型，若制备表只有 $(0,0),(1/3,0),(1,0)$，一份在两个端点以 $2/3,1/3$ 取样，另一份只取表中的 $(1/3,0)$。第一参数的二阶矩差为 $2/9$，而可达差空间仅由该轴的平方张量张成。固定表的精确增益为 $32$。把同一三点表放在第二参数轴上，完整报告的精确增益为 $128$。只记录第一个结果是否发生时，整张第二参数轴制备表给出同一个比特律。[固定表与非等距制备的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346881922)

### 低阶矩同时变化时的最高矩增益 {#ou-waist-affine-unmatched-moment-gain-derivation}

`ARGUED` 对标量制备参数，令单次概率列向量为 $p(t)=b+ta$，其中 $a\ne0$、$\sum_x b_x=1$、$\sum_x a_x=0$。一次选定 $t$，随后条件独立地曝光 $n\ge1$ 次。假设制备域至少含 $n+1$ 个不同参数。现在比较两份任意制备，允许所有低阶矩同时变化。写 $r=(a\cdot b)^2/(\|a\|^2\|b\|^2)$，则从完整有序概率张量恢复第 $n$ 阶矩的精确 Frobenius 增益为

$$
\sup_{\Delta R_n\ne0}
\frac{|\Delta m_n|}{\|\Delta R_n\|_F}
=\frac{\sqrt{1-r^n}}{\|a\|^n(1-r)^{n/2}} .
$$

设 $S=\operatorname{span}\{a,b\}$，取 $f\in S$ 垂直于 $b$ 的单位向量并令 $f\cdot a>0$。由质量约束，$a,b$ 线性无关，故 $r<1$。投影全一向量到 $S$ 后归一化为 $w$，它垂直于 $a$，且 $(f\cdot w)^2=r$。所有对称的记录差都位于 $\operatorname{Sym}^n S$ 中与 $w^{\otimes n}$ 正交的超平面，因为记录差的概率总和为零。展开 $(b+ta)^{\otimes n}$，各次幂的系数构成 $\operatorname{Sym}^n S$ 的一组基。常数矩在两份制备间抵消，其余系数恰好张成上述超平面。

在该超平面上，$\langle f^{\otimes n},\Delta R_n\rangle=(f\cdot a)^n\Delta m_n$。把 $f^{\otimes n}$ 投影到超平面后，其范数为 $\sqrt{1-r^n}$，由此得到精确的泛函范数。任取制备域中的 $n+1$ 个不同点，Vandermonde 系统可解出实现任意矩差方向的零总量系数。把正负系数各自归一化后即可由两份制备达到取等方向。

`CERT` 取 $b=(3/4,1/4)$、$a=(1/8,-1/8)$、$t\in[-1,1]$。一般 $n$ 的增益平方为 $40^n-8^n$。两次曝光时，一份在 $-1,1$ 处取权 $13/24,11/24$，另一份取 $0$。矩差为 $(-1/12,1)$，完整记录差为 $(0,-1/96,-1/96,1/48)$，精确增益为 $16\sqrt6$。若两份制备的一阶矩匹配，同一仪器的精确二阶增益为 $32$。[两次曝光的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347644026)

### 多参数制备的误差增益 {#ou-waist-multivariate-free-moment-gain-derivation}

`ARGUED` 令 $p(t)=b+At$，其中 $\mathbf1^\top b=1$、$\mathbf1^\top A=0$，$A$ 满列秩，参数域有内点。整轮保持同一个 $t$，给定它后独立曝光 $n\ge1$ 次。比较两份制备，允许所有低阶矩变化。设 $S=\operatorname{span}(\{b\}\cup\operatorname{im} A)$，$w$ 为全一向量在 $S$ 上投影的单位方向，并令

$$
D=(I-bb^\top/\|b\|^2)A,\qquad L=D^+,\qquad u=(Lw)^{\otimes n},
$$

其中 $D^+$ 是 Moore–Penrose 伪逆。由质量条件，$b$ 与 $A$ 的列线性无关，故 $D$ 仍满列秩。因 $Lb=0$、$LA=I$，$L^{\otimes n}$ 将完整记录差送到第 $n$ 阶矩差。

记录差位于 $\operatorname{Sym}^n S$ 中与 $w^{\otimes n}$ 正交的超平面。在有内点的参数域上，次数至多 $n$ 的非零多项式不能处处消失，因此概率张量 $p(t)^{\otimes n}$ 张成整个 $\operatorname{Sym}^n S$。这些张量都具有单位总质量，所以超平面的任一方向可以写成它们的有限线性组合，系数和为零。将系数的正负部分分别归一化，就能以两份合法制备实现该方向。在对称参数张量空间上取下列算子的最大特征值，便得到精确 Frobenius 增益的平方。

$$
\lambda_{\max}\!\left(\bigl((D^\top D)^{-1}\bigr)^{\otimes n}-u u^\top\right).
$$

投影到零质量超平面产生的这一项秩至多为一。单参数时，上式退回前一节的闭式。

`CERT` 取 $b=(1/4,1/4,3/8,1/8)$，$A$ 的两列分别为 $(1,-1,0,0)/8$ 与 $(0,0,1,-1)/16$，参数在 $[-1,1]^2$。此时 $D^\top D=\operatorname{diag}(1/32,1/144)$，$Lw=(0,-4)$。两次曝光的三个对称方向的特征值为 $1024,4608,20480$，故精确增益为 $64\sqrt5$。一份制备在第二参数轴的 $-1,1$ 处取权 $21/40,19/40$，另一份取原点。其二阶矩差的范数为一，有序记录差的范数平方为 $1/20480$，恰好达到上界。[多参数推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348107619)

### 基准概率何时提高反演增益？ {#ou-waist-affine-gain-growth-derivation}

`ARGUED` 记 $G_0=(A^\top A)^{-1}$、$z=G_0 A^\top b$、$b_\perp=b-Az$，并令 $v=z/\|b_\perp\|$。质量条件给出 $b_\perp\ne0$。由秩一求逆公式，$(D^\top D)^{-1}=G_0+vv^\top$。质量方向为 $w=b_\perp/\|b_\perp\|$，而 $Lw=-v$，所以低阶矩可变化时的平方增益算子为

$$
K_n=(G_0+vv^\top)^{\otimes n}-(vv^\top)^{\otimes n}.
$$

记 $\lambda=\lambda_{\max}(G_0)$、$\Lambda=\lambda_{\max}(G_0+vv^\top)$、$\beta=\|v\|^2$。匹配低阶矩时的平方增益为 $\lambda^n$。在对称张量空间上，$\Lambda^n-\beta^n\le\lambda_{\max}(K_n)\le\Lambda^n$。上界来自减去半正定项，下界用 $G_0+vv^\top$ 的最高单位特征向量的 $n$ 次张量取 Rayleigh 商。因 $G_0$ 正定而 $\Lambda>\beta$，增益的 $n$ 次根趋于 $\sqrt{\Lambda}$。

对每个 $n\ge2$，自由低阶矩严格提高增益恰当 $\Lambda>\lambda$。令 $E$ 为 $G_0$ 的最高特征空间。若 $v$ 在 $E$ 上有非零投影，取单位 $x\in E$ 使 $\gamma=(v\cdot x)^2>0$。$x^{\otimes n}$ 的 Rayleigh 商为 $(\lambda+\gamma)^n-\gamma^n>\lambda^n$。若 $v\perp E$ 且 $\Lambda>\lambda$，取单位 $x\in E$ 和对应 $\Lambda$ 的单位特征向量 $y$，将一个 $x$ 与 $n-1$ 个 $y$ 对称张量化。修正项在这个向量上为零，得到特征值 $\lambda\Lambda^{n-1}>\lambda^n$。若 $\Lambda=\lambda$，则 $v\perp E$，任取单位 $x\in E$ 即由 $x^{\otimes n}$ 达到上界 $\lambda^n$。单次曝光时 $K_1=G_0$。

若 $v\perp E$，可直接用原仪器的 $G_0$ 判定是否越过阈值。$\Lambda>\lambda$ 当且仅当 $v^\top(\lambda I-G_0)^+v>1$。在 $E^\perp$ 上，$\lambda I-G_0$ 正定，用其逆平方根作合同变换后，减去的秩一项的唯一可能非零特征值正是这个量。

`CERT` 取斜率列 $(1,-1,0,0)/8$、$(0,0,1,-1)/9$，参数域为 $[-1/4,1/4]^2$，则 $G_0=\operatorname{diag}(32,81/2)$。两组基准 $(1/2,1/8,3/16,3/16)$ 和 $(9/16,1/16,3/16,3/16)$ 都仅沿第一参数轴偏移。其 $\beta$ 分别为 $144/17$ 和 $256/17$，处于阈值 $17/2$ 的两侧。后一组在每个 $n\ge2$ 都提高增益，前一组保持原增益。[阈值推导和有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348484908)

### 秩一修正造成多大的谱缺口？ {#ou-waist-affine-spectral-deficit-derivation}

`ARGUED` 记 $H=G_0+vv^\top$，$\kappa_n=\lambda_{\max}(K_n)$，并沿用 $\Lambda=\lambda_{\max}(H)$、$\beta=\|v\|^2$。若 $H$ 的最高特征空间中有单位向量 $y\perp v$，则 $y^{\otimes n}$ 恰好达到上界 $\kappa_n=\Lambda^n$。否则最高特征值简单。取其单位向量 $y$，令 $a=|\langle v,y\rangle|^2>0$，则 $\kappa_n<\Lambda^n$，因为 $y^{\otimes n}$ 是 $H^{\otimes n}$ 唯一的最高特征方向，而修正项在这个方向上为正。

在对称张量空间中，写 $e=y^{\otimes n}$、$u=v^{\otimes n}$，记 $w$ 为 $u$ 在 $e^\perp$ 上的投影，$B$ 为 $H^{\otimes n}$ 在 $e^\perp$ 上的限制。至少有两个参数时，记 $H$ 的次大特征值为 $\Lambda_2$。上一节的下界给出 $d_n=\Lambda^{n-1}(\Lambda-\Lambda_2)-\beta^n>0$ 时，$\kappa_n$ 严格超过 $\lambda_{\max}(B)=\Lambda^{n-1}\Lambda_2$。在此区间，秩一特征值方程 $1=\langle u,(H^{\otimes n}-\kappa_n I)^{-1}u\rangle$ 可沿 $e$ 与 $e^\perp$ 分解，得到

$$
\Lambda^n-\kappa_n
=\frac{a^n}{1+\langle w,(\kappa_n I-B)^{-1}w\rangle}.
$$

因 $\|w\|^2=\beta^n-a^n$，右侧介于 $a^n/[1+(\beta^n-a^n)/d_n]$ 与 $a^n$ 之间。由 $\beta<\Lambda$，条件 $d_n>0$ 对充分大的 $n$ 成立，且两界除以 $a^n$ 后都趋于一。因此缺口渐近于 $a^n$，相对缺口渐近于 $(a/\Lambda)^n$。在单参数情形，补空间为空，缺口恒为 $a^n$。[秩一谱缺口推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351563736)

## 原生探针能恢复哪些轴向校准预算？ {#ou-native-mixed-budget-inversion}

`ARGUED` 在混合误差模型中令 $P=u+v$、$Q=e+2v$，其中 $2v$ 属于第一球，$2u$ 属于第二球，$e$ 为共同漂移预算。在中央严格平衡间隙附近，正号平衡见证采用独立球心偏移 $2v,-2u$ 和共同偏移 $e$。在固定的对角标架内，两个实际球心的角度为 $Q$ 和 $\pi+Q-2P$。固定这两个球心，在正号平衡邻域取极小，得到相同的值。固定球心下的每个可行对都满足原预算，混合比较的极小见证也恰好使用这两个球心。因此平衡值局部是解析函数 $\mathscr B(P,Q)$，且轴向标架导数给出 $\partial_Q\mathscr B(0,0)<0$。反射见证给出相同的值。[混合校准与平衡见证](https://github.com/the-omega-institute/trureturing-books/pull/4991)

### 失谐测地线读数与饱和 {#ou-native-mixed-detuning-saturation}

取两个严格测地线设置，间隙均为 $0<t_g<t_*$，制备角为 $\pi/4\pm\delta$，其中已知 $\delta>0$ 且充分小。另取中央严格平衡间隙 $t_*<t_b\le\pi/4$。三个设置共用同一组预算，读出各自标定的最优分辨率。令 $d=v-u$、$A(P)=2\sin(t_g-P)$。无误差读数为

$$
G_\pm=A(P)\cos(e+|\pm\delta+d|),\qquad B_{\rm rec}=\mathscr B(P,Q).
$$

两条余弦读数的大小次序给出 $d$ 的符号。若 $d\ge0$，则 $G_+=A(P)\cos(\delta+Q-P)$。当 $\delta$ 趋于零时，其名义点对 $P$ 的导数趋于 $-2\cos t_g$，对 $Q$ 的导数趋于零。于是与平衡读数合用，可以在同一充分小的邻域内反演 $P,Q$。其余一条余弦读数的角度为 $Q-P+\delta-2\min(d,\delta)$。因此 $G_-$ 恢复截断后的预算差，余下的歧义恰为固定 $P,Q$ 时的区间 $d\in[\delta,\min(P,Q-P)]$。其余预算由 $P,Q,d$ 决定。在允许的边角 $P>\delta$、$Q-P=\delta$ 处，取 $d=\delta-z$、$e=z$ 且 $0\le z<\delta$。其余两条读数固定，而 $G_-$ 的改变量为 $2A(P)\sin^2 z$，故此处为锐平方根反演。

当 $d<0$，令 $w=-d$，从 $B_{\rm rec}=\mathscr B(P,Q)$ 在局部解出 $Q=q(P)$。固定 $G_-$，有 $G_-=A(P)\cos x$，其中 $x=\delta+q(P)-P+2w$。在零预算附近，右侧对 $P$ 的偏导严格为负且远离零，故在该等值支上可把 $P$ 写成 $w$ 的光滑函数。沿等值支，$x$ 递增，且在 $x>0$ 时 $P$ 递减。若两个可行点有相同的 $G_-$ 和 $B_{\rm rec}$，它们属于同一局部等值支，连接两点的支段满足 $x\ge\delta$。当 $w\le\delta$，$G_+=A(P)\cos(\delta+q(P)-P)$ 随 $P$ 减小而严格增大。当 $w\ge\delta$，$G_+=G_-(\cos(2\delta)+\tan x\sin(2\delta))$ 随 $x$ 严格增大。两式在 $w=\delta$ 处相接。因此三个读数确定负的预算差与整组预算。

固定充分小的 $c>0$ 时，在 $u+v+e\le c\delta$ 内，最坏反演 Lipschitz 增益的锐阶为 $\delta^{-1}$。将差读数 $(G_+-G_-)/2$ 除以 $\sin\delta$。归一化差读数在零预算处对 $d$ 的导数为 $-2\sin t_g$，对 $P,e$ 的导数为零。测地线均值与平衡读数在 $P,e$ 上给出可逆子块。归一化后的导数与该非奇异极限矩阵之差为 $O(c+\delta)$，沿直线段积分得到归一化读数差的一致下界。为见锐性，可固定 $P,Q$，让 $d$ 沿一条小的可行线段变化。平衡读数与 $G_+$ 固定，$G_-$ 对 $d$ 的变化率为 $\delta$ 量级。

### 互补制备角给出有界反演增益 {#ou-native-mixed-complementary-angle}

令 $D(\alpha,t;u,v,e)$ 为原生探针的最优盒距。有精确恒等式

$$
D(\pi-\alpha,t;u,v,e)=D(\alpha,t;v,u,e).
$$

用名义半转左乘两个制备旋转，再交换两者。此变换保持距离，交换两球半径及其独立偏移，并保留共同偏移。每个探针列由半转左旋，而交换读数使每列的差变号。标架之间的映射为双射，所以完整盒范数的最优值保持不变。在对角标架中，半转只改变各坐标的符号，故固定该标架时恒等式也成立。

取 $t_g$ 处的一条中央严格测地线读数，与同一 $t_b$ 处制备角为 $\pi/4,3\pi/4$ 的两条严格平衡读数。令 $Q_+=e+2v$、$Q_-=e+2u$。两条平衡读数为 $\mathscr B(P,Q_+),\mathscr B(P,Q_-)$，测地线读数为 $2\sin(t_g-P)\cos(\max(Q_+,Q_-)-P)$。在零预算处，第一条读数线性化后对 $P$ 的导数为 $-2\cos t_g$，两条平衡读数分别对 $Q_+,Q_-$ 有严格负的导数，因而线性部分为可逆三角形矩阵。在半径为 $\rho$ 的预算邻域内，非光滑角度 $\max(Q_+,Q_-)-P$ 是 Lipschitz 的，量级为 $\rho$。余弦修正与其他非线性余项的 Lipschitz 常数因此为 $O(\rho)$，在充分小的 $\rho$ 下低于线性部分的最小奇异值的一半。三个读数给出跨越 $u=v$ 的一致局部反演。求得 $P,Q_+,Q_-$ 后，恢复 $e=(Q_++Q_-)/2-P$、$u=(Q_--e)/2$、$v=(Q_+-e)/2$。三个设置中，两项独立误差预算均归属原有球心。

令 $c_b=-\partial_Q\mathscr B(0,0)>0$、$p_b=\partial_P\mathscr B(0,0)$。若三个分辨率读数各有不超过 $\xi$ 的绝对误差，标量极小极大误差除以 $\xi$ 的锐极限系数为

$$
L_P=\frac1{2\cos t_g},\quad
L_d=\frac1{c_b},\quad
L_e=\frac{|p_b/c_b-1|}{2\cos t_g}+\frac1{c_b},\quad
L_u=L_v=\frac1{4\cos t_g}+\frac1{2c_b}.
$$

这里的极限指先取 $\xi$ 趋零时归一化误差的上下极限，再缩小预算邻域，二者都趋于所列系数。系数为线性逆映射各行绝对值之和。测地线读数给出 $P$ 的增量，两条平衡读数之差给出 $d$ 的增量。它们的均值扣除 $P$ 的贡献后给出 $e$ 的增量。共享一个含噪读数的两个可行三元组，其无误差读数每项相差不超过 $2\xi$，故取可行标量范围的中点可达上界。在远离 $u=v$ 的内部预算点，读数像包含一个开邻域。按逆矩阵相应行的符号取幅度 $\xi$ 的两次相反扰动，使两组读数共享其中点，给出下界。反演余项相对于读数差的量级为 $O(\rho)$，因此两界趋向同一系数。
