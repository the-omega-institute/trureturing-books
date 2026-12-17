# 原生半步链在带符号回返时的弱相互作用输运与 Haar 收敛

在《Omega 统一问题》H.7.1–2 的原生半步链中，每当链精确回到初始旋子时读取累积的弱相互作用输运，其分布是否趋于 Haar 概率？**对于每个有理单位旋子、每个对全部零点出现项赋予正质量的先验和每个有限正增益，答案都是肯定的。** 借助一个依赖于初始旋子的同余条件，我们在首次回返输运的闭包中找到两个圆子群。由此得到 $\mathrm{SU}(2)$ 上的弱收敛，分别适用于各个固定标记、按起点后验混合的持久标记过程以及诊断链。

H.7.5 已在 $1$ 处给出不对易的回路。原书附录 A 证明了不加回返限制的半步词具有稠密性，但要精确回返，左右因子之间还必须满足由初态指定的四元数共轭关系，且提升的符号必须吻合。我们解出这一算术约束，并使每个所需的词恰在最后一条指令首次回返。这样就能直接对实际的回返段取平均。作为比较，标架实验“How do exact frame returns and angular-window returns compare?”预先规定在 $\mathrm{SO}(3)$ 中独立选取范数为 $17$ 的回路。

## 1. 观测量与定理

本节沿用原文[定理（第 1 节）](https://github.com/the-omega-institute/trureturing-books/blob/afd5c032ccbe13a836952fa6d13130c9d047736e/books/omega-unification/zh/appendix-h-native-return-haar.md#L47-L56)与[完整证明（第 2–5 节及附录 A、B）](https://github.com/the-omega-institute/trureturing-books/blob/afd5c032ccbe13a836952fa6d13130c9d047736e/books/omega-unification/zh/appendix-h-native-return-haar.md#L58-L281)的编号。

采用 Hamilton 四元数，约定 $ij=k$，共轭为 $x\mapsto\bar x$，平方范数为 $N(x)=x\bar x$，内积为 $x\cdot y=\operatorname{Re}(x\bar y)$。用下式把单位球面与 $\mathrm{SU}(2)$ 等同起来。

$$
H(a+bi+cj+dk)=
\begin{pmatrix}a+bi&c+di\\-c+di&a-bi\end{pmatrix}.
$$

$i,j$ 的像的平方均为 $-I_2$，二者反对易且按此顺序相乘得到 $H(k)$。四元数共轭对应矩阵的共轭转置，行列式等于 $N$。反过来，若第一行为 $(z,w)$，则行向量标准正交且行列式为一迫使第二行为 $(-\bar w,\bar z)$。因此这个对应保持群运算和通常拓扑。记 Haar 概率为 $m_H$。左右乘单位四元数都是正交变换，故归一化球面面积就给出这一概率。

取 $Q=S^3\cap\mathbb Q^4$，保留不同的两个符号。令 $\mathcal B=\{\pm i\pm j\pm k\}$，各符号独立选取。对全部 $64$ 个有序地址 $a=(\alpha,b)\in\mathcal B^2$，定义

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad v_b^2=(1+b)/2,\\
M_ax&=v_\alpha x\bar v_b=(3+\alpha)x(3-b)/12,\\
s_a(x)&=x\cdot M_ax=(9+\alpha\cdot(xb\bar x))/12 .
\end{aligned}
$$

这里 $b^2=-3$，最后一式由取实部得到。主平方根因子均为单位四元数，且 $v_{-b}=v_b^{-1}$。每一步保持 $Q$，逆地址为 $(-\alpha,-b)$。点积中的两个虚向量长度均为 $\sqrt3$，故 $1/2\le s_a(x)\le1$。逐条指令的严格准入条件 $0<s_a(x)<1$ 恰好排除 $M_ax=x$，等价地排除 $\alpha x=xb$。$1/2$ 与 $2/3$ 均可通过。固定任意一侧，另一侧至多有一个禁用选项。即使后继状态相同，各个地址仍单独计入概率。

从 $q_0=q$ 出发，记第 $i$ 条指令为 $a_i=(\alpha_i,b_i)$，令 $q_{i+1}=M_{a_i}q_i$。对 $0\le i\le j$，定义

$$
\begin{aligned}
l_{ji}&=v_{\alpha_{j-1}}\cdots v_{\alpha_i},&
r_{ji}&=v_{b_{j-1}}\cdots v_{b_i},&
q_j&=l_{ji}q_i\bar r_{ji},\\
\sigma_0&=0,&
\sigma_{n+1}&=\inf\{j>\sigma_n:q_j=q\},&
U_n&=H(l_{\sigma_n,0}).
\end{aligned}
$$

空积为 $1$，空集的下确界为无穷。仅在回返时刻有限时读取 $U_n$。逐次代入可得状态等式，两侧都是后发生的因子放在左边。访问 $-q$ 不计作回返。我们在指令时刻读取 H.7.2 的有序弱相互作用因子。

令 $\mathcal O$ 标记黎曼 zeta 函数全部非平凡零点 $1/2+i\gamma_\ell$ 的出现项，正负两个符号分别保留，按解析重数逐项编号。采用第 2 节给出的 H.7.1 概率律，先验为 $p$，增益为 $\kappa$。用 $\mathcal L_{q,\ell}$ 表示给定起点和固定标记的概率律，$\mathcal L_q$ 表示给定起点且隐去持久标记后的概率律，$\mathcal L_q^{\,0}$ 表示从该点出发的诊断链概率律。

::: {.theorem #thm-ou-apph-native-return-haar title="原生链带符号回返时的 Haar 极限" status="written-proof" proof="pf-ou-apph-native-return-haar" repository="https://github.com/the-omega-institute/trureturing-books" source="Native signed-return Haar theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2242"}
对每个 $q\in Q$、每个满足所有 $\ell\in\mathcal O$ 均有 $p_\ell>0$ 的概率分布 $p$，以及每个 $0<\kappa<\infty$，在上述各概率律下，几乎必然所有 $\sigma_n$ 同时有限。对每个 $\ell$，都有

$$
\mathcal L_{q,\ell}(U_n),\qquad
\mathcal L_q(U_n),\qquad
\mathcal L_q^{\,0}(U_n)
\quad\Longrightarrow\quad m_H\qquad(n\to\infty).
$$

这里的弱收敛指对 $\mathrm{SU}(2)$ 上每个连续函数的积分收敛。在任一正的有限回返次数，三种分布都有第 3 节确定的同一个可数稠密原子集。以事件概率差的绝对值的上确界定义全变差距离，则在每个有限次数，包括零次，各分布到 $m_H$ 的全变差距离都等于一。
:::

::: {.proof #pf-ou-apph-native-return-haar}
**2. 两种指令时刻概率律与常返性**

先明确写出 H.7.1 的制备方式。文末附录 A、B 分别推导其中两个归一化结论。将 $x\in Q$ 写成 $P/d$，其中 $d$ 为最小正公分母。以 $\nu_p$ 表示非零有理数的素数赋值，令 $m=\nu_3(d)$，$d_0=d/(2^{\nu_2(d)}3^m)$。两侧各取一个 Hurwitz 可逆元（八个带符号的坐标单位四元数和十六个各坐标为 $\pm1/2$ 的单位四元数），同时变号的两对视为同一个双侧作用，所得群记为 $G$。以 $h$ 表示 $Gx$ 上的最小分母，令

$$
h(Gx)=d_0 3^m,\qquad Z_0=\sum_{x\in Q} h(Gx)^{-6},\qquad
\mu(x)=h(Gx)^{-6}/Z_0,\qquad c(x)=\frac{d_0^{-6}}{(400/3)Z_0}.
$$

对合法重叠值令 $e(s)=\max(0,-\nu_3(s))$，并取

$$
F(s)=
\begin{cases}
27^{-e(s)}&e(s)\ge1,\\
74/9&e(s)=0,\ s\ne1/2,\\
148/9&s=1/2 .
\end{cases}
\qquad L(x,a)=c(x)F(s_a(x)).
$$

禁用地址上的边质量与地址概率一律直接置零，无须计算权重。附录 A 给出 $0<Z_0<\infty$ 和 $\sum_a L(x,a)=\mu(x)>0$。半步及其逆的矩阵元都在 $\mathbb Z[1/6]$ 中，所以除 $2,3$ 外，各素数在分母中的指数沿两个方向都不能增加，故 $d_0$ 保持不变。由内积对称性，逆行保持重叠值，因而保持 $L$。以 $I$ 表示实际出现的合法重叠值组成的可数集，对 $s\in I$ 令 $r_s=\sum_{x,a:\,s_a(x)=s}L(x,a)$。这是逐项为正的概率分布。

与 H.7.1 一样，经典黎曼猜想用于把零点写成临界线上的形式。我们采用《Omega 统一问题》附录 A 中“One zero for the entire path”的出现项约定及独立的零点计数输入。标记集可数，且 $0<|\gamma_\ell|<\infty$。特别地，在 $1/2$ 处逐对相加的交错级数为正，等于 $(1-\sqrt2)\zeta(1/2)$，故中心点不是零点。以下论证只用到可数性和各个倾斜参数分别有限。令

$$
z_\ell=\kappa|\gamma_\ell|,\qquad T_{s\ell}=A_s B_\ell s^{z_\ell},\qquad
\sum_\ell T_{s\ell}=r_s,\qquad \sum_s T_{s\ell}=p_\ell .
$$

两个边缘分布都是逐项为正的概率分布，每个基矩阵元 $s^{z_\ell}$ 都有限且为正。附录 B 证明缩放所得的数组唯一，有限正因子只差一对互逆的常数倍。固定一个标记使 $B_{\ell_0}=1$。所有标记在 $I$ 上共用 $w(s)=F(s)A_s/r_s$，并在 $(0,1)$ 的其余点取值一。由可数性，这是 Borel 函数。对合法的 $s=s_a(x)$ 令

$$
\begin{aligned}
D_z(x)&=\sum_{a\ \mathrm{legal}}w(s_a(x))s_a(x)^z,&
K_z(x,a)&=w(s)s^z/D_z(x),\\
E(x,a,\ell)&=L(x,a)T_{s\ell}/r_s=c(x)B_\ell w(s)s^{z_\ell},&
\Pi(x,\ell)&=\sum_a E(x,a,\ell)=c(x)B_\ell D_{z_\ell}(x).
\end{aligned}
$$

每行都有移动状态的指令，故对有限的 $z\ge0$ 有 $0<D_z(x)<\infty$。对标记求和，$E$ 还原为 $L$。固定标记，把边按重叠值分组，得到 $\sum_s T_{s\ell}=p_\ell$。各项非负，允许上述重排。每个标记下逆行均保持 $E$，故终点与标记的联合分布也等于起点与标记的联合分布 $\Pi$。

持久标记过程先按 $p$ 抽一次 $\ell$，再按 $\Pi(\cdot,\ell)/p_\ell$ 选取初态。给定标记与截至当前状态 $x$ 的历史，按 $E(x,a,\ell)/\Pi(x,\ell)=K_{z_\ell}(x,a)$ 抽取地址，始终保留该标记。这条条件链的不变概率 $\Pi(\cdot,\ell)/p_\ell$ 在每一点都为正。若只给定初态 $q$，则标记的概率为

$$
\pi_q(\ell)=\Pi(q,\ell)/\mu(q).
$$

诊断链按 $\mu$ 选取初态，在每一步使用

$$
\bar K(x,a)=L(x,a)/\mu(x)=\sum_\ell \pi_x(\ell)K_{z_\ell}(x,a).
$$

$L$ 的逆行对称性给出 $\mu$ 的不变性。诊断链用的是权重 $F$ 在零倾斜下的转移核。上式的单步平均并不允许在持久标记过程中重抽标记。

给定初始数据，对任一转移核都可递归划分 $[0,1)$ 来构造正向路径的概率律。把对应于每段有限历史的左闭右开区间按地址顺序细分为左闭右开子区间，各子区间的相对长度等于当前行的相应概率。略去空区间。每个点在每一层都唯一确定下一个地址，每段有限历史的原像长度恰为其各步转移概率之积。因此 Lebesgue 测度给出所需的路径律。再按可数的初始数据混合，即得规定的初始分布。给定指令序号，是否在此回返及截至此时的输运都可从有限历史读出，因而回返事件与读数可测。

**回返时刻有限。** 固定一个标记，或取诊断链，记相应的核为 $K$，不变概率为 $\lambda$。给定初态后，每个有限合法地址词的概率为相继各步 $K$ 值的乘积，严格为正。在平稳初始分布下，对每个 $j\ge0$，第 $j$ 时刻访问 $q$ 且以后再也不访问的事件具有概率 $\lambda(q)\Pr_q(\sigma_1=\infty)$。这是平稳性和条件转移规则的推论，对有限时段内不访问的事件取递减极限即可。这些事件随 $j$ 不同而互斥，故共同概率只能为零。因 $\lambda(q)>0$，从 $q$ 出发几乎必然回返。若计入初态在内仅有有限次访问，就必有最后一次访问。上述零概率事件的可数并在给定正概率事件 $q_0=q$ 后仍为零概率。因此所有回返时刻同时有限，无须假设整条链在 $Q$ 上不可约。以 $\pi_q$ 平均这些零概率，就得到隐去持久标记的结论。

**3. 首次回返的全部原子**

记 $\mathcal V$ 为 $v_b$ 生成的单位四元数子群。每个字母的逆仍为字母。因 $\sqrt{12}=2\sqrt3$，偶数长度的词具有有理坐标，奇数长度的词的坐标都在 $\{t/\sqrt3:t\in\mathbb Q\}$ 中。对单位四元数，两种情况互斥，故词长模二定义了 $\mathcal V$ 上的同态 $\epsilon$。对每个 $l$，写 $r=\bar q l q$，考虑

$$
\mathcal S_q=\{l\in\mathcal V:\bar q l q\in\mathcal V,\ \epsilon(\bar q l q)=\epsilon(l)\}.
$$

由于共轭保持乘积和逆，这是一个可数子群。我们证明 $U_1$ 的原子恰为 $H(\mathcal S_q)$。必要性来自左右词长相等及 $lq\bar r=q$。特别地，同时变号保持此等式，却会改变弱相互作用因子。只改变一侧的符号则到达 $-q$。

**两条指令中的自由选项。** 我们细化《Omega 统一问题》附录 A 中“From the generated group to legal words”的合法词构造。从当前状态 $x$ 出发，按时间顺序使用以下两个地址实现纯左作用 $(v_c v_d^{-1},1)$。

$$
(-d,-t),\quad(c,t),\qquad t\in\mathcal B .
$$

终点 $y=v_c v_d^{-1}x$ 与 $t$ 无关。第一步固定 $x$ 须有 $dx=xt$，至多排除一个 $t$。第二步固定其起点当且仅当逆步固定 $y$，须有 $cy=yt$，至多再排除一个。由消去律及 $t\mapsto v_t$ 的单射性，中间点 $v_d^{-1}x v_t$ 至多对一个 $t$ 等于指定点 $q$。因此可以同时满足两步的严格准入条件，并使中间时刻避开 $q$。对纯右作用 $(1,v_c v_d^{-1})$，取

$$
(-t,-d),\quad(t,c).
$$

此时 $y=x\overline{v_c v_d^{-1}}$，要排除的情形为 $tx=xd$、$ty=yc$ 或 $v_t^{-1}xv_d=q$。八个选项中仍至多排除三个。即使 $x$ 或 $y$ 等于 $q$，这个论证也成立。

因 $v_{-d}=v_d^{-1}$，把相邻字母两两分组，任何偶长因子都可写成上述乘积。对不同于 $1$ 的偶长因子，选用所需指令对最少的表示。按时间顺序，任何非空前缀的乘积都不等于 $1$，任何真前缀的乘积都不等于完整乘积。否则在前一种情形可删去该前缀，在后一种情形可删去剩余后缀，均违背最短性。这里前缀以完整的指令对为单位。

**偶长提升。** 设 $l\in\mathcal S_q$ 为偶长且 $l\ne1$。先用最短的纯左指令对序列实现 $(l,1)$。各对的终点都不回到 $q$，否则前缀乘积为 $1$。再用最短的纯右指令对序列实现 $(1,r)$。当右侧前缀乘积为 $R$ 时，状态 $lq\bar R$ 等于 $q$ 当且仅当 $R=r$，首次发生在最后。每对内部的中间时刻由前述自由选择避开 $q$。若 $l=1$，则 $r=1$，任取移动状态的地址再接其逆地址就构成首次回返，两个因子均为 $1$。

**奇长提升。** 选 $\alpha$ 使 $v_\alpha\ne l$。按上述方法在左侧实现不同于 $1$ 的偶长因子 $v_\alpha^{-1}l$，途中不回返，到达 $x=v_\alpha^{-1}lq$。再选 $b$ 使 $v_b\ne r$ 且 $\alpha x\ne xb$，这两个条件合计至多排除两个选项。单条合法指令 $(\alpha,b)$ 到达 $lq\bar v_b\ne q$。最后在右侧以最短的指令对序列实现不同于 $1$ 的偶长因子 $r v_b^{-1}$。前缀乘积 $R$ 使状态回到 $q$ 当且仅当 $R v_b=r$，首次发生在序列结束时。因此所得提升恰为 $(l,r)$，且确为首次回返。

所有这些词在每个条件核和诊断核下都有正概率。反过来，首次回返几乎必然由可数多个有限词之一实现。故原子集的断言成立，按后验混合后仍成立。特别地，因 $v_b$ 的角为 $\pi/6$，有 $-1=v_b^6\in\mathcal S_q$，对所有 $q$ 都成立。$I_2$ 和 $-I_2$ 都是原子。

**4. 每个有理基点处的稠密性**

**按素数三作范数递降。** 记 $\mathcal R=\mathbb Z[1/3]+\mathbb Z[1/3]i+\mathbb Z[1/3]j+\mathbb Z[1/3]k$。这个环中每个范数为一的元素都属于 $\mathcal V$ 的偶长部分。我们直接证明所需的这个方向，无须选择素元类的代表。

首先，八个带符号的坐标单位四元数都是偶长词。事实上 $s_0=(1+i+j+k)/2=v_{i+j+k}^2$，而 $-i s_0=(1-i+j-k)/2$ 也是某个字母的平方。取比值得 $s_0(-i s_0)^{-1}=i$。循环置换给出 $j,k$，且 $i^2=-1$。对每个 $\delta\in\mathcal B$，还有 $v_\delta^3=\delta/\sqrt3$。

若整数四元数 $X$ 满足 $N(X)=3^h$，$h\in\mathbb Z_{\ge0}$，则归纳证明 $X/3^{h/2}$ 可写成词长模二为 $h\bmod 2$ 的词。$h=0$ 即坐标单位四元数的情形。若各坐标均被三整除，则 $h\ge2$，改取 $X/3$ 可使指数减少二而归一化四元数不变。否则当 $h>0$ 时，由于模三非零平方都等于一，恰有三个坐标模三非零。左乘一个适当的带符号坐标单位四元数 $a$，通过带符号置换将零剩余类移到标量位置。选取 $\delta\in\mathcal B$ 使 $aX\equiv\delta\bmod 3$。于是

$$
Y=(-\delta)aX/3,\qquad N(Y)=3^{h-1},\qquad
\frac{X}{3^{h/2}}=a^{-1}v_\delta^3\frac{Y}{3^{(h-1)/2}} .
$$

因 $-\delta^2=3$，$Y$ 是整数四元数，其范数由乘法性得到。上式的乘积使奇偶性改变一次，归纳完成。对 $\mathcal R$ 中范数为一的元素清去分母 $3^t$，即得 $h=2t$，从而结论成立。

**消去共轭引入的分母。** 依第 2 节写 $q=P/d$，令 $D=d/3^m$，保留其中可能有的因子二。对任意范数为一的 $g\in\mathcal R$，存在整数 $n\ge1$ 使

$$
g^n=1+D^2 X,\qquad X\in\mathcal R .
$$

若 $D=1$，取 $n=1$。否则将四个坐标模 $D^2$ 约化，三在该模数下可逆。因乘法表是整系数的，且三的幂在模 $D^2$ 下均可逆，故得到核为 $D^2\mathcal R$ 的环同态。商环有限，$g$ 的像以 $\bar g$ 的像为逆。两个不同的非负整数次幂在商环中相等，取指数的正差即得所需的 $n$。因此

$$
\bar q g^n q=1+\frac{\bar P X P}{3^{2m}}\in\mathcal R .
$$

$g^n$ 及其共轭的范数均为一。由递降论证，二者均有偶长词表示，故 $g^n\in\mathcal S_q$。这里无须从 $1$ 到 $q$ 的路径。

**两个圆子群。** 采用原书附录 A 中“Two independent circles”的两条相互垂直的轴，取

$$
g_1=(2+j+2k)/3,\qquad g_2=(2+2j-k)/3 .
$$

二者范数均为一，虚部点积为零。任取其一记作 $g$，则 $g+g^{-1}=4/3$。定义 $P_0=2$、$P_1=t$、$P_{a+1}=tP_a-P_{a-1}$，即有 $P_a(g+g^{-1})=g^a+g^{-a}$。若对某个 $r\ge1$ 有 $g^r=1$，则 $4/3$ 满足 $P_r(t)-2=0$。对 $r\ge1$ 这是整系数首一多项式，清去分母可知既约分母为三的有理数不可能是它的根。故正整数次幂仍为无限阶。

对每个 $g_i$ 取上面得到的属于 $\mathcal S_q$ 的幂。它的整数次幂在相应的轴圆子群中稠密。把一周等分为 $N$ 个区间，前 $N+1$ 个互异的幂中必有两个落在同一区间。按适当顺序取商便得到小于 $2\pi/N$ 的正角，利用其整数倍可在该精度内逼近任意角。由连续性，$\mathcal S_q$ 的闭包是子群，因而包含这两个圆子群。设相应的单位虚轴为 $e,f$，则 $fe=-ef$，故

$$
\exp(eu)\exp(fv)\exp(ew)
=\exp(e(u+w))\cos v+\exp(e(u-w))\sin v\,f .
$$

$1,e,f,ef$ 构成标准正交基。给定单位四元数 $z_1+z_2 f$，其中 $z_i\in\mathbb R+\mathbb R e$，可取 $v\in[0,\pi/2]$ 配出两个模长，再令 $u+w,u-w$ 分别等于两个辐角并解出 $u,w$，零分量的辐角可任选。因此闭包为整个球面。特别地，首次回返分布的拓扑支撑为整个 $\mathrm{SU}(2)$，能区分相反提升的邻域也有正质量。

**5. 从回返段到 Haar 分布**

先固定 $q$，取固定标记的条件链或诊断链。以 $\mathcal W_q$ 表示从 $q$ 出发、终点为 $q$ 且在此前的正时刻没有访问 $q$ 的所有非空合法地址词。对 $w\in\mathcal W_q$，记相继各步的转移概率之积为 $a_K(w)$。由第 2 节，这些互斥的首次回返柱集总概率为一。任取 $w_1,\ldots,w_n\in\mathcal W_q$，前 $n$ 个回返段恰为这些词的事件，就是它们依次拼接所得词的柱集。各段分界由访问时刻确定，每个新词都从 $q$ 出发并使用同一个核。因此联合概率为 $\prod_{j=1}^n a_K(w_j)$。由于词集可数，这就证明了各段独立同分布，其中也包括它们的随机长度。

以 $\nu$ 表示此核下首次回返输运的分布。各段的输运 $Y_j=H(l_{\sigma_j,\sigma_{j-1}})$ 因而独立且服从 $\nu$，并有 $U_n=Y_n\cdots Y_1$。若两个独立因子的分布依次为 $\eta,\xi$，以 $\eta*\xi$ 表示按此顺序相乘所得的分布。于是 $U_n$ 的分布是 $\nu^{*n}$。所有乘积仍在 $H(\mathcal S_q)$ 中。对每个 $n\ge1$，让其中一个回返段取指定元素，其余段取单位元，就知该子群的每个元素都有正质量。

**全支撑下的平均。** 在单位四元数上用弦距离，它在左右乘法下都不变。对实连续检验函数 $f$，定义

$$
(Tf)(x)=\int f(gx)\,d\nu(g),\qquad f_n=T^n f .
$$

借助 $H$ 作上述等同后，$f_n(1)=\mathbb E f(U_n)$。由等距性和积分，每个 $f_n$ 都可用 $f$ 的连续模控制。由左不变性和有界函数的积分换序，每个 $f_n$ 的 Haar 积分均为 $\int f\,dm_H$。在紧群上取 $M_n=\max f_n$ 和 $m_n=\min f_n$。由平均得 $M_{n+1}\le M_n$ 及 $m_{n+1}\ge m_n$。

给定 $\varepsilon>0$，取 $\delta>0$ 使距离小于 $\delta$ 时所有 $f_n$ 的值之差的绝对值均不超过 $\varepsilon$。每个半径 $\delta$ 的开球的 $\nu$ 质量都有共同下界 $c_\delta>0$。事实上，有限多个半径 $\delta/2$ 的开球即可覆盖全群。由第 3、4 节，每个小球都有正质量，取其中最小的质量为 $c_\delta$。包含给定球心的小球完全落在给定大球内。取 $f_n$ 的极小点 $y$。对任意 $x$，当 $g$ 在以 $yx^{-1}$ 为心、半径为 $\delta$ 的球内时，都有 $f_n(gx)\le m_n+\varepsilon$。若 $M_n-m_n\ge2\varepsilon$，则

$$
M_{n+1}\le (1-c_\delta)M_n+c_\delta(m_n+\varepsilon)\le M_n-c_\delta\varepsilon .
$$

振幅单调不增，且 $M_n\ge m_0$，故振幅最终小于 $2\varepsilon$。由于 $\varepsilon$ 任意，且共同积分介于两个极值之间，$f_n$ 一致收敛到该积分。对复检验函数分别处理实部和虚部即可。

**隐去标记。** 分别以 $\nu_{q,\ell}$ 和 $\nu_q^0$ 表示固定标记和诊断链的单段输运分布。对 $n\ge1$，诊断链给出 $(\nu_q^0)^{*n}$，持久标记过程给出

$$
\mathcal L_q(U_n)=\sum_{\ell\in\mathcal O}\pi_q(\ell)\,\nu_{q,\ell}^{*n}.
$$

这是因为标记只抽一次，且在给定每个标记后，回返时刻几乎必然有限。任取有限标记集 $J$，检验函数积分与 Haar 积分之差中，来自 $J$ 外的贡献绝对值至多为 $2\|f\|_\infty\sum_{\ell\notin J}\pi_q(\ell)$。在 $J$ 上，每项差都趋于零。先取上极限，再用有限集穷尽标记集，即得混合分布的弱收敛。无须矩条件或共同的收敛速度。

**有限次数。** 在每个有限次数，包括 $U_0=I_2$，可数子群 $H(\mathcal S_q)$ 都承载全部质量。它是 Borel 集，Haar 测度为零，因为由不变性，各单点质量相同，而在无限群上这一共同质量只能为零。用该集合检验，$\sup_B|\Pr(U_n\in B)-m_H(B)|$ 达到上界一。定理得证。

**附录 A. 高度与各地址的行和**

这里给出“Recovering the height law at one prescribed tilt”在带符号球面上的论证。Hurwitz 可逆元组成三个陪集 $Q_8 s_0^a$，$0\le a\le2$，其中 $Q_8$ 由带符号的坐标单位四元数组成，$s_0$ 如第 4 节所定义。直接相乘可知，$s_0$ 的共轭作用循环置换 $i,j,k$，$s_0^3=-1$，且 $s_0,s_0^2$ 都不是坐标单位四元数。因此三个陪集的并构成群，后两个陪集恰好穷尽十六个半整数单位四元数。相应的双侧作用至多有 $24^2/2=288$ 个元素，正逆两个方向的矩阵元分母均为二的幂，故保持分母中所有奇素数的指数。

写 $x=P/d$，则 $N(P)=d^2$，且 $P$ 为本原四元数，因为坐标若有公共素因子，它也会整除 $d$。若 $d$ 为偶数，考察模四的平方可知各坐标全为奇数，平方和模八等于四，故 $\nu_2(d)=1$。取各坐标为 $\pm1$ 的四元数 $B$ 代表模四的 $\bar P$。于是 $BP\equiv d^2\equiv0\bmod 4$，左乘 $B/2$ 后即可约去 $x$ 分母中的因子二。连同 $d$ 为奇数的情形，这证明了 $h(Gx)=d_0 3^m$。每个轨道可取分子各坐标绝对值不超过 $h$ 的代表，故高度为 $h$ 的状态至多有 $288(2h+1)^4$ 个。与 $\sum h^{-2}$ 比较得 $0<Z_0<\infty$。

记 $N=N(P)$，$j=\nu_3(N)=2m$，$g=Pb\bar P$。则

$$
s=(9N+\alpha\cdot g)/(12N),\qquad |g|^2=3N^2 .
$$

先暂时计入全部地址。若 $j=0$，则 $P$ 模三可逆，故 $g$ 模三非零而平方范数为零，三个坐标均非零。对每个 $b$，恰有与 $\pm g$ 同余的两个三元组同 $g$ 的点积被三整除。于是 $16$ 个地址满足 $e=0$，$48$ 个满足 $e=1$。将 $\alpha$ 变号使 $s$ 变为 $3/2-s$，把固定地址与重叠值为 $1/2$ 的地址一一配对。在 $1/2$ 处取双倍权重就能补回计数中的贡献，同时仍排除固定步。

若 $j\ge2$，如第 4 节那样左乘坐标单位四元数，将 $P$ 唯一的模三零坐标移到标量位置。这只使 $g$ 受到该单位四元数的共轭，在计数中置换左侧三元组。将所得的 $P$ 写成 $\delta+3B$，其中 $\delta\in\mathcal B$，$B$ 为整数四元数。若 $b\ne\pm\delta$，则 $g\equiv 2(\delta\cdot b)\delta\bmod 3$ 非零。若 $b=\delta$，首项为 $3\delta$，交叉项之和为 $9(B-\bar B)$，故 $g\equiv3\delta\bmod9$。取相反的 $b$ 即使之变号。令 $k=\mathbf1_{\{b=\pm\delta\}}$，则

$$
Y=g/3^k=t\delta+3X,\qquad t=\pm1,\quad X\in\mathbb Z^3,\qquad
\nu_3(|Y|^2)=1+2j-2k\ge3 .
$$

若 $\alpha\ne\pm\delta$，则其与 $Y$ 的点积为模三的单位。若 $\alpha=\pm\delta$，由 $0\equiv3+6t\,\delta\cdot X\bmod9$ 得 $\delta\cdot X\equiv t\bmod3$。因此 $\delta\cdot Y=3(t+\delta\cdot X)$ 的赋值为一。故 $\alpha\cdot g$ 的赋值就是左右两侧中等于 $\pm\delta$ 的侧数，严格小于 $j+2=\nu_3(9N)$。分母的赋值为 $j+1$。每侧有六种不对齐、两种对齐的选择，故在 $e=j+1,j,j-1$ 处分别有 $36,24,4$ 个地址，指数均为正，因而没有固定地址。$Q$ 上没有奇数层级。于是

$$
\sum_{a\ \mathrm{legal}}F(s_a(x))
=\begin{cases}
48/27+16(74/9)&j=0,\\
(36/27+24+4\cdot27)27^{-j}&j\ge2
\end{cases}
=(400/3)3^{-6m}.
$$

乘以 $c(x)$ 恰得 $\mu(x)$。

**附录 B. 可数集上的缩放**

这里给出“Preserving both marginals”和“Unique scaling and common weights for the native half-step flow”中的双边缘缩放论证。令 $J_{s\ell}=s^{z_\ell}$。分别用递增的非空有限集穷尽两个指标集，将 $r,p$ 的限制分别除以保留的质量 $R_n,P_n$。在每个有限矩形上，在满足这两个边缘分布的非负数组中极小化 $\sum X_{s\ell}\log(X_{s\ell}/J_{s\ell})$，约定零处取值为零。可行集闭且有界，包含两个边缘分布的正乘积数组，故此连续函数取得最小值。若极小点有零元，则朝乘积数组移动比例 $t\downarrow0$ 后，这些零元的贡献改变 $b t\log t+O(t)$，其中 $b>0$ 是它们在乘积数组中的总质量。其余正元的总变化为 $O(t)$，与极小性矛盾。在正极小点，对任意二行二列子矩形，沿两条对角线分别加减同一微量，正反两个方向均保持边缘分布。求导得 $\log(X/J)$ 的交错和为零，故逐元商的所有二阶子式都为零。

将极小数组在矩形外补零，对 $[0,1]$ 中的各项作对角选取，得到逐元收敛的子列。记其极限为 $T$。对任意有限列集 $V$，有

$$
0\le r_s-\sum_{\ell\in V}T_{s\ell}\le p(\mathcal O\setminus V).
$$

事实上，固定行的总质量最终为 $r_s/R_n$，该行在 $V$ 外的质量至多为 $p(\mathcal O\setminus V)/P_n$，且两项保留质量都趋于一。交换行列角色，对有限行集 $D$ 得 $0\le p_\ell-\sum_{s\in D}T_{s\ell}\le r(I\setminus D)$。穷尽两集合即得两个完整的边缘分布。每个固定子矩形最终都被纳入，且其中的 $J$ 元素均为正，故子式恒等式传递到 $U=T/J$。若有零元，则同行和同列各有一个正元，与对应的二阶子式为零矛盾。因此任取基准位置 $(u,v)$，由 $U_{s\ell}=U_{sv}U_{u\ell}/U_{uv}$ 即可得到有限正因子。只有一行或一列时同样成立。

若有另一缩放 $T'$，令 $x_s=A'_s/A_s$，$y_\ell=B_\ell/B'_\ell$，$\phi(t)=t/(1+t)$。则 $T'-T$ 的各项符号与 $x_s-y_\ell$ 相同，故

$$
\sum_{s,\ell}(T'_{s\ell}-T_{s\ell})(\phi(x_s)-\phi(y_\ell))=0
$$

是非负项之和。等式来自将第一部分按行求和、第二部分按列求和，换序由 $\phi$ 有界及 $\sum|T'-T|\le2$ 保证。严格单调性迫使处处有 $x_s=y_\ell$，所余自由度恰为一对互逆的常数倍。实际转移律始终采用完整数组。
:::

## 结论范围与来源

**若同时放宽零点高度截断，次序会影响结论。** 等权计入两种符号及解析重数，逐次重新标定。在每个非空有限截断及有限正增益下，每个入表标记仍让全部合法地址具有正概率。先取回返次数极限便得到 Haar 概率。先令截断趋于无穷，若 $T\kappa_T$ 趋于有限值，结论对每个有理源点仍成立。若 $T\kappa_T\to\infty$，则须按保留的重叠值混合[各支撑子群的 Haar 概率](appendix-h-native-zero-counting-limit.md#ou-native-zero-returns)。在 $q^\dagger=(1+4(i+j+k))/7$ 处，[重叠值为 $1/2$ 的六环](appendix-h-native-zero-counting-limit.md#ou-native-zero-cycle)有源点后验质量 $37/150$，回返输运始终落在 $\{I_2,-I_2\}$ 中。这使两个迭代极限不同。

本文给出指定制备方式下的书面证明，未声称已有对应的冻结版 Lean 验证。趋于无穷的是带符号回返的次数。证明没有给出统一收敛速率、固定实耗时间下的分布、不同链路的乘积 Haar 分布或完整规范群 $G_6$ 的动力学。端点比值沿回路相消为单位元，切空间平行输运则使用另一联络。出现项先验及增益的物理选择仍待解决。H.7.6 的四项第一性原理要求仍全部开放，涉及共同作用量对尺度与耦合的预言、三代手征粒子与局域相互作用测度、同一真空中的味动力学与质子保护，以及洛伦兹引力极限与宇宙学常数。

以下四项背景材料均引自 [*Omega Unification* 的固定版本 997331ffe7189f00fef256d96a6a73a7100a2ea0](https://github.com/the-omega-institute/trureturing-books/tree/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en)。

1. [H.7.1、H.7.2 及 H.7.5–6](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md) 给出概率律、弱相互作用词、回路例子与物理范围。
2. [Paths, Clocks, and Stationary Laws after Halving the Factors of a Native Gate](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-a-native-factor-halving.md) 的“From the generated group to legal words”给出合法指令对的方法及两条轴，“Recovering the height law at one prescribed tilt”给出高度计数，“One zero for the entire path”给出零点前提，“Preserving both marginals”给出缩放的存在性。
3. [Unique scaling and common weights for the native half-step flow](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-h-native-weight-canonicality.md) 的“Which cells can gain mass with both margins fixed?”证明唯一性，“Back to the stationary path with one draw”给出后验分布。
4. [角窗口的比较](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-a-native-frame-return-tests.md#L273-L303) 讨论另行指定的标架随机游走。
