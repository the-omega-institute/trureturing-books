# 终端标量恢复与最小共同 Clairaut 校准带族

不知道字历史时，需要多少终端证据才能恢复未知转动的标量？ 下文的两个字在同一个固定物理种子上给出不同的提升标量幅值，却具有相同的原始整数终端、触发次数与重叠时钟。
对任意未知转动，虚部方向垂直的两个种子的配准终端在零噪声时精确恢复其标量幅值，并满足最优误差公式 (1)。 其离散特例使用在两个种子上都合法的字：对普遍合法的种子对，在不限制字长时，正噪声界是锐的上确界，而零噪声时仍可精确恢复。 后续的 Clairaut 测量还需要独立校准：在精确 Haar 模型中，要保证归一化误差不超过 $\varepsilon$，最小共同校准族包含 $(\log t+2\log(1/\varepsilon))/\log\sqrt2+O(1)$ 个带。

## 1. 读数与前提

全文令 $N(q)=q\bar q=\|q\|^2$，待恢复标量为单位提升 $q$ 的 $g=|\operatorname{Re}q|$，其作用是共轭。 终端不能辨别中心符号 $q\leftrightarrow-q$。
按时间顺序书写的字按反序相乘。 下文的群 $\mathcal D$ 使用实际固定 66 字母系统中的对角字母。

对任意未知共轭，单个归一化观测的全局极小极大标量误差半径为 $1/2$，包括零噪声情形。
对同一个任意未知转动，以虚部方向垂直、虚部半径为 $\rho_1,\rho_2>0$ 的两个种子观测，误差半径为
$$
 \mathcal R_{\rho_1,\rho_2}(\epsilon)
 =\frac12\min\{1,\epsilon\sqrt{\rho_1^{-2}+\rho_2^{-2}}\}.
 \tag{1}
$$
每个完整四元数报告允许任意不超过 $\epsilon$ 的环境欧氏误差。 离散回放要求同一个字在两个种子上都合法；对普遍合法的种子对，(1) 在不限制字长时给出正噪声下的锐上确界，而零噪声时可精确恢复。 在对 $\mathcal D$ 的所有字都严格合法的种子对中，最优半径为 $\frac12\min\{1,\sqrt3\epsilon\}$，由第 6 节的整数种子达到。
在 $0<\sqrt3\epsilon<1$ 时，取等必须要求方向垂直且两个半径均为 $\sqrt{2/3}$。

固定 $r>0$、$\lambda=\sqrt2$、$b=\log\lambda$、$0<\sigma<b/3$。
每个相位样本整体使用同一个配准轴内积 $c\in[-1,1]$。 等角准备、双探针恢复与独立整槽校准在标量误差 $\delta_1=o(t^{-1})$、$\delta_2=o(t^{-2})$ 和相对校准误差 $\eta=o(t^{-1})$ 下给出一致的确定性转移。
允许任意有限带指标集、在其外拒绝时，精确 Haar 模型的共同带数为
$$
 N(t,\varepsilon)=\frac{\log t+2\log(1/\varepsilon)}b+O_{r,\sigma}(1).
 \tag{2}
$$
该式对充分大的 $t$ 与 $0<\varepsilon\le\varepsilon_0(r,\sigma)$ 一致成立。 在冻结经典 RH 采样前提下，当 $t\le K/8$ 时，实测与精确读数在同一高度的归一化误差不超过 $\varepsilon+O_{r,\sigma}(\mathcal S(t,T))$，其中 $K,\mathcal S$ 见 (42)。
在冻结经典 RH 前提下，对同一批零点做精确删带时，只要 $C t/\log T\le\varepsilon\le\varepsilon_0$，最小带数也有式 (2) 的主项和有界余项。

本文引用两项固定来源，J《等时转动的相位尾律与双侧回放》和 A《固定正截边下的 Clairaut 联合尾与轴夹角公差》。 两项来源给出逐点 Clairaut 反演范数、固定回放与谱隙输入、紧致有限族几何，以及兼顾端点的采样估计。
这里需要的全部准备比较均在下文证明。

来源与固定修订：[A](https://github.com/the-omega-institute/trureturing-books/blob/a15b5197ce6fc69451e4f6048fcde44e324272e5/books/omega-unification/zh/appendix-g-clairaut-axis-tolerance.md)，修订 `a15b5197ce6fc69451e4f6048fcde44e324272e5`，用于精确一致定律 (7)、逐点范数比较 (8)、兼顾端点的采样与模估计 (12)–(14)，以及整槽校准、阈值转移与双侧回放 (37)–(44)；[J](https://github.com/the-omega-institute/trureturing-books/blob/a2544a7075f7669b439af513180394fe2bf31379/books/omega-unification/zh/appendix-g-clairaut-joint-readouts.md)，修订 `a2544a7075f7669b439af513180394fe2bf31379`，特别是 (14)–(15)；其逐点范数来源[观测代价](https://github.com/the-omega-institute/trureturing-books/blob/655218b082a692f65fec91cbd0229a21aa040e2a/books/omega-unification/en/appendix-g-clairaut-observed-cost.md)，修订 `655218b082a692f65fec91cbd0229a21aa040e2a`；[控制距离校准](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)，修订 `f4b2636c550001d7b381665eaaab85d245b481e0`，(14)–(16)、(55)–(56)；以及[锐高度 Landau 输入，C.1](https://github.com/the-omega-institute/trureturing-books/blob/1cbfdff43e234ea9a88f282c2a19e5a29ee67a61/books/omega-unification/en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)，修订 `1cbfdff43e234ea9a88f282c2a19e5a29ee67a61`。 所称[经典 RH 前提](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18) 固定于 `e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa`，仅在采样部分作为假设使用。
J 使用的谱隙定理是固定的 [Bourgain–Gamburd 输入，第 1 版](https://arxiv.org/abs/1108.6264v1)。 这些引用不作任何额外的形式验证断言。

## 2. 固定解码器与严格合法性

实际地址表由全部 64 个有序原生对和两个附加对角对组成：
$$
 \begin{aligned}
 h_\sigma&=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2,
       &&\sigma\in\{\pm1\}^3,\\
 (A_a,B_a;d_a)&=(2h_\sigma,2h_\tau;4),
       &&\sigma,\tau\in\{\pm1\}^3,\\
 (A_a,B_a;d_a)&=(2+i,2+i;5),(2-i,2-i;5),&
 P&=(2+i)/\sqrt5,\\
 \mathcal D&=\langle h_\sigma,P,P^{-1}\rangle\subset\mathrm{SU}(2).&&
 \end{aligned}
 \tag{3}
$$
每个地址的物理作用为 $z\mapsto A_az\bar B_a/d_a$。 对角地址的两因子相同，其作用为共轭。
原生对角转动是带符号置换矩阵，而
$$
 \operatorname{Ad}_P=
 \begin{pmatrix}1&0&0\\0&3/5&-4/5\\0&4/5&3/5\end{pmatrix}.
 \tag{4}
$$
故 $\mathcal D$ 中每个转动的矩阵元都属于 $\mathbb Z[1/5]$。

**标记构造。** 只要整数物理种子 $u_0$ 满足 $67\nmid N(u_0)$，每个有限指定字都从其依赖于字的编码输入执行并停机。

使用 J 的固定枚举 $a=0,\ldots,65$ 及其标记。
为使论证完整，标记构造使用模 $67$ 的四元数到矩阵同构：
$$
 i\mapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\quad
 j\mapsto\begin{pmatrix}1&20\\20&-1\end{pmatrix},\quad
 k\mapsto ij,\qquad
 \rho(X_a)=\begin{pmatrix}1&a\\0&0\end{pmatrix}.
 \tag{5}
$$
恒等式 $1+20^2\equiv-1\pmod{67}$ 验证四元数关系；四个基的像线性无关，共轭对应伴随矩阵。 一次选定整数提升，使 $m_a=N(X_a)$ 且 $v_{67}(m_a)=1$。
事实上，标记实部模 $67$ 为 $1/2$；必要时给该实部加上 $67$，就会使范数模 $67^2$ 改变一个非零的 $67$ 倍数。 固定规则为 $Q\mapsto A_aQ\bar X_a/m_a$，守卫要求四个坐标都可整除，按首个可整除规则触发。
对时间顺序地址 $a_0,\ldots,a_{n-1}$ 定义
$$
 \begin{aligned}
 Y_0&=u_0,&Y_{k+1}&=A_{a_k}Y_k\bar B_{a_k},\\
 S_n&=1,&S_k&=\bar B_{a_k}S_{k+1}X_{a_k},&Q_k&=Y_kS_k.
 \end{aligned}
 \tag{6}
$$
预定规则的分子恰为 $m_{a_k}Y_{k+1}S_{k+1}$，故完整分母整除。 每个 $Y_k$ 模 $67$ 可逆，因为其范数是 $N(u_0)$ 乘以 $4^2$ 和 $5^2$ 的幂。
展开 $S_k$，所有可逆的 $\bar B$ 因子位于左侧，标记乘积 $X_{a_{n-1}}\cdots X_{a_k}$ 位于右侧。 所示秩一标记矩阵的乘积等于最右标记，所以 $S_k$ 秩为一，核为 $\ker\rho(X_{a_k})$。
当 $a\ne a_k$ 时，$\operatorname{adj}\rho(X_a)$ 的像是该标记自己的另一个核，不会被 $S_k$ 消去。 因而候选分子模 $67$ 非零；由于 $67\mid m_a$，该守卫失败。
在 $Q_n=Y_n$ 处，可逆性使所有守卫都失败。 这证明了全部守卫、恰好 $n$ 次触发及停机，也包括空字。
输入 $Q_0=u_0S_0$ 依赖整个字，与物理种子 $u_0$ 不同。 固定因子的大小有界，所以输入和状态的位长均为 $O(n+1)$。$\square$

对含 $m$ 个原生字母、$n$ 个附加字母、提升为 $q$ 的对角字，(6) 给出
$$
 Y_{m+n}=4^m5^nqu_0\bar q,\qquad
 \frac{Y_{m+n}}{\|Y_{m+n}\|}=q\frac{u_0}{\|u_0\|}\bar q,
 \qquad q=\frac{A_{a_{m+n-1}}\cdots A_{a_0}}{\sqrt{\prod_kd_{a_k}}}.
 \tag{7}
$$
最后一个表达式可由字解码器得到，只有终端的观测者并不知道它。 被共轭物理种子保持不变的实部，并不是作用提升的标量。

对归一化种子 $s+\rho d$，$|d|=1$，绕轴 $a$ 转角 $\theta$ 后的重叠为
$$
 \langle s+\rho d,s+\rho Rd\rangle
 =1-\rho^2(1-\cos\theta)(1-(a\cdot d)^2).
 \tag{8}
$$
严格合法性要求每一步重叠都在 $(0,1)$ 内。 原生字母的 $\cos\theta=-1/2$，附加字母的 $\cos\theta=3/5$。
所以 $\rho^2<2/3$ 保证重叠为正。 重叠为一要求方向与某个原生符号三元组轴或 $i$ 轴平行。
转动后的整数虚向量仍为有理向量；若其平方长度 $D$ 与 $D/3$ 都不是有理数平方，就排除了这些平行情形。 对 $u=10+4i+2j+k$、$v_0=2+i-2j$、$w_0=4+3i+2j$，相应数值为
$$
 (N,D,\rho^2)=(121,21,21/121),\quad(9,5,5/9),\quad(29,13,13/29).
 \tag{9}
$$
这三个种子对 $\mathcal D$ 的每个字都严格合法，且范数均不被 $67$ 整除。

## 3. 等时钟的六十步歧义

::: {.theorem #thm-ou-clairaut-equal-clock-ambiguity title="等钟同终端与不同联合判定" status="written-proof" proof="pf-ou-clairaut-equal-clock-ambiguity" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4775"}
从物理种子 $u=10+4i+2j+k$ 出发，存在两个严格合法的 60 次触发字，它们具有相同的前 12 字母字、完全相同的原始整数终端、各 40 个原生地址与 20 个附加地址，以及相同的重叠负对数之和。
首标量为 $2/25$，合成标量分别为 $617/625$、$433/625$，两条后缀的转角都与第一段完全相同。 在腰半径 $1$、阈值 $2$、截边 $b/20$ 下，严格联合判定依次为 $0$、$1$；两组未知配准轴的内积依次为 $1$、$-143/207$。
:::

::: {.proof #pf-ou-clairaut-equal-clock-ambiguity}
两个物理实验均从 (9) 中的 $u$ 出发，各自使用标记构造中依赖于字的编码输入。 令 $U=(1+i+j+k)/2$、$V_0=(1+i-j+k)/2$，定义时间顺序字
$$
 \begin{aligned}
 R&=(P^{-1},V_0,U,U,P,U^{-1}),\\
 X&=(U^{-1},P,U,V_0^{-1},U^{-1},P^{-1}),\qquad T=R^{-1}X,\\
 r&=\frac{2+4i+2j+k}{5},\quad x=\frac{1+2i-2j-4k}{5},\quad
 p=x\bar r=\frac{2-6i+12j-21k}{25}.
 \end{aligned}
 \tag{10}
$$
这里 $R^{-1}X$ 表示先走 $R^{-1}$，再走 $X$，提升乘积为 $x\bar r$。 直接相乘时使用 $r=U^{-1}PU^2V_0P^{-1}$、$x=P^{-1}U^{-1}V_0^{-1}UPU^{-1}$。
各提升范数均为一；由于虚部平行，$ru\bar r=u$。 考虑
$$
 \begin{aligned}
 \mathcal A&=TT^{-1}RR^{-1}TT,&\mathcal B&=TT^{-1}RRTT,\\
 q_{\mathcal A}&=p^2=\frac{-617-24i+48j-84k}{625},&
 q_{\mathcal B}&=p^2r^2=\frac{433-344i-280j-80k}{625}.
 \end{aligned}
 \tag{11}
$$
每个 $R,X$ 含四个原生地址、两个附加地址；$T$ 分别含八个、四个。 故两个完整字长度均为 $60$，地址类别计数均为 $(40,20)$，且有共同的长度 $12$ 的首字 $T$。
两个中间字对都是从 $u$ 出发的物理回路，因此共同的最终物理状态为
$$
 p^2u\bar p^{\,2}
 =10+\frac{9764}{3125}i+\frac{44738}{15625}j+\frac{27241}{15625}k.
 \tag{12}
$$
完全相同的原始整数终端是 (12) 的 $4^{40}5^{20}$ 倍。 标记构造认证两个依赖于字的输入、全部触发和停机；(9) 认证严格合法性。

**时钟相等。** 每条边与其反向边有相同的重叠。
物理回路 $R$ 从 $u$ 出发又回到 $u$；从该处出发的 $R^{-1}$ 原路返回。 若其重叠乘积为 $\Omega_R$，则 $RR^{-1}$ 和 $RR$ 的重叠乘积均为 $\Omega_R^2$。
两个实验的初段 $TT^{-1}$ 与末段 $TT$ 路径相同。 故完整重叠乘积相同，负对数和 $\sum-\log\langle z_k,z_{k+1}\rangle$ 也相同。
这一相等性来自闭回路论证，不能仅由两个地址类别计数相等推出。

首提升为 $p$，实部为 $2/25$；后缀提升为
$$
 q_{2,\mathcal A}=p,\qquad
 q_{2,\mathcal B}=p^2r^2\bar p
 =\frac2{25}-\frac{986}{3125}i+\frac{988}{15625}j+\frac{14741}{15625}k.
 \tag{13}
$$
两者都是实部为 $2/25$ 的单位提升，所以各后缀的转角与第一段完全相同。 等角因子的非负标量为 $z$、配准轴内积为 $c$ 时，
$$
 \operatorname{Re}(q_2q_1)=z^2-(1-z^2)c.
 \tag{14}
$$
代入 (11)，得到 $c_{\mathcal A}=1$、$c_{\mathcal B}=-143/207$。 这是两组不同的未知配准，并非固定已知轴内积下的反例：若 $z,c$ 均已知，则 (14) 确定合成标量。

为核对严格判定，写 $-\log\zeta=(j-1)b+s$，在 $r=1$ 时使用
$$
 A_j(s)^2=1+\frac{a_j^2}{E-1},\qquad a_j=1+2^{j/2}/2,\qquad E=e^{2s}.
 \tag{15}
$$

| 标量 $\zeta$ | 带 $j$ | $E$ |
|---|---:|---:|
| $2/25$ | 8 | $625/512$ |
| $617/625$ | 1 | $390625/380689$ |
| $433/625$ | 2 | $390625/374978$ |

各项都满足 $1<E<5/4$，所以带指标如表所示。 当 $\sigma=b/20$ 时，截边条件恰为 $2<E^{20}<2^{19}$。
因为 $5/4<\sqrt2$，三行都满足上侧不等式。 第一行有 $E>6/5$ 且 $(6/5)^4>2$。
最后一行有 $E>26/25$ 且 $(26/25)^{20}>1+20/25+190/625>2$。 中间一行有 $E<33/32$，而 $20\log(33/32)<5/8<2/3<\log2$，所以仅它未通过下侧截边。
这里 $\log2>2/3$ 来自 $\log2=2\sum_{n\ge0}(1/3)^{2n+1}/(2n+1)$。 三行均有 $3(E-1)<3/4<a_j^2$，故都严格满足 $A_j(s)>2$。
于是首标量保留，第一个合成标量拒绝，第二个合成标量保留：两个联合判定为 $0,1$。
:::

## 4. 精确单种子可以编码什么

::: {.lemma #lem-ou-clairaut-single-seed-recovery title="单种子的精确恢复与尺度丢失" status="written-proof" proof="pf-ou-clairaut-single-seed-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Lemma 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4776"}
$v_0=2+i-2j$ 处的原始终端确定 $\mathcal D$ 中的转动及其提升标量幅值。
该处的归一化终端则不确定。 在 $w_0=4+3i+2j$ 处，归一化终端精确确定两者，但对任何正噪声都没有一致鲁棒性。
:::

::: {.proof #pf-ou-clairaut-single-seed-recovery}
每个字都可写成 $q=C/(2^m5^{n/2})$，其中 $N(C)=4^m5^n$。
由 (7)，$v_0$ 处相同的原始终端迫使尺度相同，再由素因子分解得原生与附加地址计数相同。 相对提升固定 $i-2j$，故其整数分子形如 $a+b(i-2j)$，并满足
$$
 a^2+5b^2=4^M5^{2L}.
 \tag{16}
$$
当 $M>0$ 时，模 $4$ 迫使 $a,b$ 都为偶数；除以 $4$ 后重复。 对剩余的正偶数次幂 $5$，模 $5$ 得 $5\mid a$，再模 $25$ 得 $5\mid b$。
反复除以 $25$，到达 $a^2+5b^2=1$，所以 $b=0$，相对提升为 $\pm1$。 利用终端范数与已知物理种子即可取得尺度，无须字历史或时钟。

丢弃尺度的精确七步反例使用 $A=(1-i+j-k)/2$、$B=(1-i+j+k)/2$：
$$
 \begin{aligned}
 &(U,U,U,U,U^{-1},U,U^{-1})&&\longmapsto -1,\\
 &(B,A,U^{-1},U^{-1},P,U,U)&&\longmapsto(-i+2j)/\sqrt5.
 \end{aligned}
 \tag{17}
$$
第一乘积为 $U^3=-1$；将第二字反序相乘即得所示纯虚提升。 两者都固定 $v_0$，都严格合法，并由标记构造停机。
原始终端分别为 $4^7v_0$ 与 $4^6\,5v_0$；归一化终端相同，但 $g$ 分别为 $1$、$0$。 这恰是 (16) 排除的奇数次幂 $5$ 的情形。

在 $w_0$ 处，归一化终端相等允许计数不同，但给出
$$
 a^2+13b^2=4^M5^N.
 \tag{18}
$$
与 $(3,2,0)$ 平行的整数虚向量具有整数系数 $b$，因为 $\gcd(3,2)=1$。 模 $4$ 再次消去所有 $4$ 的幂。
模 $5$ 时，$a^2=2b^2$ 迫使 $5\mid a,b$，因为 $2$ 不是平方剩余。 故正指数至少为二；反复除以 $25$。
末指数为奇数不可能，为偶数则最终到达 $a^2+13b^2=1$，得到 $b=0$。 这证明射影稳定子平凡，从而得到精确的离散恢复。

为证明所称不稳定性，先核对 $\mathcal D$ 的稠密性。 若 $P$ 有限阶，则 $2\operatorname{Re}P=4/\sqrt5$ 是代数整数，但其二次域范数为 $-16/5$。
故其幂的闭包是 $i$ 圆周子群。 由于 $Ui\bar U=j$，闭包也含 $j$ 圆周子群；这两个圆周由欧拉角分解生成 $\mathrm{SU}(2)$。
因此可以用字逼近绕 $\operatorname{Im}w_0$ 的半周转动。 这些字的标量趋于 $0$，归一化终端趋于不变的种子，而恒等转动的标量为 $1$。
对任意正噪声容限，中点报告使最坏误差半径任意接近 $1/2$；常数估计 $1/2$ 达到该半径。 零噪声时，刚证明的离散单射性给出半径 $0$。
若固定有限字长上限，则终端集合有限，不同相关终端之间有正间距；该界依赖于字长上限。$\square$
:::

## 5. 锐的双观测恢复

令 $R=\operatorname{Ad}_q$，在配准的归一化种子上观测
$$
 y_r=s_r+\rho_rRe_r+\xi_r\in\mathbb R^4,\qquad
 \|\xi_r\|\le\epsilon,\quad |e_r|=1.
 \tag{19}
$$
对 $\xi_r$ 不加归一化或切向条件。 两个探针作用同一个 $R$，在回放实现中即同一个未知字。
极小极大半径指对可测估计器取下确界，再对允许的全部转动与报告取绝对标量误差的上确界。

单个精确方向 $d\mapsto e$ 下，写 $q=a+v$，得到
$$
 d\cdot e=2a^2-1+2(v\cdot d)^2,\qquad
 0\le g\le h=\sqrt{(1+d\cdot e)/2}.
 \tag{20}
$$
其中每个值都可实现：当 $e\ne-d$ 时，$q_{\min}=(1-ed)/\sqrt{2(1+d\cdot e)}$ 把 $d$ 映到 $e$，标量为 $h$，虚部与 $d$ 垂直。 右乘 $\cos\beta+d\sin\beta$ 保持该像不变，而将标量改为 $h\cos\beta$。
若 $e=-d$，则只能有 $g=0$，由任意垂直轴上的半周转动实现。 上端点对应最小转角；当 $e\ne-d$ 时，零端点对应绕二者角平分线的半周转动，$e=d$ 时该轴就是 $d$。
故不变数据容许 $g=0,1$，即使无噪声也给出全局单观测半径 $1/2$。 这一连续结论与第 4 节的精确离散单射性并存。
在 $u$ 处，(10) 中精确稳定子的幂 $r^k$ 的标量可趋于零：若它有限阶，则有理数 $2\operatorname{Re}r=4/5$ 必须是整数。 在 $v_0$ 处，(17) 精确实现两个端点。

当 $e_1\perp e_2$ 时，直接的双列估计器为
$$
 X=[e_1,e_2],\qquad Z=[\operatorname{Im}y_1/\rho_1,\operatorname{Im}y_2/\rho_2],
 \qquad \widetilde g=\sigma_{\min}((X+Z)/2).
 \tag{21}
$$
选择符号使 $q=g+\sqrt{1-g^2}\,a$ 且 $g\ge0$。 轴角恒等式给出
$$
 \left(\frac{X+RX}{2}\right)^T\left(\frac{X+RX}{2}\right)
 =g^2I_2+(1-g^2)(X^Ta)(X^Ta)^T.
 \tag{22}
$$
附加项秩至多为一，故最小特征值为 $g^2$，也包括 $g=0,1$。 令 $H_\rho=\sqrt{\rho_1^{-2}+\rho_2^{-2}}$。
矩阵扰动的 Frobenius 范数至多为 $\epsilon H_\rho/2$，由奇异值变分不等式得到
$$
 |\widetilde g-g|\le\epsilon H_\rho/2.
 \tag{23}
$$
当 $\epsilon H_\rho<1$ 时截断到 $[0,1]$；饱和时改用常数 $1/2$。 这些连续运算给出可测估计器和 (1) 的上界。

为取得匹配下界，令 $h=1/H_\rho$，并取
$$
 a=(h/\rho_2)e_1+(h/\rho_1)e_2,\qquad
 q_0=a,\quad q_\Delta=\Delta+\sqrt{1-\Delta^2}\,a,\quad
 \Delta=\min\{1,\epsilon H_\rho\}.
 \tag{24}
$$
这是单位轴，且每个探针都有 $\rho_r|a\times e_r|=h$。 相对转动的半角正弦为 $\Delta$；每个探针的两个完整终端距离为 $2\Delta\rho_r|a\times e_r|=2\Delta/H_\rho\le2\epsilon$。
各终端对的中点同时符合两种假设，而其标量相差 $\Delta$。 任意估计器至少在一个假设上误差不小于 $\Delta/2$；这证明 (1)，且零噪声时半径为零。
对于无字长上限的合法离散字，正噪声时仍有相同上确界：先取严格小于端点的 $\Delta$，由稠密性逼近两个提升，保持严格中点余量，再令其趋于端点。 此论证不主张精确合成任意提升，也不对每个有限字长上限主张同一下界。
作为核对，$u/11,v_0/3$ 的虚部垂直，但半径为 $\sqrt{21}/11,\sqrt5/3$，给出 $H_\rho^2=794/105$。

## 6. 全局最优的合法探针

::: {.theorem #thm-ou-clairaut-optimal-terminal-pair title="普遍合法探针对的锐恢复界" status="written-proof" proof="pf-ou-clairaut-optimal-terminal-pair" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4777"}
对任意未知转动及 (19) 的报告，单观测的全局极小极大半径为 $1/2$，包括零噪声情形。若 $\rho_1,\rho_2>0$ 且虚部方向垂直，双观测半径由 (1) 给出。对普遍严格合法的种子对，正噪声时在无字长上限的离散字上取上确界，零噪声时两垂直探针精确恢复。
种子对
$$
 A_0=11+3i+13j+8k,\qquad B_0=11+15i-j-4k
 \tag{25}
$$
在 $\mathcal D$ 中对所有字都严格合法，。
在普遍严格合法的种子对中，(25) 达到最优半径 $\frac12\min\{1,\sqrt3\epsilon\}$。在 $0<\sqrt3\epsilon<1$ 时，取等当且仅当虚部方向垂直且两个半径均为 $\sqrt{2/3}$。
:::

::: {.proof #pf-ou-clairaut-optimal-terminal-pair}
两者范数均为 $363$，虚部平方长度均为 $242$，虚部内积为 $45-13-32=0$。
除以 $11\sqrt3$ 归一化，实部为 $1/\sqrt3$，半径为 $\sqrt{2/3}$。 由于 $67\nmid363$，标记构造对两个种子及与其配合使用的每个新字都证明回放与停机。

在此半径上，原生重叠为 $(d\cdot\sigma)^2/3$。 若其为零，清除转动后虚向量的一个 $5$ 的幂分母，并将符号吸收入 $X,Y,Z\in\mathbb Z$，得到
$$
 X+Y+Z=0,\qquad X^2+Y^2+Z^2=242\,5^{2n}.
 \tag{26}
$$
模 $11$ 得到 $X^2+XY+Y^2=0$。 此型在 $\mathbb F_{11}$ 上各向异性：一坐标为零时另一坐标也为零；否则比值会是非平凡三次单位根，与 $3\nmid10$ 矛盾（比值 $1$ 也不是根）。
所以 $X,Y,Z$ 模 $11$ 全为零。 但 (4) 中的每个转动及原生置换模 $11$ 可逆，两个初始虚向量模 $11$ 都不为零。
矛盾排除了零重叠。 原生重叠为一要求有理向量与符号三元组轴平行，而 $242/3$ 不是有理数平方，故不可能。
附加重叠至少为 $11/15>0$；等于一要求有理向量与 $i$ 轴平行，而 $242$ 不是有理数平方，故也不可能。 这同时证明了两个种子在每个前缀处的严格合法性。
式 (1) 给出半径 $\frac12\min\{1,\sqrt3\epsilon\}$。

每个归一化且对所有字合法的种子必须满足
$$
 0<\rho\le\sqrt{2/3}.
 \tag{27}
$$
纯实种子保持不动，因而不合法。 若 $\rho^2>2/3$，稠密性可把方向送到某个原生轴垂直平面的开邻域，下一原生重叠在 (8) 中便为负。
此前的字或者已经不合法，或者给出上述矛盾。

对任意竞争种子对，选择方向符号使 $e_1\cdot e_2\ge0$，并取单位角平分轴 $a$。这样的符号选择不改变实际探针方向的叉积长度。 写 $d=|e_1\cdot e_2|$，则
$$
 |a\times e_r|=\sqrt{(1-d)/2},\qquad
 h_a:=\max_r\rho_r|a\times e_r|\le\sqrt{(1-d)/3}\le1/\sqrt3.
 \tag{28}
$$
方向重合时取共同轴，故 $h_a=0$。 取两个提升 $a$ 和 $\Delta+\sqrt{1-\Delta^2}a$，其中 $\Delta=\min\{1,\epsilon/h_a\}$（$h_a=0$ 时取 $\Delta=1$），两个探针的终端间距均至多为 $2\epsilon$。
中点报告迫使半径至少为 $\Delta/2$，因此至少达到 (25) 所实现的半径；稠密性同样给出离散正噪声上确界。 若 $0<\sqrt3\epsilon<1$，非垂直种子对有 $d>0$，从而分离系数严格更小：$h_a<1/\sqrt3$，下界严格更大。
对垂直种子对，精确公式 (1) 与 (27) 给出 $H_\rho\ge\sqrt3$，取等当且仅当两个半径都最大。 这只在非零且未饱和区间证明了所述取等刻画。
饱和时标量值域本身使半径至多为 $1/2$，所以不主张最优设计的唯一性。$\square$
:::

## 7. 等角准备与触发代价

固定配准单位轴 $n_1,n_2$，内积为 $c$，并取一个满足 $vn_1\bar v=n_2$ 的传送提升 $v$。 对每个相位定义精确目标
$$
 \begin{aligned}
 z&=|\cos\pi x|,\quad \alpha=\arccos z,\quad
 q_a=z+\sqrt{1-z^2}\,n_a,\\
 q_2&=vq_1v^{-1},\qquad w_c(z)=|\operatorname{Re}(q_2q_1)|=|(1+c)z^2-c|.
 \end{aligned}
 \tag{29}
$$
两段物理转动的角度均为 $2\alpha$，在共同角速度下等时；总时长等于一次同轴 $4\alpha$ 转动。 特别地，$c=0$ 给出 $w=z^2$，$c=1$ 给出 $|2z^2-1|$，$c=-1$ 给出 $1$。
共同的 $c$ 指定目标族，并非从地址计数推得的轴内积。

由第 4 节，(3) 的有限生成集关于求逆封闭、元素为代数数且稠密生成。 应用 J 的固定谱隙输入：惰性平均算子在均值零 $L^2$ 上的范数至多为 $1-\kappa_0$。
$\mathrm{SU}(2)$ 中半径 $\delta$ 球的单位质量示性函数，其 $L^2$ 范数平方为 $O(\delta^{-3})$。 单位元附近与目标附近两个此类球在 $n$ 步后的相关量至少为
$$
 1-C\delta^{-3}(1-\kappa_0)^n.
 \tag{30}
$$
取 $n=O(1+\log(1/\delta))$ 即为正，从而得到距目标不超过 $2\delta$ 的字。 将球半径减半，就得到同阶字长的一致精度 $\delta$。
种子对 (25) 使所有这些对角字都合法，无须替换。

选取字提升 $W,V$，使 $\|W-q_1\|<\delta$、$\|V-v\|<\delta$。 单独回放并停机测量前缀 $W$，再回放时间顺序合成字
$$
 W,\ V^{-1},\ W,\ V\qquad\longmapsto\qquad VWV^{-1}W.
 \tag{31}
$$
其第二因子与第一因子 $W$ 精确共轭，所以实际实现的两个物理转角完全相等，也包括端点情形。 实际轴内积未必与目标 $c$ 精确相等；误差在提升层面控制为
$$
 \|VWV^{-1}-vq_1v^{-1}\|<3\delta,\qquad
 \|VWV^{-1}W-q_2q_1\|<4\delta.
 \tag{32}
$$
利用单位乘法保持范数，分别逐项替换三次、四次即可得到这些界。 取实部绝对值是 $1$-Lipschitz 的。
每个实验在两个种子上使用相同的字，并使用第 5–6 节的最优估计器。 若其环境终端误差分别不超过 $\epsilon_1,\epsilon_2$，则两个目标标量误差满足
$$
 \delta_1\le\delta+\tfrac12\min\{1,\sqrt3\epsilon_1\},\qquad
 \delta_2\le4\delta+\tfrac12\min\{1,\sqrt3\epsilon_2\}.
 \tag{33}
$$
计数包含四次分别执行，即两个种子的停机前缀与两个种子的完整字：
$$
 2|W|+2(2|W|+2|V|)=6|W|+4|V|.
 \tag{34}
$$
每次执行有自己的依赖于字的后缀编码，并由标记构造停机。 不能把合成字编码状态中的中间状态代替已停机的前缀终端。
该代价计算可实现的整数触发次数，位长随字长线性增长，不计字搜索和之后的整槽实验。 它既不是物理转动时长，也不是重叠负对数时钟的一致上界。

为保证准备可测，对一致字长界内的有限字表排序，选取第一个满足严格开逼近条件的字。 目标随相位连续变化，所以首次成功区域是 Borel 集；对固定传送只选一次 $V$。
奇异值与截断保持可测性；误差允许相关。 例如取 $\tau_t=t^{-2-\nu}$，$\nu>0$，令 $\delta=\tau_t/8$、$\epsilon_1,\epsilon_2\le\tau_t/\sqrt3$。
则 $\delta_1\le5\tau_t/8$、$\delta_2\le\tau_t$，且 (34) 为 $O_\nu(1+\log t)$。

## 8. 双尺度准备比较

现在给出使用这些恢复标量所需的确定性比较。 对 $0<\zeta<1$，写 $-\log\zeta=(j-1)b+s$，$0\le s<b$，并使用公开的逐点范数：
$$
 \begin{aligned}
 a_j&=1+\lambda^j/(2r),&A_j(s)&=\sqrt{1+a_j^2/(e^{2s}-1)},\\
 S_j(\tau)&=\tfrac12\log(1+a_j^2/(\tau^2-1)),&
 \Psi_\tau(\zeta)=1&\ \Longleftrightarrow\,
 \sigma<s<\min\{b-\sigma,S_j(\tau)\}.
 \end{aligned}
 \tag{35}
$$
令 $\Psi_\tau(0)=\Psi_\tau(1)=0$；所有取等情形均拒绝。 以 $J_c(t)$ 表示 $\Psi_t(z)\Psi_t(w_c(z))$ 的 Haar 均值。
报告 $\widehat z,\widehat w\in[0,1]$ 可以可测地依赖相位，其误差允许任意相关，但须满足
$$
 |\widehat z-z|\le\delta_1,\qquad |\widehat w-w|\le\delta_2,\qquad
 e_1=t\delta_1,\quad e_2=t^2\delta_2,\quad
 \ell(e)=e\log(\mathrm e/e),\quad\ell(0)=0.
 \tag{36}
$$
相应的 Haar 均值记为 $\widehat J_c(t)$。
经验均值 $J_{T,c}(t),\widehat J_{T,c}(t)$ 在 $x_\gamma=\{\gamma\log2/(2\pi)\}$ 处平均各自的判定，范围为 $0<\gamma\le T$，按解析重数计数并除以总数 $N(T)$。其估计以冻结经典 RH 采样前提为假设。

::: {.theorem #thm-ou-clairaut-two-scale-transfer title="严格联合判定的双尺度比较" status="written-proof" proof="pf-ou-clairaut-two-scale-transfer" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4778"}
当 $t$ 充分大、$0\le e_1,e_2\le1/4$ 时，对 $c$ 与所有上述报告一致地有
$$
 t|\widehat J_c(t)-J_c(t)|\le C_{r,\sigma}\{\ell(e_1)+\sqrt{e_2}\}.
 \tag{37}
$$
在采样前提下，当 $t\le K/4$ 时，同一高度的经验频率比较为
$$
 t|\widehat J_{T,c}(t)-J_{T,c}(t)|
 \le C_{r,\sigma}\{\ell(e_1)+\sqrt{e_2}+\mathcal S(t,T)\}.
 \tag{38}
$$
两结论也适用于共同阈值 $\tau\in[t/2,2t]$，此时使用可比的缩放误差和相应的移位高度条件。
:::

::: {.proof #pf-ou-clairaut-two-scale-transfer}
**支撑与端点。** 对 $\zeta=\lambda^{1-j}e^{-s}$，定义
$$
 g(s)=\frac{\lambda e^{-s}}{2r\sqrt{e^{2s}-1}},\quad
 g_*=g(b-\sigma),\quad G=g(\sigma),\quad
 C_\sigma=\sqrt{1+(e^{2\sigma}-1)^{-1}}.
 \tag{39}
$$
精确范数恒等式与二维三角不等式给出
$$
 A\zeta=\sqrt{\zeta^2+\frac{(\zeta+\lambda e^{-s}/(2r))^2}{e^{2s}-1}},
 \qquad g_*\le g(s)\le A\zeta\le g(s)+C_\sigma\zeta\le G+C_\sigma\zeta.
 \tag{40}
$$
故接受的标量至多为 $C/t$。 只要任一联合判定接受，$u=tz$ 就处于固定区间 $[0,U_0]$，这里已计入首标量误差容限。
在此区间，$u$ 的归一化 Haar 密度为 $2/(\pi\sqrt{1-u^2/t^2})$，上下均有正常数界。 由 (35)，每个带最多有一个接受标量区间。
其端点包括阈值端点，在每个乘法区间 $[a,\lambda a)$ 内的点数一致有界，不依赖阈值。 判定不一致意味着实际标量到报告标量的线段碰到某个此类端点或聚点零。
用闭邻域覆盖，严格端点上的情形也被计入。

第一尺度使用 $u$ 坐标下的端点。 所有不超过 $4e_1$ 的中心合并为 $[0,5e_1]$。
有界 $u$ 范围内，其余相关中心共 $O(1+\log(1/e_1))$ 个。 它们的闭 $e_1$ 邻域总长为 $O(\ell(e_1))$；当 $e_1=0$ 时，首标量不会造成判定不一致。

第二尺度令
$$
 W=t^2w=|a u^2-d|,\qquad a=1+c,\quad d=t^2c,\quad B=|d|.
 \tag{41}
$$
若 $|c|>1/2$，在 $u\le U_0$ 上两个第二报告都与零保持正距离，$t$ 充分大时均被拒绝。 其余情形有 $a\ge1/2$。
在至多两个单调逆分支上，$a u^2=d\pm W\ge0$。 因为 $|d\pm W|\ge|W-B|$，逆像长度受 $C|W-B|^{-1/2}\,dW$ 控制，其平方根端点奇性可积。
令 $e=e_2>0$。 中心不超过 $4e$ 的邻域合并为 $[0,5e]$，对任意 $B$，此核在其上的积分均为 $O(\sqrt e)$。
位于 $[B/2,2B]$ 的 $O(1)$ 个中心，每个贡献 $O(\sqrt e)$。 对 $4e<s<B/2$ 的中心，其邻域与 $B$ 的距离至少为 $3B/8$。
这些中心的总贡献至多为 $Ce(1+\log(B/e))/\sqrt B=O(\sqrt e)$；存在此类中心时必有 $B>8e$。 对 $s>2B$，贡献为 $O(e/\sqrt s)$；从 $4e$ 以上的乘法带开始作几何求和，得到 $O(\sqrt e)$。
$B=0$ 时略去空类，同一论证仍成立。 $e_2=0$ 时第二标量不会造成判定不一致。
结合有界密度即证明 (37)。

**兼顾端点的经验覆盖。** 写
$$
 L=\log T,\quad K=\left\lfloor\frac L{4\log6}\right\rfloor,\quad
 E_T=T^{-3/4}L,\qquad
 \mathcal S(t,T)=\frac tK\log\frac{\mathrm eK}{t}+L^{-1}+KE_T.
 \tag{42}
$$
取 $q_1=\max(e_1,t/K)$、$q_2=\max(e_2,(t/K)^2)$。 将第一尺度小于 $4q_1$ 的端点中心合并到 $u$ 中的 $[0,5q_1]$，将第二尺度小于 $4q_2$ 的端点中心合并到 $W$ 中的 $[0,5q_2]$。
其余中心保留原邻域宽度 $e_i$。 由第二低端的同一逆平方根界，任何扩张给总 $u$ 长度增加的量为 $O(t/K)$。
覆盖的归一化 Haar 质量为 $O(\ell(e_1)+\sqrt{e_2}+t/K)$。 剩余第一尺度区间有 $O(1+\log(K/t))$ 个。
第二尺度若 $B=O(1+U_0^2)$，则相关中心位于 $4q_2$ 与某个固定常数之间。 若 $B$ 更大，则中心位于 $[B/2,2B]$，仅有 $O(1)$ 个。
每个第二尺度区间在 $u$ 中至多有两个逆像区间，通过 $u=t|\cos\pi x|$ 返回相位时区间数至多再加倍。 所以覆盖为 $M=O_{r,\sigma}(1+\log(K/t))$ 个相位区间的并，与噪声判定集合的形状无关。

使用公开 A，(12)–(14) 中兼顾端点的 $K$ 次区间上逼近三角多项式。 此覆盖有非负上逼近多项式，其积分超额为 $O(M/K)$，$L^1$ 范数为 $O((\ell(e_1)+\sqrt{e_2}+t/K)/t+M/K)$。
在所称经典 RH 前提下，使用的模态输入为
$$
 \frac1{N(T)}\sum_{0<\gamma\le T}e^{2\pi i l x_\gamma}
 =-\frac{T\log2}{2\pi N(T)}2^{-|l|/2}+O(E_T),\quad
 0<|l|\le K,\qquad x_\gamma=\{\gamma\log2/(2\pi)\}.
 \tag{43}
$$
零点按解析重数计数，采用包含上端点的截断 $0<\gamma\le T$。 变底数的锐高度 Landau 估计提供一致余项；仅有固定底数的极限并不足够。
因为 $N(T)\asymp T\log T$，主项绝对值之和为 $O(L^{-1})$。 上逼近多项式的每个系数都受其 $L^1$ 范数控制，所以对经验测度积分增加的量为该范数乘以 $O(L^{-1}+KE_T)$。
乘以 $t$ 后即得 (38)，因为 $tM/K$ 与 $\mathcal S$ 的第一项同阶，所有归一化范数都一致有界。 上逼近多项式逐点控制闭区间；没有把经验端点以 Haar 测度为零为由忽略。$\square$
:::

本文只使用这些准备误差模的充分性。 特别地，(34) 后的显式预算给出 $e_1\le t^{-1-\nu}$、$e_2\le t^{-\nu}$，以及 $\ell(e_1)+\sqrt{e_2}=O_\nu(t^{-\nu/2})$。

## 9. 独立整槽校准与转移

两个终端探针恢复标量，并不测量 Clairaut 反演范数。 在闭截边带的有限并上，公开的紧致族几何提供共同正前缀与张成菜单。
动量区间为
$$
 P_{j,\sigma}=[f_je^{\sigma-b},f_je^{-\sigma}]
 =[r\lambda^{-j}e^\sigma/\sqrt2,r\lambda^{-j}e^{-\sigma}],\qquad f_j=r\lambda^{-j}.
 \tag{44}
$$
对正向整槽 $g_i$ 及其逆向，从同一个已校准的经向单位探针 $\xi$ 出发，使用
$$
 \frac{\pi(g_i)\xi-\pi(g_i^{-1})\xi}{2\sin h}=K_i\xi,\qquad
 \langle(w\wedge v)\xi,(w\wedge v')\xi\rangle
 =\langle w,\xi\rangle^2\langle v,v'\rangle+\langle v,\xi\rangle\langle v',\xi\rangle.
 \tag{45}
$$
这里楔积中的 $w$ 表示单位几何轴，与标量 $w_c(z)$ 分别使用。 在 $v\perp w$ 上，奇异值为 $1$ 和 $|\langle w,\xi\rangle|$，后者在其余方向重复。
正交的共同前缀保持这一 Gram 计算。 将列矩阵乘以 $G_D^{-1/2}$，再取最小奇异值的倒数，得到 $A_D$。
公开的一致小尺度展开给出每个此类紧致有限族上 $A_D/A\to1$。 先选几何尺度 $D$，使误差达到指定共同相对界 $\eta$ 的一半以内。
再在这个固定有限族上选择解码向量精度 $\delta_{\rm cal}$，使剩余一半由下式保证：
$$
 B_D=\frac{\sqrt3\,\delta_{\rm cal}\|G_D^{-1/2}\|}{|\sin h|},\qquad
 p=A_DB_D<1,\qquad
 \left|\frac{\widehat A}{A_D}-1\right|\le\frac p{1-p}.
 \tag{46}
$$
事实上 $s_{\min}=1/A_D$ 的变化至多为 $B_D$；取倒数即得最后一个不等式。 在 $0<\eta\le1$ 时，取 $\eta_{\rm geom}\le\eta/4$、$p/(1-p)\le\eta/4$，则相乘后的相对误差小于 $\eta$。
所有上确界同时涵盖两个保留探针族，包括扰动后仍保留的标量。 先固定 $D$ 后，有限性与紧致性允许统一选择向量精度。
这是充分的扰动界，并非必要条件。 整槽角 $h$ 与菜单 Gram 矩阵 $G_D$ 需要物理校准，地址计数并不提供它们。

若报告标量处有共同相对界 $|\widehat A/A-1|\le\eta<1$，实测事件被以下精确范数事件夹住：
$$
 \tau_+=t/(1-\eta),\qquad \tau_-=t/(1+\eta),\qquad
 \widehat E_{\tau_+}\subset E_{\rm measured}\subset\widehat E_{\tau_-}.
 \tag{47}
$$
当 $\eta\le1/2$ 时，精确阈值条带的归一化 Haar 质量为
$$
 O_{r,\sigma}(\eta+\sqrt{t\eta}).
 \tag{48}
$$
为验证此式，在截边内且 $A\asymp t$ 时，$|d\log A/ds|$ 有正常数上下界。 第一阈值条带的 $s$ 宽为 $O(\eta)$，通过几何带求和，总 $u$ 长度为 $O(\eta)$。
对第一尾支撑上的第二条带，由 (40) 得 $w\asymp1/t$，而 $z=O(1/t)$，因此 $|c|\asymp1/t$。 当 $u$ 在有界区间变化时，其对数仅变化 $O(1/t)$，故仅有 $O(1)$ 个第二带参与。
每个条带的 $w$ 宽为 $O(\eta/t)$，所以 $u^2$ 宽为 $O(t\eta)$，$u$ 长为 $O(\sqrt{t\eta})$，也包括零点位于端点的情形。 A，(12)–(14) 中相同的区间截断与公开上逼近多项式适用于任意一组可比双阈值。
它们给出经验条带界，附加 $O(\mathcal S(t,T))$，不引入 $1/t$ 的模型替换误差。

对 (47) 两侧应用双尺度比较 (37)–(38)。 所有移位假设必须同时成立：
$$
 e_1\le(1-\eta)/4,\qquad e_2\le(1-\eta)^2/4,\qquad
 t/(1-\eta)\le K/4.
 \tag{49}
$$
条件 $t\le K/8$、$\eta\le1/2$ 保证最后一项及阈值可比；前两项则显式检查缩放后的标量误差。 归一化 Haar 比较受 $C_{r,\sigma}(\ell(e_1)+\sqrt{e_2}+\eta+\sqrt{t\eta})$ 控制。
同一高度的经验比较另加 $O_{r,\sigma}(\mathcal S)$。 因此 $e_1,e_2\to0$、$t\eta\to0$、$t=o(\log T)$ 是充分条件。

将该比较联系到此前的精确律时，必须保留其精确第二探针。 令 $R_\sigma(s)=\mathbf1_{\{\sigma<s<b-\sigma\}}$、$U=2G+1$，并定义
$$
 \begin{aligned}
 s_v(u)&=b\{(v-\log u)/b\},\qquad
 m_v(u)=R_\sigma(s_v(u))\mathbf1_{\{u<g(s_v(u))\}},\\
 \mathcal K_{t,c}(v)&=\frac2\pi\int_0^U m_v(u)
 \Psi_t\!\left(\left|(1+c)u^2/t^2-c\right|\right)\,du.
 \end{aligned}
 \tag{50}
$$
非保留余数先置为零，再求值 $g$。 公开定律 A，(7) 对共同配准参数 $c$ 一致给出
$$
 tJ_c(t)=\mathcal K_{t,c}(\log t)+O_{r,\sigma}(t^{-1}),\qquad
 tJ_{T,c}(t)=\mathcal K_{t,c}(\log t)+O_{r,\sigma}(t^{-1}+\mathcal S(t,T)).
 \tag{51}
$$
其中 $1/t$ 来自将精确第一事件替换为缩放模型，不来自同一高度的测量比较。 式 (50) 没有去掉第二严格阈值、截边、抵消零点或反演范数的低阶项。
一致性允许 $c$ 依赖于高度，但要求每个样本内使用同一个 $c$，不能对每个零点单独指定。

## 10. 最小共同校准带族

有限集 $F\subset\mathbb N_{>0}$ 由两个读数、所有相位及每个配准 $c$ 共同使用。 在 $F$ 的指标上使用同一个严格判定 (35)，在其外拒绝。
精确标量与范数下的 Haar 均值记为 $J_c^F(t)$，定义
$$
 N(t,\varepsilon)=\min\{|F|:\ \sup_{-1\le c\le1}t(J_c(t)-J_c^F(t))\le\varepsilon\}.
 \tag{52}
$$
允许该集合有空缺。 其下界不适用于用其他方法计算遗漏带的设备，也不适用于获知 $c$ 后才选取带集合的设备。

在冻结经典 RH 前提下，令 $J^F_{T,c}(t)$ 为同一批 $0<\gamma\le T$ 的相位上按解析重数归一化的精确删带频率。沿用 (35) 的严格判定和 (52) 的共同带集约定，定义
$$
 N_T(t,\varepsilon)=\min\{|F|:\ \sup_{-1\le c\le1}t(J_{T,c}(t)-J^F_{T,c}(t))\le\varepsilon\}.
 \tag{65}
$$

::: {.theorem #thm-ou-clairaut-common-band-count title="Haar 与有限高度样本的最小共同带数" status="written-proof" proof="pf-ou-clairaut-common-band-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/4779"}
式 (2) 对充分大的 $t$ 和 $0<\varepsilon\le\varepsilon_0(r,\sigma)$ 一致成立。
同样大小的带集也支持归一化 Haar 误差至多 $\varepsilon$ 的实测判定，只要每个标量误差至多为 $\kappa\varepsilon^2/t^2$，共同相对范数误差至多为 $\kappa\varepsilon^2/t$，其中 $\kappa=\kappa(r,\sigma)>0$ 为充分小的固定常数。 在冻结经典 RH 前提下且 $t\le K/8$ 时，同一高度的实测经验误差上界为 $\varepsilon+O_{r,\sigma}(\mathcal S(t,T))$。
另有常数 $C>0$，只依赖 $r,\sigma$。对充分大的 $t,T$ 和 $Ct/\log T\le\varepsilon\le\varepsilon_0$，一致地有
$$
 N_T(t,\varepsilon)=\frac{\log t+2\log(1/\varepsilon)}b+O_{r,\sigma}(1).
 \tag{66}
$$
:::

::: {.proof #pf-ou-clairaut-common-band-count}
**上界。** 令
$$
 H=4(G+1),\qquad d=\kappa\varepsilon^2/t^2,\qquad
 F=\{j:[\lambda^{-j},\lambda^{1-j}]\cap[d,H/t]\ne\varnothing\}.
 \tag{53}
$$
由 (40)，在截边内且 $\zeta>H/t$ 时，$t$ 充分大便有范数小于 $t/2$。 即使相对高估 $1/2$，该报告仍不能被接受。
对大于 $H/t$ 的报告拒绝；对小于 $d$ 的报告，在施行严格判定前改为零。 其余报告位于 $F$ 中的带；各闭截边范围紧致地包含在开带中，组成第 9 节所需的有限族。此实测程序的均值记为 $\widehat J_c^F$，经验均值记为 $\widehat J_{T,c}^F$。
指标数为
$$
 |F|=\frac{\log(H/(td))}b+O(1)
 =\frac{\log t+2\log(1/\varepsilon)}b+O_{r,\sigma}(1).
 \tag{54}
$$
把低端报告改为零，使每个标量误差界至多增加 $d$。 所以可以取
$$
 e_1=2\kappa\varepsilon^2/t,\qquad e_2=2\kappa\varepsilon^2,\qquad
 \eta=\kappa\varepsilon^2/t.
 \tag{55}
$$
先取 $\varepsilon_0\le1$，再取充分小的 $\kappa$。 对所有充分大的 $t$，(55) 给出 $\eta\le1/2$、$e_1\le(1-\eta)/4$、$e_2\le(1-\eta)^2/4$；$t\le K/8$ 则给出 (49) 的移位高度界。
归一化误差至多为常数乘以
$$
 \ell(e_1)+\sqrt{e_2}+\eta+\sqrt{t\eta}\le\varepsilon,
 \tag{56}
$$
这里使用 $0<x\le1$ 时的 $x\log(\mathrm e/x)\le2\sqrt x$，并令 $\kappa$ 充分小。 因此第 8–9 节给出 $t|\widehat J_c^F-J_c|\le\varepsilon$，以及同一高度的 $t|\widehat J_{T,c}^F-J_{T,c}|\le\varepsilon+C_{r,\sigma}\mathcal S(t,T)$；无须对噪声报告集合计数区间。
在精确读数下，这一截止程序的接受事件包含于仅使用 $F$ 的接受事件。 故它的损失控制 $F$ 的损失，证明了 (52) 的精确上界。

实现时先在整个紧致有限族上选择 $D$，再按 (46) 选择 $\delta_{\rm cal}$，达到 (55)。 在 (33) 中取提升精度 $d/8$、每个终端噪声界至多 $d/\sqrt3$。
则两个标量误差都至多为 $d$，每相位的准备代价为 $O_{r,\sigma}(1+\log t+\log(1/\varepsilon))$ 次触发，不含校准与字搜索。 当 $\varepsilon=t^{-\nu/2}$ 时，带数为 $(1+\nu)\log t/b+O_{r,\sigma}(1)$，准备误差阶为 $O(t^{-\nu/2})$。
将实测的同一高度上界与 (51) 合并，得到
$$
 t\widehat J_{T,c}^{F}(t)=\mathcal K_{t,c}(\log t)
 +O_{r,\sigma}(\varepsilon+t^{-1}+\mathcal S(t,T)).
 \tag{57}
$$
这里的 $t^{-1}$ 仅来自 (51) 的精确尾律。式 (57) 给出实测误差上界。

**任意有限集的下界。** 令
$$
 m_j=\lambda^{1-j}e^{-b/2}.
 \tag{58}
$$
若遗漏带 $j$，第二标量位于该带的每个精确接受相位都会丢失，不论 $F$ 的其他指标如何选取。 因为精确限制事件是原事件的子集，其他带不能补偿这种损失。
$z$ 的 Haar 密度为 $2/(\pi\sqrt{1-z^2})\ge2/\pi$。 先取
$$
 t^{-2}\le m_j\le g_* /(2t),\qquad c=-m_j,\qquad
 w=m_j+(1-m_j)z^2.
 \tag{59}
$$
固定 $a>0$，使 $a<g_*$ 且 $a^2<b/2-\sigma$。 在 $a/(\lambda t)<z<a/t$ 上，
$$
 0\le\log(w/m_j)\le z^2/m_j\le a^2.
 \tag{60}
$$
所以 $w$ 始终位于带 $j$ 的严格截边内，且对大 $t$ 有 $w\le g_* /(2t)+a^2/t^2<g_*/t$。 同时 $z<g_*/t$；由 (40)，只要各自截边成立，两个阈值条件自动成立。
跨越这一第一壳层时，$-\log z$ 恰好走完周期 $b$，其中截边长度恰为 $b-2\sigma$，与起始余数无关。 由于 $|dz|=z|d\log z|$，遗漏 $j$ 至少损失归一化质量
$$
 C_0=\frac{2a}{\pi\lambda}(b-2\sigma)>0.
 \tag{61}
$$
取 $\varepsilon_0<C_0$，(59) 内每个指标都必须保留。 这些指标共有 $\log t/b+O_{r,\sigma}(1)$ 个。
每个见证在整个样本中只用一个共同的 $c$；不同遗漏指标可以用不同 $c$ 检验同一个通用集合。

对更小尺度，固定 $0<q<1$，使 $\sqrt{qe^{b/2}}<g_*$。 当 $m_j\le q/t^2$ 时取 $c=0$，所以 $w=z^2$，并写
$$
 -\log w=(j-1)b+s,\qquad
 z=\sqrt{m_j}e^{(b/2-s)/2},\qquad
 -\log z=\tfrac12((j-1)b+s).
 \tag{62}
$$
对大 $t$ 仍有 $z<g_*/t$、$w<g_*/t$，故两个阈值在截边内自动成立。 若 $j-1$ 为偶数，则在 $2\sigma<s<b-\sigma$ 上两个截边均成立。
若 $j-1$ 为奇数，则在 $\sigma<s<b-2\sigma$ 上均成立。 两个区间的正长度都是 $b-3\sigma$；这里实质使用了 $\sigma<b/3$。
因为 $|dz|=(z/2)ds$ 且 $z\ge e^{-b/4}\sqrt{m_j}$，遗漏 $j$ 至少损失归一化质量
$$
 C_*t\sqrt{m_j},\qquad C_*=\frac{e^{-b/4}(b-3\sigma)}\pi>0.
 \tag{63}
$$
因此，每个满足
$$
 \frac{4\varepsilon^2}{C_*^2t^2}\le m_j\le\frac q{t^2}
 \tag{64}
$$
的指标都必须保留，因为遗漏将损失至少 $2\varepsilon$。 减小 $\varepsilon_0$，使该范围非空。
该范围与 (59) 不交，包含 $2\log(1/\varepsilon)/b+O_{r,\sigma}(1)$ 个指标，因为相邻 $\log m_j$ 相差 $b$。 两个范围之间的有界空隙只涉及 $O_{r,\sigma}(1)$ 个指标。
将两个强制计数相加，即使 $F$ 不连续也得到 (2)。

**有限高度的精确删带。** 由 [A 的区间估计](https://github.com/the-omega-institute/trureturing-books/blob/a15b5197ce6fc69451e4f6048fcde44e324272e5/books/omega-unification/en/appendix-g-clairaut-axis-tolerance.md#L538)，任一开圆弧的经验质量与长度之差为 $O(1/\log T)$，对端点一致。次数 $K$ 的单侧三角多项式逐点控制开区间，误差为 $O(K^{-1}+L^{-1}+KE_T)$，见 (42)–(43)。用递减的开弧逼近闭弧，亦得闭弧及单点的界。有限个区间可先分成互不相交的区间再求和，端点即使有样本原子也计入。$z=|\cos\pi x|$ 在半周两侧各自单调，故每个 $z$ 区间至多对应两个相位区间。

取 (53) 的 $F$。由 (40)，两个被接受的标量均不超过 $H/t$。若精确判定因删带而丢失，则必落在
$$
 \{z\le d\}\ \cup\ \{z\le H/t,\ w_c(z)\le d\}.
 \tag{67}
$$
第一部分在 $z$ 中的长度为 $d$。当 $|c|>1/2$ 时，$w_c(z)\ge |c|-2H^2/t^2>d$，第二部分为空。否则 $1+c\ge1/2$，故 $z^2$ 落在长至多 $4d$ 的单一区间内，其非负平方根原像长至多 $2\sqrt d$，包括接触零点的情形。由 (61) 前的密度公式，在 $[0,H/t]$ 上密度有界。至多四个相位区间的覆盖给出
$$
 \sup_c t(J_{T,c}-J^F_{T,c})\le C_1\sqrt\kappa\,\varepsilon+C_2t/\log T.
 \tag{68}
$$
先取足够小的 $\kappa$，再取足够大的 $C$，使两项各不超过 $\varepsilon/2$。由 (54) 即得上界。

下界只需转移每一条漏带的见证。对 (59)，第一标量的对数区间恰跨一个周期，严格截边至多留下两个区间，故 (60)–(61) 的见证至多占四个相位区间。漏带的归一化经验损失至少 $C_0-C_3t/\log T$。取 $\varepsilon_0\le C_0/4$ 并增大 $C$，使此量严格大于 $\varepsilon$。对 (64)，(62) 的每个奇偶情形各用一个 $s$ 区间，故至多两个相位区间。由 (63)，损失至少 $2\varepsilon-C_4t/\log T>\varepsilon$，只需 $C>C_4$。这些常数均可只依赖 $r,\sigma$。对每个漏带，所选的 $c$ 在全样本上固定。删带只会减少接受事件，故两个互不相交的强制范围仍须全部保留。相加即得 (66)。$\square$
:::

有限高度计数只比较同一样本上两种精确判定。实测误差仍按 (55)–(57) 控制，整槽几何校准独立于终端读数。
