# 混合素数幂窗口及其分辨率

从混合方格中两个原子的强度出发，可以依次检查窗口、有限差分和标定的边界。

<a id="ou-fejer-haar-split-detunings"></a>

**独立拟合时的分窗哈尔读数（MODEL / ARGUED）。** 沿用 §2.3 的标定端点 $(3/5,0,4/5)$ 与 $(0,3/5,4/5)$，方位 $\phi$ 分别为 $0$ 和 $\pi/2$。在 $H/2<\gamma\le3H$ 内按重数计正零点。取 $K$ 为 $\operatorname{sinc}^{12}(x/12)$ 的单位积分归一化，$\operatorname{sinc}(x)=\sin x/x$ 在零处取一。每个区间标签 $I$ 用权 $W_I=\mathbf1_{HI}*K_{\sqrt H}$，其中 $K_b(x)=K(x/b)/b$。在标签内以总权 $Z_I=\sum_\gamma W_I(\gamma)$ 归一化。两标签保留各自的读数。

设 $g_2,g_3$ 是中心圆周门 $[-\pi/6,\pi/6)$ 的二、三阶单位质量费耶尔平滑。令 $\theta_q=(\log 2+\eta_q/H)\gamma/q$、$X_q(t)=g_2(3\theta_q+\alpha+t+\phi)g_3(2\theta_q+t+\phi)$。同一格的四道门共用一个纵坐标。取 $J_{jk}^I$ 为 $X_6(2\pi j/3)X_5(2\pi k/3)$ 在标签内的平均，$j,k=0,1,2$。若将乘积实现为同时通过的概率，可在给定纵坐标与设置时独立采样四道门。校准标签、权重、增益与两网格的相对原点。每个端点独立拟合 $\alpha$、$\delta=\eta_5-\eta_6$ 和 $\sigma=(\eta_5+\eta_6)/2$，满足 $|\alpha|,|\delta|\le4\pi$ 和 $3\sqrt H/2\le\sigma\le5\sqrt H/2$。各自的拟合在所有格与标签中固定。

混合系数 $C_{pq}^I=\frac19\sum_{j,k}J_{jk}^I e^{-2\pi i(pj+qk)/3}$ 消去任意行、列加性偏移。$C_{21}^I,C_{11}^I$ 及其共轭给出全部混合分量。记 $F_I(v)=|I|^{-1}\int_I e^{ivx}\,dx$。在哈尔极限，

$$
\begin{aligned}
C_{21}^I&=A^2+Be^{i\alpha}F_I(-\delta),\\
C_{11}^I&=A^2e^{2i\phi-4i\alpha}+Ee^{-i\phi}F_I(2\delta),
\end{aligned}
$$

其中 $A=\sqrt3/(144\pi^2)$、$B=\sqrt3/(576\pi^3)$、$E=\sqrt3/(4608\pi^4)$。若两端均取 $\delta=4\pi$ 且第二端的 $\alpha$ 比第一端大 $\pi/4$，在 $3/2$ 切分的两个标签上，$F_I(-4\pi)$ 和 $F_I(8\pi)$ 同时为零。合并成 $[1,2]$ 也一样。剩下的常数项和相位项分别相同，故混合读数完全重合。改用 $[1,4/3]$ 与 $[4/3,2]$，这组参数在短标签上的 $C_{21}^I$ 差模为 $B(3\sqrt3/(4\pi))\sqrt{2-\sqrt2}$，约 $3.06924\times10^{-5}$。

对 $4H/3$ 的分窗，在两端的整个独立拟合范围内，四个复读数中至少有一个在哈尔极限相差大于 $E/20$。有理区间覆盖排除了整个失谐方形内的共报。由 [@thm-ou-ch03-imported-rh] 将实际零点写在临界线上。平滑核的频带滤去非零载频在全线积分中的陆道主项，两窗的零载频轮廓保留。用尖截断估计和零点计数比较实际归一化读数与极限，得 $H\ge2^{4096}$ 时最大差模大于 $E/40>9\times10^{-8}$。这里的误差界来自谱和与截断，行列偏移则由傅里叶投影精确消去。[附录 C.1 的陆道和](appendix-c.md#尖截断的陆道和) · [连续参数的区间证书与有限高度估计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286749183)

<a id="ou-prime-cube-zero-aperture"></a>

**固定素数立方窗心的归零孔径（`MODEL / ARGUED`，有理界 `CERT`）。** 在[原始读数的背景公式](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)中改变窗宽而保持中心 $c=\log8$，能否同时保持算术系数并使读数为零？在已配准的霍普夫标架中，比较从 $e_3$ 转到 $e_1$ 与再正交转到 $e_2$ 的两条路径。带标签的记忆直线 $\mathbb R e_1$ 在两端点的平方份额分别为 $1$、$0$。设单位终点 $v$ 的报告为 $(v_3,D_T(B)(v_1^2-v_2^2))$，两路共用孔径 $B$。用临界线定理 [@thm-ou-ch03-imported-rh]，按解析重数计入 $|\gamma|\le T$ 的正负零点纵标，取

$$
D_T(B)=\frac{3B}{4}\sum_{|\gamma|\le T}
m_\gamma\operatorname{sinc}^4(B\gamma/4)\cos(\gamma c),
$$

其中 $\operatorname{sinc}(x)=\sin(x)/x$，在零处取一。这是仪器预设的谱权和端点耦合。若以该非负谱权归一化抽样，可把条件均值为 $(v_1^2-v_2^2)\cos(\gamma c)$ 的符号报告取总体平均，再乘已知总权重。

令 $X$ 为四个独立均匀 $[-1/4,1/4]$ 变量之和，密度在零处为 $4/3$，方差为 $1/12$。将 $BX$ 的密度除以其峰值，得支撑于 $[-B,B]$、在原点等于一的偶核 $k_B$，其傅里叶变换为 $(3B/4)\operatorname{sinc}^4(Bt/4)$。对于 $0.1155\le B\le0.116$，$B<\log(9/8)<\log(8/7)$，因此平移并取偶扩展的检验核 $[k_B(u-c)+k_B(u+c)]/2$ 仅采到正频率的 $8=2^3$ 及其负频镜像，正负频率各给一半峰值，归一化后的算术项始终为 $-\log2/\sqrt8$。由[Weil 显式公式](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig)和背景核表达式，全谱读数为

$$
D_\infty(B)=\frac{3B}{4}\mathbb E[f(c+BX)]-\frac{\log2}{\sqrt8},
\quad f(u)=e^{u/2}-\sum_{m\ge1}e^{-(2m+1/2)u}.
$$

第一项来自极点与伽马背景。平移后的检验核在零频率处消失，故背景中没有常数项。对 $\log7<u<\log9$，有 $0<f''(u)<3/4$。这可由指数级数逐项微分并对尾项作几何求和得到。利用 $X$ 对称及方差，$f(c)\le\mathbb E f(c+BX)\le f(c)+B^2/32$，且 $0\le\mathbb E[X f'(c+BX)]\le B/16$，其中 $f(c)=\sqrt8-1/(63\sqrt8)$。由此全谱读数随孔径严格递增。

有限截止的效应可用[显式零点计数](https://doi.org/10.1016/j.jnt.2021.06.032)控制。取 $T_0=8192$，由每单位区间的计数界 $24\log(3+|u|)$ 对两侧尾和分组，并以积分控制单调尾项。对 $r=3,4$ 得

$$
\sum_{|\gamma|>T_0}m_\gamma|\gamma|^{-r}\le
48\left[\frac{\log(2T_0)}{T_0^r}
+\frac{\log(2T_0)/(r-1)+1/(r-1)^2}{T_0^{r-1}}\right].
$$

谱权的模至多 $192B^{-3}|\gamma|^{-4}$，其孔径导数的模至多 $576B^{-4}|\gamma|^{-4}+192B^{-3}|\gamma|^{-3}$。代入尾界，对背景中的指数矩以 $\mathbb E e^{aBX}=(\sinh(aB/4)/(aB/4))^4$ 的有理 Taylor 夹逼求值，可得对每个 $T\ge8192$，在整个孔径区间内 $|D_\infty-D_T|<0.00003642$、$1.66<D_T'(B)<2.58$，且 $D_T(0.1155)<-0.00046$、$D_T(0.116)>0.00051$，在 $0.1157$ 与 $0.1158$ 处仍异号。因而在该区间中存在唯一零孔径 $B_T\in(0.1157,0.1158)$。

两个端点报告分别为 $(0,D_T(B))$、$(0,-D_T(B))$，在 $B_T$ 恰相等，即使带标签记忆份额相差一。在上述区间内的其余孔径处，两个闭欧氏误差球在 $\eta<|D_T(B)|$ 时且仅在此时分离。对任意单位终点，若记 $a=v_1^2-v_2^2$，则记忆份额为 $(1-v_3^2+a)/2$。在已知的非零读数增益下，第二坐标的误差 $\eta$ 在反演 $a$ 时放大为至多 $\eta/|D_T(B)|$。另一个独立的精确盲点是 $v=(2/3,2/3,1/3)$ 与其绕第三轴转过直角后的端点，二者的 $v_3$ 相同，$a=0$，所以任何孔径都给出相同报告。这里的结论来自模型内的端点报告和显式公式的手工推导。[归零孔径、截尾界与有理区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290690592)

## 素数余量相同的延迟制备 {#ou-prime-matched-short-lag}

`MODEL / ARGUED` 用实际 $\zeta$ 零点的正负纵标并计重，沿用半宽 $\eta=1/20$ 的帐篷谱权 $H$。设延迟律 $\nu$ 支撑于 $[0,1]$，取 $\delta=1/1000$、$\widehat\nu(a)=\int e^{iav}\,d\nu(v)$，把 $H(\gamma)|\widehat\nu(\delta\gamma)|^2$ 归一化为抽样概率。两臂独立有放回抽取 $\Gamma_1,\Gamma_2$。每臂在相隔 $w$ 的两拍保留自己的纵标，以标定的速率取相位增量。各臂的加性时钟原点在各自的差分中消去。设 $S_\nu(w)$ 为未归一化加权余弦和，$Z_\nu=S_\nu(0)$。相对增量的余弦均值是 $P_\nu(w)=\mathbb E\cos(w(\Gamma_1-\Gamma_2))=[S_\nu(w)/Z_\nu]^2$。这里取的是独立抽样律的总体均值。[帐篷余量](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window) · [临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

取 $\nu$ 为均匀律，或取 $\nu_*=m(\delta_0+\delta_1+q(x)\,dx)$，其中 $\delta_j$ 为点质量、$m=(2+\int_0^1q)^{-1}$。令 $p(x)=1/[\pi(1+x^2)]$，由 $q(x)=p(x)+p(1-x)+\int_0^1p(x-y)q(y)\,dy$ 确定密度。积分算子在一致范数下是压缩，所得 $q$ 非负。取曝光 $s=\delta$，并记两次独立谱抽样的频差为 $X=|\Gamma_1-\Gamma_2|$。当 $\delta\downarrow0$ 时，$\nu_*$ 使拉普拉斯亏损比 $(1-\mathbb E e^{-sX})/s$ 展开中依赖延迟律的对数项系数取最小值。独立取 $V,V^\prime\sim\nu$、$d=|V-V^\prime|$，对数项中随延迟律变化的量为 $C_1(\nu)=\mathbb E[-\tfrac12\log(1+d^2)-d\arctan(1/d)]$，在 $d=0$ 取连续值。均匀律的 $|\widehat\nu(\delta\gamma)|\le2/(\delta|\gamma|)$ 给出频差二阶矩小于 $2^{30}$。对 $\nu_*$，两次延迟之差在零处有原子，使平均后的读数仍受到帐篷零点和的 $|w|\log|w|$ 尖点影响。记 $F$ 为未加延迟的余弦和，令 $K_w(t)=[2F(t)-F(t-w)-F(t+w)]/w^2$。尖点展开的余项满足 $\operatorname{Lip}(R')\le29/\eta$，对 $|t|\le\delta$、$0<w\le1/1000$ 给出 $\eta w K_w(t)\ge 2(\log(1/w)-5)(1-|t|/w)_+-3/2$。取 $t=\delta(V-V')$，两端原子保证帐篷项均值至少为 $2m^2$。归一化后的 $2(1-P_{\nu_*})/w^2=(1+S_{\nu_*}/Z_{\nu_*})\,\mathbb E K_w(t)/Z_{\nu_*}$，其中 $S_{\nu_*}$ 与 $P_{\nu_*}$ 均在 $w$ 取值。首对零点、$Z_{\nu_*}\le Z=F(0)<7$ 给出右端至少为 $0.09\,\mathbb E K_w(t)/Z^2$。于是差分随 $w\downarrow0$ 无界，而 $2(1-\cos wx)/w^2\le x^2$，故频差二阶矩发散。在 $w=2^{-40}$，这一差分大于 $1/(18w)$，因此 $P_{\rm unif}(w)-P_{\nu_*}(w)>w/40$。精确设定时距时，每路总体余弦的独立绝对误差小于 $w/80$ 仍可辨别两制备。[端点原子、局部余项和常数界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315209140)

尽管短时距可分，扣背景的三个未归一化素数余量却完全相同。取 $\alpha=(1+\sqrt5)/2$，在 $\log2$ 乘以 $22-13\alpha,13\alpha-20,2-\alpha$ 的三个时距测量。来自独立延迟 $V,V'\sim\nu$ 的平移 $\delta(V-V')$ 模长至多 $\delta$、均值为零。前两处在整个平移范围分别停在素数 $2$ 帐篷的两条仿射边上，第三处的窗不含素数幂。对窗和相应背景一同作平移平均，便得到与制备无关的三个余量。归一化后的余弦还包含制备各自的总质量 $Z_\nu$。

可将两制备分别配给实际弧体的直达弧与直角折路。在静态乘积时空中令光速为一，记两路长 $\ell_D<\ell_F$。给定共同到站时刻 $T>(\ell_D^2+\ell_F^2)/(2\ell_D)$，折路匀速的固有时是 $\sqrt{T^2-\ell_F^2}$。直路等待 $T-u$ 再匀速走 $u\in(\ell_D,T)$，固有时 $T-u+\sqrt{u^2-\ell_D^2}$ 可取同值。两路的终点 Hopf 值相同，沿共用法线与各自输运切向的平方份额可同取 $(9/25,16/25)$。短时距余弦辨别所配制备。若两路共用制备，余弦同读，共用有向切标架中的输运角差仍可分辨路径。[弧体测地线与终点输运](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

## 四个固定读数与连续的素数幂扫描 {#ou-four-point-prime-clock-scan}

`MODEL / ARGUED` 在宽度 $\eta=1/2$ 的全谱泊松读数 $F_\eta$ 中，取 $s>0$、$t=e^s$。直达路线增益为一，延迟路线取 $s+\log r$ 并乘 $g\sqrt r$，其中 $79/40\le r\le160/79$、$g>0$ 在扫描期间固定。每个通道以自己的总权重 $Z$ 归一化，按实际滞后与增益扣除解析背景。具体地，令 $f=ZF_\eta/(\eta\log 2)-U$，其中 $U''-U/4=-B/\log 2$，$B$ 是该通道的极点与伽马背景。两路可分别拟合 $e^{s/2},e^{-s/2}$ 两个边界项。对校正读数乘 $\sqrt t$ 后，边界项变成仿射函数。由显式公式和正向核 $2\sinh((s-\log m)/2)$，素数幂 $m=p^j$ 给出铰链 $c_m(t-m)_+$，其中 $c_m=\chi(p)^j\log p/(m\log 2)$。延迟路线把折点移到 $m/r$，斜率乘 $gr$。$\zeta$ 的欧拉系数取 $\chi(p)=1$，本原实非主狄利克雷通道采用自身的完备化背景及独立的临界线输入。[正滞后显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [狄利克雷临界线定理](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

在窗 $[15/4,21/4]$ 内，直达路线的折点只可能来自 $4,5$，延迟路线的折点只可能来自 $8,9$。取 $(a,u,v,w)=(15/4,39/10,5,21/4)$，对连续两组三点各取右割线斜率减左割线斜率。两项差分的共同核恰是仿射读数。对一个铰链，每项差分是三点外端之间的帐篷响应，在中点取一。记 $L=\log3/\log2$、$K=\log5/\log2$、$V=\chi(2)$、$H=\chi(3)^2$、$S=\chi(5)$、$b=9/r$。直接代入得到两路的差分向量分别为

$$
\begin{aligned}
p&=(5V^2/22,\ V^2/44+SK/5),\\
g(A,D)&=\frac{g}{v-u}\bigl(v(9V/8+LH)/b-(V+LH),\ (V+LH)-u(9V/8+LH)/b\bigr).
\end{aligned}
$$

当 $V=-1$，$A<0$，而 $p_1>0$。当 $V=0$，首坐标相等要求 $H=0$，第二坐标再要求 $S=0$。此时窗内所有铰链都消失，任意容许的 $r$ 和 $g>0$ 均给出重合。当 $V=1$，延迟向量的斜率 $D/A$ 随 $b$ 递增，$H=0$ 时介于 $0$ 与 $1/3$ 之间，$H=1$ 时介于 $1/3$ 与 $3/4$ 之间。直达向量的斜率随 $S=-1,0,1$ 分别为负、$1/10$、超过 $2$。因此这一支同读恰要求 $H=S=0$、$r=2$、$g=1$。两种同读情形的铰链在全窗也相同，故四个精确读数与连续扫描保留同样的重合。模 $105$ 的三个勒让德特征的乘积给出 $(V,H,S)=(1,0,0)$，在 $r=2,g=1$ 时，两路都是 $(t-4)_+/4$ 加仿射项。任取三个节点，若 $4$ 在两外端之间，只剩一个正差分，可移折点再调整正增益使它相同。若 $4$ 在外端或窗外，可把折点移到采样区间外的同侧，使差分同为零。这些三点同读均可取 $r\ne2$，所以在上述可调正增益与延迟的扫描模型中，统一保留全窗重合至少需要四个固定读数。

`ARGUED / NUM` 误差作用于乘 $\sqrt t$ 之前的四个校正值，各自绝对值至多 $\epsilon$。记两项差分在这组原坐标中的行向量为 $C_1,C_2$，令 $N_j=\|C_j\|_1$。对 $\zeta$，以 $k=D/A$ 消去延迟读数，两个无误差读数类的距离为 $(p_2-kp_1)/(N_2+kN_1)$，可由四个交替符号的误差达到。距离随 $k$ 减小而增大，最小值在 $b=360/79$ 取得。在 $r=79/40$ 取 $k_*=D/A$，锐半径为 $(1/44+K/5-5k_*/22)/(2(N_2+k_*N_1))$。用有理数包住四个平方根与两个对数比，可将它夹在 $0.0039122057583492$ 与 $0.0039122057583493$ 之间。达到该半径时两类可共同报告中点。模 $33$ 的两个勒让德特征的乘积给出 $(1,0,-1)$，直达第二差分为负，延迟第二差分随 $g>0$ 为正。距离的下确界 $-p_2/N_2$ 只在 $g$ 趋于零时逼近，故锐半径 $(K/5-1/44)/(2N_2)$ 处仍可分离。用同一组包围得其值严格介于 $0.0100662765096633$ 与 $0.0100662765096634$ 之间。这些锐半径针对指定四点，且比较的是有界读数误差下的全扫描模型。[四点分类、三点反例与误差证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292673738)

<a id="reunion-readout-two-delay-prime-noncancellation"></a>

**在内部素数幂交点，未平移的两个贡献能否严格抵消？** `ARGUED` 对共享、宽度为一的谱律和非平行转轴，在[四角混合读数](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals)中令 $u=\log n$、$|v|=\log m$，其中 $n=p^a$、$m=q^b$ 都为素数幂。因 $s,t>0$ 有 $u>|v|$，故 $n>m$。两个原子强度必不相等。若 $p=q$，这是因为 $\log p/\sqrt{p^a}$ 随 $a$ 严格递减。若底数是不同的素数，强度相等将给出 $\alpha=\log p/\log q=\sqrt{p^a/q^b}$。由整数唯一分解，对数之比为无理数，而右侧的平方根又将使它成为代数数。由 Gelfond–Schneider 定理，$q^\alpha$ 应为超越数，但按定义 $q^\alpha=p$。因此，在每个这样的交点，有符号总体极限 $J(u)-J(v)$ 均非零。[Schneider，幂的超越性](https://doi.org/10.1515/crll.1935.172.65)

这种严格区分没有统一的正间隔。取 $n=2^{a+1}$、$m=2^a$，极限为 $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$，随 $a$ 增大而趋于零。若候选素数幂有上界，则可对候选对的有限差值列表逐步细化对数与平方根区间，对每一对都能得到正的分离度。实际四角测量还需将有限步长及概率估计的误差计入。

<a id="reunion-readout-two-delay-neighbor-prime-resolution"></a>

**只测有限零点目录时，两个已知素数幂位置可以靠多近？** `ARGUED` 使用四角读数 $B_h$，取 $K=\sin^2\beta>0$，两段共享同一个带符号零点，宽度为一的配对权重为 $2/(1+\gamma^2)$。固定截至高度 $H$ 的前缀，记其质量为 $Z_H$，归一化余弦均值为 $M_H$，从同一目录校准 $Z_H$ 及中心差 $M_H(u)-M_H(v)$。令 $u=s+t$、$v=s-t>h>0$ 且 $u-v>h$，使四个角处的实际延迟均为正。定义
$$
 W_h(y)=\sinh\big((h-|y|)_+\big),\qquad
 I_h(x)=\int_{-h}^h W_h(y)\left(2\cosh((x+y)/2)-\frac{e^{-(x+y)/2}}{1-e^{-2(x+y)}}\right)\,dy.
$$
校正后的读数为
$$
 T_H(u,v)=
 \frac{Z_H\{4B_h/K-2(\cosh h-1)(M_H(u)-M_H(v))\}+I_h(u)-I_h(v)}{\sinh h}.
$$
由[@thm-ou-ch03-imported-rh]，每个非平凡零点均在临界线上。按重数取全部带符号纵坐标，用 $W_h$ 对显式公式积分可得 $T_\infty=\sum_{m\ge2}a_m[W_h(\log m-u)-W_h(\log m-v)]/\sinh h$，其中 $a_m=\Lambda(m)/\sqrt m$。因此在有限窗宽下已经消去无穷处的背景。若遗漏质量的上界为 $U_H\ge Z-Z_H$，则
$$
 |T_H-T_\infty|\le\frac{4(1+\cosh h)U_H}{\sinh h}.
$$
因为在两个对角中心各有权重 $1,-2\cosh h,1$，而遗漏部分的每个未归一化余弦和的绝对值至多为 $U_H$。使用未归一化的和，无须假定遗漏纵坐标的相位均值。[四角校准读数](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals) · [有限窗宽的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

选取 $v$ 时要求整个参考区间 $[v-h,v+h]$ 不含任何素数幂的对数。将两个测量中心设在相距 $d>0$ 的 $x_1=\log n_1$ 和 $x_2=\log n_2$，并要求两窗的并集中仅有这两个候选位置。全谱读数为 $a_1+\rho a_2,\rho a_1+a_2$，其中 $a_i=a_{n_i}$、$\rho=W_h(d)/\sinh h$。相应逆矩阵的最大绝对行和为 $1/(1-\rho)$。若每个原始 Bell 概率的绝对误差至多为 $\epsilon$，四个角各测四项概率，给每个校正读数带来的误差至多为 $64Z_H\epsilon/(K\sinh h)$。当延迟、中心差和背景积分均精确校准时，反推出的每个强度的误差至多为
$$
 E=\frac{4(1+\cosh h)U_H+64Z_H\epsilon/K}{\sinh h\,(1-\rho)}.
$$
若两个校正读数还有独立标定的误差界，应在乘以逆矩阵的最大绝对行和之前计入。要在已知位置区别零强度与至少为 $a_{\min}$ 的强度，$2E<a_{\min}$ 足够。当 $0<d<h$ 时，分母为 $\sinh h-\sinh(h-d)$，固定 $h$ 并令 $d\downarrow0$，它渐近于 $d\cosh h$。由此可计算两窗重叠时的精度损失。

<a id="reunion-readout-two-delay-primes-thirty-one-thirty-two"></a>

**有限零点目录能否分开相邻的 $31$ 与 $32=2^5$？** `CERT` 在[双窗估计](#reunion-readout-two-delay-neighbor-prime-resolution)中取两轴正交、参考 $v=0.5$、半窗宽 $h=0.05$，测量中心为 $x_1=\log31$、$x_2=\log32$，每个原始 Bell 概率的绝对误差至多为 $10^{-5}$。由于 $\log(32/31)<h$，两窗重叠。并集外相邻的素数幂为 $29$ 与 $37$，参考区间内无原子。此时 $0.36489<\rho<0.36490$，每个窗口所含另一个原子的贡献都超过该原子强度的三分之一。由 [@thm-ou-ch03-imported-rh]，每个非平凡零点的实部均为 1/2。显式公式及尾项比较使用按重数计的实际带符号纵坐标，数值包围取自零点表，总质量上界另行给出。全谱中的两个强度分别为 $\log31/\sqrt{31}>0.61676$、$\log2/\sqrt{32}>0.12253$。

| 保留的正纵坐标数，配入各自的共轭项 | 遗漏质量上界 | 每个反推强度的误差界 $E$ |
|---:|---:|---:|
| $10142$ | $0.000270596$ | $0.06911$ |
| $100000$ | $0.000048200$ | $0.01308$ |

给表列纵坐标各取半径 $3\cdot10^{-9}$ 的区间，向外舍入求配对权重和，并取 $U_H=0.04614-\inf Z_H$。两次截断的最后一个正纵坐标分别约为 $9998.85$、$74920.83$。直接核验有限目录的预测时，令 $C_H(x)=2\sum_{\gamma>0}^{H}w_\gamma(\cos(h\gamma)-\cosh h)\cos(x\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$。在每个中心计算 $(C_H(x)-C_H(v)+I_h(x)-I_h(v))/\sinh h$，再对二阶矩阵求逆。为包住各背景积分，将 $[-h,h]$ 等分为 512 个闭区间，在每段求被积函数的区间包络，乘以段宽后相加。取前 $100000$ 对时，两个无噪声反推强度分别落在 $(0.61462,0.61868)$ 与 $(0.12051,0.12459)$。对实测 $B_i$，取矩阵 $A$ 的对角元为一、非对角元为 $\rho$。记 $F_i=\sum_{0<\gamma\le H}w_\gamma\cos(x_i\gamma)$，将 $x_i$ 换为 $v$ 得到 $F_v$。对偏移向量 $A^{-1}(I_h(x_i)-I_h(v)-2(\cosh h-1)(F_i-F_v))_i/\sinh h$ 的各分量取区间中点校准，同一套 512 格计算给出的各半径均小于 $0.002034$。对实测项 $4Z_H A^{-1}(B_i)_i/\sinh h$ 取 $Z_H$ 的区间中点。因 $|B_i|\le4+16\epsilon$，该步增加的标定误差小于 $4.4\cdot10^{-9}$。与 $E$ 合计后的不确定度小于 $0.0152$。在此两位置的校准响应模型内，阈值 $0.061$ 可以分开零强度和上述任一强度。[Odlyzko 零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [全泊松谱质量上界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="ou-two-wilson-prime-bandwidth"></a>

**扩大窗口时，素数 19 怎样打开第二个读数方向？** `ARGUED` 在十九点贝伦德球壳上，取平方半径 $867$，记 $\theta_d=\arccos(1-d/1734)$、$a=\theta_{724}-\theta_{244}$、$b=\theta_{804}-\theta_{244}$，以及 $s=3822025/12563572$。令 $A=\sin^2(at)$、$D=\sin^2(bt)$、$E=sAD$。两条原始 Wilson 环 $[U,V]$ 与 $[U,[U,V]^{-1}]$ 的单位刚度半迹亏量分别为 $F_{12}=2E$ 和 $F_{15}=8E(A-E)$。用同一个窗观测这两项，各自乘上载波 $\cos(t\log m)$，其中 $m=16,17,18$。取

$$
h_B(t)=\frac{3B}{8\pi}\left(\frac{\sin(Bt/4)}{Bt/4}\right)^4,\qquad
H_{jm}(t)=h_B(t)F_j(t)\cos(t\log m).
$$

正弦比在零点取 $1$。傅里叶核用 $e^{-it\xi}$，所以 $B$ 是角频率半宽，$\xi$ 以每单位 $t$ 的弧度计。若用 $e^{-2\pi itx}$，半宽就是 $B/(2\pi)$。窗的变换 $W_B=\widehat h_B$ 是四个等宽均匀密度卷积后归一到 $W_B(0)=1$ 的三次样条，支集为 $[-B,B]$。它在带内为正，在带边为零，并在 $B/2\le|\xi|\le B$ 上等于 $2(1-|\xi|/B)^3$。

对每个 $H=H_{jm}$，记 $Z(H)=\sum_\rho H((\rho-\tfrac12)/i)$。Guinand–Weil 显式公式给出

$$
\begin{aligned}
M_{jm}(B)&=2\pi\sqrt m\,[P(H)+\mathcal A(H)-Z(H)]\\
&=\sqrt m\sum_{q=p^k}\frac{\log p}{\sqrt q}
             [\widehat H(\log q)+\widehat H(-\log q)],\\
P(H)&=H(i/2)+H(-i/2),\\
\mathcal A(H)&=\frac{1}{2\pi}\int_{\mathbb R} H(t)
  \left(\Re\frac{\Gamma'}{\Gamma}(\tfrac14+it/2)-\log\pi\right)\,dt .
\end{aligned}
$$

$P$ 是极点项，$\mathcal A$ 是伽马因子项，包含 $\pi$ 的归一化。$Z$ 按重数遍历全体非平凡零点。$H$ 在固定水平条带内以 $O((1+|\Re t|)^{-4})$ 衰减，配合 $N(T)=O(T\log T)$ 给出绝对收敛。公式在复零点坐标上无条件成立。应用 [@thm-ou-ch03-imported-rh] 后，$\rho=\tfrac12+i\gamma$，这才把 $Z$ 写成真实正纵坐标上的 $2\sum_{\gamma>0}H(\gamma)$。素数侧则因 $\widehat H$ 的支集紧致而是有限和。

矩阵每列是在一个载频上得到的两环校正读数。把带宽作为连续参数，秩记的是三个向量张成了几个独立方向。展开两环后，每列有 $25$ 个可能的频带中心 $\log m+2(ua+vb)$，其中 $|u|,|v|\le2$，并计入余弦载波给出的镜像。直到第一个非中心接触前，仅有载频处的 $16=2^4$ 和 $17$ 有权，故三列是 $(c\log 2,c\log 17,0)$，其中 $c$ 是两环的常数傅里叶系数向量。第一个额外接触是第 $17$ 列的 $(-1,1)$ 模式碰到 $\log19$。该模式中心 $\log17+2(b-a)$ 大于 $\log19$，接触在

$$
B_1=2(b-a)-\log(19/17)\in[0.000127578090,\ 0.000127578091]
$$

发生。恰好接触时 $W_{B_1}(B_1)=0$，因此 $0<B\le B_1$ 时秩为一。刚越过 $B_1$，这一原子的系数向量 $v=(s/8,s(1-s)/2)^{\mathsf T}$ 满足 $\det(c,v)=s^2(4-7s)/64>0$。列 $16,17$ 的行列式在 $B_1<B\le2B_1$ 上是 $(1-B_1/B)^3$ 的严格正倍数。精确有理与 Arb 区间证书排除了其他更早的原子或镜像。再往后，$41$、$541$、$607$ 依次进入，$41$ 的权重转正后列 $16,18$ 的行列式始终为负。因此在整个 $B_1<B\le1/512$ 上秩为二，矩阵各项在接触处仍连续。

这个突变指出了连续素数主项会抹去的结构。对一个绝对中心为 $f>B$ 的频带，记 $\Psi(x)=\sum_{q\le x}\Lambda(q)$，其中 $\Lambda(p^k)=\log p$，其余整数权重为零。用 $dx$ 代替 $d\Psi(x)$ 时，原读数减去平滑读数恰为线性泛函 $\int_1^\infty x^{-1/2}W_B(\log x-f)\,d(\Psi(x)-x)$。平滑项在整个带内贡献质量，离散测度则在碰到素数幂后才开始给该原子加权。连续观测半宽 $B$ 时，第 $16,17$ 列子式乘以 $B^3$ 后，三阶导数在 $B_1$ 处跳跃。首带证书排除了同距离及半距离处的其他原子，故将跳跃除以已知因子即可读出素数 $19$ 的权重 $\log(19)/\sqrt{19}$。局部可积密度的相应三阶导数连续。只取指定的四点或五点样本时，若固定第 $16$ 列且不限制比较读数的导数，正光滑密度可以精确复现样本。 这里的秩属于完整的校正读数。若用平滑零点网格逐点线性近似，还要计入网格背景与泰勒余项。[原始环、显式公式与书面推导](https://github.com/the-omega-institute/trureturing-experiments/blob/8b3f0ebe09d665fafe6e0cea43c0bf418d35c50b/experiments/ch39-omega-research/replay/ch39-two-wilson-prime-bandwidth.md) · [固定复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/757457c599b0a4725955d6bb06cbae95f526b45e/experiments/ch39-omega-research/replay/ch39-two-wilson-prime-bandwidth.py) · [带宽反演的书面推导与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ab9ce1fb5ab1465922bf905e537b5f092c0acb4e/experiments/ch39-omega-research/replay/ch39-two-wilson-bandwidth-inverse.md)

若加权子式中的背景是带宽 $B$ 的三次以下多项式，五次读数应取在哪里？在以 $B_1$ 为中心、半径为 $R$ 的区间内，令 $x=(B-B_1)/R$，并取 $R$ 使整个区间处于首个原子的外侧样条段。加权子式的信号形如 $\alpha R^3\max(x,0)^3$，其中 $\alpha>0$。在 $x=-1,-2/3,0,2/3,1$ 取样，按 $(4,-9,10,-9,4)/36$ 加权就能消去三次背景。信号与三次多项式在这五点上的最小最大绝对误差为 $\alpha R^3/27$，已经达到观测整个区间所能取得的分离度。[最佳取样位置的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/96d2db6c20f2117f27b65e85d450d6de5aec7f39/experiments/ch39-omega-research/replay/ch39-prime19-optimal-bandwidths.md)

<a id="reunion-readout-four-head-prime-shares"></a>

**共同窗均值能否校准四个探头的权重？** `MODEL` 四个探头共用几何标定，把两个素数的份额之和固定为一。几何参考窗保持原权。另取留出的 $3^2$，用 $K_w(u)=(1-(u/w)^2)^6$（$|u|<w$，窗外为零）作两个窗，窗心为 $\log 9$ 和 $\log 9+w/4$，其中 $w=1/16$。对原测度 $\mu=\sum_{n\ge2}\Lambda(n)n^{-1/2}\delta_{\log n}$，两窗之差只含一个原子，响应为 $R=(\log 3/3)[1-(15/16)^6]$。用 [@thm-ou-ch03-imported-rh] 把显式公式的非平凡零点项写成按重数求和的傅里叶项。原子值也可直接在素数侧求出。设第 $j$ 个探头给素数 $3$ 的份额为 $1/2+b_j/4096$，其中 $|b_j|\le1$、$\sum_j b_j=0$。令 $B=R/4096$，则各头报告 $x_j=R/2+Bb_j$，均值固定为 $R/2$。

`ARGUED` 四个报告到共同读数的最大范数距离是 $D=(\max_j x_j-\min_j x_j)/2$。只读均值时，$D$ 可以取遍 $[0,B]$。即使加一次固定线性汇总，零和份额空间上仍有不可见的非零方向。若改报六个两两绝对差的总和 $S$，按大小排好读数并记相邻间距为 $g_1,g_2,g_3$，便有 $S=6D+g_2$。因此已知精确 $S$ 后，$D$ 的相容区间是 $[S/8,\min(S/6,B)]$，区间中每个值都可由关于均值对称的四个报告实现。

若所报总和有至多 $B/64$ 的绝对误差，取相容区间的中点，最坏误差恰为 $65B/512$。最大宽度出现在报告 $6B-B/64$ 时，此时允许 $D=B$ 或 $D=191B/256$。等权时 $S=0$，故当 $D>B/192$ 时，任何允许的报告都能与等权分开。等号处两个报告区间可以接触。这里改变的是各头对同一算术窗的份额，几何校准仍相同。共同联络是否会限制这些独立份额，需要独立的物理标定。[四头窗模型、锐界与取等构造](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7365912115)

<a id="reunion-readout-two-delay-common-reference-height"></a>

**两窗共用同一参考，所需的截断高度可以降低多少？** `ARGUED` 两个[重叠窗口](#reunion-readout-two-delay-neighbor-prime-resolution)均减去同一参考 $v$。将两个中心及参考处的遗漏谱贡献分别记为 $e_1,e_2,e_v$，三者绝对值均至多为 $C=2(1+\cosh h)U_H/\sinh h$。第一项反推强度的尾误差为 $(e_1-\rho e_2-(1-\rho)e_v)/(1-\rho^2)$，另一项交换中心下标。分子中三个系数的绝对值之和为二。各次原始概率测量仍按原误差计，每个强度便有较紧的界
$$
 E_{\rm ref}=\frac{4(1+\cosh h)U_H}{\sinh h(1-\rho^2)}
             +\frac{64Z_H\epsilon}{K\sinh h(1-\rho)}.
$$
保留同一参考误差在两式中的共同性，尾项即为将两次参考相减视为可分别变化时的 $1/(1+\rho)$ 倍。

`CERT` 采用 [$31$ 与 $32$ 的设置](#reunion-readout-two-delay-primes-thirty-one-thirty-two)，取 $U_H=0.04614-Z_H$。代入后，上式为 $Z_H$ 的负斜率仿射函数，故随 $Z_H$ 严格递减。给表列纵坐标各取半径 $3\cdot10^{-9}$ 的区间，前 $7877$、$7878$ 对所得的界分别介于 $(0.06126878,0.06126880)$、$(0.06126307,0.06126309)$，而较小强度的一半为 $\log2/(2\sqrt{32})\in(0.06126613,0.06126614)$。因此当背景与中心量精确标定时，$7878$ 对是首次满足此充分不等式的前缀，末个正纵坐标约为 $8041.48509$。此时余量约为 $0.000003$。取前 $10142$ 对，界降到 $0.050880$ 以下，每个强度再计入 $0.01038$ 的标定误差仍低于较小强度的一半。上述比较使用相同的两个候选位置和相同的四角窗口。

## 一个素数通道误报时的谱辨识 {#ou-cubic-prime-channel-fault}

`MODEL` [等时腰球路线](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)的两条到达线互相垂直，无序平方份额给出同一个 $e^{4i\phi}$。实验为两路分别制备 $\zeta^2$ 与 $D_\chi=L(s,\chi)L(s,\overline\chi)$ 的零点谱，其中 $\chi$ 是素数导子 $q\le39\,199$ 的本原三阶特征。在 $p\le31$ 的素数通道上保留标签及谱和的正负。由于 $\log(32/31)>\eta+d$，这些通道即便移到允许时偏的边界，支集仍能隔离 $\log p$。每项谱和只除以已知尺度 $v_p=\log p/\sqrt p$。每个候选在各通道共用一个增益 $a\ge a_0>0$ 和一个时偏 $|\delta|\le d=1/4096$。每个候选容许一处任意误报，其他读数的绝对误差至多为 $\varepsilon$。

`ARGUED` 取支集在 $[-\eta,\eta]$ 上的偶光滑函数 $0\le b\le1$，其中 $\eta=1/1024$，且 $b$ 在 $[-\eta/2,\eta/2]$ 上恒为一。把两份 $b$ 移到 $\pm(\log p+\delta)$，施加 $1/4-\partial_u^2$ 后取傅里叶变换作为谱权重。该算子消去极点项，支集在正半轴只罩住整数对数 $\log p$。按重数对全部带符号的非平凡零点纵坐标求和，得到带增益的预测 $a[U_p(\delta)-c(p)/2]$，其中 $U_p(\delta)=4v_p^{-1}\int b(x)(A''-A/4)(\log p+\delta+x)\,dx$ 是两路共用的伽马项。这里的标量核为 $A(u)=e^{-u/2}/(1-e^{-2u})$，$u>0$。$\zeta^2$ 的素数系数为 $2$。对 $D_\chi$，模 $q$ 的非零立方剩余取 $2$，其余单位取 $-1$，$p=q$ 取 $0$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [本原狄利克雷临界线定理](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/D5/S3/Zeros/GRH.lean#L26)

`CERT` 逐一核算这 $2055$ 个导子。导子 $20\,809$ 在 $31$ 以内仅在 $2,7,31$ 处给出不同系数。只读到 $29$ 时，两候选可各用一次误报掩盖一处差异。读到 $31$ 时，在其下及其本身的全部素数中，恰有三组最少读数的选择，各含十个素数，分别删去 $5$、$17$ 或 $29$。三组对每个导子都保留至少三个 $p\ne q$ 且 $p$ 为模 $q$ 的三次非剩余的通道，其中至少一个通道在两个候选下均正常。

`ARGUED` 伽马项满足 $0<U_p<1/20$，其振幅 $w_p=U_p(-d)-U_p(d)$ 满足 $0<w_p\le w_2<1/8000$。在上述共同正常的通道，两路预测异号。两候选共用时偏时，最小共报误差半径为 $3a_0/4$。若各自拟合时偏，则为 $a_0(3/4-w_2/2)>11999a_0/16000$。在导子 $20\,809$ 处，让两候选分别把 $7$ 与 $31$ 视为误报，均取增益 $a_0$，并分别取相同的时偏或取 $-d$ 与 $d$。在双方均正常的通道取中点，其余通道采用正常一方的预测，误差恰在素数 $2$ 达到锐界。这是对全谱读数的算例，有限高度截断需要另行估计误差。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369668139)

<a id="ou-signed-prime-square-flat-top"></a>

**先由素数平方辨认路线。**

`MODEL / ARGUED` 在单位四元数的圆度量下，一段路线从 $1$ 沿 $j$ 到 $q_1=(3+j)/\sqrt{10}$，两段路线从该处沿与入射切向 $jq_1$ 正交的 $kq_1$ 再走 $\pi/4$，到达 $q_2=(1+k)q_1/\sqrt2$。两终点的 Hopf 向量 $q_i k\bar q_i$ 分别为 $(3/5,0,4/5)$ 和 $(0,3/5,4/5)$，轴向投影均为 $(4/5)e_3$。两路可共用经典 RH 下的带符号 $\zeta$ 零点参照。另由仪器分别为两路制备 $L(s,\chi_6)L(s,\chi_{30})$ 及共轭特征的乘积。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

令 $\omega=e^{2\pi i/96}$，以模 $97$ 单位群生成元 $5$ 定义 $\chi_r(5)=\omega^r$。所用特征都是非主本原偶特征。共轭把辅助零点 $\beta+i\gamma$ 送到 $\beta-i\gamma$，因此按 $(|\gamma|,(\beta-1/2)^2)$ 折叠并计重数时，两份记录完全相同。记 $A(p^k)=\chi_6(p)^k+\chi_{30}(p)^k$。在 $2=5^{34}$ 和 $3=5^{70}$（模 $97$）处两项相消。到 $4=2^2$ 时，两个平方项均为 $i$。两种制备的系数首次在 $4$ 分开，分别为 $2i,-2i$，而首次分开的普通素数是 $5$。单特征制备若在 $p$ 上同值，在 $p^2$ 上也同值。

令 $K$ 为 $[-7/64,7/64]$ 的示性函数与三个均匀概率密度的卷积，每个密度支撑于 $[-5/192,5/192]$。$K$ 在 $[-1/32,1/32]$ 上恒为一，在 $[-3/16,3/16]$ 外为零。以实际窗心 $c=\log4+D$ 构造奇测试 $F_D(u)=K(u-c)-K(u+c)$。当 $|D|\le1/32$ 时，$F_D(\log4)=1$，正半轴的支集在 $\log4\pm7/32$ 内，严格落在 $\log3$ 与 $\log5$ 之间。

对辅助零点使用完整临界带，保留 $\gamma$ 的符号及 $d=(\beta-1/2)^2$。在约定 $h_D(z)=\int F_D(u)e^{izu}\,du$ 下，$z=(\rho-1/2)/i$ 的虚部符号在 $\Im h_D(z)=\int F_D(u)\sin(\gamma u)\cosh(u\sqrt d)\,du$ 中消去。Guinand–Weil 公式的导子和伽马项对该奇测试消失。两个素数项合起来在 $4$ 处给出 $-(\log2)/2$ 乘以 $A(4)-\overline{A(4)}$，故两路的虚部迹分别为 $-2\log2$ 和 $+2\log2$。

将总体平均迹除以 $2\log2$ 得 $x$，两段路线的比例为 $(1+x)/2$。读数在每个允许的实际窗心上都恒定，所以 $D$ 可以与路线任意相关。用完整且精确的 $|\gamma|\le1024$ 目录（含重数及精确的截高归属）代替全谱时，变换的四阶衰减与逐单位高度的零点计数界给出比例误差至多 $729/51200$。若所报的总体平均迹另有绝对误差 $\eta$，比例误差再计 $\eta/(4\log2)$。由有限样本估计均值时，抽样误差须由相应的抽样律给出。[显式公式、截尾界与系数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289363062)

<a id="ou-prime-mixture-uncertain-phase-optimum"></a>

`MODEL` 只保留幅值的探测器也可采用同一误报规则。在带标签的素数 $2,7,11$ 处比较模 $13$ 的七个共轭类，以 $\chi_j(2)=e^{2\pi i j/12}$ 编号，$0\le j\le6$。$j=0$ 用 $\zeta^2$ 制备，其余各类用 $D_{\chi_j}$。用经典 RH 将 $\zeta$ 的非平凡零点置于临界线，另用本原狄利克雷临界线定理处理 $D_{\chi_j}$。精确对准窗心，在完备显式公式中消去极点项与伽马项，再将对全部带符号零点纵坐标按重数求得的傅里叶和除以 $-2\log p/p^{k/2}$，得到 $c_k=\chi_j(p)^k+\overline{\chi_j(p)^k}$，其中 $\zeta^2$ 取 $c_k=2$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [本原狄利克雷临界线定理](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive)

每个素数处用同一个增益 $a_p\ge G_0>0$，预测四个幅值
$$
R_p=a_p\left(|c_1|,\ |c_2|,\ |c_3|,\ \left|e^{i\theta}\frac{c_1}{2}+\frac{49c_2+c_4}{100}\right|\right).
$$
增益可随素数和拟合改变。相对相位满足 $\cos\theta\ge1/2$。每个拟合可替换一整组素数读数。其余各组的每个输出幅值与预测相差至多 $E$，误差限在混合之后施加。

`ARGUED` 取相同增益时，前三个幅值无法区分 $(0,6)$、$(1,5)$ 和 $(2,4)$ 这三对。在三个素数的每一处，加入混合读数后，这三对在最大范数下的最小组间距分别约为 $0.48803G_0$、$0.29995G_0$ 和 $0.29282G_0$。其余各对的间距至少为 $2G_0/3$。两个拟合的误报合起来仍会留下一组双方均正常的读数。因此，当 $E<eG_0$，其中 $e=(\sqrt3-1)/5$，七个类均可区分。对 $(2,4)$，第三个幅值为 $2$，所以组间距为 $DG_0$ 时，两个增益相差至多 $DG_0/2$。再看第四个读数可得 $D\ge(\sqrt3-1)/2-D/4$，即精确下界 $2e$。

在锐界处取共同相位 $\cos\theta=1/2$。$\chi_2,\chi_4$ 的混合幅值在乘增益前分别为 $1/2,\sqrt3/2$。在三个素数处，两候选分别取增益 $(1+e)G_0,G_0$。这样第三、第四个读数的绝对差均为 $2eG_0$，逐项取中点便得到两种制备都能给出的报告。若实验室为两条腰球路线制备不同的谱类，低于锐界时，新增测量可在共同角平分方向上区分它们。此处的幅值也取自全谱和。若只读到有限高度，阈值计算还须计入截断误差。[相位界、共报中点与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7383491736)
