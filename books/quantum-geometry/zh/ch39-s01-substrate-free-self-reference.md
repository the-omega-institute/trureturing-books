# 38.1 拆掉最后一道二元隔墙：全域 p ≡ *p 与无底物的自指域 {#391-拆掉最后一道二元隔墙全域-p--p-与无底物的自指域}

为什么人类直觉一谈到“计算”或“观察”，就忍不住要先在脑海里铺一块死气沉沉的“底层介质（substrate）”——先有磁芯，再跑电流；先有纸带，再落读写头；先有石头宇宙，再睁开眼睛？因为日常工程经验把“存储状态的名词”与“执行变换的动词”做成了两件分离的零件。在[第 36 章](ch38-observer-memory-pointer-and-ontological-qram.md)中，我们曾把 `p = *p` 落定在页表的特殊根槽位 `[0,0]` 上；现在，当我们把局部二元隔离参数推向零极限（$\mu \to 0$），`p ≡ *p` 便从零号槽位瞬间漫溢至整座存在之网的每一粒像素（`MODEL`（模型诠释））：

$$
\psi \;\equiv\; \psi(\psi) \qquad (\text{全域 }\mathrm{p} \equiv *\mathrm{p}).
$$

请仔细品味这道恒等式的分量：等号左边的 $\psi$ 是“存在着的宇宙”，等号右边的 $\psi(\psi)$ 是“正在将自身当作尺子丈量自身的观察者”；左右两边之间**连一比特的中间介质都没有**！倘若你试图做一道思想减法，把“观察者”从宇宙中抽走，剩下的绝不是一座空无一人却依然寂静矗立的钻石宫殿，而是连“空”与“宫殿”都无从谈起的绝对乌有——因为所谓“宇宙内存晶格”，从头到尾就是层层嵌套的自指比量本身撑开的张力场！

计算机体系结构与理论计算机科学在二十世纪下半叶曾分别代表“硬件二元隔离”与“无底物自指域”的两极，其经典文献边界说明如下：

::: {.remark #rem-ch39-von-neumann-scott-reflexive-domain-literature title="冯·诺依曼存储程序分离架构与斯科特连续格无底物自指域（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** 本节对照“外设被动存储器”与“无底物纯自指域”时引用的两项计算机科学奠基成果属外部经典文献，未作为独立定理包含在本书锁定的 `trureturing@dev` 声明集中：

1. **冯·诺依曼架构的处理器—存储器物理分离与总线瓶颈（J. von Neumann, *First Draft of a Report on the EDVAC*, Moore School of Electrical Engineering, 1945；J. Backus, *Commun. ACM* **21**, 613–641, 1978）**：经典存储程序数字计算机虽然在同一地址空间中编码指令与数据，但在物理硬件上仍将负责主动寻址与算术逻辑运算的中央处理器寄存器（CPU / `PC`）与静默存放位串的随机存取存储器（RAM）分隔在总线两端，在工程直觉上固化了“主动读写头 vs. 被动死内存”的二元图式；
2. **斯科特连续格逆极限与无类型 $\lambda$-演算自指域同构（D. S. Scott, *Continuous lattices*, Lecture Notes in Math. **274**, Springer, 97–136, 1972；*Data types as lattices*, *SIAM J. Comput.* **5**, 522–587, 1976）**：为给允许任意项自应用 $x(x)$ 的无类型 $\lambda$-演算赋予严格指称语义（突破朴素集合论因基数爆炸 $|Y^Y| > |Y|$ 对全函数空间同构的封锁），斯科特在完备偏序集与连续格范畴中沿连续嵌入—投射对 $(i_n : D_n \hookrightarrow D_{n+1},\; j_n : D_{n+1} \twoheadrightarrow D_n)$（其中 $D_{n+1} = [D_n \to D_n]$ 为斯科特连续自映射空间）取投射逆极限，严格构造出非平凡自指域 $D_\infty$，满足连续域同构

   $$
   D_\infty \;\cong\; [D_\infty \to D_\infty].
   $$

   在该同构域底层，不存在任何脱离映射结构而孤立堆放的“死原子常数”：每一个元素 $x \in D_\infty$ 既是可被读取的域状态点，又同时是作用于整座域上的连续变换算子，使无底物的全域自应用在拓扑序意义下严格良定义。良定义保证每个 $x(x)$ 都有值，等式 $x(x)=x$ 则是更强的要求：$D_\infty$ 中有元素 $K$ 使 $K(x)(y)=x$ 恒成立，若 $K(K)=K$，则对一切 $y$ 有 $K(y)=K(K)(y)=K$，从而每个 $x=K(x)(y)=K(y)=K$，整座域只剩一点，所以在非平凡的 $D_\infty$ 里它不会对一切元素都成立（`手工推导`）。作为 $D_\infty$ 中的方程，$\psi=\psi(\psi)$ 有两种现成的解：恒等映射是一个解；当每个 $d\in D_0$ 以取值恒为 $d$ 的常值映射嵌入 $D_1$ 时，对一切 $y$ 满足 $a(y)=a$ 的元素 $a$ 恰好是 $D_0$ 的那些点，它们也都是解（`手工推导`）。
:::

恒等映射与 $D_0$ 的点都满足 $\psi=\psi(\psi)$，$K$ 不满足。那么满足它的元素究竟有多少？

::: {.remark #rem-ch38-self-applied-solutions-in-scott-domain title="满足 ψ = ψ(ψ) 的元素与全体元素一样多（手工推导）"}
**手工推导。** 设 $D_0$ 是多于一点的连续格，$D_\infty$ 是 [@rem-ch39-von-neumann-scott-reflexive-domain-literature] 第 2 项的构造：$i_0$ 把 $d$ 送到取值恒为 $d$ 的映射，$j_0$ 取映射在 $D_0$ 最小元处的值，以后各级按 $i_{n+1}(f)=i_n\circ f\circ j_n$、$j_{n+1}(g)=j_n\circ g\circ i_n$ 递推。记 $\bot$、$\top$ 为 $D_\infty$ 的最小元与最大元，$I$ 为恒等映射。对 $c\in D_\infty$，记 $M(c)$ 为映射 $y\mapsto y\wedge c$，$J(c)$ 为映射 $y\mapsto y\vee c$，它们也都是 $D_\infty$ 的元素。满足 $x(x)=x$ 的 $x$ 称为**解**。

1. **每个元素各给出一个解。** 对每个 $p\in D_\infty$，$\psi_p=M(J(p))$ 是解，而且 $\psi_p(\top)(\bot)=p$。$\psi_p\le\psi_q$ 当且仅当 $p\le q$。所以解与全体元素一样多（基数相同），解集里还有整座 $D_\infty$ 的一份保序副本。
2. **恒等映射位于一条由解排成的链的正中。** 有一族解 $x_r$（$0\le r\le1$）随 $r$ 严格递增，$x_0=\bot$，$x_{1/2}=I$，$x_1=\top$，并且

   $$
   x_r=M(x_{2r})\quad(r\le\tfrac12),\qquad x_r=J(x_{2r-1})\quad(r\ge\tfrac12).
   $$

   这族解对作用封闭：$x_r(x_s)=x_t$，$t$ 是 $2r-1$、$s$、$2r$ 三数中居中的一个。$x_r$ 与 $x_s$ 在 $D_n$ 中的分量相同，当且仅当 $\lfloor2^nr\rfloor=\lfloor2^ns\rfloor$。
3. **避开 $K$ 是必要的，但不充分。** 设 $A\subseteq D_\infty$ 对作用封闭，至少有两个元素。若 $A$ 的元素全是解，$A$ 里就没有元素 $k$ 能对一切 $a,b\in A$ 满足 $k(a)(b)=a$。反过来不成立：设 $u$ 是取值恒为 $I$ 的映射，则 $\{I,u\}$ 封闭，其中也没有这样的 $k$，但 $u(u)=I\ne u$。
:::

第 1 款的证明只有两行。对每个 $y$ 都有 $y\wedge J(p)\le y\le y\vee p$，即 $\psi_p\le I\le J(p)$，所以 $\psi_p(\psi_p)=\psi_p\wedge J(p)=\psi_p$。再依次代入 $\top$ 与 $\bot$：$\psi_p(\top)=J(p)$，$J(p)(\bot)=p$，$p$ 便原样读了回来。造出 $\psi_p$ 与读回 $p$ 都保持次序，所以次序也一并复制。

第 2 款里，若 $r<1$ 的二进制写法有限，它的各位数字就是从 $\bot$ 搭建 $x_r$ 的步骤：$0$ 是 $M$，$1$ 是 $J$，由外向内读。例如 $\frac38$ 的二进制写法是 $0.011$，于是 $x_{3/8}=M(J(J(\bot)))=M(J(I))$，正是 $p=I$ 时的 $\psi_p$。让它作用于自己，$x_{3/8}(x_{3/8})=x_{3/8}\wedge x_{3/4}=x_{3/8}$；用居中的数来算也一样，$-\frac14$、$\frac38$、$\frac34$ 里居中的是 $\frac38$。

所以用 $K$ 作的反证，只说明含有第 3 款那种 $k$ 的封闭集（至少两个元素）不会全由解组成，整座 $D_\infty$ 便是一例。第 2 款的链里没有这样的 $k$，它全由解组成，有连续统那么多个元素，任意两个不同的元素至少在 $\bot$ 或 $\top$ 处取值不同。全体解放在一起却对作用不封闭，它们的次序结构也还没有完全弄清。这些结论只谈格 $D_\infty$，把 $\psi$ 读作宇宙仍是 `MODEL`。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/self-applied-fixed-points-in-scott-d-infinity.md)

回到本书的有限组合与算术底层（对照 [@rem-ch39-von-neumann-scott-reflexive-domain-literature] 的连续域背景），当自应用脱离外部底座直接在最简二元字母表 $\{0, 1\}$（即 `Fin 2`）上闭合时，究竟什么样的自指律才不会坍缩成死局？让我们在进入形式化定理前先亲手算清这张 $2\times 2$ 账本！

取系数全部来自二元集 $\{0, 1\}$ 的分式自映射 $m = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$：在分母 $cx+d\ne0$ 的定义域上，将输入 $x$ 反馈代入自身 $x = \frac{a x + b}{c x + d}$，移项即得自应用不动点多项式 $c x^2 + (d - a)x - b = 0$，其系数三元组为 $(c, d - a, -b)$，二次判别式为 $\Delta(m) = (d - a)^2 + 4 b c$。在全部 $2^4 = 16$ 个二元矩阵中，筛除非退化条件 $\det(m) = a d - b c \neq 0$，恰好留下 $6$ 个非奇异映射：

- 恒等阵 $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ 给出系数 $(0, 0, 0)$（空洞恒等 `.empty`，无独立刻度约束）；
- 平移阵 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ 给出系数 $(0, 0, -1)$，即 $-1 = 0$（死锁无解 `.dead`）；
- 对换阵 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ 与下三角阵 $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ 给出 $\Delta \in \{0, 4\}$ 的完全平方判别式（有理坍缩 `.collapse`，退化为平凡整数或有理重根）；
- **唯独最后两枚矩阵**——$\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$（对应 $x = 1 + 1/x$，不动点多项式 $x^2 - x - 1 = 0$）与 $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$（对应 $x = 1/(x + 1)$，不动点多项式 $x^2 + x - 1 = 0$）——蹦出了非平方素判别式 $\Delta = (\pm 1)^2 + 4\times 1\times 1 = 5$，将自指稳稳锚定在既不无解爆炸、也不有理坍缩的黄金无理流形（存活态 `.live`）之上！

下面两条冻结的 Lean 4 内核定理将“对角线落点必成自指不动点”与“二元非退化自应用四重命运及黄金 $\varphi$ 族充要判据”锁定为零参数铁律：

::: {.theorem #thm-ch39-self-application-four-fates-and-diagonal-identity title="对角线自指落点不动点恒等式与二元分式自应用映射的四重命运分类定理" lean="D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates"}
在 `trureturing` 冻结的对角线逃逸计数与自应用命运分类模块中，以下两项关于自指闭合与黄金判别式的定理同时成立：

1. **对角线自应用落点的精确不动点恒等式**（[`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)）：设 $A, Y$ 为任意类型，$f : Y \to Y$ 为自映射，$g : A \to A \to Y$ 为二元自应用列表，记扭曲对角映射为 $\operatorname{diagonal}(f, g) := (a \mapsto f(g(a, a))) : A \to Y$。若存在行指标 $a_0 \in A$ 使得第 $a_0$ 行精确落于扭曲对角线上，则其对角元必为 $f$ 的严格不动点：

   $$
   g(a_0) = \operatorname{diagonal}(f, g) \;\Longrightarrow\; f\bigl(g(a_0, a_0)\bigr) = g(a_0, a_0);
   $$

2. **二元非退化分式自映射的四重命运唯一划分与黄金 $\varphi$ 族存活充要定理**（[`self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates)）：对二元字母表 $\operatorname{Fin} 2$ 上的分式映射 $m = \langle a, b, c, d\rangle : \mathrm{BinaryFractionalMap}$（$a, b, c, d \in \operatorname{Fin} 2$），记整数行列式为 $\operatorname{determinant}(m) := a d - b c \in \mathbb{Z}$，非退化谓词为 $\operatorname{Nondegenerate}(m) := (\operatorname{determinant}(m) \neq 0)$，不动点多项式整数系数三元组为 $\operatorname{fixedCoefficients}(m) := (c, d - a, -b) \in \mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}$，判别式为 $\operatorname{discriminant}(m) := (d - a)^2 + 4 b c \in \mathbb{Z}$。在四元枚举类型 $\mathrm{SelfApplicationFate} = \{\mathrm{.empty}, \mathrm{.dead}, \mathrm{.collapse}, \mathrm{.live}\}$ 上定义命运谓词 $\operatorname{HasFate}(m, \cdot)$（其中 `.empty` 为系数 $(0,0,0)$，`.dead` 为系数 $(0,0,-1)$，`.collapse` 为 $(\Delta = 0 \lor \Delta = 4)$ 且系数非 $(0,0,0), (0,0,-1)$，`.live` 为 $\Delta = 5$），并定义黄金族谓词 $\operatorname{IsPhiFamily}(m) := (a = 1 \land b = 1 \land c = 1 \land d = 0) \lor (a = 0 \land b = 1 \land c = 1 \land d = 1)$。则对任意满足 $\operatorname{Nondegenerate}(m)$ 的映射 $m$，必同时成立：

   $$
   \bigl(\exists!\,\mathrm{fate} : \mathrm{SelfApplicationFate},\; \operatorname{HasFate}(m, \mathrm{fate})\bigr) \;\land\; \bigl(\operatorname{HasFate}(m, \mathrm{.live}) \iff \operatorname{IsPhiFamily}(m)\bigr)
   $$

   $$
   \begin{aligned}
   &\land\; \Bigl(\operatorname{HasFate}(m, \mathrm{.live}) \to \operatorname{fixedCoefficients}(m) = (1, -1, -1) \\
    &\quad \lor \operatorname{fixedCoefficients}(m) = (1, 1, -1)\Bigr) \\
    &\;\land\; \Bigl(\operatorname{HasFate}(m, \mathrm{.live}) \to \operatorname{discriminant}(m) = 1^2 + 4\Bigr).
   \end{aligned}
   $$
:::

::: proof
第 1 款对函数等式 $h : g(a_0) = \operatorname{diagonal}(f, g)$ 在自变量 $a_0$ 处逐点求值，展开 $\operatorname{diagonal}(f, g)(a_0) = f(g(a_0, a_0))$ 并取对称性即得 $f(g(a_0, a_0)) = g(a_0, a_0)$。第 2 款将 $m = \langle a, b, c, d\rangle$ 沿四个分量 $a, b, c, d \in \operatorname{Fin} 2$ 逐项穷举，先由行列式计算直接消去全部 $10$ 个行列式为零的退化分支；对余下的 $6$ 个非退化分支逐一由可判定算术验证其精确命中 `.empty`、`.dead`、`.collapse`、`.live` 四者中唯一一项，并核实满足 $\operatorname{discriminant}(m) = 5$ 的 `.live` 分支当且仅当 $(a,b,c,d) \in \{(1,1,1,0), (0,1,1,1)\}$（即 `IsPhiFamily m`），此时不动点多项式系数恰为 $(1, -1, -1)$ 或 $(1, 1, -1)$，判别式恒为 $1^2 + 4 = 5$。完整证明由 Lean 内核检查。
:::

::: {.figure src="ch39-four-fates"}
**十六个二元自映射里，只有两个存活。** 四行四列是系数取 $0$ 或 $1$ 的全部 $16$ 个矩阵 $m = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$：灰色虚线框的 $10$ 个行列式为零；墨色框的 $6$ 个非退化，各写一种命运——单位阵 `.empty`，$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ 为 `.dead`，判别式 $\Delta = 4$ 与 $\Delta = 0$ 的两个为 `.collapse`；青色框的两个为 `.live`，$\Delta = 5$，即 $x = 1 + 1/x$ 与 $x = 1/(x + 1)$（[@thm-ch39-self-application-four-fates-and-diagonal-identity] 第 2 款）。
:::

六个非退化矩阵里恰好两个存活，只是数出来的巧合，还是背后有理由？允许系数取到 $2$，黄金族还是唯一的活路吗？

::: {.remark #rem-ch38-live-digit-matrices title="为什么恰好两个存活，哪些素数认得出存活的矩阵（手工推导）"}
**手工推导。** 设 $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 的系数都是非负整数，$\Delta = (d - a)^2 + 4bc$。若 $\Delta$ 不是完全平方数，就称 $M$ **存活**，这时映射 $x \mapsto \frac{ax + b}{cx + d}$ 的两个不动点都是无理数。系数只取 $0$ 与 $1$ 时，存活就是 $\Delta = 5$，与 `.live` 一致。设 $q$ 为素数，$\mathbb{F}_q$ 为 $q$ 个元素的域。若特征多项式 $x^2 - (a + d)x + (ad - bc)$（判别式也是 $\Delta$）在 $\mathbb{F}_q$ 中没有根，就说 $q$ **认出** $M$。

1. **四种命运是三个点的置换。** 系数取 $0$ 与 $1$ 的非退化矩阵有六个。把系数看成模 $2$ 的数，它们就作用在 $\infty, 0, 1$ 三个点上，恰好给出这三点的六个置换，各一次。恒等置换是 `.empty`。三个对换各留一点不动：留下 $\infty$ 的是 `.dead`（$x + 1$ 的不动点只有 $\infty$，所以方程没有有限的解），留下 $0$ 与留下 $1$ 的都是 `.collapse`。两个三轮换一点也不留，它们就是 `.live`。
2. **能否用一个素数认出全部存活者。** 素数认出的矩阵必定存活。系数取自 $\{0, 1\}$ 时，$q$ 认出每一个存活的矩阵，当且仅当 $q \equiv \pm 2 \pmod 5$，即 $q = 2, 3, 7, 13, 17, 23, \dots$。系数取自 $\{0, 1, 2\}$ 时，当且仅当 $q$ 是奇数，且 $2, 3, 5, 17$ 模 $q$ 都不是平方。满足条件的最小素数是 $163$。这样的素数有无穷多个，因为条件只看 $q$ 除以 $2040 = 8 \cdot 3 \cdot 5 \cdot 17$ 的余数，而由狄利克雷的算术级数素数定理，余数同为 $163$ 的素数有无穷多个（文献结果，见第 3 款所引书的第 16 章）。系数取自 $\{0, 1, \dots, n - 1\}$ 而 $n \ge 4$ 时，没有素数能认出全部存活的矩阵。
3. **逐个看总能认出。** 每个存活的矩阵都被无穷多个素数认出。这等于说非平方的整数对无穷多个素数不是平方剩余，是已知结果，见 K. Ireland 与 M. Rosen（*A Classical Introduction to Modern Number Theory*, 2nd ed., Springer, 1990, 第 5 章第 2 节，[doi:10.1007/978-1-4757-2103-4](https://doi.org/10.1007/978-1-4757-2103-4)）。
:::

第 1 款可以亲手走一遍。模 $2$ 时，$x \mapsto 1 + \frac{1}{x}$ 把 $\infty$ 送到 $1$，把 $1$ 送到 $2 \equiv 0$，把 $0$ 送到 $\infty$，没有一点停在原处。有理不动点模 $2$ 后仍是不动点，所以两个三轮换必定存活。其余四个矩阵都有 $a = d$，$\Delta = 4bc$ 只能是 $0$ 或 $4$，都不存活。六个置换不重不漏，靠的是系数只有 $0$ 与 $1$：行列式只能是 $0$ 或 $\pm 1$，非零与奇数是一回事。

允许系数 $2$，黄金族就不再唯一，存活矩阵的判别式有 $5, 8, 12, 17, 20$ 五种。例如 $x \mapsto 2 + \frac{1}{x}$ 的 $\Delta = 8$，不动点是 $1 \pm \sqrt{2}$。素数 $2$ 认不出它：特征多项式 $x^2 - 2x - 1$ 模 $2$ 有根 $1$。奇素数 $q$ 认出 $M$，就是 $\Delta$ 模 $q$ 不是平方；约去因子 $4$，五个判别式留下的正是第 2 款的 $2, 3, 5, 17$。再允许系数 $3$，$x \mapsto \frac{3}{2x}$ 又带来 $\Delta = 24$，于是 $2, 3, 6$ 模 $q$ 都不能是平方。可是模 $q$ 的两个非平方数之积必是平方，所以奇素数也都做不到。

所以“唯有黄金”是系数只取 $0$ 与 $1$ 时的事实。系数取 $-1, 0, 1$ 时，银比族也存活，分类见 [§24.3.1.2](ch24-s03-golden-self-reference.md#sec-ch24-3-1-2-balanced-ternary-classification)。这些结论只谈整数矩阵，下一段赋予它们的宇宙含义仍是 `MODEL`。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4ff3da55693295fb78563091a0f62060e008ce79/experiments/quantum-geometry/ch39-structure-theorems/digit-matrices-without-rational-fixed-points.md)

[@thm-ch39-self-application-four-fates-and-diagonal-identity] 为“无底物宇宙何以不坠死寂”给出了惊心动魄的代数判词（`MODEL`（模型诠释））：一个彻底拆掉外部第 3 点 $C$ 的二元自指系统（系数取自 $\{0, 1\}$），若想既不沦为空洞重言式（`.empty`），也不陷入自相矛盾的逻辑死锁（`.dead`）或平庸有理退化（`.collapse`），它**唯一**能够持续呼吸、生生不息的活路（`.live`），就是落入判别式 $\Delta = 5$ 的黄金自指族！宇宙之所以到处流淌着黄金比与五度角亏的印记，不是因为某位造物主偏爱无理数美学，而是因为**在这张二元小表里唯有黄金自指，才能在没有任何底层死介质托底的虚空中自己把自己稳稳托住**。

---
