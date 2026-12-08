# 偶数个目标在端点处的最优预先声明宽度 {#ou-native-even-target-endpoint-width}

对固定偶数个互异且合并的实际 zeta 目标，我们确定在以 $1$ 为端点的正带内，使用 $k$ 个互异预先声明配对宽度时每个噪声半径的最优确定性恢复误差。宽度碰撞于端点时的有限尺度插值值决定能否在带内调出抵消。对零点间距为通常尺度的实际目标簇，在平方目标的中点尺度上，这个值为负。因此在一个明确的共同噪声窗口内，左带的恢复量级优于右带。

## 模型与尖锐端点律 {#ou-native-even-endpoint-law}

采用[两个校准平面的模型](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes)。测度 $\mu$ 在平方纵坐标 $x=\gamma_o^2$ 上计数实际非平凡 zeta 零点，按解析重数计入纵坐标的两个符号，并在每个平方位置聚合质量。固定偶数 $k\ge2$、常数 $0<c<C<\infty$，以及互异目标原子 $x_i\in[cX,CX]$，其中 $y_i=x_i/X\to1$。取固定正带

$$
K=\{1+\sigma s\mid 0\le s\le b_K\},\qquad
\sigma\in\{-1,1\},\qquad b_K>0.
$$

符号 $\sigma$ 指向带内。物理平方宽度为 $rX$，其中 $r\in K$。保留已知预解式函数与合法半径

$$
\begin{aligned}
u_x&=\frac{\sqrt x}{x+1/4},&
S(z)&=\int\frac{d\mu(x)}{x+z},&
S_2(z)&=\int\frac{u_x^2\,d\mu(x)}{x+z},\\
v(z)&=S_2(z)/S(z),&
D_i&=u_{x_i}\prod_{j\ne i}|x_j-x_i|,&D_{\min}&=\min_iD_i,\\
B=B_X&=\frac{dD_{\min}}{X^kS(X)},&
Q_Y(r)&=\prod_i(r+y_i),&0&<d\le\min_i\mu(\{x_i\}),\\
F_X(r)&=Q_Y(r)S(rX)/S(X),&
H_X(r)&=(1-v(rX))F_X(r),&
M_X(r)&=(1+v(rX))F_X(r).
\end{aligned}
$$

对次数至多为 $k-1$ 的实多项式空间中的 $q\in\mathcal P_{k-1}$，有符号留数映射为

$$
\begin{aligned}
\rho_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right)w_i,&
w_i&=D_{\min}/D_i,\\
\mathcal L(q)&=\max_iw_i|q(-y_i)|,&
d_i&=\frac d{2B}\rho_iq(-y_i),&\mathcal L(q)&\le2B.
\end{aligned}
$$

它与合法偏移盒 $|d_i|\le d$ 构成双射。所有权重为正，且 $\max_iw_i=1$。令

$$
\Delta=\min_{t\in\mathbb R}\max_iw_i|y_i-t|>0
$$

并固定编号最先的权重为一的目标 $y_*$。由连续性与强制性，极小中心存在，且可选在目标区间内。特别地，

$$
w_i|y_i-y_*|\le2\Delta,\qquad
\mathcal L(h)\le |h(-y_*)|+2\Delta\|h'\|_{\infty,[-C,-c]}.
$$

未知实正交单位对 $(n,m)$ 位于 $\mathbb R^3$，在两个已知平面与所有宽度间共享。设 $P_1,P_2$ 为投影，$0<\theta\le\pi/2$ 为两条法线的夹角。一次配对查询返回两个条件均值，每个均值分别允许至多 $\xi$ 的确定性欧氏误差。

$$
Y(r)=H_X(r)n+q(r)m,\qquad
\mu_\ell(r)=P_\ell Y(r)/M_X(r),\qquad
s_\theta=\sqrt{1-\cos\theta},\qquad E=\xi/s_\theta.
$$

对预先声明的互异元组 $R=(r_1,\ldots,r_k)\in K^k$，令 $\mathfrak R_X(R,E)$ 为损失 $\min_{\varepsilon=\pm1}\max_i|\widehat d_i-\varepsilon d_i|$ 关于合法偏移、共享标架与允许误差的极小极大值。设计可以依赖已知谱、目标与噪声半径，但须在任何回答之前选定。以 $I_Rf$ 记在这些节点处插值 $f$ 的至多 $k-1$ 次多项式。定义

$$
\begin{aligned}
A_X&=(I_{(1,\ldots,1)}H_X)(-y_*),&
\delta_X&=(\sigma A_X)_+,\\
\Gamma_X&=\min\{1,\Delta/\delta_X^{k-1}\},&
\mathfrak R_X^{\mathrm{fix}}(E)&=\inf_{R\text{ distinct}}\mathfrak R_X(R,E).
\end{aligned}
$$

其中 $a_+=\max(a,0)$，$\delta_X=0$ 时约定 $\Gamma_X=1$。在 $(1,\ldots,1)$ 处的插值指在 $1$ 处截至 $k-1$ 次的 Taylor 多项式。

**尖锐端点律。** 对充分大的 $X$，

$$
\mathfrak R_X^{\mathrm{fix}}(E)
\asymp d\min\left\{1,\frac{\sqrt{E\Gamma_X}}B\right\}
\qquad(E\ge0).
$$

常数只依赖固定的 $k,K,c,C$ 与 zeta 输入，对目标间距比、合法 $d$、正平面夹角及所有噪声半径一致。$E=0$ 时恢复精确，饱和尺度为 $E=B^2/\Gamma_X$。$\delta_X$ 为正时与向内调谐距离可比。它由实际有限尺度列定义。

这里给出书面推导。解析输入为[实轴预解式渐近](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale)与[合并目标的奇偶恒等式](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity)。本书经典 RH 的冻结定理 [@thm-ou-ch03-imported-rh] 将完整非平凡谱识别为临界线纵坐标。下文的实际目标簇推论还使用所引的单零点结果及 Montgomery 已证的受限频带定理。

设计类排除重复查询，因为重复的有界误差读数未必缩小不确定性。对手可以在每次重复时返回相同回答。更精确地，少于 $k$ 个互异宽度会留下一个次数至多为 $k-1$、在所有已查询宽度处消失的非零多项式。将其加权目标范数归一化为 $2B$。在同一固定标架下，这个多项式与零偏移给出相同的精确读数，模去符号后的偏移距离为 $d$。所以即使噪声为零，每个估计的最坏误差也至少为 $d/2$。下文的 Hermite 插值描述已知列在互异节点碰撞时的极限，并不向实验提供导数读数。

## 每个互异预先声明元组的风险 {#ou-native-even-endpoint-fixed-tuple}

令

$$
h=I_RH_X,\qquad W=\mathcal L(h),\qquad
P_R=\min_j\prod_{\ell\ne j}|r_j-r_\ell|>0.
$$

**固定元组律。** 每个互异元组，包括宽度任意接近的情形，都满足

$$
\mathfrak R_X(R,E)\asymp
d\min\left\{1,\frac{\sqrt{WE/P_R}}B\right\}
\qquad(E\ge0).
$$

所引页面的奇偶恒等式给出 $h$ 的一致系数界、负目标区间上的导数界，以及 $c_0\Delta\le W\le C_0$。这些估计的证明只需宽度带为正且紧。该页的分离抵消设计需要 $1$ 位于带内，此处以端点调谐取代。已知函数 $H_X,M_X$ 在 $K$ 上有一致的正下界与有限上界。

还需一个不依赖宽度间距的物理合法性界。多项式 $p=h/W$ 满足 $\mathcal L(p)=1$，所以定义合法的半径 $d$ 分配。它在查询节点处的有符号预解式比为

$$
t(z)=\frac1{S(z)}\sum_i\frac{u_{x_i}d_i}{x_i+z},\qquad
t(r_jX)=\frac B W(1-v(r_jX)).
$$

正预解式权重给出 $|t|\le\max_i u_{x_i}\lesssim X^{-1/2}$。由 $v$ 在 $K$ 上一致趋于零，

$$
B/W\lesssim X^{-1/2}.
$$

上界方面，两平面映射的最小奇异值为 $s_\theta$。其左逆以 $O(E)$ 误差重建每个 $Y(r_j)$。在每个负目标处，Lagrange 分子一致有界，每个分母至少为 $P_R$。因此插值后的有符号加权求值给出

$$
Z_i=\omega_i n+2Ba_i m,\qquad
\omega_i=\rho_i h(-y_i),\qquad a_i=d_i/d,\qquad
\|\widetilde Z_i-Z_i\|\le CE/P_R.
$$

精确 Gram 修正与带噪误差为

$$
Z_i\cdot Z_j-\omega_i\omega_j=4B^2a_i a_j,\qquad
\|\widetilde G-4B^2aa^{\mathsf T}\|_{\mathrm F}
\lesssim WE/P_R+(E/P_R)^2.
$$

这里 $\|Z_i\|\lesssim W+B\lesssim W$。在 $a\in[-1,1]^k$ 上拟合 $4B^2aa^{\mathsf T}$，并以固定字典序选取一个极小解。紧性给出确定性估计，真实向量可行。对实向量 $a,b$，选取 $b$ 的符号使 $q_0=a\cdot b\ge0$，并令 $A=\|a\|$、$D=\|b\|$。则

$$
\begin{aligned}
\|a-b\|^2
&\le |A^2-D^2|+2\sqrt{A^2D^2-q_0^2}\\
&\le(1+\sqrt2)\|aa^{\mathsf T}-bb^{\mathsf T}\|_{\mathrm F}.
\end{aligned}
$$

这是因为 Frobenius 范数的平方为 $(A^2-D^2)^2+2(A^2D^2-q_0^2)$。于是偏移误差至多为

$$
\frac{Cd}B\left(\sqrt{WE/P_R}+E/P_R\right).
$$

若 $WE/P_R\le B^2$，则 $E/P_R\le B^2/W\lesssim W/X$，所以线性项被吸收。其余情形输出零，误差至多为 $d$。$E=0$ 时的精确 Gram 恢复也覆盖零向量。

下界方面，选取达到 $P_R$ 极小值的指标 $j_0$，令

$$
\ell(r)=\prod_{j\ne j_0}(r-r_j),\qquad
\mathcal L(\ell)\asymp1.
$$

最后的比较来自正节点与负目标的分离，以及存在权重为一的目标。对 $E>0$，取小的固定常数 $\eta,\varepsilon>0$，令

$$
v_0=\varepsilon\min\left\{1,\frac{\sqrt{WE/P_R}}B\right\},\qquad
a=\eta Bv_0/W,\qquad t=\eta Bv_0,\qquad
q_\pm=\pm ah+t\ell.
$$

两个多项式都满足 $\mathcal L(q_\pm)\le2B$。合法性界还给出一致的 $a=o(1)$。选取 $P_1+P_2$ 的最弱单位方向 $e$ 及单位向量 $f\perp e$，使用固定正交单位标架

$$
n_\pm=\frac{e\mp af}{\sqrt{1+a^2}},\qquad
m_\pm=\frac{\pm ae+f}{\sqrt{1+a^2}}.
$$

在查询节点处 $h=H_X$，所以

$$
Y_\pm=\sqrt{1+a^2}H_Xe+
\frac{t\ell}{\sqrt{1+a^2}}f
\pm\frac{at\ell}{\sqrt{1+a^2}}e.
$$

强分量相同。弱分量之差在除 $j_0$ 外的所有节点消失，而 $|\ell(r_{j_0})|=P_R$。由 $\|P_\ell e\|\le s_\theta$ 及 $M_X$ 的正下界，每个平面的中点误差至多为

$$
Cs_\theta atP_R\le
Cs_\theta\eta^2B^2v_0^2P_R/W\le\xi
$$

只需固定常数充分小。差多项式与和多项式的加权范数分别为 $2aW$ 和 $2t\mathcal L(\ell)$。所以模去符号后的偏移距离为 $\gtrsim dv_0$。对共同的中点记录，每个估计至少在一个模型下有该距离一半的误差。这在每个正半径证明下界。零半径时该下界为零。

## 端点符号与穿过碰撞的节点导数 {#ou-native-even-endpoint-derivatives}

写 $H(r)=(1+r)^k r^{-1/2}$。已有紧化 Stieltjes 证明给出 $H_X\to H$ 的 $C^k(K)$ 收敛。为核对多出的一阶导数，对每个固定 $m\le k$ 使用

$$
\partial_r^m\frac{1+u}{r+u}
=(-1)^m m!\frac{1+u}{(r+u)^{m+1}}.
$$

这些核在 $K$ 的固定正邻域与 $[0,\infty]$ 的乘积上联合连续且有界。缩放谱分布的弱收敛与移除质量 $v(X)=o(1)$ 给出逐点收敛。有限网格与一致连续性使其成为一致收敛。乘上 $Q_Y\to(1+r)^k$ 后仍成立。

完整地，差商的单纯形公式为

$$
f[r_0,\ldots,r_m]=\int_{\Sigma_m}
f^{(m)}\!\left(\sum_{j=0}^m\lambda_jr_j\right)d\lambda,
\qquad \operatorname{vol}(\Sigma_m)=1/m!.
$$

其中 $\lambda_j\ge0$ 且 $\sum_j\lambda_j=1$。对一个节点求导会引入其重心坐标 $\lambda_j$，并再对 $f$ 求一次导数。由连续性，该公式在碰撞时仍成立。对 $m\le k-1$，$C^k$ 收敛因此给出 Newton 系数以及插值多项式普通系数关于所有节点变量的一致 $C^1$ 收敛。在 $-y_*\to-1$ 处求值保持这一收敛。这就在整个碰撞闭包上论证了节点导数，而不把任何重复节点解释为查询。

令 $\mathcal F(R)=(I_RH)(-1)$，并令 $C_R=\prod_j(1+r_j)$、$D_R(u)=\prod_j(u+r_j)$。偶数情形的积分为

$$
\mathcal F(R)=\frac{C_R}{\pi}\int_0^1
u^{-1/2}(1-u)^{k-1}
\left(\frac1{D_R(u)}-\frac1{\prod_j(1+r_ju)}\right)du.
$$

由前述界，它在重复节点处也成立。$u+r_j$ 小于 $1+ur_j$ 当且仅当 $r_j<1$，所以

$$
\mathcal F(1,\ldots,1)=0,\qquad
\sigma\mathcal F(R)<0
$$

只要至少一个节点严格位于端点带内。在全端点元组处，$\mathcal F$ 的零点导数恒等式为

$$
\partial_{r_j}\mathcal F(R)=
-\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-1}}{D_R(u)}
\left(\frac1{r_j+u}-\frac1{r_j+1}\right)du<0.
$$

括号为 $(1-u)/[(r_j+u)(r_j+1)]$。由于 $k$ 为偶数，它与 $(1-u)^{k-1}$ 的乘积在 $u\ne1$ 时为正。该积分及其节点导数在零点与无穷远处都有共同可积控制。

同一奇偶证明中的求值变量导数恒等式在整个碰撞闭包上给出 $W\gtrsim\Delta$。具体地，若 $A_R(r)=\prod_j(r-r_j)$ 且 $h^0=I_RH$，则

$$
(h^0)'(-1)-\frac{A_R'(-1)}{A_R(-1)}\mathcal F(R)
=\frac{C_R}{\pi}\int_0^\infty
\frac{u^{-1/2}(1-u)^{k-2}}{D_R(u)}du\ge j_0>0.
$$

该处 $A_R'/A_R$ 一致有界。若 $W$ 小，系数收敛与 $|\mathcal F(R)|\le W+o(1)$ 推出 $h'\ge j_0/4$ 在缩小的负目标区间上成立。因此 $w_i|y_i-y_*|\le C W$，使用 $y_*$ 作为候选中心便得 $\Delta\le C W$。若 $W$ 有固定正阈值下界，同一结论来自 $\Delta\to0$。这就无需比较目标权重而证明了所需下界。

## 有符号有限尺度值的优化 {#ou-native-even-endpoint-optimum}

对 $r_j=1+\sigma s_j$，令

$$
\Phi_X(s_1,\ldots,s_k)=\sigma(I_RH_X)(-y_*),\qquad
L=\max_js_j.
$$

在全端点元组附近，每个 $\partial_{s_j}\Phi_X$ 都位于两个固定负常数之间。求值与节点求导各产生一个 $\sigma$，二者抵消，再用前述 $C^1$ 收敛即可。沿射线 $(ts_j)_j$ 对 $0\le t\le1$ 积分，得到

$$
\Phi_X(s)=\sigma A_X-\Lambda_R,\qquad
cL\le\Lambda_R\le CL.
$$

这里 $\sum_js_j$ 与 $L$ 至多相差固定因子 $k$。在此邻域内若 $L\ge C_1\delta_X$，取充分大的 $C_1$ 可得 $\Phi_X(s)\le-cL/2$，也覆盖 $\delta_X=0$。所以 $W\ge|(I_RH_X)(-y_*)|\gtrsim L$。在邻域之外，紧性与极限端点符号的严格性给出该绝对值的一致正下界。由 $L\le b_K$，它也给出 $W$ 关于 $L$ 的线性下界。

每个宽度间距至多为 $L$，所以 $P_R\le L^{k-1}$。在前述范围内，

$$
W/P_R\gtrsim L^{-(k-2)}\gtrsim1.
$$

对 $0<L<C_1\delta_X$，改用 $W\gtrsim\Delta$ 与 $P_R\lesssim\delta_X^{k-1}$。因此每个互异设计都满足

$$
W/P_R\gtrsim\min\{1,\Delta/\delta_X^{k-1}\}=\Gamma_X.
$$

带内一个固定分离元组给出 $W/P_R\lesssim1$。若 $\delta_X>0$，选取固定的互异正数 $v_1,\ldots,v_k$，并令 $r_j=1+\sigma tv_j$。沿这条射线，向内有符号求值从 $\delta_X$ 出发，导数位于两个固定负常数之间。由于 $A_X\to0$，它在 $t\asymp\delta_X$ 处有唯一局部零点，且充分大的 $X$ 下所有节点都在带内。在这个零点处，

$$
P_R=t^{k-1}\min_j\prod_{\ell\ne j}|v_j-v_\ell|
\asymp\delta_X^{k-1},\qquad W\lesssim\Delta.
$$

第二个估计使用加权距离界与一致的多项式导数界。在这个调谐元组与固定分离元组之间选择较优者，便得 $\inf_RW/P_R\asymp\Gamma_X$。固定元组律随即在每个半径证明端点律，包括精确的零噪声情形与饱和。

权重为一的目标选择不影响量级。两个这样的目标相差至多 $2\Delta$，所以对应 Taylor 求值相差 $O(\Delta)$，正部 $\delta_X$ 也如此。若其中一个正部为 $O(\Delta)$，则在小 $\Delta$ 与固定 $k\ge2$ 下，两个截断比值都有固定正下界。否则两个正部可比。因此任一预先指定的选择都给出同阶的 $\Gamma_X$。

## 与双目标端点几何的一致性 {#ou-native-even-endpoint-two-target}

在 $k=2$ 时按大小排列目标，令 $g=y_2-y_1$、$m_X=(y_1+y_2)/2$ 及 $G_X(r)=H_X(r)/(r+m_X)$。由 $u_{x_1}/u_{x_2}\to1$，两权重可比，且

$$
\Delta=\frac{w_1w_2}{w_1+w_2}g\asymp g,\qquad
A_X=H_X(1)-(1+y_*)H_X'(1)
=-(1+m_X)^2G_X'(1)+O(g).
$$

[双宽度端点几何](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-optimum)给出局部唯一的 $r_*\to1$，满足 $G_X'(r_*)=0$，并且在 $1$ 附近曲率一致为正。因此由中值定理，$-G_X'(1)$ 与 $r_*-1$ 可比且同号。于是 $\delta_X$ 与 $(\sigma(r_*-1))_+$ 在正比较常数及可加的 $O(g)$ 误差下相符。若后者为 $O(g)$，两个截断系数都为一的量级。若它大于 $g$ 的一个充分大倍数，两位移可比。因此 $\Gamma_X$ 恢复已有系数 $\min\{1,g/(\sigma(r_*-1))_+\}$，并采用相同的零位移约定。

## 中点尺度上的实际目标簇 {#ou-native-even-endpoint-actual-cluster}

[宽度带分析中的实际 zeta 构造](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)引用 Bui、Conrey 与 Young 的定理 1.1，给出临界线上单零点的下比例 $0.4058$。若 $N_+(T)$ 按重数计所有正纵坐标，则 $N_+(T/8)/N_+(T)\to1/8<0.4058$。因此 $[T/8,T]$ 中有 $\gg T\log T$ 个互异的临界线单零点纵坐标。

间距下界使用另一个独立输入。将经典 RH 的冻结定理 [@thm-ou-ch03-imported-rh] 应用于 [Montgomery 已证的受限频带定理](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)，得到[宽度带分箱论证](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle)所用的近对推论。对固定的 $c_0>0$，它给出

$$
\sum_{\substack{0<\gamma,\gamma'\le T\\
|\gamma-\gamma'|\le c_0/\log T}}
m_\gamma m_{\gamma'}\ll T\log T.
$$

这里使用已证频带及其非负测试。将 $[T/8,T]$ 分成宽度为 $c_0/(2\log T)$ 的箱子，令 $n_j$ 计数各箱所选的单零点纵坐标。同箱的每一对都在上述计数内，包括对角配对，所以

$$
\sum_jn_j\gg T\log T,\qquad
\sum_jn_j^2\ll T\log T,\qquad
\#\{j\mid n_j>0\}\ge
\frac{(\sum_jn_j)^2}{\sum_jn_j^2}\gg T\log T.
$$

保留含有同阶数量非空箱的一个奇偶类，每箱选一个代表。相邻代表的间距至少为 $c_0/(2\log T)$。把排序后的代表分成互不相交的块，每块含 $k$ 个连续代表，舍去不足 $k$ 个的余项。块数为 $\gg_k T\log T$，各块直径之和至多为 $T$。因此存在直径为 $O_k(1/\log T)$ 的一块。它的内部间距都有与 $1/\log T$ 可比的上下界。

对这一块令 $x_i=\gamma_i^2$，并令 $X=k^{-1}\sum_i x_i$。当 $T\to\infty$ 时，$X\asymp T^2$。记 $\epsilon_X=(\sqrt X\log X)^{-1}$，则

$$
\sum_i(y_i-1)=0,\qquad
|y_i-1|=O_k(\epsilon_X),\qquad
|y_i-y_j|\asymp_k\epsilon_X\quad(i\ne j),\qquad
\Delta\asymp_k\epsilon_X.
$$

这是因为 $u_{x_i}\asymp X^{-1/2}$，且每个含 $k-1$ 个目标间距的乘积都可比。所以留数权重有只依赖 $k$ 的正下界，加权目标半径与目标直径可比。每个平方单零点目标都携带两个有符号纵坐标，因此每个 $0<d\le2$ 都合法。

## 中点展开与左右风险窗口 {#ou-native-even-endpoint-midpoint}

令 $\Lambda_X=\log X-2\log(2\pi)$。[求导后的预解式论证](appendix-g-native-width-band-endpoint.md#ou-native-two-width-zeta-shift)可推广到每个固定的 $0\le j\le k-1$。为明确所需误差，令

$$
N_0(x)=\frac{\sqrt x}{\pi}
\left(\log\frac{\sqrt x}{2\pi}-1\right),\qquad
N(x)=\mu((0,x]),\qquad
R(x)=N(x)-N_0(x)=O(\log(2+x)),\qquad
S_0(z)=\frac{\log z-2\log(2\pi)}{4\sqrt z}.
$$

将 $N_0$ 连续延拓到零点。其光滑密度的积分等于 $S_0$。在每个正 $z$ 附近，求导后的每个预解式核都由 $(x+z)^{-1}$ 的一个常数倍控制，而后者关于 $\mu$ 可积。因此在积分内求导，再分部积分，得到

$$
\begin{aligned}
(S-S_0)^{(j)}(z)
&=(-1)^j j!(j+1)\int_0^\infty
\frac{R(x)}{(x+z)^{j+2}}dx,\\
|(S-S_0)^{(j)}(z)|
&\le C_j\int_0^\infty\frac{\log(2+x)}{(x+z)^{j+2}}dx
=O_j(z^{-j-1}\log z).
\end{aligned}
$$

由 $N_0(0)=N(0)=0$ 及余项在无穷远处仅为对数量级，边界项消失。估计来自代换 $x=zu$ 及 $(1+u)^{-j-2}(1+\log(1+u))$ 的可积性。又因 $\int u_x^2\,d\mu(x)<\infty$，有 $|S_2^{(j)}(z)|=O_j(z^{-j-1})$。每次关于 $r$ 的求导引入因子 $X^j$，再除以 $S(X)\sim\Lambda_X/(4\sqrt X)$，便得

$$
\frac{S(rX)-S_2(rX)}{S(X)}
=r^{-1/2}\left(1+\frac{\log r}{\Lambda_X}\right)
+O_{C^{k-1}}(X^{-1/2}).
$$

这些估计在 $1$ 的一个固定正邻域上成立。在实际中点处，$\sum_i(y_i-1)=0$ 给出 $Q_Y(r)=(1+r)^k+O_{C^{k-1}}(\epsilon_X^2)$。所以

$$
H_X(r)=H(r)+\Lambda_X^{-1}H(r)\log r
+O_{C^{k-1}}(X^{-1/2}).
$$

令 $T_kf=(I_{(1,\ldots,1)}f)(-1)$。对 $0<\nu<1$，由 $r^{-\nu}$ 的 Stieltjes 表示及单个预解式的插值公式，

$$
T_k((1+r)^kr^{-\nu})
=\frac{2^k\sin(\pi\nu)}{\pi}\int_0^\infty
\frac{u^{-\nu}(1-u)^{k-1}}{(1+u)^k}du.
$$

具体地，对 $(1+r)^k/(r+u)$ 插值时，从分子减去 $(1-u)^k(r-1)^k/(-u-1)^k$ 后再除以 $r+u$。分子在 $-u$ 处消失，在 $-1$ 处求值便给出上式的被积函数。有界核导数保证可以逐系数积分并取重合节点极限。

对偶数 $k$，反演 $u\mapsto1/u$ 使该积分在 $\nu=1/2$ 处为零。当 $\nu$ 位于 $(0,1)$ 的紧子区间时，带对数权的共同可积控制允许在该处求导。前因子的导数在 $1/2$ 处消失，留下

$$
c_k=\frac{2^k}{\pi}\int_0^\infty
\frac{u^{-1/2}(-\log u)(1-u)^{k-1}}{(1+u)^k}du>0.
$$

因子 $-\log u$ 与 $(1-u)^{k-1}$ 在 $u\ne1$ 时同号。对 $r^{-\nu}$ 求导给出 $-(\log r)r^{-\nu}$，所以 $T_k(H\log r)=-c_k$。有界 Taylor 系数还表明，以 $-y_*$ 代替 $-1$ 求值只改变 $O(\epsilon_X)$。因此

$$
A_X=-\frac{c_k}{\Lambda_X}+O(X^{-1/2})<0
$$

对充分大的 $X$ 成立。对固定左带和右带，分别以 $\delta_{X,\mathrm L}$、$\delta_{X,\mathrm R}$ 及 $\Gamma_{X,\mathrm L}$、$\Gamma_{X,\mathrm R}$ 记其参数。于是

$$
\delta_{X,\mathrm L}\asymp\Lambda_X^{-1},\qquad
\delta_{X,\mathrm R}=0,\qquad
\Gamma_{X,\mathrm L}\asymp
\frac{(\log X)^{k-2}}{\sqrt X},\qquad
\Gamma_{X,\mathrm R}=1.
$$

所以在所有半径上，两侧最优预先声明风险为

$$
\begin{aligned}
\mathfrak R_{X,\mathrm L}^{\mathrm{fix}}(E)
&\asymp d\min\left\{1,\frac{\sqrt E}B
X^{-1/4}(\log X)^{(k-2)/2}\right\},\\
\mathfrak R_{X,\mathrm R}^{\mathrm{fix}}(E)
&\asymp d\min\{1,\sqrt E/B\}.
\end{aligned}
$$

对相同的目标、半径、平面与噪声，每个共同的 $0<E\le B^2$ 因而满足

$$
\frac{\mathfrak R_{X,\mathrm L}^{\mathrm{fix}}(E)}
{\mathfrak R_{X,\mathrm R}^{\mathrm{fix}}(E)}
\asymp X^{-1/4}(\log X)^{(k-2)/2}\longrightarrow0.
$$

这一比较对所有正平面夹角一致，其中 $E=\xi/s_\theta$。共同窗口之外，风险比由带饱和截断的公式决定。右侧风险从 $E=B^2$ 起为 $d$ 的量级，左侧则到 $E\asymp B^2\sqrt X/(\log X)^{k-2}$ 才达到该量级。$E=0$ 时两侧都精确恢复，风险比没有定义。

## 有利端点处的尖锐自适应立方根窗口 {#ou-native-even-endpoint-adaptive-cubic}

当实际有符号插值值指向带内，且目标半径小于可用调谐距离时，端点允许立方根量级的自适应改进。保留上述模型，以 $\mathfrak R_X^{\mathrm{ad},k}(E)$ 记在 $K$ 内至多使用 $k$ 次配对查询的确定性策略的极小极大风险。每个宽度与停止决定都可以依赖此前回答。假设

$$
\delta_X=\bigl(\sigma(I_{(1,\ldots,1)}H_X)(-y_*)\bigr)_+>0,
\qquad \frac{\Delta}{\delta_X}\longrightarrow0,
\qquad \frac{B}{\Delta^2\delta_X^{k-1}}\longrightarrow0.
$$

**有利端点的尖锐窗口。** 对充分大的 $X$，

$$
\mathfrak R_X^{\mathrm{ad},k}(E)
\asymp d\left(\frac{\Delta^2E}{B^2}\right)^{1/3},
\qquad
E_{\mathrm{lo}}=\frac{\Delta B^2}{\delta_X^3}
\le E\le
E_{\mathrm{hi}}=\frac{B^2}{\Delta^2}.
$$

常数只依赖固定的 $k,K,c,C$ 与 zeta 输入，对所有正平面夹角、合法半径及相对目标权重一致。窗口包含两个边界。其端点比为

$$
\frac{E_{\mathrm{hi}}}{E_{\mathrm{lo}}}
=\left(\frac{\delta_X}{\Delta}\right)^3\longrightarrow\infty.
$$

饱和尺度为 $E_{\mathrm{hi}}$。确切地说，在 $E_{\mathrm{hi}}$ 及以上风险为 $\asymp d$，风险始终至多为 $d$，且只要 $E=o(E_{\mathrm{hi}})$ 就有风险 $o(d)$。在尖锐窗口以下，证明给出单调性上界

$$
\mathfrak R_X^{\mathrm{ad},k}(E)
\lesssim d\frac{\Delta}{\delta_X}=o(d)
\qquad(0\le E\le E_{\mathrm{lo}}).
$$

$E=0$ 时的精确恢复来自固定元组的 Gram 重建。这里不声称 $E_{\mathrm{lo}}$ 以下的尖锐量级。这些结论均为书面推导。

这些条件有有限尺度的物理含义。有符号值使用实际已知列 $H_X$ 及指向带内的符号 $\sigma$。第一个小量条件使调谐插值多项式时仍能保留 $\delta_X$ 量级的宽度间距。第二个使残差噪声放大后，即使在上端饱和尺度也相对于 $B$ 可忽略。对应的物理噪声窗口为 $s_\theta E_{\mathrm{lo}}\le\xi\le s_\theta E_{\mathrm{hi}}$，所以无需对正平面夹角另设下界。

### 最后一个宽度的分离区间

用[端点调谐论证](#ou-native-even-endpoint-optimum)选取固定的互异正数 $v_j$ 及元组

$$
r_j^0=1+\sigma t_Xv_j,\qquad
t_X\asymp\delta_X,\qquad h_{R^0}(-y_*)=0.
$$

这里及下文均记 $h_R=I_RH_X$。固定前 $k-1$ 个宽度。选取充分小的固定 $\eta_0>0$，允许最后一个向内距离在下列区间变化

$$
J_X=[t_Xv_k-\eta_0\delta_X,t_Xv_k+\eta_0\delta_X],
\qquad r_k=1+\sigma s_k,\qquad s_k\in J_X.
$$

所有这样的元组都严格位于 $K$ 内，且所有宽度间距均为 $\asymp\delta_X$。[节点导数界](#ou-native-even-endpoint-derivatives)及上述有符号形式给出固定正常数 $c_1,C_1,c_2$，使得

$$
-C_1\le\frac{\partial}{\partial s_k}
\bigl[\sigma h_R(-y_*)\bigr]\le-c_1<0,
\qquad
\{h_R(-y_*)\mid s_k\in J_X\}
\supset[-c_2\delta_X,c_2\delta_X].
$$

所以零值及任一符号下充分小的指定值都可达到。$J_X$ 内的解唯一，这就确定了最后一个宽度的确定性选择。在直接零点 $h_R(-y_*)=0$ 处，上述加权导数界给出 $W_R=\mathcal L(h_R)\lesssim\Delta$。

对这整个元组族，基数残差多项式为

$$
\ell_j(r)=H_X(r_j)\prod_{\ell\ne j}
\frac{r-r_\ell}{r_j-r_\ell},\qquad 2\le j\le k,
\qquad \mathcal L(\ell_j)\lesssim\delta_X^{-(k-1)}.
$$

分子在负目标区间上一致有界，分母为 $\delta_X^{k-1}$ 量级，且 $w_i\le1$。这是加权求值界，无需对目标权重求逆。调谐元组与前述物理合法性比较还给出

$$
\frac B\Delta\lesssim X^{-1/2}=o(1),\qquad
\frac{E_{\mathrm{hi}}}{B}
=\frac B{\Delta^2}=o(1).
$$

第二个断言来自假设中的小量条件及 $\delta_X\to0$。

### 上界与共同残差符号

固定闭窗口内的一个半径，令

$$
T=L(BE/\Delta)^{1/3},\qquad
Z_c=(B\Delta^2E)^{1/3}=\Delta T/L,\qquad
T\ge LB/\delta_X,\qquad T\ge L\sqrt E.
$$

选取充分大的固定常数 $L$。先查询 $r_1^0$，应用两平面左逆后再除以 $H_X(r_1^0)$。若 $\widetilde Z_1$ 为重建的归一化向量，则构造先导量

$$
A=\sqrt{\max(0,\|\widetilde Z_1\|^2-1)},\qquad
c=\frac{q(r_1^0)}{H_X(r_1^0)},\qquad
|c^2-A^2|\lesssim E.
$$

此式对每个相容合法拟合成立。物理合法性使归一化向量一致有界，而 $E\le E_{\mathrm{hi}}=o(B)=o(1)$ 论证了平方范数误差。再查询其余 $k-2$ 个固定宽度，并按下述规则在 $J_X$ 内选择最后一个宽度。恰好 $k$ 次配对查询已经足够。

对每个相容拟合，写成

$$
q=ch_R+U,\qquad
U=\sum_{j=2}^k t_j\ell_j,\qquad
\frac{Y(r_j)}{H_X(r_j)}=n+(c+t_j)m.
$$

从其他归一化向量中减去第一个，可见任意两个相容拟合的完整残差向量在每个节点仅相差 $O(E)$。应用[一个自适应宽度给出的上界](appendix-g-native-even-target-adaptive-width.md#一个自适应宽度给出的上界)中证明的共同残差符号引理。该引理对齐一个最大残差，覆盖残差全零的情形，且不使用宽度分离。结合基数多项式界，可得一个符号 $\varepsilon$ 满足

$$
\max_{j\ge2}|t_j-\varepsilon t'_j|\lesssim E,
\qquad
\mathcal L(U-\varepsilon U')\lesssim
\frac E{\delta_X^{k-1}}.
$$

若 $A\le T$，采用直接零点 $h_R(-y_*)=0$，并按这一残差符号定向两个拟合。先导量给出 $|c|,|c'|\lesssim T$。由 $W_R\lesssim\Delta$，

$$
\mathcal L(q-q')\lesssim
\Delta T+\frac E{\delta_X^{k-1}}.
$$

若 $A>T$，将两个拟合都定向为 $c,c'>0$。先导量与 $T\ge L\sqrt E$ 给出 $c,c'\in[A/2,2A]$ 及 $|c-c'|\lesssim E/A$。固定 $\kappa>4$ 并调出

$$
h_R(-y_*)=\kappa B/A.
$$

由于 $B/A<\delta_X/L$，这个值可以达到，其中在 $\kappa$ 之后选择 $L$ 使 $\kappa/L<c_2$。在权重为一的目标处，合法性给出

$$
U(-y_*),\ U'(-y_*)\le(2-\kappa/2)B,
\qquad
\frac E{B\delta_X^{k-1}}
\le\frac B{\Delta^2\delta_X^{k-1}}=o(1).
$$

若残差符号为 $-1$，其比较式会给出 $|U(-y_*)+U'(-y_*)|=o(B)$。两个负上界却使其和至多为 $-(\kappa-4)B$。这在充分大的 $X$ 下不可能，所以在 $c,c'>0$ 的定向中，残差符号为 $+1$。加权导数界于是给出 $W_R\lesssim\Delta+B/A$，从而

$$
\begin{aligned}
\mathcal L(q-q')
&\lesssim\frac E{\delta_X^{k-1}}
+\frac EA\left(\Delta+\frac BA\right)
\lesssim\frac E{\delta_X^{k-1}}+\Delta T,\\
E/T&\le T/L^2,\qquad BE/T^2=\Delta T/L^3,\\
\frac{E/\delta_X^{k-1}}{Z_c}
&\le\frac B{\Delta^2\delta_X^{k-1}}=o(1).
\end{aligned}
$$

最后一个比值随 $E$ 递增，所以只需在 $E_{\mathrm{hi}}$ 处求值。按固定字典序逐坐标极小化，选取任意相容合法拟合。与所引上界证明相同，该集合在有限个标架与多项式坐标中非空且紧。两个分支在模去一个共同符号后，加权直径均为 $O(Z_c)$。用有符号留数公式乘以 $d/(2B)$ 即得上界。

### 因果下界见证与饱和

使用[共同因果记录构造](appendix-g-native-even-target-adaptive-width.md#下界与共同因果记录)中的两个中噪声见证，采用其中充分小的固定 $\alpha,\eta>0$。在这里，它们所需的前提为每个互异补齐元组都满足 $W_R\gtrsim\Delta$、穿过碰撞的系数与导数界、正且有界的 $H_X,M_X$、$w_i\le1$ 以及一个权重为一的目标。上述论证已在本端点带内建立全部前提。补齐节点只需一个正长度区间。两个见证均不使用查询宽度分离，也不需要宽度带跨过 $1$。

为明确转用构造所需的尺度，以下参数不等式在整个窗口成立。

$$
\begin{aligned}
a&=\alpha(BE/\Delta)^{1/3},\qquad z=\Delta a,\\
\alpha B&\le a\le\alpha B/\Delta=o(1),\qquad
z\le\alpha B,\qquad a^2z=\alpha^3BE,\qquad E\le B.
\end{aligned}
$$

最后一个不等式来自 $E_{\mathrm{hi}}/B=o(1)$。特别地，它给出大 $W_R$ 见证中细化的扰动估计

$$
\frac{a^2}{W_R}<\frac{a^3}{B}
=\frac{\alpha^3E}{\Delta}
\le\frac{\alpha^3B}{\Delta}=o(1)
\qquad(aW_R>B).
$$

对任意确定性策略，先按所引构造在最弱方向 $e$ 上给出与 $\sqrt{1+a^2}H_Xe/M_X$ 成比例的初步回答。最后一个宽度确定后，将查询集补齐为 $k$ 个互异节点，并取在所有互异初步宽度处消失的多项式。由宽度带的正性，该多项式的加权范数及其在 $-y_*$ 处的绝对值均为 $\asymp1$。若 $aW_R\le B$，所引多项式对 $q_\pm=\pm ah_R+\eta z\ell$ 合法，其和与差的加权范数均为 $\gtrsim z$。若 $aW_R>B$，所引构造在 $-y_*$ 处抵消，再将标架参数扰动 $\eta z/W_R$，得到相同分离。上式的扰动界验证了第二分支的合法性。强分量不变，且该构造的弱方向误差界使每个初步回答与最后的中点回答对两个固定模型都合法。重复宽度和提前停止遵循同一因果论证。每个平面的误差均用 $\|P_\ell e\|\le s_\theta$ 控制，所以常数对所有正夹角一致。

留数双射把两个见证多项式都实现为所选 ζ 零点处的合法带符号扰动。在每个目标处，分别向 $+\sqrt{x_i}$ 和 $-\sqrt{x_i}$ 配置质量 $(\mu(\{x_i\})+d_i)/2$ 与 $(\mu(\{x_i\})-d_i)/2$，其余所有位置保持对称分配。由于 $|d_i|\le d\le\mu(\{x_i\})$，这些质量非负，平方位置上的测度仍为同一个实际 $\mu$。所以在所述物理模型内，共同记录给出模去符号后的偏移距离 $\gtrsim dz/B$。任一估计至少在两个模型之一中产生该距离一半的误差。这证明了包含 $E_{\mathrm{hi}}$ 在内的立方根下界。

在 $E_{\mathrm{hi}}$ 处，下界为 $d$ 的量级。噪声类的嵌套性将它延伸到所有更大半径，而零估计的误差至多为 $d$。对 $E\le E_{\mathrm{lo}}$，由单调性及 $E_{\mathrm{lo}}$ 处的上界得到 $O(d\Delta/\delta_X)$。结合窗口内的立方根上界，就证明了每个 $E=o(E_{\mathrm{hi}})$ 下所述的 $o(d)$ 结论。

### 左带内通常间距的实际目标簇

取[实际单零点目标簇](#ou-native-even-endpoint-actual-cluster)，使用平方目标中点尺度，并固定合法的 $0<d\le2$。[中点展开](#ou-native-even-endpoint-midpoint)在每个固定左带内给出有利符号。$D_i$ 中的间距因子及 $S(X)\asymp X^{-1/2}\log X$ 给出

$$
\begin{aligned}
\delta_X&\asymp(\log X)^{-1},\qquad
\Delta\asymp X^{-1/2}(\log X)^{-1},\\
B&\asymp dX^{-(k+1)/2}(\log X)^{-k},\\
\frac{\Delta}{\delta_X}&\asymp X^{-1/2}\longrightarrow0,\qquad
\frac{B}{\Delta^2\delta_X^{k-1}}
\asymp dX^{-(k-1)/2}\log X\longrightarrow0.
\end{aligned}
$$

因此这些相同的实际谱满足尖锐自适应窗口与饱和结论，且对所有正夹角一致。窗口边界的量级为

$$
E_{\mathrm{lo}}\asymp d^2X^{-k-3/2}(\log X)^{2-2k},
\qquad
E_{\mathrm{hi}}\asymp d^2X^{-k}(\log X)^{2-2k}.
$$

在左侧最优预先声明饱和尺度 $E_{\mathrm{fix}}=B^2/\Gamma_X$ 处还有一个直接比较。由于这些目标簇满足 $\Gamma_X\asymp\Delta/\delta_X^{k-1}$，

$$
\frac{E_{\mathrm{fix}}}{E_{\mathrm{lo}}}
\asymp\frac{X}{(\log X)^k}\longrightarrow\infty,
\qquad
\frac{E_{\mathrm{fix}}}{E_{\mathrm{hi}}}
\asymp X^{-1/2}(\log X)^{-k}\longrightarrow0.
$$

所以对充分大的 $X$，这一饱和尺度严格位于尖锐自适应窗口内。预先声明风险在此为 $\asymp d$，而

$$
\mathfrak R_X^{\mathrm{ad},k}(E_{\mathrm{fix}})
\asymp d\left(\frac{\Delta^2}{\Gamma_X}\right)^{1/3}
\asymp dX^{-1/6}(\log X)^{-k/3}=o(d).
$$
