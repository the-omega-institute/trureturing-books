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

[可执行复算](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/coherent_return.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-register-bank"></a>

**端点旋子相同的多轮拼接，能用几个黎曼零点符号读出正交次数？** `MODEL / ARGUED` 对[两个八段闭路的素数寄存器](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor)固定 $m=63$ 轮，设一次正交的 $A$ 环走了 $a$ 次，两次正交的 $B$ 环走了 $63-a$ 次。各路线都以旋子 $H^{63}$ 返回同一起点。附加寄存器为 $N_a=2^a3^{63-a}$，累计正交次数为 $126-a$。有 $64$ 个可能的计数标签。这里的标签描述整段历史的计数，同一标签下仍有 $\binom{63}{a}$ 种排列。假定端口能比较真实寄存器与已知参考寄存器 $N_r$ 的对数相位，只向接收者交付六个二值符号。

采用书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)。先从实际寄存器相位减去参考相位，再加上独立的 $\gamma\log5$，总相位为 $\gamma(\log N_a-\log N_r+\log5)$。令 $x_k=5(2/3)^k$，$k=a-r$，定义 $K_Y(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma\log x_k)$，正零点按重数计。共轭配对取实部，RH 给出实部为半的因子，固定底数兰道公式遂给出

$$
\lim_{Y\to\infty}K_Y(k)=\frac{\log5}{2\pi\sqrt5}\,\mathbf1_{\{k=0\}}.
$$

事实上 $k\ne0$ 时，$x_k$ 在素数 $2,3$ 处的赋值符号相反，故它及其倒数均不是整数。若 $x_k<1$，可用余弦的偶性在底数 $1/x_k>1$ 处应用公式。$k=0$ 时惟一共振底数为 $5$。[Gonek，固定底数兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

对位 $j=0,\ldots,5$，以 $s_j(r)=(-1)^{\lfloor r/2^j\rfloor}$ 给第 $r$ 个参考加权，读 $D_j(a)=\sum_{r=0}^{63}s_j(r)K_Y(a-r)$ 的符号。其极限为 $s_j(a)\log5/(2\pi\sqrt5)$，故六个符号恰给出 $a$ 的六位。任何保证区分这 $64$ 种计数且只交付二值读数的方案至少需六位。六位指交付的记录长度，运算还使用多个参考和零点。若只读共同边界旋子，则各排列及各计数仍共用一个值。

`CERT / NUM` 令 $Y$ 为奥德里兹科表中第十万个正纵坐标，各输入行用半径 $3\cdot10^{-9}$ 的区间，末行区间也用于分母。以 $128$ 位区间算术计算 $127$ 个差值 $k$ 的核，再合成 $64\times6$ 个报告。全部 $s_j(a)D_j(a)$ 均在 $(0.07125,0.15423)$ 内。因此每个合成报告的附加绝对误差小于 $0.07125$ 时，六个符号仍能无误读回表中这 $64$ 种计数。此数值使用指定零点表，端口的制备与噪声另由实验规定。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[可执行复算](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/register_bank.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a>

**六个谱符号若只能用逐次二元点击来读，需要多少次制备？** `MODEL / ARGUED` 对[六十三轮的寄存器](#mirror-arc-eight-pulse-landau-register-bank)，记 $d=\log(2/3)$，$z_\gamma=e^{-i\gamma d}$。第 $j$ 位的全部参考相位可预先合成

$$
P_j(z)=\sum_{r=0}^{63}s_j(r)z^r=(1-z^{2^j})\prod_{\ell\ne j,\ 0\le\ell<6}(1+z^{2^\ell}).
$$

因子分解来自六位地址逐位求和。对同一计数 $a$ 的每次新制备，按 $|P_j(z_\gamma)|/S_j$ 的概率从给定表中抽一行，$S_j=\sum_\gamma|P_j(z_\gamma)|$，零权行跳过。假设理想的二元相位端口可给出 $X\in\{-1,1\}$，条件期望为 $-\cos(\gamma(\log5+ad)+\arg P_j(z_\gamma))$。未知的 $ad$ 由寄存器与 $N_0$ 的相对相位提供，抽样概率和参考角均可事前计算。于是 $\mathbb E X=Y D_j(a)/S_j$，可用样本和的符号读该位。

`CERT / NUM` 用同一份十万行零点表及各行 $3\cdot10^{-9}$ 的输入半径，以六因子的绝对正弦、余弦乘积计算 $|P_j|$。六个 $S_j/100000$ 都在 $(2.66,3.84)$ 内。对每个 $j$ 先取 $\mu_j$ 为 $64$ 种计数中 $s_j(a)YD_j(a)/S_j$ 的保守正下界。在每位的制备独立、路线计数固定且相位标定理想的条件下，使用 $n_j$ 次、将零和也计作失败，单个位的错误概率至多为 $\exp(-n_j\mu_j^2/2)$。按从低位到高位取 $n_j=31937,33096,29605,38940,42046,27270$，每项上界均小于 $1/600$；并集界给出六位同时读对的概率大于 $99\%$。合计 $202894$ 次是这个采样方案的充分制备数。参考相位计算、选频与同一路线的重复制备都是实现条件。

[可执行复算](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/quadrature_samples.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)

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

[可执行复算](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/detuned_quadrature.py) · [输入表、SHA-256 与复算命令](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)
