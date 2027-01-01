# 极小圆弧体上的共同钟与不同输运

**摘要。** 对极小圆弧体上的折线测地路径，逐弧长记录的因果坐标、共同端点和初始切向是否确定输运？在其正则三维边界上，对每个常值归一化角动量 $0<p/f(0)<1$，答案都是否定的。我们构造任意短的严格前向路径对，分别有一次和两次真正的内部直角连接，具有同一光滑因果钟和同一到达法向重叠曲线，而 Levi–Civita 输运不同。两组这样的比较可共享出发点及初始切向，并具有独立的曲率生成元。除去至多可数个充分小的尺度，其连续选定的 Spin 提升生成稠密子群；两种乘积次序的 Spin 半迹完全相同，而已注册的子午探针之 Hopf 像在四阶不同。互补的恢复定理表明，若一次连接路径的两条球面腿均短于 $\pi$，则出发法向曲线确定该路径。因此总球面长度 $W\leq\pi$ 时，仅一个端点锚就保证分离。显式的共同钟速跳变族满足 $W\downarrow\pi$，两个原始锚曲线均相同而输运不同，证明此界尖锐。我们给出连接估计和有序整数执行，将连续路径联系到已有的有理法向弧重放，并严格区分有限精确断言与数值打靶。

本节研究在特定路径限制下，标量观测丢失哪些信息。等钟法向弧控制及其不交换旋转已见于 Books [C]。下文复用的实际弧体法向步进逼近和有序固定字双边编译器也已见于 Books [N, P]，固定版本为 9cb78a256660f0bd80f0ea5c714223d8ff272743。这里要求前向路径的每条腿本身是诱导度量测地线，分别有一次和两次直角连接，并共享逐弧长时钟；曲率生成元从这些路径推出。相关的离腰构造 [O] 匹配端点、总长和带符号 Spin 输运，其观测与结论均不同于本节的逐点同钟比较。固定有向截面的较窄分类来自 不可变源版本 366ef2de69e2d9defa639ab25f42b8bfb73edb38 [S]，保留于第 7 节。

下述结果具有书面证明。第 6 节的有限重放针对精确有理证书，其定义域不同于连续测地线定理；这里不声称后者已通过内核验证。

## 1. 几何、观测与主定理

令

$$
 u_0=\frac{\pi}{4\sqrt2},\qquad r=\frac{\sqrt2-1}{2},\qquad
 f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2},\qquad
 U(u)=\frac{1+\sqrt2\sin(\sqrt2u)}2 .                 \tag{1}
$$

全文考虑的正则边界是超曲面

$$
 M=\{X(u,n)=(U(u),f(u)n): |u|<u_0,\ n\in S^2\}\subset\mathbb R^4.
$$

由 $U'=\cos(\sqrt2u)$、$f'=-\sin(\sqrt2u)$，其诱导度量和一个单位法向为

$$
 g=du^2+f(u)^2g_{S^2},\qquad
 N(u,n)=(\sin(\sqrt2u),\cos(\sqrt2u)n).              \tag{2}
$$

这就是 [N] 的实际弧体度量与法向，以子午弧长表示。记 $e=\partial_u$。若 $x\in T_nS^2$ 的球面范数为一，相应弧体单位角向量是 $(0,x)$，而 $dX(x)=f(u)(0,x)$。

**子午—大圆截面**是将 $n$ 限制在 $S^2$ 的某个固定大圆上得到的子流形。它是全测地的：关于该大圆平面的反射是固定此截面的弧体等距变换，测地线唯一性保证初切向属于固定点集的测地线始终留在其中。测地腿上的无符号角动量为 $p=f(u)^2|\dot n|_{S^2}$；其守恒将在第 2.1 节推出。

**前向路径**指连续、单位速、分段测地的 $\gamma:[0,S]\to M$，具有有限条正长度腿，且在各腿以及每个连接点、端点的相应单侧均有 $\dot u>0$。本节路径类中的所有非光滑连接，都是两单侧单位切向之间的直角。计数的连接必须严格位于 $(0,S)$；光滑延续不计为连接。平行输运在连接点连续携带向量，不因路径切向转折而另加旋转。

**因果弧长钟**是整个函数 $s\mapsto U(u(s))$。同钟始终指这个函数相等，包括每一段部分历史。由于正则图内 $U'>0$，时钟确定

$$
 u(s)=\frac1{\sqrt2}\arcsin\frac{2U(s)-1}{\sqrt2}.     \tag{3}
$$

除非明确要求光滑，时钟可连续、分段光滑，并有单侧钟速跳变。仅长度或经过时间相等不作为同钟。对端点 $E$，定义

$$
 q_E(s)=N(E)\cdot N(\gamma(s)),\qquad
 \Phi_E(s)=-\log q_E(s)\quad\text{仅在 }q_E(s)>0\text{ 时定义}. \tag{4}
$$

原始观测处处存在；对数观测的定义域恰为重叠为正的部分。

::: {.theorem #thm-ou-clairaut-full-body-comparison title="完整弧体上的共同钟比较" status="written-proof" proof="pf-ou-clairaut-full-body-comparison" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4691"}

对每个 $0<p/r<1$ 和 $\varepsilon>0$，存在两组以 $j=+,-$ 标记的前向比较。第 $j$ 组路径 $\gamma_{1j},\gamma_{2j}$ 分别恰有一次和两次内部直角连接，并满足：

1. 四条路径共享出发点 $A$、初始单位切向、长度 $S<\varepsilon$ 和完全相同的光滑严格递增时钟 $U_*(s)$，$0\leq s\leq S$。每条测地腿的角动量大小均为 $p$。每组内部端点一致：$\gamma_{1j}(S)=\gamma_{2j}(S)=B_j$；$B_+,B_-$ 不必相同。
2. 每组的整个到达锚曲线相同；各组分别以自己的到达法向为参照时，这些标量函数在两组之间也相同。可使所有端点重叠在全路径上为正。出发锚曲线则区分每组中的两条路径。
3. 任一路径都不包含在固定子午—大圆截面内。其输运 $P_{ij}:T_AM\to T_{B_j}M$ 不同。在同一标架下，以出发点为基点的比较 $G_j=P_{2j}^{-1}P_{1j}$ 具有独立的首项曲率生成元。
4. 除至多可数个充分小的共同构造尺度外，$G_+,G_-$ 的连续 Spin 提升生成 $\mathrm{Spin}(3)$ 的稠密子群。两种乘积次序的半迹相同，而已注册子午向量的像在四阶不同。由这些比较、其逆和中性往返组成的固定有限字母数的字，具有完全相同的往返钟历史。稠密性涉及无界字长；固定字母数只有有限集合。有限目标逼近菜单可用中性填充统一字母数。

对此常角动量大小、光滑钟的存在断言，动量区间是尖锐的。$p=0$ 时腿为子午线，不能参与前向直角连接。$p\geq r$ 时不可能严格前向，因为每条腿必须满足 $p<f(u)\leq r$。
:::

伴随的恢复和重放结论在下文证明。特别地，若参考的一次连接路径的两条球面腿都短于 $\pi$，则在同钟、同端点、同初切向的路径中，仅出发锚曲线便确定它。对一次与两次连接的比较，$W\leq\pi$ 保证这些短腿条件。第 3 节的尖锐族有共同钟速跳变，不违背光滑钟的固定截面分类 [S]。

## 2. 精确前向路径及其曲率生成元

::: {.proof #pf-ou-clairaut-full-body-comparison title="定理 1 的证明"}

定理 1 的证明从本节的精确路径和基点曲率算子开始，[Spin、次序和字历史论证](#ou-clairaut-full-body-spin-order) 完成该证明。严格端点情形已紧接定理说明。

### 2.1 时钟与直角连接方程

翘曲积测地线方程及单位速方程为

$$
 \nabla^S_s\dot n=-2\frac{f'}f\dot u\dot n,\qquad
 \ddot u=ff'|\dot n|_{S^2}^2,\qquad
 \dot u^2+f^2|\dot n|_{S^2}^2=1.
$$

第一式给出守恒量 $p=f^2|\dot n|_{S^2}$。$p>0$ 时，球面弧长 $w$ 严格递增，球面投影以 $w$ 为参数是单位速大圆。因此

$$
 \dot u=\sqrt{1-p^2/f(u)^2},\qquad
 \frac{dw}{ds}=\frac p{f(u)^2},\qquad
 \frac{dw}{du}=H_p(u):=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}. \tag{5}
$$

反之，将球面单位速大圆与 (5) 复合便是弧体测地线：角向方程成立，微分又给出 $\ddot u=p^2f'/f^3=ff'|\dot n|_{S^2}^2$。这些方程在 $f>p$ 的闭子午区间上光滑。

共同钟确定 $u,\dot u$，从而在每个同时光滑片段上确定同一大小 $f\sqrt{1-\dot u^2}$。光滑钟使该量在连接点连续；各有限腿上的守恒便使其为一个常值 $p$。共同钟速跳变则可改变它。在同大小的连接点，球面单位切向夹角为 $\beta$ 时，弧体切向垂直当且仅当

$$
 \cos\beta=1-\frac{f(u)^2}{p^2}.                     \tag{6}
$$

因此可取 $\pi/2<\beta<\pi$，即 $p<f(u)<\sqrt2p$。固定角向大圆只容许相同或相反的角向切向，这解释第 7 节较窄的结论。

### 2.2 反射路径对

固定 $0<p<r$。选 $u_1>0$ 使 $p<f_1:=f(u_1)<\sqrt2p$；这可行，因为正半轴上的 $f$ 从 $r$ 递减至零。对充分接近它的 $u_2>u_1$，令

$$
 D=\int_{u_1}^{u_2}H_p\,du,\quad
 \beta_i=\arccos(1-f(u_i)^2/p^2),\quad
 c=\cos(\beta_1/2),\quad\eta=\sin(\beta_1/2).         \tag{7}
$$

在 $\mathbb R^3$ 的球面坐标中，取 $q=(1,0,0)$、$t_\pm=(0,c,\pm\eta)$、$J(x,y,z)=(x,y,-z)$。选小的 $L>0$，由 $\int_{u_-}^{u_1}H_p\,du=L$ 确定 $u_-<u_1$，并保持 $f>p$。两路径从 $n_A=\cos L\,q-\sin L\,t_+$ 出发，沿同一大圆以切向 $t_+$ 到达 $q$。在 $u_1$，一次连接路径继续原方向，两次连接路径改取 $t_-$，由 (6) 构成直角连接。

在 $u_2$，它们的方向和切向为

$$
 q_\pm=(\cos D,c\sin D,\pm\eta\sin D),\qquad
 v_\pm=(-\sin D,c\cos D,\pm\eta\cos D).
$$

令 $m_+=(0,-\eta,c)$、$m_-=Jm_+$。它们是 $q_\pm$ 处垂直于 $v_\pm$ 的单位切向。两路径均转向

$$
 z_\pm=\cos\beta_2\,v_\pm-\sin\beta_2\,m_\pm.         \tag{8}
$$

这都是直角连接。其末腿 $\cos t\,q_\pm+\sin t\,z_\pm$ 在第三坐标为零时相遇：

$$
 F(t,D)=\eta\sin D\cos t+
 (\eta\cos\beta_2\cos D-c\sin\beta_2)\sin t=0.         \tag{9}
$$

$u_2,\beta_2$ 在零附近都是 $D$ 的光滑函数。在 $(0,0)$，

$$
 F=0,\qquad F_D=\eta,\qquad
 F_t=\eta\cos\beta_1-c\sin\beta_1=-\eta.
$$

最后一个等号来自半角恒等式。隐函数定理给出光滑根

$$
 t(D)=D+O(D^2)>0.                                   \tag{10}
$$

由 $\int_{u_2}^{u_+}H_p\,du=t(D)$ 定义的终点 $u_+>u_2$ 仍在 $f>p$ 内。两个连接均严格位于内部。第一条路径在 $u_1$ 光滑、在 $u_2$ 转折；第二条在两处都转折。其精确共同钟为

$$
 s(u)=\int_{u_-}^{u}\frac{dv}{\sqrt{1-p^2/f(v)^2}},
 \qquad U_*(s)=U(u(s)).                              \tag{11}
$$

它跨越空间连接点仍光滑。缩小 $L,D$ 可使总长任意小。(8) 中非零横向分量改变了大圆平面，因此任一完整路径都不属于固定截面。

分岔后两路径由 $J$ 交换，其固定平面包含到达方向。法向 (2) 对该反射等变。因此分岔后的到达重叠相同，分岔前两路径本来就重合。出发方向的第三分量是 $-\eta\sin L$。在中腿角距离 $0<w<D$ 处，方向之差为 $(0,0,2\eta\sin w)$，故

$$
 q_{A,1}-q_{A,2}
 =-2\cos(\sqrt2u_-)\cos(\sqrt2u(w))\eta^2\sin L\sin w<0. \tag{12}
$$

当 $L,D\to0$ 时，所有法向趋于 $N(u_1,q)$。故可使全部端点重叠在全路径上为正，对数曲线也具有相同的相等与分离关系。

### 2.3 定向、曲率与共同基点

采用 $R(X,Y)=[\nabla_X,\nabla_Y]-\nabla_{[X,Y]}$。在分岔点 $P=X(u_1,q)$ 消去共同前缀。先沿一次连接路径到达终点，再逆行两次连接路径返回。若剩余前向输运为 $L_i:T_PM\to T_BM$，比较算子便是 $L_2^{-1}L_1$，最后的遍历作用在左侧。若共同前缀的输运为 $F_A:T_AM\to T_PM$，真实出发点的比较为

$$
 G_A=F_A^{-1}(L_2^{-1}L_1)F_A.                       \tag{13}
$$

反向遍历取逆，改变首项符号。

在 $P$ 的正规坐标中，以角弧长为参数的中腿速度趋于

$$
 V_\pm=\alpha e+f_1t_\pm,\qquad\alpha=H_p(u_1)^{-1}>0. \tag{14}
$$

$D=0$ 时，(8) 给出 $z_+=t_-$、$z_-=t_+$，末腿速度趋于 $V_\mp$。由 (10)，四条回路腿除以 $D$ 后，连同一阶导数按此顺序趋于平行四边形 $0,V_+,V_++V_-,V_-,0$。

现给出所需的小回路展开及符号。选择正交标架，使其连接矩阵满足 $A_i(0)=0$。于是 $A_i(x)=\sum_k\partial_kA_i(0)x^k+O(|x|^2)$。输运方程为 $v'=-A_i(x)x'^iv$。回路上 $x=O(D)$，总坐标变差为 $O(D)$。第一重积分为 $O(D^2)$，后续迭代积分均为 $O(D^4)$，连接的二次余项贡献 $O(D^3)$。沿极限平行四边形的线性积分为 $D^2R(V_+,V_-)$。重标度光滑腿的 $C^1$ 误差为 $O(D)$，故另加 $O(D^3)$。因此

$$
 L_2^{-1}L_1=I-D^2R(V_+,V_-)+O(D^3).                \tag{15}
$$

沿带符号参数区间求解测地线，可将公式光滑延拓至带符号 $D$，尽管只有正 $D$ 给出前向实验。这也保证下文的微分展开合法。

微分 (2) 得到子午主曲率 $\sqrt2$ 和角向主曲率 $\cos(\sqrt2u)/f$。Gauss 方程给出对角曲率算子，其截面曲率均为正：

$$
 K_m=-f''/f=\frac{\sqrt2\cos(\sqrt2u)}f>0,\qquad
 K_t=\frac{1-(f')^2}{f^2}=\frac{\cos^2(\sqrt2u)}{f^2}>0. \tag{16}
$$

特别地，对角向量有 $R(e,x)e=(f''/f)x$、$R(x,y)e=0$。所以 $R(V_+,V_-)e=\alpha f''(u_1)(t_--t_+)\ne0$。(15) 证明所有充分小 $D>0$ 时输运非恒等，(13) 将分离移回真实出发点。

为构造两组控制，在 $q$ 处固定正向正交角基 $X,Y$，令 $\beta=\beta_1$，取

$$
 X_\pm=\cos\beta\,X\pm\sin\beta\,Y,\qquad
 V=\alpha e+f_1X,\quad V_\pm=\alpha e+f_1X_\pm.
$$

旋转第 2.2 节的对称坐标，将构造分别用于 $X,X_+$ 和 $X,X_-$。固定 $q,X$、反转 $Y$ 的等距变换交换两实验，并固定其入射大圆。因此它们有同一出发点、初切向和前缀，同一 $u_-,u_1,u_2,u_+,S$ 及 (11)，标量到达曲线也相同。两到达点可为不同的反射点。

在 $P$ 处，算子满足

$$
 B_\pm=-R(V,V_\pm),\qquad
 G_\pm(D)=I+D^2B_\pm+O(D^3),                         \tag{17}
$$

且

$$
 R(V,V_\pm)=\alpha f_1(\cos\beta-1)R(e,X)
 \ \pm\alpha f_1\sin\beta R(e,Y)
 \ \pm f_1^2\sin\beta R(X,Y).                        \tag{18}
$$

首项非零且两者相同；其余两项给出符号相反的非零分量。正的对角曲率算子使两者独立。因此 $B_+,B_-$ 独立，由 $D^{-2}\log G_\pm\to B_\pm$，实际小旋转轴不平行。在 $A$ 处，两个生成元由同一个 $F_A$ 共轭，而非分别选取标架。这证明定理 1 特属于这些路径的部分。
:::

## 3. 端点恢复与尖锐长度界

### 3.1 由出发锚恢复

::: {.theorem #thm-ou-clairaut-sharp-anchor-recovery title="出发锚恢复" status="written-proof" proof="pf-ou-clairaut-sharp-anchor-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4692"}

设参考前向路径 $\gamma$ 恰有一次内部直角连接，$\widetilde\gamma$ 有有限次内部直角连接。假设它们的整个因果弧长钟、空间端点 $A,B$ 和初始单位切向相同。设参考两腿的球面长度为 $a,b>0$。若 $a,b<\pi$，则出发法向曲线相等迫使 $\widetilde\gamma=\gamma$。若 $a<\pi,b=\pi$，同一观测排除有两次及以上连接的竞争路径。允许共同钟速跳变。

因此，总球面长度 $W\leq\pi$ 的一次与两次连接比较由出发锚分离。对两个原始端点锚的普遍分离，此界是尖锐的：第 3.2 节构造 $W_\nu\downarrow\pi$、两个原始曲线相同而输运差非零的路径对。下面证明恢复与该界，第 3.2 节证明尖锐性。
:::

::: {.proof #pf-ou-clairaut-sharp-anchor-recovery title="定理 2 的证明"}

参考路径的每条腿都有正角动量：子午腿与前向邻腿的切向内积必为正，无法直角连接。共同钟给出两路径相同的正角速度。因此有共同的严格递增球面弧长参数 $w\in[0,a+b]$，各腿均为单位速大圆。对任意锚 $E=(u_E,n_E)$，

$$
 q_E=\sin(\sqrt2u_E)\sin(\sqrt2u)+
 \cos(\sqrt2u_E)\cos(\sqrt2u)(n_E\cdot n).            \tag{19}
$$

后一系数为正。出发曲线相等恰等价于极距 $\rho(w)=\arccos(n_A\cdot n(w))$ 相同。在 $0<w<a$ 上，$\rho=w$。极坐标度量 $d\rho^2+\sin^2\rho\,d\theta^2$ 与单位速迫使 $\theta'=0$。初切向固定该射线。竞争路径在此不能有直角连接：其球面切向和由钟固定的子午切向都将连续。

在 $w=a$，出射球面切向不同于入射切向。确实，设正的子午分量为 $c_{\rm in},c_{\rm out}$，正的角向分量长度为 $h_{\rm in},h_{\rm out}$，全切向直角条件为 $c_{\rm in}c_{\rm out}+h_{\rm in}h_{\rm out}\cos\beta=0$，所以 $\cos\beta<0$。出射极距导数严格小于入射值 $1$。由于 $0<\rho(a)=a<\pi$，竞争路径也必须在此连接。任何额外连接都位于参考路径第二腿。

先设第二条大圆不经过 $\pm n_A$。其在 $n_A^\perp$ 上的投影为 $A_0\cos t+B_0\sin t$，$0\leq t=w-a\leq b$，其中 $A_0,B_0$ 独立。该向量与其导数的行列式为非零常数 $\det(A_0,B_0)$，故极角提升 $\theta(t)$ 严格单调。$b<\pi$ 时总变化绝对值小于 $\pi$，$b=\pi$ 时恰为 $\pi$：由以 $A_0,B_0$ 为列的映射可逆，首次出现反平行投影方向的参数间距就是 $\pi$。

竞争路径由相同 $\rho$ 和单位速满足 $|\widetilde\theta'|=|\theta'|>0$。在每个剩余光滑片段上，$\widetilde\theta'/\theta'$ 的符号恒定。在任何额外连接处，参考路径光滑，因此钟没有速率跳变。若保持符号则整个切向不变，所以每个额外连接都翻转符号。在 $t=0$ 两极角相同。若 $E\subset[0,b]$ 是不一致区间的并，则终端提升之差为

$$
 \widetilde\theta(b)-\theta(b)=-2\int_E\theta'(t)\,dt. \tag{20}
$$

所有非空贡献严格同号。$b<\pi$ 时，非空 $E$ 给出的绝对值严格介于零与 $2\pi$，与共同端点矛盾。因此路径相同。$b=\pi$ 时，任何额外连接都会给出正长度的一致和不一致区间，同样的严格界将其排除。没有额外连接而全程反号的情况，解释了为什么此边界情形不声称在两条各有一次连接的路径之间也可恢复。

若第二条大圆包含 $n_A$，则首次连接处切向必须反转；保持方向会使全切向内积为正。它沿初始射线返回，并可穿过 $n_A$ 沿相反射线继续。因为 $a<\pi,b\leq\pi$，它不到达反极点，至多经过 $n_A$ 一次。除该经过点外，曲线满足 $|\rho'|=1$，使每个光滑片段的射线恒定。连接处连续性固定入射射线。额外连接只能位于内部经过 $n_A$ 之处。若存在这样的经过，剩余长度 $b-a\in(0,\pi)$ 及共同端点唯一确定出射射线就是参考延续。于是球面及由钟固定的子午切向均光滑延续，排除了直角连接。若没有经过或经过恰在终点，也没有可能的额外连接。两项断言均得证。$\square$

端点条件在此证明中不可缺少：极角符号可变化而不改变到出发点的距离，但短腿界和共同端点通过 (20) 排除其累积变化。

若一次与两次连接路径对的总球面长度 $W\leq\pi$，则参考两腿正长度都小于 $\pi$。它们的出发曲线不能相同，尤其不能两个原始端点曲线都相同。此处没有使用钟速连续性。

还有一个简洁的正性结论。设参考路径的出发重叠在第一腿为正，到达重叠在第二腿为正，且均包括共同连接点。长度至少为 $\pi$ 的腿，从相应端点读取时会经过其反极球面方向，此处端点重叠为 $-\cos(\sqrt2(u+u_E))<0$，因为两子午坐标均正则。因此正性迫使 $a,b<\pi$，相同出发曲线便给出恢复。特别地，若两个相等的对数端点曲线沿全路径定义，就在此类路径中确定参考一次连接路径。此结论恰使用上面的短腿及端点论证。

### 3.2 共同钟速跳变的尖锐族 {#ou-clairaut-sharp-winding-family}

为证明普遍原始锚界的尖锐性，在全测地子午—大圆截面中取物理方位角 $\varphi\pmod{2\pi}$，有向标架 $(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi)$。令

$$
 p=r/2,\quad a_*=f^{-1}(\sqrt2p)>0,\quad u_*=f^{-1}(p),
$$
$$
 \frac12\leq\nu<1,\quad p_L=\nu p,\quad
 j_\nu=-f^{-1}(p\sqrt{1+\nu^2}),\quad
 E_\nu=\int_{j_\nu}^{-a_*}H_p\,du.                  \tag{21}
$$

逆函数取正支。于是 $-u_*<j_\nu<-a_*$、$E_\nu>0$，且 $\nu\uparrow1$ 时 $E_\nu\to0$。两路径从 $(u_-,0)$ 出发，沿大小 $p_L$ 的正方位腿到达 $j_\nu$，在那里转为大小 $p$ 的负方位腿。其截面标架切向为 $(1,\nu)/\sqrt{1+\nu^2}$、$(\nu,-1)/\sqrt{1+\nu^2}$，两者垂直。共同子午速率从 $1/\sqrt{1+\nu^2}$ 跳至 $\nu/\sqrt{1+\nu^2}$。在 $-a_*$，一次连接路径继续，两次连接路径改变方位符号；直角切向为 $(1,-1)/\sqrt2,(1,1)/\sqrt2$，保持该速率。

下面核查所需端点严格存在于正则前向域内部。定义

$$
 Q_p(u)=\arccos(p/f(u)),\qquad Q_p'=f'H_p.           \tag{22}
$$

在 $[j_\nu,-a_*]$ 上，$f\leq r/\sqrt2$ 且 $f'^2\geq\sqrt2-5/4>1/9$。$Q_p$ 的增量为 $\pi/4-\arctan\nu\leq\arctan(1/3)<1/3$，故 $0<E_\nu<1$。负正则半轴上 $0<f'\leq1/\sqrt2$，所以有限的入射积分满足

$$
 \int_{-f^{-1}(p_L)}^{j_\nu}H_{p_L}\,du
 \geq\sqrt2\arccos\frac{\nu}{\sqrt{1+\nu^2}}
 >\frac{\pi}{2\sqrt2}>1.                            \tag{23}
$$

转向奇性是可积的逆平方根，因为该处 $f'\ne0$。连续性和严格单调性给出转向点之后唯一的出发点，使 $\int_{u_-}^{j_\nu}H_{p_L}\,du=E_\nu$。共同路径先前进方位角 $E_\nu$，再退回同样角度，到达 $(-a_*,0)$。

令 $B=\int_{-a_*}^{a_*}H_p\,du$、$T=\int_{a_*}^{u_*}H_p\,du$。以下代换验证 $B<\pi<B+T$，并用于第 7 节。对 $k=p/r$，设

$$
 y=\frac{k}{\sqrt{\cos^2x+k^2\sin^2x}},\quad
 \tau=\arcsin\frac1{\sqrt{2(1-k^2)}},\quad
 g_k(x)=\sqrt{\frac{1+y}{2r(1+r+ry)}}.
$$

这里 $y=f/r$，$0<k<1/\sqrt2$，$0\leq x\leq\pi/2$。$y=k,\sqrt2k,1$ 分别对应 $x=0,\tau,\pi/2$。为核查测度变换，由 $Q_p=\arccos(k/y)$ 得 $dQ_p=\sqrt{1-y^2}\,dx$，而 $f'^2=2r(1-y)(1+r+ry)$。因此 (22) 消去 $\sqrt{1-y}$ 后给出 $H_p|du|=|dQ_p|/|f'|=g_k(x)|dx|$。权函数连续延拓至端点，故

$$
 T=\int_0^\tau g_k(x)\,dx,\qquad
 B=2\int_\tau^{\pi/2}g_k(x)\,dx.                    \tag{24}
$$

$k=1/2$ 时，$\pi/4<\tau<\pi/3$，$g_k$ 随 $x$ 递增，且 $g_k\leq\sqrt{2+\sqrt2}<2$、$g_{1/2}(0)^2=6/(5-2\sqrt2)>9/4$。所以 $B<4(\pi/2-\tau)<\pi$，而 $B+T\geq g_{1/2}(0)(\pi-\tau)>\pi$。存在唯一 $u_+\in(a_*,u_*)$ 使

$$
 \int_{-a_*}^{u_+}H_p\,du=\pi.                       \tag{25}
$$

末方位为 $-\pi,+\pi$，即同一空间点和同一周期端点标架。两路径以 $u$ 为自变量使用相同的分段动量大小；积分 $ds/du$ 给出完全相同、严格递增、连续分段光滑的时钟。全部连接均在内部。共同总球面长度为

$$
 W_\nu=\pi+2E_\nu>\pi,\qquad W_\nu\longrightarrow\pi. \tag{26}
$$

两路径到 $(-a_*,0)$ 为止重合，此后由 $\varphi\mapsto-\varphi$ 反射关联。两个端点法向均被该反射固定，所以两个原始曲线处处相同。其对数域可显式写出。记 $\ell=\sqrt2u$、$\ell_\pm=\sqrt2u_\pm$。任一路径给出

$$
 q_A=\sin\ell_-\sin\ell+\cos\ell_-\cos\ell\cos\varphi,\qquad
 q_B=\sin\ell_+\sin\ell-\cos\ell_+\cos\ell\cos\varphi,
$$
$$
 \begin{aligned}
 \operatorname{dom}\Phi_A&=\{s:\cos\varphi(u(s))>-\tan\ell_-\tan\ell(u(s))\},\\
 \operatorname{dom}\Phi_B&=\{s:\cos\varphi(u(s))<\tan\ell_+\tan\ell(u(s))\}.
 \end{aligned}                                      \tag{27}
$$

两路径的这些定义域及其值相同。任一域都不覆盖全路径：$q_A(B)=q_B(A)=-\cos(\ell_-+\ell_+)<0$，而每个锚在自身读数为一。在不共享的分岔点，$q_B(-a_*,0)=-\cos(\sqrt2(u_+-a_*))<0$。因此这是原始读数相等，并非两个全程正的对数曲线相等。

截面连接为 $\nabla e_1=f'\,d\varphi\,e_2$、$\nabla e_2=-f'\,d\varphi\,e_1$。平行向量的标架角变化是 $-\int f'\,d\varphi$。消去共同前缀并用 (22)，得

$$
 \Theta_2-\Theta_1=-2\int_{-a_*}^{u_+}f'H_p\,du
 =\frac\pi2-2Q_p(u_+)\in(0,\pi/2).                  \tag{28}
$$

定向 $P_2^{-1}P_1$ 取其负值。全测地截面的横向切线是平行的，故在全切空间上也非恒等。(26)–(28) 否定任何大于 $\pi$ 的普遍界，同时给出非零输运和真实对数定义域。
:::

## 4. 连续 Spin 提升、次序与字历史 {#ou-clairaut-full-body-spin-order}

### 4.1 提升与一般尺度上的稠密性

将环境空间 $\mathbb R^4$ 视为四元数；横线表示四元数共轭，$|q|^2=q\bar q$。单位四元数构成 $\mathrm{Spin}(3)$，其向 $\mathrm{SO}(3)$ 的投影是对纯虚四元数的共轭作用。在单位法向 $N$ 处，将切向量写成 $Z=NY$，其中 $Y=\bar NZ$ 为纯虚。沿光滑法向路径，环境方程

$$
 Q'=A Q,\qquad Q(0)=I,\qquad A=N'N^T-N(N')^T        \tag{29}
$$

将 $N$ 的导数给为 $N'$，将切向量 $Z$ 的导数给为 $AZ=-N(N'\cdot Z)$。其切向导数分量为零，正是 Levi–Civita 条件。用四元数表示，输运向量的方程为

$$
 Z'=\tfrac12N'\bar NZ+\tfrac12Z\bar NN'.              \tag{30}
$$

确实，对纯虚 $d=\bar NN'$，右端作用于 $Z=NY$ 为 $N(dY+Yd)/2=-N(d\cdot Y)$。求解 $a'=(N'\bar N/2)a$、$b'=b(\bar NN'/2)$，初值 $a=b=1$，则 $Z(s)=a(s)Z(0)b(s)$。两因子始终单位且连续，在连接点通过拼接保持这些性质。对以 $N_0$ 为基点的闭法向路径，$aN_0b=N_0$，所以在共同纯虚标架中的切向作用为

$$
 Y\longmapsto qY\bar q,\qquad q=\bar N_0aN_0.         \tag{31}
$$

此单位四元数就是选定的 Spin 提升。比较收缩时它从 $1$ 出发，终点符号不能任意重选。(29)–(31) 是 [N] 已给出的实际弧体法向连接提升。

两实验之间的反射共轭其普通切向旋转，因此它们有同一主旋转角 $\theta(D)$。由光滑族 (17)，

$$
 \theta(D)=c_0D^2+O(D^3),\qquad
 \theta'(D)=2c_0D+O(D^2),\qquad c_0>0.               \tag{32}
$$

微分合法，因为 $\log G_\pm/D^2$ 光滑延拓为非零反对称算子，其轴向范数在附近光滑。因此 $\theta$ 在某个 $(0,D_0)$ 严格递增。对每个有理数，$\theta(D)/(2\pi)$ 等于该数的方程至多有一个解。在此可数例外集之外，每个提升的幂在其轴圆周内稠密。

为明确起见，稠密性论证不假设字长有界。令 $H$ 为两个提升所生成群的闭包。它包含两个完整轴圆周，其无穷小轴为不平行的 $a,b\in\mathfrak{spin}(3)$。于是还包含轴为 $\operatorname{Ad}(\exp(sa))b$ 的圆周。它在零点的导数为 $[a,b]$，独立于 $a,b$。对某个充分小的固定 $s\ne0$，这三个轴独立。三个圆参数的乘积映射在单位元处导数可逆；逆函数定理将 $1$ 的一个邻域放入 $H$。故 $H$ 为开子群；单位四元数球面的连通性给出 $H=\mathrm{Spin}(3)$。其投影在 $\mathrm{SO}(3)$ 中稠密。

### 4.2 相等半迹与四阶 Hopf 差

在分岔点使用有向标架 $(e,X,Y)$。反对称算子的轴向量 $b$ 定义为作用 $Z\mapsto b\times Z$。按本节约定，$R(E_1,E_2)$ 的轴向量为 $-K(E_1\times E_2)$。所以 (18) 给出

$$
 b_\pm=c_1Y\pm(a_1X+b_1e),\quad
 \begin{cases}
 c_1=K_m\alpha f_1(\cos\beta-1),\\
 a_1=-K_m\alpha f_1\sin\beta,\\
 b_1=K_tf_1^2\sin\beta .
 \end{cases}                                       \tag{33}
$$

三个系数均非零，且

$$
 b_+\times b_-=2c_1a_1e-2c_1b_1X,\qquad
 [B_+,B_-]e=2c_1b_1Y\ne0.                          \tag{34}
$$

在 (17) 中使用精确逆，得到

$$
 \begin{aligned}
 G_+G_-G_+^{-1}G_-^{-1}&=I+D^4[B_+,B_-]+O(D^5),\\
 (G_+G_--G_-G_+)e&=D^4[B_+,B_-]e+O(D^5).
 \end{aligned}                                      \tag{35}
$$

第一式例如可由 $ABA^{-1}B^{-1}-I=(AB-BA)A^{-1}B^{-1}$ 推出。在真实出发点使用 $e_A=F_A^{-1}e$，并以 $F_A$ 同时共轭两个生成元。不能暗中以在 $A$ 处另选的子午向量替换此已注册探针。

令 $q_\pm$ 为 (31)。四元数乘法精确给出

$$
 \operatorname{Re}(q_+q_-)=\operatorname{Re}(q_-q_+), \tag{36}
$$

即二维复表示中的 Spin 半迹相等。对单位纯虚 $v$，定义 Hopf 像 $h_v(q)=qv\bar q$。当 $v$ 表示 $e_A$ 时，(34)–(35) 在已注册切标架中给出

$$
 h_v(q_+q_-)-h_v(q_-q_+)
 =D^4F_A^{-1}[B_+,B_-]e+O(D^5)\ne0                 \tag{37}
$$

对充分小正 $D$ 成立。相等标量丢失了方向和次序信息。这里比较的是普通切向作用及其指定的连续提升，而非任意指定旋量符号。

### 4.3 固定字母数的精确历史

一个比较字母是某条前向路径后接其配对路径的逆行。逆字母交换这两个选择。中性字母是前向路径后接自身逆行，前向部分取自相同四条路径。每个字母始于并终于 $A$，长 $2S$，且整个时钟相同。对 $N$ 字母字中的第 $j$ 个字母，将总弧长写作 $\ell=2jS+\tau$，$0\leq\tau\leq2S$。于是

$$
 \mathcal U_N(2jS+\tau)=
 \begin{cases}
 U_*(\tau),&0\leq\tau\leq S,\\
 U_*(2S-\tau),&S\leq\tau\leq2S .
 \end{cases}                                       \tag{38}
$$

相等包括每个字母内部的部分历史。坐标在各前向半段递增、返程递减；闭字本身并不严格前向。一次和两次直角连接条件针对其前向组成部分，不针对中点或字母边界。

若每个字母分别使用自己的前向到达法向，中点法向曲线也相同：前半是共同到达曲线，后半是其逆序。反射使两实验的标量曲线相同，尽管容许 $B_+\ne B_-$。这里在每个中点重设参照，未提供所有字共用的单一固定物理到达锚。若另采用静态积时空模型，共同物理速度 $0<v<1$ 给出共同坐标时长 $2NS/v$ 和固有时长 $(2NS/v)\sqrt{1-v^2}$。这些时间相等由构造导出，不能替代 (38)。

时间顺序的乘积让最后一个字母作用于左侧。(35) 的代数交换子通过依次遍历 $G_-^{-1},G_+^{-1},G_-,G_+$ 实现。它与四个中性字母共享 (38)，但输运不同。(37) 的两种次序是两个字母的例子。

在 $G_\pm^{\pm1},I$ 中恰含 $N$ 字母的字至多 $5^N$ 个。固定计数不能提供无限稠密集合。在固定非例外尺度，它们对所有字母数取并集才由第 4.1 节稠密。给定有限目标菜单及容差，为每个目标选一个逼近字，再附加中性字母使其达到所选最大字母数。有限菜单的所有逼近便精确共享一个历史 (38)。这证明定理 1 的准确填充断言。

## 5. 实际连接、有理法向弧与整数执行

本节的法向步进方案和编译器是 [N, P] 的已有结果。为应用于当前比较，我们重述所需估计和整除论证。

### 5.1 法向步进估计

对单位法向 $N,P$，$c=N\cdot P>-1$，定义

$$
 B=PN^T-NP^T,\qquad C(P,N)=I+B+\frac{B^2}{1+c}.      \tag{39}
$$

在平面基 $N,(P-cN)/\sqrt{1-c^2}$ 中，它是余弦为 $c$、将 $N$ 送到 $P$ 的旋转，固定垂直平面。$N=P$ 时它为恒等。它是特殊正交变换，匹配切超平面，对有理单位法向是有理的，并满足

$$
 C(N,P)=C(P,N)^{-1},\qquad
 C(TP,TN)=TC(P,N)T^{-1}                              \tag{40}
$$

其中 $T$ 为任意环境正交变换。

在光滑弧长腿上，设 $\|N'\|\leq M_1$、$\|N''\|\leq M_2$。对 $M_1\Delta\leq1$ 的步长 $\Delta$，(29)、(39) 的 Taylor 展开给出

$$
 \begin{gathered}
 \|B-\Delta A(s)\|\leq M_2\Delta^2,\quad
 \|B\|\leq2M_1\Delta,\quad N(s)\cdot N(s+\Delta)\geq\tfrac12,\\
 \|C-I-\Delta A(s)\|\leq(M_2+4M_1^2)\Delta^2.
 \end{gathered}
$$

对精确正交步 $E$，积分 (29)，用 $\|A\|\leq2M_1$、$\|A'\|\leq2M_2$，得 $\|E-I-\Delta A(s)\|\leq(M_2+2M_1^2)\Delta^2$。在长 $T$、最大步长 $h$ 的腿上，正交乘积的望远镜估计给出

$$
 \|C_{\rm path}-Q(T)\|\leq(2M_2+6M_1^2)Th.          \tag{41}
$$

网格纳入每个角点，并在光滑腿上求和；不添加角点旋转。

用误差不超过 $\delta$ 的有理单位法向逼近采样法向，可由有理立体投影参数实现。每次重复顶点都使用同一有理样本，特别是端点、基点和共同前缀。将网格充分细化，使相邻点积有统一下界（例如 $1/2$）后，(39) 一致 Lipschitz。若有 $m$ 条边，正交乘积望远镜估计给出扰动 $O(m\delta)$。以两法向间的最小旋转 $I+O(\delta)$ 将有理基点切平面注册到真实切平面。总误差为

$$
 O(Th)+O(m\delta)+O(\delta).                         \tag{42}
$$

对固定有限字，先选 $h$ 再选 $\delta$，可达到任意容差。比较两个算子必须使用同一基点注册。

双边四元数公式是

$$
 C(P,N)Z=aZb,\qquad
 a=\frac{1+P\bar N}{\sqrt{2+2c}},\qquad
 b=\frac{1+\bar NP}{\sqrt{2+2c}}.                    \tag{43}
$$

当 $P\ne N$，写 $Z=NY$、$b=\cos(\alpha/2)+d\sin(\alpha/2)$，其中 $\alpha=\arccos c$，纯虚单位 $d$ 平行于 $\bar NP-c$。由 $aN=Nb$，映射为 $NbYb$。它在 $\operatorname{span}\{1,d\}$ 上乘以 $b^2$；在垂直纯虚平面上，$dY=-Yd$ 给出 $bYb=Y$。这正是 (39)；重合情形 $a=b=1$。正平方根选取近恒等因子。其一阶展开与 (30) 相符，局部误差为二阶。对单位因子作望远镜求和，得到提升版本的 (42)，并保留连续分支。

每个有限步也有精确弧体路径。在带域 $|N_0|<1/\sqrt2$ 上，逆 Gauss 映射为

$$
 u=\frac{\arcsin N_0}{\sqrt2},\qquad
 n=\frac{N_{\rm vec}}{\sqrt{1-N_0^2}},\qquad X=X(u,n).
$$

对完全处于带内的法向短大圆弧，(29) 的生成元是固定平面生成元乘角速度，故其拉回路径的输运恰为 (39)。这些逆 Gauss 路径通常不是弧体测地线。它们在真实弧体路径上实现精确有限输运，并逼近连续测地路径的输运；这不意味着它们继承精确测地连接或逐点时钟。

### 5.2 四阶分辨率与逆路径复用

消去共同前缀。每个小回路长 $O(D)$，其弧长腿上的法向一、二阶导数一致有界，因为它们始终靠近 $f>p$ 的点。在每条非零光滑腿（弧体弧长 $T_\ell$）上等分为 $\lceil T_\ell/D^2\rceil$ 步。于是 $h\leq D^2$，且腿数固定，所以 $m\leq\sum_\ell(T_\ell/D^2+1)=O(D^{-1})$。选有理法向误差 $\delta=O(D^4)$，使用一个共享基点并复用全部反向顶点。(42) 在同一注册标架中给出

$$
 \widetilde G_\pm=I+D^2B_\pm+O(D^3)                  \tag{44}
$$

将每条精确有理路径逆序，由 (40) 得其代数逆。于是

$$
 \widetilde G_+\widetilde G_-\widetilde G_+^{-1}\widetilde G_-^{-1}
 =I+D^4[B_+,B_-]+O(D^5).                            \tag{45}
$$

确实，单项 $O(D^3)$ 误差在 $AB-BA$ 中与 $D^2$ 项相乘只贡献 $D^5$ 阶，(35) 所用的精确交换子恒等式仍适用。若独立逼近四条名义互逆的路径，就不能保证此消去。同样计算保留有序子午差。交换子需要 $O(D^{-1})$ 条双边边。

这些理想有理逼近有一个精确稠密性检验。切标架 $Z=\widehat N_0Y$ 有理，故切向矩阵有理。由 (44)，对每个充分小 $D>0$，它们的轴不平行，主角在 $(0,\pi/3)$。有限阶有理旋转的迹必为整数：特征值为单位根，其和为代数整数，而有理代数整数必为整数。但此处

$$
2<\operatorname{tr}\widetilde G_\pm=1+2\cos\widetilde\theta_\pm<3.
$$

因此两者均为无限阶，其幂在各自轴圆内稠密，由第 4.1 节联合生成稠密子群。一旦 (44) 和轴界成立，就没有有理角尺度例外。此结论适用于满足所证误差条件的逼近；有限浮点打靶程序并不在所有尺度上认证这些条件。

### 5.3 已有的有序固定字编译器

对有理单位法向 $N=n/a$、$P=m/b$，分母为正整数，令 $k=ab$、$v=n\cdot m$。对 (43) 清分母得

$$
 L=k+m\bar n,\quad R=k+\bar nm,\quad d=2k(k+v)>0,
 \qquad C(P,N)Z=\frac{LZR}{d}.                      \tag{46}
$$

范数乘法性给出 $|L|^2=|R|^2=d$。整数分子矩阵 $M:Z\mapsto LZR$ 满足 $M^TM=d^2I$、$\det M=d^4$，在每个不整除 $d$ 的素数模下可逆。法向匹配为

$$
 bLnR=da\,m.                                       \tag{47}
$$

对含 $m_0$ 步 $M_i/d_i$ 的指定有限字，取其输入有理切射线的本原非零整数代表 $x$，以 $x_0=D_*x$、$D_*=\prod_i d_i$ 为起始数据。每个前缀都为整数，因为其分母整除该乘积。选四个不同守卫素数 $p_0,q_0,r_0,s_0$，均与所有除数互素。对 $0\leq i<m_0$ 设

$$
 c_i=\begin{cases}p_0^i q_0^{m_0-i},&i\text{ 为偶数},\\
 r_0^i s_0^{m_0-i},&i\text{ 为奇数},\end{cases}
 \qquad c_{m_0}=1.
$$

使用逐坐标精确整除及有序规则

$$
 Q\longmapsto\frac{c_{i+1}M_iQ}{c_i d_i},\qquad Q_0=c_0x_0. \tag{48}
$$

将左四元数因子乘 $c_{i+1}$，分子仍为双边形式。预定规则将 $c_ix_i$ 整数地映到 $c_{i+1}x_{i+1}$。

对每个守卫素数，$x_i$ 各坐标的最小赋值为零。初始由本原性和 $D_*$ 的互素性成立；由于各 $M_i$ 在该素数模下可逆、$d_i$ 为单位，性质持续保持。竞争规则 $j$ 的输出标签与其输入标签的每个素因子互素。$M_j$ 在这些素数模下可逆，故状态 $c_ix_i$ 的输出可整除，必要求 $c_j\mid c_i$。同族非终端标签的指数和都为 $m_0$，两族支撑互不相交。所以整除仅在 $j=i$ 成立。标签为 $1$ 时，所有非终端守卫均失败。恰好执行指定字，并强制终止。

这就是 [P] 针对给定、依赖状态的双边法向因子的编译器。它不是向固定原生 64 字母表的分解。径向和相位标签强制次序，不从算术状态恢复测地线或时钟。连续提升另用归一化因子 (43) 计算。整数切状态重放实现其共轭作用，单独不能测量 Spin 符号。

## 6. 未改动重放：精确断言与数值比较

[未改动的 Python 重放](https://github.com/the-omega-institute/trureturing-experiments/blob/63e3e0abb709cd5dda309883d0b75eabc1890379/experiments/omega-unification/written-proof-certificates/clairaut-holonomy-replay.py) 仅使用 Python 标准库，在 $D=0.08,0.04,0.02,0.01$ 运行，参数为

$$
 N_*=(7,24,0,0)/25,\quad u_1=\frac{\arcsin(7/25)}{\sqrt2},\quad
 c=3/5,\quad\eta=4/5,\quad p=\frac{f(u_1)}{\sqrt2\eta}. \tag{49}
$$

严格连接区间由解析式直接成立：$p/f(u_1)=5/(4\sqrt2)<1$，$f(u_1)/(\sqrt2p)=4/5<1$。第一组比较是第 2.2 节的构造。将其两路径都关于包含 $q,t_+$、单位法向为 $(0,-4,3)/5$ 的平面反射，便得到第二组，同时固定入射方向。两个反射的系数均有理。

程序先以浮点 Runge–Kutta 积分 $du/dw=H_p^{-1}$，使用三角函数及 atan2 根确定末腿长度。角步长不超过 $D^2$，故在此紧图中弧体弧长步长为 $D^2$ 量级。它将数值法向的立体投影坐标舍入至网格 $G=\lceil D^{-4}\rceil$。对舍入后的整数三向量 $z$，构造

$$
 \widehat N=\frac{(G^2-|z|^2,\,2Gz)}{G^2+|z|^2},
 \qquad |\widehat N|=1.                             \tag{50}
$$

样本选定后，下述有理路径和整除断言均使用精确整数运算，不要求此前打靶精确。在数值残差检验后，末球面第三分量被设为零，再精确复用反射端点。第二个反射作用于整数数据。这些有理路径的闭合及共同基点注册均精确成立。

代码逐边核查单位法向、(47)、正除数和 (46) 的因子范数。整数比较还给出每个端点的 $|\widehat N_0|<1/2$ 及 $\widehat N\cdot\widehat P\geq1/2$。由此整个短弧都在正则带内：对弦上的正系数组合 $z_t=(1-t)\widehat N+t\widehat P$，有

$$
 |z_t|^2\geq(1+\widehat N\cdot\widehat P)/2\geq3/4,\qquad |(z_t)_0|<1/2.
$$

归一化后的第一坐标绝对值小于 $1/\sqrt3<1/\sqrt2$。因此每条有限边都有精确的逆 Gauss 弧体实现。

设 $a,b$ 为两个基点 Spin 提升的整数分子，由左因子乘积及共同基点共轭 (31) 得到。约去正整数公因子不改变归一化提升。在四个尺度，程序都验证：

- $a_0,b_0>0$ 且 $a_0^2|b|^2=b_0^2|a|^2$，所以两个单独的归一化标量部分相同；
- $3|a|^2<4a_0^2<4|a|^2$，$b$ 同样成立，因此有理切向迹 $4a_0^2/|a|^2-1$ 和 $4b_0^2/|b|^2-1$ 严格位于 $(2,3)$；
- 向量部分的叉积非零，认证轴不同；
- $ab,ba$ 的标量分子与范数平方相同，但对子午向量的共轭有不同的整数分子。

因此第 5.2 节的迹论证证明每个有限有理对均为无限阶且联合生成稠密子群。在规范 $Y=\bar N_*Z$ 中，子午向量为 $(0,-1,0,0)$，因为其环境向量是 $(24,-7,0,0)/25$。最后一项因而是精确的有序子午 Hopf 分离，独立于数值差的大小。

仅在 $D=0.08$，程序还按 (38) 后说明的时间次序编译交换子，复用反向顶点。它核查 208 次预定双边转移、每个状态唯一输入标签资格、逐坐标精确整除、终端守卫失败和非平凡终指针。第 5.3 节证明该标签检验排除所有非预定规则。对本原指针 $(24,-7,0,0)$，程序将最终整数状态与从提升重建的闭合共轭作用比较。这认证一次带标签执行及停机，并非所有字的编译。其余尺度没有运行带标签执行。

此有限核查以状态 **0** 退出，实际执行得到：

| $D$ | 每个有理回路的边数 | 精确单位、带域、迹、轴和有序 Hopf 断言 | 带标签执行 | 数值交换子范数 /$D^4$ | 数值 Hopf 差 /$D^4$ |
|---:|---:|---|---|---:|---:|
| 0.08 | 52 | 通过 | 208 次转移并停机；守卫 $19,53,59,61$ | 0.300879188 | 0.298140362 |
| 0.04 | 102 | 通过 | 未运行 | 0.297255949 | 0.294478010 |
| 0.02 | 202 | 通过 | 未运行 | 0.295521725 | 0.292724860 |
| 0.01 | 402 | 通过 | 未运行 | 0.294649162 | 0.291843821 |

打印的数值曲率目标是 $[B_+,B_-]$ 轴向范数 $0.293778471$ 和 $\|[B_+,B_-]e\|$ 的 $0.290965232$。交换子一列为 $2|\operatorname{Im}(q_+q_-q_+^{-1}q_-^{-1})|/D^4$，极限为该轴向范数。Hopf 列是两个子午像的弦距除以 $D^4$。数值检验 $|\text{数值}-\text{目标}|<0.3D$ 在所有尺度通过。它们是浮点比较，没有打靶误差或常数的区间包络。四个样本不能证明连续展开或精确测地连接、端点、时钟；这些已在第 2–5 节解析建立。

从仓库根目录复现此有限核查：

```sh
python3 -B experiments/omega-unification/written-proof-certificates/clairaut-holonomy-replay.py
```

下载固定版本后，运行 `python3 -B clairaut-holonomy-replay.py`。未改动脚本的 SHA-256 为 `baf3eb62f267492c614def2918ec6096af6cb265e3c2ac93564ed0b3d0e9afb7`。其精确有限定义域是有理法向弧、提升乘积及指定整数重放。估计证明适当连续输运逼近的存在与分辨率，不声称连续证明已通过内核验证。

## 7. 独立的固定截面分类

完整固定截面证明见 [S]，不可变版本为 366ef2de69e2d9defa639ab25f42b8bfb73edb38。其兼容定义域是固定的**有向**子午—大圆截面、共同 $C^1$ 弧长钟、每个连接及端点两侧相应的严格前向性，以及一次和两次真正内部直角连接。第 3.2 节钟速跳变族不属于该钟正则性。

对 $0<p<r/\sqrt2$，定义 $f(a)=\sqrt2p$、$f(u_*)=p$、$0<a<u_*$，满足

$$
-u_*<u_-<-a<a<u_+<u_*,\qquad
L=\int_{u_-}^{-a}H_p\,du,\quad B=\int_{-a}^{a}H_p\,du,\quad
R=\int_a^{u_+}H_p\,du,\quad T=\int_a^{u_*}H_p\,du. \tag{51}
$$

出发方位为零时，[S, “Setting and exact classification”] 的完整分类是：

| 分支 | 尾部方程 | 一次连接符号字 | 两次连接符号字 | 到达方位 $\Delta$ |
|---|---|---|---|---|
| 右尾 | $R=B$ | $\sigma(+,+,-)$ | $\sigma(+,-,+)$ | $\sigma L\pmod{2\pi}$ |
| 左尾 | $L=B$ | $\sigma(-,+,+)$ | $\sigma(+,-,+)$ | $\sigma R\pmod{2\pi}$ |

其中 $\sigma=\pm1$，区间在 $-a,a$ 切分，即使某路径在切点光滑也如此。要求相同初切向时恰保留右尾分支。指定初切向 $(c,t)$ 在该分支固定 $p=f(u_-)|t|$ 和 $\sigma=\operatorname{sgn}t$。指定钟须以同一个常数 $p$ 满足 (5) 以及所述端点和长度 (11)；仅阈值不能决定指定端点。

非空端点族恰在以下范围出现：

$$
 B<T\quad\Longleftrightarrow\quad k_*<k:=p/r<1/\sqrt2,
 \qquad B(k_*)=T(k_*).                              \tag{52}
$$

$k_*$ 的存在唯一性见 [S, “The unique threshold and its certificate”]，使用同一代换 (24)。严格包围 $0.58937<k_*<0.58938$ 来自 [S, “Complete numerical certificate”] 的先前 Arb 证书，本节未重跑该证书。$B=T$ 需转向端点；$k=1/\sqrt2$ 时切换层在腰部合并；$|u|=u_*$ 时严格前向性失效；$p=0$ 时无转折。对固定子午端点，令 $m=\min(-u_-,u_+)$、$M=\max(-u_-,u_+)$，容许动量范围为 $f(m)/\sqrt2<p<\min\{f(M),r/\sqrt2\}$，仍需尾部和方位方程。

令 $Q(u)=\arccos(p/f(u))$、$q_\pm=Q(u_\pm)$，源文比较 $P_1^{-1}P_2$ 的带符号角为

$$
 \begin{cases}
 \sigma(\pi/2-2q_+),&R=B,\\
 -\sigma(\pi/2-2q_-),&L=B .
 \end{cases}                                       \tag{53}
$$

其绝对值属于 $(0,\pi/2)$；本节定向 $P_2^{-1}P_1$ 取其负值。右尾分支到达曲线相同、出发曲线不同；左尾分支角色互换，且初切向不同。若 $\sin\Delta\ne0$，两个平面原始锚可重建方位，因为它们给出 $\cos\varphi$、$\cos(\varphi-\Delta)$，从而

$$
 \sin\varphi=\frac{\cos(\varphi-\Delta)-\cos\varphi\cos\Delta}{\sin\Delta}.
$$

每个已分类路径对满足 $\Delta=\sigma d$、$0<d<T<\pi$，故该条件成立。第 3 节则通过极距速度和端点恢复完整弧体上的路径。定理 1 的较宽区间来自 $S^2$ 上可用的非反向角切向。

## 8. 既有选择器的条件推论

本推论使用冻结定理 [RH] 给出的 ζ 函数非平凡零点位于临界线的结论，以及固定底 Landau 相位极限 [L] 和计入重数的 Riemann–von Mangoldt 窗口计数 [RvM, W]。这些声明固定在版本 6aafbed3737daaa48341091a91220d7eb1333394。施加 [S] 的既有选择器：

$$
 k(\gamma)=\frac{|\cos(\gamma\log2/2)|}{\sqrt2}.       \tag{54}
$$

正零点出现按解析重数 $m_\gamma$ 计数。此选择器是额外实验数据，不是 RH 或弧体几何的推论。

令 $N(Y)=\sum_{0<\gamma\leq Y}m_\gamma$。固定的主估计 [W] 计数区间 $(T,2T]$，并非累积区间。取 $T=Y/2$，得到

$$
 D(Y):=N(Y)-N(Y/2)
 =\frac{Y}{4\pi}\left(\log\frac{Y}{4\pi}+2\log2-1\right)+O(\log Y).
$$

所以对充分大 $Y$ 和某个 $c>0$，$N(Y)\geq D(Y)\geq cY\log Y$，进而 $Y/N(Y)\to0$。这里只需此计数归一化下界。对每个固定正整数 $n$，在固定底 $x=2^n$ 使用 [L]，并用其冻结 RH 输入转为纵坐标相位，得

$$
 \frac1Y\sum_{0<\gamma\leq Y}m_\gamma e^{in\gamma\log2}
 \longrightarrow-\frac{\log2}{2\pi\,2^{n/2}}.
$$

乘以 $Y/N(Y)\to0$，每个归一化非零 Fourier 系数消失。负系数为共轭，零阶为一。三角多项式逼近因而给出 $\gamma\log2\pmod{2\pi}$ 按重数的 Haar 等分布。

选择器始终满足 $k\leq1/\sqrt2<1$。由定理 1，完整弧体上路径存在的动量条件恰为 $k>0$。其模 $2\pi$ 排除相位只是 Haar 零测点 $\pi$。因此，容许**某个**同端点、同初切向的完整弧体路径对的零点出现的极限比例为**一**。这是对每个动量存在某些端点，并非关于预先指定端点的断言。

固定截面限制下，(52) 给出先前比例

$$
 \frac2\pi\arccos(\sqrt2k_*).
$$

阈值相位和上边界点均为 Haar 零测，但几何上的严格排除仍然有效。两个比例的差别仅来自同一外加选择器下所容许路径的差别。有理编译器不提取选择器，也不导出更多算术断言。

## 来源与证明范围

所有链接均指定固定且可查的版本，用于标明借用结果和比较对象；所需几何与逼近论证已在上文写出。

- **[S]** Books，[《共同 Clairaut 钟下的一次与两次直角转折》英文源文](https://github.com/the-omega-institute/trureturing-books/blob/366ef2de69e2d9defa639ab25f42b8bfb73edb38/books/omega-unification/en/appendix-g-clairaut-clock-right-turns.md)，源版本 366ef2de69e2d9defa639ab25f42b8bfb73edb38。定位为 “Setting and exact classification”、“The unique threshold and its certificate”、“Complete numerical certificate” 和 “Arithmetic calibration with an imposed selector”。本节保留的固定截面结果及认证包围来自此文。
- **[C]** Books，[《等时切向返回的观察不变量》，“Two rotations with one set of scalar clocks”](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-common-clock-two-axis-observation.md#two-rotations-with-one-set-of-scalar-clocks)，版本 9cb78a256660f0bd80f0ea5c714223d8ff272743。已有逆 Gauss 法向三角形给出逐点相同的坐标钟、固有钟、固定参照钟和重设钟，以及不同轴、连续 Spin 提升、稠密生成和有限带标签重放。本节测地比较不是这一一般控制结论的起源。
- **[N]** Books，[《极小圆弧体上的边界输运与时钟》，“Bilateral rational rotors for the actual normal connection”](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)，同一版本。第 1、5 节复用其实际弧体几何、最小法向旋转、连接估计、四元数因子、连续提升及逆 Gauss 路径解释。
- **[P]** Books，[同章 “A common waist frame and exact integer execution of its gate words”，尤其 “Ordered integer execution”](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-short-waist-native-replay)。第 5.3 节复用其指定字交替素数标签编译器。[逐坐标整除语义](https://github.com/the-omega-institute/trureturing-books/blob/31ca62e13aefed1802c1fb0e38df5f2dd981b10d/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#L116-L124) 固定于 Omega Math；此处规则为指定的双边扩展。
- **[O]** Books，[《闭合门误差》，“Exact signed equivalence at the collapsing scale away from the waist”](https://github.com/the-omega-institute/trureturing-books/blob/348c89cf0efc9c59940525ed307302b27ef2a31b/books/omega-unification/en/appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-offwaist-equivalence)，版本 348c89cf0efc9c59940525ed307302b27ef2a31b。这是不同的离腰结果，匹配端点、物理长度和带符号 Spin 输运。
- **[RH]** 冻结经典 RH 输入 [riemannHypothesis](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18)，版本 6aafbed3737daaa48341091a91220d7eb1333394。
- **[L]** 冻结 Landau 输入 [actual_fixed_phase_tendsto](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86-L98)，同一版本。其字面定义域为每个固定实数 $x>1$，正的含上端点截止及解析重数；此处仅对每个单独固定的 $n$ 使用 $x=2^n$。
- **[RvM]** 冻结 [Riemann–von Mangoldt 源文及规范计重零点表示](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41-L86)，包括 zetaRiemannVonMangoldt、zetaZeroData、其穷尽表示及解析重数。
- **[W]** 冻结 [RiemannVonMangoldt 中的窗口计数主估计](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L64-L79)，同一版本。第 8 节使用其 $(T,2T]$ 归一化。

连续证明建立精确前向几何、锚恢复、尖锐族，以及这些路径特有的曲率、Spin 和次序结论。有理方案给出逆 Gauss 法向弧上的精确输运，以及对连续输运的已证逼近估计。第 6 节列明实际运行的进一步有限精确断言和独立的浮点比较。算术推论以冻结解析输入及外加选择器为条件。固定截面数值包围归功于可查的先前证书。
