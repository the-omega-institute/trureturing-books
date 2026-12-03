# 原生横向探针的分辨率

这里沿用霍普夫纤维附录的共同制备与探针读数。[霍普夫纤维计时](appendix-a-hopf-fiber-clocks.md)

## 后缀测量的误差、窗口与符号

<a id="measurement-arc-eight-suffixes-distinguish-native-operators"></a>

**若事先知道未知算子由原生卦门生成，最少需要几种固定后缀实迹读数？** `MODEL` 在[拼接后缀的迹实验](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-suffix-traces-compose)中，候选为 $U=T(l,r)$，其中 $l,r$ 为带符号 Hurwitz 单位，且同时换号表示同一算子。以 $l$ 的第一个非零坐标为正选代表，共 $12\cdot24=288$ 个。由恒等算子起，每次左乘任一原生卦门并按此约定化简，最短字长 $0,1,2,3$ 的算子数依次为 $1,64,222,1$。各次实验只读取四维实迹，所有后缀在实验前固定。

`ARGUED` 把六个正负号转成 $0,1$（负为零，正为一），按左侧 $i,j,k$ 再右侧 $i,j,k$ 的顺序从最高位读到最低位，以这个二进制序号指代后缀。每个候选在后缀 $(\sigma,\tau)$ 上的整数读数是

$$
v_U(\sigma,\tau)=(l_0-\sigma\cdot\operatorname{Im}l)(r_0-\tau\cdot\operatorname{Im}r).
$$

依次使用序号 $5,12,19,30,32,42,49,63$，所得不同读数向量的数量依次为 $7,27,73,111,161,240,270,288$。因此八个后缀足够。最接近的两个向量在最大坐标差意义下相差一，单项绝对误差严格小于 $1/2$ 时逐项舍入即可恢复全部整数读数。

`ARGUED` 七个后缀的下界可用下列有限整数组合检验复算。对每对不同行 $(U,U')$ 建立 64 位掩码，其第 $j$ 位等于一当且仅当 $v_U(j)\ne v_{U'}(j)$。去重后有 7649 个掩码。删除包含另一个掩码为真子集的项，余 5800 个。一个后缀集合能辨认全部候选，恰当其比特掩码与每个保留掩码的按位与均非零。任一非空集合可将其中一个序号异或平移至零。左右两侧分别翻转固定的虚坐标符号会置换候选行，重新规范 $l$ 时把 $r$ 同时换号即可保持乘积。故只需查含零的七元集合。删除已被零号列区分的项，还剩 2389 个掩码。遍历 $\{1,\ldots,63\}$ 的六元子集，将每个子集加上零号列测试，共 $\binom{63}{6}=67945521$ 次，满足全部掩码者为零。因此八是此仪器对原生算子作非自适应精确辨认的最小设置数。

使用 Python 3.10 或更高版本，在书库根目录运行 `python3 books/omega-unification/replay/native-fixed-suffix-traces.py` 即可用整数重建 288 行读数。程序把含零号设置的其余六项分为两个三元组，对 39,711 个首组三元组逐一检验是否存在能区分全部算子的搭配。

<a id="measurement-arc-native-suffix-trace-error-distance"></a>

**读错或漏掉几项，观察者还能唯一恢复输运算子？** `ARGUED` 在[固定后缀实验](#measurement-arc-eight-suffixes-distinguish-native-operators)中，对同一算子独立制备，依次读完全部 64 个后缀。把 288 行整数读数视作码字。两个码字的汉明距离是同一设置给出不同读数的项数。为复算，按前文分式生成所有行，对每个无序行对 $(a,b)$ 累加 $\sum_{j=0}^{63}\mathbf1_{a_j\ne b_j}$。在 $41\,328$ 个行对中最小距离为 $20$，有 $1\,152$ 对达到。一个可直接核查的最近对为 $T(1,-t),T(i,-t)$，其中 $t=(1+i+j+k)/2$。左侧因子在四种左三爻上不同，右侧因子在五种右三爻上非零，乘积有 $4\cdot5=20$ 项不同。

若观察者知道哪些设置被漏掉，漏掉 $s$ 项并另有至多 $e$ 项任意错读时，所有算子都能唯一恢复的充要条件为 $2e+s<20$，这里 $e,s$ 为允许的非负整数上限。删掉坐标至多把最近距离降低 $s$，其余错误最多把读数从真行移开 $e$ 步。反过来，在最近对不同的项里先删去最多 $s$ 项，若余下至多 $2e$ 项，就能在两行之间分派这些位置，得到双方都可能产生的同一记录。因此全部设置可以保证纠正九次任意错读，或十九次已标记的漏读。

只使用书中顺序固定的八个设置时，最小汉明距离降为一，共有 $160$ 对只有一项不同。例子为 $T(i,-t)$ 和 $T(1,t)$，唯一差异在后缀编号 $12$。八项在精确读数下足以辨认全部算子；这个具体选择丢掉一项便可能无法辨认。

<a id="measurement-arc-three-windows-test-hidden-prime-axis"></a>

**若实验者不知道两条纬圈的共同转轴，几个预设方向一定能把它们与均匀球面区分？** `MODEL` 让[范数五弧的两纬圈分布](appendix-g-native-population-clock-calibration.md#measurement-arc-octant-prime-fourth-clock-measure)绕一个未知但固定的空间旋转整体转向。每个单位方向 $a$ 提供一个标量观测，即 $(a\cdot X)^4$ 的系综均值。均匀球面半径为 $\sqrt3$，此量恒为 $9/5$。

`ARGUED` 记纬圈轴为单位向量 $n$，$w=(a\cdot n)^2$。纬圈上横向角均匀且高度为独立的公平符号。在选定窗内，横向项的振幅为 $\sqrt{2(1-w)}$，纵向项的大小为 $\sqrt w$。展开四次幂并取平均，得到相对均匀球面的偏差

$$
p(w)=\frac{-3+30w-35w^2}{10},\qquad
\alpha,\beta=\frac{15\mp2\sqrt{30}}{35}.
$$

这里 $\alpha,\beta$ 是仅有的两个零点。任选两个不同且不平行的窗，把其中一个的方向号取到 $a\cdot b\ge0$，不影响四次读数。取 $n_0=\sqrt\alpha(a+b)/(1+a\cdot b)$，它在两窗上的投影均为 $\sqrt\alpha$，平方长度至多 $2\alpha<1$。加上垂直两窗的分量即可补成单位轴。因此两个窗可以同时失明，平行窗也只提供同一读数。

三个正交窗则足够。其 $w_1+w_2+w_3=1$。从 $\alpha,\beta$ 任取三个数，所得和到一的最小距离为 $g=(2\sqrt{30}-10)/35>0$，可由取 $\beta$ 的个数 $0,1,2,3$ 直接比较。至少一个 $w_i$ 到最近零点的距离为 $g/3$ 或更大，到另一零点的距离至少为 $(\beta-\alpha)/2$。由 $|p(w)|=(7/2)|w-\alpha||w-\beta|$，至少一个窗的绝对四次矩差达到 $(12-2\sqrt{30})/105$。这个保证适用于预设窗口与系综矩的比较。

<a id="measurement-arc-two-tick-prime-direction-lift-signs"></a>

**若每一拍记录的钟读数都相同，两拍记忆能区分哪些变化？** `MODEL` 保留[纬圈实验](appendix-g-native-population-clock-calibration.md#measurement-arc-octant-prime-fourth-clock-measure)的四支初态，用 [§30.8 讨论的旋子双覆盖](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)区分两个符号。一步取 $g=\sigma z^\delta$，其中 $\delta=\pm1$ 选转动方向，$\sigma=\pm1$ 选同一空间转动的两个旋子原像。记 $q_m=hg^m$、$X_m=q_m\ell q_m^{-1}$。

`ARGUED` 写 $c+ks=z^{2m}$。正向的四个单拍读数构成多重集 $\{|1+2c|,|1-2c|,|1+2s|,|1-2s|\}$。反向只将 $s$ 换成 $-s$，中心符号又在共轭时抵消。故四种一步操作在每个 $m$ 给出完全相同的无标签单拍记录。

::: {.theorem #thm-ou-two-beat-prime-rotor title="范数五素数旋子的两拍读数" lean="D5/S3/Geometry/UnitQuaternions/PrimeRotorTwoBeat.two_beat_sign_readings"}
在有理哈密顿四元数中，令 $z=(-3+4k)/5$、$\ell=i+j+k$。固定 $h\in\{1,i,j,k\}$ 和 $\sigma,\delta\in\{-1,1\}$，置 $g=\sigma z^\delta$。对任意 $m\in\mathbb N$，取相邻两拍 $q_r=hg^r$ 与空间位置 $X_r=q_r\ell\overline{q_r}$，其中 $r=m,m+1$。在固定的 $(i,j,k)$ 有向坐标系内，第一拍的横向半径平方、第一拍高度乘两拍横向有向行列式、相对旋子的实部分别为
$$
\begin{aligned}
 X_{m,x}^2+X_{m,y}^2 &= 2,\\
 J_m=X_{m,z}(X_{m,x}X_{m+1,y}-X_{m,y}X_{m+1,x}) &= -48\delta/25,\\
 L_m=\operatorname{Re}(\overline{q_m}q_{m+1}) &= -3\sigma/5 .
\end{aligned}
$$
:::

::: proof
写 $g^m=a+bk$、$g=c+dk$，令 $w=a^2+b^2$。单位旋子相乘仍为单位旋子，故从 $g^0=1$ 归纳得到 $w=1$。四元数乘法给出三个读数 $2w^2,4cdw^3,cw$。对四种 $h$，横向平面的定向号与高度号相同，故两者在 $J_m$ 中抵消。代入 $c=-3\sigma/5$、$d=4\sigma\delta/5$ 即得结论。完整证明由 Lean 内核检查。
:::

$J_m$ 的符号确定旋转方向。若两拍的旋子共享符号参照，$L_m$ 的符号还确定相对步进的中心符号。同时翻转两帧保留 $L_m$，只翻转其中一帧则使它变号。

<a id="mirror-arc-two-tick-substitution-mixtures"></a>

**同为七加一的展开，在第几层能用两拍记忆区分？** `MODEL` 从[§30.9 的两种清单](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)为[两拍旋转实验](#measurement-arc-two-tick-prime-direction-lift-signs)指定制备次数。在 Spectre 清单中，每个单体 $S$ 选正转，每个 Mystic 复合体 $M$ 选反转；每个复合体只计一次。取正深度 $d\ge1$，在 Chair44 地址树中按末一级地址选方向，七个外围子地址正转，一个中心子地址反转。每个对象都等权运行全部四支 $h$。这些是用几何清单指定的实验权重。

`ARGUED` 每一拍的四读数多重集对正反转完全相同。因此将各自的对象总数归一化后，两种展开在任意正深度的单拍钟记录相同。相邻拍读数 $J$ 却满足 $-25\mathbb E[J]/48=p_+-p_-$。在 Chair44 地址树的任一正深度，此量都为 $3/4$。从一个 $S$ 开始，Spectre 计数递推为 $(S,M)\mapsto(7S+6M,S+M)$。第一层为 $(7,1)$，第二层为 $(55,8)$。第二层两种展开的方向差读数为 $47/63$ 和 $3/4$，均值 $\mathbb E[J]$ 首次分离，绝对差为 $4/525$。

递推矩阵的特征值为 $4\pm\sqrt{15}$。占优向量给出 $S/M\to3+\sqrt{15}$，所以 Spectre 的归一化有向读数趋于 $(2+\sqrt{15})/(4+\sqrt{15})=2\sqrt{15}-7$。这个极限与 $3/4$ 的差可由带次序的两拍坐标测出。平移周期与拼接合法性仍由各铺砌的匹配规则决定。

## 原生标架的稳定性与精确平面投影 {#ou-fiber-native-angle-band}

`ARGUED` 原生探针 $j,k$ 的两个候选转角球，以恒等和绕 $i$ 半转为球心，半径分别为 $\alpha-t,\pi-\alpha-t$。清洁盒距是在两球各取一旋子时，最小化报告坐标差绝对值的最大值。记对三维实验室标架取最优后的盒距为 $D_{\rm nat}$。当实验室有一条轴沿 $i$ 时，也可只保留每次报告的另两个坐标，并测量其平面盒距。

令 $\ell=\alpha-t$、$x=\alpha+t$、$h=\sin\ell$、$K=\cos\ell$、$A=\cos(\ell/2)$、$B=\sin(x/2)$、$\beta=B^2$、$C_0=\sqrt{1-\beta}$、$M=2\sin\alpha\sin t$、$N=2\cos\alpha\sin t$、$\kappa=1+1/\sqrt2$。方程 $2Ba_+-h=(1-\beta-a_+^2)/\sqrt2$ 的正根是 $a_+=\sqrt{1+\beta+\sqrt2 h}-\sqrt{2\beta}$。记 $S_+=1-\beta-a_+^2$ 与 $W=\min(N,\kappa S_+)$。

### 同一个角度邻域覆盖所有允许间隙 {#ou-fiber-native-all-gap-angle-neighborhood}

当 $\alpha$ 在 $\pi/4$ 的一个开邻域内，对任意允许的 $t>0$，绕 $i$ 的方位角为 $\pi/4$ 的标架取得精确最大值

$$
D_{\rm nat}(\alpha,t)=\frac{M+W}{\sqrt2}.
$$

先固定中央间隙 $t_0\in(t_*,\pi/4]$ 来延伸有限交接论证。区间证书表明，当 $\alpha=\pi/4$，最优标架在允许改号换序后唯一。在此标架，平衡值严格小于测地线值。平面约化的取等条件迫使第一提升轴向，第二提升满足 $b_2=B$、$a_2=a_+$。两个平衡相位把全部横向平方量分到较小平面分量。由连续性和紧致性，参数扰动后此标架的最小化对逼近这些见证及其共轭。

在平衡邻域，第一提升的替换保持第二提升可行，因为第二提升的横向平方量为正。每个中央见证处 $a_+/B>\tan(\ell/2)$。当 $\ell=0$ 第一提升已为恒等。在这些邻域，替换使平面目标弱减。在固定 $Y=b_2^2$ 的第二提升中，两条相位分支在平衡根前下降、根后上升，因为 $a_+<B$。在中央点，把 $a=B$ 代入平衡方程，残差为 $1-(2+1/\sqrt2)h>0$，因为 $h<1/4$，从而得到该严格不等式。平衡值随 $Y$ 增大，最小值仍在 $Y=\beta$。由于中央平衡值大于一，轴向项有严格余量。

即使在单点端，小标架扰动的调平方程对第二提升实部和横向相位的导数仍可逆。其横向标架转动导数非零。因为中央平衡值至少是 $(1+\sqrt2)S_+$ 且 $a_+/B\ge\sqrt3-\sqrt2$，轴向系数的分子至少为 $S_+[(4+3\sqrt2)a_+-\sqrt2 B]>0$。选取带符号共轭轨道的见证后，对每个充分小的转动向量 $\omega$，盒距变化有上界 $-c\|\omega\|+O(\|\omega\|^2)$，其中在固定中央间隙附近可统一取 $c>0$。扰动使决定两球约束的两个提升分量仍取各自的边界值。紧致性使最优标架在改号换序后位于这些邻域。于是每个 $t_0>t_*$ 附近对准标架给出完整最优值，包括单点边缘附近仍可行的 $t>\pi/4$。

当 $t_0=t_*$，有限交接命题给出两支。当 $0<t_0<t_*$，轴向见证与反对称投影估计给出测地线分支的延续。当 $(\alpha,t)\to(\pi/4,0)$，两条原生探针以有界逆恢复转动。最小报告差为 $O(t)$，使两旋转趋于同一轴向接触。反对称估计在此也可同时使用。由恒等式 $N=S_+[1/\sqrt2+2B/(C_0+a_+)]$，括号内趋于 $1/\sqrt2+\tan(\pi/8)<\kappa$，故小正间隙满足 $N<\kappa S_+$。若有一列反例的角度趋于 $\pi/4$，其间隙有子序列趋于紧致中央区间 $[0,\pi/4]$ 中一点。相应局部结论排除此情形，故同一角度邻域适用于所有间隙。[中央角标架证书](https://github.com/the-omega-institute/trureturing-books/pull/4921) · [有限交接及局部导数](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### 更宽角带内的对角标架平面盒距 {#ou-fiber-native-upper-diagonal-projection}

对每个 $\pi/4\le\alpha\le3\pi/8$、$0<t\le\alpha$，对角标架的精确平面盒距为 $(M+W)/\sqrt2$。轴向和平衡见证分别达到两个候选值。为证下界，记第 $j$ 个提升由实部和沿 $i$ 轴的分量组成的复坐标为 $w_j$，令 $P_j=\operatorname{Re}w_j^2$、$Q_j=\operatorname{Im}w_j^2$、$S_j=1-|w_j|^2$，再令 $p=P_1-P_2$、$q=|Q_2-Q_1|$、$s=|S_2-S_1|$、$Y=b_2^2$。平面范数乘以 $\sqrt2$ 后至少为 $p+q$，且

$$
p=M+S_1+S_2+2(a_1^2-A^2+Y-\beta).
$$

若有严格低于给定值的见证，则 $q<W-2(Y-\beta)\le N\le M\le p$。在该范围内对横向相位取最小化，得到 $p+g(s,q)$。当 $s\le\sqrt2q$，$g=q$，否则 $g=\sqrt{s^2-q^2}$。它随 $s$ 弱增，Lipschitz 常数为 $\sqrt2$。

当 $t\le\pi/4$，直接得到 $W\le2\cos\alpha\cos t$。当 $t>\pi/4$，使用 $W\le\kappa(1-\beta)$ 与 $K+\cos x\ge\kappa(1+\cos x)/2$。后一个不等式在 $[\pi/2,5\pi/8]$ 由 $\ell\le\pi/8$ 及 $\cos(\pi/8)>\kappa/2+(1-\kappa/2)\sin(\pi/8)$ 推出。在 $[5\pi/8,3\pi/4]$，用 $K\ge\cos(3\pi/4-x)$。减掉 $\kappa/2-(1-\kappa/2)\cos x$ 后得到两端值均正的凹函数。因此 $Y_{\max}=\beta+W/2\le A^2$。

先共同共轭使 $a_2\ge0$，固定 $Y$ 与 $Q_2-Q_1$，把第一提升替换为正向轴端。所需新 $Q_2$ 至多为 $h+W-2(Y-\beta)$。函数 $2\sqrt{Y(1-Y)}+2Y$ 为凹函数，在 $\beta$ 时至少为 $h+W+2\beta$，因为 $Y_{\max}\le A^2$，在 $Y_{\max}$ 也至少为此值。故该区间上的替换都可行。平面平均界给出 $a_2^2\ge a_+^2+(3-2\sqrt2)(Y-\beta)$。又有 $a_+/B\ge h/(2\beta)\ge\tan(\ell/2)$。当 $\ell>0$，$Q_1$ 的增加至少为 $S_1\cot(\ell/2)$，因此替换时 $a_2^2$ 的增加 $\Delta$ 至少为 $(\sqrt2-1)S_1$。此时 $p$ 减少至少 $S_1+\Delta$，而 $s$ 增大时至多增大 $S_1-\Delta$。$p$ 的减少可抵消 $g$ 的 $\sqrt2$-Lipschitz 增量。于是第一提升置于轴端后，原严格不等式仍成立。

第一提升固定后，写 $S=1-Y-a^2$、$q=|2\sqrt Y\,a-h|$。目标 $K+2Y-1+S+g(S,q)$ 在各个平衡或不平衡段对 $a$ 为凹函数。当 $a=0$，值至少为 $K+2Y-1+\kappa(1-Y)$，随 $Y$ 增大且在 $\beta$ 已高于 $M+W$。当 $a=\sqrt{1-Y}$，值为 $K+2Y-1+2\sqrt{Y(1-Y)}-h$。该凹函数在 $[\beta,A^2]$ 两端的值为 $M+N$ 与 $2K$，都至少为 $M+W$。最大平衡根处的 $S$ 最小，且根随 $Y$ 下降，所以沿它有 $dS/dY\ge-1$。得到的值随 $Y$ 增大，在 $\beta$ 取得 $M+\kappa S_+$。这些比较排除了严格低于给定值的见证。

### 最优平面方位角与额外轴向读数 {#ou-fiber-native-planar-azimuth-choice}

在同一角带，对方位角取最优的平面盒距为

$$
\max\left\{M,\frac{M+W}{\sqrt2}\right\}.
$$

原生方位角零在完整读数中的精确值为 $M$，因为两个平面对角项的有向平均为 $p\ge M$，测地线见证给出反向界。当 $\phi\in[0,\alpha-\pi/4]$，正向测地线见证给出平面盒距不超过 $M$ 的上界。当 $\phi\in[\alpha-\pi/4,\pi/4]$，它给出至多 $(M+N)/\sqrt2$。在后一区间，固定正向第一轴端与 $b_2=B$，构造一个平衡见证。令 $c=\cos\phi$、$s=\sin\phi$、$U=c+s$、$C=c-s$、$p=M+S$、$q=2Ba-h$，把横向平方量放在实平面分量。平衡条件为 $qU=(1+C)S+MC$，对应值为 $F_\phi=(M+(1+c)S)/U$。由 $NU\ge MC$，正根存在。

隐式求导得 $a'=-(Up+Cq)/(2[BU+a(1+C)])$ 与 $F_\phi'=((1+c)S'-q)/U$。导数为正恰在 $a[(1+c)p-sq]>Bq$ 时成立。方括号中的量为 $M(1+1/U)+S(1+c)/U>M$。同时 $Bq/a\le2\beta N/(h+N)=N\tan((\alpha+t)/2)\le M$。因此平衡见证值不超过它的对角端值。联合测地线和平衡见证的上界，即得所给最优值。

因 $B$ 随 $t$ 增大、$C_0,a_+$ 随之减小，因子 $1/\sqrt2+2B/(C_0+a_+)=N/S_+$ 随 $t$ 严格增大。第二项从 $\tan(\alpha/2)<1$ 开始，在单点端超过 $\tan\alpha\ge1$，故因子穿过 $\kappa$ 一次，给出对角标架的分支交接。当该因子超过 $\kappa\cot\alpha/(\sqrt2-1)$，原生方位角严格胜出。存在这种间隙恰要求 $\cot^2\alpha<9-6\sqrt2$。当 $t=\alpha$，$u=S_+/B^2$ 满足 $u+u^2/8=\cot^2\alpha$，把 $u$ 与 $2(\sqrt2-1)/\kappa$ 比较可得阈值。角度检验取等时，两标架在单点端同值。当 $\alpha=3\pi/8$，两方位角在对角测地线分支同值，并在对角平衡分支较小时改为原生方位角胜出。

在严格平衡一侧 $\kappa S_+<N$，考虑某个取等对。当 $S_1>0$，由 $\sqrt2-1>3-2\sqrt2$，替换第一提升严格改进。当 $S_1=0$ 且第一提升偏离正向轴端，有 $a_1>A$ 或 $Q_1<h$。前者在替换中严格减少 $a_1^2$，后者严格增加 $a_2^2$，都使相位最小值严格下降。随后的严格端点比较和 $Y$ 的单调性遂迫使取 $\beta$ 的平衡根。此时较大平面分量已为 $(M+\kappa S_+)/\sqrt2$，所以横向平方量全部落在较小分量，符号可任取，$v$ 的相位模 $\pi/2$ 为 $\pi/8$。其轴向坐标的最大绝对值为

$$
Z=2\sqrt{S_+}\max\bigl\{|B\cos(\pi/8)-a_+\sin(\pi/8)|,\,
B\sin(\pi/8)+a_+\cos(\pi/8)\bigr\}.
$$

完整对角盒距恰在 $Z\le(M+\kappa S_+)/\sqrt2$ 时等于平面值。若轴向约束不满足，紧致性给出严格较大的完整盒距。取 $\alpha=3\pi/8$、$t=\arctan(7/20)$，平面值、测地线值及平衡见证的轴向值分别落在 $(0.6081,0.6082)$、$(0.6104,0.6105)$、$(0.6376,0.6377)$。代入 $\sin t=7/\sqrt{449}$ 与 $\cos t=20/\sqrt{449}$ 并区间包住各根式即可核对。当方位角最优平面值至少为一，含 $i$ 轴的完整标架最优值等于它，因为上面每对固定第一轴向旋子的见证，其轴向坐标绝对值均至多为一。这覆盖所有单点端 $t=\alpha$，此时 $M\ge1$。

### 两条同钟路径的 Cayley 半径校准 {#ou-fiber-native-cayley-angle-calibration}

同钟 S 弧与外半圆的比较中，所选霍普夫联络给出的端点相对相位是 $e^{-\mathrm{i}\pi R^2/(1+R^2)}$。对 Cayley 校准 $R=|(\rho-1)/\rho|$，经典 RH 输入给出 $R=1$，横向报告因而看到半转。若校准半径可取遍整个区间 $|\log R|\le\eta$，则球心可沿旋转轴移动，带符号角移取遍 $[-\varepsilon,\varepsilon]$，其中 $\varepsilon=\pi\tanh\eta$。报告转角是旋量相位的两倍，且 $(R^2-1)/(1+R^2)=\tanh(\log R)$，因此互反半径给出等幅反向角移。[同钟路径及端点相位](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

若转角预算为 $r_1,r_2$ 且 $r_1+r_2+\varepsilon<\pi$，第二球在移动球心上的并集包含于半径 $r_2+\varepsilon$ 的名义半转球。令 $t'=(\pi-r_1-r_2-\varepsilon)/2$、$\alpha'=r_1+t'$。当 $\alpha'$ 位于前述角度邻域，在双分支公式中用这组参数即得真实并集最优清洁盒距的下界。读数误差盒的半径小于此下界的一半时，所有候选异类盒都不相交。

当 $\varepsilon=0$，并集与扩大球相同。

在测地线分支及两支同值处，第二轴向端点在半转两侧的偏移为 $\pm(r_2+\varepsilon)$，它们与相应偏移 $\pm\varepsilon$ 的球心相距 $r_2$。因此这两个见证对所有标架仍给出同一个上界，扩大球的最优标架给出相应下界。当 $\varepsilon>0$ 且扩大球的平衡分支严格较小，它的所有第二最小化提升在扩大球面上，且有正横向平方量。若真实并集上的点也在该球面，转角三角不等式须在一个极端移动球心处取等。因 $r_2+\varepsilon<\pi$，最短旋转测地线唯一，此时须为轴向线。真实并集因此排除扩大球的平衡最小化对，由紧致性，在该标架下的清洁盒距严格较大。

## 有理等时路径的 Hopf 制备 {#ou-octant-ordered-trace-experiment}

::: {.theorem #thm-ou-octant-ordered-trace title="有序三投影迹的 Bloch 公式" lean="D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch"}
对任意 $u,v,w\in\mathbb R^3$，令 $P_u=(I+u\cdot\sigma)/2$，其中 $\sigma$ 为三个泡利矩阵。则
$$
\operatorname{tr}(P_uP_vP_w)=\frac{1+u\cdot v+v\cdot w+w\cdot u+i\,u\cdot(v\times w)}{4}.
$$
:::

::: proof
将三个矩阵代入乘积并取迹。实部含三个两两内积，虚部是依赖次序的标量三重积，各项共用因子 $1/4$。完整证明由 Lean 内核检查。
:::

`ARGUED` 对于单位向量 $u$，泡利矩阵关系给出 $(u\cdot\sigma)^2=I$。因此 $P_u$ 是厄米矩阵，满足 $P_u^2=P_u$ 且 $\operatorname{tr}(P_u)=1$。它的特征值属于 $\{0,1\}$ 且总和为一，所以它是秩一投影。

`MODEL` 在 $e_1$ 处相干复合同一闭路的正、反向振幅，取相同振幅增益并匹配动力学相位。设 $a=c\operatorname{tr}(P_{e_1}P_wP_{e_2})$、$b=c\operatorname{tr}(P_{e_1}P_{e_2}P_w)$，其中 $c\ne0$ 是两臂共同的复增益。平衡差端口记录功率份额 $D=|a-b|^2/[2(|a|^2+|b|^2)]$。在自旋半几何相位为 $\pm\Omega/2$ 的模型中，它等于 $\sin^2(\Omega/2)=t^2/(1+t^2)$。

`ARGUED` 令 $w=(x,y,z)$。上述有序迹的正、反向值分别为 $(1+x+y-iz)/4$ 与 $(1+x+y+iz)/4$。共同因子 $|c|^2$ 消去，得到 $D=z^2/[(1+x+y)^2+z^2]$。取 $w_0=(4/5,0,3/5)$ 与 $w_1=(12/25,16/25,3/5)$。两处 $1-\det G=1-z^2=16/25$，但相位斜率 $t$ 分别为 $1/3$ 和 $15/53$，暗端口概率分别为 $1/10$ 和 $225/3034$。因此在这一相干制备下，相同钟份额容许两种输运读数。

<a id="mirror-arc-octant-rational-hopf-preparation"></a>

**两条等时路线的中转点，能用同一个有理 Hopf 装置相互切换吗？** `MODEL` 记[第一次等时重合](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair)的两个单位中转方向为 $p=(2,2,1)/3$ 和 $w=(22,142,31)/147$，以纯四元数表示。允许用有理单位四元数 $g$ 作共轭 $v\mapsto gv\bar g$，对中转方向作主动制备。实验室端点 $e_1,e_2$ 由独立基准给定。

`ARGUED` 最小所需旋子分母为 $7$。取 $g=(3i+6j+2k)/7$。它绕单位轴 $(3,6,2)/7$ 旋转半周，这一轴与 $p+w$ 同向，故把 $p$ 精确送到 $w$。另一方面，分母为 $d$ 的有理单位旋子，其共轭旋转矩阵各项分母都整除 $d^2$。从 $p$ 出发得到的方向分母必整除 $3d^2$。由于 $w$ 的最小公分母是 $147=3\cdot7^2$，可知 $7\mid d$。

若装置只能从标准轴 $i$ 经过有理单位旋子制备 $g i\bar g$，则上述两点都无法制出。写 $g=a+bi+cj+dk$，所得方向第一坐标 $x$ 满足 $(1+x)/2=a^2+b^2$。两点对应的数分别为 $5/6$ 与 $169/294$，其中素数三的赋值都是 $-1$。有理平方和的非零值在三处有偶赋值，因为对分子清除公共三因子后，两整数的平方和模三非零，而分母本身是平方。由此可见，一旦提供初始方向 $p$，一次分母七的半转就足以切换中转制备。该操作只施加在中转方向上；固定两个有序正交端点的整体系适当旋转还会固定其叉积，因此只能是恒等变换。[有理 Hopf 轨道判据](ch03-s04-s08-s03-component-readouts-and-zero-clocks.md#mirror-quarter-hopf-rational-orbits)

### 哪些成对的 Hopf 读数具有共同的有理提升？ {#ou-klein-hopf-octant-lift}

§30.8 已指出，同一 Hopf 方向的两个四元数代表经过克莱因变换，可以得到不同方向。若观察者已知整个原始三角形和八分球时钟份额，能否预知变换后的输运相位？取 §30.8 的克莱因映射和 §30.10 的自旋二分之一回路，约定右手坐标轴 $(e_1,e_2,e_3)=(j,k,i)$。[克莱因变换](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md?plain=1#L323-L337) · [八分球贝里阶梯](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L31-L57)

`ARGUED` 对非零有理四元数 $Q$，令 $H(Q)=QiQ^{-1}$、$J(Q)=\bar Q i$。两项读数为 $u=H(Q)$ 和 $v=H(JQ)=Q^{-1}iQ$。将 $Q$ 乘任意非零有理标量保持两项读数。这样的射影有理升元恰好实现所有满足 $u_z=v_z$ 的有理单位向量对。事实上，给定 $Q=w+ai+bj+ck$，两项的共同高度为 $(w^2+a^2-b^2-c^2)/N(Q)$，其中 $N(Q)=Q\bar Q$。反过来，在非极点的共同高度 $z$ 处，将 $u$ 视为纯四元数，取 $Q_0=i+u$。由 $Q_0i=uQ_0$ 及 $Q_0$ 为纯四元数，两个读数均为 $u$。写 $U=u_x+iu_y$、$V=v_x+iv_y$、$h=V/U$。右乘 $R\in\mathbb Q(i)^\times$ 保持 $H(Q_0)$，并将第二读数的横向分量乘以 $\bar R/R$。当 $h\ne-1$ 时取 $R=1+\bar h$，当 $h=-1$ 时取 $R=i$，即得 $v$。在两极，升元 $1$ 和 $j$ 分别给出北极和南极读数。

若要求**单位有理升元**，在非极点处令 $m=(1+z)/2$。充要条件是 $m(1+\Re h)/2$ 和 $m(1-\Re h)/2$ 同为有理平方，允许零。展开有 $U=2(a-iw)(b+ic)$、$V=2(a+iw)(b+ic)$，且 $a^2+w^2=m$。待检两量分别是 $a^2$ 和 $w^2$。反之，选择有理平方根的符号使 $2aw=m\Im h$，再取 $b+ic=U/[2(a-iw)]$。由此 $b^2+c^2=(1-z)/2$，所得四元数的范数为一。两个平方和带符号的乘积确定 $(a,w)$，只差整体符号。由重构公式，非极点处的单位升元也只差整体符号。[联合提升判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370003049)

`ARGUED` 固定变换后的两个顶点 $e_1,e_2$，将所得枢轴记作正八分球中的 $(x,y,z)$，允许边界。对 $0<z<1$，Gram 行列式为 $\det G=z^2$。将 §30.10.1 对称枢轴的时钟份额 $\kappa_{\rm self}=1-\det G$ 延用到这里的任意单位枢轴。固定高度时，份额均为 $1-z^2$，经过枢轴的弧长仍可变化。由 [@thm-ou-octant-ordered-trace]，正向振幅为 $B=\operatorname{tr}(P_{e_1}P_{(x,y,z)}P_{e_2})=(1+x+y-iz)/4$。从 $P_{e_1}$ 的像中取单位旋量，沿闭路依次作归一化投影。三个八分球方向均为单位向量且两两不反极，由[最短门返回相位公式](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy) 得单位和乐 $B/|B|$。取其辐角，得到回路 $e_1\to e_2\to(x,y,z)\to e_1$ 的相位为 $-\arctan t$，其中 $t=z/(1+x+y)$。因此，在含有有理起点的固定有理高度上，正有理数 $t$ 能在同一射影 Hopf 纤维施加 $J$ 后实现，当且仅当 $s=z/t-1$ 满足 $2(1-z^2)-s^2=d^2$，其中 $d$ 为有理数且 $s\ge |d|$。解 $x+y=s$、$x^2+y^2=1-z^2$ 即得两个坐标 $(s+d)/2,(s-d)/2$。交换两坐标保持相位。要求单位有理升元时，对每个有序枢轴另用上段判据。

`CERT` 按四元数顺序 $(w,a,b,c)$，固定两端升元 $A=(0,1,1,0)$、$B=(0,1,0,1)$，枢轴取 $Q=(0,2,1,1)$ 与 $Q'=Q(3-i)/2=(1,3,1,2)$。施加 $J$ 前，两次实验的有序 Hopf 方向逐点相同。施加 $J$ 后，两端为 $e_1,e_2$，两枢轴分别为 $(2,2,1)/3$ 与 $(2,14,5)/15$。两者均有 $\det G=1/9$ 和 $\kappa_{\rm self}=8/9$。有序迹分别为 $(7-i)/12$ 与 $(31-5i)/60$。将第二个单位和乐 $B/|B|$ 除以第一个得 $(111-2i)/\sqrt{12325}$。

`ARGUED` 其平方 $(12317-444i)/12325$ 属于 $\mathbb Q(i)$，且异于该域的四个单位根 $\pm1,\pm i$。故相对相位具无限阶，两组实验将各自闭回路重复同样次数，所得相对相位在单位圆上稠密。

`CERT` 重复 174 次时实部小于 $-9999/10000$。[四元数与整数乘方的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369993029)

`ARGUED` 高度 $1/3$ 的枢轴若有单位升元，则 $w^2+a^2=2/3$。非零有理两平方和在素数 3 处的赋值为偶数，因为清去分母后，$3\mid n^2+k^2$ 必有 $3\mid n,k$。故此枢轴有射影有理升元，而单位归一化需要无理坐标。

`CERT` 另一个例子的**全部升元均有理且范数为一**。取 $A=(-1,1,1,1)/2$、$B=(1,1,1,1)/2$、$Q=(0,7,4,4)/9$ 以及 $Q'=Q(24-7i)/25=(49,168,68,124)/225$。两次实验的原始有序三角形都是 $e_2,e_1,(56,56,17)/81$。施加 $J$ 后，端点为 $e_1,e_2$，两枢轴分别为 $(56,56,17)/81$ 与 $(10696,48328,10625)/50625$。两行列式皆为 $289/6561$，故两次的时钟份额均为 $6272/6561$。相位斜率分别为 $17/193$ 和 $10625/109649$。即使全部升元均为有理单位四元数，原始有序三角形和这个时钟份额仍不足以确定输运相位。[单位升元复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369993029)

## 从八分体的钟份额到三转区间重构

<a id="mirror-arc-eight-octant-clock-metric"></a>

**静止钟和八组符号方向的钟率，能否确定任意分段匀速路线的固有时？** `MODEL` 在同一事件固定实验室坐标和空间轴的标尺。将《量子几何》§30.7 三个正交切割的八个符号用于速度标定：取 $v=s\epsilon$，其中 $\epsilon_i=\pm1$、$s>0$ 已知。另测静止钟。设局部固有时率平方来自洛伦兹度规，写为 $F(v)=(d\tau/dt)^2=A+2b\cdot v-v^\mathsf T C v$，其中 $A>0$、$C$ 对称正定。所有探测速率都取在类时域内，正的实测速率 $d\tau/dt$ 平方后给出 $F$。这个假设给出了钟的物理意义。[§30.7 八分球切割](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

`ARGUED` 将八个 $F(s\epsilon)$ 作等权符号平均。常数项为 $A-s^2\operatorname{tr}C$；乘 $\epsilon_i$ 后的平均为 $2s b_i$；乘 $\epsilon_i\epsilon_j$（$i\ne j$）后的平均为 $-2s^2 C_{ij}$。乘三符号积后的平均为零，可作一致性检查。静止钟给出 $A$，故尚不可见的恰是对角、迹为零的二维扰动。再测 $v=s e_1,s e_2$ 便得到 $C_{ii}=(A+2s b_i-F(s e_i))/s^2$（$i=1,2$），第三项由迹确定。任一额外的固定速度只对这两个自由度给出一个线性条件；在空间矩阵 $C$ 正定的开集内仍可作小的非零扰动而保持全部已测读数。因此在两个额外选定的速度上测钟率，是恢复局部度规所需的最少补测。

将系数取为常数，可把差别带回有共同起终点的路径。取 $A=1,b=0,C=\operatorname{diag}(1+\delta,1-\delta,1)$，$|\delta|<1$，$0<s<1/\sqrt3$。静止与八个方向的钟率在所有这些度规中逐一相同。选择总实验室时长 $T$，对于只取原有已测速度的分段路线，在这些常系数下，已知各段实验室时长即可将固有时逐段相加。现在引入原八组方向之外的速度。一条路线以 $s e_1$ 行进 $T/2$，再用 $-s e_1$ 返回 $T/2$，另一条沿 $e_2$ 作同样往返。两条钟分别积累 $T\sqrt{1-(1+\delta)s^2}$ 和 $T\sqrt{1-(1-\delta)s^2}$。它们在 $\delta=0$ 相等，$\delta\ne0$ 时分开。端点事件和总实验室时间已经匹配，改变观察方向还能查出原有八个钟读数遗漏的空间各向异性。

<a id="mirror-arc-common-endpoint-clock-reconstruction"></a>

**只读到达终点的钟，能否恢复途中何时沿哪个方向变慢？** `MODEL` 在[八分球钟实验](#mirror-arc-eight-octant-clock-metric)的固定实验室标架上取空间均匀、随时间变化的度规：$A=1,b=0,C(t)=\operatorname{diag}(1+d(t),1-d(t),1)$。设 $d$ 连续、以 $T$ 为周期、$|d|<1$，$0<s<1/\sqrt3$。在时长 $T$ 的每次重复制备中，用速度 $s e_1$ 走一个长为 $T/2$ 的可移动时间窗，窗外用 $s e_2$；时间窗在模 $T$ 的圆上从 $c$ 开始。若窗跨过零点，就在同一次实验的开头和末尾沿第一轴走。所有路线从原点出发并到达同一事件 $(T,sT/2,sT/2,0)$。记末钟总固有时为 $R(c)$。实验需要可重现的度规时程和标定过的实验室切换时刻。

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

<a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a>

**共端点的两轴钟实验能否放在克利福德环面上，并回到同一条霍普夫纤维？** `MODEL` 在单位球面 $S^3\subset\mathbb C^2$ 上取 $q=(e^{i\alpha},e^{i\beta})/\sqrt2$，初态 $q_0=(1,1)/\sqrt2$。取 $0<s<1/\sqrt3$。在 $S\subset[0,T]$ 的各时段，令 $(\dot\alpha,\dot\beta)=(\sqrt2s,0)$；在补集令其为 $(0,\sqrt2s)$，两个集合各占总时长的一半。每一段均为环面坐标圆上的弧。时空度规取 $-dt^2+h_t$，其中 $h_t$ 是 $(1+d(t))|dz_1|^2+(1-d(t))|dz_2|^2$ 在球面切空间上的限制，$d$ 连续且 $|d|<1$。[§38.18 的克利福德与霍普夫几何](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 置 $\theta=sT/\sqrt2$。每条路线的两个相位角都增加 $\theta$，旋子精确到达同一末态 $e^{i\theta}q_0$。在 $H(q)=(2\Re(z_1\bar z_2),2\Im(z_1\bar z_2),|z_1|^2-|z_2|^2)$ 下，投影在赤道，其相位 $\alpha-\beta$ 有零净增量，闭合且绕数为零。标准圆球霍普夫联络 $A_0=\Im(\bar z_1dz_1+\bar z_2dz_2)$ 在环面上等于 $(d\alpha+d\beta)/2$。因此 $A_0(\dot q)=s/\sqrt2$ 在每个运动段恒定，积分为 $\theta$。两种圆弧方向的瞬时固有时率分别为 $\sqrt{1-s^2-s^2d(t)}$ 和 $\sqrt{1-s^2+s^2d(t)}$，按其运行时段积分即得到[共同终点的钟记录](#mirror-arc-common-endpoint-clock-reconstruction)。

还可以用 $h_t$ 来指定另一种水平输运。取纤维生成元 $V=(iz_1,iz_2)$，在空间方向置 $A_d=h_t(V,\cdot)/h_t(V,V)$，在实验室时间方向置 $A_d(\partial_t)=0$。环面上 $h_t(V,V)=1$，因而沿路径有

$$
\int A_d=\theta+\frac{s}{\sqrt2}\int_0^T(2\mathbf1_S(t)-1)d(t)\,dt .
$$

从 $q_0$ 出发沿同一投影的水平提升在 $e^{-i\int A_d}q(T)$ 结束。在这个模型中，可以比较旋子端点、投影绕数、所选联络给出的水平提升相位，以及随身钟沿路线积累的固有时。实验若要读取水平相位，还需一个标定过的相位参照以及与其比较的操作。

<a id="mirror-arc-joint-clock-hopf-phase-history"></a>

**在同一条霍普夫纤维上会合，同时读随身钟和水平输运，能否确定沿途的整体时程？** `MODEL` 采用[克利福德环面的双圆弧路线](#mirror-arc-clifford-common-endpoint-clock-carrier)，对每个长度为 $T/2$ 的有限区间并 $S$ 测量两项数据：末钟 $R_d(S)$ 和度规所定联络的水平末端相位 $U_d(S)\in U(1)$。允许相位只读到模 $2\pi$。实验室时程和标定速度 $s$ 在每次制备中复现。令 $\sigma_S=2\mathbf1_S-1$、$a=1-s^2$、$g(x)=\sqrt{a-s^2x}-\sqrt{a+s^2x}$。连续时程 $d$ 的值在 $(-1,1)$ 内。

`ARGUED` 给出相同全部两类记录的两个时程若有一个非常数，两者必逐时刻相等。证明可用短区间的交换。令两条设置除等长小区间 $I,J$ 的一次互换之外完全相同，比较两时程各自的水平相位之比。依据环面上的联络公式，若两时程 $d,\tilde d$ 数据相同，则

$$
\sqrt2s\left(\int_I(d-\tilde d)\,dt-\int_J(d-\tilde d)\,dt\right)
 \ \in\ 2\pi\mathbb Z .
$$

区间长度趋零时左侧趋零，足够短时它只能为零。除以长度取极限可知 $\tilde d=d+k$，$k$ 为常数。对同两条设置相减末钟读数，完全相同的交换论证又给出 $g(\tilde d)-g(d)$ 为常数。

非常数连续 $d$ 的值域包含一段具有内点的区间，因而 $g'(x+k)=g'(x)$ 在该区间的内点成立。这里 $g'(x)=-s^2[(a-s^2x)^{-1/2}+(a+s^2x)^{-1/2}]/2$ 随 $|x|$ 严格递减。在整段上 $|x+k|=|x|$ 只能有 $k=0$。若 $d$ 恒定，各半程对输运贡献的各向异性项抵消，末钟之和由 $\sqrt{a-s^2d}+\sqrt{a+s^2d}$ 确定，其值随 $|d|$ 严格下降。此时 $d$ 与 $-d$ 给出完全相同的联合记录，除此之外没有别的时程。辨识结果要求能改变路线、获取全部这些精确读数；其中一项是角相位，论证直接处理了它的缠绕。

<a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a>

**同端点实验至少要允许几次直角转向，才能辨认每个连续的非恒定度规时程？** `MODEL` 在[克利福德环面的钟与相位实验](#mirror-arc-joint-clock-hopf-phase-history)中，每条路共走实验室时间 $T$，沿两条正交坐标线各走 $H=T/2$。取 $0<s<1/\sqrt2$、连续 $|d(t)|<1$，令 $S$ 为走第一轴的时间集。只数出发和到达之间的转向。实验员可以在各次重复中改变转向的时刻，读取终点固有时及有共同相位基准的水平输运。三次是精确读数下的最小转向上限。

`ARGUED` 设 $d,\tilde d$ 的全部读数相同。对相位取 $f=\tilde d-d$，对钟取 $f=g(\tilde d)-g(d)$，其中 $g(x)=\sqrt{1-s^2-s^2x}-\sqrt{1-s^2+s^2x}$。在任一连续改变的路径族内，两次设置的读数相减，给出 $\int_S f(t)\,dt$ 与设置无关。相位的比例系数绝对值为 $\sqrt2s$，模 $2\pi$ 的读数足以推出该结论，因为连续变化的整数绕数只能恒定。沿第一轴连续走 $[b,b+H]$ 最多转两次。对起点 $0<b<H$ 求导得到 $f(b+H)=f(b)$。故任一盲区时程差在整个观测区间内以 $H$ 为周期延拓。

取 $0<a<H$，再走三次转向的路径

$$
S(a,b)=[0,a]\cup[b,b+H-a],\qquad a<b<a+H .
$$

对 $b$ 求导得 $f(b+H-a)=f(b)$。此处 $b$ 走过完整的半周期，故周期延拓后的 $f$ 对每个 $0<a<H$ 都具有周期 $H-a$，连续性给出 $f$ 恒定。相位因此确定 $\tilde d=d+k$，钟又给出 $g(d+k)-g(d)$ 恒定。若 $d$ 非恒定，其值域含有开区间，在该区间上 $g'(x+k)=g'(x)$。$g'$ 随 $|x|$ 严格递减，故 $k=0$。常值时程仅余 $d$ 与 $-d$ 的符号歧义，终点钟确定其绝对值。

为何两次仍不够？取 $d_\pm(t)=\pm\epsilon\sin(4\pi t/T)$，$0<\epsilon<1$。至多两次转向时，$S$ 或其补集总是一段长度 $H$ 的区间。两个时程的相位修正均为零，钟读数也相同，因为完整半周期内积分的两种轴向速率在换号时正好互换。改用 $S=[0,T/4]\cup[T/2,3T/4]$，两时程对度规联络积分的修正分别为 $\pm\sqrt2s\epsilon T/\pi$。取 $\epsilon$ 足够小便能在圆值相位上读出差别。此结果给出每条路径的转向数上限，恢复任意连续时程仍使用一族精确实验。

<a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a>

**若每次转向后都必须沿选定方向走满一段时间，哪些时刻的度规差还能辨认？** `MODEL` 在[至多三次转向的同端点实验](#mirror-arc-three-turn-clock-and-phase-sufficiency)中，令每条直线方向的运动段，包括首段和末段，都至少持续 $h>0$。每轴总时长仍为 $H=T/2$，取 $h<H/2$。对第一轴起步的三转向路线，四段时长依次是 $a,c,H-a,H-c$，其中 $a,c$ 可在 $[h,H-h]$ 内独立变化。沿另一轴起步只交换轴名。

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

<a id="mirror-arc-finite-grid-three-turn-reconstruction"></a>

**把一拍切成有限格，怎样从终点相位重建每格的平均度规差？** `MODEL` 在[同端点环面实验](#mirror-arc-clifford-common-endpoint-clock-carrier)中，把 $T$ 等分为 $2N$ 格，$N\ge2$，格长 $\Delta=T/(2N)$。从零编号，以 $D_i$ 记第 $i$ 格内 $d(t)$ 的平均值。各次实验共享一个未知的相位零点，观测量取两次终点相位之差。选定相位方向使交换第一轴时间格 $i\to j$ 所得角增量为 $\sqrt2s\Delta(D_j-D_i)$。若每个相位的角误差至多 $\eta$，且 $2\sqrt2s\Delta\max_i|D_i|+2\eta<\pi$，每次交换的主值都能读出正确的实数分支。

`ARGUED` 做两组实验，每次在指定格走第一轴，其余时间走第二轴。第一组为滑动半窗 $W_k=\{k,\ldots,k+N-1\}$，$0\le k\le N$。从 $W_i$ 移到 $W_{i+1}$ 测得 $D_{i+N}-D_i$。第二组以 $r=N-1$ 为参考格，取 $Q_j=(W_0\setminus\{r\})\cup\{N+j\}$，$0\le j<N-1$。从 $W_0$ 移到 $Q_j$ 测得 $D_{N+j}-D_r$。这里每个角差都除以 $\sqrt2s\Delta$。两组共 $2N$ 个设置，每条路线至多三次转向，与原来路径有同一旋子终点和同一实验室总时间。

把格当作顶点，所测的 $2N-1$ 个差构成一棵树。每个后半拍顶点都直接连到 $r$，其中末格通过第一组的最后一次交换连到 $r$。每个其余的前半拍顶点都连到自己的后半拍对应点。因此从 $r$ 最多经过两条边便能恢复每个 $D_i-D_r$，逐格误差至多 $4\eta/(\sqrt2s\Delta)$。在只读相位差的实验中，$K$ 个设置至多给出 $K-1$ 个独立实对比，而全部格平均差有 $2N-1$ 维。在任何可局部解缠的开集内至少需要 $2N$ 个设置。取 $N=32$ 得到一项具体的 64 格设计，任意格内波形只通过其平均值进入读数。

## 八分球条纹的精度与有限采样的盲区

<a id="mirror-arc-all-starts-even-readout"></a>

**同一个末端读数，什么时候在每个起点都看不出多走了一次正交弧？** `MODEL` 沿用[有限开口的四分之一弧实验](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-quarter-hop-finite-aperture)。在单位四元数球面 $S^3$ 上，从 $p$ 均匀走到 $p^\perp$ 内的单位二球。第二步从第一步的终点按同一规则抽取。观察者预先固定一个连续实值函数 $f$，在终点 $x$ 读出 $f(x)$。比较每个起点对应的一步平均 $Pf(p)$ 与两步平均 $P^2f(p)$。这里比较期望，函数 $f$ 对全部起点相同。

`ARGUED` 在所有起点都有 $Pf=P^2f$，恰好等价于存在一个常数 $c$ 使 $f(x)+f(-x)=2c$ 对每个 $x$ 成立。因此，如果观察者只能读取射影旋量 $[x]=\{x,-x\}$，每个非常数的连续读数都能在某个起点区分两种平均。举例来说，固定单位参照 $a$，取 $f(x)=\langle a,x\rangle^2$，从 $p=a$ 出发，一步的读数恒为零，两步的平均为 $1/3$。这是对一个观测切片的检验，不需要给圆弧指定物理时钟。

可以逐阶算出哪些平均相同。球谐函数由对称无迹张量 $H$ 与 $x^{\otimes d}$ 缩并得到。奇数阶在对径平均时消失。若 $d=2r$，记 $Q=I-pp^\mathsf T$。均匀二球的 $2r$ 阶矩是把 $2r$ 个指标两两配对、每对填入一个 $Q$ 后求和，再除以 $3\cdot5\cdots(2r+1)$。这可由三维标准高斯的方向与半径独立、以及高斯配对公式得到。将各项与 $H$ 缩并，含 $I$ 的收缩均为迹而消失，每一项留下 $(-1)^rH(p,\ldots,p)$。共有 $(2r-1)!!$ 个配对，故一步在 $2r$ 阶上的乘数为 $\lambda_{2r}=(-1)^r/(2r+1)$，常数乘数为一。两步乘数为 $\lambda_{2r}^2$。正偶数阶的这两个数全都不同。均匀有序正交对的分布可交换，故 $P$ 对归一化球面测度自伴；球谐的完备性就将逐阶判据推广到每个连续读数。若读数可随起点重新设定，须另外规定标定方法。[Funk–Radon 变换的球谐分析](https://doi.org/10.1007/s11854-024-0348-x)

<a id="mirror-arc-24-native-starts-miss-quartic"></a>

**逐一试过二十四个 Hurwitz 起点，能否排除正交切面中的四阶偏差？** `MODEL` 沿用[赤道均值实验](#mirror-arc-all-starts-even-readout)，每一步从当前起点的正交赤道上均匀抽样。在制备端逐一使用二十四个带符号的 Hurwitz 单位，即八个带符号坐标轴端点与十六个坐标全为 $\pm1/2$ 的点。固定端点读数 $f(q)=4q_0q_1(q_0^2-q_1^2)$。两种实验分别对同一读数取一步和两步均值。

`ARGUED` 所有这二十四次起点比较都给出零差。多项式 $f$ 的拉普拉斯算子为零，因两个非零二阶导数 $24q_0q_1$ 与 $-24q_0q_1$ 抵消。因此它在单位球面上是四阶球谐，均值差为 $(1/5-1/25)f=4f/25$。每个坐标轴端点都有 $q_0q_1=0$，而十六个半整点都有 $q_0^2=q_1^2$。补做一个有理起点 $(3,4,0,0)/5$，同一读数立即给出有符号差 $-1344/15625$。

对归一化球面均匀测度，$\mathbb E(q_0^6q_1^2)=15/1920$，$\mathbb E(q_0^4q_1^4)=9/1920$，两式可由四维标准高斯方向的八阶矩求得。展开 $f^2$ 得 $\mathbb E(f^2)=1/10$，故全体起点的均方根差为 $4/(25\sqrt{10})$。这给出一次有限起点校验漏掉非零差异的确切大小。这里跃迁本身仍取连续均匀分布，有限制备只发生在起点。

<a id="mirror-arc-octant-small-excess-fringe"></a>

**总用时调成完全相同，靠近直达弧时需要多高的干涉精度？** `MODEL` 沿用[恒速、无停等的八分球钟与干涉实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths)。把中转点写为 $w=(\sqrt{1-z^2}\cos h,\sqrt{1-z^2}\sin h,z)$，其中 $0<h<\pi/2$。记 $\varepsilon=\omega T-\pi/2$ 为走完全程相对于直达弧多出的角长，$P$ 为正反向干涉的暗端口概率。

`ARGUED` 固定底面方位 $h$，令 $s=\cos h+\sin h$。当 $z$ 趋于零时，

$$
\varepsilon=\frac{z^2}{\sin(2h)}+O_h(z^4),\qquad
P=\frac{z^2}{(1+s)^2}+O_h(z^4).
$$

第一式由两段角长 $\arccos w_x+\arccos w_y$ 对 $z^2$ 在零处展开得到，两项的一阶系数分别是 $(\cot h)/2$ 和 $(\tan h)/2$。第二式来自 $P=z^2/[(1+w_x+w_y)^2+z^2]$。由于第一式对 $z^2$ 的导数在零处严格为正，对每个足够小的正 $\varepsilon$，该方位有唯一邻近底面的高度使总角长恰等于 $\pi/2+\varepsilon$。用 $\sin(2h)=s^2-1$ 消去高度，得

$$
P=\frac{s-1}{s+1}\,\varepsilon+O_h(\varepsilon^2).
$$

取两个底面方位 $(\cos h,\sin h)=(3,4)/5$ 和 $(5,12)/13$，分别调节高度至同一总用时。两路的暗端口概率依次为 $\varepsilon/6+O(\varepsilon^2)$ 和 $2\varepsilon/15+O(\varepsilon^2)$。它们之间的差为 $\varepsilon/30+O(\varepsilon^2)$。若总用时已知，每次概率读数的绝对误差至多为 $\eta$，两种预测区间互不相交当且仅当 $2\eta<|P_1-P_2|$。这两条路线的底面方位相隔一个固定角度，辨认它们所容许的概率误差却随多出的角长趋于零。

<a id="mirror-arc-octant-clock-error-one-ninth"></a>

**若时钟只报一个误差区间，干涉仪还能认出底面方位吗？** `MODEL` 在[两个固定底面方位的实验](#mirror-arc-octant-small-excess-fringe)中，读出的额外角长为 $e>0$，真实额外角长 $\varepsilon$ 可在 $[(1-\delta)e,(1+\delta)e]$ 内取值，其中 $0\le\delta<1$。这是相对于超出直达弧的角长的误差。对两个候选方位分别允许区间内的任意真实用时。先假定能精确读出暗端口概率。

`ARGUED` 令 $H=\sin\varepsilon$、$v=\sin(2h)$、$s=\cos h+\sin h$。给定真实用时和底面方位，所需离面高度满足精确公式

$$
z^2=\frac{H(H+v)}{1+Hv}.
$$

事实上，$-\cos(a+b)=\sqrt{(1-x^2)(1-y^2)}-xy=H$，两边移项平方得 $z^2=H^2+2Hxy$，而 $2xy=(1-z^2)v$。于是 $z^2=v\varepsilon+(1-v^2)\varepsilon^2+O_h(\varepsilon^3)$。代入精确概率 $P=z^2/[(1+s\sqrt{1-z^2})^2+z^2]$ 可得

$$
P_h(\varepsilon)=\frac{s-1}{s+1}\varepsilon+
\frac{-s^3+3s-1}{(s+1)^2}\varepsilon^2+O_h(\varepsilon^3).
$$

两方位 $(3,4)/5$ 和 $(5,12)/13$ 的一阶系数依次为 $1/6,2/15$，二阶系数为 $19/240,503/3900$。两条概率曲线在零附近都严格递增。故当 $e$ 充分小时，两预测区间之间的有符号间隔是 $P_1((1-\delta)e)-P_2((1+\delta)e)=(1-9\delta)e/30+O(e^2)$；正值表示可分，负值表示有重叠。在 $\delta=1/9$ 时一阶项消失，二阶项为 $-509e^2/5265$，仍有重叠。因此对固定的 $\delta$，在所有充分小的正 $e$ 上，精确概率读数能保证辨认方位的充要条件是 $\delta<1/9$。若概率本身还有绝对误差 $\eta$，应从该有符号间隔再减去 $2\eta$，才得到实测区间之间的间隔。

## 八分球有理时钟的最简分母与计数密度

<a id="mirror-arc-two-rational-isochrones-read-primes"></a>

**只切换两条严格等时的有理路径，能从端口计数读出哪项素数信号？** `MODEL` 使用[最小分母重合中的两条路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair)。它们的角长均为 $\arccos(-1/9)$。在相同角速度下走完正向中转路线，再沿直达弧返回，或反向走完整个闭路，两种制备有相同的总用时。暗端口概率分别为 $p_+=1/50$、$p_-=961/97682$。记 $\Delta=p_+-p_->0$，$\bar p=(p_++p_-)/2$。

`ARGUED` 固定整数 $m\ge2$。按升序输入外部给定的正零点纵坐标 $\gamma_j$，计解析重数。置 $A_0=K_0=0$，更新 $A_j=A_{j-1}+(1+\cos(\gamma_j\log m))/2$、$K_j=\lfloor A_j+1/2\rfloor$。增量 $b_j=K_j-K_{j-1}$ 只取零或一。一时制备 $p_+$ 路，零时制备 $p_-$ 路。于是对每个前缀，$\sum_{j\le n}(2b_j-1)-\sum_{j\le n}\cos(\gamma_j\log m)=2(K_n-A_n)$ 的绝对值至多为一。以 $T=284$ 为界，共有 $128$ 行；对于 $m=2,4,6$，选取正路的次数分别为 $54,56,64$。

每行只做一次独立端口试验，记暗端口点击为 $Y_j=1$，否则 $Y_j=0$。在 $N=N(T)$ 个输入上构造

$$
S_T=\frac{2}{\Delta T}\left(\sum_{j=1}^{N}Y_j-N\bar p\right).
$$

因为 $\mathbb E Y_j=p_-+\Delta b_j$，确定性舍入使 $\mathbb E S_T$ 与 $T^{-1}\sum\cos(\gamma_j\log m)$ 之差至多为 $1/T$。由独立性和伯努利方差上界，$\operatorname{Var}S_T\le N/(\Delta^2T^2)$。[书库的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[附录 C.1 的固定频率显式公式](appendix-c.md)给出均值极限 $-\Lambda(m)/(2\pi\sqrt m)$。因 $N(T)=O(T\log T)$，$S_T$ 也均方收敛到这一极限。素数幂频率通过外部零点与路径选择程序进入实验；时钟在每一行给出相同读数。

<a id="mirror-arc-octant-fixed-clock-elliptic-density"></a>

**在第一次有理重合的总用时上，干涉概率只有两种吗？** `MODEL` 保持[等时有理路径实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair)的速度、端点与复合约定，固定 $H=-\cos\ell=1/9$。按 $0\le x\le y$ 表示每个无序中转点，记 $u=x+y,\ v=y-x$。

`ARGUED` 所有有理路径的暗端口概率在下列闭区间中稠密，右端可精确达到，左端可任意逼近：

$$
\left[\frac{9-4\sqrt5}{18},\ \frac1{50}\right].
$$

由单位球约束和 $z^2=H^2+2Hxy$ 有 $45u^2+36v^2=80$、$z^2=u^2/8-1/9$。用下式参数化从中线 $v=0$ 到边界 $x=0$ 的实曲线：

$$
u=\frac{4(1-5t^2)}{3(1+5t^2)},\quad
v=\frac{20t}{3(1+5t^2)},\quad
Z=3z(1+5t^2),\qquad
Z^2=25t^4-30t^2+1 .
$$

此处 $0\le t\le(\sqrt{45}-5)/10$，取 $Z>0$。在 $t>0$ 时令 $b=2(Z+1)/t^2,\ X=b-10,\ Y=t(b^2-100)/2$，代入得椭圆曲线 $Y^2=X^3-400X$。逆变换为 $b=X+10,\ t=2Y/(b^2-100),\ Z=bt^2/2-1$。分母为 $147$ 的那条路径对应点 $S=(180,2400)$。切线斜率为 $121/6$，故倍点 $2S$ 的横坐标为 $1681/36$。Nagell–Lutz 定理给出整系数非奇异短 Weierstrass 方程上有理挠点的坐标为整数，因此 $S$ 的阶无限。[整性定理](https://math.mit.edu/classes/18.783/2025/ProblemSet3.pdf)

实曲线上包含无穷远点的连通分支是圆群，在本例包含 $X>20$ 的支。上述全部 $t>0$ 的八分球弧均满足 $X>20$，因为 $t<1/5$ 且 $Z>0$。无穷阶点 $S$ 的整数倍在这一分支中稠密。对参数区间的每一内点取其小邻域，逆变换连续且保有 $0<x<y,\ z>0$，所以有理倍点给出的有理中转点稠密填入实弧。[实椭圆曲线的群结构](https://abel.math.harvard.edu/~elkies/M223.24/index.html)

最后，$\tan^2(|\Omega|/2)=(u^2/8-1/9)/(1+u)^2$ 随 $u$ 严格增加，而 $P=\tan^2(|\Omega|/2)/(1+\tan^2(|\Omega|/2))$。中线点 $(2,2,1)/3$ 达到 $1/50$。另一端的点是 $(0,4\sqrt5/9,1/9)$，其概率为 $(9-4\sqrt5)/18$，其中转点坐标含无理数。因而在给定总用时下，限制制备为有理数仍能逼近两端之间每一个输运读数。

<a id="mirror-arc-octant-swap-shutter-time"></a>

**总时钟和干涉仪都认不出两段弧的先后，何时拍一张位置照片最有效？** `MODEL` 在[八分球路径反演实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths)中比较 $w=(x,y,z)$ 和 $w'=(y,x,z)$，其中 $0<x<y,\ z>0$。已知两种备选制备，使用同一个固定坐标架和无停等的恒速时钟。令 $a=\arccos x>b=\arccos y$、$\ell=a+b$、$H=-\cos\ell$，以角时间 $t=\omega T$ 对齐同步位置。记两位置的欧氏弦距为 $D(t)$。

`ARGUED` 两个最优观察时刻恰好是 $b$ 和 $a$，即两种候选各自到达中转点的时刻。令 $C=\ell/2,\ d=(a-b)/2$，则

$$
D(C)=\frac{\sqrt2\,H\sin d}{\sin a},\qquad
D(a)=D(b)=D(C)\sqrt{1+\frac{z^2}{H^2}}.
$$

在 $0\le t\le b$，两路都从 $e_1$ 沿大圆出发，弦距是两初速度方向之差的范数乘以 $\sin t$，严格增加。交换首尾与两坐标即得最后一段严格减少。在 $b\le t\le a$，两位置分别为

$$
\left(\cos t,\frac{y\sin t}{\sin a},\frac{z\sin t}{\sin a}\right),\qquad
\left(\frac{y\sin(\ell-t)}{\sin a},\cos(\ell-t),\frac{z\sin(\ell-t)}{\sin a}\right).
$$

用 $H\cos(a-b)=z^2$（由两角和差的余弦相乘可得）展开平方，得到 $D(t)^2=2[H^2\sin^2d+z^2\sin^2(t-C)]/\sin^2a$，故中段距中点越远，弦距越大。若同步照片的位置误差限于半径 $\eta$ 的球，两候选的误差球恰在 $D(t)>2\eta$ 时分离。固定非中线的底面方位 $0<x/\sqrt{1-z^2}<y/\sqrt{1-z^2}$，令 $z\downarrow0$。此时 $d$ 有非零极限，$H$ 按 $z^2$ 的量级趋零，最佳快门的弦距为 $z$ 的量级，在全程中点拍摄则只有 $z^2$ 的量级。

<a id="mirror-arc-octant-clock-inert-height"></a>

**仅凭总角长，能排除哪些有理制备？** `MODEL` 在[恒速八分球实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-first-rational-same-duration-pair)中，设 $H=-\cos\ell\in\mathbb Q$ 且 $0<H<1$，设中转点为 $w=(x,y,z)$。记 $\nu_p$ 为素数 $p$ 的赋值，$d$ 为中转点的最小公分母。

::: {.theorem #thm-ou-octant-inert-clock-denominator title="八分球时钟在惰性素数处的分母指数" lean="D5/S3/PrimeForms/Obstructions/InertOctantClock.clock_denominator_exponent"}
设 $a,b,i,j,k,d$ 为自然数，$p$ 为满足 $p\equiv3\pmod4$ 的素数。假设 $p\mid b$、$p\nmid a$，且 $i,j,k$ 中至少一个不能被 $p$ 整除。若
$$
i^2+j^2+k^2=d^2,\qquad a^2d^2+2ijab=k^2b^2,
$$
则 $p\mid d$，$i,j,k$ 均不能被 $p$ 整除，并且 $\nu_p(b)=2\nu_p(d)$。
:::

::: proof
时钟方程模 $p$ 给出 $a^2d^2\equiv0$，故 $p\mid d$。单位球方程随之给出 $i^2+j^2+k^2\equiv0$。若有一个分子模 $p$ 为零，其余两个数的平方和便为零模 $p$。由于 $-1$ 在模 $p$ 下是二次非剩余，这两个分子也都为零模 $p$，与假设矛盾。把时钟方程改写为 $a^2d^2=b(bk^2-2aij)$。括号内的因子模 $p$ 等于 $-2aij$，是单位。两边取赋值即得结论。
:::

在实验中写 $H=a/b$ 为既约分数，$(x,y,z)=(i,j,k)/d$，其中 $d$ 是最小公分母。将 $H^2+2xyH=z^2$ 的分母清去即得定理中的时钟方程。若 $p\mid b$，则 $p\nmid a$；该方程先给出 $p\mid d$，故最小性排除了 $p$ 同时整除三个分子。因此 $-\nu_p(H)=2\nu_p(d)$，三个中转点坐标的赋值均为 $-\nu_p(d)$。

例如 $H=1/3$ 在实八分球中可实现，可取 $x=y=z=1/\sqrt3$，但该钟读数排除所有有理中转点。对于 $H=1/9$，每一个有理中转点的三个坐标在三处的赋值都严格为 $-1$。无论从哪条正坐标轴出发，有理单位旋子绕转后沿初始轴的坐标 $w_j$ 都满足 $(1+w_j)/2$ 为两个有理平方之和；其非零值在三处的赋值必为偶数。因而这个时钟层内的所有有理点都需要额外的初始方向制备。允许外部供应有理中转点时，[相位稠密实验](#mirror-arc-octant-fixed-clock-elliptic-density)描述的是另一项可实际区分的制备条件。

<a id="mirror-arc-octant-rational-clock-farey-density"></a>

**有理八分球制备能把钟调得任意近，若要求精确命中，按分母统计又有多少？** `MODEL` 把 $H=-\cos\ell\in(0,1)$ 作为钟的读数。对每个整数 $Q$，在所有既约分数 $H=h/q,\ 0<h<q\le Q$ 中等权计数。若有一个有理单位中转点在无停等恒速实验中给出该值，就记作命中。

`ARGUED` 命中的有理读数在 $(0,1)$ 中稠密。取中线参数 $t\in\mathbb Q,\ 0<t<1/\sqrt2$，令 $x=y=2t/(1+2t^2)$、$z=(1-2t^2)/(1+2t^2)$。单位球方程成立，两段弧等长，$H=1-2x^2=z^2$。当实参数沿该区间增加，$z^2$ 连续地从一降至零，有理参数即可任意逼近每个目标。

在上述分母计数下，命中比例却趋于零。[钟的素数赋值约束](#mirror-arc-octant-clock-inert-height)要求 $q$ 中每个 $p\equiv3\pmod4$ 的指数为偶数。对有限多个这样的素数，符合条件的整数分母有自然密度 $\prod_p p/(p+1)$。单个因子来自几何级数 $\sum_{j\ge0}(1-1/p)p^{-2j}$。先截断指数再用中国剩余定理，最后令截断趋于无穷，就得到有限乘积。该同余类素数的倒数和发散：当 $\sigma\downarrow1$，两个欧拉乘积的对数差为 $\log\zeta(\sigma)-\log L(\sigma,\chi_4)=2\sum_{p\equiv3(4)}p^{-\sigma}+O(1)$，其中 $\chi_4$ 为模四的非主特征，$L(1,\chi_4)=\pi/4$。故乘积可任意小，可命中的整数分母至多有 $o(Q)$ 个。每个这样的分母贡献至多 $Q$ 个分数，而所有候选共有 $\sum_{2\le q\le Q}\varphi(q)\sim3Q^2/\pi^2$ 个，所求比例因而趋零。这个结论同时给出两种实验预期：允许读数容差时每个开窗口都能命中，按上述规则随机指定大分母的精确有理目标时命中比例消失。

## 有理钟的分母与零点留数

<a id="mirror-arc-octant-forbidden-clock-approximation"></a>

**分母受限时，无从精确达到的三分之一钟读数可以逼近到哪里？** `MODEL` 在[有理八分球实验](#mirror-arc-octant-clock-inert-height)中以 $H=-\cos\ell$ 为比较量，$d$ 为有理单位中转点的最小公分母。对任意中转点 $w=(i,j,k)/d$，两段角长记为 $a,b$。

`ARGUED` 任意有理制备都满足 $|H-1/3|\ge1/(12d^2)$。把 $1/3$ 代入 $F(h)=h^2+2xyh-z^2$，得到非零整数 $(d^2+6ij-9k^2)$ 除以 $9d^2$；因为正根无法等于 $1/3$，且另一根非正。分解 $F(1/3)=(1/3-H)(1/3+H+2xy)$，由 $H+2xy=\cos(a-b)\le1$ 即得该界。

限定到中线 $i=j$ 时，存在更强且可达到的渐近结论。在所有 $d\to\infty$ 且 $H\to1/3$ 的有理中线制备中，$d|H-1/3|$ 的最小下极限为 $4/(3\sqrt3)$。事实上 $d^2=2i^2+k^2$、$H=k^2/d^2$，故

$$
d\,|H-1/3|=\frac{2|k-i|(k+i)}{3d}.
$$

沿逼近序列，$k/d$ 和 $i/d$ 都趋于 $1/\sqrt3$，而 $|k-i|$ 是正整数。要从两侧达到下界，固定 $\sigma=i-k=\pm1$，置 $u=2i+k$。从 $(u,d,\sigma)=(1,1,-1)$ 或 $(5,3,1)$ 出发，迭代 $(u,d)\mapsto(7u+12d,4u+7d)$。变换保持 $u^2-3d^2=-2$ 和 $u+\sigma\equiv0\pmod3$。取 $i=(u+\sigma)/3,\ k=i-\sigma$ 即得最小公分母确为 $d$ 的中转点，因为两个分子相差一。第一列从边界起步后给出 $(i,k,d)=(6,7,11)$，其钟读数在目标之上；第二列从 $(2,1,3)$ 起步，钟读数在目标之下。两列均有 $d\to\infty$ 且精确达到所述下极限。

<a id="mirror-arc-octant-boundary-clock-denominators"></a>

**在八分球的边界上选择中转点，精确的钟分母能筛出哪些素数？** `MODEL` 只允许有理单位中转点。固定 $x=0$，取 $w=(0,y,z)$ 且 $y,z>0$。两段最短弧从 $e_1$ 经 $w$ 到 $e_2$，无停等且角速度恒定。第一段长 $\pi/2$，第二段长 $\arccos y$，所以时钟 $H=-\cos\ell=z$。固定分母 $q>1$，对不同的既约分数 $H=h/q$ 各计一次。

`ARGUED` 有理边界可达到的读数个数为

$$
M(q)=
\begin{cases}
2^{\omega(q)},& q\text{ 的所有素因子均为 }1\bmod4,\\
0,&\text{其余情形},
\end{cases}
$$

其中 $\omega(q)$ 为不同素因子的个数。事实上 $y=\sqrt{q^2-h^2}/q$ 为有理数恰当根号内为整数平方 $k^2$。此时 $h,k,q$ 是原始勾股三元组，$q$ 必为奇数，所有整除 $q$ 的 $3\bmod4$ 素数都会同时整除 $h,k$。反过来，若 $q=\prod p^{a_p}$ 的各素因子都在高斯整数中分解为 $p=\pi_p\bar\pi_p$，则 $h+ik$ 对每个 $p$ 必从 $\pi_p^{2a_p}$ 或 $\bar\pi_p^{2a_p}$ 中选一个。把两种都放入会使 $p$ 整除两个坐标。任取这些因子的乘积后，恰有一个单位倍落在开第一象限；其实部、虚部均非零，否则该数和共轭数会共有素因子。高斯整数的唯一分解给出全部 $2^{\omega(q)}$ 个有序正数组合，而固定实部 $h$ 已唯一确定正的 $k$。例如分母 $65$ 给出分子 $16,33,56,63$。

当有理单位中转点可取遍整个闭八分球时，恰好 $1\bmod4$ 的素数能作为某个有理读数 $0<H<1$ 的既约分母：上式给出这些素数的边界见证；[素数赋值约束](#mirror-arc-octant-clock-inert-height)排除 $3\bmod4$ 的单次幂。还需排除 $2$。有理单位点的最小公分母 $d$ 为奇数，因为三个平方之和若模四为零则三个分子全偶。若中转点为 $(i,j,k)/d$ 且 $H$ 有理，则 $d^2 H=\sqrt{(ij)^2+(kd)^2}-ij$ 是整数，所以钟的既约分母也为奇数。

<a id="mirror-arc-octant-boundary-clock-zero-poles"></a>

**只清点边界上的有理钟读数，怎样从计数误差中看见黎曼零点？** `MODEL` 设 $C(X)=\sum_{1<q\le X}M(q)$ 为[正边界读数](#mirror-arc-octant-boundary-clock-denominators)的个数，每个既约读数计一次。制备与计数只使用有理中转点和分母上限。取 $M(1)=1$ 作为欧拉乘积的常数项，定义 $F(s)=\sum_{q\ge1}M(q)q^{-s}$。

`ARGUED` 对 $\Re s>1$，只有 $p\equiv1\pmod4$ 的素数有非平凡局部因子 $(1+p^{-s})/(1-p^{-s})$。令 $\chi_4$ 为模四的非主特征，逐个素数比较即得

$$
F(s)=\frac{\zeta(s)L(s,\chi_4)}{(1+2^{-s})\zeta(2s)}.
$$

线性基准为 $C(X)=X/\pi+O(\sqrt X\log(2X))$。每一对 $m>n>0$、互素且奇偶不同、$m^2+n^2\le X$ 的整数给出两个读数。暂时去掉互素条件，八分圆盘内两种奇偶格的合计点数为 $\pi X/16+O(\sqrt X+1)$，因为每个模二格类的密度为 $1/4$，只有边界附近的方格会造成计数误差。再对奇公因子作莫比乌斯反演并乘二，主系数为 $(\pi/8)\prod_{p>2}(1-p^{-2})=1/\pi$；误差由 $\sum_{d\le\sqrt X}(\sqrt X/d+1)$ 及主项级数的尾部控制。作为有限核对，$C(1000)=316$、$C(10000)=3186$。这里使用的有序原始勾股读数生成函数也可从包含所有整数倍的计数中去掉尺度因子得到。[Nowak 与 Recknagel，式（3）](https://www.math.okayama-u.ac.jp/mjou/mjou1-46/mjou_pdf/mjou_31/mjou_31_213.pdf)

若 $\rho$ 是非平凡黎曼零点，书库的经典 RH 给出 $\Re(\rho/2)=1/4$，并保证 $\zeta(\rho/2)\ne0$。模四特征的临界线定理给出 $L(\rho/2,\chi_4)\ne0$。又有 $|2^{-\rho/2}|<1$，所以 $F$ 的亚纯延拓在 $\rho/2$ 处有极点，阶数恰等于 $\rho$ 的重数。[经典 RH 冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [狄利克雷零点实部的冻结声明](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

由此 $E(X)=C(X)-X/\pi$ 不可能是 $o(X^{1/4})$。事实上，对 $\Re s>1$，分部求和给出 $(F(s)-1)/s-1/[\pi(s-1)]=\int_1^\infty E(x)x^{-s-1}\,dx$。若有上述小量界，积分将全纯延拓到 $\Re s>1/4$。沿 $s=\rho/2+\delta$、实数 $\delta\downarrow0$，将积分乘以 $\delta$ 后必趋零：任给 $\epsilon>0$，固定截点以后的尾部绝对值至多为 $\epsilon\delta\int_1^\infty x^{-1-\delta}\,dx=\epsilon$，前面有限区间的贡献趋零。这与左侧的非零极点矛盾。这里约束的是大分母计数偏离直线的幅度，单条路径的固有时仍需用选定的时空度规另行测量。

<a id="mirror-arc-octant-two-sided-first-zero-bound"></a>

**第一个黎曼零点对能把边界钟计数推到直线的两侧各多远？** `ARGUED` 在[边界计数误差](#mirror-arc-octant-boundary-clock-zero-poles)的归一化下，取 $\alpha=1/4$、第一正零点 $\rho_1$、$s_0=\rho_1/2$。记 $G(s)=(F(s)-1)/s-1/[\pi(s-1)]$。它在 $s_0$ 的留数为

$$
R=\frac{\zeta(s_0)L(s_0,\chi_4)}
 {2s_0(1+2^{-s_0})\zeta'(\rho_1)} .
$$

160 位球运算给出 $0.12418987072<|R|<0.12418987074$。复算时用 FLINT 的第一条正零点包围区间，在该区间展开 $\zeta(\rho_1+t)$，一次项的实部在 $(0.78329,0.78330)$，从而证实该零点为简单零点。取 $L(s,\chi_4)=4^{-s}[\zeta(s,1/4)-\zeta(s,3/4)]$，其中右侧两项为 Hurwitz zeta 函数。代入留数得到其实部在 $(0.09354240,0.09354242)$，虚部在 $(-0.08168809,-0.08168806)$。第一零点的共轭位置有共轭留数。

设 $E(x)=C(x)-x/\pi$。则 $\limsup E(x)/x^\alpha\ge |R|$ 且 $\liminf E(x)/x^\alpha\le-|R|$。为证第一式，若上极限小于 $|R|$，可取 $0<c<|R|$ 高于该上极限。函数 $cx^\alpha-E(x)$ 最终非负。只在一段有界区间修改它以使处处非负，给其 Mellin 变换增加整函数。所得变换在 $\Re s>1$ 等于 $c/(s-\alpha)-G(s)$ 加整函数。对所有实 $s>\alpha$ 它都能解析延拓，其中 $s=1$ 的主项已抵消。由非负 Mellin 积分的 Landau 引理，收敛横坐标若有限就是实奇点，故该积分对每个实 $\sigma>\alpha$ 都收敛。非负性给出 $|M(\sigma+i\Im s_0)|\le M(\sigma)$。乘以 $\sigma-\alpha$ 再令 $\sigma\downarrow\alpha$，左侧趋于 $|R|$，而右侧趋于 $c$，因为 $G$ 在实点 $\alpha$ 正则。矛盾。改用 $cx^\alpha+E(x)$ 即得下极限界。两条界都针对任意大的分母截点，没有指定哪一个有限截点会产生峰值。

<a id="mirror-arc-octant-window-zero-budget"></a>

**观察者若在一段有限的尺度范围内平均，有理钟计数的哪些零点频率仍会留下？** `MODEL` 在[边界钟计数](#mirror-arc-octant-boundary-clock-zero-poles)中，以 $u$ 表示对数分母截点的偏移量。任取支撑在 $[-A,A]$ 的概率测度 $\mu$，令 $C_\mu(X)=\int C(Xe^u)\,d\mu(u)$，并约定 $C(x)=0$ 当 $x<1$。原始目录 $C$ 按最小分母收录读数。观察者再对多个截点的计数作加权平均；例如 $\mu$ 集中在 $\log 2$ 时，处理后在 $X=5/2$ 就能读到原始目录在 $X=5$ 出现的第一跳。

`ARGUED` 令 $K(s)=\int e^{su}\,d\mu(u)$。变量替换表明，$\int_1^\infty C_\mu(X)X^{-s-1}dX$ 与 $K(s)(F(s)-1)/s$ 相差一个整函数：两个积分下端之间只涉及 $[e^{-A},e^A]$ 内的有界计数。线性项变为 $K(1)X/\pi$。某个 $\rho/2$ 的极点若要完全消失，$K$ 在该点的零阶至少要达到黎曼零点 $\rho$ 的重数。

$K(0)=1$，且 $|K(s)|\le e^{A|\Re s|}$。若 $n_K(R)$ 计入圆盘内的所有零点重数，在半径 $eR$ 使用 Jensen 公式，可得 $n_K(R)\le 2eAR/\pi$，因为 $\log(eR/R)=1$ 且圆周上 $|\cos\theta|$ 的均值为 $2/\pi$。记 $N(T)$ 为正纵坐标不超过 $T$ 的非平凡黎曼零点数，计解析重数。它们及共轭点的半零点都落在 $R=(T+1)/2$ 内。若全部消去，必有

$$
A\ge \frac{2\pi N(T)}{e(T+1)}.
$$

由黎曼–冯·曼戈尔特计数公式，右侧渐近于 $(\log T)/e$。因此任一固定窗仍留下无穷多个极点，在该窗的线性基准处，计数误差同样不可能是 $o(X^{1/4})$。

给定有限高度时可以显式消去选定的频率。对每个正纵坐标 $\gamma$ 取 $a=\pi/\gamma$，在 $u=+a,-a$ 分别赋予与 $e^{-a/4}, e^{a/4}$ 成正比的概率。该窗的变换是 $\cosh((s-1/4)a)/\cosh(a/4)$，在 $s=1/4\pm i\gamma/2$ 都有一个简单零点。按重数卷积这些双点窗即得正权方案，半宽为 $\sum_{0<\gamma\le T}\pi/\gamma$，用分部求和知其渐近于 $(\log T)^2/4$。这项有限窗设计需要外部选定的零点目录；原始边界钟计数只需有理路径。

<a id="mirror-arc-octant-optimal-one-frequency-window"></a>

**只要求消去一个给定的零点频率时，正权记忆窗必须跨越几拍相位？** `MODEL` 取[对数分母截点窗](#mirror-arc-octant-window-zero-budget)的正概率测度 $\mu$，支撑位于 $[-A,A]$，变换为 $K(s)=\int e^{su}d\mu(u)$。给定 $\gamma>0$，置 $\alpha=1/4$、$\tau=\gamma/2$。要消去位于 $\alpha+i\tau$ 的 $m$ 阶极点，需令 $K$ 在该点至少有 $m$ 阶零点。

`ARGUED` 最小半宽恰为 $A=m\pi/\gamma$。此时以原点为中心的最优概率测度唯一。在 $m+1$ 个等距节点 $u_k=-A+k\pi/\tau$（$0\le k\le m$）处，其质量与 $\binom{m}{k}e^{-\alpha u_k}$ 成正比。

把正测度乘以 $e^{\alpha u}$ 得 $\nu$。零点条件等价于 $\int P(u)e^{i\tau u}d\nu(u)=0$ 对每个次数小于 $m$ 的多项式 $P$ 成立。若区间长 $2A<m\pi/\tau$，可平移余弦的相位，使 $\cos(\tau u+\theta)$ 在开区间中至多有 $m-1$ 个零点，且两端均非零。取这些内部零点为实多项式 $P$ 的全部单根，选整体符号使 $P(u)\cos(\tau u+\theta)\ge0$。其积分应为零，故 $\nu$ 只能支撑在这些零点处。但任取至多 $m-1$ 个节点，逐点插值的多项式次数仍小于 $m$，复矩条件迫使每个质量都为零，与正总质量矛盾。

在等号宽度，选择余弦使两端都是零点。此时恰有 $m-1$ 个内部零点，同一测试把质量限制在全部 $m+1$ 个节点上。原复矩条件化为 $\sum_k(-1)^k\nu(\{u_k\})u_k^j=0$，$0\le j<m$。其 Vandermonde 矩阵秩为 $m$，而 $m$ 阶有限差分消去每个次数小于 $m$ 的多项式，故解恰为二项式权重的倍数。还原指数权并归一化即得所述概率，且其变换在目标处恰好具有所需的 $m$ 阶零点。

## 从端点钟读数重建观察设置

<a id="mirror-arc-octant-two-endpoint-clocks"></a>

**同一中转点换一个终点再计时，能恢复整个八分球吗？** `MODEL` 固定 §30.7 的三个有标签的正交轴端点。按[两段短弧恒速实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-recover-two-leg-lengths)重复制备同一中转点 $w=(x,y,z)$，两次都从 $e_1$ 出发，分别在 $e_2,e_3$ 收表。两段都以同一已知角速度 $\omega>0$ 行进，途中不停等。记两只表超出直达角长的读数为 $p=\omega T_{12}-\pi/2$、$q=\omega T_{13}-\pi/2$。例如 $(2,2,1)/3$ 与 $(22,142,31)/147$ 均给出 $\sin p=1/9$。第二次测量给前者 $\sin q=(2\sqrt{10}-2)/9<1/2$，给后者 $\sin q>9/10$。直接代入 $\sin q=\sqrt{y^2+x^2z^2}-xz$ 即可核对，第二个界只需用 $y-xz>9/10$。

`ARGUED` 精确读数的取值域是整个闭三角形 $p,q\ge0,\ p+q\le\pi/2$，其中每一点恰对应一个有序中转点。令 $t=\arccos x$。由两次角长和可知 $y=\sin(t-p),\ z=\sin(t-q)$。当 $t>0$ 时，把 $(y,z)$ 除以 $\sin t$，得到第一象限单位圆上的一点

$$
(\cos p-u\sin p,\ \cos q-u\sin q),\qquad u=\cot t.
$$

三角不等式给出 $p,q\ge0$，两段角长都至多为 $\pi/2$，所以 $p,q\le\pi/2$。上式两个坐标非负且至多为 $\cos p,\cos q$，故 $\cos^2p+\cos^2q\ge1$，即 $p+q\le\pi/2$。反之若 $(p,q)\ne(0,0)$ 在这个三角形内，从 $u=0$ 开始增加 $u$，到第一个坐标碰到零为止（任一坐标先碰零即停）。初始点到原点的距离至少为一，终点的另一坐标至多为一，这段直线上的距离严格递减；若初始点已有零坐标，交点就是初始点。因此单位圆上恰有一个交点。由 $u$ 得 $t$，再还原 $(\cos t,\sin(t-p),\sin(t-q))$。原点读数组合另行给出 $w=e_1$，因为 $t>0$ 会使上述两个圆坐标同时为一。这个反演靠在同一固定坐标架中另选一个实验终点，读出的几何量是路线角长。

<a id="mirror-arc-octant-self-calibrating-clock-triad"></a>

**若连角速度都要用实验确定，几次计时才够？** `MODEL` 仍在[固定八分球](#mirror-arc-octant-two-endpoint-clocks)中重复制备同一中转点。现在只知每条短弧采用同一个恒定角速度 $\omega>0$，计时从出发开始，到达即停止，没有额外等待。给定两项正用时 $T_{12},T_{13}$，全部相容速度恰为

$$
\max\!\left\{\frac{\pi}{2T_{12}},\frac{\pi}{2T_{13}}\right\}
\ \le\ \omega\ \le\ \frac{3\pi}{2(T_{12}+T_{13})}.
$$

这是将 $p=\omega T_{12}-\pi/2,\ q=\omega T_{13}-\pi/2$ 代入读数三角形的结果。较大用时最多是较小用时的两倍。恰等于两倍时速度唯一，严格小于两倍时区间有正长度。例如两次都读到 $T$，区间两端的制备分别是 $e_1$ 和 $(0,1,1)/\sqrt2$。

`ARGUED` 增测第三对端点的总用时 $T_{23}$。对 $\{i,j,k\}=\{1,2,3\}$，令 $u_i=(T_{ij}+T_{ik}-T_{jk})/2$。这三项是从各轴端点到同一中转点的单段用时。三张表可由该模型实现，当且仅当 $u_i$ 都非负、至少一项为正，且最大项不超过另外两项之和。此时角速度与有序中转点都唯一。

事实上，取 $M=\max_i u_i>0$，寻找 $0<\omega\le\pi/(2M)$ 使 $\sum_i\cos^2(\omega u_i)=1$。左端从 $3$ 严格下降，因为至少一项在允许区间内部严格下降。在右端，最大用时贡献零。设另两项为 $u_j,u_k$，其余弦平方和至多为一，等价于 $\pi(u_j+u_k)/(2M)\ge\pi/2$。这恰是所述三角不等式，等号允许根落在右端。求出根后，$w_i=\cos(\omega u_i)$ 给出非负单位向量，沿其短弧重走所得用时逐项相符。例如 $(u_1,u_2,u_3)=(0,a,a)$、$a>0$ 时，根是 $\pi/(2a)$，重建点正是 $e_1$。这里用三次独立行进共同标定一只钟，所得时间仍依赖恒速与无等待的制备约定。

<a id="mirror-arc-octant-best-clock-pair"></a>

**三条绕行都能计时，若只精测两条，哪两条最能分开邻近的中转点？** `MODEL` 在[两次恒速计时](#mirror-arc-octant-two-endpoint-clocks)中，取球面内部的 $w=(w_1,w_2,w_3)$，令 $a_i=\arccos w_i$。以单位球面的面积为输入单位，以两项读出角长的欧氏面积为输出单位。共同起点为 $e_i$ 时，用映射 $w\mapsto(a_i+a_j,a_i+a_k)$ 的局部面积放大率 $J_i$ 比较三种读法。三条角长同单位、分辨率一致。若初次扫描能排出用时次序，就可以挑出两条作精测。

`ARGUED` 选坐标 $w_i$ 最小的轴为共同起点，也就是保留两条最长路线。这样得到最大的 $J_i$。在整个开八分球上，这一选择都满足 $J_i\ge\sqrt3/2$。全局最小值恰在 $w=(1,1,1)/\sqrt3$ 处达到。

令 $s_i=\sqrt{1-w_i^2}$、$r_i=w_i s_i$、$S=s_1s_2s_3$。单位球面上的梯度 $g_i=\nabla a_i=-(e_i-w_i w)/s_i$ 长度为一。按循环次序，$w\cdot(g_j\times g_k)=w_i/(s_j s_k)=r_i/S$。两项读数的梯度分别为 $g_i+g_j,g_i+g_k$。展开叉积并取绝对值得

$$
J_i=\frac{r_j+r_k-r_i}{S}.
$$

分子为正，因为 $r_j>w_jw_i,\ r_k>w_kw_i$，而 $w_j+w_k\ge s_i$。又有 $r_i^2-r_j^2=(w_i^2-w_j^2)w_k^2$，所以减去最小的 $r_i$ 两次，即可使 $(\sum_\ell r_\ell-2r_i)/S$ 最大。

为求统一下界，按循环次序看三个切平面单位向量 $g_i$。相邻两向量点积为 $-w_jw_k/(s_js_k)<0$，叉积为正，所以三个有向间隔都介于 $\pi/2$ 与 $\pi$，其和为 $2\pi$。三个补角均为锐角，其和为 $\pi$，正弦分别是 $r_i/S$。最大补角至少为 $\pi/3$，故最大的正弦至少为 $\sqrt3/2$。最优 $J_i$ 将最大正弦与中间正弦相加，再减最小正弦，故满足所给下界。等号迫使三个补角都为 $\pi/3$，于是三个坐标相等。这里衡量的是给定制备附近两项读数共同分辨一个小面积的能力。

<a id="mirror-arc-octant-clock-handedness"></a>

**不知道从哪一拍开始计时，门的轮换方向能否留下一个镜像读数？** `MODEL` 固定八分球中转点 $w=(x,y,z)$，用 §38.18 的[双侧门 $30030$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-cyclic-spin-clock)单独轮换仪器的端点设置。其作用 $v\mapsto b v\bar b$，$b=(1+i+j+k)/2$，将有向轴 $i,j,k$ 依次送往 $j,k,i$。从端点对 $(i,j)$ 开始就会依次收取 $T_{12},T_{23},T_{31}$。每条路线都重复制备原先的中转点。设各次用同一速度 $\omega>0$、共同延迟 $\lambda$，即 $T_{ij}=\lambda+(a_i+a_j)/\omega$，$a_i=\arccos w_i$。现在擦去起拍编号，保留扫描的正向顺序。用同一门同时转动中转点与仪器时，两两角长保持原值，那是另一种制备。

`ARGUED` 对按正向相邻的三次读数 $A,B,C$，记录 $(A-B)(B-C)(C-A)$ 的符号。该符号恰为 $(x-y)(y-z)(z-x)$ 的符号。因为在上述标准起拍，三项差依次为 $(a_1-a_3)/\omega,(a_2-a_1)/\omega,(a_3-a_2)/\omega$，反余弦在八分球上严格递减。循环重选起拍、共同附加延迟和统一的正速率标定均保持符号。任意交换两根轴都使它反号。所以坐标互异时可以判别镜像；有两坐标相等时，两种镜像的循环读数集合重合。若连扫描方向也擦去，三个读数的循环排列和倒序排列一起给出全部排列，纯计时便失去这一手性信息。

给定一处制备与它交换两轴所得的候选，且两者在同一标定下测量，令 $\delta=\min_{i<j}|a_i-a_j|/\omega$。两种循环记录集合在逐拍最大误差范数下的距离恰为 $\delta$。事实上，一个集合由时长三元组的偶排列组成，另一个由奇排列组成。任意跨集合比较相差一次对换，其最大分量差就是被换两项的间隔。交换最近两项取到最小值。因此每拍读数的绝对误差至多为 $\epsilon$ 时，所有试次都能保证判别的条件是 $2\epsilon<\delta$；等号时最近两记录的中点可由两边同时报出。

<a id="mirror-arc-octant-unknown-common-offset"></a>

**计时仪每次还有相同的启动延迟，一次直达对照够吗？** `MODEL` 在[三次端点计时](#mirror-arc-octant-self-calibrating-clock-triad)中设 $a_i=\arccos w_i$。三张表报出 $T_{ij}=\lambda+(a_i+a_j)/\omega$，其中速度 $\omega>0$ 与每次共同的附加延迟 $\lambda\ge0$ 都未知。只读这三张表时，即使已知中转点是 $(1,1,1)/\sqrt3$，三次相同的正读数仍允许连续多组速度和延迟。沿两轴间的直达短弧再测一次，得到 $T_0=\lambda+\pi/(2\omega)$。

`ARGUED` 记 $d_{ij}=T_{ij}-T_0$，再取 $v_i=(d_{ij}+d_{ik}-d_{jk})/2$。由球面三角不等式，相容数据必须满足 $d_{ij}\ge0$，且三者至少一项为正。给定这种差值，总能唯一解出几何制备和速度。原始读数可由非负延迟实现的剩余条件恰为 $T_0\ge\pi/(2\omega)$，此时 $\lambda=T_0-\pi/(2\omega)$。

为算出速度，令 $M=\max_i|v_i|$，在 $0<s\le\pi/(4M)$ 上求解

$$
\sum_i\sin(2s v_i)=1 .
$$

因为 $v_i=(a_i-\pi/4)/\omega$，该式就是 $\sum_i\cos^2(\pi/4+s v_i)=1$。若所有差值为零，将要求三个角均等于 $\pi/4$，它们的余弦平方和为 $3/2$。若各 $v_i\ge0$ 且有正项，左端从零严格增加，右端点至少为一。若有负项，由 $v_i+v_j=d_{ij}\ge0$ 可写成 $(-a,b,c)$，其中 $0<a\le b\le c=M$。当 $b=a$ 时只剩 $\sin(2sc)$，在右端恰到一。当 $b>a$ 时右端点的和严格大于一。在区间内部将导数除以 $2\cos(2sa)>0$，得到

$$
-a+b\frac{\cos(2sb)}{\cos(2sa)}+c\frac{\cos(2sc)}{\cos(2sa)} .
$$

两个比值都随 $s$ 递减，因为对 $h>a$ 有 $h\tan(2sh)>a\tan(2sa)$。函数因此至多从增加转为减少一次。从零出发、终值又严格大于一，它恰有一次取值为一。所得唯一根是 $\omega$。三个角 $\pi/4+\omega v_i$ 全在 $[0,\pi/2]$，取其余弦即复原带标签的中转点。这项校准要求直达对照与三次绕行承担同一份附加延迟。

<a id="mirror-arc-native-octahedron-clock-field"></a>

**十二条正交弧都报相同用时，可以排除怎样的局部钟场？** `MODEL` 取 §38.18 可寻址的六个带符号的轴端 $\pm e_i$。在相邻轴端之间沿短大圆匀角速行进。仪器每弧报告 $T=\lambda+\omega^{-1}\int L(v)\,d\ell$，其中 $\omega>0$ 已标定，$\lambda$ 是共同的仪器延迟，$L$ 是正的局部钟权重。先取 $L(v)=c+b\cdot v+v^{\mathsf T}Qv$，其中 $Q$ 实对称且迹为零。这样常数项没有重复计入二次项。若用这只钟计量物理固有时，还须独立指定度规及钟的耦合。

`ARGUED` 对每个 $i<j$ 走四条弧 $v=\sigma e_i\cos t+\tau e_j\sin t$，$0\le t\le\pi/2$，$\sigma,\tau\in\{-1,1\}$。积分给出

$$
\omega(T_{ij}^{\sigma\tau}-\lambda)=
\frac{\pi c}{2}+\sigma b_i+\tau b_j+
\frac{\pi}{4}(Q_{ii}+Q_{jj})+\sigma\tau Q_{ij}.
$$

在每一坐标面内对四种符号平均，记原用时的均值为 $M_{ij}$，再以 $\bar M$ 表示三个面均值的平均。用 $\sigma,\tau,\sigma\tau$ 分别加权再平均，乘以 $\omega$，就读出 $b_i,b_j,Q_{ij}$。漏掉的第 $k$ 轴给出 $Q_{kk}=4\omega(\bar M-M_{ij})/\pi$。最后 $\bar M=\lambda+\pi c/(2\omega)$。于是十二条弧精确读出线性项和整个无迹二次项。每个 $b_i$ 可由两个面分别测定，这三对值各自相等就是全部线性相容条件：满足它们时，以上反演逐项还原四种符号的原始数据。若所有弧等时，该截断模型中的 $L$ 必为常数。

加入一个三次项就改变这项判断。取 $L(v)=c+\epsilon v_1v_2v_3$，其中 $c>|\epsilon|/(3\sqrt3)$ 保证处处为正。十二条弧全部落在坐标面里，故对任何 $\epsilon$ 都给出同样的直达读数。从 $e_1$ 去 $e_2$，分别经 $w_\pm=(1,1,\pm1)/\sqrt3$ 绕行，两路角长相等。上路首弧的三次项为 $\cos t\,\sin^2t/2$，积分上端是 $\arccos(1/\sqrt3)$。第二弧给出相同积分，反射到底面下方使二者都变号。由此上路用时减去下路用时为 $4\sqrt6\,\epsilon/(27\omega)$。这对绕行给出了十二条基准弧以外可单独检验的读数。

## 八分体与正交切割的钟场

<a id="mirror-arc-octahedron-cubic-clock-kernel"></a>

**把局部钟场放宽到三次，十二条原生正交弧会漏掉哪些变化？** `MODEL` 在[十二弧积分实验](#mirror-arc-native-octahedron-clock-field)中，允许 $L$ 是球面上次数至多为三的实多项式，角速度已知。利用 $\sum_i x_i^2=1$，其奇部可唯一写成齐次三次式

$$
\sum_i A_i x_i^3+\sum_{i\ne j}B_{ij}x_i x_j^2 + Cx_1x_2x_3 .
$$

齐次式在整个单位球面上的值决定其在每一条射线上的值。对 $ij$ 面的四种符号作奇分量平均，只读到 $(2A_i+B_{ij})/3$ 与 $(2A_j+B_{ji})/3$，以角积分为单位。这来自 $\int_0^{\pi/2}\cos^3t\,dt=2/3$ 和 $\int_0^{\pi/2}\cos t\sin^2t\,dt=1/3$。三对面给出六个独立读数。因此不可见奇部恰由以下四个函数张成：

$$
f_i(x)=3x_i^3-2x_i\quad(1\le i\le3),\qquad g(x)=x_1x_2x_3 .
$$

`ARGUED` 取从 $e_1$ 经 $(1,1,1)/\sqrt3$ 到 $e_2$ 的路线，并对整条路线施加坐标符号 $(h_1,h_2,h_3)$。基准路线上 $(f_1,f_2,f_3,g)$ 的四个积分依次为 $(U,U,V,W)$，其中

$$
U=-1/\sqrt2+4/(3\sqrt6),\qquad
V=-\sqrt2+4/(3\sqrt6),\qquad W=2\sqrt6/27 .
$$

首弧坐标为 $(\cos t,\sin t/\sqrt2,\sin t/\sqrt2)$，$0\le t\le a=\arccos(1/\sqrt3)$，另段交换头两个坐标即可积分。改符号后四列分别乘以 $h_1,h_2,h_3,h_1h_2h_3$。若延迟已知，只需四种乘积为正的符号组合。它们给出三个符号列和常数列，四列两两正交，且上列四个积分均非零。

若延迟未知，十二条等长基准弧还允许 $c$ 增加 $d$，同时 $\lambda$ 减少 $\pi d/(2\omega)$。每条新路线长 $2a$，这项自由在新读数中留下共同项 $(2a-\pi/2)d/\omega\ne0$（当 $d\ne0$）。加测符号 $(-1,-1,-1)$。以前四种符号按 $(+++),(+--),(-+-),(--+)$ 排列，再添第五行，五列 $(1,h_1,h_2,h_3,h_1h_2h_3)$ 的行列式绝对值为 $32$，可同时求出延迟和整个钟场。两种方案的额外标量读数分别为四和五，都是固定路线设计的最小数目：十二弧数据的核维数正是四或五，每次积分至多减少一个维度。在严格正的常数场及正延迟附近可作小扰动，正性同样允许这一维数下界。

<a id="mirror-arc-klein-clock-order-crossings"></a>

**把计时标架沿一条反向缝合的闭路接起来，会有几对读数不得不相遇？** `MODEL` 取[§30.8 的克莱因缝合](https://github.com/the-omega-institute/trureturing-books/blob/a5fbaa9e7fbd7b4efe87347e1d5a3c6f9ade29f1/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)作标架实验。沿展开的单程参数 $0\le t\le1$ 连续制备八分球单位点 $w(t)$。在缝合处指定轴标签的置换 $\sigma$，要求 $w(1)=\sigma w(0)$，且起点三坐标互异。每个位置按[门的循环方向](#mirror-arc-octant-clock-handedness)保留三对端点的用时。该处三次行进共享正速率与附加延迟，它们可以随位置变化。这里把轴标签置换指定为实验的缝合条件。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/a5fbaa9e7fbd7b4efe87347e1d5a3c6f9ade29f1/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 中从原胞读出整个欧氏拼砖还需另给展开映射。

`ARGUED` 将开头和末尾的坐标按大小排序。两端相对次序颠倒的每一对标签，都必须在途中给出一次等坐标事件。取两条共有第三轴的路线计时，这两坐标相等恰好使两表相等。若一次三重相等按三对计，则所有容许制备中最少的成对相遇数，恰是两端的逆序对数。下界来自连续函数 $w_i(t)-w_j(t)$ 的介值性质。上界可由一条短弧的参数化直接实现：将 $(1-t)w(0)+t\,\sigma w(0)$ 归一化。公共正分母保持每对之差的符号，分子是仿射函数，因此次序颠倒的每对恰相遇一次，其余各对始终分开。

例如取 $w(0)=(2,3,6)/7$，缝合时交换第一、第三轴。归一化插值依次在 $t=1/4,1/2,3/4$ 产生三组不同的两表相等。交换排序中相邻的两轴只强制一次。绕过反向接缝时，起拍未知仍可用三差乘积的变号检出端点排序的奇置换。如果沿途成对相遇的次数有限，且每一对都在相遇时穿过对方，则成对计数为奇数。若读数能在一段区间内重合，端点符号仍有意义。对换两次可使端点排序恢复；中间是否曾经相遇，仍由沿途记录判断。

<a id="mirror-arc-all-orthogonal-clock-triads"></a>

**若一次与两次正交等预算，局部时钟还能有多大的差异？** `MODEL` 在单位球面上指定连续正钟权 $L$。有向轴端 $x\perp y$ 间的短大圆弧给出 $I(x,y)=\int_x^y L\,d\ell$。先注意端点的选择。对南北两极间的所有经线，取 $L(v)=1+\eta v_1v_3$，$0<|\eta|<2$。第 $\phi$ 条经线的扰动积分为 $\eta\cos\phi\int_0^\pi\sin t\cos t\,dt=0$。每条弧都报 $\pi$，但在 $t=\pi/4$ 的局部钟权为 $1+\eta\cos\phi/2$，随路径方位而变。

现在允许任意有符号正交三轴 $x,y,z$。把直达一次的 $A=I(x,y)$ 与两次绕行的 $(B+C)/2$ 比较，其中 $B=I(y,z),C=I(z,x)$。前者走一段四分之一大圆，后者走两段。用直达角长作共同标尺，故将绕行的弧积分除以二。若要用走钟实现它，可另定义只在运动期间积累 $L\,dt$ 的钟。两路全程不停等，分别以恒定角速度 $v$ 与 $2v$ 行进，实验室用时相同，走钟分别累积 $A/v$ 与 $(B+C)/(2v)$。将两数同乘 $v$ 即得上述比较。问同一约定对所有轴和次序都成立时，允许怎样的场。

`ARGUED` 若每次比较严格相等，则 $L$ 必为常数。事实上，在任一正交三角形循环指定直达边，所得三条边的积分相等。再用三角形 $(-x,y,z)$，共用边 $yz$ 给出 $I(x,y)=I(y,-x)$。于是每条大圆的四个连续四分之一弧积分相等。任意移动起点后仍然成立，每一段积分都等于整圆积分的四分之一。沿同一圆以角度 $t$ 移动起点并求导，就得 $L(\gamma(t+\pi/2))=L(\gamma(t))$。任意两点都有一个共同正交的单位向量，故全球钟权相等。

若所有比较的绝对误差至多为 $\epsilon$，且 $L$ 关于球面距离的 Lipschitz 常数为 $K$，则 $\sup L-\inf L\le4\sqrt{8K\epsilon/3}$。每条边积分偏离三边均值至多 $2\epsilon/3$；在共用边的两个三角形间传递关系，相邻四分之一弧的积分差至多为 $b=8\epsilon/3$。同圆四个积分与其中任一项之差依次至多为 $0,b,2b,b$，故移动起点的积分 $F(t)$ 距整圆积分的四分之一至多为 $b$。导数 $F'(t)=L(\gamma(t+\pi/2))-L(\gamma(t))$ 为 $2K$-Lipschitz 函数。用半宽 $h$ 的中心差分得 $|F'(t)|\le b/h+Kh$；取 $h=\sqrt{b/K}$ 并经共同正交点比较两次，即得结论。$K$ 或 $\epsilon$ 为零时直接用常数场或上述严格等式。

平方根指数已不能提高。以一点 $p$ 为中心，取 $L=1+K\max(0,r-\operatorname{dist}(v,p))$，其中 $0<r<\pi/4$。振幅为 $Kr$。大圆与支撑球帽相交的角长至多为 $2r$，因为沿圆有 $p\cdot\gamma(t)=a\cos(t-t_0)$、$0\le a\le1$。每条弧的额外积分都在 $[0,2Kr^2]$ 内，故所有比较也只有至多 $2Kr^2$ 的误差。这给出可在全标架上检验的稳定性尺度。将钟权解释为某一区域的物理时间流速，还须规定真实时钟和度规。

<a id="mirror-arc-polar-clocks-eleven-readings"></a>

**只准沿连接一对南北极的经线计时，需要换几对极点才能判断局部钟是否均匀？** `MODEL` 在[极点固定的等预算实验](#mirror-arc-all-orthogonal-clock-triads)中，取二次钟场 $L(v)=c+b\cdot v+v^{\mathsf T}Qv$，$Q$ 对称且迹零。对每根单位极轴 $n$ 允许一项独立的仪器偏置。沿 $\gamma(t)=n\cos t+u\sin t$ 行进，$u\perp n$ 为单位向量，$0\le t\le\pi$。在已标定的角积分单位下，扣除偏置前的报告为

$$
T_n(u)=a_n+\pi c+2b\cdot u+\frac{\pi}{2}(n^{\mathsf T}Qn+u^{\mathsf T}Qu).
$$

这里 $\int_0^\pi\sin t\,dt=2$，两项平方积分均为 $\pi/2$，混合项积分为零。

`ARGUED` 即使绕每根极轴能看遍所有经线，一根或两根极轴仍可漏掉非均匀场。三根互不平行的极轴则足够。若某一极轴的读数与方位 $u$ 无关，比较 $u,-u$ 可知 $b$ 平行于 $n$，而 $Q$ 在 $n^\perp$ 上的限制为标量平方范数。两根不同极轴已迫使 $b=0$。两平面在公共直线上给出的标量相同，记为 $q$。齐次二次式 $v^{\mathsf T}Qv-q\|v\|^2$ 在这两个平面上为零，必为 $(n_1\cdot v)(n_2\cdot v)$ 的标量倍数：每个平面的线性方程分别整除它。该乘积确实会被这两组经线漏掉，加上足够大的常数可得到正场，去迹只改变常数项。第三个不同的线性因子若也整除余式，二次余式只能为零，故 $Q=0$。

在允许每根极轴各有未知偏置的固定设计中，只需 **十一条** 经线报告，就能判断全部八个各向异性分量，且次数最少。用三根坐标轴，在指定的切平面中依次取以下有理单位向量：

| 极轴 | 经线中点 $u$ | 从同组差值新增的分量 |
|---|---|---|
| $e_1$ | $\pm e_2,\ \pm e_3,\ (3e_2+4e_3)/5$ | $b_2,b_3,\ Q_{22}-Q_{33},\ Q_{23}$ |
| $e_2$ | $\pm e_1,\ e_3,\ (3e_1+4e_3)/5$ | $b_1,\ Q_{11}-Q_{33},\ Q_{13}$ |
| $e_3$ | $(3e_1+4e_2)/5,\ (3e_1-4e_2)/5$ | $Q_{12}$ |

正反中点的差给出线性项。减掉已知线性项后，两根坐标轴之间的差给出对角差，斜向中点所剩的交叉项系数非零。最后一组的两中点只翻转一项符号，已知的线性差扣除后就读出最后的交叉项。迹零补齐三个对角元。设总共有 $N$ 条报告，分在 $r$ 根不同极轴上；独立偏置消去后至多留下 $N-r$ 个线性约束。至少需要 $r=3$ 根轴，又要辨别 $3+5=8$ 个各向异性分量，故 $N\ge11$。正场条件允许在严格正常数场附近作小扰动，不能消掉下界中的自由度。

## 角向加权与首对零点的消去

<a id="mirror-arc-octant-angular-clock-hecke"></a>

**同一批有理边界钟，换个角向读法，哪些黎曼频率还能出现？** `MODEL` 在[既约分母为 $q$ 的边界目录](#mirror-arc-octant-boundary-clock-zero-poles)里，每个钟读数对应第一象限一个点 $(a,b)/q=(\cos\alpha,\sin\alpha)$，其中 $a,b>0$。交换两条直角边也计入目录。若给每项权重 $\cos(2\alpha)$，则交换 $a,b$ 就使它变号，每一层 $q>1$ 的总读数都为零。改取权重 $\cos(4k\alpha)$，$k\ge1$ 为整数，记该层之和为 $M_k(q)$，并置 $M_k(1)=1$。例如 $M_1(5)=-1054/625$，$M_1(13)=-478/28561$。

`ARGUED` 对高斯整环的主理想定义 $\psi((z))=(z/|z|)^{8k}$。改变生成元的单位倍数不影响此值。把相应的 Hecke 级数记为 $L_{\mathbb Q(i)}(s,\psi)$。则在 $\Re s>1$，

$$
\sum_{q\ge1}\frac{M_k(q)}{q^s}
=\frac{L_{\mathbb Q(i)}(s,\psi)}{(1+2^{-s})\zeta(2s)} .
$$

事实上，原始勾股方向由高斯平方 $z^2/|z|^2$ 给出，乘适当的高斯单位可把它放进第一象限。四倍角的余弦消去了该单位的影响。在 $p=\pi_p\bar\pi_p\equiv1\bmod4$ 的素数幂上，最简性要求该幂全选一侧。写 $h=\psi((\pi_p))$、$X=p^{-s}$，两方向合计的局部因子是

$$
1+\sum_{n\ge1}(h^n+\bar h^n)X^n
=\frac{1-X^2}{(1-hX)(1-\bar hX)}.
$$

对有多个分裂素因子的 $q$，独立选边，再把共轭项配对，恰给出全部有序边界点的余弦和。惰性素数的理想范数为 $p^2$，其因子由 $1-p^{-2s}$ 抵消。分歧素理想的生成元 $1+i$ 使 $\psi=1$，对应因子由 $(1-2^{-2s})/(1+2^{-s})$ 抵消。这里的角特征是文献记号 $\Xi_{2k}$。[Rudnick 与 Waxman，§4.1](https://arxiv.org/pdf/1705.07498)

书库的经典 RH 仍把候选点 $s_0=\rho/2$ 定在 $\Re s_0=1/4$。若 $\rho$ 有重数 $m$，角向分子在 $s_0$ 的零阶为 $h_0$（非零时取零），则极点阶数恰为 $\max(m-h_0,0)$，因为 $1+2^{-s_0}\ne0$。这个特定分子的零阶须由相应角特征的证据决定。它是方向加权后新增的检验条件。

<a id="mirror-arc-octant-angular-first-zero"></a>

**四倍角读数中，第一对黎曼零点真的留下了信号吗？** `ARGUED` 在[方向加权的边界钟](#mirror-arc-octant-angular-clock-hecke)中取 $k=1$，令 $s_0=\rho_1/2$，其中 $\rho_1$ 是第一枚正纵坐标非平凡零点。直接计算给出

$$
1.02233754279<|L_{\mathbb Q(i)}(s_0,\psi)|<1.02233754280 .
$$

所以分母的这个简单零点被该角向读数保留。若 $G_1(s)$ 表示累计四倍角读数的 Mellin 变换，其在 $s_0$ 的留数模介于 $0.06414186754$ 与 $0.06414186756$ 之间。负纵坐标处的留数为其共轭。

可按整层复算。令 $a_n=\tfrac14\sum_{x^2+y^2=n}\Re\bigl((x+iy)^8\bigr)$，并写 $\Theta(t)=\sum_{n\ge1}a_ne^{-\pi nt}$。高斯函数乘八次调和齐次多项式的傅里叶变换因子为 $i^{-8}=1$，对方格作泊松求和得 $\Theta(t)=t^{-9}\Theta(1/t)$。在 $t=1$ 切开 Mellin 积分，故 $\pi^{-(s+4)}\Gamma(s+4)L_{\mathbb Q(i)}(s,\psi)$ 等于

$$
\sum_{n\ge1}a_n\int_1^\infty e^{-\pi nt}\bigl(t^{s+3}+t^{4-s}\bigr)\,dt .
$$

在 $\Re s=1/4$，每项幂函数的模至多为 $t^4$。每个整数横坐标至多配两个纵坐标，故 $|a_n|\le2n^5$。由 $t^4\le e^{4(t-1)}$ 及从 $n=21$ 起相邻尾界之比小于 $1/10$，保留 $n\le20$ 的余项模小于 $(40/9)21^5e^{-21\pi}/(21\pi-4)<6.53\cdot10^{-24}$。

以 180 位球运算代入第一零点的包围区间。每个有限积分用 $(\pi n)^{-u}\Gamma(u,\pi n)$，其中 $u=s+4$ 或 $5-s$。先在实部和虚部分别加入上述尾误差，再乘回 $\pi^{s+4}/\Gamma(s+4)$，得到角向分子的实部在 $(0.29397865248,0.29397865250)$、虚部在 $(-0.97915810945,-0.97915810943)$。最后除以 $2s_0(1+2^{-s_0})\zeta'(\rho_1)$ 即得所述留数；第一零点的简单性见[总计数的导数核验](#mirror-arc-octant-two-sided-first-zero-bound)。这一非消去判断只用了所测角向分子在这一点的区间值。

<a id="mirror-arc-octant-positive-angular-first-null"></a>

**所有方向都至少保留百分之一的权重，还能使第一对零点从钟计数里消失吗？** `MODEL` 保留[原始有理边界点](#mirror-arc-octant-angular-clock-hecke)，只改变各方向进入计数的权重。写 $\theta=4\alpha$，取均值为一的实偶角权 $w(\theta)=1+\sum_{k=1}^d c_k\cos(k\theta)$。记 $R_{j,k}$ 为第 $k$ 个余弦读数在 $s_j=\rho_j/2$ 处的累计计数 Mellin 留数。$k=0$ 表示等权计数，$\rho_j$ 按正纵坐标排序。加权后的留数为 $R_{j,0}+\sum c_k R_{j,k}$。

`ARGUED` 第一对极点可被严格正角权精确消去，最低次数是 $d=3$。若 $d\le2$，第一零点的实部与虚部给出两个线性方程。记 $[u,v]=\Im(\bar u v)$，$[R_{1,1},R_{1,2}]$ 在 $(-0.004045,-0.004044)$ 内。解满足 $2.06396<c_1<2.06398$、$0.51834<c_2<0.51836$。在 $\theta=\pi$ 处权重为 $1-c_1+c_2<-0.5456$，违反非负性。这里的角权连续，如果只在实际有理制备处要求非负，邻近 $\pi$ 的有理勾股方向已能排除这个解。

对非零实四元数组 $v=(v_0,v_1,v_2,v_3)$，取均值为一的非负核

$$
K_v(\theta)=\frac{|\sum_{\ell=0}^3 v_\ell e^{i\ell\theta}|^2}{\sum_\ell v_\ell^2},\qquad
Z_j(v)=\frac{\sum_{\ell,m}v_\ell v_m R_{j,|\ell-m|}}{\sum_\ell v_\ell^2}.
$$

这里 $Z_j(v)$ 就是用该核观测得到的留数。取 $v_A=(1,0,0,1),\ v_B=(1,1,1,1),\ v_C=(2,1,1,2)$。在复平面以 $Z_1(v_A),Z_1(v_B),Z_1(v_C)$ 为三角形顶点，以 $b_A,b_B,b_C$ 为点 $-R_{1,0}/99$ 的精确重心坐标。三角形两边的有向行列式在 $(0.00067024,0.00067025)$ 内。三个坐标分别在 $(0.04080,0.04081)$、$(0.43616,0.43617)$、$(0.52303,0.52304)$ 内，故

$$
w(\theta)=\frac1{100}+\frac{99}{100}\sum_{\nu=A,B,C} b_\nu K_{v_\nu}(\theta)
$$

在每个方向至少为 $1/100$。其留数精确等于零，由重心定义可知；十进区间仅用于判定各坐标为正。实权同时消去了共轭极点。

把这组权原样用于第二对零点，剩余留数的模在 $(0.03261974487,0.03261974489)$ 内。这给出一次未参与选权的检验。上述区间可沿用[四倍角的格壳计算](#mirror-arc-octant-angular-first-zero)。对 $1\le k\le3$ 将调和多项式换为 $\Re((x+iy)^{8k})$，两项上不完全伽马函数的阶换为 $s+4k$ 和 $1-s+4k$。取 200 位球运算，截到 $N=30+8k$，置 $n=N+1$。完成态 Mellin 积分的尾部绝对值小于 $(40/9)n^{4k+1}e^{-\pi n}/(\pi n-4k)$，因为从第 $n$ 层起相邻界之比小于 $1/10$。$k=0$ 用等权计数的黎曼与模四狄利克雷分子。在两个包围区间计算 $\zeta'$ 都排除了零。原始制备全被保留，消去哪个频率取决于选定的角向权重。

读者可安装 `python3 -m pip install python-flint==0.8.0`，在书库根目录运行 `python3 books/omega-unification/replay/positive-angular-prime-clock.py`。程序对整数范数壳层求和，以显式几何尾界包住余项，分别在 160 位与 224 位精度下求解。二阶唯一候选在 $x=\cos\theta=-1$ 处约为 $-0.54561810645507$。三阶权在整个角域至少为 $1/100$，第一对的精确相消由重心恒等式给出，第二对的留数模约为 $0.032619744876232$。[复算源码](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/positive-angular-prime-clock.py)
