# 原胞喉道的截面测量与贝里相位

[八分原胞地址](appendix-g-octant-gate-area.md)指定一个子胞。该子胞的测量权重还取决于用哪个截面对其中的射线取样。

## 继承截面与闭合弧

<a id="mirror-arc-qomega-prototile-inherited-cut"></a>

**同一枚基础量子原胞，穿喉后还能认出母层观察者吗？** `MODEL / ARGUED` 《量子几何》§30.11 用整数边和细分八分球，§30.12 用八个振幅槽形成 $\mathcal Q_\Omega$ 的密度矩阵。我们额外指定平面面积取样与四个成对子空间的测量，以此比较两种穿喉协议。§30.11.3 另定义径向重标和克莱因反射。在正八分球沿射线投到截面 $\ell(v)=v_1+v_2+v_3=1$，按该平面的均匀面积取样。母三角形的总面积归一为 $1$。[§30.11 的细分与穿喉](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/zh/ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#30113-%E5%81%9C%E6%9C%BA%E4%B8%8D%E6%98%AF%E6%AD%BB%E5%A2%99%E5%85%8B%E8%8E%B1%E5%9B%A0%E5%96%89%E9%81%93%E9%87%8D%E6%95%B4l--3-mapsto-l--0%E4%B8%8E%E5%9B%9B%E6%8B%8D%E5%8E%9F%E8%83%9E%E5%91%BC%E5%90%B8%E5%BE%AA%E7%8E%AF-sec-ch30-11-3)、[§30.12 的八槽构造](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/zh/ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#30121-%E6%A0%B8%E4%BB%A3%E6%95%B0%E7%BB%BC%E5%90%88%E4%B8%BA%E4%BD%95-l_max--364-%E5%81%9C%E6%9C%BA%E4%B8%8E-chair447--1--8%E9%94%81%E5%85%A5-8-times-8-%E6%9C%89%E7%90%86%E5%AF%86%E5%BA%A6%E7%AE%97%E7%AC%A6-mathcalq_omega-sec-ch30-12-1)。子胞的三个正向整数列组成 $V=[a,b,c]$，射影三角形的概率是

$$
m(V)=\frac{|\det V|}{\ell(a)\ell(b)\ell(c)}.
$$

把三个列向量分别除以各自的 $\ell$ 值，就得到仿射截面上的三个顶点。它们构成的三角形与母三角形同高地对原点张成四面体，所以面积比等于行列式绝对值。穿喉若以 $v=Vu$ 换到子胞坐标，则继承的截面为 $(\ell V)u=1$。对本帧指定的整列取边和，写 $x=\ell(a),y=\ell(b),z=\ell(c)$。子胞内三个角分支与中央分支的条件权重依次为

$$
\frac{yz}{(x+y)(x+z)},\quad
\frac{xz}{(x+y)(y+z)},\quad
\frac{xy}{(x+z)(y+z)},\quad
\frac{2xyz}{(x+y)(y+z)(z+x)}.
$$

三角形分割保证四项之和为 $1$。前两项之比为 $y(y+z)/(x(x+z))$，故这两项相等恰在 $x=y$。循环交换可知四等分恰在 $x=y=z$。从标准母胞开始，中央分支把三个相等的列和同时加倍。对一般正列和，中央子胞列和 $(x+y,y+z,z+x)$ 相等也要求 $x=y=z$，每个角分支则保留一个原列和，另两个与它相邻的新列和都严格大于它。因此三级的 $64$ 个地址中，恰有连续三次取中央的一胞仍给出四等分。若每次穿喉都重新规定子坐标的标准截面，四个新分支一律等权。两种规定的差异可用分支计数观测。

例如连续三次保留 $e_1$ 顶角，到达 $V=[(1,0,0),(3,1,0),(3,0,1)]$。继承截面给出 $(16/25,1/10,1/10,4/25)$，重新设置截面给出 $(1/4,1/4,1/4,1/4)$。最大事件概率差为 $39/100$，只观察是否落在第一个角分支即可达到。把四个分支各分配给八槽中的相邻一对，继承规则可由纯态整振幅 $(4,4,1,2,1,2,2,2)$ 制备，重设规则可由八个 $1$ 制备。按对子执行未读正交测量后，各非零块为秩一，纯度等于四个分支概率的平方和，依次为 $569/1250$ 与 $1/4$。一次测量完整对子标签并丢弃结果，与先后测量标签的两个二进制位且丢弃两次结果，对任意输入矩阵给出逐项相等的约化态。两种操作都保留且仅保留行列标签相同的矩阵元。此处指定的是四个成对子空间和记录分辨率，每个子空间内部任意旋转基矢都给出同一测量信道。这里的权重属于所选截面的平面面积，球面立体角、贝里输运与钟速各有独立的测量定义。

<a id="mirror-arc-qomega-central-throat-berry"></a>

**全部地址的取样频率相同，能否用一条圆弧闭路辨认原胞？** `MODEL / ARGUED` 在[基础原胞的截面读数](#mirror-arc-qomega-prototile-inherited-cut)中，连续选择中央子三角形。以三列依次为 $a+b,b+c,c+a$ 排列，母坐标与子坐标间的矩阵为 $C=I+P$，其中 $P$ 是循环置换 $e_1\mapsto e_2\mapsto e_3\mapsto e_1$。连续 $n$ 次后，截面协向量满足 $\ell C^n=2^n\ell$。对任何有限后缀子三角形 $W$，行列式面积公式给出 $m(C^nW)/m(C^n)=m(W)$，所以整张后缀地址表都能重放。这里每个地址的条件概率与新母胞的同地址相等，各不同地址的权重仍可不同。

同一操作对圆球度规的作用可由整数算出。记 $J$ 为三阶全一矩阵。因 $C$ 与转置可交换且 $C^\top C=I+J$、$J^2=3J$，

$$
(C^n)^\top C^n=I+hJ,\qquad h=(4^n-1)/3.
$$

任意两个不同顶角射线的两子保真度因而是 $h^2/(1+h)^2$。标准母胞此数为 $0$，连续三次中央分支的三个顶点为 $(2,3,3),(3,2,3),(3,3,2)$，此数为 $441/484$。这一次两子丈量就分开了两个地址分布完全相同的模型。

令 $a_n$ 是第 $n$ 个中央三角形的第一顶点。沿边 $p\to r$ 取整四元数 $E_{pr}=(p\cdot p+p\cdot r,\ p\times r)$，从右至左累乘三条有向边得到 $Q_n=E_{ca}(E_{bc}E_{ab})$。

::: {.theorem #thm-ou-octant-central-integer-hamilton title="所有中央子胞的整数边界乘积" lean="D5/S3/Geometry/UnitQuaternions/CentralOctantHamiltonLaw.integerBoundary_eq"}
对每个自然数 $n$，令 $h=(4^n-1)/3$，则

$$
Q_n=2(1+h)\big((1+h)(1+4h),\,2^n a_n\big).
$$
:::

::: proof
中央细分的格拉姆矩阵给出每个顶点的模方 $1+h$ 和每对不同顶点的内积 $h$。有向行列式为 $2^n$。将这三个不变量代入三条边的哈密顿乘积，向量部沿第一顶点，得到所示公因子。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-octant-central-hamilton-phase-square title="中央边界的相位平方读数" lean="D5/S3/Geometry/UnitQuaternions/CentralOctantHamiltonLaw.phaseSq_integerBoundary"}
对每个自然数 $n$，$Q_n$ 的实部为正，且

$$
\frac{\|\operatorname{Im}Q_n\|^2}{(\operatorname{Re}Q_n)^2}=\frac{4^n}{(1+h)(1+4h)^2}.
$$
:::

::: proof
消去公因子 $2(1+h)$ 后，虚部模方为 $4^n(1+h)$，实部为 $(1+h)(1+4h)>0$。相除即得。完整证明由 Lean 内核检查。
:::

在标准母胞，平方比为 $1$。连续三次选择中央子胞给出 $Q_3=88(935,8,12,12)$，平方比为 $32/79475$。若把三个方向实现为布洛赫球上的态，让两臂分别沿最短大圆弧直达及绕行并作潘查拉特南平行输运，则按自旋 $1/2$ 约定 $\gamma=-\Omega/2$，此比为 $\tan^2\gamma$。反向绕行改变相位的符号。继承母截面可重放整张地址表，继承母度规可测量顶角射线间的夹角。在哈密顿干涉仪中，若要从条纹提取几何相位，两臂相对的动力学相位和仪器相位须抵消，或经独立标定后扣除。

<a id="mirror-arc-qomega-zero-phase-density"></a>

**把配对黎曼零点作为观察轴的方位，哪一种读数保留素数幂信号？** `MODEL / ARGUED` 沿用[有理弧的二槽切割](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-arc-purity-clock)。由经典 RH [@thm-ou-ch03-imported-rh] 的[冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，配对非平凡零点可写为 $\rho=1/2\pm i\gamma$。固定 $x>1$，在 $0<\gamma\le Y$ 的 $N=N(Y)>0$ 个正纵标中按重数均匀抽取，再等概率选正负号。令 $\phi=\pm\gamma\log x$。于是 $x^{\rho-1/2}=e^{i\phi}$ 的模恰为一。第二切面的布洛赫轴取为 $(R\cos\phi,R\sin\phi,c)$，仍从坐标纯态出发。记 $M_k=N^{-1}\sum_\gamma\cos(k\gamma\log x)$。丢弃测量读数与相位标签后，二槽平均态的布洛赫向量为 $(cRM_1,0,c^2)$。于是

$$
\langle X\rangle=cRM_1,\qquad \mathcal P=\tfrac12(1+c^4+c^2R^2M_1^2).
$$

同一束零点可以产生带符号的横向读数，也可产生对符号不敏感的纯度读数。固定底数兰道公式给 $NM_k/Y\to-\Lambda(x^k)/(2\pi x^{k/2})$，而 $N/Y\to\infty$。故当 $cR\ne0$ 时，$(N/Y)\langle X\rangle$ 在素数幂处留下有符号项；对纯度，须把超出基线 $(1+c^4)/2$ 的部分乘 $(N/Y)^2$，极限才是 $c^2 R^2\Lambda(x)^2/(8\pi^2 x)$。两端均有 $cR=0$。当 $\kappa=1$（$\nu=0$）时，两轴重合，输出保持坐标纯态，纯度为 $1$。当 $\kappa=1/2$（$\nu=1$）时，输出为 $I_2/2$，纯度为 $1/2$。两端的横向读数均为零。这里 RH 保证单位相位，兰道公式给出固定底数的均值，观测轴和相位抽样则是实验的输入。[观测协议与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394170778)

<a id="mirror-arc-qomega-common-zero-phase"></a>

**三个局部观察者读到完全相同的密度矩阵，八槽原胞还保存什么？** `MODEL / ARGUED / CERT` 按地址三位 $b_1,b_2,b_3$ 将八槽写成三个标号二槽因子的张量积。各因子都用[配对零点的方位切割](#mirror-arc-qomega-zero-phase-density)，每次给定相位后制备乘积态。比较三者各自独立抽取相位与三者共用一次抽取。两协议的每个单因子约化态都相同。令 $A=1+c^4$、$B=c^2R^2$，两个相位条件态的迹内积为 $(A+B\cos(\phi-\phi'))/2$。于是独立抽取的八槽纯度为 $(A+B M_1^2)^3/8$；共同抽取的纯度为 $\mathbb E[(A+B\cos(\phi-\phi'))^3]/8$，期望中的 $\phi,\phi'$ 是两个独立样本。由正负配对，$\mathbb E\cos(k(\phi-\phi'))=M_k^2$。固定 $x>1$ 扩大零点窗口，由兰道公式 $M_1,M_2,M_3\to0$。展开三次式，共同抽取比独立抽取多留纯度 $3AB^2/16$。例如 $\nu=1/2$ 给出精确差 $2744928/244140625$。

在有限窗口，只要 $B>0$ 且 $|M_1|<1$，只测其中两个二槽因子即可辨别。用泡利矩阵构造双因子读数 $(X\otimes X+Y\otimes Y)\otimes I_2$，在 $b_1,b_2$ 上读数并对 $b_3$ 施以单位操作。因三个因子可交换，选另两位给出相同的期望。共同抽取与独立抽取的期望之差为 $B(1-M_1^2)$。固定 $\nu=1/2$，对前十万个正纵标及其负伴侣取样，用 $128$ 位球算术、每个输入纵标半径 $3\cdot10^{-9}$，底数 $x=2,6,13$ 的八槽纯度差分别落入 $(0.01126638,0.01126639)$、$(0.01124322,0.01124323)$、$(0.01125650,0.01125652)$。共同抽取的末态是乘积态的经典混合。这个算例给出相同局部读数怎样与不同的全局相位记录共存。[参数、输入表与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394170778)

<a id="mirror-arc-qomega-three-corner-fixed-metric"></a>

**三次沿同一顶角穿喉，一把固定标尺还能认出原先的正交吗？** `MODEL / ARGUED` 在[八分球的整数边和细分](#mirror-arc-qomega-prototile-inherited-cut)中，连续 $n$ 次保留顶角 $e_i$。从子胞坐标到母胞坐标的矩阵为 $U_i=I+n e_i u_i^\top$，其中 $\mathbf1=(1,1,1)^\top$，$u_i=\mathbf1-e_i$。给三个分支同一正定对称标尺 $G$，用 $\kappa_G(x,y)=(x^\top G y)^2/[(x^\top Gx)(y^\top Gy)]$ 测量两条有向代表所定射线的重叠。对第 $i$ 个分支选探针 $x_i=e_i,\ y_i=G^{-1}u_i$。它们是可带负坐标的标架方向，在初始标尺下两两配成正交。三组探针的最坏读数有精确下界

$$
\min_{G\succ0}\ \max_{i=1,2,3}\ \kappa_G(U_ix_i,U_i y_i)
=\frac{16n^2}{9+16n^2}.
$$

记 $a_i=e_i^\top G e_i$，$b_i=u_i^\top G^{-1}u_i$。每组探针满足 $U_i x_i=x_i$、$U_i y_i=y_i+n b_i x_i$，重叠读数便是 $n^2a_ib_i/(1+n^2a_ib_i)$。为比较三个分支，取 $G$ 度规下绕直线 $\mathbf1$ 的半转 $H=2\mathbf1\mathbf1^\top G/(\mathbf1^\top G\mathbf1)-I$。它固定 $\mathbf1$，迹为 $-1$，且保持 $G$ 范数。于是 $\sum_i u_i^\top H e_i=\mathbf1^\top H\mathbf1-\operatorname{Tr}H=4$。柯西不等式给出 $u_i^\top He_i\le\sqrt{a_i b_i}$，故至少一组满足 $a_i b_i\ge16/9$。取对角元为 $1$、非对角元为 $1/4$ 的有理矩阵 $G$，三组均有 $a_i b_i=16/9$，上式取等。

在64个三级地址中，只需检查三个一直保留同一顶角的地址。取上述最优标尺，第一组探针可写成 $e_1$ 与 $(-1,2,2)$。对后者施以 $U_1$ 得 $(11,2,2)$，同一标尺的重叠从 $0$ 变为 $16/17$。若要在母坐标精确重读原角，将标尺随分支改为 $U_i^{-\top}GU_i^{-1}$ 即可。这项差异比较坐标变换前后的标架读数；将它换算成固有时或引力还需要钟的动力学。

<a id="mirror-arc-qomega-corner-fibonacci-height"></a>

**有理切面能把正交方向读得多么相近？** `MODEL / ARGUED` 取[三级角胞的固定标尺](#mirror-arc-qomega-three-corner-fixed-metric)，其对角元为 $1$，非对角元为 $1/4$。在第一个角分支的有理标架平面上，$e=(1,0,0)$ 与 $f=(-1,2,2)/3$ 在此度规下正交且均为单位向量。该分支连续三拍的变换 $U$ 留住 $e$，把 $f$ 送到 $4e+f$。取互素整数 $p,q$ 拨动切面，用正交射线 $x=qe+pf,\ y=-pe+qf$ 作探针。其算术高度记为 $H=p^2+q^2$。在固定标尺下重读变换后的两条射线，记重叠为 $\kappa$。令 $A=q^2+4pq-p^2$、$d=p^2+pq-q^2$，则

$$
\kappa=\frac{16A^2}{H^2+16A^2},\qquad
5H^2-A^2=4d^2,\qquad
\frac{80}{81}-\kappa=\frac{64d^2}{81(81H^2-64d^2)} .
$$

第一式来自像向量在 $(e,f)$ 基中的坐标 $(q+4p,p)$ 与 $(4q-p,q)$，它们的内积为 $4A$，行列式为 $H$。第二式直接展开，代回即得末式。

这一标架平面内，有理探针的重叠上确界为 $80/81$。任何有限整数地址都满足 $d\ne0$，因为 $q\ne0$ 时 $d=0$ 要求 $p/q$ 是 $t^2+t-1=0$ 的根。因此高度至多 $H_0$ 的探针与上确界至少相差 $64/[81(81H_0^2-64)]$。令 $(p,q)$ 从 $(0,1)$ 出发，重复更新为 $(q,p+q)$，则 $d$ 每步变号，绝对值恒为 $1$。在这一列斐波那契高度 $H_0=1,2,5,13,\dots$ 上界差恰好取等。前三次最佳读数依次为 $16/17,\ 64/65,\ 1936/1961$。因而每个给定高度的读数都能用整数比较，沿该序列还能给出逼近极值的精确误差。

若以随分支输运的标尺 $G_{\rm tr}=U^{-\top}GU^{-1}$ 重读同一对像射线，则 $(Ux)^\top G_{\rm tr}(Uy)=x^\top Gy=0$，且两条像向量在新标尺下的模方分别等于原模方。因此每个容许探针对在此校准下的重叠都为零。

<a id="mirror-arc-qomega-corner-height-staircase"></a>

**观察者每多用一个整数地址，就能提高分辨率吗？**

::: {.theorem #thm-ou-octant-corner-height-every-budget title="三级角胞的有限高度最大平方重叠" lean="D5/S3/Geometry/UnitQuaternions/OctantThirdCornerOverlap.every_budget"}
在指定的三级角胞有理标架平面中，剪切把正交探针 $(q,p),(-p,q)$ 送到 $(q+4p,p),(4q-p,q)$。对带符号的整数地址 $(p,q)$，记 $H=p^2+q^2$，$A=q^2+4pq-p^2$，$N=16A^2$，$D=H^2+N$。令 $F_0=0,F_1=1$ 为斐波那契数列的初值，并令 $h_n=F_n^2+F_{n+1}^2$。对每个正整数预算 $B$，存在 $n$ 使 $0<h_n\le B<h_{n+1}$。所有满足 $0<H\le B$ 的整数地址均有 $D>0$，其平方归一重叠 $N/D$ 的最大值为
$$
\frac{80h_n^2-64}{81h_n^2-64}.
$$
地址 $(F_n,F_{n+1})$ 的两个坐标互素，且在该处 $N=80h_n^2-64$、$D=81h_n^2-64$。 可参见[有理标架的构造](#mirror-arc-qomega-corner-fibonacci-height)。
:::

::: proof
写 $d=p^2+pq-q^2$，则 $N=80H^2-64d^2$。最大化 $\kappa$ 等价于最大化 $H/|d|$。模 $5$ 有 $4d\equiv(2p+q)^2$，故 $d$ 只取余数 $0,1,4$。有限非零地址的 $d$ 已知非零，故 $|d|=1$ 或 $|d|\ge4$。要列出 $|d|=1$ 的所有高度，可对坐标同时反号或作四分之一转 $(p,q)\mapsto(-q,p)$，这两种操作均保持 $H$ 与 $|d|$。取代表 $p\ge0,\ q>0$。当 $p=0$ 时只有 $q=1$。当 $p>0$ 时必有 $p\le q$，否则 $d>1$；用 $(p,q)\mapsto(q-p,p)$ 便保持 $|d|=1$ 并严格缩小坐标和，最终回到 $(0,1)$。由此求尽了等于 $1$ 的情形。

相邻两级高度 $h,h'$ 满足 $h'<3h$，因为 $3(p^2+q^2)-[q^2+(p+q)^2]=p^2+(p-q)^2>0$。在 $h\le B<h'$ 之间，任何 $|d|\ge4$ 的地址都只有 $H/|d|\le B/4<h$，而高度 $h$ 的地址恰得 $h$。 完整证明由 Lean 内核检查。
:::

例如高度预算从 $5$ 增到 $12$，最佳读数一直是 $1936/1961$；到 $13$ 才升至 $13456/13625$。 最佳读数在预算为 $1$ 时首次定义，等于 $16/17$，此后恰在预算达到 $2,5,13,34,89,\dots$ 时升高。这里的预算计量整数探针的坐标大小；把预算与钟表读数相联系，需要另行指定计时协议。

<a id="mirror-arc-qomega-corner-prime-gates"></a>

**哪些素数能读出角胞探针偏离最佳地址？** `MODEL / ARGUED` 在[三级角胞的有理标架](#mirror-arc-qomega-corner-fibonacci-height)中，取互素探针坐标 $p,q$，缺额为 $d=p^2+pq-q^2$。给定 $m\ge1$，读出事件 $m\mid d$。满足此事件时 $q$ 与 $m$ 互素，否则两者的公共素因子也整除 $p$。故事件等价于斜率 $r=pq^{-1}\pmod m$ 满足 $r^2+r-1=0\pmod m$；反之，每个根均由 $(p,q)=(r,1)$ 实现。以 $a(m)$ 记允许的斜率余类数，约定 $a(1)=1$。例如 $(3,1)$ 与 $(14,1)$ 给出同一个模 $11$ 的根，整数缺额分别为 $11$ 与 $209$。若允许非互素坐标，$(2,2)$ 的缺额是 $4$，而 $a(4)=0$。

对素数 $\ell\ne2,5$，恒等式 $4(r^2+r-1)=(2r+1)^2-5$ 与二次互反律给出两种情形。$\ell\equiv1,4\pmod5$ 时有两个单根，各根在每个更高素数幂上唯一提升，因为导数 $2r+1$ 可逆；$\ell\equiv2,3\pmod5$ 时无根。模 $2$ 直接代入也无根。模 $5$ 只有 $r=2$，而 $r=2+5k$ 给出 $r^2+r-1\equiv5\pmod{25}$，所以模 $25$ 已无根。中国剩余定理给出互素模数上的乘法性。若 $m$ 由 $k$ 个不同的模 $5$ 余 $1$ 或 $4$ 的素数的正幂组成，并可另乘一个 $5$，则 $a(m)=2^k$；其他模数均有 $a(m)=0$。对任意 $m,n$ 都有

$$
a(mn)\le a(m)a(n).
$$

当两侧因子 $a(m),a(n)$ 都非零时，每共用一颗分裂素数，两个独立选择的根必须对齐，乘积右侧便多算一倍。若两模数均含 $5$，联合读数直接为零。

取模 $5$ 的实二次特征 $\chi_5$。写 $x=\ell^{-s}$，分裂、惰性与分歧素数的局部级数依次为 $(1+x)/(1-x),\,1,\,1+x$。于是绝对收敛区 $\Re s>1$ 上有

$$
D(s)=\sum_{m\ge1}\frac{a(m)}{m^s}=\frac{\zeta(s)L(s,\chi_5)}{\zeta(2s)} .
$$

这个有非负系数的谱函数来自具体的整除观察。它计数斜率余类；同一余类中的各个有限地址仍可具有不同的整数高度和重叠读数。

<a id="mirror-arc-qomega-corner-finite-heat-signs"></a>

**在有限尺度上能直接看到整除读数穿过线性项吗？** `CERT` 对[角胞斜率的整除计数](#mirror-arc-qomega-corner-prime-gates) $a(m)$，取 $E(X)=\sum_{m\ge1}a(m)\exp(-m/X)-cX$，其中 $c=L(1,\chi_5)/\zeta(2)$。用狄利克雷级数的模 $5$ 分组及双伽马函数 $\psi(z)=\Gamma'(z)/\Gamma(z)$，可写 $L(1,\chi_5)=-\sum_{j=1}^4\chi_5(j)\psi(j/5)/5$；分组的常数项因特征和为零而抵消。区间计算给出 $0.26165726009230781751<c<0.26165726009230781752$。

| 平滑尺度 $X$ | 残差 $E(X)$ 的包围区间 |
| ---: | ---: |
| $15\,000$ | $(0.00062105,\,0.00062106)$ |
| $20\,000$ | $(-0.00007029,\,-0.00007027)$ |
| $30\,000$ | $(0.00048974,\,0.00048975)$ |
| $50\,000$ | $(-0.00034323,\,-0.00034321)$ |

在各尺度取 $N=70X$，用素数幂的根数生成从 $1$ 到 $N$ 的整数系数，并以 $128$ 位区间算术累加。每个模 $m$ 至多有 $m$ 个斜率余类。写 $r=e^{-1/X}$，截断后遗漏的正尾至多为 $r^{N+1}[(N+1)-Nr]/(1-r)^2$。同一估计也给出级数在正实轴的每个紧区间上一致收敛，故残差连续。表中相邻的三个开区间各至少含一个 $E(X)=0$ 的尺度。[有限区间与完整复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396172715)

<a id="mirror-arc-qomega-corner-three-local-zeros"></a>

**把平滑尺度细分到一个单位，还能确认线性交叉点吗？** `CERT` 对[四个有限尺度的角胞读数](#mirror-arc-qomega-corner-finite-heat-signs)，在下列三个开区间中各有唯一的残差零点。表中的导数包围整个区间。

| 尺度区间 | 左端残差符号 | 右端残差符号 | $E'(X)$ 的包围区间 |
| --- | --- | --- | --- |
| $(19234,19235)$ | $+$ | $-$ | $(-1.17,-0.83)\times10^{-7}$ |
| $(24548,24549)$ | $-$ | $+$ | $(0.70,0.90)\times10^{-7}$ |
| $(43369,43370)$ | $+$ | $-$ | $(-0.87,-0.73)\times10^{-7}$ |

令 $M_j(X)=\sum_{m\ge1}m^j a(m)e^{-m/X}$。紧区间上指数尾控制逐项求导，从而 $E'=M_1/X^2-c$，$E''=M_2/X^4-2M_1/X^3$。各阶矩随 $X$ 增加。对单位区间 $[\ell,u]$，二阶导数介于 $M_2(\ell)/u^4-2M_1(u)/\ell^3$ 与 $M_2(u)/\ell^4-2M_1(\ell)/u^3$ 之间。用此界从左端一阶导数外推一个单位，即得表中各整段的严格符号。端点异号保证零点存在，严格单调保证局部唯一。[端点区间、矩的尾界与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396224721)

<a id="mirror-arc-qomega-corner-landau-zero-poles"></a>

**对角胞的素数读数作平滑后，误差能始终留在直线的一侧吗？** `MODEL / ARGUED` 对[角胞整除门](#mirror-arc-qomega-corner-prime-gates)的非负斜率计数 $a(m)$，取指数权读数 $S(X)=\sum_{m\ge1}a(m)e^{-m/X}$，$X>0$。其狄利克雷级数为 $D(s)=\zeta(s)L(s,\chi_5)/\zeta(2s)$。在 $s=1$ 的留数是 $c=L(1,\chi_5)/\zeta(2)>0$。正号也可从模 $5$ 的特征级数看出。每一组 $1/(5k+1)-1/(5k+2)-1/(5k+3)+1/(5k+4)$ 都为正。

使用本书的冻结定理 [@thm-ou-ch03-imported-rh]。经典 RH 给出每个非平凡 $\zeta$ 零点 $\rho$ 的实部为 $1/2$。故分母在 $s=\rho/2$ 消失，分子中的 $\zeta(s)$ 在这条实部为 $1/4$ 的线上非零。对分子中的 $L(s,\chi_5)$，还须用同一条书中定理所引的狄利克雷零点结论。由此 $D$ 在每个 $\rho/2$ 有与 $\rho$ 重数相同的极点。在正实轴上 $\zeta(2s)$ 没有零点；其实极点 $2s=1$ 对商只给出可去延拓。

令 $E(X)=S(X)-cX$。在 $\Re s>1$ 上有

$$
\int_1^\infty E(X)X^{-s-1}\,dX
=\Gamma(s)D(s)-\frac{c}{s-1}-\int_0^1 S(X)X^{-s-1}\,dX.
$$

末项因 $S(X)$ 在零点附近指数衰减而是整函数。右侧在 $s=1$ 的主部相消；沿实轴 $s\ge1/4$ 解析，在非实点 $\rho/2$ 保留极点。取任意实数 $\beta<1/4$ 和 $C>0$。若 $E(X)+CX^\beta$ 最终非负，其从 $1$ 到无穷的梅林变换只在上式增加 $C/(s-\beta)$。非实极点迫使收敛横坐标至少为 $1/4$；兰道单侧非负性定理要求实收敛横坐标本身是奇点，与上述实轴解析性矛盾。对 $CX^\beta-E(X)$ 同理。因此在任意大的 $X$ 处都能分别出现 $E(X)>CX^\beta$ 和 $E(X)<-CX^\beta$。这里的线性项 $cX$ 与残差都对应同一个指定的平滑读数。

<a id="mirror-arc-qomega-corner-heat-pole-residue"></a>

**第一对零点能为实际的双向波动给出多大的下界？** `MODEL / ARGUED` 用[角胞热读数的残差](#mirror-arc-qomega-corner-landau-zero-poles) $E(X)=S(X)-cX$，记首个正纵标的非平凡 $\zeta$ 零点为 $\rho_1$，$s_1=\rho_1/2=\sigma+i\omega$，$\sigma=1/4$。在 $s_1$ 的梅林留数为

$$
R=\frac{\Gamma(s_1)\zeta(s_1)L(s_1,\chi_5)}{2\zeta'(\rho_1)} .
$$

分母的 $2$ 来自 $\zeta(2s)$ 的求导。用 $160$ 位球区间算术包围首零点，并在该区间计算 $\zeta'$，导数实部落在 $(0.7832,0.7834)$ 内。用四个赫尔维茨 $\zeta$ 值计算 $L(s_1,\chi_5)=5^{-s_1}\sum_{j=1}^4\chi_5(j)\zeta(s_1,j/5)$，得到 $1.58461199198\times10^{-5}<|R|<1.58461199200\times10^{-5}$。[完整区间与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396126747)

取 $A>0$。若 $E(X)\le AX^\sigma$ 最终成立，函数 $AX^\sigma-E(X)$ 的梅林变换 $F$ 在每个实部大于 $\sigma$ 的点收敛。事实上，令 $H_E(s)=\Gamma(s)D(s)-c/(s-1)-\int_0^1 S(X)X^{-s-1}\,dX$。[角胞计数的梅林变换](#mirror-arc-qomega-corner-landau-zero-poles)给出 $E$ 在 $[1,\infty)$ 上的变换延拓。减去主项消去了 $s=1$ 的极点，故 $H_E$ 在每个实点 $s>\sigma$ 解析，$F(s)=A/(s-\sigma)-H_E(s)$ 亦然。被积函数最终非负，兰道定理遂排除该区间内的收敛横坐标。取实数 $t\downarrow0$，有 $tF(\sigma+t)\to A$，$tF(\sigma+t+i\omega)\to-R$。截去固定的有限初段只改变 $O(t)$；其余积分非负，乘以 $X^{-i\omega}$ 后模长最多等于实轴积分。由此 $A\ge |R|$。对相反符号同理，得到

$$
\limsup_{X\to\infty}\frac{E(X)}{X^{1/4}}\ge |R|,\qquad
\liminf_{X\to\infty}\frac{E(X)}{X^{1/4}}\le -|R|.
$$

这个下界只提取一个极点的信息，其余零点仍可影响每一次实际读数及首次越界的尺度。

<a id="mirror-arc-qomega-native-cut-prime-label"></a>

**同一对八段闭路，一颗素数怎样读出一次与两次直角？** `MODEL / ARGUED` 冻结定理 [@thm-ou-eight-loop-native-word] 给出两块 $A,B$：带符号基点、边数和旋子输运相同，循环直角数分别为 $1,2$。在观察者侧加一对互素整数寄存器 $v=(p,q)$。每遇一个直角便执行 $J(p,q)=(-q,p)$，包括首末接缝。这是独立记录协议，寄存器不反馈到原生旋子。于是 $A$ 写入 $Jv$，$B$ 写入 $J^2v=-v$。两者保存同一整数高度 $p^2+q^2$。对[角胞缺额](#mirror-arc-qomega-corner-prime-gates) $d(p,q)=p^2+pq-q^2$，直接展开得 $d(Jv)=-d(v)$。只读“$m\mid d$”的观察者，对每个模数都会给两条路线相同答案。

有序斜率读数更细。设 $m>1$ 通过整除门，$r=pq^{-1}\pmod m$，则 $r(r+1)=1\pmod m$。$B$ 的斜率仍为 $r$，$A$ 的斜率变成 $-r^{-1}=-1-r$。两者重合恰在 $2r+1=0\pmod m$。由 $(2r+1)^2\equiv5\pmod m$ 得 $m\mid5$，而模 $5$ 的唯一根 $2$ 的确固定。故通过整除门的模数中，除 $1,5$ 外每个模数都能用有序斜率区分两块。最小见证是 $m=11$ 与 $v=(3,1)$，此时 $A$ 给出 $7$，$B$ 给出 $3$。若使用者再把共轭根 $\{3,7\}$ 合为一个标签，差异也随之消失。要从这一差异读出固有时，仍需另给寄存器与钟的耦合律。

混合模数还能指出是哪一个素因子丢失了标签。对任意通过的 $m$，由 $(2r+1)^2\equiv 5\pmod m$ 和 $25\nmid m$ 得 $\gcd(2r+1,m)=\gcd(5,m)$。在 $m=55$ 取入射斜率 $r=47$，两条路线分别给出 $7,47$。它们模 $5$ 都是 $2$，模 $11$ 则分别为 $7,3$。

<a id="mirror-arc-qomega-native-root-memory"></a>

**同一仪器只删去入射斜率，路径还能被认出吗？** `MODEL / ARGUED` 对[一次与两次直角的原生闭路](#mirror-arc-qomega-native-cut-prime-label)，令两路线先验各为 $1/2$。固定 $X>0$，以概率 $e^{-m/X}/S(X)$ 制备每一个合法的 $(m,r)$，即每个模数按它的每一个根各占一份，其中 $S(X)=\sum_m a(m)e^{-m/X}$。观察者读出模数与末端斜率。若初始斜率也存入记忆，除 $m=1,5$ 外均可逐次正确辨认；这两个例外各有唯一根，只能以概率 $1/2$ 猜中。因此最小误判率为

$$
P_{\rm ref}(X)=\frac{e^{-1/X}+e^{-5/X}}{2S(X)}.
$$

若删去初始斜率，则对每个模数，路线 $B$ 保留该模数上的均匀根分布，路线 $A$ 在同一根集上执行置换 $r\mapsto-1-r$。末端分布逐项相等，此时最小误判率恒为 $1/2$。两次推导使用相同的制备和旋子输运。

以线性主项 $cX$ 校准分母，记相应误判率预测为 $P_{\rm lin}$。取 $E(X)=S(X)-cX$，便有

$$
P_{\rm ref}-P_{\rm lin}=-\frac{(e^{-1/X}+e^{-5/X})E(X)}{2cXS(X)}.
$$

因此[三个已包围的角胞交点](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7396224721)也给出真实误判率与线性预测的交点，每次穿越的方向反过来。

<a id="mirror-arc-qomega-native-cut-order-bracket"></a>

**一块走一次直角，另一块走两次；交换两块的先后，还有什么能读出来？** `MODEL / ARGUED` 在[原生闭路的直角寄存器](#mirror-arc-qomega-native-cut-prime-label)中比较按时间排列的 $AB$ 和 $BA$。由 [@thm-ou-eight-loop-native-word]，两词同基点，均有 $16$ 条边、$3$ 个循环直角和带符号输运 $H^2$，其中 $H$ 是单块的原生旋子。现在给两次实验相同的观察操作：在两块接缝处，对已记录的整数坐标执行 $n$ 次 $F(p,q)=(q,p+q)$，每个块的直角仍按原约定含其入缝转角。这是对坐标的读写。$A$ 写 $J$，$B$ 写 $J^2=-I$，其中 $J(p,q)=(-q,p)$。因此两词分别输出 $-x,-y$，$x=F^nJv$，$y=JF^nv$。

记 $h=p^2+q^2$、$d=p^2+pq-q^2$，用 $f_0=0,f_1=1,f_{k+2}=f_{k+1}+f_k$ 表示斐波那契数。对每个 $n\ge0$，有

$$
x\cdot y=(-1)^n h,\qquad \det[x,y]=f_{2n}d,\qquad
x-y=f_n(2p+q,p-2q).
$$

把 $F^n$ 写为第一行 $(f_{n+1}-f_n,f_n)$、第二行 $(f_n,f_{n+1})$ 即可逐项核对：矩阵行列式为 $(-1)^n$，而 $f_n(2f_{n+1}-f_n)=f_{2n}$。共同负号对内积、行列式及射影读数均无影响。坐标标架中的平方重叠度因而是

$$
\kappa(x,y)=\frac{h^2}{h^2+f_{2n}^2 d^2}.
$$

例如从 $(3,1)$ 开始，只在接缝更新一次，$x=(3,2)$，$y=(-4,1)$。行列式为 $11$，有理射线不同，平方重叠为 $100/221$；模 $11$ 后两条射线却重合。相同的边数、原生带符号输运、总直角数和模素数射线，可与精确坐标中的顺序差异并存。

更一般地，取互素输入与任意素数 $\ell$。因 $F,J$ 幺模，两条输出向量模 $\ell$ 均非零。故两条模 $\ell$ 射线重合恰在 $\ell\mid f_{2n}d$。带符号坐标模 $\ell$ 逐项相等，当且仅当 $\ell\mid f_n\gcd(5,d)$。为看清这一点，$x-y$ 中的两个线性因子 $2p+q,p-2q$ 的公因子必同时整除 $5p,5q$，从而只可能为 $1$ 或 $5$。二者都被 $5$ 整除恰在 $p\equiv2q\pmod5$，也恰在 $5\mid d$，因为 $(2p+q)^2=4d+5q^2$。

- <a id="mirror-arc-qomega-six-block-records"></a> [六个原生闭路拼成的 $64$ 条路线，末端能读出几种？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-block-records) · [六区块寄存器的读数](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-block-records) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-six-native-reading-cost"></a> [只在五个接缝更新，怎样从一个末端读出六块的先后？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-native-reading-cost) · <a id="mirror-arc-qomega-six-finite-resolution"></a> [有限位宽的读数还能分开同样的路径吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-finite-resolution) · <a id="mirror-arc-qomega-six-prime-preparation-cost"></a> [同一条路线换一个初始方向，要多付多少辨认代价？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-preparation-cost) · <a id="mirror-arc-qomega-six-octant-cut"></a> [把六拍切成前后三拍，仪器留下哪几个比特？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-octant-cut) · <a id="mirror-arc-qomega-six-prime-smoothing-crossings"></a> [按素数幂抽读时，线性归一化会朝哪个方向偏？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-smoothing-crossings)</details>

- <a id="mirror-arc-qomega-bilateral-hopf-cuts"></a> [同一原胞，固定左卦与固定右卦各能看见多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts) · [副本数与方向信息](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-bilateral-ray-readout"></a> [探头若也服从对径认同，会丢失哪些地址？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-ray-readout) · <a id="mirror-arc-qomega-bilateral-single-qubit"></a> [只交给观察者一份量子比特，他能猜中哪一卦？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-single-qubit) · <a id="mirror-arc-qomega-octant-second-copy"></a> [哪一份量子态开始显出左右切片的差别？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-second-copy) · <a id="mirror-arc-qomega-route-copy-count"></a> [同到 $e_2$ 的一段弧和两段弧，几份量子态能辨出所走的路？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count) · <a id="mirror-arc-qomega-many-copy-arc-error"></a> [第六份态显出差异以后，增加份数能把误判率压到多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-many-copy-arc-error) · <a id="mirror-arc-qomega-hidden-tangent-onset"></a> [观察者只知道切向的分布，几份态还能看出两条弧的差异？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-tangent-onset)</details>

<a id="mirror-arc-qomega-balanced-six-copies"></a>

**把八卦标架补成整个四面体旋转群，原生双弧还能辨认吗？** `MODEL / ARGUED` 八枚卦限旋子在正四面体旋转群中占两个四元素陪集，另一个陪集包含恒等和三个对角半转。第一次等概率取门，陪集只落在前两组；连取两次，有一半概率回到恒等陪集。把一次和两次的抽取概率设为 $1/3,2/3$，最终十二个标架就严格等概率。若门数 $K\ge1$ 预先独立抽取，陪集均衡要求 $\mathbb E[(-1/2)^K]=0$。由 $k\ge5/3+(4/3)(-1/2)^k$（只有 $k=1,2$ 取等），得到最小平均门数恰为 $5/3$。一次、两次作用后的坐标积平均另有[冻结计算](lean:D5/S3/Geometry/UnitQuaternions/HurwitzAxisCovariance.coordinate_moments)。

让 $t$ 份相同制备共享最终标架。初始切向 $ce_2+se_3$（$c^2+s^2=1$）经直接弧与绕极弧分别变成 $(-c,0,s)$ 和 $(-s,0,-c)$。对角符号平均和一个零坐标使只有全偶次单项式存留。再对坐标循环平均，次数不超过五的各阶矩在交换 $c^2,s^2$ 后相同。因此五份以内的任意联合测量都只达到随机猜测。六阶首次能读出 $W=c^2s^2(c^2-s^2)$：沿一轴读四份、另一轴读两份，乘积期望相差 $\pm W/3$。若 $W=0$，两组方向本就在同一四面体轨道，任意份数都等读。若 $W\ne0$，六份正好足够。

六份的最优辨路率为 $1/2+\sqrt{15}|W|/16$。在六次张量积展开中，所有变化的矩都正比于 $W$。代入 $(3/5,4/5)$，在七维对称空间把密度矩阵之差除以 $W$，其特征多项式为 $x(x^2-5/192)^3$，于是由迹范数得到上式。能达到的最大值是 $1/2+\sqrt5/96$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397635848)

- <a id="mirror-arc-qomega-route-li-deficit"></a> [在两条原生弧上，可以把黎曼零点的正性具体读成什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-li-deficit) · [从费耶尔谱测量路径亏量](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-li-deficit) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-route-fejer-estimator"></a> [按原来的持续零点条目分布抽样，能否用有界的原生读数估计同一个李系数？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-fejer-estimator)</details>

<a id="mirror-arc-qomega-walsh-centroid-entropy"></a>

**完全去相干后，观察者还能找回哪一个子胞？** `MODEL / ARGUED` 取三层整数边和细分，每个子三角的顶点和记为 $v=a+b+c$。为把它与八个符号槽相连，这里选定一种沃尔什编码：符号 $\epsilon\in\{\pm1\}^3$ 所在槽的振幅正比于 $\epsilon\cdot v$。完全去相干后，每槽概率为 $p_\epsilon=(\epsilon\cdot v)^2/(8\|v\|^2)$。求四次矩得到线性熵 $S=1-\sum_\epsilon p_\epsilon^2=5/8+\sum_i v_i^4/(4\|v\|^4)$。边界轴达到 $7/8$，中央方向 $[1:1:1]$ 给出 $17/24$。

`CERT` 在第三层的 $64$ 个重心中共有 $15$ 个不同熵值，范围从 $17/24$ 到 $1979/2312$。

`ARGUED` 保留槽标签后，对不同指标 $i\ne j$ 还能读出 $m_{ij}=\sum_\epsilon\epsilon_i\epsilon_jp_\epsilon=2v_iv_j/\|v\|^2$。所有重心坐标均正，因此 $m_{12}m_{13}/(2m_{23})=v_1^2/\|v\|^2$，轮换指标就能恢复整条重心射线。

`CERT` 全部 $64$ 个地址的概率分布两两不同，最小总变差距离为 $2/75$。这些结论涉及重复制备可估计的概率；若地址等概率且只读一次，最优猜中率为 $49/1600$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398289776)

<a id="mirror-arc-qomega-central-quantum-reset"></a>

**把中央子胞重新当作母胞，怎样把态送回来？** `MODEL / ARGUED` 将三个整数边和依次放在原顶点的对面，中央分支的矩阵是 $V=J-I$，$J$ 为三阶全一矩阵。连续三次得到 $A=V^3$，奇异值为 $8,1,1$。若只是更换坐标，同一个度量在新坐标中写成 $A^\top A=I+21J$，用 $A^{-1}$ 就能复原。若把 $A$ 实现为作用于未知三能级态的量子滤波，在固定内积下最大的成功分支为 $A/8$。接着用 $A^{-1}$ 作反向滤波，两次都成功的概率为 $1/64$，对所有输入相同。另一种实现用四个行列式为一的对角符号矩阵 $D$，以 $K_D=AD/(2\sqrt{22})$ 给出四个完备分支。记录 $D$ 后反用 $DA^{-1}$，完整恢复的总概率升至 $1/22$。丢弃 $D$ 则得到信道 $\rho\mapsto A\operatorname{diag}(\rho)A^\top/22$；具有相同对角元的输入给出相同输出，未知态的相干性无法由这些数据恢复。几何矩阵的满秩、量子操作的成功率和观察者保留的符号各自有明确的检验。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398314300)

<a id="mirror-arc-qomega-walsh-centroid-fidelities"></a>

**哪些重心对在去相干时变得更难区分？** `MODEL / ARGUED` 对两个正重心 $v,w$，八槽概率的根保真度为 $\sum_\epsilon|(\epsilon\cdot v)(\epsilon\cdot w)|/(8\|v\|\|w\|)$。初态重叠由去掉这些绝对值得到；全正符号那一项恒正，所以两者相等当且仅当每个符号行都没有严格变号。平面 $v_i=v_j+v_k$ 把正八分球分成四区。

`CERT` 第三层每区有 $16$ 个重心，均不在分界面。$2016$ 对地址中，同区的 $480$ 对保真度保持，跨区的 $1536$ 对保真度上升。

`NUM` 再从同一个未知地址独立重复读槽。最难判别的三对均由 $[3:1:1]$、$[5:2:2]$ 同时置换坐标得到。合并相反符号的槽后，这对地址的概率为 $p=(25,9,9,1)/44$、$q=(81,25,25,1)/132$。最优平均错误概率 $P_e(n)$ 的指数 $\lim_{n\to\infty}-\log P_e(n)/n$ 等于 $-\log\min_{0\le s\le1}\sum_i p_i^s q_i^{1-s}$，约为每次读数 $0.0027747351$。这里固定正先验与所选的八槽编码。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398289776)

<a id="mirror-arc-qomega-centroid-gram-flats"></a>

**严格正性适用于哪些三点？** `ARGUED` 每个叶胞自己的三个顶点给出满秩框架。取[三层顶点和重心目录](#mirror-arc-qomega-walsh-centroid-entropy)。按保留的列将三个角支编号为 $0,1,2$。中央支 $3$ 按原顶点的对边排列，列序为 $(b+c,c+a,a+b)$。若从三个叶胞各取一个重心，字码 $333,033,030$ 分别给出 $[1:1:1],[3:1:1],[5:2:2]$。三条不同射线都落在 $y=z$ 平面，归一化格拉姆行列式恰为零。

`MODEL` 采用有槽标签的八槽沃尔什读数，三个地址给出不同分布。

`CERT` 对 $64$ 个重心的每一对取整数叉积，约去公因子并固定符号，即可把所有共面三元组按射影直线分组。每条线上恰有 $k=2,3,4,5,6,7,8$ 个重心的直线数依次为 $1224,99,33,6,6,3,3$。用 $\binom{k}{3}$ 累加，在 $\binom{64}{3}=41664$ 个三元组中有 $684$ 个行列式为零，其余 $40980$ 个严格为正。

`ARGUED` 这个符号判据来自行列式平方与线性无关性；把它与 RH 的谱正性相连，还需要给出两个二次型之间的映射。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398447053)

<a id="mirror-arc-qomega-frozen-octant-vertex-census"></a>

**第三级八分球原胞有多少个面，又有多少条顶点射线？** 从有序三角形 $t=(a,b,c)$ 出发，取整数边和 $p=a+b,\ q=b+c,\ r=c+a$，将一面拆为 $(a,p,r),(p,b,q),(r,q,c),(p,q,r)$。记 $F_n(t)$ 为深度 $n$ 的有序面列表。由三个坐标单位向量组成根面时，将各面出现的非负整数顶点三元组按相等去重，所得集合记作 $V_n$。

::: {.theorem #thm-ou-octant-census-faces title="有序面列表的长度" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.faces_length"}
对每个 $n\in\mathbb N$ 和任意起始三角形 $t$，$F_n(t)$ 的长度为 $4^n$。
:::

::: proof
深度零的列表只含起始面。每个面在下一层给出四个条目，故列表长度每步乘四。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-octant-census-count title="坐标八分球的整数顶点数" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.verticesAtDepth_card"}
以坐标八分球为根，对每个 $n\in\mathbb N$ 都有 $|V_n|=(2^n+1)(2^n+2)/2$。
:::

::: proof
设 $C_n=|V_n|$。四个子胞各有 $C_n$ 个顶点。三个角胞两两共用三个不同的边中点，中央子胞再与角胞并集共享其整条边界。每条边上有 $2^n+1$ 个点，扣除重复的端点后，中央边界有 $3\cdot2^n$ 个点。故 $C_{n+1}=4C_n-3-3\cdot2^n$。用 $C_0=3$ 归纳即得所述计数。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-octant-census-primitive title="生成顶点的共同因子" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.verticesAtDepth_primitive"}
对任意 $n\in\mathbb N$、$v=(x,y,z)\in V_n$ 及 $d\in\mathbb N$，若 $d\mid x$、$d\mid y$ 且 $d\mid z$，则 $d=1$。
:::

::: proof
三个根顶点都含奇坐标与偶坐标，且没有共同的素因子。这两项性质在四个子胞映射下同时保持。三个角胞映射可以作整数减法还原输入。中央映射的坐标为两两之和，奇素数若同除三个和，也同除三个输入坐标的两倍。输入的奇偶混合使三个和不全为偶数，排除了素数二。任一异于一的共同自然数因子都有素因子，从而得到矛盾。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-octant-census-ray title="跨层正射线的整数代表" lean="D5/S3/Geometry/UnitQuaternions/OctantVertexCensus.positive_ray_representative_unique"}
若 $u\in V_m$、$v\in V_n$，存在正整数 $k,l$ 使 $ku=lv$，则 $u=v$。深度 $m,n\in\mathbb N$ 可以不同。
:::

::: proof
每个旧顶点在角胞中保留，故两点都出现在深度 $\max(m,n)$。在同一子胞内，单射线性映射将成比例关系还原到上一层。不同子胞沿共同的细分边或中点相遇，边界两侧给出相同的整数代表。对深度归纳即得唯一性。完整证明由 Lean 内核检查。
:::

取 $n=3$，有 $4^3=64$ 个面以及 $(8+1)(8+2)/2=45$ 个不同整数顶点。它们各自代表一条不同的正射影射线。因此，三级原胞的 64 个面地址共享 45 条顶点射线。

<a id="mirror-arc-qomega-face-vertex-orientation"></a>

**观察者若只记面内一个顶点，还要保存什么才能找回原面？** 在三级原胞中，[@thm-ou-octant-census-faces] 给出 $64$ 个面，[@thm-ou-octant-census-count] 和 [@thm-ou-octant-census-ray] 给出 $45$ 条不同的生成顶点射线。由 [@thm-ou-octant-census-primitive]，每个实际整数顶点坐标的任意公共自然因子都等于一。

`MODEL` 给编码者和读者预先指定同一根母轴。取与实际扇形剖分对应的整数三角网格，深度 $n$ 的三个重心坐标之和为 $q=2^n$。细分时，旧格点的图表坐标加倍，新格点的坐标取相邻两端旧坐标之和。实际射线保留原顶点，新射线取生产规则的整数边和。

`ARGUED` 在正仿射截面中，边和射线穿过原边内部，三个这样的点连接后保留相同的邻接关系，故图表可用于定位实际射线。

在任一子三角形中，沿选定轴恰有一个顶点的图表坐标异于另外两个。记录它的实际射线，再用一位记录它比另外两个高还是低。反读时，设顶点的选轴坐标为 $h$，较高记 $s=1$，较低记 $s=-1$。对边两个端点是第 $h-s$ 行中与该顶点相邻的两点，原面唯一。

`CERT` 三级的两种符号分别覆盖 $36$ 和 $28$ 个面。

`ARGUED` $64>45$ 也说明只报告顶点不足以在所有面上无误解码。若还要求对母轴置换等变，选轴本身另有成本。中央地址 $333$ 的三个实际顶点是 $(2,3,3),(3,2,3),(3,3,2)$，坐标三循环保持该面并轮转三个顶点。只给一或两种观察者取向时，三循环在取向集上的作用必为恒等，无法等变地指定一个面内顶点。三种母轴取向足够，每次设定后只需逐面记录一位。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402085537)

<a id="mirror-arc-qomega-corotating-reference"></a>

**给观察者保留一根方向标尺。** `MODEL / ARGUED` 一个自旋沿弧输运，另一个留作参照，两条路径先验各半。在选路前固定同一套制备。读出时两个自旋受到同一次均匀抽样的四面体旋转，观察者不知道抽样结果。单看输运自旋，每条路径都给出 $I/2$。一起读时，两自旋的末态由落入单态的概率 $p$ 决定，三重态内部均匀。对方向为 $v,w$ 的乘积制备，沿旋转 $G$ 输运后 $p_G=(1-Gv\cdot w)/4$。两路相对旋转四分之一圈，取初始切向 $v$，令参照 $w$ 沿两条末切向之差，便达到最优联合判别成功率 $1/2+\sqrt2/8$。允许纠缠制备时，两路拉回的单态投影的平方重叠为 $1/2$，取投影之差的极值本征态，成功率提高到 $1/2+\sqrt2/4$。若两端只能分别读同轴自旋再比对符号，上述两种制备的最佳成功率分别为 $1/2+\sqrt2/12$ 与 $1/2+\sqrt2/6$，已达可分测量上限。若两自旋各自独立抽取一个对观察者隐藏的均匀四面体旋转，连联合末态也退为 $I/4$。因此，同一端点处能读出多少输运历史，取决于观察者实际保留了怎样的共同参照。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398200545)

<a id="mirror-arc-qomega-adaptive-li-asymptotic"></a>

**如果每个零点都用最佳标签，整项李系数还留下多少？** `MODEL / ARGUED` 在[双弧标定](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-li-deficit)中取 $t\ge2$，把固定和最佳读法的总亏额均除以 $g_t$。固定读法给出 $\lambda_n$。令 $\theta_\gamma=2\arctan(1/(2\gamma))$，最佳读法给出

$$
B_n=\lambda_n+4\sum_{\gamma>0:\,\cos(n\theta_\gamma)<0}\cos(n\theta_\gamma).
$$

因为需要翻转的正纵标必小于 $\tfrac12\cot(\pi/(4n))$，这条修正只需查有限个零点。

`NUM` 第 $32,64,128$ 阶的比值 $B_n/\lambda_n$ 分别约为 $0.877289,0.807424,0.746154$。

`ARGUED` 该比值趋于 $2/\pi$。对固定和最佳两种读法分别取 $f(u)=1-\cos u$ 与 $f(u)=1-|\cos u|$。用正纵标计数公式在 $Y=\sqrt n$ 处分段。低段至多贡献 $O(Y\log Y)$；高段把相位换成 $n/\gamma$ 的总误差为 $O(n\log Y/Y^2)$。再用 $N(T)$ 与平滑主项之间的 $O(\log T)$ 误差作分部求和，余量为 $O(\sqrt n\log n)$。在主积分换元 $u=n/T$，得到配对总和的首项为 $(n\log n/\pi)\int_0^\infty f(u)\,du/u^2$。固定读法的积分为 $\pi/2$。对最佳读法沿半周期折叠，由 $\sum_{k\in\mathbb Z}(u+k\pi)^{-2}=\csc^2u$，积分变成 $\int_0^{\pi/2}(1+\cos u)^{-1}du=1$。所以在同一制备下，允许调换标签改变了亏额首项的大小。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397676760)

<a id="mirror-arc-qomega-one-bend-inverse"></a>

**在一次正交直达与两次正交绕极之间，总时长和输运能定位折点吗？** 在单位八分球上，从 $e_1$ 经任意非负单位向量 $(x,y,z)$ 沿短大圆弧走到 $e_2$。球面三角不等式和每段至多为直角给出 $\pi/2\le L\le\pi$。两段弧长为 $a=\arccos x$、$b=\arccos y$。用单位弧速计时得 $L=a+b$。沿三角形的正向边界读切矢输运，取面积代表 $\Omega\in[0,\pi/2]$，则 $\tan(\Omega/2)=z/(1+x+y)$。置 $v=\cos(L/2)$、$u=\cos((a-b)/2)$、$H=\sqrt2\cos(\Omega/2)$。由半角公式 $H=(1+2vu)/(v+u)$。当 $L>\pi/2$ 时，$H-2v=(1-2v^2)/(v+u)>0$，所以 $u=(1-Hv)/(H-2v)$。两段弧长就是 $L/2\pm\arccos u$，这两项读数能恢复折点，留下 $x,y$ 互换的自由。当 $L=\pi/2$ 时，所有底边折点走过同一条直达弧，面积均为零。另一端 $L=\pi$ 要求两段均为直角，唯一折点为 $e_3$，故 $\Omega=\pi/2$。

固定 $\pi/2<L<\pi$，由于两段各自至多为直角，$u$ 从 $\sin(L/2)$ 取到 $1$。此时 $H$ 随 $u$ 严格减小。因此 $\Omega$ 的最小值为边界折点给出的 $L-\pi/2$，最大值为 $2\arccos((1+2v)/(\sqrt2(1+v)))$，恰由实单位向量 $(v,v,\sqrt{1-2v^2})$ 取得。整个实数对称截面延拓了 §30.10.1 中的整数射线族。用[三层角网的顶点和](#mirror-arc-qomega-centroid-gram-flats)作折点，六十四条路线组成八个不动点和二十八对镜像。区间复算表明，在这个有限目录里，只读 $L$ 或只读 $\Omega$ 都能区分全部三十六类。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400306074)

<a id="mirror-arc-qomega-one-bend-departure-marker"></a>

**若观察者还保存一个出发方向，哪一条镜像路线更容易认？** 让[六十四个折点](#mirror-arc-qomega-one-bend-inverse)等概率出现，终点给出精确的总弧长。在出发时用独立的两槽记忆记录初切向，实振幅正比于 $(y,z)$。记忆的非对角元乘以 $r\in[0,1]$，到达后只测这份记忆一次。在互换 $x,y$ 的一对中，令 $D=(x^2+z^2)(y^2+z^2)$、$d=z^2(y^2-x^2)/D$、$h=z(y-x)(z^2-xy)/D$。两密度矩阵之差的特征值为 $\pm\sqrt{d^2+r^2h^2}$。八个不动点无需再分，故正确辨认地址的最优概率为 $P(r)=(36+\sum_{\rm pairs}\sqrt{d^2+r^2h^2})/64$。只给弧长时为 $36/64$，完全去相干的起步记忆给出 $P(0)=34547153/49462400$，保留相干时 $P(1)\approx0.723619$。地址 $002,112$ 这对满足 $z^2=xy$，从而对任何保留率，单次辨别这两者的最优概率始终为 $9/10$。

再用本书经典 RH [@thm-ou-ch03-imported-rh] 的单位相位。在 $0<|\gamma|\le T$ 的共轭配对零点纵坐标中按重数均匀独立抽取两次，把它们的底数二相对相位加在第二槽，丢弃抽样记录。这样 $r=C_T^2$，其中 $C_T$ 为 $N(T)$ 个正纵坐标上 $\cos(\gamma\log2)$ 的平均值。二十八对中每个 $d$ 都非零。有理求和给出 $\sum h^2/(128|d|)=5833691/173118400$，因而定底数兰道公式给出 $(N(T)/T)^4(P(C_T^2)-P(0))$ 的极限为上述分数乘以 $(\log2/(2\pi\sqrt2))^4$。这项增益依赖所指定的记忆制备与独立抽样。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400306074)

<a id="mirror-arc-qomega-two-bend-three-symbols"></a>

**从一个折点增至两个，钟和输运还能认出多少路径？** `MODEL` 固定 $A=e_1$、$B=e_2$，在[第三层六十四个重心](#mirror-arc-qomega-one-bend-inverse)中有序选取不同的 $u,v$，用短大圆弧拼接 $A,u,v,B$，共 $4032$ 种排程。终点读取单位弧速下的总长 $L$，以及按球面外向定向沿 $A,B,v,u,A$ 计算的有符号面积 $\Omega$。 `ARGUED` 删掉落在两邻点之间同一短弧上的中途标记，保持两项读数。把全部点的前两坐标互换并倒转路线，也保持两项读数。 `CERT` 经过这两种识别，得到 $1979$ 类。按三角面积和弧长逐类作区间计算，任意两类的 $\max(|\Delta L|,|\Delta\Omega|)$ 都大于 $0.00028850$ 弧度，故这两种识别穷尽了该目录的终点歧义。

`CERT` 对两个中途时刻的区间复算得到 $3972$ 个单例和 $30$ 个二元组。余下的每一对都是首末两段等长的镜像倒序排程。下面用整数条件提取这一部分目录。每个聚点取第三层一个原生角胞的三个整数顶点之和。设 $J(x,y,z)=(y,x,z)$，以 $[w]$ 表示正射线。对这 $64$ 个角胞的聚点取有序对 $(u,v)$，保留同时满足
$$
[u]\ne[v],\qquad [u]\ne[Jv],\qquad u_x^2\lVert v\rVert^2=v_y^2\lVert u\rVert^2
$$
的排程。镜像倒序给出 $(Jv,Ju)$。独立的 Lean 复算对这一筛选清单计得 $60$ 条有序排程，取镜像代表后是 $30$ 对。[计数与复算来源](https://github.com/the-omega-institute/trureturing-requests/issues/1411#issuecomment-7403149801)

::: {.theorem #thm-ou-octant-launch-ternary title="三值起步比较区分每一对合资格镜像" lean="D5/S3/Geometry/UnitQuaternions/OctantLaunchLabelCollision.result"}
对每个合资格的 $(u,v)$，比较 $u_z$ 与 $u_y$ 得到的小于、等于或大于，与比较 $v_z$ 与 $v_x$ 得到的结果不同。
:::

::: proof
起步读数只用整数坐标。镜像从 $Jv$ 出发，故第二个比较读的是 $v_z$ 与 $v_x$。在原生目录上逐项检验两次比较是否相同，所有合资格排程都通过了无碰撞检验。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-octant-launch-binary title="固定的二值斜率编码必有碰撞" lean="D5/S3/Geometry/UnitQuaternions/OctantLaunchSlopeBinaryObstruction.result"}
对任一预先固定的函数 $f:\mathbb R\to\{0,1\}$，至少有一条合资格排程满足 $f(u_z/u_y)=f(v_z/v_x)$。
:::

::: proof
目录中有三条合资格排程，其镜像两端的起步斜率分别配成 $(1/7,1)$、$(7,1)$ 和 $(1/7,7)$。要把每对区分开来，$f(1/7),f(1),f(7)$ 必须两两不同。两个可用值无法满足这个条件。完整证明由 Lean 内核检查。
:::

`ARGUED` 因此，在起步只读取斜率、编码预先固定、钟和输运读数到达终点才提供的协议中，区分这些镜像候选所需的最小字母表有三个符号。

<a id="mirror-arc-qomega-two-bend-one-bit-average"></a>

**起步只存一位时，平均能辨认多少条排程？** `MODEL` 在上面的 $30$ 个镜像轨道中，每个轨道含两条相反的有向排程。编码者在起步时只观察斜率 $s$，按预先固定的规则写下一位。解码者在终点知道排程所属的镜像轨道，再用这位记录辨认轨道中的方向。设 $60$ 条有向排程等概率，每条的先验概率为 $1/60$。

取阈值编码 $b(s)=\mathbf 1_{\{s>1\}}$。 `CERT` 逐一枚举得到 $28$ 个轨道的两斜率互为倒数，并且一个小于 $1$、另一个大于 $1$。另外两个轨道的斜率分别为 $(1/7,1)$ 和 $(1,7)$，各出现一次。阈值只在 $(1/7,1)$ 上给出相同的位，故分开 $29$ 个轨道。 `ARGUED` 斜率 $1/7,1,7$ 两两都在某个镜像轨道中同时出现，任何固定二值编码都至少在一个轨道上碰撞，因此最佳轨道分离比例为 $29/30$。[整数枚举、斜率表与复算代码](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403652937)

| 固定起步记录 | 能分开其中两个方向的轨道数 | 等概率有向排程的最佳解码成功率 |
| --- | ---: | ---: |
| 一位阈值 $s>1$ | $29/30$ | $(2\cdot29+1)/60=59/60$ |
| 三值比较 $s<1,\ s=1,\ s>1$ | $30/30$ | $60/60$ |

两个分母对应两种计分方式。分开的轨道贡献两条可正确辨认的排程。发生碰撞的轨道中，已知轨道和记录后两个方向仍然等概率，选择其中一个可答对一条。上一段冻结的三值分离和二值碰撞给出最优性上界，达到上界的具体比例来自这里的独立计数。

- <a id="mirror-arc-qomega-launch-rational-qubit"></a> [把起步记号放进一个量子比特，最难区分的一对能有多准？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-rational-qubit) · [起步记录与记忆](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-rational-qubit) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-launch-angle-noise"></a> [角度读数带误差时，多一个记忆符号能容纳多少偏差？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-angle-noise) · <a id="mirror-arc-qomega-uniform-reset-history"></a> [每一帧都能重置，事后怎样读回完整行程？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-uniform-reset-history) · <a id="mirror-arc-qomega-streaming-frame-writes"></a> [只看到当前一帧的起步记号，能把整段行程依次写入相对相位计数器吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-streaming-frame-writes)</details>

- <a id="mirror-arc-qomega-octant-sign-fringe"></a> [在基础量子几何原胞上，端点和纯度都相同，能否读出一次与两次正交的路径差？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-sign-fringe) · [探测对比与对径奇偶性](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-sign-fringe) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-grid-positive-phase-copy"></a> [把两轴整数记录写进相位，哪些历史能被无误地认出？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-grid-positive-phase-copy) · <a id="mirror-arc-qomega-antipodal-proper-rotations"></a> [保留对径奇偶性时，哪种旋转能读到它？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-antipodal-proper-rotations) · <a id="mirror-arc-qomega-common-zero-sign-threshold"></a> [若只忘了零点纵坐标的正负号，观察者需要多付出什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-common-zero-sign-threshold) · <a id="mirror-arc-qomega-unknown-phase-pilot-threshold"></a> [若相位只知道属于一个角区间，用多少内部参照可识别矩形地址？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-unknown-phase-pilot-threshold) · <a id="mirror-arc-qomega-six-parity-settings"></a> [读出对径奇偶性需要逐一试遍两类旋转吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-parity-settings) · <a id="mirror-arc-qomega-parity-fixed-shot-minimax"></a> [每份原胞只能读出一个比特，辨认对径奇偶性需要多少份？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-parity-fixed-shot-minimax)</details>

- <a id="mirror-arc-qomega-paired-zero-reference"></a> [观察者能用同一个零点给两条路径作内部参照吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-paired-zero-reference) · [参考路径与标架谐波](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-paired-zero-reference) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-charge-ladder"></a> [六十四槽都可寻址时，相位参照能跨过哪些缺口？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-charge-ladder) · <a id="mirror-arc-qomega-six-prime-frame-harmonics"></a> [若六个卦位直接接到六个素数寄存器，哪种路径相位能够保留？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-frame-harmonics)</details>

- <a id="mirror-arc-qomega-pure-octant-decision-tree"></a> [若观察者每次拿到同一纯态，能保证无误地判断其对径奇偶性吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pure-octant-decision-tree) · [八分原胞的判别实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pure-octant-decision-tree) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-pulse-observer-axis-conic"></a> [两条正交路线接受相同总曝光时，观察者把第二次脉冲的轴固定在哪里？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pulse-observer-axis-conic)</details>

- <a id="mirror-arc-qomega-leaf-holonomy-budget"></a>[叶面和乐的预算](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-leaf-holonomy-budget)

<a id="mirror-arc-qomega-orientation-memory"></a>

**穿喉后的方向记忆。** 在同一实验室比较直达与绕行，两种路线先验各半。若所有叶胞共用一个未记录的等概率正反号，旋量积累的角度为 $\pm A$，其中 $A=\sum_f A_f=\pi/2$。用赤道态测量两者的最优正确率为 $(1+\sin^2(A/2))/2=3/4$。相同上界适用于本征相位落在宽度 $A$ 的同一段圆弧内的可交换并行输运。若各胞的符号独立重抽，绕行在第 $f$ 胞等效于以 $p_f=\sin^2(A_f/2)$ 发生一次相位翻转。每胞各测一次能发现任何非空翻转集合，最优正确率为 $1-\tfrac12\prod_f(1-p_f)$；只带一枚赤道旋量依次穿过所有胞时，只读得到翻转总数的奇偶。在实际 $64$ 胞上两种读法分别为 $0.505813$ 与 $0.505780$。换坐标时保留过渡映射会保留观测值，以上分歧来自实验中确切遗失了哪些方向记录。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402588213)

<a id="mirror-arc-qomega-bilateral-walsh-detector"></a>

**八个对角地址占多大的球面积？** `MODEL` 取[坐标八分球的边和细分](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)。依照[§30.12 源码](https://github.com/the-omega-institute/trureturing-books/blob/cc3529b4ab1ab9f752613c68a7dc52d192a5fe3c/books/quantum-geometry/viz/quantum-prototile-chair44-klein-theta-sandbox/main.js#L206-L212)保持整数向量原长，仅把最后一个中心子胞的编号改为 $0$，逐层沿用其列顺序  $(a+b,b+c,c+a)$，角胞 $1,2,3$ 依次保留父顶点 $a,b,c$。每一深度对所有父胞沿用同一套到 $00,01,10,11$ 的双射，只有哪两个子胞的两位相同会影响异或。沿用[§38.18 的双侧卦址](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)作辅助标签，三层给出左右各三位的卦址 $\ell,r$。在八维观察寄存器上施加相对标签 $b=\ell\oplus r$ 的沃尔什相位门 $Z_b|x\rangle=(-1)^{b\cdot x}|x\rangle$。这是读卦址差的一个可交换观测模型。 `CERT` 八个对角地址给出恒等门，其余七种差值各出现八次。 `MODEL` 依照[朝向记忆实验](#mirror-arc-qomega-orientation-memory)各胞访问一次，直达作用恒等，绕行作用为 $\exp(\pm i A_f Z_{b_f}/2)$，各符号独立且等概率。 `ARGUED` 于是绕行在胞 $f$ 以 $\sin^2(A_f/2)$ 的概率触发 $Z_{b_f}$。全部门串接后一次读出，翻转标签的异或和为零的概率为 $w_0=\tfrac18\sum_k\prod_{f:\,k\cdot b_f=1}\cos A_f$。直达与绕行先验各半，从均匀叠加态作沃尔什测量可达最优正确率 $1-w_0/2$。 `MODEL` 取中央子胞为 $0$，三个角胞为 $1,2,3$。 `NUM` 若每层把 $\{0,3\}$ 编为两位相等，八个对角胞面积和为 $0.286678$ 球面度；换作 $\{1,2\}$ 则为 $0.220840$ 球面度。 `CERT` 两套编码的节点占比同为 $1/8$。 `NUM` 串接后只测一次的正确率依次为 $0.504408299,0.504825329$。单独检测每个可见胞的翻转，则为 $0.504410882,0.504828833$。在能分别记录全部 $64$ 胞错误的参照实验中为 $0.505813143$。 `CERT` 三层分别选等位对子，共有 $6^3=216$ 种。 `NUM` 逐一计算的串接正确率约介于 $0.504408299$ 和 $0.505533125$。 `ARGUED` 若各块独立制备并分别读出，总正确率为 $1-\tfrac12\prod_B w_{0,B}$，其中 $w_{0,B}$ 是该块的零异或概率。一个块给出串接结果，细分独立读出块只会增加能识别的翻转集合。逐胞读时 $b_f=0$ 有 $w_{0,\{f\}}=1$，其余各有 $w_{0,\{f\}}=1-p_f$，其中 $p_f=\sin^2(A_f/2)$。故全部沃尔什分块的上界为 $1-\tfrac12\prod_{f:b_f\ne0}(1-p_f)$，由单胞分块达到。能够另测对角错误的全胞参照读数为 $1-\tfrac12\prod_f(1-p_f)$。串接读数漏掉对角事件及可见标签异或为零的翻转组合。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402631950)

<a id="mirror-arc-qomega-throat-walk-returns"></a>

**两拍之后，什么回到了原位？** 每拍在 $64$ 个双侧门地址上独立均匀抽样。从 $j$ 轴出发，累计右旋子所在的 $Q_8$ 陪集在三个轴类上作等概率正反一步。因此 $n$ 拍后重回同一无向喉道的概率为 $r_n=(1+2(-1/2)^n)/3$。从 $r_0=1$ 出发，$r_{n+1}=(1-r_n)/2$，第一拍必换轴，第二拍恰有一半回轴。当 $n\ge1$，右旋子回到中心 $\{\pm1\}$ 的概率为 $r_n/4$。给定各拍的陪集选择，每一拍在其四个射影类上均匀，带符号的四元数均值恰为实数 $1/2$，所以回到 $+1$ 和 $-1$ 的概率之差为 $2^{-n}r_n$。若改读从 $q=1$ 出发的完整双侧端点，则左、右两串独立，且一步分布在取逆下不变，故端点服从 $2n$ 步乘积分布。两拍后读到起始 $Q_8$ 陪集、起始射线、正号旋量的概率分别是 $3/8,\;3/32,\;15/256$。这些数由门的组成与观测商空间决定。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402806559)

<a id="mirror-arc-qomega-anonymous-face-vertex"></a>

**若[选轴读顶点](#mirror-arc-qomega-face-vertex-orientation)之后忘掉轴名，仍能读回哪个面？** 三种轴给出同一朝向位，并分别选中该面的三个顶点。均匀抽轴并只保留顶点与朝向，在等先验的 $64$ 面上，最优单次猜中率为 $29/64$。共有 $45+42=87$ 个可出现的顶点与朝向组合，每个相容面为该输出贡献相同的 $1/(3\cdot64)$。其中只有 $24$ 个组合唯一确定一个面。单次无误判的平均成功率因而为 $1/8$，这些成功都来自边界。若强制两次选择不同轴，两个不同顶点及朝向位总能确定原面，可丢去两次的轴名。

若保留三个顶点标签的等幅相干叠加，情况又不同。把 $45$ 条射线的标签存为两两正交的寄存器基态，另存朝向位。同朝向两面共有一个顶点时，态内积为 $1/3$。对应的格拉姆矩阵是 $G_m=I+A_m/3$，其中 $A_m$ 是边有 $m$ 个格点的三角网格邻接矩阵；两种朝向分别取 $m=8,7$。各列相当于把同一个三项多项式平移，乘以非零多项式是单射，故同一朝向的全部态线性无关。容许无判定输出时，最优的最坏成功率是两个格拉姆块的最小特征值中较小者，因为给每个倒易态的效果同配权 $t$ 恰须 $G_m-tI$ 半正定。较小块是较大块的主子矩阵。精确特征多项式与有理区间检验给出单份 $\lambda=(3-\sqrt5)/6$。给 $k$ 份纯态时，非零的非对角元变为 $3^{-k}$，最优最坏成功率为 $1-3^{1-k}(1-\lambda)$。令 $\Delta$ 为顶点基上的完全对角化通道。测量收到 $k\ge1$ 份乘积态 $\rho_f(\eta)^{\otimes k}$，其中 $\rho_f(\eta)=(1-\eta)|\psi_f\rangle\langle\psi_f|+\eta\Delta(|\psi_f\rangle\langle\psi_f|)$。若 $0<\eta\le1$，支撑填满各自的三顶点子空间。此时只有同一共享顶点的常值词可同时属于两个同朝向的面，最优最坏成功率恰为 $1-3^{1-k}$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402161403)

<a id="mirror-arc-qomega-one-two-additive-clock"></a>

**一步与两步作用相同时，什么钟还能走？** 给定 §38.18 的任一双侧门 $G$，在 $64^2$ 个有序两拍指令中，恰有 $10$ 个在所有带符号四元数上与 $G$ 作用相同，若只比较射影态则有 $16$ 个。枚举适用于任意选门；实际程序的优先级可以限制可执行词。现在要求钟读数在一步与两步作用相同时相等，并在拼接时相加。每个构成旋子的三次方为 $-1$，双侧作用中的两负号相消，因此 $G^3=I$，逆门也是原有指令。由 $G=(G^{-1})^2$ 和 $G^{-1}=G^2$ 得 $3t(G)=0$。故满足两条要求的实值钟在每一门上的增量均为零。若允许循环读数，全部 $640$ 条带符号一步等于两步的关系在 $\mathbb F_3$ 上给出秩 $62$。留下的两个独立三拍读数分别记录左、右旋子对三条无向轴的循环置换，通用的可加读数群为 $(\mathbb Z/3)^2$。从这里推到有正固有时的具体圆弧，还需给出门与路径的对应及计时规则。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402864877)

<a id="mirror-arc-qomega-face-spectrum-all-depths"></a>

**把[相干顶点读数](#mirror-arc-qomega-anonymous-face-vertex)推进到任意深度，一份制备的最坏无误成功率如何变化？** 边有 $m$ 个格点的矩阵 $G_m=I+A_m/3$ 满足 $\lambda_{\min}(G_m)=\tfrac43\sin^2(\pi/(m+2))$。因此对 $m=2^n$ 的整座原胞，单份的最优最坏成功率渐近于 $4\pi^2/(3\cdot4^n)$，两份纯态时为 $2/3+\lambda_{\min}(G_m)/3$。

令 $N=m+2$、$Q=\{v\in\mathbb Z^3:\sum v_i=0\}$。在有限交换群 $\mathbb Z^3/(\mathbb Z(1,1,1)+NQ)$ 上取坐标置换交替的函数。三个模 $N$ 剩余类若有重复，交换即迫使函数值为零。每个其余轨道用 $(0,a,a+b)$ 的间隔表示，其中 $a,b>0,\ a+b<N$。将三剩余类顺序提升到跨度小于 $N$ 的区间，每循环前移最早一项，总和增加 $N$，故可唯一对齐原总和，再平移归零。对任一坐标增减一给出三角网格六个邻点，碰壁则取零。对满足 $z_1z_2z_3=1$、各比值为 $N$ 次单位根的群特征作六项置换交替和；互异的三个相位给出全部交替谱，$3G_m$ 的相应特征值为 $3+2\operatorname{Re}\sum_i z_i$。

记 $\delta=2\pi/N$。在乘积为一且圆周间距至少 $\delta$ 的三相位上求余弦和最小值。内部极值须三条正弦均相等，三个相异点不可能满足。边界上两相位为 $\alpha\pm\delta/2$，第三个为 $-2\alpha$。余弦和是 $2\cos(\delta/2)\cos\alpha+\cos2\alpha$。其无约束最小点 $\cos\alpha=-\cos(\delta/2)/2$ 位于距 $\pm2\pi/3$ 小于 $\delta/2$ 的禁区。其余驻点为极大，故最小处三相位连续相隔 $\delta$，中心为 $\pm2\pi/3$；$N=3$ 时直接等距。这三相位实际属于特征谱，给出 $\lambda_{\min}(3G_m)=2-2\cos\delta$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402161403)

<a id="mirror-arc-qomega-scale-resolved-clock"></a>

**穿喉后如何保留正的时间？** 给时钟添上分辨层 $L$。若 $L$ 层的一门 $G$ 与 $L+1$ 层的两门 $K H$ 在所有带符号的态上作用相同，要求 $t_L(G)=t_{L+1}(H)+t_{L+1}(K)$。记 $s(G)$ 为左右旋子对三条无向轴的循环方向对，每项取 $\pm1$。每一种合法替换都满足 $s(H)=s(K)=-s(G)$。在连续的完整层级 $0,\ldots,m$（$m\ge1$）上，所有实值解恰为 $t_L(G)=2^{-L} C_{(-1)^L s(G)}$，其中四个 $C_s$ 任取。因为对每个父门，把十种子门配对的时长相互比较，得到的整数约束矩阵模 $101$ 的秩为 $60$，四个方向类的指示函数恰好张满实零空间。取 $C_s=1$ 时，三层将一个时间单位分成八个各长 $1/8$ 的时段，同层的角向网格有 $64$ 个面。把深度三的所选角胞作为新图的根。时钟沿二叉的指令替换计层，沿用父图的门和左右轴向标签，并以原单位规定 $t'_{L'}(G)=t_{3+L'}(G)$。于是用父时钟计量的新根读数为 $C'_s=C_{-s}/8$。由此在保留同一时长预算的同时，每一段都有正的读数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402903208)

<a id="mirror-arc-qomega-clock-mean-detail"></a>

**拼接两段有理圆弧后，一次平均丢了多少？** `MODEL` 取书中的展度 $1/3$ 与 $1/2$，两段各占半拍，其时间、空间读数为 $u=(4/5,3/5)$ 和 $v=(3/5,4/5)$。 `ARGUED` 局部时长相加给出平均速率 $7/10$。要求一个母圆弧用同一有理参数表达它，会得到 $\nu^2=3/17$，无有理解。设 $m=(u+v)/2$，$d=(u-v)/2$。平均 $m=(7/10,7/10)$ 留下的平方预算为 $49/50$，次序差 $d=(1/10,-1/10)$ 带走 $1/50$。同时记录二者，$(m,d)=(7,7,1,-1)/10$ 的平方范数恰为 $1$，可由 $m\pm d$ 恢复两段。这里 $m\cdot d=0$。固定首坐标 $7/10$ 和欧氏单位范数，设另两个分量为 $a/(10c),b/(10c)$，其中 $c\ne0$，且 $\gcd(a,b,c)=1$。于是 $a^2+b^2=51c^2$。模 $3$ 得 $3\mid a,b$，代回并除以 $3$ 得 $3\mid c$，矛盾。一个分量也可补零，故上述四元向量恰达到最少三个横向分量。这些坐标记录带符号的均值和差值。对[分层时钟](#mirror-arc-qomega-scale-resolved-clock)的八个有序等时段，各取一个单位读数，逐次对半分块。二叉树的 $4+2+1$ 个内部节点给出七个向量差，连同根均值可恢复全部输入。同深度的角向四叉树有 $4^3=64$ 个面。对每个内部节点 $B$，令 $d_B$ 为其两个子块均值的半差，$|B|$ 为其包含的叶数。按各块占全帧的时间加权，$1=\|m_{\rm root}\|^2+\sum_{B\ {\rm internal}}(|B|/8)\|d_B\|^2$。这由每一对的平行四边形恒等式逐层相加得到。舍弃哪个差量，就舍弃它在和式中的那一项。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402953303)

<a id="mirror-arc-qomega-native-second-cut"></a>

**一拍与两拍在哪种读数上等价？** `MODEL` 把八个左卦 $a$ 与八个右卦 $b$ 一一配对，每个卦限控制 §38.18 的实际双侧门 $q\mapsto u_a q\bar u_b$。各正交系统标签共享同一相位约定，旋量提升取正实部。每次试验从环境 $q=1$ 出发。一拍指同一受控门作用一次。两拍之间系统与环境保持相干，末次读出系统时才对环境取迹。 `ARGUED` 一次和两次作用的环境向量乘以 $4$ 后分别为 $(1+a\cdot b,a-b-a\times b)$ 和 $(1+a\cdot b,-a+b-a\times b)$，因为 $u_a^2=-\bar u_a$。任何双射都有 $\sum a=\sum b=0$，故两组环境向量的均值相等。对每个固定配对，以八个标签的等幅相干叠加为输入，只测返回初始系统射线与否，一拍与两拍的概率相同。两种拍数等先验时，单凭此读数的判别成功率为 $1/2$。 `CERT` 共有 $8!=40320$ 种配对。逐项计算格拉姆矩阵，只有 $269$ 个配对的完整约化密度也相等。 `ARGUED` 选取两组左右卦 $((--+),(-+-))$ 和 $((+++),(+--))$，第一次分别到达 $\mathbf k,\mathbf k$，第二次分别到达 $\mathbf j,-\mathbf j$。对含这两对地址的固定配对，只制备这两个标签的等幅叠加，以和差基读出，两种拍数各自的判准率都是 $1$，适用于任意拍数先验。将拍数换为固有时还须指定门所经过的路径与计时律。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403668716)

<a id="mirror-arc-qomega-native-orthogonal-lift"></a>

**同一射影端点的直达与绕行。** `MODEL` 在单位四元数球面上，规定每对相继的带符号端点之间走短大圆弧，再投影到 $\mathbb{RP}^3$。两个标签在直达方案中共用门 $H_{(-,+,-),(+,-,-)}$。绕行方案在各自标签上把[两个控制门](#mirror-arc-qomega-native-second-cut)各执行两次。 `ARGUED` 直达路径为 $1\to\mathbf j$，两条绕行路径分别为 $1\to\mathbf k\to\mathbf j$ 和 $1\to\mathbf k\to-\mathbf j$。各相邻端点正交，两种方案在两个标签上的终点都是 $[\mathbf j]$。直达的两个带符号末态为 $(\mathbf j,\mathbf j)$，绕行的为 $(\mathbf j,-\mathbf j)$；相干标签上的和差读数能确定所用方案。沿相同直达弧逆向闭合，两个绕行环分别提升至终点 $1$ 与 $-1$。用圆球的平行输运，并在第二个环终点施加对径映射的微分，初始切标架 $(\mathbf i,\mathbf j,\mathbf k)$ 在两个环上的像分别为 $(\mathbf i,-\mathbf k,\mathbf j)$ 和 $(-\mathbf i,-\mathbf k,-\mathbf j)$。沿 $\mathbf j$ 的陀螺读到同向，沿 $\mathbf i$ 的有向陀螺读到相反方向。直达长 $\pi/2$、绕行长 $\pi$；让它们同时到达还需规定速率。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403792459)

<a id="mirror-arc-qomega-orthogonal-clock-match"></a>

**同一对事件之间，一次与两次正交能否积累相同固有时？** `MODEL` 对[上述射影圆弧](#mirror-arc-qomega-native-orthogonal-lift)另选静态乘积度规 $ds^2=-dt^2+d\ell^2$，取光速为一。以一段正交短弧的长度为单位，直达路长 $1$，经第三条射线的折线路长 $2$。允许停留与分段匀速运动。把原胞的有理读数 $\dot\tau(\nu)=(1-\nu^2)/(1+\nu^2)$、$v(\nu)=2\nu/(1+\nu^2)$ 分别作为钟速与空间速度。`ARGUED` 两只钟可以同时从同一处出发、同时在同一处抵达，读数也一致。直达者先静止 $3$，再以速度 $4/5$ 行走 $5/4$，其钟走过 $3+(5/4)(3/5)=15/4$。绕行者两段各花 $17/8$，速度 $8/17$，其钟走过 $2(17/8)(15/17)=15/4$。共同坐标时长为 $17/4$。

`ARGUED` 一般地，设速度上限 $r=v(h)$，$0<h<1$，总时长 $T$，路程 $L\le rT$。钟速函数 $\sqrt{1-v^2}$ 的凹性给出上界 $\tau\le\sqrt{T^2-L^2}$，连接 $v=0,r$ 两端的弦给出下界 $\tau\ge T-hL$。匀速达到上界，满速加停留达到下界，按任意比例在相应路段上组合这两种日程可取得中间各值。故长度 $1$ 与 $2$ 的两条路径能对钟，当且仅当 $T\ge(4+h^2)/(2h)$。临界时绕行者取 $\nu=h/2$；上例取 $h=1/2$。沿原路改变速度仍保留射影提升终点及圆度规的空间平行输运。把这些钟用于物理测量，需要单独给定上述度规与运动规则。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403904091)

<a id="mirror-arc-qomega-octant-arc-interpolations"></a>

**一次正交和两次正交到达同一点时，可以用什么读数辨认来路？** `MODEL / ARGUED` 在[《量子几何》§38.18.3 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L247-L250) $H(q)=u_aq\bar u_b$ 中取左右卦限 $(-,-,-)$ 与 $(-,+,+)$。相应的 $H$ 让三个带符号的单位四元数按 $1\to-j\to k\to1$ 循环。从 $1$ 运行一次 $H$，或运行两次逆门 $H^{-1}$ 并经过 $k$，都到达 $-j$。按 $e_1\mapsto1,e_2\mapsto-j,e_3\mapsto k$ 作线性等距嵌入，把[§30.7 的正交八分球](https://github.com/the-omega-institute/trureturing-books/blob/e0fa824cf815d4315a0159c20b2ba1c3524b0fe2/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)放到这个二球上，作为[§30.12 中 $\mathcal Q_\Omega$ 的局部原胞](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/zh/ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)的一个带符号实现。给两路分配相同的终点时刻，再把沿第一路携带的切标架与沿第二路携带的切标架相比较，读数取决于两拍之间怎样接弧。

在单位圆球度规下，若相邻两点间走最短大圆弧，去回比较恰好绕过一个球面八分原胞。标架绕回时固定 $i$，将 $j\mapsto-k,\ k\mapsto j$，四圈完全复位。若每拍改沿门的主对数生成的匀角速率轨道，三点落在圆心 $c=(1-j+k)/3$ 的同一条纬圈上。短弧三角形沿该八分球的边界。纬圈只在三个整拍顶点接触这个八分球，拍间走出它所在的象限，但仍在同一大二球上。例如第一段的中点在上述有序基中的坐标为 $(2/3,2/3,-1/3)$。圆心高度为 $\|c\|=1/\sqrt3$，故该圈在单位二球上围出面积 $2\pi(1-1/\sqrt3)$。切平面的转角以圈计为 $\pm(1-1/\sqrt3)$，四圈之后仍有偏转。两种接法都可让两步路线每步用半拍，与一步路线同时到达。若两路沿各自相同形状的单段采用相同线速，则两步用时加倍。这里有理门给出精确端点，圆球联络与拍间运动律是两项明确的模型输入。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405585507)

<a id="mirror-arc-qomega-inside-equal-clock"></a>

**全程在闭八分胞内，逐段计时相同，能否重建路线？** `MODEL / ARGUED` 在[原胞的单位球面八分体](https://github.com/the-omega-institute/trureturing-books/blob/6b00bf5edbd2b203630f1a3a782369e8b0c23cac/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)中固定 $A=e_1,B=e_2,C=e_3$，各段以同一线速走最短大圆弧。对两段路线 $A\to v\to B$，有序长度 $\ell_1,\ell_2$ 给出 $v_1=\cos\ell_1,\ v_2=\cos\ell_2$。由单位范数与 $v_3\ge0$ 唯一确定 $v_3$，边界情形也包括在内。

`CERT` 三段时取 $m=(2,1,2)/3,\ n=(1,2,2)/3,\ n'=(2,2,1)/3$。比较 $A,m,n,B$ 与 $A,m,n',B$。两路各边两端的内积依序同为 $2/3,8/9,2/3$。从同一时刻以相同线速出发，首次转折地点和每次抵达时刻都吻合。所有内点的三个坐标均正，各段沿非负端点的归一化凸组合行进，始终在原胞内。从 $A$ 携带初始切向量 $B$，每段 $x\to y$ 施行圆球平行移动 $v\mapsto v-(v\cdot(x+y))(x+y)/(1+x\cdot y)$。在终点 $B$，两路的切向量分别是 $(-297,0,-304)/425$ 与 $(-15,0,-8)/17$。沿 $C$ 读取平方投影即可区分，为 $304^2/425^2$ 与 $8^2/17^2$。对这两个轴端点和闭八分胞里的最短弧，有序段长首次允许不同输运的最小段数为三。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406116183)

<a id="mirror-arc-qomega-full-frame"></a>

**一次门和两次门能把整副标架送到同一方向吗？** `MODEL` 从 $x=1$ 出发，直达用一枚 §38.18 门，绕行用两枚依次选择的门，允许重复与静止段。相邻带符号单位端点按覆盖球面短弧连接，输运三根有方向的相互正交切向量。`CERT` 在 $64^3=262144$ 个有序地址组合中，射影终点相同的有 $22528$ 个。用对径映射的微分 $-I$ 把标架放回同一终点比较，完整标架相同的恰有 $4960$ 个。若要求起点、中间点和终点三者两两正交，射影同端点的组合有 $3072$ 个，全部给出不同的完整标架。

`ARGUED` 这个计数有几何判据。设绕行经 $m$ 到达直达路的同一带符号终点 $y$。若三提升张成至多二维子空间，两路沿同一大圆，额外绕行整圈后标架复原；静止段也保持标架。若三提升独立，置 $p=x\cdot m,q=m\cdot y,c=x\cdot y$，取 $T_xS^3\cap\operatorname{span}(x,m,y)$ 内同一个初始单位切向量，沿两条路径分别平行输运。其两个终点像的夹角余弦 $A$ 满足 $1-A=\det G(x,m,y)/[(1+p)(1+q)(1+c)]>0$。若绕行到达 $-y$，取垂直于 $x,m,y$ 的一个有向法矢，各段输运均保留它，到终点作对径识别时它反向。三维有向标架的相对转动于是恰为半圈。全部 $10560$ 个异号终点组合如此，同号终点中也有 $288$ 个半圈。只记录转角，仍可能丢失提升的奇偶信息。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404248731)

<a id="mirror-arc-qomega-terminal-tangent"></a>

**同端点的两条路，可以只靠一根测向线分辨吗？** `MODEL` 设 $x,y$ 是两条正交端点射线的单位提升。出发时在 $[x]$ 取指向 $y$ 的切线，抵达 $[y]$ 时测它与切线 $[x]$ 的平方重叠。 `ARGUED` 用圆度规平行输运，直达时 $y$ 转成 $-x$，读数为 $1$。若经与两端都正交的单位中点 $m$，第一段上 $y$ 保持原方向，第二段上转成 $-m$，读数为 $0$。在任一端反转切线代表均不影响平方读数。 `MODEL` 从 $x=1$ 出发，使用[本章的双侧门](#mirror-arc-qomega-native-second-cut) $H_{a,b}(z)=u_a z\bar u_b$，其中 $u_a=(1+a_1\mathbf i+a_2\mathbf j+a_3\mathbf k)/2$（[《量子几何》早期版本 §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/20f9753ab890b93f730eaf55e4c30022eba1658d/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)）。 `CERT` 该门在左右符号恰有两位不同时，重复两次即走这样的折线。三个可能的终点射线合计 $8\binom32=24$ 个门地址，每个终点各有八个。 `ARGUED` 在[静态乘积度规下两只钟对齐的日程](#mirror-arc-qomega-orthogonal-clock-match)中，这项终点测量仍可分辨两条路。

`MODEL` 中点略有偏移时，设 $p=x\cdot m,\ q=m\cdot y$，按选定提升取两段短弧，要求 $p,q>-1$。圆球上的短弧 $a\to b$ 把切向量 $u$ 送到 $u-(u\cdot b)(a+b)/(1+a\cdot b)$。 `ARGUED` 连续代入两段，得到绕行与直达的方向内积 $A=1-(1-p^2-q^2)/[(1+p)(1+q)]$，仪器读 $A^2$。分子 $1-p^2-q^2$ 正是三射线的归一化格拉姆行列式。若 $|p|,|q|\le1/16$，则 $|A|\le(2/16+3/256)/(1-1/16)^2=7/45$。绕行读数至多 $49/2025$，直达读数为 $1$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403976185)

<a id="mirror-arc-qomega-closed-transport-spectrum"></a>

**走回同一点时，随身携带的标架平均转了多少？** `MODEL` 从十二条射影赫尔维茨射线中等概率选一条出发，每拍独立等概率选 §38.18 的一枚双侧门。让 $P$ 累加终点概率，让 $K$ 沿带符号短弧作圆度规平行输运再平均切向量。在每条射线选取单位四元数代表 $x$，切空间用有向正交标架 $(x\mathbf i,x\mathbf j,x\mathbf k)$。改用 $-x$ 时，按对径微分 $-I$ 变换整个标架。

::: {.theorem #thm-ou-hurwitz-transfer-checker title="整数表怎样校验有理矩阵" lean="D5/S3/Geometry/UnitQuaternions/HurwitzTransferKernel.certify_transfer"}
设 $B$ 是有限阶有理方阵，$C,D$ 是同阶整数方阵。若 $B=C$ 逐项成立，$C^\mathsf{T}=C$、$C^2=D$、$DC=20D-64C$，且 $C,D$ 的迹分别为 $t_1,t_2$，则 $B$ 对称，$B^3=20B^2-64B$，且 $(\operatorname{Tr}B,\operatorname{Tr}B^2)=(t_1,t_2)$。
:::

::: proof
把整数矩阵逐项嵌入有理数。有限行列乘积与对角和在嵌入下保持，因此可用 $C,D$ 分别代入 $B,B^2$。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-hurwitz-transfer-endpoint title="终点概率矩阵的三次恒等式" lean="D5/S3/Geometry/UnitQuaternions/HurwitzTransferKernel.endpoint_certificate"}
十二条射线的终点矩阵 $B_P=16P$ 对称，满足 $B_P^3=20B_P^2-64B_P$，且 $(\operatorname{Tr} B_P,\operatorname{Tr} B_P^2)=(24,288)$。
:::

::: proof
从每条起始射线枚举全部 $64$ 个门地址，按终点射线累计权重。把缩放后的权重及其平方填入整数表，应用上述校验。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-hurwitz-transfer-tangent title="切向输运矩阵的三次恒等式" lean="D5/S3/Geometry/UnitQuaternions/HurwitzTransferKernel.tangent_certificate"}
十二条射线各取三个切向坐标，所得 $36$ 阶矩阵 $B_K=32K$ 对称，满足 $B_K^3=20B_K^2-64B_K$，且 $(\operatorname{Tr} B_K,\operatorname{Tr} B_K^2)=(144,1728)$。
:::

::: proof
在每个门的带符号终点计算短弧输运，按代表的符号施加对径微分，再取目标标架的坐标。逐项求和与缩放给出 $B_K$ 的整数校验表。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-hurwitz-transfer-powers title="正步数的闭路迹" lean="D5/S3/Geometry/UnitQuaternions/HurwitzClosedTransferTraces.closed_transfer_traces"}
对任意整数 $n\ge1$，记 $s_n=16^n+2\cdot4^n$。则 $\operatorname{Tr}(B_P^n)=s_n$，$\operatorname{Tr}(B_K^n)=6s_n$。因此 $\operatorname{Tr}(P^n)=1+2\cdot4^{-n}>0$，$\operatorname{Tr}(K^n)=6\cdot2^{-n}\operatorname{Tr}(P^n)$，故 $\operatorname{Tr}(K^n)/\operatorname{Tr}(P^n)=6\cdot2^{-n}$，且 $\operatorname{Tr}(P^n)/12=(1+2\cdot4^{-n})/12$。
:::

::: proof
将三次恒等式乘以矩阵幂，再取迹。所得二阶递推和前两项的值确定全部正步数的迹。最后除去各自的缩放因子。 完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-hurwitz-transfer-spectra title="两个缩放矩阵的实谱重数" lean="D5/S3/Geometry/UnitQuaternions/HurwitzClosedTransferTraces.scaled_transfer_multiplicities"}
按实特征值 $0,4,16$ 排列，$B_P$ 的重数为 $(9,2,1)$，$B_K$ 的重数为 $(18,12,6)$。
:::

::: proof
对称性给出实正交对角化，三次多项式 $t(t-4)(t-16)$ 限定特征值。维数、迹与平方迹给出三个独立方程，分别解出两组重数。 完整证明由 Lean 内核检查。
:::

`ARGUED` 除去缩放因子，$P$ 的谱为 $1,1/4,0$，重数依次为 $1,2,9$。$K$ 的谱为 $1/2,1/8,0$，重数依次为 $6,12,18$。在各射线分别更换正交标架会使 $K$ 作分块正交相似变换，因此三次恒等式与谱对任意这样的标架均成立。每条路径保持切向量长度，在所有射线上取平方和范数时，平均场每拍至多保留原范数的一半。六个左右旋转场达到该界。

`ARGUED` 矩阵乘法按顺序拼接路径。从等概率的起点出发，令 $E_n$ 表示第 $n$ 拍结束时回到起始射线，允许较早经过该处。则 $\Pr(E_n)=\operatorname{Tr}(P^n)/12$。令 $R$ 为这条闭路的标架转动，条件平均迹为 $\mathbb E[\operatorname{tr}R\mid E_n]=\operatorname{Tr}(K^n)/\operatorname{Tr}(P^n)=6\cdot2^{-n}$。由 $\operatorname{tr}R=1+2\cos\phi$，一拍、两拍、三拍闭路的平均转角余弦分别为 $1,1/4,-1/8$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404330825)

<a id="mirror-arc-qomega-signed-tangent-blind"></a>

**给定射影样点和正格拉姆行列式，能确定终点的切线读数吗？** `MODEL` 沿用[终点切线实验](#mirror-arc-qomega-terminal-tangent)的普通四维欧氏点积。给定带符号的有理单位四元数 $a,b$，沿指定的提升短弧将切向量 $u$ 输运为 $T_{ab}u=u-(u\cdot b)(a+b)/(1+a\cdot b)$。分母为正时该式有定义。

::: {.theorem #thm-ou-terminal-bearing-law title="正交端点的有向切向比较与无向切线判据" lean="D5/S3/Geometry/UnitQuaternions/TerminalTangentBearing.terminal_tangent_bearing"}
设 $x,m,y$ 是有理单位四元数，$x\cdot y=0$，$p=x\cdot m>-1$，$q=m\cdot y>-1$。从切向量 $y$ 出发，分别沿直达弧和经 $m$ 的两段弧输运，记终端点积为 $A=(T_{xy}y)\cdot(T_{my}T_{xm}y)$，$D=(1+p)(1+q)$。三向量的格拉姆行列式 $G=1-p^2-q^2$ 满足

$$
\begin{aligned}
D(1-A)&=G,\\
D(1+A)&=(1+p+q)^2.
\end{aligned}
$$

若 $p=q=0$，则 $A=0$。无向切线读数 $A^2=1$ 当且仅当 $G=0$ 或 $p+q=-1$。若 $G\ne0$ 且 $|p|,|q|\le1/2$，则 $A^2=1$ 当且仅当 $p=q=-1/2$。
:::

::: proof
直达弧将 $y$ 送到 $-x$。把短弧输运式依次用于 $x\to m$ 和 $m\to y$，再与 $-x$ 作点积，通分得 $D(1-A)=1-p^2-q^2$。三向量的格拉姆矩阵按路径顺序有对角元 $1$，其余三对点积为 $p,q,0$，故行列式等于右端。用 $2D$ 减去右端得 $(1+p+q)^2$。因 $D>0$，前一缺差为零对应 $A=1$，后一缺差为零对应 $A=-1$。在满秩且两点积绝对值至多为半的窗口内，$p+q=-1$ 迫使两者均为 $-1/2$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-terminal-bearing-obstruction title="双侧门的射影样点不能确定无向切线读数" lean="D5/S3/Geometry/UnitQuaternions/TerminalBearingProjectiveObstruction.result"}
在上述有理短弧输运下，存在两条由原生双侧门各走两步的路线。它们从同一 $x$ 出发，到达同一带符号的正交终点 $y$，中点位于同一射影射线，两条路线的格拉姆行列式相等且为正，各段输运的分母均为正，而 $A^2$ 不同。
:::

::: proof
取 $x=1$、$y=\mathbf j$、$m=(-1,1,-1,1)/2$，坐标顺序为 $(1,\mathbf i,\mathbf j,\mathbf k)$。门地址 $(21,52)$ 经 $m$，门地址 $(59,41)$ 经 $-m$。代入双侧门作用可核对这两组带符号端点。第一条路有 $p=q=-1/2$，第二条有 $p=q=1/2$，故两者均有 $G=1/2$。代入 $A=1-G/D$，分别得有向读数 $-1$、$7/9$，平方后为 $1$、$49/81$。完整证明由 Lean 内核检查。
:::

`ARGUED` 门字的中间输出是第一枚门送出的 $m$ 或 $-m$，也是两段输运的接点。对接点 $w$，第二段短弧 $w\to y$ 的几何中点是归一化的 $w+y$。在覆盖球面上，第一条路每段转 $120^\circ$，第二条路每段转 $60^\circ$。若额外要求每段在实射影空间也最短，便选中第二条路。离散样点之外还须记录门之间选取的提升短弧。[两组门地址的左右卦符号与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404025436)

<a id="mirror-arc-qomega-midpoint-line-minimax"></a>

**只知道中点射影线时，终点切线读数能估多准？** `MODEL` 固定正交的带符号单位端点 $x,y$。观察者知道两个端点、完整中点射影线 $[m]$ 及[指定的短弧输运律](#thm-ou-terminal-bearing-law)。两种有理单位提升 $m,-m$ 都容许，且 $|p|,|q|<1$，其中 $p=x\cdot m$、$q=m\cdot y$。观察者须报告一个实数来估计实际的平方读数 $A^2$，以两种提升中较大的绝对误差计分。

`ARGUED` 记 $G=1-p^2-q^2$、$U=1+pq$、$S=p+q$ 及 $T=(1-p^2)(1-q^2)>0$。两种提升的分母 $U+S$ 与 $U-S$ 相乘为 $T$。将 $A_\pm=1-G/(U\pm S)$ 展开，得 $A_\pm=M\pm V$，其中 $M=1-GU/T$、$V=GS/T$。更换中点代表只会交换两个平方读数。设它们为 $a,b$，任何报告 $z$ 都满足 $|a-b|\le |a-z|+|z-b|$。取 $z=(a+b)/2$ 可使两端误差同时达到 $|a-b|/2$。因此对给定的中点射影线，最优报告为 $M^2+V^2$，最小的最坏绝对误差为 $|2MV|$。这一准则无需先验。若另设两种提升等概率，平方读数的均值也为 $M^2+V^2$，方差为 $4M^2V^2$。

`CERT` 对[双侧门的两条原生路线](#thm-ou-terminal-bearing-obstruction)，两个可能读数为 $1$ 和 $49/81$。报告 $65/81$ 到两端的误差均为 $16/81$。该数值限于这组观测数据。短弧公式与门反例有冻结证明，最优报告和误差界由上述两点估计推出。[有理复算与推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405569537)

<a id="mirror-arc-qomega-midpoint-radius-domains"></a>

**$16/81$ 在哪些观测下是最大误差？** `MODEL` 沿用[中点射影线观测](#mirror-arc-qomega-midpoint-line-minimax)。固定带符号的有理正交单位端点，允许中点的两种单位提升。记各自的平方读数为 $a,b$。最优报告的最坏绝对误差为 $|a-b|/2$。

`ARGUED` 先限于至少一种提升的终端切线与直达切线完全对齐的观测。若 $G=0$，两种提升的有向读数均为 $+1$。若 $G>0$，[冻结的输运恒等式](#thm-ou-terminal-bearing-law)给出 $p+q=\pm1$，于是 $u=pq=G/2>0$。由 $(p-q)^2\ge0$ 得 $u\le1/4$。两种输运的分母是 $u$ 和 $2+u$，有向读数分别为 $-1$ 和 $(2-u)/(2+u)\ge7/9$。因此该子类的最大误差为 $16/81$。等号恰在 $p=q=-1/2$ 或 $p=q=1/2$ 时成立。前者的所选提升读 $-1$，相反提升读 $7/9$，后者交换这两个读数。[原生门的两个地址对](#thm-ou-terminal-bearing-obstruction)实现了等号。[对齐子类的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405799702)

`ARGUED` 现在允许所有满足两种短弧提升均容许的有理中点。每个平方读数都在 $[0,1]$ 内，因为短弧平行输运保持切向量的单位长度。半差若等于 $1/2$，两个读数只能为 $0,1$。而一旦一个读数为 $1$，对齐子类的计算说明另一个至少为 $49/81$。故每一组观测的误差都严格小于 $1/2$。

取 $x=e_1$、$y=e_2$ 及 $m=(p,q,q,0)$，其中 $p=(1-2t^2)/(1+2t^2)$、$q=2t/(1+2t^2)$，参数 $t$ 取开区间 $(0,1/\sqrt2)$ 中的有理数。此时 $p^2+2q^2=1$ 且 $G=q^2$。两种有向读数化为 $1-(1-p)/(2(1+q))$ 和 $1-(1+p)/(2(1-q))$。沿 $t=1/k$、整数 $k\ge2$，它们分别趋于 $1$ 和 $0$。所以所有有理观测的误差上确界等于 $1/2$，且无法取到。端点 $t=0$ 令相反提升与 $x$ 对径，首段分母为零。参数区间的无理上端 $t=1/\sqrt2$ 给出 $p=0$、$q=1/\sqrt2$，落在有理族之外。趋近上确界使用的是下端序列。这个有理球面构造和极值界是作者从输运律推出的结论。[全域上确界与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405800452)

<a id="mirror-arc-qomega-midpoint-native-prior"></a>

**两拍都均匀抽门时，中点射影线究竟留下多少误差？** `MODEL` 从带符号的 $x=1$ 起步，两次独立、等概率地从 $64$ 枚原生双侧门中取一个地址，条件为终点恰是带符号的 $y=+\mathbf j$。观察者知道这个条件与中点射影线，门地址和中点提升的符号均隐藏。待估量是[终端切线的平方重叠](#thm-ou-terminal-bearing-law)。

`CERT` 在全部 $4096$ 个有序门字中逐一计算双侧门作用，再沿带符号的短弧输运切向量。恰有 $192$ 个门字抵达指定终点，占据十二条中点射影线。下表的计数均为同一条射线上的门字数。[有向读数的原计数](https://github.com/the-omega-institute/trureturing-requests/issues/1422#issuecomment-7404854722) · [逐射线有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406217035)

| 同类中点射线数 | 每条射线上各平方读数的门字数 |
| ---: | --- |
| $2$ | $0$ 出现 $32$ 次 |
| $4$ | $1/9$ 出现 $6$ 次 |
| $2$ | $1$ 出现 $32$ 次 |
| $4$ | $49/81$ 出现 $9$ 次，$1$ 出现 $1$ 次 |

`ARGUED` 在四条有歧义的射线上，均匀门字诱导的条件概率均为 $9/10$ 与 $1/10$。最小化期望绝对误差时，唯一的中位数是 $49/81$，每条这样的射线有条件误差 $(1-49/81)/10=16/405$。它们合计占 $40/192$，其余射线都可精确报告，故给定带符号终点后的最小平均绝对误差是 $2/243$。若以猜中平方读数计分，取每条射线的众数，在 $192$ 个门字上猜中 $188$ 个，正确率为 $47/48$。若观察者改按两种提升中的最坏误差计分，则[两点极小极大估计](#mirror-arc-qomega-midpoint-line-minimax)在同一条歧义射线上给出报告 $65/81$ 和误差 $16/81$。这些决策读数均由有限门字分组推出。

<a id="mirror-arc-qomega-closure-conditioning"></a>

**同样走四拍，中途要求回到起点会怎样？** `MODEL` 在[闭路标架的均匀抽门模型](#mirror-arc-qomega-closed-transport-spectrum)中从 $[1]$ 出发。 `CERT` $64^2$ 个有序双门中有 $384$ 个两拍闭路。按正实部旋量提升逐项追踪，其中 $240$ 个回到 $+1$，标架沿原弧折返；其余 $144$ 个到达 $-1$，识别对径端点后标架转半圈。半转轴有七条：三条坐标轴各出现 $32$ 次，四条体对角线各出现 $12$ 次。 `ARGUED` 于是按闭路条件取平均，恒等转动占 $5/8$，半转占 $3/8$。半转轴的加权单位投影平均为 $I/3$，所以一块两拍闭路的平均转动矩阵为 $I/2$。

`ARGUED` 若每个两拍块都须返回，独立抽取 $k$ 块并保留块间标架，乘积的平均迹为 $3/2^k$。若只在第 $2k$ 拍检验返回，可从[闭路平均谱](#mirror-arc-qomega-closed-transport-spectrum)恢复固定起点的读数。 `CERT` 直接由门表得 $16P$ 与 $(16P)^2$ 在每条射线的对角元依次为 $2,24$，$32K$ 与 $(32K)^2$ 在每条射线的三维对角块之迹依次为 $12,144$。 `ARGUED` 两个整数矩阵的三次递推把这种逐点恒定性延伸至所有正次幂，故固定射线的条件平均迹同样为  $6/4^k$。四拍时两个读数分别是 $3/4$ 与 $3/8$。 `CERT` 在四拍返回的路径中，第二拍也返回的仅占 $9/86$。 `MODEL` 检查已抽出的经典门地址，只保留在指定时刻返回的路径。入选路径带着截至检查时已经输运的标架继续前行。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404464865)

<a id="mirror-arc-qomega-midpoint-fidelity"></a>

**把观测切口放在哪里，能读回输运的方向？** `MODEL` 在带符号短弧 $x\to m\to y$ 的两段上各取弧长中点，得到射线 $u=[x+m]$、$v=[m+y]$。这里 $x,m,y$ 为单位提升，$x\perp y$，每段都有正长度，且两端不互为对径。置 $p=x\cdot m,\ q=m\cdot y$，要求 $-1<p,q<1$。

`ARGUED` 展开内积可得

$$\kappa(u,v)=\frac{(1+p+q)^2}{4(1+p)(1+q)},\qquad A=4\kappa(u,v)-1.$$

`MODEL` 在共同实标架中记录一条未受扰动路径的两个样点，或用可重复的同一带符号短弧日程分次制备两处样点。只需估计一个平方重叠值；用概率仪器时须重复制备。

`ARGUED` 它恢复的是同一根初始纵向单位切矢分别沿直达、绕行路抵达后的带符号内积 $A$。上文的两条原生门路径具有相同的起点、中间节点和终点射线，弧长中点的重叠却分别为 $0$ 和 $4/9$，恰好给出 $A=-1$ 和 $7/9$。若 $m$ 与两端皆正交，中点重叠为 $1/4$。在有理单位提升的这些例子中，直接相加就给出中点的有理齐次坐标。这个读数恢复了一个方向内积；完整标架和两只钟的日程还需要各自的数据。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404100575)

- <a id="mirror-arc-qomega-minimal-pair-probe"></a> [这两次调用可以用多简单的仪器判读？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-minimal-pair-probe) · [隐藏门查询](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-minimal-pair-probe) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-serial-three-query"></a> [只有一个持续演化的寄存器，几次调用能判准卦门奇偶？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-serial-three-query)</details>

- <a id="mirror-arc-qomega-relative-phase-zero"></a>[相对相位与实标架](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-relative-phase-zero)

<a id="mirror-arc-qomega-equal-clock-pell"></a>

**逐段时刻完全相同，终点切向量最多还能透露多少来路信息？** `MODEL / ARGUED` 沿用[三段同速实验](#mirror-arc-qomega-inside-equal-clock)，允许路线回访起点。取 $m=(s,r,s)$，其中 $s,r>0$，$2s^2+r^2=1$。比较 $A,m,A,B$ 与 $A,m,C,B$。两路有序内积均为 $s,s,0$。往返比较所围面积为 $\Omega=\pi/2-\delta$，$\delta$ 是三角形 $A,C,m$ 的面积。圆球三角形的半角公式给出 $\tan(\delta/2)=r/(1+2s)$。将两路的终点单位切向量用作等先验的纯量子射线，允许最优二元测量，单次误判率为 $(1-\sin\Omega)/2=r^2/((1+2s)^2+r^2)$。

取佩尔方程 $q^2-2p^2=1$ 的正整数解，令 $H=q^2+2p^2,\ s=2pq/H,\ r=1/H$。所有点都有有理单位坐标，误判率恰为 $1/(1+(H+4pq)^2)$。从 $(p,q)=(0,1)$ 迭代 $(p,q)\mapsto(3p+2q,4p+3q)$，前两次误判率分别为 $1/1682$ 与 $1/1940450$。该误差沿序列趋于零，每次试验中两条备选路线的钟表记录仍逐段完全相同。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406173761)

<a id="mirror-arc-qomega-chair-corner-purity"></a>

**Chair44 的 $56+8$ 与八标签密度矩阵可以怎样逐格对应？** `MODEL` 把加倍的七立方椅形骨架放进 $4\times4\times4$ 立方体，令缺失的粗角为 $111$。把细格坐标逐分量写成 $2h+\ell$，高、低两组三位均在 $G=(\mathbb Z/2)^3$。定义矩阵行列 $i=\ell,\ j=\ell\oplus h\oplus111$。这是双射。八个空格恰好对应 $i=j$，其余 $56$ 格恰好对应 $i\ne j$。每个粗角的八个细格都满足固定的差 $j=i\oplus s$。配址选定了角和坐标系；单砖的接触规则另由面上的几何给出。

`ARGUED` 对归一纯态取标签概率 $p_i=|\psi_i|^2$，则粗角 $s$ 所得矩阵元平方之和为 $c_s=\sum_i|\rho_{i,i\oplus s}|^2=\sum_i p_i p_{i\oplus s}$。因此 $\sum_s c_s=1$，占据区的权重 $1-c_0$ 等于完全去相干的纯度损失。各 Walsh 系数满足 $\widehat c(k)=\widehat p(k)^2\ge0$。但给定八个非负系数后还须检验纯态相容性。例如取 $c_0=1/2$，三个单位方向各为 $1/6$，其余为零。其 Walsh 谱按重数是 $1,2/3,2/3,2/3,1/3,1/3,1/3,0$。若它来自一个纯态，概率支撑中的任意两个不同标签必须是立方体的一条边。立方体无三角形，因而支撑至多有两个标签，只能产生一个非零边方向。若改为分别制备均匀分布在 $\{0,e_r\}$ 上的三种纯态，再把三次实验所得的角权重等权平均，就能得到上述数据。 若先取三个密度矩阵的平均 $\bar\rho$ 再对矩阵元取平方，结果则是 $c_0(\bar\rho)=1/3$，三个单位方向各为 $1/18$，总和为 $\operatorname{Tr}(\bar\rho^2)=1/2$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405817786)

<a id="mirror-arc-qomega-chair-spectral-inversion"></a>

**给定八个角权重，有理态幅还剩多少歧义？** `ARGUED` 取[椅形原胞的角权重](#mirror-arc-qomega-chair-corner-purity) $c_0=71/512$、其余七角均为 $63/512$。Walsh 变换在零频为 $1$，其余七频为 $1/64$。反演给出全部可能概率

$$
p_i=\frac{8+\sum_{k\ne0}\epsilon_k(-1)^{k\cdot i}}{64},\qquad \epsilon_k\in\{1,-1\}.
$$

每一项分子都是 $1$ 至 $15$ 之间的正奇数。七个符号给出 $128$ 个不同分布；任意非零标签平移都会改变至少一个非零频率的符号，因此模平移恰有 $16$ 类。取平方根都可得实纯态。

若进一步要求实射影态幅有有理代表，所有正概率之比都必须是有理平方，反过来也充分。在这些奇数中，只有 $1,9$ 是不同而有相同无平方因子部分的一对。八个相同奇数之和不可能为 $64$，故分子必为一个 $1$ 和七个 $9$。代入可验证小概率标签的八种位置都实现同一角权重。这样，有理射影条件把概率压到一个平移类；在每个固定位置仍有 $2^7$ 种模整体反号的实态幅符号选择。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405852223)

<a id="mirror-arc-qomega-two-face-order"></a>

**闭路返回同一点后，第二个八分球面还记得第一个面的次序吗？** `MODEL / CERT` 沿用[双侧门与圆球短弧](#mirror-arc-qomega-octant-arc-interpolations)。左右卦限 $(+,-,+),(-,+,+)$ 令三个带符号点 $1,i,j$ 循环，$(+,-,-),(-,-,+)$ 令 $1,i,k$ 循环。记两张面上的三边回路为 $X,Y$，每边都以相同线速走四分之一大圆。对起点 $1$ 的切标架，$X$ 给出 $i\mapsto j,\ j\mapsto-i,\ k\mapsto k$，$Y$ 给出 $i\mapsto k,\ k\mapsto-i,\ j\mapsto j$。初始切向量取 $i$，先走 $X$ 再走 $Y$ 得 $j$，先走 $Y$ 再走 $X$ 得 $k$。同样六拍、同样终点和两种面各一次，坐标测量可一次判定次序。

`CERT / ARGUED` 连选六次面有 $2^6=64$ 条路线，每条都是十八段短弧。此处 $64$ 计面序列，单拍双侧门地址另行编号。自单位标架出发，每轮分别左乘 $X,Y$，合并相同矩阵；长度 $0$ 至 $6$ 的可达标架数依次为 $1,2,4,7,10,11,12$。这两条回路的平行输运都对三条无向坐标轴作奇置换。在 $24$ 个保向带符号置换中，每个固定长度因此至多给出 $12$ 个标架，左乘 $X$ 为双射，达到 $12$ 后每轮都保持 $12$。从 $[1:2:3]$ 读完整几何射线可区分这 $12$ 个标架。从 $[i]$ 只读坐标射线时，第六层三种结果的计数是 $22,21,21$：若每步独立地等概率选择 $X$ 或 $Y$，回到 $[i]$ 的概率满足 $r_0=1,\ r_{n+1}=(1-r_n)/2$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406266061)

<a id="mirror-arc-qomega-octant-observer-purity"></a>

**原胞的 $56+8$ 个矩阵位置给出多大的去相干读数？** `MODEL` 把[六边形输运](#mirror-arc-qomega-rational-octant-hexagon)的两个切方向编码在八个标签中。沿用[固定素数的整圈抽样](#mirror-arc-qomega-octant-prime-clock)。六边形转角以圈计为无理数，故同一外尔论证给出极限均匀圆周角 $t$。取观察基中的两个正交单位列 $a,b$，终态为 $a\cos t+b\sin t$。所有圈走完才施去相干通道 $D_\eta(\rho)=(1-\eta)\rho+\eta\operatorname{diag}\rho$，$0\le\eta\le1$。若八个标签的概率为 $p_i$，纯度损失为 $S=1-\operatorname{Tr}D_\eta(\rho)^2=\eta(2-\eta)(1-\sum_i p_i^2)$。这里 $56$ 与 $8$ 分别计非对角与对角的有序位置。

`ARGUED` 在实正交观察基中令 $h_i=a_i^2+b_i^2$。平方概率的圆周平均是 $3h_i^2/8$。又因 $0\le h_i\le1,\ \sum_i h_i=2$，有 $1/2\le\sum_i h_i^2\le2$。完全去相干时，各实观察基的平均损失介于 $1/4$ 与 $13/16$。坐标基达到下界；取四行 $(1/2,0)$ 和四行 $(0,1/2)$、用两个四阶有理 Walsh 块补全，即达上界。对部分去相干，上述结果均乘 $\eta(2-\eta)$。

若观察者可用复幺正基，取八阶符号 Walsh 矩阵，全矩阵乘 $(1+\mathrm i)/4$，再将第二列乘 $\mathrm i$。前两列在每行等模且相对相位为正或负四分之一圈，故任意实圆周角均有 $p_i=1/8$。这个高斯有理观察基在 $\eta=1$ 时逐点读出 $7/8$；同一读数同时适用于短弧三角形与半拍六边形。$7/8$ 在此是一个具体观察操作的纯度损失。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405760775)

<a id="mirror-arc-qomega-hidden-first-hinge"></a>

**忘记第一个转折点后，终端标架和四个投影的迹能重建最后一次转折吗？** `MODEL` 在闭单位球八分区以共同常速沿短大圆弧行进，固定 $A=e_1$、$B=e_2$。观察者保留每段时长、出发与抵达时的整个切标架，以及按路线顺序排列的四个泡利投影之积的复迹。两个内点坐标均不存入记录。令 $P_u=(I+u\cdot\sigma)/2$，取 $\sigma_x\sigma_y=i\sigma_z$。要重建的是依次经过最后三个顶点 $u,v,B$ 的局部读数 $T=\operatorname{tr}(P_uP_vP_B)$。

`CERT` 取 $m=(2,1,2)/3$、$n=(2,2,1)/3$、$r=(1,2,2)/3$。比较 $(A,m,n,B)$ 与 $(A,n,r,B)$。各段端点点积依次均为 $(2/3,8/9,2/3)$。每条边从 $a$ 到 $b$ 的短弧旋量正比于 $(1+a\cdot b,a\times b)$，取正实部。把后走的因子左乘并归一化，两路得到同一个带符号的单位四元数 $(4,-1,-1,4)/\sqrt{34}$。逐边平行输运也给出同一切标架，出发基 $(e_2,e_3)$ 抵达时为 $((-15,0,-8)/17,(-8,0,15)/17)$。顺序乘四个泡利投影，两路的迹均为 $5/9-5i/36$。只乘最后三个，第一路得 $13/18+i/18$，第二路得 $29/36-i/12$。这些相同的全程记录因而容许两个不同的局部读数。[四元数、切向量与泡利矩阵的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406997003)

`MODEL` 若[记录首个转折点](#mirror-arc-qomega-inside-equal-clock)为 $m$，比较经 $n$ 或 $r$ 抵达 $B$ 的两条路线，计算给出末三投影迹的虚部为 $\pm1/18$。在这个实验中，观察者仅用下述滞后探测器的读数来判定转折符号，终端标架与四投影迹均不输入判别器。取有限正权归一化的有符号零点纵标窗 $\Gamma$，令 $F(t)=\mathbb E e^{it\Gamma}$。以概率 $q\in[q_0,q_1]\subseteq[0,1]$ 复用同一个纵标，否则独立重抽。在滞后 $t_j$ 处报告 $\operatorname{Im}(T)C_j(q)+e_j$，其中 $C_j(q)=q+(1-q)|F(t_j)|^2$，允许满足 $|e_j|\le\varepsilon_j$ 的一切误差组合。

`ARGUED` 两种转折的符号在所有许可读数下可辨，当且仅当某个 $j$ 满足 $\varepsilon_j<C_j(q_0)/18$。因 $C_j$ 随 $q$ 单调不减，该坐标保持符号。若每个坐标都未达严格条件，取 $q=q_0$，两路均可产生全零记录。举例取某个正零点纵标 $\gamma$ 以及 $-\gamma$，各赋权 $1/2$。于是 $F(t)=\cos(\gamma t)$，在 $\pi/(2\gamma)$ 与 $\pi/(4\gamma)$ 两处的平方模依次是 $0$ 与 $1/2$。取 $q_0=2/5$，误差阈值依次为 $1/45$ 与 $7/180$。若第一坐标误差半径恰为 $1/45$，则第二个半径必须严格小于 $7/180$。

<a id="mirror-arc-qomega-two-face-local-factor"></a>

**原胞闭路的计数正性与半线谱各自落在哪个量上？** `MODEL / CERT` 对[两张面上的回路](#mirror-arc-qomega-two-face-order)，在全部 $24$ 个定向坐标标架上取整数矩阵 $A_{h,g}=\mathbf1_{h=Xg}+\mathbf1_{h=Yg}$。以单位标架为起点迭代整数计数，长度 $n$ 回到单位元的条数乘 $24$ 就是 $\operatorname{tr}A^n$，因为右平移保持每条有向边。用 $1\le n\le24$ 的迹与牛顿恒等式复算得

$$
\det(I-uA)=(1-4u^2)(1-u^2)^5(1-u+2u^2)^3(1+u+2u^2)^3.
$$

例如 $n=2,4,6,8$ 时的迹为 $0,48,192,336$。

`ARGUED` 在指定时钟 $u=2^{-s}$ 下，末两个二次因子的根均有模 $1/\sqrt2$，所以有限闭路计数函数 $1/\det(I-uA)$ 的这些极点位于 $\Re s=1/2$。前两个因子另外给出 $\Re s=1,0$ 的极点。令 $Z_A(u)=\det(I-uA)^{-1}$。在零点附近有 $uZ'_A(u)/Z_A(u)=\sum_{n\ge1}\operatorname{tr}(A^n)u^n$，也即 $\log Z_A(u)=\sum_{n\ge1}\operatorname{tr}(A^n)u^n/n$。每个完整迹都数有标记起点的闭路，故非负。扣除实特征值的贡献，余项在奇数 $n$ 为零，在偶数 $n$ 为 $12\,2^{n/2}\cos(n\theta)$，其中 $\cos\theta=1/(2\sqrt2)$。因 $2\cos(2\theta)=-3/2$ 是非整数有理数，$e^{2i\theta}$ 为无限阶；余项在偶数指标中取负值的自然密度为一半。这个有限矩阵给出原胞自己的谱检验，[书中冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)涉及黎曼 $\zeta$ 函数的非平凡零点。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406324035)

<a id="mirror-arc-qomega-two-face-spin"></a>

**两条路线的终点切标架完全相同，旋量还能记住面序列吗？** `MODEL / CERT` 为[两个四分之一圈的切标架输运](#mirror-arc-qomega-two-face-order)分别选正实部的单位旋量 $x=(1+k)/\sqrt2,\ y=(1-j)/\sqrt2$。四次同类回路给出 $x^4=y^4=-1$，八次复原。两种各走两次、次序相反的分块乘积为 $x^2y^2=i,\ y^2x^2=-i$。二者的终点切标架均绕 $i$ 半转，十二段短弧的时钟也逐段相同。若以已校准的相干参考臂对读，并匹配动力学相位，这两个相对反号可一次分辨。在单独输出的密度矩阵中整体反号消去。

用整数四元数 $(1,0,0,1)$ 与 $(1,0,-1,0)$ 左乘，每步只除正公因数，保留符号。长度 $0$ 至 $8$ 的不同带符号提升数是 $1,2,4,7,11,16,21,23,24$；再作对径认同时，切标架数变为 $1,2,4,7,10,11,12,12,12$。所以首次出现同标架异号需四次回路。长度六时 $12$ 个标架中有 $9$ 个容许两种符号。若 $64$ 个面序列等概率，只给观察者完整终点标架，选出现次数最多的一个提升作答，两种提升并列时可任选其一，最优正确率为 $54/64$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406500265)

<a id="mirror-arc-qomega-two-face-elliptic"></a>

**两张八分球面给出的二次因子对应什么算术对象？** `ARGUED` 在[两面闭路的局部因子](#mirror-arc-qomega-two-face-local-factor)中，$X+Y$ 在基 $(i,j+k)$ 张成的整格上作用为 $B=\left(\begin{smallmatrix}0&-2\\1&1\end{smallmatrix}\right)$。考虑 $\mathbb F_2$ 上的曲线 $E_a:y^2+xy=x^3+ax^2+1$，$a=0,1$。仿射偏导同时为零只可能在 $(0,0)$，该点不在曲线上；无穷远点也是光滑点。计入无穷远点，$E_0$ 有四个点，$E_1$ 有两个点，其 Frobenius 迹分别为 $-1,+1$。由椭圆曲线的有限域点数公式，两曲线的 zeta 分子正是 $1+u+2u^2,\ 1-u+2u^2$。这里匹配的是特征多项式。

令 $D_n=\det(I-B^n)=\#E_1(\mathbb F_{2^n})$。由 $t_0=2,\ t_1=1,\ t_{n+2}=t_{n+1}-2t_n$ 得 $D_n=2^n+1-t_n$。若 $n\mid m$，矩阵几何级数给出 $D_n\mid D_m$。反过来看，$D_9=518$，$D_{12}=4144=8D_9$，但在同一代数闭包里，这两个有理点群的交集只有 $D_3=14$ 个点。素数 $37$ 同时出现在两个群阶中：模 $37$ 的 Frobenius 特征值 $9,29$ 的乘法阶分别为 $9,12$。这样，知道群阶能否整除，与知道两次观察共同保留哪些方向，给出的信息量不同。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406374302)

<a id="mirror-arc-qomega-six-observer-windows"></a>

**只允许在部分时刻留存记忆，什么时候能读回全部 $64$ 条路线？** `MODEL` 在[六次等概率择面](#mirror-arc-qomega-two-face-spin)中，初态已知，终点必读。中途可在一圈完成后保存实际路线的精确切标架。这里记录经典标架，并假定记录动作不扰动后续输运。观测策略可以用拍号和此前记录选择下次读取时刻。它不能回读跳过的状态，也没有随路径变化的额外信号。另设一种理想读法，已知初始旋量和提升的符号约定，并在实际路线的每个所选时刻读出带号旋量。相邻两次记录 $g,h$ 决定间隔中的回路乘积 $hg^{-1}$。

`ARGUED / CERT` 长度二的四个乘积互异，长度三却有 $xyx=yxy=(k-j)/\sqrt2$，连旋量符号也相同。设当前读取时刻为 $t$（已知初态计为 $t=0$），下次读取时刻为 $u$。若 $u-t\ge3$，就可在同一前缀后分别接 $xyx$ 与 $yxy$，再接相同字母直到此次读取。下次读数相同，之后取相同后缀，策略的全部读数和选择也相同。故保证逐词正确的每一分支上，两个读数间至多两圈。该条件也足够，标架与理想带号旋量都可逐段解码。在第 $2,4$ 圈各记一次，再读取第 $6$ 圈的终态，就能恢复全部单词；这是恰用两个中途窗口时唯一可行的时刻组合。若只在第 $a=1,2,3,4,5$ 圈记一次，分别有 $22,40,49,40,22$ 种完整标架记录对，带号旋量则有 $32,44,49,44,32$ 种记录对。每个词等概率，最优猜对整条路线的概率等于记录对数除以 $64$，两种读法只开一个窗均在第 $3$ 圈取得 $49/64$。若把每次读数缩减成初始方向 $[i]$ 的坐标射线，则从任何一条坐标射线开始，$XX$ 和 $YY$ 都将其送回同一条无向坐标射线。把这两个块接在同一前缀后，自适应策略也必须逐圈读取。每条轴在 $X,Y$ 下的下一条轴都不同，逐圈读取也确实足够。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406838093)

<a id="mirror-arc-qomega-operational-unit-budget"></a>

**有理单位圆预算能用同一装置的两种读数检验吗？** `MODEL / ARGUED` 在[六拍相干出口](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-coherent-word-recombination)保留终点标架指针，并给两种旋量附加纯标记 $(1,0),(s,d)$，其中 $s,d\ge0,\ s^2+d^2=1$。第一种实验相干制备路径，留下标记，出口概率为 $P_{\rm port}=(78-17s)/1024$。第二种实验发送一个等概率隐藏词，读取同一标架和标记。两个纯标记的密度之差有特征值 $\pm d$，迹距离为 $d$。完整词的最优恢复率因而为 $P_{\rm word}=(12+9d)/64$。直接可检验的关系是

$$
\left(\frac{78-1024P_{\rm port}}{17}\right)^2+
\left(\frac{64P_{\rm word}-12}{9}\right)^2=1.
$$

取 $\nu\in\mathbb Q\cap[0,1]$，将[赤道时空预算](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)的两个有理坐标标定为此装置的重叠度和可分辨度，即 $s=(1-\nu^2)/(1+\nu^2),\ d=2\nu/(1+\nu^2)$。$\nu=1/2$ 时，两个概率精确为 $339/5120$ 和 $3/10$。扫描相对相位 $\theta$ 时，出口率为 $(78-17s\cos\theta)/1024$。条纹可见度 $(P_{\max}-P_{\min})/(P_{\max}+P_{\min})=17s/78$，除以仪器因子 $17/78$ 即恢复 $s$。这里 $s$ 是由复合端口读回的标记重叠度，$d$ 是标记的可分辨度。对全部条件标记都可读的纯态装置，上式取等；若另有不可读的标记自由度，丢弃它们会使可分辨度至多维持原值，左边可降到 $1$ 以下。若要再把 $s$ 读作钟的固有时速率，需要指定钟与标记之间的耦合。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406948511)

<a id="mirror-arc-qomega-rectangular-proper-clock"></a>

**若把单位预算的第一项同时当作钟速和相干重叠，需要怎样的钟？** `MODEL / ARGUED` 在[两种可校准的读数](#mirror-arc-qomega-operational-unit-budget)中写 $s=(1-\nu^2)/(1+\nu^2)$。另设轴上钟在实验室时段 $T$ 内积累固有时 $T$，被比较的钟积累 $Ts$，钟差为 $\delta=T(1-s)$。固定能隙 $\hbar\omega$ 的平衡双能级钟给出重叠模 $|\cos(\omega\delta/2)|$。近零钟差时损失为二次，而目标 $1-s=\delta/T$ 为一次。一般地，固定频率分布若有有限方差 $\sigma^2$，重叠模为 $1-\sigma^2\delta^2/2+o(\delta^2)$。

在周长 $2T$ 的圆上用宽度 $T$ 的归一化矩形记忆窗，平移 $0\le\delta\le T$ 就给出重叠 $1-\delta/T$。单个有理参数也有有限版本。这里选取[归一化二分时钟尺度](#mirror-arc-qomega-scale-resolved-clock)校准无量纲展度 $\nu=2^{-L}$。第 $L=3$ 层给出 $\nu=1/8$，对应重复时差 $\delta=2T/65$，在 $130$ 个格点的环上给连续 $65$ 个格点等振幅，每次移动两格。相邻窗重叠为 $63/65$，正是所需的 $s$。连续应用这个钟差会走遍 $65$ 个偶平移窗，它们线性无关。事实上，第 $2j$ 格起始的未归一化窗作循环一阶差分，得到 $\delta_{2j}-\delta_{2j+65}$；每个正项各占一个独有的偶格。因此重现全部这些带符号内积至少需要 $65$ 维。只比较初态和第一次平移时，两态在二维已能实现。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407053176)

<a id="mirror-arc-qomega-clock-fidelity-compression"></a>

**只保留两两保真度，六十五个时钟态能否装入六十四维？** `ARGUED` 对[移动两格的矩形钟](#mirror-arc-qomega-rectangular-proper-clock)，设原 Gram 矩阵为 $G_{ij}=g_{j-i}$，其中 $g_\ell=1-2\min(\ell,65-\ell)/65$，下标模 $65$。改变循环矩阵第一行中滞后 $1$ 的相位为 $\alpha$，滞后 $64$ 的相位为 $-\alpha$。所有保真度和对角元保持原值。$\alpha=0$ 时矩阵正定；$\alpha=\pi$ 时，行列 $0,1,3$ 的主子式为 $-904964/274625$。由最小特征值连续性，途中存在一个半正定且奇异的矩阵。它给出至多 $64$ 个复维度的单位态实现。循环平移保持内积，因而由同一幺正算子推进各态，第 $65$ 次回到原位。

要检验遗漏的相位，可把任意候选循环 Gram 矩阵的第一行写成 $g_j e^{i\phi_j}$。若 $1\le j\le32$ 的三态组 $(0,1,j+1)$ 都有原来的正实巴格曼乘积，就有 $\phi_{j+1}=\phi_1+\phi_j\bmod2\pi$。由 $\phi_{33}=-\phi_{32}$ 得 $65\phi_1=0\bmod2\pi$。于是所有相位都可由逐态调整整体相位消去，秩必须为 $65$。这给出两类观察任务的具体界限：全套两两保真度已有较小复空间的实现，补测这 $32$ 个三态相位则可排除该压缩。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7407137045)

## 对照黎曼零点的校准

[已冻结的黎曼猜想定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)给出非平凡零点的临界线位置。下面的闭弧测量指定如何将这些零点用于滤波。

<a id="mirror-arc-qomega-rh-central-filter"></a>

**用临界线上的零点给三个轴定标，穿喉还能留下一项与零点窗口无关的读数吗？** `MODEL / ARGUED` 在[中央子三角形](#mirror-arc-qomega-central-throat-berry)的同一组有向整代表上，应用[本书引入的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)。在有限个非实非平凡零点上选取共轭对称的正权，总和归一为 $1$。令 $z_\rho=(\rho-1)/\rho$，由 $\operatorname{Re}\rho=1/2$ 有 $|z_\rho|=1$。沿三轴循环置换 $P$，我们选定一种测量：把 $v$ 与其带零点相位的循环副本相加，测量各窗口能量的平均值。于是

$$
F_\rho=I+z_\rho P,\qquad K=\sum_\rho w_\rho F_\rho^*F_\rho=(2-t)I+tJ,\qquad t=\sum_\rho w_\rho\operatorname{Re} z_\rho .
$$

共轭配对消去虚部，$P+P^\top=J-I$。轴线 $(1,1,1)$ 上的特征值为 $k_\parallel=2+2t$，其正交平面上的特征值为 $k_\perp=2-t$。写 $\rho=1/2+i\gamma$，则 $\operatorname{Re}z_\rho=(\gamma^2-1/4)/(\gamma^2+1/4)$。首个正纵标满足 $14<\gamma_1<15$，故所选窗口内每个零点都有 $|\gamma|>1/2$。于是 $0<t<1$ 且 $k_\parallel>k_\perp>0$。[首个零点的严格区间](https://flintlib.org/doc/acb_dirichlet/zeta-zeros.html)权重和相位的接法是本测量的额外选择。

用 $C^n=(I+P)^n$ 连走 $n$ 个中央分支。在轴线上每步长度加倍，在正交平面上每步保长，且 $K$ 在各空间均为标量。故拉回的两项特征值变为 $4^n k_\parallel,k_\perp$。以 $c_n$ 表示新三个角方向中任意一对在该度规下的归一化**有符号**内积，则

$$
c_n=\frac{4^n k_\parallel-k_\perp}{4^n k_\parallel+2k_\perp},\qquad
\frac{1+2c_n}{1-c_n}=4^n\,\frac{1+2c_0}{1-c_0}.
$$

同一个零点窗口、同一组正向射线代表，在单帧三个中央分支前后各测一次，上式的两个比值相除精确得到 $64$。转移矩阵与选定的正定谱核给出这项跨层校准。对这些有向代表，每个整数 $n\ge0$ 都有 $4^n k_\parallel>k_\perp$，故 $c_n>0$。若仪器只测平方保真度 $f_n=c_n^2$，可取正根 $c_n=\sqrt{f_n}$ 恢复内积。零点谱在此提供内积，两种几何能否产生同一时钟或场方程仍需相应动力学。

<a id="mirror-arc-qomega-prime-root-copy-count"></a>

**黎曼零点选出的切向何时显出两路之差？** `MODEL` 采用[隐藏切向的两条八分球输运](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-tangent-onset)。独立于零点，从四面体旋转群的十二个元素中等概率抽取一次隐藏的末端旋转，同一批全部副本共用该旋转和零点。从 $0<\gamma\le T$ 的零点纵坐标按重数等概率取样，令初始切向的平方分量差为 $X=\cos(\gamma\log x)$。

`ARGUED` [已冻结的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)给出单位相位 $x^{\rho-1/2}$。令 $N(T)$ 为这些零点的总数，固定素数 $p$ 及 $x=p^{1/d}$。对奇数 $d\ge3$，两路平均密度之差乘以 $N(T)/T$ 后，首个非零极限出现在 $2d$ 份副本。原因是 $t$ 份的每个路径差系数都是 $X$ 的奇多项式，次数至多 $\lfloor t/2\rfloor$；定底数兰道公式只在 $x^k$ 为整素数幂时留下主项。首次命中的谐波是 $k=d$。此时令 $C=(1+X)/2$，$S=1-C$，在两个坐标轴上分别读出 $2d-2$ 个与两个泡利分量。取两路之差为 $(C^{d-1}S-CS^{d-1})/3$，第 $d$ 次谐波系数为 $-1/(3\cdot4^{d-1})$，所得极限为 $\log p/(6\pi\sqrt p\,4^{d-1})$。对偶数 $d\ge2$，所有奇次谐波都错过整素数幂，每个固定副本数的同尺度极限均为零。有限高度仍可出现偏差。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398076858)

<a id="mirror-arc-qomega-six-prime-same-spectrum"></a>

**读遍黎曼零点相位上的标量强度，能重建八槽密度态吗？** `MODEL` 用六个素数 $p\in\{2,3,5,7,11,13\}$ 编址，令 $B$ 为被翻转的素数集。在这组指定制备中，八个整数振幅 $a_j$ 依次取自多项式

$P_B(z)=(1+4z)\prod_{p\notin B}(1+pz)\prod_{p\in B}(p+z).$

`ARGUED` 当 $|z|=1$ 时，$|1+pz|^2=|p+z|^2=1+p^2+2p\operatorname{Re}z$。所以 $64$ 个地址在整个单位圆上给出同一条正强度谱，包含书中经典 RH [@thm-ou-ch03-imported-rh] 对每个非平凡零点 $\rho$ 给出的相位 $z=x^{\rho-1/2}$（$x>0$）。

`CERT` 共同平方范数 $D=\sum_j a_j^2=67882926404$。

`MODEL` 制备为秩一密度矩阵 $aa^\ast/D$。相位探头投影到 $(1,\bar z,\ldots,\bar z^7)/\sqrt8$，每个槽的探头振幅模方均为 $1/8$。在槽基底中对每个地址采用同一 $0\le\eta\le1$，将非对角元乘以 $1-\eta$。

`ARGUED` 探头命中率 $(1-\eta)|P_B(z)|^2/(8D)+\eta/8$ 仍对所有地址相同。换一个读数，零号槽概率为 $(\prod_{p\in B}p)^2/D$，素因子分解就能恢复六个开关。

`CERT` 完全去相干后的线性熵 $1-\sum_j a_j^4/D^2$ 也恰有 $64$ 个不同值。这两个端点的数值近似为 $0.57131$ 和 $0.61336$（`NUM`）。恢复概率需要重复制备；这给出谱读数等价而内部概率可区分的具体样本。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7398813859)

- <a id="mirror-arc-qomega-prime-word-phase-slope"></a> [把六个素数开关串起来，观察者能还原哪些动作？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-word-phase-slope) · [谱采样与带符号的输运](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-word-phase-slope) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-spectral-centroid-map"></a> [黎曼零点的谱正性怎样传到原胞？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spectral-centroid-map) · <a id="mirror-arc-qomega-spectral-octant-holonomy"></a> [同端点的两条路，钟差和输运是否随零点谱一起变化？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spectral-octant-holonomy) · <a id="mirror-arc-qomega-clock-transport-inverse"></a> [只看钟差和输运，能找回原胞的度量吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-clock-transport-inverse) · <a id="mirror-arc-qomega-zero-phase-coherent-sampling"></a> [正零点的相位能采样多少个实振幅？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-zero-phase-coherent-sampling) · <a id="mirror-arc-qomega-positive-zero-octant-rule"></a> [最早用哪几个零点就能把三根相位轴调回正交？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-zero-octant-rule) · <a id="mirror-arc-qomega-positive-eight-phase-rule"></a> [八个系数可以读出之后，何时能把它们的距离也精确还原？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-eight-phase-rule) · <a id="mirror-arc-qomega-positive-sixtyfour-rule"></a> [扩大到六十四个独立实振幅](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-sixtyfour-rule)</details>

<a id="mirror-arc-qomega-klein-eight-octant-curvature"></a>

**八枚球面八分胞能把正曲率一直带过克莱因接缝吗？** `MODEL` 取单位球面上的八个三直角三角形，将完整边两两等距缝合，要求所得闭曲面为克莱因瓶。

`ARGUED` 每面有三个角，每边由两面侧关联计数，故有八个面、十二条边。欧拉示性数为零，给出四个顶点。若顶点 $v$ 会合了 $q_v$ 个直角，按重数计数，则 $\sum_v q_v=24$，顶点角亏为 $d_v=2\pi-q_v\pi/2$。八个面的球面角盈合计 $4\pi$，四个顶点的角亏合计 $-4\pi$，至少一处 $d_v\le-\pi$。这个上界可以达到。

`MODEL` 在夹角为 $60^\circ$ 的整数格基下，按 $(u,v)\mapsto(u+2,v)$ 和滑移反射 $(u,v)\mapsto(-u-v,v+2)$ 识别三角网格，再把每个三角面赋成同样的球面八分胞。

`ARGUED` 四个顶点周围各成一圈六个直角，每处角亏恰为 $-\pi$。用原度量在每面细分出 $64$ 胞，旧顶点的角亏仍在。绕这些顶点之一收缩一条小圈，有向切矢的平行输运趋向半圈旋转；若只保留无向切线，这个半圈读成恒等。面内满秩三点的格拉姆行列式为正，与顶点有负角亏可以同时成立。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-klein-three-axis-cover"></a>

**在每个八分胞都能轮换的三根轴，沿接缝走完还能轮换吗？** `MODEL` 对[四个六角顶点的克莱因拼接](#mirror-arc-qomega-klein-eight-octant-curvature)，在三角格坐标中，滑移的线性部分为 $J(u,v)=(-u-v,v)$，所有覆盖变换的线性部分只有 $I,J$。一个面内轮换三角点的旋转，其线性部分为 $R(u,v)=(-u-v,u)$ 或 $R^{-1}$。

`ARGUED` 面上三点的像确定相邻三角面的像，逐边延拓就确定整个提升。旋转若能作用于全局网格，就必须把覆盖变换共轭为覆盖变换。然而 $RJR^{-1}(u,v)=(v,u)$，不在上述两者之内。沿反向滑移缝追踪三族无向格边，会发现它固定水平方向而对换另外两族。这里读的是组合边标记。

再问一个连通有限覆盖至少要记住几份原网格，才允许固定一面并轮换其三角点。带滑移的覆盖仍有上述障碍。去掉滑移得到定向双覆盖，其平移格为 $L=2\mathbb Z\times4\mathbb Z$。若子格 $L'\subseteq L$ 在 $R$ 下稳定，每个 $(u,v)\in L'$ 的 $v$ 被四整除，转过一次后纵坐标变为 $u$，也被四整除。因此 $L'\subseteq4\mathbb Z^2$。取等号即可，仿射旋转 $z\mapsto Rz+(1,0)$ 确实循环标准三角形的三个顶点。此格在定向双覆盖的平移格内指数为二，故最小覆盖次数为四，共含 $32$ 个球面三角形。这个最小值属于给定拼接以及保持面网的作用。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400112884)

<a id="mirror-arc-qomega-clifford-klein-descent"></a>

**一条克莱因腰面能保留哪些双侧旋子门？** `MODEL` 将单位四元数写作 $q=z+w j$，取克利福德环面 $|z|=|w|$。

`ARGUED` 右乘 $j$ 把 $(z,w)$ 送到 $(-w,z)$，两次作用给出对径变换。它在环面上自由交换两圆周的方向坐标。用 $\langle j\rangle$ 作商得到一条嵌入的平坦克莱因腰面，其定向双覆盖正是 $\mathbb{RP}^3$ 中的射影环面。这个四阶识别明确给出附加的喉道操作。对 §38.18 的门 $q\mapsto a q\bar b$，在右商空间 $S^3/D$ 上执行一步需要 $bD\bar b=D$。

`CERT` 八个右旋子均将 $j$ 轴送到 $i$ 或 $k$ 轴，所以全部 $64$ 个一步门都改变固定的喉道轴。在定向双覆盖所在的射影三维空间中，$64$ 门仍两两可分。

`MODEL` 若把右侧的识别扩大到四元数群 $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$，所有门都能在同一三维商空间中执行。

`CERT` 此时八个右旋子只占两个陪集，$64$ 个地址给出 $16$ 个不同映射，每个映射有四个地址。

`ARGUED` 原环面的像仍为嵌入的克莱因瓶，各门可将它送到另一条腰面。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402751414)

<a id="mirror-arc-qomega-rational-cone-polygon"></a>

**只读有限个有理态，也能识别接缝吗？** `MODEL` 在[四个六角顶点的拼接](#mirror-arc-qomega-klein-eight-octant-curvature)中，沿顶点每条出边在同一半径处取点，取 $\cos r=24/25$、$\sin r=7/25$。用短大圆弧连接相邻取样点。在面内普通点分四个直角扇区作同样的操作，得到四边形；在接缝顶点得到六边形。

`ARGUED` 每边的端点点积均为 $(24/25)^2$，以相同弧速走一周，六边形和四边形用时之比为 $3:2$。每个顶角为直角的小三角形面积 $\omega$ 满足 $\tan(\omega/2)=(1-\cos r)/(1+\cos r)=1/49$，故切矢转动的相位为 $z=(1200+49i)/1201$。四边形的输运为 $z^4$，六边形加上接缝的负半圈角亏后为 $-z^6$。两者相对输运为 $-z^2=(-1437599-117600i)/1442401$。即使最后把切矢视作无向直线，相对相位的平方仍与 $1$ 有别。

`CERT` 逐边以有理旋转矩阵实施平行输运，再缝回初始坐标片，可独立复算此数。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-klein-clock-cone"></a>

**保留一条无向切线的观察者，在有限半径还能看见接缝吗？** `MODEL` 在[八胞拼接](#mirror-arc-qomega-klein-eight-octant-curvature)中，围住 $q$ 个直角相会的顶点，取完全落在该锥形坐标片内的等距圆，半径为 $r$。选定圆盘的局部定向，沿圆盘的正向边界绕行。令 $k=q/4$，把周长、所围面内曲率积分及有向输运角都除以 $2\pi$，分别记为 $\ell,a,h$。

`ARGUED` 圆周方向的角域宽度为 $2\pi k$，故 $\ell=k\sin r$、$a=k(1-\cos r)$。加上接缝角亏 $1-k$，得到输运角的实数代表 $h=1-k\cos r$。若记住这一提升，恒等式 $\ell^2+(1-h)^2=k^2$ 可从两个读数恢复 $q$。以单位弧速绕行时，周长亦给出用时。

`ARGUED` 选 $\cos r=24/25$、$\sin r=7/25$，在面内普通点周围测得 $(\ell,a,h)=(7/25,1/25,1/25)$；在六角会合处测得 $(21/50,3/50,-11/25)$。同半径的两只钟用时之比为 $3:2$（接缝比普通点）。有向切矢的输运相差 $-12/25$ 圈，读无向切线取模半圈后仍差 $1/50$ 圈。随圆收缩，这项无向差异才趋于零。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400027640)

<a id="mirror-arc-qomega-prime-cube-density-clocks"></a>

**八个卦限共享一个零点时钟，与三轴各用一个时钟，能分辨吗？** `MODEL` 给八个三位标签 $u$ 配地址 $a_u=2^{u_1}3^{u_2}5^{u_3}$，先等幅叠加。

`ARGUED` 用本书的经典 RH [@thm-ou-ch03-imported-rh] 取得单位相位。记 $C_T(x)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x)$，正纵坐标按重数计。

`MODEL` 共享时钟从带正负号的配对纵坐标中均匀独立抽取 $\gamma,\gamma'$，给振幅乘上 $a_u^{i(\gamma-\gamma')}$。独立时钟对每根素数轴重新抽取一对。

`ARGUED` 平均后，两种制备的八个对角元均为 $1/8$。若两标签相差一个、两个、三个位，分别有 $24,24,8$ 个有序非对角元。相差一位时，两种实验给出同一个元。相差多位时，共享时钟保留系数为 $C_T(a_u/a_v)^2$，独立时钟为各变动位 $C_T(p)^2$ 的乘积。定底数兰道公式只给素数幂留下首项；多位变动的地址比及其倒数都不可能是正整数素数幂。两种密度矩阵的纯度余量 $\operatorname{Tr}(\rho_T^2)-1/8$ 乘以 $(N(T)/T)^4$，因而均趋于 $\frac18\sum_{p\in\{2,3,5\}}(\log p/(2\pi\sqrt p))^4$。

`MODEL` 若改制备两个标签 $000,110$ 的等幅叠加并投影回初态。

`NUM` 前十万个零点给出的计算返回率约为 $0.500000000131$ 和 $0.50000975946$。

`CERT` 对同一份有限零点表作区间计算，两项返回率的区间互不相交。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400031705)

<a id="mirror-arc-qomega-joint-seam-zero-detector"></a>

**若只交付一个末态，素数时钟还能分辨接缝吗？** `MODEL` 把[有理多边形](#mirror-arc-qomega-rational-cone-polygon)的有向切矢输运相位写入[八卦限密度矩阵](#mirror-arc-qomega-prime-cube-density-clocks)的一个相干分支，以另一个分支作参考。取等幅的两地址 $000,110$，以相等先验选择普通点四边形或接缝六边形，不把边数和用时交给观察者。

`ARGUED` 两条路线的末态仅在非对角元的相位上有别。该元的模为 $r/2$，相位分别为 $U_4=z^4$、$U_6=-z^6$，其中 $z=(1200+49i)/1201$。两末态之差的特征值为 $\pm r|U_4-U_6|/2$。沿正负特征空间测量，单次最优辨路率为 $1/2+r|1+z^2|/4=1/2+600r/1201$。共享零点时钟给 $r=C_T(6)^2$，两素数独立取样则给 $r=C_T(2)^2C_T(3)^2$。经典黎曼猜想的冻结定理 [@thm-ou-ch03-imported-rh] 给出非平凡零点均在临界线上。由定底数兰道公式，前者超出随机猜测的部分为 $O(T^{-2})$，后者乘以 $(N(T)/T)^4$ 后趋于正数 $600(\log 2\,\log 3)^2/(1201\cdot6(2\pi)^4)$。

`NUM` 前十万个零点给出的计算辨路率分别约为 $0.500000000131$ 和 $0.50000975134$。把切矢输运写成地址相位是本次实验指定的耦合。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7400222711)

- <a id="mirror-arc-qomega-optimal-prime-launch-qubit"></a> [即使针对素数时钟重新选择记忆态，最困难的起步方向对还剩多少相干增益？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-optimal-prime-launch-qubit) · [素数相位接收器与地址滤波](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-optimal-prime-launch-qubit) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-exact-prime-launch-qubit"></a> [在强去相干区，最优起步记忆能否精确写出？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-exact-prime-launch-qubit) · <a id="mirror-arc-qomega-prime-path-phase-bit"></a> [读回原胞奇偶性时，保存零点相位的哪一位最直接？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-path-phase-bit) · <a id="mirror-arc-qomega-matched-filter-prime-bias"></a> [内部参考滤波器的命中强度处处非负，其零点平均相对圆周均值偏向哪一侧？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-matched-filter-prime-bias)</details>

<a id="mirror-arc-qomega-rh-shared-orientation"></a>

**同一个素数相位能穿过多少次细分？** 在正零点纵坐标 $0<\gamma\le T$ 中按重数均匀抽样，取 $z=\cos(\gamma\log p)$。以 $(1+z)/2$ 为胞内旋量输运取正方向的概率。这条耦合规则是本实验的输入。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与[附录 C.1 的兰道公式](appendix-c.md)给出各固定素幂谐波的平均。在同一赤道旋量依次穿过面积为 $A_f$ 的各胞时，记 $F(z)=\prod_f(\cos A_f+i z\sin A_f)$。所有胞共享同一零点、各自独立抽方向，所得相干因子为 $\mathbb EF(z)$；若逐胞重新抽零点与方向，则为 $F(\mathbb Ez)$。在每一胞上，两种制备给出的单次方向分布完全相同。沿用前述先验各半的路线辨别实验，末次测量的最优正确率为 $1/2+|1-c|/4$，其中 $c$ 为相干因子。对前十万个正纵坐标、$p=2$ 和实际 $64$ 胞，两种读数为 $0.630127$ 与 $0.523395$。当素数相位趋于均匀、最大子胞面积趋于零而面积和保持 $\pi/2$ 时，共享零点保留 $c=J_0(\pi/2)$，独立重抽给出 $c=1$，正确率分别趋于 $0.631999696$ 与 $1/2$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7402669875)

<a id="mirror-arc-qomega-native-prime-probe"></a>

**素数输入怎样改变一拍与两拍的返回率？** `MODEL` 沿用[一拍与两拍实验](#mirror-arc-qomega-native-second-cut)的固定双射 $b=\pi(a)$，各标签共享正实部旋量的相位约定。制备各卦概率 $p_a=(1+\lambda a_1)/8$ 的纯态，在同一受控门相干作用一次或两次后，把系统投影回其制备射线。写 $D=\sum p_a(a-b)$、$C=\sum p_a(a\times b)$。`ARGUED` 两次实验的返回概率之差为 $\Delta=P_1-P_2=-D\cdot C/4$。均匀时 $D=0$，故每种配对都有 $\Delta=\lambda(A+B\lambda)$。在两个端点 $\lambda=\pm1$，概率之差的绝对值至多为一，于是整个区间都有 $|\Delta|\le|\lambda|$。配对 $(x,y,z)\mapsto(-x,-z,y)$ 在每一点都取到上界，两种返回率分别是 $(1-\lambda)^2/4,(1+\lambda)^2/4$。由书中引用的[经典黎曼猜想定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点在临界线上。固定素数 $p$，令 $\lambda=\lambda_p(T)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log p)$，其中零点按重数计，$N(T)>0$ 为所计零点数。由[固定频率兰道公式](appendix-c.md)，当 $T\to\infty$ 时带符号的平均值渐近于 $-(\log p)/(\sqrt p\log T)$，最优绝对差为其绝对值。`MODEL` 这里允许实数制备。`NUM` 前十万正纵坐标给出的最大差异在 $p=2$ 时约为 $0.058418$，在 $p=13$ 时约为 $0.084813$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7403716103)

<a id="mirror-arc-qomega-frame-prime-squares"></a>

**素数一次项能看出闭路标架的转动吗？** 取[闭路平均](#mirror-arc-qomega-closed-transport-spectrum)中的 $t_k=\operatorname{Tr}K^k=6/2^k+12/8^k$、$r_k=\operatorname{Tr}P^k=1+2/4^k$。定义一个算术观测：在每个素数 $p$ 放同一局部因子 $\det(I-p^{-s}K)^{-1}$，在 $\Re s>1$ 将所有因子相乘得到 $F_K$，对终点算子同样定义 $F_P$。把三个方向与三次终点读数相较，素数幂 $p^k$ 的迹权差为 $d_k=t_k-3r_k=(6\,2^{-k}-3)r_k$。于是 $d_1=0$，$d_2=-27/16$，以后每项都严格为负。写 $\Delta\Psi(X)=\sum_{p^k\le X}d_k\log p$。第 15 章引用的[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给[冻结的 Schoenfeld 界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)提供参数 `hRH`。对实数 $y\ge5000$，该界给出 $|\psi(y)-y|\le(7/8)\sqrt y\log^2 y$。 `ARGUED` 定义 $\theta(y)=\sum_{p\le y}\log p$。在 $\psi(y)$ 中减去 $j\ge2$ 的素数幂，每个 $j$ 的和至多为 $y^{1/j}\log y$，指数个数至多为 $\log_2 y$，故 $\theta(y)=y+O(\sqrt y\log^2 y)$。取 $y=\sqrt X$，平方项是 $-(27/16)\theta(\sqrt X)$，其误差为 $O(X^{1/4}\log^2X)$。权重 $d_k$ 一致有界，用同一计数从 $k=3$ 起求和得尾项 $O(X^{1/3}\log^2X)$。于是 $\Delta\Psi(X)=-(27/16)\sqrt X+O(X^{1/3}\log^2X)$。 [第 15 章的两步引用](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/zh/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47)

这项消去还可直接在零点上检验。因 $t_1=9/2,\ t_2=27/16$，欧拉乘积的对数逐项给出

$$F_K^{32}=\zeta(s)^{144}\zeta(2s)^{-45}E_K(s),\qquad (F_K/F_P^3)^{32}=\zeta(2s)^{-27}E_\Delta(s).$$

余因子的对数均从 $p^{-3s}$ 起，系数有界，所以 $E_K,E_\Delta$ 在 $\Re s>1/3$ 全纯且无零点。由上述冻结定理，$\zeta(2s)$ 的非平凡零点实部为 $1/4$，故在 $\Re s>1/3$ 的所有有限值均非零。第一式中每个重数为 $m$ 的非实经典零点具有重数 $144m$，第二式中这些零点全部消去。因 $\zeta(1/2)\ne0$，$\zeta(2s)$ 在 $s=1/2$ 的一阶极点分别在 $F_K^{32}$ 与 $(F_K/F_P^3)^{32}$ 留下 $45$ 阶和 $27$ 阶实零点。给每个素数配置同一输运算子，是这项比较所选的定义。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404367955)

<a id="mirror-arc-qomega-prime-cube-frame"></a>

**能构造一个在素数与素数平方上都读零的标架观测吗？** 沿用上述门与素数幂的对应。令 $P,K,Q$ 分别输运端点质量、三维切向量、五维实对称无迹偏振张量，张量沿闭路按 $X\mapsto R X R^\top$ 变换。记 $h_k=\operatorname{Tr}Q^k-\operatorname{Tr}K^k-2\operatorname{Tr}P^k$。若一条闭路的标架转角为 $\phi$，三个表示的迹之差逐路便是 $(1+2\cos\phi+2\cos2\phi)-(1+2\cos\phi)-2=-4\sin^2\phi$。一拍或两拍返回时只能转零圈或半圈，因此 $h_1=h_2=0$。三拍已有四分之一圈，之后可在起点追加静止门，故所有 $k\ge3$ 都有 $h_k<0$。

对三拍闭路，记 $z=\operatorname{tr}R$。此路的差为 $(z+1)(z-3)$。逐项累加[一门与双门的标架计数](#mirror-arc-qomega-full-frame)，反转直达门即闭合第三条边。固定起点的 $22528$ 个返回字按十二个起点与门权重乘 $12/64^3$，给出 $h_3=-157/192$。第 15 章引用的[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给[冻结的 Schoenfeld 界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)提供参数 `hRH`。对 $y\ge5000$，$|\psi(y)-y|\le(7/8)\sqrt y\log^2y$。 `ARGUED` 在 $\psi(y)$ 中减去 $j\ge2$ 的素数幂，它们合计为 $O(\sqrt y\log^2y)$，故 $\theta(y)=\sum_{p\le y}\log p=y+O(\sqrt y\log^2y)$。取 $y=X^{1/3}$，立方项 $h_3\theta(X^{1/3})$ 的误差为 $O(X^{1/6}\log^2X)$。各 $h_k$ 一致有界，逐指数用 $X^{1/k}\log X$ 估计从 $k=4$ 开始的尾和，得 $O(X^{1/4}\log^2 X)$。因此 $\sum_{p^k\le X}h_k\log p=-(157/192)X^{1/3}+O(X^{1/4}\log^2 X)$。系数的符号来自各闭路的几何量。 [第 15 章的两步引用](https://github.com/the-omega-institute/trureturing-books/blob/930e7c6b17b0fec7e57ce785a171b6decef2dbad/books/omega-unification/zh/ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#L47) [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7404542689)

<a id="mirror-arc-qomega-prime-route-cancellation"></a>

**可以让某个指定素数在终点方向上消去主项吗？** `MODEL` 取[三段同速的两条路线](#mirror-arc-qomega-inside-equal-clock)，把终点切向量编码成纯态 $\rho_1,\rho_2$。固定设计素数 $p$ 与试验素数 $q$。按重数从 $0<\gamma\le T$ 的非平凡零点抽取一个纵坐标，取 $\theta=\gamma\log q$、$f_p=(\cos2\theta-p\cos4\theta)/(1+p)$。第一种制备以 $(1+f_p)/2$ 的概率选路线一，第二种制备交换两路。两种制备等先验，零点标签隐藏，段长和时钟相同。

`ARGUED` 设 $L=\mathbb E f_p$。两个终点平均密度之差为 $L(\rho_1-\rho_2)$，两条纯态的迹距离为 $D=2184/7225$，所以最优单次判准率为 $(1+D|L|)/2$。[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[尖截断兰道和](appendix-c.md#尖截断的陆道和)给出

$$
L=-\frac{T\log q}{2\pi N(T)(1+p)}
\left(\frac1q-\frac{p}{q^2}\right)
+O_{p,q}\!\left(\frac{\log^2(3T)}{N(T)}\right).
$$

这是因为 $q^2,q^4$ 的冯·曼戈尔特权重均为 $\log q$，而临界线给出的平方根因子分别为 $q,q^2$。取 $q=p$ 时，整个 $T/N(T)$ 主项精确抵消。对固定的 $q\ne p$，带符号读数最终具有 $p-q$ 的符号，量级为 $1/\log T$。`NUM` 前十万个正纵坐标在 $p=3$、$q=2,3,5$ 时分别给出 $L\approx0.005154709,-0.000021035,-0.003949604$。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7406212852)

<a id="mirror-arc-qomega-octant-prime-clock"></a>

**用素数时钟抽取整圈时，哪种接弧保留原来的方向？** `MODEL` 在[八分原胞的两种接弧](#mirror-arc-qomega-octant-arc-interpolations)中固定素数 $p$，按重数等概率取一个 $0<\gamma\le T$ 的非平凡零点纵坐标，记 $x=\gamma\log p/(2\pi)$。两种接法都运行 $4\lfloor x\rfloor$ 圈。从起点处沿该二球的切平面发出单位向量，测终态在原直线上的平方投影。短弧八分球每次读出 $1$。纬圈读出 $\cos^2(2\pi\beta\lfloor x\rfloor)$，其中 $\beta=4(1-1/\sqrt3)$。

`ARGUED` [书中冻结的经典黎曼猜想定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)与[尖截断兰道和](appendix-c.md#尖截断的陆道和)给出每个固定 $s\ne0$ 的平均 $\mathbb E e^{is\gamma}\to0$。任取非零整数对 $(h,k)$，频率 $(h+k\beta)\log p$ 都非零，故由外尔判据，$(\{x\},\{\beta x\})$ 在二维环面上均匀分布。对每个第一坐标 $u$，第二坐标 $v$ 平移为 $v-\beta u\bmod1$ 仍均匀。沿取小数部分的接缝只有零面积的间断，因此 $\beta\lfloor x\rfloor\bmod1$ 也均匀，纬圈平方投影的均值趋于 $1/2$。`NUM` 用表列的前十万个正纵坐标复算，$p=2$ 时读数为 $0.500051118$，$p=13$ 时为 $0.500067575$。此处固定的时钟抽样规则把算术零点接到原胞的方向读数上。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405650463)

## 有理自旋和乐与输运数域

<a id="mirror-arc-qomega-rational-spin-holonomy"></a>

**六十四胞中，哪些短弧边界的输运能由单个有理射影四元数精确表示？** `MODEL / ARGUED` 固定[中央子胞](#mirror-arc-qomega-central-throat-berry)所用的圆球度规。取 §30.11 的三级整数边和细分，每个子三角形按有向边界 $a\to b\to c\to a$ 走三条最短大圆弧。每一条边取把前端点旋至后端点的最小转动。三个转动的积固定 $a$ 的方向，代表同端点的直达边与两边绕行的相对输运。三级网格上三对点积都为正。记 $A=a\cdot a,B=b\cdot b,C=c\cdot c$，$u=a\cdot b,v=b\cdot c,w=c\cdot a$，$\delta=\det[a,b,c]$。由三角形的有向立体角半角公式，绕 $a$ 的转动可用下列标量部与向量部写成射影四元数：

$$
q=[A\sqrt{BC}+u\sqrt{AC}+vA+w\sqrt{AB}\,:\,\delta a].
$$

其中向量部非零且有理，故能否将全部分量同时有理化取决于标量部是否有理。把三个根号中的平方因子提出。不同无平方因子正整数的平方根在有理数域上线性无关，同类项的系数均为正。故 $q$ 有有理射影代表，恰当且仅当 $AB,BC,CA$ 全为完全平方数，亦即三个顶点的整模方有同一个平方自由部分。此判据用到了正点积和非退化性。

::: {.theorem #thm-ou-octant-shortest-oriented-edge-spin title="有向边的最小转角" lean="D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.shortestSpin_spec"}
取非零向量 $p,q\in\mathbb R^3$，$p\cdot q\ge0$，并令 $u=p/\|p\|,\ v=q/\|q\|$。将向量视为纯虚四元数。有向短弧旋子 $r$ 的模方为 $1$、实部为正，满足 $r u\bar r=v$，而且 $\operatorname{Im}r=k(u\times v)$ 对某个 $k>0$ 成立。其主转角 $2\arccos|\operatorname{Re}r|=\arccos(u\cdot v)$ 在所有将 $u$ 共轭到 $v$ 的单位四元数中达到最小值。
:::

::: proof
将 $(1+u\cdot v,u\times v)$ 除以其正模。共轭公式给出终点 $v$。对任意连接同一对方向的单位旋子 $s$，展开共轭可得 $2(\operatorname{Re}s)^2-1\le u\cdot v$，主转角的下界于是由 $r$ 取到。完整证明由 Lean 内核检查。
:::

按整数边和枚举全部 $4^3$ 个地址，以整数平方根逐项判断，仅有连续三次取中央分支的一胞满足。它的三个模方均为 $22$，两两点积均为 $21$，$\delta=8$，$a=(2,3,3)$，化为互素代表 $q=[935:8:12:12]$。也可将相邻等模顶点 $p,r$ 的整四元数 $(22+p\cdot r,p\times r)$ 按边序左乘，得到同一结果。连续三次保留 $e_1$ 的角胞则给出 $[19+6\sqrt{10}:1:0:0]$，确切显示其所需的二次扩域。由此在标准圆球输运下，全部 $64$ 个地址有整数编码，只有其中一个的闭路转动可由一个有理射影四元数精确存储。射影代表识别相反两号，比较带符号的旋量还需沿路选择提升。

<a id="mirror-arc-qomega-rational-octant-hexagon"></a>

**只加有理观测点，能改变绕圈后的标架吗？** `MODEL / ARGUED` 对[原胞的八分球路线](#mirror-arc-qomega-octant-arc-interpolations)，取原生门 $H$ 的半拍矩阵 $J=(2I+2H-H^2)/3$。在固定平面上 $J=I$；在旋转平面上 $H^2+H+I=0$，故 $J=I+H$，是正向六分之一圈，满足 $J^2=H$。在原来的三个整拍之间各插入一个半拍点，相邻点仍用最短大圆弧相连。对 $1\to-j\to k\to1$，插入的三个带符号四元数按顺序为 $(2-2j-k)/3,(-1-2j+2k)/3,(2+j+2k)/3$。

`CERT` 六条边的相邻点内积均为 $2/3$。对每条边 $x\to y$ 顺次施行 $t\mapsto t-(t\cdot(x+y))(x+y)/(1+x\cdot y)$，六边形的总输运固定 $i$，在有序基 $(j,k)$ 上的矩阵是 $\frac1{15625}\bigl(\begin{smallmatrix}-11753&10296\\-10296&-11753\end{smallmatrix}\bigr)$。该平面上的迹为非整数有理数，而有限阶旋转的迹是代数整数，故绕任意正整数圈均无法复位。这与整拍原八分球四圈复位构成可精确读出的差别。

`ARGUED` 对同一环境旋转矩阵，等角速率的主值 $m$ 分拍仅在 $m=1,2$ 时是有理矩阵。旋转平面在有理数上有定义，$H$ 在该平面上的有理交换代数是 $\mathbb Q[H]\cong\mathbb Q(\sqrt{-3})$。主值分拍的特征值是本原 $3m$ 次单位根，而此域中的单位根仅有 $1,2,3,6$ 这四种阶。该限制针对同一旋转的等角分拍；有理三角网的整数顶点加法采用另一种细分规则。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7405707639)

<a id="mirror-arc-qomega-internal-octant-hexagon"></a>

**六条边都留在原胞内，仍能分辨这两条路线吗？** `MODEL / CERT` 在有序八分球坐标 $(1,-j,k)$ 中，对[半拍六边形](#mirror-arc-qomega-rational-octant-hexagon)的三个新增点逐分量取绝对值，得到 $(2,2,1)/3,(1,2,2)/3,(2,1,2)/3$。整拍顶点依旧是三个坐标轴。依次用最短大圆弧接点，这些弧可由非负端点的凸组合归一化得到，全程留在闭八分胞内。六条边的端点内积仍全为 $2/3$。逐边作切向平行移动，内折路线的总输运固定 $i$，在四元数基 $(j,k)$ 中将 $j$ 送到 $(11753j-10296k)/15625$，将 $k$ 送到 $(10296j+11753k)/15625$。

`ARGUED` 该平面上的迹 $23506/15625$ 是非整数有理数，因此内折六边形的旋转为无限阶。观察者可以全程留在闭原胞内，用四圈后标架的偏转来区分它与短弧三角形。内折与外伸两条六边形的整拍位置和逐段长度相同。若两条六边形的有向转角为 $t,t'$，上述矩阵还给出 $t'\equiv\pi-t\pmod{2\pi}$，故从 $j$ 出发再向 $j$ 作平方投影时，任意整数圈数 $n$ 上均有 $\cos^2(nt')=\cos^2(nt)$。读取有向标架比只读此一平方投影能区分更多路径。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-requests/issues/1427#issuecomment-7406032675)

<a id="mirror-arc-qomega-hexagon-prime-height"></a>

**每一拍都只用有理数，精确标架要保留多少位？** `ARGUED` 在[半拍六边形](#mirror-arc-qomega-rational-octant-hexagon)的 $(j,k)$ 平面上，初始方向 $(1,0)$ 每绕一圈即乘 $z=(-11753-10296\mathrm i)/5^6$。写 $z^n=(A_n+B_n\mathrm i)/5^{6n}$。因为 $3^2=-1\bmod5$，令 $\mathrm i\mapsto3$ 给出从高斯整数到 $\mathbb F_5$ 的环同态。分子映到 $4$，其 $n$ 次幂映到 $4^n\ne0$。故 $A_n,B_n$ 中至少一个不被 $5$ 整除，约分后的公共分母恰是 $5^{6n}$。

范数守恒还给出 $A_n^2+B_n^2=5^{12n}$。若两坐标有公共素因子，只能是 $5$，刚才已排除。因此 $[A_n:B_n]$ 已是本原射影代表，较大坐标的绝对值至少为 $5^{6n}/\sqrt2$。该直线的两个本原整数提升恰为 $\pm(A_n,B_n)$，指定的 $z^n$ 固定有向提升的符号。射影高度恰为 $H_n=\max(|A_n|,|B_n|)=5^{6n}\max(|\cos(n\arg z)|,|\sin(n\arg z)|)$，其中 $A_n+\mathrm i B_n=(-11753-10296\mathrm i)^n$。每个有限圈数都有有限的精确读数，显式记录本原坐标所需的二进制位数随圈数至少线性增长。允许存储圈数与递推规则时，程序可在需要坐标时再重算。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-requests/issues/1427)

<a id="mirror-arc-qomega-six-prime-transport-field"></a>

**六个素数寄存器可以精确记录全部六十四条子胞边界输运吗？** 记 $H_t=r_{ca}(r_{bc}r_{ab})$ 为面 $t=(a,b,c)$ 上依次沿三条[有向短弧](#mirror-arc-qomega-rational-spin-holonomy)得到的单位旋子乘积。一个非零实四元数在域 $F$ 上有射影代表，意即存在一个公共非零实数因子，使四个坐标同时落在 $F$ 中。

::: {.theorem #thm-ou-octant-shortest-boundary-field-histogram title="逐面最小射影系数域与次数分布" lean="D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram"}
在三级整数边和细分中，对任一面 $t$，记其顶点模方为 $A,B,C$，令 $K_t=\mathbb Q(\sqrt{AB},\sqrt{BC},\sqrt{CA})$。对任一实中间域 $\mathbb Q\subseteq F\subseteq\mathbb R$，$H_t$ 在 $F$ 上有射影代表当且仅当 $K_t\subseteq F$。全帧共有 $64$ 个面，$[K_t:\mathbb Q]=1,2,4$ 的面数依次为 $1,21,42$。
:::

::: proof
每条边的整模根式四元数都是其单位旋子的正实倍数。在三边乘积的射影坐标中固定一个非零有理虚部，实部为一个有理项加上三个系数为正的根式项。任何改变其中一个根式的符号自同构都严格减小这个实部，所以它生成 $K_t$。三对模方乘积的平方类相乘为平凡类。对真实网格逐面检验这些平方类即得各次数的计数。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-octant-common-shortest-boundary-field title="全帧的最小公共射影域" lean="D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_common_shortestBoundary_field"}
令 $E=\mathbb Q(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{11},\sqrt{13})$。对任一实中间域 $\mathbb Q\subseteq F\subseteq\mathbb R$，每个面的 $H_t$ 均在 $F$ 上有射影代表当且仅当 $E\subseteq F$，并且 $[E:\mathbb Q]=64$。
:::

::: proof
从模方为 $1$ 的顶点 $e_1$ 沿相邻边出发，已知 $\sqrt A$ 时由 $\sqrt{AB}$ 可恢复 $\sqrt B$。网格连通，顶点模方的不同取值为 $1,2,5,6,10,13,14,18,21,22$。由 $2,5,13$ 及 $6/2,14/2,22/2$ 恢复六个素数的平方根。反向地，这些根式生成所有顶点模长。六个素数的平方类独立，故域次数为 $2^6$。完整证明由 Lean 内核检查。
:::

六位寄存器因此有一种精确的算术实现。用六个素数的子集 $S$ 寻址基元 $b_S=\prod_{p\in S}\sqrt p$，保留 $64$ 个有理系数。乘法可逐项计算为 $b_Sb_T=(\prod_{p\in S\cap T}p)b_{S\triangle T}$。把六位地址拆成两个三位地址即可在八行八列中排布这些系数。若使用通常的矩阵乘法，任何保幺嵌入 $E\hookrightarrow M_d(\mathbb Q)$ 都将 $\mathbb Q^d$ 变为 $E$ 上的向量空间，故 $64\mid d$。域在自身上的乘法给出 $d=64$ 的可达表示。这样就能检验从六素数寄存器到原胞 $8\times8$ 密度算符的拟议对应保留了哪种运算。域次数描述射影转动的系数，带符号单位旋量的归一化另有平方根条件。

- <a id="mirror-arc-qomega-bell-return-field"></a> [一次贝尔返回测量能保留整个最短弧系数域吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-return-field) · [贝尔态的回返与连续观测](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-return-field) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-bell-field-twelve-faces"></a> [删掉哪些面会让平均返回概率的系数域变小？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-field-twelve-faces) · <a id="mirror-arc-qomega-bell-composed-monitoring"></a> [走完六十四个面，什么时候测量？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-composed-monitoring) · <a id="mirror-arc-qomega-blind-cut-inverse"></a> [切口在哪里、切得有多强，能用同一组终点读数反推吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-blind-cut-inverse) · <a id="mirror-arc-qomega-partial-bell-order"></a> [绕同一根轴的三个闭路，交换前两圈能读出来吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-partial-bell-order) · <a id="mirror-arc-qomega-hidden-station-order"></a> [如果连站点的先后也忘了，终点读数还保留什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-station-order)</details>

<a id="mirror-arc-qomega-bilateral-register"></a>

**六素数如何在同一张八行八列表上精确运行？** `MODEL / ARGUED` 沿用[共同系数域](#mirror-arc-qomega-six-prime-transport-field)的子集基，把 $2,3,5$ 的三个地址位交给行，把 $7,11,13$ 的三位交给列。对素数 $p$ 所在的位，定义八维有理矩阵 $B_p$：当该位为零时把 $e_j$ 送到翻位后的 $e_{j'}$，为一时送到 $p e_{j'}$。于是 $B_p^2=pI$。若 $X$ 储存一个域元素的有理系数，乘以 $\sqrt p$ 的作用在行位为 $X\mapsto B_pX$，在列位为 $X\mapsto XB_p^\top$。六个变换均可交换，在单位地址上逐一施用就得到每个基元，因此这组双侧算子在 $64$ 维有理系数空间上实现了域的忠实正则表示。

若观察者只保留八个行槽，其约化读数可取 $\rho_L(X)=XX^\top/\operatorname{Tr}(XX^\top)$，$X\ne0$。取两个系数表 $X=I$ 与 $X'=U$，其中 $U$ 是交换每对相邻列的置换矩阵。原先两者的读数都是 $I/8$。在右侧施行 $\sqrt7$ 的系数更新后，$B_7^\top B_7$ 的对角项按从零起计的列地址交替为 $1,49$。总迹为 $200$，偶数行的总概率在第一种制备中为 $1/50$，在第二种制备中为 $49/50$。这说明只保留先前的行密度矩阵，就无法唯一预测同一右侧更新后的行分布。若将这次更新实现为量子滤波，可用收缩 $B_7/7$ 并以滤波成功为条件；两种制备的成功概率均为 $25/49$。记录全部测量结果时，还须计入另一结果。

<a id="mirror-arc-qomega-frozen-nonsquare-edge"></a>

[射影旋量的边界计算](#mirror-arc-qomega-rational-spin-holonomy)涉及相邻整数顶点 $u,v$ 的模方乘积 $\|u\|^2\|v\|^2$。在三次整数边和细分形成的八分球网格上，下面的冻结声明给出一个可直接从地址找到的障碍。

::: {.theorem #thm-ou-octant-depth-three-not-all-square title="深度三八分球网格中存在非平方的模方乘积" lean="D5/S3/Geometry/UnitQuaternions/OctantEdgeSumFrame.result"}
从有序三角形 $(e_1,e_2,e_3)$ 起，逐层按下述规则连续四分三次。对 $(a,b,c)$ 直接取整数和 $U=a+b,V=b+c,W=c+a$，子胞依次为 $(a,U,W),(U,b,V),(W,V,c),(U,V,W)$。每个子胞的有向边按第一至第二、第二至第三、第三至第一顶点排列。在所得子三角形中，存在一条边，其两个端点的模方乘积不是自然数的平方。
:::

::: proof
每次选第一角分支 $(a,b,c)\mapsto(a,a+b,c+a)$，到第三层得到 $(1,0,0),(3,1,0),(3,0,1)$。边 $(1,0,0)\to(3,1,0)$ 的两端模方分别是 $1$ 和 $10$。因为 $3^2<10<4^2$，其乘积不是自然数的平方。完整证明由 Lean 内核检查。
:::

由此，一条边的归一化可能要用 $\sqrt{10}$。这里检验的是一条边的归一化因子。整圈旋量的最小系数域还取决于三条有向边的哈密顿乘积与射影缩放。
