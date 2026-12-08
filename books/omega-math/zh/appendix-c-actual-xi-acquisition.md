# 实际 ξ 标量采集与有限窗口单重性半判定 {#sec-om-appc-actual-xi-acquisition}

[无限出现谱的上峰证书](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate)需要完整读数，不能把截断零点表当作完整源。本节对实际黎曼 ξ 函数给出这个读数的数学上可计算的供应方式：先从补偿后的零点展开取得精确标量，再用无极点的 θ 积分和有理误差包围取得报告，最后接入闭窗口二分。全部新增论证均为**手工推导，未经 Lean 检查**。这里没有实现或运行经认证的 ξ 评估器，没有取得任何实际零点窗口的单重性证书，也没有证明全高度零点单重性。

## 实际补偿展开固定完整读数 {#sec-om-appc-xi-scalar-identity}

取库中确切的整函数 $\xi=\mathtt{xiReading}$。在 $s\ne0,1$ 时，

$$
\xi(s)=\frac{s(s-1)}2\pi^{-s/2}\Gamma(s/2)\zeta(s),
\qquad \xi(0)=\xi(1)=\frac12.
$$

在 $\Gamma(s/2)$ 的极点处，上式的 Γ–ζ 乘积按解析延拓理解，不逐项相乘全函数化的特殊函数值。下述算法探针均满足 $\operatorname{Re}s>1/2$，避开这些极点。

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

反之，若 $I$ 内所有零点都单重，取任意 $R>0$。互逆平方可求和性保证 $[A-R,B+R]$ 内仅有有限次出现，记数为 $N_R$；其中窗外重复值距 $I$ 为正，互异值有正的最小间距。因此可取 $r_0>0$，使任意 $c\in I$ 的 $r_0$ 邻域至多有一次局部出现。其余局部项合计至多 $h^2N_R/r_0^2$，而前节已证明有限的完整外部系数 $C_R$ 控制所有外部项。于是

$$
U_h(c)\le1+h^2(N_R/r_0^2+C_R).
$$

深度足够大时附加项不超过 $1/8$，且每个允许报告均满足

$$
u+e\le U_h(c)+2e\le\frac98+\frac15=\frac{53}{40}<\frac85.
$$

该层以前仅有有限个单元，每次评估均终止，该层所有被访问单元都会接受。因此整个算法**恰在闭窗口内全部零点单重时终止**。若有重零点，每一层都有包含它的失败子单元，连共享端点也如此，故不能终止。用于终止证明的 $r_0,N_R,C_R$ 是存在性证明对象，不是隐含的算法输入。

这里消除了单次完整读数的预言机要求；未实现的数学构造仍不是已经执行的认证程序。未完成的搜索不提供否定结论，没有计算出任意简单窗口的一致停止深度，更没有证明全高度单重性。给定有限深度时，搜索会终止并将未决叶标作“不确定”；只有另给前节的有效定量界及分离或重复承诺，才能将其变为双向有限判别。数学上的有理探针位置是精确的，物理登记仍须另计位置误差。一般 Hecke、Dedekind、Artin GRH 及各独立 RH 路线的实际源实现和全局传递问题，均未因此解决。
