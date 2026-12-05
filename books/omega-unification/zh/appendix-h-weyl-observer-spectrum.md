# H.4 加权 Weyl 潮汐读数的观察者谱 {#sec-ou-apph-weyl-observer-spectrum}

[H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond)确定了固定观察者的小因果菱形体积系数。
现在固定同一个 Weyl 张量，让观察者变化：加权潮汐读数究竟能取哪些值，最低值由谁读到？
在一个固定的、有空间定向与时间定向的四维洛伦兹空间上，定义

$$
\kappa_C(u)=\frac{17\|E_C(u)\|^2+3\|B_C(u)\|^2}{10080}.
\tag{1}
$$

它的下端点由自对偶 Weyl 算子的三个特征值决定：

$$
m_C=\frac{1}{10080}\sum_{i=1}^3
 \left(17(\operatorname{Re}\lambda_i)^2+3(\operatorname{Im}\lambda_i)^2\right).
\tag{2}
$$

非零张量的读数都向上无界。I 型只有一个极小观察者，D 型的全部极小者构成主类时平面中的未来单位双曲线；
II、III、N 型的下确界均不取到，只能通过趋向重主零方向的推进逼近。零张量在所有观察者处都给出零。
这一分类来自 [Ferrando–Sáez 的主观察者密度结果，§6，定理 3–4](https://arxiv.org/abs/1111.2755v2)
与 [Wylleman–Costa–Natário 的完整等号刻画，§5.1](https://arxiv.org/abs/2007.15384v2)。
下文给出加权读数的完整书面推导（`ARGUED`），包括全部取等集合、推进边界与实矩阵算例。

取值域只记录出现过哪些标量。
两个不同 Petrov 类型可以有相同的取值域和端点取到方式；保留每个观察者标签的整个函数则携带更多信息。
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres)进一步确定这一函数的精确张量纤维。

## H.4.1 固定洛伦兹空间与归一化约定 {#sec-ou-apph-weyl-conventions}

设 $(V,g)$ 是号差为 $(-+++)$ 的实四维向量空间，已赋时间定向与空间定向。观察者集合为

$$
\mathcal H^+=\{u\in V:g(u,u)=-1,\ u\text{ 未来指向}\}.
$$

实代数 Weyl 张量满足曲率的指标对对称性、代数 Bianchi 恒等式及 Ricci 收缩为零。
这里不对 $C$ 加任何微分方程。

采用 [Wylleman–Costa–Natário（下称 WCN），§3](https://arxiv.org/abs/2007.15384v2) 的 Hodge 约定：
在正定向正交四标架 $(e_0,e_1,e_2,e_3)$ 中，$e_0$ 未来指向，$\varepsilon_{0123}=-1$，且

$$
(*A)_{ab}=\tfrac12\varepsilon_{abcd}A^{cd},\qquad *^2=-1
$$

作用于二形式。于是空间交替张量 $\epsilon_{ijk}=\varepsilon_{ijk0}$ 满足 $\epsilon_{123}=1$。
反转这一约定会共轭下文的复量，不改变实结论。Weyl 对称性使左右对偶相等，$*C$ 表示其中任一个。
对 $u\in\mathcal H^+$ 定义

$$
 E_{ab}=C_{acbd}u^cu^d,\qquad B_{ab}=(*C)_{acbd}u^cu^d,
 \qquad Q=E-iB.
\tag{3}
$$

$E,B$ 都是空间对称无迹张量，对应的自同态作用在 $\mathbb C u^\perp$ 上。
记 $E^2=\|E\|^2=\sum_{ij}E_{ij}^2$，$B^2$ 同理；这是实正交空间标架中的 Frobenius 平方范数。
在 $e_0=u$ 的四标架中，式 (3) 恰给出

$$
 E_{ij}=C_{i0j0},\qquad
 B_{ij}=\tfrac12\epsilon_{jkl}C_{i0kl}.
\tag{4}
$$

第二式先由左对偶得到 $\tfrac12\epsilon_{ikl}C_{klj0}$，再用指标对交换及 $B$ 的对称性得到所写形式。

置 $\mathcal C=C-i*C$。在满足 $*F=iF$ 的三维复自对偶二形式空间上定义

$$
 \mathscr C(F)_{ab}=-\tfrac14\mathcal C_{ab}{}^{cd}F_{cd}.
\tag{5}
$$

该空间的双线性度规为 $G(F,H)=-F^{ab}H_{ab}/4$。
等距同构 $\psi_u(F)^a=F^{ab}u_b$ 把式 (5) 识别为 $Q$：
$Q=\psi_u\mathscr C\psi_u^{-1}$，见 WCN §3.3、§5.1 的 `eq:psiu-isom`、`eq:Cop-Qop-equiv`。
故按代数重数计算的特征值 $\lambda_i$ 及最小多项式不依赖 $u$。定义

$$
\begin{aligned}
 I_{\rm tr}&=\operatorname{tr}Q^2=\sum_i\lambda_i^2,&
 J_{\rm tr}&=\operatorname{tr}Q^3=\sum_i\lambda_i^3,\\
 L&=\sum_i|\lambda_i|^2,&
 d&=\operatorname{Re}I_{\rm tr},\qquad \xi=L/4.
\end{aligned}
\tag{6}
$$

这里的谱不变量 $L$ 与 H.3 式 (4) 中固定观察者的极限 $L$ 是不同的量。
由 $\sum_i\lambda_i=0$，迹不变量满足

$$
 \det(x\operatorname{Id}-Q)=x^3-\tfrac12I_{\rm tr}x-\tfrac13J_{\rm tr}.
\tag{7}
$$

它们是 WCN §5.1 的 $I,J$，其判别条件为 $I_{\rm tr}^3=6J_{\rm tr}^2$。
它们不与[《量子计算的几何直觉》的 Petrov 与 Bel–Robinson 条目](../../quantum-geometry/zh/ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-petrov-and-bel-robinson-dominant-superenergy-4d)
中满足判别式 $I^3-27J^2$ 的二元四次式不变量直接等同；此处无需在两套旋量归一化之间作换算。

## H.4.2 六类取值域与全部极小者 {#sec-ou-apph-weyl-range}

称 $E,B$ 交换的观察者为主观察者；这等价于下一节规定的相对超坡印廷向量为零。
对 D 型，取简单特征值 $-2\lambda$ 的单位自对偶特征双矢量 $\mathcal U=U-i*U$。
它除符号外唯一，实部 $U$ 是简单类时双矢量；
$\Sigma=\operatorname{im}(U^a{}_b)$ 不依赖该符号，其两个零方向正是双重主零方向。
这是 WCN §3.3、§5.1 的双矢量与主平面约定。
II、III、N 型的基本零方向分别指其双重、三重、四重主零方向。

对每个固定的实代数 Weyl 张量，都有精确下确界

$$
 \boxed{\inf_{u\in\mathcal H^+}\kappa_C(u)
 =m_C=\frac{\xi}{252}+\frac d{1440}
 =\frac{10L+7d}{10080}.}
\tag{8}
$$

| Petrov 类型 | 精确取值域 | 全部极小观察者 |
| --- | --- | --- |
| I | $[m_C,\infty)$，$m_C>0$ | 唯一主观察者 |
| D | $[m_C,\infty)$，$m_C>0$ | $\mathcal H^+\cap\Sigma$ |
| II | $(m_C,\infty)$，$m_C>0$ | 空集 |
| III | $(0,\infty)$ | 空集 |
| N | $(0,\infty)$ | 空集 |
| O | $\{0\}$ | 整个 $\mathcal H^+$ |

同一批极小者也同时最小化 $E^2,B^2,E^2+B^2$。
三者的下确界依次为 $(L+d)/2,(L-d)/2,L$，取到与否完全如表。
对每一个有限观察者，

$$
 \kappa_C(u)=0\quad\Longleftrightarrow\quad C=0.
\tag{9}
$$

而 $m_C=0$ 恰发生在 III、N、O 型。
II、III、N 型的每条趋近下确界的序列，相对任一固定观察者的快度都趋于无穷，射影极限均为基本零方向。
I 型的每条无限快度序列都有 $\kappa_C\to\infty$，每条趋近下确界的序列都收敛到唯一极小者。
D 型趋近下确界等价于到 $\mathcal H^+\cap\Sigma$ 的距离趋零；沿这条双曲线的快度可以无界。
[H.4.5](#sec-ou-apph-weyl-boost-boundary)将给出这些结论的完整证明及必要充分条件。

## H.4.3 主观察者输入与密度字典 {#sec-ou-apph-weyl-principal-input}

采用四分之一归一化

$$
 T_{abcd}=\tfrac14\left(C_a{}^e{}_c{}^f C_{bedf}
                 +(*C)_a{}^e{}_c{}^f(*C)_{bedf}\right),
 \qquad \rho_C(u)=T(u,u,u,u).
\tag{10}
$$

$T$ 实值、全对称、全无迹，并且

$$
 \rho_C(u)=\tfrac14(E^2+B^2),\qquad
 \inf_{\mathcal H^+}\rho_C=\xi=\tfrac14\sum_i|\lambda_i|^2.
\tag{11}
$$

下确界恰由主观察者取到。主观察者恰在 I、D、O 型存在：I 型唯一；D 型恰为主类时平面中的未来单位向量；
O 型则每个观察者都是主观察者。II、III、N 型对每个观察者都有严格不等式 $\rho_C(u)>\xi$。
其中 II 型 $\xi>0$，III、N 型 $\xi=0$。

这一归一化下，空间投影为 $h^a{}_b=\delta^a{}_b+u^au_b$，超坡印廷向量为
$p^a=-h^a{}_bT^{bcde}u_cu_du_e$。
等价地，$p^a=\tfrac12\varepsilon^a{}_{bcd}E^b{}_eB^{ec}u^d$，见 WCN §5.1 的 `eq:qpa-def`。
对实对称矩阵 $E,B$，这个向量为零当且仅当矩阵交换子为零。

下确界和沿重零方向的逼近来自 [Ferrando–Sáez（下称 FS），§6，定理 3、4](https://arxiv.org/abs/1111.2755v2)
（`theo-min-g`、`theo-inf-g`）；严格不等式也见其附录 C 引理 1。
取等与主观察者的双向等价，以及 I/D/O 的完整轨迹，采用
[WCN §5.1 的刻画 (i)、(ii)、(iv) 及随后的分类讨论](https://arxiv.org/abs/2007.15384v2)。
式 (10) 是 FS §3 的 `BR-1`；WCN 的 `eq:Bel-Rob-def` 明确采用相同归一化，
并在 `eq:tg-def`、`def-chg` 给出式 (11)。因此 FS 的相对密度 $\tau$ 与 WCN 的 $\rho_{\rm g}$ 都是这里的 $\rho_C$；
WCN 的磁张量 $H$ 是这里的 $B$。

这些是一个洛伦兹点上关于 Weyl 张量的代数结论。
其典范形和主观察者证明不使用导数或邻域真空方程；本节的实洛伦兹空间、定向、代数张量与观察者域完全匹配其假设。
文献中的时空术语不为这里增添微分前提。

为与上述[量子几何书中同一条目的第 3 款](../../quantum-geometry/zh/ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-petrov-and-bel-robinson-dominant-superenergy-4d)比较，
其旋量密度的归一化为

$$
 W=|\Psi_0|^2+4|\Psi_1|^2+6|\Psi_2|^2+4|\Psi_3|^2+|\Psi_4|^2
   =16(E^2+B^2)=64\rho_C.
\tag{12}
$$

这是密度约定的字典，不凭同名就识别未经归一化的旋量或四阶张量。特别地，

$$
 \kappa_C=\frac{\rho_C}{252}+\frac d{1440}
          =\frac{W}{16128}+\frac d{1440}.
\tag{13}
$$

本节论证是所引文献结果的书面代数推论；量子几何书对其自身条目所报告的形式验证不充当这里的额外前提。

## H.4.4 取值域、等号与零值的证明 {#sec-ou-apph-weyl-range-proof}

由 $E,B$ 实对称，展开 $Q=E-iB$ 得

$$
 I_{\rm tr}=E^2-B^2-2i\,\operatorname{tr}(EB)
 =\tfrac18\left(C_{abcd}C^{abcd}-iC_{abcd}(*C)^{abcd}\right).
\tag{14}
$$

张量恒等式及其常数见 [WCN §5.1，`eq:I-def-int`、`eq:I-def-Q`](https://arxiv.org/abs/2007.15384v2)。
特别地，$E^2-B^2=d$ 与观察者无关。结合式 (11)，

$$
 E^2=2\rho_C+\tfrac d2,\qquad B^2=2\rho_C-\tfrac d2.
\tag{15}
$$

故

$$
 \kappa_C
 =\frac{17(2\rho_C+d/2)+3(2\rho_C-d/2)}{10080}
 =\frac{\rho_C}{252}+\frac d{1440}.
\tag{16}
$$

$\rho_C$ 的系数严格为正，所以式 (11) 证明式 (8) 及全部极小者和取到性结论。
式 (15) 同时证明电、磁范数的对应断言；即使其中一个下确界为零，等号集合的必要性仍然成立。
三个范数和 $\kappa_C$ 共享同一非负超额参数 $\rho_C-\xi$。

写 $\lambda_i=a_i+ib_i$，则 $L=\sum_i(a_i^2+b_i^2)$、$d=\sum_i(a_i^2-b_i^2)$。
代入式 (8) 即得式 (2)，也得到

$$
 m_C\geq \frac{L}{3360}=\frac{\xi}{840}\geq0,
 \qquad m_C=0\ \Longleftrightarrow\ L=0.
\tag{17}
$$

第一个不等式的差为 $14\sum_i(\operatorname{Re}\lambda_i)^2/10080$，故取等当且仅当所有特征值的实部为零。
I、II、D 型至少有一个非零特征值，因而 $m_C>0$；III、N、O 型全部特征值为零。
不存在遗漏的零谱情形：按 WCN §5.1 的分类，I 型有三个不同特征值；
II、D 型的特征值为 $(-2\lambda,\lambda,\lambda)$，$\lambda\ne0$，最小多项式依次为
$(x+2\lambda)(x-\lambda)^2$、$(x+2\lambda)(x-\lambda)$；
III、N、O 型的最小多项式依次为 $x^3,x^2,x$。

对式 (9)，式 (1) 的两个权重都严格为正，零读数迫使 $E=B=0$。
[H.4.7](#sec-ou-apph-weyl-real-reconstruction)将逐分量证明它们唯一决定 $C$。
反之 $C=0$ 显然使读数处处为零。这同时证明非零 III、N 型虽有零下确界，每个有限观察者的读数仍严格为正。

再证上方无界。I、D 型的主四标架中，令

$$
 r_i=|\lambda_j-\lambda_k|^2,\qquad
 q=\operatorname{Im}(\lambda_1\overline{\lambda_2}),
 \qquad (i,j,k)\text{ 循环排列}.
$$

[WCN §5.3 的 `def-ri`、`eq:def-tg-Om-Phi`](https://arxiv.org/abs/2007.15384v2) 给出更正后的式子

$$
 \rho_C(u)=\xi+\sum_i r_i\left((u^0)^2(u^i)^2-(u^j)^2(u^k)^2\right)
                 +12q\,u^0u^1u^2u^3.
\tag{18}
$$

这里 $u=u^\alpha e_\alpha$。混合项系数是 $12$；WCN 明确更正了 FS 较早附录 C 中的系数 $6$。
在轴向推进 $u(t)=\cosh t\,e_0+\sinh t\,e_i$ 上，式 (18) 化为

$$
 \rho_C(u(t))=\xi+r_i\cosh^2t\sinh^2t.
\tag{19}
$$

I 型每个 $r_i>0$。D 型取 $\lambda_1=-2\lambda$、$\lambda_2=\lambda_3=\lambda$，则
$r_2=r_3=9|\lambda|^2>0$。故两型都有使式 (19) 趋于无穷的推进。
下一节的零标架收缩将给出 II、III、N 型的相应推进；由式 (16)，每个非零类型的 $\kappa_C$ 都向上无界。
O 型已经处理。

最后排除取值域中的空隙。任一固定四标架给出连续参数化

$$
 (v^1,v^2,v^3)\longmapsto
 \sqrt{1+|v|^2}\,e_0+v^i e_i
$$

把 $\mathbb R^3$ 映到整个 $\mathcal H^+$。
读数连续，因为它由固定张量与 $u$ 收缩并取空间范数得到，也可由式 (16) 的四次式 $T(u,u,u,u)$ 直接看出。
任给 $x>m_C$，下确界性质给出读数小于 $x$ 的观察者，上方无界性给出读数大于 $x$ 的观察者。
用直线段连接它们的空间参数，中间值定理给出读数恰为 $x$ 的观察者。
$m_C$ 本身恰在已经证明的等号情形取到。因此表中每个区间都是完整取值域，没有有限上端点。

## H.4.5 有限观察者与推进边界 {#sec-ou-apph-weyl-boost-boundary}

相对固定观察者 $w$，写 $-g(u,w)=\cosh\beta$、$\beta\geq0$。
闭快度球 $\beta\leq R$ 紧致：上述空间参数中它就是闭欧氏球 $|v|\leq\sinh R$。
若趋近某个不取到的下确界的序列有有界快度子列，紧致性与连续性便给出取到该值的有限观察者，矛盾。
所以 II、III、N 型每条趋近下确界的序列都满足 $\beta\to\infty$。
这对任一固定 $w$ 成立，因为快度是双曲距离，更换基点最多改变一个固定距离。

下面进一步确定所有可能有有限读数极限的零边界，以及精确的极小化条件。
采用 WCN 的主分解与 [FS 附录 B 的典范形](https://arxiv.org/abs/1111.2755v2)。
射影零极限指 $u$ 的极限方向，等价于 $u/(-g(u,w))$ 在观察者球的零边界上的极限；它不是 $\mathcal H^+$ 中的新观察者。

**I 型。** 在主四标架中，取 WCN §5.1 的单位自对偶特征双矢量 $\mathcal U_i$（`eq:Cabcd-decomp-gen`），令

$$
 v_i=\mathcal U_i(u)=e_i(u)-ib_i(u).
$$

$v_i$ 是 $Q(u)$ 的双线性正交单位特征向量，且 $v_i\cdot\overline v_i=1+2b_i^2$。
特征值互异，故谱投影为

$$
 P_i(u)=\prod_{j\ne i}\frac{Q(u)-\lambda_j\operatorname{Id}}{\lambda_i-\lambda_j}
       =v_i v_i^{\mathsf T}.
\tag{20}
$$

若 $\rho_C(u_n)$ 有界，在每个 $u_n^\perp$ 中任取实正交标架，则
$\|Q(u_n)\|_F^2=4\rho_C(u_n)$ 有界，因此固定多项式 (20) 的 Frobenius 范数有界。
对复向量 $v$，有 $\|vv^{\mathsf T}\|_F=\sum_a|v^a|^2=v\cdot\overline v$，故每个 $b_i(u_n)^2$ 有界。
在固定主四标架中，$\mathcal U_i$ 的实对偶所在平面为 $\langle e_j,e_k\rangle$，直接收缩得

$$
 b_i(u)^2=(u^j)^2+(u^k)^2,
 \qquad \sum_i b_i(u)^2=2\sum_i(u^i)^2.
\tag{21}
$$

例如 WCN §3.3 的双矢量约定 $(*U_i)^{ab}=-2e_j^{[a}e_k^{b]}$ 立即给出此式。
所以 $u_n$ 的空间坐标有界，$\rho_C$ 及 $\kappa_C$ 的闭次水平集都紧致。
若无限快度序列的读数不趋于无穷，就有有界读数子列，与紧致性矛盾。
趋近下确界的序列最终落在一个紧次水平集中，所有聚点都是唯一极小者，故整条序列收敛到它。
因此 I 型没有有限值零边界。

**D 型。** 取 $\Sigma=\langle e_0,e_1\rangle$ 及式 (19) 后的特征值次序。
式 (18) 中 $q=r_1=0$、$r_2=r_3=6\xi$。令 $s=(u^2)^2+(u^3)^2$，得到

$$
 \rho_C(u)=\xi+6\xi s(1+s),\qquad
 \kappa_C(u)-m_C=\frac{\xi}{42}s(1+s).
\tag{22}
$$

因为式 (18) 的两项合为 $6\xi[(u^0)^2-(u^1)^2]s=6\xi(1+s)s$。
归一化投影

$$
 w_\Sigma=\frac{u^0e_0+u^1e_1}{\sqrt{1+s}}
$$

是 $\mathcal H^+\cap\Sigma$ 上距 $u$ 最近的点：洛伦兹二平面中的反向 Cauchy–Schwarz 不等式给出
对每个未来单位 $v\in\Sigma$ 都有 $-g(u,v)\geq\sqrt{1+s}$，且在 $w_\Sigma$ 取等。
若该距离为 $\chi$，则 $s=\sinh^2\chi$。式 (22) 因而证明趋近下确界当且仅当 $\chi\to0$。
特别地，$\cosh t\,e_0+\sinh t\,e_1$ 全由极小者组成，即使 $|t|\to\infty$ 仍然如此；
其两个零极限是重主零方向。更一般地，有界读数且快度趋于无穷的序列具有有界的 $s$，
故唯一可能的射影聚方向是 $\Sigma$ 中这两个零方向；所写极小推进说明两者都能出现。
横向推进如式 (19) 的 $i=2$ 则给出无界读数。

**II、III、N 型。** 采用 FS 附录 B 的典范零四标架，归一化为

$$
 g(\ell,k)=-1,\quad g(m,\overline m)=1,
$$

其余配对为零，$\ell,k$ 未来指向；$\ell$ 分别张成双重、三重或四重基本零方向。
每个观察者唯一写为

$$
 u=a\ell+b k+z m+\overline z\,\overline m,
 \qquad a,b>0,\quad ab=\tfrac12+|z|^2.
\tag{23}
$$

直接收缩典范形，避免使用 FS 附录 C 较早的混合系数式。
规定 $X\mathbin{\widetilde\otimes}Y=X\otimes Y+Y\otimes X$，与 FS §2.1 一致。
典范二张量为

$$
 \Pi=-\tfrac12(\ell\mathbin{\widetilde\otimes}k+m\mathbin{\widetilde\otimes}\overline m),
 \quad\Lambda=-\ell\otimes\ell,\quad K=-k\otimes k,
$$

$$
 N=-\tfrac1{\sqrt2}\ell\mathbin{\widetilde\otimes}\overline m,
 \quad\Omega=\tfrac1{\sqrt2}k\mathbin{\widetilde\otimes}m,
 \quad M=m\otimes m.
$$

收缩时用 $g$ 降低这些向量的指标。
置 $r=|z|^2$、$x=\operatorname{Re}z^2$、$y=\operatorname{Im}z^2$，则 $x^2+y^2=r^2$。
与 $(u,u)$ 收缩给出

$$
 \Pi(u,u)=-(\tfrac12+2r),\quad \Lambda(u,u)=-b^2,
 \quad K(u,u)=-a^2,
$$

$$
 N(u,u)=\sqrt2 b z,\quad \Omega(u,u)=-\sqrt2 a\overline z,
 \quad M(u,u)=\overline z^2.
\tag{24}
$$

这是由 $g(\ell,u)=-b$、$g(k,u)=-a$、$g(m,u)=\overline z$、$g(\overline m,u)=z$ 逐项得到的。

N 型典范张量为 $T=\ell^{\otimes4}$，正振幅已吸收到典范 $\ell$ 的选择中，因此

$$
 \rho_C(u)=b^4.
\tag{25}
$$

III 型为 $T=\Lambda\mathbin{\widetilde\otimes}\Pi+N\mathbin{\widetilde\otimes}\overline N$。
代入式 (24)，

$$
 \rho_C(u)=2b^2(\tfrac12+2r)+4b^2r=b^2(1+8r).
\tag{26}
$$

这正是 FS 附录 B 的 `BR-canN`、`BR-canIII` 归一化。
改变零四标架的尺度会改变坐标表达式，不改变极限或等号条件。

II 型令 $h=t_2=|\lambda|^2>0$，故 $\xi=3h/2$。其典范张量（FS 附录 B，`can-II`）为

$$
 \begin{split}
 T/h={}&4\Pi\otimes\Pi
 -2(\Omega\mathbin{\widetilde\otimes}N+
       \overline\Omega\mathbin{\widetilde\otimes}\overline N
       -N\otimes N-\overline N\otimes\overline N)\\
 &+\Lambda\mathbin{\widetilde\otimes}K
   +M\mathbin{\widetilde\otimes}\overline M
   -\Lambda\mathbin{\widetilde\otimes}\overline M
   -\Lambda\mathbin{\widetilde\otimes}M+\Lambda\otimes\Lambda.
 \end{split}
\tag{27}
$$

式 (24) 给出的三组贡献依次为

$$
 4(\tfrac12+2r)^2,\qquad 16ab r+8b^2x,\qquad
 2a^2b^2+2r^2+4b^2x+b^4.
$$

用 $ab=1/2+r$，总和为 $3/2+18r+36r^2+12b^2x+b^4$。
再用 $r^2=x^2+y^2$ 完成平方，得到

$$
 \rho_C(u)=\xi+h\left[(b^2+6x)^2+18r+36y^2\right].
\tag{28}
$$

这也直接显示严格性：若等于 $\xi$，就须 $r=0$，于是 $x=0$，再须 $b=0$，与有限观察者条件矛盾。

对三型共同取典范轴向推进

$$
 u(t)=\frac{e^t\ell+e^{-t}k}{\sqrt2},\qquad -\infty<t<\infty.
\tag{29}
$$

此时 $z=0$、$b=e^{-t}/\sqrt2$，相对 $u(0)$ 的快度为 $|t|$。式 (25)–(28) 给出

$$
 \begin{array}{ll}
 \mathrm{N}:&\rho_C(u(t))=e^{-4t}/4,\\
 \mathrm{III}:&\rho_C(u(t))=e^{-2t}/2,\\
 \mathrm{II}:&\rho_C(u(t))=\xi+(h/4)e^{-4t}.
 \end{array}
\tag{30}
$$

故 $t\to+\infty$ 时射影方向为 $\ell$，读数趋向下确界；$t\to-\infty$ 时方向为 $k$，读数趋于无穷。
这既补全 H.4.4 的上方无界证明，也为每个不取到类型给出明确的下端边界族。

式 (25)–(28) 还给出任意序列趋近下确界的必要充分条件：

$$
 \begin{array}{ll}
 \mathrm{N}:&b\to0,\\
 \mathrm{III}:&b^2(1+8|z|^2)\to0,\\
 \mathrm{II}:&b\to0\ \text{且}\ |z|\to0.
 \end{array}
\tag{31}
$$

II 型的必要性来自式 (28) 强迫 $r\to0$、$b^2+6x\to0$；反之两个坐标极限使每项都消失。
III 型条件就是式 (26)，且蕴含 $b\to0$。每种情形下，式 (23) 都给出 $a\to\infty$，并有

$$
 \frac ba\leq2b^2\to0,\qquad
 \frac{|z|}{a}=\frac{b\sqrt r}{1/2+r}\leq\frac b{\sqrt2}\to0.
\tag{32}
$$

不等式使用 $\sqrt r/(1/2+r)$ 的最大值，它在 $r=1/2$ 取到。
所以全部此类序列的射影极限都是 $\ell$，同时证明所声称的零方向必要性和无限快度。

事实上，三型中任何有限读数极限都只能出现在同一零边界方向 $\ell$。
设快度趋于无穷而 $\rho_C$ 有界。II 型由式 (28) 得 $r$ 有界，故 $x$ 有界，再得 $b$ 有界；
III 型由式 (26) 得 $b$ 有界；N 型由式 (25) 得 $b$ 有界。
因 $-g(u,u(0))=(a+b)/\sqrt2$，必有 $a\to\infty$。
II 型由 $ab=1/2+r$ 得 $b\to0$。
III 型若有 $b\geq\epsilon>0$ 的子列，式 (26) 将使 $r$ 有界，继而 $a$ 有界，矛盾。
N 型即使不要求 $b\to0$，有界 $b$ 与 $a\to\infty$ 也给出
$b/a\to0$、$|z|^2/a^2=b/a-1/(2a^2)\to0$。
II、III 型则由式 (32) 得到相同射影结论。式 (30) 已证明在 $\ell$ 存在有限极限。

结合 I、D 型的论证，全部有限值零边界为：I 型没有；D 型为两个主零方向；II、III、N 型为基本零方向。
O 型在每个观察者和每个边界极限都为零。
沿任意路径趋向允许的边界方向，读数未必有限；式 (22)、(31) 明确规定了趋近下确界的路径条件。

## H.4.6 不变量、超额与取值域丢失的信息 {#sec-ou-apph-weyl-range-information}

观察者分解精确为

$$
 \boxed{\kappa_C(u)=m_C+\frac{\rho_C(u)-\xi}{252}.}
\tag{33}
$$

特征值数据 $L,d$ 决定不变下端点，第二项是观察者依赖的非负超额。
D 型整族推进保持超额为零；每个非零类型又都有使它任意大的推进。
因此更换观察者不只是改变一个有界角参数，有限观察者读数的大小也不是观察者不变量。

下端点比 Weyl 张量、甚至比其特征值所保留的信息都少。
以下矩阵均在一个固定观察者处给出；任意实对称无迹对 $E,B$ 都可由下一节构造实代数 Weyl 张量。
先取纯电张量

$$
 E_D=\operatorname{diag}(-2,1,1),\quad B_D=0,
 \qquad E_I=\operatorname{diag}(\sqrt3,0,-\sqrt3),\quad B_I=0.
\tag{34}
$$

其复矩阵已经对角化。前者 D 型，$J_{\rm tr}=-6$；后者三个特征值互异，I 型，$J_{\rm tr}=0$。
两者都有 $L=d=6$，故同一下端点 $m=17/1680$ 和完整标量取值域 $[17/1680,\infty)$。
它们不洛伦兹等价，因为式 (5) 使特征值多重集与 $J_{\rm tr}$ 都成为这类等价下的不变量。
其极小者集合又按分类不同。因此即使知道取值域以及端点是否取到，也不能恢复 Petrov 类型或三次不变量。

再令 $v=(1,i,0)^{\mathsf T}$、$w=(0,0,1)^{\mathsf T}$，点积采用复双线性点积，置

$$
 Q_N=vv^{\mathsf T}=
 \begin{pmatrix}1&i&0\\i&-1&0\\0&0&0\end{pmatrix},\qquad
 Q_{III}=vw^{\mathsf T}+wv^{\mathsf T}=
 \begin{pmatrix}0&0&1\\0&0&i\\1&i&0\end{pmatrix}.
\tag{35}
$$

二者对称无迹。由 $v\cdot v=v\cdot w=0$、$w\cdot w=1$，

$$
 Q_N\ne0,\quad Q_N^2=0,\qquad
 Q_{III}^2=vv^{\mathsf T}\ne0,\quad Q_{III}^3=0.
$$

最小多项式依次为 $x^2,x^3$，按 H.4.4 的分类恰为 N、III 型。
两例中 $E=\operatorname{Re}Q$、$B=-\operatorname{Im}Q$ 都满足 $E^2=B^2=2$，
故所示观察者处 $\rho_C=1$、$\kappa_C=1/252$。
两者均有 $I_{\rm tr}=J_{\rm tr}=L=m_C=0$ 和取值域 $(0,\infty)$。
所以零下确界既不意味着 Weyl 曲率为零，也不区分 III 与 N。
零张量虽也有零下确界，其取值域与取到性却不同。
有限观察者处为零、下端点为零、端点取到，是三个不同断言。

最后，$C\mapsto-C$ 同时反转 $E,B$，使每个观察者的读数保持不变。
即使知道整个带标签函数，这一信息丢失仍存在。
式 (34) 的 D 型例中，$-C_D$ 的特征值多重集为 $(2,-1,-1)$、$J_{\rm tr}=6$，
故它与原张量也不洛伦兹等价。[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres)会确定全部剩余歧义。

## H.4.7 从实电磁部分重建代数张量 {#sec-ou-apph-weyl-real-reconstruction}

给出上述零值判断与算例所需的完整初等对应。在适配 $u$ 的四标架中，实对称无迹 $E,B$ 恢复全部分量：

$$
 C_{i0j0}=E_{ij},\qquad C_{i0kl}=\epsilon_{klm}B_{im},
$$

$$
 C_{ijkl}=\delta_{ik}E_{jl}+\delta_{jl}E_{ik}
          -\delta_{il}E_{jk}-\delta_{jk}E_{il},
\tag{40}
$$

其余由曲率指标对对称性确定。第一式是定义，第二式反解式 (4)。
对最后一式，任意空间代数曲率张量 $D$ 经两次逆 epsilon 收缩可写成
$D_{ijkl}=\epsilon_{ijm}\epsilon_{kln}S_{mn}$，$S$ 对称。
其收缩为 $\sum_kD_{ikjk}=\delta_{ij}\operatorname{tr}S-S_{ij}$。
$C$ 的 Ricci 收缩为零说明它等于 $E_{ij}$。取迹并用 $\operatorname{tr}E=0$，得 $\operatorname{tr}S=0$，故 $S=-E$，即式 (40)。

这里的对称无迹条件也从 Weyl 恒等式推出。
指标对交换使 $E$ 对称，$00$ Ricci 收缩使其无迹。
$0k$ Ricci 收缩在反解式 (4) 后，是 $B$ 的反对称部分与 $\epsilon$ 的收缩；
反对称矩阵到三向量的这张映射可逆，故该部分为零。
含一个时间指标、三个空间指标的 Bianchi 恒等式收缩给出 $\operatorname{tr}B=0$。

反之，式 (40) 从每对实对称无迹矩阵构造代数 Weyl 张量。
它满足指标对对称性；纯空间 Bianchi 恒等式由代入四个 delta 项得到。
一个时间指标的 Bianchi 恒等式为 $\epsilon_{jkl}B_{il}$ 的循环和；
三个空间指标互异时它是 $\epsilon_{ijk}\operatorname{tr}B=0$，重复指标情形由 $B$ 对称抵消。
两个时间指标的情形由 $E$ 对称得到。
$00$ Ricci 收缩是 $\operatorname{tr}E=0$；混合收缩因 $B$ 对称为零；
空间收缩的时间贡献 $-E_{ij}$ 与 $\sum_kC_{ikjk}=E_{ij}$ 抵消，故全部 Ricci 收缩为零。
这证明式 (34)–(35) 的存在性、实性及全部代数假设，并证明 $E=B=0$ 当且仅当 $C=0$。
该重建也是 [WCN §5.1，`eq:Cdag-reconstr`](https://arxiv.org/abs/2007.15384v2) 的实分量表达。

## H.4.8 原始来源 {#sec-ou-apph-weyl-spectrum-sources}

- **FS**：Joan Josep Ferrando、Juan Antonio Sáez，*On the Bel radiative gravitational fields*，
  Classical and Quantum Gravity **29**（2012），075012，
  [10.1088/0264-9381/29/7/075012](https://doi.org/10.1088/0264-9381/29/7/075012)，
  [arXiv:1111.2755v2](https://arxiv.org/abs/1111.2755v2)。采用 §3 的张量归一化、§§4–6 的密度界与主观察者、
  §6 定理 3–4、附录 B 的典范形及附录 C 的严格不等式。式 (18) 的混合系数采用 WCN 的更正。
- **WCN**：Lode Wylleman、L. Filipe O. Costa、José Natário，
  *Poynting vector, super-Poynting vector, and principal observers in electromagnetism and general relativity*，
  Classical and Quantum Gravity **38**（2021），165009，
  [10.1088/1361-6382/abfd93](https://doi.org/10.1088/1361-6382/abfd93)，
  [arXiv:2007.15384v2](https://arxiv.org/abs/2007.15384v2)。采用 §3 的观察者、Hodge 与自对偶约定，
  §5.1 的算子、迹不变量、密度、主观察者充要条件及 I/D/O 轨迹，以及 §5.3 的 $r_i$ 与更正后的密度公式。
- **密度字典**：[《量子计算的几何直觉》中文版的 Petrov 与 Bel–Robinson 条目，第 3 款](../../quantum-geometry/zh/ch34-s24-interaction-sign-and-sagitta-composition.md#thm-ch34-petrov-and-bel-robinson-dominant-superenergy-4d)
  仅用于式 (12)。其二元四次式不变量名称和形式验证说明不替代本节的迹约定与书面论证。

从取值域转向逐观察者比较，下一步是把 $\Phi_C:u\mapsto\kappa_C(u)$ 当作一个带固定标签的函数。
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres)先提取它确定的张量数据，再解析剩余对偶相位。
