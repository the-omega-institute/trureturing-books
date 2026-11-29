# 附录 D Fourier 双基的支撑差集与秩界

[第 8 章 §8.1](ch08-flavor-hierarchy-and-ckm.md#sec-ch08-cyclic-obstruction) 用第一读数支撑上的循环差给出最小共同态秩的上界，并刻画何时存在第二读数可强制该秩达到支撑大小。无碰撞支撑的差集构造可以达到相应的维数门槛。若碰撞集中在较小子集，则可以进一步限制秩。

## D.1 无碰撞支撑与模 Golomb 尺 {#sec-ou-appd-golomb}

设支撑有 $k$ 个位置。要让某组第二读数强制秩 $k$，这 $k(k-1)$ 个有向差必须互异。由于 $\mathbb Z_d$ 只有 $d-1$ 个非零剩余类，故 $d\ge k(k-1)+1$。例如模 $7$ 的 $\{0,1,3\}$ 和模 $13$ 的 $\{0,1,3,9\}$ 都恰好达到门槛。若 $k=q+1$ 且 $q$ 为素数幂，有限域中的 Singer 循环差集给出一般构造。$\mathbb F_{q^3}^\times/\mathbb F_q^\times$ 中的迹零射影点组成所需支撑，每个非平凡平移和原支撑恰相交于一点。素数情形可用 [SingerTracePlane.result](lean:D5/S3/Geometry/FiniteGeometry/SingerTracePlane.result) 的两个结论：若 $\alpha$ 生成 $\mathbb F_{q^3}^\times$，在一个射影周期 $0\le i<q^2+q+1$ 内，使 $\operatorname{Tr}(\alpha^i)=0$ 的指数有 $q+1$ 个，且每个非零循环差恰出现一次。一般素数幂见 [James Singer, *A theorem in finite projective geometry and some applications to number theory*（1938），第 377–385 页](https://doi.org/10.1090/S0002-9947-1938-1501951-4)。

**七点与十一点支撑。** 具有互异非零有向差的支撑就是模 Golomb 尺。Buratti 与 Stinson 的文献分类给出七点支撑的全部维数 $d\ge48$。模 $48$ 的 $\{0,1,3,15,20,38,42\}$ 是一个见证。十一点支撑的全体维数是 $120$、$133$ 和所有 $d\ge135$。模 $120$ 的 $\{0,1,4,9,23,30,41,43,58,68,74\}$ 产生 $110$ 个互异的非零差，恰好缺少 $12,24,\ldots,108$。[Buratti 与 Stinson，*New Results on Modular Golomb Rulers, Optical Orthogonal Codes and Related Structures*（2020），定理 2.3(5)、(9) 与表 1](https://arxiv.org/abs/2007.01908v2)

**十三点支撑。** 可强制秩十三的循环维数恰为 $168$、$183$ 和所有 $d\ge193$。模 $168$ 的 Bose–Chowla 构造给出支撑

$$
\{0,16,20,21,33,39,96,99,107,134,136,143,158\},
$$

其 $156$ 个有向差互异，恰好缺少 $14,28,\ldots,154$。第一套读数取任意恰以这十三点为支撑的分布，第二套读数取均匀分布，便唯一确定秩十三的对角态。模 $183$ 可从十四点 Singer 支撑去掉一点。模 $193$ 至 $212$ 有逐维整数见证。对 $d\ge213$，取长度 $106$ 的十三点整数 Golomb 尺。它的正差互异且任意两个正差之和至多为 $212$，所以在模 $d$ 下仍无碰撞。

计数排除 $d<157$，群环与模素数平方的计算排除 $157$ 至 $159$。按最短相邻间隙归一的整数回溯排除 $160$ 至 $167$，固定单位间隙的回溯排除 $169$ 至 $182$ 及 $184$ 至 $192$。每步要求新增圆周短距互异并避开偶数模的半周距离。再用未用短距的最小可能和限制剩余间隙总长。[最短间隙搜索 `Search::extend`](https://github.com/the-omega-institute/trureturing-experiments/blob/1e9df81133f2fb709e3919702455672b5874d7c5/experiments/ch39-omega-research/replay/ch08-thirteen-golomb-minimum-gap.cpp#L36) · [单位间隙搜索 `Search::extend`](https://github.com/the-omega-institute/trureturing-experiments/blob/1e9df81133f2fb709e3919702455672b5874d7c5/experiments/ch39-omega-research/replay/ch08-thirteen-golomb-unit-gap.cpp#L45) · [逐维见证与排除记录](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7234902039)

**第二读数要多接近均匀分布，才能排除低秩？** 固定无碰撞支撑 $S$ 上的第一概率，按 $p_1\ge\cdots\ge p_k>0$ 排序。设相容态 $\rho$ 的 Fourier 概率为 $q$，均匀概率为 $u=(1/d,\ldots,1/d)$。给定 $1\le r<k$，由 $\sum_{i=1}^r\max(p_i,\tau)=1$ 唯一确定 $\tau>p_r$。在秩至多为 $r$ 的态中，欧氏距离 $\|q-u\|_2$ 的最小值为

$$
R_r(p)=\sqrt{\frac{\sum_{i=1}^r\max(p_i,\tau)^2-\sum_{i=1}^k p_i^2}{d}}.
$$

半径可由读数直接推得。正性给出 $|\rho_{xy}|^2\le p_xp_y$，故所有非零矩阵元都在 $S\times S$ 上。$q-u$ 在每个非零频率的未归一化 Fourier 系数，等于对应同一有向差的矩阵元之和。差无碰撞时，每个和式至多含一项。Parseval 等式于是给出 $d\|q-u\|_2^2=\operatorname{tr}(\rho^2)-\sum_i p_i^2$。由 Schur–Horn 定理，$\rho$ 的降序本征值向量主序支配其对角概率 $p$，每个支配 $p$ 的概率谱也都能取到。在正项至多有 $r$ 个的谱中，主序最小的谱前 $r$ 项为 $\max(p_i,\tau)$，其余为零。对于高于 $\tau$ 的各项，主序给出每个前缀和的下界；对于较长的前缀，降序性将下界延伸为一条直线，连接最后保留的前缀与第 $r$ 项处的总和一。上述谱逐点达到这些下界，故使纯度最小。[Horn，*Doubly stochastic matrices and the diagonal of a rotation matrix*](https://doi.org/10.2307/2372705)

若第一读数在这 $k$ 个位置上均匀，则 $R_r=\sqrt{(1/r-1/k)/d}$。例如在模 $7$ 的 $\{0,1,3\}$ 上，精确 Fourier 读数距 $u$ 小于 $1/\sqrt{42}$ 即可断定秩为三。等号可由秩二态达到。一般地，若观测值 $y$ 满足 $\|y-q\|_2\le\epsilon$，则 $\|y-u\|_2+\epsilon<R_r(p)$ 足以排除所有不超过 $r$ 的秩。有向差的无碰撞条件不可省去。在模 $4$ 的对径位置 $\{0,2\}$ 上，纯态 $(1,0,i,0)/\sqrt2$ 的两项非对角元在差 $2$ 处相消，第二读数恰好均匀。

若第一概率仍限于 $S$ 内，但允许总变差距离 $\delta$ 的误差，将至多 $\delta$ 的概率质量从最小各项依次移至最大项，直至最大项达到一，所得向量记为 $p^\star$。此时精确半径为 $R_r(p^\star)$；若其正项至多有 $r$ 个，则取零。允许第一概率有零项时这是最小值，要求 $k$ 项都为正时这是下确界。若有比例 $t<1$ 的概率泄漏至 $S$ 外，而 $S$ 内的条件概率为 $p$，则 $\|y-u\|_2+\epsilon+\sqrt{2t}<R_r(p)$ 仍足以排除秩至多 $r$ 的态。将态投影到 $S$ 后归一化，其秩至多为原态的秩。对纯化做相同投影可得两态的迹距离至多为 $\sqrt t$，故测量后概率向量的欧氏距离至多为 $\sqrt{2t}$。[推导、第一读数误差与精确算例](https://github.com/the-omega-institute/trureturing-experiments/blob/77503f687e48ad1db010979488f5e93eb7f671be/experiments/ch39-omega-research/replay/ch08-fourier-rank-radius.md)

## D.2 子支撑界（手工推导） {#sec-ou-appd-subsets}

若某个子支撑的差发生较多碰撞，还可收紧秩界。对非空 $T\subseteq S$，记 $m(T)$ 为 $T$ 的不同非零有向差数。取可行集的一个极点，其秩为 $r$，则像空间与 $T$ 的坐标子空间至少相交于 $r-(k-|T|)$ 维。该交空间上的非零不可见厄米扰动会破坏极点性。因此同一个极点满足

$$
r\le\min_{\varnothing\ne T\subseteq S}\left(k-|T|+\left\lfloor\sqrt{|T|+m(T)}\right\rfloor\right).
$$

例如模 $12$ 的 $S=\{0,1,3,6,9\}$，用四点子支撑 $T=\{0,3,6,9\}$ 可把上界从四降到三，且有读数唯一确定秩三的态。[子支撑界与可复算见证](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7233048570)

### D.2.1 四维 Fourier 双基的读数与最小秩 {#sec-ou-appd-four-site-readouts}

**四维 Fourier 双基（手工推导）。** 考虑四维共同态，取 $F_4=(i^{jk}/2)_{j,k=0}^3$，以 $p=\operatorname{diag}(\rho)$ 和 $q=\operatorname{diag}(F_4^*\rho F_4)$ 记读数。令 $u=(2,-1,2,-1)^T$、$v=(4,i,-4,-i)^T$，则 $\rho=(uu^*+vv^*)/44$ 给出
$$
p=(10,1,10,1)/22,\qquad q=(1,25,9,9)/44.
$$
这对读数只有这一个共同态，故最小秩恰为二。固定 $p$ 时，混合态的第二读数可达域在四维可以严格大于同一 $p$ 的纯态读数凸包。

取第一行 $(0,5+2i,2,5-2i)$ 的厄米循环矩阵 $A$。设 $c=(12,-6,-8,2)$，则 $F_4^*AF_4=\operatorname{diag}(c)$。令 $S=\operatorname{diag}(3,18,3,18)+A$。在平移两格的正、负特征空间上，其两个块分别为
$$
\begin{pmatrix}5&10\\10&20\end{pmatrix},\qquad
\begin{pmatrix}1&4i\\-4i&16\end{pmatrix}.
$$
两块各秩一且半正定，核由 $u,v$ 张成。共同实现 $p,q$ 的任一态 $X$ 都满足 $\operatorname{tr}(SX)=3(p_0+p_2)+18(p_1+p_3)+c\cdot q=0$，因而 $X=UHU^*$，其中 $U=[u\ v]$。第 $0,2$ 项对角元相等，第 $1,3$ 项对角元也相等，分别迫使 $H$ 的非对角元实部和虚部为零。其余两条对角方程确定 $H=I_2/44$。若 $q$ 来自第一读数同为 $p$ 的纯态凸组合，每个正权重分量都须使非负量 $\operatorname{tr}(SX)$ 为零。核内具有读数 $p$ 的态只有上述秩二态。[四维反例的精确核对](https://github.com/the-omega-institute/trureturing-books/issues/1657#issuecomment-7232238573)

**哪些第一读数会出现差距？** 记 $E=(p_0+p_2)/2$、$O=(p_1+p_3)/2$、$\delta_e=(p_0-p_2)/2$、$\delta_o=(p_1-p_3)/2$。四维 Fourier 双基中，固定 $p$ 的混合态读数严格超出同一 $p$ 的纯态读数凸包，当且仅当
$$
EO>0,\qquad E\ne O,\qquad
\left(\frac{\delta_e}{E}\right)^2+\left(\frac{\delta_o}{O}\right)^2<1.
$$
有零分量时，正性把问题限在至多三维的支撑上。此时对任一方向，[第八章 §8.1](ch08-flavor-hierarchy-and-ckm.md#sec-ch08-cyclic-obstruction) 的相位格拉姆矩阵极值定理保证纯态可以达到混合态的极值。

对满支撑的 $p$，用线性泛函分离两种读数的可达域。目标矩阵是厄米循环矩阵，固定对角的半正定规划有严格可行点。对偶松弛 $S$ 只调整对角元，最优态支撑在 $\ker S$。秩为零或三的 $S$ 总允许纯态最优解。秩一时，核条件给出闭合的向量和，其边长由 $p$ 与 $S$ 决定。同样边长可排成闭合平面多边形，给出所需的纯态。秩二时，若循环非对角元可通过对角酉变换化为实数，取实部可得核内实半正定解。将它的至多两个实外积因子作为一个复向量的实、虚部，就得到同一第一读数。

余下的秩二松弛由偶主块的 Schur 补分成平移两格的正、负特征块，核基可取 $(1,r,1,r)^T$、$(1,is,-1,-is)^T$，其中 $r,s$ 是非零实数。对置矩阵元相同，迫使 $r^2,s^2$ 位于 $1$ 的同一侧，或同为 $1$。若两个平方相等，核内可将任一可行对角读数实现为秩一。若它们不等，固定 $p$ 唯一确定核内的厄米系数矩阵 $\begin{pmatrix}a&z\\\bar z&b\end{pmatrix}$。差距要求它正定。于是 $E=a+b$、$O=r^2a+s^2b$ 给出 $E\ne O$，而 $E^2\ge4ab$、$O^2\ge4r^2s^2ab$、$|z|^2<ab$ 给出严格椭圆不等式。反过来，在严格区域内取 $a=b=E/2$，将两个互异的平方取在 $O/E$ 的两侧并充分靠近它，且使均值为 $O/E$。对角方程给出正定的系数矩阵，两个秩一块可拼出满足循环条件的 $S$。它的零面于是暴露一个唯一的秩二最优态。[分类的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/1663)

**指定两套读数时的最小秩（手工推导）。** 把态写成 $XX^*$，其中 $X$ 的四行是向量 $x_0,\ldots,x_3$，令 $A=x_0+x_2$、$B=x_0-x_2$、$C=x_1+x_3$、$D=x_1-x_3$。傅里叶变换后的四个向量是 $(A+C,B-iD,A-C,B+iD)/2$。记 $a,b,c,d$ 为 $A,B,C,D$ 的范数平方。给定 $p,q$ 后只需搜索 $a$，因为 $b=2(p_0+p_2)-a$、$c=2(q_0+q_2)-a$、$d=2(p_1+p_3)-c$。四个平方须非负。记

$$
g=(p_0-p_2,\ q_1-q_3,\ p_1-p_3,\ q_0-q_2),\qquad m=(ab,bd,dc,ca).
$$

四个数 $g_j$ 是沿 $A,B,D,C,A$ 一圈的实重叠，第二条边先乘 $i$。任何实现都须满足 $g_j^2\le m_j$。若有范数为零，删去对应的顶点和边，剩余的每条路径可逐边选相位。因此这些不等式在退化情形已足以构造纯态。

若 $abcd>0$，先检验秩一。四段相位绕一圈相消，留下第二条边的因子 $i$。于是某组 $\epsilon_j\in\{-1,1\}$ 给出纯态，当且仅当

$$
\prod_{j=1}^4\bigl(g_j+i\epsilon_j\sqrt{m_j-g_j^2}\bigr)=i\,abcd.
$$

先将每个因子除以 $\sqrt{m_j}$，再将第二项乘以 $-i$，得到相邻相位比。依次恢复 $A,B,D,C$ 后即可反解 $x_j$。

在 $abcd>0$ 时，将 $g_j/\sqrt{m_j}$ 依次记为 $r,w,t,s$。把复向量当作实向量，$B,A,C$ 上两个已知的归一化内积把 $B,C$ 的归一化内积限制在以 $rs$ 为中心、半宽 $\sqrt{(1-r^2)(1-s^2)}$ 的区间。另一方面，$B$ 与 $-iD$ 的归一化内积为 $w$，故 $B,D$ 的归一化内积可以取遍 $[-T,T]$，其中 $T=\sqrt{1-w^2}$。再用 $C,D$ 的已知内积 $t$，从这条路径得到 $B,C$ 的区间 $[-M,M]$，其中 $|t|\le T$ 时 $M=1$，否则 $M=T|t|+|w|\sqrt{1-t^2}$。后一公式来自在 $|h|\le T$ 上最大化 $ht+\sqrt{(1-h^2)(1-t^2)}$。两个区间相交就可在实四维选取 $B,D$，再依次放入 $C,A$，因此有复二维见证。若某个 $a$ 通过秩一检验（零范数时用边不等式，正范数时用相位乘积），最小秩为一。其余可行情形的最小秩为二。若没有 $a$ 通过任一可行性检验，则两套读数无法共同实现。[区间端点与重建](https://github.com/the-omega-institute/trureturing-books/issues/1667)

## D.3 三点支撑的纯态半径与连续四站的最小秩 {#sec-ou-appd-three-site-radius}

在 $\mathbb Z_d$ 的三个站点固定正坐标概率 $p_1,p_2,p_3$，其余站点概率为零。在满足这组坐标概率的纯态中，令 $R$ 为 Fourier 概率 $q$ 到均匀概率 $u$ 的最小欧氏距离。沿三角形依次记三条边的长度为 $A=\sqrt{p_1p_2}$、$B=\sqrt{p_2p_3}$、$C=\sqrt{p_3p_1}$。对等差布局，将中点标为第 2 站。记 $T=\max(0,2\max(A,B,C)-A-B-C)$。

| 三站布局 | $dR^2$ |
|---|---|
| 六个有向差互异 | $2(A^2+B^2+C^2)$ |
| 仅边 $C$ 为对径边，其他有向差互异 | $2(A^2+B^2)$ |
| 步长的阶至少为五的等差布局 | $2(A-B)^2+2C^2$ |
| 步长的阶为四的等差布局 | $2(A-B)^2$ |
| 三阶子群的陪集 | $2T^2$ |

沿三角形走一圈，三个有向差之和为零。其中两个若互为相反数，第三个就必须为零，与站点互异矛盾。因此，不同边之间出现相同的有向差就给出等差布局。步长为三阶时，三条有向边都给出同一个差。步长为四阶时，两端点互为对径。若三站不构成等差布局，差发生碰撞的唯一可能是某条对径边的正反向差相同。

按 Parseval 等式，$d\|q-u\|_2^2$ 等于各非零差上的相干项先求和、再取模平方所得的总和。纯态的三个相干项模长分别为 $A,B,C$，其单位相位绕一圈的乘积为一。单独一条对径边可取纯虚相干项，使其正反向恰好抵消。在等差布局上，两条步长边的相位可以反向。步长为四阶时，取 $e^{i\pi/4}$ 和 $-e^{i\pi/4}$ 还可同时使端点相干项为纯虚数。在三阶陪集上，三个模长都进入同一个和及其共轭。由三角形不等式，该和的最小模长为 $T$；将三项共同旋转即可使单位相位乘积为一而保持模长。表中各下界都能由同一组站点相位取到。

若要求 Fourier 读数精确均匀，第一行的最小共同态秩为三。其余各行中，$R=0$ 时最小秩为一，$R>0$ 时为二。对角态总能给出均匀读数。只要有向差出现碰撞，独立实条件数就至多为 $3+m\le8$，故第八章的极点界保证存在秩至多二的实现。

在三阶陪集上，设第三站取得概率 $t$，原两站保留相对占比 $\alpha$ 和 $1-\alpha$。取 $0<\alpha,t<1$，令 $s=\sqrt{\alpha(1-\alpha)}$。将三个模长同除以 $\sqrt{t(1-t)}$，其中两个化为 $\sqrt{\alpha}$ 和 $\sqrt{1-\alpha}$。第三个 $s\sqrt{(1-t)/t}$ 须介于两者差的绝对值与两者之和之间。平方后解出 $t$ 的范围为

$$
\left(\frac{s}{1+s}\right)^2\le t\le\left(\frac{s}{1-s}\right)^2 .
$$

这恰是纯态可以给出均匀 Fourier 读数的泄漏窗口。原两站等权时，最小泄漏为 $1/9$，取 $\mathbb Z_{12}$ 中的 $\{0,4,8\}$ 与振幅 $(2,2,-1)/3$ 即可达到。原两站权重不等时，窗口上端严格小于一，继续增大第三站的占比也会失去精确均匀性。[三点半径与相位见证](https://github.com/the-omega-institute/trureturing-experiments/blob/ec341972d75f6058bb3708e3692873997fd76d34/experiments/ch39-omega-research/replay/ch08-three-site-pure-radius.md)

**补上第四站（手工推导）。** 在 $d\ge7$ 的 $\mathbb Z_d$ 中，$\{0,1,3\}$ 的六个有向差互异。填上第 $2$ 站后，同一个差上的相干项可以相消。各站要怎样分配权重才容许秩二？取 $0,1,2,3$ 四站的未归一化权重 $(A^2,b,c,D^2)$，其中 $A,D>0$、$b,c\ge0$，其余站权重为零。将权重除以总和作为坐标概率，并要求循环 Fourier 读数严格均匀。最小秩为二当且仅当下列三次多项式在所给闭区间内有实根，否则最小秩为三。

$$
G(s)=(A-Ds)^2(b-A^2s^2)-(D+As)^2(c-D^2s^2)=0,
\qquad |s|\le\min(\sqrt b/A,\sqrt c/D).
$$

把未归一化的 Gram 矩阵写成 $M=XX^*$。对 $X$ 的每一列，Fourier 多项式的模方可展开为逐对自相关项。对列求和，再用 $d$ 个特征标的正交性作反演，就得到固定 $j-i$ 的矩阵元 $M_{ij}$ 之和。由于 $\pm1,\pm2,\pm3$ 在模 $d$ 下互异，读数均匀等价于 $M_{03}=M_{02}+M_{13}=M_{01}+M_{12}+M_{23}=0$。两端行向量非零且正交，故排除秩一。对角矩阵给出一个实现，第八章的支撑界则保证存在秩至多 $\lfloor\sqrt{4+6}\rfloor=3$ 的实现。[有限自相关恒等式](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)

在秩二情形，选取坐标使两端行为 $(A,0),(0,D)$。差为二的方程使中间两行可写成 $(\bar u,Av),(-D\bar v,z)$，差为一的方程化为 $Au+Dz=v(D\bar u-A\bar z)$。令 $t=|v|$，则 $u,z$ 的模长分别是 $U(t)=\sqrt{b-A^2t^2}$ 和 $Z(t)=\sqrt{c-D^2t^2}$。由三角不等式，

$$
|AU(t)-DZ(t)|\le t\bigl(DU(t)+AZ(t)\bigr).
$$

在 $t=0$ 处，左边非负而右边为零，由连续性，必在某个 $r\in[0,t]$ 处取等号。于是可从 $s=\pm r$ 中选取一个使 $(A-Ds)U(r)=(D+As)Z(r)$，平方即得 $G(s)=0$。反过来，对区间内任一根，取模长分别为 $U(|s|),Z(|s|)$ 的实数 $u,z$。由 $G(s)=0$ 的平方等式，总能选取符号使 $(A-Ds)u=-(D+As)z$，包括模长为零的情形。取 $v=s$ 就构造出实现两组读数的实 Gram 行向量。$G$ 的四次项相消。

令四站权重为 $(1,1,h,1)$，其中 $h\ge0$。三次式分解为 $(1+s)[4s^2-3s+1-h(1+s)]$。根 $s=-1$ 在 $h\ge1$ 时可用。在 $-1<s\le1$ 上，另一因子给出

$$
h=s^2+\frac{(1-s)^3}{1+s}
  =8\sqrt2-11+\frac{4(1+s-\sqrt2)^2}{1+s}.
$$

此时自动有 $s^2\le h$。当 $s$ 从 $-1$ 的右侧变到 $\sqrt2-1$ 时，右式遍历 $[8\sqrt2-11,\infty)$。因此，新增站的概率 $h/(3+h)$ 达到 $(5-3\sqrt2)/8$ 时，最小秩恰从三降为二。等号处取 $s=\sqrt2-1$、$u=\sqrt{1-s^2}$，中间两行 $(u,s),(-s,-su)$ 就给出边界态。[相位消元与边界见证的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7247934901)

### D.3.1 三阶 Fourier 系数饱和时的可行性与最小秩 {#sec-ou-appd-saturated-third-fourier}

第二读数允许非均匀时，仍取 $d\ge7$ 及连续四站的未归一化权重 $(A^2,b,c,D^2)$。记第一读数的归一化常数为 $S=A^2+b+c+D^2$，第二读数为 $(q_k)$。用 $S\sum_k q_k e^{-2\pi i k\ell/d}$ 定义差 $\ell$ 的系数，并把正向差一、二、三的系数分别记为 $\alpha,\beta,\gamma$，反向系数为共轭，其余非零差的系数须为零。两端同向的边界 $|\gamma|=AD$ 可直接判定（手工推导）。给第 $j$ 行乘同一相位的 $j$ 次幂，可令旋转后的 $\gamma=AD$，其余系数同时按各自差值转动。Cauchy–Schwarz 等号于是迫使两端 Gram 行为 $Ae,De$，其中 $e$ 是单位行向量。

记中间两行为 $ue+r$、$\bar\zeta e+s$，其中 $r,s$ 与 $e$ 正交。差二确定 $\zeta=(\beta-Du)/A$，差一与对角权重给出
$$
B=b-|u|^2,\qquad C=c-|\zeta|^2,\qquad
h=\alpha-A\bar u-D\bar\zeta-u\zeta .
$$
剩余两行的 Gram 矩阵对角元是 $B,C$，非对角元是 $h$。因此两套读数可以由同一状态实现，当且仅当两个圆盘的交集 $B,C\ge0$ 中存在一点满足
$$
\Delta(u)=BC-|h|^2\ge0.
$$
展开时 $|u\zeta|^2$ 相消，所以 $\Delta$ 在 $u$ 的两个实坐标中至多三次。两端等权时，$A\bar u+D\bar\zeta=\bar\beta$，次数降到至多二。

某个可行点若有 $B=C=0$，即可实现秩一。其余可行读数的最小秩为二。若某点已有 $\Delta=0$，剩余 Gram 矩阵至多秩一。若存在 $\Delta>0$ 的点，沿线走到两圆盘的交集边界，那里 $B,C$ 至少有一项为零，因而 $\Delta\le0$。连续性给出 $\Delta=0$ 的可行点。将剩余 Gram 因子与两端的共同方向合并，就得到秩至多二的实现。

四个权均为 $1$、$\beta=0$、$\gamma=1$ 时，行列式化为 $1-|\alpha|^2-2|u|^2-2\operatorname{Re}(\bar\alpha u^2)$，而圆盘交集为 $|u|\le1$。对末项选取使其最大的相位，再在允许半径上取最大值，即得两套读数可同时实现的充要条件 $|\alpha|\le1$。严格小于 $1$ 时最小秩为二，等于 $1$ 时为一。取 $d=8$ 与 $\alpha=11i/10$，第二套读数的八个概率仍全为正，但 $\Delta$ 在交集上的最大值为 $-1/100$，排除了共同状态。 [推导、秩见证与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7248124984)

### D.3.2 非饱和 Fourier 读数的可行性与最小秩 {#sec-ou-appd-nonsaturated-fourier}

若 $|\gamma|>AD$，端点主子式已经排除共同状态。若 $|\gamma|<AD$，令 $g=\gamma/A$、$t=\sqrt{D^2-|g|^2}>0$。两个端点的 Gram 行可取为 $(A,0,0)$ 和 $(\bar g,t,0)$。把中间行写成 $(u,v,r)$ 和 $(p,q,s)$，其中 $r,s$ 是垂直于端点平面的部分。差二确定 $A\bar p=\beta-gu-tv$。记
$$
B=b-|u|^2-|v|^2,\qquad C=c-|p|^2,\qquad
h=\alpha-A\bar u-u\bar p-gp .
$$
差一要求 $rs^*=h-tq-v\bar q$。若以实列向量 $x,y$ 分别表示复数 $q,h$，则映射 $q\mapsto tq+v\bar q$ 由下列实矩阵表示。
$$
L=\begin{pmatrix}
t+\operatorname{Re}v&\operatorname{Im}v\\
\operatorname{Im}v&t-\operatorname{Re}v
\end{pmatrix}.
$$
垂直部分可实现的条件是 $B,C\ge0$ 且存在 $x$，使 $|x|^2\le C$ 及 $|y-Lx|^2\le B(C-|x|^2)$。消去 $x$ 后，充要条件是能选到 $u,v$，使 $B,C\ge0$ 且
$$
\begin{pmatrix}
LL^{\mathsf T}+B I_2&y\\
y^{\mathsf T}&C
\end{pmatrix}\succeq0 .
$$

当 $B>0$，正规方程给出 $|y-Lx|^2+B|x|^2$ 的最小值 $B\,y^{\mathsf T}(LL^{\mathsf T}+BI_2)^{-1}y$。半正定条件恰要求此最小值至多为 $BC$。当 $B=0$，同一条件要求 $y$ 属于 $L$ 的像，且 $Lx=y$ 的最短解范数平方至多为 $C$。这覆盖 $L$ 奇异时的退化。

秩二要求垂直部分消失，等价于可以取 $B=0$ 和 $Lx=y,\ |x|^2=C$。$L$ 可逆时核对唯一解的范数。$L$ 奇异时，最短解与核正交，故可沿核把范数补到 $\sqrt C$。其余可行读数的最小秩是三。对于 $B=0$，剩余 Gram 矩阵已至多秩一。对于 $B>0$，从可行点向盘边界移动，剩余行列式在边界不大于零，因此中途可取到零，使剩余秩至多为一。若盘退化为一点，其行列式已为零。把剩余方向和两个独立端点方向合并即可构造实现。

例如 $A=D=b=1,\ c=0,\ \beta=0,\ \gamma=1/2$ 时，$B=1-4|\alpha|^2/3$。因此 $|\alpha|<\sqrt3/2$ 时最小秩为三，等号时为二，超过该界时不存在共同状态。取 $d=8,\ \alpha=19/20$，八个 Fourier 概率仍全为正，但 $B=-61/300$。以上判据和例子属于有限模型的手工推导。 [推导、奇异分支见证与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7248348825)

### D.3.3 六维 Fourier 读数中的差三混叠 {#sec-ou-appd-six-dimensional-fourier}

在 $\mathbb Z_6$ 中，四个连续坐标的差三和差负三是同一个剩余类。设归一化前的差一、差二系数仍记作 $\alpha,\beta$，第三阶系数为 $2\delta$，其中 $\delta$ 为实数。迹为 $S$ 的 Gram 矩阵须满足 $\operatorname{Re}M_{03}=\delta$。因此只须在弦

$$
\operatorname{Re}\gamma=\delta,\qquad |\gamma|\le AD
$$

上寻找一组能实现 $\alpha,\beta,\gamma$ 的读数。弦内用 D.3.2，两端用 D.3.1。取各可行点的最小秩中的最小值，即为六维读数的最小秩。这一步来自 Fourier 反演，因为其余差系数各有独立的指标。

当 $c=0$ 且 $b>0$，零布居迫使坐标 $2$ 的整行整列消失。此时 $\alpha=M_{01}$、$\beta=M_{13}$。对坐标 $1$ 的主元 $b$ 取 Schur 补，端点对角元成为 $U=A^2-|\alpha|^2/b$ 和 $V=D^2-|\beta|^2/b$，非对角元成为 $z=M_{03}-\alpha\beta/b$。共同状态存在的充要条件是

$$
U,V\ge0,\qquad \bigl(\delta-\operatorname{Re}(\alpha\beta/b)\bigr)^2\le UV.
$$

实部由读数固定，虚部可选到 $|z|^2=UV$，使补矩阵至多秩一。含主元 $b$ 的实现因此至多秩二，且当且仅当 $U=V=0$ 时达到秩一。比如 $A=D=b=1$、$\alpha=\beta=\delta=0$ 时，取 $M_{03}=i$ 即实现秩二的均匀读数。在 $d\ge7$，同样的三点支撑与均匀读数须把 $M_{03}$ 也置零，最小秩为三。六维中取 $\alpha=\beta=1$、$\delta=0$ 则仍不可行，尽管 Fourier 概率为 $(7,3,1,3,1,3)/18$，每项均为正。这些判据和见证是有限模型的手工推导。

## D.4 十四点与十五点支撑 {#sec-ou-appd-fourteen-fifteen}

十四点的最小循环维数恰为 $183$。十四点需要 $14\cdot13$ 个互异非零有向差，而 $\mathbb Z_{183}$ 中的支撑 $\{0,1,8,24,37,41,59,107,119,128,134,139,153,181\}$ 恰好给出全部差。十五点的最小维数落在 $[223,255]$ 内。上界见证是 $\mathbb Z_{255}$ 中的 $\{0,13,22,38,45,59,87,142,143,154,162,214,220,224,250\}$，其 $210$ 个有向差互异。

对十五点，直接计数排除小于 $211$ 的维数。在 $211$ 时全部非零差均出现。在特征二的每个非平凡根处，取逆等于 $2^{105}$ 次 Frobenius 幂，故群环等式迫使支撑多项式在这些根处全为零。只有十五项且次数至多 $210$ 的支撑多项式不可能满足这个条件。在 $-1$ 处代值得到非平方数，排除 $212$ 与 $214$。在 $213=3\cdot71$ 时，遗漏差为 $\pm a$。在 $3,71$ 中选不整除 $a$ 的一个。在相应分圆域中，计算出的范数在一个作用为取逆的素数处有奇数赋值，矛盾。

模 $215$ 与 $216$ 分别将群环等式投影到 $\mathbb Z_{43}$ 与 $\mathbb Z_{27}$。对每类遗漏差，先用有限域范数方程穷尽二元占位，再检查全部整数提升，排除了 $13$ 类与 $17$ 类。模 $217$ 投影到 $\mathbb Z_{31}$ 后只余两类。一类与 $\mathbb Z_7$ 上特征三的自相关条件冲突。另一类的投影差和满足一个线性恒等式，迫使 $\mathbb Z_{31}\times\mathbb Z_7$ 上有两个重复有向差。 [支撑见证、群环排除与完整有限证书](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7236858851)

模 $218$ 的十五点支撑必须分成九点和六点两个奇偶类，跨类有向差必须用完全部 $108$ 个可用奇剩余类。投影到 $\mathbb Z_{109}$ 并将相反剩余类配对，要求用九个六元素行精确覆盖 $54$ 个差类。对六点侧投影中行内无向差类互异的 $55{,}129$ 个仿射类穷尽搜索，没有找到这样的覆盖。[奇偶约化与可执行证书](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237141232)

随后两个模数也被排除。模 $219$ 的三行按模 $3$ 分组，行规模只有 $(7,5,3)$、$(7,4,4)$ 与 $(6,6,3)$。归一化后的行按循环顺序记为 $C,A,B$。在 $\mathbb Z_{73}$ 上，跨行差 $A-C$ 与 $B-A$ 不相交，迫使 $B\cap(A+A-C)=\varnothing$。三种规模穷尽后仅一组进入最后移位检验，其 $73$ 种移位都有重复差。模 $220$ 则由奇偶性迫出六点与九点的分组。将自相关占位从模 $11$ 经模 $22$ 提升到模 $44$，最后一步核对 $5{,}973{,}000$ 个候选，全部排除。[逐行与占位穷尽的独立复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237283786)

模 $221$ 投到模 $13$ 和 $17$ 后，五对遗漏差共有 $88{,}867$ 个仿射类。逐行的一、二次矩只留下六个每行都有候选子集的系统，每个系统中由各行候选强制出现的点都产生重复有向差。模 $222$ 只允许 $(10,5)$ 和 $(9,6)$ 两种奇偶分组。投到 $\mathbb Z_{111}$ 后，两种分组都无法使两行中所有行内无序点对的无向圆周差类全局互异。模 $225$ 也排除。三行等长时，同余 $1$ 模 $3$ 的有向差总和产生矛盾。其余六种规模逐行筛选后共有 $93{,}350$ 个完整候选，每组都有重复有向差。[模 221 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237424635) · [模 222 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237402293) · [模 225 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237431075)

另有三个模数可排除。模 $224$ 的占位沿 $7,14,28,56,112$ 提升并按仿射类去重，模 $56$ 只剩一类，末级的 $24{,}576$ 个提升全部失败。模 $226$ 只有三种奇偶分组，投到 $\mathbb Z_{113}$ 后，满足内部差条件的 $21{,}328$ 个行对都有跨行差集 $S$ 满足 $S+S=\mathbb Z_{113}$，排除全部相对移位。模 $228$ 逐级投到 $19,38,76$，末级的 $7{,}829{,}504$ 个提升全部失败。[模 224 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237505734) · [模 226 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237532770) · [模 228 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237606610)

更高的三个模数也可排除。模 $232$ 的占位依次投到 $29,58,116$，模 $116$ 无合格占位。模 $234$ 沿 $13,39,78$ 保留九个末级父类，均无法提升。模 $240$ 沿 $15,30,60,120$ 只余一个仿射类，提升时三组重复距离给出矛盾的奇偶条件。[模 232 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237738003) · [模 234 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237977966) · [模 240 复算](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237961827)
