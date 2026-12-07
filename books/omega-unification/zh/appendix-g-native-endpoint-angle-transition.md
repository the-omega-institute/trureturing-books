# 五次根饱和半径处的夹角依赖 {#ou-native-endpoint-angle-transition}

在极小点与带端点重合的双目标模型中，固定噪声半径 $E=B^{4/3}$，恢复风险如何随两个观测平面的夹角变化？本页证明，风险一致等价于 $d\max\{\rho^{2/9},s_\theta^{1/5}\}$，其中 $\rho=g^3/B$。夹角项 $ds_\theta^{1/5}$ 与立方根项 $d\rho^{2/9}$ 在 $s_\theta=\rho^{10/9}$ 处相等。随后给出的[全半径结果](#ou-native-aligned-endpoint-all-noise)在 $a_X\le C_a\rho^2$ 下确定每个噪声半径的恢复量级。

沿用[端点附录的双目标确定性模型](appendix-g-native-width-band-endpoint.md#ou-native-two-width-rate)、[有限尺度端点几何](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise)及其合法半径 $d$。以下为书面推导。这里保留实际的 $H_X,M_X$ 与目标权重，不以极限预解式替换它们。

## 固定半径处的一致量级 {#ou-native-endpoint-angle-rate}

固定正的单侧宽度带

$$
K=\{1+\sigma\tau:0\le\tau\le b_K\},\qquad
\sigma\in\{-1,1\},\qquad b_K>0.
$$

保持原模型的两个合并目标 $y_i=x_i/X\to1$、间距 $g=y_2-y_1>0$、公共实正交单位标架及合法偏移盒。要求实际有限尺度极小点满足 $r_*=1$，因而 $D=w=g$。记

$$
\rho=\frac{g^3}{B},\qquad a_X=\frac Bg,\qquad
s=s_\theta=\sqrt{1-\cos\theta}\in(0,1],\qquad
E=B^{4/3},\qquad \xi=sE.
$$

给定固定常数 $C_a>0$ 及下一节列出的统一有限尺度几何常数，存在 $\rho_0>0$ 及 $c,C>0$，仅依赖这些常数与 $C_a$，使每个满足该几何及以下条件的有限 $X$ 都有

$$
0<\rho\le\rho_0,\qquad a_X\le C_a\rho^{10/9},
$$

$$
c d\max\{\rho^{2/9},s^{1/5}\}
\le \mathfrak R_X^{\mathrm{ad},2}(B^{4/3})
\le C d\max\{\rho^{2/9},s^{1/5}\}.
$$

比较对全部 $0<s\le1$ 一致。每个平面每次读数的原始误差仍至多为 $\xi$。风险允许至多两次自适应成对查询，误差按偏移向量的一个共同符号计算。这是有限 $X$ 的双边估计。端点附录已在其模型中对充分大的 $X$ 证明所需几何，常数只依赖固定带及固定谱。证明中的小量界由显示的条件及固定几何常数一致保证。

## 使用的几何与拟合表示 {#ou-native-endpoint-angle-geometry}

写 $q=2Bp$，则合法性恰为 $\mathcal L_X(q)\le2B$，偏移为 $d_i=d\rho_i q(-y_i)/(2B)$。这里 $\rho_i$ 是原模型的有符号目标权重，与本页的标量 $\rho$ 不同。对任意两个互异宽度，令

$$
L=|r_2-r_1|,
\qquad h=I_{\{r_1,r_2\}}H_X,
\qquad W=\mathcal L_X(h).
$$

[端点几何](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)给出

$$
cg\le W\le C,\qquad L\le C(g+W).
$$

所有这些 $h$ 的仿射系数及导数一致有界，$H_X,M_X$ 一致正且有界。存在调谐距离 $L_0\asymp g$，使以 $1$ 为首宽度的插值满足 $W_{L_0}\asymp g$。在固定小距离 $\tau_0>0$ 内还有

$$
h_\tau=I_{\{1,1+\sigma\tau\}}H_X,
\qquad W_\tau\le C(g+\tau),
\qquad -\sigma h_{\tau_0}(-y_*)\ge c_0>0,
$$

其中 $w_*=1$。这些是已证明的有限尺度估计，本页使用它们而不重复其曲率证明。

上界先查询 $r_1=1$。第二距离 $\tau>0$ 对应 $r_2=1+\sigma\tau$，令

$$
\ell_\tau(r)=H_X(r_2)\frac{r-1}{r_2-1},\qquad
q=ch_\tau+t\ell_\tau.
$$

距离 $L=\tau$ 始终为正，而分母 $r_2-1=\sigma\tau$ 保留符号。特别地，$\ell_\tau(-y_i)$ 的符号为 $-\sigma$，且 $\mathcal L_X(\ell_\tau)\asymp1/\tau$。归一化向量满足

$$
Z_1=\frac{Y(1)}{H_X(1)}=n+cm,
\qquad Z_2-Z_1=tm,
\qquad |c|\le C a_X.
$$

最后一个界来自合法仿射多项式的目标外推。取双平面算子的最弱单位奇异方向 $e$，记到 $e^\perp$ 的投影为 $\Pi$。两个强奇异值至少为一，故重建的弱坐标误差为 $O(E)$，强坐标误差为 $O(\xi)$。以 $\widetilde Z_1$ 表示首个重建向量，定义

$$
x=|e\cdot\widetilde Z_1|,
\qquad A=\sqrt{(\|\widetilde Z_1\|^2-1)_+}.
$$

每个相容合法拟合若有 $\alpha=e\cdot Z_1$，则

$$
\bigl||\alpha|-x\bigr|\le CE,
\qquad |A^2-c^2|\le C(xE+E^2+\xi).
$$

第二式由 $\|Z_1\|^2=1+c^2$ 展开平方范数得到。弱坐标项至多为 $C(xE+E^2)$，有界强坐标项为 $O(\xi)$。不同拟合的强首向量及强差分向量均相差 $O(\xi)$。通常的差分范数比较也给出

$$
\bigl||t|-|t'|\bigr|\le CE.
$$

若先导平方误差为 $\epsilon$ 且 $\epsilon/T^2$ 足够小，则 $A>T$ 时可将所有拟合取向为 $c>0$，并有 $c\asymp A$ 及 $|c-c'|\le C\epsilon/A$。沿用[带符号穿越规则](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window)，从基准距离 $v\ge L_0$ 向 $\tau_0$ 选择宽度。具体地，令 $\Psi(\tau)=-\sigma h_\tau(-y_*)$，若基准已满足 $\Psi(v)\ge\kappa_0B/A$ 则使用基准，否则取首次达到该阈值的距离。固定 $\kappa_0\ge8$ 后，$T/B$ 足够大保证穿越存在，并给出

$$
L\ge v,\qquad W\le C(v+B/A),\qquad t,t'<0.
$$

这是因为 $ch(-y_*)$ 与 $\ell(-y_*)$ 同为符号 $-\sigma$，且前者绝对值大于 $2B$。合法性强制 $t<0$。因此同一取向下可用 $|t-t'|\le CE$。当 $A\le T$ 时，则将各拟合取向为 $t\ge0$，包括零。

## 上界 {#ou-native-endpoint-angle-upper}

令

$$
r=\max\{\rho^{2/9},s^{1/5}\},\qquad u=r^5,
\qquad z=C_1Br.
$$

这里 $r$ 是风险尺度，不是查询宽度。先依赖 $C_a$ 及几何常数固定足够大的 $M$，再选择 $C_1,C_0$。若 $z\ge B$，零估计的风险 $d\le C_1dr$ 已足够。以下设 $z<B$。恒等式及有限假设给出

$$
\begin{aligned}
g^2&=a_X\rho,
& B^{2/3}&=a_X\rho^{1/3},\\
B&\le C\rho^{13/6},
& E&\le C\rho^{26/9},\\
u&\ge\rho^{10/9},
& s&\le u.
\end{aligned}
$$

因而以下各界对夹角一致成立

$$
\begin{aligned}
\frac Eu&\le C\rho^{16/9}\le Cr^3,
&\frac Eu&\longrightarrow0,\\
\frac{B}{ur}&\le C\rho^{5/6}\longrightarrow0,
&\frac{B^{1/6}}r&\le C\rho^{5/36}\longrightarrow0.
\end{aligned}
$$

这些趋零式仅用于选择固定的 $\rho_0$，使后面的有限不等式成立。

### 首个弱坐标较小

若 $x\le Mu$，其中 $M$ 为固定常数，先导平方误差可取 $\epsilon=CuE$，因为 $E\ll u$ 且 $\xi=sE\le uE$。取

$$
v=\frac Ez=\frac{B^{1/3}}{C_1r},
\qquad T=C_0\frac zv.
$$

有 $v=o(1)$，且

$$
\frac vg=\frac{\rho^{-1/3}}{C_1r}\longrightarrow\infty.
$$

故基准宽度在带内，$v\ge L_0$ 且 $W_v=O(v)$。又因 $E^3=B^4$ 及 $r^5=u$，

$$
BE^2\epsilon\le CBE^3u=CB^5u,
\qquad z^5=C_1^5B^5u.
$$

先固定足够大的 $C_1$，再固定足够大的 $C_0$，得到

$$
\frac{B\epsilon}{T^2}
=\frac{BE^2\epsilon}{C_0^2z^4}\le Cz,
\qquad \frac\epsilon{T^2}\ll1,
\qquad \frac TB=C_0C_1^2\frac{r^2}{B^{1/3}}\longrightarrow\infty.
$$

若 $A\le T$，在基准查询并将 $t,t'$ 取为非负，则加权拟合直径至多为

$$
C(vT+E/v)=O(z).
$$

若 $A>T$，使用上述带符号穿越。此时 $|c-c'|\le C\epsilon/A$，从 $q-q'=(c-c')h+(t-t')\ell$ 得到直径界

$$
C\left(\frac Ev+\frac{v\epsilon}T+\frac{B\epsilon}{T^2}\right)=O(z).
$$

这里 $E/v=z$，且 $v\epsilon/T=(vT)(\epsilon/T^2)=O(z)$。这就完成较小弱坐标的情形。

### 首个弱坐标较大时的根比较

若 $x>Mu$，选择 $M$ 大于 $|c|\le Ca_X\le CC_a u$ 中的固定常数，便有 $|\alpha|\asymp x$ 及 $|\alpha|-|c|\ge cx$。以下给出所需的改进差分比较。

对共享 $t,t'$ 符号 $\varepsilon\in\{-1,1\}$ 的两个拟合写

$$
Z_1=\alpha e+U,
\qquad \Delta=Z_2-Z_1=ye+V_\perp,
\qquad t=\varepsilon\|\Delta\|,
\qquad U,V_\perp\perp e.
$$

由 $Z_1\cdot\Delta=ct$，弱差分坐标是下式的根

$$
F(y)=\alpha y+U\cdot V_\perp
-\varepsilon c\sqrt{y^2+\|V_\perp\|^2}=0.
$$

平方根关于 $y$ 是 $1$-Lipschitz 的，故

$$
|F(y)-F(y')|\ge (|\alpha|-|c|)|y-y'|\ge cx|y-y'|.
$$

将第二拟合的根代入第一式，弱首坐标差乘以 $|y'|\le|t'|$，$c$ 的差乘以 $|t'|$，两个有界强向量的差贡献 $O(\xi)$。于是

$$
|F(y')|\le C\bigl((E+|c-c'|)|t'|+\xi\bigr),
$$

$$
|t-t'|\le C\frac{(E+|c-c'|)|t'|+\xi}{x}.
$$

最后一步还使用 $\|V_\perp-V_\perp'\|=O(\xi)$ 及 $x=O(1)$。在单位权重目标处，由 $|q'(-y_*)|\le2B$ 及 $|\ell(-y_*)|\asymp1/L$ 得

$$
\frac{|t'|}{L}\le C(B+|c'|W).
$$

这里先导平方误差为 $\epsilon=CxE$。取

$$
v=\max\left\{L_0,\frac{\xi}{zx}\right\},
\qquad G=v+\frac Bx,
\qquad T=C_0\frac zG.
$$

因为 $s\le u<x/M$，有 $v\le Cg+E/z$。此外

$$
\frac{g+E/z}{r}
\le C\left(\frac{B^{1/3}\rho^{1/3}}r+
\frac{B^{1/3}}{r^2}\right)=o(1),
\qquad \frac{B}{xr}\le\frac{B}{Mur}=o(1).
$$

故 $G=O(r)$、$v=o(1)$，基准满足 $W_v=O(v)$，且 $T/B$ 足够大。所需先导界 $B\epsilon G^2\le Cz^3$ 可逐项核对。距离中的 $g$ 项满足

$$
BxEg^2\le CBg^2E=C(B\rho^{2/9})^3\le Cz^3.
$$

$B/x$ 项满足

$$
BxE(B/x)^2=B^3E/x\le CB^3E/u\le CB^3r^3\le Cz^3.
$$

$\xi/(zx)$ 项则满足

$$
BxE\left(\frac{\xi}{zx}\right)^2
=\frac{BE\xi^2}{z^2x},
\qquad
\frac{BE\xi^2}{x}=B^5\frac{s^2}{x}\le CB^5u\le Cz^5.
$$

由 $(a+b+c)^2\le3(a^2+b^2+c^2)$ 合并这些项，便有

$$
\frac{B\epsilon}{T^2}\le Cz,
\qquad \frac\epsilon{T^2}\ll1,
\qquad G\epsilon/T=O(z).
$$

第二式通过增大固定 $C_0$ 得到，因为 $z<B$。第三式来自 $G\epsilon/T=\epsilon G^2/(C_0z)\le Cz^2/B\le Cz$。

若 $A\le T$，查询基准并取 $t,t'\ge0$。此时 $|c|+|c'|\le CT$ 且 $|c'|\le Cx$。用根比较和合法性不等式，加权直径至多为

$$
C\left(GT+GE+\frac{\xi}{xv}\right)=O(z).
$$

确实，$W_v|c-c'|=O(vT)$，差分项由 $(E+T)(B/x+v)$ 控制。又有 $GT=C_0z$、$GE=O(rE)=O(z)$ 及 $\xi/(xv)\le z$。

若 $A>T$，取 $c,c'>0$ 并使用从 $v$ 开始的带符号穿越。它保证 $W\le C(v+B/A)$、$L\ge v$、$t,t'<0$ 及 $|c-c'|\le C\epsilon/A$。又有 $A\asymp|c'|\le Cx$，所以

$$
\frac{B+|c'|W}{x}\le CG.
$$

根比较遂给出加权直径

$$
C\left(\frac{G\epsilon}{T}
+\frac{B\epsilon}{T^2}+GE+\frac{\xi}{xv}\right)=O(z).
$$

两种弱坐标情形都可选择任一相容合法拟合，因为真实模型本身相容。以留数因子 $d/(2B)$ 转换直径，得到上界 $Cdr$。

## 因果下界 {#ou-native-endpoint-angle-lower}

[已有的因果立方根见证](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)在 $gB^2\le E\le B^2/g^2$ 给出 $d(g^2E/B^2)^{1/3}$。这里

$$
\frac{B^{4/3}}{gB^2}=\frac1{gB^{2/3}}>1,
\qquad \frac{B^{4/3}}{B^2/g^2}=\rho^{2/3}<1,
$$

故得到下界 $cd\rho^{2/9}$。当 $s\le\rho^{10/9}$ 时这已足够。当 $s\ge1/4$ 时，[夹角有正下界的全噪声定理](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)在此半径给出 $cd$。事实上，$g<B^{1/3}$ 使 $E/g>B$，而 $(BE^3)^{1/5}=B$，故其有上限公式等于 $B$。只需处理闭区间

$$
\rho^{10/9}\le s\le1/4.
$$

固定足够小的 $\kappa>0$，令

$$
z=\kappa B s^{1/5},\qquad a=z^2/E.
$$

以下四个尺度关系将用于见证的合法性与误差界

$$
\begin{aligned}
\frac as&=\kappa^2B^{2/3}s^{-3/5}
\le C\kappa^2\rho^{7/9},\\
\frac{ag}{z}&=\kappa\rho^{1/3}s^{1/5}
\le\kappa\rho^{1/3},\\
\frac{zB}{sE}&=\kappa B^{2/3}s^{-4/5}
\le C\kappa\rho^{5/9},\\
\frac E{zg}&=\kappa^{-1}\rho^{-1/3}s^{-1/5}
\longrightarrow\infty.
\end{aligned}
$$

第一、第三个幂界使用 $B^{2/3}\le C\rho^{13/9}$ 及 $s\ge\rho^{10/9}$。在同一个最弱单位方向 $e$ 外选单位向量 $f\perp e$，定义倾斜标架

$$
\gamma_b=\sqrt{1-b^2},\qquad
n_b=be-\gamma_b f,\qquad m_b=\gamma_b e+bf,
\qquad V_0=n_s+a m_s.
$$

对策略首次选择的宽度 $r_1$，发出 $H_X(r_1)V_0/M_X(r_1)$ 在两个平面的投影。此回复先于第二宽度选择固定。第二宽度确定后，使用 $h,W,L$，并令

$$
\ell_0(r)=r-r_1,
\qquad t_0=-\frac{ah(-y_*)}{\ell_0(-y_*)},
\qquad q_a=ah+t_0\ell_0.
$$

这里 $\ell_0(-y_i)<0$，且其绝对值一致有正下界，不依赖两宽度的顺序。相反，$\ell_0(r_2)=r_2-r_1$ 可正可负，误差估计只使用其绝对值 $L$。由一致导数界及 $q_a(-y_*)=0$，有

$$
|t_0|\le CaW,\qquad
\mathcal L_X(q_a)\le Cag=o(z).
$$

### 较小宽度间距

若 $L\le E/z$，在同一标架 $(n_s,m_s)$ 中使用 $q_a$ 及 $q_a+\eta z\ell_0$，其中 $\eta>0$ 固定且足够小。两者首次均值恰为已发出的回复。第二均值之差沿 $m_s$，大小为 $\eta zL$。因 $\|P_\ell e\|\le s$，有

$$
\|P_\ell m_s\|\le\gamma_s\|P_\ell e\|+s\|P_\ell f\|\le2s.
$$

除以有正下界的 $M_X$ 后，第二次中点回复对每个平面的误差至多为 $C\eta s zL\le C\eta\xi$。在消去目标 $-y_*$ 处，两多项式的和与差绝对值都为 $\eta z|\ell_0(-y_*)|\asymp\eta z$。又因 $\mathcal L_X(q_a)=o(z)$、$\mathcal L_X(\ell_0)=O(1)$ 及 $z\le\kappa B$，两模型均满足 $\mathcal L_X(q)\le2B$，并按任一共同符号相隔至少 $cz$。

### 较大间距且 $aW\le B$

现在设 $L>E/z$。几何界 $L\le C(g+W)$ 及 $E/(zg)\to\infty$ 给出

$$
W\ge cL,\qquad W/g\longrightarrow\infty,
\qquad aW\ge c aE/z=cz.
$$

若 $aW\le B$，使用标架

$$
n_- =\frac{(1-a^2)n_s+2a m_s}{1+a^2},
\qquad m_- =\frac{(1-a^2)m_s-2a n_s}{1+a^2}.
$$

由 $(1-a^2)^2+4a^2=(1+a^2)^2$，这仍是正交单位标架，且满足 $n_--a m_-=n_s+a m_s=V_0$。记

$$
\beta_-=(m_-)_f
=\frac{(1-a^2)s+2a\gamma_s}{1+a^2}
=s\bigl(1+O(a/s)\bigr)>0.
$$

在正标架 $(n_s,m_s)$ 与负标架 $(n_-,m_-)$ 中分别取

$$
q_+=ah+\eta z\ell_0,
\qquad q_-=-ah+\eta z\frac s{\beta_-}\ell_0.
$$

在两个查询节点处，均值分别为 $H_XV_0+\eta z\ell_0m_s$ 与 $H_XV_0+\eta z\ell_0(s/\beta_-)m_-$。它们的强 $f$ 分量精确相同，均为 $H_X(V_0)_f+\eta z s\ell_0$。弱分量系数之差由直接展开给出

$$
(m_s)_e-\frac{s(m_-)_e}{\beta_-}
=\gamma_s-\frac{s[(1-a^2)\gamma_s-2as]}{(1+a^2)\beta_-}
=\frac{2a}{(1+a^2)\beta_-}.
$$

故第二弱均值之差至多为

$$
C\eta\frac{azL}{s}\le C\eta\frac{zB}{s}=o(E).
$$

投影后其中点满足每个平面的 $\xi=sE$ 约束，首个回复则精确相同。两多项式的和有范数 $\asymp\eta z$，而其差满足

$$
\mathcal L_X(q_+-q_-)
\ge2aW-C\eta z\frac as\ge cz.
$$

这里用了 $aW\ge cz$ 及 $a/s=o(1)$。合法性由

$$
\mathcal L_X(q_\pm)\le aW+C\eta z\le B+C\eta\kappa B<2B
$$

保证。

### 较大间距且 $aW>B$

此时保持强首系数

$$
A_0=-\gamma_s+as
$$

不变。对 $b$ 接近 $s$ 的倾斜标架，定义

$$
c(b)=\frac{A_0+\gamma_b}{b},
\qquad x(b)=\frac{1+A_0\gamma_b}{b}.
$$

于是 $n_b+c(b)m_b=x(b)e+A_0 f$，而 $c(s)=a$、$x(s)=s+a\gamma_s$。直接微分得

$$
\frac{dc}{db}=-\frac{x}{b\gamma_b},
\qquad \frac{dx}{db}=-\frac c{b\gamma_b},
\qquad \frac{dx}{dc}=\frac cx,
\qquad \frac{d(\gamma_b/b)}{dc}=\frac1{bx}.
$$

为控制逆分支，先在 $s/2\le b\le3s/2$ 上注意到

$$
1-\gamma_s\gamma_b
=\frac{s^2+b^2-s^2b^2}{1+\gamma_s\gamma_b}\asymp s^2+b^2.
$$

由于 $a=o(s)$ 且 $s\le1/4$，这给出 $x(b)\asymp s$、$b\asymp s$、$\gamma_b\asymp1$，从而 $-dc/db\asymp1$。令

$$
\varepsilon=\eta z/W,
\qquad \frac\varepsilon a<\eta\frac zB\le\eta\kappa.
$$

因此 $\varepsilon\ll a\ll s$，该单调分支上存在唯一 $b<s$ 使 $c(b)=a+\varepsilon$。中值定理还给出所需的绝对位移界

$$
|b-s|\le C\varepsilon.
$$

在整个参数段 $a\le c\le a+\varepsilon$ 上均有 $c\asymp a$、$b\asymp x\asymp s$。在对应标架中取

$$
q_c=ch+t_0\frac sb\ell_0.
$$

两个节点的完整均值为

$$
Y_c(r_j)
=\left[H_X(r_j)x(b)+t_0s\ell_0(r_j)\frac{\gamma_b}{b}\right]e
+\left[H_X(r_j)A_0+t_0s\ell_0(r_j)\right]f.
$$

因而两次读数的强系数都与基准 $c=a,b=s$ 精确相同。弱系数关于 $c$ 的导数为

$$
H_X(r_j)\frac cx+t_0s\ell_0(r_j)\frac1{bx}.
$$

这里必须保留第二项前的 $s$。由 $|t_0|\le CaW$、$|\ell_0(r_j)|\le L$ 及有界的 $W,L$，导数绝对值至多为 $Ca/s$。故两次弱均值变化均至多为 $Ca\varepsilon/s$，并且

$$
\frac{a\varepsilon}{s}
<\eta\frac{a^2z}{sB}
=\eta\frac{z^5}{sBE^2}
=\eta\kappa^5E.
$$

首个已发出的回复对基准精确，对扰动模型也在允许噪声内。第二次取中点，利用 $\|P_\ell e\|\le s$ 及 $M_X$ 的正下界，两个平面的误差均至多为 $\xi$。

最后核对合法性及共同符号下的分离。因为 $|s/b-1|\le C\varepsilon/s$，

$$
\mathcal L_X(q_c-q_a)
\le W\varepsilon+C aW\frac\varepsilon s
\le C\eta z.
$$

基准范数为 $O(ag)=o(z)$，因此两模型都严格位于 $2B$ 的合法界内。在单位权重目标处，$|h(-y_*)|\ge W-Cg\ge W/2$，且

$$
q_c(-y_*)-q_a(-y_*)
=h(-y_*)\left[\varepsilon-a\left(\frac sb-1\right)\right].
$$

括号内为 $\varepsilon(1+O(a/s))$，其绝对值至少为 $\varepsilon/2$。由于 $q_a(-y_*)=0$，和与差在该目标处都具有至少 $W\varepsilon/4=\eta z/4$ 的绝对值。这同时给出两个共同符号下的分离。

### 回复的因果顺序与边界

三个构造都使用同一个预先发出的首回复。第二宽度确定后，选出的每个模型都用一个固定合法多项式及一个固定标架解释两次读数。重复查询时复用首回复。只查询一次即停止时，补入一个未读的互异宽度作构造，实际记录仍仅含首回复。不查询时，零偏移与最大偏移为 $d$ 的合法模型共享空记录，直接给出 $d/2$ 的下界。

因此，每个确定性两查询策略都有一份共同完整记录，使某个模型上的误差至少为 $cdz/B=cds^{1/5}$。这里使用留数因子 $d/(2B)$，并将两模型按共同符号的距离再除以二。与立方根下界及 $s\ge1/4$ 的情形合并，便得到全部正夹角的一致下界。两段在 $s=\rho^{10/9}$ 处都等于 $d\rho^{2/9}$，端点 $s=1$ 的量级为 $d$。

## 端点精确重合时的全夹角全噪声恢复 {#ou-native-aligned-endpoint-all-noise}

沿用原模型、合法半径 $d$ 及[有限尺度几何](#ou-native-endpoint-angle-geometry)，要求实际极小点满足 $r_*=1$，因而 $D=w=g$。固定 $C_a>0$，对足够小的 $\rho_0>0$，假设

$$
0<\rho=\frac{g^3}{B}\le\rho_0,\qquad
a_X=\frac Bg\le C_a\rho^2.
$$

第二个条件等价于 $B^3\le C_a g^7$。本节允许任意 $E\ge0$，并令 $0<s=s_\theta\le1$、$\xi=sE$。至多两次自适应成对查询的确定性风险满足以下书面证明规律：

$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp
\begin{cases}
0,&E=0,\\[2pt]
d\sqrt{gE}/B,&0<E\le gB^2,\\[2pt]
\displaystyle\frac dB\min\left\{B,\max\left\{(Bg^2E)^{1/3},(BsE^3)^{1/5}\right\}\right\},&E\ge gB^2.
\end{cases}
$$

$E=0$ 时为精确等式。所有误差都按一个共同符号计算。比较常数及 $\rho_0$ 只依赖固定几何常数与 $C_a$，对满足条件的间距、合法半径、夹角及噪声半径一致。[固定半径定理](#ou-native-endpoint-angle-rate)在其假设 $a_X\le C_a\rho^{10/9}$ 下也成立。

### 可变噪声半径的自适应上界

精确恢复及 $0<E\le gB^2$ 的结论来自[端点低噪声定理](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise)。当 $E\ge gB^2$ 时，记

$$
C_E=(Bg^2E)^{1/3},\qquad F_E=(BsE^3)^{1/5},\qquad
Z=\max\{C_E,F_E\},\qquad E_c=\frac{B^2}{g^2}=a_X^2.
$$

若 $Z\ge B$，零估计器的误差至多为 $d$。以下设 $Z<B$，故 $E<E_c$。令 $E_t=\sqrt B\,g^{5/2}$。恒等式

$$
\frac{E_t}{gB^2}=a_X^{-3/2}>1,\qquad
\frac{E_t}{B}=g\sqrt\rho<1,\qquad
\frac{E_t}{E_c}=\rho^{3/2}<1
$$

表明[对夹角一致的立方根窗口](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window)覆盖 $gB^2\le E\le E_t$。由 $s\le1$，此时 $F_E\le C_E$，故该闭区间的上界已经成立。

当 $E>E_t$ 时，令 $S=E/Z$、$u=\max\{s,\rho^2\}$。尺度假设给出

$$
\begin{aligned}
g^2&=\rho a_X,& B^{2/3}&=a_X\rho^{1/3},\\
g&=O(\rho^{3/2}),& B&=O(\rho^{7/2}),\\
E&<E_c=O(\rho^4),& E/u&=O(\rho^2),\\
Z/B&\ge\sqrt\rho,& S&\le B/g^2=O(\sqrt\rho).
\end{aligned}
$$

$S$ 的界由 $E/C_E$ 在 $E_c$ 处达到最大值得到。此外，

$$
\frac{BE}{Z^2}\le\frac{BE}{C_E^2}\le\frac B{g^2},\qquad
g+S+B/u\le C Z/B,\qquad
Z^5\ge BuE^3.
$$

中间的不等式使用 $B/u\le C_a g$ 及 $g=O(\rho^{3/2})$。最后一个不等式中的 $s$ 项由 $F_E^5=BsE^3$ 控制，$\rho^2$ 项则由

$$
\frac{B\rho^2E^3}{C_E^5}=\left(\frac E{E_c}\right)^{4/3}\le1
$$

控制。特别地，充分小的 $\rho_0$ 保证 $E\le Z$，故直接噪声下界已包含在此尺度中。

先查询宽度 $1$，沿用[几何一节](#ou-native-endpoint-angle-geometry)的 $x,A$ 及相容拟合。平方先导误差为 $O(xE+E^2+\xi)$。若 $x\le Mu$，取 $\epsilon=CuE$ 及

$$
v=\max\{L_0,S\},\qquad T=C_0Z/v.
$$

基准宽度在带内，满足 $v=o(1)$、$W_v=O(v)$、$E/v\le Z$ 及 $v\le CZ/B$。先导不等式的两项为

$$
B\epsilon v^2\le C\left(BuEg^2+\frac{BuE^3}{Z^2}\right)\le CZ^3,
$$

这里使用 $u\le1$、$C_E^3=Bg^2E$ 及 $Z^5\ge BuE^3$。取充分大的固定 $C_0$，可使 $T/B$ 充分大、$\epsilon/T^2$ 充分小。若 $A\le T$，选择基准宽度并取向使 $t,t'\ge0$。若 $A>T$，取向使 $c,c'>0$，并从 $v$ 作带符号穿越，得到 $L\ge v$、$W\le C(v+B/A)$ 及 $t,t'<0$。[首个弱坐标较小的证明](#ou-native-endpoint-angle-upper)分别给出加权直径

$$
O(vT+E/v),\qquad
O\left(E/v+v\epsilon/T+B\epsilon/T^2\right).
$$

两者均为 $O(Z)$，因为 $vT=C_0Z$、$B\epsilon/T^2\le CZ$，且 $v\epsilon/T=(vT)(\epsilon/T^2)=O(Z)$。

若 $x>Mu$，取 $M$ 相对 $C_a$ 及几何常数充分大。由 $E=o(u)$ 及 $|c|\le Ca_X\le CC_a u$，每个拟合均满足 $|\alpha|-|c|\ge cx$。因此可对 $t,t'$ 同号的取向应用[根比较](#ou-native-endpoint-angle-upper)。此时 $\epsilon=CxE$。取

$$
v=\max\{L_0,\xi/(Zx)\},\qquad G=v+B/x,\qquad T=C_0Z/G.
$$

有 $v\le C(g+S)=o(1)$ 及 $G\le C(g+S+B/u)\le CZ/B$。为验证 $B\epsilon G^2\le CZ^3$，使用 $x$ 有界并逐项估计：

$$
\begin{aligned}
BxEg^2&\le C C_E^3,\\
B^3E/x&\le C B^3E/u
=C\frac{a_X^2}{u}C_E^3\le C\rho^2 Z^3,\\
BxE\left(\frac{\xi}{Zx}\right)^2
&=\frac{BE\xi^2}{Z^2x}\le C\frac{BsE^3}{Z^2}\le CZ^3.
\end{aligned}
$$

末行使用 $x>Mu\ge Ms$。因此 $T/B$ 充分大、$\epsilon/T^2$ 充分小，且

$$
\frac{B\epsilon}{T^2}=O(Z),\qquad
\frac{G\epsilon}{T}=O(Z^2/B)=O(Z),\qquad
GE\le CZ\frac{E_c}{B}=O(\sqrt\rho\,Z),\qquad
\frac{\xi}{xv}\le Z.
$$

若 $A\le T$，使用 $W_v=O(v)$ 的基准宽度，取向使 $t,t'\ge0$。单位权重目标处的合法性给出 $|t'|/L\le C(B+|c'|W)$，并有 $|c'|\le Cx$ 及 $|c-c'|\le CT$。根比较给出直径 $O(GT+GE+\xi/(xv))=O(Z)$。若 $A>T$，带符号穿越给出 $W\le C(v+B/A)$、$c'\asymp A\le Cx$、$t,t'<0$ 及 $|c-c'|\le C\epsilon/A$。同一个比较给出

$$
O\left(G\epsilon/T+B\epsilon/T^2+GE+\xi/(xv)\right)=O(Z).
$$

真实模型保证每一分支都有相容合法拟合。选择其中一个仍满足 $\mathcal L_X(q)\le2B$，再以留数因子 $d/(2B)$ 将模去共同符号的直径转换为所述上界。

### 同一倾斜制备在可变半径下的应用

[因果立方根见证](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)在 $gB^2\le E\le E_c$ 上给出 $cd\min\{B,C_E\}/B$，并在 $E_c$ 以上给出饱和下界。若 $s\ge1/4$，该处的有界夹角定理给出本节规律：当 $D=w=g$ 时，两个过渡半径均为 $E_t$，且 $s^{1/5}\asymp1$。

只需处理 $0<s\le1/4$、$E<E_c$ 且 $F_E\ge C_E$ 的区域。令

$$
e_0=E/B^{4/3},\qquad z=\kappa\min\{B,F_E\},\qquad a=z^2/E.
$$

夹角项占优及 $E<E_c$ 给出

$$
\rho^{5/6}\le e_0<\rho^{-2/3},\qquad
s\ge\rho^{10/9}e_0^{-4/3}\ge\rho^2.
$$

[前面三个精确倾斜构造](#ou-native-endpoint-angle-lower)所需的全部可变半径估计来自

$$
\begin{aligned}
\frac{ag}{z}&\le\kappa\rho^{1/3}s^{1/5}e_0^{-2/5}\le\kappa,\\
\frac as&\le\kappa^2B^{2/3}\rho^{-2/3}e_0\le C\kappa^2\rho,\\
\frac{zB}{sE}&\le\kappa B^{2/3}\rho^{-8/9}e_0^{2/3}\le C\kappa\rho,\\
\frac E{zg}&\ge\kappa^{-1},\qquad
z/B\le\kappa,\qquad z^5\le\kappa^5BsE^3.
\end{aligned}
$$

$a/s$ 及 $zB/(sE)$ 的界使用 $B^{2/3}\le C_a\rho^{7/3}$ 及显示的 $s$ 下界。先固定充分小的 $\kappa$，再固定充分大的 $C_*$，最后取相对 $C_*$ 充分小的 $\eta$。上述估计保证 $a/s$ 一致充分小。

使用前面完全相同的标架 $(n_b,m_b)$、$V_0=n_s+a m_s$ 及抵消多项式 $q_a=ah+t_0\ell_0$。在第二宽度选择之前，发出 $H_X(r_1)V_0/M_X(r_1)$ 的双平面投影。第二宽度选定后，$h,W,L,\ell_0,t_0$ 均沿用该证明中的定义。精确抵消及导数界给出

$$
q_a(-y_*)=0,\qquad |t_0|\le CaW,\qquad
\mathcal L_X(q_a)\le Cag\le C\kappa z.
$$

若 $L\le C_*E/z$，在 $(n_s,m_s)$ 中使用 $q_a$ 与 $q_a+\eta z\ell_0$。两者首次回复精确相同。由 $\|P_\ell m_s\|\le2s$，第二次投影差至多为 $C\eta szL\le C\eta C_*\xi$。选取 $\eta$ 使各平面的中点回复合法。两个合法性范数均至多为 $C\kappa z+C\eta z<2B$。在 $-y_*$ 处，两多项式的和与差的绝对值均为 $\eta z|\ell_0(-y_*)|\asymp\eta z$。

若 $L>C_*E/z$，由 $E/z\ge g/\kappa$ 及 $L\le C(g+W)$ 得 $W\ge cL$，并有

$$
W/g\ge cC_*/\kappa,\qquad aW\ge cC_*aE/z=cC_*z.
$$

当 $aW\le B$ 时，使用前面的旋转标架 $(n_-,m_-)$ 及 $\beta_-=(m_-)_f$，取

$$
q_+=ah+\eta z\ell_0,\qquad
q_-=-ah+\eta z(s/\beta_-)\ell_0.
$$

恒等式 $n_--a m_-=V_0$ 保证首回复对两者都精确。两者的 $f$ 斜率均为 $\eta zs$，故强坐标数据相同。精确弱系数差 $2a/((1+a^2)\beta_-)$ 给出的第二次差至多为

$$
C\eta azL/s\le C\eta zB/s\le C\eta\kappa\rho E.
$$

投影及 $M_X$ 的正下界保证中点回复合法。又因 $\beta_-/s=1+O(a/s)$，两多项式之和的范数为 $\asymp\eta z$，其差的范数至少为 $2aW-C\eta za/s\ge cz$。合法性来自 $\mathcal L_X(q_\pm)\le aW+C\eta z\le B+C\eta\kappa B<2B$。

当 $aW>B$ 时，使用前面固定强坐标的曲线 $c(b),x(b)$，其中 $A_0=-\gamma_s+as$。令 $\varepsilon=\eta z/W$，则

$$
\varepsilon/a<\eta z/B\le\eta\kappa,\qquad
W/g>B/(ag)\ge\kappa^{-2}.
$$

导数恒等式 $dc/db=-x/(b\gamma_b)$ 及 $dx/dc=c/x$ 因而适用于同一条 $b\asymp x\asymp s$ 的分支，给出唯一的 $b<s$ 满足 $c(b)=a+\varepsilon$，并有 $|b-s|\le C\varepsilon$。在相应固定标架中使用 $q_c=ch+t_0(s/b)\ell_0$ 及基准 $q_a$。两者在两个节点的强系数均精确相同。弱系数的导数恰为

$$
H_X(r_j)\frac cx+t_0s\ell_0(r_j)\frac1{bx},
$$

其绝对值至多为 $Ca/s$。因此每次完整弱坐标差均至多为

$$
C a\varepsilon/s
<C\eta\frac{a^2z}{sB}
=C\eta\frac{z^5}{sBE^2}\le C\eta\kappa^5E.
$$

这个界同时控制相对已发出基准回复的全部首次误差，以及第二次中点回复的一半差值。由 $\|P_\ell e\|\le s$ 并除以 $M_X$，两次回复都合法。合法性及分离还使用

$$
\mathcal L_X(q_c-q_a)\le W\varepsilon+CaW\varepsilon/s\le C\eta z,\qquad
|h(-y_*)|\ge W-Cg\ge W/2.
$$

结合 $\mathcal L_X(q_a)\le C\kappa z$，两个范数均小于 $2B$。抵消目标处的差为 $h(-y_*)[\varepsilon-a(s/b-1)]$，由 $a/s$ 充分小，方括号的绝对值至少为 $\varepsilon/2$。由于 $q_a(-y_*)=0$，多项式之和在那里取同一个值。因此两种共同符号都给出至少 $W\varepsilon/4=\eta z/4$ 的分离。

三个情形均沿用[回复的因果顺序、重复查询及停止约定](#ou-native-endpoint-angle-lower)。每份完整记录都由两个固定合法模型解释，每个模型在所有宽度共享一个固定标架。留数映射及模去共同符号后的半距离给出至少 $cdz/B$ 的误差，因而在所需区域证明截断夹角下界。

### 饱和、取等与匹配关系

立方根见证在 $E_c$ 给出 $cd$。若 $E_5=B^{4/3}s^{-1/3}<E_c$，则 $E_5$ 处的夹角下界也给出 $cd$。当 $s\le1/4$ 时使用 $z=\kappa B$ 的倾斜见证，当 $s\ge1/4$ 时应用有界夹角定理。固定目标、$d$ 及两个平面后，允许的噪声集合随 $E$ 增大。单调性将上述下界延伸至各自半径以上，零估计器给出上限。因此饱和尺度为

$$
E_{\mathrm{sat}}=\min\{E_c,E_5\}.
$$

两个未截断项在 $E_\times=\sqrt B\,g^{5/2}s^{-3/4}$ 处相等，且

$$
\frac{E_\times}{E_c}=\left(\frac{\rho^2}{s}\right)^{3/4},\qquad
\frac{E_5}{E_c}=\left(\frac{\rho^2}{s}\right)^{1/3},\qquad
\frac{E_\times}{E_5}=\left(\frac{\rho^2}{s}\right)^{5/12}.
$$

因此，五次根项存在未饱和区间当且仅当 $s>\rho^2$。当 $s=\rho^2$ 时，交叉半径及两个饱和半径重合。当 $s<\rho^2$ 时，立方根项先达到上限。在 $E=gB^2$ 处，$(F_E/C_E)^5=s a_X^2<1$，低噪声式与立方根式均等于 $dg$。

在 $E=B^{4/3}$ 处，本节规律给出 $d\max\{\rho^{2/9},s^{1/5}\}$，与[固定半径定理](#ou-native-endpoint-angle-rate)在公共假设下匹配。当 $s$ 有正下界时，它与 $D=w=g$ 下的[有界夹角全半径公式](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)匹配。在[平面近乎重合的扇区](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle)，$s\lesssim g^2=\rho a_X\lesssim\rho^3<\rho^2$，故同一公式给出直至饱和的立方根规律。

## 实际固定半径 zeta 目标及与全半径结果的衔接 {#ou-native-endpoint-angle-actual}

[近乎重合平面的端点结论](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle)已经构造出无穷多个实际单零点目标对，其平方承载正负两个纵坐标的质量，并给出精确满足 $r_*=1$ 的已知尺度 $X$。取任意固定合法半径 $0<d\le2$。同一目标选择与尺度调谐不依赖 $d$，而 $B$ 随 $d$ 线性变化。因此该处的渐近式给出

$$
g\asymp\frac1{\sqrt X\log X},\qquad
a_X=\frac Bg\sim\frac{4d}{X\Lambda_X},\qquad
\rho=\frac{g^3}B\asymp(\log X)^{-1},
\qquad \Lambda_X=\log X-2\log(2\pi).
$$

特别地，$\rho\to0$ 且

$$
\frac{a_X}{\rho^{10/9}}
\asymp\frac{(\log X)^{1/9}}X\longrightarrow0.
$$

对这些实际固定 $d$ 的目标，在 $E=B^{4/3}$、$\xi=s_\theta B^{4/3}$ 处，全部正夹角的风险为下式。这个推论的比较常数可依赖固定的 $d$。

$$
\mathfrak R_X^{\mathrm{ad},2}(B^{4/3})
\asymp d\max\{(\log X)^{-2/9},s_\theta^{1/5}\}.
$$

交叉夹角尺度为 $s_\theta=\rho^{10/9}\asymp(\log X)^{-10/9}$。低于该尺度，风险维持 $d(\log X)^{-2/9}$。高于该尺度，风险按 $ds_\theta^{1/5}$ 增长，直至夹角有正下界时的 $d$ 量级。

这与[夹角有正下界的全半径公式](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)在其饱和半径相符。在近乎重合平面的全半径定理与固定半径定理的公共假设下，$s_\theta\lesssim g^2=a_X\rho\lesssim\rho^{19/9}$ 位于交叉尺度以下，该定理在本半径的立方根值恰为 $d\rho^{2/9}$。

对每个固定合法的 $d$，同一批实际目标还满足

$$
\frac{a_X}{\rho^2}\asymp\frac{\log X}{X}\longrightarrow0.
$$

因此，充分大的 $X$ 满足[端点重合的全半径规律](#ou-native-aligned-endpoint-all-noise)。其中五次根项的未饱和区间恰在 $s_\theta>\rho^2$ 时出现，阈值为 $\rho^2\asymp(\log X)^{-2}$。固定噪声半径的夹角交叉尺度仍为 $\rho^{10/9}\asymp(\log X)^{-10/9}$，代入全半径公式即得显示的实际固定半径推论。

## 带符号端点位移下的全夹角全噪声恢复 {#ou-native-signed-endpoint-all-noise}

极小点移到端点任一侧时，五次根贡献还受到 $E/D$ 的限制。沿用[端点低噪声定理](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-low-noise)的原始双目标模型、合法半径 $d$ 与带方向 $\sigma\in\{-1,1\}$，令
$$
s_*=\sigma(r_*-1),\qquad \delta=(s_*)_+,\qquad \lambda=(-s_*)_+,
\qquad w=g+\lambda,\qquad D=w+\delta.
$$
沿用该页[直至饱和的有限尺度几何](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)，其中 $D\ge w\ge g>0$，$w,D\to0$，$H_X,M_X$ 一致正且有界，目标权重可比且最大值为一，仿射插值的系数与导数一致有界，并且
$$
cw\le W\le C,\qquad L\lesssim D+W,\qquad
L_0\asymp D,\quad W_{L_0}\asymp w,\qquad W_v\lesssim D+v.
$$
这里最后一个界用于首宽度为 $1$、向内距离 $v$ 小的宽度对。同时保留该页固定内点的有符号穿越条件 $-\sigma h_{\tau_0}(-y_*)\ge c_0>0$。还要求原模型已证明的物理合法性界 $B/g=o(1)$，使所有合法拟合的归一化向量一致有界。固定 $C_a>0$，假设
$$
0<\rho=\frac{w^3}{B}\le\rho_0,\qquad
a_w=\frac Bw\le C_a\rho^2
\quad\Longleftrightarrow\quad B^3\le C_a w^7,
$$
其中 $\rho_0$ 对固定几何常数及 $C_a$ 足够小。这里允许 $w/g$ 无界，分别记 $a_w=B/w$ 与 $a_X=B/g$。对任意 $0<s=s_\theta\le1$、$\xi=sE$，至多两次确定性自适应成对查询的风险满足
$$
\mathfrak R_X^{\mathrm{ad},2}(E)\asymp
\begin{cases}
0,&E=0,\\[2pt]
d\sqrt{wE}/B,&0<E\le wB^2,\\[2pt]
\displaystyle\frac dB\min\left\{B,\max\left\{(Bw^2E)^{1/3},
\min\left(\frac ED,(BsE^3)^{1/5}\right)\right\}\right\},&E\ge wB^2.
\end{cases}
$$
$E=0$ 时可精确恢复。误差按一个共同符号计算。常数只依赖上述固定常数，对满足条件的有限尺度、位移、合法半径、角度及噪声半径一致。

### 上界与独立的范数先导分支

零噪声及 $E\le wB^2$ 由端点低噪声定理给出。对 $E\ge wB^2$，写
$$
C_E=(Bw^2E)^{1/3},\qquad F_s=(BsE^3)^{1/5},\qquad
Z=\max\{C_E,\min(E/D,F_s)\},\qquad E_c=B^2/w^2.
$$
若 $Z\ge B$，输出零。否则 $E<E_c$，令 $S=E/Z$。若 $S\le D$，用距离 $L_0$、范数 $W_{L_0}\asymp w$ 的调谐宽度对，取 $T=C_0(BE/w)^{1/3}\gtrsim\max(B,\sqrt E)$。[带符号立方根上界](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-cubic-window)在吸收 $E/D$ 之前，已给出直径 $O(C_E+E/D)=O(Z)$，其中用到 $E/D\le Z$。当 $A\le T$ 时按 $t\ge0$ 定向。当 $A>T$ 时按 $c>0$ 定向并从 $L_0$ 作有符号穿越，强制 $t<0$。

以下设 $S>D$。于是 $Z\ge F_s$，且 $C_E\le Z<E/w$ 推出 $E>\sqrt B\,w^{5/2}$。令 $u=\max(s,\rho^2)$，则
$$
\begin{aligned}
w^2&=\rho a_w,& B^{2/3}&=a_w\rho^{1/3},&
Z/B&\ge\sqrt\rho,& S&\le B/w^2=O(\sqrt\rho),\\
E&<E_c=O(\rho^4)=o(u),& B/u&\lesssim w=O(\rho^{3/2}),&
w+S+B/u&\lesssim Z/B,& Z^5&\ge BuE^3.
\end{aligned}
$$
最后一个界的 $s$ 对应 $Z\ge F_s$，$\rho^2$ 对应 $B\rho^2E^3/C_E^5=(E/E_c)^{4/3}\le1$。此外 $E\le Z$。固定足够大的 $M$，以下阈值常数 $C_0$ 也取足够大。先查询端点，使用[相容拟合几何](#ou-native-endpoint-angle-geometry)中的 $x,A,\alpha,c,t$，其平方先导误差仍为 $O(xE+E^2+\xi)$，由物理合法性界可知该估计对 $w/g$ 一致。

若 $x\le Mu$，取 $\epsilon=CuE$、$v=\max(L_0,S)\lesssim S$、$T=C_0Z/v$。此时 $W_v=O(v)$，$v\lesssim Z/B$、$E/v\le Z$，且 $B\epsilon v^2\lesssim BuE^3/Z^2\le Z^3$。取足够大的固定 $C_0$，便有 $T/B$ 大、$\epsilon/T^2$ 小。$A\le T$ 时用基准宽度并令 $t,t'\ge0$。当 $A>T$ 时令 $c,c'>0$ 并从 $v$ 作穿越，使 $L\ge v$、$W\lesssim v+B/A$、$t,t'<0$。[小弱坐标证明](#ou-native-endpoint-angle-upper)分别给出
$$
O(vT+E/v),\qquad O(E/v+v\epsilon/T+B\epsilon/T^2)=O(Z).
$$

若 $x>Mu$，则 $\epsilon=CxE=o(x^2)$，每个拟合都满足 $|\alpha|\asymp x$。先按范数先导再分一次。取固定小 $\kappa_p>0$。若 $A\ge\kappa_px$，令 $c,c'>0$，则 $c,c'\asymp A$、$|c-c'|\lesssim xE/A=O(E)$。选择固定分离的第二宽度，使 $W,L^{-1}=O(1)$。$t,t'$ 同号时，普通模长比较给出 $|t-t'|=O(E)$。异号时，将 $Z_1=\alpha e+U$、$tm=ye+V_\perp$ 代入 $ct=\alpha y+U\cdot V_\perp$。弱坐标差为 $O(E)$，强坐标差为 $O(\xi)$，故
$$
A(|t|+|t'|)\lesssim |ct-c't'|
\lesssim xE+\xi+E(|t|+|t'|).
$$
因 $A\gtrsim x\gg E$ 且 $\xi\lesssim xE$，吸收最后一项得 $|t|+|t'|=O(E)$。两种符号情形的加权直径均为 $O(E)=O(Z)$。

若 $A<\kappa_px$，则充分小的 $\rho_0$ 保证全部拟合满足 $|c|\le2\kappa_px$，因而 $|\alpha|-|c|\ge cx$。[根比较](#ou-native-endpoint-angle-upper)对 $t,t'$ 同号的定向给出
$$
|t-t'|\lesssim\big((E+|c-c'|)|t'|+\xi\big)/x.
$$
选择
$$
v=\max\{L_0,\xi/(Zx)\},\qquad
v_*=\begin{cases}w,&v=L_0,\\v,&v>L_0,\end{cases}
\qquad G=v_*+B/x,\qquad T=C_0Z/G.
$$
在 $v=L_0$ 时用调谐界 $W_v=O(w)$。当 $v>L_0\asymp D$ 时，有 $W_v=O(v)$。于是 $W_v=O(v_*)$，$G\lesssim w+\xi/(Zx)+B/u\lesssim Z/B$，并且
$$
B\epsilon G^2\lesssim Bw^2E+B^3E/u+
\frac{BE\xi^2}{Z^2x}\lesssim Z^3.
$$
中项等于 $(a_w^2/u)C_E^3=O(\rho^2 C_E^3)$。末项用 $\xi^2/x\lesssim sE^2$。因此 $T/B$ 大、$\epsilon/T^2$ 小。$A\le T$ 时用基准宽度并令 $t,t'\ge0$。当 $A>T$ 时按 $c,c'>0$ 作有符号穿越，得到 $L\ge v$、$W\lesssim v_*+B/A$、$t,t'<0$。单位权重目标的合法性给出 $|t'|/L\lesssim B+|c'|W$，从而按[全半径上界的直径比较](#ou-native-aligned-endpoint-all-noise)，两分支分别为
$$
O(GT+GE+\xi/(xv)),\qquad
O(G\epsilon/T+B\epsilon/T^2+GE+\xi/(xv)).
$$
结合上面的先导不等式、$Z<B$、$GE\lesssim ZE_c/B=O(\sqrt\rho Z)$ 及 $\xi/(xv)\le Z$，可知两式均为 $O(Z)$。真实模型保证相容合法拟合存在。留数因子 $d/(2B)$ 将这些直径变为所需上界。

### 带符号尺度下的三个精确下界构造

[端点全噪声下界](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)给出截断立方根贡献，并在 $s\ge1/4$ 时给出匹配规律。只需处理 $0<s\le1/4$、$E<E_c$ 且 $\min(E/D,F_s)\ge C_E$。令
$$
z=\kappa\min(B,E/D,F_s),\qquad a=z^2/E,\qquad e_0=E/B^{4/3}.
$$
其中 $\kappa>0$ 为足够小的固定数。由 $F_s\ge C_E$ 及 $E<E_c$，
$$
\rho^{5/6}\le e_0<\rho^{-2/3},\qquad
s\ge\rho^{10/9}e_0^{-4/3}\ge\rho^2.
$$
[可变半径倾斜构造的尺度估计](#ou-native-aligned-endpoint-all-noise)将 $g$ 换成 $w$、并用 $z\le\kappa F_s$，逐项给出
$$
\frac{ag}{z}\le\frac{aw}{z}=\frac{zw}{E}\le\kappa,\qquad
\frac as\le C\kappa^2\rho,\qquad
\frac{zB}{sE}\le C\kappa\rho,\qquad
z^5\le\kappa^5 BsE^3,\qquad E/z\ge D/\kappa.
$$
这里 $a/s$ 与 $zB/(sE)$ 的界使用 $B^{2/3}=a_w\rho^{1/3}\le C_a\rho^{7/3}$。减小 $z$ 仍保留这些上界。沿用[因果下界](#ou-native-endpoint-angle-lower)中定义的倾斜标架及 $V_0,h,W,L,\ell_0,t_0,q_a$，不改变其公式。在第二宽度选定之前，发出 $H_X(r_1)V_0/M_X(r_1)$ 的双平面投影作为首答。精确消去仍给出 $q_a(-y_*)=0$、$|t_0|\lesssim aW$ 及 $\mathcal L_X(q_a)\lesssim ag\le\kappa z$。

在该节的“较小宽度间距”构造中，将分界改为 $L\le C_*E/z$。同标架斜率扰动 $\eta z\ell_0$ 的每平面作用至多为 $C\eta szL\le C\eta C_*\xi$。固定大 $C_*$ 后取足够小的 $\eta$，中点回复合法。精确消去使两种共同符号下的目标间距均为 $\gtrsim\eta z$，两模型范数都小于 $2B$。

若 $L>C_*E/z$，则 $E/z\ge D/\kappa$ 与 $L\lesssim D+W$ 给出 $W\gtrsim L$、$W/g\ge cC_*/\kappa$ 及 $aW\gtrsim C_*z$。在同节“较大间距且 $aW\le B$”的反向标架构造中，首答仍精确相同、强数据仍精确匹配，弱数据差至多为 $C\eta azL/s\le C\eta zB/s\le C\eta\kappa\rho E$。范数满足 $\mathcal L_X(q_\pm)\le B+C\eta z<2B$。由 $\beta_-/s=1+O(a/s)$ 与 $aW\gtrsim C_*z$ 可得和与差的范数都至少为 $cz$。

在同节“较大间距且 $aW>B$”的固定强系数旋转曲线中，取 $\varepsilon=\eta z/W$。此时 $\varepsilon/a<\eta\kappa$、$W/g>\kappa^{-2}$，故原逆分支及导数恒等式适用，$b\asymp x(b)\asymp s$、$|b-s|\lesssim\varepsilon$。节点弱数据的导数仍为 $O(a/s)$，所以全部弱差至多为
$$
C a\varepsilon/s<C\eta\frac{z^5}{sBE^2}\le C\eta\kappa^5E.
$$
强系数在两节点精确相同。由 $\|P_\ell e\|\le s$ 及 $M_X$ 的正下界，上述两种大间距情形的弱差界都转为每平面至多 $\xi$ 的误差。首答与基准模型完全相符，对扰动模型也合法。第二答取中点。原证明的 $\mathcal L_X(q_c-q_a)\lesssim\eta z$、$|h(-y_*)|\ge W-Cg\ge W/2$ 及括号 $\varepsilon(1+O(a/s))$ 给出合法性和两种共同符号下的 $\gtrsim\eta z$ 分离。小间距与旋转曲线两构造的消去代价始终为 $O(ag)$。

三种构造都解释同一个已发首答。按该节“回复的因果顺序与边界”，第二宽度重复或一次查询后停止时，用任一未读互异宽度补齐构造，实际记录保留首答，重复查询复用它。零查询用空记录下界。每个完成记录由两个固定合法模型解释，每个模型在两次查询共享一个固定标架。留数因子 $d/(2B)$ 及两模型距离的一半给出 $cdz/B$。与立方根贡献取最大值，便得所述下界。

### 饱和与等号情形

角度贡献达到 $B$ 当且仅当 $E\ge BD$ 且 $E\ge E_5:=B^{4/3}s^{-1/3}$。立方根项在 $E_c$ 达到 $B$，故饱和尺度为
$$
E_{\mathrm{sat}}=\min\{E_c,\max(BD,E_5)\}.
$$
在此半径，下界由上述构造或立方根截断给出。噪声集合的单调性将其延伸到更大半径，零估计给出上界 $d$。若 $B\le w^2D$，则 $E_c\le BD$，任意角度都在立方根尺度饱和。若 $B>w^2D$，角度项严格提前达到截断当且仅当 $s>\rho^2$。在 $B>w^2D$ 的情形下，$s=\rho^2$ 使 $E_5=E_c$，两个饱和半径相等。$B=w^2D$ 时 $BD=E_c$，$s\ge\rho^2$ 给出同半径的并列截断。当 $s<\rho^2$ 时角度项更晚。角度截断的两个半径在允许的夹角内可取等号，当且仅当 $B/D^3\le1$，此时等号位于 $s=B/D^3$。若还满足 $B=w^2D$，则 $s=\rho^2$ 使三个截断半径全相等。

未截断的三项两两相等的半径为
$$
E_{CL}=\sqrt B\,wD^{3/2},\qquad
E_{L5}=\sqrt{Bs}\,D^{5/2},\qquad
E_{C5}=\sqrt B\,w^{5/2}s^{-3/4}.
$$
当 $s>(w/D)^2$ 时，包络依次为立方根、线性、五次根，各交界值相等，直至截断。等号 $s=(w/D)^2$ 使三个半径重合。若 $s<(w/D)^2$，线性项不占优，包络在 $E_{C5}$ 从立方根直接转向五次根，若此前尚未截断。$E=wB^2$ 时附加项不超过 $E/D\le wB$，低噪声与立方根值同为 $dw$。$D=w$ 时，$F_s>E/w$ 要求 $E<\sqrt{Bs}\,w^{5/2}$，而 $F_s>C_E$ 要求 $E>\sqrt B\,w^{5/2}s^{-3/4}$。由 $s\le1$ 可知二者不能同时成立。因此本公式化为前面端点重合公式中以 $w$ 替代 $g$ 的表达式，$s=1$ 时仍有三项相等。当 $D=w=g$ 时便精确恢复原定理。

## 实际 ζ 零点实现三个恢复区间 {#ou-native-signed-endpoint-actual-three-regimes}

固定合法半径 $0<d\le2$，取两个以 $1$ 为共同端点的固定宽度带，分别向左、向右延伸。对下文选出的实际 ζ 单零点对，调节共同物理尺度，使有限尺度极小点在指定的一侧，距 $1$ 恰为 $(R-1)g$。于是 $D=Rg$。含极小点的一侧有 $w=g$，另一侧有 $w=D$。每侧至多查询两次。当共同的正噪声半径变化时，含极小点一侧相对于另一侧的风险比下确界为 $R^{-2/3}$ 的量级，对全部正夹角一致。固定夹角时，含极小点一侧可以在彼此分离的噪声区间内依次呈现未饱和的立方根、线性、五次根规律。

沿用[具有双侧间距估计的单零点对](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-small-angle)。这组选点使用冻结的经典黎曼猜想识别完整零点谱，并将其用于[有限频带成对计数估计](appendix-a-native-observer-prime-residues.md)。记 $A=(x_1+x_2)/2$、$\Lambda_Y=\log Y-2\log(2\pi)$，沿用[端点重合的调谐方法](appendix-g-native-width-band-endpoint.md#ou-native-two-width-endpoint-all-noise)，令 $X$ 在 $[A/(1+8/\Lambda_A),A]$ 内变化。下列估计在该区间上一致成立。
$$
g\asymp X^{-1/2}(\log X)^{-1},\qquad B/g\sim4d/(X\Lambda_X),\qquad \rho_g=g^3/B\asymp\Lambda_A^{-1}.
$$
由 $1$ 附近的一致曲率收敛 $G_X''\to G''$ 与 $G''(1)=1/2$，可将区间两端异号的导数换算为位移，依次为 $+(4+o(1))/\Lambda_A$ 和 $-(4+o(1))/\Lambda_A$。预解式积分的控制收敛给出宽度一阶导数关于 $X$ 的连续性。当 $X_n\to X$ 时，极小点的任一子列极限都是共同邻域内方程 $G_X'(r)=0$ 的根。该根唯一，故 $r_*(X)$ 连续。

对固定的 $0<\beta<1/3$，取 $R=\Lambda_A^\beta$。由于 $(R-1)g(X)=o(\Lambda_A^{-1})$ 在区间上一致，两个连续函数 $r_*(X)-1\mp(R-1)g(X)$ 都在区间端点变号。在相应的尺度处，位移精确达到指定值，并落在指定的宽度带内。两侧的 $B$、$D$、目标权重和物理误差 $\xi=sE$ 相同，由同一目标对、尺度、位移大小和夹角确定。下列关系保证两侧均满足带符号端点定理。
$$
\rho_D=D^3/B=R^3\rho_g\to0,\qquad
\frac{B/D}{\rho_D^2}=R^{-7}\frac{B/g}{\rho_g^2}\to0,\qquad
\frac{B/g}{\rho_g^2}\to0.
$$

对含极小点的一侧，交叉半径为 $E_{CL}=\sqrt B\,gD^{3/2}$ 和 $E_{L5}=\sqrt{Bs}\,D^{5/2}$。记 $E_5=B^{4/3}s^{-1/3}$、$E_{c,\mathrm{in}}=B^2/g^2$。对固定的 $s>0$ 有
$$
\frac{gB^2}{E_{CL}}=(B/D)^{3/2}\to0,\qquad
\frac{E_{CL}}{E_{L5}}=\frac1{R\sqrt s}\to0,\qquad
\frac{E_{L5}}{E_5}=(s\rho_D)^{5/6}\to0,\qquad
\frac{E_5}{E_{c,\mathrm{in}}}=(\rho_g^2/s)^{1/3}\to0.
$$
还有 $BD/E_5=(s\rho_D)^{1/3}\to0$。三个未饱和区间依次从 $gB^2$ 到 $E_{CL}$、从 $E_{CL}$ 到 $E_{L5}$、从 $E_{L5}$ 到 $E_5$。另一侧满足 $D=w$，包络由立方根项与五次根项决定。

比较风险时，约去共同因子 $d/B$，记共同的角度项为 $J(E)=\min(E/D,(BsE^3)^{1/5})$。当 $0<E\le gB^2$ 时，两个量级表达式之比为 $R^{-1/2}$。当 $gB^2\le E\le DB^2$ 时，$J(E)\le B^2=o(Bg)$，且立方根项低于 $B$，所以含极小点的一侧取 $(Bg^2E)^{1/3}$，另一侧取 $\sqrt{DE}$。两者之比按 $E^{-1/6}$ 下降，在 $DB^2$ 处达到 $R^{-2/3}$。当 $E\ge DB^2$ 时，两立方根项之比恒为 $R^{-2/3}$。两侧分别与同一个 $J(E)$ 取最大值，再按同一个 $B$ 截断，保留该比值下界。由定理的一致比较常数可得
$$
\inf_{E>0}
\frac{\mathfrak R_{\mathrm{in}}^{\mathrm{ad},2}(E)}
     {\mathfrak R_{\mathrm{out}}^{\mathrm{ad},2}(E)}
\asymp R^{-2/3}.
$$
在 $E=DB^2$ 已达到这个量级。这里 $\mathrm{in}$ 表示含极小点的一侧，位移变号时两侧互换。

对这族固定 $d$ 的目标对，共同的带符号扇区由 $\rho_D=R^3\rho_g\le\rho_0$ 强制给出 $R\lesssim\Lambda_A^{1/3}$。取足够小的固定 $c>0$，同一调谐可实现 $R=c\Lambda_A^{1/3}$，使该不等式一致成立，其余扇区比值仍趋于零。因此在上述调谐区间及共同扇区条件下，风险比的最小量级为 $\Lambda_A^{-2/9}$。当 $R$ 取这一最大量级时取 $s=\Lambda_A^{-\alpha}$，其中 $0<\alpha<2/3$，上面的交叉比值仍趋于零。这使同一组调谐后的实际零点同时实现三个渐近分离的噪声区间和最小阶的风险比。
