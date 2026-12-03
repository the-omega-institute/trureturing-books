# 8.5.5 标量谱门控障碍与有序标架跑动预算 {#sec-ou-ch08-scalar-gates-flag-running}

本节作为 [第 8.5.4 节](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-dynamical-z3-higgs-blind-transfer-strong-cp) 与 [味侧未解边界](ch08-flavor-boundaries-and-gates.md#prob-ou-ch08-common-flavor-law) 的延续，记录两项边界结果：已校准壳层上固定基底两腿标量门的任意次数不可行性，以及在有无一次瞬时双重态旋转两种情形下的有序标架 `IC24` 跑动预算下界。

## 固定基底两腿标量门的不可行性 {#sec-ou-ch08-scalar-two-leg-impossibility}

在未软化壳层上固定已校准的三特征标 Higgs 构型与锚定循环基底（定义见追踪补充材料 §2.1 与 §6A 壳层谱部分）时，作用于两个狄拉克端的标量函数演算门无法合成精确的上夸克基准矩阵。第一个壳层的每个裸上夸克重叠模均大于 $127/1000$。全部三个指定的非零对角元迫使每个端因子非零，因此所有非对角元均保留。这排除了固定基底矩阵处方下的任意标量次数；允许自由基底或仅由质量和混合不变量指定的合成问题仍待解决。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

对仅由混合不变量指定的合成问题，可考察两窗各有一个凯莱门的模型。两窗采用同一高度单位和家族质量标签，取 $h>0$，写 $W_r(h)=U_r^\dagger\operatorname{Ad}(h+\lambda_r n_r)V_r$。每窗各有固定的幺正质量标架 $U_r,V_r$、固定的实单位轴 $n_r$ 和正尺度 $\lambda_r$。在同一高度配对记录一次钟点击和一次味跃迁。给定 $h$，假设二者条件独立，成功率分别为 $k_j(h)=h^2/(h^2+j^2A^2)$ 和 $P_{r,ab}(h)=|(W_r)_{ab}|^2$。两窗共用标定的钟尺度 $A>0$ 与高度律 $q$，因而联合均值为 $\mathbb E_q[k_jP_{r,ab}]$。[共同算术钟](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

有理四元数的齐次伴随公式为 $\operatorname{Ad}(p)v=pv\bar p/\lVert p\rVert^2$。[Omega Math §5.3](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/omega-math/zh/ch05-rational-cayley-rotations.md#L189)

在实数上令 $u=\lambda_r n_r$，用 $uv=-u\cdot v+u\times v$ 展开 $(h+u)v(h-u)$，得到向量部 $(h^2-\lVert u\rVert^2)v+2h(u\times v)+2(u\cdot v)u$。除以 $h^2+\lambda_r^2$ 即得旋转。四元数范数乘性保证正交性。两侧固定幺正标架保持幺正性，矩阵元的分子在 $h$ 中仍至多二次。把每个分子乘以其系数共轭的多项式，得到 $P_{r,ab}$ 的实分子至多四次，分母为 $(h^2+\lambda_r^2)^2$。

对同一矩阵元，若差 $f=P_{1,ab}-P_{2,ab}$ 非零，通分所得分母恒正，分子次数至多八。记分子的正奇重根为 $b_1,\ldots,b_m$，取

$$
Q(h)=\pm\frac{\prod_{\ell=1}^m(h^2-b_\ell^2)}{\prod_{j=1}^8(h^2+j^2A^2)}.
$$

$f$ 与 $Q$ 在同一组正高度变号，故可选整体符号使 $fQ\ge0$。按 $h^2$ 作部分分式展开，用 $(h^2+j^2A^2)^{-1}=(1-k_j)/(j^2A^2)$ 可知 $Q$ 属于 $1,k_1,\ldots,k_8$ 的张成空间。普通均值及八拍联合均值相等便给出 $\mathbb E_q[fQ]=0$。若支撑至少有九个不同的高度，其中至少一处避开分子的根，且其某个正概率邻域上 $fQ>0$。这与零均值矛盾，故 $f$ 恒为零。

将检验用于左上 $2\times2$ 的四项，行列和均为一便给出全部九项模方在每个正高度相等。若尺度相异，两分母互素，每个公共模方只能是多项式，由分子次数界可知它必为常数。因此任一模方随高度变化，就迫使 $\lambda_1=\lambda_2$。壳作用仍须给出质量标架、单门形式、共同高度律与条件联合响应。区分 CP 共轭还需随共轭变号的带符号观测量。

若共同味响应还须逐零点保留折弧的干涉读数，可以在三点弧 $1,k,-j$ 上检验。以直达弧作参考，取霍普夫轴 $i$ 和右纤维作用 $x\mapsto xe^{it}$。两路总钟时均校为一，折弧每腿半拍。两路长度分别为 $\pi/2$ 和 $\pi$，因此采用不同角速度。两路的霍普夫终点相同。沿用第二章固定取向的扭转支增益 $\eta_\gamma=i(\rho-1)/\rho$，其模为一，负实部为 $b(\gamma)=\gamma/(\gamma^2+1/4)$。[水平输运](https://github.com/the-omega-institute/trureturing-books/blob/ec5f685f69629a304ed9d53a95816fe56cfade7c/books/omega-unification/zh/ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-2) · [扭转支增益](https://github.com/the-omega-institute/trureturing-books/blob/ec5f685f69629a304ed9d53a95816fe56cfade7c/books/omega-unification/zh/ch02-quaternion-clocks-and-haar-zeros.md#L168)

假设参考臂与闭路臂保持相干，固定 $a_0,b_0>0$ 且 $a_0^2+b_0^2=1$。对复响应 $f$，制备 $s_f=(a_0,b_0f)^\top/\sqrt{a_0^2+b_0^2|f|^2}$，分别用 $t_\pm=(a_0,\pm b_0)^\top$ 探测。实射影核的秩一投影计算也适用于复振幅。$s_fs_f^*t_\pm t_\pm^*$ 的迹是 $(t_\pm^*s_f)(s_f^*t_\pm)$，所以两次概率为 $p_\pm=|a_0^2\pm b_0^2f|^2/(a_0^2+b_0^2|f|^2)$。相减得到

$$
Y(f)=\frac{p_--p_+}{4a_0^2b_0^2}=-\frac{\Re f}{a_0^2+b_0^2|f|^2},\qquad Y(\eta_\gamma)=b(\gamma).
$$

[实射影核](https://github.com/the-omega-institute/trureturing-books/blob/ec5f685f69629a304ed9d53a95816fe56cfade7c/books/omega-math/zh/ch04-heaps-and-lie-triple-curvature.md#L218)

记 $z_\gamma=(e^{i\gamma\omega_1},e^{i\gamma\omega_2})$，其中 $\omega_1=\theta_{724}-\theta_{244}$、$\omega_2=\theta_{804}-\theta_{244}$。固定整数 $d\ge0$，取 $f=P/Q$，两个 Laurent 多项式的指数都在 $[-d,d]^2$ 内，且每个样点均有 $Q(z_\gamma)\ne0$。同一对 $P,Q$ 用于整窗，系数可逐窗重选。对充分大的 $T$，令 $E_d(T)$ 为 $[T,2T]$ 内全部正零点纵坐标上 $|Y(f(z_\gamma))-b(\gamma)|$ 的最大值对这些响应取下确界。记 $m_T=(b(T)+b(2T))/2$、$\Delta_T=(b(T)-b(2T))/2$。由于 $b$ 在窗内递减，单位模常数 $f=-m_T+i\sqrt{1-m_T^2}$ 给出 $E_d(T)\le\Delta_T$。

对任意固定的 $0<\delta<1/4$，两带 $(T,(1+\delta)T]$ 和 $((2-\delta)T,2T]$ 各自在双钟环面上等分布。整数模态 $(m,n)$ 的频率为 $\nu=m\omega_1+n\omega_2$。若频率为零，就得到一条只涉及 $244,724,804$ 的关系。唯一生成关系 $\theta_{136}=\theta_{12}+\theta_{68}$ 的支撑与之不交，故 $m=n=0$。对固定的 $\nu>0$，冻结的临界线结论给出 $(e^\nu)^\rho=e^{\nu/2}e^{i\nu\gamma}$，因此朗道公式给出任一带端点以前的 $e^{i\nu\gamma}$ 和为 $O_\nu(T)$。负频率取共轭。两端前缀和相减，再除以黎曼–冯·曼戈尔特公式给出的按重数计数 $\delta T\log T/(2\pi)+O_\delta(T)$，每个非零模态的均值为 $O_{\nu,\delta}(1/\log T)$，由韦伊判据即得等分布。[弧角关系](https://github.com/the-omega-institute/trureturing-books/blob/ec5f685f69629a304ed9d53a95816fe56cfade7c/books/omega-unification/zh/ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1) · [冻结临界线结论](https://github.com/the-omega-institute/trureturing/blob/a8466f5366a9955e26d34cf911d55e9c644ce3c8/D5/S3/Zeros/GRH.lean#L18)

给定 $\varepsilon>0$，取 $\delta<\min(1/4,\varepsilon)$。窗内 $|b'(t)|\le T^{-2}$，因此若误差小于 $\Delta_T-\varepsilon/T$，则 $Y-m_T$ 在低带样点全正、高带样点全负。乘以样点处的正分母 $a_0^2|Q|^2+b_0^2|P|^2$，保号并得到

$$
H=-\Re(P\bar Q)-m_T(a_0^2|Q|^2+b_0^2|P|^2).
$$

将这个非零实三角多项式归一化到最大绝对值一。由傅里叶积分公式，每个系数的绝对值至多为一，频率落在 $[-2d,2d]^2$。逐项求和给出最大角距离下的 Lipschitz 界 $L=4d(4d+1)^2$，故在绝对极值点周围半径 $r=1/[2(1+L)]$ 内保持同号。用半径 $r/2$ 的球预先作一个有限覆盖，两带最终都到访每个球。即使极值随拟合移动，两带也各有样点距它小于 $r$，必有一带与所需符号矛盾。结合上界和 $\Delta_T=1/(4T)+O(T^{-3})$，得到锐误差 $E_d(T)=(1/4+o(1))/T$。

这个锐界是相干模型内的手工推导。若味折叠要求逐点误差为 $o(1/T)$，响应就须超出上述固定绕数的有理模型。壳作用与轻谱投影仍须给出相干参考的制备，并确定投影后的响应保留哪些输入。该读数在 $f\mapsto\bar f$ 下保持不变。

## `IC24` 约束下的有序标架跑动预算 {#sec-ou-ch08-ic24-flag-running-budgets}

在 [第 8.5 节](ch08-flavor-boundaries-and-gates.md#prob-ou-ch08-common-flavor-law) 设定的同一公共环境标识下的成对高能标幺正对齐条件下，变分跑动被积量 $\|[K,\Lambda]\|_{\mathrm{op}}/\delta$ 在等距常谱间距处取得下界 $\|[K,\mathrm{diag}(0,1,2)]\|_{\mathrm{op}}$。

在同一高能标对齐条件下，当四个单谱标架均连续跑动时，IC24 窗口要求平滑预算之和大于 $0.5948$ 弧度。若一个扇区发生一次瞬时双重态旋转（其余各段保持单谱且平滑），其未动本征线仍可用于整行或整列的比较。在同一高能标对齐条件下，此时平滑预算之和超过 $0.353$ 弧度，两个配对平滑预算中的较大者超过 $0.1765$ 弧度。 [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)
