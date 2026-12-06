# E.6 时空光锥、内生与外源规范和乐、离散路径乘积与平稳作用量、去相干热力学及付费比较 {#sec-appe-spacetime}

单位三维球面上全体带标签的真开球冠构成一个流形。哪些光滑洛伦兹度规以球冠包含为因果序？其中具有相同局部光锥的度规，哪些是里奇平坦的？全局包含序恰好确定一个共形类，允许任意光滑正共形因子；在每个连通开域上，里奇平坦因子则构成一个带正性条件的显式五参数族。这些度规实际平坦，其最大正域可以完全描述，却没有一个正的里奇平坦标度覆盖整个球冠流形。下文先完成这条度规论证，再在 E.6.9 保留规范和乐、作用量、热力学与计算的桥接审计。

## E.6.1 原生输入与度规分类 {#sec-appe-cap-setting}

原生输入是一个非空三元比较结构 $(\mathcal N,[-,-,-],\kappa)$，并满足以下全部假设。三元运算满足

$$
[x,x,z]=z,\qquad [x,z,z]=x,\qquad [[x,y,z],u,v]=[x,y,[z,u,v]].
$$

读数对称且非负，$\kappa(x,y)=1$ 当且仅当 $x=y$，并且在左右两种平移下均不变：

$$
\kappa([x,u,v],[y,u,v])=\kappa([u,v,x],[u,v,y])=\kappa(x,y).
$$

每个有限读数 Gram 矩阵都半正定：对任意有限点列 $x_1,\ldots,x_k$ 和实数 $t_1,\ldots,t_k$，都有 $\sum_{i,j}t_it_j\kappa(x_i,x_j)\geq0$。读数的特征秩为五，即实内积实现的最小维数为五。结构非交换：存在 $[x,y,z]\ne[z,y,x]$。它触及零：对每个 $\varepsilon>0$ 都存在读数小于 $\varepsilon$ 的点对。它链连通：对每个 $\varepsilon>0$，任意两点之间都有一条有限链，相邻读数均大于 $1-\varepsilon$。最后还要求读数完备：若一个序列对每个 $\varepsilon>0$ 都最终具有大于 $1-\varepsilon$ 的两两读数，则它在同一读数意义下收敛到结构中的一点。

[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款在这些完整假设下适用。任取一个基点，它给出到单位四元数的双射，保持三元运算和读数，并满足

$$
[x,y,z]=xy^{-1}z,\qquad
\kappa(x,y)=\frac{1+\langle x,y\rangle}{2},\qquad x,y\in S^3\subset\mathbb R^4.
\tag{1}
$$

这里使用上述原生重构。读数完备性是必要的保留假设；不对不完备的稠密子群断言同一结论。固定这一表示，记圆度规为 $\sigma=g_{S^3(1)}$，并记

$$
\delta(n,m)=\arccos\langle n,m\rangle\in[0,\pi].
$$

对 $n\in S^3$ 及 $0<a<\pi$，定义

$$
C(n,a)=\{x\in S^3:\kappa(n,x)>\cos^2(a/2)\}
=\{x:\langle n,x\rangle>\cos a\}.
\tag{2}
$$

所有这些球冠都计入，包括 $a>\pi/2$ 的情形。已发表的[球冠定理][cap-source] 保证标签无重复：球冠相等当且仅当中心与半径均相等。因此带标签的球冠流形为

$$
M=S^3\times(0,\pi),\qquad
\bar g=-da^2+\sigma,\qquad g_0=\sin^{-2}a\,\bar g.
\tag{3}
$$

它取乘积光滑结构，$g_0$ 的规定未来方向为 $a$ 增大。端面 $a=0,\pi$ 不属于 $M$。定义

$$
p\mathrel{R_{\rm cap}}q\quad\Longleftrightarrow\quad C_p\subseteq C_q.
$$

包含关系及以下所有因果关系均包括相等情形。对签名为 $(-+++)$ 的光滑时间定向度规 $h$，$J_h^+$ 由这样的点对组成：它们在定义 $h$ 的整个流形内，能用分段光滑的未来因果曲线连接。允许零切向量，常曲线给出相等情形。逐点未来锥包括零锥边界与零向量。

**度规分类（`ARGUED`，下文给出完整书面论证）。** 在这个固定标签流形上，结论如下。

**1. 全局度规。** 在整个 $M$ 的任意点对上满足 $J_h^+=R_{\rm cap}$ 的光滑时间定向洛伦兹度规恰为

$$
h=\Omega^2g_0,\qquad \Omega\in C^\infty(M),\quad \Omega>0,
\tag{4}
$$

其未来方向沿 $a$ 增大。任意这样的正因子都允许，无需对称、有界、解析或可延拓至端面的假设。不同正因子给出固定标签流形上的不同度规。

**2. 局部真空度规。** 设 $U\subset M$ 是任意非空连通开集。在 $U$ 上，签名为 $(-+++)$、逐点未来锥与 $g_0|_U$ 相同且满足 $\operatorname{Ric}[h]=0$ 的光滑度规恰为

$$
h=\frac{-da^2+\sigma}{D(n,a)^2},\qquad
D(n,a)=c\sin a+d\cos a+b\cdot n>0\quad\hbox{on }U,
\tag{5}
$$

其中 $c,d\in\mathbb R$、$b\in\mathbb R^4$，并且

$$
|b|^2=c^2+d^2,\qquad (c,d,b)\ne0.
\tag{6}
$$

在正分母约定下，系数由 $U$ 上的度规唯一确定。相对于 (4)，有 $\Omega=\sin a/D$。这里不对整体位似或球冠重标号取商。

**3. 正域与最大延拓。** 对 (6) 中每个非零参数组，令 $P_D=\{D>0\}\subset M$。其连通分支就是该正里奇平坦度规的完整最大连通延拓。$c\geq0$ 时有一个分支，$c<0$ 时有两个分支。第 2 项的每个域都是其中一个分支的任意连通开子集。E.6.7 给出全部切片、零边界、临界顶点及 $c=0$ 的情形。没有一个 $P_D$ 等于整个 $M$，所以 $M$ 上不存在全局相容的里奇平坦度规。

**4. 实际曲率。** (4) 中的每个度规，以及任意开集上局部光锥相容的每个度规，其实际外尔张量都为零。第 2 项中的里奇平坦度规，其实际黎曼张量也为零。外尔张量为零并不保证平坦：$g_0$ 的截面曲率为 $+1$，且 $\operatorname{Ric}[g_0]=3g_0$。

局部结论要求 $U$ 上的逐点光锥相同。不能把这一条件换成环境关系 $R_{\rm cap}$ 对域内点对的限制，因为连接曲线可能无法留在该域。这里的曲率张量都是所显示度规的实际张量。

论证依次从包含序恢复光锥，从光锥恢复正标度，再由共形里奇方程得到一个常环境向量。最后一步在任意连通开集上给出延拓，无需单连通性。

度规的对称选择由 [E.6.10 原生比较对称、球冠包含序与不变度规](appendix-e-s06-s10-native-and-cap-order-symmetries.md) 完整处理：原生运算与读数的对称群空间像为 $SO(4)$，裸包含序的全部抽象自同构则为 $O^+(1,4)$，无需先加正则性。相应的严格不变因子分别是任意光滑正函数 $\omega(a)$ 和唯一正常数 $L$。要求全部裸序对称都成为所选度规的等距映射，是额外选择假设；它没有从原生公理或算术/RH 输入选出物理标度。

## E.6.2 从球冠包含到曲线定义的因果序 {#sec-appe-cap-curves}

[球冠源文件][cap-source] 中的球冠定理及其包含引理 的完整适用范围是 $n,m\in S^3$、$a,A\in(0,\pi)$，结论为

$$
C(n,a)\subseteq C(m,A)
\quad\Longleftrightarrow\quad
a\leq A\ \hbox{ and }\ \cos(A-a)\leq\langle n,m\rangle.
\tag{7}
$$

当 $a\leq A$ 时，$0\leq A-a<\pi$；余弦在 $[0,\pi]$ 上严格递减，所以上式等价于

$$
\delta(n,m)\leq A-a.
\tag{8}
$$

特别地，包含关系中若半径相等，就有 $n=m$。这同时处理了标签唯一性和相等情形，无需求极限球冠。

未来 $\bar g$ 因果切向量 $(\dot n,\dot a)$ 满足

$$
\dot a\geq0,\qquad |\dot n|_\sigma\leq\dot a.
\tag{9}
$$

对从 $(n,a)$ 到 $(m,A)$ 的任意未来因果曲线，空间长度不小于端点距离，再由 (9) 得

$$
\delta(n,m)\leq \int |\dot n|_\sigma
\leq\int\dot a=A-a.
\tag{10}
$$

同一估计也适用于曲线的每个初始段。

反过来，设 (8) 成立且 $A>a$。取从 $n$ 到 $m$ 的最短圆测地线，在时间坐标 $a$ 从 $a$ 增加到 $A$ 的过程中，以常速 $\delta(n,m)/(A-a)$ 走完它。该速度至多为一，故满足 (9)。这条测地线可以显式构造：$0<\delta<\pi$ 时，令 $u=(m-\cos\delta\,n)/\sin\delta$，取 $\cos(t\delta)n+\sin(t\delta)u$，其中 $0\leq t\leq1$；$\delta=0$ 时取空间常曲线。$\delta=\pi$ 不可能满足 (8)，因为 $A-a<\pi$。若 $A=a$，则 (8) 强制 $p=q$，由常曲线连接。上述曲线都留在 $S^3\times[a,A]\subset M$ 内。因此

$$
J_{\bar g}^+=J_{g_0}^+=R_{\rm cap}.
\tag{11}
$$

中间的等号使用了 $M$ 上处处 $\sin a>0$，因此两个度规具有完全相同的未来因果切向量和曲线。这里已经得到整个流形内由曲线定义的因果关系。

## E.6.3 从全局序恢复逐点光锥 {#sec-appe-cap-cones}

设 $h$ 光滑、时间定向，签名为 $(-+++)$，且 $J_h^+=R_{\rm cap}$。分别记它和 $\bar g$ 的闭未来锥为 $K_h(p)$ 与 $K_0(p)$。下面直接证明二者相等。

先取 $p=(n,a)$ 处未来 $h$ 类时向量 $v$。在乘积坐标图中，以 $v$ 为初速度的短直线，由连续性仍是未来 $h$ 类时曲线。每个充分小的正参数所对应的端点都属于 $J_h^+(p)$，因而满足 (8)。在 $n$ 处取空间正规坐标，将不等式除以曲线参数并令参数趋于零。空间距离的一阶项就是空间速度的 $\sigma$ 范数，故

$$
da(v)\geq |v_{S^3}|_\sigma.
$$

每个未来 $h$ 光状向量都是未来 $h$ 类时向量的极限：在 $h$ 正交标架中未来锥为 $t\geq|x|$，略微增大 $t$ 即得这种逼近。零向量也计入。因此

$$
K_h(p)\subseteq K_0(p)\quad\hbox{at every }p.
\tag{12}
$$

特别地，每个非零未来 $h$ 因果切向量都有 $da>0$。

为证反向包含，固定非零 $v=(w,\alpha)\in K_0(p)$，于是 $\alpha>0$ 且 $|w|_\sigma\leq\alpha$。在 $n$ 附近取空间正规坐标 $y$，满足 $y(n)=0$，并令

$$
q_\varepsilon=(\exp_n(\varepsilon w),a+\varepsilon\alpha),\qquad\varepsilon>0
\tag{13}
$$

参数充分小，使该点仍在坐标图及 $M$ 内。其坐标与 $p$ 相差恰为 $\varepsilon(\alpha,w)$，其中先列时间坐标；其到 $n$ 的空间距离为 $\varepsilon|w|_\sigma$，故 (8) 给出 $q_\varepsilon\in J_h^+(p)$。取一条未来 $h$ 因果连接曲线 $\gamma_\varepsilon$。

由 (12)，该曲线满足 (9)。时间坐标始终处于两端时间之间；对每个初始段应用 (10)，得到它到 $n$ 的空间距离至多为 $\varepsilon\alpha$。因此每一条这样的连接曲线都限制在 $p$ 的一个乘积邻域中，且当 $\varepsilon\downarrow0$ 时该邻域收缩到 $p$。特别地，$\varepsilon$ 充分小时整条曲线都在所选坐标图内。

下面精确说明如何从这些曲线得到 $p$ 处的锥。把坐标切向量视为 $\mathbb R^4$ 的元素，取任意在 $K_h(p)$ 上非负的线性泛函 $\ell$。对每个 $\eta>0$，所有充分靠近的点 $x$ 都满足

$$
\ell(z)\geq-\eta\,da(z)\quad\hbox{for every }z\in K_h(x).
\tag{14}
$$

由齐次性，验证 (14) 只需考虑 $da(z)=1$。由 (12)，其空间 $\sigma$ 范数至多为一，所以在固定的小坐标邻域内，空间坐标分量一致有界。若在任意靠近 $p$ 的地方都违反 (14)，便可取这些归一化切向量的收敛子列。$h$ 的光滑性和未来定向的连续性使极限属于 $K_h(p)$，并满足 $da=1$，这与该锥上 $\ell\geq0$ 矛盾。若 $da(z)=0$，则 (12) 给出 $z=0$。

沿位于上述邻域内的 $\gamma_\varepsilon$ 积分 (14)，得到

$$
\varepsilon\ell(v)
=\ell(q_\varepsilon-p)
\geq-\eta\int_{\gamma_\varepsilon}da
=-\eta\varepsilon\alpha.
$$

由于 $\eta>0$ 任意，故 $\ell(v)\geq0$。闭凸锥等于所有在其上非负的线性半空间之交。这里也给出分离的证明：若向量 $v$ 不属于欧氏坐标空间中的闭凸锥 $K$，取到 $v$ 距离最小的 $z\in K$；限制到充分大的闭球即可保证极小值存在。极小性给出 $(z-v)\cdot(y-z)\geq0$，对一切 $y\in K$ 成立；取 $y=0,2z$ 得 $(z-v)\cdot z=0$。于是 $\ell(y)=(z-v)\cdot y$ 在 $K$ 上非负，但 $\ell(v)=-|z-v|^2<0$。洛伦兹未来锥在正交坐标中为 $t\geq|x|$，因此确为闭凸锥。应用这一分离结论可知 $v\in K_h(p)$；零向量无例外。因此

$$
K_h(p)=K_0(p)\quad\hbox{for all }p\in M.
\tag{15}
$$

接下来逐点确定度规的正比例因子。在一点取首向量为 $\partial_a$ 的 $\bar g$ 正交基。由于 (15) 识别了未来零边界，再变号即得到过去零边界，二次型 $h_p$ 在所有满足 $t^2-|x|^2=0$ 的向量上归零。[@prop-null-cone-rigidity] 中的实二次型结论 `eq_smul_minkowski_of_null` 取空间维数三，给出

$$
h_p(t,x)=h_p(\partial_a,\partial_a)(t^2-|x|^2)
=\lambda(p)\bar g_p(t,x),\qquad
\lambda(p)=-h_p(\partial_a,\partial_a)>0.
\tag{16}
$$

此处唯一的代数假设是在完整实闵可夫斯基零锥上归零，刚才已经核对。$\partial_a$ 位于公共类时内部，因此比例因子为正。极化把二次型相等转为对称双线性型相等，而上述取值公式保证 $\lambda$ 光滑。因此

$$
h=\lambda\bar g=\Omega^2g_0,\qquad
\Omega=\sin a\sqrt\lambda>0.
\tag{17}
$$

反过来，将 $g_0$ 乘以任意光滑正因子，都保持全部因果切向量、指定的未来分支及所有因果曲线，再由 (11) 得 $J_h^+=R_{\rm cap}$。这证明第 1 项及其未来定向。若在一个开集上已知规定的逐点光锥相同，则代数论证 (16) 直接给出该处唯一的光滑正因子，无需假设该开集上的任何全局因果序。

## E.6.4 曲率约定与 de Sitter 度规 {#sec-appe-cap-curvature}

采用约定

$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z,
\qquad R_{ijkl}=g(R(e_k,e_l)e_j,e_i),
\tag{18}
$$

因而 $\operatorname{Ric}_{jl}=g^{ik}R_{ijkl}$。对对称协变张量 $S$，定义

$$
(g\mathbin\wedge S)_{ijkl}
=g_{ik}S_{jl}+g_{jl}S_{ik}-g_{il}S_{jk}-g_{jk}S_{il}.
\tag{19}
$$

在维数 $m\geq3$ 时，Schouten 张量与外尔张量定义为

$$
P_g=\frac1{m-2}\left(\operatorname{Ric}_g-
\frac{\operatorname{Scal}_g}{2(m-1)}g\right),\qquad
W_g=R_g-g\mathbin\wedge P_g.
\tag{20}
$$

对 (20) 中 $P$ 的定义取迹，得到

$$
J_g:=\operatorname{tr}_gP_g=\frac{\operatorname{Scal}_g}{2(m-1)},\qquad
\operatorname{Ric}_g=(m-2)P_g+J_gg.
\tag{21}
$$

特别地，$P_g=0$ 当且仅当 $\operatorname{Ric}_g=0$。

考虑 $\mathbb R^{1,4}=\mathbb R\times\mathbb R^4$，其平坦双线性型为 $\eta((t,v),(t',v'))=-tt'+v\cdot v'$。球冠点映射为

$$
X(n,a)=(-\cot a,n/\sin a),\qquad\eta(X,X)=1.
\tag{22}
$$

这是到单叶双曲面 $H=\{\eta(X,X)=1\}$ 的光滑双射，也与[球冠定理][cap-source] 的双射条款一致。其逆映射的光滑性可由下式直接核对：

$$
n=\frac{v}{\sqrt{1+t^2}},\qquad
a=\arccos\!\left(\frac{-t}{\sqrt{1+t^2}}\right)\in(0,\pi).
\tag{23}
$$

反余弦的自变量严格位于 $-1$ 与 $1$ 之间，利用 $|v|^2=1+t^2$ 可验证这些公式还原 (22)，故映射是微分同胚。微分得到

$$
dt=\csc^2a\,da,\qquad
dv=\csc a\,dn-\csc a\cot a\,n\,da,
$$

并且 $n\cdot dn=0$。于是

$$
X^*\eta=-\csc^4a\,da^2+\csc^2a\,\sigma
+\csc^2a\cot^2a\,da^2
=\sin^{-2}a(-da^2+\sigma)=g_0.
\tag{24}
$$

(22) 的时间坐标随 $a$ 增加，与规定的未来方向一致。

现在直接计算曲率，为原有球冠接口 [§39.2.1 球冠接口](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-axiom-omega-tier2-velocity-and-de-sitter) 中的曲率陈述提供论证。记平坦环境联络为 $\mathsf D$，将 $M$ 与 $H$ 识别。位置向量 $X$ 是单位类空法向量，且 $\mathsf D_YX=Y$。对切向量场 $Y,Z$，微分 $\eta(Z,X)=0$ 得

$$
\mathsf D_YZ=\nabla_YZ-g_0(Y,Z)X,
\tag{25}
$$

其中切向投影无挠且保持度规，因此就是 $g_0$ 的 Levi-Civita 联络。把 (25) 代入环境平坦曲率恒等式并取切向部分，得到

$$
0=R_{g_0}(Y,Z)V-g_0(Z,V)Y+g_0(Y,V)Z.
$$

依照约定 (18)，可得

$$
R_{g_0}(Y,Z)V=g_0(Z,V)Y-g_0(Y,V)Z,
\qquad
(R_{g_0})_{ijkl}=(g_0)_{ik}(g_0)_{jl}-(g_0)_{il}(g_0)_{jk}.
\tag{26}
$$

在四维缩并，得到

$$
\operatorname{Ric}_{g_0}=3g_0,\quad
\operatorname{Scal}_{g_0}=12,\quad P_{g_0}=\tfrac12g_0,\quad W_{g_0}=0.
\tag{27}
$$

对非退化二维平面，将 (26) 除以它的度规面积，即得截面曲率 $+1$；分母也包含洛伦兹签名所需的符号。这些计算针对 (22) 所诱导的实际度规。

## E.6.5 共形曲率恒等式及其缩并 {#sec-appe-cap-conformal}

下面推导真空方程及外尔结论所需的张量恒等式，两种签名都适用。设 $\widehat g=e^{2u}g$，$u$ 的下标表示关于 $g$ 的协变导数，并用 $g$ 升指标。记 $s=g^{ij}u_iu_j$。两个联络之差为

$$
\widehat\Gamma^i{}_{jk}-\Gamma^i{}_{jk}
=T^i{}_{jk}:=\delta^i_j u_k+\delta^i_k u_j-g_{jk}u^i.
\tag{28}
$$

右端关于 $j,k$ 对称，直接代入得 $T^r{}_{ki}g_{rj}+T^r{}_{kj}g_{ir}=2u_kg_{ij}$。它恰好抵消 $\nabla_k(e^{2u}g_{ij})$，故所得无挠联络保持 $\widehat g$；由 Levi-Civita 联络唯一性即得 (28)。

展开曲率定义 (18)，得到

$$
\widehat R^i{}_{jkl}=R^i{}_{jkl}
+\nabla_kT^i{}_{lj}-\nabla_lT^i{}_{kj}
+T^i{}_{kr}T^r{}_{lj}-T^i{}_{lr}T^r{}_{kj}.
\tag{29}
$$

为明确全部项及符号，用 $g$ 降低两个修正项的首指标，分别得到

$$
\begin{split}
g_{ir}(\nabla_kT^r{}_{lj}-\nabla_lT^r{}_{kj})
&=g_{il}u_{jk}-g_{ik}u_{jl}-g_{jl}u_{ik}+g_{jk}u_{il},\\
g_{ir}(T^r{}_{kq}T^q{}_{lj}-T^r{}_{lq}T^q{}_{kj})
&=g_{ik}u_ju_l+g_{jl}u_iu_k-g_{il}u_ju_k-g_{jk}u_iu_l\\
&\quad-s(g_{ik}g_{jl}-g_{il}g_{jk}).
\end{split}
\tag{30}
$$

Hessian 对称性来自联络无挠。第一行为 $-g\wedge\nabla^2u$，第二行为 $g\wedge(du\otimes du-\tfrac12s g)$。降低 $\widehat R$ 的首指标时使用 $\widehat g=e^{2u}g$，所以 (29)–(30) 给出

$$
\widehat R_{ijkl}=e^{2u}\bigl(R_{ijkl}+(g\wedge B)_{ijkl}\bigr),\qquad
B=-\nabla^2u+du\otimes du-\tfrac12s g.
\tag{31}
$$

缩并时，(19) 明确给出

$$
g^{ik}(g\wedge B)_{ijkl}=(m-2)B_{jl}+
(\operatorname{tr}_gB)g_{jl}.
$$

(31) 中的因子 $e^{2u}$ 与逆度规因子 $e^{-2u}$ 抵消。再取一次迹，得到

$$
\begin{split}
\operatorname{Ric}_{\widehat g}
&=\operatorname{Ric}_g+(m-2)B+(\operatorname{tr}_gB)g,\\
\operatorname{Scal}_{\widehat g}
&=e^{-2u}\bigl(\operatorname{Scal}_g+
2(m-1)\operatorname{tr}_gB\bigr).
\end{split}
\tag{32}
$$

代入 (20)，迹修正项抵消，得到

$$
P_{\widehat g}=P_g+B,\qquad
(W_{\widehat g})_{ijkl}=e^{2u}(W_g)_{ijkl}.
\tag{33}
$$

第二式由 (31) 减去 $\widehat g\wedge P_{\widehat g}=e^{2u}g\wedge(P_g+B)$ 得到。因此，升起一个指标的外尔张量不变，全协变外尔张量则具有共形权重二，指标约定在此已明确。

对光滑正函数 $f$，令 $\widehat g=f^{-2}g$、$u=-\log f$。(31) 中 Hessian 项与梯度平方项合并为

$$
-\nabla^2u+du\otimes du=f^{-1}\nabla^2f,
\qquad |du|_g^2=f^{-2}|df|_g^2.
$$

因此

$$
P_{f^{-2}g}=P_g+f^{-1}\nabla^2f
-\tfrac12f^{-2}|df|_g^2g.
\tag{34}
$$

缩并 $|df|_g^2$ 是洛伦兹平方范数，不假设它非负。(28)–(34) 给出了下文所用的全部共形曲率恒等式及其推导。

对 (4) 和 (27) 应用 (33)，已经证明 $M$ 上的实际外尔张量为零。由 (16) 的局部结论，同一论证也适用于任意具有相同光锥的开集。若其里奇张量为零，则 (21) 使 Schouten 张量为零，再由 (20) 得黎曼张量为零。(26) 中非平坦的 $g_0$ 说明仅有外尔张量为零并不足以平坦。

## E.6.6 任意连通开域上的里奇平坦标度 {#sec-appe-cap-vacuum}

设 $U\subset M$ 非空、连通且开。由 E.6.3 的光锥代数，具有规定光锥的度规唯一表示为

$$
h=f^{-2}g_0,\qquad f\in C^\infty(U),\quad f>0.
\tag{35}
$$

不对 $U$ 的拓扑作其他限制。本节中，未加下标的梯度、Hessian 与平方范数都使用 $g_0$。

先设 $\operatorname{Ric}_h=0$。由 (21)、(27) 和 (34)，这等价于

$$
\nabla^2 f=\psi g_0,\qquad
\psi=\frac{|df|^2-f^2}{2f}.
\tag{36}
$$

由于 $f>0$，除法有定义。记 $V=\operatorname{grad}f$，则 Hessian 方程等价于 $\nabla_YV=\psi Y$。再微分并使用曲率定义，得到可积条件

$$
R(Y,Z)V=(Y\psi)Z-(Z\psi)Y.
$$

另一方面，(26) 给出

$$
R(Y,Z)V=(Zf)Y-(Yf)Z.
$$

两式相减，得

$$
Y(\psi+f)Z-Z(\psi+f)Y=0.
\tag{37}
$$

这强制 $d(\psi+f)=0$：若该余向量在一点非零，可取使其非零的 $Y$，再取其核中的非零 $Z$，与 (37) 矛盾。由于 $U$ 连通，

$$
\psi+f=c\in\mathbb R\quad\hbox{on }U.
\tag{38}
$$

令 $L=f-c$。由 (36) 和 (38)，得到

$$
\nabla^2L=-L g_0,\qquad
|dL|^2+L^2=c^2.
\tag{39}
$$

第二式的代数步骤如下：将 (36) 中 $\psi$ 的标量表达式乘以 $2f$，即得 $|df|^2=f^2+2f\psi=f^2+2f(c-f)=2cf-f^2=c^2-(f-c)^2$。

利用嵌入 (22)，在 $U$ 上定义环境向量值函数

$$
A=\operatorname{grad}L+LX\in\mathbb R^{1,4}.
\tag{40}
$$

对每个切向量场 $Y$，由 (25) 及 (39) 第一式得

$$
\begin{split}
\mathsf D_YA
&=\nabla_Y\operatorname{grad}L
-g_0(Y,\operatorname{grad}L)X+(YL)X+LY\\
&=-LY-(YL)X+(YL)X+LY=0.
\end{split}
\tag{41}
$$

因此 $A$ 的每个坐标都具有零微分。流形的连通开子集是道路连通的：从一点沿分段坐标路径可到达的点集是开集，其补集也是开集，再用连通性即可。因此，即使 $U$ 有孔，(41) 仍使 $A$ 在整个 $U$ 上成为同一个常环境向量。并且

$$
\eta(A,X)=L,\qquad
\eta(A,A)=|dL|^2+L^2=c^2,
\tag{42}
$$

因为 $\operatorname{grad}L$ 为切向量，且 $\eta(X,X)=1$。所以每个解都满足

$$
f=c+\eta(A,X),\qquad \eta(A,A)=c^2.
\tag{43}
$$

写成 $A=(d,b)\in\mathbb R\times\mathbb R^4$，则 (22) 与 (43) 变为

$$
f=c+d\cot a+\frac{b\cdot n}{\sin a}
=\frac{c\sin a+d\cos a+b\cdot n}{\sin a},\qquad
|b|^2-d^2=c^2.
\tag{44}
$$

由于 $\sin a>0$，$f$ 为正恰好等价于 $D>0$。(24) 将 (35) 转为 (5)。零参数组给出 $f=0$，必须排除。

反过来，取满足 (6) 的常数及一个处处 $D>0$ 的开域，令 $A=(d,b)$、$L=\eta(A,X)$、$f=c+L=D/\sin a>0$。直接计算切向梯度与 Hessian，得到

$$
\operatorname{grad}L=A-LX,\qquad
\nabla^2L=-L g_0,\qquad
|dL|^2=\eta(A,A)-L^2=c^2-L^2.
\tag{45}
$$

确实，沿切向量微分 $L$，得到该切向量与 $A$ 的内积，故梯度为 $A-LX$；$\mathsf D_Y(A-LX)=-(YL)X-LY$ 的切向部分为 $-LY$，即得 Hessian。(45) 的范数公式则由 $A-LX$ 自乘得到。

使用 $P_{g_0}=g_0/2$，将 (45) 代入 (34)，得到

$$
P_h=\left(\frac12-\frac{L}{f}
-\frac{c^2-L^2}{2f^2}\right)g_0
=\frac{(f-L)^2-c^2}{2f^2}g_0=0.
\tag{46}
$$

由 (21) 得 $\operatorname{Ric}_h=0$；E.6.3 与 E.6.5 给出规定的未来光锥及 $R_h=0$。这对每个允许参数组及每个允许域都证明了充分性。

常数可以从正标度内在恢复。由 (36) 与 (38)，

$$
c=f+\tfrac14\Delta_{g_0}f,\qquad
A=\operatorname{grad}(f-c)+(f-c)X.
\tag{47}
$$

这里 $\Delta_{g_0}f=\operatorname{tr}_{g_0}\nabla^2f=4\psi$，所以按这一取迹约定，公式在洛伦兹签名下同样成立。度规通过 (35) 唯一确定 $f>0$，(47) 再确定 $c,A$，从而确定 $c,d,b$。这对任意非空开域 $U$ 证明了唯一性，无需域中包含整个时间切片。将全部系数乘以 $k>0$，会把 $h$ 改成 $k^{-2}h$；除非 $k=1$，否则就是不同的度规。同时改变所有系数的符号，在 $D\ne0$ 处虽保持平方形式的度规表达式，却交换正分母域与负分母域，不能在同一个非空 $U$ 上给出第二组正分母系数。

同一计算也分类了芽：每个正芽由 (47) 唯一确定一个参数组，该组在分母为正的地方给出延拓。由 (41) 或 (47)，沿不同路径延拓不能改变该组参数。

## E.6.7 正域、零边界及全局不存在性 {#sec-appe-cap-domains}

固定满足 (6) 的非零参数组，必有

$$
r:=|b|=\sqrt{c^2+d^2}>0,\quad e:=b/r\in S^3,
\quad F(a):=c\sin a+d\cos a,\quad s(a):=F(a)/r.
\tag{48}
$$

等价地，在施加 $U$ 上的正性要求之前，全部系数域由 $r\in(0,\infty)$、$(c/r,d/r)\in S^1$、$e\in S^3$ 唯一参数化。这给出一个标度参数和四个形状参数，不再作任何识别。$U$ 上的正性恰好要求 (49) 的严格不等式在其每一点成立。

对 $(c,d)$ 与 $(\sin a,\cos a)$ 应用 Cauchy–Schwarz，得 $-1\leq s(a)\leq1$。固定 $a$ 时，

$$
P_D\cap(S^3\times\{a\})
=\{n:e\cdot n>-s(a)\}\times\{a\}.
\tag{49}
$$

若 $-1<s(a)<1$，这是以 $e$ 为中心、半径为 $\arccos(-s(a))$ 的真开球冠。若 $s(a)=1$，则为 $S^3\setminus\{-e\}$；若 $s(a)=-1$，则为空。严格不等式同时解释这两个等号情形：$s=1$ 时不能补入整个切片，$s=-1$ 时也不能补入一个点。

等号 $s(a)=-1$ 等价于 $(\sin a,\cos a)=(-c/r,-d/r)$。在 $(0,\pi)$ 内，它恰于 $c<0$ 时出现，并且只在唯一的 $a_-$ 处成立，其中

$$
\sin a_-=-c/r,\qquad\cos a_-=-d/r.
\tag{50}
$$

若 $c\geq0$，$P_D$ 的时间投影为整个 $(0,\pi)$；若 $c<0$，则为 $(0,a_-)\cup(a_-,\pi)$。每个非空切片 (49) 道路连通且包含 $e$。具体地，切片中的点不可能是 $-e$；沿较短的大圆弧向 $e$ 移动，到 $e$ 的距离递减，故保持严格球冠不等式，穿孔球面情形也适用。这给出与 $e$ 的连接。由于 $D(e,a)=r(1+s(a))>0$，垂直线 $n=e$ 在时间投影的每个区间上保持为正。先在切片内连接，再沿此线连接，即证明每个区间的原像道路连通。道路不可能越过空时间切片。因此 $c\geq0$ 时恰有一个分支，$c<0$ 时恰有两个，没有其他分支。

零边界满足一个精确的零性恒等式。在光滑乘积度规 $\bar g$ 下，

$$
\begin{split}
|dD|_{\bar g}^2
&=-(c\cos a-d\sin a)^2+|b|^2-(b\cdot n)^2\\
&=F(a)^2-(b\cdot n)^2
=\bigl(F(a)-b\cdot n\bigr)D.
\end{split}
\tag{51}
$$

第二个等号使用 $F^2+(F')^2=c^2+d^2=r^2$。因此，在每个满足 $dD\ne0$ 的零点，隐函数定理使 $\{D=0\}$ 成为光滑超曲面，其法向量非零且为光状。这是共形背景 $\bar g$（等价地 $g_0$）下的零超曲面结论；不在零分母处计算奇异度规 $D^{-2}\bar g$。

以下公式穷尽 $M$ 内的零集及其临界点。

**$c>0$ 的情形。** 存在唯一的 $a_+\in(0,\pi)$，满足 $\sin a_+=c/r$ 和 $\cos a_+=d/r$。令 $\tau=a-a_+$、$\chi=\delta(n,-e)$，则

$$
D=r(\cos\tau-\cos\chi),\quad
P_D=\{\chi>|\tau|\},\quad \{D=0\}=\{\chi=|\tau|\}.
\tag{52}
$$

确实，$F=r\cos\tau$ 且 $b\cdot n=-r\cos\chi$。在整个 $M$ 中，$|\tau|<\pi$、$0\leq\chi\leq\pi$，所以由余弦在 $[0,\pi]$ 上严格递减，得到这些等价式。唯一临界零点是 $(n,a)=(-e,a_+)$，即顶点 $\chi=\tau=0$。在该顶点的空间正规坐标中，$D=(r/2)(\chi^2-\tau^2)+O(\chi^4+\tau^4)$，Hessian 为 $r\bar g$。除顶点外，零超曲面均由 (51) 保证为正则光状超曲面。在 $a_+$ 时刻，正域切片恰为 (49) 中的穿孔球面。

**$c<0$ 的情形。** 取 (50) 中的 $a_-$，令 $\tau=a-a_-$、$\chi=\delta(n,e)$，则

$$
D=r(\cos\chi-\cos\tau),\quad
P_D=\{\chi<|\tau|\},\quad \{D=0\}=\{\chi=|\tau|\}.
\tag{53}
$$

两个正分支恰为 $\{a<a_-,\ \chi<a_--a\}$ 和 $\{a>a_-,\ \chi<a-a_-\}$。唯一临界零点是 $(e,a_-)$。在该处 $D=(r/2)(\tau^2-\chi^2)+O(\tau^4+\chi^4)$，Hessian 为 $-r\bar g$。特别地，$a_-$ 时整个正域切片均不存在，顶点本身也不在正域中。其余零点均位于正则光状零超曲面上。

**$c=0$ 的两种符号。** (6) 强制 $d=\pm r$，故 $d$ 的零值与符号情形均已处理。$d=r$ 时令 $\chi=\delta(n,-e)$；$d=-r$ 时令 $\chi=\delta(n,e)$。相应公式分别为

$$
\begin{array}{c|c|c|c}
&D&P_D&\{D=0\}\\ \hline
d=r&r(\cos a-\cos\chi)&\chi>a&\chi=a\\
d=-r&r(\cos\chi-\cos a)&\chi<a&\chi=a .
\end{array}
\tag{54}
$$

$M$ 中每个零点均正则，因为 $\partial_aD=-d\sin a\ne0$。在闭乘积圆柱中，所显示的每个锥的顶点将位于 $a=0,\chi=0$ 与 $a=\pi,\chi=\pi$，这里两个端面均排除。前面已经证明，两种情况下的正域都只有一个分支。

这些情形穷尽临界零点：$D$ 的空间微分为 $b-(b\cdot n)n$，恰于 $n=\pm e$ 时归零。在零点处，这分别要求 $F=\mp r$，进而有 $F'=0$。Cauchy–Schwarz 的等号条件恰好给出 (50)、(52)，或在 $c=0$ 时给出 (54) 中排除的端点。(52)–(53) 的展开直接来自 $\cos x=1-x^2/2+O(x^4)$；Hessian 均为非退化洛伦兹型。因此顶点是定义函数的实际临界点，不是光滑零超曲面的正则点。

刚才列出的每个零点都属于正域的相对边界；指定某个分支时，取与该分支相接的锥翼。在正则零点，沿一个使 $dD\ne0$ 的坐标改变即可改变符号；在顶点，(52) 或 (53) 给出任意靠近的正点。(52) 只有一个外部正分支，(53) 则在两侧各有一个正翼。反过来，$P_D$ 的一个分支在 $M$ 内的边界只能含零点：若边界点满足 $D>0$，它的一个小连通正邻域会与该分支相接，使它成为内点；若 $D<0$，一个邻域会与该分支不相交。(52)–(54) 明确给出每个分支可接近的零点。

定义函数的端点极限为

$$
D(n,0)=d+b\cdot n,\qquad D(n,\pi)=-d+b\cdot n.
\tag{55}
$$

$c\ne0$ 时，$r>|d|$，所以任一极限端面上的零集都是普通非极值球面水平集。$c=0$ 时，水平集到达 (54) 中的极值极点。这些是闭乘积圆柱中的极限，没有增加球冠标签，也没有假设度规可延拓。不对 $\Omega$ 或 $D^{-1}$ 施加端点有界条件。

现在对任意 $U$ 核对最大性。其唯一参数组在包含 $U$ 的整个 $P_D$ 分支上给出光滑正度规。若原度规延拓到连通开集 $V\subset M$，仍保持相同光锥与零里奇张量，则 E.6.6 的分类在 $V$ 上给出常系数。在与 $U$ 的非空开交集上，唯一性公式 (47) 使这些系数等于原来的系数。因此 $V\subset P_D$，连通性又使它留在同一分支。这个分支本身就是完整最大连通正延拓。$U$ 在分支内的人为边界，包括孔，都可由此公式补去。$D$ 的零点是正标度的边界：分支度规满足 $h(\partial_a,\partial_a)=-D^{-2}$，沿正点趋近该零点时发散，故在固定标签流形上无法作为连续张量穿过该点延拓。这与 $R_h=0$ 一致；它不声称曲率爆破、测地完备，也不声称在改变底层流形后仍为最大延拓。

最后，没有允许标度能在整个 $M$ 上为正。对每个固定 $a$，取 $n=-e$，由 Cauchy–Schwarz 得

$$
D(-e,a)=F(a)-r\leq0.
\tag{56}
$$

严格正性也排除等号情形。因此，每个正域在每个完整时间切片上都至少缺少一点；特别地，$U=M$ 时第 2 项的度规类为空。这完成了第 2–4 项及全部域情形的论证。

若约定把空开集也算作连通域，它只有一个空度规限制，所有光锥与曲率陈述均空泛成立。不能从空数据恢复系数；上面的唯一性和非零参数组分类都明确要求 $U$ 非空。

## E.6.8 依据范围与物理解释 {#sec-appe-cap-scope}

原生重构 [@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款、[球冠定理][cap-source]、零锥代数 [@prop-null-cone-rigidity] 和[原有 de Sitter 接口](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-axiom-omega-tier2-velocity-and-de-sitter) 给出了比较模型、无重复标签与参考度规。原生重构须保留 E.6.1 的全部假设；特征秩五提供其中所需的 $\mathbb R^5$ 实现。只给参考度规或一个闵可夫斯基共形坐标片，并未回答所有正因子、任意连通真空域、参数唯一性及延拓的问题；E.6.3–E.6.7 逐步给出了这些论证。

球冠源文件中的 `cap_subset_iff` 给出 (7)，其 `cap_causal_order` 给出标签唯一性、(22) 的双射及环境点差的未来因果不等式，所有应用都要求半径严格位于 $(0,\pi)$。由曲线定义的等式 (11) 则在 E.6.2 中证明。零锥源文件中的 `eq_smul_minkowski_of_null` 对任意空间维数成立；(16) 使用维数三，单独核对 $(-+++)$ 符号、极化、光滑正性及未来定向。[球冠源文件][cap-source]与[零锥源文件][null-source]链接到固定的已发表修订。本节维持书中冻结声明引用的原有证据范围，(24)–(27) 的实际度规、曲率及里奇张量不属于 `cap_causal_order` 的形式陈述。(28)–(34) 的联络和曲率恒等式已在正文推导；整个度规与域分类是 `ARGUED` 书面论证，不新增 Lean 内核验证或一般原生分类的声明。

[已有共形紧化结论](ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-penrose-carter-compactification-and-kruskal-4d) 提供闵可夫斯基和 de Sitter 坐标片的背景；这里的穷尽分类不能由单个坐标片代替，也没有借用该结论的 Schwarzschild 条款。[§33.2](ch34-s14-lorentz-and-standard-model-octave.md#sec-ch34-lorentz-pseudoscalar-and-sm-octave) 与[§38.3](ch39-s03-spinors-and-spacetime.md) 保留额外的副向量、共轭、未来方向和时钟输入，以及欧氏旋量计算与洛伦兹动力学之间的区别；它们不是 (36) 的附加前提。[黎曼谱流形讨论](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md) 中的常曲率、各向异性及正定例子也不能把正定范数分解直接变成洛伦兹曲率论证；这里实际洛伦兹张量的结论由 (26)、(28)–(34) 得到。

原生基点或四元数表示本身不识别物理观测者或时钟。把球冠解释为物理事件、换算物理长度或时间单位、取得度规到原生结构的采集映射、识别实际非零潮汐场，以及物质、动力学与耦合，仍属于 `MODEL/OPEN`。指定背景上的代数外尔张量或候选 $T$ 也不自动成为实际度规曲率。给定的算术/RH 输入没有用于选择共形因子、场方程或物理标度。(56) 仅约束这个固定球冠共形结构，不构成对其他原生构造、其他洛伦兹几何或引力的普遍否定。本书账目保持 **4/4 模型见证、0/4 第一性原理桥梁**。

[cap-source]: https://github.com/the-omega-institute/trureturing/blob/9fd8cef1f692c3c7fa94edf43e8f6e55148532cb/D5/S3/Quantum/AURICOmega/CapCausalOrder.lean
[null-source]: https://github.com/the-omega-institute/trureturing/blob/9fd8cef1f692c3c7fa94edf43e8f6e55148532cb/D5/S0/Certificates/MinkowskiNullConeRigidity.lean

## E.6.9 规范、作用量、热力学与计算的桥接审计 {#sec-appe-spacetime-audit}

上述度规分类确定了固定球冠模型的光锥和真空标度；物理及计算推论仍须逐项核对各自的桥接条件。

第五组推导链联合审计推论 [@cor-ch32-minkowski-holonomy-and-second-law] 与第六推论 [@cor-ch32-bargmann-holonomy-and-path-product]：区分第 1 层内生射影几何相位与第 2 层时空规范纤维联络，刻画从离散巴格曼链通往平稳作用量原理 $\delta S = 0$ 的四阶条件桥梁，并锁定热力学时间箭头与计算复杂性边界：

$$
\text{双曲签名 (T3)} \;\xrightarrow{\;\text{光锥刚性}\;}\; c\,\eta_{\mu\nu}, \quad P(\mathbf{n})\text{ 贝里 }\mathrm{U}(1)\text{ (Layer 1)} \;\neq\; \{\mathcal{H}_x, U_{xy}\}_{\text{Layer 2}}, \quad \operatorname{Tr}(R_0\cdots R_n) \;\xrightarrow{\;H\text{ (H6) + 测度 (H9) + 稳相}\;}\; \delta S = 0.
$$

::: {.remark #rem-appe-spacetime-chain title="推导链五与六联合审计：闵可夫斯基光锥、内生贝里和乐对时空规范丛、平稳作用量阶梯、捏合熵增与付费比较边界（LEAN ✓、手工反例与 OPEN 前沿）"}
**五组物理与计算推论的精确桥接条件及反例。**

1. **欧氏椭圆旋转、$\mathcal{Cl}_{3,0}$ 伪标量代数负号 vs. 闵可夫斯基双曲光锥刚性（`T3` + `LEAN ✓`）**：
   如 E.1 节反例 (b) 所示，紧致欧氏签名 $t^2 + \|\mathbf{x}\|^2$ 不会产生因果光锥；虽然[§33.2](ch34-s14-lorentz-and-standard-model-octave.md#sec-ch34-lorentz-pseudoscalar-and-sm-octave) 在三维克利福德代数 $\mathcal{Cl}_{3,0}(\mathbb{R})$ 中由体积伪标量 $\mathbf{I}_3 = e_1 e_2 e_3$ 闭合内生给出代数负号 $\mathbf{I}_3^2 = -1$ 与副向量范数型 $c^2 dt^2 - d\mathbf{x}^2$（`MODEL` + `手工推导`），但将该代数二次型提升为全局双曲 $(1, d)$ 时空流形上的偏微分方程因果锥结构，仍必须显式作出 `T3` 洛伦兹因果锥分支选择；一旦选定该零锥，零光锥刚性定理 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)（`LEAN ✓`）即严格证明：任何在零光锥 $t^2 - \|\mathbf{x}\|^2 = 0$ 上归零的实二次型必然全局正比于闵可夫斯基度规。
2. **原始克利福德单纤维平坦性 vs. 第 1 层内生射影贝里和乐 vs. 第 2 层时空规范丛（Layer 1 vs. `T2` Layer 2 + `LEAN ✓`）**：
   - **原始未投影克利福德向量乘积的零曲率恒等式（`手工推导`）**：若在单一全局克利福德代数 $\mathcal{Cl}(V, q_+)$ 中将两点边传输直接取为**未经投影的单位向量乘法** $\mathrm{CMP}_{\mathrm{glob}}(a, b) = a b$（满足 $a^2 = b^2 = c^2 = \mathbf{1}$），则沿任意三点回路合成恒有

     $$
     \mathrm{CMP}_{\mathrm{glob}}(a, b)\,\mathrm{CMP}_{\mathrm{glob}}(b, c)\,\mathrm{CMP}_{\mathrm{glob}}(c, a) \;=\; (ab)(bc)(ca) \;=\; a(b^2)(c^2)a \;=\; a^2 \;=\; \mathbf{1},
     $$

     原始向量边乘积本身恒为平坦单位元。
   - **第 1 层秩一态投影的内生射影 $\mathrm{U}(1)$ 贝里—霍普夫和乐（`LEAN ✓` + `文献结果`）**：与此形成鲜明对照，一旦在第 1 层内部改用秩一纯态投影算子 $P(\mathbf{n}) = \frac{1}{2}(I_2 + \mathbf{n}\cdot\boldsymbol{\sigma})$（$\|\mathbf{n}\|=1$）刻画量子射线，冻结定理 [`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch) 与 [`explicit_qubit_orientation`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.explicit_qubit_orientation)（[@cor-ch32-bargmann-holonomy-and-path-product]，`LEAN ✓`）直接证得标准正交八分卦限三态闭环 $\operatorname{Tr}\bigl(P(\mathbf{e}_3)P(\mathbf{e}_1)P(\pm\mathbf{e}_2)\bigr) = \frac{1 \pm i}{4} \neq \mathbb{R}$！在连续霍普夫纤维丛 $S^1 \hookrightarrow S^3 \to S^2$ 上，这对应第 1 层内生的射影 $\mathrm{U}(1)$ 潘查拉特纳姆—贝里曲率 $\gamma_B \equiv -\frac{1}{2}\Omega = -\frac{3}{2}V_{\mathrm{sector}} \pmod{2\pi}$（[§29.7](ch34-s06-berry-sectors-and-path-integrals.md#sec-ch34-berry-sector-volume-and-path-integral)，`手工推导` + `文献结果`；简并 $k$ 维子空间推广为非阿贝尔 Wilczek–Zee $\mathrm{U}(k)$ 绝热和乐 `文献结果`，陪集 $G/H$ 典范联络分解见[§33.4](ch34-s16-coset-breaking-and-conservation.md#sec-ch34-coset-breaking-conservation-towers)）。
   - **第 2 层跨时空基点纤维丛与杨—米尔斯动力学桥接（`LEAN ✓` + `OPEN`）**：态空间 $S^2$ 上的内生贝里联络是态流形上的固定运动学几何，**并非**四维时空流形 $M_4$ 上随基点 $x$ 独立变化的动力学规范势 $A_\mu(x)$。要承载时空局域规范理论，仍须升入第 2 层（`H8`）引入独立时空基点纤维 $\{\mathcal{H}_x\}$ 与边联络输运 $U_{xy}$；在带命名生成树 $T$ 与非空锚集 $r \in R \subseteq V$（$|V|=n, |E|=m, |R|=k$）的有限连通有向图上，冻结定理 [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification)（`LEAN ✓`）精确证明：模去锚定上边缘子群后的规范等价类同构于 $\operatorname{Fin}(m + k - n) \to \mathrm{Circle}$，即由 **$(m + 1 - n)$ 条生成树余边基本圈和乐加上 $(k - 1)$ 个根至锚点树路径相对相位**完备分类（当单锚点 $k = 1$ 时恰化为纯基本圈和乐 $m + 1 - n$）；而赋予 $A_\mu(x)$ 杨—米尔斯场方程 $D_\mu F^{\mu\nu} = J^\nu$ 及证明 `3+1D` 非阿贝尔连续统质量间隙，连同无质量自旋-$2$ 爱因斯坦引力场方程及标准模型三代重数与连续耦合参数的第一性原理起源（见[§33.5](ch34-s24-interaction-sign-and-sagitta-composition.md#sec-ch34-interaction-sign-and-sagitta-composition)–[§33.6](ch34-s25-generations-and-quantitative-boundary.md#sec-ch34-generations-and-quantitative-boundary)、[@prob-ch34-gravity-dynamics-and-coupling] 与 [@prob-ch34-sm-generations-and-couplings]），则属于 `H9` / `T4` `OPEN` 问题。
3. **离散巴格曼外积链 vs. 连续统路径积分与平稳作用量原理 $\delta S = 0$（`LEAN ✓` + `H6`/`H9` 反例 + `文献结果`）**：
   - **单链代数恒等式与双哈密顿量有限反例（`LEAN ✓` + `手工推导`）**：第六推论中的 [`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product)（`LEAN ✓`）精确给出**单条**离散外积链的迹 $\operatorname{Tr}(R_0 \cdots R_n) = \bigl(\prod_{j=0}^{n-1}\langle\Psi_j, \Psi_{j+1}\rangle\bigr)\langle\Psi_n, \Psi_0\rangle$。但单凭运动学重叠绝不能无条件唯一决定历史传播子——在同一单比特态空间 $\mathbb{C}^2$ 上考察静态哈密顿量 $H_0 = 0$（$U_0(t) = I_2$）与进动哈密顿量 $H_1 = \hbar\omega\sigma_z$（$U_1(t) = e^{-i\omega t\sigma_z}$），从同一初态 $|+\rangle$ 出发经时间 $t$ 回到 $|+\rangle$ 的跃迁概率分别为 $|\langle + \mid U_0(t)\mid +\rangle|^2 = 1$ 与 $|\langle + \mid U_1(t)\mid +\rangle|^2 = \cos^2(\omega t)$！这直接证伪“无需 `H6` 选定哈密顿生成元 $H$ 即可由纯态空间几何导出动力学路径权重”。
   - **连续统测度正则化（`H9`）与稳相极限 $\delta S = 0$（`文献结果`）**：在选定 $H$ 并在有限时间切片间插入 $I = \sum_\alpha P_\alpha$ 后，光滑李群乘积逼近满足 [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product)（`LEAN ✓`，单步矢高 $O(1/N)$），而迈向连续时间相干态或位形空间泛函积分仍需 `H9` 连续统正则化输入（Klauder 1979 相干态 Wiener 正则化、Wiener/Kac 欧氏测度，以及 Cameron 1960 证明实时间振荡核无有界变差复测度的不可行定理；并见[§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral) 对光滑群流与费曼—伊藤 $\epsilon \sim 1/\sqrt{N}$ 粗糙路径的区分）；唯有再取大相位 / 短波渐近极限 $\hbar \to 0^+$，非驻定轨道的科纽螺线高频相消干涉才筛选出经典平稳作用量 $\delta S = 0$（`文献结果`，NIST/Olver 稳相法；驻定点未必为全局极小，且有限 $\hbar$ 下存在非零量子涨落修正）。
4. **纯幺正等熵与主动冷却降熵 vs. 保单位粗粒化热力学第二定律（`T2` Layer 2 + `LEAN ✓`）**：
   - **两个有限维反例（`手工推导`）**：(i) 孤立纯幺正演化 $\rho \mapsto U \rho U^\dagger$ 恒保持谱不变，冯·诺依曼熵增恒为零 $\Delta S_{\mathrm{vN}} = 0$（可逆无箭头）；(ii) 非保单位（non-unital）主动重置通道 $T_{\mathrm{reset}}(\rho) = |0\rangle\langle 0|$（将熵排入外部隐匿冷库，$T_{\mathrm{reset}}(I_2) = 2|0\rangle\langle 0| \neq I_2$）作用于最大混合态 $\rho_* = \frac{1}{2}I_2$ 时，令局部熵严格下降

     $$
     \Delta S_{\mathrm{vN}}(\rho_*) \;=\; S_{\mathrm{vN}}\bigl(|0\rangle\langle 0|\bigr) - S_{\mathrm{vN}}\!\left(\tfrac{1}{2}I_2\right) \;=\; 0 - \log 2 \;=\; -\log 2 \;<\; 0!
     $$

   - **Layer 2 保单位捏合桥接（`LEAN ✓`）**：热力学第二定律的单向非负性要求粗粒化映射是**保单位（双随机，即不借助外部冷库偷排熵）的正交基底记录捏合通道 $\mathcal{E}_P(I) = I$**（`T2` Layer 2），此时相干删除熵产生恒等式 [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity)（`LEAN ✓`）精确给出 $\Delta S_{\mathrm{vN}} = S(\mathcal{E}_P(\rho)) - S(\rho) = D(\rho \,\|\, \mathcal{E}_P(\rho)) \ge 0$（关于有限窗口预测充分统计蒸馏与全宇宙共享时间箭头的低熵过去假设及 $\Lambda_{\mathrm{cos}}$ 反循环边界，见[§34.10](ch34-s22-memory-renormalization-and-learning.md#sec-ch34-memory-renormalization-and-learning)–[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md#sec-ch34-cosmological-arrow-and-horizon-floor) 与 [@prob-ch34-past-hypothesis-and-cosmological-constant]）。
5. **可逆付费名字比较、球极神谕相对化 vs. 计算复杂性开放前沿（`LEAN ✓` + `文献结果` + `OPEN`）**：
   在离散计算底层，二进名字可逆付费比较定理 [`name_compare_run`](lean:D5/S0/Computability/BinaryNameComparison.name_compare_run)（`LEAN ✓`）证明：对任意二进字 $a, b$，可逆状态机 `compareMachine` 在至多 **$2(|a| + |b|) + 4$** 步内（当等长 $|a| = |b| = \ell$ 时上界为 $4\ell + 4$ 步）完成相等性判别并完美复原输入纸带 $a, b$ 与上下文栈。进一步地，[§36.7–§36.8](ch38-s06-uncompleted-horizon.md#sec-ch38-uncompleted-horizon-godel-pnp) 结合北极球极盲点对偶 $\Pi_N : S^D\setminus\{N\}\xrightarrow{\sim}\mathbb{R}^D$（示意图景，`MODEL`，与 BGS 定理没有数学联系）与贝克—吉尔—索洛维（Baker–Gill–Solovay 1975，`文献结果`）神谕相对化定理（存在神谕 $A, B$ 使 $\mathrm{P}^A = \mathrm{NP}^A$ 而 $\mathrm{P}^B \neq \mathrm{NP}^B$）揭示了纯黑盒相对化对角线技术无法裁决标准复杂性分离的根源；因此无神谕标准图灵机猜想 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$（[@prob-ch38-unrelativized-p-vs-np-and-independence]）在此严格标定为 `T4` / `H9` 红色 `OPEN` 前沿。
:::
