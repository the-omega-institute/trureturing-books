# 有理弧体状态与等钟输运

腰线标架与正则弧体上的控制见边界输运附录。[离开腰线的闭合控制](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls) 下文比较两种读出途径，先固定三根轴测同一子午线上的两个端点，再用单一参考扫描弧长。

## 哪些精确有理旋转可以共用逐腿钟？ {#ou-rational-ordered-clock-classification}

`ARGUED` 固定奇数 $G>1$，令 $R$ 为分母与 $G$ 互素的有理数环。在腰线登记单位法向 $i$，以该处的左标架表示切向旋子。各腿取急角短法线弧。每个顶点的单位法向模 $G$ 余 $i$，且该法向与登记的弧体射线均有理。闭路的投影旋子属于群 $H_G$，可取代表 $1+t$，其中虚部 $t\in G^2R^3$。反过来，若目标属于 $H_G$，且对子午向量的偏转角为 $O(h)$，便可在带 $|s|\le h$ 内精确实现，总长度和弧段数一致有界。记 $K_G$ 为具有模 $G^2$ 余 $1$ 的有理单位旋子的旋转。对满足统一 $O(h)$ 子午偏转界的固定有限组目标，共用有序实际弧长和有序重叠钟的充要条件是相对于同组的一项 $Q_*$，每个 $Q_jQ_*^{-1}$ 都属于 $K_G$。

在左标架内把法向球面左乘 $\bar i$，使基点成为 $1$，并写法向顶点 $n_j=1+G\Delta_j$。单位范数给出 $G(\Delta_j+\bar\Delta_j)=0\pmod{G^2}$，所以每腿旋子因子 $(1+\bar n_{j+1}n_j)/2$ 模 $G^2$ 余 $1+G(\Delta_j-\Delta_{j+1})/2$。闭路中一次项相消，因子积模 $G^2$ 余 $1$，其实部是 $R$ 的单位。每个因子的范数平方为 $(1+n_j\cdot n_{j+1})/2$。有序重叠逐腿相同就给出因子积范数平方相同。一个因子积右乘参照因子积的逆，便是所需同余类中的有理单位旋子。

为构造精确输运，对纯虚四元数 $x$ 记 $n(x)=(1+x)/(1-x)$。三角形 $1,n(x),n(y),1$ 的旋子因子除一个标量外为

$$
(1+y)(1+\overline{n(y)}n(x))(1-x)=2(1+x\cdot y+x\times y).
$$

取 $x\cdot y=0$、$x\times y=t$ 即得到目标。为同时保持两种有理性，把环境法向写为 $(d,W)$，且 $c=|W|$。弧体射线的仿射坐标为 $(c+d)W/[c(c-d)]$，所以在正则带内，有理法向给出有理弧体射线当且仅当 $c$ 有理。在左标架里，水平球极参数给出 $c=1$，短的纯子午参数 $x=be$ 给出 $c=(1-b^2)/(1+b^2)$。下文只用这两类顶点。

对一般目标 $1+ue+v$，其中 $v\perp e$，右乘 $1-ue$。在投影意义下得到分解 $(1+w)(1+ue)$，其中水平分量 $w=(v-uve)/(1+u^2)$。两因子保留同余条件。腰线因子固定 $e$，所以目标的子午偏转给出 $|w|=O(h)$。在各自的轴上，用该有理同余类的元素逼近实分次根并取精确末因子，便把两种角都分成固定数目的足够小的旋转。对小腰线因子，沿水平坐标轴取 $x$，使 $|x/G|^2$ 在 $R$ 中可逆，再令 $y=-x\times(ue)/|x|^2$。则 $x,y\in GR^3$，且 $x\times y=ue$。对混合因子，取 $y=be$，使 $b/G$ 在 $R$ 中可逆，再令 $x=(e\times w)/b$。则 $x\times y=w$，两个参数均属于 $GR^3$。把 $|b|$ 取在 $|w|$ 除以固定短水平长度的附近。此时顶点纬度为 $O(|w|)$，归一化弦插值在共同的小角区域有统一界。混合角的系数足够小时，每条短弧都留在带内。这样得到的三角形只用两类有理顶点，长度也统一有界。

为精确配平钟，取相对旋转的单位旋子 $u\equiv1\pmod {G^2}$，先把它分成有界个处于同一同余类的小有理单位旋子。可先去掉逼近其归一轴向分量的有理腰线旋子，再逼近实分次根并取精确末因子。$G^2R^3$ 中的球极参数给出所需单位旋子。每个小旋子 $w$ 还可写成 $zv$，其中 $v,z\equiv1\pmod {G^2}$，且 $|v_\perp/G^2|^2$ 与 $|z_\perp/G^2|^2$ 在 $R$ 中均为单位。对每个 $p\mid G$，把 $b=w_\perp/G^2\pmod p$ 写成 $a+(b-a)$，要求两项范数都非零。在各向异性平面，只需避开 $a=0,b$。在分裂平面上，两个零范数方向给出两个坐标，每个坐标避开 $0$ 和 $b$ 的对应值即可。按这些余数取 $v$ 的球极参数，并使 $v$ 在实数上接近 $1$，然后令 $z=wv^{-1}$，使其具有互补余数，且仍为小旋转。

对这样得到的因子 $r$，平方根的投影向量为 $t=\operatorname{Im}(r)/(1+\operatorname{Re}(r))$。用上述有理三角形得到该平方根的闭路 $P$。在腰线切标架中，以垂直于 $b=e\times(t_\perp/G^2)$ 的平面为镜面。反射矩阵属于 $R$，固定 $i$ 及子午方向，且保持弧体度量。反射固定 $t$ 并反转切向定向，所以反射共轭使旋转取逆。反射路线 $P^*$ 保持顶点同余和两种有理性。在 $P$ 的开头沿 $b$、末尾沿 $a=t_\perp/G^2$ 各加一段短腰线往返。于是两条路线的入口切向相反，出口切向相同且垂直于两种入口切向。先走共同参照路线。各区段的第一遍均走 $P$，启用时第二遍走 $P$，其余走 $P^*$。在同一速率下，逐腿重叠、实际弧长和带符号子午历程相同。两种区段的中间接合都是实际直角，且出口切向相同。各处无向接合角相同，包括相邻区段之间的接合，登记输运仍可不同。

例如取 $G=15$，沿单位坐标轴 $a$ 取有理单位旋子 $(1+xa)/(1-xa)$，其中 $x=9/(25m)$，$m$ 与 $15$ 互素。它模 $9$ 余 $+1$，模 $25$ 余 $-1$。全局符号的两种选择各有一个素数检验不通过。这一旋转属于 $H_{15}$ 且随 $m$ 增长趋于恒等，可在任意窄的带内单独实现。按同样的顶点同余条件，它与恒等旋转无法共用逐腿钟。

### 接近上界的净转角能把每圈钟时和两腿之差约束到什么范围？ {#ou-arc-clock-near-equal-loop-costs}

`MODEL` 在[有限次三角回路扫描](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)中，取实数腿角并允许独立定向各圈法向。若另要求有理余弦，给定总钟时须满足 $e^{-T/(2K)}\in\mathbb Q$。记两腿的无量纲钟时为 $r_i=-\log\cos a_i$、$s_i=-\log\cos b_i$。一圈耗时 $L_i=2K(r_i+s_i)$。对 $N\ge2$，令 $X=T/(4K)$、$x_i=L_i/(4K)$、$v_i=(r_i-s_i)/2$、$\mu=X/N$，于是 $\sum_i x_i=X$、$|v_i|\le x_i$。置 $\psi(x)=f(4Kx)=\arctan(\sinh x)$，设 $S=N\psi(\mu)\le\pi$。若测得的主转角保证 $A\ge S-\epsilon$，则任意一圈的耗时与两腿失衡量 $(x,v)$ 满足
$$
 \arccos\frac{\cosh v}{\cosh x}+(N-1)\psi\!\left(\frac{X-x}{N-1}\right)\ge S-\epsilon .
$$
第一项是这一圈的球面盈角。由凹性，第二项是其余回路的转角之和所能达到的上界。给定该圈两腿后，令其余各圈均分总剩余钟时，每圈内两腿等长，再让各圈法向对齐。这一构造同时达到两项，其和不超过 $S\le\pi$。因此，对实测角的下界，上式给出的区域是精确的，含零长度腿的边界取作极限。[两腿钟时与球面盈角](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

`ARGUED` 同一读数还能给出全部偏差的联合界
$$
 \sum_i\left[\frac{(x_i-\mu)^2(x_i+2\mu)}{6\cosh^2 X}
      +\frac{v_i^2}{2\sinh x_i}\right]\le\epsilon .
$$
当 $x_i=0$ 时第二项取零。因为在 $[0,X]$ 上有 $-\psi''(x)=\sinh(x)/\cosh^2(x)\ge x/\cosh^2 X$，函数 $\psi(x)+x^3/(6\cosh^2 X)$ 为凹函数。对它在 $\mu$ 处的切线界求和即得第一项。记第 $i$ 圈转角为 $\Phi_i$，则 $(\cosh v_i-1)/\cosh x_i=\cos\Phi_i-\cos \psi(x_i)\le(\psi(x_i)-\Phi_i)\tanh x_i$。用 $\cosh v_i-1\ge v_i^2/2$ 并把两种损失相加，再用 $A\le\sum_i\Phi_i$ 即得所示界。

在总时间缩小、偶数 $N$ 固定时，取两腿平衡、法向对齐的各圈，将耗时交替设为 $x_i=(1\pm c)\mu$，其中 $0<c<1$ 固定。由展开 $\psi(x)=x-x^3/6+O(x^5)$ 得 $S-A=Nc^2\mu^3/2+O(N\mu^5)$。此时 $A/S\to1$，各圈耗时仍偏离均值固定的比例。还可直接读出 $N^{-1}\sum_i[(x_i-\mu)/\mu]^2\le3\cosh^2(X)\epsilon/(N\mu^3)$。若 $X$ 有界且 $\epsilon=o(N\mu^3)$，前述界保证各圈耗时的相对均方偏差趋于零。若 $S>\pi$，则精确达到主角 $A=\pi$ 也允许各圈耗时不等。将等时分配稍微调成不等，仍有 $\sum_i \psi(x_i)>\pi$。在保持法向对齐时连续调节两腿之比，即可把转角之和降到 $\pi$。

`CERT` 取 $K=1$、$N=3$、$T=12$、$\epsilon=0.001$ 弧度，各圈耗时的精确可行区间两端近似为 $3.79225810$ 和 $4.20811941$。在第一个不等式中取 $v=0$，分别在 $x=1$ 的两侧二分求根即可复算。按 $T(u)=-K\log\cos u$，两条去程弧各耗时 $Kr$、$Ks$。反向直达弧耗时 $K(r+s)$，使整圈耗时为 $2K(r+s)$。两条去程弧的读数差为 $K|r-s|=2K|v|$。若所选一圈恰好耗时 $4$，则两腿耗时差的绝对值至多为 $2\operatorname{arcosh}[\cosh(1)\cos(\psi(1)-0.001)]$，约为 $0.09693177$。

[朝向损失界](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-loop-orientation-loss)控制各回路法向不同所造成的其余角度亏损。

### 三坐标圆的观测等价可以保留哪些符号？ {#ou-rational-coordinate-circle-normal-core}

`ARGUED` 令 $G$ 为有理单位四元数群，$K$ 为三条有理坐标圆生成的子群，观测类为 $gK$。如果只保留那些能逐槽替换的原有等价，最终还能把哪些有理状态视作同一个？单位元的等价类须是包含于 $K$ 的正规子群，最大的一个是所有共轭的交 $\bigcap_{g\in G}gKg^{-1}$。这里它恰为 $\{1,-1\}$。取其中元素 $x$，设最小公分母为 $D$。分别用 $r=(1+2i+2j)/3$ 和 $s=(1+2i+2k)/3$ 反复共轭。取任一 $t=r,s$，则 $t^{-n}xt^n$ 的坐标分母整除 $D3^{2n}$，而每项属于 $K$，分母与 3 互素。因此分母都整除 $D$。单位球上这样的格点有限，某两个共轭相等，于是 $x$ 与 $t$ 的某个正幂交换。为查这个幂的轴，置 $U_n=3^n(t^n+t^{-n})$。由 $t+t^{-1}=2/3$，有 $U_0=U_1=2$、$U_{n+2}=2U_{n+1}-9U_n$，故 $n\ge1$ 时 $U_n\equiv2^n\pmod3$。正幂若为实数就只能是 $\pm1$，这将使 $3\mid U_n$。所以两个幂分别保有 $i+j$ 和 $i+k$ 方向的非零虚部。与两者都交换的 $x$ 只能是实数，因为四元数交换要求虚部叉积为零。反过来，中心符号确实属于 $K$。在商 $G/\{\pm1\}$ 中把 $x$ 与 $-x$ 视为同一类，得到原观测等价中最粗的可替换细化。 [核的计算与有理数例子](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366483900)

### 合并哪些有理观测类，才能定义三元输运？ {#ou-rational-coordinate-circle-normal-closure}

`ARGUED` 若允许合并原有的观测类，三坐标圆的最小正规包恰由奇分母与模四条件刻画，商群为 $A_4$。这给出 [D.7 的三元下降问题](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)的最细可复合粗化。证明先计算二进局部群，再用 Segev–Seitz 证明的 Margulis–Platonov 定理回到抽象有理群，最后用有理代表元覆盖全部十二类。以下是书面推导，未在本书形式化；所引文献定理只承担明确写出的正规子群步骤。

#### 有符号载体与精确结论 {#ou-rational-circle-closure-statement}

令

$$
D=(-1,-1)_{\mathbb Q}
 =\mathbb Q\langle i,j\rangle/(i^2=j^2=-1,\ ij=-ji),
\qquad k=ij.
$$

对 $q=a+bi+cj+dk$，记

$$
\bar q=a-bi-cj-dk,\qquad
\nu(q)=q\bar q=a^2+b^2+c^2+d^2.
$$

由 $\overline{qr}=\bar r\bar q$ 及 $r\bar r=\nu(r)$ 为标量，有 $\nu(qr)=q(r\bar r)\bar q=\nu(q)\nu(r)$。因此范数一元素的逆是 $\bar q$。取

$$
G=\mathrm{SL}_1(D)(\mathbb Q)=\{q\in D:\nu(q)=1\},\qquad
T_e=\{a+be:a,b\in\mathbb Q,\ a^2+b^2=1\}
\quad(e=i,j,k),
$$

并令 $K=\langle T_i,T_j,T_k\rangle$。这里保留符号，起初 $q,-q$ 是不同元素。令 $M=\langle\!\langle K\rangle\!\rangle_G$ 为抽象正规包，即 $K$ 元素及其逆的共轭所成的有限乘积群；此定义不取任何拓扑闭包。

记 $\mathbb Z_{(2)}=\{a/b:a,b\in\mathbb Z,\ b\text{ 为奇数}\}$，模四约化用奇分母在 $\mathbb Z/4\mathbb Z$ 中的逆。定义

$$
Q_8=\{\pm1,\pm i,\pm j,\pm k\},\qquad
N=\{q\in G:q\in\mathbb Z_{(2)}^4,\ q\bmod4\in Q_8\bmod4\}.
\tag{C1}
$$

要证明的精确结论为

$$
M=N,\qquad G/N\simeq V_4\rtimes C_3\simeq A_4,
\tag{C2}
$$

其中 $C_3$ 的生成元循环置换 $V_4$ 的三个非单位元，且有理点已经满射到全部十二类。令

$$
u=\frac{1+i+j+k}{2},\qquad c=uN.
\tag{C3}
$$

原生卦旋子和双侧门沿用如下定义：

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\qquad
H_{\sigma,\tau}(q)=u_\sigma q u_\tau^{-1},
\qquad \sigma,\tau\in\{\pm1\}^3.
\tag{C4}
$$

八卦各有四枚落在 $c,c^{-1}$ 中。64 个标签在商上只给出四个不同的映射

$$
F_{a,b}(x)=c^a x c^{-b},\qquad a,b\in\{1,-1\},
\tag{C5}
$$

每个映射恰有十六个标签。这些映射生成忠实的 $C_3\times C_3$ 作用，轨道大小为三和九。下文分别证明群的分类与这个特定控制作用，避免把整个非交换堆与原生门的次序混为一谈。

#### 所用正规子群定理及其假设 {#ou-rational-circle-closure-mp}

所用 Margulis–Platonov 结论如下。设 $F$ 为代数数域，$D_F$ 为其上的有限维中心除代数，$\mathbf G=\mathrm{SL}_{1,D_F}$。令 $S$ 是使 $\mathbf G$ 在 $F_v$ 上各向异性的非阿基米德位的有限集合，并取对角映射

$$
\delta:\mathbf G(F)\longrightarrow\prod_{v\in S}\mathbf G(F_v).
$$

每个非中心抽象正规子群 $L\triangleleft\mathbf G(F)$ 都等于 $\delta^{-1}(W)$，其中 $W$ 是该乘积的开正规子群；$S$ 为空时目标取平凡群。这里不要求 $L$ 有限指数。出处为 Yoav Segev 与 Gary M. Seitz，*Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*，*Pacific Journal of Mathematics* **202**(1)（2002），125–225 页：[10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)。完整 MP 陈述在第 125 页，定理 2 在第 126 页证明 $\mathrm{SL}_{1,D_F}$ 情形。[出版社原文](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)

在这里 $F=\mathbb Q$。$D$ 中与 $i,j$ 都交换的元素只能为标量，故其中心为 $\mathbb Q$，维数为四。非零有理四元数的范数为正，逆为 $\bar q/\nu(q)$，故 $D$ 是次数二的除代数。它在代数闭包上为二阶矩阵代数，范数一代数群因而是 $\mathrm{SL}_2$ 的内形式，即绝对几乎单、单连通的 $A_1$ 型群。

局部各向异性位也须核对。在 $2$ 处，若非零四平方向量的和为零，可缩放成二进整坐标且至少一项为奇。模四迫使四项全奇，平方和却模八余四，矛盾。因此范数在 $\mathbb Q_2$ 上各向异性，$D\otimes\mathbb Q_2$ 为除代数。

对奇素数 $p$，平方剩余集合 $\{x^2\}$ 与 $\{-1-y^2\}$ 各有 $(p+1)/2$ 个元素，必相交。解 $x^2+y^2=-1\bmod p$ 中至少一坐标非零，相应导数 $2x$ 或 $2y$ 为单位。固定另一变量，记所得多项式为 $f$。若 $f(x_n)\equiv0\bmod p^n$，唯一选择数位 $a_n\bmod p$ 使 $f(x_n)/p^n+f'(x_n)a_n\equiv0\bmod p$，置 $x_{n+1}=x_n+p^na_n$。导数仍为单位，Taylor 展开给出 $f(x_{n+1})\equiv0\bmod p^{n+1}$。逐次差的 $p$ 进范数至多 $p^{-n}$，故在完备环 $\mathbb Z_p$ 中收敛，由多项式连续性得到精确的 $x^2+y^2=-1$。此时矩阵

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}x&y\\y&-x\end{pmatrix}
$$

满足 $i^2=j^2=-I$、$ij=-ji$。$I$ 为标量，$i$ 为非零斜对称矩阵，而 $j,ij$ 在对称迹零矩阵中的系数行列式为 $-(x^2+y^2)=1$，故这四个矩阵线性无关。因此 $D\otimes\mathbb Q_p\simeq M_2(\mathbb Q_p)$，范数一群是各向同性的 $\mathrm{SL}_2(\mathbb Q_p)$。

次数二除代数与范数一群各向异性的对应不要求剩余特征为奇。分裂代数给出 $\mathrm{SL}_2$ 的对角分裂环面。反过来，在这里所用的无限零特征域上，若范数一群含非平凡分裂环面，它在分裂后的二维表示上有非零、互为相反数的两个权。可取一个域上点，使两特征值为 $t,t^{-1}\in F$，且 $t\ne\pm1$。约化特征恒等式 $(q-t)(q-t^{-1})=0$ 在除代数中迫使 $q=t$ 或 $t^{-1}$，其范数分别为 $t^2,t^{-2}$，均非一，矛盾。这说明 $2$ 处的群确实各向异性。实位也由正范数给出各向异性，但定理的集合只含非阿基米德位。因此

$$
S=\{2\}.
\tag{C6}
$$

$M$ 按定义正规，且含有不与 $j\in G$ 交换的 $i$，所以非中心。上述定理遂给出

$$
M=G\cap W\quad\text{其中 }W\triangleleft G_2\text{ 为开正规子群},\qquad
G_2=\{q\in D\otimes\mathbb Q_2:\nu(q)=1\}.
\tag{C7}
$$

拓扑群的开子群也是闭的，因为补集是其余开陪集之并。这个闭性将把下面的局部逼近转成抽象有理群中的包含关系。

#### 二进局部子群 {#ou-rational-circle-closure-local}

在 $D\otimes\mathbb Q_2$ 中，取 $\mathcal L=\mathbb Z_2[1,i,j,k]$，令

$$
H_2=G_2\cap\mathcal L,\qquad
J_2=\{q\in H_2:q\bmod4\in Q_8\bmod4\}.
\tag{C8}
$$

$\mathcal L$ 对乘法和共轭封闭，故 $H_2$ 为子群，且为闭集。模四同余也是闭条件，故 $J_2$ 闭。下标表示局部群，并非模二约化。

##### 整坐标群的三个陪集

每个 $q\in G_2$ 或属于 $H_2$，或可写成

$$
q=(a+bi+cj+dk)/2,\qquad a,b,c,d\in\mathbb Z_2\text{ 全奇}.
\tag{C9}
$$

若 $q$ 非整，取使 $2^mq$ 为整的最小正整数 $m$。四坐标平方和为 $2^{2m}$，且至少一坐标奇。模四迫使全部奇，模八的平方和为四，因此 $m=1$。这也排除了更低的负坐标赋值。

令 $v=i+j+k$，则 $v^2=-3$，所以 $\nu(u)=1$ 且

$$
u^2=(-1+i+j+k)/2,\qquad u^3=-1.
\tag{C10}
$$

直接相乘得 $uiu^{-1}=j$、$uju^{-1}=k$、$uku^{-1}=i$，故 $u$ 正规化 $H_2$。对 (C9) 中的 $q$，$u^{-1}q$ 以四为公分母的四个分子为

$$
a+b+c+d,\quad b-a+c-d,\quad c-a+d-b,\quad d-a+b-c.
$$

它们模四相同，因为各项与首项之差为两个奇数之和的负二倍。$uq$ 的分子为

$$
a-b-c-d,\quad a+b+d-c,\quad a+c+b-d,\quad a+d+c-b,
$$

也彼此模四相同。两列首项均为偶数，和为 $2a\equiv2\bmod4$，故恰有一整列被四整除。于是 $u^{-1}q,uq$ 恰有一个属于 $H_2$。由 $u^{-1}=-u^2$ 和 $-1\in H_2$，得到

$$
G_2=H_2\ \sqcup\ uH_2\ \sqcup\ u^2H_2.
\tag{C11}
$$

$u,u^2$ 均非整，且 $u^{-1}u^2=u\notin H_2$，故三陪集互异。结合正规化，$H_2\triangleleft G_2$，指数为三。这是[有理象限路径三类计算](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)在局部群上的对应计算。

##### $H_2$ 内的四类

记约化映射为 $\rho_4:\mathcal L\to\mathcal L/4\mathcal L$；$\bar q$ 仍只表示四元数共轭。取

$$
\mathcal B=\{1,\ 1+2(i+j),\ 1+2(j+k),\ 1+2(k+i)\}
\subset\mathcal L/4\mathcal L.
\tag{C12}
$$

乘法中的交叉项都含因子四，故乘积就是三个二倍虚坐标系数的模二相加。于是 $\mathcal B$ 为四元群，与下列加法群相同：

$$
E=\{(\epsilon_i,\epsilon_j,\epsilon_k)\in\mathbb F_2^3:
\epsilon_i+\epsilon_j+\epsilon_k=0\}.
\tag{C13}
$$

坐标单位共轭只改变虚坐标的符号，而模四有 $2=-2$，所以 $\mathcal B$ 与 $Q_8\bmod4$ 交换，两者交集为 $\{1\}$。

对 $h\in H_2$，范数方程模四说明恰有一个奇坐标。唯一选择一个 $Q_8$ 元素左乘，使该坐标成为标量且模四余一，其余坐标为偶。再模八，三个虚坐标中模四余二的恰有零个或两个。因此

$$
\rho_4(h)\in(Q_8\bmod4)\mathcal B.
\tag{C14}
$$

两群交换且交集平凡，故分解唯一，$Q_8\bmod4$ 在 $H_2$ 的约化像中正规，因而 $J_2\triangleleft H_2$。

四个 $\mathcal B$ 因子都有有理提升。取

$$
w=\frac{-1+2j-2k}{3}.
\tag{C15}
$$

其范数为 $(1+4+4)/9=1$，且 $3^{-1}=3\bmod4$ 给出余数 $1+2(j+k)$。共轭 $uwu^{-1},u^2wu^{-2}$ 给出另两个非零余数。因此

$$
H_2/J_2\simeq\mathcal B\simeq E\simeq V_4.
\tag{C16}
$$

$u$ 的共轭保持 $Q_8\bmod4$ 并循环 $\mathcal B$ 的三个非单位元，故正规化 $J_2$。由 (C11)，$J_2\triangleleft G_2$。商中的 $uJ_2$ 由 (C10) 为三阶，非整性保证其非平凡，故给出 (C16) 的补群。因此

$$
G_2/J_2\simeq E\rtimes_\alpha\mathbb Z/3\mathbb Z,\qquad
\alpha(\epsilon_i,\epsilon_j,\epsilon_k)=(\epsilon_k,\epsilon_i,\epsilon_j),
\tag{C17}
$$

其乘法为

$$
(v,t)(z,s)=(v+\alpha^t z,t+s).
\tag{C18}
$$

这是十二元群 $A_4$：依次将 $wJ_2,uwu^{-1}J_2,u^2wu^{-2}J_2$ 映到 $(12)(34),(13)(24),(14)(23)$，将 $uJ_2$ 映到 $(234)$。后者的共轭按同一次序循环这三个双换位，因而给出上述半直积的同构。

##### 三坐标圆群的精确局部闭包 {#ou-rational-circle-closure-approximation}

先证 $K\subset J_2$。对有理坐标圆元素，清分母得到本原整数式 $A^2+B^2=C^2$、$C>0$。若 $C$ 为偶，模四迫使 $A,B$ 全偶，矛盾。因此 $C$ 为奇，$A,B$ 恰有一个奇；模八又迫使偶坐标被四整除。故模四余数为 $\pm1,\pm e$ 之一。这包括零坐标和极点 $\pm1,\pm e$。全部生成元及其有限乘积的余数均在 $Q_8\bmod4$，所以属于 $J_2$。

再给每个 $x\in J_2$ 构造 $K$ 中的有限词逼近。取 $g_2\in Q_8\subset K$ 使 $g_2\equiv x\bmod4$。归纳设 $r\ge2$、$g_r\in K$ 且 $g_r\equiv x\bmod2^r$，则

$$
g_r^{-1}x=1+2^r z,\qquad z\in\mathcal L.
$$

范数一条件给出

$$
\operatorname{Re}z=-2^{r-1}\nu(z).
\tag{C19}
$$

因此标量下一数位为零，三个虚部数位则可任取。对 $e=i,j,k$，置 $t_r=2^{r-1}$，取有理圆元素

$$
C_{e,r}=\frac{1-t_r^2+2t_r e}{1+t_r^2}\in T_e.
$$

恒等式 $(1-t^2)^2+4t^2=(1+t^2)^2$ 给出其范数一，分母为奇，且

$$
C_{e,r}\equiv1+2^r e\pmod{2^{r+1}}.
\tag{C20}
$$

实部与一之差为 $-2t_r^2/(1+t_r^2)$，赋值 $2r-1\ge r+1$；虚部为 $2^r/(1+2^{2r-2})\equiv2^r\bmod2^{r+1}$。初始 $r=2$ 也满足这些界，标量差的赋值为三。

选择 $\epsilon_e\in\{0,1\}$ 匹配 $z\bmod2$ 的三个虚部数位，置

$$
g_{r+1}=g_r C_{i,r}^{\epsilon_i}C_{j,r}^{\epsilon_j}C_{k,r}^{\epsilon_k}.
$$

两个修正项的交叉积赋值至少为 $2r\ge r+1$，由 (C19)–(C20) 得 $g_{r+1}\equiv x\bmod2^{r+1}$。每个 $g_r$ 都是三坐标圆中的有限有理词，且 $x-g_r\in2^r\mathcal L$。最大坐标二进范数下的误差至多为 $2^{-r}$，故 $g_r\to x$。$J_2$ 闭且含 $K$，所以

$$
\overline K^{\,G_2}=J_2.
\tag{C21}
$$

这一序列只证明局部闭包；它不把无限词当作 $K$ 的元素，也不要求有理点的极限仍有理。

#### 两个全局包含关系与有理满射 {#ou-rational-circle-closure-global}

由 $\mathbb Q\cap\mathbb Z_2=\mathbb Z_{(2)}$ 且模四约化一致，$G\cap J_2$ 恰为 (C1) 的 $N$。$J_2\triangleleft G_2$ 给出 $N\triangleleft G$，又有 $K\subset N$，由正规包的最小性得

$$
M\subseteq N.
\tag{C22}
$$

反向用 (C7)：闭子群 $W$ 含 $M$，故含 $K$ 及其 (C21) 中的局部闭包 $J_2$。因此

$$
N=G\cap J_2\subseteq G\cap W=M.
\tag{C23}
$$

这证明抽象有理群中的 $M=N$。同余逼近本身只给出 (C21)，此处的全局反向包含确实还用到了 MP 定理。

限制局部商映射得到单射 $G/N\hookrightarrow G_2/J_2$。四个有理范数一代表元 $1,w,uwu^{-1},u^2wu^{-2}$ 已给出 $E$ 的全部元素。将它们分别右乘 $1,u,u^2$，得到 $E\times\mathbb Z/3\mathbb Z$ 中每一对 $(v,t)$ 的有理代表元。不同的 $t$ 由 (C11) 区分，同一 $t$ 的不同 $v$ 由 (C16) 区分。因此有理商已经满射，(C2) 成立。

商映射也可显式读出。对 $q\in G$，唯一选择 $t\in\{0,1,2\}$ 使 $h=qu^{-t}\in H_2$，唯一分解 $\rho_4(h)=ab$，其中 $a\in Q_8\bmod4$、$b\in\mathcal B$，再把 $b$ 对应为 $v\in E$。于是 $qN\mapsto(v,t)$，乘法由 $u$ 的共轭给出 (C18)。这不仅是十二个标签，也规定了类的乘法。

抽象等式保证 $N$ 元素是有限个坐标圆元素的共轭之积；证明没有给出词长上界或分解算法。逐位局部逼近本身不产生这一有限表达式。

#### 泛性质、正规核与更大的纯单位群 {#ou-rational-circle-closure-universal}

在 $G$ 上取堆运算 $[x,y,z]=xy^{-1}z$。堆是满足三元消去与结合恒等式的结构，这里各恒等式直接来自群运算。堆同余指使三个槽的运算都与等价代表元无关的等价关系。

令 $L$ 为某个堆同余中的单位元类。由 $[a,1,b]=ab$、$[1,a,1]=a^{-1}$，$L$ 是子群。若 $a\sim1$，先得到 $ga\sim g$，再用 $[ga,g,1]$ 得 $gag^{-1}\sim1$，故 $L\triangleleft G$。若 $x\sim y$，则 $[1,x,y]=x^{-1}y\sim1$；反过来由 $[x,1,x^{-1}y]=y\sim[x,1,1]=x$ 得原等价。每类恰是 $xL$。每个正规子群反过来也由商群运算给出堆同余。

[原生观测类](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)为 $qK$，所以同余粗化原观测恰在 $K\subseteq L$ 时成立。此时 $N\subseteq L$。因而 $G/N$ 是原生关系的**最细可三元复合粗化**，而 $qN\mapsto qL$ 是与商映射交换、保持堆运算的唯一因子映射。更一般地，任何在各 $qK$ 上恒定的堆映射都唯一经过 $G/N$：用 $1$ 的像作为临时原点，将其变为群同态，其核就是含 $K$ 的正规子群。

上面的[正规核计算](#ou-rational-coordinate-circle-normal-core)给出的是相反方向：$\operatorname{core}_G(K)=\{1,-1\}$ 是包含于 $K$ 的最大正规子群，提供最粗的可三元复合**细化**。自然满射为

$$
G/\{\pm1\}\longrightarrow G/K\longrightarrow G/N.
$$

中间的 $G/K$ 是承载原生门作用的观测集合，不承载不受限制的堆运算。已有不正规见证 $r=(1+2i+2j)/3$ 满足 $r^{-1}ir=(i+8j+4k)/9\notin K$，因为 $K$ 中分母都与三互素；该共轭却由正规性属于 $N$。所以 $K\subsetneq N$。

另用 $R$ 表示由**全部**有理纯虚范数一四元数生成的群，以免与所引章节局部的 $K$ 混用。[三类标签](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)及[有理象限连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)已给出 $R=G\cap H_2$、指数为三；其步允许任意有理纯单位，不限于三个坐标圆。这里 $w=((i+2j+2k)/3)i$ 为两个纯单位的乘积，故 $w\in R$，但 (C15) 的模四余数不在 $Q_8\bmod4$，所以 $w\notin N$。又有 $u\notin R$。因此

$$
K\subsetneq N\subsetneq R\subsetneq G,\qquad
G/R\simeq C_3,\qquad R/N\simeq V_4.
$$

$R$ 的识别沿用该处的书面证明，(C2) 的证明不依赖它。分母与三互素的子群、模 $3^n$ 有限像、一般有理射线和实数完成载体也各有自己的定义，均不替代这里的 $G,K,N$。[D.7 的载体比较](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)

改变有理观测标架时，固定的十二类分割未必保持。[有理观测标架与共同堆商](appendix-a-rational-observer-frames.md#ou-rational-observer-frames)给出全部非零有理共轭下的协变商族，并证明：若要求一个堆同余同时粗化所有标架分割，最细者恰为这里的 $G/R\simeq C_3$；逐点标架不变还须另加要求。

#### 原生门在十二类上的实际作用 {#ou-rational-circle-closure-native-action}

沿用[原生卦旋子与 Hurwitz 群](https://github.com/the-omega-institute/trureturing-books/blob/8634470f75e67e59592e372cb20e6600b242f4ad/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)的定义。$u$ 正规化 $Q_8$、$u^3=-1\in Q_8$，且三陪集互异，所以

$$
\mathcal H=\langle Q_8,u\rangle=Q_8\sqcup Q_8u\sqcup Q_8u^2
$$

恰有 24 个元素，即八个轴向单位和十六个半整数单位。已有的 $\mathcal H/Q_8\simeq C_3$ 在此给出商作用：另十六个元素非整，故 $\mathcal H\cap N=Q_8$，其像恰为 $C=\langle c\rangle$，$c$ 为三阶。

$Q_8u$ 中实部为正的四枚卦旋子是

$$
u,\quad -iu=\frac{1-i+j-k}{2},\quad
-ju=\frac{1-i-j+k}{2},\quad -ku=\frac{1+i-j-k}{2}.
$$

它们的符号乘积 $\sigma_1\sigma_2\sigma_3=+1$，像为 $c$。取逆同时反转三个虚部符号，恰给出其余四卦，符号乘积为负、像为 $c^{-1}$。左、右各从指定类的四枚中选一枚，每个 $(a,b)$ 恰有十六个标签。$N$ 正规保证 (C4) 在商上良定义，诱导 (C5)。

对任意 $r,s\in\mathbb Z/3\mathbb Z$，写 $F_{r,s}(x)=c^rxc^{-s}$。复合律为

$$
F_{r,s}\circ F_{t,z}=F_{r+t,s+z}.
\tag{C24}
$$

在 (C18) 的坐标上，作用为

$$
F_{r,s}(v,t)=(\alpha^r v,t+r-s).
\tag{C25}
$$

$v=0$ 时，三个 $C$ 元素构成传递轨道。$v\ne0$ 时，三个 $\alpha^r v$ 互异且遍历 $E\setminus\{0\}$，固定 $r$ 后改变 $s$ 又遍历第二坐标。因此另九个元素为一轨道，任意两点之间恰有一个 $(r,s)$，从而作用忠实。四个 (C5) 互异，且 $(1,1),(1,-1)$ 的行列式为 $-2=1\bmod3$，已生成 $(\mathbb Z/3\mathbb Z)^2$。这证明全部映射、标签与轨道计数。

整个商堆仍非交换。对非零 $v=wN\in E$，有

$$
[c,1,v]=cv\ne vc=[v,1,c],
$$

因为 $\alpha v\ne v$。这给出法则 III 中次序敏感的存在性子句。但 (C24) 说明这些特定原生**变换**彼此交换。像依次为 $(a_j,b_j)$ 的词只作用为 $F_{\sum a_j,\sum b_j}$，和取模三，与词序无关。从 $1N$ 出发只能留在 $C$，末态为 $c^{\sum a_j-\sum b_j}$；九点轨道也由同一变换恒等式丢失词序。这项抹序已经来自已有 Hurwitz/$Q_8$ 计算：消去 $Q_8$ 后，两侧原生因子各落在同一循环子群。整个 $A_4$ 的非交换输入不恢复这些算子丢掉的次序。

#### 读数、稠密纤维与有序缝合的边界 {#ou-rational-circle-closure-readouts}

分类给出 [D.7 的三元下降](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)所需的全局粗化及其确切信息损失。若要保留更多信息，正规核则给出相反方向的细化。这个十二元算术商不同于十二条射影 Hurwitz 射线：在 24 个 Hurwitz 单位上，它只留下三个类。

原有有符号核为

$$
\kappa_\Omega(q,r)=\frac{1+\operatorname{Re}(\bar q r)}2.
$$

它不下降到 $G/N$。因为 $i\in T_i\subset N$，$1N=iN$，但 $\kappa_\Omega(1,1)=1$、$\kappa_\Omega(1,i)=1/2$；任何只依赖两个商类的函数都必须给出相同读数。因此不能从这个商继承原核的忠实保真、Gram 模型或秩五特征重构。另选核是额外的数据与论证义务。

每个纤维在实弦拓扑下稠密。对每个坐标轴，参数式

$$
C_e(t)=\frac{1-t^2+2te}{1+t^2},\qquad t\in\mathbb Q,
$$

稠密覆盖实坐标圆：实参数连续覆盖除 $-1$ 外的圆，有理参数逼近任意实参数，而 $-1$ 本身在 $T_e$ 中。实坐标圆生成 $S^3$。具体写 $q=a+bj$，$a,b\in\mathbb C_i$、$|a|^2+|b|^2=1$，选 $\beta\in[0,\pi/2]$ 使 $\cos\beta=|a|$、$\sin\beta=|b|$，再选 $\alpha+\gamma,\alpha-\gamma$ 为非零 $a,b$ 的相位，则

$$
q=e^{i\alpha}(\cos\beta+j\sin\beta)e^{i\gamma}.
$$

$a$ 或 $b$ 为零时其相位任取，同式仍成立。分别用有理圆因子逼近这三个因子，有限乘法连续性给出 $K$ 在 $S^3$ 中稠密。因此每个 $qN\supset qK$ 都在 $S^3$ 及子空间 $G$ 中稠密。

若 $f:G\to Y$ 在实弦拓扑下连续，$Y$ 为度量空间，且 $f$ 在各 $qN$ 上恒定，固定一个纤维，对任意 $y\in G$ 选其中收敛到 $y$ 的序列。常值像收敛到 $f(y)$，极限唯一，故 $f$ 全局恒定。两个稠密纤维的积也稠密，同理可证任何经过 $(G/N)^2$ 的连续两点读数恒定。异类之间的实弦距因而没有一致的正下界。这使用已有的实稠密性，未给出物理噪声估计。

有序缝合仍使用[完整十二参考观测](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)及必要的中心符号信息。十二参考记录在 $D^\times/\mathbb Q^\times$ 上单射，可以解码、按射影次序相乘、再编码。限制在有理范数一旋子时，其类为中心符号对。一般有理射线未必有有理范数一代表，故两种载体不等同。完整 Hopf 旋转读数仍识别 $P,-P$；D.7 中严格高于 $1/2$ 的有符号标量比较，或在区间上从单位元固定的连续提升，才在各自假设下给出所需符号。

D.7 的有序缝合论证要求完整的有序区间读数、双不变弦距，以及对所有子区间成立的 $Lh^q$ 缺陷界，$q>1$。极限取在完备的实单位旋子球或对应提升对上，而非不完备的有理群中。其加细误差至多 $2^q\zeta(q)Lh\delta^{q-1}$，正因 $q>1$ 才趋于零。十二元不连续算术标签不提供这些假设；此处不交换取商与缝合极限，缝合后的实极限也未必有理。

上述代数不使用 RH 或零点取样。已引用的 RH 定理仍承担其原有算术步骤，制备、度量和钟的物理标定各须自己的输入。堆的非交换性也不提供完整法则 III 的极小性、秩五重构、物理尺度、耦合常数或代数到物理的选择原则。

### 两个有理旋转能到达多少个观测类？ {#ou-rational-coordinate-circle-free-orbits}

`ARGUED` 以三条有理坐标圆生成的子群 $K$ 为单位类的稳定子，在有理单位四元数群 $G$ 的类 $gK$ 上逐次左乘。从任一个观测类起步，只给两种旋转及其逆，走 $n$ 步以内能到几个不同的类？选择 $a=(1+2i+2j)/3$、$b=(1+2i-2j)/3$，答案在每个起点都是 $2\cdot3^n-1$。把两个相邻的互逆旋转删去后，每条剩下的路径都有不同的终点。可从分母看出这一点。将 $a,a^{-1},b,b^{-1}$ 的四元数分子模 $3$，用满足四元数关系的矩阵 $i\mapsto\left(\begin{smallmatrix}0&1\\2&0\end{smallmatrix}\right)$、$j\mapsto\left(\begin{smallmatrix}1&1\\1&2\end{smallmatrix}\right)$ 表示。四个分子的像直线分别由 $(1,2),(1,0),(1,1),(0,1)$ 张成，每个的核是其逆字母的像。相邻字母不互逆时，秩一矩阵的乘积一直保有首字母的像和末字母的核。故每个长度 $m$ 的约化字至少有一个分子不被 $3$ 整除，最小公分母恰为 $3^m$。

换到起点 $gK$，稳定子变为 $gKg^{-1}$。设 $g$ 的最小公分母中 $3$ 的指数为 $d$。由于 $K$ 的分母与 $3$ 互素，稳定子全体的分母指数至多为 $2d$。一个非空约化字可写为 $vuv^{-1}$，其中 $u$ 非空且循环约化。其 $t$ 次幂的分母指数为 $2|v|+t|u|$，随 $t$ 无界，故这个字不可能固定 $gK$。从任一起点出发，长度 $m\ge1$ 的一层遂有 $4\cdot3^{m-1}$ 个类。把各层与起点相加即得计数。 [模三矩阵与路径计数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366873194)

`ARGUED` 从一个起点只能走遍其中一棵四正则树。以 $p=7$ 为例，三条坐标圆的分母都与 $7$ 互素，因为 $A^2+B^2\equiv0\bmod7$ 迫使两项均为零。四个字母也都在 $7$ 处整。由左右乘及再乘逆元，$d_7(g)=v_7(\operatorname{den}(g))$ 在每个双陪集 $\langle a,b\rangle gK$ 上恒定。令 $P=2+3i+6j$。它的范数为 $49$、迹为 $4$，故 $P^m\equiv4^{m-1}P\bmod7$ 对 $m\ge1$ 非零。于是 $(P/7)^m$ 的标号恰为 $m$，全图有可数无穷个树分支。对每个 $p\equiv3\bmod4,\ p\ne3$ 都有同样的分支不变量。四平方定理给出范数为 $p$、实部 $h\ne0$ 的整数四元数 $\alpha$。此时 $0<h^2<p$，$\alpha^2$ 的实部 $2h^2-p$ 是模 $p$ 的单位。把同一幂递推用于 $\alpha^2/p$，即可沿这个素数取任意标号，而在其他素数处保持整性。选有限个不同素数并将对应旋子幂相乘，就能同时指定完整的一组有限支撑标号。 [分支标号及整数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367983953)

`ARGUED` 现在用这些旋转共轭一个非中心状态，几步能让坐标分母首次出现因子 $3$？设 $x=(A+Bi+Cj+Ek)/D$ 已取最小正分母且 $3\nmid D$，令 $s=\min(v_3(B),v_3(C),v_3(E))$，其中 $v_3(0)=+\infty$。沿至多 $n$ 个字母，有
$$
\max_{|w|\le n}v_3\!\left(\operatorname{den}(w^{-1}xw)\right)=\max(0,2n-s).
$$
共轭保留标量部，每个字母与其逆的分母均为 $3$，给出右侧上界。为使它取等，先从虚部分子中除掉共同的 $3^s$。余下的纯虚四元数模 $3$ 为非零迹零矩阵 $Y$，因为上述表示把 $1,i,j,k$ 映为四个线性无关的矩阵。在四条像直线中选一条不受 $Y$ 保持的 $L$，这总能做到，因为非标量二阶矩阵至多保持两条直线。令 $P$ 为对应字母的分子矩阵，$Q$ 为其逆字母的分子矩阵。两者秩一、迹为 $2$，故 $P^n=2^{n-1}P$、$Q^n=2^{n-1}Q$，且 $\ker Q=L=\operatorname{im}P$。于是 $Q^n Y P^n\ne0$ 对每一 $n\ge1$ 都成立。同一字母反复使用便达到上界。若在长度恰为 $n$ 的约化字中均匀选择一条路径，还能算出读数达到上界的比例。令 $r$ 为本原虚部的三个坐标中模 3 非零的个数。当 $2n>s$，对 $r=1,2,3$，所求比例依次为 $1,1/2,3/4$。写 $w=t_1\cdots t_n$，每个字母分子的秩一矩阵都是列乘行。相邻字母不互逆时两者的中间行列积非零，所以整字分子 $P$ 仍有秩一，像为首字母的直线 $L_{t_1}$。因此 $\operatorname{adj}(P)YP\ne0$ 等价于 $Y$ 不保持这条直线。由特征多项式 $\lambda^2+u^2+v^2+z^2$，三种情形各保有零、二、一条直线。每个首字母有 $3^{n-1}$ 个约化延伸，所以上述比例也给出一条无限非回头路径在所有 $2n>s$ 的深度同时达到上界的概率。 [约化路径的首字母计数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368519395) 首次出现分母因子 $3$ 恰需 $\lfloor s/2\rfloor+1$ 步。这提供离开 $K$ 的证据。取 $h=3^s$，第一条坐标圆上的状态 $((1-h^2)+2h\,i)/(1+h^2)$ 说明这项等待可以任意长。 [最短检出深度与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367620290)

分母指数究竟比上界低多少，也可沿着同一路径读出。令 $E=2n-s>0$，记实际指数为 $e(w)$，给定 $1\le m\le E$。先取纯虚整数四元数 $Y_{\mathbb Z}=(Dx-A)/3^s$。在 $\mathbb Z/3^m\mathbb Z$ 中取满足 $z^2=-2$ 且 $z\equiv1\pmod3$ 的唯一根。以 $i=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$、$j=\left(\begin{smallmatrix}1&z\\z&-1\end{smallmatrix}\right)$ 表示四元数，$k_{\mathbb H}=ij$。记 $Y$ 为 $Y_{\mathbb Z}$ 在此表示下的矩阵。取前 $k=\lceil m/2\rceil$ 个字母的整数分子乘积 $P_k$，记其矩阵的像为 $L$。则 $E-e(w)\ge m$ 恰在 $Y L\subseteq L$ 时成立。事实上 $P_k$ 有一个可逆元素，行列式 $3^{2k}$ 在此模数下为零，故其像是一个自由秩一的直和项。延伸约化字后，$P_n$ 的像包含于 $L$ 且模 3 非零，所以仍为 $L$，也正是 $\operatorname{adj}(P_n)$ 的核。

在初态 $x=(-17+6i+6j)/19$ 上，所需前缀长度可以逐档检验。设 $J$ 是字首连续 $a^{\pm1}$ 的个数。这些字母与 $x$ 交换，余字若非空就从 $b^{\pm1}$ 起步并达到自身的上界，故 $e(w)=\max(0,2(n-J)-1)$。对均匀约化字，$\Pr(J=0)=1/2$，内档 $\Pr(J=j)=3^{-j}$（$1\le j<n$），而 $\Pr(J=n)=1/(2\cdot3^{n-1})$。比较 $a^n$ 与 $a^{k-1}b^{n-k+1}$，二者损失分别为 $2n-1$ 和 $2k-2$。它们共享前 $k-1$ 个字母，正好说明再少看一步便不足以判别这档损失。 [模素数幂的证明与整数算例](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369162795)

沿一条无限路径，把各层像线按模数相容地拼起来，得到一条三进直线 $\ell$。若两条路径在共同的 $j$ 个字母后分开，余字的首字母给出模 3 不同的方向。左乘共同前缀的分子后，两根本原列向量的行列式恰含 $2j$ 个因子 3。所以路径在模 $3^{2j+1}$ 已经可区分。记 $M$ 为像线仍受 $Y$ 保持的最大模数指数，第一层即失败取零。若 $\ell$ 是特征线，则所有层都保持，分母指数始终为零。这样的路径至多两条。其余路径在全部深度满足 $e(w_n)=\max(0,2n-s-M)$。均匀非回头路径因而几乎必然以固定的损失进入斜率为二的增长。

损失的尾概率可由平方同余估计。令 $N=u^2+v^2+z^2$，$R_m$ 为 $t^2\equiv-N\pmod{3^m}$ 的根数。由于 $Y$ 模三非标量，取一组基 $(v_0,Yv_0)$ 后，不变线的坐标正是 $(t,1)$。不同的 $\lceil m/2\rceil$ 字母前缀已在该模数下分开，故 $\Pr(M\ge m)\le R_m/(4\cdot3^{\lceil m/2\rceil-1})$。上述 $i+j$ 方向逐档达到此界，$\mathbb E M=3/2$。把虚部改成 $6j+6k$，保留同一标量部和分母，则平方和不变；模三有两条不变首线，模九却无一条首线不变，$M$ 以相同概率取零或一。 [不变线的计数与两种尾分布](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369422679)

## 普通有理法线标架上的加强整数间隙 {#ou-app-rational-normal-chart-integer-gap}

`ARGUED` 在三个普通有理标架注册中使用公共正分母 $D$。每个整数法线为 $a=(Y-X,b)$，其中 $X,Y$ 为正整数，$X^2+Y^2=D^2$，二维或三维横向坐标满足 $b\cdot b=(X+Y)^2$。该法线模平方为 $N=2D^2$。对互异且两两锐角的法线顶点 $a,b_0,c$，令 $U=a\cdot b_0$、$V=b_0\cdot c$、$W=a\cdot c$、$P=UV$、$R=NW$。折行读数是逐腿重置的法线对数钟之和 $-\log(U/N)-\log(V/N)$。减去直达钟 $-\log(W/N)$，差值精确为 $\log(R/P)$。三个整数重叠均介于 1 与 $N-1$ 之间。 [法线对数钟与重置约定](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`ARGUED` 一般整数壳上的形式化混合 Gram 间隙允许极值构型 $U=V=N-1,W=N-2$。普通圆弧体标架排除此构型。所有注册法线的第一坐标与 $D$ 同奇偶。若极值构型成立，则 $a-b_0$ 与 $c-b_0$ 的模平方均为二，互点积为零。由奇偶性，两者第一坐标为零。至多三维横向空间中，两个各有两个 $\pm1$ 分量的正交向量必有相同支撑。经有符号坐标置换可写为 $(1,1,0),(1,-1,0)$。等模长条件迫使 $b_0$ 的相应两个横向坐标为 $(-1,0)$。其剩余横向坐标若为 $z$，则整数横向长度 $m=X+Y$ 满足 $m^2-z^2=1$。因式分解迫使 $m=1$，与 $m>D$ 矛盾。 [一般整数壳上的混合 Gram 间隙](appendix-a-rational-orthogonal-gates.md#thm-ou-integer-clock-products)

`ARGUED` 令 $t=\lceil2\sqrt{N-1}\rceil$、$Q=\lfloor(2N-t)^2/4\rfloor$。若 $|P-R|=1$，令 $i=N-U$、$j=N-V$，则 $ij\equiv\pm1\pmod N$。$ij=1$ 唯一对应上述排除的极值构型。因此 $ij\ge N-1$ 且 $i+j\ge t$。由算术平均界有 $4P\le(2N-i-j)^2\le(2N-t)^2$，故 $P\le Q$。若 $|P-R|\ge2$，写 $N=2h$、$h\ge4$，则 $t\le h+2$ 给出 $(2N-t)^2-2(N-1)^2\ge h(h-4)+2\ge2$。整数平方模 4 为 0 或 1，所以 $2Q>(N-1)^2\ge P$。两种情况下 $P\ne R$ 均得到

$$
Q|P-R|\ge\min(P,R),\qquad
|\log(R/P)|\ge\log(1+1/Q).
$$

这里 $Q\le(N-\sqrt{N-1})^2$，加强了一般整数壳下界。

`ARGUED` 在普通有理标架的三维横向空间中，取正整数 $D$、整数 $m>1$，使 $m^2=2D^2-1$，并取整数 $r,s$ 使 $2m-1=r^2+s^2$。由第一个等式，$m$ 为奇数，故 $X=(m-1)/2,Y=(m+1)/2$ 是正整数毕氏腿。取 $b_0=(1,0,0,m)$、$a=(1,r,s,m-1)$、$c=(1,-s,r,m-1)$。三根横向向量的长度都是 $m$。代入得 $U=V=N-m$、$W=N-2m+1$，且 $t=2m$。因此 $P=Q=(N-m)^2$、$R=P+1$，达到整数下界。普通有理归一标架使用上述分母约定。有理投影的腰部例可能具有无理的归一旋量坐标，需使用相应的分母约定。

<a id="ou-app-rational-normal-chart-fixed-witnesses"></a>

`CERT` 四组固定输入 $(D,m,r,s)$ 为 $(5,7,2,3)$、$(29,41,0,9)$、$(169,239,6,21)$、$(985,1393,9,52)$。对每组按上式生成法线，直接取整数点积，核对 $UV=Q$、$NW=Q+1$，依次得到 $Q=1849,2692881,3235675689,3759942049249$。在 $D=5$ 时，$X=3,Y=4$，法线为 $(1,2,3,6),(1,0,0,7),(1,-3,2,6)$，给出 $N=50,U=V=43,W=37$，故 $R/P=1850/1849$。[固定提交中的原算例与构造](https://github.com/the-omega-institute/trureturing-books/blob/dfb6ed10849cab6ae5ab057f68e966aaf98d6588/books/omega-unification/zh/ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-orthogonal-normal-chart-integer-gap)

## 共同子午线方向未知时的记忆读数 {#ou-actual-body-memory-axes}

`MODEL` 沿用[反射商上的端点制备](appendix-g-arc-body-reflection-quotient.md#ou-actual-body-global-hopf-quotient)。斜率 $t$ 给出径向参数 $m(t)=1/(1+t^2)$。若只知道两个端点在同一条子午线上，怎样选定读轴？允许整个标架相对仪器作未知的共同转动。于是子午线方向 $e$ 可为任意单位纯虚向量。等价地，可以把锚和两个端点共同右移，两个相对旋子的虚部随之作同一个转动。仪器在折叠为圆盘报告之前分别测量两个端点，保留端点和读轴的标签，每次只记录记忆份额与其正交补中较小的一份。以下要从已知的第一份径向参数 $p=m(n)$ 和观测恢复第二份 $q=m(u_n)$，不预先代入第二条射线的斜率。

`ARGUED` 读轴 $w$ 对应记忆平面 $\operatorname{span}_{\mathbb R}\{1,w\}$。把相对旋量 $\sqrt p+e\sqrt{1-p}$ 投到平面外，得到能量 $(1-p)t_w$，其中 $t_w=1-(e\cdot w)^2$。令 $f(x)=\min(x,1-x)$。分别记两次读数为

$$
X_w=f((1-p)t_w),\qquad Y_w=f((1-q)t_w).
$$

取 $T(x)=\bar h xh$，其中 $h=(1+i+j+k)/2$。先用 $w=i,j,k$，也就是在同一扇窗前依次用恒等门、$T$、$T^2$。若 $0\le p,q\le1/4$，令 $E=\max_w|Y_w-X_w|$，任选达到最大值的轴 $w_*$。则

$$
\begin{aligned}
E&=|p-q|\max_w t_w,\\
\tfrac23|p-q|&\le E\le |p-q|,\\
q&=p+(1-p)\frac{Y_{w_*}-X_{w_*}}{1-X_{w_*}}.
\end{aligned}
$$

事实上，三个 $t_w$ 之和为 $2$。在 $t_w\ge2/3$ 的轴上，两个输入都至少为 $1/2$，故 $Y_w-X_w=(q-p)t_w$。其余轴由 $f$ 的 $1$-Lipschitz 性给出 $|Y_w-X_w|\le |p-q|t_w$。若 $p\ne q$，每根取到最大差的轴都有 $1-X_{w_*}=(1-p)t_{w_*}$。若 $p=q$，恢复式直接成立。取 $e=(i+j+k)/\sqrt3$ 和 $e=i$ 分别达到两端。每次读数的绝对误差至多为 $\varepsilon$ 时，$E$ 的误差至多为 $2\varepsilon$。

**两根固定轴为什么不够？** 取任意不同的 $p,q\in[0,1/4]$。若两根轴同时满足 $t_w=1/(2-p-q)$，每根轴的两个输入之和都是 $1$，全部读数与第二个端点重复第一个端点时相同。这样的方向总能选出。先调换轴的正负使夹角不超过直角。单位角平分线在两轴上的投影都至少为 $1/\sqrt2$。将它转向两轴的共同法向，直到两个投影同时等于 $\sqrt{1-1/(2-p-q)}$ 即可。这里比较的是预先固定的实读轴。

**算术斜率落在哪一侧？** 当 $n=3$，$p=1/10$ 而 $q=16/41$。取上述体对角方向，三个 $Y_w$ 都为 $50/123$。把 $q$ 换成 $9/82$，三个报告完全不变，格拉姆量却从 $49/410$ 变为 $(9-\sqrt{73})^2/820$。后一斜率是实数 $\sqrt{73}/3$，只用来检验从未知实斜率反演的范围。

当 $n\ge4$，$u_n\ge u_4=15/8$，故 $p,q<1/4$。代入反射商一节的差角公式即可由 $p,q$ 还原 $D_n$。还可直接使用最大差 $E_n$。由差角公式，

$$
|p-q|=\sqrt{D_n}\,\frac{n+u_n}{\sqrt{1+n^2}\sqrt{1+u_n^2}}.
$$

这里的分式与 $1/n$ 同阶，单靠整数估计即可看出。对 $0\le j<n$，$n\binom{n-1}{j}$ 整除 $L_n$。逐个素数幂 $d$ 看阶乘比，其对相应素数指数的贡献为 $\lfloor n/d\rfloor-\lfloor j/d\rfloor-\lfloor(n-1-j)/d\rfloor$，只能是 $0$ 或 $1$，且 $d>n$ 时为 $0$。取最大的二项系数得 $L_n\ge2^{n-1}$，故 $u_n\ge b/2\ge(n-1)/2$。于是分式至少为 $1/\sqrt{1+n^2}$，至多为 $1/n+1/u_n$。

因此 $n^5 E_n^2$ 与 $n^3D_n$ 互为常数倍上下界。即使每个 $n$ 的共同方向不同，[§15.5.1 的书面判据](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1)仍等价于存在正整数 $C,N$，使每个 $n\ge\max(4,N)$ 都有 $n^5 E_n^2\le C h_n^4$。共同方向的制备与读轴的校准仍是模型输入。

**若两端的方向可以各自改变。** 任取 $p,q\in[0,1/2]$，令 $c=1/4+(p+q)/2$。两端在三根正交轴上的记忆份额可以分别取为

$$
(1/2+p-q,c,c),\qquad (1/2+q-p,c,c).
$$

第一组三项都至少为 $p$，和为 $1+2p$。逐项减去 $p$ 再除以 $1-p$，恰得到一个单位方向的三个坐标平方。第二组对 $q$ 也一样。第一项互补，其余两项相同，故三根轴都报同读。这种制备甚至能让 $n=4$ 的 $D_4=1/17$ 在三轴比较中消失。

这里改变的是读轴。若仪器只允许一根参考轴，还可改变弧长，考察整条响应曲线。

## 扫描弧长，一个参考能读出多少分割信息？ {#ou-pure-axis-angle-scan-details-derivation}

`MODEL / ARGUED` 取 $i,j$ 或 $j,i$ 为腿轴，分割比为 $t=s/\pi$。用于零点钟时，采用[折叠指数制备](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-order-comparison)，条件密度为 $k_0\cosh(k_0(1-t))/\sinh k_0$，其中 $k_0=\pi A/\gamma$。把仪器标定到单位四元数 $k$。每次重新制备端点，只测一次命中。各角长 $L$ 共用同一分割比分布，两种先后次序给出相同的总体命中率 $F(L)=\mathbb E[\sin^2(Lt)\sin^2(L(1-t))]$。若在任意开的小弧区间精确知道这条曲线，就能恢复两腿的无序分割，即 $v=|2t-1|$ 的完整分布。交换两腿 $t\leftrightarrow1-t$ 保持每次试验的命中概率。

写 $\phi(u)=\mathbb E\cos(uv)$。由积化和差，

$$
8F(L)=1+\phi(2L)-4\cos L\,\phi(L)+2\cos^2 L.
$$

由于 $0\le v\le1$，该式给出 $F$ 的整函数延拓。在 $L=n\pi$ 处，令 $b_n=(-1)^n\phi(n\pi)=\mathbb E\cos(2\pi nt)$，则 $4b_n=3-8F(n\pi)+b_{2n}$。迭代 $J$ 次后，余项 $b_{2^Jn}/4^J$ 的绝对值至多 $4^{-J}$。这给出 $\cos(\pi v)$ 的全部切比雪夫矩，从而确定 $v$ 的分布。这里使用了精确曲线在实测区间外的延拓。对于这一折叠指数钟，给定 $x=A/\gamma$ 时，第 $n$ 个余弦均值为 $x^2/(x^2+4n^2)$。当 $x$ 有界时，所有 $b_n$ 给出 $G(y)=\mathbb E[yx^2/(1+yx^2)]$ 在 $y=1/(4n^2)$ 的值，由零点附近的解析性确定 $x^2$ 的各阶矩。令 $S_2=\sum_{\gamma>0}\gamma^{-2}$ 按重数求和，每个正零点赋权 $\gamma^{-2}/S_2$。在 $x=A/\gamma$ 处的原子质量为 $m_\gamma x^2/(S_2A^2)$。采用标定尺度 $A=S_2^{-1/2}$ 时，以质量除以 $x^2$ 即得重数。求绝对高度还须知道 $A$。

上节的双参考方案从固定角长的路线差读出同一个 $z^2$。正序端点对 $U=(1+i+j+k)/2$ 的命中概率为 $[\cos(Lv)+\sin L]^2/4$。将其总体曲线 $P$ 精确延拓后，由 $P(L)-P(-L)=\sin L\,\phi(L)$ 也能恢复 $\phi(L)$。对两种先后次序，标定到 $k$ 的参考的条件命中概率都是四元数第四坐标的平方 $z^2$。严格 Omega 见证核验有理端点的整数代表对 $U$ 的读数。连续角长的反演和稳定性界由本节的解析推导给出。 [双参考恒等式](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-quartic-readout) · [整数见证](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/native-axis-order/OmegaAxisRayReadout.lean)

### 至多两点的无序分割需要几档弧长？ {#ou-two-atom-angle-scan-details-derivation}

`MODEL / ARGUED` 每档只记录一个精确的总体命中率。在 $v=|2t-1|$ 支撑至多两点的全部概率律中，最坏情形恰需三档。如果概率质量集中在一个端点，一档正弧长的读数就足够，因为核在两端分别达到严格极值。取 $h,2h,3h$，任意 $0<h\le\pi/6$ 均可。原子可在端点、可合并，权重也可为零。每次试验的核是 $f_L(v)=[\cos(Lv)-\cos L]^2/4$，总体读数是 $F(L)=\mathbb E[f_L(v)]$。

先固定第一档 $0<L_1\le\pi/2$ 和一点 $v_0\in(0,1)$。因 $f_{L_1}$ 严格递减，任取 $0<v_1<v_0<v_2<1$，都能让两点律与 $\delta_{v_0}$ 首读相同。在 $v_1$ 上放概率

$$
w=\frac{f_{L_1}(v_0)-f_{L_1}(v_2)}{f_{L_1}(v_1)-f_{L_1}(v_2)}
$$

并在 $v_2$ 上放 $1-w$，其中 $0<w<1$。在 $(v_1,v_2)$ 的开矩形内取一小圆。第二档即使依首读选择，对整圆仍是同一角长。沿半圆，两个对径参数的第二读数之差连续地走到自身的相反数，故必经过零。对径点的支撑不同，从而得到两个不同的两点律，且两档都同读。

三档读数能分开这类概率律，是因为两律的差最多涉及四个节点。令 $c=\cos h$、$r=\cos(hv)-c$、$A_h=12c^2-3$、$B_h=12c$。二倍角、三倍角公式给出 $4f_h=r^2$、$f_{2h}=r^2(2c+r)^2$、$4f_{3h}=r^2(A_h+B_hr+4r^2)^2$。从这三行和常数行消元，得到同一函数空间的一组基

$$
1,\quad r^2,\quad r^3(4c+r),\quad
r^4(B_h^2+2A_h+8B_hr+16r^2).
$$

非零线性组合中，五、六次项的系数同号或同时为零。因 $A_h,B_h,c>0$，四次项系数是三、五次项系数的正系数线性组合。因此三次至六次项略去零系数后至多换号一次。再计二次项和常数项，至多换号三次。若常数项为零，则至多换号两次，另计根 $r=0$。笛卡尔符号法则因此排除四个不同的非负根。由于 $v\mapsto r$ 在 $[0,1]$ 上一一对应，任选四个节点求值都得到可逆矩阵。节点少于四个时可补点，赋差权为零。归一化与三档同读迫使每个差权为零。

**精确两档碰撞。** `CERT`  取 $\tan(h/2)=1/5$，四个 $v_i$ 由 $\tan(hv_i/2)=1/6,1/8,1/10,1/20$ 依次给定。此时 $c=12/13$，$r_i$ 依次为 $11/481,3/65,75/1313,375/5213$。用 $(1,f_h(v_i),f_{2h}(v_i))^\mathsf{T}$ 作三行矩阵的四列。删第 $i$ 列的行列式乘 $(-1)^{i-1}$，得到该矩阵的一个零空间向量，符号依次为 $(+,-,+,-)$。将正、负部分分别归一化成概率律。前两档共同命中率依次为 $1527238469484421875/2234896353345811446668$ 与 $933734857394839336875/94424370928860533621723$。在 $3h$ 档，取自负权的概率律减去取自正权的概率律，读数差恰为

$$
\frac{190559574614466183527362483200}{16310816009917370184700191934356599}>0.
$$

也可从整数腿复算读数。在 $h$ 档，四对腿的实部与虚部坐标依次为 $((31,1),(29,11))$、$((41,3),(3,1))$、$((51,5),(49,15))$、$((101,15),(99,25))$。两条腿的虚部分别沿 $i$ 轴和 $j$ 轴。在 $mh$ 档，把每对中的两腿分别作 $m$ 次幂，再用乘积的第四坐标的平方除以平方范数。

### 两枚带标记的参考怎样读出分割朝向？ {#ou-signed-reference-angle-scan-details-derivation}

`MODEL / ARGUED` 在同一固定标架中，记 $u=2t-1$，由 $\sigma=\pm1$ 标记乘积 $Q_\sigma=(w,x,y,\sigma z)$ 的顺序。两腿交换弧长时 $d=x-y=\sin(Lu)$ 翻号，$z=[\cos(Lu)-\cos L]/2$ 不变。取 $P_\pm=(0,1,-1,\pm1)$。用 $\kappa(p,q)=(p\cdot q)^2/(\|p\|^2\|q\|^2)$ 读射线保真，两个平方分别为 $(d+\sigma z)^2/3$ 与 $(d-\sigma z)^2/3$。相减留下交叉项

$$
\begin{aligned}
D&=\tfrac34\bigl(\kappa(P_+,Q_\sigma)-\kappa(P_-,Q_\sigma)\bigr)
   =\sigma K_L(u), \\
K_L(u)&=zd=\frac{\sin(2Lu)-2\cos L\sin(Lu)}4.
\end{aligned}
$$

固定正序时，$D$ 的符号指出哪条有标记的腿更长，等分和两端的 $D$ 都为零。改变乘积顺序也会翻转这个符号。任一整数代表乘非零整数，包括整体取负，三枚参考的保真读数均不变。这里用单位元作法则 I 的三元迁移中点。外槽交换使第四坐标翻号，具体体现了法则 III 的次序敏感。有理射线的保真度采用法则 II 的有理值读数。对实数弧长，同一个归一化平方重叠公式取实数值。例如取 $t=1/2$、$L=\pi/4$，两个有号参考的保真度都等于 $\sin^4(\pi/8)/3=1/8-\sqrt2/12$。 [《OMEGA MATH》§1.3](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/omega-math/zh/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)

`CERT` 在六素数门编码下，地址 $N$ 以 $2,3,5,7,11,13$ 的整除位依次指定左右三元组的符号，整除取正。给定整数输入 $X$，把两枚 Hurwitz 半单位加倍成整数旋子 $S,T$，门输出为 $SX\bar T/4$。同取 $X=(0,-1,1,1)$，地址 $30030$ 给出 $P_+$，地址 $14$ 给出 $-P_-$。地址 $10$ 在输入 $1$ 上给出 $k$。取 $t=1/3$、$L=3\arctan(1/4)$，用整数腿 $(4,1,0,0)$ 与 $(15,0,8,0)$ 相乘得 $Q_+$ 的代表 $(60,15,32,8)$。两门参考的保真度依次为 $27/4913$、$625/14739$，故 $D=-8/289$，纯 $k$ 命中率为 $64/4913$。换成 $t=2/3$ 或单独换序时，$D=8/289$，纯 $k$ 读数相同。门址在这里用来制备参考射线，角扫描的信号端点由两段实数圆弧指定。 [《量子几何》§38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

令 $\mu$ 为 $u$ 的概率律，$R(u)=-u$，$\mu^\pm=(\mu\pm R_*\mu)/2$。在各档共用 $\mu$ 且强制正序时，纯 $k$ 的精确曲线给出偶部 $\mu^+$，有号差的总体曲线 $\int K_L\,d\mu$ 给出内点上的奇部 $\mu^-$。为证第二点，$K_L$ 在反射下为奇，且在 $u=\pm1$ 时恒为零。其积分是 $L$ 的整函数，所以任意非空开区间上的精确值确定零点处的全部 Taylor 系数。

对 $n\ge1$，$L^{2n+1}$ 的系数是关于 $u$ 的奇多项式，在 $\pm1$ 处为零。由正弦和余弦展开，最高项 $u^{2n+1}$ 的系数为 $(-1)^n(2^{2n}-1)/(2(2n+1)!)$，故可写成 $u(1-u^2)$ 乘关于 $u^2$ 的恰 $n-1$ 次多项式。依次消去低次项，得到将有符号测度 $u(1-u^2)\mu^-$ 按 $u\mapsto u^2$ 推前所得的各阶矩。多项式在紧区间 $[0,1]$ 上稠密，这些矩确定该测度的推前。加权后测度为偶，故推前测度在正、负两半轴上的提升各取一半。于 $0<|u|<1$ 除去非零权，即恢复奇部。中心点的奇部自动为零。两条曲线合起来确定完整的内点律及两端总质量。比如 $\delta_{-1}$ 与 $\delta_1$ 的两条曲线都恒为零。

若序偏置 $\beta(u)=\mathbb E[\sigma\mid u]$ 在扫描中固定，第二通道给出的是 $(\beta\mu)^-$ 在内点的限制。已知 $\beta$ 时，由 $(\beta\mu)^-=\beta_{\mathrm e}\mu^-+\beta_{\mathrm o}\mu^+$ 可先扣除已知项，再在偶部 $\beta_{\mathrm e}\ne0$ 处除权。公平换序的差为零。若偏置未知，在同一对镜像内点上取质量 $(3/4,1/4)$ 且 $\beta=1/2$，或取质量 $(5/8,3/8)$ 且 $\beta=1$，两者给出同样的偶部与同样的加权奇部，因而整段扫描同读。

短弧上 $K_L(u)=L^3u(1-u^2)/4+O(L^5)$，余项在 $[-1,1]$ 上一致。两参考的绝对读数误差分别为 $|\epsilon_+|,|\epsilon_-|$ 时，差 $D$ 的绝对误差至多为 $3(|\epsilon_+|+|\epsilon_-|)/4$。以 $D/L^3$ 估计三次系数时，读数误差乘以 $L^{-3}$，另有 $O(L^2)$ 的缩弧偏差。

采用本节的折叠指数制备时，每个实际正零点纵标 $\gamma$ 给出严格递减的 $t$ 密度 $\lambda_\gamma\cosh(\lambda_\gamma(1-t))/\sinh\lambda_\gamma$，其中 $\lambda_\gamma=\pi A/\gamma>0$。在 $0<L\le\pi/2$ 上，$K_L(2t-1)$ 对中点反射为奇，且在 $0<t<1/2$ 严格为负。把 $t$ 与 $1-t$ 配对积分，正序总体差严格为负。固定的倒平方纵标混合保留这个符号，且无端点原子。此处的临界线来自已引用的经典黎曼定理，符号来自所规定的制备和射影保真模型。本节的算术标定通过 $\xi$ 的对数导数和素数幂级数求值 $H(z)$。局部平滑素数读数则使用指定测试函数的显式公式，包括极点与无穷位项。把 $L$ 换算为实测时间还需标定弧长比例与速率。 [@thm-ou-ch03-imported-rh] · [素数幂标定](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-prime-calibration) · [局部素数幂读数](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

### 要多精确才能区分两个分割律？ {#ou-pure-axis-scan-stability-details-derivation}

取 $v=j/N$，分别以公平二项分布 $\operatorname{Bin}(N,1/2)$ 在偶数和奇数条件下抽取 $j$。若以 $|v-v'|$ 衡量距离，两个分布的运输距离 $W_1$ 为 $1/N$。这是因为在 $0\le j<N$ 时，截至第 $j$ 格的累积概率差为 $(-1)^j\binom{N-1}{j}/2^{N-1}$，其绝对值在各格上的积分恰为 $1/N$。两个特征函数之差为 $2^{1-N}(1-e^{iu/N})^N$。将其实部代入 $F$ 的积化和差恒等式，在 $0\le L\le\ell\le\pi/2$ 上，命中率之差不超过 $(1/4+2^{-N})(\ell/N)^N$。例如 $N=16$ 时，两种分割相距 $1/16$，而整个可测角长范围内的命中率差小于 $2\times10^{-17}$。对任意分割律，上界比 $N$ 的每个负幂都衰减得快，因此不存在以该区间内 $F$ 的最大误差控制 $W_1$ 的统一正 Hölder 指数。

若允许给实际正零点重新配权，固定钟速 $A$，以 $|x-x'|$ 为运输成本，频率比律之间的运输距离也无法由同一区间内 $F$ 的最大误差按任何统一的正 Hölder 指数控制。为看出这一点，选 $N+2$ 个真实高度，对每个写出条件矩 $1,\mathbb E[v^2\mid x],\ldots,\mathbb E[v^{2N}\mid x]$。矩阵有非零核向量，其正负部归一化成支撑不交的两组概率。余弦的泰勒余项使它们的命中率差在整个区间至多为 $[(2\ell)^{2N+2}+4\ell^{2N+2}]/[4(2N+2)!]$。由黎曼–冯·曼戈尔特计数的 $O(\log T)$ 余项，固定充分大的 $D$，每个充分高的 $(T,T+D]$ 都有零点。可在 $(3Dj,3Dj+D]$ 中各取一个，$j=N,\ldots,2N+1$。所选高度为 $O(N)$，间距至少 $2D$，所以两组频率比之间的 $W_1$ 至少为 $c_A/N^2$。阶乘上界的任意固定正幂都比它衰减更快。这里比较的是可重配的频率概率。书中的完整逆平方钟对所有正零点指定权重。 [弧长扫描反演与精度界的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324551132)

## 整格半步误差与霍普夫探针 {#ou-native-half-step-pell-and-hopf-details}

**跨壳半步与轨道。** `MODEL` 固定有序四元数标架 $(1,i,j,k)$。用 $S(n)$ 表示平方范数为 $n$ 的整数四元数。原生双侧门取 $h_a,h_b\in\{(1,\pm1,\pm1,\pm1)\}$，只在 $h_a q\bar h_b$ 的四个坐标均可被四整除时执行除法。允许跨壳比较时，沿 $i$ 轴取 $Hq=(1+i)q$。

`CERT` 对上述 64 个门地址作精确矩阵枚举，其中 32 个为整数矩阵，另外 32 个的各个矩阵元均为 $\pm1/2$。分别对 32 个整数矩阵与全部 64 个矩阵取群闭包，所得群 $G,J$ 的阶为 $96,288$。$G$ 含左乘 $i$，且 $HGH^{-1}\subseteq J$。$J$ 保持偶坐标和格中的同奇偶子格，并传递地置换该商格的三个非零类。复算只用这 $64$ 个门矩阵、同奇偶子格的五个生成元 $2e_1,2e_2,2e_3,2e_4,(1,1,1,1)$，以及三个奇偶类的代表。[门矩阵、群闭包与奇偶类复算（评论正文第 60–63、93–116 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369382990)

`ARGUED` 对 $q\in S(p)$、素数 $p>3$，坐标和为奇数，故仅整数矩阵门合法。在 $S(2p)$ 上坐标和为偶数，故全部门合法。反复作用保持平方范数，有限群中每个生成元的逆元也可由正幂实现。因此上面复算的 $G,J$ 分别为两壳的原生门词群。直接展开得 $Hq=(w-x,w+x,y-z,y+z)=q+iq$，且 $q\cdot iq=0$。因此 $Hq\in S(2p)$，平方归一化内积 $\kappa(q,Hq)=1/2$。第二步给出 $H^2q=2iq\in S(4p)$，故 $\kappa(q,H^2q)=0$。消去公因子二得到 $iq\in S(p)$，由左乘 $i$ 属于 $G$ 可知它与 $q$ 同轨。

`ARGUED` 在 $S(2p)$ 上，恰有两个坐标为奇数。将奇数坐标的位置对与其补对视为同一标记，得到对应上述三个非零类的三个截面。由 $w\equiv x,\ y\equiv z\pmod2$ 刻画的截面恰为 $HS(p)$，其上的逆映射为 $H^{\mathsf T}/2$。由上述复算，$J$ 在三个截面上传递，而 $HGH^{-1}$ 保持第一截面且阶为 $96$。第一截面的稳定子阶为 $288/3=96$，故恰是 $HGH^{-1}$。因此，$H$ 诱导两个壳的轨道集合之间的一一对应。若 $S(p)$ 上的一条轨道有 $s$ 个带号整数点，则对应轨道在 $S(2p)$ 上有 $3s$ 个带号整数点，每个截面恰含 $s$ 个。[群闭包、截面与逆映射](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369382990)

`CERT` 在 $S(13)$ 上，三个带号轨道见[素数壳端点分类](ch15-s05-s02-prime-octant-records.md#ou-prime-shell-gate-orbits)。逐一枚举 $S(26)$ 的 $336$ 个带号点，得到对应轨道大小 $144,96,96$。[两壳整数复算（评论正文第 79–90、119–128 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369382990)

**双平面读出的精度。** `MODEL` 在已知的素数壳 $S(p)$（$p>3$）上，读取互补坐标平面 $(w,x)$ 与 $(y,z)$ 中各自的射影方向。每个平面的零块标志准确传送，每个非零方向可独立承受至多为 $\varepsilon$ 的角误差。

`ARGUED` 若存在零标志一致的异轨精确读数对，令 $\delta_p$ 为这类读数对的最小距离。每对读数取两个通道中较大的射影夹角，共同为零的通道贡献零。由三角不等式，$2\varepsilon<\delta_p$ 时异轨读数的闭误差区域两两不交。若 $2\varepsilon\ge\delta_p$，取一对达到最小距离的读数，在每个非零通道上选一条最短弧的中点，就得到双方都可报告的读数。因此，保证辨认每个输入的轨道恰需 $2\varepsilon<\delta_p$。[角距与阈值论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369458099)

`CERT` 对 $S(13)$ 的 $112$ 个与 $S(43)$ 的 $352$ 个带号点，按整门轨道分组并逐对比较零标志一致的异轨读数，得到 $\sin^2\delta_{13}=1/2$、$\sin^2\delta_{43}=1/1025$。在 $S(43)$ 上，$(5,4,1,1)$ 与 $(4,3,3,3)$ 分属异轨。第二方向相同，第一平面两个向量的行列式为 $-1$、平方长度为 $41$ 和 $25$，从而实现最小距离 $\delta_{43}$。[精确角距与整数复算（评论正文第 39–86、90–100 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369458099)

下面固定同一个整数壳，考察原生门词的末态能把 $\kappa$ 逼近 $1/2$ 到什么程度。

**整格轨道上的半步逼近。** `ARGUED` 对任一通过逐步模 $4$ 检验的原生门词，整数初末态 $X,Y$ 共用模平方 $N$。这是因为每门的两侧旋子归一化后均为单位元，且[四元数的模平方相乘](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul)。记 $D=X\cdot Y$，则

$$
\left|\kappa(X,Y)-\frac12\right|=\frac{|2D^2-N^2|}{2N^2}\ \ge\ \frac1{2N^2}.
$$

分子是非零整数，因为 $N>0$ 且 $\sqrt2$ 无理。此界适用于固定整数种子的任意词长。

这一下界在无穷多个模平方上可以取到。取门词 $(1,26)$ 的坐标作用 $(w,x,y,z)\mapsto(x,w,z,y)$，两枚门各自保持整格。取满足 $p^2-2q^2=1$ 的正整数，令 $X=(p,q,q,0)$，于是 $Y=(q,p,0,q)$、$N=p^2+2q^2$、$D=2pq$。恒等式

$$
N^2-2D^2=(p^2-2q^2)^2=1
$$

给出恰为 $1/(2N^2)$ 的误差。从 $(p,q)=(3,2)$ 起迭代 $(p,q)\mapsto(3p+4q,2p+3q)$，保持佩尔方程与本原性，且 $N$ 无界。每个种子都只用这两枚指令。

在双坐标种子 $X=a+bj$ 上可以给出一条逐步整除的逼近词。取内外同卦的两门，按执行顺序用 $(+,-,-)$ 和 $(+,-,+)$，即地址 $14,910$。直接四元数相乘给出 $a+bj\mapsto a+bk\mapsto a-bj$，两步的模 $4$ 检验均通过。此时 $N=a^2+b^2$、$D=a^2-b^2$，亏量分子为 $|(D-2ab)(D+2ab)|$。两因子均为非零整数，而较大的绝对值 $|D|+2|ab|\ge N$，故这一个种子族上的误差至少为 $1/(2N)$。

从 $(a,b)=(2,1)$ 起迭代 $(a,b)\mapsto(2a+b,a)$，互素性保持，且 $D-2ab$ 每步变号而绝对值恒为一。由 $D^2+4a^2b^2=N^2$，得

$$
N\left|\kappa(X,Y)-\frac12\right|\ \longrightarrow\ \frac1{\sqrt2}.
$$

在此种子族的任一趋近 $\kappa=1/2$ 的序列上，$|D|/N$ 与 $2|ab|/N$ 都趋于 $1/\sqrt2$，而较小的因子绝对值至少为一，故该极限常数最优。这里的 $N^{-1}$ 最优阶针对这条固定词和双坐标种子。两枚指令的中间态虽使两段保真度均为 $a^4/N^2$，从转折点分别指向起点、终点的两支单位切向的内积为 $-b^2/(2a^2+b^2)$。因此末态比较逼近半步时，两段路径仍有自己的几何读数。

**半步误差的霍普夫读出。** `ARGUED` 对上面取到整格下界的 $(1,26)$ 族，在共同初态标架中，实际相对旋子为 $r=\bar X Y/N=(D+i+Dk)/N$。用 $H_e(r)=re\bar r$ 沿单位纯虚轴 $e$ 读一个有向向量。对另一单位旋子 $u$，写 $\bar u r=a+b$，其中 $b$ 是纯虚部。共轭保距给出 $\|H_e(r)-H_e(u)\|^2=4(\|b\|^2-(b\cdot e)^2)$。若校准了理想半步的轴 $k$，取 $u=(1+k)/\sqrt2$，此时 $b=(i-j)/(\sqrt2 N)$。三个坐标轴的向量弦差依次为 $\sqrt2/N,\sqrt2/N,2/N$，在两轴 $(i,k)$ 的联合欧氏范数下为 $\sqrt6/N$。只记录 $H_e(r)\cdot e$ 时，三项读数相对理想半步的偏差依次为 $1/N^2,-1/N^2,-2/N^2$。

若只知理想半步的保真度是 $1/2$，单轴所见的理想向量恰填满半球 $e\cdot z\ge0$。事实上，写 $u=w+v$，则 $H_e(u)\cdot e=2w^2-1+2(v\cdot e)^2$。对同一向量报告，绕右侧 $e$ 轴转动可使 $u$ 的实部遍历振幅为 $\sqrt{(1+e\cdot z)/2}$ 的正弦曲线，故半球内每个方向都能由 $w^2=1/2$ 实现。轴 $i,k$ 各自的实际报告都落在半球内。轴 $j$ 给出最优单轴分离，因为它使 $H_e(r)\cdot e$ 取最小值 $-N^{-2}$。从该报告到半球的最近向量是归一化的赤道投影，弦差为

$$
L_N=\sqrt{2\bigl(1-\sqrt{1-N^{-4}}\bigr)}\sim N^{-2}.
$$

两轴 $(i,k)$ 共用一个理想旋子时，最小联合弦差也恰为 $L_N$。其平方为 $4(\|b\|^2+b_j^2)$。写 $r=w+v$，则理想旋子与 $r$ 的绝对内积至多为 $(w+\|v\|)/\sqrt2$，由 $u=(1+v/\|v\|)/\sqrt2$ 取到。此时 $b$ 平行于 $v$，且 $b_j=0$，所以达到下界。若允许每方在环境欧氏空间内有闭球误差，保证判别当且仅当两倍误差半径严格小于相应的最小弦差。等号时最近报告的中点是共用读数。

**标定角度与双轴选择。** `ARGUED` 若只读 $k$ 轴，且理想半步的轴 $n$ 与 $k$ 的夹角至多为 $\phi\in[0,\pi/2]$，则理想报告恰填满极角不超过 $\beta=\arccos(\cos^2\phi)$ 的球冠。由 $u=(1+n)/\sqrt2$ 得 $H_k(u)=n(n\cdot k)+n\times k$，所以极角余弦等于 $(n\cdot k)^2$。固定轴的倾角并绕 $k$ 旋转，报告遍历对应纬圈。实际报告的极角为 $\alpha=2\arcsin(1/N)$，沿同一子午线取得到球冠的最短弦差

$$
2\sin\!\left(\frac{\max(0,\alpha-\beta)}2\right).
$$

当 $\phi=\arcsin(\sqrt2/N)$ 时首次同读。若 $\phi=\gamma/N$ 且 $\gamma\ge0$ 固定，弦差乘 $N$ 的极限为 $\max(0,2-\sqrt2\gamma)$。

若理想轴未知且可根据这枚实际端点自由选两根实正交观测轴，最大的最小联合弦差为 $\sqrt2 L_N$。设 $r=w+v$、$s=\|v\|$、$m=v/s$。任取两轴，令 $\ell$ 为其共同单位法向。选共轴理想旋子 $(1+m)/\sqrt2$ 时，联合弦差平方至多为 $8\|b\|^2=2L_N^2$。取 $\ell=m$ 即可达到此界。对任一理想轴 $n$，令 $t=n\cdot m$，由 $a=(w+st)/\sqrt2$、$b\cdot m=(s-wt)/\sqrt2$ 得联合弦差平方的四分之一为

$$
1+\frac{s^2-w^2}{2}(1-t^2)-2ws t.
$$

因 $s>w>0$，最小值在 $t=1$ 处取得。一组取等的探针为 $j$ 与 $(Di-k)/\sqrt{1+D^2}$。这组探针随种子选择。沿用闭欧氏误差球时，相应碰撞半径仍等于最小弦差的一半。

## 哪些正整数标量输入能按两种次序执行四分之一转？ {#ou-registered-quarter-turn-integer-words}

`MODEL` 在有理直角回路 $t=m/n$ 的切标架内，取本原高斯步 $U=1+i$、$V=1+j$、$X=n+mi$、$Y=n+mj$，其中 $0<m<n$ 互素，$S=n^2+m^2$。正向字母使整数四元数状态右乘相应步；逆字母使状态右乘其共轭，再除以平方范数，四个坐标均须整除。给定当前状态 $\psi$、整数四元数分子 $G$、正整数分母 $p$ 和下一整数状态 $z$，一步满足 $\psi G=pz$。[整数右乘步骤的原定义](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean#L25)

`ARGUED` 按执行顺序，两个词为 $A=U^{-1}VU$ 与 $B=Y^{-1}X^{-1}UVU^{-1}XY$，其有理右乘子分别为 $1-k$ 与 $1+v_B$。事实上 $UVU^{-1}=1+k$。令 $a=(n^2-m^2)/S$，$b=2mn/S$。计算 $Y^{-1}X^{-1}$ 的共轭作用时，先绕 $i$ 轴反转，将 $k$ 送到 $b\,j+a\,k$，再绕 $j$ 轴反转，将其送至 $v_B=-ab\,i+b\,j+a^2k$。这两个右乘子分别表示绕 $v_A=-k$ 和 $v_B$ 的正四分之一转，两条轴均取自[注册切标架](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-signed-ordinate-quarter-turns)。非零旋子代表元 $Q$ 通过 $u\mapsto QuQ^{-1}$ 作用在纯四元数方向 $u$ 上。

从正整数标量 $D$ 起步，$AB$ 和 $BA$ 两种次序的所有前缀均可整除，当且仅当 $\operatorname{lcm}(2,S^2)$ 整除 $D$。词 $A$ 的首个前缀分母为二。词 $B$ 的第二个前缀分子为本原四元数 $(n^2,-mn,-mn,-m^2)$，分母为 $S^2$。由 $m,n$ 互素可知 $\gcd(n^2,m^2)=1$，故这两个前缀迫使两个整除条件同时成立。反之，设 $\operatorname{lcm}(2,S^2)\mid D$。初始状态的四个坐标均为偶数，故可从 $D$ 执行 $A$。由 $S^2\mid D$，便可执行 $B$ 的头两个字母。中段 $UVU^{-1}$ 的正向前缀均为整数，整段乘积为 $1+k$，余下两个字母也是整数。执行 $AB$ 时，$A$ 的最终乘子 $1-k$ 给随后每个前缀加上一个整数左因子。执行 $BA$ 时，$B$ 作用于 $D$ 的端点是

$$
\frac{D}{S^2}\bigl(S^2,-2mn(n^2-m^2),2mnS,(n^2-m^2)^2\bigr).
$$

若 $S$ 为奇数，$D$ 为偶数，故 $D/S^2$ 为偶数。若 $S$ 为偶数，则 $m,n$ 均为奇数，括号内四个分量全为偶数。因此随后都可执行 $A$ 的首个逆步。对这些斜率，四元数乘法给出 $D(AB-BA)=2Db(i+aj)$。两个端点的标量部同为 $D(1+a^2)>0$，平方范数同为 $4D^2$。由 $b>0$ 可知两条射线不同。取 $t=1/2$，最小输入为 $50$，$AB,BA$ 的端点分别为 $(68,16,64,-32)$ 与 $(68,-64,16,-32)$。二者平方范数同为 $10{,}000$，射线不同。该最小值针对这里写出的两个词及标量输入。[推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343998917) · [分母不超过 64 的全部 1,259 个既约斜率的整数重放](https://github.com/the-omega-institute/trureturing-experiments/blob/5867565c1a1bb6768ff9ca7882c54875d938d82a/experiments/ch39-omega-research/replay/native-axis-order/registered-quarter-turn-guards.py) 在程序目录运行 `python3 registered-quarter-turn-guards.py --max-denominator 64` 即可核验全部 1,259 个斜率。

## 每对只读一次轴向即可恢复相对有符号旋量 {#ou-axial-paired-signed-spin}

`MODEL` 在共同登记的腰部切标架中取单位子午方向 $e$，令 $E$ 为投影到实平面 $\operatorname{span}(1,e)$ 的正交投影。两条可重复路线给出有符号单位提升 $g_A,g_B$。每次配对试验制备 $X=g_A m$ 与 $Y=g_B m$，两端共用沿 $e$ 轴的右相位 $m=\exp(\kappa\tau\gamma e)$，其中零点 $\rho=1/2+i\gamma$ 的形式由已冻结的临界线输入给出，$m$ 为单位相位。制备需要共同曝露量及有符号相干参考。其概率律可以依赖先前历史。[临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [素数幂的相干校准](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

`ARGUED` 记 $r=g_A\bar g_B$。逐次试验有 $X\overline{EY}=rY\overline{EY}$。令 $N,D$ 分别是 $X\overline{EY}$ 与 $Y\overline{EY}$ 的均值，则

$$
N=rD,\qquad \Re D=\mathbb E|EY|^2.
$$

若轴向二阶矩至少为 $a>0$，$ND^{-1}$ 给出完整相对提升，包含中心符号。对于宽度 $h$ 的窄带内、长度有上限的回程，$g_B$ 的横向分量为 $O(h)$。右乘 $m$ 分别保持轴向平面和它的正交补，所以每次试验都有 $|EY|^2=1-O(h^2)$。公共相位在对保留零点取平均之前已经消去。

以期望为 $\Re(cq)$ 的有符号二值测量为例，采用四个已校准的控制，即恒等、一个小而固定的轴向旋转，以及绕两条独立横向轴、角度与 $h$ 同阶的旋转。取 Cayley 参数在正同余类内的有理单位提升。在上面的逐腿钟构造中，$1+r_0$ 的两个单位提升平方都等于所选的小提升 $r_0$，反射后的平方根路线给出其逆提升。因此在共同逐腿钟下，所选区块给出 $r_0$，中性区块给出 $+1$。四个实读数行组成的矩阵逆范数为 $O(h^{-1})$，前两行对轴向坐标的逆有一致界。均匀抽取一行，将符号结果乘对应逆矩阵列及行数，即得无偏的四元数估计，范数至多 $C/h$。只用前两行可得到范数至多 $C$ 的无偏轴向估计。

这四个控制有显式的十八腿排程。给定沿坐标轴的 Cayley 参数 $t$，选取与它垂直的水平坐标单位向量 $z_0$。取小而固定的 $\lambda\in GR$，使 $\lambda/G$ 为 $R$ 中的单位，再令 $p=\lambda z_0$、$q=-p\times t/\lambda^2$。此时 $p,q\in GR^3$、$p\cdot q=0$ 且 $p\times q=t$。经过 $n(p),n(q)$ 的三角形给出 $1+t$ 的正实部有符号提升。关于 $z_0$ 的垂直平面反射将 $p$ 换成 $-p$，固定 $q$，给出逆提升。每个非恒等控制对应六腿区块，取同一三角形走两遍，或一遍三角形加一遍反射。四个设置共用三个区块的第一遍，第二遍也共用逐腿钟。混合三角形的非零纬度为 $O(|t|/\lambda)$，所以取足够小的横向 $h$ 系数，整个区块便留在窄带。固定的 64 个地址可选择这些排程，双侧因子由有理法线顶点给出。

估计 $N$ 时，将第一条路线的完整估计乘上第二条路线轴向估计的共轭。估计 $D$ 时，两项都从第二条路线取得。每个乘积需要在同一制备相位下条件独立的读数。可每次独立选择估计哪个乘积，再乘以指派概率的倒数，也可在共同曝露下使用独立副本。每个乘积的范数至多 $C/h$。有界鞅集中界给出 $n$ 次试验后以至少 $1-\delta$ 的概率得到 $O(h^{-1}\sqrt{\log(1/\delta)/n})$ 的坐标误差。相对提升固定且条件轴向二阶矩的平均值至少为 $a$ 时，历史依赖也适用。两项估计误差均小于 $a/2$ 时，有

$$
|\widehat N\widehat D^{-1}-r|\le\frac{2}{a}\bigl(|\widehat N-N|+|\widehat D-D|\bigr).
$$

在轴向 RH 制备中，缩小 $h$ 时 $a$ 可固定。达到有符号旋量误差 $\varepsilon$ 需要 $O(h^{-2}\varepsilon^{-2}\log(1/\delta))$ 次试验。若两臂收到不同的轴向相位 $m_A,m_B$，记 $z=Eg_B$。逐次试验的分母为 $g_B\bar z$，分子为 $g_A m_A\bar m_B\bar z$。两项均值采用相同的保留权重时，精确均值比为 $g_A\mathbb E[m_A\bar m_B]\bar g_B$。偏差的四元数范数为 $|\mathbb E[m_A\bar m_B]-1|$。由于 $1-\Re(m_A\bar m_B)$ 非负且仅在相位相等时为零，偏差为零当且仅当有符号相位在保留权重下几乎处处相等。这允许两臂曝露之差为所保留零点的整周期。

### 用投影子回路辨别端点符号 {#ou-projector-cycle-signed-clock}

把实单位旋子 $q_i$ 的射线写成秩一投影子 $P_i=q_iq_i^{\mathsf T}$。展开这些矩阵的乘积得到

$$
\operatorname{tr}(P_{i_0}\cdots P_{i_m})
=\left(\prod_{k=0}^{m-1}\langle q_{i_k},q_{i_{k+1}}\rangle\right)
\langle q_{i_m},q_{i_0}\rangle.
$$

每个顶点的符号在回路中出现两次，所以该迹在各旋子换号下不变。沿已校准的非零重叠树选择各边为正的提升，根的选符只留一个整体符号。若仪器可读有序投影子的回路迹，则除以已校准的路径乘积，就得到同一提升中闭合弦的带号重叠。路径含零重叠时，迹对弦的符号失去辨别力。

若路径重叠精确且迹的误差至多为 $\varepsilon$，除法把误差放大到 $\varepsilon/A$，其中 $A$ 为路径边的绝对重叠乘积。各条可用路径有相同的迹误差界时，最大 $A$ 的路径就是边代价 $-\log|\langle q_i,q_j\rangle|$ 下的最短路。单条迹报告的绝对值大于 $\varepsilon$ 时，报告所允许的真值同号。

对正提升下两条急角腿 $a,b$，带号直达重叠可取的区间是 $[\cos(a+b),\cos(a-b)]$。取正数 $r$ 为绝对重叠时，两种符号都可实现的充要条件为 $r\le-\cos(a+b)$。若直达射影钟恰等于逐腿钟，则 $r=\cos a\cos b$。这时正、负两种符号对应切向内积 $0$ 与 $2\cot a\cot b$，第二种恰在 $2\cot a\cot b\le1$ 时可行。等长时的临界角是 $\arccos(1/\sqrt3)$。

例如两条腿各长 $\pi/3$，两条路线的带号直达重叠可为 $+1/4$ 和 $-1/4$。逐腿钟和直达射影钟一致，但两种三投影子迹是 $+1/16$ 和 $-1/16$。同一尺度下若迹的误差严格小于 $1/16$，两个报告区间分离，直角路线可被辨出。

## 有限高度下的约数测试 {#ou-hurwitz-height-cap-proof}

`MODEL / ARGUED` 设 $I_X$ 是高度实验允许的无平方因子乘积集合，记 $w(n)=2^{\omega(n)}$。对两个输入分布之差 $\mu$，令 $F(t)=\sum_{n\in I_X:t\mid n}\mu(n)$，于是 $F(1)=0$。允许的乘积对取约数封闭，故反演为 $(JF)(s)=\sum_{s\mid t}(-1)^{\omega(t/s)}F(t)$。固定共同的单位和观察者种子，各个可通过的前缀便是嵌套的整除要求。相邻的存活质量之差给出首次失败的质量，再计入末端存活结果，就得到单次运行的链公式。对任意整除链 $t_1\mid\cdots\mid t_j$，依次施加标量指令 $1/t_1,t_1/t_2,\ldots,t_{j-1}/t_j$ 即可实现。因此 $0,F(t_1),\ldots,F(t_j),0$ 的变差的一半在所有链上的最大值 $D(F)$ 恰好等于最优记录距离，特别有 $|F(t)|\le D(F)$。[单次运行与制备高度上限](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-cap)

对支撑不交的两类分布，$\|JF\|_1=2$。每一项 $F(t)$ 至多贡献给 $w(t)$ 个约数，而 $F(1)=0$，故 $2\le D(F)(A_b(X)-1)$。另取反链 $\mathcal A=I_X\cap(X/p_*,X]$，记其总权为 $W$。以概率 $w(t)/W$ 抽中其中的 $t$ 之后，在其素因子中分别抽一个均匀偶子集或奇子集。对任意真子乘积，翻转一个未要求的素因子就把两类配对，存活质量相同。在 $t$ 本身的差则是 $(-1)^{\omega(t)}2/W$。任意链至多触及一个非零项，而用任何反链成员作标量除数就达到 $2/W$ 的距离。这一构造适用于由非平凡乘积组成的任何非空反链。

反演的精确范数等于下集 $D$ 的加权宽度。给每个支撑 $S$ 赋权 $2^{|S|}$，令 $W(D)$ 为最大反链权重。求算子范数时，$F$ 可取 $D$ 上的任一实值函数，在空支撑处的值也可自由选取。链两端补入的零都位于 $D$ 之外。从链首补入的零开始，设 $D(F)\le1$。对终点为 $T$ 的每条链，累积上升量减去累积下降量等于 $F(T)$，所以分别对这两个量取最大所得的 $P(T)$、$N(T)$ 也满足 $P(T)-N(T)=F(T)$。两者都随包含关系单调增加，且把链闭合回零可知两者均至多为一。对 $P$ 和 $N$ 用同一个在 $[0,1]$ 上均匀抽取的阈值取上水平集，其示性函数之差的平均值就是 $F$。由反演范数的凸性，只须处理这样一个示性函数之差。它的正、负支撑各自都是序凸的，即含有其任意两成员之间的整个区间。正支撑和负支撑之间没有可比的元素。

分开处理每种符号的支撑。对支撑 $S$，为每个子集 $R\subseteq S$ 建立一个副本 $(S,R)$。每个坐标有缺席、出现但无标记、出现且有标记三种状态。缺席小于两种出现状态，两种出现状态互不可比。序凸支撑集的全体副本在此偏序下仍是序凸集。副本 $(S,R)$ 对反演坐标 $R$ 的贡献为 $(-1)^{|S|-|R|}F(S)$。按固定顺序处理各坐标。若两个留存副本只在当前坐标有区别，一者缺席、一者出现且无标记，就删去这一对。它们对同一个 $R$ 的贡献恰好抵消。

考察已处理坐标的一个固定前缀。处理下一坐标前，该前缀中的留存集序凸，且在其余每个坐标上交换有标记与无标记的出现状态都保持不变。记当前坐标的缺席切片为 $A$，两个相同的出现切片为 $B$。删去配对后，三个切片依次是 $A\setminus B$、$B\setminus A$ 和 $B$。它们仍然序凸。若 $x\le y\le z$，$x,z\in A\setminus B$ 而 $y\in B$，则 $x$ 的无标记出现副本位于 $x$ 的缺席副本与 $y$ 的无标记出现副本之间，会迫使 $x\in B$。若 $x,z\in B\setminus A$ 而 $y\in A$，则 $z$ 的缺席副本位于 $y$ 的缺席副本与 $z$ 的无标记出现副本之间，会迫使 $z\in A$。其余情况由 $A$ 和 $B$ 的序凸性涵盖。此外，若缺席副本 $x$ 与出现副本 $y$ 都留存，就不能有 $x\le y$，否则原来 $y$ 的无标记出现副本会迫使 $x$ 的无标记出现副本存在，从而 $x$ 已被配对删去。以后坐标的标记对称性仍然成立。对前缀归纳可知，最终留存的两个不同副本不可能可比，因为在第一个不同坐标上只能从缺席升到出现。不同符号的留存者也不可比。

严格 Lean 实验在任意有限维数上证明了上述组合步骤。若一个集合在擦去标记后保持不变且对偏序区间凸，`Omega.MarkedCancellation.remainingAntichain` 断言两个可比的留存者一定相等。将这条定理与剩余切片序凸、跨切片不可比、标记对称和纤维反链拼合四个根放入严格 OmegaInit 后端的全新内核重放，共涉及 62 个传递声明，公理数为零。反演范数、概率归一化和高度极限由这里的书面论证给出。[Loning，trureturing-experiments 中 `OmegaMarkedCancellation.lean` 的 `remainingAntichain` 定理](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkedCancellation.lean#L150) · [五个重放根与内核入口](https://github.com/the-omega-institute/trureturing-experiments/blob/99fce273b1f8b253b7e883811ccff7662913ce13/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkedCancellation.lean)

为每个素数选一个二元标记，所有支撑共用这一组标记。在上文的序凸性与标记不变性条件下，`selectedSupports` 证明，对任一符号的留存者，同一次赋值选中的两个规范支撑若可比就相等。符号相反的支撑本来就互不可比。对一个装饰副本，若 $n$ 个坐标中有 $k$ 个出现，`completionCount` 和 `indicatorSelects` 计算选中它的赋值数。每个缺席坐标使计数加倍，每个出现坐标固定其标记，故共有 $2^{n-k}$ 个赋值。在严格 OmegaInit 后端的全新内核中重放这三个根，涉及 110 个传递声明，公理数为零。[Loning，trureturing-experiments 中 `OmegaConsistentMarks.lean` 的投影与赋值计数](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/OmegaConsistentMarks.lean) · [三个重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/6bf588531693e04671f7e19f867e72ac9123558b/experiments/ch39-omega-research/replay/native-axis-order/ReplayConsistentMarks.lean) · [投影重放结果](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331368960)

对任一装饰副本的有限列表，在全部 $2^n$ 个赋值上合计选中的权重。列表中每一项贡献 $2^k2^{n-k}=2^n$，重复项按出现次数计入。因此总和等于 $2^n$ 乘以列表长度。严格定理 `sumSelectedWeight` 给出这个等式，`lengthLeOfSelectedWeight` 给出其推论，即所有赋值下选中权重的一致上界也界定列表长度。在严格 OmegaInit 后端的全新内核中重放这两个根，涉及 161 个传递声明，公理数为零。在这里将每个留存者恰好列一次。同一赋值对每个支撑至多选中一种装饰，而选中的支撑在 $D$ 中构成反链。因此其总权重至多为 $W(D)$，留存者的数目也至多为 $W(D)$。再由前面的有符号配对抵消得到 $\|JF\|_1\le W(D)$。[Loning，trureturing-experiments 中 `OmegaMarkAveraging.lean` 的有限恒等式与长度上界](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/OmegaMarkAveraging.lean) · [两个重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/c2f5137b3b9647d78f3ec9a397e4429c2320ec80/experiments/ch39-omega-research/replay/native-axis-order/ReplayMarkAveraging.lean) · [有限求和重放结果](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331614787)

要取等号，在最大权反链上置 $F(S)=(-1)^{|S|}$，其余取零。每条链至多读到一个非零项，而反演到任意 $R$ 的各项符号都是 $(-1)^{|R|}$，故 $\|JF\|_1=W(D)$。只要 $D$ 含非空支撑，就有权重为二的单点，其权重大于空支撑的一，所以最大权反链不含空支撑。此时 $F(\varnothing)=0$，正负反演质量各有 $W(D)/2$。归一化就得到距离为 $2/W(D)$ 的两种不交分布。$F(\varnothing)=0$ 说明总有符号质量为零。若从制备中删去基准高度，则还须满足 $(JF)(\varnothing)=0$。例如，只有一个素数 $p$ 时，取 $F(\varnothing)=0$、$F(\{p\})=-1$，反演所得的质量为 $(JF)(\varnothing)=1$、$(JF)(\{p\})=-1$。只有一个支撑的族没有不交分布对。[任意有限下集的定理与配对证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330586350)

`ARGUED` 为排除基准高度，取所有 $f=\mathrm{1}_U-\mathrm{1}_V$，其中两个上集均不含空支撑。记 $z_f=(Jf)(\varnothing)$，以 $v_f$ 表示其余反演坐标。精确范数是两个向量族中的最大 $\ell^1$ 范数，分别取满足 $z_f=0$ 的 $v_f$，以及满足 $z_f>0>z_g$ 的 $((-z_g)v_f+z_fv_g)/(z_f-z_g)$。因为满足 $F(\varnothing)=0$ 的链单位球是这些上集之差的凸包，而与 $(JF)(\varnothing)=0$ 相交后，公式中的单点和两点混合即足以生成截面。记这个最大值为 $W^\varnothing(D)$。若至少有两个非空支撑，最优记录距离为 $2/W^\varnothing(D)$。

### 素因子重复时的指数下集 {#ou-hurwitz-height-power-proof}

`MODEL` 取相异的 $b,p_1,\ldots,p_k\equiv1\pmod4$，均为素数。允许的指数向量构成有限非空下集 $B\subseteq\mathbb Z_{\ge0}^k$，逐坐标排序，且保留 $x=0$。例如，对 $d=b\prod_i p_i^{x_i}$ 加乘积上限就得到下集。在总半角 $\pi/4$ 的公共壳上制备 $2d^2u$，其中 Hurwitz 单位 $u$ 固定，或按两个总体共用且与 $x$ 独立的分布抽取。两个总体各自可在 $B$ 上取任意联合分布 $P,Q$。观察者用独立随机种子选择带标号的非零有理四元数右乘，从归一化 Hopf 图像与过去的守卫结果作决定。成功要求结果的四坐标均为整数，单次运行由首次失败或主动停止结束。标量除法也属于允许的指令。[公共壳的首败实验](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-stopped-height-parity) · [四坐标守卫的单步确定性](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic)

`ARGUED` 固定 $u$ 和随机种子。沿全通过路径，第 $j$ 个形式状态是 $d^2 v_j$，其中 $v_j=2uC_1\cdots C_j$，$C_i$ 是已选右乘因子。读数 $q\mathbf i\bar q/\|q\|^2$ 对正尺度不变，所以该路径上的指令与读数均已确定。以 $L_j$ 记到第 $j$ 步为止所有既约坐标分母的最小公倍数。该前缀通过当且仅当 $L_j\mid d^2$。在 $p_i$ 处这要求 $x_i\ge s_{j,i}=\lceil v_{p_i}(L_j)/2\rceil$，其余素数处只检验共同的 $b^2$。可行的 $s_j$ 依次非降。比如连续三次乘 $1/13$，各前缀对 $13$ 的指数要求依次为 $1,1,2$。用 $1/13^2$ 则每步提高一，因为 $2u$ 的四坐标公因数为 $1$ 或 $2$。[归一化 Hopf 投影与四元数守卫的几何设置](https://github.com/the-omega-institute/trureturing-books/blob/2d8e1fa9c58ec55882ff80e066bf8cb1e608b9fc/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

令 $\mu=P-Q$，$F(s)=\sum_{x\in B,\ x\ge s}\mu(x)$。首败的有符号质量是相邻 $F$ 值之差，最后一个记录格收取末个可行前缀的 $F$ 值。令 $D(F)$ 为链值在首尾补零后的最大半变差。细化链只会增加或保持变差，对共同的单位与种子取平均仍给出同一上界。反过来，沿一条饱和链每提升坐标 $i$ 一次就乘 $1/p_i^2$。对每个单位都实现同一链，停止步编号给出这些概率差，因此最佳记录距离恰为 $D(F)$。这里的几何输入是正尺度齐次性和精确整除。有限格论证只用这些输入，实际零点读数与等时判断分别需要各自的制备或校准。

以 $|x|=\sum_i x_i$ 记秩，将 $F$ 在 $B$ 外补零。逐坐标取相邻差，求和望远镜相消，得到上向 Möbius 反演

$$
(JF)(x)=\sum_{\varepsilon\in\{0,1\}^k}(-1)^{|\varepsilon|}F(x+\varepsilon)=\mu(x).
$$

一列 $F(y)$ 对 $x=y-\varepsilon$ 有贡献，每个正坐标有两种装饰，零坐标只有一种。故列的绝对权为 $w(y)=2^{\#\{i:y_i>0\}}$。设 $W(B)$ 是两两不可比的指数向量所组成的反链的最大总权。仍可用前面的共同阈值法。沿抵达 $y$ 的链，累计升量减降量总是 $F(y)$。两者各自取最大值得 $U(y),V(y)$，故 $U-V=F$。延长链使两者非降，末端补零使 $U,V\le D(F)$。在 $[0,D(F)]$ 上积分 $\mathbf 1_{U>t}-\mathbf 1_{V>t}$ 即得 $F$。对每个阈值，这两个上集指标之差记为 $g$。同号支撑各自包含其两点之间的整个序区间，异号支撑互不可比。

对一种符号的支撑 $y$，列出所有合法装饰 $(y,\varepsilon)$，即 $\varepsilon\le y$。按固定次序处理各坐标。在坐标 $i$ 上，若两个尚存副本其余指数和装饰都相同，且该坐标分别为 $(a,0)$ 和 $(a+1,1)$，同时删去两者。每个副本至多进入一对。它们在同一反演位置 $y-\varepsilon$ 的贡献符号相反。

固定已经处理的指数与装饰前缀，设 $A_a$ 是当前指数为 $a$ 时的余坐标切片。归纳假设是这些剩余支撑在未处理坐标上序凸，所有合法的未处理装饰都可用。消去后，当前标记为 $0$ 的切片是 $A_a\setminus A_{a+1}$，标记为 $1$ 的是 $A_a\setminus A_{a-1}$，第二种只在 $a\ge1$ 时存在。两者仍序凸。若第一差集的两端之间有一点落在 $A_{a+1}$，将该中点的当前指数提高一后，与原切片的下端连成区间。原序凸性会迫使下端也在 $A_{a+1}$。第二差集用降一后的中点与上端，给出同样的矛盾。配对不限制后续坐标的合法装饰，故归纳成立。

给每个坐标统一选一个二元标记，每个正指数坐标照用，零指数坐标取唯一的合法标记。若选中的两个同号支撑可比，取它们首个不同的坐标，其指数为 $a<a'$。在处理这一坐标前，两者的前缀相同。若统一标记是 $0$，较小支撑在该坐标升一仍落在原序区间内，所以小者被配对。若标记是 $1$，较大支撑在该坐标降一仍在区间内，所以大者被配对，即使 $a=0$ 也成立。异号支撑原本互不可比。于是每组统一标记选中的支撑构成反链。

均匀抽取这组标记，每个幸存副本被选中的概率为 $1/w(y)$。所选反链的期望总权恰等于幸存副本数，至多为 $W(B)$。反演的绝对质量至多是此数。对阈值积分即得 $\|JF\|_1\le W(B)D(F)$。若 $B$ 至少有两个元素，任一非零点的权至少为二，故最大权反链 $\mathcal A$ 避开原点。令 $F(y)=(-1)^{|y|}$ 于 $\mathcal A$ 上，其余取零。$D(F)=1$，同一反演位置的所有贡献都带符号 $(-1)^{|x|}$，故 $\|JF\|_1=W(B)$。总质量为 $F(0)=0$，分别除以 $W(B)/2$ 归一化其正负部分，就得到两个支撑不交的高度律。最佳记录距离达到 $2/W(B)$。对任意两总体，$\|JF\|_1=2\,\mathrm{TV}(P,Q)$ 给出相应下界。若只有一个允许状态，记录距离为零，也没有支撑不交的两种制备。

### 整个指数盒的最重秩层 {#ou-hurwitz-height-power-box}

在完整盒 $B=\prod_i\{0,\ldots,m_i\}$ 中，第 $r$ 层的总权 $c_r$ 是 $\prod_i(1+2\sum_{a=1}^{m_i}t^a)$ 的 $t^r$ 系数。要证明 $W(B)=\max_r c_r$，构造一条随机饱和链，使它在每一层按权 $w(y)$ 取样。这样每个反链至多被命中一次，故 $\sum_{y\in\mathcal A}w(y)/c_{|y|}\le1$。这就给出上界，整层取到等号。

各坐标权序列 $(1,2,\ldots,2)$ 连续支撑且对数凹。有限卷积保持这两个性质。为见对数凹性，给序列 $f$ 作 Toeplitz 矩阵 $T_{ab}=f(b-a)$，在支撑外取零。相邻正项的比值非增，故所有二阶子式非负。若子式的副对角乘积非零，主对角的两个指标夹在副对角的两个指标之间，由相邻比值相乘即可比较两个乘积。副对角乘积为零时不等式直接成立。矩阵乘法对应卷积，二阶 Cauchy–Binet 公式保留子式的非负性，特别给出卷积序列的相邻对数凹不等式。

在第 $r$ 层按权取样，首坐标为 $a$ 的概率正比于 $w_1(a)H(r-a)$，其中 $w_1(0)=1$、$w_1(a)=2$（$1\le a\le m_1$），$H$ 是余坐标的权卷积。记首坐标的两层分布为 $X_r,X_{r+1}$。在公共支撑上，同位置的概率比 $\Pr(X_{r+1}=a)/\Pr(X_r=a)$ 随 $a$ 非降，由 $H(r+1-a)/H(r-a)$ 的比值给出。移位后的比 $\Pr(X_{r+1}=a+1)/\Pr(X_r=a)$ 随 $a$ 非增，由 $w_1(a+1)/w_1(a)$ 给出。前一个比较的支撑端点向右移动或不动，后一个把新层左移一格后端点向左移动或不动。因此两次概率比较都至多跨过一次比值 $1$，连同端点处的零概率给出随机序 $X_r\le_{\mathrm{st}}X_{r+1}\le_{\mathrm{st}}X_r+1$。也就是同取一个均匀分位数时，首坐标保持或增加一。

若首坐标保持，余坐标的条件秩增加一，递归使用同一构造。若首坐标增加一，余坐标的条件秩相同，令它们共用一次按权抽样。单坐标情形由秩确定坐标，递归在此结束。把这些相邻层耦合作为转移，从零向量出发，就得到所需的随机链。

盒中至少有两个点时，这一宽度也给出含原点的下集指标经 $J$ 变换后的 $\ell^1$ 直径。两个下集指标之差在每条链上至多有一个非零区间，故 $D(F)\le1$。取最重层 $r>0$ 前后的两个下集 $\{|y|\le r\}$ 与 $\{|y|\le r-1\}$，其差为整层的指标，取到 $c_r$。

取 $b=5$ 和五个可重复的素数 $13,17,29,37,41$。表中的数可逐项从 $c^{(0)}_r=\mathbf 1_{r=0}$ 递推 $c^{(j)}_r=c^{(j-1)}_r+2\sum_{a=1}^{m_j}c^{(j-1)}_{r-a}$，越界项取零。

| 统一上限 | 最重层 $r$ | $c_{r-1},c_r,c_{r+1}$ | 正、负反演质量各为 | 最佳记录距离的最小值 |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 6 | $592,720,640$ | 360 | $1/360$ |
| 3 | 9 | $2720,2800,2432$ | 1400 | $1/1400$ |

可用下文的整数匹配法独立核对两盒的宽度。将 $x<y$ 接为从左侧 $x$ 到右侧 $y$ 的边，两侧的顶点容量均为 $w$。两盒的总权分别为 $3125$ 和 $16807$，最大流分别为 $2405$ 和 $14007$。各自相减就得到表中的宽度。[两种五素数盒的有限计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330868214)

可直接重建两种制备。令 $F=\mathbf 1_{|y|=r}$。对每个 $x$，枚举 $\varepsilon\in\{0,1\}^5$，计数满足 $x+\varepsilon$ 在盒内且 $|x+\varepsilon|=r$ 的项，再乘 $(-1)^{r-|x|}$。得到的整数就是 $(JF)(x)$。按表中的质量分别归一化正部与取反的负部。沿从原点到完整盒顶点的极大链执行标量指令，累计通过概率之差（$P$ 减 $Q$）在第 $r$ 步后为 $2/c_r$，在其余步后为零。因此第 $r$ 步与第 $r+1$ 步的首败概率差分别为 $-2/c_r$ 和 $+2/c_r$。用标量指令即可逐步复算这一记录距离。若改在第 $r$ 步通过后主动停止，正差计入主动停止记录。若预定在到达第 $r$ 步前主动停止，两种记录的分布相同。

乘积截断时仍用 $W(B)$。例如将可选素数改为 $13,17,29,1009$，指数上限均为 $1$，并要求 $d/b\le6409$。允许支撑是前三个素数的所有子集，外加单独的 $1009$。最重整层的权为 $12$，而前三个素数的三个二元乘积与 $1009$ 可组成权为 $14$ 的反链。这三个坐标的盒宽为 $12$，加上孤立的 $1009$ 恰给 $W(B)=14$。这个截断的最佳距离最小值是 $1/7$。

### 平方自由乘积的高度上限 {#ou-hurwitz-squarefree-height-count}

若至少有一个顶点，且没有可行的三素数乘积，$2/W(D)$ 化为 $1/(2e+v_0)$，其中 $e$ 是边数，$v_0$ 是孤立点数。对 $b=5$，图公式适用于 $13\le X<6409$，取 $X=6408$ 得到 $1/615$。[Loning，trureturing-experiments 中 `hurwitz-height-cap.py` 的模块入口 `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-height-cap.py)

加权计数的误差可以直接估计。以 $\chi_{-4}$ 表示模四的非主 Dirichlet 特征，记 $z_p=p^{-s}$。加权计数的 Dirichlet 级数为 $\zeta(s)L(s,\chi_{-4})G_b(s)$，其中

$$
G_b(s)=(1-z_2)(1-z_b)^2
\prod_{p\equiv1\ (4),\ p\ne b}(1-3z_p^2+2z_p^3)
\prod_{p\equiv3\ (4)}(1-z_p^2).
$$

$G_b$ 的系数 $g(d)$ 在 $\sigma>1/2$ 时满足 $\sum_d |g(d)|d^{-\sigma}<\infty$，而收敛乘积的各因子为正，故 $G_b(1)>0$。乘积 $\zeta L$ 的系数是 $r_2(n)/4$，其中 $r_2$ 计入顺序与正负号，统计两平方和表示。计算圆盘边界上的单位正方形，得到 $\sum_{n\le y}r_2(n)/4=(\pi/4)y+O(\sqrt y)$。与 $g$ 卷积时，圆盘误差至多是 $O(\sqrt X\sum_{d\le X}|g(d)|/\sqrt d)$，主项的尾部至多是 $O(X\sum_{d>X}|g(d)|/d)$。在 $1/2<\sigma<1$ 时两者都是 $O_{b,\sigma}(X^\sigma)$。所以 $A_b(X)=C_bX+O_{b,\varepsilon}(X^{1/2+\varepsilon})$，其中 $C_b=(\pi/4)G_b(1)>0$。由顶端区间所得的两个渐近端点之比是 $p_*/(p_*-1)$。[NIST《数字数学函数库》第 27.13 节，Jacobi 恒等式 (27.13.7)](https://dlmf.nist.gov/27.13.E7)

对任意固定基准 $b$，归一化宽度存在极限。取整数 $q>1$，将支撑限制到乘积带 $X/q<n\le X$，记其加权宽度为 $W_q(X)$。删去其余乘积至多损失权重 $A_b(X/q)$。保留的两个乘积若可相互整除，商就严格小于 $q$，所以它们中所有不小于 $q$ 的素因子都相同。按这些大素数的乘积 $m$ 分块，在块内写 $n=md$，其中 $d$ 遍历小于 $q$ 的允许素数的子集乘积。令 $g_q(t)$ 为满足 $t/q<d\le t$ 的反链最大权重，带内没有元素时取零。不同块的元素互不可比，故各块的最优权重相加。

$$
W_q(X)=\sum_m 2^{\omega(m)}g_q(X/m),\qquad
L_q=\lim_{X\to\infty}\frac{W_q(X)}{C_bX}
=\prod_{p<q,\ p\ \mathrm{eligible}}(1+2/p)^{-1}\sum_t\frac{\Delta g_q(t)}{t}.
$$

跳跃量之和只有有限项。把 $g_q$ 展为阈值示性函数之和，再应用排除小于 $q$ 的有限个允许素数后的高度计数，就得到此式。因此 $W(D_X)/(C_bX)$ 的下极限至少为 $L_q$，上极限至多为 $L_q+1/q$。因为 $q$ 可以任意大，极限 $\kappa_b$ 存在，且 $0\le\kappa_b-L_q\le1/q$。顶端带 $(X/p_*,X]$ 中的所有乘积互不可比，归一化权重趋于 $1-1/p_*$，所以极限为正。由精确反演范数，便有 $X d_b(X)\to2/(C_b\kappa_b)$。

对 $b=5$、$X\ge13$，写作 $M(X)=W(D_X)$，于是 $d_5(X)=2/M(X)$。令 $P$ 为小于 $q$ 的允许素数集，$B$ 为其子集乘积，$c(t)$ 为 $B\cap[1,t]$ 的不限区间加权宽度。根据反演范数定理，$c(t)$ 也是局部链范数至多为一时的最大反演质量范数。局部底元的值可自由选取，它对应于大素数部分为 $m$ 的块中的 $F(m)$。令 $g(t)=g_q(t)$ 为 $B\cap(t/q,t]$ 的加权宽度。带内反链给出下界，将全局反链限制到每个完整块则得到上界。因此 $\sum_m w(m)g(X/m)\le M(X)\le\sum_m w(m)c(X/m)$。上面的跳跃公式应用于任一阶梯函数 $h=g,c$，得到以 $C_5X$ 为单位的系数 $K\sum_v\Delta h(v)/v$，其中 $K=\prod_{p\in P}p/(p+2)$。$c$ 的断点在 $B$ 中，$g$ 的断点在 $B\cup qB$ 中，计算带内宽度时排除严格下边界 $t/q$。

| $P$ | $q$ | 由 $c$ 得到的上界系数 | 由 $g$ 得到的下界系数 | 端点之比 |
| --- | ---: | ---: | ---: | ---: |
| $13,17,29,37$ | 41 | $319108/344565$ | $2164/2337$ | $3270857/3270345$ |
| $13,17,29,37,41$ | 53 | $1524604/1646255$ | $13988/15105$ | $60603009/60599513$ |

在 $d_5=2/M$ 中取倒数，质量范数的上界系数进入距离的下界。在首个允许的三素数乘积处，四素数分块给出的上下界重合，得到 $M(6409)=1230$。在 $X=9061$ 处，该分块给出 $1728\le M(9061)\le1732$。全部 183 个可行素数对与不属于任何可行对的 500 个素数构成一条反链，其权重 $4\cdot183+2\cdot500=1732$ 恰好达到上界。[四素数枚举与有限上下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329584537) · [Loning，trureturing-experiments 中 `hurwitz-four-prime-cap.py` 的模块入口 `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/9a475b187a6425b73788c081c4d9b3ecbf91ba0b/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-four-prime-cap.py)

在带标号的五个坐标上，另一次有限枚举比较了局部反演范数与不加区间限制的最大反链权重。在含空下集的全部 7,581 个下集上二者相等，坐标置换下的 210 个代表覆盖了这 7,581 个下集。区间限制会改变这个有限问题的值。取 $t=11713$ 时，不限区间的反链权重和局部范数均为 40，而带区间限制的权重为 36。[五素数证明与精确系数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329705241) · [Loning，trureturing-experiments 中 C++17 程序 `hurwitz-five-prime-cap.cpp` 的 `main` 入口](https://github.com/the-omega-institute/trureturing-experiments/blob/94609f50a9e496341fed76c5ae51edc64d875634/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-five-prime-cap.cpp)

对 $b=5$，取 $q=97$，其下九个允许素数为 $13,17,29,37,41,53,61,73,89$。合并两组截点所得的 $B\cup97B$ 共有 1,024 个不同的值。计算局部加权宽度时，将每个支撑 $S$ 替换为 $2^{|S|}$ 个互不可比的副本，把每个真子面的所有副本置于较大面的所有副本之下。由 Dilworth 定理与二部图匹配，宽度是总权重减去最大匹配数。将相同副本压缩后，顶点容量为 $2^{|S|}$，严格包含关系对应容量充分大的边。所得 $\kappa_5$ 的精确区间端点为 $88731700/95812041$ 和 $9833118193676/10617727404375$。若改取 $q=90$，下端点为 $14359588/15505425$。[R. P. Dilworth，*A Decomposition Theorem for Partially Ordered Sets*（1950）](https://doi.org/10.2307/1969503) · [Loning，trureturing-experiments 中 C++17 程序 `hurwitz-antichain-width.cpp` 的 `main` 入口](https://github.com/the-omega-institute/trureturing-experiments/blob/f638cb55a4f51e622d6b7700a2f103c2112dd44f/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-antichain-width.cpp)

`CERT` 取 $q=53$，同一精确匹配算法给出 $\kappa_{13}\in[5932/7049,5819540/6914271]$ 和 $\kappa_{17}\in[932/1113,14516/17329]$。两项计算均使用严格的区间下边界。

### 高度规律以多快的速度趋近极限？ {#ou-hurwitz-height-rate-proof}

记 $W_b(X)=W(D_X)$、$K_b=C_b\kappa_b>0$。上文的两个极限都可用一个对素数分块截点一致的误差来估计。取整数 $q\ge2$，令 $E$ 为小于 $q$ 的允许素数集，写 $n=ms$，其中 $s$ 的素因子属于 $E$，$m$ 不含 $E$ 中的素因子。取 $t=X/m$，记 $h(t)$ 为 $s\le t$ 的完整局部宽度，$g(t)$ 为 $t/q<s\le t$ 的带内宽度。取 $H=g,h$ 得到的两个和 $S_H(X)=\sum_m w(m)H(X/m)$ 夹住 $W_b(X)$。将删去的元素放回一块，其宽度的增加量至多是这些元素的总权重。因此 $0\le S_h(X)-S_g(X)\le A_b(X/q)$。对每个固定的 $q$，极限系数 $k_H(q)=\lim_{Y\to\infty}S_H(Y)/Y$ 夹住 $K_b$，且相差至多 $C_b/q$。这对每个整数 $q$ 都成立。

令 $R_E(t)=\sum_{m\le t}w(m)$，其中 $m$ 遍历上述不含 $E$ 素因子的部分。其 Dirichlet 级数为 $\zeta(z)L(z,\chi_{-4})G_E(z)$。记 $v=p^{-z}$，则 $G_E$ 在 $2$ 处的因子为 $1-v$，在 $3\bmod4$ 素数处为 $1-v^2$，在 $b$ 与 $E$ 中素数处为 $(1-v)^2$，在其余分裂素数处为 $1-3v^2+2v^3$。写 $G_E(z)=\sum_n a_E(n)n^{-z}$。对 $3/4\le\sigma<1$，系数绝对值之和满足

$$
M_E(\sigma)=\sum_n |a_E(n)|n^{-\sigma}
\ll_b \prod_{p\in E}(1+p^{-\sigma})^2 .
$$

在 $2,b$ 之外，未排除的局部因子的绝对系数范数为 $1+O(p^{-3/2})$，故其乘积有一致上界。与前文的计数 $\sum_{j\le y}(1*\chi_{-4})(j)=(\pi/4)y+O(\sqrt y)$ 卷积。对 $t\ge1$，平方根误差与线性主项省略的尾部之和至多为常数倍的 $t^\sigma M_E(\sigma)$。这是因为 $d\le t$ 时有 $\sqrt{t/d}\le(t/d)^\sigma$，而 $d>t$ 时有 $t/d\le(t/d)^\sigma$。因此 $R_E(t)=C_Et+O_b(M_E(\sigma)t^\sigma)$，其中 $C_E=C_b\prod_{p\in E}(1+2/p)^{-1}$。对 $0<t<1$，有 $R_E(t)=0$ 且 $C_E\le C_b$，同一估计也成立。

加入或删去一个小素数乘积 $s$，局部宽度至多改变 $w(s)$。候选截点为 $s$ 与 $qs$。用三角不等式合计同一点的变化，得到 $\sum_u|\Delta H(u)|u^{-\sigma}\le 2\prod_{p\in E}(1+2p^{-\sigma})$。按有限个跳跃展开，有 $S_H(X)=\sum_u\Delta H(u)R_E(X/u)$，其线性系数为 $k_H(q)=C_E\sum_u\Delta H(u)/u$。代入 $R_E$ 的一致误差，再用两端极限系数的差界。令 $\ell=\log X$、$\delta=1-\sigma$，得到

$$
\left|W_b(X)/X-K_b\right|
\ll_b q^{-1}+\exp\!\left(-\delta\ell+4\sum_{p\in E}p^{-1+\delta}\right).
$$

令 $Q=\sqrt{\ell\log\ell/2}$、$q=\lfloor e^Q\rfloor$、$V=\log q$、$\delta=Q/\ell+1/Q$。当 $X$ 充分大时，$\sigma=1-\delta\ge3/4$，且 $T=\delta V=\tfrac12\log\ell+1+o(1)$。对 Chebyshev 素数计数估计 $\pi(y)\ll y/\log y$ 应用分部求和，得到

$$
\sum_{p<q}p^{-1+\delta}\ll e^T/V+
\int_{\log 2}^V e^{\delta v}\,\frac{dv}{v}
\ll \log V+e^T/T .
$$

在 $1/\delta$ 以下，被积函数至多为 $e/v$。在其上方令 $y=\delta v$ 并在 $T/2$ 处拆分，两段分别是 $O(e^{T/2}\log T)$ 和 $O(e^T/T)$。因此素数和为 $O(\log\ell+\sqrt{\ell}/\log\ell)=o(\ell/Q)$。由 $\delta\ell=Q+\ell/Q$ 及 $1/q=O(e^{-Q})$ 得 $W_b(X)/X=K_b+O_b(e^{-Q})$。再由 $K_b>0$ 和 $d_b(X)=2/W_b(X)$，$Xd_b(X)$ 以同一速率趋向 $2/K_b$。此宽度的最优误差以及能否节省一个固定幂次仍未确定。[高度收敛速率的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331646880)

`ARGUED` 在 $qs$ 处离开高度带的跳跃多带一个因子 $q^{-\sigma}$，总变差因而可用 $(1+q^{-\sigma})\prod_{p\in E}(1+2p^{-\sigma})$ 控制。取 $T=\delta\log q=(\log\ell+\log\log\ell)/2$，素数和的代价至多为 $\ell/\log q$ 量级。配平这个代价与高度带缺口，对固定且充分大的 $B$ 及 $\ell=\log X$ 得到 $W_b(X)/X=K_b+O_b(\exp[-\sqrt{\ell((\log\ell+\log\log\ell)/2-B)}])$。改进出现在指数的次阶项。

取 $b=5$、$q=20$ 可以直接检验带的严格下边界。小素数乘积为 $1,13,17,221$。在 $X=4419.5$，下界之和、上界之和与真实宽度均为 $852$。到 $X=4420$ 时，条件 $X/q<s$ 从 $m=1$ 的块中删去 $s=221$。下界之和降至 $848$，上界之和与真实宽度仍为 $852$。

## 立方根项的留数与四次根误差的障碍 {#ou-hurwitz-height-heat-proof}

`MODEL / ARGUED` 对指数加权的高度计数，记 $\chi=\chi_{-4}$、$\beta(s)=L(s,\chi)$。本书引用的零点定位结论将 zeta 的非平凡零点及 Dirichlet $L$ 函数在开临界带内的零点置于直线 $\Re s=1/2$ 上，并给出 $\Re s>1/2$ 时的非消失性，其中主特征在 $s=1$ 处例外。这些输入在官方 Mathlib 后端的冻结登记列出 `Classical.choice`、`Quot.sound` 和 `propext`。下述分解与估计均为书面推导。[第 3.1 节的形式化输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [带量词的声明](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/D5/S3/Zeros/GRH/Statements.lean#L20) · [官方冻结登记](https://github.com/the-omega-institute/trureturing/blob/93394d06a301dd998426a4ae852714d756ead3f8/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

在 $\Re s>1$ 时，权重的 Dirichlet 级数为 $D(s)=\prod_{p\equiv1\ (4),\ p\ne5}(1+2p^{-s})$。写 $z=p^{-s}$，对这些素数取 $d_p(z)=1+2z$，其余素数取 $d_p(z)=1$。逐个比对 Euler 因子，得到

$$
D(s)=\frac{\zeta(s)\beta(s)\zeta(3s)\beta(3s)}{\zeta(2s)^2\beta(2s)}G(s),\qquad
G_p(s)=d_p(z)\frac{(1-z)(1-\chi(p)z)(1-z^3)(1-\chi(p)z^3)}{(1-z^2)^2(1-\chi(p)z^2)}.
$$

每个保留的分裂素数处有 $G_p=1+O(z^4)$，惰性素数处有 $G_p=(1-z^6)/(1-z^4)$，所列局部公式也包括 2 和 5。因此 $G=\prod_pG_p$ 在 $\Re s>1/4$ 内局部绝对收敛，在实数 $s>1/4$ 处为正。分母在此半平面没有零点。其 zeta 因子在 $s=1/2$ 处的极点使商为零。$D$ 在该半平面内的两个简单极点为 $1$ 和 $1/3$。用核 $e^{-x}$ 作 Mellin 反演，分别将它们的留数乘以 $\Gamma(1)=1$ 和 $\Gamma(1/3)$。首个留数是高度计数的 $C_5$，另一个系数为

$$
B_5=\frac{\Gamma(1/3)\zeta(1/3)\beta(1/3)\beta(1)G(1/3)}{3\zeta(2/3)^2\beta(2/3)}<0 .
$$

beta 的交错级数在这里的正实参数处给出正值，交错 eta 级数给出 $\zeta(1/3)<0$。分母中的 3 来自 $\zeta(3s)$ 的极点。将反演积分从 $\Re s>1$ 移至 $1/4<\sigma<1/3$ 的直线。在 $1/2$ 右侧的每个固定闭竖带上，当 $|t|$ 足够大时，zeta 和 beta 的倒数至多按多项式增长。以 $2+it$ 为圆心，在无零半平面内部的圆盘上取解析对数，由绝对收敛的 Euler 乘积确定中心值。多项式增长给出其实部的上界 $O(\log(2+|t|))$。在覆盖所需直线的较小同心圆盘上，Borel–Carathéodory 不等式给出解析对数的模的同阶上界，更靠右的部分直接用绝对收敛。由 $\Gamma$ 沿竖直方向的指数衰减，移线后积分为 $O_\sigma(X^\sigma)$。取 $\sigma$ 充分靠近 $1/4$ 即得余项估计。[平滑计数与双尺度预测](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-hurwitz-height-heat)

若要排除保留的分裂素数中的一个有限集合 $P$，先在 $G_p$ 的局部公式中对每个 $p\in P$ 置 $d_p(z)=1$，然后再移线。这样就在乘积中约去了被移除的 Euler 因子 $1+2p^{-s}$，包括它们的复零点。有限个改动后的因子都在 $\Re s>1/4$ 上全纯，因此同一移线估计适用于反演质量的有限分块上下界。写 $V_h(Y)=\sum_m a(m)h(Y/m)$，其中 $m$ 的素因子避开 $P$，$h$ 是高度证明里两个非零非负阶梯函数之一。在 $X^{-1}\int_0^\infty e^{-Y/X}V_h(Y)\,dY$ 中，对每个 $m$，函数在 $v$ 处的跳跃量 $\Delta h(v)$ 会在乘以 $a(m)$ 前贡献 $\Delta h(v)e^{-mv/X}$。因此在两个极点 $j\in\{1,1/3\}$ 处，完整计数的相应系数都要乘以

$$
\frac{\sum_v\Delta h(v)v^{-j}}{\prod_{p\in P}(1+2p^{-j})}.
$$

由分部求和，分子等于 $j\int_0^\infty h(t)t^{-j-1}\,dt>0$。两个五素数估计的指数平均都有负立方根项。两者的一次项系数不同，真最优值的次主项系数仍未确定。[有限分块估计](#ou-hurwitz-height-cap-proof)

要看四次根指数的障碍，先展开 $G_p$。在保留的分裂素数处，$z^4$ 的系数为 $-3$，惰性素数处则为 $+1$。提取 $\zeta(4s)^{-1}\beta(4s)^{-2}$ 后，这些四次项消去，除有限个素数外，剩余因子为 $1+O(p^{-5s})$，乘积在 $\Re s>1/5$ 内局部绝对收敛。固定非实 zeta 零点 $\rho$，取 $s_0=\rho/2$，于是 $\Re s_0=1/4$。由开临界带的零点定位，$s_0$ 和 $3s_0$ 处的 zeta、beta 因子都非零。$4s_0$ 位于 $\Re s=1$ 的非实部分，该处的因子也非零。其余有限与一般局部因子在 $s_0$ 处同样非零，特别是 $1+2p^{-s_0}=0$ 将要求 $p^{1/4}=2$，即 $p=16$。因而绝对收敛的剩余乘积在此处非零。$\zeta(2s)$ 的零点使 $\Gamma(s)D(s)$ 在 $s_0$ 处有至少二阶的极点。

当 $\Re s>1$ 时，Mellin 变换 $\int_0^\infty S(X)X^{-s-1}\,dX$ 等于 $\Gamma(s)D(s)$。由于指数衰减，$X<1$ 的积分为整函数。对 $X\ge1$，两个显式幂项的积分延拓为在 $s_0$ 处正则的有理函数。若剩余误差的上界为 $O(X^{1/4})$，将 $s=s_0+\delta$ 代入它的变换并令实数 $\delta\downarrow0$，增长至多为 $O(1/\delta)$。这与至少二阶的极点矛盾。[完整推导与 Euler 因子](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329942427)

`ARGUED` 对任一合格的基准素数 $b$，更换基准给出 $C_b=7bC_5/(5(b+2))$ 和 $B_b=(1+2\cdot5^{-1/3})B_5/(1+2b^{-1/3})<0$。若 $P$ 是由保留的分裂素数组成的有限集合，排除该集合后，$j=1,1/3$ 处的留数各自乘以 $\prod_{p\in P}(1+2p^{-j})^{-1}$。在上文钉定的零点位置条件下，任取 $\zeta$ 的非平凡零点 $\rho$，置 $s_0=\rho/2$，则 $\Re s_0=1/4$。对素数 $p$ 和正整数 $j$，因 $|p^{-js_0}|<1$，因子 $1\pm p^{-js_0}$ 非零。分裂素数的因子 $1+2p^{-s_0}$ 非零，因为 $p^{1/4}\ne2$。因此，每个基准和有限排除集仍有至少二阶的极点，平滑权重计数的余项不能是 $O(X^{1/4})$。

## 删除正交接点时的有符号投影回路 {#ou-projector-cycle-right-join-coarsening}

取至少三个单位射线组成有序回路，令 $P_j=q_jq_j^{\mathsf T}$，迹是相邻提升重叠的循环乘积，包含闭合一边。假设各重叠非零。记 $\tau=\operatorname{tr}(P_0\cdots P_{n-1})$，以 $\tau_{\setminus i}$ 表示删除 $P_i$ 后的迹。第二个等号要求两条相接弧段的角长均在 $(0,\pi/2)$。约去未受影响的边因子得

$$
\frac{\tau_{\setminus i}}{\tau}
=\frac{q_{i-1}\cdot q_{i+1}}{(q_{i-1}\cdot q_i)(q_i\cdot q_{i+1})}
=1-\tan\alpha_i\,\tan\beta_i\,t_i .
$$

最后一个式子对与 $q_i$ 重叠为正的两个相邻提升使用急角 $\alpha_i,\beta_i$。$t_i$ 是前向到达和出发单位切向的点积。写成 $q_{i-1}=\cos\alpha_i\,q_i-\sin\alpha_i\,u$、$q_{i+1}=\cos\beta_i\,q_i+\sin\beta_i\,v$，可知端点点积为 $\cos\alpha_i\cos\beta_i-\sin\alpha_i\sin\beta_i\,u\cdot v$。两个角均为正时，删除单个顶点保持有符号迹，当且仅当该接点正交。若其中一个角为零，删除仍保持有符号迹，但该边的单位切向无定义。

若删除多个互不相邻的顶点，总因子是各局部因子的乘积。若各接点正交，因子均为一。非零缺陷也可在乘积中恰好补偿。例如取 $q_0\cdot q_2=1/2$，令 $q_1$ 与 $q_0,q_2$ 的重叠均为 $\sqrt{2/5}$，令 $q_3$ 与两者的重叠均为 $\sqrt{5/8}$。两个平方重叠均低于平分方向的平方读数 $3/4$，所以都能在单位球面实现。删除 $q_1,q_3$ 的两个因子分别为 $5/4$ 和 $4/5$。回路迹相同，但两个被删除的接点均有非零缺陷。

范数十一的原生轨道有一个精确的八段负提升回路，相邻重叠交替为 $1/2$ 和 $7/11$。在相干提升中，所有跨两边重叠为乘积 $7/22$。细回路和两种隔点四顶点回路的有符号迹均为 $-(7/22)^4=-2401/234256$。 平方范数 $44$ 的带符号整数提升依次为 $(2,2,6,0)$、$(5,-3,3,-1)$、$(1,-3,3,-5)$、$(0,-6,-2,-2)$、$(0,-6,2,2)$、$(1,-3,-3,5)$、$(5,-3,-3,1)$、$(2,2,-6,0)$ 和 $(-2,-2,-6,0)$。八段双地址词依执行顺序为 $(1,15015),(3,66),(3,30030),(1,33),(6,10010),(1,55),(2,5005),(2,110)$。地址沿用[《量子几何》§38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates) 的六素数约定。

对角长已定的单点删除，读出比值的误差 $\delta$ 使 $t_i$ 的误差至多为 $\delta/(\tan\alpha_i\tan\beta_i)$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，正高零点可写为 $1/2+i\gamma$。若两个角取自同一零点的 Cayley 标定，则反演因子渐近于 $\gamma^2$。同角的 $O(\gamma)$ 段回路满足 $|\tau|=(\cos\alpha_i)^n\to1$，所以有符号迹保持一阶量级时，局部反演仍会放大误差。

若要辨别多个局部缺陷，在各标记接点设 $\lambda_i=\tan\alpha_i\tan\beta_i\in(0,1)$，并要求各标记点的三顶点邻域两两无公共顶点。对子集 $S$ 的删除读数取正比值的实对数，得到 $\sum_{i\in S}\log(1-\lambda_i t_i)$。固定各删除子集后，线性系统的矩阵就是子集关联的零一矩阵。在指定角小于 $\pi/4$ 时，各局部缺陷可独立变化。以同一点作为每个标记接点，独立选择两条切向并按指定角放置两邻点。各三点块可用急边连接，因为桥接端点距公共中心均小于 $\pi/4$。在此制备族上，仅从比值辨别全部缺陷当且仅当矩阵列满秩。逐点读出达到由此得到的最小读数，即每个标记接点一个。

## 指定有理路线的共同整数壳 {#ou-rational-route-integral-shell}

取有理单位四元数 $h_0=1,h_1,\ldots,h_m$ 描述路线从起点出发的累积右增量，记各坐标的最小公分母为 $D$，其奇数部分为 $D_0$。整数实现为 $Q_j=Q_0h_j$，各坐标为整数，平方范数同为 $N>0$。若 $h_m=\pm1$，回返符号保持。

有理单位四元数的既约公分母若为偶数，由范数等式模四可知四个分子均为奇数。各平方之和模八为四，所以分母恰含一个因子二。因此每个 $D_0h_j$ 都属于赫维茨整环 $H$。条件 $Qh_j\in H$ 定义包含 $D_0H$ 的左理想 $I$。$H$ 按范数可作欧几里得除法，故写成 $I=HG$，令 $N_H=|G|^2$。右乘的行列式给出 $[H:I]=N_H^2$。指数整除 $D_0^4$，故 $N_H$ 为奇数。

$D$ 为奇数时，最小整数壳为 $N_H$。若生成元 $g/2$ 为半整数，取分子模四等于 $\overline g$ 的赫维茨半整数单位左乘，即将生成元化成整数。每个像属于 $H$ 且坐标分母为奇，因而也是整数。最小壳有八个整数实现，对应八个整数坐标单位。半整数单位乘以奇范数整数四元数仍是半整数，因为各分子模二均为其坐标之和，取值为奇数。

$D$ 为偶数时，每个整数实现满足 $N\ge2N_H$。由 $h_j=\overline Q_0Q_j/N$ 可知 $D$ 整除 $N$，而 $N$ 又为奇数 $N_H$ 的倍数。将全部 $Gh_j$ 左乘 $1+i$ 可取到该下界，因为此乘法将赫维茨整数送入整数坐标格。平方范数为二的赫维茨整数均为整数坐标且坐标和为偶数，均有同样性质。其 24 个左乘因子恰给出最小整数壳的全部实现。

每个整数实现都是赫维茨生成元路线的共同左倍数。原始整数路线存在，当且仅当对每个顶点及每个满足 $p^2\mid N_H$ 的奇素数 $p$，$Ih_j$ 均未被包含于 $pH$。若包含，则对应顶点在每个实现中都被 $p$ 整除。反之，上述最小壳所用的平方范数一或二的左乘因子在奇素数处可逆。最小整数平方范数的二进赋值至多为一，二也不能整除任一顶点的全部坐标。故条件成立时，最小原始壳就是最小整数壳。奇分母情形中，每个整数 $Gh_j$ 的坐标最大公因数精确给出该点在所有实现中的公共整除因子。

在 $H$ 的固定整基下，将右乘 $D_0h_j$ 的矩阵纵向堆成四列整数矩阵，$h_0$ 对应 $D_0I$ 块。记四个非零 Smith 因子为 $s_r$。实现约束为堆叠映射模 $D_0$ 的核，故

$$
N_H = \sqrt{\prod_{r=1}^4 \frac{D_0}{\gcd(D_0,s_r)}}.
$$

同一次对角化给出 $I$ 的整基。检验某顶点的原始性时，将四个基向量右乘 $h_j$，检查其像是否全被 $p$ 整除。

例如令 $h=(3+4\mathbf j)/5$。指定的累积增量 $(1,h,h^2,1)$ 有 $D=25$。从 $3-4\mathbf j$ 出发的路线平方范数为 $25$，一个内顶点恰为 $5$。这达到下界 $D$，所以该内顶点在每种整数实现中都带有因子五。单段仍可各自存在原始端点。若两个累积增量分别为单位元和半整数赫维茨单位，则 $N_H=1$，原始整数最小壳为二。给定有限门族的可达性仍需其轨道资料。[《量子几何》§38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates)
