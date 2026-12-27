# 实际 ξ 标量采集与有限窗口单重性半判定 {#sec-om-appc-actual-xi-acquisition}

[无限出现谱的上峰证书](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate)需要完整读数，不能把截断零点表当作完整源。本节对实际黎曼 ξ 函数给出这个读数的数学上可计算的供应方式：先从补偿后的零点展开取得精确标量，再用无极点的 θ 积分和有理误差包围取得报告，最后接入闭窗口二分。随后比较两种无需 RH 的机制：轮廓总计数与互不相交的单零点圆盘，以及直接排除函数与导数共同零点的有限覆盖。除[碰撞反例](#sec-om-appc-contour-collision)中所引的冻结声明外，全部新增论证均为**手工推导**；该声明只涉及两个二次式的取值与增量，不涉及 ξ。这里没有实现或运行经认证的 ξ 评估器，没有取得任何实际零点窗口的单重性证书，也没有证明全高度零点单重性。

## 实际补偿展开固定完整读数 {#sec-om-appc-xi-scalar-identity}

取库中确切的整函数 $\xi=\mathtt{xiReading}$。在 $s\ne0,1$ 时，

$$
\xi(s)=\frac{s(s-1)}2\pi^{-s/2}\Gamma(s/2)\zeta(s),
\qquad \xi(0)=\xi(1)=\frac12.
$$

在 $\Gamma(s/2)$ 的极点处，上式的 Γ–ζ 乘积按解析延拓理解，不逐项相乘全函数化的特殊函数值。下述标量上峰探针均满足 $\operatorname{Re}s>1/2$，避开这些极点。

令 $L=\xi'/\xi$，只在 ξ 非零处使用此商。库中的[归一化预解式恒等式](https://github.com/the-omega-institute/trureturing/blob/1ae44ef889589c757a43a8c922bb91d4835d4638/D5/S3/Zeros/Resolvent/XiNormalizedResolvent.lean#L311)对完整非平凡零点数据给出绝对收敛展开

$$
\sum_n m_n\left(\frac1{s-\rho_n}+\frac1{\rho_n}\right)=L(s)-L(0).
$$

$\rho_n$ 互异，$m_n$ 为正整数解析重数。由[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$\rho_n=1/2+i\gamma_n$，其中 $\gamma_n\in\mathbb R$；已有零点求和结果给出 $\sum_n m_n/(1+\gamma_n^2)<\infty$。保留正负两侧的全部纵坐标和每个重数。数据只用于证明，不作为下述算法的输入。

固定有理数 $c$ 和正有理数 $h$，置 $s=1/2+h+ic$、$s^*=1-\overline s=1/2-h+ic$。实际 ξ 的零点恰为非平凡零点，所以 RH 保证这两处非零；当 $s=1$ 时使用整函数值 $1/2$。反射和共轭恒等式及其导数给出 $L(s^*)=-\overline{L(s)}$。先相减两处的绝对收敛展开，消去 $L(0)$ 和**每一项补偿**。逐项计算

$$
\frac1{h+i(c-\gamma_n)}-\frac1{-h+i(c-\gamma_n)}
=\frac{2h}{(c-\gamma_n)^2+h^2},
$$

即得完整的单位出现读数

$$
U_h(c):=\sum_n\frac{m_nh^2}{(\gamma_n-c)^2+h^2}
=h\operatorname{Re}L(1/2+h+ic).
$$

这推广了库中已有的[中心为零的锚点公式](https://github.com/the-omega-institute/trureturing/blob/1ae44ef889589c757a43a8c922bb91d4835d4638/D5/S3/Analytic/ShiftedXiPoisson/ActualXiInteriorCoefficient.lean#L147)，并非另造零点理论。因使用确切的 ξ 展开，背景已经固定为零；额外乘上某个整函数的模型不能直接继承公式。没有取发散的无补偿复数级数，也没有遗漏尾项。

## 无极点的 θ 积分与显式包围 {#sec-om-appc-xi-theta-enclosures}

置 $\psi(x)=\sum_{n\ge1}e^{-\pi n^2x}$。在整个复平面上，

$$
\begin{aligned}
I(s)&=\int_1^\infty\psi(x)\bigl[x^{s/2-1}+x^{(1-s)/2-1}\bigr]\,dx,\\
J(s)&=\int_1^\infty\psi(x)\frac{\log x}{2}
\bigl[x^{s/2-1}-x^{(1-s)/2-1}\bigr]\,dx,\\
a(s)&=s(s-1)/2,\\
\xi(s)&=1/2+a(s)I(s),\\
\xi'(s)&=(s-1/2)I(s)+a(s)J(s).
\end{aligned}
$$

为说明归一化，先在 $\operatorname{Re}s>1$ 将完成 ζ 的 Mellin 积分在一处分开，在下半段代入 $x=1/y$，使用 $1+2\psi(x)=x^{-1/2}[1+2\psi(1/x)]$。两个初等积分合为 $-1/s-1/(1-s)$，其余为 $I(s)$；乘以 $a(s)$ 后恰得常数 $1/2$。θ 的指数衰减在每个紧 $s$ 集上一致控制积分及其导数，故 $I$ 为整函数，$I'=J$；解析延拓给出包括 $0,1$ 在内的公式。这与库的去极点完成 ζ 约定一致，未改变 ξ 的定义。

下面给出收敛的有效误差，而不再要求一个积分预言机。对固定有理复数 $s=\sigma+it$，选整数 $k\ge0$ 和有理数 $B$，使

$$
k\ge\sigma/2-1,\qquad k\ge(1-\sigma)/2-1,
\qquad B\ge|\sigma|+|t|+3.
$$

记 $\alpha=s/2-1$、$\beta=(1-s)/2-1$，$q=x^\alpha+x^\beta$、$r=(\log x/2)(x^\alpha-x^\beta)$，正 $x$ 上的幂用实对数定义。由 $|\alpha|+|\beta|\le|s|+5/2\le B$ 和 $\log x\le x$，对 $x\ge1$ 有

$$
|q|\le2x^k,\quad |r|\le x^{k+1},\quad
|\partial_xq|\le Bx^k,\quad
|\partial_xr|\le(1+B/2)x^k.
$$

令 $\psi_N$ 只求和 $1\le n\le N$，$N\ge1$，$a_N=3(N+1)^2$。用 $3<\pi<4$、$e^{-3}<1/2$ 及 $n=N+1+j$ 时的 $n^2\ge(N+1)^2+j$，几何求和给出

$$
\begin{aligned}
0\le\psi(x)&\le2e^{-3x},&
0\le\psi(x)-\psi_N(x)&\le2e^{-a_Nx},\\
\psi_N(x)&\le2,&
|\psi_N'(x)|&\le4\sum_{n\ge1}n^2 2^{-n}=24.
\end{aligned}
$$

对 $a>0$、整数 $j\ge0$、$X\ge1$，分部积分从 $j=0$ 归纳得到

$$
E_j(X;a):=e^{-aX}\sum_{v=0}^j
\frac{j!}{(j-v)!}\frac{X^{j-v}}{a^{v+1}}
=\int_X^\infty x^je^{-ax}\,dx.
$$

选有理数 $X>1$，用 $[1,X]$ 上的 $\psi_N$ 替换完整积分，两个绝对误差分别不超过

$$
\delta_I=4E_k(X;3)+4E_k(1;a_N),\qquad
\delta_J=2E_{k+1}(X;3)+2E_{k+1}(1;a_N).
$$

第一项控制无穷积分尾，第二项将遗漏的 θ 尾保守地积分到无穷。两者均可任意缩小。截断后的两个被积函数在 $[1,X]$ 上的导数范数界为

$$
C_I=(48+2B)X^k,\qquad
C_J=24X^{k+1}+(2+B)X^k.
$$

因此 $m$ 等分的左 Riemann 和分别再增加至多 $C_I(X-1)^2/(2m)$、$C_J(X-1)^2/(2m)$ 的误差：每段积分被积函数到左端值的差，使用 $C|x-x_{\mathrm{left}}|$ 并求和即可，复数值也成立。若每个节点的被积函数报告误差不超过 $\eta$，再加 $(X-1)\eta$。

节点均为有理数；$\pi,\exp,\log,\sin,\cos$ 可用有理范围约化和带余项的级数任意精细地包围，复幂由这些函数组成。有限节点运算也返回有理复数中心与经证明的绝对半径。先增大 $X,N$ 使两种尾误差落入预算，再增大 $m$ 并细化节点包围；上述界保证每一步搜索终止。尾界中的指数也取有理向上包围。结合 $I,J$ 的报告与 ξ 公式，能对任意小正有理数 $\varepsilon_a,\varepsilon_b$ 构造有理复数 $a,b$，满足

$$
|\xi'(s)-a|\le\varepsilon_a,\qquad
|\xi(s)-b|\le\varepsilon_b.
$$

具体地，$I,J$ 的误差 $d_I,d_J$ 分别传成 $|a(s)|d_I$ 和 $|s-1/2|d_I+|a(s)|d_J$，系数范数取有理上界即可。$a(s)=0$ 时直接用 ξ 的精确值和剩余导数公式，不除以 $s$ 或 $s-1$。这证明了经认证评估方式的可计算存在性，未提供其实现、实际运行或有效率的位复杂度界。

## 商误差细化在每个探针终止 {#sec-om-appc-xi-quotient-refinement}

对上式的报告置 $r=\max(|\operatorname{Re}b|,|\operatorname{Im}b|)$、$A=|\operatorname{Re}a|+|\operatorname{Im}a|$。当 $d=r-\varepsilon_b>0$ 时，$|b|\ge r>0$、$|\xi(s)|\ge d$，并有

$$
\left|\frac{\xi'(s)}{\xi(s)}-\frac ab\right|
\le\frac{\varepsilon_a}{d}+\frac{A\varepsilon_b}{dr}.
$$

证明只需将差写为 $(\xi'-a)/\xi+a(b-\xi)/(\xi b)$ 并逐项估计。因此有理数

$$
u=h\operatorname{Re}(a/b),\qquad
e=h\left(\frac{\varepsilon_a}{d}+\frac{A\varepsilon_b}{dr}\right)
$$

满足 $|u-U_h(c)|\le e$。不断细化使两种半径趋零，直到 $d>0$ 且 $e\le1/10$。由冻结 RH 在此处保证的 ξ 非零性，$b$ 趋于非零值，$r$ 趋于正数，$A$ 有界，故两个检验最终都通过，无需预先给出 ξ 的非零下界。$a/b$ 是精确的有理复数；若另做舍入，必须另加舍入误差。

θ 积分本身不使用 RH；RH 用于将商识别为完整正峰读数，以及保证商细化在每个请求处终止。这使用了已有证明，不是独立 RH 证明。逐查询终止没有给出随 $h$ 缩小或 $|c|$ 增长的一致精度或时间界。

## 闭有理窗口的无读数预言机半判定 {#sec-om-appc-xi-window-semidecision}

固定有理数 $A<B$，在 $I=[A,B]$ 上运行已有的上峰二分。每个闭单元 $[a,b]$ 取 $h=b-a$、$c=(a+b)/2$，用上节取得 $u,e$；仅在 $u+e<8/5$ 时接受，否则细分为两个闭子单元并按广度优先处理。单元数据和比较均为有理数，每次采集都终止。

单元内每次出现距中心不超过 $h/2$，对 $U$ 贡献至少 $4/5$。两次出现，包括同一双零点或端点的两次出现，迫使 $U\ge8/5$，故不可能被接受。有限接受覆盖因此证明窗口内全部非平凡零点单重，无需输入零点表或计数。

反之，若 $I$ 内所有零点都单重，取任意 $R>0$。互逆平方可求和性保证 $[A-R,B+R]$ 内仅有有限次出现，记数为 $N_R$；其中窗外重复值距 $I$ 为正，互异值有正的最小间距。因此可取 $r_0>0$，使任意 $c\in I$ 的 $r_0$ 邻域至多有一次局部出现。其余局部项合计至多 $h^2N_R/r_0^2$，而[无限出现谱的上峰证书](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate)中已证明有限的完整外部系数 $C_R$ 控制所有外部项。于是

$$
U_h(c)\le1+h^2(N_R/r_0^2+C_R).
$$

深度足够大时附加项不超过 $1/8$，且每个允许报告均满足

$$
u+e\le U_h(c)+2e\le\frac98+\frac15=\frac{53}{40}<\frac85.
$$

该层以前仅有有限个单元，每次评估均终止，该层所有被访问单元都会接受。因此整个算法**恰在闭窗口内全部零点单重时终止**。若有重零点，每一层都有包含它的失败子单元，连共享端点也如此，故不能终止。用于终止证明的 $r_0,N_R,C_R$ 是存在性证明对象，不是隐含的算法输入。

这里消除了单次完整读数的预言机要求；未实现的数学构造仍不是已经执行的认证程序。未完成的搜索不提供否定结论，没有计算出任意简单窗口的一致停止深度，更没有证明全高度单重性。给定有限深度时，搜索会终止并将未决叶标作“不确定”；只有另给前节的有效定量界及分离或重复承诺，才能将其变为双向有限判别。数学上的有理探针位置是精确的，物理登记仍须另计位置误差。一般 Hecke、Dedekind、Artin GRH 及各独立 RH 路线的实际源实现和全局传递问题，均未因此解决。

## 无需 RH 的轮廓总计数与单零点圆盘 {#sec-om-appc-contour-certificate}

正标量峰需要实零点位置；复轮廓可直接计入轮廓内部的全部零点。以下仍是**手工推导**，将经典辐角原理与 Rouché 方法组装为有限有理证书，不宣称新的复分析原理或已实现的验证器。

设 $f$ 是不恒为零的整函数。假定每个有理复点处的 $f,f'$ 均可按任意给定正有理绝对误差取得有理复数包围，并且每次请求都会终止；在任意闭有理矩形上，可取得正有理上界 $M_1\ge|f'|,M_2\ge|f''|$。固定闭有理矩形 $K$，允许退化为线段。证书选取严格包含 $K$ 的开有理矩形 $R$，认证其边界非零及内部总零点数 $k\ge0$（计解析重数），再给出严格位于 $R$ 内的 $k$ 个两两不相交的闭有理圆盘，每盘恰有一个零点。圆盘不必几何覆盖 $K$：总计数排除了其余零点。$k=0$ 也合法，认证无零点。

**整个边界的误差。** 将 $\partial R$ 沿逆时针方向分成轴平行有理小段，连续顶点为 $z_j$，末点回到首点。记 $d_j=z_{j+1}-z_j$、$\ell_j=|d_j|$，故 $\ell_j$ 有理。在左端点取得

$$
|f(z_j)-a_j|\le e_{0j},\qquad
|f'(z_j)-b_j|\le e_{1j},
\qquad 0<r_j\le|a_j|,\quad A_j\ge|b_j|.
$$

这里 $a_j,b_j$ 是有理复数，其余量有理、误差非负；有理模长上下界由平方比较与平方根二分取得。取闭 $R$ 上的导数界，并要求共同的有理数 $\delta>0$ 满足

$$
r_j-e_{0j}-M_1\ell_j\ge\delta>0.
$$

沿每段积分 $f'$，得到整条边界上 $|f|\ge\delta$，包括所有角点及闭合段。拆分商之差为 $(f'-b_j)/f+b_j(a_j-f)/(fa_j)$，便有节点误差与边界导数界

$$
\eta_j=\frac{e_{1j}}\delta+\frac{A_je_{0j}}{\delta r_j},\qquad
\left|\frac{f'(z_j)}{f(z_j)}-\frac{b_j}{a_j}\right|\le\eta_j,
\qquad B=\frac{M_2}\delta+\frac{M_1^2}{\delta^2}\ge|(f'/f)'|.
$$

所以有理复求积及其有理误差满足

$$
Q=\sum_jd_j\frac{b_j}{a_j},\qquad
E=\sum_j\ell_j\eta_j+\frac B2\sum_j\ell_j^2,
\qquad
\left|\int_{\partial R}\frac{f'}f\,dz-Q\right|\le E.
$$

证明最后一式时，沿每段积分 $|g(z)-g(z_j)|\le B|z-z_j|$，其中 $g=f'/f$；产生 $B\ell_j^2/2$，节点误差另加 $\ell_j\eta_j$。复增量 $d_j$ 保留方向，没有将轮廓积分换成弧长积分。

**用有理不等式识别整数。** 取有理包围 $|\pi-p_0|\le e_\pi$，令 $p_-=p_0-e_\pi>0$。对候选整数 $k\ge0$ 定义

$$
D_k=|\operatorname{Re}Q|+|\operatorname{Im}Q-2p_0k|+2ke_\pi,
\qquad D_k+E<p_-.
$$

这个严格测试保证 $R$ 内恰有 $k$ 个零点，计重数。为说明所用解析事实，先从 $f$ 中除去闭矩形内有限多个零点的因子 $(z-\rho)^{m_\rho}$。边界非零，除后函数在闭矩形的某个邻域内解析且非零，其对数导数的积分由 Cauchy 定理为零。每个零点因子贡献 $2\pi i m_\rho$，故真实积分为 $2\pi iN$，$N$ 是实际非负整数总数。上述误差给出

$$
2\pi|N-k|\le E+D_k<p_-\le\pi,
$$

只能有 $N=k$。库中已有包含相同解析重数的[加权矩形辐角原理](lean:D5/S3/Weil/ZetaAnalytic/RectangleLogDeriv.rectangleIntegral'_mul_logDeriv)，取权函数为一即可提供该解析接口；有限包围、整数测试及下述单重性组装仍未在 Lean 中验证。

**每个圆盘的局部证书。** 对有理中心 $q$、半径 $r>0$，从点包围取得有理界 $u\ge|f(q)|$、$0<v\le|f'(q)|$：模长上界加值误差，导数模长下界减导数误差。要求

$$
u+\frac{M_2}2r^2<vr.
$$

沿 $q$ 到 $z$ 的线段两次积分 $f''$，得 $|f(z)-f(q)-f'(q)(z-q)|\le M_2|z-q|^2/2$。因此圆周上 $f$ 与 $f'(q)(z-q)$ 之差的模严格小于后者。具体地，

$$
F_t(z)=f'(q)(z-q)+t\bigl[f(z)-f'(q)(z-q)\bigr],
\qquad 0\le t\le1
$$

在圆周上始终非零。圆周与参数区间的乘积紧致，分母有共同正下界，故 $\int F_t'/F_t$ 连续依赖 $t$。圆周版的因子分解与 Cauchy 论证说明除以 $2\pi i$ 后是整数，因此恒定；$t=0$ 时为一，$t=1$ 时也为一。正解析重数之和为一，恰好意味着单个单零点，圆周上也无零点。

四个坐标不等式检验圆盘严格位于 $R$；不同圆盘要求 $|q_i-q_j|^2>(r_i+r_j)^2$，这是有理比较。$k$ 个圆盘共占据 $k$ 个计重数零点，等于全 $R$ 计数，故没有漏根。于是 $K$ 内全部零点均单重，连其边界也包括在内。

## 证书何时存在：闭窗口的完整性 {#sec-om-appc-contour-completeness}

反过来，假设 $K$ 内全部零点单重。$K$ 的一个固定紧邻域只含有限多个零点，其中的重零点均在 $K$ 外，离 $K$ 有正距离。故可取足够薄、无重零点的外圈，再选严格包含 $K$ 的有理矩形 $R$ 位于其中；四条边避开有限多个零点坐标。$R$ 内仅有有限多个单零点，记其数为 $k$。

固定闭 $R$ 上的 $M_2$。对每个零点 $\rho$，令 $d=|f'(\rho)|>0$；选足够小的正有理半径 $r$ 及有理中心 $q$，使 $|q-\rho|<r/8$、$M_2r\le d/8$，且所有闭盘互不相交并严格在 $R$ 内。Taylor 估计给出

$$
|f(q)|\le\frac{dr}8+\frac{M_2r^2}{128}
\le\frac{129}{1024}dr<\frac{dr}4,
\qquad
|f'(q)|\ge d-\frac{M_2r}8\ge\frac{63}{64}d>\frac d2.
$$

足够精确的点包围给出 $u<dr/4$、$v>d/2$；又 $M_2r^2/2\le dr/16$，所以圆盘严格测试通过。未知根与 $d$ 仅用于存在性证明，不作为算法输入。

边界上 $|f|$ 有正最小值 $\mu$。固定有理 $0<\delta<\mu/4$，细化边界分段及点误差即可满足边界下界。此后 $M_1,M_2,\delta$ 固定，随网格及误差趋零，$E\to0$、$Q\to2\pi ik$；再细化 π 包围，便有 $D_k\to0$，整数测试也通过。$k=0$ 时不需要圆盘。

公平枚举有限有理矩形、分段、圆盘、整数及所请求的精度和有理界。每个候选仅发出有限次指定精度求值请求，每次均终止，其余几何与误差测试均为有理运算；边界不满足下界就拒绝，不能在坏边界候选内部无限细化商。简单的 $K$ 存在某个成功候选，最终必被访问；含重零点的 $K$ 由可靠性绝不会接受。因此搜索**恰在闭 $K$ 内全部零点单重时终止**，无零点的情形也包括在内。未完成不提供否定答案；仅凭定性单重性，这个论证没有给出停止界。

## 实际 ξ 的有效紧集界与完整高度带 {#sec-om-appc-contour-actual-xi}

取 $f(z)=\xi(1/2+iz)$。因为 $f(i/2)=\xi(0)=1/2$，它不恒为零。前述无极点 θ 表达式已在所有有理复点供应 $f,f'$ 的任意精度包围；这里只复用不依赖 RH 的原始整函数求值，不复用以 RH 保证正性及非零的标量商供应器。

还须给出有效紧集导数界。令 $T=I''$，对积分再求一次导数，得

$$
\begin{aligned}
T(s)&=\frac14\int_1^\infty\psi(x)(\log x)^2
\bigl[x^{s/2-1}+x^{(1-s)/2-1}\bigr]\,dx,\\
\xi''(s)&=I(s)+2(s-1/2)J(s)+a(s)T(s).
\end{aligned}
$$

同一个紧集指数控制允许两次微分。在变换后的紧矩形取整数 $H\ge1$ 使 $|s|\le H$，再取整数 $k\ge H$。对 $x\ge1$，两个幂的模均不超过 $x^k$，且 $\log x\le x$。定义正有理数

$$
B_j=\sum_{v=0}^j\frac{j!}{(j-v)!3^{v+1}},\qquad
\int_1^\infty x^je^{-3x}\,dx=e^{-3}B_j\le B_j.
$$

积分恒等式由分部积分递推。结合 $\psi(x)\le2e^{-3x}$，得到 $|I|\le4B_k$、$|J|\le2B_{k+1}$、$|T|\le B_{k+2}$。令 $A_0=H(H+1)/2$、$A_1=H+1/2$，则可取

$$
\begin{aligned}
M_1&=1+4A_1B_k+2A_0B_{k+1},\\
M_2&=1+4B_k+4A_1B_{k+1}+A_0B_{k+2}.
\end{aligned}
$$

这里 $|a|\le A_0$、$|s-1/2|\le A_1$，而 $f',f''$ 的链式法则因子分别为 $i,-1$，模均为一。在给定有理 $z$ 矩形上，任取整数 $H\ge1/2+\max|\operatorname{Re}z|+\max|\operatorname{Im}z|$ 且 $H\ge1$ 即可。这些界只需有限有理运算，但可能很大，不构成实际效率结论。

对有理 $A<B$，取

$$
K=[A,B]+i[-1/2,1/2].
$$

映射 $s=1/2+iz$ 满足 $\operatorname{Re}z=\operatorname{Im}s$、$\operatorname{Im}z=1/2-\operatorname{Re}s$。ξ 零点与非平凡 ζ 零点的[现有对应](lean:D5/S3/Analytic/ShiftedXiPoisson/ShiftedPoissonSemigroup.xiReading_eq_zero_iff_nontrivial)不依赖 RH，故 $K$ 包含闭高度带 $[A,B]$ 内的全部非平凡零点。在开临界带内连接 ξ 与 ζ 的解析因子非零，仿射坐标导数 $i\ne0$，因而保留解析重数。于是证书存在，当且仅当该闭高度带内全部非平凡 ζ 零点单重；外矩形的严格包含保留了边界高度。

该方法不用零点表、出现次数或间隙预言机，也不使用 RH；它用复函数包围、边界非零、总计数与局部隔离取代正实零点测度。它只认证单重性，没有证明零点位于临界线，因而不是独立 RH 证明。数学上的有限证书构造尚未经实现或 Lean 检查，没有认证任何实际高度带，也没有证明其证书更小、更快或给出全高度单重性判定。

## 无计数的值与导数共同裕量 {#sec-om-appc-joint-margin-certificate}

轮廓证书同时输出总零点数；若只问闭窗口内是否全为单零点，可以直接排除 $f,f'$ 的共同零点。设非退化闭有理矩形 $K=[a,b]+i[c,d]$ 包含在紧凸矩形 $U$ 内，$f$ 在 $U$ 的开邻域上全纯。固定正有理数 $\lambda$，置

$$
J_f(z)=|f(z)|+\lambda|f'(z)|,\qquad
m_f(K)=\min_{z\in K}J_f(z).
$$

则 $K$ 内每个零点均单重，当且仅当 $m_f(K)>0$。证明是：$J_f$ 连续，在非空紧集上取得最小值，且恰在 $f=f'=0$ 时为零；局部 Taylor 展开给出「零点单重当且仅当导数非零」。零点为空时也成立，恒零函数则两侧均不成立。简单零点可以位于边或角上，不需要窗口边界非零。

**有限有理检验。** 给出真正成立的正有理界 $|f'|\le M_1$、$|f''|\le M_2$，适用于整个 $U$。将 $K$ 分割成有限个闭有理矩形 $C_j$，取有理中心 $q_j$ 和至少为半宽加半高的有理半径 $r_j$，故每个 $z\in C_j$ 都满足 $|z-q_j|\le r_j$。取得有理复报告及正有理误差

$$
|v_{0j}-f(q_j)|\le\eta_{0j},\qquad
|v_{1j}-f'(q_j)|\le\eta_{1j}.
$$

对 $k=0,1$，用有理平方根二分取得非负有理数 $l_{kj}$，满足

$$
l_{kj}^2\le(\operatorname{Re}v_{kj})^2+(\operatorname{Im}v_{kj})^2
\le(l_{kj}+\eta_{kj})^2.
$$

令 $L=M_1+\lambda M_2$。仅在以下每个有理数均严格为正时接受，返回 $B=\min_jB_j>0$：

$$
B_j=l_{0j}+\lambda l_{1j}-\eta_{0j}-\lambda\eta_{1j}-Lr_j.
$$

沿凸集 $U$ 内从中心到单元中任一点的线段积分，得 $|f(z)-f(q_j)|\le M_1r_j$ 及 $|f'(z)-f'(q_j)|\le M_2r_j$。结合反三角不等式，逐项得到 $J_f(z)\ge B_j$。闭单元覆盖整个 $K$，所以 $J_f\ge B>0$，包括边界、角点与采样未碰到的零点。若在位置 $p_j$ 采集且 $|p_j-q_j|\le\sigma_j$，将半径改为 $r_j+\sigma_j$ 即可，但相关点与连接线段都须在 $U$ 内。算术检验不能自行认证导数界、求值误差或位置界的真实性。

**完整性与停止条件。** 若窗口内全为单零点，则 $m=m_f(K)>0$。取 $n\times n$ 均匀分割，统一半径与误差记为

$$
r=\frac{(b-a)+(d-c)}{2n},\qquad
E=\eta_0+\lambda\eta_1.
$$

模长包围给 $l_k\ge|f^{(k)}(q)|-2\eta_k$，故

$$
B_j\ge J_f(q_j)-3E-Lr\ge m-3E-Lr.
$$

这里有三份误差：复报告、模长包围，以及检验中显式减去的误差。取 $E<m/12$、$Lr<m/4$，便有 $B_j>m/2$。无需将未知 $m$ 输入算法：依次取 $n=2^t$、$\eta_0=\eta_1=2^{-t}$，每一阶段仅做有限个指定精度的求值和有理检验。若每次求值都终止，每阶段即终止，且充分晚的阶段必接受。含重零点时，可靠性保证任何阶段都不接受。因此这仍是**恰在窗口单重时终止的半判定**，不提供对重零点窗口的有限否定。

若另给 $m_f(K)\ge m_*>0$，取 $E<m_*/12$ 和整数 $n>2L((b-a)+(d-c))/m_*$ 即足够。这是本均匀覆盖的 $n^2$ 次联合值／导数请求，或 $2n^2$ 次单独复求值的充分上界；不宣称最优或多项式时间。二维覆盖可能比轮廓或有分离承诺的自适应标量方案昂贵。

对实际 $f(z)=\xi(1/2+iz)$，直接复用前节不依赖 RH 的原始 θ 求值构造和有效 $M_1,M_2$，不经过标量商。取 $K=[A,B]+i[-1/2,1/2]$ 时，同一无条件零点对应与重数传递保留闭高度带内全部非平凡零点。因此这里无需实零点定位、零点表、总计数、隔离圆盘或边界非零。其求值器仍未实现，证明仍为手工推导；没有取得实际高度带证书，也没有证明临界线位置或全高度单重性。

## 扰动稳定性与归一化代价 {#sec-om-appc-joint-margin-stability}

接受所得的 $B$ 还连接到函数空间中的稳定性。若 $g$ 在 $K$ 的邻域上全纯，且

$$
\sup_K|g-f|+\lambda\sup_K|g'-f'|<B,
$$

则反三角不等式给 $J_g>0$，故 $K$ 内每个 $g$ 零点均单重。这没有保持根数：单零点仍可穿过窗口边界。若 $f,g$ 在闭外圈 $K_\rho=\{z:\operatorname{dist}(z,K)\le\rho\}$ 的邻域上全纯，$\rho>0$，且 $\sup_{K_\rho}|g-f|\le\delta$，Cauchy 导数公式在每个以 $z\in K$ 为中心、半径 $\rho$ 的圆上给 $|g'(z)-f'(z)|\le\delta/\rho$。于是

$$
\delta(1+\lambda/\rho)<B
$$

也足够。外圈与其上的全纯性是真正前提，不能用仅在 $K$ 上的值误差替代。

数值裕量随归一化改变。设 $g=uf$，$u$ 全纯且在 $K$ 邻域非零，在 $K$ 上有 $0<\alpha\le|u|\le A$、$|u'|\le\beta$。乘积法则与其三角逆式分别给

$$
\frac{\alpha^2}{\alpha+\lambda\beta}J_f
\le J_g\le(A+\lambda\beta)J_f.
$$

上界由 $|g'|\le\beta|f|+A|f'|$ 得到。下界使用 $|f|\le|g|/\alpha$、$|f'|\le|g'|/\alpha+\beta|g|/\alpha^2$，从而 $J_f\le(1/\alpha+\lambda\beta/\alpha^2)J_g$。零点重数不变，裕量、导数界与采集成本却会变。对 $h(z)=f(az+b)$、$a\ne0$，权重精确变为 $J_{h,\lambda}(z)=J_{f,\lambda|a|}(az+b)$；ξ 的旋转满足 $|a|=1$。

完整覆盖与正则性不能省去。对任意有限个不同采样点 $q_1,\ldots,q_N$，$N\ge1$，及内部未采样点 $w$，置

$$
\begin{aligned}
P(z)&=\prod_j(z-q_j)^2,& a_0&=-1/P(w),\\
b_0&=-P'(w)a_0/P(w),& g(z)&=1+P(z)[a_0+b_0(z-w)].
\end{aligned}
$$

直接代入给 $g(q_j)=1$、$g'(q_j)=0$，与无零点函数 $f=1$ 的全部样本相同，却有 $g(w)=g'(w)=0$。没有断言此多项式满足任何另行固定的导数界；它本身在紧集上当然有有限导数界。反例说明有限精确样本不能供应缺失的全域界，不反驳带有真实导数界的覆盖证书。

## 碰撞仍然限制统一绝对精度 {#sec-om-appc-contour-collision}

固定包含 $[-1,1]$ 的矩形，比较有理 $0<\varepsilon<1$ 时的 $f_\varepsilon(z)=z^2-\varepsilon^2$ 与 $f_0(z)=z^2$。前者有两个单零点，后者在零处为双零点，但在每个复点上

$$
|f_\varepsilon-f_0|=\varepsilon^2,\qquad
f_\varepsilon'=f_0'=2z.
$$

共同值报告 $z^2-\varepsilon^2/2$、绝对误差 $\varepsilon^2/2$ 及精确导数报告 $2z$ 同时兼容两者，连精确总计数二都相同。这一比较的代数部分是[冻结声明](lean:D5/S3/Algebra/RootDifferenceProducts.double_root_within_every_budget)：在任意交换环上（载体取在最低宇宙层，即 Lean 中的 `Type`），$z^2$ 与 $z^2-e^2$ 处处相差常数 $e^2$，增量处处相同，后者等于 $(z-e)(z+e)$；对每个正有理预算 $b$，都有正有理数 $e$ 满足 $e^2\le b$ 与 $e\ne-e$。它在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。因此在这个解析函数类上，任意正的固定绝对值误差预算都不能普遍区分单根与双根。这个反例族不是实际 ξ 的替代实现，也不是实际 ξ 运行时间的下界。

共同裕量也保留这个二次尺度。对 $\lambda\ge\varepsilon/2$，恰有 $m_{f_\varepsilon}(K)=\varepsilon^2$。令 $r=|z|$，反三角不等式给 $J_{f_\varepsilon}(z)\ge|r^2-\varepsilon^2|+2\lambda r$。当 $r\le\varepsilon$，右侧为 $\varepsilon^2+r(2\lambda-r)\ge\varepsilon^2$；当 $r\ge\varepsilon$，它递增且至少为 $2\lambda\varepsilon\ge\varepsilon^2$。在 $z=0$ 取等号。两候选的所有正阶导数都相同，故精确导数数据也消不掉值报告的碰撞歧义。固定 $\lambda$、窗口与导数界时，前述均匀充分网格可取 $n=O(\varepsilon^{-2})$、单元数 $O(\varepsilon^{-4})$；这是该覆盖的充分成本，不是所有证书的下界。

对单根 $\pm\varepsilon$ 取盘半径 $r=\varepsilon/2$、$M_2=2$，局部精确裕量为 $|f_\varepsilon'(\varepsilon)|r-M_2r^2/2=3\varepsilon^2/4$。值报告以零为中心、误差为 $e_0$，导数报告以 $\pm2\varepsilon$ 为中心、误差为 $e_1$ 时，下式保证局部测试通过：

$$
e_0+\frac\varepsilon2e_1<\frac34\varepsilon^2.
$$

该式也保证导数下界为正，显示这些圆盘所需的二次值精度与一次导数精度尺度；没有宣称所有解析证书的最优复杂度。每份被接受的证书都有有限严格裕量，而无限制搜索仍只是半判定，两者相容。
