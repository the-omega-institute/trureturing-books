# 有限李系数估计与相位访问

沿用原持续零点条目分布，让每批原生双弧实验共用同一个带符号条目，在下述有限谐波制备条件下，固定阶李系数可以由有界评分估计。有限谐波展开精确消去原出现律的逆平方权重；有限份相位态提供衰减谐波，评分补偿该衰减。在条件独立纯副本与集体效应模型中，每个固定在零与一之间的可见度所需副本数恰为谐波阶的二次阶，因而可用多项式评分半径保持精确的逐条目李均值。固定原生 $30^3$ 环还能否提供这些副本？在明确的受控投影模型中，同一路径的全分支过程给出有限混合相位副本，误差和调用数均有一致的有限上界。另一条路线若另有保留共同参考的完整水平四元数载体，则任意圆周目标的角误差小于 $\varepsilon/2$，所需环数小于 $672/\varepsilon$，再用两个固定原生地址转换到相位态。原始端点与单个霍普夫射线未提供这个载体，普通 READ 与经典 WRITE 也未决定所需的联合相干操作。下面先证明估计器、精度与有限表近似，再证明两种有限制备及其来源边界。数学推导标为 `ARGUED`，实验制备与读出保留 `MODEL` 身份。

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

### 二次阶副本与固定可见度

<a id="mirror-arc-qomega-route-quadratic-phase-copies"></a>

**指数衰减是所有有限副本预算的限制吗？** `ARGUED / MODEL` 不是。仍以 $S$ 的同条目、共同参考、条件独立纯副本为唯一带相位输入，允许与相位无关的集体二值效应。对每个固定 $0<v<1$，精确符号均值 $v\cos(j\theta_o)$ 所需副本数的必要与充分阶都是 $\Theta(j^2)$。这里固定 $v$；充分常数不声称最优。机制是在对称重量空间中同时读取所有相隔 $j$ 的相干项。

对整数 $N\ge j\ge1$，记 $p_k=2^{-N}\binom Nk$，在 $0\le k\le N$ 外补零。定义在整个 $N$ 比特空间上的算子

$$
\begin{aligned}
L_{N,j}&=\sum_{k=0}^{N-j}|D_k\rangle\langle D_{k+j}|,\\
H_{N,j}&=(L_{N,j}+L_{N,j}^\dagger)/2,\\
\beta_{N,j}&=\sum_{k=0}^{N-j}\sqrt{p_kp_{k+j}}.
\end{aligned}
$$

$L_{N,j}$ 在非对称补空间上为零，$L_{N,j}^\dagger L_{N,j}$ 是到 $D_j,\ldots,D_N$ 的投影，故 $\|L_{N,j}\|=1$、$\|H_{N,j}\|\le1$。直接代入 $\Psi_N$ 得 $\langle L_{N,j}\rangle=\beta_{N,j}e^{ij\theta}$。因此 $(I\pm H_{N,j})/2$ 是全空间上和为 $I$ 的正效应，输出符号的均值精确为 $\beta_{N,j}\cos(j\theta)$，没有其他谐波；补空间返回公平符号。效应的正平方根就是有限仪器的 Kraus 算子，每次运行均保留。有限和满足 $0<\beta_{N,j}<1$：正性显然，上界由两个补零单位振幅序列的 Cauchy–Schwarz 不等式给出，取等将要求有限非零支撑在非零平移下不变，不可能。

这一效应属于成熟的协变相位测量框架。D’Ariano、Macchiavello 与 Perinotti，*Optimal phase estimation for qubit mixed states*，Phys. Rev. A **72**, 042327 (2005)，[DOI:10.1103/PhysRevA.72.042327](https://doi.org/10.1103/PhysRevA.72.042327)，[原文第二节，式 (4)、(9)–(10)、(16)–(20)](https://ar5iv.labs.arxiv.org/html/quant-ph/0411133#S2) 给出协变种子 POVM 及其余弦矩。这里的纯对称空间实例可直接写成 $M(d\phi)=(|e_\phi\rangle\langle e_\phi|+P_{\rm sym}^{\perp})d\phi/(2\pi)$，其中 $|e_\phi\rangle=\sum_{k=0}^Ne^{ik\phi}|D_k\rangle$，$P_{\rm sym}^{\perp}$ 投影到非对称补空间。Fourier 正交性给 $\int M=I$ 和 $\int\cos(j\phi)M(d\phi)=H_{N,j}$。以下有限副本界及李评分推论在此证明，不从该文的渐近数值结果借界。

**有限可见度界。** 令 $q_k=\sqrt{p_k}$、$q\in\ell^2(\mathbb Z)$，$U$ 为单位平移。由 $\langle q,U^jq\rangle=\beta_{N,j}$ 及伸缩和，

$$
2(1-\beta_{N,j})=\|q-U^jq\|^2
\le j^2\|q-Uq\|^2=2j^2(1-\beta_{N,1}).
$$

相邻项满足 $p_{k+1}/p_k=(N-k)/(k+1)$，且 $\sqrt{ab}\ge2ab/(a+b)$。所以

$$
\begin{aligned}
\beta_{N,1}&\ge\sum_{k=0}^{N-1}\frac{2p_kp_{k+1}}{p_k+p_{k+1}}\\
&=\frac2{N+1}\sum_{k=0}^Np_k(N-k)=\frac N{N+1},\\
\beta_{N,j}&\ge1-\frac{j^2}{N+1}.
\end{aligned}
$$

末步用二项均值 $\sum kp_k=N/2$。给定已知 $0<v<1$，取 $N=\max\{j,\lceil j^2/(1-v)\rceil-1\}$，则 $\beta_{N,j}\ge v$。将 $H_{N,j}$ 乘已知数 $v/\beta_{N,j}\le1$，得到收缩 $G$，效应 $(I\pm G)/2$ 精确给出 $(1\pm v\cos(j\theta))/2$。这是保留全部运行的衰减，不是成功归一化。特别地 $N=2j^2-1$ 足以给 $v=1/2$，参数只用有限二项和与根式。

**为何二次阶也是必要的？** 任意允许的二值仪器，包括固定辅助态、随机性和有限反馈，都拉回为固定自伴收缩 $B$；至多 $N$ 份的协议可补齐未用副本。前面的[实际支撑延拓](#mirror-arc-qomega-route-finite-phase-access)把逐条目精确均值延拓到所有实角。令 $K=\sum_{\ell=1}^N|1\rangle\langle1|_\ell$、$f(\theta)=\langle\Psi_N|B|\Psi_N\rangle$。条件纯乘积输入给 $\Psi_N'=iK\Psi_N$、$\langle K\rangle=N/2$ 和 $\operatorname{Var}K=N/4$。微分后减去两个标量均值，Cauchy–Schwarz 给

$$
|f'(\theta)|\le2\|(K-N/2)\Psi_N\|\,\|(B-f)\Psi_N\|
\le\sqrt N\sqrt{1-f(\theta)^2}.
$$

这里用 $B^2\le I$。在 $\theta=\pi/(2j)$，精确的 $f=v\cos(j\theta)$ 有 $f=0$、$|f'|=vj$，故 $N\ge v^2j^2$；还须满足已证的次数界 $N\ge j$。这些是对全部允许集体效应的下界，依赖纯独立输入，而非重复相位门或额外带相位纠缠输入。连同充分构造即得固定 $0<v<1$ 的二次阶结论。

$v=0$ 可不用副本返回公平符号，$|v|>1$ 违反二值概率，负可见度可反号。$j=1$ 仍可一份测 $X$ 得 $v=1$；$j\ge2$ 的有限全可见度障碍仍成立。$N=j$ 时此处 $H_{j,j}=A_j/2$、$\beta_{j,j}=2^{-j}$，不替代原来达到 $2^{1-j}$ 的最少副本最优算子。固定 $j$ 令 $N\to\infty$ 时 $\beta_{N,j}\to1$，并不产生有限全可见度仪器。精确纯相位源与精确集体效应实现是两项独立的 `MODEL` 输入；对称空间的有限矩阵不提供原生编译、门数、总运行时间或硬件加速。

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

**二次副本预算下的多项式评分。** 先设 $I_n\ne\varnothing$、$t\ge2$。将新效应接入同一个消费者时，先复用已足够的一、二阶局部读法。只在活动集上使用下表；$\mathcal B_j$ 表示符号的自伴收缩。

| 阶 $j$ | 相位副本 $N_j$ | 可见度 $v_j$ | $\mathcal B_j$ |
| --- | --- | --- | --- |
| $1$ | $1$ | $1$ | 泡利 $X$ |
| $2$ | $2$ | $1/2$ | 已有局部 $A_2$ |
| $j\ge3$ | $2j^2-1$ | $1/2$ | $H_{N_j,j}/(2\beta_{N_j,j})$ |

于是取 $T=T_v=2S_n-|a_1|$、$w_j=|a_j|/(v_jT)$，并将同一评分记为 $X_{\rm h}=X_v$、$r=T/(4A)$。仍保留全部带符号解析条目和重数、原律 $p_o$ 与同一持续标记；所有 $N_J$ 份在隐藏旋子之前供应。沿用上述一次共享切向、独立共享旋子、等先验路线、固定探测器、标签、公平平局及猜测后评分。由 $Tw_jv_j=|a_j|$，刚证明的条件均值与真实端点公式直接给

$$
\begin{aligned}
\mathbb E[X_{\rm h}\mid o]&=g_td_n(o)/p_o,\\
X_{\rm h}&\in\{c-r,c+r\},\qquad r\le S_n/(2A),\\
\operatorname{Var}X_{\rm h}&=r^2-(g_t\lambda_n-c)^2\le r^2,\\
\mathbb EX_{\rm h}^2&=r^2+2cg_t\lambda_n-c^2.
\end{aligned}
$$

两个端点均发生，方差上界取等恰在均值为 $c$；条件方差用同式中的条件均值。有限原质量仍给 $g_t[a_0m_R+\sum_ja_j\bar C_{j,R}]/(2A)$。下节的原分布极限证明使用前述壳层估计，以此 $r$ 原样适用，故完整均值是 $g_t\lambda_n$，不截尾或重归一化。这里的半径为 $O(n^2/A)$、方差上界为 $O(n^4/A^2)$，固定 $b,A,t$。

设 $m=\max I_n$。每批消耗选中行的 $N_J$ 份，最坏数为 $1$（$m=1$）、$2$（$m=2$）或 $2m^2-1$（$m\ge3$）；平均数精确为 $\sum_jw_jN_j$。令 $H_n=\sum_jj^2|a_j|=n^2(n^2-1)/6+2n^2|\delta|$，其有限和推导见[有理记录表](#mirror-arc-qomega-route-rational-record-table)，则平均数至多 $4H_n/T$，因为每行 $N_j/v_j\le4j^2$。三阶起每批还需一次跨 $N_J$ 份的集体二值效应，一、二阶保留局部测量；另有 $t$ 份原生辨路探针。矩阵有 $N_J+1$ 个对称重量层，不给出集体处理耗时或源制备费用。$M\ge1$ 批另行提供的独立完整运行，其平均评分除以 $g_t$ 后方差至多 $T^2/(16A^2g_t^2M)$；这不从批内副本独立性推出，也不是时间平均断言。表中数目是充分预算，不是最优常数。

**新效应的实际制备误差。** 固定原抽样器、抽签和评分表，以 $\mathbb E_p$ 表示按完整原律平均。令实际 $N_j$ 比特态为 $\rho_{o,j}$，并认证 $D(\rho_{o,j},\tau_{\theta_o}^{\otimes N_j})\le\Gamma_j(o)\le1$，其中 $\tau_\theta=|\psi(\theta)\rangle\langle\psi(\theta)|$、$D=\|\cdot\|_1/2$。本表的 $\|\mathcal B_j\|\le1$ 直接给 $|\operatorname{Tr}(\mathcal B_j\rho_{o,j})-v_jC_j(o)|\le2\Gamma_j(o)$。令实际符号均值为 $s_j(o)$，其相对 $\operatorname{Tr}(\mathcal B_j\rho_{o,j})$ 的实施误差至多 $\nu_j(o)$；令实际原生正确率为 $q_j(o)$，并认证 $|q_j(o)-(1/2+g_ts_j(o))|\le\xi_j(o)$。定义 $\Delta_j(o)=s_j(o)-v_jC_j(o)+[q_j(o)-(1/2+g_ts_j(o))]/g_t$，则

$$
\begin{aligned}
|\Delta_j(o)|&\le2\Gamma_j(o)+\nu_j(o)+\xi_j(o)/g_t,\\
\mu_o:=\mathbb E[X_{\rm h}^{\rm act}\mid o]
&=\frac{g_t}{2A}\left(a_0+\sum_ja_j[C_j(o)+\Delta_j(o)/v_j]\right),\\
\left|\mathbb EX_{\rm h}^{\rm act}/g_t-\lambda_n\right|
&\le\frac1{2A}\sum_j\frac{|a_j|}{v_j}\mathbb E_p[2\Gamma_j+\nu_j+\xi_j/g_t].
\end{aligned}
$$

这是评分的线性响应与迹对偶性的新证明，未借用局部奇偶读法的乘积坐标消去。对真正的条件乘积输入，取 $N=N_j$，逐因子相减给

$$
\bigotimes_{\ell=1}^N\rho_\ell-\tau^{\otimes N}
=\sum_{\ell=1}^N\left(\bigotimes_{k<\ell}\rho_k\right)\otimes(\rho_\ell-\tau)\otimes\tau^{\otimes(N-\ell)}.
$$

密度态迹范数为一，故单份距离 $\eta_\ell$ 允许取联合证书 $\Gamma_j\le\min(1,\sum_{\ell=1}^{N_j}\eta_\ell)$。若均至多 $\eta$ 且读出理想，李偏差至多 $\eta\sum_j|a_j|N_j/(Av_j)\le4H_n\eta/A$。条件于共同经典校准变量后的逐分支乘积证书也可先条件化再平均。

任意相关输入须用联合证书；近似边缘不能当作乘积。具体地，令 $f_\ell=1-\operatorname{Tr}(\tau\rho_\ell)$，可交换目标投影给 $I-\tau^{\otimes N}\le\sum_\ell(I-\tau)_\ell$，再由[纯目标距离证明](#mirror-arc-qomega-route-correlated-precision)可取联合证书 $\Gamma_j\le\sqrt{\min(1,\sum_\ell f_\ell)}$。这条平方根界适用于任意 $N_j$，不是线性乘积界。单份边缘距离 $\eta_\ell$ 通过效应 $I-\tau$ 给 $f_\ell\le\eta_\ell$，证书仍须条件于同一 $o,j$。

令实际完整均值为 $\mu$。只要 $U$ 仍二值，指定评分逐次满足 $(X_{\rm h}^{\rm act}-c)^2=r^2$，所以实际方差为 $r^2-(\mu-c)^2$、二阶矩为 $r^2+2c\mu-c^2$；条件式用 $\mu_o$。理想原生仿射读出下，即便输入有误，两个端点仍发生；任意额外原生故障可使某端点不出现，但不改变矩恒等式。有限质量均值由上述 $\mu_o$ 乘原 $p_o$ 求和，常数始终为 $a_0m_R$，误差为同权重的 $\Delta_j/v_j$ 和。$|X_{\rm h}^{\rm act}|\le c+r$ 仍给遗漏矩界。固定参数和评分表，让有界的 $\Gamma_j,\nu_j,\xi_j$ 在每个条目趋零，支配收敛给理想完整均值，再由矩恒等式给二阶矩与方差收敛。空活动集用下节的常数且无需副本；$t=1$ 用零评分，不除以 $g_1$。这些证书不修正被改变的抽样律或记录。

## 重复查询与原分布极限

**重复相位门的替代费用。** 在 $Q$ 中先制备 $|+\rangle$，对同一比特调用 $V(\theta)$ 共 $j$ 次，再测 $X$，得到全可见度 $\cos(j\theta)$。每次查询的密度矩阵共轭至多增加一阶 Fourier 次数；与相位无关的信道、测量和经典分支求和保持次数界。因此最坏 $q$ 次调用的有界输出次数至多为 $q$，实际支撑延拓给 $q\ge j$，对条件李目标则给 $q\ge m$。构造分别达到这两个界。取 $v_j=1$ 即恢复 $T_v=S_n$ 的原评分，只需最多 $m$ 次查询和 $t$ 份探针。$V$ 的 $\mathrm{SU}(2)$ 代表 $e^{-i\theta Z/2}$ 只差整体相位，普通非受控调用不受影响；相干控制时的相对相位需要另外规定接口。副本源与重复查询源是分别声明的资源。

**原分布极限和退化情形。** 仍对每个带符号解析条目计重数，不筛除或重抽标记。沿用 $m_R,\bar C_{j,R},\epsilon_R$，条件恒等式给出

$$
\mathbb E[X_v\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+\sum_ja_j\bar C_{j,R}\right)
=g_t\sum_{o\in\mathcal O_R}d_n(o).
$$

前段壳层证明给 $\epsilon_R=O(\log(2+R)/R)$，李尾和为 $O_n(\log(2+R)/R)$。用 $|X_v|\le c+r_v$ 控制遗漏一阶、二阶矩，分别至多为 $(c+r_v)\epsilon_R$、$(c+r_v)^2\epsilon_R$，便得到完整均值和方差，常数项始终是 $a_0m_R$。截断只用于证明，不改变采样律。$n=1,b=1/2$ 时活动集为空，直接取 $X_v=g_t/(2A)$，无需相位输入；$t=1$ 时取零评分，不除以 $g_1$。活动系数的 $v_j=0$ 不能在本抽签中求逆；只略去真正为零的系数。有限条目若 $d_n(o)=0$，仅条件均值为零；相位 $\theta=0$ 则是高处的聚点，不是有限条目，此处连续延拓的 $d_n/p$ 为 $n^2/(2A)$。

## 制备精度与完整原分布

<a id="mirror-arc-qomega-route-preparation-precision"></a>

**相位副本稍有误差时，李均值会付出指数代价吗？** `MODEL / ARGUED` 对条件乘积制备，误差在局部奇偶读数中与信号一同衰减，因此补偿后的均值误差有显式多项式系数。实际评分半径仍为 $T_n/(4A)$。本节固定 $n,b,t,A$，取 $t\ge2$，沿用全部带符号解析条目、重数、原律 $p_o$ 和批内持续标记 $O$。仍用同一个固定探测器、标签、公平平局、等路线先验，以及整批共享的一次切向选择和一枚独立均匀八卦旋子；真实路线和 $J$ 只在猜测后评分。

以下含谐波抽签的公式先设 $I_n\ne\varnothing$，空集情形在本单元末尾给出。对每个 $o,J=j$，在隐藏旋子之前提供条件乘积态

$$
\begin{aligned}
\rho_{o,j}&=\bigotimes_{\ell=1}^j\rho_{o,j,\ell},\\
z_{o,j,\ell}&=\operatorname{Tr}(\rho_{o,j,\ell}X)
 +i\operatorname{Tr}(\rho_{o,j,\ell}Y),\qquad |z_{o,j,\ell}|\le1,\\
|z_{o,j,\ell}-e^{i\theta_o}|&\le\varepsilon_{o,j,\ell},\qquad
h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell},\qquad
e_j(o)=\min\left(2,\sum_{\ell=1}^j\varepsilon_{o,j,\ell}\right).
\end{aligned}
$$

$X,Y$ 是实际共同标定的正交泡利轴；各因子可混合、可不相同，第三个布洛赫分量不受额外限制。误差上界非负，针对实际发出的态。这里的联合条件乘积律比每份态的平均标定更强。

前述偶子集局部读法在每个泡利串上的均值可因式分解。对全部 $2^{j-1}$ 个偶子集平均，正好取出 $\prod_\ell(x_\ell+i y_\ell)$ 的实部，故所返回的实际符号满足

$$
\mathbb E[B_j\mid o,j]=v_jh_j(o),\qquad v_j=2^{1-j}.
$$

令 $u_o=e^{i\theta_o}$。逐项替换因子给出恒等式

$$
\prod_{\ell=1}^jz_{o,j,\ell}-u_o^j
=\sum_{\ell=1}^j(z_{o,j,\ell}-u_o)
 \left(\prod_{k<\ell}z_{o,j,k}\right)u_o^{j-\ell}.
$$

其余因子的模均不超过一，且两端乘积的模也不超过一，遂有 $|h_j(o)-C_j(o)|\le e_j(o)$。在原有补偿评分中取 $v_j=2^{1-j}$、$T_v=T_n$，将实际评分记作 $X_{\rm p}$，其条件均值 $\mu_o$ 为

$$
\begin{aligned}
X_{\rm p}&=c+\frac{T_n\operatorname{sgn}(a_J)}{2A}(U-1/2),
\qquad w_j=\frac{|a_j|}{v_jT_n},\\
\mu_o&=\frac{g_t}{2A}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right)\\
&=\frac{g_td_n(o)}{p_o}
 +\frac{g_t}{2A}\sum_{j\in I_n}a_j[h_j(o)-C_j(o)],\\
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
&\le\frac1{2A}\sum_{j\in I_n}|a_j|\mathbb E_p e_j(O).
\end{aligned}
$$

下标 $p$ 表示按完整原律平均。这里 $w_jv_jT_n=|a_j|$ 同时消去信号和结构化制备误差的可见度。若每份坐标误差至多 $\varepsilon$，则

$$
\begin{aligned}
L_n&=\sum_{j\in I_n}j|a_j|
 =\frac{n(n^2-1)}3+2n|\delta|,\\
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
&\le\frac1{2A}\sum_{j\in I_n}|a_j|\min(2,j\varepsilon)
 \le\frac{L_n\varepsilon}{2A}.
\end{aligned}
$$

系数公式由 $2\sum_{j=1}^{n-1}j(n-j)=n(n^2-1)/3$ 加顶阶项得到。所有系数均由已知的 $n,b,A$ 决定，没有把未知 $\lambda_n$ 写入制备或评分。

**有限质量和真实方差。** 令 $r_{\rm p}=T_n/(4A)$、$\mu=\mathbb EX_{\rm p}$。只要活动集非空，实际端点仍是 $c\pm r_{\rm p}$，且两者都可取：任一制备符号均值在 $[-1,1]$，所以原探测器的正确率在 $[1/2-g_t,1/2+g_t]\subset(0,1)$。于是

$$
\begin{aligned}
\operatorname{Var}(X_{\rm p}\mid o)&=r_{\rm p}^2-(\mu_o-c)^2,\\
\operatorname{Var}X_{\rm p}&=r_{\rm p}^2-(\mu-c)^2\le r_{\rm p}^2,\\
\mathbb E[X_{\rm p}\mathbf1_{\{O\in\mathcal O_R\}}]
&=\frac{g_t}{2A}\left(a_0m_R+
 \sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).
\end{aligned}
$$

前两式来自逐次恒等式 $(X_{\rm p}-c)^2=r_{\rm p}^2$，其中必须使用实际的、可能有偏的均值；方差上界取等恰在相应均值等于 $c$ 时。末式常数项仍为 $a_0m_R$，减去理想有限李和后，余项正是同一原权重下的 $h_j-C_j$ 误差和。因 $|X_{\rm p}|\le c+r_{\rm p}$，遗漏一阶、二阶矩分别至多为 $(c+r_{\rm p})\epsilon_R$、$(c+r_{\rm p})^2\epsilon_R$。用前面的壳层界令 $R\to\infty$，便得到完整原律的结论；截断不进入实际仪器。

同样，若一族乘积制备在每个条目上有 $e_j(o)\to0$，由 $e_j\le2$ 和 $\sum_op_o=1$ 的支配收敛，完整均值趋于理想值。评分表固定时，$\mathbb EX_{\rm p}^2=r_{\rm p}^2+2c\mu-c^2$，且实际与理想方差之差至多 $2r_{\rm p}|\mu-g_t\lambda_n|$，所以二阶矩和方差也收敛。若制备只在原质量 $1-\eta$ 上满足给定精度、其余质量上仍是任意乘积态，则每个 $\mathbb E_pe_j$ 增加至多 $2\eta$，没有重新出现逆概率因子。

本结论允许固定共同相位偏移：$z_\ell=e^{i(\theta_o+\Delta)}$ 仍是乘积，误差至多 $\min(2,j|\Delta|)$。若条件于共同校准变量后为乘积，且每个分支都满足所述坐标界，也可先条件化再平均。只标定平均边缘态不够。另若局部实际符号均值相对 $v_jh_j$ 有误差至多 $\nu_j(o)$，而原生正确率相对 $1/2+g_t\mathbb E[B_j\mid o,j]$ 有误差至多 $\xi_j(o)$，则归一化李均值的额外误差至多

$$
\frac1{2A}\sum_{j\in I_n}\frac{|a_j|}{v_j}
 \mathbb E_p\left[\nu_j(O)+\frac{\xi_j(O)}{g_t}\right].
$$

这由原评分对符号均值和正确率的线性响应直接得到。任意读出、轴向或原生通道误差不能自动借用乘积坐标误差的消衰减结论。

## 相关输入与单轴标定的边界

<a id="mirror-arc-qomega-route-correlated-precision"></a>

**只有每份边缘态接近目标，够不够？** 记 $\tau_\theta=|\psi(\theta)\rangle\langle\psi(\theta)|$，迹距离采用 $D(\rho,\sigma)=\|\rho-\sigma\|_1/2$。本节允许任意相关的 $j$ 比特联合态 $\rho_{o,j}$，$\rho_{o,j,\ell}$ 改指其单比特约化态。偶子集读法的均值仍为 $m_j(o)=\operatorname{Tr}(A_j\rho_{o,j})$：展开 $X+iY=2|0\rangle\langle1|$，其平均算子恰为前述范数一的 $A_j$。一般不能把这个期望替换成边缘坐标的乘积。

若实际联合证书为 $D(\rho_{o,j},\tau_{\theta_o}^{\otimes j})\le\Gamma_j(o)$，迹对偶性给 $|m_j-v_jC_j|\le2\Gamma_j$。对同一个 $T_n$ 评分，因而有

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac1A\sum_{j\in I_n}\frac{|a_j|}{v_j}\mathbb E_p\Gamma_j(O).
$$

这是充分的联合距离界，保留了 $1/v_j$，并非所有协议的最优费用断言。若只给边缘态，令 $f_\ell=1-\operatorname{Tr}(\tau_{\theta_o}\rho_{o,j,\ell})$。各单点投影可交换，在共同本征基中 $I-\tau_{\theta_o}^{\otimes j}\le\sum_\ell(I-\tau_{\theta_o})_\ell$，所以

$$
D(\rho_{o,j},\tau_{\theta_o}^{\otimes j})
\le\sqrt{1-\operatorname{Tr}(\tau_{\theta_o}^{\otimes j}\rho_{o,j})}
\le\sqrt{\min(1,\sum_\ell f_\ell)}.
$$

第一步也可直接证明：两纯态的差在其二维张成空间中对角化，距离为重叠平方亏额的平方根；将 $\rho$ 分解为纯态，再用迹范数凸性与平方根凹性即可。边缘迹距离至多 $\eta_\ell$ 时，由效应 $I-\tau$ 得 $f_\ell\le\eta_\ell$；边缘复坐标误差至多 $\varepsilon_\ell$ 时，$f_\ell=[1-\operatorname{Re}(e^{-i\theta_o}z_\ell)]/2\le\varepsilon_\ell/2$。这给出固定阶的平方根连续性；边缘恰为目标纯态时，联合态必为其张量积。

**平方根误差确实会出现。** 取 $n=3,b=1/2$，则 $a_1=4,a_2=2$。保留所有原条目，在 $j=1$ 用精确输入。令 $R_*=1/[2\tan(\pi/12)]$，集合 $E=\{o:|\gamma_o|\ge R_*\}$ 上有 $|\theta_o|\le\pi/6$，故 $\cos(2\theta_o)\ge1/2$。在 $E$ 上，$j=2$ 改用

$$
\begin{aligned}
|\Phi_o\rangle&=\sqrt{1-\alpha}|+_{\theta_o}\rangle^{\otimes2}
 +\sqrt\alpha|-_{\theta_o}\rangle^{\otimes2},\qquad0<\alpha<1/17,\\
|\pm_\theta\rangle&=(|0\rangle\pm e^{i\theta}|1\rangle)/\sqrt2.
\end{aligned}
$$

在 $E$ 外保持精确乘积。两个局部向量正交，故每个边缘态为 $(1-\alpha)\tau_\theta+\alpha\tau_\theta^\perp$，迹距离为 $\alpha$、复坐标误差为 $2\alpha$。$A_2$ 在这两个乘积向量上的两个对角元和交叉元均为 $\cos(2\theta)/2$，故 $m_2=[1/2+\sqrt{\alpha(1-\alpha)}]\cos(2\theta)$。令 $K_E=\sum_Ep_o\cos(2\theta_o)\ge\Pr(E)/2>0$，实际完整均值偏移为

$$
\mathbb EX_{\rm p}-g_t\lambda_3
=\frac{2g_tK_E}{A}\sqrt{\alpha(1-\alpha)}.
$$

若误用乘积界，右侧绝对值会被宣称至多 $4g_t\Pr(E)\alpha/A$；但 $\sqrt{\alpha(1-\alpha)}>4\alpha$，实际偏移严格更大。无穷多个不同真实高度保证 $\Pr(E)>0$。这是满足近纯边缘承诺、违反乘积前提的反例；其误差仍随 $\alpha\to0$ 消失。

更弱的单轴承诺连零误差保证也不给当前局部 $X/Y$ 读法。仍取 $n=3,b=1/2$，在 $j=2$ 提供乘积 $\tau_{\theta_o}\otimes\tau_{-\theta_o}$。两份的 $X$ 正号概率均精确等于 $(1+\cos\theta_o)/2$，但 $m_2=1/2$，不是 $\cos(2\theta_o)/2$。$j=1$ 保持精确时，完整均值偏移为 $(g_t/A)\mathbb E_p[1-\cos(2\theta_O)]>0$：每个有限非零纵标的相位在 $(-\pi,\pi)\setminus\{0\}$ 内，故被积项严格为正。这里第二份的 $Y$ 分量符号错误。这个反例限定本局部读法；前述 Bernstein 转换仍能从条件独立的单轴记录合成衰减谐波，$j=1$ 也确实只需 $X$。

## 有限校准相位表

<a id="mirror-arc-qomega-route-calibrated-phase-table"></a>

**有限表能覆盖无界高度的所有原条目吗？** `MODEL / ARGUED` 可以在指定精度下覆盖。声明一张与条目无关的 $K\ge2$ 项状态表，标称相位为 $\phi_k=2\pi k/K$，$0\le k<K$。实际每份表态的复坐标距 $e^{i\phi_k}$ 至多 $\kappa$。制备侧从保留的原条目记录取得圆周相位误差至多 $h$ 的估计，按固定平局规则选择最近表项，并在 $o,j$ 条件下提供所需的 $j$ 份乘积态。表索引不交给探测器。

最近网格角距至多 $\pi/K$，复弦长不超过圆周角距。三角不等式遂给每份 $\varepsilon\le\kappa+h+\pi/K$，所以

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac{L_n}{2A}\left(\kappa+h+\frac\pi K\right).
$$

当 $L_n>0$ 且目标李均值误差 $\beta>0$ 满足 $2A\beta>L_n(\kappa+h)$ 时，充分的表长为

$$
K\ge\max\left(2,
 \left\lceil\frac{\pi L_n}{2A\beta-L_n(\kappa+h)}\right\rceil\right).
$$

这是充分大小，不声称最小。精确选择时，所有 $|\gamma_o|>1/[2\tan(\pi/(2K))]$ 都有 $|\theta_o|<\pi/K$，共用相位零表项；等距边界按已定平局处理。正负条目和每个重数仍各自按原 $p_o$ 抽取，共用制备条目不合并原随机条目。没有尾部删除或重归一化。

表长计 $K$ 个实际校准状态，单个地址需 $\lceil\log_2K\rceil$ 位。选中 $j$ 时仍消耗 $j$ 份新鲜相位输入、$j$ 次局部测量、$j-1$ 枚偶子集选择位，另有 $t$ 份原生探针；最大、平均副本数和评分半径沿用前段。实际共同标架、表态合成、重复输出的条件乘积律与相位记录精度都是 `MODEL` 义务；有限表长没有给出读取无界高度记录、取得精度证书或校准装置的统一耗时。若输出有潜在共同波动，必须逐分支给乘积坐标界，或采用前述联合距离界。固定 $n,b,t,A$，让 $K\to\infty$ 且 $h,\kappa\to0$，前面的完整原律论证给出一、二阶矩收敛。

## 有理 Cayley 记录表与精确性边界

<a id="mirror-arc-qomega-route-rational-record-table"></a>

**直接读取保留条目时，有没有全有理的有限表？** `MODEL / ARGUED` 这是另一种明定的经典记录接口。它提供条目到表项的精度证书和校准硬币，直接近似 $H_{\rm fin}$ 的切向硬币，不消耗未知相位副本或未知相位门。

令 $x_o=\cos\theta_o=(\gamma_o^2-1/4)/(\gamma_o^2+1/4)$。选整数 $D\ge0$，用 $K_D=2^{D+1}+1$ 个有理网格点 $x_k=k/2^D$，$-2^D\le k\le2^D$。制备侧提供 $|\widehat x_o-x_o|\le\chi$ 的证书，将估计裁到 $[-1,1]$ 后按固定平局规则取最近网格点。裁剪不增加误差，因此 $|x_k-x_o|\le2^{-D-1}+\chi$。对每个活动 $j$ 存储

$$
q_{j,k}=\frac{1+T_j(x_k)}2,\qquad
T_0(x)=1,\quad T_1(x)=x,\quad
T_{j+1}(x)=2xT_j(x)-T_{j-1}(x).
$$

前述余弦递推保证 $T_j(\cos\theta)=\cos(j\theta)$，所以 $q_{j,k}$ 是 $[0,1]$ 内的有理概率。设实际表硬币的符号均值相对 $2q_{j,k}-1$ 误差至多 $\kappa_j$，每批只抽一次供全部探针共享。对 $x=\cos\theta\in(-1,1)$，微分得 $T_j'(x)=j\sin(j\theta)/\sin\theta$；有限几何和给 $|\sin(j\theta)|\le j|\sin\theta|$，故 $|T_j'|\le j^2$，端点由多项式连续性保持此界。于是实际符号均值 $\widetilde C_j(o)$ 满足

$$
|\widetilde C_j(o)-C_j(o)|
\le j^2(2^{-D-1}+\chi)+\kappa_j.
$$

用原全可见度抽签 $w_j=|a_j|/S_n$，以及原评分 $X_{\rm r}=c+S_n\operatorname{sgn}(a_J)(U-1/2)/(2A)$。同一个固定探测器的仿射响应给出

$$
\begin{aligned}
H_n&=\sum_{j\in I_n}j^2|a_j|
 =\frac{n^2(n^2-1)}6+2n^2|\delta|,\\
\left|\frac{\mathbb EX_{\rm r}}{g_t}-\lambda_n\right|
&\le\frac{H_n(2^{-D-1}+\chi)+\sum_{j\in I_n}|a_j|\kappa_j}{2A},\\
X_{\rm r}&\in\{c-r_{\rm r},c+r_{\rm r}\},\qquad r_{\rm r}=\frac{S_n}{4A},\\
\operatorname{Var}X_{\rm r}&=r_{\rm r}^2-(\mathbb EX_{\rm r}-c)^2\le r_{\rm r}^2.
\end{aligned}
$$

系数公式由 $2\sum_{j=1}^{n-1}j^2(n-j)=n^2(n^2-1)/6$ 加顶阶项得到。已知精确记录和理想硬币时，李偏差至多 $H_n/(A2^{D+2})$；若 $H_n>0$，取 $D\ge\max(0,\lceil\log_2(H_n/(4A\beta))\rceil)$ 即足以达到指定 $\beta>0$。此处半径较小来自新增的经典记录访问权限，并未违反只给未知相位副本时的全可见度限制。

**有限随机位与记录证书各付什么费用？** $T_j$ 有整数系数，所以 $q_{j,k}$ 的分母整除 $2^{Dj+1}$。令 $m$ 为前述最高活动阶，$R_D=mD+1$。标称硬币可由 $R_D$ 枚独立公平位生成均匀整数 $V\in\{0,\ldots,2^{R_D}-1\}$，当且仅当 $V<2^{R_D}q_{j,k}$ 时取正号，所有运行均计入。至多 $|I_n|K_D$ 个整数阈值，每个用 $R_D+1$ 位存储即可；这不包括既有参数、网格规则和原生装置。实际随机数或执行误差应进入 $\kappa_j$，不由名义有理数自动保证。每批增加一枚表硬币，使用 $t$ 份原生探针，不使用相位副本。原八卦旋子和等先验路线可分别用三枚、一枚公平位选择，核上仍公平猜测。原 $O$ 抽样器及精确 $J$ 抽签保持既有 `MODEL` 输入；任意实数 $b$ 可使抽签权重非二进有理，以上不是整个装置的有限最坏随机位或运行时间界。

网格分界是有理数。对 $-1\le r<1$，有限比较可写成

$$
x_o\le r\quad\Longleftrightarrow\quad
\gamma_o^2\le\frac{1+r}{4(1-r)}.
$$

精确标签本身不执行这些比较；制备侧须提供含平局处理的比较证书，或上述 $\chi$ 精度估计。若提供的是非负高度近似，误差至多 $\zeta$，则 $x(r)=(r^2-1/4)/(r^2+1/4)$ 在 $r\ge0$ 的导数为 $r/(r^2+1/4)^2$，其最大值在 $r=1/(2\sqrt3)$ 处为 $3\sqrt3/2$。由此可取证书 $\chi=(3\sqrt3/2)\zeta$；若要求预定精度 $\chi$，充分条件是 $\zeta\le2\chi/(3\sqrt3)$。选择网格项的地址需 $\lceil\log_2K_D\rceil$ 位；取得记录、比较和校准证书的实际费用仍须由生产者给出。

高处 $x_o\to1$，充分高的条目可共用端点 $x_k=1$，其全部标称硬币均取正号。每个原条目仍以其原质量被抽样、保留符号和重数记录并给出一次评分。有限质量公式用 $a_0m_R+\sum_ja_j\sum_{\mathcal O_R}p_o\widetilde C_j(o)$，不是把常数项换为 $a_0$。$|X_{\rm r}|\le c+r_{\rm r}$ 给出与前面相同的遗漏矩界。因此在固定 $n,b,t,A$ 下，$D\to\infty$、$\chi\to0$、$\kappa_j\to0$ 时，完整原律的一、二阶矩趋于理想值；实际抽样始终没有截尾。

**有限表为何仍不是逐条目的精确源？** 设 $t\ge2,m>0$。固定有限表、各 $(o,j)$ 的确定性表项选择，以及除此之外与条目无关的处理，只能产生有限种表项元组，因而只能产生有限种条件评分均值。然而所需目标为 $g_tP(x_o)/(2A)$，其中 $P(x)=a_0+\sum_{j\in I_n}a_jT_j(x)$。$T_m$ 的最高系数非零且 $a_m\ne0$，所以 $P$ 是非恒定的 $m$ 次多项式。实际无穷多个不同正高度给出趋于一的不同 $x_o$。若这些目标只有有限种值，其中一种必在无穷子列重复，使 $P$ 减去该常数有无穷多个根，矛盾。论证也适用于前面的有限状态表，其确定性索引元组同样有限。

这条边界限定逐条目精确表示，不排除总体均值偶然相等。若让表项混合概率任意依赖原条目，便额外提供了可能有无限精度的制备硬币，已超出有限像前提。$n=1,b=1/2$ 时 $S_n=T_n=L_n=H_n=0$，无需表或抽签，已知归一化给常数 $X=g_t/(2A)$；$n=1,b\ne1/2$ 只有 $j=1$，$L_n=H_n=S_n=2|\delta|$；$b=1/2,n\ge2$ 仍只略去真正为零的顶阶系数。$t=1$ 时取零原生评分，不除以 $g_1$。这些都是固定阶的近似与边界结果，实际条目到校准状态或硬币的生产者仍须明确提供。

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

## 固定指令环到带参考的相位态

<a id="mirror-arc-qomega-route-fixed-loop-compiler"></a>

**固定环给出什么，有限编译还缺什么？** `ARGUED / MODEL` [固定时间原生环 §G.3.2](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-native-clock-loops) 的字是三个逐条执行的地址 $30$，不是把整字端点接成一条常值弧。沿用其 $L=(1+i+j+k)/2$、$H_{30}(q)=LqL$ 与连接 $\alpha=\langle q^{-1}dq,i\rangle$。令 $v=(i+j+k)/\sqrt3$。由于 $L=e^{\pi v/3}$、$L^3=-1$，从 $1$ 出发的顶点为 $1,L^2,L^4,1$；三个最短有向弧拼成

$$
q(s)=e^{sv},\quad 0\le s\le2\pi,\qquad
\alpha(q'(s))=\frac1{\sqrt3},\qquad J=\frac{2\pi}{\sqrt3}.
$$

每步角长 $2\pi/3$、端点重叠 $-1/2$；整字的原始端点仍是 $1$，在任意输入上也是恒等作用。右纤维作用为 $q\mapsto qe^{i\phi}$，故水平提升为 $\widetilde q(s)=q(s)e^{-is/\sqrt3}$：其连接值为 $1/\sqrt3-1/\sqrt3=0$。保留该提升并连续绕基路径 $N$ 次，终端为

$$
h_N=e^{-iNJ},\qquad H_i(h_N)=h_Ni\bar h_N=i.
$$

这是四个不同对象：连接积分 $NJ$、完整水平载体 $h_N$、恒定终端射线 $i$，以及切向量的平行移动。圆 $S^3$ 的 Levi-Civita 移动在这条整大圆上是恒等：沿圆的单位切向量回到自身，垂直于圆平面的两个常向量始终平行。投影球面上的切向量移动又属于另一个切丛；其读数不自动是可执行的完整四元数。重复读取一个数值 $J$ 也不提供副本或相位门。

**已有固定字可转换完整载体。** 对已提供的 $h_N$，执行地址 $1\to30$。由前节的地址公式及 $L^2=-\bar L$，其完整端点映射为

$$
\begin{aligned}
K(q)&=H_{30}(H_1(q))=qL^2=-q\bar L,\\
H_i(K(h_N))&=h_N(\bar L iL)\bar h_N
 =h_Nk\bar h_N\\
&=\cos(2NJ)k+\sin(2NJ)j.
\end{aligned}
$$

所以在同一 $X=k,Y=j,Z=-i$ 标架中，转换后的纯态是 $\tau_{2NJ}$，不是 $\tau_{-NJ}$。这里仅用了两个固定端点作用，没有可变斜率、反向环或任意角控制。一次已有手征右门 $q\mapsto q\bar L$ 也给同一射线；以下统一按两个地址计费。该转换必须作用于完整载体：$h_N$ 与 $h_Ne^{i\chi}$ 的输入霍普夫射线相同，输出相位却相差 $-2\chi$。例如 $1,i$ 的输入射线均为 $i$，转换后分别为 $k,-k$。故不存在仅以输入霍普夫射线为参数的同一映射 $K$；它也不是由这个四维公式自动得到的量子比特信道。允许的整体符号 $h_N\mapsto-h_N$ 不改变输出。无已保留的水平载体时，原始 $30^{3N}$ 后接 $K$ 始终给 $H_i(K(1))=k$，与 $N$ 无关。

**有限正索引编译，含显式常数。** 给定有理容差 $0<\varepsilon\le1$ 和目标相位 $e^{i\theta}$，假定选择侧提供一个有理转数 $\widehat y$，满足 $2\pi d_{\mathbb T}(\widehat y,\theta/(2\pi))\le\varepsilon/4$；这里 $d_{\mathbb T}(x,y)=\min_{a\in\mathbb Z}|x-y-a|$。存在有限可计算的正整数 $N\le Q<672/\varepsilon$，使

$$
d_{\rm ang}(2NJ,\theta)<\frac\varepsilon2,
\qquad |e^{2iNJ}-e^{i\theta}|<\frac\varepsilon2,
\qquad d_{\rm ang}(a,b)=2\pi d_{\mathbb T}(a/(2\pi),b/(2\pi)).
$$

完整构造如下。从 $(U_0,V_0)=(1,0)$ 递推

$$
U_{r+1}=7U_r+12V_r,\qquad V_{r+1}=4U_r+7V_r.
$$

取第一个 $U_r\ge48/\varepsilon$，令 $Q=U_r,P=2V_r$。递推保持 $U_r^2-3V_r^2=1$、$U_r$ 奇、$V_r$ 偶，因而 $\gcd(P,Q)=1$。当 $r\ge1$ 时 $1/2<V_r/U_r<1/\sqrt3$，故相邻 $U$ 的比值小于 $7+4\sqrt3<14$，首次越阈保证 $48/\varepsilon\le Q<672/\varepsilon$。令 $\beta=2/\sqrt3$，有严格估计

$$
0<\beta-\frac PQ
=\frac{2}{\sqrt3 Q(Q+\sqrt3 V_r)}<\frac1{Q^2}.
$$

最后一个不等式由 $V_r>Q/2$ 得出。将有理数 $Q\widehat y$ 舍入到最近整数 $k$，平局任取一侧，再将 $k$ 模 $Q$ 化。用欧几里得算法解 $PN\equiv k\pmod Q$，取 $1\le N\le Q$；余数零对应 $N=Q$。于是

$$
\begin{aligned}
d_{\mathbb T}(N\beta,\widehat y)
&\le N|\beta-P/Q|+\frac1{2Q}<\frac3{2Q},\\
d_{\rm ang}(2NJ,\theta)
&<\frac{3\pi}{Q}+\frac\varepsilon4
\le\left(\frac\pi{16}+\frac14\right)\varepsilon
<\frac\varepsilon2.
\end{aligned}
$$

此处 $2NJ=2\pi N\beta$。弦长不大于最短圆弧长，给出第二个结论。所有比较、舍入和模逆均为有限有理或整数运算；递推每步至少乘七，故阈值搜索也有限。这个证明检验了固定环控制下的 $O(1/\varepsilon)$ 环数；仅援引稠密性不能给出这条界。若要覆盖整个圆周，至多 $M$ 次环产生的 $M+1$ 个候选角以半径 $a<\pi$ 覆盖圆周，长度比较迫使 $M+1\ge\pi/a$。这只是整圆覆盖的下界；不能将它当作实际离散 RH 相位支持上的最坏情形下界。

**带符号条目、平局与极限。** 选择器接收本批保留的原始条目 $o$，不重新抽样。目标可直接由无分支跳跃的圆周值

$$
z(\gamma)=\frac{\gamma^2-1/4+i\gamma}{\gamma^2+1/4}
$$

解码。对非零 $\gamma$ 它等于 $e^{i\theta_o}$；负号取共轭，重数标签始终分别保留。沿实 $\gamma$ 轴的圆周速度为 $|z'(\gamma)|=1/(\gamma^2+1/4)\le4$。因此一个误差至多 $\varepsilon/32$ 的带符号高度证书，连同误差至多 $\varepsilon/8$ 的有理转数圆周近似，足以提供编译器要求的 $\varepsilon/4$ 输入证书。这里后一个误差用角度计。舍入仅作用于已取得的有理 $\widehat y$；无须判断真实相位恰好是否落在网格分界。$\gamma=0$ 时圆周公式连续给 $-1$，可用 $\theta=\pi$；实际非平凡零点不含此条目。$|\gamma|\to\infty$ 时 $z\to1$；若已有 $|\gamma|\ge8/\varepsilon$ 的证书，可用目标近似零，因为 $|\theta|\le1/|\gamma|\le\varepsilon/8$。这仍保留每个原条目的质量和记录。

有理高度代理之后的转数计算也可完全有限化。令 $B=\lceil128/\varepsilon\rceil$，用 $S_B(x)=\sum_{a=0}^B(-1)^a x^{2a+1}/(2a+1)$ 在 $|x|\le1$ 逼近 $\arctan x$，交错级数余项至多 $1/(2B+3)$，并取有理 $\widehat\pi=4S_B(1)>3$；下界由 $S_7(1)>3/4$ 及奇数部分和递增得到。当 $|x|>1$ 时用 $\arctan x=\operatorname{sgn}(x)\pi/2-\arctan(1/x)$，其中 $x=1/(2\widehat\gamma)$。用 $S_B$ 与 $\widehat\pi$ 替换后再乘二，所得有理角 $\widehat\theta$ 的误差至多 $3\varepsilon/128$，且 $|\widehat\pi-\pi|\le\varepsilon/64$。于是取 $\widehat y=\widehat\theta/(2\widehat\pi)$，相对于代理目标的角误差至多 $\varepsilon/32+\varepsilon/48=5\varepsilon/96<\varepsilon/8$。这里用了 $|\theta|\le\pi<4$、$\widehat\pi>3$；代理为零时直接取 $\widehat y=1/2$。这给出所需有理转数证书的一个显式算法，不要求无误差实数比较。

编译对目标 $\theta=0$ 同样成立；正整数 $N$ 时 $N\beta$ 不可能为整数，所以不能声称此目标被精确命中。若允许零次环，零目标可由 $N=0$ 精确给出。容差 $\varepsilon=0$ 不在有限编译结论内，对其他实际目标也未证明有限精确命中。条目标签、RH 和一个形式上的实数表达式都不自动给出高度证书；取得证书的费用记为 $C_{\rm occ}(o,\varepsilon)$，没有在无界高度上给出统一时间或位复杂度界。

**时钟、漂移与费用。** 理想编译每份指定 $3N$ 个原始路径地址及两个转换地址，合计 $3N+2<2016/\varepsilon+2$。每地址耗时 $\tau$ 的约定时钟给 $(3N+2)\tau$；这是路径指令的约定时间，水平跟踪、重置与证书若占用额外时间必须另计。若原始圆 $S^3$ 指令弧以角速率 $w>0$ 遍历，环段耗时 $2\pi N/w$，转换时间另计。水平路径的单位参数速率为 $|v-i/\sqrt3|=\sqrt{2/3}$，故其长度为 $2\pi N\sqrt{2/3}$；不能把不同路径的速率偷换成同一个物理时钟。这里的负重叠不在 $-c\log\cos a$ 的正重叠时钟定义域内；不能用该时钟的小弧估计替固定环计费。

一个明确噪声模型是：每环在理想水平终端上增加一个右纤维角误差 $\Delta_r$，$|\Delta_r|\le\eta$；共同参考的纤维角误差至多 $\sigma_0$；转换与最终状态校准的复布洛赫坐标误差至多 $\kappa$。假定这些证书对实际发出的状态成立，则三角不等式和相位加倍给每份

$$
|z_{\rm out}-e^{i\theta_o}|
\le E:=\min\left(2,\frac\varepsilon2+2Q\eta+2\sigma_0+\kappa\right).
$$

同向相干漂移可累积为 $N\eta$，独立中心随机误差则不同：若各 $\Delta_r$ 均值零、方差至多 $\sigma^2$，则 $\mathbb E|\sum_r\Delta_r|\le\sigma\sqrt N$，给平均坐标误差上界 $\varepsilon/2+2\sigma\sqrt Q+2\sigma_0+\kappa$，再以二截断。该结论须用所声明的独立性；其他方向噪声需另给状态证书。例如 $\eta\le\varepsilon/(8Q)$ 且 $2\sigma_0+\kappa\le\varepsilon/4$ 时，确定性界为 $E\le\varepsilon$；这要求的逐环精度随 $Q$ 增长而收紧。达到这些证书的校准费用 $C_{\rm cal}(\eta,\sigma_0,\kappa)$ 与水平装置费用均另计。这里没有证明噪声地板、最优性或物理加速。

**接回完整原律的消费者。** 尚需的 `MODEL` 生产者映射可精确写为

$$
(o,\varepsilon,\text{共同参考},\text{新鲜重置})
\longmapsto N(o,\varepsilon)
\longmapsto h_{N(o,\varepsilon)}
\mathrel{\mathop{\longmapsto}^{K}}\rho_{o,j,\ell}.
$$

中间一步须沿相同基环跟踪水平提升、保留完整终端及参考，在环与环之间不丢失纤维相位；不把原始门端点改称水平端点。由于 $H_{30}(qe^{i\chi})$ 一般不等于 $H_{30}(q)e^{i\chi}$，直接把同一地址作用到上次水平终端并不保证重走相同基环。每个局部副本从同一已校准的初始纤维重新执行整个过程，所有副本使用同一原条目，且在隐藏旋子之前交付。读出后未知态的克隆或重用不在此合同内；若转换读取消耗载体，就必须重新制备。给定条目与声明的共同校准变量后，还须有条件乘积重置，或改用[相关输入的联合误差证书](#mirror-arc-qomega-route-correlated-precision)。仅有一个射线、一个积分的测量值或普通端点门都不实现中间生产者映射。

若 $t\ge2$、活跃集非空，且每份满足统一的 $E$ 证书及上述条件乘积约定，[制备精度结论](#mirror-arc-qomega-route-preparation-precision) 直接给

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac{L_n E}{2A},\qquad
X_{\rm p}\in\left\{c-\frac{T_n}{4A},c+\frac{T_n}{4A}\right\}.
$$

每个活跃谐波 $j$ 用 $j$ 个新鲜过程，至多 $j(3Q+2)$ 个生产地址，另加已有局部读出及 $t$ 个辨路探针。$C_{\rm occ}$、有限选择运算、逐份重置、参考保持、水平跟踪和 $C_{\rm cal}$ 是不同的费用，不能由地址数替代。实际两端点仍均可发生，方差仍为 $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$。有限原质量公式仍是 $a_0m_R+\sum_j a_j\sum_{\mathcal O_R}p_oh_j(o)$，所以先取 $R\to\infty$、再在固定 $n,b,t,A$ 下令 $E\to0$，可用前面的遗漏矩界及有界收敛得到理想的一、二阶矩。没有尾部删除、后选择、操作性重加权或目标值系数。空活跃集与 $t=1$ 仍用前面的常数或零评分。

这条完整载体路线仍须在已登记的端点控制以外，提供保留共同参考的水平载体装置及可重复重置，证明其输出经同一个固定 $K$ 后满足两坐标与条件乘积证书，并计入 $C_{\rm cal}$ 与实际时钟。有限编译已解决“需要多少次理想固定环才能近似一个已解码目标”。下面在同一条基路径上给出另一种明确的联合操作模型，直接把环相位写入探针；其输入是受控投影操作，不是预先供应的未知相位副本。

## 同一固定环上的全分支受控投影制备

<a id="mirror-arc-qomega-route-controlled-projector-copy"></a>

**能否在一个明定的相干模型中，有限地把环相位变成相对相位副本？** `ARGUED / MODEL` 可以。对上述完整 $q(s)=e^{sv}$，$0\le s\le2\pi$，在每个采样点给一个相位已固定的受控投影扩张，保留所有分支。每环 $M$ 个采样、共 $m$ 环的探针坐标如下精确给出，并以有限误差趋于 $e^{imJ}$。这里 $m$ 表示环数，谐波阶仍用 $j$。这个权重一的探针读数不经过旧的完整姿态转换器 $K$，因而没有它的相位加倍。所有新增联合控制、共同参考、路径采样及条目精度证书都是明确的 `MODEL` 输入；下面的信道与误差证明是手工推导，未新增 Lean 验证声明。

**先给出实际作用的系统。** 信号 $S$、探针 $C$ 和每步旗标 $E_a$ 均为普通复量子比特。信号的右手泡利标架将四元数轴 $(i,j,k)$ 对应于 $(\sigma_x,\sigma_y,\sigma_z)$。令

$$
\begin{aligned}
G&=(\sigma_x+\sigma_y+\sigma_z)/\sqrt3,\qquad R(s)=e^{-isG},\\
P_0&=|\psi_0\rangle\langle\psi_0|=(I+\sigma_x)/2,\\
|\psi(s)\rangle&=R(s)|\psi_0\rangle,\qquad
P(s)=R(s)P_0R(s)^\dagger.
\end{aligned}
$$

这是 $H_i(q(s))$ 的同一投影曲线：布洛赫向量绕 $v$ 转过 $2s$，与轴的内积恒为 $1/\sqrt3$。因此 $s=0$ 到 $2\pi$ 包含投影圆的**两次**遍历，$R(2\pi)=I$。取整数 $M\ge1,m\ge0$，置 $h=2\pi/M$、$N=mM$，按次序使用 $P_a=P(rh)$，其中 $r=1+((a-1)\bmod M)$，$1\le a\le N$，并置 $Q_a=I-P_a$。采样族与条目无关，条目只选环数。

每个 $E_a$ 新鲜初始化为 $|0\rangle$。另行提供的已知联合门是

$$
\begin{aligned}
W_a&=P_a\otimes I_{E_a}+Q_a\otimes X_{E_a},\\
U_a&=\Pi_0\otimes I_{SE_a}+\Pi_1\otimes W_a,
\qquad \Pi_c=|c\rangle\langle c|_C.
\end{aligned}
$$

$P_aQ_a=0$、$X_{E_a}^2=I$ 证明两个门均为酉。规定 $W_a$ 的分支相位及其相对于闲置臂的相位，不能只规定普通信号信道。全字为 $U_N\cdots U_1$，最早作用在右边。对历史 $e\in\{0,1\}^N$，令 $A_{a,0}=P_a,A_{a,1}=Q_a$ 和 $K_e=A_{N,e_N}\cdots A_{1,e_1}$。新鲜旗标定义域上的完整等距映射为

$$
\begin{aligned}
|0\rangle|\psi\rangle&\longmapsto|0\rangle|\psi\rangle|0^N\rangle,\\
|1\rangle|\psi\rangle&\longmapsto|1\rangle\sum_eK_e|\psi\rangle|e\rangle,
\qquad \sum_eK_e^\dagger K_e=I.
\end{aligned}
$$

最后的完备性从末步开始用 $P_a+Q_a=I$ 逐次求和。$N=0$ 用空乘积和唯一空历史。任意控制块输入 $\sigma=(\sigma_{cd})_{c,d=0}^1$，迹掉全部旗标后精确得到

$$
\sigma\longmapsto
\begin{pmatrix}
\sigma_{00}&\sigma_{01}K^\dagger\\
K\sigma_{10}&\Lambda(\sigma_{11})
\end{pmatrix},\qquad
K=K_{0^N},\quad \Lambda(D)=\sum_eK_eDK_e^\dagger.
$$

这是迹保持完全正映射，不以任何旗标结果为条件。只有全零历史能与闲置臂干涉，其余历史仍全部进入 $\Lambda$，不从概率质量中删除。

**精确相位、混合度与方向。** 初始化为 $|+\rangle_C\langle+|\otimes P_0$。因 $G^2=I$、$\langle\psi_0|G|\psi_0\rangle=1/\sqrt3$，每对相邻提升满足

$$
\begin{aligned}
\langle\psi(s+h)|\psi(s)\rangle
&=f:=\cos h+i\sin h/\sqrt3,\\
KP_0&=f^NP_0,\qquad z_{m,M}=f^N,\\
\rho_C(m,M)&=\frac12
\begin{pmatrix}1&\overline{z_{m,M}}\\z_{m,M}&1\end{pmatrix},\\
\operatorname{Tr}(\rho_CX_C)+i\operatorname{Tr}(\rho_CY_C)&=z_{m,M}.
\end{aligned}
$$

投影乘积逐步留下上述相邻内积，且每环末端 $|\psi(2\pi)\rangle=|\psi_0\rangle$，证明第二行。信号也并未无扰返回：相邻布洛赫向量内积为 $k_M=1-(4/3)\sin^2h$，每次未读投影将向量投到新轴，故 $\Lambda(P_0)=(I+k_M^N\sigma_x)/2$，$N=0$ 时按空积取 $k_M^0=1$。联合 $CS$ 输出的四块是 $P_0/2,\overline zP_0/2,zP_0/2,\Lambda(P_0)/2$。在保留旗标的纯扩张中，活动臂为

$$
z|\psi_0\rangle|0^N\rangle+
\sqrt{1-|z|^2}|F\rangle,
\qquad |F\rangle\perp\mathcal H_S\otimes|0^N\rangle.
$$

仅在系数非零时定义归一化 $F$。因此损失的可见度由其余历史承担，并非归一化后消失。对 $m>0,M\ge3$，$|z|^2=[1-(2/3)\sin^2h]^N<1$，探针本征值为 $(1\pm|z|)/2$，有限输出严格混合。$m=0$ 给 $|+\rangle$；$M=1,2$ 仅采到 $P_0$，给 $z=1$，漏掉中间几何。纯相位态只在精细采样极限出现。

同一曲线的两次有向球冠面积为 $\Omega=4\pi(1-1/\sqrt3)$，所以自旋相位 $-\Omega/2\equiv J\pmod{2\pi}$，与固定 $m$ 时 $f^{mM}\to e^{imJ}$ 一致。也可直接核对符号：四元数 $h_m=e^{-imJi}$ 在此自旋表示中为 $e^{imJ\sigma_x}$，作用于 $\psi_0$ 给 $e^{imJ}$。反向次序将 $z$ 共轭。旧 $K$ 转换的是完整姿态，通过共轭得到 $2mJ$；这里读的是控制两臂间的相对系数 $mJ$。探针 $X_C,Y_C$ 到消费端 $X,Y$ 的固定标架对齐须实际校准。使用过且不再相互作用的旗标在计算基中退相干，不改变此约化输出；使 $C$ 退相干则抹去该相对系数。

**一个有限的一致误差界。** 令一个仅用于代数证明的符号变量 $B\in\{\pm1\}$ 满足 $\mathbb EB=1/\sqrt3$。则 $f=\mathbb Ee^{ihB}$、$\operatorname{Var}B=2/3$。由 $|e^{ix}-1-ix|\le x^2/2$，中心化后得 $|f-e^{ih/\sqrt3}|\le h^2/3$。逐因子伸缩且各因子模不超过一，便有

$$
|z_{m,M}-e^{imJ}|
\le\min\left(2,\frac{4\pi^2m}{3M}\right),\qquad
D(\rho_C,\tau_{mJ})=\frac12|z_{m,M}-e^{imJ}|.
$$

迹距离等式由两态之差的本征值 $\pm|z-e^{imJ}|/2$ 得出。代数变量 $B$ 没有给装置添加随机噪声假设。

**权重一相位的有限环数选择。** 给定有理 $0<\varepsilon\le1$，条目侧提供有理转数 $\widehat y$，其与 $\theta_o/(2\pi)$ 的圆周距离至多 $\varepsilon/32$。从 $(D_0,F_0)=(1,0)$ 递推

$$
D_{r+1}=2D_r+3F_r,\qquad F_{r+1}=D_r+2F_r.
$$

取第一个 $D=D_r\ge8/\varepsilon$，置 $F=F_r$。恒等式 $D^2-3F^2=1$ 给 $\gcd(D,F)=1$；$r\ge1$ 时 $1/2\le F/D<1/\sqrt3$，且 $D_{r+1}/D_r<4$。故搜索有限，$8/\varepsilon\le D<32/\varepsilon$，并且

$$
0<\frac1{\sqrt3}-\frac FD
=\frac1{\sqrt3 D(D+\sqrt3 F)}<\frac1{3D^2}.
$$

将有理 $D\widehat y$ 按固定平局规则舍入到最近整数 $k$，解 $mF\equiv k\pmod D$，取 $0\le m<D$。这给

$$
\begin{aligned}
d_{\mathbb T}(m/\sqrt3,\widehat y)&<\frac1{3D}+\frac1{2D}=\frac5{6D},\\
d_{\rm ang}(mJ,\theta_o)&<\frac{5\pi}{3D}+\frac{\pi\varepsilon}{16}
\le\frac{13\pi\varepsilon}{48}<\varepsilon.
\end{aligned}
$$

所有步骤都是有限整数或有理运算，不比较真实相位是否恰在分界。前段的有理转数算法以容差 $\varepsilon/2$ 执行即可供应所需输入：带符号高度误差至多 $\varepsilon/64$ 给总角误差至多 $\varepsilon/8$，故转数误差小于 $\varepsilon/32$。仍须付取得该高度证书的 $C_{\rm occ}(o,\varepsilon/64)$。符号通过 $z(\gamma)$ 保留；负纵标选共轭目标，重数标签不合并。$\gamma=0$ 的连续目标为 $-1$，高处趋于 $1$，均无分支跳跃。允许 $m=0$ 时零目标可精确命中；正 $m$ 的 $m/\sqrt3$ 非整数。零容差与其他目标的有限精确命中不由此证明。

**采样、重置与相位参考如何一起计入？** 对有理坐标容差 $0<E\le1$，令

$$
\varepsilon=E/3,\qquad B_E=\lceil96/E\rceil,\qquad
M=\left\lceil\frac{4(22/7)^2B_E}{E}\right\rceil.
$$

所有条目用同一个 $M$ 和同一采样路径，仅选择 $m<B_E$。因 $\pi<22/7$，网格误差小于 $E/3$，选择角误差小于 $E/3$，每份最多 $N\le B_EM$ 次受控调用。设信号、探针初态的联合迹距离误差为 $d_0$，每步新鲜独立旗标制备或替换的半 diamond 误差至多 $r$，受控门相对于指定相位门的算子范数误差至多 $\nu$，采样投影误差为 $\|\widetilde P_a-P_a\|\le d_P$，最终参考对齐误差为 $d_f$。这些是对实际相关系统的证书；半 diamond 范数采用 $\|\cdot\|_\diamond/2$，故允许保留任意旁观系统。

由 $\|W_P-W_{\widetilde P}\|\le2d_P$、酉共轭的半 diamond 距离不超过酉算子距离，以及信道收缩和逐步三角不等式，实际探针到理想有限电路的距离至多

$$
d=d_0+N(r+\nu+2d_P)+d_f,
\qquad
|z_{\rm out}-e^{i\theta_o}|
\le\min\left(2,\varepsilon+\frac{4\pi^2m}{3M}+2d\right).
$$

最后的 $2d$ 界也适用于非赤道误差：沿两复坐标之差方向取一个范数一泡利算子即可用迹对偶性。取 $d_0,d_f\le E/48$，并使 $r,\nu,2d_P$ 各不超过 $E/[24(B_EM+1)]$，则 $d\le E/6$，总坐标误差不超过 $E$。参数误差 $|\Delta s|\le\xi$ 给 $d_P\le\sqrt{2/3}\xi$，因为 $\|P'(s)\|=\sqrt{2/3}$。相对活动臂的系统相位属于 $\nu$，不能当成无关整体相位。若用量子记忆实现参考，须以包含下述参考返回条件的联合信道误差替代相应门误差；理想外部经典标架是另一项明定模型。只校准平均边缘态不提供这些证书。

上述确定性界不要求逐步噪声独立。另在独立于过程的、相互独立且均值零的标量活动臂相位误差模型中，若每步方差至多 $\sigma^2$，则 $|\mathbb Ee^{i\Delta_a}-1|\le\sigma^2/2$，乘积伸缩给平均坐标的额外误差至多 $N\sigma^2/2$。这不是任意随机门误差的界，也不是噪声地板。

**实际资源与时钟。** 指定扩张每份需 $N=mM$ 次受控操作、$N$ 个清洁旗标输入、一份固定 $P_0$ 和一份 $|+\rangle_C$。完整酉实现保留 $N$ 枚旗标和两枚数据比特；逐步迹掉已用旗标等价。重用一枚旗标时，首次制备后需 $N-1$ 次无条件替换；若还须清洁归还它，再加一次替换。废弃浴可以保留信息，无须酉地恢复全部环境；再次使用的记忆或浴则须计入证书。$N=0$ 时不需旗标。采样表有 $M$ 项，单项索引用 $\lceil\log_2M\rceil$ 位；控制序列可循环执行。全门的共轭分解至多使用 $N$ 次固定耦合和 $2N$ 次信号转动，均是新增模型操作。

若串行时钟给每次受控操作 $\tau_U$、每次清洁旗标输入 $\tau_E$，该部分为 $N(\tau_U+\tau_E)\le B_EM(\tau_U+\tau_E)$。将各 $C$ 暂以耗时计，完整串行账为

$$
\begin{aligned}
T_{\rm copy}={}&T_{\rm init}+N(\tau_U+\tau_E)
+C_{\rm occ}+C_{\rm select}\\
&+C_{\rm sample}+C_{\rm cal}+C_{\rm reference}+T_{\rm align}.
\end{aligned}
$$

$T_{\rm init}$ 包含每份新鲜信号、探针的准备或重置，$C_{\rm select}$ 是有限选择运算；其他项分别支付证书、采样校准及参考过程。若另行执行原生路径骨架，再加 $3m$ 个地址，每地址 $\tau$ 则为 $3m\tau$；若另定原始弧角速率 $w$，相应环段为 $2\pi m/w$。这两种原始路径时钟不能替新增耦合计时，也不与负重叠弧上未定义的正对数时钟混用。充分的模型调用上界是 $m=O(E^{-1}),M=O(E^{-2}),N=O(E^{-3})$，不是最优性、物理加速或无界高度上统一运行时间。取得上述精度的 $C_{\rm cal}$、$C_{\rm sample}$、$C_{\rm reference}$ 及 $C_{\rm occ}$ 尚无装置费用界。

**接入同一个完整原律李系数消费者。** 给定同一条目 $o$，在乘积初态、互不反馈的环境和固定独立控制上重复 $j$ 次，逐份迹掉环境，联合输出恰为 $\rho_C(m(o),M)^{\otimes j}$。这是重新执行已知制备，不是克隆未知态。共同经典校准变量下逐分支满足乘积和坐标界也足够。有限量子参考若被重复使用，单份边缘态结论不能代替联合返回或重置证书。

在此前提下，令 $h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell}$。沿用 $v_j=2^{1-j}$、$T_v=T_n$、$w_j=|a_j|/(v_jT_n)$，逐因子伸缩给 $|h_j-C_j|\le\min(2,jE)$。仍对每个带符号解析条目及其重数使用 $p_o=A/(b^2+\gamma_o^2)$，不重抽批内持续标记。用偶子集读数返回的符号选一次切向，整批共享同一独立八卦旋子；$H_{\rm fin}$ 的探测器、原标签、公平核平局、等路线先验与事后路线比较全都沿用。于是

$$
\begin{aligned}
X_{\rm p}&=c+\frac{T_n\operatorname{sgn}(a_J)}{2A}(U-1/2)
\in\{c-T_n/(4A),c+T_n/(4A)\},\\
\mathbb E[X_{\rm p}\mid o]&=\frac{g_t}{2A}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right),\\
\left|\mathbb EX_{\rm p}/g_t-\lambda_n\right|&\le\frac{L_nE}{2A}.
\end{aligned}
$$

每个 $j$ 至多需 $jB_EM$ 次新增受控调用，另有原消费者的 $j$ 次局部测量、$j-1$ 枚选择位及 $t$ 份辨路探针。两收益端点仍实际发生，方差为 $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$，上界取等恰在均值为 $c$。有限原质量公式仍为

$$
\mathbb E[X_{\rm p}\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+
\sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).
$$

以 $B_{\rm score}=c+T_n/(4A)$ 控制遗漏一阶、二阶矩，分别至多 $B_{\rm score}\epsilon_R$、$B_{\rm score}^2\epsilon_R$，先令 $R\to\infty$；固定 $n,b,t,A$ 后令 $E\to0$，由前面的有界收敛论证得到理想一、二阶矩。没有操作性截尾、后选择、重加权或依赖未知答案的系数。$n=1,b=1/2$ 用常数 $g_t/(2A)$，无需生产者；$t=1$ 用零评分而不除以 $g_1$，其余零系数按原活动集略去。若实际输出仅有相关联合证书，则用前述 $\Gamma_j$ 界；不能把边缘精度套入此乘积结论。

## 联合操作与重置的来源边界

<a id="mirror-arc-qomega-route-coherent-source-boundary"></a>

**哪些原文操作已经足够，哪些联合信息仍未给出？** `ARGUED / MODEL` [《量子几何》的读写合同](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/zh/ch34-s21-perception-action-holonomy.md#sec-ch34-21-1)给出未读捏合、按已存经典记录选择的 WRITE、装置转向和共同标架变换；其重置例子还明确给出 $\mathcal R_0(A)=\operatorname{Tr}(A)|0\rangle\langle0|$。这些数学合同各有作用，但经典记录选择尚未指定相干控制的非对角块。

对单步 $P$，字面扩张要求的新鲜旗标等距映射是 $|0\rangle\psi\mapsto|0\rangle\psi|0\rangle$、$|1\rangle\psi\mapsto|1\rangle(P\psi|0\rangle+Q\psi|1\rangle)$。不过，只要已用环境永不反馈，生产者只需更弱的保留 $CS$ 信道。令 $B_P=\Pi_1\otimes Q$、$A_P=I-B_P$，则

$$
\begin{aligned}
\Phi_P(\sigma)&=A_P\sigma A_P+B_P\sigma B_P,\\
\Phi_P\!\begin{pmatrix}D_{00}&D_{01}\\D_{10}&D_{11}\end{pmatrix}
&=\begin{pmatrix}
D_{00}&D_{01}P\\PD_{10}&PD_{11}P+QD_{11}Q
\end{pmatrix}.
\end{aligned}
$$

$A_P,B_P$ 是互补投影，秩分别为三、一。这是**联合二结果捏合**；三维补空间内部的相干性须保留，不能再把它拆成三个经典结果。上式由新鲜旗标扩张直接迹掉 $E$ 得到。之后每步只作用当前 $CS$ 和新旗标，与迹掉所有旧旗标交换；归纳即得整个有限字的相同 $CS$ 输出，包括与任意保留旁观系统的关联。因此一个真正提供 $\{A_P,B_P\}$ 的联合 READ 已足够。无需在新鲜 $|0\rangle_E$ 定义域以外对任意旗标输入实施完整 Toffoli，也无需在采用此约化合同的装置中保留完整扩张。

同一恒等式覆盖整个路径族及两次遍历：

$$
U_{P(s)}=(I_C\otimes R(s)\otimes I_E)U_{P_0}
(I_C\otimes R(s)^\dagger\otimes I_E).
$$

$\Phi_{P(s)}$ 也有相应的信道共轭式。在 $P_0,Q_0$ 基中，$U_{P_0}$ 当且仅当 $C=1,S\in Q_0$ 时翻转 $E$；这给出字面模型的固定耦合。把同一 $R(s)$ 与逆变换分别乘匹配的整体相位，两相位恰抵消，$P(s)$ 和两个联合公式均不变。真正需要单独固定的是**活动臂相对闲置臂**的相位。

为证明来源上的不蕴含，即使额外允许全部普通 $SE$ 酉信道，也可将 $W_P$ 换成 $e^{i\chi}W_P$，普通信道和经典两分支均完全相同；受控扩张的 $01$ 块却变成 $e^{-i\chi}D_{01}P$，$10$ 块取共轭因子。这仍是合法完全正迹保持扩张。在实际第一步的输入 $|+\rangle\langle+|\otimes P_0$，

$$
p(s)=\operatorname{Tr}(P(s)P_0)
=1-\frac23\sin^2s\ge\frac13.
$$

$\chi=0,\pi$ 给出的探针边缘态距离为 $p(s)$，保留 $CS$ 态距离为 $\|P_0P(s)\|_1=\sqrt{p(s)}$；后者由差矩阵的非对角块 $P_0P(s)$ 的奇异值求得。所以歧义出现在实际可达输入上。任一非空有限字中，各步相位使 $z$ 乘 $e^{i\sum_a\chi_a}$，在一步插入 $\pi$ 就翻转非零 $z$。控制比特退相干也是相同经典分支的另一扩张。这些例子证明受限来源合同没有决定联合相干作用，并非反驳已明确给定 $U_P$ 的模型。若另行授予任意复合系统上的任意联合信道或上述联合 READ，它本身就提供了额外模型权限。

[原生双侧门](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)作用于四元数 $q\mapsto aq\bar b$，六位地址是经典标签；原文未把它们绑定到独立的 $C,S,E$ 张量端口。单射线也不是自动合适的全门载体：取 $G(q)=Lq\bar L$，则 $H_i(1)=H_i(i)=i$，但 $G(1)=1,G(i)=j$，输出读数为 $i,-i$。原文还给出双参考与单重态联合读出，故不能凭空假定所有操作都局部，或用有限端点群否定路径 holonomy。此处结论是载体与相干扩张尚未被来源实例化，不是物理不可实现定理。

**原文的局部重置已经证明什么？** 一旦指定 $E$ 是 $\mathcal R_0$ 的局部端口，对任意旁观系统 $A$，把 $\omega_{AE}=\sum_{a,b}\omega_{ab}\otimes|a\rangle\langle b|$ 展开便得

$$
(\operatorname{id}_A\otimes\mathcal R_0)(\omega_{AE})
=\operatorname{Tr}_E(\omega_{AE})\otimes|0\rangle\langle0|.
$$

所以这一替换信道对纠缠输入也精确解耦；半 diamond 误差 $r$ 自动给相关输入上的误差 $r$。这不需要再加一个“重置后无旁观关联”的独立公理。它也不恢复另一个已经关联的参考 $R$，或证明重用浴没有反馈。

有限混合输出恰好说明只归还参考边缘态为何不足。令其谱分解为 $\rho=\lambda_+\rho_++\lambda_-\rho_-$，其中正交纯态权重 $\lambda_\pm=(1\pm|z|)/2$。参考保存一个按这些权重抽取的位，每次据此输出同一个本征态，参考边缘和每份输出边缘都正确；两份却为 $\lambda_+\rho_+^{\otimes2}+\lambda_-\rho_-^{\otimes2}$。对 $O=\rho_+-\rho_-$，联合 $O\otimes O$ 均值为一，乘积输出为 $|z|^2<1$。精确纯边缘的极限则强制乘积，此反例不适用于该边界。

对一个具体的重复使用实现，充分的联合证书可写为

$$
\frac12\left\|\widehat{\mathcal G}_a\circ\mathcal I_\eta
-\mathcal I_\eta\circ\mathcal G_a\right\|_\diamond\le e_a,
\qquad \mathcal I_\eta(D)=D\otimes\eta_R.
$$

这里 $R$ 列全复用记忆，$\mathcal G_a$ 是理想保留信道及所需替换，实际 $\widehat{\mathcal G}_a$ 包含相应参考操作。证书同时给正确相干作用和与任意旁观系统的参考解耦。收缩与逐步三角不等式给整个有限字、再给 $j$ 次制备的误差至多初态误差加 $\sum_a e_a$，重置和准备步骤均须计入。全 diamond 域是一个充分条件；若证明全部可达联合输入在一个不变域内，只在该域及其旁观关联上给同样证书也足够。丢弃且不再使用的浴无须返回初态，复用记忆必须计入。

由此，同一环在明确相干模型中的有限相位复制和原律消费者已经接通；原生张量编码、相位固定的联合耦合或联合 READ、以及带实际费用的重复参考过程仍未实例化。下一项有用的来源工作是对**一个实际提出的原生联合端口**核对 $D_{01}P,PD_{10}$、三维补空间相干性和上述有限时域的参考返回证书，并核对其费用；这会直接决定现有生产者能否落到该端口。没有新的端口或过程证据时，本来源判断止于这条精确边界，重复假设同一受控接口不能进一步推出内生物理来源或统一理论。
