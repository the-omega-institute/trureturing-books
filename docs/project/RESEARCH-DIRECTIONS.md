# 从三维球面到边界、缺陷与四维过程的研究方向

本文服务于 `omegamath`、`trureturing` 与本书库的跨仓选题，集中回答三个问题：已有的三元比较、单位四元数和 Klein64 结构能支持什么新数学；哪些前沿结果提供了可直接接入的接口；下一步应优先证明哪些具体命题。文献核查截至 2026 年 12 月 6 日。研究方向或其数学状态发生实质变化时，由跨仓研究与书稿维护者在本文原位更新。

最值得并行推进的两条主线是**非阿贝尔关系观测与边界重构**、**Hopf 场的纤维几何与非线性动力学**。前者把现有比较核提升到带稳定子、边界和误差的完整重构问题；后者把已经建立的 $S^3$、Haar 积分与表示论接到能量、稳定性和真实演化。Klein 的带标记探针响应提供一个规模小、论证明确的起点，随后可连接局部提升、缺陷与曲面过程。接触几何、四维 skein 理论、有限量子近似和 Tannaka 重构分别提供动力学约束、过程信息、计算载体与更长程的统一问题。

本文中的“现有基础”指明确链接的书页或源码所覆盖的范围；“文献结果”归于原作者；短公式的推导标作“手工推导”；“研究目标”表示需要进一步证明、分类或构造的命题。本文不新增 Lean 验证声明。

## 一、起点：把三种 $S^3$ 连接起来

现有结构涉及三个有区别的对象：单位四元数群 $SU(2)\cong S^3$ 是内部状态与变换空间；取 $X=S^3$ 时，它又成为场的定义域；在 $S^4=B^4_+\cup_{S^3}B^4_-$ 中，它是四维拼接的公共边界。内部状态分类提供第一种对象。后两种用途需要分别指定空间、场、边界条件与允许操作。

| 已有入口 | 可以直接复用的内容 | 值得扩展的数学接口 |
| --- | --- | --- |
| [《OMEGA MATH》第三章](../../books/omega-math/zh/ch03-canonical-ternion-manifold.md)、[第六章](../../books/omega-math/zh/ch06-bargmann-gram-spherical-trigonometry.md) | 三元比较、四元数与有向 Gram/Bargmann 结构；有理射影载体与实连续模型各有自己的假设 | 带锚点、带噪声、分层的非阿贝尔关系重构 |
| [第十章](../../books/omega-math/zh/ch10-peter-weyl-rational-spin-shells.md)、[第十一章](../../books/omega-math/zh/ch11-pi-free-haar-integration.md) | Peter–Weyl 壳层、表示系数与 Haar 积分接口 | 场的模态分解、二次变分与保持规范对称的截断 |
| [Clifford–Hopf 与六十四门](../../books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)、[Octarcon–Klein64 总图](../../books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) | Hopf 读出、双侧四元数作用、有限门与带标记关系 | 场的纤维组织、可观测过程与分辨率依赖 |
| [莫比乌斯与 Klein 几何](../../books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) | 高度抬升的两个带标记嵌入类、模四二次增强、法欧拉数零 | 带背景探针的 Pin$^-$ 响应与曲面过程 |
| [周期 Wilson 和乐附录](../../books/omega-unification/zh/appendix-a-periodic-wilson-holonomy.md) | 独立边联络、Wilson 读数、光滑丛与采样之间的条件性比较 | 边界局部系统、拼接、稳定子与拓扑信息的采样门槛 |

另有三个应作为起点复用的源码事实。[`AnchoredPhaseClassification`](https://github.com/the-omega-institute/trureturing/blob/98ad25a01f37ddb4c15d666cd358a0eecffc3187/D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.lean) 已给出有限连通图的完整 $U(1)$ 锚定相位商分类及连续截面；[`ChiralSymmetrySkyrme4D`](https://github.com/the-omega-institute/trureturing/blob/98ad25a01f37ddb4c15d666cd358a0eecffc3187/D5/S3/Quantum/Gauge/ChiralSymmetrySkyrme4D.lean) 给出点态不等式与单参数尺度能量极小；[`FourBraidKhovanovHomology`](https://github.com/the-omega-institute/trureturing/blob/98ad25a01f37ddb4c15d666cd358a0eecffc3187/D5/S3/Topology/FourBraidKhovanovHomology.lean) 把固定四股辫子的复形接到真正的商同调，并含可复用的链收缩代数。新增工作分别是非阿贝尔拼接、场的全局变分、一般曲面过程及其组合律。

### 一个贯穿三维与四维的标准桥梁

取 $h(q)=qiq^{-1}$，固定定向使 Hopf 不变量 $Q(h)=1$。对任意光滑 $n:S^3\to S^2$，拉回 Hopf 主 $U(1)$ 丛的第一陈类属于 $H^2(S^3;\mathbb Z)=0$，故存在光滑提升 $q:S^3\to SU(2)$，使 $n=h\circ q$。两种提升相差右乘 $S^3\to U(1)$ 的映射，因 $\pi_3(U(1))=0$ 而具有相同次数。Hopf 不变量对定义域预复合的自然性给出

$$
Q(n)=\deg(q).
$$

把 $q$ 用作两只四维球上的 $SU(2)$ 丛的赤道粘合函数，选择使 $\langle c_2(P_{\mathrm{id}}),[S^4]\rangle=1$ 的粘合与定向约定，则

$$
Q(n)=\deg(q)=\langle c_2(P_q),[S^4]\rangle.
$$

这是经典拓扑桥梁，相关 clutching 计算可参见 [L03，§IV.1](#l03)。它把 Hopf 场、三元数场和标准 $S^4$ 上的规范丛接到同一整数；自对偶联络、能量极小和光滑流形分类仍是各自的研究问题。若定义域推广到一般三流形 $Y$，$n^*c_1(\mathrm{Hopf})\in H^2(Y;\mathbb Z)$ 可能阻碍全局提升，因此“哪些空间允许一个全局三元数场描述”本身也是有内容的问题。

## 二、优先级与共同目标

| 方向 | 核心问题 | 优先级与理由 |
| --- | --- | --- |
| A. 非阿贝尔关系与边界重构 | 哪些有限观测完整决定构型，且与区域拼接相容？ | 主线。直接继承比较、Bargmann、相位分类和 Wilson 基础 |
| B. Hopf 纤维与非线性动力学 | 同一拓扑荷内部有多少几何结构，哪些稳定、如何转变？ | 主线。把 $S^3$ 表示论与积分转成可分析的场模型 |
| C. Klein 与 Pin$^-$ 探针 | 总配分函数遗漏的带标记信息如何被局部探针恢复？ | 首批明确结果。有限和可完全计算，桥接现有嵌入几何 |
| D. 提升、缺陷与高阶对称 | 中心符号如何成为局部可组合操作及选择律？ | 在 A、C 的局部对象明确后推进 |
| E. 接触动力学与四维填充 | 哪些门和边界动力学允许哪些填充？ | 与 B 并行的小规模几何分支，能给出强约束 |
| F. 曲面过程与四维 skein | 同一边界读出是否仍可对应不同过程映射？ | 长程主问题，现有 Khovanov 复形提供入口 |
| G. 有限量子近似与极限 | 有限模型如何保持对称、拼接并控制近似误差？ | A、B、F 的共同计算支撑 |
| H. 从关系恢复对称 | 观测与组合数据能否反过来唯一恢复对称结构？ | 长程统一问题，依赖前述过程和张量数据 |

贯穿这些方向的目标是：**给定允许的观测与操作，刻画它们能恢复的对象、无法分辨的自由度，以及组合和近似过程中丢失的信息。** “拓扑荷相同”“标量读数相同”“带标记对象等价”和“过程等价”分别对应不同的遗忘映射，需要逐一研究其纤维。

## 三、方向 A：非阿贝尔关系观测与边界重构

### 从图上的 $SU(2)$ 数据开始

在有限连通图上，为每条有向边赋予独立 $SU(2)$ 联络，反向边取逆。先考虑没有固定边界标架的情形：沿生成树作规范固定后，剩余 $b_1=|E|-|V|+1$ 个环路和乐 $U_a$，模去一个同时共轭作用。若所有边预先限制为 $U_{ij}=q_i^{-1}q_j$，闭环乘积恒等于单位元，因而不足以覆盖这个研究对象。

写单位四元数 $U_a=w_a+\mathbf v_a$。手工展开给出

$$
\begin{aligned}
\operatorname{tr}U_a&=2w_a,\\
\operatorname{tr}(U_aU_b)&=2(w_aw_b-\mathbf v_a\cdot\mathbf v_b),\\
\tfrac12\operatorname{tr}(U_aU_bU_c)
&=w_aw_bw_c-w_a\mathbf v_b\cdot\mathbf v_c-w_b\mathbf v_a\cdot\mathbf v_c
-w_c\mathbf v_a\cdot\mathbf v_b-\mathbf v_a\cdot(\mathbf v_b\times\mathbf v_c).
\end{aligned}
$$

单迹与双迹恢复全部实部和虚部 Gram 矩阵。虚部张成三维时，一个标量三重积非零的有序三元组补足取向，确定同时 $SU(2)$ 共轭类；张成至多二维时，Gram 数据已确定 $SO(3)$ 轨道，因为其张成空间上的正交等距可以延拓为三维保定向等距。这是可由四元数代数和 Gram 重构直接证明的有限分类起点。

| 虚部张成空间的秩 | 同时共轭稳定子 | 后续需要处理的现象 |
| --- | --- | --- |
| 3 | $\{\pm1\}$ | 有向锚点、重构误差与锚点切换 |
| 2 | $\{\pm1\}$ | 三维坐标退化，但表示仍可能不可约 |
| 1 | $U(1)$ | 共轴层的连续各向同性 |
| 0 | $SU(2)$ | 中心构型的最大稳定子 |

**研究目标 A1。** 把上述分类推广为带边界锚点的完整重构定理，明确闭环迹之外需要哪些开放路径或标架间数据。对指定非退化锚点、最小奇异值有统一正下界的紧族 $K$，求适当规范商度量与观测范数下的定量界

$$
\inf_g d(U,g\cdot V)\le C_K\|\mathcal O(U)-\mathcal O(V)\|.
$$

该式是待建立的稳定性目标，常数须显式依赖图规模、锚点条件数与所选范数。接近退化层时，进一步判定最优连续性模数、最少观测数和失稳反例。固定非退化坐标中的可逆代数计算，与跨全部秩层的统一稳定性应分别处理。

### 把可观测量接到区域拼接

令 $\mathcal X_G(Y)$ 表示平坦 $G$ 局部系统的群胚。在带适当 collar 的分解 $Y=Y_1\cup_\Sigma Y_2$ 上，下降与拼接给出

$$
\mathcal X_G(Y)\simeq
\mathcal X_G(Y_1)\times^h_{\mathcal X_G(\Sigma)}\mathcal X_G(Y_2).
$$

右侧保留边界识别和自同构，因此稳定子是拼接数据的一部分。[L04](#l04) 对非阿贝尔内禀参考系的分析指出，各向同性会耦合边界自由度；[L05](#l05) 给出连续电磁理论中半局部代数与拼接的严格接口；[L06](#l06) 将局部范畴量子化接到特征栈的全局量子化。这些工作分别提供有限格点、连续阿贝尔代数与范畴量子化的入口，适用假设需要单独对接。

**研究目标 A2。** 给出一个保留稳定子的有限关系模型，证明“先重构再拼接”与“先拼接再读出”相容，并找出只保留轨道集合时失败的最小例子。先用切开的 Clifford 环面和 Hopf 链环补空间检验阿贝尔边界数据，再加入三叶结或适当 tangle 补空间测试不可约非阿贝尔数据。整个 $S^3$ 的平坦局部系统只给出平凡和乐；Hopf 链环补空间的基本群也是阿贝尔群。穿孔曲面的 $SU(2)$ 特征簇可接入 [L07](#l07)，但其奇数穿孔、无迹局部和乐等条件必须保留。Klein 边界则需要定向双覆叠与等变下降，才能接入定向曲面的现成理论。

## 四、方向 B：Hopf 纤维几何、能量与演化

### 相同 Hopf 荷内部的几何复杂度

[L01，命题 3.3](#l01) 构造了 $n,k\ge2$ 的光滑 Hopfion 模型族：Hopf 荷固定为 $n$，不同目标区域中的正则纤维分量数可为 $k,1,n$，并能控制连接它们的同伦。因而 $Q$ 只记录同伦分类中的一个整数，纤维的分量、嵌入、标架、奇异值分层与单值化还包含丰富的几何信息。

**研究目标 B1。** 在该族或一个可精确计算的子族上，定义与现有 Hopf/Bargmann 读数相容的有限观测，求它们能分辨的最大纤维复杂度、最少探针数与采样密度。Stein 商或 Reeb 空间可以记录纤维连通分支的组织，再补入空间嵌入与标架信息。需要明确考察的是有限、局部或压缩后的读数；完整连续定义域上的两点核可能保留远多于有限采样的信息。

这里的 fold 是光滑映射的微分退化。场本身仍可处处定义；把它解释成物理缺陷，需要另行规定场空间和允许的奇异操作。

### 从尺度极小进入场的全局稳定性

在圆三球上取文献 [L02](#l02) 的 Faddeev–Skyrme 归一化

$$
E_\rho(n)=\int_{S^3}|dn|^2+
\frac{1}{4\rho^2}\int_{S^3}|dn\wedge dn|^2.
$$

该文证明：$Q=1$、$0<\rho\le1$ 时，全局极小元恰为 Hopf 映射与定义域刚性旋转的复合；并存在未显式确定的 $\rho_0\in(1,\sqrt2]$，使同一结论对 $0<\rho<\rho_0$ 成立。线性稳定阈值与更大耦合范围中的全局极小性是不同问题。现有点态 Skyrme 不等式和 Derrick 尺度分析可作为局部代数输入，场的积分、紧性、拓扑荷与全体扰动仍需独立建立。

**研究目标 B2。** 对齐能量、体积形式与 $Q$ 的归一化；利用 Peter–Weyl、Clebsch–Gordan 与 Hodge 接口分解 Hopf 背景周围的扰动，求 Hessian 的模态、零模和非线性分支。先复现 $Q=1$ 的已知基准，再研究高荷、约束扰动和亚稳态。常数双侧门 $q\mapsto uqv^{-1}$ 只移动刚性轨道；空间依赖的变换和场演化会引入新的导数项。

**研究目标 B3。** 对同荷的两个场 $n_0,n_1$，在明确的边界条件与允许同伦类内研究能垒

$$
\Delta E(n_0,n_1)=\inf_{n_t}\max_t E(n_t)-\max\{E(n_0),E(n_1)\}.
$$

重点问：纤维数、链接型和标架变化分别需要怎样的能量代价，有限观测何时能检出跃迁。若希望复杂度强迫能量增长，应加入厚度、正则值间隔或导数控制等可检验条件；仅凭纤维分量数不能预设增长定理。这条线把“同一拓扑荷中有很多结构”转成可分析的稳定性与观测资源问题。

## 五、方向 C：Klein 的模四信息与带探针 Pin$^-$ 响应

书中 $F_\pm=(B,\pm w):K\hookrightarrow\mathbb R^4\subset S^4$ 的几何论证给出：两者的未标记像处于同一环境同痕类；固定材料标记时，诱导的二次增强满足 $\mathfrak q_-=-\mathfrak q_+$，并在同一条单侧曲线 $\alpha$ 上取不同奇数值。全局非零法截面使法欧拉数为零。

令 $H=H_1(K;\mathbb F_2)$，$b$ 为非退化模二交叉配对，Pin$^-$ 二次增强满足

$$
\mathfrak q(x+y)=\mathfrak q(x)+\mathfrak q(y)+2b(x,y)\pmod4.
$$

对固定背景 $a\in H$ 定义

$$
Z_{\mathfrak q}(a)=|H|^{-1/2}\sum_{x\in H}
i^{\mathfrak q(x)}(-1)^{b(x,a)}.
$$

**手工推导。** 由二次恒等式，求和项等于 $i^{-\mathfrak q(a)}i^{\mathfrak q(x+a)}$；平移 $x\mapsto x+a$ 为双射，故

$$
Z_{\mathfrak q}(a)=i^{-\mathfrak q(a)}Z_{\mathfrak q}(0),\qquad
\frac{Z_{\mathfrak q}(a)}{Z_{\mathfrak q}(0)}=i^{-\mathfrak q(a)}.
$$

非退化性保证 $Z_{\mathfrak q}(0)$ 是单位模 Gauss 和。也可直接核验：展开未归一化和的模平方，令 $x=y+z$，对 $y$ 的字符求和只在 $z=0$ 时保留，所得模平方为 $|H|$。因此全部归一化探针响应恢复完整的 $\mathfrak q$。这是一条有限 Fourier 恒等式，二次增强与 Arf–Brown 理论的背景见 [L08](#l08)。

对上述 characteristic embedding 诱导的增强，Kirby–Taylor 的特征曲面同余式 [L09，定理 6.3](#l09) 与 $\sigma(S^4)=0$、法欧拉数零给出 Brown 不变量为零，故 $Z_{\mathfrak q_+}(0)=Z_{\mathfrak q_-}(0)=1$。若标号取 $\mathfrak q_+(\alpha)=1$，则同一 $\alpha$ 上的响应为 $-i$ 与 $+i$；另一种标号交换这两个值。

**研究目标 C1。** 在有限 $\mathbb F_2$ 模与 $\mathbb Z_4$ 二次增强上形式化上述平移恒等式、非消失性和标记响应重构，接到书中的 Klein 参数化。进一步求只观察某个子空间 $A\subset H$ 时的精确不可分辨类，以及恢复完整增强所需的最小探针集合。

**研究目标 C2。** 构造带边界标记或背景线的过程，使探针插入具有明确组合律，并分析它如何与现有中心提升符号共同变换。这里的判别力依赖固定 $a$；同时重标号曲面和探针会改变比较问题。任意另选 Pin$^-$ 结构也未必具有 Brown 零值。将这个有限响应实现为物理缺陷或实验协议，需要给出具体作用量和操作解释。

## 六、方向 D：从中心提升到局部缺陷与高阶对称

[`Klein64KleinLoopLifts`](https://github.com/the-omega-institute/trureturing/blob/98ad25a01f37ddb4c15d666cd358a0eecffc3187/D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.lean) 已处理具体有限标架中的中心闭合与提升符号。[`SimplicialCoboundary`](https://github.com/the-omega-institute/omegamath/blob/458f3849baf85ed3479f736e25a91629fd5c21a5/src/OmegaMath/Topology/SimplicialCoboundary.lean) 提供 $d^2=0$ 及有基点的全单纯形正合构造。下一步应进入真正具有非平凡上同调的胞腔复形。

在一个给定平坦 $SO(3)$ 局部系统的格点表示中选取边的 $SU(2)$ 提升，每个面上的乘积属于 $\{\pm1\}$，形成 $\mathbb Z_2$ 障碍二上链。改变边提升给出 $b\mapsto b+\delta\lambda$；在相容条件下得到提升障碍类 $[b]\in H^2(Y;\mathbb Z_2)$。这是指定规范丛的提升问题。Hopf 主 $U(1)$ 丛的提升障碍位于整系数 $H^2$，两者需要各自定义后才能研究兼容关系。

**研究目标 D1。** 在带边界胞腔复形上构造相对提升类、局部操作与缺陷端点，证明细分、拼接和标记变化下的自然性。精确保留 $\mathbb Z_2$ 与 $\mathbb Z_4$ 挠信息；有理化会抹去这里的关键区别。全单纯形上的收缩正合性不能直接代替一般复形的障碍计算。

**研究目标 D2。** 明确给出零形式与一形式局部对称操作、融合规则及结合子，再求是否出现 $H^3(BG,A)$ 中的 Postnikov 类。[L10](#l10) 给出格点二群和反常提取的方法，且相同二群数据可对应不同反常实现。因而需继续指定作用量或算符实现，计算其反常，随后才能推出选择律。

**研究目标 D3。** 对 Hopf 场加入明确允许的涡旋、边界和缺陷过程，研究整数荷如何在受限操作下变成群值、bordism 值或非可逆对称数据。[L11](#l11) 在 $\mathbb{CP}^1$ 模型中把 Hopf 孤子、spin bordism 与非可逆对称联系起来，可为这一步提供具体模板。各处出现的 $\mathbb Z_2$ 应通过实际映射、态射与作用逐一比较。

## 七、方向 E：接触动力学与四维填充

在 $S^3=SU(2)$ 上取 Maurer–Cartan 形式 $\theta=q^{-1}dq$，固定单位虚四元数 $i$，定义接触形式 $\alpha_i=\langle i,\theta\rangle$。其 Reeb 圆轨道是相应 Hopf 纤维，轨道作用量为 $\int_\gamma\alpha_i$。对常数双侧门 $T_{u,v}(q)=uqv^{-1}$，手工计算得到

$$
T_{u,v}^*\theta=v\theta v^{-1},\qquad
T_{u,v}^*\alpha_i=\alpha_{v^{-1}iv}.
$$

全部左门保持选定接触形式；严格保持它的右门属于 $C_{SU(2)}(i)=U(1)$。若只保留无共定向的接触平面，可允许把 $i$ 送到 $\pm i$ 的正规化子。完整双侧门则自然作用于这一族接触形式。

**研究目标 E1。** 分类现有有限门中保持指定接触轴、Reeb 作用谱或某个接触形式族的子系统，研究空间依赖门产生的附加项。把已有的纯群作用补成具有时间、作用量和允许变换的动力学模型。

**研究目标 E2。** 在明确的动态凸性等假设下，把 Hopf 轨道的作用量与辛容量比较。[L12，定理 1.9](#l12) 对 $\mathbb R^4$ 中动态凸域建立了相应容量与最小 Hopf 轨道作用量的关系。再研究哪些边界数据可以由四维辛填充实现：标准接触 $S^3$ 的强辛填充 $(W,\omega)$ 若满足 $\omega|_{\pi_2(W)}=0$，则 $W$ 微分同胚于 $B^4$，相关定理与重证见 [L13](#l13)。特别地，假如某个 exotic $B^4$ 存在，它不能作为标准接触 $S^3$ 的 exact 辛填充。这里的约束来自指定的接触和辛条件。

这一方向与 B 的联系是可操作的：场的拓扑荷、纤维几何与 Reeb 轨道作用分别提供不同读数，比较它们的约束能检验一个门模型是否同时支持所声称的几何和动力学。

## 八、方向 F：从边界态到曲面过程与四维 skein

现有固定四股辫子的 Khovanov 复形和商同调可继续上升为“链接作为对象、曲面作为过程”的结构。对 $\Sigma:L_0\to L_1$，需要构造链映射或同调映射，核对同痕、movie moves、符号与合成；嵌入、标架和边界装饰都是输入的一部分。

[L14](#l14) 把 Khovanov 理论扩展到浸入曲面配边，双点的局部模型 $zw=0\subset\mathbb C^2$ 与小三球的交是 Hopf 链环，恰好提供现有 Hopf 几何通向四维曲面过程的局部接口。[L15](#l15) 的 cornered skein lasagna 理论把二维、三维与四维的边界和角组织起来；[L16](#l16) 给出 tangle 与把手附着的计算公式；[L17](#l17) 已用 Khovanov skein lasagna 区分具体的 exotic 四维流形。这些成果使“低维读出能否看见四维光滑差别”成为有实际计算对象的问题。

**研究目标 F1。** 从一小组生成 movie 出发实现过程映射，验证它们在明确的符号或符号商约定下满足组合关系。首先处理嵌入配边，再加入带指定双点的局部 Hopf 链环输入。浸入配边映射的同痕与 movie 不变性，需要按文献定义逐项核对，不能扩张成任意正则同伦下恒定。

**研究目标 F2。** 固定边界、标记、标架、属与现有读出 $R$，比较两个过程 $\Sigma_0,\Sigma_1$。精确判定过程映射是否经 $R$ 因子化；若不能，构造满足相同控制条件而 $F(\Sigma_0)\ne F(\Sigma_1)$ 的例子。限制额外闭分支，避免用无关闭曲面简单乘一个标量。相对边界的区别在封闭后是否继续存在，是另一个必须检验的问题。

**研究目标 F3。** 把三维边界模与四维把手数据的拼接接到方向 A 的关系重构，找出何时 Wilson/Gram 数据足够、何时必须增加曲面过程读数。部分 skein lasagna 模即使固定双分次也可能无限生成 [L15](#l15)，因此有限维线性读出应在明确截断或子范畴内研究完备性。有限生成字母表仍可描述无穷多过程，不能把字母数量与模的维数混为一谈。

## 九、方向 G：保持对称与拼接的有限量子近似

有限门、谱截断与量子群给出三种不同的有限化方式。固定有限门群的字长增长仍留在原群；增加分辨率需要说明新增的表示、门或局部自由度。对于

$$
\mathcal H_J=\bigoplus_{j\le J}V_j\otimes V_j^*,
$$

Peter–Weyl 投影 $P_J$ 与左右 $SU(2)$ 作用交换，因此可以精确保留该规范作用。另一方面，$V_J\otimes V_J$ 含有更高自旋，投影后的乘法和链接算符需要重新检验代数关系与酉性。有限维本身并不构成破坏规范对称的普遍障碍。

[L18](#l18) 给出磁基底数字化的具体方案：在指定自旋范围保持电场代数和谱，并明确基本交换关系可成立的更小范围。[L19](#l19) 讨论 $SU(2)_k$ 格点规范理论的量子线路。后者使用根单位量子群的融合与 $F$ 矩阵，融合截断同时包含三角条件与 $j_1+j_2+j_3\le k$ 等约束，属于不同于经典有限子群的结构。

**研究目标 G1。** 为 A 的边界重构与 F 的过程指定有限对象 $Z_r$，分别量化内部组合缺陷

$$
\bigl\|Z_r(\Sigma_2\circ\Sigma_1)-Z_r(\Sigma_2)Z_r(\Sigma_1)\bigr\|
$$

和相对连续理论的观测误差。某个有限范畴可以精确满足内部组合律，同时仍具有连续近似误差。取范数、识别不同分辨率的态空间、限制能量窗口之后，误差界才成为可比较的命题。

**研究目标 G2。** 把误差写成能量界 $E$、过程长度或区域规模 $N$、谱截止 $J$、量子群参数 $k$ 和格距 $a$ 的函数。分别研究固定表示标签下 $k\to\infty$、$J\to\infty$ 与空间连续极限 $a\to0$，再问能否交换极限、是否有一致界。特别检查 $\mathbb Z_2$ 提升符号、模四探针相位与 Hopf 荷在每种近似中何时保持。

## 十、方向 H：从关系与过程恢复对称

书中的地址寄存器与不变量已经包含有限群恢复的具体问题。更长程的拓展是：把可执行的关系比较、局部操作、张量积、边界拼接与伴随结构一起作为输入，恢复它们的对称群或量子群。

[L20](#l20) 在由有限维矩阵代数直和及 Hilbert 双模构成的具体酉二范畴框架内，给出等变 Tannaka–Krein 重构。其意义在于提供可核对的结构假设：需要态射、张量或双模合成、结合子、伴随与正性。融合规则或维数表只是其中一部分输入。

**研究目标 H1。** 选择现有有限关系系统，先明确其 intertwiner 空间和组合律，求在不同观测等级下恢复出的对称对象。比较只用状态数据、加入有序多点数据、再加入边界过程之后，重构对象如何变化。

**研究目标 H2。** 研究“充分观测”能否表述为一个忠实或满忠实的过程函子，以及有限分辨率下如何量化其失真。将 H 的结构性判据用于指导 A 的观测选择和 G 的截断，而实际满足重构定理的全部假设仍须逐项证明。

## 十一、最应先完成的三组工作

### 1. 带标记 Klein 探针的完整有限结论

先把 $\mathbb F_2$ 交叉配对、$\mathbb Z_4$ 增强、Gauss 和平移及部分探针重构整理为一个小而完整的定理族。已有恒等式应直接证明；新增问题集中在探针子空间的不可分辨类、最小读数及带边界组合。它可以立即把现有几何标记变成可计算响应，并为 D、F 提供一个明确测试对象。

### 2. 图上 $SU(2)$ 的完整关系重构及一次边界拼接

完成所有秩层的精确分类，给出非退化区域的定量稳定性，再做一次保留边界稳定子的拼接。交付应包含完整输入、规范等价、观测映射、重构结论与失败边界。该结果能同时服务相位参考系、Wilson 场、有限量子模型和过程重构，是最有复用价值的主线起步。

### 3. Hopf 背景的能量接口与同荷几何族

对齐 $Q=1$ 已知极小性与仓库中的点态/尺度结果，建立积分和模态接口；同时选取固定 Hopf 荷、纤维组织可变的一族，研究现有有限读数能否区分。第一阶段应产出一个有严格条件的稳定性或可观测性命题。随后再求高荷分支、能垒和受限操作下的选择律。

这三组工作可以相互校验。C 提供最小的“总量相同、带标记响应不同”例子；A 提供带误差与拼接的重构语言；B 提供具有能量、空间分辨率和连续演化的几何对象。D、E、F、G、H 则沿这些接口逐步扩大问题范围。

## 十二、实施归属与书稿连接

有限图、精确四元数、模二/模四代数、有限字符和与组合恒等式适合先在 `omegamath` 中建设；涉及光滑流形、实分析、测度、PDE 或现有 D5 接口的工作，应按当前依赖归属在 `trureturing` 推进。将实分析结论改写为有限或有理版本时，需要同时说明两种陈述间的比较定理。数值场实验和独立复算材料归入 [trureturing-experiments](https://github.com/the-omega-institute/trureturing-experiments)。

书稿采用成熟结果时，A 回到比较、Bargmann、参考系与 Wilson 所属章节；B、E 回到 $S^3$ 表示论、Hopf 几何和场动力学；C、D 回到 Klein 标记、提升与局部规范结构；F 回到链接、配边和四维拼接主题；G、H 回到有限模型、表示与重构接口。每次采用都给出相应证明或文献条件，并按书库规则完成双语衔接。本文持续维护选题之间的数学连接与优先级，具体完成状态以权威源码和所属书页为准。

## 参考文献与具体用途

<a id="l01"></a>

**L01.** Nozaki, Hall, Smalyukh, Koda. *Hopfion models and controlled homotopies via generalized fold maps*. 2026，预印本，[arXiv:2612.03550](https://arxiv.org/abs/2612.03550)。命题 3.3 及受控同伦构造提供固定 Hopf 荷而纤维复杂度可变的族。

<a id="l02"></a>

**L02.** Guerra, Lamy, Zemas. *Global Minimality of the Hopf Map in the Faddeev–Skyrme Model with Large Coupling Constant*. Communications in Mathematical Physics 407, 171 (2026)，[DOI:10.1007/s00220-026-05702-5](https://doi.org/10.1007/s00220-026-05702-5)。定理 1.1 与推论 1.2 提供 $Q=1$ 的全局能量基准。

<a id="l03"></a>

**L03.** Davighi, Lohitsiri, Poovuttikul. *Fractional Hydrodynamic Transport from the Witten Anomaly*. 2024，[arXiv:2412.17650](https://arxiv.org/abs/2412.17650)。§IV.1 的粘合函数讨论用于核对三维次数与四维丛荷的桥梁，特征类归一化按本文约定。

<a id="l04"></a>

**L04.** Araújo-Regado, Höhn, Sartini. *Relational entanglement entropies and quantum reference frames in gauge theories*. 2025，预印本，[arXiv:2506.23459](https://arxiv.org/abs/2506.23459)。参考系、边界各向同性与非阿贝尔情形见正文及附录 D；使用时保留其格点、边界与拓扑假设。

<a id="l05"></a>

**L05.** Fewster, Janssen, Rejzner. *Semi-local observables, edge modes and quantum reference frames in quantum electromagnetism: an algebraic approach*. 2025，2026 年修订，[arXiv:2508.20939v2](https://arxiv.org/abs/2508.20939v2)。半局部代数和拼接见定理 6.3 及相应界面条件；非阿贝尔推广是进一步问题。

<a id="l06"></a>

**L06.** Karlsson, Keller, Müller, Pulmann. *Deformation Quantization via Categorical Factorization Homology*. Advances in Mathematics 484 (2026), 110708，[DOI:10.1016/j.aim.2025.110708](https://doi.org/10.1016/j.aim.2025.110708)，[arXiv:2410.12516](https://arxiv.org/abs/2410.12516)。提供特征栈与局部到整体的范畴量子化；实紧群 $SU(2)$ 与复约化代数群框架的比较需要另建。

<a id="l07"></a>

**L07.** Daemi, Scaduto. *On symplectic aspects of SU(2) character varieties for punctured surfaces*. 2026，预印本，[arXiv:2609.28907](https://arxiv.org/abs/2609.28907)。奇数穿孔、指定无迹局部和乐的特征簇及映射类作用，为非阿贝尔边界提供具体对象。

<a id="l08"></a>

**L08.** Debray, Gunningham. *The Arf-Brown TQFT of Pin$^-$ surfaces*. 2018，[arXiv:1803.11183](https://arxiv.org/abs/1803.11183)。定义 3.9、3.13 与定理 3.12、3.15 给出二次增强、Gauss 和与 Pin$^-$ bordism 的关系。

<a id="l09"></a>

**L09.** Kirby, Taylor. *Pin structures on low-dimensional manifolds*. [作者提供的原文](https://math.berkeley.edu/~kirby/papers/Kirby%20and%20Taylor%20-%20Pin%20structures%20on%20low-dimensional%20manifolds%20-%20MR1171915.pdf)。定理 6.3 的特征曲面同余式用于由法欧拉数和四维签名计算诱导增强的 Brown 不变量。

<a id="l10"></a>

**L10.** Feng, Chen. *Defining 2-group symmetries on lattices and extracting their anomalies*. 2026，预印本，[arXiv:2610.37745](https://arxiv.org/abs/2610.37745)。提供局部操作、Postnikov 数据与反常计算的区分和构造。

<a id="l11"></a>

**L11.** Chen, Tanizaki. *Solitonic symmetry beyond homotopy: Invertibility from bordism and noninvertibility from topological quantum field theory*. Physical Review Letters 131, 011602 (2023)，[arXiv:2210.13780](https://arxiv.org/abs/2210.13780)。$\mathbb{CP}^1$ 模型中的 Hopf 孤子、涡旋与 spin bordism 提供缺陷和选择律的入口。

<a id="l12"></a>

**L12.** Edtmair. *Disk-Like Surfaces of Section and Symplectic Capacities*. Geometric and Functional Analysis 34 (2024), 1399–1459，[DOI:10.1007/s00039-024-00689-4](https://doi.org/10.1007/s00039-024-00689-4)。定理 1.9 在动态凸域条件下比较辛容量与 Hopf 轨道作用量。

<a id="l13"></a>

**L13.** Ghiggini, Niederkrüger-Eid. *On the symplectic fillings of standard real projective spaces*. [arXiv:2011.14464v2](https://arxiv.org/abs/2011.14464v2)。推论 5.3 给出标准接触球面填充刚性的相关重证；三维边界情形继承 Gromov、Eliashberg、McDuff 的经典结果。

<a id="l14"></a>

**L14.** Carter, Cooper, Khovanov, Krushkal. *An Extension of Khovanov Homology to Immersed Surface Cobordisms*. 2025，预印本，[arXiv:2510.14760v2](https://arxiv.org/abs/2510.14760v2)。浸入曲面、双点处 Hopf 链环及 movie 关系提供过程映射入口。

<a id="l15"></a>

**L15.** Blackwell, Krushkal, Luo. *Cornered skein lasagna theory*. 2025，预印本，[arXiv:2512.05861](https://arxiv.org/abs/2512.05861)。角、边界模、四维拼接及无限生成现象用于确定有限读出的适用范围。

<a id="l16"></a>

**L16.** Martin, Stelow, Wattal. *4-dimensional Skein modules, Handle attachments, and Tangles*. 2026，预印本，[arXiv:2602.17825](https://arxiv.org/abs/2602.17825)。把手与 tangle 公式给出从边界数据进行四维计算的具体路径。

<a id="l17"></a>

**L17.** Ren, Willis. *Khovanov homology and exotic 4-manifolds*. 2024，2025 年修订，[arXiv:2402.10452](https://arxiv.org/abs/2402.10452)，[Annals of Mathematics 论文页](https://annals.math.princeton.edu/articles/22895)。其具体四维流形判别为研究光滑敏感的过程读数提供基准。

<a id="l18"></a>

**L18.** Romiti, Urbach. *Digitizing lattice gauge theories in the magnetic basis: reducing the breaking of the fundamental commutation relations*. European Physical Journal C 84, 708 (2024)，[DOI:10.1140/epjc/s10052-024-13037-5](https://doi.org/10.1140/epjc/s10052-024-13037-5)。精确成立的表示范围与交换关系范围需要分别保留。

<a id="l19"></a>

**L19.** Webb-Mack, Klco. *Deforming the Trail: Baseline Quantum Circuitry for SU(2)$_k$ Lattice Gauge Theory*. 2026，预印本，[arXiv:2605.15076](https://arxiv.org/abs/2605.15076)。量子群融合截断与线路提供另一种保持组合结构的有限模型。

<a id="l20"></a>

**L20.** Rollier. *Equivariant Tannaka-Krein reconstruction and quantum automorphism groups of discrete structures*. 2024，Journal of Algebra 665 (2025)，[arXiv:2405.03364](https://arxiv.org/abs/2405.03364)。矩阵代数与 Hilbert 双模的具体酉二范畴框架，为从关系和过程恢复对称提供严格模板。
