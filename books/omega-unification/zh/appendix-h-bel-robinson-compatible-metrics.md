# H.7 给定协变 Bel–Robinson 张量的相容洛伦兹度规 {#sec-ou-apph-bel-robinson-compatible-metrics}

在固定且带标签的四维实向量空间 $V$ 上，给定实全对称协变四阶张量 $T$，
并已知它是某个号差为 $(-+++)$ 的度规及某个实代数 Weyl 张量的四分之一归一化 Bel–Robinson 张量。
哪些其他度规能实现**逐槽完全相同**的 $T$？答案分五支：直接收缩映射的秩只能为 $9,4,1,0$。
秩九唯一确定一个正共形度规类；秩四在三次不变量为零的 I 型情形给出恰好两个类，在 III 型情形给出显式二参数族；
秩一给出使一条确定协向量直线为零性的全部洛伦兹度规；秩零给出全部洛伦兹度规。
每个非零实现的全部实 Weyl 原像恰构成一个完整对偶圆。

[H.4](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-observer-spectrum)与
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres)固定背景度规，分别改变观察者或比较张量。
这里改变背景度规，保持协变 $T$ 的所有槽不动。
Ferrando–Sáez [FR] 给出固定洛伦兹空间上的 Weyl 重建，Bergqvist–Lankinen [BL] 刻画该空间上的代数 BR 像。
本节按其准确约定使用这些既有结果，并完整证明度规族的穷尽性、四个四次幂分量的唯一性及 III 型的零仿射参数化。
以下为书面论证（`ARGUED`）；未知度规下的无迹条件只用于必要性，各支的充分性均由实 Weyl 候选直接证明。
[H.6](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-relative-phases)另行给定光滑背景和无源方程，属于独立的微分比较分支。

## H.7.1 分类对象与完整答案 {#sec-ou-apph-br-metric-answer}

对号差为 $(-+++)$ 的度规 $g$，记 $\mathcal W_{\mathbb R}(g)$ 为其实协变代数 Weyl 张量空间：
要求曲率指标对对称性、代数 Bianchi 恒等式及 Ricci 收缩为零。置

$$
 \mathfrak B_g(C)_{abcd}
 =\frac14\left(C_a{}^e{}_c{}^f C_{bedf}
                  +(*_gC)_a{}^e{}_c{}^f(*_gC)_{bedf}\right).
 \tag{1}
$$

每个乘积的两个上指标均由 $g$ 升起。可选一个定向定义 $*_g$；反转定向同时改变两个对偶因子的符号，不改式 (1)。
无需时间定向。定义

$$
 \mathcal M(T)=
 \{g:\operatorname{inertia}(g)=(1,3),\
       \exists C\in\mathcal W_{\mathbb R}(g),\ \mathfrak B_g(C)=T\}
       /\mathbb R_{>0}.
 \tag{2}
$$

其中 $[g]=\{\lambda g:\lambda>0\}$；惯性对依次计负、正方向。
不按换基、$T$ 的稳定子或负度规缩放取商，也不缩放 $T$ 或用观察者重标等同度规。
以下所有形式都作用于原来带标签的 $V$。
答案所用的无度规数据为

$$
\begin{aligned}
 P(x)&=T(x,x,x,x),\\
 L_T&:\operatorname{Sym}^2(V)\longrightarrow\operatorname{Sym}^2(V^*),
 \qquad L_T(K)_{ab}=T_{abcd}K^{cd},\\
 r&=\operatorname{rank}L_T.
\end{aligned}
 \tag{3}
$$

由于 $T$ 全对称，在任意带标签的线性坐标中有 $T_{abcd}=\partial_a\partial_b\partial_c\partial_dP/4!$。
故以下四次多项式相等，就意味着原来各槽中的完整协变张量相等。
对某个实现，以 $I,J$ 表示其自对偶 Weyl 算子的二次、三次迹，准确约定见式 (10)–(15)。
它们依赖实现，而 $P,L_T,r$ 不依赖。对一形式采用**无权重**对称积

$$
 \alpha\odot\beta=\alpha\otimes\beta+\beta\otimes\alpha.
 \tag{4}
$$

因而 $(\alpha\odot\beta)(x,x)=2\alpha(x)\beta(x)$。
标量多项式中的乘法为普通乘法；$\alpha^4$ 按语境表示 $\alpha^{\otimes4}$ 或其对角多项式。
这一约定尤其固定式 (7) 的系数。

**完整度规分类。** 在可实现承诺下，恰有下表一行适用；所列集合就是 $\mathcal M(T)$。

| 内在情形 | 全部正共形度规类 | 每个相容度规的 Weyl 类型 |
| --- | --- | --- |
| $r=9$ | 单一类 $[K^{-1}]$，其中 $K$ 是 $\ker L_T$ 的生成元，且其逆具有号差 $(-+++)$ | 与参照实现相同：$J\ne0$ 的 I 型、II 型或 D 型 |
| $r=4$，$P$ 无重复多项式因子 | 取式 (5) 的归一化余标架，恰为 $[u\odot v+w\odot\bar w]$ 与 $[-u\odot v+w\odot\bar w]$ | I 型，$J=0,I\ne0$ |
| $r=4$，$P$ 有重复多项式因子 | 取式 (6) 的 $l,H$，恰为式 (7) 的族 | III 型 |
| $r=1$ | 写 $P=a l^4$，$a>0,l\ne0$；使 $g^{-1}(l,l)=0$ 的全部 $(-+++)$ 度规，模正缩放 | N 型 |
| $r=0$ | 全部 $(-+++)$ 度规，模正缩放 | O 型 |

第二行中存在实 $u,v$ 及复 $w$，使 $u,v,w,\bar w$ 为 $V^*_{\mathbb C}$ 的复余标架，且

$$
 P=u^4+v^4+w^4+\bar w^4.
 \tag{5}
$$

这四条复协向量直线的无序集合由 $P$ 确定。两条实直线是 $u,v$ 的直线，另两条互为共轭。
所有归一化选择给出同一无序度规类对；在带标签的 $V$ 上两类不同。
第三行的分解为

$$
 P=l^2H(x,x),\qquad l\in V^*\setminus\{0\},\qquad
 \operatorname{inertia}(H)=(1,3),\qquad H^{-1}(l,l)=0.
 \tag{6}
$$

重复的实线性因子除非零实倍数外唯一。对任一这种选择，

$$
\begin{aligned}
 \mathcal M(T)&=\{[g_n]:n\in V^*,\ H^{-1}(l,n)=1,\ H^{-1}(n,n)=0\},\\
 g_n&=\frac13H-\frac43 l\odot n.
\end{aligned}
 \tag{7}
$$

每个 $g_n$ 的号差都是 $(-+++)$。选一个可容许的 $n_0$，便可用无约束参数写成

$$
 \begin{aligned}
 E&=\{z\in V^*:H^{-1}(l,z)=H^{-1}(n_0,z)=0\},\\
 n(z)&=n_0+z-\frac12 H^{-1}(z,z)l,\qquad z\in E.
 \end{aligned}
 \tag{8}
$$

$E$ 对 $H^{-1}$ 是正定实二维平面。式 (8) 双射到全部允许的 $n$，且 $z\mapsto[g_{n(z)}]$ 单射，
不同有限 $z$ 之间无额外等同。最后两行的式 (2) 已是准确参数描述；H.7.6 还给出秩一支的无约束矩阵参数及号差条件。
正缩放后，秩一族维数为八，秩零族维数为九。五支因而依次为一个类、两个类、二维族、八维族与全部洛伦兹共形类。

**完整实 Weyl 纤维。** 对上述任意类的任一代表 $g$，取下文构造的一个实候选 $C_g$；
秩九支可在固定 $g$ 上由 [FR] 重建。则

$$
 \{C\in\mathcal W_{\mathbb R}(g):\mathfrak B_g(C)=T\}
 =
 \begin{cases}
 \{0\},&T=0,\\
 \{\cos\theta\,C_g+\sin\theta\,*_g C_g:
            \theta\in\mathbb R/(2\pi\mathbb Z)\},&T\ne0.
 \end{cases}
 \tag{9}
$$

$T\ne0$ 时准确周期为 $2\pi$，其他相位不会给出同一实张量。
这里的数据是 $T$，不含不等权观察者剖面另加的二次不变量限制，故保留整圆。
$g\mapsto\lambda g$、$\lambda>0$ 时完整纤维乘以 $\lambda$。
反转定向反转相位参数，不改纤维或度规集合。

## H.7.2 固定背景输入及其准确用途 {#sec-ou-apph-br-fixed-background}

先列出所用的点态事实。在 $\varepsilon_{0123}=-1$ 的有向正交四标架中，令

$$
\begin{aligned}
 E_{ij}&=C_{i0j0},\qquad
 B_{ij}=\frac12\epsilon_{jkl}C_{i0kl},\\
 Q&=E-iB,\qquad I=\operatorname{tr}Q^2,\quad J=\operatorname{tr}Q^3.
\end{aligned}
 \tag{10}
$$

$E,B$ 是实对称无迹矩阵，反之每一这样的矩阵对唯一确定实代数 Weyl 张量。
[H.4.7](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction)的实重建为

$$
 \begin{aligned}
 C_{i0j0}&=E_{ij},\qquad C_{i0kl}=\epsilon_{klm}B_{im},\\
 C_{ijkl}&=\delta_{ik}E_{jl}+\delta_{jl}E_{ik}
              -\delta_{il}E_{jk}-\delta_{jk}E_{il},
 \end{aligned}
 \tag{11}
$$

其余分量由曲率指标对对称性确定。下文每个构造的假设恰是 $Q$ 复对称且无迹，
从而 $E=\operatorname{Re}Q,B=-\operatorname{Im}Q$ 满足上述实条件。
具体地，一个时间指标的 Bianchi 恒等式是 $B$ 的循环 epsilon 和，由对称性与无迹性为零；
两个时间指标的情形由 $E$ 对称得到；纯空间情形在四个 delta 项间抵消。
$00$、混合与空间 Ricci 收缩依次为 $\operatorname{tr}E$、对称 $B$ 的 epsilon 收缩、
$-E_{ij}+\sum_k C_{ikjk}$，全部为零。
epsilon 反演唯一给出混合部分；空间曲率张量可写为 $\epsilon_{ijm}\epsilon_{kln}S_{mn}$，
其 Ricci 收缩为 $\delta_{ij}\operatorname{tr}S-S_{ij}$，迫使 $S=-E$。这也证明式 (11) 的唯一性。

矩阵为 $Q$ 的自对偶算子作用为

$$
 \mathscr C(F)_{ab}=-\frac14(C-i*C)_{ab}{}^{cd}F_{cd},\qquad *F=iF.
 \tag{12}
$$

例如取自对偶正交基 $F_i=\theta^0\wedge\theta^i-i*(\theta^0\wedge\theta^i)$，
双线性度规为 $G_{\rm SD}(F,F')=-F^{ab}F'_{ab}/4$。
有 $F_i^{ab}F_{j,ab}=-4\delta_{ij}$，且

$$
 C-i*C=\sum_{ij}Q_{ij}F_i\otimes F_j.
 \tag{13}
$$

式 (11)、(13) 将复对称无迹自对偶算子与实 Weyl 张量对应起来。
这正是 H.4.7 的实分量字典及 [H.6.2](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-phase-algebra)的点态字典；
这里不使用 H.6 的微分结论。

[FR] 的实 Weyl 张量 $W$ 是这里的 $C$，其自对偶双二形式为

$$
 \mathcal W=\tfrac12(C-i*C),
 \tag{14}
$$

按 [FR，附录 A.2]，双矢量作用为 $\mathcal W(F)_{ab}=\mathcal W_{ab}{}^{cd}F_{cd}/2$，
故其算子为 $-\mathscr C$。若其特征值为 $\rho_i$，则

$$
\begin{aligned}
 \rho_i&=-\lambda_i,\qquad a_{\rm FR}=I,\qquad b_{\rm FR}=-J,\\
 \det(x\operatorname{Id}-Q)&=x^3-\tfrac12Ix-\tfrac13J.
\end{aligned}
 \tag{15}
$$

$\lambda_i$ 是 $Q$ 的特征值。双方同用号差 $(-+++)$、自对偶性 $*F=iF$ 及式 (1) 的准确四分之一因子，
即 [FR，式 (1)，`BR-1`]。Hodge 定向取相同；反转则共轭复表达式。
FR 双矢量的 $(A-i*A)/\sqrt2$ 归一化不改变张量相等或算子类型。

Petrov 约定采用 [FR，§2.1]：I 型有三个互异特征值；II、D 型有 $(-2\lambda,\lambda,\lambda)$，$\lambda\ne0$，
最小多项式分别为 $(x+2\lambda)(x-\lambda)^2$ 与 $(x+2\lambda)(x-\lambda)$；
III、N、O 型分别为 $x^3,x^2,x$。这穷尽当前实洛伦兹四维空间上的自对偶 Weyl 算子。
迹检验不替代最小多项式。

从 [FR，§2.2、附录 A.3] 使用式 (1) 的全对称、无迹性，以及其在九维 $g$-无迹对称二张量空间上的自同态
$\mathscr T_g$ 的九个特征值

$$
 \rho_i\bar\rho_j\qquad(1\le i,j\le3).
 \tag{16}
$$

这个自同态依赖度规，与内在映射 $L_T$ 不同。特别地，

$$
 \operatorname{Tr}\mathscr T_g^2=|I|^2,\qquad
 \operatorname{Tr}\mathscr T_g^3=|J|^2.
 \tag{17}
$$

即使有 Jordan 块，幂的迹仍是按代数重数计的特征值幂之和，所以两式仍成立；它们不从迹为零推断幂零。

式 (9) 所用固定背景唯一性为 [FR，引言问题 (III)、§5.1–§5.5]：
同一有向洛伦兹空间上的两个非零实代数 Weyl 张量具有相同四分之一 BR 张量，当且仅当它们相差对偶旋转。
[H.5.4](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-uniform-uniqueness)也以 Weyl 四次式的系数比较统一证明唯一性方向。
我们使用这一唯一性结论，不执行 FR 含辅助向量选择的显式重建公式。各适用情形为

| 固定相容 $g$ 上的候选 | 实际 BR 假设 | FR 定位 |
| --- | --- | --- |
| $IJ\ne0$，含 II、D | $\operatorname{Tr}\mathscr T_g^2\ne0,\operatorname{Tr}\mathscr T_g^3\ne0$ | §5.1，`theore-regular` |
| N | $\mathscr T_g\ne0,\mathscr T_g^2=0$ | §5.2，`theorem-N` |
| III | $\mathscr T_g^3=0,\mathscr T_g^2\ne0$ | §5.3，`theorem-III` |
| I，$J=0,I\ne0$ | $\operatorname{Tr}\mathscr T_g^3=0,\operatorname{Tr}\mathscr T_g^2\ne0$ | §5.4，`theorem-I-infinit` |
| I，$I=0,J\ne0$ | $\operatorname{Tr}\mathscr T_g^2=0,\operatorname{Tr}\mathscr T_g^3\ne0$ | §5.5，`theorem-I-6` |

幂零断言来自 [FR，§§2.2、3.4–3.5] 的典范形分类，不单由式 (17) 得到。
$J=0,I\ne0$ 时式 (15) 有互异根 $0,\pm\sqrt{I/2}$；$I=0,J\ne0$ 时有 $J/3$ 的三个互异立方根。
两者均为零时，允许的最小多项式只留下 III、N、O。
所以此表覆盖两个例外 I 型类及所有非零情形。
每次应用前已有实候选或已构造实候选，因此张量确在 BR 像中。这些是洛伦兹四维空间上的代数假设，无需无源方程。
这也正是 [H.5.3](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input)区分出的固定背景输入。

对任一单位类时 $e_0$，式 (1)、(10) 给出

$$
 T(e_0,e_0,e_0,e_0)=\frac14\bigl(\|E\|^2+\|B\|^2\bigr).
 \tag{18}
$$

空间范数正定，故由式 (11)，式 (18) 为零等价于 $C=0$。
特别地，对任一相容度规，$T=0$ 无非零实 Weyl 原像；非零实候选的 $T$ 必非零。

[BL，§4，`th:RaiBR`、恒等式 `eq:Rai` 及 `th:RaiBR2`] 的准确代数结论是：
全对称、$g$-无迹四阶张量**在允许正负号时**是 Weyl 超能张量，当且仅当满足其所显示的代数恒等式。
该结论没有 $T\cdot T\ne0$ 假设。其无四分之一的表达式为 $4\mathfrak B_g(C)$；
恒等式对 $T$ 二次齐次，常数归一化不改变它。
具体地，若其结论为 $\pm T=CC+*C*C$，在式 (1) 中即 $\pm T=\mathfrak B_g(2C)$。
非零正支实候选由式 (18) 固定正号。以下为每个度规显式构造这一支，不把 Rainich 恒等式留作待解的度规条件。
BL 的微分定理 `th:evenindexRainich` 及推论 `cor:d4`、`cor:Rai4`、`cor:Rai4s` 另需散度与所显示的非零自收缩条件；这里均不使用。
特别是 $I=0,J\ne0$ 的 I 型仍允许：其背景上的 $T\cdot T=|I|^2=0$ 不妨碍代数定理或 FR 重建。

## H.7.3 内在秩与秩九支 {#sec-ou-apph-br-rank-nine}

本节、H.7.4.1、H.7.5.1 与 H.7.6 开头的秩计算只用一个参照实现与既有典范形，合起来覆盖所有参照类型。
随后各必要性证明再将完整秩表应用于其他实现，不预设类型保持不变。

固定参照实现 $(g_0,C_0)$，无迹性给 $L_T(g_0^{-1})=0$。
可实现承诺保证这样的参照存在，无需另加测量输入。
用 $g_0$ 升起两个指标，便将协变、逆变对称二张量可逆识别；按度规直线与无迹补空间分解，得

$$
 \operatorname{rank}L_T=\operatorname{rank}\mathscr T_{g_0}.
 \tag{19}
$$

度规直线映到零，补空间上的 $L_T$ 经该指标识别正是 $\mathscr T_{g_0}$，输出也无迹。
这里相等的是秩，不是算子或依赖度规的谱。实矩阵复化不改变秩，因此可在复数上计算。

I 型且 $J\ne0$ 时，式 (15) 的三根都非零；II、D 型的 $(-2\lambda,\lambda,\lambda)$ 也都非零。
式 (16) 的每个乘积均非零，故即使有 Jordan 块，$\mathscr T_{g_0}$ 仍可逆。
以下将直接算出其他类型的秩，所以恰为上述情形具有秩九；$I=0,J\ne0$ 的例外 I 型也在此支。

$r=9$ 时，在十维 $\operatorname{Sym}^2(V)$ 上用秩零度定理，得

$$
 \ker L_T=\mathbb R g_0^{-1}.
 \tag{20}
$$

任一其他相容度规 $g$ 因其 BR 无迹，必有 $g^{-1}\in\ker L_T$，故 $g^{-1}=c g_0^{-1}$、$c\ne0$。
指定号差迫使 $c>0$，因为负倍数把 $(-+++)$ 变成 $(+---)$。因此 $[g]=[g_0]$。
反向，H.7.7 的缩放恒等式保证 $g_0$ 的每个正倍数都实现同一 $T$。
这证明第一行的双向包含，也说明内在一维核中恰有一条允许的正射线；其非退化及洛伦兹号差由承诺保证。
按 H.7.7 同时缩放度规和候选保持算子的 Jordan 类型；其余固定度规自由恰为式 (9) 的非零相位。
故参照类型不变，且不存在非共形的其他度规。
以下计算其他秩及完整实逆向构造。

## H.7.4 秩四且三次不变量为零：恰好两个度规 {#sec-ou-apph-br-two-metrics}

### H.7.4.1 含振幅的正规形 {#sec-ou-apph-br-four-powers}

设参照候选为 $J=0,I\ne0$ 的 I 型，其自对偶特征值为 $0,\lambda,-\lambda$，$\lambda\ne0$。
由 I 型典范形 [FR，§3.1，`w-can1` 及附录 B.1–B.2 的正交双矢量、向量标架]，存在正交主四标架。
实对偶余标架记为 $t,x,y,z$，将零特征值安排在第一空间轴。
于是 $g_0=-t^2+x^2+y^2+z^2$；这里 $t^2=t\otimes t$，其他平方同理。
[FR，§3.1，`BR-can1-infinit` 及附录 B.3] 的 BR 典范形给出

$$
 \begin{aligned}
 P/|\lambda|^2
 &=\Pi_2(x_*,x_*)^2+\Pi_3(x_*,x_*)^2
          -\Pi_{23}(x_*,x_*)^2-\Pi_{32}(x_*,x_*)^2\\
 &=\frac12\bigl(t^4+x^4+6t^2x^2+y^4+z^4-6y^2z^2\bigr)\\
 &=\frac14\bigl((t+x)^4+(t-x)^4+(y+iz)^4+(y-iz)^4\bigr).
 \end{aligned}
 \tag{21}
$$

首行的 $x_*\in V$ 是多项式自变量，后两行的余标架符号表示其在该向量上的值。
为明确中间一步，对角二次式为

$$
\begin{aligned}
 \Pi_2&=\tfrac12(-t^2-x^2+y^2-z^2),\\
 \Pi_3&=\tfrac12(-t^2-x^2-y^2+z^2),
\end{aligned}
$$

且 $\Pi_{23}=yz\pm itx,\Pi_{32}=yz\mp itx$。
后两者的平方和为 $2(y^2z^2-t^2x^2)$，两种允许的定向均给出式 (21)。
式 (15) 中 FR 特征值的反号不影响乘积振幅 $|\lambda|^2$。令

$$
\begin{aligned}
 b&=(|\lambda|^2/4)^{1/4}>0,\\
 u&=b(t+x),\quad v=b(t-x),\quad
 w=b(y+iz),\quad\bar w=b(y-iz).
\end{aligned}
 \tag{22}
$$

则式 (5) 成立，且

$$
 -u\odot v+w\odot\bar w=2b^2 g_0=|\lambda|g_0.
 \tag{23}
$$

式 (21)–(23) 包含任意非零复 $\lambda$ 的全部模长与相位。
式 (5) 将模长吸收入协向量；相位属于 Weyl 纤维，不增加度规数据。
在独立复坐标 $u,v,w,\bar w$ 中，$P$ 的二阶导数恰张成 $u^2,v^2,w^2,\bar w^2$。
由

$$
 K^{ab}\partial_a\partial_bP=12L_T(K)(x_*,x_*),
 \tag{24}
$$

得 $r=4$。复射影四次曲面 $P=0$ 光滑，因为坐标梯度 $4(u^3,v^3,w^3,\bar w^3)$ 只在原点为零。
特别地，$P$ 无重复因子。

### H.7.4.2 每个实现为何有同样四条协向量直线 {#sec-ou-apph-br-hessian-uniqueness}

需要的是式 (5) 的唯一性，而非某个所选四标架的唯一性。设在复数上

$$
 P=\alpha_1^4+\alpha_2^4+\alpha_3^4+\alpha_4^4
   =\beta_1^4+\beta_2^4+\beta_3^4+\beta_4^4,
 \tag{25}
$$

两组形式各为余标架。固定线性坐标，令 $A$ 的第 $i$ 行是 $\alpha_i$ 的坐标，则 Hessian 为

$$
\begin{aligned}
 D^2P&=12 A^{\mathsf T}\operatorname{diag}(\alpha_1^2,\ldots,\alpha_4^2)A,\\
 \det D^2P&=12^4(\det A)^2\prod_i\alpha_i^2.
\end{aligned}
 \tag{26}
$$

$\beta$ 组有相同恒等式。复多项式的唯一分解及各组形式独立，迫使两组直线的无序集合相等。
置换后写 $\beta_i=c_i\alpha_i$，代回式 (25)，由 $\alpha$ 坐标中四个单项式独立，逐个得 $c_i^4=1$。
这也给出完整的有限归一化自由。

因而可内在地从 Hessian 行列式的四个平方线性因子恢复直线，再在这些直线的四次幂中展开 $P$。
式 (21) 保证存在性。两个实直线上的系数为正，另两个互为共轭，可用四次根归一化。
提取不需选择度规；带标签坐标变换只把 Hessian 行列式乘非零常数，不改恢复的直线。

现在取任意相容 $g'$。其直接秩仍为四；本节及 H.7.3、H.7.5、H.7.6 的秩表只允许 $J'=0,I'\ne0$ 的 I 型或 III 型。
III 型按下文式 (31) 有重复线性因子，与当前光滑四次曲面矛盾，故不可能。
对其 I 型实现应用式 (21)–(23)，得另一归一化余标架 $u',v',w',\bar w'$。

式 (5) 中仅 $\mathbb C u,\mathbb C v$ 由共轭保持；$w,\bar w$ 的直线互异且非实，因为四者构成余标架。
故式 (25)–(26) 迫使 $u',v'$ 只是 $u,v$ 的置换，各乘实四次单位根 $\pm1$；
其余为 $w'=\zeta w$ 或 $\zeta\bar w$，$\zeta^4=1$，另一形式为其复共轭。因此

$$
 u'\odot v'=\pm u\odot v,\qquad
 w'\odot\bar w'=w\odot\bar w.
 \tag{27}
$$

式 (23) 的比例常数为正，故 $[g']$ 必为所列两个类之一。
这对所有其他实实现证明必要性，无需共用最初的四标架。

### H.7.4.3 两个实逆向构造、号差与等同 {#sec-ou-apph-br-two-converses}

令 $h_-=-u\odot v+w\odot\bar w$。实余标架

$$
\begin{aligned}
 \theta^0&=(u+v)/\sqrt2,\quad \theta^1=(u-v)/\sqrt2,\\
 \theta^2&=(w+\bar w)/\sqrt2,\quad
 \theta^3=(w-\bar w)/(i\sqrt2)
\end{aligned}
 \tag{28}
$$

独立，且 $h_-=-(\theta^0)^2+(\theta^1)^2+(\theta^2)^2+(\theta^3)^2$。
在此四标架中，按式 (11) 取

$$
 Q=E=\operatorname{diag}(0,1,-1),\qquad B=0.
 \tag{29}
$$

所得张量实且满足代数 Weyl 条件，为 $I=2,J=0$ 的 I 型。
将 $t+x=\sqrt2u,t-x=\sqrt2v,y+iz=\sqrt2w,y-iz=\sqrt2\bar w$ 代入 $|\lambda|=1$ 的式 (21)，恰得 $P$，无需缩放 $T$。
对称四次式的极化因而给 $\mathfrak B_{h_-}(C)=T$。

对 $h_+=u\odot v+w\odot\bar w$，在式 (28) 将 $u$ 换成 $-u$ 并重复式 (29)。
四次幂不变，同一计算证明第二个逆向构造。
等价地，拉回使 $u$ 反号而固定 $v,w,\bar w$ 的实线性对合保持 $T$，交换两组度规与候选。
此对合展示两个实现，却不在式 (2) 中等同它们。

式 (28) 及其 $-u$ 版本明确给出两者各一负三正。
它们不是彼此的正倍数：在正定屏 $\ker u\cap\ker v$ 上限制相同且非零，比例只能为一，而 $u\odot v$ 的系数不同。
式 (27) 的全部正规形变化只保持或交换这对类，正是全部参数等同。
本支的双向包含及所有实逆向构造至此完成。

## H.7.5 III 型的完整二参数族 {#sec-ou-apph-br-type-three}

### H.7.5.1 内在重复因子及归一化 {#sec-ou-apph-br-repeated-factor}

采用 [FR，§3.4、附录 B.2–B.3] 的 III 型典范零标架，协向量为 $l,k,m,\bar m$，其中 $l,k$ 实，且

$$
\begin{aligned}
 g_0&=-l\odot k+m\odot\bar m,\\
 g_0^{-1}(l,k)&=-1,\qquad g_0^{-1}(m,\bar m)=1,
\end{aligned}
 \tag{30}
$$

其余配对为零。非零 III 型典范双二形式为 $\mathcal W=U\odot L$，
其中 $U=(l\wedge k-m\wedge\bar m)/\sqrt2,L=l\wedge m$；FR 的对称积正是式 (4) 的无权重积。
对应 BR 张量为 $T=\Lambda\odot\Pi+N\odot\bar N$，其中
$\Lambda=-l^2,\Pi=-\tfrac12(l\odot k+m\odot\bar m),N=-l\odot\bar m/\sqrt2$。
故作为标量多项式，

$$
 \begin{aligned}
 P&=2(-l^2)(-lk-m\bar m)
       +2(-\sqrt2l\bar m)(-\sqrt2lm)\\
  &=2l^3k+6l^2m\bar m
   =l^2H(x,x),\qquad H=l\odot k+3m\odot\bar m.
 \end{aligned}
 \tag{31}
$$

$H$ 实、非退化、号差为 $(-+++)$，且 $H^{-1}(l,l)=0,H^{-1}(l,k)=1,H^{-1}(k,k)=0$。
其零二平面的非对角符号与 $g_0$ 相反，屏仍正定。特别地，

$$
 g_0=H/3-(4/3)l\odot k.
 \tag{32}
$$

这一归一化保留全部振幅。若初始典范双二形式为 $\gamma U\odot L$、$\gamma\ne0$，
将 $l,k$ 换成 $|\gamma|l,|\gamma|^{-1}k$。
度规与 $U$ 不变，$L$ 获得因子 $|\gamma|$，剩余单位相位是对偶旋转。
BR 多项式为式 (31) 原表达式的 $|\gamma|^2$ 倍，与重标后的 $l^2H$ 完全一致。
因此包含全部非零复振幅，并非另行假定振幅为一。

在实坐标 $l,k,p,q$ 中令 $m=(p+iq)/\sqrt2$，式 (31) 为

$$
 P=2l^3k+3l^2(p^2+q^2).
 \tag{33}
$$

二阶导数恰张成四个独立二次式 $l^2,lp,lq,2lk+p^2+q^2$。
其中 $lk,pp,qq$ 导数为 $l^2$ 的倍数，$lp,lq$ 导数给 $lp,lq$，
$ll$ 导数为 $6(2lk+p^2+q^2)$；其余为零或在该张成空间内。由式 (24)，$r=4$。
秩四二次式 $H$ 在复数上不可约，因为两个线性形式之积的二次矩阵秩至多为二；$H$ 也不被 $l$ 整除。
所以 $P$ 唯一的重复不可约因子是 $l^2$，重复实直线及式 (6) 的分解均为内在数据。
任何其他实选择恰为

$$
 l'=s l,\qquad H'=s^{-2}H,\qquad s\in\mathbb R\setminus\{0\}.
 \tag{34}
$$

$H$ 的这个正倍数保持号差与零性条件。

### H.7.5.2 对每个其他度规的必要性 {#sec-ou-apph-br-type-three-necessity}

设 $g'$ 实现此 $T$。秩四只允许例外 I 型或 III 型；前者按 H.7.4.1 有光滑四次曲面，
而当前多项式有重复线性因子，故每个其他实现都是 III 型。
对它应用式 (30)–(32)，得典范余标架 $l',k',m',\bar m'$ 及 $P=(l')^2H'$。
由式 (34)，$l'=s l,H'=s^{-2}H$。因 $H'^{-1}(l',k')=1$ 且 $k'$ 为 $H'^{-1}$-零性，协向量

$$
 n=s^3k'
 \tag{35}
$$

满足 $H^{-1}(l,n)=1,H^{-1}(n,n)=0$。将其式 (32) 乘 $s^2>0$，得

$$
 s^2 g'=H/3-(4/3)l\odot n=g_n.
 \tag{36}
$$

因此每个相容正共形类都在式 (7) 内。负缩放或未指定的标架等同不能扩大这个答案。

### H.7.5.3 每个允许参数的号差与实 Weyl 候选 {#sec-ou-apph-br-type-three-converse}

反过来，取任一满足式 (7) 两条件的 $n$。
$l,n$ 张成平面的 $H^{-1}$ 矩阵为 $\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$，正交补正定。
在补空间选实 $p,q$，使 $H^{-1}(p,p)=H^{-1}(q,q)=1/3,H^{-1}(p,q)=0$，并置 $m=(p+iq)/\sqrt2$。
反演此余标架矩阵得

$$
 H=l\odot n+3m\odot\bar m,\qquad
 g_n=-l\odot n+m\odot\bar m.
 \tag{37}
$$

后者对每个有限允许 $n$ 均非退化且一负三正；其逆的配对恰为式 (30)，以 $n$ 代 $k$。
选择定向使

$$
 U=(l\wedge n-m\wedge\bar m)/\sqrt2,\qquad L=l\wedge m
 \tag{38}
$$

自对偶。置 $\mathcal W=U\odot L,C_n=2\operatorname{Re}\mathcal W$。
还须明确验证这个复双二形式确给实 Weyl 逆向构造。实正交余标架

$$
\begin{aligned}
 \theta^0&=(l+n)/\sqrt2,\quad \theta^3=(l-n)/\sqrt2,\\
 \theta^1&=(m+\bar m)/\sqrt2,\quad
 \theta^2=(m-\bar m)/(i\sqrt2)
\end{aligned}
 \tag{39}
$$

使 $g_n=-(\theta^0)^2+\sum_i(\theta^i)^2$。
按 H.7.2 的 Hodge 约定，$U=-F_3/\sqrt2,L=(F_1+iF_2)/2$。
于是 $C_n-i*C_n=2\mathcal W$ 的矩阵为

$$
\begin{aligned}
 Q_n&=-\frac1{\sqrt2}(dc^{\mathsf T}+cd^{\mathsf T}),\\
 c&=(1,i,0)^{\mathsf T},\qquad d=(0,0,1)^{\mathsf T}.
\end{aligned}
 \tag{40}
$$

它对称且无迹，故式 (11) 证明 $C_n$ 满足全部实代数 Weyl 恒等式。
又因 $c^{\mathsf T}c=c^{\mathsf T}d=0,d^{\mathsf T}d=1$，有 $Q_n^2=cc^{\mathsf T}/2\ne0,Q_n^3=0$，类型恰为 III。
在实际余标架 (37) 中代入式 (31) 所用的 BR 典范恒等式，得

$$
\begin{aligned}
 \mathfrak B_{g_n}(C_n)(x,x,x,x)
  &=l(x)^2\bigl(l\odot n+3m\odot\bar m\bigr)(x,x)\\
  &=l(x)^2H(x,x)=P(x).
\end{aligned}
 \tag{41}
$$

BR 张量均全对称，故极化给出与原协变 $T$ 的逐槽相等。全部系数采用式 (1)。
例如对偶于 $\theta^0$ 的观察者处，式 (40) 给 $\|E\|^2=\|B\|^2=1$，
式 (41) 给 $l(e_0)^2H(e_0,e_0)=1/2$，与式 (18) 的四分之一因子一致。
这对每个 $n$、包括 $n=n_0$，证明逆向充分性。

### H.7.5.4 准确参数与边界 {#sec-ou-apph-br-null-affine-parameters}

可容许的 $n_0$ 总存在：由非退化性取 $r_0$ 使 $H^{-1}(l,r_0)=1$，则
$n_0=r_0-H^{-1}(r_0,r_0)l/2$ 为零性且保持该配对。
$l,n_0$ 平面已含一负一正方向，所以式 (8) 的补平面 $E$ 正定。
任一 $H^{-1}(l,n)=1$ 的协向量唯一写成 $n=n_0+z+c l$，$z\in E$。
其平方为 $H^{-1}(z,z)+2c$，准确给出式 (8)。

若 $g_{n'}=\lambda g_n$、$\lambda>0$，限制到 $V$ 的超平面 $\ker l$。
该处 $g_n=H/3$ 与 $n$ 无关，且限制非零，事实上为秩二半正定形式。因此 $\lambda=1$，
继而 $l\odot(n'-n)=0$。写 $d=n'-n$，先在 $l(x)\ne0$ 的 $x$ 上取对角值得 $d(x)=0$，
再在 $x,y$ 上取值得每个 $y$ 都有 $d(y)=0$，故 $n'=n$。
二实参数没有隐藏等同。
在式 (34) 下，同一类由 $n'=s^{-3}n$ 描述，因为 $g'_{n'}=s^{-2}g_n$。
更换 $n_0$ 只改变式 (8) 的坐标，不改变实际允许的 $n$ 集合。

每个有限 $z$、包括零，都允许，没有有限退化或等号例外。
为说明无界端，置 $q(z)=H^{-1}(z,z)$。由式 (7)–(8)，

$$
 g_{n(z)}=g_{n_0}-(4/3)l\odot z+(2/3)q(z)l\odot l.
 \tag{42}
$$

$q$ 在 $E$ 正定，故 $q(z_j)\to\infty$ 时，

$$
 q(z_j)^{-1}g_{n(z_j)}\longrightarrow(4/3)l\otimes l.
 \tag{43}
$$

混合项除以 $q$ 后趋零。这是秩一退化的射影边界，不是其他洛伦兹类。
反之有界 $z_j$ 有收敛子列，其有限参数极限仍在式 (8) 中，故无界端没有遗漏的洛伦兹极限类。
这里直接取系数极限，不将奇异度规处的结论由连续性推入。

## H.7.6 N 型与零张量 {#sec-ou-apph-br-null-and-zero}

N 型非零典范自对偶双二形式为 $\mathcal W=L\otimes L,L=l\wedge m$，零余标架如式 (30)
[FR，§3.5，`w-can-N`、`BR-canN`]。其 BR 张量是 $l^4$；乘非零复数 $\gamma$ 后为 $|\gamma|^2l^4$。
也可把 $|\gamma|^{1/2}$ 吸收入 $l$，将互补零协向量逆向缩放。因此一般情形恰为

$$
 P=a l^4,\qquad a>0,\quad l\ne0.
 \tag{44}
$$

直接映射为 $L_T(K)=aK(l,l)l^2$，秩一。
协向量直线与相对所选 $l$ 的振幅均内在。
任一相容 $g$ 由无迹性必满足 $g^{-1}(l,l)=0$。
其他 I、II、D、III 型的秩为九或四，O 型又有 $T=0$，故本支不能变成其他类型。

反向取任意使 $g^{-1}(l,l)=0$ 的 $(-+++)$ 度规。
将 $l$ 补为 $g=-l\odot n+m\odot\bar m$ 的零余标架：先取 $r$ 使 $g^{-1}(l,r)=-1$，
再令 $n=r+g^{-1}(r,r)l/2$ 使其零性。
零对的正交补正定，选实正交单位协向量及其复组合 $m$，使 $g^{-1}(m,\bar m)=1$。
选定向使 $L=l\wedge m$ 自对偶，并置

$$
 \mathcal W=\sqrt a\,L\otimes L,\qquad C_g=2\operatorname{Re}\mathcal W.
 \tag{45}
$$

在式 (39) 的正交余标架中，$L=(F_1+iF_2)/2$，故式 (13) 的矩阵为
$Q=\sqrt a\,cc^{\mathsf T}/2$，$c=(1,i,0)^{\mathsf T}$。
它对称无迹、非零且平方为零，式 (11) 因而给实代数 N 型 Weyl 张量。
实际 BR 典范恒等式，或将式 (45) 直接代入 [FR，式 (2)]，给出

$$
 \mathfrak B_g(C_g)=a l^4=T.
 \tag{46}
$$

直接核对归一化，有 $L_a{}^e\bar L_{be}=l_al_b$，式 (1) 的自对偶表达式为
$T_{abcd}=\mathcal W_a{}^e{}_c{}^f\bar{\mathcal W}_{bedf}$。
式 (45) 的乘积故恰为 $a l_al_bl_cl_d$。
在式 (39) 的 $e_0$ 处，式 (18) 给 $a/4=a l(e_0)^4$。
除 $g^{-1}(l,l)=0$ 外，屏的形状、互补零方向或类时方向均无额外限制。

无约束实矩阵参数化可更明确地展示号差与全部参数边界。
固定分解 $V=\mathbb R e\oplus W$，其中 $W=\ker l,l(e)=1$。
正缩放前的完整族为

$$
 g(e,e)=A\in\mathbb R,\qquad g(e,w)=b(w),\qquad g|_W=R,
 \tag{47}
$$

$R$ 是固定三维 $W$ 上任意秩二半正定形式，$b\in W^*$ 任意，但恰须

$$
 b|_{\ker R}\ne0.
 \tag{48}
$$

充分性证明：分解 $W=\ker R\oplus S$，$R|_S>0$。
在 $S$ 变量中配方后，$e,\ker R$ 上留下二阶块
$\bigl(\begin{smallmatrix}A'&\beta\\\beta&0\end{smallmatrix}\bigr)$，$\beta\ne0$。
其行列式为 $-\beta^2<0$，故一正一负，再加两个正屏特征值，证明非退化与所需号差。
$g^{-1}$ 的 $ee$ 项的余子式是 $\det R=0$，所以 $g^{-1}(l,l)=0$。
必要性证明：对 $l$ 零性的洛伦兹度规，$W=(l^\sharp)^\perp$ 的限制半正定、秩二，根空间恰为 $\mathbb R l^\sharp$。
把非零零向量 $l^\sharp$ 补为零对与正二屏即可看出；非退化性再迫使式 (48)。
故式 (47)–(48) 两向均成立。

固定坐标中的准确等同为

$$
 (A,b,R)\sim(\lambda A,\lambda b,\lambda R),\qquad\lambda>0.
 \tag{49}
$$

没有其他等同。秩二正形式维数为五：选根直线用二维，选二维商空间上的正形式用三维。
所以式 (47) 在一维正缩放商前有 $5+3+1=9$ 个参数，商后八维。
根方向配对的两个非零符号都允许，因为没有给时间定向。
该配对变零时度规退化；$R$ 的秩降到二以下时，加入首行首列至多增秩二，也使完整矩阵退化。
这些边界形式不属于式 (2)。本支任一非退化洛伦兹极限仍使 $l$ 零性，因为逆矩阵在非退化矩阵上连续，
故已在式 (47) 内；所有可容许有限极限均已包含。

$l\mapsto s l,a\mapsto a/s^4$、$s\ne0$ 不改变式 (44) 或度规集合。
式 (45) 的零补或屏选择构造的是同一固定度规圆 (9) 中的候选，不是额外度规参数或取商。

最后，$r=0$ 意味着 $L_T=0$；将其作用于逆变对称二张量的一组基，每个 $T$ 分量均为零。
反之 $T=0$ 显然秩零。对每个洛伦兹度规，$C=0$ 实现该张量，式 (18) 证明完整实 Weyl 纤维只有零。
这独立于所有非零典范形，证明零支的双向包含及纤维。

## H.7.7 缩放、完整纤维及例外与极限值 {#sec-ou-apph-br-fibres-and-limits}

四维二形式上的 Hodge 算子在 $g\mapsto\lambda g$、$\lambda>0$ 下不变：
体积形式获得 $\lambda^2$，两个升指标获得 $\lambda^{-2}$。
$C\mapsto\lambda C$ 保持代数 Weyl 条件。式 (1) 含两个逆度规，因而准确有

$$
 \mathfrak B_{\lambda g}(\lambda C)=\mathfrak B_g(C).
 \tag{50}
$$

反向将 $\lambda g$ 的候选除以 $\lambda$，即得到 $g$ 的候选。
所以完整纤维的缩放及此前所有正共形逆向构造均成立，给定协变 $T$ 始终逐槽不变。
自对偶算子特征值按 $\lambda^{-1}$ 缩放，$I,J$ 依次按 $\lambda^{-2},\lambda^{-3}$ 缩放，
故表中全部零条件与 Petrov 类型均在正度规射线上良定义。

对每个非零相容 $g$，H.7.2 的固定背景唯一性现可用于其已构造候选。
它在 FR 的全部五种重建情形中证明式 (9) 的必要性。
充分性可直接证明：$*^2=-1$，故 $C_\theta=\cos\theta C+\sin\theta*C$ 的对偶为
$\cos\theta*C-\sin\theta C$；代入式 (1) 后混合项抵消，留下 $T$。
实 Weyl 空间对 $*$ 封闭，也可由式 (11) 中 $(E,B)\mapsto(B,-E)$ 看出。
所以每个所列相位都是实现同一 $T$ 的实 Weyl 张量。

若实 $p,q$ 满足 $pC+q*C=0$，施以 $p\operatorname{Id}-q*$ 得 $(p^2+q^2)C=0$。
$C\ne0$ 时 $p=q=0$。圆上两张量相等因此迫使其正弦、余弦系数分别相等，恰为 $\theta-\theta'\in2\pi\mathbb Z$。
$\theta+\pi$ 处是不同的负张量，不是取商代表。
相位、稳定子或观察者重标都不等同 H.7.4 的两个度规或 H.7.5 的不同参数。

全部参照类型与不变量边界可列为

| 参照 Weyl 类型与参数条件 | 内在秩 | 度规答案 |
| --- | --- | --- |
| I，$J\ne0,I\ne0$，任意和为零的互异根 | 9 | 唯一 |
| I，$I=0,J\ne0$，式 (15) 的三个互异立方根，任意非零振幅 | 9 | 唯一，无需除以 $T\cdot T$ |
| I，$J=0,I\ne0$，根为 $0,\lambda,-\lambda$，任意 $\lambda\ne0$ | 4 | 恰两个 |
| II，根 $(-2\lambda,\lambda,\lambda)$，非平凡 Jordan 块，$\lambda\ne0$ | 9 | 唯一 |
| D，同样的根，可对角化，$\lambda\ne0$ | 9 | 唯一 |
| III，任意非零典范振幅 | 4 | 完整族 (7)–(8) |
| N，任意正 BR 振幅 $a>0$ | 1 | 恰为式 (47)–(49)，等价于 $l$ 零性 |
| O | 0 | 全部洛伦兹共形度规，纤维 $\{0\}$ |

式 (15) 与 Petrov 最小多项式穷尽自对偶 Weyl 算子，各行的秩已在 H.7.3–H.7.6 证明，故表确实穷尽。
承诺下无其他秩。对其他实现，秩九固定度规射线；秩四的两种情形由内在多项式因子区分，不能交换；
秩一与零各自类型固定；同一度规射线内的相位不改类型。

所有等号与排除端点均须按原条件处理。
I 型中 $I=0,J\ne0$ 保持秩九；$J=0,I\ne0$ 给出另行证明的两度规答案，不能同时要求两者为零。
非零特征值合并为 D 型，或在 II 型保留非平凡 Jordan 块时，式 (16) 的乘积均非零，不产生额外度规歧义。
秩九论证不限制 II 型的非零 Jordan 系数或其他典范标架参数；Jordan 系数变零时，已包含的 D 型仍有同一答案。
$I=J=0$ 时必须读实际最小多项式：$x^3,x^2,x$ 依次给 III、N、O，秩与逆向构造分别如前。
N 型 BR 振幅趋零给 $T=0$，其完整度规集合属于末行，不能在此端点沿用要求 $a>0$ 的式 (44)。
I、III 型振幅为零时也一样：归一化余标架或非退化因子不再是原非零正规形，直接采用零支。

更一般地，若一族可实现张量有可实现极限，须按极限本身的秩与因子分解重新分类，
不以连续性把固定秩或固定 Petrov 结论延过降秩点。
固定 $T$ 时，任一非退化极限度规已在所列集合内：单点或二点情形直接成立，
III 型由式 (42)–(43)，N 型由式 (47)–(49)，零张量则由定义成立。
退化形式按定义排除；没有丢弃零值、等号或有限参数边界。

## H.7.8 来源分工与适用范围 {#sec-ou-apph-br-metric-sources}

固定背景 BR 的对称性、四分之一归一化、典范形、特征值与模对偶重建均归于 Ferrando–Sáez [FR]。
式 (21)、(31) 是对其典范张量的显式收缩；H.7.3–H.7.6 的度规集合穷尽性论证承担改变背景的逆问题步骤。
实分量字典 (11)、归一化换算 (15)–(17) 与固定度规纤维，与
[H.4.7](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction)及
[H.5.3–H.5.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input)一致。
H.5 的加权剖面另加一个标量条件，此处输入 $T$ 不附该条件。
H.6 使用相同点态约定；其联络、湮灭子、可积性与无源假设均未引入这里。
BL 的代数定理采用 H.7.2 所述允许正负号、无分母的适用域；其微分定理是另一结果。

输入 $T$ 及可实现承诺是带标签实四维空间上的额外代数数据。
本分类不恢复优选时间定向或物理单位，也不假定流形、联络、Bianchi 场方程、实际曲率实现、动力学、耦合或整体几何。
从原生比较数据或 RH 获得 $T$，仍需独立桥梁。
原生 AXIOM-Ω 与 S 弧保留各自前提和诠释，不在这里提供洛伦兹或物理前提；RH 保持既定算术定理输入的身份。
将代数候选识别为实际度规的 Weyl 或 Riemann 曲率，以及时空场方程、物理事件、动力学与耦合，仍属额外 `MODEL` / `OPEN`。
全书仍为 **4/4 模型见证、0/4 第一性原理推导**。

### 原始文献

[FR] Joan Josep Ferrando、Juan Antonio Sáez，*Obtaining the Weyl tensor from the Bel–Robinson tensor*，
General Relativity and Gravitation **42**（2010），1469–1490，
[10.1007/s10714-009-0921-8](https://doi.org/10.1007/s10714-009-0921-8)，
[arXiv:1010.1123v1](https://arxiv.org/abs/1010.1123v1)。准确用途：式 (1)–(2)、§§2.1–2.2；
§3.1 的 `w-can1`、`BR-can1-infinit`；§3.4 的 `w-can-III`、`BR-canIII`；
§3.5 的 `w-can-N`、`BR-canN`；§5 全部五种重建情形；附录 A.2–A.3、B.2–B.3。
本节 H.7.2 给出实性、自对偶、Hodge、算子符号与四分之一因子的对应。

[BL] G. Bergqvist、P. Lankinen，*Algebraic and differential Rainich conditions for symmetric trace-free tensors of higher rank*，
[arXiv:gr-qc/0405004v2](https://arxiv.org/abs/gr-qc/0405004v2)，§2 的 `eq:w1`–`eq:w2`，
§4 的 `th:RaiBR`、`eq:Rai`、`th:RaiBR2`。
其微分结果的实际额外假设已在 H.7.2 区分。
该代数刻画按原文归属重述其较早论文 *Unique characterization of the Bel–Robinson tensor*，
Classical and Quantum Gravity **21**（2004），3499–3503。

书内证明依赖为中文版 [H.4.7 的实重建](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction)、
[H.5.3 的全类型重建输入](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input)、
[H.5.4 的统一唯一性证明](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-uniform-uniqueness)及
[H.5.5 的实相位与准确周期](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-phase)。
