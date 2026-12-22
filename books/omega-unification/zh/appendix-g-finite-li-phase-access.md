# 有限李系数估计与相位访问

固定阶李系数可以在完整原持续零点条目分布下，由有界原生辨路评分估计。有限 Fejér 恒等式精确消去逆平方出现权重；纯相位副本给出精确衰减谐波，每个固定 $0<v<1$ 可见度所需副本数为谐波阶的二次阶。对未知但有已知正下界的混合半径，有限设置的局部测量则给一致近似：谐波误差 $\epsilon$ 与相位误差 $\delta_\phi$ 产生至多 $(S_n\epsilon+L_n\delta_\phi)/(2A)$ 的李均值偏差。下文给出效应、实际矩与独立完整批次的有限 RMS 保证，保留所有正负条目、重数及事后评分记录。

固定原生 $30^3$ 环怎样提供输入？明定的全分支受控投影模型在同一路径上给有限混合副本，分离模长与辐角后，在固定半径下界上每份相位误差 $\delta_\phi$ 的充分调用数为 $O(\delta_\phi^{-2})$。原有近纯坐标证书及其三次调用预算仍有效。另一条路线若另有保留共同参考的完整水平四元数载体，则任意圆周目标的角误差小于 $\varepsilon/2$，所需环数小于 $672/\varepsilon$，再用两个固定原生地址转换到相位态。两种制备的[完整证明与来源边界](appendix-g-fixed-loop-phase-production.md)单列成同一专题；原始端点、单个霍普夫射线、普通 READ 与经典 WRITE 各自保留其实际权限。数学推导标为 `ARGUED`，实际制备、参考与读出保留 `MODEL` 身份。

校准或装置随历史复用时，[条件李评分与复用记忆](appendix-g-conditional-li-history.md)在同一评分上证明确定有限时域的漂移—鞅界，并用完整过程距离转移风险；实际条件校准和全记忆返回各有明确合同。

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

[中心零的有效条目源](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-parameters)从实际完成 $\xi$ 函数一致给出 $A=A_b$ 的名与原律精确抽样：相对于任意 $b>0$ 的柯西名有效，可计算 $b$ 时为自主数字算法。每个标签明确为 $(\sigma,k)$，保留解析重数；不输入 $\lambda_n$，也不截尾。实际公平位和与装置／记忆的条件独立性仍是 `MODEL`；精确标称 $J$ 抽签是另一个既有合同，不能从任意名判定 $b=1/2$ 或其零支撑。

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

任一 $N$ 副本有限仪器的事件都可拉回为输入上的效应 $0\le E\le I$。明确取归一化 Dicke 态 $|D_k\rangle=\binom{N}{k}^{-1/2}\sum_{x\in\{0,1\}^N:|x|=k}|x\rangle$，其中 $|x|$ 为汉明重量，输入写为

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

### 谐波相位态的精确标志制备

<a id="mirror-arc-qomega-route-exact-harmonic-preparation"></a>

`MODEL / ARGUED` 给定 $S$ 的同一出现项纯相位态，定义 $P_{N,j}$ 为在 $N$ 份输入上制备精确纯输出 $(|0\rangle+e^{ij\theta}|1\rangle)/\sqrt2$ 的最大一致成功概率，整数 $j\ge1$。成功带有标志，失败输出任意，成功概率在每个实际零点出现项上相同。也可等价地要求整个圆周上的最坏情形保证。令 $p_k=2^{-N}\binom Nk$ 在 $0\le k\le N$ 时成立，其余为零。则

$$
P_{N,j}=1-\sum_{r=0}^{j-1}\left|\sum_{\ell\ge0}(-1)^\ell p_{r+\ell j}\right|.
$$

该概率等于 $\Pr(\tau_j\le N)$，其中 $\tau_j$ 为从零出发的公平简单随机游走首次到达 $-j$ 或 $j$ 的时刻。一个固定的序贯量子协议同时达到每个 $N$ 的最优值，平均消耗 $j^2$ 份副本，这也是整个圆周上的最优最坏相位期望成本。特别地，$N<j$ 时 $P_{N,j}=0$，$P_{j,j}=2^{1-j}$，而 $N\ge1$ 时 $P_{N,1}=1$。固定 $j\ge2$、$N\ge1$，置 $\eta_j=\cos(\pi/(2j))$。精确失败指数来自

$$
\eta_j^N\le1-P_{N,j}\le j\eta_j^N.
$$

该定理还给出高阶谐波的精确二次副本阈值。当 $j\to\infty$ 且 $N/j^2\to\alpha>0$ 时，

$$
1-P_{N,j}\longrightarrow
S(\alpha)=\frac4\pi\sum_{m=0}^\infty
\frac{(-1)^m}{2m+1}\exp\left[-\frac{\pi^2(2m+1)^2}{8}\alpha\right].
$$

极限是生成元为 $\partial_x^2$、从零出发且在 $\pm1/2$ 吸收的布朗运动在时刻 $\alpha/8$ 前的生存概率。因此对每个所需的成功概率 $0<v<1$，最小 $N$ 满足 $N/j^2\to\alpha_v$，其中 $S(\alpha_v)=1-v$。

**有限副本证明。** 对称输入向量为 $\sum_{k=0}^N\sqrt{p_k}z^kD_k$，其中 $z=e^{i\theta}$。每个精确成功 Kraus 算子将该向量映为 $f(z)(|0\rangle+z^j|1\rangle)$，其中 $f$ 为多项式。事实上两个输出分量多项式 $g_0,g_1$ 在无穷多个不同实际相位上满足 $g_1(z)=z^jg_0(z)$，故恒等式处处成立。次数给出 $\deg f\le N-j$。若成功概率在实际相位上恒定，则相应三角多项式恒等地延拓为同一常数。在整个圆周的最坏情形问题中，对输入旋转取平均并以 $j$ 倍角度的输出旋转补偿，保持精确性，并使概率恒定且至少等于原最坏情形值。

更直接地，将每个乘子写为 $f_\nu(z)=2^{-1/2}\sum_k c_{\nu,k}z^k$，置 $t_k=\sum_\nu |c_{\nu,k}|^2$。由 Fourier 正交性，平均成功概率为 $\sum_k t_k$。成功效应在 Dicke 基中的对角元为 $(t_k+t_{k-j})/(2p_k)$。反过来，每个可行的对角选择均可由下列固定 Kraus 算子实现，其中 $0\le k\le N-j$，

$$
K_k=\sqrt{t_k/(2p_k)}\,|0\rangle\langle D_k|
+\sqrt{t_k/(2p_{k+j})}\,|1\rangle\langle D_{k+j}|.
$$

这里 $t_k\ge0$ 为该分支的一致概率，在指标范围外为零。将对角平方效应求和，整个成功操作不增迹当且仅当对 $0\le k\le N$ 有 $t_k+t_{k-j}\le2p_k$。最优值为 $\sum_k t_k$ 的最大值。互补效应的平方根完成量子仪器。Gour 和 Spekkens 给出荷移位 Kraus 形式与单移位最优值，而 Marvian 和 Spekkens 给出随机 $U(1)$ 协变变换的一般判据（推论 27 及第 IX.A 节）。[Gour 和 Spekkens，引理 2 与定理 5](https://doi.org/10.1088/1367-2630/10/3/033023) · [Marvian 和 Spekkens](https://doi.org/10.1088/1367-2630/15/3/033001)

约束分解为互不相交的路径，顶点容量为 $p_{r+\ell j}$，边流量为 $t_{r+\ell j}/2$。每条边从两类奇偶顶点消耗等量质量，故总边流量至多为较小奇偶质量。记两类奇偶质量为 $a_r,b_r$，则总成功概率至多为 $\sum_r2\min(a_r,b_r)=1-\sum_r|a_r-b_r|$。

**最优序贯实现。** 保持累积量子位处于 $\psi(k\theta)=(|0\rangle+z^k|1\rangle)/\sqrt2$，初始为已知的 $\psi(0)=|+\rangle$。以累积量子位作控制、新相位副本作目标施加 CNOT，而后在计算基测量目标。结果零使累积量子位成为 $\psi((k+1)\theta)$，结果一使其成为 $\psi((k-1)\theta)$，差一个整体相位 $z$。对每个相位与每段过去结果，两种结果的概率均为 $1/2$。到达 $k=\pm j$ 时停止，在 $-j$ 时施加固定 Pauli $X$。这是一个相位无关的量子仪器，其在预算 $N$ 内成功的概率为首次到达概率 $\Pr(\tau_j\le N)$。

为识别该概率，对整数 $r$ 定义 $\delta_N(r)=\sum_{\ell\in\mathbb Z}(-1)^\ell p_{r+\ell j}$。由二项递推，$b_N(s)=[b_{N-1}(s-1)+b_{N-1}(s+1)]/2$，其中在 $s\equiv N\pmod2$ 的格点置 $b_N(s)=\delta_N((N+s)/2)$。对 $s=j$ 及 $s=-j$，只要其奇偶性允许，二项反射 $k\mapsto N-k$ 将求和项配成符号相反的两项，故边界值为零。初始时 $b_0$ 在 $-j<s<j$ 中等于零点上的单位质量。由吸收随机游走递推的唯一性，内点有 $b_N(s)=\Pr(S_N=s,\tau_j>N)$，其中 $S_N$ 为游走位置。由于 $\delta_N(r+j)=-\delta_N(r)$，为每个剩余类选取满足 $-j\le2r-N<j$ 的代表。内点值非负，任何边界值为零。故 $\sum_r|\delta_N(r)|=\Pr(\tau_j>N)$，达到上述容量上界。

游走的平均停止时间有限，因为从任何当前内点出发，每 $2j$ 步均有一致正的退出概率。方程 $m(k)=1+[m(k-1)+m(k+1)]/2$ 与 $m(\pm j)=0$ 给出 $m(k)=j^2-k^2$。对任意整个圆周上的精确停止协议，在第 $N$ 步前完成的事件可通过补齐未用副本定义为 $N$ 副本成功仪器，其圆周平均成功率至多为 $P_{N,j}$。由尾和公式及 Tonelli 定理，圆周平均期望成本至少为 $\sum_{N\ge0}\Pr(\tau_j>N)=j^2$，最坏相位期望成本也至少为该平均值。上述单个序贯实现达到等号。

**固定与增长的谐波阶数。** 令 $\delta_r=\sum_{\ell\ge0}(-1)^\ell p_{r+\ell j}$ 和 $z_s=\exp(i(2s+1)\pi/j)$，其中 $0\le s<j$。则 $\sum_r\delta_r z_s^r=((1+z_s)/2)^N$。有限 Fourier 变换求逆给出 $\delta_r=j^{-1}\sum_sz_s^{-r}((1+z_s)/2)^N$。由于 $(1+z_s)/2$ 的最大模为 $\eta_j$，在两个方向运用三角不等式即得失败概率界。

对于增长的 $j$，用有符号奇整数 $h\in(-j,j]$ 标记各根。令 $x=(r-N/2)/j$，得

$$
j\delta_r=\sum_{\substack{h\ {\rm odd}\\-j<h\le j}}
\cos^N\left(\frac{\pi h}{2j}\right)e^{-i\pi hx}.
$$

对每个固定 $h$，$\log\cos(\pi h/(2j))=-\pi^2h^2/(8j^2)+O_h(j^{-4})$。由 $|y|\le\pi/2$ 时的界 $\cos y\le e^{-y^2/2}$ 与 $N/j^2\to\alpha>0$，当 $j$ 足够大时所有项受独立于 $j$ 的可求和高斯界控制。故所列函数关于 $x$ 一致收敛至连续反周期函数 $F_\alpha(x)=\sum_{h\ {\rm odd}}e^{-\alpha\pi^2h^2/8}e^{-i\pi hx}$。其绝对值以一为周期，所以 $|j\delta_r|/j$ 在任意起点的单位长度区间上形成的 Riemann 和收敛至 $|F_\alpha|$ 的单周期积分。在 $(-1/2,1/2)$ 上，该级数是从零出发的 Dirichlet 热核，归一化偶特征函数为 $\sqrt2\cos((2m+1)\pi x)$，奇特征函数在零处消失。由正性，该积分等于热生存质量，逐项积分给出 $S(\alpha)$。由于吸收布朗转移密度在区间内部为正，且路径在每个正的额外时间内均可能退出，生存概率连续且从一严格减至零。丢弃一份输入给出 $N$ 的单调性，故在 $\alpha_v-\varepsilon$ 和 $\alpha_v+\varepsilon$ 处应用扩散极限，将最小副本数夹逼至所述常数。

**精确符号与同时正交分量。** 同一个 $P_{N,j}$ 也是精确条件余弦符号在整个圆周最坏情形或一致成功问题中的最优概率。为证上界，记成功概率与带符号成功概率为 $s,h$。恒等式 $h=s\cos(j\theta)$ 延拓至整个圆周。在角度 $\pi l/j$ 处，成功符号必须等于 $(-1)^l$。分别对网格指标 $l=0,\ldots,2j-1$ 的偶数与奇数输入取平均。令 $v_a=\sum_{k\equiv a\ ({\rm mod}\ 2j)}\sqrt{p_k}D_k$。两种所得状态均分解为相互正交的剩余类块 $r=0,\ldots,j-1$，其非归一化向量分别为 $v_r+v_{r+j}$ 与 $v_r-v_{r+j}$。这由两组网格上单位根求和得到。在块 $r$ 中，两者共同的模平方为 $a_r+b_r$，内积为 $a_r-b_r$。任何无误符号测量均可压缩到各块。在等距扩张中，两向量的成功部分相互正交，故其内积等于失败部分的内积。由 Cauchy–Schwarz 及算术几何平均不等式，此块的平均失败至少为 $|a_r-b_r|$。求和即得与精确相位制备相同的上界。对序贯所得纯态测量 $X$ 即达到上界。在尾和论证中使用同一个有限网格平均，也给出整个圆周上精确的停止余弦仪器的最坏相位期望副本成本下界 $j^2$。

成功制备纯态后，接收方可以选择测量 $X$ 或 $Y$。若要求在同一个成功事件中返回两种符号 $A,B\in\{\pm1\}$，其条件均值分别为 $\cos(j\theta),\sin(j\theta)$，则阈值变为 $2j$，首阈值最优概率为 $4^{1-j}$。上界证明无需假设两个符号独立。对任意成功结果 $(a,b)$，由正性，每个测量振幅必须在 $z^j=-a$ 的 $j$ 个根及互不相交的 $z^j=-ib$ 的 $j$ 个根上消失。两条边缘恒等式由实际支撑延拓，故每个振幅均可被 $(1+az^j)(1-ibz^j)$ 整除，得到次数下界。当 $N=2j$ 时，联合概率为 $4d_{ab}(1+a\cos(j\theta))(1+b\sin(j\theta))$，其中 $d_{ab}\ge0$。比较两个余弦边缘使共同成功概率 $s$ 为常数加正弦，而比较两个正弦边缘使其为常数加余弦。故 $s$ 为常数且四个 $d_{ab}$ 均等于同一 $d$。振幅系数向量占据 Dicke 层 $0,j,2j$，系数正比于 $1,a-ib,-iab$。将四个效应求和得对角元 $4d/p_0,8d/p_j,4d/p_{2j}$。因此 $s=16d\le\min(4p_0,2p_j)=4^{1-j}$，其中 $\binom{2j}{j}\ge2$。分别在两个新鲜的 $j$ 副本块上施行首阈值相位制备，并各测量 $X$ 和 $Y$，达到该界。

**仅限实际 RH 相位的成功率。** 带符号零点相位的支撑很窄，允许非常数成功概率会严格提高上述极小极大目标在该支撑上的值。对 $N=3,j=2$，令 $c=\inf_o\cos(\theta_o)$。首个正高度 $\gamma_1>14$ 给出 $c=(4\gamma_1^2-1)/(4\gamma_1^2+1)>3/5$。支撑特定纯态问题的精确最优值为 $3(1+c)/8=3\gamma_1^2/(4\gamma_1^2+1)$，由单个成功算子达到，

$$
A=|0\rangle\left(\tfrac{\sqrt3}{2}\langle D_0|+\tfrac12\langle D_1|\right)
+|1\rangle\left(\tfrac12\langle D_2|+\tfrac{\sqrt3}{2}\langle D_3|\right).
$$

其行正交归一，成功概率为 $3(1+\cos\theta)/8$。为证上界，归一化目标的线性乘子具有二阶系数 Gram 矩阵 $H\succeq0$，成功概率为 $v^\dagger H v$，其中 $v=(1,z)^\top$ 为列向量。若归一化目标的乘子系数为 $c_{\nu,0},c_{\nu,1}$，则 $H_{ab}=\sum_\nu\overline{c_{\nu,a}}c_{\nu,b}$。成功效应在层 $0,1$ 的块为 $\begin{pmatrix}4H_{00}&4H_{01}/\sqrt3\\4H_{10}/\sqrt3&4H_{11}/3\end{pmatrix}$，在层 $2,3$ 的块中容量缩放反向。复共轭及用输出 $X$ 补偿的 Dicke 反序均反射相位，取平均保持可行且不会降低带符号支撑上的最小成功概率。这将 $H$ 化为 $\begin{pmatrix}x&y\\y&x\end{pmatrix}$，其中 $x\ge|y|$。用 $|y|$ 替换 $y$ 保持两个效应块的谱，且提高支撑上的成功率。效应块的最大特征值为 $(8x+4\sqrt{x^2+3y^2})/3$。对 $x>0$ 令 $u=y/x\in[0,1]$，则目标至多为 $(3/2)(1+cu)/(2+\sqrt{1+3u^2})$。其导数与 $c(2\sqrt{1+3u^2}+1)-3u$ 同号，由于 $3u/(2\sqrt{1+3u^2}+1)$ 递增至 $3/5$，此导数非负。最优点为 $u=1$、$x=3/16$，由上式 $A$ 实现。这一副本数的整个圆周最优值为 $1/2$。[首个零点的区间证书](appendix-a-window-cutoffs-and-path-memory.md)

**在完整原律 Li 估计器中的应用。** 在固定设置 $j$ 下，对成功制备的旋子测量 $X$ 给出完整条件余弦值，测量 $Y$ 给出正弦值。失败时返回公平符号可得到全程保留的余弦可见度 $P_{N,j}$。另一方式是在同一个出现项和已选设置下运行序贯仪器直至首次触边，平均恰消耗 $j^2$ 份输入。若在同一出现项和设置下重复固定 $N$ 副本块，则 $P_{N,j}>0$ 时的平均消耗为 $N/P_{N,j}$。该操作保持原出现项律及谐波抽签律。若每个新块重抽出现项，仅接受成功会以成功函数重加权原出现项律。即使在固定谐波上成功率恒定，重抽设置再接受也可能改变抽签权重。对上述非常数三副本滤波器，失败返回公平符号后的余弦均值为 $3\cos(2\theta)/8+3[\cos\theta+\cos(3\theta)]/16$。一致可见度得分要求所选谐波的常数倍。序贯游走全程保持出现项及设置，避免上述两类变化。该定理针对纯态制备，并假设相应集体仪器及新鲜输入已提供。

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

这一效应属于成熟的协变相位测量框架。D’Ariano、Macchiavello 与 Perinotti，*Optimal phase estimation for qubits in mixed states*，Phys. Rev. A **72**, 042327 (2005)，[DOI:10.1103/PhysRevA.72.042327](https://doi.org/10.1103/PhysRevA.72.042327)，[原文第二节，式 (4)、(9)–(10)、(16)–(20)](https://ar5iv.labs.arxiv.org/html/quant-ph/0411133#S2) 给出协变种子 POVM 及其余弦矩。这里的纯对称空间实例可直接写成 $M(d\phi)=(|e_\phi\rangle\langle e_\phi|+P_{\rm sym}^{\perp})d\phi/(2\pi)$，其中 $|e_\phi\rangle=\sum_{k=0}^Ne^{ik\phi}|D_k\rangle$，$P_{\rm sym}^{\perp}$ 投影到非对称补空间。Fourier 正交性给 $\int M=I$ 和 $\int\cos(j\phi)M(d\phi)=H_{N,j}$。以下有限副本界及李评分推论在此证明，不从该文的渐近数值结果借界。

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

### 未知混合半径上的一致有限读数

<a id="mirror-arc-qomega-route-mixed-radius-effect"></a>

**半径固定地远离零，却不知道它是多少，还能读取高阶相位吗？** `ARGUED / MODEL` 可以一致近似。给定已知有理下界 $0<r_*<1$、整数 $j\ge1$ 和有理 $0<\epsilon_j<1$，下述有限效应只接收同一条目、共同参考下的条件张量副本

$$
\rho(r,\phi)^{\otimes N_j},\qquad
\rho(r,\phi)=\frac{I+r\cos\phi\,X+r\sin\phi\,Y}{2},\qquad r_*\le r\le1.
$$

它不读取条目、真实半径、相位或生产者的选择记录，不获授未知相位门或额外带相位辅助态。每次均返回并保留一个符号，其精确均值为 $h_j(r)\cos(j\phi)$，其中 $1-\epsilon_j\le h_j(r)\le1$。评分不除以未知的 $h_j(r)$；有限误差保留为偏差。已知实数正下界的副本接口可先提供一个不大于它的认证有理正下界。

**为何不能要求半径无关的精确非零可见度？** 有限仪器的事件拉回为 $0\le E\le I$，符号拉回为收缩 $B=2E-I$；至多 $N$ 份的分支可补齐未使用副本。对二进串 $a,b$，直接乘矩阵得

$$
\langle a|\rho(r,\phi)^{\otimes N}|b\rangle
=2^{-N}r^{d(a,b)}e^{i(|a|-|b|)\phi},\qquad
c_k(r)=r^{|k|}P_k(r^2).
$$

这里 $d(a,b)$ 为汉明距离，$c_k$ 是均值的第 $k$ 个 Fourier 系数，$|k|\le N$，且 $\deg P_k\le\lfloor(N-|k|)/2\rfloor$；理由是 $d(a,b)\ge||a|-|b||$ 且差为偶数。若均值在半径的非退化区间上对所有相位均与半径无关，每个 $c_k$ 都在区间上为常数，多项式恒等性使它处处为常数；$k\ne0$ 时在 $r=0$ 的值为零。因此这样的均值只能是相位常数，精确的 $v\cos(j\phi)$ 必有 $v=0$。若对区间中每个半径都要求在全部实际零点相位成立，前面的实际支撑延拓仍适用；每个相位只配一个未知半径的曲线不在此结论内。

单个已知 $r>0$ 时，原来的 $A_j$ 均值为 $2^{1-j}r^j\cos(j\phi)$，所以非零精确可见度仍可用。$N<j$ 没有非零精确第 $j$ 模；$0\le r<1$ 时输入满秩，概率一迫使 $E=I$，不能在另一相位给概率零，故有限全可见度不可能。纯态的 $j\ge2$ 障碍及 $j=1$ 例外已在上节证明。$N=0$ 只能给常数；包含零半径或半径可趋零时，连续性使一致逼近 $\cos(j\phi)$ 的误差不能小于一，公平符号达到一。$j=0$ 为常数，$v=0$ 无需副本，负可见度可反号；单点承诺 $r_*=1$ 回到纯态接口。

**有限设置如何只留下所需谐波？** 置

$$
k_j=\left\lceil\frac{4j^2}{r_*^2\epsilon_j}\right\rceil,
\quad N_j=2k_j,\quad
Q_j=\min\{2^q:2^q>N_j+j\},\quad \alpha_\ell=2\pi\ell/Q_j.
$$

均匀抽 $0\le\ell<Q_j$。前 $k_j$ 份测 $X_\alpha=\cos\alpha X+\sin\alpha Y$，后 $k_j$ 份测 $Y_\alpha=-\sin\alpha X+\cos\alpha Y$。两组正号计数为 $a,b$ 时，定义

$$
\begin{aligned}
W_{ab}&=(2a-k_j+i(2b-k_j))/k_j,\\
u(w)&=w/|w|\ (w\ne0),\qquad u(0)=1,\\
b_{\ell ab}&=\operatorname{Re}[e^{ij\alpha_\ell}u(W_{ab})^j],\qquad
q_{\ell ab}=(1+b_{\ell ab})/2.
\end{aligned}
$$

按已知概率 $q_{\ell ab}$ 返回正号。零估计也保留，用 $(1+\cos(j\alpha_\ell))/2$，不凭它推断真实相位。令 $\Pi_{\alpha,a,b}$ 为对应计数的局部张量本征投影之和；对固定 $\alpha$ 它们正交且和为 $I$。因 $|b_{\ell ab}|\le1$，

$$
E_+=Q_j^{-1}\sum_{\ell,a,b}q_{\ell ab}\Pi_{\alpha_\ell,a,b},
\qquad E_-=I-E_+,\qquad B_j^{\rm mix}=2E_+-I
$$

是合法固定二值效应和自伴收缩；其正平方根也给出保留全部运行的有限仪器。

在未旋转坐标中令 $F(r,\psi)=\mathbb E_{r,\psi}u(W)^j$。计数概率是参数 $(1+r\cos\psi)/2$、$(1+r\sin\psi)/2$ 的两个二项概率之积，故 $F=\sum_{d=-N_j}^{N_j}c_d(r)e^{id\psi}$。反射 $\psi\mapsto-\psi$ 将 $b$ 换成 $k_j-b$，使 $W,u(W)^j$ 共轭，零处的实约定也如此。因此 $F(r,-\psi)=\overline{F(r,\psi)}$，逐系数比较给 $c_d(r)$ 为实数。有限旋转平均为

$$
\frac1{Q_j}\sum_{\ell=0}^{Q_j-1}e^{ij\alpha_\ell}F(r,\phi-\alpha_\ell)
=c_j(r)e^{ij\phi}=:h_j(r)e^{ij\phi}.
$$

几何和只保留 $Q_j\mid(j-d)$ 的项；因 $|j-d|\le N_j+j<Q_j$，恰剩 $d=j$。取实部即得精确的单谐波均值。$h_j(r)=r^jP(r^2)$ 是实多项式，$h_j(0)=0$；没有从非线性角度估计的“无偏性”作推断。

**一致误差界。** 对 $v=e^{i\psi}$，条件乘积律给

$$
\mathbb EW=rv,\qquad \mathbb E|W-rv|^2=(2-r^2)/k_j.
$$

三角不等式及反三角不等式给 $|u(w)-v|\le2|w-rv|/r$；$w=0$ 时右边为二，仍成立。两个单位数的幂差至多为其差的 $j$ 倍，故

$$
0\le1-\operatorname{Re}[\overline v^ju(w)^j]
=\tfrac12|u(w)^j-v^j|^2
\le\frac{2j^2|w-rv|^2}{r^2}.
$$

先求期望，再对 $\psi=\phi-\alpha_\ell$ 平均，左侧恰为 $1-h_j(r)$。于是

$$
0\le1-h_j(r)\le\frac{2j^2(2-r^2)}{k_jr^2}
\le\frac{4j^2}{k_jr_*^2}\le\epsilon_j.
$$

相位上的最大误差恰为 $1-h_j(r)$，在 $j\phi\in\pi\mathbb Z$ 达到。$r<1$ 时 $h_j(r)<1$；纯态 $j\ge2$ 亦严格小于一，由全可见度障碍得出。零误差不由将 $\epsilon_j=0$ 代入得到。这里的有限 Fourier 平均证明的是乘积输入均值，不宣称任意输入上的连续协变仪器；框架归属仍为上节所引的协变相位估计，未知半径的一致常数由本段自行证明。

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

## 固定正半径的制备、评分与完整费用

<a id="mirror-arc-qomega-route-fixed-radius-score"></a>

**有限混合输出怎样接到同一个李系数？** 取已证明的混合效应和[分离模长、辐角的生产者](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate)。后者对全部原条目统一给 $r_o>r_*$、$d_{\rm ang}(\phi_o,\theta_o)<\delta_\phi$，共同网格为 $M_\phi$，选择环数 $m(o)<B_\phi$，每份调用数 $P(o)=m(o)M_\phi<Q_\phi$。副本在隐藏旋子之前到达，给定同一 $o,j$ 的理想联合输入为 $\rho(r_o,\phi_o)^{\otimes N_j}$。这不要求半径趋一。以下取 $t\ge2$，活动集非空，简记 $g=g_t$；$a_j,S_n,L_n,c$ 均沿用上文。

这里所需的数学条目读取可由[实际零点秩区间](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks)提供：选 $m$ 使 $2^{-m}\leq\delta_\phi/128$，取[紧凑带符号区间](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records)中点，即满足所引生产者的充分高度误差。有限转数与选择运算沿用生产者原证明；实际真值记录、校准、参考、条件乘积／联合输入证书及其费用仍由实际实现提供。

也可保留任何已知标称表 $0<v_j\le1$：在混合读数后以概率 $v_j$ 保留符号，其余返回公平符号，再用原来的 $T_v,w_j,X_v$。理想有限符号均值为 $v_j f_j(o)$，其中 $f_j(o)=h_j(r_o)\cos(j\phi_o)$，故

$$
|f_j(o)-C_j(o)|\le\min(2,\epsilon_j+j\delta_\phi).
$$

相位项由沿最短提升弧积分余弦导数得到，跨切口亦有效。一个符号只选一次切向供全部 $t$ 份探针共享；同批继续共享一枚独立均匀八卦旋子，两路先验各半。保留原探测器、标签与公平核平局，探测器不接收 $O,J$、副本、符号、计数、选择记录或真实路线。猜测后才与保留的路线真值比较得 $U$，并用保留的 $J$ 评分。全部带符号解析条目与每个重数仍按完整 $p_o$ 抽样，批内不重抽标记，没有失败筛除或重加权。

**实际联合误差与实际均值。** 对送入读数的实际联合态，要求

$$
D(\widehat\rho_{o,j},\rho(r_o,\phi_o)^{\otimes N_j})\le\Gamma_j(o).
$$

令 $s_j(o)$ 为实际衰减后符号均值，$q_j(o)=\Pr(U=1\mid o,j)$；以 $\nu_j$ 界定 $s_j-v_j\operatorname{Tr}(B_j^{\rm mix}\widehat\rho_{o,j})$，以 $\xi_j$ 界定 $q_j-(1/2+gs_j)$ 的绝对值。收缩的迹对偶性给混合效应误差至多 $2\Gamma_j$。定义 $y_j=(q_j-1/2)/(gv_j)$，则评分线性性及 $T_vw_jv_j=|a_j|$ 给精确的实际等式与偏差界

$$
\begin{aligned}
\mu_o:=\mathbb E[X_v\mid o]
&=\frac g{2A}\left(a_0+\sum_{j\in I_n}a_jy_j(o)\right),\quad \mu=\mathbb EX_v,\\
\left|\mu/g-\lambda_n\right|&\le\mathfrak b,\\
\mathfrak b&=\frac1{2A}\sum_{j\in I_n}|a_j|\mathbb E_p\left[
\epsilon_j+j\delta_\phi+2\Gamma_j+\frac{\nu_j}{v_j}+\frac{\xi_j}{gv_j}\right].
\end{aligned}
$$

无残余误差、共同 $\epsilon$ 时为 $(S_n\epsilon+L_n\delta_\phi)/(2A)$。这里补偿的是已知标称 $v_j$，从未除以未知实际半径或 $h_j(r_o)$。取 $v_j=1$ 就保留原 $H_{\rm fin}$ 抽签与半径 $S_n/(4A)$；取 $v_j=1/2$ 则为 $T_v=2S_n$，不表示有限混合输出有精确半可见度。

令 $R_v=T_v/(4A)$。逐次 $X_v\in\{c-R_v,c+R_v\}$ 且 $(X_v-c)^2=R_v^2$，因此

$$
\begin{aligned}
\operatorname{Var}(X_v\mid o)&=R_v^2-(\mu_o-c)^2,\\
\mathbb EX_v^2&=R_v^2+2c\mu-c^2,\qquad
\operatorname{Var}X_v=R_v^2-(\mu-c)^2\le R_v^2.
\end{aligned}
$$

必须用有偏的实际均值；方差上界取等恰在对应均值等于 $c$。原生通道理想时，$1/2+gs_j\in(0,1)$，所以两个收益端点都有正概率，端点数值本身可为负。额外原生误差下矩恒等式仍成立；若逐设置有 $\xi_j<1/2-g$，两个端点仍有正概率，否则可缺一个。

对任意有限原条目集 $F$，令 $m_F=\sum_Fp_o$。精确地，

$$
\mathbb E[X_v\mathbf1_{O\in F}]
=\frac g{2A}\left(a_0m_F+\sum_{j\in I_n}a_j\sum_{o\in F}p_oy_j(o)\right).
$$

常数项保留 $a_0m_F$。由 $|X_v|\le B_v:=c+R_v$，遗漏绝对一阶矩、二阶矩分别至多 $B_v(1-m_F)$、$B_v^2(1-m_F)$；有限 Fejér 恒等式还给 $0\le d_n/p_o\le(a_0+S_n)/(2A)$，所以遗漏李和至多 $(a_0+S_n)(1-m_F)/(2A)$。归一化使任意有限穷尽的 $m_F\to1$，证明完整原律公式，不必操作性截尾。随后在固定评分表下让谐波、相位及加权残余误差趋零，得到 $\mu\to g\lambda_n$；逐条目趋零也由 $|y_j|\le1/(2gv_j)$ 的支配收敛保证。矩恒等式给二阶矩收敛，并由两个中心均值都在 $[-R_v,R_v]$ 得

$$
|\operatorname{Var}X_v-\operatorname{Var}X_{v,\mathrm{ideal}}|
\le2R_v|\mu-g\lambda_n|.
$$

**为什么混合边缘证书不够？** 真正乘积的逐因子相减仍给 $\Gamma_j\le\min(1,\sum_{\ell=1}^{N_j}d_\ell)$，因为其余密度因子的迹范数为一；这里目标因子可以混合。反之，对 $0<r<1,N\ge2$，联合态

$$
\Sigma=\frac{1+r}{2}\tau_\phi^{\otimes N}
+\frac{1-r}{2}\tau_{\phi+\pi}^{\otimes N}
$$

的每份边缘恰为 $\rho(r,\phi)$，两点 $X_\phi\otimes X_\phi$ 均值却为一，乘积目标为 $r^2$，故联合距离至少为 $(1-r^2)/2$。对奇数 $j$，本混合效应在 $\Sigma$ 上的均值为 $rh_j(1)\cos(j\phi)$，在 $\phi=0$ 与目标一相差至少 $1-r$。纯目标投影的并集界不能认证混合乘积。共同经典校准变量的每个条件分支若满足半径、相位及联合误差条件，可先逐分支证明再平均；复用量子记忆须给真正联合证书。

生产者的[信道误差与联合参考返回证明](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary)适用于全部 $N_j$ 次制备及旁观系统。特别地，每份有

$$
d_\ell\le d_{0,\ell}+P(o)(e_{\rm flag}+\nu_{\rm gate}+2d_P)+d_{f,\ell}.
$$

各量依次为初态迹距离、旗标替换半 diamond 误差、受控门算子误差、投影算子误差和末端对齐迹距离。$W_P-W_{\widetilde P}=(P-\widetilde P)\otimes(I-X)$ 范数至多 $2d_P$；展开两个酉共轭之差，连同任意旁观系统，半 diamond 距离至多为酉算子距离，逐步收缩与三角不等式遂给此式。量子参考复用时应在全批次及所有记忆上逐步使用联合返回合同并累加误差，不能只归还参考边缘。实际输出偏离赤道亦由联合距离涵盖。

**有限 RMS 保证。** 取 $v_j=1$、$R=S_n/(4A)$。另行供应 $K\ge1$ 批同分布且相互独立的完整实验，每批重新按原完整律抽 $O$，并供应独立系统和随机性，则

$$
\widehat\lambda=(gK)^{-1}\sum_{k=1}^KX_k,\qquad
\mathbb E(\widehat\lambda-\lambda_n)^2
\le\mathfrak b^2+\frac{R^2}{g^2K}.
$$

若 $\beta>\mathfrak b$，取 $K\ge\max(1,\lceil R^2/[g^2(\beta^2-\mathfrak b^2)]\rceil)$ 足够。批内乘积律不推出批间独立性，增加 $K$ 也不消去偏差。具体地，选正有理 $\epsilon,\delta_\phi$ 分别在 $\min(1/2,A\beta/(2S_n))$、$\min(1/2,A\beta/(2L_n))$ 的一半至本身之间；则理想实施的偏差至多 $\beta/2$。令 $\zeta=\min(1,A\beta/(8S_n))$，若统一有 $\Gamma_j,\nu_j,\xi_j/g\le\zeta$，额外偏差至多 $\beta/4$。取

$$
K\ge\max\left(1,\left\lceil\frac{S_n^2}{4A^2g^2\beta^2}\right\rceil\right)
$$

即使含这些残余误差，均方误差也至多 $13\beta^2/16<\beta^2$。此处 $\xi_j\le g<1/2-g$，故两个端点仍有正概率。设 $N_{\max}=\max_jN_j$，一个充分乘积实施预算是 $d_{0,\ell}+d_{f,\ell}\le\zeta/(2N_{\max})$、$e_{\rm flag}+\nu_{\rm gate}+2d_P\le\zeta/(2N_{\max}Q_\phi)$；上式给 $d_\ell\le\zeta/N_{\max}$，再给所需联合界。取得这些实际证书仍须计费。

[条件历史的完整论证](appendix-g-conditional-li-history.md#conditional-li-iid)保留此 iid 公式的原强度，并说明自适应漂移为何需要交叉项。

**逐项计资源，而不把每份调用数当作全批费用。** 令 $\overline N=\sum_jw_jN_j$。每个选中批次恰耗 $N_J$ 份混合副本与 $N_J$ 次局部测量；每份的理想生产调用数为 $P(O)=m(O)M_\phi$，故精确生产调用总数为 $N_JP(O)$。由于 $J,O$ 独立，其期望为 $\overline N M_\phi\mathbb E_pm(O)\le\overline NQ_\phi$。$K$ 批的最坏上界为

$$
\begin{aligned}
N_{\rm copies},N_{\rm local}&\le K N_{\max},\\
N_{\rm calls},N_{\rm clean}&\le K N_{\max}Q_\phi,\\
N_{\rm native}&=Kt.
\end{aligned}
$$

期望调用数为 $K\overline N M_\phi\mathbb E_pm(O)$。固定 $n,r_*$ 时，仅生产部分仍含 $O(\epsilon^{-1}\delta_\phi^{-2})$ 的每批充分预算；完整账保留 $N_J,K$。固定 $b,A,t,r_*$ 的上述 RMS 选择使所有逻辑数目对 $n,1/\beta$ 为多项式，常数另含 $r_*^{-2}$ 与 $(1-r_*)^{-1}$；不比较它与近纯路线的总费用。

这里依次计相位副本、局部测量、受控调用、清洁旗标输入和原生探针。由定义 $N_j\le8j^2/(r_*^2\epsilon_j)+2$，且最小二次幂满足 $Q_j\le2(N_j+j)$。

读数另用 $\log_2Q_J$ 枚公平设置位、两个各 $\lceil\log_2(k_J+1)\rceil$ 位的计数器和一枚输出硬币。静态读数表共至多 $\sum_j Q_j(k_j+1)^2$ 个已知概率、$2\sum_jQ_j$ 个轴设置，生产采样表为共同的 $M_\phi$ 项。每个概率可由单位根、整数、平方根和整数幂有限表示，但校准代数概率的位复杂度未给。若将概率舍入到最近的分母 $2^D$ 的二进有理数，则用 $D$ 枚公平位可执行硬币，符号均值误差至多 $2^{-D}$，计入 $\nu_j$；舍入后不再宣称精确单 Fourier 模。额外标称衰减还需其保留硬币及失败时的公平符号；$v_j=1$ 无此项。原旋子、等先验路线分别用三枚、一枚公平位，核平局仍需公平猜测；$O$ 抽样器与可能非二进有理的 $J$ 抽签保留已声明费用。

完整 $K$ 批还用 $\sum_{k=1}^K\log_2Q_{J_k}$ 枚设置位、$K$ 枚输出硬币（舍入实现用 $KD$ 枚公平位）、$4K$ 枚旋子与路线选择位及至多 $K$ 次公平核猜测；每批重置两个计数器并作 $N_{J_k}$ 次计数更新，抽取一次 $O,J$。两计数器可在各批间复用；可选衰减的硬币按实际每批另计。

每份生产初始化一枚信号、一枚探针，使用 $P$ 个清洁旗标输入。$P>0$ 时重用一个旗标需首次准备和 $P-1$ 次无条件替换，清洁归还再加一次；$P=0$ 无旗标。逐份生成、测量并迹掉旧旗标时至多需三枚生产比特，连同原生探针可用至多 $t+3$ 枚数据比特；另计参考、读出装置和经典工作空间。先存齐全部输出则需 $N_J$ 个输出位及生产工作空间；保留全部扩张可占 $N_J(P+2)$ 枚比特，另计原生探针。两种实现的环境返回条件不同，不要求废弃且不再使用的浴恢复。

流式实施的经典工作空间还包括设置索引 $\lceil\log_2Q_J\rceil$ 位、两个上述计数器、谐波标签 $\lceil\log_2|I_n|\rceil$ 位、路线/旋子/符号/猜测记录，以及生产循环的 $\lceil\log_2B_\phi\rceil$ 与 $\lceil\log_2M_\phi\rceil$ 位计数器。Pell 整数为 $O(\log(1/\delta_\phi))$ 位；原条目及其有理精度证书的长度没有一致上界。平均评分可累计两种端点的出现数，只需另加 $O(\log(K+1))$ 位计数器及已知实系数的表示或精度证书。静态表与这些工作寄存器分别计存储。

上述“无一致上界”与有限期望不同：在固定精度下，[符号—秩及有理区间编码](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records)有有限期望长度，且每次生成终止。该界不涵盖另行打印的完整解析证书、搜索工作空间或任意策略的保留记录。

在明定串行时钟上，把每次实际受控调用与每次清洁输入分别按 $\tau_U,\tau_E$ 计，则运行项为 $\sum_{k,\ell}P(O_k)(\tau_U+\tau_E)$，另加各信号/探针初始化、末端对齐、局部读数、计数、硬币、原生制备/探测与事后评分。一次性表生成和校准只在实际建立时计；$C_{\rm occ},C_{\rm select},C_{\rm sample},C_{\rm cal},C_{\rm reference}$ 按实际取得或维持证书的次数另计，只有证实可复用才跨副本或批次共付一次。$\tau_U$ 已计完整受控操作；若改用固定耦合加两次信号转动分解，应替换该项而非重复相加。若另行执行原生骨架，每份另加 $3m$ 个地址，或在原始弧速率 $w$ 下计 $2\pi m/w$，不同时收取这两个替代时钟，也不用正对数时钟替负重叠弧计时。证书、参考、校准和无界高度记录取得的费用未被逻辑调用界定价，故以上不构成物理运行时间或加速结论。

这些五类实际费用的总期望须满足[原律和实际历史上的积分合同](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral)，不能由逻辑调用数或 $H(p)+7$ 的公平位界推出。[按高度顺序反演](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-linear-cost)的期望比较数无穷；这是该算法的成本，不是所有精确抽样器的下界。解析认证／提供者增长和各实际装置费用的可积性仍须另证。

**与近纯路线及边界的关系。** 原集体效应表已经允许近纯有限生产：赤道坐标误差 $E$ 给单份纯目标距离 $E/2$，真正乘积给 $\Gamma_j\le N_jE/2$，原表遂给归一化偏差至多 $E\sum_j|a_j|N_j/(2Av_j)$。其局部奇偶路线还有上文更细的坐标消衰减界。因此固定半径路线的价值是一致覆盖 $[r_*,1]$，不假定旧路线缺失或费用更差。$n=1,b=1/2$ 用常数 $g/(2A)$，无需抽签、生产或方差；$n=1,b\ne1/2$ 只用一阶，$b=1/2,n\ge2$ 仍略去真正为零的顶阶。$t=1$ 用零评分而不除以 $g_1$；理想条件均值为零不强迫每次收益或有偏均值为零。固定正半径、正误差、完整联合输入与上述实际记录是有限保证的条件。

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

**有限随机位与记录证书各付什么费用？** $T_j$ 有整数系数，所以 $q_{j,k}$ 的分母整除 $2^{Dj+1}$。令 $m$ 为前述最高活动阶，$R_D=mD+1$。标称硬币可由 $R_D$ 枚独立公平位生成均匀整数 $V\in\{0,\ldots,2^{R_D}-1\}$，当且仅当 $V<2^{R_D}q_{j,k}$ 时取正号，所有运行均计入。至多 $|I_n|K_D$ 个整数阈值，每个用 $R_D+1$ 位存储即可；这不包括既有参数、网格规则和原生装置。实际随机数或执行误差应进入 $\kappa_j$，不由名义有理数自动保证。每批增加一枚表硬币，使用 $t$ 份原生探针，不使用相位副本。原八卦旋子和等先验路线可分别用三枚、一枚公平位选择，核上仍公平猜测。原 $O$ 的数学精确抽样由[带名宽度上的构造](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-sampler)提供；其实际公平位与条件新鲜性、以及另行供应的精确 $J$ 抽签仍按既有 `MODEL` 合同；任意实数 $b$ 可使抽签权重非二进有理，以上不是整个装置的有限最坏随机位或运行时间界。

网格分界是有理数。对 $-1\le r<1$，有限比较可写成

$$
x_o\le r\quad\Longleftrightarrow\quad
\gamma_o^2\le\frac{1+r}{4(1-r)}.
$$

精确标签本身不执行这些比较；制备侧须提供含平局处理的比较证书，或上述 $\chi$ 精度估计。若提供的是非负高度近似，误差至多 $\zeta$，则 $x(r)=(r^2-1/4)/(r^2+1/4)$ 在 $r\ge0$ 的导数为 $r/(r^2+1/4)^2$，其最大值在 $r=1/(2\sqrt3)$ 处为 $3\sqrt3/2$。由此可取证书 $\chi=(3\sqrt3/2)\zeta$；若要求预定精度 $\chi$，充分条件是 $\zeta\le2\chi/(3\sqrt3)$。选择网格项的地址需 $\lceil\log_2K_D\rceil$ 位；取得记录、比较和校准证书的实际费用仍须由生产者给出。

可选用上述精度估计分支：[全终止秩区间](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks)在每个无界秩上都能给所需 $\zeta>0$ 的数学高度近似，取非负有理代理即可按此导数界取得 $\chi$ 证书。它不判定真实高度恰落在网格分界的等号；本分支只对有理估计舍入并保留其误差。实际记录获取、选择执行和校准仍各计成本。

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

固定 $30^3$ 环的原始端点为 $1$，完整水平终端却为 $h_m=e^{-imJi}$，$J=2\pi/\sqrt3$。给定这个完整载体和共同参考，固定地址 $1\to30$ 转换为 $\tau_{2mJ}$；正整数选择使角误差小于 $\varepsilon/2$，环数小于 $672/\varepsilon$。单个霍普夫射线不能执行此转换。路径、Pell 选择、有限高度读取、漂移及原律合成的[完整证明](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-fixed-loop-compiler)保留这一独立路线及其费用。

## 同一固定环上的全分支受控投影制备

<a id="mirror-arc-qomega-route-controlled-projector-copy"></a>

另一种明定联合操作在同一路径上用每环 $M$ 个投影和 $m$ 环，输出赤道混合探针，精确坐标为

$$
z_{m,M}=(\cos(2\pi/M)+i\sin(2\pi/M)/\sqrt3)^{mM}.
$$

它读出权重一的 $mJ$，没有完整载体路线的相位加倍。所有旗标分支均保留。[完整信道、有限坐标误差与原有近纯合成](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-controlled-projector-copy)及[分离模长与辐角的固定下界证书](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate)给出同一生产者的两种有效精度预算；后者接入本页的混合读数。

## 联合操作与重置的来源边界

<a id="mirror-arc-qomega-route-coherent-source-boundary"></a>

生产者需要相位固定的联合受控作用，或保留秩三补空间相干性的联合二结果 READ。普通 READ、经典 WRITE 和六位原生地址尚未指定该联合扩张。局部替换重置已对任意旁观系统精确解耦；复用量子参考还须有联合返回证书。[完整来源论证](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary)给出可达输入上的相位歧义、混合边缘反例与参考返回合同。上述有限构造的物理来源和实际时钟仍由这些具体合同决定。

## 原 Li 律下的精确谐波采样成本

<a id="mirror-arc-qomega-route-li-copy-allocation"></a>

`MODEL / ARGUED` 在原完整出现项实验中保持 $O,J$，由精确停止谐波游走提供所选纯相位输出。[逐相位停止成本下界](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics) 证明该输出在每个实际相位上的最优平均副本成本为 $j^2$。对于现有的单选谐波估计器，在 $I_n=\{j:a_j\ne0,\ j\ge1\}$ 上取任意正的独立权重 $w_j$，并置 $g=g_t>0$。得到所选相位态后，测量 $X$ 以提供原本地制备中的共享切向符号。相同探测器及猜测后路线记录给出 $\mathbb E[U\mid o,j]=1/2+g C_j(o)$。

记 $c_0=a_0/(2A)$、$K=1/(16A^2g^2)$，采用归一化得分
$$
Y_w=c_0+\frac{a_J(U-1/2)}{2Agw_J},\qquad
H(w)=\sum_{j\in I_n}\frac{a_j^2}{w_j},\qquad C(w)=\sum_{j\in I_n}w_j j^2.
$$
Fejér 恒等式给出 $\mathbb E[Y_w\mid o]=d_n(o)/p_o$ 及 $\mathbb E Y_w=\lambda_n$。由于每次运行都有 $(U-1/2)^2=1/4$，故 $\mathbb E[(Y_w-c_0)^2]=K H(w)$ 且 $\operatorname{Var}(Y_w)=K H(w)-(\lambda_n-c_0)^2$。固定 $n,w$ 时得分有界，所有矩均取自原完整带符号律。所需输入相位副本的期望数为 $C(w)$。

置 $L=\sum_j j|a_j|$ 及 $R=\sum_j|a_j|/j$。成本与中心二阶矩乘积的精确最优界及其等号分配为
$$
C(w)\mathbb E[(Y_w-c_0)^2]\ge K L^2,\qquad
w_j^*=\frac{|a_j|}{jR},\qquad C(w^*)=L/R,\qquad H(w^*)=LR.
$$
对 $j\sqrt{w_j}$ 与 $|a_j|/\sqrt{w_j}$ 运用 Cauchy–Schwarz 证明该界，且恰在所列归一化权重取等号。权重只依赖已有系数，无需未知的 Li 值。置 $\delta=b^2-1/4$，直接求和得 $L=n(n^2-1)/3+2n|\delta|$ 及 $R=2(n\sum_{j=1}^{n-1}1/j-(n-1))+2|\delta|/n$。若同时声明每个本地探测的相对价格 $\kappa\ge0$，则在成本中用 $j^2+\kappa t$ 替换 $j^2$。精确最优分配与 $|a_j|/\sqrt{j^2+\kappa t}$ 成正比，中心乘积界为 $K(\sum_j|a_j|\sqrt{j^2+\kappa t})^2$。此式使用给定的单次探测价格。按平方根权重作成本分配是已有 Monte Carlo 方法。[Giles](https://doi.org/10.1287/opre.1070.0496) · [Rhee 和 Glynn](https://doi.org/10.1287/opre.2015.1404)

为比较实际方差，置 $q=(\lambda_n-c_0)^2/K=4g^2(2A\lambda_n-a_0)^2$，以及 $S=\sum_j|a_j|$。由归一化得分均值与 $g=g_t<1/2$ 知 $0\le q\le4g^2S^2<S^2$。令 $Z(r)=\sum_j|a_j|/\sqrt{j^2+r}$。存在唯一 $r\ge0$ 满足 $q=rZ(r)^2$，因为 $rZ(r)^2$ 从零严格增至 $S^2$。在此抽签类中，方差成本的精确最优值为
$$
w_j(r)=\frac{|a_j|}{Z(r)\sqrt{j^2+r}},\qquad
\min_w C(w)\operatorname{Var}(Y_w)=K\left(\sum_j\frac{|a_j|j^2}{\sqrt{j^2+r}}\right)^2 .
$$
事实上，在遗漏活动系数的单纯形边界上 $C(H-q)$ 发散。其内部驻点方程为 $j^2(H-q)-Ca_j^2/w_j^2+\eta=0$。乘以 $w_j$ 并求和得 $\eta=Cq$，继而得到 $w_j(r)$，其中 $r=Cq/(H-q)$。代入即得 $q=rZ^2$ 与所列最优值。$r$ 的唯一性证明全局最优，单活动指标情形直接成立。此基准通过 $q$ 使用了未知 Li 均值。该最优值是 [Rhee 和 Glynn](https://doi.org/10.1287/opre.2015.1404) 定理 4 的有限支撑实例。

固定 $b,A$ 及 $t\ge2$ 时，将零点和在高度 $n$ 处分割，使用 $d_n\le\min(2,n^2/[2(\gamma^2+1/4)])$ 与 Riemann–von Mangoldt 计数，得到初等界 $\lambda_n=O(n\log(2+n))$。故 $q=O(n^2\log^2 n)$，而 $C(w)\le n^2$。一致地有 $C(w)\operatorname{Var}(Y_w)\ge K L^2-Kn^2q$，同时 $w^*$ 给出至多 $K L^2$。因此无需未知答案的分配在此限定类中达到精确主阶方差与副本乘积，
$$
\inf_w C(w)\operatorname{Var}(Y_w)\sim\frac{n^6}{144 A^2g^2}.
$$
由 $S=n(n-1)+2|\delta|$、$\sum_jj^2|a_j|=n^2(n^2-1)/6+2n^2|\delta|$ 及 $q=O(n^2\log^2n)$，半径最优抽签 $w_j=|a_j|/S$ 给出乘积渐近 $n^6/(96A^2g^2)$。对固定 RMS 容差 $\beta>0$，安排 $\lceil KH(w^*)/\beta^2\rceil$ 个独立供给的完整批次，所得期望副本预算主阶为同一式除以 $\beta^2$。这里采用期望副本数及预定独立批次数。若 $I_n=\varnothing$，得分恒定且无相位成本。若 $g=0$，本地目标 $g\lambda_n$ 为零，无法用 $g$ 归一化。

### Cayley 相位与高度时钟

Cayley 输入为 $z_o=(\gamma_o+i/2)/(\gamma_o-i/2)$，在高正高度时有 $z_o\to1$。固定基底 Landau 极限与 Riemann–von Mangoldt 计数给出，对任意实数 $u\ne0$，
$$
\frac{1}{N_+(T)}\sum_{0<\gamma_o\le T}e^{iu\gamma_o}\longrightarrow0.
$$
因此单位相位 $e^{iu\gamma_o}$ 沿正高度没有极限。设一个有限副本精确成功 Kraus 振幅的两个输出坐标为 $P_0(z),P_1(z)$，产生纯高度时钟态须有 $P_1(z_o)=e^{iu\gamma_o}P_0(z_o)$。若 $P_0$ 恒为零，$P_1$ 也恒为零。否则 $P_1/P_0$ 为有理函数，在充分高的不同正相位处均有定义，且其模为一。它在 $z=1$ 的亚纯极限于是为有限单位复数，与 Landau 结论矛盾。每个精确成功振幅均为零。将每个有限停止次数的事件拉回至有限输入 CP 映射，同样适用，故由可数并得出在每个出现项上精确有限时钟制备的概率为零。

若另提供同一原出现项上相位为 $u\gamma_o$ 的独立纯态，则可直接进行谐波游走。其精确期望成本为 $j^2$，因为所有非零整数倍 $u$ 的 Landau 极限保证存在无穷多个不同的时钟相位。原探测器于是给出 $\mathbb E U=1/2+gF_b(ju)$，其中 $F_b(s)=\sum_o p_o e^{is\gamma_o}$ 由带符号配对而为实数。统计量 $(U-1/2)/g$ 的精确均值为 $F_b(ju)$，其平方恒为 $1/(4g^2)$。[已有显式公式恒等式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md) 给出 $F_b(ju)$ 作为 $u$ 的函数，在 $u=\log(m)/j$ 处的斜率跳跃为 $jA\Lambda(m)/\sqrt m$。额外相位态源与本地探测均为此实验的声明资源。

### 经典时钟位与完整原律成本

将固定基底 Landau 极限应用至 $u$ 的每个非零整数倍，由 Weyl 判据得 $e^{iu\gamma}$ 沿正出现项均匀分布。对 $0<v\le1$，令目标位概率为 $f_v(\gamma)=(1+v\cos(u\gamma))/2$。任何具有固定有限副本上限的全程保留仪器，在测试输入 $\theta=0$ 处的概率均连续。两个极限目标值 $(1-v)/2$ 及 $(1+v)/2$ 因而迫使一致概率误差至少为 $v/2$，由公平位达到。

现允许在每个实际出现项上几乎必然有限的停止次数 $T$，并要求一致概率误差 $\epsilon<v/2$。置 $r=v-2\epsilon$。在 $N$ 前停止且输出一或零的有限概率 $a_N(\theta),b_N(\theta)$ 是非负连续效应概率。它们在实际支撑上分别受最终输出概率限制。取两个相反的极限目标子序列，得 $a_N(0),b_N(0)\le(1-v)/2+\epsilon$，故 $s_N(0)=\Pr_0(T\le N)\le1-r$。对 $x_\gamma=\sin^2(\theta_\gamma/2)=1/(4\gamma^2+1)$，$N$ 份输入副本与零点处输入的迹距离为 $\sqrt{1-(1-x_\gamma)^N}\le\sqrt{Nx_\gamma}$。故 $\Pr_\gamma(T>N)\ge\max(0,r-\sqrt{Nx_\gamma})$。对递减尾部求和并与其积分比较，得
$$
\mathbb E_\gamma T\ \ge\ \frac{r^3}{3x_\gamma}=\frac{r^3}{3}(4\gamma^2+1).
$$
在原权重下，$p_o\mathbb E_o T$ 具有沿无穷高出现项趋于 $4Ar^3/3>0$ 的下界。完整原律期望副本成本为无穷。对 $v=1,\epsilon=0$，由正性，有限停止效应湮灭 $|+\rangle^{\otimes N}$ 并受其互补投影限制。这将尾界加强至 $(1-x_\gamma)^N$、均值界加强至 $1/x_\gamma$。

然而，对每个 $0<v<1$，经典位仍可在每个出现项上几乎必然有限停止而精确取得衰减概率 $f_v$。对每份供给副本测量 $X$ 给出参数为 $x_\gamma$ 的独立 Bernoulli 位。函数 $G(x)=(1+v\cos((u/2)\sqrt{(1-x)/x}))/2$ 在 $0<x<1$ 上连续且值介于 $(1-v)/2$ 与 $(1+v)/2$。选整数 $k$ 使 $2^{-k}\le(1-v)/2$，则 $\min(G(x),1-G(x))\ge\min(x,1-x)^k$。Keane–O'Brien Bernoulli 工厂判据给出此域上精确且几乎必然有限的经典工厂。取 $v=1-2\epsilon$ 亦可使全可见度时钟位获得任意正的一致概率误差 $\epsilon<1/2$。这些工厂均服从完整原律均值无穷的成本下界。[Nacu 和 Peres 中所述 Keane–O'Brien 判据](https://doi.org/10.1214/105051604000000549)
