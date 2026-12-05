# J.5.2 去相干很弱时的全景：九十六个四面体与一个慢扩散 {#sec-klein64-slow-diffusion}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 的结论各管一类态：根标架、顶点族、通道、根的锥；面与棱上的态长时间怎样只有浮点检验，一般的态是否趋于根标架那里没有证明。$\eta$ 很小时，这些可以拼成一张图：态几乎是纯的，它的最大本征向量在球面上慢慢走，约 $\eta^{-2}$ 拍走一个单位；十二面镜子把纯态的球面切成九十六个四面体，每一层（角、棱、面）各自不变，最大本征向量不换四面体。本页回答六个问题：根标架为什么稳定、顶点为什么不稳定；面与棱上的态长时间停在哪里；面与棱把旁边的态推开得多快；四面体内部的态往哪里走；它最后是否到根线，要多久到。对 $\eta\to0$ 的极限扩散，答案是：平均的漂移把态从根线和顶点线都推开，根线的稳定完全来自噪声；棱上有一个可以精确求解的模型，平稳密度正比于 $\lvert\sin3\phi\rvert^{-4/5}$，法向增长率是 $\tfrac2{81}\eta^2$；面上的扩散可逆，平稳密度有显式的式子，法向增长率是 $\tfrac14\mathbb E\,\mathsf H\,\eta^2\approx0.0077\,\eta^2$，为正；四面体内部有一个不受噪声影响的坐标（四个平方的交比），沿每条轨道严格下降，所以内部没有不变的概率分布；墙、“根—顶点”弧与棱旁各有一个漂移为正的对数，所以镜面之外的态几乎必然趋于离它最近的根线，到根线的距离的对数以每拍 $\tfrac1{12}\eta^2$ 的速率下降；模型在有限时间上收敛到极限扩散，所以 $\eta$ 很小时，从开四面体里一个紧集中的纯态出发，在约 $\eta^{-2}$ 拍的某个常数倍的那一拍，模型的最大本征向量以接近一的概率在根线旁；回到模型本身，$\eta$ 不超过某个没有估计的 $\eta_*$ 时，镜面之外的每个纯态几乎必然趋于离它最近的根标架，收敛的证明照抄极限扩散的那一个，新的是两条：杂质关于每面镜子的奇部跟着最大本征向量走，以及对离镜面多近一致的一拍展开；到根线的距离的对数的速率恰是 J.5 根标架旁的横向指数 $-\gamma_c$，因为根线与另一个根向量之间的非对角元一拍乘以那里的较大乘子（在态自己的对角部分取值），差一个可和的相对误差；$\eta$ 不超过另一个没有估计的 $\eta_{**}$ 时，勒贝格几乎所有的混合初态也几乎必然趋于某个根标架：先变纯，再让杂质跟上，永远做不到的初态构成零测集；到根线旁要多久，以 $\eta^{-2}$ 拍为单位尾是指数的，对初态只通过对数依赖，并且快不了（「多久到」）；[J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 的 $\tfrac15$ 在这里又出现三次。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另有浮点证据（`NUM`）与解释，各处分别标明。分层（「十二面镜子与九十六个四面体」）对一切 $0\le c\le1$ 精确成立；「慢变量」第 1 到 4 条是关于模型本身的展开；「交比」第 3、4 条的一拍精确式对一切 $0<c<1$ 成立，但只对从纯态出发的一拍；其余的精确结论是关于极限扩散的，它与模型的关系见「慢变量」第 6 条：有限时间上模型的过程收敛到极限扩散（已证明），时间无界的量不能由此直接转移；「趋于根线」证明的几乎必然收敛关于极限扩散，由此回到模型只有有限时间的结论（那里第 9 条）；「回到模型」直接对模型证明几乎必然收敛，并证明速率恰为 J.5 的 $-\gamma_c$，条件是 $\eta$ 不超过一个没有估计的 $\eta_*$、初态是纯的，且在镜面之外或在墙、“根—顶点”弧的内部（更一般地，杂质跟着最大本征向量走）；「混合的初态」把初态放宽到勒贝格几乎所有的单叶的态，条件是 $\eta$ 不超过一个没有估计的 $\eta_{**}$，其中第 1 条（变纯）对 $0<\eta\le\tfrac18$ 与每一条门序列成立；「多久到」对极限扩散与 $\eta$ 不超过一个没有估计的 $\eta_2$ 的模型给出到达时间的指数尾与下界。

**记号。** 沿用 J.5：$c=1-\eta$；三个顶点标架（轴标架与两个半整标架）对应方阵的三行，三个根标架对应三列；随动坐标里当拍是第 $a$ 行的一拍是 $\tau\mapsto\Theta(E_a\tau)$，$E_a$ 是第 $a$ 行顶点标架上的去相干（对角元不动、非对角元乘以 $c$），$\Theta(R)=R^2/\operatorname{Tr}R^2$，行的链留在原行的概率是 $\tfrac12$、换到另两行各 $\tfrac14$（「随动坐标里的一拍」）；$\mathcal W$ 是负号个数为偶数的 $4\times4$ 带符号置换的全体（结论 7 第 5 条）；$e_1,\dots,e_4$，$\lvert\zeta_a\rvert^2$，$\hat D$，单位球面上的梯度 $\nabla$ 与黑塞矩阵 $\nabla^2$ 同「一阶为什么处处抵消」；$\mathcal F$、$\varpi$ 同「从顶点到根的通道」第 7 条。纯态 $vv^{\!\top}$ 与 $\pm v$ 等同，“线”指对径点等同后的一点。本页的新对象用无衬线字母记，只在本页有效：$\mathsf g_a,\mathsf h_a$（一拍的展开），$\mathsf x_i,\mathsf S_k^{(a)}$（顶点标架里的分量与幂和），$\mathsf f,\mathsf f_\eta,\mathsf Q_a$（试验函数与它的修正），$\mathsf L,\mathsf U,\mathsf A$（生成元、势、协方差），$\mathsf n$（线性化的横向坐标），$\mathsf P,\mathsf l,\mathsf a,\mathsf b,\mathsf d$（棱族），$\mathsf y_i,\mathsf m,\mathsf T,\mathsf s_a$（镜子坐标与镜族），$\mathsf w,\mathsf u$（棱上的坐标），$\mathsf p$（平稳密度），$\mathsf H$（海伦乘积），$\mathsf N$（法向增长率的密度），$\mathsf K$（三角形），$\mathsf t,\mathsf B,\mathsf B_a$（极限扩散的时间与布朗运动），$\mathsf q_0,\mathsf q_\pm,\mathsf k$（四次式与交比），$\mathsf M,\mathsf R$（一拍的精确式），$\mathsf W$（「交比」第 8 条里的密度），$\mathsf Y_i,\mathsf J_k$（平方与它们的初等对称多项式），$\mathsf G,\mathsf Z$（链旁的函数与到顶点线的差），$\mathsf V,\mathsf X,\mathsf C$（墙上的函数），$\mathsf j$（“根—顶点”弧上的比），$\mathsf e,\mathsf E$（根线旁的小次幂），$\mathsf O_{\mathsf t},\mathsf O_\infty$（占位测度与它的极限点），$\mathsf F_n,\bar v,\bar{\mathsf h}$（「慢变量」第 6 条证明里的鞅、极限点的坐标过程与伊藤写法的漂移），$\tilde{\mathsf E},\mathsf D,\mathsf r,\mathsf t_*$（「趋于根线」第 9 条里整个球面上的小次幂之和、紧集、邻域的半径与时刻），$\Upsilon,\mathcal D,C_{\mathcal D},\eta_*,\mathsf E_\ell,\mathsf O_n,\tau_{ij},\mathfrak d_n,\mathfrak d_n^*,\mathfrak m_{a,i}$（「回到模型」里归一的杂质、杂质跟着最大本征向量走的态的区域与它的常数、$\eta$ 的门槛、一个镜子形式的小次幂、前 $n$ 拍的占位测度、根标架基里的元、态的对角部分、从根线出发的根标架上的轨道、较大的乘子；$\mathsf f_\eta$ 的写法在那里也用于镜子形式的对数与小次幂），$\mathfrak r_\pm,C_1,C_2,C_3,\mathsf o_r,\tau^\pm,\mathsf o,\mathring v,\mathfrak L_a,\mathfrak P,\mathfrak S,\mathcal D_\circ,\eta_{**}$（「混合的初态」里两个最大本征值之比的门槛、一拍的两个不等式的常数、杂质关于镜子 $r$ 的奇部的大小、态关于一面镜子的偶部与奇部、奇部的向量、偶部的最大本征向量、奇部一拍的线性映射、最大的几个本征值的谱投影、它们的劈裂、最大本征向量在四面体内部的那部分 $\mathcal D$、$\eta$ 的门槛），$\mathfrak T,\mathfrak T',\mathfrak T_\eta,\mathfrak T_\eta',\mathfrak V,\mathfrak a,\mathfrak a',\mathfrak l,\mathcal U,\mathcal M,\mathsf t_{\mathcal M},\mathfrak c,\mathfrak p,\mathsf k_\varepsilon,\mathfrak w,\mathfrak i,\delta_1,\mathfrak T_1,\mathfrak D_\delta,\mathfrak V_\eta,\eta_2$（「多久到」里的到达时间与最后一次离开 $\{\mathsf E<\varepsilon'\}$ 的时刻、对极限扩散与对模型各一对，在面旁按指数递减的函数、它的两个次幂与递减率，面的邻域，闭四面体去掉这个邻域后的紧集与其上一致的时刻，尾的速率与次幂，$\mathsf k$ 在 $\{\mathsf E\le\varepsilon\}$ 上的最大值，到一条顶点线的距离的正弦的对数，精度参数，顶点线旁邻域的半径、离开它的时刻与对数距离，$\mathfrak V$ 的一拍修正，$\eta$ 的门槛）。棱上的角 $\phi$ 不是 J.5.1 的 $\varphi$。

## 十二面镜子与九十六个四面体

**镜子与对称（手工推导与枚举，对一切 $0\le c\le1$）。**

1. 镜子。对根向量 $r$（单位向量），反射 $s_r=I-2rr^{\!\top}$ 是负号个数为偶数的带符号置换，在 $\mathcal W$ 里。例：$r=(e_1+e_2)/\sqrt2$ 时 $s_r$ 把 $e_1,e_2$ 送到 $-e_2,-e_1$，$e_3,e_4$ 不动。十二个反射生成整个 $\mathcal W$（$192$ 个元，枚举）。$\mathcal W$ 是 $D_4$ 型的外尔群，十二条根线就是它的根（正负号不计）。
2. 不变。$\mathcal W$ 的每个元把三个顶点标架各自映回自身（结论 7 第 5 条），所以对每个 $Q\in\mathcal W$ 与每一行 $a$，$\Theta\bigl(E_a(Q\tau Q^{\!\top})\bigr)=Q\,\Theta(E_a\tau)\,Q^{\!\top}$。于是对 $\mathcal W$ 的每个子群，被它逐元固定的态的集合对每一条门序列不变。单个反射 $s_r$ 固定的态恰是以 $r$ 为本征向量的态；这就是「根的锥」第 5 条的十二个六维族 $\{\upsilon^-=0\}$：那里的族以根线 $r-\check r$ 为本征向量，“关于它的反射”就是 $s_{r-\check r}$。
3. 纯态。$vv^{\!\top}$ 被 $s_r$ 固定当且仅当 $v\perp r$ 或 $v\parallel r$。十二个大球面 $r^\perp$ 把纯态的球面（对径点等同）切成 $96$ 个球面四面体，$\mathcal W/\{\pm I\}$（$96$ 个元）在它们上面单可迁。每个四面体的四个角是一条根线与三条顶点线（三个顶点标架各一条）。例：$\{v_1\ge v_2\ge v_3\ge\lvert v_4\rvert\}$ 是一个四面体，四个角是 $(e_1+e_2)/\sqrt2$、$e_1$、$\tfrac12(e_1+e_2+e_3+e_4)$、$\tfrac12(e_1+e_2+e_3-e_4)$。
4. 各层的个数（枚举）。角：$12$ 条根线、$12$ 条顶点线。棱：$72$ 条“根—顶点”弧（长 $45^\circ$）、$48$ 条“顶点—顶点”弧（长 $60^\circ$）。面：$144$ 个“根—顶点—顶点”三角形、$48$ 个“顶点—顶点—顶点”三角形。体：$96$ 个。$24-120+192-96=0$。绕一条“顶点—顶点”弧有六个四面体、三面镜子（相邻两面夹 $60^\circ$）；绕一条“根—顶点”弧有四个四面体、两面互相垂直的镜子。每个四面体有一个“顶点—顶点—顶点”面与三个“根—顶点—顶点”面。
5. 与「根的锥」第 9 条的关系。那里的十二个八面体胞各由八个四面体拼成：以根线为公共的角，以胞的八个三角形面为对面。$48$ 个“顶点—顶点—顶点”三角形就是那里的公共面，$48$ 条“顶点—顶点”弧就是那里的棱（落在 $16$ 个大圆上）。“根—顶点”弧是通道里的纯态：每个通道的纯态是一个大圆（「从顶点到根的通道」第 1 条，二元块所在的平面），对径点等同后被两条顶点线与两条根线分成四段 $45^\circ$ 的弧，$18\times4=72$。“根—顶点—顶点”三角形在胞的内部，是这一页新出现的一层。
6. 四面体的锥（对每一条门序列）。「根的锥」第 1 条的二十四个集合（每个根标架的八种取号各一个）各自对每一拍不变。取一个四面体，在对径的两个代表里取定一个，把十二个根向量取号，使四面体里的点在每个根向量上的坐标都不为负；在三个根标架取了号的基里非对角元全不为负的态组成一个闭的凸锥，它是那二十四个集合里三个的交，每个根标架一个，所以对每一种当拍的行，一拍把它映进自身。它的纯态恰是这个闭四面体；锥里的每个态都有一个最大本征值的本征向量在这个闭四面体里（最大本征值不必单重）。于是从一个四面体里的纯态出发，对每一个 $c$、每一条门序列，态永远在这个四面体的锥里，最大本征值单重时最大本征向量永远在这个四面体里：模型里最大本征向量不换四面体。这样的锥共九十六个；以四面体的根线 $r$ 为心的锥 $\mathcal A_r$ 是另两个根标架的两个集合之交，四面体的锥是它与 $r$ 所在根标架的一个集合之交，$\mathcal A_r$ 含八个这样的锥。

证明。第 2 条：$Q$ 把第 $a$ 行顶点标架的四个向量送到带符号的四个向量，所以 $Q\tau Q^{\!\top}$ 在这个标架里的对角部分是 $Q$ 作用在 $\tau$ 的对角部分上的结果，去相干与 $Q$ 的共轭交换；$(QRQ^{\!\top})^2=QR^2Q^{\!\top}$，迹不变。$s_r\tau s_r=\tau$ 当且仅当 $\tau$ 与 $rr^{\!\top}$ 交换，即 $r$ 是本征向量。第 3 条：$s_rv=\pm v$ 当且仅当 $r\cdot v=0$ 或 $v=\pm r$。$-I\in\mathcal W$；带符号置换的负号个数为偶数时，$\{v_1>v_2>v_3>\lvert v_4\rvert\}$ 是 $D_4$ 型外尔群的一个基本区域，它的 $192$ 个像两两不交、铺满球面，对径点等同后是 $96$ 个。第 4、5 条的个数由枚举得到：每个四面体有三条“根—顶点”棱、三条“顶点—顶点”棱，后者各被六个四面体共有、前者各被四个共有，$96\times3/4=72$，$96\times3/6=48$；同理 $96\times3/2=144$、$96/2=48$。第 6 条：不变就是「根的锥」第 1 条（去相干把取了号的根向量基里的每个非对角元乘以 $1$ 或 $c$，非对角元不为负的半正定矩阵的平方仍是如此），三个不变集的交不变。纯态 $vv^{\!\top}$ 在一个根标架的那个集合里，当且仅当 $v$ 在这四个根向量上的坐标同号（允许为零）；$r$ 是四面体的角，它在另两个根标架取了号的基里的四个坐标都是 $\tfrac12$，所以那两个根标架的两个集合正是交成 $\mathcal A_r$ 的两个；由「根的锥」第 3 条，这两个条件合起来是 $v$ 在胞 $\mathcal H_r$ 里，那里 $r\cdot v$ 不为零（$r\cdot v$ 在胞上的最小值在六个角上取到，是 $\tfrac1{\sqrt2}$），所以 $r$ 所在根标架的条件把另三个坐标的符号也定下来：$\pm v$ 之一在十二个根向量上的坐标都不为负，即在这个四面体里。最大本征向量：与「根的锥」第 4 条的证明相同，锥里的态在三组基里的元全不为负，把“十二个坐标都不为负”的闭凸锥映进自身，这个锥含内点、张成 $\mathbb R^4$，取其中在最大本征值的本征空间上投影不为零的一点，反复作用并除以最大本征值，极限是这个投影，在闭锥里。

**在一面镜子上看（手工推导）。** 取一个根标架的四个根向量 $z_1,\dots,z_4$（「根的锥」用同样的字母记第 $k''$ 列的四个根向量；这里取哪一列都可以，符号任取），$\mathsf y_i=z_i\cdot v$。三行把四个根向量配成三种对，编号使第 $a$ 行把 $z_a$ 与 $z_4$ 配成一对，另一对是其余两个。另两个根标架的根向量是 $\tfrac12(\pm z_1\pm z_2\pm z_3\pm z_4)$，所以十二面镜子是 $\mathsf y_i=0$（四面）与 $\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3\pm\mathsf y_4=0$（八面，整体符号不计）。在镜子 $\mathsf y_4=0$ 上，$(\mathsf y_1,\mathsf y_2,\mathsf y_3)$ 是单位向量；上面有三条根线 $z_1,z_2,z_3$ 与六条顶点线 $(z_i\pm z_j)/\sqrt2$（$i<j\le3$，它是第三个下标那一行的顶点）。“顶点—顶点—顶点”三角形是

$$
\mathsf K=\{\mathsf y_1,\mathsf y_2,\mathsf y_3\ge0,\ \ \mathsf y_i\le\mathsf y_j+\mathsf y_l\ \text{对三个 } i\}
$$

与它的三个变号像（三个数能作一个三角形的三条边）；三个角是 $(0,1,1)/\sqrt2$、$(1,0,1)/\sqrt2$、$(1,1,0)/\sqrt2$，三行各一条；三条边各在一个大圆 $\mathsf y_i=\mathsf y_j+\mathsf y_l$ 上，是三条“顶点—顶点”弧。其余的十二块是“根—顶点—顶点”三角形，一个坐标的绝对值超过另两个之和，例如 $\{\mathsf y_1\ge\mathsf y_2+\mathsf y_3,\ \mathsf y_2,\mathsf y_3\ge0\}$，角是根线 $z_1$ 与 $(z_1+z_2)/\sqrt2$、$(z_1+z_3)/\sqrt2$，两条“根—顶点”边在镜子 $\mathsf y_2=0$、$\mathsf y_3=0$ 上。

**每一层的不变族（枚举）。** 对每一层取逐点固定它的子群，下表列出它在 $\mathcal W/\{\pm I\}$ 里的阶与它固定的态的族的维数（迹为一的对称矩阵，去掉迹之后的维数）。

| 层 | 个数 | 子群的阶 | 族的维数 | J.5 里的族 |
| :--- | :---: | :---: | :---: | :--- |
| 根线 | $12$ | $8$ | $3$ | 在根标架上对角的态 |
| 顶点线 | $12$ | $24$ | $1$ | 顶点族 |
| “根—顶点”弧 | $72$ | $4$ | $4$ | 通道（坐标 $\xi,w,\alpha,\beta$） |
| “顶点—顶点”弧 | $48$ | $6$ | $3$ | 没有名字；下面称棱族 |
| “根—顶点—顶点”三角形 | $144$ | $2$ | $6$ | 「根的锥」第 5 条的族 |
| “顶点—顶点—顶点”三角形 | $48$ | $2$ | $6$ | 同上 |
| 四面体的内部 | $96$ | $1$ | $9$ | 一切单叶的态 |

两种三角形所在的是同一个族：一面镜子固定的态的族（下面称镜族）含这面镜子上的十六个三角形；棱族是更小的族。这两个族的一拍可以显式写出，下面两节的模型数值就用它们。

- 棱族（三维）。设 $\mathsf P$ 是一条“顶点—顶点”弧所在的平面（例如 $e_1$ 与 $(e_2+e_3+e_4)/\sqrt3$ 张成的平面）。棱族是在 $\mathsf P$ 上任意、在 $\mathsf P^\perp$ 上是 $\mathsf l$ 乘以单位矩阵的态。当拍是第 $a$ 行时，取 $\mathsf P$ 上第 $a$ 行的那条顶点线 $q_a$ 与 $\mathsf P$ 里与它正交的单位向量作基，记 $\mathsf P$ 上的块为 $\begin{pmatrix}\mathsf a&\mathsf b\\\mathsf b&\mathsf d\end{pmatrix}$。去相干是 $\mathsf a\mapsto\mathsf a$，$\mathsf b\mapsto c\,\mathsf b$，$\mathsf d\mapsto(1-\tfrac23\eta)\mathsf d+\tfrac23\eta\,\mathsf l$，$\mathsf l\mapsto\tfrac13\eta\,\mathsf d+(1-\tfrac13\eta)\mathsf l$；再把块与 $\mathsf l$ 各自平方，除以 $\mathsf a^2+2\mathsf b^2+\mathsf d^2+2\mathsf l^2$。
- 镜族（六维）。镜子 $\mathsf y_4=0$ 的镜族是 $\tau=\mathsf m\,z_4z_4^{\!\top}+\mathsf T$，$\mathsf T$ 是 $z_4^\perp$ 上的半正定矩阵。当拍是第 $a$ 行时，记 $\mathsf s_a=z_a^{\!\top}\mathsf T z_a$，另两个下标为 $j,l$。去相干是 $\mathsf m\mapsto(1-\tfrac12\eta)\mathsf m+\tfrac12\eta\,\mathsf s_a$，$\mathsf s_a\mapsto\tfrac12\eta\,\mathsf m+(1-\tfrac12\eta)\mathsf s_a$；在 $z_a,(z_j+z_l)/\sqrt2,(z_j-z_l)/\sqrt2$ 这组基里，$\mathsf T$ 另两个对角元不动，非对角元乘以 $c$；再平方、归一。

证明。棱族：第 $a$ 行的顶点标架含 $q_a$，另三个向量 $\hat e$ 与 $\mathsf P$ 里与 $q_a$ 正交的单位向量 $q_a'$ 的内积都是 $\pm1/\sqrt3$（例：$q_a=e_1$，$q_a'=(e_2+e_3+e_4)/\sqrt3$），所以在 $q_a^\perp$ 里，态是 $\mathsf d\,q_a'q_a'^{\!\top}+\mathsf l\,(I-q_a'q_a'^{\!\top})$，三个对角元都是 $\tfrac13\mathsf d+\tfrac23\mathsf l$。去相干把这一块变成 $c$ 乘以它加上 $\eta(\tfrac13\mathsf d+\tfrac23\mathsf l)I$，即得 $\mathsf d,\mathsf l$ 的式子；$q_a$ 与 $q_a^\perp$ 之间的元乘以 $c$。镜族：第 $a$ 行的顶点标架是 $(z_a\pm z_4)/\sqrt2$ 与 $(z_j\pm z_l)/\sqrt2$；用「根的锥」开头的去相干在根向量基里的写法，$z_a,z_4$ 这一对的两个对角元之和不变、差乘以 $c$，它们之间的非对角元（这里是零）不动，跨对的元乘以 $c$，在 $(z_j\pm z_l)/\sqrt2$ 上对角元不动、非对角元乘以 $c$。两种写法与完整的一拍逐元比较，在随机的态与三行上相差不超过 $6\times10^{-16}$（`NUM`）。

## 慢变量

**一拍的展开（手工推导）。**

1. 从纯态 $vv^{\!\top}$ 出发、当拍是第 $a$ 行时，一拍之后最大本征值的本征向量（取与 $v$ 同侧的那个）是

   $$
   v'=v+\eta\,\mathsf g_a(v)+\eta^2\,\mathsf h_a(v)+O(\eta^3),
   $$

   余项对 $v$、$a$ 一致。记 $\hat e_1,\dots,\hat e_4$ 为第 $a$ 行顶点标架的四个向量，$\mathsf x_i=\hat e_i\cdot v$，$\mathsf S_k^{(a)}=\sum_i\mathsf x_i^k$，$\hat Dv=\sum_i\mathsf x_i^3\hat e_i$，$\hat D^2v=\sum_i\mathsf x_i^5\hat e_i$。则

   $$
   \mathsf g_a=\hat Dv-\mathsf S_4^{(a)}v,\qquad \mathsf h_a=\mathsf g_a+\hat D^2v-2\mathsf S_4^{(a)}\hat Dv+\bigl(\tfrac52(\mathsf S_4^{(a)})^2-\tfrac32\mathsf S_6^{(a)}\bigr)v .
   $$

   $\mathsf g_a$ 就是「一阶为什么处处抵消」里的 $\tfrac1{16}\nabla\lvert\zeta_a\rvert^2=\tfrac14\nabla\mathsf S_4^{(a)}$。可以手验的例：$v=\tfrac12(\hat e_1+\hat e_2+\hat e_3+\hat e_4)$ 时 $\hat Dv=\tfrac14v$、$\hat D^2v=\tfrac1{16}v$、$\mathsf S_4^{(a)}=\tfrac14$、$\mathsf S_6^{(a)}=\tfrac1{16}$，于是 $\mathsf g_a=\mathsf h_a=0$；二十四条线上都是如此，它们是每一拍的不动点。
2. 近纯的态。设 $0<\eta\le\eta_0=\tfrac18(\sqrt{65}-7)\approx0.1328$（即 $c\ge0.8672$）。最大本征值不小于 $1-\eta^2$ 的态，对每一个门，一拍之后的最大本征值仍不小于 $1-\eta^2$；对这样的态，记 $v$ 为它的最大本征向量，一拍之后的最大本征向量仍是 $v+\eta\,\mathsf g_a(v)+\eta^2\,\mathsf h_a(v)+O(\eta^3)$，余项的常数对态与 $a$ 一致。所以从这样的态出发，对每一条门序列，每一拍都适用第 1 条的展开。
3. 三个位移之和为零。$\mathsf g_1+\mathsf g_2+\mathsf g_3=0$（「一阶为什么处处抵消」：三行的 $\lvert\zeta_a\rvert^2$ 之和是常数）。所以行的链平稳时一阶位移的平均为零，慢的运动出现在 $\eta^2$ 阶；给定第 $n$ 拍的行 $a_n$，第 $n+1$ 拍一阶位移的条件平均是 $\tfrac12\mathsf g_{a_n}+\tfrac14(\mathsf g_b+\mathsf g_{\bar b})=\tfrac14\mathsf g_{a_n}$（$b,\bar b$ 是另两行）。

证明。第 1 条：去相干之后的矩阵是 $vv^{\!\top}+\eta(\hat D-vv^{\!\top})$，$\hat D=\sum_i\mathsf x_i^2\hat e_i\hat e_i^{\!\top}$；除以 $c$ 是 $vv^{\!\top}+\tfrac\eta c\hat D$，$\tfrac\eta c=\eta+\eta^2+O(\eta^3)$；$\Theta$ 不改本征向量。本征值 $1$ 单重、与其余的相距一，记 $\Pi=I-vv^{\!\top}$。按 $\tfrac\eta c$ 的微扰展开的一阶项是 $\Pi\hat Dv=\hat Dv-\mathsf S_4v=\mathsf g_a$；二阶项是 $\Pi\hat D\mathsf g_a-(v^{\!\top}\hat Dv)\mathsf g_a-\tfrac12\lvert\mathsf g_a\rvert^2v$。用 $v^{\!\top}\hat D\mathsf g_a=\mathsf S_6-\mathsf S_4^2=\lvert\mathsf g_a\rvert^2$ 与 $\hat D\mathsf g_a=\hat D^2v-\mathsf S_4\hat Dv$，二阶项是 $\hat D^2v-2\mathsf S_4\hat Dv+(\tfrac52\mathsf S_4^2-\tfrac32\mathsf S_6)v$；把 $\tfrac\eta c$ 换成 $\eta$ 多出的 $\eta^2\mathsf g_a$ 即得 $\mathsf h_a$。用任意精度的数值对角化核对：误差除以 $\eta^3$ 在 $\eta$ 从 $10^{-2}$ 降到 $10^{-5}$ 时趋于常数（`NUM`）。第 2 条：由「从顶点到根的通道」第 7 条，$\lambda'\ge\mathcal F(\varpi\lambda)$，$\varpi=1-\tfrac34\eta$。$t=\varpi\lambda\ge(1-\tfrac34\eta)(1-\eta^2)\ge1-\tfrac34\eta-\eta^2$，而 $1-\mathcal F(t)=(1-t)^2/\bigl(t^2+(1-t)^2\bigr)\le\bigl((1-t)/t\bigr)^2$；$(\tfrac34\eta+\eta^2)/(1-\tfrac34\eta-\eta^2)\le\eta$ 等价于 $\eta^2+\tfrac74\eta-\tfrac14\le0$，即 $\eta\le\eta_0$。所以 $1-\lambda'\le\eta^2$。展开：写 $\tau=\lambda vv^{\!\top}+\sigma$，$\sigma$ 半正定，$\sigma v=0$，$\operatorname{Tr}\sigma\le\eta^2$。去相干之后是 $\lambda\bigl(vv^{\!\top}+\eta(\hat D-vv^{\!\top})\bigr)+c\sigma+\eta\hat\sigma$，$\hat\sigma$ 是 $\sigma$ 在这个标架里的对角部分。$\eta\hat\sigma$ 的范数是 $O(\eta^3)$；$c\sigma$ 的范数是 $O(\eta^2)$，但前一项的最大本征向量与 $v$ 相差 $O(\eta)$，$\sigma v=0$，所以 $c\sigma$ 作用在它上面只有 $O(\eta^3)$。最大本征值与其余的相距至少 $1-2\eta-O(\eta^2)$，所以两项把本征向量移动 $O(\eta^3)$。第 3 条：行的链留在原行 $\tfrac12$、换到另两行各 $\tfrac14$。

**生成元（手工推导）。**

4. 设 $\mathsf f$ 是单位球面上光滑的偶函数，按 $\mathsf f(\lambda v)=\mathsf f(v)$ 延拓到 $\mathbb R^4\setminus\{0\}$；$D\mathsf f$、$D^2\mathsf f$ 是环境空间里的一阶与二阶导数，$D\mathsf g_a$ 是多项式映射 $\mathsf g_a$ 的雅可比矩阵。令

   $$
   \mathsf Q_a\mathsf f=D\mathsf f\cdot\mathsf h_a+\tfrac12D^2\mathsf f(\mathsf g_a,\mathsf g_a)+\tfrac13\bigl(D\mathsf f\cdot(D\mathsf g_a)\mathsf g_a+D^2\mathsf f(\mathsf g_a,\mathsf g_a)\bigr),\qquad \mathsf L\mathsf f=\tfrac13\sum_a\mathsf Q_a\mathsf f,
   $$

   $$
   \mathsf f_\eta(v,a)=\mathsf f(v)+\tfrac13\eta\,D\mathsf f(v)\cdot\mathsf g_a(v)+\tfrac13\eta^2\bigl(\mathsf Q_a\mathsf f(v)-\mathsf L\mathsf f(v)\bigr).
   $$

   沿模型的轨道（态满足第 2 条的条件，$v_n$ 是第 $n$ 拍之后的最大本征向量，$a_n$ 是第 $n$ 拍的行）

   $$
   \mathbb E\bigl[\mathsf f_\eta(v_{n+1},a_{n+1})\mid\tau_n,a_n\bigr]=\mathsf f_\eta(v_n,a_n)+\eta^2\,\mathsf L\mathsf f(v_n)+O(\eta^3),
   $$

   余项的常数只依赖 $\mathsf f$。并且

   $$
   \mathsf L\mathsf f=\nabla\mathsf U\cdot\nabla\mathsf f+\frac5{18}\sum_a\nabla^2\mathsf f(\mathsf g_a,\mathsf g_a),\qquad \mathsf U=\frac13\sum_a\Bigl(\tfrac13\mathsf S_6^{(a)}-\tfrac5{12}\bigl(\mathsf S_4^{(a)}\bigr)^2\Bigr).
   $$

   $\tfrac5{18}=\tfrac13\cdot\tfrac56$，$\tfrac56=\tfrac12+\tfrac13$：$\tfrac12$ 来自同一拍的二阶项，$\tfrac13=\sum_{k\ge1}4^{-k}$ 来自相隔 $k$ 拍的两个一阶位移的相关。记 $\mathsf A=\tfrac59\sum_a\mathsf g_a\mathsf g_a^{\!\top}$，则 $\mathsf L\mathsf f=\nabla\mathsf U\cdot\nabla\mathsf f+\tfrac12\operatorname{tr}(\mathsf A\nabla^2\mathsf f)$：漂移是 $\nabla\mathsf U$，噪声的协方差是 $\mathsf A$。

证明。由第 2 条，$v_{n+1}=v_n+\eta\mathsf g_{a'}+\eta^2\mathsf h_{a'}+O(\eta^3)$，$a'=a_{n+1}$。泰勒展开给出 $\mathsf f(v_{n+1})=\mathsf f+\eta D\mathsf f\cdot\mathsf g_{a'}+\eta^2\bigl(D\mathsf f\cdot\mathsf h_{a'}+\tfrac12D^2\mathsf f(\mathsf g_{a'},\mathsf g_{a'})\bigr)+O(\eta^3)$ 与 $(D\mathsf f\cdot\mathsf g_{a'})(v_{n+1})=(D\mathsf f\cdot\mathsf g_{a'})(v_n)+\eta\bigl(D\mathsf f\cdot(D\mathsf g_{a'})\mathsf g_{a'}+D^2\mathsf f(\mathsf g_{a'},\mathsf g_{a'})\bigr)+O(\eta^2)$，右边都在 $v_n$ 取值。所以 $\mathsf f_\eta(v_{n+1},a')=\mathsf f+\tfrac43\eta D\mathsf f\cdot\mathsf g_{a'}+\eta^2\mathsf Q_{a'}\mathsf f+\tfrac13\eta^2(\mathsf Q_{a'}\mathsf f-\mathsf L\mathsf f)+O(\eta^3)$。给定 $a_n=a$，对依赖行的量 $\chi_{a'}$ 有 $\mathbb E\chi_{a'}=\tfrac14\chi_a+\tfrac34\cdot\tfrac13\sum_b\chi_b$；由第 3 条，$\eta$ 阶的平均是 $\tfrac13\eta D\mathsf f\cdot\mathsf g_a$，$\eta^2$ 阶的平均是 $\tfrac14\mathsf Q_a\mathsf f+\tfrac34\mathsf L\mathsf f+\tfrac1{12}(\mathsf Q_a\mathsf f-\mathsf L\mathsf f)=\tfrac13(\mathsf Q_a\mathsf f-\mathsf L\mathsf f)+\mathsf L\mathsf f$，即得。第二个式子：$\mathsf f$ 零次齐次，$D\mathsf f\cdot v=0$；对切向量 $X$，沿过 $v$ 的大圆求二阶导数得 $\nabla^2\mathsf f(X,X)=D^2\mathsf f(X,X)-\lvert X\rvert^2D\mathsf f\cdot v=D^2\mathsf f(X,X)$。所以二阶部分是 $(\tfrac12+\tfrac13)\cdot\tfrac13\sum_a\nabla^2\mathsf f(\mathsf g_a,\mathsf g_a)$。一阶部分是 $D\mathsf f$ 与 $\tfrac13\sum_a\bigl(\mathsf h_a+\tfrac13(D\mathsf g_a)\mathsf g_a\bigr)$ 的内积；“这个向量场的切向部分等于 $\nabla\mathsf U$”是一个多项式恒等式，用符号计算核对：两边化成 $v$ 的齐次多项式后逐项相等。另用模型本身做了独立的数值核对（「数值」的“生成元”一条）。

**势与噪声（手工推导；“没有别的临界点”是 `NUM`）。**

5. 噪声的协方差 $\mathsf A$ 的秩至多是二（三个 $\mathsf g_a$ 之和为零），在秩为二的点，它的零方向是交比 $\mathsf k$ 的梯度（「交比」第 5 条）；它在二十四条线上为零，在其他地方不为零（J.5：三个梯度同时为零的恰是这二十四条线）。$\mathsf U$ 的临界点全在各层上，一个四面体里的如下（例：在 $e_1$ 上，轴标架里 $\mathsf S_4=\mathsf S_6=1$，两个半整标架里 $\mathsf S_4=\tfrac14$、$\mathsf S_6=\tfrac1{16}$，$\mathsf U=\tfrac13(-\tfrac1{12}-\tfrac2{192})=-\tfrac1{32}$）：

   | 位置 | $\mathsf U$ | 类型 | 黑塞矩阵的本征值 |
   | :--- | :---: | :--- | :--- |
   | 顶点线 | $-\tfrac1{32}$ | 极小 | $\tfrac12,\tfrac12,\tfrac12$ |
   | 根线 | $-\tfrac1{48}$ | 极小 | $\tfrac13,\tfrac13,\tfrac13$ |
   | “根—顶点”弧上，$\cos^2(\text{到顶点的角})=\tfrac12+\tfrac1{\sqrt{10}}$（约 $25.38^\circ$） | $-\tfrac1{80}$ | 鞍，一个负方向 | $-\tfrac25,\tfrac3{10},\tfrac3{10}$ |
   | “顶点—顶点”弧的中点，如 $(3,1,1,1)/\sqrt{12}$ | $-\tfrac1{288}$ | 极大 | $-\tfrac12,-\tfrac1{27},-\tfrac1{27}$ |
   | “顶点—顶点—顶点”三角形里，$(\mathsf y_1^2,\mathsf y_2^2,\mathsf y_3^2)=(\tfrac35,\tfrac15,\tfrac15)$ 及其轮换 | $-\tfrac7{2000}$ | 鞍，两个负方向 | $-\tfrac{12}{25},-\tfrac3{25},\tfrac4{125}$ |
   | “顶点—顶点—顶点”三角形的中心，如 $(2,1,1,0)/\sqrt6$ | $-\tfrac1{432}$ | 极大 | $-\tfrac13,-\tfrac4{27},-\tfrac4{27}$ |

   沿“根—顶点”弧，记 $C$ 为到顶点的角的余弦的平方（$C=1$ 是顶点，$C=\tfrac12$ 是根），$\mathsf U=-\tfrac56C^4+\tfrac53C^3-\tfrac{13}{12}C^2+\tfrac14C-\tfrac1{32}$，$d\mathsf U/dC=-\tfrac1{12}(2C-1)(20C^2-20C+3)$，在 $(\tfrac12,1)$ 里的零点是 $\tfrac12+\tfrac1{\sqrt{10}}$。整个球面（对径点等同）上的个数：极小 $24$，一个负方向的鞍 $72$，两个负方向的鞍 $144$，极大 $96$；$24-72+144-96=0$，与对径点等同后的三维球面的欧拉示性数相符。
6. 极限扩散与过程收敛（手工推导；论证是扩散逼近的标准三步：胎紧、极限点满足鞅问题、鞅问题的解唯一）。本页把生成元为 $\mathsf L$ 的扩散叫极限扩散，时间 $\mathsf t$ 以 $\eta^{-2}$ 拍为单位。设 $0<\eta\le\eta_0$，初态的最大本征值不小于 $1-\eta^2$（例如纯态），它的最大本征向量（当作一条线）在 $\eta\to0$ 时趋于 $v_0$，行的链的初始行任意。则过程 $\mathsf t\mapsto v_{\lfloor\mathsf t/\eta^2\rfloor}$（取值在对径点等同后的球面上）在 $\eta\to0$ 时依分布收敛（右连左极轨道空间，斯科罗霍德拓扑）到从 $v_0$ 出发的极限扩散；极限的轨道连续，所以固定时刻的位置也依分布收敛。这是有限时间上的结论，时间无界的量（指数、不变分布、是否最终趋于根线）不能由它直接转移。下面各节的精确结论都是关于极限扩散的；它们与模型在 $\eta$ 很小时的关系：有限时间上，模型的分布收敛到极限扩散的分布（「趋于根线」第 9 条把它用到根线旁）；时间无界的量，在根线与顶点线两处由 J.5 对模型证明的结论核对（「稳定来自噪声」第 3 条），在棱与面上只有数值；“几乎必然趋于根标架”对 $\eta\le\eta_*$ 的模型另有证明（「回到模型」），不经过这里的收敛。
7. 三维里不可逆（手工推导）。整个球面上极限扩散不可逆，证明见「交比」第 8 条。旁证（`NUM`）：可逆要求漂移减去 $\tfrac12$ 乘以 $\mathsf A$ 的散度落在 $\mathsf A$ 的值域里，在五个随机的点上残差是 $10^{-3}$ 的量级（相对于向量本身的 $0.05$ 到 $0.2$），在镜面上的点只有 $10^{-11}$；镜面上的二维扩散是可逆的（「面上」第 3 条）。

证明。第 6 条。用到的一般事实（文献结果，未在本书形式化）：奥尔德斯胎紧判据；跳跃一致趋于零时，极限点的轨道连续；系数光滑（因而李普希茨）的随机微分方程轨道唯一，从而分布唯一，对应的鞅问题适定（鞅问题的解可以在扩张的概率空间上写成方程的弱解）；极限的轨道连续时，固定时刻的坐标映射在极限点处连续。这里的状态空间（对径点等同后的三维球面）是紧流形，方程的系数是多项式，这些事实的前提都满足。（1）鞅。下一拍只依赖当前的态 $\tau_j$ 与行 $a_j$（行的链是马氏链，一拍由当前的态与新的行定出），所以条件在前 $j$ 拍的全部历史上与条件在 $(\tau_j,a_j)$ 上相同。对光滑的偶函数 $\mathsf f$，记 $\mathsf F_n=\mathsf f_\eta(v_n,a_n)-\mathsf f_\eta(v_0,a_0)-\sum_{j<n}\mathbb E\bigl[\mathsf f_\eta(v_{j+1},a_{j+1})-\mathsf f_\eta(v_j,a_j)\mid\tau_j,a_j\bigr]$，它是关于模型全部历史的鞅（$a_n$ 是第 $n$ 拍的行，$a_0$ 是行的链的初始行，同第 4 条）。由第 2 条，每一拍的态都满足第 4 条的条件，所以和式里的每一项是 $\eta^2\mathsf L\mathsf f(v_j)$ 加一个绝对值不超过 $C_{\mathsf f}\eta^3$ 的余项，$C_{\mathsf f}$ 对整条轨道一致；又 $v_{j+1}-v_j=O(\eta)$、$\mathsf f_\eta-\mathsf f=O(\eta)$，所以 $\mathsf F_n$ 每一步的增量不超过 $C_{\mathsf f}\eta$，$k$ 步增量的条件二阶矩不超过 $C_{\mathsf f}^2\eta^2k$。（2）胎紧。十个偶函数 $v_iv_j$（$i\le j$）把对径点等同后的球面嵌进 $\mathbb R^{10}$。对每个这样的 $\mathsf f$、任一不超过固定时刻的停时 $\sigma$ 与 $0<\vartheta\le1$，从 $\sigma$ 起 $\vartheta/\eta^2$ 拍里 $\mathsf f(v)$ 的变化是鞅的增量、$\eta^2\mathsf L\mathsf f$ 的累加（不超过 $\vartheta\max\lvert\mathsf L\mathsf f\rvert$）、余项的累加（$O(\eta\vartheta)$）与 $\mathsf f_\eta-\mathsf f$ 的两个修正（$O(\eta)$）之和，条件二阶矩不超过 $C(\vartheta+\eta^2)$；状态空间紧，由奥尔德斯判据胎紧。跳跃是 $O(\eta)$，所以每个极限点的轨道连续。（3）极限点满足鞅问题。对 $\mathsf s<\mathsf t$ 与只依赖 $\mathsf s$ 之前有限个时刻的位置的有界连续函数 $\Phi$，由（1），$\mathbb E\bigl[\bigl(\mathsf f(v_{\lfloor\mathsf t/\eta^2\rfloor})-\mathsf f(v_{\lfloor\mathsf s/\eta^2\rfloor})-\eta^2\sum_{j=\lfloor\mathsf s/\eta^2\rfloor}^{\lfloor\mathsf t/\eta^2\rfloor-1}\mathsf L\mathsf f(v_j)\bigr)\Phi\bigr]=O(\eta)$；和式等于分段常值轨道上 $\mathsf L\mathsf f$ 的积分，在连续轨道处连续。取极限，极限点的坐标过程 $\bar v$ 满足 $\bar v_0=v_0$，且 $\mathsf f(\bar v_{\mathsf t})-\int_0^{\mathsf t}\mathsf L\mathsf f(\bar v_{\mathsf t'})\,d\mathsf t'$ 是鞅。（4）唯一。噪声是退化的（$\sum_a\mathsf g_a=0$，$\mathsf A$ 的秩不超过二），所以唯一性不能靠椭圆性，它来自方程本身：$\mathsf L$ 是球面上的斯特拉托诺维奇方程 $dv=\bigl(\nabla\mathsf U-\tfrac5{18}\sum_a\nabla_{\mathsf g_a}\mathsf g_a\bigr)d\mathsf t+\sqrt{5/9}\sum_a\mathsf g_a\circ d\mathsf B_a$ 的生成元（$\mathsf B_1,\mathsf B_2,\mathsf B_3$ 是独立的布朗运动，$\nabla_{\mathsf g_a}\mathsf g_a$ 是球面上的协变导数），因为把 $\sqrt{5/9}\,\mathsf g_a$ 当作一阶微分算子，$\tfrac12\sum_a(\sqrt{5/9}\,\mathsf g_a)^2\mathsf f=\tfrac5{18}\sum_a\bigl(\nabla^2\mathsf f(\mathsf g_a,\mathsf g_a)+\nabla_{\mathsf g_a}\mathsf g_a\cdot\nabla\mathsf f\bigr)$：噪声系数就是多项式向量场 $\mathsf g_a$，$\mathsf A=\tfrac59\sum_a\mathsf g_a\mathsf g_a^{\!\top}$ 有这个显式的光滑平方根。$\mathsf g_a$ 与漂移都是奇的（例如 $\mathsf g_a(-v)=-\mathsf g_a(v)$），所以它们落到对径点等同后的空间上仍是光滑向量场；偶函数类 $\{\mathsf f(v)=\mathsf f(-v)\}$ 上的鞅问题就是这个空间上的鞅问题。用十个坐标 $v_iv_j$ 把这个空间嵌进 $\mathbb R^{10}$，把向量场光滑地延拓成紧支的，方程的系数整体李普希茨，轨道唯一，所以鞅问题的解唯一。于是整个族收敛到从 $v_0$ 出发的极限扩散。在单位球面的点上，$\mathbb R^4$ 里的伊藤写法 $dv=\bar{\mathsf h}\,d\mathsf t+\sqrt{5/9}\sum_a\mathsf g_a\,d\mathsf B_a$（$\bar{\mathsf h}=\tfrac13\sum_a\bigl(\mathsf h_a+\tfrac13(D\mathsf g_a)\mathsf g_a\bigr)$）的生成元作用在零次齐次的函数上，值与 $\mathsf L$ 相同；这个方程本身不保持球面，所以「数值」的模拟每步除以长度，这样的一步使零次齐次的 $\mathsf f$ 的期望增加 $\Delta\mathsf t\,\mathsf L\mathsf f+o(\Delta\mathsf t)$。

## 稳定来自噪声

**两类不动点旁的线性化（关于极限扩散，手工推导）。**

1. 根线。在根线 $r$ 旁取三个横向坐标 $\mathsf n_1,\mathsf n_2,\mathsf n_3$（沿 $r$ 所在根标架的另三个根向量）。三个 $\mathsf g_a$ 的线性部分在这组坐标里同时对角：第 $a$ 行在 $\mathsf n_a$ 方向上是 $1$，在另两个方向上是 $-\tfrac12$（「一阶为什么处处抵消」的本征值 $1,-\tfrac12,-\tfrac12$，编号使第 $a$ 行的 $1$ 落在 $\mathsf n_a$ 上）。$\nabla^2\mathsf U=\tfrac13I$。所以线性化之后每个坐标各自是一个几何布朗运动：$d\mathsf n_i=\tfrac13\mathsf n_i\,d\mathsf t+(\text{噪声})$，噪声的方差率是 $\tfrac59(1+\tfrac14+\tfrac14)\mathsf n_i^2=\tfrac56\mathsf n_i^2$。于是 $\mathsf L\ln\lvert\mathsf n_i\rvert=\tfrac13-\tfrac12\cdot\tfrac56=-\tfrac1{12}$，对三个方向相同，与横向偏离的方向无关。
2. 顶点线。三个 $\mathsf g_a$ 的线性部分都是数乘：所在那一行是 $-1$，另两行是 $\tfrac12$；$\nabla^2\mathsf U=\tfrac12I$。噪声对每个横向坐标的方差率同样是 $\tfrac59(1+\tfrac14+\tfrac14)=\tfrac56$，所以 $\mathsf L\ln\lvert\mathsf n\rvert=\tfrac12-\tfrac5{12}=+\tfrac1{12}$，同样与方向无关。
3. 与 J.5 对照。$-\tfrac1{12}\eta^2$ 是「根标架旁的同步」第 4 条 $\gamma_c$ 的首项取负，$+\tfrac1{12}\eta^2$ 是「顶点族的横向」第 4 条增长率的首项。这两条在 J.5 是对模型证明的，所以在这两处，极限扩散与模型的指数首项相符是已经证明的事实。

证明。两处噪声的修正都是 $\tfrac12\cdot\tfrac56=\tfrac5{12}$，因为两组系数 $\{1,-\tfrac12,-\tfrac12\}$ 与 $\{-1,\tfrac12,\tfrac12\}$ 的平方和都是 $\tfrac32$：$\tfrac59\cdot\tfrac32=\tfrac56$。在根线上，第 $a$ 行的线性部分在 $\mathsf n_i$ 上的系数是 $1$（$i=a$）或 $-\tfrac12$（$i\ne a$），所以 $\mathsf A$ 的线性化在 $\mathsf n_i$ 上的方差率是 $\tfrac59\bigl(1+\tfrac14+\tfrac14\bigr)\mathsf n_i^2$；漂移的线性部分是 $\nabla^2\mathsf U\,\mathsf n=\tfrac13\mathsf n$；对 $\ln\lvert\mathsf n_i\rvert$ 用伊藤公式即得。顶点线同理。两处的黑塞矩阵由 $\mathsf U$ 的式子直接求出（上表）。

**解释，不是定理。**

4. 没有噪声时，平均的漂移 $\nabla\mathsf U$ 把态从根线和顶点线（$\mathsf U$ 的两类极小）都推开，推向 $\mathsf U$ 的极大，即棱的中点与“顶点—顶点—顶点”三角形的中心，而那些面上不是平谱的态几乎必然不趋于任何根标架（「根的锥」第 8 条）。根线之所以稳定，是因为那里的噪声是乘性的：在根线上为零，离开多远就多大，对数的平均增长率是 $\tfrac13$ 减去 $\tfrac5{12}$。与 J.5.1 的“平均与典型”对照：那里 $\tfrac1n\ln\mathbb E\,M_a^{+}(n)$ 的首项是 $+\tfrac13\eta^2$，正是这里的漂移 $\tfrac13$（几何布朗运动的均值按 $\tfrac13$ 增长），而典型的轨道按 $\tfrac1{12}\eta^2$ 衰减。同样，在根线旁 $\mathsf L\lvert\mathsf n\rvert^2=\tfrac32\lvert\mathsf n\rvert^2+O(\lvert\mathsf n\rvert^3)$（$2\cdot\tfrac13+\tfrac56=\tfrac32$）：到根线的距离的平方的平均在增长，典型的距离却在缩小。顶点线上噪声的修正同样是 $\tfrac5{12}$，漂移是 $\tfrac12$，不够抵消。

## 棱上：一个可以精确求解的模型

棱族的一拍见「每一层的不变族」；这一节的模型数值用它。

**棱上的极限扩散（手工推导）。**

1. 大圆。取一条“顶点—顶点”弧所在的大圆，例如 $v=\cos\phi\,e_1+\sin\phi\,(e_2+e_3+e_4)/\sqrt3$。上面有三条顶点线，三个顶点标架各一条，两两相隔 $60^\circ$：$\phi=0$（$e_1$）、$\phi=\tfrac\pi3$（$\tfrac12(e_1+e_2+e_3+e_4)$）、$\phi=\tfrac{2\pi}3$（$\tfrac12(-e_1+e_2+e_3+e_4)$）；对径点等同，$\phi$ 以 $\pi$ 为周期。这个大圆上的纯态被一个六阶子群逐点固定，所以大圆对极限扩散不变。在大圆上 $\mathsf S_4^{(a)}=\tfrac12+\tfrac13\cos2(\phi-\phi_a)+\tfrac16\cos4(\phi-\phi_a)$，$\phi_a$ 是第 $a$ 行那条顶点线的角；例：$\phi=\phi_a$ 时是 $1$，$\phi-\phi_a=\tfrac\pi2$ 时是 $\tfrac13$。三个 $\mathsf g_a$ 在大圆上都沿大圆的切向。
2. 约化。限制在大圆上，极限扩散是一维的：漂移 $\tfrac1{12}\sin6\phi$，方差率 $\tfrac5{54}\sin^23\phi$。令 $\mathsf w=3\phi$（一条弧是 $0<\mathsf w<\pi$），再令 $\mathsf u=\ln\tan\tfrac{\mathsf w}2$：

   $$
   d\mathsf w=\tfrac14\sin2\mathsf w\,d\mathsf t+\sqrt{\tfrac56}\,\sin\mathsf w\,d\mathsf B,\qquad d\mathsf u=-\tfrac1{12}\tanh\mathsf u\,d\mathsf t+\sqrt{\tfrac56}\,d\mathsf B .
   $$

   在对数坐标里，这是一个方差率 $\tfrac56$ 的布朗运动，受一个朝弧的中点、大小几乎恒为 $\tfrac1{12}$ 的拉力。
3. 平稳分布。关于 $d\mathsf u$ 的平稳密度正比于 $\cosh^{-1/5}\mathsf u$，即关于 $d\phi$ 正比于 $\lvert\sin3\phi\rvert^{-4/5}$；归一化：$\int_0^\pi\sin^{-4/5}\mathsf w\,d\mathsf w=\mathrm B(\tfrac12,\tfrac1{10})\approx11.32309$。两端（顶点线）到不了（$\mathsf u\to\pm\infty$ 要无穷长的时间），所以三条弧各自不变，过程正常返。尾部：$\Pr(\lvert\mathsf u\rvert>x)\sim C_{\mathsf u}e^{-x/5}$，$C_{\mathsf u}=10\cdot2^{1/5}/\mathrm B(\tfrac12,\tfrac1{10})\approx1.0145$。换成角：到最近的顶点线的角距离小于 $\varepsilon$（弧度）的时间份额约为 $10\cdot3^{1/5}\varepsilon^{1/5}/\mathrm B(\tfrac12,\tfrac1{10})\approx1.1002\,\varepsilon^{1/5}$：$\varepsilon=10^{-3}$ 时约 $0.28$，$\varepsilon=10^{-5}$ 时约 $0.11$，$\varepsilon=10^{-8}$ 时仍约 $0.028$。这个 $\tfrac15$ 与 J.5.1 的 $\tfrac15$ 是同一个数：$2\times\tfrac1{12}\div\tfrac56$。
4. 法向增长率。过这条弧有三面镜子，法平面里有六条不变的直线（三面镜子的法向与它们在法平面里的切向），所以法向的线性化是数乘：无穷小的法向偏离不论朝哪个方向，都乘以同一个因子。记 $\nu$ 是过这条弧的一面镜子的单位法向，法向增长率的密度定义为 $\mathsf N(\phi)=\lim\mathsf L\ln\lvert\nu\cdot v\rvert$（$v$ 从镜面外趋于弧上角为 $\phi$ 的点），则

   $$
   \mathsf N(\phi)=\tfrac1{12}-\tfrac{19}{54}\sin^23\phi ,
   $$

   对三面镜子的法向，以及法平面里与它们正交的方向，结果都相同。平稳分布下 $\mathbb E\sin^23\phi=\tfrac16$，所以法向增长率是

   $$
   \tfrac1{12}-\tfrac{19}{324}=\tfrac2{81}\approx0.02469 .
   $$

   在弧的两端 $\mathsf N=\tfrac1{12}$（顶点的增长率），在中点是 $\tfrac1{12}-\tfrac{19}{54}=-\tfrac{29}{108}<0$：棱的中段把旁边的态拉回来，两端推开，平均下来推开。$\tfrac2{81}$ 不只是平均：$\mathsf L\bigl(\ln\lvert\nu\cdot v\rvert-\tfrac{19}{27}\ln\lvert\sin3\phi\rvert\bigr)$ 在弧上的极限处处是 $\tfrac2{81}$，即法向偏离乘以 $\lvert\sin3\phi\rvert^{-19/27}$ 之后，对数的漂移与位置无关。

证明。第 1 条：在大圆上，第 $a$ 行顶点标架里的分量是 $\cos(\phi-\phi_a)$ 与三个 $\pm\sin(\phi-\phi_a)/\sqrt3$，四次方之和是 $\cos^4+\tfrac13\sin^4$，化成倍角即得；$\mathsf g_a=\tfrac14\nabla\mathsf S_4^{(a)}$ 在大圆上沿切向，因为大圆被逐点固定它的子群里的反射保持。第 2 条：$\mathsf g_a$ 的切向分量是 $\tfrac14\,d\mathsf S_4^{(a)}/d\phi=-\tfrac16\sin2(\phi-\phi_a)-\tfrac16\sin4(\phi-\phi_a)$，三个 $\phi_a$ 相隔 $\tfrac\pi3$；方差率 $\tfrac59\sum_a(\cdot)^2=\tfrac5{54}\sin^23\phi$。漂移是 $d\mathsf U/d\phi$，$\mathsf U$ 在大圆上的限制由 $\mathsf S_4,\mathsf S_6$ 的倍角式求出，是 $\tfrac1{12}\sin6\phi$（大圆不变，所以 $\nabla\mathsf U$ 在其上沿切向）。$\mathsf w=3\phi$ 把漂移乘以 $3$、方差率乘以 $9$；对 $\mathsf u$ 用伊藤公式，$d\mathsf u/d\mathsf w=1/\sin\mathsf w$，$d^2\mathsf u/d\mathsf w^2=-\cos\mathsf w/\sin^2\mathsf w$，漂移是 $\tfrac12\cos\mathsf w-\tfrac5{12}\cos\mathsf w=\tfrac1{12}\cos\mathsf w=-\tfrac1{12}\tanh\mathsf u$（$\cosh\mathsf u=1/\sin\mathsf w$）。第 3 条：一维扩散的平稳密度正比于 $\exp\int2(\text{漂移})/(\text{方差率})$，即 $\exp\bigl(-\tfrac15\ln\cosh\mathsf u\bigr)$；$d\mathsf u=d\mathsf w/\sin\mathsf w$ 给出 $\sin^{-4/5}\mathsf w$。漂移有界、噪声是常数，所以 $\mathsf u$ 不在有限时间内到达 $\pm\infty$。$\cosh\mathsf u\sim\tfrac12e^{\lvert\mathsf u\rvert}$ 给出尾部常数；$\mathsf w=3\phi$ 在两端都积分 $\int_0^{3\varepsilon}\mathsf w^{-4/5}d\mathsf w=5(3\varepsilon)^{1/5}$ 给出角的份额。$\mathbb E\sin^2\mathsf w=\mathrm B(\tfrac12,\tfrac{11}{10})/\mathrm B(\tfrac12,\tfrac1{10})=\tfrac{1/10}{6/10}=\tfrac16$。第 4 条：$\mathsf N$ 由 $\mathsf L$ 的式子在镜面旁展开到 $\nu\cdot v$ 的领头阶求出，用符号计算对三面镜子的法向与切向分别核对。最后一句：弧不变，弧上法向的漂移与噪声都为零，弧又是大圆，协变黑塞沿弧的切向分量就是对弧长的二阶导数，所以只依赖 $\phi$ 的函数在弧上只受第 2 条的一维生成元作用，与 $\phi$ 在弧外怎样延拓无关；对 $\ln\cosh\mathsf u=-\ln\sin\mathsf w$，它是 $-\tfrac1{12}\tanh^2\mathsf u+\tfrac5{12}\cosh^{-2}\mathsf u=-\tfrac1{12}+\tfrac12\sin^2\mathsf w$，乘以 $\tfrac{19}{27}$ 加到 $\mathsf N$ 上，$\sin^2$ 的项抵消，余下 $\tfrac1{12}-\tfrac{19}{324}$。

## 面上：可逆的扩散与显式的平稳密度

镜族的一拍见「每一层的不变族」；这一节的模型数值用它。

**镜面上的极限扩散（手工推导）。**

1. 坐标。用「在一面镜子上看」的镜子 $\mathsf y_4=0$ 与三角形 $\mathsf K$。记

   $$
   \mathsf H=(\mathsf y_1+\mathsf y_2+\mathsf y_3)(-\mathsf y_1+\mathsf y_2+\mathsf y_3)(\mathsf y_1-\mathsf y_2+\mathsf y_3)(\mathsf y_1+\mathsf y_2-\mathsf y_3)=1-2(\mathsf y_1^4+\mathsf y_2^4+\mathsf y_3^4),
   $$

   它是以 $\mathsf y_1,\mathsf y_2,\mathsf y_3$ 为边长的三角形面积平方的十六倍（海伦公式），在 $\mathsf K$ 的边上为零；$\mathsf y_1\mathsf y_2\mathsf y_3$ 在 $\mathsf K$ 的三个角上为零。
2. 约化。限制在镜面上，极限扩散是二维的。$\mathsf A$ 限制在镜面的切平面上的行列式（对切平面的一组单位正交基）是

   $$
   \det\mathsf A=\tfrac{25}{48}\,(\mathsf y_1\mathsf y_2\mathsf y_3)^2\,\mathsf H^2 ,
   $$

   在 $\mathsf K$ 的边与角上为零。边上法向的漂移与噪声都与到边的距离同阶，所以到边的距离的对数的系数有界，过程不在有限时间内到达边；角也到不了。
3. 可逆与平稳密度。镜面上的扩散关于

   $$
   \mathsf p=\lvert\mathsf H\rvert^{-1/5}\,\lvert\mathsf y_1\mathsf y_2\mathsf y_3\rvert^{-7/5}
   $$

   （关于球面面积的密度）可逆：$\mathsf L$ 限制在镜面上等于 $\tfrac1{2\mathsf p}\operatorname{div}(\mathsf p\,\mathsf A\nabla\cdot)$。
   - （a）在 $\mathsf K$ 上 $\mathsf p$ 可积：到边的距离小于 $\varepsilon$ 的概率是 $\varepsilon^{4/5}$ 的量级，到角的距离小于 $\varepsilon$ 的概率是 $\varepsilon^{1/5}$ 的量级（又是 $\tfrac15$，与棱上第 3 条一致）。所以 $\mathsf p$ 归一之后是 $\mathsf K$ 里的扩散的平稳分布。
   - （b）在“根—顶点—顶点”三角形上同一个式子仍给出可逆的密度（那里 $\mathsf H<0$），但它不可积：在根线旁正比于 $(\mathsf y_j\mathsf y_l)^{-7/5}$（$j,l$ 是另两个下标），沿两条“根—顶点”边正比于 $s^{-7/5}$（$s$ 是到边的距离），都不可积；沿“顶点—顶点”边正比于 $s^{-1/5}$，可积。三角形内部 $\det\mathsf A\ne0$，可逆的密度的对数的梯度由漂移与 $\mathsf A$ 定出，所以可逆的密度除一个常数因子外只有这一个：内部没有可归一的可逆密度。
   - （c）“根—顶点—顶点”三角形的内部没有不变的概率分布，证明见「趋于根线」第 5 条（手工推导）。由（b）推不出这一句：那要用常返扩散的不变测度的唯一性，本页不证明也不引用。解释：$\mathsf p$ 的质量堆向“根—顶点”边与根线，与那里的态朝根走（通道）相符，也与「趋于根线」第 3、4 条相符。
4. 法向增长率。镜子的法向坐标是 $\mathsf y_4$，$\mathsf N_0=\lim\mathsf L\ln\lvert\mathsf y_4\rvert$ 在镜面上是

   $$
   \mathsf N_0=\tfrac1{12}+\tfrac7{12}\mathsf H+\tfrac5{12}\mathsf H^2-19\,(\mathsf y_1\mathsf y_2\mathsf y_3)^2 .
   $$

   例：中心 $\mathsf y_i^2=\tfrac13$ 处 $\mathsf H=\tfrac13$，$\mathsf N_0=\tfrac1{12}+\tfrac7{36}+\tfrac5{108}-\tfrac{19}{27}=-\tfrac{41}{108}$；角上 $\tfrac1{12}$；边上 $\mathsf H=0$，在角为 $\phi$ 的点 $(\mathsf y_1\mathsf y_2\mathsf y_3)^2=\tfrac1{54}\sin^23\phi$，$\mathsf N_0$ 就是棱上的 $\mathsf N(\phi)$，边的中点是 $-\tfrac{29}{108}$。$\mathsf K$ 上的法向增长率是

   $$
   \frac{\int_{\mathsf K}\mathsf N_0\,\mathsf p}{\int_{\mathsf K}\mathsf p}\approx0.0077005912 .
   $$

   由「交比」第 9 条，它等于 $\tfrac14\mathbb E\,\mathsf H=\tfrac14-\tfrac12\mathbb E(\mathsf y_1^4+\mathsf y_2^4+\mathsf y_3^4)$，所以为正；数值是数值积分，$\mathbb E\,\mathsf H$ 没有认出闭式。顺带 $\mathbb E(\mathsf y_1^4+\mathsf y_2^4+\mathsf y_3^4)\approx0.48459882$，$\mathbb E(\mathsf y_1\mathsf y_2\mathsf y_3)^2\approx0.0050421828$。

证明。第 1 条：海伦公式与 $\mathsf y_1^2+\mathsf y_2^2+\mathsf y_3^2=1$。第 2、3 条用坐标 $\mathsf y_1/\mathsf y_3,\ \mathsf y_2/\mathsf y_3$：在镜面上把 $\mathsf L$ 的漂移与协方差写成这两个比的有理函数，用符号计算核对行列式与 $\mathsf L\mathsf f=\tfrac1{2\mathsf p}\operatorname{div}(\mathsf p\mathsf A\nabla\mathsf f)$ 对一般的 $\mathsf f$ 成立（等价地，漂移的每个分量等于 $\tfrac1{2\mathsf p}\sum_j\partial_j(\mathsf p\mathsf A_{ij})$，换坐标时连同面积元一起换）。边与角：在边旁 $\mathsf H$ 与到边的距离 $s$ 同阶、另三个因子不为零，$\mathsf p\sim s^{-1/5}$；在角旁，例如 $\mathsf y_1\to0$，$\mathsf H$ 的两个因子与 $\mathsf y_1$ 同阶，$\mathsf p\sim\rho^{-2/5-7/5}$（$\rho$ 是到角的距离），乘以面积元 $\rho\,d\rho$ 积分得 $\varepsilon^{1/5}$。“根—顶点—顶点”三角形里 $\mathsf H$ 恰有一个因子为负，同样的估计给出第 3 条（b）。第 4 条：$\mathsf N_0$ 由 $\mathsf L$ 在镜面旁展开到 $\mathsf y_4$ 的领头阶求出（协变地计算，即漂移与黑塞矩阵都投影到球面的切空间），化成 $\mathsf y_i^2$ 的对称函数即得；等价写法是 $-\tfrac1{12}-e_2-19e_3+\tfrac{20}3e_2^2$，$e_2,e_3$ 是 $\mathsf y_1^2,\mathsf y_2^2,\mathsf y_3^2$ 的二次与三次初等对称函数。积分在 $\mathsf K$ 上按三个角分块，用到角的距离的对数作径向坐标消去奇性，高斯求积在二十位与三十位精度下给出相同的结果。

## 交比：一个没有噪声的坐标

前面三节一层一层地看：线、棱、面。四面体内部的态往哪里走？答案是：内部有一个不受噪声影响的坐标，它是四个平方的交比；在极限扩散里它沿每条轨道严格下降，从“顶点—顶点—顶点”面一侧走向三面“根—顶点—顶点”面一侧。由它得到三件事：四面体内部没有不变的概率分布，三维里不可逆，面的法向增长率为正。

**三个四次式（手工推导）。**

1. 四次式。每个根标架的四个根向量 $z_1,\dots,z_4$ 给出一个四次式 $4\prod_i(z_i\cdot v)$（符号任取）。对每一行 $a$，记 $\mathsf x_i$ 为 $v$ 在第 $a$ 行顶点标架里的分量，三种配对的 $(\mathsf x_i^2-\mathsf x_j^2)(\mathsf x_l^2-\mathsf x_m^2)$ 恰是三个根标架的四次式（差一个符号），所以三个四次式与行无关。由恒等式 $(\mathsf x_1^2-\mathsf x_2^2)(\mathsf x_3^2-\mathsf x_4^2)-(\mathsf x_1^2-\mathsf x_3^2)(\mathsf x_2^2-\mathsf x_4^2)+(\mathsf x_1^2-\mathsf x_4^2)(\mathsf x_2^2-\mathsf x_3^2)=0$，三个四次式适当取号后和为零，它们的比是四个平方 $\mathsf x_i^2$ 的交比。一个四次式为零的点是它那个根标架的四面镜子；三个同时为零的点恰是十六个大圆（“顶点—顶点”弧所在的大圆）。
2. 交比坐标。在四面体 $\{v_1\ge v_2\ge v_3\ge\lvert v_4\rvert\}$ 里（根线 $(e_1+e_2)/\sqrt2$），记

   $$
   \mathsf q_0=(v_1^2-v_2^2)(v_3^2-v_4^2),\qquad \mathsf q_+=(v_1^2-v_3^2)(v_2^2-v_4^2),\qquad \mathsf q_-=(v_1^2-v_4^2)(v_2^2-v_3^2),
   $$

   $\mathsf q_0$ 属于根线所在的根标架。三者都不为负，$\mathsf q_+=\mathsf q_0+\mathsf q_-$。交比坐标 $\mathsf k=\mathsf q_0/\mathsf q_+\in[0,1]$，$1-\mathsf k=\mathsf q_-/\mathsf q_+$。三面“根—顶点—顶点”面（$v_1=v_2$、$v_3=\pm v_4$）上 $\mathsf k=0$，“顶点—顶点—顶点”面（$v_2=v_3$）上 $\mathsf k=1$；$\mathsf q_+=0$ 恰在三条“顶点—顶点”棱上，那里 $\mathsf k$ 没有定义。这三条棱围成“顶点—顶点—顶点”面的边界；$\mathsf k$ 取 $0$ 与 $1$ 之间一个常数的等值面，闭包与四面体表面的交恰是这三条棱。等值面像一叠以这三条棱为共同边沿的膜：沿从根角到那个面内部一点的每条大圆弧，$\mathsf k$ 从 $0$ 严格增到 $1$，所以每个等值面与每条这样的弧恰交于一点，是那个面的一个光滑的径向图像；$\mathsf k=1$ 的一张是那个面，$\mathsf k=0$ 的一张是三面墙。用根标架坐标（$z_4$ 是这条根线，适当取另三个根向量的符号，四面体是 $\{\mathsf y_1,\mathsf y_2,\mathsf y_3\ge0,\ \mathsf y_1+\mathsf y_2+\mathsf y_3\le\mathsf y_4\}$），$\mathsf q_0=4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4$，$\mathsf q_\pm=\tfrac14\prod(\mathsf y_4\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3)$（负号个数为偶数的四个因子给 $\mathsf q_+$，为奇数的四个给 $\mathsf q_-$），所以 $0\le\mathsf q_+\le\tfrac14$，等号只在根线上。可以手验的例：$v=(4,3,2,1)/\sqrt{30}$ 时 $\mathsf q_0,\mathsf q_+,\mathsf q_-$ 是 $\tfrac{21}{900},\tfrac{96}{900},\tfrac{75}{900}$，$\mathsf k=\tfrac7{32}$。

证明。$\mathsf x_i^2-\mathsf x_j^2=2\bigl(\tfrac{\hat e_i+\hat e_j}{\sqrt2}\cdot v\bigr)\bigl(\tfrac{\hat e_i-\hat e_j}{\sqrt2}\cdot v\bigr)$；按第 $a$ 行顶点标架的一种配对 $\{i,j\}\cup\{l,m\}$，$(\hat e_i\pm\hat e_j)/\sqrt2$ 与 $(\hat e_l\pm\hat e_m)/\sqrt2$ 是一个根标架的四个根向量（「根的锥」开头），三种配对给出三个根标架。恒等式直接展开。在四面体里 $\mathsf q_+=0$ 当且仅当 $v_1=v_3$ 或 $v_2=\lvert v_4\rvert$，即 $v_1=v_2=v_3$ 或 $v_2=v_3=\lvert v_4\rvert$，正是三条“顶点—顶点”棱，那里 $\mathsf q_0=\mathsf q_-=0$。等值面：四面体的表面是那个面（$\mathsf k=1$）与三面墙（$\mathsf k=0$），表面上其余的点旁 $\mathsf k$ 连续，所以 $0$ 与 $1$ 之间的等值面只能在三条棱上碰到表面；每条棱是那个面与一面墙的公共边，在棱上任一点的任意小邻域里，在闭四面体里从面到墙连一条不碰这三条棱的路，$\mathsf k$ 沿路连续地从 $1$ 变到 $0$，取到这个常数，取到的点不在表面上。根标架坐标里的式子直接展开核对（另在两万个随机点上数值核对）。径向单调：$\mathsf k$ 是零次齐次的，在根标架坐标里取 $\mathsf y_4=1$、$\mathsf y_i=\vartheta\omega_i$（$i=1,2,3$），$\omega_i>0$，$\omega_1+\omega_2+\omega_3=1$，$0<\vartheta<1$，这是从根角到那个面内部一点的大圆弧；记 $\upsilon_i=1-2\omega_i$，则 $\mathsf q_0=4\vartheta^3\omega_1\omega_2\omega_3$，$\mathsf q_+=\tfrac14(1+\vartheta)\prod_i(1-\vartheta\upsilon_i)$，$\tfrac{d}{d\vartheta}\ln\mathsf k=\tfrac3\vartheta-\tfrac1{1+\vartheta}+\sum_i\tfrac{\upsilon_i}{1-\vartheta\upsilon_i}$。$\upsilon\mapsto\upsilon/(1-\vartheta\upsilon)$ 在 $\upsilon<1$ 上是凸的，$\upsilon_1+\upsilon_2+\upsilon_3=1$，由延森不等式末项不小于 $1/(1-\tfrac\vartheta3)$，又 $\tfrac3\vartheta>\tfrac1{1+\vartheta}$，所以导数为正；$\vartheta\to0$ 时 $\mathsf k\to0$，$\vartheta\to1$ 时 $\mathsf q_-\to0$、$\mathsf k\to1$。负号个数为偶数的四个因子的平方和是 $4(\mathsf y_1^2+\dots+\mathsf y_4^2)=4$，由算术—几何平均，乘积不超过 $1$，等号当且仅当四个因子都是 $1$，即 $\mathsf y_1=\mathsf y_2=\mathsf y_3=0$。

**从纯态出发的一拍（手工推导，对一切 $0<c<1$）。**

3. 设 $v$ 是纯态，当拍是第 $a$ 行，$\mathsf x_i$ 如上。记 $\mathsf M>\max_i\mathsf x_i^2$ 为

   $$
   \sum_i\frac{\mathsf x_i^2}{\mathsf M-\mathsf x_i^2}=\frac\eta c
   $$

   的唯一的根。一拍之后的最大本征向量是 $v'\propto\sum_i\mathsf x_i\hat e_i/(\mathsf M-\mathsf x_i^2)$。于是配对 $\{i,j\}\cup\{l,m\}$ 的四次式一拍乘以 $\mathsf R_{ij\mid lm}=(\mathsf M^2-\mathsf x_i^2\mathsf x_j^2)(\mathsf M^2-\mathsf x_l^2\mathsf x_m^2)$，再除以一个三者公共的正数；并且 $\mathsf R_{12\mid34}-\mathsf R_{13\mid24}=-\mathsf M^2(\mathsf x_1^2-\mathsf x_4^2)(\mathsf x_2^2-\mathsf x_3^2)$：两个因子之差是 $\mathsf M^2$ 乘以第三个四次式。
4. 推论。
   - $v'$ 与 $v$ 在同一个闭四面体里（「十二面镜子与九十六个四面体」第 6 条的特例）。
   - 记 $\mathsf R_+$ 为 $\mathsf q_+$ 那种配对的因子，则 $\mathsf k'=\mathsf k\,(1-\mathsf M^2\mathsf q_-/\mathsf R_+)$，$1-\mathsf k'=(1-\mathsf k)(1+\mathsf M^2\mathsf q_0/\mathsf R_+)$。所以不论当拍是哪一行、$c$ 取何值，从四面体内部的纯态出发的一拍都使 $\mathsf k$ 严格变小。
   - 展开：$\mathsf M=c/\eta+\mathsf S_4^{(a)}+O(\eta)$，$\ln(\mathsf k'/\mathsf k)=-\eta^2\mathsf q_-\bigl(1+2(1-\mathsf S_4^{(a)})\eta\bigr)+O(\eta^4)$：一阶项为零，二阶项与行无关。
   - 解释，不是定理：一阶为零的原因。新的平方正比于 $\mathsf x_i^2(1-\mathsf x_i^2/\mathsf M)^{-2}$，到 $1/\mathsf M$ 的一阶是 $\mathsf x_i^2+\tfrac2{\mathsf M}\mathsf x_i^4$。$s\mapsto s+\varepsilon s^2$ 是莫比乌斯变换 $s\mapsto s/(1-\varepsilon s)$ 的一阶部分，归一化是四个数同乘一个数，两者都保持四个数的交比，所以交比到一阶不变。

   这是从纯态出发的一拍。模型里一拍之后态不再是纯的，所以对模型的轨道这些式子不是逐拍精确的；与模型的关系见第 6 条。

证明。第 3 条：去相干之后是 $c\,vv^{\!\top}+\eta\hat D$（「一阶为什么处处抵消」）。本征方程 $(c\,vv^{\!\top}+\eta\hat D)w=\lambda w$ 给出 $w\propto(\lambda-\eta\hat D)^{-1}v$，即分量 $\mathsf x_i/(\mathsf M-\mathsf x_i^2)$，$\mathsf M=\lambda/\eta$；代回 $v\cdot w$ 得 $\mathsf M$ 的方程。左边在 $\mathsf M>\max\mathsf x_i^2$ 上从 $+\infty$ 严格降到 $0$，根唯一，对应最大本征值；$\Theta$ 不改本征向量。$\mathsf x_i'^2\propto\mathsf x_i^2/(\mathsf M-\mathsf x_i^2)^2$，通分得 $\mathsf x_i^2(\mathsf M-\mathsf x_j^2)^2-\mathsf x_j^2(\mathsf M-\mathsf x_i^2)^2=(\mathsf x_i^2-\mathsf x_j^2)(\mathsf M^2-\mathsf x_i^2\mathsf x_j^2)$，公共的分母是 $\prod_i(\mathsf M-\mathsf x_i^2)^2$ 与归一化。两个因子之差直接展开。第 4 条：每条根线 $r$ 在第 $a$ 行顶点标架里是 $(\hat e_i\pm\hat e_j)/\sqrt2$（「根的锥」第 2 条），$r\cdot v'\propto(\mathsf x_i\pm\mathsf x_j)(\mathsf M\mp\mathsf x_i\mathsf x_j)$，而 $\mathsf M>\lvert\mathsf x_i\mathsf x_j\rvert$，所以十二个 $r\cdot v$ 的符号都不变。$\mathsf k'=\mathsf k\,\mathsf R_0/\mathsf R_+$，由上面的差式 $\mathsf R_0=\mathsf R_+-\mathsf M^2\mathsf q_-$（四面体里各量的符号按 $\mathsf q_0,\mathsf q_\pm\ge0$ 取定），同理得 $1-\mathsf k'$。由 $\mathsf M$ 的方程，$1/\mathsf M+\mathsf S_4/\mathsf M^2+O(\mathsf M^{-3})=\eta/c$；$\mathsf M^2\mathsf q_-/\mathsf R_+=\mathsf q_-/\mathsf M^2+O(\mathsf M^{-4})$，展开即得。用两千组随机的纯态、行与 $c$ 与完整的一拍比较：本征向量相差不超过 $6\times10^{-15}$，$\mathsf k'$ 的式子的相对误差在舍入的量级（这一组样本里不超过 $2\times10^{-12}$），$\mathsf k$ 全部变小；三阶系数用五十位精度在 $\eta=10^{-3},10^{-4}$ 核对（`NUM`）。

**极限扩散里的交比（手工推导）。**

5. $\mathsf g_a\cdot\nabla\mathsf k=0$ 对三行成立，所以 $\mathsf A\nabla\mathsf k=0$：噪声沿 $\mathsf k$ 的等值面，在 $\mathsf A$ 的秩为二的点，$\mathsf A$ 的零方向就是 $\nabla\mathsf k$。并且

   $$
   \mathsf L\mathsf k=-\mathsf q_+\,\mathsf k(1-\mathsf k),\qquad \frac{d}{d\mathsf t}\ln\frac{\mathsf k}{1-\mathsf k}=-\mathsf q_+ ,
   $$

   后一式沿极限扩散的每条轨道成立，没有噪声项。等价地，两个四次式之比的对数的变化率是第三个四次式：$\ln(\mathsf q_0/\mathsf q_+)$、$\ln(\mathsf q_-/\mathsf q_+)$、$\ln(\mathsf q_0/\mathsf q_-)$ 的变化率依次是 $-\mathsf q_-$、$+\mathsf q_0$、$-\mathsf q_+$。
6. 与模型的关系。$\mathsf k$ 的修正函数就是它自己：$\mathsf f_\eta=\mathsf k$（「慢变量」第 4 条里的一阶项与 $\mathsf Q_a\mathsf k-\mathsf L\mathsf k$ 都为零）。对满足「慢变量」第 2 条的近纯轨道，在这个闭四面体里离十六个大圆有正距离的紧集上，逐拍（不取期望）有 $\mathsf k(v_{n+1})=\mathsf k(v_n)-\eta^2\,\mathsf q_+\mathsf k(1-\mathsf k)(v_n)+O(\eta^3)$，余项的常数只依赖那个紧集。$\mathsf k=\mathsf q_0/\mathsf q_+$ 在十六个大圆上没有定义，所以余项不是整体一致的；主项在 $\mathsf k\to0$、$\mathsf k\to1$ 与 $\mathsf q_+\to0$ 时变小，余项可以超过它，所以由此推不出模型里 $\mathsf k$ 逐拍单调（数值见「数值」的“模型里的交比”一条）。

证明。第 5 条：第 4 条的展开没有一阶项，即 $D\mathsf k\cdot\mathsf g_a=0$。沿 $\mathsf g_a$ 求导得 $D^2\mathsf k(\mathsf g_a,\mathsf g_a)+D\mathsf k\cdot(D\mathsf g_a)\mathsf g_a=0$，所以 $\mathsf Q_a\mathsf k$ 里 $\tfrac13$ 的括号为零，$\mathsf Q_a\mathsf k=D\mathsf k\cdot\mathsf h_a+\tfrac12D^2\mathsf k(\mathsf g_a,\mathsf g_a)$ 正是 $\mathsf k(v')-\mathsf k(v)$ 的 $\eta^2$ 系数，由第 4 条是 $-\mathsf q_-\mathsf k=-\mathsf q_+\mathsf k(1-\mathsf k)$，三行相同，所以 $\mathsf L\mathsf k$ 也是它。沿轨道，伊藤公式的鞅部分的二次变差是 $\nabla\mathsf k\cdot\mathsf A\nabla\mathsf k=0$，所以 $\mathsf k$ 满足常微分方程；$1-\mathsf k$ 与对数同理。另由 $\mathsf L=\nabla\mathsf U\cdot\nabla+\tfrac5{18}\sum_a\nabla^2(\mathsf g_a,\mathsf g_a)$ 直接计算：漂移项贡献 $+4\mathsf q_+\mathsf k(1-\mathsf k)$，噪声项贡献 $-5\mathsf q_+\mathsf k(1-\mathsf k)$，在十个随机点上相对误差不超过 $10^{-12}$。第 6 条：由「慢变量」第 2 条的展开对 $\mathsf k$ 作泰勒展开，一阶项为零，二阶项与行无关，就是第 5 条的 $\mathsf Q_a\mathsf k$。

**四个推论。**

7. 四面体内部没有不变的概率分布（关于极限扩散，手工推导）。由第 5 条，从内部出发，$\mathsf k(\mathsf t)$ 严格递减（内部 $\mathsf q_+\mathsf k(1-\mathsf k)>0$）。若一个不变的概率分布给内部正的质量，把它限制在内部再归一仍是不变的，在它之下 $\mathbb E\,\mathsf k(\mathsf t)$ 不随时间变，与严格递减矛盾。所以每个不变的概率分布都落在镜面上。这里用到“从内部出发留在内部”：镜面不变，且法向的漂移与噪声都与到镜面的距离同阶，到距离的对数的系数有界，有限时间内到不了（与「面上」第 2 条同样的论证）。
8. 三维里不可逆（手工推导）。若 $\mathsf L=\tfrac1{2\mathsf W}\operatorname{div}(\mathsf W\,\mathsf A\nabla\cdot)$ 对某个处处为正的光滑密度 $\mathsf W$ 成立，则由 $\mathsf A\nabla\mathsf k=0$ 得 $\mathsf L\mathsf k=0$，与第 5 条的 $\mathsf L\mathsf k<0$ 矛盾。
9. 面的法向增长率（关于极限扩散，手工推导）。在镜子 $\mathsf y_4=0$ 上（「在一面镜子上看」的坐标），另两个根标架的四次式是 $\pm\tfrac14\mathsf H$，这面镜子所属根标架的四次式是 $4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4$。由第 5 条，在镜面上

   $$
   \mathsf N_0=\tfrac14\mathsf H-\mathsf L\ln\bigl\lvert\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\bigr\rvert ,
   $$

   $\mathsf L$ 是镜面上的二维生成元。对 $\mathsf K$ 上的平稳分布 $\mathsf p$ 取平均，后一项的平均为零，所以

   $$
   \text{面的法向增长率}=\tfrac14\,\mathbb E\,\mathsf H=\tfrac14-\tfrac12\,\mathbb E(\mathsf y_1^4+\mathsf y_2^4+\mathsf y_3^4)>0 ,
   $$

   因为 $\mathsf K$ 内部 $\mathsf H>0$。代入「面上」第 4 条的数：$\tfrac14(1-2\times0.48459882)=0.00770059$，与直接的数值积分 $0.0077005912$ 相符。$\mathbb E\,\mathsf H$ 没有认出闭式。在“根—顶点—顶点”三角形上 $\tfrac14\mathsf H<0$，在分界的“顶点—顶点”弧上为零；在根线上 $\tfrac14\mathsf H=-\tfrac14$，$\ln\mathsf k$ 的变化率是 $-\tfrac14=3\times(-\tfrac1{12})$，与「稳定来自噪声」第 1 条相符（$\mathsf q_0=4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4$ 含三个横向坐标）。
10. 全景（证明见下一节）。极限扩散里，四面体内部的每条轨道都单调地从“顶点—顶点—顶点”面一侧走向三面“根—顶点—顶点”面一侧，$\ln\tfrac{\mathsf k}{1-\mathsf k}$ 的下降率 $\mathsf q_+$ 在 $0$ 与 $\tfrac14$ 之间，只在三条“顶点—顶点”棱上为零；棱的法向增长率为正（$\tfrac2{81}$），墙与“根—顶点”弧上也各有一个漂移为正的对数，所以轨道不停在棱旁、墙上或弧上，剩下的只有根线。下一节把这幅图变成证明：几乎必然 $\mathsf k\to0$，轨道趋于根线（「趋于根线」第 8 条）。

证明。第 9 条：在镜子 $\mathsf y_4=0$ 上，$\tfrac14\prod(\mathsf y_4\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3)$ 的两组因子都变成 $\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3$ 的四个乘积，即 $\pm\mathsf H$。由第 5 条，这面镜子的四次式与另一个四次式之比的对数，变化率是第三个四次式；在镜面旁，这个对数是 $\ln\lvert\mathsf y_4\rvert+\ln\lvert16\,\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\rvert$，所以 $\mathsf L\ln\lvert\mathsf y_4\rvert$ 在镜面上的极限是 $\tfrac14\mathsf H-\mathsf L\ln\lvert\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\rvert$（符号与 $\mathsf N_0$ 的式子逐点核对：例如中心处 $\tfrac14\mathsf H=\tfrac1{12}$，$\mathsf N_0=-\tfrac{41}{108}$，后一项是 $\tfrac{25}{54}$；另在六个随机点上与「面上」第 4 条的式子相差不超过 $10^{-14}$）。平均：由可逆性，$\int\mathsf p\,\mathsf L\mathsf f$ 等于向量场 $\tfrac12\mathsf p\,\mathsf A\nabla\mathsf f$ 穿出边界的通量（先在离边与角有小距离的区域上积分，再让距离趋于零）；取 $\mathsf f=\ln\lvert\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\rvert$，在边旁 $\mathsf p\sim s^{-1/5}$，$\mathsf A$ 的法向—法向分量 $\sim s^2$、法向—切向分量 $\sim s$，$\mathsf f$ 的法向导数 $\sim1/s$、切向导数有界，通量 $\sim s^{4/5}\to0$；在角旁 $\mathsf p\sim\rho^{-9/5}$，$\mathsf A\sim\rho^2$，$\nabla\mathsf f\sim1/\rho$，周长 $\sim\rho$，通量 $\sim\rho^{1/5}\to0$。$\mathsf L\mathsf f=\tfrac14\mathsf H-\mathsf N_0$ 有界，积分有意义。

## 趋于根线：不该留住轨道的层上各有一个漂移为正的对数 {#sec-klein64-root-convergence}

上一节说四面体内部的轨道从“顶点—顶点—顶点”面一侧走向三面墙。它最后是否到根线？对极限扩散，答案是几乎必然。证明不估计转移概率，只用三件事：十二个镜子形式的对数的漂移都是多项式；在每一个不该留住轨道的层上（墙、“根—顶点”弧、三条“顶点—顶点”棱旁），各有一个这种对数的组合，漂移为正；根线旁有一个小次幂是上鞅。由此极限扩散里一般的态几乎必然趋于离它最近的那条根线。这是关于极限扩散的结论。模型的最大本征向量在有限时间上收敛到极限扩散（「慢变量」第 6 条），由此得到模型的一个有限时间的结论（第 9 条）；“几乎必然趋于”是时间无界的结论，不能这样转移；对模型本身，下一节在 $\eta$ 不超过某个 $\eta_*$ 时另行证明。

本节用「交比」第 2 条的根标架坐标：四面体是 $\{\mathsf y_1,\mathsf y_2,\mathsf y_3\ge0,\ \mathsf y_1+\mathsf y_2+\mathsf y_3\le\mathsf y_4\}$，根线在 $(0,0,0,1)$，三条顶点线在 $(1,0,0,1)/\sqrt2$、$(0,1,0,1)/\sqrt2$、$(0,0,1,1)/\sqrt2$；三面“根—顶点—顶点”墙是 $\mathsf y_a=0$（$a=1,2,3$），“顶点—顶点—顶点”面是 $\mathsf y_4=\mathsf y_1+\mathsf y_2+\mathsf y_3$，“根—顶点”弧是 $\mathsf y_1,\mathsf y_2,\mathsf y_3$ 里有两个为零，“顶点—顶点”棱是 $\mathsf y_c=0,\ \mathsf y_4=\mathsf y_a+\mathsf y_b$（$\{a,b,c\}=\{1,2,3\}$）。十二个镜子形式是 $\mathsf y_1,\dots,\mathsf y_4$ 与八个 $\mathsf y_4\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3$。“链”指三条“顶点—顶点”棱连同它们的端点（三条顶点线）。对球面上的函数 $\mathsf f$，伊藤公式里 $\mathsf f(v_{\mathsf t})$ 的鞅部分的二次变差率是 $\nabla\mathsf f\cdot\mathsf A\nabla\mathsf f$，对一元函数 $\chi$ 有 $\mathsf L(\chi\circ\mathsf f)=\chi'(\mathsf f)\,\mathsf L\mathsf f+\tfrac12\chi''(\mathsf f)\,\nabla\mathsf f\cdot\mathsf A\nabla\mathsf f$（「慢变量」第 4 条的 $\mathsf L=\nabla\mathsf U\cdot\nabla+\tfrac12\operatorname{tr}(\mathsf A\nabla^2)$）。例：根线旁 $\nabla\ln\mathsf y_a\cdot\mathsf A\nabla\ln\mathsf y_a\to\tfrac56$，就是「稳定来自噪声」第 1 条的方差率。

**镜子形式的对数（手工推导，符号核对）。**

1. 对十二个镜子形式里的每一个 $\ell$，$\mathsf L\ln\lvert\ell\rvert$ 与 $\nabla\ln\lvert\ell\rvert\cdot\mathsf A\nabla\ln\lvert\ell\rvert$ 在镜面外是有理式，分母里的 $\ell$ 约掉之后在球面上是多项式，所以有界。对 $\ell=\mathsf y_1$：记 $\mathsf Y_i=\mathsf y_i^2$（球面上 $\mathsf Y_1+\mathsf Y_2+\mathsf Y_3+\mathsf Y_4=1$），$\mathsf J_1,\mathsf J_2,\mathsf J_3$ 为 $\mathsf Y_2,\mathsf Y_3,\mathsf Y_4$ 的一、二、三次初等对称多项式，则在球面上

   $$
   \mathsf L\ln\lvert\mathsf y_1\rvert=-\tfrac1{12}\bigl(9\mathsf Y_1^3\mathsf J_1-41\mathsf Y_1^2\mathsf J_1^2+100\mathsf Y_1^2\mathsf J_2+31\mathsf Y_1\mathsf J_1^3-48\mathsf Y_1\mathsf J_1\mathsf J_2-732\mathsf Y_1\mathsf J_3+\mathsf J_1^4+12\mathsf J_1^2\mathsf J_2-80\mathsf J_2^2+228\mathsf J_1\mathsf J_3\bigr),
   $$

   $$
   \nabla\ln\lvert\mathsf y_1\rvert\cdot\mathsf A\nabla\ln\lvert\mathsf y_1\rvert=\tfrac56\bigl(\mathsf Y_1^2(\mathsf J_1^2-3\mathsf J_2)-2\mathsf Y_1(\mathsf J_1^3-2\mathsf J_1\mathsf J_2-9\mathsf J_3)+\mathsf J_1^4-\mathsf J_1^2\mathsf J_2+4\mathsf J_2^2-30\mathsf J_1\mathsf J_3\bigr).
   $$

   其余十一个由对称得到：$\mathcal W$ 在十二面镜子上可迁，它的元把镜子形式送到镜子形式（差一个符号），并保持 $\mathsf L$ 与 $\mathsf A$（「十二面镜子与九十六个四面体」第 1、2 条：一拍与 $Q\in\mathcal W$ 的共轭交换，展开式各阶的系数唯一，所以 $\mathsf g_a(Qv)=Q\,\mathsf g_a(v)$、$\mathsf h_a(Qv)=Q\,\mathsf h_a(v)$）。取值：在这面镜子上的根线处，$\mathsf L\ln\lvert\ell\rvert=-\tfrac1{12}$，二次变差率 $\tfrac56$（四面体的根线在 $\mathsf y_1,\mathsf y_2,\mathsf y_3$ 三面镜子上，与「稳定来自噪声」第 1 条一致）；在这面镜子上的顶点线处是 $+\tfrac1{12}$ 与 $\tfrac56$（与那里的第 2 条一致）；在不在这面镜子上的根线与顶点线处两者都是 $0$。

   推论：每一层（四面体的内部、开的面与墙、开的弧）各自不变，从一层里出发，有限时间内到不了更低的层，因为到那面镜子的距离的对数的漂移与二次变差率都有界。

证明。单个反射固定的纯态（镜面上的纯态）的集合对每一拍不变（「十二面镜子与九十六个四面体」第 2、3 条），所以从镜面上的纯态 $v$ 出发，一拍之后的最大本征向量 $v+\eta\,\mathsf g_a+\eta^2\mathsf h_a+O(\eta^3)$ 对每个小的 $\eta$ 都在镜面上；$\ell$ 是线性的，所以 $\ell(\mathsf g_a)$ 与 $\ell(\mathsf h_a)$ 在镜面上为零；$\mathsf g_a$ 与镜面相切，沿它对 $\ell(\mathsf g_a)$ 求导，$\ell\bigl((D\mathsf g_a)\mathsf g_a\bigr)$ 在镜面上也为零。把这些量的各项乘以 $\lvert v\rvert^2$ 的适当次幂补成同次，它们是在超平面 $\ell=0$ 上为零的齐次多项式，所以被 $\ell$ 整除。取 $\mathsf f=\ln\lvert\ell\rvert-\tfrac12\ln\lvert v\rvert^2$ 代入「慢变量」第 4 条的 $\mathsf Q_a$：$D\mathsf f\cdot\mathsf h_a$ 与 $D\mathsf f\cdot(D\mathsf g_a)\mathsf g_a$ 里的 $1/\ell$，$D^2\mathsf f(\mathsf g_a,\mathsf g_a)$ 里的 $-\ell(\mathsf g_a)^2/\ell^2$，都约掉；二次变差率是 $\tfrac59\sum_a\bigl(\ell(\mathsf g_a)/\ell\bigr)^2$，同理。符号核对：在根标架坐标里由 $\mathsf g_a,\mathsf h_a,\mathsf Q_a,\mathsf A$ 直接算出 $\mathsf L\ln\lvert\mathsf y_1\rvert$ 与它的二次变差率，模去 $\sum_i\mathsf y_i^2=1$ 后与上面两式之差为零；十二个镜子形式各自算出，化成零次齐次的有理式后分母都只是 $\lvert v\rvert^8$ 乘以常数。取值直接代入；不在镜面上的不动点旁 $\ln\lvert\ell\rvert$ 光滑，而 $\mathsf g_a=\mathsf h_a=0$，所以两者都为零。推论：$\ln\lvert\ell(v_{\mathsf t})\rvert-\ln\lvert\ell(v_0)\rvert$ 是有界的漂移的积分加上二次变差率有界的鞅，在有限时间内几乎必然有限。

**链旁、墙上与弧上的函数（手工推导，符号核对）。**

2. 链旁的函数。记

   $$
   \mathsf G=\ln\mathsf q_+-\tfrac{46}{27}\ln\bigl[(\mathsf y_4-\mathsf y_1+\mathsf y_2+\mathsf y_3)(\mathsf y_4+\mathsf y_1-\mathsf y_2+\mathsf y_3)(\mathsf y_4+\mathsf y_1+\mathsf y_2-\mathsf y_3)\bigr]
   $$

   （方括号里是 $\mathsf q_-$ 除去面的因子 $\mathsf y_4-\mathsf y_1-\mathsf y_2-\mathsf y_3$ 之后的三个因子，在闭四面体里各只在一条顶点线上为零）。则 $\mathsf L\mathsf G$ 与 $\nabla\mathsf G\cdot\mathsf A\nabla\mathsf G$ 是多项式（第 1 条）；$\mathsf L\mathsf G$ 在链上处处等于 $\tfrac2{81}$（端点也是），在根线上等于 $0$；$\mathsf G$ 在闭四面体去掉链之后有上界，趋于链时趋于 $-\infty$。
3. 墙上的函数。在墙 $\mathsf y_3=0$ 上（另两面墙由 $\mathsf y_1,\mathsf y_2,\mathsf y_3$ 的置换得到），记 $\mathsf X=\mathsf y_4-\mathsf y_1-\mathsf y_2$ 与

   $$
   \mathsf V=\ln\frac{\mathsf X}{\mathsf y_1\mathsf y_2(\mathsf y_4+\mathsf y_1+\mathsf y_2)}+\tfrac8{27}\ln\bigl[\mathsf y_4(\mathsf y_4+\mathsf y_1-\mathsf y_2)(\mathsf y_4-\mathsf y_1+\mathsf y_2)\bigr].
   $$

   在这面墙的内部（$\mathsf y_1,\mathsf y_2,\mathsf X>0$），墙上的二维生成元给出

   $$
   \mathsf L\mathsf V-\tfrac2{81}=\frac{\mathsf X\,\mathsf C}{(\mathsf y_1^2+\mathsf y_2^2+\mathsf y_4^2)^4},
   $$

   $\mathsf C$ 是 $\mathsf y_1,\mathsf y_2,\mathsf y_4$ 的七次齐次多项式，在 $\mathsf y_1,\mathsf y_2,\mathsf X\ge0$ 且不全为零处为正（墙上分母是 $1$）。所以墙的内部 $\mathsf L\mathsf V>\tfrac2{81}$，趋于“顶点—顶点”棱时 $\mathsf L\mathsf V\to\tfrac2{81}$：墙上漂移的下确界正是棱的法向增长率。$\mathsf V$ 的二次变差率有界（第 1 条）。推论：从墙的内部出发，几乎必然 $\mathsf V(v_{\mathsf t})\ge\mathsf V(v_0)+\tfrac2{81}\mathsf t-o(\mathsf t)$；而 $\mathsf V\le-\ln(\mathsf y_1\mathsf y_2)+\text{常数}$，所以 $\mathsf y_1\mathsf y_2\le e^{-(2/81)\mathsf t+o(\mathsf t)}$：墙上的轨道趋于两条“根—顶点”边之并。
4. “根—顶点”弧上的函数。在弧 $\mathsf y_2=\mathsf y_3=0$ 上记 $\mathsf j=\mathsf y_1/\mathsf y_4\in(0,1)$（根线在 $\mathsf j=0$，顶点线在 $\mathsf j=1$）。弧上的一维生成元给出

   $$
   \mathsf L\ln\frac{\mathsf y_4-\mathsf y_1}{\mathsf y_1}=\frac{(1+\mathsf j)(1-5\mathsf j+17\mathsf j^2-5\mathsf j^3-4\mathsf j^4)}{12(1+\mathsf j^2)^3}\ \ge\ \frac7{3072},
   $$

   两端都是 $\tfrac1{12}$；二次变差率是 $\tfrac56(1+\mathsf j)^2/(1+\mathsf j^2)^2$，有界。推论：从开弧上出发，$\ln\tfrac{\mathsf y_4-\mathsf y_1}{\mathsf y_1}\to+\infty$，即几乎必然趋于根线。旁注：$\mathsf L\ln\mathsf y_1=-\dfrac{(1-\mathsf j^2)(1+32\mathsf j^2-9\mathsf j^4)}{12(1+\mathsf j^2)^4}$ 在开弧上处处为负：到根线的距离的对数在整条弧上漂移为负，不只在根线旁。

证明。第 2 条：$\mathsf L\mathsf G$ 是十二个 $\mathsf L\ln\lvert\ell\rvert$ 的线性组合，$\nabla\mathsf G$ 是 $\nabla\ell/\ell$ 的线性组合，由第 1 条的整除都是多项式。在棱 $\mathsf y_3=0,\ \mathsf y_4=\mathsf y_1+\mathsf y_2$ 上，$\mathsf q_+$ 的四个因子里只有 $\mathsf y_4-\mathsf y_1-\mathsf y_2+\mathsf y_3$ 为零，它是过这条棱的一面镜子的单位法向 $\nu$ 与 $v$ 的内积的两倍；其余三个因子是 $2\mathsf y_4,2\mathsf y_1,2\mathsf y_2$，方括号里的三个因子是 $2\mathsf y_2,2\mathsf y_1,2\mathsf y_4$。$\mathsf y_1,\mathsf y_2,\mathsf y_4$ 在这条棱所在的大圆上各在一条顶点线处为零，三条顶点线相隔 $60^\circ$，所以 $\mathsf y_1\mathsf y_2\mathsf y_4$ 正比于 $\sin3\phi$（$\phi$ 同「棱上」第 1 条）。于是 $\mathsf G-\ln\lvert\nu\cdot v\rvert$ 在棱旁光滑，限制在棱上是 $(1-\tfrac{46}{27})\ln\lvert\sin3\phi\rvert=-\tfrac{19}{27}\ln\lvert\sin3\phi\rvert$ 加常数；弧不变，光滑函数在弧上只受一维生成元作用（「棱上」第 4 条的证明），所以在棱上 $\mathsf L\mathsf G=\mathsf N(\phi)-\tfrac{19}{27}\mathsf L\ln\lvert\sin3\phi\rvert=\tfrac2{81}$，正是「棱上」第 4 条末尾那个式子：$\mathsf G$ 是它在整个四面体上的一个延拓。端点处由多项式的连续性。符号核对：把 $\mathsf y_3=0,\ \mathsf y_4=\mathsf y_1+\mathsf y_2$ 代入 $\mathsf L\mathsf G-\tfrac2{81}$（零次齐次的有理式，分母是 $162\lvert v\rvert^8$）得零，另两条棱由 $\mathsf y_1,\mathsf y_2,\mathsf y_3$ 的置换得到。根线旁 $\mathsf G$ 光滑，根线是不动点，所以 $\mathsf L\mathsf G=0$。上界：方括号的每个因子在闭四面体里不小于 $\mathsf y_4$ 减去某一个 $\mathsf y_a$，只在一条顶点线上为零，离顶点线远处有正的下界，而 $\mathsf q_+\le\tfrac14$（「交比」第 2 条）。在顶点线 $(1,0,0,1)/\sqrt2$ 旁记 $\mathsf Z=\mathsf y_4-\mathsf y_1$，四面体里 $\mathsf Z\ge\mathsf y_2+\mathsf y_3\ge0$；$\mathsf q_+$ 的两个在此为零的因子是 $\mathsf Z\pm(\mathsf y_2-\mathsf y_3)$，乘积不超过 $\mathsf Z^2$；方括号里在此为零的因子是 $\mathsf Z+\mathsf y_2+\mathsf y_3\in[\mathsf Z,2\mathsf Z]$；所以 $\mathsf G\le(2-\tfrac{46}{27})\ln\mathsf Z+\text{常数}=\tfrac8{27}\ln\mathsf Z+\text{常数}\to-\infty$。棱的内点旁 $\ln\mathsf q_+\to-\infty$，而方括号有正的下界。第 3 条：墙不变，所以 $\mathsf L\mathsf V$ 是第 1 条的式子的组合在 $\mathsf y_3=0$ 上的值（$\mathsf V$ 里的每个线性式是一个镜子形式在 $\mathsf y_3=0$ 上的限制，$\mathsf y_3$ 前取哪个符号结果相同），符号核对给出上式与 $\mathsf C$。$\mathsf C>0$：把 $\mathsf y_4=\mathsf y_1+\mathsf y_2+\mathsf X$ 代入，$\mathsf C$ 成为 $\mathsf y_1,\mathsf y_2,\mathsf X$ 的七次齐次多项式，三十六个单项式都出现，系数除四个外全为正；四个负的是 $-\tfrac{100}{81}\mathsf X^5\mathsf y_1\mathsf y_2$、$-\tfrac{95}{27}\mathsf X^4(\mathsf y_1^2\mathsf y_2+\mathsf y_1\mathsf y_2^2)$、$-\tfrac{1322}{81}\mathsf X^3\mathsf y_1^2\mathsf y_2^2$，分别被 $\tfrac{653}{324}\mathsf X^5(\mathsf y_1^2+\mathsf y_2^2)$、$\tfrac{1867}{162}\mathsf X^4(\mathsf y_1^3+\mathsf y_2^3)$、$\tfrac{4751}{162}\mathsf X^3(\mathsf y_1^4+\mathsf y_2^4)$ 盖过（用 $\mathsf y_1\mathsf y_2\le\tfrac12(\mathsf y_1^2+\mathsf y_2^2)$、$\mathsf y_1^2\mathsf y_2+\mathsf y_1\mathsf y_2^2\le\mathsf y_1^3+\mathsf y_2^3$、$\mathsf y_1^2\mathsf y_2^2\le\tfrac12(\mathsf y_1^4+\mathsf y_2^4)$；$\tfrac{653}{324}>\tfrac{50}{81}$，$\tfrac{1867}{162}>\tfrac{95}{27}$，$\tfrac{4751}{162}>\tfrac{661}{81}$）；纯 $\mathsf X^7$、$\mathsf y_1^7$、$\mathsf y_2^7$ 的系数是 $\tfrac{23}{162},\tfrac{140}{27},\tfrac{140}{27}$，所以 $\mathsf C$ 在 $\mathsf y_1,\mathsf y_2,\mathsf X\ge0$ 且不全为零时为正。$\mathsf V$ 的来历：在棱上 $\mathsf y_4+\mathsf y_1+\mathsf y_2=2\mathsf y_4$、$\mathsf y_4\pm(\mathsf y_1-\mathsf y_2)=2\mathsf y_1,2\mathsf y_2$，所以在棱旁 $\mathsf V$ 是 $\ln\mathsf X-(1-\tfrac8{27})\ln(\mathsf y_1\mathsf y_2\mathsf y_4)$ 加常数再加一个在棱上为零的光滑项，$1-\tfrac8{27}=\tfrac{19}{27}$：又是「棱上」第 4 条那个式子的一个延拓，这一个在两条“根—顶点”边上趋于 $+\infty$。推论：$\mathsf V(v_{\mathsf t})-\mathsf V(v_0)$ 是 $\int_0^{\mathsf t}\mathsf L\mathsf V$ 加上二次变差率有界的鞅，鞅除以 $\mathsf t$ 几乎必然趋于零；墙上 $\mathsf y_4\ge\tfrac1{\sqrt2}$，$\ln\mathsf X\le0$，$\mathsf V$ 里其余的项有上界。第 4 条：弧不变，弧上的一维生成元由第 1 条的式子在 $\mathsf y_2=\mathsf y_3=0$ 上的值给出（$\mathsf y_4-\mathsf y_1$ 是镜子形式 $\mathsf y_4-\mathsf y_1-\mathsf y_2-\mathsf y_3$ 的限制），符号核对给出上式、二次变差率与旁注的式子。下界：$0\le\mathsf j\le1$ 时 $-5\mathsf j^3-4\mathsf j^4\ge-9\mathsf j^2$，括号不小于 $1-5\mathsf j+8\mathsf j^2\ge\tfrac7{32}$（极小在 $\mathsf j=\tfrac5{16}$），$1+\mathsf j\ge1$，分母不超过 $96$；实际的最小值约 $0.0548$（在 $\mathsf j\approx0.162$）。旁注：$1+32\mathsf j^2-9\mathsf j^4>0$ 在 $[0,1]$ 上成立。推论同第 3 条。

**三层没有不变的概率分布，与一份确定的预算（手工推导）。**

5. 四面体的内部、三面墙的内部、三条“根—顶点”弧的内部都没有不变的概率分布。内部是「交比」第 7 条。墙与弧：若有，把它限制在那一层再归一仍是不变的（各层不变，第 1 条；余集是别的层之并，也不变）；从它出发的过程是平稳的，所以那一层上的函数（墙上的 $\mathsf V$、弧上的 $\ln\tfrac{\mathsf y_4-\mathsf y_1}{\mathsf y_1}$）在时刻 $\mathsf t$ 的分布不随 $\mathsf t$ 变。由第 3、4 条，从那一层的每一点出发，它都几乎必然趋于 $+\infty$，所以对每个 $K$，它不超过 $K$ 的概率随时间趋于零；这个概率又不随时间变，只能是零，而函数在那一层上处处有限，矛盾。（内部不能这样证：“$\ln\tfrac{1-\mathsf k}{\mathsf k}\to+\infty$”要等到第 8 条；内部用的是「交比」第 7 条的严格单调。）所以极限扩散在闭四面体上的每个不变的概率分布都落在根线、三条顶点线、三条“顶点—顶点”弧与“顶点—顶点—顶点”面上。「面上」第 3 条（c）引用的就是这一条。
6. 一份确定的预算。由 $\tfrac{d}{d\mathsf t}\ln(1-\mathsf k)=\mathsf q_0\ge0$（「交比」第 5 条，没有噪声项）与 $\ln(1-\mathsf k)\le0$：从内部出发的每条轨道

   $$
   \int_0^\infty\mathsf q_0(v_{\mathsf t})\,d\mathsf t=\ln\frac1{1-\mathsf k(v_0)} ,
   $$

   不依赖噪声（“$\le$”直接得到，“$=$”用到第 8 条的 $\mathsf k\to0$）。例：$v=(4,3,2,1)/\sqrt{30}$ 时 $\mathsf k=\tfrac7{32}$，积分是 $\ln\tfrac{32}{25}$。$\mathsf q_0=4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4$ 在闭四面体里只在墙上为零：轨道离开墙的“总量”是初态定下的一个有限数。

**根线旁的小次幂（手工推导）。**

7. 对 $0<\mathsf e<\tfrac15$ 与 $\mathsf y_a>0$，$\mathsf L(\mathsf y_a^{\mathsf e})=\mathsf y_a^{\mathsf e}\bigl(\mathsf e\,\mathsf L\ln\mathsf y_a+\tfrac{\mathsf e^2}2\nabla\ln\mathsf y_a\cdot\mathsf A\nabla\ln\mathsf y_a\bigr)$，括号是多项式（第 1 条），在根线上是 $-\tfrac{\mathsf e}{12}+\tfrac{5\mathsf e^2}{12}=-\tfrac{\mathsf e}{12}(1-5\mathsf e)<0$，所以在根线的一个邻域里不超过它的一半。记 $\mathsf E=\mathsf y_1^{\mathsf e}+\mathsf y_2^{\mathsf e}+\mathsf y_3^{\mathsf e}$，在这个邻域里 $\mathsf L\mathsf E\le-\tfrac{\mathsf e}{24}(1-5\mathsf e)\,\mathsf E$（为零的 $\mathsf y_a$ 保持为零，不计入）。取 $\varepsilon'$ 小到闭四面体里的 $\{\mathsf E<\varepsilon'\}$ 落在这个邻域里。从 $\mathsf E\le\varepsilon<\varepsilon'$ 出发，在走出 $\{\mathsf E<\varepsilon'\}$ 之前 $\mathsf E$ 是非负上鞅，所以走出去的概率不超过 $\varepsilon/\varepsilon'$；不走出去时 $e^{\mathsf e(1-5\mathsf e)\mathsf t/24}\,\mathsf E$ 是非负上鞅，几乎必然有界，所以 $\mathsf E\to0$，即趋于根线（用到非负上鞅的极大不等式与收敛定理：文献结果，未在本书形式化）。这里的 $\tfrac15$ 就是 J.5.1 的通道指数与「读法」的“三个 $\tfrac15$”：$2\times\tfrac1{12}\div\tfrac56$。$\mathsf e\ge\tfrac15$ 时括号在根线上不为负，这个论证失效：线性化里 $\mathbb E\,\mathsf y_a^{\mathsf e}$ 不衰减，而典型的 $\mathsf y_a$ 仍按 $-\tfrac1{12}$ 的指数衰减（平均与典型之差，「稳定来自噪声」第 4 条与 J.5.1）。

**结论（关于极限扩散，手工推导）。**

8. 从四面体的内部、一面墙的内部或一条“根—顶点”弧的内部的任一点出发，几乎必然：
   - $v_{\mathsf t}$ 趋于这个四面体的根线，也就是离初态最近的那条根线（四面体在这条根线的八面体胞里，「十二面镜子与九十六个四面体」第 5 条）；极限由初态决定，不依赖噪声；
   - 对初态里不为零的每个 $\mathsf y_a$（$a=1,2,3$），$\tfrac1{\mathsf t}\ln\mathsf y_a(v_{\mathsf t})\to-\tfrac1{12}$；从内部出发时 $\tfrac1{\mathsf t}\ln\mathsf k(v_{\mathsf t})\to-\tfrac14$；
   - 第 6 条的等式成立。

   从面的内部、“顶点—顶点”弧或顶点线出发的轨道留在那一层（「面上」「棱上」）。所以对极限扩散，球面上十二面镜子之外的每一个纯态（勒贝格测度下几乎所有的纯态）几乎必然趋于离它最近的根线。

证明。用到的一般事实（文献结果，未在本书形式化）：伊藤公式；强马氏性；二次变差率有界的连续鞅除以时间几乎必然趋于零；系数光滑的随机微分方程的解对初值光滑，且 $\mathbb E_v\mathsf f(v_{\mathsf t})$ 满足向后方程。状态空间是紧流形，系数是多项式，这些前提都满足。（i）占位测度。对闭四面体的子集 $S$，记 $\mathsf O_{\mathsf t}(S)$ 为到时刻 $\mathsf t$ 为止轨道在 $S$ 里停留的时间所占的比例；$\mathsf O_{\mathsf t}$ 是闭四面体上的概率测度。对球面上每个光滑的偶函数 $\mathsf f$，$\mathsf f(v_{\mathsf t})-\mathsf f(v_0)-\int_0^{\mathsf t}\mathsf L\mathsf f(v_{\mathsf t'})\,d\mathsf t'$ 是二次变差率有界的鞅，除以 $\mathsf t$ 几乎必然趋于零，所以 $\int\mathsf L\mathsf f\,d\mathsf O_{\mathsf t}\to0$。对 $C^2$ 里稠密的可数个 $\mathsf f$ 同时成立，于是几乎必然地，$\mathsf O_{\mathsf t}$ 的每个极限点 $\mathsf O_\infty$（闭四面体紧，极限点存在）对一切光滑的 $\mathsf f$ 满足 $\int\mathsf L\mathsf f\,d\mathsf O_\infty=0$。$\mathsf O_\infty$ 因此是不变的：$\mathsf L$ 的系数是多项式，对光滑的 $\mathsf f$，$v\mapsto\mathbb E_v\mathsf f(v_{\mathsf t_1})$ 仍光滑（随机流对初值光滑），它对 $\mathsf t_1$ 的导数是 $\mathsf L$ 作用在它上面，所以 $\int\mathbb E_v\mathsf f(v_{\mathsf t_1})\,d\mathsf O_\infty(v)$ 不随 $\mathsf t_1$ 变。（ii）从内部出发时，$\mathsf O_\infty$ 落在三面闭的墙上：由第 6 条的“$\le$”，$\int\mathsf q_0\,d\mathsf O_{\mathsf t}\le\tfrac1{\mathsf t}\ln\tfrac1{1-\mathsf k(v_0)}\to0$，$\mathsf q_0$ 连续、在闭四面体里只在墙上为零。从墙或弧出发时这一步不需要（轨道留在闭的墙或闭的弧上）。（iii）由第 5 条，$\mathsf O_\infty$ 在三面墙的内部与三条“根—顶点”弧的内部没有质量（$\mathsf O_\infty$ 限制在不变的层上仍是不变的），所以它落在根线与链上。（iv）链上没有质量：$\mathsf G(v_{\mathsf t})=\mathsf G(v_0)+\int_0^{\mathsf t}\mathsf L\mathsf G+(\text{鞅})$，轨道不碰链（第 1 条的推论），鞅的二次变差率有界（第 2 条），$\mathsf G$ 有上界，所以 $\int\mathsf L\mathsf G\,d\mathsf O_{\mathsf t}=\tfrac1{\mathsf t}\bigl(\mathsf G(v_{\mathsf t})-\mathsf G(v_0)-\text{鞅}\bigr)$ 的上极限不超过零；$\mathsf L\mathsf G$ 在闭四面体上连续，于是 $\int\mathsf L\mathsf G\,d\mathsf O_\infty\le0$。而 $\mathsf L\mathsf G$ 在根线上是 $0$、在链上是 $\tfrac2{81}$，所以 $\tfrac2{81}\mathsf O_\infty(\text{链})\le0$。从墙出发时把 $\mathsf G$ 限制在墙上，论证相同；从“根—顶点”弧出发时直接用第 4 条。（v）所以 $\mathsf O_{\mathsf t}$ 趋于集中在根线上的单位质量：轨道在根线的任一邻域之外停留的时间所占的比例趋于零，特别地它进入每一个邻域。由第 7 条与强马氏性，进入 $\{\mathsf E\le\varepsilon\}$ 之后不再离开 $\{\mathsf E<\varepsilon'\}$ 并趋于根线的条件概率不小于 $1-\varepsilon/\varepsilon'$；$\varepsilon$ 任意小，所以几乎必然趋于根线。离初态最近：四面体里 $\mathsf y_4\ge\mathsf y_1+\mathsf y_2+\mathsf y_3$，所以 $\mathsf y_4$ 不小于每个 $\mathsf y_a$ 与八个 $\tfrac12\lvert\mathsf y_4\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3\rvert$（$v$ 与十二条根线的重叠），在内部、墙的内部与弧的内部严格大于。（vi）速率：$\ln\mathsf y_a(v_{\mathsf t})=\ln\mathsf y_a(v_0)+\int_0^{\mathsf t}\mathsf L\ln\mathsf y_a+(\text{鞅})$，被积函数趋于根线上的值 $-\tfrac1{12}$，鞅除以 $\mathsf t$ 趋于零。$\ln\mathsf k=\ln\mathsf q_0-\ln\mathsf q_+$，$\mathsf q_+\to\tfrac14$，$\mathsf q_0=4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4$，得 $3\times(-\tfrac1{12})=-\tfrac14$，与「交比」第 9 条末尾一致。

**模型里的有限时间结论（手工推导）。**

9. 任给 $\mathsf r>0$、$\delta>0$ 与一个开四面体里的紧集 $\mathsf D$，存在 $\mathsf t_*$ 与 $0<\eta_1\le\eta_0$，使 $0<\eta<\eta_1$ 时，从 $\mathsf D$ 里的任一纯态出发（行的链的初始行任意），模型第 $\lfloor\mathsf t_*/\eta^2\rfloor$ 拍的最大本征向量以不小于 $1-\delta$ 的概率落在这个四面体的根线的 $\mathsf r$ 邻域里（到根线的距离小于 $\mathsf r$）。

   这条结论没有说的事：它不说第 $\lfloor\mathsf t_*/\eta^2\rfloor$ 拍之后态留在根线旁，也不说对固定的 $\eta$ 概率为一；$\mathsf t_*$ 依赖于 $\mathsf r,\delta,\mathsf D$，本页没有估计它。它与下一节的关系：$\eta$ 不超过某个 $\eta_*$ 时，模型里从纯态出发几乎必然趋于根标架由下一节另行证明（「回到模型」第 7 条），那里的吸引邻域对 $\eta$ 一致；本条给出的是极限扩散的时间尺度上的有限时间版本，下一节没有给出到达根标架旁所需的拍数。

证明。除第 6、8 条证明开头列出的一般事实外，还用到：依分布收敛时，开集的概率的下极限不小于极限的概率（文献结果，未在本书形式化）。（a）极限扩散的一致时刻。在整个球面上记 $\tilde{\mathsf E}=\lvert\mathsf y_1\rvert^{\mathsf e}+\lvert\mathsf y_2\rvert^{\mathsf e}+\lvert\mathsf y_3\rvert^{\mathsf e}$，它是球面上连续的偶函数，在闭四面体上就是第 7 条的 $\mathsf E$；从四面体内部出发的轨道不出内部，所以“$\tilde{\mathsf E}$ 小于某数”与“$\mathsf E$ 小于某数”的概率相同。把第 7 条的 $\varepsilon'$ 再取小，使 $\{\tilde{\mathsf E}<\varepsilon'\}$ 落在根线的 $\mathsf r$ 邻域里，取 $\varepsilon=\tfrac\delta4\varepsilon'$。对 $\mathsf D$ 里的每个初态，由第 8 条，存在时刻使极限扩散在开集 $\{\tilde{\mathsf E}<\varepsilon\}$ 里的概率大于 $1-\tfrac\delta4$；极限扩散的分布对初态连续（解对初值光滑），开集的概率对初态下半连续，所以在这个初态的一个邻域里（邻域取在开四面体里），同一时刻仍大于 $1-\tfrac\delta4$。$\mathsf D$ 紧，被有限个这样的邻域盖住，记它们的时刻为 $\mathsf t_1,\dots,\mathsf t_k$，$\mathsf t_*=\max_i\mathsf t_i$。从第 $i$ 个邻域里出发，$\mathsf t_i$ 时刻在 $\{\mathsf E<\varepsilon\}$ 里的概率大于 $1-\tfrac\delta4$；由马氏性与第 7 条，此后走出 $\{\mathsf E<\varepsilon'\}$ 的概率不超过 $\varepsilon/\varepsilon'=\tfrac\delta4$；合起来，$\mathsf t_*$ 时刻在 $\{\mathsf E<\varepsilon'\}$ 里、从而在根线的 $\mathsf r$ 邻域里的概率不小于 $1-\tfrac\delta2$。（b）回到模型。若结论不成立，有 $\eta_j\to0$ 与 $\mathsf D$ 里的初态 $v_0^{(j)}$（及初始行）使概率小于 $1-\delta$；取子列使 $v_0^{(j)}\to v_0\in\mathsf D$。由「慢变量」第 6 条，过程依分布收敛到从 $v_0$ 出发的极限扩散，极限的轨道连续，所以 $\mathsf t_*$ 时刻的位置依分布收敛；根线的 $\mathsf r$ 邻域是开集，概率的下极限不小于极限扩散的概率，即不小于 $1-\tfrac\delta2$，矛盾。

## 回到模型：去相干很弱时几乎必然趋于根标架 {#sec-klein64-model-root-attraction}

上一节的几乎必然收敛是关于极限扩散的。对模型本身（固定的 $\eta$，完整的混合态一拍），同样的结论在 $\eta$ 不超过某个 $\eta_*>0$ 时成立：从镜面之外的纯态出发，几乎必然，最大本征向量趋于离它最近的根线，态趋于在这条根线所在的根标架上对角的族，到根线的距离的对数平均每拍恰好下降 $\gamma_c=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+O(\eta^4)$，即 J.5 根标架旁的那个常数（第 7、8 条）。证明照抄上一节的（i）到（vi），把伊藤公式换成「慢变量」第 4 条那样的一拍展开，每个漂移多一个 $O(\eta)$ 的误差；新的是两条：一是混合态里杂质关于每面镜子的奇部跟着最大本征向量走，不超过最大本征向量到这面镜子的距离的常数倍，这个性质对每一拍不变（第 1 条）；二是镜子形式的对数在模型里一拍的增量展开到 $\eta^2$ 阶，余项与态离镜面多近无关（第 2 条），它要用到第一条。速率另用一步（第 8 条）：根线与另一个根向量之间的非对角元一拍乘以 J.5 根标架上的较大乘子（在态自己的对角部分取值），差一个可和的相对误差，态的对角部分又与根标架上的轨道同步，所以 J.5 算出的 $\gamma_c$ 就是这里的速率。$\eta_*$ 是各条里“$\eta$ 足够小”的最小者，来自若干光滑映射在紧集上的李普希茨常数，本页没有估计它。

**杂质跟着最大本征向量走（手工推导）。**

1. 区域 $\mathcal D$。设 $0<\eta\le\eta_0$，态 $\tau$ 的最大本征值 $\lambda\ge1-\eta^2$，最大本征向量是 $v$。写 $\tau=\lambda vv^{\!\top}+\eta^2\Upsilon$（「慢变量」第 2 条证明里的 $\sigma$ 就是 $\eta^2\Upsilon$），则 $\Upsilon\succeq0$，$\Upsilon v=0$，$\operatorname{Tr}\Upsilon=(1-\lambda)/\eta^2\le1$。对常数 $C_{\mathcal D}>0$，记 $\mathcal D$ 为这样的态里，对十二个根向量 $r$（每条根线取一个）都满足 $\lVert\Upsilon-s_r\Upsilon s_r\rVert\le C_{\mathcal D}\lvert r\cdot v\rvert$ 的那些（$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数，$s_r$ 同「十二面镜子与九十六个四面体」第 1 条）；纯态都在 $\mathcal D$ 里。则有 $C_{\mathcal D}$ 使 $\eta$ 足够小时：$\mathcal D$ 对每一种当拍的行映进自身；对 $\mathcal D$ 里的态与每个 $r$，记 $v'$ 为一拍之后的最大本征向量（取与 $v$ 同侧），$r\cdot v=0$ 时 $r\cdot v'=0$，否则 $\lvert r\cdot v'/r\cdot v-1\rvert\le C\eta$（$C$ 与 $\eta$、态无关）。所以 $\mathcal D$ 里的态的最大本征向量所在的层（四面体的内部，墙与面的内部，两种弧的内部，根线，顶点线）对每一拍不变，十二个 $r\cdot v$ 的符号也不变。
2. 镜子形式的对数，一拍。对 $\mathcal D$ 里的态、当拍的行 $a$ 与 $\ell(v)\ne0$ 的镜子形式 $\ell$（「趋于根线」的十二个之一，它是 $r\cdot v$ 的一倍或两倍），

   $$
   \ln\lvert\ell(v')\rvert-\ln\lvert\ell(v)\rvert=\eta\,\frac{\ell(\mathsf g_a)}{\ell}+\eta^2\Bigl(\frac{\ell(\mathsf h_a)}{\ell}-\frac12\Bigl(\frac{\ell(\mathsf g_a)}{\ell}\Bigr)^2\Bigr)+O(\eta^3),
   $$

   右边在 $v$ 取值，两个分式是球面上的多项式（「趋于根线」第 1 条的整除），余项的常数与 $v$ 离镜面多近无关，也与 $a$、$\Upsilon$ 无关。在四面体的根线 $(0,0,0,1)$ 上（「趋于根线」的根标架坐标），对 $\ell=\mathsf y_i$（$i=1,2,3$）与当拍的行 $b$：$\eta$ 的系数在 $b=i$ 时是 $1$、否则是 $-\tfrac12$；$\eta^2$ 的系数在 $b=i$ 时是 $\tfrac12$、否则是 $-\tfrac38$；三行平均分别是 $0$ 与 $-\tfrac1{12}$，后者就是 $\mathsf L\ln\lvert\mathsf y_i\rvert$ 在根线上的值。
3. 生成元的展开。设 $\mathsf f$ 是十二个 $\ln\lvert\ell\rvert$ 的实系数线性组合加上一个光滑的偶函数，$\mathsf f_\eta$ 按「慢变量」第 4 条的同一个式子定义（$D\mathsf f\cdot\mathsf g_a$、$\mathsf Q_a\mathsf f$、$\mathsf L\mathsf f$ 在 $\mathsf f$ 有定义处都是多项式加光滑函数）。沿 $\mathcal D$ 里的轨道，在 $\mathsf f$ 用到的镜子形式都不为零的层上，

   $$
   \mathbb E\bigl[\mathsf f_\eta(v_{n+1},a_{n+1})\mid\tau_n,a_n\bigr]=\mathsf f_\eta(v_n,a_n)+\eta^2\,\mathsf L\mathsf f(v_n)+O(\eta^3),
   $$

   余项一致，$\mathsf f_\eta$ 一拍的增量不超过 $C\eta$。对小次幂 $\mathsf E_\ell=\lvert\ell\rvert^{\mathsf e}$（$\mathsf e>0$），同样定义的 $\mathsf E_{\ell,\eta}=\mathsf E_\ell\,(1+O(\eta))$ 满足

   $$
   \mathbb E\bigl[\mathsf E_{\ell,\eta}(v_{n+1},a_{n+1})\mid\tau_n,a_n\bigr]=\mathsf E_{\ell,\eta}(v_n,a_n)+\eta^2\,\mathsf E_\ell(v_n)\Bigl(\mathsf e\,\mathsf L\ln\lvert\ell\rvert+\frac{\mathsf e^2}2\nabla\ln\lvert\ell\rvert\cdot\mathsf A\nabla\ln\lvert\ell\rvert+O(\eta)\Bigr),
   $$

   括号在 $v_n$ 取值，余项是相对的（带因子 $\mathsf E_\ell(v_n)$），常数与离镜面多近无关。

证明。第 1 条。去相干之后 $E_a\tau=\lambda E_a(vv^{\!\top})+\eta^2E_a\Upsilon$，$E_a(vv^{\!\top})=c\,vv^{\!\top}+\eta\hat D$（「一阶为什么处处抵消」），除以 $c\lambda$ 得 $vv^{\!\top}+\tfrac\eta c\hat D+\tfrac{\eta^2}{c\lambda}E_a\Upsilon$；$\Theta$ 不改本征向量。把 $v$ 换成 $v/\lvert v\rvert$、$\Upsilon$ 换成 $\Pi\Upsilon\Pi$（$\Pi=I-vv^{\!\top}/\lvert v\rvert^2$），这个式子对 $\tfrac{\sqrt3}2\le\lvert v\rvert\le1$、半正定且迹不超过一的一切 $\Upsilon$ 与 $0\le\eta\le\eta_0$ 有定义（这个集合是紧的），在原来的态上不变，并且对 $Q\in\mathcal W$ 等变（「十二面镜子与九十六个四面体」第 2 条）。$\eta$ 小时最大本征值单重、与其余的相距接近一，所以 $v'$ 是 $(v,\Upsilon,\eta)$ 的光滑函数，$\eta=0$ 时是 $v/\lvert v\rvert$。$\Pi\Upsilon\Pi$ 作用在 $v$ 上为零，而前两项的最大本征向量与 $v$ 只差 $O(\eta)$，所以杂质对 $v'$ 的贡献从 $\eta^3$ 起（同「慢变量」第 2 条的证明）：在原来的态上 $v'=v+\eta\mathsf g_a+\eta^2\mathsf h_a+\eta^3(\cdots)$，括号在延拓的定义域上是 $(v'-v/\lvert v\rvert-\eta\mathsf g_a-\eta^2\mathsf h_a)/\eta^3$（$\mathsf g_a,\mathsf h_a$ 在 $v/\lvert v\rvert$ 取值），是 $(v,\Upsilon,\eta)$ 的光滑等变函数。一拍之后 $\Upsilon'=\Pi'\tau'\Pi'/\eta^2$，$\Pi'=I-v'v'^{\!\top}$；$E_a\tau$ 与 $v'v'^{\!\top}$ 交换，所以 $\Pi'\tau'\Pi'=(\Pi'E_a\tau\Pi')^2/\operatorname{Tr}(E_a\tau)^2$。$\Pi'v$ 光滑且在 $\eta=0$ 时为零，所以是 $\eta$ 乘以一个光滑函数，$\Pi'E_a\tau\Pi'$ 是 $\eta$ 乘以一个光滑矩阵，后者在 $\eta=0$ 时是 $(I-vv^{\!\top})\hat D(I-vv^{\!\top})$，不含 $\Upsilon$（旧的杂质被平方压掉）。于是 $\Upsilon'$ 是只依赖 $v$ 的一项加上 $\eta$ 乘以 $(v,\Upsilon,\eta)$ 的光滑函数，也等变；$\operatorname{Tr}\Upsilon'\le1$ 与 $\lambda'\ge1-\eta^2$ 就是「慢变量」第 2 条。镜面：取 $r$，$s=s_r$，$sv=v-2(r\cdot v)r$。对任何向量 $u$，$r\cdot u=\tfrac12r\cdot(u-su)$；由等变，$s(v'-v)$ 是从 $(sv,s\Upsilon s)$ 出发的一拍的位移，所以 $r\cdot v'-r\cdot v$ 是 $\tfrac\eta2r$ 与光滑函数 $(v'-v/\lvert v\rvert)/\eta$ 在 $(v,\Upsilon)$、$(sv,s\Upsilon s)$ 两点之差的内积（两端点上 $\lvert v\rvert=1$）。$\lvert r\cdot v\rvert\le\tfrac12$ 时，连接两点的线段上 $\lvert v\rvert\ge\tfrac{\sqrt3}2$（中点是 $v-(r\cdot v)r$），$\Upsilon$ 仍半正定、迹不超过一，两点相距不超过 $(2+C_{\mathcal D})\lvert r\cdot v\rvert$，由紧集上的李普希茨性 $\lvert r\cdot v'-r\cdot v\rvert\le C\eta\lvert r\cdot v\rvert$；$\lvert r\cdot v\rvert>\tfrac12$ 时 $\lvert v'-v\rvert\le C\eta$ 已给出同样的界。同理 $\Upsilon'-s\Upsilon's$ 是 $\Upsilon'$ 在两点之差：只依赖 $v$ 的那一项给出不超过它的李普希茨常数乘以 $2\lvert r\cdot v\rvert$，其余的不超过 $C\eta(2+C_{\mathcal D})\lvert r\cdot v\rvert$；$\lvert r\cdot v\rvert>\tfrac12$ 时 $\lVert\Upsilon'-s\Upsilon's\rVert\le2$，而 $\lvert r\cdot v'\rvert\ge\tfrac14$。取 $C_{\mathcal D}$ 为那个李普希茨常数的四倍与 $8$ 中的较大者，$\eta$ 足够小时 $\lVert\Upsilon'-s\Upsilon's\rVert\le C_{\mathcal D}\lvert r\cdot v'\rvert$。$r\cdot v=0$ 时 $sv=v$、$s\Upsilon s=\Upsilon$，由等变 $sv'=v'$、$s\Upsilon's=\Upsilon'$。第 2 条：同理 $r$ 与上面那个 $\eta^3$ 的余项的内积不超过 $C\lvert r\cdot v\rvert$；$\ell(\mathsf g_a)$、$\ell(\mathsf h_a)$ 被 $\ell$ 整除，所以 $\ell(v')=\ell(v)\bigl(1+\eta\,\ell(\mathsf g_a)/\ell+\eta^2\,\ell(\mathsf h_a)/\ell+O(\eta^3)\bigr)$，$O(\eta^3)$ 一致；取对数，$\ln(1+x)$ 在 $\lvert x\rvert\le C\eta$ 上的展开一致。根线上的值是两个多项式在 $(0,0,0,1)$ 的值，直接代入（另用五十位精度从根线旁的随机方向核对）。第 3 条：与「慢变量」第 4 条的证明相同，只把 $\mathsf f$ 自身的泰勒展开换成第 2 条。把 $\ln\lvert\ell\rvert$ 按零次齐次延拓成 $\ln\lvert\ell\rvert-\tfrac12\ln\lvert v\rvert^2$；由 $v\cdot\mathsf g_a=0$ 与 $v\cdot\mathsf h_a=-\tfrac12\lvert\mathsf g_a\rvert^2$（$v'$ 是单位向量），$D\mathsf f\cdot\mathsf g_a$ 与 $D\mathsf f\cdot\mathsf h_a+\tfrac12D^2\mathsf f(\mathsf g_a,\mathsf g_a)$ 恰是第 2 条的两个系数；那里其余用到的只是 $D\mathsf f\cdot\mathsf g_a$ 与 $\mathsf Q_a\mathsf f-\mathsf L\mathsf f$ 一拍的变化为 $O(\eta)$，它们是多项式加光滑函数。小次幂：$\mathsf E_\ell(v')/\mathsf E_\ell(v)=\exp\bigl(\mathsf e(\ln\lvert\ell(v')\rvert-\ln\lvert\ell(v)\rvert)\bigr)$，与 $\mathsf e\ln\lvert\ell\rvert$ 的展开相比 $\eta^2$ 阶多出 $\tfrac12\mathsf e^2(\ell(\mathsf g_a)/\ell)^2$；按「慢变量」第 4 条的式子，$\mathsf Q_a\mathsf E_\ell=\mathsf E_\ell\bigl(\mathsf e\,\mathsf Q_a\ln\lvert\ell\rvert+(\tfrac12+\tfrac13)\mathsf e^2(\ell(\mathsf g_a)/\ell)^2\bigr)$，$\mathsf E_{\ell,\eta}=\mathsf E_\ell\bigl(1+\tfrac13\eta\,\mathsf e\,\ell(\mathsf g_a)/\ell+\tfrac13\eta^2(\mathsf Q_a\mathsf E_\ell-\mathsf L\mathsf E_\ell)/\mathsf E_\ell\bigr)$。照那里的证明逐项平均，所有项都带因子 $\mathsf E_\ell(v_n)$，二阶系数是 $\mathsf L\mathsf E_\ell/\mathsf E_\ell=\mathsf e\,\mathsf L\ln\lvert\ell\rvert+\tfrac5{18}\mathsf e^2\sum_a(\ell(\mathsf g_a)/\ell)^2$：$\tfrac12$ 来自同一拍的二阶项，$\tfrac13$ 来自相隔若干拍的两个一阶位移的相关（同第 4 条），而 $\tfrac5{18}\sum_a(\ell(\mathsf g_a)/\ell)^2=\tfrac12\nabla\ln\lvert\ell\rvert\cdot\mathsf A\nabla\ln\lvert\ell\rvert$。

**层上与轨道上（手工推导）。**

4. 状态空间取 $\mathcal D$ 里最大本征向量在一个闭四面体里的态连同当拍的行：由第 1 条它对每一拍不变；它是紧的（$\lambda\ge1-\eta^2>\tfrac12$ 时最大本征向量连续地依赖于态）；一拍的转移连续。根标架坐标、$\mathsf G$、$\mathsf V$ 与“链”同「趋于根线」。$\eta$ 足够小时：
   - 四面体的内部、一面墙的内部、一条“根—顶点”弧的内部（各连同三行）上都没有不变的概率分布；
   - “顶点—顶点—顶点”面的内部上的每个不变的概率分布 $\mu$ 满足 $\int\mathsf q_0\,d\mu\ge$ 一个与 $\eta$ 无关的正数。
5. 从四面体的内部、一面墙的内部或一条“根—顶点”弧的内部的 $\mathcal D$ 里的态出发（行的链的初始行任意），几乎必然，占位测度 $\mathsf O_n$（前 $n$ 拍里状态落在一个集合里的拍数所占的比例）的每个极限点给“最大本征向量在根线上”这一层的质量不小于 $1-C\eta$。

证明。用到的一般事实（文献结果，未在本书形式化）：紧度量空间上转移连续的马尔可夫链，几乎必然地，占位测度的每个极限点都是不变的概率分布；增量有界的鞅除以拍数几乎必然趋于零。一个等式：若 $\mu$ 是某一层上的不变概率分布，$\mathsf f$ 是第 3 条那一类、在这一层上处处有限的函数，则 $\int\bigl(\mathbb E[\mathsf f_\eta(v_1,a_1)\mid\tau_0,a_0]-\mathsf f_\eta(v_0,a_0)\bigr)\,d\mu=0$，所以由第 3 条 $\lvert\int\mathsf L\mathsf f\,d\mu\rvert\le C\eta$。理由：截断 $x\mapsto\max\{\min\{x,M\},-M\}$ 是 1-李普希茨的，截断后的 $\mathsf f_\eta$ 一拍的增量仍不超过 $C\eta$，由平稳性它的期望增量为零；$M\to\infty$ 时逐点收敛（一拍不出这一层），由控制收敛即得。第 4 条第一项。墙 $\mathsf y_3=0$：取 $\mathsf f=\mathsf V$，其中 $\mathsf X$ 取 $\mathsf y_4-\mathsf y_1-\mathsf y_2+\mathsf y_3$ 或 $\mathsf y_4-\mathsf y_1-\mathsf y_2-\mathsf y_3$ 都可以（两者由过这面墙的反射互换，在墙上相同），$\mathsf V$ 里每个线性式是一个在墙的内部不为零的镜子形式；墙不变，所以 $\mathsf L\mathsf V$ 在墙上就是「趋于根线」第 3 条的值（那里的证明：它是第 1 条的式子的组合在墙上的值，$\mathsf X$ 里 $\mathsf y_3$ 前取哪个符号结果相同），大于 $\tfrac2{81}$，矛盾。弧：取 $\ln\bigl((\mathsf y_4-\mathsf y_1-\mathsf y_2-\mathsf y_3)/\mathsf y_1\bigr)$，在弧上漂移不小于 $\tfrac7{3072}$（那里第 4 条），矛盾。内部：取 $\mathsf f=\ln\tfrac{\mathsf k}{1-\mathsf k}=\ln\mathsf q_0-\ln\mathsf q_-$，$\mathsf L\mathsf f=-\mathsf q_+$（「交比」第 5 条），得 $\int\mathsf q_+\,d\mu\le C\eta$。取链的一个邻域，在里面 $\mathsf L\mathsf G\ge\tfrac1{81}$（$\mathsf L\mathsf G$ 是多项式，在链上等于 $\tfrac2{81}$）；$\mathsf q_+$ 只在链上为零，在邻域之外有正的下界，所以 $\mu$ 在邻域之外的质量不超过 $C\eta$；再取 $\mathsf f=\mathsf G$（内部有限），$\int\mathsf L\mathsf G\,d\mu\ge\tfrac1{81}-C\eta$，与 $\lvert\int\mathsf L\mathsf G\,d\mu\rvert\le C\eta$ 矛盾。第 4 条第二项。面的内部（$\mathsf y_4=\mathsf y_1+\mathsf y_2+\mathsf y_3$，$\mathsf y_1,\mathsf y_2,\mathsf y_3>0$）上 $\mathsf q_+=\mathsf q_0=4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4>0$，$\mathsf G$ 的方括号里的三个因子是 $2(\mathsf y_2+\mathsf y_3)$、$2(\mathsf y_1+\mathsf y_3)$、$2(\mathsf y_1+\mathsf y_2)$，所以 $\mathsf G$ 有限，$\lvert\int\mathsf L\mathsf G\,d\mu\rvert\le C\eta$；于是 $\mu$ 在上面那个邻域之外的质量不小于 $(\tfrac1{81}-C\eta)/(\tfrac1{81}+\max\lvert\mathsf L\mathsf G\rvert)$，而面上在这个邻域之外 $\mathsf q_0$ 有正的下界（面上 $\mathsf q_0$ 只在面的边界，即链上，为零）。第 5 条。沿轨道的两个不等式：从内部出发，$\mathsf f=\ln(1-\mathsf k)=\ln\mathsf q_--\ln\mathsf q_+\le0$，$\mathsf L\mathsf f=\mathsf q_0$（「交比」第 5 条，没有噪声项）。$\mathsf f_\eta(v_n,a_n)-\mathsf f_\eta(v_0,a_0)$ 是条件增量之和加上一个增量不超过 $C\eta$ 的鞅；由第 3 条每个条件增量不小于 $\eta^2\bigl(\mathsf q_0(v_j)-C\eta\bigr)$，而 $\mathsf f_\eta\le\mathsf f+C\eta\le C\eta$；除以 $n\eta^2$，$\limsup_n\int\mathsf q_0\,d\mathsf O_n\le C\eta$。同样，$\mathsf G$ 在闭四面体去掉链之后有上界（「趋于根线」第 2 条），轨道不碰链（第 1 条），所以 $\limsup_n\int\mathsf L\mathsf G\,d\mathsf O_n\le C\eta$。这里只用到条件增量的下界与 $\mathsf q_0$、$\mathsf L\mathsf G$ 在闭四面体上的连续性。从墙或弧出发时只用第二个，$\mathsf G$ 在墙的内部与弧的内部有限。合起来：极限点 $\mu$ 是不变的；各层与它们的余集都不变，所以 $\mu$ 在每一层上的部分仍是不变的。由第 4 条第一项，内部、墙的内部、“根—顶点”弧的内部没有质量，剩下根线、面的内部与链。由第一个不等式与第 4 条第二项，面的内部的质量不超过 $C\eta$；由第二个不等式，$\mathsf L\mathsf G$ 在根线上为零、在链上为 $\tfrac2{81}$，链的质量的 $\tfrac2{81}$ 倍不超过 $C\eta$ 加上面的内部的质量乘以 $\max\lvert\mathsf L\mathsf G\rvert$。所以根线的质量不小于 $1-C\eta$。从墙或弧出发时极限点在闭的墙或闭的弧上，没有面的内部这一项。

**根线旁对 $\eta$ 一致的吸引（手工推导）。**

6. 取 $0<\mathsf e<\tfrac15$，以及「趋于根线」第 7 条的邻域与 $\varepsilon'$（它们与 $\eta$ 无关），$\mathsf E$ 同那里（为零的 $\mathsf y_a$ 不计入）。$\eta$ 足够小时，从 $\mathcal D$ 里最大本征向量在这个闭四面体里、$\mathsf E(v)\le\varepsilon<\varepsilon'$ 的态出发，以不小于 $1-2\varepsilon/\varepsilon'$ 的概率，$\mathsf E(v_n)<\varepsilon'$ 对一切 $n$ 成立，并且 $\mathsf E(v_n)\le C(\omega)\bigl(1-\tfrac{\mathsf e}{48}(1-5\mathsf e)\eta^2\bigr)^n$（$C(\omega)$ 是几乎必然有限的随机常数）。

证明。由第 3 条，在那个邻域里 $\mathbb E[\mathsf E_\eta(v_{n+1},a_{n+1})\mid\tau_n,a_n]\le\mathsf E_\eta(v_n,a_n)-\eta^2\mathsf E(v_n)\bigl(\tfrac{\mathsf e}{24}(1-5\mathsf e)-C\eta\bigr)$，其中 $\mathsf E_\eta$ 是各个 $\mathsf y_a^{\mathsf e}$ 按第 3 条修正之后的和，$\mathsf E_\eta=\mathsf E\,(1+O(\eta))$；所以 $\eta$ 足够小时右边不超过 $\bigl(1-\tfrac{\mathsf e}{48}(1-5\mathsf e)\eta^2\bigr)\mathsf E_\eta(v_n,a_n)$。停在第一次走出 $\{\mathsf E<\varepsilon'\}$ 的那一拍，$\bigl(1-\tfrac{\mathsf e}{48}(1-5\mathsf e)\eta^2\bigr)^{-n}\mathsf E_\eta$ 是非负上鞅；出发时 $\mathsf E_\eta\le(1+C\eta)\varepsilon$，走出时 $\mathsf E_\eta\ge(1-C\eta)\varepsilon'$，由极大不等式走出的概率不超过 $(1+C\eta)\varepsilon/\bigl((1-C\eta)\varepsilon'\bigr)\le2\varepsilon/\varepsilon'$；不走出时这个非负上鞅几乎必然收敛，从而有界（非负上鞅的极大不等式与收敛定理：文献结果，未在本书形式化）。$\varepsilon'$ 与 $\eta$ 无关，所以这是一个对 $\eta$ 一致的吸引邻域。

**结论（手工推导）。**

7. 存在 $\eta_*>0$，使 $0<\eta\le\eta_*$ 时，从一个四面体的内部、一面墙的内部或一条“根—顶点”弧的内部的任一纯态出发（更一般地，从 $\mathcal D$ 里最大本征向量在这些层上的态出发；行的链的初始行任意），几乎必然：
   - 最大本征向量趋于这个四面体的根线，即离初态最近的那条根线；
   - 态在这条根线所在的根标架里的六个非对角元都以指数速度趋于零，即态趋于在这个根标架上对角的态的族（对角部分本身不必收敛）；
   - 对初态里不为零的每个 $\mathsf y_a$（$a=1,2,3$），$\tfrac1n\ln\lvert\mathsf y_a(v_n)\rvert$ 的极限存在，恰为 $-\gamma_c=-\tfrac1{12}\eta^2-\tfrac5{48}\eta^3+O(\eta^4)$，$\gamma_c$ 是 J.5「根标架旁的同步」第 4 条的常数（第 8 条）。

   所以 $\eta\le\eta_*$ 时，十二面镜子之外的每个纯态几乎必然趋于离它最近的根标架。

   这条结论没有说的事：$\eta_*$ 有多大，$\eta$ 不小时（例如 $c=0.9$ 是否已在范围里）结论是否成立，都不知道；它只管纯的初态（更一般地，$\mathcal D$ 里的初态）；一般的混合初态要先变纯、等杂质跟上，见下一节：杂质关于一面镜子不对称、最大本征向量又很贴近这面镜子时，一拍之内最大本征向量可以越过镜面，数值里几拍之后杂质的奇部与到镜面的距离之比回到从纯态出发时的大小（「数值」）；到达根标架旁所需的拍数见「多久到」：以 $\eta^{-2}$ 拍为单位尾是指数的，对初态只通过它到面与链所在镜子的距离的对数依赖，常数没有估计；“顶点—顶点—顶点”面的内部、“顶点—顶点”弧与顶点线上的纯态不在结论里，它们留在各自的层（第 1 条）。
8. 速率恰为 $-\gamma_c$。$\eta_*\le\eta_0$，所以 $c\ge0.8672$，在 J.5「根标架旁的同步」要求的 $0.55\le c<1$ 里，那里第 4 条的常数 $\gamma_c=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+\tfrac{11}{96}\eta^4+O(\eta^5)$ 有定义。以四面体的根线为 $z_4$（「趋于根线」的根标架坐标，第 $a$ 行把 $z_a$ 与 $z_4$ 配成一对），记 $\tau_{ij}=z_i^{\!\top}\tau z_j$，$\mathfrak d_n$ 为 $\tau_n$ 在这组基里的对角部分。对这组基里对角、迹为一的态 $\mathfrak d$、当拍的行 $a$ 与 $i=1,2,3$，记 $\mathfrak d_t'$ 为 $E_a\mathfrak d$ 的对角元，$d_i$ 同 J.5（$i=a$ 时为 $1$，否则为 $c$），令

   $$
   \mathfrak m_{a,i}(\mathfrak d)=\frac{d_i\,(\mathfrak d_4'+\mathfrak d_i')}{\sum_t\mathfrak d_t'^2} .
   $$

   记 $\mathfrak d_n^*$ 为从根线 $z_4z_4^{\!\top}$ 出发、同一条行的序列下根标架上的轨道，$M_i^{+}(n)=\prod_{m<n}\mathfrak m_{a_{m+1},i}(\mathfrak d_m^*)$，$a_{m+1}$ 是从第 $m$ 拍到第 $m+1$ 拍当拍的行：这就是 J.5「根标架的横向」里第 $i$ 行较大的乘子之积 $M_i^{+}$（证明的（d））。在第 7 条的轨道上，几乎必然：
   - 对初态里不为零的每个 $\mathsf y_i$（$i=1,2,3$），$\ln\lvert\tau_{i4}(n)\rvert-\ln M_i^{+}(n)$ 收敛到一个有限的数，$\ln\lvert\mathsf y_i(v_n)\rvert-\ln\lvert\tau_{i4}(n)\rvert+\ln(\mathfrak d^*_{n,4}-\mathfrak d^*_{n,i})\to0$，所以 $\ln\lvert\mathsf y_i(v_n)\rvert-\ln M_i^{+}(n)$ 有界，但几乎必然不收敛，上、下极限至少相差 $-\ln(1-r_*)$（$r_*$ 同 J.5，约 $\tfrac14\eta^2$）；由 J.5 那里第 4 条，$\tfrac1n\ln\lvert\mathsf y_i(v_n)\rvert$ 与 $\tfrac1n\ln\lvert\tau_{i4}(n)\rvert$ 都趋于 $-\gamma_c$；
   - 另三个非对角元衰减得更快：对 $1\le k<l\le3$，$\limsup_n\tfrac1n\ln\lvert\tau_{kl}(n)\rvert\le-2\gamma_c$，所以 $\tfrac1{2n}\ln\sum_{s<t}\tau_{st}(n)^2\to-\gamma_c$；
   - 态的对角部分与根标架上的轨道同步：$\mathfrak d_n-\mathfrak d_n^*$ 指数地趋于零。

   把 $\mathfrak d_n^*$ 换成从别的拍、或从 $[0,2\eta^2]^3$ 里别的对角态出发的根标架上的轨道（用三个比 $\mathfrak d_t/\mathfrak d_4$，即 J.5 那里的 $r_t$），第一项里的极限只改变一个有限的数。这条结论没有说的事：那个有限的极限怎样依赖于初态与行的序列没有描述；$\eta$ 不小时没有结论。

证明。第 7 条。状态空间同第 4 条。用到的一般事实（文献结果，未在本书形式化）：第 4、5 条证明开头的两条；强马氏性。（i）由第 5 条，对“最大本征向量在根线上”这一层的任一邻域，轨道停在里面的拍数所占比例的下极限不小于 $1-C\eta>0$，所以轨道无穷多次进入它；这对轨道的任一尾段同样成立。（ii）取第 6 条的 $\varepsilon'$ 与 $\varepsilon<\tfrac12\varepsilon'$，$\{\mathsf E\le\varepsilon\}$ 含这一层的一个邻域。由强马氏性与第 6 条，每次进入 $\{\mathsf E\le\varepsilon\}$ 之后，以不小于 $1-2\varepsilon/\varepsilon'$ 的条件概率不再走出 $\{\mathsf E<\varepsilon'\}$ 并且 $\mathsf E(v_n)$ 指数地趋于零（第 6 条的界对这些态一致）；走出的话等下一次进入。$j$ 次都走出的概率不超过 $(2\varepsilon/\varepsilon')^j$，所以几乎必然最终不再走出，$\mathsf y_a(v_n)\to0$（$a=1,2,3$），最大本征向量趋于根线。离初态最近同「趋于根线」第 8 条证明的（v）。（iii）非对角元。在这个根标架的基 $z_1,\dots,z_4$ 里，$vv^{\!\top}$ 的非对角元是 $\mathsf y_i\mathsf y_j$，每个都含一个 $\mathsf y_a$（$a\le3$）；$s_{z_a}\Upsilon s_{z_a}$ 把 $\Upsilon$ 第 $a$ 行、第 $a$ 列的非对角元变号，所以 $\Upsilon-s_{z_a}\Upsilon s_{z_a}$ 的非零元恰是这些元的两倍，由 $\mathcal D$ 的定义它们不超过 $C_{\mathcal D}\lvert\mathsf y_a\rvert$；$a=1,2,3$ 合起来盖住全部六对。所以六个非对角元都不超过 $C\max_a\lvert\mathsf y_a(v_n)\rvert$，指数地趋于零。第三项由第 8 条给出。

第 8 条。用到的是 J.5「根标架旁的同步」第 1 至 4 条、「根的锥」开头去相干在根向量基里的写法，以及第 7 条证明的（ii）（iii）：$\max_a\lvert\mathsf y_a(v_n)\rvert$ 与六个非对角元都指数地趋于零。下面 $\{i,k,l\}=\{1,2,3\}$，“$n$ 足够大”的门槛记为 $n_0$。（a）一拍的精确式。当拍是第 $a$ 行，记 $X=E_a\tau$。在根向量基里，$E_a$ 把 $\{z_a,z_4\}$ 与另两个根向量这两对里各自的两个对角元之和不动、差乘以 $c$，同一对里的非对角元不动，跨对的四个乘以 $c$；所以 $X$ 的对角部分是 $E_a\mathfrak d$，$X_{i4}=d_i\tau_{i4}$，$X_{kl}=d_i\tau_{kl}$，每个 $\lvert X_{st}\rvert\le\lvert\tau_{st}\rvert$。$X^2$ 的 $(i,4)$ 元与迹是

$$
(X^2)_{i4}=(\mathfrak d_i'+\mathfrak d_4')X_{i4}+X_{ik}X_{k4}+X_{il}X_{l4},\qquad \operatorname{Tr}X^2=\sum_t\mathfrak d_t'^2+\sum_{s\ne t}X_{st}^2 ;
$$

$n\ge n_0$ 时 $\mathfrak d_4'\ge\tfrac12$，所以

$$
\tau_{i4}'=\mathfrak m_{a,i}(\mathfrak d)\,\tau_{i4}\,(1+\mathfrak e),\qquad \lvert\mathfrak e\rvert\le C\Bigl(\sum_{s<t}\tau_{st}^2+\bigl(\lvert\tau_{k4}\rvert+\lvert\tau_{l4}\rvert\bigr)\frac{\lvert\tau_{ik}\rvert+\lvert\tau_{il}\rvert}{\lvert\tau_{i4}\rvert}\Bigr)
$$

（$\mathfrak e$ 只在这个证明里）。这就是「混合的初态」第 4 条的式子在 $r=z_i$ 时沿 $z_4$ 的分量。（b）误差可和。由 $\mathcal D$ 的定义，$\Upsilon$ 第 $i$ 行的非对角元不超过 $C_{\mathcal D}\lvert\mathsf y_i\rvert$（同第 7 条证明的（iii））。于是 $\tau_{i4}=\lambda\mathsf y_i\mathsf y_4+\eta^2\Upsilon_{i4}$ 的绝对值在 $\tfrac12\lvert\mathsf y_i\rvert$ 与 $2\lvert\mathsf y_i\rvert$ 之间（$\mathsf y_4\to1$，$\eta$ 小），$\lvert\tau_{ik}\rvert\le\lvert\mathsf y_i\rvert\bigl(\lvert\mathsf y_k\rvert+C_{\mathcal D}\eta^2\bigr)$，同理 $\lvert\tau_{ik}\rvert\le\lvert\mathsf y_k\rvert\bigl(\lvert\mathsf y_i\rvert+C_{\mathcal D}\eta^2\bigr)$。所以（a）里的比不超过 $2(\lvert\mathsf y_k\rvert+\lvert\mathsf y_l\rvert+2C_{\mathcal D}\eta^2)\le1$，$\lvert\mathfrak e_n\rvert\le C\max_a\lvert\mathsf y_a(v_n)\rvert$ 指数地趋于零，$\sum_n\lvert\mathfrak e_n\rvert<\infty$。$\mathsf y_i(v_0)\ne0$ 时 $\mathsf y_i(v_n)$ 不变号（第 1 条），$n\ge n_0$ 时 $\tau_{i4}(n)\ne0$。（c）对角部分同步。$X^2$ 的对角元是 $\mathfrak d_t'^2+\sum_{s\ne t}X_{ts}^2$；用三个比 $\mathfrak d_t/\mathfrak d_4$（J.5 那里的 $r_t$）作坐标，一拍把 $\mathfrak d_n$ 送到 J.5 的 $F_a(\mathfrak d_n)$ 加上不超过 $C\sum_{s<t}\tau_{st}(n)^2$ 的量（$C$ 来自分母 $\mathfrak d_4'^2\ge\tfrac14$）。三个比 $\tau_{tt}/\tau_{44}\le(\mathsf y_t^2+\eta^2)/(\lambda\mathsf y_4^2)$ 终将小于 $2\eta^2$；$\eta$ 小时 $r_*<2\eta^2<\tfrac12$，$q(2\eta^2)=O(\eta)<1$（那里第 1、3 条），$\mathfrak d_n^*$ 从三个比都为零处出发，一直在 $[0,r_*]^3$ 里（那里第 2 条）。记 $\mathfrak h_n$ 为 $\mathfrak d_n$ 与 $\mathfrak d_n^*$ 的三个比之差的最大绝对值（只在这个证明里）；由那里第 3 条的压缩，$\mathfrak h_{n+1}\le q(2\eta^2)\mathfrak h_n+C\sum_{s<t}\tau_{st}(n)^2$，所以 $\mathfrak h_n$ 指数地趋于零。在 $[0,2\eta^2]^3$ 上 $\mathfrak d_4'\ge\tfrac12$，$\ln\mathfrak m_{a,i}$ 对三个比是李普希茨的，所以 $\sum_n\lvert\ln\mathfrak m_{a_{n+1},i}(\mathfrak d_n)-\ln\mathfrak m_{a_{n+1},i}(\mathfrak d_n^*)\rvert<\infty$。这就是第三项。换成从别的拍、别的对角态出发的轨道，两条根标架上的轨道同样同步，较大乘子的对数之差同样可和，即得第三项之后的那句话。

（d）与 J.5 的对应与第一项。$\mathfrak d_t'$ 是去相干之后的本征值。按 J.5「六个标架上的本征值」，以 $z_4$ 为标号 $0$、$z_i$ 为标号 $i$（第 $i$ 行在这一列的矩阵在两者上取同一个本征值），模的 $D\,m$（记 $\mu=D\,m$，J.5 的记号）是这些本征值的沃尔什变换，$\mu_i=\mathfrak d_4'+\mathfrak d_i'-\mathfrak d_k'-\mathfrak d_l'$；又 $\sum_t\mathfrak d_t'=1$，$\sum_t\mathfrak d_t'^2=\tfrac14(1+\lvert\mu\rvert^2)$，所以 $\mathfrak m_{a,i}=2d_i(1+\mu_i)/(1+\lvert\mu\rvert^2)$，正是「根标架的横向」里第 $i$ 行较大的乘子；$z_4z_4^{\!\top}$ 的三个模都是 $1$，在正区里。由（a），

$$
\ln\lvert\tau_{i4}(n)\rvert-\ln M_i^{+}(n)=\ln\lvert\tau_{i4}(n_0)\rvert-\ln M_i^{+}(n_0)+\sum_{n_0\le m<n}\Bigl(\ln\frac{\mathfrak m_{a_{m+1},i}(\mathfrak d_m)}{\mathfrak m_{a_{m+1},i}(\mathfrak d_m^*)}+\ln(1+\mathfrak e_m)\Bigr).
$$

由（b）（c），右边的和绝对收敛。由「根标架旁的同步」第 4 条（几乎必然地对正区里的一切轨道同时成立，与起始的行无关），$\tfrac1n\ln M_i^{+}(n)\to-\gamma_c$；$\tau_{i4}$ 与 $\mathsf y_i$ 之比的绝对值在 $\tfrac12$ 与 $2$ 之间，即得第一项的前两句。$\mathsf y_i$ 与 $\tau_{i4}$：由 $\tau v=\lambda v$ 的第 $i$ 个分量，$(\lambda-\tau_{ii})\mathsf y_i=\tau_{i4}\mathsf y_4+\tau_{ik}\mathsf y_k+\tau_{il}\mathsf y_l$；由（b），$\lvert\tau_{ik}\mathsf y_k\rvert+\lvert\tau_{il}\mathsf y_l\rvert=o(\lvert\tau_{i4}\rvert)$；$\Upsilon v=0$ 给出 $\Upsilon_{44}\le\operatorname{Tr}\Upsilon\,(1-\mathsf y_4^2)$，所以 $\lambda-\tau_{44}=\lambda(1-\mathsf y_4^2)-\eta^2\Upsilon_{44}=O(\max_a\mathsf y_a^2)$；又 $\mathsf y_4\to1$，$\tau_{44}-\tau_{ii}\ge\tfrac12$，所以 $\mathsf y_i/\tau_{i4}=(1+o(1))/(\mathfrak d_{n,4}-\mathfrak d_{n,i})$，由（c）的同步可把 $\mathfrak d_n$ 换成 $\mathfrak d_n^*$。$\mathfrak d^*_{n,4}-\mathfrak d^*_{n,i}=(1-r_i)/(1+r_1+r_2+r_3)$，$r_t$ 是 $\mathfrak d_n^*$ 的三个比。由「根标架旁的同步」第 7 条（界对 $[0,r_*]^3$ 里的起点一致），同一行连续当拍 $L$ 拍之后，这一行的比与 $r_*$、另两个比与零之差随 $L\to\infty$ 一致地趋于零；行的链每拍以 $\tfrac12$ 的概率留在原行，所以对每个 $L$，第 $i$ 行连续当拍 $L$ 拍与另一行连续当拍 $L$ 拍几乎必然各出现无穷多次。于是 $-\ln(\mathfrak d^*_{n,4}-\mathfrak d^*_{n,i})$ 有极限点 $\ln\tfrac{1+r_*}{1-r_*}$ 与 $\ln(1+r_*)$，相差 $-\ln(1-r_*)>0$；$\ln\lvert\tau_{i4}(n)\rvert-\ln M_i^{+}(n)$ 收敛，所以 $\ln\lvert\mathsf y_i(v_n)\rvert-\ln M_i^{+}(n)$ 不收敛。（e）另三个。$X^2$ 的 $(k,l)$ 元是 $(\mathfrak d_k'+\mathfrak d_l')X_{kl}+X_{k4}X_{4l}+X_{ki}X_{il}$，$X_{kl}=d_i\tau_{kl}$，而 $d_i(\mathfrak d_k'+\mathfrak d_l')/\sum_t\mathfrak d_t'^2=2d_i(1-\mu_i)/(1+\lvert\mu\rvert^2)$ 是那里第 $i$ 行较小的乘子。$[0,\rho]^3$（$\rho<\tfrac12$）里每个模不小于 $(1-2\rho)/(1+2\rho)$（那里第 2 条），所以 $\mu_i\ge c(1-8\eta^2)$，$\eta$ 小时较小的乘子不超过 $2(1-\mu_i)\le3\eta$。由（b）的两个界，$\lvert\tau_{k4}\tau_{l4}\rvert+\lvert\tau_{ki}\tau_{il}\rvert\le C\lvert\mathsf y_k\mathsf y_l\rvert$，所以 $\lvert\tau_{kl}(n+1)\rvert\le3\eta\lvert\tau_{kl}(n)\rvert+C\lvert\mathsf y_k(v_n)\mathsf y_l(v_n)\rvert$；$\mathsf y_k(v_0)=0$ 时 $\mathsf y_k\equiv0$（第 1 条），由 $\mathcal D$，$\tau_{kl}=\tau_{k4}=0$，下面的界平凡成立。对 $\gamma<\gamma_c$，由第一项 $\lvert\mathsf y_k(v_n)\mathsf y_l(v_n)\rvert\le C(\omega)e^{-2\gamma n}$，而 $3\eta<e^{-2\gamma}$，累加得 $\lvert\tau_{kl}(n)\rvert\le C(\omega)e^{-2\gamma n}$（换一个更大的 $C(\omega)$）。初态不在根线上，至少一个 $\mathsf y_i(v_0)\ne0$，平方和由这样的 $\tau_{i4}$ 主导，即得第二项。

## 混合的初态：勒贝格几乎所有的态 {#sec-klein64-mixed-initial-states}

上一节要求初态在 $\mathcal D$ 里：最大本征值不小于 $1-\eta^2$，杂质关于每面镜子的奇部不超过最大本征向量到这面镜子的距离的 $C_{\mathcal D}$ 倍。一般的单叶的态两样都不必满足：最大本征值可以远小于一，甚至是重的；杂质可以关于一面镜子很不对称，而最大本征向量离这面镜子很近，一拍之内就越过镜面（「数值」的“杂质与镜面”一条）。所以对混合的初态，要问的是这两样是否终将满足。$\eta$ 很小时，答案是：除了一个勒贝格零测集，终将满足。最大的两个本征值之比一旦低于一个接近一的门槛，有限拍之内态就变纯（第 1 条）；变纯之后，一面镜子上杂质的奇部与到镜面的距离之比一旦不超过 $\eta^{-3}$ 的某个常数倍，四拍之内就满足 $\mathcal D$ 的条件（第 2、3 条）。永远做不到的初态，在每条适当选取的直线或平面上至多一个，因为那里有一个方向在每一拍都不缩小（近乎重的本征值的劈裂约放大一倍，杂质的奇部沿最大本征向量的分量约保持不变），而永远做不到又要求这个方向上的差保持有界或趋于零，所以它们构成零测集（第 4、5 条）。合起来（第 6 条）：$\eta$ 不超过某个没有估计的 $\eta_{**}$ 时，勒贝格几乎所有的初态几乎必然趋于某个根标架。与纯的初态不同，趋于哪一个由进入 $\mathcal D_\circ$（$\mathcal D$ 里最大本征向量在某个四面体内部的态）的那一拍的最大本征向量所在的四面体定出，不由初态的最大本征向量定出（第 7 条）。

**变纯（手工推导，对每一条门序列）。**

1. 记态的本征值为 $\lambda_1\ge\lambda_2\ge\lambda_3\ge\lambda_4$。对每一种当拍的行与 $k=2,3,4$，一拍之后

   $$
   \frac{\lambda_k^{\prime}}{\lambda_1^{\prime}}\le\Bigl(\frac{\lambda_k}{\lambda_1}+\frac\eta c\Bigr)^2 .
   $$

   设 $0<\eta<\tfrac15$。映射 $\mathfrak r\mapsto(\mathfrak r+\eta/c)^2$ 在 $(0,1)$ 里有两个不动点 $\mathfrak r_-<\mathfrak r_+$，$\mathfrak r_\pm=\tfrac14\bigl(1\pm\sqrt{(1-5\eta)/(1-\eta)}\bigr)^2$，$\mathfrak r_+=1-2\eta-3\eta^2+O(\eta^3)$，$\mathfrak r_-=\eta^2+4\eta^3+O(\eta^4)$（例：$\eta=0.1$ 时约为 $0.762$ 与 $0.0162$）。对每一条门序列与 $k=2,3,4$：$\lambda_k<\mathfrak r_+\lambda_1$ 一旦成立就一直成立，此后 $\lambda_k/\lambda_1$ 不超过从那一拍的值出发迭代这个映射所得的值，后者单调地趋于 $\mathfrak r_-$（从大于 $\mathfrak r_-$ 的值出发时递减，否则不减且不超过 $\mathfrak r_-$）。再设 $\eta\le\tfrac18$：若某一拍 $\lambda_2<\mathfrak r_+\lambda_1$，则有限拍之后（拍数只依赖 $\eta$ 与那一拍的 $\lambda_2/\lambda_1$）最大本征值不小于 $1-\eta^2$，此后一直如此。所以最大本征值永远达不到 $1-\eta^2$ 的轨道，每一拍都有 $\lambda_2\ge\mathfrak r_+\lambda_1$：最大本征值近乎重。

证明。去相干之后的矩阵是 $c\tau+\eta\hat\tau$，$\hat\tau$ 是 $\tau$ 在当拍顶点标架里的对角部分（同「慢变量」第 2 条的证明）；$\hat\tau\succeq0$，它的对角元都不超过 $\lambda_1$，所以 $\hat\tau\preceq\lambda_1I$。由外尔不等式（文献结果，未在本书形式化），$c\tau+\eta\hat\tau$ 的最大本征值不小于 $c\lambda_1$，第 $k$ 个不超过 $c\lambda_k+\eta\lambda_1$；这些本征值非负，$\Theta$ 把它们平方再归一，次序不变，所以比被平方，即得一拍的不等式。令 $u=\sqrt{\mathfrak r}$，不动点满足 $u^2-u+\eta/c=0$；$\eta<\tfrac15$ 即 $\eta/c<\tfrac14$ 时两根是 $\tfrac12\bigl(1\pm\sqrt{1-4\eta/c}\bigr)$，而 $1-4\eta/c=(1-5\eta)/(1-\eta)$。$\sqrt{\mathfrak r_-}<u<\sqrt{\mathfrak r_+}$ 时 $u^2+\eta/c<u$，$u\le\sqrt{\mathfrak r_-}$ 时 $u^2+\eta/c\le\sqrt{\mathfrak r_-}$；映射递增，归纳即得第二句。$0<\eta\le\tfrac18$ 时 $\mathfrak r_-<2\eta^2$（$\mathfrak r_-/\eta^2$ 随 $\eta$ 递增，在 $\eta=\tfrac18$ 时约为 $1.91$），所以有限拍之后 $\lambda_2\le2\eta^2\lambda_1$，于是 $x=1-\lambda_1=\lambda_2+\lambda_3+\lambda_4\le6\eta^2$（$x,t$ 只在这个证明里）。由纯度引理（J.5「从顶点到根的通道」第 7 条，对一切单叶的态成立）与「慢变量」第 2 条证明里的估计，一拍之后 $x'\le\bigl((1-t)/t\bigr)^2$，$t=\varpi(1-x)$；右边是 $x$ 的递增凸函数（$1/t$ 是 $x$ 的递增凸函数）。它在 $x=\eta^2$ 处小于 $\eta^2$（「慢变量」第 2 条，$\eta<\eta_0$），在 $x=6\eta^2$ 处小于 $6\eta^2$（$\eta\le\tfrac18$ 时不超过它的 $0.51$ 倍），由凸性在两者之间处处小于 $x$，所以 $[\eta^2,6\eta^2]$ 里没有不动点；从 $6\eta^2$ 出发的迭代单调降到一个小于 $\eta^2$ 的不动点，有限拍之后不超过 $\eta^2$，由单调性它是 $x$ 的上界。此后由「慢变量」第 2 条保持。

**杂质跟上（手工推导）。**

2. 两个不等式。沿用「回到模型」第 1 条的写法 $\tau=\lambda vv^{\!\top}+\eta^2\Upsilon$，对一面镜子 $r$ 记 $\mathsf o_r=\lVert\Upsilon-s_r\Upsilon s_r\rVert$。有与 $\eta$、态无关的常数 $C_1,C_2,C_3$，使 $\eta$ 足够小时，对最大本征值不小于 $1-\eta^2$、$\lvert r\cdot v\rvert\le\tfrac12$ 的每个态（不要求在 $\mathcal D$ 里）与每一种当拍的行（$v'$ 取与 $v$ 同侧）

   $$
   \mathsf o_r^{\prime}\le(C_1+C_2\eta)\lvert r\cdot v\rvert+C_2\eta\,\mathsf o_r,\qquad \lvert r\cdot v'-r\cdot v\rvert\le C_2\eta\lvert r\cdot v\rvert+C_3\eta^3\bigl(\lvert r\cdot v\rvert+\mathsf o_r\bigr),
   $$

   并且 $C_1\le\tfrac12C_{\mathcal D}$。第一式说一拍之后杂质的首项只由 $v$ 定出，旧的杂质只带着一个因子 $\eta$ 进来；第二式说杂质从 $\eta^3$ 阶才进入最大本征向量。
3. 跟上。称镜子 $r$ 在某一拍合格，若 $8C_3\eta^3\mathsf o_r\le\lvert r\cdot v\rvert$。$\eta$ 足够小时，对最大本征值不小于 $1-\eta^2$ 的态与每一条门序列：合格的镜子此后每一拍都合格，$r\cdot v$ 不变号，为零的一直为零；从合格那一拍算起的第四拍起 $\mathsf o_r\le C_{\mathcal D}\lvert r\cdot v\rvert$（$C_{\mathcal D}$ 就是「回到模型」第 1 条取定的那个，不必取大）。所以十二面镜子都合格的态，四拍之内进入 $\mathcal D$，最大本征向量所在的层与十二个 $r\cdot v$ 的符号在这四拍里不变；最大本征向量到十二面镜子的距离都不小于 $16C_3\eta^3$ 的态都是这样（因为 $\mathsf o_r\le2$）。从某一拍起永远不合格的镜子，此后每一拍 $\mathsf o_r^{\prime}\le C\eta\,\mathsf o_r$，而 $\lvert r\cdot v\rvert<8C_3\eta^3\mathsf o_r$：最大本征向量以 $(C\eta)^n$ 的速度贴向这面镜子。

证明。第 2 条。「回到模型」第 1 条的证明把一拍写成光滑的等变函数：$v'$ 是 $v+\eta\mathsf g_a(v)+\eta^2\mathsf h_a(v)$ 加上 $\eta^3$ 乘以 $(v,\Upsilon,\eta)$ 的光滑函数，$\Upsilon'$ 是只依赖 $v$ 的一项加上 $\eta$ 乘以 $(v,\Upsilon,\eta)$ 的光滑函数，都定义在那里的紧集上（$\tfrac{\sqrt3}2\le\lvert v\rvert\le1$，$\Upsilon$ 半正定、迹不超过一），推导没有用到 $\mathcal D$。由等变，$s_r\Upsilon's_r$ 是从 $(s_rv,s_r\Upsilon s_r)$ 出发的一拍的杂质，而对任何向量 $u$ 有 $r\cdot u=\tfrac12r\cdot(u-s_ru)$，所以 $\mathsf o_r^{\prime}$ 与 $r\cdot v'-r\cdot v$ 的每一项都是一个光滑函数在 $(v,\Upsilon)$ 与 $(s_rv,s_r\Upsilon s_r)$ 两点之差（后者再取与 $\tfrac12r$ 的内积）；两点相距 $\lvert v-s_rv\rvert=2\lvert r\cdot v\rvert$ 与 $\mathsf o_r$，$\lvert r\cdot v\rvert\le\tfrac12$ 时连线在那个紧集里。只依赖 $v$ 的那一项给出 $C_1\lvert r\cdot v\rvert$，$C_1$ 是它的李普希茨常数的两倍，「回到模型」第 1 条取 $C_{\mathcal D}$ 不小于这个李普希茨常数的四倍；$\eta$ 乘以光滑函数的那一项给出 $C_2\eta(\lvert r\cdot v\rvert+\mathsf o_r)$（$C_2$ 取得足够大）；$\eta\mathsf g_a+\eta^2\mathsf h_a$ 只依赖 $v$，给出 $C_2\eta\lvert r\cdot v\rvert$；$\eta^3$ 的那一项给出 $C_3\eta^3(\lvert r\cdot v\rvert+\mathsf o_r)$。第 3 条。合格时 $C_3\eta^3\mathsf o_r\le\tfrac18\lvert r\cdot v\rvert$，由第 2 条 $\lvert r\cdot v'-r\cdot v\rvert\le(C_2\eta+C_3\eta^3+\tfrac18)\lvert r\cdot v\rvert\le\tfrac12\lvert r\cdot v\rvert$，所以 $r\cdot v$ 不变号、$\lvert r\cdot v'\rvert\ge\tfrac12\lvert r\cdot v\rvert$；$r\cdot v=0$ 时合格推出 $\mathsf o_r=0$，态被 $s_r$ 固定，此后一直如此（「十二面镜子与九十六个四面体」第 2 条）。于是比 $\mathsf o_r/\lvert r\cdot v\rvert$ 一拍之后不超过 $2(C_1+C_2\eta)$ 加上 $2C_2\eta$ 乘以原来的比；原来的比不超过 $\eta^{-3}/(8C_3)$ 时，$\eta$ 足够小，这仍不超过 $\eta^{-3}/(8C_3)$，所以合格保持。从不超过 $\eta^{-3}/(8C_3)$ 出发，三拍之后这个比依次不超过 $C\eta^{-2}$、$C\eta^{-1}$、$C$；此后第 2 条给出 $\lvert r\cdot v'\rvert\ge(1-C\eta)\lvert r\cdot v\rvert$，第四拍的比不超过 $C_1+C\eta$，$\eta$ 足够小时不超过 $C_{\mathcal D}$。某一拍 $\lvert r\cdot v\rvert>\tfrac12$ 时照「回到模型」第 1 条证明的末尾处理：$\lvert v'-v\rvert\le C\eta$，所以 $\lvert r\cdot v'\rvert\ge\tfrac14$，而 $\mathsf o_r^{\prime}\le2$，比不超过 $8\le C_{\mathcal D}$，也合格（$16C_3\eta^3\le\tfrac14$）。十二个符号与为零的 $r\cdot v$ 不变，层就不变。最后一句：永远不合格时 $\lvert r\cdot v\rvert<8C_3\eta^3\mathsf o_r\le16C_3\eta^3$，代入第 2 条的第一式。

**永远跟不上的初态（手工推导）。**

4. 奇部。固定一面镜子 $r$，记 $s=s_r$。把态分成 $\tau=\tau^++\tau^-$，$\tau^\pm=\tfrac12(\tau\pm s\tau s)$；则 $\tau^-=r\mathsf o^{\!\top}+\mathsf o\,r^{\!\top}$，$\mathsf o=\tau r-(r^{\!\top}\tau r)\,r\perp r$，$\lVert\tau^-\rVert=\sqrt2\,\lvert\mathsf o\rvert$，$(\tau^+,\mathsf o)$ 是九维态空间上的线性坐标（$\tau^+$ 六维，$\mathsf o$ 三维）。一拍之后

   $$
   \mathsf o'=\frac{\mathfrak L_a(\tau^+)\,\mathsf o}{\operatorname{Tr}(E_a\tau)^2},\qquad \mathfrak L_a(\tau^+)\,x=\bigl(E_a\tau^++(r^{\!\top}E_a\tau^+r)\,I\bigr)\,E_a\bigl(rx^{\!\top}+x\,r^{\!\top}\bigr)\,r ,
   $$

   $\mathfrak L_a(\tau^+)$ 是 $r^\perp$ 上的线性映射，对 $\tau^+$ 也是线性的；分母 $\operatorname{Tr}(E_a\tau)^2=\lVert E_a\tau^+\rVert^2+\lVert E_a\tau^-\rVert^2$ 对 $\mathsf o$ 是二次的。所以奇部的一拍对奇部恰是线性的，系数由偶部给出；J.5「根的锥」第 5 条里“$\upsilon^-$ 的一拍对 $\upsilon^-$ 是线性的”是同一件事，那里的 $\upsilon^-$ 是关于镜子 $r-\check r$ 的奇部的三个线性坐标。设最大本征值不小于 $1-\eta^2$、$\lvert r\cdot v\rvert\le\eta$，记 $\mathring v$ 为 $\tau^+$ 的最大本征向量（它在 $r^\perp$ 里，与 $v$ 只差 $O(\lvert r\cdot v\rvert)$），把 $r^\perp$ 里的向量 $x$ 分成沿 $\mathring v$ 的分量 $x_\parallel$ 与垂直于 $\mathring v$ 的部分 $x_\perp$，把 $y=\mathfrak L_a(\tau^+)x/\operatorname{Tr}(E_a\tau)^2$ 按一拍之后的 $\mathring v'$ 分。则 $\eta$ 足够小时

   $$
   \lvert y_\parallel\rvert\ge(1-C\eta)\lvert x_\parallel\rvert-C\eta\lvert x_\perp\rvert,\qquad \lvert y_\perp\rvert\le C\eta^2\lvert x_\parallel\rvert+C\eta\lvert x_\perp\rvert .
   $$

   这就是第 2 条的两个不等式在这组坐标里的样子：$\mathsf o_\parallel=(r\cdot v)\bigl(1+O(\eta^2)\bigr)$，$\lvert\mathsf o_\perp\rvert$ 与 $\eta^2\mathsf o_r/(2\sqrt2)$ 相差不超过 $C\eta^2\lvert r\cdot v\rvert$；从沿到垂直的 $C\eta^2$ 除以 $\eta^2$ 是 $\mathsf o_r^{\prime}$ 里的 $C_1$ 项，从垂直到沿的 $C\eta$ 乘以 $\eta^2$ 是 $r\cdot v'$ 里的 $C_3\eta^3$ 项。
5. 永远进不去的初态。记 $\mathcal D_\circ$ 为 $\mathcal D$ 里最大本征向量在某个四面体的内部的态。$\eta$ 足够小时，对每一条行的序列，轨道永远不进入 $\mathcal D_\circ$ 的正定初态构成九维的勒贝格零测集。

证明。第 4 条。$s\in\mathcal W$ 把每个顶点标架映回自身，所以 $E_a$ 与 $X\mapsto sXs$ 交换（「十二面镜子与九十六个四面体」第 2 条），$E_a\tau^\pm$ 是 $E_a\tau$ 的偶部与奇部；共轭保持乘法，偶乘偶、奇乘奇是偶，偶乘奇是奇，所以 $(E_a\tau)^2$ 的奇部是 $AB+BA$，$A=E_a\tau^+$，$B=E_a\tau^-$。$A$ 与 $s$ 交换，所以 $Ar=\alpha r$（$\alpha=r^{\!\top}Ar$）并保持 $r^\perp$；奇矩阵 $B$ 满足 $r^{\!\top}Br=0$（$sr=-r$，$sBs=-B$），所以 $B=r\check x^{\!\top}+\check xr^{\!\top}$，$\check x=Br$；直接相乘，$AB+BA=r\bigl((A+\alpha)\check x\bigr)^{\!\top}+(A+\alpha)\check x\,r^{\!\top}$，即得式子（$\alpha,\check x$ 只在这个证明里）。块的估计：$\tau^+=\lambda\bigl(v_rv_r^{\!\top}+(r\cdot v)^2rr^{\!\top}\bigr)+\eta^2\tfrac12(\Upsilon+s\Upsilon s)$，$v_r=v-(r\cdot v)r$，所以 $\tau^+$ 在 $r^\perp$ 上与秩一的投影 $\mathring v\mathring v^{\!\top}$ 相差 $O(\eta^2)$。于是 $A$ 在 $r^\perp$ 上的最大本征值 $\mu\ge1-C\eta$，本征向量 $\psi=\mathring v+O(\eta)$（$\mu,\psi$ 只在这个证明里），其余本征值不超过 $C\eta$；$\alpha\le C\eta$；$x\mapsto E_a(rx^{\!\top}+xr^{\!\top})r$ 是恒等加上 $O(\eta)$。所以 $\mathfrak L_a(\tau^+)x=\mu(\psi\cdot x)\psi+O(\eta)\lvert x\rvert$；$x=\mathring v$ 时余项是 $\alpha\psi+O(\eta^2)$（$A-\mu\psi\psi^{\!\top}$ 作用在 $\mathring v+O(\eta)$ 上是 $O(\eta^2)$），$x\perp\mathring v$ 时 $\psi\cdot x=O(\eta)\lvert x\rvert$。分母在 $\mu^2$ 与 $\mu^2+C\eta^2$ 之间。一拍之后的偶部是 $\bigl(A^2+B^2\bigr)/\operatorname{Tr}(E_a\tau)^2$，$B^2$ 在 $r^\perp$ 上是 $\check x\check x^{\!\top}$，而 $\check x$ 沿 $\psi$ 的分量不超过 $C\eta$、垂直的部分不超过 $C\eta^2$，所以 $\mathring v'=\psi+O(\eta^2)$。把这些合起来即得两个不等式。

第 5 条。用到的一般事实（文献结果，未在本书形式化）：反函数定理；连续可微的映射把零测集映成零测集；富比尼定理。每一拍在正定的态上是单射，微分可逆：$E_a$ 是可逆的线性映射，保持正定；$R\mapsto R^2/\operatorname{Tr}R^2$ 在迹为一的正定矩阵上是单射（正定矩阵的正定平方根唯一），它的微分 $H\mapsto(RH+HR)/\operatorname{Tr}R^2-2\operatorname{Tr}(RH)\,R^2/(\operatorname{Tr}R^2)^2$ 在 $\operatorname{Tr}H=0$ 上的核为零（$R$ 正定时 $H\mapsto RH+HR$ 可逆，所以 $RH+HR$ 是 $R^2$ 的倍数时 $H$ 是 $R$ 的倍数，迹为零推出 $H=0$）。所以 $n$ 拍是正定态到一个开集上的微分同胚，零测集的原像零测。下面的集合都是可测的：每一拍连续，每个条件是有限拍上的闭条件或开条件的可数交。

分类。设轨道永远不进入 $\mathcal D_\circ$。取最大的 $k$ 使 $\lambda_k\ge\mathfrak r_+\lambda_1$ 在每一拍成立。$k\ge2$ 时，由第 1 条，$k<4$ 时从某一拍起 $\lambda_{k+1}\le2\eta^2\lambda_1$：这是情形（b）。$k=1$ 时，由第 1 条，从某一拍 $n_1$ 起最大本征值不小于 $1-\eta^2$；由第 3 条，每面镜子要么在 $n_1$ 之后的某一拍合格（此后一直合格），要么永远不合格（情形（c））；十二面都在某一拍合格时，最后一面合格之后四拍态在 $\mathcal D$ 里，此后最大本征向量所在的层不变（「回到模型」第 1 条），它不在四面体的内部，就在某面镜子上（情形（a））。三种情形各是零测集的原像的可数并。

（a）某一拍最大本征值单重且最大本征向量在某面镜子 $r$ 上。在最大本征值单重处取定本征向量的符号，$r\cdot v$ 是光滑函数；在它的零点上，沿 $rv^{\!\top}+vr^{\!\top}$（迹为零）的方向导数是 $\sum_{j\ge2}(r\cdot v_j)^2/(\lambda_1-\lambda_j)>0$（$v_j$ 是其余的本征向量，$r\perp v$，所以和不为零），零点集是光滑超曲面，零测。

（b）从某一拍 $n_0$ 起 $\lambda_k\ge\mathfrak r_+\lambda_1$，并且 $k<4$ 时 $\lambda_{k+1}\le2\eta^2\lambda_1$（$k=2,3,4$）。在这样的态上，记 $\mathfrak P$ 为最大的 $k$ 个本征值的谱投影，劈裂 $\mathfrak S=k\,\mathfrak P\tau\mathfrak P/\operatorname{Tr}(\mathfrak P\tau)-\mathfrak P$（$\mathfrak P$ 的像上迹为零的对称算子），下块 $(I-\mathfrak P)\tau(I-\mathfrak P)/\operatorname{Tr}(\mathfrak P\tau)$。三者是有谱隙处的光滑坐标（$k=2,3,4$ 时维数依次是 $4,2,3$；$3,5,1$；$0,9,0$），$\mathfrak P$ 与下块固定时态是 $\mathfrak S$ 的仿射函数，这些仿射平面（维数 $\tfrac12k(k+1)-1$）铺满这片区域，局部地是乘积。不去相干时，一拍保持 $\mathfrak P$，把 $\mathfrak S$ 送到 $\bigl(2\mathfrak S+\mathfrak S^2-\tfrac1k\lVert\mathfrak S\rVert^2\mathfrak P\bigr)/\bigl(1+\tfrac1k\lVert\mathfrak S\rVert^2\bigr)$，把下块送到它的平方的 $k$ 倍除以同一个分母（态与 $\mathfrak P+\mathfrak S$ 加上 $k$ 倍下块成比例，平方即得）；去相干在这组坐标里是恒等加上 $\eta$ 乘以一个光滑映射。这片区域里 $\lVert\mathfrak S\rVert\le C\eta$（$1-\mathfrak r_+\le3\eta$），下块不超过 $C\eta^2$。所以对两个这样的、相距不超过 $C\eta$ 的态，记 $X=\lVert\mathfrak S-\tilde{\mathfrak S}\rVert$，$Y$ 为两者的 $\mathfrak P$ 之差与下块之差的范数之和（只在这个证明里；两个态的 $\mathfrak P$ 可以不同，劈裂、谱投影与下块都当作 $4\times4$ 矩阵相减，范数都取 $4\times4$ 矩阵的弗罗贝尼乌斯范数）。两态相距不超过 $C\eta$，由外尔不等式，连线上每个态的本征值与一端的相差不超过 $C\eta$，而一端的第 $k$ 与第 $k+1$ 个本征值相差不小于 $\tfrac14(1-3\eta)-2\eta^2$，所以连线上谱隙不关上，坐标在整条连线上光滑；一拍之后 $X'\ge(2-C\eta)X-C\eta Y$，$Y'\le(1+C\eta)Y+C\eta X$。设同一张平面上两个不同的态都从第 $n_0$ 拍起满足（b）：那一拍 $Y=0<X$；归纳得 $Y\le X$，$X$ 每拍至少乘以 $2-2C\eta$（$Y'\le(1+2C\eta)X\le X'$），而 $X\le\lVert\mathfrak S\rVert+\lVert\tilde{\mathfrak S}\rVert\le C\eta$，矛盾。所以每张平面上至多一个，由富比尼定理，第 $n_0$ 拍的这些态零测。$k=4$ 时平面就是整个态空间，这样的态只有平谱 $I/4$，它是每一拍的不动点。

（c）从某一拍 $n_0$ 起最大本征值不小于 $1-\eta^2$，并且镜子 $r$ 永远不合格。用第 4 条的线性坐标 $(\tau^+,\mathsf o)$；对固定的 $\tau^+$，$\mathsf o$ 的三维空间被平行于 $\mathring v$ 的直线铺满，取这些直线为纤维（$\tau^+$ 与 $\mathsf o_\perp$ 固定，$\mathsf o_\parallel$ 变动）。由第 3 条，第 $n_0+j$ 拍 $\mathsf o_r\le2(C\eta)^j$，$\lvert r\cdot v\rvert<8C_3\eta^3\mathsf o_r$；又 $\mathsf o=\lambda(r\cdot v)v_r+\eta^2\bigl(\Upsilon r-(r^{\!\top}\Upsilon r)r\bigr)$，后一个向量的长度是 $\mathsf o_r/(2\sqrt2)$，所以 $\lvert\mathsf o\rvert\le C\eta^2(C\eta)^j$，并且 $\lvert r\cdot v\rvert\le\eta$，第 4 条适用。设同一条直线上两个不同的态都从第 $n_0$ 拍起满足（c），记第 $n_0+j$ 拍 $X_j,Y_j$ 为 $\mathsf o-\tilde{\mathsf o}$ 沿第一条轨道的 $\mathring v$ 的分量与垂直于它的部分的长度，$Z_j=\lVert\tau^+-\tilde\tau^+\rVert$，$\mathfrak b_j=\lvert\mathsf o\rvert+\lvert\tilde{\mathsf o}\rvert\le C\eta^2(C\eta)^j$（只在这个证明里）。由第 4 条，

$$
\begin{aligned}
X_{j+1}&\ge(1-C\eta)X_j-C\eta Y_j-C\mathfrak b_j\bigl(Z_j+\mathfrak b_jX_j+\mathfrak b_jY_j\bigr),\\
Y_{j+1}&\le C\eta^2X_j+C\eta Y_j+C\mathfrak b_j\bigl(Z_j+\mathfrak b_jX_j+\mathfrak b_jY_j\bigr),\\
Z_{j+1}&\le(1+C\eta)Z_j+C\mathfrak b_j(X_j+Y_j).
\end{aligned}
$$

理由：$\mathsf o'-\tilde{\mathsf o}'$ 是 $\mathfrak L_a(\tau^+)(\mathsf o-\tilde{\mathsf o})/\operatorname{Tr}(E_a\tau)^2$ 加上两个系数之差乘以 $\tilde{\mathsf o}$；前者用第 4 条的块估计；$\mathfrak L_a$ 对 $\tau^+$ 线性、分母不小于 $\tfrac12$ 且对 $\mathsf o$ 是二次的，所以系数之差不超过 $C(Z_j+\mathfrak b_j\lvert\mathsf o-\tilde{\mathsf o}\rvert)$。偶部：$\tau^+\mapsto\Theta(E_a\tau^+)$ 在近纯的偶的态上的李普希茨常数不超过 $1+C\eta$（$\Theta$ 在纯态处的微分是到“转动 $v$ 的方向”上的正交投影，范数为一；$E_a$ 不增加弗罗贝尼乌斯范数，$E_a\tau^+$ 离纯态 $O(\eta)$），$B^2$（第 4 条证明里的 $B$）与分母贡献 $C\mathfrak b_j\lvert\mathsf o-\tilde{\mathsf o}\rvert$。第 $n_0$ 拍 $X_0>0$，$Y_0=Z_0=0$。记 $\mathfrak q=(1+C\eta)/(1-2C\eta)$，$\mathfrak z_j=Z_j/(\mathfrak q^jX_j)$（只在这个证明里），$C'$ 取下面累加时出现的常数的两倍，与 $j$、$\eta$ 无关。对 $j$ 归纳：$X_j\ge(1-2C\eta)^jX_0$，$Y_j\le\eta X_j$，$\mathfrak z_j\le C'\eta^2$。设到第 $j$ 拍成立，则 $\mathfrak b_jZ_j\le CC'\eta^4(C\eta\mathfrak q)^jX_j\le CC'\eta^4X_j$；代入前两式，$\eta$ 足够小时 $X_{j+1}\ge(1-2C\eta)X_j$，$Y_{j+1}\le C\eta^2X_j\le\eta X_{j+1}$；第三式除以 $\mathfrak q^{j+1}X_{j+1}\ge\mathfrak q^j(1+C\eta)X_j$，得 $\mathfrak z_{j+1}\le\mathfrak z_j+C\mathfrak b_j/\mathfrak q^j\le\mathfrak z_j+C\eta^2(C\eta)^j$；由 $\mathfrak z_0=0$ 累加，$\mathfrak z_{j+1}\le C\eta^2\sum_{i\ge0}(C\eta)^i\le2C\eta^2=C'\eta^2$（$C\eta\le\tfrac12$）。于是 $(1-2C\eta)^jX_0\le X_j\le\mathfrak b_j\le C\eta^2(C\eta)^j$，$C\eta<1-2C\eta$ 时令 $j\to\infty$ 得 $X_0=0$，矛盾。所以每条直线上至多一个，由富比尼定理（先对每个 $\tau^+$ 在 $\mathsf o$ 的三维空间里，再对 $\tau^+$），第 $n_0$ 拍的这些态零测。

**结论（手工推导）。**

6. 存在 $\eta_{**}$，$0<\eta_{**}\le\eta_*$，使 $0<\eta\le\eta_{**}$ 时，对勒贝格几乎所有的单叶的态（迹为一的 $4\times4$ 半正定矩阵，九维）作初态，行的链的初始行任意，几乎必然：轨道在有限拍进入 $\mathcal D_\circ$；从进入的那一拍起，「回到模型」第 7、8 条成立：最大本征向量趋于那一拍最大本征向量所在的四面体的根线，态在这条根线所在的根标架里的六个非对角元以指数速度趋于零，对 $a=1,2,3$，$\tfrac1n\ln\lvert\mathsf y_a(v_n)\rvert$ 趋于 $-\gamma_c$，$\ln\lvert\tau_{a4}(n)\rvert-\ln M_a^{+}(n)$ 收敛到一个有限的数。

证明。用到的一般事实（文献结果，未在本书形式化）：富比尼定理；强马氏性。$\eta_{**}$ 取第 1 到 5 条与「回到模型」第 7 条里“$\eta$ 足够小”的最小者。半正定而不正定的态构成零测集。“轨道永远不进入 $\mathcal D_\circ$”是初态与行的序列的乘积空间里的可测集（第 $n$ 拍是否在 $\mathcal D_\circ$ 里只依赖前 $n$ 个行），由第 5 条，它对每条行的序列的截口零测；由富比尼定理，对勒贝格几乎所有的初态，它关于行的链的概率为零。进入 $\mathcal D_\circ$ 的第一拍是停时；由强马氏性，此后的行是从那一拍的行出发的同一条链，而「回到模型」第 7、8 条对 $\mathcal D_\circ$ 里的每个态与任意的初始行成立（四面体的内部三个 $\mathsf y_a$ 都不为零；$M_a^{+}$ 从哪一拍算起只把极限改变一个有限的数，第 8 条），即得。

7. 这条结论没有说的事。$\eta_{**}$ 有多大没有估计，$\eta$ 不小时没有结论；第 1 条对 $\eta\le\tfrac18$ 与每一条门序列成立，其余各条要 $\eta$ 足够小。例外的零测集不空，例如：平谱 $I/4$，每一拍的不动点；在一个根标架上对角、对角元按一种配对两两相等的态，例如在 $z_1,z_2$ 上为 $p$、在 $z_3,z_4$ 上为 $q$（$p>q$，记号同「在一面镜子上看」），三行把四个根向量配成三种对，配成 $\{z_1,z_2\}$、$\{z_3,z_4\}$ 的那一行去相干时这两对里的对角元各自相等、不动，另两行配成的两对都是 $(p,q)$、被同样地拉近，平方之后仍是“$z_1,z_2$ 上相等、$z_3,z_4$ 上相等”，所以最大本征值永远是二重的，永远不到 $1-\eta^2$，这样的态本来就在根标架上对角，但最大本征值的本征空间是 $z_1,z_2$ 张成的平面，不趋于任何一条根线（这一族在情形（b）的 $k=2$ 里，劈裂每拍约放大一倍，双精度下随根标架与配对不同，有的几十到一百多拍就离开它，有的一直精确地留在上面，「数值」）；J.5「根的锥」第 8 条的四十八个公共面上的态（其中有“顶点—顶点—顶点”三角形上的纯态与顶点族），它们被一面镜子固定，最大本征值单重时最大本征向量永远在这面镜子上或就是它的根向量，永远不进入 $\mathcal D_\circ$，不是平谱的几乎必然不趋于任何根标架。对给定的初态，趋于哪一个根标架要到进入 $\mathcal D_\circ$ 的那一拍才定出：随机的混合初态里约百分之二到五，那一拍最大本征向量离得最近的根线不是初态的最大本征向量离得最近的那一条（「数值」）。初态在某个四面体的锥里时（「十二面镜子与九十六个四面体」第 6 条），最大本征向量永远在这个闭四面体里，所以趋于的就是这个四面体的根线，从初态就能读出；更一般地，初态在根线 $r$ 的锥 $\mathcal A_r$ 里时，由 J.5「根的锥」，趋于的是 $r$ 所在的根标架。反过来，第 6 条里的轨道有限拍之后进入它趋于的根线 $r$ 的锥 $\mathcal A_r$，此后一直在里面：在另两个根标架里、按 $r=\tfrac12(z_1+z_2+z_3+z_4)$ 取了号的基里（这里的 $z_1,\dots,z_4$ 同 J.5「根的锥」），非对角元 $z_i^{\!\top}\tau z_j$ 是 $\lambda(z_i\cdot v)(z_j\cdot v)+\eta^2z_i^{\!\top}\Upsilon z_j$（$v$ 取 $r\cdot v>0$ 的一侧），前一项趋于 $\tfrac14\lambda$，而 $\Upsilon$ 半正定、迹不超过一，$\lvert z_i^{\!\top}\Upsilon z_j\rvert\le\tfrac12$，所以下极限不小于 $\tfrac14(1-3\eta^2)>0$；所以 $\eta\le\eta_{**}$ 时，勒贝格几乎所有的态几乎必然进入某个锥。从进入 $\mathcal D_\circ$ 的那一拍起，到达根标架旁所需的拍数有「多久到」第 6 条的指数尾；进入之前的拍数没有估计（那里第 8 条）。

## 多久到：到达根线旁的时间 {#sec-klein64-arrival-time}

「趋于根线」与「回到模型」回答了“去哪里”：镜面之外的态几乎必然趋于离它最近的根线，到了根线旁，到根线的距离的对数每 $12/\eta^2$ 拍下降一。还没有回答的是“多久到”：要多少拍才进入根线旁。答案是：以 $\eta^{-2}$ 拍为单位，到达时间有指数的尾，上界对初态的依赖只通过初态到面与链所在的七面镜子的距离的对数（第 2、6 条）；并且快不了：从离面 $\delta$ 处出发，对每一条轨道（模型里对每一条门序列）至少要约 $12\ln\tfrac1\delta$ 个单位，从离顶点线 $\delta$ 处出发，以接近一的概率至少要约 $12\ln\tfrac1\delta$ 个单位（第 3、4、7 条）。用到的是本页已有的三件工具：$\ln(1-\mathsf k)$ 的变化率是 $\mathsf q_0$、没有噪声项（「交比」第 5 条）；链旁的函数 $\mathsf G$ 的漂移在链上是 $\tfrac2{81}$（「趋于根线」第 2 条）；模型里镜子形式的对数对离镜面多近一致的一拍展开（「回到模型」第 2、3 条）。前两件组合成一个在面旁按指数递减的函数 $\mathfrak V$，于是到达分成两段：离开面旁，所需时间的指数矩不超过 $\mathfrak V$ 的初值；从面旁之外的一个紧集出发，有一个一致的时刻，在它之前以至少一半的概率到达，否则重来，几何地重复。先对极限扩散证明，再照搬到 $\eta$ 足够小的模型。所有常数都没有估计。

本节用「趋于根线」的根标架坐标与“链”，取定那里第 7 条的 $\mathsf e$ 与 $\varepsilon'$（$\mathsf E$ 里为零的 $\mathsf y_a$ 不计入；$\varepsilon'$ 必要时再取小，它与 $\eta$ 无关），以及 $0<\varepsilon\le\tfrac14\varepsilon'$。对极限扩散，记 $\mathfrak T$ 为 $\mathsf E(v_{\mathsf t})$ 第一次小于 $\varepsilon$ 的时刻，$\mathfrak T'$ 为 $\mathsf E(v_{\mathsf t})\ge\varepsilon'$ 的时刻的上确界（没有这样的时刻时为 $0$）；对模型，$\mathfrak T_\eta$ 为 $\mathsf E(v_n)<\varepsilon$ 的第一拍，$\mathfrak T_\eta'$ 为 $\mathsf E(v_n)\ge\varepsilon'$ 的最后一拍（没有时为 $0$）。$\mathfrak T'$ 之后轨道一直在 $\{\mathsf E<\varepsilon'\}$ 里，按「趋于根线」第 8 条（模型里「回到模型」第 7 条）的速率趋于根线。

**一个在面旁按指数递减的函数（关于极限扩散，手工推导）。**

1. 取 $\mathfrak a,\mathfrak a'>0$，令

   $$
   \mathfrak V=(1-\mathsf k)^{-\mathfrak a}\,e^{-\mathfrak a'\mathsf G}.
   $$

   它定义在闭四面体去掉闭的“顶点—顶点—顶点”面（含链）之后的部分上，在那里光滑，不小于一个正数 $\inf\mathfrak V$，趋于面或链时趋于 $+\infty$。$\ln\mathfrak V$ 是八个镜子形式 $\mathsf y_4\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3$ 的对数的实系数线性组合加一个常数，并且

   $$
   \ln\mathfrak V\le C\Bigl(1+\sum_\ell\ln\frac1{\lvert\ell\rvert}\Bigr),
   $$

   和取其中除 $\mathsf y_4+\mathsf y_1+\mathsf y_2+\mathsf y_3$ 外的七个；它们在闭四面体里只在面与链上为零，$\tfrac12\lvert\ell\rvert$ 是到这面镜子的距离的正弦。对每个 $\mathfrak a>0$，$\mathfrak a'$ 足够小时，有 $\mathfrak l>0$ 与面（含链）在闭四面体里的一个开邻域 $\mathcal U$，$\mathcal U$ 的闭包与 $\{\mathsf E\le\varepsilon'\}$ 不交，使在 $\mathcal U$ 里面之外的每一点（四面体的内部、墙与弧上的点都算）

   $$
   \mathsf L\mathfrak V\le-\mathfrak l\,\mathfrak V .
   $$

证明。$\ln\mathfrak V=-\mathfrak a\ln(1-\mathsf k)-\mathfrak a'\mathsf G$；$1-\mathsf k=\mathsf q_-/\mathsf q_+$，$\mathsf q_\pm$ 各是四个镜子形式之积的 $\tfrac14$（「交比」第 2 条），$\mathsf G$ 是 $\ln\mathsf q_+$ 减去方括号里三个镜子形式的对数之和的 $\tfrac{46}{27}$ 倍（「趋于根线」第 2 条），即得线性组合。下界：$1-\mathsf k\le1$，$\mathsf G$ 有上界。趋于无穷：在面的内部旁 $\mathsf q_-$ 的因子 $\mathsf y_4-\mathsf y_1-\mathsf y_2-\mathsf y_3$ 趋于零而 $\mathsf q_+$ 有正的下界；在链旁 $\mathsf G\to-\infty$。对数的上界：$\mathsf q_+\le\tfrac14$，所以 $(1-\mathsf k)^{-1}\le(4\mathsf q_-)^{-1}$，$4\mathsf q_-$ 是面的因子与方括号的三个因子之积；$-\mathsf G=-\ln\mathsf q_++\tfrac{46}{27}\ln[\cdots]$，方括号有上界，$\mathsf q_+$ 的因子 $\mathsf y_4+\mathsf y_1+\mathsf y_2+\mathsf y_3\ge\mathsf y_4\ge\tfrac1{\sqrt2}$。不等式：由「交比」第 5 条，$\mathsf L\ln(1-\mathsf k)=\mathsf q_0$ 且 $\mathsf A\nabla\ln(1-\mathsf k)=0$；对 $\mathsf f=\ln\mathfrak V$ 用「趋于根线」开头的 $\mathsf L(\chi\circ\mathsf f)$（$\chi=\exp$），

$$
\frac{\mathsf L\mathfrak V}{\mathfrak V}=-\mathfrak a\,\mathsf q_0-\mathfrak a'\,\mathsf L\mathsf G+\tfrac12\mathfrak a'^2\,\nabla\mathsf G\cdot\mathsf A\nabla\mathsf G .
$$

$\mathsf L\mathsf G$ 与 $\nabla\mathsf G\cdot\mathsf A\nabla\mathsf G$ 是多项式（「趋于根线」第 2 条），记 $C_{\mathsf G}$ 为两者的绝对值在球面上的最大值。链旁：$\mathsf L\mathsf G$ 在链上等于 $\tfrac2{81}$，所以链在闭四面体里有开邻域 $\mathcal U_1$（$C_{\mathsf G},\mathcal U_1,\mathcal U_2,\mathfrak l_0$ 只在这个证明里），其中 $\mathsf L\mathsf G\ge\tfrac1{81}$；那里 $-\mathfrak a\mathsf q_0\le0$，右边不超过 $-\tfrac{\mathfrak a'}{81}+\tfrac12\mathfrak a'^2C_{\mathsf G}\le-\tfrac{\mathfrak a'}{162}$，只要 $\mathfrak a'\le1/(81C_{\mathsf G})$。面的其余部分：面上 $\mathsf q_0=4\mathsf y_1\mathsf y_2\mathsf y_3\mathsf y_4$ 只在某个 $\mathsf y_a=0$ 处为零，即只在面的边界（链）上，所以在紧集“面去掉 $\mathcal U_1$”上 $\mathsf q_0$ 有正的下界，在它的一个开邻域 $\mathcal U_2$ 里 $\mathsf q_0$ 不小于某个 $2\mathfrak l_0>0$；那里右边不超过 $-2\mathfrak a\mathfrak l_0+\tfrac32\mathfrak a'C_{\mathsf G}\le-\mathfrak a\mathfrak l_0$，只要 $\mathfrak a'\le\min\{1,\ \tfrac23\mathfrak a\mathfrak l_0/C_{\mathsf G}\}$。取 $\mathcal U=\mathcal U_1\cup\mathcal U_2$，$\mathfrak l=\min\{\tfrac{\mathfrak a'}{162},\ \mathfrak a\mathfrak l_0\}$。面上某个 $\mathsf y_a\ge\tfrac13\mathsf y_4\ge\tfrac1{3\sqrt2}$，把 $\varepsilon'$ 取得小于 $(3\sqrt2)^{-\mathsf e}$，紧集 $\{\mathsf E\le\varepsilon'\}$ 就与闭的面不交，$\mathcal U_1,\mathcal U_2$ 可以取得闭包与它不交。墙与弧上 $\mathsf k=0$，$\mathfrak V$ 在那里仍光滑（$\mathsf k$ 在链之外光滑），上式逐点成立；$\mathcal U_2$ 里 $\mathsf q_0>0$，所以墙与弧在 $\mathcal U$ 里的点都在 $\mathcal U_1$ 里。

**到达时间的指数尾（关于极限扩散，手工推导）。**

2. 存在 $\mathfrak c,\mathfrak p>0$ 与 $C$，使从四面体的内部、一面墙的内部或一条“根—顶点”弧的内部的任一点 $v_0$ 出发，对一切 $\mathsf t\ge0$

   $$
   \Pr(\mathfrak T>\mathsf t)\le C\,\mathfrak V(v_0)^{\mathfrak p}\,e^{-\mathfrak c\mathsf t},\qquad \Pr(\mathfrak T'>\mathsf t)\le C\,\mathfrak V(v_0)^{\mathfrak p}\,e^{-\mathfrak c\mathsf t}.
   $$

   所以 $\mathbb E\,\mathfrak T$ 与 $\mathbb E\,\mathfrak T'$ 都不超过 $\bigl(\ln C+\mathfrak p\ln\mathfrak V(v_0)\bigr)/\mathfrak c$，由第 1 条不超过 $C\bigl(1+\sum_\ell\ln\tfrac1{\lvert\ell(v_0)\rvert}\bigr)$（七个镜子形式）：到达所需的时间以 $\eta^{-2}$ 拍为单位，其上界至多与初态到面、链所在镜子的距离的对数成正比，尾是指数的。

证明。用到的一般事实（文献结果，未在本书形式化）：「趋于根线」第 8、9 条证明开头列出的那些；法图引理；赫尔德不等式与延森不等式；马尔可夫不等式。记 $\mathcal M$ 为闭四面体去掉 $\mathcal U$：它是紧的，不碰面，它的点在四面体的内部、墙的内部、弧的内部或根线上。（i）回到 $\mathcal M$。$\mathcal M$ 上 $\mathfrak V$ 光滑、有界，记 $C_{\mathcal M}=\max_{\mathcal M}(\mathsf L\mathfrak V+\mathfrak l\mathfrak V)^+$（它与下文的 $\mathfrak t_i,\mathfrak F,\mathfrak R,C_{\mathcal M}'$ 只在这个证明里）；连同第 1 条，在闭四面体去掉面处 $\mathsf L\mathfrak V\le-\mathfrak l\mathfrak V+C_{\mathcal M}$。从 $\mathcal U$ 里出发，记 $\mathfrak t_0$ 为进入 $\mathcal M$ 的时刻。停在 $\mathfrak t_0$ 与 $\mathfrak V$ 第一次达到 $m$ 的时刻，由伊藤公式 $e^{\mathfrak l\mathsf t}\mathfrak V(v_{\mathsf t})$ 是非负上鞅；轨道在有限时间内到不了面与链（「趋于根线」第 1 条的推论），所以 $m\to\infty$ 时后一个时刻趋于无穷，由法图引理 $\mathbb E\,e^{\mathfrak l\mathfrak t_0}\le\mathfrak V(v_0)/\inf\mathfrak V$。同样，从任一点出发 $\mathbb E\,\mathfrak V(v_{\mathsf t})\le\mathfrak V(v_0)+C_{\mathcal M}\mathsf t$。（ii）$\mathcal M$ 上一致的时刻。对 $\mathcal M$ 的每一点 $u$，由「趋于根线」第 8 条（根线上 $\mathsf E=0$），有时刻 $\mathsf t_u$ 使从 $u$ 出发 $\Pr\bigl(\tilde{\mathsf E}(v_{\mathsf t_u})<\varepsilon\bigr)>\tfrac34$（$\tilde{\mathsf E}$ 同第 9 条证明）；开集的概率对初态下半连续，所以这在 $u$ 在球面上的一个开邻域里成立。$\mathcal M$ 紧，被有限个这样的邻域盖住，记 $\mathsf t_{\mathcal M}$ 为它们的时刻的最大值。从 $\mathcal M$ 的点出发轨道留在闭四面体里，$\tilde{\mathsf E}=\mathsf E$，而“到时刻 $\mathsf t$ 为止到达过”对 $\mathsf t$ 单调，所以从 $\mathcal M$ 的每一点出发 $\Pr(\mathfrak T\le\mathsf t_{\mathcal M})>\tfrac34$。这正是第 9 条证明（a）的做法；那里的紧集在开四面体里，这里的 $\mathcal M$ 含墙、弧与根线上的点，论证不变，因为第 8 条对这几层都成立，$\tilde{\mathsf E}$ 在整个球面上连续，而且用的是单调的到达事件，不必经过那里的 $\varepsilon/\varepsilon'$ 一步。（iii）一轮。从 $u\in\mathcal M$ 出发，记 $\mathfrak F=\{\mathfrak T>\mathsf t_{\mathcal M}\}$，$\mathfrak R$ 为 $\mathsf t_{\mathcal M}$ 之后第一次进入 $\mathcal M$ 所需的时间。由马氏性与（i），$\mathbb E\,e^{\mathfrak l\mathfrak R}\le\mathbb E\,\mathfrak V(v_{\mathsf t_{\mathcal M}})/\inf\mathfrak V\le C_{\mathcal M}'$，$C_{\mathcal M}'=\bigl(\max_{\mathcal M}\mathfrak V+C_{\mathcal M}\mathsf t_{\mathcal M}\bigr)/\inf\mathfrak V$。取 $0<\mathfrak p<1$，$\mathfrak c=\mathfrak p\mathfrak l$，由赫尔德不等式（指数 $1/(1-\mathfrak p)$ 与 $1/\mathfrak p$）

$$
\mathbb E\bigl[1_{\mathfrak F}\,e^{\mathfrak c(\mathsf t_{\mathcal M}+\mathfrak R)}\bigr]\le e^{\mathfrak c\mathsf t_{\mathcal M}}\Pr(\mathfrak F)^{1-\mathfrak p}\bigl(\mathbb E\,e^{\mathfrak l\mathfrak R}\bigr)^{\mathfrak p}\le\tfrac14\bigl(4e^{\mathfrak l\mathsf t_{\mathcal M}}C_{\mathcal M}'\bigr)^{\mathfrak p}.
$$

右边在 $\mathfrak p\to0$ 时趋于 $\tfrac14$；取 $\mathfrak p$ 小使它不超过 $\tfrac12$。这一步把“失败”与“回来得慢”分开：失败的概率不超过 $\tfrac14$，回来所需时间的指数矩 $C_{\mathcal M}'$ 可以很大，但只以 $\mathfrak p$ 次幂进来。（iv）几何次试验。第 $i$ 轮从 $\mathfrak t_{i-1}$ 开始（$\mathfrak t_0$ 是第一次进入 $\mathcal M$ 的时刻，从 $\mathcal M$ 里出发时为零），失败时 $\mathfrak t_i$ 是 $\mathfrak t_{i-1}+\mathsf t_{\mathcal M}$ 之后第一次进入 $\mathcal M$ 的时刻。前 $j$ 轮失败、第 $j+1$ 轮成功时 $\mathfrak T\le\mathfrak t_j+\mathsf t_{\mathcal M}$。由强马氏性与（iii），对 $j$ 归纳，前 $j$ 轮都失败的事件上 $e^{\mathfrak c(\mathfrak t_j-\mathfrak t_0)}$ 的期望不超过 $2^{-j}$，所以

$$
\mathbb E\,e^{\mathfrak c\mathfrak T}\le e^{\mathfrak c\mathsf t_{\mathcal M}}\,\mathbb E\,e^{\mathfrak c\mathfrak t_0}\sum_{j\ge0}2^{-j}\le2e^{\mathfrak c\mathsf t_{\mathcal M}}\Bigl(\frac{\mathfrak V(v_0)}{\inf\mathfrak V}\Bigr)^{\mathfrak p},
$$

最后一步是延森不等式与（i）：$\mathbb E\,e^{\mathfrak p\mathfrak l\mathfrak t_0}\le(\mathbb E\,e^{\mathfrak l\mathfrak t_0})^{\mathfrak p}$。由马尔可夫不等式得 $\mathfrak T$ 的界，由延森不等式得 $\mathbb E\,\mathfrak T$ 的界。（v）$\mathfrak T'$。从 $\mathsf E\le\varepsilon$ 的点出发，在走出 $\{\mathsf E<\varepsilon'\}$ 之前 $e^{\mathfrak l_1\mathsf t}\mathsf E$ 是非负上鞅，$\mathfrak l_1=\tfrac{\mathsf e}{24}(1-5\mathsf e)$（「趋于根线」第 7 条；$\mathfrak l_1,\mathfrak c'$ 只在这个证明里），走出时 $\mathsf E=\varepsilon'$，所以记 $\mathfrak u$ 为走出所需的时间（只在这个证明里），走出的事件上 $e^{\mathfrak l_1\mathfrak u}$ 的期望不超过 $\varepsilon/\varepsilon'\le\tfrac14$；走出的点在 $\mathcal M$ 里（$\mathcal U$ 的闭包与 $\{\mathsf E\le\varepsilon'\}$ 不交），由（iv）从那里再次到达所需时间的 $e^{\mathfrak c\,\cdot}$ 的期望不超过 $2e^{\mathfrak c\mathsf t_{\mathcal M}}(\max_{\mathcal M}\mathfrak V/\inf\mathfrak V)^{\mathfrak p}$。把 $\mathfrak c$ 换成更小的 $\mathfrak c'\le\mathfrak l_1$，后者换成它的 $\mathfrak c'/\mathfrak c$ 次幂（延森不等式），$\mathfrak c'$ 小时“走出再回来”一圈的 $e^{\mathfrak c'\cdot}$ 在走出的事件上的期望不超过 $\tfrac12$。$\mathfrak T'$ 不超过最后一次到达的时刻，同（iv）的几何级数给出 $\mathbb E\,e^{\mathfrak c'\mathfrak T'}\le2\,\mathbb E\,e^{\mathfrak c'\mathfrak T}\le C\,\mathfrak V(v_0)^{\mathfrak p}$（用 $\mathfrak V\ge\inf\mathfrak V$ 把次幂换回 $\mathfrak p$）。两式取较小的 $\mathfrak c$。

**快不了（关于极限扩散，手工推导）。**

3. 面旁：对每一条轨道。闭四面体里 $\mathsf q_0\le\tfrac1{12}$，等号只在面的中心 $\mathsf y_1=\mathsf y_2=\mathsf y_3=\tfrac1{2\sqrt3}$、$\mathsf y_4=\tfrac{\sqrt3}2$。由 $\tfrac{d}{d\mathsf t}\ln(1-\mathsf k)=\mathsf q_0$（没有噪声项），$1-\mathsf k(v_{\mathsf t})\le\bigl(1-\mathsf k(v_0)\bigr)e^{\mathsf t/12}$。记 $\mathsf k_\varepsilon$ 为 $\mathsf k$ 在闭四面体里 $\{\mathsf E\le\varepsilon\}$ 上的最大值（$\varepsilon\to0$ 时趋于零，根线上 $\mathsf k=0$）。于是从四面体的内部出发，不论噪声如何，

   $$
   \mathfrak T\ge12\ln\frac{1-\mathsf k_\varepsilon}{1-\mathsf k(v_0)} .
   $$

   在链的一个固定邻域之外，$1-\mathsf k$ 与到面所在镜子的距离之比有正的上下界，所以从离面 $\delta$ 处出发 $\mathfrak T\ge12\ln\tfrac1\delta-C$。同样，$\ln\tfrac{\mathsf k}{1-\mathsf k}$ 的下降率 $\mathsf q_+\le\tfrac14$（「交比」第 2、5 条）给出 $\mathfrak T\ge4\ln\tfrac{\mathsf k(v_0)(1-\mathsf k_\varepsilon)}{(1-\mathsf k(v_0))\mathsf k_\varepsilon}$。
4. 顶点线旁：以接近一的概率。取四面体的一条顶点线 $u$（单位向量），记 $\mathfrak w=\tfrac12\ln\bigl(1-(u\cdot v)^2\bigr)$，它是到这条线的角距离的正弦的对数。对每个 $0<\mathfrak i\le1$，有 $\delta_1>0$，使从四面体的内部、一面墙的内部或一条“根—顶点”弧的内部离 $u$ 的角距离为 $\delta<\delta_1$ 的点出发，记 $\mathfrak T_1$ 为离 $u$ 的角距离第一次达到 $\delta_1$ 的时刻，$\mathfrak D_\delta=\ln(\sin\delta_1/\sin\delta)$，

   $$
   \Pr\bigl(\lvert\mathfrak T_1-12\mathfrak D_\delta\rvert>12\mathfrak i\mathfrak D_\delta\bigr)\le2\Bigl(\frac{\sin\delta}{\sin\delta_1}\Bigr)^{\mathfrak i^2/192},
   $$

   并且 $\mathfrak T\ge\mathfrak T_1$。所以 $\Pr\bigl(\mathfrak T<12(1-\mathfrak i)\mathfrak D_\delta\bigr)\to0$（$\delta\to0$）：离顶点线 $\delta$ 处出发，到达至少要 $(12-o(1))\ln\tfrac1\delta$ 个单位。以趋于一的概率，离开顶点线旁所需的时间两侧都是 $12\ln\tfrac1\delta\,(1+o(1))$；但离开之后到达根线旁还要多久只有第 2 条的上界：离开的点可以贴近面或棱，那里 $\mathfrak V$ 的值不受控制，所以到达时间的上界的常数没有估计，也没有证明它是 $12+o(1)$。

证明。第 3 条。记 $\mathfrak j=\mathsf y_1+\mathsf y_2+\mathsf y_3$（只在这个证明里）。$\mathsf y_1\mathsf y_2\mathsf y_3\le(\mathfrak j/3)^3$，$\mathsf y_1^2+\mathsf y_2^2+\mathsf y_3^2\ge\mathfrak j^2/3$，所以 $\mathsf y_4\le(1-\mathfrak j^2/3)^{1/2}$；四面体里 $\mathfrak j\le\mathsf y_4$，于是 $\mathfrak j^2\le\tfrac34$。$\mathsf q_0\le\tfrac4{27}\mathfrak j^3(1-\mathfrak j^2/3)^{1/2}$，右边的对数对 $\mathfrak j$ 的导数是 $\tfrac3{\mathfrak j}-\tfrac{\mathfrak j}{3-\mathfrak j^2}$，在 $\mathfrak j^2<\tfrac94$ 时为正，所以最大值在 $\mathfrak j^2=\tfrac34$，等于 $\tfrac4{27}\cdot\tfrac{3\sqrt3}8\cdot\tfrac{\sqrt3}2=\tfrac1{12}$。等号要求 $\mathsf y_1=\mathsf y_2=\mathsf y_3=\mathfrak j/3$、$\mathfrak j^2=\tfrac34$ 与 $\mathsf y_4=(1-\mathfrak j^2/3)^{1/2}=\tfrac{\sqrt3}2=\mathfrak j$，即面的中心（例：$4\cdot\bigl(\tfrac1{2\sqrt3}\bigr)^3\cdot\tfrac{\sqrt3}2=\tfrac1{12}$）。到达时 $\mathsf k\le\mathsf k_\varepsilon$，即 $1-\mathsf k\ge1-\mathsf k_\varepsilon$，代入即得。比：$1-\mathsf k=\mathsf q_-/\mathsf q_+$，$4\mathsf q_-$ 是面的因子与方括号的三个因子之积，后三者只在顶点线上为零，$\mathsf q_+$ 只在链上为零，所以在链的邻域之外两者都有正的上下界。第 4 条。用到的一般事实（文献结果，未在本书形式化）：二次变差不超过 $\mathsf t$ 的连续鞅的指数不等式 $\Pr(\sup_{\mathsf t'\le\mathsf t}M_{\mathsf t'}\ge x)\le e^{-x^2/(2\mathsf t)}$（$M$ 只在这个证明里）。三个与 $u$ 正交的单位向量给出 $u$ 旁的线性横向坐标 $\mathsf n$，$\lvert\mathsf n\rvert^2=1-(u\cdot v)^2$。$u$ 是每个 $\mathsf g_a$、$\mathsf h_a$ 与 $\nabla\mathsf U$ 的零点，它们的线性部分都是数乘（「稳定来自噪声」第 2 条），非线性部分比线性部分小一个因子 $O(\lvert\mathsf n\rvert)$，所以那里对 $\ln\lvert\mathsf n\rvert$ 的计算加上相对 $O(\lvert\mathsf n\rvert)$ 的修正：$\mathsf L\mathfrak w=\tfrac1{12}+O(\lvert\mathsf n\rvert)$，$\nabla\mathfrak w\cdot\mathsf A\nabla\mathfrak w=\tfrac56+O(\lvert\mathsf n\rvert)$（另在离 $u$ 为 $10^{-1}$ 到 $10^{-4}$ 的随机点上数值核对，$\mathsf L\mathfrak w$ 与 $\tfrac1{12}$ 之差随距离趋于零，`NUM`）。取 $\delta_1$ 使 $u$ 的 $\delta_1$ 邻域里 $\lvert\mathsf L\mathfrak w-\tfrac1{12}\rvert\le\tfrac{\mathfrak i}{48}$、二次变差率不超过 $1$，并且这个邻域与 $\{\mathsf E<\varepsilon\}$ 不交（那里 $\mathsf E\ge\mathsf y_a^{\mathsf e}$，$\mathsf y_a$ 接近 $\tfrac1{\sqrt2}$），后者给出 $\mathfrak T\ge\mathfrak T_1$。轨道碰不到 $u$（「趋于根线」第 1 条的推论），在 $\mathfrak T_1$ 之前 $\mathfrak w(v_{\mathsf t})=\mathfrak w(v_0)+\int_0^{\mathsf t}\mathsf L\mathfrak w+M_{\mathsf t}$。若 $\mathfrak T_1\le\mathsf t_-=12(1-\mathfrak i)\mathfrak D_\delta$，则 $M_{\mathfrak T_1}\ge\mathfrak D_\delta-(\tfrac1{12}+\tfrac{\mathfrak i}{48})\mathsf t_-\ge\tfrac{\mathfrak i}2\mathfrak D_\delta$，概率不超过 $e^{-(\mathfrak i\mathfrak D_\delta/2)^2/(2\mathsf t_-)}\le e^{-\mathfrak i^2\mathfrak D_\delta/96}$。若 $\mathfrak T_1>\mathsf t_+=12(1+\mathfrak i)\mathfrak D_\delta$，则 $\mathfrak w(v_{\mathsf t_+})<\ln\sin\delta_1$，$M_{\mathsf t_+}<\mathfrak D_\delta-(\tfrac1{12}-\tfrac{\mathfrak i}{48})\mathsf t_+=-\tfrac{\mathfrak i}4(3-\mathfrak i)\mathfrak D_\delta\le-\tfrac{\mathfrak i}2\mathfrak D_\delta$，对 $-M$ 用同一个不等式，概率不超过 $e^{-\mathfrak i^2\mathfrak D_\delta/(96(1+\mathfrak i))}\le e^{-\mathfrak i^2\mathfrak D_\delta/192}$。

**模型里的到达时间（手工推导）。**

5. $\mathfrak V$ 的一拍。对 $\mathcal D$ 里最大本征向量在闭四面体里、不在面与链上的态，按「慢变量」第 4 条的写法令

   $$
   \mathfrak V_\eta(v,a)=\mathfrak V(v)\Bigl(1+\tfrac13\eta\,D\ln\mathfrak V\cdot\mathsf g_a+\tfrac13\eta^2\,\frac{\mathsf Q_a\mathfrak V-\mathsf L\mathfrak V}{\mathfrak V}\Bigr),
   $$

   则 $\mathfrak V_\eta=\mathfrak V\,(1+O(\eta))$，并且沿模型的轨道

   $$
   \mathbb E\bigl[\mathfrak V_\eta(v_{n+1},a_{n+1})\mid\tau_n,a_n\bigr]=\mathfrak V_\eta(v_n,a_n)+\eta^2\,\mathfrak V(v_n)\Bigl(\frac{\mathsf L\mathfrak V}{\mathfrak V}+O(\eta)\Bigr),
   $$

   括号在 $v_n$ 取值，余项是相对的，常数与离面、链多近无关。这是「回到模型」第 3 条里小次幂 $\mathsf E_\ell$ 的式子推广到镜子形式的实次幂之积，次幂可正可负。
6. 存在 $\eta_2>0$（没有估计）与和 $\eta$ 无关的 $\mathfrak c,\mathfrak p,C$，使 $0<\eta\le\eta_2$ 时，从 $\mathcal D$ 里最大本征向量在四面体的内部、一面墙的内部或一条“根—顶点”弧的内部的任一态出发（特别是这样的纯态；行的链的初始行任意），对一切 $\mathsf t\ge0$

   $$
   \Pr(\eta^2\mathfrak T_\eta>\mathsf t)\le C\,\mathfrak V(v_0)^{\mathfrak p}\,e^{-\mathfrak c\mathsf t},\qquad \Pr(\eta^2\mathfrak T_\eta'>\mathsf t)\le C\,\mathfrak V(v_0)^{\mathfrak p}\,e^{-\mathfrak c\mathsf t}.
   $$

   连同「回到模型」第 7、8 条：经过一个以 $\eta^{-2}$ 拍为单位、尾为指数的随机拍数 $\mathfrak T_\eta'$ 之后，不为零的 $\mathsf y_a$ 一直留在根线旁，到根线的距离的对数平均每拍下降 $\gamma_c=\tfrac1{12}\eta^2+O(\eta^3)$（那里第 8 条的极限速率）。
7. 面旁，对每一条门序列。对 $\mathcal D$ 里最大本征向量在四面体内部的态与每一种当拍的行，

   $$
   \ln\bigl(1-\mathsf k(v')\bigr)-\ln\bigl(1-\mathsf k(v)\bigr)=\eta^2\,\mathsf q_0(v)+O(\eta^3),
   $$

   一阶项恒为零，余项与态离面、链多近无关。所以 $\eta$ 足够小时，对每一条门序列 $1-\mathsf k(v_n)\le\bigl(1-\mathsf k(v_0)\bigr)e^{n\eta^2(1/12+C\eta)}$，

   $$
   \mathfrak T_\eta\ge\frac{1}{\eta^2(\tfrac1{12}+C\eta)}\ln\frac{1-\mathsf k_\varepsilon}{1-\mathsf k(v_0)} ,
   $$

   不靠运气。模型里顶点线旁的下界本页没有写：$\mathfrak w$ 不是镜子形式的对数的线性组合，「回到模型」第 2 条不直接适用。
8. 混合的初态。$\eta\le\min\{\eta_2,\eta_{**}\}$ 时，对勒贝格几乎所有的初态，几乎必然在有限拍进入 $\mathcal D_\circ$（「混合的初态」第 6 条）；由强马氏性，从进入的那一拍起第 6 条适用，$\mathfrak V$ 取那一拍最大本征向量所在的四面体的。进入之前的拍数没有估计。

证明。第 5 条。记 $\mathsf f=\ln\mathfrak V$，由第 1 条它是八个 $\ln\lvert\ell\rvert$ 的实系数线性组合加常数，这八个在闭四面体里只在面与链上为零，所以在这些态的最大本征向量上都不为零。由「回到模型」第 2 条逐项相加，$\mathsf f(v')-\mathsf f(v)$ 是 $\eta$ 与 $\eta^2$ 的两项加 $O(\eta^3)$，两个系数是球面上的多项式（「趋于根线」第 1 条的整除），余项一致；指数里的量一致地是 $O(\eta)$，所以 $\mathfrak V(v')/\mathfrak V(v)=\exp\bigl(\mathsf f(v')-\mathsf f(v)\bigr)$ 展开到 $\eta^2$ 阶，余项一致。这是「回到模型」第 3 条证明里对 $\mathsf E_\ell$ 用到的唯一输入（那里 $\mathsf E_\ell(v')/\mathsf E_\ell(v)=\exp\bigl(\mathsf e(\ln\lvert\ell(v')\rvert-\ln\lvert\ell(v)\rvert)\bigr)$），次幂的正负没有用到，负次幂不需要改动；其余照那里逐项平均：修正里的 $D\mathsf f\cdot\mathsf g_a$ 与 $(\mathsf Q_a\mathfrak V-\mathsf L\mathfrak V)/\mathfrak V=\mathsf Q_a\mathsf f+\tfrac56(D\mathsf f\cdot\mathsf g_a)^2-\mathsf L\mathsf f-\tfrac5{18}\sum_b(D\mathsf f\cdot\mathsf g_b)^2$ 是多项式，一拍的变化是 $O(\eta)$，每一项都带因子 $\mathfrak V(v_n)$；二阶系数是 $\mathsf L\mathfrak V/\mathfrak V=\mathsf L\mathsf f+\tfrac12\nabla\mathsf f\cdot\mathsf A\nabla\mathsf f$。第 6 条。用到的一般事实（文献结果，未在本书形式化）：「回到模型」第 7 条证明开头与「趋于根线」第 9 条证明开头的那些；赫尔德、延森与马尔可夫不等式。由「回到模型」第 1 条，$\mathcal D$ 对每一拍不变，最大本征向量所在的层不变，所以轨道上的态都满足第 5 条的条件。证明照第 2 条的（i）到（v），把伊藤公式换成第 5 条、时间换成 $\eta^2$ 乘以拍数；改动的只有三处。（i）由第 5 条与第 1 条，$\eta$ 足够小时，最大本征向量在 $\mathcal U$ 里（面之外）的态满足 $\mathbb E[\mathfrak V_\eta(v_{n+1},a_{n+1})\mid\tau_n,a_n]\le(1-\tfrac12\mathfrak l\eta^2)\mathfrak V_\eta(v_n,a_n)$，在 $\mathcal M$ 里的态满足同一个条件期望不超过 $\mathfrak V_\eta(v_n,a_n)+C\eta^2$；$\mathfrak V_\eta$ 在 $\tfrac12\mathfrak V$ 与 $2\mathfrak V$ 之间。所以停在进入 $\mathcal M$ 的那一拍，$(1-\tfrac12\mathfrak l\eta^2)^{-n}\mathfrak V_\eta$ 是非负上鞅，进入所需的拍数 $\mathfrak t_0$ 满足 $\mathbb E\,e^{\mathfrak l\eta^2\mathfrak t_0/2}\le4\mathfrak V(v_0)/\inf\mathfrak V$；离散时间里不需要局部化。（ii）一致的拍数：有 $\eta_2$ 使 $\eta\le\eta_2$ 时，从 $\mathcal D$ 里最大本征向量在 $\mathcal M$ 里的任一态出发，$\Pr(\eta^2\mathfrak T_\eta\le\mathsf t_{\mathcal M})>\tfrac34$。若不然，有 $\eta_j\to0$ 与 $\mathcal D$ 里最大本征向量 $u_j\in\mathcal M$ 的态（及初始行）使这个概率不超过 $\tfrac34$；取子列使 $u_j\to u\in\mathcal M$，$u$ 落在第 2 条（ii）的某个邻域里，那里的时刻记为 $\mathsf t_i\le\mathsf t_{\mathcal M}$。「慢变量」第 6 条只要求初态的最大本征值不小于 $1-\eta^2$，$\mathcal D$ 里的态都满足，所以第 $\lfloor\mathsf t_i/\eta_j^2\rfloor$ 拍的最大本征向量依分布收敛到从 $u$ 出发的极限扩散在 $\mathsf t_i$ 时刻的位置；$\{\tilde{\mathsf E}<\varepsilon\}$ 是开集，概率的下极限不小于极限扩散的概率，后者大于 $\tfrac34$；模型的最大本征向量留在闭四面体里，$\tilde{\mathsf E}=\mathsf E$，矛盾。这里与「趋于根线」第 9 条不同：初态可以不纯（重新开始时的态），$u$ 可以在墙、弧与根线上，所用的收敛对两者都成立。（v）由「回到模型」第 6 条的证明，从 $\mathsf E\le\varepsilon$ 的态出发，记 $\mathfrak u$ 为走出 $\{\mathsf E<\varepsilon'\}$ 所需的拍数，走出的事件上 $\bigl(1-\tfrac{\mathsf e}{48}(1-5\mathsf e)\eta^2\bigr)^{-\mathfrak u}$ 的期望不超过那里的 $(1+C\eta)\varepsilon/\bigl((1-C\eta)\varepsilon'\bigr)$，$\eta$ 小时不超过 $\tfrac13$（$\varepsilon\le\tfrac14\varepsilon'$）；一拍的位移是 $O(\eta)$，而 $\mathcal U$ 的闭包与 $\{\mathsf E\le\varepsilon'\}$ 有正的距离，所以 $\eta$ 小时走出的那一拍最大本征向量在 $\mathcal M$ 里。其余各步与第 2 条相同（那里（v）的 $\tfrac14$ 换成 $\tfrac13$，$\mathfrak c'$ 小时“走出再回来”一圈仍不超过 $\tfrac12$），常数都与 $\eta$ 无关。第 7 条。$\ln(1-\mathsf k)=\ln\mathsf q_--\ln\mathsf q_+$ 是八个 $\ln\lvert\ell\rvert$ 的组合；由「回到模型」第 2 条，一拍的增量是 $\eta$ 乘以 $D\ln(1-\mathsf k)\cdot\mathsf g_a=-D\mathsf k\cdot\mathsf g_a/(1-\mathsf k)$，加 $\eta^2$ 乘以一个只依赖 $v$ 的多项式，加一致的 $O(\eta^3)$。一阶系数恒为零（「交比」第 5 条：三行都有 $\mathsf g_a\cdot\nabla\mathsf k=0$）。二阶系数与杂质 $\Upsilon$ 无关，所以等于从纯态 $vv^{\!\top}$ 出发的那一拍的二阶系数；那里「交比」第 4 条给出精确的 $1-\mathsf k'=(1-\mathsf k)(1+\mathsf M^2\mathsf q_0/\mathsf R_+)$，$\mathsf R_+=\mathsf M^4+O(\mathsf M^2)$，$\mathsf M=c/\eta+\mathsf S_4^{(a)}+O(\eta)$，所以 $\mathsf M^2/\mathsf R_+=\eta^2+O(\eta^3)$，二阶系数是 $\mathsf q_0$。再由第 3 条 $\mathsf q_0\le\tfrac1{12}$，逐拍相加；到达时 $1-\mathsf k\ge1-\mathsf k_\varepsilon$。第 8 条：「混合的初态」第 6 条与强马氏性；$\mathcal D_\circ$ 里的态的最大本征向量在四面体的内部。

9. 这几条结论没有说的事。$C,\mathfrak c,\mathfrak p,\mathfrak l,\mathsf t_{\mathcal M},\eta_2$ 都没有估计；$\eta$ 不小时（例如 $c=0.9$）没有结论；混合的初态进入 $\mathcal D_\circ$ 之前的拍数没有估计；模型里顶点线旁的下界没有证明。上界与下界之间：下界的 $12$ 来自 $\mathsf q_0\le\tfrac1{12}$ 与顶点线旁的漂移 $\tfrac1{12}$；上界的 $\mathfrak c$ 来自 $\mathfrak V$ 的递减率 $\mathfrak l$，没有估计，它与各层的法向增长率给出的时间尺度（面约 $130$、棱 $\tfrac{81}2$、顶点 $12$，「读法」的“时间尺度”一条）之间的关系没有证明。解释，不是定理：$1-\mathsf k$ 沿每条轨道至多以 $\tfrac1{12}$ 的速率增长，这个速率只在面的中心取到；面上的平稳分布把质量堆向三个角（「面上」第 3 条），那里 $\mathsf q_0$ 很小，所以离开面的典型速率可以远小于 $\tfrac1{12}$，第 3 条的下界在面旁不必接近实际（数值见下一条）。
10. 数值（`NUM`）。第 1 条：取 $\mathfrak a=1$、$\mathfrak a'=0.004$ 与 $\mathcal U=\{\mathsf q_+<0.003\}\cup\{1-\mathsf k\le0.2\}$，在 $\mathcal U$ 里面之外的 $32102$ 个点上 $\mathsf L\mathfrak V/\mathfrak V$ 的最大值是 $-8.5\times10^{-5}$，取在 $\mathsf q_+=0.003$ 的边界上、链旁的墙附近。模型（完整的混合态一拍，纯初态，行随机），$\eta=0.1$ 与 $0.05$；“到达”取 $\mathsf y_1^2+\mathsf y_2^2+\mathsf y_3^2<10^{-3}$，每 $0.1/\eta^2$ 拍检查一次，时间以 $\eta^{-2}$ 拍为单位。双精度下，最大本征向量贴近镜面时（多在顶点线旁），舍入会改变它与镜面的相对位置。计算用了两种实现：一种每拍把态投影回所在四面体的锥（截掉的量不超过 $3.3\times10^{-16}$），受舍入影响的轨道恰停在镜面上；另一种不投影，受影响的轨道越过镜面，到了别的根线。受影响的轨道不计入结论，中位数与分位数按把它们算作零与算作无穷两种取法、在两种实现上给出区间。从面的中心沿法向离面 $\delta$、从一条“顶点—顶点”棱的中点与从一条顶点线朝四面体里一个固定的点偏离 $\delta$ 处出发，$\delta=10^{-2},10^{-4},10^{-8}$，每种各一百条轨道（受舍入影响的依次至多 $4,7,23$ 条、$2,4,14$ 条、$1,3,3$ 条）：$\eta=0.1$ 时到达时间的中位数，面是 $485$–$545$、$955$–$1059$、$1920$–$2175$，棱是 $349$–$366$、$487$–$495$、$775$–$839$，顶点是 $224$、$287$–$305$、$322$–$347$；$\eta=0.05$ 时依次是 $565$–$612$、$1037$–$1110$、$1824$–$2325$，$365$–$376$、$522$–$536$、$779$–$951$，$224$–$240$、$268$–$321$、$343$–$428$。中位数对 $\ln\tfrac1\delta$（$10^{-2}$ 到 $10^{-8}$）的斜率按区间的端点算：面 $88$ 到 $127$，棱 $29$ 到 $42$，顶点 $7$ 到 $15$，与法向增长率给出的 $130$（$c=0.9$ 时模型本身测得的 $0.0086$ 给出约 $116$）、$\tfrac{81}2$、$12$ 同一量级，与第 2、6 条“上界依赖初态到镜子距离的对数”相符。面旁的每一条轨道都在第 3 条的界之上：$\mathsf k$ 在判据集合上的最大值约 $10^{-4}$，$1-\mathsf k(v_0)$ 依次是 $0.088,\ 9.2\times10^{-4},\ 9.2\times10^{-8}$，$12\ln\tfrac{1-\mathsf k_\varepsilon}{1-\mathsf k(v_0)}$ 依次是 $29.1,\ 83.9,\ 194.4$，观察到的最小到达时间是 $128,\ 472,\ 1116$（$\eta=0.1$）与 $191,\ 475,\ 1020$（$\eta=0.05$）。离顶点线 $10^{-8}$ 出发，最小到达时间约是 $\ln\tfrac1\delta$ 的 $6$ 到 $8$ 倍，十分之一分位数约 $11$ 倍：第 4 条只是 $\delta\to0$ 的渐近陈述，有限的 $\delta$ 上涨落很大。从一个固定的一般纯态出发（$\eta=0.05$ 八百条，受舍入影响的不投影时 $8$ 条、都到了别的根线，投影时 $11$ 条；$\eta=0.1$ 一千条，不投影时 $6$ 条，其中 $5$ 条到了别的根线、$1$ 条停在面上直到 $3000$，投影时 $3$ 条），到达时间的十分之一、四分之一、中位、四分之三、十分之九分位数是 $91$–$94$、$122$–$125$、$191$–$198$、$308$–$316$、$463$–$488$ 与 $89$–$91$、$125$–$126$、$185$–$186$、$295$–$299$、$435$–$446$；只用未受影响的轨道，生存函数的对数在 $200$ 到 $800$ 之间近似直线，斜率约 $-0.005$ 到 $-0.007$，符合第 6 条的指数尾；$800$ 之后只剩约十到二十条，尾端的率没有确定。

## 读法

**解释，不是定理。** 每条先说哪部分已经证明。

- 一张表。已证明的是下表各行关于极限扩散的式子（手工推导）。表里是极限扩散在一个四面体各层上的不变分布与各自的法向增长率（单位 $\eta^2$）：

  | 不变集 | 不变分布 | 法向增长率 |
  | :--- | :--- | :---: |
  | 根线 | 点质量 | $-\tfrac1{12}$ |
  | 顶点线 | 点质量 | $+\tfrac1{12}$ |
  | “顶点—顶点”弧 | $\lvert\sin3\phi\rvert^{-4/5}$ | $+\tfrac2{81}\approx0.0247$ |
  | “顶点—顶点—顶点”三角形 | $\mathsf p$ | $+0.0077$ |
  | “根—顶点”弧 | 内部没有不变的概率分布（「趋于根线」第 5 条） | — |
  | “根—顶点—顶点”三角形 | 内部没有不变的概率分布（「趋于根线」第 5 条） | — |
  | 四面体的内部 | 没有不变的概率分布（手工推导） | — |

  “根—顶点”弧上的一维极限扩散，零通量的平稳密度在根端正比于到根线的距离的 $-\tfrac65$ 次方（漂移 $\tfrac13$、方差率 $\tfrac56$），不可积，在顶点端是 $-\tfrac45$ 次方，可积：质量堆向根端，与弧上每条轨道趋于根线（「趋于根线」第 4 条）相符；模型里这条弧是通道，J.5 已证明区域 $\mathcal R$ 里的态朝根走。“根—顶点—顶点”三角形的内部另有更弱的结论：没有可归一的可逆密度（「面上」第 3 条（b））。表里除根线外增长率都为正（面的正号由「交比」第 9 条证明），后三行没有不变的概率分布：能承载不变概率分布的只有根线、顶点线、“顶点—顶点”弧与“顶点—顶点—顶点”三角形，其中只有根线把旁边的态拉回来。由此极限扩散里镜面之外的态几乎必然趋于离它最近的根线（「趋于根线」第 8 条，手工推导）；这是“一般的态趋于根标架”在 $\eta$ 很小时的图景。对模型，$\eta$ 不超过一个没有估计的 $\eta_*$ 时，从镜面之外的纯态出发几乎必然趋于离它最近的根标架也已证明（「回到模型」第 7 条，手工推导），速率恰为 J.5 根标架旁的横向指数 $-\gamma_c$（那里第 8 条，手工推导）；$\eta$ 不超过一个没有估计的 $\eta_{**}$ 时，勒贝格几乎所有的混合初态也是如此，趋于的根标架由进入 $\mathcal D_\circ$ 的那一拍的最大本征向量所在的四面体定出（「混合的初态」第 6 条，手工推导）；$\eta$ 不小时这幅图对模型是否成立，没有证明。
- J.5 的数值现象。「一般的初态」“公共面与棱”一条里的长停留（最大本征向量反复贴近面的三个角，连续两百拍以上，最长上万拍）对应角旁 $\varepsilon^{1/5}$ 的重尾；“三列打平时只贴近棱两端的两条顶点线，不贴近同一大圆上的第三条”对应每条弧各自不变；“面的增长率约为顶点族的十分之一”对应 $0.0077\div\tfrac1{12}\approx0.092$。
- 三个 $\tfrac15$。通道里回摆的指数（J.5.1）、棱上平稳分布在顶点旁的尾、面上平稳分布在角旁的尾，都是 $2\times\tfrac1{12}\div\tfrac56$：顶点线旁的漂移 $\tfrac1{12}$ 与噪声 $\tfrac56$ 之比的两倍。根线旁的小次幂的门槛（「趋于根线」第 7 条）是同一个比，用的是根线旁的漂移与噪声。
- 时间尺度。按极限扩散，离开面要约 $1/(0.0077\eta^2)\approx130/\eta^2$ 拍才放大 $e$ 倍，离开顶点约 $12/\eta^2$ 拍，离开棱约 $40.5/\eta^2$ 拍；$c=0.9$ 时分别约一万三千、一千二百、四千拍。与 J.5 的落定拍数（$c=0.9$ 时中位数 $28725$）同一量级。趋于根线时，到根线的距离的对数每 $12/\eta^2$ 拍下降一（「趋于根线」第 8 条）；进入根线的邻域之前要多久：对固定的初态，以 $\eta^{-2}$ 拍为单位尾是指数的，上界对初态只通过它到面与链所在镜子的距离的对数依赖，常数没有估计（「多久到」第 2 条）；离开面与顶点线所需的时间至少按到它们的距离的对数增长（那里第 3、4 条，顶点线旁以接近一的概率）；数值里迟到的轨道停在面的三个角，即顶点线旁（「数值」的“趋于根线”一条）。

## 数值（`NUM`）

- 生成元。用完整的混合态模型（随动坐标里的精确一拍，不用「慢变量」第 1、2 条的展开）核对那里的第 4 条：$\mathsf f=(v^{\!\top}Mv)^2/\lvert v\rvert^4$，$M$ 是一个随机的对称矩阵；从三个随机的纯态出发，对十拍里行的全部 $3^{10}$ 条序列按行的链加权，精确求出 $\mathbb E\,\mathsf f(v_n)$ 在第十拍的增量，除以 $\eta^2$，由 $\eta=2\times10^{-3}$ 与 $10^{-3}$ 两点线性外推：与出发点上的 $\mathsf L\mathsf f$ 相差 $0.01\%$ 到 $0.3\%$（例：$0.222677$ 对 $0.222650$，$-0.36721$ 对 $-0.36835$）。
- 临界点。从三千个随机的纯态出发用牛顿法求 $\nabla\mathsf U=0$ 的点，得到的都是上表各类；四面体内部与“根—顶点—顶点”三角形内部没有找到别的。
- 棱（模型本身）。用棱族的显式一拍（「每一层的不变族」）沿棱上的轨道迭代，同时迭代一面过这条弧的镜子的奇部的线性化（每拍归一、取对数的平均）；舍入会喂给偶部，偶部每拍约翻倍，所以每拍把偏离投影回奇部。两千条链，初态在弧上均匀：
  $c=0.6,\ 0.7,\ 0.8$ 各四万拍（舍去前两万拍），$c=0.9$ 六万拍、$c=0.95$ 十万拍（舍去前两万拍），$c=0.97$ 十五万拍（舍去前三万拍）。法向增长率除以 $\eta^2$ 依次是 $0.0488,\ 0.0399,\ 0.0336,\ 0.0272,\ 0.0215,\ 0.0155$（标准误 $0.0002$ 到 $0.0012$），最大本征向量的 $\sin^23\phi$ 的时间平均依次是 $0.176,\ 0.173,\ 0.172,\ 0.167,\ 0.178,\ 0.194$。$c\le0.9$ 时增长率随 $\eta$ 减小朝 $\tfrac2{81}\approx0.0247$ 走，$c=0.9$ 时 $\sin^23\phi$ 的平均与 $\tfrac16$ 相差不到 $0.001$。$c=0.95$ 与 $0.97$ 时两者都偏离：把测得的平均代入 $\tfrac1{12}-\tfrac{19}{54}\sin^23\phi$ 得 $0.0208$ 与 $0.0151$，与测得的增长率相符，偏离来自 $\sin^23\phi$ 的平均本身。解释，不是定理：初态在弧上均匀（$\sin^23\phi$ 的平均是 $\tfrac12$），舍去的拍数折成极限扩散的时间只有 $50$ 与 $27$ 个单位，在顶点旁的重尾下分布还没有平稳。所以这两点只检验了 $\mathsf N$ 的式子，没有检验 $\tfrac2{81}$。
- 面（模型本身）。用镜族的显式一拍沿 $\mathsf K$ 里的轨道迭代，同时迭代镜子 $\mathsf y_4=0$ 的奇部的线性化，同样每拍投影回奇部。舍入会把态漏出镜面与漏过边：每拍把态投影回镜族，并把「根的锥」第 1 条里 $\mathcal A_r$ 与 $\mathcal A_{\check r}$ 的四组基（$r=\tfrac12(z_1+z_2+z_3+z_4)$，$\check r=\tfrac12(z_1+z_2+z_3-z_4)$，这两个锥之交里的纯态恰是 $\mathsf K$）中应当非负的非对角元截到零，再归一；截掉的量不超过 $4\times10^{-16}$，末拍的最大本征向量全部在 $\mathsf K$ 里。
  $c=0.8$：五百条链各六万拍（舍去前一万拍）；$c=0.9$：六百条链各十万拍（舍去前一万拍）；$c=0.95$：六百条链各二十万拍（舍去前两万拍）。法向增长率除以 $\eta^2$ 是 $0.0111,\ 0.0086,\ 0.0063$（标准误 $0.0003,\ 0.0004,\ 0.0006$）；$\mathsf y_1^4+\mathsf y_2^4+\mathsf y_3^4$ 的时间平均是 $0.4847,\ 0.4844,\ 0.4832$（极限扩散的平稳值 $0.4846$）。$c=0.8$ 的值比 J.5 的 $0.00041$–$0.00042$（除以 $\eta^2$ 是 $0.0103$–$0.0105$）高约两个标准误。随 $\eta$ 减小，模型的值穿过 $0.0077$，$c=0.95$ 时低约两个半标准误。解释，不是定理：舍去的拍数折成极限扩散的时间是 $50$ 个单位，离开面的特征时间约 $130$ 个单位，角旁的停留又是重尾，所以按链间离散估计的标准误可能偏小。这三点既不证实也不否定 $0.0077$ 是首项。
- 一拍的精确式。两千个随机的情形：纯态取在四面体里，行随机，$c$ 在 $0.01$ 到 $0.99$ 之间均匀，$\mathsf M$ 用二分法求出。「交比」第 3 条给出的 $v'$ 与完整一拍的最大本征向量相差不超过 $6\times10^{-15}$；第 4 条里 $\mathsf k'$ 的式子相对误差在舍入的量级（这一组样本里不超过 $2\times10^{-12}$，另一组四千例里到 $10^{-10}$），每一例都有 $\mathsf k'<\mathsf k$。
- 模型里的交比。$c=1-\eta$，用完整的混合态模型，初态为随机纯态，各 $60/\eta^2$ 拍。$\eta=0.1,\ 0.05,\ 0.02$ 各八条链：$\ln(\mathsf k/(1-\mathsf k))$ 的总变化与 $-\eta^2\sum_n\mathsf q_+(v_n)$ 之比依次是 $1.14,\ 1.07,\ 1.03$，八条链彼此相差不到 $0.01$，随 $\eta\to0$ 趋于第 6 条的 $1$；每条链里各分量绝对值的大小次序始终没有变（「十二面镜子与九十六个四面体」第 6 条保证：最大本征值单重时最大本征向量不换四面体）。逐拍的单调：$\eta=0.3,\ 0.2,\ 0.1,\ 0.05$ 各四十条链，两种独立的实现。双精度下 $\mathsf k$ 不变小的拍都出现在离某条顶点线不到约 $4\times10^{-3}$ 弧度处，多数同时贴近一条“顶点—顶点”棱；离每一条顶点线都超过这个距离的拍（占八成以上）里 $\mathsf k$ 每一拍都变小。不变小的地方逐拍的相对变化约为 $\eta^2\mathsf q_-$（这组检验里不超过 $3\times10^{-7}$），小到与双精度下算 $\mathsf k$ 时平方之差相消带来的误差相当。从这些拍的双精度态出发用六十位精度重算一拍：离顶点线超过 $10^{-4}$ 弧度的全部变小；更近的仍有不变小的，相对变化在 $10^{-9}$ 以下，与那里的 $\eta^2\mathsf q_-$ 同量级，是否来自双精度态本身的舍入没有分辨。全程用六十位精度的六条轨道（$\eta=0.2,\ 0.1,\ 0.05$；五条从离一条顶点线 $10^{-5}$ 到 $10^{-3}$ 弧度的纯态出发，一条从一个双精度的混合态出发，各三百到六百拍）里，$\mathsf k$ 每一拍都变小；$\ln(\mathsf k'/\mathsf k)$ 与 $-\eta^2\mathsf q_-$ 之比在 $\eta=0.1$ 时在 $0.98$ 与 $1.37$ 之间，$\eta=0.05$ 时在 $0.995$ 与 $1.17$ 之间。
- 趋于根线（极限扩散）。直接模拟「趋于根线」第 8 条的过程：欧拉法 $v\mapsto v+\bar{\mathsf h}\,\Delta\mathsf t+\sqrt{5/9}\sum_a\mathsf g_a\,\Delta\mathsf B_a$，每步除以长度回到球面，$\bar{\mathsf h}=\tfrac13\sum_a\bigl(\mathsf h_a+\tfrac13(D\mathsf g_a)\mathsf g_a\bigr)$，$\Delta\mathsf B_a$ 是三个独立的、方差为 $\Delta\mathsf t$ 的正态变量（这样的一步使零次齐次的 $\mathsf f$ 的期望增加 $\Delta\mathsf t\,\mathsf L\mathsf f+o(\Delta\mathsf t)$，「慢变量」第 6 条证明的末句）。初态是球面上均匀的随机纯态，每组四百个，$\mathsf t$ 到 $600$。$\Delta\mathsf t=0.004$ 的三组：$\mathsf t=100,200,300,400,500,600$ 时离某条根线的距离平方小于 $10^{-3}$ 的比例是 $0.05$–$0.08$、$0.22$–$0.24$、$0.38$–$0.41$、$0.54$–$0.56$、$0.68$、$0.73$–$0.77$；$\Delta\mathsf t=0.008$ 的两组与 $\Delta\mathsf t=0.002$ 的一组（到 $\mathsf t=300$）都落在这些范围里或与之相差不到 $0.03$。第 8 条的预言“趋于的是初态所在四面体的根线，即离初态最近的那条”：五组到 $\mathsf t=600$ 时贴近根线的一千五百一十六条轨道（另一组到 $\mathsf t=300$ 时的一百五十七条），贴近的都是这一条，没有例外。$\mathsf t=600$ 时没有贴近根线的九十二到一百零七条里，一半到七成到某条顶点线的距离平方小于 $10^{-2}$，三分之一到一半小于 $10^{-4}$；趋于根线很慢，解释：是顶点线旁的重尾停留（「读法」的三个 $\tfrac15$）所致。镜面：模拟里镜子形式改变符号只发生在它的值已小到 $10^{-16}$ 左右（双精度的舍入）的时候，改变之前的值从没有超过 $10^{-12}$，三种步长都如此；绝大多数是贴近根线时过根线的三面墙（换到的四面体有同一条根线），每组到 $\mathsf t=600$ 时约三分之二的轨道出现过；另有每组零到五条轨道出现过不过根线的镜子形式改变符号，它们在闭四面体里只在“顶点—顶点—顶点”面上为零。所以没有一条轨道因为有限步长越过镜面。$\Delta\mathsf t=0.008$ 的一组在 $\mathsf t=600$ 时有一条轨道与另一条根线的重叠最大，它在一条顶点线上（双精度下距离为零），两条根线的重叠相差 $10^{-12}$，是并列。
- 杂质与镜面（「回到模型」第 1、2 条）。七十位精度，从离一面墙、“顶点—顶点—顶点”面、一条“顶点—顶点”棱、一条“根—顶点”弧与一条顶点线 $10^{-3}$、$10^{-12}$、$10^{-30}$ 的纯态出发，$\eta=0.1$ 与 $0.05$ 各走四十拍（行随机）：沿轨道对十二个根向量 $r$，$\lVert\Upsilon-s_r\Upsilon s_r\rVert/\lvert r\cdot v\rvert$ 都不超过 $1.4$；十二个镜子形式的对数一拍的增量减去第 2 条的 $\eta$、$\eta^2$ 两项之后除以 $\eta^3$，绝对值约 $0.55$（都不超过 $0.6$），与离镜面多近无关（镜子形式的值最小到 $10^{-31}$）。不在 $\mathcal D$ 里的例子：最大本征向量离一面镜子 $10^{-8}$、$\operatorname{Tr}\Upsilon=1$ 或 $0.01$、$\Upsilon$ 秩为一、它的像与 $v$ 正交并在这面镜子的法向上有分量的近纯态。在这几个例子里，一拍之后最大本征向量到镜面的距离变成 $\eta^3\operatorname{Tr}\Upsilon$ 的 $0.006$ 到 $0.06$ 倍，按这个像的法向分量的符号，或被推离镜面，或越过镜面（墙 $\mathsf y_1=0$ 上 $\eta=0.05$、$\operatorname{Tr}\Upsilon=0.01$ 的那一例距离变小但没有越过）；对“顶点—顶点—顶点”面所在的镜子，越过之后离最大本征向量最近的根线换成了相邻的那一条，对过根线的墙，根线不变。此后上面那个比每拍缩小十几到几十倍，三到四拍之后降到 $2$ 以下，与从纯态出发的轨道上的值同一量级。这几个例子从离镜面 $10^{-4}$ 出发时没有越过；越不越过取决于杂质的方向与大小：同一个最大本征向量离墙 $\mathsf y_1=0$ 为 $9.8\times10^{-5}$、$\eta=0.1$、$\operatorname{Tr}\Upsilon=1$ 时，随机取三百个杂质方向、三行各走一拍，$\lvert\mathsf y_1\rvert/(\eta^3\operatorname{Tr}\Upsilon)$ 在 $0.0025$ 到 $0.27$ 之间，九百例里三十六例越过镜面，例如当拍是第一行、像在根标架坐标里约为 $(-0.75,-0.37,-0.52,0.14)$ 的一例，一拍后 $\mathsf y_1=-0.054\,\eta^3\operatorname{Tr}\Upsilon$。
- 模型里几乎必然趋于根标架。直接迭代完整的混合态模型（随动坐标里的精确一拍，四百个 $4\times4$ 矩阵一起走，取样时才求本征分解），$\eta=0.1$ 与 $0.05$ 各三组，每组四百个球面上均匀的随机纯态，走到 $600/\eta^2$ 拍。每拍对称化并按迹归一；$\eta=0.1$ 的一组不对称化重跑，所报告的数字相同。$\mathsf t=\eta^2n=100,200,300,400,500,600$ 时，在初态所在四面体的根标架里非对角元的平方和小于 $10^{-3}$ 的比例：$\eta=0.1$ 是 $0.06$–$0.09$、$0.25$–$0.30$、$0.44$–$0.49$、$0.60$–$0.64$、$0.73$、$0.81$–$0.82$；$\eta=0.05$ 是 $0.08$–$0.085$、$0.21$–$0.25$、$0.42$–$0.44$、$0.55$–$0.57$、$0.66$–$0.69$、$0.76$–$0.78$。按极限扩散那一条的判据（最大本征向量到某条根线的距离平方小于 $10^{-3}$），$\eta=0.05$ 是 $0.08$–$0.10$、$0.23$–$0.28$、$0.43$–$0.45$、$0.55$–$0.58$、$0.66$–$0.70$、$0.76$–$0.79$，与那里的范围重叠或相距不超过 $0.02$；$\eta=0.1$ 略快。六个取样时刻的最大本征值都不低于 $1-0.31\eta^2$。六组到 $600/\eta^2$ 拍时贴近某个根标架（非对角元的平方和小于 $10^{-3}$）的一千八百九十九条轨道里，一千八百九十八条贴近的是初态所在四面体的根标架。例外的一条（$\eta=0.05$）曾停在一条顶点线上（双精度下距离为零），在那里一个不过它的根线的镜子形式在 $10^{-17}$ 的量级上反复变号，离开时进入了与这条顶点线相邻、属于另一条根线的四面体；精确运算里 $\mathcal D$ 里的态的最大本征向量不换层（第 1 条），这一例是双精度舍入所致，与第 7 条不冲突。每拍求一次最大本征向量核对镜面：镜子形式改变符号只发生在它的值不超过 $1.4\times10^{-15}$ 时；过初态的根线的三面墙，每组约四分之三的轨道出现过，不过它的，每组零到五条轨道出现过，都在到某条顶点线的距离平方不超过 $1.3\times10^{-15}$ 处。末拍没有贴近根标架的七十一到九十七条里，$0.44$ 到 $0.63$ 到某条顶点线的距离平方小于 $10^{-2}$，$0.27$ 到 $0.47$ 小于 $10^{-4}$。
- 速率（「回到模型」第 8 条）。在根标架基里直接迭代完整的混合态模型，同一条行的序列同时驱动从根线 $z_4z_4^{\!\top}$ 出发的根标架上的轨道 $\mathfrak d_n^*$，并累加 $\ln\mathfrak m_{a_{m+1},i}(\mathfrak d_m^*)$；初态是四面体里的纯态（$\mathsf y_1,\mathsf y_2,\mathsf y_3$ 在 $0.05$ 与 $0.3$ 之间随机取，再归一）。六十位精度：$\eta=0.2$ 两条链各十二万拍，$\eta=0.1$ 三条链各四十万拍，$\eta=0.05$ 一条链六十万拍（$\eta=0.2$ 在 $\eta\le\eta_0$ 之外，只作旁证）；非对角元的最大值在第两万四千拍到第五十八万拍之间降到 $10^{-30}$ 以下，末拍在 $5.6\times10^{-34}$ 与 $2.7\times10^{-204}$ 之间。$\ln\lvert\tau_{i4}(n)\rvert-\ln M_i^{+}(n)$ 在非对角元降到 $10^{-30}$ 以下之后的各个取样拍上前二十位有效数字都不变（例：$\eta=0.1$ 的一条链是 $11.47782987711721807095$、$20.03810483311392730232$、$6.020073872012644241577$），此前的变化随非对角元一起变小：同一条链从第 $3\times10^4$ 拍到第 $6\times10^4$ 拍变化 $2.5\times10^{-5}$，其间非对角元由 $1.4\times10^{-3}$ 降到 $8.8\times10^{-8}$，此后三万拍变化 $1.6\times10^{-10}$。另对前十万到二十万拍逐拍检查（非对角元在 $10^{-3}$ 以下、第 8 条证明（a）里的界大于 $10^{-45}$ 的拍）：一拍的相对误差 $\mathfrak e$ 不超过那个界的 $2.52$ 倍，也不超过非对角元最大值的 $0.0031$ 倍。非对角元在 $10^{-10}$ 以下的取样拍上，三个 $\tau_{kl}$ 的最大值与 $\tau_{k4}\tau_{l4}$ 的最大值之比在 $0.996$ 与 $1.020$ 之间。$\ln\lvert\mathsf y_i(v_n)\rvert-\ln\lvert\tau_{i4}(n)\rvert$（五十位精度，$\eta=0.1$ 从第三万拍到第六万拍、$\eta=0.05$ 从第十五万拍到第二十万拍，各取约八百拍）与 $-\ln(\mathfrak d^*_{n,4}-\mathfrak d^*_{n,i})$ 相差不超过 $5\times10^{-15}$ 与 $2\times10^{-10}$，分别在 $0.002774$ 与 $0.006211$、$0.000658$ 与 $0.001387$ 之间跳动；某一行连续当拍十拍以上之后，它在 $i$ 是这一行时是 $0.006211$、$0.001387$，即 $\ln\tfrac{1+r_*}{1-r_*}$，否则是 $0.003101$、$0.000693$，即 $\ln(1+r_*)$。双精度下非对角元小于约 $10^{-13}$ 时，舍入使这个差漂移，所以用高精度。
- 混合的初态（「混合的初态」）。一拍的不等式（第 1 条）：$\eta=0.1,\ 0.05,\ 0.02$ 各两万个随机的态（谱服从均匀的狄利克雷分布，本征向量均匀），行随机，右端与左端之比的最小值在 $k=2,3,4$ 时依次是 $1.151,\ 1.184,\ 1.237$；$1.059,\ 1.081,\ 1.109$；$1.026,\ 1.032,\ 1.042$；另各两万个近乎平谱的态（狄利克雷参数 $50$）也都大于一。奇部（第 4 条）：$\eta=0.1,\ 0.05,\ 0.025,\ 0.0125$ 各三百个最大本征值为 $1-\eta^2$、最大本征向量离一面镜子 $10^{-9}$ 的态，杂质的方向随机，完整一拍的奇部与 $\mathfrak L_a$ 的式子相差不超过 $10^{-13}$；四块（沿到沿减一、垂直到沿、沿到垂直、垂直到垂直）分别除以 $\eta,\ \eta,\ \eta^2,\ \eta$ 之后的最大值是 $1.21,\ 0.61,\ 0.51,\ 0.81$（$\eta=0.1$）到 $1.01,\ 0.56,\ 0.40,\ 0.68$（$\eta=0.0125$），趋于常数。劈裂（第 5 条（b），$k=2$）：两组各两百个随机的二维谱投影，下块的迹为 $\eta^2$，取劈裂相差 $10^{-12}$ 的两个态同走，在劈裂不超过 $3\eta$ 的拍里，劈裂之差每拍的倍数在 $\eta=0.1$ 时介于 $1.81$ 与 $2.00$（中位数 $1.92$ 与 $1.93$），$\eta=0.05$ 时介于 $1.90$ 与 $2.00$（中位数 $1.96$ 与 $1.97$），其余坐标之差与劈裂之差的比中位数约 $0.017$ 与 $0.008$，最大约 $0.06$ 与 $0.025$；第 7 条那些按配对两两相等的态（$\eta=0.1$，对角元 $0.4,\ 0.4,\ 0.1,\ 0.1$，三个根标架各三种配对，各十条随机的行序列，走两百拍）：双精度下有一个根标架的两种配对，最大的两个本征值的相对差一直精确为零；其余七种首次达到 $0.06$ 在第 $54$ 到 $118$ 拍。随机的混合初态：做法同上一条，$\eta=0.1$ 与 $0.05$ 各三组，每组四百个初态，谱服从均匀的狄利克雷分布、本征向量均匀，走到 $600/\eta^2$ 拍。最大本征值达到 $1-\eta^2$ 所需的拍数中位数是 $4$、最大 $13$；进入 $\mathcal D$（取 $C_{\mathcal D}=2$）中位数 $5$、最大 $14$，进入的拍减去变纯的拍为 $0,\ 1,\ 2,\ 3$ 的，$\eta=0.1$ 每组依次是 $107,\ 259,\ 33,\ 1$；$109,\ 259,\ 30,\ 2$；$124,\ 247,\ 27,\ 2$ 个，$\eta=0.05$ 是 $165,\ 219,\ 16,\ 0$；$148,\ 237,\ 15,\ 0$；$153,\ 231,\ 15,\ 1$ 个（约三到四成在同一拍）；此后各取样时刻、$\lvert r\cdot v\rvert>10^{-8}$ 的镜子上 $\mathsf o_r/\lvert r\cdot v\rvert$ 不超过 $1.37$。进入那一拍最大本征向量离得最近的根线不是初态的最大本征向量离得最近的那一条的，$\eta=0.1$ 每组 $19,\ 20,\ 19$ 个，$\eta=0.05$ 每组 $14,\ 9,\ 11$ 个；那一拍所在的四面体不是初态的最大本征向量所在的那一个的，依次是 $40,\ 40,\ 39$ 与 $23,\ 19,\ 27$ 个。$\mathsf t=\eta^2n=100,200,300,400,500,600$ 时，在进入那一拍所在四面体的根标架里非对角元的平方和小于 $10^{-3}$ 的比例：$\eta=0.1$ 是 $0.06$–$0.08$、$0.22$–$0.28$、$0.43$–$0.46$、$0.54$–$0.61$、$0.71$–$0.76$、$0.79$–$0.82$；$\eta=0.05$ 是 $0.08$、$0.23$–$0.26$、$0.38$–$0.44$、$0.54$–$0.57$、$0.65$–$0.69$、$0.77$–$0.79$，与上一条从纯态出发的范围都有重叠。末拍贴近某个根标架的一千八百九十条轨道，贴近的都是进入那一拍所在四面体的根标架，其中五十四条不是初态的最大本征向量所在四面体的根标架。

## 尚未证明的部分

- 模型的最大本征向量作为过程收敛到极限扩散，只证明了有限时间上的（「慢变量」第 6 条）；时间无界的量（指数、不变分布、是否最终趋于根线）不能由此转移；对模型另行证明的有根线与顶点线两处的指数（J.5）与 $\eta\le\eta_*$ 时纯初态、$\eta\le\eta_{**}$ 时勒贝格几乎所有的初态几乎必然趋于根标架、速率恰为 $-\gamma_c$（「回到模型」「混合的初态」），其余没有证明。
- 棱与面上，模型的法向增长率的首项是否就是 $\tfrac2{81}\eta^2$ 与 $0.0077\eta^2$，没有证明（要交换 $n\to\infty$ 与 $\eta\to0$ 两个极限）；只有数值。根线与顶点线两处已由 J.5 证明。
- $\mathbb E\,\mathsf H$（从而面的法向增长率）没有闭式，只有数值积分；它为正已经证明（「交比」第 9 条）。$\mathsf U$ 没有别的临界点只有数值（「慢变量」第 5 条）。
- 模型里几乎必然趋于根标架，只对 $\eta$ 不超过一个没有估计的 $\eta_*$ 与纯的初态（更一般地 $\mathcal D$ 里的初态）证明了（「回到模型」第 7 条），对勒贝格几乎所有的初态只在 $\eta$ 不超过一个没有估计的 $\eta_{**}$ 时证明了（「混合的初态」第 6 条）；$\eta_*$、$\eta_{**}$ 有多大，$\eta$ 不小时（例如 $c=0.9$），都没有证明，例外的零测集除「混合的初态」第 7 条的例子外没有描述；到达根线旁的时间，「多久到」证明了以 $\eta^{-2}$ 拍为单位的指数尾、对初态到面与链所在镜子的距离的对数依赖、面旁对每一条轨道（模型里对每一条门序列）的下界，以及极限扩散里顶点线旁以接近一的概率的下界，其中的常数、尾的精确率、顶点线旁到达时间的上界常数与模型里顶点线旁的下界都没有证明，混合的初态进入 $\mathcal D_\circ$ 之前的拍数没有估计；那里到根线的距离的对数的速率恰为 $-\gamma_c$（第 8 条）；$\ln\lvert\tau_{i4}(n)\rvert-\ln M_i^{+}(n)$ 的极限怎样依赖于初态与行的序列没有描述（$\ln\lvert\mathsf y_i(v_n)\rvert-\ln M_i^{+}(n)$ 有界而不收敛，第 8 条）。极限扩散里，到根线的时间的分布只有「多久到」的指数尾与下界，分布本身没有求出；“顶点—顶点—顶点”三角形与“顶点—顶点”弧上不变的概率分布是否唯一，本页没有用到，也没有写证明。模型里 $\mathsf k$ 是否逐拍单调没有证明（「交比」第 6 条只给出逐拍到 $\eta^3$ 的展开）；从纯态出发的数值里没有见到双精度能分辨的回升。$\eta$ 不小时，除「交比」第 3、4 条（从纯态出发的一拍）外，这一页没有结论。
