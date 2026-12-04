# 固定快门的分离损失与对极热桥的观测

沿用[共轴的八分球面路径实验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)。直达路从 $e_1$ 到 $e_3$，折行路经 $e_2$。令 $\Delta(t)$ 为按相同行程比例注册的直达位置减去折行位置。前半段以 $u=\tan(\pi t/4)$ 参数化，得到 $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$。后半段交换反射时刻的首末坐标。最坏共轴分离为 $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$，其值在 $[0.11858258,0.11858260]$。 [全程分离证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**固定三个快门的分离损失。** 在共轴模型里，以 $\Gamma(S)$ 表示仅在预先固定的时刻集 $S$ 取读数时的最坏轴分离量。对称时刻 $\{t,1/2,1-t\}$ 中的最优分离量在 $[0.11367010,0.11367020]$。上界取立方体中外侧读数异号、中间读数为正的顶点，将它代入快门矩阵求逆。沿用半角参数 $u$，清分母并约去公共端点因子后，用 $\mathbb Q(\sqrt2)$ 上的 Bernstein 细分验证整个参数区间的多项式不等式。取 $u=169271987133/10^{12}$，逐类比较立方体顶点给出下界。

任意固定三个时刻都满足 $\Gamma(S)<0.118459$。在 $j/500$ 网格上将 $\Delta$ 的分量舍入到分母 $20000$，对全部 $20{,}833{,}250$ 个不同格点三元组做精确的整数顶点比较，得到舍入后各组的分离量至多为 $0.1137$。重复时刻及舍入后奇异的组合在舍入网格上分离为零。由 $\Delta$ 的 $3\pi/2$ Lipschitz 界和分量近似误差，吸附到网格并舍入使 $\Gamma(S)$ 变化至多 $3\pi/2000+\sqrt3(1/40000+10^{-16})$。最优固定三快门的锐误差半径因此也严格小于全程读数的锐半径。 [对称三快门与任意三快门的证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**任意有限个固定快门都有严格损失。** 在全程最坏轴上，至多两个快门时刻达到 $\Gamma$。有限极体证书将所有全程最坏轴限制在由整体变号与反射联系的四个小盒内。在代表性盒中，两段各自的四次导数分子恰有一个零点，且中间折点的绝对读数较小。若有限时刻集包含达到 $\Gamma$ 的时刻，按读数符号给这些位置差行取正，使它们与轴 $n$ 的内积为 $\Gamma$。二维切平面中总有一个单位方向，与至多两条取正的行内积均非正。沿该方向稍微转动轴，这些读数严格下降，其余有限个读数由连续性保持低于 $\Gamma$。故任意有限 $S$ 都有 $\Gamma(S)<\Gamma$。给定快门数的全部时刻组构成紧集，最佳设计也有严格损失。 [有理证书与切平面证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

## 同端点等长腰面路线的径向快门 {#ou-waist-radial-shutters}

在圆形全测地腰球上，等长路线还可用一个固定门沿途读出。取 $\tan e=1/5$、$w=\arctan((1+\sqrt2)\tan e)$、$P=e+w$。两转路线的中腿沿赤道走过角长 $2w$，两端各接一条同侧经弧，角长均为 $e$。端点内积为 $1-2\cos^2e\sin^2w=\cos^2 P$，因此可在同一对端点间构造两腿角长均为 $P$ 的直角折线。两路总角长都是 $2P$，按理想瞬时直角转向、同一恒定亚光速行进，在超静态乘积时空中具有相同的坐标历时与固有历时。[腰面的末端输运读数](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

在共同标架中将端点平面的单位法线 $\nu$ 配准为 $i$ 轴。令 $U=(1+i+j+k)/2$、$V=(1-i-j+k)/2$，对即时径向单位纯四元数 $x$ 施加 $Ux\bar V$。由于 $\bar VU=i$，标量分量平方为 $(\nu\cdot x)^2$。仪器取标量份额与其正交补份额中的较小者。记 $\beta$ 为端点单位法线均值的范数，$p$ 为实际曝光所在的行程比例，$t=\min(p,1-p)$。一转折点沿 $\nu$ 的分量绝对值为 $\sin P/(\sqrt2\beta)$，所以球面插值给出一转份额 $\sin^2(2Pt)/(2\beta^2)$。两转路的外腿在距端点角长 $\ell$ 处的法向分量绝对值为 $\cos w\sin\ell/\beta$，中腿在距其中点有向角 $\theta$ 处则为 $\sin e\cos\theta/\beta$。两路最大份额分别为 $M_1=\sin^2P/(2\beta^2)$ 和 $M_2=\sin^2e/\beta^2$，都小于 $1/2$，因此取较小端口保留了上述平方份额。[几何构造与双侧门计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344856459)

### 一个阈值位何时可以全为零？ {#ou-waist-radial-bit-erasure}

**MODEL / ARGUED.** 由 [@thm-ou-ch03-imported-rh]，非平凡零点位于临界线上。固定 $H\ge10^{12}$，从 $H<\gamma\le2H$ 的正纵坐标按解析重数等权抽一次，名义曝光比例为 $s=\gamma/H-1$。两路共用一只预先选定的快门时钟 $\phi$，即固定 $0,1$ 的严格递增连续双射，满足 $\|\phi-\mathrm{id}\|_\infty\le r$。在 $\phi(s)$ 处读取上述原始份额，允许闭加性误差半径 $\delta=10^{-3}$。报告只留共同端点、历时和一位读数。读数严格超过 $M_2+\delta$ 时记 $1$，因此两转路总记 $0$。由于 $M_2+2\delta<M_1$，一转路在开窗 $(L_-,L_+)=(1/2-\lambda,1/2+\lambda)$ 内必记 $1$，其中

$$
\lambda=\frac12-\frac{\arcsin\sqrt{2\sin^2e+4\beta^2\delta}}{2P}.
$$

恒取误差 $-\delta$ 时，两个窗沿也都记 $0$。若 $0\le r<\lambda$，名义比例在 $(L_-+r,L_+-r)$ 内的触发必留在开窗。通过 $(0,0),(L_-+r,L_-),(L_+-r,L_+),(1,1)$ 的分段线性时钟恰以该缩窄区间为开窗原像。配上 $-\delta$，最小报一比例便等于满足 $|\gamma/H-3/2|<\lambda-r$ 的重数占全窗重数之比。

记 $D_H$ 为中点到最近名义时刻的距离，可将 $0,1$ 一并纳入名义时刻集合。最小全零预算恰为 $\max(0,\lambda-D_H)$。低于此预算时，离中点最近的触发仍必报一。为达到等号，将夹住中点的相邻时刻 $s_L\le1/2<s_R$ 分别送到 $\min(s_L,L_-)$ 和 $\max(s_R,L_+)$，保留首尾并分段线性插值。若触发恰在中点，取它为 $s_L$。全程最大位移为 $\max(0,s_L-L_-,L_+-s_R)$，窗内已无触发。两路在误差 $-\delta$ 下留下完全相同的记录。

**NUM.** 记 $N(u)$ 为截至 $u$ 的正纵坐标个数，按重数计。设 $M(u)=u(\log(u/(2\pi))-1)/(2\pi)$、$B(u)=0.1038\log u+0.2573\log\log u+9.3675$。由显式计数界 $|N(u)-M(u)|\le B(u)$，归一化后的窗内分布函数与归一化主项相差至多 $b_H=2B(2H)/(M(2H)-M(H))$，左极限也满足此界。主项在 $\gamma/H$ 坐标中的归一化密度至少为 $49/50$。所以中点周围的空开窗给出 $D_H\le 50b_H/49$，半宽 $\lambda-r$ 的开窗质量至少为 $(49/25)(\lambda-r)-2b_H$。代入得 $0.27819292<\lambda<0.27819294$，且在所有 $H\ge10^{12}$ 时 $D_H<10^{-11}$。取 $r=1/4$，缩窄开窗的重数占比大于 $5.525\%$。独立有放回抽取 $100$ 次，全漏的概率至多为 $(1-0.05525)^{100}<0.004$，即使份额误差相关也成立。[显式零点计数界](https://doi.org/10.1016/j.jnt.2021.06.032) · [开窗质量与严格阈值计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344856459)

### 五次曝光解除配对后还能辨别转弯数吗？ {#ou-waist-radial-unpaired-five-shutters}

**MODEL / ARGUED.** 沿用同一个径向读头。这次用各自的峰值 $M_1,M_2$ 归一化份额。设 $a=e/(2P)$、$q=\cos^2w$，折叠时刻 $t$ 上的两个归一化份额是

$$
\begin{aligned}
F_1(t)&=\sin^2(2Pt)/\sin^2P,\\
F_2(t)&=\begin{cases}
26q\sin^2(2Pt),&0\le t\le a,\\
\cos^2(P-2Pt),&a\le t\le1/2.
\end{cases}
\end{aligned}
$$

固定 $H=10^{12}$、$\eta=8/H$，从名义相位 $s$ 的五个区间 $(0,\eta]$、$(a,a+\eta]$、$(1/2-\eta,1/2]$、$(1-a-\eta,1-a]$、$(1-\eta,1]$ 按解析重数各选一枚零点，两路共用这五枚。每窗的高度宽度为 $8$。在 $[H,2H]$，计数主项的导数大于 $4$，两端的余项绝对值各小于 $16$，故每窗都有零点。以下各界对窗内的任意选点成立。[显式零点计数界](https://doi.org/10.1016/j.jnt.2021.06.032)

两转路在 $p=s$ 曝光，一转路在 $p=\phi(s)$ 曝光，其中 $\phi$ 是固定 $0,1/2,1$ 的递增 $8$-Lipschitz 同胚，位移满足 $\|\phi-\mathrm{id}\|_\infty\le R$。归一化份额的误差半径为 $\delta=0.001$，时间戳的误差半径为 $J$，以总航时 $T$ 为单位。两种误差都可相关。各行程的份额和时间戳可各经一个未知的正仿射响应，响应在该行程内固定，误差界以响应前的单位计。擦去纵标和份额与时间戳的配对。用报告份额的极值 $m,M$ 计算达到 $m+Q(M-m)$ 的项数，其中 $Q=q-2\delta-60\eta^2$。再将五个时间戳独立排序为 $z_1\le\cdots\le z_5$，取比值 $(z_4-z_2)/(z_5-z_1)$。这两个统计量在相应的正仿射变换下不变。

在响应前的单位中，两转路的三个内部理想份额至少为 $q$，最小报告和最大报告分别至多为 $60\eta^2+\delta$ 和 $1+\delta$，故门槛至多为 $q-\delta$。两路的中窗报告都至少为 $1-32\eta-\delta$，因为中点固定且 $F_1'<4$，$F_2$ 在中窗使用余弦分支。结合 $m\ge-\delta$，达到门槛的理想份额至少为 $(1-32\eta)Q-2\delta$。这一界排除两路的两个外端曝光，一转路在外端的理想份额至多为 $32\eta$，两转路则至多为 $60\eta^2$。因此两转路恰有三项达标。一转路若也有三项，三个内部曝光的折叠相位都至少为 $v_-=F_1^{-1}((1-32\eta)Q-2\delta)$，故左内部窗要求 $R\ge v_--a-\eta$。

一转路在计时扰动前的全跨度至少为 $L=1-16\eta$，第二到第四项的跨度至多为 $W_1=1-2v_-$。两转路的相应全跨度至多为 $1$，第二到第四项的跨度至少为 $W_2=1-2a-2\eta$。即使扰动改变时刻次序，第 $k$ 个次序统计量也只改变至多 $J$。其无扰动值加 $J$ 仍界住至少 $k$ 项，减 $J$ 后仍有至少 $6-k$ 项在其上方。因此在 $2J<\min(L,W_2)$ 时，一转路的排序跨度比至多为 $(W_1+2J)/(L-2J)$，两转路至少为 $(W_2-2J)/(1+2J)$。例如五个名义时刻 $(0,1/8,1/2,7/8,1)$ 可在半径 $3/32$ 内变为 $(3,1,16,31,29)/32$。按内部三项和外部两项的标签分组，跨度比为 $15/13$，独立排序所得的比值为 $13/15$。

**NUM.** 当 $J\le0.10307395098$ 时，若高份额计数为三，一转路的排序跨度比至多为 $0.405309986882251$，两转路至少为 $0.405309986918121$，取 $0.40530998690$ 即可分开。计数偏离三时判为一转。若 $R\le0.28970170544$，仅靠计数便能判别。

可用有理数复算这道窄间隙。先以 $1.41421356237309504880168$ 与 $1.41421356237309504880170$ 夹住 $\sqrt2$。用 $\arctan$ 的前 40、41 项交错和分别给下、上界，将角度区间向外舍入到 $10^{-22}$。在 $[0,\pi/2]$ 用正弦的前 12、13 项交错和分别作下、上界。由 $F_1$ 单调，分别在区间两端代回可得 $0.1524941538296365<a<0.1524941538296366$、$0.44219585928442<v_-<0.44219585928444$ 和 $0.44219585934829<v<0.44219585934830$。给 $W_1$ 取 $v_-$ 的下端，给 $W_2$ 取 $a$ 的上端，代入上式进行有理数交叉相乘，就得到所列严格分离。[有理区间与共同报告计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353348737)

稍放宽预算即可构造共同的完整记录。令 $v=F_1^{-1}(q-4\delta)$，在前半程取 $\phi(t)=\max(t,F_1^{-1}(\max(0,F_2(t)-4\delta)))$，后半程关于中点反射。外腿上逆函数复合的活跃分支斜率介于 $1$ 与 $8$ 之间，中腿上的斜率至多为 $0.61$，所以该快门满足保序和 Lipschitz 条件，最大位移为 $v-a$。此时两转份额减去一转份额在 $[0,4\delta]$ 内。将两转份额的响应平移 $-2\delta$，取两条响应曲线的逐点中值，双方各只需至多 $\delta$ 的误差。

取 $g=(1-v)/(1-a)$，让两路的无扰动时间戳分别为 $y_1=\phi(s)-1/2$ 与 $y_2=g(s-1/2)$。差值在前半程的极值出现在 $0,a$，分别为 $-(1-g)/2,(1-g)/2$，后半程反号。共同时间戳 $(g y_1+y_2)/(1+g)$ 所需的响应前误差至多为 $(v-a)/(2(2-a-v))$。于是 $R=0.28970170552$、$J=0.10307395103$ 已容许两路逐项同报，即使保留完整配对和纵标也一样。对理想参考相位 $0,a,1/2,1-a,1$，在判别界中取 $\eta=0$，可知同报必须满足 $R\ge v-a$ 与 $J\ge(v-a)/(2(2-a-v))$，共同记录同时达到这两个下界。实际零点窗的精确临界值夹在判别保证与共同记录所给的界之间。[配对版本与共同记录构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353348737)

## 双高度素数钟的曝光设计

带标签的四射线读数用来比较腰面路线的两根末端指针。固定组与旋转组的横向长度平方分别为 $u$ 与 $v$，两根指针的投影矩阵之差的 Frobenius 范数平方为 $2s^2$，其中 $s=6840/32761$。六只钟分别使用素数 $2,3,5,7,11,13$。 [射线几何与归一化增益](appendix-g-finite-clock-calibration.md#ou-two-height-prime-intensity)

<a id="ou-two-height-exposure-weights"></a>

**两高度的曝光不等时，哪只钟仍然领先？** `ARGUED` 沿用带标签的四射线阵列与同一安装下的比较。记前两个正零点纵标为 $\gamma_1,\gamma_2$，标准间距为 $D_0=\gamma_2-\gamma_1$。六只钟共用实际高度 $a,b$，记 $D=b-a$。给钟 $p$ 的两个高度分配权重 $w_p,1-w_p$，两组及组内曝光仍相等。第四谐波的两项相加给出

$$
|\nu_p|^2=1-4w_p(1-w_p)S_p(D),\qquad S_p(D)=\sin^2(2D\log p).
$$

统一平方增益 $(1-|\nu_p|)/8$ 随乘积 $4w_p(1-w_p)S_p(D)$ 严格递增。指定的两根指针在赤道设计下只多出固定组的常数项，因而两种比较给出同样的排名。各钟采用同一个 $0<w<1$ 时，给定间距上的排名完全保留。若 $w=0$ 或 $1$，每只钟都只见一个高度，时钟项同时归零。

`CERT` 若每只钟可独立取 $|w_p-1/2|\le\eta$，其中 $0\le\eta\le1/2$，则钟 $11$ 在权重区间端点最弱，竞争者在等曝光时最强。在 $D_0$ 处钟 $7$ 是最强的竞争者。因此 $11$ 对所有允许权重唯一领先的条件为 $(1-4\eta^2)S_{11}(D_0)>S_7(D_0)$，即 $\eta<r(D_0)$，其中

$$
r(D)=\tfrac12\sqrt{1-S_7(D)/S_{11}(D)},\qquad r(D_0)\approx0.045360708.
$$

在等号处取 $w_{11}=1/2+r(D_0)$、$w_7=1/2$，两钟恰好打平。更大的误差半径允许 $7$ 反超 $11$。若两个高度还可各偏离真值 $0.005$，则共同间距落在 $[D_0-0.01,D_0+0.01]$。在这个区间内，$11$ 保持等曝光首位，$7$ 仍是最强的竞争者，且 $S_7/S_{11}$ 严格递减。锐半径因此为 $r(D_0-0.01)\approx0.030763532$。取 $a=\gamma_1+0.005$、$b=\gamma_2-0.005$，再让 $11$ 取这一间距的端点权重、$7$ 保持等曝光，两钟恰好打平。这里限制的是曝光比例和高度的误差，射线标定中的加权欧氏半径则约束原始强度误差。[等曝光的间距证书](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389119850) · [权重阈值与覆盖全区间的 32 个 Arb 区间](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389433954) · [权重阈值区间代码的固定版本](https://github.com/the-omega-institute/trureturing-books/blob/8619709aecd330cef470e3327aaa768146062518/books/omega-unification/zh/appendix-g-fixed-clock-shutters.md#ou-two-height-exposure-weight-arb)

<a id="ou-two-height-exposure-weight-arb"></a>

**两个曝光权重半径的区间复算。** 以下用 python-flint 的 192 位 Arb 球区间计算前两个正纵标。32 个闭区间覆盖允许的高度差。在每个区间上比较六只钟的强度，并检查 $S_7/S_{11}$ 的导数分子为负。末两行分别给出实测高度差及允许的左端点处的半径。

```python
from flint import acb, arb, ctx

ctx.prec = 192
primes = (2, 3, 5, 7, 11, 13)
first, second = acb.zeta_zeros(1, 2)
gap = second.imag - first.imag
frequency = {p: 2 * arb(p).log() for p in primes}


def strength(p, d):
    return (frequency[p] * d).sin() ** 2


def slope(p, d):
    return frequency[p] * (2 * frequency[p] * d).sin()


def radius(d):
    return (1 - strength(7, d) / strength(11, d)).sqrt() / 2


for index in range(32):
    center = gap + arb(2 * index + 1 - 32) / 3200
    cell = center + arb(0, arb(1) / 3200)
    assert strength(11, cell) > strength(7, cell)
    assert all(strength(7, cell) > strength(p, cell)
               for p in primes if p not in (7, 11))
    numerator = slope(7, cell) * strength(11, cell) - strength(7, cell) * slope(11, cell)
    assert numerator < 0

for d in (gap, gap - arb(1) / 100):
    print(radius(d).str(27))
```

<a id="ou-two-height-exposure-allocation"></a>

**高度误差较大时，怎样在读数前分配曝光？** `MODEL / ARGUED` 现在 $|a-\gamma_1|,|b-\gamma_2|\le1/5$，六只钟仍共用这一对实际高度。读高度前选定配额 $\lambda_p\ge0$、$\sum_p\lambda_p=1$，每只钟内两高度等曝光。比较同一安装下的两根指定指针，保留素数、高度、组与射线标签，对强度差先平方再按曝光求和。各钟方位独立时，每只钟的最坏方位可同时实现。对各钟方位取最小后，归一化均方读数差为 $u^2s^2/4+v^2F$，其中

$$
F=\sum_p\lambda_p\frac{1-|\cos(2D\log p)|}{8},\qquad |D-D_0|\le 2/5.
$$

`CERT` 对每个素数，取最接近 $2D_0\log p/\pi$ 的整数 $k$，间距 $D=k\pi/(2\log p)$ 在允许区间内，且恰使该钟的时钟项为零。只用一只钟时，旋转组在这个间距上的贡献恰为零。若 $u>0$，固定组仍能分辨两根指针。先选连续配额再对间距取最小，最佳时钟项保证落在 $(0.03240013833,0.03240013834)$。按 $2,3,5,7,11,13$ 的顺序，配额 $(0,0.18934906477122,0.38615841660452,0.33785240277245,0,0.08664011585181)$ 给出下界。向外舍入的区间运算覆盖 66 个闭区间，必要时用固定余弦符号区间上的凸性取切线下界。上界来自两个允许间距上的加权平均，该平均逐钟都低于上端点，故任何配额的最坏值也低于上端点。[连续配额的区间证书](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389463439)

`CERT` 若入选的钟各用一个等曝光块，六只钟给出 $63$ 个非空菜单。唯一最优菜单是 $\{3,5,7,13\}$，每钟分得四分之一，最坏时钟项落在 $(0.02874892758,0.02874892759)$。下界覆盖 37 个闭区间，其余 $62$ 个菜单各有一个允许的有理间距偏移，使其值低于 $0.025918$。每钟有两个高度、每高度两组各四条射线，四钟共需每条路线 $64$ 个带标签的标量强度读数。[等曝光块的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389677782)

`ARGUED` 若各钟共用一个未知方位，全部四次谐波一起转动。先将复相位加权相加，再对这个方位取最小，时钟项为 $(1-|M|)/8$，其中

$$
M=\sum_p\frac{\lambda_p}{2}\bigl(e^{4ia\log p}+e^{4ib\log p}\bigr).
$$

复相位可以相消，使 $|M|$ 小于各钟模长的加权和。素数之间的相对相位取决于两个绝对高度，因此此时要在整个高度误差方形上取最坏值。`CERT` 最佳连续配额的保证落在 $(0.12016313,0.12016315)$。同一素数顺序下，配额 $(0.24796724,0.35690844,0.09734771,0.20235850,0,0.09541811)$ 给出下界。证书用矩形区间包围该配额的 $|M|^2$，并在四个允许高度对上取五项加权投影，给出适用于所有配额的上界。高度误差对 $(1/5,1/5)$ 用了两个不同的单位投影方向。三个区间都量的是这两根指针的归一化时钟项。要得到完整的均方读数差，须将时钟项乘以 $v^2$、加上固定项 $u^2s^2/4$，再乘回 $2s^2$。[共用方位的矩形包围与投影证书](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389590743)

## 对极热桥的观察窗与路径长度

先固定一组快门比较弧对的端点，再让同一观察窗记录连接对极点的随机路径。后者的读数取决于沿途取样的时刻。

<a id="mirror-arc-antipodal-heat-bridge-observer-window"></a>

**从南极到北极按全路径积分，若在中途打开一道观察窗，有多少路径会经过？** `MODEL` 选取可严格归一化的欧氏时间模型。在单位圆球上令 $K_t$ 为 $\partial_t K=\Delta K$ 的热核，按球面面积积分为一，令扩散从极点 $p$ 出发，经过 $2t$ 到达 $-p$。记中途点为 $z$、到 $p$ 的角距为 $\theta$、方位为 $\phi$。这是一种布朗桥。对任一中点窗口 $E$，它的通过概率是

$$
\frac{\int_E K_t(p,z)K_t(z,-p)\,dS_z}{K_{2t}(p,-p)} .
$$

取 $E=S^2$ 时热半群的拼接律使读数恰为一。它指定了中点测度和两段的权，对每个正时间都成立。扩散时间在这个模型中是外部参数。[球面割迹附近的热核与布朗桥](https://arxiv.org/abs/math/0605700)

`ARGUED` 两个核都只依赖 $\theta$，所以 $\phi$ 对任意 $t>0$ 都均匀，且与 $\theta$ 独立。保留张角 $a$ 的方位窗会精确收到 $a/(2\pi)$。赤道本身面积为零，有限时间里精确落在两条正交半径对应的赤道中点的概率为零。随着 $t\downarrow0$，经向偏差 $(\theta-\pi/2)/\sqrt t$ 却依分布趋于标准正态。因而若同时要求 $|\theta-\pi/2|\le b\sqrt t$，所留概率趋于 $(a/2\pi)\operatorname{erf}(b/\sqrt2)$（$0\le a\le2\pi,\ b\ge0$）。

具体地，在赤道的固定小邻域，两段弧均远离各自的割点，单段核的主项是 $(4\pi t)^{-1}\exp(-r^2/(4t))\sqrt{r/\sin r}$，误差为一致的相对 $O(t)$。两段取 $r=\theta,\pi-\theta$，再乘面积元 $\sin\theta\,d\theta\,d\phi$。所得主要密度正比于

$$
\sqrt{\theta(\pi-\theta)}\,e^{-\pi^2/(8t)}
\exp\!\left(-\frac{(\theta-\pi/2)^2}{2t}\right)d\theta\,d\phi .
$$

邻域外的两段距离平方和严格大于 $\pi^2/2$，紧球面上的一致短时热核对数估计使这部分指数衰减更快。归一化得到上述正态极限。保留两核的 $(4\pi t)^{-2}$、方位积分 $2\pi$ 以及纬向高斯积分，换成总时间 $s=2t$，还可读出 $K_s(p,-p)\sim(\sqrt\pi/4)s^{-3/2}e^{-\pi^2/(4s)}$。等长的最短经线填满全部方位，有限时间的概率还涵盖偏离经线的路线。若要把这项概率换成实时间相干振幅，还须另给相位动力学与观测规则。

<a id="mirror-arc-heat-bridge-hopf-window-moments"></a>

**从一极走到对极，哪一部分旋子相位能穿过观察窗？** `MODEL` 在[球面热桥](#mirror-arc-antipodal-heat-bridge-observer-window)上放入 §38.18 的霍普夫几何。取单位旋子 $(z_1,z_2)\in S^3$，球面坐标取 $x+iy=2\bar z_1z_2,\ z=|z_1|^2-|z_2|^2$。北极起始旋子为 $(1,0)$，南极参考旋子为 $(0,1)$。按标准联络 $\operatorname{Im}(\bar z_1\,dz_1+\bar z_2\,dz_2)=0$ 水平提升整条路径，对扩散路径用 Stratonovich 微分。终端旋子写成 $(0,U)$，$|U|=1$。中点的极距与方位记为 $\theta,\phi$，正时间里中点恰落在极点的概率为零。[布朗运动的水平提升与霍普夫纤维化](https://arxiv.org/abs/1602.06470)

`ARGUED` 绕极轴旋转 $\alpha$ 在旋子上可取为 $(z_1,z_2)\mapsto(z_1,e^{i\alpha}z_2)$。它固定初值、保持联络和桥的分布，同时把 $(\phi,U)$ 送到 $(\phi+\alpha,e^{i\alpha}U)$。因此 $U$ 在单位圆上均匀。写 $D=Ue^{-i\phi}$，则 $(D,\theta)$ 在这族旋转下不变。对旋转角作均匀平均，$\phi$ 与 $(D,\theta)$ 独立。任取纬度窗 $B$、方位窗 $W$ 及整数 $m$，便得到精确的观测式

$$
\mathbb E[U^m\mathbf{1}_{\theta\in B}\mathbf{1}_{\phi\in W}]
=\mathbb E[D^m\mathbf{1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
$$

全方位观测消去每个 $m\ne0$ 的平均值。接受概率为正时，改取关于零对称的半圆窗，条件一阶矩等于 $(2/\pi)\mathbb E[D\mid\theta\in B]$；对四分之一圈旋转不变的方位窗只保留 $4\mid m$ 的谐波。用光滑经线校准时，水平提升是 $(\cos(s/2),e^{i\phi}\sin(s/2))$，其中 $s$ 是距北极的弧长。同一条经线在赤道分为两段，读数仍为 $D=1$。随机桥的 $\mathbb E[D^m\mid\theta\in B]$ 还取决于两段路上的输运。这个模型给出可复算的几何相位窗因子，物理探测器若要读出它还需约定相位基准。

<a id="mirror-arc-heat-bridge-rational-window-numbers"></a>

**若观察窗可用有理坐标直接划定，有限扩散时间的读数离高斯近似多远？** `MODEL` 令[对极热桥](#mirror-arc-antipodal-heat-bridge-observer-window)的每段时间为 $t$，开窗条件为 $|p\cdot z|\le h$，保留全部方位。取 $t=1/k^2,\ h=1/k$。在坐标 $x=p\cdot z$ 上这是有理阈值；它对应的角半宽为 $\arcsin h$。

`ARGUED` 记 $F_t(x)=\sum_{\ell\ge0}(2\ell+1)e^{-t\ell(\ell+1)}P_\ell(x)$，$P_\ell$ 是勒让德多项式。由两核拼接和 $dS=d\phi\,dx$，窗口概率为

$$
\Pr_t(|p\cdot z|\le h)=\frac{\int_{-h}^{h}F_t(x)F_t(-x)\,dx}{2F_{2t}(-1)}.
$$

下面的四个读数各自舍入到最近的八位小数。

| $k$ | 2 | 4 | 8 | 12 |
| --- | ---: | ---: | ---: | ---: |
| 窗口概率 | 0.73238011 | 0.69413530 | 0.68549881 | 0.68393392 |

可在 400 位球运算中按勒让德三项递推构造有限多项式 $S_L$，在 $\pm h$ 对乘积原函数求差。四列截断次数依次取 $45,45,128,288$。因 $|P_\ell|\le1$，令 $r=(2L+5)e^{-2t(L+2)}/(2L+3)<1$，则尾界为 $R=(2L+3)e^{-t(L+1)(L+2)}/(1-r)$。设 $M$ 为前 $L+1$ 项正系数之和，分子误差至多为 $2hR(2M+R)$；分母在 $2t$ 用同法估计并乘二。

以 $b>0$ 固定，取 $h=b\sqrt t$，令 $\varphi$ 为标准正态密度。还可算出首个偏差：

$$
\Pr_t(|p\cdot z|\le b\sqrt t)
=\operatorname{erf}(b/\sqrt2)+2b\varphi(b)\left(\frac{b^2}{6}+\frac2{\pi^2}\right)t+O_b(t^2).
$$

事实上，归一化纬度 $s=(\theta-\pi/2)/\sqrt t$ 的密度含有因子 $\sqrt{\theta(\pi-\theta)}=(\pi/2)(1-2ts^2/\pi^2+O(t^2s^4))$。单段热核的下一项系数在赤道邻域光滑，两段系数之和关于赤道对称，其常数部分除以总质量时抵消，变化部分只从 $t^2s^2$ 起算。归一化后的一阶相对密度修正为 $2(1-s^2)t/\pi^2$；高斯尾和热核在赤道外的指数界允许逐项积分。带宽的端点另给出 $\arcsin(b\sqrt t)/\sqrt t=b+b^3t/6+O_b(t^2)$，两项合起来便得上式。

<a id="mirror-arc-heat-bridge-linear-sum-condition"></a>

**同一个[对极点热传播读数](#mirror-arc-antipodal-heat-bridge-observer-window)，换用不同的线性展开会放大多少计算误差？** `MODEL` 取总扩散时间 $s>0$。对一个绝对收敛且和非零的实级数 $\sum_j a_j$，假设每一项有独立可选、相对幅度至多 $\epsilon$ 的误差。最坏相对输出误差恰为 $\epsilon\sum_j|a_j|/|\sum_j a_j|$，选取误差使各项的加性改动同号即可取等。这刻画计算中逐项舍入或标定误差。物理制备若使各项误差相关，需要采用相应的误差模型。

`ARGUED` 球谐给出的反极点热核与它的泊松对偶展开为

$$
\begin{aligned}
K_s(p,-p)&=\frac1{4\pi}\sum_{\ell\ge0}(2\ell+1)(-1)^\ell e^{-s\ell(\ell+1)}\\
&=\frac{\sqrt\pi\,e^{s/4}}{4s^{3/2}}
  \sum_{j\ge0}(-1)^j(2j+1)e^{-(2j+1)^2\pi^2/(4s)} .
\end{aligned}
$$

第一式使用球谐重数 $2\ell+1$ 与对径奇偶性。为核对第二式，对半整格定义 $\Theta(t)=\sum_{n\in\mathbb Z}e^{-s(n+1/2)^2}e^{i(n+1/2)t}$。左边谱和等于 $-e^{s/4}\Theta'(\pi)/(4\pi)$。泊松求和给出 $\Theta(t)=\sqrt{\pi/s}\sum_{k\in\mathbb Z}(-1)^k e^{-(t-2\pi k)^2/(4s)}$。在 $\pi$ 求导，令 $k=-j$ 与 $k=1+j$ 配对，就得到第二行。两式在所有 $s>0$ 计算同一个数。

在第一式把各项取绝对值就得到同点热核 $K_s(p,p)\sim1/(4\pi s)$。因此短时逐项误差的放大倍数为

$$
\frac{K_s(p,p)}{K_s(p,-p)}\sim\frac{\sqrt s}{\pi^{3/2}}e^{\pi^2/(4s)} .
$$

在第二式去掉公共前因子后，第二项的模只占首项的 $3e^{-2\pi^2/s}$，后面从 $5e^{-6\pi^2/s}$ 开始。该展开的放大倍数因而为 $1+6e^{-2\pi^2/s}+O(e^{-4\pi^2/s})$，这里把公共因子视为准确。取 $s=1/5$，热核约为 $0.0000228450053$，第一种逐项读数的放大倍数约为 $18626$。传播时间、端点和核完全相同，误差的区别来自仪器独立扰动的是哪些项。

<a id="mirror-arc-heat-bridge-tilted-endpoint-window"></a>

**对极点附近，两条不同经线要到什么尺度才开始给出不同的路径权重？** `MODEL` 在[球面热桥实验](#mirror-arc-antipodal-heat-bridge-observer-window)中把起点固定在北极 $p$。终点从南极沿 $\phi=0$ 的经线向北偏移角度 $\delta=\kappa t$，$\kappa\ge0$ 固定，两段扩散时间仍各为 $t$。中点 $z$ 沿用以北极为参照的 $\theta,\phi$，此处实际改变了终点位置。保持两极不动、只转动方位刻度，会保持原有的均匀方位概率。

`ARGUED` 当 $t\downarrow0$ 时，中点变量 $s=(\theta-\pi/2)/\sqrt t$ 与 $\phi$ 联合趋于两个独立变量。$s$ 为标准正态，$\phi$ 在 $[0,2\pi)$ 上的密度为

$$
\frac{\exp(h\cos\phi)}{\int_0^{2\pi}\exp(h\cos v)\,dv},\qquad h=\pi\kappa/4.
$$

为推导此式，第二段角长 $r$ 满足 $\cos r=-\cos\theta\cos\delta+\sin\theta\sin\delta\cos\phi$。在赤道固定小邻域，$r=\pi-\theta-\delta\cos\phi+O(\delta^2)$，误差对 $\theta,\phi$ 一致。与对极实验相比，两段核乘积的指数多出 $(\pi-\theta)\delta\cos\phi/(2t)+O(\delta^2/t)$；面积和两段的局部体积因子之比趋于一。代入 $\theta=\pi/2+\sqrt t\,s$，在有界的 $s$ 上便得到 $h\cos\phi$。在整个赤道邻域内，指数变化一致有界，故原实验的高斯尾界仍可用于积分。邻域外的作用量间隙在小偏移下仍为正。归一化即得所称联合分布。

对等宽且很窄的正向与背向方位窗，先取此短时极限再将窗宽缩至零，则两窗口概率之比趋于 $e^{2h}$。例如取 $\delta=(2\log3/\pi)t$，比值为三，而纬向波动尺度仍是 $\sqrt t$。它给出两个可分开读的尺度：终点改动 $O(t)$ 已能显著改变方位权重，热桥中点离开赤道的典型角距是 $O(\sqrt t)$。

<a id="mirror-arc-heat-bridge-mesh-clock-and-length"></a>

**总时长相同，把每一段再从中间切开时，路径的长度会读成多少？** `MODEL` 在[两极间的热桥](#mirror-arc-antipodal-heat-bridge-observer-window)上固定总扩散时间 $T$，取 $N=2^k$ 个等时段，$\delta=T/N$。在相邻记录点间测三维弦长 $d_j=|X_{j\delta}-X_{(j-1)\delta}|$，记 $L_N=\sum_j d_j$ 和 $V_N=\sum_j d_j^2$。单位球上生成元取 $\Delta$。按热半群逐次拼接时，所有分割给出同一端点核。

`ARGUED` 这两个量沿二分细化几乎必然满足

$$
\frac{L_N}{\sqrt N}\longrightarrow\sqrt{\pi T},\qquad V_N\longrightarrow4T .
$$

先看不固定终点的球面扩散。由球面对称性，每步弦长的条件分布与步前位置无关，因而相同时间步的标量弦长独立同分布。令 $D$ 为一步弦长，$z=1-D^2/2$。一、二阶球谐热衰减给出 $\mathbb Ez=e^{-2\delta}$ 及 $\mathbb Ez^2=(1+2e^{-6\delta})/3$。于是 $\mathbb ED^2=4\delta+O(\delta^2)$、$\mathbb ED^4=O(\delta^2)$。小时间切平面高斯极限的两个坐标各有方差 $2$（位移除以 $\sqrt\delta$），故 $\mathbb ED/\sqrt\delta\to\sqrt\pi$，由二阶矩界可取均值。两个和按上式归一化后方差均为 $O_T(1/N)$；沿 $N=2^k$ 应用切比雪夫不等式和 Borel–Cantelli 即得极限。桥的前半段对从首极出发的扩散绝对连续，后半段反向时对从末极出发的扩散同样如此，将两段相加即可。[球面布朗运动的投影与扩散方程](https://arxiv.org/abs/1806.00266)

作为同一时长的校准，匀速经线有 $d_j=2\sin(\pi/(2N))$，给出 $L_N\to\pi,\ V_N\to0$。热桥的曲线长几乎必然无穷，平方位移和却有固定读数 $4T$。因此，在这个紧致模型上，“一次传播等于经中点积分后拼接两次传播”确有精确含义；比较几何长度或物理钟速需要另行指定测量量。

<a id="固定快门的分离损失"></a>

<a id="固定时刻的快门观测与扩散桥"></a>

固定观测时刻，依次比较穿过窗口的概率、沿途输运的相位和返回标架的定向。三种实验各自记录一个可读量。

## 中点与双窗口的通过概率

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**在同一路径上连续打开两道八分体方位窗，第二次切割仍像一次独立抽样吗？** `MODEL` 在[对极热桥](#mirror-arc-antipodal-heat-bridge-observer-window)中取起点为北极、终点为南极，令总扩散时间为 $T$，生成元为 $\Delta$，在预设时刻 $\lambda T,\mu T$ 取样，$0<\lambda<\mu<1$。以北极为原点，两次读数为 $(\theta_1,\phi_1),(\theta_2,\phi_2)$。取 $x=0$ 和 $y=0$ 两道经面，接受 $x,y$ 同为正的方位，容许 $z$ 任一符号。这样构成宽 $\pi/2$ 的共同窗。[§30.7 的三道切面](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46)热半群给出中间两点的联合密度，正比于三段热核的乘积。整体绕极轴的转动使 $\phi_1$ 精确均匀，且与两极距及相对方位 $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$ 独立。

`ARGUED` 写 $a=\pi\lambda,\ b=\pi\mu$。当 $T\downarrow0$，两点集中到同一匀速极间经线，分别在极距 $a,b$ 附近。具体地，把 $\theta_1-a,\theta_2-b,\Delta\phi$ 均除以 $\sqrt T$，所得极限是中心高斯。前两个读数在 $u,v\in\{\lambda,\mu\}$ 的协方差为 $2(\min(u,v)-uv)$；第三个与前两个独立，方差为

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

为核对常数，中段距离 $r$ 满足 $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$。故 $r^2$ 中相对角的二阶系数为 $(b-a)\sin a\sin b/\sin(b-a)$。乘以中段指数系数 $1/[4T(\mu-\lambda)]$ 即得所列方差。极距偏差写成 $\sqrt T\,x,\sqrt T\,y$ 时，三段能量合计的二次项为 $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$，也给出上述协方差。三段短弧均避开割迹，热核前因子在管状邻域光滑；偏离极小经线族的闭集有正能隙，从而这些局部展开决定归一化后的极限。

例如取 $\lambda=1/3,\ \mu=2/3$，缩放后的相对方位 $\Delta\phi/\sqrt T$ 的极限方差为 $4/(\pi\sqrt3)$。两窗都接受同一四分之一方位时，两次都通过的概率趋于 $1/4$。若两次分别在独立制备的热桥上读取，则乘积概率对任意 $T>0$ 都是 $1/16$。这个实验读出的是两次切割之间保留的路径方位记忆。

## 固定时刻的霍普夫相位

<a id="mirror-arc-heat-bridge-hopf-equator-charge"></a>

**在赤道给定中点方位后，从一极到赤道、再从赤道到对极，随机输运保留多少旋子相位？** `MODEL` 沿用[南北极的霍普夫输运](#mirror-arc-heat-bridge-hopf-window-moments)。令 $F_m(t,\theta)$ 为给定中点时相对经线相位 $D$ 的 $m$ 阶矩，条件值取热核密度给出的连续版本，$0<\theta<\pi$。两段各用扩散时间 $t$，生成元为单位球上的 $\Delta$。北极经线截面的联络为 $A_N=\sin^2(\theta/2)\,d\phi$。将水平热算子限制到纤维频率 $m$，在从北极出发的轴对称核上得到径向算子

$$
L_m=\partial_\theta^2+\cot\theta\,\partial_\theta-\frac{m^2}{4}\tan^2(\theta/2).
$$

记 $k_m(t,r)$ 为这个算子从北极发出的面积热核，$k_0$ 为普通球面热核。在南极规中反向读出第二段，势相同，距离为 $\pi-\theta$。中点规变换的经线因子已由 $D=Ue^{-i\phi}$ 扣除。两段给定中点后独立，且径向核为实数，所以

$$
F_m(t,\theta)=
\frac{k_m(t,\theta) k_m(t,\pi-\theta)}{k_0(t,\theta)k_0(t,\pi-\theta)}.
$$

Feynman–Kac 公式把每段核比写成沿桥的正权平均，权等于杀灭势积分的负指数。$m\ne0$ 时每段在正时间都给出严格介于零与一的因子。

`ARGUED` 从一极到赤道的最短弧唯一。热核输运展开中，核比的一阶损失等于 $t$ 乘以沿匀速短弧的平均势。一般极距 $r<\pi$ 时，这个平均是 $\frac{m^2}{4}\int_0^1\tan^2(ur/2)\,du=\frac{m^2}{4}(2\tan(r/2)/r-1)$。取 $r=\pi/2$ 并拼接两段，得到固定 $m$ 下

$$
F_m(t,\pi/2)=1-\frac{m^2}{2}\left(\frac4\pi-1\right)t+O_m(t^2).
$$

可从磁单极球谐谱复算。令 $a=|m|$，从北极的第 $n$ 项为

$$
\frac{2n+a+1}{4\pi}e^{-t[n(n+a+1)+a/2]}\cos^a(r/2)P_n^{(0,a)}(\cos r),
$$

其中 $P_n^{(0,a)}(1)=1$。在 $t=1/16$，赤道一、二阶矩分别约为 $0.99091274546$、$0.96415585159$。对同一对极点、赤道中点和两段时长，用光滑匀速经线制备则 $D=1$，故两阶矩都等于一。在模型中，任一阶矩的系综平均都可以区分两种制备。若要用仪器作此区分，需要共同的相位参考和相敏探测方案；若还要将其解释为钟的读数，则要给出时钟动力学。[单极球谐的构造](https://www.sciencedirect.com/science/article/pii/0550321376901437)

<a id="mirror-arc-heat-bridge-hopf-random-variance"></a>

**已固定赤道中点，能给两段随机弧的相位指定一个固定的噪声方差吗？** `ARGUED` 对[赤道读数](#mirror-arc-heat-bridge-hopf-equator-charge)，从各自极点看两段桥，把第二段反向。记独立的极距路径为 $r_1(s),r_2(s)$，$0\le s\le t$。令

$$
Q=\frac14\sum_{j=1}^2\int_0^t\tan^2(r_j(s)/2)\,ds .
$$

每段从其自身极点到给定的赤道点，几乎必然避开其对极，因此连续路径上的 $Q$ 有限。径向 Feynman–Kac 公式给出所有整数阶的 $F_m=\mathbb E e^{-m^2Q}$。若 $Z$ 是与 $Q$ 独立的标准正态，则 $\exp(i\sqrt{2Q}\,Z)$ 与相对经线相位 $D$ 在圆上有相同的每个傅里叶系数，因此同分布。

正时间内，贴近匀速经线和在较大极距停留一段的两类连续路径都有正概率邻域。两类路径均可远离对极，并可选到 $Q$ 的取值区间不相交。于是 $e^{-Q}$ 有非零离散度。对其四次方用严格的 Jensen 不等式，得 $F_1^4<F_2<F_1$。例如 $t=1/16$ 时 $F_2-F_1^4\approx0.00001239539$。一个固定方差的卷绕高斯会给出 $F_2=F_1^4$，故可用两个谐波检出沿途的变化。

在 $t\downarrow0$ 时，每一段的端点避开割迹，按 $u=s/t$ 缩放的桥集中到唯一匀速短弧 $r_j(tu)=\pi u/2+o_{\mathbb P}(1)$，误差在 $[0,1]$ 上一致。故 $2Q/t$ 依概率趋于 $\int_0^1\tan^2(\pi u/4)\,du=4/\pi-1$。用上述同分布表达式，$D$ 的主幅角除以 $\sqrt{t}$ 依分布趋于方差 $4/\pi-1$ 的中心正态。这个缩放给出了同一端点、时长和观察切片下的输运相位精度。[割迹以外的条件扩散路径集中](https://arxiv.org/abs/1505.03464)

## 五次带安装标签的曝光区分门控时间反演 {#ou-waist-terminal-gate-time-reversal}

`MODEL / ARGUED` 两条等时路线到达后保持末端标架，旋子分别为 $q_1=(745+144i)/\sqrt{575761}$、$q_2=(756+65i)/\sqrt{575761}$。由首对共轭零点 $1/2\pm i\gamma_1$ 制备一轮共用的公平符号 $\sigma$，校准去除起始凯莱因子，在时刻 $x$ 右乘 $e^{i\sigma\gamma_1 x}$。这次抽样与门控制器独立。[有理末端旋子](appendix-g-waist-spin-calibration.md) · [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [首枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

在名义时刻零之前至少 $0.002$ 个时间单位，两条路线均已到达，保持末端标架，六态门控制器也已按均匀平稳律启动。门址符号为 $f=(1,1,1,-1,-1,-1)$。令 $P$ 为取均值的投影，$D$ 为逐项乘 $f$，另取 $b=(1,-1,0,1,-1,0)$、$c=(1,1,-2,1,1,-2)$。在正交基 $(1,f,b,c,Db,Dc)$ 上令 $Nf=b$、$Nc=f+Db$、$N(Db)=Dc$，其余基向量送到零。一转用生成元 $L=-2(I-P)+N/2$，两转用平稳反向生成元 $L^{\mathsf T}$。两者行和、列和均为零，最小非对角速率为 $1/24$。在滞后 $s$ 下，从符号 $a$ 到 $a'$ 的二时刻条件概率是 $(1+aa'e^{-2s})/2$。这张表随滞后按半群复合，同一符号下的不同隐状态却有不同的离址速率。

在均值为零的子空间上，$S_s=e^{sL}=e^{-2s}(I+sN/2+s^2N^2/8)$。用均匀内积把地址乘积矩写成在各段 $S_s$ 之间插入 $D$。三阶矩为零，四阶矩在间隙 $(s,t,r)$ 下为 $e^{-2(s+r)}+str\,e^{-2(s+t+r)}/8$。这些矩及一、二阶矩都在间隙反序下不变。五阶正向矩只剩 $N^2c$ 中沿 $Dc$ 的项，减去反向矩后得到

$$
\Delta_5(s,t,r,d)=e^{-2(s+t+r+d)}strd(t-r)/64.
$$

把 $q_1,q_2$ 的和归一化为 $m$，两路相对 $m$ 的旋子角为 $\pm\delta$，且 $\cos^2\delta=361/362$。以 $\ell=(1-i-j-k)/2$ 定义 $G(z)=\ell z\bar\ell$。正门址用 $G(z)$，负门址用 $G(z(-k))$。每次独立抽取并保留公平安装标签 $M$，$-1$ 对应 $G(m)$ 的射线，$+1$ 对应 $G(mk)$。给定隐状态路径、相位和安装，点击 $B$ 相互独立，平方内积 $u$ 的点击概率为 $H(u)=8(1-u)(1+4u)/15$。相对角为 $\theta$ 时，两个门址在两种安装上的响应是 $(H(\cos^2\theta),H(0))$ 及其交换。交换路线并反转 $\sigma$ 使相对角取反，故给定门址的标称读数核相同。对安装取平均又消去门址，因此擦去 $M$ 后，任意长度的标称点击律都相同。

带标签的记录则由所有子集的门址乘积矩决定，因此任意预先给定的标称排程至多四次时同分布。取 $T=\pi/\gamma_1$ 和时刻 $(0,2,7,8,10)T$。此时 $M(2B-1)$ 的条件均值为 $f[H(0)-H(361/362)]$。前四阶矩全相同，五拍的全乘积对比是 $[H(0)-H(361/362)]^5\Delta_5(2T,5T,T,2T)$，其中 $\Delta_5=(5/4)T^5 e^{-20T}$。带标签记录的总变差恰为该对比的一半。`NUM` 其值约为 $1.60148\times10^{-7}$。[门控矩与标称记录的计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352488348)

`NUM` 两路各可有至多 $0.004$ 时间单位的固定相位钟原点误差、每拍至多 $0.002$ 时间单位的时间戳误差和 $0.002$ 弧度的相位脉冲误差。时间戳偏移实际查询控制器的时刻，也进入相位。原点和脉冲只进入相位。误差联合地独立于制备抽样。每个间隙至多变动 $0.004$，首末时间戳之差也至多变动 $0.004$。用这两个界分别包围正反向五阶矩，并取 $Y=M(2B-1)$、$Z=16/15-2B$。同一读头 $\prod Y-\tau\prod Z$（$\tau=5.7\times10^{-6}$）从两路五阶矩中减去同一个阈值，乘上各自的正相位增益。用 $H(0)-H(\cos^2\theta)>12/25$ 与读头绝对值上界 $1+\tau(16/15)^5$，区间计算给出两条扰动后记录律的总变差大于 $9.32\times10^{-8}$。[计时与脉冲误差的区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352488348)

## 半周期曝光如何保留零点标记与相位的相关？ {#ou-half-aperture-signed-zero-tags}

半周期窗则能在有限高度上精确消去非零偶次谐波（`MODEL / ARGUED`，数值界 `CERT`）。在圆腰球面上取一次直角转弯的路线 $(3\pi/8,3\pi/8)$，以及两次同向直角转弯的路线 $(\pi/8,\pi/2,\pi/8)$，用保定向旋转使有序端点重合。取 $s=\sin(\pi/8)$，沿共同的较短测地线闭合后，相对于读出轴的有向球面超额分别为 $E_1=2\arctan((1-s)/(1+s))$、$E_2=2\arctan s$，均为正。在超静态模型中同步出发，以相同的恒定亚光速行进，转弯不驻留。两路的历时相同，沿途平行传输同一初始指针后，其子午线法向与正交补的平方份额也相同。令 $H=2^{64}$、$c=3H/2$，在 $(H,2H]$ 上按解析重数乘以 $2-4|\gamma-c|/H$ 抽取 $\zeta$ 的正零点纵坐标。引入的临界线定理给出相应的零点 $1/2+i\gamma$。$\gamma\le c$ 时标记 $B=-1$，其余标记 $B=1$。置 $\lambda=\log2+4\pi/H$、$v=\lambda\gamma-4\pi c/H-\arccos(1/3)$、$\alpha=12\Delta-1.305574$，其中 $\Delta=E_1-E_2$。[分倍频程的快门计算](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters) · [腰部路线的平行传输](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

令一次与两次转弯分别对应 $r=1,-1$。在统一标定的读出轴上，单位相位为 $e^{i(v+r\alpha)}U$，独立因子 $U$ 以 $19/20$ 的概率取 $1$，否则在圆上均匀抽取。高度网格间隔为 $\pi/\lambda$，独立均匀的网格原点使中点相位误差 $J$ 在 $[-\pi/2,\pi/2]$ 上均匀。标签编辑器读取 $B$ 与 $v+r\alpha+\delta_r+J+G$ 模 $2\pi$ 的值，其中 $G$ 是独立的中心高斯噪声，标准差 $\sigma\ge0.04$ 弧度，且 $|\delta_+-\delta_-|\le0.02$ 弧度。网格误差与高斯噪声只进入编辑器用来决定是否翻标的输入。标记加权的实部来自分析器实际读取的 $e^{i(v+r\alpha)}U$。两路共用任意可测的翻标概率规则，给定编辑器输入时翻标随机性独立于 $U$。每路翻标概率至多 $2\times10^{-6}$，随后反转相位的概率至多 $10^{-8}$，标量报告误差的绝对值至多 $5\times10^{-7}$。在每个标签内，编辑器输入密度偏离均匀密度的部分只用奇次谱矩。乘以余弦后，两路核差的非常数模只用偶次谱矩，常数模由一次谱矩控制。书面陆道界的常数 $400$ 给出前 $78$ 阶的矩界。对相隔两阶的 $40$ 个频率，Gram 矩阵只需这些界中的偶次项。由此算得，编辑后的标签与相位实部之积的总体均值，计入报告误差后，一次转弯比两次转弯至少高 $2.33\times10^{-10}$。实际抽样还需另计估计误差。[核差、截断界与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377407282)

<a id="ou-shared-detuning-box-tent-moments"></a>

**共用失谐下矩形窗与三角窗的奇次矩（`MODEL / ARGUED`，有理界 `CERT`）。** 沿用上面的等时路线及标架。用分析角 $0$ 与 $\pi/8$ 的带标签读数恢复端点的四倍相位，用两路输运的中点为参考。在相干端点相位比 $Q$ 的标定中，约定增益三，两路偏置等幅反向，幅值为 $0.652787$。取平方 $Q^2$ 与共同钟相位因子合成干净读数，故路线相位偏置的幅值为$\alpha=12(E_1-E_2)-1.305574$，有 $0.000473<\alpha<0.000474$。这次高度带仍为 $(H,2H]$，$H=2^{64}$，$c=3H/2$。以解析重数乘以矩形权 $w_B=1$ 或三角权 $w_T=2-4|\gamma-c|/H$ 抽取正零点。两路共用 $z=4\pi+\delta$，令 $x=2e^{z/H}$、$W=e^{i\gamma\log x-izc/H}$。两路干净的登记相位为 $Y_r=e^{ir\alpha}WU$，$r=1,-1$，其中 $U$ 独立于纵坐标，以 $A=19/20$ 的概率取 $1$，以 $1/20$ 的概率在单位圆上均匀分布。路线与窗形都共用这个完整噪声律。

每条记录另有一个独立公平的导频符号 $G$，两个导频起初均等于 $G$。在总体层面，容许每路各自选定恰占 $q=10^{-8}$ 的记录，将干净状态相同而导频符号相反的记录配对，交换一对中的第二个导频。登记相位 $V=Y_r\overline{A_1}A_0$ 在被选记录上由 $Y_r$ 变为 $-Y_r$，两个导频的各自边缘律保持不变。读数只保留复总体矩，隐去高度、导频、交换及均匀成分的标签。每一矩在每路有模长至多 $5\times10^{-8}$ 的加性报告误差。

令 $Z=\sum_{\gamma}m_\gamma w(\gamma)$、$M_j=\mathbb E[W^j]$。由 [@thm-ou-ch03-imported-rh] 及[带符号的陆道估计](appendix-c.md#尖截断的陆道和)，对 $j=1,2,3$，最近的素数幂为 $2^j$。对右闭的累积和余项 $R(t)$ 作分部求和，窗误差为 $w(2H)R(2H)-w(H)R(H)-\int_H^{2H}w'(t)R(t)\,dt$。矩形保留上沿、排除下沿，三角窗两沿权重为零。两种窗的高度积分均为 $H$，未筛选正零点的[显式计数界](https://doi.org/10.1016/j.jnt.2021.06.032) 给出 $6.76H-64<Z<6.89H+64$。陆道前缀除以 $\sqrt{x^j}$ 后的统一误差小于 $E=2.3\times10^{10}$，从而

$$
\left|M_j+\frac{H\log2}{2\pi x^{j/2}Z}P_w(jz)\right|
\le\frac{k_w E}{Z},
$$

其中 $k_B=2,\ k_T=4$，$P_B(t)=\operatorname{sinc}(t/2)$、$P_T(t)=\operatorname{sinc}^2(t/4)$，$\operatorname{sinc}(0)=1$。这两个峰形在 $4\pi$ 处分别有一阶与二阶零点。

干净的第 $j$ 矩为 $Ae^{ijr\alpha}M_j$。交换影响每个奇次矩至多 $2q$，偶次矩则保持不变。当 $1/5\le\delta\le3/10$，矩形的 $P_B(z)\ge\sin(1/10)/(z/2)$，故一阶矩的报告间距下界 $2A\sin\alpha\,|M_1|-4q-10^{-7}$ 大于 $1.49\times10^{-8}$。三角窗的 $P_T(jz)\le(\delta/z)^2$，使奇次矩更容易被配对交换抵消。

精确的同读需要用同一次选取同时校正两个矩。在均匀成分中，给定高度的 $Y_r$ 仍为均匀相位。令 $S=A\sum_{j=1,3}|\sin(j\alpha)M_j|$。相对于圆上的归一化 Haar 测度，以带总质量 $q$ 的选取子密度

$$
f_r(v)=q+2\Re\sum_{j=1,3}c_{r,j}\bar v^j,
\qquad c_{r,j}=\frac{irA\sin(j\alpha)M_j}{2}
$$

选取记录（条件概率为 $f_r(v)/(1-A)$，与导频符号无关）。若 $S\le q$ 且 $2q\le1-A$，则 $0\le q-S\le f_r\le q+S\le1-A$。Haar 正交性给被选子密度的第 $j$ 矩为 $c_{r,j}$，变号交换将总体矩改动 $-2c_{r,j}$。交换后的两个奇次矩恰为 $A\cos(j\alpha)M_j$，于是两路精确同读。在上述外侧失谐带，三角窗的 $S<7.47\times10^{-9}$。在靠近零点的 $0\le\delta\le1/125$ 内，两种窗都满足 $S<8.35\times10^{-9}$，也都可同读。

外侧带的三角窗仍有未加报告误差的二阶矩间距 $2A\sin(2\alpha)|M_2|$，大于 $3.38\times10^{-9}$ 且小于 $10^{-8}$。两个报告误差圆盘可以相交，故即使同时读取一、二、三阶矩仍可共报。这个结论涉及固定失谐的总体矩。样本估计还需误差保证，奇次矩同读本身也不决定完整相位分布。[矩形与三角窗的界及配对构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370742225)

<a id="ou-folded-waist-phase-jitter"></a>

**一次无标签的折叠投影（`MODEL / ARGUED`，有理界 `CERT`）。** 若只留下两条正交线的较小平方投影，噪声直接作用在相位上，便应比较完整的概率律。取[有理等时腰面自旋](appendix-g-waist-spin-calibration.md#能否从一批随机输入读出同一个末端夹角)中的两条路线，由 $(180+19i)/181$ 的相对自旋选择切平面定向，使二转相对于一转的额外输运为 $J=2\arcsin(19/181)$。在静态乘积时空中以同一恒定亚光速行进，在接点处理想衔接。每圈预备沿二转路线去、一转路线回，净转角为 $J$。每次记录重置指针，设置两个等时预备槽，未用槽沿一转路线原路往返，净转角为零。

用 [@thm-ou-ch03-imported-rh]，按解析重数乘以 $K(v)=(1-|v|)_+$ 抽取正零点 $\gamma$，其中 $v=(\gamma-H)/L$、$H=2^{96}$、$L=2^{84}$。$v\le0$ 取 $n=0$ 圈，$v>0$ 取 $n=2$ 圈。两路共用固定探测器、失谐 $|u|\le2\pi$ 和相位原点，并按纵坐标设置输入相位。四倍角单位下到达相位为

$$
\Phi_\pm=\gamma\log2+uv+(4n-4)J\pm2J+\varepsilon.
$$

负号对应一转，正号对应二转。折叠角 $t=\arccos(\cos\Phi_\pm)\in[0,\pi]$ 给出较小平方投影 $Q=(1-\cos(t/2))/2$，二者一一对应。只报告 $Q$，隐去纵坐标、圈数、扰动与投影标签。精确控制时 $\varepsilon=0$，两路同读须有 $\Phi_-(\gamma)\equiv\pm\Phi_+(\gamma')\bmod 2\pi$。同号比较中，失谐斜率为零须 $\gamma=\gamma'$，差为 $-4J$，无法同读。异号比较中，斜率为零须 $\gamma+\gamma'=2H$，相位和为 $2H\log2$，或在中心两点都取零圈时为 $2H\log2-8J$。前一相位模 $2\pi$ 的余数在 $(1.0553,1.0554)$ 内，且 $1.0554<8J<2\pi$，两者都排除零斜率同读。有限高度带只有有限个零点，其他比较各自只有有限个失谐解。因此除有限个失谐值外，两路理想支撑互斥，总变差为一。

改为 $\varepsilon$ 是八个独立的均匀 $[-1/8,1/8]$ 偏移之和，两路同分布且与纵坐标独立。记 $W_0=\sum m_\gamma K(v)$、$C_m=\mathbb E[\exp(im(\gamma\log2+uv+(4n-4)J))]$。对 $1\le m\le74$，取 $x_m=2^m e^{mu/L}$，最近素数幂为 $2^m$。把[含端点的带符号陆道界](appendix-c.md#尖截断的陆道和)除以 $\sqrt{x_m}$，得单位相位前缀 $F_m(T)$ 的主项 $-\frac{\log2}{2\pi\sqrt{x_m}}\int_0^T e^{imut/L}\,dt$，误差至多 $E_m=10^6[\sqrt{x_m}\log^2(3x_m(H+L))+\log(2(H+L))/(\sqrt{x_m}\log x_m)]$。[显式零点计数](https://doi.org/10.1016/j.jnt.2021.06.032) 的误差在窗内小于 $18$，分部求和给 $W_0/L\ge\log((H-L)/(2\pi))/(2\pi)-36/L>10.25$。

记 $c_\pm=e^{\pm4imJ}$。在窗中心有跳变，故 $W_0 C_m e^{imuH/L}$ 等于

$$
\begin{aligned}
&(c_--c_+)F_m(H)\\
&-c_-\int_{-1}^{0}F_m(H+Lv)K'(v)\,dv\\
&-c_+\int_0^1 F_m(H+Lv)K'(v)\,dv .
\end{aligned}
$$

含端点的 $F_m(H)$ 把可能恰在中心的零点归入零圈支。两个外沿的权重均为零。代入连续主项后，归一化积分中的因子 $K(v)c(v)e^{imuv}$ 在 $v\mapsto-v$ 下变为共轭，其中左半窗用 $c_-$、右半窗用 $c_+$。带符号主项遂为实数，余项给 $|\Im C_m|\le4E_m/W_0$。

折叠读数在 $\Phi\mapsto-\Phi$ 下不变，故先将圆周分布对称化。抖动的傅里叶系数为 $j_m=\operatorname{sinc}^8(m/8)$，实系数差为 $-2\sin(2mJ)j_m\Im C_m$。令其为 $d_m$，则 $|d_m|\le8E_m|j_m|/W_0$（$m\le74$），其余 $|d_m|\le2|j_m|$。对称化密度平方可积，由 Parseval 与 Cauchy–Schwarz 不等式，折叠律的总变差平方至多 $\frac12\sum_{m\ge1}|d_m|^2$。取 $|j_m|\le\min(1,(8/m)^8)$，尾和 $\sum_{m>74}m^{-16}\le1/(15(74+1/2)^{15})$ 来自凸函数的中点积分界。置 $s_m=2\pi m/L$，用 $\sqrt{x_m}\le2^{\lceil m/2\rceil}/(1-s_m/2)$、$\log x_m\ge m\log2-s_m$、$\log(3x_m(H+L))\le(m+99)\log2+s_m$ 夹住 $E_m$，并用 $\log(2(H+L))<68$。前 $74$ 项与计数下界的有理复算给出整个固定失谐带内 $\operatorname{TV}<7\times10^{-8}$。两路先验各半且已知该固定失谐的概率律时，一次读数的最佳判别成功率低于 $0.500000035$。

一个有限圆周上的精确类比是模 $45$ 的九个等权相位 $0,5,\ldots,40$ 和它们统一平移 $2$ 后的相位，折叠到距圆周原点的距离后支撑互斥。两组各加独立的离散均匀偏移 $\{-2,-1,0,1,2\}$，折叠之前就都成为圆周上的均匀分布。实际零点窗的结论由上述陆道余项和相位抖动界给出。[折叠律推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342876938)

## 擦去组内校准相位后的成对计数 {#ou-waist-erased-calibration-pair-counts}

`MODEL` 沿用上节同向转弯的等长路线及共同短弧闭合。平行子午方向的初始分量为 $4/5$ 时，两路的子午平方份额均为 $16/25$。以两末端旋子相位的中点标定，记半球面超额之差为 $\delta=(E_1-E_2)/2>0$。各路允许固定旋子相位偏移至多 $r=0.001$ 弧度，故末端四倍相位 $\theta_\pm$ 落在 $[v,X]$ 与 $[-X,-v]$，其中 $v=2\delta-4r$、$X=2\delta+4r$。

每对从首两枚正纵标及其共轭的四个零点标签中等概率抽取一个，以单位凯莱因子乘旋子。写 $\phi_j=8\arctan(1/(2\gamma_j))$，该因子的四倍相位为 $\sigma\phi_j$，$\sigma=\pm1$。同一标签与同一个原生门址在对内的起、终点重放。各路可选自己的四张条件门址表，各表距 64 地址均匀律的总变差至多 $d=0.1$，四表平均恰为均匀律。此处的平方内积取施门后旋子的实部平方。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [首两枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

两路共用起点四倍相位 $\alpha$。每个端点独立抽公平位 $U,C$，加旋子相移 $U\pi/2+C\pi/4$，若平方内积为 $z$，以概率 $H(z)=8(1-z)(1+4z)/15$ 产生点击，再用 $C$ 翻转点击位。记翻转后的位为 $B_{\rm click}$，赋给它的符号为 $(-1)^{B_{\rm click}}$。每对另抽公平位 $W$，分别给起、终点加四倍相位 $W\pi/2$、$W(\pi/2+\varepsilon)$，各路的 $\varepsilon$ 固定且 $|\varepsilon|\le s$。每组等概率从 $\{0,\pi/3,2\pi/3\}$ 抽一个 $h$，加到该组每一对的两个端点的四倍相位上。给定 $h$ 后各对独立，给定完整制备后点击独立。终端另加四倍分析器相位 $\lambda\in\{0,\pi/4,\pi/2,3\pi/4\}$，只保留其设置及组内不一致的次数。

`ARGUED` 将地址按平方内积分成 $0,y^2,(x-y)^2/4,(x+y)^2/4,x^2$ 五类（平面旋子为 $x+iy$），数目依次为 $16,8,16,16,8$。局部随机移相与翻转使带符号点击均值在旋子相位 $a$ 处化为 $2f\cos(4a)$，五类的 $f$ 依次为 $0,4/15,-1/15,-1/15,4/15$。记 $A=\mathbb E f^2=1/50$、$B=\mathbb E[f^2e^{2i\sigma\phi_j}]$、$u=\varepsilon/2$。以一致为 $+1$、不一致为 $-1$，对 $W$ 取平均后，一对的条件均值为 $2\operatorname{Re}(e^{i\lambda}Z_h)$，其中

$$
\begin{aligned}
Z_h&=M_0+C_0e^{2ih},\\
M_0&=A e^{i(\theta+u)}\cos u,\\
C_0&=-i e^{2i\alpha+i(\theta+u)} B\sin u.
\end{aligned}
$$

组内各对可交换，因此不一致计数给出任意 $k$ 个不同对的符号乘积均值 $R_k(\lambda)$。四档设置上的离散傅里叶求和 $\tfrac14\sum_\lambda e^{-ik\lambda}R_k(\lambda)$ 在 $k=1,3$ 时分别读出 $M_0$、$M_0^3+C_0^3$。这是因为 $e^{2ih}$ 与 $e^{4ih}$ 平均为零，而 $e^{6ih}=1$。一对只读到 $M_0$，两对还读到 $|C_0|$，三对的整组律由 $(M_0,C_0^3)$ 决定，因为给 $C_0$ 乘三次单位根只会置换隐藏相位。

当 $s<2v$ 时，两路的 $M_0$ 虚部异号。到 $s=2v$，用均匀地址表，取 $\theta_\pm=\pm v$、$\varepsilon_\pm=\mp2v$。两路有相同的 $M_0$ 及相反的 $C_0$，故一对、两对都在此首次精确同报。`NUM` 此阈值约为 $0.209675$ 弧度。

三对的门槛取决于地址表能把 $B$ 偏转多少。设 $m=A(\cos 2\phi_1+\cos 2\phi_2)/2$、$S=(\sin 2\phi_1+\sin 2\phi_2)/2$。四表合并均匀把两个高度的实权偏差限成一正一负，逐表总变差把 $f^2$ 的均值变化限制在 $(16/225)d$ 内。由此 $|\arg B|\le\beta=\arctan((16/225)dS/m)$，而 $B=m+iy$ 的整段 $|y|\le(16/225)dS$ 可达。只需在 $f^2=0$ 和 $16/225$ 的地址类之间转移质量，在共轭标签反向转移。

在 $s<\pi$，若两路 $M_0$ 相同，正的 $\cos u$ 及相位界迫使 $u_+=-u_-\ne0$、$\theta_++u_+=\theta_-+u_-$。这时 $C_0^3$ 同报要求 $-B_+/B_-$ 是三次单位根，而 $2\beta<\pi/3$ 排除了这一点。到 $s=\pi$，两路可同时取 $\varepsilon=\pi$，使 $M_0=0$。此时 $2X+2\beta<2\pi/3$，唯一可能的相位匹配是两路的 $\theta+\arg B$ 相等。取 $\theta_\pm=\pm v$ 与 $B_\pm=m(1\mp i\tan v)$ 可达，所需表预算恰为 $d_*=m\tan(v)/((16/225)S)$。`NUM` 首两枚正纵标给出 $0.0578132<d_*<0.0578136$，因而在 $d=0.1$ 时三对的首次同报门槛为 $\pi$。若表预算低于 $d_*$，相位偏转不足，且 $\varepsilon$ 可按 $2\pi$ 取代表，因此三对在任意抖动预算下都无精确同报。

四倍相位抖动预算 $s$ 与读数误差是两项约束。在 $s=2v,d=0.1$，若对每路每个上报的 $R_k(\lambda)$ 给同一绝对误差半宽，则容许共同报告的最小半宽在 $(5\times10^{-9},1.28\times10^{-8})$ 内（`NUM`）。若逐对重抽 $h$，组内矩退化为一对均值的幂。若两路可各自拟合 $\alpha$，将一路的 $\alpha$ 平移 $\pi/2$ 就可在 $s=2v$ 消去上面的 $C_0$ 反号。这些界比较的是给定仪器下的总体计数律。[傅里叶提取、精确同报与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347100904)

## 周期克莱因条纹上的定向

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

<a id="mirror-arc-klein-heat-loop-orientation-window"></a>

**预先固定返回时刻，观察者能否分辨闭路中的奇数次与偶数次滑移反转？** `MODEL` 取 §30.9 有镜像的周期条纹实验所用的平直商空间。设两条生成变换为 $g(x,y)=(x+L,-y)$ 与 $h(x,y)=(x,y+H)$，其中 $L,H>0$。它们满足 §30.8 的克莱因关系 $ghg^{-1}=h^{-1}$。在商面上让生成元为 $\Delta$ 的扩散从 $(0,y)$ 出发。预先给定 $t>0$，以时刻 $t$ 的终点为起点 $(0,y)$ 作条件，取热核确定的布朗桥，并沿桥平行输运一个有向正交标架。每条提升在平面上结束于 $(mL,(-1)^m y+nH)$，输运后的定向为 $(-1)^m$。这只使用平直条纹的匹配规则。[周期、接缝与旋子读数](#mirror-arc-klein-spin-periodic-unfolding-control)

`ARGUED` 记 $A_j=\sum_{m\equiv j\bmod 2}\exp[-(mL)^2/(4t)]$，$B(s)=\sum_{n\in\mathbb Z}\exp[-(nH-s)^2/(4t)]$。把平面高斯热核对所有像点求和，再除以全部闭路权，得到翻转概率

$$
P_y(t)=\frac{A_1 B(2y)}{A_0 B(0)+A_1 B(2y)} .
$$

在滑移轴上有 $P_0(t)>P_{H/4}(t)$，而且每个有限 $t>0$ 都严格。事实上 $B(s)$ 的第 $k$ 个傅里叶系数为 $\sqrt{4\pi t}\,e^{-4\pi^2tk^2/H^2}/H$，相减 $B(0)-B(H/2)$ 时所有奇数模式都正向相加。短时选取最近像点给出

$$
P_0(t)\sim 2 e^{-L^2/(4t)},\qquad
P_{H/4}(t)\sim 4e^{-(L^2+H^2/4)/(4t)} .
$$

用实验卡中的平移向量 $A,B$，正交的原始格基为 $(A-B,B)$，且 $g^2$ 平移 $A-B$。故 $L=|A-B|/2,\ H=|B|$。取砖边长为一，卡片的边界步向给出 $L^2=3/2,\ H^2=24+12\sqrt3$。在 $t=1/16$，轴上概率约为 $0.004933049$，离轴 $H/4$ 处约为 $3.520337\times10^{-22}$。[实验卡的格点及滑移检验](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/tests/spectre-chair44-taiji-klein-sandbox.test.mjs#L110-L128)

另取 $L=H=1$ 的方形度规作为对照，同一 $t$ 给出 $0.03533684$ 和 $0.02534883$。两次滑移在标架上恢复定向，在平面提升上却移动了 $2L$。由此同一闭路实验可分别核验起终点、全局时长、标架定向以及提升终点。对 Spectre 或 Chair44 的非周期展开，必须另给该展开的匹配空间和路径权，才有对应的概率。

<a id="mirror-arc-klein-orientation-two-clock-inverse"></a>

**只在预定时刻读返回标架的定向，两位观察者能反推出条纹的尺度和相对位置吗？** `MODEL` 在[平直克莱因条纹](#mirror-arc-klein-heat-loop-orientation-window)上，一位观察者在滑移轴 $y=0$，另一位位于未知的平行线上。两人以同一已校准的扩散时间 $t$ 读取各自闭桥的翻转概率。记胜算 $O_y=P_y/(1-P_y)$，并设 $d=\operatorname{dist}(2y,H\mathbb Z)$。最近滑移轴到第二位观察者的垂距是 $d/2$。

`ARGUED` 由闭路像点公式，$O_0=A_1/A_0$ 与竖直周期 $H$ 无关，而两位观察者的胜算比 $R(t)=O_y/O_0=B(2y)/B(0)$ 与水平滑移尺度 $L$ 无关。最近像点给出

$$
\lim_{t\downarrow0}-4t\log O_0(t)=L^2,\qquad
\lim_{t\downarrow0}-4t\log R(t)=d^2 .
$$

即便最近像点有两个，有限重数经 $t\log$ 缩放后也消失。当 $d>0$ 时，竖直热核的第一对非恒定傅里叶项又给出

$$
1-R(t)\sim 2\bigl(1-\cos(4\pi y/H)\bigr)e^{-4\pi^2t/H^2}\qquad(t\to\infty).
$$

故 $-\lim_{t\to\infty}t^{-1}\log(1-R(t))=4\pi^2/H^2$。两条定向概率曲线由此确定 $L,H$ 和到最近轴的距离。取反 $y\mapsto-y$ 或平移 $y\mapsto y+H/2$ 保持两条曲线相同，恰给定恢复坐标时留下的歧义。如果两人恰好都在轴上，则 $R\equiv1$，任意正的 $H$ 都给出相同记录。这里设定的扩散常数固定为一；空间尺度的恢复依赖这项标定。

## 热扩散路径上的双观测窗口

先在中间时刻条件化对跖点间的扩散桥，提起相位，再比较两个窗口。测得的重叠决定可以恢复哪些偏移量。

<a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a>

**把零点写入赤道中点的方位，四个相隔直角的观察方向还能留下哪一个素数信号？** `MODEL` 仍从北极走到南极，两段各用扩散时间 $t>0$。[赤道输运](#mirror-arc-heat-bridge-hopf-equator-charge)给出 $F_m=F_m(t,\pi/2)$。固定整数 $n\ge2$ 与谐波 $m\ge1$。对每个正零点纵坐标 $\gamma$，把中点方位制备为 $\phi_\gamma=\gamma\log n\bmod 2\pi$，用热核条件桥读取终端相位的实部 $\operatorname{Re}(U^m)$。与负纵坐标配对取平均给出同一实读数，每对按正纵坐标及其解析重数记一次。若同时使用 $j=0,1,2,3$ 四个正交方位 $\phi_\gamma+j\pi/2$ 做等权制备，则每一行的期望读数是

$$
\mathbf{1}_{4\mid m}\,F_m\cos(m\gamma\log n).
$$

这是四个单位根之和，单一方位只需把指示因子换成一。

`ARGUED` 取书中的[冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，并在[附录 C.1 的固定频率显式公式](appendix-c.md)中置 $x=n^m$。把上述期望读数对 $0<\gamma\le T$ 求和再除以 $T$，所得四方位极限为

$$
-\mathbf{1}_{4\mid m}\, F_m\,\frac{\Lambda(n^m)}{2\pi n^{m/2}} .
$$

例如 $t=1/16,\ n=2$，单方位一阶极限约为 $-0.07729760$，四方位一阶读数逐行消失，四阶极限则约为 $-0.02383766$。后一项用 $\Lambda(16)=\log 2$。当 $n=6$，每个固定正阶的素幂系数都为零。在这个制备实验中，素幂由显式公式决定，桥的两段输运给出 $F_m$，取哪些方位则决定哪些谐波可以观测。

<a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a>

**绕轴转动第二道窗，能从两次通过的概率恢复路径转过的角度吗？** `MODEL` 在[同一条路径的两次切割](#mirror-arc-heat-bridge-two-observer-cuts)中记相对方位为 $V$，第一次方位均匀且独立于 $V$。两窗宽度都取 $w\in(0,2\pi)$，第二道相对第一道转过 $\alpha$。记录共同通过率 $C_w(\alpha)$。令 $\widehat C_w(m)$ 为 $C_w$ 对 $e^{-im\alpha}d\alpha/(2\pi)$ 的积分。固定 $V$ 对共同方位积分，即得到两个区间示性函数的圆周自相关。再对 $V$ 平均，得

$$
\widehat C_w(0)=(w/2\pi)^2,\qquad
\widehat C_w(m)=\frac{|1-e^{imw}|^2}{4\pi^2m^2}\,\mathbb E[e^{-imV}]\quad(m\ne0).
$$

`ARGUED` 正交窗 $w=\pi/2$ 在 $4\nmid m$ 时有严格正的乘子，在非零的四倍频率处乘子为零，常数项的乘子为 $1/16$。两个概率律具有相同的扫描曲线，当且仅当两者之差的所有 $4\nmid m$ 傅里叶系数都为零。此差自动具有总质量零；由傅里叶唯一性，上述条件等价于该有符号测度在四分之一圈转动下不变。例如两种相对角密度 $(1\pm\cos 4v)/(2\pi)$ 给出完全相同的扫描曲线。现在取极轴 $+k$、赤道起始边界射线 $i$，用[范数五素旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ 共轭得到 $qiq^{-1}=(-3i+4j)/5$。由这两条射线制备逆时针窗宽 $w\in(0,\pi)$，令 $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$。若 $u$ 是单位根，则有理数 $u+\bar u=-6/5$ 为代数整数，与其非整性矛盾。因此每个非零频率的窗系数都严格为正。完整扫描可逐项恢复相对角概率分布的所有傅里叶系数，进而唯一确定该分布。对上例，两个分布在 $\alpha=0$ 的通过率之差为 $72/(625\pi^2)$，因为 $|1-u^4|^2=2304/625$。

这个恢复实验也能量化线性误差。写 $(1+2i)^m=A_m+iB_m$，$m\ge1$，则 $|1-u^m|^2=4B_m^2/5^m$，其中 $B_m$ 是非零整数。若第 $m$ 项的扫描傅里叶系数带有至多 $\varepsilon$ 的绝对误差，恢复的路径系数误差至多为 $\pi^2m^2 5^m\varepsilon$。该上界按频率给出；恢复全部频率的唯一性使用完整无误差扫描。

<a id="mirror-arc-prime-zero-scan-window-overlap"></a>

**用共轭零点设置第二道窗的转角，两次切割能读出哪一部分素数信号？** `MODEL` 对[两道方位窗的扫描](#mirror-arc-prime-rotor-two-window-phase-inverse)，保持路径制备不变，用每个正零点纵坐标 $\gamma$ 依次设置 $\alpha=\gamma\log n$，其中 $n\ge2$ 为整数。将正负角的共同通过率取平均，每对零点按解析重数记一次。令 $N(T)$ 计数 $0<\gamma\le T$，从截至 $T$ 的读数之和扣除 $N(T)(w/2\pi)^2$，再除以 $T$。

`ARGUED` 单次窗重叠是连续的分段线性函数，对相对方位 $V$ 的分布积分保持 Lipschitz 性。因此整个扫描满足 Ford–Zaharescu 推论 5 的绝对连续条件。相应零点由本书引用的[经典临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)定位在临界线上。取文中的角频率参数为 $\log n/(2\pi)$。当 $n=p^a$ 为素幂，归一化余量的极限为

$$
-\frac{\log p}{\pi}\sum_{m\ge1}\frac{|1-e^{imw}|^2}{4\pi^2m^2}
\,\operatorname{Re}\mathbb E[e^{-imV}]\,n^{-m/2}.
$$

当 $n$ 至少有两个不同素因子，极限为零。各项的素幂因子与[附录 C.1](appendix-c.md)的固定频率公式一致，整条扫描的极限由上述测试函数定理保证。[Ford–Zaharescu 原文，推论 5](https://ford126.web.illinois.edu/wwwpapers/fz.pdf)

光滑经线给出 $V=0$。以 $y=n^{-1/2}$ 和 $\operatorname{Li}_2(z)=\sum_{m\ge1}z^m/m^2$ 表示，素幂处的极限化为

$$
-\frac{\log p}{2\pi^3}\bigl(\operatorname{Li}_2(y)-\operatorname{Re}\operatorname{Li}_2(ye^{iw})\bigr).
$$

例如 $n=2$，正交窗 $w=\pi/2$ 给出约 $-0.01133137012$；范数五素旋子窗 $e^{iw}=(-3+4i)/5$ 给出约 $-0.01492726152$。若两次分别读取独立均匀的方位，每个共同通过率都等于基线比例，任意截止高度的余量都为零。实验中的零点给出扫描设置，是否在同一路径上读取则改变窗的响应。

<a id="mirror-arc-heat-bridge-two-quarter-windows-replay"></a>

**在有限时间内，一条路径同时通过两道四分之一方位窗的概率是多少？** `MODEL` 在[两次经面切割](#mirror-arc-heat-bridge-two-observer-cuts)中取总时长 $T$，采样时刻为 $T/3,2T/3$。这次将两次极距分别固定为 $\pi/3,2\pi/3$，条件概率取两点密度的连续版本。第一段与最后一段的热核因子在此条件下都是常数。若两方位相差 $v\in[-\pi,\pi]$，中段球心角余弦是 $x(v)=-1/4+(3/4)\cos v$。同一个宽为 $\pi/2$ 的窗在两次测量中都放行的总转角份额为 $w(v)=(\pi/2-|v|)_+/(2\pi)$。所求概率等于按权 $K_{T/3}(\arccos x(v))\,dv$ 归一化后对 $w$ 取平均。

`ARGUED` 计算时把 $4\pi K_{T/3}$ 展开成 $\sum_{\ell\ge0}(2\ell+1)e^{-(T/3)\ell(\ell+1)}P_\ell(x(v))$。截到 $L$，写为 $\sum_{m=-L}^L a_m e^{imv}$。实对称性给出 $a_{-m}=a_m$。用方位窗的傅里叶系数，得到联合通过率的截断值

$$
\frac1{16}+\frac1{a_0}\sum_{m=1}^L a_m\frac{1-\cos(m\pi/2)}{\pi^2m^2}.
$$

可把 $x$ 换成 $-1/4+3(z+z^{-1})/8$，用三项递推取出各 Laurent 系数。若正权系数从 $L+1$ 开始的总和为 $R$，由于 $|P_\ell(x)|\le1$，省略公共 $4\pi$ 因子后的分母误差至多为 $R$，分子误差至多为 $R/16$，后者用到 $w$ 的均值。用 500 位二进制球算术，在 $T=1/4,1/16,1/64$ 依次截到 $64,64,256$，得到 $0.19465021488928,\ 0.22267194040862,\ 0.23637696252301$（四舍五入）。

短时赤道两侧的相对方位除以 $\sqrt T$ 趋于方差 $v_*=4/(\pi\sqrt3)$ 的中心正态。固定这两条纬线后，上述一维热核指数在零附近有正二次项、在远处有正能隙，由高斯尾界也可取绝对一阶矩。窗边为直线斜坡，故联合通过率为 $1/4-\sqrt{2v_*/\pi}\,\sqrt{T}/(2\pi)+o(\sqrt T)$。有限时间的首项损失来自靠近窗边的路径。

<a id="mirror-arc-one-prime-two-origin-path-law"></a>

**若每次只用一个素数 $p$ 的各次幂，配对的零点还能看见路径转角的正负吗？** `MODEL` 沿用[零点驱动的双窗扫描](#mirror-arc-prime-zero-scan-window-overlap)。取有向窗宽 $w$ 满足 $e^{iw}=(-3+4i)/5$，令 $b_m=|1-e^{imw}|^2/(4\pi^2m^2)>0$ 及 $c_m=\mathbb E[e^{-imV}]$。预先将第二道窗转过 $\beta$，再在 $\beta\pm\gamma\log(p^a)$ 取配对读数。对固定 $a\ge1$ 求基线扣除后的高度极限，乘以 $-\pi/\log p$。由前述公式，在 $y_a=p^{-a/2}$ 得到的正是

$$
G_\beta(y_a)=\sum_{m\ge1} b_m\operatorname{Re}(e^{im\beta}c_m)y_a^m .
$$

`ARGUED` 对每个参考角，精确知道 $a=1,2,\ldots$ 的极限即确定此幂级数。它在单位圆盘内解析，且 $y_a\to0$。若前 $m-1$ 个实系数已知，从 $G_\beta(y_a)$ 中扣去对应多项式、除以 $y_a^m$ 再令 $a\to\infty$，即提取第 $m$ 个系数。选两个参考角 $0,w$。第一组给出 $\operatorname{Re}c_m$；第二组给出 $\cos(mw)\operatorname{Re}c_m-\sin(mw)\operatorname{Im}c_m$。因 $e^{iw}$ 不是单位根，对所有 $m\ge1$ 都有 $\sin(mw)\ne0$。这样恢复的所有圆周傅里叶系数唯一确定 $V$ 的概率律。

例如恒定转角 $V=\pi/2$ 与 $V=-\pi/2$ 在 $\beta=0$ 时的所有素幂余量相同。改用 $\beta=w$，两者的一次幂系数之差为 $2b_1\sin w=32/(25\pi^2)$。这里每个 $a$ 先固定并取高度极限，随后才由 $a\to\infty$ 提取系数。有限高度的数据要复原高阶系数，还要控制除以 $y_a^m$ 对其误差的放大。

<a id="mirror-arc-prime-aperture-connected-maximum"></a>

**在能放行相同方位份额的窗口中，哪一种最容易看出素幂信号？** `MODEL` 在[零点扫描](#mirror-arc-prime-zero-scan-window-overlap)的光滑经线制备中，让两道窗都使用方位集合 $E$，它是圆周上有限条圆弧之并。圆周测度 $\sigma$ 归一化为一，固定透过份额 $\sigma(E)=\eta\in(0,1)$。其重叠函数仍是 Lipschitz 的，故在 $n=p^a$ 处仍可使用整条扫描的高度极限。置 $y=n^{-1/2}$，记 $f=\mathbf{1}_E$。将该余量乘以 $-\pi/\log p$，得到

$$
S_y(E)=\sum_{m\ge1}|\widehat f(m)|^2y^m
=\tfrac12\left(\int_E\int_E P_y(\theta-\phi)\,d\sigma(\theta)d\sigma(\phi)-\eta^2\right),\qquad
P_y(v)=\frac{1-y^2}{1-2y\cos v+y^2}.
$$

第二个等号来自 $P_y$ 的傅里叶系数 $y^{|m|}$。因泊松核随圆周距离严格递减，圆周重排不等式给出 $S_y(E)\le S_y(I)$，其中 $I$ 是份额为 $\eta$ 的单一连续弧。单弧因此能达到最大的余量绝对值。[圆周卷积重排不等式](https://doi.org/10.1080/17476938908814351)

`ARGUED` 也能在保持份额时将余量任意压小。令 $E_q=\{\theta:q\theta\bmod 2\pi\in I\}$，这是等间隔的 $q$ 条短弧。它的非零频率都是 $q$ 的倍数，第 $qm$ 项等于原来第 $m$ 项，故 $S_y(E_q)=S_{y^q}(I)$。首项是 $y^q\sin^2(\pi\eta)/\pi^2$，其余为 $O_\eta(y^{2q})$。例如 $n=2,\eta=1/4$ 时，$q=1,4,64$ 的未缩放高度余量依次约为 $-0.01133137,\ -0.00316369,\ -2.60247\times10^{-12}$。每个有限 $q$ 的余量仍严格为负，且通光份额完全相同。改变方位窗的排布就能改变素幂读数的可见幅度。

## 原生二拍自旋反号的最小位数

<a id="mirror-arc-two-native-address-negative-lift-bit-cost"></a>

**两拍原生门在射影上闭合、在旋子上却差一个负号，第二个地址至少要改几爻？** `MODEL` 从 $q=1$ 出发，先作用 $(L,R)$，再作用 $(A,B)$，每个三爻旋子为 $(1+u)/2$，纯虚向量 $u$ 的三个坐标各为 $\pm1$。令 $x$ 为 $A$ 与 $L$ 相异的爻数，$y$ 为 $B$ 与 $R$ 相异的爻数。末态是 $AL(BR)^{-1}$。若要把门记录解释为连续自旋路径，对每个单位三爻指定从 $1$ 到该旋子的短大圆弧；一拍内沿左右两条弧同时作双侧作用，次拍从前一拍的末态出发。

`ARGUED` 两个三爻相差 $x$ 位，其积的实部为 $(1-(3-2x))/4=(x-1)/2$。若带符号末态为 $-1$，必须有 $AL=-BR$，故 $x+y=2$。若末态为 $+1$，则 $AL=BR$，故 $x=y$。只要求射影上返回时，这两类都算闭合。恰有两爻改变可以达到负号。例如按虚部的 $i,j,k$ 次序，依次取 $L=(---),R=(--+),A=(+--),B=(-++)$，直接相乘得 $AL=-BR$。

具体次数也能逐项检验。枚举四个三爻各自的八种符号，若 $AL$ 与 $BR$ 相反就按 $(x,y)$ 加一，得到 $(0,2),(1,1),(2,0)$ 的次数分别是 $24,96,24$。若二者相同，则 $(0,0),(1,1),(2,2),(3,3)$ 的次数依次为 $8,96,72,64$。因此在 $x=y=1$ 且已知射影闭合的等权子样本，两类符号恰好各一半。沿规定的连续提升，终止于 $-1$ 的字在 $SO(3)$ 上给出非平凡闭路；重放同一字还会将 $-1$ 送回 $+1$，因为双侧作用与整体变号可交换。这给[射影咽喉与自旋复原](#mirror-arc-klein-spin-periodic-unfolding-control)提供了可由六爻地址逐次核对的闭路实验。

## 前 128 个零点的快门容差阈值

<a id="mirror-arc-zero-index-at-shutter-threshold"></a>

**要保证在前 128 个零点上识别至少 100 次绕行，快门最多可以差多少？** `MODEL` 采用[双素数钟快照](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability)，时间以整个实验时长为单位，记 $b=5/9$，$u_{n,p}=\{\gamma_n\log p/(2\pi)\}$，$p=2,3$。两只快门逐次独立地容许误差 $e$，成功要求落在开区间内。第 $n$ 行最能容错的那只快门到最近边界的有符号距离为

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

记按从大到小排列后的第 $k$ 个值为 $m_{(k)}(s)$。要让每个起点都有至少 $k$ 行经受所有误差，恰需 $e<e_k$，其中 $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$。严格不等式来自碰到窗口边界的快照可以错过绕行。

`CERT` 对前 128 个真实零点，临界的两行都出现在 $s=0$。保持 101 行的阈值是 $e_{101}=b-u_{108,2}$，约为总时长的 $2.313516\%$。保持 100 行的阈值为 $e_{100}=b-u_{25,3}$，约为 $2.732009\%$。达到后一个阈值时，第 25 个零点的素数三快门可以恰在绕行结束时触发，这一行的素数二快门已经在窗口之外。

`ARGUED` 各 $m_n$ 及其次序统计量都由直线 $u_i-s$、$s+b-u_j$ 分段构成，$i,j$ 遍历 256 个相位。最小值只须检查两个域端点及域内的 $s=(u_i+u_j-b)/2$。同斜率的线没有孤立交点。

`CERT` 用 128 位区间算术包围正零点，逐个认证 $h_i=\lfloor10^{10}u_i\rfloor$，以 $(h_i+1/2)/10^{10}$ 作相位中点。取一个计数单位 $1/(36\cdot10^{10})$，相位和候选起点的中点误差各至多 18 个单位，候选处的次序统计量误差至多 36 个单位，因为上述最小、最大和排序取值都对一致误差为 1-Lipschitz。保留离域不超过 18 单位的全部候选。在 $k=101,100$ 两种情况下，除固定起点零外的候选中点读数，都比零处的读数至少高 $37354544$ 个单位。在零处，两项中点读数依次是 $8328656522$ 与 $9835232690$ 个单位，和相邻名次的间距均大于 $32000000$ 个单位。直接比较两只钟到两侧边界的距离，即得到上面的零点编号与右边界公式。[零点区间函数](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)
