# 等步长 Clairaut 比较的控制距离极限

《共同 Clairaut 钟下的尖锐比较次数》[Q] 中的精确反射比较，在配准后的完整 Spin 群上具有依赖目标的极限代价。这个极限是一个最短时间控制距离，其水平单位球是极限归一化比较对数的带符号凸包。固定严格可容许的几何与一套张成方向菜单后，收敛对所有目标一致；在 [G] 的固定严格紧相位带上也一致。共同的标量历史和凸包内切半径不能决定这个距离：下文给出两套实际的六方向物理菜单，它们的历史与内切半径完全相同，极限距离却不同，且不能通过正交变换重合。

下文所有旋转角均指**正交平面旋转角**。因此，角度为 $\theta$ 的平面旋转，其 Spin 提升的三角函数半角是 $\theta/2$。这一归一化以及共同前缀的正长度都是必要条件。

## 1. 假设、定义与量词

固定 $m\geq2$，置 $n=m+1$，令 $G=\operatorname{Spin}(n)$，覆盖映射为 $\pi:G\to\operatorname{SO}(n)$。用以下范数诱导的双不变黎曼距离 $d_G$：

$$
 |Z|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2).
 \tag{1}
$$

固定 [G, (G1)–(G11)] 的反射路线：严格动量与分岔层满足 $0<p<r$、$0<u_1<u_0$、$p<f(u_1)<\sqrt2p$，球面基点为 $q$，单位切向量为 $X$，共同前缀的角长度 $L$ **固定、为正且可容许**。固定有限菜单 $\mathcal Y=\{Y_1,\ldots,Y_k\}\subset S(E)$，其中 $E=X^\perp\cap T_qS^m$，且 $\operatorname{aff}(\mathcal Y)=E$。这些数据均先于小中段角长度 $D>0$、目标及精度选定。

令 $s_j(D)\in G$ 为在共同出发标架中连续提升的实际比较。其精确对数为

$$
 s_j(D)=\exp(\theta(D)B_j(D)),\qquad |B_j(D)|=1,
 \qquad B_j(D)\longrightarrow B_j(0).
 \tag{2}
$$

第 2 节直接从物理路线确定这些向量，并明确提升所在的覆盖层与配准。定义

$$
 \mathcal C_D=\operatorname{conv}\{\pm B_j(D):1\leq j\leq k\},
 \qquad D\geq0.
 \tag{3}
$$

$D=0$ 时指极限凸包，而非塌缩为恒等元的字母的对数。令 $d_D$ 为下述最短时间控制距离：

$$
 d_D(x,y)=\inf\{T\geq0:\ g(0)=x, g(T)=y,
                 \ \dot g(t)=B(t)g(t),\ B(t)\in\mathcal C_D\text{ a.e.}\}.
 \tag{4}
$$

这里的向量场生成左乘，是右不变的。凸包对称且含零，因此距离可逆，并允许等待。下文证明其有限性以及使 (4) 成为度量所需的局部估计。

对 $\epsilon>0$，定义实际的完整时隙计数

$$
 \begin{split}
 \ell_\epsilon(D,g)=\min\{N\in\mathbb Z_{\geq0}:\ &
 W=a_N\cdots a_1,\quad
 a_i\in\{1,s_1(D)^{\pm1},\ldots,s_k(D)^{\pm1}\},\\[-2mm]
 &d_G(W,g)\leq\epsilon\}.
 \end{split}
 \tag{5}
$$

必要时置为无穷。每个中性时隙计一次；删去中性时隙可知，这个最小值与核心字的最小值相同。允许空字。在物理本体时间中，每个时隙的持续时间都是 $2S(D,L;p,u_1)>0$。所以最短物理时间满足

$$
 \mathsf T_\epsilon(D,g)=2S(D,L;p,u_1)\ell_\epsilon(D,g),\qquad
 \frac{\theta(D)}{2S(D,L;p,u_1)}\mathsf T_\epsilon(D,g)
       =\theta(D)\ell_\epsilon(D,g).
 \tag{6}
$$

::: {.theorem #thm-ou-clairaut-control-distance title="等步长 Clairaut 比较的控制距离极限" status="written-proof" proof="pf-ou-clairaut-control-distance" source="Theorem 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4736"}
对上述固定数据，存在正常数 $D_*,\epsilon_*,C,C_{\rm round}$，使得只要

$$
 0<D<D_*,\qquad 0<\epsilon\leq\epsilon_*,\qquad
 C_{\rm round}\theta(D)\leq\epsilon,
 \tag{7}
$$

(5) 中的计数全部有限，且对每个 $g\in G$ 都有

$$
 \begin{split}
 d_0(1,g)-C(\sqrt D+\sqrt\epsilon)
 &\leq\theta(D)\ell_\epsilon(D,g)\\
 &\leq d_0(1,g)+C\sqrt D+2\theta(D).
 \end{split}
 \tag{8}
$$

特别地，若 $D\downarrow0$、$\epsilon(D)\downarrow0$ 且 $\theta(D)/\epsilon(D)\to0$，则

$$
 \sup_{g\in G}
 \left|\frac{\theta(D)}{2S(D,L;p,u_1)}
                  \mathsf T_{\epsilon(D)}(D,g)-d_0(1,g)\right|\longrightarrow0.
 \tag{9}
$$

因为 $\theta(D)\asymp D^2$，任取 $\epsilon(D)=D^a$、$0<a<2$ 即已足够。更明确的常数条件 (7) 与 $\epsilon(D)\to0$ 合用也足够，无须假设 $D=o(\epsilon)$。

在任意一个固定的严格紧路线族上，只要使用同一个固定的正可容许前缀角长度，以及固定横向坐标中的同一套固定仿射张成菜单，就可统一选取这些常数。特别地，这适用于 [G, (C18)–(C21)] 的有限个严格相位带。此时 (9) 的上确界还可包含这些带中的所有参数，每个参数使用自己的 $d_0,\theta,S$。这不比较不同动量的钟，不取与动量无关的共同距离，也不声称对趋于丧失仿射秩的变动菜单一致。

当 $m=3$ 时，在同一固定物理几何、同一配准标架中，取横向方向角菜单

$$
 \begin{split}
 \mathcal Y_A&=\{0^\circ,45^\circ,90^\circ,180^\circ,225^\circ,270^\circ\},\\
 \mathcal Y_B&=\{0^\circ,30^\circ,90^\circ,180^\circ,210^\circ,270^\circ\}
 \end{split}
 \tag{10}
$$

对每个充分小的 $D$，它们的标量完整时隙历史相同，精确带符号内切半径也相同，但极限距离不同。两个水平单位球不能通过配准标架的任何正交变换重合，尤其不能通过任何 Spin 共轭重合。因此，“共同完整时隙标量历史与带符号内切半径决定极限配准输运距离”这一断言，在实际物理路线族内就是假的。
:::

这里建立的是精确配准物理字母上的控制距离极限、相应的联合极限，以及物理反例。整数控制近似中累积系数误差有界的方法 [SBD] 与二步球盒机制 [J] 是已有方法；本章所需的具体估计均在下面证明。

::: {.proof #pf-ou-clairaut-control-distance}

## 2. 精确物理输入与极限凸包

先明确来源中的归一化，使路线不依赖额外约定即可辨识。轮廓为

$$
 \begin{gathered}
 u_0=\frac{\pi}{4\sqrt2},\qquad r=\frac{\sqrt2-1}{2},\qquad
 f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2},\qquad
 U(u)=\frac{1+\sqrt2\sin(\sqrt2u)}2,\\
 \mathcal X(u,q)=(U(u),f(u)q),\qquad
 g_{\rm body}=du^2+f(u)^2g_{S^m},\qquad
 N(u,q)=(\sin(\sqrt2u),\cos(\sqrt2u)q).
 \end{gathered}
 \tag{11}
$$

记 $e=\partial_u$、$f_1=f(u_1)$，并置

$$
 \beta=\arccos(1-f_1^2/p^2)\in(\pi/2,\pi),\qquad
 X_Y=\cos\beta X+\sin\beta Y,
 \qquad H_p(u)=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
 \tag{12}
$$

向前的单位速率本体测地线满足 $\dot u=\sqrt{1-p^2/f(u)^2}$，球面弧长导数为 $dw/du=H_p$。共同前缀结束于 $P=\mathcal X(u_1,q)$，到达时的角切向量为 $X$；其出发层由 $\int_{u_-}^{u_1}H_p=L$ 确定。两条中段的角切向量为 $X,X_Y$，长度均为 $D$，共同到达层 $u_2$ 由 $\int_{u_1}^{u_2}H_p=D$ 确定。它们经反射配对的最后测地线段使用小相遇根 $t(D)>0$。若 $C_0=\cos(\beta/2)$、$S_0=\sin(\beta/2)$、$\beta_2=\arccos(1-f(u_2)^2/p^2)$，则该根精确满足

$$
 S_0\sin D\cos t+
 (S_0\cos\beta_2\cos D-C_0\sin\beta_2)\sin t=0.
 \tag{13}
$$

在 $(t,D)=(0,0)$ 处，对两变量的导数分别为 $-S_0,S_0$，故 $t(D)=D+O(D^2)>0$。到达层满足 $\int_{u_2}^{u_+}H_p=t(D)$。反射空间路径及其切向量见 [G, (G5)–(G7)]；将这些公式与 (12) 复合，就得到实际本体测地线，一条具有一个内部直角接头，另一条具有两个。正长度前缀保证第一个接头位于内部。所有层、相遇根与向前本体长度 $S$ 均与 $Y$ 无关。

令 $T_{iY}$ 为两条路线在分岔后的平行输运，$F_A$ 为共同前缀输运。符号约定为 $G_Y=T_{2Y}^{-1}T_{1Y}$，再作出发配准 $F_A^{-1}G_YF_A$。定义 $(x\wedge y)z=\langle x,z\rangle y-\langle y,z\rangle x$。[G, (A3)–(A7)] 的路线计算给出精确主正交对数

$$
 \begin{split}
 L_Y(D)&=c(D)e\wedge X+(a(D)e+b_1(D)X)\wedge Y\\
       &=w_D\wedge(c(D)v_D+d_\perp(D)Y),\\
 d_\perp&=\sqrt{a^2+b_1^2},\qquad w_D=(ae+b_1X)/d_\perp,\qquad
 w_D\wedge v_D=e\wedge X,\quad |v_D|=1.
 \end{split}
 \tag{14}
$$

系数与 $Y$ 无关。事实上，垂直于 $X,Y$ 的常值环境角向量在整条回路上平行。作用局限于 $\operatorname{span}(e,X,Y)$，而 $E$ 中的正交等变性只留下 (14) 中的三个系数。

置 $\alpha=H_p(u_1)^{-1}$、$K_m=-f''(u_1)/f_1>0$、$K_t=(1-f'(u_1)^2)/f_1^2>0$。来源中的曲率计算为

$$
 \begin{gathered}
 c=D^2c_0+O(D^3),\qquad a=D^2a_0+O(D^3),\qquad
 b_1=D^2b_0+O(D^3),\\
 c_0=K_m\alpha f_1(\cos\beta-1)<0,\qquad
 a_0=K_m\alpha f_1\sin\beta>0,\qquad
 b_0=K_tf_1^2\sin\beta>0,\\
 \theta(D)=\sqrt{c^2+d_\perp^2}
       =D^2\kappa+O(D^3),\qquad
 \kappa=\sqrt{c_0^2+a_0^2+b_0^2}>0.
 \end{gathered}
 \tag{15}
$$

具体而言，底层小回路除以 $D$ 后，趋于以 $\alpha e+f_1X$ 和 $\alpha e+f_1X_Y$ 为邻边的平行四边形；其输运对数为 $-D^2R(\alpha e+f_1X,\alpha e+f_1X_Y)+O(D^3)$。代入 $R(e,X)=-K_me\wedge X$ 与 $R(X,Y)=-K_tX\wedge Y$，恰得 (15)。路线与输运方程对带符号 $D$ 的光滑延拓，使各个重标度系数在零处光滑。这些陈述以及严格紧参数上的一致余项，已在 [G, (A4)–(A6), (C18)–(C21)] 中证明。

任选前缀的一个 Spin 提升 $\widetilde F_A$；其符号在共轭中相消。在 $w_D^\perp=\mathbb Rv_D\oplus E$ 上置

$$
 A_D(z)=\operatorname{Ad}_{\widetilde F_A^{-1}}
                (d\pi)^{-1}(w_D\wedge z),\qquad
 v_j(D)=\frac{cv_D+d_\perp Y_j}{\theta},\qquad B_j(D)=A_D(v_j(D)).
 \tag{16}
$$

相对于 (1)，映射 $A_D$ 是等距映射。实际提升回返恰为 $\exp(\theta B_j(D))$：提升输运方程与这个指数投影到同一个连续族，并且在 $D\downarrow0$ 时都趋于 $1$。路径提升唯一性确定覆盖层 [G, (A10); Q, (8)]。接头处向量连续匹配，不另插转向旋转。反向比较是逆提升；原路折返精确等于 $1$，而非 $-1$。

将 (16) 中的 $(c,a,b_1,\theta)$ 换成 $(c_0,a_0,b_0,\kappa)$，定义 $A_0,w_0,v_0$ 与 $v_j(0)$。光滑性在这个统一的出发标架中给出

$$
 \max_j|B_j(D)-B_j(0)|\leq C_BD.
 \tag{17}
$$

随着 $D$ 变化，前缀保持固定，因为其定义角长度 $L$ 固定。在紧参数族中，前缀随参数光滑变化，但仍与 $D$ 无关。

令

$$
 \mathcal K_D=\operatorname{conv}\{\pm v_j(D)\},\quad
 \rho_D=\sup\{r:rB_{w_D^\perp}\subset\mathcal K_D\},\quad
 \mathfrak h_D=A_D(w_D^\perp).
 \tag{18}
$$

[G, (A8)] 的增广向量判据也可直接检验：$(t,Z)\mapsto ct\,v_D+d_\perp Z$ 可逆，所以 $\{v_j(D)\}$ 张成 $w_D^\perp$，当且仅当 $\{(1,Y_j)\}$ 张成 $\mathbb R\oplus E$。在零处同样成立。因此，适当缩小 $D_*$ 后，

$$
 0<\rho_*\leq\rho_D\leq1,\qquad
 \rho_* B_{\mathfrak h_D}\subset\mathcal C_D\subset B_{\mathfrak h_D}
 \qquad(0\leq D<D_*).
 \tag{19}
$$

对于固定菜单与固定严格紧参数，(15) 一致成立，且 $|c_0|/\kappa$ 与 $\sqrt{a_0^2+b_0^2}/\kappa$ 一致为正；于是同一个正下界一致成立。它不是对退化菜单的下界。

## 3. 有限直径与局部端点修正

括号计算 (20) 在未经共轭的星形标架中进行。下面给出证明所需的具体球盒上界，避免在应用中隐含不匹配的一致性定理。对任意单位 $w$，令 $H(z)=(d\pi)^{-1}(w\wedge z)$，$z\perp w$。若 $e_1,\ldots,e_m$ 是 $w^\perp$ 的标准正交基，则

$$
 [H(e_i),H(e_j)]=(d\pi)^{-1}(e_i\wedge e_j),\qquad i<j.
 \tag{20}
$$

对两个生成元施以同一个 Spin 共轭，会使其括号作相应共轭，并保持 (1) 诱导的范数，因此该计算也覆盖配准后的标架。这些向量与 $H(e_i)$ 合起来是完整李代数的一组基。这是实际分布的二步括号条件。对应右不变向量场的括号符号相反，但张成空间不变。

**局部修正引理。** 存在只依赖 $m$ 的 $r_m,C_m>0$，使得任意对称凸控制球，只要它包含 $\rho B_{\mathfrak h}$ 且 $\mathfrak h$ 具有上述星形形式，就满足

$$
 d_{\mathcal C}(x,y)\leq\frac{C_m}{\rho}\sqrt{d_G(x,y)}
       \qquad\text{if }d_G(x,y)<r_m.
 \tag{21}
$$

*证明。* 置 $H_i=H(e_i)$、$V_{ij}=[H_i,H_j]$。对实数 $s$，令 $a=\sqrt{|s|}$、$b=\operatorname{sgn}(s)\sqrt{|s|}$，构造

$$
 K_{ij}(s)=e^{aH_i}e^{bH_j}e^{-aH_i}e^{-bH_j},\qquad K_{ij}(0)=1.
 \tag{22}
$$

在恒等元的对数坐标图内，关于 $(a,b)$ 的解析交换子展开，其首项为 $abV_{ij}$；其余每个单项式都同时含有 $a,b$，总次数至少为三。代入后，这些项及其在 $s\ne0$ 处的导数分别为 $O(|s|^{3/2})$ 与 $O(|s|^{1/2})$。所以 $K_{ij}$ 在零处为 $C^1$，切向量为 $V_{ij}$。

乘积映射

$$
 (x,s)\longmapsto
 \prod_{i=1}^m e^{x_iH_i}\prod_{i<j}K_{ij}(s_{ij})
 \tag{23}
$$

为 $C^1$，在原点的导数是基映射 $(x,s)\mapsto\sum_i x_iH_i+\sum_{i<j}s_{ij}V_{ij}$。逆函数定理给出恒等元的一个邻域，且其逆坐标满足 $\sum|x_i|+\sum|s_{ij}|\leq C_m|\log g|$。所有因子均为允许的水平旋转；按所需时间顺序执行 (23)，代价至多为

$$
 \rho^{-1}\left(\sum_i|x_i|+4\sum_{i<j}\sqrt{|s_{ij}|}\right)
 \leq\frac{C_m}{\rho}\sqrt{d_G(1,g)}
 \tag{24}
$$

其中邻域已适当缩小。在充分小的黎曼指数坐标图内，$|\log g|=d_G(1,g)$。选取定向标准正交星形标架；任意两者都由一个特殊正交映射及其 Spin 提升联系，因此邻域与常数不依赖星形子空间。改变水平基的符号或顺序不改变其欧氏控制球。右平移给出 (21)。这就证明了所需的二步球盒上界；一般的一致球估计机制见 [J]。$\square$

此外，$d_G\leq d_D$，因为所有容许生成元的范数至多为一。因此，(21) 给出 $d_D$ 的相同拓扑与正分离性。反向与拼接分别给出对称性与三角不等式。

完整 Spin 上还有一个包含另一覆盖层的全局直径界。置

$$
 J_n=\frac{n(n-1)}2,\qquad B_n=2\pi(J_n+1),\qquad T_*:=B_n/\rho_*.
 \tag{25}
$$

坐标平面消元可将任意特殊正交矩阵写成至多 $J_n$ 个平面旋转，每个旋转角的绝对值至多为 $\pi$。包含 $w$ 的平面内的旋转是星形旋转。$(e_i,e_j)$ 平面内的旋转可由一个角为 $\pi/2$ 的星形旋转共轭得到；该因子的总星形代价至多为 $2\pi$。连续提升每个因子。若乘积落在错误的提升上，就追加 $\exp(2\pi H_1)=-1$，代价为 $2\pi$。总星形代价因而至多为 $B_n$，这正是 [Q, (10), (15)] 的连续路径界。由 (19)，将这些旋转减速至原速度的 $\rho_*$ 倍后，它们就对 $\mathcal C_D$ 容许。因此

$$
 \sup_{x,y\in G}d_D(x,y)\leq T_*\qquad(0\leq D<D_*).
 \tag{26}
$$

本段只用了辅助连续控制距离，尚未把其中各因子分别舍入为离散字母。

## 4. 瞬时控制系统的完整时隙近似

下面证明所需的松弛估计，生成元始终取当前实际 $D$ 的值，不先换成其极限。

用 $G$ 在实欧氏 Clifford 代数 $\mathrm{Cl}_n$ 上左乘所得的忠实正交表示 $R$。将算子作用于 $1$，即可看出表示忠实。在单位向量平方为 $-1$ 的约定下，单位星形生成元的微分是左乘 $wz/2$，算子范数为 $1/2$。特别地，(3) 的每个带符号顶点以及每个凸控制的矩阵范数都至多为一。与 $\mathbb R^n$ 上的覆盖表示相比，这个表示能区分 $1$ 与 $-1$。

列出 $M=2k+1$ 个矩阵

$$
 A_i\in\{0,dR(B_1(D)),-dR(B_1(D)),\ldots,
                         dR(B_k(D)),-dR(B_k(D))\}.
 \tag{27}
$$

可测容许控制可写为 $A(t)=\sum_i\lambda_i(t)A_i$，其中 $\lambda_i\geq0$ 可测，$\sum_i\lambda_i=1$。例如，将有限多面体作三角剖分，在包含当前点的第一个单纯形内选重心坐标，就得到分片 Borel 选择。等价地，也可用这些系数函数定义容许控制。

记 $h=\theta(D)$。给定时长 $T\leq T_*+1$ 的控制路径，用零控制延长到 $H=Nh$，其中 $N=\lceil T/h\rceil$。若 $h\leq1$，则 $H\leq T_*+2$。在第 $l$ 个时隙上置

$$
 a_{il}=h^{-1}\int_{(l-1)h}^{lh}\lambda_i(t)\,dt,
 \qquad\sum_i a_{il}=1.
 \tag{28}
$$

以下给出每时隙只选一个字母的显式舍入。初始亏额为 $d_i(0)=0$。在第 $l$ 个时隙，选择使 $d_i(l-1)+a_{il}$ 最大的指标；先加入所有 $a_{il}$，再从所选指标减去一。亏额之和始终为零。归纳可知它们都至少为 $-1$：减一之前，总和为一，每项至少为 $-1$；最大项至少为 $1/M$，所以减一后所选亏额至少为 $1/M-1>-1$。总和为零又推出 $d_i(l)\leq M-1$。

令 $\beta_i(t)$ 为整个时隙上的选择指示函数，并置 $B(t)=\sum_i\beta_i(t)A_i$。网格点处累积偏差为 $h d_i(l)$；时隙内部增加的绝对偏差至多为 $h$。因此，对每个时刻与每个系数都有

$$
 E_i(t):=\int_0^t(\lambda_i(s)-\beta_i(s))\,ds,
 \qquad |E_i(t)|\leq Mh.
 \tag{29}
$$

这就是混合整数控制 [SBD] 所用的累积整数近似误差有界原理；这里需要的有限字母表版本已直接证明。

令 $X'=A(t)X$、$Y'=B(t)Y$，初值为 $X(0)=Y(0)=I$。矩阵始终正交。常数变易公式给出

$$
 X(H)-Y(H)=\sum_i\int_0^H
 (\lambda_i-\beta_i)(t)\,Y(H)Y(t)^{-1}A_iX(t)\,dt.
 \tag{30}
$$

对 $F_i(t)=Y(H)Y(t)^{-1}A_iX(t)$，几乎处处有

$$
 \|F_i(t)\|_{\rm op}\leq1,\qquad
 F_i'=Y(H)Y(t)^{-1}(-B(t)A_i+A_iA(t))X(t),\qquad
 \|F_i'\|_{\rm op}\leq2
 \tag{31}
$$

对绝对连续的 $E_i$ 分部积分，并用 $E_i(0)=0$，得

$$
 \|X(H)-Y(H)\|_{\rm op}
 \leq M^2h(1+2H)
 \leq K_{\rm mat}h,\qquad
 K_{\rm mat}:=M^2(1+2(T_*+2)).
 \tag{32}
$$

因此，即使控制每个时隙都可能切换一次，端点误差仍为 $O(h)$。积分利用的是累积偏差，而非通常并不小的控制差绝对值的积分。

对于这个固定忠实表示，存在 $\eta_R,C_R>0$，使得

$$
 \|R(x)-R(y)\|_{\rm op}\leq\eta_R
 \quad\Longrightarrow\quad
 d_G(x,y)\leq C_R\|R(x)-R(y)\|_{\rm op}.
 \tag{33}
$$

证明时，在恒等元的指数坐标图中使用微分的单射性与有限维范数等价性。由紧性与忠实性，坐标图外的点不可能与恒等元有任意小的矩阵距离。正交性将一般的 $x,y$ 归约到恒等元情形。特别地，(33) 没有丢失另一个 Spin 覆盖层。

以下是一个显式充分的舍入常数选择：

$$
 h\leq\min\{1,\eta_R/K_{\rm mat}\},\qquad
 C_{\rm round}=C_RK_{\rm mat}.
 \tag{34}
$$

由 (32)–(34)，端点误差至多为 $C_{\rm round}\theta(D)$。每个时隙上，$Y$ 按某个 $\exp(hdR(\pm B_j(D)))$ 或恒等元演化，因此其端点精确等于某个允许字所对应的 $R(W)$；该字含 $N$ 个**完整**物理时隙，并遵守 (5) 的时间乘法约定。没有任何物理比较的分数片段进入这个字。

对每个目标，选取时长 $T<d_D(1,g)+h$ 的容许控制；其存在性来自下确界定义和 (26)。于是 $Nh\leq d_D(1,g)+2h$。在 (7) 下，舍入给出

$$
 \theta(D)\ell_\epsilon(D,g)\leq d_D(1,g)+2\theta(D).
 \tag{35}
$$

反过来，每个字都精确对应时长为 $N\theta(D)$ 的容许分片常值控制。若其端点距 $g$ 不超过 $\epsilon<r_m$，就利用 (19) 追加 (21) 的修正。因此

$$
 d_D(1,g)\leq\theta(D)\ell_\epsilon(D,g)
                         +(C_m/\rho_*)\sqrt\epsilon.
 \tag{36}
$$

这就证明了瞬时变动凸包所对应距离的双向估计。

若还要证明 (4) 中最小值能够取到，通常的紧性论证在这里也成立。将时长 $T_l\to T$ 的极小化序列重参数化到单位区间。系数函数在有限单纯形中有弱星收敛子列；正交轨道由共同速度界而有一致收敛子列。在积分方程中，轨道一致收敛与系数弱星收敛允许取极限。所得路径时长为 $T$，端点正确。因此 (4) 确实是最短时间距离，尽管 (35)–(36) 只需其下确界。

## 5. 通过物理小尺度极限

现在比较 $d_D$ 与 $d_0$；这一步与舍入分开。对 $\mathcal C_D$ 与 $\mathcal C_0$ 中的控制使用相同单纯形系数，将相应的带符号顶点及中性元配对。由 (17)，生成元之差为关于时间一致的 $O(D)$。在同一正交表示内用 Duhamel 公式，端点矩阵误差至多为 $C D T$。当 $T\leq T_*+1$ 时，缩小 $D_*$ 后，(33) 将其转为至多 $C'D$ 的黎曼端点误差。

从一个几乎最短的 $D$ 控制到达 $g$ 出发，执行与之配对的零尺度控制，再用零尺度下的 (21) 修正端点，得 $d_0(1,g)\leq d_D(1,g)+C\sqrt D$。从零尺度控制出发并在 $D$ 系统中修正，可得同类一致常数下的反向不等式。几乎最短所多出的时长可趋于零。因此

$$
 \sup_{g\in G}|d_D(1,g)-d_0(1,g)|\leq C\sqrt D.
 \tag{37}
$$

所有常数在固定严格紧参数集上一致：(17)、(19)、(26) 与表示界均在那里一致。特别地，水平子空间的变化没有被当成控制之间未经论证的等同；顶点配对的端点估计与实际括号生成修正明确处理了这一变化。

将小步长假设集中写出：取 $\epsilon_*<\min\{r_m,1\}$，并缩小 $D_*$，直至第 2 节的精确路线、正观测区间与对数坐标图有效，(17)、(19)、(34) 成立，且配对控制的端点误差小于 $r_m$，也落在 (33) 的表示邻域内。这些都是有限个严格条件；(15)、(17) 与前述紧性界保证可取同一个正 $D_*$。于是 (7) 是余下的显式联合精度与步长条件。在固定紧相位带上也可一次作出同样选择。

合并 (35)–(37) 即证 (8) 与 (9)。按这个次序证明，就无须额外要求生成元变化 $O(D)$ 小于指定端点精度。固定正 $\epsilon$ 时，(8) 保留 $O(\sqrt\epsilon)$ 余项，不能据此在固定精度下识别精确目标距离。它还推出迭代的一致极限

$$
 \lim_{\epsilon\downarrow0}\limsup_{D\downarrow0}
 \sup_{g\in G}|\theta(D)\ell_\epsilon(D,g)-d_0(1,g)|=0.
 \tag{38}
$$

共同前缀为正，使物理归一化与未缩放字长有明显区别。$D\to0$ 时，向前长度趋于正前缀长度 $S_{\rm pre}$。对固定非恒等目标，(9) 与 (6) 推出

$$
 \mathsf T_{\epsilon(D)}(D,g)
       \sim \frac{2S_{\rm pre}}{\theta(D)}\,d_0(1,g).
 \tag{39}
$$

恒等元的最小代价为零。共同时间历史描述的是同一实验中具有**相同时隙数**的安排；它不意味着不同目标或菜单具有相同的最少时隙数。

对任意缩小的精度，不可能都得到一致的有界代价。以下给出一个简短障碍，并不声称阈值最优。令 $q_G=\dim G=J_n$，固定字母表大小为 $M$。至多 $N$ 个时隙的字均可用中性元补到恰好 $N$ 个时隙，所以不同端点至多有 $M^N$ 个。小黎曼球的归一化 Haar 体积至多为 $C_G\epsilon^{q_G}$。若每个目标均能以 $\theta\ell_\epsilon\leq T$ 近似，则必有

$$
 1\leq C_G M^{\lfloor T/\theta\rfloor}\epsilon^{q_G}.
 \tag{40}
$$

例如，$\epsilon(D)=\exp(-1/\theta(D)^2)$ 对每个固定 $T$ 最终都违反 (40)。因此 $D\to0$ 时，重标度代价的上确界无界，而 $d_0$ 的直径有界。条件 (7) 是充分条件，并未被断言为尖锐边界。

## 6. 具有相同钟与内切半径的物理配对

取 $m=3$，于是 $E$ 为欧氏平面，固定横向标准正交标架 $(Y^{(1)},Y^{(2)})$。(10) 中的角 $\varphi$ 表示实际的无符号物理方向 $Y_\varphi=\cos\varphi\,Y^{(1)}+\sin\varphi\,Y^{(2)}$。两套菜单各含六个这样的方向，且作为横向集合都中心对称：$\mathcal Y=-\mathcal Y$。它们各自仿射张成 $E$。

令 $P=\operatorname{conv}\mathcal Y$，置

$$
 t_D=c(D)/\theta(D)\ne0,\qquad r_D=d_\perp(D)/\theta(D)>0.
 \tag{41}
$$

对**横向菜单**使用中心对称性，得精确恒等式

$$
 \begin{split}
 \mathcal K_D
 &=\operatorname{conv}\{\pm(t_Dv_D+r_DY):Y\in\mathcal Y\}\\
 &=[-|t_D|,|t_D|]v_D+r_DP.
 \end{split}
 \tag{42}
$$

事实上，无符号菜单给出层 $t_Dv_D+r_DP$；逆字母给出层 $-t_Dv_D-r_DP=-t_Dv_D+r_DP$。平行层内这两个相同多边形的凸包，恰为多边形与区间的直积。若横向菜单不中心对称，这个推理就不成立。特别地，不能把这里任意一套六方向菜单换成三个无符号方向，再借逆字母来论证同一个直积分解。

若凸多边形的顶点在单位圆上，最大相邻圆周间隔为 $\Delta<\pi$，则其中心内切半径为 $\cos(\Delta/2)$：跨越间隔 $\delta$ 的边，其外单位法向指向该角间隔的中点，距原点为 $\cos(\delta/2)$。支撑半平面刻画多边形，所以这些距离中的最小值就是中心内切半径。这里两种间隔多重集分别为

$$
 \{45^\circ,45^\circ,90^\circ,45^\circ,45^\circ,90^\circ\},
 \qquad
 \{30^\circ,60^\circ,90^\circ,30^\circ,60^\circ,90^\circ\}.
 \tag{43}
$$

两个横向内切半径均为 $1/\sqrt2$。直积 (42) 中最大的中心欧氏球，其半径等于两个正交因子内切半径的较小者：将球投影到两因子可证明包含关系，任一因子的支撑平面又给出反向界。因此，两者的**精确带符号**内切半径相同：

$$
 \rho_D^A=\rho_D^B
       =\min\{|t_D|,r_D/\sqrt2\},
 \qquad D\geq0\text{ in the stated limiting sense at zero}.
 \tag{44}
$$

但它们的水平范数仍不同。下面明确证明距离如何恢复该范数，而不只从多边形不相等推断距离不相等。

**水平恢复引理。** 设 $\mathcal C$ 为这里的一种水平控制球，$F_{\mathcal C}$ 为其水平张成空间上的 Minkowski 范数，$Z$ 属于该空间，则

$$
 \lim_{a\downarrow0}\frac{d_{\mathcal C}(1,\exp(aZ))}{a}
       =F_{\mathcal C}(Z).
 \tag{45}
$$

*证明。* 常值控制给出上界 $d_{\mathcal C}(1,\exp(aZ))\leq aF_{\mathcal C}(Z)$。对时长为 $T$ 的任意容许短路径，生成元有界性与忠实表示中的积分方程给出

$$
 \log g(T)=\int_0^T B(s)\,ds+O(T^2).
 \tag{46}
$$

具体地，对矩阵积分方程迭代一次，余项就有常数乘 $T^2$ 的界；局部矩阵对数具有相同的一阶项，且在恒等元坐标图中 $\log R(g)=dR(\log g)$。$dR$ 的单射性将估计转回李代数。常数只依赖固定的生成元界。将 (46) 正交投影到水平张成空间。积分属于 $T\mathcal C$，而其 Minkowski 范数是有限维范数。因此，对结束于 $\exp(aZ)$ 的路径，

$$
 aF_{\mathcal C}(Z)\leq T+C_{\mathcal C}T^2.
 \tag{47}
$$

取时长距下确界不足 $a^2$ 的路径；由上界，其时长为 $O(a)$。将 (47) 除以 $a$，令 $a\downarrow0$ 即得结论。$Z=0$ 的情形直接成立。$\square$

距离还能恢复水平张成空间本身。若李代数向量 $Z$ 满足 $\liminf_{a\downarrow0}d_{\mathcal C}(1,\exp(aZ))/a<\infty$，选取这样的序列及几乎最短的路径，使 $T=O(a)$。将 (46) 投影到水平张成空间的正交补，得 $a\operatorname{pr}_{\mathfrak h^\perp}Z=O(a^2)$，故 $Z\in\mathfrak h$。反过来，每个水平 $Z$ 都具有 (45) 的有限斜率。特别地，度量通过下式决定其控制球：

$$
 \mathcal C=\left\{Z:\quad
 \limsup_{a\downarrow0}\frac{d_{\mathcal C}(1,\exp(aZ))}{a}\leq1\right\}.
 \tag{45a}
$$

直积 (42) 的 Minkowski 范数精确为

$$
 F_{\mathcal K_D}(xv_D+Z)
       =\max\{|x|/|t_D|,\ F_P(Z)/r_D\},\qquad Z\in E.
 \tag{48}
$$

在零尺度下，选择共同的水平李代数向量

$$
 Z_*:=A_0(r_0Y_{45^\circ}).
 \tag{49}
$$

对菜单 $A$，$Y_{45^\circ}$ 是顶点，因此 $F_{\mathcal C_0^A}(Z_*)=1$。对菜单 $B$，$45^\circ$ 射线碰到从 $30^\circ$ 到 $90^\circ$ 的边。该边的单位法向角为 $60^\circ$，支撑距离为 $\cos30^\circ=\sqrt3/2$。射线的角度严格介于端点角之间，所以确实与该边相交。因此

$$
 F_{\mathcal C_0^B}(Z_*)
     =F_{P_B}(Y_{45^\circ})
     =\frac{\cos15^\circ}{\cos30^\circ}>1.
 \tag{50}
$$

由 (45)，到相同目标 $\exp(aZ_*)$ 的两个距离具有不同的一阶斜率。特别地，对所有充分小的正 $a$，它们都不同。固定任意这样的 $a$，(9) 就给出这个固定配准目标的不同极限重标度物理代价。对每个小正 $D$，用 $A_D(r_DY_{45^\circ})$ 作同样的一阶论证，也可区分瞬时距离。

这还是真正的不全等，而非隐藏的标架旋转。每个三维体 (42) 都是六棱柱，恰有两个六边形面和六个四边形面。任意正交全等必须保留那对六边形面，因而保留其法向直线 $\mathbb Rv_D$，并诱导横向六边形的正交全等。但它们的边长多重集，等价地 (43) 的圆周间隔多重集，不同。因此不存在这样的全等。配准切标架的正交变换所诱导的伴随作用是 (1) 的等距变换。若它将两个控制距离等同，(45a) 就迫使它将水平球及其张成空间相互映射，限制后恰好成为已排除的棱柱正交全等。任何 Spin 共轭也都不能将两距离等同。

最后，这一配对确实满足物理历史相等。第 2 节中的各层及 $S$ 只依赖 $p,u_1,L,D$，与 $Y$ 无关。完整时隙的本体历史为

$$
 \mathcal U(\lambda)=
 \begin{cases}
 U(u(\lambda)),&0\leq\lambda\leq S,\\
 U(u(2S-\lambda)),&S\leq\lambda\leq2S,
 \end{cases}
 \qquad
 s(u)=\int_{u_-}^{u}(1-p^2/f(v)^2)^{-1/2}\,dv.
 \tag{51}
$$

它对所有符号、两套菜单及中性原路折返都相同。重复 $N$ 次后，对每种 $N$ 时隙安排，在每个部分时刻都有相同历史。中点法线标量轮廓及其负对数也相同：在 [G] 的正重叠区间内，每个字母使用自己的到达法线，并为下一个字母重置。共同标架是出发标架，不是为不同菜单另选标架。不同方向的到达点或锚点无须相同。固定出发锚点会给出不同观测 [G, (G10)]，所以这里相等的并非该标量观测。(44)、(45)、(50) 完成了所述反例，全部物理假设均已匹配。

## 7. 继承的相位带推论

本节精确沿用 [G] 与 [Q] 的算术条件，不引入相位分布公设。固定 $K\geq1$、$b=\log\sqrt2$，取二进目录 $f(u_j)=r2^{-j/2}$。额外指定的选择器为

$$
 z_\gamma=|\cos(\gamma\log2/2)|,\qquad
 p_\gamma=rz_\gamma/\sqrt2,\qquad y_\gamma=-\log z_\gamma.
 \tag{52}
$$

$z$ 为零时约定 $y=+\infty$，不属于保留带。求和遍历不同的正黎曼零点，以解析重数 $m_\gamma$ 加权，并记 $N(T)=\sum_{0<\gamma\leq T}m_\gamma$。

经典 RH、Landau、典范零点数据及零点计数的冻结输入，精确采用 [G, (C8)–(C10)] 与 [Q, (26)–(28)] 记录的含义：对每个固定 $x>1$，

$$
 \frac1T\sum_{0<\gamma\leq T}m_\gamma e^{i\gamma\log x}
 \longrightarrow-\frac{\operatorname{realMangoldt}(x)}{2\pi\sqrt x},
 \qquad \frac{T}{N(T)}\longrightarrow0.
 \tag{53}
$$

第一个极限使用下面钉版声明所指定的包含上端点的正截断及相位符号。第二个极限来自其 Riemann–von Mangoldt 输入；该输入计数 $(T,2T]$，代入 $T/2$ 就得最终有 $N(T)\geq cT\log T$。在每个固定 $x=2^l$、$l\geq1$ 处用第一个极限，再乘 $T/N(T)$。$\gamma\log2$ 的所有非常数归一化 Fourier 系数都趋于零；负频率由共轭处理。三角逼近给出这些重数权重下的 Haar 相位测度。通过 (52) 推前，得到

$$
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 M(s)=\mu([0,s])=\frac2\pi\arccos(e^{-s}),\qquad
 F_K=M(Kb).
 \tag{54}
$$

密度在零处可积，且有限点处无原子。这里没有使用关于频率一致的 Landau 估计。

给定质量容差 $\tau>0$，选择并随后固定 $0<h<b/2$，使

$$
 \begin{gathered}
 R_h=\bigcup_{j=1}^K[(j-1)b+h,jb-h],\qquad
 \mu(R_h)>F_K-\tau,\\
 P_{j,h}=[r2^{-j/2}e^h/\sqrt2, r2^{-j/2}e^{-h}].
 \end{gathered}
 \tag{55}
$$

由 (54)，这样的 $h$ 存在。在指定分岔层 $u_j$，$p\in P_{j,h}$ 满足 $e^{2h}\leq f(u_j)^2/p^2\leq2e^{-2h}$，故与所有严格边界之间有固定裕量。来源中的紧流与隐根论证 [G, (C18)–(C21)] 给出同一个正 $L$、同一个几何 $D$ 区间及一致输运展开。使用同一套固定仿射张成菜单，(17) 与 (19) 就对这个有限紧并集中的 $(j,p)$ 一致成立。定理给出

$$
 \sup_{\substack{1\leq j\leq K, p\in P_{j,h}\\ g\in G}}
 |\theta(D;p,j)\ell_{\epsilon(D)}(D;p,j,g)-d_{0;p,j}(1,g)|
 \longrightarrow0
 \tag{56}
$$

条件是 $\epsilon(D)\to0$ 且 $\sup_{j,p}\theta(D;p,j)/\epsilon(D)\to0$。由一致的 $\theta\asymp D^2$，这里同样可取 $D^a$、$0<a<2$。

保留的经验比例趋于 $\mu(R_h)>F_K-\tau$，因为有限个带端点的极限质量均为零。因此，(56) 适用于这些保留带内的每次出现。它细化了同一个继承质量集合上的目标信息，并不增加已证明的相位覆盖。固定精度下最坏目标的计数仍是 [Q, (11), (30)–(32)]：固定 $0<\epsilon\leq1/2$ 后，在其规定的小步长截断内，

$$
 N_\epsilon(D;p,j,\mathcal Y)
      =\Theta_{m,K,h}\bigl(D^{-2}\rho_{\rm aff}(\mathcal Y)^{-1}\bigr),
 \quad
 \rho_{\rm aff}=\min_{t^2+|Z|^2=1}
           \max_{1\leq i\leq k}
              \left|\frac{t+\langle Z,Y_i\rangle}{\sqrt2}\right|.
 \tag{57}
$$

其中与菜单无关的精度截断是 [Q, (17)] 证明的截断，并非本章依赖菜单的舍入常数所给出的额外结论。由 (56)，在本章联合极限中，最坏目标的重标度计数一致趋于 $\sup_g d_{0;p,j}(1,g)$，一致性覆盖这些固定相位带。

对每个独立于零点截断选定的充分小 $D$，继承的覆盖下界仍为 $\liminf_{T\to\infty} C_T(\mathcal A^*,D)\geq\mu(R_h)>F_K-\tau$。另一个固定正尺度上界 $\limsup_T\sup_{\mathcal A}C_T(\mathcal A,D)\leq M(K\ell_D)<F_K$ 仍然有效，其中 $\ell_D$ 如 [G, (C3)–(C5)] 所定义。这里不交换 $T$ 与 $D$ 的极限，不声称得到整个固定 $D$ 可容许集的分布，也不声称不同动量间历史相等。相位选择器仍是额外指定的数据，不是 RH 的推论。
:::

## 8. 算子与验证范围

(2)–(50) 全部位于配准后的完整实 Spin 群上。证明使用忠实表示、实际恒等层生成元及其逆元，并用显式 $2\pi$ 星形路径到达 $-1$。因此它覆盖两个目标提升，不是关于 $\operatorname{SO}(n)$ 商距离的断言。[G] 中的 Hopf 像属于另一类观测。特别地，来源中 $m=2$ 的相等半迹与 $D^4$ 阶 Hopf 分离使用配准子午探针 $e_A=F_A^{-1}e$；它们并不提供将该观测与这里完整群距离等同的交织映射。

有理法线采样构造 [G, (R1)–(R3)] 证明了精确有限输运陈述，并记录了一次带标签、带守卫的 Ω-FRACTRAN 交换子重放。其逆 Gauss 路径通常不是具有精确时钟 (51) 的测地线直角接头路线。在两项冻结输入中，无论该有限重放还是原生有限双侧门，都没有提供与 (4) 的交织映射。因此，本证明不把新的度量极限转移到这些算子，不给出物理 Q1–Q4 结论，也不构成新的 Lean 验证。

本章的控制距离定理及物理反例具有完整书面证明；所引冻结 Lean 声明支持的是明确列出的继承算术输入，并未形式化本章的新控制距离论证。继承算术陈述保留其来源条件。

## 参考文献

- **[Q]** *Sharp comparison counts under a common Clairaut clock*（《共同 Clairaut 钟下的尖锐比较次数》），[固定版本英文源文件](https://github.com/the-omega-institute/trureturing-books/blob/68e3c084942f529d2a6625a9ed6c43cb8c453fe9/books/omega-unification/en/appendix-g-clairaut-comparison-count.md)。精确对数与物理归一化见 (5)–(8)、(31)；比较定理及截断见 (11)、(17)；完整 Spin 连续直径证明见 “A bounded auxiliary path on the full Spin group” 下的 (10)、(15)；继承算术与相位带见 (26)–(32)。
- **[G]** *Direction Rank and Scale Coverage under a Common Clairaut Clock*（《共同 Clairaut 钟下的方向秩与尺度覆盖》），[固定版本英文源文件](https://github.com/the-omega-institute/trureturing-books/blob/8551f06178aa0f04ae4f678a4b92499603acbf76/books/omega-unification/en/appendix-g-clairaut-affine-coverage.md)。(G1)–(G11) 建立精确路线、共同配准及历史；(A3)–(A12) 建立精确对数、符号、仿射秩与有限阶尺度；(C8)–(C10) 指定带来源条件的算术归一化；(C18)–(C21) 证明一致严格紧几何。固定尺度覆盖上界见 (C3)–(C5)。
- **[SBD]** Sebastian Sager、Hans Georg Bock 与 Moritz Diehl，*The integer approximation error in mixed-integer optimal control*，Mathematical Programming **133**，1–23（2012），[DOI 10.1007/s10107-010-0405-3](https://doi.org/10.1007/s10107-010-0405-3)。这里采用累积系数误差有界后再估计轨道的方法；(28)–(32) 已证明本章需要的完整时隙版本及常数，不额外假设外部松弛定理。
- **[J]** Frédéric Jean，*Uniform Estimation of Sub-Riemannian Balls*，Journal of Dynamical and Control Systems **7**，473–500（2001），[DOI 10.1023/A:1013154500463](https://doi.org/10.1023/A:1013154500463)。所用机制是一致括号生成族的局部球盒上界。(20)–(24) 自包含地证明了这里所需的精确二步凸控制估计；不需要该文献的球体积下界或参数定理。

下面算术引用均处于 [G] 与 [Q] 所解释的同一个冻结 `trureturing` 版本。它们辨识继承的声明与约定，不是本章控制距离证明的形式化：

- **[RH]** [GRH.lean，`riemannHypothesis`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18)，在该来源中由 `New.zeta_zeros_on_line New.grh` 得到。
- **[L]** [LandauFixed/Cutoff.lean，`actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86)，以及[包含上端点的截断桥接](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L59)。
- **[ZD]** [ZetaCore/Statement.lean，零点载体、解析重数及计数](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Statement.lean#L47)，以及 [StatementSeamClosed.lean，`zetaZeroConfig_N`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaSeam/StatementSeamClosed.lean#L35)。
- **[ZC]** [UnconditionalCanonicalZeroData.lean，典范穷尽、无重复数据及 Riemann–von Mangoldt 输入](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41)，连同 [ZeroSum.lean，`multiplicity_spec`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroSum.lean#L32) 与 [Convention.lean，`classicalZeta`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Convention.lean#L36)。解析阶数的唯一性使存储权重等于 `zeroMult`；枚举不再贡献第二个重数因子。
- **[P]** [ZetaOrdinatePhaseStiffness.lean，`PositiveZetaZero` 与 `ordinate`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L21)、[正截断约定](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHRootWeightedSine.lean#L163)、[相位符号约定](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Analytic/Asymptotics/DirichletPolynomialMeanSquare.lean#L22)，以及 [LandauFixed/Vertical.lean，`realMangoldt`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Vertical.lean#L94)。
- **[W]** [ZetaCore/Hypotheses.lean，`RiemannVonMangoldt.main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L75)，以及 [ZetaCore/Defs.lean，`l`、`ell1`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Defs.lean#L290)。

除初等李群与有限维分析外，唯一引入的数学前提是 [G] 的固定物理路线结果，以及仅在第 7 节使用的上述继承算术输入。全部新的控制比较与物理度量反例均已在本章证明。
