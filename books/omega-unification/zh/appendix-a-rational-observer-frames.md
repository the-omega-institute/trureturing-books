# 有理观测标架与共同堆商 {#ou-rational-observer-frames}

`ARGUED` 本页保留 C78 的完整标架链，并加入已接受的 C79 联合记录。C78 给出固定标架的十二类坐标圆商、全部非零有理标架下的协变迁移，以及要求一个堆同余粗化所有标架关系时的三类共同商。C79 研究相反的精细方向：在同一有符号有理状态上保留全部标架观察，精确得到四十八类；对未改变的原生字典，倾斜十二类商已经足够且达到堆商下界。

原始三坐标圆群 $K$ 并不正规：$r=(1+2i+2j)/3$ 将 $i$ 共轭为 $(i+8j+4k)/9$，所以原始 $qK$ 关系不能直接作堆商。其正规包是 $G/N\simeq A_4$，全部标架核的生成群仍是 $G/R\simeq C_3$。本页承接[三坐标圆的正规包](appendix-a-rational-arc-clock-classification.md#ou-rational-coordinate-circle-normal-closure)与[全部有理纯单位生成的连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)，并把两种相反的信息方向放在同一完整证明链中；书面证明不新增 Lean 验证或物理采集结论。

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

## C79：联合标架记录的精确四十八类商 {#ou-rational-frame-c79-joint-record}

`ARGUED` 现在保留每个有理内标架版本的十二类观察。问题变为：同一个有符号有理范数一状态，全部标架读数合起来还剩多少堆信息？答案是四十八类，而且两个实际标架已经足够。这个四十八类记录保留原生双侧算子的全部射影区别；如果任务只要求未改变字典的原生射影词作用，倾斜的单个十二类商已经足够，并且在同一有理状态群的堆商中达到最小类数。

令 $A=\mathbb Z_{(2)}$，$S=A+Ai+Aj+Ak$，令 $\rho:S\to S/4S$ 为奇分母约化，并写

$$
R=G\cap S,qquad
N=\{q\in R:\rho(q)\in\rho(Q_8)\},qquad
N_h=\Phi_h(N),qquad
M=\bigcap_{h\in D^\times}N_h,
\qquad h_0=1+i+j,quad N'=N_{h_0}.
\tag{C79.1}
$$

这里 $N$ 是 C78 所用坐标圆群 $K$ 的正规包，$G/N\simeq A_4$；$R$ 是全部有理纯单位有限词生成的群，$G/R\simeq C_3$。标架参数遍历 $D^\times/\mathbb Q^\times$，不限制为范数一的提升。

### 定理：交、商与记录界

在完整标架域上，

$$
M=M_0:=\{q\in G\cap S:\rho(q)=1\text{ 或 }-1\}=N\cap N'.
\tag{C79.2}
$$

$M$ 是无限、非中心的真子群；例如 $(-3+4i)/5\in M$，而 $i\in N\setminus M$。令 $E\cong C_2^2$，其非零元记为 $e_i,e_j,e_k$，并令 $\alpha$ 按 $i\to j\to k\to i$ 循环。则

$$
G/M\cong(E\oplus E)\rtimes_\alpha C_3,qquad
(a,b,t)(c,d,s)=(a+\alpha^tc,b+\alpha^td,t+s).
\tag{C79.3}
$$

全部 $48$ 个三元组都有有理代表，并且

$$
G/M\cong (G/N)\mathop{\times}_{G/R}(G/N')
       \cong A_4\mathop{\times}_{C_3}A_4.
\tag{C79.4}
$$

联合记录 $q\mapsto(qN_h)_h$ 的核正是 $M$；$qN$ 与 $qN'$ 相等已经等价于全部标架坐标相等。每个实际标架坐标的纤维有四个联合类，投到 $G/R$ 的纤维有十六个。因而保留所有标架观察至少需要 $48$ 个记录值，两个坐标 $(qN,qN')$ 达到此界。

对原生字典

$$
 u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},qquad
 H_{\sigma,\tau}(q)=u_\sigma q u_\tau^{-1},qquad
 \sigma,\tau\in\{\pm1\}^3,
\tag{C79.5}
$$

$64$ 个字面标签在 $G/M$ 上诱导彼此不同的变换。$24$ 个有符号 Hurwitz 单位组成的已知群给出

$$
\Gamma=(H\times H)/\{(1,1),(-1,-1)\},
$$

其作用核恰为 $\{[1,1],[-1,1]\}$。$\Gamma$ 的阶为 $288$，忠实像为 $A_4\times A_4$，阶 $144$。若词按时间从 $1$ 到 $m$ 执行，令

$$
L_W=u_{\sigma_m}\cdots u_{\sigma_1},qquad
R_W=u_{\tau_m}\cdots u_{\tau_1}.
$$

两词在 $G/M$ 上作用相等，当且仅当左因子分别相差中心符号、右因子也独立地分别相差中心符号。作用有 $12$ 点与 $36$ 点两个轨道；一个固定输入经 $64$ 个单步标签产生的输出数分别为 $12$ 与 $16$。所以单输入不能解码全部 $64$ 个地址。

对于不改变的字典，倾斜商 $G/N'\simeq A_4$ 上已经有同样忠实的 $A_4\times A_4$ 射影作用和同样的词相等判据。任何堆商若要保留全部不同的射影原生词作用，至少有 $12$ 类；$G/N'$ 达到下界。这个下界只针对完整有理状态群上的堆商与该字典的射影词作用，不是任意仪器、物理采集或任意状态机的资源下界。

### 有理标架的整性与两帧交

共轭保持范数、实部、纯虚子空间的点积和堆运算。若有理纯单位写成 primitive 整数坐标 $(B,C,D)/m$，则 $B^2+C^2+D^2=m^2$；若 $m$ 偶，模四会迫使三个分子全偶，违背 primitive。因此每个有理纯单位的分母为奇数。应用于 $\Phi_h(i),\Phi_h(j),\Phi_h(k)$ 及逆变换，得到

$$
\Phi_h(S)=S,qquad \Phi_h(4S)=4S,qquad \Phi_h(R)=R.
\tag{C79.6}
$$

这允许范数不是平方的 $h$，特别是 $\nu(h_0)=3$；没有使用实旋转逼近、扩域或范数平方根。两个共轭作用相同，当且仅当共轭元相差非零有理标量；有理范数一代表存在，当且仅当 $\nu(h)$ 是有理平方。

令 $M_0$ 如 (C79.2)。约化乘法性和 (C79.6) 给出 $\Phi_h(M_0)=M_0\subset N_h$，故 $M_0\subset M$。另一方面

$$
\Phi_{h_0}(i)=\frac{i+2j-2k}{3},quad
\Phi_{h_0}(j)=\frac{2i+j+2k}{3},quad
\Phi_{h_0}(k)=\frac{2i-2j-k}{3}.
\tag{C79.7}
$$

其模四虚部矩阵为

$$
C=\begin{pmatrix}3&2&2\\2&3&2\\2&2&1\end{pmatrix}.
\tag{C79.8}
$$

每列有一个奇坐标和两个坐标 $2$，即使变号也不是 $Q_8$ 的轴向余数。若 $q\in N\cap N'$ 的余数是轴向元，则用 $\Phi_{h_0^{-1}}$ 约化后必落在同一轴向集合，和 (C79.8) 矛盾；所以余数只能是 $1$ 或 $-1$。于是 $M_0\subset M\subset N\cap N'\subset M_0$，得到 (C79.2)。圆参数

$$
C_e(t)=\frac{1-t^2+2te}{1+t^2},qquad t\in2A,
\tag{C79.9}
$$

给出无限多个余数为 $1$ 的非中心元素；$i$ 给出严格包含。

### 四十八类的有理覆盖与两个因子

每个有理范数一元恰落在 $R,Ru,Ru^2$ 之一，其中 $u=(1+i+j+k)/2$、$u^3=-1$，且 $u$ 循环置换三个轴。证明这一点时，清除范数方程的最小公分母：若二进处分母非整，primitive 性迫使四个分子全奇；分别乘 $u$ 与 $u^{-1}$ 后，四个分子在模四下同余，恰有一列全被四整除。因此得到三陪集覆盖，而且三陪集彼此不同。

在 $S/4S$ 中令

$$
\mathcal B=\{1,1+2(j+k),1+2(k+i),1+2(i+j)\}.
\tag{C79.10}
$$

模四的范数方程说明

$$
\rho(R)=\rho(Q_8)\mathcal B,qquad
R/M\cong(Q_8/\{\pm1\})\times\mathcal B\cong E\oplus E.
\tag{C79.11}
$$

包含关系来自“恰有一个奇坐标”；反向满射由 $Q_8$ 和
$w=(-1+2j-2k)/3$ 及其 $u$ 共轭的有理提升给出。共轭 $u$ 在两个 $E$ 因子上都作用为 $\alpha$，而 $u^3\in M$，于是 (C79.3) 成立。可取代表

$$
\{ab u^t:a\in\{1,i,j,k\}, b\in\{1,w,uwu^{-1},u^2wu^{-2}\}, t=0,1,2\}.
\tag{C79.12}
$$

在 $E\oplus E\rtimes C_3$ 坐标中，两个自然商映射为

$$
\pi_N(a,b,t)=(b,t),\qquad
\pi_{N'}(a,b,t)=(a+b,t),\qquad
\pi_R(a,b,t)=t.
\tag{C79.13}
$$

$N/M$ 是第一因子，$N'/M$ 是对角因子；这由 (C79.7) 的三个共轭轴向余数直接检验。两个 $A_4=E\rtimes C_3$ 因子中共有 $C_3$ 坐标的元素恰有唯一原像 $(b+c,b,t)$，所以 (C79.4) 是满射且每个因子纤维为四，$C_3$ 纤维为十六。这里是有理代表的逐项覆盖，不是完备化后的密度声称。

### 联合记录的堆泛性质与旧共同粗化

$$
\Delta:G\to\prod_{h\in D^\times/\mathbb Q^\times}G/N_h,
\quad q\mapsto(qN_h)_h
$$
是群同态，核为 $M$。对堆同余取单位元类 $L$，由 $[a,1,b]=ab$ 与 $[1,a,1]=a^{-1}$ 可知 $L$ 是正规子群，且等价类为 $qL$。若一个堆同余细于每个标架关系，则 $L\subseteq N_h$ 对所有 $h$ 成立，故 $L\subseteq M$，并有唯一满射堆映射 $G/L\to G/M$。因此 $G/M$ 是全部标架关系的最粗共同细化；其 $48$ 类是完整联合记录的信息下界。

相反，若要求一个堆同余粗化所有标架关系，则单位元类必须包含每个 $N_h$。已有 C78 的两边包含关系给出

$$
\left\langle\bigcup_hN_h\right\rangle=R,
$$

所以共同粗化仍唯一经过 $G/R\simeq C_3$，每个十二类商到它合并四类。两种方向不能混淆：$M$ 是交，保留全部坐标；$R$ 是生成的并，主动丢弃全部标架差异。

### D.7 的精确记录选择

| 需求 | 足够的记录 | 精确边界 |
| --- | --- | --- |
| 一个固定坐标圆商上的可复合读数 | $G/N\simeq A_4$，十二类 | 原生单步仅四种作用，部分词序丢失 |
| 同一状态群上粗化所有标架关系 | $G/R\simeq C_3$，三类 | 堆变为阿贝尔，只剩循环平移 |
| 保留同一输入的全部标架观察 | $(qN,qN')\simeq qM$，四十八类 | 保留全部 $144$ 个射影原生词作用；两个坐标足够 |
| 只保留未改变字典的射影原生词作用 | $G/N'$，十二类 | 与 $G/M$ 同样忠实，且十二类最小 |
| 左 $A_4$ 与右循环因子的算子账本 | 现有 $A_4\times C_3$，三十六个算子类 | 丢失右侧 $V_4$，包括 $30030$ 与 $2310$ 的次序区别 |

在六素数地址中令 $X=30030=(u,u)$、$Y=2310=(u,v)$。先执行 $X$ 再执行 $Y$ 的因子为 $(u^2,vu)=(u^2,i)$，反序则为 $(u^2,uv)=(u^2,j)$；两者在 $G/M$ 与 $G/N'$ 上都不同。现有三十六类算子投影把两者都送到 $(u^2\{\pm1\},Q_8)$，正好丢掉右轴向区别。

有符号读数 $\kappa_\Omega(q,r)=(1+\operatorname{Re}(\bar qr))/2$ 在同时变换下保持，但不下降到 $G/M$ 或 $G/N'$：$1M=(-1)M$ 而两者读数为 $1$ 与 $0$；$m=(-3+4i)/5$ 也显示平方重叠不能恢复被合并的状态。每个联合纤维在实弦拓扑下稠密，所以连续且在纤维上恒定的读数必为常值；这不是实验噪声界。

D.7 的有序缝合仍需要完整的有序区间读数、零长度单位元、双不变弦距以及

$$
d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\beta,\qquad \beta>1,
$$

并在完备的实单位旋子球或指定提升对中取极限。算术四十八类记录没有提供这些测量、连续性或符号提升假设。这里没有新增 RH、零点取样、物理采集或硬件结论。

## 所用文献与假设 {#ou-rational-frame-sources}

正规包、$A_4$ 商与 $R/N\simeq V_4$ 来自[有理弧体状态与等钟输运](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-statement)，特别是[两个全局包含关系](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)及[纯单位比较](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal)。$R=G\cap\mathbb Z_{(2)}^4$ 和三阶商来自[三类标签](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)及[有限象限路径的连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)。这些都是全部有符号有理单位、全部有理纯单位步和有限词上的书面结论。

所引全局分类使用 Yoav Segev 与 Gary M. Seitz，*Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*，*Pacific Journal of Mathematics* **202**(1)（2002），125–225 页，[DOI 10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)，[出版社原文第 125–126 页](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)。第 125 页的 Margulis–Platonov 陈述处理数域上单连通单群的非中心抽象正规子群，局部乘积仅取非阿基米德各向异性位，正规子群无需有限指数；第 126 页定理 2 证明 $\mathrm{SL}_{1,D}$ 情形。在有理 Hamilton 情形，$D$ 为维数四、次数二的中心除代数，范数一群为 $\mathrm{SL}_2$ 的单连通内形式，相关有限位集合为 $\{2\}$，不含实位。[正规包证明中的适用条件](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-mp)给出局部与非中心性核对。本页通过 (4) 使用这些分类，不另作该外部定理的应用或重证。
