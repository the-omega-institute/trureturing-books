# CM 素数误差、显式公式与 Weil 正性

[Hecke 边界](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke)把 $K=\mathbb Q(\sqrt{-23})$ 的非平凡三阶类角色诱导为 $S_3$ 的二维标准表示 $\rho$。本节沿用其惯性不变空间上的幂迹 $b_\rho(p,m)$，并把同一零点障碍写成素数误差、平滑显式公式与 Weil 二次型。它接续[紧凑证明的算术接口](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)，所有新增分析均为手工推导（`ARGUED`），不把 Dirichlet GRH 的已知范围扩大到这些不可约 CM 因子。

置 $\mathcal X_5=\{1,\nu,\chi_5,\bar\nu\}$，其中 $\nu(2)=i$；扭曲一律使用原始角色，特别是 $1$ 的导子为 $1$。辅助参数集为 $\mathcal R_X=\{X<r\le2X:r\text{ 为素数},\ r\equiv7\pmod{40}\}$。令 $\eta_r=\chi_{-r}$、$\rho_r=\rho\otimes\eta_r$，并记 $\Delta_r(x)=\sum_{p^m\le x,\ p^m\equiv1\ (\mathrm{mod}\ 5)}(b_\rho(p,m)-b_{\rho_r}(p,m))\log p$。前节的有限高度零点选择并未控制同一参数在所有尺度的 $\Delta_r$。

## 二次平均留下固定算术项 {#sec-ou-appb-cm-quadratic-averages}

以下为手工推导（`ARGUED`）。对 $x,X\ge2$、$r\in\mathcal R_X$，把全部未分歧奇次幂按底素数合并，置

$$
\begin{aligned}
c_p(x)&=(\log p)\sum_{\substack{m\ge1\text{ odd}\\p^m\le x}}b_\rho(p,m)
                    \qquad(p\equiv1\pmod5),\\
U(x)&=\sum_{\substack{p\le x\\p\equiv1\ (\mathrm{mod}\ 5)}}c_p(x),\\
T_r(x)&=\sum_{\substack{p\le x\\p\equiv1\ (\mathrm{mod}\ 5)}}c_p(x)\eta_r(p),\\
C_r(x)&=(\log r)\sum_{\substack{j\ge1\\r^{4j}\le x}}b_\rho(r,4j),\\
\Delta_r(x)&=U(x)-T_r(x)+C_r(x).
\end{aligned}
$$

最后一行是精确恒等式。对 $p\nmid5\cdot23r$，偶次幂的二次掩码为零；奇数 $m$ 在模 $5$ 的单位群上可逆，故 $p^m\equiv1$ 恰要求 $p\equiv1$，且 $\eta_r(p)^m=\eta_r(p)$。$5$ 的幂全部被排除。在 $23$ 处被选中的指数是 $4j$，未分歧二次扭曲在这些幂上为 $1$，两组惯性不变线的贡献相消。在 $r$ 处扭曲表示没有惯性不变向量，而 $r\equiv2\pmod5$，故原表示恰留下 $C_r$，不能套用未分歧处的偶次幂消失。由 $|b_\rho|\le2$，

$$
|C_r(x)|\le\tfrac12\log x,\qquad
C_r(x)=0\quad\text{if }x<X^4.
$$

其余素数取 $c_p(x)=0$。系数不依赖 $r$，且其支撑是奇素数。用 $|c_p(x)|\le2\log x$ 与 Chebyshev 界 $\pi(x)\ll x/\log x$、$\sum_{p^m\le x}\log p\ll x$，得到

$$
\sum_p|c_p(x)|^2\ll x\log x,\qquad
\sum_p|c_p(x)|\ll x.
$$

因此 Heath–Brown 的[实角色大筛，定理 1，第 237 页](https://doi.org/10.4064/aa-72-3-235-275)直接给出，对每个固定 $\varepsilon>0$，

$$
\begin{aligned}
\sum_{r\in\mathcal R_X}|\Delta_r(x)-U(x)-C_r(x)|^2
 &=\sum_{r\in\mathcal R_X}|T_r(x)|^2\\
 &\ll_\varepsilon(X+x)(Xx)^\varepsilon x\log x.
\end{aligned}
$$

这里没有 $x<X^2$ 的限制：被筛的下标本来就是平方自由素数，无须从一般整数的平方部分抽出角色值。外层仍可扩大到 $2X$ 以下的奇平方自由整数；上式控制围绕 $U+C_r$ 的二阶矩，而非围绕零的二阶矩。

均值也明确保留 $U$。只在下一步使用[第三章引述的外部 Dirichlet GRH](ch03-riemann-zeros-fejer-and-landau.md)。对支撑中的每个 $p$，二次互反律给出 $\eta_r(p)=(-1)^{(p-1)/2}(r/p)$。模 $40$ 的角色正交性把其素数和写成导子整除 $40p$ 的 Dirichlet 角色和；因为 $p\nmid40$，这些角色均非主角色。Dirichlet GRH 下的标准截断显式公式给出 $\sum_{n\le t}\Lambda(n)\chi(n)\ll\sqrt t\log^2(40pt)$；删去高次素数幂，再在 $X<r\le2X$ 上对 $1/\log r$ 分部求和，得到素数和 $\ll\sqrt X\log^2(40pX)/\log X$。除以 $\#\mathcal R_X\sim X/(16\log X)$ 并用上面的绝对系数和，便有对足够大的 $X$ 一致成立的

$$
\begin{aligned}
\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}\eta_r(p)
 &\ll X^{-1/2}\log^2(40pX),\\
\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}\Delta_r(x)
 &=U(x)+\frac1{\#\mathcal R_X}\sum_{r\in\mathcal R_X}C_r(x)
   +O\!\left(\frac{x}{\sqrt X}\log^2(40xX)\right).
\end{aligned}
$$

为检验与零点选择的交集，固定 $A\ge1$、$\nu>0$，令 $X=x^A$。此时 $C_r(x)=0$。二阶矩与 Markov 不等式给出

$$
\frac{\#\{r\in\mathcal R_X:|T_r(x)|>x^{1/2+\nu}\}}
     {\#\mathcal R_X}
\ll_{A,\varepsilon}
x^{(A+1)\varepsilon-2\nu}(\log x)^2=o(1)
\quad\left(0<\varepsilon<\frac{2\nu}{A+1}\right).
$$

固定 $\sigma>1/2,T$ 的零点坏参数比例也趋零，故每个足够大的尺度都有一枚同时无坏零点、且 $\Delta_r(x)=U(x)+O(x^{1/2+\nu})$ 的 $r$。这只在该尺度控制差值，所选 $r$ 可以随 $x$ 变化。大筛的任意小幂损失也不能直接换成固定次对数损失。

剩下的 $U$ 正是新零点问题的算术部分。把未扭曲的完整推进和写成

$$
\begin{aligned}
\Psi_{\rho,5}(x)&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                         b_\rho(p,m)\log p,\\
\Psi_{\rho,5}(x)-U(x)
 &=\sum_{\substack{p^m\le x,\ m\ge2\text{ even}\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                         b_\rho(p,m)\log p
 =O(\sqrt{x}\log x).
\end{aligned}
$$

末项的绝对界只需对 $p\le\sqrt x$ 逐个计数，亦保留 $23$ 的幂。若先证明对所有充分大的 $x$ 有 $U(x)=O(\sqrt{x}\log^2x)$，分部求和已使 $\mathcal P_{\rho,5}(s)$ 在 $\operatorname{Re}s>1/2$ 全纯。前述留数是 $-\frac14\sum_\lambda m_\lambda(s_0)$，各重数同号；所以这项输入本身已经排除了包括 $L(s,\rho)$ 在内的四个未扭曲因子的右半带零点。二次平均没有证明这项输入。要用差值的极点矛盾，还须为同一枚已选 $r$ 建立随 $x\to\infty$ 的误差界；逐尺度换选 $r$ 与外部 Dirichlet GRH 均不补上它。[@thm-ou-appb-twist-polar-bridge] 提供 Dirichlet 族的选择，而这里的二面体推广仍缺这项算术控制。平滑显式公式进一步把这项算术控制写成可检验的目标。

## 固定算术项的平滑显式公式 {#sec-ou-appb-cm-smoothed-formula}
上述障碍可以直接写成零点读数。以下仍为手工推导（`ARGUED`）。固定实值 $w\in C_c^\infty((1,2))$，令 $x\ge2$，定义

$$
\begin{aligned}
W(s)&=\int_0^\infty w(u)u^{s-1}\,du,\\
\Psi_w(x)&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 b_\rho(p,m)\log p\,w(p^m/x),\\
E_{5,w}(x)&=\frac{\log5}{2}\sum_{j\ge1}w(5^{2j}/x),\\
E_{23,w}(x)&=\log23\sum_{j\ge1}w(23^{4j}/x).
\end{aligned}
$$

$W$ 为整函数，在每条有界竖直带内随虚部任意幂衰减。$E_{5,w}$ 是 $C_5/4$ 对应的被删局部项：只有平凡 $\lambda$ 在 $5$ 处保留因子，且其偶次幂迹为 $2$。$E_{23,w}$ 则已包含在 $\Psi_w$ 中，不能再减去；四个原始因子在 $23$ 处的平均只留下 $4\mid m$。由于权的支集在 $(1,2)$，这两个局部和各至多一项，均为 $O_w(1)$。在 $U$ 中插入同一权 $w(p^m/x)$ 后，它与 $\Psi_w$ 的差仅为已估计的偶次幂项 $O_w(\sqrt{x}\log x)$。

使用[前节](appendix-b-hecke-frontier.md)的固定函数 $L_\lambda=L(s,\rho\otimes\lambda)$ 及其负对数导数 $D_\lambda$。其完备化保留整个 Gamma 因子：$\Lambda_\lambda(s)=Q_\lambda^{s/2}\Gamma_{\mathbb C}(s)L_\lambda(s)$，其中 $Q_\lambda=23\cdot5^{2\mathbf1_{\lambda\ne1}}$。对这些非平凡原始有限阶 Hecke 函数，经典延拓、函数方程与 $\operatorname{Re}s=1$ 上的非消失说明，$\Lambda_\lambda$ 为整函数且在 $0$ 非零。因此每个 $L_\lambda$ 在 $0$ 恰有一个简单零点；$\Gamma_{\mathbb C}$ 的下一个极点在 $-1$。Mellin 反演及绝对收敛给出

$$
\Psi_w(x)+E_{5,w}(x)
 =\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
   \int_{(2)}D_\lambda(s)W(s)x^s\,ds.
$$

此处 $\int_{(a)}$ 沿 $a-i\infty$ 向上积分。令 $\mathcal Z_\lambda$ 为 $L_\lambda$ 在开临界带内的不同零点集合，重数仍记为 $m_\lambda(\varrho)$。仅对四个 $D_\lambda$ 移动积分线，保留显式的 $E_{5,w}$，得到

$$
\begin{aligned}
\Psi_w(x)&=-\frac14\sum_{\lambda\in\mathcal X_5}
 \sum_{\varrho\in\mathcal Z_\lambda}
 m_\lambda(\varrho)W(\varrho)x^\varrho
 -W(0)-E_{5,w}(x)+R_w(x),\\
R_w(x)&=\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
 \int_{(-1/2)}D_\lambda(s)W(s)x^s\,ds
 =O_w(x^{-1/2}).
\end{aligned}
$$

每个零点的留数为 $-m_\lambda$，四个 $0$ 处简单零点合计给出 $-W(0)$，没有来自 $s=1$ 的极点主项。在左侧积分线上，函数方程、Stirling 估计及 $\operatorname{Re}(1-s)=3/2$ 上绝对收敛的对数导数给出 $D_\lambda(-1/2+it)\ll\log(2+|t|)$，从而得到余项界。经典零点计数 $O(H\log(H+2))$ 与 $W$ 的衰减使零点和绝对收敛；单位高度窗内的 $O(\log(H+2))$ 零点界允许选取与四个零点集相距 $\gg1/\log(H+2)$ 的截断高度，其上对数导数至多为对数的固定幂，故水平边的积分趋于零。这也说明为何先删去局部项再直接移动 $\mathcal P_{\rho,5}$ 的轮廓需要额外记账：$C_5$ 在虚轴上有极点。

由此可把缺失的算术输入压缩为一个明确目标：**对每个固定的** $w\in C_c^\infty((1,2))$，独立证明

$$
|\Psi_w(x)|\ll_w\sqrt{x}\log^2(2x)\qquad(x\ge2).
$$

若有此界，尺度变量的 Mellin 变换给出

$$
\int_0^\infty\Psi_w(x)x^{-s-1}\,dx
 =W(s)\mathcal P_{\rho,5}(s)\qquad(\operatorname{Re}s>1),
$$

且左侧在 $\operatorname{Re}s>1/2$ 全纯；小尺度处的和为零。对任一假想的右半临界带零点 $s_0$，可在 $(1,2)$ 内取足够窄的非负光滑凸起，使 $W(s_0)\ne0$。于是前述同号重数留数不会被该权抵消，便与全纯性矛盾。只控制一个可能满足 $W(s_0)=0$ 的权，或只在选定尺度控制一个随 $x$ 改变的权，均不足以完成这一步。二次平均与外部 Dirichlet GRH 尚未提供所需的固定权、全尺度算术界；这正是四个不可约 CM 因子仍待攻克的零点控制。把测试权改成卷积平方，可将同一障碍写成下面的二次正性目标。

## 四个固定扭曲的 Weil 二次测试 {#sec-ou-appb-cm-weil-tests}

Weil 测试把“所有零点在直线上”转为“所有测试函数给出非负值”，但显式公式本身不证明这个非负性。以下为针对本例的手工推导（`ARGUED`）；一般谱配对的背景见 Lagarias，[*Li coefficients for automorphic L-functions*，§3](https://arxiv.org/abs/math/0404394)。取任意复值 $f\in C_c^\infty(\mathbb R)$，不要求偶性，置

$$
\begin{aligned}
\widetilde f(u)&=\overline{f(-u)},\qquad C=f*\widetilde f,\\
F(s)&=\int_{\mathbb R}f(u)e^{(s-1/2)u}\,du,\\
H(s)&=\int_{\mathbb R}C(u)e^{(s-1/2)u}\,du
     =F(s)\overline{F(1-\bar s)},\\
C(0)&=\|f\|_2^2,\qquad C(-u)=\overline{C(u)},\\
\widehat f(t)&=F(1/2+it),\qquad H(1/2+it)=|\widehat f(t)|^2.
\end{aligned}
$$

这里的卷积相对于 $du$；傅里叶变换采用正指数，所以 Plancherel 的因子为 $1/(2\pi)$。保留原始完成函数 $\Lambda_\lambda(s)=Q_\lambda^{s/2}\Gamma_{\mathbb C}(s)L_\lambda(s)$，并记 $\psi_\Gamma=\Gamma'/\Gamma$，避免与类角色 $\psi$ 混淆。四个扭曲在无穷处仍各有一个偶分量与一个奇分量，故 Gamma 因子相同。定义

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\frac14\sum_{\lambda\in\mathcal X_5}
 \sum_{\varrho\in\mathcal Z_\lambda}
 m_\lambda(\varrho)F(\varrho)\overline{F(1-\bar\varrho)},\\
\mathcal A(f)&=\left(\log23+\frac32\log5-2\log(2\pi)\right)\|f\|_2^2
 +\frac1\pi\int_{\mathbb R}|\widehat f(t)|^2
             \operatorname{Re}\psi_\Gamma(1/2+it)\,dt,\\
\mathcal P_5(C)&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \frac{b_\rho(p,m)\log p}{p^{m/2}}
 \bigl(C(m\log p)+C(-m\log p)\bigr),\\
\mathcal E_5(C)&=\frac{\log5}{2}\sum_{j\ge1}5^{-j}
 \bigl(C(2j\log5)+C(-2j\log5)\bigr).
\end{aligned}
$$

零点和绝对收敛：$F$ 在闭临界带内沿竖直方向快速衰减，而零点计数为 $O(T\log(T+2))$。有限支撑使两个素数幂和实际为有限和。完整恒等式是

$$
\mathcal W_{\rho,5}(f)=\mathcal A(f)-\mathcal P_5(C)-\mathcal E_5(C).
$$

证明可直接核对归一化。完成函数满足 $\Lambda_\lambda(s)=\varepsilon_\lambda\Lambda_{\bar\lambda}(1-s)$，$|\varepsilon_\lambda|=1$。把 $\Lambda'_\lambda H/\Lambda_\lambda$ 从 $\operatorname{Re}s=c>1$ 移到 $1-c$，用函数方程把左线送回右线，得到

$$
\mathcal W_{\rho,5}(f)=\frac1{8\pi i}\sum_{\lambda\in\mathcal X_5}
 \int_{(c)}\left(
 \frac{\Lambda'_\lambda(s)}{\Lambda_\lambda(s)}H(s)
 +\frac{\Lambda'_{\bar\lambda}(s)}{\Lambda_{\bar\lambda}(s)}H(1-s)
 \right)\,ds.
$$

截断高度按前节避开全部零点，快速衰减消去横边。展开 $\Lambda'/\Lambda=\tfrac12\log Q_\lambda-\log(2\pi)+\psi_\Gamma+L'_\lambda/L_\lambda$，即可逐项积分。导子的平均为 $\frac14\sum_\lambda\log Q_\lambda=\log23+\frac32\log5$；Gamma 部分移至中线，再将第二项的 $t$ 换成 $-t$，给出 $\mathcal A$ 中的实部与 $1/\pi$。Euler 部分用双边拉普拉斯反演，分别读出 $p^{-m/2}C(\pm m\log p)$。对偶角色 $\bar\lambda$ 不可略去；对四角色求和后，两边才得到同一实值投影系数。

在 $p\ne5$ 处，角色正交性给出 $\mathbf1_{p^m\equiv1\ (\mathrm{mod}\ 5)}b_\rho(p,m)$。在 $5$ 处仅平凡原始扭曲有局部因子，且 $b_\rho(5,m)=1+(-1)^m$，因此平均系数在偶次幂处为 $\tfrac12$，正好产生单独的 $\mathcal E_5$。在 $23$ 处必须用一维惯性不变线，$b_\rho(23,m)=1$；其已包含在 $\mathcal P_5$ 内的贡献为

$$
\mathcal E_{23}(C)=\log23\sum_{j\ge1}23^{-2j}
 \bigl(C(4j\log23)+C(-4j\log23)\bigr).
$$

不能再减去 $\mathcal E_{23}$。完成函数是整函数，所以没有极点主项；$L_\lambda$ 在 $0,-1,\ldots$ 的平凡零点抵消 Gamma 的极点，亦不另加前节未完成函数公式中的 $-W(0)$。根数为常数，其对数导数为零。

### 短区间中的直接正性 {#sec-ou-appb-cm-short-support}

任意支撑的正性仍待证明，但在一个具体短区间内，可以直接控制完整二次型。以下为手工推导（`ARGUED`），不使用 RH、Dirichlet GRH 或所求的 CM 零点定位。若 $f\in C_c^\infty(\mathbb R)$ 的支撑包含在某个长度 $0<L\le4\log2$ 的区间中，则

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)
 \ge\delta_0\|f\|_2^2,\\
\delta_0&=\log\!\left(\frac{9\cdot23\cdot5^{3/2}}{64\pi^2}\right)-2\gamma
 >\frac18.
\end{aligned}
$$

这里 $\gamma$ 为 Euler 常数；$\delta_0$ 约为 $0.144101477$，严格界不依赖这个小数。

先检查算术项。自相关 $C=f*\widetilde f$ 在 $|u|\ge L$ 时为零，包括端点，因为相隔区间长度的两个支撑只可能在零测集上相交。因此 $\mathcal P_5$ 只可能保留 $p^m<16$ 且 $p^m\equiv1\pmod5$ 的项；其中唯一的素数幂是 $11$。但 $(-23/11)=(-1/11)=-1$，故 $11$ 在二次预解域中惰性，其 $S_3$ Frobenius 为换位，标准表示的迹 $b_\rho(11,1)=0$。边界 $2^4=16$ 亦因 $C(\pm L)=0$ 不贡献。$\mathcal E_5$ 从 $5^2=25$ 开始，已保留的分歧项 $\mathcal E_{23}$ 从 $23^4$ 开始，也均为零。这证明了完整恒等式在此支撑内确实化为 $\mathcal W_{\rho,5}=\mathcal A$，而非只截去了不利项。

Gamma 部分的下界来自区间外的能量。令

$$
\begin{aligned}
K(v)&=\frac{e^{-v/2}}{1-e^{-v}}
     =\frac1{2\sinh(v/2)}\qquad(v>0),\\
a_0&=\log23+\frac32\log5-2\log(2\pi)-2\gamma-4\log2.
\end{aligned}
$$

经典 digamma 积分给出

$$
\begin{aligned}
\operatorname{Re}\psi_\Gamma(1/2+it)
 &=-\gamma-2\log2+
   \int_0^\infty K(v)(1-\cos(tv))\,dv,\\
\mathcal A(f)
 &=a_0\|f\|_2^2+
   \frac12\int_{\mathbb R}\int_{\mathbb R}
   K(|u-v|)|f(u)-f(v)|^2\,du\,dv.
\end{aligned}
$$

第二行由 Plancherel 与 $\int|f(u+v)-f(u)|^2du=2(C(0)-\operatorname{Re}C(v))$ 得到。对角线处的核值不影响积分；光滑性使差平方在对角线附近抵消核的奇性，核在无穷处指数衰减，故能量有限。

平移支撑区间为 $I=(0,L)$ 不改变二次型。只保留能量中 $I$ 与其补集之间的两份交叉积分，得到

$$
\begin{aligned}
\mathcal A(f)&\ge a_0\|f\|_2^2+
 \int_0^L|f(u)|^2\bigl(h(u)+h(L-u)\bigr)\,du,\\
h(d)&=\int_d^\infty K(v)\,dv=\log\coth(d/4),\\
h''(d)&=\frac{\cosh(d/2)}{4\sinh^2(d/2)}>0.
\end{aligned}
$$

凸性使 $h(u)+h(L-u)\ge2h(L/2)=2\log\coth(L/8)$。当 $L\le4\log2$ 时，这至少为 $2\log3$，于是 $\mathcal A(f)\ge(a_0+2\log3)\|f\|_2^2=\delta_0\|f\|_2^2$。这里的因子 $2$ 来自支撑两侧的外部贡献；只用 $C(v)=0$ 在 $v\ge L$ 处的尾积分会丢掉所需的正余量。

最后可用有限有理运算核验余量的符号。写 $H_{16}=\sum_{k=1}^{16}1/k$。标准调和数界及正项对数级数给出

$$
\begin{aligned}
\gamma&<H_{16}-4\log2-\frac1{34}<\frac{29}{50},\\
\log(29/8)&>2\sum_{j=0}^3
 \frac{(21/37)^{2j+1}}{2j+1}>\frac{257}{200},\\
\frac{9\cdot23\cdot5^{3/2}}{64\pi^2}
 &>\frac{28175}{7744}>\frac{29}{8}.
\end{aligned}
$$

第一行可用 $\log2>6931/10000$，它由同一四项级数取参数 $1/3$ 得到；最后一行只用 $\sqrt5>20/9$ 与 $\pi<22/7$。因此 $\delta_0>257/200-2(29/50)=1/8$。这是一个覆盖整个短支撑测试类的严格下界，未假设零点实部，也未假设 $f$ 为实值或偶函数。

首个非零素数幂项出现后，同一外部能量仍能给出正性。具体地，上述手工推导可加强为：只要支撑区间长度 $0<L\le\log19$，就有

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&\ge\delta_{19}\|f\|_2^2,\\
\delta_{19}&=a_0+2\log\coth\!\left(\frac{\log19}{8}\right)
 >\frac1{100}.
\end{aligned}
$$

精确余量 $\delta_{19}$ 约为 $0.033482833$。关键是按素数幂位移定位自相关，而不假定它的符号。

令 $a=\log16$、$L_*=\log19$。$L\le a$ 已由上面的更强下界覆盖，故只需考虑 $a<L\le L_*$。模 $5$ 余 $1$ 且小于 $19$ 的素数幂只有 $11$ 与 $16$；$11$ 项仍为零。定义该 $S_3$ 扩张的三次式 $x^3-x-1$ 模 $2$ 无根，因而不可约，故 $\operatorname{Frob}_2$ 是三循环。其标准表示特征值为 $\zeta_3,\zeta_3^{-1}$，于是 $b_\rho(2,4)=\zeta_3^4+\zeta_3^{-4}=-1$。局部项仍从 $25$ 与 $23^4$ 开始，所以完整恒等式成为

$$
\mathcal W_{\rho,5}(f)
 =\mathcal A(f)+\frac{\log2}{2}\operatorname{Re}C(a).
$$

将支撑平移到 $(0,L)$，写 $d=L-a$。自相关只配对两端的窄条带：

$$
\begin{aligned}
E&=(0,d)\cup(a,L),\qquad c=\frac{\log2}{4},\\
C(a)&=\int_0^d f(u+a)\overline{f(u)}\,du,\\
|\operatorname{Re}C(a)|
 &\le\frac12\int_0^d\bigl(|f(u+a)|^2+|f(u)|^2\bigr)\,du
 =\frac12\int_E|f(u)|^2\,du.
\end{aligned}
$$

这里 $L_*<2a$，故两个条带不相交。令 $V_L(u)=h(u)+h(L-u)$。凸性在整个区间上给出 $V_L(u)\ge2h(L/2)$；而 $u\in E$ 时，至少一侧端点距离不超过 $d$。由于

$$
0<d\le\log(19/16)<\frac14,\qquad
h(d)=\log\coth(d/4)>\log(4/d)>\log16,
$$

且 $h$ 正且递减，条带上有

$$
V_L(u)-c>\frac{15}{4}\log2
 >2\log3\ge2h(L/2).
$$

中间的严格不等式等价于 $2^{15}>3^8$；最后一步使用 $L>a$。因此扣掉自相关的最坏损失后，外部势的中心下界保持不变：

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)
 &\ge a_0\|f\|_2^2+
   \int_0^L\bigl(V_L(u)-c\mathbf1_E(u)\bigr)|f(u)|^2\,du\\
 &\ge\bigl(a_0+2h(L/2)\bigr)\|f\|_2^2
 \ge\delta_{19}\|f\|_2^2.
\end{aligned}
$$

余量的符号也可完全由有理运算保证。由 $19\cdot11^4=278179<279841=23^4$，有 $19^{1/4}<23/11$，从而 $\coth((\log19)/8)>17/6$。结合已证的 $\delta_0>1/8$ 及 $\log(1+t)<t-t^2/2+t^3/3$（$t>0$），得到

$$
\begin{aligned}
\delta_{19}
 &=\delta_0+2\log\!\left(\frac{\coth((\log19)/8)}3\right)\\
 &>\frac18-2\log(18/17)\\
 &>\frac18-2\left(\frac1{17}-\frac1{2\cdot17^2}
                           +\frac1{3\cdot17^3}\right)
 =\frac{1259}{117912}>\frac1{100}.
\end{aligned}
$$

这一扩展控制了完整的首个算术平移项，仍只覆盖一个受限支撑类；它没有给出任意支撑的正性。

### 任意支撑仍需的算术输入

超出上述短区间，仍缺少独立的算术不等式

$$
\mathcal P_5(f*\widetilde f)+\mathcal E_5(f*\widetilde f)
 \le\mathcal A(f)\qquad\bigl(f\in C_c^\infty(\mathbb R)\bigr).
$$

若四个因子的零点都在中线上，则左侧谱配对为 $\tfrac14\sum m_\lambda(\varrho)|F(\varrho)|^2\ge0$。反向的经典 Weil 分离判据要求整个测试类；对四个完成函数的乘积应用它，零点重数为各因子重数之和，没有相互抵消。只验证有限几个测试、只控制上面的短支撑类，或把所求零点定位当作正性证明的前提，均未提供这项任意支撑输入。偏离临界线的反射对 $\varrho,1-\bar\varrho$ 的贡献是 $2m\operatorname{Re}(F(\varrho)\overline{F(1-\bar\varrho)})$，并非模平方。类角色的三阶算术信息仍保留在 $\mathcal P_5$ 中的 $S_3$ 幂迹内；外部 Dirichlet GRH 没有估计这整个二次型。[theta 提升的范数恒等式](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)也没有把它识别为一个非负范数。即使得到正性，重数仍只是正权重，零点单重性与独立的人类证明路线仍需各自的论证。
