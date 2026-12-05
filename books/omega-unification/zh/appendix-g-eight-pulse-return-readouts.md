# 八拍回路的素数相位与路径顺序

[共同八拍回路](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word)固定每个区块的输运。其[素数因子计算](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor)为下面的相干路径和与寄存器测量提供参照。

## 素数相位与回返记忆

<a id="mirror-arc-eight-pulse-coherent-landau-return"></a>

**所有路线具有相同钟长与输运时，路径和还能随观察而变吗？** `MODEL / ARGUED` 取[相同旋子 $H$ 的两个八段环](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word)。在每轮开始用平衡分束器制备两条路的等幅叠加，在 $B$ 路施加相位 $e^{i\theta}$，轮末用平衡合束器回收和端口。保留连续 $m$ 轮都从和端口出来的事件，各轮使用同一相位且没有额外的路线标记。归一的单轮成功振幅作用为 $H(1+e^{i\theta})/2$；多轮振幅是 $2^m$ 条路径的有限和，提取共同输运 $H^m$ 后，成功概率化为

$$
P_m(\theta)=\left|\frac{1+e^{i\theta}}2\right|^{2m}
=\cos^{2m}(\theta/2).
$$

若每轮另把路径写入互相正交且不读回的标记态，该轮不再有交叉项，连续成功概率为 $2^{-m}$。几何比较给出共同输运，以上两种概率各自还用到了具体的分束、相位与读出操作。

`MODEL / ARGUED` 令 $\theta=\gamma\log x$，在每轮使用同一个零点，$x>1$ 为固定有理数。记 $c_k=4^{-m}\binom{2m}{m-k}$。有限傅里叶展开给出 $P_m(\theta)=c_0+2\sum_{k=1}^m c_k\cos(k\theta)$，全部系数非负。由书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)及固定底数兰道公式，

$$
-\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}\bigl(P_m(\gamma\log x)-c_0\bigr)
=\frac1\pi\sum_{k=1}^m c_k\,\frac{\Lambda(x^k)}{x^{k/2}}.
$$

正零点按重数计，扩展的 $\Lambda$ 在正整数素数幂以外取零。固定正整数 $m$ 时，此极限对有理 $x>1$ 非负，并恰在 $x$ 本身为整数素数幂时为正。按零点个数归一的平均成功率则趋于 $c_0$，因为零点个数与高度之比趋于无穷。这个相干路径和是上述有限装置的预测。[Gonek，固定底数兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` 取 $m=8$、表中最初十万个正纵坐标，每行半径 $3\cdot10^{-9}$，用末行纵坐标作分母。$128$ 位区间算术给出上述带负号的去基线高度读数，底数 $2$ 时在 $(0.04781291,0.04781294)$，底数 $4$ 时在 $(0.02824815,0.02824819)$。底数 $3/2$ 的有限读数在 $(0.00001928,0.00001931)$，底数 $6$ 的在 $(-0.00003639,-0.00003635)$。后两者的极限均为零，有限高度可以给出不同符号。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[可执行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/coherent_return.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-spin-abscissa-smoothed-cutoff"></a>

**带符号的迹在实临界点消去极点之后，按素数乘积截断时会读到什么？** `MODEL / ARGUED` 沿用[八段环的素数寄存器与临界指数](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor)，记 $z=e^{i\alpha}$、$\operatorname{Re}z=137/150$。令 $p=2^{-\sigma},q=3^{-\sigma}$，故 $p+q=1$。在第 $m$ 轮有一个二项概率 $\binom mb p^{m-b}q^b\ge1/(m+1)$。又有无穷多个 $m$ 使 $|\cos(m\alpha)|\ge1/2$。对实点 $s=\sigma-\eta$、$\eta>0$，取上述模态对应的 $N=2^{m-b}3^b$，该项的绝对值至少为 $2^{\eta m}/[2(m+1)]$。素因子分解保证不同轮数得到不同的 $N$。因此左侧的通项甚至不能趋零，按 $N$ 排列的普通收敛与绝对收敛横坐标都仍为 $\sigma$。

在边界处将对数高度记为 $T>0$。独立地以概率 $p,q$ 取步长 $\log2,\log3$，和记为 $S_m$（$S_0=0$），$\tau(t)=\min\{m:S_m>t\}$。把临界权重乘在字上恰给这些路径的概率。于是按 $N\le e^t$ 截断的复迹和为 $\mathbb E[(1-z^{\tau(t)})/(1-z)]$，模至多 $2/|1-z|$。实部即为所求带符号迹。若在 $0\le t\le T$ 上均匀平均，等价于在乘积 $N$ 上使用权重 $(1-\log N/T)_+$。令 $\mu=p\log2+q\log3$，则平滑后的实数 $M(T)$ 满足

$$
\left|M(T)-\tfrac12\right|\le
\frac{2\mu/|1-z|+\log3}{T|1-z|}.
$$

为证此界，在每个 $[S_{m-1},S_m)$ 上，$z^{\tau(t)}=z^m$。先取全步至 $\tau(T)$；是否包含第 $m$ 步只由 $S_{m-1}\le T$ 决定，因此取期望后可把该步长度换成 $\mu$。剩下的几何和绝对值至多 $2/|1-z|$，最后越过 $T$ 的长度至多 $\log3$。再用 $\operatorname{Re}(1/(1-z))=1/2$ 即得。这个论证给出对实际乘积截断的均值界，适用于任意有限 $T$。

`CERT / NUM` 取 $e^T=2^{100}$，用整数检查 $2^a3^b\le2^{100}$，包含空字在内得到 $3237$ 个不同乘积。128 位区间算术逐项相加，裸截断的实部约为 $1.765488687$，三角权平滑后约为 $0.601766807$，上述有限误差界小于 $0.181857$。

<a id="mirror-arc-eight-pulse-landau-register-bank"></a>

**端点旋子相同的多轮拼接，能用几个黎曼零点符号读出正交次数？** `MODEL / ARGUED` 对[两个八段闭路的素数寄存器](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor)固定 $m=63$ 轮，设一次正交的 $A$ 环走了 $a$ 次，两次正交的 $B$ 环走了 $63-a$ 次。各路线都以旋子 $H^{63}$ 返回同一起点。附加寄存器为 $N_a=2^a3^{63-a}$，累计正交次数为 $126-a$。有 $64$ 个可能的计数标签。这里的标签描述整段历史的计数，同一标签下仍有 $\binom{63}{a}$ 种排列。假定端口能比较真实寄存器与已知参考寄存器 $N_r$ 的对数相位，只向接收者交付六个二值符号。

采用书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)。先从实际寄存器相位减去参考相位，再加上独立的 $\gamma\log5$，总相位为 $\gamma(\log N_a-\log N_r+\log5)$。令 $x_k=5(2/3)^k$，$k=a-r$，定义 $K_Y(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma\log x_k)$，正零点按重数计。共轭配对取实部，RH 给出实部为半的因子，固定底数兰道公式遂给出

$$
\lim_{Y\to\infty}K_Y(k)=\frac{\log5}{2\pi\sqrt5}\,\mathbf1_{\{k=0\}}.
$$

事实上 $k\ne0$ 时，$x_k$ 在素数 $2,3$ 处的赋值符号相反，故它及其倒数均不是整数。若 $x_k<1$，可用余弦的偶性在底数 $1/x_k>1$ 处应用公式。$k=0$ 时惟一共振底数为 $5$。[Gonek，固定底数兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

对位 $j=0,\ldots,5$，以 $s_j(r)=(-1)^{\lfloor r/2^j\rfloor}$ 给第 $r$ 个参考加权，读 $D_j(a)=\sum_{r=0}^{63}s_j(r)K_Y(a-r)$ 的符号。其极限为 $s_j(a)\log5/(2\pi\sqrt5)$，故六个符号恰给出 $a$ 的六位。任何保证区分这 $64$ 种计数且只交付二值读数的方案至少需六位。六位指交付的记录长度，运算还使用多个参考和零点。若只读共同边界旋子，则各排列及各计数仍共用一个值。

`CERT / NUM` 令 $Y$ 为奥德里兹科表中第十万个正纵坐标，各输入行用半径 $3\cdot10^{-9}$ 的区间，末行区间也用于分母。以 $128$ 位区间算术计算 $127$ 个差值 $k$ 的核，再合成 $64\times6$ 个报告。全部 $s_j(a)D_j(a)$ 均在 $(0.07125,0.15423)$ 内。因此每个合成报告的附加绝对误差小于 $0.07125$ 时，六个符号仍能无误读回表中这 $64$ 种计数。此数值使用指定零点表，端口的制备与噪声另由实验规定。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[可执行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/register_bank.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a>

**六个谱符号若只能用逐次二元点击来读，需要多少次制备？** `MODEL / ARGUED` 对[六十三轮的寄存器](#mirror-arc-eight-pulse-landau-register-bank)，记 $d=\log(2/3)$，$z_\gamma=e^{-i\gamma d}$。第 $j$ 位的全部参考相位可预先合成

$$
P_j(z)=\sum_{r=0}^{63}s_j(r)z^r=(1-z^{2^j})\prod_{\ell\ne j,\ 0\le\ell<6}(1+z^{2^\ell}).
$$

因子分解来自六位地址逐位求和。对同一计数 $a$ 的每次新制备，按 $|P_j(z_\gamma)|/S_j$ 的概率从给定表中抽一行，$S_j=\sum_\gamma|P_j(z_\gamma)|$，零权行跳过。假设理想的二元相位端口可给出 $X\in\{-1,1\}$，条件期望为 $-\cos(\gamma(\log5+ad)+\arg P_j(z_\gamma))$。未知的 $ad$ 由寄存器与 $N_0$ 的相对相位提供，抽样概率和参考角均可事前计算。于是 $\mathbb E X=Y D_j(a)/S_j$，可用样本和的符号读该位。

`CERT / NUM` 用同一份十万行零点表及各行 $3\cdot10^{-9}$ 的输入半径，以六因子的绝对正弦、余弦乘积计算 $|P_j|$。六个 $S_j/100000$ 都在 $(2.66,3.84)$ 内。对每个 $j$ 先取 $\mu_j$ 为 $64$ 种计数中 $s_j(a)YD_j(a)/S_j$ 的保守正下界。在每位的制备独立、路线计数固定且相位标定理想的条件下，使用 $n_j$ 次、将零和也计作失败，单个位的错误概率至多为 $\exp(-n_j\mu_j^2/2)$。按从低位到高位取 $n_j=31937,33096,29605,38940,42046,27270$，每项上界均小于 $1/600$；并集界给出六位同时读对的概率大于 $99\%$。合计 $202894$ 次是这个采样方案的充分制备数。参考相位计算、选频与同一路线的重复制备都是实现条件。

[可执行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/quadrature_samples.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-detuned-quadrature"></a>

**素数参考若偏离目标底数一个倒高度，六位信号会移到哪一个相位？** `MODEL / ARGUED` 在[六位闭路计数端口](#mirror-arc-eight-pulse-landau-register-bank)中取 $x_k=5(2/3)^k$。设同一高度 $Y$ 对所有参考的对数频率统一多出 $c/Y$，其中 $c$ 固定。用正零点构造复核

$$
J_{Y,c}(k)=-\frac1Y\sum_{0<\gamma\le Y}
 e^{i\gamma(\log x_k+c/Y)}.
$$

余弦通道是其实部。要取得虚部，还须以正纵坐标为准，保留带符号的正弦读数，例如把读头相位旋转四分之一圈。直接将正、负纵坐标的复振幅等权相加，会消去这个正弦通道。

记 $L=\log5/(2\pi\sqrt5)$。由[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)和固定底数的复数兰道公式，未失谐的负号累加量 $A_k(t)=-\sum_{0<\gamma\le t}e^{i\gamma\log x_k}$ 满足 $A_k(t)=L\mathbf1_{\{k=0\}}t+o(t)$。小于一的底数用倒数与复共轭处理。对 $\int_0^Y e^{ict/Y}\,dA_k(t)$ 分部求和并除以 $Y$，得到

$$
\lim_{Y\to\infty} J_{Y,c}(k)
=L\mathbf1_{\{k=0\}}\int_0^1e^{icu}\,du
=L\mathbf1_{\{k=0\}}\frac{e^{ic}-1}{ic},
$$

$c=0$ 时按连续性取值。于是 $c=\pi$ 时，实部主项消失，虚部仍有 $2L/\pi$。若 $c=2\pi$，两个通道的主项都消失。这里固定的是 $c$，仪器的对数偏移随所用零点高度改变。[Gonek，兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` 对表中前十万个正纵坐标取 $128$ 位区间算术，每行半径 $3\cdot10^{-9}$，用末行区间作 $Y$，在 $c=\pi$ 时重算 $127$ 个复核及其六位加权和。$384$ 个按应有位号定向的实部中有 $220$ 个为正、$164$ 个为负。改取虚部则 $384$ 个全部为正，并都落在 $(0.04509,0.11815)$ 中。因而在这一表高与标定下，四分之一圈相移足以恢复全部六位读数。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[可执行复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/detuned_quadrature.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-zero-memory-reset"></a>

**八段环结束后回到同一基点，观察者若重置参考相位，会在下一轮留下什么可测差别？** `MODEL / ARGUED` 在[双环相干和端口](#mirror-arc-eight-pulse-coherent-landau-return)中，令表中正零点按行等概率抽取，单轮成功概率为 $f_\gamma=(1+\cos(\gamma\log x))/2$。首轮取平稳的均匀分布。每次重置独立抛一次硬币，以概率 $q$ 留用上轮零点，以概率 $1-q$ 独立重抽（可偶然抽回同一行）。给定零点序列，各轮成功条件独立。对表取 $\mu=\mathbb E f$、$v=\operatorname{Var}f$，两轮均成功的概率为

$$
P_2=\mu^2+qv.
$$

当 $v>0$，理想总体概率给出 $q=(P_2-\mu^2)/v$。这里的 $q$ 是留用旧参考的硬币概率，区别于两个零点行号实际相同的概率。用独立的一组两轮校准试验估计 $P_2$，用已知表矩代入上式估计 $q$；固定该估计与表均值 $\mu$，在另外一组完整的三轮试验中，将观测的中心化乘积平均与所预测的三阶矩比较。给定同一试验三轮的二元结果 $X_1,X_2,X_3$，检验该重置模型还可读 $\mathbb E[(X_1-\mu)(X_2-\mu)(X_3-\mu)]=q^2\mathbb E[(f-\mu)^3]$。只要任一接缝独立重抽，中心化乘积便含一个独立的零均值端点；两次留用才贡献右侧。这需要在每一独立试验中取得三轮结果，包括前轮失败后仍能定义后轮结果的制备，例如在同一参考控制下分别制备三轮。

`CERT / NUM` 在前十万个正零点、每行半径 $3\cdot10^{-9}$ 的同一张表上，取 $x=2$ 得 $\mu\in(0.47079114,0.47079116)$、$v\in(0.11898375,0.11898377)$。八轮都留用同一行时，八轮全成功的概率 $\mathbb E f^8$ 在 $(0.16055877,0.16055879)$；每轮独立重抽时，$\mu^8$ 在 $(0.00241338,0.00241339)$。换成无固定素数幂兰道主项的 $x=3/2$，方差仍在 $(0.12499881,0.12499884)$。因此这个复用检验可以在缺少素数共振的对照上实施。两种重置方式在几何上都保留同一条闭路输运规律，改变的是各轮参考的相关性。

<a id="mirror-arc-eight-pulse-landau-common-phase"></a>

**两种正交路线的计数读数若共同转过一个未知角，还能区分互补计数吗？** `MODEL / ARGUED` 用[六个复相位读数](#mirror-arc-eight-pulse-landau-detuned-quadrature)，在准确调谐时令 $Z_{a,j}(Y)=\sum_{r=0}^{63}s_j(r)J_{Y,0}(a-r)$，$Z_a=(Z_{a,0},\ldots,Z_{a,5})\in\mathbb C^6$。前面的实余弦读数 $D_j(a)$ 等于 $Z_{a,j}$ 的实部。观察者可以同时取得两路正交分量，但仪器在所有通道上共享一个未知相位 $\phi$，故一个计数 $a$ 的预测集合是 $\{e^{i\phi}Z_a\}$。在准确谐振、零点高度趋于无穷时，第 $j$ 个分量趋于 $L s_j(a)$，其中 $L=\log5/(2\pi\sqrt5)>0$。由于 $s_j(63-a)=-s_j(a)$，计数 $a$ 与 $63-a$ 有同一组极限预测。其余计数仍能从各位的相对符号分开，一共留下 $32$ 个可区分类。

`CERT / NUM` 取前十万个正纵坐标，准确调谐，保留正高度的复数读数。在此表高，余项能区分全部 $64$ 个计数，即便整体相位未知。比较 $Z_a,Z_b$ 时，两个相位轨道间的最小均方根距离平方是

$$
d_{ab}^2=\frac{\|Z_a\|^2+\|Z_b\|^2-2|\langle Z_a,Z_b\rangle|}{6}.
$$

这是将两个向量的相对相位取到使交叉项最大所得。逐行取 $3\cdot10^{-9}$ 半径并以 $128$ 位区间算术检查所有 $2016$ 对。最接近的是 $a=9,b=54$，半间距落在 $(0.0090830,0.0090927)$；其余每对的半间距均大于 $0.0101986$。若加性报告噪声容许取任意复六元组，按最近轨道解码，在允许的闭均方根半径严格低于最小半间距时可保证辨路，等号处最近两预测的中点同时属于两个误差球。固定正容差无法靠这个余项一直维持，因为互补计数的轨道间距随高度趋于零。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-eight-pulse-phase-pilot"></a>

**当观察者既不知道总相位，也不知道一个高度单位内的失谐量，怎样保住全部六位？** `MODEL / ARGUED` 在[共同相位未知的计数读头](#mirror-arc-eight-pulse-landau-common-phase)外，加一个参考通道 $Z_{a,*}=\sum_{r=0}^{63}J_{Y,c}(a-r)$，所有权均为 $+1$。记六个复数据通道为 $Z_{a,j}(Y,c)=\sum_{r=0}^{63}s_j(r)J_{Y,c}(a-r)$。仪器观测到的七个复数都带有同一因子 $e^{i\phi}$。参考与六个数据通道读取同一寄存器、共用整体相位与对数失谐 $c/Y$，均保留正纵坐标的两个相位分量。第 $j$ 位从 $\operatorname{Re}(Z_{a,j}\overline{Z_{a,*}})$ 的符号读出，乘于所有通道的 $e^{i\phi}$ 严格消去。写 $h(c)=\int_0^1e^{icu}\,du$，每个固定位的定向相关量在固定 $c$ 时满足

$$
s_j(a)\operatorname{Re}(Z_{a,j}\overline{Z_{a,*}})\longrightarrow L^2|h(c)|^2,\qquad L=\frac{\log5}{2\pi\sqrt5}.
$$

对 $|c|\le\pi$，右端至少为 $4L^2/\pi^2$。即使一个相位分量的极限消失，同一参考的另一分量仍参与判定。

`CERT / NUM` 对前十万个正零点，在全部 $|c|\le\pi$ 与 $64\times6$ 种计数、位号上，定向相关量严格大于 $0.00137$，七个复通道的模均小于 $0.164$。为覆盖连续区间，可先把共同因子 $e^{ic/2}$ 提出，将 $\gamma/Y-1/2$ 分到 $1024$ 个等宽区间，以区间中心近似。每个通道的误差受最大时间偏移乘 $|c|\sum_\gamma |P(z_\gamma)|/Y$ 控制，其中 $P$ 是该通道的参考多项式。再将剩余的单位复指数展开至十六次，以 $(\pi/2)^{17}/17!$ 乘同一绝对权总和控制余项。在 $c/\pi$ 的 $128$ 个闭子区间上用区间算术求值，两个端点都计入。若读出的每个复数另有不超过 $0.0041$ 的欧氏误差，相关量的误差至多 $2(0.164)(0.0041)+0.0041^2<0.00137$，故六位符号均保持。这是指定零点表与共同相位模型下的充分界。[覆盖连续区间的复算程序](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7391483472)

<a id="mirror-arc-eight-pulse-landau-two-prime-inverse"></a>

**同一组素数和同一个线性反演，为什么只换一端的读数就能大幅改变误差？** `MODEL / ARGUED` 在[六十三环寄存器](#mirror-arc-eight-pulse-landau-register-bank)上，设每次制备以概率 $p_a$ 选择计数 $a=0,\ldots,63$。把单转弯字母已有的素数 $2$ 用作附加相位 $\gamma\log 2$。应用[本书引入的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)和固定底数兰道公式，明确取 $K_Y^{(2)}(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma(\log 2+k\log(2/3)))$，正零点纵标按重数计。有限证书取 $Y$ 为所用十万个正纵标中的最后一项。总体均值为 $\sum_{a=0}^{63}p_a K_Y^{(2)}(a-r)$。参考系数仍取 $N_r=3^{63}(2/3)^r$，作为已知有理相位可以取到 $r=64$，尽管制备计数最大是 $63$。对每个 $r$ 单独报告谱读数的总体均值。固定底数 $2(2/3)^{a-r}$ 只有 $a-r=0,-1$ 时是整数素数幂或其倒数，分别给出底数 $2,3$。令 $A=\log2/(2\pi\sqrt2)$、$B=\log3/(2\pi\sqrt3)>A$，则由配对零点兰道公式，极限读数为

$$
y_r=A p_r+B p_{r-1},\qquad p_a=0\quad(a<0\text{ 或 }a>63).
$$

读取 $r=0,\ldots,63$ 时，从左端递推，误差逐步乘 $-B/A$。读 $r=1,\ldots,64$ 时，从右端递推，误差逐步乘 $-A/B$。对于直接求解，任意输入误差在最大范数下的锐增益分别为 $A^{-1}\sum_{j=0}^{63}(B/A)^j$ 与 $B^{-1}\sum_{j=0}^{63}(A/B)^j$，约为 $6.3921\cdot10^8$ 与 $43.5864$（后一数值向上取界）。这是相应逆矩阵的最大绝对行和，按最大一行的符号取误差即达界。若比较两个都已归一的概率分布，则计数概率分布之差的分量和为零。相应的读数差 $h$ 满足 $\mathbf1^\mathsf T M^{-1}h=0$，该约束下的增益可更小。

`CERT / NUM` 用前十万个零点的余弦核直接构造有限高度矩阵 $M_{ra}=K_Y^{(2)}(a-r)$，对表中每个输入零点纵标取绝对误差半径 $3\cdot10^{-9}$，采用 $128$ 位区间算术。取区间矩阵中点的数值逆 $P$，以区间包住 $\delta=\|I-PM\|_\infty$。两种读法的上界分别为 $0.02905,0.000231$，均小于一。由 $PM=I-E$ 得 $\|P\|_\infty/(1+\delta)\le\|M^{-1}\|_\infty\le\|P\|_\infty/(1-\delta)$。两个有限高度增益分别在 $(17148,18175)$ 与 $(150.67,150.75)$ 内。这里移动的是同一寄存器参照窗的两个边界；对有限表的反演用该表实算的整个矩阵。

<a id="mirror-arc-eight-pulse-landau-mass-constraint"></a>

**如果读头知道各条历史的概率和为一，上一段的指数误差增益还会出现吗？** `MODEL / ARGUED` 比较[两个素数的读数窗](#mirror-arc-eight-pulse-landau-two-prime-inverse)，取两个允许分布之差 $u$，便有 $\sum_a u_a=0$。在从左读的极限模型中，记 $e_r=Au_r+Bu_{r-1}$、$0\le r\le m$，则 $\sum_r e_r=-Bu_m$。所以末端也有了一个估计，$|u_m|\le(m+1)\|e\|_\infty/B$。从这个末端向后推，每一步的传递因子为 $-A/B$，模小于一。即使保留同一组读数，总质量约束也把指数型上界降到了随 $m$ 至多线性增长的上界。

更精确地，对任意一个可逆读数矩阵 $M$ 令 $R=M^{-1}$，$w^\mathsf T=\mathbf1^\mathsf T R$，$r_i$ 为 $R$ 的第 $i$ 行。真实分布差异的最大范数增益是

$$
\kappa_0(M)=\sup_{\mathbf1^\mathsf T u=0,\ u\ne0}
 \frac{\|u\|_\infty}{\|Mu\|_\infty}
 =\max_i\min_{\lambda\in\mathbb R}\|r_i-\lambda w^\mathsf T\|_1.
$$

确实，读数差 $e$ 满足 $w^\mathsf T e=0$。在 $\|e\|_\infty\le1$ 的立方体与这个超平面的交上极大化各行线性式，其线性规划对偶正是右边的一维极小。最优 $\lambda$ 可在非零 $w_j$ 对应的比值 $R_{ij}/w_j$ 中取加权中位数，权为 $|w_j|$。任何非零的零和方向都可缩小后作为两个概率分布之差，故这个常数针对可行差异是锐的。

`CERT / NUM` 在 $m=63$ 的极限矩阵上，两种窗的 $\kappa_0$ 分别在 $(628.3927,628.3928)$ 与 $(43.58630,43.58631)$。对前十万个正零点的有限表矩阵，取区间中点矩阵 $C$，令 $R=C^{-1}$、$w^\mathsf T=\mathbf1^\mathsf T R$。对 $R$ 的每一行 $i$，在 $w_j\ne0$ 的列列出候选比值 $R_{ij}/w_j$，权为 $|w_j|$。在加权中位数处取该行的极小值，再对所有行取最大值得到 $\kappa_0(C)$。若 $\eta\ge\|M-C\|_\infty$ 且 $\eta\kappa_0(C)<1$，由三角不等式可将真实增益夹在 $\kappa_0(C)/(1+\eta\kappa_0(C))$ 与 $\kappa_0(C)/(1-\eta\kappa_0(C))$ 之间。对表中每个输入零点纵标取绝对误差半径 $3\cdot10^{-9}$， 得到两个有限表窗口的增益分别在 $(539.76,541.08)$ 与 $(150.14,150.26)$。这些数控制两个可行系综之间的分辨率；任意报告误差的直接反演有上一段给出的另一组常数。

<a id="mirror-arc-eight-pulse-landau-turn-clock"></a>

**一个处处非负的转角钟，能在黎曼零点窗口中改变两路的抵达次序吗？** `MODEL / ARGUED / CERT` 在[原生闭路的角时钟](#mirror-arc-eight-pulse-angle-clock)中，记接缝处实单位前进切矢为 $v_{\rm in},v_{\rm out}$。以书中引用的经典 RH 定标，对底数 $x>1$ 和非平凡零点 $\rho=1/2+i\gamma$ 得到单位相位 $z=x^{\rho-1/2}$。给每个接缝分配非负停留量 $\|v_{\rm out}-zv_{\rm in}\|^2=2-2\cos(\gamma\log x)\cos\alpha$；范数取在切空间的复化上。按重数等权平均 $0<\gamma\le Y$ 的 $N(Y)>0$ 个正纵标，得到每零点平均时钟。两条路的八个常数项和飞行时间相消，而余弦和在 $A$ 减 $B$ 的差为 $-3/5$，故总时差为

$$
D_x(Y)=T_A-T_B=\frac{6}{5N(Y)}\sum_{0<\gamma\le Y}\cos(\gamma\log x).
$$

取奥德利兹科前十万个正纵标，各用半径 $3\cdot10^{-9}$ 的输入区间、$128$ 位球算术逐项计算。底数 $13$ 只用首个正纵标时 $0.15144<D_{13}<0.15145$，整张表则有 $-0.10178<D_{13}<-0.10177$。同一个非负钟律只改变谱窗口就翻转了抵达顺序。对底数 $6$，全表给出 $0.0000193<D_6<0.0000195$。

对固定 $x>1$，结合固定底数兰道显式公式得到 $N(Y)D_x(Y)/Y\to-3\Lambda(x)/(5\pi\sqrt x)$，其中 $\Lambda(p^k)=\log p$，其余实底数取零。由零点计数渐近式 $N(Y)/Y\to\infty$，每零点平均 $D_x(Y)$ 均趋于零。按高度归一化时留下的是两条路的钟差，单路的非负常数背景按 $N(Y)/Y$ 增长。这一区分说明素数幂响应在渐近极限中出现在哪一种实际统计量上。

## 循环历程与路径顺序

<a id="mirror-arc-eight-pulse-cyclic-order-memory"></a>

**连正交总数也一样的两条闭路，喉道处的有限记忆还能保存什么？** `MODEL / ARGUED` 用[两个等输运的八段环](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word)组成有限字。设 $A$ 出现 $a>0$ 次、$B$ 出现 $b>0$ 次，所有排列都以 $8(a+b)$ 段、$a+2b$ 个直角、相同的 $H^{a+b}$ 回到基点。令 $z$ 计数字中一个 $A$ 在一个 $B$ 之前的有序位置对。固定 $g=\gcd(a,b)$，在独立的 $g$ 态记忆上用移位 $X|n\rangle=|n+1\bmod g\rangle$ 与钟 $Z|n\rangle=\omega^n|n\rangle$，其中 $\omega=e^{2\pi i/g}$。每走完一个 $A$ 从左乘入 $X$，每走完一个 $B$ 从左乘入 $Z$。由 $ZX=\omega XZ$，记忆总输运为

$$
M(w)=\omega^z X^a Z^b=\omega^z I.
$$

每次追加 $B$ 都跨过此前所有 $A$，这正给出指数 $z$。把最前的 $A$ 移到末尾使 $z$ 减 $b$，移动最前的 $B$ 则使 $z$ 加 $a$。故在任一完整八段环的接缝重选时间原点，都保留 $z\bmod g$。把整个字反读则将其变为 $ab-z\equiv-z\pmod g$。通过逐次交换相邻异类字母，从 $B^bA^a$ 到 $A^aB^b$ 可依次得到 $0$ 至 $ab$ 的所有 $z$。所以这个接缝无关的记忆能产生全部 $g$ 种相位。

例如 $a=b=2$，$AABB$ 与 $ABAB$ 的 $z$ 分别为 $4,3$。两条路线都走 $32$ 段，计六个直角，却在两态记忆上得到 $I,-I$。单独读取记忆的末态密度矩阵会消去该标量。若另有相干参考臂对记忆执行恒等操作，并校准其余相对相位，平衡和端口的成功概率分别为一与零。对规定的钟移关系，任何 $d$ 维可逆实现取行列式都给出 $\omega^d=1$，故 $g\mid d$。上述 $g$ 维时钟达到下界。这项最小性限定于实现原始 $g$ 次单位根对易相位的装置。

<a id="mirror-arc-eight-pulse-fourth-signature-order"></a>

**能直接从真实圆弧取出顺序信息吗？** `MODEL / ARGUED` 把[两条八段闭环](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word)按原短大圆弧嵌入 $S^3\subset\mathbb R^4$。固定同一个环境坐标系与起始接缝，沿路线取坐标增量的陈氏迭代积分 $S_n(q)=\int_{t_1<\dots<t_n}dq(t_1)\otimes\cdots\otimes dq(t_n)$。这些读数需要沿途坐标。路线闭合给出 $S_1=0$，与行进快慢无关。

令 $\theta=\arccos(2/3)$，$F=\theta/(72\sin\theta)$。对等级二的坐标 $ij$，闭合使 $S_2^{ij}=\frac12\oint(q_i\,dq_j-q_j\,dq_i)$。整数端点 $X,Y$ 均除以六才是单位球上的点，短弧在其张成的平面内扫过 $\theta$，故该边贡献 $F(X_iY_j-X_jY_i)$。按 $01,02,03,12,13,23$ 的顺序将八条边相加，得到

$$
S_2(A)/F=(4,28,24,0,-28,20),\qquad
S_2(B)/F=(0,28,12,-4,12,32).
$$

这里列出反对称张量的六个独立坐标。

把积分域按拼接时刻划开，整条路的张量级数是各段级数依时序相乘。每个环的一级为零，故直到三级，各字母只按所出现的次数相加。固定字母数 $a,b$ 后，四级多出从前后两环各取二级的项。若 $z$ 是 $A$ 在 $B$ 前的位置对数，则四级随排列而变的部分是

$$
z\bigl(S_2(A)\otimes S_2(B)-S_2(B)\otimes S_2(A)\bigr).
$$

其 $0102$ 坐标为 $112F^2z$，其余加项对固定 $a,b$ 都相同。故 $AABB$ 与 $ABAB$ 的前三阶完全重合，四阶的这个坐标差恰为 $112F^2$。在完整环接缝之间移动起点，$z$ 只改变 $a$ 或 $b$ 的倍数，因此从该坐标扣除共同项、除以 $112F^2$ 并对 $\gcd(a,b)$ 取余，还能读回与起始整环无关的顺序标记。这个计算使用圆弧的连续坐标；相同的端点旋子本身给不出这项积分。[Kuo-Tsai Chen，路径迭代积分与几何不变量](https://doi.org/10.2307/1969671)

<a id="mirror-arc-eight-pulse-seam-measures"></a>

**观察结果不随接缝改变，先选接缝还是先选闭路，会给出相同的系综吗？** `MODEL / ARGUED` 沿用[顺序相位](#mirror-arc-eight-pulse-cyclic-order-memory)，固定 $a,b>0$、$m=a+b$、$g=\gcd(a,b)$，只将相差循环移位的字视为同一闭路，保留行进方向。记 $F_r(a,b)$ 为有标记接缝的字中 $z\equiv r\pmod g$ 的个数。用 $c_d(r)=\sum_{1\le h\le d,\ (h,d)=1}\exp(2\pi ihr/d)$ 表示拉马努金和，则

$$
F_r(a,b)=\frac1g\sum_{d\mid g} c_d(r)\binom{m/d}{b/d}.
$$

以从零开始的下标记录所有 $B$ 的位置，则其下标和减去 $\binom b2$ 恰为 $z$。在 $d\mid g$、$q$ 为 $d$ 次原始单位根时，生成式 $\prod_{j=0}^{m-1}(1+tq^j)=(1-(-t)^d)^{m/d}$。取 $t^b$ 的系数，再乘 $q^{-\binom b2}$，符号约去得到 $\binom{m/d}{b/d}$。对模 $g$ 的特征作有限傅里叶反演即得公式。

若改为每条无标记循环轨道等权，设相位为 $r$ 的轨道有 $U_r$ 条。阶为 $d$ 的移位固定的字，必须由较短的字重复 $d$ 次，故 $d\mid g$。令 $x=a/d,\ y=b/d$。若短字的顺序数为 $s$，整字的顺序数是 $ds+\binom d2xy$，后一项来自跨副本的有序对。将每个移位固定的字按相位计数，伯恩赛德引理给出

$$
U_r=\frac1m\sum_{d\mid g}\varphi(d)\Bigl[
\sum_{s=0}^{g/d-1}F_s(x,y)\,
\mathbf1_{\{ds+\binom d2xy\equiv r\;(\mathrm{mod}\ g)\}}\Bigr],
\qquad x=a/d,\quad y=b/d .
$$

当 $a=b=2$，六个有接缝的字给出 $F_0,F_1=4,2$，两个循环轨道则给出 $U_0,U_1=1,1$。在校准过的两态和端口，相位为正时必成功、为负时必失败。均匀制备有接缝的字，再忘记接缝，成功概率为 $2/3$；直接均匀制备两个循环轨道，成功概率为 $1/2$。这两次都是经典随机制备后在每条路径内干涉。换测度已足以改变结果，无需改变任何一条路径的输运。

<a id="mirror-arc-eight-pulse-signature-word-depth"></a>

**对越来越长的闭路历史，有没有统一的有限积分阶数足以认出次序？** `MODEL / ARGUED` 在[真实八段环的环境坐标签名](#mirror-arc-eight-pulse-fourth-signature-order)中，从一个指定的整环接缝开始。令 $U=S(A)-1,\ V=S(B)-1$，其最低齐次项是线性无关的二阶张量 $X,Y$。对任意两个不同的有限字，设 $k$ 为第一个有差异的子序列长度：存在一个长度为 $k$ 的模式，在两字中作为保序子序列出现的次数不同，允许跳过中间字母。则最先能区分两路的坐标迭代积分等级**恰为 $2k$**。

确实，每个 $A,B$ 的签名因子分别为 $1+U,1+V$。依时序展开乘积，某个模式所给出的 $U,V$ 有序乘积的系数就是该模式的子序列数。长度小于 $k$ 的模式全部相消，长度大于 $k$ 的只能从 $2k+2$ 级起贡献。在 $2k$ 级，各个长度 $k$ 的模式给出不同的 $X,Y$ 张量字。给 $\operatorname{span}(X,Y)$ 取对偶基，再对各个位置作张量积，就能分别取出每个字的系数，故非零差异无法彼此抵消。对于长度均不超过 $m$ 的字，总有 $k\le m$，较长的完整字本身就可用来检验。因此前 $2m$ 级足以在这个两环族内唯一重建有标记接缝的有限历史。

这个上界不能由与字长无关的阶数取代。令 $u_0=A,\ v_0=B$，递推 $u_{n+1}=u_nv_n,\ v_{n+1}=v_nu_n$。第一对的签名差从二级开始，下一对是四级的 $XY-YX$。此后每次取差都再与共同二级项 $2^{n-1}(X+Y)$ 取对易子，所以每轮恰推迟两级。为见首项不消失，可换用独立字母 $X,T=X+Y$：首个对易子是 $XT-TX$，与 $T$ 继续作对易子时，首字 $XT^j$ 的系数始终非零。这样长度 $2^n$ 的两字第一次在 $2(n+1)$ 级分开。

对于 $n\ge1$，原来的 $u_n,v_n$ 本身相差一次循环切割。若还要保证两种整环循环确实不同，给两字追加同一个标记 $AB^K A^K B$，取 $K=2^n+2$。标记内部从 $K$ 个连续 $B$ 转到 $K$ 个连续 $A$ 的位置在整圈唯一，任何保向循环对应都须将它对齐，接着便须将两个不同的原字对齐。追加同一后缀是右乘一个常数项为一的签名级数，首个差异等级不变。此处的低阶重合指从对应的标记接缝起算。

<a id="mirror-arc-eight-pulse-area-count-classification"></a>

**观察者若连环境坐标的朝向都不知道，仍能由真实圆弧读出正交总数吗？** `MODEL / ARGUED` 在[两个闭环的四维圆球嵌入](#mirror-arc-eight-pulse-fourth-signature-order)中，取任意 $m>0$ 个环，其中 $a$ 个为 $A$。深度 $m$ 可由总边数得知。记整条闭路的二阶面积张量除以公共比例 $F$ 后为反对称矩阵 $W$。每个环都闭合，故 $W$ 等于两种环的面积张量按次数相加，与排列及选用的整环接缝无关。让 $N=\sum_{i<j}W_{ij}^2$，$P=W_{01}W_{23}-W_{02}W_{13}+W_{03}W_{12}$ 为普法夫量。代入已算出的六个坐标，得到

$$
N=1920a^2-1472ma+2112m^2,\qquad P=96m(13a-4m).
$$

保持定向的正交变换保留 $P$，故已知定向时仅此一个量就给 $a=(P/(96m)+4m)/13$，正交总数为 $2m-a$。若标架还可能反射，则 $P$ 可能变号，而 $N,|P|$ 始终不变。两个不同计数 $a,a'$ 若有相同的 $N$，须满足 $a+a'=23m/30$；若有相同的 $|P|$，则须满足 $a+a'=8m/13$。对 $m>0$ 二者不能同时成立。因此即使允许整个四维标架翻转，这两个量也能识别全部计数。特别在 $m=63$ 时，第一条等式的右边不是整数，单取面积平方范数已经足够。读数取自三维球面在欧氏四维空间中的整段轨迹；定理条件包括这个嵌入及同一路线各点的一致标架。

对于固定的正长度 $m$，相减并因式分解得到 $N_m(a)-N_m(a')=64(a-a')[30(a+a')-23m]$。两个不同计数的范数相等，恰在 $a+a'=23m/30$。因此存在冲突恰在 $m=30k$（正整数 $k$），所有无序冲突对为 $\{a,23k-a\}$，其中 $a$ 为满足 $0\le a<23k/2$ 的整数，两项都在 $[0,m]$ 内。

<a id="mirror-arc-eight-pulse-frozen-transport"></a>

沿用[八段闭环](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word)的整数坐标，基点 $p=(-2,4,4,0)$ 以实单位的六倍表示。每条有效边来自指定的双侧门，端点平方范数均为 $36$，相邻点积为 $24$。输运按时间顺序从左侧乘入归一的带符号旋量。首尾接缝计入循环直角数，空路线计零。

::: {.theorem #thm-ou-eight-loop-native-word title="两种八段原生闭环的任意拼接" lean="D5/S3/Geometry/UnitQuaternions/NativeEightLoopTransport.word_correctness"}
对任意有限布尔字 $w$，将每个假、真字母分别换成给定的 $A,B$ 闭环。所得边列是从 $p$ 回到 $p$ 的原生门路线，边数为 $8|w|$，带符号输运为 $H^{|w|}$，循环直角数为 $|w|+\#\{i:w_i=\mathrm{true}\}$，其中 $H=(137,51,13,-31)/150$。
:::

::: proof
先分别核对 $A,B$ 的八条边及其带符号乘积，两条闭路都从 $p$ 回到 $p$，乘积同为 $H$。两块共享首边和末边，故拼接时从上一块末边进入新块的转角与该块循环计数的起始转角相同。对词长归纳，每加一块增加八条边并贡献一个因子 $H$；$A$ 增加一个直角，$B$ 增加两个。空词的乘积为 $1$、计数为零。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ou-eight-loop-transport-counterexample title="边数和带符号输运相同的循环直角数反例" lean="D5/S3/Geometry/UnitQuaternions/NativeEightLoopTransport.result"}
存在以同一带符号顶点为基点的两条闭合原生门路线，其边数相等、带符号输运相等而循环直角数不同。
:::

::: proof
分别对单字词 $[\mathrm{false}]$ 和 $[\mathrm{true}]$ 应用上一定理，得到同基点、各八条边且带符号输运都是 $H$ 的两条原生闭路。它们的循环直角数分别为 $1$ 和 $2$，所以边数与带符号输运不足以确定这一计数。完整证明由 Lean 内核检查。
:::

两个单字分别给出一次与两次正交的八段见证。在等速圆弧模型中把边数换算为钟长、或给路径赋予相干振幅，都需要另外指定计时与读出规则。

<a id="mirror-arc-eight-pulse-angle-clock"></a>

**只增加一个转弯，圆弧时钟一定变慢吗？** `MODEL / ARGUED` 取[两条原生八段闭路](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word)。在单位圆球上各边均沿短弧以单位速率运行，记边长 $\theta=\arccos(2/3)$。在每个接缝另停留 $f(\alpha)\ge0$，其中 $\alpha$ 为入射与出射的前进切矢夹角，包含首末接缝。相邻三个整顶点记为 $x,y,z$，它们的长度都是 $6$，相邻内积为 $24$。把入射和出射方向投到 $y$ 处的切平面并归一化，得到 $\cos\alpha=(16-x\cdot z)/20$。按路径依次列出 $5\cos\alpha$，闭路 $A$ 给出 $(-3,-2,4,0,-2,3,1,-4)$，闭路 $B$ 给出 $(-3,4,-2,0,4,0,1,-4)$。

删去相同项，$A$ 留下余弦 $-2/5,3/5$，$B$ 留下 $0,4/5$。记 $\alpha_c=\arccos c$，则总时差为

$$
T_A-T_B=f(\alpha_{-2/5})-f(\alpha_0)+f(\alpha_{3/5})-f(\alpha_{4/5}).
$$

常数停留给出同拍抵达。若 $f$ 对夹角单调不减，则两项差值都非负。等时恰在 $f$ 分别于 $[\alpha_0,\alpha_{-2/5}]$ 和 $[\alpha_{4/5},\alpha_{3/5}]$ 上为常数时成立。取 $f(\alpha)=\alpha$ 时，仅有一次直角的 $A$ 比有两次直角的 $B$ 多耗约 $0.695311$ 个时间单位。若仪器只在恰为直角时支付 $\tau>0$，则反由 $B$ 多耗 $\tau$。两种可校准仪器给出相反的抵达顺序。两个字母共享首边和末边，故任意按完整闭路拼接的字，其总停留及航行时间等于各个字母时间之和。

<a id="mirror-arc-eight-pulse-reflected-clock"></a>

**哪种观察切片可以让两条不同闭路对一整族时钟同时等效？** `MODEL / ARGUED` 沿用[八段闭路与转角时钟](#mirror-arc-eight-pulse-angle-clock)的坐标。令 $u=(1,0,1,0)$，取垂直于 $u$ 的超平面反射 $J(x_0,x_1,x_2,x_3)=(-x_2,x_1,-x_0,x_3)$。两条路线在共同首边与末三边上逐点相同。在它们分开的中间四条边，取 $A$ 的五个顶点先作 $J$ 再倒序，逐个恰为 $B$ 的对应顶点。例如 $J(-4,4,0,-2)=(0,4,4,-2)$ 把两处接缝对换。正交反射将短大圆弧送到端点间的短大圆弧。按边弧长参数化，中段 $B(s)=J A(4\theta-s)$，其中 $s$ 从中段起点计。

对正向短弧按单位弧长采样。若一个局部钟以固定的连续正函数 $g(q)$ 的速率累积，且 $g(Jq)=g(q)$，则两路的积分 $\int g(q)\,ds$ 严格相等。这包括依赖整个三维投影 $\Pi_{u^\perp}q$ 的任意连续正时钟；对于只见射影轨线的仪器可另取 $g(-q)=g(q)$。时间读数等价来自反射和倒序保持占据时间。记录中途经过的先后仍可能区分两路。

对带符号的一维读头还能给出必要条件。单条边上 $\int q\,ds=\tan(\theta/2)(x+y)/6$，其中 $x,y$ 为未归一化的两个整顶点。两路各将八条边的两端相加，整坐标和之差为 $(32,0,32,0)$。故一阶矩之差为 $\tfrac{16}{3}\tan(\theta/2)u$。故固定方向 $n\ne0$ 后，所有形如 $g(q)=h(n\cdot q)$ 的连续正时钟均等时，恰在 $n\cdot u=0$。若该内积非零，取 $h(t)=1+\varepsilon t$，$0<\varepsilon<1/\|n\|$，即能测出时差。这个判据指定了观察者保留的空间投影和时间采样规则。

<a id="mirror-arc-eight-pulse-quadratic-clock"></a>

**只读有理射线的钟，在什么方向上会读出同一时间？** `MODEL / ARGUED` 对[中段反射的两条闭路](#mirror-arc-eight-pulse-reflected-clock)，取非零方向 $n$，每单位弧长累积 $1+(n\cdot q)^2$。这给对径射线 $q$ 和 $-q$ 同一速率。观察方向的长度可另行校准，等时方向只依赖 $[n]$。令 $M=\int_Aqq^\top ds-\int_Bqq^\top ds$，$s=\sin\theta$，$d=n_0-n_2$。总时差为

$$
n^\top M n=\frac{n_0+n_2}{15}
\big[(4d+2n_1-14n_3)\theta+(-16d+27n_1-19n_3)s\big].
$$

对整端点 $x,y$，单边的单位中点方向 $m=(x+y)/\sqrt{120}$ 与单位前进方向 $v=(y-x)/\sqrt{24}$ 正交。在中点两侧以弧长 $t$ 写成 $q=m\cos t+v\sin t$。对称积分后两项的系数为 $(\theta+s)/2,(\theta-s)/2$，交叉项消掉。沿八条边相加即得上式。例如用 $n=e_0$ 计时，$A$ 减 $B$ 为 $4(\theta-4s)/15$，用 $e_2$ 则得相反值，约为 $+0.570761$。

实方向的等时集合是所示两个线性因子的零集。对有理方向，第二因子还有算术约束：$e^{i\theta}=(2+i\sqrt5)/3$ 是代数数，$\theta\ne0$，故由埃尔米特—林德曼定理，$\theta$ 为超越数，而 $s=\sqrt5/3$ 是非零代数数。于是第二因子为零要求两个有理系数分别为零。所有有理等时方向恰为 $n_0+n_2=0$，或同时满足 $7(n_0-n_2)=17n_3,\ 7n_1=15n_3$。后者包括 $(17,15,0,7)$，它位于反射超平面之外且二阶读数仍然相同。

<a id="mirror-arc-eight-pulse-even-clock"></a>

**需要多高阶的射影钟，才能判断两条闭路对所有偶读数等时？** `MODEL / ARGUED` 固定非零有理方向 $n$。在[二阶时钟](#mirror-arc-eight-pulse-quadratic-clock)的反射超平面上，由中段反射倒序，任意连续正偶函数 $h(n\cdot q)$ 的弧长积分均相等。沿法线 $u=(1,0,1,0)$ 也如此，因为反射只改变法向投影的符号。为判断是否还有其他方向，先用 $1+(n\cdot q)^2$。若读数相同而 $n_0+n_2\ne0$，前述有理约束要求 $n=a(1,0,1,0)+b(17,30,-17,14)$，其中 $a,b\in\mathbb Q$。

在这个平面再读 $1+(n\cdot q)^4$。设四阶读数的 $A-B$ 差为 $U\theta+V\sin\theta$。令 $s=\sin\theta,c=\cos\theta=2/3$。每条边以端点和差给出正交单位向量 $m,v$，位置为 $m\cos t+v\sin t$，$-\theta/2\le t\le\theta/2$。四次幂的三个偶项中，$\cos^4 t,\cos^2t\sin^2t,\sin^4t$ 的积分依次为 $(3\theta+(4+c)s)/8,(\theta-cs)/8,(3\theta+(c-4)s)/8$。将两路的整数顶点代入，并利用中段反射使差关于 $a$ 为奇函数，得到

$$
\binom UV=ab\begin{pmatrix}228/5&-74628/5\\-136/15&60312/5\end{pmatrix}\binom{a^2}{b^2}.
$$

该矩阵行列式为 $414720$。由于 $\theta/\sin\theta$ 为超越数，两项有理系数都必须为零才会等时。因此 $ab=0$。合并不同情况，所有依赖一个有理投影的连续正偶时钟均给出同一读数，恰在 $n\perp u$ 或 $n\parallel u$。只需比较二阶和四阶两个时钟就能作出这个判定。等时结论只涉及沿弧积累的读数，无需抹去路径的定向接缝。

<a id="mirror-arc-eight-pulse-hopf-clock"></a>

**只看同一切面，沿途记录方向还能分辨两路吗？** `MODEL / ARGUED` 在[反射切面](#mirror-arc-eight-pulse-reflected-clock)中，$q_1,q_3$ 两个坐标都保留。另由恒速基线提供两路各自完整弧长 $8\theta$，切面观察者只需按路径顺序记录 $q_1,q_3$。令观察者按 $ds+\varepsilon(q_1\,dq_3-q_3\,dq_1)$ 走时，$|\varepsilon|<1$。沿单位球面，交叉项的绝对值至多为 $ds$，故这个局部时钟对非零前进速度始终为正，并在 $(q,dq)\mapsto(-q,-dq)$ 下不变。对端点为 $x/6,y/6$ 的一条边，方向项的积分为 $(x_1y_3-x_3y_1)C$，其中 $C=\theta/(36\sin\theta)$。环 $A$ 与 $B$ 的整数和分别是 $-28,12$，故 $T_A-T_B=-40\varepsilon C$，因而每个非零 $\varepsilon$ 均能区分两路。同一切面中，累积所在位置的时钟与同时感知前进方向的时钟读出不同的信息。

以下双侧接触分量采用固定的哈密顿基 $(1,i,j,k)$、$ij=k$ 和按时间排序的四元数路径。路径整体同时变号时，六个接触形式都不变，因此给出该标架下的完整射影路径及其连续提升至整体符号已足够。用 $q=(q_0,q_1,q_2,q_3)$ 表示单位四元数，对单位纯虚轴 $n$，比较右接触形式 $\langle qn,dq\rangle$ 和左接触形式 $\langle nq,dq\rangle$。它们均可作为相应霍普夫圆作用的连接形式。以 $i,j,k$ 为轴，右侧三项积分在 $A,B$ 上依次为 $C(-16,0,24)$、$C(-32,40,16)$；左侧为 $C(24,56,24)$、$C(32,16,8)$。例如右 $i$ 项是 $q_0dq_1-q_1dq_0-q_2dq_3+q_3dq_2$。切面中可见的组合是 $(\alpha_{R,j}-\alpha_{L,j})/2=q_1dq_3-q_3dq_1$，其中 $R,L$ 指两套接触形式，圆球弧长 $ds$ 由上段钟律给定。两侧钟差中的方向积分分别为 $8C(2,-5,1)\cdot n$ 与 $8C(-1,5,2)\cdot n$。[冻结的旋量输运](#mirror-arc-eight-pulse-frozen-transport)取归一化半角因子的时序乘积，两路同为 $H=(137,51,13,-31)/150$。选定连接的沿路积分给出了上述可测差值。

<a id="mirror-arc-eight-pulse-rational-hopf-axes"></a>

**有理观察者能把两条闭路的霍普夫相位调到完全相同吗？** `MODEL / ARGUED` 取[右霍普夫连接](#mirror-arc-eight-pulse-hopf-clock)，两环有向积分之差是 $8C(2,-5,1)\cdot n$，上节的 $C>0$。实单位球上的零差轴组成一个大圆。例如射影方向 $[1:0:-2]$ 落在零差平面，其单位代表要除以 $\sqrt5$。若仪器要求轴本身有有理单位坐标，令 $n=(x,y,z)/d$，四个整数互素且 $d>0$。零差要求 $z=5y-2x$，于是 $d^2=5(x-2y)^2+6y^2$。模 $3$ 得 $3\mid d$ 且 $3\mid x-2y$，再模 $9$ 得 $3\mid y$，故 $3$ 整除全部四个整数，矛盾。左连接的差向量是右侧向量的带符号置换，同一结论适用。

因此分母至多为 $D$ 的有理单位轴，其未取模积分差绝对值至少为 $8C/D$。有无限多个分母能达到这个界。取 $n=(a,0,1-2a)/d$，其单位条件化为 $(5a-2)^2-5d^2=-1$。从 $(5a-2,d)=(-2,1)$ 出发，反复乘范数为 $1$ 的 $161+72\sqrt5$，保持 $5a-2\equiv3\bmod 5$。所得前三根轴为 $(0,0,1)$、$(8,0,-15)/17$、$(2448,0,-4895)/5473$；每个分子与 $(2,-5,1)$ 的点积都是 $1$。因此观察者可逐步缩小信号，有限分母仍留下可计算的最小差。本节比较的是指定连接沿两条八段闭路的读数。

<a id="mirror-arc-eight-pulse-hopf-winding-count"></a>

**一个模整圈的连接相位能读出多少次两正交闭路？** `MODEL / ARGUED` 已知一共串联 $m$ 个八段闭路，仪器先用连续 $m$ 次 $A$ 标定零点。由[右连接的有理轴计算](#mirror-arc-eight-pulse-rational-hopf-axes)，每用一次 $B$ 替换 $A$，圈数增加一个带符号的常量，其绝对值为 $\beta=|(2,-5,1)\cdot n|\,\theta/(3\sqrt5\,\pi)$。若 $\theta/\pi$ 有理，则 $e^{i\theta}$ 是单位根，其与共轭之和 $4/3$ 应是代数整数，矛盾。若 $\theta/\pi$ 是代数无理数，格尔丰德–施奈德定理应用于取主值的 $(-1)^{\theta/\pi}$，与 $e^{i\theta}=(2+i\sqrt5)/3$ 为代数数矛盾。于是对每个有理单位轴，$\beta$ 都是超越数，精确相位唯一给出 $B$ 的次数。连接积分沿路径相加，置换各闭路的顺序会保留这一读数。

$L=3$ 的六位门恰可给 $m=63$ 的 $64$ 种次数各一个地址。圈上的最近读数间距是 $\min_{1\le k\le63}\|k\beta\|_{\mathbb R/\mathbb Z}$。把 $64$ 个有序点之间的间隔相加得到一圈，故最小间隔至多为 $1/64$ 圈。连续调整实轴可取 $\beta=1/64$，因为轴点积绝对值遍历 $[0,\sqrt{30}]$；有理单位轴稠密，故可逼近此上确界。精确达到上界要求全体等距，进而 $\beta$ 有理。

`CERT` 若有理单位轴的最简分母至多为 $64$，枚举 $6\,822$ 根有向轴、合并为 $1\,673$ 个绝对点积，再用区间运算逐一检验 $63$ 个差，最优间距为 $0.01556784366126434$ 圈（末位四舍五入）。两根见证轴为 $(-19,8,4)/21$、$(-37,-10,-50)/63$，最近邻分别相差 $7,21$ 个替换。若相位读数的圆周误差严格小于最小间距的一半，最近邻解码可恢复次数。[有限枚举与可复算证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394008163)

<a id="mirror-arc-qomega-native-loop-phase-tag"></a>

**把相位表接到真正只转一次直角和转两次直角的两条闭路，八槽能分辨哪条路？** `MODEL / ARGUED / CERT` [冻结的八段闭路](#mirror-arc-eight-pulse-frozen-transport)具有相同的带符号端点、边数及指定离散输运。另选[右霍普夫连接](#mirror-arc-eight-pulse-hopf-clock)的 $k$ 轴，令两路的连接积分作为观察仪的两个方位偏置 $\chi_A,\chi_B$，取 $\delta=\chi_A-\chi_B=8\theta/(36\sin\theta)$，$\theta=\arccos(2/3)$。这是把连接积分送入相位门的明示耦合。采用有理弧标定，取 $0<\nu<1$、$c=(1-\nu^2)/(1+\nu^2)$、$R=2\nu/(1+\nu^2)$，因此 $c^2+R^2=1$。由 [@thm-ou-ch03-imported-rh]，非平凡零点为 $1/2\pm i\gamma$。固定 $x>1$，从高度不超过 $Y$ 的 $N(Y)>0$ 个正纵标中按重数等概率抽取一个，再等概率选择正负号。令 $\phi=\pm\gamma\log x$，以本次抽样的同一方位 $\phi+\chi$ 制备三个相同二槽因子的张量积，随即丢弃抽样标签。每个因子的条件态有对角元 $a=(1+c^2)/2,\ d=1-a$，非对角元为 $b e^{\pm i(\phi+\chi)}$，$b=cR/2$。每个因子的迹为一，行列式为 $ad-b^2=(1-c^4-c^2R^2)/4=(1-c^2)/4>0$。对共同旋转不变的任何仪器，两路在每个有限窗口都给出相同的概率。对于有方位标尺的仪器，两个三位地址之间重量相差 $k$ 的矩阵元，在相减后含因子 $M_k(e^{ik\chi_A}-e^{ik\chi_B})$，$M_k=\mathbb E\cos(k\phi)$。在这条弧的内部，两路的整个末态相同恰在 $M_k\sin(k\delta/2)=0$ 对 $k=1,2,3$ 同时成立。

如何用素数根底数单独选择一路谐波？取等先验，记有校准方位标尺时所有联合二元测量的最优成功概率为 $P$。固定素数 $p$，在 $x=p^{1/3}$ 时，兰道公式只让三阶项在 $N(Y)/Y$ 归一化后留存。它作用于 $000,111$ 这一对地址。二阶厄米块的特征值为正负非对角元的模，故

$$
\lim_{Y\to\infty}\frac{N(Y)}{Y}\big(P-\tfrac12\big)
=\frac{b^3\log p}{2\pi\sqrt p}\,|\sin(3\delta/2)|.
$$

在 $x=p^{1/2}$，幸存的二阶项把 $000$ 与三个重量二地址的对称态相连、把 $111$ 与重量一对称态相连；两块合计给出 $\sqrt3\,b^2\log p\,|\sin\delta|/(2\pi\sqrt p)$。取 $x=p^{1/k}$ 且整数 $k>3$ 时，这个归一化极限为零。设 $\nu=1/2$，此时 $c=3/5$、$R=4/5$，并取 $p=2$。取前十万个正纵标及其共轭，在立方根底数处完整八槽最优成功概率约 $0.5002970710$；只用 $000,111$ 两端口的相干则约 $0.5002966438$。每个输入纵标采用半径 $3\cdot10^{-9}$ 的区间。[完整差矩阵与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394540935)
