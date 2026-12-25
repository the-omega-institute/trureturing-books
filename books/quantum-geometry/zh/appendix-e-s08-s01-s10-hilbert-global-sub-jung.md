# E.8.1.10 弦图重构的全局 Hilbert 界与有限团数改进 {#sec-appe-hilbert-global-sub-jung}

只知道每个三角形上的加性偏差，能否为整张弦图选取一组顶点势，使所有边的残差都低于 Jung 阈值所给的尺度？任意有限弦图都可用同一个系数 $241361/100000$，严格低于 $1+\sqrt2$。限制团数后，每一种有限上限都能进一步压低该系数。在团数上限为 $31$、$51$、$101$ 时，还可利用三角环量的能量得到更小的界。

## E.8.1.10.1 全局界与有序三角形不变量

写 $g_{ij}=g(i,j)$。有序三角形 $(i,j,k)$ 指 $ij$、$jk$、$ik$ 都是边，三角环量为 $g_{ij}+g_{jk}-g_{ik}$。势 $p$ 在有向边 $ij$ 上留下残差 $g_{ij}+p(i)-p(j)$。沿三角形求和时，三个势值消去，所以三角环量在重构中保持不变。记 $R=241361/100000$。

::: {.theorem #thm-appe-hilbert-global-sub-jung title="低于 Jung 阈值的全局 Hilbert 重构" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJung.SimpleGraph.IsChordal.exists_hilbert_gain_potential_sub_jung"}
设 $V$ 为有限类型（Finite），$G$ 为 $V$ 上的简单弦图。设 $E$ 为带实内积空间结构的赋范交换加法群。给定 $g:V\times V\to E$ 和实数 $D\ge0$，假设对所有 $i,j\in V$ 有 $g_{ji}=-g_{ij}$，且每个有序三角形 $(i,j,k)$ 都满足 $\|g_{ij}+g_{jk}-g_{ik}\|\le D$。则存在 $p:V\to E$，使每条有向边 $ij$ 都满足 $\|g_{ij}+p(i)-p(j)\|\le RD$。同时有

$$
\begin{aligned}
R &< \frac{2414}{1000},\\
\frac{2414}{1000} &< 1+\sqrt2,\\
\frac{3}{5000} &< 1+\sqrt2-R.
\end{aligned}
$$
:::

::: {.proof #pf-appe-hilbert-global-sub-jung}
当 $D=0$ 时，弦图上的三角环量为零，沿完全消去序逆向插入顶点即可精确积分。当 $D>0$ 时，先将增益除以 $D$。插入新顶点 $a$ 时，已插入的邻点形成一个团，每个邻点 $i$ 给出候选值 $c_i=g_{ia}+p(i)$。若旧边残差为 $x_{ij}$，则 $x_{ij}-(c_i-c_j)$ 就是新三角形的环量，范数至多为 $1$。

令 $d(x)=R^2-\|x\|^2$。对按插入次序排列的每个旧三角形，保留不等式 $F(\langle x,t\rangle/R)\le w d(x)+d(y)+d(z)$，其中 $x$ 是最先出现的边，$y,z$ 是另两条边，$t$ 是环量，$w=157/1000$，$F$ 是分段二次函数。选取新势值时，每个单点约束控制一条新边，每对邻点的约束控制一个新三角形。把这些约束写成带常数偏移的平方距离平均值。任取这些约束的概率混合，诱导出邻点权重 $q_i$，加权重心使混合平方距离取到最小值。

方差恒等式把方差下降量分解为对角项、旧边与新环量的亏量，以及行均值和中心化能量。对每对邻点，从较晚端点向后求和，用递减标量包络控制投影后的环量波动与伴随边亏量。再用四次多项式对前缀加权，由投影较小的旧三角形补足边亏量。两项估计与方差恒等式合并，使每个混合的最小值至多为 $-(57/10)\sum_i q_i^2$。有限二次极小极大引理于是给出同一个新势值，满足全部单点和成对约束。邻点团为空时没有约束。归纳后将势乘回 $D$。将 $141421/100000$ 平方并与 $2$ 比较，再作有理数比较，即得三条严格不等式。完整证明由 Lean 内核检查。
:::

分段函数、标量包络与闭合预算的精确定义及有理证书见[全局标量证书源码][global-certificate]。

## E.8.1.10.2 每个有限团数上限的改进

团数上限限制每次插入时的邻点权重个数。即使这些权重尽量均匀，其平方和仍有一个随团数上限变化的正下界。

::: {.theorem #thm-appe-hilbert-global-clique-credit title="有限团数的平方半径改进" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJung.SimpleGraph.IsChordal.exists_hilbert_gain_potential_clique_credit"}
设 $V$ 为有限类型（Finite），$G$ 为 $V$ 上的简单弦图。设 $E$ 为带实内积空间结构的赋范交换加法群。取自然数 $N\ge1$，并假设每个有限团 $S$ 都满足 $\lvert S\rvert\le N+1$。给定 $g:V\times V\to E$ 和实数 $D\ge0$，假设对所有 $i,j\in V$ 有 $g_{ji}=-g_{ij}$，且每个有序三角形 $(i,j,k)$ 都满足 $\|g_{ij}+g_{jk}-g_{ik}\|\le D$。令 $R_N=\sqrt{R^2-57/(10N)}$，其中根式内的 $N$ 按实数计算。则存在 $p:V\to E$，使每条有向边 $ij$ 都满足 $\|g_{ij}+p(i)-p(j)\|\le R_ND$。同时有 $R_N\le R-59/(50N)$，其中右边的 $N$ 也按实数计算。
:::

::: {.proof #pf-appe-hilbert-global-clique-credit}
新顶点与已插入的邻点同属一个团，所以至多有 $N$ 个候选值。对于非空邻点团上的权重，柯西–施瓦茨不等式给出 $\sum_i q_i^2\ge 1/N$。将每个混合的下降量 $57/(10N)$ 用于收紧单点与成对约束，保留同一有序三角形不变量，便可把平方半径从 $R^2$ 降到 $R^2-57/(10N)$。空团无须选取候选值，即可插入顶点。正预算通过缩放处理，零预算通过精确积分处理。线性界右侧对 $N\ge1$ 非负，将它平方后可直接与根式下的数比较。完整证明由 Lean 内核检查。
:::

## E.8.1.10.3 三个团数上限的保留环量界

这里把团数上限和半径绑定为三种取值。$N_k$ 限制插入时已出现的邻点数，$N_k+1$ 限制整张图的团数。

| $k$ | $N_k$ | $N_k+1$ | $R_k$ |
| --- | ---: | ---: | ---: |
| `thirtyOne` | $30$ | $31$ | $22302/10000$ |
| `fiftyOne` | $50$ | $51$ | $22913/10000$ |
| `hundredOne` | $100$ | $101$ | $23434/10000$ |

::: {.theorem #thm-appe-hilbert-global-retained-curl title="三个团数上限的保留环量重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJung.SimpleGraph.IsChordal.exists_hilbert_gain_potential_retained_curl"}
设 $V$ 为有限类型（Finite），$G$ 为 $V$ 上的简单弦图。设 $E$ 为带实内积空间结构的赋范交换加法群。取上表中任一 $k$，并假设每个有限团 $W$ 都满足 $\lvert W\rvert\le N_k+1$。给定 $g:V\times V\to E$ 和实数 $D\ge0$，假设对所有 $i,j\in V$ 有 $g_{ji}=-g_{ij}$，且每个有序三角形 $(i,j,l)$ 都满足 $\|g_{ij}+g_{jl}-g_{il}\|\le D$。则存在 $p:V\to E$，使每条有向边 $ij$ 都满足 $\|g_{ij}+p(i)-p(j)\|\le R_kD$。
:::

::: {.proof #pf-appe-hilbert-global-retained-curl}
将正预算归一为 $1$，沿完全消去序逆向插入顶点。在小团上，保留边亏量之和与固定三角环量平方之和的加权下界。对含新顶点的团，邻点子集对应一个平方距离之和的约束，新三角形的环量决定其常数项。以顶点权重的乘积对旧团不等式求平均，固定边或三角形的系数便是补集上的基本对称多项式。成对平均给出均匀权重处的上界，并以权重的平方偏差控制从均匀值下降的程度。将所得旧团亏量下界代入加权投影恒等式，再用标量证书控制约束的每个概率混合。所得公共中心满足所有子集约束，单点约束给出新边的平方半径界。归纳后取平方根并恢复原尺度。空子集的约束恒成立，零预算仍可精确积分。完整证明由 Lean 内核检查。
:::

## E.8.1.10.4 有限情形的源证明

有限情形先证明单位预算版本。对上一条定理的 $V,G,E,k,g$ 及同样的团数和反对称条件，若每个有序三角形的环量范数至多为 $1$，则存在同一个势 $p$，使每条有向边的残差范数至多为 $R_k$。此步及下列标量引理见配套源码，冻结账本中的定理引用见上面的三个定理框。[`exists_retained_potential`][unit-budget]

- 对实数 $a,b,c$，若 $a>0$ 且 $b^2<4ac$，则对每个实数 $x$ 都有 $c+bx+ax^2>0$。将二次式配方即可。[`quadratic_pos`][quadratic]
- 对实数 $q,b,u,t,H,\ell$，若 $q>0$、$q+b>0$、$\ell^2<4qH$，且 $(\ell-b(t-2u))^2<4(q+b)(H-bu(t-u))$，则对每个实数 $x$ 都有 $-q(x-u)^2+bx\max(t-x,0)<H+\ell(x-u)$。在 $x=t$ 处分段，两边各用一次二次式的判别式条件。[`penalty_affine_lt`][affine]
- 给定参数 $\tau$ 的证书和带有限枚举（Fintype）的指标类型 $I$，若 $\lvert I\rvert\le N_\tau$，且 $p:I\to\mathbb R$ 满足 $\sum_i p_i=1$，则包络 $\mathcal E_\tau(p)$ 严格小于证书裕量的相反数，因而严格小于 $0$。补零至 $N_\tau$ 项后，仿射上界的线性部分求和为零。同样的假设下，任意实数 $L\le\mathcal E_\tau(p)$ 都满足 $L<0$。这些标量结论允许有符号权重。[`envelope_lt_margin`、`envelope_neg`、`closes_mixture`][margin]
- 对上述三种 $k$，取 $\tau$ 为其参数，证书裕量均为 $1/20000$。对带有限枚举（Fintype）的 $I$，若 $\lvert I\rvert\le N_k$，且 $p:I\to\mathbb R$ 满足 $\sum_i p_i=1$，则 $\mathcal E_\tau(p)<-1/20000$。[`finite_envelope_neg`][finite-envelope]

最后，包络把四项输入合成一个混合界。给定参数 $\tau$ 且 $N_\tau>0$，令 $p:I\to\mathbb R$，其中 $I$ 带有限枚举（Fintype）。记 $A=\sum_i p_i^2$、$M=(1-A)/2$、$u_\tau=1/N_\tau$、$P=\sum_i p_i\max(\theta_\tau-p_i,0)$。这里 $r_\tau=R_\tau^2$、$c_\tau=1+1/\mu_\tau$、$\theta_\tau=\sigma_\tau/N_\tau$、$\beta_\tau=c_\tau\theta_\tau$，而 $B_\tau,Q_\tau,K_\tau$、$e_\tau$ 与 $J_\tau$ 分别取源码中的 `credit`、`Q`、`rankCoeff`、`edgeFactor` 与 `distinctUniform N s`，$C_\tau$ 为 `constantTerm`。包络为 $\mathcal E_\tau(p)=C_\tau-Q_\tau(A-u_\tau)+K_\tau P$。设 $B_\tau\ge0$，且实数 $V_0,D_0,T,H,X,F_0$ 满足

$$
\begin{aligned}
V_0 &\le (1+\mu_\tau)(r_\tau M-D_0-c_\tau T)+c_\tau H,\\
B_\tau F_0 &\le (1+\mu_\tau)(D_0+c_\tau T),\\
J_\tau-\binom{s_\tau}{2}e_\tau(A-u_\tau)&\le F_0,\\
c_\tau H+\beta_\tau X&\le c_\tau M+K_\tau P.
\end{aligned}
$$

将这些不等式相加并消去 $D_0,T,H$，得到 $V_0-r_\tau+\beta_\tau X\le\mathcal E_\tau(p)$。这里的二项系数按实数公式 $s_\tau(s_\tau-1)/2$ 计算。这个合成引理本身允许任意 $p$。若 $\tau$ 来自上述 $k$，证书提供 $N_\tau>0$ 和 $B_\tau\ge0$。在同样的四项输入下，若再有 $\lvert I\rvert\le N_k$ 且 $\sum_i p_i=1$，则 $V_0-r_\tau+\beta_\tau X<-1/20000$。[`mixture_le_envelope`、`finite_mixture_neg`][mixture]

## E.8.1.10.5 最优系数

沿用[附录 E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2) 的统一系数定义，$C_{\mathrm{Hilb}}^*$ 是对所有有限简单弦图和所有实内积空间都成立的单位预算系数的下确界。由 [@thm-appe-hilbert-global-sub-jung] 得 $C_{\mathrm{Hilb}}^*\le241361/100000<2.414<1+\sqrt2$。受限系数 $C_{\mathrm{Hilb}}^{(m)}$ 只考虑每个团至多有 $m$ 个顶点的图。

::: {.problem #prob-appe-hilbert-global-optimal title="确定全局最优 Hilbert 系数"}
求 $C_{\mathrm{Hilb}}^*$ 的精确值，并判定是否有某个 $m$ 使 $C_{\mathrm{Hilb}}^{(m)}=C_{\mathrm{Hilb}}^*$。
:::

词核越界见证给出全局下界 $C_{\mathrm{Hilb}}^*>1.53225$。让新顶点提前断开后，计算机辅助的证明把它提高到 $C_{\mathrm{Hilb}}^*>1.558$。两者都见[附录 E.8.1.11](appendix-e-s08-s01-s11-hilbert-euclid-lp-pinned-crossings.md#sec-appe-hilbert-euclid-lp-pinned-crossings)。E.8.1.10.7 节的计算机辅助的证明给出 $C_{\mathrm{Hilb}}^{(6)}<3/2$。全局上界 $2.413469$ 与 $C_{\mathrm{Hilb}}^{(22)}<2$ 仍需各自的证据。

## E.8.1.10.6 有限团数的极限与逐点插入

受限系数怎样趋近全局系数？下面的系数都取非负实数。

**命题（手工推导）。** $C_{\mathrm{Hilb}}^{(m)}$ 随 $m$ 不减，$C_{\mathrm{Hilb}}^*=\sup_mC_{\mathrm{Hilb}}^{(m)}$。$C_{\mathrm{Hilb}}^*$ 与每个 $C_{\mathrm{Hilb}}^{(m)}$ 本身都可行。此外 $C_{\mathrm{Hilb}}^{(1)}=C_{\mathrm{Hilb}}^{(2)}=0$，$C_{\mathrm{Hilb}}^{(3)}=1$。

证明。每个有限图的团数有限，所以一个系数全局可行，当且仅当它对每个 $m$ 都可行。这给出单调性与上确界等式。固定一张图与一个增益，把势投影到增益张成的有限维空间不增大残差。每个连通分支固定一点的势值后，残差有界的势组成紧集，故最小的最大残差可以取到。它不超过每个可行系数，也就不超过它们的下确界。团至多有 $2$ 个顶点的弦图是森林，增益可以精确积分。团至多有 $3$ 个顶点时，沿完全消去序逆向插入顶点，保持残差至多为 $1$。新顶点至多有两个旧邻点，两个候选值相距至多为 $2$，取中点即可。下界来自 [@thm-appe-chordal-exact-hilbert-simplex] 的 $k=2$ 情形。

重建者若事先看到整张图，能否胜过逐点插入、只看当前团的规则？在固定的有限维目标中不能，而且系数不必放宽。

取 $H=\mathbb R^d$、$m\ge1$ 与 $R\ge0$。一个状态是至多 $m$ 个顶点的非空集合 $K$，带斜对称的残差 $x_{ij}\in H$，满足 $\|x_{ij}\|\le R$，每个三角形的环量范数至多为 $1$。一次出题给出非空的 $K'\subseteq K$，$\lvert K'\rvert\le m-1$，一个新顶点 $a$，以及候选值 $c_i\in H$（$i\in K'$），满足 $\|x_{ij}+c_j-c_i\|\le1$。一次应答取 $p\in H$，使每个 $\|c_i-p\|\le R$。新状态是 $K'\cup\{a\}$，$x_{ia}=c_i-p$。令 $S_0$ 为全部状态。若对状态的每次出题都有应答把新状态留在 $S_n$ 中，就把该状态归入 $S_{n+1}$。记 $S_\infty=\bigcap_nS_n$。

**命题（手工推导）。** 单点状态属于 $S_\infty$，当且仅当每个团至多有 $m$ 个顶点的有限弦图上，每个取值于 $H$、环量范数至多为 $1$ 的增益都有残差至多为 $R$ 的势。此时存在一条只依赖当前团的状态与候选值的应答规则，对所有这样的图都成立。

证明。$S_n$ 对取非空子集封闭，且随 $n$ 递减。先证它们是闭集。$S_0$ 显然闭。设 $S_n$ 闭，$S_{n+1}$ 中的状态 $x^k$ 趋于 $x$，$(K',c)$ 是对 $x$ 的出题。令 $c^0_i$ 为 $x_{il}$ 对 $l\in K'$ 的平均，则 $x_{ij}+c^0_j-c^0_i$ 是环量的平均，其中 $l=i,j$ 两项为零，故范数严格小于 $1$。于是 $(1-\varepsilon)c+\varepsilon c^0$ 对充分大的 $k$ 也是对 $x^k$ 的合法出题。应答有界，先令 $k\to\infty$，再令 $\varepsilon\to0$，就得到对 $(K',c)$ 的合格应答。因此对 $S_\infty$ 中的状态，把新状态留在 $S_n$ 的应答组成一列递减的非空紧集，它们有公共点。这个公共点把新状态留在 $S_\infty$。

设单点状态属于 $S_\infty$。沿完全消去序逆向插入顶点 $a$，它的旧邻域是团 $K'$。令 $c_i=g_{ia}+u(i)$，用刚才的规则取 $p$ 并置 $u(a)=p$。新团都含于 $K'\cup\{a\}$，所以每个团的状态始终在 $S_\infty$ 中。旧邻域为空时置 $u(a)=0$。

反过来，对 $n$ 归纳证明：若 $(K,x)\notin S_n$，则有一张含团 $K$ 的有限弦图，每个团至多有 $m$ 个顶点，其增益在 $K$ 上等于 $x$，环量范数至多为 $1$，且没有在 $K$ 上为零的势使残差都至多为 $R$。$n=0$ 时无需证明。设 $(K,x)\notin S_{n+1}$，取一次出题 $(K',c)$，使每个应答 $p$ 的新状态都不在 $S_n$ 中，并由归纳假设取相应的图 $G_p$。把指向 $a$ 的增益都加上 $p$，反向的都减去 $p$，环量不变，$G_p$ 在 $K'\cup\{a\}$ 上的增益成为 $(x,c)$，而满足 $u|_{K'}=0$、$u(a)=p$ 的势都不合格。使合格势存在的 $u(a)$ 组成闭集，因为 $u(a)$ 有界时，含 $a$ 的分支上的合格势也有界，其余分支与 $u(a)$ 无关。所以这种失败在 $p$ 的一个邻域内保持。应答集紧，有限个 $G_{p_1},\dots,G_{p_k}$ 的邻域就能盖住它。把 $K\cup\{a\}$ 与这些图沿团 $K'\cup\{a\}$ 粘合，弦性保持，团仍至多有 $m$ 个顶点，任何 $u(a)$ 都失败。对单点状态用这一结论，并把势平移到在该点为零，便得到反例。

## E.8.1.10.7 完全图与至多六个顶点的团

整张图就是一个团时，系数有多大？

**命题（`手工推导`）。** 设 $n\ge2$，实内积空间 $E\ne0$。增益取值于 $E$ 时，$K_n$ 的最小单位预算系数是 $(n-2)/n$。

证明。令 $p(i)=\frac1n\sum_kg_{ki}$，其中 $g_{ii}=0$。残差 $g_{ij}+p(i)-p(j)$ 是环量 $g_{ki}+g_{ij}-g_{kj}$ 对 $k$ 的平均，$k=i$ 与 $k=j$ 两项为零，故范数至多为 $(n-2)/n$。反过来，取单位向量 $v$，对 $i<j$ 令 $g_{ij}=v$，每个环量都是 $\pm v$。沿有向圈 $1\to2\to\cdots\to n\to1$，势相消，增益之和为 $(n-2)v$，所以 $n$ 个残差中有一个范数至少为 $(n-2)/n$。

完全图因此总用不到系数 $1$。更一般地，若顶点 $o$ 与其余顶点都相邻，取 $p(i)=g_{oi}$，每个残差就是含 $o$ 的三角形的环量，系数 $1$ 已经足够。所以只有当某个连通分支没有这样的顶点时，才需要大于 $1$ 的系数。团至多有六个顶点时，它能比 $1$ 大多少？

**命题（计算机辅助的证明）。**

$$
C_{\mathrm{Hilb}}^{(4)}\le1.231,\qquad C_{\mathrm{Hilb}}^{(5)}\le1.383,\qquad C_{\mathrm{Hilb}}^{(6)}\le1.499<\frac32 .
$$

前两个界改进 [@thm-appe-hilbert-reversal-four-separation] 与 [@thm-appe-hilbert-reversal-five-separation] 中的 $259/200$ 与 $\sqrt{10275/4576}$。[@thm-appe-chordal-exact-hilbert-simplex] 取 $k=m-1$ 给出下界 $\sqrt{2-2/(m-1)}$，向下取整后依次为 $1.1547$、$1.2247$、$1.2649$。

证明。预算为零时增益可以精确积分，故设预算为 $1$。固定 $m$ 与下表中的常数。

| $m$ | $R$ | $(\gamma_3,\kappa_3)$ | $(\gamma_4,\kappa_4)$ | $(\gamma_5,\kappa_5)$ |
| :--- | :--- | :--- | :--- | :--- |
| $4$ | $1.231$ | $(0.769,\,3.778)$ | | |
| $5$ | $1.383$ | $(0.541,\,5.196)$ | $(0.688,\,9.037)$ | |
| $6$ | $1.499$ | $(0.604,\,6.141)$ | $(0.565,\,11.212)$ | $(0.506,\,17.249)$ |

对有 $s\ge3$ 个顶点、残差为 $x_{ij}$ 的团 $Q$，令

$$
\mathcal E(Q)=\sum_{\{i,j\}\subseteq Q}\|x_{ij}\|^2-\gamma_s\sum_{\{i,j,k\}\subseteq Q}\|x_{ij}+x_{jk}+x_{ki}\|^2 .
$$

沿完全消去序逆向插入顶点，并保持两条性质：每个残差的范数至多为 $R$；每个大小为 $3\le s\le m-1$ 的团满足 $\mathcal E(Q)\le\kappa_s$。新顶点没有旧邻点时无需条件。否则设它的旧邻点为 $1,\dots,n$，$1\le n\le m-1$，$c_i$ 是从 $i$ 到新顶点的增益与 $i$ 处的势之和。新残差是 $c_i-p$，环量 $x_{ij}+c_j-c_i$ 与 $p$ 无关。对非空的 $S\subseteq\{1,\dots,n\}$，$\lvert S\rvert\le m-2$，若 $S=\{i\}$，令 $F_S(p)=\|c_i-p\|^2-R^2$；否则令 $F_S(p)$ 为 $S$ 连同新顶点的能量 $\mathcal E$ 减去 $\kappa_{\lvert S\rvert+1}$。我们要找 $p$ 使全部 $F_S(p)\le0$。$n=1$ 时取 $p=c_1$ 即可。

假设没有这样的 $p$。每个 $F_S$ 都是 $\lvert S\rvert\,\|p\|^2$ 加上 $p$ 的仿射函数，所以它们的最大值在数据张成的空间上是强制的凸函数，在某个 $p_*$ 处取到正的最小值。在该点，$0$ 是各起作用函数的梯度的凸组合。由此得到权 $z_S\ge0$，使 $\sum_Sz_SF_S(p)>0$ 对每个 $p$ 成立，再归一化为 $\sum_Sz_S\lvert S\rvert=1$。令 $w_i=\sum_{S\ni i}z_S$，则 $\sum_iw_i=1$。全部条件在旧顶点重新编号下不变，故可设 $w_1\ge\cdots\ge w_n$。这些 $w$ 组成一个单纯形，计算把它逐次二分成有限个小单纯形。

对顶点为 $w^1,\dots,w^n$ 的每个小单纯形，证书给出满足 $\sum_iw^0_i=1$ 的有理点 $w^0$，以及 $n$ 个函数 $Y_i$。每个 $Y_i$ 是一个常数加上关于残差 $x_{ij}$ 与差 $c_i-c_1$ 的二次型。记 $m_0=\sum_iw^0_ic_i$，一切合法数据都满足

$$
F_S(m_0)\le\sum_{i\in S}Y_i\quad(\text{每个 }S),\qquad \sum_iw^v_iY_i\le0\quad(v=1,\dots,n).
$$

若 $w$ 落在这个小单纯形中，它就是各 $w^v$ 的凸组合，于是 $\sum_Sz_SF_S(m_0)\le\sum_Sz_S\sum_{i\in S}Y_i=\sum_iw_iY_i\le0$，与 $p=m_0$ 处为正矛盾。所以合格的 $p$ 存在，归纳得以继续。

上面每个不等式的证书是一组非负乘子，分别对应旧条件 $\|x_{ij}\|^2\le R^2$、$\mathcal E(Q)\le\kappa_s$ 与环量范数平方的上界 $1$。取不等式的右边减左边，再减去这些条件的余量与相应乘子之积，剩下一个非负常数加一个半正定二次型，后者对任何内积空间中的向量都非负。小单纯形的个数如下。

| $m$ | $n=2$ | $n=3$ | $n=4$ | $n=5$ |
| :--- | ---: | ---: | ---: | ---: |
| $4$ | $2$ | $49$ |  |  |
| $5$ | $1$ | $5$ | $87$ |  |
| $6$ | $1$ | $2$ | $6$ | $94$ |

两个不共用代码的程序用精确的整数运算检查了全部乘子、半正定性与二分过程。一个直接组装系数矩阵，从中减去一个整数三角矩阵与其转置的乘积，检查差是对角占优的。另一个在整数构形上求二次型的值，用极化还原矩阵，再经整数三角合同变换来检验。三个上界只依赖上面的论证与这次计算，不使用冻结定理。

[global-certificate]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungCertificate.lean#L72
[unit-budget]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L701
[quadratic]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L79
[affine]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L87
[margin]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L127-L192
[finite-envelope]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L305
[mixture]: https://github.com/the-omega-institute/trureturing/blob/8cb826a0a80a9e3bff77cd9126e1c3314d23e974/D5/S3/Combinatorics/Graph/Chordal/Reconstruction/HilbertGlobalSubJungFinite.lean#L313-L348
