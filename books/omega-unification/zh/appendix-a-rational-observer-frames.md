# 有理观测标架与共同堆商 {#ou-rational-observer-frames}

`ARGUED` 三坐标圆在一个固定标架中给出十二类可复合观测。用任意非零有理四元数改变标架后，这十二类是否仍是原来的分割？答案是：每个标架都有一个同构于 $A_4$ 的商，标架之间有相容的迁移，但原来的固定分割未必保持。若进一步要求在同一状态群上用一个堆同余同时粗化所有标架的分割，最细的选择恰为已有的三类纯单位商。这一共同分割仍允许标签互换；逐点不变是另一项要求。反过来，保留同一有符号有理输入的全部带指标标架观察时，精确记录为四十八类的 $G/M$，即最粗共同堆细化，两个实际标架坐标已经足够。若只保留未改变原生字典的全部射影词变换，则倾斜十二类商已经充分，并在此任务的堆商中达到最少类数。

本页承接[三坐标圆的正规包](appendix-a-rational-arc-clock-classification.md#ou-rational-coordinate-circle-normal-closure)与[全部有理纯单位生成的连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)，证明标架比较及其对 [D.7 读数选择](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)的后果。两项已有子群分类的证明仍在所引位置。

若状态扩大为全部非零有理四元数射线，[最粗原生忠实堆商](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients)给出全部有限或无限忠实堆记录的共同因子 $W\cong S_4$。任意抽象正规源核给出忠实作用，当且仅当它包含于显式最大核 $L_*$；每个这样的堆记录都唯一满射到 $W$，与源映射交换。二十四类最小值及取等时的源关系唯一性由此得到，[完整最大核证明](appendix-a-rational-minimum-kernel-uniqueness.md#ou-rational-minimum-kernel-uniqueness)给出任意核所需的论证。精确保留本页联合关系 $M$ 的最粗延拓另有一百九十二类。本页的十二、四十八类结论始终以有符号范数一群 $G$ 为载体。

在全部有理射线上，设记录映射是等变满射，且原生变换群 $A_4\times A_4$ 在整个目标集合上忠实作用。
若不要求记录保持堆复合，则[原生等变集合记录](appendix-a-rational-equivariant-set-records.md#ou-set-record-statement)的精确最小值为九个状态。
其完整证明分类全部最小源映射，并说明没有最大忠实集合关系；[与实际堆记录的比较](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-comparison)证明九状态关系与 $W$ 的关系不可比较。

若还要求在每个固定输入处保留任意两原生词的输出是否相等，则[逐输入相等记录](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-result)的精确最小值为三百三十六。
最小目标在原生变换群（该证明中记为 $E$）的作用下恰有六个轨道，与源点稳定子在 $E$ 中的六个共轭类一一对应。
其完整证明分类全部有限源映射、关系与因子，并给出[实际九、二十四状态比较](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-comparison)。

## 状态、标架与已有分类 {#ou-rational-frame-setting}

取有理 Hamilton 四元数代数

$$
D=(-1,-1)_{\mathbb Q}
 =\mathbb Q\langle i,j\rangle/(i^2=j^2=-1,\ ij=-ji),
\qquad k=ij.
$$

对 $q=a+bi+cj+dk$，记

$$
\bar q=a-bi-cj-dk,\qquad
\nu(q)=q\bar q=a^2+b^2+c^2+d^2,\qquad
\operatorname{Re}q=a.
$$

因此 $D^\times=D\setminus\{0\}$，非零 $h$ 的逆为 $\bar h/\nu(h)$。状态群、三元运算和有符号比较为

$$
G=\{q\in D:\nu(q)=1\},\qquad
[x,y,z]=xy^{-1}z,\qquad
\kappa_\Omega(q,r)=\frac{1+\operatorname{Re}(\bar q r)}2.
\tag{1}
$$

$G$ 保留符号，指定取商以前 $q,-q$ 是不同状态。堆是一个非空集合，其三元运算满足 $[x,x,z]=z$、$[x,z,z]=x$ 和 $[[x,y,z],u,v]=[x,y,[z,u,v]]$。堆映射保持此运算；堆同余使三个槽的运算都与等价代表元无关。

对 $e=i,j,k$，令

$$
T_e=\{a+be:a,b\in\mathbb Q,\ a^2+b^2=1\},
\qquad K=\langle T_i,T_j,T_k\rangle.
$$


原始关系不是堆同余。本原圆方程 $A_0^2+B_0^2=C_0^2$ 中，若分母被三整除，模三迫使两个分子也都被三整除。因此 $K$ 的每个生成元及其有限乘积的分母都与三互素。但 $r=(1+2i+2j)/3\in G$ 满足 $r^{-1}ir=(i+8j+4k)/9\notin K$，而 $i\in K$，所以 $K$ 不正规。下文的正规子群对应说明这正是堆下降的障碍。

记 $\mathbb Z_{(2)}$ 为奇分母有理数，定义

$$
Q_8=\{\pm1,\pm i,\pm j,\pm k\},\qquad
N=\{q\in G\cap\mathbb Z_{(2)}^4:q\bmod4\in Q_8\bmod4\}.
\tag{2}
$$

模四约化使用奇分母的逆。另取

$$
P=\{e\in G:\operatorname{Re}e=0\},\qquad R=\langle P\rangle,
\qquad u=\frac{1+i+j+k}{2}.
\tag{3}
$$

所有生成子群都只含有限词，不取拓扑闭包。本页使用的已有结论是

$$
N=\langle\!\langle K\rangle\!\rangle_G\triangleleft G,
\quad G/N\simeq A_4,
\quad R=G\cap\mathbb Z_{(2)}^4\triangleleft G,
\quad G/R\simeq C_3,
\quad R/N\simeq V_4.
\tag{4}
$$

这里 $V_4$ 为 Klein 四元群，$C_3$ 为三阶循环群。还有严格包含 $K\subsetneq N\subsetneq R\subsetneq G$；$uR$ 生成 $G/R$，且 $u^3=-1\in R$。[正规包的陈述与纯单位比较](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal)使用的 $R$ 与此相同。[有理象限路径的原文](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)将纯单位生成群记为 $N$、奇分母群记为 $K$，两者在此都记为 $R$。本页的 $K$ 始终只由三个坐标圆生成。纯单位分类允许全部有理纯虚范数一元素，并不限于坐标轴。

对任意有理标架参数 $h\in D^\times$，定义

$$
\Phi_h(q)=hqh^{-1},\qquad K_h=\Phi_h(K),\qquad N_h=\Phi_h(N),
\qquad x\sim_h y\ \Longleftrightarrow\ x^{-1}y\in N_h.
\tag{5}
$$

所谓**共同可堆复合粗化**，是在这个同一 $G$ 上包含每个 $\sim_h$ 的堆同余，量词遍及全部 $h\in D^\times$。相应的共同读数是到任意非空堆 $Y$ 的堆映射 $f:G\to Y$，并且对每个 $q,h$，$f$ 在 $qN_h$ 上恒定。这不要求 $f(\Phi_h(q))=f(q)$：前者比较同一状态集上的各个分割，后者还将状态与其标架变换后的像相认。

## 标架比较的结论 {#ou-rational-frame-result}

在 (1)–(5) 下，书面代数推导给出以下结论。

1. 每个非零有理 $h$ 都定义保持有符号 $\kappa_\Omega$ 的群与堆自同构。作用的忠实参数空间为 $D^\times/\mathbb Q^\times$。该作用有有理范数一共轭代表，当且仅当 $\nu(h)$ 是有理数的非零平方。
2. $N_h$ 是 $K_h$ 在 $G$ 中的正规包，且

   $$
   B_h:G/N\longrightarrow G/N_h,
   \qquad qN\longmapsto\Phi_h(q)N_h
   \tag{6}
   $$

   为群与堆同构。这些商均同构于 $A_4$，并有相容的标架间迁移。若坚持把陪集仍记在固定的 $G/N$ 中，公式 $qN\mapsto\Phi_h(q)N$ 良定义当且仅当 $N_h=N$；成立时为自同构。$h=1+i+j$ 不满足此条件。
3. 全部标架核生成的抽象子群为

   $$
   J:=\left\langle\bigcup_{h\in D^\times}N_h\right\rangle=R.
   \tag{7}
   $$

   因而 $\pi_R:G\to G/R$ 是最细共同可堆复合粗化。对任意非空堆 $Y$，在每个 $qN_h$ 上恒定的任意堆映射 $f:G\to Y$，都唯一写成 $f=\bar f\circ\pi_R$，其中 $\bar f:G/R\to Y$ 为堆映射。将前提改为在每个 $qK_h$ 上恒定，结论相同。
4. 对每个 $h$，自然映射 $p_h:G/N_h\to G/R$ 的核为 $R/N_h\simeq V_4$，每条纤维恰合并四个类。保留标架可保留协变的十二类记录；要求共同粗化则留下三类阿贝尔堆。每个 $\Phi_h$ 保持共同分割，却可能交换两个非单位标签。共同堆读数若还对所有标架逐点不变，就必为常值。

下面逐项证明，特别区分固定商上的下降、商族的协变和共同粗化。

## 全部非零有理标架的作用 {#ou-rational-frame-domain}

由 $\overline{xy}=\bar y\bar x$ 和范数的乘法性，对有理非零 $h$ 有

$$
\nu(\Phi_h(q))=\nu(h)\nu(q)\nu(h)^{-1}=\nu(q).
\tag{8}
$$

$h,h^{-1}$ 均有理，乘法由消去 $h^{-1}h$ 保持，逆映射为 $\Phi_{h^{-1}}$。所以它是 $G$ 的自同构，并满足

$$
\Phi_h(xy^{-1}z)=\Phi_h(x)\Phi_h(y)^{-1}\Phi_h(z).
\tag{9}
$$

写 $n=\nu(h)$，则 $\overline{h^{-1}}=h/n$，故

$$
\overline{\Phi_h(q)}=(h/n)\bar q\bar h=\Phi_h(\bar q).
$$

$q+\bar q=2\operatorname{Re}q$ 为标量，共轭固定标量，故 $\operatorname{Re}(\Phi_h(q))=\operatorname{Re}q$。将这些恒等式用于 $\bar q r$，得到

$$
\kappa_\Omega(\Phi_h(q),\Phi_h(r))=\kappa_\Omega(q,r)
\qquad(q,r\in G).
\tag{10}
$$

特别地，$1,-1$ 分别固定。标架参数取射影类不意味着状态也按符号取商。

非零有理标量倍的 $h$ 给出同一作用。反过来，若 $\Phi_h=\Phi_{h'}$ 在 $G$ 上相同，则 $h'^{-1}h$ 与 $i,j$ 都交换。与 $i$ 交换使其 $j,k$ 系数为零，再与 $j$ 交换使 $i$ 系数为零，因此 $h'^{-1}h\in\mathbb Q^\times$。这证明忠实参数空间恰为所述商，且 $\Phi_g\Phi_h=\Phi_{gh}$。

若 $\nu(h)=s^2$、$s\in\mathbb Q^\times$，则 $h/s\in G$ 实现同一共轭。反过来，若 $g\in G$ 实现该作用，由刚证的参数判据有 $h=cg$、$c\in\mathbb Q^\times$，故 $\nu(h)=c^2$。例如 $1+i$ 的范数为二，虽无这种有理范数一代表，却是允许的标架。所有非零标量标架恒等作用。零因无逆而排除，非零有理域内没有其他例外。

## 商族的迁移与固定商的下降 {#ou-rational-frame-covariance}

自同构将正规子群送到正规子群。更具体地，将 $K$ 元素的 $G$ 共轭所成的每个有限乘积施以 $\Phi_h$，就得到 $K_h$ 元素的 $G$ 共轭所成的有限乘积。再用 $\Phi_{h^{-1}}$ 得反向包含。因此 (4) 给出

$$
N_h=\langle\!\langle K_h\rangle\!\rangle_G\triangleleft G.
\tag{11}
$$

$K_h$ 由三个圆 $\{a+b\Phi_h(e):a,b\in\mathbb Q,\ a^2+b^2=1\}$（$e=i,j,k$）生成，这是逐个变换 $K$ 的生成元所得。

若 $q'=qn$、$n\in N$，则 $\Phi_h(q')=\Phi_h(q)\Phi_h(n)$，且 $\Phi_h(n)\in N_h$。这证明 (6) 良定义，其逆由 $\Phi_{h^{-1}}$ 诱导，群与堆恒等式来自 (9)。任给标架指标 $h$ 与改变 $g$，令

$$
B_{g;h}:G/N_h\longrightarrow G/N_{gh},
\qquad qN_h\longmapsto\Phi_g(q)N_{gh}.
\tag{12}
$$

因为 $\Phi_g(N_h)=N_{gh}$，它良定义，且

$$
B_{a;gh}\circ B_{g;h}=B_{ag;h},\qquad B_{1;h}=\mathrm{id}.
\tag{13}
$$

$B_{g;h}$ 的逆为 $B_{g^{-1};gh}$。各标架指标乘非零有理标量不改变这些式子。这正是不同分割之间的协变。

若要下降到固定商 $G/N$，代表元 $1$ 与任意 $n\in N$ 的输出须相同，因此必须有 $\Phi_h(N)\subseteq N$；该包含也充分。由 (6)，$[G:N_h]=[G:N]=12$。若 $N_h\subseteq N$，指数公式给出 $12=12[N:N_h]$，故必相等。反过来，等式使该映射及其逆都能下降。这也说明 $h\in\mathbb Q^\times G$ 时由 $N$ 的正规性必可下降。

但并非每个允许的有理标架都能在这个固定商上作用。取 $h_0=1+i+j$，范数为三，直接相乘得

$$
(1+i+j)i(1-i-j)=i+2j-2k,
\qquad \Phi_{h_0}(i)=\frac{i+2j-2k}{3}.
\tag{14}
$$

后者范数为 $(1+4+4)/9=1$，分母为奇。由 $3^{-1}=3\bmod4$，坐标余数为 $(0,3,2,2)$，不属于只有一个非零奇坐标的 $Q_8\bmod4$。所以 $i\in K\subset N$ 而 $\Phi_{h_0}(i)\notin N$。$1N$ 的两个代表元 $1,i$ 会给出不同输出。这否定的是“每个有理标架都在固定 $G/N$ 上下降”，不影响 (6)。

固定下降也不等价于有理范数一代表的存在。$h_1=1+i$ 的范数二不是平方，但它将 $i,j,k$ 依次送到 $i,k,-j$。这个有符号坐标置换保持 (2) 的两个条件，故 $N_{h_1}=N$。

原生门字典与参考也有明确的迁移规则。对 $\sigma,\tau\in\{\pm1\}^3$，令

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\qquad
H_{\sigma,\tau}(q)=u_\sigma q u_\tau^{-1}.
$$

在标架 $h$ 中使用 $u_\sigma^h=\Phi_h(u_\sigma)$ 和 $H_{\sigma,\tau}^h(q)=u_\sigma^h q(u_\tau^h)^{-1}$，则

$$
\Phi_h\circ H_{\sigma,\tau}=H_{\sigma,\tau}^h\circ\Phi_h.
\tag{15}
$$

$N_h$ 正规使每个 $H_{\sigma,\tau}^h$ 都在 $G/N_h$ 上良定义，(15) 使 $B_h$ 交织它与原商上的门作用。结合 (10)，门及同时变换的全部比较参考都可迁移。纯虚探针轴同样满足 $\Phi_h(qeq^{-1})=\Phi_h(q)\Phi_h(e)\Phi_h(q)^{-1}$。

这里没有固定原坐标字典的假设。例如

$$
\Phi_{h_0}(u)=\frac{3+5i+j-k}{6}
$$

不在原来的八卦旋子中。因此门或探针的协变要求把其定义数据一起迁移；只保持堆与比较值，不会自动保持外加的地址或参考清单。

## 共同核的两个包含关系 {#ou-rational-frame-common-kernel}

由 (8) 与实部不变，对每个 $h\in D^\times$ 都有 $\Phi_h(P)=P$，反向包含也可由逆标架得到。$R$ 只含纯单位的有限乘积，故

$$
\Phi_h(R)=R.
\tag{16}
$$

已有的 $N\subset R$ 于是给出全部 $N_h\subset R$，所以 $J\subseteq R$。$J$ 也在 $G$ 中正规：共轭其任意有限乘积时，每个因子仍留在自己的正规子群 $N_h$ 中。

反向取任意 $e\in P$。纯虚与范数一给出 $e^2=-1$。若 $e\ne-i$，置 $h_e=1-ei$。它有理且非零，因为 $ei=1$ 右乘 $-i$ 就会给出 $e=-i$。并且

$$
h_e i=i+e=e h_e.
\tag{17}
$$

非零有理四元数可逆，故 $\Phi_{h_e}(i)=e$。遗漏的方向 $e=-i$ 用 $h_e=j$，因为 $jij^{-1}=-i$。$e=i$ 已由 $h_e=2$ 覆盖，此时作用恒等。各情形都不需要范数平方根、扩域或极限共轭元。

由 $i\in N$，每个 $e\in P$ 都属于 $N_{h_e}$。因此

$$
P\subseteq\bigcup_{h\in D^\times}N_h\subseteq J,
\qquad R=\langle P\rangle\subseteq J.
\tag{18}
$$

与上包含合起来即得 (7)，这是抽象有理群的等式。(14) 的模四见证只判断固定下降失败，未被用作这个全局等式的有限测试。

## 到任意非空堆的泛性质 {#ou-rational-frame-universal}

设 $f:G\to Y$ 为结论中的堆映射，置 $o=f(1)$。在 $Y$ 中选 $o$ 为原点，定义

$$
a\cdot_o b=[a,o,b],\qquad a^{-1}_o=[o,a,o].
$$

堆恒等式给出结合律与单位元 $o$，并显式给出两侧逆元：$[a,o,[o,a,o]]=[[a,o,o],a,o]=[a,a,o]=o$，以及 $[[o,a,o],o,a]=[o,a,[o,o,a]]=[o,a,a]=o$。故得到群 $Y_o$。原堆运算也恢复为 $[a,b,c]=a\cdot_o b^{-1}_o\cdot_o c$，可直接由堆结合律消去。$f$ 保持 $[x,1,y]=xy$，所以是到 $Y_o$ 的群同态，其核正规。

由 $f$ 在 $1N_h$ 上恒定，全部 $N_h\subseteq\ker f$，(7) 给出 $R\subseteq\ker f$。于是

$$
\bar f(qR)=f(q)
\tag{19}
$$

良定义：换成 $qr$、$r\in R$，只在像中乘上单位元 $o$。它保持三元运算，因为 $f$ 保持；$\pi_R$ 满射又保证唯一性。反过来，$N_h\subset R$ 使 $\pi_R$ 及每个经过它的堆映射都在全部 $qN_h$ 上恒定。这证明了存在、唯一与所给投影的可用性，没有要求 $f$ 满射或 $Y$ 有限。

也可用[堆同余与正规子群的对应](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal)描述：共同粗化的单位元类必须是包含每个 $N_h$ 的正规子群，所以必须包含其最小生成群 $J=R$。因此最细共同关系恰为 $x^{-1}y\in R$，粗化的方向由此确定。

若改为 $f$ 在每个 $qK_h$ 上恒定，则 $K_h\subseteq\ker f$。核的正规性与 (11) 给出全部 $N_h\subseteq\ker f$，前证照用。反过来由 $K_h\subseteq N_h$ 即得。因此在堆映射范畴中，两种前提等价。

## 自然投影的纤维与标签作用 {#ou-rational-frame-fibers}

由 (16) 及 $N_h\subset R$，每个 $h$ 都有自然满射

$$
p_h:G/N_h\longrightarrow G/R,\qquad qN_h\longmapsto qR.
\tag{20}
$$

其核为 $R/N_h$。将 (6) 限制到 $R/N$ 合法，因为 $\Phi_h(R)=R$，且给出 $R/N\simeq R/N_h$。由 (4) 得核为 $V_4$，故每条纤维恰有四个元素。这是对各自然投影 $p_h$ 的陈述；任意 $A_4\to C_3$ 同态也可以是平凡的，不能一概赋予这个核。此处也不把 $A_4$ 写成四元部分与三元部分的直积。

每个标架另诱导

$$
\theta_h:G/R\longrightarrow G/R,\qquad qR\longmapsto\Phi_h(q)R,
\tag{21}
$$

且协变映射与共同投影满足

$$
p_h\circ B_h=\theta_h\circ p_1.
\tag{22}
$$

右侧的 $\theta_h$ 未必恒等。取 $h_1=1+i$，令

$$
t=\Phi_{h_1}(u)=\frac{1+i-j+k}{2}.
$$

直接相乘得 $tu=k\in R$。$uR$ 为非单位三阶元，故

$$
\theta_{h_1}(uR)=tR=u^{-1}R\ne uR.
\tag{23}
$$

这个标架虽保持固定 $N$，仍交换 $C_3$ 的两个非单位标签。因此保持共同分割不等于逐点保持数值或命名标签。

最后，若共同堆映射 $f$ 还满足全部 $f(\Phi_h(q))=f(q)$，则 (19) 中的 $\bar f$ 以 $o$ 为原点，是 $C_3$ 上的群同态。令 $a=\bar f(uR)$，由 (23) 与额外不变性有 $a=a^{-1}_o$，所以 $a^2=o$；三阶关系又给出 $a^3=o$，因此 $a=o$。$uR$ 生成商群，故 $\bar f$ 与 $f$ 恒定。反过来常值堆映射满足这些条件。这只分类满足共同粗化前提的可复合读数，并未断言任意不受复合约束的不变函数都是常值。

## 全部有理标架族与 D.7 的选择 {#ou-rational-frame-c80-classification}

`ARGUED` 前面的 C78 输运结论还没有分类每个单独的 $N_h$。现在要回答精确问题：任意非零有理标架产生哪一种关系，两个标架如何比较，固定字典时什么记录足够？答案是恰有两种。判据是显式矩阵计算，并且与标架参数的有理标量代表无关。

记 $A=\mathbb Z_{(2)}$、$S=A+Ai+Aj+Ak$，令 $\rho_4:S\to S/4S$ 用奇分母的逆作约化。对 $h=a+bi+cj+dk\ne0$，置 $n=\nu(h)>0$，定义

$$
C(h)=\frac1n\begin{pmatrix}
a^2+b^2-c^2-d^2&2(bc-ad)&2(bd+ac)\\
2(bc+ad)&a^2-b^2+c^2-d^2&2(cd-ab)\\
2(bd-ac)&2(cd+ab)&a^2-b^2-c^2+d^2
\end{pmatrix}.
$$

这是 $\Phi_h$ 在有序纯虚基 $(i,j,k)$ 上的矩阵。标架类为 $[h]\in D^\times/\mathbb Q^\times$；乘以非零有理标量不改变 $C(h)$ 或 $\Phi_h$。

把有理纯单位写成本原整数形式 $(Bi+Cj+Dk)/m$。若 $m$ 偶，$B^2+C^2+D^2=m^2$ 模四会迫使三个分子全偶，矛盾。因此 $m$ 奇。将此用于 $C(h)$ 的三列以及逆标架 $h^{-1}$，得到

$$
C(h)\in M_3(A),\qquad C(h)^{\mathsf T}C(h)=I,\qquad C(gh)=C(g)C(h),\qquad C(h^{-1})=C(h)^{\mathsf T}.
$$

所以对每个非零有理 $h$ 都有 $\Phi_h(S)=S$、$\Phi_h(4S)=4S$、$\Phi_h(R)=R$。这在显示范数为偶数或非平方时仍成立；没有使用范数一归一化。

称模四矩阵为有符号置换矩阵，如果每行每列恰有一个 $1$ 或 $-1$，其余元素为零。任取 $C\in M_3(A)$ 且 $C^{\mathsf T}C=I$。模二时每列恰有一个奇元素：若一列有三个奇元素，其正交列将有偶范数，矛盾。正交性使三列的奇行互异。列范数模八又说明两个偶元素要么都为 $0$，要么都为 $2$ 模四。两列若取相反类型，其点积模四为 $2$，故三列只能全取同一类型。于是恰有两种情形：有符号置换，或每列一个奇元素、另两个元素均为 $2$ 模四。

令

$$
\mathcal A_0=\{\pm1,\pm i,\pm j,\pm k\},\qquad
\mathcal A_1=\{\pm1\}\cup\{\pm i+2j+2k,\ 2i\pm j+2k,\ 2i+2j\pm k\}\subset S/4S.
$$

第一种矩阵情形把 $\mathcal A_0$ 送回自身，第二种恰把它送到 $\mathcal A_1$。精确的有理原像恒等式是

$$
N_h=\{q\in R:\rho_4(q)\in\overline\Phi_h(\mathcal A_0)\}.
$$

两边都是实际有理包含：正向写 $q=\Phi_h(r)$、$r\in N$；反向应用 $\Phi_{h^{-1}}$ 和 $N$ 的定义。像中的每个余数都有 $\Phi_h(Q_8)$ 中的有理范数一提升，所以没有用完备化或有限像满射替代子群等式。

取 $h=1$ 得第一类，取 $h_0=1+i+j$ 得第二类。直接计算

$$
C(h_0)=\frac13\begin{pmatrix}1&2&2\\2&1&-2\\-2&2&-1\end{pmatrix},\qquad
\rho_4(C(h_0))=\begin{pmatrix}3&2&2\\2&3&2\\2&2&1\end{pmatrix}.
$$

因此令 $N'=N_{h_0}$，对全部非零有理标架有

$$
N_h=N\quad\text{或}\quad N_h=N',
$$

且两值都出现。它们不同，因为 $i\in N$ 而 $\rho_4(i)\notin\mathcal A_1$，同时 $\Phi_{h_0}(i)=(i+2j-2k)/3\in N'\setminus N$。这就建立了有理域上的两元轨道。

任意非零有理 $h,g$ 满足

$$
N_h=N_g\Longleftrightarrow \sim_h=\sim_g\Longleftrightarrow
\rho_4\!\left(C(g^{-1}h)\right)\text{ 为有符号置换}\Longleftrightarrow
\varepsilon([h])=\varepsilon([g]),
$$

同样可以用 $C(g)^{\mathsf T}C(h)$ 判定。$\{N,N'\}$ 上的作用给出满射特征

$$
\varepsilon:D^\times/\mathbb Q^\times\longrightarrow C_2,\qquad
\varepsilon([h])=0\Longleftrightarrow N_h=N,\quad
\varepsilon([h])=1\Longleftrightarrow N_h=N'.
$$

其核为

$$
\mathcal S_N=\{[h]:\rho_4(C(h))\text{ 为有符号置换}\}
$$

这是同时稳定 $N,N'$ 的正规二指数子群。因为任意 $\lambda\in\mathbb Q^\times$ 都满足 $C(\lambda h)=C(h)$，所以特征、核以及相等判据都与标量代表无关。范数为平方只说明存在范数一代表，条件更强：$1+i$ 的范数为二却稳定 $N$，而范数为三的 $h_0$ 交换两类。

因此 D.7 的成对记录有精确选择。若 $\varepsilon([h])=\varepsilon([g])$，则 $q\mapsto(qN_h,qN_g)$ 是同一个十二类商的对角线。若类型不同，单位类为 $M=N\cap N'$，像为

$$
(G/N_h)\mathop{\times}_{G/R}(G/N_g),
$$

并取遍全部 $48$ 个相容值。在已接受的 (C79.5)、(C79.25) 坐标中，若有序类型对为 $(N,N')$，第一目标 $(b,t)$ 由 $\pi_N$ 给出、第二目标 $(c,t)$ 由 $\pi_{N'}$ 给出，实际有理原像为 $(b+c,b,t)$；对有序类型对反向的 $(N',N)$，同样目标记号的原像为 $(b+c,c,t)$。两式都在有理状态上成立并给出相同的满射性；每个投影纤维有四个类，投到 $G/R$ 的纤维有十六个类。因此不同类型确定全部标架坐标，同类型会丢失相反坐标。堆同余的论证已经证明 $M$ 是最粗共同细化而 $G/R$ 是最细共同粗化；这里说明哪一对有限坐标实现两种方向。

一个标架的绝对类型与两个标架关系是否相等是两件事。对齐的单标架（$\varepsilon([h])=0$）在未改变的字面字典 (C79.8) 下有四种门变换、每种十六个标签，并给出 (C79.39) 的九阶交换作用。在 $(b,t)$ 坐标中
$$
F_{r,s}(b,t)=(\alpha^r b,t+r-s),\qquad r,s\in\{1,-1\}.
$$
源内轨道证明 [A] 给出 $b=0$ 的三点轨道与 $b\ne0$ 的九点轨道。固定输入时，$b=0$ 因为 $r-s$ 有三个值而有三个输出；$b\ne0$ 时，两个 $\alpha^r b$ 各自对应两个 $t+r-s$，所以有四个输出。因此对齐单标架的结果是 $3/9$ 轨道与 $3/4$ 单步输出。倾斜的单标架（$\varepsilon([h])=1$）是十二状态的 $G/N'$：$64$ 个门全都不同，忠实的 $A_4\times A_4$ 作用阶为一百四十四，且只有一个十二点轨道、每个输入有十二个单步输出。不同类型的联合成对记录载体是 $48$ 状态的 $G/M$；其忠实作用有 $12,36$ 两个轨道，单步输出为 $12,16$（重数分别按此处已有的 $8/4$ 规则），且词变换相等恰当等价于左右累计因子各自只差独立符号，即 (C79.33)。同类型成对记录仍只是相应十二状态单商的对角线：$(N,N)$ 使用对齐的 $3/9$ 与 $3/4$ 数字，而 $(N',N')$ 使用倾斜的十二状态、十二输出数字。只保留原生变换的堆商最少为 $12$ 类；保留所有标架信息至少需 $48$ 类。这些数字属于不同载体和任务。

把字典与标架一起输运时，由 (15) 在每一类中得到协变的四门作用；保持原字典时才得到倾斜的忠实作用。有符号读数、射影平方重叠、稠密纤维连续性障碍和有序缝合极限继续使用 C79 与 D.7 已写明的假设和边界。这里没有加入可选的只依赖范数公式、RH 取样、物理采集或新的完整母公理结论。新增内容是基于已接受 C78/C79 输入的手工有理代数证明，完整依赖就是上面的矩阵、原像、成对记录和作用推导以及所引的原有证明。

## 全部标架的联合记录 {#ou-rational-frame-c79-joint-record}

现在反过来保留同一输入的每个标架坐标。记 $A=\mathbb Z_{(2)}$、$S=A+Ai+Aj+Ak$，并令 $\rho:S\to S/4S$ 为按奇分母的逆作模四约化的环同态。沿用 (2)、(4) 的 $N,R$，设

$$
M=\bigcap_{h\in D^\times}N_h,\qquad h_0=1+i+j,\qquad N'=N_{h_0}.
\tag{C79.3}
$$

### 联合商与原生作用的精确结论

在全部有符号有理状态 $G$ 和完整标架域 $D^\times/\mathbb Q^\times$ 上，有以下书面结论。

1. 抽象子群的交恰为

   $$
   M=\{q\in G\cap S:\rho(q)=1\text{ 或 }-1\}=N\cap N'.
   \tag{C79.4}
   $$

   它无限且非中心，严格大于 $\{1,-1\}$，严格小于 $N$。
2. 令 $E=C_2^2=V_4$，非零元为 $e_i,e_j,e_k$，其中 $e_i+e_j=e_k$；令 $\alpha$ 依次循环这三个元。则

   $$
   Q:=G/M\cong(E\oplus E)\rtimes_\alpha C_3,
   \tag{C79.5}
   $$

   $\alpha$ 同时作用在两个因子上。对 $a,b,c,d\in E$、$t,s\in\mathbb Z/3\mathbb Z$，乘法为

   $$
   (a,b,t)(c,d,s)=(a+\alpha^tc,b+\alpha^td,t+s).
   \tag{C79.6}
   $$

   全部 $48$ 个三元组都有有理代表，且自然商映射给出

   $$
   G/M\cong(G/N)\mathop{\times}_{G/R}(G/N')
       \cong A_4\mathop{\times}_{C_3}A_4.
   \tag{C79.7}
   $$

   联合记录 $q\mapsto(qN_h)_h$ 的像就是这个商。两个坐标 $qN,qN'$ 相等已经等价于全部坐标相等。这是所有标架关系的最粗共同堆细化；到每个标架商的纤维有四个类，到 $G/R$ 的纤维有十六个类。
3. 使用未改变的字面字典

   $$
   u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\qquad
   H_{\sigma,\tau}(q)=u_\sigma q u_\tau^{-1},\qquad
   \sigma,\tau\in\{1,-1\}^3.
   \tag{C79.8}
   $$

   $64$ 个标签在 $G/M$ 上诱导彼此不同的变换。记 $H$ 为 $24$ 个有符号 Hurwitz 单位组成的群。已知有符号原生群

   $$
   \Gamma=(H\times H)/\{(1,1),(-1,-1)\}
   \tag{C79.9}
   $$

   的阶为 $288$，在此商上的作用核恰为 $\{[1,1],[-1,1]\}$，忠实像为阶 $144$ 的 $A_4\times A_4$。词按时间从第 $1$ 个字母到第 $m$ 个字母执行时，令

   $$
   L_W=u_{\sigma_m}\cdots u_{\sigma_1},\qquad
   R_W=u_{\tau_m}\cdots u_{\tau_1}.
   \tag{C79.10}
   $$

   两词作用相同，当且仅当左因子相差中心符号，右因子也独立地相差中心符号。作用有大小为 $12,36$ 的两个轨道；单步 $64$ 个标签在其上分别产生 $12,16$ 个输出。前一情形有四个输出各带八个标签、另八个输出各带四个标签；后一情形十六个输出各带四个标签。因此没有对全部 $64$ 个地址的单输入解码。
4. 对这个固定字典，单个倾斜商 $G/N'$ 已有同样忠实的射影原生作用和词相等判据。在完整有理群 $G$ 的堆商中，保留全部不同射影原生词变换所需的最少类数恰为 $12$。保留全部标架坐标则至少需要 $48$ 个记录值，由 (C79.7) 达到。这两个界分别约束代数记录任务，不是仪器、任意状态机或物理采集的资源下界。

### 所有有理标架的整性与共同交

前面的标架作用证明已经给出范数、实部、共轭与堆运算的保持。纯虚点积由范数极化保持。还需要在实际有理域上证明整性。把有理纯单位的坐标写成互素整数形式 $(B,C,D)/m$，则

$$
B^2+C^2+D^2=m^2.
$$

若 $m$ 为偶数，模四下奇平方的个数只能为零，因为至多三个且总和为零。三个分子便全偶，与互素性矛盾。因此每个有理纯单位的分母为奇数。将此用于 $\Phi_h(i),\Phi_h(j),\Phi_h(k)$，以及逆标架 $h^{-1}$，可知虚部线性矩阵及其逆的条目都在 $A$ 中。因此

$$
\Phi_h(S)=S,\qquad\Phi_h(4S)=4S,\qquad\Phi_h(R)=R.
\tag{C79.11}
$$

这里允许范数不是平方的标架，包括 $\nu(h_0)=3$，未用实旋转逼近或范数一有理提升。

令 $M_0=\{q\in R:\rho(q)\in\{1,-1\}\}$。$R$ 对乘法与求逆封闭，约化保持乘法，而两个标量余数构成单位子群，故 $M_0$ 是子群。由 (C79.11) 和标量符号的保持，有 $\Phi_h(M_0)=M_0$；逆标架给出反向包含。因为 $M_0\subset N$，得到

$$
M_0\subset N_h\quad\text{对每个 }h,\qquad M_0\subset M.
\tag{C79.12}
$$

直接 Hamilton 相乘给出

$$
\Phi_{h_0}(i)=\frac{i+2j-2k}{3},\qquad
\Phi_{h_0}(j)=\frac{2i+j+2k}{3},\qquad
\Phi_{h_0}(k)=\frac{2i-2j-k}{3}.
\tag{C79.13}
$$

模四的虚部矩阵为

$$
C=\begin{pmatrix}3&2&2\\2&3&2\\2&2&1\end{pmatrix}.
\tag{C79.14}
$$

实矩阵正交，所以逆矩阵是转置；上式对称，故逆矩阵有相同的模四约化。每列有一个奇坐标和两个等于 $2$ 的坐标，即使变号也不是 $Q_8$ 的轴向余数。若 $q\in N\cap N'$ 的余数是 $\pm i,\pm j,\pm k$ 之一，$\Phi_{h_0^{-1}}(q)\in N$ 的要求与该列形状矛盾；(C79.11) 保证可以把约化穿过该线性变换。因此余数只能为 $\pm1$，从而

$$
M_0\subset M\subset N\cap N'\subset M_0.
$$

这证明的是有理抽象子群的精确等式 (C79.4)，不以拓扑闭包或有限像代替任何包含关系。

例如

$$
m=\frac{-3+4i}{5}\in M
\tag{C79.15}
$$

范数为一、余数为 $1$，且非中心。更一般地，对 $e=i,j,k$，圆参数

$$
C_e(t)=\frac{1-t^2+2te}{1+t^2},\qquad t\in2A
\tag{C79.16}
$$

满足 $(1-t^2)^2+4t^2=(1+t^2)^2$，故范数为一。其虚部系数被四整除，标量部与 $1$ 之差 $-2t^2/(1+t^2)$ 被八整除；分母在二进处为奇数，在实数中为正。若 $C_e(t)=a+be$，则 $1+a=2/(1+t^2)\ne0$，且 $t=b/(1+a)$；参数可以恢复，所以这些圆点互异。
它们都在 $M$，证明其无限性。两个中心符号都在 $M$，而 $i\in N\setminus M$，给出所述严格包含。

### 四十八类的有理覆盖与两个因子

每个有理范数一元恰落在

$$
R,\quad Ru,\quad Ru^2,\qquad u=\frac{1+i+j+k}{2}
\tag{C79.17}
$$

之一。这里 $u^2=(-1+i+j+k)/2$、$u^3=-1$，共轭 $u$ 循环三个轴。为证明全部有理状态的覆盖，清除范数方程的最小正公分母。若分母为偶，模四与互素性迫使四个分子全奇；四个奇平方之和模八为四，所以分母恰含一个因子二。因此可写 $2q=a+bi+cj+dk$，其中 $a,b,c,d$ 是 $A$ 中的奇元素。$u^{-1}q$ 的四个坐标分母为四，分子依次为

$$
a+b+c+d,\quad b-a+c-d,\quad c-a+d-b,\quad d-a+b-c;
$$

$uq$ 的相应分子为

$$
a-b-c-d,\quad a+b+d-c,\quad a+c+b-d,\quad a+d+c-b.
$$

每列内四个分子模四相同，因为它们的差是两个奇坐标之和的两倍。两列首项都是偶数，和为 $2a\equiv2\pmod4$，所以恰有一列全被四整除。于是 $u^{-1}q,uq$ 恰有一个在 $R$；$u$ 正规化 $R$，故得到 (C79.17)。三陪集不同，因为 $u,u^2\notin S$，且 $u^{-1}u^2=u\notin S$。这也直接给出 $R\triangleleft G$ 与由 $uR$ 生成的三阶商，和原有纯单位定理一致。

在 $S/4S$ 中令

$$
\mathcal B=\{1,\ 1+2(j+k),\ 1+2(k+i),\ 1+2(i+j)\}.
\tag{C79.18}
$$

乘法把三个偶虚部的二进位相加，三位之和为零。因此 $\mathcal B\cong E$，三个所列非单位元依次对应 $e_i,e_j,e_k$。它与 $\rho(Q_8)$ 交换：轴向共轭只改变虚坐标符号，而模四有 $-2=2$。两者交为 $\{1\}$。

对任意 $r\in R$，范数方程模四迫使恰有一个奇坐标。唯一的轴向左乘元能把它移到标量位置并使之模四为 $1$。其他坐标均偶；范数方程模八再要求有零个或两个虚坐标模四等于 $2$。所以

$$
\rho(R)=\rho(Q_8)\mathcal B\cong Q_8\times\mathcal B.
\tag{C79.19}
$$

上包含由刚才的奇偶性给出。反向包含及有理满射由轴向单位和

$$
w=\frac{-1+2j-2k}{3},\quad uwu^{-1},\quad u^2wu^{-2}
\tag{C79.20}
$$

实现。$w$ 的范数为 $(1+4+4)/9=1$，余数为 $1+2(j+k)$，两个共轭循环坐标，故实现另外两个余数。与轴向单位相乘便覆盖右侧全部元素。两个因子交换且交平凡，保证分解唯一；约化在 $Q_8$ 上单射，也区分两个标量符号。

除去两个标量符号，得到

$$
R/M\cong(Q_8/\{\pm1\})\times\mathcal B\cong E\oplus E.
\tag{C79.21}
$$

具体地，$rM=r'M$ 当且仅当 $\rho(r')=\pm\rho(r)$。第一个 $E$ 坐标记录无符号轴向因子，第二个记录 $\mathcal B$。共轭 $u$ 在两因子上都作用为 $\alpha$，$u^3=-1\in M$ 又给出阶三补群。因此任一元可唯一写成 $(a,b,0)(uM)^t$，移动后一因子穿过 $(c,d,0)$ 正是施以 $\alpha^t$，从而得到 (C79.5)–(C79.6) 的乘法。

全部代表可取自

$$
\{ab u^t:
 a\in\{1,i,j,k\},\quad
 b\in\{1,w,uwu^{-1},u^2wu^{-2}\},\quad t\in\{0,1,2\}\}.
\tag{C79.22}
$$

每个代表有理且范数为一。三陪集互异、余数分解唯一、只除去标量符号，说明不同选择给出不同 $M$ 类；反过来 (C79.17)、(C79.19) 覆盖任意有理状态。故恰有四十八类，包括所有在二进处半整的情况。

$N$ 在 (C79.21) 中的像为 $\{(a,0,0):a\in E\}$。(C79.13) 中三个共轭轴向单位的余数依次为

$$
-i\bigl(1+2(j+k)\bigr),\quad
-j\bigl(1+2(k+i)\bigr),\quad
k\bigl(1+2(i+j)\bigr).
\tag{C79.23}
$$

第一项相乘模四为 $3i+2j+2k$，其他两项同样符合 (C79.13)。每个 $N$ 元素都有某个轴向余数，(C79.11) 允许穿过共轭约化，四个无符号轴向选择恰覆盖对角子群。因此

$$
N/M=\{(a,0,0):a\in E\},\qquad
N'/M=\{(a,a,0):a\in E\}.
\tag{C79.24}
$$

自然映射为

$$
\pi_N(a,b,t)=(b,t),\qquad
\pi_{N'}(a,b,t)=(a+b,t),\qquad
\pi_R(a,b,t)=t.
\tag{C79.25}
$$

前两个靶群的乘法都是 $(v,t)(z,s)=(v+\alpha^tz,t+s)$。在四元集合 $E$ 上，三个非平凡平移是双换位，线性生成元是固定零的三循环。其仿射作用单射，恰有十二个偶置换，故 $E\rtimes C_3\cong A_4$。把 (C79.6) 代入三映射，可逐项得到相同的乘法公式，所以它们是群同态。

给定同一 $C_3$ 值的两个元素 $(b,t),(c,t)$，唯一原像为 $(b+c,b,t)$。这证明 (C79.7) 的满射与唯一性，并由有理代表证明其有理满射；每个因子投影的纤维为四，投到 $C_3$ 的纤维为十六。此外 $(a,b,0)=(a+b,0,0)(b,b,0)$。对任意有理 $r\in R$，在 $N,N'$ 中取这两个因子的有理提升，乘积与 $r$ 只差一个属于两群的 $M$ 元素，故 $NN'=R$。这与前面的共同粗化生成群相符；交与生成的并回答相反的信息问题。

### 联合记录的堆泛性质

映射

$$
\Delta:G\longrightarrow\prod_{h\in D^\times/\mathbb Q^\times}G/N_h,
\qquad q\longmapsto(qN_h)_h
\tag{C79.26}
$$

是群同态，核恰为 $M$。两个记录相等当且仅当 $x^{-1}y\in M$，故像同构于 $G/M$。由 (C79.4)，指标 $1,h_0$ 的两个坐标相等已经等价于该条件。这比较同一输入集合上的带指标记录，没有要求 $q$ 与 $\Phi_h(q)$ 同记录。

不预设堆同余来自群商。取其单位元类 $L$，由 $[a,1,b]=ab$、$[1,a,1]=a^{-1}$ 得到子群。把 $a\sim1$ 分别左乘 $g$、右乘 $g^{-1}$ 得 $gag^{-1}\sim1$，故 $L\triangleleft G$。若 $x\sim y$，在 $[1,x,y]$ 中替换 $x$ 为 $y$ 得 $x^{-1}y\sim1$；反过来在 $[x,1,\cdot]$ 中使用该关系，得到 $y\sim x$。所以类恰为 $xL$；任意正规子群的陪集关系反过来也给出堆同余。

共同细化要求 $L\subset N_h$ 对全部 $h$ 成立，即 $L\subset M$。因而有唯一的自然满射堆映射

$$
G/L\longrightarrow G/M,\qquad qL\longmapsto qM.
\tag{C79.27}
$$

包含关系保证良定义，公式保证堆保持和与 $G$ 的投影交换，投影满射保证唯一性。一般地，若堆映射 $f:G\to Y$ 能确定每个标架坐标，其相等关系就是上述同余；$f(q)\mapsto qM$ 给出从 $f(G)$ 到 $G/M$ 的唯一满射堆映射。反过来 $M$ 关系本身细于每个标架关系。这证明它是最粗共同细化，即包含于全部标架关系之中的最大等价关系，更细记录仍然存在。

即使不要求复合，能确定全部坐标的记录也必须区分四十八个联合值。(C79.7) 达到此界。每个 $G/N_h$ 都经 $B_h$ 同构于十二类的 $G/N$，且 $M\subset N_h$，故指数公式给出 $[N_h:M]=48/12=4$。一个实际标架坐标不够，两个已经足够。

这不是原始 $qK$ 的细化。$i\in K\setminus M$，而

$$
w^2=\frac{-7-4j+4k}{9}\in M\setminus K.
\tag{C79.28}
$$

后者余数为 $1$，但约分后的分母含三。每个坐标圆生成元的分母都与三互素：本原圆方程 $A_0^2+B_0^2=C_0^2$ 中，若三整除 $C_0$，模三会迫使三同时整除 $A_0,B_0$。有限乘积保留分母与三互素的性质，故 $w^2\notin K$。因此 $M,K$ 不可比较；$M$ 也不是旧正规核 $\{\pm1\}$，没有给出 $qK_h$ 关系的分类。

### 字面原生群及其作用

置 $u=u_{+++}$、$v=u_{++-}$。Hamilton 乘法给出

$$
uv=j,\qquad vu=i,\qquad u^3=v^3=-1.
\tag{C79.29}
$$

已知 Hurwitz 群也可直接写成

$$
H=\langle Q_8,u\rangle=Q_8\sqcup Q_8u\sqcup Q_8u^2.
\tag{C79.30}
$$

共轭 $u$ 循环三个轴，且 $u^3=-1$，所以这是二十四阶群，包含八个轴向单位与十六个半单位 $(\pm1\pm i\pm j\pm k)/2$，正是原有原生群。八个正标量卦旋子都属于它。把任一卦旋子的虚部分子写为 $z$，有 $z^2=-3$，故 $u_\sigma^2=u_\sigma-1$、$u_\sigma^3=-1$。因此每个双侧字母的立方为恒等，逆为其平方。

两个有符号变换 $q\mapsto lqr^{-1}$、$q\mapsto l'q(r')^{-1}$ 在全部有理状态上相同，当且仅当两对因子相同或同时变号。事实上，在 $q=1$ 处相等给出 $l^{-1}l'=r^{-1}r'=:c$，在全部 $q$ 处相等再迫使 $c$ 与 $i,j$ 交换，故 $c$ 是范数一的有理标量，即 $\pm1$。这证明 (C79.9) 的载体、阶 $24^2/2=288$ 及乘法 $[l,r][l',r']=[ll',rr']$。

实际的六十四个标签生成整个群。先在 $H\times H$ 中，取右因子相同的两标签相除，得到 $(ll'^{-1},1)$。正标量卦旋子的逆仍是正标量卦旋子。依次用 $(l,l')=(v,u^{-1}),(u,v^{-1}),(u,u^{-1})$，由 (C79.29) 得到纯左因子 $i,j,u^2$。前两者生成 $Q_8$，包括 $-1$；又 $(u^2)^2=-u$，故也得到 $u$，从而得到全部 $H$。固定左因子作同样操作，得到全部纯右因子。因此标签对生成 $H\times H$，其有符号变换生成 $\Gamma$。在 $\Gamma$ 中字母逆是平方，故每个生成变换都有有限正地址词实现。

任意 $L\triangleleft G$ 上，$q\mapsto lqr^{-1}$ 都能下降到 $G/L$：把 $q$ 换成 $qn$，输出只在右侧多出 $rnr^{-1}\in L$。逆变换同样下降；三元运算中消去相邻因子即知其保持堆。特别可用于 $M,N'$。

(C79.30) 的元素中恰有两个标量符号属于 $M$：其他轴向余数不满足 (C79.4)，半单位则不属于 $S$。因此 $H$ 在 $Q$ 中的像为

$$
C=HM/M=\{(a,0,t):a\in E,\ t\in\mathbb Z/3\mathbb Z\}
 \cong H/\{\pm1\}\cong A_4.
\tag{C79.31}
$$

它的中心平凡。中心元 $(a,0,t)$ 与全部 $(c,0,0)$ 交换，迫使对每个 $c$ 都有 $\alpha^tc=c$，故 $t=0$；再与 $(0,0,1)$ 交换，得到 $\alpha a=a$，故 $a=0$。

$\Gamma$ 的作用经过 $C\times C$，$(p,q)$ 作用为 $x\mapsto pxq^{-1}$。该作用在不变十二点子集 $C$ 上已经忠实：恒等作用在 $1$ 处迫使 $p=q$，再由这个公共元素与全部 $C$ 交换，迫使它为 $1$。所以在四十八点上也无额外核。$\Gamma$ 的核恰为四个独立符号对再除共同符号所得的两个类；非单位类是有符号对跖算子 $q\mapsto-q$，可写为 $[-1,1]=[1,-1]$。这个二元算子核与无限状态子群 $M$ 不同。

八个正标量卦旋子在 $C$ 中彼此不同，因为 $H$ 内同 $M$ 类等价于相差符号，而共同标量部 $1/2>0$ 排除了负号。它们恰占两个非零循环层，每层四个。$Q_8u$ 中的四个为

$$
u,\quad -iu=\frac{1-i+j-k}{2},\quad
-ju=\frac{1-i-j+k}{2},\quad
-ku=\frac{1+i-j-k}{2};
\tag{C79.32}
$$

另外四个是这些元素的逆，位于 $Q_8u^2$。每层全部四个轴向坐标都出现。因此六十四个标签对在 $C\times C$ 中互异，忠实性给出六十四个不同变换；前述生成性给出整个阶一百四十四的像。

按时间复合时，后一个字母在左右两侧都左乘累计因子，故 (C79.10) 给出

$$
H_W(qM)=(L_WqR_W^{-1})M.
\tag{C79.33}
$$

忠实性证明了左右因子各自模符号相等的充要条件，包括因子为 $1,1$ 的空词。在有符号 $G$ 上，两符号必须相同；在这里它们独立。因此这不是自由词或完整历史的记录，每个单字母的三次执行已等于空词。

### 全部状态的轨道与单步重数

写左右卦旋子的像为 $(p,0,r),(q,0,s)$，其中 $p,q\in E$、$r,s\in\{1,-1\}$。由 (C79.6)，

$$
(a,b,t)\longmapsto
\bigl(p+\alpha^ra+\alpha^{r+t-s}q,\ \alpha^rb,\ t+r-s\bigr).
\tag{C79.34}
$$

第一坐标最后一项的正号使用 $E$ 的特征二。对一般累计原生因子，$r,s$ 可遍历 $\mathbb Z/3\mathbb Z$，$p,q$ 可任取。

当 $b=0$，任取 $p$ 得全部第一坐标，任取 $r-s$ 得全部末坐标，故这十二点构成一个不变轨道。$b\ne0$ 时，改变 $r$ 循环三个非零第二坐标，再改 $s$ 得每个末坐标，改 $p$ 得每个第一坐标，所以另外三十六点构成另一个轨道。全群生成性保证这两类可达性都由有限地址词实现。

对单个字母，若 $b=0$，两种 $r=s$ 给出末坐标 $t$ 的四个输出。每个有八个标签：两种 $(r,s)$ 各允许四个 $q$，而每个 $q$ 唯一确定 $p$。两种 $r\ne s$ 分别给出另两个末坐标，各有四个输出且每个带四标签。因此共有 $4+8=12$ 个输出。若 $b\ne0$，两种 $r$ 给出不同第二坐标，固定 $r$ 后两种 $s$ 给出不同末坐标；四对坐标各有四个第一坐标输出，每个带四标签，故恰有十六个输出。这两种情况覆盖每个输入类。

从 $1M$ 出发，全部词端点恰为 $C$ 的十二点。其端点相等只要求

$$
L_WR_W^{-1}\{\pm1\}=L_{W'}R_{W'}^{-1}\{\pm1\}
\quad\text{在 }H/\{\pm1\}\text{ 中},
\tag{C79.35}
$$

弱于左右因子对作为变换的相等。这解释了十二点上的忠实作用可以有一百四十四种变换，而六十四个不同单步变换在单位元处仍只有十二个输出。

### 倾斜十二类记录及其最小性

由 (C79.24)，$C$ 与 $N'/M$ 的交平凡，等价于

$$
H\cap N'=\{1,-1\}.
\tag{C79.36}
$$

第二个因子映射在 $C$ 上为 $(a,0,t)\mapsto(a,t)$，同构到整个 $G/N'\cong A_4$。因此未改变字典在这个单商上给出 $A_4\times A_4$ 对 $A_4$ 的完整左右作用。其中心平凡，故作用忠实，也有 (C79.33) 的独立符号判据与六十四个不同字面变换。

这里字典确实没有迁移。若把两个门因子也经 $\Phi_{h_0}$ 迁移，(15) 的交织公式会将 $G/N'$ 上的作用等同于原来 $G/N$ 上的四种塌缩作用；迁移后的因子未必是原八卦。倾斜忠实作用与协变四作用分别使用这两种明确的门选择。

下界也能精确证明。设 $G/L$ 是任一能区分全部不同射影原生因子对的堆商。前述堆论证给出 $L\triangleleft G$。原生词包含 $H$ 中每个纯左算子。若某个非中心 $h\in H$ 属于 $L$，正规性便给出 $hqL=q(q^{-1}hq)L=qL$ 对每个 $q$ 成立，故其纯左词与空词作用相同，却有不同射影因子，矛盾。因此 $H\cap L\subset\{\pm1\}$。$H/(H\cap L)$ 的陪集单射进入 $G/L$ 的类，后者至少有 $24/2=12$ 类。(C79.36) 的忠实作用达到下界。这是完整有理群上堆商的最小性，不是任意置换表示的最小次数。

全部标架任务则由 (C79.27) 强制满射到四十八元商，因而需要至少四十八个状态记录值。两个坐标达到下界，无须保留全部 $12\times12=144$ 对；兼容条件恰是自然 $C_3$ 坐标相等。

### 有序地址与已有三十六类算子记录

六素数编码中，左正号对应可被 $2,3,5$ 整除，右正号对应可被 $7,11,13$ 整除。因此

$$
X=30030=(u,u),\qquad Y=2310=(u,v).
\tag{C79.37}
$$

先执行 $X$ 再执行 $Y$ 得 $(u^2,vu)=(u^2,i)$，反序得 $(u^2,uv)=(u^2,j)$。由 (C79.33) 两变换不同；因 $i,j$ 不互为符号伙伴，(C79.35) 也给出在 $1$ 处的不同端点。(C79.36) 保证倾斜商同样保留这项区别。

已有三十六类算子投影为

$$
\Pi:\Gamma\longrightarrow(H/\{\pm1\})\times(H/Q_8)
 \cong A_4\times C_3,\qquad
[l,r]\longmapsto(l\{\pm1\},rQ_8).
\tag{C79.38}
$$

两词在此都映到 $(u^2\{\pm1\},Q_8)$，恰丢掉右轴向区别。这是算子记录，不是 $G$ 的三十六状态商。六十四个单步标签中，左坐标有八值，右坐标有两值且各含四个卦旋子，故投影有十六个标签像，各有四个标签。$G/M$ 或 $G/N'$ 上的一百四十四作用保留了所缺的右侧 $V_4$ 信息；原算子投影的截面结论仍用其原证明。

在对齐的 $G/N$ 上，$H\cap N=Q_8$，故 $H$ 的像只是 $\langle uN\rangle\cong C_3$。(C79.32) 的四／四分布给出恰四个变换

$$
x\longmapsto c^rx c^{-s},\qquad c=uN,\quad r,s\in\{1,-1\},
\tag{C79.39}
$$

每个带十六标签。在 $E\rtimes C_3$ 中它们为 $(b,t)\mapsto(\alpha^rb,t+r-s)$；累计变换交换，只依赖左右循环指数之和，生成作用的阶为九。在共同粗化 $G/R$ 上只剩 $r-s$ 平移，三十二标签给恒等，另外两种平移各十六标签。两个记录都合并 (C79.37) 的词对。整个 $A_4$ 堆的非交换性不会恢复这些指定原生算子已经丢失的词序。

## 从有符号单位状态到全部有理射线 {#ou-rational-frame-full-projective}

完整射影载体是 $\mathcal P=D^\times/\mathbb Q^\times$，并不限于 $G/\{\pm1\}$。
例如 $1+i$ 的范数二不是有理平方，其射线没有有理范数一代表。
[最大忠实源核与最粗商](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum)
在每条有理射线上给出满射堆商 $f:\mathcal P\to W\cong S_4$，保留全部六十四个字母和一百四十四种原生词变换。
对每个抽象正规子群 $L\triangleleft\mathcal P$，

$$
\begin{aligned}
&\text{原生作用在 }\mathcal P/L\text{ 上忠实}
\quad\Longleftrightarrow\quad L\cap A=1\\
&\quad\Longleftrightarrow\quad L\subseteq L_*:=\{[h]:c(h)=I\text{ 或 }B\}.
\end{aligned}
$$

这里 $A\cong A_4$ 为原生 Hurwitz 单位的射影像，$c(h)$ 是共轭矩阵的模四余数，$B$ 为其中心对合。
[完整任意核证明](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-arbitrary)
不预设有限指数、连续性、余数因子化或有符号拉回。
对任意到非空堆的满射忠实记录 $\pi:\mathcal P\to Y$，以 $o=\pi(1)$ 锚定并记其正规核为 $L$，存在唯一满射堆映射

$$
\beta:Y\longrightarrow W,\qquad \beta\circ\pi=f,\qquad\beta(o)=I.
$$

因此所有忠实堆记录都确定二十四类记录。它们自己的精确源关系仍为 $[x]^{-1}[y]\in L$，
细于 $c(x)^{\mathsf T}c(y)\in\{I,B\}$；两个关系对全部源点对相同，当且仅当 $L=L_*$。
每条 $\beta$ 纤维的基数为 $[L_*:L]$，有限时 $|Y|=24[L_*:L]$。
所以二十四类最小值只在 $L=L_*$ 达到，此时 $\beta$ 为唯一与源映射交换的锚定同构。
更细的忠实商仍可存在，例如 $L=1$ 的无限商；并非每个忠实靶群都为 $S_4$。

构造 $W$ 在有符号 $G$ 上的精确拉回是第三个核 $J$，不同于 $N,N'$；
一般忠实 $L$ 的拉回只须包含于这个 $J$。
这里的 $J$ 不是第三种标架类型，也不同于本页 (7) 的生成并 $J=R$。
[限制与不能延拓的关系](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)
证明固定 $N,N'$ 均不能精确延拓到任何完整载体堆商；精确 $R$ 延拓最少六类，但丢失原生轴向作用。

若须精确保留 $M$ 关系，[最粗精确延拓](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-exact-m)
是共轭在 $F=G/M$ 上的像 $Q_M$，恰有一百九十二个状态。
任意有限或无限精确 $M$ 延拓都唯一自然满射到它；有限目标的类数至少一百九十二，取等当且仅当核为 $K_M$。
自然粗化 $Q_M\to W$ 的纤维为八，在 $G$ 像上的纤维为四。
这项指定拉回的泛性质，与全部忠实商都映到 $W$ 的最大核结论，各自保留其信息要求。

## D.7 应保留哪一种记录？ {#ou-rational-frame-readout-decision}

D.7 的[原生三元下降](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)、[完整十二参考复合](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)与有序区间输运使用以下不同载体。

| 所需信息 | 足够的记录 | 精确边界 |
|---|---|---|
| 一个对齐坐标圆观察的可复合粗化 | $G/N\cong A_4$，十二状态类 | 原生单步四种变换；原生词序已丢失 |
| 全部标架关系的共同粗化 | $G/R\cong C_3$，三状态类 | 只剩循环平移；整个堆阿贝尔 |
| 同一有符号 $G$ 输入的全部原标架观察 | $(qN,qN')$，四十八个兼容对，等价于 $qM$ | 最粗共同细化；保留全部一百四十四种射影原生词变换 |
| 在有符号 $G$ 上只保留完整射影原生词变换 | 不改变字典的 $G/N'$，十二状态类 | 同样的一百四十四种变换；$G$ 的堆商对此任务的最小类数 |
| 在全部 $\mathcal P$ 上保留原生词变换，要求满射堆记录 | $W\cong S_4$，二十四状态类 | 最大源核 $L_*$；每个有限或无限忠实堆记录都唯一映到 $W$，二十四类取等核唯一；$W$ 的精确有符号拉回为 $J$ |
| 在全部 $\mathcal P$ 上只要求满射原生等变集合记录，且目标作用忠实 | [九状态目标 $Y_9$](appendix-a-rational-equivariant-set-records.md#ou-set-record-statement)，一个不动点与两个四点因子轨道 | 精确最小值九；全部最小映射见 (15)–(20)，不同最小关系无忠实共同粗化；与 $W$ 无源交换因子，两个方向均不成立 |
| 在每条 $\mathcal P$ 射线上精确保留任意两原生词的输出相等性，要求满射等变记录 | [三百三十六状态记录](appendix-a-rational-native-word-equality.md#ou-rational-native-word-equality-result)，六轨道大小为 $144,72,48,48,12,12$ | 精确最小值；全部有限映射、关系及全局重命名有完整分类；无最大有限关系；到九状态映射的因子有精确参数判据，每个最小关系都与固定 $W$ 关系不可比较 |
| 将有符号 $M$ 关系精确延拓到 $\mathcal P$ | $Q_M$，一百九十二状态类 | 所有有限或无限精确 $M$ 延拓的最粗者 |
| 将固定 $N$ 或 $N'$ 关系精确延拓到 $\mathcal P$ | 不存在 | 有理共轭交换这两个不同核 |
| 将有符号 $R$ 关系精确延拓到 $\mathcal P$ | $S_3$，六状态类 | 最少六类；作用不忠实，丢失原生轴向 $V_4$ |
| 左空间因子与右循环因子 | 已有 $A_4\times C_3$，三十六算子类 | 丢失右 $V_4$，包括 (C79.37)；不是状态载体 |
| 任意有理射影端点及有序射影复合 | $D^\times/\mathbb Q^\times$ 上的完整十二参考记录 | 限制到 $G$ 时只识别中心符号伙伴 |
| 有符号端点与有符号区间输运 | 带原文符号消歧的完整记录 | 保留上述有限记录丢失的对跖区别 |

保留标架时，用 (12) 迁移十二类标签，并用 (15) 同时迁移门和参考。只有任务要求同一 $G$ 上的共同堆粗化，才必须合并 (20) 的四类纤维。在三类商中 $[x,y,z]=x-y+z=[z,y,x]$，所以任意堆输入的非交换性也丢失。这不是物理标架抹除原则，(23) 也排除了三类标签逐点不变的定向。

D.7 现有完整射影或符号消歧记录，已经足够承担其原定的有序输运任务。在有符号有理范数一载体 $G$ 上，这里给出精确保留全标架信息的规范有限记录，以及仅要求固定字典的射影原生词作用时更便宜的充分商。$G$ 上的使用者应依这两种要求选择记录；没有增加已知原生群之外的变换。类数本身不提供新的制备、标定、噪声、吞吐率或硬件结论。

对完整 $\mathcal P$，是否要求保持堆复合决定应使用表中的哪一项。
九状态的较小类数不表示它是二十四类记录的粗化；其[完整源关系与因子证明](appendix-a-rational-equivariant-set-records.md#ou-set-record-factors)给出极大与最大之别，以及两个实际关系的不可比较性。
逐输入相等性又是一项不同要求：它等价于每个单独源轨道上的单射性，九、二十四状态映射都不满足；[精确比较](appendix-a-rational-native-word-equality.md#ou-native-word-equality-old-factors)区分可作因子的九状态族与两个固定例子，并证明每个最小关系和固定 $W$ 关系不可比较。

完整十二参考记录有十二个数值设置，其一般状态载体不是十二元集合。由 D.7，该记录在 $D^\times/\mathbb Q^\times$ 上单射。在 $G$ 中，有理标量倍仍范数一只可能相差 $\pm1$，故其限制为 $G/\{\pm1\}$，满射到 $G/M$，并由 (C79.15) 严格保留更多任意状态信息。一般有理射线未必有有理范数一代表。十二条射影 Hurwitz 端点则对应 (C79.31) 的子群 $C$；对齐商只把它们送到三类，倾斜商虽在它们上双射，仍合并许多其他有理射影状态。

## 比较读数、连续性与有序缝合的边界 {#ou-rational-frame-readout-limits}

有符号 AXIOM-Ω 读数为

$$
\kappa_\Omega(q,r)=\frac{1+\operatorname{Re}(\bar q r)}2.
\tag{C79.40}
$$

由 (10)，它在同时有理换架下保持。它不下降到 $G/M$：$1M=(-1)M$，但 $\kappa_\Omega(1,1)=1$、$\kappa_\Omega(1,-1)=0$。通常的射影平方重叠 $\kappa_{\mathrm{pr}}(q,r)=\operatorname{Re}(\bar q r)^2$ 也不下降，因为 (C79.15) 的 $mM=1M$，而 $\kappa_{\mathrm{pr}}(1,m)=9/25\ne1$，有符号读数为 $1/5$。$M\subset N'$，所以同样的见证适用于倾斜商。任给标架 $h$，纯单位 $e=\Phi_h(i)\in N_h$ 还给出 $1N_h=eN_h$，但对 $1$ 的有符号读数为 $1$ 与 $1/2$；在 $G/R$ 上用 $1R=iR$ 得同样失败。这些有限算术记录没有提供原来的忠实保真度或 Gram 重构；另选核须另加数学要求。

这里的商群都满足法则 I 的消去和三元结合律。联合堆和倾斜堆非交换：在 $C$ 中，$uM$ 的共轭将 $iM$ 送到 $jM\ne iM$，所以 $[uM,1M,iM]\ne[iM,1M,uM]$；(C79.36) 将此区别保留到倾斜商。这给出法则 III 的次序敏感条款，没有证明原读数的法则 II，或法则 III 另有的自由度与特征秩极小性。三项母法则的完整要求仍依其原陈述。

较小的 $M$ 纤维也实稠密，证明如下。对任意实数 $x$，取足够大的奇数 $n$ 和最接近 $nx/2$ 的整数 $m_0$，则 $2m_0/n\in2A$ 且 $|2m_0/n-x|\le1/n$，所以 $2A$ 在实轴稠密。(C79.16) 的连续实 Cayley 参数覆盖每个实坐标圆除 $-1$ 外的全部点，而 $-1$ 本来就在 $M$。故 $M$ 的实闭包包含三个实坐标圆。

这些圆生成实单位球 $S^3$。具体将实单位四元数写成 $a+bj$，其中 $a,b\in\mathbb C_i=\mathbb R+\mathbb Ri$、$|a|^2+|b|^2=1$。取 $\beta\in[0,\pi/2]$ 使 $\cos\beta=|a|$、$\sin\beta=|b|$，并为非零的 $a,b$ 选择相位 $\theta+\psi,\theta-\psi$。由 $je^{i\psi}=e^{-i\psi}j$ 得

$$
a+bj=e^{i\theta}(\cos\beta+j\sin\beta)e^{i\psi}.
\tag{C79.41}
$$

若某个分量为零，它的相位任取，分解仍成立。三个圆因子分别用 $M$ 中的序列逼近；有限乘法连续且 $M$ 是子群，故 $M$ 在 $S^3$ 稠密，左乘又给出每个 $qM$ 的稠密性。这个实闭包结论只用于连续性，没有参与抽象子群等式。$M\subset N_h\subset R$ 还说明每个 $qN_h,qR$ 都稠密，包括倾斜纤维。

若 $G$ 带实弦拓扑，到度量空间的连续映射在每个 $qM$ 上恒定，固定一条纤维，从其中取趋向任意另一有理状态的序列。连续性与度量极限唯一性迫使该状态有同一像，故映射恒定。稠密纤维的积同样说明，经过 $(G/M)^2$ 的连续两点读数必为常值。不同类之间没有统一的正弦距间隔，包含 $M$ 纤维的其他上述有限记录也有相同限制。这是精确算术标签的拓扑边界，不是实测误差预算。

若真实端点和候选都满足固定坐标的同一分母上界，[有限高度分离与条件解码](appendix-a-rational-height-separation.md#ou-rational-height-result)给出两种记录的正间距及其锐渐近；相应的十二参考闭误差阈值见该页的[充要条件](appendix-a-rational-height-separation.md#ou-rational-height-decoding)。

有符号输运仍需要 D.7 的符号信息，例如对一对状态有认证的有符号比较严格高于 $1/2$，或区间上从单位元固定的完整连续旋转提升。仅有平方比较不能分辨对跖点。

D.7 的有序缝合需要每个区间的完整有序读数 $A_{s,t}$、零长度单位读数、双不变弦距，以及在每个细分上的一致缺陷界

$$
d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\beta,\qquad \beta>1.
\tag{C79.42}
$$

极限取在完备的实单位旋子球或指定的提升对中。总时长 $h$、网格 $\delta$ 的加细误差至多 $2^\beta\zeta(\beta)Lh\delta^{\beta-1}$，由 $\beta>1$ 趋于零。完整射影区间数据要恢复有符号输运，仍需指定的连续提升或其他符号控制。有限堆记录没有证明该缺陷界、有理群的完备性或这些符号假设，也没有使不连续算术标签穿过缝合极限；所得实状态未必有理。

本页的代数不使用 RH 陈述或零点取样。已证经典 RH、Dirichlet GRH 及其各自公理范围仍只承担所引算术步骤。完整实载体上的双侧与球冠序对称性有不同载体和额外度量选择，不是这里的依赖。事件、场、耦合、钟标定与采集协议仍须各自的输入；这项分类不改变模型内四项见证与第一性原理零项推导的边界。

## 所用文献与假设 {#ou-rational-frame-sources}

正规包、$A_4$ 商与 $R/N\simeq V_4$ 来自[有理弧体状态与等钟输运](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-statement)，特别是[两个全局包含关系](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)及[纯单位比较](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal)。$R=G\cap\mathbb Z_{(2)}^4$ 和三阶商来自[三类标签](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)及[有限象限路径的连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)。这些都是全部有符号有理单位、全部有理纯单位步和有限词上的书面结论。

所引全局分类使用 Yoav Segev 与 Gary M. Seitz，*Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*，*Pacific Journal of Mathematics* **202**(1)（2002），125–225 页，[DOI 10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)，[出版社原文第 125–126 页](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)。第 125 页的 Margulis–Platonov 陈述处理数域上单连通单群的非中心抽象正规子群，局部乘积仅取非阿基米德各向异性位，正规子群无需有限指数；第 126 页定理 2 证明 $\mathrm{SL}_{1,D}$ 情形。在有理 Hamilton 情形，$D$ 为维数四、次数二的中心除代数，范数一群为 $\mathrm{SL}_2$ 的单连通内形式，相关有限位集合为 $\{2\}$，不含实位。[正规包证明中的适用条件](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-mp)给出局部与非中心性核对。本页通过 (4) 使用这些分类，不另作该外部定理的应用或重证。最大原生忠实核的[独立有符号应用](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-signed-local)在其完整证明中区分中心拉回，并对非中心拉回核逐项核对条件。

原生作用沿用[《量子几何》§38.18 的字面八卦与双侧旋子](https://github.com/the-omega-institute/trureturing-books/blob/c1db5da55f992ce13107d8e534005702352a4c0e/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)及[六素数编码与原生群](https://github.com/the-omega-institute/trureturing-books/blob/c1db5da55f992ce13107d8e534005702352a4c0e/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)。二十四、二百八十八、一百四十四阶群是这些原文中的已有结构；(C79.29)、(C79.32)、(C79.37) 保留其符号和乘法次序。三十六类投影及其截面见[原生门商的相干提升](https://github.com/the-omega-institute/trureturing-books/blob/c1db5da55f992ce13107d8e534005702352a4c0e/books/omega-unification/zh/appendix-a-native-quotient-sections.md#ou-native-gate-quotient-sections)。该页的模整数单输入读数有不同载体，不与 (C79.34) 的端点界冲突。

John Voight 的 *Quaternion algebras*，[作者版本 1.0.5](https://jvoight.github.io/quat-book-v1.0.5.pdf) §§11.1–11.2，尤其引理 11.1.2、11.2.1 及正合列 (11.2.3)，给出普通有理 Hamilton Hurwitz 整环、二十四个单位及其中心符号商 $A_4$；(11.2.7) 后说明循环共轭。这与 (C79.30) 的群相符。本页另行给出了实际商作用所需的有理覆盖、生成性和忠实性，没有引入新的局部域或表示分类。

三项母法则及行合同判据见[《OMEGA MATH》第一章](https://github.com/the-omega-institute/trureturing-books/blob/c1db5da55f992ce13107d8e534005702352a4c0e/books/omega-math/zh/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)。堆下降不提供原读数的法则 II 或法则 III 的额外极小性。D.7 的完整读出与缝合仍按上文精确链接处的载体、连续性、度量和符号前提使用。新增的交、商与作用是书面代数证明，没有新内核验证。
