# 等时转动的相位尾律与双侧回放

把两段等角、等速的转动合成一次同轴转动，或者保留两段并令转轴垂直，总时长相同。用第一段和完整路径的四元数标量幅值为两个 Clairaut 探针选取动量，可以区分这两种路径。在固定正边距小于对数带宽三分之一时，同轴路径的共同超阈事件在一个有限阈值以上为空，正交路径仍有一阶倒数尾。用两个不同素数选取相位时，联合尾的首项服从乘积律，给出二阶倒数尾。冻结经典 RH 与 Landau 估计把这三个读数规律带到有限高度的零点计数中。

[等时回路的素数相位](appendix-g-matched-clock-prime-readouts.md)给出了定向回路的读法。这里把旋转的标量与 Clairaut 反演分成两个明确定义的测量步骤。在三维情形，正反整槽的探针读数还可由一套固定双侧整数规则解码近似。末节给出同为六次触发的精确算例。

## 标量准备与反演探针

设 $x\in\mathbb R/\mathbb Z$，$z=|\cos(\pi x)|$，$y=-\log z$，在 $z=0$ 时取 $y=+\infty$。令 $\alpha=\arccos z\in[0,\pi/2]$，并取垂直单位虚轴 $i,j$。一段转动的两个可能提升为 $q_i=\cos\alpha+i\sin\alpha$ 和 $q_j=\cos\alpha+j\sin\alpha$。固定相同角速度时，两段各转 $2\alpha$，与同轴一次转 $4\alpha$ 耗时相同。第一段的标量幅值为 $z$，合并后两种标量为

$$
 |\operatorname{Re}(q_i^2)|=|2z^2-1|=|\cos(2\pi x)|,
 \qquad |\operatorname{Re}(q_jq_i)|=z^2 . \tag{1}
$$

中心符号在取绝对值后消失。同轴第二读数用倍频相位 $2x$，正交第二读数用对数幅值 $2y$。式 (1) 是[固定转轴校准](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock)中的四元数乘法。下文对每个标量另用同一 Clairaut 选择器和探针，因此可在两个端点分别测到反演条件数。

取 $r>0$，$\lambda=\sqrt2$，$b=\log\lambda$，$f_j=r\lambda^{-j}$，并在第 $j\ge1$ 带写 $y=(j-1)b+s$，$0<s<b$。在严格带内，来自[经向探针的条件数](https://github.com/the-omega-institute/trureturing-books/blob/655218b082a692f65fec91cbd0229a21aa040e2a/books/omega-unification/zh/appendix-g-clairaut-observed-cost.md#thm-ou-clairaut-phase-conditioning)的反演范数和均匀圆周相位诱导的密度为

$$
 a_j=1+\frac1{2f_j},\qquad A_j(s)=\sqrt{1+\frac{a_j^2}{e^{2s}-1}},\qquad
 d\mu(y)=\frac{2\,dy}{\pi\sqrt{e^{2y}-1}},\qquad
 M(s)=\frac2\pi\arccos(e^{-s}). \tag{2}
$$

对 $0\le\sigma\le b/2$，保留每带的 $\sigma<s<b-\sigma$。记 $S_\sigma(t)$ 为满足保留条件且 $A_j(s)>t$ 的圆周相位集，$P_\sigma(t)$ 为其均匀圆周概率。带端点和 $y=+\infty$ 均不入选。对带内集合 $I$，记

$$
 q(s)=\frac1{2r\sqrt{e^{2s}-1}},\qquad d(s)=\frac{2\lambda}{\pi}e^{-s},\qquad
 F_I(v)=\int_I d(s)q(s)\frac{\exp(b\{(v-\log q(s))/b\})}{\lambda-1}\,ds. \tag{3}
$$

花括号是小数部分。$F_I$ 对 $v$ 以 $b$ 为周期。用 $F_\sigma$ 简记 $F_{(\sigma,b-\sigma)}$，用 $w_+=\max(w,0)$ 记正部。再定义

$$
 \begin{aligned}
 I_\sigma&=\left(\sigma,\frac{b-\sigma}{2}\right)\cup\left(\frac{b+\sigma}{2},b-\sigma\right),\qquad
 C_\sigma(v,a)=F_\sigma(v)+\frac2\pi(a_1-\sqrt{2a})_+,\\
 D_\sigma(v,a)&=F_{I_\sigma}(v)+\frac2\pi(a_1/\sqrt2-\sqrt{2a})_+.
 \end{aligned} \tag{4}
$$

区间右端点不大于左端点时取空。对于固定偶数 $m\ge2$，令 $H_m=a_1/m$，$g(s)=\lambda e^{-s}q(s)$，$s_v(u)=b\{(v-\log u)/b\}$，并置 $g(0)=+\infty$。倍频系数为

$$
 B_m(v,a)=\frac2\pi\left[(H_m-\sqrt{2a})_+
  +\int_{\sqrt{2a}/m}^{H_m}\!\mathbf1_{\{u<g(s_v(u))\}}\,du\right]. \tag{5}
$$

这里下限达到或超过上限时积分为零。

::: {.theorem #thm-ou-clairaut-joint-phase-tails title="两素数与校准转动的 Clairaut 联合相位尾律" status="written-proof" proof="pf-ou-clairaut-joint-phase-tails" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4758"}
取[冻结经典 RH](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18)，按解析重数计入 $0<\gamma\le T$ 的零点，并以总重数 $N(T)$ 归一化。令 $x_p=\{\gamma\log p/(2\pi)\}$，以 $\mathbb P_T$ 记经验概率。记 $J_{\perp,T,\sigma}(t)$ 为从 $x_2$ 得到的 $y,2y$ 都处于保留带且两个探针均超阈的经验概率。若 $t\to\infty$ 且 $t(1+\log t)=o(\log T)$，则对 $0\le\sigma\le b/2$ 一致地有

$$
 \begin{aligned}
 t^2\mathbb P_T(x_2,x_3\in S_\sigma(t))&=C_\sigma(\log t,t^2\sigma)^2+o(1),\\
 t\mathbb P_T(x_2,x_{2^m}\in S_\sigma(t))&=B_m(\log t,t^2\sigma)+o(1),\\
 tJ_{\perp,T,\sigma}(t)&=D_\sigma(\log t,t^2\sigma)+o(1).
 \end{aligned} \tag{6}
$$

当边距有固定正下界时，三式均只需 $t=o(\log T)$。对固定 $0<\sigma<b/3$，两个素数的联合尾为 $\Theta(t^{-2})$，垂直双轴的联合尾为 $\Theta(t^{-1})$。同轴两段对应 $m=2$，其共同超阈事件在有限阈值以上为空。垂直双轴在 $\sigma\ge b/3$ 时已无同时保留的相位。

这些概率先对严格带内的探针取点态几何极限。取实际极小圆弧体的腰半径为 $r$，选择随高度变化的有限严格带族、几何尺度和精度，可以由正反整槽读数实现等时转动比较中后两式对应的 $m=2$ 同轴及正交结果。在三维配准中，这两种整槽读数也可由一套固定 66 条双侧 $\Omega$-FRACTRAN 规则解码近似。
:::

::: {.proof #pf-ou-clairaut-joint-phase-tails}
### 单探针的带和与第一带边界

对 $j\ge2$，式 (2) 给出一致近似

$$
 \lambda^j q(s)\le A_j(s)\le\lambda^j q(s)(1+C_r\lambda^{-j}),\qquad
 d\mu((j-1)b+s)=\lambda^{-j}d(s)(1+O(\lambda^{-2j}))\,ds. \tag{7}
$$

设 $X=t\lambda^{-j}$。模型阈值对应 $q(s)>X$，带内可能选中的 $d(s)\,ds$ 质量为 $O_r(\min(1,X^{-2}))$。确切反解是 $s(X)=\tfrac12\log(1+(2rX)^{-2})$，它对 $\log X$ 的导数绝对值为 $(1+4r^2X^2)^{-1}$。把 $X$ 除以 $1+C_r\lambda^{-j}$ 改变的区间质量是 $O_r(\lambda^{-j}\min(1,X^{-2}))$。与任意带内集合相交只会缩小这一误差。因此每带归一化误差由 $C_rt\lambda^{-2j}\min(1,X^{-2})$ 控制。令 $n=\lfloor\log_\lambda t\rfloor$，前 $n$ 带的误差和为 $O_r((1+n)/t)$，其后几何级数给出 $O_r(t^{-1})$。补入虚拟模型带 $j\le1$ 的归一化质量同为 $O_r(t^{-1})$，因为每带至多 $C_r\lambda^j/t$。对固定 $s$ 求和所有满足 $j>\log_\lambda(t/q(s))$ 的模型系数，恰好得到式 (3)。这给出高带对任意 $I$ 的统一估计。

第一带的精确上界是 $s_t=\tfrac12\log(1+a_1^2/(t^2-1))=a_1^2/(2t^2)+O_r(t^{-4})$。大阈值时 $s_t<b/2$，保留质量为 $(M(s_t)-M(\sigma))_+$。由 $M(s)=(2/\pi)\sqrt{2s}+O(s^{3/2})$，乘以 $t$ 后的一致首项为 $(2/\pi)(a_1-t\sqrt{2\sigma})_+$，误差 $O_r(t^{-2})$。若 $\sigma$ 超过精确上界及其二次近似，则两正部同时为零。合并两部分得到

$$
 tP_\sigma(t)=C_\sigma(\log t,t^2\sigma)+O_r((1+\log t)/t). \tag{8}
$$

### 倍频与正交选择器的系数

用 $J_{m,\sigma}$ 记圆周上 $x,mx$ 的联合尾。在 $x=0$ 和 $x=1/2$ 的小邻域分别取 $z_0=|\sin(\pi(x-x_0))|$。固定偶数 $m$ 给出 $y(mx)=m^2z_0^2/2+O_m(z_0^4)$。两侧密度为 $2\,dz_0/(\pi\sqrt{1-z_0^2})$。离开这两个邻域，首读数的 $y$ 只跨有限个带且远离零。每带超阈只留 $s=O_{r,m}(t^{-2})$，因而总质量是 $O_{r,m}(t^{-2})$。

置 $u=tz_0$。在零点邻域，$y(x)=z_0^2/2+O(z_0^4)<y(mx)$，所以两个第一带条件合成 $\sqrt{2t^2\sigma}<u<H_m$，两端的误差为 $O_{r,m}(t^{-2})$。在半周邻域，第二读数的两个端点分别为 $\sqrt{2t^2\sigma}/m$ 和 $H_m$，精度相同，而第一读数满足 $z_0=e^{-y(x)}$。因此 $s=s_{\log t}(u)$，且 $\lambda^j q(s)/t=g(s)/u$。在此有界 $u$ 范围内式 (7) 的相对误差是 $O_r(t^{-1})$，因为 $\lambda^{-j}=ue^s/(\lambda t)$。当 $u<g(b)$ 时两个阈值判据都满足。在 $u\ge g(b)$ 的有界区间内只有有限个带，且每带 $|d\log q/ds|\ge1$，改变相对阈值 $O_r(t^{-1})$ 只改变 $O_{r,m}(t^{-1})$ 的总长度。第一读数删去的两边窄带在 $u$ 坐标的总长度为 $O_{r,m}(\sigma)$，因为所交整带的上端点构成几何级数。这样得到式 (5) 和

$$
 tJ_{m,\sigma}(t)=B_m(\log t,t^2\sigma)+O_{r,m}(t^{-1}). \tag{9}
$$

以上端点展开只需处理有界的 $t^2\sigma$。当它超过充分大的固定常数时，两个邻域的第二读数均无法满足 $\sigma<s_t$，式 (5) 也为零。$B_m$ 连续且按 $b$ 周期变化。对固定 $v$，积分中带跳跃点和等号点至多可数，故可用支配收敛。对 $\sqrt a$ 的一致连续性来自积分下限和正部，且整个系数在 $a\ge a_1^2/2$ 时为零。若 $2r+\lambda\le m$，则 $g(b)\ge H_m$，式 (5) 的积分简化为 $(H_m-\sqrt{2a}/m)_+$。

当 $m=2$ 且 $\sigma>0$ 时，第二读数入带蕴含 $|1-2e^{-2y}|<e^{-\sigma}$，从而 $y<Y_\sigma=-\tfrac12\log((1-e^{-\sigma})/2)$。首读数仅可能处于 $j\le1+\lfloor Y_\sigma/b\rfloor$ 的有限带，且 $s>\sigma$。把这一最大带号记为 $j_\sigma$，$t\ge\sqrt{1+a_{j_\sigma}^2/(e^{2\sigma}-1)}$ 时，同轴事件为空。

对正交轴，写 $2y=(2j-2+d)b+(2s-db)$，其中 $d=0$ 或 1，等号 $s=b/2$ 被第二带的端点排除。两道边距条件的交集正是式 (4) 的 $I_\sigma$。第二带号为 $2j-1+d$，其探针至少为 $c_r\lambda^{2j-1+d}$，故 $j\ge\frac12\log_\lambda t+C_r$ 时第二超阈自动满足。其余 $j\ge2$ 因首阈值要求 $s\le C_r\lambda^{2j}/t^2$，总损失质量由

$$
 C_rt^{-2}\sum_{2\le j\le\frac12\log_\lambda t+C_r}\lambda^j=O_r(t^{-3/2}) \tag{10}
$$

控制。于是式 (7) 的带和应用于 $I_\sigma$。第一带在大 $t$ 时要求 $\sigma<s<s_t/2$，归一化后贡献 $(2/\pi)(a_1/\sqrt2-t\sqrt{2\sigma})_+$，误差 $O_r(t^{-2})$。这给出正交均匀圆周概率 $J_{\perp,\sigma}$ 的估计：

$$
 tJ_{\perp,\sigma}(t)=D_\sigma(\log t,t^2\sigma)+O_r(t^{-1/2}). \tag{11}
$$

两段 $I_\sigma$ 均在 $\sigma<b/3$ 时有正长度，否则为空。周期积分的下界为 $(\lambda-1)^{-1}\int_{I_\sigma}d(s)q(s)\,ds$，其中 $d(s)q(s)$ 是 $\lambda/(\pi r)$ 乘以 $\sqrt{1-e^{-2s}}$ 的导数。这给出固定正边距下的下界和临界边距的精确空集。

### 用有限高度零点控制联合概率

设 $K=\lfloor\log T/(4\log6)\rfloor$。对 $|j|,|k|\le K$ 的非零模，经共轭可取有理底 $Z=2^j3^k=A/B>1$，其中 $A,B\le6^K$。有 $\log Z\ge1/A$。最近的素数幂 $Q$ 至多 $2Z$，若不相等则 $|Z-Q|\ge1/B$，故 $|\log(Z/Q)|\ge1/(2A)$。将这些界代入[尖锐高度截断的 Landau 估计](appendix-c.md#尖截断的陆道和)。当 $Z\ne Q$ 时，振荡积分满足 $|\int_0^T e^{iu\log(Z/Q)}du|\le2/|\log(Z/Q)|$。冻结经典 RH 令 $Z^\rho=\sqrt Z\exp(i\gamma\log Z)$。除以 $\sqrt ZN(T)$ 后，统一余项为 $E_T=O(T^{-3/4}\log T)$。恰为素数幂的模只能在坐标轴上。素数 $p$ 轴的第 $l\ne0$ 模有主项

$$
 -\frac{T\log p}{2\pi N(T)}p^{-|l|/2},\qquad p\in\{2,3\}, \tag{12}
$$

余项仍为 $E_T$。由 $N(T)\asymp T\log T$，坐标轴主项的绝对值总和为 $O(1/\log T)$。

截断于 $J=\lceil2\log_\lambda t\rceil$，单读数的保留事件至多含 $O(1+J)$ 个圆周区间，遗漏部分落在半周点附近长度 $O(\lambda^{-J})$ 的圆弧。用 [Vaaler 的单边三角夹逼](https://doi.org/10.1090/S0273-0979-1985-15349-2)分别夹住内截断并集和外覆盖并集。每段区间的积分误差至多 $1/(K+1)$。夹逼多项式连续，故上式可包含所需的端点，下式可排除端点，不要求零点相位在端点处无原子。记 $L\le\mathbf1_{S_\sigma}\le U$ 为所得多项式，积分误差 $e=O_r((1+\log t)/K+t^{-2})$，且 $U\ge0$，$\|L\|_1,\|U\|_1=O_r(t^{-1}+e)$，因为 $U-L\ge0$ 且 $P_\sigma(t)=O_r(1/t)$。

联合事件的上式取 $U_1U_2$，下式取 $L_1U_2+U_1L_2-U_1U_2$。若 $Z_i$ 为两个指标函数，则 $U_1U_2-Z_1Z_2\le(U_1-L_1)U_2+U_1(U_2-L_2)$，所以该下式即使有负值也保持逐点夹逼。两个积分离 $P_\sigma(t)^2$ 的误差为 $O_r(e/t+e^2)$。每个张量 Fourier 系数都由 $O_r((t^{-1}+e)^2)$ 控制。结合式 (12)，联合经验误差因此至多为

$$
 O_r\left(e/t+e^2+(t^{-1}+e)^2\bigl((\log T)^{-1}+K^2E_T\bigr)\right)=o(t^{-2}). \tag{13}
$$

偶次倍频的相交集在第一坐标内只涉及原区间和有限倍的逆像。正交情况下，每个带内由 $I_\sigma$ 和两个单调阈值留下至多两个子区间。截断后二者的区间数均为 $O_m(1+J)$，并可用有限条总长度 $O_m(\lambda^{-J})$ 的弧覆盖遗漏相位。对这些一维联合事件用同样的夹逼，式 (12) 的单轴估计额外给出 $O_{r,m}((t^{-1}+e)((\log T)^{-1}+KE_T))$ 的经验误差，故与 $e$ 合起来为 $o(t^{-1})$。若 $\sigma$ 有固定正下界，单个读数的阈值排除了 $j<\lfloor\log_\lambda t\rfloor-C$。对两素数和倍频的各读数改在 $\lfloor\log_\lambda t\rfloor+\ell$ 截断，正交对只需截断首读数。取 $\ell\to\infty$ 且 $t(1+\ell)/K\to0$，则 $e=O((1+\ell)/K+\lambda^{-\ell}/t)=o(t^{-1})$。这一选择在 $t=o(\log T)$ 时可行。式 (8)、(9)、(11) 和这些经验误差证明式 (6)。

### 整槽实现与固定整数读数

令 $\sigma'=\max(\sigma,t^{-4})$，首读数仅用前 $J$ 带。同轴第二读数用前 $J$ 带，正交第二读数用前 $2J$ 带。由 $y\le Jb$ 蕴含 $2y\le2Jb$，正交只需删去一条半周弧，同轴再加其倍频逆像。经验遗漏为 $O(t^{-2}+1/K)=o(t^{-1})$。每个高度的带族都有限且严格，可依[整槽控制距离的式 (14)–(16)、(55)–(56)](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/zh/appendix-g-clairaut-control-distance.md)选同一正前缀、同一张成菜单和足够小的几何尺度 $D_T$。令 $g_i$ 为第 $i$ 个整槽的提升，$h$ 为其旋转角，$K_i$ 为正交生成元，$\xi$ 为经向单位探针。由 Rodrigues 公式，正反两个实验从同一 $\xi$ 出发，满足

$$
 \frac{\pi(g_i)\xi-\pi(g_i^{-1})\xi}{2\sin h}=K_i\xi . \tag{14}
$$

若 $w$ 为平面共有的单位轴，则映射 $v\mapsto(w\wedge v)\xi$ 在 $v\perp w$ 上的奇异值为 $1$ 和 $|\langle w,\xi\rangle|$，后者重数为 $\dim(w^\perp)-1$。这是因为两个像的内积等于 $\langle w,\xi\rangle^2$ 乘以原内积，再加沿 $\xi$ 在 $w^\perp$ 上投影的秩一项。共同前缀正交变换保持该内积。把式 (14) 各列乘以菜单 Gram 矩阵 $G_D$ 的逆平方根，所得最小奇异值的倒数 $A_D$ 因而在每个固定的严格带族上满足 $A_D/A\to1$。对每个高度选择 $D_T$ 使相对误差至多 $\eta_T\downarrow0$，则实测共同超阈事件被阈值 $t/(1-\eta_T)$ 和 $t/(1+\eta_T)$ 的事件夹住。式 (3) 中 $q(s)$ 严格单调，故固定 $v$ 的核跳点对 $s$ 为零测集。由支配收敛，系数在 $\log t$ 模 $b$ 上连续。边距增加至 $\sigma'$ 使周期积分的变化至多 $O_r(\sqrt{\sigma'-\sigma})$，正部与积分限的归一化变化至多 $O_{r,m}(t\sqrt{\sigma'-\sigma})$。紧周期上这些估计给出变边距所需的一致连续性，两种变化均趋零。故式 (6) 的同轴和正交结论对这一对角线选择的实际槽读数成立。共同前缀、尺度和菜单适用的紧族都允许随高度选取。

在三维配准中 $\operatorname{Spin}(4)$ 以双侧方式作用于单位四元数。令 $q_*=(10+4i+2j+k)/11$。先说明为何任意指定提升可在这个起点以 $O(1+\log(1/\delta))$ 个合法地址近似至误差 $\delta$。取 $H$ 为 24 个 Hurwitz 单元，原生地址的两因子为实部 $1/2$ 的半单元。额外两个地址是 $E^{\pm1}$，其中 $E$ 的两因子为 $p=(2+i)/\sqrt5$。由这些因子生成的轨道上，任一左右因子的三维共轭矩阵均在 $\mathbb Z[1/2,1/5]$ 上，因为半单元和 $p$ 的矩阵如此，且正交逆为转置。

若原生 Hurwitz 对固定该轨道上的一点，搬回 $q_*$ 后两因子的标量相同。非标量情形给出 $w=q_*z\bar q_*$，其中 $w,z$ 属于 $\mathbb Z[1/2,1/5]^3$，两者平方范数同为 1 或 3，后者由清去半单元的因子 2 得到。$Q=11q_*$ 的虚部共轭分子第一行是 $(111,-4,48)$，故模 11 有 $z_1=4z_2+7z_3$，平方范数化成 $6(z_2+z_3)^2$。模 11 的非零平方是 $1,3,4,5,9$，该范数不可能为 1 或 3。因此原生作用在这个轨道上自由。两额外地址的固定圆包含在原生 $\operatorname{Ad}_i$ 的固定点集中，其合法重叠介于 $3/5$ 与 1 之间，右端不取。[严格急角轨道](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)的至多八步替换能把任一原生作用换成合法点路径，由自由性可知它保留全正交算子。

提升的中心符号可以用三个相同的合法地址修复。固定左虚部符号三元组，将它在当前单位态共轭成平方范数为 3 的向量 $v$。右符号三元组 $w$ 的八个取值使 $(v\cdot w)^2$ 的均值为 3，因而可以选 $0\le v\cdot w\le\sqrt3$。重叠 $(1+v\cdot w)/4$ 严格介于 0 与 1，重复同一正交算子保持该重叠，两个因子的三次幂同为 $-1$。于是合法替换保留任意指定提升，地址数只乘固定常数，并可在词尾修正中心符号。

[纯因子生成](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)在两个 $\operatorname{SU}(2)$ 因子分别给出有限、代数、逆封闭且稠密的生成集，原处的额外步 $E^2$ 可分成两步 $E$。由 [Bourgain–Gamburd 的谱隙定理](https://arxiv.org/abs/1108.6264v1)，惰性平均在零均值函数上的范数至多 $1-\kappa$，$\kappa>0$。单位质量的半径 $\delta$ 球指标的平方 $L^2$ 范数为 $O(\delta^{-3})$。把单位元附近的球与目标附近的球比较，$n$ 步相关至少为 $1-C\delta^{-3}(1-\kappa)^n$。当 $n=O(1+\log(1/\delta))$ 足够大时此值为正，给出距离目标至多 $2\delta$ 的词。分别处理两个因子并作上述合法替换，即得所需长度。在已有的急角时钟中，每次替换的总时长也有固定上界。

固定整数列表可以直接由有限域标记构造。枚举 66 个地址为 $a=0,\ldots,65$。它们的归一化作用为 $X\mapsto A_aX\bar B_a/d_a$，其中 $A_a,B_a$ 为整数四元数且 $N(A_a)=N(B_a)=d_a\in\{4,5\}$。模 67 时，把 $i,j$ 分别映到矩阵 $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$、$\begin{pmatrix}1&20\\20&-1\end{pmatrix}$，把 $k$ 映到其乘积。由 $1+20^2\equiv-1$ 可直接检查这是到二阶矩阵代数的同构，共轭给出伴随矩阵。取整数标记 $X_a$，使其像为 $\begin{pmatrix}1&a\\0&0\end{pmatrix}$，置 $m_a=N(X_a)$。标记的实部模 67 为 $1/2$。若 $67^2$ 整除原范数，把实部加 67，范数在模 $67^2$ 下改变非零的 67 倍数，因而可取 $v_{67}(m_a)=1$。

全列表的规则为 $Q\mapsto A_aQ\bar X_a/m_a$，只有分母整除四个分量的规则才触发。给定按时间顺序的词 $a_0,\ldots,a_{n-1}$，取 $Y_0=11q_*$，定义

$$
 \begin{aligned}
 Y_{k+1}&=A_{a_k}Y_k\bar B_{a_k},&
 S_n&=1,& S_k&=\bar B_{a_k}S_{k+1}X_{a_k},& Q_k&=Y_kS_k .
 \end{aligned} \tag{15}
$$

输入 $Q_0$ 后，指定规则的分子为 $m_{a_k}Y_{k+1}S_{k+1}$，故必能触发。模 67 时，每个未读后缀为秩一，核是下一标记的核。归纳成立，因为共同的标记像不落入任何标记核，$\bar B_a$ 可逆。$Y_k$ 也可逆，因为 $N(Y_0)=121$ 与 67 互素。别的规则的标记伴随矩阵的像等于其自身的核，不可能被当前后缀消去，因此无法通过模 67 的守卫。到 $Q_n=Y_n$ 时全无规则可通过。词的每个地址有一次触发。固定标记及地址的范数有统一上界，式 (15) 的输入和状态的位长都是 $O(n+1)$。移去 $S_k$ 再归一化，恢复原来的向量、急角重叠和由地址提升记录的符号。

具体到式 (14)，取保向等距 $R(\xi)=q_*$，例如左乘 $q_*\bar\xi$。把每个正负整槽目标用 $R$ 的提升共轭，从 $q_*$ 合成并整数回放，再把解码向量乘 $R^{-1}$，误差可控制在 $\delta$ 内。每个符号的实验从相同校准起点开始。对三列菜单矩阵，最小奇异值的扰动至多 $\sqrt3\,\delta\|G_D^{-1/2}\|/|\sin h|$。在有限严格带族上选择 $\delta=\delta_T$，使该界乘以 $A_{D_T}$ 一致趋零。这样恢复的倒数奇异值保持同一相对精度，故上面的阈值夹逼也适用于解码读数。地址急角时长由回放重叠给出，式 (14) 中的 $h$ 与 $G_D$ 来自物理校准。
:::

## 两个六次触发的算例

令 $U$ 的两因子都为 $u=(1+i+j+k)/2$。因为 $ui\bar u=j$，$E^2$ 的单因子 $q_i=(3+4i)/5$ 被 $u$ 共轭为 $q_j=(3+4j)/5$。按时间先后比较

$$
 (E,E,U^{-1},U,E,E),\qquad (E,E,U^{-1},E,E,U). \tag{16}
$$

两路前两次触发都给出标量 $3/5$。式 (15) 的整数算例在每个输入上检查全部 66 条整除守卫，两路各按顺序触发六次并停机。终端单因子分别为 $(-7+24i)/25$ 和 $(9+12i+12j-16k)/25$，从记录的地址提升乘积读得标量幅值 $7/25$ 和 $9/25$。两路对探针都作共轭，解码终点四元数的实部均为 $10/11$。第一路的急角重叠为四个 $119/121$ 与两个 $61242/75625$。第二路为两个 $119/121$、一个 $61242/75625$、两个 $354763/378125$ 和一个 $40582242/47265625$。这些重叠均严格介于 0 与 1。固定每地址时长时，两路各用六个时槽。两路重叠乘积不相等，因此负对数急角时长不等。这个有理算例检验标量读法，式 (6) 计数的则是冻结 RH 下所选的零点相位。
