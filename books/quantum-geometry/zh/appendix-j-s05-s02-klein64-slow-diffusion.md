# J.5.2 去相干很弱时的全景：九十六个四面体与一个慢扩散 {#sec-klein64-slow-diffusion}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 的结论各管一类态：根标架、顶点族、通道、根的锥；面与棱上的态长时间怎样只有浮点检验，一般的态是否趋于根标架没有证明。$\eta$ 很小时，这些可以拼成一张图：态几乎是纯的，它的最大本征向量在球面上慢慢走，约 $\eta^{-2}$ 拍走一个单位；十二面镜子把纯态的球面切成九十六个四面体，每一层（角、棱、面）各自不变，最大本征向量不换四面体。本页回答四个问题：根标架为什么稳定、顶点为什么不稳定；面与棱上的态长时间停在哪里；面与棱把旁边的态推开得多快；四面体内部的态往哪里走。对 $\eta\to0$ 的极限扩散，答案是：平均的漂移把态从根线和顶点线都推开，根线的稳定完全来自噪声；棱上有一个可以精确求解的模型，平稳密度正比于 $\lvert\sin3\phi\rvert^{-4/5}$，法向增长率是 $\tfrac2{81}\eta^2$；面上的扩散可逆，平稳密度有显式的式子，法向增长率是 $\tfrac14\mathbb E\,\mathsf H\,\eta^2\approx0.0077\,\eta^2$，为正；四面体内部有一个不受噪声影响的坐标（四个平方的交比），沿每条轨道严格下降，所以内部没有不变的概率分布；[J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 的 $\tfrac15$ 在这里又出现两次。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另有浮点证据（`NUM`）与解释，各处分别标明。分层（「十二面镜子与九十六个四面体」）对一切 $0\le c\le1$ 精确成立；「慢变量」第 1 到 4 条是关于模型本身的展开；「交比」第 3、4 条的一拍精确式对一切 $0<c<1$ 成立，但只对从纯态出发的一拍；其余的精确结论是关于极限扩散的，它与模型的关系见「慢变量」第 6 条。

**记号。** 沿用 J.5：$c=1-\eta$；三个顶点标架（轴标架与两个半整标架）对应方阵的三行，三个根标架对应三列；随动坐标里当拍是第 $a$ 行的一拍是 $\tau\mapsto\Theta(E_a\tau)$，$E_a$ 是第 $a$ 行顶点标架上的去相干（对角元不动、非对角元乘以 $c$），$\Theta(R)=R^2/\operatorname{Tr}R^2$，行的链留在原行的概率是 $\tfrac12$、换到另两行各 $\tfrac14$（「随动坐标里的一拍」）；$\mathcal W$ 是负号个数为偶数的 $4\times4$ 带符号置换的全体（结论 7 第 5 条）；$e_1,\dots,e_4$，$\lvert\zeta_a\rvert^2$，$\hat D$，单位球面上的梯度 $\nabla$ 与黑塞矩阵 $\nabla^2$ 同「一阶为什么处处抵消」；$\mathcal F$、$\varpi$ 同「从顶点到根的通道」第 7 条。纯态 $vv^{\!\top}$ 与 $\pm v$ 等同，“线”指对径点等同后的一点。本页的新对象用无衬线字母记，只在本页有效：$\mathsf g_a,\mathsf h_a$（一拍的展开），$\mathsf x_i,\mathsf S_k^{(a)}$（顶点标架里的分量与幂和），$\mathsf f,\mathsf f_\eta,\mathsf Q_a$（试验函数与它的修正），$\mathsf L,\mathsf U,\mathsf A$（生成元、势、协方差），$\mathsf n$（线性化的横向坐标），$\mathsf P,\mathsf l,\mathsf a,\mathsf b,\mathsf d$（棱族），$\mathsf y_i,\mathsf m,\mathsf T,\mathsf s_a$（镜子坐标与镜族），$\mathsf w,\mathsf u$（棱上的坐标），$\mathsf p$（平稳密度），$\mathsf H$（海伦乘积），$\mathsf N$（法向增长率的密度），$\mathsf K$（三角形），$\mathsf t,\mathsf B$（极限扩散的时间与布朗运动），$\mathsf q_0,\mathsf q_\pm,\mathsf k$（四次式与交比），$\mathsf M,\mathsf R$（一拍的精确式），$\mathsf W$（「交比」第 8 条里的密度）。棱上的角 $\phi$ 不是 J.5.1 的 $\varphi$。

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
6. 极限扩散的地位。本页把生成元为 $\mathsf L$ 的扩散叫极限扩散，时间 $\mathsf t$ 以 $\eta^{-2}$ 拍为单位。第 4 条是证明了的一拍展开；“$\eta\to0$ 时 $v_{\lfloor\mathsf t/\eta^2\rfloor}$ 作为过程收敛到极限扩散”是这类展开通常的推论，本页不证明、也不引用。下面三节的精确结论都是关于极限扩散的；它们与模型在 $\eta$ 很小时的关系：在根线与顶点线两处，指数的首项由 J.5 对模型证明了的结论直接核对（「稳定来自噪声」第 3 条）；在棱与面上只有数值。
7. 三维里不可逆（手工推导）。整个球面上极限扩散不可逆，证明见「交比」第 8 条。旁证（`NUM`）：可逆要求漂移减去 $\tfrac12$ 乘以 $\mathsf A$ 的散度落在 $\mathsf A$ 的值域里，在五个随机的点上残差是 $10^{-3}$ 的量级（相对于向量本身的 $0.05$ 到 $0.2$），在镜面上的点只有 $10^{-11}$；镜面上的二维扩散是可逆的（「面上」第 3 条）。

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
   - （c）解释，不是定理：于是“根—顶点—顶点”三角形的内部没有不变的概率分布。若有，内部的扩散是正常返的，它的不变测度除一个常数因子外只能是 $\mathsf p$，而 $\mathsf p$ 的总质量是无穷。质量堆向“根—顶点”边与根线，与那里的态朝根走（通道）相符。这里用了常返扩散的不变测度的唯一性，本页不证明也不引用，所以整句只是解释。
4. 法向增长率。镜子的法向坐标是 $\mathsf y_4$，$\mathsf N_0=\lim\mathsf L\ln\lvert\mathsf y_4\rvert$ 在镜面上是

   $$
   \mathsf N_0=\tfrac1{12}+\tfrac7{12}\mathsf H+\tfrac5{12}\mathsf H^2-19\,(\mathsf y_1\mathsf y_2\mathsf y_3)^2 .
   $$

   例：中心 $\mathsf y_i^2=\tfrac13$ 处 $\mathsf H=\tfrac13$，$\mathsf N_0=\tfrac1{12}+\tfrac7{36}+\tfrac5{108}-\tfrac{19}{27}=-\tfrac{41}{108}$；角上 $\tfrac1{12}$；边上 $\mathsf H=0$，在角为 $\phi$ 的点 $(\mathsf y_1\mathsf y_2\mathsf y_3)^2=\tfrac1{54}\sin^23\phi$，$\mathsf N_0$ 就是棱上的 $\mathsf N(\phi)$，边的中点是 $-\tfrac{29}{108}$。$\mathsf K$ 上的法向增长率是

   $$
   \int_{\mathsf K}\mathsf N_0\,\mathsf p\Big/\!\int_{\mathsf K}\mathsf p\approx0.0077005912 .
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
10. 全景（解释，不是定理）。极限扩散里，四面体内部的每条轨道都单调地从“顶点—顶点—顶点”面一侧走向三面“根—顶点—顶点”面一侧，$\ln\tfrac{\mathsf k}{1-\mathsf k}$ 的下降率 $\mathsf q_+$ 在 $0$ 与 $\tfrac14$ 之间，只在三条“顶点—顶点”棱上为零；棱的法向增长率为正（$\tfrac2{81}$），所以轨道不该停在棱旁；“根—顶点—顶点”面的内部没有不变的概率分布（「面上」第 3 条（c），解释），剩下的只有根线。这仍不是“几乎必然趋于根线”的证明：没有证明 $\mathsf k\to0$（要排除轨道贴着三条棱走），也没有证明贴近三面墙之后趋于根线。

证明。第 9 条：在镜子 $\mathsf y_4=0$ 上，$\tfrac14\prod(\mathsf y_4\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3)$ 的两组因子都变成 $\pm\mathsf y_1\pm\mathsf y_2\pm\mathsf y_3$ 的四个乘积，即 $\pm\mathsf H$。由第 5 条，这面镜子的四次式与另一个四次式之比的对数，变化率是第三个四次式；在镜面旁，这个对数是 $\ln\lvert\mathsf y_4\rvert+\ln\lvert16\,\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\rvert$，所以 $\mathsf L\ln\lvert\mathsf y_4\rvert$ 在镜面上的极限是 $\tfrac14\mathsf H-\mathsf L\ln\lvert\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\rvert$（符号与 $\mathsf N_0$ 的式子逐点核对：例如中心处 $\tfrac14\mathsf H=\tfrac1{12}$，$\mathsf N_0=-\tfrac{41}{108}$，后一项是 $\tfrac{25}{54}$；另在六个随机点上与「面上」第 4 条的式子相差不超过 $10^{-14}$）。平均：由可逆性，$\int\mathsf p\,\mathsf L\mathsf f$ 等于向量场 $\tfrac12\mathsf p\,\mathsf A\nabla\mathsf f$ 穿出边界的通量（先在离边与角有小距离的区域上积分，再让距离趋于零）；取 $\mathsf f=\ln\lvert\mathsf y_1\mathsf y_2\mathsf y_3/\mathsf H\rvert$，在边旁 $\mathsf p\sim s^{-1/5}$，$\mathsf A$ 的法向—法向分量 $\sim s^2$、法向—切向分量 $\sim s$，$\mathsf f$ 的法向导数 $\sim1/s$、切向导数有界，通量 $\sim s^{4/5}\to0$；在角旁 $\mathsf p\sim\rho^{-9/5}$，$\mathsf A\sim\rho^2$，$\nabla\mathsf f\sim1/\rho$，周长 $\sim\rho$，通量 $\sim\rho^{1/5}\to0$。$\mathsf L\mathsf f=\tfrac14\mathsf H-\mathsf N_0$ 有界，积分有意义。

## 读法

**解释，不是定理。** 每条先说哪部分已经证明。

- 一张表。已证明的是下表各行关于极限扩散的式子（手工推导）。表里是极限扩散已知的遍历的不变分布与各自的法向增长率（单位 $\eta^2$）：

  | 不变集 | 不变分布 | 法向增长率 |
  | :--- | :--- | :---: |
  | 根线 | 点质量 | $-\tfrac1{12}$ |
  | 顶点线 | 点质量 | $+\tfrac1{12}$ |
  | “顶点—顶点”弧 | $\lvert\sin3\phi\rvert^{-4/5}$ | $+\tfrac2{81}\approx0.0247$ |
  | “顶点—顶点—顶点”三角形 | $\mathsf p$ | $+0.0077$ |
  | “根—顶点—顶点”三角形 | 内部没有可归一的可逆密度（手工推导） | — |
  | 四面体的内部 | 没有不变的概率分布（手工推导） | — |

  “根—顶点”弧上的一维极限扩散，零通量的平稳密度在根端正比于到根线的距离的 $-\tfrac65$ 次方（漂移 $\tfrac13$、方差率 $\tfrac56$），不可积，在顶点端是 $-\tfrac45$ 次方，可积，所以开弧上没有可归一的零通量平稳密度（手工推导；模型里这条弧是通道，J.5 已证明区域 $\mathcal R$ 里的态朝根走）；四面体内部没有不变的概率分布（「交比」第 7 条）。表里除根线外增长率都为正（面的正号由「交比」第 9 条证明）：从根线以外的每一个已知的不变分布旁，态都被推开；四面体内部的轨道沿交比单调地走向三面“根—顶点—顶点”墙（「交比」第 10 条）。这是“一般的态趋于根标架”在 $\eta$ 很小时的一个解释，不是证明。
- J.5 的数值现象。「一般的初态」“公共面与棱”一条里的长停留（最大本征向量反复贴近面的三个角，连续两百拍以上，最长上万拍）对应角旁 $\varepsilon^{1/5}$ 的重尾；“三列打平时只贴近棱两端的两条顶点线，不贴近同一大圆上的第三条”对应每条弧各自不变；“面的增长率约为顶点族的十分之一”对应 $0.0077\div\tfrac1{12}\approx0.092$。
- 三个 $\tfrac15$。通道里回摆的指数（J.5.1）、棱上平稳分布在顶点旁的尾、面上平稳分布在角旁的尾，都是 $2\times\tfrac1{12}\div\tfrac56$：顶点线旁的漂移 $\tfrac1{12}$ 与噪声 $\tfrac56$ 之比的两倍。
- 时间尺度。按极限扩散，离开面要约 $1/(0.0077\eta^2)\approx130/\eta^2$ 拍才放大 $e$ 倍，离开顶点约 $12/\eta^2$ 拍，离开棱约 $40.5/\eta^2$ 拍；$c=0.9$ 时分别约一万三千、一千二百、四千拍。与 J.5 的落定拍数（$c=0.9$ 时中位数 $28725$）同一量级。

## 数值（`NUM`）

- 生成元。用完整的混合态模型（随动坐标里的精确一拍，不用「慢变量」第 1、2 条的展开）核对那里的第 4 条：$\mathsf f=(v^{\!\top}Mv)^2/\lvert v\rvert^4$，$M$ 是一个随机的对称矩阵；从三个随机的纯态出发，对十拍里行的全部 $3^{10}$ 条序列按行的链加权，精确求出 $\mathbb E\,\mathsf f(v_n)$ 在第十拍的增量，除以 $\eta^2$，由 $\eta=2\times10^{-3}$ 与 $10^{-3}$ 两点线性外推：与出发点上的 $\mathsf L\mathsf f$ 相差 $0.01\%$ 到 $0.3\%$（例：$0.222677$ 对 $0.222650$，$-0.36721$ 对 $-0.36835$）。
- 临界点。从三千个随机的纯态出发用牛顿法求 $\nabla\mathsf U=0$ 的点，得到的都是上表各类；四面体内部与“根—顶点—顶点”三角形内部没有找到别的。
- 棱（模型本身）。用棱族的显式一拍（「每一层的不变族」）沿棱上的轨道迭代，同时迭代一面过这条弧的镜子的奇部的线性化（每拍归一、取对数的平均）；舍入会喂给偶部，偶部每拍约翻倍，所以每拍把偏离投影回奇部。两千条链，初态在弧上均匀：
  $c=0.6,\ 0.7,\ 0.8$ 各四万拍（舍去前两万拍），$c=0.9$ 六万拍、$c=0.95$ 十万拍（舍去前两万拍），$c=0.97$ 十五万拍（舍去前三万拍）。法向增长率除以 $\eta^2$ 依次是 $0.0488,\ 0.0399,\ 0.0336,\ 0.0272,\ 0.0215,\ 0.0155$（标准误 $0.0002$ 到 $0.0012$），最大本征向量的 $\sin^23\phi$ 的时间平均依次是 $0.176,\ 0.173,\ 0.172,\ 0.167,\ 0.178,\ 0.194$。$c\le0.9$ 时增长率随 $\eta$ 减小朝 $\tfrac2{81}\approx0.0247$ 走，$c=0.9$ 时 $\sin^23\phi$ 的平均与 $\tfrac16$ 相差不到 $0.001$。$c=0.95$ 与 $0.97$ 时两者都偏离：把测得的平均代入 $\tfrac1{12}-\tfrac{19}{54}\sin^23\phi$ 得 $0.0208$ 与 $0.0151$，与测得的增长率相符，偏离来自 $\sin^23\phi$ 的平均本身。解释，不是定理：初态在弧上均匀（$\sin^23\phi$ 的平均是 $\tfrac12$），舍去的拍数折成极限扩散的时间只有 $50$ 与 $27$ 个单位，在顶点旁的重尾下分布还没有平稳。所以这两点只检验了 $\mathsf N$ 的式子，没有检验 $\tfrac2{81}$。
- 面（模型本身）。用镜族的显式一拍沿 $\mathsf K$ 里的轨道迭代，同时迭代镜子 $\mathsf y_4=0$ 的奇部的线性化，同样每拍投影回奇部。舍入会把态漏出镜面与漏过边：每拍把态投影回镜族，并把「根的锥」第 1 条里 $\mathcal A_r$ 与 $\mathcal A_{\check r}$ 的四组基（$r=\tfrac12(z_1+z_2+z_3+z_4)$，$\check r=\tfrac12(z_1+z_2+z_3-z_4)$，这两个锥之交里的纯态恰是 $\mathsf K$）中应当非负的非对角元截到零，再归一；截掉的量不超过 $4\times10^{-16}$，末拍的最大本征向量全部在 $\mathsf K$ 里。
  $c=0.8$：五百条链各六万拍（舍去前一万拍）；$c=0.9$：六百条链各十万拍（舍去前一万拍）；$c=0.95$：六百条链各二十万拍（舍去前两万拍）。法向增长率除以 $\eta^2$ 是 $0.0111,\ 0.0086,\ 0.0063$（标准误 $0.0003,\ 0.0004,\ 0.0006$）；$\mathsf y_1^4+\mathsf y_2^4+\mathsf y_3^4$ 的时间平均是 $0.4847,\ 0.4844,\ 0.4832$（极限扩散的平稳值 $0.4846$）。$c=0.8$ 的值比 J.5 的 $0.00041$–$0.00042$（除以 $\eta^2$ 是 $0.0103$–$0.0105$）高约两个标准误。随 $\eta$ 减小，模型的值穿过 $0.0077$，$c=0.95$ 时低约两个半标准误。解释，不是定理：舍去的拍数折成极限扩散的时间是 $50$ 个单位，离开面的特征时间约 $130$ 个单位，角旁的停留又是重尾，所以按链间离散估计的标准误可能偏小。这三点既不证实也不否定 $0.0077$ 是首项。
- 一拍的精确式。两千个随机的情形：纯态取在四面体里，行随机，$c$ 在 $0.01$ 到 $0.99$ 之间均匀，$\mathsf M$ 用二分法求出。「交比」第 3 条给出的 $v'$ 与完整一拍的最大本征向量相差不超过 $6\times10^{-15}$；第 4 条里 $\mathsf k'$ 的式子相对误差在舍入的量级（这一组样本里不超过 $2\times10^{-12}$，另一组四千例里到 $10^{-10}$），每一例都有 $\mathsf k'<\mathsf k$。
- 模型里的交比。$c=1-\eta$，用完整的混合态模型，初态为随机纯态，各 $60/\eta^2$ 拍。$\eta=0.1,\ 0.05,\ 0.02$ 各八条链：$\ln(\mathsf k/(1-\mathsf k))$ 的总变化与 $-\eta^2\sum_n\mathsf q_+(v_n)$ 之比依次是 $1.14,\ 1.07,\ 1.03$，八条链彼此相差不到 $0.01$，随 $\eta\to0$ 趋于第 6 条的 $1$；每条链里各分量绝对值的大小次序始终没有变（「十二面镜子与九十六个四面体」第 6 条保证：最大本征值单重时最大本征向量不换四面体）。逐拍的单调：$\eta=0.3,\ 0.2,\ 0.1,\ 0.05$ 各四十条链，两种独立的实现。双精度下 $\mathsf k$ 不变小的拍都出现在离某条顶点线不到约 $4\times10^{-3}$ 弧度处，多数同时贴近一条“顶点—顶点”棱；离每一条顶点线都超过这个距离的拍（占八成以上）里 $\mathsf k$ 每一拍都变小。不变小的地方逐拍的相对变化约为 $\eta^2\mathsf q_-$（这组检验里不超过 $3\times10^{-7}$），小到与双精度下算 $\mathsf k$ 时平方之差相消带来的误差相当。从这些拍的双精度态出发用六十位精度重算一拍：离顶点线超过 $10^{-4}$ 弧度的全部变小；更近的仍有不变小的，相对变化在 $10^{-9}$ 以下，与那里的 $\eta^2\mathsf q_-$ 同量级，是否来自双精度态本身的舍入没有分辨。全程用六十位精度的六条轨道（$\eta=0.2,\ 0.1,\ 0.05$；五条从离一条顶点线 $10^{-5}$ 到 $10^{-3}$ 弧度的纯态出发，一条从一个双精度的混合态出发，各三百到六百拍）里，$\mathsf k$ 每一拍都变小；$\ln(\mathsf k'/\mathsf k)$ 与 $-\eta^2\mathsf q_-$ 之比在 $\eta=0.1$ 时在 $0.98$ 与 $1.37$ 之间，$\eta=0.05$ 时在 $0.995$ 与 $1.17$ 之间。

## 尚未证明的部分

- 模型的最大本征向量作为过程收敛到极限扩散，没有证明；证明了的只是近纯的态在 $c\ge0.8672$ 时保持近纯，以及一拍的展开与生成元的展开（「慢变量」第 2、4 条）。
- 棱与面上，模型的法向增长率的首项是否就是 $\tfrac2{81}\eta^2$ 与 $0.0077\eta^2$，没有证明（要交换 $n\to\infty$ 与 $\eta\to0$ 两个极限）；只有数值。根线与顶点线两处已由 J.5 证明。
- $\mathbb E\,\mathsf H$（从而面的法向增长率）没有闭式，只有数值积分；它为正已经证明（「交比」第 9 条）。$\mathsf U$ 没有别的临界点只有数值（「慢变量」第 5 条）。
- 极限扩散里，四面体内部的轨道是否趋于 $\mathsf k=0$（要排除贴着三条“顶点—顶点”棱走），以及贴近三面“根—顶点—顶点”墙之后是否趋于根线，没有证明；所以一般的态是否几乎必然趋于根标架仍没有证明。“根—顶点—顶点”三角形的内部没有不变的概率分布只是解释（「面上」第 3 条（c））。模型里 $\mathsf k$ 是否逐拍单调没有证明（「交比」第 6 条只给出逐拍到 $\eta^3$ 的展开）；从纯态出发的数值里没有见到双精度能分辨的回升。$\eta$ 不小时，除「交比」第 3、4 条（从纯态出发的一拍）外，这一页没有结论。
