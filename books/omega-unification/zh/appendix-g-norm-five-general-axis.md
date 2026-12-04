# 一般轴的范数五 Hopf 碰撞 {#ou-general-axis-norm-five}

同一个有向读数何时开始遮去不同的范数五字？[坐标轴的尾字分类](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers)给出了 $i$ 轴的答案。本原整数轴的平方长度决定稳定子是否平凡、最短正稳定字长，以及每个固定深度的碰撞数。构造稳定字时还要用到轴向量本身。决定字长的算术量是带模二条件的素理想周期；普通理想类阶可能少算一倍。

`MODEL` 固定非零本原向量 $v=(v_1,v_2,v_3)\in\mathbb Z^3$，也把它写成纯虚四元数 $v_1i+v_2j+v_3k$。字母表为

$$
\mathcal B=\{1\pm2i,1\pm2j,1\pm2k\}.
$$

约化字 $A=b_1\cdots b_n$ 不含相邻共轭字母，范数 $N(A)=A\bar A=5^n$，读数为

$$
H_v(A)=\frac{Av\bar A}{5^n}.
$$

这是长度为 $|v|$ 的有向向量，除以已知的 $|v|$ 才是单位方向。乘积右端先作用。记这些旋转的群为 $\Gamma$，固定 $v$ 的子群为 $K_v$。以下分类与证明标为 `ARGUED`；有限整数复算标为 `CERT`。这里没有把一般轴分类声明为 Lean 已验证。

## 从轴长直接得到碰撞深度 {#ou-general-axis-classification}

`ARGUED` 写 $D=|v|^2=5^eD'$，其中 $e\ge0$、$5\nmid D'$。则

$$
K_v\ne\{1\}
\quad\Longleftrightarrow\quad
e=2h\ \text{为偶数，且 }-D'\text{ 是模五的非零平方}.
$$

条件失败时，所有字的方向读数均不同，即使允许不同字长也如此。条件成立时，$K_v$ 是无穷循环群。置 $\tau=\sqrt{-D'}$、$\mathcal O=\mathbb Z[\tau]$，在五上选一个分裂素理想 $\mathfrak p$。定义

$$
m=\min\{r\ge1:\mathfrak p^r=(\alpha),\quad
\alpha\in\mathcal O,\quad\alpha\equiv1\pmod{2\mathcal O}\}.
$$

此最小值存在，换成共轭素理想不改变 $m$。取 $\alpha=s'+t\tau$，则 $s'$ 为奇数、$t$ 为非零偶数，且 $5\nmid s't$。最短非恒等稳定旋转的本原整数旋量为

$$
Q=5^h s'+tv,\qquad N(Q)=5^{2h+m}.
$$

它的旋转 $g$ 生成 $K_v$。对每个整数 $k\ge1$，$g^{\pm k}$ 的约化字长恰为 $2h+km$，且这是全部非恒等稳定旋转。若写自由群的循环约化正规形

$$
g=u w u^{-1},\qquad c=|u|,\qquad \ell=|w|,
$$

其中 $w$ 循环约化且非空，则精确的算术桥梁为 $c=h$、$\ell=m$。

对于每个 $n\ge1$，令 $M_n=6\cdot5^{n-1}$，并置

$$
a_0=1,\qquad a_d=4\cdot5^{d-1}\ (d\ge1),\qquad
C_n=\sum_{\substack{1\le j\le n-h\\m\mid2j}}a_{n-h-j}.
$$

空和为零。固定深度 $n$ 的每个方向纤维至多含两个字；双纤维、单纤维与不同方向的数目依次为 $C_n$、$M_n-2C_n$、$M_n-C_n$。首次**同深度**碰撞发生在

$$
n_{\mathrm{first}}=h+\frac{m}{\gcd(m,2)}.
$$

深度零只有空字。稳定子平凡时，各深度取 $C_n=0$。均匀字先验下，仅凭方向的最优成功率为 $1-C_n/M_n$，错误率恰为 $C_n/M_n$；落入双纤维的概率为 $2C_n/M_n$。

证明依次解决三个问题：规定奇偶性的旋量为何恰好对应约化字；稳定旋量为何由带模二条件的理想幂穷尽；这些字的长度为何给出上述计数。

## 六个模五核与完整的右分解 {#ou-general-axis-six-kernels}

`ARGUED` 在 $\mathbb F_5$ 上取

$$
i\longmapsto\begin{pmatrix}2&0\\0&-2\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad k\longmapsto ij.
$$

这些矩阵满足四元数关系，$1,i,j,k$ 的像线性无关，故得到四元数代数与 $M_2(\mathbb F_5)$ 的同构，行列式就是四元数范数。每个字母的像秩一。两个不同字母之差的范数为 $8$ 或 $16$，模五可逆，因而它们不可能有相同核。六个核正好穷尽 $\mathbb P^1(\mathbb F_5)$ 的六条直线。

对任一字母 $b$，$b\bar b=5$ 给出 $\operatorname{im}(b)=\ker(\bar b)$。两个字母的秩一矩阵相乘为零，当且仅当它们互为共轭。由秩一矩阵的乘法，约化字的任一非空乘积模五仍非零，其像是首字母的像，核是末字母的核。因此约化字模五本原，且末字母由这个核唯一决定。

反过来，设整数四元数 $q$ 的实部为奇数、三个虚部为偶数，$N(q)=5^L$、$L>0$，且 $q\not\equiv0\pmod5$。其模五矩阵秩一，故有唯一字母 $b$ 满足 $\ker(q)=\ker(b)$。由于 $\operatorname{im}(\bar b)=\ker(b)$，

$$
q'=\frac{q\bar b}{5}\in\mathbb Z^4,\qquad
q=q'b,\qquad N(q')=5^{L-1}.
$$

模二时 $5\equiv1$、$b\equiv1$，故 $q'$ 仍有奇实部、偶虚部。若 $q'$ 四坐标都被五整除，则 $q=q'b$ 也如此，矛盾。范数为五幂还排除了任何其他公共素因子，所以本原性保留。

迭代恰经 $L$ 次到达范数一、实奇虚偶的端点 $\pm1$，得到 $q=\pm b_1\cdots b_L$。相邻字母不能互为共轭，否则该阶段的旋量被五整除。每步末字母唯一，故分解唯一，只有总旋量的符号不影响旋转。

最后，非空约化字不可能是恒等旋转：整数标量若范数为 $5^L$，则 $L$ 偶且标量为 $\pm5^{L/2}$，与模五本原性矛盾。两个表示同一旋转的本原整数旋量只差符号；消去两个字的公共部分后，也就证明了 $\Gamma$ 是三生成元自由群。特别地，任何满足上述范数、奇偶性与本原性的旋量，其范数指数就是字长。

### 精确公分母与最少半步数 {#ou-norm-five-exact-denominator}

`ARGUED` 每个非空约化 $n$ 字的旋转 $R_A$，其矩阵最小正整数公分母恰为 $5^n$。这也是使三个坐标种子 $i,j,k$ 的输出同时为整数所需的最小正整数公共尺度。在[半步字母表](appendix-a-arc-body-transport.md#ou-body-acute-dense-extension)的归一化作用中，实现同一算子所需的 $E$ 次数在 $\mathcal A_{65}$ 中恰为 $n$；在 $\mathcal A_{66}$ 中，$E,E^{-1}$ 的总次数也恰为 $n$。

写 $A=s+xi+yj+zk$、$N=5^n$。展开 $R_A$ 得到分母为 $N$ 的整数矩阵，其三个对角分子为

$$
2(s^2+x^2)-N,\qquad 2(s^2+y^2)-N,\qquad 2(s^2+z^2)-N.
$$

若它们模五全为零，则 $x^2=y^2=z^2=-s^2$，范数等式给出 $-2s^2=0$，迫使四坐标模五全为零，与六核分解的本原性矛盾。因此至少一个对角分子不被五整除，其约分后分母恰为 $5^n$；所有矩阵元的分母又都整除 $5^n$，故公分母和公共尺度均精确。单轴可能少得多：对每个 $n\ge1$，$(1+2i)^n$ 固定 $i$，而 $R_{1+2i}j=(-3j+4k)/5$。这里的下界属于算子及统一尺度。

每个原生双侧门的四维矩阵元属于 $\mathbb Z[1/2]$，$E^{\pm1}$ 的矩阵元分母整除五。含 $r$ 次半步的任意词，其矩阵元属于 $5^{-r}\mathbb Z[1/2]$，即使中间使用非对角双侧门也如此。比较上述三个虚轴上的对角元即得 $r\ge n$。

下界可在 65 地址中达到。对单位四元数 $u$ 记 $D_u(Z)=uZ\bar u$，置 $s_0=(1+i+j+k)/2$、$C=D_{s_0}$、$I_i=D_i$、$J=D_j$。$s_0,\bar s_0i,\bar s_0j$ 的实部均为 $1/2$、虚部均为 $\pm1/2$，故各 $D_u$ 都是原生对角门，且 $I_i=CD_{\bar s_0i}$、$J=CD_{\bar s_0j}$。共轭保持八个三爻字母，因而这些门的逆也有原生实现。令 $T=I_iE$，则

$$
T=\operatorname{Ad}_{(-1+2i)/\sqrt5}=R_{1-2i},\qquad
R_{1-2e_r}=C^rTC^{-r},\qquad R_{1+2e_r}=C^rJTJ^{-1}C^{-r},\quad
(e_0,e_1,e_2)=(i,j,k).
$$

这里 $J$ 把 $i$ 变成 $-i$，$C$ 循环 $i,j,k$。六个式子各恰用一个 $E$，其余均为有界个原生门。逐字替换给出恰含 $n$ 个 $E$ 的精确算子词，配合下界完成最优性证明。[有序整数宏](#ou-norm-five-ordered-macros)另给出有限规则表的执行；物理时钟的锐角守卫和时长、零点采样器的概率律仍分别是原模型的假设。

`CERT` 精确整数复算覆盖深度 $1$–$7$ 的 $6\sum_{r=0}^6 5^r=117\,186$ 个非空约化字，以及深度 $1$–$5$ 对三个坐标种子的 $3\cdot6\sum_{r=0}^4 5^r=14\,058$ 次完整带标签执行。复算时按六字母递归延长并排除紧邻共轭，计算三个对角分子，检查它们与 $5^n$ 的共同最大公因数为一；再对每个较短字和种子按所链接的规则从头执行，每步遍试全部规则，核对可用索引恰为当前步，终态无可用规则，且输出除以 $5^n$ 等于 $R_A$ 的种子读数。这些有限控制支持上述全深度证明。

### 范数五字的有限顺序宏 {#ou-norm-five-ordered-macros}

`ARGUED` 对 $n\ge1$，指定范数五字母的作用顺序 $b_0,\ldots,b_{n-1}$，因此四元数乘积为 $A=b_{n-1}\cdots b_0$，右端先作用。令 $B_j(Y)=b_jY\bar b_j$。在坐标 $1,i,j,k$ 中，$b=1+2i$ 的分子矩阵为 $\operatorname{diag}(5,5,\bigl(\begin{smallmatrix}-3&-4\\4&-3\end{smallmatrix}\bigr))$；其余由换轴、换号得到，故均为整数矩阵且 $\det B_j=5^4$。取最小的 $n$ 个不等于五的不同素数作 $p_0,\ldots,p_{n-1}$，另令 $p_n=1$。对任意非零本原种子 $x\in\mathbb Z^4$，以 $Q_0=p_0 5^n x$ 为初态，按 $j=0,\ldots,n-1$ 排列规则 $F_j(Q)=p_{j+1}B_jQ/(5p_j)$；仅当四坐标全为整数时规则可用，每次从表首选第一个可用规则。

数据为 $x_0=5^nx$、$x_i=5^{n-i}B_{i-1}\cdots B_0x$（$1\le i\le n$），状态为 $Q_i=p_ix_i$。这些数据均为整数，且 $F_i(Q_i)=Q_{i+1}$。对任一标签素数，$5$ 为单位，全部 $B_j$ 可逆；本原种子模该素数非零，故每个 $x_i$ 模该素数仍非零。若 $j\ne i$，$p_j$ 既不整除 $p_i$，也不整除 $p_{j+1}$，而 $B_jx_i\not\equiv0\pmod{p_j}$，故错误规则的分子至少一个坐标不被其分母中的 $p_j$ 整除。于是每个非终止状态恰有规则 $i$ 可用；终态 $Q_n=x_n$ 不含标签，对全部 $j<n$ 同理排除，强制停机。输出满足 $Q_n/5^n=Ax\bar A/5^n=R_Ax$。对约化字，[公分母证明](#ou-norm-five-exact-denominator)还给出三个虚坐标种子统一初始数据尺度 $5^n$ 的最优性；标签另计。

前 $n$ 个非五素数的最大值为 $O(n\log(n+2))$，每条规则只存一个固定字母及两个 $O(\log(n+2))$ 位标签，故完整规则表占 $O(n\log(n+2))$ 位。初态径向尺度 $p_0 5^n$ 占 $O(n)$ 位。这里用增长的不同素数表换取更短的规则存储；[四素数编译](appendix-a-arc-body-transport.md#ou-short-waist-native-replay)保留固定保护素数并适用于一般除数。宏表按指定字计算归一化算子，原生半步实现见所链接的证明。物理时钟另须[锐角守卫与时长](appendix-a-arc-body-transport.md#ou-body-acute-dense-extension)，零点采样另须[规定的概率律](#ou-general-axis-guard-and-landau)。

### 固定六规则的双侧程序 {#ou-norm-five-fixed-bilateral}

`MODEL` 能否把[有限顺序宏](#ou-norm-five-ordered-macros)换成一张读取任意有限字的固定规则表？沿用[二进制固定双侧程序](appendix-a-ordered-mark-native-optimum.md#ou-ordered-fixed-fractran)的做法，在整数四元数上使用双侧 $\Omega$-FRACTRAN 扩充：仅当分母整除分子的每个坐标时规则才触发，每次触发后都从表首重新选择。记 $N(q)=q\bar q$，字母依次为

$$
\mathcal B=(1+2i,1-2i,1+2j,1-2j,1+2k,1-2k).
$$

下列固定标记 $X_b$ 按 $(s,x,y,z)$ 给出，范数均为七。末两列描述其模七矩阵，记 $L_t=\operatorname{span}(1,t)$、$L_\infty=\operatorname{span}(0,1)$。

| $b$ | $X_b$ | $\ker X_b$ | $\operatorname{im}X_b$ |
| :--- | :--- | :--- | :--- |
| $1+2i$ | $(2,-1,-1,-1)$ | $L_2$ | $L_0$ |
| $1-2i$ | $(1,2,-1,1)$ | $L_3$ | $L_0$ |
| $1+2j$ | $(2,-1,-1,1)$ | $L_4$ | $L_1$ |
| $1-2j$ | $(1,2,1,1)$ | $L_5$ | $L_1$ |
| $1+2k$ | $(1,1,2,-1)$ | $L_6$ | $L_0$ |
| $1-2k$ | $(1,-1,2,-1)$ | $L_\infty$ | $L_1$ |

规则表恰含以下六条，顺序与上表相同：

$$
F_b(Q)=\frac{bQ\bar X_b}{7}.
$$

对任意字 $b_0\cdots b_{n-1}$，包括空字和紧邻共轭的情形，取满足 $7\nmid N(x)$ 的整数种子 $x$，置

$$
\begin{aligned}
P_0&=1,&P_{k+1}&=b_kP_k,\\
S_n&=1,&S_k&=\bar b_k S_{k+1}X_{b_k},\\
Q_0&=xS_0,&Q_k&=P_kx\bar P_kS_k.
\end{aligned}
$$

`ARGUED` 程序恰按指定顺序执行这 $n$ 个字母，然后停机，且

$$
Q_n=P_nx\bar P_n,\qquad \frac{Q_n}{5^n}=R_{P_n}x.
$$

完整的整除论证如下。在 $\mathbb F_7$ 上取

$$
i=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j=\begin{pmatrix}2&3\\3&-2\end{pmatrix},\qquad k=ij.
$$

它们满足四元数关系，并给出映射

$$
s+xi+yj+zk\longmapsto
\begin{pmatrix}s+2y+3z&x+3y-2z\\-x+3y-2z&s-2y-3z\end{pmatrix}.
$$

这是代数同构：对矩阵元素 $a,b,c,d$，先恢复 $s=(a+d)/2$、$x=(b-c)/2$，再令 $u=(a-d)/2$、$v=(b+c)/2$，得到 $y=(2u+3v)/13$、$z=(3u-2v)/13$。两个分母模七均可逆。行列式为 $s^2+x^2+y^2+z^2$，共轭对应伴随矩阵。代入即得标记表。每个标记模七非零且秩为一，由 $X_b\bar X_b=7$ 得 $\operatorname{im}(\bar X_b)=\ker X_b$。

逆向归纳说明，对 $k<n$，$S_k$ 非零、秩为一，核为 $\ker X_{b_k}$。在末字母处，$\bar b_{n-1}$ 的行列式为五，故可逆，结论成立。在更早一步，$\operatorname{im}X_{b_k}$ 为 $L_0$ 或 $L_1$，与表中的 $\ker S_{k+1}$ 不同。因此 $S_{k+1}X_{b_k}$ 非零、秩为一，且核等于最右因子的核；左乘可逆的 $\bar b_k$ 不改变核。$P_k,x,\bar P_k$ 模七均可逆，故 $Q_k$ 也有同一核。由于 $b$ 可逆，字母 $b$ 的守卫等价于 $Q_k\bar X_b=0$，而这恰好等价于 $\ker Q_k=\operatorname{im}\bar X_b=\ker X_b$。六个核互不相同，所以恰有 $b_k$ 可用。

在整数上，可用步骤精确消去标记：

$$
\begin{aligned}
F_{b_k}(Q_k)
&=\frac{b_kP_kx\bar P_k\bar b_kS_{k+1}X_{b_k}\bar X_{b_k}}7\\
&=P_{k+1}x\bar P_{k+1}S_{k+1}=Q_{k+1}.
\end{aligned}
$$

到 $k=n$ 时，$Q_n$ 模七可逆，不能消去任何非零的 $\bar X_b$，故全部规则失效。这也证明了空字情形，此时 $Q_0=x$。各规则的实际分母确为七：作用于 $1$ 的分子满足 $N(b\bar X_b)=35$，所以其坐标不可能全被七整除。因子 $5^n$ 用于末态读出。

精确范数与存储界为

$$
N(Q_k)=25^k35^{n-k}N(x),\qquad 0\le k\le n.
$$

固定合格种子 $x$ 后，随 $n$ 增大，四个带符号输入坐标总共需要 $\Theta(n)$ 位，而六规则表保持固定。对这一种子，字的编码是单射：相同输入必有相同的唯一完整执行记录和停机时刻，因而必为同一个字，即使其归一化输出可能相同。

**全局界与种子边界。** 从任意非零整数状态出发，每次触发均满足

$$
N(F_b(Q))=\frac57N(Q),\qquad
v_7(N(F_b(Q)))=v_7(N(Q))-1.
$$

所以不论如何选择规则，每条运行至多经过 $v_7(N(Q))$ 步就停机；上述编码恰好达到此界。零被每条规则固定。一次触发保持模七本原性，即 $Q\not\equiv0\pmod7$，因为

$$
5Q=\bar b F_b(Q)X_b.
$$

本原状态若秩为二，则无规则可用；若秩为一，则只有一条核线，六个不同标记核使至多一条规则可用。更强的初始条件 $7\nmid N(x)$ 保证了指定执行记录。例如 $x=-3i+j+2k$ 的范数为 $14$；取单字母 $b_0=1+2i$，初态为 $Q_0=-14+7i-7j+14k$，此时六个守卫全部可用。

**标记素数的限制。** 在分裂矩阵代数中，若使用六个核互异的秩一标记，并要求同一非零后缀归纳对所有字成立，则每个标记的像必须避开全部六个核。确实，若 $\operatorname{im}X_a=\ker X_c$，二字母顺序 $a,c$ 就给出 $S_0=\bar a\bar cX_cX_a=0$（模标记素数）。因此 $\mathbb P^1(\mathbb F_p)$ 至少需要七条线，即 $p+1\ge7$。在奇素数中，这排除了三和五，而本构造以七达到该界。这是此类秩一标记方案内的最优性。

**从两列观测到执行。** 对已知约化深度 $n\ge1$，严格沿用[两列间距一节](#ou-general-axis-two-column-spacing)登记的有向 $i,j$ 两列及联合欧氏噪声模型。若 $\epsilon_2<\Delta_2/2$，就能解码唯一约化字，恢复按时间排列的执行记录，再对任意合格种子编码并执行。等号处，最近的一对字共享中点报告，阻止普遍恢复执行记录：对固定种子，不同字的编码输入互异，即使该种子的归一化读数碰巧相同。精确两列的叉积给出第三列；[精确公分母](#ou-norm-five-exact-denominator) $5^n$ 决定约化深度，再由[六核分解](#ou-general-axis-six-kernels)从 $P_n=b_{n-1}\cdots b_0$ 的右端按时间顺序恢复字母。未约化字仍是合法计算输入，但观测端点只确定其约化字：不同选择 $b,c$ 给出的二字母记录 $b,\bar b$ 和 $c,\bar c$ 都产生恒等旋转。[固定设置的零点采样器](#ou-general-axis-guard-and-landau)仍保留自身的概率律和固定参数 RH 论证。

`CERT` 精确整数控制覆盖长度零至六的全部 $\sum_{r=0}^6 6^r=55\,987$ 个字，不排除相邻共轭，种子为 $1,i,j,k,1-i+2j$，共执行 $279\,935$ 条序列。检查包括每个非终态的唯一派发、所列范数、精确输出，以及终态六个守卫全部失效。另对 $[-4,4]^4$ 中 $6\,560$ 个非零状态检查全局停机界与本原性的保持；上述不合格种子边界也通过了检查。直接复算时，使用整数四元数乘法 $(s,u)(t,v)=(st-u\cdot v,sv+tu+u\times v)$，逆向构造 $S_k$，并在每个状态对六个分子逐坐标模七检验后才相除。在每个前缀核对范数公式，再把终态与 $P_nx\bar P_n$ 比较。对网格状态，反复选取首条可用规则，核对 $7N(Q')=5N(Q)$、初始赋值给出的步数界，以及输入模七非零时输出的本原性。将标记代入所列矩阵映射即可核对表中的核与像。这些有限控制支持前面对所有字和所有状态的论证，不代替证明。

### 两列同时带误差时的精确间距 {#ou-general-axis-two-column-spacing}

`MODEL` 固定已知深度 $n\ge1$ 及原生标记的有向正交单位轴 $i,j$，共同法向为 $k$。记 $R_Ax=Ax\bar A/5^n$，观测两列 $F(A)=(R_Ai,R_Aj)$。报告 $Z\in\mathbb R^6$ 满足单个联合界 $\|Z-F(A)\|_2\le\epsilon_2$；此处两列都可受扰动。精确两列的叉积给出第三列，故两列决定 $R_A$，由自由性决定字 $A$。

`ARGUED` 置 $X=5^n$，并定义

$$
\begin{aligned}
H_*&=\begin{cases}
X-1,&X-1\notin\{4^a(8b+7):a,b\in\mathbb Z_{\ge0}\},\\
2(X-2),&\text{其余情形},
\end{cases}\\
s_*&=\sqrt{X^2-4H_*},\\
\mu_*&=\min\{|z_3|:z\in\mathbb Z^3,\ z_1^2+z_2^2+z_3^2=H_*\}.
\end{aligned}
$$

在 $M_n$ 个同深度字中，非相同字之间的主旋转角、完整三列 Frobenius 距离及原始两列欧氏距离的最小值分别为

$$
\begin{aligned}
\theta_{\min}&=2\arccos(s_*/X),\\
\Delta_{\rm frame}&=\frac{4\sqrt{2H_*}}X,\\
\Delta_2&=\frac{4\sqrt{H_*+\mu_*^2}}X.
\end{aligned}
$$

因此，所有字均可对闭误差球作零错误解码，当且仅当 $\epsilon_2<\Delta_2/2$。充分性由最近中心解码给出；达到最小距离的一对中心在等号处共享中点报告，故必要性也包含边界。报告处于环境空间，不要求仍为正交单位两列。

**间距的推导。** 两个长度 $n$ 的字约化相对字后，其非零长度恰为 $2r$，其中 $1\le r\le n$：消去相邻逆元每次去掉两个字母。反之，每个长度 $2r$ 的约化字均能从中间分成 $U V$，成为长度 $r$ 的字 $U^{-1},V$ 的相对字；共同左加长度 $n-r$ 的约化前缀而避开两个禁用首字母，即得到同深度 $n$ 的一对。因此必须比较全部这些偶长度。

由上述分解，选总符号使本原相对旋量为 $q=s+2(z_1i+z_2j+z_3k)$，其中 $s>0$ 为奇数，且

$$
s^2+4H=5^{2r},\qquad H=|z|^2>0.
$$

对任一单位向量 $e$，展开四元数共轭得

$$
\|R_qe-e\|^2=\frac{16\bigl(H-(z\cdot e)^2\bigr)}{5^{2r}},
\qquad R_qe=\frac{qe\bar q}{5^{2r}}.
$$

相对单位旋量的实部为 $s/5^r=\cos(\theta/2)$；将弦长恒等式分别对三个轴及前两个轴求和，得到

$$
\begin{aligned}
\theta(q)&=2\arccos(s/5^r),\\
\|R_A-R_B\|_{\rm F}^2&=\frac{32H}{5^{2r}},\\
\|F(A)-F(B)\|_2^2&=\frac{16(H+z_3^2)}{5^{2r}}.
\end{aligned}
$$

顶层 $r=n$ 的最大候选实部为 $X-2$，对应 $H=X-1$。Legendre 三平方定理说，正整数可写成三个整数平方之和，当且仅当它不是 $4^a(8b+7)$。可核对 Aka、Einsiedler、Shapira 的 [§1，三平方的本原判据](https://arxiv.org/pdf/1411.1272v2#page=3)：三平方和被四整除时三坐标均偶，逐次除四便得到这里的通常判据。若第一候选被排除，下一实部 $X-4$ 给出 $H=2(X-2)\equiv6\pmod8$，总可表示。这两个实部均不被五整除，故所得旋量模五本原，分解保证其确实来自字。于是 $s_*=X-2$ 或 $X-4$ 是顶层所允许的最大实部。

对原始两列，还须最小化法向代价 $z_3^2$。可以按 $u=0,1,\ldots,\lfloor\sqrt{H_*}\rfloor$ 搜索，首次使 $H_*-u^2$ 是两平方和的 $u$ 就是 $\mu_*$；逐一检查 $H_*-u^2-a^2$ 是否为非负整数平方即可。这保留了固定的原生法向 $k$。对任意一种表示，置换坐标可使法向平方不超过 $H_*/3$，因而最优两列代价至多为 $4H_*/3$。第一壳层可用时，下一实部的代价至少为 $2(X-2)$，而

$$
\frac43(X-1)<2(X-2)\qquad(X\ge5).
$$

第一壳层例外时 $n\ge2$；下一实部的代价至少为 $3(X-3)$，且

$$
\frac83(X-2)<3(X-3)\qquad(X\ge25).
$$

任何较短层 $r<n$ 都有 $s\le5^r-2$、$H\ge5^r-1$。由于 $(t-1)/t^2$ 在 $t\ge5$ 上递减，其归一化代价满足

$$
\frac{H+z_3^2}{5^{2r}}\ge\frac{H}{5^{2r}}\ge\frac{5X-25}{X^2}
>\frac{8(X-2)}{3X^2}\qquad(n\ge2).
$$

相同下界也严格大于 $H_*/X^2$，故同时排除了角度与完整框架距离由较短层取到的可能性。$n=1$ 没有较短非零偶长度。至此三个最小值均已证明。

角度以弧度计，Frobenius 距离对完整三列求和，$\Delta_2$ 对两列求和。若把距离归一到最大值一，使用 $d_{\rm frame}=\|R_A-R_B\|_{\rm F}/(2\sqrt2)$、$d_2=\|F(A)-F(B)\|_2/(2\sqrt2)$，其最小值为 $2\sqrt{H_*}/X$、$\sqrt{2(H_*+\mu_*^2)}/X$；归一角为 $\theta/\pi$。上面的误差半径使用原始两列距离。下表包含第一壳层与两个例外壳层；完整框架和角度值由同一行的 $H_*,s_*$ 代入上式。

| $n$ | $X$ | $s_*$ | $H_*$ | $\mu_*$ | $\Delta_2$ |
| --- | --- | --- | --- | --- | --- |
| $1$ | $5$ | $3$ | $4$ | $0$ | $8/5$ |
| $2$ | $25$ | $23$ | $24$ | $2$ | $8\sqrt7/25$ |
| $3$ | $125$ | $121$ | $246$ | $1$ | $4\sqrt{247}/125$ |
| $4$ | $625$ | $621$ | $1246$ | $3$ | $4\sqrt{1255}/625$ |
| $5$ | $3125$ | $3123$ | $3124$ | $6$ | $8\sqrt{790}/3125$ |

这与有限模型中保留[端点及有向正交输运切向量](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)的做法相接：两条已标记有向轴给出一个框架。要把这里的列解释为测量，须制备同一已知初始框架，使两探针经历同一个 $R_A$，保留方向、列标记及共同接收参考，并验证所用欧氏误差界。沿指定曲线的输运还须证明其终端算子就是 $R_A$。范数五字母表也对应 Bocharov、Gurevich、Svore 的 [$V$ 基六个归一酉元，§III](https://arxiv.org/pdf/1303.1411v1#page=2)；这一代数对应本身不提供物理测量构造。

### 未知有界深度下的精确恢复与间距 {#ou-general-axis-bounded-depth-spacing}

`MODEL` 允许所有长度 $0\le n\le N$ 的约化字，包括空字。保留已登记的有向框架与列标记。噪声结论使用原生输入轴 $i,j$，置 $F(A)=(R_Ai,R_Aj)$，在 $\mathbb R^6$ 中施加单个联合闭界 $\|Z-F(A)\|_2\le\epsilon_2$，其中 $\epsilon_2\ge0$。深度未知，只知道整数上限 $N$。两列精确读数同时恢复字与深度；当 $N\ge1$ 时，尖锐噪声阈值由最后两个相对长度 $2N-1,2N$ 上的有限最小值决定。

`ARGUED` **两列确定精确深度。** 任意长度 $n$ 的约化字，其任意两条不同原生坐标列的最小正整数公分母均为 $5^n$，对所有 $n\ge0$ 成立。$n>0$ 时，[精确公分母结论](#ou-norm-five-exact-denominator)给出整矩阵 $M=5^nR_A$，且模五非零。正交性给出 $MM^{\mathsf T}=5^{2n}I$。若两列模五消失，余下一列 $v$ 就满足 $vv^{\mathsf T}=0$（模五）。其对角元迫使每个 $v_i$ 在 $\mathbb F_5$ 中为零，与 $M\ne0$ 矛盾。因此任取两列，总有一个元素的分子与五互素，公分母结论随即成立。$n=0$ 时矩阵为 $I$，公分母为一。单列不能代替两列：$(1+2i)^n$ 在每个正深度都固定 $i$。

对 $LR_AP$ 的任意两列，公分母的五进赋值也给出深度；这里已知的有理正交输出、输入框架矩阵 $L,P$ 的公分母均与五互素。事实上，在 $\mathbb Z_{(5)}=\{a/b\in\mathbb Q:5\nmid b\}$ 上，$L,P$ 及其转置逆矩阵均为整的，且模五可逆。因此 $\widetilde M=LMP$ 仍模五非零，并满足 $\widetilde M\widetilde M^{\mathsf T}=5^{2n}I$；同一个两列论证适用。因此，$LR_AP$ 所选两列的公分母五进赋值恰为 $n$，公分母还可以含有其他素因子。下面的间距定理采用原生 $i,j$ 两个方向。

两条精确有向正交单位列的叉积给出第三列，符号由列标记的次序与已知框架手性确定。撤销已知框架变换后得到 $R_A$；公分母给出 $n$，[六核分解](#ou-general-axis-six-kernels)恢复唯一约化字。随后，[固定双侧程序](#ou-norm-five-fixed-bilateral)对满足 $7\nmid N(x)$ 的种子提供已有的精确执行记录重放。

**有界深度的间距公式。** 对 $N\ge1$，定义

$$
\begin{aligned}
\mathcal C_N&=\left\{(L,s):L\in\{2N-1,2N\},\ s\in\mathbb Z_{>0}\text{ 为奇数},\right.\\
&\hspace{35mm}\left.H_{L,s}:=\frac{5^L-s^2}{4}>0\text{ 是三个整数平方之和}\right\},\\
\mu(H)&=\min\{|z_3|:z\in\mathbb Z^3,\ z_1^2+z_2^2+z_3^2=H\}.
\end{aligned}
$$

那么，深度不超过 $N$ 的不同字之间，原始两列距离的最小值满足精确恒等式

$$
\boxed{\displaystyle
\Delta_{\le N}^{\,2}
=16\min_{(L,s)\in\mathcal C_N}
\frac{H_{L,s}+\mu(H_{L,s})^2}{5^L}.}
$$

该集合有限且非空；$\mathcal C_N$ 不要求本原性。[同深度结论](#ou-general-axis-two-column-spacing)中的三平方判据与 $\mu$ 的有限搜索使公式成为精确有限计算。对全部闭误差球作零错误解码，当且仅当

$$
\epsilon_2<\frac{\Delta_{\le N}}2.
$$

$N=0$ 时只有空字，任意噪声半径下均可成功解码。

**最小值及其最后两层化简的证明。** 两个深度不超过 $N$ 的字，其非恒等约化相对字长度满足 $1\le\ell\le2N$。反之，将任意这一长度范围内的约化字 $W=UV$ 分割为 $|U|,|V|\le N$，取 $A=U^{-1}$、$B=V$，便有 $A^{-1}B=W$。在两条输出列上同时左乘 $R_A^{-1}$ 保持距离。因此，对其本原奇偶旋量，[弦长恒等式](#ou-general-axis-two-column-spacing)把分母改为 $5^\ell$ 后给出

$$
\begin{aligned}
q&=s+2(z_1i+z_2j+z_3k),&
s^2+4H&=5^\ell,\\
s&>0\text{ 为奇数},&H&=|z|^2>0,\\
\|F(A)-F(B)\|_2^2&=\|R_qi-i\|^2+\|R_qj-j\|^2
=\frac{16(H+z_3^2)}{5^\ell}.
\end{aligned}
$$

每个具有该奇偶性与范数的本原旋量都由六核分解产生，所以这给出所有 $1\le\ell\le2N$ 上的精确最小值，而非仅给下界。码本有限，不同字给出不同框架，故最小值为正且可取到。

对每个这样的本原候选，取唯一的 $L\in\{2N-1,2N\}$ 使 $L\equiv\ell\pmod2$，写成 $L=\ell+2r$。将 $q$ 乘以标量 $5^r$ 保持归一旋转不变：$R_q$ 的分子与其范数均乘以 $5^{2r}$。它也保持奇实部、偶虚部的奇偶性，并保持代价，因为 $H$ 与 $z_3^2$ 同乘该因子。因此，每个较短候选都出现在最后两个长度之一。

反之，任取 $\mathcal C_N$ 中的一种表示，构成 $q=s+2(z_1i+z_2j+z_3k)$。其坐标的正最大公因子必为某个 $5^r$，其中 $r\ge0$：任意公共素因子都必须整除范数 $5^L$。除去全部公因子后得到范数为 $5^{L-2r}$ 的整旋量，仍有奇实部、偶虚部，模五本原，且归一旋转与代价不变。其虚部非零。其范数不可能为一，因为虚部为偶的整范数一旋量必有零虚部。因此 $1\le L-2r\le2N$，分解给出允许的非恒等相对字。这就证明两个最小值相等，包括达到 $\mu(H)$ 却含有非平凡公因子的候选；无需在固定 $z_3$ 下更换平方和表示。

对噪声阈值，$2\epsilon_2<\Delta_{\le N}$ 时最近中心解码成功。达到最小距离的一对在半径 $\Delta_{\le N}/2$ 处共享中点报告，在所有更大半径处也如此。任何解码器都不能在同一报告上同时返回两个不同字。这就在 $\mathbb R^6$ 的任意报告模型中证明必要性，并包含等号边界。

**首次偏离同深度值。** $N=1$ 时，长度一有 $s=1$、$H=1$，平方代价至少为 $16/5$。长度二有 $s\le3$，故 $H\ge4$，由 $q=3+4i$ 取等。因此 $\Delta_{\le1}^2=64/25$。$N=2$ 时，长度 $1,2,3,4$ 上使 $H>0$ 的最大正奇实部分别为 $1,3,11,23$，对应的 $H$ 下界为 $1,4,1,24$。所得平方代价下界 $16/5,64/25,16/125,384/625$ 排除了长度三以外的所有长度。置 $b=1+2i$，本原旋量 $q=11+2i=-b^3$ 达到 $16/125$；它由深度分别为一、二的 $A=b^{-1}$、$B=b^2$ 实现。因此

$$
\Delta_{\le2}^2=\frac{16}{125},\qquad
\frac{\Delta_{\le2}}2=\frac{2}{\sqrt{125}},
\qquad \Delta_2^2\big|_{n=2}=\frac{448}{625}.
$$

正是奇相对长度使深度上限在 $N=2$ 首次改变间距。

`CERT` 直接整数核验对上限 $N=1,2,3,4$ 分别比较全部 $21$、$666$、$17\,391$、$438\,516$ 个无序字对，得到平方最小值 $64/25,16/125,16/125,4016/78125$；还对深度不超过七的全部 $117\,187$ 个约化字（包括恒等字）检查了原生 $i,j$ 公分母。复现时，枚举六个字母，排除相邻共轭，以整数四元数乘法计算各乘积 $A$。在深度 $n$，计算 $(Ai\bar A,Aj\bar A)$ 的六个坐标，检查它们与 $5^n$ 的共同最大公因子为一。对上限 $N$，将这六个整数乘以 $5^{N-n}$，逐个无序字对相减并对六个差的平方求和；除以 $5^{2N}$ 后约分。这独立于最后两层化简验证有限数值；上述论证证明所有上限的结论。

## 稳定条件为何迫使偶赋值与分裂 {#ou-general-axis-necessity}

`ARGUED` 固定有向轴等价于 $qv=vq$。四元数乘法的叉积项表明其虚部平行于 $v$，所以非恒等稳定字的本原旋量必为 $q=s+tv$。$v$ 的坐标互素，由贝祖等式得 $t\in\mathbb Z$；至少一个坐标为奇数，故 $t$ 为偶数，而 $s$ 为奇数。$t=0$ 只给恒等旋转。若 $5\mid t$，范数被五整除又迫使 $5\mid s$，违背模五本原性。因此 $5\nmid t$。

设 $r=v_5(s)$。正性与 $|t|\ge2$ 给出

$$
5^L=s^2+t^2 5^eD'>5^e,\qquad L>e.
$$

如果 $2r<e$，右端五进赋值为 $2r$；如果 $2r>e$，则为 $e$。二者均与 $L>e$ 矛盾。因此 $e=2h$、$r=h$。除以 $5^{2h}$，置 $s'=s/5^h$，得到

$$
(s')^2+D't^2=5^{L-2h},\qquad 5\nmid s't.
$$

模五即给出分裂条件。此论证也覆盖 $e=0$，此时 $h=r=0$。

## 二次序中的模二周期 {#ou-general-axis-parity-order}

`ARGUED` 现在假设偶赋值与分裂条件成立。$\mathcal O=\mathbb Z[\tau]$ 未必是极大序；它的判别式为 $-4D'$，与五互素。若 $r_0^2\equiv-D'\pmod5$，则

$$
\mathfrak p=(5,\tau-r_0),\qquad
\bar{\mathfrak p}=(5,\tau+r_0),\qquad
(5)=\mathfrak p\bar{\mathfrak p}.
$$

两理想互素且可逆，各自指数为五；局部地 $\mathcal O\otimes\mathbb Z_5\simeq\mathbb Z_5\times\mathbb Z_5$。这里用的是与判别式互素的素理想，故不要求非极大序的全部理想都有唯一分解。

虚二次序的适当可逆理想类群有限，所以某个 $\mathfrak p^r$ 为主理想 $(\beta)$。它包含于 $\mathcal O$，故 $\beta\in\mathcal O$；主理想的指数为 $N(\beta)=5^r$。该奇范数使 $\beta$ 在有限环 $\mathcal O/2\mathcal O$ 中可逆，取其乘法阶次的幂即可令生成元同余于一。这证明 $m$ 存在。所用类群有限性见 Cox 的 [*Primes of the Form $x^2+ny^2$*，第 7 章](https://doi.org/10.1002/9781118400722)关于二次序的适当理想类。

把零与所有满足生成元条件的正指数合成集合 $E$。它对加法封闭。若 $a\ge b$ 属于 $E$，选 $\alpha_a\equiv\alpha_b\equiv1\pmod{2\mathcal O}$，则

$$
\left(\frac{\alpha_a}{\alpha_b}\right)=\mathfrak p^{a-b}\subseteq\mathcal O.
$$

因此商本身在 $\mathcal O$ 内；由 $\alpha_a=(\alpha_a/\alpha_b)\alpha_b$ 模二可知商仍同余于一。故 $E$ 对非负差封闭，欧几里得除法给出 $E=m\mathbb Z_{\ge0}$。共轭给出另一分裂支的同一周期。此处没有把非整数分式直接拿去模二。

还须证明这些理想幂穷尽全部稳定旋量。若 $\beta=s'+t\tau$ 的范数为 $5^r$，主理想在五以外的所有局部化中都是单位理想，因为 $\mathcal O/(\beta)$ 的阶为 $5^r$。在五处的两个赋值非负且和为 $r$；模五本原性排除二者同时为正。因此 $(\beta)$ 恰为 $\mathfrak p^r$ 或 $\bar{\mathfrak p}^{\,r}$。这就把问题限制在可逆理想内，即使 $\mathcal O$ 非极大也成立。

反之，对 $\alpha_k=\alpha^k=s'_k+t_k\tau$，其范数为 $5^{km}$，模二为一，且在两个分裂根处恰有一个为零。两个根互为相反数且非零，所以 $5\nmid s'_kt_k$。于是

$$
Q_k=5^h s'_k+t_kv
$$

实奇虚偶、模五本原，范数为 $5^{2h+km}$；由六核分解它确实给出一个稳定字。$t_k\ne0$，否则主理想同时含有两个分裂素因子。

同一理想的两个生成元只差一个单位。满足单位范数的 $a+b\tau$ 只有 $\pm1$，以及 $D'=1$ 时额外的 $\pm\tau$；后两者模二不同余于一。因此归一化生成元只差符号。全部非恒等稳定旋转恰由 $Q_k$ 及其共轭给出，各正指数 $k$ 各有两种旋转。

## 从幂的本原长度读出循环核 {#ou-general-axis-length-bridge}

`ARGUED` 固定同一有向轴的旋转相互交换。在自由群的 Cayley 树上，非恒等元素有唯一平移轴。与它交换的元素保持该轴及其定向，在轴上作整数平移；限制映射是单射，因为自由的顶点作用不允许非恒等元素固定顶点。整数平移的子群是循环群。因此上述非平凡 $K_v$ 是无穷循环群。

将二次域嵌入四元数代数，令 $\tau\mapsto v/5^h$。于是 $Q=5^h\alpha$，且对全部 $k\ge1$，

$$
Q^k=5^{h(k-1)}Q_k,\qquad
N(Q_k)=5^{2h+km}.
$$

$Q_k$ 模五本原，所以这里去掉的公共因子恰为 $5^{h(k-1)}$，没有隐藏的进一步约消。六核分解给出 $|g^k|=2h+km$。

从前节的穷尽性看，$g$ 是字长最小的非恒等稳定旋转。它必须生成 $K_v$：一个非平凡真幂 $f^r$（$|r|>1$）在自由群中比 $f$ 长，因为若 $f=u_0w_0u_0^{-1}$ 循环约化，则 $|f^r|=2|u_0|+|r||w_0|$。最后，把 $g=u w u^{-1}$ 代入，所有 $k\ge1$ 均有

$$
|g^k|=2c+k\ell=2h+km.
$$

比较 $k=1,2$ 即得 $\ell=m$、$c=h$。这里的前缀长度来自本原幂的精确约消，而不是仅由一个最短字猜出。

## 为什么每个固定深度恰有这些双纤维 {#ou-general-axis-fiber-count}

`ARGUED` $H_v(A)=H_v(B)$ 当且仅当 $B^{-1}A\in K_v$，即 $AK_v=BK_v$。求逆后，纤维是左乘作用的轨道 $K_vA^{-1}$。由右乘字母遍历的 Schreier 图是 Cayley 树对 $\langle g\rangle$ 的商：循环核有 $m$ 条边，初点距核为 $h$，其余部分都是挂树。$m=1$ 时核是一条自环，$m=2$ 时是两条平行边；它们都贡献两个循环方向。

在未取商的树中，令 $o$ 为初点、$z$ 为它在 $g$ 的平移轴上的投影。若 $x$ 与 $g^k x$ 是同一半径 $n$ 球面上的不同顶点，树中等距条件迫使它们在平移轴上的投影位于 $z$ 两侧，距 $z$ 同为某个整数 $j>0$。平移距离为 $|k|m=2j$。若顶点距平移轴为 $d$，则

$$
n=h+j+d,\qquad m\mid2j.
$$

反过来，每个这样的 $j,d$ 都给出一对：在轴的正向距 $z$ 为 $j$ 的点，选一个离轴 $d$ 步的顶点，再平移 $-2j/m$ 个周期。$d=0$ 有一种选择，$d\ge1$ 则先选四条非轴边，随后每步有五种选择，故数目恰为 $a_d$。

没有第三个同深度代表。沿同一轨道，投影的轴坐标成公差 $m$ 的等差数列；非零坐标处到 $o$ 的距离为 $h+d+|t|$，给定距离至多取两个坐标。若投影恰为 $z$，距离至多为 $h+d$，而任何其他轨道代表的距离严格大于 $h+d$。这也排除了树枝与初始路径重叠时的第三条路径。对所有 $j$ 求和即得 $C_n$，最小正可取 $j$ 为 $m/\gcd(m,2)$。

若改问长度**至多**为 $N$ 的字，首次碰撞预算为 $h+\lceil m/2\rceil$。必要性来自相对字长至少 $2h+m$、至多 $2N$；充分性由把最短稳定字切成两段 $FG$，比较 $F^{-1}$ 与 $G$ 得到。这与固定深度的首次碰撞不同，尤其在 $m$ 为奇数时。

## 可逐项手算的轴 {#ou-general-axis-examples}

下表的 $L_{\min}=2h+m$ 是最短非恒等稳定字长；$n_{\mathrm{first}}$ 是首次同深度碰撞。$\tau^2=-D'$，表中的 $\alpha$ 指一个分裂支。

| $v$ | $D$ | $(h,m)$ | $\alpha$ | $L_{\min}$ | $n_{\mathrm{first}}$ |
| --- | --- | --- | --- | --- | --- |
| $(1,0,0)$ | $1$ | $(0,1)$ | $1+2\tau$ | $1$ | $1$ |
| $(0,3,4)$ | $25$ | $(1,1)$ | $1+2\tau$ | $3$ | $2$ |
| $(1,1,2)$ | $6$ | $(0,2)$ | $1+2\tau$ | $2$ | $1$ |
| $(1,2,2)$ | $9$ | $(0,4)$ | $7+8\tau$ | $4$ | $2$ |
| $(1,1,3)$ | $11$ | $(0,3)$ | $9+2\tau$ | $3$ | $3$ |
| $(1,2,3)$ | $14$ | $(0,4)$ | $11+6\tau$ | $4$ | $2$ |

对 $i$ 轴，$C_n=\sum_{d=0}^{n-1}a_d=5^{n-1}$，恢复原分类。对 $(0,3,4)$，

$$
5+6j+8k=(1-2i)(1-2j)(1+2i),
$$

所以循环核长一而前缀长一，$C_1=0$、$C_2=1$、$C_3=5$。对 $(1,1,2)$，$(1+2i)(1+2j)=1+2i+2j+4k$，而 $s'^2+6t^2=5$ 无非零偶数 $t$ 的解，故 $m=2$；$C_1=1$、$C_2=5$、$C_3=25$。

模二条件在 $(1,2,2)$ 处不可删。序 $\mathbb Z[\sqrt{-9}]$ 中 $4+\tau$ 的范数为 $25$，所以普通理想类阶为二，但它不同余于一。平方为 $7+8\tau$，范数为 $625$。归一化范数 $5^r$ 在 $r=1,2,3$ 均无解：$t$ 为非零偶数，前两层已有 $9t^2>5^r$；第三层只须检查 $t=\pm2$，留下 $s'^2=89$。因此 $m=4$。首次碰撞的一对长度二字为

$$
A=(1+2j)(1-2k),\qquad B=(1-2k)(1+2j).
$$

其坐标为 $(1,-4,2,-2)$ 与 $(1,4,2,-2)$，可直接计算 $H_v(A)=H_v(B)$；相对旋量 $\bar B A=-(7+8v)$。

对 $(1,1,3)$，$9^2+11\cdot2^2=125$。层一无解；层二也无解，因为 $11\cdot2^2>25$。故 $m=3$。其同深度计数从 $C_1=C_2=0$、$C_3=1$、$C_4=4$ 开始，而不同字长的预算二已经有碰撞。对 $(1,2,3)$，前两层被 $14\cdot2^2>25$ 排除；层三仅有 $t=\pm2$，但 $125-56=69$ 非平方；$11^2+14\cdot6^2=625$ 给出 $m=4$。轴 $(1,1,0)$ 的 $-D=-2$ 模五不分裂，轴 $(1,0,2)$ 的 $e=1$ 为奇数，两者都没有碰撞。

### 整数复算的有限范围 {#ou-general-axis-finite-controls}

`CERT` 对表中六轴及 $(1,1,0),(1,0,2)$，枚举深度零至七的全部约化字。每轴有 $1+6\sum_{r=0}^{6}5^r=117187$ 个字，共 $937496$ 次轴与字的整数读数；每层按整数分子 $Av\bar A$ 分组即可，不需浮点数。所得最大纤维重数为二，双纤维数逐层等于上式；两个无稳定子的轴全为单纤维。

下面的伪代码完整规定复算。对四元数 $(s,x),(u,y)$，乘法为 $(su-x\cdot y,\;sy+ux+x\mathbin{\times}y)$，共轭将向量部分取负。`expected(v,n)` 用表中的 $(h,m)$ 与 $C_n$ 公式，两个不分裂或奇赋值轴取零，深度零也取零。

```text
axes = [(1,0,0),(0,3,4),(1,1,2),(1,2,2),
        (1,1,3),(1,2,3),(1,1,0),(1,0,2)]
words = [(1, empty)]
for n = 0,...,7:
    for v in axes:
        counts = integer_frequency_map(A * v * conjugate(A) for (A,last) in words)
        assert max(counts.values()) <= 2
        assert number_of_values_equal_to_2(counts) == expected(v,n)
        assert sum(counts.values()) == (1 if n == 0 else 6*5^(n-1))
    if n < 7:
        words = [(A*b,b) for (A,last) in words for b in B
                 if last is empty or b != conjugate(last)]
```

这组有限控制核对奇偶条件、前缀偏移和计数边界；所有深度的结论来自前面的证明。

`CERT` 另用整数穷举深度 $1\le n\le5$ 的全部 $7\,321\,875$ 个无序同深度字对，核对两列及完整框架的距离恒等式，得到上表的五组 $(H_*,\mu_*)$。对六个表中分裂轴在 $1\le n\le6$ 的全部 $10\,021$ 个双纤维，独立核对纤维重数及伴轴弦长恒等式。取任一非零整数 $w_\perp\perp v$，置 $q=\bar A B$、$V=|\operatorname{vec}q|^2$；始终保留 $q$ 的公共因子，距离的分母仍用 $5^{2n}$。复算步骤可接在上面的逐层枚举之后：

```text
for n = 1,...,5:
    for unordered distinct A,B in words_at_depth(n):
        q = conjugate(A)*B                 # do not divide out powers of five
        V = q.i^2 + q.j^2 + q.k^2
        assert sum_axis |A*axis*conjugate(A)-B*axis*conjugate(B)|^2 == 8*V
        assert sum_axis_i_j |A*axis*conjugate(A)-B*axis*conjugate(B)|^2 == 4*(V+q.k^2)
    assert min(V) == 4*H_star[n]
    assert min(V+q.k^2) == 4*(H_star[n]+mu_star[n]^2)
for v in six_split_axes, n = 1,...,6:
    group words by A*v*conjugate(A)
    assert double_fiber_count == expected(v,n)
    for each double fiber {A,B}:
        q = conjugate(A)*B
        assert |A*w_perp*conjugate(A)-B*w_perp*conjugate(B)|^2 == 4*|vec(q)|^2*|w_perp|^2
```

首个断言对 $i,j,k$ 求和，第二个只对 $i,j$ 求和；上表的 $\mu_*$ 另按两平方条件作整数搜索。$i$ 轴在 $n=2$ 的两类弦长及重数为 $(8/5,4)$、$(48/25,1)$。这些有限证据不替代上面的全深度证明。

## 一个整数判据与零点采样的连接 {#ou-general-axis-guard-and-landau}

`MODEL / ARGUED` 在存在双纤维的情形，固定一个定向生成元 $g=u w u^{-1}$，令 $S$ 为 $u$ 后接 $w$ 的首字母，长度为 $h+1$。在求逆字的 Schreier 路径中，一对同深度代表先共走长度 $h$ 的路径，再沿循环核的相反两方向分开。因此一条路径以 $S$ 开始，另一条不以它开始。

对另行保留的精确整数状态 $A$，只须固定一次右乘的整除判据

$$
B_v(A)=\boldsymbol 1\left\{\frac{AS}{5^{h+1}}\in\mathbb Z^4\right\}.
$$

由本原分解，此条件当且仅当 $A^{-1}$ 的前 $h+1$ 个字母为 $S$：$AS$ 中每抵消一对相邻共轭字母恰提取一个因子五，余下约化乘积模五非零。对双纤维 $n\ge h+1$，所以这个判据恰区分两个代表。在 $i$ 轴上取 $g=1-2i$，它就是原来的 $A(1-2i)/5$ 判据。判据的输入是精确状态，方向读数用于识别纤维；从方向本身不会凭空得到整数状态。

固定 $n\ge1$，令 $M=M_n$。在每个双纤维上给判据为一、零的字分别配置概率 $(1\pm a\cos(\gamma\log x))/M$，其中 $x>1$、$0\le a\le1$；每个单纤维字的概率为 $1/M$。每个方向的概率与 $\gamma,x$ 无关。令 $Y_\gamma=2B_v(A)-1$ 于双纤维，单纤维取零，则

$$
\mathbb E(Y_\gamma\mid\gamma)=\frac{2aC_n}{M}\cos(\gamma\log x),\qquad
\mathbb E(Y_\gamma^2\mid\gamma)=\frac{2C_n}{M}.
$$

沿用[坐标轴的固定底数 Landau 论证](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers)及其中引用的冻结经典 RH，正零点纵坐标按解析重数计，固定 $n,x$ 后有

$$
\frac1T\sum_{0<\gamma\le T}\mathbb E(Y_\gamma\mid\gamma)
\longrightarrow-\frac{aC_n\Lambda(x)}{\pi\sqrt{x}\,M}.
$$

这里 $\Lambda(x)=\log p$ 当 $x$ 为素数 $p$ 的正整数幂，其余 $x>1$ 取零。条件独立抽词时，实测和除以 $T$ 的方差至多为 $(2C_n/M)N(T)/T^2=O(\log T/T)$，故同一极限在均方意义下成立。若 $C_n=0$，符号变量恒为零。模型指定这些抽词权重；算术分类使其中的系数可以从 $v$ 精确计算。它保留有限范数五旋转模型的几何范围；物理钟的路径与计时假设、原生 64 规则的编译仍须各自的论证。

### 一个精确有向轴与带噪声的垂直伴轴 {#ou-general-axis-companion-noise}

`MODEL` 固定已知深度 $n\ge1$，精确读取 $H_v(A)$，另制备一个有标记的单位向量 $e_\perp\perp v$，使其经历同一个 $R_A$。伴轴的真实读数为 $W(A)=R_Ae_\perp$，报告 $z\in\mathbb R^3$ 满足闭界 $\|z-W(A)\|_2\le\epsilon$，其中 $\epsilon\ge0$。方向、伴轴标记及接收参考均已配准。噪声可任意依赖真实字；报告不必为单位向量。与前面的联合误差问题相比，这里第一轴是精确的，先用它识别纤维。

`ARGUED` 稳定子非平凡时，写 $\alpha/5^{m/2}=e^{i\phi}$，其中将 $\tau$ 映到 $i\sqrt{D'}$；并沿用 $\alpha^k=s'_k+t_k\tau$。在纤维计数中的类 $j$，$k=2j/m$ 为正整数。相对旋转为 $g^{\pm k}$，故两个单位伴轴中心的精确距离为

$$
\delta_j=2|\sin(k\phi)|
=\frac{2|t_k|\sqrt{D'}}{5^j}.
$$

这是绕 $v$ 旋转 $2k\phi$ 时垂直单位向量的弦长，与伴轴在垂直平面中的选择无关。已知精确纤维后，其两个判据符号均可对所有允许报告正确恢复，当且仅当 $\delta_j>2\epsilon$。球不相交时取唯一允许中心；$\delta_j\le2\epsilon$ 时，两中心的中点对两个真实字都是允许报告，等号也如此。这个构造允许噪声动作使用真实字，证明的是每个纤维上的零错误存在性与不可能性。

因而可安全恢复符号的双纤维数及相应的字数恰为

$$
\begin{aligned}
R_{n,\epsilon}
&=\sum_{\substack{1\le j\le n-h\\m\mid2j}}
a_{n-h-j}\,
\boldsymbol1\{|t_{2j/m}|\sqrt{D'}>\epsilon5^j\},\\
\#\{\text{安全符号字}\}&=2R_{n,\epsilon}.
\end{aligned}
$$

单纤维中的字由第一轴直接恢复。若 $C_n=0$，包括稳定子平凡或深度尚不足的情形，直接取 $R_{n,\epsilon}=0$，所有字已由第一轴确定，无须定义 $\phi$。$\epsilon=0$ 时 $R_{n,0}=C_n$；$\epsilon\ge1$ 时 $R_{n,\epsilon}=0$。在均匀字先验及可依赖真实字的最坏允许噪声下，最优错误率恰为 $(C_n-R_{n,\epsilon})/M$：每个被擦除的纤维可由共同中点迫使至少错一个等权字，而固定猜其一个代表就达到此界。

**读回零点采样的符号。** 沿用上面的抽词权重，在安全双纤维输出解出的 $2B_v(A)-1$，在其余纤维输出零，记为 $\widehat Y_\gamma$。权重非负，每个双纤维总质量为 $2/M$，总质量为 $(M-2C_n)/M+2C_n/M=1$。对每个允许噪声，解码后变量恰等于只由字决定的函数

$$
f_{n,\epsilon}(A)=
\begin{cases}
2B_v(A)-1,&A\text{ 属于安全双纤维},\\
0,&\text{其余情形}.
\end{cases}
$$

因此任意有界伴轴噪声不会给它增加随机性；只须抽词在给定纵坐标后条件独立，无须假设噪声独立、均值为零或有固定分布。直接逐对相加得

$$
\begin{aligned}
\mathbb E(\widehat Y_\gamma\mid\gamma)
&=\frac{2aR_{n,\epsilon}}M\cos(\gamma\log x),\\
\mathbb E(\widehat Y_\gamma^2\mid\gamma)
&=\frac{2R_{n,\epsilon}}M.
\end{aligned}
$$

已有的[冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)在这里用于 $x^\rho=\sqrt{x}e^{i\gamma\log x}$。将[固定 $x$ 的 Landau 估计](appendix-c.md#尖截断的陆道和)除以 $T\sqrt{x}$ 后取实部，得到 $T^{-1}\sum_{0<\gamma\le T}\cos(\gamma\log x)\to-\Lambda(x)/(2\pi\sqrt{x})$。所以在固定 $n,x,\epsilon$ 下，按解析重数抽词，

$$
\begin{aligned}
\frac1T\sum_{0<\gamma\le T}\widehat Y_\gamma
&\longrightarrow-\frac{aR_{n,\epsilon}\Lambda(x)}{\pi\sqrt{x}\,M}
\quad\text{（均方收敛）},\\
\operatorname{Var}\left(\frac1T\sum_{0<\gamma\le T}\widehat Y_\gamma\right)
&\le\frac{2R_{n,\epsilon}}M\frac{N(T)}{T^2}
=O(\log T/T).
\end{aligned}
$$

这是同一个确定函数在独立字样本上的和；方差界与期望的 Landau 极限一起证明均方结论，不需要深度极限。几何数据决定 $R_{n,\epsilon}$；零点纵坐标、角耦合和抽词权重仍属于指定的模型。

**精确小深度例子。** $v=i,n=2$ 时 $M=30$，五个双纤维中四个的弦长为 $8/5$，另一个为 $48/25$。前四个对应尾长一；后一个是尾长二，$(1+2i)^4=-7-24i$ 给出 $48/25$。在 $\epsilon=4/5$，前四个在边界被擦除，只有后一个安全，故 $R_{2,4/5}=1$，采样系数为 $-a\Lambda(x)/(30\pi\sqrt{x})$。均匀先验下的最坏最优错误率为 $4/30=2/15$。

**对所有深度的损失界。** 设稳定子非平凡且 $\epsilon>0$，置 $L=n-h$ 及

$$
J=\max\left(1,\left\lceil\log_5\frac{2\sqrt{D'}}\epsilon\right\rceil\right).
$$

因为 $t_k$ 为非零偶数，$|\sin(k\phi)|=|t_k|\sqrt{D'}/5^j\ge2\sqrt{D'}/5^j$；被擦除必有 $j\ge J$。若 $L<J$ 则无擦除。若 $L\ge J$，忽略 $m\mid2j$ 的限制，只扩大擦除数。对 $j<L$ 使用 $a_{L-j}=4\cdot5^{L-j-1}$，对 $j=L$ 使用 $a_0=1$，得到

$$
\begin{aligned}
\frac{C_n-R_{n,\epsilon}}{M_n}
&\le\frac23\,5^{-h}\sum_{j=J}^{L-1}5^{-j}
+\frac56\,5^{-n}\\
&=\frac56\,5^{-h-J}
\le\frac{5\epsilon}{12\sqrt D}.
\end{aligned}
$$

此界不声称最优；它对每个固定深度都成立。这里的 RH 推断始终固定同一个深度用于截断内的全部纵坐标。若改为随截断选择深度，须另证所用归一化与极限。物理解释仍须构造路径、输运、配准及噪声读数；执行采样还须给出[原生 64 双侧规则](appendix-a-arc-body-transport.md#ou-short-waist-native-replay)的编译，不能由字母表或间距推得。

## 参数随截断变化的逆质量采样 {#ou-general-axis-varying-sampler}

`MODEL` 对每个截断 $T\ge2$，确定性地选择深度 $n_T\ge1$、噪声界 $\epsilon_T\ge0$、位于 $(1,\infty)$ 的同一紧子集内的底数 $x_T$，以及安全质量为正的本原轴 $v_T$：

$$
p_T=\frac{2R_{n_T,\epsilon_T}}{M_{n_T}}>0.
$$

始终固定同一个耦合 $a\in[0,1]$。同一截断行共用全部设置：沿用[伴轴噪声模型](#ou-general-axis-companion-noise)，对按解析重数计的正零点纵坐标 $0<\gamma\le T$，给定纵坐标后独立抽词。置 $Y_{T,\gamma}=f_{n_T,\epsilon_T}(A_{T,\gamma})\in\{-1,0,1\}$，其中 $f$ 隐含该行的轴。即使允许噪声相互关联，确定性解码仍保持两个矩及行内独立性。不要求不同行之间独立。定义

$$
Z_T=\frac1{Tp_T}\sum_{0<\gamma\le T}Y_{T,\gamma},\qquad \mu_T=\mathbb E Z_T.
$$

`ARGUED` **逆质量定理与 Landau 峰形。** 对此统计量，关于真实均值的均方误差趋零，当且仅当 $Tp_T/\log T\to\infty$。在同一[冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 下，均值具有一致峰形

$$
\mu_T=-\frac{a\Lambda(q_T)}{2\pi\sqrt{x_T}}
\operatorname{sinc}\!\left(T\log\frac{x_T}{q_T}\right)
+O\!\left(\frac{\log^2T}{T}\right),\qquad
\operatorname{sinc}(u)=\begin{cases}\sin u/u,&u\ne0,\\1,&u=0.\end{cases}
$$

这里 $q_T$ 是按普通距离离 $x_T$ 最近的素数幂，距离相同任选其一，约定与 [C.1 的尖截断 Landau 估计](appendix-c.md#尖截断的陆道和)一致。特别地，对固定素数幂 $q$，若 $x_T=q\exp(u_T/T)$ 且 $u_T\to u\in\mathbb R$，则

$$
\mu_T\longrightarrow-\frac{a\Lambda(q)}{2\pi\sqrt q}\operatorname{sinc}(u).
$$

若 $x_T\to q$ 但 $|T\log(x_T/q)|\to\infty$，或者 $x_T$ 趋于大于一的非素数幂，则均值趋零。在这些情形中，只要 $Tp_T/\log T\to\infty$，$Z_T$ 就均方收敛于所述均值极限。

**矩与极限的证明。** 伴轴解码给出 $\mathbb E Y_{T,\gamma}=ap_T\cos(\gamma\log x_T)$ 及 $\mathbb E Y_{T,\gamma}^2=p_T$。因此行内独立性给出精确恒等式

$$
\begin{aligned}
\mu_T&=\frac aT\sum_{0<\gamma\le T}\cos(\gamma\log x_T),\\
\operatorname{Var}(Z_T)&=\frac{N(T)}{T^2p_T}
-\frac{a^2}{T^2}\sum_{0<\gamma\le T}\cos^2(\gamma\log x_T).
\end{aligned}
$$

Riemann–von Mangoldt 公式给出 $N(T)\sim T\log T/(2\pi)$。减去的项介于零与 $a^2N(T)/T^2=O(\log T/T)$ 之间，因而趋零。故 $\mathbb E|Z_T-\mu_T|^2\to0$ 当且仅当 $Tp_T/\log T\to\infty$。在 RH 下，将 C.1 除以 $T\sqrt{x_T}$ 后取实部：$T^{-1}\operatorname{Re}J_T(v)=\operatorname{sinc}(Tv)$。其误差界在固定紧集上一致为 $O(\log^2T/T)$，从而得到峰形。在固定素数幂附近，最近选择最终就是该素数幂。在非素数幂极限附近，最近选择只落在一个有限集合中，且它们与 $x_T$ 的对数距离有一致正下界。sinc 的衰减给出所述零极限。最后，对任意固定 $\mu$，$\mathbb E|Z_T-\mu|^2=\operatorname{Var}(Z_T)+|\mu_T-\mu|^2$ 将均值与方差结论合并。

**判据的几何形式。** 在每个正质量行中，令 $L=n_T-h$，$j_*$ 为首个安全可容许类，并置 $d_*=h+j_*$。这里 $h,m$ 是该行的中心化子数据，可容许指 $1\le j\le L$ 且 $m\mid2j$。由精确类计数，普通安全类 $j<L$ 的贡献为

$$
\frac{2a_{L-j}}{M_{n_T}}=\frac43\,5^{-(h+j)},
\qquad
\frac{2a_0}{M_{n_T}}=\frac53\,5^{-n_T}
\quad\text{（终端类 }j=L\text{）}.
$$

仅取首个安全类就得到下界，即使它是终端类也成立。求上界时，将 $j_*$ 至 $L$ 的每一类全部纳入，不论它是否可容许或安全。完整几何尾和连同终端项给出

$$
\frac43\,5^{-d_*}\le p_T\le
\frac43\,5^{-h}\sum_{j=j_*}^{L-1}5^{-j}+\frac53\,5^{-n_T}
=\frac53\,5^{-d_*}.
$$

因此精确的一致性条件为

$$
\log_5(T/\log T)-d_*\longrightarrow+\infty.
$$

**高斯边界及其可达范围。** 沿任意满足 $Tp_T/\log T\to c\in(0,\infty)$ 的正质量行序列，方差恒等式给出 $\operatorname{Var}(Z_T)\to1/(2\pi c)$。$Z_T$ 中每个中心化加项的绝对值至多为 $2/(Tp_T)\to0$。因此，对任意固定的正 Lindeberg 阈值，所有加项最终均小于它；又因总方差趋于正常数，三角阵的 Lindeberg 定理给出

$$
Z_T-\mu_T\ \xrightarrow{\mathrm d}\ \mathcal N\!\left(0,\frac1{2\pi c}\right).
$$

若沿此序列还有 $\mu_T\to\mu$，则可加上该均值极限，得到 $Z_T\xrightarrow{\mathrm d}\mathcal N(\mu,1/(2\pi c))$。

即使轴可以变化，正的临界比也不可能在**所有充分大的高度**上成立。事实上，所有正质量都在整数 $d$ 对应的带 $[\frac43 5^{-d},\frac53 5^{-d}]$ 内。对任意 $c>0$，选递增的 $T_r\to\infty$ 满足

$$
c\frac{\log T_r}{T_r}=\frac23\,5^{-r}.
$$

于是每个正质量至多为此目标的一半（$d\ge r+1$ 的带），或者至少为其两倍（$d\le r$ 的带）。故该比不可能在所有高度上趋于 $c$。将 $T_r$ 舍入为整数截断仍保留此障碍，因为 $\log T_r/T_r$ 的相对变化趋零。这一断言以每个充分大截断都有正质量行为前提；它不排除在选定的正质量行子序列上出现临界极限。

事实上，对任意具有上述中心化子数据的固定非平凡轴，每个 $c>0$ 都可在子序列上达到。置 $b=m/\gcd(m,2)$，则可容许 $j$ 恰为 $b$ 的正倍数。若 $\phi/\pi$ 为有理数，$g$ 的旋转阶便有限，与自由性矛盾。因此无理旋转使半弦长 $|\sin(2j\phi/m)|$ 有无穷多个趋近一的严格纪录。在依次出现的纪录指标 $j_r$ 处，取 $n_r=h+j_r$，并令 $\epsilon_r$ 为此前所有可容许半弦长的最大值（没有则取零）。严格安全不等式只选中终端类，故 $p_r=(5/3)5^{-n_r}$。选 $T_r\to\infty$ 满足 $T_rp_r/\log T_r=c$，也可舍入为整数。于是得到中心化高斯极限；均值有极限时即可加上该极限，例如固定底数的情形。

## 来源与适用范围 {#ou-general-axis-sources}

六字母的树结构属于 Lubotzky、Phillips、Sarnak 的范数素数四元数方法，见 [*Ramanujan graphs*](https://doi.org/10.1007/BF02126799)。这里已给出所需的范数五分解证明，不使用该文的谱隙结论。二次序的适当理想类只用于保证周期存在；模二归一化、幂的长度与固定深度计数均在本页证明。

[早先的普通理想类阶结果](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-native-prime-axis-class-order)针对 $p\nmid D$ 的完整素数壳层；这里固定六字母及实奇虚偶的旋量，必须使用 $m$。原坐标轴解码见 [PR #7037](https://github.com/the-omega-institute/trureturing-books/pull/7037)，一般稳定子与图计数的出处见 [#6171 的算术推导](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7394089778)。本页补全理想周期到 $(c,\ell)=(h,m)$ 的桥梁及其全部证明依赖。
