# I.3 CM 素数误差、显式公式与 Weil 正性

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

均值也明确保留 $U$。只在下一步使用[第三章的狄利克雷 GRH 冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)。对支撑中的每个 $p$，二次互反律给出 $\eta_r(p)=(-1)^{(p-1)/2}(r/p)$。模 $40$ 的角色正交性把其素数和写成导子整除 $40p$ 的 Dirichlet 角色和；因为 $p\nmid40$，这些角色均非主角色。将临界线上的零点位置代入标准截断显式公式，得到 $\sum_{n\le t}\Lambda(n)\chi(n)\ll\sqrt t\log^2(40pt)$；删去高次素数幂，再在 $X<r\le2X$ 上对 $1/\log r$ 分部求和，得到素数和 $\ll\sqrt X\log^2(40pX)/\log X$。除以 $\#\mathcal R_X\sim X/(16\log X)$ 并用上面的绝对系数和，便有对足够大的 $X$ 一致成立的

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

末项的绝对界只需对 $p\le\sqrt x$ 逐个计数，亦保留 $23$ 的幂。若先证明对所有充分大的 $x$ 有 $U(x)=O(\sqrt{x}\log^2x)$，分部求和已使 $\mathcal P_{\rho,5}(s)$ 在 $\operatorname{Re}s>1/2$ 全纯。前述留数是 $-\frac14\sum_\lambda m_\lambda(s_0)$，各重数同号；所以这项输入本身已经排除了包括 $L(s,\rho)$ 在内的四个未扭曲因子的右半带零点。二次平均没有证明这项输入。要用差值的极点矛盾，还须为同一枚已选 $r$ 建立随 $x\to\infty$ 的误差界；逐尺度换选 $r$ 与狄利克雷 GRH 定理 均不补上它。[@thm-ou-appb-twist-polar-bridge] 提供 Dirichlet 族的选择，而这里的二面体推广仍缺这项算术控制。平滑显式公式进一步把这项算术控制写成可检验的目标。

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

$W$ 为整函数，在每条有界竖直带内随虚部任意幂衰减。$E_{5,w}$ 是 $C_5/4$ 对应的被删局部项：只有平凡 $\lambda$ 在 $5$ 处保留因子，且其偶次幂迹为 $2$。四个原始因子在 $23$ 处的平均只留下 $4\mid m$，对应的 $E_{23,w}$ 已包含在 $\Psi_w$ 中。权的支集在 $(1,2)$，两个局部和各至多一项，均为 $O_w(1)$。在 $U$ 中插入同一权 $w(p^m/x)$ 后，它与 $\Psi_w$ 的差仅为已估计的偶次幂项 $O_w(\sqrt{x}\log x)$。

这两个局部和在充分大的对数尺度上分别以 $P=2\log 5$ 和 $Q=4\log 23$ 为周期。对任一尺度读数 $A(x)$，取 $a=1/4$，对归一化读数 $(xe^d)^{-a}A(xe^d)$ 作有符号的延迟平均，再乘回 $x^a$。若延迟测度为 $\mu$，此操作把尺度 Mellin 读数乘以 $\Phi(s-a)$，其中 $\Phi(r)=\int e^{rd}\,d\mu(d)$。记 $\delta_y$ 为位置 $y$ 的点质量，构造（$\ast$ 为卷积）

$$
\begin{aligned}
C_L&=\cosh(aL),&
K_L&=\frac{\delta_{-L}+\delta_L-2C_L\delta_0}{2(1+C_L)},\\
h_P(d)&=\frac{\sinh(a(P-|d|))}{a}\mathbf1_{\{|d|\le P\}},&
\nu&=\frac{h_P(d)\,dd}{2(1+C_P)}\ast K_Q.
\end{aligned}
$$

$K_P\ast K_Q$ 用九个点读数，总变差为 $1$。由于 $Q>2P$，$\nu$ 的三段平移密度内部互不重叠，其总变差为 $\tau=(C_P-1)/(a^2(1+C_P))$。于是 $\mu=(K_P\ast K_Q+\delta\nu)/(1+\tau\delta)$ 的总变差也为 $1$（$\delta\ge0$）。点质量部分的乘子为 $B(r)=\prod_{L=P,Q}(\cosh(Lr)-C_L)/(1+C_L)$。由 $h_P$ 的导数跳跃可得密度部分的乘子 $B(r)/(r^2-a^2)$。在 $r=\pm a$ 处，$B$ 的双零点在除法后仍留下一个零点，所以两部分都消去两个周期的全部 Fourier 模式。

取 $b=\gamma/40$，以区间 $(14.1347251417346,14.1347251417348)$ 内的经典 $\zeta$ 零点纵坐标 $\gamma$ 为标定输入。在 $b\le\operatorname{Re}r\le 2b$、$|\operatorname{Im}r|\le85b$ 上，九点读数的最小乘子模落在 $(0.39367617,0.39367618)$。取 $\delta=0.00044824485$ 加入连续分量，最小乘子模提高到 $(0.39609105,0.39609107)$，所有延迟仍在 $[-(P+Q),P+Q]$ 内。总变差保持为 $1$，故归一化输入读数中的一致误差界仍适用于平均后的读数。[延迟滤波的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264702189)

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

且左侧在 $\operatorname{Re}s>1/2$ 全纯；小尺度处的和为零。对任一假想的右半临界带零点 $s_0$，可在 $(1,2)$ 内取足够窄的非负光滑凸起，使 $W(s_0)\ne0$。于是前述同号重数留数不会被该权抵消，便与全纯性矛盾。只控制一个可能满足 $W(s_0)=0$ 的权，或只在选定尺度控制一个随 $x$ 改变的权，均不足以完成这一步。二次平均与狄利克雷 GRH 定理 尚未提供所需的固定权、全尺度算术界；这正是四个不可约 CM 因子仍待攻克的零点控制。

**判别式 $-87$ 的素数和算例（手工推导）。** 平滑变换还可以从已知极点给出余项的振荡下界。对 $T^3-T^2+2T+1$ 的分裂域，令 $b(p)$ 为标准表示在未分歧素数 $p$ 的 Frobenius 迹，取一阶 Riesz 权并扣除平方与立方主项，得到

$$
E(X)=\sum_{p\nmid87} b(p)\log p\,(1-p/X)_+ + \frac23X^{1/2}+\frac34X^{1/3}.
$$

这个算例使用经典 RH [@thm-ou-ch03-imported-rh]、Artin–Hecke 分解以及首个所用极点的有限数值证书。取 $s_k=1/4+ik\gamma/2$、$d_k=s_k(s_k+1)$，其中 $\gamma\in(14.1347251417346,14.1347251417348)$ 是一枚单零点的纵坐标。平方项在 $s_1$ 给出素数 Dirichlet 级数的留数 $1/2$。在 $s_2$，Möbius 反演中只有尺度 $1,2,3$ 的项可能有极点，留数因而落在 $\frac16\mathbb Z$，允许其他 $L$ 函数的零点有任意重数。

扣除平方与立方项后，$E$ 的 Mellin 变换在实轴 $[1/4,\infty)$ 的各点都正则，包括端点。导子 $87$ 的符号表示与标准表示所对应的 Artin 因子在所需实区间均非零，可分别由特征标部分和与正的 theta 函数 Mellin 积分核验。若 $\epsilon E(X)\le AX^{1/4}$ 最终成立，$\epsilon=\pm1$，则非负差 $AX^{1/4}-\epsilon E(X)$ 的 Mellin 变换由兰道定理在 $\operatorname{Re}s>1/4$ 收敛。以 $hX^{-1/4-h-1}\,dX$ 加权并投到圆周 $\exp(-i\gamma\log X/2)$ 上，令 $h\downarrow0$，前三个矩趋于 $A$、$z_1=-\epsilon/(2d_1)$、$z_2=j/(6d_2)$，其中 $j$ 为整数。对次数至多为二的多项式取模平方并积分，所得矩阵必须半正定。消去中间的对角元 $A>0$ 后得到

$$
A^2\ge |z_1|^2,\qquad |A z_2-z_1^2|\le A^2-|z_1|^2.
$$

在 $A=0.01127580$ 时，$|z_2|\le A$ 只容许 $|j|\le13$，二十七个候选值均不满足圆盘不等式。因此，在任意大的尺度上都能分别找到 $E(X)/X^{1/4}>0.01127580$ 和 $E(X)/X^{1/4}<-0.01127580$ 的读数。这个界比只用 $s_1$ 的界 $1/(2|d_1|)$ 提高了 $14\%$ 以上。到 $A=0.01127582$ 时，只有 $j=-10$ 通过矩阵检验。[推导与区间核验](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263763672)

### 固定总弧长下的零点均方与素数二窗 {#sec-ou-appb-fixed-arc-prime-background}

若两种解释还共用同一无符号总弧长，谱读数能否把它们分开？这里取经典黎曼 $\zeta$ 函数。由 [@thm-ou-ch03-imported-rh]，每个非平凡零点都可写成 $\rho=1/2+i\gamma$。下文对 $\gamma>0$ 按零点重数求和。取[双侧高斯素数钟](ch03-s04-s04-prime-frequency-clock-filters.md)，在共同恒速单位下令总时长 $S=1/32$、带宽 $R=192$，两腿时长为 $(S-d)/2,(S+d)/2$，其中 $d=k/(2R)$。按无偏符号制备，直达减折路的余弦均值为 $-(1-c)\sin((S-d)\gamma/2)\sin((S+d)\gamma/2)$，$c$ 为首末符号的相关度。在第 $j$ 档，以 $e^{-\gamma^2/(2jR^2)}$ 加权各实际正纵标，记 $C_j(t)$ 为 $\cos(t\gamma)$ 的归一化均值。两路读数差的加权均方是 $(1-c)^2F_j$，其中

$$
8F_j=2+C_j(2d)+C_j(2S)-2C_j(S-d)-2C_j(S+d).
$$

从算术侧也可读这四个窗心：用显式公式从各处的高斯素数幂读数扣除极点项和伽马项，再用原点的同一读数归一化。

第一种制备取 $k=2,c=0$。对第二种制备，在每个候选 $k$ 上取满足 $(1-c)^2F_1(k)=F_1(2)$ 的 $c$，以配平第一档均方。第二档之差在 $k=0.50525$ 与 $0.50528$ 异号。两端之间遂有一组制备在前两档精确同读，第三档之差却超过 $0.01134$。换算回算术侧，所有窗心都在 $[0,1/16]$，距最近的素数幂地址至少 $m=\log2-1/16$。高斯方差 $v=1/(jR^2)$ 给出原始素数幂贡献上界 $8e^{-m^2/(2v)}/\sqrt{2\pi v}<10^{-3100}$。这个短弧算例中，解释零点侧可测的差别，需要计入显式公式的极点项与伽马项。[共同预算的区间证书、五个窗心与误差传递](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284336141)

把同一仪器的窗心移到 $\log2$，就能直接读到素数二。记直达、折路的增量律之差为 $\nu$，反射为 $\check\nu$。用独立样本作直直、直折、折直、折折四种配对，依次相加、减去、减去、相加它们的平滑读数，即得 $P_v*\nu*\check\nu$。以素数二的高斯峰高 $(\log2)/\sqrt{4\pi v}$ 归一，在第一档带宽下，刚才前两档零点均方同读的两组制备，现在相差超过 $0.0120$。最近的其余正地址是 $\log3$，在整段可能的移位上，其余全部素数幂和负镜像造成的归一误差小于 $10^{-930}$（除去共同的制备因子 $(1-c)^2$）。因此每种解释的最终读数各带 $0.006$ 的绝对误差时，这个素数窗仍可区分它们。 [定心窗的乘法平方复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7293657775)

#### 有限零点清单能分辨多小的短弧分割？ {#sec-ou-appb-parity-split-finite-ordinates}

要由有限个谱读数判断两条正交短腿如何分配同一段时长，可用奇偶两种制备检验仪器的分辨率。取 $0<L<S\le1/32$，两腿时长为 $(S+d)/2,(S-d)/2$。用同一原生右卦把 $i$ 输运到 $k$，先沿 $i$ 无偏首测，再沿 $j$ 复测。两次异号的概率为 $\beta=1/2$。同号时折路读出 $\pm S$，异号时读出 $\pm d$，两种符号等权。令 $h=L/m$。对 $k=0,\ldots,m$，第一种制备只在偶数 $k$ 处取 $d=kh$，第二种只取奇数 $k$，各自的权重为 $\binom mk/2^{m-1}$。

两种折路增量律的总变差距离为 $\beta$，一阶 Wasserstein 距离恰为 $\beta L/m$。后一距离是把一种概率律搬成另一种所需的最小平均位移。在第 $r$ 个网格间隔上，两种 $d$ 的累积概率之差为 $(-1)^r\binom{m-1}r/2^{m-1}$，其绝对值积分为 $h$。把正负两边的质量对称搬运，共有的外端点留在原位，即得到折路的距离。反过来，取绝对值也只能缩短搬运距离。在 $|\gamma|\le T$ 的每一枚真实纵标上，两个余弦期望之差的绝对值却至多为 $2\beta(TL/(2m))^m$。这是二项式 $(1-e^{i\gamma h})^m$ 在频带内的抵消。

保留素数二附近一整段平滑读数后，还能看见多少差别？取 $S=1/32,\ L=1/64,\ T=128,\ m=16$，用方差 $192^{-2}$ 的双侧素数幂热迹读折路。在 $[\log2-1/16,\log2+1/16]$ 上，热迹期望之差除以素数二峰高后小于 $2.54\cdot10^{-8}$；整个频带的余弦差小于 $5.43\cdot10^{-20}$，折路增量律的搬运距离仍为 $1/2048$。热迹的差是两个 $m$ 阶有限差分的平均。对高斯平滑素数幂测度作 Cauchy 导数估计，得到窗上误差至多为 $\exp[-m\log(m)/2+O(m)]$。因此任何固定的正幂次都不足以从这些读数误差一致地控制所有隐藏分割的搬运距离。[正时长制备、全素数幂估计与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7285283272)

仪器的调频方式还决定了误差能缩小到哪一步。如果可以在固定实频带上任意调频，记 $\epsilon$ 为两种制备在带内的最大余弦读数差，$A=\log(1/\epsilon)$。支撑和带宽固定时，与该精度相容的最大搬运距离与 $(\log A)/A$ 同阶。上界来自用一列带内频率逼近搬运距离的 Lipschitz 试验函数；若同时读取固定有界素数窗，令 $\epsilon$ 同时约束带内的余弦差与该窗内以素数二峰高归一的最大热迹差。上述奇偶制备仍达到同阶下界。若在素数窗的开区间上逐点精确同读，[全曲线识别](ch03-s04-s04-prime-frequency-clock-filters.md)则给出相同的增量律。

如果仪器只读取高度 128 以下的 42 枚正纵标，可以使这些读数逐枚精确相同。取 $h=1/2752$，对每个纵标 $\gamma$ 配一个独立的三值变量，以 $1:2\cos(h\gamma):1$ 的权重取 $0,1,2$。再加两枚公平的 $0,1$ 位，记总和为 $K$。两种制备分别以 $K$ 为偶数、奇数为条件，令 $d=h|K-43|$。其余变量取值相同时，用最后一位指定奇偶，内端点恰差一格。特征函数差在每枚指定纵标处都含消失的因子 $1-2\cos(h\gamma)e^{ih\gamma}+e^{2ih\gamma}$。同一原生门和同一总时长下，两种折路的搬运距离仍为 $1/5504$。这是指定读数下两种正交制备的精确等价。[连续调频的上下界与 42 枚零点的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7285408925)

同一制备类也有统一上界。记 $D$ 为在这 42 枚纵标上逐枚同读的两种折路律之间最大的搬运距离。余弦变换之差写成频率平方的整函数，在原点和 42 个节点消失。将这 43 个零点因子提出，便可用圆上的界控制内端点律的偶数阶矩差。再用余弦多项式逼近搬运距离的 Lipschitz 试验函数，得到 $D\le0.00036095779$。[42 枚实际纵标的输运上界](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7286529445) 下界可用非等距的 44 个内端点提高。在这些点上求一个总质量为零、全部 42 个余弦矩也为零的差测度。经区间算术验证，权重符号交替，正负两部归一后给出 $D>0.000255841182$。上下界之比小于 $1.411$。第 43 枚纵标确实分开这对制备，其余弦读数之差约为 $5.61\times10^{-145}$。[非等距节点与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7287415752) 若保留 $N$ 枚互异正纵标且 $LT\le N/4$，在同一 $\beta,L$ 下，最大可能的搬运歧义与 $\beta L/N$ 同阶。[有限清单的宽度界及区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7285609116)

回到四个固定扭曲，把测试权改成卷积平方，可将同一零点控制障碍写成下面的二次正性目标。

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

$\mathcal E_{23}$ 已计入 $\mathcal P_5$。$L_\lambda$ 在 $0,-1,\ldots$ 的平凡零点抵消 Gamma 的极点，完成函数是整函数。$-W(0)$ 属于前节的未完成函数公式。根数为常数，其对数导数为零。

**单个四阶扭曲的六波包算例（`ARGUED`）。** 取 $d=\log2$，将同一个实值光滑单位 $L^2$ 波包平移 $0,d,\ldots,5d$，波包的支撑区间长度小于 $\log(65/64)$。两组振幅分别为

$$
\frac{(4,i,-4,4i,-1,-4i)}{\sqrt{66}},\qquad
\frac{(2,-i,1,2i,1,i)}{\sqrt{12}}.
$$

合成探针的支撑可放入长度为 $\log33$ 的区间。波包足够窄，使得素数幂延迟中只有 $d,2d,\ldots,5d$ 可能出现重叠，因此 $C(\log27)=0$。在延迟 $kd$，自相关为 $C(kd)=\sum_{j=0}^{5-k}a_{j+k}\bar a_j$。两组振幅均给出 $C(d)=0$ 和 $C(3d)=i/2$，而 $C(5d)$ 依次为 $-8i/33$ 和 $i/6$。对这一支撑长度内的单位 $L^2$ 探针（即 $C(0)=1$），若保持立方读数并使所有素数延迟处的自相关为零，$C(5d)$ 的虚部至多为 $1/6$。因此第一组的五次幂读数反号后所得的 $+8i/33$ 无法实现。[锐界推导与波包复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266142665)

单个原始扭曲 $L_\nu$ 的零点和 $\mathcal W_\nu$ 保留了四角色平均消去的虚部系数。对这两个探针，只有 $8$ 和 $32$ 进入共轭差 $\mathcal W_\nu(f)-\mathcal W_\nu(\bar f)$，结果依次为 $-232/33$ 和 $-26/3$，单位为 $\log2/\sqrt{32}$。由临界线定理，$\zeta$ 的对应差值为零，因为临界线上的共轭零点以相同重数出现。[@thm-ou-ch03-imported-rh]

**素数平方的实部误差（`MODEL / ARGUED`）。** 在 $p=2$ 处，取两个模型酉局部因子，每个因子的三个特征值为 $-i$、$\pm\sqrt{1-u^2/4}+iu/2$，乘积为 $i$。令 $R_k,I_k$ 为 $(\log2)2^{-k/2}\Tr(U^k)$ 的实部和虚部，$D_k=|\Delta I_k|$，其中 $\Delta$ 表示两因子之差。取 $y=(\sqrt{13}-3)/2$、$T=3+y$、$0\le m\le1/10$，让两因子的 $u$ 依次为 $m+\sqrt{T-4m^2}$、$m-\sqrt{T-4m^2}$。仪器只读取 $2,4,8$ 三处的实部和 $8,32$ 两处的虚部，$D_1$ 用来标定误差尺度。两因子在 $2$ 和 $8$ 处的实部相同，只有 $4$ 处的实部有差值，$h=|\Delta R_2|/D_1=\sqrt2 m$。逐个取特征值的幂并相加，得到

$$
\begin{aligned}
\frac{D_3}{D_1}&=\frac{y-m^2}{2},\\
\frac{D_5}{D_1}&=\frac{y}{2}-\frac{(2T+5)m^2-19m^4}{4}.
\end{aligned}
$$

若 $2$ 处的虚部读数不可用，只比较 $8$ 和 $32$ 处的虚部，最大差值由立方读数给出，除以 $D_1$ 后恰为 $y/2-h^2/4$。从 $m=0$ 改为 $m=1/10$，这一比值从约 $0.151388$ 降至 $0.146388$。若每道虚部读数允许 $3D_1/40$ 的绝对误差，前一对仍可分辨。后一对只要 $4$ 处的实部误差预算至少为该处差值的一半，取这五个所测通道各自的中点便可同时匹配两个因子。 [二次损失的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271572674)

**平方子午读数与相位偏移（`ARGUED`）。** 取实值光滑单位 $L^2$ 波包 $g$，支撑区间长度小于 $1/100$。在 $0,3d,5d$ 放置三个平移波包，振幅为 $(1,a e^{3i\phi},b e^{5i\phi})/\sqrt2$，其中 $|a|^2+|b|^2=1$。对 $\nu(2)=i$，延迟 $\log4,\log8,\log32$ 处的扭曲迹依次为 $1,-2i,-i$。两个共轭扭曲的导子和 Gamma 因子相同，实迹项也相消，留下

$$
O_{a,b}(\phi)=\mathcal W_{\bar\nu}(f)-\mathcal W_\nu(f)=\frac{\log 2}{2\sqrt2}\operatorname{Im}\bigl(4a e^{3i\phi}+b e^{5i\phi}\bigr).
$$

在倾角固定的纬圈上，设子午读数只保留 $q=\cos^2\phi$。方位 $\pi/4$ 与 $3\pi/4$ 都给出 $q=1/2$，两点之间的弦长为 $\sqrt2\sin\theta$。即使依 $q$ 选择实值 $a,b$，两点的奇次正弦相同，因而 $O_{a,b}$ 也相同。若采用校准后的相位偏移 $a=4e^{-i\pi/8}/\sqrt{17}$、$b=-e^{i\pi/8}/\sqrt{17}$，同一个对比就能分开 $q=1/2$ 的四个方位。取 $\theta=\pi/3$，六对方位的读数差绝对值与弦长之比的最小值为 $0.446492283014$（四舍五入）。这里的 Weil 差使用两个扭曲的完整零点和。[局部迹、四点增益与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268026173)

### 正求积能否保留 Weil 矩？ {#sec-ou-appb-weil-model-nodes}

**ARGUED / MODEL**　先在黎曼 ζ 函数上看有限节点的限制。将临界线结论代入 Guinand–Weil 公式的测试函数 $e^{-\tau u^2}(a+bu^2)^2$（$\tau>0$）给出平方纵坐标 $x=\gamma^2$ 上的加权平方和，合并正负纵坐标后，节点权重是总解析重数乘 $e^{-\tau x}$。要复现所有平方读数，须匹配质量、一阶矩与二阶矩。取正整数为模型节点，赋概率 $(3/4)(1/4)^{x-1}$，三项矩为 $1,4/3,20/9$。多项式 $x-2$ 和 $(x-1)(x-3)$ 的期望分别为 $-2/3,-1/9$，且各自只在一个正整数处取负，故精确的正权规则须保留 $1,2$ 两点。$(x-1)(x-2)$ 的期望 $2/9$ 又迫使规则保留第三个节点。取 $1,2,3$，权重 $7/9,1/9,1/9$ 即可。若允许在非负实轴上选点，$1,8/3$ 以权重 $4/5,1/5$ 给出同一组矩，正方差排除单点。 [@thm-ou-ch03-imported-rh] · [算例复算与高斯加权论证](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262192608)快门算例改用 $x=\gamma^2/(1251.085994+\gamma^2)$，以正纵坐标的解析重数乘 $(1-x)^{19}$ 为权重，归一化后匹配前两阶矩。 [@thm-ou-ch03-imported-rh]

**MODEL / CERT**　在静态乘积时空的圆形全测地腰球面上，两条同端点、同总长的测地折线以相同的恒定亚光速行进。以总航时为单位，一转路线在 $1/2$ 转直角，二转路线在 $1/6,5/6$ 各转直角。将出发切向平行输运到曝光时刻，当前单位切向在其直线上的投影长度平方给出点击位，航时区间之外沿用相应端点的读数。两路在同一节点取样，共用独立于节点的均匀快门偏移，半宽为 $0.0005$。每路可用固定端点的严格递增连续时钟修正曝光中心，漂移量取修正前后时间差的最大绝对值。若 $113$ 以下的正纵坐标恰为证书所列的 $35$ 个单零点，且与所列纵坐标中心相差至多 $3\times10^{-9}$，则只保留各路点击率时，最小重合漂移约为 $0.094855678$，使用第 $1,2,14$ 个正纵坐标。二转路线在第 $2$ 个节点少一次点击的概率，恰好等于在第 $14$ 个节点多一次点击的概率，配对点击仍有约 $0.0870\%$ 不同。配对点击以概率一相同所需的最小漂移约为 $0.094862855$，使用第 $1,2,4$ 个正纵坐标。两种取法各可共用一只时钟。保留全谱权重时，在第一个阈值处任何允许的时钟仍使一转点击率高出 $0.00745466$ 以上。 [腰球面的平行输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [条件与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351844168) [腰面报告需要几枚零点？](appendix-g-waist-spin-calibration.md#ou-waist-discrete-report-supports)

**MODEL / CERT**　在等时腰面上比较转一次和转两次的路线，取单圈指针弦长平方为 $1764/48841$ 的镜像配置。给定所选纵坐标后，各次比较独立抽取圈数，同一次比较内两臂共用 $K=1+\operatorname{Binomial}(4,\gamma^2/(1024+\gamma^2))$，以参照臂的回返指针及其正交方向为读数轴，取两项平方投影的较小值判断是否点击，阈值恰好选出 $K\ge3$。参考制备按解析重数乘 $(1+\gamma^2/1024)^{-19}$ 的权重抽取正零点纵坐标。前六次比较共用一次抽样。后两次以概率 $q$ 复用该抽样，否则共用一次独立抽样。每次点击以概率 $1/5$ 独立翻转，每组再以概率 $1/2$ 独立翻转整组，只保留总点击数。设高度 $66$ 以下恰有前十五个正零点，均为单零点，纵坐标距所列中心至多 $3\cdot10^{-9}$。参考取 $q=1/2$ 时，第 $1,2,3,5$ 个纵坐标可在 $0.5000040<q<0.5000041$ 内重拟合，使总点击数的分布完全相同。任取至多三个实际纵坐标，即使自由拟合 $q$，总变差仍大于 $10^{-10}$。若选两个低节点，乘以在两点都为零的首一二次多项式后，剩余正测度至多有一个高节点，前三项矩必满足 $r_0r_2=r_1^2$。[等长腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [零点假设、矩推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7343147856)

**MODEL**　若还要保留一阶和三阶纵坐标矩，可在五个模型纵坐标 $y=1,\ldots,5$ 上计算五次矩的偏差。令 $q=e^{-t}$，参考测度 $\sigma$ 在 $y$ 处的权重为 $q^{y^2}$。当 $q>0$ 充分小时，有一条由三个可移动的正节点及正权重组成的求积规则 $\nu$，精确匹配 $0,1,2,3,4,6$ 阶矩。它保留所有关于 $y^2$ 的一次多项式的平方读数。

令 $R(y)=(y-1)^2(y-2)^2(y-3)^2/12$。$R+y^5$ 的五次项抵消，只含已匹配的幂次，所以五次矩的超额为 $\sigma(R)-\nu(R)$。参考测度只有 $4$ 和 $5$ 两点对 $\sigma(R)$ 有贡献。对六条匹配方程作一阶展开，第三个求积节点比 $3$ 高 $(39/4)q^7+O(q^{14})$，其权重为 $q^9+O(q^{16})$。位移系数可用多项式 $D(y)=((y-3)(y-1)^2(y-2)^2+R(y))/4$ 读出。它只含已匹配的幂次，在前三点取零，导数在 $1,2$ 处为零，在 $3$ 处为 $1$。所以位移的首项系数是 $D(4)=39/4$。

$R$ 在 $3$ 附近的二次项为 $(y-3)^2/3$，其余两个求积节点对 $\nu(R)$ 的贡献为 $O(q^{28})$。把参考贡献和节点位移合在一起，得到 $\nu(y^5)-\sigma(y^5)=3q^{16}-\frac{507}{16}q^{23}+48q^{25}+O(q^{28})$。这里最先遗漏的纵坐标 $4$ 给出五次矩偏差的首项。第三个节点的移动产生负修正，其量级大于第二个遗漏纵坐标 $5$ 给出的正修正。上述矩只涉及一次抽样。[推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270085359) [两台探测器共享或重抽谱节点](appendix-g-waist-spin-calibration.md#ou-waist-two-node-coupling)

**MODEL / ARGUED.** 节点质量也能控制腰面路线的快门读数。在所给零点目录与曝光标定下，即使两条路线分别选取正求积规则、各前三阶矩的绝对误差至多 $10^{-6}$，每端口误差至多 $0.0055$ 时，单转弯超过阈值的概率仍至少比双转弯高 $0.00015576$。 [较暗端口的快门阈值与零点质量](appendix-g-waist-spin-calibration.md#ou-waist-dimmer-shutter-ordinate-mass)

**MODEL**　若只要求近似匹配，四阶矩上限也会改变该保留哪个节点。取非负整数 $y$ 为模型节点，拟合时删去 $1$，取非负权重 $w_y$，总质量满足 $\sum_y w_y=1$，并要求 $\sum_y w_y y^4\le B$。用 $C(y)=(8y(3-y),27y(y-2))$ 读取 $x=\sum_y w_y C(y)$。参考权重在 $0,1,2,3$ 处依次为 $13/36,1/8,1/4,19/72$，给出读数 $(6,18)$。平方误差取 $(x_1-6)^2+(x_2-18)^2/4$。

**ARGUED**　在 $3\le B\le5$ 时，至多用两个节点时，必须保留 $0$，且单用该节点的误差更大。取第二节点为 $2$ 或 $3$，最优读数分别为 $(B,0)$ 与 $(0,B)$，两者的平方误差之差为 $3B(B-4)/4$。若第二节点 $y\ge4$，则 $x_1\le0$、$x_2\le27B/32$，误差大于取节点 $3$ 时的误差。因此两节点规则在 $B=4$ 处从节点 $2$ 换到节点 $3$。

对所有允许的整数节点，$y^4-C_1(y)-C_2(y)=y(y-2)(y-3)(y+5)\ge0$，所以每个可行读数均满足 $x_1+x_2\le B$。在上述区间，从参考读数到这条边界的加权投影是 $((6+B)/5,(4B-6)/5)$。节点 $2,3$ 的权重分别取投影的第一坐标除以 $16$、第二坐标除以 $81$，余下的质量放在 $0$，三处权重均为正，可达到该投影。特别地，$B=4$ 时两组两节点拟合的平方误差均为 $85$，而三节点拟合取读数 $(2,2)$，平方误差为 $80$。 [换点推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268488147) 把节点换成实际零点，并同时要求保留沿途带符号信号，会得到另一条误差界。 [腰球快门的正求积](appendix-g-fixed-clock-shutters.md#ou-weil-signed-shutter-quadrature)

回到高斯权重，可以在多个尺度上读取三项矩，单独校准第一尺度的质量，再比较允许仿射背景的正权规则。取平移后的模型节点 $y_j=j$（$j\ge1$），令 $w_j=32^{-j}$，最低节点 $y_0=0$ 的质量固定。设 $u=s-t$、$d=\log2$，在 $u=0,d,2d$ 读取 $F_\lambda(u)=\sum_{j\ge1}(w_j+\lambda b_j)e^{-uy_j}$ 的函数值及前两阶导数，其中 $|\lambda|\le1$。九项读数按相差一个仿射函数来比较，第一尺度的质量则单独精确读取。

为得到质量守恒的带符号三次响应，令 $\sum_{j\ge1}b_j=0$，并对 $j\ge8$ 取 $b_j=-w_j$。令 $\sum_{j\ge1}b_j e^{-uy_j}$ 与 $-Au^3/6+\beta u$ 的九项读数相等，解得前七个 $b_j$、振幅 $A$ 和斜率 $\beta$，且前七个 $|b_j|$ 均严格小于 $w_j$。仅用 $\lambda=0$ 的基准读数就能强制保留这七个节点。对其中每个节点，八项校准读数的一个线性组合在基准下取正，而在其余允许的激发节点上逐点非正。另一个组合在这七点上为零，在更高的节点上为正，因此至少还要保留一个节点。

尾部的权重都带有因子 $1-\lambda$。在 $\{1,\ldots,7,z\}$ 上拟合一次基准尾部的读数，允许相差一个线性项，再将拟合所得权重乘以 $1-\lambda$，加到前七个节点的原有权重上，并作为第八个节点的全部权重。取 $z=8$ 或 $z=64$，所得权重在整个 $[-1,1]$ 上均非负。当 $\lambda=-1$ 时，第八个节点的权重分别落在 $(2.1464\times10^{-12},2.1465\times10^{-12})$ 和 $(8.0096\times10^{-17},8.0097\times10^{-17})$ 内。当 $\lambda=1$ 时，该权重为零。拟合允许在原模型节点上重设权重，例如节点 $64$ 的带符号变动幅度约为原上限 $w_{64}$ 的 $8.55\times10^{79}$ 倍。 [支撑与权重复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265056701)

若连第一尺度的截距也未知，均值的交叉次序就会同时受截距和斜率影响。在均值比较中，将正整数模型谱平移为 $y=x-1$，取未归一化质量 $Z(s)=2/(1-e^{-s})$，令 $e^{-t}=1/32$、$e^{-d}=31/32$。在 $s=t,t+d,t+2d$ 三处拟合同一受扰函数 $Z(s)+\delta+\beta(s-t)$ 的函数值及前两阶导数，分别使用九节点集合 $\{0,\ldots,8\}$ 与 $\{0,\ldots,7,9\}$，记拟合质量为 $R_9,R_{10}$。

将各拟合均值 $-R_k'/R_k$ 与理想均值 $-Z'/Z$ 比较，记靠近 $(s-t)/d=1\pm1/\sqrt3$ 的两个交叉为 $c_{k,0},c_{k,1}$。在 $(\delta,\beta)$ 平面内，两条局部交叉重合边界均为直线，其交点满足

$$
5.6137\times10^{-27}<\delta_*<5.6138\times10^{-27},\qquad -1.7480\times10^{-28}<\beta_*<-1.7479\times10^{-28}.
$$

取 $(\delta,\beta)=\lambda(5.61375\times10^{-27},-1.74795\times10^{-28})$，当 $\lambda=1/2$ 时两处均保持 $c_{9,i}<c_{10,i}$，当 $\lambda=3/2$ 时两处次序均反转，且这两种情况下两组规则的权重均严格为正。令 $u=e^{-(s-t)}$，交叉化为多项式方程 $[(1-u/32)R_k(u)]'=0$，导数关于 $u$。有理区间计算将两个间隔内的根分别隔开。因此，即使求积权重均为正，交叉次序也取决于对校准背景的截距和斜率的联合控制。 [校准算例与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263478763)

平方读数的误差还取决于探针怎样组合。令 $y=\gamma^2-\min\gamma^2$，在高斯尺度 $t,t+d,t+2d,t+3d$（$t,d>0$）上读数，第四个尺度取平方因子 $1,(1+y)^2,(1-y)^2$，记第 $k$ 个尺度的质量及其一、二阶尺度导数为 $Z_k,Z_k^{\prime},Z_k^{\prime\prime}$，首个尺度编号为 $0$。另行标定首个尺度的质量，以二阶导数、斜率差与质量的二阶差分消去共享仿射背景。以下使用由这些读数获得的校正坐标。考虑一个理想标定算例（`MODEL`），假设校正后坐标的平方系数度量为 $K=\operatorname{diag}(1,1/2,1)$，且信号落在 $E=\operatorname{span}(e_1,e_2)$。减去参照并归一化后，三项读数的行向量组成矩阵

$$
A=\begin{pmatrix}
1&0&0\\
1/2&1/\sqrt{2}&1/2\\
1/2&-1/\sqrt{2}&1/2
\end{pmatrix}.
$$

设校正后的三维误差 $\xi$ 与另加的读数误差 $b$ 共享预算 $\|\xi\|^2+\|b\|^2\le\epsilon^2$，读数误差为 $A\xi+\lambda b$，这里 $\lambda>0$ 是另加误差的尺度。令 $W=AA^{\mathsf T}+\lambda^2 I$，用 $\|W^{-1/2}\cdot\|$ 量读数。两项倾斜读数之差单独测量 $e_2$ 方向，它给出 $E$ 上的最小增益平方 $1/(1+\lambda^2)$。当 $\lambda=10^{-6}$，这三项的增益平方亏损为 $1/1000000000001$，沿用同一标定和附加误差尺度，任取两个单位范数的平方探针所能达到的最小亏损在 $(3.96900\times10^{-9},3.96901\times10^{-9})$ 内。

在上述有限模型中，若制备把 $(v_1,v_2)$ 送到 $\sigma(v_1,v_2,0)$（$\sigma>0$），则镜像端点 $(3/5,\pm4/5,0)$ 的两项倾斜读数之和同为 $3\sigma/5$，以 $(1+y)^2$ 的读数减 $(1-y)^2$ 的读数则分别为 $\pm4\sqrt{2}\,\sigma/5$。两项测试关于 $\gamma$ 都是偶函数。 [平方探针的增益计算与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266807327) 若七对实际零点热迹共用未知尺度，还可精确求出一致放大要保留多少标定响应。 [七对热迹的标定阈值](appendix-f-finite-cap-heat-traces.md#ou-seven-heat-pair-calibration)

**手工推导／模型。** 用实际的黎曼 $\zeta$ 零点也能构造带符号的读数。取 $q_0=(4+3i)/5$，将同一个四元数门 $q\mapsto u q\bar u$（$u=(1+i+j+k)/2$）分别施加一次和两次。霍普夫读数 $qi\bar q$ 给出端点 $v_1=(7i-24k)/25$ 与 $v_2=(7i+24j)/25$。两者在记忆平面 $M=\operatorname{span}(i,j-k)$ 上的投影同为 $(7i+12j-12k)/25$，平方份额同为 $337/625$。沿 $j+k$ 的带符号系数 $b=\langle v,j+k\rangle/2$ 则依次为 $-12/25$ 和 $12/25$。

令 $d=\log4$、$w=\log(5/4)$，取 $p(x)=(1-4x^2/w^2)_+^5$ 和 $g=(p''-p/4)/\|p''-p/4\|_2$。把已标定的 $b$ 编入两个偶测试 $|\widehat g(t)|^2(1\pm\cos(dt))$ 的权重 $(1\pm b)/2$，其中 $\widehat g(t)=\int g(x)e^{itx}\,dx$。以解析重数计入正负纵坐标，将混合测试求和，记为 $F(b)$。 [@thm-ou-ch03-imported-rh]

设 $R(s)=\int g(x)g(x-s)\,dx$。显式公式的两个极点项因 $\int g(x)e^{\pm x/2}\,dx=0$ 而消失。中心相关瓣的支撑半径为 $w<\log 2$。右侧平移相关瓣只在 $16/5<n<5$ 内给出非零的 $R(\log n-d)$，所以算术斜率仅来自 $4=2^2$。素数 $5$ 位于边界，相关值为零。写成

$$
F(b)=F(0)-b\left(\frac{\log2}{2}+J\right),\qquad
J=\int_{d-w}^{d+w}\frac{e^{-s/2}R(s-d)}{1-e^{-2s}}\,ds.
$$

Gamma 修正满足 $0<J\le 25\sqrt5\,w/924<1/64$。用单位高度区间的计数界估计，$|\gamma|>10{,}000$ 对斜率的影响小于 $4\times10^{-8}$。因此完整读数和截断读数都给出 $(0.33247,0.34610)$ 内的端点读数差 $F(-12/25)-F(12/25)$。 [冻结的单位区间计数界](lean:D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit)

固定的读数测量的是实验室轴 $j+k$ 上的坐标。换用 $M'=\operatorname{span}(i,j+k)$，两个端点的平方份额仍为 $337/625$，但带符号投影已经不同。若装置只保留平方份额，同一轴上的补读无法决定哪个平面是记忆窗。 [显式公式、截断误差与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286062792)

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

内区间能量与区间均值估计可以把完整二次型控制到更长的支撑。以下仍为手工推导（`ARGUED`）：对任意复值 $f\in C_c^\infty(\mathbb R)$，若其支撑包含在长度为 $0<\ell\le\log251$ 的区间内，则

$$
\mathcal W_{\rho,5}(f)\ge
\begin{cases}
 \|f\|_2^2/100,&0<\ell\le\log25,\\
 \|f\|_2^2/1000,&\log25<\ell\le\log251.
\end{cases}
$$

先考察共用同一个均值估计的 $\log25$ 与 $\log31$；关键差别是后者已越过原始局部因子在 $25$ 处的首个平移，必须保留它的负贡献。分别取一个包含支撑的区间 $[0,L]$，其中 $L=\log25$ 或 $\log31$。在 $31$ 以下同余于 $1\pmod5$ 的素数幂只有 $11,16$，迹分别为 $0,-1$；边界 $31$ 的自相关为零。$\mathcal E_5$ 的首项在 $25$，下一项在 $625$；$\mathcal E_{23}$ 的首项在 $23^4>31$。因此完整恒等式为

$$
\mathcal W_{\rho,5}(f)=\mathcal A(f)
 +\frac{\log2}{2}\operatorname{Re}C(\log16)
 -\frac{\log5}{5}\operatorname{Re}C(\log25).
$$

当 $L=\log25$ 时，最后一项恰在端点，等于零。对 $s\in\{\log16,\log25\}$，记 $E_s=(0,L-s)\cup(s,L)$；若 $s\ge L$，则令 $E_s=\varnothing$。每对条带互不相交，因为 $L<2\log16$，但不同平移的条带彼此嵌套。分别对两个自相关使用前面的条带估计，不能把一个条带的损失代替两者之和。令

$$
\begin{aligned}
N&=\|f\|_2^2,\qquad m=L^{-1/2}\int_0^L f(u)\,du,\\
g(u)&=f(u)-m/\sqrt L\quad(u\in I=(0,L)),\\
\|g\|_{L^2(I)}^2&=N-|m|^2.
\end{aligned}
$$

由于 $K$ 递减，保留内区间能量得到

$$
\begin{aligned}
\frac12\int_I\int_I K(|u-v|)|f(u)-f(v)|^2\,du\,dv
 &\ge LK(L)(N-|m|^2),\\
\mathcal W_{\rho,5}(f)
 &\ge\int_0^L\left(a_0+V_L(u)
  -\frac{\log2}{4}\mathbf1_{E_{\log16}}(u)
  -\frac{\log5}{10}\mathbf1_{E_{\log25}}(u)\right)|f(u)|^2\,du\\
 &\quad+LK(L)(N-|m|^2).
\end{aligned}
$$

这里不要求 $g$ 在端点为零：内区间差分会消去其均值。取 $0<\beta\le LK(L)$，记 $t(u)=|2u/L-1|$。只要一个正函数 $D$ 满足

$$
\begin{aligned}
D(t(u))&\le\beta+a_0+V_L(u)-\varepsilon
 -\frac{\log2}{4}\mathbf1_{E_{\log16}}(u)
 -\frac{\log5}{10}\mathbf1_{E_{\log25}}(u),\\
J&=\int_0^L D(t(u))|f(u)|^2\,du,
\end{aligned}
$$

就有 $\mathcal W_{\rho,5}(f)-\varepsilon N\ge J-\beta|m|^2$。在归一化区间测度下，$t(u)$ 在 $[0,1]$ 上均匀分布；加权 Cauchy–Schwarz 给出统一的充分证书

$$
\beta|m|^2\le qJ,\qquad
q=\beta\int_0^1\frac{dt}{D(t)}<1.
$$

**长度 $\log25$ 的二次势能证书。** 取 $L=\log25$。展开式
$h(x)=2\sum_{j\ge0}e^{-(2j+1)x/2}/(2j+1)$ 表明 $h''$ 凸，故 $V_L''(u)\ge2h''(L/2)$。从中心积分两次得到

$$
\begin{aligned}
V_L(u)&\ge2h(L/2)+h''(L/2)(u-L/2)^2\\
 &\ge2h(L/2)+t(u)^2,\\
h''(L/2)&=\frac{3\sqrt5}{16},\qquad
 \frac{3\sqrt5 L^2}{64}>\frac{16}{15}>1,\\
LK(L)&=\frac{5L}{24}>\frac23,\qquad
 a_0+2h(L/2)>-\frac3{20},\\
\frac{\log2}{4}&<\frac7{40},\qquad
 E_{\log16}\subset\{u:t(u)>5/7\}.
\end{aligned}
$$

这些粗界均可由有限有理运算证明。正项对数级数给出
$\log5>2\sum_{j=0}^3(2/3)^{2j+1}/(2j+1)=122492/76545>8/5$，故 $L>16/5$；结合 $\sqrt5>20/9$ 即得曲率界。由 $\sqrt5<47/21$ 有 $\coth(L/8)>34/13$，所以

$$
\begin{aligned}
a_0+2h(L/2)
 &>\frac18-2\log(39/34)\\
 &>\frac18-2\left(\frac5{34}-\frac{25}{2\cdot34^2}
                          +\frac{125}{3\cdot34^3}\right)
 =-\frac{17641}{117912}>-\frac3{20}.
\end{aligned}
$$

此外，$e^{7/10}>\sum_{j=0}^4(7/10)^j/j!>2$ 证明对数上界；$25^6<16^7$ 证明条带包含关系。取 $\beta=2/3$、$\varepsilon=1/100$，定义

$$
\begin{aligned}
D(t)&=\frac{38}{75}+t^2-\frac7{40}\mathbf1_{\{t>5/7\}},\\
D_i&=\frac{38}{75}+\left(\frac i7\right)^2
       -\frac7{40}\mathbf1_{\{i\ge5\}}\quad(0\le i\le6),\\
q&\le\sum_{i=0}^6\frac{2}{21D_i}<\frac{247}{250}<1.
\end{aligned}
$$

这里 $38/75=2/3-3/20-1/100$，且 $D>0$。每个区间 $[i/7,(i+1)/7]$ 上几乎处处有 $D(t)\ge D_i$；分割包含势能唯一的跳点。最后的有理界可逐项核对：

| $i$ | $2/(21D_i)$ 的严格上界 |
| --- | --- |
| $0$ | $188/1000$ |
| $1$ | $181/1000$ |
| $2$ | $162/1000$ |
| $3$ | $138/1000$ |
| $4$ | $115/1000$ |
| $5$ | $114/1000$ |
| $6$ | $90/1000$ |

七项上界之和为 $247/250$，故统一证书证明了长度至多 $\log25$ 时的 $1/100$ 下界。

**长度 $\log31$ 的对数势能证书。** 二次势能下界在这里不够；保留外部势能更完整的位置依赖。先证明

$$
h''(x)\ge\frac1{x^2}\qquad(0<x\le4).
$$

令 $y=x/2\le2$。展开 $y^2\cosh y-\sinh^2y$，四次项为 $y^4/6$，六次项为 $-y^6/360$。对八次及以上项，丢掉来自 $y^2\cosh y$ 的正贡献；除以 $y^4$ 后，余下负项在 $y=2$ 的首项是 $16/315$，相邻项比至多为 $8/45$。于是

$$
y^2\cosh y-\sinh^2y
 \ge y^4\left(\frac16-\frac1{90}-\frac{16}{259}\right)>0,
$$

这正给出所需的二阶导数界。取 $L=\log31<4$，从中心积分
$V_L''(u)\ge u^{-2}+(L-u)^{-2}$ 两次，得到

$$
V_L(u)\ge2h(L/2)-\log(1-t(u)^2).
$$

以下常数全部有严格有理证书：

$$
\begin{aligned}
LK(L)&=\frac{L\sqrt{31}}{30}>\frac{19}{30},\\
a_0+2h(L/2)&>-\frac{123}{500},\\
\frac{\log2}{4}&<\frac7{40},\qquad
\frac{\log5}{10}<\frac{81}{500},\\
E_{\log16}&\subset\{t>3/5\},\qquad
E_{\log25}\subset\{t>6/7\}.
\end{aligned}
$$

具体地，$L=5\log2-\log(32/31)>5(6931/10000)-1/31>171/50$，结合 $\sqrt{31}>50/9$ 给出第一界。整数比较 $16^5>31^4$ 与 $25^{14}>31^{13}$ 给出两个条带界；$e^{81/50}>\sum_{j=0}^5(81/50)^j/j!>5$ 给出新的局部损失界。

中心势能的界也不依赖小数。记 $H_{128}=\sum_{k=1}^{128}1/k$，由调和数界和正项对数级数，

$$
\begin{aligned}
\gamma&<H_{128}-7\log2-\frac1{258}<\frac{5773}{10000},\\
\log2&>2\sum_{j=0}^7\frac{(1/3)^{2j+1}}{2j+1},\\
\log(2481/1000)&>2\sum_{j=0}^4
 \frac{(1481/3481)^{2j+1}}{2j+1}>\frac{4543}{5000}.
\end{aligned}
$$

又有 $\sqrt5>559/250$、$\pi<22/7$，以及 $31\cdot25^4<59^4$，所以 $\coth(L/8)>42/17$。因此

$$
\begin{aligned}
\frac{115\sqrt5}{64\pi^2}\coth^2(L/8)
 &>\frac{115(559/250)}{64(22/7)^2}\left(\frac{42}{17}\right)^2
 >\frac{2481}{1000},\\
a_0+2h(L/2)&>\frac{4543}{5000}-2\frac{5773}{10000}
 =-\frac{123}{500}.
\end{aligned}
$$

取 $\beta=19/30$、$\varepsilon=1/1000$。正项展开式
$-\log(1-t^2)=\sum_{j\ge1}t^{2j}/j$ 给出一个全有理的充分下界

$$
\begin{aligned}
D(t)&=\frac{1159}{3000}+\sum_{j=1}^{10}\frac{t^{2j}}j
 -\frac7{40}\mathbf1_{\{t>3/5\}}
 -\frac{81}{500}\mathbf1_{\{t>6/7\}},\\
D_i&=\frac{1159}{3000}+\sum_{j=1}^{10}\frac{(i/70)^{2j}}j
 -\frac7{40}\mathbf1_{\{i\ge42\}}
 -\frac{81}{500}\mathbf1_{\{i\ge60\}},\\
q&\le\sum_{i=0}^{69}\frac{19}{2100D_i}<\frac{998567}{10^6}
 <\frac{999}{1000}<1.
\end{aligned}
$$

常数满足 $1159/3000=19/30-123/500-1/1000$。$D$ 为正：首个条带之前的常数已为正；在 $t\ge3/5$ 处保留 $t^2$ 并扣除两个最大损失仍为正。每个区间 $[i/70,(i+1)/70]$ 上几乎处处有 $D(t)\ge D_i$，且分割包含 $3/5$ 与 $6/7$ 两个跳点。可逐项向上取到百万分之一，再按十项合组核对上述有限和：

| $i$ 的范围 | $10^6\sum 19/(2100D_i)$ 的严格上界 |
| --- | --- |
| $0$–$9$ | $230750$ |
| $10$–$19$ | $209745$ |
| $20$–$29$ | $174871$ |
| $30$–$39$ | $136269$ |
| $40$–$49$ | $118314$ |
| $50$–$59$ | $79624$ |
| $60$–$69$ | $48994$ |

这些整数之和为 $998567$。于是 $J-\beta|m|^2\ge(1-q)J\ge0$，证明了整个 $\log31$ 支撑类的下界。内区间能量控制涨落，对数势能与加权均值估计吸收两种算术平移的损失，未假设任一自相关的符号或零点实部。较短区间的 $\delta_0$、$\delta_{19}$ 与 $1/100$ 下界继续成立；任意支撑的正性仍需下面的算术输入。

**长度 $\log331$：双侧 Schur 损失与反射分块。** 当区间长度越过 $\log256$，位移 $\log16$ 小于区间长度的一半，中央窄带内会同时受到两个方向的平移。保留两侧损失，把各格剩余的 Gamma 能量分别用于补平方。下面的手工推导（`ARGUED`）证明：对支撑包含在任一长度 $0<\ell\le\log331$ 的区间内的复值 $f\in C_c^\infty(\mathbb R)$，有

$$
\mathcal W_{\rho,5}(f)\ge\frac1{1000}\|f\|_2^2.
$$

取包含支撑的区间 $[0,L]$，其中 $L=\log331$。小于 $331$ 且模 $5$ 余 $1$ 的素数幂只有 $11,16,31,41,61,71,81,101,121,131,151,181,191,211,241,251,256,271,281,311$。$11$ 的迹为 $0$，$16$ 的幂迹为 $-1$。三次式 $q(x)=x^3-x-1$ 在 $31,41$ 处无根，故两处的迹均为 $-1$；可分别用 $x^{31}\equiv6x^2+6x+27$、$x^{41}\equiv12x^2+2x-8\pmod q$，再与 $q$ 作最大公因式核对。在 $61,71$ 两处满足

$$
\begin{aligned}
q(x)&\equiv(x+4)(x^2-4x+15)\pmod{61},\\
17^{30}&\equiv-1\pmod{61},\\
x^{71}&\equiv-7x^2+10x-19\pmod{(71,q)},\\
(13-7x)q(x)+(-x^2+31x+3)(-7x^2+9x-19)
 &\equiv1\pmod{71}.
\end{aligned}
$$

二次因子的判别式在模 $61$ 下为非平方 $17$，故只有一根，Frobenius 为换位，$b_\rho(61,1)=0$。模 $71$ 的恒等式排除三次式的根，故 $b_\rho(71,1)=-1$。在模 $3$ 下，$q(0)=q(1)=q(2)=2$，所以 Frobenius 为三循环，其四次幂仍为三循环，$b_\rho(3,4)=-1$。故 $3^4=81$ 项的系数为 $2\log3/9$。另一方面，

$$
\begin{aligned}
q(x)&\equiv(x-20)(x-89)(x-93)\pmod{101},\\
 b_\rho(101,1)&=2,\qquad b_\rho(11,2)=2.
\end{aligned}
$$

三个不同根说明 $101$ 完全分裂；$11$ 处的换位平方为恒等元。因此 $101,121$ 两项的系数分别为 $-4\log101/\sqrt{101}$、$-4\log11/11$，都必须保留负号。在 $131,151$ 两处，下面的恒等式排除三次式的根：

$$
\begin{aligned}
x^{131}&\equiv-50x^2+9x-54\pmod{(131,q)},\\
(-28-32x)q(x)+(57x^2+40x-65)(-50x^2+8x-54)
 &\equiv1\pmod{131},\\
x^{151}&\equiv48x^2+3x-32\pmod{(151,q)},\\
(6-34x)q(x)+(7x^2-13x-71)(48x^2+2x-32)
 &\equiv1\pmod{151}.
\end{aligned}
$$

因此 $b_\rho(131,1)=b_\rho(151,1)=-1$，两项系数分别为 $2\log131/\sqrt{131}$、$2\log151/\sqrt{151}$。

在 $181,191$ 两处，

$$
\begin{aligned}
q(x)&\equiv(x-30)(x^2+30x-6)\pmod{181},\\
19^{90}&\equiv-1\pmod{181},\\
q(x)&\equiv(x-37)(x^2+37x+31)\pmod{191},\\
99^{95}&\equiv-1\pmod{191}.
\end{aligned}
$$

二次因子的判别式分别为 $19$ 与 $99$，均为非平方，且在一次因子的根处不为零。因此两处 Frobenius 均为换位，$b_\rho(181,1)=b_\rho(191,1)=0$，不增加非零移位。在 $211,241$ 两处，

$$
\begin{aligned}
q(x)&\equiv(x-97)(x-120)(x-205)\pmod{211},\\
q(x)&\equiv(x-84)(x^2+84x+66)\pmod{241},\\
44^{120}&\equiv-1\pmod{241}.
\end{aligned}
$$

因此 $211$ 完全分裂，$b_\rho(211,1)=2$，产生负系数 $-4\log211/\sqrt{211}$。$241$ 处二次因子的判别式为非平方 $44$，故 $b_\rho(241,1)=0$。对其余内部素数幂，

$$
\begin{aligned}
q(x)&\equiv(x-42)(x^2+42x+6)\pmod{251},\\
234^{125}&\equiv-1\pmod{251},\\
q(x)&\equiv(x-46)(x-80)(x-145)\pmod{271},\\
b_\rho(251,1)&=0,\qquad b_\rho(2,8)=-1,\qquad b_\rho(271,1)=2.
\end{aligned}
$$

$251$ 处的判别式为非平方 $234$。模 $2$ 的三次式不可约，Frobenius 的阶为三，其八次幂仍为三循环。因此 $256$ 贡献 $\log2/8$，而 $271$ 的三个不同根产生负系数 $-4\log271/\sqrt{271}$。在 $281$ 处，$q(x)\equiv(x-129)(x^2+129x+61)\pmod{281}$，二次因子的判别式为非平方 $99$，且 $99^{140}\equiv-1\pmod{281}$，故 $b_\rho(281,1)=0$。在 $311$ 处有

$$
\begin{aligned}
x^{311}&\equiv-86x^2-27x-150\pmod{(311,q)},\\
(-30x-141)q(x)+(-145x^2-81x-82)(-86x^2-28x-150)
 &\equiv1\pmod{311}.
\end{aligned}
$$

第二式说明 $q$ 与 $x^{311}-x$ 互素，故三次式无根，$b_\rho(311,1)=-1$，新增系数为 $2\log311/\sqrt{311}$。它乘以自相关，仍须保留符号。边界 $331$ 的自相关为零。原始局部修正 $\mathcal E_5$ 保留 $25$，下一项为 $625$；$\mathcal E_{23}$ 仍不贡献。因此完整恒等式为

$$
\begin{aligned}
\mathcal W_{\rho,5}(f)&=\mathcal A(f)+\sum_{j=1}^{14}a_j\operatorname{Re}C(s_j),\\
(s_1,s_2,s_3)&=(\log16,\log25,\log31),\\
(s_4,s_5,s_6)&=(\log41,\log71,\log81),\\
(s_7,s_8,s_9)&=(\log101,\log121,\log131),\\
(s_{10},s_{11},s_{12},s_{13})&=(\log151,\log211,\log256,\log271),\\
s_{14}&=\log311,\\
(a_1,a_2,a_3)&=\left(\frac{\log2}{2},-\frac{\log5}{5},
                         \frac{2\log31}{\sqrt{31}}\right),\\
(a_4,a_5,a_6)&=\left(\frac{2\log41}{\sqrt{41}},
                         \frac{2\log71}{\sqrt{71}},\frac{2\log3}{9}\right),\\
(a_7,a_8,a_9)&=\left(-\frac{4\log101}{\sqrt{101}},-\frac{4\log11}{11},\frac{2\log131}{\sqrt{131}}\right),\\
(a_{10},a_{11})&=\left(\frac{2\log151}{\sqrt{151}},-\frac{4\log211}{\sqrt{211}}\right),\\
(a_{12},a_{13})&=\left(\frac{\log2}{8},-\frac{4\log271}{\sqrt{271}}\right),\\
a_{14}&=\frac{2\log311}{\sqrt{311}}.
\end{aligned}
$$

置 $\varphi(x)=\sqrt Lf(Lx)$，在 $(0,1)$ 外补零，并记 $d_j=s_j/L$。$L^2(0,1)$ 上的自伴算子

$$
(T\varphi)(x)=\frac12\sum_{j=1}^{14}a_j
 \bigl(\varphi(x-d_j)+\varphi(x+d_j)\bigr)\qquad(0<x<1)
$$

的二次型就是十四项自相关。由 $16^2<331<25^2$，$d_1<1/2$，而 $j\ge2$ 时 $d_j>1/2$。令 $T_{\mathrm{abs}}$ 将系数换为绝对值，下述权在 $(0,1)$ 外补零。在左半区有

$$
\begin{aligned}
w(x)&=e^{-3\min(x,1-x)},\\
\mu(x)&=\frac{(T_{\mathrm{abs}}w)(x)}{w(x)}\\
 &=\frac12\sum_{j=1}^{14}|a_j|\left(
 \mathbf1_{\{x<1-d_j\}}e^{3\max\{-d_j,2x+d_j-1\}}
 +\mathbf1_{\{x>d_j\}}e^{3d_j}\right)\quad(0<x<1/2),\\
2|r(x)r(y)|&\le
 |r(x)|^2\frac{w(y)}{w(x)}
 +|r(y)|^2\frac{w(x)}{w(y)},\\
|\langle Tr,r\rangle|&\le\int_0^1\mu(x)|r(x)|^2\,dx.
\end{aligned}
$$

右半区由反射给出 $\mu(1-x)=\mu(x)$。正向平移在 $x+d_j$ 越过中点前的指数为 $-3d_j$，越过后为 $3(2x+d_j-1)$；负向平移在 $x>d_j$ 时贡献指数 $3d_j$，左半区只有 $j=1$ 能出现这一项。对称积分上述逐点不等式，便得到保留位置依赖的二次型界。下列近似各有误差小于 $\delta=10^{-16}$，由后面的有理级数包络核验。

| $j$ | $10^{16}\bar d_j$ | $10^{16}\bar a_j$ |
| --- | --- | --- |
| $1$ | $4778580068283420$ | $3465735902799726$ |
| $2$ | $5547759657108021$ | $-3218875824868201$ |
| $3$ | $5918505935794495$ | $12335246180352702$ |
| $4$ | $6400372806014964$ | $11599250394033145$ |
| $5$ | $7346764752562112$ | $10117740585649326$ |
| $6$ | $7573870214922762$ | $2441360641484688$ |
| $7$ | $7954199170473380$ | $-18368866206232799$ |
| $8$ | $8265585490204819$ | $-8719619173812257$ |
| $9$ | $8402443741738251$ | $8518959356607758$ |
| $10$ | $8647324153376767$ | $8166008851250463$ |
| $11$ | $9223972672098860$ | $-14737484330935845$ |
| $12$ | $9557160136566840$ | $866433975699931$ |
| $13$ | $9655299079477390$ | $-13612179326860018$ |
| $14$ | $9892581538042511$ | $6509475919920861$ |

将 $\{i/1024:0\le i\le1024\}\cup\{\bar d_j,1-\bar d_j:1\le j\le14\}$ 排序为 $t_0<\cdots<t_{1052}$。这给出围绕算术端点细分的 $1052$ 格，而不要求真实位移恰好与格边界重合。记

$$
\begin{aligned}
I_i&=(t_i,t_{i+1}),\qquad h_i=t_{i+1}-t_i,\qquad D=\operatorname{diag}(h_i),\\
\varphi&=p+r,\qquad p=\sum_{i=0}^{1051}z_i\mathbf1_{I_i},\qquad
 \int_{I_i}r=0,\\
\|\varphi\|_2^2&=z^*Dz+\|r\|_2^2.
\end{aligned}
$$

使用未归一化的格均值 $z_i$ 可使全部矩阵条目保持有理。下面明确给出核与势能包络的有限生成法，避免逐个列出 $1052^2$ 项。令 $\lfloor y\rfloor_q=\lfloor qy\rfloor/q$。记 $L_-<L<L_+$ 为向外取至分母 $10^{18}$ 的对数包络，$\log_-$ 与 $E_+$ 分别为同一精度下的对数下界与指数上界。它们由

$$
\begin{aligned}
0\le\log y-2\sum_{k=0}^{17}\frac{w^{2k+1}}{2k+1}
 &\le\frac{2w^{37}}{37(1-w^2)},\quad
 w=\frac{y-1}{y+1},\quad1\le y\le2,\\
E_{32}(u)&=\sum_{k=0}^{32}\frac{u^k}{k!},\\
0\le e^u-E_{32}(u)&\le\frac{u^{33}}{33!(1-u/34)}\quad(0\le u<3).
\end{aligned}
$$

一般正有理数先除以 $2$ 的幂，再合并 $\log2$ 的包络；平方根用整数平方比较。指数的自变量为负时，用 $e^{-u}=1/e^u$ 并交换包络端点。前述 $\gamma<5773/10000$ 与 $\pi<22/7$ 给出 $a_0>-411/200$。置

$$
\begin{aligned}
\Delta_{ik}&=\max(t_{i+1}-t_k,t_{k+1}-t_i),\qquad
 E_{ik}=E_+(L_+\Delta_{ik}/2),\\
k_{ik}&=\left\lfloor\frac{L_-}{E_{ik}-E_{ik}^{-1}}\right\rfloor_{10^6},\\
x_i&=\max(t_i,\min(1/2,t_{i+1})),\qquad e(y)=E_+(L_+y/2),\\
b(y)&=\log_-\frac{e(y)+1}{e(y)-1},\\
v_i&=\left\lfloor-\frac{411}{200}+b(x_i)+b(1-x_i)\right\rfloor_{10^5},\\
\gamma_i&=\sum_k h_k k_{ik},\qquad
 z^*Gz=\sum_{i<k}h_i h_k k_{ik}|z_i-z_k|^2.
\end{aligned}
$$

则 $k_{ik}<LK(L\Delta_{ik})$，而 $v_i$ 严格小于该格上 $a_0+h(Lx)+h(L(1-x))$ 的最小值；凸性把最小值放在最接近中心的 $x_i$。逐格降低核并利用涨落的零均值，得到

$$
\frac L2\int_0^1\!\int_0^1 K(L|x-y|)|\varphi(x)-\varphi(y)|^2\,dx\,dy
 \ge z^*Gz+\sum_i\gamma_i\|r\|_{L^2(I_i)}^2.
$$

这里直接降低原平滑函数的能量，无须把它拆成 $p$ 与 $r$ 的各自能量；同格项仍保留在 $\gamma_i$ 中。为逐格控制算术损失，左半区取 $(\ell_i,u_i)=(t_i,t_{i+1})$，右半区取 $(\ell_i,u_i)=(1-t_{i+1},1-t_i)$。记 $\lceil y\rceil_q=\lceil qy\rceil/q$，取

$$
\begin{aligned}
A_j&=|\bar a_j|+\delta,\qquad d_j^\pm=\bar d_j\pm\delta,\\
M_i^+&=\frac12\sum_{j:\ell_i<1-d_j^-}
 A_j E_+\!\left(3\max\{-d_j^-,2\min(u_i,1-d_j^-)+d_j^+-1\}\right),\\
M_i^-&=\frac12\sum_{j:u_i>d_j^-}A_j E_+(3d_j^+),\qquad
M_i=\lceil M_i^++M_i^-\rceil_{10^6},\\
\varepsilon&=\frac1{1000},\qquad
\beta_i=\lfloor v_i+\gamma_i-M_i-\varepsilon\rfloor_{100},\\
\beta_*&=\min_i\beta_i>\frac{33}{5}.
\end{aligned}
$$

这个 $M_i$ 上界该格上的 $\mu$：$M_i^+$ 保留每个可能的正向平移在中点两侧的分支，$M_i^-$ 保留每个可能的负向平移；变化的指数在有效区间右端取上界。这样也覆盖近似端点与真实端点之间的窄条。最后一行是上述有限有理包络的直接核算。设 $P$ 为格常数上的正交投影，定义逐格权与加权矩阵：

$$
\begin{aligned}
\beta(x)&=\sum_i\beta_i\mathbf1_{I_i}(x),\qquad
J=\operatorname{diag}\!\left(\frac1{h_i\beta_i}\right),\\
B_{ik}&=\langle T\mathbf1_{I_k},\mathbf1_{I_i}\rangle,\\
(C_\beta)_{ik}&=\int_0^1\frac{(T\mathbf1_{I_i})(x)(T\mathbf1_{I_k})(x)}{\beta(x)}\,dx,\\
\int_0^1\frac{|(I-P)Tp|^2}{\beta(x)}\,dx
 &=z^*(C_\beta-BJB)z,\\
\sum_i\beta_i\|r\|_{L^2(I_i)}^2+2\operatorname{Re}\langle Tp,r\rangle
 &\ge-z^*(C_\beta-BJB)z,\\
\mathcal W_{\rho,5}(f)-\varepsilon\|f\|_2^2
 &\ge z^*\left(G+\operatorname{diag}(h_i v_i)+B
       -C_\beta+BJB-\varepsilon D\right)z.
\end{aligned}
$$

由于 $\beta$ 逐格常数，它与 $P$ 对易；加权补平方恰好产生 $C_\beta-BJB$，而非把统一余量逐项代入未加权缺陷。用有理近似平移构成

$$
\begin{aligned}
(B_0)_{ik}&=\frac12\sum_{j=1}^{14}\sum_{\sigma=\pm1}
 \bar a_j\,|I_i\cap(I_k+\sigma\bar d_j)|,\\
\mathcal L_\beta(A)&=\sum_m\frac{|A\cap I_m|}{\beta_m},\\
(C_{\beta,0})_{ik}&=\frac14\sum_{j,l=1}^{14}\sum_{\sigma,\tau=\pm1}
 \bar a_j\bar a_l\,
 \mathcal L_\beta\bigl((I_i+\sigma\bar d_j)\cap(I_k+\tau\bar d_l)\bigr),\\
H&=G+\operatorname{diag}(h_i v_i)+B_0
       -C_{\beta,0}+B_0JB_0-\frac{11D}{10000}.
\end{aligned}
$$

交集长度为 $[\min(\text{右端点})-\max(\text{左端点})]_+$。$\mathcal L_\beta$ 是逐段线性原函数的差，可精确有理计算。单平移交长误差至多 $\delta$，双平移交长误差至多 $2\delta$；加权后乘以 $1/\beta_*$。置 $n=1052$、$S=13$、$h_*=\min_i h_i>1/3000000$。对质量归一化范数 $\|M\|_D=\|D^{-1/2}MD^{-1/2}\|$，加权行和界给出

$$
\begin{aligned}
\|B-B_0\|_D&\le n(14+S/h_*)\delta=e_B<\frac1{200000},\\
e_C&=(28nS+2nS^2/h_*)\delta<\frac{11}{100000},\\
\|C_\beta-C_{\beta,0}\|_D&\le e_C/\beta_*,\\
\|B\|_D+\|B_0\|_D&<13,\\
e_B+\beta_*^{-1}(e_C+13e_B)&<\frac1{30000}<\frac1{10000}.
\end{aligned}
$$

具体地，$B$ 的单条目误差至多 $14\delta\min(h_i,h_k)+S\delta$；$C_\beta$ 的至多 $(28S\delta\min(h_i,h_k)+2S^2\delta)/\beta_*$。两组系数的绝对值和均小于 $S$。对 $j\ge2$，两条有效端带不交，不含算术系数的成对平移算子的范数至多为 $1/2$；对 $j=1$，由两个截断平移的三角不等式，范数至多为 $1$。真实与有理近似系数均满足 $\sum_j|a_j|<12268/1000$、$|a_1|<347/1000$，故两组算子的范数和小于 $12615/1000<13$。由 $D^{1/2}JD^{1/2}=\operatorname{diag}(1/\beta_i)$，二次乘积的误差至多 $13e_B/\beta_*$。因此 $H$ 中额外的 $D/10000$ 足以覆盖全部矩阵近似误差。

最后利用反射分解这个有理矩阵。格划分、势能、核和加权平移矩阵均在 $x\mapsto1-x$ 下不变，故 $H$ 与格指标的反序置换对易。令

$$
\begin{aligned}
\iota(i)&=1051-i,\qquad H_{ik}=H_{\iota(i),\iota(k)},\\
(H_\pm)_{ik}&=H_{ik}\pm H_{i,\iota(k)}\qquad(0\le i,k\le525),\\
q_i^\pm&=\frac{z_i\pm z_{\iota(i)}}{\sqrt2},\\
z^*Hz&=(q^+)^*H_+q^++(q^-)^*H_-q^-.
\end{aligned}
$$

这个变换对复向量也是酉变换。因此 $H$ 正定恰好等价于两个 $526\times526$ 实对称矩阵 $H_+,H_-$ 都正定；不能只检查偶块。分别按指标顺序作 $LDL^{\mathsf T}$ 分解，单位下三角因子记为 $U^\pm$：

$$
p_i^\pm=(H_\pm)_{ii}-\sum_{k<i}(U_{ik}^\pm)^2p_k^\pm,\qquad
U_{ji}^\pm=\frac{(H_\pm)_{ji}-\sum_{k<i}U_{jk}^\pm U_{ik}^\pm p_k^\pm}{p_i^\pm}\quad(j>i).
$$

把每个初始条目包在分母 $10^{24}$ 的有理区间中，每次乘法、平方及除法后向外舍入；各和按指标递增累积。平方使用区间上平方函数的精确值域，除法仅在分母下端严格为正时进行。区间归纳遂包含精确分解的每个条目。两块的主元区间宽度全部小于 $10^{-8}$；每个指标范围内，各块全部主元的区间下端都严格超过对应整数除以 $10^6$：

| $i$ | $10^6p_i^+>$ | $10^6p_i^->$ |
| --- | --- | --- |
| $0\le i\le49$ | $4$ | $4$ |
| $50\le i\le99$ | $4943$ | $4943$ |
| $100\le i\le149$ | $5135$ | $5130$ |
| $150\le i\le199$ | $4265$ | $4271$ |
| $200\le i\le249$ | $5210$ | $5157$ |
| $250\le i\le299$ | $3419$ | $3410$ |
| $300\le i\le349$ | $9782$ | $9709$ |
| $350\le i\le399$ | $4345$ | $4335$ |
| $400\le i\le449$ | $647$ | $647$ |
| $450\le i\le499$ | $1057$ | $1058$ |
| $500\le i\le525$ | $7$ | $3641$ |

两个块的全部主元严格为正，故 $H$ 正定，结合全空间涨落估计与矩阵误差界，得到整个 $\log331$ 支撑类的下界。非等长格的质量矩阵、十四项算术贡献的符号与 $25$ 处的原始修正均被保留。反射分块同时认证偶、奇方向，加上格内涨落估计，覆盖所有满足支撑条件的复值测试函数；它仍未证明任意支撑的正性。[精确有理复算程序与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3731#issuecomment-7256973144)

### 任意支撑仍需的算术输入

滑动窗口的精确局部化、固定裕量的损失与所有短窗的障碍，见[CM Weil 局部化与短窗障碍](appendix-b-cm-localization.md)。它保留完整带符号余项，并说明为何有限支撑证书尚不能替代任意支撑的算术正性。
