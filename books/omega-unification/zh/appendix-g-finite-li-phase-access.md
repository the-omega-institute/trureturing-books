# 有限李系数估计与相位访问

沿用原持续零点条目分布，让每批原生双弧实验共用同一个带符号条目，在下述有限谐波制备条件下，固定阶李系数可以由有界评分估计。有限谐波展开精确消去原出现律的逆平方权重；有限份相位态提供衰减谐波，评分补偿该衰减。下面先给出固定探测器与完整均值证明，再算明副本、查询及评分费用，最后定位精确原生相位仍需满足的制备条件。数学推导标为 `ARGUED`，实验制备与读出保留 `MODEL` 身份。

## 李系数与原生辨路亏额

<a id="mirror-arc-qomega-route-li-deficit"></a>

**在两条原生弧上，可以把黎曼零点的正性具体读成什么？** `MODEL / ARGUED` 采用书中核验的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)，对每个非平凡零点取 $z_\rho=1-1/\rho$。它的模为一，所以 $C=\operatorname{Re}z_\rho^n$ 落在 $[-1,1]$。在[切向探针辨路实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count)开始前，以概率 $(1+C)/2$ 取切向 $e_2$，其余取 $e_3$。同一组副本共用这一次选择和那一枚隐藏旋子。两种初始切向对交换两路的输出轴，因此两路密度矩阵之差恰乘上 $C$。固定原有结果标签，辨路成功率为 $1/2+g_t C$；若知道标定值并可对调结果标签，最佳值为 $1/2+g_t|C|$。

以确定切向时的 $1/2+g_t$ 为基准，把固定读法的成功率亏额按共轭零点成对、计重数相加，得到

$$
 \sum_{\rho} g_t(1-\operatorname{Re}z_\rho^n)=g_t\lambda_n .
$$

每个亏额非负，远处衰减为 $O_n(|\operatorname{Im}\rho|^{-2})$。等式右侧的 $\lambda_n$ 是经典李系数，左侧是跨标定的总和。这里把算术相位写进制备概率，是实验明定的输入。

`NUM` 固定读法第一次值得交换标签发生在 $n=23$。正零点的相位 $\theta_j=2\arctan(1/(2\gamma_j))$ 随高度递减，首个相位满足 $\pi/(2\theta_1)=22.2120321\ldots$。在 $n=23$ 时 $23\theta_1<\pi$ 且 $23\theta_2<\pi/2$，故恰有最低的共轭一对要对换。取两份态，$g_2=1/8$。第 $22$ 阶两种总亏额同为 $1.31233102\ldots$，第 $23$ 阶分别为 $1.42627148\ldots$ 和 $1.39842403\ldots$。这些总量由 $\log\xi(1/(1-u))$ 的系数独立算得。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473720)

## 有限谐波下的有界估计器

<a id="mirror-arc-qomega-route-fejer-estimator"></a>

**按原来的持续零点条目分布抽样，能否用有界的原生读数估计同一个李系数？** `MODEL / ARGUED` 可以，条件是能独立选择所需的有限谐波制备，并保留设置标签和事后评分的真实路线记录。前段的李恒等式是跨标定的无权总和；按概率抽读同阶亏额，则得到带权均值。有限 Fejér 展开将这个权重精确吸收到已知系数中，每批只需制备一个谐波、读取一次固定的二值探测器。

固定整数 $n\ge1,t\ge2$ 和宽度 $b>0$。以 $o$ 标记每一个非平凡零点的带符号解析条目，重零点按重数逐项保留。由前段引入的 RH，写 $\rho_o=1/2+i\gamma_o$，令随机条目 $O$ 服从原来的完整持续分布

$$
\begin{aligned}
p_o&=\Pr(O=o)=\frac{A}{b^2+\gamma_o^2},\qquad
A=\frac{b}{Z_b(0)}>0,\qquad \sum_o p_o=1,\\
\theta_o&=2\arctan\frac1{2\gamma_o},\qquad
C_j(o)=\cos(j\theta_o),\qquad d_j(o)=1-C_j(o).
\end{aligned}
$$

这里 $Z_b(0)=\sum_o b/(b^2+\gamma_o^2)$，$A$ 是[原泊松制备](ch03-s04-poisson-preparations-and-clock-readouts.md)的已知归一化常数，正负纵标及每个重数都不合并。$\lambda_n=\sum_o d_n(o)$ 沿用前段的实李系数约定，即正纵标计重数之和的两倍；下文证明此实级数收敛。

把制备权限明确记为 $H_{\rm fin}$：从与 $O$ 独立的有限抽签中选一个设置 $J$；给定 $O=o,J=j$，以概率 $(1+C_j(o))/2$ 取切向 $e_2$，否则取 $e_3$。这一切向只抽一次，两路用同一制备律、先验各半；一枚独立均匀八卦旋子与切向选择一起由全部 $t$ 份自旋共享。制备侧可读取条目来设置这枚硬币。探测器固定，不获知 $O,J$ 或真实路线，先给出路线猜测；之后才用保留的真实路线计算正确性位 $U\in\{0,1\}$，用保留的 $J$ 评分。未选谐波没有测量结果，也不抽样基准路线或假定跨谐波耦合。

令 $\delta=b^2-1/4$，定义完全已知的系数

$$
\begin{aligned}
a_0&=n+2\delta,\qquad
a_j=2(n-j)\quad(1\le j<n),\qquad a_n=-2\delta,\\
S_n&=\sum_{j=1}^n|a_j|=n(n-1)+2|\delta|,\qquad
c=\frac{g_t a_0}{2A}.
\end{aligned}
$$

当 $S_n>0$ 时，只在 $a_j\ne0$ 的设置中以概率 $|a_j|/S_n$ 抽取 $J$。用[原八卦辨路实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count)的同一个 $g_t$，实际收益和结论是

$$
\begin{aligned}
X&=c+\frac{S_n}{2A}\operatorname{sgn}(a_J)(U-1/2),\\
X&\in\left\{c-\frac{S_n}{4A},\ c+\frac{S_n}{4A}\right\},\\
\mathbb E[X\mid O=o]&=\frac{g_t d_n(o)}{p_o},\qquad
\mathbb E X=g_t\lambda_n,\qquad
\operatorname{Var}X\le\frac{S_n^2}{16A^2}.
\end{aligned}
$$

所以 $X/g_t$ 估计 $\lambda_n$，方差至多 $S_n^2/(16A^2g_t^2)$。系数不使用未知的 $\lambda_n$，收益可以为负，并非成功概率。这个高度一致的界针对固定的 $n,t$。

**固定探测器怎样产生评分位？** 令 $P_a$ 投影到沿轴 $a$ 的两态 $|+a\rangle^{\otimes t},|-a\rangle^{\otimes t}$ 的张成空间。给两条路线选定标签，使轴向输入的平均态为 $\sigma_0=(P_y+P_z)/4$、$\sigma_1=(P_x+P_y)/4$，故 $D_t=\sigma_0-\sigma_1=(P_z-P_x)/4$。这正是[原八卦辨路实验](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count)的共享旋子分布。两组轴态的重叠矩阵仅差行列相位即为

$$
2^{-t/2}\begin{pmatrix}1&1\\1&(-1)^t\end{pmatrix}.
$$

奇数 $t$ 时两个奇异值均为 $2^{(1-t)/2}$；偶数 $t$ 时为 $2^{1-t/2},0$。每个奇异值 $s$ 所对应的两投影之差在主角平面上有迹零、行列式 $-(1-s^2)$，故贡献本征值 $\pm\sqrt{1-s^2}$；交叠处的零值略去。因此 $\|D_t\|_1=4g_t$，其中

$$
g_t=\begin{cases}
\tfrac14\sqrt{1-2^{1-t}},&t\text{ 为奇数},\\[2pt]
\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ 为偶数}.
\end{cases}
$$

特别地 $g_1=0$、$g_2=1/8$，每个有限 $t\ge2$ 均有 $0<g_t<1/4$。共享切向硬币后，两路为 $\tau_0(C)=(\sigma_0+\sigma_1)/2+CD_t/2$、$\tau_1(C)=(\sigma_0+\sigma_1)/2-CD_t/2$。取 $Q_t=\operatorname{sgn}D_t$，在核上取零；测量效应 $M=(I+Q_t)/2$ 猜路线零，$I-M$ 猜路线一。在核上这就是公平抽签。由 $\operatorname{Tr}D_t=0$ 和 $\operatorname{Tr}(Q_tD_t)=\|D_t\|_1$，

$$
\begin{aligned}
q(C)&=\frac{\operatorname{Tr}(M\tau_0(C))+\operatorname{Tr}((I-M)\tau_1(C))}{2}\\
&=\frac12+\frac C2\operatorname{Tr}(MD_t)=\frac12+g_t C.
\end{aligned}
$$

因此 $\mathbb E[U\mid o,J=j]=q(C_j(o))$。若把评分记录也写进状态，令 $Z=\operatorname{diag}(1,-1)$，$\omega_t(C)=\tfrac12\sum_{r=0}^1|r\rangle\langle r|\otimes\tau_r(C)$，则成功效应为 $F_t=(I+Z\otimes Q_t)/2$。这是自旋猜测后再与经典路线比较的记账方式；真实路线没有提前交给探测器。若连评分记录也丢弃，等先验平均态 $(\tau_0(C)+\tau_1(C))/2$ 与 $C$ 无关，未标记的猜测位不能当作 $U$。

**有限展开为什么恰好消去逆平方权重？** 直接相除得 $z_o=(\gamma_o^2-1/4+i\gamma_o)/(\gamma_o^2+1/4)=e^{i\theta_o}$，且 $d_1(o)=1/[2(\gamma_o^2+1/4)]$。因 $1-z^n=(1-z)\sum_{r=0}^{n-1}z^r$、$d_n=|1-z^n|^2/2$，有 $d_n=d_1 F_n$，其中未归一化的 Fejér 多项式为

$$
\begin{aligned}
F_n(\theta)&=\left|\sum_{r=0}^{n-1}e^{ir\theta}\right|^2
=n+2\sum_{j=1}^{n-1}(n-j)\cos(j\theta),\\
\frac{d_n(o)}{p_o}
&=\frac{F_n(\theta_o)+2\delta d_n(o)}{2A}
=\frac{a_0+\sum_{j=1}^n a_jC_j(o)}{2A}.
\end{aligned}
$$

第一式展开双重和后，差为零的项有 $n$ 个，差为 $\pm j$ 的项各有 $n-j$ 个；通常归一化的 Fejér 核是 $F_n/n$。第二式用 $b^2+\gamma_o^2=(\gamma_o^2+1/4)+\delta$。它是逐条目的有限恒等式，未交换任何无穷求和。再对唯一选中的设置平均，

$$
\begin{aligned}
\mathbb E[X\mid o]
&=c+\frac{S_n}{2A}\sum_{j:a_j\ne0}\frac{|a_j|}{S_n}
 \operatorname{sgn}(a_j)g_tC_j(o)\\
&=\frac{g_t}{2A}\left(a_0+\sum_{j=1}^n a_jC_j(o)\right).
\end{aligned}
$$

这证明条件均值。令 $r=S_n/(4A)$，真实的二值结果满足 $(X-c)^2=r^2$，所以条件方差等于 $r^2-(g_td_n(o)/p_o-c)^2$，全分布方差等于 $r^2-(\mathbb EX-c)^2$，均不超过 $r^2$。两个端点都实际可取，因为每个已选设置都有 $0<q(C_j)<1$。特别地，$F_t$ 在公平平局处并非投影；第一矩算子的平方不能代替实际收益的第二矩。这里的方差直接来自两个数值端点。

**从有限条目到完整原分布。** 黎曼—冯·曼戈尔特计数对带符号计重数的 $N(R)=\#\{o:0<|\gamma_o|\le R\}$ 给出 $N(R)=O(R\log(2+R))$，以及 $N(2R)-N(R)\sim R\log R/\pi$。有限展开的模长界给 $0\le d_n\le n^2/[2(\gamma_o^2+1/4)]$。在每个壳层 $2^\ell R<|\gamma_o|\le2^{\ell+1}R$，$p_o$ 和固定 $n$ 的 $d_n(o)$ 均为 $O((2^\ell R)^{-2})$，条目数为 $O(2^\ell R\log(2+2^\ell R))$。累加 $2^{-\ell}\log(2+2^\ell R)/R$，得到遗漏概率 $\epsilon_R=O(\log(2+R)/R)$ 及遗漏实李和 $\sum_{|\gamma_o|>R}d_n(o)=O_n(\log(2+R)/R)$。

令 $\mathcal O_R=\{o:|\gamma_o|\le R\}$、$m_R=\sum_{\mathcal O_R}p_o=1-\epsilon_R$、$\bar C_{j,R}=\sum_{\mathcal O_R}p_oC_j(o)$，均保留原权重。有限等式是

$$
\begin{aligned}
\mathbb E[X\mathbf1_{\{O\in\mathcal O_R\}}]
&=\frac{g_t}{2A}\left(a_0m_R+\sum_{j=1}^n a_j\bar C_{j,R}\right)\\
&=g_t\sum_{o\in\mathcal O_R}d_n(o).
\end{aligned}
$$

常数项是 $a_0m_R$。因 $a_0>0$，令 $B=c+r$，则 $|X|\le B$，遗漏一阶矩的绝对值至多 $B\epsilon_R$，遗漏二阶矩至多 $B^2\epsilon_R$。令 $R\to\infty$ 即得完整均值与有限方差。这一截断只用于证明，既不重新归一化抽样，也不要求仪器有条目筛选器。

**边界。** $S_n=0$ 恰在 $n=1,b=1/2$。此时不用抽谐波，取常数 $X=g_t/(2A)$；恒等式 $d_1/p_o=1/(2A)$ 和原分布归一化已给出 $\lambda_1=1/(2A)$，信息来自已知归一化常数。当 $n=1,b\ne1/2$ 时只用 $J=1$，收益为 $g_t(1+2\delta)/(2A)-(\delta/A)(U-1/2)$。当 $b=1/2,n\ge2$ 时顶阶系数 $a_n$ 消失，只需 $1,\ldots,n-1$ 阶。若 $t=1$，各 $P_a=I$、$D_1=0$、$g_1=0$；取 $X=0$ 表示零原生目标，不除以 $g_1$。若 $d_n(o)=0$，只是条件目标 $g_td_n(o)/p_o=0$，随机 $X$ 不必逐次为零。在 $C_n=-1$ 处固定标签的亏额为 $2g_t$，交换标签的亏额则为零；本构造始终用 $C_j$ 而非 $|C_j|$。所有界都固定 $n,t$，不提供同时对所有阶的一致界。

**为何不能直接放大同阶共同读数？** 在同一 $n$ 的基准态和标定态上使用同一个自伴评分算子 $W_o$，即便容许它依赖条目，仍有 $\omega_t(1)-\omega_t(C_n)=d_n Z\otimes D_t/4$，迹为零、迹范数为 $2g_td_n$。若 $W_o$ 的谱直径为 $\ell_o$，减去谱中点后范数为 $\ell_o/2$，迹对偶性遂给

$$
\left|\operatorname{Tr}W_o[\omega_t(1)-\omega_t(C_n)]\right|
\le \ell_o g_td_n.
$$

当 $d_n>0$，要得到 $g_td_n/p_o$，必有 $\ell_o\ge1/p_o$；$(F_t-I/2)/p_o$ 达到此谱直径与目标差。高处 $\theta_o=1/\gamma_o+O(\gamma_o^{-3})$，故 $d_n/p_o\to n^2/(2A)>0$，且充分高处 $d_n>0$、$p_o\to0$。因而，谱直径一致有界的共同评分算子族无法在每个条目上实现规定的读数差。有限谐波构造使用已知基线和另行抽取的制备，不要求这一共同读数差。

**逆权的实际噪声有什么不同？** 给定同一 $o$，设基准正确性位 $U_B$、同阶位 $U_C$ 的均值分别为 $q(1)$、$q(C_n(o))$。对任意二值耦合，记 $\alpha_o=\Pr(U_B=1,U_C=0\mid o)$、$\beta_o=\Pr(U_B=0,U_C=1\mid o)$、$r_o=\alpha_o+\beta_o$。由边缘均值 $\alpha_o-\beta_o=g_td_n$，故 $r_o\ge g_td_n$。对 $Y=(U_B-U_C)/p_o$，非负求和精确给出

$$
\mathbb E|Y|=\sum_o r_o,\qquad
\mathbb E Y^2=\sum_o\frac{r_o}{p_o}
\ge g_t\sum_o\frac{d_n(o)}{p_o}=\infty.
$$

末式用上面的正极限及无穷多个不同高度。条件独立时，$\alpha_o=q(1)[1-q(C_n)]$、$\beta_o=[1-q(1)]q(C_n)$ 均趋于 $q(1)[1-q(1)]>0$，所以 $\mathbb EY_+=\sum_o\alpha_o=\infty$、$\mathbb EY_-=\sum_o\beta_o=\infty$，全分布带符号均值未定义。一般耦合恰在 $\sum_o r_o<\infty$ 时可积，此时才能求和条件均值而得 $\mathbb EY=g_t\lambda_n$。额外取与 $O$ 独立的 $V\sim\operatorname{Unif}[0,1]$，抽象耦合 $U_B=\mathbf1_{\{V\le q(1)\}}$、$U_C=\mathbf1_{\{V\le q(C_n)\}}$ 达到 $r_o=g_td_n$，可积但二阶矩仍无穷；原生协议没有自动提供这种耦合。

**单一谐波的精确边界。** 若只制备原来的 $\omega_t(C_n(o))$，固定有界测量和数值评分不依赖条目，任何均值都因状态对 $C_n$ 仿射而形如 $\alpha+\beta C_n(o)$。当 $n\ge2,t\ge2$ 时，它不能在每个实际条目上等于 $g_td_n(o)/p_o$：否则由有限展开，两者之差这个三角多项式在无穷多个趋于零的不同正相位上消失，解析性迫使它恒为零；但其 $\cos((n-1)\theta)$ 系数为 $g_t/A\ne0$，与余弦正交性矛盾。$n=1$ 正是上面的仿射单设置或常数例外。此结论限定逐条目、单一制备的结构表示，不排除单个总体数值巧合、直接使用已记录条目的算术或有限谐波权限。这里证明的是 $H_{\rm fin}$ 下的手工数学；制备与评分仍属 `MODEL`，其物理选择并不由 RH 决定。

## 有限相位输入与实际零点支撑

<a id="mirror-arc-qomega-route-finite-phase-access"></a>

**有限份相位态能提供估计器所需的谐波吗？** `MODEL / ARGUED` 可以提供衰减后的谐波，并以显式增大的有界评分保持同一个条件李均值。对第 $j$ 阶，恰用 $j$ 份相位态时的最大可见度为 $2^{1-j}$；当 $j\ge2$ 时，任意有限份未知相位态都不能确定地产生全可见度硬币。另行提供可重复调用的相位门，则恰需 $j$ 次调用。下面将这两个访问条件接到[有限 Fejér 估计器](#mirror-arc-qomega-route-fejer-estimator)，保留同一个条目 $O$、原分布 $p_o$、系数 $a_j$、固定探测器和 $g_t$。以下论证是书面手工推导，物理制备条件仍标为 `MODEL`。

**两种相位输入。** 副本接口 $S$ 在隐藏旋子作用之前，为同一个持续条目 $o$ 提供至多 $N$ 份条件张量积态

$$
|\psi(\theta_o)\rangle^{\otimes N},\qquad
|\psi(\theta)\rangle=\frac{|0\rangle+e^{i\theta}|1\rangle}{\sqrt2}.
$$

所有副本共享已校准的 $X,Y$ 相位参考。允许与 $\theta$ 无关的有限仪器、辅助态和经典随机性，每次运行均输出并计入一个符号。制备者负责条目与相位的关联；处理仪器不读取条目，也不按未知相位调门。这里提供的是新鲜副本，不是复制一份未知态。查询接口 $Q$ 则额外提供同一未知相位的可重复门 $V(\theta)=\operatorname{diag}(1,e^{i\theta})$，每次普通调用 $V$ 或 $V^\dagger$ 各计一次，另有固定已校准的制备和读出。这不免费提供相干选择 $V$ 与 $V^\dagger$ 的直和门，也不假定未知门的受控版本。

**实际 RH 支撑为何足够？** 正纵标给出 $\theta_\gamma=2\arctan(1/(2\gamma))$。黎曼—冯·曼戈尔特计数保证正零点高度无界；解析零点在紧集内孤立且重数有限，故存在无穷多个不同高度，给出趋于零的不同相位。每个原条目都有 $p_o>0$，所以原分布下几乎处处的逐条目恒等式在每个条目成立。若有限 Laurent 多项式在这些 $z_o=e^{i\theta_o}$ 上消失，乘以足够高次的 $z$ 就得到有无穷多个不同根的普通多项式，因此它恒为零。后面在 $0$ 和 $\pi/j$ 检验固定效应的公式，由这个代数延拓支持，并未把这些测试角当作实际可制备的零点相位。

任一 $N$ 副本有限仪器的事件都可拉回为输入上的效应 $0\le E\le I$。归一化对称重量态 $|D_k\rangle$ 将输入写为

$$
|\Psi_N(\theta)\rangle
=\sum_{k=0}^N\sqrt{\binom Nk/2^N}\,e^{ik\theta}|D_k\rangle.
$$

于是事件概率 $\langle\Psi_N|E|\Psi_N\rangle$ 的三角次数至多为 $N$；固定辅助系统、有限反馈和经典混合都已包含在效应拉回中。有界数值评分同样拉回为有界自伴算子。因此上述实际支撑延拓也适用于概率和评分的条件均值。

## 副本的可见度与成功分支

**最少副本下的精确可见度。** 设输出符号 $B_j$ 要满足 $\mathbb E[B_j\mid o]=v\cos(j\theta_o)$，$j\ge1$。非零 $v$ 必须有 $N\ge j$。对全可见度 $v=1$，延拓后的效应在 $|\Psi_N(0)\rangle$ 上期望为一，在 $|\Psi_N(\pi/j)\rangle$ 上为零。正性迫使效应固定前一向量、消去后一向量，两者应正交。然而它们的重叠模为 $\cos(\pi/(2j))^N$，当 $j\ge2$、$N$ 有限时严格为正，矛盾。$j=1$ 时一份态测 $X$ 即可，$N=0$ 只能给常数。

当 $N=j$，令符号算子 $B=2E-I$，则 $\|B\|\le1$。其期望的 $e^{ij\theta}$ 系数只有一项 $2^{-j}\langle0^j|B|1^j\rangle$。与 $v/2$ 比较得 $|v|\le2^{1-j}$。令

$$
A_j=|0^j\rangle\langle1^j|+|1^j\rangle\langle0^j|,
\qquad E_\pm=(I\pm A_j)/2.
$$

$A_j$ 在这两个向量的张成空间上交换它们，在正交补上为零，故是范数一的自伴算子，给出合法二值效应，恰有均值 $2^{1-j}\cos(j\theta)$。混入公平符号或反号可实现所有更小的绝对可见度。$N>j$ 时可忽略多余副本得到同一可见度；任意有限 $N$ 的全可见度不可能性仍成立。这里不求一般 $N>j$ 的最优可见度。

这个最少副本构造只需局部测量。均匀选一个偶数大小的子集 $S\subseteq\{1,\ldots,j\}$，在 $S$ 中测 $Y$，其余测 $X$，将所有测量符号相乘，再乘 $(-1)^{|S|/2}$。给定同一 $o$ 的张量独立性使均值为

$$
\frac1{2^{j-1}}\sum_{|S|\ {\rm even}}(-1)^{|S|/2}
 (\sin\theta)^{|S|}(\cos\theta)^{j-|S|}
=2^{1-j}\operatorname{Re}(\cos\theta+i\sin\theta)^j
=2^{1-j}\cos(j\theta).
$$

用 $j-1$ 枚公平位选择前 $j-1$ 个位置，末位补齐偶校验即可。每次都返回 $\pm1$，没有纠缠门或成功分支筛选。只反复测 $X$ 所得的新鲜条件独立一阶位是另一种输入记录：其 $j$ 位乘积均值为 $\cos^j\theta$，一般不是 $\cos(j\theta)$。若每份还独立重抽条目，连这个条件幂也变成不同条目平均的乘积。

**只给第一轴读数也有有限转换。** 局部 $X/Y$ 方案不是提供衰减谐波的必要接口。若只给同一条目下新鲜条件独立的 $X$ 位，令其正号概率为 $p=(1+\cos\theta)/2$。切比雪夫多项式 $T_j$ 满足 $T_j(\cos\theta)=\cos(j\theta)$，这是由余弦加法公式的递推 $T_{j+1}(x)=2xT_j(x)-T_{j-1}(x)$、$T_0=1,T_1=x$ 得到的。次数至多 $j$ 的 Bernstein 基张成全部同次多项式，故有唯一实系数 $\beta_k$ 使

$$
T_j(2p-1)=\sum_{k=0}^j\beta_k\binom jk p^k(1-p)^{j-k}.
$$

该基的线性无关性可在 $p<1$ 时除以 $(1-p)^j$，再置 $u=p/(1-p)$，化为单项式的线性无关性。两端给出 $\beta_0=(-1)^j,\beta_j=1$，故 $M_j=\max_k|\beta_k|\ge1$。读取 $j$ 位中的正号数 $K$，再按已知概率 $(1+\beta_K/M_j)/2$ 输出正号，则不丢弃任何运行的符号均值为 $\cos(j\theta)/M_j$。条件二项分布直接证明此式。因此这类输入也能以已知正可见度接入下面的评分；单纯把位相乘得不到高次谐波，并不构成一般转换的不可能性。这一转换不声称达到最佳可见度。

**成功分支不能免费归一化。** 假设有限副本仪器给出成功的正负两支和失败，成功总概率为 $s(\theta_o)>0$，成功条件下的符号均值恰为 $\cos(j\theta_o)$。令 $h$ 为未归一化的正负概率之差。$s,h$ 的次数至多为 $N$，且实际支撑延拓给 $h=s\cos(j\theta)$。若非零实三角多项式 $s$ 的最高次数为 $d$，乘积最高项系数为 $s_d/2$，不能抵消，所以 $d+j\le N$。特别地 $N=j$ 强迫成功概率是常数。成功符号算子也是收缩，其最高 Fourier 系数又给出

$$
0<s\le2^{1-j}\qquad(N=j).
$$

取 $|G_\pm\rangle=(|0^j\rangle\pm|1^j\rangle)/\sqrt2$ 的两个投影作成功效应，得到未归一化概率 $2^{-j}(1\pm\cos(j\theta))$，达到这个上界。失败也保留并返回公平符号，整体效应就恢复为 $(I\pm A_j)/2$，可见度仍为 $2^{1-j}$。若最多尝试 $K$ 个新鲜 $j$ 副本块、首个成功后停止、全部失败时公平输出，则可见度为 $1-(1-2^{1-j})^K$，最多耗用 $jK$ 份；$j\ge2$ 时有限 $K$ 仍小于一。无限重试的平均副本数为 $j2^{j-1}$，最坏数目无界。一般成功率 $s(o,J)$ 会把保留样本的原联合权重 $p_ow_J$ 改为正比于 $p_ow_Js(o,J)$；即使这里成功率与条目无关，每次失败后重抽 $J$ 仍会按 $2^{1-J}$ 重加权谐波。下面的全运行评分不作这种修改。

## 衰减补偿与资源费用

**同一探测器怎样消去可见度？** 对活动集 $I_n=\{1\le j\le n:a_j\ne0\}$，只需已知 $0<v_j\le1$ 和保留每次运行的符号均值 $v_jC_j(o)$。令

$$
T_v=\sum_{j\in I_n}\frac{|a_j|}{v_j},\qquad
w_j=\frac{|a_j|}{v_jT_v},\qquad
X_v=c+\frac{T_v\operatorname{sgn}(a_J)}{2A}(U-1/2).
$$

在 $T_v>0$ 时独立于 $O$ 按 $w_j$ 抽 $J$，用一个符号选 $e_2$ 或 $e_3$，供整批 $t$ 份自旋共享。仍只抽一枚独立均匀八卦旋子，两路线先验各半，使用原探测器、原标签和公平核平局。探测器不接收条目、$J$、相位副本或制备符号；$J$ 和真实路线只在猜测后用于评分。原来的仿射计算 $q(C)=1/2+g_tC$ 因而给出

$$
\begin{aligned}
\mathbb E[U\mid o,J=j]&=1/2+g_tv_jC_j(o),\\
\mathbb E[X_v\mid o]
&=c+\frac{g_tT_v}{2A}\sum_{j\in I_n}w_j\operatorname{sgn}(a_j)v_jC_j(o)\\
&=\frac{g_t}{2A}\left(a_0+\sum_{j=1}^na_jC_j(o)\right)
=\frac{g_td_n(o)}{p_o}.
\end{aligned}
$$

这是对每个原条目的恒等式，系数只用 $n,b,A$ 与已知可见度，不使用 $\lambda_n$。记 $r_v=T_v/(4A)$，实际收益及方差为

$$
\begin{aligned}
X_v&\in\{c-r_v,c+r_v\},\qquad \mathbb EX_v=g_t\lambda_n,\\
\operatorname{Var}(X_v\mid o)&=r_v^2-(g_td_n(o)/p_o-c)^2,\\
\operatorname{Var}X_v&=r_v^2-(g_t\lambda_n-c)^2\le r_v^2.
\end{aligned}
$$

因为 $0<g_t<1/4$，两种正确性结果在每个 $o,J$ 都有正概率，两个端点均实际可取。恒等式 $(X_v-c)^2=r_v^2$ 直接给出方差；上界取等恰在对应的平方项为零时。这些端点是可以为负的评分，不是概率。在同一单谐波抽签评分类 $c+a_J(U-1/2)/(2Aw_Jv_J)$ 中，半径为 $\max_j|a_j|/(4Aw_jv_j)$。若它不超过 $L/(4A)$，则 $w_j\ge|a_j|/(Lv_j)$，求和得 $L\ge T_v$，等号恰由上述活动集权重达到。这一最优性只针对该评分类。

**副本、探针与评分的费用。** 用上述局部构造 $v_j=2^{1-j}$ 时，

$$
\begin{aligned}
T_n&=\sum_{j=1}^{n-1}(n-j)2^j+|\delta|2^n
=2^n(2+|\delta|)-2n-2,\\
m&=\begin{cases}
n,&\delta\ne0,\\
n-1,&\delta=0,\ n\ge2,\\
0,&\delta=0,\ n=1.
\end{cases}
\end{aligned}
$$

有限和公式由 $\sum_{j=1}^{n-1}(n-j)2^j=2^{n+1}-2n-2$ 得到：两边在 $n=1$ 都为零，增加 $n$ 时都增加 $\sum_{j=1}^{n}2^j=2^{n+1}-2$。每批最多需 $m$ 份原相位态和另外 $t$ 份原生辨路自旋；抽中 $J=j$ 时仅测 $j$ 份，另用 $j-1$ 枚公平选择位。平均耗用副本数为 $\sum_jjw_j\le m$。评分半径为 $T_n/(4A)$，方差上界为 $T_n^2/(16A^2)$。这个最少副本的局部实现具有显式指数评分费用；它不是允许更多副本时的普遍费用下界。一般副本数的可见度优化及联合测量的电路编译另属问题。

当 $m>0$，上述条件目标的最高非零谐波恰为 $m$。若唯一带相位输入是 $N$ 份 $S$ 副本，任何有界、条目无关的处理和评分的条件均值次数至多为 $N$；实际支撑延拓遂迫使 $N\ge m$。局部构造达到这个最坏副本数下界。这里要求每个条目的条件恒等式，不是容许预先把未知总体答案写成常数的无条件估计问题。若另行提供 $M$ 批相互独立的完整运行，平均评分方差至多为 $r_v^2/M$；估计 $\lambda_n$ 时仅在 $t\ge2$ 除以 $g_t$。这不是时间平均断言，也未给出相位源制备的物理耗时。

## 重复查询与原分布极限

**重复相位门的替代费用。** 在 $Q$ 中先制备 $|+\rangle$，对同一比特调用 $V(\theta)$ 共 $j$ 次，再测 $X$，得到全可见度 $\cos(j\theta)$。每次查询的密度矩阵共轭至多增加一阶 Fourier 次数；与相位无关的信道、测量和经典分支求和保持次数界。因此最坏 $q$ 次调用的有界输出次数至多为 $q$，实际支撑延拓给 $q\ge j$，对条件李目标则给 $q\ge m$。构造分别达到这两个界。取 $v_j=1$ 即恢复 $T_v=S_n$ 的原评分，只需最多 $m$ 次查询和 $t$ 份探针。$V$ 的 $\mathrm{SU}(2)$ 代表 $e^{-i\theta Z/2}$ 只差整体相位，普通非受控调用不受影响；相干控制时的相对相位需要另外规定接口。副本源与重复查询源是分别声明的资源。

**原分布极限和退化情形。** 仍对每个带符号解析条目计重数，不筛除或重抽标记。沿用 $m_R,\bar C_{j,R},\epsilon_R$，条件恒等式给出

$$
\mathbb E[X_v\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+\sum_ja_j\bar C_{j,R}\right)
=g_t\sum_{o\in\mathcal O_R}d_n(o).
$$

前段壳层证明给 $\epsilon_R=O(\log(2+R)/R)$，李尾和为 $O_n(\log(2+R)/R)$。用 $|X_v|\le c+r_v$ 控制遗漏一阶、二阶矩，分别至多为 $(c+r_v)\epsilon_R$、$(c+r_v)^2\epsilon_R$，便得到完整均值和方差，常数项始终是 $a_0m_R$。截断只用于证明，不改变采样律。$n=1,b=1/2$ 时活动集为空，直接取 $X_v=g_t/(2A)$，无需相位输入；$t=1$ 时取零评分，不除以 $g_1$。活动系数的 $v_j=0$ 不能在本抽签中求逆；只略去真正为零的系数。有限条目若 $d_n(o)=0$，仅条件均值为零；相位 $\theta=0$ 则是高处的聚点，不是有限条目，此处连续延拓的 $d_n/p$ 为 $n^2/(2A)$。

## 原生相位的制备义务

**原生 $q_\gamma$ 给出了哪个制备环节？** [《量子几何》§38.18.4 的临界线制备与两门读出](https://github.com/the-omega-institute/trureturing-books/blob/c3c9f5f716c67f98bdbe7d5cfca5973a2fc68e58/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) 已指定 $q_h=(s+hi+sj+hk)/\sqrt{2(s^2+h^2)}$。取其尺度 $\lambda=1$，即 $s=1/2$，并令 $h=\gamma_o$，直接四元数乘法给

$$
\begin{aligned}
q_\gamma&=\frac{1/2+\gamma i+(1/2)j+\gamma k}{\sqrt{2(\gamma^2+1/4)}},\\
q_\gamma i\bar q_\gamma
&=\frac{\gamma}{\gamma^2+1/4}j+\frac{\gamma^2-1/4}{\gamma^2+1/4}k\\
&=\sin\theta_\gamma\,j+\cos\theta_\gamma\,k.
\end{aligned}
$$

在定向泡利标架 $X=k,Y=j,Z=-i$ 中，这正是 $|\psi(\theta_\gamma)\rangle$ 的布洛赫向量。共同右相位 $q_\gamma e^{i\alpha}$ 不改变 $H_i(q)=qi\bar q$。令 $u=(1+i+j+k)/2$。原生地址定义给 $H_1(q)=\bar uqu$、$H_{1001}(q)=\bar uq\bar u$、$H_{30030}(q)=uq\bar u$、$H_{30}(q)=uqu$。因此按执行次序 $1\to1001$ 合成为 $\bar u^2q=-uq$，$30030\to30$ 合成为 $u^2q$，右因子均完全抵消。因 $\operatorname{Ad}_u$ 循环 $i\to j\to k\to i$，末端实验室 $i$ 轴分别读出 $\cos\theta_\gamma$ 与 $\sin\theta_\gamma$。若另有已校准的二值自旋分析器，就可用这些纯左作用词或已有手征指令实现每份 $X/Y$ 测量，每份至多两次手征 $u$ 操作。这里没有把一般四维双侧中间步骤自动当作量子比特信道。

这些固定门也没有生成未知算术相位的来源。具体地，令 $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$。由 $u^3=-1$ 和 $u$ 共轭循环三轴，$Q_8\cup Q_8u\cup Q_8u^2$ 是闭合的 $24$ 元赫维茨群，含全部八卦单位。两侧因子的作用核只含 $(1,1),(-1,-1)$：在 $q=1$ 取等迫使两因子相同，再与 $i,j,k$ 交换迫使其为实中心单位。因此这些字最多给 $24^2/2=288$ 个带符号实四维作用；§38.18.4 的 $g_1g_2=j,g_2g_1=i$ 和 $g_1=u$ 还说明已有手征生成元达到此群。这个有限闭包是实际矩阵的结论，不是“字母表有限”本身的结论；另行给定的参数化微环不受此闭包结论约束。固定字不能从与条目无关的重置中制造无穷多个未知凯莱相位的 $V(\theta_o)$。

原生章节将 $q_h$ 写作指定制备，并另外假定新鲜副本；这里的物理义务是对同一原解析条目，在隐藏旋子之前提供上述精确 $q_{\gamma_o}$ 的条件张量副本及共同参考，或另外提供可重复 $V(\theta_o)$。有理高度代理不自动等于实际 $\gamma_o$。这项关联、重复性和标定不由 RH、$\mathrm{AXIOM}$-$\Omega$、等长 S 弧或门名推出。独立重抽八卦旋子会因 $\sum_\sigma R_\sigma=0$ 将每份相位态变成 $I/2$，多份变成 $(I/2)^{\otimes N}$；事后处理不能恢复相位。共享旋子的输出则是张量幂的平均，可能保留关联，但并非接口 $S$ 的条件纯乘积输入。所以上述资源合成保留了原生辨路实验，也把尚需实际提供的相位源精确定位在制备侧。
