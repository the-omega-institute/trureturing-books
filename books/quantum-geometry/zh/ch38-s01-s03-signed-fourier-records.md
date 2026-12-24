# P.3 带符号 Fourier 记录与地址解引用 {#sec-ch38-s01-s03-signed-fourier-records}

**带符号重叠：从地址轮廓到有序复系数证书。** 前面的物理记录轮廓用四坐标实记录描述 $q(v)\in[0,1]$ 时的地址分辨。现在保留实际装载标签，改用三坐标复 Fourier 记录，把局部重叠参数的范围扩展到闭区间 $[-1/2,1]$。本段研究这些记录的复线性叠加、真空是否属于其像，以及一份明确递归给出的有序核列表；这需要同时保留两个端点。

沿用 [@def-ch38-profile-routers] 的 $Q=\{W,0,1\}$、首位在前的地址 $A_0=\{()\}$、$A_{n+1}=\operatorname{Bool}\times A_n$，以及内部路由器位置 $I_0=\varnothing$、$I_{n+1}=\{\mathrm{root}\}\sqcup(\operatorname{Bool}\times I_n)$，其中子位置 $(b,v)$ 以 $b=0,1$ 分别表示左、右分支（作为标签时 $0,1$ 指 $Q$ 中对应的编码标签）。

仍令 $L_n=\operatorname{load}(n,n)$，$T$ 为系统配置的树投影，记完整顺序装载后的实际路由器标签为 $\lambda_{a,\beta}(v)=\bigl(T(L_n(\operatorname{loading}(n,a,\beta,0)))\bigr)_v$（含路径外的 $W$ 标签）。虽然这些标签不依赖外部总线，本段始终保留任意 $\beta\in Q$（包括等待标签 $W$）。

::: {.definition #def-ch38-signed-fourier-records title="三坐标 Fourier 记录与复系数空间" lean="D5/S3/Quantum/Routing/HannSignedCertificate.omega D5/S3/Quantum/Routing/HannSignedCertificate.labelIndex D5/S3/Quantum/Routing/HannSignedCertificate.localRecord D5/S3/Quantum/Routing/HannSignedCertificate.Environment D5/S3/Quantum/Routing/HannSignedCertificate.Coeff"}
置 $\omega=\exp(2\pi\mathrm i/3)$，$j(W)=0$、$j(0)=1$、$j(1)=2$，其中指数为整数。对 $r\in[-1/2,1]$、$s\in Q$，定义

$$
f_{r,s}=\left(
\sqrt{\frac{1+2r}{3}},\quad
\sqrt{\frac{1-r}{3}}\,\omega^{j(s)},\quad
\sqrt{\frac{1-r}{3}}\,\omega^{-j(s)}
\right)\in\mathbb C^3.
$$

三个坐标依次由 $\{0,1,2\}$ 索引，平方根均为非负实平方根，记录坐标一般为复数。记环境指标集与复系数空间为

$$
\mathcal F_n=I_n\to\{0,1,2\},\qquad
\mathcal C_n=A_n\to\mathbb C.
$$

记录空间为 $\mathcal F_n\to\mathbb C$；$\mathcal F_n$ 与前面四坐标记录的环境指标集 $\mathcal E_n$ 分开记号。
:::

::: {.definition #def-ch38-signed-synthesis title="共同赋值的子树限制、实际记录与合成映射" lean="D5/S3/Quantum/Routing/HannSignedCertificate.restrict D5/S3/Quantum/Routing/HannSignedCertificate.childEnvironment D5/S3/Quantum/Routing/HannSignedCertificate.record D5/S3/Quantum/Routing/HannSignedCertificate.vacuumRecord D5/S3/Quantum/Routing/HannSignedCertificate.synthesis D5/S3/Quantum/Routing/HannSignedCertificate.embed"}
固定一个任意异质实赋值 $q:I_n\to\mathbb R$，并要求每个位置都满足 $-1/2\le q(v)\le1$。对任意 $a\in A_n$、$\beta\in Q$、$e\in\mathcal F_n$，定义实际记录、全等待真空记录与复线性合成映射

$$
\begin{aligned}
\widehat R_{n,q,\beta,a}(e)
&=\prod_{v\in I_n}f_{q(v),\lambda_{a,\beta}(v)}(e(v)),\\
V_{n,q}(e)&=\prod_{v\in I_n}f_{q(v),W}(e(v)),\\
(S_{n,q,\beta}x)(e)
&=\sum_{a\in A_n}x(a)\widehat R_{n,q,\beta,a}(e),
\qquad x\in\mathcal C_n.
\end{aligned}
$$

在深度 $n+1$，根参数为 $r=q(\mathrm{root})$；对 $b\in\{0,1\}$，子树参数与环境坐标由限制 $q_b(v)=q(b,v)$、$e_b(v)=e(b,v)$ 给出。每次继续进入子树都再次作这样的限制，故所有前缀上的输入都来自同一个 $q$。根、左子树、右子树是下文张量坐标的顺序。

零延拓 $J_b:\mathcal C_n\to\mathcal C_{n+1}$ 定义为

$$
(J_bx)(c,a)=
\begin{cases}x(a),&c=b,\\0,&c\ne b.\end{cases}
$$

深度 $0$ 没有路由器，$A_0$ 与 $\mathcal F_0$ 各有一个元素；所有空乘积为 $1$，所以实际记录与真空记录均为单位函数，$S_{0,q,\beta}x=x(())$。
:::

::: {.definition #def-ch38-signed-recursion title="维数数据、有序核列表与优先真空代表的规定递归" lean="D5/S3/Quantum/Routing/HannSignedCertificate.Output D5/S3/Quantum/Routing/HannSignedCertificate.Output.flag D5/S3/Quantum/Routing/HannSignedCertificate.inherited D5/S3/Quantum/Routing/HannSignedCertificate.step D5/S3/Quantum/Routing/HannSignedCertificate.outputs"}
递归输出 $(d,K,U)$ 由维数 $d\in\mathbb N$、$\mathcal C_n$ 中向量的有序列表 $K$ 以及可选真空代表 $U\in\mathcal C_n\sqcup\{\varnothing\}$ 组成；布尔标志 $t$ 在 $U$ 给出代表 $u$ 时为真，在 $U=\varnothing$（无代表）时为假。$U$ 是按规则选出的代表，不预先声称它是唯一原像；列表 $K$ 也不同于前面同质情形的标量核函数。

叶端即深度 $0$ 的输出为

$$
d=1,\qquad K=[],\qquad
U=\delta_{()},\qquad t=\mathrm{true},
\qquad \delta_{()}(())=1.
$$

在深度 $n+1$，先对 $q_0,q_1$ 递归，得到 $(d_0,K_0,U_0,t_0)$、$(d_1,K_1,U_1,t_1)$。置

$$
H=\operatorname{map}(J_0,K_0)\mathbin{+\!+}\operatorname{map}(J_1,K_1),
$$

其中 $+\!+$ 表示保持原顺序的列表连接。根参数 $r=q(\mathrm{root})\in[-1/2,1]$ 决定

$$
d=\begin{cases}
d_0+d_1,&r<1,\\
d_0+d_1-\mathbf 1_{t_0\land t_1},&r=1.
\end{cases}
$$

指标 $\mathbf 1_{t_0\land t_1}$ 在两个子标志都为真时为 $1$，其余为 $0$；下文 $2^n-d$ 采用自然数截断减法 $\max(a-b,0)$。有序列表规则为

$$
K=\begin{cases}
H\mathbin{+\!+}[J_0u_0-J_1u_1],
&r=1,\ U_0=u_0,\ U_1=u_1,\\
H,&\text{其余情形},
\end{cases}
$$

即只在上端点且两个子真空代表都存在时在末尾追加这一条差向量，无消元、重排、缩放或去重。代表与标志的全部分支为

$$
\begin{array}{c|c|c}
\text{根参数与子条件}&U&t\\ \hline
r=-1/2,\ U_0=u_0,\ U_1=u_1
&-J_0u_0-J_1u_1&\mathrm{true}\\
r=-1/2,\ \text{至少一个子代表缺失}
&\varnothing&\mathrm{false}\\
-1/2<r<1&\varnothing&\mathrm{false}\\
r=1,\ U_0=u_0
&J_0u_0&\mathrm{true}\\
r=1,\ U_0=\varnothing,\ U_1=u_1
&J_1u_1&\mathrm{true}\\
r=1,\ U_0=U_1=\varnothing
&\varnothing&\mathrm{false}
\end{array}
$$

因此下端点的 $t=t_0\land t_1$，内部的 $t=\mathrm{false}$，上端点的 $t=t_0\lor t_1$（上端点两边均有代表时优先选左边；下端点保留两个负号）。各子输出都有 $d_b>0$，故上端点扣除 $1$ 不会下溢。
:::

::: {.definition #def-ch38-signed-gram-orientations title="标准方向与密度方向的复 Gram 矩阵" lean="D5/S3/Quantum/Routing/HannSignedCertificate.recordMatrix D5/S3/Quantum/Routing/HannSignedCertificate.standardGram D5/S3/Quantum/Routing/HannSignedCertificate.densityGram"}
固定 $n,q,\beta$，以下省略记录和映射的这些下标。矩阵 $M$ 的行由环境坐标索引、列由地址索引：$M(e,a)=\widehat R_a(e)$，故 $Mx=Sx$。定义

$$
\begin{aligned}
G^{\mathrm{std}}&=M^{\mathrm H}M,\\
G^{\mathrm{std}}(a,b)&=\sum_{e\in\mathcal F_n}\overline{\widehat R_a(e)}\,\widehat R_b(e),\\
G^{\mathrm{den}}(a,b)&=\sum_{e\in\mathcal F_n}\widehat R_a(e)\,\overline{\widehat R_b(e)}.
\end{aligned}
$$

$M^{\mathrm H}$ 表示共轭转置。这两种方向一般互为逐项共轭；下面用实值局部重叠的乘积证明本情形中它们相等，然后才把标准 Gram 的核与秩结论用于密度方向。
:::

::: {.theorem #thm-ch38-signed-coefficient-event title="实际装载记录的完整带符号系数与 Gram 证书" lean="D5/S3/Quantum/Routing/HannSignedCertificate.signed_event"}
对每个自然数深度 $n\ge0$、每个实赋值 $q:I_n\to\mathbb R$，假设

$$
\forall v\in I_n,\qquad -\frac12\le q(v)\le1.
$$

对每个外部三态总线标签 $\beta\in Q$，取上述实际记录与规定递归的 $(d,K,U,t)$；置 $m=|K|$，记有序列表元素为 $K_0,\dots,K_{m-1}$。以下各项同时成立。

1. 合成像的复维数为 $\dim_{\mathbb C}\operatorname{range}S=d$。
2. 有序核列表的长度为 $|K|=2^n-d$（采用自然数截断减法）。
3. 真空成员关系双向成立：$V_{n,q}\in\operatorname{range}S\ \Longleftrightarrow\ t=\mathrm{true}$。特别地，$t=\mathrm{false}$（即 $U=\varnothing$）意味着真空不属于合成像。
4. 若 $U$ 给出代表 $u\in\mathcal C_n$，则 $Su=V_{n,q}$。
5. 对每个复系数向量 $x\in\mathcal C_n$，

   $$
   Sx=0\quad\Longleftrightarrow\quad
   \exists!\,\alpha_0,\dots,\alpha_{m-1}\in\mathbb C,\qquad
   x=\sum_{i=0}^{m-1}\alpha_i K_i.
   $$

   唯一性针对这份有序列表的全部复系数。
6. 对所有 $a,b\in A_n$，标准 Gram 元由实际装载标签给出：

   $$
   G^{\mathrm{std}}(a,b)=
   \left(\prod_{v\in I_n}
   \begin{cases}
   1,&\lambda_{a,\beta}(v)=\lambda_{b,\beta}(v),\\
   q(v),&\lambda_{a,\beta}(v)\ne\lambda_{b,\beta}(v)
   \end{cases}\right)\in\mathbb R\subset\mathbb C.
   $$

7. 密度方向与标准方向相等：$G^{\mathrm{den}}=G^{\mathrm{std}}$。
8. 作为作用在地址复系数空间 $\mathcal C_n$ 上的线性映射，$\ker(G^{\mathrm{den}}\cdot)=\ker S$。
9. 密度方向矩阵的复秩为 $\operatorname{rank}_{\mathbb C}G^{\mathrm{den}}=d$。
:::

::: proof
沿实际树结构归纳（始终限制同一赋值 $q$）。由 $\omega^3=1$ 与 $1+\omega+\omega^2=0$ 得局部端点恒等式 $f_{1,s}=f_{1,W}$ 与 $f_{-1/2,W}=-f_{-1/2,0}-f_{-1/2,1}$。在深度 $n+1$，记录与真空按根、左、右因子分解为 $Sx=f_{r,0}\otimes(S_0x_0)\otimes V_1+f_{r,1}\otimes V_0\otimes(S_1x_1)$ 与 $V_{n+1,q}=f_{r,W}\otimes V_0\otimes V_1$；在每节点按 $q(v)=-1/2$ 取坐标 $1$、其余取坐标 $0$ 即可构造非零真空坐标，从而在子树方程中合法消去子真空因子。

统一考察方程 $Sx=cV_{n+1,q}$（$c\in\mathbb C$）：当 $r<1$ 时，局部方程坐标 $1,2$ 迫使 $S_0x_0=-cV_0$、$S_1x_1=-cV_1$，且 $r\ne-1/2$ 时坐标 $0$ 进一步强制 $c=0$，故 $c=0$ 的核由继承列表 $H$ 完整张成，而 $c=1$ 仅在下端点且两子树均有真空代表时可解（$-J_0u_0-J_1u_1$）。当 $r=1$ 时三局部记录重合，方程化为 $S_0x_0=zV_0$、$S_1x_1=(c-z)V_1$，无真空代表的子树标量必为零，故 $c=1$ 等价于 $t_0\lor t_1$（左优先代表）；$c=0$ 在两子代表俱在时分解出 $z(J_0u_0-J_1u_1)$，由 $S_0$ 在左分量上对继承列表归零而对差向量取非零 $V_0$ 证得追加后仍复线性无关。结合叶端起点与秩—零化度公式即得前五项。

最后，整个区间上局部内积 $\sum_{i=0}^2\overline{f_{r,s}(i)}\,f_{r,t}(i)$ 同标签为 $1$、异标签为 $r$，交换有限求和与乘积即把 $G^{\mathrm{std}}(a,b)$ 表为实重叠乘积，直接推出 $G^{\mathrm{den}}=\overline{G^{\mathrm{std}}}=G^{\mathrm{std}}$，并由 $G^{\mathrm{std}}=M^{\mathrm H}M$ 得最后两项。完整证明由 Lean 内核检查。
:::

深度零也完整落在定理范围内：$d=1$、$K=[]$、$t=\mathrm{true}$，$S$ 是一维恒等映射，$V=1$，两种 Gram 都是 $(1)$、秩为 $1$（空和展开出零向量）。对任意更深前缀，把原 $q$ 逐层限制到该子树即可应用同一陈述，无须正深度、同质参数或布尔总线的额外假设。下端点改变真空的成员条件而不追加核向量；上端点只有在两边真空都可合成时才追加一条核向量并扣除一维。

与物理记录轮廓的衔接只经过重叠：在共同范围 $q(v)\in[0,1]$，前面的四坐标实记录 $\sqrt{q(v)}e_*+\sqrt{1-q(v)}e_s$ 同样有“同标签为 $1$、异标签为 $q(v)$”的局部重叠，故其实际装载记录的 Gram 元与这里相应的实乘积一致。两套记录使用不同环境、不同坐标，不能据此把它们逐坐标认同，也不能把前面的物理输出结论直接延伸到带符号区间。

本定理的核始终是地址复系数合成映射的核。这里没有给出带符号区间的含噪输出或装载后续演化定理、Schur 算子空间的核、Choi 秩、递归的计算效率或硬件性能结论，也没有为后面的本体与观察者模型诠释增加证明。

::: {.theorem #thm-ch38-hann-uniform-original-section title="实际带符号 Hann 记录的原始叶均匀截面与零和证书" lean="D5/S3/Quantum/Routing/HannUniformSection.binary_conformal_kernel D5/S3/Quantum/Routing/HannUniformSection.zero_certificate D5/S3/Quantum/Routing/HannUniformSection.uniform_section"}
固定有限深度 $n$、异质路由参数 $q : I_n \to \mathbb{R}$ 与外部三能级总线 $\beta\in Q$，并假设每个路由节点都满足

$$
-\frac12 \le q(v) \le 1.
$$

定义实截面 $\mathcal S(n,q,\beta)$ 为所有满足如下条件的实数 $z$ 的集合：存在定义在原始叶地址 $a\in A_n$ 上的概率分布 $p$（$p(a)\ge0$、$\sum_a p(a)=1$），使实际带符号 Hann 记录的合成为真空记录的实数倍：

$$
\sum_{a\in A_n} p(a)\,\widehat R_{n,q,\beta,a}
= z\,V_{n,q}.
$$

则以下结论同时成立。

1. 逐节点实线性约束的任一核向量（由原始叶坐标与节点坐标组成），只要叶坐标非负且不全为零，就有一个叶坐标不全为零且取 $0/1$、节点坐标取 $0,\pm1$ 的同核证书；非零的叶坐标只出现在原向量的正支撑中，非零的节点坐标保留原节点的符号，根坐标与原根坐标同号（含同为零）。
2. 若某个上述概率分布 $p$ 使 $z=0$，则存在一个非空的原始叶子子集 $S$，其中每个叶子的概率严格为正，且
   $$
   \sum_{a\in S}\widehat R_{n,q,\beta,a}=0.
   $$
   这里的零可以是截面的内部点，不要求它是端点。
3. $\mathcal S(n,q,\beta)$ 要么为空，要么是一个闭区间 $[l,r]$；两个端点都由原始叶子上的均匀分布达到。也就是说，存在非空有限子集 $S\subseteq A_n$ 及 $e\in\{-1,0,1\}$，使
   $$
   \sum_{a\in S}\widehat R_{n,q,\beta,a}=e\,V_{n,q},
   \qquad z=\frac{e}{|S|},
   $$
   且 $1\le |S|\le 2^n$；左右端点可以由不同的子集达到。

这是有限深度的带符号 Hann 实数概率模型中的定理。它不把带符号记录解释成物理量子信道，不给出硬件实现、算法复杂度或计算时间结论，也不把任意可行概率分布断言为均匀分布。完整证明由 Lean 内核检查。
:::

对照 [@rem-ch38-qram-page-wootters-literature] 与[§36.2](ch38-s01-static-qram.md)，指针与本体存储分离的模型诠释立即引出两条结构后果：

1. **为什么全局阵列是无时间 $P = NP$，而局部指针必须顺着 `ptr++` 逐帧流逝时间？**
   在全局本体存储端，整座 $\bigl\{\lvert\Phi(x)\rangle_{\mathrm{mem}}\bigr\}_{x \in \mathbb{Z}^6}$ 阵列早已跨越所有格点同时铺展就绪，不存在先后次序，呈现顺序无关的 $P = NP$ 式静态全息（这里借用 $P = NP$ 之名，见 §36.5；[第 25 章](ch29-timeless-causality-and-gram-space.md) [@thm-ch29-gram-rigidity-and-pell] 与[第 26 章](ch30-fields-lines-eth-and-navier-stokes.md)）。然而，场内任何一枚物理观察者指针寄存器都受限于有限位宽与有限记忆窗口 $M < \infty$，并面对标准计算模型下未决的有限观察者复杂性防火墙（[@conj-p-neq-np]），只能沿着因果历史彼此相容而不退化锁死的地址序列（局部格拉姆椭圆体正定体积背景见[§25.1.4](ch29-s03-timeless-gram-causality.md#sec-coda-finite-observer-time-field) [@thm-ch29-gram-rigidity-and-pell]）一步一拍地执行指针自增 `ptr++`。**我们毕生感叹的“时间流逝”，在硬件底层不过是有限指针 `ptr++` 扫过静态全息晶格时的扫描帧率。**

2. **为什么“凭已知数据去观察”必然显影为局部退相干？**
   在指针寻址模型中，观察者过往已锁定的历史记录相当于地址寄存器高位的**已知位掩码（bitmask）**。执行一次解引用 `*ptr` 时，指针寄存器与目标存储单元发生受控地址拷贝耦合。先亲手展开最透明的 $4 \times 4$ 分块矩阵账本：设待解引用的两个单比特存储态为 $\rho = \begin{pmatrix} p & c \\ \bar{c} & 1-p \end{pmatrix}$ 与 $\sigma = \begin{pmatrix} p & c' \\ \bar{c}' & 1-p \end{pmatrix}$（主对角线布居数同为 $p, 1-p$，但副对角相干项 $c \neq c'$），初始空白地址记录基态记为 $E_{00} = \lvert 0\rangle\langle 0\rvert$（其中 $E_{ab} := \lvert a\rangle\langle b\rvert$，$a, b \in \{0, 1\}$）。施加受控地址翻转置换算子 $U_{\mathrm{copy}} = E_{00} \otimes I_2 + E_{11} \otimes \sigma_x$ 后，空白嵌入态与拷贝后的四维联合记录态显式写为：

   $$
   B(\rho) \;=\; \begin{pmatrix} p E_{00} & c E_{00} \\ \bar{c} E_{00} & (1-p) E_{00} \end{pmatrix}, \qquad
   R_{\mathrm{addr}}(\rho) \;=\; U_{\mathrm{copy}} B(\rho) U_{\mathrm{copy}}^\dagger \;=\; \begin{pmatrix} p E_{00} & c E_{01} \\ \bar{c} E_{10} & (1-p) E_{11} \end{pmatrix}.
   $$

   右端分块矩阵中，副对角相干振幅 $c$ 一丝一毫也没有消失，只是从对角记录块 $E_{00}$ 被搬移到了正交错位记录块 $E_{01}$ 之上！因此全局四维联合态依然严格区分 $R_{\mathrm{addr}}(\rho) \neq R_{\mathrm{addr}}(\sigma)$；然而，一旦局部读出端忽略落入 $90^\circ$ 正交盲区的地址记录寄存器（对第二因子求偏迹 $\operatorname{Tr}_{\mathrm{env}}(E_{ab}) = \delta_{ab}$），错位块 $\operatorname{Tr}_{\mathrm{env}}(E_{01}) = \operatorname{Tr}_{\mathrm{env}}(E_{10}) = 0$ 瞬间归零，两个态的单比特局部读出便双双退化为同一个对角矩阵 $\operatorname{diag}(p, 1-p)$！

这一“解引用拷贝、局部相干掩码归零与全局伴随无损还原”的精确机制由如下内核定理锁定：

::: {.theorem #thm-ch38-copied-address-dereference-and-access-defect title="受控地址解引用拷贝的局部边缘重合与记录访问缺陷定理" lean="D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.reduced_irreversibility_is_canonical_record_access_defect"}
设 $\rho, \sigma \in M_2(\mathbb{C})$ 为任意两个单量子比特矩阵，满足主对角线布居处处相等（$\rho_{00} = \sigma_{00}$ 且 $\rho_{11} = \sigma_{11}$），但存在不同的副对角相干元（$\exists i \neq j,\; \rho_{ij} \neq \sigma_{ij}$）。在四维联合矩阵空间 $M_2(\mathbb{C}) \otimes M_2(\mathbb{C}) \cong M_4(\mathbb{C})$ 中，记受控地址拷贝置换矩阵为 $U_{\mathrm{copy}}$，空白记录联合嵌入为 $B(\tau) := \tau \otimes E_{00}$，典范受控拷贝地址联合态为 $R_{\mathrm{addr}}(\tau)$（由 [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior) 与先验受控记录态恒等），对地址记录求偏迹的算子记为 $\operatorname{Tr}_{\mathrm{env}}$。则 $U_{\mathrm{copy}} \in U(4)$ 为幺正矩阵，且以下三项同时成立：

1. **前向幺正地址打标与全局可区分性**：受控拷贝幺正演化将空白记录输入精确映射为典范地址标记联合态，且两份全局记录严格相异：

   $$
   U_{\mathrm{copy}} B(\rho) U_{\mathrm{copy}}^\dagger = R_{\mathrm{addr}}(\rho), \quad U_{\mathrm{copy}} B(\sigma) U_{\mathrm{copy}}^\dagger = R_{\mathrm{addr}}(\sigma), \quad R_{\mathrm{addr}}(\rho) \neq R_{\mathrm{addr}}(\sigma);
   $$

2. **遮蔽地址记录后的局部边缘重合与局部解码不可能性**：对地址记录求偏迹后两态局部读出完全一致，故不存在任何仅以局部约化态为输入的恢复映射 $\mathcal{R} : M_2(\mathbb{C}) \to M_4(\mathbb{C})$ 能同时还原两份联合记录：

   $$
   \operatorname{Tr}_{\mathrm{env}}\bigl(R_{\mathrm{addr}}(\rho)\bigr) = \operatorname{Tr}_{\mathrm{env}}\bigl(R_{\mathrm{addr}}(\sigma)\bigr),
   $$

   $$
   \neg\,\exists\,\mathcal{R} : M_2(\mathbb{C}) \to M_4(\mathbb{C}), \quad \mathcal{R}\bigl(\operatorname{Tr}_{\mathrm{env}}(R_{\mathrm{addr}}(\rho))\bigr) = R_{\mathrm{addr}}(\rho) \;\land\; \mathcal{R}\bigl(\operatorname{Tr}_{\mathrm{env}}(R_{\mathrm{addr}}(\sigma))\bigr) = R_{\mathrm{addr}}(\sigma);
   $$

3. **保留相干地址访问时的全局伴随无损逆演**：在保留对地址记录寄存器的全局相干访问权限时，伴随耦合算子 $U_{\mathrm{copy}}^\dagger$ 将两份地址标记联合态精确无损地还原回初始空白记录输入：

   $$
   U_{\mathrm{copy}}^\dagger R_{\mathrm{addr}}(\rho) U_{\mathrm{copy}} = B(\rho), \qquad U_{\mathrm{copy}}^\dagger R_{\mathrm{addr}}(\sigma) U_{\mathrm{copy}} = B(\sigma).
   $$
:::

::: proof
逐块验证受控翻转置换矩阵 $U_{\mathrm{copy}} \in U(4)$ 及其前向演化 $U_{\mathrm{copy}} B(\tau) U_{\mathrm{copy}}^\dagger = R_{\mathrm{addr}}(\tau)$（其中 [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior) 确认典范拷贝地址记录与显式分块记录逐项相等）。由 $\exists i \neq j,\; \rho_{ij} \neq \sigma_{ij}$ 知两份联合态在副对角地址块上严格不等，即 $R_{\mathrm{addr}}(\rho) \neq R_{\mathrm{addr}}(\sigma)$。对第二因子求偏迹 $\operatorname{Tr}_{\mathrm{env}}$ 时，正交地址分支消去副对角错位块而仅留相等的主对角元，故两边缘态相等，由此排除任何单值局部恢复映射 $\mathcal{R}$。最后由幺正性 $U_{\mathrm{copy}}^\dagger U_{\mathrm{copy}} = I$ 得伴随演化的精确无损逆演。完整证明由 Lean 内核检查。
:::

[@thm-ch38-copied-address-dereference-and-access-defect] 在这一模型诠释中一举剥除了“波包神秘坍缩”的形而上学迷雾（它是退相干的一个两比特最小实例，并不解决“为何出现单一结果”的测量问题）：**解引用 `*ptr` 从未在宇宙本体内存里销毁过半点相干信息；所谓“不可逆坍缩”，纯粹是因为局部指针只读取了当前匹配掩码的单一路径，而把其余正交地址分支留在了自身寄存器位宽之外的访问盲区里！**
