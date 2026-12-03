# 平方边长的内积与横向无迹留数 {#ou-regge-tt-edge-norm}

`MODEL` 对带符号的欧氏 Hessian 作谱旋转来定义裸高斯场。该场的极点留数取决于边的平方长度扰动所用的内积。

`CERT` 固定同一非零欧氏动量方向，对两种守恒横向无迹应力分别按其度量范数平方归一化，原来的 Einstein 系数相同。十五个平方边长取等权时，谱旋转后的留数与原留数之比分别为 $35\sqrt{69}/276$ 和 $1$。

`ARGUED` 在保持剖分全部 $240$ 个点对称的正对角内积中，只有短边与长边的权重比取 $3:1$，才能让每一种欧氏守恒无迹应力保有原留数。这里检验的是固定欧氏动量的五维无迹横向空间。上文的两个洛伦兹螺旋度来自零锥上的极点。取三比一边权后，二十五个局部截面曲率读数的高斯缩放极限满足普通欧氏时间镜反射正性。其 Weyl 张量读出两个无质量螺旋度，Ricci 张量还能读出一个无质量标量。新增的迹—迹极点系数是带符号 Einstein 极点的公共前因子的三分之一。[应力留数与曲率缩放极限](appendix-h-regge-edge-norm.md#ou-regge-tt-edge-norm) `ARGUED` 固定格距时，交换第一、第二坐标逐点固定整个空间超平面 $n=x_1-x_2=0$。在裸 Regge 作用经谱旋转后得到的无限体积高斯场中，可以选出有限条边的平方边长扰动，组成实的守恒线性组合，使其与镜像的协方差严格为负。每条边的两个端点都落在正时间侧的三层 $1\le n\le3$。等边权和短长边权重比 $3:1$ 都有这个反例。这个源检验的切向动量与格距成反比。上面的曲率正性结论考察格距趋零时固定的物理动量。[三层边源的构造与镜像配对的界](appendix-h-regge-edge-norm.md#ou-regge-geometric-three-layer)

`MODEL` 取背景度量 $g=I-\mathbf1\mathbf1^{\mathsf T}/5$。为给出数值留数，以下采用 $K=-D^2(S_R/\sqrt5)$，其中 $S_R=\sum_f A_f\delta_f$。若采用 $-D^2S_R$，下述带符号和旋转后的两组留数都除以 $\sqrt5$，比值相同。正对角矩阵 $W$ 指定十五个平方边长扰动的内积。在原始边坐标中，谱旋转协方差为

$$
C_W=W^{-1/2}|W^{-1/2}KW^{-1/2}|^+W^{-1/2}.
$$

令 $U:h\mapsto(e^{\mathsf T}he)_e$ 将对称度量扰动送到各边的平方长度扰动。沿 $k=r k_0$ 取 $r\downarrow0$，以 $K_2(k_0)$ 记中点傅里叶符号的二次项系数。平直背景处五个有隙方向与度量方向分离，混合从 $O(r^2)$ 开始，因此十维低频谱空间的投影只改变 $O(r^2)$。度量方向首项由 $B=U^*K_2(k_0)U$ 与内积 $D=U^*WU$ 决定。对负广义本征线 $Bq=\lambda Dq$，倒转本征值符号给守恒应力泛函 $s$ 的带符号留数增加

$$
-\frac{2|s^*q|^2}{\lambda\,q^*Dq}.
$$

**两种应力的检验。** 取 $W=I$、$k_0=(1,0,0,0)$。逆变应力 $T_A,T_B$ 的第一行和第一列均为零。在余下三维块，$T_A$ 的对角元为一、非对角元为二，$T_B=\operatorname{diag}(1,-1,0)$。二者满足 $Tk_0=0$、$\operatorname{tr}(gT)=0$，度量范数平方 $\operatorname{tr}(gTgT)$ 分别为 $6,6/5$。取仅支撑在与该动量正交的单步和二步边上的源，可在每个 $r$ 精确实现守恒。`CERT` 十阶慢符号的特征多项式正比于 $\lambda^4(8\lambda-1)^2(20\lambda-1)^2(880\lambda^2+8\lambda-5)$。将负根代入上式，两源的 $r^{-2}$ 系数由 $60,12$ 变为 $175\sqrt{69}/23,12$。按各自的度量范数平方归一化，原系数均为 $10$。

**为何恰好是三比一？** 五个短边步为正则单纯形生成元 $v_i$，十个长边步为 $v_i+v_j$（忽略取向）。点对称在每一轨上传递，因此正对角权除公共尺度外可写为短边权 $w>0$、长边权一。令 $a_i=k\cdot v_i$，则 $\sum_i a_i=0$，直接展开有

$$
w\sum_i a_i^4+\sum_{i<j}(a_i+a_j)^4
=3\bigl(\sum_i a_i^2\bigr)^2+(w-3)\sum_i a_i^4 .
$$

因 $\sum_i a_i^2=|k|_g^2$，取 $w=3$ 后极化给出 $D(h,h)=2h:h+(\operatorname{tr}_g h)^2$。在固定非零动量上，模掉四个顶点位移后，这个内积和 Fierz–Pauli 二次型都保持 $O(3)$ 对称。五维横向无迹空间为正，一维横向迹空间为负。谱旋转只翻转迹方向，故守恒无迹应力读出原带符号留数。

反过来，仍在 $k_0=(1,0,0,0)$，将 $g-k_0k_0^{\mathsf T}/|k_0|_g^2$ 按 $D$ 正交投影到位移空间的补空间，记为 $v$。若每个无迹守恒应力都消去唯一负线，该线在商空间只能是这个迹方向，因此 $Bv$ 与 $Dv$ 必须共线。两列的非零二行子式为 $\pm2(w-3)(2w+9)/[25(w+3)]$，正权只允许 $w=3$。在固定晶格间距上，产生负站点反射配对的两个向量对称扇区在位移商上为正，守恒源的协方差在这些块中等于带符号逆。因此那个反例仍适用于每个 $w>0$。该格点站点反射同时作用于空间方向。[留数、四次矩与唯一性子式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296330009) · [固定晶格的向量源](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159)

**缩放极限中的自由曲率场。** `ARGUED` 在三维横向空间内，将守恒应力分解为迹与无迹部分。边权比取 $3:1$ 时标量项翻号。按上述作用量归一化，得到

$$
\frac{20}{|k|_g^2}\left[T:T-\tfrac16|\operatorname{tr}T|^2\right]
=\frac{20}{|k|_g^2}\left[T:T-\tfrac12|\operatorname{tr}T|^2\right]
+\frac{20}{3|k|_g^2}|\operatorname{tr}T|^2.
$$

这里 $T:T$ 为度量范数平方，迹按 $g$ 取。最后一项是共形扰动 $h_{ij}=g_{ij}\phi$ 的协方差，无质量标量权重为 $20/3$。

`ARGUED` 记 $q_a$ 为按起点索引的步长 $a$ 的边平方长度扰动，$T_a$ 为沿 $a$ 的平移，置 $D_a=T_a-1$、$q_{-a}=T_{-a}q_a$。以 $L(k)$ 收集尚未减半的线性化截面铰链组合 $L_{ab}=D_aD_bq_{a+b}-D_{a+b}(D_bq_a+D_aq_b)$ 的中点傅里叶行，每个平面取一行。含十个平面的轨道取 $(a,b)=(v_i,v_j)$，含十五个平面的轨道取 $(a,b)=(v_i,v_j+v_k)$，所用指标互异。各项都含两个差分因子，因此中点行在全部十五个边坐标上一致为 $O(|k|^2)$。$r^{-2}L(rp)$ 在度量模上趋于相应线性化 Riemann 截面的两倍。将每行除以二并作用秩为二十的截面取值映射的固定最小二乘左逆，可恢复完整线性化 Riemann 张量。未减半行的缩放协方差在缩放动量胞内为 $r^{-2}L(rp)C_W(rp)L(rp)^*$，在胞外延拓为零。固定正边权对应的范数等价，保持光学模的谱隙和六个声学本征值的阶。在每个非零动量处，有符号 Hessian 的零空间恰为四个格点位移模。在中心动量胞中与零点分离的紧集上，非零谱由连续性与零保持正距离。[全动量环面的谱证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159) 中心动量胞上一致成立的 $\|L(k)\|\le c_1|k|^2$ 和 $\|C_W(k)\|\le c_2/|k|^2$ 给出上界 $c_3|p|^2$。对 Schwartz 检验函数用控制收敛即得无限体积的分布极限，Wick 公式给出高斯矩。单个铰链对有质量的非度量模可以在零阶就有响应。[二十五个截面读数与重建](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295665770) · [截面差分式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295502058)

`ARGUED` 取逐点固定空间超平面的普通欧氏时间反射。用线性化 Riemann 算子的伴随作用于严格支撑在正时侧的光滑曲率检验函数，得到同样支撑在正时侧的守恒应力。令空间第三轴沿非零动量 $\mathbf p$，置 $E=|\mathbf p|$。连接 $t$ 与 $-u$ 时刻的标量核为 $e^{-E(t+u)}/(2E)$。在 $p_0=iE$ 处取应力的 Laplace 变换，守恒性给出 $T^{3\nu}=-iT^{0\nu}$。时间指标的镜反射符号使纵向与时间分量相消，留下非负密度

$$
\frac{20}{2E}\left[\tfrac12|T^{11}-T^{22}|^2
+2|T^{12}|^2+\tfrac13|T^{11}+T^{22}|^2\right].
$$

这给出正时间曲率高斯场的镜反射正性。前两个振幅随横向旋转转过双倍角，在无迹横向的 Weyl 电分量中带有非零的在壳因子 $E^2/2$。共形标量的 Weyl 张量为零，而在壳 Ricci 曲率正比于 $p_\mu p_\nu\phi$，可读出该模。在守恒源极点中，新增的迹—迹项系数是带符号 Einstein 极点的公共前因子的 $1/3$。这些系数针对这里选定的自由场。`OPEN` 何种相互作用选择这一方案，以及它是否普适地耦合到物质，仍待确定。[缩放证明、反射型与六分量复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296371675)

## 固定格距上的几何时间反射 {#ou-regge-geometric-three-layer}

在度量为 $g=I-\mathbf1\mathbf1^{\mathsf T}/5$ 的平坦四维链剖分上，交换坐标 $\Theta(x_1,x_2,x_3,x_4)=(x_2,x_1,x_3,x_4)$ 翻转超平面 $n=x_1-x_2=0$ 的正交法向，并逐点固定该超平面。令 $z_j$ 表示沿 $e_j$ 的平移，置 $z_S=\prod_{j\in S}z_j$，记从基点出发、步长为 $\sum_{j\in S}e_j$ 的边的平方长度扰动为 $q_S$。取 $R=\{1,2,3\}$，构造

$$
J=\prod_{j\in R}(z_j-1)q_R
 -(z_R-1)\sum_{i\in R}\prod_{j\in R\setminus\{i\}}(z_j-1)q_{\{i\}} .
$$

以 $\xi_i$ 记吸收了公共因子二的标量位移分量，顶点位移使 $q_S$ 改变 $(z_S-1)\sum_{i\in S}\xi_i$，故 $J$ 的两项变分相消。交换坐标保持 $J$。第一项中的每个平移取自 $R$ 的子集，边本身的法向步长为零。每个单轴边项的差分乘积略去该边自己的坐标，额外平移 $z_R$ 的法向步长也为零。因此所有边的端点均落在 $-1\le n\le1$。平移得到 $z_1^2 J$ 后，全部端点落在 $1\le n\le3$。

固定切向特征标 $(z_1z_2,z_3,z_4)=(-1,1,-1)$，以 $z_1=iX,\ z_2=i/X,\ X=e^{it}$ 参数化法向圆。在该圆上 $J=2(z_1-1)(z_2-1)q_{\{3\}}$，乘子模平方为 $16u$，其中 $u=\cos^2 t$。平移与其镜像在取实部后给出相位因子 $\cos(4t)$。取带符号的裸作用 Hessian 为 $K=-D^2(S_R/\sqrt5)$，对角边范数 $D_w$ 的短长边权重为 $w,1$。当 $z_3=1$ 时，第三坐标边上的源与所有顶点位移配对为零。其预解式 $F(\lambda,u)=[(K-\lambda D_w)^{-1}]_{\{3\},\{3\}}=P(\lambda,u)/Q(\lambda,u)$ 在零处有可去值 $F(0,u)=3(u-105)/(2(2u-195))$。全谱惯性给出唯一负本征值 $\lambda_-$。将其倒数换为绝对值，第三坐标边的协方差变为

$$
C_w(u)=F(0,u)+\frac{2P(\lambda_-,u)}{\lambda_-\,\partial_\lambda Q(\lambda_-,u)} .
$$

交换坐标一和二会置换边指标，保持第三坐标边和 $D_w$ 不变，因此 $D_w^{-1}K$ 的特征多项式及删去第三坐标边行列所得主子矩阵的特征多项式在 $X\mapsto X^{-1}$ 下均不变。在单位圆上，特征标满足 $z(-X)=\overline{z(X^{-1})}$，而实空间 Hessian 系数为实数，故 $K(-X)=\overline{K(X^{-1})}$。由于 $D_w^{-1}K$ 及其主子矩阵都与厄米矩阵相似，两者的特征多项式在单位圆上均有实系数。结合共轭关系和反演对称性，两者在 $X\mapsto-X$ 下也不变。任一单纯形链上的法向坐标只取零和一，或只取零和负一，因此每个矩阵元的 Laurent 幂介于负一与一之间。行列式中幂次的绝对值至多为十五。两种对称性使各系数成为 $u=(X+X^{-1})^2/4$ 的至多七次多项式。八个互异的精确 $u$ 值即可确定这两个多项式。

`CERT` 对 $w=1$ 和 $w=3$，区间计算分别在整圆上将 $\lambda_-$ 夹在 $(-1/2,-1/8)$ 内，并验证约分后的分母满足 $\partial_\lambda Q(\lambda_-,u)\ne0$。以 4,096 个向外舍入区间求 $16u\cos(4t)C_w(u)$ 在 $0\le t\le\pi/2$ 上的平均，中央圆上的配对在 $w=1$ 时落入 $(-0.125,-0.105)$，在 $w=3$ 时落入 $(-0.064,-0.047)$。若采用 $-D^2 S_R$，两项配对都除以 $\sqrt5$。[单个单纯形的 Hessian](https://github.com/the-omega-institute/trureturing-experiments/blob/63208158b4e5e50b6008a59bf8a7555805617352/experiments/ch39-omega-research/replay/ch39-regge-flat-cell.py) · [精确预解式与区间积分](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296920356)

`ARGUED` 对上述两种边权，均可构造有限支撑源。以多项式 $H_m=c_m[(1-z_1z_2)(1+z_3)(1-z_4)]^m$ 将 $z_1^2 J$ 沿三个切向平移组合。取 $c_m>0$ 使 $|H_m|^2$ 对切向环面的归一 Haar 测度积分为一。所选特征标的法向圆避开零动量，故法向积分在其邻域连续。四维红外界保证该积分对切向特征标绝对可积。滤波器的模平方集中于所选特征标，在其任一固定邻域外的尾部一致指数衰减。于是 $H_m z_1^2J$ 的反射配对趋于对应的中央圆负值，在所有足够高的有限阶均严格为负。其系数均为实数，对顶点位移仍然守恒，切向平移使两端点始终留在原来的三层。[全谱惯性与红外估计](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7295967159)

`CERT` / `ARGUED` **三层源的权重依赖。** 在全部对角权重 $w>0$ 上，中心圆配对恰有两个单零点 $w_1\in(0.0205,0.0206)$ 和 $w_2\in(10180,10200)$；配对在 $(w_1,w_2)$ 上严格为负，在 $(0,w_1)\cup(w_2,\infty)$ 上严格为正。十五个平方边长坐标上的不变边范数由平凡与标准分量上的两个对称重数矩阵以及五维分量上的一个标量给出，其拉回保持每个横向无迹应力的带符号留数，当且仅当两个无迹度量特征值相等。在以边的起始顶点为基点的傅里叶约定中，短边权重 $1/100$ 与长边块 $I+(897/100)\Pi_4$ 满足此条件并给出 $I(W)>1.8$，其中 $\Pi_4$ 是无序对表示中标准分量的投影；将该长边块按基点平移相位 $W_{ij}z_i^{s_i}z_j^{-s_j}$ 对全部 $240$ 个格点对称性取平均，既保持零动量拉回，又仍给出 $I(W_{\mathrm{av}})>1.3$。 [#5745](https://github.com/the-omega-institute/trureturing-books/issues/5745#issuecomment-7342709878)

## 横向无迹通道在非实频率处的锐误差界 {#ou-regge-tt-nonreal-bound}

要检验两个横向无迹（TT）偏振的极点留数是否相等，固定镜面与横向方向。设各尺度的守恒源交换 $G(w)=\gamma E(-1+\gamma w)$ 由反射偶接触项与谱项 $\int_{[0,\infty)}\gamma\,d\nu(u)/(1-u+\gamma uw)$ 组成，其中 $\gamma\downarrow0$，$\nu$ 是有限半正定矩阵测度，接触项在平方频率中至多为仿射，因而在 $w$ 中也是如此。对 $u>0$ 令 $x=(1-u)/(\gamma u)$。记 $L$ 为 $G$ 在 $\pm3i$ 的仿射插值。对 $f_x(w)=1/(x+w)$，按有向差 $(\delta_0 f)(a,b)=f(b)-f(a)$ 取 $3i$ 与 $-3i$ 处的值之差，再除以 $6i$，得斜率 $-1/(x^2+9)$，故插值式为 $(x-w)/(x^2+9)$。[《OMEGA 数学》§9.2 的零阶上边缘](https://github.com/the-omega-institute/trureturing-books/blob/af3f5e04e7c13c6cad271f0374e5ada7c871e6f4/books/omega-math/zh/ch09-telescoping-stokes-and-arc-manifold.md#L70)

扣除 $L$ 时，仿射项与 $u=0$ 的常数贡献同时消去。对其余谱核作上述减法即得

$$
H(w)=\frac{G(w)-L(w)}{w^2+9}=\int_{\mathbb R}\frac{d\rho(x)}{x+w},
$$

其中 $\rho$ 是在 $u>0$ 处用 $1/[u(x^2+9)]$ 加权后推到 $x$ 的谱测度。权因子为正，且在每个固定尺度上随 $u\downarrow0$ 趋零。写 $-isH(-is)=R_s+iI_s$，其中 $R_s,I_s$ 为厄米分量。$R_2-R_1$ 的谱核是 $3x^2/[(1+x^2)(4+x^2)]$。由恒等式

$$
H(w)-R_1/w+I_1=-\frac{1+w^2}{w}\int_{\mathbb R}\frac{x\,d\rho(x)}{(x+w)(1+x^2)}
$$

和柯西–施瓦茨不等式可定量控制余项。对每个非实频率 $w$，左端的算子范数至多为 $C(w)\sqrt{\operatorname{tr}R_1\,\operatorname{tr}(R_2-R_1)}$，其中对所有尺度都适用的最小常数是

$$
 C(w)=\frac{|1+w^2|}{\sqrt{3}\,|w|}
       \frac{|w+2i|+|w-2i|}{2|\Im w|}.
$$

为求这个常数，令 $w=a+ih$。把余项核的模除以两个读数核的几何平均，在 $x\ne0$ 处得到 $|1+w^2|\sqrt{x^2+4}/(\sqrt{3}|w|\,|x+w|)$；在 $x=0$ 处余项核为零。谱的正性使积分的算子范数受核的模对迹测度的积分控制，再对两个读数核用柯西–施瓦茨不等式即可。比值 $\sqrt{x^2+4}/|x+w|$ 是将向量 $(x+a,h)$ 映到 $(x,2)$ 的矩阵 $M=\left(\begin{smallmatrix}1&-a/h\\0&2/h\end{smallmatrix}\right)$ 在该方向上的伸长率。这些方向在实射影直线上稠密。由 $M^{\mathsf T}M$ 的迹与行列式，最大奇异值为 $(|w+2i|+|w-2i|)/(2|h|)$。

每个非零有限 $x$ 在 $1+\gamma x>0$ 时都给出锐性见证：在 $u=(1+\gamma x)^{-1}$ 放置质量 $u(x^2+9)Q$，其中 $Q$ 是秩一正交投影，滤波后即得单位迹原子。这样可逐个实现上述方向的比值，因而非实紧集上的最优常数就是 $C$ 在其上的最大值。在虚轴上，伸长率的平方为 $(x^2+4)/(x^2+h^2)$。当 $0<|h|<2$ 且 $|h|\ne1$ 时令非零 $x\to0$，当 $|h|>2$ 时令 $x\to+\infty$；当 $|h|=2$ 时任一可取的非零原子都达到等号。在 $w=\pm i$ 处余项恒为零。

**两条实读数能保住两个 TT 偏振吗？** `ARGUED` 固定上面的源归一化，并限制到秩二 TT 空间，记其单位算子为 $I$。沿用 $H=(G-L)/(w^2+9)$，其中 $L$ 由 $\pm3i$ 的原读数决定。取厄米实部，两条读数是 $R_s=\operatorname{Re}[-isH(-is)]=\int s^2/(x^2+s^2)\,d\rho(x)$，$s=1,2$。设正谱支撑在 $\{0\}\cup[g,\infty)$ 的有限质量坐标上，其中无量纲下界 $g>0$ 独立给定。在固定参照空间动量模 $M$ 的平直实现中，$m^2=\gamma M^2x$，所以有质量支满足 $m^2\ge\gamma M^2g$。固定非零动量处的能量下界与这个不变质量下界是不同的量。

记 $K=\rho(\{0\})$。有质量部分在 $|w|<g$ 解析，故 $H$ 的零质量留数为 $K$，原交换 $G$ 在 $w=0$ 的留数为 $9K$。树级目标 $20I/w$ 的两条滤波读数都是 $bI$，其中 $b=20/9$。以 $d\rho/(1+x^2)$ 衡量有质量部分，它对 $R_1$ 的贡献是 $R_1-K$，而对 $R_2-R_1$ 的贡献还要乘 $3x^2/(4+x^2)$，其最小值是 $a=3g^2/(4+g^2)$。因此 $R_2-R_1\succeq a(R_1-K)$。若每条读数的绝对算子范数误差为 $\|R_s-bI\|_{\mathrm{op}}\le\varepsilon$，则 $R_1\succeq(b-\varepsilon)I$ 且 $R_2-R_1\preceq2\varepsilon I$，从而

$$
9K\succeq 9\max\!\left(0,b-(1+2/a)\varepsilon\right)I .
$$

这个下界可达到。令 $\varepsilon_* = ba/(a+2)=b\,3g^2/(8+5g^2)$，$\delta=\min(\varepsilon,\varepsilon_*)$。在一条偏振上取零质量滤波权 $b-(1+2/a)\delta$，并在 $x=g$ 放滤波权 $(1+g^2)2\delta/a$。该方向的两条读数是 $b-\delta,b+\delta$，另一偏振仍取纯零质量权 $b$。因此闭误差界仅在 $\varepsilon<\varepsilon_*$ 时强制秩二。$g=1$ 时，条件为 $\varepsilon<20/39$，原留数的锐下界为 $\max(0,20-39\varepsilon)I$。在等号处，一条偏振可失去零质量原子。若两条偏振都采用这一构造，则等号处也容许纯有质量谱。若谱类缺少共同正质量隙，让有质量原子趋向 $x=0$，任意正容差内都可出现秩一见证。零误差时，$R_2-R_1$ 的核只在 $x=0$ 消失，正性仍强制全部滤波权在零质量处。[两条实读数的锐界与有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4b107483009c8f659db6aa77299639f6d3f7505f/experiments/ch39-omega-research/replay/ch39-tt-mass-gap-probes.md#L44-L63)

即使有共同的有质量支下界，任意一组共同读数也未必能分辨零质量极点。取 $\gamma=3/10$。一套正谱有留数 $20I$ 的零质量极点及从 $m^2=3M^2/5$ 开始的连续有质量谱，另一套只有从 $m^2=3M^2/10$ 开始的连续谱。两套 $G$ 在 $w=\pm i,\pm2i,\pm3i$ 及静态点 $w=10/3$ 完全相等。两套的有质量权都使 $R_2-R_1$ 在 TT 空间上正定，共同数据没有达到纯极点目标的零增量。[七点同读数的正谱构造与质量单位](https://github.com/the-omega-institute/trureturing-experiments/blob/3fe22eea6099225a20ea2fc370eff51c66c4ae90/experiments/ch39-omega-research/replay/ch39-seven-frequency-gravity-spectra.md)

两条实读数界定的是固定 TT 源空间中的零质量留数。第四问还需从同一个相互作用配分函数的缩放极限导出正谱、所用质量隙或等效红外谱证据、洛伦兹协变性、物质与引力顶角以及绝对标定。[第四问](ch15-unified-verdict-and-open-roadmap.md#prob-ou-q4-lorentzian-gravity-and-dark-energy)

`ARGUED` **任意读数尺度。** 将上述 $(1,2)$ 误差界推广到任意尺度 $0<s_1<s_2$ 及任意非实频率 $w$，经尺度修正的预测式 $R_{s_1}/w-I_{s_1}/s_1$ 相对 $\sqrt{\mathrm{tr}\,R_{s_1}\,\mathrm{tr}(R_{s_2}-R_{s_1})}$ 的尺度一致锐常数为 $\frac{|s_1^2+w^2|}{|w|s_1\sqrt{s_2^2-s_1^2}}\frac{|w+i s_2|+|w-i s_2|}{2|\mathrm{Im}\,w|}$，而未作尺度修正、保留 $+I_{s_1}$ 的形式在 $s_1\ne1$ 时一致常数为无穷大。固定 $s_1$ 时，除有限尺度零误差例外 $w=\pm i s_1$ 外，该常数随 $s_2$ 严格递减并在 $s_2\to\infty$ 时趋近下确界 $|s_1^2+w^2|/(|w|s_1|\mathrm{Im}\,w|)$。加入第二读数项 $\kappa(R_{s_2}-R_{s_1})$ 能严格降低常数，当且仅当 $\mathrm{Re}\,w\ne0$ 或 $|\mathrm{Im}\,w|>s_2$（且 $w=\pm i s_1$ 除外）。 [#5745](https://github.com/the-omega-institute/trureturing-books/issues/5745#issuecomment-7342709878)
