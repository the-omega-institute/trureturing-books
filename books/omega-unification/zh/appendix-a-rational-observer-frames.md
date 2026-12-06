# 有理观测标架与共同堆商 {#ou-rational-observer-frames}

`ARGUED` 三坐标圆在一个固定标架中给出十二类可复合观测。用任意非零有理四元数改变标架后，这十二类是否仍是原来的分割？答案是：每个标架都有一个同构于 $A_4$ 的商，标架之间有相容的迁移，但原来的固定分割未必保持。若进一步要求在同一状态群上用一个堆同余同时粗化所有标架的分割，最细的选择恰为已有的三类纯单位商。这一共同分割仍允许标签互换；逐点不变是另一项要求。

本页承接[三坐标圆的正规包](appendix-a-rational-arc-clock-classification.md#ou-rational-coordinate-circle-normal-closure)与[全部有理纯单位生成的连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)，证明标架比较及其对 [D.7 读数选择](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)的后果。两项已有子群分类的证明仍在所引位置。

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

## D.7 应保留哪一种记录？ {#ou-rational-frame-readout-decision}

保留有理标架时，可以保留 $G/N_h$ 中的十二类标签，用 (12) 迁移，并按 (15) 同时迁移门和参考。只有读数明确要求在同一 $G$ 上用一个堆同余粗化全部标架关系时，才必须经过 $G/R\simeq C_3$，合并 (20) 中每条四类纤维。三类写成加法时有 $[x,y,z]=x-y+z=[z,y,x]$，所以整个商堆变为阿贝尔堆。保持原始比较数据没有强制这个记录选择，也没有给出物理上的标架抹除原则。

具体到原生字典，[已有门作用计算](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-native-action)给出 $F_{a,b}(x)=c^axc^{-b}$，$c=uN$、$a,b\in\{1,-1\}$，每对各有十六个标签。投影到 $G/R$，选 $uR$ 为正生成元，便成为模三平移 $a-b$。两对 $a=b$ 都成为恒等，另外两对给出两个非零平移。因此 64 个标签中，32 个恒等，其余每种平移十六个。在另一标架中须使用一起迁移的字典和生成元。

原生四种变换在十二类上的两个轨道中本来就彼此交换并丢失词序。共同粗化新增的损失是四类纤维及任意堆输入的非交换性，而不是再次发现原生词序的旧损失。(23) 也说明三类标签不能获得逐点独立于标架的数值定向。

## 比较读数、连续性与有序缝合的边界 {#ou-rational-frame-readout-limits}

(1) 的有符号读数在 $G$ 上保持，却不下降到这些有限记录。任给 $h$，取纯单位 $e=\Phi_h(i)$，则 $1N_h=eN_h$，但 $\kappa_\Omega(1,1)=1$、$\kappa_\Omega(1,e)=1/2$。在 $G/R$ 上已有 $1R=iR$，同样失败。因此两个算术商都不提供原有有符号保真或 Gram 重构；另选核须另给数据与验证。

[坐标圆的实稠密性证明](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-readouts)给出每个 $qN$ 在实弦拓扑下稠密，$qR\supset qN$ 也稠密。$\Phi_h$ 延伸为实线性保范数双射，将稠密的 $qN$ 送到 $\Phi_h(q)N_h$，故各 $qN_h$ 也稠密。若到度量空间的连续映射在这些纤维上恒定，从一个固定稠密纤维取趋向任意点的序列，由连续性与极限唯一性即得全局恒定。稠密纤维的积给出连续两点读数的相同限制，异类实弦距没有一致正下界。这是算术记录的连续性边界，不是实验噪声估计。

有序输运仍保留 [D.7 的完整十二参考记录](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)。它在 $D^\times/\mathbb Q^\times$ 上单射，可解码、按射影次序相乘、再编码。在有理范数一状态上，它只识别中心符号对；一般有理射线未必有有理范数一代表。带符号输运还需要额外符号信息，例如一对状态的有认证比较严格高于 $1/2$，或区间上从单位元固定的完整连续旋转提升。十二元算术商、十二参考记录和十二条射影 Hurwitz 射线是不同对象。

D.7 的有序缝合论证要求对每个区间给出完整有序读数 $A_{s,t}$，零长度读数为单位元，使用双不变弦距，并在所有子区间上满足一致缺陷界 $d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\alpha$、$\alpha>1$。对总时长 $h$、网格 $\delta$，加细误差至多为 $2^\alpha\zeta(\alpha)Lh\delta^{\alpha-1}$，因 $\alpha>1$ 而趋于零。极限取在完备实单位旋子球或指定的提升对上，不在不完备有理群中。本页的算术标签不提供这些测量假设，也不穿过该缝合极限；所得实极限未必有理。

本页为依赖 (4) 的书面代数推导，不新增内核验证或物理实现。论证不使用 RH 陈述或零点取样；书中已证 RH、Dirichlet GRH 及各自公理范围仍只承担所引的算术步骤。完整实载体上的双侧与球冠序对称性采用不同载体及额外度量选择，均不是这里的依赖。事件、场、耦合、钟标定与采集协议仍须各自的输入；这项读数分类不改变模型内四项见证与第一性原理零项推导的边界。

## 所用文献与假设 {#ou-rational-frame-sources}

正规包、$A_4$ 商与 $R/N\simeq V_4$ 来自[有理弧体状态与等钟输运](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-statement)，特别是[两个全局包含关系](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)及[纯单位比较](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal)。$R=G\cap\mathbb Z_{(2)}^4$ 和三阶商来自[三类标签](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)及[有限象限路径的连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)。这些都是全部有符号有理单位、全部有理纯单位步和有限词上的书面结论。

所引全局分类使用 Yoav Segev 与 Gary M. Seitz，*Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*，*Pacific Journal of Mathematics* **202**(1)（2002），125–225 页，[DOI 10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)，[出版社原文第 125–126 页](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)。第 125 页的 Margulis–Platonov 陈述处理数域上单连通单群的非中心抽象正规子群，局部乘积仅取非阿基米德各向异性位，正规子群无需有限指数；第 126 页定理 2 证明 $\mathrm{SL}_{1,D}$ 情形。在有理 Hamilton 情形，$D$ 为维数四、次数二的中心除代数，范数一群为 $\mathrm{SL}_2$ 的单连通内形式，相关有限位集合为 $\{2\}$，不含实位。[正规包证明中的适用条件](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-mp)给出局部与非中心性核对。本页通过 (4) 使用这些分类，不另作该外部定理的应用或重证。
