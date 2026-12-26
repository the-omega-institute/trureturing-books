# G.9 实际圆弧体注册与切标架输运

## 极小圆弧体的全局有理射影反射 {#ou-revolved-projective-reflection}

`ARGUED` 采用[量子几何 §30.4.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch30-s04-dual-arc-time-and-causal-diamond-envelope.md) 的实际子午圆弧方程。令 $V$ 为三维纺锤体的二维横向盲平面，或四维推广的整个四元数虚部空间。对于 $a>0$ 且 $0\ne b\in V$ 的非零射影旋量 $q=[a+b]$，置 $x=a/\sqrt{a^2+B}$、$y=\sqrt B/\sqrt{a^2+B}$、$v=b/\sqrt B$ 及 $B=b\cdot b$。实际因果坐标上的边界读数为

$$
U=\frac{1+y-x}{2},\qquad W=\frac{x+y-1}{2}v.
$$

由 $x^2+y^2=1$，径向宽度 $r=|W|$ 满足 $(U-1/2)^2+(r+1/2)^2=1/2$。反过来，对普通边界点取 $x=1+r-U$、$y=U+r$、$v=W/r$，所得 $x,y$ 均为正，并位于带方向标记的单位子午圆上。标量射线给出过去尖端，所有纯虚射线给出未来尖端。将纯虚射影子空间塌缩为该尖端后，从紧致实射影商到旋转体边界所得连续双射即为同胚。实体内部还有一个相对径向坐标。

原文过去—未来映射 $(U,W)\mapsto(1-U,W)$ 交换 $x,y$ 并保持 $v$。其在普通射线上的全局有理齐次实现为

$$
F(a+b)=B+ab,\qquad F(F(q))=aBq,\qquad N(F(q))=B N(q),\qquad N(q)=a^2+B.
$$

当 $q$ 为整系数四元数时，$F(F(q))=aBq$ 与 $N(F(q))=B N(q)$ 分别是冻结定理 [`meridian_reflect_twice`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_twice) 与 [`meridian_reflect_dot`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_dot)。它们两端都是坐标的四次齐次式，故对有理坐标乘公分母 $m\ne0$、套用定理、再除以 $m^4$，即得同一公式。本页所引各定理都只陈述整数或整系数四元数，严格端的冻结记录只用 `OmegaInit` 与 `OmegaMath`、公理为空，官方端记有 `propext`。一般实数坐标的情形 Lean 未覆盖，由直接展开得到，仍为 `ARGUED`。在普通射线上，已有 Omega 三元堆运算 $[b,q,1]=[b\bar q]=[B+ab]$ 实现此门，其中选取当前输入的虚部 $b$（整数情形见 [`meridian_reflect_heap`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_heap)）。每条有理射线都有整数代表，当 $a\ne0$、$B\ne0$ 时作用两次回到原射线（[`meridian_reflect_ray_twice`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_ray_twice)）。另行交换两尖端后，这在有理边界载体上亦为射影对合。在仿射射线图 $t=b/a$ 上是有理反演 $t\mapsto t/(t\cdot t)$，紧化后交换零点与无穷点。代入原书弦斜率 $x=2m/(1+m^2)$、$y=(1-m^2)/(1+m^2)$，以 $(1-m)/(1+m)$ 替代 $m$ 恰交换两坐标。指定半拍射线 $[1+i]$、$[1+j]$ 于赤道固定，其模平方类均为二。普通有理射线的实几何读数允许代数数。塌缩纯虚尖端后，整个射影商上的连续过去—未来映射有确定定义。

径向等价关系有完备有理不变量。置 $J=a^2B/(a^2+B)^2=x^2y^2$。对正的平方量 $A,B,C,D$，有精确因式分解

$$
AB(C+D)^2-CD(A+B)^2=(AD-BC)(BD-AC).
$$

对任意整数 $A,B,C,D$，[`radial_invariant_eq_iff`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.radial_invariant_eq_iff) 证明 $AB(C+D)^2=CD(A+B)^2$ 当且仅当 $AD=BC$ 或 $BD=AC$。有理数情形可将 $(A,B)$ 与 $(C,D)$ 各乘公分母化为整数，且 $A+B,C+D\ne0$ 时左侧等式就是 $J$ 相等。平方量为正时，这两种情形即径向比的平方相等或互为倒数，而正数的平方决定其自身，故两个正径向比对应相等的 $J$ 当且仅当两比相等或互为倒数。实数情形由上述因式分解得到。结合有向横向方向，它恰识别原射线及其过去—未来反射。实际宽度由 $r=(\sqrt{1+2\sqrt J}-1)/2$ 决定，最大值 $J=1/4$ 恰在赤道取得。

跨子午方向的旋量几何差异亦有精确公式。对 $q=(a,b),p=(c,d)$，置 $B=b\cdot b$、$D=d\cdot d$、$z=b\cdot d$。齐次点积为 $F(q)\cdot F(p)=BD+acz$，平方变化满足

$$
(F(q)\cdot F(p))^2-BD(q\cdot p)^2=(BD-a^2c^2)(BD-z^2).
$$

整系数 $q,p$ 的这一恒等式是 [`meridian_reflect_gram_change`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_gram_change)。它对 $q$ 与 $p$ 各为四次齐次，分别乘公分母再除回即得有理坐标情形，实数情形由展开得到。除以正的 $BDN(q)N(p)$ 即为投影保真度的精确变化。对 $B,D\ne0$ 的非零整系数 $q,p$，[`meridian_reflect_kappa_iff`](lean:D5/S3/Quantum/AURICOmega/HalfBeatConnector.meridian_reflect_kappa_iff) 证明保真度不变当且仅当 $BD=a^2c^2$ 或 $BD=z^2$；保真度只依赖射线，故有理射线同样适用。在 $a,c>0$ 时，前者即两个正径向比互为倒数，后者即虚部方向共线，此时方向因子消失。所以虚部方向不共线时，保真度恰在两个正径向比互为倒数时保持，增减由第一因子决定。实际欧氏边界度规另有横向尺度。置 $x=\cos\theta$、$y=\sin\theta$、$r(\theta)=(\cos\theta+\sin\theta-1)/2$。由 $U'^2+r'^2=1/2$，诱导线元为 $d\theta^2/2+r(\theta)^2d\Omega_V^2$，其中 $d\Omega_V^2$ 是单位方向球度规。它在 $\theta\mapsto\pi/2-\theta$ 下保持。恒角速度给出恒定的几何子午弧长速率。圆球旋量线元的横向因子为 $\sin^2\theta$，在此反射下通常变化。两种精确度规读数给出实际路径钟注册的几何条件。

**哪些原生作用能通过这个商？** `ARGUED` 以 $\rho$ 表示上述边界注册，令 $E=\mathbb R1\oplus V$，$\dim V\ge2$。对 $E$ 的正交自同构 $L$，$\rho L$ 在塌缩纤维 $\mathbb P(V)$ 上为常值，当且仅当 $L(V)=V$。事实上，可逆线性映射将不同射线映到不同射线，故整个 $\mathbb P(V)$ 的像不能落在一个普通单点纤维内，只能仍在塌缩纤维内；维数相同给出相等。反向由唯一非单点纤维的不变性立即成立。正交性又使此条件等价于保持标量射线。若原生算子先定义在整个四元数空间上，应用此判据前还须有 $L(E)=E$。

令 $S=\{(1+\alpha_1i+\alpha_2j+\alpha_3k)/2:\alpha_j=\pm1\}$。在整个虚部空间的推广上，原生词端点 $L(q)=Aq\bar B$，$A,B\in H$，通过商的充要条件为

$$
L(1)=A\bar B=\pm1,\qquad A=\pm B,\qquad L=\pm\operatorname{Ad}_B.
$$

这里 $H=Q_8\cup\{(\pm1\pm i\pm j\pm k)/2\}$ 为已有 Hurwitz 单位群，$Q_8=\{\pm1,\pm i,\pm j,\pm k\}$。取 $s=(1+i+j+k)/2$，关系 $s^3=-1$、$sQ_8s^{-1}=Q_8$ 给出三个陪集 $Q_8,Q_8s,Q_8s^2$ 及其 24 个元素。全部原生词确实生成 $G=(H\times H)/\{\pm(1,1)\}$：固定第二因子后，两个字母之比给出 $(u\bar v,1)$；Hamming 距离二的这些比生成 $Q_8$，而取 $u=s,v=\bar s$ 得到 $s^2$，其中 $s=(1+i+j+k)/2$、$s^3=-1$。因此这些比生成 $H$；交换左右亦然。共轭 $H\to\mathrm{SO}(3)$ 的核恰为 $\{\pm1\}$，其像由 $Q_8$ 的四种偶符号变化与 $s$ 的三循环组成。所以通过整个虚部商的词端点恰有 24 个带符号算子、12 个射影作用。它们作用为 $(U,W)\mapsto(U,R_BW)$，保持上述边界度规、固定两尖端，且由保持标量坐标与虚部模平方而与 $F$ 交换。$F$ 自身交换两尖端，故不是其中一个原生作用。

对单个地址，两因子都在 $S$，标量部分均为 $1/2$，故 $A=-B$ 不可能；恰有 $A=B$ 的 **8 个／64 个**字母通过这个较大边界的商。对原来选定的 $V=\operatorname{span}(i,j)$，还须 $R_B(V)=V$。上述偶符号三循环群中，两个非平凡坐标循环都移走 $k$ 轴，只有 $\operatorname{Ad}(Q_8)$ 的四个对角旋转保留此平面。因此选定纺锤体的词端点有 8 个带符号算子、4 个射影作用；每个等因子单字母都是非平凡三循环，故 **0 个／64 个**单字母全局适用。一个词的净端点即使通过商，其中间指令仍可能离开选定平面；此分类不改变完整字母表或逐指令路径。

**同一地址在反射前后的钟何时相等？** 对正共轭代表 $L=\operatorname{Ad}_B$，在普通射线上写 $q=a+b$，$a>0$、$D=b\cdot b>0$、$N=a^2+D$，并令 $c=b\cdot R_Bb/D$。将已有 $F$ 内积公式用于 $q,Lq$，得到原始归一化带符号内积

$$
u=\frac{a^2+Dc}{N},\qquad u_F=\frac{D+a^2c}{N},\qquad
u_F-u=\frac{(D-a^2)(1-c)}{N}.
$$

当两边都在实际锐角域 $0<u,u_F<1$ 时，$-\log u$ 的单射性说明钟相等当且仅当 $D=a^2$ 或 $c=1$。后者等价于 $R_Bb=b$，是内积一的固定边，已被锐角规则排除。因此非平凡共同锐角边的精确相等域就是赤道。每个这样的非恒等共轭在其固定轴附近都有 $0<c<1$ 的移动方向；在那里选择不等的标量与虚部大小，就给出两条锐角边及不等的钟。实射影赤道含全部方向；有理射影赤道也含 $[1+i]$ 等点，但有理单位旋量不在其上，因为这将要求有理 $a$ 满足 $a^2=1/2$。$F$ 保持有理射线，却一般不保持可有理单位归一化的子集。

钟差亦可发生在两侧都为有理单位的实际边上。取地址 $30030$，即 $s$ 的共轭，令 $q=(3+4i)/5$、$Lq=(3+4j)/5$。反射后的正单位代表为 $(4+3i)/5$、$(4+3j)/5$，故

$$
u=9/25,\qquad u_F=16/25,\qquad
\tau=\log(25/9),\qquad \tau_F=\log(25/16).
$$

四点均在选定 $i,j$ 平面，此局部边例不意味着该地址全局保持这个平面。普通域公式不代入两尖端：标量点被正共轭固定，内积一；纯虚方向间可能有正锐角耗时，即使两注册端点都为未来尖端。$-\operatorname{Ad}_B$ 与正代表有相同射影端点，却使原始带符号内积变号，故不能在锐角钟中互换。一个词的净端点也不决定其逐指令钟之和。边界度规的 $F$ 等距性、带符号内积、词端点与累加指令钟由此各有明确范围；相应完整加权核的商下降问题见[下面的平稳观测检验](#ou-boundary-native-observation)。

有限连接门群具有内在算术限制。每个有理射影相似变换有正有理的模平方乘子，因此由有限个这种变换及其逆组成的任意词，其模平方类乘子仅位于由这些平方类生成的有限子群。实际边界反射的乘子 $[B]$ 随方向变化。即使限于二维横向盲平面，它在有理单位输入上也实现无穷多个平方类。任取 $V$ 中非零且充分小的有理向量 $t$，单位旋量

$$
q=\frac{1-t\cdot t+2t}{1+t\cdot t}
$$

具有正标量及虚部模平方类 $[t\cdot t]$，有理缩放 $t$ 保持此类。正整数 $m$ 的 $m^2+1$ 有无穷多平方类。否则取 $m$ 为所有这些无平方因子代表中的有限素数之积，$m^2+1$ 与各素数互素，故必为平方，与 $m^2<m^2+1<(m+1)^2$ 矛盾。例如有理单位 $q=(2+i+2j)/3$ 的反射射线为 $[5+2i+4j]$，模平方类五。原生门保持全部平方类，模平方类乘子为一和二的二元八面体半拍扩展亦无法由此输入达到该射线。精确非线性有理反射提供整个粘合边界上的方向规则，其复合内核恒等式有适于严格 Omega 算术账本的整数多项式形式。

当 $\dim V\ge2$，普通区域上多项式射线代表的最小齐次次数为二。坐标 $(B,ab_1,\ldots,ab_d)$ 无公因子，因为后面坐标的最大公因子为 $a$，而 $B$ 与 $a$ 无关。任何于有理开域表示同一射线的多项式坐标组，其对应二阶子式在 Zariski 稠密集上消失，故恒等消失。它必为此互素坐标组的多项式倍数，次数至少为二，且在标量尖端消失。这给出单独尖端规则的精确算术原因。

### 急性原生词的可达性与尖点合并 {#ou-boundary-full-acute-orbits}

`ARGUED` 允许中间旋子遍历全部四个坐标，每个字面地址都施加严格重叠条件。任一起始单位旋子的有符号可达态恰为其全部双侧 Hurwitz 轨道。对实部为 $1/2$ 的字面纯左乘因子 $h$，可写 $h=ca$，两因子仍属同一字母表。从 $h$ 翻转一个虚部符号得到 $a$，再取 $c=h\bar a$。依次应用地址 $(a,b)$、$(c,\bar b)$ 可从 $q$ 到达 $hq$。两步重叠为 $\langle b,x\rangle$、$\langle b,y\rangle$，其中 $x=\bar q a q$、$y=\bar q\,\bar a\bar c a\,q$。$x,y$ 的实部与内积均为 $1/2$，故其虚部单位方向满足 $X\cdot Y=1/3$。

立方体的四条对踵单位对角线二阶矩之和为 $4I/3$。因此有一条 $\epsilon$ 满足 $(X\cdot\epsilon)(Y\cdot\epsilon)\ge1/9$。选择符号使 $s=X\cdot\epsilon$ 和 $t=Y\cdot\epsilon$ 都为正。取 $b=1/2+(\sqrt3/2)\epsilon$，两步指令的重叠积为 $(1+3s)(1+3t)/16\ge1/4$。若某一步的重叠等于一，则该步固定当前旋子，可省去。此时另一步重叠为 $1/2$。由此，一个纯乘因子最多用两步严格急性指令实现，时钟至多 $2\log2$。以四元数共轭得到同样的纯右乘界。

除 $-1$ 外，每个 Hurwitz 单位都是最多两个字面因子的乘积，$-1$ 是这些因子的三次幂。轴向单位可选轴向符号匹配的首因子，负实部半单位是平方。双侧因子共同反号，可以消去一个 $-1$ 因子并改变另一侧的符号。因此任一有符号轨道端点最多经八步严格急性指令到达，累计时钟至多 $8\log2$。[精确因子与重叠推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308936394)

注册后，直接词端点关系不传递。过去尖点 $[1]$ 和外半圆顶 $[1-i]$ 都有词通向未来尖点，前者到达 $[i]$，后者到达 $[i+j]$。两者有不同有理平方范数类，所以注册之前无词连通。由注册后词端点生成的等价关系恰好合并所有与纯虚纤维相交的射影 Hurwitz 轨道。合并类为十二个截面 $\{[q]:\langle h,q\rangle=0\}$ 的并，其中 $h$ 取 Hurwitz 单位射线。这由 $\operatorname{Re}(Lq\bar R)=\langle\bar L R,q\rangle$ 得出。并集之外每个轨道自成一类。整个所选平面 $E$ 属于其中一个截面，因为左乘 $k$ 将其送到纯虚纤维。

### 锐重叠阈值与大标记谱隙 {#ou-boundary-native-acute-spectral-gap}

`ARGUED` 使用单位旋子的完整原生轨道，允许中间态遍历四个坐标。带符号重叠 $u$ 满足 $0<u<1$ 时地址可用。射线上的重叠用输入的同一个有号提升及其原地址像计算，换号不改变 $u$。记 $U$ 为最大可用重叠，$B$ 为只保留 $u\ge B$ 的边仍使轨道连通的最大阈值。每个轨道都有 $B\ge1/2$，且恰在起始旋子归一化 Hurwitz 单位群时取等号。

对地址 $((1+\alpha)/2,(1+\beta)/2)$，重叠为 $(1+x\cdot\beta)/4$，其中 $x=\bar q\alpha q$、$\|x\|^2=3$。固定 $\beta$ 三个符号的乘积后，内积最大值至少是 $\sum_i|x_i|-2\min_i|x_i|\ge\max_i|x_i|$。若 $x$ 不在立方体对角线上，该下界严格大于一，且 Cauchy 不等式排除重叠一。令 $S=\{h\in H\mid\operatorname{Re}h=1/2\}$，即八个实部为正的半单位，作为字面地址的因子。对代表元 $(1+\beta)/2\in S$，$\beta$ 的三个符号乘积标记其在 $H/Q_8$ 中的非平凡陪集，因为共轭以两个方向之一循环置换坐标轴。代表元变号后陪集不变。先选取实部为正的代表元，再读符号乘积。

若两个无向对角轴均送到对角轴，共轭便是八面体旋转。将两轴定向到内积 $1/3$，八面体群在第一个有向对角上传递，其稳定子循环置换与它具有该内积的另外三个方向。匹配两个线性无关向量即唯一确定旋转，所以它保持 Hurwitz 单位群。故正规化子外的种子至少有六个左因子，各自在 $u>1/2$ 的地址中配到两种右陪集标记。交换左右得到同一结论。强地址子群的两侧投影都生成 $H$。同一陪集的两个不同所选因子的比为 $Q_8$ 中的非中心元，由半单位共轭可生成全部坐标轴。半单位也生成三阶商群。

两侧投影均满的子群由一对同构商群的等式给出。两侧与恒等元配对的集合是正规核，子群内的配对定义商群同构。$H$ 的任何真正规子群包含于 $Q_8$。若含 $Q_8$ 外的元素，其与坐标单位的非中心交换子经共轭生成 $Q_8$。因此真子直积必须使两侧三阶标记对应，因为在每个非平凡商中，$Q_8$ 的像是唯一的 Sylow 二子群。同一左因子可配两个不同的右标记，排除该约束。所以强地址子群是满直积，得 $B>1/2$。正规化子情形的有号轨道为 $qH$，唯一可用重叠是 $1/2$。每个增量 $h\in S$ 都可实现。实部为 $-1/2$ 的增量重叠为负，因此不满足有号急性守卫。翻转 $h$ 的一个虚部符号得到 $a\in S$，令 $c=h\bar a$，则 $\operatorname{Re}c=\langle h,a\rangle=1/2$，取 $q^{-1}Lq=c,\ \bar R=a$ 即可。这些增量生成整轨道。[锐阈值与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313485171)

取重叠权 $u^s$、$s\ge0$ 的归一核 $P_s$。共轭置换地址且保留重叠，故有号或射影轨道上的均匀律平稳。边权重叠至少为 $1/2$ 的生成树给统一谱隙 $1-\lambda_2(P_s)\ge2^{-s}/(32\cdot288\cdot287)$。对任意两点沿树路径用 Cauchy 不等式，其平方差至多为树边平方差之和的 287 倍。轨道大小 $n\le288$、权行和 $Z_s\le64$ 时，每条树边的电导至少为 $2^{-s}/(nZ_s)$。一对互逆地址在三周期上作用，或固定一个被守卫排除的状态，故 $P_s\ge-I/2$。这些界适用于单轨道，或轨道混合准备中垂直于轨道常数的部分。[一致谱隙及符号谱界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313202990)

现在固定一个轨道。令 $m_U$ 为每点最大重叠的地址数。先取只保留重叠严格大于 $B$ 的图的连通分量，再在分量常数函数上用重叠恰为 $B$ 的地址定义计数 Laplacian。每个分量的质量是其大小除以轨道大小，地址按重数累加。记其首个正特征值为 $\Lambda_B$。则

$$
1-\lambda_2(P_s)=\frac{\Lambda_B}{m_U}(B/U)^s(1+o(1))
\qquad(s\to+\infty).
$$

把未归一型乘 $B^{-s}$，较大权发散、较小权消失。取分量常数的试探函数给出上界 $\Lambda_B$。有界缩放能量的单位零均值极小元可取收敛子列，极限在每个分量内为常数。保留临界权项得匹配的下界。行和为 $m_U U^s(1+o(1))$。当 $B=U$ 时，严格大于 $B$ 的图只有单点，公式仍成立。冻结模块 `D5.S3.Zeros.GRH` 的定理 `riemannHypothesis` 给出 $\zeta$ 的每个非平凡零点位于临界线。在这个纯幂核中，固定 $\kappa>0$，在正纵坐标 $\gamma$ 处取 $s=\kappa\gamma$ 作为模型的权重标定。沿趋向无穷的正零点纵坐标序列，$s\to\infty$，固定轨道的速率为 $\exp[-\kappa\gamma\log(U/B)]$，首系数由该轨道的重叠数据给出。[大标记谱隙与分量质量](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313335318) · [临界线冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### 大标记最坏谱隙与正规化子邻域的极限 {#ou-boundary-native-acute-minimax-gap}

`ARGUED` 以八个实部为 $1/2$ 的 Hurwitz 半单位作均匀游走 $T$。记其谱隙为 $\delta_T$，有符号情形为 $1/2$，射影情形取反足偶函数而为 $1$。充分大的 $s$ 下，完整急性轨道的谱隙对起点取下确界，得到 $3\delta_T/(2^s+3)$。自由起点趋向正规化子元素时逼近该值，每个实际轨道的谱隙都严格较大。

把 $q$ 的轨道函数提升到 $G=(H\times H)/\{\pm(1,1)\}$ 上的 $F(g)=f(gq)$，取均匀质量。射影情形要求在中心反足变换下为偶。64 个字面地址作为右卷积增量，通过严格守卫时权为 $w_a=u_a^s$，否则为零。记 $Z=\sum_a w_a$。未归一能量为 $\frac12\sum_a w_a\|F(\cdot a)-F\|_2^2$。

若单位范数零均值的极小子在 $2^s$ 倍能量下有界，则起点必趋向正规化子。否则，极限起点上 $1/2<u_a<1$ 的地址生成全群，每项缩放权重都发散。极限函数被迫在这些右平移下不变，故只能为常数。左乘正规化子元素的逆置换字母表，因此可令 $q=\exp(v)$ 趋向 $1$。在 $q=1$ 时，守卫删去恒等边，谱隙为 $\delta_T$。非零小 $v$ 的等因子地址重叠为 $1-O(\|v\|^2)$。八个地址或者全部合格，或者在四条虚对角轴之一上删去两个。余下地址生成 $1$ 的对角稳定子 $K$，因为两个具有同一非平凡 $H/Q_8$ 标签的不同半单位之比是非中心四元数单位。缩放能量有界迫使极限函数在每个陪集 $gK$ 上常值。

只差一个虚符号的 24 个地址满足 $u_a(\exp(v))=1/2+d_a\cdot v+O(\|v\|^2)$，其中 $d_a=-\alpha\times\beta/2$，$\alpha,\beta$ 是两组三元符号。梯度为 $(0,\pm1,\pm1)$ 及循环置换所得的十二个方向，每个出现两次。若 $s\|v\|\to\infty$，沿子列有某个固定临界地址满足 $d_a\cdot v\ge c\|v\|$，其缩放权重发散。这个地址和 $K$ 生成全群。该地址把 $1$ 送到半单位 $h$，与对角元素相乘得到 $(h,1)$，再通过 $K$ 共轭取得同标签的四个半单位。

若 $sv\to t$ 有限，令子列上合格的等因子地址数为 $m$，则 $Z\to m$。在 $gK$ 上常值的函数写成 $F(g)=f(g1)$。固定 $g1=x$ 后，写 $g=(xb,b)$，则 $b$ 在忽略符号后均匀。临界右增量所得读数为 $x\,b h\bar b$，其中 $h$ 为半单位。因此读数在同标签的四个半单位增量上均匀。两个标签类互为逆，均匀 $x$ 下的平方差均值相同。每个临界右增量给出两倍的 $T$ 能量为积分平方差。临界缩放权的极限总和为 $8C(t)$，其中

$$
C(t)=\cosh(2t_1)\cosh(2t_2)+\cosh(2t_1)\cosh(2t_3)+\cosh(2t_2)\cosh(2t_3).
$$

在极限极小子上保留临界地址，给出 $2^s(1-\lambda_2)$ 的下界 $8C(t)\delta_T/m$。取谱隙为 $\delta_T$ 的 $T$ 模式作用在 $g1$ 上作为试函数。靠近 $1$ 时起点稳定子包含于 $K$，射影稳定子包含于 $K$ 与中心反足子群的乘积，故试函数下传到实际轨道。等因子能量为零，两符号差地址的重叠趋零，缩放权重也趋零，因此得到相同上界。以 $o(1/s)$ 尺度趋向正规化元素且避开对角轴时，极限系数为 $3\delta_T$。达到此系数的任何序列都具有该尺度并最终离轴。

对固定 $s>0$，令自由起点趋向 $1$ 可得上界 $\lambda_*=\delta_T W_0/(8+W_0)$，其中 $W_0=24\cdot2^{-s}$。临界权趋向 $2^{-s}$，八个等因子权趋向一。若存在任意大 $s$ 的实际轨道获得至多 $\lambda_*$ 的谱隙，前述极限把候选起点限制在 $r=\|v\|>0$、$sr\to0$ 且八个等因子地址均合格。临界总权 $W$ 满足 $W-W_0\ge c2^{-s}s^2r^2$。令 $\xi_a=2u_a-1$，由梯度和为零且张满虚部，得 $\sum_a\xi_a\ge-Cr^2$ 和 $\sum_a\xi_a^2\ge c r^2$。对 $|s\xi_a|\le1$ 使用 $(1+\xi_a)^s$ 的二阶下界即得。

将提升函数分成陪集平均 $F_0$ 与正交余项 $F_1$。等因子未归一能量下界为 $c_0\|F_1\|_2^2$，其中 $c_0>0$ 为固定常数。临界地址在 $K$ 共轭下不变，故等权卷积与陪集平均可交换。每项临界权改变量为 $O(2^{-s}sr)$，将扰动的交叉项吸收到一半等因子下界后，$\|F_0\|_2^2$ 的系数至少为 $W\delta_T-O(2^{-2s}s^2r^2)$。弱地址总权为 $V\le24(Cr)^s$，且 $Z\le8+W+V$，故前一系数超出 $\lambda_*Z$ 的量至少为

$$
\frac{8\delta_T}{8+W_0}(W-W_0)-\lambda_* V-O(2^{-2s}s^2r^2)>0.
$$

对 $r\le1/s$，$\lambda_* V=o(2^{-s}s^2r^2)$ 一致成立，另一系数 $c_0/2$ 也严格超过 $\lambda_* Z$。矛盾证明充分大 $s$ 的下确界公式。经典 RH 的冻结定理给出 $\zeta$ 的每个非平凡零点位于临界线。固定 $\kappa>0$，沿无界正零点纵坐标序列 $\gamma$ 取 $s=\kappa\gamma$ 作为纯幂核标定。此时 $s\to\infty$，因而适用充分大标记的精确最坏谱隙。[单侧游走与谱重数](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7313202990) · [临界线冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### 有符号谱隙在两个有限标记区间的反例 {#ou-boundary-native-acute-finite-mark-obstructions}

`ARGUED` 对固定 $s>0$，严格原生轨道谱隙的下确界等于单位球上连续群矩阵谱隙的最小值。每个字面增量取权 $(u_a)_+^s$，增量固定起点时也保留权一。对实际轨道函数的提升，每个固定增量贡献零能量，删除它会减小分母。因此严格轨道谱隙具有连续群谱隙为下界。两者在自由起点一致。自由起点稠密，连续核行和为正，固定维数的对称矩阵谱隙连续，故得到下确界相等。射影情形在反足偶函数上同理。

对有符号自然四元数块，记 $M=\sum_a p_a\alpha_a\beta_a^{\mathsf T}$，其中 $p_a$ 是归一化连续权，$\alpha_a,\beta_a$ 是虚部符号三元组。互逆地址抵消四元数作用的线性项。对一枚实单位旋量试向量，剩余二次型为 $(1+\operatorname{tr} M^{\mathsf T}Q)/4$，其中 $Q$ 是它在三坐标上的正旋转。对 $Q$ 最大化得到该块最大特征值 $(1+\sigma_1+\sigma_2+\operatorname{sgn}(\det M)\sigma_3)/4$，三个奇异值降序排列。

取 $q$ 与 $(2+\sqrt5,1,1,1)$ 成比例，记 $h=2^{-s}$、$p=[(1+\sqrt5)/4]^s$。正重叠 $1/2,(1+\sqrt5)/4,1$ 的重数分别为 $18,12,2$。未归一矩阵为循环矩阵，首行为 $(2,2,2)+h(2,2,10)+p(8,-8,0)$。特征值模长为一个 $6+14h$ 和两个 $8\sqrt{h^2+3p^2}$，行列式为正。因此自然块谱隙为

$$
\frac{10h+9p-4\sqrt{h^2+3p^2}}{2+18h+12p}.
$$

自由起点趋于此旋量时，实际轨道谱隙的块上界趋于该值。它在 $0<s<s_0$ 时严格低于有符号正规化子极限谱隙 $12h/(8+24h)$，其中 $s_0\approx0.857764$。令 $x=p/h$ 和 $v=\sqrt{1+3x^2}$，差值的符号由 $7+9x-4v+h(3+9x-12v)$ 给出。前三项随 $x$ 增长。记 $G(x)=3+9x-12v$，则 $-G(x)\ge9x+3$ 且 $|G'(x)|\le12\sqrt3-9$。由于 $9\log 2>(12\sqrt3-9)\log[(1+\sqrt5)/2]$，$hG(x)$ 也随 $s$ 增长。该表达式从 $-4$ 增长至无穷，因此恰有一个正根。

标记二以上也出现有符号反例。在 $q=\exp(r\omega)$、$\|\omega\|=1$ 的连续核中，等因子总权和一符号差总权分别为 $8-8sr^2+O(r^4)$ 和 $24h+16hs(2s-3)r^2+O(r^4)$。固定 $s>2$ 时，两符号差权重为 $o(r^2)$。在 $r=0$ 的有符号谱隙空间，四个模式为 $g1$ 的实线性坐标。以 $d_a\cdot\omega$ 加权的一阶临界邻接，在 $g=(xb,b)$ 时将坐标 $f(g1)$ 送到 $8f(xb\omega\bar b)$。该像在极限等因子和临界整数邻接作用下的特征值为 $0,4$。前者来自虚部共轭平均，后者来自 24 个临界地址上的 $\sum L\omega\bar R=4\omega$。该算子在每个坐标模式上把范数放大八倍。由特征值方程消去此像，未归一谱隙的二次修正为 $-4h^2s^2\cdot64/(8+8h)$。归一化后，二次系数的符号由

$$
(4s-3)-(4s+3)h-24sh^2
$$

给出。其在二以上的唯一根为 $s_*\approx2.100186113$，在 $2<s<s_*$ 时为负。因此在这个区间，实际自由有符号轨道也给出低于正规化子极限的谱隙。恰在 $s=2$ 时，弱地址在二次阶贡献能量，完整有符号系数为 $2/5$。这给出两个大标记公式无法延伸的有限标记区间。

### 实际弧体到合并类的距离 {#ou-boundary-actual-acute-tip-metric}

`ARGUED` 取全虚部推广 $V=\operatorname{Im}\mathbb H$，在四维环境中的三维弧体边界上用内在长度，把上述急性原生词的识别定为零代价。若在原选定载体 $E=\operatorname{span}(1,i,j)$ 上采用允许离开 $E$ 的词，则对所有 $q\in E$ 有 $\operatorname{Re}(kq)=0$，其注册点都落入合并类。该选定载体诱导的商仅有一点，覆盖数为一。记 $a\le b$ 为单位旋子的十二个 Hurwitz 壁绝对配对中最小的两个，$o$ 为合并类。到 $o$ 的距离上下均受 $ab$ 的常数倍控制。

下界用原生不变量 $ab$，因为群置换十二条壁法向射线。将注册代表写为 $(u,sv)$，其中 $u=\cos\theta$、$s=\sin\theta$、$|v|=1$。实际线元的经向系数为 $1/\sqrt2$，角向半径为 $r(\theta)=us/(1+u+s)$。每项壁配对的经向导数至多一，每单位角度的角向导数至多 $s$。若 $u$ 是 $ab$ 的一个活跃因子，其角向导数为零，另一因子贡献至多 $us$。否则两个活跃因子都不超过 $u$，角向导数总和至多 $2us$。更换活跃配对时这些界几乎处处仍成立。故 $ab$ 对实际长度全局 Lipschitz，连续延伸到两尖点，并在零代价识别中守恒。上界先用原生作用把 $a$ 送到标量坐标。若 $b$ 有正下界，经线到未来尖点的长度为 $O(a)=O(ab)$。若 $b$ 小，固定 $a$ 并沿角向到第二壁，其法向的实部幅度至多 $1/2$、虚部范数 $\beta\ge\sqrt3/2$。所需角度为 $O(b/(s\beta))$，乘 $r(\theta)$ 得 $O(ab)$。这也保证商距离分离各点。任一从普通类出发的足够短路径链上，$ab$ 保持正下界，故实际线元控制圆旋子线元的正倍数。[实际尖点距离界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309345487)

同一识别下的实际与圆旋子商距离记作 $d_A,d_R$，则有统一正数 $c,C$ 使 $c\,d_R^2\le d_A\le C d_R$。实际线元在每个有符号表示下都不超过圆线元，并至少为圆线元的 $c a$ 倍。最小壁配对 $a$ 在圆度量下是 1-Lipschitz，且原生跳跃保持它，故长度 $L$ 的实际链上 $a^2$ 的变化至多为 $L$ 的常数倍。若链到达 $a\le\sqrt L$，两端都有 $a=O(\sqrt L)$，经合并类的圆商路径耗长 $O(\sqrt L)$。否则整条链的圆长度为 $O(\sqrt L)$。在两壁的正则交点处可令两个壁读数都为 $\epsilon$，实际与圆商到合并类的距离分别为 $\epsilon^2$、$\epsilon$ 阶，故二次指数是锐的。[双度量锐比较](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309433683)

当 $q$ 从壁面并集外趋近秩二壁系的正则交点时，$d_A([q],o)/(ab)\to1/(2\beta)$。正交壁系取 $\beta=1$，$A_2$ 交点取 $\beta=\sqrt3/2$。达到该系数的路径把 $a$ 作为标量，同半径经线角 $(1+o(1))b/(s\beta)$ 送到第二壁。壁面轨道的圆邻域中，$ab$ 对实际线长的导数有上界 $2\beta+o(1)$。若标量是某个活跃壁，另一壁的虚部法向长度为 $\beta$。在 $A_2$ 中若标量为第三壁，其绝对读数是 $a+b$，恰抵消两个角导系数之和。其他标量表示的标量与零有固定间隔，乘积导数趋于零。为使估计局部化，先让乘积保持在原值的固定正比例之上。累计圆长为 $\ell$ 时，第二因子至多 $b+\ell$。固定圆尺度的远行在首次下降之前至少耗费 $ab\log(1+\ell/b)$ 的正倍数，当 $b\to0$ 时超过上界路线。首次下降因此发生在局部，随后可令所选比例与邻域任意小。两个壁读数允许不等速趋零。[双壁首项常数](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309500391)

以 $o$ 为心的半径 $R$ 球，需 $\Theta(R^{-1/2})$ 个半径 $R/2$ 球覆盖。上界先去掉内球，余下有 $ab\asymp R$。在 $b\asymp B$ 的二进尺度上，$a\asymp R/B$。当 $B$ 小时，两个所选壁坐标与交圆相角形成统一坐标图。变化 $a$ 时固定 $b$ 为标量，变化 $b$ 和相角时固定 $a$ 为标量。分别用 $R/B,B,B$ 阶的网格步长，实际成本为 $R$ 阶，需 $O(1/B)$ 个中心。较大 $B$ 用单壁坐标固定有限个球覆盖。从 $B\asymp\sqrt R$ 起求和得上界。下界取法向 $1,i$ 两壁的正则交圆小弧，沿 $\sqrt R$ 阶角推入室内并令到 $o$ 的距离恰为 $3R/4$。步长 $M\sqrt R$ 的网格有至少 $cM\sqrt R$ 的普通圆轨道距离。短实际链须始终以 $R$ 阶距离离开 $o$，故 $ab\gtrsim R$。累计圆长 $\ell$ 上有 $b\lesssim\sqrt R+\ell$，链长至少为 $cR\log(1+M)$。选足够大的 $M$ 即使网格点两两相隔大于 $R$。[实际度量覆盖率](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309428218)

### 原生轨道的重叠层与回返概率 {#ou-boundary-native-acute-spectral-levels}

`ARGUED` 固定一条完整有符号或射影轨道，设其不同的严格合格重叠为 $v_1>\cdots>v_k>0$，令 $U=v_1$，记每个顶点上重叠为 $U$ 的合格地址数为 $m_U$。记 $K_j$ 为在保留重叠至少 $v_j$ 的各连通分量上常值的函数空间，$K_0$ 为全部函数，$n_j=\dim K_j$。拉普拉斯 $L_j$ 逐一计入重叠为 $v_j$ 的地址，原顶点取均匀质量。在 $K_{j-1}$ 上压缩后，其零核为 $K_j$。按升序记正特征值为 $\mu_{j,\ell}$，其中 $1\le\ell\le n_{j-1}-n_j$。若 $0=\lambda_1(s)\le\cdots\le\lambda_{n_0}(s)$ 为 $I-P_s$ 的特征值，则

$$
\lambda_{n_j+\ell}(s)=\frac{(v_j/U)^s}{m_U}\bigl[\mu_{j,\ell}+o(1)\bigr].
$$

将未归一拉普拉斯除以 $v_j^s$，较强层在 $K_{j-1}$ 上为零，其总和在正交补的单位球面上一致发散。当前层保留，较弱层消失。极小极大原理在 $K_{j-1}$ 的子空间上试探，给出前 $n_{j-1}$ 个特征值的上界。能量有界的正交特征向量组的极限位于 $K_{j-1}$，只保留当前层的能量即得同样的下界。在这个尺度下，其余特征值都发散。压缩零核的函数在较强边与当前层边上的差都为零，故属于 $K_j$。行权和为 $m_U U^s(1+o(1))$，给出归一化。用 $K_{j-1}$ 中的函数测试特征向量方程，可确定压缩特征空间的极限。对压缩算子的孤立正特征值，相应空间维数相等，因此谱投影在算子范数下收敛。

对移动自由单位旋量 $q_s=q_0+t/s+o(s^{-1})$，在共同的地址群或其反足商上同样成立。使用正极限重叠 $v_j$，包含趋向重叠一且在每个自由起点仍合格的地址。对地址 $a$ 定义 $d_a=\langle t,aq_0\rangle+\langle q_0,at\rangle$。层 $v_j$ 的权除以 $v_j^s$ 后趋于 $e^{d_a/v_j}$。按此给 $L_j$ 中每个地址加权，并用顶层权之和 $Z_U$ 代替 $m_U$。极限重叠为零的地址权比任意正层都小。对这样的权使用同一有限维论证即可。

固定轨道上，连续时间核 $e^{-t(I-P_s)}$ 在每个状态的回返概率相同。用原生作用改变起点时，共轭置换字面地址而保持其权。因此单点回返等于热迹除以 $n_0$。若 $t=\exp(sb)$ 且 $b>0$ 与所有实际出现的指数 $\log(U/v_j)$ 均不相等，回返概率趋于 $n_j/n_0$，其中 $j$ 是最后一个指数小于 $b$ 的层。在转变尺度 $t=\tau(U/v_j)^s$ 上，固定 $\tau>0$，回返概率趋于

$$
\frac{1}{n_0}\left[n_j+\sum_{\ell=1}^{n_{j-1}-n_j}
\exp(-\tau\mu_{j,\ell}/m_U)\right].
$$

较快特征值的贡献趋零，较慢特征值取指数后的贡献趋一。在时间尺度趋于无穷时，采用 $\lfloor t\rfloor$ 次离散原生步也得到上述极限。由逆地址对的谱界，$P_s$ 的负特征值绝对值不超过 $1/2$。趋近一的正转移特征值在 $t\lambda$ 有界时使 $(1-\lambda)^{\lfloor t\rfloor}$ 得到热核极限，在 $t\lambda$ 发散时其幂趋零。因此回返实验能辨认实际降低分量数的重叠层。

在 $v_j<U$ 时，分量过程本身也在 $(U/v_j)^s$ 尺度上按 Skorokhod $J_1$ 拓扑收敛。采用右卷积坐标，令 $K$ 为严格较强地址生成的子群。较强步在各陪集内游走，以至少常数倍 $(C/U)^s$ 的速率混匀，其中 $C$ 是最小的较强重叠。这来自生成树与谱下界 $-1/2$。临界增量在独立 Bernoulli 时刻出现，每步概率渐近于 $(v_j/U)^s$ 的某个正倍数。较弱步在任何有界缩放步数区间内消失。将每个临界增量在当前陪集的均匀律上平均，得到生成元为 $-L_j|_{K_{j-1}}/m_U$ 的连续时间极限，此处限制表示压缩。几何等待时间趋于对应的泊松到达时间。在有界缩放区间，混匀误差的概率由临界速率除以较强混匀速率控制。固定非自由起点的稳定子通过共轭保持较强子群及临界权，生成元故可下降到实际轨道的分量图，各分量按所含状态数加权。

固定正标定 $s=\kappa\gamma$，沿无界的正零点纵坐标取纯幂模型时，重叠层 $v_j$ 的缩放地址时间为 $\exp[\kappa\gamma\log(U/v_j)]$。`D5.S3.Zeros.GRH` 中的冻结定理 `riemannHypothesis` 给出零点的临界线位置。[临界线冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) 反足接通阈值给出精确的回返曲线。[三个谱带的比较](appendix-h-native-reflection-and-elapsed-time.md#ou-boundary-native-acute-three-bands)

在同一固定轨道上，完整 Poisson 持久标记混合将这些指数分层变成可测的慢松弛。取 Poisson 宽度 $a>0$、中心 $u$ 和固定正增益 $\kappa$，保留固定有限正权 $w$，令 $d=n_0$、$b_j=\log(U/v_j)$。原历元准备的隐藏标记回返超额 $E_n$ 满足

$$
E_n=C_O\frac{\log\log n}{\log n}
+o\!\left(\frac{\log\log n}{\log n}\right),\qquad
C_O=\frac{a\kappa}{\pi Z_a(u)d}\sum_j(n_{j-1}-n_j)b_j.
$$

这是 `ARGUED` 推导：$C_O>0$ 恰在顶层图不连通时成立；顶层连通则历元回返一致指数衰减。[完整尾部、混合极限与原生实例的证明](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)保留原 Poisson 归一化与所有地址。在[同一源保持钟的 Abel 回返](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-held-abel-return)中，分量准备保留 $C_O$，原 Palm 准备乘 $\tau_{\min}/\bar m_O$，其中 $\tau_{\min}=-\log U$，$\bar m_O$ 是原 Poisson 标记律下的平均单步时长。[逐点真实时间回返](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law)以逐时长层的停止乘积估计独立证明相同首项，并覆盖格点相位。

### 边界注册与原生平稳观测 {#ou-boundary-native-observation}

沿用[转移谱附录的全有理单位球扩展](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection)中的完整 64 地址核 $P$、群 $G$、全支撑高度律 $\mu$ 及归一化常数 $Z$，以及该处的实 Haar 准备。以下检验这些既定过程经上面注册后的观测，不改变其权重或准备。保留地址与原始钟所需的最粗状态是射影相等，完整必要性与充分性见[守卫下的返回层析](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state)。擦去地址后，每个更粗状态的联合端点／总时长障碍及平稳过去–未来钟相关，见[转移核的原始总时长证明](appendix-a-transfer-spectrum.md#ou-raw-duration-coarsening)。

<a id="ou-boundary-native-endpoint-limit"></a>

**有限端点值域的连续极限。** `ARGUED` 固定度量空间 $(E,d)$ 及 $I=[0,T]$，$T>0$。若随机路径 $Y_n$ 几乎必然满足 $|Y_n(I)|\le M$，其中正整数 $M$ 与 $n$、样本无关，且全部联合有限维分布弱收敛到几乎必然连续的过程 $Y$，则 $Y(t)=C$ 对全部 $t\in I$ 同时几乎必然成立，$C$ 可随机。各路径的值域允许不同；此结论不保证收敛或紧性，也不要求值之间有统一正距离。

对任意固定的 $M+1$ 个时刻，取有界连续函数

$$
\Phi(x_0,\ldots,x_M)=\min\!\left(1,\min_{i<j}d(x_i,x_j)\right).
$$

每条 $Y_n$ 的时刻组有重复值，故 $\mathbb E\Phi=0$；弱收敛使极限的期望仍为零，非负性使极限组也几乎必然有重复值。在可数稠密集 $D=(\mathbb Q\cap I)\cup\{0,T\}$ 上对全部 $M+1$ 元组同时排除零概率例外，得 $|Y(D)|\le M$。连续性及有限集闭性给出 $Y(I)\subseteq\overline{Y(D)}=Y(D)$。若路径离开 $Y(0)$，连续函数 $d(Y(t),Y(0))$ 将取遍非退化区间，矛盾。

在原生 `MODEL` 的有理或实单位载体中，每条有符号路径留在 $Gq_0$，至多有 288 个态；$G$ 含无不动点的反足变换，故反足不变的静态读数至多有 144 个值。每个 $n$ 允许不同的随机初态、持久标记 $z_n$ 及沿路径固定的读数 $f_n(q,z_n)\in E$，逐指令复合[原条件核](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)，并取

$$
Y_n(t)=f_n(q_{n,N_n(t)},z_n),\qquad N_n(t)\in\mathbb N_0.
$$

每个指标有限且可由路径决定；端点时间变换、分块与停止只选原端点。保持有符号守卫 $0<q\cdot g_aq<1$，不接受负重叠，不重抽持久标记。一般静态读数取 $M=288$，反足不变时取 $M=144$，进一步注册折叠只会减小值数。故上述随机常量结论覆盖准备与标记混合，无需平稳性、观测 Markov 性、不可约性或谱矩。

**端点与插值的不同合同。** 静态注册 $\rho$ 在固定实际边界的诱导 Euclidean 度量下取 $M=144$。完整字母表使用整个虚部空间的边界推广；原选定 $V=\operatorname{span}(i,j)$ 的纺锤体要求每个注册端点都在 $\mathbb P(\mathbb R1\oplus V)$，而全部门不保持此域。弧可在固定端点间经过无穷多个点；弧内相位、累计钟或历史读数超出静态端点合同。对同一目标中的插值 $\widetilde Y_n$，将结论转过去的充分条件是每个有限时刻组满足

$$
\max_{0\le j\le k}d(\widetilde Y_n(t_j),Y_n(t_j))\xrightarrow{\Pr}0.
$$

一致概率误差趋零是更强条件。对 $k=M$，两组 $\Phi$ 之差至多为 $\min(1,2\max_jd(\widetilde Y_n(t_j),Y_n(t_j)))$，其期望的上极限至多为任意 $2\delta>0$：误差超过 $\delta$ 的补项概率趋零。因此若插值自身有连续的联合有限维极限，同一稠密集证明使它为随机常量，无需先假设端点收敛。指定圆弧不保证这个误差条件。

单时刻边际不够：公平位 $B$ 的常量路径与在 $T/2$ 从 $B$ 跳到 $1-B$ 的路径有相同边际、不同联合律。该两值跳路径也说明连续性不可省；常量路径的值随 $n$ 交替为零、一则说明有限值域不保证收敛。这是按连续性分类极限，并未把连续端点扩散设为物理统一的必要条件。

<a id="ou-boundary-native-literal-arc-pair"></a>

**字面最短旋子弧的共同两时刻支撑。** `ARGUED` 在整个虚部空间的三维实际边界 $K=\rho(\mathbb{RP}^3)\subset\mathbb R^4$ 上，明确规定：每条合法地址边只走其两个有符号单位端点之间的最短大圆弧，再逐点作 $\rho$ 注册。允许任意走弧速率、相位和端点保持。此族的全部两时刻律及其弱极限落在同一个紧集 $\mathcal C\subset K^2$；$\mathcal C$ 在任意两个紧正则三维带的乘积中有六维体积零。因此在固定 $0<s<t$，它们不能逼近下述精确非退化反射法线时间扩散的两时刻律。这个结论不使用端点–插值误差趋零。

先补齐注册在两尖端的正则性。对有符号单位旋子 $q=a+b$，$a\in\mathbb R$、$b\in\operatorname{Im}\mathbb H$，注册的全局公式为

$$
\widehat\rho(q)=\left(\frac{1+\|b\|-|a|}{2},\frac{ab}{1+|a|+\|b\|}\right).
$$

普通域上选正标量代表即得本页开头的 $U,W$，因为 $(|a|+\|b\|-1)(|a|+\|b\|+1)=2|a|\|b\|$。此公式反足不变，在 $b=0$ 给过去尖端，在 $a=0$ 给未来尖端。范数与绝对值为 Lipschitz，分母至少为一，分子有界且 Lipschitz，故 $\widehat\rho:S^3\to K$ 全局 Lipschitz；不在尖端除以 $\|b\|$ 或 $a$。

令 $\mathcal A$ 为 64 个字面算子 $L(q)=Aq\bar B$，$A,B\in S$，并只为端点保持加入符号 $\mathrm{id}$。对 $e=(g,L)\in G\times(\mathcal A\cup\{\mathrm{id}\})$，置 $p=gq$、$c_e(q)=\langle p,Lp\rangle$。在 $c_e(q)\ge0$ 上用

$$
H_e(q,r)=\frac{(1-r)p+rLp}{\|(1-r)p+rLp\|},\qquad 0\le r\le1.
$$

对实际边 $0<c_e<1$，这是同一最短有符号大圆弧的重新参数化，不取绝对重叠或改选反足端点。分母平方为 $1-2r(1-r)(1-c_e)\ge1/2$，故 $H_e$ 在该闭域 Lipschitz。$c_e=0$ 给唯一四分之一圆，$c_e=1$ 给常路径；两者只用于闭支撑，不成为合法指令。端点注册相同也无需删边，例如纯虚端点可能同归未来尖端。

对每对 $e,f$，取紧参数域 $D_{ef}=\{(q,r,v)\in S^3\times[0,1]^2:c_e(q),c_f(q)\ge0\}$，定义

$$
\mathcal C=\bigcup_{e,f}\{(\widehat\rho H_e(q,r),\widehat\rho H_f(q,v)):(q,r,v)\in D_{ef}\}.
$$

这是有限个紧域的 Lipschitz 像，因而紧且闭。每条路径只有一个初始种子 $q$，全部原生端点为 $gq$，故任意两次读取必落入这同一个 $\mathcal C$。原始钟 $-\log c_e$、完整有符号／重数 Poisson 持久标记、有限正权与增益只改变选择和走弧时间，不改变此包含。逐序列改变这些参数、任意初始种子混合、时间重标度、分块和停止都仍成立，只要不重置种子、不另加空间连接轨迹。闭性及 Portmanteau 不等式给出 $\nu_n(\mathcal C)=1,\ \nu_n\Rightarrow\nu\Longrightarrow\nu(\mathcal C)=1$；单说每个有限模型奇异并不足以推出这一步。

体积比较可直接由覆盖证明。$S^3$ 的有限 Lipschitz 坐标图及两个相位区间可用 $O(\epsilon^{-5})$ 个直径 $O(\epsilon)$ 的格块覆盖；在每个与 $D_{ef}$ 相交的格块取一点，Lipschitz 像便由同阶数目的环境球覆盖。任意紧正则带乘积有有限光滑坐标图，度量密度有界、坐标与环境距离局部双 Lipschitz，故每个小球截得的六维体积至多为 $C\epsilon^6$，包括带的边界。总覆盖体积为 $O(\epsilon)\to0$，得到所称零体积；一般开正则带用可数紧带穷尽。两相位和共同三维种子给出五个参数；这里证明的是支撑包络，不是精确可达集。

**与精确法线时间扩散分离。** 固定[法线标架扩散](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion)的三维带 $M=[-L,L]\times S^2$，$0<L<\pi/(4\sqrt2)$。沿用其 $g=du^2+f^2g_S$、$f=(\sqrt2\cos(\sqrt2u)-1)/2$ 及 $a=\|dN\|_g^2=2+(2f+1)^2/f^2$；$M$ 以 $(u,v)\mapsto((1+\sqrt2\sin(\sqrt2u))/2,f(u)v)$ 嵌入 $K$ 的正则部分。目标为生成元 $\mathscr L=a^{-1}\Delta_g$、光滑测试在两切口满足 Neumann 条件 $\partial_u h=0$ 的保守反射扩散。其正规化平稳测度为 $Z_M^{-1}af^2du\,d\sigma$，但下面允许时间零处 $M$ 上任意初始概率 $\eta$，包括奇异或边界准备；$M$、生成元与边界条件始终固定。

此目标的正时间转移有体积密度。具体地，令 $\widetilde g=ag$。将 $d\mathrm{vol}_{\widetilde g}=a^{3/2}d\mathrm{vol}_g$、$\widetilde g^{-1}=a^{-1}g^{-1}$ 代入散度形式的 Laplacian，得到

$$
\mathscr L=\Delta_{\widetilde g}-\tfrac12\langle\nabla_{\widetilde g}\log a,\nabla_{\widetilde g}\,\cdot\,\rangle.
$$

$M$ 连通紧致、边界光滑，$f,a$ 光滑且有严格正上下界；故 $\widetilde g$ 完备，所示漂移光滑，Neumann 条件因法向仅乘正因子而不变。Wang 的 [*Harnack Inequalities on Manifolds with Boundary and Applications*, arXiv:0908.2888v2，导言第 1–2 页](https://arxiv.org/pdf/0908.2888v2)指出，在连通完备流形（可有边界）上，$\Delta+Z$、$Z\in C^2$ 的 Neumann 半群相对于任一等价于体积的测度有热核密度。这里只用此密度事实，不用其凸边界 Harnack 定理。$d\mathrm{vol}_{\widetilde g}=a^{3/2}d\mathrm{vol}_g$，所以可取 $P_r(x,dy)=p_r(x,y)d\mathrm{vol}_g(y)$，对每个 $r>0$ 和 $x\in M$ 成立。

Tonelli 与 Markov 性遂使固定 $0<s<t$ 的目标两时刻律具有密度

$$
\frac{d\nu^\eta_{s,t}}{d(\mathrm{vol}_g\otimes\mathrm{vol}_g)}(x,y)
=\left[\int_M p_s(z,x)\eta(dz)\right]p_{t-s}(x,y).
$$

故 $\nu^\eta_{s,t}(\mathcal C)=0$。在 $K^2$ 的环境 Euclidean 乘积距离下，$\psi(z)=\min(1,\operatorname{dist}(z,\mathcal C))$ 是有界连续测试，所有原生律及其弱极限的积分为零，而每个固定目标律都有 $\int\psi\,d\nu^\eta_{s,t}>0$：紧闭集外距离严格正，目标几乎必然在其外。这给出固定目标的正分离见证，不给数值下界，也不声称改变目标时统一正分离。额外的标架标记刷新保持同一基过程，故其基投影也受此检验。

上述六维比较专用于整个虚部空间的 $d=3$ 边界；$d=2$ 选定纺锤体不被完整 64 地址保持，不能类推该维数论证。更一般的静态读数仍用前面的有限值域定理；任意另选插值也须另检验，不能都称为这里的字面最短弧。

现有[可调有理腰部连接器](appendix-a-actual-normal-frame-dynamics.md#ou-waist-log-diffusion)、[随网格变化的法向标架扩散](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion)、[实际微观法线环路](appendix-a-actual-normal-frame-dynamics.md#ou-actual-microloop-spin-limits)及[增加一门后的稠密作用](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)保留其正构造：它们改变连接器或字母表，未受上述固定 $G\times\mathcal A$ 迹族约束。规定有限字也不提供实际程序的选门规则；[更广有理指令集](https://github.com/the-omega-institute/trureturing-books/blob/481e2ab7b24d43fee6d719fdbc2fc1406a67c0c5/books/quantum-geometry/zh/ch38-s14-omega-fractran-observer-rational-isa.md?plain=1#L152)每拍取首个格点闭合规则，无规则则停机，使用时须保留两条规则。经典 RH 仍为已证输入 [@thm-ou-ch03-imported-rh]。本结果是在指定 `MODEL` 内的 `ARGUED` 书面推导；物理路径律、物理权重与增益选择、一次／两次正交的物理等价及[四项零拟合物理导出](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#prob-ou-ch15-three-unclosed-red-lines)仍未解决。

**擦去地址后的边界转移。** `ARGUED` 沿用上面的极小圆弧体注册 $\rho$，先在整个虚部空间的推广上检验全部 64 地址核。求和后的商转移必须满足强可集总性：同一注册纤维内任意 $x,v$ 对每个边界事件 $D$ 都有 $P^n(x,\rho^{-1}D)=P^n(v,\rho^{-1}D)$。对每个严格正锐角权重及每个有限 $n\ge1$，现有全有理核都不满足这个条件。

取同为模平方类一的有理单位旋量

$$
x=i,\qquad v=(3i+4j)/5,\qquad
A=(1+i+j+k)/2,\qquad B=(1+i+j-k)/2.
$$

两输入都注册为未来尖端 $C$。实际地址 $g(q)=Aq\bar B$ 给出

$$
x\longmapsto y=(1+i+j-k)/2\longmapsto z=(1+i+j+k)/2,
\qquad x\cdot y=y\cdot z=1/2.
$$

每个原生词的左右因子均在 $H=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$ 内，所以 $x$ 的全部可达状态都在 $H$ 内；$v\notin H$，若某词把 $v$ 送到 $H$，其逆会迫使 $v\in H$，矛盾。$y,z$ 都是普通边界射线，其单位纤维分别为 $\{\pm y\}$、$\{\pm z\}$。字母 $g^{-1}$ 仍在实际字母表中，回边 $y\to x$ 的内积也是 $1/2$。奇数 $n$ 时，先重复 $(n-1)/2$ 次 $x\to y\to x$ 再到 $y$；偶数 $n\ge2$ 时，先重复 $(n-2)/2$ 次再走 $x\to y\to z$。所有边概率严格正。令 $D_n$ 分别为 $\{\rho(y)\}$、$\{\rho(z)\}$，则

$$
P^n(x,\rho^{-1}D_n)>0,\qquad P^n(v,\rho^{-1}D_n)=0.
$$

这给出每个有限分块长度的完整支撑障碍，独立于权重数值或平方类缺失。对原先 $V=\operatorname{span}(i,j)$ 的选定纺锤体，还有更早的定义域问题：上述 $y$ 已有非零 $k$ 坐标。

障碍也适用于这里指定的平稳初始律。令 $T=P^n$，$Q$ 为 $L^2(\mu)$ 中对 $\rho$ 可测函数的条件期望投影。可逆性给出精确算子恒等式

$$
QT^2Q-(QTQ)^2=QT(I-Q)TQ=((I-Q)TQ)^*((I-Q)TQ).
$$

对 $f=1_{\rho^{-1}D_n}=Qf$，左侧的二次型为 $\|(I-Q)Tf\|^2>0$，因为 $Tf$ 在同纤维内的 $x,v$ 处不同，且两点质量均正。等价地，对双向平稳隐藏链 $X$ 令 $Y_j=\rho(X_{jn})$、$r(q)=Tf(q)$。给定 $X_0$ 时隐藏过去与未来独立，可逆性使两侧条件概率均为 $r(X_0)$，所以

$$
\begin{aligned}
&\mathbb E[1_{D_n}(Y_{-1})1_{D_n}(Y_1)\mid Y_0=C]
-\mathbb E[1_{D_n}(Y_1)\mid Y_0=C]^2\\
&\hspace{2em}=\operatorname{Var}_\mu(r(X_0)\mid Y_0=C)>0.
\end{aligned}
$$

观测 Markov 性会使给定当前观测后的过去、未来独立，令此差为零；算子形式则要求两步转移为一步转移的平方。因此现有全支撑平稳有理边界观测在每个有限采样块上都不是 Markov 链。这是对所述准备律的结论，并非对所有其他初始律的排除。

<a id="ou-boundary-outer-top-five-state"></a>

**外半圆顶部的五态商核。** `ARGUED` 令每个中间旋子留在所选平面 $E=\operatorname{span}(1,i,j)$，从外半圆顶部 $[1-i]$ 出发。原生词轨道在此平面中有六条射线，代表为 $1\pm i$、$1\pm j$、$i\pm j$。上界可由算术得出。Hurwitz 因子保持 $1-i$ 的二进有理环及平方范数二。将二进有理向量的最小公共分母 $2^m$ 清去，得到 $\sum x_\ell^2=2\cdot4^m$。若 $m\ge1$，模四要求奇坐标数为零或四。分母最小排除零个奇坐标，四个奇坐标则在模八下给出余数四，与右侧矛盾。故坐标均为整数，其中恰有两项为 $\pm1$。限制在 $E$ 后得到六条射线。

将同样两个坐标非零的两条射线配成一组，共三组。从 $1-i$ 出发的平面内严格急性字面输出为 $1\pm j$ 和 $-i\pm j$，各有三个地址，重叠均为 $1/2$。该计数由两侧实部为 $1/2$ 的八个因子精确枚举得到。$E$ 上的四面体旋转传递作用于六条射线，并经共轭保持字母表，故每个顶点计数相同。对任意正重叠权，每个顶点以 $1/4$ 的概率到达本组之外的各条射线。

两条 $[i\pm j]$ 都注册为未来尖点。它们在四个普通点上的出射分布相同，故合并后的五态核强可合并。未来尖点以 $1/4$ 的概率到达每个普通点。普通点以 $1/2$ 的概率到未来尖点，以 $1/4$ 的概率到另组的每条普通射线。平稳质量在未来尖点为 $1/3$，在每个普通点为 $1/6$。三组质量的特征值为 $1,-1/2,-1/2$。两个保留下来的组内差各给出一个零特征值。固定步数 $n$ 的累积指令钟为 $n\log2$，因此端点与累积时钟的联合分布在该有限类上均可下沉。[精确计数与商核推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7308745975)

**有限轨道与 Haar 的必要例外。** 在已有 $H/\{\pm1\}$ 的十二射线上，只有 $[i],[j],[k]$ 被合并。由任一虚轴单位出发，锐角输出恰为相应轴坐标 $+1/2$ 的八个半单位，内积全为 $1/2$。每个输出有三个地址：在 $A=yB\bar i$ 中要求 $\operatorname{Re}A=1/2$，化为三个独立符号之和等于一，恰有三解；$j,k$ 由循环置换相同。故三个合并输入的射影输出律都在八个普通八分体射线上均匀，每点概率 $1/8$，与正权重无关。其他纤维为单点，故此有限载体的求和核可强集总，包括其所有有限次幂。它适用于[已有的十二参考射线等权准备](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-return-tomography)，也适用于均匀选取 64 地址所诱导的不同准备。前者每条射线质量为 $1/12$；后者由已有 Hamming 重数给出四条轴射线各 $1/8$、八条八分体射线各 $1/16$。两种准备均予保留。个别地址仍不下降，且 $F([(1+i+j+k)/2])=[3+i+j+k]$ 不在这十二射线内，故可集总性不提供 $F$ 闭合。

这个有限 $H$ 轨道上每条合法边的时长均为 $\log2$，所以其擦去地址后的联合端点／总时长律也通过注册，$n$ 步的总时长恒为 $n\log2$。[全有理钟障碍](appendix-a-transfer-spectrum.md#ou-raw-duration-coarsening)需要另一个轨道中的 $v$；保留地址的最粗细化结论则仍适用于有限载体。

实 Haar 的边界又不同。先取反足射线，因为 $g(-q)=-g(q)$ 且内积权重相同，核可通过这一步。再取

$$
\mathcal D=\{[q]:\operatorname{Re}(gq)\ne0\text{ 对每个 }g\in G\}.
$$

$G$ 有限，所以其补集是有限个射影超平面的并，Haar 测度为零。$\mathcal D$ 对 $G$ 不变，而 $\rho$ 在其上单射，故原生链经此一一映射确实给出 $\rho(\mathcal D)$ 上几乎处处的 Markov 因子；同一映射保留各合法边的原始时长及每个有限总时长。全局尖端失败不构成 Haar 几乎处处的不可能性；有理全支撑律却不能丢弃这些正质量纤维。这里也未赋予选定二维盲平面以原本没有的闭合性。

<a id="ou-native-exception-body-algebras"></a>

**恒时长例外上能精确保留的体读数。** `ARGUED` 两指令转移为正以后，哪些实际注册体读数还能同时保留等时内积和全部整数采样两时刻关联？在原平稳分量概率下，完整 Hurwitz 分量恰保留一个三类函数代数；另一个实旋子例外分量恰保留常量。这是上述正谱支撑构造在实际注册纤维上的应用；[精确保留合同、最大性与损失证明](appendix-h-native-reflection-and-elapsed-time.md#ou-native-body-support-retention-detail)给出所需的等距强连续重构。

沿用[恒时长例外分类](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)及整个虚部空间的注册 $\rho$，令 $e_0=1,e_1=i,e_2=j,e_3=k$。两个完整射影分量为 $O_H=H/\{\pm1\}$ 和 $O_R=\{[e_a\pm e_b]:0\le a<b\le3\}$，各有十二条射线、二十四个带符号单位提升。保留全部 64 个字面地址及其重数、守卫 $0<u<1$、原有限严格正重叠权和持久标记。每点恰有二十四个合法地址，概率各为 $1/24$，时长均为 $\ell=\log2$；故原分量平稳律在射线上为 $\pi=1/12$。恒时长使[平稳原始钟准备](#ou-native-raw-clock-preparations)的相位及长度偏置不改变这个分量律，在原始间隔 $a=2\ell$ 采样恰前进两条指令。这里不采用一次均匀抽取 64 地址的参考律。$O_R$ 的均匀律指其单独指定的有限平稳分量准备；该轨道在实 Haar 准备下为零测，且不属于原有理单位载体。

在 $O_H$ 上取三个四射线类

$$
C_0=\{[1],[i],[j],[k]\},\qquad
C_\sigma=\{[1+\epsilon_1i+\epsilon_2j+\epsilon_3k]:\epsilon_j=\pm1,\ \epsilon_1\epsilon_2\epsilon_3=\sigma\},\quad \sigma=\pm1.
$$

注册只合并 $[i],[j],[k]$，所以得到十个体点：过去尖端质量 $1/12$，未来尖端 $C$ 质量 $1/4$，八个普通八分区点各为 $1/12$。可精确保留的代数是在 $\rho(C_0),\rho(C_+),\rho(C_-)$ 上分别为常量的函数；三类质量均为 $1/3$。它由实际坐标多项式读数生成：令 $b=(\sqrt3-1)/(4\sqrt3)$，则

$$
\chi(U,W)=\frac{W_1W_2W_3}{b^3},\qquad
\mathcal A_H=\operatorname{span}_{\mathbb C}\{1,\chi,\chi^2\}\cong\mathbb C^3.
$$

因为普通八分区点有 $W_j=b\epsilon_j$，$\chi$ 在三类上依次为 $0,+1,-1$。因此这个非平凡代数确实由注册体坐标读取，精确保留会将两个尖端视为同一类，并合并每组四个同符号积八分区点。

在 $O_R$ 上，三个四射线类为 $D_j=\{[1+e_j],[1-e_j],[e_k+e_l],[e_k-e_l]\}$，其中 $\{j,k,l\}=\{1,2,3\}$。六个普通点 $\rho[1\pm e_j]$ 位于腰部，质量各为 $1/12$；六条纯虚射线都注册为质量 $1/2$ 的未来尖端 $C$，故共有七个体点。每个 $D_j$ 都含两条到达 $C$ 的射线，因此类常值函数若还是体读数，三个类值必须相同。最大精确保留代数因而是 $\mathcal A_R=\mathbb C1$。这里使用完整原生轨道；[五态平面例子](#ou-boundary-outer-top-five-state)另行要求中间状态留在所选平面，具有不同的核与概率。

<a id="ou-boundary-body-reflection-dependencies"></a>

**塌缩尖端后仍可读取的变化与时长失配。** `ARGUED` 以下使用整个虚部空间
$V=\operatorname{Im}\mathbb H$，记 $K=\rho(\mathbb{RP}^3)\subset\mathbb R^4$；
它是四维环境中的三维紧边界。未来尖端记为 $C$。
$K\setminus\{C\}$ 的每点都有唯一完整射线原像，包括过去尖端；这里称这些点为非塌缩点。
原来的选定纺锤体使用 $E=\operatorname{span}(1,i,j)$，是另一个定义域。
没有非空完整 $G$ 轨道包含于 $E$：对任一非零旋子，左乘某个坐标单位能把其非零坐标移到 $k$ 分量，
而[锐角可达性](#ou-boundary-full-acute-orbits)使这个端点确实可达。
故以下不把完整原生过程限制、投影或条件化到选定纺锤体。

先取尊重实际注册的读数

$$
k(\rho([q]))=\frac{q_0^2}{\|q\|^2}
=(1+|W|-U)^2,\qquad k(C)=0.
$$

它在 $K$ 上连续，且在每个完整原生轨道上都非常值。
否则左乘 $1,i,j,k$ 会使单位代表的四个坐标平方都等于 $1/4$；
该代表便是 Hurwitz 半单位，其轨道还包含标量单位，那里 $k=1$，矛盾。
由有限锐角图连通性，每个轨道都有一条合法边改变 $k$。
因此对每个有限持久标记及严格正权重，在均匀源律与原条件历元转移下，
平方边增量 $(k(x_1)-k(x_0))^2$ 的平均严格正，这里射线上的 $k$ 表示 $k\circ\rho$。

反演检验还需要一个完全位于非塌缩点的失配。
令 $\mathcal H$ 为十二条 Hurwitz 单位射线，取其单位代表作为法向量。
写 $e_0=1,e_1=i,e_2=j,e_3=k$；这些法向量由四条坐标轴和八条半单位符号射线组成。
在[恒时长例外 $\mathcal E$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)
之外，任一非零 $q$ 至多垂直于三个这样的法向量。可按非零坐标数证明：
只有一个非零坐标时恰有三个坐标墙；有两个时有两个坐标墙，半单位墙仅在两坐标绝对值相等时出现。
后一情形是 $[e_a\pm e_b]\in\mathcal E$，故在此排除。
三个非零坐标时，除一个坐标墙外，半单位墙要求三个正绝对值中一个等于其余两个之和，至多给出两个墙。
四个非零坐标时，半单位墙对应四个正绝对值的无序等和分割。
至多有一个一对三分割或三个二对二分割；两类不能并存，因为一个数若等于另三个之和，就大于其中任意两个之和。
这证明所需的三个墙上界，包括坐标为零的边界情形。

对 $q\notin\mathcal E$，已有的恒时长分类给出合法边 $q\to y,q\to z$，两边时长不同。
例外集及其补集均为 $G$ 不变，所以三条射线都在例外外。
垂直于它们之一的 Hurwitz 法向量总共至多九条，故可选 $h\in\mathcal H$，使
$\langle h,q\rangle,\langle h,y\rangle,\langle h,z\rangle$ 均非零。
原生词端点 $L(v)=\bar h v$ 使这三个输入的标量坐标都非零。
由 Hurwitz 因子的共轭保持实部为 $1/2$ 的字母因子集，$L$ 共轭置换全部 64 地址，保持重叠、重数及时长。
逆地址亦合法，所以

$$
Ly\longrightarrow Lq\longrightarrow Lz,\qquad
\tau(Ly,Lq)\ne\tau(Lq,Lz)
$$

是同一轨道内完全非塌缩的合法两边路径。
这不要求复原任何尖端内的隐藏方向。

每个固定分量的有限锐角链几乎必然反复访问该路径。
具体地，从每个状态选一条到 $Ly$ 的合法路径，再接上这两边。
有限状态数与严格正转移给出有限步数上界 $M$ 和正的成功概率下界 $c$。
依次尝试这些至多 $M$ 步的片段，前 $n$ 次均未出现的条件概率至多 $(1-c)^n$。
在任意起始步后重复此论证，得到无穷多次出现，无需非周期性。
平稳时间切口的初始长度偏置只影响未完成的第一条边；后续完整指令仍服从同一条件核。
每个轨道的正最小时长及有限最大时长保证这些出现对应趋向无穷的实际时刻。
这些几何与可测读数依赖用于[注册体路径的反演和 OS 检验](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail)。

<a id="ou-native-stationary-mark-memory"></a>

**保留完整射线仍有持久标记记忆。** `ARGUED` 上面的 Haar 因子针对固定条件核；隐藏原持久标记后，还要通过[精确预测状态分类](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)，例外集记为 $\mathcal E$。在原平稳乘积准备 $\bar\mu(x)p_\lambda$ 中，$x$ 是未塌缩的完整射线、$\bar\mu$ 是原单位准备的射影像。给定标记的转移在此律下可逆。虽然每个单独历元的 $x_j$ 与 $\lambda$ 独立，完整射线序列在非例外部分仍不满足任何有限阶 Markov 性质。

为证明这一点，在一个非例外原生轨道上令 $t_*=\min T_O$、$r_z=\Pr_z(\tau=t_*)$。由[轨道恒定时长律](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)，

$$
\frac{d}{dz}\log r_z=m_O(z)-t_*>0.
$$

严格性来自另一时长有正概率。因此至少两个不同支持标记使 $r_{\kappa\lambda}$ 具有严格正方差。现在给定任意有限合法完整射线片段 $h=(x_0,\ldots,x_k)$，记相应标记后验为 $\pi_h$。每个标记的片段似然严格正，所以后验保留全部原支持。给定该片段与标记，片段以前的过去和片段以后的未来独立；这由隐藏链的 Markov 性逐段分解。逆门保持原重叠和时长，可逆性因而使片段前一条时长和后一条时长等于 $t_*$ 的两个条件概率均为 $r_z$。若这两个事件记为 $E_-,E_+$，对标记再取条件期望即得

$$
\operatorname{Cov}(1_{E_-},1_{E_+}\mid h)
=\operatorname{Var}_{\pi_h}(r_{\kappa\lambda})>0.
$$

两事件均由紧邻的完整射线恢复，无需地址标签；片段本身确定所用轨道及 $t_*$。假如射线序列为 $m$ 阶 Markov，给定任一长至少 $m$ 个状态的片段后，下一射线与更早过去应条件独立，令上式为零，矛盾。取单个当前射线时 $\pi_h=p$，已否定一阶闭合。因此“每个历元射线与标记独立，故将先验平均核逐步相乘就得到原持久路径律”这一推论为假；先验平均只给出平稳单时刻条件转移。

在有理高度律上，每个非例外射线及合法有限片段都有正质量，所以这是原准备的实际失败。在实 Haar 乘积律上，同一分解对几乎每个当前射线及其条件合法片段成立，有限例外集为零测。全部无限标记和由 $0\le r_z\le1$ 控制。$\mathcal E$ 上条件核完全相同，盲集上的射线过程确为 Markov。此非 Markov 结论使用指定平稳可逆乘积准备；已知固定标记，或标记本来由可见不变轨道确定的其他准备，均有不同条件，不能由此排除。

上述路径记忆还可由两个短跳跃窗定量读出。在下面的平稳源保持准备中，固定轨道并取 $0<h<\tau_{\min}$，完整射线给 $J_h(t)=\mathbf1\{X(t+h)\ne X(t)\}$；其长期 Cesàro 协方差恰为 $h^2\operatorname{Var}_\alpha(1/m_{\kappa\lambda})$。[有限窗观测的证明](appendix-h-native-reflection-and-elapsed-time.md#ou-native-window-memory)分别采用此处规定的分量时间标记律与原 Palm 时间标记律。源状态回返的松弛与这种持久路径记忆因此可以同时成立。

### 原始钟的平稳准备与历元 Palm 律 {#ou-native-raw-clock-preparations}

`ARGUED` 在随机时刻读取原生端点，须先说明这个时刻怎样准备。
同一核允许任意不变分量混合；指定原历元 Palm 律后，有限强度的平稳准备则唯一。
这里 Palm 律指按事件强度汇集的典型指令历元律，而非每条路径任选一个历元。
保留[原持久核](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)的全部合法地址、
重数、有限严格正权重和完整可数谱概率 $p_\lambda$，并置 $z=\kappa\lambda$、$\kappa>0$。
经典 RH 仍由 [@thm-ou-ch03-imported-rh] 提供实际零点的临界线身份；
以下均是此 `MODEL` 上的书面推导。

令 $Q_{O,\lambda}$ 为给定有符号原生轨道 $O$ 与标记的双侧平稳历元路径律，
其起点均匀分布在 $O$，每步依原条件核 $K_z$ 抽样，标记全程不变。
[锐角可达性](#ou-boundary-full-acute-orbits)使有限轨道上的链连通；
对称转移的平稳向量在最大值处迫使每个邻点同值，沿路径传播即为均匀向量。
故这里的分量历元律确实唯一，不要求非周期性。
原有理高度律或另行指定的实 Haar 律记作 $\eta$，其轨道分布为 $\nu$。
$G$ 不变性使给定轨道的条件律均匀：对任意函数取有限群平均即得到轨道平均。
有理情形的轨道积分为可数求和，Haar 情形则按其轨道分布积分。

在一条历元路径 $\omega$ 上写 $x_n=[q_n]$、$S_0=0$、
$S_{n+1}-S_n=\tau_n$，对每个整数 $n$ 使用同一实际正时长。
给定相位 $r\in[0,\tau_0)$，唯一选择 $N_r(t)$ 使

$$
S_{N_r(t)}\le r+t<S_{N_r(t)+1},\qquad
X(t)=x_{N_r(t)},\qquad A(t)=r+t-S_{N_r(t)}.
$$

观测在每条半开区间保持源射线，到达历元立即改用新源、年龄归零。
每个固定轨道的 $0<t_*(O)=\min T_O\le\max T_O<\infty$ 保证双向非爆炸，
从而所有实时间的逆钟均有定义。这不提供跨轨道的统一时长下界或全局可积性。
这也没有给出弧内插值；它与已有两指令 Pell 模型的最近端点反射观测不同。

**原准备的全局均值有限且正。** 记
$m_O(z)=\sum_{t\in T_O}t f_{O,z}(t)$，并定义

$$
B_\eta(z)=\int m_O(z)\,\nu(dO),\qquad
M_\eta=\sum_\lambda p_\lambda B_\eta(\kappa\lambda).
$$

在最小高度代表 $q=v/h$ 处，每个原生门矩阵的系数属于 $\tfrac14\mathbb Z$，
故正重叠是分母为 $4h^2$ 的整数，至少为 $1/(4h^2)$。
轨道恒定的完整重叠直方图把 $\tau\le\log(4h^2)$ 传播到整个轨道。
任何正归一加权均值均不超过此界。已有高度计数因此给出

$$
\frac{24\log2}{Z}\le M_\mu
\le\frac{288}{Z}\sum_{h\ge1}(2h+1)^4h^{-6}\log(4h^2)<\infty.
$$

下界来自质量 $24/Z$、恒时长 $\log2$ 的 Hurwitz 轨道；
上界级数由 $\sum h^{-2}(1+\log h)$ 控制。

实 Haar 情形复用[单地址重叠律](appendix-a-hopf-fiber-clocks.md#ou-bilateral-gate-continuation-fibers)：
每个有符号重叠 $u_b$ 在 $[-1/2,1]$ 上密度为 $2/3$。
置 $b_b(q)=-\log u_b(q)$ 当 $0<u_b(q)<1$，在非法边上置零。
有限和 $\sum_{b=1}^{64}b_b(q)$ 控制每个 $m_O(z)$，且

$$
M_{\mathrm{Haar}}\le\frac{128}{3}\int_0^1-\log u\,du=\frac{128}{3}.
$$

此反常积分是 $1+\epsilon\log\epsilon-\epsilon$ 在 $\epsilon\downarrow0$ 时的极限一。
不需要各地址独立。为给出统一正下界，取 $c=253/256$。
单地址 $\Pr(u_b>c)=1/128$，并集界使至少一半的种子上全部重叠不超过 $c$。
在此事件每条合法时长至少为 $\log(256/253)$，所以
$B_{\mathrm{Haar}}(z)\ge\tfrac12\log(256/253)>0$。
两个几何控制量均与权重及有限 $z$ 无关；Tonelli 定理据此处理完整标记混合，
不需要有界权重、谱矩或纵坐标截断；实载体上的权重仍按原核要求为 Borel 函数。

**分量混合与指定 Palm 准备。** 简记 $i=(O,\lambda)$、$m_i=m_O(\kappa\lambda)$。
若 $\Phi_t$ 表示上述相位流，分量的平稳时间律为

$$
P_i(F)=\frac1{m_i}\mathbb E_{Q_i}\int_0^{\tau_0}F(\Phi_r(\omega,0))\,dr.
$$

为直接检验平稳性，令 $f_\omega(v)=F(\Phi_v(\omega,0))$，$F$ 有界。
平移 $t\ge0$ 改变未归一积分的量为
$\int_{\tau_0}^{\tau_0+t}f_\omega(v)dv-\int_0^t f_\omega(v)dv$。
跨过 $\tau_0$ 后第一项等于 $\int_0^t f_{\theta\omega}(v)dv$，
其中 $\theta$ 为历元移位；两项期望因 $Q_i$ 的移位不变性而相等。
每项至多为 $t\|F\|_\infty$，再用逆流即得全部实平移不变性。
给定边时相位均匀，但在时间切口抽到的边按其时长加权。

任意分量概率 $\alpha(di)$ 的混合 $P_\alpha=\int P_i\,\alpha(di)$ 都平稳。
在每个固定分量上，平稳相位的密度在保持区间内对平移不变，因而为常数；
加上唯一的历元律和归一化即得 $P_i$。按不变标签分解，故上述混合穷尽此悬挂上的平稳准备。
其事件强度是 $J_\alpha=\int m_i^{-1}\alpha(di)$，允许为无穷。
若 $0<J_\alpha<\infty$，其归一历元 Palm 分量律为
$\beta(di)=\alpha(di)/(m_iJ_\alpha)$。
反过来，对有限正强度 $j$、指定 Palm 律 $Q_\beta=\int Q_i\,\beta(di)$，
把单位时间积分按实际保持区间分割，再对各区间起点应用事件强度测度
$j\,ds\,Q_\beta$，Tonelli 定理给出占据恒等式

$$
\mathbb E_P F=j\mathbb E_{Q_\beta}\int_0^{\tau_0}F(\Phi_r(\omega,0))\,dr.
$$

取 $F=1$ 得 $j\int m_i\beta(di)=1$。
因此指定 $Q_\beta$ 的有限强度平稳悬挂存在恰当条件为
$0<M_\beta:=\int m_i\beta(di)<\infty$，且唯一：
$\alpha(di)=m_i\beta(di)/M_\beta$、$j=1/M_\beta$。
这个必要性论证不假设混合律遍历，也不假设统一轨道时长下界。

对原乘积历元律 $\beta(dO,\lambda)=\nu(dO)p_\lambda$，以上界保证存在性。
其唯一悬挂记作 $P^{\mathrm{Palm}}$，有

$$
\begin{aligned}
P^{\mathrm{Palm}}(dO,\lambda)&=\frac{m_O(\kappa\lambda)}{M_\eta}\nu(dO)p_\lambda,\\
P^{\mathrm{Palm}}(dq,\lambda)&=\frac{m_{O(q)}(\kappa\lambda)}{M_\eta}\eta(dq)p_\lambda,\\
P^{\mathrm{Palm}}(\lambda)&=\frac{p_\lambda B_\eta(\kappa\lambda)}{M_\eta}.
\end{aligned}
$$

第二行将出边求和，得到源点处的轨道恒定均值 $m_O$。
原标记边际被保留，当且仅当 $B_\eta(\kappa\lambda)=M_\eta$ 对全部正质量标记成立。
原源点／标记乘积律被保留的更强条件是 $m_O(\kappa\lambda)=M_\eta$ 几乎处处成立。
已有有限和微分给出 $m_O'(z)=-\operatorname{Var}_{O,z}(\tau)$：
在[不变例外集 $\mathcal E$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)
上为零且 $m_O=\log2$，其外严格负。
逐项比较两个有限 $z$，只要非例外轨道有正质量，便得 $B_\eta$ 严格递减；
没有交换无穷和与微分。原高度律和 Haar 律都满足此严格性。
故原完整多标记谱在这两种 Palm 悬挂中均改变边际，较小 $z$ 的相对权重增加。
在 $\kappa>0$ 且至少两个不同标记的乘积准备中，保留标记边际恰当条件为
$\eta(\mathcal E)=1$。单标记总保留其边际，但仍可有源点偏置；
例外集准备保留整个乘积律。在边界 $\kappa=0$ 标记边际也保留，源点偏置仍可能存在。

另一个明确准备是先逐分量归一、再按原权重混合：
$P^{\mathrm{comp}}=\sum_\lambda p_\lambda\int P_{O,\lambda}\nu(dO)$。
它在每个平稳切口保留原源点／标记乘积律；若
$J=\sum_\lambda p_\lambda\int m_O(\kappa\lambda)^{-1}\nu(dO)<\infty$，
其 Palm 分量律却为 $\nu(dO)p_\lambda/(m_O(\kappa\lambda)J)$。
若 $J=\infty$，它仍是平稳概率，但没有有限强度的全局 Palm 概率归一。
它与 $P^{\mathrm{Palm}}$ 相等恰当条件为 $m_i$ 在原分量支撑上几乎处处恒定。
也可先在每个标记内归一：

$$
P^{\mathrm{mark}}=\sum_\lambda p_\lambda
\int\frac{m_O(\kappa\lambda)}{B_\eta(\kappa\lambda)}P_{O,\lambda}\,\nu(dO).
$$

它保留时间标记律 $p$，强度为 $J_{\mathrm{mark}}=\sum_\lambda p_\lambda/B_\eta(\kappa\lambda)$，
Palm 标记律则为 $p_\lambda/(B_\eta(\kappa\lambda)J_{\mathrm{mark}})$。
上述统一正下界保证此强度有限。这些不同准备的[整源射线回返基线](appendix-h-native-pointwise-return.md#ou-native-geometric-return-baselines)各自归一化；[对数首项的极限通过与共同权重反例](appendix-h-native-pointwise-return.md#ou-native-geometric-return-control)表明有限全局均值不提供归一化余项控制。它们未由物理规律选定。
有理律的例外质量在 $P^{\mathrm{Palm}}$ 下为 $(24/Z)\log2/M_\mu$，
在 $P^{\mathrm{comp}}$ 下为 $24/Z$；二者在例外内的标记律均为 $p$。
实 Haar 的有限例外集在这些绝对连续悬挂下仍为零测。

这种准备比较不表示持久标记随时间重新分配。
从原历元乘积律出发，任意确定的流逝时间都有标记边际 $p$，因为每条路径的标记不变。
源点边际也仍为 $\eta$：给定一个时长，按该时长条件化的后继矩阵由逆地址配对而对称，
轨道恒定重数使其随机且保持均匀律。给定任意时长序列和标记，逐步相乘仍保持该律；
$N_0(t)$ 只依赖时长，所以求和得到每个确定 $t$ 的乘积边际。
这不使历元起始实验成为平稳悬挂：起始年龄恒为零，而平稳相位的零年龄概率为零。

这些平稳源保持准备的[普通用时反演与全射线 OS 检验](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail)
及[注册体版本](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail)
给出精确区别：完整射线律和实际注册体律均恰在分量概率集中于 $\mathcal E$ 时反演不变；
每个指定分量混合甚至在任意正未来窗口的体坐标两时刻多项式代数上都有严格负配对。
因此，若目标理论在所用代数上 OS 为正，就不存在同时保持此准备概率、实际时钟及普通时间反射，
且能由目标代数拉回全部注册体坐标多项式柱观测的交织映射；否则拉回会保持那个严格负配对。
要求拉回全部完整射线柱观测的更强合同也随之被排除。
这个约束针对所列的完整合同，较粗观测及几何反射 $F$ 仍须按各自合同检验。

固定其中一条已知完整轨道并指定 $P_O^{\mathrm{comp}}$ 后，[几何统一证书](appendix-h-native-uniform-reflection-certificate.md)给出四次原始钟读取、对全部有限正增益／权重统一的负裕量，以及单个合法体多项式见证所需的定义域、误差和独立整记录合同。它将上述交织障碍定量到一个预定观测，不改变原选定纺锤体的非闭合或未来尖端的信息损失。

### 源保持切口的完整未来预测 {#ou-native-raw-cut-prediction}

`ARGUED` 在上述原始钟约定下，究竟要保留哪些信息才能预测完整未来？
固定未塌缩的当前完整射线 $x$，保留每次跳跃的准确时刻与后继完整射线；
每条合法边都改变射线，否则其绝对重叠为一而被守卫排除。
因而这个观测看见每条指令的完成；它不同于隐藏中间跳跃的稀疏采样。
切口允许来自已观测过去的非预见选择，或上述明确平稳准备。
设 $R>0$ 为未完成边的剩余时长，$Y$ 为其后继射线，且这条边完成后仍按原 $K_z$ 逐步抽样。

置 $z^\dagger=z$ 在 $\mathcal E$ 外，在 $\mathcal E$ 上置共同符号 $*$。
给定实际已观测信息 $\mathscr H$，完整未来律的精确状态为

$$
\Lambda_{\mathscr H}=\operatorname{Law}(R,Y,z^\dagger\mid x,\mathscr H).
$$

两条历史在同一 $x$ 的完整未来律相等，当且仅当这些联合后验相等。
充分性由“保持 $x$ 至 $R$、跳到 $Y$、再按原条件历元律续接”直接给出；
在 $\mathcal E$ 上该续接与标记无关。
必要性先从未来读取首跳的 $R,Y$。
其后丢弃首条残余，使用[已证的完整时长均值极限](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification)：
在不变集 $\mathcal E$ 外，后续条件 IID 时长均值几乎必然趋于严格递减的 $m_O(z)$，
故恢复唯一 $z$。于是完整未来几乎必然恢复该三元组，其律必须相同。
该极限逐个适用于每个有限标记和每个轨道，再对准备积分仍有概率一。
若地址在完成时也被报告，将 $Y$ 换成未完成地址；同一恢复论证给出相应等价。
这是一条完整未来律分类，不是单步平均行或一次有限实现的识别。

**何时可约为年龄／标记后验？** 现在额外要求未完成边不被提前预览，
且给定 $x,z,A=a$ 后，关于这条边的信息只有其尚未完成。
原历元起始的已完成记录与上述相位准备满足此合同；任意另行编码的准备须单独核对。
令 $H_{O,z}(a)=\sum_{t>a}f_{O,z}(t)$。对 $0\le a<\max T_O$，它严格正，且

$$
\Pr(b\mid x,z,A=a)=
\frac{K_z(x,b)1_{\{\tau_b(x)>a\}}}{H_{O,z}(a)},\qquad
R=\tau_b(x)-a,\quad Y=[g_bq].
$$

用当前射线的任一单位提升 $q$ 计算，正负提升给同一律。
年龄等于支持时长时仍用严格 $\tau_b>a$；该时长的边已完成。
$a=\max T_O$ 不属于未完成状态；在 $a<\min T_O$ 时 $H=1$。
给定联合后验 $\Theta=\operatorname{Law}(z,A\mid x,\mathscr H)$，对此核积分即可求完整未来。
若年龄未被观测，必须积分，不能把一个未知年龄当作数据。
例如再过 $h$ 未跳跃的似然为 $H_{O,z}(a+h)/H_{O,z}(a)$，年龄变为 $a+h$。

这一约化也精确：首跳后完整射线对给出
$\tau(x,Y)=-\log|q\cdot q_Y|$，故未来恢复 $A=\tau(x,Y)-R$。
绝对值只解码已合法的正重叠，没有接受负重叠。
再用后续均值恢复 $z$，所以在 $\mathcal E$ 外预测等价恰为 $\Theta$ 相等；
在 $\mathcal E$ 上恰为年龄边际相等，因为每条时长都是 $\log2$、全部续接核相同。
任意年龄与标记的输入相关性仍可在残余时长中编码信息；
这里擦去的是条件续接所需的标记，不是宣称所有准备下历史都与标记独立。
若只剩一个时长严格超过 $a$，首条存活边律可以与 $z$ 无关，
但在非例外轨道后续完整时长仍区分 $z$，所以不能用首跳律替代完整未来分类。

### 几何反射与原生路径配对 {#ou-boundary-native-geometric-reflection}

**几何 $F$ 能提升到所需射影状态吗？** `ARGUED` 在完整射影载体上，不存在满足 $\rho J=F\rho$ 的对合 $J$。因为 $F$ 将未来尖端送到过去尖端，而后者的逆像只有标量射线 $[1]$，所有纯虚射线都必须被 $J$ 送到 $[1]$。至少 $[i],[j]$ 是不同输入，与对合的单射性矛盾。证明同时适用于原有理单位射线、所有有理射线和实射影载体；它是对指定全局注册与尖端交换的集合论障碍。

普通域上的既有公式 $F(a+b)=B+ab$ 仍是所有有理普通射线的对合，$a>0,B>0$；它只是不在未塌缩的完整射影空间上延伸成该尖端交换。原有理单位射线还须满足反射后仍属平方类一，即由 $N(Fq)=BN(q)$ 要求 $B$ 为有理平方。上面的 $(2+i+2j)/3$ 已违反此条件。此全局结论不排除实际 $F$ 闭合的普通子域，亦不改变前述 Haar 几乎处处因子或各共同锐角边的精确钟相等条件。

`ARGUED` 保留上述实际准备律，几何 $F$ 的一时刻分布已可精确检验。定义整个实边界上的有界读数

$$
k(\rho([a+b]))=\frac{a^2}{a^2+b\cdot b},\qquad h=k-1/2.
$$

$k$ 在过去、未来尖端分别为一、零，故通过塌缩纤维；已有 $F$ 的模恒等式及单独尖端交换给出全局 $k\circ F=1-k$、$h\circ F=-h$。左乘 $1,i,j,k$ 都属于 $G$，并置换四个坐标的平方。原有理高度律和实 Haar 律均为 $G$ 不变，故四个平方的均值相等，其和为一，得到

$$
\mathbb E_\mu k=1/4,\qquad \mathbb E_\mu(k\circ F)=3/4.
$$

这由 $G$ 不变性推出，不能仅由原生平稳性推出。因此 $\rho_*\mu$ 并非 $F$ 不变；未改用另一个 $F$ 对称测度。有理律还给出直接尖端检验：$\{\pm1\}$ 的质量为 $2/Z$，而未来尖端至少含质量 $6/Z$ 的六个虚轴单位，再加 $(3i+4j)/5$ 等正质量点，故其质量严格大于 $6/Z$。实 Haar 的两尖端则均为零测度。

转移算子表达式中的 $h$ 表示其在单位四元数上的拉回 $h\circ\rho$。

**将几何 $F$ 插入已有链路反射。** 对两指令路径 $Y_j=\rho(X_{2j})$，在整个实边界路径空间上定义候选变换 $(\Theta_FY)_j=F(Y_{1-j})$，并取一个未来观测 $\mathcal O(Y)=h(Y_1)$。这里需要 $h$ 在整个边界上有定义，包括 $F$ 可能送出有理单位支撑的点；此定义不声称 $\Theta_F$ 保持原生路径律。由 $h\circ F=-h$ 及已有 $P$ 的平稳自伴性，

$$
\mathbb E[\overline{\mathcal O(\Theta_FY)}\mathcal O(Y)]
=-\langle h,P^2h\rangle_\mu=-\|Ph\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

严格界来自实际标量轨道：在 $1$ 处，Hamming 距离零、二、三的地址内积分别为 $1,0,-1/2$，均被锐角规则排除；恰有 24 个距离一的地址被接受，内积均为 $1/2$，输出标量平方全为 $1/4$。因此任意正 $w$ 都有 $Ph(1)=-1/4$，且现有全支撑有理律使 $\mu(\{1\})=1/Z>0$。赤道上 $h=0$，但此准备并不局限于赤道。普通时间指标反射给出相反号的 $+\|Ph\|^2$，原有两指令链路反射正性保持成立。

同一严格负界延伸到[转移谱附录指定的持久 RH 标签耦合](appendix-a-transfer-spectrum.md#ou-native-pell-link-reflection)：保留固定 $\kappa>0$、每个有限绝对虚部、原概率 $p_\lambda$、同一有理轨道测度、严格正重加权，以及给定标签后逐指令按 $P_\lambda$ 组成路径的条件。标量输出不变，故 $P_\lambda h(1)=-1/4$，而隐藏标签后的几何配对为

$$
-\sum_\lambda p_\lambda\|P_\lambda h\|_\mu^2
\le-\mu(\{1\})/16<0.
$$

因 $|h|\le1/2$ 且每个 $P_\lambda$ 为压缩，和由 $\sum p_\lambda/4$ 控制。可见标签时取同一个不依赖标签的观测也已为负。这个几何候选因而不等同于已有正 OS 反射；它不否定普通时间反射，也不把几何边界钟或物理时间律加入现有模型。

对连续物理时间位置路径，[完整位置代数的判据](appendix-a-transfer-spectrum.md#ou-actual-position-os-obstruction)另在局部绝对连续等假设下给出结论；这里固定两指令核的精确配对不使用连续性或速度假设。

实际体已有另外两项正比较结果。[实际法线时间标架上的 RH 能量](appendix-a-actual-normal-frame-dynamics.md#ou-marked-normal-frame-rh)保持实际水平输运及其累积法线时钟，另外选择速率 $\kappa\lambda$ 的条件 Haar 刷新，并以一次／两次历时模式测试刻画该速率。[正路径 Gram](appendix-a-actual-normal-frame-dynamics.md#ou-normal-path-rh-gram)将共同标记、实际输运矩阵与路径钟接入完整素数幂热平滑，给出精确时钟／输运零空间及定量分离。这些已得结果保留其指定动力学与标定条件。此处分类使用同一原 64 地址、原高度准备、原逐指令钟和持久倾斜核；刷新没有加入这个核。前面的[共同两时刻支撑](#ou-boundary-native-literal-arc-pair)已排除其字面最短旋子弧族向该非退化三维基扩散的弱逼近。原过程通向实际体动力学或特征的物理交织仍须明确观测与路径合同，同时处理联络、反射、概率、准备和时钟，并导出物理权重与增益选择。预测状态分类本身不提供该交织，也不改变[四项零拟合物理导出](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-4)的未完成状态。

### 单个观测等价对的三元比较闭包 {#ou-ternary-single-pair-closure}

`ARGUED` 在只识别总体符号的单位四元数群 $G=\operatorname{Sp}(1)/\{\pm1\}\cong\mathrm{SO}(3)$ 上工作。假设观测等价对 Omega 三元比较 $[x,y,z]=xy^{-1}z$ 的每个槽都全局相容。固定中槽为单位元即得到乘法，故任意左右平移均保持等价。

设已识别的 $x,y$ 的相对转动 $h=x^{-1}y$ 具有主角 $\alpha>0$。记其共轭类为 $\mathcal C_\alpha$。取该类中分别沿单位轴 $u,v$ 作角 $\alpha$ 转动的单位提升。二者乘积的标量部为 $\cos^2(\alpha/2)-\sin^2(\alpha/2)u\cdot v$，其绝对值从 $\max(0,\cos\alpha)$ 取到一。共轭乘积可任取转轴。因此两个因子的乘积恰给出主角不超过 $\min(2\alpha,\pi)$ 的转动。归纳得 $k\ge2$ 个因子恰覆盖转角 $\min(k\alpha,\pi)$ 的球。增加因子时，主角至少为 $\alpha$ 的转动可沿同轴拆分。更小的主角可先由两因子实现，再按归纳展开其中一个。转角的三角不等式也给出必要上界。

相对角为 $\beta$ 时的最少因子数为

$$
N_\alpha(\beta)=
\begin{cases}
0,&\beta=0,\\
1,&\beta=\alpha,\\
\max(2,\lceil\beta/\alpha\rceil),&\text{otherwise}.
\end{cases}
$$

每个因子都传播最初的识别，故单个非平凡等价对足以使全局三元相容的观测空间只剩一类。若报告度量 $\ell$ 对所有 $a,b,x,y$ 满足 $\ell(axb,ayb)\le\ell(x,y)+\varepsilon$，且种子对满足 $\ell(x,y)\le\delta$，则从 $p$ 到 $pghg^{-1}$ 的一步耗差至多 $\delta+\varepsilon$，因为可取 $a=pgx^{-1}$ 与 $b=g^{-1}$。所以相对角为 $\beta$ 的一对满足 $\ell(p,q)\le N_\alpha(\beta)(\delta+\varepsilon)$。当 $\alpha$ 趋零时，条件 $(\delta+\varepsilon)/\alpha\to0$ 使报告直径趋零。

对每个指定角 $\beta$，可以用连续的报告度量取到该因子数。以 $\theta$ 表示普通转角距离，定义

$$
d_M(p,q)=\inf_{k\ge0}\bigl(k+M\,\operatorname{dist}_\theta(p^{-1}q,\mathcal C_\alpha^k)\bigr),\qquad
\mathcal C_\alpha^0=\{1\}.
$$

取逆与共轭均保持这些集合。将 $k$ 因子与 $\ell$ 因子的逼近相乘，转角余差与因子数都至多相加，给出三角不等式。当 $\theta(p,q)<1/M$，零因子项严格小于所有正因子项，故局部有 $d_M=M\theta$，诱导通常拓扑。对固定的角 $\beta$，少于 $N_\alpha(\beta)$ 个因子的集合均为紧集且与该转动有正距离。取足够大的 $M$ 使这些项的代价都至少为 $N_\alpha(\beta)$，并取 $M\alpha\ge1$。于是种子距离为一，双不变性给出 $\varepsilon=0$，指定角度处的距离恰为 $N_\alpha(\beta)$。

在实际边界注册 $\rho$ 下，$[i]$ 与 $[j]$ 同归未来尖点。同乘左因子 $-i$ 后分别成为 $[1]$ 与 $[-k]$，注册到过去尖点与未来尖点。固定三元比较的两槽即可得到该左平移。它分开同一注册纤维中的两点，所以全局三元比较无法下降到实际边界。每个拟用于边界的作用都需要各自满足下降条件。

在边界注册之前，十二个原生投影姿态承载四面体群 $T\cong A_4$ 的左右平移。平移相容等价的单位元类是正规子群。半转种子正规生成四元子群，保留三个等价类。任意异类姿态的相对角为 $2\pi/3$。三循环种子正规生成整个群。若将同一有限门群作用在全部姿态上，单对的传播只触及经过两个种子点的有限轨道。仍在注册前，对大小为 $144$ 的自由轨道，取相对门元素阶为二，可留下 $72$ 个两点类。这是含非平凡等价对的单轨道能保留的最多类数。

### 由趋零的 Cayley 角测定全局报告增益 {#ou-ternary-report-gain}

`ARGUED` 设 $\ell$ 是 $\mathrm{SO}(3)$ 上任意报告伪距离，$\theta$ 是主转角距离，记 $c(t)=\sup_{\theta(p,q)=t}\ell(p,q)$。上一节的最短因子分解把相对角为 $\beta$ 的两点用 $N_t(\beta)$ 次角长为 $t$ 的跳跃连接起来。三角不等式给出 $c(\beta)\le N_t(\beta)c(t)$，即使同一角长的报告随种子的位置和朝向改变也成立。固定任意 $\beta>0$，当 $t\downarrow0$ 时 $tN_t(\beta)\to\beta$，因此

$$
\operatorname{Lip}_{\theta}(\ell)
=\sup_{0<\beta\le\pi}\frac{c(\beta)}{\beta}
=\lim_{t\downarrow0}\frac{c(t)}{t}.
$$

下界可逐个 $\beta$ 应用，所以无穷增益也满足末项等式。冻结的经典 RH 定理 [@thm-ou-ch03-imported-rh] 给出非平凡零点的临界线位置 $\rho=1/2+i\gamma$。以正零点高度 $\gamma$ 的 Cayley 相位给出主转角 $t_\gamma=2\arctan(1/(2\gamma))$，单位四元数提升取其半角。由 $\gamma t_\gamma\to1$，全局增益等于 $\lim_{\gamma\to\infty}\gamma c(t_\gamma)$。若固定报告满足 $c(t_\gamma)=o(t_\gamma)$，则它在任意两点间的报告距离都为零。若报告可随标定而变，全搬运种子满足 $c(t_\gamma)=O(t_\gamma^2)$ 时，因子数上界给出 $O(1/\gamma)$ 的报告直径。

单个位置的报告差为零时，全局增益仍可为正。取 $p=I$、$q=Q$ 为绕 $e_3$ 的正四分之一转，使用霍普夫型报告 $p\mapsto pe_3$，两者起初均报告 $e_3$。同时右乘绕 $e_2$ 的正四分之一转 $B$ 后，报告分别为 $e_1$ 与 $e_2$。随体标架的相对元 $p^{-1}q$ 变成 $B^{-1}QB$，共轭类与主角均保持。空间标架的相对元 $qp^{-1}$ 仍为 $Q$。要从某个正交时钟比较中的二次信号损失推出全载体上的结论，需要控制搬运后的种子。

若已知全局界 $\ell\le L\theta$ 及 $c(\alpha)\le\delta$，点态锐上包络为

$$
D_{L,\delta}(p,q)=\inf_{k\ge0}\bigl(k\delta+
L\operatorname{dist}_\theta(p^{-1}q,\mathcal C_\alpha^k)\bigr).
$$

先走 $k$ 次种子跳跃，再按角距离修正，便得到该上界。路径的三角不等式与共轭对称性使 $D_{L,\delta}$ 成为双不变伪距离，并满足两项约束，所以所有角度的上界由同一个报告同时达到。若 $L,\delta>0$，由 $D_{L,\delta}\ge\min(L,\delta/\alpha)\theta$ 可知它是连续真距离。任一预算为零时得到零伪距离，$\delta\ge L\alpha$ 时得到 $L\theta$。

在 $L>0$ 且 $0\le\delta\le L\alpha$ 时，取 $x=\delta/(L\alpha)$、$y=\beta/\alpha$。上包络除以 $L\alpha$ 后，在 $0\le y\le1$ 上为 $\min(y,x+1-y,2x)$，在 $y=m+s\ge1$ 时为 $mx+\min(s,x)$，其中 $m$ 是整数且 $0\le s<1$。这是到单位元、角 $\alpha$ 的共轭类和多因子角球的距离所给出的结果。扣除 $xy$ 后，首区间在 $y=\min(2x,(1+x)/2)$ 处达到最大值，后续每个区间的超出量最多为 $x(1-x)$。相对 $(\delta/\alpha)\beta$ 的全局最大超出量为

$$
L\alpha\begin{cases}
2x(1-x),&0\le x\le1/3,\\
(1-x^2)/2,&1/3\le x\le1.
\end{cases}
$$

### 多个种子角的联合报告预算 {#ou-ternary-mixed-seed-cost}

`ARGUED` 若多个主转角都有全搬运报告界，可把它们的共轭类相乘。对有限角列 $a_1,\ldots,a_n\in[0,\pi]$，记 $S=\sum_i a_i$、$M=\max_i a_i$，空列取 $S=M=0$。乘积 $\mathcal C_{a_1}\cdots\mathcal C_{a_n}$ 恰由主转角落入下列区间的所有旋转组成。

$$
[\max(0,2M-S),\min(\pi,S)].
$$

两个转角 $a,b$ 的区间为 $[|a-b|,\min(\pi,a+b)]$，由改变四元数乘积标量部分中的轴内积得到。若已有乘积的区间为 $[l,u]$，再接角长为 $a$ 的共轭类，新的最小值是 $\max(0,l-a,a-u)$，最大值是 $\min(\pi,u+a)$。共轭类连通，乘积的转角连续，所以中间各角均达到。再经共轭可实现所有轴。代入原区间的两端即可逐因子推出所给公式。

设各种子满足 $c(a_i)\le\delta_i$，全局有 $\ell\le L\theta$。任取有限种子指标列，记成本和为 $\Delta$，由上式求其角区间 $I$。在角 $\beta$ 处，所有指标列上 $\Delta+L\operatorname{dist}(\beta,I)$ 的下确界就是精确上包络，空列也参与取值。角度修正可沿同一根轴完成。反转列表和连接列表分别给出对称性和三角不等式。空列表给出全局界，单元素列表给出各个种子界。因此上包络自身是符合约束的双不变伪距离，并在所有角度同时取锐。

混合预算可以给出严格小于任一单种子预算的上界。取种子角 $2\pi/5$ 和 $3\pi/5$，对应成本 $1$ 与 $3/2$，令 $L=15/\pi$。两种因子各用一次可达 $\pi$，成本为 $5/2$。每种角单独使用时最低成本均为 $3$。零因子、单因子以及两次较便宜的因子都需要额外修正角度，成本至少为 $3$。三个以上因子的成本同样至少为 $3$。

若有无穷多个约束，且每个 $\eta>0$ 均满足 $\inf_{a_i\ge\eta}\delta_i>0$，约定空集的下确界为 $+\infty$，则上包络 $D$ 的全局角 Lipschitz 增益为

$$
\operatorname{Lip}_{\theta}(D)
=\lim_{\eta\downarrow0}\min\left(L,\inf_{0<a_i<\eta}\frac{\delta_i}{a_i}\right).
$$

目标角 $\beta$ 充分小时，任何不小于 $\eta$ 的因子费用都超过空列成本 $L\beta$。对余下列表应用角距离的三角不等式，成本至少为 $\beta$ 乘以右侧相应的最小值。上界来自 $D\le L\theta$，以及沿成本角比趋于下确界的趋零种子取样。若有种子角始终不小于某个 $\eta>0$，而对应成本趋零，则使用其中任何一个角的有界个数因子即可到达任意目标，整个上包络降为零。

### 从有限个零点频率读数恢复固有时 {#ou-actual-body-finite-frequency-clock}

`ARGUED` 经典黎曼猜想的冻结定理给出每个非平凡零点的形式 $\rho=1/2+i\gamma$。固定一条正则弧体子午线，从这些实纵坐标中取有限集 $\Gamma$。规定有符号报告高度属于固定区间上的实空间 $V=\operatorname{span}\{1,\cos(\gamma t),\sin(\gamma t):\gamma\in\Gamma\}$，维数记为 $d$。这给出预先限定的有限频率高度模型。高度为 $z$ 时，圆盘半径为 $\sqrt{1-z^2}$，沿正则子午线的弧体速度平方为 $z'^2/[8(1-z^2)]$。[经典黎曼猜想的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

若完整计时报告处处相差至多 $\delta$，则两高度平方相差至多 $2\delta$。在固定的解析空间内，两个上确界范数为一的函数之积，其上确界范数有严格正下界。单位球面紧，两个非零解析函数的乘积无法恒为零。此固定空间上的求导也有界。将这两点用于 $f=z_1+z_2$、$g=z_1-z_2$，得到 $\|z_1'^2-z_2'^2\|_\infty=O(\delta)$。保持与尖点的距离和固定亚光速余量后，固有时之差为 $O(\delta)$。若允许将固定非恒定零端点波形 $f$ 作小比例缩放，零高度与 $af$ 的圆盘差为 $a^2$ 阶，固有时差为 $a^2\int(f')^2/16+O(a^4)$，取到线性阶。[固定频率的时钟界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305531519)

这一结论也有有限观测形式。记 $\Phi(t)$ 为 $V$ 的基在时刻 $t$ 的取值向量。选 $2d-1$ 个时刻，使任意 $d$ 个取值向量线性独立。每个对应取值行列式是时刻组的非零解析函数，所以一般位置的时刻满足此条件。记 $\sigma$ 为所有 $d$ 行矩阵的最小奇异值中的最小值。系数向量为 $c_f$ 的函数至少有 $d$ 项采样值满足 $|f(t_j)|\ge\sigma\|c_f\|_2/\sqrt d$。$f,g$ 的两个大值下标集必相交，因此
$$
\|c_f\|_2\|c_g\|_2\le(d/\sigma^2)\max_j|f(t_j)g(t_j)|.
$$
取高度和与高度差，采样圆盘差控制全区间上的 $z_1^2-z_2^2$ 和 $z_1'^2-z_2'^2$。固有时仍有线性误差界，精确采样可恢复高度至一个全程反射。[有限幅值观测](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305579379)

当 $d\ge2$ 时，一般位置的 $2d-2$ 个固定时刻甚至无法确定固有时。把时刻分成两个长为 $d-1$ 的列表，各自用带符号的取值矩阵子式得到非零核函数 $f,g$。高度 $a(f+g)$ 和 $a(f-g)$ 的采样幅值相同，固有时差却为 $-a^2\int f'g'/4+O(a^4)$。积分是两列表的非零解析函数，因为在满秩的相同列表上等于 $\int(f')^2>0$。故一般位置的互异时刻使积分非零。这个下界适用于允许上述两个小系数波形、且有符号端点自由的制备类。[一般位置固定时刻的下界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305606600)

只取一个正纵坐标 $\gamma$ 时，令时长 $L=2\pi/\gamma$，取半角正切 $p=0,1/2,1,2,-1$ 的五个时刻，末项用相位 $3\pi/2$。各基取值行为 $(1,(1-p^2)/(1+p^2),2p/(1+p^2))$。三行矩阵的最小绝对行列式为 $6/25$，由于 Frobenius 范数平方为六，其最小奇异值至少为 $2/25$。在前四个时刻，$f=-1+\cos(\gamma t)+\sin(\gamma t)$ 与 $g=-4/5+\sin(\gamma t)$ 分别在互补的两对时刻为零。高度 $a(f+g)$ 和 $a(g-f)$ 的四个圆盘报告与有符号首末端点相同，固有时差却为 $-\pi\gamma a^2/4+O(a^4)$。[单纵坐标的精确重放](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305713452)

若实验可从增长的截断 $\Lambda$ 以下选一个实际纵坐标，固有时误差会换阶。以腰部静止报告为基准，对单频高度给定一致的 $C^{3,1}$ 预算。在 $\min(\Lambda,\delta^{-1/8})$ 增长时，圆盘差为 $\delta$ 的最大固有时亏损阶为 $\min(\Lambda^2\delta,\delta^{3/4})$。高度振幅为 $O(\sqrt\delta)$。对充分高的频率，用一个完整周期可把导数界为 $O(\Lambda\sqrt\delta)$，四点插值同时给出 $O(\delta^{3/8})$。取高度 $a[\cos(\gamma(t-L/2))-\cos(\gamma L/2)]$ 达到这一阶。这里 $a$ 的阶为 $\sqrt\delta$，$\gamma$ 与 $\min(\Lambda,c_0a^{-1/4})$ 同阶，固定正数 $c_0$ 充分小。黎曼–冯·曼戈尔特公式保证每个充分大的二倍区间 $[Y/2,Y]$ 内都有实际零点纵坐标。两有符号端点都在腰部，固有时亏损渐近于 $La^2\gamma^2/32$。[实际零点截断估计](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305897123)

### 原生轨道等价的 Weyl 室坐标 {#ou-boundary-native-d4-quotient}

`ARGUED` 在完整四坐标旋子载体上，取全部原生词端点与注册生成的等价关系。原生词生成上述有限双侧 Hurwitz 群。注册把射影纯虚平面合成一个尖点，因此恰把与该平面相交的所有轨道连成一个类。在单位旋子球上，此类的原像为 $F=\bigcup_h\{q:h\cdot q=0\}$，其中 $h$ 取十二条 Hurwitz 单位射线。因为 $Lq\bar R$ 的标量坐标为 $\langle\bar L R,q\rangle$，并集外的每条轨道各成一类。

这十二面壁构成 $D_4$ 反射排列。以 $(e_1\pm e_2)/\sqrt2,(e_3\pm e_4)/\sqrt2$ 为列的正交换架，把标准 $D_4$ 单位根送到八个坐标单位和十六个半单位。法向为 $h$ 的反射是 $q\mapsto-h\bar qh$，任意两个此类反射的乘积属于双侧 Hurwitz 群 $G$。所以 96 阶偶 Weyl 子群 $W^+$ 包含在 288 阶 $G$ 中。完整 Weyl 群在 192 个开室上自由传递。偶子群有两类室轨道，且 $G$ 归一化 $W^+$，其三阶商群保持两种类型。每室在 $G$ 中的稳定子阶为三，固定 $D_4$ 图的中央壁法向并循环置换三个外壁法向。四个坐标同时反号属于 $W^+$，故同样的类型适用于射影射线。

每种类型取一个参考室，用唯一的 $W^+$ 元素移入该室。中央壁坐标记为 $c$，三个循环排列的外壁坐标记为 $a_1,a_2,a_3$。令 $m=(a_1+a_2+a_3)/3$、$z=a_1+\omega a_2+\omega^2a_3$ 及 $\omega=e^{2\pi i/3}$。室的类型与 $(c,m,z^3)$ 完整确定原生轨道。若 $z\ne0$，射影轨道有 144 元，若 $z=0$ 则有 48 元。立方差的绝对值是三个循环配对距离之积，故 $\min_j|z-\omega^jz'|\le|z^3-z'^3|^{1/3}$。在室内三重固定点沿横向取等幅、相位差 $\pi/3$ 的两个单位球微扰，$c,m$ 相同，立方读数差为商距离的三次阶，所以逆指数为锐。若直接读 $z^3/|z|^2$ 并在零处连续延拓，则读数距离与循环弦距之间相差一至三倍。最近相位差 $\Delta\in[0,\pi/3]$ 下，径向幅值保留，弦距比较化为 $\sin(3\Delta/2)$ 与 $\sin(\Delta/2)$。[室坐标证明与精确枚举](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309115000)

以单位旋子球的圆路径长度为行程度量，令识别为零成本。记 $\delta(q)=\arcsin\min_h|h\cdot q|$，则商距离为

$$
d([q],[p])=\min\left\{\min_{g\in G}\arccos(q\cdot gp),\ \delta(q)+\delta(p)\right\}.
$$

两项分别是通常的有限群轨道距离与经 $F$ 的最短路。在参考室内，$\delta$ 的最小值只需比较四张边界壁。两点同型时，普通轨道距离只需在目标室内作三次循环比较。把轨道点关于任一未满足的内向壁反射，会使其与目标点的内积严格增大。因 Weyl 轨道有限，反射过程终止在目标室内，偶数步保证仍属原生轨道。两点异型时，任何连接两代表的圆球弧都经过 $F$，故商距离恰为 $\delta(q)+\delta(p)$。[精确圆旋子商距离](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309176220)

去掉合并点后，商空间有两个同胚于 $\mathbb R^3$ 的分量。取 $\log(a_i/c)$ 给三个实坐标，室稳定子固定其均值，并旋转二维差平面。差平面除以三次循环后，经极角乘三仍为平面。恢复合并点给两个三球面的楔和。以合并点为心的 $r$ 球需 $\Theta(r^{-2})$ 个半径 $r/2$ 的球覆盖。上界可在十二张壁上的 $r$ 网格上取固定有限数目的法向层。下界取一小片稳定子平凡的正则二维壁面，推入距壁 $3r/4$ 的室内。其 $\Omega(r^{-2})$ 个分离网格点在通常轨道距离下两两相距大于 $r$，而经壁的捷径长度为 $3r/2$。故在该圆商度量中，有限维欧氏读数在合并点附近无法双 Lipschitz 反演。[拓扑与覆盖率](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7309272400)

## 短正交双路的实际边界输运 {#ou-actual-body-holonomy}

见专题附录中的[短正交双路的实际边界输运](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)。

### 一次与两次直角折行何时足以确定端点钟？ {#ou-conformal-right-join-clock}

`MODEL` 在极小圆弧体的正则子午–方位截面上，令 $u$ 为自腰部起算的有符号子午弧长，$f(u)=\cos(\sqrt2u)/\sqrt2-1/2>0$。取 $dx=du/f(u)$，在局部矩形内展开方位角 $\varphi$。诱导度规为 $ds^2=f(u)^2(dx^2+d\varphi^2)$。试验的每条腿都是这张坐标图中的直线段，沿 $x$ 增加的方向行进，斜率 $m=d\varphi/dx$ 有限。两腿在实际度规下成直角，当且仅当斜率之积为 $-1$。斜行的坐标直线段可以有非零测地曲率。

设标量读数沿分段 $C^1$ 的前向图线按 $\int h(x,\varphi,m)\,dx$ 累加，其中 $h$ 对位置和斜率为 $C^1$，折点没有额外读数。从每个内点 $z$ 出发，让附近的共同终点变化。若每一对充分短、同端点的一次与两次直角折行读数相等，则局部存在 $F$，使每条前向图线的读数都是 $F$ 的端点差。

`ARGUED` 取不同的 $r,t>0$。对 $p=r,t$，记 $n_p=-1/p$。选平均斜率 $q\in(n_r,r)\cap(n_t,t)$，取总宽 $D>0$ 充分小。要抵达 $z+D(1,q)$，分给斜率 $p$ 和 $n_p$ 的 $x$ 宽度分别是

$$
D\lambda_p,\quad D(1-\lambda_p),\qquad \lambda_p=\frac{q-n_p}{p-n_p}\in(0,1).
$$

一路按 $r,n_r$ 走完两段。另一路按 $t,n_t,t$ 走三段，把 $D\lambda_t$ 平分给首尾两段。每段宽度都为正，两路的方位增量都是 $Dq$。读数除以 $D$ 后令 $D\downarrow0$。由连续性，斜率对 $p,n_p$ 的极限读数为 $L_p(q)=\lambda_p h(z,p)+(1-\lambda_p)h(z,n_p)$。于是仿射函数 $L_r,L_t$ 在含零的开区间上相等，代表同一条直线。让 $p$ 遍取正数，这条直线在 $p,n_p$ 处的值就给出所有非零斜率上的 $h(z,m)=A(z)+B(z)m$。连续性补上 $m=0$。由任取一对斜率的读数可解出 $C^1$ 系数 $A,B$，故增量为 $\omega=A\,dx+B\,d\varphi$。

取 $q=0$。把斜率 $1,-1$ 的两条半宽腿交换次序，两种走法都与斜率 $2,-1/2,2$、宽度 $D/10,4D/5,D/10$ 的同一条三腿路线等读数。两条单折路线合起来恰好围成以 $\tfrac D2(1,1)$ 和 $\tfrac D2(1,-1)$ 为邻边的平行四边形。将读数相减，得到沿其边界的环流为零。由格林公式，$B_x-A_\varphi$ 在这个平行四边形上的积分为零。除以面积再令 $D\downarrow0$，可知每个 $z$ 处都有 $B_x=A_\varphi$。矩形是单连通的，因此有 $\omega=dF$。反过来，积分 $dF$ 在每条前向图线上都给出同一端点差，因而通过所有这些比较。

若只测首尾同方位的路线，正速率 $h=1+m^2$ 就能通过比较。斜率对中的两个值都满足 $m^2=1+(p-1/p)m$，故总读数为 $2D+(p-1/p)Dq$。取 $q=0$ 时各路都读 $2D$，取非零的 $q$ 即可区分不同斜率对。若只测固定的一对路线，还可能在抵达时相等、在途中交点相差 $3\varepsilon/2$。[固定路线对的交点读数](appendix-a-clock-rate-inversion.md#ou-one-two-crossing-period)

若另要求每个有限实斜率上 $h>0$，则 $A+Bm>0$ 迫使 $B=0$，从而 $A_\varphi=0$，局部有 $dF=A(x)\,dx$ 且 $A(x)>0$。沿诱导弧长的速率为

$$
\frac{dF}{ds}=\frac{A(x)}{f(u)\sqrt{1+m^2}}.
$$

因此在同一位置，斜行每单位弧长积累的读数比沿子午线直行时小。读数沿子午线如何随位置变化，则取决于 $A(x)/f(u)$。因果坐标 $U(u)=(1+\sqrt2\sin(\sqrt2u))/2$ 选定其中一种校准，即 $A(x)=f(u)\cos(\sqrt2u)$。随行的物理钟按给定的洛伦兹时空度规 $g$ 和类时世界线 $\Gamma$ 积累固有时 $\tau=c^{-1}\int\sqrt{-g(\dot\Gamma,\dot\Gamma)}\,d\lambda$，点表示对 $\lambda$ 求导。[端点钟与随行钟](appendix-a-arc-body-transport.md#ou-arc-body-path-integral-clock)

## 实际法线联络的双侧有理旋子 {#ou-body-normal-bilateral-rotor}

见专题附录中的[实际法线联络的双侧有理旋子](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)。

## 实际圆弧路径上的精确法线正交接合时钟 {#ou-body-normal-right-join}

见专题附录中的[实际圆弧路径上的精确法线正交接合时钟](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)。

## 配准正交路径上的标量法线时钟唯一性 {#ou-normal-clock-selection}

`ARGUED` 在横向长度坐标图中令 $q=(a,b)$，其中 $b$ 为纯虚数、$a>0$、$s>0$ 且 $b\cdot b=s^2$。实际 Gauss 法线分子本身即 Omega 堆表达式，

$$
n(q)=(s(s-a),(a+s)b)=[-s+b,q,1].
$$

当 $s$ 与 $q$ 的坐标为整数且 $b\cdot b=s^2$ 时，第二个等号就是 [`body_normal_heap`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRegistration.body_normal_heap)。两端对 $(s,q)$ 为二次齐次，故 $s$ 与坐标都为有理数时，乘公分母 $m\ne0$ 后套用定理再除以 $m^2$ 即可。一般实数情形 Lean 未覆盖，由展开得到：$(-s+b)\bar q=(s^2-sa)+(a+s)b$。在固定有向单位子午线 $v=b/s$ 上，若 $q_{\rm unit}=\exp(\theta v)$，归一法线为 $N=(-1+v)\bar q_{\rm unit}/\sqrt2=\exp((3\pi/4-\theta)v)$。这是子午角坐标的仿射逆向，保持该子午线的内积及堆圆弧等价，包括沿指定子午线到尖端的极限。原来半弧等价 $1\to[1+v]\to v$ 因而具有两个相等实际子午长度 $\pi/(4\sqrt2)$ 及两个相等法线对数时钟 $\frac12\log2$，两腿累积时钟为 $\log2$。尖端至尖端的单一法线内积为零，处于锐角域边界。零-$\pi$ S 弧速率律则比较实际弧长之和。

考虑锐角单位法线内积的有限非负函数 $F(c)$，要求所有充分短的子午—赤道直角接头具有精确单腿与双腿标量可加性。在赤道点选子午与纯横向方向，两条实际测地腿均为逆 Gauss 弧。对充分短 $\rho$，每对法线角 $\alpha,\beta\in(0,\rho)$ 均可实现，相邻法线内积为 $c_1=\cos\alpha$、$c_2=\cos\beta$，直达内积为 $c_1c_2$。故 $F(c_1c_2)=F(c_1)+F(c_2)$。令 $G(t)=F(e^{-t})$，则在测试局部区间对可容许 $x,y$ 有 $G(x+y)=G(x)+G(y)$。非负性经 $G(y)-G(x)=G(y-x)$ 给出单调性。对参考时间反复细分、相加，得有理倍数上的同一线性比率，单调实数夹逼得 $G(t)=kt$、$k\ge0$。两个测试时间求和将其扩展至全部测试内积区间 $(\cos^2\rho,1)$，故其上 $F(c)=-k\log c$。此标量律可扩展至三个法线弧均在正则法线带内的锐角逆 Gauss 法线正交接头。

此形式的时钟满足指定正交复合，但在 $k>0$ 时不可能同时满足任意短共线子午弧细分。相等角步要求 $F(\cos2\alpha)=2F(\cos\alpha)=F(\cos^2\alpha)$，而对 $\alpha>0$ 有 $\cos2\alpha=2\cos^2\alpha-1<\cos^2\alpha$。故两种共同的端点内积时钟只能为零。原子午弧长律正比于角增量，而长为 $\ell$ 的短子午弧的法线对数时钟为 $-k\log\cos(\sqrt2\ell)\sim k\ell^2$。两种复合可由实际弧体与路径记录共同配准。

满足赤道正交接头等式的原始旋量内积的任一单调函数在局部为零。在 $B=(1+i)/\sqrt2$，取 $A=x+yi$，其距赤道带符号极角差为 $\epsilon$，$C=(1+\cos\delta\,i+\sin\delta\,j)/\sqrt2$。两条实际测地腿的旋量内积为 $a_s=(x+y)/\sqrt2=\cos\epsilon$ 与 $b_s=(1+\cos\delta)/2$。直达及实际反射直达内积为 $(x+y\cos\delta)/\sqrt2$ 与 $(y+x\cos\delta)/\sqrt2$。小的非零 $\epsilon,\delta$ 下二者不同，算术平均为 $a_s b_s$。反射保持两腿标量内积不变。故共同可加单调时钟在两直达内积处相等，从而在其间恒定。取 $\epsilon=\delta$ 且令该正参数连续趋零，中点严格小于一并趋于一，由介值定理遍历紧邻一的整个区间。每个点均位于一个常值区间内部。故时钟在此连通区间每点局部恒定，而可加性迫使常数为零。

对称化旋量内积 $\sqrt{o o_R}$ 的任一单调函数亦然。在该赤道接头中，直达对称内积 $g(a_s,b_s)$ 满足

$$
g(a,b)^2=a^2b^2-(1-a^2)(1-b)^2.
$$

这由直达原始内积比分别为 $1\pm(h/M)\tan^2(\delta/2)$，及 $(h/M)^2=(1-a^2)/a^2$、$\tan^2(\delta/2)=(1-b)/b$ 得出。每对紧邻一且小于一的 $a,b$ 均可独立选为腿内积，交换两者也可实现。但 $g(a,b)^2-g(b,a)^2=2(1-a)(1-b)(b-a)$。由于两腿读数和相同，其可加时钟值必须一致。取 $a=1-\epsilon$、$b=1-2\epsilon$，给出两个不同直达内积，其连续中点遍历紧邻一的区间。单调性再次迫使局部恒定进而为零。

非零法线对数端点时钟在实际测地线路上也有确切适用域。离开赤道取 $B=(u_0,v)$，取一短子午腿至带符号长度 $r$ 的 $A$，另一实际单位速测地腿 $C(t)$ 初始横向，满足 $u_C'(0)=0$，并具有 $\varphi(0)=0$ 的角向大圆变量 $\varphi$。Clairaut 方程给出 $f(u_C)^2\varphi'=f(u_0)$、$u_C''=ff'\varphi'^2$。记 $w_0=\sqrt2u_0$、$f_0=f(u_0)$，单位法线子午切向 $e=(\cos w_0,-\sin w_0v)$。则

$$
e\cdot N_C=\sin(\sqrt2u_C-w_0)+\sin w_0\cos(\sqrt2u_C)(1-\cos\varphi)
=\frac{\sin w_0}{2\sqrt2f_0^2}t^2+O(|\sin w_0|t^4).
$$

系数由 $u_C''(0)=f'(u_0)/f_0$、$\varphi'(0)=1/f_0$、$f'=-\sin w$ 及 $\cos w_0-\sqrt2f_0=1/\sqrt2$ 得到。因表达式光滑、对 $t$ 为偶、对 $u_0$ 为奇，余项在紧正则对称带上一致。故 $u_0\ne0$ 时，充分短正 $t$ 对应的法线投影子午成分非零。在 $B$ 两实际出发切向正交，但法线端点缺差 $(N_A-aN_B)\cdot(N_C-bN_B)=\sin(\sqrt2r)(e\cdot N_C)\ne0$，其中 $a=N_A\cdot N_B$、$b=N_B\cdot N_C$。故实际离赤道的测地正交接头给出非零法线对数时钟缺差。逆 Gauss 横向腿按其选路定义使相应法线投影成分精确为零。指定路径族上法线时钟的唯一性由此识别其标量等式所需的几何配准。

## 真实腰部的相干环路符号在有理细分下保持 {#ou-waist-central-refinement}

`ARGUED` 在三维极小圆弧体的反射不动腰部，法线为 $v\in S^2$，度量半径为 $f_0=(\sqrt2-1)/2$，且 $f'(0)=0$。角向大圆劣弧是真实边界上的测地线，同时在边界路径中长度最小。两腰部端点球面距离为 $\delta\le\pi$ 时，任一竞争路径的最大径向距离若为 $U$，对径向与角向变差使用积分三角不等式可得长度下界 $\sqrt{4U^2+f(U)^2\delta^2}$。由 $f_0-f(U)\le U^2/\sqrt2$ 与 $\sqrt2 f_0\pi^2<4$，当 $U>0$ 时此下界严格大于 $f_0\delta$，经过尖点时仍有同样的径向下界。在腰部圆弧上，绕纯虚单位轴 $e$ 转过角 $\theta$ 的相干输运，左因子为 $\exp(e\theta/2)$，右因子为其共轭。此处环境空间中的极小法线平面旋转精确给出该弧的诱导 Levi-Civita 输运。

从经过 $j$ 的大圆上的 $i$ 出发。取 $\alpha=\arccos(3/5)$、$\beta=\pi-2\alpha$。两者均为锐角，余弦、正弦对分别为 $(3/5,4/5)$ 与 $(7/25,24/25)$。有向三段角长 $\alpha,\alpha,\beta$ 构成半圆，全部顶点有理。第二个半圆沿相同的角长序列，可以保持原方向，也可反向。两条六边路径均回到 $i$，终端投影切标架均为恒等。原有理射线 $[1+v]$ 逐点精确注册。完整同向圆周的相干有符号因子对为 $(-1,-1)$，反向回程的因子对为 $(1,1)$。两条路径的法线钟列表相同，均为

$$
[\log(5/3),\log(5/3),\log(25/7)]^2,
$$

总时长 $2\log(625/63)$。逐段真实弧长相等，总长度为 $2\pi f_0$。腰部路径的单位四元数左输运速度为角速度的一半。其在单位三球面上由 $1$ 到 $-1$ 的长度至少为 $\pi$，故此例达到相干符号为 $-1$ 的腰部路径最小内蕴长度。整体反射与反行保持这两个中心符号。

更一般地，若闭合腰部字有 $k$ 条锐角法线弧，角长为 $\theta_j$，相干中心符号为 $-1$，则 $\sum_j\theta_j\ge2\pi$ 且 $k\ge5$。由 $-\log\cos\theta$ 的凸性得到精确下界

$$
\tau=\sum_{j=1}^k-\log\cos\theta_j
\ \ge\ k[-\log\cos(2\pi/k)]\ >\ \frac{2\pi^2}{k}.
$$

偶数 $k\ge6$ 时，有理配对实验可逼近该下确界。将半圆以有理中间方向和精确对跖终点划分为 $k/2$ 段趋于 $2\pi/k$ 的圆弧，再分别采用第二半圆的两个方向。两条路径始终保持相反的符号读数且时钟逼近上式下界。继续有理细分时，累计对数钟可趋于零，相干符号差与真实长度 $2\pi f_0$ 始终固定。事实上沿原弧细分、最大角长为 $\epsilon\le1/2$ 时有 $\tau\le\epsilon\sum_j\theta_j$。有限边列表是此对数时钟协议的一部分，每段仍满足独立给定的弧长速率律。若要在细分后的路径上定义连续时间符号观测，需要控制采样的时间律，例如水平扩散构造中的二次变差时间。

<a id="ou-registered-normal-integer-gap"></a>[普通有理法线标架上的加强整数间隙](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-orthogonal-normal-chart-integer-gap)。

## Gram 行列式度量直达与折行切标架输运之差 {#ou-s3-transport-gram-deficit}

见专题附录中的[Gram 行列式度量直达与折行切标架输运之差](appendix-a-arc-body-transport.md#ou-s3-transport-gram-deficit-transport)。

## 有理法线标架中的带符号输运与指定平方钟 {#ou-dyadic-square-clock-joint}

**`MODEL`** 在实际体的正则法线图中，固定共同有理原始范数壳、带符号标架和一个小凸帽。立体投影坐标限定在 $2^mR^3$，其中 $m\ge1$、$R=\mathbb Z_{(2)}$，$p(u)=(1-|u|^2+2u)/(1+|u|^2)$。记 $d=2^{2m+1}$。钟取已列法线边的正重叠乘积 $C^2$，其中 $C\in\mathbb Q\cap(0,1)$。

**`ARGUED`** 带符号端点 $g$ 与该钟可同时实现的充要条件为
$$
g=\pm(1+k)/\sqrt{1+|k|^2},\qquad k\in 2^{2m}R^3,\qquad C\equiv\pm1\pmod{dR}.
$$
从 $p(2^m A)$ 到 $p(2^m W)$ 的重叠模 $2dR$ 同余于 $1-d|A-W|^2$。在闭合循环上，修正项的和模二为零。故 $C^2\equiv1\pmod{2dR}$，恰等价于奇的正根 $C$ 的所述条件。带符号输运可由径向三角化得到，每个定向扇形采用 $1+u\cdot w+u\times w$ 的正归一化。所述切向比例构成群，因为 $(1+k)(1+\ell)$ 的标量 $1-k\cdot\ell$ 是单位，而虚部仍在 $2^{2m}R^3$。

为证充分性，正交扇形 $u\cdot w=0$ 给出比例 $u\times w$ 与平方重叠乘积 $(c_uc_w)^2$，其中 $c_u=(1-|u|^2)/(1+|u|^2)\equiv1\pmod{dR}$。一个或两个此类扇形可精确给出任何充分小的允许比例。对 $k=2^{2m}K\ne0$，写成 $K=2^sH$，使 $H$ 有奇坐标。用一个奇系数解出 $A\perp H$ 中的一个坐标。若 $H$ 有偶坐标，就在其位置赋予 $A$ 唯一的奇坐标；若 $H$ 全奇，则令 $A$ 有两个奇坐标。指定奇偶类中的自由坐标在实数上稠密。令 $U=K\times A/|A|^2$，除 $K$ 全奇的情形外有 $U\in R^3$。于是 $u=2^mA,w=2^mU$ 可任意逼近长度均为 $\sqrt{|k|}$ 的实正交向量，并给出精确的叉积 $k$。若 $K$ 全奇，先分出比例 $2^{2m}e_1/M$ 的实小因子，其中 $M$ 为奇数。剩余比例的缩放向量有偶坐标，用前一构造即可。当目标的实残差趋于单位元时，两个扇形的钟均趋于一。

允许的带符号比例在带符号四元数球面上实稠密。把实路径划成小段，并用这一精确比例群逼近内部点，就可在帽中实现任意允许的 $h$。图中的有理单位四元数顶点本身也构成群，标量模 $dR$ 为 $1$，虚部在 $2^{m+1}R^3$。锐边 $X\to Xp(b)$ 可用递增的 $s\in R$ 作任意细的精确细分 $Xp(sb)$。同一边上的细分保持带符号输运与实际弧长，对数重叠和则趋于零。取 $h$ 逼近 $g$ 的实带符号平方根。精细细分实现 $h$ 的路径并走两遍，再走精确修正 $gh^{-2}$ 的小正交扇形。所得端点为 $g$，平方钟正根 $B$ 可任意接近一，且 $B\equiv1\pmod{dR}$。

最后用恒等路线填充比例 $C/B<1$。对于正同余根，将其分解成锐径向重叠 $c_i=1-d\delta_i$，每条边立即折返。对应切向的缩放平方范数为 $\delta_i/(1-2^{2m}\delta_i)$。可让其模八属于 $1,2,3,5,6$，由三平方定理得到奇分母的表示。允许的 $\delta_i$ 有五个同余类，两类求和已覆盖全部余数，且 $\delta$ 余数对乘积可加。取接近均分的因子，固定余数，再用除法精确确定最后一个重叠。对于负同余根，先加入小的共线恒等三边 $1,p(u),p(-u),1$，其重叠为 $c,2c^2-1,c$，正根为 $cs$。令 $v=(d+1/M)/2^{2m}$，其中 $M$ 为充分大的正整数且 $M\equiv1\pmod8$。圆锥曲线参数 $c=(v^2-2v+2)/(v^2-2)$ 与 $s=(-v^2+4v-2)/(v^2-2)$ 给出 $s^2=2c^2-1$、如上可表示的径向范数余数 $1$ 或 $5$，以及 $cs\equiv-1\pmod{dR}$。它们在实数上趋于一，因而剩下的正同余填充仍然可做。最终带符号端点和所指定的钟均精确实现。

在持续 RH 标记的校准下，对这些不同的带符号端点，同一对数钟给出同一个标量 $e^{-\kappa\lambda\tau}$，其中 $\tau=-2\log C$。固定速度下的物理时长相等需要独立的弧长约束。本构造在共同范数壳上使用有理原始法线及各实际圆弧的正则逆 Gauss 像。
