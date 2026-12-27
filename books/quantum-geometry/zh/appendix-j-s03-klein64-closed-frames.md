# J.3 逐拍穿喉的闭合帧：分类、失稳与对称保护 {#sec-klein64-closed-frames}

[§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) 把一拍定义为先去相干、再穿喉。哪些态一拍之后回到自身？回到自身以后，一点小偏差是被抹平，还是被放大？这两个问题决定了那里的平衡闭合帧 $\rho^*$ 能不能当作回路的稳定归宿。

答案可以先用一句话说出：闭合帧很多，但除了八个对角槽，没有一个经得起任意小的扰动；有一个只用有理运算的量每拍严格上升，由此每条轨道都收敛到单独一个闭合帧，而且按勒贝格测度几乎所有初态都落进八个对角槽之一，领先够多的槽一定胜出；闭合帧排成一个以八个槽为顶点的单纯形骨架，带 $m$ 个槽权重的闭合帧至少有 $m-1$ 个失稳方向；一组彼此相干、与外面没有相干的槽，凭一个介于最大对角元与最大本征值之间的有效权重参加竞争；两个槽的吸引域的界面在棱上的鞍点处与“两个对角元相等”的超平面相切，偏离由它们与第三方的相干的平方定出；平衡闭合帧只在对称保护下才稳定，保护它的恰是在八个槽上可迁的置换群；去相干强过一个临界强度，带相干的闭合帧整个消失。换成各元非负的任意去相干矩阵，结论的形状不变：稳定的闭合帧恰是去相干分不开的那一类槽里的纯态，几乎所有初态落到其中之一。若镜像一侧每拍读出列标，态就逐条记录地随机落进一个槽，落点概率不是玻恩权重。正文用两份实纯化制备下一拍；取上一拍的表作实纯化，一拍就是把两张表的镜像寄存器缩并，再把行标不等的分量乘以 $1-\eta$。镜像寄存器若每拍丢掉，下一拍只拿到密度态的副本，同样的滤波在 $0<\eta<1$ 时给出另一个映射，最大的对角元唯一时那个槽必胜。帧不纯时装置照样作用：八个槽上的混合的帧就是六十四个槽上带乘积去相干的同一个一拍，每条轨道仍然收敛，几乎所有混合的帧仍然落进对角槽的帧；完全没有相干的帧按 $T_{\eta'}$ 演化，$\eta'=1-(1-\eta)^2$（[J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames)）。一拍映射本身是 `MODEL`，本页的结论都是由它出发的手工推导，其中实投影的连通性用到 Cahill、Mixon 与 Strawn 的推论，另有收敛一节的 Łojasiewicz 梯度不等式，和带符号的计数里布劳威尔度的性质；最后一节列出只有浮点证据（`NUM`）或尚未证明的部分。

全页记号如下。$\rho$ 是 $8\times8$ 有理实对称半正定、迹为一的矩阵。$D_\eta$ 把计算基下每个非对角元乘以 $c=1-\eta$，$c$ 称为保留率。$\Theta(R)=R^2/\operatorname{Tr}(R^2)$，一拍是 $T_\eta=\Theta\circ D_\eta$。拍中态记为 $\sigma=D_\eta\rho$，$\tau=\operatorname{Tr}\sigma^2$，所以一拍把 $\rho$ 送到 $\sigma^2/\tau$。闭合帧是 $T_\eta$ 的不动点。$J$ 是全一矩阵；对角槽 $E_{ii}$ 是只有一个对角元为 $1$ 的态；视界态是 $I_8/8$。

## 闭合帧长什么样

闭合帧满足一个矩阵方程 $\tau\rho=\sigma^2$。这个方程看起来宽松，其实把闭合帧限制得很紧：对角元决定分块，每块上至多两个特征值，两个特征值的比由一个二次方程定出。下面设 $0<\eta<1$，$\rho$ 是闭合帧，$\Delta$ 是 $\rho$ 的对角部分。

**对角元决定分块。** 去相干只缩非对角元，所以 $\sigma=c\rho+\eta\Delta$。把 $\rho=(\sigma-\eta\Delta)/c$ 代入 $\tau\rho=\sigma^2$，解出

$$
\Delta=\frac{\sigma(\tau-c\sigma)}{\tau\eta}.
$$

于是 $\Delta$ 是 $\sigma$ 的多项式，与 $\sigma$ 交换，也与 $\rho=(\sigma-\eta\Delta)/c$ 交换。把 $\rho\Delta=\Delta\rho$ 逐元写出，就是 $\rho_{ij}(\rho_{ii}-\rho_{jj})=0$：对角元不同的两个指标之间没有相干。闭合帧因此按对角元的等值集分块。

**每块至多两个特征值。** 在对角元同为 $\delta$ 的一块上，$\sigma=c\rho+\eta\delta I$ 与 $\rho$ 同时对角化，$\rho$ 的每个特征值 $\lambda$ 都满足

$$
\tau\lambda=(c\lambda+\eta\delta)^2 .
$$

这是 $\lambda$ 的二次方程，所以至多两个根。有两个时，根与系数的关系给出 $\lambda_+\lambda_-=\bigl(\tfrac{\eta}{c}\bigr)^2\delta^2$，因而 $\lambda_->0$。只有一个特征值时它等于对角值，该块是平谱的，$\rho=\delta I$。

**二次方程定出比值。** 设块的大小为 $m$，$\lambda_+$ 的重数为 $k$，记 $\mu=\lambda_+/\delta$，则 $\lambda_-/\delta=\eta^2/(c^2\mu)$。块的迹为 $k\lambda_++(m-k)\lambda_-=m\delta$，化为

$$
k\mu^2-m\mu+(m-k)\frac{\eta^2}{c^2}=0 .
$$

**反过来，这些条件也够用。** 任取互不相交的指标块，块外的元全取零。在每块上取一个对角元恒为 $k/m$ 的秩 $k$ 正交投影 $\Pi$，再取上式的一个根 $\mu$，令块上 $\rho=\delta\bigl[\mu\Pi+\tfrac{\eta^2}{c^2\mu}(I-\Pi)\bigr]$，其中 $\delta=\tau\mu/(c\mu+\eta)^2$；平谱块与单点块取 $\delta=\tau$；最后由总迹为一定出 $\tau$。这样拼出的态都是闭合帧。验算分两步。块上的对角元是 $\delta\bigl[\mu\tfrac km+\tfrac{\eta^2}{c^2\mu}\tfrac{m-k}{m}\bigr]$，由上面的二次式恰为 $\delta$。块上 $\sigma$ 的两个特征值是 $\delta(c\mu+\eta)$ 与 $\eta\delta(c\mu+\eta)/(c\mu)$，由 $\delta$ 的取法，平方后分别等于 $\tau\lambda_+$ 与 $\tau\lambda_-$。

**强度一半时的维数—权重互换。** $\eta=\tfrac12$ 时 $\eta/c=1$，二次式分解为 $(\mu-1)\bigl(k\mu-(m-k)\bigr)$：两个特征值关于对角值互为反演，$\lambda_+\lambda_-=\delta^2$。整块 $m=8$、$\delta=\tfrac18$ 时

$$
\lambda_+=\frac{8-k}{8k},\qquad \lambda_-=\frac{k}{8(8-k)},\qquad k=1,2,3 .
$$

$k$ 维子空间共占权重 $(8-k)/8$，补空间占 $k/8$：维数与权重互换。三组数值为：$k=1$ 时 $\tfrac78,\ \tfrac1{56}$；$k=2$ 时 $\tfrac38,\ \tfrac1{24}$；$k=3$ 时 $\tfrac5{24},\ \tfrac3{40}$。对角元恒为 $k/8$ 的投影可取 $k$ 个 Walsh 特征（见下文对称保护一节）的投影之和。$k=1$ 且取平凡特征，就得到正文的 $\rho^*=(I_8+6J_8)/56$。

**等幅块。** 在 $m$ 个槽上取 $\rho=(1-x)I_m/m+xJ_m/m$，其余元为零。一拍保持这个形状：

$$
x\mapsto\Phi_m(x)=\frac{2cx+(m-2)c^2x^2}{1+(m-1)c^2x^2} .
$$

平谱态（$x=0$）以外的闭合帧满足

$$
(m-1)c^2x^2-(m-2)c^2x+(1-2c)=0 .
$$

$m=8$ 时即 $7c^2x^2-6c^2x+(2\eta-1)=0$。$\lambda_+$ 单重的单块闭合帧都是这种形状，只差一个对角符号矩阵的共轭：对角元恒为 $1/m$ 的秩一投影，其向量的分量只能是 $\pm1/\sqrt m$。

**秩二的块：闭合的等边多边形（手工推导）。** $\lambda_+$ 二重时，要取对角元恒为 $2/m$ 的秩二投影。这样的投影可以全部写出：取 $m$ 个角 $\theta_1,\dots,\theta_m$，令

$$
\Pi_{ij}=\frac2m\cos(\theta_i-\theta_j),\qquad \sum_{l=1}^m e^{2\mathrm i\theta_l}=0 .
$$

右边的条件说的是：$m$ 个单位向量 $e^{2\mathrm i\theta_l}$ 首尾相接，围成一个闭合的等边 $m$ 边形。验算：$\Pi=\tfrac2mFF^{\!\top}$，$F$ 的第 $l$ 行是 $(\cos\theta_l,\sin\theta_l)$；$\Pi^2=\Pi$ 当且仅当 $F^{\!\top}F=\tfrac m2I_2$，即 $\sum_l\cos2\theta_l=\sum_l\sin2\theta_l=0$。反过来，对角元恒为 $2/m$ 的秩二投影都是这样：把它写成 $UU^{\!\top}$，$U$ 的两列标准正交，各行的长度就都是 $\sqrt{2/m}$。把所有的角同时转动不改变 $\Pi$；把某一个 $\theta_l$ 加上 $\pi$ 相当于对角符号共轭。

所以这一类块带着 $m-3$ 个连续参数。$m=3$ 时只有正三角形，块是孤立的；$m=4$ 时闭合的等边四边形是菱形，有一个参数，即菱形的夹角；$m=8$ 时有五个参数。这是闭合帧里连续族的来源。二次式对 $k=2$ 有实根的条件是 $\eta/c\le m/\bigl(2\sqrt{2(m-2)}\bigr)$：$m=8$ 时是 $\eta\le2/(2+\sqrt3)\approx0.536$（即下文的 $\eta_c(4)$），$m=4$ 时是 $\eta\le\tfrac12$（等号处两个特征值相等，块退化成平谱块，所以真正的秩二块出现在 $\eta<\tfrac12$）。菱形压扁成两条重合的边时（$\theta=(0,\tfrac\pi2,0,\tfrac\pi2)$），块分成两个带相干的两槽帧；所以 $\eta<\tfrac12$ 时，两个带相干的两槽帧的直和不是孤立的闭合帧，它在一条连续的闭合帧曲线上。一般的 $k$ 同理：$\Pi=\tfrac kmFF^{\!\top}$，$F$ 的各行是 $\mathbb R^k$ 里的单位向量，$F^{\!\top}F=\tfrac mkI_k$。

这些闭合帧在实矩阵空间中如何连成族？固定八个槽的标号，保留符号共轭所得的不同矩阵。设 $0<c<1$，把布居相同的活跃槽合为一组。对非平谱组，记 $m$ 为槽数，$p=k/m$ 为上谱投影的秩占比，$t=a/b>1$ 为谱比。闭合方程给出

$$
(1-c)pt^2-ct+(1-c)(1-p)=0,\qquad \frac{\delta}{\tau}=\frac{t}{c(1-c)(1+t)^2}.
$$

右式随 $t>1$ 严格递减。即使一条路径上相干图的分量分裂或合并，同谱比的槽始终共用一个等对角实投影。每个槽的 $\delta/\tau$ 只取有限个值，所以沿路径它的分组不变。给八个标签分配空槽、平谱槽或允许的谱比，每个谱比组须满足 $k=mp$ 为整数。给定这样的分配，非空支撑上的闭合帧空间是各谱比组投影空间的乘积。秩 $1$ 与余秩 $1$ 时，向量的符号给出 $2^{m-1}$ 个孤点。其余各秩 $2\le k\le m-2$ 的投影空间道路连通。[Cahill、Mixon 与 Strawn，推论 1.3](https://arxiv.org/abs/1311.4748)

半保留率 $c=1/2$ 时只须分配 $t=(1-p)/p$、$p<1/2$ 的类型。将各组的分支数相乘，再对带标号分配求和并排除全空，得到 **49,791 个孤点和 818 个正维道路分支，共 50,609 个道路连通分支**。每个正维分支道路连通，又含有互异的对角符号共轭，故包含连续无穷多个实矩阵。[带标号分支的有限复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-fixed-frame-census/check_census.py)

<a name="prop-klein64-half-retention-field"></a><a name="pf-klein64-half-retention-field"></a><a name="prop-klein64-seven-slot-hasse"></a><a name="pf-klein64-seven-slot-hasse"></a>在半保留率下，给每个带标号实分支取上述投影分组确定的有理代数模型。按闭点次数的最大公约数计，**672 个模型的算术指数为二，49,937 个为一**。在这些实分支中有有理代表的数目是 $49\,905$ 或 $49\,921$，取决于无对称限制的七槽秩三投影是否有有理点。有三循环对称的固定层在每个完备化上都有点，却无有理点。[指数公式、代表域与局部到整体反例](appendix-j-s03-s01-klein64-arithmetic-index.md#sec-klein64-arithmetic-index)

一般七槽问题还可化为一个固定的整数度量。标准三维点积只容许特定槽数，七槽需要考察平方长度 $x^2+7y^2+7z^2$。[三维整数紧标架与七槽归约](appendix-j-s03-s02-ternary-integer-tight-frames.md#sec-ternary-integer-tight-frames)

### 六种读法共用的闭合帧 {#klein64-common-readout-fixed-points}

以 $A$ 表示六种行列读法共用的实密度表。先取 $\eta=0$，闭合帧 $A=P/k$，其中 $P$ 是秩 $k$ 的正交投影。共读条件 $A_{0i}=A_{ii}$ 给出 $\sum_i P_{0i}=k$。记 $s=\sum_{i=0}^7 e_i$，由于 $2P-I$ 是正交矩阵，$2k-1=\langle s,(2P-I)e_0\rangle\le\sqrt8$，故 $k=1$。十六个子空间等幅纯态都在平方归一化下不变。[子空间纯态的分类](ch14-s02-pauli-syndromes.md#sec-pauli-syndrome-parity)

在 $0<\eta<1$ 时，由本节的对角分块结论，$A$ 与自己的对角部分交换。$\eta=1$ 时闭合帧本身已经对角化。写 $d_i=A_{ii}$，共读条件把交换子的 $0i$ 项化为 $d_i(d_i-d_0)=0$。每个非零 Gram 向量与原点向量的内积和两者的模平方都等于 $d_0$，因此它们相同，$A$ 是秩一态。若有 $h$ 个正对角元，$D_\eta A$ 在该支撑上至少为 $\eta I_h/h$，平方后仍有秩 $h$。闭合要求 $h=1$，只有 $E_{00}$ 符合。例如从八槽等幅纯态出发，取 $\eta=1/2$，一拍后每个 $ii$ 槽比 $0i$ 槽大 $1/88$（$i\ne0$，手工推导）。

## 线性化与失稳判据

闭合帧精确地回到自身。可是初态一旦偏开一点，偏差每拍乘以多少？在闭合帧处对无迹对称扰动 $Y$ 求导：

$$
DT(Y)=L(Y)-\operatorname{Tr}\bigl(L(Y)\bigr)\rho,\qquad L(Y)=\frac{\sigma\,D_\eta Y+D_\eta Y\,\sigma}{\tau}.
$$

$DT$ 的特征值称为乘子；$8\times8$ 无迹对称矩阵有 $35$ 维，乘子按重数共 $35$ 个。因为 $L(\rho)=2\sigma^2/\tau=2\rho$，在“$\rho$ 的倍数加无迹部分”的分解下 $L$ 是块三角的，所以 $L$ 在全体对称矩阵上的谱等于 $DT$ 的谱添上一个 $2$。$L$ 是两个自伴算子的复合：$A(Z)=(\sigma Z+Z\sigma)/\tau$ 半正定；$D_\eta$ 正定，在对角矩阵上是 $1$，在零对角矩阵上是 $c$。所以 $L=A\circ D_\eta$ 相似于对称半正定算子 $D_\eta^{1/2}AD_\eta^{1/2}$，乘子全是非负实数。

先看三个闭合帧。

| 闭合帧 | 乘子（重数） | 结论 |
|---|---|---|
| 对角槽 $E_{ii}$ | $c$（7），$0$（28） | $\eta>0$ 时吸引 |
| 视界 $I_8/8$ | $2$（7，对角方向），$2c$（28，相干方向） | 从不吸引 |
| $\rho^*$（$\eta=\tfrac12$） | $\tfrac7{16}$（1），$\tfrac{27\pm\sqrt{217}}{32}$（各 7），$\tfrac14$（20） | 鞍点，$\tfrac{27+\sqrt{217}}{32}\approx1.304$ |

一般的闭合帧不必逐个算谱。下面的判据只要找到一个扰动方向。

**判据。** 若有对称矩阵 $Z$ 满足 $\operatorname{Tr}(Z\rho)=0$ 且

$$
2\operatorname{Tr}(Z\sigma Z)>\tau\Bigl(\lVert Z_{\rm diag}\rVert^2+\tfrac1c\lVert Z_{\rm off}\rVert^2\Bigr),
$$

则 $DT$ 有大于 $1$ 的乘子。这里 $Z_{\rm diag}$、$Z_{\rm off}$ 是 $Z$ 的对角与非对角部分，范数是各元平方和的平方根。

证明如下。记二次型 $q(Z)=\langle Z,AZ\rangle-\langle Z,D_\eta^{-1}Z\rangle$，它正是判据两边之差除以 $\tau$。由 $\sigma^3=\tau\rho\sigma$ 得 $q(\sigma)=2\operatorname{Tr}(\rho\sigma)-\operatorname{Tr}(\rho\sigma)=\operatorname{Tr}(\rho\sigma)>0$；$\sigma$ 与 $Z$ 的交叉项是 $\langle A\sigma,Z\rangle-\langle\rho,Z\rangle=\operatorname{Tr}(\rho Z)=0$。所以 $q$ 在 $\sigma$ 与 $Z$ 张成的二维空间上正定。换元 $Z=D_\eta^{1/2}V$ 后，这说明对称算子 $D_\eta^{1/2}AD_\eta^{1/2}$ 在一个二维子空间上的瑞利商大于 $1$，由极小极大原理它至少有两个大于 $1$ 的特征值。$L$ 与它相似，去掉一个 $2$ 之后，$DT$ 还剩一个大于 $1$ 的乘子。

**结论（手工推导）。** $0<\eta<1$ 时，除八个对角槽外，每个闭合帧都至少有一个大于 $1$ 的乘子。

证明不需要第一节的分类，只要一个扰动方向：把两个带权重的槽一个放大、一个缩小。记 $B_{kl}=\sigma_{kl}\rho_{kl}$，它的对角元是 $\rho_{kk}^2$，非对角元是 $c\rho_{kl}^2$；再记 $b_k=\sum_lB_{kl}=(\rho\sigma)_{kk}$。对实向量 $z$，令 $W=\operatorname{diag}(z)$，$Z=W\sigma+\sigma W$，即 $Z_{kl}=(z_k+z_l)\sigma_{kl}$。用 $\sigma^2=\tau\rho$ 直接算得

$$
\operatorname{Tr}(Z\rho)=2\sum_kz_kb_k,\qquad 2\operatorname{Tr}(Z\sigma Z)-\tau\Bigl(\lVert Z_{\rm diag}\rVert^2+\tfrac1c\lVert Z_{\rm off}\rVert^2\Bigr)=4\tau\,z^{\!\top}Bz .
$$

算法是：括号里的量等于 $\sum_{k,l}(z_k+z_l)^2B_{kl}=2\sum_kz_k^2b_k+2z^{\!\top}Bz$；而 $\operatorname{Tr}(Z\sigma Z)=3\operatorname{Tr}(W\sigma W\sigma^2)+\operatorname{Tr}(W^2\sigma^3)=\tau\bigl(3z^{\!\top}Bz+\sum_kz_k^2b_k\bigr)$。

闭合帧不是对角槽，就至少有两个槽 $i\ne j$ 的权重为正。取 $z=e_i/b_i-e_j/b_j$，则 $\sum_kz_kb_k=0$，并且

$$
z^{\!\top}Bz=\frac{\rho_{ii}^2}{b_i^2}+\frac{\rho_{jj}^2}{b_j^2}-\frac{2c\rho_{ij}^2}{b_ib_j}\ \ge\ \frac{2\bigl(\rho_{ii}\rho_{jj}-c\rho_{ij}^2\bigr)}{b_ib_j}>0 .
$$

前一步是两个平方项的算术—几何平均不等式；后一步因为半正定给出 $\rho_{ij}^2\le\rho_{ii}\rho_{jj}$，而 $c<1$。所以判据成立。

这个方向还给出乘子的下界。$Z$ 与 $\sigma$ 在判据证明的二次型下没有交叉项，而 $\sigma$ 对应特征值 $2$，所以最大的乘子不小于 $Z$ 的瑞利商，即

$$
\lambda_{\max}\ \ge\ 1+\frac{2q}{q+1/b_i+1/b_j},\qquad q=z^{\!\top}Bz .
$$

右边不超过 $2$，因为 $B$ 各元非负给出 $z^{\!\top}Bz\le\sum_kz_k^2b_k$；所以去掉 $L$ 的那个特征值 $2$ 之后，这个下界仍然落在 $DT$ 的谱里。对 $\eta=\tfrac12$ 的 $\rho^*$，右边是 $\tfrac{134}{103}\approx1.3010$，真值是 $\tfrac{27+\sqrt{217}}{32}\approx1.3041$。

**各类闭合帧上的乘子（手工推导）。** 对第一节的各类闭合帧，失稳的乘子可以算出来，或者估得更准。

- 支撑上的对角元取两个以上的值。每个块的 $\rho_B$ 都满足 $L(\rho_B)=2\rho_B$，所以 $L$ 的特征值 $2$ 至少二重，$DT$ 有乘子 $2$。
- 支撑上的对角元恒为 $\delta=1/m$（$m\ge2$），且平谱，$\rho=I_m/m$。取支撑上对角、无迹的 $Z$，判据左边是 $(2/m)\lVert Z\rVert^2$，右边是 $(1/m)\lVert Z\rVert^2$。
- 两个特征值，$\lambda_+$ 的重数至少为二。设 $\Pi$ 为 $\lambda_+$ 的特征投影，取无迹的 $Z=\Pi Z\Pi\ne0$。这时 $\operatorname{Tr}(Z\rho)=\lambda_+\operatorname{Tr}Z=0$；判据左边为 $2(c\lambda_++\eta\delta)\lVert Z\rVert^2$，右边至多 $\tau\lVert Z\rVert^2/c$。由 $\tau\lambda_+=(c\lambda_++\eta\delta)^2$，判据化为 $c\lambda_+>\eta\delta$，而 $\lambda_+\lambda_-=(\eta\delta/c)^2$ 与 $\lambda_+>\lambda_-$ 正好给出它。乘子至少为 $2c\lambda_+/(c\lambda_++\eta\delta)$。
- 两个特征值，$\lambda_+$ 单重。这是 $x>0$ 的等幅块，记 $y=cx$。$m=2$ 时乘子为 $2/(1+y^2)=1/c$。$m\ge3$ 时，取分量和为零的向量 $v$，在 $Y_1=\operatorname{diag}(v)$ 与 $Y_2=v\mathbf 1^{\!\top}+\mathbf 1v^{\!\top}-2\operatorname{diag}(v)$ 张成的空间上
  $$
  L=\frac{1}{1+(m-1)y^2}\begin{pmatrix}2&2c(m-2)y\\ y&c\bigl(2+(m-4)y\bigr)\end{pmatrix}.
  $$
  闭合条件等价于 $1+(m-1)y^2=c\bigl(2+(m-2)y\bigr)$。代入后，特征多项式在 $1$ 处的值为
  $$
  -\frac{2y(1-c)}{c\bigl(2+(m-2)y\bigr)}<0,
  $$
  两个特征值都是实数，所以有一个大于 $1$。$m=8$、$\eta=\tfrac12$、$y=\tfrac37$ 时矩阵为 $\bigl(\begin{smallmatrix}7/8&9/8\\3/16&13/16\end{smallmatrix}\bigr)$，特征方程 $16\lambda^2-27\lambda+8=0$，这就是表中 $\rho^*$ 的七重鞍方向。

负根 $x<0$ 的等幅帧，大特征值落在 $m-1$ 维补空间上：$m\ge3$ 时属于第三种情形，$m=2$ 时与正根只差符号共轭。闭合可以精确成立，但在全空间里只有八个对角槽稳得住。

## 纯态的归宿

对角槽是唯一的稳定闭合帧，那么从一个纯态出发，轨道会落进哪一个槽？答案由最大的振幅决定：最大 $\lvert\psi_i\rvert$ 唯一时，轨道几何收敛到第 $i$ 个槽。并列时，轨道停在并列的那几个槽上，留下的相干由下文的等幅块决定。

**化为正矩阵的递推。** 对角符号矩阵 $S$ 满足 $D_\eta(SXS)=SD_\eta(X)S$，所以改变 $\psi$ 的符号不改变任何对角元，可设 $\psi\ge0$。$\psi_i=0$ 的行与列始终为零，可以去掉；设剩下 $d\le8$ 个坐标。$D_\eta$ 与对角矩阵的合同变换交换，$\Theta$ 对正倍数不敏感。记 $w_i=\psi_i^2$，$W=\operatorname{diag}(w)$，令

$$
K_0=J,\qquad A_n=D_\eta K_n,\qquad K_{n+1}=A_nWA_n ,
$$

则对 $n$ 归纳得 $\rho_n\propto\operatorname{diag}(\psi)\,K_n\,\operatorname{diag}(\psi)$。记 $a_l=w_lK_n(l,l)$，则 $\rho_n(l,l)=a_l/\sum_k a_k$。每个 $K_n$ 半正定，各元严格为正，因而 $K(a,b)^2\le K(a,a)K(b,b)$。下面反复用到 $K'=AWA$ 的元：$K'(a,b)=\sum_lw_lA(a,l)A(l,b)$，其中 $A(l,l)=K(l,l)$，$A(a,l)=cK(a,l)$（$a\ne l$）。

**成对锥。** 取 $w_i\ge w_j$。若 $K$ 半正定、各元非负，$K(i,i)\ge K(j,j)$，且对每个 $k\notin\{i,j\}$ 有 $K(i,k)\ge K(j,k)$，则 $K'=(D_\eta K)W(D_\eta K)$ 仍满足这些条件，并有余量

$$
K'(i,i)-K'(j,j)\ge(1-c^2)(w_i-w_j)K(i,i)^2,\qquad K'(i,k)-K'(j,k)\ge c(1-c)(w_i-w_j)K(i,k)K(i,i).
$$

证明先由半正定性与 $K(i,i)\ge K(j,j)$ 得 $0\le K(i,j)\le K(i,i)$。对角一式：$l\notin\{i,j\}$ 的项是 $c^2w_l\bigl(K(i,l)^2-K(j,l)^2\bigr)\ge0$；$l=i,j$ 两项合计 $w_iK(i,i)^2-w_jK(j,j)^2-c^2(w_i-w_j)K(i,j)^2$，把 $K(j,j)$ 与 $K(i,j)$ 都换成更大的 $K(i,i)$，得到 $(1-c^2)(w_i-w_j)K(i,i)^2$。非对角一式：$K'(i,k)-K'(j,k)=\sum_lw_lA(l,k)\bigl(A(i,l)-A(j,l)\bigr)$，$l\notin\{i,j\}$ 的项都非负；$l=i$ 项是 $w_icK(i,k)\bigl(K(i,i)-cK(i,j)\bigr)$，$l=j$ 项是 $w_jcK(j,k)\bigl(cK(i,j)-K(j,j)\bigr)$。按 $K(j,j)-cK(i,j)$ 的符号分两种情形。若 $cK(i,j)\ge K(j,j)$，$l=j$ 项非负，$l=i$ 项至少 $c(1-c)w_iK(i,k)K(i,i)$。若 $cK(i,j)<K(j,j)$，在 $l=j$ 项中用 $K(j,k)\le K(i,k)$，两项之和至少 $cK(i,k)\bigl[w_iK(i,i)-w_jK(j,j)-c(w_i-w_j)K(i,j)\bigr]\ge c(1-c)(w_i-w_j)K(i,k)K(i,i)$。余量非负，所以条件保持。

$K_0=J$ 满足每一对 $(1,l)$ 的条件。设 $\lvert\psi_1\rvert$ 最大，则对所有 $n$ 与 $l\ne1$ 有

$$
K_n(1,1)\ge K_n(l,l),\qquad K_n(1,k)\ge K_n(l,k)\ (k\notin\{1,l\}),\qquad a_1\ge a_l .
$$

正文所说的排序性质是它的直接推论：$\rho_n(i,i)/\rho_n(j,j)=(w_i/w_j)\,K_n(i,i)/K_n(j,j)\ge w_i/w_j$。特别地 $\rho_n(1,1)$ 是最大的对角元，$\rho_n(1,1)\ge1/d$。

**结论（手工推导）。** 设 $\lvert\psi_1\rvert$ 严格最大，$q_j=1-w_j/w_1$，

$$
\varepsilon_j=\min\Bigl\{\sqrt{1+\tfrac{(1-c^2)q_j}{8}}-1,\ \frac{(1-c)q_j}{2+6c}\Bigr\}.
$$

则对每个 $j\ne1$ 和每个 $n$，

$$
\rho_n(j,j)\le\frac{w_j}{w_1}(1+\varepsilon_j)^{-2n},
$$

所以 $\rho_n\to E_{11}$，收敛是几何的。下面的证明给出把 $8$ 换成支撑大小 $d$、把 $2+6c$ 换成 $2+(d-2)c$ 的常数；两项都随 $d$ 递减，所以上式成立。

证明的想法是追踪一对坐标 $(1,j)$ 的比例。对 $t>0$，带比例的锥要求 $K(1,1)\ge t^2K(j,j)$ 且 $K(1,k)\ge tK(j,k)$（$k\notin\{1,j\}$）。设 $\theta_n$ 是使 $K_n$ 落在其中的最大 $t$，则 $\theta_0=1$，由上面的排序 $\theta_n\ge1$。只需证明 $\theta_{n+1}\ge\theta_n(1+\varepsilon_j)$，因为 $\rho_n(j,j)/\rho_n(1,1)=(w_j/w_1)K_n(j,j)/K_n(1,1)\le(w_j/w_1)\theta_n^{-2}$。全部估计都在原坐标里做。记 $K=K_n$，$t=\theta_n$，$K'=K_{n+1}$，$q_j(t)=1-w_j/(t^2w_1)\ge q_j$。锥与半正定性给出

$$
K(j,j)\le K(1,1)/t^2,\qquad K(1,j)\le K(1,1)/t,\qquad K(j,k)\le K(1,k)/t .
$$

**对角比。** $K'(1,1)=w_1K(1,1)^2+c^2\sum_{l\ne1}w_lK(1,l)^2$，$K'(j,j)=w_jK(j,j)^2+c^2w_1K(1,j)^2+c^2\sum_{k\notin\{1,j\}}w_kK(j,k)^2$。由 $t^2K(j,k)^2\le K(1,k)^2$，后一和式被前一和式的对应项抵消，再用上面三式，

$$
K'(1,1)-t^2K'(j,j)\ge w_1K(1,1)^2-w_jt^2K(j,j)^2-c^2K(1,j)^2(t^2w_1-w_j)\ge(1-c^2)\,q_j(t)\,a_1K(1,1).
$$

另一方面，半正定性给出 $w_lK(1,l)^2\le K(1,1)a_l$，所以 $K'(1,1)\le K(1,1)\sum_la_l$，即 $a_1K(1,1)\ge\rho_n(1,1)K'(1,1)$。合起来，$K'(1,1)-t^2K'(j,j)\ge\delta K'(1,1)$，其中 $\delta=(1-c^2)q_j(t)\rho_n(1,1)\ge(1-c^2)q_j/d$。于是 $K'(1,1)/K'(j,j)\ge t^2/(1-\delta)\ge t^2(1+\delta)$。

**非对角比。** 取 $k\notin\{1,j\}$。$K'(1,k)-tK'(j,k)=\sum_lw_lA(l,k)\bigl(A(1,l)-tA(j,l)\bigr)$ 中 $l\notin\{1,j\}$ 的项都非负。$l=1$ 项是 $w_1cK(1,k)\bigl(K(1,1)-tcK(1,j)\bigr)$，括号至少 $(1-c)K(1,1)$；$l=j$ 项是 $w_jcK(j,k)\bigl(cK(1,j)-tK(j,j)\bigr)$。若 $cK(1,j)\ge tK(j,j)$，丢掉 $l=j$ 项即可。否则用 $K(j,k)\le K(1,k)/t$，两项之和至少 $cK(1,k)\bigl[w_1K(1,1)-w_jK(j,j)-cK(1,j)(tw_1-w_j/t)\bigr]$，方括号至少 $(1-c)(w_1-w_j/t^2)K(1,1)$。两种情形都给出

$$
K'(1,k)-tK'(j,k)\ge c(1-c)\,q_j(t)\,a_1K(1,k).
$$

再估计 $K'(1,k)=c\,a_1K(1,k)+c\,a_kK(1,k)+c^2\sum_{m\notin\{1,k\}}w_mK(1,m)K(m,k)$。这里 $a_k\le a_1$；对每一对 $(1,m)$ 用不带比例的锥得 $K(m,k)\le K(1,k)$；半正定性与 $w_m\le w_1$ 给出 $w_mK(1,m)\le\sqrt{a_m\,w_1K(1,1)}\le a_1$。和式共 $d-2$ 项，所以 $K'(1,k)\le c\bigl(2+(d-2)c\bigr)a_1K(1,k)$。合起来，$K'(1,k)/K'(j,k)\ge t/(1-\varepsilon')\ge t(1+\varepsilon')$，其中 $\varepsilon'=(1-c)q_j(t)/\bigl(2+(d-2)c\bigr)\ge(1-c)q_j/\bigl(2+(d-2)c\bigr)$。

两个比合起来，$K_{n+1}$ 落在比例为 $t\min\{\sqrt{1+\delta},\,1+\varepsilon'\}\ge\theta_n(1+\varepsilon_j)$ 的锥里，这就是所要的增益。最后，半正定性给出 $\lvert\rho_n(k,l)\rvert\le\sqrt{\rho_n(k,k)\rho_n(l,l)}$，所以 $(1,1)$ 以外的元都几何地趋于零。

**一个例子。** $\psi=(2,1,1,1,1,1,1,1)$、$\eta=\tfrac12$ 时，第一槽权重依次为 $\tfrac4{11},\ \tfrac{46}{95},\ \tfrac{20512}{30389},\dots\to1$。这里 $q_j=\tfrac34$，$\varepsilon_j=\sqrt{137/128}-1\approx0.0346$。

**最大振幅并列（手工推导）。** 设 $0<\eta<1$，最大的 $\lvert\psi_i\rvert$ 恰在 $m\ge2$ 个槽上取到，这些槽的集合记为 $M$。则轨道收敛到支在 $M$ 上的等幅块（$M$ 之外的元为零）

$$
\rho_\infty=\frac{(1-x_*)I_m+x_*J_m}{m},
$$

其中 $x_*$ 是 $\Phi_m$ 在 $[0,1]$ 里最大的不动点：$\eta\le\eta_c(m)$ 时是第一节二次方程的较大根，否则是 $0$。初态带符号时，$\rho_\infty$ 的 $(i,j)$ 元再乘以 $\psi_i\psi_j$ 的符号。

- 并列的槽之间不选边：交换 $M$ 中两个坐标与一拍交换，所以它们的对角元始终相等。
- $\eta\le\eta_c(m)$ 且（$m\ge3$ 或 $\eta<\tfrac12$）时，极限带相干；特别在滞后窗口 $\tfrac12<\eta<\eta_c(m)$ 里，平谱态 $I_m/m$ 与带相干的闭合帧在等幅线上都吸引，纯态落到带相干的那一个；$\eta=\eta_c(m)$（$m\ge3$）时两个根重合，这个闭合帧在等幅线上只从上方吸引，纯态仍落到它。
- 这个极限不是对角槽，所以它经不起扰动：稍微打破并列，轨道就落进振幅最大的那个槽。浮点迭代里舍入误差就足以打破并列，检验时要每拍把并列的槽重新对称化。

证明分五步。设 $\psi\ge0$，零分量已去掉。

1. 对称。交换 $M$ 中两个槽不改变 $\psi$，而一拍与置换的共轭交换，所以每个 $\rho_n$ 在 $M$ 的置换下不变：$M$ 上的对角元都等于同一个 $d_n$，$M$ 内的非对角元都等于同一个 $x_nd_n$，对 $l\notin M$，$\rho_n(i,l)$ 与 $i\in M$ 的选取无关。各元非负，$0\le x_n\le1$，$x_0=1$。
2. 相干比不低于 $x_*$。对 $i\ne j\in M$，记 $s=c^2\sum_{l\notin M}\rho_n(i,l)^2\ge0$，则
   $$
   (\sigma^2)_{ii}=d_n^2\bigl(1+(m-1)c^2x_n^2\bigr)+s,\qquad(\sigma^2)_{ij}=d_n^2\bigl(2cx_n+(m-2)c^2x_n^2\bigr)+s .
   $$
   两式之差是 $d_n^2(1-cx_n)^2\ge0$，分子、分母同加一个非负数不会使比值变小，所以 $x_{n+1}\ge\Phi_m(x_n)$。$\Phi_m$ 在 $[0,1]$ 上递增（见下文临界强度一节），由 $x_0=1\ge x_*$ 归纳得 $x_n\ge\Phi_m(x_*)=x_*$。
3. 聚点在 $M$ 外为零。取轨道的任一聚点 $\bar\rho$；它是闭合帧（下文单调量一节的推论）。取 $i\in M$、$j\notin M$。上面的成对锥对 $(i,j)$ 成立，取极限得 $\bar\rho(i,i)\ge(w_i/w_j)\,\bar\rho(j,j)$，以及对 $k\notin\{i,j\}$ 有 $\psi_j\,\bar\rho(i,k)\ge\psi_i\,\bar\rho(j,k)$。闭合帧与自己的对角部分交换，即 $\bigl(\bar\rho(i,i)-\bar\rho(j,j)\bigr)\bar\rho(i,j)=0$；$w_i>w_j$，所以 $\bar\rho(i,j)=0$（$\bar\rho(j,j)=0$ 时由半正定性同样得零）。再由第二个不等式，$M$ 外两个不同的槽 $j,k$ 之间 $\bar\rho(j,k)\le(\psi_j/\psi_i)\bar\rho(i,k)=0$。所以 $M$ 外的每个槽都与别的槽不相干。
4. $M$ 外没有权重。闭合方程 $\tau\rho=\sigma^2$ 的 $(i,i)$ 元是 $\tau\bar\rho(i,i)=\bar\rho(i,i)^2+c^2\sum_{l\ne i}\bar\rho(i,l)^2$，所以每个对角元都不超过 $\tau$；不与别的槽相干而权重为正的槽，对角元恰是 $\tau$。若 $M$ 外有这样一个槽 $j$，则 $\bar\rho(i,i)\le\tau=\bar\rho(j,j)$，与 $\bar\rho(i,i)\ge(w_i/w_j)\bar\rho(j,j)>\bar\rho(j,j)$ 矛盾。
5. 收尾。于是 $\bar\rho$ 是支在 $M$ 上的等幅块，相干比 $\bar x$ 是 $\Phi_m$ 的不动点；由第 2 步 $\bar x\ge x_*$，而 $x_*$ 是最大的不动点，所以 $\bar x=x_*$。聚点只有这一个，轨道收敛到它。

这个论证只用到成对锥、闭合帧的结构和单调量，不用收敛一节的文献结果。数值检验（`NUM`）：$200$ 个随机取的并列纯态（$m=2$ 至 $5$，各种强度，含滞后窗口），每拍对称化后的浮点迭代都收敛到上式，最大偏差 $7\times10^{-15}$。

## 对称保护：可迁的置换群

$\rho^*$ 在全空间里是鞍点。它失稳的七个方向有什么共同点？答案是它们都把某些槽和另一些槽区别对待；只要一个对称群不区别任何槽，$\rho^*$ 在它守住的态里就是吸引的。三位地址的平移群是这样的群里最顺手的一个，下面先给一般判据，再在平移群里把一拍算到底。

**协变性。** 一拍与带符号置换矩阵的共轭交换。置换把对角元换到对角元，符号矩阵把 $(i,j)$ 元乘以 $s_is_j$、不动对角元，所以它们与 $D_\eta$ 交换；$\Theta$ 与任何正交共轭交换。因此带符号置换的任一子群的不变态构成一拍下的不变集。在不变集内吸引的闭合帧，对保持该对称的扰动是稳定的。

**保护的精确条件（手工推导）。** 设 $G$ 是八个槽的一个置换群，$0<\eta<\eta_c(8)$，$\rho_+$ 是等幅线上较大根对应的闭合帧（$\eta=\tfrac12$ 时就是 $\rho^*$）。则 $\rho_+$ 在 $G$ 不变的态里的失稳方向恰有“$G$ 的轨道数减一”个。所以 $\rho_+$ 在 $G$ 不变的态里吸引，当且仅当 $G$ 在八个槽上可迁。

证明如下。对称矩阵在全体置换下分成三类：$I$ 与 $J$ 张成的两维；每个和为零的向量 $v$ 给出的 $Y_1(v)=\operatorname{diag}(v)$ 与 $Y_2(v)=v\mathbf 1^{\!\top}+\mathbf 1v^{\!\top}-2\operatorname{diag}(v)$，共 $7+7$ 维；对角元为零、每行和为零的矩阵，共 $20$ 维。$L$ 保持每一类，所以可以逐类看乘子。第一类里无迹的方向就是等幅线，较大根处的乘子小于 $1$。第三类里的 $Z$ 满足 $Z\mathbf 1=0$，两边都落在 $\lambda_-$ 的本征空间里，乘子是 $2c\lambda_-/(c\lambda_-+\eta/8)$，小于 $1$。第二类里，对每个 $v$，$L$ 在 $Y_1(v),Y_2(v)$ 上是同一个二阶矩阵，就是上文各类闭合帧乘子里第四种情形的那个；它有一个大于 $1$ 的本征值和一个小于 $1$ 的本征值，大于 $1$ 的本征方向是 $aY_1(v)+bY_2(v)$，系数 $a,b$ 与 $v$ 无关。置换 $g$ 把它送到 $aY_1(gv)+bY_2(gv)$，所以它是 $G$ 不变的，当且仅当 $v$ 是 $G$ 不变的。$G$ 不变且和为零的向量，就是在 $G$ 的每条轨道上取常值、总和为零的向量，共“轨道数减一”维。

例如，三位地址的平移群与八阶循环群都可迁，所以都保护 $\rho_+$。只平移后两位的四元群有两条轨道（首位为 $0$ 的四个槽与首位为 $1$ 的四个槽），留下一个失稳方向：两组槽之间的权重差每拍放大，$\eta=\tfrac12$ 时放大约 $1.304$ 倍。

**Walsh 对角化。** 取三位地址的平移群 $\mathbb Z_2^3$：$x\mapsto x\oplus a$。不变的对称矩阵形如 $\rho_{xy}=f(x\oplus y)$，在 Walsh 特征 $\chi_a(x)=(-1)^{a\cdot x}$ 下对角化：

$$
\rho=\frac18\sum_a\lambda_a\,\chi_a\chi_a^{\!\top},\qquad\sum_a\lambda_a=1,\quad\lambda_a\ge0 ,
$$

对角元恒为 $\tfrac18$。等幅线是其中平凡特征一档、其余七个特征另一档的那一条线。

**扇区内的一拍。** 本节记拍中谱为 $\mu_a=c\lambda_a+\tfrac{\eta}{8}$，其和为一。一拍化为谱上的映射

$$
\mu_a'=c\,\frac{\mu_a^2}{\sum_b\mu_b^2}+\frac{\eta}{8},\qquad \mu_a'-\mu_b'=\frac{c(\mu_a+\mu_b)}{\sum_d\mu_d^2}\,(\mu_a-\mu_b).
$$

第二式是间隙律：次序与并列都被保持；两对间隙之比每拍乘以两对之和的比，和较大的一对间隙相对长得更快。

**扇区内的闭合帧。** 闭合帧的谱只有两档（上档 $k$ 个特征）或者平谱（视界）。上档 $k\ge2$ 的在扇区内也不稳定：把上档内部拉开的扰动，乘子为 $2c\lambda_+/(c\lambda_++\eta/8)>1$。上档单重、取等幅线较大根的那一个在扇区内吸引：沿等幅线的乘子小于 $1$，把下档内部拉开的乘子是 $2c\lambda_-/(c\lambda_-+\eta/8)<1$。视界在扇区内的乘子是 $2c$（七个对角方向不在扇区里），所以恰在 $\eta>\tfrac12$ 时吸引。

$\eta=\tfrac12$ 的 $\rho^*$ 在扇区内的乘子为 $\tfrac7{16}$（一个）与 $\tfrac14$（六个）。按上面的判据，平移群可迁，所以七个失稳方向（乘子约 $1.304$）全都不在扇区里。闭合是靠对称守住的。

**收敛（手工推导）。** 设平移不变态的最大 Walsh 权重唯一。则轨道收敛，极限要么是视界，要么是以该特征为上档的两档闭合帧；$\eta\le\tfrac12$ 时极限不是视界。

证明如下。把八个拍中权重按大小编号，$\mu_1$ 最大，$\mu_8$ 最小。记 $d=\mu_1-\mu_8>0$，$r_j=(\mu_j-\mu_8)/(\mu_1-\mu_8)\in[0,1)$（$j\ge2$）。由间隙律

$$
r_j'=r_j\,\frac{\mu_j+\mu_8}{\mu_1+\mu_8}\le r_j\bigl(1-\kappa_jd\bigr),\qquad\kappa_j=1-r_j(0)>0,
$$

所以 $r_j$ 不增。若 $\sum_nd_n<\infty$，则 $d_n\to0$，轨道趋于视界。否则每个 $r_j\to0$。记 $R=1+\sum_{j\ge2}r_j$，$Q=1+\sum_{j\ge2}r_j^2$，直接计算得

$$
d'=\frac{c\,d\,\bigl(2+(8-2R)d\bigr)}{1+(8Q-R^2)d^2}.
$$

$R=Q=1$ 时右边是等幅线上的映射 $\phi(d)=cd(2+6d)/(1+7d^2)$（此时 $d=cx$）。于是 $d_{n+1}=\phi(d_n)+e_n$，$e_n\to0$。$\phi$ 连续，不动点只有有限个。若 $d_n$ 不收敛，取上下极限之间的一个非不动点 $p$。$\phi(p)>p$ 时，$n$ 充分大后，从 $p$ 以上不能一步落到 $p$ 以下（用 $\phi$ 递增）；$\phi(p)<p$ 时反过来。这与无穷次往返矛盾，所以 $d_n$ 收敛到 $\phi$ 的不动点。

再排除视界。$\eta<\tfrac12$ 时 $2c>1$，$d$ 很小时 $d'>d$。$\eta=\tfrac12$ 时，若 $d_n\to0$，由 $d'/d=1-O(d)$ 知 $\sum d_n=\infty$，于是 $R\to1$，此后 $d'/d=(1+3d)/(1+7d^2)>1$（$d$ 小），矛盾。

下表按 $m=8$ 汇总，$\eta_c$ 见下一节。

| 每拍强度 | 平移不变扇区内 | 全空间 |
|---|---|---|
| $\eta<\tfrac12$ | 视界排斥，八个单特征闭合帧吸引 | 只有八个对角槽吸引 |
| $\tfrac12<\eta<\eta_c$ | 视界与闭合帧都吸引 | 同上 |
| $\eta>\eta_c$ | 只剩视界 | 同上 |

## 临界强度与跃变

去相干越强，带相干的闭合帧越难维持。它在多强的去相干下消失，消失时是连续地淡出，还是一下子掉下去？

**临界强度。** 等幅块的二次方程有实根，当且仅当 $(m-2)^2c^2+8(m-1)c-4(m-1)\ge0$，即

$$
\eta\le\eta_c(m)=\frac{m}{\bigl(1+\sqrt{m-1}\bigr)^2},
$$

临界处的重根是 $x_c=\frac{m-2}{2(m-1)}$（两根之和为 $(m-2)/(m-1)$）。$m=8$ 时 $\eta_c=(16-4\sqrt7)/9\approx0.602$，$x_c=\tfrac37$。$m=5$、$m=10$ 时 $\eta_c$ 是有理数 $\tfrac59$、$\tfrac58$。$m=2,\dots,8$ 的 $\eta_c$ 依次约为 $0.5000,\ 0.5147,\ 0.5359,\ 0.5556,\ 0.5729,\ 0.5883,\ 0.6019$：块越大，带相干的闭合帧撑得住越强的去相干。换成秩 $k$ 投影上的权重 $w$，分支的端点恰在 $w=\tfrac12$，对每个 $m,k$ 都是；一叶之内这正是可分的边界（[J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)）。

**根的位置。** $\eta<\tfrac12$ 时一正一负，负根大于 $-1/(m-1)$，仍是合法的态。$\eta=\tfrac12$ 时两根为 $0$ 与 $(m-2)/(m-1)$。$\tfrac12<\eta<\eta_c(m)$（$m\ge3$）时有两个正根，线上较大的吸引、较小的排斥，平谱态也吸引，是双稳。$\eta>\eta_c(m)$ 时只剩平谱态。

**两种消失方式。** $m=2$ 时闭合条件是 $c^2x^2=2c-1$，相干在 $\eta\to\tfrac12$ 时连续地降到零。$m\ge3$ 时，相干在 $\eta_c(m)$ 处从 $x_c>0$ 直接掉到零，并在 $(\tfrac12,\eta_c)$ 上有滞后窗口。

**从等幅纯态出发。** 取 $x=1$。$\Phi_m$ 在 $[0,1]$ 上递增，其导数的符号同 $(1-cx)\bigl(1+(m-1)cx\bigr)$；又 $\Phi_m(1)<1$，所以 $x_n$ 单调下降。$\eta\le\eta_c(m)$ 时它收敛到较大根，否则收敛到 $0$。$m=8$、$\eta=\tfrac12$ 的精确轨道就是正文的 $1,\ \tfrac{10}{11},\ \tfrac{65}{74},\ \tfrac{44590}{51479},\dots\to\tfrac67$。并列之外还有较小分量的纯态，极限相同，见上文纯态一节。

## 一个只升不降的量

最大对角元、纯度都可以在一拍里下降，对角纯度也是。那么一般初态的轨道会不会一直绕圈、永不落定？不会：有一个量每拍都上升，只在闭合帧上停住。

**定义。** 对态 $\rho$，记 $\sigma=D_\eta\rho$，

$$
\Lambda(\rho)=\frac{\bigl(\operatorname{Tr}\sigma^3\bigr)^2}{\bigl(\operatorname{Tr}\rho\sigma\bigr)^3}.
$$

分母为正，因为 $\operatorname{Tr}\rho\sigma=c\operatorname{Tr}\rho^2+\eta\sum_i\rho_{ii}^2$。有理的态给出有理的 $\Lambda$。

**结论（手工推导）。** 设 $0<\eta<1$。则 $\Lambda(T_\eta\rho)\ge\Lambda(\rho)$，等号成立当且仅当 $\rho$ 是闭合帧。

证明分三步。

第一步是一个恒等式。对任意对称矩阵 $X,Y$，

$$
\operatorname{Tr}Y^3-\operatorname{Tr}X^3-3\operatorname{Tr}\bigl(X^2(Y-X)\bigr)=\operatorname{Tr}\bigl[(Y-X)(Y+2X)(Y-X)\bigr].
$$

展开两边即可验证。$X,Y$ 半正定时右边非负。

第二步是一个内积。$D_\eta$ 在对称矩阵上自伴且正定（对角矩阵上乘 $1$，零对角矩阵上乘 $c$），所以 $\langle U,V\rangle_\eta=\operatorname{Tr}\bigl(U\,D_\eta^{-1}V\bigr)$ 是内积，记其范数为 $\lVert\cdot\rVert_\eta$。于是 $\lVert\sigma\rVert_\eta^2=\operatorname{Tr}\rho\sigma$，$\Lambda(\rho)^{1/2}=\operatorname{Tr}\sigma^3/\lVert\sigma\rVert_\eta^3$。

第三步是比较。下一拍的拍中态是 $\sigma'=D_\eta(\sigma^2)/\tau$。取

$$
X=\frac{\sigma}{\lVert\sigma\rVert_\eta},\qquad Y=\frac{D_\eta(\sigma^2)}{\lVert D_\eta(\sigma^2)\rVert_\eta},
$$

两者都半正定，且 $\operatorname{Tr}X^3=\Lambda(\rho)^{1/2}$，$\operatorname{Tr}Y^3=\Lambda(T_\eta\rho)^{1/2}$。直接计算，

$$
\operatorname{Tr}(X^2Y)=\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},\qquad \operatorname{Tr}X^3=\frac{\langle D_\eta(\sigma^2),\sigma\rangle_\eta}{\lVert\sigma\rVert_\eta^3}\le\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},
$$

后一步是柯西–施瓦茨不等式。所以 $\operatorname{Tr}\bigl(X^2(Y-X)\bigr)\ge0$，由恒等式得 $\operatorname{Tr}Y^3\ge\operatorname{Tr}X^3$。等号要求柯西–施瓦茨取等，即 $D_\eta(\sigma^2)$ 与 $\sigma$ 成比例；两者归一到迹为一后相等，即 $\sigma'=\sigma$，也就是 $\rho$ 是闭合帧。

**推论（手工推导）。**

- 没有周期大于一的轨道。
- 换标号也回不来。带符号置换的共轭与 $D_\eta$ 交换，也不改变迹，所以 $\Lambda$ 在这类共轭下不变。如果一拍之后的态与原态只差一次槽的重排或变号，那么 $\Lambda$ 没有上升，原态已经是闭合帧，一拍之后与原态完全相同。
- 每条轨道的聚点都是闭合帧，相邻两拍之差趋于零。理由是 $\Lambda$ 连续、有界、沿轨道单调，在聚点处它不再上升。下一节把它加强为收敛。
- $\Lambda\le1$，等号只在八个对角槽上取到。理由是 $\operatorname{Tr}\rho\sigma-\operatorname{Tr}\sigma^2=c\eta\bigl(\operatorname{Tr}\rho^2-\sum_i\rho_{ii}^2\bigr)\ge0$，且 $\operatorname{Tr}\sigma^3\le(\operatorname{Tr}\sigma^2)^{3/2}$。
- $\Lambda\ge c^3/8$。理由是赫尔德不等式给出 $(\operatorname{Tr}\sigma^2)^3\le 8(\operatorname{Tr}\sigma^3)^2$，而 $\operatorname{Tr}\sigma^2\ge c\operatorname{Tr}\rho\sigma$，因为 $\operatorname{Tr}\sigma^2-c\operatorname{Tr}\rho\sigma=\eta\sum_i\rho_{ii}^2\ge0$。
- 几个取值：$m$ 个槽上的平谱态 $I_m/m$ 取 $1/m$，与 $\eta$ 无关；视界取 $\tfrac18$；$\eta=\tfrac12$ 的 $\rho^*$ 取 $\tfrac{32}{175}$；对角槽取 $1$。

**一种读法。** 一拍是三次型 $\operatorname{Tr}\sigma^3$ 在椭球 $\lVert\sigma\rVert_\eta=1$ 上的幂迭代：取梯度 $\sigma^2$，用 $D_\eta$ 换成该内积下的梯度，再归一。闭合帧恰是这个三次型在椭球上（半正定矩阵范围内）的临界点，对角槽是它的最大值点。

**闭合帧上的取值（手工推导）。** 闭合帧满足 $\sigma^3=\tau\rho\sigma$，所以在闭合帧上

$$
\Lambda=\frac{\tau^2}{\operatorname{Tr}\rho\sigma}=\frac{(\operatorname{Tr}\sigma^2)^3}{\operatorname{Tr}\sigma^3}.
$$

如果一个闭合帧是几块的直和 $\rho=\bigoplus_bw_b\rho_b$（各块占据互不相交的槽，$\rho_b$ 迹为一），那么每个 $\rho_b$ 自己也是闭合帧，权重是 $w_b=\tau/\tau_b$，并且

$$
\frac1{\Lambda(\rho)}=\sum_b\frac1{\Lambda(\rho_b)} .
$$

推导只有两步：按块比较 $\tau\rho=\sigma^2$ 得 $\tau w_b\rho_b=w_b^2\sigma_b^2$，取迹得 $w_b=\tau/\tau_b$；再把 $\operatorname{Tr}\rho\sigma=\sum_bw_b^2\operatorname{Tr}\rho_b\sigma_b=\tau^2\sum_b1/\Lambda(\rho_b)$ 代入。平谱态 $I_m/m$ 是 $m$ 个单槽的直和，所以取 $1/m$。

由此可以求出对角槽以外的闭合帧里 $\Lambda$ 的最大值：

$$
\Lambda_{\max}(\eta)=\begin{cases}\dfrac{2c^3}{3c-1},&\eta\le\tfrac12,\\[2ex]\dfrac12,&\eta\ge\tfrac12,\end{cases}
$$

前者由两个槽上带相干的闭合帧取到，后者由 $I_2/2$ 取到；$\eta=\tfrac12$ 时两式都是 $\tfrac12$。$\eta\le\tfrac12$ 时前一式不小于 $\tfrac12$：$\dfrac{2c^3}{3c-1}-\dfrac12=\dfrac{(c+1)(2c-1)^2}{2(3c-1)}\ge0$。证明分三种情形。

- 两块以上的直和：$1/\Lambda\ge2$。
- 单独一块且平谱：$1/m\le\tfrac12$。
- 单独一块且有两个本征值。设大本征值 $k$ 重、小本征值 $m-k$ 重，$\nu>1$ 是 $\sigma$ 的两个本征值之比。则 $\sigma$ 的本征值是 $\nu/(k\nu+m-k)$ 与 $1/(k\nu+m-k)$，
  $$
  \Lambda=\frac{c^3(1+\nu)^3}{k\nu^3+m-k},\qquad c=\frac{k\nu^2+m-k}{(k\nu+m-k)(\nu+1)} .
  $$
  一方面 $\Lambda\le\tau=c\,\frac{\nu+1}{k\nu+m-k}\le c$，第一步是柯西–施瓦茨不等式 $(\operatorname{Tr}\sigma^2)^2\le\operatorname{Tr}\sigma^3$，所以 $\eta>\tfrac12$ 时 $\Lambda<\tfrac12$（一般闭合帧上 $\tau\le c$ 何时成立、何时取等，完全刻画见 [J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)）。另一方面，记 $a=k$、$b=m-k$，直接展开得
  $$
  2(a\nu^3+b)(a\nu+b)-\bigl(2a\nu^2-(a+b)\nu+2b\bigr)(1+\nu)^2=2a(a-1)\nu^4+(2ab-3a+b)\nu^3+(2ab-3b+a)\nu+2b(b-1),
  $$
  右边在 $a,b\ge1$、$\nu>1$ 时非负，且只在 $a=b=1$ 时为零：$b=1$ 时前两项合成 $(a-1)\nu^3(2a\nu-1)$；$a=1$ 时后三项合成 $(b-1)(3\nu^3-\nu+2b)$；$a,b\ge2$ 时各系数都为正。左边第二项里的括号等于 $(3c-1)(k\nu+m-k)(\nu+1)$。$\eta\le\tfrac12$ 时 $3c-1>0$，两边除以它，这个不等式就是 $\Lambda\le2c^3/(3c-1)$，等号只在 $m=2$ 取到。

**例。** 取 $c=\tfrac9{10}$、$\rho=\tfrac25E_{11}\oplus\tfrac35J_7/7$。最大对角元一拍后从 $\tfrac25$ 降到 $\tfrac{1400}{4037}$，而 $\Lambda$ 逐拍约为 $0.448,\ 0.488,\ 0.592,\ 0.724$，一直上升。

## 每条轨道都落定，几乎都落进对角槽

上一节只说聚点是闭合帧。闭合帧可以成连续的一族，轨道会不会沿着这一族一直滑下去？不会。再问：既然除对角槽外的闭合帧都不稳，一般的初态是不是一定落进对角槽？几乎一定。

**每条轨道都收敛（手工推导，用到一条文献结果）。** 设 $0<\eta<1$。从任何态出发，$T_\eta^n\rho$ 收敛到单独一个闭合帧。

证明。沿用上一节的记号：$X_n=\sigma_n/\lVert\sigma_n\rVert_\eta$ 是椭球 $\lVert X\rVert_\eta=1$ 上的半正定点，$G_n=D_\eta(X_n^2)$，$X_{n+1}=G_n/\lVert G_n\rVert_\eta$，$f(X)=\operatorname{Tr}X^3$。证明分三步。

1. 上升量控制步长。上一节的恒等式连同 $\operatorname{Tr}(X_n^2X_{n+1})=\lVert G_n\rVert_\eta$、$\operatorname{Tr}X_n^3=\langle G_n,X_n\rangle_\eta$ 给出
   $$
   f(X_{n+1})-f(X_n)\ \ge\ 3\lVert G_n\rVert_\eta\bigl(1-\langle X_{n+1},X_n\rangle_\eta\bigr)=\tfrac32\lVert G_n\rVert_\eta\,\lVert X_{n+1}-X_n\rVert_\eta^2 ,
   $$
   而 $\lVert G_n\rVert_\eta\ge\langle G_n,X_n\rangle_\eta=f(X_n)\ge f(X_0)>0$。记 $\kappa=\tfrac32f(X_0)$。
2. 步长控制梯度。把 $f$ 延拓成零次齐次函数 $F(X)=\operatorname{Tr}X^3/\lVert X\rVert_\eta^3$，它在原点以外实解析，在椭球上等于 $f$。它在椭球上一点的梯度（按内积 $\langle\cdot,\cdot\rangle_\eta$）是 $3\bigl(G-\langle G,X\rangle_\eta X\bigr)$，范数是 $3\lVert G\rVert_\eta\sin\theta$，其中 $\theta$ 是 $G$ 与 $X$ 的夹角。而 $\lVert X_{n+1}-X_n\rVert_\eta=2\sin(\theta/2)\ge\sin\theta$，并且 $\lVert G\rVert_\eta\le1$，因为 $\lVert G\rVert_\eta^2=\operatorname{Tr}\bigl(X^2D_\eta(X^2)\bigr)\le\lVert X^2\rVert^2\le\lVert X\rVert^4\le\lVert X\rVert_\eta^4$，这里不带下标的范数是各元平方和的平方根。所以 $\lVert\nabla F(X_n)\rVert_\eta\le3\lVert X_{n+1}-X_n\rVert_\eta$。
3. 有限长度。取 $X_n$ 的一个聚点 $X^*$。由上一节，它是不动点，$f(X_n)$ 单调升到 $f^*=f(X^*)$。若某一拍 $f(X_n)=f^*$，由第 1 步，序列从此不动。否则记 $r_n=f^*-f(X_n)>0$。Łojasiewicz 梯度不等式（文献结果）说：实解析函数 $F$ 在 $X^*$ 附近满足 $\lvert F(X)-F(X^*)\rvert^{1-\vartheta}\le C\lVert\nabla F(X)\rVert_\eta$，其中 $C>0$、$\vartheta\in(0,1)$ 是常数（换一种内积只改变 $C$）。只要 $X_n$ 在这个邻域里，由 $t\mapsto t^\vartheta$ 的凹性和前两步，
   $$
   r_n^\vartheta-r_{n+1}^\vartheta\ \ge\ \vartheta\,r_n^{\vartheta-1}\bigl(f(X_{n+1})-f(X_n)\bigr)\ \ge\ \frac{\vartheta\kappa\lVert X_{n+1}-X_n\rVert_\eta^2}{C\lVert\nabla F(X_n)\rVert_\eta}\ \ge\ \frac{\vartheta\kappa}{3C}\lVert X_{n+1}-X_n\rVert_\eta .
   $$
   取 $N$ 使 $X_N$ 离 $X^*$ 足够近、$r_N$ 足够小，使 $\lVert X_N-X^*\rVert_\eta+\tfrac{3C}{\vartheta\kappa}r_N^\vartheta$ 小于邻域半径。归纳可知此后轨道不出这个邻域，并且 $\sum_{n\ge N}\lVert X_{n+1}-X_n\rVert_\eta\le\tfrac{3C}{\vartheta\kappa}r_N^\vartheta<\infty$。所以 $X_n$ 收敛到 $X^*$，$\rho_{n+1}=X_n^2/\operatorname{Tr}X_n^2$ 随之收敛，极限是闭合帧。

这里用到的 Łojasiewicz 梯度不等式是文献结果，未在本书形式化。出处是 S. Łojasiewicz，*Sur la géométrie semi- et sous-analytique*（1993），第 IV 节第 9 段（第 1592 页），[10.5802/aif.1384](https://doi.org/10.5802/aif.1384)；带常数 $C$ 的写法见 K. Kurdyka，*On gradients of functions definable in o-minimal structures*（1998），第 2 节（第 775 页），[10.5802/aif.1638](https://doi.org/10.5802/aif.1638)。用它证明幂迭代收敛到单独一点的做法，见 A. Uschmajew，*A new convergence proof for the higher-order power method and generalizations*（2015），第 3.1 节式 (15)，[arXiv:1407.4586v2](https://arxiv.org/abs/1407.4586v2)。

这个论证不给出速度；指数 $\vartheta$ 取决于极限点附近闭合帧的形状。落进对角槽的轨道最终按乘子 $c$ 几何收敛。

**过半必胜（手工推导）。** 设 $0<\eta<1$。如果某个槽的权重 $a=\rho_{ii}$ 超过 $\tfrac12$，那么它此后每拍都增大，并且几何地趋于 $1$：

$$
\rho'_{ii}-a\ \ge\ (2a-1)(1-c^2)\,a(1-a),\qquad 1-a_n\le(1-a_0)\bigl(1-(2a_0-1)(1-c^2)a_0\bigr)^n .
$$

证明。记 $\beta=\sum_{k\ne i}\rho_{ik}^2$。半正定给出 $\rho_{ik}^2\le a\rho_{kk}$，所以 $\beta\le a(1-a)$；去掉第 $i$ 行第 $i$ 列后剩下的块迹为 $1-a$，各元平方和至多 $(1-a)^2$。于是 $(\sigma^2)_{ii}=a^2+c^2\beta$，$\tau\le a^2+2c^2\beta+(1-a)^2\le1$，

$$
\rho'_{ii}-a\ \ge\ \frac{(a^2+c^2\beta)-a\bigl(a^2+2c^2\beta+(1-a)^2\bigr)}{\tau}=\frac{(2a-1)\bigl(a(1-a)-c^2\beta\bigr)}{\tau}\ \ge\ (2a-1)(1-c^2)a(1-a).
$$

$a$ 增大后 $(2a-1)a$ 不减，所以 $1-a_{n+1}\le(1-a_n)\bigl(1-(2a_0-1)(1-c^2)a_0\bigr)$。

门槛 $\tfrac12$ 不能再降：$I_2/2$ 的两个槽各占 $\tfrac12$，而它是闭合帧。用法也很直接：对有理初态做精确迭代，一旦某个对角元超过 $\tfrac12$，就证明了轨道落进那个槽。

**领先必胜（手工推导）。** 过半是很强的要求。其实领先得够多就行，而“够多”有一个明确的尺度：对手还能从其余的槽借到多少相干。设 $0<\eta<1$。记 $a=\rho_{ii}$，$b$ 为其余对角元里最大的一个，$w=1-a-b$ 为剩下各槽的总权重，

$$
\ell(\rho)=(a-b)-c^2w .
$$

若 $\ell(\rho)>0$，则轨道收敛到 $E_{ii}$，并且 $\ell$ 沿轨道不降：

$$
\ell(T_\eta\rho)\ \ge\ \ell(\rho)\,\frac{c^2+(1-c^2)(a+b)}{\tau}\ \ge\ \ell(\rho)\bigl(1+(1-c^2)\,a(1-a)\bigr).
$$

三个特例说明它管多宽。

- $a>\tfrac12$ 时 $\ell=(2a-1)+(1-c^2)w>0$，所以它包含过半必胜。
- 只有两个槽带权重时 $w=0$，条件就是 $a>b$：两个槽之间，对角元大的一定赢，不论去相干强弱、相干多大。
- $c$ 很小时条件接近 $a>b$：去相干很强，最大的对角元胜出。

证明。固定另一个槽 $j$，记 $b_j=\rho_{jj}$，$w_j=1-a-b_j$，$R$ 为 $i$、$j$ 以外的槽，$s_1=\sum_{k\in R}\rho_{ik}^2$，$s_2=\sum_{k\in R}\rho_{jk}^2$，$t=\sum_{k\in R}\rho_{kk}^2+2c^2\sum_{k<l,\ k,l\in R}\rho_{kl}^2$。这时 $(\sigma^2)_{ii}=a^2+c^2(\rho_{ij}^2+s_1)$，$(\sigma^2)_{jj}=b_j^2+c^2(\rho_{ij}^2+s_2)$，$\tau=a^2+b_j^2+2c^2(\rho_{ij}^2+s_1+s_2)+t$。直接计算，$\rho_{ij}^2$ 的系数恰好消掉：

$$
\tau\bigl[(1+c^2)\rho'_{ii}-(1-c^2)\rho'_{jj}-c^2\bigr]=a^2-b_j^2+c^2(1-c^2)s_1-c^2(1+c^2)s_2-c^2t .
$$

半正定给出 $s_2\le b_jw_j$；又 $R$ 里的对角元都不超过 $b$，所以 $t\le c^2w_j^2+(1-c^2)bw_j$。于是右边不小于 $a^2-f(b_j)$，其中

$$
f(x)=x^2+c^2(1+c^2)\,x(1-a-x)+c^4(1-a-x)^2+c^2(1-c^2)\,b(1-a-x).
$$

$f'(x)=(1-c^2)\bigl(2x+c^2w\bigr)\ge0$，所以 $f(b_j)\le f(b)=(b+c^2w)^2$。因此对每个 $j\ne i$，

$$
(1+c^2)\rho'_{ii}-(1-c^2)\rho'_{jj}-c^2\ \ge\ \frac{a^2-(b+c^2w)^2}{\tau}=\ell(\rho)\,\frac{a+b+c^2w}{\tau}.
$$

左边对 $j$ 取最小就是 $\ell(T_\eta\rho)$，因为 $\ell=(1+c^2)a-(1-c^2)b-c^2$；而 $a+b+c^2w=c^2+(1-c^2)(a+b)$。这是第一个不等式。再估计 $\tau$：

$$
\tau\le\sum_k\rho_{kk}^2+c^2\sum_{k\ne l}\rho_{kk}\rho_{ll}=c^2+(1-c^2)\sum_k\rho_{kk}^2\le c^2+(1-c^2)\bigl(a^2+b(1-a)\bigr)\le1 ,
$$

所以 $\bigl(c^2+(1-c^2)(a+b)\bigr)/\tau\ge1+(1-c^2)\bigl(a(1-a)+ab\bigr)$。这是第二个不等式。

收敛。$\ell_n$ 不降，所以 $\ell_n\ge\ell_0>0$，槽 $i$ 始终领先。又 $\ell\le(1+c^2)a-c^2\le1$，所以 $a_n\ge a_*=(\ell_0+c^2)/(1+c^2)>0$。有界的 $\ell_n$ 每拍至少乘以 $1+(1-c^2)a_n(1-a_n)$，所以 $\sum_na_n(1-a_n)<\infty$，于是 $a_n\to1$。这个证明不用单调量 $\Lambda$，也不用文献结果。

它还给出过渡期的上界。只要第 $0$ 拍到第 $N$ 拍槽 $i$ 都没有过半，就有 $a_*\le a_n\le\tfrac12$（$0\le n\le N$）和 $\ell_N\le\tfrac{1-c^2}2$，于是 $\ell_0\bigl(1+\tfrac12(1-c^2)a_*\bigr)^N\le\tfrac{1-c^2}2$。过半之后的速度由过半必胜给出。

例：下面三个槽的例子里 $a=\tfrac{10}{23}$（第三槽），$b=\tfrac9{23}$，$w=\tfrac4{23}$，$\ell=\tfrac{1-4c^2}{23}$。$\eta=\tfrac7{10}$ 时 $\ell=\tfrac{16}{575}>0$，第零拍就判定落进第三槽；$\eta=\tfrac12$ 时 $\ell$ 恰为零，要靠那里的两拍迭代。

**落进哪个槽随强度而变（手工推导）。** 取三个槽上的 $\rho=\tfrac1{23}\bigl(\begin{smallmatrix}9&6&3\\6&4&2\\3&2&10\end{smallmatrix}\bigr)$。$\eta=\tfrac12$ 时，两拍后的对角元是 $\tfrac{146691}{341344},\ \tfrac{9373}{170672},\ \tfrac{175907}{341344}$，第三槽过半，所以落进第三槽。$\eta=\tfrac3{10}$ 时，四拍后的对角元约为 $0.5168,\ 0.0605,\ 0.4227$（由精确分数计算），第一槽过半，所以落进第一槽。同一个初态，强度不同，归宿不同。直观上，去相干强时一拍几乎只看对角元，最大的对角元（第三槽，$\tfrac{10}{23}$）胜出；去相干弱时轨道先贴近最大本征矢对应的纯态，再由它的最大分量（第一槽）决定。领先必胜在 $c<\tfrac12$ 时从第零拍就判定第三槽；$c$ 更大时它不再适用，两种归宿的分界见本页末尾。

**几乎所有初态落进对角槽（手工推导，依赖上面的收敛结论）。** 设 $0<\eta<1$。按态空间上的勒贝格测度，几乎所有初态的轨道都收敛到八个对角槽之一；这里的态空间是迹为一的对称矩阵构成的 $35$ 维仿射空间里的半正定部分。八个吸引域都是开集，它们的并是满测度的开集。

证明分四步。

1. 一条引理，不需要可逆性。设 $g$ 是 $\mathbb R^n$ 的一个开集到 $\mathbb R^n$ 的连续可微映射，$p$ 是不动点，$Dg(p)$ 有一个模大于 $1$ 的本征值。则存在 $\delta>0$，使得轨道永远留在球 $B_\delta(p)$ 里的那些点构成零测集。

   证明：把空间分成 $E_u\oplus E_{cs}$，前者是模大于 $1$ 的本征值的广义本征空间之和，后者是其余的；$Dg(p)=B\oplus A$。取适配范数使 $\lvert Bv\rvert\ge\mu\lvert v\rvert$、$\lvert Au\rvert\le(1+\gamma)\lvert u\rvert$，其中 $\mu>1+\gamma$；整体范数取两个分量范数的较大者。取 $\varepsilon$ 满足 $\mu-\varepsilon>1+\gamma+\varepsilon$，再取 $\delta$ 使余项 $g(x)-p-Dg(p)(x-p)$ 在 $B_\delta(p)$ 上的利普希茨常数不超过 $\varepsilon$。对球里两点 $x,y$，记 $w=x-y$、$w'=g(x)-g(y)$，则 $\lvert w'_u\rvert\ge\mu\lvert w_u\rvert-\varepsilon\lVert w\rVert$，$\lvert w'_{cs}\rvert\le(1+\gamma)\lvert w_{cs}\rvert+\varepsilon\lVert w\rVert$。若 $\lvert w_u\rvert\ge\lvert w_{cs}\rvert$，则 $\lvert w'_u\rvert\ge(\mu-\varepsilon)\lvert w_u\rvert$ 且 $\lvert w'_{cs}\rvert<\lvert w'_u\rvert$：这个锥被映进自身，$u$ 分量每步至少放大 $\mu-\varepsilon>1$ 倍。所以两条永远留在球里的不同轨道，其初始点不可能满足 $\lvert w_u\rvert\ge\lvert w_{cs}\rvert$，否则它们的距离无界。于是这些点落在 $E_{cs}$ 的一个子集上的 $1$-利普希茨图像里。$E_{cs}$ 的维数小于 $n$，这样的图像是零测集。
2. 在正对角元的态上，一拍是局部微分同胚。记 $\mathcal X$ 为迹为一、$D_\eta\rho$ 正定的对称矩阵全体。它是开集，包含所有对角元全为正的态，并且 $T_\eta\mathcal X\subset\mathcal X$。在 $\mathcal X$ 的每一点，$DT(Y)=L(Y)-\operatorname{Tr}(L(Y))\,T_\eta\rho$。若 $DT(Y)=0$，则 $Z=D_\eta Y$ 满足 $\sigma Z+Z\sigma=\kappa\sigma^2$；$\sigma$ 正定时这个方程只有解 $Z=\kappa\sigma/2$，即 $Y=\kappa\rho/2$，而 $Y$ 无迹，所以 $Y=0$。于是 $T_\eta^n$ 在 $\mathcal X$ 上处处是局部微分同胚，零测集的原像是零测集。有某个对角元为零的态落在八个超平面里，本身是零测集。
3. 覆盖。对角槽是吸引的孤立不动点，所以其余闭合帧构成紧集 $\mathcal F'$。其中每一个都有大于 $1$ 的乘子（上文失稳结论）。对它用第 1 步，映射取 $T_\eta$，它在迹为一的对称矩阵全体上都有定义并且光滑：那里 $\operatorname{Tr}\sigma=1$，所以 $\tau\ge\tfrac18$，得到一个球和一个零测集。有限个这样的球 $B_1,\dots,B_M$ 盖住 $\mathcal F'$，相应的零测集记为 $K_1,\dots,K_M$。
4. 收尾。设对角元全为正的初态 $\rho_0$ 的轨道不收敛到对角槽。由收敛结论，它收敛到 $\mathcal F'$ 中一点。这一点在某个 $B_i$ 里，所以从某一拍 $n_0$ 起轨道留在 $B_i$ 里，即 $T_\eta^{n_0}\rho_0\in K_i$。这样的 $\rho_0$ 落在可数个零测集 $(T_\eta^{n})^{-1}(K_i)$ 的并里。

第 1 步的引理需要自己证。有零对角元的闭合帧（例如 $I_2/2$ 补零）处，线性化有零乘子，一拍在那里不是局部微分同胚；常见的中心稳定流形定理的陈述要求局部微分同胚，不能直接引用。上面的引理只取其中与测度有关的一半，用不着可逆。

**一个有理证书（手工推导）。** 由收敛结论和 $\Lambda$ 的单调性，轨道的极限 $\rho_\infty$ 满足 $\Lambda(\rho_\infty)\ge\Lambda(\rho_n)$。所以只要某一拍 $\Lambda(\rho_n)>\Lambda_{\max}(\eta)$，极限就只能是对角槽。例：$\eta=\tfrac12$ 时 $\Lambda_{\max}=\tfrac12$；上面三个槽的例子逐拍的 $\Lambda$ 约为 $0.368,\ 0.424,\ 0.477,\ 0.526$，第三拍后越过 $\tfrac12$。这个证书不指明是哪一个槽；过半必胜指明。

## 有效权重：一组相干的槽顶得上多大的对角元

领先必胜的尺度是 $c^2w$：对手至多能从其余的槽借到这么多。这个尺度从哪里来，还能不能再小？答案在一个量里：把一拍不归一化地迭代下去，看迹按什么速度增长。这个量夹在最大对角元与最大本征值之间，去相干越强越靠近前者；一组与外面没有相干的槽，就凭它参加竞争。本节设 $0<\eta<1$。

**定义。** 对半正定的 $R\ne0$，记 $Q(R)=(D_\eta R)^2$，这是不归一化的一拍：$T_\eta\rho=Q(\rho)/\operatorname{Tr}Q(\rho)$，并且 $Q(pR)=p^2Q(R)$。令

$$
G(R)=\lim_{n\to\infty}\bigl(\operatorname{Tr}Q^n(R)\bigr)^{1/2^n} .
$$

称 $G(R)$ 为 $R$ 的有效权重。极限存在：由 $Q(pR)=p^2Q(R)$，$\operatorname{Tr}Q^{n+1}(\rho)=\bigl(\operatorname{Tr}Q^n(\rho)\bigr)^2\,\tau(T_\eta^n\rho)$，所以对迹为一的 $\rho$，

$$
G(\rho)=\prod_{n\ge0}\tau\bigl(T_\eta^n\rho\bigr)^{1/2^{n+1}} ,
$$

而 $\tfrac18\le\tau\le1$，乘积收敛。由定义，$G(pR)=pG(R)$，$G(Q(R))=G(R)^2$；对迹为一的态，后一条就是 $G(\rho)^2=\tau(\rho)\,G(T_\eta\rho)$。闭合帧上 $\tau$ 逐拍不变，所以 $G=\tau$：对角槽是 $1$，$I_S/m$ 是 $1/m$，$\eta=\tfrac12$ 的 $\rho^*$ 是 $\tfrac27$。

**夹在最大对角元与最大本征值之间（手工推导）。** 对迹为一的 $\rho$，记 $\beta=\max_k\rho_{kk}$，$\lambda_{\max}$ 为最大本征值，则

$$
\max\{\beta,\ c^2\lambda_{\max}\}\ \le\ G(\rho)\ \le\ \min\{\lambda_{\max},\ c^2+(1-c^2)\beta\} .
$$

对角态的两端相等，$G=\beta$。$c\to1$ 时两端挤向 $\lambda_{\max}$，$c\to0$ 时挤向 $\beta$：没有去相干，竞争比的是最大本征值；去相干彻底，比的是最大对角元；中间的强度由 $G$ 插值。

证明。四条界各用一个在 $Q$ 下平方的量。

- $Q(R)_{kk}=\sum_l(D_\eta R)_{kl}^2\ge R_{kk}^2$，所以 $\operatorname{Tr}Q^n(\rho)\ge\rho_{kk}^{2^n}$，$G\ge\beta$。
- 记 $\Delta_R$ 为 $R$ 的对角部分，$D_\eta R=cR+\eta\Delta_R$。由 $0\preceq\Delta_R\preceq\lambda_{\max}(R)I$，$c\lambda_{\max}(R)\le\lambda_{\max}(D_\eta R)\le\lambda_{\max}(R)$，平方得 $c^2\lambda_{\max}(R)^2\le\lambda_{\max}(Q(R))\le\lambda_{\max}(R)^2$。迭代 $n$ 次，$c^{2(2^n-1)}\lambda_{\max}^{2^n}\le\lambda_{\max}(Q^n(\rho))\le\lambda_{\max}^{2^n}$；再用 $\lambda_{\max}\le\operatorname{Tr}\le8\lambda_{\max}$ 开 $2^n$ 次方，得 $c^2\lambda_{\max}\le G\le\lambda_{\max}$。
- 记 $\mu(R)=c^2\operatorname{Tr}R+(1-c^2)\max_kR_{kk}$，$t=\operatorname{Tr}R$，$b=\max_kR_{kk}$。由 $R_{kl}^2\le R_{kk}R_{ll}$，$\operatorname{Tr}Q(R)\le c^2t^2+(1-c^2)bt$，$Q(R)_{kk}\le c^2tR_{kk}+(1-c^2)R_{kk}^2\le c^2tb+(1-c^2)b^2$。两式合起来正好是 $\mu(Q(R))\le\bigl(c^2t+(1-c^2)b\bigr)^2=\mu(R)^2$。又 $\operatorname{Tr}R\le8\mu(R)$，所以 $G(\rho)\le\mu(\rho)=c^2+(1-c^2)\beta$。

**主导槽附近的展开（手工推导）。** 设 $R$ 的第一个对角元是 $a>0$，其余各元相对它都小：第一行的非对角元排成向量 $u$，其余各槽上的主子块记为 $\tilde R$，$\lvert u\rvert\le\varepsilon a$，$\operatorname{Tr}\tilde R\le\varepsilon a$。则对固定的 $c$，

$$
G(R)=a+\frac{c^2}{2-c^2}\,\frac{\lvert u\rvert^2}{a}+O(\varepsilon^3a) .
$$

同一个 $R$ 的最大对角元是 $a$，最大本征值是 $a+\lvert u\rvert^2/a+O(\varepsilon^3a)$：相干项的系数从 $0$ 到 $1$，$G$ 取的是 $c^2/(2-c^2)$。

证明。记 $g(R)=a+\kappa_0\lvert u\rvert^2/a$。不归一化的一拍把 $a$ 变成 $a^2+c^2\lvert u\rvert^2$，把 $u$ 变成 $c\bigl(au+(D_\eta\tilde R)u\bigr)$，把 $\tilde R$ 变成 $Q(\tilde R)+c^2uu^{\!\top}$。所以 $g(Q(R))=a^2+(1+\kappa_0)c^2\lvert u\rvert^2+O(\varepsilon^3a^2)$，而 $g(R)^2=a^2+2\kappa_0\lvert u\rvert^2+O(\varepsilon^4a^2)$。取 $\kappa_0=c^2/(2-c^2)$，两者只差 $O(\varepsilon^3a^2)$。一拍之后，相干与主导元之比从至多 $\varepsilon$ 变成至多 $c\varepsilon+O(\varepsilon^2)$，其余各槽的权重与主导元之比变成 $O(\varepsilon^2)$，所以沿着 $Q$ 的迭代，这个 $\varepsilon$ 按几何级数缩小。由 $G(Q(R))=G(R)^2$，

$$
\log G(R)=\log g(R)+\sum_{n\ge0}2^{-(n+1)}\Bigl(\log g\bigl(Q^{n+1}(R)\bigr)-2\log g\bigl(Q^n(R)\bigr)\Bigr) ,
$$

右边级数的各项依次是 $O(\varepsilon^3)$ 乘以一个几何级数，和是 $O(\varepsilon^3)$。

**直和的胜负（手工推导）。** 把槽分成几组，设各组之间没有相干：$\rho=\bigoplus_kR_k$，$R_k$ 是第 $k$ 组上的块，不必归一。各组各自演化，因为 $Q(\rho)=\bigoplus_kQ(R_k)$；$n$ 拍后第 $k$ 组的权重正比于 $\operatorname{Tr}Q^n(R_k)$，而

$$
\operatorname{Tr}Q^n(R_k)=\frac{G(R_k)^{2^n}}{G(\rho_k^{(n)})},\qquad \rho_k^{(n)}=\frac{Q^n(R_k)}{\operatorname{Tr}Q^n(R_k)} ,
$$

分母在 $\tfrac18$ 与 $1$ 之间。所以有效权重最大的一组拿走全部权重：若 $G(R_k)>G(R_j)$，$n$ 拍后第 $j$ 组与第 $k$ 组的权重之比不超过 $8\bigl(G(R_j)/G(R_k)\bigr)^{2^n}$，按双指数衰减。胜出的一组内部再按它自己的一拍落定；$G(\rho)=\max_kG(R_k)$。两组的有效权重相等时两组都留下：第 $k$ 组与第 $j$ 组的权重之比趋于 $\tau_j/\tau_k$，这里 $\tau_k$ 是第 $k$ 组自己那条轨道的极限（一个闭合帧）处的 $\tau$。

所以组与组之间比的是有效权重 $p_kG(\rho_k)$（$R_k=p_k\rho_k$），既不是总权重 $p_k$，也不是组里最大的对角元。各组都只有一个槽时 $G(R_k)=\rho_{kk}$，就是“最大的对角元胜出”。

例（有理，可以手验）：$c=\tfrac58$。两个槽上的 $\rho_B=\bigl(\begin{smallmatrix}1/2&2/5\\2/5&1/2\end{smallmatrix}\bigr)$ 是带相干的两槽闭合帧（$\sigma=\bigl(\begin{smallmatrix}1/2&1/4\\1/4&1/2\end{smallmatrix}\bigr)$，$\sigma^2=\tfrac58\rho_B$），所以 $G(\rho_B)=\tau=\tfrac58$。取三个槽上的 $\rho=\tfrac38E_{11}\oplus\tfrac58\rho_B$，对角元是 $\tfrac38,\ \tfrac5{16},\ \tfrac5{16}$：第一槽的对角元最大。但有效权重是 $\tfrac38$ 对 $\tfrac58\cdot\tfrac58=\tfrac{25}{64}$，第一槽输。逐拍看，第一槽与那一组的权重之比是 $\tfrac58\bigl(\tfrac{24}{25}\bigr)^{2^n}$：一拍后第一槽的权重是 $\tfrac{72}{197}$，已经低于 $\tfrac38$。分界在 $a=\tfrac58(1-a)$，即 $a=\tfrac5{13}$；对角元 $a$ 在 $\tfrac13$ 与 $\tfrac5{13}$ 之间的槽，对角元最大却输给相干的一对。

**领先必胜的尺度，和它的极限。** 设槽 $i$ 与其余的槽没有相干，权重为 $a$，其余的槽上是 $(1-a)\rho_B$。胜负恰由 $a$ 与 $(1-a)G(\rho_B)$ 的大小决定。上界给出 $(1-a)G(\rho_B)\le c^2(1-a)+(1-c^2)b=b+c^2w$（$b$、$w$ 如领先必胜中所记），所以 $\ell>0$ 时槽 $i$ 赢。这就是领先必胜在没有相干时的内容；领先必胜本身还管槽 $i$ 与其余的槽有相干的情形。

反过来，$c^2$ 不能换成一个对任意多个槽都成立的更小的常数。领先必胜的证明不依赖槽数；取 $\rho_B$ 为 $m$ 个槽上的等幅纯态，它的最大本征值是 $1$，下界给出 $G(\rho_B)\ge c^2$，所以 $a<c^2(1-a)$ 的槽必输。这时 $b=(1-a)/m$，$w=(1-a)(m-1)/m$，

$$
\frac{a-b}{w}=\frac{m\,a/(1-a)-1}{m-1} ,
$$

$m$ 增大时它趋于 $a/(1-a)$，可以任意接近 $c^2$。只有八个槽时对手至多七个槽，常数可以略小：浮点计算（`NUM`）里七个槽上等幅纯态的有效权重在 $c=0.3,\ 0.5,\ 0.7,\ 0.9$ 时约为 $0.1915,\ 0.3314,\ 0.5525,\ 0.8359$，对应的 $(a-b)/w$ 的分界约为 $0.0567,\ 0.2199,\ 0.4779,\ 0.8086$，而 $c^2$ 是 $0.09,\ 0.25,\ 0.49,\ 0.81$；对八个槽的随机搜索（`NUM`）没有找到超过这些分界仍然输掉的态。

**最强的判据（手工推导）。** 领先必胜可以写成 $\rho_{ii}>\mu(R)$：$R$ 是 $\rho$ 在其余各槽上的主子块，$\mu$ 是上面证上界时用的那个量。$\mu(R)$ 不小于 $G(R)$，而换成更小的 $G(R)$ 结论照样成立：只要 $\rho_{ii}>G(R)$，轨道就落进槽 $i$，槽数任意，并且比值 $r=\rho_{ii}/G(R)$ 超出 $1$ 的部分每拍至少乘以一个大于 $1$ 的固定倍数。只看 $\rho_{ii}$ 和 $R$ 的判据里，这是最好的一条：槽 $i$ 与其余的槽没有相干时，$\rho_{ii}\le G(R)$ 的槽 $i$ 不会胜出（上文直和的胜负）。所以给定 $\rho_{ii}$ 和 $R$，不论槽 $i$ 与其余的槽有怎样的相干，轨道都落进槽 $i$，当且仅当 $\rho_{ii}>G(R)$。

除了上面已有的性质，证明只需要再知道 $G$ 的一条：对半正定的 $X$、$X'$，

$$
\lvert G(X)-G(X')\rvert\ \le\ \lVert D_\eta^{1/2}(X-X')\rVert ,
$$

这里 $D_\eta^{1/2}$ 把非对角元乘以 $\sqrt c$，范数是各元平方和的平方根。由此 $G$ 连续，并且 $G(X+vv^{\!\top})\le G(X)+\lvert v\rvert^2$。

先证一个算子不等式。对半正定的 $X$ 记 $A=D_\eta X$，像线性化一节那样把“乘上 $A$ 再去相干”对称化：对称矩阵 $Y$ 送到 $\mathcal L_X(Y)=D_\eta^{1/2}M$，其中 $M=\tfrac12(AZ+ZA)$，$Z=D_\eta^{1/2}Y$。对内积 $\langle X,Y\rangle=\operatorname{Tr}XY$，$\mathcal L_X$ 自伴、半正定，$\langle Y,\mathcal L_X(Y)\rangle=\operatorname{Tr}(AZ^2)$。有 $\lVert M\rVert\le\lVert AZ\rVert$；$M_{jj}$ 是 $A$ 与 $Z$ 的第 $j$ 列的内积，所以 $M_{jj}^2\le(A^2)_{jj}(Z^2)_{jj}$。于是

$$
\langle Y,\mathcal L_X^2(Y)\rangle=c\lVert M\rVert^2+(1-c)\sum_jM_{jj}^2\ \le\ c\operatorname{Tr}(A^2Z^2)+(1-c)\sum_j(A^2)_{jj}(Z^2)_{jj}=\operatorname{Tr}\bigl(D_\eta(A^2)Z^2\bigr)=\langle Y,\mathcal L_{Q(X)}(Y)\rangle .
$$

记 $s(X)$ 为 $\mathcal L_X$ 的最大特征值。上式给出 $s(X)^2\le s(Q(X))$；又 $s(X)\le\lambda_{\max}(A)\le\operatorname{Tr}X$，所以 $s(X)^{2^n}\le\operatorname{Tr}Q^n(X)$，$s(X)\le G(X)$。再沿线段 $X_0=X+tY$（$Y=X'-X$，$0\le t\le1$）对 $t$ 求导，记作一点。$X_j=Q^j(X_0)$ 满足 $D_\eta^{1/2}\dot X_{j+1}=2\mathcal L_{X_j}(D_\eta^{1/2}\dot X_j)$，而 $s(X_j)\le G(X_j)=G(X_0)^{2^j}$，连乘得

$$
\lVert D_\eta^{1/2}\dot X_n\rVert\ \le\ 2^n\,G(X_0)^{2^n-1}\,\lVert D_\eta^{1/2}Y\rVert .
$$

令 $\Phi_n=\lVert D_\eta^{1/2}X_n\rVert^{1/2^n}$。由 $\operatorname{Tr}X_{n+1}\le\lVert D_\eta^{1/2}X_n\rVert^2\le(\operatorname{Tr}X_n)^2$，$\Phi_n\ge G(X_0)$，并且 $\Phi_n\to G(X_0)$。所以 $\lvert\dot\Phi_n\rvert\le\bigl(G(X_0)/\Phi_n\bigr)^{2^n-1}\lVert D_\eta^{1/2}Y\rVert\le\lVert D_\eta^{1/2}Y\rVert$。在线段上积分，令 $n\to\infty$，就得到那条性质。

现在证判据。记 $a=\rho_{ii}$，$g=G(R)$，$r=a/g$，$\lambda=\lambda_{\max}(R)$，$m$ 为其余的槽里带权重的槽数，$v$ 为槽 $i$ 与其余各槽的相干排成的向量，$x=c^2\lvert v\rvert^2$。不归一化的一拍把 $a$ 变成 $a^2+x$，把 $R$ 变成 $Q(R)+c^2vv^{\!\top}$，而 $G\bigl(Q(R)+c^2vv^{\!\top}\bigr)\le g^2+x$。$x$ 也有上界。设 $\psi$ 是 $R$ 的属于 $\lambda$ 的单位特征向量，$R\succeq\lambda\psi\psi^{\!\top}$ 给出 $R_{kk}\ge\lambda\psi_k^2$，所以 $\lambda_{\max}(D_\eta R)\ge c\lambda+(1-c)\sum_k\psi_k^2R_{kk}\ge c_m\lambda$，$c_m=c+\tfrac{1-c}m$；像上面证 $c^2\lambda_{\max}\le G$ 那样迭代，得 $g\ge c_m^2\lambda$。$\rho$ 半正定给出 $vv^{\!\top}\preceq aR$，所以 $\lvert v\rvert^2\le a\lambda$，$x\le\kappa ag$，$\kappa=(c/c_m)^2<1$。$a>g$ 时 $(a^2+x)/(g^2+x)$ 随 $x$ 递减，归一化又不改变比值，所以一拍之后的比值 $r'$ 满足

$$
r'\ \ge\ \frac{a^2+\kappa ag}{g^2+\kappa ag}=\frac{r(r+\kappa)}{1+\kappa r},\qquad r'-1\ \ge\ \frac{r+1}{1+\kappa r}\,(r-1)\ \ge\ \frac2{1+\kappa}\,(r-1) .
$$

所以 $r$ 趋于无穷（若某一拍 $R=0$，$\rho$ 已经是 $E_{ii}$）。又 $\operatorname{Tr}R\le mG(R)$，所以其余各槽的总权重至多是 $m/r$，趋于零，轨道收敛到 $E_{ii}$。这个证明不用闭合帧的分类，也不用收敛结论。它还给出过渡期的上界：从 $1<r_0<m$ 出发，至多 $\log\tfrac{m-1}{r_0-1}\big/\log\tfrac2{1+\kappa}$ 拍（向上取整）后 $r\ge m$，槽 $i$ 的权重不低于一半。

**判据的阶梯（手工推导）。** 用这条判据不必知道 $G(R)$ 的精确值，从上面逼近就行。令 $N_n(R)=\mu(Q^n(R))^{1/2^n}$，$S_n(R)=\lambda_{\max}(Q^n(R))^{1/2^n}$。$\mu$ 与 $\lambda_{\max}$ 在 $Q$ 下都不超过自己的平方，又都在 $\operatorname{Tr}R$ 的一个固定的正倍数与 $\operatorname{Tr}R$ 之间，所以两列都单调下降，极限都是 $G(R)$。于是只要有一个 $n$ 使 $\rho_{ii}>N_n(R)$ 或 $\rho_{ii}>S_n(R)$，轨道就落进槽 $i$；而 $\rho_{ii}>G(R)$ 时这样的 $n$ 一定存在。$N_0=\mu$，所以第一级就是领先必胜。两列互不包含：$R$ 是对角矩阵时 $S_n(R)$ 就是最大对角元，等于 $G(R)$，而 $R$ 有两个以上非零对角元时 $N_n(R)$ 严格更大；下面的例子里，$c=\tfrac12$ 时则是 $N_2$ 小于 $S_2$。

例：“落进哪个槽随强度而变”里三个槽的 $\rho$，看第三槽，$a=\tfrac{10}{23}$，$R=\tfrac1{23}\bigl(\begin{smallmatrix}9&6\\6&4\end{smallmatrix}\bigr)$。领先必胜管到 $c<\tfrac12$。算出 $23^2N_1(R)^2=81+52c^2+36c^4$，$N_1$ 的判据是 $36c^4+52c^2<19$，即 $c<0.5497$。$23^4N_2(R)^4=6561+6088c^2+8532c^4+7380c^6$，$N_2$ 的判据是 $7380c^6+8532c^4+6088c^2<3439$，即 $c<0.5885$。$S_2$ 的判据是 $399c^4+309c^2<133$，即 $c<0.5549$。$N_3$、$N_4$、$N_5$ 依次管到 $c<0.6021$、$c<0.6052$、$c<0.6058$；极限 $G$ 管到 $c<0.6059$，在 $c=0.6060$ 已经不成立（精确有理计算）。真正的换边更靠后：$c=0.6426$ 时轨道仍落进第三槽，$c=0.6427$ 时落进第一槽（精确有理计算）。所以 $c=0.6426$ 时 $\rho_{33}<G(R)$ 而第三槽仍然胜出：它与别的槽的相干帮了它。

**哪些级次可加。** 上面的证明用不着 $N_n(X+Y)\le N_n(X)+N_n(Y)$。这条不等式成立到哪一级，要看槽数：$N_1$、$N_2$ 对任意槽数都成立；两个槽上每个 $N_n$ 和 $G$ 都成立；三个槽上 $N_3$ 成立；四个以上的槽上，对每个 $0<c<1$，$G$ 和 $n\ge4$ 的每个 $N_n$ 都不成立；$N_3$ 在五个以上的槽上对每个 $0<c<1$ 不成立，在四个槽上对每个 $0<c<0.7107$ 不成立。下面记 $u=c^2$，$\ell_k(M)=u\operatorname{Tr}M+(1-u)M_{kk}$，于是 $\mu=\max_k\ell_k$；$A=D_\eta R$，$d_j=u+(1-u)\delta_{jk}$。

- 任意槽数（手工推导）。$N_1$、$N_2$ 是几个范数的最大值。$N_1(R)^2=\max_k\bigl(u\sum_{j,l}A_{jl}^2+(1-u)\sum_lA_{kl}^2\bigr)$，括号里是 $R$ 的各元的半正定二次型。$N_2(R)^4=\max_k\sum_{j,l}w_{jl}(A^2)_{jl}^2$，$w_{jl}=\tfrac12(d_j+d_l)u$（$j\ne l$），$w_{jj}=d_j$。取 $\gamma=u\mathbf 1+\tfrac{1-u}2e_k$，$\Gamma=\operatorname{diag}(\gamma)$，则 $j\ne l$ 时 $w_{jl}=\gamma_j\gamma_l$，而 $w_{jj}-\gamma_j^2\ge0$（$j\ne k$ 时是 $u(1-u)$，$j=k$ 时是 $\tfrac14(1-u)(3+u)$）。所以那个和等于 $\operatorname{Tr}\bigl(\Gamma^{1/2}A^2\Gamma^{1/2}\bigr)^2+\sum_j(w_{jj}-\gamma_j^2)\lvert Ae_j\rvert^4$：第一项是 $A\Gamma^{1/2}$ 的沙滕四范数的四次方，第二项是各列长度的四次方的非负组合。
- 两个槽（手工推导）。先证一条引理：设 $F$ 在半正定锥上凸、一次齐次，在锥去掉零点后的一个邻域里取正值、二阶连续可微，并且在 $Q$ 的像上梯度半正定；那么 $R\mapsto F(Q(R))^{1/2}$ 在半正定锥上凸。沿直线 $R+tH$ 记 $H'=D_\eta H$，$g(t)=F\bigl((A+tH')^2\bigr)$，$\Omega=\nabla F(A^2)$，则 $g'=2\operatorname{Tr}(\Omega AH')$，$g''\ge2\operatorname{Tr}(\Omega H'^2)$；柯西—施瓦茨不等式和欧拉恒等式 $\operatorname{Tr}(\Omega A^2)=g$ 给出 $g'^2\le4g\operatorname{Tr}(\Omega H'^2)\le2gg''$，所以 $\sqrt g$ 凸。从 $F=\ell_k$ 起逐级用它，只要每一级的梯度在 $Q$ 的像上半正定，$\ell_k(Q^n(R))^{1/2^n}$ 就全是凸函数，它们的最大值 $N_n$ 次可加，极限 $G$ 也次可加。设 $\Omega$ 是 $\ell_k(Q^n(\cdot))$ 在 $Q(R)$ 处的梯度，下一级在 $R$ 处的梯度就是 $\Omega'=D_\eta(A\Omega+\Omega A)$。翻转一个槽的符号不影响结论，所以设 $R_{12}\ge0$；记 $U$、$V$ 为 $A\Omega+\Omega A$ 与 $A\Omega-\Omega A$ 的 $(1,2)$ 元，则 $\det\Omega'=4\det A\det\Omega+(1-u)U^2-V^2$。所以只要证 $\Omega$ 的各元非负并且 $\lvert V\rvert\le(1-u)U$。$n=0$ 时 $\lvert V\rvert=(1-u)A_{12}$，$U=(1+u)A_{12}$。往上一级，设 $R=Q(W)$，$B=D_\eta W$，用 $B$、$\Omega'$ 算出的两个量是 $U'=c\operatorname{Tr}(B)\,U+2B_{12}(A_{11}\Omega_{11}+A_{22}\Omega_{22}+2A_{12}\Omega_{12})$ 和 $V'=c\,\tfrac{\operatorname{Tr}A}{\operatorname{Tr}B}\,V-2(1-u)B_{12}(A_{11}\Omega_{11}-A_{22}\Omega_{22})$；由 $\operatorname{Tr}A=\operatorname{Tr}B^2\le(\operatorname{Tr}B)^2$，$\lvert V'\rvert\le(1-u)U'$。
- 三个槽（手工推导，其中八份系数证书由精确有理计算核对，[证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/12563b4b3de75bda284092920d6d640e64f68d97/experiments/quantum-geometry/weight-ladder-slots.md)）。$\ell_k(Q^2(R))$ 的梯度在 $Q$ 的像上可以不半正定，$c=\tfrac1{20}$ 时有例子（[补充说明](https://github.com/the-omega-institute/trureturing-experiments/blob/1ef5f50c74f42f2a3d7d211237ee49db4067c198/experiments/quantum-geometry/weight-ladder-three-slot-gradient.md)），引理用不上。改为直接证 $\ell_k(Q^3(R))$ 的二阶变分非负。它是三个二次型的和，后两个非负；第一个只在一小块区域里可能为负，在那里由第二个补足。剩下的正定性归结为八个多项式的正性，各有一份系数证书。
- 四个以上的槽（手工推导，多项式恒等式和系数由[同一份程序](https://github.com/the-omega-institute/trureturing-experiments/blob/12563b4b3de75bda284092920d6d640e64f68d97/experiments/quantum-geometry/replay/weight-ladder-slots-certificate.py)核对）。让一个槽几乎占有全部权重：$X=\left(\begin{smallmatrix}1&\varepsilon v^{\!\top}\\\varepsilon v&R\end{smallmatrix}\right)$，$R$ 在其余三个槽上，各元很小。记 $q=c^2/2$，$A_0=D_\eta R$，$A_{j+1}=D_\eta(A_j^2)$，$\Pi_j=(\mathbf 1+A_{j-1})\cdots(\mathbf 1+A_0)$，沿轨道逐拍展开得 $G(X)=1+\varepsilon^2f(v,R)+O(\varepsilon^4)$，$f(v,R)=\sum_{j\ge0}q^{j+1}\lvert\Pi_jv\rvert^2$（$R=0$ 时就是主导槽附近的展开里的 $\tfrac{c^2}{2-c^2}\lvert v\rvert^2$）。$G$ 若次可加，$f$ 就必须是 $(v,R)$ 的凸函数。取 $v=(1,-c^2\delta,0)$，$R=\delta\left(\begin{smallmatrix}2&1&0\\1&2&1\\0&1&2\end{smallmatrix}\right)$，让 $v_3$、$R_{13}$、$R_{33}$ 分别以速度 $\tfrac12c^5\delta^2$、$-\tfrac12c^4(4-3c)\delta^2$、$1$ 变动，$f$ 的二阶导数是 $-\tfrac1{32}c^{13}(1-c)\bigl(2P_0+TcP_1\bigr)\delta^4+O(\delta^5)$，这里 $T=\tfrac1{1-q}$，$P_0=8+22c-18c^2-33c^3+27c^4$，$P_1=-12+12c+20c^2-12c^3-33c^4+27c^5$；$0<c<1$、$0\le T\le2$ 时括号恒为正（对 $T$ 是一次的，两端 $T=0,2$ 处的伯恩斯坦系数全为正）。所以 $\delta$ 小时 $f$ 不凸。$n\ge4$ 的 $N_n$ 有同样的展开，$T$ 换成 $1+q+\cdots+q^{n-4}+c^2q^{n-4}\le1+c^2$，另多出不带 $\varepsilon^2$ 的一项 $O(\delta^{2^n})$；步长取 $\delta^3$、$\varepsilon^2=\delta^5$ 时它可以忽略。这样得到的超出极小。大一些的例子：$c=\tfrac35$ 时，$X_1=\left(\begin{smallmatrix}10&4&4&-8\\4&11&-5&1\\4&-5&11&1\\-8&1&1&20\end{smallmatrix}\right)$ 与 $X_2=\left(\begin{smallmatrix}10&4&4&-8\\4&5&5&1\\4&5&5&1\\-8&1&1&20\end{smallmatrix}\right)$ 使 $G$ 和 $n\ge5$ 的每个 $N_n$ 在 $X_1+X_2$ 处的值大于在 $X_1$、$X_2$ 处的值之和，相对超出在 $n=5$ 时约 $1.9\times10^{-8}$，$n=7,\dots,13$ 时约 $2.3\times10^{-8}$（精确有理计算）。补空槽不改变 $N_n$ 和 $G$，所以槽数更多时也一样。$N_3$ 用另一种极限：给正定的 $M$ 添一个槽，权重是 $(2+\sigma)\tau$，与 $M$ 的相干是 $\tau(y+\sigma\tau y')$，$\sigma=0,\pm1$。设 $M$ 的第一个对角元在三拍以后严格最大。$\tau\to0$ 时，$\ell_1(Q^3(\cdot))$ 在 $\sigma=\pm1$ 处的两个值之和，减去 $\sigma=0$ 处的值的两倍，等于 $2\tau^4K(y',y)+O(\tau^5)$，$K$ 是由 $M$ 和 $c$ 决定的二次型；$K$ 有负方向时 $N_3$ 就不次可加。四个槽取 $M=\left(\begin{smallmatrix}1&\varepsilon&\zeta\\\varepsilon&2\varepsilon^2&\varepsilon^2\\\zeta&\varepsilon^2&2\varepsilon^2\end{smallmatrix}\right)$，$\zeta=-c\varepsilon^3+\nu\varepsilon^5$：$\varepsilon$ 小时 $K$ 的矩阵的行列式的主项是 $\nu$ 的二次多项式，对每个 $0<c<c_2$ 都有 $\nu$ 使它为负，$c_2=0.71071\ldots$ 是一个十五次整系数多项式在 $(0,1)$ 里的唯一根。五个槽取 $M=\left(\begin{smallmatrix}ff^{\!\top}+\varepsilon\mathbf 1&\varepsilon g\\\varepsilon g^{\!\top}&10\varepsilon\end{smallmatrix}\right)$，$f=(1,s,s)$，$g=(-2s,1,1)$：对每个 $\tfrac7{10}\le c<1$，$s<1$ 足够接近 $1$、$\varepsilon$ 足够小时 $K$ 有负方向。所以 $N_3$ 在四个槽上对每个 $0<c<c_2$ 都不次可加，在五个以上的槽上对每个 $0<c<1$ 都不次可加；$K$ 的公式和两个行列式在[同一份证明](https://github.com/the-omega-institute/trureturing-experiments/blob/12563b4b3de75bda284092920d6d640e64f68d97/experiments/quantum-geometry/weight-ladder-slots.md)里。

## 骨架：以八个槽为顶点的单纯形

闭合帧很多，各有各的乘子。它们之间有没有一张总图？有。把八个槽看成一个七维单纯形的八个顶点：每个闭合帧住在某一个面里，它的失稳方向不少于那个面的维数；去相干够强时，每个面里恰好一个闭合帧，失稳方向的个数恰好是面的维数。本节的失稳方向指大于 $1$ 的乘子，按重数计；设 $0<\eta<1$。

**面是不变集。** 取槽的一个非空子集 $S$。支在 $S$ 上的态（$S$ 以外的行与列为零）一拍之后仍支在 $S$ 上，面内的一拍就是 $|S|$ 个槽上的同一个映射。所以前面各节的结论在每个面里照样成立；$|S|=2$ 的面称为棱。

**失稳方向不少于面的维数（手工推导）。** 恰有 $m$ 个槽带权重的闭合帧，至少有 $m-1$ 个失稳方向。

证明沿用线性化与失稳判据一节的方向。设带权重的槽的集合为 $S$。对支在 $S$ 上、满足 $\sum_kz_kb_k=0$ 的实向量 $z$，取 $Z=W\sigma+\sigma W$（$W=\operatorname{diag}(z)$），那里算出 $\operatorname{Tr}(Z\rho)=0$，判据两边之差是 $4\tau\,z^{\!\top}Bz$，$B=\sigma\circ\rho$。$B$ 在 $S$ 上正定：$\sigma$ 在 $S$ 上的块是 $c\rho+\eta\Delta$，不小于 $\eta\min_{k\in S}\rho_{kk}$ 乘以单位阵；舒尔乘积定理给出 $B\succeq\eta\min_{k\in S}\rho_{kk}\cdot\Delta$（在 $S$ 上），而 $\Delta$ 在 $S$ 上正定。$z\mapsto Z$ 是单射（看 $Z$ 的对角元 $2z_k\rho_{kk}$），所以这些 $Z$ 张成 $m-1$ 维空间；连同 $\sigma$，判据证明里的二次型 $q$ 在一个 $m$ 维空间上正定（$\sigma$ 与每个 $Z$ 没有交叉项）。由极小极大原理，对称算子 $D_\eta^{1/2}AD_\eta^{1/2}$ 至少有 $m$ 个大于 $1$ 的特征值；去掉 $L$ 的那个特征值 $2$，$DT$ 至少还剩 $m-1$ 个。

**顶点与棱。** $m=1$ 就是对角槽，没有失稳方向。恰有一个失稳方向的闭合帧只能有两个槽带权重。两个槽 $i,j$ 上的闭合帧可以全部写出：对角元必须相等，相干 $r=\rho_{ij}$ 满足 $r=0$ 或 $c^2(2r)^2=2c-1$。

| 棱上的闭合帧 | 乘子（重数） | 失稳方向的个数 |
|---|---|---|
| $(E_{ii}+E_{jj})/2$ | $2$（1），$2c$（1），$c$（12），$0$（21） | $\eta>\tfrac12$ 时 $1$，$\eta<\tfrac12$ 时 $2$ |
| 带相干的两个（$\eta<\tfrac12$），$r=\pm\tfrac x2$，$c^2x^2=2c-1$ | $\tfrac1c$（1），$\tfrac{1-c}c$（1），$\tfrac{1\pm cx}2$（各 6），$0$（21） | $1$ |

所以恰有一个失稳方向的闭合帧，$\eta>\tfrac12$ 时是 $28$ 个 $(E_{ii}+E_{jj})/2$，$\eta<\tfrac12$ 时是 $56$ 个带相干的两槽帧（$\eta=\tfrac12$ 时两者重合，有一个乘子恰为 $1$）。它们是两个槽之间的鞍点。在这条棱上，领先必胜说对角元大的一方胜出；两边相等时对角元一直相等，轨道收敛到这条棱上对角元相等的闭合帧。

两槽闭合帧的推导：记对角元 $a,b$（$a+b=1$）。两个对角方程相减得 $(a-b)(\tau-1)=0$。$\tau=1$ 要求 $c^2r^2=ab$，而 $r^2\le ab$、$c<1$，只能 $ab=0$，那是对角槽。所以 $a=b=\tfrac12$；非对角方程 $r\tau=cr$ 给出 $r=0$ 或 $\tau=\tfrac12+2c^2r^2=c$。

**界面在鞍点处的形状（手工推导）。** 设 $\eta\ne\tfrac12$，$p$ 是槽 $1$、$2$ 这条棱上恰有一个失稳方向的闭合帧（上表）：$c<\tfrac12$ 时是 $(E_{11}+E_{22})/2$，$c>\tfrac12$ 时是带相干的两个之一。记 $d=\rho_{11}-\rho_{22}$，$u_k=\rho_{1k}$，$v_k=\rho_{2k}$（$k\ge3$），

$$
\Psi(\rho)=d+\kappa\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr),\qquad \kappa=\frac{2c^2}{2-c^2}\quad\bigl(c<\tfrac12\bigr),\qquad \kappa=\frac{2c^2}{2-c+c^2}\quad\bigl(c>\tfrac12\bigr) .
$$

则有常数 $\delta>0$ 和 $K$：$\rho$ 与 $p$ 的各元之差都不超过 $\varepsilon<\delta$ 时，$\Psi(\rho)>K\varepsilon^3$ 的态落进槽 $1$，$\Psi(\rho)<-K\varepsilon^3$ 的态落进槽 $2$。

所以槽 $1$ 与槽 $2$ 的吸引域的界面在 $p$ 处与超平面 $\rho_{11}=\rho_{22}$ 相切，到二阶是 $\Psi=0$：在鞍点附近，一个槽与第三方的相干按其平方的 $\kappa$ 倍折算成对角元。$\kappa$ 随 $c$ 从 $0$ 增到 $1$，两个式子在 $c=\tfrac12$ 处都等于 $\tfrac27$。$c<\tfrac12$ 时 $\kappa$ 就是有效权重在主导槽附近的展开里的系数（那里 $a=\tfrac12$）：到二阶，$\Psi$ 是去掉槽 $2$ 的主子块的有效权重减去去掉槽 $1$ 的主子块的有效权重，鞍点附近比的是两个槽各自连同第三方的有效权重。

证明。一拍的精确式是

$$
d'=\frac{d\,(\rho_{11}+\rho_{22})+c^2\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr)}{\tau} .
$$

在 $p$ 处 $\rho_{11}+\rho_{22}=1$，$\tau=\tfrac12$（$c<\tfrac12$）或 $\tau=c$（$c>\tfrac12$）；$\lambda=1/\tau$ 是上表里大于 $1$ 的那个乘子。$u'$ 与 $v'$ 的每一项都带一个 $u$ 或 $v$ 的因子；在 $p$ 处的系数，$c<\tfrac12$ 时给出 $u'=cu$、$v'=cv$，$c>\tfrac12$ 时给出 $u'=\tfrac12u+\beta v$、$v'=\tfrac12v+\beta u$，其中 $\beta=c\rho_{12}$，$\beta^2=\tfrac14(2c-1)$。两种情形都有 $\lvert u'\rvert^2-\lvert v'\rvert^2=s\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr)+O(\varepsilon^3)$，$s=c^2$ 或 $s=\tfrac14-\beta^2=\tfrac12(1-c)$。$\kappa$ 是方程 $c^2\lambda+\kappa s=\lambda\kappa$ 的解，所以

$$
\Psi'=\lambda\Psi+O\bigl(\varepsilon\lvert\Psi\rvert+\varepsilon^3\bigr) .
$$

记 $w$ 为第三方各槽的权重之和。第三方的对角元一拍之后是相干与第三方块的元的平方和除以 $\tau$，所以 $w'\le C\bigl(\lvert u\rvert^2+\lvert v\rvert^2+w^2\bigr)$。先走一拍：$w$ 变成 $O(\varepsilon^2)$，其余坐标仍是 $O(\varepsilon)$，而 $\Psi>K\varepsilon^3$ 在 $K$ 大、$\delta$ 小时保持（常数换一个）。此后用

$$
Y=\max\bigl\{\lvert\rho_{12}-p_{12}\rvert,\ \lvert u\rvert,\ \lvert v\rvert,\ \zeta\sqrt w\bigr\}
$$

量其余坐标的大小。$\rho_{12}$ 的偏差、$u$、$v$ 的乘子的模都小于 $1$（上表），$\zeta$ 取小，就有 $Y'\le\theta Y+C(Y^2+\Psi^2)$，$\theta<1$；又 $\lvert d-\Psi\rvert\le\kappa Y^2$。记 $M=\kappa+c^2/\zeta^2$，设 $\Psi>KY^3$。只要 $\Psi\le MY^2$，就有 $\Psi'\ge\lambda_1\Psi$、$Y'\le\theta_1Y$，$\lambda_1>1>\theta_1$：于是 $\Psi'>KY'^3$ 仍然成立，而 $\Psi/Y^2$ 每拍至少乘以 $\lambda_1/\theta_1^2>1$。所以有限拍之后 $\Psi>MY^2$，这时 $d\ge\Psi-\kappa Y^2>c^2Y^2/\zeta^2\ge c^2w$。这正是领先必胜的条件（$a=\rho_{11}$，$b=\rho_{22}$），轨道落进槽 $1$。$\Psi<-K\varepsilon^3$ 时交换两个槽。

浮点检验（`NUM`）：在 $c=0.2,\ 0.4,\ 0.6,\ 0.8$ 各取五个随机的偏离方向，用二分法定出界面上的 $d$，它与 $-\kappa\bigl(\lvert u\rvert^2-\lvert v\rvert^2\bigr)$ 之比在 $\varepsilon=3\times10^{-3}$ 时与 $1$ 相差不到百分之一，并随 $\varepsilon$ 减小而趋于 $1$。

**强去相干：骨架就是单纯形本身（手工推导）。** $\eta>\eta_c(8)$ 时，闭合帧恰是 $255$ 个 $I_S/|S|$（$S$ 取遍槽的非空子集，$I_S$ 是 $S$ 上的单位阵补零），每个面一个，位于面的重心。$I_S/|S|$ 恰有 $|S|-1$ 个失稳方向，等于面的维数。按面的维数从零到七，它们有 $8,\ 28,\ 56,\ 70,\ 56,\ 28,\ 8,\ 1$ 个：八个槽是汇，视界 $I_8/8$ 是源。等号 $\eta=\eta_c(8)$ 处多出 $128$ 个：$x=\tfrac37$ 的八槽等幅闭合帧及其对角符号共轭，它们各有一个乘子恰为 $1$。

证明。第一节的二次式 $k\mu^2-m\mu+(m-k)\eta^2/c^2=0$ 有实根，当且仅当 $\eta/c\le m/\bigl(2\sqrt{k(m-k)}\bigr)$。右边在 $m\le8$、$1\le k\le m-1$ 上的最大值是 $4/\sqrt7$，在 $m=8$、$k=1$ 或 $7$ 处取到；而 $\eta/c>4/\sqrt7$ 正是 $\eta>\eta_c(8)$。这时每一块都只有一个特征值，闭合帧是对角矩阵；对角的闭合帧满足 $\rho_{kk}^2=\tau\rho_{kk}$，在支撑上取常值。乘子直接算：对任何 $\eta$，$I_S/|S|$（$|S|=m$）的乘子是

| 方向 | 乘子 | 个数 |
|---|---|---|
| $S$ 内的对角方向（无迹） | $2$ | $m-1$ |
| $S$ 内的相干方向 | $2c$ | $m(m-1)/2$ |
| $S$ 与外面之间的相干方向 | $c$ | $m(8-m)$ |
| 其余 | $0$ | $(8-m)(9-m)/2$ |

$\eta\ge\tfrac12$ 时只有第一行大于 $1$（$\eta=\tfrac12$ 时第二行恰为 $1$）。

**给定一个闭合帧，究竟有几个方向会失稳（手工推导）？** 设 $0<c<1$。在布居为正的槽之间，把 $\rho_{ij}\ne0$ 的两槽相连。若图有 $q$ 个连通分量，归一化后 $35$ 个乘子都在 $[0,2]$，恰有 $q-1$ 个等于 $2$。这正是各分量之间的相对权重。令 $Z=I-c\sigma/\tau$，闭合方程给出 $\sigma Z=(1-c)\operatorname{diag}\rho$。在每个活跃分量上布居恒为 $\delta>0$，故 $Z^{-1}=\sigma/((1-c)\delta)$。逐列的加权柯西–施瓦茨不等式给出 $\operatorname{Tr}(ZY^2)\ge(1-c)\sum_iY_{ii}^2$，代入线性化的 Rayleigh 商即得上界 $2$。取等迫使每列 $Ye_i$ 与 $\sigma e_i$ 平行，$Y$ 对称又使相连两槽的倍数相同，故输入扰动在每个分量上是该块 $\rho$ 的一个倍数，去掉共同缩放便剩 $q-1$ 维。

每个含 $m>1$ 个槽的连通分量有 $\sigma=aP+b(I-P)$，其中 $a>b>0$，$P$ 是秩 $k$ 的等对角投影。写 $r=2(1-c)\delta/\tau$。该块对未归一化导数 $L$ 的失稳方向数 $u$ 和单位乘子重数 $z$ 的贡献为

$$
u=\frac{k(k+1)}2+(m-1)+\mathbf1_{r>1},\qquad z=k(m-k)-(m-1)+\mathbf1_{r=1}.
$$

为看出 $m-1$ 从何而来，先只保留去相干中的 $cI$ 项。因 $a+b=\tau/c$，高谱空间内部已有 $k(k+1)/2$ 个乘子大于一，高低两空间之间有 $k(m-k)$ 个等于一。把对角项加回去，并将 $(P_{ij}^2)$ 正交对角化。它的行和为 $p$，块又连通，故与常数向量正交的单位本征向量 $x$ 的本征值 $\theta<p$。对角项沿 $\operatorname{diag}x$ 添一个秩一正项，它在高低两空间之间那一方向上的系数平方正比于 $2(p-\theta)>0$，恰使一个单位乘子转为失稳。常数方向对应的二维空间由 $P,I-P$ 张成，径向乘子是 $2$，由迹得两乘子之和为 $2+r$，另一个便是 $r$。再把各分量拼回去，每个活跃单槽贡献一个 $2$。对两个不同分量的特征值 $\alpha,\beta$，它们之间的扰动给出乘子 $c(\alpha+\beta)/\tau$，重数为两者重数的乘积。涉及空槽的乘子均小于一。将这些贡献相加，再从失稳数扣去一个径向的 $2$，即得归一化后的计数。例如取五槽连通块，$P=J_5/5$，其余三槽空。$c=5/11$ 时比值 $a/b=3/2$ 与 $8/3$ 都给出闭合帧，$r$ 分别为 $132/125$ 与 $48/55$，失稳方向分别有五个和四个。[五槽算例的精确惯性复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-fixed-frame-census/check_census.py)

**带符号的计数（手工推导，用到一条文献结果）。** 设 $0<\eta<1$，并且每个闭合帧都没有等于 $1$ 的乘子。那么闭合帧只有有限个，把失稳方向数为 $u$ 的闭合帧记作 $(-1)^u$，总和是

$$
\sum_{\rho}(-1)^{u(\rho)}=1 .
$$

强去相干时这就是 $8-28+56-70+56-28+8-1=1$。它说明 $\eta$ 变动时闭合帧不能单个地出现或消失：新的闭合帧只能成对出生，一对里的失稳方向数差一个奇数。

证明。一拍对任何迹为一的实对称矩阵 $X$ 都有定义，不要求半正定：$\sigma=D_\eta X$ 的迹是 $1$，所以 $\tau=\operatorname{Tr}\sigma^2\ge\tfrac18$，而 $\sigma^2/\tau$ 总是态。于是 $T_\eta$ 把迹为一的实对称矩阵构成的 $35$ 维仿射空间光滑地映进态的集合 $K$，不动点都在 $K$ 里。取以 $I_8/8$ 为心、把 $K$ 包在内部的闭球 $B$。对 $0\le s\le1$，映射 $X\mapsto X-\tfrac18I_8-s\bigl(T_\eta X-\tfrac18I_8\bigr)$ 在 $B$ 的边界上没有零点，因为 $\tfrac18I_8+s\bigl(T_\eta X-\tfrac18I_8\bigr)$ 属于 $K$。由同伦不变性，$X\mapsto X-T_\eta X$ 在 $B$ 上的布劳威尔度等于 $s=0$ 时的度，即 $1$。零点就是闭合帧；没有等于 $1$ 的乘子时，每个零点都是正则的，因而孤立，$K$ 紧，所以只有有限个，度等于各零点处 $\det(I-DT)$ 的符号之和。$\det(I-DT)=\prod_i(1-\lambda_i)$，乘积取遍 $35$ 个乘子，按重数计。乘子都是实数，每个大于 $1$ 的乘子贡献一个负号，所以它的符号是 $(-1)^u$；这里 $u$ 按重数计。

这里用到的布劳威尔度的两条性质（同伦不变性；零点都正则时，度等于各零点处雅可比行列式的符号之和）是文献结果，未在本书形式化。出处是 K. Deimling，*Nonlinear Functional Analysis*（1985），第 1 章第 1 至 3 节，[10.1007/978-3-662-00547-7_1](https://doi.org/10.1007/978-3-662-00547-7_1)。

**闭合帧成对出生（手工推导）。** 设 $\eta_c(4)<\eta<\eta_c(8)$，并且 $\eta$ 不等于 $\eta_c(5)$、$\eta_c(6)$、$\eta_c(7)$；这里 $\eta_c(4)=2/(2+\sqrt3)\approx0.536$。这时闭合帧可以全部列出。除了 $255$ 个 $I_S/|S|$，其余的每一个都由一个带相干的等幅块和一个平谱部分拼成：在 $m$ 个槽上（$m\ge5$ 且 $\eta<\eta_c(m)$）取等幅块，$x$ 取两个正根 $x_+>x_-$ 之一，再取一个对角符号共轭；在其余 $8-m$ 个槽里任取 $f$ 个放平谱部分，$f$ 可以是零；两部分的对角元由第一节的 $\delta=\tau\mu/(c\mu+\eta)^2$ 与 $\tau$ 定出。闭合帧共

$$
255+256\sum_{m\ge5,\ \eta<\eta_c(m)}\binom8m
$$

个；它的失稳方向数是

$$
u=m-1+2f\quad(x=x_+),\qquad u=m+2f\quad(x=x_-).
$$

| $\eta$ 的范围 | 闭合帧的个数 |
|---|---|
| $\eta>\eta_c(8)\approx0.602$ | $255$ |
| $\eta_c(7)<\eta<\eta_c(8)$，$\eta_c(7)\approx0.588$ | $511$ |
| $\eta_c(6)<\eta<\eta_c(7)$，$\eta_c(6)\approx0.573$ | $2559$ |
| $\eta_c(5)<\eta<\eta_c(6)$，$\eta_c(5)=\tfrac59$ | $9727$ |
| $\eta_c(4)<\eta<\eta_c(5)$ | $24063$ |

每个临界强度 $\eta_c(m)$ 处，$x_+$ 与 $x_-$ 两支从重根 $x=(m-2)/\bigl(2(m-1)\bigr)$ 分开，失稳方向数差一，在带符号的计数里相消；所以总和一直是 $1$，与上面带符号的计数一致。

证明。先看有哪些块。$\eta>\eta_c(4)$ 即 $\eta/c>2/\sqrt3$。第一节的二次式对较大特征值重数 $k$、块的大小 $m$ 有实根，当且仅当 $\eta/c\le m/\bigl(2\sqrt{k(m-k)}\bigr)$；$m\le8$、$2\le k\le m-2$ 时右边至多是 $2/\sqrt3$（在 $m=8$、$k=2$ 或 $6$ 处取到），所以这样的块不出现。$k=m-1$ 的块要求较大特征值与对角值之比 $\mu>\eta/c$，而 $\eta>\tfrac12$ 时 $(m-1)\mu^2-m\mu+\eta^2/c^2=0$ 的两个根都小于 $\eta/c$，也不出现。剩下 $k=1$，即等幅块，要求 $\eta\le\eta_c(m)$；$\eta>\eta_c(4)$ 时只有 $m\ge5$ 可以，两个这样的块放不进八个槽。平谱块与单点的对角元都是 $\tau$，合成一个平谱部分。个数是 $\binom8m\cdot2\cdot2^{m-1}\cdot2^{8-m}=256\binom8m$：选槽、选根、选符号、选平谱部分。

再数失稳方向。$L$ 保持以下各类方向，逐类看乘子。

- 等幅块内部：对称保护一节的第二类给出 $m-1$ 个大于 $1$ 的乘子；等幅线方向在 $x_+$ 处小于 $1$，在 $x_-$ 处大于 $1$；第三类小于 $1$。
- 平谱部分内部与两部分之间搬权重：$L$ 在这些方向上的特征值 $2$ 共 $f+1$ 重（等幅块的 $\rho_B$、平谱部分的单位阵、平谱部分里的无迹对角方向），去掉 $\rho$ 本身那一个，$f\ge1$ 时剩 $f$ 个；平谱部分内的相干方向乘子是 $2c<1$。
- 平谱槽与等幅块之间的相干：设 $\xi$ 是块内 $\sigma$ 的本征矢，本征值为 $s$，方向 $e_k\xi^{\!\top}+\xi e_k^{\!\top}$ 的乘子是 $c(1+s/\tau)$。$\xi$ 取等幅方向时它等于 $c\bigl(1+\mu/(c\mu+\eta)\bigr)$，大于 $1$ 当且仅当 $\mu>\eta^2/c^2$；$\eta>\tfrac12$ 时两个根都满足，共 $f$ 个。$\xi$ 与等幅方向正交时它等于 $c+\eta/(c\mu+\eta)$，因 $\mu>1$ 而小于 $1$。
- 涉及没有权重的槽的方向：乘子是 $c$、$c\lambda_\pm/(c\lambda_\pm+\eta\delta)$ 或 $0$，都小于 $1$。

合计 $m-1+2f$，取 $x_-$ 时多一个。各类乘子在所设的 $\eta$ 上都不等于 $1$，所以带符号的计数的条件成立。

**去相干变弱时。** $\eta$ 降到 $\eta_c(m)$ 以下，$m$ 个槽的面里出现带相干的闭合帧；降到 $\tfrac12$ 以下，$2c>1$，$I_S/|S|$ 多出 $m(m-1)/2$ 个失稳方向。这时失稳方向恰为 $m-1$ 个的位置由带相干的等幅帧接手：等幅块取较大根的闭合帧，连同它的对角符号共轭（共 $2^{m-1}$ 个），在 $\eta<\eta_c(m)$ 时恰有 $m-1$ 个失稳方向。原因是：对称保护一节的三类方向里，只有第二类的 $m-1$ 个方向失稳；块与外面之间的相干方向的乘子是 $c\lambda_\pm/(c\lambda_\pm+\eta\delta)$，小于 $1$。$m=8$、$\eta=\tfrac12$ 时就是 $\rho^*$ 的七个失稳方向。$\tfrac12<\eta<\eta_c(m)$ 时等幅线上还有较小的正根，它给出的闭合帧有 $m$ 个失稳方向，多出的一个沿等幅线。$\eta$ 降到 $\eta_c(4)$ 以下，出现连续的闭合帧族（第一节的秩二块，由闭合的等边八边形参数化），闭合帧不再是有限个，上面带符号的计数要换成对连续族成立的形式，本页没有做。

## 一般的去相干：分不开的才留得住

前面各节的去相干对所有非对角元一视同仁，结果是相干全部丢掉，归宿只剩对角槽。如果各对槽的保留率不同，比如三位地址各有各的保留率，或者有一位根本没有读出，结论怎样变？答案只看一件事：去相干分不开哪些槽。分不开的槽之间相干留得住，归宿是它们那一类里的纯态；分得开的槽之间，哪怕只分开一点，相干最终丢掉。

**设定（`MODEL` 的一个变体）。** 去相干由一个矩阵 $C$ 给出：$C$ 实对称、半正定、对角元为一、各元非负；$\sigma=C\circ\rho$ 是按元相乘，$C_{ij}$ 是槽 $i$、$j$ 之间相干的保留率；一拍仍是 $\rho\mapsto\sigma^2/\operatorname{Tr}\sigma^2$。舒尔乘积定理保证 $\sigma$ 半正定。$C_{ij}=0$ 表示这一对槽之间的相干一拍就被抹掉。各元非负不能去掉：$C=\bigl(\begin{smallmatrix}1&-1\\-1&1\end{smallmatrix}\bigr)$ 半正定、对角元为一，它把纯态 $(v_1,v_2)$ 送到 $(v_1,-v_2)$，两个振幅都不为零时轨道以两拍为周期来回，不收敛。各元可正可负时，不收敛的方式也只有这一种：每条轨道收敛到一个闭合帧，或收敛到两个态逐拍交替的循环（手工推导，证明见 [J.4 隔一拍比较一节](appendix-j-s04-klein64-mixed-frames.md#sec-appendix-j-two-beat-comparison)）。四个例子：

- 均匀：$C_{ij}=c$（$i\ne j$），即前面各节。
- 逐位：三位地址各有保留率 $c_1,c_2,c_3\in[0,1]$，$C_{xy}$ 是 $x$、$y$ 不同的那些位的保留率之积。
- 平移不变：保留率只依赖两个地址的异或，$C_{xy}=\hat p(x\oplus y)$，其中 $\hat p(z)=\sum_ap_a(-1)^{a\cdot z}$，$p$ 是三位串 $a$ 上的概率分布。这样的去相干是以概率 $p_a$ 把 $\rho_{xy}$ 乘以符号 $(-1)^{a\cdot(x\oplus y)}$ 的混合；只依赖异或、半正定、对角元为一的 $C$ 都是这个形状。各元非负的要求是 $\hat p\ge0$，$p_0\ge\tfrac12$ 时一定成立。逐位情形是三位各自独立地翻号。在平移不变的态上（上文 Walsh 对角化），它把谱 $\lambda$ 换成卷积 $(p*\lambda)_a=\sum_bp_b\lambda_{a\oplus b}$，一拍是 $\lambda_a'=\frac{(p*\lambda)_a^2}{\sum_b(p*\lambda)_b^2}$：先按 $p$ 在八个特征上走一步，再平方归一。均匀情形是 $p_0=c+\tfrac\eta8$、其余 $p_a=\tfrac\eta8$，这时 $(p*\lambda)_a=c\lambda_a+\tfrac\eta8$，就是上文扇区内的一拍。
- 分类：把槽分成若干类，类内取 $1$，类间取 $c$。逐位情形取 $c_1=c$、$c_2=c_3=1$ 就是只分辨首位：两类，各四个槽。

**类。** 把 $C_{ij}=1$ 的槽归为一类。这是等价关系：$C$ 半正定、对角元为一，所以 $C_{ij}=\langle g_i,g_j\rangle$，其中 $g_i$ 是单位向量，$C_{ij}=1$ 当且仅当 $g_i=g_j$。于是 $C_{ij}$ 只依赖 $i$、$j$ 所在的类；不同类之间的保留率都小于一，其中最大的记为 $c_{\max}$。同一类里的槽，去相干完全分不开。支在单独一类里的纯态称为类内纯态。均匀情形每类一个槽；逐位情形里，一类就是读出的各位都相同的那些地址。平移不变情形里，$H=\{z:\hat p(z)=1\}$ 由对 $p$ 的支集里每个 $a$ 都满足 $a\cdot z=0$ 的那些 $z$ 组成，是 $\mathbb Z_2^3$ 的一个子群，类就是 $H$ 的陪集。一类张成的子空间在这种去相干下原样不动，文献里称为无退相干子空间（decoherence-free subspace）。

**协变性。** 一拍与类内的正交变换的共轭交换：$U$ 是分块对角的正交矩阵（每块作用在一类上）时，$C\circ(U\rho U^{\!\top})=U\,(C\circ\rho)\,U^{\!\top}$，因为 $C$ 在每个“类乘类”的块上是常数；而 $\Theta$ 与任何正交共轭交换。所以每一类内部的基可以任意转动，类的大小大于一时对角槽不再特殊。

**结论（手工推导）。**

1. $\Lambda(\rho)=(\operatorname{Tr}\sigma^3)^2/(\operatorname{Tr}\rho\sigma)^3$（$\sigma=C\circ\rho$）每拍不降；它在某一拍不升，当且仅当下一拍的态已是闭合帧（$C$ 各元为正时，这等价于当前的态已是闭合帧）。每条轨道都收敛到单独一个闭合帧。
2. 失稳。闭合帧里如果有两个带权重的槽 $i\ne j$ 满足 $C_{ij}\rho_{ij}^2<\rho_{ii}\rho_{jj}$，它就有大于 $1$ 的乘子。两个槽不同类时，这个条件自动成立。
3. 稳定的闭合帧。没有大于 $1$ 的乘子的闭合帧恰是类内纯态。它们的乘子是 $1$（沿该类纯态构成的球面，共“类的大小减一”个）、$C_{ij}$（每个类外的槽 $j$ 一个，$i$ 取该类的任一槽）和 $0$。类的大小大于一时，类内纯态不是孤立的不动点：它们连成一片球面，乘子 $1$ 就是沿这片球面的方向；轨道被吸到球面上的某一点。
4. 过半必胜。如果 $\rho$ 在某一类上的对角块有一个本征值 $a>\tfrac12$，那么该块的最大本征值每拍至少增加 $(2a-1)(1-c_{\max}^2)a(1-a)$，几何地趋于 $1$，轨道收敛到这一类里的一个纯态。（只有一类时没有类间保留率，$c_{\max}$ 取 $0$。）每类一个槽时，收敛一节的领先必胜也照样成立，$c$ 换成 $c_{\max}$。
5. 按勒贝格测度，几乎所有初态的轨道都收敛到某一类里的一个纯态。特别地，所有非对角的 $C_{ij}$ 都小于一时，每类一个槽，几乎所有初态落进对角槽；逐位情形只要三位都被读出（各 $c_b<1$）就是这样，不论三个保留率是否相等。

证明逐条给出。

- 第 1 条：单调量一节与收敛一节的证明只用到三件事：$D$ 在对称矩阵上自伴正定，把半正定矩阵送到半正定矩阵，并且不放大各元平方和。$C$ 各元为正时，按元乘以 $C$ 三条都满足；内积换成 $\langle U,V\rangle_C=\sum_{i,j}U_{ij}V_{ij}/C_{ij}$，则 $\lVert\sigma\rVert_C^2=\operatorname{Tr}\rho\sigma$，单调性与收敛的证明逐字成立，收敛仍用到 Łojasiewicz 梯度不等式。$C$ 有零元时，把证明放在按元乘以 $C$ 的像里做，即在 $C_{ij}=0$ 处为零的对称矩阵构成的子空间里：$\sigma_n$ 与 $G_n$ 都在其中，按元乘以 $C$ 在这个子空间上自伴正定，内积只对 $C_{ij}>0$ 的位置求和。这样得到 $\sigma_n$ 收敛，于是 $\rho_{n+1}=\sigma_n^2/\tau_n$ 收敛。等号条件是 $\sigma_{n+1}=\sigma_n$；半正定矩阵的半正定平方根唯一，所以它等价于 $\rho_{n+1}$ 是闭合帧。
- 第 2 条：第二节判据的证明对任何自伴正定的 $D$ 都成立，判据右边换成 $\tau\langle Z,Z\rangle_C$。第二节的计算也原样成立，只是 $B_{kl}=C_{kl}\rho_{kl}^2$：取 $z=e_i/b_i-e_j/b_j$，得 $z^{\!\top}Bz\ge2\bigl(\rho_{ii}\rho_{jj}-C_{ij}\rho_{ij}^2\bigr)/(b_ib_j)>0$。不同类的两个槽有 $C_{ij}<1$，而 $\rho_{ij}^2\le\rho_{ii}\rho_{jj}$。$C$ 有零元时同样在上面那个子空间里论证：$\sigma$ 与 $Z=W\sigma+\sigma W$ 都在其中，而 $L=A\circ D$ 的非零本征值与对称算子 $D^{1/2}AD^{1/2}$ 的相同。
- 第 3 条：类内纯态 $\rho=vv^{\!\top}$ 满足 $\sigma=\rho$、$\rho^2=\rho$，所以是闭合帧。在该类里转动基，使 $v$ 成为第一个槽；线性化 $L(Y)=\sigma\,(C\circ Y)+(C\circ Y)\,\sigma$ 在 $E_{1j}+E_{j1}$ 上的本征值是 $C_{1j}$（$j$ 同类时为 $1$），在其余无迹方向上是 $0$。反过来，设闭合帧没有大于 $1$ 的乘子。由第 2 条，任何两个带权重的槽都同类，并且 $\rho_{ij}^2=\rho_{ii}\rho_{jj}$。半正定矩阵写成格拉姆矩阵后，这说明各槽的向量两两平行，所以秩为一：它是类内纯态。
- 第 4 条：在那一类里转动基，使该对角块成为对角矩阵，$a$ 在第 $i$ 个位置。此时第 $i$ 行在类内的非对角元为零。记 $\gamma=\sum_kC_{ik}^2\rho_{ik}^2$，只对类外的 $k$ 求和；半正定给出 $\gamma\le c_{\max}^2\,a(1-a)$。于是 $(\sigma^2)_{ii}=a^2+\gamma$，$\tau\le a^2+2\gamma+(1-a)^2\le1$，与过半必胜同样的计算给出 $\rho'_{ii}-a\ge(2a-1)\bigl(a(1-a)-\gamma\bigr)/\tau\ge(2a-1)(1-c_{\max}^2)a(1-a)$。新对角块的最大本征值不小于它的对角元 $\rho'_{ii}$。每拍重新转动一次基，界每拍都成立。最大本征值趋于 $1$ 时，态趋于类内纯态的集合；由第 1 条，轨道收敛到其中一个。领先必胜的证明也照旧：把 $\ell$ 与那里的恒等式中的 $c^2$ 换成 $c_{\max}^2$，各相干项 $c^2\rho_{kl}^2$ 换成 $C_{kl}^2\rho_{kl}^2$；$\rho_{ij}^2$ 的系数仍然消掉，其余各步只用到 $C_{kl}^2\le c_{\max}^2$。
- 第 5 条：照搬收敛一节里几乎所有初态落进对角槽的四步，引理不变，只是改在拍中态上做，这样 $C$ 有零元时也成立。记 $V$ 为迹为一、在 $C_{ij}=0$ 处为零的对称矩阵全体。$\rho\mapsto C\circ\rho$ 把迹为一的对称矩阵线性地映满 $V$，所以 $V$ 里零测集的原像是零测集。拍中态自己满足一个递推：$\sigma_{n+1}=S(\sigma_n)$，$S(\sigma)=C\circ\sigma^2/\operatorname{Tr}\sigma^2$。$S$ 的不动点与闭合帧一一对应（$\sigma=C\circ\rho$，$\rho=\sigma^2/\tau$），$\rho_n$ 收敛当且仅当 $\sigma_n$ 收敛；$S$ 与一拍在对应的不动点处有相同的非零乘子，因为两者的线性化是同一对线性映射按两种次序的复合。收敛一节的集合 $\mathcal X$ 换成 $V$ 里正定的 $\sigma$ 全体；$I_8/8$ 在其中，所以 $\det\sigma$ 在 $V$ 上不恒为零，$\det\sigma=0$ 是零测集；拍中态都半正定，其中不正定的都落在这个零测集里。在这个集合上 $S$ 是局部微分同胚。对 $V$ 的切向量 $Z$，即无迹、在 $C_{ij}=0$ 处为零的对称矩阵，
  $$
  DS(Z)=\frac1\tau\,\mathcal A\Bigl(Z-\frac{\operatorname{Tr}(\sigma Z)}{\tau}\,\sigma\Bigr),\qquad \mathcal A(Z)=C\circ(\sigma Z+Z\sigma),
  $$
  而 $\langle Z,\mathcal A(Z)\rangle_C=2\operatorname{Tr}(Z\sigma Z)>0$（$Z\ne0$），所以 $DS(Z)=0$ 推出 $Z$ 是 $\sigma$ 的倍数；$Z$ 无迹而 $\operatorname{Tr}\sigma=1$，只能 $Z=0$。这个集合在 $S$ 下不变：$\sigma$ 正定时 $C\circ\sigma^2\succeq\lambda_{\min}(\sigma^2)\,(C\circ I)=\lambda_{\min}(\sigma^2)\,I$，这里又用了一次舒尔乘积定理。由第 4 条，有某个类上的对角块本征值超过 $\tfrac12$ 的闭合帧只能是类内纯态，所以其余闭合帧构成紧集；由第 3 条它们各有大于 $1$ 的乘子。有奇异 $\sigma$ 的不稳定闭合帧（例如某一类里的 $I_2/2$ 补零）处，$S$ 不是局部微分同胚，所以覆盖一步仍用收敛一节那条不需要可逆性的引理。

**两值情形的闭合帧（手工推导）。** 分类情形（类内 $1$、类间 $c=1-\eta$）里闭合帧可以全部写出。记 $P(\rho)$ 为 $\rho$ 的分块对角部分（各类之内的块留下，类与类之间的块清零），则 $\sigma=c\rho+\eta P(\rho)$，与第一节同样的代数给出 $P(\rho)=\sigma(\tau-c\sigma)/(\tau\eta)$，是 $\sigma$ 的多项式，所以闭合帧与自己的分块对角部分交换。在每一类里转动基，使 $\rho$ 的各对角块成为对角矩阵，则 $P(\rho)=\operatorname{diag}(\rho)$，$\rho$ 就是前面各节（均匀去相干）的一个闭合帧，并且类内没有相干。反过来，这样的态连同它们的类内转动都是闭合帧。

有效权重一节的定义和结论对任意的 $C$ 照搬，$Q(R)=(C\circ R)^2$：$\beta\le G\le\lambda_{\max}$ 仍然成立（上界用舒尔乘积定理，$C\circ R\preceq\lambda_{\max}(R)\,I$），直和的胜负也照旧。特别地，各类之间没有相干的态，块的最大本征值最大的那一类胜出（这样的类唯一时），归宿是那个块的最大本征矢对应的纯态（该本征值单重时）。最强的判据和判据的阶梯不能照搬：它们的证明用到各对槽的保留率相同，一般的 $C$ 下两者都有反例。下面设槽 $i$ 自成一类。

**最强的判据可以失效。** 一般的 $C$ 下，有 $\rho_{ii}>G(R)$ 而轨道落进别的槽的态。总共四个槽就有（手工推导，具体的态用区间算术核对）；八个槽都带权重的也有（区间算术）；总共三个槽时没有（手工推导）。五十二个槽时有一个 $G(R)$ 可以手算的例子。态没有归一化，下面 $3\le k<l\le52$：$C_{12}=\tfrac1{20}$，$C_{1k}=\tfrac1{40}$，$C_{2k}=\tfrac{49}{100}$，$C_{kl}=\tfrac7{31}$；$\rho_{11}=1+\tfrac1{5000}$，$\rho_{22}=1$，$\rho_{kk}=\tfrac12$，$\rho_{12}=\tfrac45$，$\rho_{1k}=\tfrac4{25}$，$\rho_{2k}=0$，$\rho_{kl}=\tfrac{31}{98}$。$C$ 和 $\rho$ 都半正定。槽 $1$ 以外的块 $R$ 满足 $Q(R)=R$，所以 $G(R)=1<\rho_{11}$；可是到第 $13$ 拍，槽 $2$ 的权重是 $0.548267\ldots$，已经过半，轨道落进槽 $2$（精确有理计算）。原因是槽 $1$ 同时与槽 $2$ 和那五十个槽有相干，第一拍就在这两块之间造出一点相干。以后几拍里，这点相干每拍约乘以 $\tfrac{49}{100}(1+4)=2.45$（$1$ 和 $4$ 是 $C\circ R$ 在这两块上的最大本征值），槽 $1$ 的领先每拍只约翻一倍，所以两块先联合起来。各对槽的保留率都是 $c<1$ 时，同样的构造给出的倍数不超过 $1+c<2$（手工推导）。

**哪些情形照旧，哪些判据总能用（手工推导）。** 有两种情形 $\rho_{ii}>G(R)$ 仍然充分，条件只需对其余各槽上的 $C$ 验。一，$C_{jk}=1/(1+\lvert x_j-x_k\rvert^2)$，$x_j$ 是欧氏空间里的点：均匀情形和分类情形都在内，类间保留率任意（为零时直接成立）。二，$C$ 是随机翻号的混合，以概率 $p_a$ 把 $\rho_{jk}$ 乘以 $\epsilon^a_j\epsilon^a_k$（$\epsilon^a_j=\pm1$），并且不翻号的概率至少是 $\tfrac12$；平移不变而 $p_0\ge\tfrac12$ 时就是这样。逐位情形里，$\prod_b(1+c_b)+4\prod_b(1-c_b)\ge4$ 也够；保留率居中的一段没有判定。对每个 $C$ 都能用的是阶梯的前几级。把 $\mu(R)$ 换成 $\max_k\sum_lC_{kl}^2R_{ll}$（各对槽的保留率相同时它就是 $\mu(R)$），$N_n$、$S_n$ 的定义不变，两列仍单调下降到 $G(R)$。$\rho_{ii}>N_3(R)$ 或 $\rho_{ii}>S_4(R)$ 时，轨道落进槽 $i$；从 $N_4$、$S_5$ 起，每一级都有反例（精确有理计算，约 $10^{25}$ 个槽）。用倍数说：其余的槽里有 $m\ge2$ 个带权重时，$\rho_{ii}\ge m^{1/26}G(R)$ 就够；总共八个槽时 $1.067$ 倍就够（区间算术）。指数 $\tfrac1{26}$ 不能改小：对一切 $C$ 和一切这样的态都够用的倍数，下确界在 $0.386\,(m-1)^{1/26}$ 与 $m^{1/26}$ 之间。证明较长，另文给出；每一条都有作者之外的读者重推或重算过，没有形式化。[证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0e35b7a128ed415bedeecbc2c830f649b0a0ad24/experiments/ch39-omega-research/replay/klein64-general-dephasing-criterion.md)

**几个例子。**

- 每类一个槽：归宿是对角槽。均匀情形是前面各节；逐位而三个保留率不等时也一样。
- 只有一类：一拍是 $\rho\mapsto\rho^2/\operatorname{Tr}\rho^2$，本征矢不动，本征值按平方再归一；最大本征值唯一时，轨道收敛到它的本征矢对应的纯态。
- 只分辨首位（两类，各四个槽），$\eta=\tfrac12$：取 $\rho=\tfrac12\rho_A\oplus\tfrac12\rho_B$，$\rho_A=\operatorname{diag}(\tfrac7{10},\tfrac1{10},\tfrac1{10},\tfrac1{10})$，$\rho_B=I_4/4$。两类之间没有相干，所以一拍分别把两块平方再归一：$\operatorname{Tr}(\tfrac12\rho_A)^2=\tfrac{13}{100}$，$\operatorname{Tr}(\tfrac12\rho_B)^2=\tfrac1{16}$，一拍后第一类的权重是 $\tfrac{52}{77}$，其中最大本征值是 $\tfrac{49}{77}=\tfrac7{11}>\tfrac12$。由第 4 条，轨道收敛到第一类里的纯态 $E_{11}$。（这个例子里各块始终对角；一般的态收敛到的类内纯态带相干。）这里 $\rho$ 分块对角，$\sigma=\rho$，所以结论与 $\eta$ 无关；初始的最大块本征值是 $\tfrac7{20}$，第 4 条从第一拍之后才用得上。用有效权重一节的有效权重看更直接：类内没有去相干，一类上的块的有效权重就是它的最大本征值，这里是 $\tfrac12\cdot\tfrac7{10}=\tfrac7{20}$ 对 $\tfrac12\cdot\tfrac14=\tfrac18$。
- 平移不变的去相干只有十六种归宿。$\mathbb Z_2^3$ 有 $16$ 个子群（阶为 $1,2,4,8$ 的各有 $1,7,7,1$ 个），每个子群 $H$ 给出一种：稳定的闭合帧恰是支在 $H$ 的某个陪集上的纯态。用 [§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) 的三个地址 $(x,y,z)$、$z=x\oplus y$ 来说：保留率只看第三个地址 $z$，稳定的闭合帧只在 $z\in H$ 的胞上有振幅，并且行与列同属 $H$ 的一个陪集。$H$ 只含零时是八个对角槽；$H$ 是全群时没有去相干。
- 数值检验（`NUM`）：逐位去相干（三个保留率随机取在 $0.2$ 与 $0.97$ 之间）和随机取的去相干矩阵各 $200$ 个随机初态，全部落进对角槽；逐位去相干而有一位不读出时，$300$ 个随机初态全部落到那一位上带相干的两槽纯态。

读出的那部分地址落定，没有读出的那部分保持相干，并且逐拍变纯。保留率的大小只改变快慢和落到哪一个，不改变归宿的类型；归宿的类型只由哪些槽分不开决定。

**$C$ 有零元时**，以上结论照样成立，只有第 1 条的等号条件要按上面的写法读：例如 $C_{01}=0$、$\rho=I_8/8+\tfrac1{10}(E_{01}+E_{10})$ 不是闭合帧，但一拍之后就是 $I_8/8$，$\Lambda$ 两拍都是 $\tfrac18$。完全去相干（$C=I$，即 $\eta=1$）是最简单的例子：一拍是 $\rho\mapsto\operatorname{diag}(\rho)^2/\tau$，只看对角元，最大的对角元唯一时落进那个槽。数值检验（`NUM`）：七种含零元的去相干矩阵，各 $120$ 个随机初态，全部落到类内纯态。

## 列标每拍读出时：逐条记录与落点的统计

前面各节迭代的是 $T_\eta$：每拍把整张密度表重新读作振幅表。$\Theta$ 的来历是在两个寄存器的纯态里丢掉列标。如果镜像一侧每拍都把列标读出来并记下，行标上的态怎样演化，落进各槽的概率是不是玻恩权重？答案是：态逐拍保持为纯态，随机地落进一个槽；落点概率不是玻恩权重，任意两个槽之间，权重大的一方的落点概率与对方之比总不小于玻恩权重之比；而迭代 $T_\eta$ 得到的也不是这些记录的平均。

**设定（`MODEL` 的另一种读法）。** 把 $\sigma=D_\eta\rho$ 的 $64$ 个元读作两个寄存器上的振幅 $\sigma_{ij}/\sqrt\tau$，在计算基下读出列标。读到 $j$ 的概率是 $(\sigma^2)_{jj}/\tau$，行标上剩下纯态 $\sigma e_j/\lvert\sigma e_j\rvert$。对 $j$ 取平均，

$$
\sum_j\frac{(\sigma^2)_{jj}}{\tau}\cdot\frac{\sigma e_je_j^{\!\top}\sigma}{(\sigma^2)_{jj}}=\frac{\sigma^2}{\tau}=T_\eta\rho ,
$$

所以一拍之内，$T_\eta\rho$ 正是各条记录的平均。下一拍对每条记录自己的纯态再做同样的事。这个随机过程下面称为记录链。

**记录链的一步（手工推导）。** 态是纯态 $\psi$ 时记 $w_k=\psi_k^2$。此时 $\sigma e_j=\psi_j\bigl(c\psi+(1-c)\psi_je_j\bigr)$，所以读到 $j$ 的概率 $p_j$ 与读后的权重是

$$
p_j=\frac{w_jZ_j}{\bar Z},\qquad Z_j=c^2+(1-c^2)w_j,\qquad \bar Z=\sum_kw_kZ_k=c^2+(1-c^2)\sum_kw_k^2,\qquad w_j'=\frac{w_j}{Z_j},\qquad w_k'=\frac{c^2w_k}{Z_j}\quad(k\ne j) .
$$

$c>0$ 时，除一个整体符号外各振幅的符号不变。每读到一次 $j$，槽 $j$ 对其余每个槽的权重比乘以 $1/c^2$，于是读到过的槽更容易再被读到。一步之后槽 $i$ 的权重的平均是 $p_i$，它介于玻恩权重 $w_i$（$c=1$）与 $w_i^2/\sum_kw_k^2$（$c=0$）之间。

**结论（手工推导）。** 设 $0<\eta\le1$。

1. 记录链以概率一收敛到一个对角槽，每个带权重的槽都有正的概率成为落点。对照：$T_\eta$ 从最大振幅唯一的纯态出发，必定落进那一个槽。
2. $\eta=1$ 时一拍落定，落进槽 $i$ 的概率是 $w_i^2/\sum_kw_k^2$。
3. 只有两个槽带权重、$0<\eta<1$ 时，记 $r=w_1/w_2$，落进槽 $2$ 的概率是
   $$
   \pi_2(r)=\frac{h(r)}{h(r)+h(1/r)/r},\qquad h(r)=\sum_{k\ge0}\frac{c^{(k+1)(k+2)}\,r^{-k}}{\bigl(r+c^{2k}\bigr)\bigl(r+c^{2k+2}\bigr)} .
   $$
   $r>1$ 时 $\pi_2(r)<\tfrac1{1+r}=w_2$：落后的槽的落点概率严格小于它的玻恩权重。连同第 2 条，没有一个强度能让落点概率对所有初态都等于玻恩权重。
4. 设 $0<\eta<1$，槽 $1$ 的权重严格最大，$\alpha_k=w_k/w_1$。槽 $k$ 的权重在某一拍追上槽 $1$（即 $w_k\ge w_1$）的概率不超过 $\varepsilon(\alpha_k)$，
   $$
   \varepsilon(\alpha)=\frac{\sum_{j<0}\alpha^{-j}c^{\,j(j+1)}}{\sum_{j<j_*}\alpha^{-j}c^{\,j(j+1)}} ,
   $$
   其中 $j_*$ 是使 $\alpha\,c^{-2j_*}\ge1$ 的最小正整数。所以槽 $1$ 成为落点的概率至少是 $1-\sum_{k\ne1}\varepsilon(\alpha_k)$。$c\to1$ 时 $\varepsilon(\alpha)\to0$，$\ln\varepsilon(\alpha)$ 的主项是 $-(\ln\alpha)^2/\bigl(4\ln(1/c)\bigr)$：去相干越弱，越接近领先的槽通吃。
5. 迭代 $T_\eta$ 不是记录的平均。记录的平均态收敛到 $\sum_i\pi_iE_{ii}$（$\pi_i$ 是落进槽 $i$ 的概率），这是混合态；$T_\eta$ 的轨道收敛到单独一个槽。例：$\eta=1$、$w=(\tfrac23,\tfrac13)$ 时，记录的平均一拍后是 $\operatorname{diag}(\tfrac45,\tfrac15)$，此后不动；$T_1$ 的轨道两拍后是 $\operatorname{diag}(\tfrac{16}{17},\tfrac1{17})$。
6. 设 $0<\eta<1$，带权重的槽有任意多个。若 $w_i\ge w_k>0$，则 $\pi_i/\pi_k\ge w_i/w_k$，等号只在 $w_i=w_k$ 时成立；$\eta=1$ 时由第 2 条，这个比是 $(w_i/w_k)^2$。于是 $\pi_i/w_i$ 随 $w_i$ 不减，对每个 $n$，权重最大的 $n$ 个槽的落点概率之和不小于它们的玻恩权重之和；带权重的槽的权重不全相等时，最大的槽 $\pi_i>w_i$，最小的槽 $\pi_i<w_i$。第 3 条的不等式是两个槽的情形。

证明。

- 第 1 条：一步之后 $w_i$ 的平均是 $p_iw_i/Z_i+\sum_{j\ne i}p_jc^2w_i/Z_j=w_iZ_i/\bar Z=p_i$。记 $\omega=\sum_kw_k^2$。两次用柯西不等式，$\sum_kw_k^3\ge\omega^2$ 给出 $\sum_kw_k^2Z_k\ge\omega\bar Z$，再由 $\bigl(\sum_kw_k^2Z_k\bigr)^2\le\omega\sum_kw_k^2Z_k^2$ 得 $\sum_kp_k^2\ge\omega$。所以 $\omega$ 一步之后的平均至少是 $\omega+\mathcal V(w)$，$\mathcal V(w)$ 是各 $w_i'$ 的方差之和。$\omega\le1$，所以沿着记录链 $\mathcal V$ 的平均之和不超过 $1$，$\mathcal V$ 以概率一趋于零。$\mathcal V$ 在权重的单纯形上连续，只在顶点处为零：若槽 $j$、$k$ 都带权重，读到 $j$ 与读到 $k$ 给出的 $w_j'$ 不同，因为 $w_j/Z_j=c^2w_j/Z_k$ 要求 $c^2(1-w_j)+w_k=0$。所以权重趋近顶点的集合。$c>0$ 时，在顶点 $e_i$ 附近（$w_i\ge1-\epsilon$）无论读到哪个列标，$w_i'\ge c^2(1-\epsilon)/\bigl(c^2+(1-c^2)\epsilon\bigr)$，$\epsilon$ 小时它接近 $1$，记录链不能在两个顶点的邻域之间跳，于是收敛到一个顶点；$c=0$ 见第 2 条。槽 $i$ 带权重时，每拍都读到 $i$ 的概率是正的：读到 $n$ 次之后 $1-w_i$ 至多是 $c^{2n}(1-w_i)/w_i$，而 $1-p_i\le(1-w_i)/c^2$，这些概率的乘积收敛到正数。同一个估计说明，从顶点 $e_i$ 附近出发时，落点是槽 $i$ 的概率趋于一。
- 第 2 条：$c=0$ 时 $Z_j=w_j$，$p_j=w_j^2/\sum_kw_k^2$，$w_j'=1$。
- 第 3 条：$r$ 每拍乘以或除以 $c^{-2}$，记录链是格点 $r_k=rc^{-2k}$ 上只走相邻格点的随机游动，读到 $1$ 与读到 $2$ 的概率之比是 $r_k(r_k+c^2)/(1+c^2r_k)$。记 $\pi_1(r_k)$ 为从 $r_k$ 出发落进槽 $1$ 的概率，则
  $$
  \pi_1(r_{k+1})-\pi_1(r_k)=\frac{1+c^2r_k}{r_k\,(r_k+c^2)}\bigl(\pi_1(r_k)-\pi_1(r_{k-1})\bigr)=\frac{1+r_{k-1}}{r_{k-1}\,(1+r_{k+1})}\bigl(\pi_1(r_k)-\pi_1(r_{k-1})\bigr) ,
  $$
  第二个等号用 $c^2r_k=r_{k-1}$ 和 $r_k+c^2=c^2(1+r_{k+1})$。逐项相乘，对所有整数 $k$，$\pi_1(r_{k+1})-\pi_1(r_k)$ 正比于
  $$
  h_k=\frac{r^{-k}c^{\,k(k-1)}}{(1+r_k)(1+r_{k+1})} .
  $$
  由第 1 条，$k\to-\infty$ 时 $\pi_1(r_k)\to0$，$k\to+\infty$ 时 $\pi_1(r_k)\to1$，所以 $\pi_2(r)=\frac{\sum_{k\ge0}h_k}{\sum_kh_k}$。$k\ge0$ 时把 $h_k$ 的分子分母同乘 $c^{4k+2}$，就是 $h(r)$ 的第 $k$ 项；$k\le-1$ 的各项在 $k\mapsto-k-1$ 之下是 $h(1/r)/r$ 的各项。不等式逐项比较：$h(1/r)$ 的第 $k$ 项是 $c^{(k+1)(k+2)}r^{k+2}/\bigl((1+rc^{2k})(1+rc^{2k+2})\bigr)$，而 $r\ge1$、$0\le x\le1$ 时 $1+rx\le r+x$（两边之差是 $(1-r)(1-x)$），所以 $r^2$ 乘 $h(r)$ 的第 $k$ 项不超过它，$r>1$ 时 $k=0$ 的一项严格小于。于是 $r^2h(r)<h(1/r)$，即 $h(r)<\tfrac1r\cdot h(1/r)/r$，代入得 $\pi_2(r)<\tfrac1{1+r}$。
- 第 4 条：$\alpha_k$ 只在读到 $1$ 或 $k$ 时改变，读到 $k$ 与读到 $1$ 的概率之比是 $\alpha_kZ_k/Z_1$，在 $\alpha_k\le1$ 时不超过 $\alpha_k$。在格点 $\alpha c^{-2j}$ 上取函数 $\varphi$，使 $\varphi(j+1)-\varphi(j)=\alpha^{-j}c^{\,j(j+1)}$（$j$ 取遍整数），相邻两个增量之比正是格点处的权重比的倒数。于是在槽 $k$ 追上之前，$\varphi$ 一步之后的平均不超过原值；在追上的那一拍停下，并用 $\varphi\ge\varphi(-\infty)$，得到追上的概率不超过 $\bigl(\varphi(0)-\varphi(-\infty)\bigr)/\bigl(\varphi(j_*)-\varphi(-\infty)\bigr)$，这就是 $\varepsilon(\alpha)$。没有槽追上时，槽 $1$ 始终最大，落点只能是它。$c\to1$ 时，$\varepsilon(\alpha)$ 的分子不超过 $\alpha/(1-\alpha)$；分母里的各项随 $j$ 增大，最后一项 $j=j_*-1$ 的对数是 $(\ln\alpha)^2/\bigl(4\ln(1/c)\bigr)+O\bigl(\ln(1/\alpha)\bigr)$。
- 第 5 条：$w^2$ 归一是 $(\tfrac45,\tfrac15)$，再平方归一是 $(\tfrac{16}{17},\tfrac1{17})$；$\eta=1$ 时记录一拍之后已在对角槽上，不再变。
- 第 6 条：证明较长，另文给出。先把两个槽的落点概率之比化成“最后一次打平之后谁先领先”的比较，再分两段，一段用耦合，一段对权重求导后归结为一条协方差不等式。两位读者各自推过，没有形式化。[证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/baa9248ebdc8db3adcb5f3f2d4bab850dfbcc32e/experiments/ch39-omega-research/replay/klein64-record-chain-landing.md) · [复核](https://github.com/the-omega-institute/trureturing-experiments/blob/baa9248ebdc8db3adcb5f3f2d4bab850dfbcc32e/experiments/ch39-omega-research/replay/klein64-record-chain-landing-review.md)

浮点检验（`NUM`）：两个槽的封闭式与在截断的格点上直接解出的落点概率，在 $36$ 组 $(c,r)$ 上相差不到 $10^{-39}$；例如 $c=\tfrac12$、$r=\tfrac32$ 时 $\pi_2=0.31409$，玻恩权重是 $0.4$。$\pi_2$ 对 $c$ 不单调：$r=2$ 时它从 $c\to0$ 的 $\tfrac15$ 升到 $c\approx0.354$ 处的 $0.2142$，再降到零。$w=(\tfrac12,\tfrac3{10},\tfrac15)$ 时，两百万条记录里三个槽的落点频率在 $c=0.9$ 是 $0.869$、$0.118$、$0.012$，在 $c=0.97$ 是 $0.982$、$0.018$、$6\times10^{-5}$；槽 $2$、$3$ 追上槽 $1$ 的频率在 $c=0.9$ 是 $0.198$ 与 $0.026$，第 4 条的上界是 $0.216$ 与 $0.036$。

**差在哪里：与线性的弱测量对照（手工推导）。** 取八个算子 $K_j=\bigl(cI+(1-c)E_{jj}\bigr)/\sqrt{1+7c^2}$。它们满足 $\sum_jK_j^2=I$，所以构成一个测量：对纯态 $\psi$，结果 $j$ 的概率是 $q_j=Z_j/(1+7c^2)$，测后的态是 $K_j\psi$ 归一，权重的更新与记录链的一步完全相同。在这个测量下，一步之后 $w_i$ 的平均是

$$
q_i\,\frac{w_i}{Z_i}+\sum_{j\ne i}q_j\,\frac{c^2w_i}{Z_j}=\frac{(1+7c^2)\,w_i}{1+7c^2}=w_i ,
$$

权重是鞅。同第 1 条的论证，反复测量以概率一落进一个槽，而鞅性给出落进槽 $i$ 的概率恰是玻恩权重 $w_i$。记录链的读出概率 $p_j$ 正比于 $w_jq_j$，比这个线性的测量多一个因子 $w_j$。这个因子来自把密度表读作振幅表：列 $j$ 的振幅带着 $\psi_j$。落点概率对玻恩权重的偏离全出在它身上。

## 一拍做得出来：镜像寄存器的三种去向

一拍把密度表重新读作振幅表。这一步做得出来吗？[正文](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)给了做法：帧源若能独立提供两份相同的实纯化，把两个环境投影到最大纠缠态上，再把非对角槽的振幅乘以 $1-\eta$，就得到下一拍的 $64$ 槽相干帧；若输入可以是任意未知实密度态，只给密度态的副本无法对所有输入制备相干帧。$0<\eta<1$ 时，下文的有限份拷贝障碍也适用于行态。本节把这个做法接到本页的各种读法上。本页的振幅表就是正文的相干帧 $\lvert V_\sigma\rangle$，镜像一侧的列标就是它的列寄存器，下面叫镜像寄存器；正文的滤波下面写成算子，叫标签滤波。迭代 $T_\eta$、上一节的记录链、和下面的另一个映射 $\widetilde T_\eta$，只差在镜像寄存器的去向：留着、读出、丢掉。

<a id="klein64-single-copy-obstruction"></a>

**单份输入的两槽检验（手工推导）。** 固定 $0<\eta\le1$。假设一个固定的迹不增完全正映射作用于单份未知实纯种子，对第一、第二槽上的每个种子都有正的成功概率，且成功时恰输出行态 $T_\eta(\rho)$。一拍固定两个槽的基投影，因此任一成功 Kraus 算子只能把每个基矢乘以一个标量。把两槽各自的标量模方对 Kraus 算子求和，得到正的成功权重 $s_0,s_1$。等幅种子的一拍输出仍有相等的对角布居，于是 $s_0=s_1$。因此任意两槽种子在此操作成功后的第一槽布居，仍等于输入的第一槽布居。

然而取整数种子 $(2,1,0,\dots,0)$ 与 $\eta=1/2$ 时，去相干后两槽的对角元为 $4/5,1/5$，非对角元为 $1/5$。归一化平方把第一槽从 $4/5$ 变成 $(16+1)/(16+1+2)=17/19$。对同一不等幅种子，任取 $0<\eta\le1$ 时，减弱的非对角元满足 $|\sigma_{01}|^2<\sigma_{00}\sigma_{11}$。比较平方后的两个对角元，可见第一槽布居严格上升。即使把单份输入先去相干成 $\sigma=D_\eta\rho$，同样的四个种子也排除了成功时精确输出 $\sigma^2/\operatorname{Tr}(\sigma^2)$ 的固定操作。

**一拍做得出来：两份拷贝的标签滤波（手工推导）。** 记录链的读出概率比线性的弱测量多一个因子 $w_j$（上一节末）。这个因子有一个直接的来历。把纯态 $\psi$ 的两份拷贝并排，记 $\Pi_=$ 为“两份的标签相等”的投影，$\Pi_{\ne}=I-\Pi_=$。算子 $\Pi_=+c\,\Pi_{\ne}$ 把标签不等的分量乘以 $c$。它的平方不超过 $I$，所以是一个做得出来的滤波：两个寄存器上的态 $\Psi$ 以概率 $\lVert(\Pi_=+c\,\Pi_{\ne})\Psi\rVert^2$ 通过，通过后归一。对两份拷贝，

$$
(\Pi_=+c\,\Pi_{\ne})(\psi\otimes\psi)=\sum_{i,j}\bigl(c+\eta\,\delta_{ij}\bigr)\psi_i\psi_j\;e_i\otimes e_j=\sum_{i,j}\sigma_{ij}\;e_i\otimes e_j ,
$$

正是设定里的那张振幅表。所以对纯态：

- 通过的概率是 $\tau=\bar Z=c^2+(1-c^2)\sum_kw_k^2$，在 $\tfrac18(1+7c^2)$（八个槽等权）与 $1$（对角槽）之间。
- 通过之后丢掉第二份，第一份的态是 $T_\eta\rho$。
- 通过之后读出第二份的标签，就是记录链的一步。读出之后只剩一份纯态，下一拍要两份；初态已知时可以按记录重新制备。

$\eta=1$ 时滤波就是 $\Pi_=$；之后丢掉或读出第二份时，效果与两份各读一次标签、相同才留下一样。正文的制备对任意的实纯化通用；用在纯态上（环境取一个固定的标签），一拍成功的概率是 $\tfrac18\tau$。这里用了输入是纯态这一条，不经过环境，概率是 $\tau$。一叶之内，$\Pi_=$ 是四个旋量上的四体奇偶的公共本征空间，振幅表按三种配对的施密特系数依次是谱、关联矩阵与部分转置的读数，见 [J.5.12](appendix-j-s05-s12-klein64-two-spinors.md#sec-klein64-two-spinors)。

**换一个基读第二份：平均不变，落点的统计变了（手工推导）。** 通过滤波之后，第二份不一定按标签读。按任意一组正交归一的实向量 $m_1,\dots,m_8$ 读，结果 $k$ 的概率是 $\lVert\sigma m_k\rVert^2/\tau$，第一份落到纯态 $\sigma m_k$（归一后）。因为 $\sum_km_km_k^{\!\top}=I$，一步之后权重的平均是 $(\sigma^2)_{ii}/\tau=p_i$，与读法无关，每拍按当时的态另选读法也一样。权重在支撑上不全相等时 $p\ne w$。所以无论怎么读，权重都不是鞅；读法只看当时的态时，落点概率不可能对所有初态都等于玻恩权重：如果等于，落点概率一步之后的平均须等于它自己，即 $p_i=w_i$。偏离出在两份拷贝的滤波上，不出在读法上。落点的统计却随读法而变。$\eta=1$ 时表的振幅正比于 $w_i\delta_{ij}$：按标签读，一拍就落进槽 $i$，概率是 $w_i^2/\sum_kw_k^2$；按分量都是 $\pm1/\sqrt8$ 的哈达玛基读，八个结果等概率，每个结果下权重都变成 $w_i^2/\sum_kw_k^2$，只有振幅的符号随结果而变，于是权重逐拍平方再归一，最大的槽（唯一时）必胜。

**混合态上，这个装置给出的是另一个映射（手工推导）。** 对一般的态 $\rho$，把滤波作用在 $\rho\otimes\rho$ 上，通过后丢掉第二份，得到

$$
\widetilde T_\eta\rho=\frac{c^2\rho+c\eta\,(\Delta\rho+\rho\Delta)+\eta^2\Delta^2}{c^2+(1-c^2)\sum_k\rho_{kk}^2},\qquad\Delta=\operatorname{diag}\rho ,
$$

分母是通过的概率。而 $T_\eta\rho$ 的分子是 $c^2\rho^2+c\eta\,(\Delta\rho+\rho\Delta)+\eta^2\Delta^2$，分母是 $c^2\operatorname{Tr}\rho^2+(1-c^2)\sum_k\rho_{kk}^2$：两者只差在一处，$\rho$ 换成了 $\rho^2$。纯态上它们相同，$\eta=1$ 时也相同；其余情形一般不同，例如 $\eta=\tfrac12$、$\rho=\operatorname{diag}(\tfrac23,\tfrac13)$ 时 $T_\eta\rho=\operatorname{diag}(\tfrac45,\tfrac15)$，$\widetilde T_\eta\rho=\operatorname{diag}(\tfrac34,\tfrac14)$。$\widetilde T_\eta$ 对未知的输入可以逐拍做下去：$n$ 拍用 $2^n$ 份拷贝，每一拍把两份各自做出来的态并排滤波。若初始纯种子至少占两槽且 $\eta>0$，第一拍后是混合态。单槽种子每拍保持原投影。下文证明 $0<\eta<1$ 时，任意未知密度态的一拍无法由同一个有限份副本协议实现。

$\widetilde T_\eta$ 的迭代可以完全解出。设 $0<\eta\le1$。

1. 对角元自己演化，与相干无关：$\rho_{ii}'=\rho_{ii}Z_i/\bar Z$，其中 $Z_i=c^2+(1-c^2)\rho_{ii}$，$\bar Z=\sum_k\rho_{kk}Z_k$。这正是记录链一步之后权重的平均 $p_i$，现在是确定的递推。
2. 最大的对角元唯一时，轨道收敛到那个槽。最大的对角元并列于一组槽 $S$ 时，轨道收敛到 $I_S/\lvert S\rvert$。
3. 闭合帧恰是 $255$ 个 $I_S/\lvert S\rvert$：没有带相干的闭合帧，没有临界强度，没有连续的族。$I_S/\lvert S\rvert$ 恰有 $\lvert S\rvert-1$ 个失稳方向，乘子都是 $1+(1-c^2)/\bigl(\lvert S\rvert c^2+1-c^2\bigr)$。

证明。记 $K_j=cI+\eta E_{jj}$，分子是 $\sum_j\rho_{jj}K_j\rho K_j$，展开即得上式。它的 $(i,i)$ 元是 $\rho_{ii}\bigl(c^2+(1-c^2)\rho_{ii}\bigr)$，$(i,k)$ 元（$i\ne k$）是 $c\,\rho_{ik}\bigl(c+\eta(\rho_{ii}+\rho_{kk})\bigr)$，第 1 条由此读出。设槽 $i$ 的对角元最大，$\rho_{kk}<\rho_{ii}$。$Z_i\ge\bar Z$，所以 $\rho_{ii}$ 不减；$\rho_{kk}/\rho_{ii}$ 每拍乘以 $Z_k/Z_i=1-(1-c^2)(\rho_{ii}-\rho_{kk})/Z_i<1$，所以两者之差也不减，这个因子不超过 $1-(1-c^2)\delta_0$（$\delta_0$ 是初始的差），比值几何地趋于零。并列的对角元始终相等。并列的两个槽之间的相干与对角元之比每拍乘以 $1-(1-c)^2\rho_{ii}/Z_i$，而 $\rho_{ii}\ge\tfrac18$，所以这些相干趋于零；其余的相干由半正定性压住。这是第 2 条。闭合帧上，由第 1 条，支撑上的对角元相等；由刚才的因子，支撑内的相干为零。这是第 3 条的前一半。在 $I_S/\lvert S\rvert$ 处记 $s=\lvert S\rvert$，$Z_0=c^2+(1-c^2)/s$：$S$ 内和为零的对角偏差每拍乘以 $1+(1-c^2)/(sZ_0)$；$S$ 内的相干、$S$ 与外面之间的相干、外面的各元的乘子依次是 $c(c+2\eta/s)/Z_0$、$c(c+\eta/s)/Z_0$、$c^2/Z_0$，都小于 $1$。

<a id="klein64-finite-copy-obstruction"></a>

**任意未知混合输入的有限份拷贝障碍（手工推导）。** $\eta=1$ 时 $\widetilde T_1=T_1$，上面的滤波就做出了一拍的行态。相干帧本身在任何强度下都不能只由副本做出：对角的输入 $\operatorname{diag}(p)$ 的各份副本是标签串的经典混合，未归一化的成功输出是各标签串的未归一化成功输出按输入概率加权的和；它若总是纯的表 $\sum_ip_i\,e_i\otimes e_i$（归一后），每个标签串的输出就得与这张表成正比，而前者不依赖 $p$。取两组不同的全支撑对角布居，每个标签串在两组输入中都有正权重，且两张目标表不共线。$0<\eta<1$ 时，只给密度态的副本，带后选择的有限份操作做不出 $T_\eta$，只要它在一个对角槽上有正的成功率。以下采用贡献者 loning 给出的一次项论证。设操作作用在 $k$ 份上，成功分支的克劳斯算子是 $K_m$，在槽 $0$ 上的成功率是 $p_0>0$。输入 $E_{00}$ 时输出须正比于 $E_{00}$，所以每个 $K_me_0^{\otimes k}$ 都没有 $e_1$ 分量。输入 $(1-\epsilon)E_{00}+\epsilon E_{11}$ 时，$T_\eta$ 的像的 $(1,1)$ 元是 $O(\epsilon^2)$；把 $k$ 份的张量积展开，各项的输出都半正定，恰有一份换成 $e_1$ 的那些项带着权重 $\epsilon(1-\epsilon)^{k-1}$，所以 $K_m$ 作用在这些项上也没有 $e_1$ 分量。于是对纯态 $e_0+se_1$（归一后），输出的 $(1,1)$ 元是 $O(s^4)$，$(0,0)$ 元在 $s\to0$ 时趋于 $p_0$。而 $T_\eta$ 的像里这两个元之比是 $(c^2s^2+s^4)/(1+c^2s^2)$，$c>0$ 时是 $s^2$ 的量级，矛盾。这个障碍使用了任意未知输入的要求。在已知对角基中，取 $2^n$ 份未知对角态副本，测标签并只保留全部标签相同的事件，共同标签的归一化权重正比于 $p_i^{2^n}$，恰好给出第 $n$ 拍行态。下文的递归纯化协议保留镜像寄存器。

**镜像寄存器留着时：正文的制备，实纯化取上一拍的表（手工推导）。** $\widetilde T_\eta$ 丢掉了第二份，下一拍拿到的只是密度矩阵的拷贝。如果不丢，逐拍传下去的是整张表：两个寄存器上的纯态，振幅是 $\sigma_{ij}/\sqrt\tau$，第一个寄存器是行标，第二个是镜像寄存器。它的行标边缘态是 $\sigma^2/\tau=T_\eta\rho$，所以这张表是下一拍的态的一个实纯化，镜像寄存器充当环境。把它代进正文的制备：取两张同样的表，四个寄存器上的振幅是 $\sigma_{ij}\sigma_{i'j'}/\tau$。把两个镜像寄存器投影到最大纠缠态 $\tfrac1{\sqrt8}\sum_je_j\otimes e_j$ 上，两个行标寄存器上剩下的振幅是

$$
\frac1{\sqrt8\,\tau}\sum_j\sigma_{ij}\sigma_{i'j}=\frac{(\sigma^2)_{ii'}}{\sqrt8\,\tau}=\frac{\rho'_{ii'}}{\sqrt8},\qquad\rho'=T_\eta\rho ,
$$

也就是下一拍的密度表 $\rho'$ 读成的振幅表。再对两个行标寄存器做标签滤波，振幅成为 $(D_\eta\rho')_{ii'}/\sqrt8$：归一之后就是下一拍的表，其中一个行标寄存器充当新的镜像。所以：

- “把密度表重新读作振幅表”这一步，就是把两张表的镜像寄存器缩并。
- 一拍通过的概率是 $\tfrac18\operatorname{Tr}(D_\eta\rho')^2$，在 $\tfrac1{64}$ 与 $\tfrac18$ 之间；在对角槽上也只有 $\tfrac18$，在 $\eta=\tfrac12$ 的 $\rho^*$ 上是 $\tfrac1{28}$。贡献者 loning 给出了逐输入最优性证明（手工推导）。比较的装置须用同一个固定成功操作，从任意归一化实纯化的两份拷贝制备指定的纯相干帧。任一成功 Kraus 分支的振幅都是 $B$ 的二次齐次多项式。输出共线迫使每支是目标未归一化表的常数倍，因为任意两条不同的对角振幅 $\sum_a B_{ia}^2$ 互素。二次振幅决定分支在对称平方上的作用。取固定行标签 $i$，两个环境处于单位向量 $8^{-1/2}\sum_a e_a\otimes e_a$ 时，未归一化缩并的输出范数为 $\sqrt8$。迹不增要求各分支的倍数模方之和至多 $1/8$，正文装置取等。
- 从纯态 $\psi$ 出发，第一张表由两份拷贝滤波得到，之后每拍把两张表并成一张：$n$ 拍用 $2^n$ 份拷贝，每一层都要通过。对所有实纯化通用的装置里，$2^n$ 份已经最少（见下文的两槽论证）。设 $p_j$ 为第 $j$ 拍一次合并的标定通过率，记 $\tau_j=\operatorname{Tr}((D_{\eta_j}\rho_{j-1})^2)$，其中 $\eta_j$ 是该拍给定的去相干强度。种子为行寄存器上的纯态时，首拍用上述标签滤波，$p_1=\tau_1$。需要缩并镜像的各拍用 $p_j=\tau_j/8$。每次合并失败后，重新制备被消耗的两张输入表。若在这套重试安排下，每个可达的先前通过与失败记录之后，给定本次规定的输入对仍以 $p_j$ 通过，则平均种子份数满足 $M_0=1$、$M_j=2M_{j-1}/p_j$。每次调用都使用处于初始状态的已标定装置，且各次调用独立，即可满足这个条件。首拍平均用 $2/\tau_1$ 份，之后每拍的倍数在 $16$ 与 $128$ 之间。

闭合帧因此有一个直接的读法：它是这样一张表，两份并在一起，缩并镜像、滤波之后，还是它自己。

**制备第 $k$ 拍的相干帧需要多少份输入？** 若设备只能取得未知密度态的独立副本，任意有限份都不足以在每个输入上以正概率精确输出 $\Theta(\rho)$（手工推导）。上文“任意未知混合输入的有限份拷贝障碍”中的一次项论证取 $c=1$ 仍逐句成立：混合输入的 $(1,1)$ 元为 $O(\epsilon^2)$，纯态输出两元之比为 $s^2$。若允许随机制备实纯态，并让副本数随测量结果而定且无固定上限，就有协议在每个正定实态上几乎必停，所有成功记录合在一起恰好输出 $\Theta(\rho)$，而任何在整个正定域上精确的协议，在每个奇异实态上有限停止并成功的概率都是零（手工推导）。[随机停止协议的证明笔记](https://github.com/the-omega-institute/trureturing-experiments/blob/c03cb3e19c212103b8263d1e75060c69a009328e/experiments/quantum-geometry/ch04-ch39-single-citations/square-readout-random-stopping.md)

若帧源提供同一个未知实纯化 $|B\rangle=\sum_{ia}B_{ia}|i,a\rangle$ 的独立副本，设备就可以相干地访问环境标签 $a$。给定每拍的去相干强度，要对每个输入都以正概率精确制备第 $k$ 拍的 $64$ 槽纯帧，单次实验最少须备 $N=2^k$ 份（$k\ge1$）。把输入两两配对，每对成功时留下一个下一拍的纯帧。逐层重复 $k$ 次，所有配对都成功时便得到目标。[§39.11.3 的一拍构造](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)

两槽就能看出为什么少一份也不够。取 $|B\rangle=x|0,0\rangle+y|1,1\rangle$，其中 $x,y$ 为实数，$x^2+y^2=1$。去相干保留对角元，每拍把这两个振幅平方再归一，所以最终振幅正比于 $(x^N,y^N)$。对 $n$ 份输入，每个成功 Kraus 算子线性作用于 $|B\rangle^{\otimes n}$，给这两槽的振幅 $q_0,q_1$ 都是 $n$ 次齐次多项式。成功时输出为指定的纯态，每个这样的算子都须满足 $y^N q_0=x^N q_1$。齐次性把单位圆上的等式延拓到整个实平面。因 $x^N,y^N$ 互素，$x^N$ 整除 $q_0$，$y^N$ 整除 $q_1$。若 $n<N$，两者只能全为零，在这族输入上成功概率便是零（手工推导）。

**逐拍合并的通过率（手工推导）。** 固定合并次序。若沿整批全通过的记录，第 $j$ 拍的每次合并在给定此前各次通过的条件下都以标定值 $p_j$ 通过，则由条件概率的乘法公式，整批交付概率为 $Q_k=\prod_{j=1}^k p_j^{2^{k-j}}$。这给出上述逐拍配对装置的交付概率。在同一份数上限下，联合制备可用联合成功操作达到它的最优概率。

取种子 $(2,1,0,\ldots,0)/\sqrt5$、固定环境标签和共同保留率 $c=1/2$，连首拍也采用镜像投影。两拍的单次标定通过率为 $p_1=19/200$、$p_2=611/5776$。依次合并两对种子，再合并所得两帧。若装置在第一次报告通过之后，用每次调用各自独立的公平硬币决定是否转报后续通过，其余报为失败，单次初始化标定的通过与失败操作相同，在这里指定的纯输入上，交付的纯帧也完全相同。四份一批的交付概率从 $611/640000$ 降到 $611/2560000$。若只在末层第一次失败之后才将末层通过率减半，整批全通过的概率仍为 $611/640000$，但逐次重制两个输入的种子份数，其均值和方差都会改变。重试时保留装置状态和已完成的另一张叶帧。叶融合失败只重制被消耗的种子对，根融合失败重制两张被消耗的叶帧。最后一种装置只对后续根融合使用独立硬币。三种装置交付后用同一基读行标，读到零的概率都是 $1181/1222$。 [制备与重试的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a5598cd843e0cac1b60f349c82205b8b3068e37f/experiments/ch39-omega-research/replay/klein64-repeated-heralding/README.md)

**帧不纯时。** 帧源给出的若不是一张纯的表，而是两个寄存器上的混合态，装置照样作用。把帧的指标重排之后，它是六十四个行标对上带乘积去相干的同一个一拍：每条轨道仍然收敛，$0<\eta<1$ 时几乎所有混合的帧落进对角槽的帧；在贝尔帧、白噪声与经典的全相关表张成的对称族里，相干的关联输给经典的关联。推导见 [J.4](appendix-j-s04-klein64-mixed-frames.md#sec-klein64-mixed-frames)。

**对照。**

| 读法 | 镜像寄存器 | 轨道 | 落进哪个槽 |
|---|---|---|---|
| 迭代 $T_\eta$ | 留着，下一拍与另一张表的镜像缩并 | 确定 | 没有完整的规则；有带相干的闭合帧和临界强度 |
| 记录链 | 每拍按标签读出 | 随机，逐拍是纯态 | 槽 $i$ 的概率是 $\pi_i$，不是玻恩权重 |
| 迭代 $\widetilde T_\eta$ | 每拍丢掉 | 确定 | 对角元最大的槽；并列时停在 $I_S/\lvert S\rvert$ |

从纯态出发的第一拍，三者相同（记录链取平均）。“落进哪个槽随强度而变”里三个槽的例子，$T_\eta$ 在 $c$ 大于约 $0.6426$ 时落进第一槽（`NUM`），$\widetilde T_\eta$ 在任何强度下都落进对角元最大的第三槽。$T_\eta$ 与 $\widetilde T_\eta$ 只差 $\rho^2$ 一项，而 $\widetilde T_\eta$ 没有带相干的闭合帧、临界强度和滞后窗口：这些结构都靠留着的镜像寄存器维持。

**弱去相干的极限：各种读法合一（手工推导）。** 取纯态初值，令 $\eta\to0$，拍数 $n$ 按 $n\eta=t$ 增长。则 $T_\eta$ 的轨道和记录链（依概率）都趋于同一个纯态，它的振幅符号不变，权重满足

$$
\frac{dw_i}{dt}=2w_i\Bigl(w_i-\sum_kw_k^2\Bigr) .
$$

这是复制子方程：每个槽的相对增长率正比于它自己的权重减去各槽权重按权重加权的平均。于是 $\tfrac{d}{dt}\ln(w_i/w_j)=2(w_i-w_j)$，领先的槽越拉越远；只有两个槽时，$r=w_1/w_2$ 满足 $(r-1)^2/r=e^{2t}(r_0-1)^2/r_0$。所以两种读法的差别，即确定的落点与随机的落点之别，是有限强度下才有的。$\widetilde T_\eta$ 的对角元的递推 $\rho_{ii}'-\rho_{ii}=(1-c^2)\rho_{ii}\bigl(\rho_{ii}-\sum_k\rho_{kk}^2\bigr)/\bar Z$ 对任何态都是同一个方程的欧拉折线的一步，步长是 $(1-c^2)/(2\bar Z)=\eta+O(\eta^2)$。

证明。先看 $T_\eta$。纯态 $\rho=\psi\psi^{\!\top}$ 时 $\sigma=c\rho+\eta\Delta$，$\Delta=\operatorname{diag}(w)$，

$$
\sigma^2=c^2\rho+c\eta\,(\rho\Delta+\Delta\rho)+\eta^2\Delta^2 .
$$

归一之后，到 $\eta$ 的一阶它是振幅为 $\psi+\eta\bigl(\Delta-\sum_kw_k^2\bigr)\psi$ 的纯态，即 $w_i'=w_i+2\eta w_i\bigl(w_i-\sum_kw_k^2\bigr)+O(\eta^2)$：这是方程的欧拉折线的一步。态不纯时，记最大本征值为 $1-\epsilon$；$\sigma^2$ 在最大本征矢的正交补上的部分是 $O\bigl((\epsilon+\eta)^2\bigr)$，所以 $\epsilon'\le C(\epsilon+\eta)^2$，$\epsilon$ 始终是 $O(\eta^2)$，它对最大本征矢的一步只带来 $O(\eta^3)$ 的改正。欧拉折线在固定的 $t$ 上与解相差 $O(\eta)$。再看记录链。一步的平均位移是 $p_i-w_i=2\eta w_i\bigl(w_i-\sum_kw_k^2\bigr)+O(\eta^2)$，一步的位移本身是 $O(\eta)$，所以 $t/\eta$ 步里随机部分累计的方差是 $O(\eta)$；用格朗沃尔不等式与方程的解比较，偏差依概率趋于零。

浮点检验（`NUM`）：取八个槽上最大振幅唯一、带正负号的一个纯态。$t=3$ 时，$T_\eta$ 的轨道的对角元与方程的解的最大差在 $\eta=0.01$ 是 $4.6\times10^{-3}$，在 $\eta=0.0025$ 是 $1.2\times10^{-3}$，与 $\eta$ 成正比；最大本征值与 $1$ 之差约为 $0.03\,\eta^2$。四千条记录与解的偏差的均方根在这两个强度下是 $0.10$ 与 $0.046$，量级是 $\sqrt\eta$。

### 承诺输入集合上的确定性归一化平方 {#klein64-deterministic-copy-thresholds}

设帧源独立提供同一个已去相干的两槽态的副本，标签未知。算例固定 $x=1$、保留系数 $r=1-\eta=4118/4165$，斜率 $t$ 取 $21/50,1,50/21$。斜率 $t$ 对应的输入为 $R_t=\frac{1}{1+t^2}\begin{pmatrix}1&rt\\rt&t^2\end{pmatrix}$，目标为 $\Theta(R_t)=\frac{R_t^2}{\operatorname{Tr}(R_t^2)}$。

同一个完全正保迹信道把每个 $R_t^{\otimes 15}$ 精确送到相应的 $\Theta(R_t)$。八个有理 Choi 块给出构造，14 份副本的有理对偶证书给出大于 $9\times10^{-6}$ 的严格间隙。由可丢弃多余副本，最少恰需 15 份。这里的任务只取一拍中的行态，输入限于这三个预先指定的密度矩阵。 [精确证书与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/517588c0fc87ba434e8bff1f5e7de7a87c3ca5ff/experiments/ch39-omega-research/replay/ch39-deterministic-copy-cost/three-label/threshold/README.md)

在同一保留系数下加入斜率 $t=1/2$，精确最少副本数为 76。75 份的有理分离证书给出下界，76 份的共用信道达到下界。 [四标签证书与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9567bf144ef3662010751425ecc40e7f4bae14f0/experiments/ch39-omega-research/replay/ch39-deterministic-copy-cost/four-label/README.md)

## 尚未证明的部分

- 落进哪一个槽，没有完整的规则。槽与槽之间没有相干时，有效权重精确地定出胜负；有相干而各对槽的保留率相同时，只有一个充分条件 $\rho_{ii}>G(R)$（最强的判据），它包含过半必胜和领先必胜，在只看 $\rho_{ii}$ 和 $R$ 的条件里不能再放宽；一般的去相干矩阵下它可以失效，能用的判据见一般的去相干一节。$\rho_{ii}\le G(R)$ 而槽 $i$ 仍然胜出的态没有刻画，这时胜负取决于槽 $i$ 与其余的槽的相干。上文三个槽的例子里，这个条件管到 $c<0.6059$；$c=0.6426$ 时仍是第三槽胜出，$c=0.6427$ 时是第一槽（精确有理计算），六十位浮点迭代在 $c=0.65,\ 0.7,\ 0.9,\ 0.99$ 都落到第一槽（`NUM`）。八个吸引域之间的界面只在棱上的鞍点附近定到了二阶（骨架一节），整体的形状没有刻画。
- 三个槽上，$n\ge4$ 的 $N_n$ 和 $G$ 是否次可加，没有判定；判据用不着它。浮点检验（`NUM`）没有找到反例：对 $n=4,5,6,8$ 各取一千二百万个随机的半正定矩阵和强度，再从最接近失效的点出发爬山；另在一个槽的权重趋于零的极限下对 $n=2,\dots,8$ 各取一百五十万个点。生效的那一片 $\ell_k(Q^n(R))$ 的黑塞矩阵都没有负特征值。四个槽上，$c\ge c_2=0.71071\ldots$ 时 $N_3$ 是否次可加也没有判定。在上文那种极限下的网格搜索（`NUM`）在 $c=0.75$ 和 $c=0.9$ 没有找到反例；四个槽都带权重的态没有查清。
- 半保留率时，七槽秩三的无对称限制问题 $X(\mathbb Q)\ne\varnothing$ 仍开放。正维实固定分支的更高拓扑与有理点分布也有待刻画。
- 一般的去相干矩阵下，稳定的闭合帧已在一般的去相干一节定出，但闭合帧的完整分类没有做。最强的判据对哪些 $C$ 成立，也没有完全刻画；例如三位逐位去相干，保留率居中的一段没有判定。够用的倍数 $m^{1/26}$ 只定出了指数，前面的常数没有定出。
- 收敛结论不给出过渡期的长短：初态越靠近不稳定的闭合帧，停留的拍数越多，没有统一的上界。各对槽的保留率相同时，满足 $\rho_{ii}>G(R)$ 的初态例外，上文给了显式上界；一般的去相干矩阵下这个条件可以失效，见一般的去相干一节。过渡期之后的速度是知道的：某个槽过半以后，过半必胜给出 $1-a_{n+1}\le(1-a_n)\bigl(1-(2a_n-1)(1-c^2)a_n\bigr)$，括号里的因子随 $a_n\to1$ 趋于 $c^2$，所以对任何 $\kappa>c^2$，从某一拍起 $1-a_{n+1}\le\kappa(1-a_n)$。零测的例外集（落到不稳定闭合帧的初态）没有刻画。浮点实验（`NUM`）里，$2000$ 个随机混合态（维数至多八，每个至多两万拍）全部收敛到对角槽，与上文几乎所有初态落进对角槽的结论一致。
- 记录链在三个以上的槽里，落点概率没有找到封闭式。第 6 条里的玻恩权重能不能换成第一次读出的概率 $p$，即 $w_i\ge w_k$ 时是否总有 $\pi_i/\pi_k\ge p_i/p_k$：槽多时它不成立。$73$ 个以上的槽都有反例（手工推导，两人各自推过）；$62$ 到 $72$ 个槽的反例只有一位读者的精确上下界。例如 $c=\tfrac1{10}$、$102$ 个槽、权重之比为 $\tfrac{11}{10}:1:\tfrac3{20}$（最后一个值有一百个槽）时，$\pi_1/\pi_2$ 比 $p_1/p_2$ 小约十万分之三点五（`NUM`，三个互不共用代码的程序）。$3$ 到 $61$ 个槽时不知道。
