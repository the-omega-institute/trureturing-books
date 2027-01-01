# Clairaut 同钟输运的精度与可观测代价

同一份逐步时钟记录可以对应不同的最短输运代价。即使观测只记录一个经向单位向量，两套等时方向菜单在同一目标处仍可给出不同代价。设 $h$ 为单次比较的转角。对任意固定的 $b>0$，完整 Spin 群上的离散代价在端点误差 $\exp(-b h^{-1/6})$ 下仍然收敛。局部计数同时给出一致收敛的必要条件。沿用冻结的零点相位选取器，经向读数的首阶反演放大倍数在严格相位带上呈倒数尾部。

[反射短路线的几何](appendix-g-reflected-route-transport.md)固定了出发标架。[控制距离的完整构造](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/zh/appendix-g-clairaut-control-distance.md)给出了收缩字母表、两套方向菜单和相位带的几何前提。以下用 [C] 指该固定版本。

## 实际比较与物理代价

沿用 [C, §1、式 (11)] 的反射路线、剖面 $f$、腰半径 $r$ 和端点水平 $u_0$。设 $m\geq2$、$n=m+1$、$G=\operatorname{Spin}(n)$，并记覆叠为 $\pi:G\to\operatorname{SO}(n)$。严格动量和分割满足 $0<p<r$、$0<u_1<u_0$、$p<f(u_1)<\sqrt2p$。预先固定共同的正前缀角长 $L$、球面参数和横向标架，以及仿射张成 $X^\perp\cap T_qS^m$ 的有限方向菜单 $\mathcal Y=\{Y_1,\ldots,Y_k\}$。这些数据先于尺度 $D$、目标和容差选定。记

$$
 c=\frac{\log5}{\log(3/2)},\qquad
 \beta=\frac1{4c}=\frac{\log(3/2)}{4\log5}.
$$

保留共同出发配准和从单位元连续得到的实际比较提升。双不变黎曼距离 $d_G$ 的范数为

$$
 |Z|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2).
 \tag{1}
$$

角度采用正交平面转角，Spin 提升中的三角函数使用半角。充分小的 $D>0$ 下，实际字母与凸包为

$$
 s_j(D)=\exp(hB_j(D)),\quad h=\theta(D)>0,\quad |B_j(D)|=1,
 \qquad \mathcal C_D=\operatorname{conv}\{\pm B_j(D)\},
 \tag{2}
$$

$d_D$ 是 $\dot g=B(t)g$、$B(t)\in\mathcal C_D$ 的最短控制时间，$d_0$ 使用极限凸包。$\ell_\epsilon(D,g)$ 是最短整槽字长，允许字母 $1,s_1(D)^{\pm1},\ldots,s_k(D)^{\pm1}$，按时间顺序积成 $a_N\cdots a_1$，终点在目标的 $d_G$ 距离 $\epsilon$ 内。中性槽计入字长，允许空字。实际槽长是 $2S$，因此最短物理耗时 $\mathsf T_\epsilon$ 满足

$$
 H_\epsilon(D,g)=h\ell_\epsilon(D,g)
   =\frac{h}{2S(D,L;p,u_1)}\mathsf T_\epsilon(D,g).
 \tag{3}
$$

::: {.theorem #thm-ou-clairaut-fine-tolerance title="实际比较字母的精细容差" status="written-proof" proof="pf-ou-clairaut-fine-tolerance" source="Theorem 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4743"}

在上述固定数据下，存在与 $g,D,\epsilon$ 无关的 $D_*,\epsilon_*,C>0$。当 $0<D<D_*$、$0<\epsilon\le\epsilon_*$ 时有 $h<1$，每个 $g\in G$ 的整槽字长均有限，且

$$
\begin{split}
 d_D(1,g)-C\sqrt\epsilon
 &\leq H_\epsilon(D,g)\\
 &\leq d_D(1,g)+2h+
 C h^{1/4}\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^c.
\end{split}
\tag{4}
$$

相对于极限控制距离，上下误差分别为

$$
\begin{split}
 d_0(1,g)-C(\sqrt D+\sqrt\epsilon)
 &\leq H_\epsilon(D,g)\\
 &\leq d_0(1,g)+C\sqrt D+2h+
 C h^{1/4}\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^c.
\end{split}
\tag{5}
$$

对 [C] 覆盖的任一固定严格紧族，菜单固定且采用同一横向坐标，前缀固定、严格为正且容许时，常数可以统一选择。仿射秩和严格几何边界的固定裕度是统一性的条件。

对单一固定几何，一个充分的联合趋零条件是

$$
 D\downarrow0,\qquad \epsilon(D)\downarrow0,\qquad
 h^{1/4}\left(1+\frac{\log(1/\epsilon(D))}{\log(1/h)}\right)^c\longrightarrow0.
 \tag{6}
$$

最后一项等价于

$$
 \log(1/\epsilon(D))=o\!\left(h^{-\beta}\log(1/h)\right).
 \tag{7}
$$

此时 $H_{\epsilon(D)}(D,g)$ 对 $g$ 一致趋于 $d_0(1,g)$。若固定 $b>0$、$0<\alpha\le\beta$，且 $\epsilon(D)\to0$ 并满足 $\epsilon(D)\ge\exp(-b h^{-\alpha})$，则该条件成立。$\alpha<\beta$ 时，式 (5) 的附加上误差为

$$
 O\!\left(h^{1/4}+
      h^{1/4-\alpha c}(\log(1/h))^{-c}\right);
 \tag{8}
$$

临界值 $\alpha=\beta$ 时，该误差为 $O(h^{1/4}+(\log(1/h))^{-c})=o(1)$。这些推论的常数可依赖固定的 $b,\alpha$。

对指标为 $\lambda$ 的严格紧族，允许与目标无关的容差 $\epsilon(D,\lambda)$。若

$$
 \sup_\lambda\epsilon(D,\lambda)\to0,\qquad
 \sup_\lambda h_{D,\lambda}^{1/4}
 \left(1+\frac{\log(1/\epsilon(D,\lambda))}
                 {\log(1/h_{D,\lambda})}\right)^c\to0.
 \tag{9}
$$

则式 (5) 的绝对误差对 $\lambda,g$ 一致趋零。每组参数使用自身的 $d_0,h,S$。$h\asymp D^2$ 的一致性使以各自步角表示的次指数容差可以统一使用。
:::

::: {.proof #pf-ou-clairaut-fine-tolerance}

### 冻结输入及其用途

由 [C]，缩小尺度上界后，存在统一的常数 $a\ge1$ 和 $C_0,T_*,r_0>0$，使

$$
\begin{gathered}
 h=\kappa D^2+O(D^3),\quad \kappa>0,\qquad
 \max_j|B_j(D)-B_j(0)|\leq C_0D,\\
 \rho_*B_{\mathfrak h_D}\subset\mathcal C_D\subset B_{\mathfrak h_D},
 \quad \rho_*>0,\qquad
 \sup_{x,y}d_D(x,y)\leq T_*,\\
 d_D(x,y)\leq C_0\sqrt{d_G(x,y)}
       \quad(d_G(x,y)<r_0),\qquad
 \sup_g|d_D(1,g)-d_0(1,g)|\leq C_0\sqrt D.
\end{gathered}
\tag{13}
$$

其中 $\mathfrak h_D$ 是实际配准后的星形子空间，适用的陈述也覆盖 $D=0$。几何展开和正内接半径见 [C, (14)–(20)]，完整 Spin 群的直径见 (25)–(26)，局部校正见 (21)–(24)，成对控制的距离比较见 (37)。

[C, (28)–(35)] 对每个 $u\in G$ 构造当前字母表的整槽字 $P_D(u)$。取 $a\ge C_{\rm round}$，于是

$$
 d_G(P_D(u),u)\leq ah,\qquad
 h\,\operatorname{len}P_D(u)\leq d_D(1,u)+2h.
 \tag{14}
$$

这一估计允许目标依赖 $D$。其做法是在左乘 Clifford 代数的忠实正交表示中，对当前顶点的累积取整误差积分，因而保留两个 Spin 提升。

若整槽字 $W$ 的终点距 $g$ 不超过 $\epsilon<r_0$，其对应的连续控制时长为 $h\operatorname{len}W$。末端补上式 (13) 的局部校正得到

$$
 d_D(1,g)\leq h\operatorname{len}W+C_0\sqrt\epsilon.
 \tag{15}
$$

式 (15) 对任意该范围内的 $\epsilon$ 成立。先在当前系统中完成精确到所需误差的比较，再用式 (13) 与极限系统对照，因而 $O(D)$ 的生成元变动无需小于端点容差。

### 完整李代数中的有界平衡交换子

对 $n\ge3$，任一 $Z\in\mathfrak{spin}(n)$ 都可写为

$$
 [X,Y]=Z,\qquad |X|,|Y|\leq C_n\sqrt{|Z|}.
 \tag{16}
$$

$Z=0$ 时取 $X=Y=0$。通过 $d\pi$ 等距识别实反对称矩阵，按 [C, (14)] 记 $E_{ij}=e_i\wedge e_j$。实反对称标准型给出 $Q\in\operatorname{SO}(n)$，使

$$
 Z'=Q^{-1}ZQ\in\operatorname{span}
       \{E_{12},E_{34},\ldots,E_{2r-1,2r}\},\qquad r=\lfloor n/2\rfloor.
$$

若标准型的正交基方向为负，翻转其中一根基向量并翻转相应系数即可。偶数维 $n=2r\ge4$ 时，另取互不交叠的配对 $(2,3),(4,5),\ldots,(2r-2,2r-1),(2r,1)$。奇数维 $n=2r+1$ 时取 $(2,3),(4,5),\ldots,(2r,2r+1)$，坐标 $1$ 留空。第二组不含第一组中的任何一对。

令 $A$ 是第二组各平面旋转之和，系数为互异的 $1,\ldots,r$。复特征值为互异的 $\pm i,\ldots,\pm ri$，奇数维还有一个零特征值。与 $A$ 对易的实反对称矩阵保持各对应实平面，在每个平面上为一个旋转生成元，在剩余的实直线上为零。于是其中心化子 $\mathfrak z(A)$ 恰由第二组平面张成，且 $Z'\perp\mathfrak z(A)$。

迹内积下 $\operatorname{ad}A$ 反自伴，像是 $\mathfrak z(A)^\perp$，并在该补空间上有界可逆。令 $[A,V]=Z'$，其中 $V\in\mathfrak z(A)^\perp$，则 $|V|\le C_n|Z|$。当 $z=|Z|>0$ 时取

$$
 X=\sqrt z\,QAQ^{-1},\qquad
 Y=z^{-1/2}QVQ^{-1}.
$$

于是得到式 (16)。覆叠的微分保持括号，$Q$ 的任一 Spin 提升都给出所需的共轭。这是 [MN, Theorem B、Corollary C、Lemma 2.3] 中正交 Cartan 子代数与交换子像在实反对称矩阵上的一个定量实例。

再取仅依赖固定群和度量的 $\delta_*,K_0,A>0$。若 $d_G(e,1)\le\delta\le\delta_*$，存在 $a_e,b_e$ 满足

$$
 d_G(a_e,1),d_G(b_e,1)\leq A\sqrt\delta,\qquad
 d_G([a_e,b_e],e)\leq K_0\delta^{3/2}.
 \tag{17}
$$

交换子约定为 $[a,b]=aba^{-1}b^{-1}$。如果 $\widetilde a,\widetilde b$ 分别在 $a_e,b_e$ 的 $\delta$ 距离内，则统一增大常数可得到

$$
 d_G([\widetilde a,\widetilde b],e)\leq K_0'\delta^{3/2}
 \tag{18}
$$

在完整 Spin 群的单位元指数坐标中，$Z=\log e$ 满足 $|Z|=d_G(e,1)$。用式 (16) 并取 $a_e=\exp X,b_e=\exp Y$。忠实矩阵表示中的乘积对数在坐标轴上消失，指数级数相乘给出二次项 $XY-YX$，余下各项含两个变量且次数至少为三。在较小邻域中绝对收敛，从而

$$
 \log(e^Xe^Ye^{-X}e^{-Y})=[X,Y]
       +O\bigl(|X||Y|(|X|+|Y|)\bigr).
 \tag{19}
$$

忠实表示的微分单射，故同一估计传回李代数。指数映射在此邻域内 Lipschitz，结合式 (16) 即得式 (17)。

式 (18) 用到精确逆元的抵消。伴随表示光滑，有 $\|I-\operatorname{Ad}_z\|\le C d_G(z,1)$。取 $a(t)=\exp(tE)a$，则 $[a(t),b]$ 的右对数速度为 $E-\operatorname{Ad}_{a(t)ba(t)^{-1}}E$，大小不超过 $Cd_G(b,1)|E|$。固定 $a$ 并取 $b(t)=\exp(tF)b$，速度为 $\operatorname{Ad}_aF-\operatorname{Ad}_{[a,b(t)]}F$，由于 $d_G(a,[a,b(t)])=d_G(a,1)$，大小不超过 $Cd_G(a,1)|F|$。分别沿两条短对数路径积分。如果两个因子的误差至多为 $\delta$，有

$$
 d_G([\widetilde a,\widetilde b],[a,b])
 \leq C\delta\bigl(d_G(a,1)+d_G(b,1)+\delta\bigr)
 \tag{20}
$$

代入式 (17) 并用三角不等式得到式 (18)。这些对数都在完整 Spin 的单位元处取得。哪怕目标在另一个提升附近，两个近端点之间的余差仍在这个坐标邻域内。

### 局部起始字、首次校正与字长递推

固定 $K\ge1$ 以统一控制式 (18)，设

$$
 \delta_0=ah,\qquad \delta_{r+1}=K\delta_r^{3/2}.
 \tag{21}
$$

取 $h$ 充分小，使 $K^2ah<1$、$\delta_0<\delta_*$。这样 $\delta_r$ 单调趋零。取固定 $R\ge\max\{1,A\sqrt a\}$ 并令 $U_h=\{u:d_G(u,1)\le R\sqrt h\}$，再使 $U_h$ 落在式 (13) 的局部邻域且 $ah\le R\sqrt h$。对 $u\in U_h$，式 (14) 中的实际整槽字满足

$$
 d_G(P_D(u),u)\leq\delta_0,\qquad
 h\operatorname{len}P_D(u)
 \leq C_0\sqrt{R\sqrt h}+2h\leq L_0,
 \quad L_0=C_1h^{1/4}.
 \tag{22}
$$

因此局部起始代价由小目标的控制时长给定，在收缩字母表上仍可统一估计。

构造 $Q_r(u)$，使其误差至多为 $\delta_r$，重标度字长至多为 $L_0 5^r$。令 $Q_0=P_D$。令 $e=uQ_{r-1}(u)^{-1}$。其距离至多为 $\delta_{r-1}$。式 (17) 的两个因子还在 $U_h$，因为 $A\sqrt{\delta_{r-1}}\le A\sqrt{ah}\le R\sqrt h$。定义

$$
 Q_r(u)=
 [Q_{r-1}(a_e),Q_{r-1}(b_e)]\,Q_{r-1}(u).
 \tag{23}
$$

右不变性和式 (18) 给出误差 $\delta_r$。两个因子都以原字和精确逆字各用一次，所以

$$
 L_r\leq L_{r-1}+2L_{r-1}+2L_{r-1}=5L_{r-1}.
 \tag{24}
$$

逆字通过倒序并逐字取逆得到，各积按式 (2)–(3) 的时间约定执行。在整个递推中保持同一个 $D$、同一套方向和整槽长度。

对一般目标 $g$，起始字 $V_0=P_D(g)$ 的代价至多为 $d_D(1,g)+2h$。以 $e=gV_{r-1}^{-1}$ 取式 (17) 中的因子，并令

$$
 V_r=[Q_{r-1}(a_e),Q_{r-1}(b_e)]V_{r-1}.
 \tag{25}
$$

误差仍至多为 $\delta_r$，而总费用满足

$$
 h\operatorname{len}V_r
 \leq d_D(1,g)+2h+4L_0\sum_{j=0}^{r-1}5^j
 =d_D(1,g)+2h+L_0(5^r-1).
 \tag{26}
$$

第一次校正因此把误差压到 $O(h^{3/2})$，仅增加 $O(h^{1/4})$ 的重标度代价。它由半径 $O(\sqrt h)$ 的因子目标和式 (22) 的实际整槽起始字完成。后续各层使用同样的字母表。这里给出存在性和代价界，近控制时长的起始字如何高效搜索仍是另一个问题。

### 精度、临界指数与下界

式 (21) 有精确解

$$
 L_h=\log\frac1{K^2ah}>0,
 \qquad
 \delta_r=K^{-2}\exp\bigl(-(3/2)^r L_h\bigr),
 \tag{27}
$$

令 $r$ 为使 $\delta_r\le\epsilon$ 的最小非负整数。它对任意正的 $\epsilon$ 均有限。若 $r\ge1$，最小性给出

$$
 (3/2)^{r-1}<\frac{\log(1/(K^2\epsilon))}{L_h},\qquad
 5^r<5\left(\frac{\log(1/(K^2\epsilon))}{L_h}\right)^c.
 \tag{28}
$$

当 $h$ 充分小时，$L_h\ge \tfrac12\log(1/h)$。若 $r=0$，则 $5^r=1$。两种情形均得

$$
 5^r\leq C\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^c.
 \tag{29}
$$

式 (26) 和 (29) 给出式 (4) 的上界。既已存在有限可行字，最小字长由非负整数的良序性取得，式 (15) 给出下界。单位元用空字达到。式 (13) 将结果转换为式 (5)，再对目标或参数和目标同时取上确界即得式 (6)、(9)。

对式 (6) 的最后一项取 $c$ 次方根，得到 $h^\beta(1+\log(1/\epsilon)/\log(1/h))\to0$，与式 (7) 等价。若 $\log(1/\epsilon)\le b h^{-\alpha}$，由 $(1+x)^c\le C_c(1+x^c)$ 得到式 (8)。临界指数 $\alpha=\beta$ 时，幂次因子为 $1$，而 $(\log(1/h))^{-c}$ 仍趋于零。其余误差由 $D\to0$、$h\asymp D^2$ 和 $\epsilon\to0$ 消去。

上述递推常数只依赖固定维数及式 (13)–(14) 的统一常数，因此每个覆盖的严格紧族相应的 $a,R,C_1,K$ 可以一次选定。字母本身趋于单位元时，原始槽数变长的影响已由式 (22)、(26) 计入。

式 (3) 对每个 $D$ 都是精确换算。正前缀给出 $S(D,L;p,u_1)\to S_{\rm pre}>0$，见 [C, (39)]。故在式 (6) 中，对固定非单位目标有 $\mathsf T_\epsilon(D,g)\sim(2S_{\rm pre}/h)d_0(1,g)$。这也包括正交目标的两个提升。
:::

::: {.theorem #thm-ou-clairaut-tolerance-obstruction title="代价一致收敛的必要精度条件" status="written-proof" proof="pf-ou-clairaut-tolerance-obstruction" source="Theorem 2" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4744"}

沿用前面的数据，令 $q_G=\dim G=n(n-1)/2$、$M=2k+1$，并设

$$
 \Delta(D,\epsilon)=
   \sup_{g\in G}\bigl(H_\epsilon(D,g)-d_0(1,g)\bigr)\in[0,+\infty].
$$

对充分小的 $D,\epsilon>0$，存在独立于二者的常数 $C$，使

$$
 \Delta(D,\epsilon)\ \geq\
 \frac{q_G}{\log M}\,h\log(1/\epsilon)
 -\frac{2q_G}{\log M}\,h\log(1/h)-Ch.
 \tag{10}
$$

因此，对所有目标一致收敛至少要求

$$
 h\log(1/\epsilon(D))\longrightarrow0.
 \tag{11}
$$

特别地，任取固定 $b>0$，若 $\epsilon(D)=\exp(-b/h)$，则

$$
 \liminf_{D\downarrow0}\sup_g
     |H_\epsilon(D,g)-d_0(1,g)|
 \ \geq\ \frac{q_G b}{\log(2k+1)}>0.
 \tag{12}
$$

若 $h\log(1/\epsilon)\to+\infty$，式 (10) 中的上确界误差发散。上述常数在同样的严格紧族中可以统一。式 (7) 和式 (11) 分别给出可达的充分范围和必须满足的必要范围，两者之间仍有间隙。
:::

::: {.proof #pf-ou-clairaut-tolerance-obstruction}

### 局部体积与字数约束

记 $\mu_G$ 为归一化 Haar 测度。单位元处黎曼法坐标中的密度光滑且为正，双不变度量把这一估计送到每个球心，故存在 $c_G,C_G,r_G>0$，使

$$
 c_G r^{q_G}\leq\mu(B_G(x,r))\leq C_G r^{q_G}
       \quad(0<r<r_G).
 \tag{30}
$$

式 (30) 中的 $\mu$ 指这里的 $\mu_G$。由式 (13) 在 $D=0$ 的局部界，

$$
 K_h:=\{g:d_0(1,g)\leq h\}
   \supset B_G(1,(h/C_0)^2),\qquad
 \mu(K_h)\geq c h^{2q_G}.
 \tag{31}
$$

若 $\Delta=+\infty$，式 (10) 自动成立。否则空字达到单位元，故 $\Delta\ge0$。$K_h$ 内每个目标均可由长度至多 $N=\lfloor(h+\Delta)/h\rfloor$ 的字逼近。用中性槽补齐短字后，至多有 $M^N$ 个终点。以这些终点为球心的半径 $\epsilon$ 黎曼球覆盖 $K_h$，从而

$$
 c h^{2q_G}\leq C_G\epsilon^{q_G}M^N
            \leq C_G\epsilon^{q_G}M^{1+\Delta/h}.
 \tag{32}
$$

取对数再乘 $h/\log M$ 即得式 (10)。一致收敛给出 $\Delta\to0$，而 $h\log(1/h)\to0$，所以式 (11) 成立。代入 $\epsilon=\exp(-b/h)$ 得式 (12)，发散情形同理。式 (31) 在前述紧族内统一，故本论证所需常数也统一。

用小控制球 $K_h$ 是为了涵盖每个正的 $b$。仅用全群直径的字数估计 [C, (40)] 会留下任意小正 $b$ 的可能性。这里粗略体积下界 $h^{2q_G}$ 已足以得出一致误差的正下界。
:::

## 等槽 Clairaut 输运的二次对数精度界

设 $h$ 是一次比较的转角。对任意固定的 $b>0$，实际等槽 Clairaut 字母所对应的物理最短时间极限在端点误差 $\exp(-b h^{-1/6})$ 下仍然成立。证明限制在每对比较方向所张成的精确 Spin(3) 子群内。三阶嵌套交换子词给出两个夹角有正下界的初始小步方向，再用随 $h$ 缩小的共轭元生成更细尺度的小步，代价只含精度对数的二次因子。

小步递推以及分别选取目标和共轭元的精度尺度，沿用 [K，第 4.2–4.3 节] 的方法。这里的字母表随 $D$ 变化，共轭元随 $h$ 缩小。

::: {.theorem #thm-ou-clairaut-quadratic-log-precision title="实际比较字母的二次对数精度界" status="written-proof" proof="pf-ou-clairaut-quadratic-log-precision" source="Theorem 3" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4751"}
沿用 C 的严格可容许几何、固定正长度前缀、连续配准的 Spin 提升及固定的张成菜单。令 $G=\operatorname{Spin}(m+1)$，$m\ge2$，度量采用 C 的式 (1)。记 $d_D$ 和 $d_0$ 为实际与极限带符号控制凸包的连续最短时间。令 $h=\theta(D)$，并以 $H_\epsilon(D,g)=h\ell_\epsilon(D,g)$ 表示到目标 $g$ 的端点误差不超过 $\epsilon$ 时，实际整槽数的最小归一化值。存在 $D_*,\epsilon_*,C>0$，使得对 $0<D<D_*$、$0<\epsilon<\epsilon_*$ 及任意 $g\in G$，都有

$$
 d_D(1,g)-C\sqrt\epsilon\ \le H_\epsilon(D,g)\ \le
 d_D(1,g)+2h+C h^{1/3}\left(1+\frac{\log(1/\epsilon)}{\log(1/h)}\right)^2.
 \tag{Q1}
$$

在 [C] 和精细容差定理所用的同一个固定严格可容许紧族内，常数可以统一选取。把 $d_D$ 换为 $d_0$ 时，上界与下界各增加大小为 $C\sqrt D$ 的误差。于是，当 $\epsilon(D)\downarrow0$ 时，以下条件足以保证对目标一致收敛到 $d_0$：

$$
 \log(1/\epsilon(D))=o\!\left(h^{-1/6}\log(1/h)\right).
 \tag{Q2}
$$

特别地，给定固定的 $b>0$ 和 $0<\alpha\le 1/6$，可取 $\epsilon(D)=\exp(-b h^{-\alpha})$。在等号端点，附加校正项为 $O(h^{1/3}+\log(1/h)^{-2})$。由 [C，式 (15)]，$h\asymp D^2$，故对任意固定的 $b>0$，也可取 $\epsilon(D)=\exp(-bD^{-1/3})$。前面的精细容差定理给出的对应指数为 $\log(3/2)/(4\log 5)$。式 (Q2) 适用于同一组物理比较，也可用于 C 第 7 节中任一固定的保留相位族。局部体积下界给出的必要条件 $h\log(1/\epsilon)\to0$ 仍然成立。

对固定的紧族，若 $\sup_\lambda\epsilon(D,\lambda)\to0$ 且 $\sup_\lambda h_{D,\lambda}^{1/3}(1+\log(1/\epsilon(D,\lambda))/\log(1/h_{D,\lambda}))^2\to0$，则上述收敛在该族和全部目标上一致。
:::

::: {.proof #pf-ou-clairaut-quadratic-log-precision}

### 精确的三维子群与粗网

在配准后的正交标架中，由 C 的式 (16)，每个 $d\pi B_j(D)$ 都是单位斜对称旋转 $w\wedge v_j$。选取 $m$ 个指标，使对应的 $v_j(D)$ 在 $D$ 充分小时构成 $w^\perp$ 的基。只需从固定菜单中选一次仿射无关子集。C 式 (18) 的增广坐标映射以及式 (19) 在紧族上的正下界，使这个基及其逆的范数都有统一上界。对所选字母中的任意一对 $i<j$，两个字母生成的群精确包含在 $\operatorname{span}(w,v_i,v_j)$ 所对应的嵌入 Spin(3) 内。两个单位生成元轴的夹角与 $0$、$\pi$ 都保持统一的正距离。在子群的继承度量下，互相垂直的单位轴 $A,B$ 满足 $[A,[B,A]]=B$。用平面旋转矩阵的正交归一基，或用带三角半角的四元数提升，都可以验证这个归一化。

先在一个这样的子群内工作。记 $T=\log(1/h)$、$\rho=h^{2/3}$。两轴的带符号凸包在其平面内含有半径统一为正的圆盘。C 第 3–4 节的局部控制界和累积整槽舍入可用于这个三维双轴星形分布。因此，对任意固定的 $R$，到单位元的黎曼距离至多为 $R\rho$ 的元素，都有一个实际双字母词逼近，误差至多为 $a h$，归一化长度为 $O(\sqrt\rho)=O(h^{1/3})$。常数可依赖 $R$ 及夹角下界。这同样给出下文所有半径至多为 $C\rho$ 的共轭元的逼近。

下文用到的两个交换子估计可在固定小坐标邻域内对群乘积微分得到。共轭元由 $V$ 变为 $\widehat V$ 时，$\exp(sA)$ 的共轭变化为 $O(|s|\,d(V,\widehat V))$，因为伴随作用施加在 $sA$ 上。固定半径为 $O(s)$ 的第一因子后，交换子对位于单位元邻域内的第二因子的 Lipschitz 常数为 $O(s)$。对于后一估计，如式 (20)，右对数导数是两个伴随映射之差，其自变量由双不变性相距 $d(1,\exp(sA))$。即使 $s$ 任意小，这些估计也一致成立。

### 每个尺度上的两条小步

任取固定常数 $C_0>0$。对每个 $t\ge T/3-C_0$，构造两个实际双字母词，使两个李对数的范数都在 $[c_*e^{-t},C_*e^{-t}]$ 内，其中 $c_*,C_*>0$ 固定。两轴夹角与 $0$、$\pi$ 都保持正距离。可令比较常数及夹角裕量独立于 $C_0$，而 $h$ 的截止值及代价常数可依赖于 $C_0$。每个词的归一化长度满足

$$
 S(t)\le C h^{1/3}(1+t/T)^2.
 \tag{Q3}
$$

当 $T/3-C_0\le t\le T$ 时，对每个原字母取 $\lceil e^{-t}/h\rceil$ 次幂。幂次转角的间距为 $h\le e^{-t}$，两轴仍是原轴，任一词的归一化长度至多为 $2e^{-t}=O(h^{1/3})$。

当 $T<t\le 8T/3$ 时，令 $s=h\lceil e^{-t/3}/h\rceil$，并令 $P_1,P_2$ 为分别绕原轴 $A_1,A_2$ 的对应幂。由于 $h/e^{-t/3}$ 至多为 $h^{1/9}$，$s$ 与 $e^{-t/3}$ 一致同阶。取两个词 $[P_i,[P_1,P_2]]$。两次使用式 (19)，得其李对数为 $s^3[A_i,[A_1,A_2]]+O(s^4)$。两个首项向量的范数均为 $|[A_1,A_2]|$，具有统一正下界。在原轴张成的平面内，右取李括号的自变量固定为公共法向量 $[A_1,A_2]$，所得映射是等距映射乘同一尺度，故两个首项保留原来的夹角裕量。每个词包含固定数量的 $P_i^{\pm1}$，归一化长度为 $O(s)=O(h^{1/3})$。

选取 $c_*,C_*$ 覆盖两个初始区间及相对大小区间 $[1,2]$。当 $t>8T/3$ 时，令 $u=(t-2T/3)/2>T$，取此前在 $u$ 处构造的第一个词。写成 $Q=\exp(sA)$，其中 $|A|=1$、$s\in[c_* e^{-u},C_*e^{-u}]$。选两个相互垂直的单位向量 $B_1,B_2\perp A$。对任一 $B=B_i$，令

$$
 \gamma=\frac{3e^{-t}}{2s^2},\qquad V=\exp(\gamma B),\qquad
 Z=[Q,VQV^{-1}].
 \tag{Q4}
$$

由 $e^{-2u}=e^{-t}/\rho$，$\gamma$ 介于 $\rho$ 的两个固定正倍数之间，且 $s^2\gamma=3e^{-t}/2$。

在 $(s,\gamma)=(0,0)$ 的邻域内，对每个固定的 $\gamma$，$Z$ 的李对数关于 $s$ 的展开没有常数项和线性项。当 $\gamma=0$ 时它恒为零。关于 $s$ 两次、关于 $\gamma$ 一次使用 Taylor 积分余项，可以提取因子 $s^2\gamma$。除去这些因子后，在 $(0,0)$ 的值是 $[A,[B,A]]=B$。在正交归一轴对组成的紧集上，余项一致有界。因此

$$
 \log Z=s^2\gamma\big(B+O(s+\gamma)\big).
 \tag{Q5}
$$

双轴粗网给出距离 $V$ 为 $O(h)$ 的词 $\widehat V$，代价为 $O(h^{1/3})$。上述双轴估计中的两个 Lipschitz 界说明，两个交换子李对数相差 $O(s^2h)$。相对于 $s^2\gamma$，误差为 $O(h/\rho)=O(h^{1/3})$。所以当 $h$ 充分小时，每个所得词的李对数范数均在 $[e^{-t},2e^{-t}]$ 内，且其轴一致趋近于 $B_i$。每一层的两个方向都与同一个精确输入轴垂直并相互正交，故每一层都保持夹角裕量。

每个输出词包含四个 $Q$ 或 $Q^{-1}$，以及四个 $\widehat V$ 或 $\widehat V^{-1}$。在初始区间 $t\le8T/3$ 以外，归一化长度满足 $S(t)\le4 S(u)+C h^{1/3}$。递推中 $u+2T/3=(t+2T/3)/2$。迭代到初始区间，长度增长至多为 $(1+t/T)^2$ 的常数倍，从而得到式 (Q3)。

### 用小共轭元对准局部余差

取同一尺度 $s$ 上的两个词 $Q_i=\exp(s_i A_i)$，使 $s_i/s\in[c_*,C_*]$，两条单位轴的夹角具有统一裕量。考察映射

$$
 F(X_1,X_2)=s^{-1}\log\!\left([\exp X_1,Q_1][\exp X_2,Q_2]\right)
$$

该映射可以光滑延拓到 $s=0$，且在一个固定的小输入球上，一阶和二阶导数都有统一上界。把 $s_i/s$ 视为取值于固定正紧区间的独立参数。对数在 $s=0$ 处为零，除以 $s$ 后可用它关于 $s$ 的导数积分表示。映射在输入 $(X_1,X_2)$ 的原点处的导数为

$$
 DF(0)(X_1,X_2)=s^{-1}\sum_{i=1}^2(I-\operatorname{Ad}_{Q_i})X_i.
$$

在 $s=0$ 时，求和项为 $-(s_i/s)[A_i,X_i]$，像空间为两个不同的平面 $A_i^\perp$。由夹角裕量及归一化输入的紧性，可以选取范数一致有界的右逆，这对所有充分小的 $s>0$ 也成立。将映射与这个右逆复合，得到三维李代数上的映射，其在零点的导数是恒等映射，二阶导数有统一上界。在一个固定的小球上，导数与恒等映射之差至多为 $1/2$。当 $|z|\le r/2$ 时，不动点映射 $Y\mapsto z-(F(JY)-Y)$ 将球 $|Y|\le r$ 映入自身，并且是压缩映射。取 $r=\rho$。于是，每个距离单位元至多为 $c_0s\rho$ 的余差都能精确写成 $[g_1,Q_1][g_2,Q_2]$，其中 $d(g_i,1)\le C_1\rho$。分别将 $g_i$ 逼近到误差 $\eta$ 以内时，由上述双轴估计及双不变性，乘积的变化至多为 $C_2s\eta$。两个常数均与 $s$、$h$ 无关。

### 局部逼近的二次对数代价

取固定的 $R$，使局部定向中的精确共轭元都落入该半径对应的球，并使用上述双轴估计中的粗网。令 $W(t)$ 为在 $d(1,g)\le R\rho$ 上将目标逼近至误差 $e^{-t}$ 所需最小归一化词长的上确界。取粗网误差常数 $a\ge1$，令 $t_0=T-\log a$，则 $W(t_0)\le C h^{1/3}$。

设 $t>u\ge t_0$，考虑将误差从 $e^{-u}$ 细化为 $e^{-t}$。在局部定向中取种子尺度 $s=M e^{-u}/\rho$ 消去余差，其中固定的 $M$ 足够大，使得 $c_0 M\ge1$。小步构造在对数尺度 $u-2T/3-\log M\ge T/3-\log(aM)$ 已构造这样的种子。精确共轭元都在 $W$ 所对应的球内。取 $v=t-u+2T/3+B_0$，其中固定的 $B_0$ 足够大，使得 $C_2 M e^{-B_0}\le1$。于是，将共轭元逼近至 $e^{-v}$ 可使端点误差至多为 $e^{-t}$。

对每个固定的 $K$，只用粗网逼近共轭元，经过有限次细化即可得到误差 $e^{-KT}$ 的网。取格点 $t_k=t_0+kT/4$。当 $u=t_{k-1}$、$t=t_k$ 时，共轭元所需的精度指数为 $v=11T/12+B_0\le t_0$，只要 $h$ 足够小。因此只需粗网。一直到第一个达到或超过 $KT$ 的格点，每个种子的对数尺度都是 $O_K(T)$，其代价为 $O_K(h^{1/3})$。每次细化增加四个这样的种子词和四个粗共轭词。层数只依赖于 $K$，所以当 $T\le t\le KT$ 时有 $W(t)\le C_K h^{1/3}$。

对 $t>KT$，在同一校正中取 $u=7t/8$、$v=t/8+2T/3+B_0$。以 $W$ 估计更细的共轭元代价，得到

$$
 W(t)\le W(u)+4W(v)+C h^{1/3}(1+t/T)^2.
 \tag{Q6}
$$

固定足够大的 $K$ 和足够小的 $h$。当 $t>KT$ 时，两个递推自变量均在 $[T,t)$ 内，并且 $v/t\le3/16$。其二次项系数为 $(7/8)^2+4(3/16)^2=29/32<1$。使用初始网和式 (Q6) 中严格递减的自变量归纳，得到

$$
 W(t)\le C h^{1/3}(t/T)^2\qquad(t\ge T).
 \tag{Q7}
$$

具体地，当 $t>KT$ 时，附加项至多为 $C'(h^{1/3}t^2/T^2)$。将所需常数取为至少 $C'/(1-29/32)$，估计便可闭合。两个子问题的尺度都按固定比例缩小，所以可以在到达 $t\le KT$ 时终止的有限递推树上归纳。

### 完整 Spin 群的校正及端点

对任意 $g\in G$，先用 C 的式 (35) 得到误差 $a h$、归一化长度至多为 $d_D(1,g)+2h$ 的词。余差位于完整 Spin 群的单位元坐标邻域，其李对数为 $O(h)$。由 C 的式 (20)，所选水平基 $B_i(D)$ 及两两括号组成整个李代数的基，且逆基常数一致有界。按任一固定顺序相乘这些基向量的一参数指数，所得映射在零点的导数就是这组基。由具有统一常数的逆函数定理，余差可表示为 $q_G=\dim G$ 个这样的指数因子之积，每个转角为 $O(h)$。即使目标本身邻近另一 Spin 提升，余差仍在单位元坐标邻域。每个因子都属于前面选定的一个精确 Spin(3) 子群。对水平方向，任取第二个所选字母即可，因为 $m\ge2$。对括号方向，取定义该括号的两个字母。

用式 (Q7) 以 $t=\max(T,\log(q_G/\epsilon))$ 将每个因子逼近至 $\epsilon/q_G$。由双不变性，乘积误差至多为 $\epsilon$。当 $h$ 足够小时，每个因子的转角均满足 $O(h)\le R\rho$，所以其归一化代价由式 (Q7) 控制，且对原始目标一致。将 $q_G$ 个因子的代价相加，得到式 (Q1) 的上界。下界由 C 原式 (36) 给出，它对该局部半径内的所有容差成立。C 的式 (37) 允许把 $d_D$ 替换为 $d_0$，误差为 $O(\sqrt D)$。最后，式 (Q1) 的附加项趋于零当且仅当式 (Q2) 成立。在 $\alpha=1/6$ 时，平方对数分母仍然保留，因此等号端点也成立。
:::

## 相位带与门字比较的范围

$3/2$ 次误差递推和五倍字长递推采用 [DN, §§4.2、5] 的平衡交换子方法。本节的增量是实际 $D$ 依赖整槽字母表的局部起始费用 (22)，以及其在 (23)、(26) 中的传播。相比 [C, (7)–(9)] 的 $\epsilon\ge C_{\rm round}h$，式 (7) 容许任意固定幂次的 $h$ 精度和上述次指数精度。

原生腰部构造 [N] 将有理扩充 $(3+4i)/5$ 用于固定的稠密 $\operatorname{SU}(2)$ 切向门库。固定腰部法线 $i$ 的正规形是 $(ib\bar i,b)$。逼近给定的有符号切向提升时，投影算子误差至多是提升误差的两倍。固定库的 Solovay–Kitaev 字长阶为 $O(\log(1/\epsilon)^c)$，代数谱隙给出对数级存在界。其短尺度 $t$ 上的 $\epsilon=t^{2+\eta}$（$\eta>0$）保留二阶端点差。预定有限正规字可由素数标记与清除分母精确回放。未经该编译的固定优先 64 项列表反复选中初始可用门，累计为 $I,G,G^2$。固定门长和整数回放计数有各自的单位，Clairaut 路线的每槽物理时长由 $2S(D,L;p,u_1)$ 给定。腰部构造的共同绕行保持该构造内的配对时钟关系。两种时钟之间的对应仍是开放问题。

[C, §7] 的算术应用使用冻结的经典 RH、固定底数 Landau 极限和按解析重数的零点计数，并另行规定选择器。设腰半径为 $r$、目录深度为固定 $K\ge1$，则

$$
 z_\gamma=|\cos(\gamma\log2/2)|,\qquad
 p_\gamma=rz_\gamma/\sqrt2,\qquad y_\gamma=-\log z_\gamma,
$$

$z_\gamma=0$ 时取 $y_\gamma=+\infty$，此点在保留带外。对应的相位质量为

$$
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 M(s)=\frac2\pi\arccos(e^{-s}),\qquad
 F_K=M(K\log\sqrt2),
 \tag{33}
$$

固定正边距 $\sigma$ 后，$R_\sigma=\bigcup_{j=1}^K[(j-1)\log\sqrt2+\sigma,j\log\sqrt2-\sigma]$。按 [C, (52)–(55)] 选择边距，便有 $\mu(R_\sigma)>F_K-\tau$。在这同一有限严格紧族上，精细容差定理和二次对数精度定理均适用。由后一个定理，对固定的 $b_0>0$，取 $\epsilon(D;p,j)=\exp(-b_0 h(D;p,j)^{-1/6})$ 即可得到一致收敛。相位质量、选择器与固定正规模的覆盖上界沿用 [C]。零点截断和几何尺度保留原来的极限次序。

## 经向探针

::: {.proposition #thm-ou-clairaut-meridional-observed-cost title="经向探针的观测代价" status="written-proof" proof="pf-ou-clairaut-meridional-observed-cost" source="Proposition 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4745"}

记 $\xi=F_A^{-1}e$ 为配准后的单位经向向量。达到有符号球面读数的最少槽数，等于它的精确观测纤维上完整群计数的下确界，完整群的一致代价极限随之投影到球面。对原有经向探针，读数微分在横向控制空间上可逆。[C] 的两套六方向菜单具有相同的投影中心内接半径，但在同一个邻近探针目标处给出不同的极限代价。赤道方向的探针在首阶只有秩一。在满足条件的固定严格紧族中，可统一选取充分小的目标参数，使两套代价分开。
:::

::: {.proof #pf-ou-clairaut-meridional-observed-cost}

### 槽数的精确商

读数记录的是同一出发标架中的有符号单位向量，球面距离记为 $d_S$。目标 $q$ 的纤维和极限代价定义为

$$
 F_q=\{g\in G:\pi(g)\xi=q\},\qquad
 T_0^\xi(q)=\inf_{g\in F_q}d_0(1,g).
 \tag{R1}
$$

探针计数 $\ell_\epsilon^\xi(D,q)$ 是满足 $d_S(\pi(W)\xi,q)\le\epsilon$ 的整槽最短字长。每个 $W\in G$ 都有

$$
 \inf_{g\in F_q}d_G(W,g)=d_S(\pi(W)\xi,q).
 \tag{R2}
$$

作用映射 $g\mapsto\pi(g)\xi$ 是 1-Lipschitz。实反对称矩阵的算子范数是平面频率的最大绝对值，而式 (1) 的范数是频率平方和的平方根。对曲线积分就得到长度不等式。反过来，在 $\pi(W)\xi$ 与 $q$ 所张平面内取转角等于球面距离的旋转。若两点对跖，取任一包含其连线的平面。若重合，用单位元。旋转路径从单位元提升，长度就是该球面距离。终端提升左乘 $W$，由右不变性得到相同的路径长度，并在纤维中取得式 (R2) 的下确界。

于是纤维中任一完整目标的可行字都满足探针容差，而任一满足探针容差的字也在同一误差内逼近纤维中的一个完整目标。因此

$$
 \ell_\epsilon^\xi(D,q)=\inf_{g\in F_q}\ell_\epsilon(D,g).
 \tag{R3}
$$

对每个纤维取下确界，把完整群上一致估计传到探针，

$$
 \sup_q |h\ell_{\epsilon(D)}^\xi(D,q)-T_0^\xi(q)|
 \ \le\ \sup_{g\in G}|h\ell_{\epsilon(D)}(D,g)-d_0(1,g)|.
 \tag{R4}
$$

从而完整群的定量上下误差原样传到探针计数，球面误差直接使用，每个纤维都包含两个 Spin 提升。

### 两套等时菜单的读数

记 $\mathfrak h_0=\operatorname{span}\mathcal C_0$，以 $F$ 表示 $\mathcal C_0$ 在该空间上的闵可夫斯基范数。令 $w_A=F_A^{-1}w_0$，其中 $w_0=(a_0e+b_0X)/\sqrt{a_0^2+b_0^2}$ 是 [C, (14)–(16)] 中各极限旋转平面共同包含的单位方向。则

$$
 \lambda=\langle w_A,\xi\rangle
 =\frac{a_0}{\sqrt{a_0^2+b_0^2}}>0.
$$

横向微分 $\mathcal L(B)=d\pi(B)\xi$ 把 $w_A\wedge z$ 送到 $\lambda z-\langle z,\xi\rangle w_A$。把此向量正交投影到 $w_A^\perp$ 就得到 $\lambda z$。由 $\lambda>0$ 和相同的维数 $m$，$\mathcal L$ 是有界可逆的线性映射。

固定 $Z\in\mathfrak h_0$ 和 $q_a=\pi(\exp(aZ))\xi$，其中 $a>0$。常控制给出 $T_0^\xi(q_a)\le aF(Z)$。为估计下界，按式 (R1) 选一条到达目标纤维的控制，使 $T\le T_0^\xi(q_a)+a^2$。球面路径满足 $\dot q=d\pi(B(t))q$。控球在单位球内，因此 $|q(t)-\xi|\le t$，积分得

$$
 q(T)-\xi=\mathcal L\!\left(\int_0^T B(t)\,dt\right)+R_T,\qquad
 |R_T|\le T^2/2.
$$

$q_a-\xi=a\mathcal L(Z)+O(a^2)$。将两式相减并用 $\mathcal L^{-1}$，得到

$$
 \left|a Z-\int_0^T B(t)\,dt\right|\le C(T^2+a^2).
$$

由凸性，积分属于 $T\mathcal C_0$。由于控球包含横向正半径球，范数 $F$ 有欧氏范数的统一上界。故 $aF(Z)\le T+C'(T^2+a^2)$。又 $T=O(a)$，遂得

$$
 \lim_{a\downarrow0}\frac{T_0^\xi(q_a)}{a}=F(Z).
 \tag{R5}
$$

$Z=0$ 时为空字。对两套六方向菜单，采用 [C, (49)] 的公共方向 $Z_*=A_0(r_0Y_{45^\circ})$。两套菜单使用同一 $\xi$ 和同一 $q_a$。对应的 $F(Z_*)$ 分别为 $1$ 和 $\cos(15^\circ)/\cos(30^\circ)>1$，见 [C, (42)–(50)]。式 (R5) 使充分小的任一正 $a$ 给出不同的探针代价，式 (R4) 将这一差异传到整槽探针计数的极限。

两套投影速度球的内接半径仍相同。式 [C, (42)] 的轴向单位方向 $v_0$ 在 $w_0,e$ 的平面内。此平面的单位旋转把任一平面内单位向量以单位速度导出，故 $v_0$ 的投影像长仍为 $1$。横向平面 $E$ 与 $w_0,e$ 都正交，投影后按 $\lambda$ 缩放，且与轴向投影正交。因此投影速度球是共同区间 $[-|t_0|,|t_0|]$ 与按 $\lambda r_0$ 缩放的横向多边形的正交直积，由 [C, (44)] 得两者的中心内接半径都是 $\min\{|t_0|,\lambda r_0/\sqrt2\}$。

在固定菜单和容许正前缀的严格紧族上，式 [C, (15)、(19)] 分别给出 $\lambda$ 与横向内接半径的正下界，$|Z_*|$ 也统一有界。因此前述逆估计可统一，$T_0^\xi(q_a)=aF(Z_*)+O(a^2)$ 的余项可对两套菜单和整个紧族共同控制。选同一个充分小的 $a$，用各实验自身的登记目标 $q_a$，即可在全族分开两套代价。特别地，这适用于 (52)–(55) 的严格保留相位。其质量仍为同一个 $\mu(R_\sigma)>F_K-\tau$。

### 改变探针方向

给定登记后的单位探针 $\xi'$，同一个微分为

$$
 (w_A\wedge z)\xi'=\langle w_A,\xi'\rangle z-\langle z,\xi'\rangle w_A.
$$

写成 $\xi'=\lambda'w_A+\mu v$，其中 $\lambda'=\langle w_A,\xi'\rangle$，$v$ 是与 $w_A$ 正交的单位向量，$\mu=\sqrt{1-(\lambda')^2}$。若 $\mu=0$，可任取这样的 $v$。微分把 $v$ 送到单位向量 $\lambda'v-\mu w_A$，把与 $w_A,v$ 都正交的向量乘以 $\lambda'$。所以奇异值为 $1$ 以及重数 $m-1$ 的 $|\lambda'|$。当 $\lambda'\ne0$ 时，从扰动读数反演横向速度的最大首阶放大倍数为 $1/|\lambda'|$。

对原经向探针，剖面满足 $-f''(u_1)=2f_1+1$、$1-f'(u_1)^2=(2f_1+1)^2/2$，且 $\alpha=H_p(u_1)^{-1}=f_1\sqrt{f_1^2-p^2}/p$。由 [C, (15)] 得 $a_0/b_0=2\alpha/(2f_1+1)$，所以

$$
 \lambda^{-1}=\frac{\sqrt{(2f_1+1)^2+4\alpha^2}}{2\alpha}.
$$

固定 $f_1$ 并在严格动量内令 $p\uparrow f_1$，由于 $f_1/p\to1$ 且 $f_1^2-p^2=(f_1-p)(f_1+p)$，这个放大倍数渐近于 $(2f_1+1)/(2\sqrt{2f_1(f_1-p)})$。这里是在每个严格动量处先取 $D\downarrow0$，再比较这些极限标架。

若 $\xi'\perp w_A$，微分的像为 $w_A$ 方向的直线，首阶速度球是半径 $\max_{z\in F_A^{-1}\mathcal K_0}|\langle z,\xi'\rangle|$ 的中心区间，其中 $\mathcal K_0$ 为 [C, (18)] 的有符号横向凸包。常控制实现像中的每个点。趋零时长内的平均控制属于 $\mathcal C_0$，且路径积分的余项至多为 $T^2/2$，所以这个像恰是可达的首阶速度集合。取探针 $F_A^{-1}v_0$，两套菜单给出同一区间 $[-|t_0|,|t_0|]w_A$。取 $F_A^{-1}Y_{45^\circ}$，两套半径分别是 $r_0$ 和 $r_0\cos15^\circ$，因为第二套中最靠近 $45^\circ$ 的方向为 $30^\circ$。这里比较的是出发点的瞬时速度。
:::

## 规定零点相位下的反演条件

### 严格相位带上的反演放大

记 $b=\tfrac12\log2$、$f_j=r e^{-jb}$（$j\ge1$）。[C] 的构造在半径为 $f_j$ 的水平分割，并从正纵坐标 $\gamma$ 取

$$
 y=-\log|\cos(\gamma\log2/2)|,\qquad
 p=r e^{-y}/\sqrt2 .
$$

在第 $j$ 带写 $y=(j-1)b+s$、$0<s<b$，于是 $f_j/p=e^s$。冻结的经典 RH、固定底数 Landau 极限和解析重数计数给出极限相位测度

$$
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 \mu([0,z])=\frac2\pi\arccos(e^{-z}).
 \tag{C1}
$$

此处对每个严格 $p$ 先取 $D\downarrow0$。分割处的逆角向弧长导数为 $\alpha=H_p(u_j)^{-1}=f_j\sqrt{e^{2s}-1}$。用前一节的经向逆范数公式，得到

$$
 A_j(s)=\sqrt{1+\frac{(2f_j+1)^2}{4 f_j^2(e^{2s}-1)}}.
 \tag{C2}
$$

式 (C2) 衡量从首阶探针误差恢复横向速度的最大放大倍数，使用 [C, (1)] 的横向范数和探针切空间的欧氏范数。前缀中的共同共轭保留这两个范数及内积。

### 放大系数的相位分布

固定 $0<\sigma<b/2$。令 $R_{\sigma,J}=\bigcup_{j=1}^J[(j-1)b+\sigma,jb-\sigma]$，并令 $R_{\sigma,\infty}=\bigcup_JR_{\sigma,J}$。对保留集中的 $y$，记 $A(y)=A_j(s)$。

::: {.proposition #thm-ou-clairaut-phase-conditioning title="探针反演条件的倒数尾界" status="written-proof" proof="pf-ou-clairaut-phase-conditioning" source="Proposition 2" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4746"}

存在正数 $c_\sigma,C_\sigma$，使充分大的 $t$ 满足

$$
 \frac{c_\sigma}{t}\le
 \mu\{y\in R_{\sigma,\infty}:A(y)>t\}
 \le\frac{C_\sigma}{t}.
 \tag{C3}
$$

对每个固定阈值 $t$，同一事件按正零点解析重数加权后的极限比例恰是式 (C3) 中的 $\mu$ 质量。另外，

$$
 \lim_{J\to\infty}\frac1J\int_{R_{\sigma,J}} A(y)\,d\mu(y)
 =\frac{e^b}{\pi r}
 \left(\sqrt{1-e^{-2(b-\sigma)}}-\sqrt{1-e^{-2\sigma}}\right)>0 .
 \tag{C4}
$$

:::

::: {.proof #pf-ou-clairaut-phase-conditioning}

在整个裁边后的 $s$ 区间上，式 (C2) 给出 $A_j(s)\asymp_\sigma e^{jb}$。式 (C1) 的密度为 $(2/\pi)e^{-y}/\sqrt{1-e^{-2y}}$，所以每带的保留质量统一可比于 $e^{-jb}$。所有超过 $\log(t/c)/b$ 的带都属于事件，而低于 $\log(t/C)/b$ 的带都在事件外，其中 $c,C$ 为固定比较常数。两个几何级数均与 $1/t$ 同阶，得式 (C3)。

每个保留带中的 $A_j(s)$ 严格递减，给定阈值时，带内事件是区间或空集。固定 $J$ 的有限并具有 $\mu$ 零边界质量，由相位极限得加权频率趋向其质量。后续各带的事件包含在 $y\ge Jb$ 内。这一固定尾部的加权频率趋于 $\mu([Jb,\infty))$，而后者随 $J$ 趋零。先固定阈值及有限截断，再移除截断，即得整个事件的比例极限。条件化到正质量的保留集只改变尾界常数，保留相位上 $A$ 的一阶矩发散。

为证式 (C4)，令 $y=(j-1)b+s$。密度乘以式 (C2) 在 $s\in[\sigma,b-\sigma]$ 上一致趋于

$$
 \frac{e^b}{\pi r}\frac{e^{-s}}{\sqrt{e^{2s}-1}}.
$$

具体说，$e^{-jb}A_j(s)$ 一致趋于 $1/(2r\sqrt{e^{2s}-1})$，而密度乘 $e^{jb}$ 一致趋于 $(2e^b/\pi)e^{-s}$。$e^{-s}/\sqrt{e^{2s}-1}$ 是 $\sqrt{1-e^{-2s}}$ 的导数。故每带的积分趋于式 (C4) 的右侧，再取 Cesàro 均值便得到所示极限。先完成这一计算再令边距趋零，该系数趋于 $1/(\pi r)$。

前 $J$ 个保留带的最大放大倍数与 $e^{Jb}$ 同阶。$y\ge Jb$ 的相位质量为 $(2/\pi)\arcsin(e^{-Jb})$，与 $e^{-Jb}$ 同阶。这里比较的是高带尾部，裁边另占相位质量。几何极限逐一在固定严格几何取得，随后才按相位律考察放大系数。无限目录中的统一正步角与实际观测噪声需要各自的附加假设。
:::

## 参考文献

- **[C]** [Control-distance limit for equal-slot Clairaut comparisons](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/zh/appendix-g-clairaut-control-distance.md)，冻结版本 f4b2636c55，G.10。使用其定义 (1)–(6)、几何展开 (14)–(20)、局部校正 (21)–(24)、完整 Spin 直径 (25)–(26)、当前字母取整 (28)–(35)、代价下界 (36)、紧族距离比较 (37) 和相位带 (52)–(57)。
- **[DN]** Christopher M. Dawson 与 Michael A. Nielsen，《[The Solovay–Kitaev algorithm](https://arxiv.org/abs/quant-ph/0505030v2)》，§§4.2、5。使用固定门库的平衡交换子递推和 $\log5/\log(3/2)$ 的来历。
- **[K]** Greg Kuperberg，《[Breaking the cubic barrier in the Solovay–Kitaev algorithm](https://arxiv.org/html/2306.13158v2#S4.SS2)》，arXiv:2306.13158v2，第 4.2–4.3 节。使用其小步构造以及分别选取细化尺度的方法。
- **[MN]** Joseph Malkoun 与 Nazih Nahlus，《[Commutators and Cartan Subalgebras in Lie Algebras of Compact Semisimple Lie Groups](https://doi.org/10.5802/jolt.980)》，*Journal of Lie Theory* 27 (2017)，1027–1032。Theorem B、Corollary C 与 Lemma 2.3 给出正交 Cartan 子代数及交换子像的框架。
- **[N]** [共同腰部标架与门字的精确整数执行](https://github.com/the-omega-institute/trureturing-books/blob/faafe43fb08baf5bba0a93d7040adc31f77e5a4c/books/omega-unification/en/appendix-a-arc-body-transport.md#ou-short-waist-native-replay)，固定版本 faafe43fb0。 [《Omega Math》的有序整除语义](https://github.com/the-omega-institute/trureturing-books/blob/31ca62e13aefed1802c1fb0e38df5f2dd981b10d/books/omega-math/en/ch16-omega-fractran-and-nonabelian-stack.md#L116-L124)
