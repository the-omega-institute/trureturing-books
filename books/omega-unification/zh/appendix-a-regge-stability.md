# H.1 雷吉稳定域与四引力子检验

本附录首先证明裸四维雷吉晶格的动能海森矩阵秩和谱旋转高斯协方差的存在，并构造违反对角站点反射正性的有限支撑向量源。接着补足[第 10.2.2 节](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)中有限速率模型的[速率矩与合流读数证明](appendix-h-regge-volume-readings.md)，随后承接[第 10.3.6 节](ch10-s03-finite-hinge-loads.md#sec-ou-ch10-full-zone-gstar-and-alpha2-stabilization)的局部参数矩形、完整动量区、零移位稳定带与在壳散射检验。

## 裸四维晶格的谱旋转高斯与站点反射 {#ou-regge-infinite-gaussian-reflection}

在平直链剖分 $g=I-\mathbf1\mathbf1^{\mathsf T}/5$ 上，令 $H=D_q^2(S_R/\sqrt5)$ 为按十五个平方边长 $q$ 求得的海森矩阵，其中 $S_R=\sum_h A_h\delta_h$，并置 $K=-H$。谱旋转的模型约定（`MODEL`）是在原始边坐标的标准欧氏内积下取 $C=|K|^+$。也就是在零空间上取零，在本征值 $\lambda\ne0$ 的方向上取 $1/|\lambda|$。

**动量环面上的秩与惯性。** 采用以边起点为相位基点的傅里叶约定。置 $z_i=e^{ik_i}$、$Z=\prod_i z_i$，从 $H$ 删去四条单坐标边的行和列，将余下十一阶矩阵的各元素乘 $240Z$。`NUM` 将归一化的单纯形海森矩阵按 $24$ 种顶点步序组装，无分数消元给出行列式

$$
4458050224128\,Z^7\prod_i(z_i-1)^2P(z).
$$

`NUM` 整系数多项式 $P$ 有 $781$ 项，对每个变量均为六次。令 $p=Z^{-3}P$，作半角代换 $z_i=(1+iu_i)/(1-iu_i)$，再乘 $\prod_i(1+u_i^2)^3$。所得实多项式的最低次齐次项为 $2160000[\sum_i u_i^2+(\sum_i u_i)^2]^2$。将 $|u_i|$ 排序并写成非负间距的累加和，同时反转所有符号后只需检查八类符号。在 $+++-$ 类再按首末间距的大小分成两块。各块中所有非零系数均为正，每个间距的四次纯幂均出现。若有 $z_i=-1$，分别取相应 $u_i$ 的六次系数，边界各块的常数项均为正。由此 $p$ 在非平凡特征标处严格为正，在原点附近 $p\asymp|k|^4$。精确复算见讨论快照中的 `determinant()` 与 `charts()`，该快照的 SHA-256 为 `b947a11b98dc4223cc8e3dca13ab3bc44c518fec3c2bf37e4b414c7347f82756`。[行列式与半角图复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159) · [固定版本的单纯形海森矩阵 `canonical()`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-flat-cell.py#L11-L41)

`ARGUED` 以 $G$ 表示四列顶点位移符号，其像在 $H$ 的核中。在单坐标边的相位皆非一处，已知十一阶子式非零。取十一阶外幂，得删去任意四条边 $I$ 的主子式均等于同一正常数乘 $p|\det G_I|^2$。连续性将该恒等式延至整个环面。对非平凡特征标，取相位非一的单步及其与各中性步组成的二步，可与其余非中性单步一起测出位移的全部四个分量。因此至少一个子式非零，核恰为四维位移空间。`NUM` 在 $z=(-1,-1,-1,-1)$，$240K$ 的非零本征值是 $240,96,144$（重数 $4,2,3$）及 $48\pm48\sqrt{10}$。在原点直接求得 $(5,0,10)$。`ARGUED` 删去原点的四维环面连通，故所有非零动量上按正、负、零顺序排列的惯性均为 $(10,1,4)$。

`ARGUED` 将主子式相加，十一枚非零本征值的绝对值之积等于正常数乘 $p\det(G^*G)$。当 $k\to0$ 时，$G/|k|$ 的极限行正比于 $(e\cdot\widehat k)e^{\mathsf T}$，其中 $e$ 遍历边步。对任意方向，前述单步和二步论证仍给出四维张成空间。由方向球面紧致性，$\det(G^*G)\asymp|k|^8$ 对方向一致成立。在边中点傅里叶约定下，中心反演使 $K(k)=K(0)+O(|k|^2)$。五个本征值保持离零有界，其余六个非零本征值分别有 $O(|k|^2)$ 上界。它们的绝对值之积与 $|k|^{12}$ 同阶，故每个也有同阶于 $|k|^2$ 的下界。$C$ 在原点外连续且半正定，原点附近的 $O(|k|^{-2})$ 上界在四维可积。傅里叶反变换因此给出真实、平移不变的无限晶格高斯协方差，所有局部边方差均有限。

**严格正时侧的源。** 令 $T_a$ 为平移，$D_a=T_a-I$。取格点站点反射 $\Theta x=-(13)(24)x$。反射将无向边的两个端点分别映到其像，并按正步长约定重新选取边的起点。对坐标步 $a=e_i,b=e_j$，以 $\mathcal L_{ij}=D_aD_bh_{a+b}-D_{a+b}(D_bh_a+D_ah_b)$ 表示平方边长的局部铰链读数。代入顶点位移 $h_e=2D_e\langle e,\xi\rangle_g$ 即得零。取

$$
A=T_{e_1}(\mathcal L_{13}-\mathcal L_{14}+\mathcal L_{23}-\mathcal L_{24}),
\qquad B=T_{4(e_1+e_3)}\Theta A,\qquad F=A-B .
$$

`ARGUED` 按 $n=\sum_i x_i$ 计，$A,B$ 的全部边端点分别位于 $1\le n\le5$ 和 $3\le n\le7$。在 $z_1=z_2=iX,\ z_3=z_4=-iX$、$X=e^{it}$ 的时间圆上，$A$ 与 $\Theta A$ 在两次坐标对换 $(12),(34)$ 下的符号分别为 $(+,-)$ 与 $(-,+)$。两个对角反射项均为零，交叉项是平移八层后的通常自相关。向量块在模掉位移后为正，故谱协方差在守恒投影上等于该块的逆。`NUM` 投影谱密度在 $X\mapsto-X$ 下的偶部为

$$
S_{\rm even}(X)=\frac{40(2X^8+33X^6+170X^4+33X^2+2)}
{(X^2+4)(4X^2+1)(X^4+7X^2+1)} .
$$

`NUM` 按 $dt/(2\pi)$ 取平均，第八个系数由 $X^7S_{\rm even}(X)$ 在 $\pm i/2$ 与 $\pm i(3-\sqrt5)/2$ 处的留数之和给出，恰为 $1263375/64-8828\sqrt5>0$。在这一归一化下，$F$ 在这条圆上的反射平均为 $-2(1263375/64-8828\sqrt5)\approx-0.45253926$。同一讨论快照中的 `calc()` 与 `verify()` 给出留数复算。[局部铰链行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295502058) · [留数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159) · [固定版本的向量扇区模板与基底](https://github.com/the-omega-institute/trureturing-experiments/blob/6c0c783f5f6b1a0691611ae65607a3f018d4cebb/experiments/ch39-omega-research/replay/ch39-regge-vector-sector-reflection.py#L44-L97)

`ARGUED` 此圆避开零动量，其横向特征标为实且由 $\Theta x=-(13)(24)x$ 固定。由连续性，时间平均的实部在一个横向邻域内仍为负。在该邻域内取非零、实、偶且反射不变的光滑滤波函数。它的模平方为反射平均加权，积分仍严格为负。仅用 $n=0$ 的空间平移实施滤波，在一个反射不变的有限集合上截断绝对可和的滤波系数。局部方差有限，Cauchy–Schwarz 不等式给出截断源反射配对的收敛性。因此某个有限空间半径已经足够，所有边端点仍在七个严格正时层内，顶点位移的消去也得以保留。

### 两个站点反射的区间复算 {#ou-regge-double-reflection-interval-replay}

`ARGUED` 由附录 A，全协方差在零动量外连续，而 $s=\pi/4$ 的时间圆避开零动量。圆上双偶子空间在全海森矩阵作用下不变，故全谱协方差限制到该块后与上述降维协方差相同。这里的 $f=T_{e_1}f_1$ 是将固定版本中的探针 $f_1$ 平移 $e_1$ 所得。令 $P=(12)(34)$、$\Theta_1=-(13)(24)$、$\Theta_2=-(14)(23)$，则 $\Theta_2=P\Theta_1=\Theta_1P$。$P$ 固定圆上的动量和 $f$ 的投影符号，因此两个反射后的符号在圆上相同。`NUM` 下列重放对平移后的探针按 $dt/(2\pi)$ 归一化，在 $3200$ 个节点上用 Arb 计算，谱修正项的梯形求积误差小于 $0.000972$。对两个反射，$f$ 的时间平均配对均小于 $-0.100$，故 $J$ 的时间平均配对均小于 $-0.400$。`ARGUED` 严格负号在一个开横向邻域内保持，其中包括 $s=\pi/4$ 附近的一段区间。取在两个反射下均不变的空间滤波函数，再用足够大的半径作有限截断，得到一个有限支撑实守恒源，全部边端点都在 $1\le n\le3$，在两个反射下的配对均严格为负。[探针 $f_1$ 的定义](https://github.com/the-omega-institute/trureturing-experiments/blob/69984f1cb28f4d691551bc34867ee203e243fd2e/experiments/ch39-omega-research/replay/ch39-regge-plus-sector-conformal-rotation.py#L392) · [区间算法](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-regge-plus-sector-infinite-volume-reflection.py) · [全晶格协方差](appendix-a-regge-stability.md#ou-regge-infinite-gaussian-reflection)

在固定版本的区间脚本及其同目录依赖所在的目录运行以下代码。两个反射各自重算有理基项，谱修正项的条带半宽取 $1/250$。

```python
from runpy import run_path

r = run_path("ch39-regge-plus-sector-infinite-volume-reflection.py")
K, Gd, W, _, _ = r["PS"]["symbols"]()
ex = r["Exact"](K, Gd, W)
f = [((n + 1, m + 1), mask, r["Fr"](int(c.p), int(c.q)))
     for (n, m), mask, c in r["PS"]["F1"]]
s = r["fmpq"](1, 4)
Y = r["acb"].exp_pi_i(r["acb"](s))
wits = [ex.witness(f, r["theta"](f, pi)) for pi in r["SITE_REFL"]]
base = [r["Trace"](ex, w, Y).integral("base") for w in wits]
results, _, _ = r["spectral_block"](
    ex, wits, s, r["arb"](r["fmpq"](1, 250)), 3200, [], None, None, base)
for result in results:
    assert result["err"] < r["arb"]("0.000972")
    assert result["Einf"] < r["arb"]("-0.100")
```

## 有限体积读数与曲率辨号

关于体积的反问题随观测条件而变。各情形的假设与锐界见[附录 H.1.1](appendix-h-regge-volume-readings.md)。

- <a id="sec-ou-regge-rate-mean-variance"></a>[六点体积均值固定时的裸速率均值与方差](appendix-h-regge-volume-readings.md#sec-ou-regge-rate-mean-variance)
- <a id="ou-regge-single-rate-coupling-stability"></a>[单速率下带号曲率的稳定性](appendix-h-regge-volume-readings.md#ou-regge-single-rate-coupling-stability)
- <a id="sec-ou-appa-regge-seven-reading-bound"></a>[共用速率边缘的七项体积辨号](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-seven-reading-bound)
- <a id="sec-ou-appa-regge-narrowest-band"></a>[两支各选速率边缘时的六点最窄重合带](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-narrowest-band)
- <a id="sec-ou-appa-regge-distant-reference"></a>[远端参考下的合流配分读数](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-distant-reference)
- <a id="sec-ou-appa-regge-exact-span"></a>[固定两端速率的六点辨号](appendix-h-regge-volume-readings.md#sec-ou-appa-regge-exact-span)

## 三角平面能读出多少四维曲率？ {#ou-regge-sectional-curvature-rank}

取平直度量 $g=I-\mathbf1\mathbf1^{\mathsf T}/5$、四个坐标步 $v_1,\ldots,v_4$ 以及 $v_5=-\sum_{i=1}^4v_i$。沿一个链单纯形的三角形走一圈，其三条有向边恰是将五个步分成三个非空块后各块的向量和。忽略起点和绕行方向，块大小 $(1,1,3)$ 给出十个由 $a=v_i,b=v_j$ 张成的平面，$(1,2,2)$ 给出十五个由 $a=v_i,b=v_j+v_k$ 张成的平面。各类内的平面由生成方向的置换互相联系。设 $T_a f(x)=f(x+a)$，$D_a=T_a-I$ 为平移差。以边的起点为基点，记平方边长变化为 $h_a(x)=\delta\ell^2_{x,x+a}$，因此 $h_{-a}=T_{-a}h_a$。每个平面对应一行

$$
L_{ab}h=D_aD_bh_{a+b}-D_{a+b}(D_bh_a+D_ah_b).
$$

`ARGUED` 对光滑度量变化 $H$，代入 $h_a=H(a,a)$ 后，长波展开首项为 $2\partial_a\partial_b H(a,b)-\partial_b^2H(a,a)-\partial_a^2H(b,b)$。取使此式等于 $2R^{\rm lin}(a,b,a,b)$ 的曲率符号约定。以下截面读数使用 $r_{ab}=R(a,b,a,b)$，即按两生成边的平行四边形面积的平方给通常的截面曲率加权。

**从截面读数恢复张量。** 设 $M$ 把四维代数曲率张量送到二十五个截面读数组成的向量。在 $\Lambda^2$ 上用度量 $g$，曲率算子的范数取 Hilbert–Schmidt 范数。置 $w_e=a_e\wedge b_e$，则读数的 Gram 矩阵为 $G=MM^*$，其元素为 $G_{ef}=\langle w_e,w_f\rangle^2$。因为 $w_e$ 可分解，表示读数的秩一算子满足第一 Bianchi 恒等式。`CERT` 两轨分别给出秩 $10,15$。把第一轨限制在十维 Weyl 张量空间上，秩为 $5$。合并后，$G$ 的正特征值及其重数为

$$
\tfrac{11}{5}\ (1),\quad\tfrac45\ (4),\quad\tfrac25\ (5),\quad
\tfrac{29-\sqrt{241}}{50}\ (5),\quad\tfrac{29+\sqrt{241}}{50}\ (5).
$$

因此 $M$ 在二十维曲率空间上单射，单独任何一轨都不够。以 $G^+$ 记 Moore–Penrose 逆，由读数 $r$ 得到最小二乘重建 $M^*G^+r$。读数扰动 $\delta r$ 引起的误差至多为 $\sqrt{50/(29-\sqrt{241})}\,\|\delta r\|_2$。[截面读数与 Gram 谱 `verify_sectional_frame()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_sectional_curvature_frame.py#L38) · [两轨构造的研究记录](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295665770)

**怎样用四维角亏实现这些行？** `CERT` 对顶点 $p$ 处的铰链 $h$，令 $\varepsilon_h$ 为 $2\pi$ 减去入射四维单纯形在此处的内二面角之和。对于生成方向 $a,b$ 两两张成的十个平面，非线性交叉核构造对满足 $\det[a,b,r,s]\ne0$ 的铰链 $h=(p,p+r,p+s)$ 的原始角亏 $\varepsilon_h$ 求加权和，其中 36 个四价铰链各取权重 $1/6$，18 个六价铰链各取权重 $\sqrt3/9$。每个加权和在平直度量处的导数为 $(L_{ab}h)(p-a-b)$。[第一轨导数 `verify_hinge_rows()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L248) · [构造记录](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295502058)

对于第二轨的代表平面 $a=v_1,b=v_2+v_3$，取满足 $\det[a,b,r,s]\ne0$ 的横截铰链 $h=(p,p+r,p+s)$。保持该平面的 $16$ 个点群元素将这些铰链分成五组。下表给出每组代表铰链相对中心的位移 $r,s$。每组的各铰链贡献 $c\sin(\theta_h^0)\varepsilon_h$，四价与六价的背景二面角 $\theta_h^0$ 分别为 $\pi/2,\pi/3$。`CERT` 在全部 $180$ 个边坐标上与以 $p-a-b$ 为基点的 $L_{ab}h$ 逐项相等，唯一确定了表中五个系数。对称作用给出同轨其余平面的正权构造。[第二轨系数 `verify_mixed_hinge_planes()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_sectional_curvature_frame.py#L112) · [共用铰链星例程 `star()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L215)

| $r$ | $s$ | 组内铰链数 | 价数 | $c$ |
|---|---|---:|---:|---:|
| $(-1,-1,-1,-1)$ | $(-1,-1,0,0)$ | 16 | 4 | $1/4$ |
| $(-1,-1,-1,-1)$ | $(-1,-1,0,-1)$ | 16 | 6 | $1/6$ |
| $(-1,-1,-1,-1)$ | $(0,-1,0,-1)$ | 16 | 4 | $1/8$ |
| $(-1,-1,0,-1)$ | $(-1,-1,0,0)$ | 16 | 4 | $1/8$ |
| $(-1,-1,-1,-1)$ | $(0,-1,0,0)$ | 8 | 6 | $1/3$ |

**固定晶格动量时还缺哪些读数？** 令 $z_i=e^{ik\cdot v_i}$，则 $\prod_i z_i=1$。固定特征标后，输入为十五个无向平方边长振幅。角亏可以逐一保留，也可以先合成为二十五个截面读数。`CERT` 两个线性映射的秩如下，相位允许置换。

| 五个生成相位 | 截面读数的秩 | 顶点周围 150 个角亏的秩 |
|---|---:|---:|
| 其余所有非平凡特征标 | 11 | 11 |
| $(1,1,1,q,q^{-1})$, $q\ne1$ | 7 | 11 |
| $(1,-1,-1,-1,-1)$ | 7 | 11 |
| $(1,1,1,1,1)$ | 0 | 5 |

两种例外的非平凡特征标分别构成十条相位线和五个点。为穷尽连续动量，令非空真子集 $A$ 表示一个有向边步，记 $z_A=\prod_{i\in A}z_i$。由边的反向约定得 $h_{A^c}=z_A^{-1}h_A$。在 $z_A\ne1$ 时写 $u_A=h_A/(z_A-1)$，则 $u_{A^c}=-u_A$。分割 $A,B,C$ 的三个相位都不等于一时，对应行约化为 $u_A+u_B+u_C$ 的非零倍数。若只有 $z_A=1$，该行只检验 $h_A$。若全为一，该行消失。因此秩只依赖于哪些单元块或二元块的相位乘积为一。将五个相位按 $+1,-1$ 及互逆对分类，对满足总乘积为一的每种可实现情形作有理消元，即得表中截面秩。

在平直嵌入中移动顶点使所有角亏保持为零。对非平凡特征标，选一个相位不等于一的生成步，位移可由各非中性步的投影和它们与中性步的二步和的投影还原，故顶点位移占四维。于是环境角亏的秩至多为十一。二十五个截面行都是环境行的线性组合，表中第一类非平凡特征标已经达到此上界。对例外相位线，将角亏导数乘以相应的 $\sin(\theta_h^0)$，矩阵有一个 $11\times11$ 子式恰等于 $2187(q-1)^{12}/(8192q^{10})$。它在整条去掉 $q=1$ 的相位线上非零。五个孤立符号点由置换和有理消元得到秩十一，有理消元也给出平凡特征标上的秩五。十个常度量变化保持平直性，且单步与二步的边长足以区分这些对称双线性型，故这十个变化线性独立。因此它们构成平凡特征标上整个十维角亏核。[特征标分类 `classify()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_hinge_character_ranks.py#L84) · [角亏子式与特殊特征标的秩 `verify_ambient_minor()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_hinge_character_ranks.py#L131) · [共用铰链星例程 `star()`](https://github.com/the-omega-institute/trureturing-experiments/blob/5a4aa724078399a2fc1cf5e9d345fea9443b021f/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L215) · [秩论证的研究记录](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295753456)

`ARGUED` 对单一光滑度量平面波，沿背景边积分得到 $h_a=s(k_a)H(a,a)$，其中 $k_a=k\cdot a$，$s(w)=(e^{iw}-1)/(iw)$，$s(0)=1$。代入差分行，得到连续曲率与晶格测量的关系。

$$
L_{ab}h=s(k_a)s(k_b)s(k_a+k_b)
\,[k_b^2H(a,a)+k_a^2H(b,b)-2k_ak_bH(a,b)].
$$

在零动量邻域，所有这些因子都非零。除去三因子得到 $2R^{\rm lin}(a,b,a,b)$，故在线性化模型中，连续截面读数为 $r_{ab}=\frac{L_{ab}h}{2s(k_a)s(k_b)s(k_a+k_b)}$。因此，小动量例外相位线上多出的四个盲方向属于一般边长数据。只要二十五个平面的上述各因子均非零（特别是在零动量邻域），这种度量波的任何非零线性化曲率都至少有一个非零截面读数。

## 五变量参数矩形稳定证书、精确四引力子爱因斯坦—希尔伯特顶点、坐标时间约化反射正性与 $\alpha = 2$ 排除邻域 {#regge-stability-rectangles}

将第 10.3.6 节从孤立见证与三点顶点推进至闭参数矩形、四引力子相互作用、Wick 转动反射正性及 $\alpha = 2$ 的定量微扰排除，确立了四项模型内精确结果（追踪议题 `#2864`）：

1. **五变量全布里渊区稳定参数矩形与全方向亚光速（PROVED / CERT / OPEN）**：对未修改零移位族 $g = (-a) \oplus (I_3 + b J_3)$，精确五变量 Cayley–Bernstein 证书证实整个布里渊区内的时间稳定性覆盖两条闭二维有理参数矩形

$$
B_1 = \left[\frac{249}{10000}, \frac{251}{10000}\right] \times \left[-\frac{1251}{10000}, -\frac{1249}{10000}\right],
\qquad
B_2 = \left[\frac{21999}{100000}, \frac{22001}{100000}\right] \times \left[-\frac{16667}{100000}, -\frac{8333}{50000}\right],
$$

分别包含 $g_* = (1/40, -1/8)$ 与 $(11/50, -1/6)$，时间辅助子式认证叶数为 `(8, 8, 4, 5)`，静态端点为 `(8, 8, 2, 6)` / `(8, 8, 4, 6)`，交替端点为 `(1, 2, 4, 8)` / `(8, 8, 6, 8)`。消分母后的奇转移系数在 $\mathbb{Z}[b, y_1, y_2, y_3]$ 上沿 $\ker c$ 恒为零，证明三分量约化厄米矩阵束 $K(w) = K_0 + w K_1$ 在 $B_1$ 与 $B_2$ 的全部非平凡空间特征标处均满足 $K(2) \prec 0 \prec K(-2)$，每个正频率交叉点（含多重交叉点）的整个核空间上均具严格正定交叉形式 $2\sin\omega\,D_t$（$D_t = -K_1 \succ 0$）。联立仿射 TT 四次恒等式 $Q_{\mathrm{TT}}(a, b) = Q_{\mathrm{TT}}(h(b), b) + (h(b) - a) q^4 \mathcal{N}/48$（在 $h(b) = -3b(2b+1)^2$ 处经 `(6, 12, 6)` 叶认证于 $[-3/10, 0] \times [-1, 1]^2$ 上处处半正定）及时间规范下秩为 $4$ 的可逆非 TT 光锥块，两条辐射分支在 $B_1$ 与 $B_2$ 上所有方向的充分小非零动量下均严格亚光速（下文第 10.3.8 节已进一步延拓至整条上界带区 $b_* = -1/\sqrt{12} \le b < 0$ 与四条下方锐切片）。

2. **精确 $O(k^2)$ 四引力子树图顶点等于爱因斯坦—希尔伯特与瓦尔德层级（PROVED / CERT / OPEN）**：将周期洛伦兹雷吉作用量在 $g_*$ 处展开至四阶（$L^{(4)}_{abcd}$ 满足全指标对称性、至二阶导数的 Schläfli 恒等式、$D^3 S_R(\mathrm{const}) = D^4 S_R(\mathrm{const}) = 0$ 及中心反演中点偶宇称），证实全部三条重边交换道及线性重边提升接触移位仅从 $O(k^4)$ 或更高阶起贡献（包含零中间动量与共线运动学）。在全部 $78$ 组决定性守恒动量探针（$12$ 组单槽与 $66$ 组跨槽组合）以及每组全部 $10^4$ 个极化分量上，消去重边变量后的二、三、四点度规格点顶点在动量二次齐次阶与连续爱因斯坦—希尔伯特 $\Gamma\Gamma$ 作用量**完全一致**，并在该阶严格满足其单腿连续瓦尔德恒等式层级（$n = 2, 3, 4$）。在有限格距下，平直嵌入顶点位移满足精确三腿瓦尔德恒等式 $\mathcal{V}_4[V, Y_1, Y_2, Y_3] + \mathcal{V}_3[V, D_{12}, Y_3] + \mathcal{V}_3[V, D_{13}, Y_2] + \mathcal{V}_3[V, D_{23}, Y_1] = 0$（已在周期 $4$ 单位圆特征标上直接核验）。针对任意离平微扰的有限格距单腿瓦尔德恒等式仍属开放问题（OPEN）。

3. **坐标时间约化 Wick 反射正性对照全边与 Kuhn 边集障碍（PROVED / CERT / OPEN）**：对三分量约束空间场，解析延拓 $a \mapsto -a$ 保持 $K_L(2) = K_E(2)$ 并翻转 $K_{1,E} = -K_{1,L}$，在欧氏吉布斯约定 $S_E = -\sum_f A_f \delta_f / \sqrt{\det g_E}$ 下给出正定精度矩阵 $\mathcal{L}_E(w) = -K_E(w) = C + (2 - w) D_t$（$C = -K_L(2) \succ 0, D_t \succ 0$）。因此在 $B_1$ 与 $B_2$ 的任意非平凡空间特征标处，Wick 转动后的约化高斯场在无限时间格及任意偶数时间周期上均满足关于坐标时间 $x^0$ 的格点与链路 Osterwalder–Schrader 反射正性（区别于第 10.2 节的对角切片；在 $g_*$ 与角点 $(-1,-1,-1)$ 的周期 $4$ 环面上，一步协方差为 $(625/864) D_t^{-1}$，链路半环块 $\{1,2\}$ 与两切片格点子块 $\{0,1\}$ 均严格正定，而闭三切片格点块 $\{0,1,2\}$ 在 $9$ 个坐标上为秩 $6$ 的半正定矩阵，携带标量欧拉—拉格朗日零向量 $(25, -58, 25)$）。另一方面，两种坐标时间反射 $(x^0, \mathbf{x}) \mapsto (-x^0, \mathbf{x})$ 与 $(1 - x^0, \mathbf{x})$ 均不保持完整 Kuhn 边集（均将 $(1,1,0,0)$ 映至 $(-1,1,0,0)$），且未经围道转动的 $11$ 维欧氏规范商在 $(-1,-1,-1,-1)$ 处的吉布斯号海森矩阵 $-H_E$ 惯性为 $(1, 10)$，显式负向向量 $(15/4, 15/4, 7/2, 1, 0, \dots, 0)$ 给出 $-696/5$。指定围道下完整可观测量代数的反射正性仍属开放问题（OPEN）。

4. **$\alpha = 2$ 锐时间洛朗次数与稳健微扰排除邻域（PROVED / CERT / OPEN）**：在移位背景 $\alpha = 2$ 上，原始角亏平方系数堆叠的精确秩分别为 $13$（齐次）与 $33$（全偏移），而对称常权重（权重空间维数 $1{,}275$）与空间 $S_3$ 不变常权重（维数 $262$）的齐次算子像维数分别为 $88$ 与 $31$。作为完整空间洛朗符号，规范商行列式的最高时间洛朗指数对常系数权重锐取 $10$、对互易最近邻时间协变权重锐取 $21$（由 $I$ 与 $(3 + z + z^{-1}) I$ 在如 $(2, 3, 5)$ 的一般 $\mathbf{y}$ 处达到，在特殊角点 $\mathbf{y} = (-1, -1, -1)$ 处降为 $8$ 与 $19$ 次）。在 OU-13 半正定权重 $W_0 = W_{\mathrm{total}}$ 附近，$z = -12$ 与 $z = -11$ 处的诺伊曼可逆性认证表明，$\mathbf{y} = (-1, 1, 1)$ 处的离原点实增长根 $z \in (-12, -11)$ 在任意逐项扰动 $|\Delta W_{ff'}| \le 10^{-12}$ 的常权重邻域内、以及任意各系数矩阵逐项扰动不超过 $5 \times 10^{-14}$ 的互易最近邻权重邻域内均严格保持。下文第 10.3.8 节确立了全局对角权重与整条无界射线的排除，其余降次轨迹内的可行性仍属开放问题（OPEN）。

## 一个局部交叉偏振源的两种反射 {#ou-regge-two-point-cross-source}

取棋盘 $n\equiv m\pmod2$ 上的标量交叉偏振场。令 $T=2\cos t$、$V=2\cos s$。裸模型与修正模型的二次型符号分别为 $K=(12-2T^2-TV)/20$、$K'=(6+V^2)/10-VT/4$。对每个符号，取 $C$ 为其在常数模正交补上的逆。源 $f=\delta_{(2,2)}-\delta_{(2,-2)}$ 的总和为零。下表依次给出 $\langle f,Cf\rangle$，以及对 $\Theta_0(n,m)=(-n,m)$、$\Theta_1(n,m)=(1-n,1-m)$ 的 $\langle\Theta f,Cf\rangle$。在周期 $8\times8$ 棋盘上，把均值固定为零，解 32 个站点的有理线性系统即可得表（`NUM`）。[Q4 有限盒有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295394546) · [交叉扇区的符号与格点反射](ch10-regge-gravity-and-spin2.md#sec-ch10-propagator-slices)

| 符号 | 方差 | 站点反射 | 半片时空反射 |
|---|---:|---:|---:|
| $K$ | $17/2$ | $19/6$ | $-13/6$ |
| $K'$ | $12085/2184$ | $3125/2184$ | $-625/546$ |

对任意偶数周期 $N,M\ge6$，方差与站点配对都为正，半片配对为负（`ARGUED`）。源的权重 $4\sin^2(2s)$ 在无质量频率 $s=0,\pi$ 处为零，在 $K'=3/5$ 的频率 $s=\pi/2,3\pi/2$ 处也为零（模 $2\pi$）。有贡献的频率恰为 $0<|\cos s|<1$。这些频率上，偶数时差的系数严格为正，奇数时差的系数与 $\cos s$ 同号。当 $0<\cos s<1$ 时，裸模型的正传递根比负根有更大的模和权重，修正模型则只有一个正传递根。将 $s$ 平移 $\pi$，时差 $j$ 的系数乘以 $(-1)^j$。对时间方向的偶数周期像求和保留这些符号。$s=2\pi/M$ 有非零权重，因此站点配对与带因子 $-\cos s$ 的半片配对分别严格为正和严格为负。再令时间与空间的偶数周期共同趋于无穷。三个傅里叶被积函数共用权重 $4\sin^2(2s)/K(t,s)$，修正模型的分母换成 $K'$。利用积分对称性，其余因子依次为 $1,\cos(4t),-\cos(3t)\cos s$。二次零点的各个倒格像附近，源的权重使被积函数有界，仅余的孤立不连续点不影响黎曼可积性。只要两个周期都增长，矩形网格和就收敛，对纵横比无须另加条件。有贡献的频率上的时差系数也给出极限配对的严格符号。[Q4 符号与极限论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295394546)

计算比值区间（`NUM`）时，对每个非负整数 $j$，记 $C_j(s)=\int_{-\pi}^{\pi}\cos(jt)/K(t,s)\,dt/(2\pi)$，修正模型把分母换成 $K'$，并令 $B_j=\sin^2(2s)C_j$。在 $[0,\pi/2]$ 上置 $c=\cos s$、$u=\sin(s/2)$、$v=\cos(s/2)$、$\sigma=\sin s$。用几何矩计算时间积分并消去端点因子，得到

$$
\begin{aligned}
D&=\sqrt{24+c^2},\qquad b=(D+c)/2,\qquad a=6/b,\\
h&=\sqrt{1+c/(a+2)},\qquad k=\sqrt{1-c/(b+2)},\\
r_+&=\frac{2}{a+2u/h},\qquad r_-=-\frac{2}{b+2v/k},\\
w_+&=8uv^2c^2h,\qquad w_-=8u^2vc^2k,\qquad
B_j^K=\frac{10}{D}\bigl(w_+r_+^j+w_-r_-^j\bigr),\\
E&=\sqrt{9-4c^2},\qquad r'=\frac{5c}{3+2c^2+\sigma E},\qquad
B_j^{K'}=\frac{20\sigma c^2}{E}(r')^j.
\end{aligned}
$$

上标指明所用的二次型符号。各式在端点取连续延拓值，零次幂取一。将 $0\le i<8192$ 的 8,192 个子区间 $I_i=[i\pi/16384,(i+1)\pi/16384]$ 各分为两个闭半段。对半段 $[l,r]$，$c,u,v,\sigma$ 的输入值域依次为 $[\cos r,\cos l]$、$[\sin(l/2),\sin(r/2)]$、$[\cos(r/2),\cos(l/2)]$、$[\sin l,\sin r]$。用马钦公式 $\pi=16\arctan(1/5)-4\arctan(1/239)$ 中反正切交错级数的 32 项和 33 项部分和包围 $\pi$，用各三角函数的前 25 项泰勒和及首个舍去项的误差界包围端点值。这里的误差界不超过 $10^{-40}$。将所得输入区间与 $[0,1]$ 取交。据此用外向舍入的区间算术在每个半段上求值 $B_0,B_4,-cB_3$，对每个式子的两个半段结果取区间包络，每个完整子区间计一次。若方差的区间和下端点大于零，区间相除即给出比值的包围。公共段长及按对称性折叠到 $[0,\pi/2]$ 的四倍公因子均约去。以小数点后 40 位外向舍入，两种符号的方差区间和下端点均大于零。裸符号 $K$ 的站点与半片结果依次属于 $(0.28910,0.28974)$、$(-0.28308,-0.28243)$。修正符号 $K'$ 则给出 $(0.28804,0.28882)$、$(-0.32242,-0.32160)$。若要证明一整类源的反射正性，则需证明相应二次型在该类上半正定。

棋盘坐标标记四种混合边的基点。在环面 $(\mathbb Z/8)^4$ 上，以 $\pi(x)=(x_1+x_2+x_3+x_4,x_1+x_2-x_3-x_4)$ 对八取模。给边型 $(13,14,23,24)$ 赋权 $(1,-1,-1,1)$，再各乘 $f(\pi(x))$。棋盘每点的原像都有 128 个基点。向量 $e_1-e_2$ 与 $e_3-e_4$ 生成 64 个平移，再加 $(4,0,4,0)$ 的陪集就得到整个核。每条混合边的 $(n,m)$ 增量为 $(2,0)$，因此源边起于时间二，中点在时间三，终点在时间四。顶点映射 $x\mapsto(1,0,1,0)-(13)(24)x$ 和 $x\mapsto(2,0,1,0)-x$ 在边基点上诱导出前述两个反射。无向边翻转时须按新边向量的负方向移动基点。两种反射的顶点时间镜面分别在一与 $3/2$，整条源边在两种情形下都严格位于正侧。等距提升要把四个权重同时乘以 $1/\sqrt{512}$。在平坦平方边长内积下，令 $H=D^2S_R$，其中 $S_R=\sum_f A_f\delta_f$。平移和两对坐标的组内互换均与 $H$ 对易。在每个选定动量上，对两次互换都为奇的扇区只有一维。组装 Hessian 的格点模板可得 $H/\sqrt5$ 在该扇区的本征值 $-K$（`NUM`）。选用谱绝对值处方（`MODEL`），以 Moore–Penrose 广义逆 $|H/\sqrt5|^+$ 为归一化的裸协方差。在等距提升的子空间上，该协方差限制为去掉常数模的 $C$（`ARGUED`）。采用 $|H|^+$ 则给出 $C/\sqrt5$，公共正因子在比值中约去。本节对修正符号的配对采用约化二次型。四维作用取 $-S_R/\sqrt5+S_{\rm hinge}$，其中 $S_{\rm hinge}=(1/20)\sum_{p,\{a,b\}}Z_{ab}(p)^2$，$Z_{ab}(p)$ 为顶点 $p$ 处相对于生成元对 $\{a,b\}$ 的横向铰链角亏加权和。系数 $1/20$ 是模型选择（`MODEL`）。在平坦背景上，$S_{\rm hinge}$ 的投影 Hessian 贡献 $(T-V)^2/10$，因此完整归一化作用在交叉扇区给出 $K'=K+(T-V)^2/10$（`ARGUED`）。在无限四维格上，纤维平均沿两个横向方向延展。[Q4 有限盒提升与反射](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295394546) · [Hessian 的原胞组装与归一化](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-flat-cell.py) · [交叉扇区符号](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-regge-transverse-polarization.py) · [四维铰链作用](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295502058)

四维边源 $W$ 具有紧支撑，并严格满足位移 Ward 恒等式（`ARGUED`）。记 $z_i$ 为单位平移，置 $u=(z_2-z_3,z_3-z_1,z_1-z_2,0)$、$v=(z_4-z_3,0,z_1-z_4,z_3-z_1)$。两者对 $\mathbf1$ 和 $z$ 的双线性内积都为零。在跨两个坐标的边上，对 $i<j$ 取 $W_{ij}=u_iv_j+v_iu_j$，在轴向边上取 $W_i=2u_iv_i(1+z_i)$。方向 $i$ 的位移系数就为 $\sum_j(u_iv_j+v_iu_j)(z_i z_j-1)=0$。取 $z=(x,x,y,y)$ 时只余上述四条混合边，原有符号再乘 $(x-y)^2$。置 $x=e^{i(t+s)}$、$y=e^{i(t-s)}$，将 $W$ 乘以 $z_1/z_3-z_3/z_1$，得到用于计算配对的探针。其支撑中所有边端点的时间都在 $\{2,3,4\}$ 内。相对于投影后的原两点源，这相当于作横向差分 $T_2+T_{-2}-2$，其中 $T_h$ 将 $m$ 平移 $h$。空间周期为八时，该差分作用于 $f$ 恰得 $-2f$，故表中的配对除以方差后保留原值。[Q4 Ward 构造与有限盒复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295394546)

作无限体积的区间计算（`NUM`）时，在每个半段上将 $B_0,B_4,-cB_3$ 各乘同一半段的 $\sigma$ 输入区间的四次幂，再取两个半段的区间包络。仍用同样的 8,192 个完整子区间，每段计一次，按同样的方法作区间求和与相除。两种符号的加权方差区间和下端点均大于零。此时 $K$ 的两个比值分别在 $(0.15054,0.15108)$、$(-0.11188,-0.11143)$ 内，$K'$ 的比值则在 $(0.08696,0.08736)$、$(-0.10168,-0.10123)$ 内。这些配对采用交叉扇区的投影协方差。若要算出紧支撑源的完整四维结果，还需投影动量族以外的协方差。

若有限 Laurent 支撑的守恒源在该动量族上只余交叉偏振，则其限制在原点至少二阶消失（`ARGUED`）。把该限制写成一个标量乘以交叉符号 $\epsilon_S$，其他边型的符号取零。置 $z_i=e^{ik_i}$。以动量为变量，Ward 恒等式的一次项给出 $\sum_S W_S(0)e_Se_S^\mathsf T=0$。用 $\epsilon_S$ 加权得到的矩阵非零，因此共同标量的常数项为零，全部 $W_S(0)$ 都消失。再比较二次项，张量 $A_{ijk}=\sum_S(e_S)_i(e_S)_j\partial_kW_S(0)$ 对前两个指标对称、对后两个指标反对称。这两个对称性推出 $A=0$。沿限制动量平面求导，就得到共同标量的一次项也为零。未乘差分因子的 Ward 源 $W$ 以 $(x-y)^2=-4e^{2it}\sin^2s$ 达到二阶下界。计算配对时另乘 $x/y-y/x=2i\sin(2s)$，所得探针在原点三阶消失，沿 $t=0$ 的首项为 $-16i s^3$。[Q4 消失阶的最优性](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295394546)

## 全局欧氏共形惯性、零移位连通稳定带、全局 $\alpha = 2$ 排除与在壳四引力子交换 {#regge-global-stability}

将 [参数矩形证书](#regge-stability-rectangles)推进至完整四维欧氏环面、整条零移位稳定带、全局移位 $\alpha = 2$ 权重族与在壳四引力子散射，确立了七项精确模型内结果（追踪议题 `#3131` 与 `#3197`）：

1. **全局欧氏共形惯性 $(1, 0, 10)$ 与围道转动正定精度（PROVED / CERT / OPEN）**：在 $g_E = (1/40) \oplus (I_3 - J_3/8)$（以及 $(11/50) \oplus (I_3 - J_3/6)$ 与各自开参数邻域）处，四变量 Cayley–Bernstein 证书证明完整十一维规范商的 Gibbs 精度矩阵 $-H_E(\chi)$ 在每个非单位特征标 $\chi \in \mathbb{T}^4 \setminus \{\mathbf{1}\}$ 上均具精确惯性 $(1, 0, 10)$（零动量重块惯性 $(0, 0, 5)$，行列式 $110{,}592$）。采用边起点傅里叶约定时，离散迹扰动 $t_u = u^{\mathsf T} g_E u$ 在整个去点环面 $\mathbb{T}^4 \setminus \{\mathbf{1}\}$ 上均满足 $t^\dagger (-H_E(\chi)) t < 0$，保证与唯一负模方向非零重叠。将唯一负模沿虚轴旋转后，旋转高斯坐标中的精度矩阵 $G_\chi - 2\mu_\chi P_-(\chi) \succ 0$ 严格正定；三分量约束空间场在坐标时间上满足格点与链路反射正性（并经 $a \mapsto -a$ 延拓至零移位稳定区的欧氏反射覆盖），而坐标时间反射仍无法在完整 Kuhn 边代数上定义几何作用（指定围道下完整边代数的反射正性仍属 `OPEN`）。

2. **连通三矩形覆盖、完整带区 $-2/7 \le b < 0$、全局上确界 $2/9$ 与 $b = -3/10$ 代数切点（PROVED / CERT / OPEN）**：对未修改零移位族 $g(a, b) = (-a) \oplus (I_3 + b J_3)$，五变量 Cayley–Bernstein 证书在连通交叠闭矩形 $A_1 = [1/50, 17/100] \times [-9/50, -3/25]$、$A_2 = [4/25, 21/100] \times [-9/50, -7/50]$ 与 $A_3 = [41/200, 11/50] \times [-7/40, -31/200]$（总面积 $27/2500$，连接 $g_*$ 与 $(11/50, -1/6)$）上确立全布里渊区时间稳定、正定交叉形式、无静态倍增点与全方向严格长波亚光速（由解析归一化矩阵束 $sI - B(\widehat p) + O(r^2)$ 控制含重根处各方向极限群速度）。精确约去 $a^3$ 与 $(-b)^1, (-b)^1, (-b)^3$ 因子后，证书覆盖**整条**带区 $-2/7 \le b < 0$、$0 < a < -3b(2b+1)^2$（精确面积 $118/2401$），在 $b = -1/6$ 上稳定点可任意逼近全区上确界 $a = 2/9$ 而不取到它。在 $b = -3/10$ 处，精确 $\mathbb{Q}(t_c)$ Cayley–Bernstein 证书（局部径向盒加 $18$ 类残余单元）证实全区稳定区间恰抵精确对角上界 $a_c = 243/832 - 153\sqrt{17}/4160$（在 $a_c < a < h(-3/10)$ 内出现实增长时间根）。下文第 5 项进一步将完整上界带区延拓至其精确代数转变点 $b_* = -1/\sqrt{12}$。

3. **移位 $\alpha = 2$ 全局四次障碍、严格正对角排除与完整无界射线排除（PROVED / CERT / OPEN）**：在移位 $\alpha = 2$ 背景下，时间根位于单位圆、每个正频根全核上交叉形式严格正定且无静态倍增点共同迫使每个非平凡空间符号角点（及全局时间洛朗次数）满足 $\deg_w \mathcal{Q}_{H_W}(w; \mathbf{y}) \le 4$（$w = z + z^{-1}$），将常系数及互易最近时间半正定稳定子限制在零测度真代数子集中。在 $\mathbf{y} = (s, s, s)$ 上对首项子式作精确 Cauchy–Binet 枚举（时间块 $96$ 负 $0$ 正、空间块 $48$ 负 $0$ 正）排除全部严格正对角常权重及满足 $b_f > 0, a_f \ge 2b_f$ 的对角互易最近时间权重 $a_f + b_f(z + z^{-1})$。此外，整条无界 $S_3$ 不变半正定射线 $W_\tau = W_{\mathrm{total}} + (\tau - 1)\Pi/18$（$\tau \ge 0$）均不满足联合稳定：$0 \le \tau \le 4/3$ 时七次 Sturm 计数证得 $\mathbf{y} = (-1, 1, 1)$ 处存在 $(-4096, -1)$ 内离原点实增长根，而 $\tau \ge 4/3$ 时静态单调性（$W(1) \succeq \frac{2}{27}\Pi$ 或 $\frac{1}{10}I$）迫出静态倍增点。其余降次轨迹内的可行性仍属 `OPEN`。

4. **主阶在壳四引力子 MHV KLT 等式（$16$）对照四阶极点移位与有限格距规范补缺陷（PROVED / CERT / OPEN）**：在 $g_*$ 处，于标准正交标架 $C^{\mathsf T} g_*^{-1} C = \eta$ 的守恒零质量在壳运动学（$k_1 = (-1,0,0,1)$、$k_2 = (-1,0,0,-1)$、$k_3 = (1,1,0,0)$、$k_4 = (1,-1,0,0)$，螺旋度 $--++$）下，直接接触项与交换项给出按动能项正则归一化的主阶 MHV 振幅 $16 = -s_{12} A_4(1,2,3,4) A_4(1,2,4,3)$（去掉共同因子 $i$ 后；度量坐标接触项 $-11/32$，de Donder 规范与轴向规范逐道一致给出 $-9/16, -25/64, -25/64$，且 $++++ = -+++ = 0$）。在空间轴向（$p = e_1$）四阶处，两条线偏振极点发生规范无关劈裂，色散 $\Omega^2 = q^2 + \gamma q^4 + O(q^6)$ 的修正系数分别为 $\gamma_{\mathrm{odd}} = -97/1440$ 与 $\gamma_{\mathrm{even}} = -3031/69120$，构成超出四维冗余曲率平方 EFT 的精确格点洛伦兹破缺特征。在三个内部道均远离极点的移位在壳奇宇称散射点（$q^2 = 6/5$，内道平方 $-24/5, 14/5, 2$），归一化轴向补空间树图给出 $\mathcal{M}(\lambda) = \frac{1122144}{175}\lambda^2 - \frac{48290341}{12250}\lambda^4 + O(\lambda^6)$，而将轴向 $s$ 道内部规范补空间换为倾斜补空间使 $\lambda^4$ 系数增加 $+10368\sqrt{3}/125$（同时单腿有限格距 Ward 缺陷 $A_4^{\mathsf T} Y_0 + A_2^{\mathsf T} Y_2$ 的时间列给出非零值 $-27\sqrt{3}/625$）。构造规范无关的有限格距四阶导数散射观测量仍属 `OPEN`。

5. **零移位精确转变点 $b_* = -1/\sqrt{12}$、完整上界稳定带与完整精确左端带区（PROVED / CERT）**：沿空间体对角线 $\mathbf{y} = (s, s, s)$，交替（$z = -1$）行列式显式分解为 $-6b[a F_b(X) - 4mh][4mn + aX(b^2 X^2 - 2bX + 3 + 6b)]^2$，证明对角交替上界 $a_{\mathrm{diag}}(b)$ 与齐次上界 $h(b) = -3b(2b+1)^2$ 恰好交于 **$b_* = -1/\sqrt{12}$**（追踪议题 `#3197`）。四变量 Cayley–Bernstein 桥接证书将全布里渊区严格时间稳定、正定交叉形式与全方向严格长波亚光速推广至**整条**严格上界带区 **$b_* \le b < 0, \; 0 < a < h(b)$**（精确面积 $7/48 - \sqrt{3}/18$；严格上界 $h(b)$ 为稳定区不取到的上确界，该带区与已认证的较小时间步长带 $-333/1000 \le b \le b_0$ 之并的精确面积为 $3{,}499{,}999/12{,}000{,}000 - 5\sqrt{3}/36 \approx 0.051104$，对照上包络面积 $\approx 0.054260$）。在 $b_*$ 以下，轴向、全部三个空间符号角点以及全部六条面 Gram 阈值均不给出低于 $a_{\mathrm{diag}}(b)$ 的上界，且精确有理切点 Cayley–Bernstein 证书在另外三条切片 $b = -97/306$、$-839/2577$ 与 $-89399/268797$ 上同样证实全区稳定区间恰抵精确对角交替上界。四变量有理 Cayley–Bernstein 证书（`PROVED / CERT`，追踪 `#3276`）进一步确立连续严格带 $-22199/66897 \le b \le b_* = -1/\sqrt{12}$、$0 < a < a_{\mathrm{diag}}(b)$：计重数共有六个单位圆时间根、交叉型正定、无静态倍增模，且所有方向的 TT 四阶极点移位均为负；在 $b_*$ 以下，两个对角交替特征标在上界处达到等号，而在 $b_*$ 处两者合并于空间恒等特征标且齐次 $z = -1$ 有质量模饱和上界（去心环面交替型在该处保持严格正定）。左端退化带区的精确上界为 $a_{\mathrm{diag}}$（`PROVED / CERT`，[证明与证书附录 #3393](https://github.com/the-omega-institute/trureturing-books/issues/3393#issuecomment-7252577750)）。令 $\varepsilon=1+3b$，上界展开为 $a_{\mathrm{diag}}=3\varepsilon-117\varepsilon^2/4+3771\varepsilon^3/16+O(\varepsilon^4)$。重缩放的有理 Cayley–Bernstein 图卡控制去点环面的端点行列式与全方向四次 TT 型。严格稳定岛覆盖整个带区 $-1/3<b<0$ 并恰抵对角与齐次上界，未决面积为零，总面积为 $0.0542601748932930530778167409892286614\ldots$。

6. **移位 $\alpha = 2$ 整个秩一常权重锥落入次数 $\le 4$ 降次轨迹及齐次秩一见证（PROVED / CERT / OPEN）**：在移位 $\alpha = 2$ 背景上，裸海森矩阵的正时间传递只支撑在四行，结合秩至多为 $r$ 的权重更新界可证任意常系数秩 $r$ 角亏权重均把规范商上的时间洛朗指数限制在 $[-(3+r), 3+r]$ 内；特别地，**整个**常系数秩一权重锥（为物理厄米正性取实对称）自动满足必要次数 $\le 4$ 条件 $[-4, 4]$（`#3197`）。一个支撑在 $13$ 维齐次角亏像上的显式 $S_3$ 不变秩一半正定见证将不稳定齐次极点移至 $z = -i$ 且带正交叉值 $4975/766$（而未投影的秩一见证在 $\mathbf{y} = (-1, -1, 1)$ 处仍留有离原点实增长根 $w = -122$）。该投影见证在全部七个非平凡空间符号角点及一个非实空间样点均存在增长模；时间根计数与交叉指标论证（`PROVED / CERT`，追踪 `#3276`）在齐次商非零、去心空间环面单位圆且无静态根、以及含交替角点端点检验在内的严格正频交叉前提下，排除了整个常系数实秩一半正定锥，并在保有齐次有质量极点对时一并排除秩二；更高秩及非严格交替检验仍属 `OPEN`。七个角点的次数约束等价于关于常权重的 42 个显式多项式方程。存在秩为 $32$ 的常半正定权重在全区满足次数上界。另有一个秩二半正定权重，其齐次商多项式正比于 $(w-2)^2$，而三负号角点上由 $w=371$ 产生增长模（`PROVED / CERT`，[证明与证书附录 #3393](https://github.com/the-omega-institute/trureturing-books/issues/3393#issuecomment-7252577750)）。在严格判据和非零齐次商多项式的前提下，任何可行的秩二权重都必须有正比于 $(w-2)^2$ 的齐次商多项式，并在每个符号角点具有端点负惯性指数 $(4,2)$。该轨迹内的可行性以及降次轨迹的最大秩仍属 `OPEN`。

   一个秩为 $44$ 的有理半正定投影将正时间传递限制在五行，满足全区规范商次数上界 $\deg_z\mathcal Q\le4$。一个秩为 $43$ 的投影使一般单边规范图卡中的原始行列式也满足同一次数上界。在三负号角点本身，正定权重见证满足 $\deg_z\mathcal Q\le4$。支撑在 $(30,37)$ 的双铰链族在 $(-1,-1,1)$ 处保留增长根 $w=-122$。该族在秩 $1$ 和 $2$ 时都包含齐次商恒零的见证，将严格交叉检验施加于齐次线时可排除这类见证。去心环面检验排除整个秩一锥以及所有空间置换不变的秩二权重。全区精确最大秩与非对称秩二可行性仍属 OPEN。 [#3503](https://github.com/the-omega-institute/trureturing-books/issues/3503#issuecomment-7254540556)

   在 $(a,b,s_0)=(6/5,-1/5,-1/5)$ 处的精确单形重建表明，$\alpha=2$ 时归一化角亏系数向量的常系数张成空间为 33 维。在七维反向时间传递空间中投影去掉六个方向，即得全区规范商次数至多为四的有理秩 $44$ 次数轨迹权重，且精确线性消元在七角点与齐次秩二判据下排除全部 1,225 个坐标双铰链支集。在 $(a,b,s_0)=(1/40,-1/8,1/1000)$ 处，未修改作用在每个非平凡空间特征上有六个单位圆根，正频交叉严格为正，无静态倍增，并且各方向的 TT 四阶修正严格亚光速。此移位破坏一般空间特征下的时间互反性。有效代数界表明以 $(1/40,-1/8,0)$ 为中心、半宽 $2^{-(10^{14}+2048)}$ 的三参数闭盒内保持全区时间稳定与严格四阶亚光速性。在固定移位线上，时间判据于 $[-63/5000,1/40]$ 内均成立。两侧最先失去严格性的是某个负的四阶 TT 极点系数增至零（等价地，正的四阶屏特征值降至零）。最优半径、全区权重最大秩与无约束非对称秩二可行性仍开放。 [#3721](https://github.com/the-omega-institute/trureturing-books/issues/3721#issuecomment-7258278118)

7. **$g_*$ 处全方向四阶双折射、精确 $O(q^6)$ 极点移位与单腿 Ward 反项（PROVED / CERT / OPEN）**：在 $g_*$ 处，闭式四阶色散迹与因式分解判别式证明 $\Omega^2 = q^2 + \gamma q^4 + \delta q^6 + O(q^8)$ 中的两条辐射移位 $\gamma_\pm$ 在球面 $S^2$ 的每一个空间方向上均严格为负（$\gamma_- \in [-97/1440, -1741/58320]$，$\gamma_+ \in [p_+(r_1) \approx -0.044060, -23/960]$，最大劈裂 $s(r_2) \approx 0.023774$），且**仅**在体对角直线 $(1,1,1)$ 以及由 $(-3/2, 1, 1)$ 坐标置换生成的三条**逆变**直线（对应比例于 $(-5, 3, 3)$ 置换的空间余向量）上重合（`#3197`）。在六阶处，精确二次域舒尔展开沿轴向 $e_1$ 给出 $\delta_{\mathrm{odd}} = 1067/648000$ 与 $\delta_{\mathrm{even}} = 648773/3981312000$，沿 $(1,1,1)$ 对两条偏振模均给出 $\delta = 33091/31104000$。任何规范不变四阶导数三次算子与任意带一致传输的局域微扰可逆场重定义均不能消去单腿 Ward 缺陷 $-27\sqrt{3}/625$，而显式局域规范非不变三次反项 $\frac{27}{475}\int h_{00}\sum_{\ell,i,j=1}^3 (\partial_\ell^2 h_{ij})^2\,d^4x$ 在保持二次海森矩阵不变的同时于指定奇偏振运动学处精确消去该缺陷。对两条辐射在壳腿与由守恒确定的位移腿（`PROVED / CERT`，追踪 `#3276`），在轴向动量处交换两个横向软探针，每个平移不变局域四导数三次度规反项在 $\eta = 0$ 处的一阶软导数相同，而格点 Ward 缺陷的反对称导数为 $-39$，从而在固定二次海森矩阵下即使容许任意空间系数也排除了该导数阶数局域三次反项的全运动学抵消。在四导数阶，一致传递在壳态与规范生成元的局域场重定义保持软极限残差 $-39$ 和实零锥取值 $664/125$（`PROVED / CERT`，[证明与证书附录 #3393](https://github.com/the-omega-institute/trureturing-books/issues/3393#issuecomment-7252577750)）。若要解出全运动学三次 Ward 方程，独立的二次反项必须消除轴向 TT 劈裂（即使容许偏振基旋转，也须满足完整 $2\times 2$ 软条件 $R_{\mathrm{TT}}^{\mathsf T}B+BR_{\mathrm{TT}}=0$）。结合已继承的精确 $O(k^2)$ Einstein–Hilbert 四度规顶点（`#2864`），减去截至场四次的全部重模消去后四导数项，所得截至场四次的 Einstein–Hilbert 补全在 de Donder、坐标轴向与倾斜规范补下均给出精确为零的四阶散射系数。

   原作用量在移位极点上的振幅保留其规范补差异。对 $g_*$ 处仅含度规的补全，完整三次微分同胚 Ward 恒等式通过领先零锥上的 Killing 助推强制四阶 TT 极点移位为零。精确保叶项 $-\gamma_0 N\sqrt{\det\gamma}\,\mathcal R_{ij}\mathcal R^{ij}/2$ 给出截至四导数的色散 $\Omega^2=q^2+\gamma_0q^4$。在给定的守恒等模 TT 散射点及所述度规归一化下，de Donder、坐标轴向与倾斜规范补给出同一四阶系数 $7\gamma_0$。空间动量模不等时，lapse 缩并可以非零。 [#3503](https://github.com/the-omega-institute/trureturing-books/issues/3503#issuecomment-7254540556)

在有限平直欧氏 Regge 格上，取对角时间 $n=y_1-y_2$，时间周期 $N$ 为无扭偶周期，逐层固定空间平均为零，反射 $\theta$ 交换轴 1、2。记 $h$ 为实平方边长扰动，$v$ 为物理商删去的列，$G_{m,j}=(z^{s_m}-1)(s_m)_j$ 为顶点位移矩阵，其中 $s_m$ 是掩码 $m$ 的边步。设物理商上的自由高斯律 $\nu_0$ 在闭半圆 $0\le n\le N/2$ 的代数 $\mathcal A_+$ 上满足反射正性。该代数由允许读数的有界可测函数构成，允许读数的行同时消去 $G$ 和 $v$。

对不交掩码 $a,b$，记 $U=z^{s_a}$、$W=z^{s_b}$，以 $u_m$ 取第 $m$ 个边坐标。构造

$$
K_{a,b}=(U-1)(W-1)u_{a+b}-(UW-1)\bigl[(W-1)u_a+(U-1)u_b\bigr].
$$

代入 $G$ 后，公因子为 $(U-1)(W-1)(UW-1)$，余下的向量为 $s_{a+b}-s_a-s_b=0$。取 $K_1=K_{8,4}$、$K_2=K_{11,4}$，其中 $s_4=e_3$、$s_8=e_4$、$s_{11}=e_1+e_2+e_4$。若 $c_i=K_i v$ 都是由 $e_1+e_2,e_3,e_4$ 的空间平移生成的实有限卷积，则 $R=c_1K_2-c_2K_1$ 满足 $RG=0$、$Rv=c_1c_2-c_2c_1=0$。它的平移和边端点都留在同一层，因此 $Rh$ 是该层的实值允许读数。

记 $V_n$ 为 $P((Rh)_y)$ 在第 $n$ 层的总和，其中 $P(t)=\lambda t^3/6+\mu t^4$，$\lambda\in\mathbb R$、$\mu>0$。反射固定 $R$ 所用的掩码与空间平移，并重新排列层和中的格点，故 $\theta V_n=V_{-n}$。令 $V=\sum_n V_n$、$V_+=\sum_{n=1}^{N/2-1}V_n+(V_0+V_{N/2})/2$，便有 $V=V_++\theta V_+$。由 $P$ 有下界，$0<Z=\mathbb E_0[e^{-V}]<\infty$，且 $e^{-V_+}$ 是 $\mathcal A_+$ 中的有界乘子。于是对每个 $F\in\mathcal A_+$，乘积 $M=e^{-V_+}F$ 仍在同一代数中，且

$$
\mathbb E_{\nu}[\overline{\theta F}F]=Z^{-1}\mathbb E_0[\overline{\theta M}M]\ge0,
\qquad d\nu=Z^{-1}e^{-V}d\nu_0.
$$

由 $P''(0)=0$，作用量在所选平直背景处保留原二次核。要把此构造用于具体 Regge 物理商，须核验实际删除列给出的层内卷积与非零读数，以及自由律在这一对角时间代数上的反射正性。相互作用的张量谱权和无限体积极限仍待确定。

粒子若能在空间切片内移动，其一步转移须满足两端 Ward 恒等式。沿对角时间 $n=y_1-y_2$，步长 $s=e_1-e_2$ 前进两层，切片基取 $(b_1,b_2,b_3)=(e_1+e_2,e_3,e_4)$。设正自伴两层转移矩阵 $K(p)$ 的孤立本征值 $k(p)>0$ 有连续谱投影，且在零粒子动量 $p=(1,1,1)$ 的连通邻域内实解析且非常数。令 $q=e^{i\eta}$ 为四维转移相位，$q_B=(q^{b_j})_j$ 为其空间部分。设边顶角 $J=(J_e)_e$、端点生成元 $\mathcal D$ 和删列 $v$ 连续，并在 $p,q$ 各自的单位相位附近、$q_B\ne(1,1,1)$ 时满足下式。

$$
JG=q^s\mathcal D K(p)-K(pq_B)\mathcal D,\qquad G_e=(q^e-1)e^{\mathsf T},\qquad Jv=0.
$$

用连续局部标架取出射与入射带内矩阵元。即使 $\mathcal D$ 混合内部态，右侧的标量因子仍是 $q^s k(p)-k(pq_B)$。记投影后的边顶角为 $j_e$，$q=1$ 处的端点行矩阵元为 $d^{\mathsf T}$。令 $W=\sum_j b_j\partial_{\arg p_j}k$、$V=ks+iW$、$\tau=\sum_e j_e(p,1)ee^{\mathsf T}$。Ward 等式两侧的一次项分别为 $i\eta^{\mathsf T}\tau$ 和 $i\eta^{\mathsf T}Vd^{\mathsf T}$。允许的方向稠密，故 $\tau=Vd^{\mathsf T}$。平方边应力对称，且 $s^{\mathsf T}V=2k$，于是 $2kd=V(d^{\mathsf T}s)$，从而 $\tau=cVV^{\mathsf T}$，此处均为普通转置。

连续性给出 $J(p,1)v(1)=0$。设 $v_e(1)=2e^{\mathsf T}Ce$，其中 $C=2(5I-\mathbf1\mathbf1^{\mathsf T})-5ss^{\mathsf T}$。则 $Cs=0$，且 $C$ 在 $s^\perp$ 上的特征值为 $2,10,10$，因而

$$
0=2\operatorname{tr}(C\tau)=-2cW^{\mathsf T}CW.
$$

凡 $W\ne0$ 处都有 $\tau=0$。由色散的实解析性与非恒定性，这些点稠密。带内矩阵元连续，故零粒子动量处的应力也为零，按静止应力 $\tau=m_gss^{\mathsf T}/2$ 归一的牛顿单极 $m_g$ 因此消失。从有限周期格出发，须建立满足上述恒等式的连续符号或体积极限。具体的耦合模型还须核验实际删列、物质两端协变性和联合反射正性。

在平直四维欧氏 Regge 格上，取背景度量 $g=I-\mathbf1\mathbf1^{\mathsf T}/5$、法向时间 $y_1-y_2$ 和二次核 $H=20K$，令源与平方边长线性耦合。取静态相位 $z=(1,1,e^{ik},1)$，其中 $0<|k|\ll1$，物理动量为 $p=kg^{-1/2}e_3$。记 $u_m$ 为掩码 $m$ 的单位边源，掩码 $1,2,4,8$ 对应四个坐标轴。取 $D=u_1+u_2-u_3/2$ 与 $L=5u_8/4$。所用边步 $s_m$ 的第三分量均为零，故 Ward 因子 $z^{s_m}-1$ 逐项为零。写 $\ell_m=g^{1/2}s_m$，两源在正交标架中的应力分别为 $(\ell_1-\ell_2)(\ell_1-\ell_2)^{\mathsf T}/2$ 和 $5\ell_8\ell_8^{\mathsf T}/4$。它们是沿正交方向的单位秩一投影，分别代表静止尘埃与横向压力。

在包含时间方向的三维横截面 $p^\perp$ 上，裸核的领先二次型为 $|p|^2[h:h-(\operatorname{tr}h)^2]$。固定 Weyl 迹翻转给协方差增加 $2ww^*/(-w^*Hw)$，沿所取相位有 $Dw=Lw=2$，且 $-w^*Hw=24|p|^2+O(|p|^4)$。[四维单胞与静态交换复算](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-regge-flat-cell.py)

令 $Jh=I_{p^\perp}\operatorname{tr}h$。由 $J^2=3J$，直接相乘得 $(I-J)^{-1}=I-J/2$。两应力的迹均为一，尘埃应力的平方范数为一，与压力应力的缩并为零。因此裸核的两个极点系数为 $1-1/2$ 和 $0-1/2$，翻转给每项增加 $2\cdot2\cdot2/24=1/3$。

$$
\begin{aligned}
\lim_{k\to0}|p|^2\bigl(C_{\rm b}(D,D),C_{\rm b}(D,L)\bigr)&=(1/2,-1/2),\\
\lim_{k\to0}|p|^2\bigl(C_{\rm flip}(D,D),C_{\rm flip}(D,L)\bigr)&=(5/6,-1/6).
\end{aligned}
$$

长波极限下，尘埃与压力的交叉交换同尘埃自交换之比，裸核为 $-1$，固定迹翻转后为 $-1/5$。要把这个欧氏比值与物理引力测量相联系，还需建立相应的洛伦兹动力学与物质耦合。

## 给出修正交叉核的四维铰链作用 {#ou-regge-ten-sheet-action}

`ARGUED` 手工推导。`NUM` 第一轨的铰链星导数恒等式逐项核对了全部 1,800 个有理系数，有限盒矩阵也用精确算术核对。

在平坦度规 $I-\mathbf1\mathbf1^\mathsf T/5$ 的四维链式剖分上，取各边的平方长度为变量。五个生成元为四个坐标步长 $e_1,\ldots,e_4$ 及 $-\sum_{i=1}^4 e_i$。对格点 $p$ 和任意一对不同的生成元 $a,b$，只保留横向三角铰链 $(p,p+r,p+s)$，即满足 $\det[a,b,r,s]\ne0$ 的铰链。角亏 $\varepsilon_h$ 是 $2\pi$ 减去与铰链 $h$ 相邻的四单纯形在该处的内二面角之和。第一轨的加权和 $Z_{ab}(p)$ 给其中 36 个四价铰链各赋权 $1/6$，给 18 个六价铰链各赋权 $\sqrt3/9$。[Loning 的第一轨铰链星与导数精确复算 `verify_hinge_rows`](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L248-L265)

$$
S_{\rm hinge}=\frac1{20}\sum_{p,a<b}Z_{ab}(p)^2.
$$

所有量都由非退化欧氏单纯形的边长和固定的邻接关系定义。五个单纯形方向的排列与整体变号保持横向性及邻接数，因此作用具有 $S_5\times C_2$ 的全部 240 个对称。局部平坦的四维实现上，各铰链角亏都为零。

以边的起点 $p$ 为基点，记 $h_e(p)=\delta\ell^2_{p,p+e}$，故 $h_{-e}(p)=h_e(p-e)$。令 $T_e f(p)=f(p+e)$、$D_e=T_e-I$。在平坦背景上，$\delta Z_{ab}(p)=(L_{ab}h)(p-a-b)$，其中 $L_{ab}h=D_aD_bh_{a+b}-D_{a+b}(D_bh_a+D_ah_b)$。由于 $Z_{ab}$ 在背景上为零，且平移不改变平方和，$S_{\rm hinge}$ 的 Hessian 为 $(1/10)\sum_{a<b}L_{ab}^*L_{ab}$。每行都消去顶点位移。代入 $h_e=2D_e\langle e,\xi\rangle$ 后，只余 $2D_aD_bD_{a+b}$ 作用于 $(a+b)-a-b$ 与 $\xi$ 的内积。

另一个非线性实现使用三角片的内禀角。生成元片内的六点邻环为 $a,a+b,b,-a,-a-b,-b$，记 $\kappa_{ab}$ 为 $2\pi$ 减去环中央顶点的六个三角形内角之和。三角形在平坦背景的面积为 $A=\sqrt{15}/10$。相差一个平移后有 $4A\,\delta\kappa_{ab}=L_{ab}h$，因此 $(3/25)\sum_{p,a<b}\kappa_{ab}(p)^2$ 给出与 $S_{\rm hinge}$ 相同的平坦背景 Hessian。三角片在平坦环境中弯折时，其内角可以改变，而铰链构造在这一变形过程中始终为零。[内禀角导数 `verify_intrinsic_row`](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L164-L182) · [十行的对称性及投影符号 `verify_symmetries_and_symbol`](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L51-L105)

在动量 $(t+s,t+s,t-s,t-s)$ 的交叉偏振上，置 $x=e^{i(t+s)}$、$y=e^{i(t-s)}$、$T=2\cos t$、$V=2\cos s$。只有分别从两对坐标中各取一个生成元所对应的四行可能非零。以 $p$ 为中心的 $\delta Z$ 各行振幅为 $\pm(x-1)(y-1)/(xy)$，当 $x=1$ 或 $y=1$ 时四行同时为零。交叉偏振的平方范数为四，因此 Hessian 增量为 $|x-1|^2|y-1|^2/10=(T-V)^2/10$。按第 10 章的平方边长归一化，完整作用为 $-S_R/\sqrt5+S_{\rm hinge}$，其中 $S_R=\sum_h A_h\varepsilon_h$。内禀构造在同一作用中替换 $S_{\rm hinge}$。裸交叉核的符号为 $K=(12-2T^2-TV)/20$，修正后为 $K'=(6+V^2)/10-VT/4$。在 $(t,s)=(0,\pi/2)$，裸项为 $1/5$，增量为 $2/5$。当 $0<|V|<2$ 时，时间特征方程在 $T$ 中恰有一根 $T=2(6+V^2)/(5V)$。当 $V=0$ 时，所有时间动量上都为 $K'=3/5$，协方差仅有时间接触项，没有有限的时间特征根。当 $|V|=2$ 时，根到达无质量端点 $T=V$。

有限盒证书取对角时间 $n=\sum_i x_i$ 和横向坐标 $m=x_1+x_2-x_3-x_4$。投影后的 $8\times4$ 棋盘子格包含满足 $n\equiv m\pmod 2$ 的 16 个格点，每点有 15 个平方边长变量。时间方向周期，横向反周期。每个约化格点取一份平直 Hessian 的局域模板，再按上述边界条件约化。对互换 $(12)$、$(34)$ 的 $(+,-)$ 和 $(-,+)$ 扇区，在顶点位移的规范商空间上取修正动能二次型的逆。记 $q_{n,m,S}$ 为基点在 $(n,m)$、边掩码为 $S$ 的平方边长变分（位 $1,2,4,8$ 表示沿四个坐标方向的步长）。下标 $n$ 按周期约化，$m$ 每跨一个周期 $4$ 变号。将下列第一个未经归一化的环源正交投影到 $(+,-)$ 扇区，得到 $F_A$，将第二个投影到 $(-,+)$ 扇区，得到 $F_B$。

$$
\begin{aligned}
&q_{0,0,4}+q_{1,-1,7}-q_{2,0,5}-q_{0,0,5},\\
&q_{0,0,1}+q_{1,1,13}-q_{2,0,5}-q_{0,0,5}.
\end{aligned}
$$

两个投影源都规范不变。源所用的边的端点均在 $0\le n\le4$，包括接到固定切片 $n=0$ 和 $n=4$ 的边，每条边的中点都满足 $0<n<4$。若要求每条边的两个端点都严格位于固定切片之间，则该盒上两个混合扇区的规范不变线性源空间维数都为零。站点反射 $\Theta_\pi\colon x\mapsto-\pi x$ 交换两个扇区，其中 $\pi$ 分别取 $(13)(24)$ 和 $(14)(23)$。每个单扇区的反射自配对都为零。第一个反射的两个非对角元均为 $-18669775/72300592$，第二个反射的两个非对角元均为 $+18669775/72300592$。因此相应的 $F_A+F_B$ 和 $F_A-F_B$ 的反射配对均为 $-18669775/36150296$。凡在该盒上保留这一混合扇区协方差的全高斯处方，在这两种反射下都不满足反射正性。双偶扇区的正、负、零惯性为 $(94,2,32)$。这两个负模使未作围道旋转的完整投影高斯权在位移商空间上也无法归一化。固定版本的 `box_check` 在裸矩阵上加入铰链项，并精确核对修正后的扇区惯性及组合见证 $-2|r|$，其中 $r$ 为一个非对角配对。[修正混合扇区复算 `box_check`](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/replay/regge_ambient_hinge_action.py#L108-L156) · [裸模板与位移商空间 `Box`、`Sector`](https://github.com/the-omega-institute/trureturing-experiments/blob/f4f7604fcbd6830b8671ff7b1af7f00773aeceaa/experiments/ch39-omega-research/replay/ch39-regge-vector-sector-reflection.py#L277-L414)

## 带符号的周期输运与临界雷吉–希格斯体积 {#ou-regge-central-period-signs}

`ARGUED` 固定[第十一章](ch11-induced-gravity-and-dark-energy.md#ou-critical-regge-volume-sectors)的八层格和仿射希格斯作用，取链矩阵落在 $SU(2)$ 中心 $\{\pm I_2\}$ 的平坦联络。在 $\Gamma=\Gamma_c$、$\beta=\xi v_*^2$ 时，配分函数及所有非负阶体积矩有限，当且仅当四条基本闭路至少有一条符号为负。四次同端点路径的带符号输运比较足以判定这一点。即使允许自适应选择路径，最坏情况下也需要四次。

周期覆盖的基为 $8e_0,4(e_0+e_1),4e_2,4e_3$。格点归约取高度 $(x_0-x_1)\bmod 8$，而 $x_1\bmod4$ 的修正项 $4\lfloor(x_0-x_1)/8\rfloor$ 模四消失。任何可缩闭路的链符号乘积都等于一。在单连通覆盖空间内，从固定顶点沿一条路径取符号乘积，即给终点赋予与路径无关的符号。每次周期平移将所有顶点符号同乘一个因子。四个因子确定周期格到 $\{\pm1\}$ 的特征标 $\chi$。反过来，选定基本域代表元的符号再按 $\chi$ 延拓，即得到具有指定闭路乘积的链符号。改变代表元符号只作顶点规范变换。因此共有十六个扇区，其射影链作用相同。[固定版本的格点及反周期证书](https://github.com/the-omega-institute/trureturing-experiments/blob/576a58c3a236509e6a9ff4134e2508b2a5e0efa1/experiments/ch39-omega-research/replay/ch39-regge-higgs-antiperiodic-gap.py#L9)

在覆盖空间的平行标架中，以真空模长为单位记希格斯场为 $X$。对容许的归一形状 $s$，令 $T(s,X)=V(s)^{-1}\int (|X|^2-1)^2\,dV_s$。形状域有紧致且非退化的闭包。参考单纯形上的范数等价以及各单纯形相对体积的一致正下界，使仿射场的四次积分一致控制各顶点模长的四次幂。因此 $T(s,X)\ge c\sum_v|X_v|^4-C$，其中 $c>0$。若 $T=0$，每个单纯形内的仿射场恒有单位模长。仿射线段的平方模长恒定要求两端向量相等，所以场在平行标架内为常量。负周期符号排除了非零常量场。由 $X$ 上的强制增长和形状闭包的紧致性，每个非平凡扇区均有一致的 $\inf T>0$。

将平方边长写成 $a s$，其中 $a>0$，于是 $V(a s)=a^2V(s)$。在 $\Gamma_c$ 处，对希格斯势配方得到尺度项 $-a^2V(s)\Gamma_c T$。其余指数有上界 $Ca(1+\sum_v|X_v|^2)$。将四次增长估计取一小部分与 $\inf T>0$ 合用，再换元 $Y_v=\sqrt a\,X_v$，即可用一个可积的四次场权重与 $a^{6655+2k}\exp(-c_0a^2+C_0a)$ 的乘积控制第 $k$ 阶体积矩的被积函数，$k\ge0$。幂次来自 $7680-2\cdot512-1+2k$。在平凡扇区，取常量单位真空周围半径 $1/a$ 的场管。曲率匹配使真空上的曲率和凝聚项抵消，且在 $a\ge1$ 时场管上的剩余指数一致有界。该场管贡献至少为 $\int_1^\infty a^{7680-4\cdot512-1}\,da$ 的一个正倍数，故发散。

每次比较取两个同端点路径，分别搬运同一初始单位双重态，并在一个标架内作带符号比较。若提升后的两终点相差周期 $v$，两个输出便相差 $\chi(v)$，其带符号内积正是这个读数。四个绕行类若张成周期格对其二倍子的商，即可确定 $\chi$。对任何少于四次比较的程序，沿全正报告选出的类存在一个共同消去它们的非平凡特征标。它产生相同报告且配分函数有限，平凡扇区则发散。因此当其余三个符号已知为正，高度比较即可判定。其余符号未知时，负的高度符号也足以保证有限性。

`MODEL` 比较需要实际基本表示的输运和带符号参考。反足旋子的射影霍普夫记录相同。若这个符号可输入[固定窗宽的 Fejér 标定](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)，并沿用独立制备的带符号零点谱，则在 $Q\ge4096$ 时两种期望读数至少相差 $2c$，其中 $c$ 为既有斜率下界。要得到无条件的体积预测，还需要该模型在各扇区上的测度。

## 同一非平坦反射不变 Regge 扇区中的两项圆输运配准 {#ou-curved-regge-pell-reflection}

`MODEL` 固定规范正 Pell 比较及原始点为 $(65,0,0,0),(39,52,0,0),(15,20,36,48)$ 的锐角直角比较。在共同左体标架中，正归一化相对四元数分别为与 $(4tN,2t,-1,-1)$ 成比例的 $A$（$N=2t^2+1$）及 $B=(15,0,-4,3)/(5\sqrt{10})$。带符号算子次序为折行后逆直达。两轴不同阻碍共同平坦配准。以下给出实际八层 Kuhn 商格上一个规定的非平坦基本 $\mathrm{SU}(2)$ 链路赋值，周期基为 $(8e_0,4(e_0+e_1),4e_2,4e_3)$。

用 $(x_0-x_1\bmod8,x_1\bmod4,x_2\bmod4,x_3\bmod4)$ 表示顶点，$o$ 为原点、$d=e_0+e_1$。置 $U(o\to e_0)=U(o\to e_1)=A,U(o\to d)=B$，其他正向 Kuhn 链路均为恒等，逆向链路取逆。以 $o$ 为基点的八个相邻 $e_0$ 步的乘积为 $A$，四个相邻 $d$ 步的乘积为 $B$。三角 Kuhn 面 $(o,e_0,d,o)$ 的 holonomy 为 $B^{-1}A\ne1$。格点反射 $\vartheta$ 交换坐标 0 与 1，因 $8e_1=-8e_0+2(4d)$ 保持周期格，且交换前两个特殊链路并固定第三个。因此整个联络反射不变。这是基本 Higgs 作用中的固定链路赋值，Regge 度量仍由平方边长决定。

`ARGUED` 采用临界耦合 $\Gamma=\Gamma_c>0$、$\xi=0$ 且裸曲率系数 $\beta$ 为任意固定实数时的五锚仿射 Regge–Higgs 作用，并取局部单形形状截断 $\chi_\sigma\ge1/16$。每个锚点将五个顶点场输运到该锚并仿射插值，再平均五项作用。配方后势作用指数为 $-\Gamma_c W$，其中 $W$ 对各锚平均的 $(|F_{\sigma,a}|^2-1)^2$ 积分，动能指数非正。对该欧氏单形定义域上的平方边长与 Higgs 实分量作乘积 Lebesgue 积分。

将平方边长写成公共因子 $a$ 乘以全局最大值为一的形状变量。暂时用每个单形自身的最大平方边长归一化，其 Gram 迹至多四、行列式至少 $1/16$、最小特征值至少 $1/(16\cdot4^3)$。用基向量与其差向量给出各归一化平方边长下界。通过有限边相连的单形复形传播此界，得到各全局归一化边长与单形体积的一致正下界。因此形状域有紧非退化闭包、有限径向形状测度，并在等边邻域有正质量。公共尺度的径向因子为 $a^{7680-1}da$，总体积按 $a^2$ 缩放。

记 $W(s,X)$ 为归一化形状 $s$ 上的平均势积分。各参考单形上仿射场的 $L^4$ 范数由有限维范数等价控制各顶点场模长的四次幂。锚输运酉性与一致形状界因而给出 $W(s,X)\ge c\sum_v|X_v|^4-C$，其中 $c>0,C$ 有限。$W$ 的零点将迫使各锚仿射场在单形全体点的模长为一。两个不同单位向量的仿射线段中点模长小于一，故各锚输运后的顶点场均相等，等价于各格边上顶点场平行。四步对角周期迫使单位模的 $X_o$ 满足 $BX_o=X_o$，但固定非恒等单位四元数 $B$ 的左乘无非零不动向量。由于 $B$ 固定，此结论对正 Pell 参数一致。由强制增长与紧性，在全部归一化形状和场上 $W\ge\delta>0$。将此界与四次增长界取小的正权重混合，得 $W\ge\delta/2+c'\sum_v|X_v|^4,c'>0$。

缩放形状上的势为 $a^2W$。代入 $Y_v=\sqrt a X_v$，任意实数 $k\ge0$ 的未归一化 $k$ 阶体积矩至多为某有限常数乘以

$$
\int_0^\infty a^{7680-1-2\cdot512+2k}e^{-\Gamma_c\delta a^2/2+|\beta|C_R a}\,da.
$$

紧形状闭包上归一化裸 Regge 曲率项一致有界于 $C_R$，尺度 $a$ 时的绝对值至多为 $C_Ra$。其中 512 个基本场各有四个实分量，变换后的四次积分有限。7680 个径向边长维度与 512 个顶点来自所述商格。积分两端均有限，Gibbs 归一化常数在有界场等边邻域严格正。在 $\beta=0$ 的恒等链路扇区，对 $a\ge1$ 取每个场距同一个单位向量至多 $a^{-1}$，形状取固定等边邻域。归一化势与动能均为 $O(a^{-2})$，故缩放后的指数有界。此管状区域贡献至少为正常数乘以 $\int_1^\infty a^{7680-1-4\cdot512}da$，发散。所指定 holonomy 因而将临界体积积分由发散变为具有所有非负体积矩的概率。

对该指定联络及作用，全部积分平方边长与 Higgs 场代数还具有格点反射正性。置 $n=x_0-x_1\pmod8$。两个闭半带为 $0\le n\le4$ 与 $4\le n\le8$，在缝 0 和 4 相接。因 $4(e_0-e_1)=8e_0-4d$ 为周期，反射逐点固定每个缝顶点与边。各坐标链 Kuhn 单形的提升高度在 0 步加一、1 步减一，其余步不变，高度范围宽度一，故全位于某个闭半带。其形状截断与两项平均物质作用均属于该半带。对价数为 $n_h$ 的铰链 $h$，曲率项分配为各相邻单形的 $A_h(2\pi/n_h-\theta_{\sigma h})$。联络反射不变性以及五锚平均使这些项反射匹配。给定公共缝边长与场 $b$，两半带私有变量各有独立乘积 Lebesgue 测度及互为反射的半带权重。对任意有界可测正半带观测量 $F$，由 Fubini 有

$$
Z\,\mathbb E[\overline{F\circ\vartheta}\,F]=\int db\,\left|\int F(b,x)w_+(b,x)\,dx\right|^2\ge0.
$$

有限归一化常数及反射不变概率由截断将其扩展至平方可积观测量。这是规定非平坦链路下所述有限 Regge 作用的格点反射。原生两指令模型具有独立链路反射及真实总钟长障碍。仍需把原生载体与时间认同于 Regge 观测代数，从动力学导出链路选择，并重构 Lorentzian 场论及耦合。


**八个逐点反射不变的中心扇区。** 按上述顺序记周期基为 $p_0,p_1,p_2,p_3$。平坦周期中心链路余循环对缠绕 $p$ 的作用由特征 $\chi(p)\in\{1,-1\}$ 给出。对在实际格点交换下逐点不变的余循环，比较由 $o$ 至 $4e_0$ 的四个 $e_0$ 步与至 $4e_1$ 的反射路径。两端点在商格中相同且路径符号相等。闭合比较的周期为 $p_0-p_1$，故 $\chi(p_0)=\chi(p_1)$。反之，$j=1,2,3$ 的任意三个符号 $s_j=\chi(p_j)$ 均可由提升边上的链路符号 $\epsilon(x)\epsilon(y)$ 的乘积扩展为逐点反射不变余循环，采用三个顶点符号 $(-1)^{\lfloor(x_0+x_1)/8\rfloor}$、$(-1)^{\lfloor x_2/4\rfloor}$、$(-1)^{\lfloor x_3/4\rfloor}$。各符号乘积周期且反射不变。与前述平坦分类相同，周期特征平凡的平坦余循环为周期顶点符号的余边界，故恰有八个类具有逐点反射不变代表。由于反射后的周期基模二仅相差偶数倍，它在普通十六个特征类上作用平凡。

以这些符号扭转显式非平坦联络得 $U_s$。所有有基点的可缩环 holonomy 作为基本矩阵均保持相同。缝 0 上的三个周期 $p_1,p_2,p_3$ 环路全位于共同反射缝，holonomy 依次为 $s_1B,s_2,s_3$。其 Wilson 半迹 $W_j$ 为 $s_j$ 乘以三个正数 $(3/\sqrt{10},1,1)_j$。故三个带符号迹比特区分八类，少于三次二元比较不足。其共同闭误差的精确识别阈值为 $\epsilon<3/\sqrt{10}$。正有界缝因子 $\exp(\sum_j\beta_jW_j)$（$\beta_j>0$）于目标符号组唯一取得最大权重，最小对数权差精确为 $2\min(3\beta_1/\sqrt{10},\beta_2,\beta_3)$。它位于共同缝，保持格点反射平方范数配对，其正的双侧界保持体积矩有限。该差是此因子的相对权重，总未归一化扇区权重还取决于原来的归一化常数。

**利用原生带符号中间状态的联合反射律。** 自由整数 Pell 轨道由十二个偶坐标排列及八个偶符号型构成的 96 个映射给出。每一带符号中间状态 $z$ 唯一对应排列与符号图，其四个符号 $\epsilon_0,\ldots,\epsilon_3$ 的积为一。在指定坐标标架中，将三个符号 $S(z)=(\epsilon_1,\epsilon_2,\epsilon_3)$ 与三个缝周期关联。平稳均匀律下每个符号组有十二个状态。保持原有地址双指令路径测度，给定真实中间状态 $z$，按 $U_{S(z)}$ 的归一化 Gibbs 测度取 Regge 变量。对对称原生转移 $P$，扇区子核为 $T_s=P D_s P$，$D_s$ 为乘以 $1_{S(z)=s}$，故半正定且 $\sum_sT_s=P^2$。原地址路径边缘律保持，Regge 边缘律为八个归一化扇区测度的均匀混合。

联合反射配对条件化于公共原生中间状态 $z$ 及共享 Regge 缝变量 $b$。可逆性使两反射原生半历史条件律相等，条件 Regge 半带权重也互为反射，故配对为

$$
\sum_z\frac{\mu(z)}{Z_{S(z)}}\int db\,\left|\int w_{S(z)}(b,x)\mathbb E[F(b,x,\text{native future})\mid z]dx\right|^2.
$$

此式在该原生切面和 Regge 格点切面的联合未来代数上非负。全射影中间状态给出一对等概率对跖带符号状态，因为全局对跖反演保持平稳地址路径。其符号组为 $s,-s$，故给定标架下再取一个有向比特即可分辨全组，射影路径记录无法确定此最终比特。事实上，即使整个有序时长记录仍留下八个等概率扇区，因为共轭不变锐角内积律在每个状态相同，反演匹配入边内积律。

**积分链路扇区与带符号配准歧义。** 在物理链路的无约束乘积 Haar 积分中，乘以中心余循环是保测度变量代换。各扭转参数化同一完整链路分布无法产生不同物理 Wilson 读数律。一种积分链路带符号扇区实现采用互不相交的共享缝约束

$$
\tfrac12\le s_1 W_1\le\tfrac{99}{100},\qquad s_2 W_2\ge\tfrac12,\qquad s_3 W_3\ge\tfrac12.
$$

每个单元在对应 $U_s$ 的开链路邻域有正 Haar 质量，在有界等边邻域有正长度及场质量。缝链路变量现包含于 $b$。反射保持乘积 Haar 测度，所有因子仍分为互相反射的半带。闭链路单元因 $|W_1|\le99/100$ 排除第一缝环路的恒等 holonomy。归一化五锚势的零点将迫使一个平行单位双重态，继而迫使该环 holonomy 恒等。闭链路与形状域的紧性加上一致四次场界，给出同样的正归一化势差，故在 $\Gamma_c,\xi=0$、任意固定 $\beta$ 下所有实阶 $k\ge0$ 体积矩有限。分别归一化各限制扇区并采用上述确定性中间状态选择。共享缝指示函数归于平方范数配对的非负外层测度。这是积分模型的指定物理链路约束。

将关联 $S(z)$ 换为 $-S(z)$ 保持相同的原生与 Regge 边缘律，联合切面仍具有正性。两关联分别于每个周期给出 $\mathbb E[S_j(z)\operatorname{sgn}W_j]=1$ 与 $-1$。由对跖变量代换，其整个中心盲原生地址记录与 Regge 变量的联合分布一致。由此所述模型在共享反射切面实现精确带符号几何相关。圆弧等价关系与各自边缘律保留此二重歧义，直至一个物理带符号配准确定相对定向。

**内在缝读数与精确一比特相互作用。** 对缝保持单形几何在缠绕特征上的动作，对角周期 $p_1=4(e_0+e_1)$ 固定。每个缝有 64 顶点，分成 16 个无向直行四步对角环。取两缝共 32 环的基本 Wilson 半迹平均，记为 $T$。起点选择使 holonomy 共轭，方向反转取逆，两者均保持半迹。固定非平坦扇区中仅一个未扭转的对角环带 $B$，另 31 个为恒等。故 $T=s_1(31+3/\sqrt{10})/32$，其符号为 $s_1$。单环读数有基本输运二次成本解释。在环起点对任意非零基本双重态 $X$，置 $C_\eta=\|X-\eta H_\gamma X\|^2/(2\|X\|^2)$（$\eta=\pm1$）。因 $SU(2)$ 有 $H_\gamma+H_\gamma^\dagger=2W_\gamma I$，得 $(C_{-1}-C_{+1})/2=W_\gamma$，与极化及规范无关。由迹恒等式平均读数可延拓至零场。

为构造无基点积分链路模型，用两缝上相应通道的全部直行无向环族替换三个标记缝窗。扇区 $s$ 要求每个 $p_j$ 通道环有 $s_jW_\gamma\ge1/2$，且至少一个 $p_1$ 通道环有 $|W_\gamma|\le99/100$。这些为共享缝上的闭条件，在各固定赋值 $U_s$ 邻域有正质量。后一条件仍排除平行单位基本双重态，在紧链路与形状域上给出一致正的归一化势差。故全部非负体积矩有限、格点反射正性成立，且 $\operatorname{sgn}T=s_1$。原三个有标记窗本身无法确定全部环平均的符号，因而该构造指定额外积分条件。

假设实际带符号原生中间状态与 Regge 缝之间有射影校准 $\operatorname{sgn}(W_iW_j)=S_i(z)S_j(z)$，置 $Q=S_1(z)\operatorname{sgn}T$。则全部三通道逐点满足 $S_j(z)\operatorname{sgn}W_j=Q$。两个相反带符号配准的平衡条件混合律，给定 $z$ 时有等概率 $Q=1$ 与 $Q=-1$。对指定相互作用系数 $\lambda$，乘以共享切面权重 $e^{\lambda Q}/\cosh\lambda$。每个 $z$ 的条件归一化常数为一，且因 $S(z)$ 与 $-S(z)$ 均匀，扇区概率仍均匀。因此保持原两边缘律及反射配对，三相关精确成为

$$
\mathbb E[S_j(z)\operatorname{sgn}W_j]=\tanh\lambda,\qquad j=1,2,3.
$$

硬选择 $Q=\pm1$ 给出两个相反配准。所述射影校准下，一个可测相对符号数据即足以确定所有缝符号通道。缝输运反差及联合权重明确给出此相互作用。各边缘律与射影圆弧几何仍留下其系数待定。

在重复的共切口实验中，用[两条有理腰部环路](appendix-a-actual-body-transport.md#ou-waist-central-refinement)携带中心状态 $\sigma_n$，其共同法线钟时长为 $\tau=2\log(625/63)$。取持续的绝对纵坐标 $\Lambda$，服从全体临界零点的 Poisson 出现律，记 $L_{\mathrm{RH}}(u)=\mathbb E e^{-u\Lambda}$。给定 $\Lambda$，初态 $\sigma_0$ 等概率取 $\pm1$，各次环路独立以概率 $(1-e^{-\kappa\Lambda\tau})/2$ 翻转中心状态，其中 $\kappa>0$。

给定 $\Lambda$ 与整条中心状态路径后，各块独立进行联合抽样。第 $n$ 块先从原生平稳律均匀抽取带符号中点 $z_n$，再选扇区 $s=\sigma_n S(z_n)$，从该扇区的归一化 Regge 律抽取局部切片。于是八个扇区在每个给定中心状态下仍等概率，且 $\operatorname{sgn}T_n=\sigma_n S_1(z_n)$，故 $Q_n=\sigma_n$。点切时给定共享的 $\Lambda,\sigma_n,z_n$ 和 Regge 缝变量 $b_n$，用上述镜像半权重得到条件范数平方。链切时给定 $\Lambda$，将两半历程分别按相邻中心状态平均，其反射形式由特征值为 $1,e^{-\kappa\Lambda\tau}$ 的对称转移矩阵给出。对持续标记积分保留两种块切口的正性。

于是 $\mathbb E[Q_0 Q_n]=L_{\mathrm{RH}}(\kappa n\tau)$。在固定曲联络扇区，写 $t_*=(31+3/\sqrt{10})/32$，则 $S_1(z_n)T_n=t_*\sigma_n$，校准迹的乘积期望为 $t_*^2 L_{\mathrm{RH}}(\kappa n\tau)$。当 $n\ge1$ 时，两块公平原生符号的条件乘积期望为零，因此 $\mathbb E[T_0 T_n]=0$。

## 牛顿定标与标量单极 {#ou-regge-lens-monopole}

**光线测量什么？** `ARGUED` 假设在洛伦兹弱场区存在一个无屏蔽且普适耦合的度量，号差为 $(-,+,+,+)$。三比一边权裸高斯的守恒应力交换极点分子正比于 $T:S-c\,\operatorname{tr}T\operatorname{tr}S$，其中 $c=1/6$。爱因斯坦交换取 $c=1/2$。单位静止尘埃源只有 $T^{00}=1$ 非零。在相差规范项的意义下，度量扰动正比于 $T_{\mu\nu}-c\,\eta_{\mu\nu}\operatorname{tr}T$。时间对角系数为 $1-c$，各空间对角系数为 $c$，因而各向同性坐标下的后牛顿参数为 $\gamma=c/(1-c)=1/5$。保持总耦合强度时，尘埃之间的交换系数从 $1/2$ 变为 $5/6$。单位能量光线的应力 $\ell^\mu\ell^\nu$ 无迹，与同一尘埃源的交换系数仍为一。按相同牛顿加速度定标后的偏折比因此为 $(1/2)/(5/6)=3/5$。等价地，记冲击参数（未偏折光线到点源的最短距离）为 $b$，取光速为一，则一阶光偏折为 $2(1+\gamma)G_NM/b$。[守恒应力的曲率极点](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296371675) · [B. Bertotti, L. Iess, P. Tortora, *A test of general relativity using radio links with the Cassini spacecraft* (2003), 摘要](https://doi.org/10.1038/nature01997)

**应力的局域改进项能消去附加极点吗？** `ARGUED` 考虑质量为 $m$ 的孤立自旋零粒子的弹性对称应力顶点，假设没有优选的背景张量。在等质量壳上置 $q=p'-p$、$P=(p'+p)/2$，则 $P\cdot q=0$、$P^2=-m^2-q^2/4$。假设洛伦兹协变、应力守恒、形状因子在 $q^2=0$ 处解析，并按相对论归一化的单粒子态固定平移荷。由 $P,q,\eta$ 可构造的对称张量为 $P^\mu P^\nu$、$q^\mu q^\nu$、$\eta^{\mu\nu}$ 和 $P^{(\mu}q^{\nu)}$。在非零类空动量转移处，守恒条件消去混合项，并由双动量转移项的系数决定度量项系数。由解析性可写成

$$
T^{\mu\nu}=A(q^2)P^\mu P^\nu+
 B(q^2)(q^\mu q^\nu-\eta^{\mu\nu}q^2),\qquad A(0)=2 .
$$

取迹得到 $A(q^2)P^2-3q^2B(q^2)$，其前向极限为 $-2m^2$。故在两个有质量探针间，正比于 $\operatorname{tr}T\operatorname{tr}S/q^2$ 的附加标量项保有长程留数。解析形状因子的高阶改动只影响交换的正则部分。若要借改进项消去非零前向迹，需要奇异形状因子或改变给定的单极耦合。

**自由仿射径向模的边长变分。** `ARGUED` 取分片仿射 Higgs 场，规范联络为恒等，铰链耦合为零。在破缺势的常值极小点处选一个实径向扰动。以晶格间距为单位，令 $\mu^2>0$ 为其二次质量系数除以动能归一化，略去公共的场因子和平直原胞体积。在固定平直几何上，沿用该局部链单纯形作用的平移不变延拓。仅随 $x_1$ 变化的模式在相邻坐标层的顶点取值正比于 $z^n$。除去公共层因子，单位原胞内的仿射插值为 $1-x_1+zx_1$，因为它在每个链单纯形的各顶点均给出指定值。对所有单纯形求和后，只须对 $0\le x_1\le1$ 积分。单位圆上共轭将 $z$ 送到 $z^{-1}$。平直度量 $g=I-\mathbf1\mathbf1^{\mathsf T}/5$ 给出 $g^{11}=2$，故刚度和一致质量符号分别为 $K=2(2-y)$ 与 $M=(4+y)/6$，其中 $y=z+z^{-1}$。质量项由插值模平方的积分给出。均匀共形变分 $g\mapsto e^{2\sigma}g$ 以不同的幂次缩放动能和质量项，逆传播符号为

$$
D_\sigma(y)=e^{2\sigma}2(2-y)+e^{4\sigma}\mu^2(4+y)/6 .
$$

当 $0<\mu^2<12$ 时，解析延拓的自由极点 $D_0(y_*)=0$ 位于 $y_*=(24+4\mu^2)/(12-\mu^2)>2$。在该极点，前向共形顶点为 $\partial_\sigma D_\sigma(y_*)|_0=2\mu^2M(y_*)=24\mu^2/(12-\mu^2)>0$。这一检验针对平直恒等联络背景上的一个有质量模式。相互作用晶格延拓后是否存在物理单粒子态、它与光子的相对耦合，以及同一极点能否延续到太阳系尺度，都需要进一步的动力学输入。[第 11 章的模型背景](ch11-induced-gravity-and-dark-energy.md#ou-critical-regge-volume-sectors) · [钉版 Higgs 模型资料](https://github.com/the-omega-institute/trureturing-experiments/blob/b9f21753ddf70dd0648a367f304ef380bd898d38/experiments/ch39-omega-research/replay/破缺希格斯势使有限Regge配分函数出现严格体积阈值.md) · [极点与边长变分的精确复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296683172)

### 正自旋谱下的光偏折 {#ou-regge-spectrum-lensing}

`ARGUED` 考虑四维线性化度量引力中的静态点源。所有探针均通过同一个无屏蔽的守恒应力顶点普适耦合，光沿度量的零锥传播。假设欧氏曲率协方差旋转协变并具有普通正性，在两个插入处均满足分布意义下的微分 Bianchi 恒等式，且具有第 10 章采用的带局域减项的正洛伦兹自旋谱。由横向迹不等式，无质量张量和标量的极点权重 $a,b$ 满足 $b\ge a/6$。记正质量 $m>0$ 上张量与标量的正谱测度为 $d\rho_2,d\rho_0$，并假设源外势及沿光线的积分收敛。

对两个守恒应力，无质量张量交换的分子为 $T:S-\tfrac12\operatorname{tr}T\operatorname{tr}S$。有质量张量的迹系数由 $1/2$ 变为 $1/3$，标量的分子为 $\operatorname{tr}T\operatorname{tr}S$。两个单位静止尘埃源在这三种通道的系数分别是 $1/2,2/3,1$。单位能量光线的应力无迹，与同一尘埃源配对的三个系数是 $1,1,0$。在半径 $r>0$ 处局域接触项消失。对静态弱度量，记向内的加速度大小为 $g(r)=\Phi'(r)$，决定光偏折的径向导数为 $h(r)=\Phi'(r)+\Psi'(r)$。置 $W(x)=(1+x)e^{-x}$，对汤川势 $-e^{-mr}/r$ 求导，可用同一归一因子 $C>0$ 写成

$$
\frac{r^2g(r)}{C}=\frac a2+b+
 \int_{(0,\infty)}W(mr)\left(\tfrac23\,d\rho_2(m)+d\rho_0(m)\right),
\qquad
\frac{r^2h(r)}{C}=a+\int_{(0,\infty)}W(mr)\,d\rho_2(m).
$$

两式相减，有质量张量的全部贡献抵消，得到

$$
\frac{r^2}{C}\left(\tfrac32g(r)-h(r)\right)=
 \tfrac32 b-\tfrac14a+\tfrac32\int_{(0,\infty)}W(mr)\,d\rho_0(m)\ge0 .
$$

令 $d>0$ 为冲击参数，未偏折的光线上有 $r=\sqrt{d^2+z^2}$。一阶偏折为 $\alpha=\int_{\mathbb R}(d/r)h(r)\,dz$。由同一加速度剖面推断的爱因斯坦偏折为 $\alpha_{\rm E}=2\int_{\mathbb R}(d/r)g(r)\,dz$。逐点不等式给出 $\alpha/\alpha_{\rm E}\le3/4$，其中分母非零。取全部谱支撑在零质量且 $a>0,\ b=a/6$，即可达到等号。其欧氏应力分子正比于 $T:T-|\operatorname{tr}T|^2/3$，即三维横向空间中无迹部分的范数平方。在两端作用线性曲率算子即满足 Bianchi 恒等式，洛伦兹张量和标量权重均为正。三比一边权方案的纯无质量极点取 $b/a=1/3$，给出 $\alpha/\alpha_{\rm E}=3/5$。

若只在半径 $r_0$ 标定，令 $G_NM=r_0^2g(r_0)$。由 $W'(x)=-xe^{-x}$，函数 $r^2g(r)$ 单调不增。若 $r_0\le d$，则整条光线上都有 $g(r)\le G_NM/r^2$。沿光线积分前述 $h$ 的上界即得 $\alpha\le3G_NM/d$，至多为爱因斯坦点质量偏折 $4G_NM/d$ 的四分之三。

取单个质量为 $m$、权重为一的张量。换元 $z=d\sinh t$ 给出 $\int_{\mathbb R}e^{-mr}\,dz/r=2K_0(md)$，其中 $K_\nu$ 是修正贝塞尔函数。对 $d$ 求导得 $\alpha=2CmK_1(md)$，而 $G_NM=2C W(mr_0)/3$。与标定后的爱因斯坦值相比，偏折比为

$$
\frac{\alpha}{4G_NM/d}=\frac{3md\,K_1(md)}{4W(mr_0)} .
$$

由于 $K_1(x)\sim\sqrt{\pi/(2x)}e^{-x}$，固定 $r_0>d$ 后，随 $m\to\infty$ 该比值趋于无穷。若要求无质量极点权重严格为正，固定每个质量后，利用比值的连续性，可加入 $b=a/6$ 且 $a$ 充分小的无质量权重。每个例子都可减小源的强度，使其保持在线性区间内。

`NUM` 对上面权重为一的单个有质量张量，取 $md=5$。用区间 $0.00404458<K_1(5)<0.00404465$、$0.00673794<e^{-5}<0.00673795$ 及 $e^{-10}=(e^{-5})^2$ 代入，得 $r_0=d$ 时的偏折比介于 $0.3751$ 与 $0.3752$，$r_0=2d$ 时介于 $30.37$ 与 $30.38$。[谱收缩公式与标定算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297076849)

### 从加速度与光偏折反演两种自旋谱 {#ou-regge-exterior-spectral-inversion}

`ARGUED` 在同一静态点源模型中，设在所有正半径和冲击参数处都给定向内加速度 $g(r)$ 与一阶光偏折角 $A(d)$。固定共同的源归一化 $C>0$。假设外部剖面光滑且下列积分收敛，例如加速度按半径平方反比、偏折按冲击参数反比衰减，导数在无穷远也具有相应衰减。由观测构造两个函数

$$
V(r)=\frac r{\pi C}\int_r^\infty\frac{A(d)}{\sqrt{d^2-r^2}}\,dd,\qquad
X(r)=\frac rC\int_r^\infty g(s)\,ds-\frac23 V(r).
$$

两条曲线在源外具有满足无质量权重界 $b\ge a/6$ 的正汤川谱表示，当且仅当 $V$ 和 $X$ 都完全单调，即对每个整数 $k\ge0$ 都有 $(-1)^k f^{(k)}(r)\ge0$。固定 $C$ 后，数据分别确定张量谱与标量谱及其零质量权重。若要求交换为缓增分布且只需有限次局域减项，判据还要求两个函数在 $r\downarrow0$ 时均至多按幂次增长。

对 $h=\Phi'+\Psi'$，直线光路偏折满足 $A(d)=2d\int_d^\infty h(s)/\sqrt{s^2-d^2}\,ds$。先对 $d$ 积分，内层核的积分等于 $\pi$，从而 $V(r)=(r/C)\int_r^\infty h(s)\,ds$。再利用 $W(mr)/r^2=-\partial_r(e^{-mr}/r)$ 积分得到

$$
V(r)=a+\int_{(0,\infty)} e^{-mr}\,d\rho_2(m),\qquad
X(r)=b-a/6+\int_{(0,\infty)} e^{-mr}\,d\rho_0(m).
$$

Bernstein–Widder 表示定理刻画这两个拉普拉斯变换并给出唯一的测度。它们在质量零处的原子给出 $a=V(\infty)$ 与 $b=X(\infty)+a/6$。求导恢复加速度。对偏折积分作代换 $x=1/r^2$、$y=1/d^2$。除以 $\sqrt x$ 后，变换为在零到 $x$ 上对 $A(1/\sqrt y)/y$ 乘核 $1/(2\sqrt{x-y})$ 积分。再次作半阶积分得到普通原函数，由此可知变换单射。源点的接触项仍由外部观测之外的条件决定。[René L. Schilling, Renming Song, Zoran Vondraček, *Bernstein Functions: Theory and Applications* (第 2 版，2012), 定理 1.4](https://doi.org/10.1515/9783110269338)

对变换后的任一曲线 $f=V$ 或 $X$，取三个等距正半径 $r,r+s,r+2s$，其中 $s>0$。对其表示测度应用 Cauchy–Schwarz 不等式，得到 $f(r)f(r+2s)\ge f(r+s)^2$。按上面的定义，$V$ 由源外偏折剖面 $A$ 积分得到，$X$ 还用到源外加速度剖面 $g$ 的积分。对于非零曲线，取等当且仅当其表示测度集中在一个质量上。

在无量纲单位下取 $V(r)=1/1000+(1+r/4)e^{-r}$、$X(r)=0$，令 $h=C(V-rV')/r^2$、$g=2h/3$，并用 $h$ 的直线光路计算偏折。这组曲线具有非零长程尾项，在每一冲击参数处都达到同一加速度标定下的偏折比 $3/4$，且 $(r^2h/C)'=-(r/2+r^2/4)e^{-r}<0$。

`CERT` 将 $0.36787944117144232159<e^{-1}<0.36787944117144232160$ 代入半径 $1,2,3$ 处的张量行列式，得到区间 $(-0.00102,-0.00099)$，据此排除正张量谱。[三半径区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297791906)

### 有限径向数据所容许的最大无质量极点 {#ou-regge-massless-christoffel}

`ARGUED` 沿用无屏蔽、普适线性耦合的点源和固定的归一化。对 $f=V$ 或 $f=X$，取半径 $r_j=r_0+jh$ 处的 $2n+1$ 个变换值，其中 $r_0,h>0$。每个值都需要上文定义的曲线积分，积分范围从该半径延伸到无穷远。记所选剖面的正谱测度为 $d\rho$，其中包含可能存在的零质量原子，并假设 $f(r_0)<\infty$。通过 $x=e^{-hm}$ 将 $e^{-r_0m}d\rho(m)$ 推到 $(0,1]$ 上，得到有限测度 $\mu$。它到 $2n$ 次为止的矩正是给定样本，其端点质量 $\mu(\{1\})$ 对 $V$ 为无质量张量权重 $a$，对 $X$ 为标量超额权重 $b-a/6$。

取 $H_{ij}=f(r_{i+j})$，其中 $0\le i,j\le n$，以 $\mathbf1$ 表示全一列向量。若支集含至少 $n+1$ 个不同的有限质量，$H$ 正定。每个次数至多为 $n$ 且 $P(1)=1$ 的实多项式 $P$ 都满足 $\mu(\{1\})\le\int P^2\,d\mu$。在一个线性约束下对其系数最小化这个二次型，得到端点 Christoffel 函数

$$
 \Lambda_n=(\mathbf1^TH^{-1}\mathbf1)^{-1}.
$$
取端点 $1$ 以及 $n$ 个 Gauss–Radau 内节点，可构造达到上界的物理正谱。若 $(1-x)d\mu$ 恰有 $n$ 个支点，就取这些点。否则取其 $n$ 次首一正交多项式 $\pi_n$ 的根，它们均严格位于零与一之间。以 $(x-1)\pi_n(x)$ 作多项式除法，结合正交性，便得到对所有不超过 $2n$ 次的多项式精确的插值求积式。每个求积权重等于对应 Lagrange 基多项式的平方积分，因此为正。端点基多项式在该处取一且在其余节点取零，故它的平方积分达到最小值。每个节点给出有限质量 $m=-\log x/h$，还原指数加权即可得到正的物理谱权重。若 $H$ 奇异，则核中一个非零多项式在每个表示测度的支集上都为零。其至多 $n$ 个不同零点给出候选节点，Vandermonde 方程确定各自权重，其中允许零权重。固定 $r_0,h$ 时，精确上界随取样数增加而单调下降到真实无质量权重，因为取 $P(x)=x^n$ 即有 $\int x^{2n}d\mu\to\mu(\{1\})$。

在无量纲单位下令 $X=0$，考虑由连续谱 $e^{-m}dm$ 给出的张量剖面 $V(r)=1/(1+r)$，其零质量原子权重为零。取 $r_0=h=1$ 后矩测度为 $x\,dx$。平移 Jacobi 多项式 $P_j^{(0,1)}(2x-1)$ 的端点值为一，平方范数为 $1/(2j+2)$。端点评价核的倒数给出 $\Lambda_n=1/((n+1)(n+2))$。在三个半径 $1,2,3$ 处，这个连续谱与离散谱 $\tfrac16\delta_0+\tfrac23\delta_{\log 2}$ 均给出 $(1/2,1/3,1/4)$。两种模型分别取 $b=a/6$，即可保持标量超额为零。对两个正谱作凸组合，能够在相同三个变换读数下实现零到 $1/6$ 之间的每个无质量张量权重。[矩上界、Gauss–Radau 构造及三半径的精确对照](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299299056)

若三个积分读数分别允许任意绝对值不超过 $\varepsilon$ 的误差，则在 $0\le\varepsilon<1/24$ 上，最大权重为 $(1+102\varepsilon)/(6+288\varepsilon)$。以下含噪矩公式及其两个阈值均取 $n\ge1$，数据以 $f(r)=1/(1+r)$ 在整数半径 $1,\ldots,2n+1$ 的读数为中心。取 $H_{ij}=1/(i+j+2)$，其中 $0\le i,j\le n$，并取 $D_{ij}=1/(i+j+3)-1/(i+j+4)$，其中 $0\le i,j<n$。令 $v_j=(-1)^j$，以 $v'$ 表示从 $v$ 去掉末项的向量，并置 $A=\mathbf1^TH^{-1}\mathbf1$、$B=v^TH^{-1}v$、$C_1=\mathbf1^TH^{-1}v$。锐界为

$$
 \Lambda_n(\varepsilon)=\frac{1+B\varepsilon}{A+(AB-C_1^2)\varepsilon},
 \qquad 0\le\varepsilon<[2(v')^TD^{-1}v']^{-1}.
$$
在误差盒的顶点 $m'_j=1/(j+2)+(-1)^j\varepsilon$ 处，矩矩阵为 $H+\varepsilon vv^T$，以 $x(1-x)$ 加权的矩矩阵为 $D-2\varepsilon v'(v')^T$。在上述区间内两者都正定。由 Markov–Lukács 表示，次数至多为 $2n$、在 $[0,1]$ 上非负的多项式可写成平方和加上 $x(1-x)$ 乘另一平方和，故该矩向量位于截断矩锥的内部。减去充分小的均匀测度分量后仍有表示测度，再加回该分量便得到满支集的表示测度。其 Radau 求积式的内节点严格为正，对应有限的物理质量。端点基多项式 $P_*$ 的根全部为正，因而 $P_*^2$ 中 $x^j$ 的系数符号为 $(-1)^j$。对于误差盒中其他任意矩向量，同一多项式平方的积分均不超过该顶点的值。顶点的求积测度达到上界，由秩一修正的求逆公式即得所示表达式。零误差处的导数为 $(C_1/A)^2$，三、五、七个积分读数分别给出 $9,121,2025$。对五个读数，公式在 $0\le\varepsilon<1/1560$ 上成立。要将原始加速度与偏折曲线的误差传播到这些积分，还须给出对应的曲线误差模型。[锐扰动界与精确矩矩阵](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299334833)

在同一组整数半径上，末次读数本身给出 $a\le U=1/(2n+2)+\varepsilon$。当误差增至 $\varepsilon_{\rm sup}=(1/3-1/(2n+2))/2$ 时，上确界首次等于 $U$。真实物理谱能达到 $U$ 的充要条件是 $\varepsilon\ge\varepsilon_{\rm att}=(1/2-1/(2n+2))/2$。事实上，首个读数给出总质量界，故任何逼近 $U$ 的加权测度序列在 $[0,1]$ 上都有弱收敛子列。极限测度在端点一的原子权重至少为 $U$，而末次矩至多为 $U$，故其余支集全在零点。每个正次矩均等于 $U$，因此该值至少为 $1/3-\varepsilon$。实际有限质量所对应的节点均满足 $x>0$，所以只有纯无质量极点才可能达到等号，其常值信号还必须达到 $1/2-\varepsilon$。要在两个阈值之间逼近该界，令 $T=\max(U,1/2-\varepsilon)$，在端点一处取加权原子 $a_x=(U-Tx^{2n})/(1-x^{2n})$，在 $x>0$ 处取权重 $T-a_x$。首末读数为 $T,U$。当 $x$ 降至零时，中间各矩从上方趋近 $U$，故 $x$ 充分小时所有读数都落在对应误差区间内。每一个这样的测度都只需一个有限的有质量节点 $m=-\log x$。因此对三个读数，当 $\varepsilon\ge1/24$ 时上确界为 $1/4+\varepsilon$，在分界处与小误差公式同取 $7/24$。在 $1/24\le\varepsilon<1/8$ 上，让有质量节点趋于无穷即可逼近上确界。当 $\varepsilon\ge1/8$ 时，纯无质量谱即可达到上确界。[物理正谱的上确界和可达阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299366060)

## 接近平凡平坦联络时的临界尺度 {#ou-regge-flat-holonomy-critical-scale}

`MODEL` 保留同一基本双重态和仿射作用，允许八层格上的任意固定平坦 $SU(2)$ 联络。四个周期矩阵彼此交换。记它们在 $[0,\pi]$ 中的最大主本征角为 $r$，取 $\epsilon=\Gamma-\Gamma_c\ge0$，并保持 $\beta=\xi v_*^2$。当 $\epsilon+r^4\downarrow0$ 时，对每个固定的 $k\ge0$，第 $k$ 阶未归一化体积积分 $Z_k$ 有一致的双侧量级

$$
Z_k\asymp(\epsilon+r^4)^{-(12803/4+k)}.
$$

所以固定扇区的归一化分布存在时，其第 $k$ 阶矩为 $(\epsilon+r^4)^{-k}$ 量级。在 $r=0$ 先固定恒等联络时，还有更精确的 Gamma 极限。[恒等扇区的 Gamma 极限](https://github.com/the-omega-institute/trureturing-experiments/blob/b9f21753ddf70dd0648a367f304ef380bd898d38/experiments/ch39-omega-research/replay/%E6%9B%B2%E7%8E%87%E4%B8%8E%E5%87%9D%E8%81%9A%E7%B2%BE%E7%A1%AE%E6%8A%B5%E6%B6%88%E6%97%B6%E4%B8%B4%E7%95%8C%E5%87%80%E4%BD%93%E7%A7%AF%E6%9C%8D%E4%BB%8EGamma%E6%9E%81%E9%99%90.md)

格点的四个基本周期为 $8e_0,4(e_0+e_1),4e_2,4e_3$，各单纯形相对总体积在归一形状闭包上有一致正下界。令 $X$ 为以 $v_*$ 为单位的希格斯场，在平行标架中作仿射插值。平方边长 $a s$ 的总体积为 $a^2V(s)$。在原作用下，$Z_k$ 对形状、尺度和顶点场积分，取权重为 $(a^2V(s))^k$ 乘以玻尔兹曼因子，测度为 $d\mu(s)\,a^{7680-1}da\,dX$，忽略固定的真空模长换算因子。这里 $d\mu$ 是原边长测度诱导的有限形状测度，在容许内点上具有正密度。

记 $P=|X|^2-1$，$T=V(s)^{-1}\int P^2\,dV_s$。配方后的指数含体积项 $-a^2V(s)(\epsilon+\Gamma_c T)$、非正梯度项和匹配后剩余的铰链项。铰链项对 $P$ 线性，系数由归一形状的铰链亏角和耦合常数给出，随 $a$ 成正比。

`ARGUED` 为给 $T$ 取四次下界，选取本征角等于 $r$ 的周期。沿 $e_0$ 的周期需八步，沿 $e_0+e_1$、$e_2$ 或 $e_3$ 各需四步。长 $L$ 的周期上，带扭转的傅里叶模的最小平方差为 $4\sin^2(r/(2L))$，下界为 $r^2$ 的正倍数。这些步都是单纯形的边。对角步取坐标 $0,1$ 相邻的十二个排列，单坐标步取全部二十四个排列。按平移计数，每个顶点作起点的次数相同。令 $P=|X|^2-1$，边端点的平方差等于 $2P(p)+2P(q)-4P(m)$，其中 $m$ 为边中点。二次多项式上的范数等价把闭路平方差下界传给单纯形积分。若 $|X_v|^2$ 的顶点均值至少为 $1/2$，则平均平方边差至少为 $r^2$ 的正倍数，故 $T\ge c r^4$。否则顶点 $P$ 的均值低于 $-1/2$，同样的求值界给出一致正下界。各常数对非退化形状闭包一致。

估计场积分时，取小 $t$ 并要求 $T\le t$，则每个顶点的模长偏离一至多 $C\sqrt t$。中点恒等式又使每条边上搬运到同一标架的端点场之差至多为 $C t^{1/4}$。通过旋转顶点标架在一棵生成树上消去联络，此时其余各顶点的单位方向距根方向至多 $C t^{1/4}$。因此场的次水平集体积至多为 $C t^{b/2}$，其中 $b=N+3(N-1)/2$、$N=512$。一致的四次强制增长控制其余次水平集的增幅。

把平方边长写成 $a s$。曲率匹配后，剩余铰链项的绝对值至多为 $C a\sqrt T$，因为从归一单纯形限制二次多项式到铰链是有界的。指数中的梯度项非正。以部分势项吸收铰链项，即以上界常数乘 $\exp[-c a^2(T+\epsilon)]$ 控制权重。当 $a\ge1$ 时，留出部分衰减用在 $T\ge c' r^4$，再用次水平集体积对其余权重积分，得场因子至多为 $C a^{-b}\exp[-c''a^2(\epsilon+r^4)]$。小 $a$ 的积分则沿用四次增长与场重标度的一致界。

为取下界，选定基本域标架，使有限条边的输运距恒等至多 $O(r)$。让根单位方向遍历整球，在每个顶点取模长宽度 $a^{-1}$，在其余顶点取相对角宽 $a^{-1/2}$。当 $1\le a\le(\epsilon+r^4)^{-1/2}$，各单纯形内平行搬运后的方向彼此相差 $O(a^{-1/2})$。重心加权平均的平方模长等于平方模长的加权平均减去带权平方差之和。因此平方模长偏离一至多 $O(a^{-1})$。乘上尺度后的势、梯度和匹配后铰链项均有界。场管的体积为 $a^{-b}$ 量级，形状积分可限于固定的正测度内点集。把两侧的场估计乘上径向因子 $a^{7680-1}$ 和 $a^{2k}$ 量级的体积因子，利用 $(7680-b)/2=12803/4$ 即得结论。

取 $\epsilon=0$，若用有限测度对平坦联络的未归一化矩作平均，则有限性的充要条件是 $r^{-(12803+4k)}$ 在零附近可积，恒等扇区处的被积值取无穷大。例如四个共轴角具有连续正密度就使平均配分函数发散，每个固定非平凡扇区的积分却都是有限的。即使只考虑平坦族，联络上的测度也影响临界预测。

### 沿平坦联络方向的体积极限分布

`ARGUED` 上述临界尺度还有精确的极限分布。保持相同的仿射作用、平方边长测度及非退化归一形状闭包。记 $M=7680$、$N=512$、$b=N+3(N-1)/2$、$d=(M-b)/2=12803/4$。通过同时共轭选择共同的基本表示虚生成元 $J$，满足 $J^2=-I$、$J^{\mathsf T}=-J$，记四个带符号小周期角为 $\theta_i$。令 $r=\|\theta\|_\infty$、$h=\epsilon+r^4$，并设 $h\downarrow0$ 时 $\epsilon/h\to\alpha$、$\theta/h^{1/4}\to\nu$，从而 $\alpha+\|\nu\|_\infty^4=1$。

为描述密度，固定归一形状 $s$，对每个单纯形 $\sigma$ 固定各顶点的提升代表元。令 $m_{\sigma v}\in\mathbb Z^4$ 表示该单纯形中顶点 $v$ 的提升相对于固定格点代表元的周期位移。记 $p$ 为 $\mathbb R^4$ 中的根单位方向，$z_v\in\mathbb R$ 为径向坐标，$y_v\in p^\perp$ 为切向坐标，根处取 $y_0=0$。对四维向量 $\tau$ 令

$$
Y_{\sigma v}=y_v+(m_{\sigma v}\cdot\tau)Jp,\qquad
W_\sigma=2\sum_v l_v z_v-\sum_{v<w}l_vl_w|Y_{\sigma v}-Y_{\sigma w}|^2,
$$

其中 $l_v$ 为局部重心坐标。由平坦性，各铰链上的限制相容。给单纯形内各 $Y_{\sigma v}$ 加同一切向位移，不改变梯度与 $W_\sigma$。记 $K_s$ 为原仿射梯度二次型，定义 $L_s(\tau)$ 为下式对 $p,z,y$ 的积分

$$
\exp\left[-\Gamma_c\int W^2dV_s-v_*^2K_s(Y)-\xi v_*^2\sum_f\delta_f(s)\int_f WdA_{f,s}\right],
$$

其中根单位三球采用普通面积测度，所列径向和切空间采用勒贝格测度。原场的未归一化矩经重标度后满足极限

$$
h^{d+k}Z_k\longrightarrow F_k(\alpha,\nu)=v_*^{4N}\int d\mu(s)\,V(s)^k\int_0^\infty t^{M-b-1+2k}e^{-\alpha t^2V(s)}L_s(\sqrt t\,\nu)\,dt.
$$

每个 $F_k$ 都有限且严格为正。归一化变量 $hV$ 的分布收敛到把 $k=0$ 时的被积密度归一化后，经 $x=t^2V(s)$ 所得的推前概率律。特别地，$h^k\mathbb E[V^k]\to F_k/F_0$。共同生成元的符号在同时共轭下无关。

证明将实际平方边长写成 $as$、场写成 $H=v_*X$，并记 $P=|X|^2-1$。对势配方并利用曲率项与真空铰链项的准确匹配，指数成为

$$
-\epsilon a^2V(s)-\Gamma_c a^2\int P^2dV_s-a v_*^2K_s(X)-a\xi v_*^2\sum_f\delta_f(s)\int_f P\,dA_{f,s}.
$$

当 $T=V(s)^{-1}\int P^2dV_s$ 与 $r$ 都小时，利用上文的顶点和生成树估计，在根方向半球内将各归一场写为 $X_v=R_v[p\sqrt{1-|y_v|^2/a}+y_v/\sqrt a]$，其中 $R_v=1+z_v/a$，根处 $y_0=0$。极坐标勒贝格测度为 $a^{-b}\prod_vR_v^3\prod_{v\ne0}(1-|y_v|^2/a)^{-1/2}$ 乘以 $dz\,dy\,dA(p)$。在小 $T$ 坐标图内，$a^{-b}$ 后的因子一致有界且趋于一。这由半球图的面积元素与根极坐标的条件积分得到。

取 $a=t/\sqrt h$。固定 $t,p,z,y,s$ 时，由各登记周期矩阵的一阶展开，搬运后的顶点切向极限为 $Y_{\sigma v}$，其中 $\tau=\sqrt t\,\nu$。仿射平方模恒等式给出 $aP\to W$，在单纯形及其各面上一致。根常向量的梯度为零，故 $aK_s(X)\to K_s(Y)$。于是所列指数的其余三项趋于定义 $L_s(\tau)$ 的各项。

为论证可交换积分，选择小 $T$ 坐标图使 $1/2\le R_v\le3/2$、$|y_v|^2/a\le1/4$。多项式求值及生成树估计给出 $|z|^2+|y|^4\le C a^2(T+r^4)$。对铰链项在 $a\sqrt T$ 中配方，去掉 $-\epsilon a^2V(s)$ 后指数有上界 $C-ca^2T$。固定 $t$ 时 $a^2r^4\le t^2$，得到与 $e^{-c'(|z|^2+|y|^4)}$ 成正比的可积控制。由四次强制增长，补集 $T>T_0$ 对重标度场积分的贡献至多 $Ca^b e^{-c a^2T_0/2}$，故趋于零。上文场次水平估计给出的 $Ca^{-b}e^{-c a^2h}$ 界经重标度提供径向控制 $Ct^{M-b-1+2k}e^{-ct^2}$，在两端均可积。当 $a<1$ 时，四次强制增长和场重标度给出一致有限贡献，乘 $h$ 的正幂后消失。由控制收敛定理得到公式，同一论证中插入 $t^2V(s)$ 的有界连续函数，即得归一化分布极限。

当 $\nu=0$ 时 $\alpha=1$，且 $L_s(0)$ 与 $t$ 无关。对 $k=0$ 的积分换元 $x=t^2V(s)$，得到与 $x^{d-1}e^{-x}$ 成正比的密度，故恒等扇区的重标度极限恰为 Gamma$(d,1)$。非平凡方向上的积分 $L_s(\sqrt t\,\nu)$ 保留切向场的代价。这是在实际周期角已指定时，固定平坦基本表示模型的条件体积预测。

### 对同一 ζ 零点驱动的平坦周期取平均 {#ou-regge-prime-phase-volume}

`ARGUED` 沿用上面的形状测度、希格斯双重态和匹配条件 $\beta=\xi v_*^2$。从 $2,3,5,7$ 中选 $m$ 个不同素数，并在抽样前固定四个可交换周期的分配。每个周期指定为恒等或分给一个选定素数，每个选定素数至少用一次。设 $N(T)$ 为纵坐标满足 $0<\gamma\le T$ 的非平凡 ζ 零点数，按解析重数计。当 $N(T)>0$ 时等权抽取一个纵坐标 $\gamma$，每个按重数计入的零点各占 $1/N(T)$。分给素数 $p$ 的周期矩阵取 $\exp(J\gamma\log p)$。算术相位与规范周期的对应是本制备的模型输入。先对各扇区未归一化的权重取平均，再归一化。若 $\epsilon=\Gamma-\Gamma_c\downarrow0$ 且 $\epsilon^{1/4}\log T\to\infty$，则

$$
 \epsilon V\ \Longrightarrow\ \operatorname{Gamma}\big((12803-m)/4,1\big).
$$

这里使用形状与速率参数，每个固定非负阶矩也趋于该 Gamma 律的相应矩。四个周期共用一个素数时，形状为 $6401/2$。同一零点驱动四个不同素数时，形状为 $12799/4$。若先固定满足 $N(T)>0$ 的有限 $T$ 且至少使用两个不同素数，由于不同素数的对数比无理，有限样本的联合周期角与恒等元的距离有正下界。这一次序下 $\epsilon V$ 依概率趋于零。

在相位的傅里叶估计中，由经典 RH 的冻结定理 `riemannHypothesis`，非平凡零点 $\rho$ 满足 $\operatorname{Re}\rho=1/2$，故 $X^\rho/\sqrt X=X^{i\gamma}$，其中 $\gamma=\operatorname{Im}\rho$ [@thm-ou-ch03-imported-rh]。置 $w=\epsilon^{1/4}$、$d=12803/4$，以 $\mu_T$ 记 $m$ 个带符号素数相位角的分布，单位为弧度。取相应坐标的相位边缘分布后，由盒子上界和端带估计可知，当 $w\log T\to\infty$ 时，对每个固定的角坐标长方体 $Q$ 有 $w^{-m}\mu_T(wQ)\to |Q|/(2\pi)^m$。[尖截断的相位盒子与端带估计](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

记 $E:\mathbb R^m\to\mathbb R^4$ 为固定的周期分配，按需重复素数相位坐标，并在恒等周期处填零。于是 $\|Eu\|_\infty=\|u\|_\infty$。由上述方向极限，$\epsilon^d Z_0(\epsilon,wEu)$ 局部一致收敛到一个正函数。在恒等元附近，由固定扇区的上界有 $\epsilon^d Z_0(\epsilon,wEu)\le C(1+\|u\|_\infty^4)^{-d}$。由盒子上界，在恒等元附近的环带 $R<\|u\|_\infty\le2R$ 上，当 $R\ge1$ 时，$\epsilon^d Z_0(\epsilon,wEu)$ 对重标度测度 $w^{-m}\mu_T(w\,\cdot)$ 的积分至多为 $C'R^{m-4d}$。远离恒等元的角度上配分函数一致有界。因此平均配分函数渐近于 $C_E\epsilon^{-(d-m/4)}$，正常数取决于周期分配。固定 $T$ 时将 $\epsilon$ 换为 $(1+t)\epsilon$，权重便乘以 $e^{-t\epsilon V}$。取两配分函数之比得到 Gamma 律的 Laplace 变换。取 $t=-1/2$ 时的比值控制全部矩。[算术方盒估计与平均体积律](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300778515)

### 由多个体积恢复共同的整数时钟关系 {#ou-regge-volumes-integer-clocks}

`ARGUED` 制备平坦模型的 $n$ 个副本，均采用上文匹配曲率耦合的仿射作用、相同的平方边长、形状与场积分测度，以及同一 $\epsilon=\Gamma-\Gamma_c>0$。令 $J$ 为上文的共同生成元。第 $i$ 个副本的四个周期矩阵均为 $\exp(J\gamma\log x_i)$，其中 $x_i=\prod_jp_j^{A_{ij}}$，各 $p_j$ 是 $\{2,3,5,7,11,13\}$ 中互异的素数，$A$ 的每行均为非零整数行。从 $0<\gamma\le T$ 的非平凡 $\zeta$ 零点纵坐标中均匀抽取一个供所有副本共用，每个按解析重数计入的零点等权。给定周期后，各副本的场、形状与尺度按乘积测度独立积分。先按零点抽样律对未归一化权重的乘积求平均，再将所得测度归一化。

令 $d=12803/4$、$r=\operatorname{rank}_{\mathbb Q}A$。取联合极限 $\epsilon\downarrow0$、$T\to\infty$，且 $\epsilon^{1/4}\log T\to\infty$。缩放体积 $X_i=\epsilon V_i$ 的极限总和服从形状 $nd-r/4$、速率一的 Gamma 律，与各体积占比的向量独立。若全部副本共用同一载频，任意两个不同副本的极限体积均呈正协方差。给定缩放角度后两者独立，而其条件均值从原点处的 $d$ 随远离原点趋于零。若各副本独立抽取零点，得到的极限体积相互独立。

在所有行生成的整数格中取一组基，记第 $i$ 行的坐标为 $D_i$。令 $G(v)$ 为四个周期均取角度 $\epsilon^{1/4}v$ 时 $\epsilon^d Z_0$ 的单副本正极限。联合 Laplace 变换为 $C(\mathbf1+t)/C(\mathbf1)$，其中

$$
 C(c)=\int_{\mathbb R^r}\prod_{i=1}^n c_i^{-d}G(D_i u/c_i^{1/4})\,\frac{du}{(2\pi)^r}.
$$

第三章的冻结经典 RH 定理给出 $\rho=\tfrac12+i\gamma$，故尖截断 Landau 公式中的 $x^\rho/\sqrt x$ 在 $x>1$ 时等于相位 $e^{i\gamma\log x}$。对素数角施加带宽 $H\asymp\log T$ 的平方 Fejér 平滑后，密度相对于归一化 Haar 测度一致为 $1+O(1/\log T)$。令 $L$ 为以上述格基为行的矩阵，则 $A=DL$。基角映射 $\theta\mapsto L\theta$ 由满行秩知为满射，将 Haar 测度推为 Haar 测度，因而在基角环面上保持同一密度估计。 [@thm-ou-ch03-imported-rh] · [六素数尖截断抽样](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

记 $\mu_T$ 为未平滑的基角经验测度，$Y$ 为平滑位移经 $L$ 推前所得的随机位移。按环面距离，$\mathbb E\operatorname{dist}(Y_i,0)=O_L(H^{-1})$，且 $\Pr(\|Y\|_\infty\le C_L/H)\ge c_L>0$。在小位移事件上，任意基角盒 $Q$ 都移入沿各轴加宽 $C_L/H$ 的盒，故由平滑密度上界得到 $\mu_T(Q)\ll_L\prod_j(\ell_j+H^{-1})$，其中 $\ell_j$ 是 $Q$ 的边长。逐坐标平移时，盒的成员资格只在当前坐标的两个边界条带内改变，条带宽度为 $O(\operatorname{dist}(Y_i,0))$。用盒子质量上界控制条带，再对位移取平均，得到

$$
\left|\mu_T(Q)-(\mu_T*\operatorname{law}(Y))(Q)\right|
=O_L\!\left(H^{-1}\sum_i\prod_{j\ne i}(\ell_j+H^{-1})\right).
$$

当 $\ell_j\asymp w=\epsilon^{1/4}$ 时，除以 $w^r$ 后，去平滑误差为 $O_L((wH)^{-1})$，平滑密度误差为 $O(1/\log T)$。两者均趋于零，故对 $\mathbb R^r$ 中任一固定盒 $Q_0$，有 $w^{-r}\mu_T(wQ_0)\to |Q_0|/(2\pi)^r$。单副本制备可在四个周期上使用多至四种不同的素数相位，沿用同一尖截断盒估计。 [单副本制备](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300778515)

有效行生成 $\mathbb Z^r$，联合相位映射有整数左逆。在恒等元附近的重标度二倍环带上，至少一个 $|D_i u|$ 与环带半径 $R$ 同阶。固定扇区估计使这一因子按 $O(R^{-4d})$ 衰减，其余因子有界，盒子上界给出的重标度质量为 $O(R^r)$，故环带的积分上界 $O(R^{r-4d})$ 可求和。离开恒等元的固定邻域后，至少一个副本的周期角与恒等元保持正距离，重标度后的贡献为 $O(\epsilon^{d-r/4})$。齐次性给出总量的 Gamma 律。按总量作指数倾斜只会伸缩整个向量，因此总量与占比独立。

在同一联合极限律中保留任意 $r$ 个副本 $B$，测量 $H_B=\lim_{s\to\infty}(1+s)^{(n-r)d}\mathbb E\exp(-s\sum_{i\notin B}X_i)$。若所留行组成可逆方阵，换元 $v=D_Bu$ 得到同一个正常数除以 $|\det D_B|$。若 $D_B$ 奇异，处处为正的极限被积函数只通过 $D_Bu$ 依赖于 $u$，因此在 $\ker D_B$ 的每个平移陪集上为常数。沿非零核及其正交补应用 Fubini 定理，得到无穷积分。由 Fatou 引理得 $H_B=+\infty$。各最大子式的最大公因数为一，这些读数因此确定它们的绝对值。

对有标签的副本，恢复的是各行在其生成格的一组基下的坐标。其不确定性恰好是各行独立变号与共同的 $GL(r,\mathbb Z)$ 换基。用 Cauchy–Binet 公式，从最大子式的平方即可恢复实列空间正交投影的所有主子式。无弦环上的主子式将非零矩阵元的符号确定到顶点变号。对应的列空间由此相等到行变号，且两边的行都生成 $\mathbb Z^r$，故实换基矩阵为整数幺模矩阵。反过来，在单个副本内用同一 $SU(2)$ 元素共轭四个周期矩阵，可同时反转四个角度，故 $G(-v)=G(v)$。在 $C(c)$ 中作幺模换元的雅可比行列式绝对值为一。因此这两种变换都保持联合极限律。原格在素数坐标中的嵌入及所用素数的标签仍无法确定。例如只用素数 $2$ 时，指数列 $(2,4)^{\mathsf T}$ 和 $(3,6)^{\mathsf T}$ 在各自的生成格中都给出 $D=(1,2)^{\mathsf T}$。

取 $(x_1,x_2,x_3)=(2,3,6)$ 或 $(2,3,18)$，单独制备任意一对副本，所得的两个体积极限都独立且分布相同。三副本总量的形状也同为 $3d-1/2$。在首个三副本制备中，三种保留对的读数相等，第二个制备则有 $H_{\{1,3\}}/H_{\{1,2\}}=1/2$。记 $z_x=e^{i\gamma\log x}$，定义圆群的三元运算为 $[a,b,c]=ab^{-1}c$。圆群相乘实现输运 $[z_x,1,z_y]=z_{xy}$，复合载频无需在该频率具有 von Mangoldt 谱线。这里的周期注册和各扇区权重均由制备给定。 [共用零点](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301875984) · [子式读数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301927157) · [等价分类](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301975190)

### 哪些涨落边会改变临界体积？ {#ou-regge-partial-links-prime-periods}

`MODEL` 在八层 Regge 复形上取 $N=512$ 个站、$M=7680$ 条边、$\beta=\xi=0$、五锚作用和真空半径为一的有界希格斯双重态。对平方边长用 Lebesgue 测度，归一化形状域紧致、非退化且内点非空。连续模型中的场盒在每个站点都包含单位球面的完整邻域。对 $f$ 条边按独立的归一化 $SU(2)$ Haar 测度积分。固定边承载同一生成元 $J^2=-I$ 的可交换平坦背景，其周期为各个 $\exp(J\theta_j)$ 的整数幂之积。在固定边子图上选定一片生成森林，为每个树根选定对所有角通用的标架。在这一规范中，各树边上的输运取恒等，其他固定边的输运取其基本回路的完整输运。整个扇区积分都用这些标架定义各站点的有界场盒，所有角与截止高度均使用同一组场盒。固定边子图有 $c$ 个连通分量，孤立站也计入。收缩这些分量，保留全部积分边，所得连通多重图有 $r=f-c+1$ 个独立回路。仅沿**固定边**闭路所得的相位指数向量生成一个整数子群，记其秩为 $\nu$。在均匀角系综中，各角独立。场测度也可采用固定径向网格，单位壳质量为正，各站方向独立取 Haar 测度。边权重可包括连续、严格正、规范不变且不依赖尺度的 Wilson 因子。`ARGUED` 此时 $\Gamma_c$ 处未归一化体积密度的尾为 $g(V)\sim C V^{\sigma-1}$，其中 $C>0$，且

$$
 \sigma_{\rm cont}=(12803-3r-\nu)/4,\qquad
 \sigma_{\rm grid}=(13827-3r-\nu)/4.
$$

对 $k\ge0$，$V^k$ 的积分有限当且仅当 $k+\sigma<0$。

`ARGUED` 写 $V=a^2v(s)$。每个固定分量保留一个自由根方向。其余 $N-c$ 个站方向和 $f$ 条积分边各贡献三个宽度为 $a^{-1/2}$ 的切向坐标。连续径向变量的宽度为 $a^{-1}$，固定网格则在单位壳上已有正权重。在固定子图上取生成森林确定标架。角为 $\eta$ 的基本表示周期使每个单位双重态移动 $2|\sin(\eta/2)|$。沿固定回路累加正梯度能，便把 $\nu$ 个可见角坐标限制到 $a^{-1/2}$ 的宽度。取固定回路指数行所生成子群的整数基作为可见环面的坐标。均匀角在该环面上的推前为 Haar 测度，可见环面的原点恰好对应所有固定回路的联络输运均为恒等。缩放坐标上的高斯控制和单纯形重心方差恒等式给出严格正的渐近系数，尺度测度贡献 $a^{M-1}da$。`CERT` 全部边积分时 $r=7169$、$\nu=0$。保持 $4268$ 条积分边，固定子图连通时枚举给出 $r=4268$，孤立一个顶点而其余顶点仍连通时给出 $r=4267$。`ARGUED` 全部边积分时，两个矩门槛为 $2176$ 和 $1920$。上述两个固定子图的固定边均取恒等、场取连续时，尾密度由 $C V^{-5/4}$ 变为 $C'V^{-1/2}$。[部分 Haar 积分、锐门槛与固定子图枚举](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300859115)

`MODEL` 令 $\theta_j=\gamma\log p_j$，其中不同素数选自 $2,3,5,7$，共同使用从 $0<\gamma\le T$ 的非平凡 $\zeta$ 零点中按解析重数等权抽取的一个纵坐标。`ARGUED` 当 $\epsilon=\Gamma-\Gamma_c\downarrow0$ 且 $\epsilon^{1/4}\log T\to\infty$ 时，对未归一化扇区权重取平均有三种极限。$\sigma>0$ 时，$\epsilon V$ 趋于 Gamma$(\sigma,1)$，各个固定非负阶矩也收敛。$\sigma=0$ 时，配分函数渐近于 $C\log(1/\epsilon)$，$\log^+ V/\log(1/\epsilon)$ 趋于 $[0,1]$ 上的均匀分布。$\sigma<0$ 时，未经缩放的体积分布趋于均匀角系综的有限临界分布。尖截断 Landau 估计使用冻结的经典 RH 定理 `riemannHypothesis`。该定理给出这些零点的形式 $\rho=\tfrac12+i\gamma$，故 $X>1$ 时 $X^\rho/\sqrt X=X^{i\gamma}$。由此得到的相位方盒估计经固定整数映射推至可见角空间，在 $V^{-1/4}\log T\to\infty$ 的尺度给出相同的临界密度系数，并控制乘以 $e^{-\epsilon V}$ 后的尾部。 [@thm-ou-ch03-imported-rh] · [尖截断相位方盒与边界条带估计](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

`MODEL` 例如，在固定子图中保留生成树与四个直行原始周期回路，将固定边总数补至 $3413$。分别用互异素数相位驱动一、二或三个不同周期，其余置为恒等。`ARGUED` 固定子图连通，故 $r=4267$，原始周期回路分别给出 $\nu=1,2,3$。连续场指数依次为 $1/4$、$0$ 和 $-1/4$。在同一张图上改变可见素数相位数，三种极限均能出现。[同一零点驱动部分积分联络的体积律](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300903596)

`MODEL / ARGUED` 取连续场，令 Wilson 权重恒为一。用素数二驱动高度周期，将周期输运置于高度接缝。跨缝的 $512$ 条边全部参与积分，其余 $7168$ 条边构成连通图。从中保留一棵生成树，并将固定边补至 $3413$ 条。在每个素数角下，所有固定边的输运都等于恒等元。对每个正倾斜参数和每个包含正零点纵坐标的截止高度，两种制备的各扇区权重均相同，所得体积分布完全相等。此时 $c=1$、$f=r=4267$、$\nu=0$，连续场指数为 $1/2$，故当 $\epsilon\downarrow0$ 时，共同分布满足 $\epsilon V\Rightarrow\operatorname{Gamma}(1/2,1)$。[固定边图与两种制备](https://github.com/the-omega-institute/trureturing-books/pull/5561#issuecomment-7333412923)

`MODEL` 比较两种制备时，采用完全固定的平坦联络模型。取连续场、$f=0$，并匹配曲率耦合 $\beta=\xi v_*^2$。从上述素数中选取 $1\le m\le4$ 个互异素数，每个至少分配给一个原始周期。映射 $E$ 按需重复选定的素数角，并为恒等周期插入零。在带符号的主值角坐标中，角半径为 $\varrho=\|E\theta\|_\infty=\|\theta\|_\infty$。

`ARGUED` 让每个抽取的零点保留原有概率，先用周期角为 $E\theta$ 的扇区配分函数归一化该扇区的体积分布，再取算术平均。沿每条 $T\to\infty$、$\epsilon\downarrow0$ 且 $\epsilon>0$ 的路径，未缩放体积均依分布收敛到 $Q_*$，即在素数角 $\theta\ne0$ 上按 Haar 测度混合归一化临界扇区所得的分布。在远离恒等元的闭角域上，四次势估计给出可积控制。在固定的有正测度的有界内点区域上积分，给出各扇区配分函数的一致正下界。因此，有界连续检验函数的扇区积分一致收敛到连续的临界扇区积分。由等分布，略去小角盒所致的误差可以任意小。故 $\epsilon V\to0$（依概率）。沿 $\epsilon^{1/4}\log T\to\infty$ 的路径，在同一完全固定模型中先平均未归一化权重，所得 $\epsilon V$ 趋于 $\operatorname{Gamma}((12803-m)/4,1)$。对任意固定的 $a>0$，事件 $\epsilon V\le a$ 在先归一化各扇区时概率趋于一，在先平均权重时趋于该 Gamma 律在 $a$ 的分布函数值。令 $a\downarrow0$，即得两种体积边缘分布的总变差距离趋于一。[固定联络估计](#ou-regge-flat-holonomy-critical-scale) · [先平均权重的 Gamma 极限](#ou-regge-prime-phase-volume)

`ARGUED` 在同一完全固定连续场模型中，临界混合律满足 $Q_*(V>v)\sim C v^{-m/4}$，其中 $0<C<\infty$。按扇区归一化的有限高度混合律在 $v\to\infty$、$\epsilon v\to0$ 且 $v^{-1/4}\log T\to\infty$ 时也有相同的尾部渐近。写 $\theta=v^{-1/4}\rho\omega$，其中 $\rho>0$、$\|\omega\|_\infty=1$。固定扇区内 $V>v$ 的概率趋于 $\Pr(Y_\omega>\rho^4)$，其中 $Y_\omega$ 的分布是 $\epsilon=0$ 时沿周期方向 $E\omega$ 取 $\varrho\downarrow0$ 所得的 $\varrho^4 V$ 极限律。径向尺度积分给出该律的密度。角盒上界配合恒等元附近的扇区矩界 $\mathbb E_{\epsilon,\theta}[V^k]\le C_k(\epsilon+\varrho^4)^{-k}$（$k>m/4$），在放大后的二倍环带上给出可求和的 $O(R^{m-4k})$ 界。远离恒等元时，扇区矩一致有界，重标度后的贡献为 $O(v^{m/4-k})$。由重标度后的方盒极限，半径为 $\delta$ 的内盒的极限贡献至多为 $O(\delta^m)$。这些界允许对方向尾概率积分。先对 $\rho$ 积分即得 $C=\int \mathbb E[Y_\omega^{m/4}]\,d\sigma(\omega)/(m(2\pi)^m)$，锥测度按 $dx=\rho^{m-1}d\rho\,d\sigma$ 定义。四个不同素数使临界截断均值 $\mathbb E_{Q_*}\min(V,v)$ 渐近于 $C\log v$。[逐扇区抽样与尾部推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7301387889)

## 在壳迹权重对读数误差的锐界 {#sec-ou-regge-trace-readout-tolerance}

沿用第十章的极点算例，固定展宽 $\gamma=3/10$。滤波谱支撑在 $x>-b$，其中 $b=10/3$。令最后一项读数满足 $|e^*I_2e+2/5|\le\varepsilon$，记 $W=e^*\rho(\{0\})e$。定义正测度及其矩

$$
d\mu(x)=\frac{10\,e^*d\rho(x)e}{(1+x^2)(4+x^2)},\qquad m_j=\int x^j\,d\mu(x).
$$

于是 $W=(2/5)\mu(\{0\})$。把四项读数核代入，得到 $4m_0+q=5$、$m_1=t$、$m_3=h=5-4t$，其中 $q=m_2=(10/3)e^*(R_2-R_1)e$、$t=1-5\delta/3$、$\delta=-2/5-e^*I_2e$。正文的非负积分给出 $0\le\delta\le\varepsilon$。

**矩阵读数。** 固定 $R_2-R_1=3S/10$ 时，$q=1$、$m_0=1$。令 $z=\mu(\{x:x\ne0\})$。对非零部分分别直接使用 Cauchy–Schwarz，以及先乘非负权 $x+b$ 再使用同一不等式，给出

$$
z\ge t^2,\qquad (t+bz)(h+b)\ge(1+bt)^2,\qquad
z\ge f(t):=\frac{1+(b-5)t+(b^2+4)t^2}{b(b+5-4t)}.
$$

由 $b(h+b)(f(t)-t^2)=(1+bt)(1-th)$，在 $[1/4,1]$ 上较强的界是 $t^2$。在 $t\le1/4$，$f$ 的导数与 $A[-4t^2+2(b+5)t]+b^2-21$ 同号，其中 $A=b^2+4$。该多项式在这一区间严格递增，唯一根 $t_0$ 位于 $(0,1/4)$。令 $T=\max\{t_0,1-5\varepsilon/3\}$。锐上确界在 $T\ge1/4$ 时为 $(2/5)(1-T^2)$，在 $T<1/4$ 时为 $(2/5)(1-f(T))$。特别地，在 $0\le\varepsilon\le9/20$ 时是 $4\varepsilon/3-10\varepsilon^2/9$。

对 $t_0\le t<1/4$，取 $c<b$ 且令 $c$ 趋向 $b$。用两个非零原子 $-c$ 与 $a=(h+c)/(1+ct)$，权重分别为 $(1-at)/(c(a+c))$ 与 $(1+ct)/(a(a+c))$。两权重均为正，第一项由 $th<1$ 保证。代入可核对矩 $t,1,h$，且总质量趋向 $f(t)$。剩余质量放在零处，TT 谱保持基准的在壳权 $P/9$。

**迹读数。** 只固定 $\operatorname{tr}(R_2-R_1)=3/10$ 时，$0<q\le1$。若 $q=0$，则 $t=h=0$，与 $h=5-4t$ 矛盾。Cauchy–Schwarz 给 $W\le(5-q-4t^2/q)/10$。在 $t\ge1/2$ 时，该式在 $q=1$ 最大。在 $0<t\le1/2$ 时，在 $q=2t$ 最大。对于 $0\le\varepsilon<3/5$，两段的最大值都由允许的最小 $t=1-5\varepsilon/3$ 给出。若 $\varepsilon\ge3/5$，则 $W\le e^*R_1e=1/2$，取 $t\downarrow0$ 可逼近。故锐上确界为

$$
\begin{cases}
4\varepsilon/3-10\varepsilon^2/9,&0\le\varepsilon\le3/10,\\
1/10+2\varepsilon/3,&3/10\le\varepsilon\le3/5,\\
1/2,&\varepsilon\ge3/5.
\end{cases}
$$

两种读数的直接 Cauchy–Schwarz 界可用同一构造逼近。对上述选择中 $th>q^2$ 的情形，取充分大的有限 $L$，令 $a=(qL-h)/(tL-q)$，在 $a,L$ 分别放权 $(tL-q)/(a(L-a))$ 与 $(q-at)/(L(L-a))$，零处补足 $m_0=(5-q)/4$。由 $a\to q/t$ 与 $q-at=(th-q^2)/(tL-q)>0$，这些非零权为正。前三个矩恰为 $t,q,h$，非零总质量趋向 $t^2/q$。矩阵读数在 $t=1/4,1$ 时满足 $th=q^2$，仅需一个非零原子 $q/t$。

当 $q<1$ 时，在 $x=\pm2$ 平分 TT 的 $R_1=P/9$ 中比例为 $9(1-q)/10$ 的部分，其余留在零处。对称性保持 $I_1$，增量核与 $R_1$ 核之比为 $3/2$，恰补足 $3(1-q)/10$ 的迹。所有构造都在 $x>-b$ 上，用 $u=(1+\gamma x)^{-1}$ 还原原谱。

## 横向平方边长比的最短路证书 {#sec-ou-regge-shortest-path-certificates}

沿用[第 10.2.2 节](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)的周期格和边比约束。

令 $t=\log_r u$，并记最大横向平方边长比为 $R(t)$。精确枚举给出以下最短路上界，且各段在指定范围内可达。

| $t$ 的范围 | $\log_r R(t)$ |
|---|---:|
| $[0,1/7]$ | $12t$ |
| $[1/7,1/6]$ | $1+5t$ |
| $[1/6,1/3]$ | $11t$ |
| $[1/3,2/3]$ | $2+5t$ |
| $[2/3,1]$ | $8t$ |
| $[1,2]$ | $4+4t$ |
| $[2,3]$ | $6t$ |
| $[3,t_*]$ | $6+4t$ |
| $[t_*,t_*+1]$ | $6+3t+t_*$ |
| $[t_*+1,393/8]$ | $5+4t$ |

枚举保留未被更短且总指数更小的路支配的签名 $(m,n)$。每个终边的最短路距离是 $m+nt$ 的下包络，再取所有横向终边与两类起边的最大值。路径截断由按 $(m,n)$ 字典序求最短路保证。若某终边的最小总指数已经在长度 $n_0$ 处实现，更长的路径不可能改进任何 $t\ge0$ 上的距离。前七段和末段至 $t=39$ 由二轴起边的最短路赋值取等。几何可行性在 $t\le12$ 由正单纯形比较给出，在 $12\le t\le39$ 由 1,057 种局部长度型的 Gram 行列式区间核验。

末段的精确端点 $t_*\approx39.8650639493963$ 由一个必须取等的单纯形决定。在最后一段只有二轴起边可达到图上界。固定起边后，两个取等终边由交换横向坐标互相得到。记起边为 $s$，选定的终边为 $f$，以 $d(e,g)$ 表示比较图中的最短路距离。在满足 $L_s/L_f=r^{d(s,f)}$ 的赋值中，位于任一最短路上的边 $e$ 满足 $L_e/L_s=r^{-d(s,e)}$。这些边包含一个完整四单纯形。将其最大平方边长归一化为一，按顶点对 $01,02,03,04,12,13,14,23,24,34$ 排列的十个长度为 $(q,q,q,q,q,q,q,rq,1,rq)$，其中 $q=r^{-(t+2)}$。它的形状量为
$$
\chi=q^2\left(-\frac3{16}+\frac{3r-r^2}{4}q\right).
$$
$t_*$ 是该形状量等于 $1/16$ 的唯一解。更大的 $t$ 下，该单纯形的形状量低于下限，末段图上界严格不可达。

为实现 $39\le t\le t_*$，取赋值 $r^{-d(s,e)}$ 与 $r^{d(e,f)-d(s,f)}$ 的凸组合，权分别为 $3/4$ 与 $1/4$。每个有序比较在平方边长上是线性不等式。两份赋值满足比较且在起终边具有相同的值，组合保留取等比。其余单纯形的 Gram 行列式在 $[39,40]$ 上通过区间核验，归一形状量均严格大于 $1/16$。延续性保持 Gram 正定。

过了 $t_*$，第一个形状受限分支的斜率为三。用 $D(t)=6+4t$ 记最后一段的图上界指数。若起终边的比为 $r^{D(t)-\delta}$，则在归一化 $L_s=1$ 后，上述单纯形的九条自由边逐项不超过同一型在 $t-\delta$ 的值。在 $t_*$ 的长度型处，Gram 对数行列式对九条自由边的偏导均为正。由凹性及其支撑平面，$\delta<t-t_*$ 会使形状量小于 $1/16$。其他横向边对的图上界不超过 $r^{D(t)-1}$，所以对所有 $t\ge t_*$ 有 $R(t)\le r^{D(t)-\min\{t-t_*,1\}}$。

该界在 $t_*\le t\le t_*+1$ 可达。记从 $s$ 到 $e$ 的最短路径长度为 $n_e$，从 $e$ 到 $f$ 的为 $\ell_e$，此处两者均先按步数最小、再按总指数最小。取 $y=r^{-(t-t_*)}$，将 $t_*$ 处的两份赋值分别乘以 $y^{\max(n_e-1,0)}$ 和 $y^{\max(3-\ell_e,0)}$，然后等权平均。沿任一比较弧，这两个指数各自至多增加一，因此有序比较仍成立。所迫单纯形保持 $t_*$ 处的长度，其他局部长度型经区间检验均满足形状下限。终边比的对数为 $6+3t+t_*$。

从 $t_*+1$ 到 $44$，另一个终边实现 $\log_r R(t)=5+4t$。固定起边为原点处沿两个横向轴的边，用第一轴位掩码 $1$、其余轴掩码 $2,4,8$ 编号。取终边为从 $(3,0,0,1)$ 沿掩码 $8$ 的边。其最短路长度为四，总指数为五。以 $5/8$ 与 $3/8$ 混合该边对的两种端点赋值，得到同一取等比。对 2,985 种局部长度型的 Gram 行列式核验覆盖全区间，形状量均大于 $1/16$。

在 $[44,45]$ 上改取终边为从 $(3,1,1,3)$ 沿掩码 $6$ 的边。先混合端点赋值，再用由局部边定出的最短路势调整几个形状量接近下限的单纯形。先以终点给出的逐边上界截断各个调整后的赋值，再同当前赋值逐点取最大。最小值与最大值都保持所有有序比较，起边和终边的比也保持不变。七次调整的区间核验给出所有单纯形的形状量均大于 $0.06250633$。

**锐容差下的边长自由度（手工推导，`ARGUED`）。** 沿用上述局部读数，要求边 Gram 矩阵正定，以及无量纲形状下界 $\chi_\sigma=(24V_\sigma)^2/Q_\sigma^4\ge1/16$，其中 $Q_\sigma$ 是单形 $\sigma$ 内的最大平方边长。在任一单纯形中，若 $q^\sigma_e=1$ 且 $q^\sigma_f=r$，就从边 $e$ 向边 $f$ 画箭头。令 $u=F/r$，有序比较给出 $L_e/L_f\le u$。在锐容差 $F=r$ 上，沿任意有向路径平方边长单调不减，故能沿箭头互达的边必有相同的平方边长。

将一条横向边记作 $(v,S)$，其中 $v$ 是起点，$S$ 是三个横向单位步 $a,c,d$ 的非空子集，也表示这些方向的步长向量之和。横向边之间的箭头恰为

$$
(v,S)\longrightarrow(v+S+x+U,T),
\qquad S\cap T=\varnothing,\quad U\subseteq \{a,c,d\}\setminus(S\cup T),
$$

坐标按模 $4$ 相加。沿单形的坐标链先走 $S$，跨过 $x$ 和任意一组剩余的步 $U$，再走 $T$。从类型 $a$ 经 $c$ 回到 $a$ 的两步路径可平移 $a+c+2x$，也可多走一步 $d$。有限周期格上，反复走同一返回路径可实现该平移的逆，故两条路径的位移之差给出平移 $d$。交换 $c,d$ 也能得到平移 $c$。在类型 $c$ 上同理可平移 $a$，先从 $a$ 到 $c$，再返回并抵消往返位移，就在类型 $a$ 上实现了平移 $a$。两步和三步返回路径沿第一轴的位移分别为 $2x$ 和 $3x$，扣除横向平移后便能生成 $x$。因此三个单轴类型的所有平移都能互达，每个双轴类型也可经剩余的单轴类型往返。这些回路同时给出上面的容差下界。

箭头的终点总在跨过 $x$ 之后，因此不含 $x$。若起点也是横向边，两端的方向集就不相交，任何一端均不能含三个横向方向。故除上述互达类 $C$ 的 $6\cdot4^4=1536$ 条边外，每条边自成一个等长类。取含 $x$ 的边平方长 $999/1000$，上述互达类取 $1$，三个横向方向的边取 $1001/1000$。每条跨类箭头严格递增，且任意两边的比不超过 $1001/999<r$。所以除类内箭头对应的紧约束外，所有比值约束都有余量。以等边 Gram 矩阵 $G_0=(I+J)/2$ 为基准，实对称扰动的对角项的绝对值至多为 $1/1000$，非对角项的绝对值至多为 $3/2000$，所以各行绝对值之和至多为 $11/2000$。由 $G_0\ge I/2$ 得 $G\ge(989/1000)G_0$，从而 $\chi_\sigma\ge(5/16)(989/1001)^4>1/16$。

因此，最优度量在上述等长子空间内含有相对开集。其维数为 $3840-1536+1=2305$。固定互达类的共同平方边长为 $1$ 即去掉整体尺度，余下 $2304$ 条边的平方边长可在该见证附近独立微扰。

**锐容差附近的平方边长比（手工推导与精确枚举，`ARGUED / NUM`）。** 当 $u=F/r$ 接近一时，同一箭头图给出锐界。以起点 $(0,S)$ 为第零层，反复取当前层所有后继再去掉已出现的边，得到下一层。平移与横向轴置换只留下两种起点。对 $S=\{a\}$ 与 $S=\{a,c\}$，各层大小分别为

| 起点的步集 | 按距离递增的层大小 |
| :--- | :--- |
| $\{a\}$ | 1, 5, 17, 45, 93, 157, 226, 290, 290, 222, 141, 49 |
| $\{a,c\}$ | 1, 1, 5, 17, 45, 93, 157, 226, 289, 290, 222, 141, 49 |

两种起点都到达 $C$ 中的每条边，有向直径为 $12$。沿回路连乘，边长比首尾消去，给出 $u\ge 1$。沿最短路连乘时，只留下端点之比，所以 $C$ 中任意两边的平方边长比至多为 $u^{12}$。

若 $u^{12}\le 1000/999$，取距某条边最远可达 $12$ 步的起点 $s$，并令 $L_e=u^{-d(s,e)}$（$e\in C$）。箭头 $e\to f$ 满足 $d(s,f)\le d(s,e)+1$。含 $x$ 的边取 $999/1000$，跨三个横向轴的边取 $1001/1000$。含 $x$ 的边只能是箭头的源点，跨三个横向轴的边只能是终点或不在箭头上，因此 $C$ 外的箭头端点也满足 $L_e/L_f\le u$。所有平方边长之比至多为 $1001/999<r$，所以同读数边对与反向的异读数边对也满足容差。

这些平方边长与 $1$ 的差至多为 $1/1000$，所以上述 Gram 与形状下界适用于整个构造族。起点 $s$ 与距离 $12$ 的边恰好达到比值 $u^{12}$。因此狭窄容差区间内，$C$ 上最大平方边长比精确等于 $(F/r)^{12}$。特别地，$F=r$ 时 $C$ 中所有边的平方边长相同。

**有限形状读数的容差（手工推导与精确枚举，`ARGUED / NUM`）。** 对上面的局部读数，选取一份周期平方边度量 $L$，要求各单纯形的 Gram 矩阵正定且 $\chi_\sigma\ge1/16$。每个单纯形内的每对有序边都须满足 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$。令 $u=F/r$。零指数比较组成的闭路给出 $1\le u^n$，其中 $n>0$ 是闭路长度。故容差因子必须满足 $F\ge r$。全部平方边长取 $1$ 即达到这个阈值。记 $E_{\mathrm{tr}}$ 为沿一条或两条横向坐标轴前进的 $1536$ 条边。在 $r^{1/7}\le u\le r^{1/6}$ 内，对所有可行度量 $L$ 和所有有序边对 $(e,f)\in E_{\mathrm{tr}}^2$ 取最大值，得到 $\max_{L,\,(e,f)\in E_{\mathrm{tr}}^2} L_e/L_f=ru^5$。

把有序比较 $e\to f$ 的上界写成 $r^ku$，其中 $k=1+\log_r(q_e^\sigma/q_f^\sigma)\in\{0,1,2\}$。沿 $n$ 步路径使用 OmegaMath 的端点消去，中间边长约去，得到上界 $r^mu^n$，其中 $m$ 为沿途 $k$ 之和。枚举从原点出发的一轴边和二轴边即可覆盖所有起点，其他起点由平移及横向坐标置换得到。对给定步数，逐条弧更新到达各边的最小总指数。仅使用 $k=0$ 的弧时，一轴起点到所有横向边至多需 $11$ 步，二轴起点到其中 $49$ 条边需要 $12$ 步，其余至多需 $11$ 步。 任取两条不同的横向边，往返的零指数路径便组成所需闭路。到这 $49$ 条边均有总指数为 $1$ 的五步路径。所有横向边对的上界因此为 $\max(u^{11},ru^5)$，在该区间内等于 $ru^5$。

固定二轴起点 $s=\{(0,0,0,0),(0,1,1,0)\}$。在区间两端分别以 $1+7k$ 和 $1+6k$ 为弧权，求得到边 $\{(0,0,2,1),(0,0,3,2)\}$ 的整数最短距离为 $12$ 和 $11$。这恰是两端 $ru^5$ 的指数，底数分别为 $r^{1/7}$ 和 $r^{1/6}$。每条路径的因子除以 $ru^5$ 后，其对数关于 $\log u$ 是仿射函数。两端该函数非负，故整段内也非负。取 $L_e$ 为 $s$ 到 $e$ 的最小路径因子的倒数。最短路径不等式保证全部有序比较成立，选定的横向边对恰达到 $ru^5$。

右端点的整数最短路径到达全部 $3840$ 条边，最大距离为 $16$。最小路径因子随 $u$ 非减，所以在整段上都有 $r^{-3}\le L_e\le1$。令 $a=r^{-3}$。以单纯形首顶点为基点所得 Gram 矩阵，相对于等边 Gram 矩阵 $G_0$ 的改变量绝对行和至多为 $4(1-a)$。由 $G_0\ge I/2$ 可得二次型下界 $G\ge (1-8(1-a))G_0$，从而 $G$ 正定且 $\chi_\sigma\ge (5/16)(1-8(1-a))^4>1/16$。在右端点，逐单纯形的整数比较和有理区间计算还分别复核了 $614400$ 项有序约束和 $6144$ 个单纯形的 Gram 正定性与形状界。

**较大容差下的横向平方边长比（手工推导与精确枚举，`ARGUED / NUM`）。** 在相邻区间 $r^{1/6}\le u\le r^{1/3}$ 内，对同一组可行度量和有序横向边对取最大值，得到 $\max_{L,\,(e,f)\in E_{\mathrm{tr}}^2} L_e/L_f=u^{11}$。在公共端点 $u=r^{1/6}$，两个表达式满足 $ru^5=u^{11}$。对每个 $u>r^{1/3}$，这些横向边对的平方边长比都有同一个严格低于 $u^{11}$ 的上界。

用整数权 $1+6k$ 求最短路，单轴与双轴起点到横向目标的最大距离分别为 $10$ 与 $11$。可用广度优先搜索复核这两个数，搜索状态记录当前边和累计指数 $m\le4$，再对各状态的步数 $n$ 取 $n+6m$ 的最小值。预算以外的路径已有 $m\ge5$。由于 $r\le u^6$，枚举所得路径在整个区间都给出上界 $u^{11}$。

在子区间 $r^{1/6}\le u\le r^{1/4}$ 内，从上述双轴边 $s$ 到目标 $t_1=\{(3,3,0,1),(3,3,1,2)\}$，用整数权 $1+6k$ 与 $1+4k$ 分别求得最短距离 $11$ 与 $11$。每条路径的对数上界减去 $11\log u$ 是 $\log u$ 的仿射函数，在两端都非负。上述最短路径度量因此满足 $L_s/L_{t_1}=u^{11}$。

在 $u=r^{1/4}$ 处，从 $s$ 到全部 $3840$ 条边的最大整数距离为 $14$，故此子区间内有 $r^{-4}\le L_e\le1$。在该端点，独立区间计算复核了 $614400$ 个有序比较和全部 $6144$ 个单纯形的 Gram 正定性与形状界。

以 $1+4k$ 为弧权时，最短距离为 $11$ 的横向目标分别有 $0$ 个和 $14$ 个。其余目标已有满足 $n+4m<11$ 的路径。这些路径在 $u\ge r^{1/4}$ 时一直给出严格低于 $u^{11}$ 的上界。对这 $14$ 个目标，逐个记录每个累计指数 $m$ 所需的最少步数 $n$，只须搜索 $m\le4$。所得最短路包含 $11$ 步、$m=0$ 的路径和 $5$ 步、$m=2$ 的路径，且全部路径在 $u=r^{1/3}$ 时均满足 $n+3m\ge11$。指数预算以外的路径也满足该式。这 $14$ 个目标都在该点达到上界，并在其后受 $r^2u^5$ 严格压低。从同一源边 $s$ 出发，可取目标边 $t_2=\{(3,0,2,2),(3,1,3,2)\}$。

每条通往 $t_2$ 的路径都满足 $n\ge11$ 或 $3m\ge11-n$，因此在 $r^{1/6}\le u\le r^{1/3}$ 上有 $L_s/L_{t_2}=u^{11}$。以 $1+3k$ 为弧权，$s$ 到全部 $3840$ 条边的最短距离至多为 $13$，故上述整段都有 $a\le L_e\le1$，其中 $a=r^{-5}$。把一个单纯形的平方距离矩阵的非对角元素都替换成 $(1+a)/2$，差矩阵的绝对行和至多为 $2(1-a)$。平方距离矩阵乘以 $-1/2$ 后限制到五个顶点坐标的零和子空间，所得 Gram 二次型的最小特征值至少为 $(5a-3)/4>0$。从该子空间换到四条顶点差向量的基，Gram 行列式乘以 $5$。因此 $\chi_\sigma\ge(5/16)((5a-3)/2)^4>1/16$。在右端点以二进有理区间独立核对了 $614400$ 项有序比较及全部 $6144$ 个单纯形的 Gram 正定性与形状下界。

**横向平方边长比的可实现上界（手工推导与精确枚举，`ARGUED / NUM`）。** 在 $r^{1/3}\le u\le r^{2/5}$ 上，仍对上述可行周期度量和 $E_{\mathrm{tr}}^2$ 中的有序边对取最大值，得到 $\max_{L,e,f} L_e/L_f=r^2u^5$。例如，均匀度量 $L_e=1$ 可行，其每个边长平方比都是 $1$。

把每项约束 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$ 记成从 $e$ 到 $f$ 的弧，弧因子写成 $r^ku$，其中 $k\in\{0,1,2\}$。沿路径相乘时，中间平方边长逐项约去，给出上界 $r^mu^n$，其中 $n$ 是步数，$m$ 是累计指数。平移与横向坐标置换将源边归成从原点出发的单轴、双轴两类。逐个目标枚举路径可得，对每一类源边的每个横向目标，都有同一条路径同时满足 $n+3m\le11$ 与 $2n+5m\le20$。这两式分别是两个端点的上界；把指数写成 $\log_r u$ 的仿射函数，便得到全段的上界。

从双轴源边 $s=\{(0,0,0,0),(0,1,1,0)\}$ 出发，恰有 $14$ 个横向目标在整数弧权 $1+3k$ 与 $2+5k$ 下的最短距离分别为 $11$ 与 $20$。例如可取 $t=\{(3,0,2,2),(3,1,3,2)\}$。每条从 $s$ 到 $t$ 的路径在两端点的因子都至少为 $r^2u^5$，因而在全段上亦然。取 $L_e$ 为从 $s$ 到 $e$ 的最小路径因子的倒数。最短路不等式保证每项比较成立，所以 $L_s/L_t$ 达到该上界。

以 $2+5k$ 为弧权时，$s$ 到全图的最大最短距离为 $23$。由于各路径因子随 $u$ 非减，全段的平方边长都在 $[a,1]$ 内，其中 $a=r^{-5}$。将单纯形的平方距离矩阵与非对角元素均为 $(1+a)/2$ 的等边矩阵比较，差矩阵的绝对行和至多为 $2(1-a)$。平方距离矩阵乘以 $-1/2$ 后在零和子空间上给出 Gram 二次型，最小特征值至少为 $(5a-3)/4>0$。四条顶点差向量的基将行列式乘以 $5$，所以 $\chi_\sigma\ge(5/16)((5a-3)/2)^4>1/16$。在右端点另以二进有理区间核对了 $614400$ 项有序比较及全部 $6144$ 个 Gram 矩阵，所得最小形状下界大于 $0.28898$。

**横向平方边长比的转折容差（手工推导与精确枚举，`ARGUED / NUM`）。** 设 $z=\log_r u$。对同一组度量和有序横向边对，平方边长比的最大值在 $2/5\le z\le2/3$ 为 $r^2u^5$，而在 $2/3<z\le1$ 至少为 $u^8>r^2u^5$。

给每个局部约束 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$ 一条从 $e$ 到 $f$ 的弧，弧因子为 $r^ku$，其中 $k\in\{0,1,2\}$。沿路径逐项约去中间平方边长，得到上界 $r^mu^n$，$n$ 是步数，$m$ 是累计指数。由平移及横向坐标置换，只需从原点的一轴边和二轴边出发。对每个起点 $s$，初始化 $h_0(s)=0$，其余值为 $+\infty$；按 $h_{n+1}(f)=\min_{e\to f}(h_n(e)+k)$ 递推。每个横向目标都有至多 $12$ 步且 $m=0$ 的路径，所以在 $z>0$ 时只需比较 $0\le n\le12$，取 $nz+h_n(f)$ 的最小值。枚举保留步数与累计指数均未被其他路径同时改进的路径代价，并按这些仿射函数与 $2+5z$ 的交点分段。在 $[2/5,1]$ 内部，交点只有 $1/2$ 与 $2/3$。在两段 $[2/5,1/2]$ 和 $[1/2,2/3]$ 内，对每一对横向边均有一条路径在两端满足 $nz+m\le2+5z$。

从二轴边 $s=\{(0,0,0,0),(0,1,1,0)\}$ 出发，$14$ 个目标在 $2/5\le z<2/3$ 取到上界。在 $z=2/3$ 又有 $8$ 个目标达到相等，其中之一为 $t=\{(0,0,2,0),(0,1,3,0)\}$。这八对的非支配路径代价 $(n,m)$ 恰为 $(4,4),(6,2),(8,0)$，故最小路径指数在 $2/3\le z\le1$ 为 $8z$。取 $L_e$ 为从 $s$ 到 $e$ 的最小路径因子的倒数，最短路径不等式保证所有局部比较，且 $L_s/L_t$ 取到相应路径上界。由此在 $z>2/3$ 有严格超过原上界的有限度量读数。

在 $z=1$，弧的整数权为 $1+k$，从两类横向起点到全部 $3840$ 条边的最大最短距离均为 $8$。路径因子随 $z$ 单调不减，因此两类最短路径度量在整个区间均满足 $a\le L_e\le1$，其中 $a=r^{-8}$。在每个四单纯形上，将平方距离矩阵与非对角元皆为 $(1+a)/2$ 的等边矩阵比较，差的绝对行和至多为 $2(1-a)$。将平方距离矩阵乘以 $-1/2$ 并限制到坐标和为零的子空间，所得 Gram 二次型最小特征值至少为 $(5a-3)/4>0$。四条顶点差基的 Gram 行列式还乘以 $5$，故 $\chi_\sigma\ge(5/16)((5a-3)/2)^4>1/16$。因此上述转折容差在形状受限的有限度量域内实际可达。

**横向读数的六步上界（手工推导与精确枚举，`ARGUED / NUM`）。** 仍取上述局部读数，以 $u=F/r$ 和 $z=\log_r u$ 表示容差。在 $2\le z\le3$ 上，沿第一坐标之外的一条或两条轴前进的 $1536$ 条横向边，其最大有序平方边长比恰为 $u^6$。

将单纯形内的每个比较 $L_e/L_f\le Fq_e^\sigma/q_f^\sigma$ 写为从 $e$ 到 $f$ 的弧，因子为 $r^ku$，其中 $k=1+\log_r(q_e^\sigma/q_f^\sigma)\in\{0,1,2\}$。沿路径相消中间边长，$n$ 步及累计指数 $m$ 给出 $L_s/L_t\le r^{nz+m}$。平移与横向坐标置换把源边归为从原点出发的单轴和双轴两种。对这两个源边以 $2+k$ 为整数弧权求最短路，全部 $3072$ 个目标距离都不超过 $12$。因此每对边都有路径满足 $2n+m\le12$。由 $m\ge0$ 得 $n\le6$，故这条路径对 $z\ge2$ 满足 $nz+m\le6z$。

由双轴源边 $\{(0,0,0,0),(0,1,1,0)\}$ 到靶边 $\{(2,0,2,3),(2,1,3,3)\}$，用整数弧权 $2+k$ 和 $3+k$ 得到的距离分别为 $12$ 和 $18$。一条 $n=6$、$m=0$ 的路径在两端均取等。每条路径的指数随 $z$ 仿射变化，故最短路径指数在整个区间都是 $6z$。将各边的 $L_e$ 取为从该源边到它的最短路径因子之倒数，最短路径不等式确保所有局部比较成立，也使该边对取等。

形状条件可在各单纯形内直接核验。比较不等式给出局部最大与最小平方边长之比至多为 $Fr\le r^5$。将最大平方边长归一为 $1$，则十条平方边长均在 $[a,1]$，其中 $a=r^{-5}$。平方距离矩阵相对非对角元为 $(1+a)/2$ 的等边矩阵的扰动，其绝对行和至多为 $2(1-a)$。在坐标和为零的子空间上，平方距离矩阵乘以 $-1/2$ 所给的二次型最小特征值至少为 $(5a-3)/4$。换到四条顶点差构成的基，行列式乘以 $5$，因此每个比较可行的正平方边长指派都给出正定 Gram 矩阵，且 $\chi_\sigma\ge5((5a-3)/4)^4>1/16$。

在三参数洛伦兹度规坐标 $(a,b,s_0)$（其中 $g_{00}=-a$、$g_{0i}=s_0$、$g_{ij}=\delta_{ij}+b$）中固定 $(a,b)=(1/40,-1/8)$ 并令 $\phi(w)=2w/(1-192w^2)$。在已认证的 $s_0$ 移位线段上，严格四阶亚光速集合是单一区间 $(s_-,s_+)$，其端点满足 $\phi(-6220/10^6)<s_-<\phi(-6200/10^6)$ 与 $\phi(11060/10^6)<s_+<\phi(11090/10^6)$。Bernstein 系数分别认证了内区间上的严格正定性、两个窄端点区间内逐单元直接正定或正迹且行列式向内严格递增的析取条件，以及两条外侧线段上使屏二次型取负值的方向；时间判据在 $[-63/5000,1/40]$ 上均成立。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

在 $(a,b,s_0)$ 中以 $(1/40,-1/8,0)$ 为中心、每个坐标半宽均为 $1/10000$ 的闭参数盒具有全区时间稳定性、正频交叉型严格正定、穿孔空间环面上无静态倍增，以及各方向的严格四阶 TT 亚光速性。证明对两个时间端点采用带参数界的精确空间 Bernstein 系数，对四阶屏矩阵采用一致的区间 Bernstein 系数。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

在移位 $\alpha=2$ 背景 $(a,b,s_0)=(6/5,-1/5,-1/5)$ 上，一个秩 $45$ 的常有理正半定权重使规范商行列式的全区时间 Laurent 次数至多为四。先投影去除全部七个反向传递方向，再恢复两个正向传递行在空间 Laurent 函数域上成比例的独立方向。重相位后，规范商约去因子前的正幂传递系数矩阵的秩至多为五。最大秩仍待解决。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

在 $r=101/100$ 且形状下界为 $\chi_{\sigma}\ge 1/16$ 的周期四坐标链格点上，$t=50$ 时的精确最大横向平方边长比为 $r^{205}$。经 49 次最短路更新，全部 6,144 个单形的 Gram 矩阵正定，且 $\chi_{\sigma}>6251/100000$。对于最短路指数更大的两个候选边对，边长上界配置即使在等号处也严格低于行列式阈值，各自由边长的正偏导数认证了支撑平面上界。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

## 较大容差下的横向平方边长比 {#sec-ou-regge-large-tolerance}

沿用上一节的起边、终边与符号。

在 $[45,48]$ 上沿用这条终边。对需要降低的边，改用反向最短路势。令调整后的锚值为 $A>0$，使用 $A r^{d(v,e)}$，先用起边给出的逐边下界截住，再与当前赋值逐点取最小。两种调整都保持比较与起终比。合计 20,827 项区间单纯形检验给出 $\chi>0.06250176$，故精确最优比 $r^{5+4t}$ 延续至 $48$。

同一对起终边把精确最优值延续至 $193/4$。原调整序列通过 $[48,769/16]$ 的 6,179 项单纯形区间核验。随后在 $[769/16,193/4]$ 增加六次提高边长的调整，6,295 项闭区间核验给出 $\chi>0.062501796$ 和 Gram 正定。原赋值在 $t=385/8$ 已使两座单纯形的形状量严格低于 $1/16$，而新赋值在该点达到全局上界。

同一起终边把精确取等延至 $393/8=49.125$。截断最短路赋值的构造延伸到 93 次调整，在 $[193/4,393/8]$ 保持起终比。覆盖全部 6,144 座单纯形的 8,104 项区间检验给 $\chi>0.062500478$。在 $t=197/4$ 继续用同一赋值时，第 93 座单纯形给 $\chi<0.062344$。其他赋值能否在该点实现全局上界仍开放。

对每个 $t\ge77$，所有边对的最大值严格低于 $r^{4t+5}$。按两个横向起边类枚举，图上指数为 $4t+5$ 的有一对单轴起边和三十一对双轴起边，指数为 $4t+6$ 的有两对双轴起边，其余边对的图上指数至多 $4t+4$。把起边平方长归一为一。令 $h=10011/10000$。若起边与终边 $f$ 的比至少为 $r^{4t+5}/h$，则反向通向 $f$ 的路径指数为 $nt+k$ 的边，平方长至多为 $hr^{(n-4)t+k-5}$。

在含起边的单纯形中，设第三个顶点至起边两端的平方距离为 $A,B$，则它到起边直线的平方垂距恰为
$$
\frac{A+B}{2}-\frac14-\frac{(A-B)^2}{4}.
$$
该式在 $[0,1]^2$ 上对两个变量均非减。两项上界都在此区间内时直接代入，否则用两项上界代入 $(A+B)/2-1/4$。起边平方长为一，由 Hadamard 不等式，归一形状量至多为三个平方垂距上界之积。对这 34 对候选，枚举分别选到一座起边单纯形，其六条反向路径长度至多四。各上界从 $t=77$ 起非增。在该点所有有理乘积上界中最坏的也小于 $0.062374<1/16$。其余边对由 $h<r$ 已严格低于拟取的比。因此 $t\ge77$ 时有
$$
R(t)\le (10000/10011)r^{4t+5}.
$$
余下的两对边给同一个乘积。令 $H(A,B)=(A+B)/2-1/4-(A-B)^2/4$，则该乘积为
$$
P(t,h)=H(hr^{-5},hr^{-t-2})\,H(hr^{-4},hr^{-t-1})^2.
$$
另外三十二对在 $t=76$、$h=r$ 已被同一投影证书排除。对 $76\le t\le79$，$P$ 随 $t$ 严格递减、随 $h$ 严格递增。有理包围给出 $P(t_0,1)=1/16$ 的根 $76.73<t_0<76.74$，以及 $P(t_1,r)=1/16$ 的根 $78.42<t_1<78.43$。对 $t_0<t<t_1$，取唯一满足 $P(t,h(t))=1/16$ 的 $1<h(t)<r$，得 $R(t)\le r^{4t+5}/h(t)$。对 $t\ge t_1$，得到 $R(t)\le r^{4t+4}$。在 $t=77$ 的分母 $h(77)$ 大于 $1.00155$。精确上界何处首次失去取等仍介于 $393/8$ 与 $76.74$ 之间，之后的精确比也开放。

## 条件边比在胖度端点附近的概率 {#sec-ou-regge-conditional-endpoint}

沿用[第十章的四周期 Kuhn 格与偶起点三步边](ch10-regge-gravity-and-spin2.md#sec-ch10-conformal-shear)。以起点和轴掩码给边编号，掩码 $1,2,4,8$ 分别代表四个坐标轴。将锚边 $((0,2,2,2),1)$ 的平方边长归一为 $1$。保留边 $((1,0,0,0),1)$ 取比值 $r$，边 $((1,0,0,0),7)$ 取自由比值 $s$。另有 $512$ 条独立的偶起点三步边，其余比值全取 $1$。每个四单形的正定 Gram 矩阵 $G$ 都须满足 $\det G\ge Q^4/16$，其中 $Q$ 是该单形内最大的平方边比。

零曲率下，若共同平方边尺度为 $a$，实际总体积为 $v=a^2V_0$，则 $a^{3839}da=\tfrac12 v^{1919}V_0^{-1920}dv$。因此积掉任一共同的可归一总体积权后，固定保留比的形状密度与 $V_0^{-1920}$ 成正比。记可行 $s$ 的上端点为 $a_r$，以 $P_r(h)$ 表示该截面内 $s\in[a_r-h,a_r]$ 的条件概率。

每个单形恰含一条所选三步边。在端点附近，活动胖度约束所在的单形满足 $Q=s$。把该三步边的比值记为 $t$，用《OMEGA 数学》§12.3 的标量 Schur 配方可写出

$$
\det G-\frac{s^4}{16}=M_r(s)-K(s)\bigl(t-\tau_r(s)\bigr)^2,
\qquad K(s)=\frac{s(4-s)}{16}>0.
$$

对照完整的 Gram 约束，$a_r$ 是 $M_r$ 的单根且 $M'_r(a_r)<0$。在正定锥上，$\det(G)^{1/4}$ 凹而 $Q/2$ 凸。可行截面因此是凸的，在根右侧局部排空已足以排除所有更大的 $s$。逐组枚举给出 $r=1$ 时有六个这样的收缩区间，$c=999/1000$ 时只有一个。其余区间在端点仍有正宽。令 $t=\tau_r(s)+\sqrt{a_r-s}\,z$，每个收缩区间在 $z$ 中趋于正宽的有限区间，并贡献一个雅可比因子 $\sqrt{a_r-s}$。由于 $64\le V_0\le256$，所得截面密度的积分可取支配极限。再对 $s$ 积分，得到 $P_1(h)\sim C_1h^4$ 与 $P_c(h)\sim C_ch^{3/2}$，两系数严格正。有理外包围给出

$$
[25618164853321,73835181851020]\,10^{-23}\ \ni\
\frac{C_c}{C_1}=\lim_{h\downarrow0}h^{5/2}\frac{P_c(h)}{P_1(h)} .
$$

这里的归一化在两个固定保留比截面上分别进行。原始全维构型精确命中这些保留比的概率为零。给定有限宽筛选区，原始联合命中率须对筛选区积分窗质量，并用全域总质量归一。[书面推导、边编号与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3266#issuecomment-7261058225)
