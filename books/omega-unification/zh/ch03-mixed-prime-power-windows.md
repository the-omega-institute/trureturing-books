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

取 $n=2^{a+1}$、$m=2^a$，极限为 $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$，随 $a$ 增大而趋于零。候选素数幂有上界时，最小分离度为正，可用逐步细化的对数和平方根区间给它定界。实际四角测量还需将有限步长及概率估计的误差计入。

**保留素数幂的原幅度时，该选哪些比较？** `MODEL / CERT` 由经典 RH，$\zeta$ 的非平凡零点都可写为 $1/2+i\gamma$。此处只用首两枚正纵标 $\gamma_1,\gamma_2$。在地址 $n=p^k\le13$，取单独提取的素数幂系数 $a_n=\log p/\sqrt n$ 作为精确幅度。制备 $u_n=a_n\chi(n)^f e^{i(\phi+\gamma_j\log n)}$，其中 $\chi$ 是模 $19$ 的二次特征，$f=0$ 对应 $\zeta$ 系数，$f=1$ 对应特征系数。两族使用同一 $\zeta$ 时钟，每次制备的各地址共用任意初相 $\phi$。[经典 RH 冻结定理](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [首两枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [三角窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)

对每个有标签的地址对 $m<n$，将两项输入相干叠加，分别记录两个有标签设置的总功率 $|u_m+u_n|^2$ 和 $|u_m+i u_n|^2$。干涉项的增益为 $2a_ma_n$，均衡幅度会按不同倍数改变各对的误差预算。这里每项正常的原始功率的绝对误差至多为 $\epsilon$。每种拟合可忽略涉及一个底素数或其任一幂的全部比较，两种拟合可选不同素数。

删去两种拟合各自选中的素数后，比较两个候选标签在剩余读数上的预测。最大绝对差的一半就是使两种拟合相容所需的误差。在全部可用的地址对中，删去 $3$ 和 $7$ 后，两个 $\zeta$ 纵标的最大半差出现在 $(11,13)$ 的第二个设置。其值 $R$ 介于 $0.547934$ 与 $0.547935$ 之间。对每种允许的删除方式和每对标签都保证半差至少为 $R$ 的最短列表唯一，为 $(2,5),(2,7),(3,5),(3,7),(11,13)$。当 $\epsilon<R$ 时，四种标签可区分。在 $R$ 处，两种拟合可与同一份报告相容。

只做三次比较时，$(2,7),(3,5),(11,13)$ 达到纯素数方案的最优值，约为 $0.154259$。把 $(3,5)$ 换成 $(3,9)$，便达到允许素数幂后的最优值，约为 $0.248862$。删去 $2$ 和 $11$ 后，两张列表都只剩中间一对。采用 $9$ 同时改变了这对读数的相位差和幅度。[功率半差与区间穷举核对](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364496604)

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

## 素数窗读数的标签擦除 {#ou-erased-prime-window-labels}

**两组无序素数读数对（`MODEL / ARGUED`）。** 以 [@thm-ou-ch03-imported-rh] 的经典 RH 为输入，保留 $|\gamma|\le3600$ 的全部带符号纵坐标并计重。本例用平滑帐篷窗权重 $H_*(\gamma)=\tfrac1{16}\operatorname{sinc}^2(\gamma/32)\operatorname{sinc}^8(\gamma/1280)$，原始读数为 $S_*(t)=\sum_{|\gamma|\le3600}H_*(\gamma)\cos(t\gamma)$。每条路线的装置把登记进度 $u\in[0,1]$ 编入延迟 $t_\pm=\log p+\delta\pm(1/64+u/32)$，其中 $|\delta|\le1/128$，且素数 $p=2,3$ 共用同一偏移。保留素数标签与绝对增益，但丢失各对读数内部的曝光次序。两个背景经归一化后的斜率不同，因而在下述读数误差内可排除两对读数同时反序的歧义。在圆球腰面上取端点 $\cos(\pi/8)e_j+\sin(\pi/8)e_3$（$j=1,2$），比较经过 $e_3$ 的一次转向路线与经过 $e_1,e_2$ 的两次转向路线，两路总弧角均为 $3\pi/4$。两路以相同的恒定亚光速行进。另用缓冲登记时钟，令两路在时刻 $5/12$ 的进度依次为 $7/18,5/18$。若八项读数的逐项绝对误差至多为 $1/13000$，所有相容拟合的进度差与 $1/9$ 相差至多 $16/11375$。若另由装置把进度编为角度 $(o+u)/2$ 的直线且共用原点 $o$，并以第一条直线作为记忆窗，则该时刻的真实记忆窗外份额为 $\sin^2(1/18)$。若允许各素数独立拟合偏移，进度 $1/2$ 和 $1/2+1/156250$ 可给出完全相同的无序读数对。 [条件推导与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359186266)

**擦去差值标签的四次读数。** `MODEL` 取外腿角为 $\pi/8$ 的反射等时腰部路线，把秩一窗口对准一转路线的抵达切线。一转与两转的带标签份额 $\kappa$ 分别为 $1$ 与 $0$。先用该份额设定延迟，再擦去差值的标签。置 $\eta=1/20$，用谱权重 $H_*(y)=\eta\operatorname{sinc}^2(\eta y/2)\operatorname{sinc}^6(y/1600)$，其中 $\operatorname{sinc}(z)=\sin z/z$、$\operatorname{sinc}(0)=1$，取 $T=2^{22}$，对带符号的零点纵标按重数求和，记 $S_{*,T}(t)=\sum_{|\gamma|\le T}H_*(\gamma)\cos(t\gamma)$。在 $j=0,1,2,3$ 读取 $Y_j=u+vj+G S_{*,T}(t_j)+e_j$，其中 $t_j=\log4+\eta(1-\kappa)+\delta-\eta/2+(j-3/2)9/160$，共用时偏满足 $|\delta|\le1/200$，增益满足 $G\ge g_{\min}>0$，读数误差满足 $|e_j|\le\varepsilon$。从两个内点读数中分别减去端点连线在该处的值，再按从小到大报告两项差值的绝对值。两路即使分别拟合漂移，$u+vj$ 也会被消去。[反射腰部路线](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles) · [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED / CERT` 只取 $\log4$ 的素数幂项时，$\delta=0$ 处的两项内点读数恰好互换，共用增益时，无噪声的排序结果相同。完整公式的背景曲率随四档延迟递增。计入截断尾项后，若共用增益，两路首次可能给出相同报告时，单次原始读数的误差半宽介于 $2.58\times10^{-6}g_{\min}$ 与 $2.62\times10^{-6}g_{\min}$ 之间。若分别拟合增益，则存在介于 $1/2000$ 与 $1/800$ 之间的共用时偏，使两路无噪声报告相同。两个排序向量的行列式在该区间两端异号，过零时向量成比例，此时一转路线的增益高 $2\%$ 至 $6\%$。[推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369265084)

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
## 已配对素数钟端口的无序互补份额 {#ou-three-clock-erased-ports}

**擦去端口标签的三组素数钟。** `MODEL / ARGUED` 取附录 G.12.1 中同端且等时的两条腰面路线，沿用有向平面内的相对旋子 $g=(180-19i)/181$，把一次转弯路线的相位偏移校为零。由临界线定理 [@thm-ou-ch03-imported-rh]，非平凡零点的实部为 $1/2$。每次曝光按重数从 $0<\gamma\le T$ 独立、等概率抽取两个纵坐标 $A,B$，容许抽中同一点。六个通道共用 $D=A-B$ 和当次安装原点。对每个 $p=3,7,11$，参考与测试通道以 $\log p$ 和 $\log(2p)+J$ 乘 $D$ 得到时钟相位。测试通道还带有相应路线的相位偏移。三个测试钟共用 $J$，可随频差与路线改变。[腰面相位标定](appendix-g-waist-spin-calibration.md#waist-coherent-address-fringes)

保留通道与分析器角度的标签。在已标定的角度 $b=0,\pi/8$ 各取互补份额中的较小值 $m_b$。由于 $2(1-2m_b)^2-1=\cos(4\theta-4b)$，两个读数分别给出 $e^{4i\theta}$ 的实部和虚部。同一素数的测试相位除以参考相位，安装原点与 $\log p$ 一起消去。记 $h=g^4$，则所得比值为 $h^r e^{4iD(\log 2+J)}$，其中 $r=0,1$ 分别表示一次与两次转弯。把复比值投影到 $(1-h)/|1-h|$ 上，取一次转弯的平均分减去两次转弯的平均分。

置 $L=\log T$、$a=1+\log(2\pi)$、$C=(\log 2)^2/16$。当钟率误差满足

$$
|J|\le \frac{3\pi |1-h|C}{16TL^2}
\left(1+\frac{2a+1/6}{L}\right),
$$

无钟误差时的间隔为 $|1-h|C/(L-a)^2+o(L^{-4})$，来自 $x=16$ 的素数幂项与独立抽样的模方。允许钟误差后，线性损失的上界与该间隔的 $L^{-2}$、$L^{-3}$ 项相同。求余量时，把 $|D|$ 写成两高度之间的截点积分，再用带限上界控制投影斜率的绝对值。这里用到两项冻结估计。[累积零点计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [统一陆道界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

若每个正常份额的绝对误差至多 $0.001/L^4$，先把读数截回允许区间，再把重建相位投影到单位圆盘。每个素数以投影后的试验相位乘以参考相位的复共轭，并沿 $(1-h)/|1-h|$ 取实投影为分数。即使失效通道给出的参考值为零，该乘积也有定义。即使一个素数的整对通道失效，每次曝光的三个配对分数取中位数，当 $T$ 充分大时，其总体均值可分辨两条路线。在这对路线中，$|1-h|=13680/32761$。无份额误差时，分差乘以 $L^4$ 的下极限大于 $12|1-h|C$。两路份额误差合计至多使这一缩放后的分差减少 $32\sqrt2\cdot0.001$，故其下极限仍大于 $0.105$。[误差界的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360793612)

## 三个定窗怎样读出仿射时滞？ {#ou-prime-fixed-window-affine-lag}

`MODEL` 若仪器只输出积分，仍可用两个已知地址来定位仿射时滞。由 [@thm-ou-ch03-imported-rh] 取 $\zeta$ 的全部带符号非平凡零点纵坐标，按解析重数计。令 $\eta=3/2$、$S(u)=\sum_\gamma e^{i\gamma u}/(\eta^2+\gamma^2)$、$Z=\eta S(0)$，读出 $F_\eta=\eta S/Z$。取 $L=\log2$、半窗宽 $h=1/1024$。偶窗 $q(z)$ 在 $|z|\le1/8$ 取 $1$，在 $|z|\ge1$ 取 $0$，过渡段取 $1-51480\int_0^{(8|z|-1)/7}v^7(1-v)^7\,dv$。在 $\log4$ 放偶窗 $q$ 和奇窗 $zq$，在 $\log2$ 放斜窗 $(1+z)q$。对地址 $m$ 和窗形 $p$，设 $\phi(t)=p((t-\log m)/h)$，测量

$$
Y_{m,p}=A\int F_\eta(\lambda t+s)\bigl(\phi''(t)-\eta^2\phi(t)\bigr)\,dt .
$$

同一记录内三窗共用 $\lambda>0$、$s$ 和非零复增益 $A$。原子在窗内的偏移为 $x_m=((\log m-s)/\lambda-\log m)/h$。写 $a=x_4$、$b=x_2$，则 $\lambda=[1+h(a-b)/L]^{-1}$，$s=2L-\lambda(2L+ha)$。每个读数先除以已知的 $w_m=L/\sqrt m$，再用偶窗校正值作分母。两个坐标取 $\log4$ 奇窗比值的实部与 $\log2$ 斜窗比值的实部减一。比值消去增益和相位，原子部分给出理想坐标 $(a,b)$。

`ARGUED` 在正延迟上，$(\partial_u^2-\eta^2)S$ 是素数幂点质量减去光滑背景 $B(u)=2\cosh(u/2)-e^{-u/2}/(1-e^{-2u})$。令 $u_m(z)=\log m+\lambda h(z-x_m)$、$G=A\eta\lambda/Z$。两个窗口各只含本地址的原子。换元并按分布积分得

$$
\begin{aligned}
Y_{m,p}/G={}&w_m p(x_m)-\lambda h\int p(z)B(u_m(z))\,dz\\
 &+\eta^2(\lambda-\lambda^{-1})h\int p(z)S(u_m(z))\,dz .
\end{aligned}
$$

末项来自在观测坐标上固定的滤波器。对 $|a|,|b|\le1/16$，背景在两段支集上满足 $|B|<3$、$|B'|<8$，且 $|S|<5$、$\operatorname{Lip}(S)<50$。利用 $0.99<\lambda<1.01$、各窗形的 $L^1$ 范数至多 $9/8$，除以 $Gw_m$ 后各余项绝对值小于 $0.011$，对 $(a,b)$ 的最大范数 Lipschitz 常数小于 $0.001$。偶窗的原子项等于一，因此分母远离零。若分子原子项为 $v$、余项为 $e_v$，分母余项为 $e_0$，商的修正为 $(e_v-ve_0)/(1+e_0)$。逐项估计修正的割线差，所得坐标映射的最大范数距离介于原距离的 $9/10$ 与 $11/10$ 倍。对 $(a,b)=(0,\pm1/32)$，第二个比值单独就相差至少 $9/160$。逐窗原始复误差若至多为 $\epsilon|G|$ 且 $\epsilon\le1/100$，商的最大范数误差至多为 $12\epsilon$。若在 $|\gamma|\le2^{21}$ 截断并沿用全谱 $Z$，窗形的八阶弱导数给出逐窗遗漏误差小于 $5\times10^{-8}|G|$。这个界以保留的纵坐标和权重为精确输入。[显式公式的正延迟形式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [换元、商估计与截高证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321140479)

`MODEL` 同钟路线可用同一初始切向和两条末端切向的单位角平分轴，得到相等的平方投影。沿共同闭合弧闭合两条路线，分别记闭路的标架输运为 $U$。把 $(U-U^{\mathsf T})/2$ 的轴向量投影到两端法线确定的直达单位切向量上。取定方向后，所得的两个分量为 $\sigma=0,\sigma_2$，其中 $\sigma_2=\sqrt{810000/19379421721}$。仪器若预先规定 $a=0$、$b=-1/32+\sigma/(16\sigma_2)$，就实现上述一对读数。若去掉这条定向标定，两路可选同一仿射时滞和相同增益，三个窗积分完全相同。此处的偏移属于算术时滞，路线的等固有时由几何模型给出。[同钟路线的端点切向与标架输运](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

## 三个带号素数跳量能容许多大的钟速差？ {#ou-prime-three-signed-rate-gap}

`MODEL` 八分球直弧 $e_1\to e_3$ 和折路 $e_1\to e_2\to e_3$ 可取相同的到达时刻和固有时。沿两路平行移动初始切向 $e_3$，末端分别为 $-e_1$ 和 $-e_2$。它们在轴 $(-e_1+e_2)/\sqrt2$ 上投影为 $\pm1/\sqrt2$，平方读数均为 $1/2$。另设一个独立标定的算术时滞钟，将投影符号 $\sigma=\pm1$ 乘到谱读数上，幅度并入正增益 $g$。[同到达、同固有时的八分球构造](appendix-g-two-route-arrival-and-proper-time.md#clock-ou-proper-time-spacetime-routes)

`ARGUED` 按重数混合 $\zeta(s)L(s,\chi_d)^2$ 的全部带符号非平凡零点计数，$\chi_d=(d/\cdot)$，混合权重 $w_i$ 依次对应 $d=-8,-4,8$。乘泊松权重 $\eta/(\eta^2+\gamma^2)$（$\eta=3/2$）后按总质量 $Z$ 归一化，取余弦均值。由经典和狄利克雷临界线结论及显式公式，素数 $3,5,7$ 的 Euler 系数矩阵对角为 $3$，其余为 $-1$。三个标记独立定位，钟速和背景的一阶导数在标记处分别连续。将各带号斜率跳量除以 $\alpha(p)=(\log p)/\sqrt p$，得 $z_i=\sigma(g\eta/Z)r_i(4w_i-1)$，其中 $r_i>0$ 为局部钟速。读数取 $O=z/\|z\|_1$。两路的混合、增益和钟速均可分别选择。[经典 RH 与狄利克雷 GRH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

设每路最快与最慢钟速之比至多为 $D\ge1$。两个符号类的最小 $\ell^1$ 距离为

$$
\max\left\{0,\frac{4(3-D^2)}{(3+2D)(2+D)}\right\}.
$$

写 $x_i=4w_i-1$，则 $\sum_i x_i=1$、$x_i\ge-1$。若负项总质量为 $t$，速率加权后的正质量占比至少为 $(1+t)/(1+t+Dt)$。由 $t\le2$ 得 $P=3/(3+2D)$，有两个正项时可用 $t\le1$ 得 $Q=2/(2+D)$。任一路有两个正项时，对带号读数求分量之和便给出距离下界 $2(P+Q-1)$。若两路在乘探测符号之前各只有一个正项，正项同址时仅该分量即给出 $2P$。异址时，唯一正系数至少是任一负系数绝对值的两倍，故各自落在另一条路线的正项地址以外的绝对质量至少为 $Q$，距离至少为 $2(2Q-1)$。零系数可取连续极限。

混合 $(1,0,0)$ 配速率 $(1,D,D)$，与混合 $(0,1/2,1/2)$ 配速率 $(D,1,1)$，在 $1\le D\le\sqrt3$ 达到下界。$D=5/3$ 时两报告为 $(9,-5,-5)/19$ 与 $(5,-3,-3)/11$，距离 $8/209$。在 $D=\sqrt3$ 两报告重合，此后仍可用这一对速率。若各归一化报告另有独立的 $\ell^1$ 误差，误差球在半个正间隔处首次相接，中点就是同报。只针对这三个标记才有这个限制。加测任一奇素数的偶次幂时，其三个 Euler 系数同为 $3$，单个精确带号跳量即可辨号。[锐界与取等构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317267388)

`ARGUED / CERT` $D=5/3$ 时，每路用九个值可实现有限读数的分离。每处在名义中心和两侧距离 $h=1/50000$ 处读值。各窗时滞为仿射，钟速在 $[12/17,22/17]$，背景曲率绝对值至多为 $g$，中心误差至多 $h/4000$，逐值仪器误差至多 $g/(3\cdot10^9)$。可用全谱，或在 $|\gamma|\le10^{12}$ 截断后重新归一化。截高贡献先计入函数值，与仪器误差合计小于 $g/10^9$。三点差分再除以 $h$，等于用帐篷窗积分二阶导数。中心偏差使原子响应至多损失 $1/4000$，正则曲率和逐值误差分别贡献至多 $25gh$ 和 $4g/(10^9h)$。用 $\alpha(p)>1/2$ 和 $\|z\|_1\ge g(3/2)(12/17)$，除素数权重后的相对 $\ell^1$ 误差至多为

$$
e=\frac1{4000}+\frac{6(25h+4/(10^9h))}{(3/2)(12/17)}.
$$

归一化使每路的误差至多为 $2e$，故间隔至少为 $8/209-4e=67123/3135000>1/50$。这里约束的是同时取得的九个确定性读数，抽样实现需要另行保证这组逐值误差。[三点估计的局部锐界](ch03-s04-s09-prime-power-local-recovery.md#prime-local-noisy-function-values) · [泊松质量与截断尾界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7317267388)

## 混合谱可能消去跳跃时，怎样选出二次钟的标记？ {#ou-prime-four-pilots-quadratic-lag}

`MODEL` 二次钟的梯形公式需要可见的跳跃。两路共享未知谱，用非负计数权重 $a,a_\chi$（和为一且共轭特征同权）混合 $\zeta$ 与导子至多为 $18$ 的本原狄利克雷 $L$ 函数。由临界线结论，取全部带符号非平凡零点纵坐标，按解析重数计，乘权 $\eta/(\eta^2+\gamma^2)$（$\eta>0$）后用总质量 $Z$ 统一归一化。门槛针对 $\zeta$ 的计数权重 $a$，其归一化谱质量为 $aZ_\zeta/Z$。设 $L=\log2$。显式公式在地址 $2^r$ 的原子权重为 $L2^{-r/2}m_r$，整体另乘 $\eta/Z$，其中 $m_r=a+\sum_\chi a_\chi\operatorname{Re}(\chi(2)^r)$。[临界线结论](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [局部跳跃与二次钟的梯形公式](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-label-clock-curvature)

在 $2^1,\ldots,2^8$ 中预选四个参考地址，仪器对各 $m_r$ 的绝对误差至多为 $\epsilon=10^{-4}$。参考报告给出后、取得任何路线数据前，按确定性规则为每个标签从这八个地址中选出至多三次扫描。`ARGUED / CERT` 在这个模型里，四个参考地址的最优选择为 $16,32,64,256$。保证辨路需要 $a$ 严格大于临界值，临界值在 $(0.122877437565,0.122877437567)$ 内。例如 $a=0.123$ 时，若任一参考报告超过 $0.000239$，每个标签都扫描该地址。否则各标签扫描 $2,4,8$，用 $(309102471,285140869,405756660)/10^9$ 加权。两种选法所得公共乘子都严格大于 $0.000139$。

参考阈值来自有限余弦矩。未分歧特征的 $\chi(2)$ 遍历八、十、十二次单位根的并集，分歧特征在各正次幂矩上给零。令 $\mathcal D=\{1,2,3,4,5,6,8\}$。用 Chebyshev 多项式插值得 $a\le A+\sum_{r\in\mathcal D}c_rm_r$，其中 $c_r>0$，且 $\sum c_r=1-A$。当四个参考指数的集合 $P$ 不含 $7$ 时，临界值为 $A+2\epsilon\sum_{r\in P}c_r$。若没有参考报告超过 $\epsilon$，则参考矩至多为 $2\epsilon$。此时若 $a$ 越过阈值，插值界迫使余下三项的加权平均为正。超过 $\epsilon$ 的参考报告本身也认证一个正乘子。反过来，对常数报告 $\epsilon$，若某标签扫描 $\mathcal D\setminus P$，可令参考矩为 $2\epsilon$ 而扫描矩为零，并在阈值处达到插值等号。包含 $7$ 的选择或遗漏 $\mathcal D$ 中某指数的选择有另一类消零证人，来自有限单位根的余弦正交与一个四次矩插值实例。由模 $4$ 的分歧特征稀释后，边界以下也可让一个标签没有跳跃。[插值系数、消零证人与最优性证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325182734)

取球腰上等长的两条路线，令它们以同一恒速行进，因而在静态乘积模型下到达时刻与固有时相等。一转路线与共同闭合弧围出球面超额 $J>0$，两转路线的三条等长弧作反号直角转折，闭合输运角为零。仪器在固定取向下用 $\varphi\mapsto 2\beta\varphi/J-\beta$ 将闭合输运角映为 $b=\pm\beta$，其中 $\beta=1/4096$。两路可各拟合递增二次钟 $f$、恒定正增益和 $C^1$ 背景。设 $j=0,1,2,3$、$\sigma=(0,1,0,1)$。在 $|u-j|\le8\beta$ 内，扫描 $2^r$ 的时滞为 $L(r+f(u)-j+b\sigma_j)$，且共同定义域上 $|f(u)-u|\le4\beta$、$1/2\le f'\le2$。同一标签的非零跳跃都位于 $f(x_j)=j-b\sigma_j$。将各扫描的高度 $H_{jr}$ 乘 $2^{r/2}/L^2$ 再按选定权重合并，得 $Y_j=Gf'(x_j)$，其中 $G>0$ 与标签无关。对保留的标签，取

$$
R_{ij}=\frac{(x_j-x_i)(Y_i+Y_j)}{2(j-i)}
      =G\left(1-b\frac{\sigma_j-\sigma_i}{j-i}\right).
$$

例如保留 $0,1,2$ 时，$(R_{12}-R_{01})/(R_{12}+R_{01})=b$。任何三个标签都给出两条不同的 $\sigma$ 割线斜率，故一次已知擦除后仍能恢复带号偏移。临界值处允许的混合可清空一个标签，再擦去另一标签。若剩下 $i,j$，令 $s=(\sigma_j-\sigma_i)/(j-i)$、$\lambda_b=1-bs$、$\kappa=\beta/100$，取 $f_b(u)=i-b\sigma_i+\lambda_b(u-i)(1+\kappa(u-j))$。两路在 $i,j$ 的跳跃位置相同，增益取与 $1/\lambda_b$ 成正比即可使每个跳量相同，且两钟均有非零曲率。这个锐界允许参考报告有误差，路线数据则是精确的跳跃位置与高度，并且保留擦除标签的身份。[路线标定、二次钟构造与误差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325182734) · [球腰的有向闭路输运](appendix-a-actual-body-transport.md#ou-waist-central-refinement)

`ARGUED` 此处的同报机制是谱混合消零与二次钟的重配。即使给末端平方投影加上实 Gram 秩，观测等价与算术旋子轨道等价仍可向两个方向分离。以轴 $i$ 及其正交平面的平方份额为记忆，以 $(i,j)$ 作实 Gram 参照，$j$、$u=(-3j+4k)/5$、$w=(32039j-6840k)/181^2$ 的记忆都是 $(0,1)$。范数五字母 $1+2i$ 将 $j$ 旋至 $u$，而秩从二变为三。$u,w$ 的实 Gram 行列式分别为 $16/25$ 与 $46785600/1073283121$，故均为秩三。从 $j$ 出发的范数五门词只产生分母整除 $5$ 的幂的坐标，而 $w$ 的约分分母为 $181^2$。这两个有限反例各击破一个蕴含。 [实 Gram 秩与旋子轨道的精确反例](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391634320)

## 一个素数通道误报时的谱辨识 {#ou-cubic-prime-channel-fault}

`MODEL` [等时腰球路线](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)的两条到达线互相垂直，无序平方份额给出同一个 $e^{4i\phi}$。实验为两路分别制备 $\zeta^2$ 与 $D_\chi=L(s,\chi)L(s,\overline\chi)$ 的零点谱，其中 $\chi$ 是素数导子 $q\le39\,199$ 的本原三阶特征。在 $p\le31$ 的素数通道上保留标签及谱和的正负。由于 $\log(32/31)>\eta+d$，这些通道即便移到允许时偏的边界，支集仍能隔离 $\log p$。每项谱和只除以已知尺度 $v_p=\log p/\sqrt p$。每个候选在各通道共用一个增益 $a\ge a_0>0$ 和一个时偏 $|\delta|\le d=1/4096$。每个候选容许一处任意误报，其他读数的绝对误差至多为 $\varepsilon$。

`ARGUED` 取支集在 $[-\eta,\eta]$ 上的偶光滑函数 $0\le b\le1$，其中 $\eta=1/1024$，且 $b$ 在 $[-\eta/2,\eta/2]$ 上恒为一。把两份 $b$ 移到 $\pm(\log p+\delta)$，施加 $1/4-\partial_u^2$ 后取傅里叶变换作为谱权重。该算子消去极点项，支集在正半轴只罩住整数对数 $\log p$。按重数对全部带符号的非平凡零点纵坐标求和，得到带增益的预测 $a[U_p(\delta)-c(p)/2]$，其中 $U_p(\delta)=4v_p^{-1}\int b(x)(A''-A/4)(\log p+\delta+x)\,dx$ 是两路共用的伽马项。这里的标量核为 $A(u)=e^{-u/2}/(1-e^{-2u})$，$u>0$。$\zeta^2$ 的素数系数为 $2$。对 $D_\chi$，模 $q$ 的非零立方剩余取 $2$，其余单位取 $-1$，$p=q$ 取 $0$。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [本原狄利克雷临界线定理](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/D5/S3/Zeros/GRH.lean#L26)

`CERT` 逐一核算这 $2055$ 个导子。导子 $20\,809$ 在 $31$ 以内仅在 $2,7,31$ 处给出不同系数。只读到 $29$ 时，两候选可各用一次误报掩盖一处差异。读到 $31$ 时，在其下及其本身的全部素数中，恰有三组最少读数的选择，各含十个素数，分别删去 $5$、$17$ 或 $29$。三组对每个导子都保留至少三个 $p\ne q$ 且 $p$ 为模 $q$ 的三次非剩余的通道，其中至少一个通道在两个候选下均正常。

`ARGUED` 伽马项满足 $0<U_p<1/20$，其振幅 $w_p=U_p(-d)-U_p(d)$ 满足 $0<w_p\le w_2<1/8000$。在上述共同正常的通道，两路预测异号。两候选共用时偏时，最小共报误差半径为 $3a_0/4$。若各自拟合时偏，则为 $a_0(3/4-w_2/2)>11999a_0/16000$。在导子 $20\,809$ 处，让两候选分别把 $7$ 与 $31$ 视为误报，均取增益 $a_0$，并分别取相同的时偏或取 $-d$ 与 $d$。在双方均正常的通道取中点，其余通道采用正常一方的预测，误差恰在素数 $2$ 达到锐界。这是对全谱读数的算例，有限高度截断需要另行估计误差。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369668139)

**零点的哪些频数偏移能穿过一次查询？** 把[附录 G 的八格符号函数](appendix-g-octant-path-clock-readouts.md#prop-ou-trigram-query-moments)的 Walsh 特征记为 $h_A(x)$，按字典序排列三个符号，掩码的第 $1,2,4$ 位依次指定它们。以 $h_{A,M}$ 表示 Fejér 和，频率 $|j|\le M$ 的权重为 $1-|j|/(M+1)$。令 $x_p=\gamma\log(p)/(2\pi)$。频数除以高度 $H$ 可看见除以零点总数时消失的次阶偏移。

::: {.proposition #prop-ou-landau-trigram-modes title="两只素数钟中保留的六个兰道偏移" status="written-proof" proof="pf-ou-landau-trigram-modes" repository="https://github.com/the-omega-institute/trureturing-experiments" source="First-order Landau bias of the bilateral trigram measurements" request="https://github.com/the-omega-institute/trureturing-requests/issues/1636"}
对 $(A,B)\ne(0,0)$，先固定分辨率 $M$，取高度极限，再移去平滑，定义
$$
D_{AB}=\lim_{M\to\infty}\lim_{H\to\infty}\frac1H\sum_{0<\gamma\le H} h_{A,M}(x_2)h_{B,M}(x_3).
$$
按重数计正虚部。恰有六项非零，均为负数，分别是两只钟各自的单边掩码 $3,5,6$。它们全落在一次查询的可见子空间内。底数 $3$、掩码 $3$ 给出 $D_{0,3}=-\log(3)/(3\pi)$。
:::

::: {.proof #pf-ou-landau-trigram-modes}
每个非常数格函数均值为零。固定 $M$ 后逐项用[固定底数兰道极限](appendix-c.md#thm-ou-fixed-base-landau-cutoff)。若两边频率 $j,k$ 都非零，则 $2^j3^k$ 与其倒数中大于一的那个不可能是整数素数幂，故混合项极限为零。单边频率 $\pm j$ 的极限都是 $-(\log p)/(2\pi p^{|j|/2})$。写 $r=p^{-1/2}$，非零单边掩码的极限为
$$
-\frac{\log p}{2\pi}\int_0^1 h_A(x)\frac{1-r^2}{1-2r\cos(2\pi x)+r^2}\,dx .
$$
几何衰减使上述顺序下的级数绝对收敛。反射 $x\mapsto1-x$ 同时翻转三符号，积分核为偶，故奇数个位被选中的掩码全消失。掩码 $3,6$ 在格端点外分别为 $\cos(2\pi x)$、$\cos(4\pi x)$ 的符号，求和奇次谐波得到积分 $4\arctan(r)/\pi$、$4\arctan(r^2)/\pi$。掩码 $5$ 在前半圈的四格上为 $+,-,+,-$，由于核在那里严格递减，两个相邻格差的积分均为正。对称补上后半圈即得全部符号。最后 $\arctan(1/\sqrt3)=\pi/6$ 给出所述常数。前一万个零点的原始掩码 $3$ 计数差为 $-1146$，除以末高度约为 $-0.116018$。上述平滑极限约为 $-0.116566$。未平滑计数的同阶极限还需控制随高度变化的傅里叶尾项。[推导与分格复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4174af4fc38cb200b4ac02b9e2bacf8f67a0695a/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/landau-query-modes.md)
:::

**六个算术偏移能使实际判别改善多少？** 对每个零点，两只钟的八个格指示函数分别取 $M$ 阶 Fejér 平均。核非负且保持常数，八个权重构成概率分布。给定同一虚部后，左右标签按各自权重独立抽取。每一步从高度 $H$ 内按重数所计的 $N(H)$ 个正虚部均匀、有放回地重抽。令 $P(H,M,d)$ 为一个观察者携带任意参考、调用一次信道时，判别等先验深度一与固定深度 $d\ge2$ 的最佳猜中率。

::: {.proposition #prop-ou-landau-quantum-advantage title="两只平滑素数钟给出的一次查询优势" status="written-proof" proof="pf-ou-landau-quantum-advantage" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Quantum depth discrimination at the first Landau scale" request="https://github.com/the-omega-institute/trureturing-requests/issues/1637"}
置 $(m_0,m_1,m_2,m_3)=(0,1,2,4)$。对 $p=2,3$，在掩码 $3,5,6$ 上令 $b_p$ 为上一命题对应钟的单边极限，其余取零。以 $\lambda_{p,i}$ 记实对称矩阵 $A_p=(b_p(m_i\oplus m_j))_{ij}$ 的四个特征值。则
$$
\lim_{M\to\infty}\lim_{H\to\infty}\frac{N(H)}H\bigl(P(H,M,d)-\tfrac12\bigr)
=\frac1{64}\sum_{i,j=0}^3|\lambda_{2,i}+\lambda_{3,j}|
\in(0.03077705753728091,\,0.03077705753728092).
$$
一个最大纠缠的信号与参考对可达这个首项。它对每个指定的 $d\ge2$ 都相同。
:::

::: {.proof #pf-ou-landau-quantum-advantage}
固定 $M$，令 $\epsilon=H/N(H)$，将 $A_p$ 中的极限换为有限 Fejér 权重，得到 $A_{p,M}$。以 $\mathcal D$ 表示完全去极化信道。由[卦门的 Choi 矩阵元](appendix-g-octant-path-clock-readouts.md#prop-ou-trigram-query-moments)，一步信道展开为 $\Phi=\mathcal D+\epsilon E_M+o(\epsilon)$，其中 $E_M$ 的归一化 Choi 矩阵为 $(A_{2,M}\otimes I+I\otimes A_{3,M})/16$。维数固定，余项在菱形范数中也是 $o(\epsilon)$。保迹保幺性给出 $\mathcal D(\Phi-\mathcal D)=(\Phi-\mathcal D)\mathcal D=0$，故 $\Phi^d=\mathcal D+(\Phi-\mathcal D)^d$。一步与多步的首项差由同一个 $E_M$ 决定。

在两边的实正交特征基中，任意一对单位特征向量 $a,b$ 对应于酉变换 $x\mapsto ax\bar b$ 的归一化向量化。因此 $E_M$ 是十六个酉信道的带符号和，系数为上述 Choi 矩阵的特征值。其菱形范数至多为特征值绝对值之和。用最大纠缠输入并测量正负谱子空间即可达到该界。等先验判别的优势为菱形范数的四分之一。移去平滑后矩阵依范数收敛，即得公式。每边有一个零特征值，其余三根满足 $x^3-(a^2+b^2+c^2)x-2abc=0$，其中 $a,b,c$ 是该侧三个非零掩码值。用泊松核原函数在四个半圈格上取值，再以区间二分夹住每一实根，给出所述区间。[原始推导与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/683458201b86366c326bea58a53b4e537ce9b53d/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/quantum-landau-advantage.md)
:::

**只准备原胞的有理射影方向时，还能看到这些素数偏移吗？** 让观察者用一个实四元数方向制备纯信号，调用一次双侧门信道，然后测量输出。观察者可以反复制备不同输入以估计整个信道的统计，各次实验均独立抽门。这里没有外部参考寄存器。

::: {.proposition #prop-ou-real-trigram-query title="实四元数信号可读出的三十六个混合矩" status="written-proof" proof="pf-ou-real-trigram-query" repository="https://github.com/the-omega-institute/trureturing-experiments" source="One quantum call with the real projective inputs of the Octarcon" request="https://github.com/the-omega-institute/trureturing-requests/issues/1638"}
在线性的 $64$ 个门频权重上，实输入过程的秩为 $37$。可见量正好是归一化和两个掩码都在 $1,\ldots,6$ 中的 $36$ 个混合 Walsh 矩。有理齐次坐标的方向已足以确定它们。在上述 Fejér 抽样协议中，对每个固定阶数 $M$ 与步数 $d\ge2$，实信号区分深度一与深度 $d$ 的最佳优势为 $o(H/N(H))$。对前一万个零点重做原始硬分格实验，区分一步与两步的最佳猜中率满足 $0.50182469\le P_{\mathbb R}<0.502972$。
:::

::: {.proof #pf-ou-real-trigram-query}
令 $T_{ij}(x)=e_i x\bar e_j$。取 $i,j=1,2,3$，九个 $T_{ij}$ 均为对称无迹实矩阵，两两 Frobenius 正交，范数为二。加上恒等矩阵便张满实对称矩阵空间。坐标轴以及每两条坐标轴的和所给出的有理方向，其秩一投影已张满这个空间。门 $(s,t)$ 的共轭在九维无迹部分上作用为 $R_s\otimes R_t$，其中 $R_s$ 是相应四元数对三根纯虚轴的旋转。它的对角元全为零。不同指标 $i,j$ 所在的一对转置位置，元素之和为 $s_i s_j$，差为 $\pm s_k$，其中 $k$ 是余下指标。因此单侧恰能张成六个非常数符号特征，两边的乘积给出所述 $36$ 项。不同特征正交，另加独立的归一化即得秩。每个混合矩的固定阶兰道极限均为零，故九维块 $K=\mathbb E[R_s\otimes R_t]$ 为 $o(H/N(H))$，其一步与 $d$ 步之差 $K-K^d$ 也是同阶小量。

有限样本沿用原始表的误差半径 $3\cdot10^{-9}$，两钟共用同一虚部，逐步独立有放回地抽取。令 $D=K-K^2$。从实纯态扣去 $I_4/4$ 后的 Frobenius 范数为 $\sqrt3/2$。四维输出的迹范数至多是其 Frobenius 范数的两倍，所以最佳优势至多为 $\sqrt3\|D\|_2/4$。对有理矩阵 $(6861/10^6)^2I-D^\top D$ 检查全部顺序主子式，得到严格正定。准备 $e_2$ 并测量 $e_0$ 的投影可得精确优势 $182469/100000000$。这两项给出所述界。有限表中共有 $34$ 个混合矩非零，绝对值最大的为 $c_{2,3}=-7/1000$。

对无外部参考的复信号，还可以连续改变输入相位。令 $C(q)=|\sum q_i^2|/\sum|q_i|^2$。将复四元数向量化为两个内部二能级因子，其两个约化 Bloch 向量的长度同为 $\sqrt{1-C(q)^2}$。首阶的输出差是作用在两个因子上的两项之和，迹范数等于两项 Bloch 响应长度中的较大者。因此在给定 $C$ 下调整输入方向，最优首阶系数为 $\sqrt{1-C^2}\max_{p,i}|\lambda_{p,i}|/8$，后一因子约为 $0.02259855$。实射影方向满足 $C=1$。 [实信号证书与复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/f189c91918cc9104c874edad4ec89314f0e7eb64/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/real-query-moments.md)
:::

**把探针限制在稳定子码内，要付出多少判别能力？** 沿用上述两只平滑素数钟的实验。等先验下，用一次普通信道调用判别一步与固定的 $d\ge2$ 步，允许外部参考。以 $C$ 表示猜中率超过 $1/2$ 的部分乘以 $N(H)/H$ 后，先取 $H\to\infty$ 再取 $M\to\infty$ 的最优系数。支撑限制施加在探针的信号约化态上。两边分别取恒等与三个按特征值递增排列的纯四元数轴，标为 $0,1,2,3$。以 $g=4i+j$ 标记双侧 Pauli 算子 $P_g$，相乘在忽略相位后对应逐位异或 $\oplus$。由前面的边缘特征值，权重为 $w_{4i+j}=(\lambda_{2,i}+\lambda_{3,j})/16$。

::: {.proposition #prop-ou-stabilizer-reference-optima title="两类稳定子支撑的首阶优势" status="written-proof" proof="pf-ou-stabilizer-reference-optima" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Optimizing quantum reference states in stabilizer supports" request="https://github.com/the-omega-institute/trureturing-requests/issues/1640"}
允许探针占据某一非恒等 $P_h$ 的二维特征空间时，$C$ 的最大值介于 $0.02784147550007779$ 与 $0.02784147550007781$ 之间，唯一获胜的标签为 $h=4$，两个特征空间均可达。允许的支撑改为一个两量子位稳定子态的三维正交补时，最优系数 $C_3$ 满足
$$
0.02866521633<C_3<0.02866521802 .
$$
在十五个极大对易 Pauli 标签群中，只有 $L=\{0,1,4,5\}$ 达到此范围。该群四个共同特征态中任取一个删去，最优值相同，其余十四个群的系数均小于 $0.0284280$。
:::

::: {.proof #pf-ou-stabilizer-reference-optima}
设 $\psi_\rho$ 为信号态 $\rho$ 的纯化。判别系数是带符号输出 $\sum_g w_g (P_g\otimes I)|\psi_\rho\rangle\langle\psi_\rho|(P_g^*\otimes I)$ 的迹范数除以四。它对 $\rho$ 是凹函数。纯化一个态的混合时，可把分支标记保留在参考中，测量此标记并按分支选用测量，至少达到各分支系数的加权平均。任何两种纯化都由参考上的等距变换联系。Pauli 共轭不改变这个系数。在给定 $P_h$ 的特征空间内对全部与它对易的 Pauli 共轭取平均，得到归一化投影，故该投影最优。此时 $g$ 和 $g\oplus h$ 的输出同线，不同配对的输出相互正交。每个特征空间的系数恰为 $\frac14\sum_{\{g,g\oplus h\}}|w_g+w_{g\oplus h}|$，每对只算一次。区间计算枚举十五个 $h$，给出第一项结论。

三维情形在固定的 $L$ 上平均，使约化态在共同特征基中对角化，且保留已选的支撑。Pauli 平移可交换任意指定的缺失特征态与平凡特征标。设 $u,v$ 为 $L$ 中最小的两个非零标签，按 $0,u,v,u\oplus v$ 排列群元素。删去平凡特征标，余下三项权重 $p_i$ 之和为一。写 $D_p=\operatorname{diag}(\sqrt{p_i})$。对每个陪集 $c+L$，令 $(H_c)_{ij}=\sum_{\ell\in L}w_{c\oplus\ell}\chi_i(\ell)\chi_j(\ell)$，其中 $\chi_i$ 为三个保留的特征标。每个陪集把这三条信号基矢送到同一组平移后的标签，不同陪集在带参考的输出中占据正交空间。故系数为 $\frac14\sum_c\|D_p H_c D_p\|_1$。

任选各项为正的试探概率 $\pi$，置 $Y_c=D_\pi^{-1}|D_\pi H_cD_\pi|D_\pi^{-1}$，则 $Y_c\pm H_c$ 均半正定。分别在 $D_p H_c D_p$ 的正、负谱子空间取迹，任意 $p$ 的系数均不超过 $\frac14\max_i\sum_c(Y_c)_{ii}$。直接取 $p=\pi$ 给出下界。对 $L=\{0,1,4,5\}$，将三个非平凡特征标按二进制掩码 $1,2,3$ 排列，取 $\pi=(17508077,35123372,47368551)/10^8$。证书逐个包围四个三阶块的特征值与谱投影，再对其余十四个群分别检验上界，即得陈述中的严格不等式。三维参考可纯化这里用到的全部探针。[原始证明与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/f4166d71357207c1c65399a4b6834f7d2ab14e1e/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/stabilizer-reference-optima.md)
:::

**把正负零点配对后，怎样看出走了一步还是两步？** 在同一条正虚部记录 $\gamma$ 上读取基数 $p=2,3$ 的素数钟，并以等概率同时把两钟的输入换成 $-\gamma$。硬分箱取 $j_p=\lfloor8\{\gamma\log p/(2\pi)\}\rfloor$，按负号在前的字典序将 $0,\ldots,7$ 编为三符号 $s,t$。硬分箱要求避开边界。使用前文的 Fejér 平滑分箱时，给定同一带符号记录独立抽取两侧标签，可包含边界。每一步重新独立抽样。记 $R_s$ 为单位四元数 $(1,s)/2$ 共轭诱导的三维旋转，置 $L=\mathbb E R_s$、$R=\mathbb E R_t$ 和 $K=\mathbb E(R_s\otimes R_t)$。

::: {.proposition #prop-ou-paired-ordinate-returns title="正负零点配对后的两种回返测量" status="written-proof" proof="pf-ou-paired-ordinate-returns" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Paired zeta ordinates and the spectrum of one and two independent gates" request="https://github.com/the-omega-institute/trureturing-requests/issues/1641"}
用四维信号与参考系的最大纠缠态作输入，在末端投影回同一态，记深度 $d$ 的回返概率为 $T_B(d)$。另从四条坐标射线与八条 $(1,s)$ 实四元数射线中均匀选取输入，末端投影回原射线，记平均回返概率为 $T_R(d)$。一步回返分别为 $1/16$ 与 $1/4$。记 $\Delta T=T(2)-T(1)$，则
$$
\Delta T_B=\frac{\|L\|_F^2+\|R\|_F^2+\|K\|_F^2}{16},\qquad
\Delta T_R=\frac{\|K\|_F^2}{12}.
$$
Bell 测量恰在配对通道完全去极化时读出零差值。实射线测量恰在 $K=0$ 时读出零差值。取 Odlyzko 的 zeros1 表最初一万条记录与其负像，对两万条等权硬分箱，两个差值依次为 $522973/400000000$、$341/60000000$。一步通道在 $L,R,K$ 三块中分别有 $1,1,4$ 个负特征值。

取截至 $H$ 的全部正虚部（计重数）与其等权负像，按上述方式作 $M$ 阶 Fejér 平滑。记 $\epsilon=H/N(H)$，$b_p(m)$ 为前文的单素数兰道偏差。则
$$
\lim_{M\to\infty}\lim_{H\to\infty}\frac{\Delta T_B}{\epsilon^2}
=\frac1{32}\sum_{p\in\{2,3\}}\sum_{m\in\{3,5,6\}}b_p(m)^2
\in(0.00130358793732373,\,0.00130358793732374).
$$
同一次序下 $\Delta T_R/\epsilon^2$ 趋于零。
:::

::: {.proof #pf-ou-paired-ordinate-returns}
反射将箱号 $j$ 送到 $7-j$，两个三元符号同时变号，所得双侧门为原门的逆。偶 Fejér 核保持该对称性。设正虚部的一步通道为 $\Psi$，配对通道遂为 $\Phi=(\Psi+\Psi^\dagger)/2$，其中伴随取 Hilbert–Schmidt 内积。在恒等、左边缘、右边缘与双侧关联算子上，$\Phi$ 分块为 $1,L,R,K$。后三块均为实对称矩阵，其迹因每个 $R_s$ 的对角线为零而消失。独立抽样两次使算子成为 $\Phi^2$。Bell 回返为 $\operatorname{tr}(\Phi^d)/16$，故一步只剩常数，两步多出三块的弗罗贝尼乌斯范数平方。若刻意用同一门的逆门回走，两步的复合恒为恒等。

十二条实射线的单位代表满足 $\mathbb E x_i^4=1/8$、$\mathbb E x_i^2x_j^2=1/24$（$i\ne j$），含奇数重数的四次单项式均值为零。将四阶矩与输入、输出投影收缩得 $T_R(d)=1/4+\operatorname{tr}(K^d)/12$，因为九维无迹实对称算子恰承载 $K$。对有限样本，以 $3\cdot10^{-9}$ 为每个表值的误差半径，用 128 位区间算术确定全部箱号。由有理门矩阵得到 $\|L\|_F^2=208663/25000000$、$\|R\|_F^2=62521/5000000$、$\|K\|_F^2=341/5000000$。对各块特征多项式作 Sturm 计数即给出所述负根数。

固定 $M$ 时，固定底数兰道公式使 $K/\epsilon$ 中全部混合谐波趋零。两侧边缘上，移除平滑后的极限矩阵均为零对角，对应掩码 $3,5,6$ 的非对角元各为 $b_p(m)/2$，每个值出现两次。代入两个回返差值即得二次尺度及其区间。[源文、分箱与特征值证书](https://github.com/the-omega-institute/trureturing-experiments/blob/4cdc1987326fafd6c74a2d36c32432e095337b64/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/paired-ordinate-return-spectrum.md)
:::

**两步之间保留一个反射符号，哪些终端读数仍能辨别深度？** 沿用上一命题的一万条正记录与同一条记录上的双素数钟。每一步独立重抽正记录。符号 $\sigma,\tau\in\{-1,1\}$ 与正记录独立，各自等概率，并同时决定当步两只钟的方向。令 $c=\mathbb E(\sigma\tau)\in[-1,1]$，故两步同号的概率为 $(1+c)/2$。无论符号如何相关，一步的边缘分布相同。

::: {.proposition #prop-ou-reflection-memory-returns title="带反射记忆的回返与一位制备标签" status="written-proof" proof="pf-ou-reflection-memory-returns" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Which readout equates a one-step route and a two-step route with reflection memory?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1642"}
在上述硬分箱样本上，记 $\Delta T$ 为两步减一步的回返概率差。最大纠缠态与十二条实射线的等权平均分别给出
$$
\Delta T_B(c)=\frac{522973-2155c}{400000000},\qquad
\Delta T_R(c)=\frac{1705-1819c}{300000000}.
$$
Bell 回返差处处为正。十二射线平均仅在 $c_*=1705/1819$ 时相等，此时每条射线单独测量仍能辨别两种深度。

先依次编号四条坐标射线 $e_0,e_1,e_2,e_3$，再按上文的字典序编号八条三元符号射线，总编号为 $0,\ldots,11$。等概率选择深度一或二，制备均匀随机的一条射线，末端读出是否回返。若同时保留制备编号是否属于 $\{0,2,5,6,9,10\}$ 这一位，最优成功概率等于保留完整编号时的值
$$
P(c)=\frac12+\frac{590131-643c}{1200000000}.
$$
在至多两类的确定性制备标签中，达到此值的划分在交换类名的意义下唯一。在 $c_*$ 处，仅用平均回返的成功率为 $1/2$，这一位额外提供 $178725329/363800000000$ 的优势。
:::

::: {.proof #pf-ou-reflection-memory-returns}
在左、右边缘块与关联块中分别将正记录的平均矩阵写为 $A=S+D$，其中 $S=(A+A^\top)/2$，$D=(A-A^\top)/2$。反射使平均矩阵转置。一次的平均为 $S$，两次因正记录独立而为 $\mathbb E[(S+\tau D)(S+\sigma D)]=S^2+cD^2$，两项混合矩由符号的零均值消失。因 $\operatorname{tr}S=0$，每块的迹差为 $\|S\|_F^2-c\|D\|_F^2$。三个块的反对称部范数平方依次为 $(153,183,1819)/25000000$。与上一命题的对称部范数合并，三个块求和后除以 $16$ 给出 Bell 差值，只取关联块除以 $12$ 给出实射线平均差值。

令 $T_{ij}$ 为作用 $x\mapsto e_ix\bar e_j$ 的九个实对称矩阵（$i,j=1,2,3$），$v(q)_{ij}=q^\top T_{ij}q/(q^\top q)$。对单条射线，在关联块上置 $x_q=v(q)^\top(S^2-S)v(q)/4$，$y_q=-v(q)^\top D^2v(q)/4$，其回返差即 $x_q-cy_q$。用认证箱号的有理矩阵逐项代入得到全部十二条射线皆满足 $|x_q|>y_q>0$，且 $x_q>0$ 的编号恰为所列六个。因而每个差值在整个区间保持同一严格符号。例如在 $c_*$ 处，$e_0$ 的回返差为 $83801927/45475000000$。

深度先验相等时，完整编号连同回返位给出的优势为 $\sum_q|x_q-cy_q|/24$。正类回返或负类未回返就判为两步，其余判为一步。该决策只需要编号的符号类。若一类混入两个相反符号，有符号差相加后取绝对值会严格损失优势。对十二个绝对值求和即得上式。在平滑分箱的先高度、后分辨率极限中，所有反对称块除以 $H/N(H)$ 后趋于零，故对 $|c|\le1$，两种平均差在二次兰道尺度的极限仍由上一命题给出。[完整推导与十二条射线逐项复算](https://github.com/the-omega-institute/trureturing-experiments/blob/aef15d6e7ded2cc9fced2d5ce8bdffdb3c63950a/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/reflected-sign-memory.md)
:::

**同一条匿名射线能否留下门深度的信息？** 在前述十二射线实验中，等概率抽取一条射线 $q$，制备两个独立信号。两者使用同一条射线、同一隐藏深度 $j\in\{1,2\}$，各自重新抽取门历史。在每个二步历史内，两个反射符号的相关系数为 $c\in[-1,1]$。观察者只收到两个回返位 $X_1,X_2$。以下概率均使用前述一万个正零点记录的离散分箱。[十二射线的反射记忆](#prop-ou-reflection-memory-returns)

两种“等价”可由制备和读出规程直接区分。固定门满足 $G_{65}\circ G_{14}=G_{910}$，对每一个带符号输入给出同一输出。又因 $14\cdot65=910$，固定同一零点纵坐标 $\gamma$ 时，两步的复相位乘积等于直接路径的相位。只读这个固定门的输出，重复制备仍给出相同的输出分布。十二射线实验则每次抽取随机门历史，在 $c_*$ 相等的是对射线取平均后的一次回返率。复用射线使二次报告得以测到条件回返率的二阶矩。这里的深度计数的是所施门数；比较固有时还需指定沿路径累计的时钟量。[固定门的正交拼接与相位](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-arcs-splice)

::: {.proposition #prop-ou-shared-preparation-returns title="共享匿名射线时两次回返的极小极大判别" status="written-proof" proof="pf-ou-shared-preparation-returns" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Can repeated preparations reveal the hidden depth without a ray label?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1643"}
取两种深度的先验概率各半。两位相同猜一步、相异猜两步，在 $c\in[-1,1]$ 上的最坏成功概率为
$$
\frac12+\frac{5354042867}{5000000000000000}.
$$
任何只读这两个位的随机化判别都无法提高这个保证值。在 $c_*=1705/1819$，单次回返对两个深度都服从参数 $1/4$ 的伯努利分布。每次独立重抽射线时，任意多个报告在两个深度的联合分布都相同。若始终沿同一隐藏射线独立重复制备，则有判别规则使成功概率随制备数趋于一。
:::

::: {.proof #pf-ou-shared-preparation-returns}
记一步和两步在射线 $q$ 上的回返率分别为 $p_q$ 和 $p_q+x_q-cy_q$，其中 $x_q,y_q$ 取自前述十二射线表。在给定射线和深度后，两位独立。若条件回返率为 $r$，两位相同的概率为 $A(r)=r^2+(1-r)^2$。用 $\mathbb E_q$ 表示对十二条射线的等权平均，两步减一步的相同概率差为
$$
G(c)=\mathbb E_q[A(p_q+x_q-cy_q)-A(p_q)]
=\frac{-492295796373+363792263614c+6503951c^2}{60000000000000000}.
$$
在整个区间内 $G'(c)>0$，且 $G(1)=-5354042867/2500000000000000$。所述规则的成功概率为 $(1-G(c))/2$，在 $c=1$ 取到最小值。此时单次回返均值的两步减一步之差为 $m=-114/300000000$。联合结果 $11,00$ 的概率差分别为 $G(1)/2+m$ 和 $G(1)/2-m$，均为负。结果 $01,10$ 的概率差均为 $-G(1)/2>0$。因此在 $c=1$，该规则对每个结果都选择似然较大的深度，给出了所有规则最坏成功概率的上界。

在 $c_*$，每次重抽射线使各报告独立且均值同为 $1/4$。复用一条射线时，$11$ 的概率改由条件回返率的二阶矩给出，两步减一步为 $-41717226411968879/33087610000000000000000$。取两个深度的条件回返率集合，其最小跨集距离为 $\delta=1584953/11368750000>0$。将 $n$ 次回返的经验频率判给最近的集合，出错需频率偏离其条件均值至少 $\delta/2$。条件方差至多为 $1/(4n)$，切比雪夫不等式给出对每条射线都成立的误差上界 $1/(n\delta^2)$。[十二条射线的推导及精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/3d448f49132fed0c62eae847b96f65c4cca660e2/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/shared-preparation.md)
:::

**胜出三维码中的最优量子态是否唯一？** 回到前文的一次调用兰道优势。固定 $L=\{0,1,4,5\}$ 的一个联合本征态，将信号限制到它的三维正交补。去掉哪个本征态可用 Pauli 平移互换。以下把缺失字符平移为平凡字符，其余三条字符按 $1,2,3$ 排列。

::: {.proposition #prop-ou-stabilizer-signal-uniqueness title="固定三维稳定子码中最优约化信号态的唯一性" status="written-proof" proof="pf-ou-stabilizer-signal-uniqueness" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Uniqueness of the full signal state on the winning three-dimensional stabilizer support" request="https://github.com/the-omega-institute/trureturing-requests/issues/1644"}
每个上述固定三维码中，首阶优势在全体复约化信号密度矩阵上有唯一的最大点。该密度矩阵在稳定子基底上对角，三个对角概率均严格为正。任何最优纯化的施密特秩均为三。四种缺失字符对应的解由 Pauli 平移互相给出。
:::

::: {.proof #pf-ou-stabilizer-signal-uniqueness}
沿用前文[稳定子支撑的优势界](#prop-ou-stabilizer-reference-optima)。对角概率 $p$ 的目标为 $F(p)=\sum_c\|D_pH_cD_p\|_1/4$，其中 $D_p=\operatorname{diag}(\sqrt{p_k})$。在陪集代表 $c=0,2,8,10$ 上取 $i=\lfloor c/4\rfloor$、$j=c\bmod4$，写 $a_i=\lambda_{2,i}$、$b_j=\lambda_{3,j}$。权重的 Walsh 变换给出
$$
H_c=\begin{pmatrix}m&0&r\\0&m&t\\r&t&m\end{pmatrix},\qquad
8m=a_i+a_{i+1}+b_j+b_{j+1},\quad 8r=a_i-a_{i+1},\quad 8t=b_j-b_{j+1}.
$$
三个特征值为 $m,m\pm\sqrt{r^2+t^2}$。代入已认证的边缘谱，四块的正负惯性依次为 $(0,3),(2,1),(1,2),(3,0)$。内点处与 $D_p$ 作合同变换保留惯性。两块混合谱的 $r,t$ 均非零，唯一异号特征值 $\lambda$ 与 $m$ 异号。由 $(mp_k-\lambda)z_k=-h_k\sqrt{p_kp_3}\,z_3$（$k=1,2$，$h_1=r,h_2=t$），该特征线上三个坐标均非零。

固定内点 $p$，置 $A_c=D_pH_cD_p$、$E=D_qD_p^{-1}$。将 $A_c$ 写成正负两部之差得到 $\|EA_cE\|_1\le\operatorname{tr}(E|A_c|E)$。右边关于 $q$ 是仿射的，并在 $q=p$ 取等。等号恰在两部变换后支撑正交时成立，即 $A_{c,+}^{1/2}E^2A_{c,-}^{1/2}=0$。对 $c=2$，这迫使对角矩阵 $E^2$ 保持满支撑的负特征线，故 $E^2$ 为标量，概率归一化给出 $q=p$。于是两个不同内点的中点值严格大于它们的平均。边界至多支撑两个字符，其比在 $L$ 中某非零元素上平凡，故两者同属一个二维 Pauli 特征空间。前文界给出边界优势小于 $0.02784147550007781$，而内点 $(7,14,19)/40$ 的值超过 $0.02866518894$。连续性、紧致性与严格凹性给出唯一内点最优概率。[对角概率的完整证明](https://github.com/the-omega-institute/trureturing-experiments/blob/c2873fbf726424e5d91b6080e3ac3ac8aa347132/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/stabilizer-probability-uniqueness.md)

任意最优密度矩阵 $\rho$ 经 $L$ 平均后仍最优，因此其对角就是上述 $p$。令 $|\Omega\rangle=\sum_{k=1}^3|k,k\rangle$，将带权 Pauli 施于第一因子，得 $J=\sum_g w_g(P_g\otimes I)|\Omega\rangle\langle\Omega|(P_g^\dagger\otimes I)$。写 $A=(I\otimes D_p)J(I\otimes D_p)$，$E=I\otimes(\sqrt{\rho^\top}D_p^{-1})$，$G=E^\dagger E$。四个互相正交的空间 $V_c=\operatorname{span}\{P_c|k\rangle\otimes|k\rangle\}$ 承载 $A$ 的四块 $A_c$，因为每个 $P_c$ 对字符作不同的平移。$|A|$ 也分成这四块，每块作信号偏迹后为对角矩阵。$D_p^{-1}\rho^\top D_p^{-1}$ 对角元均为一，故 $\operatorname{tr}(G|A|)=\|A\|_1$。最优性给出 $\|EAE^\dagger\|_1=\|A\|_1$。再用同一正负支撑等号条件，$G$ 必须保持 $A$ 的负特征空间。

整个 $V_0$ 属于负空间。对每个 $|k,k\rangle$，$G|k,k\rangle$ 在其他每个陪集上的投影至多沿一条坐标轴，因为固定 $k$ 后各 $j\ne k$ 的 $|k,j\rangle$ 属于不同的平移。$V_2$ 的负空间是一条满支撑直线，$V_8$ 的负空间与一条满支撑直线正交，$V_{10}$ 全正，三者的负空间都不含坐标轴。因此这些投影全为零，$\rho$ 的全部非对角元随之为零。此论证也适用于奇异的候选 $\rho$，从而确定最优态及其施密特秩。[完整复密度矩阵的证明与四块谱证书](https://github.com/the-omega-institute/trureturing-experiments/blob/60b01ce9e200144f1666692c93de79a303dde8de/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/stabilizer-signal-uniqueness.md)
:::

**隐藏脉冲由素数钟选出时，终点能否辨别两条路线？** 对 $VU=W$ 的正交拼接，把同一脉冲置于直接路线 $WP$ 或分步路线 $VPU$。两条路线的地址乘积相同，在共同零点处积累相同的素数相位。用同一个带符号纵坐标 $\gamma$ 的底数 $2,3$ 时钟选择双侧脉冲的左右旋子，地址保持隐藏。撤去终点共同作用 $W$ 后，两个作用分别是 $P$ 和 $U^\dagger PU$。[均匀隐藏脉冲](appendix-g-prototile-reference-clocks.md#prop-ou-native-pulse-tags)

::: {.proposition #prop-ou-native-prime-clock-click title="共同零点选择的脉冲留下可见的终点概率差" status="written-proof" proof="pf-ou-native-prime-clock-click" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Can a zeta-clock pulse distinguish the native splice when its label is hidden?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1646"}
制备四维信号与四维参照的归一化最大纠缠态。在双侧算子基的一个因子上投影到 $(e_1+e_2)/\sqrt 2$，另一因子取恒等算子。记所测一侧的直接点击率减去分步点击率为 $\Delta_p$。对 Odlyzko 的零点表 zeros1 中前一万个正纵坐标及其负值等权取样。以 $\lfloor8\gamma\log(p)/(2\pi)\rfloor\bmod 8$ 选取按字典序排列、负号在前的符号三元组。底数 $2$ 的两率依次为 $4571/20000$、$5337/20000$，相差 $-383/10000$。底数 $3$ 的两率为 $4427/20000$、$67/250$，相差 $-933/20000$。

高度实验用阶数 $M$ 的费耶尔和光滑化八个分箱示性函数并抽取脉冲。以 $N(H)$ 表示按重数计入 $0<\gamma\le H$ 的正纵坐标数，各与其负值配对。对 $p\in\{2,3\}$ 有
$$
\lim_{M\to\infty}\lim_{H\to\infty}\frac{N(H)}H\Delta_p(H,M)
=-\frac{\log p}{2\pi^2}\left(\arctan(p^{-1/2})+\arctan(p^{-1})\right)<0 .
$$
:::

::: {.proof #pf-ou-native-prime-clock-click}
在四元数基 $(e_0,e_1,e_2,e_3)=(1,i,j,k)$ 上，十六个算子 $q\mapsto e_iq\bar e_j$ 的归一化贝尔输出正交。若左右单位旋子为 $s,t$，则输出的坐标是 $s_i t_j$。另一侧的模方和为一。写所读旋子为 $(1,x,y,z)/2$，直接点击率为 $(x+y)^2/8=(1+xy)/4$。共轭后的符号依次为 $(-y,z,-x)$，分步点击率为 $(1-yz)/4$，故 $\Delta_p=(\mathbb E[xy]+\mathbb E[yz])/4$。反射非边界纵坐标会同时翻转三个符号并保留两个乘积。表中每个正记录用半径 $3\cdot10^{-9}$ 的区间包围，验证分箱后求和即得有限概率。

按本章的位序，$xy,yz$ 是均值为零的掩码 $3,6$。固定 $M$ 时，对有限傅里叶和的非零谐波逐项使用固定底数兰道定理，再令 $M\to\infty$。置 $r=p^{-1/2}$，两个掩码的泊松平均分别为 $4\arctan(r)/\pi$ 与 $4\arctan(r^2)/\pi$。乘上兰道因子 $-\log p/(2\pi)$ 与投影因子 $1/4$ 即得极限。该观测读取干预后的终点分布。比较沿路固有时还须给出时钟。[已形式化的固定底数兰道定理](appendix-c.md#thm-ou-fixed-base-landau-cutoff) · [两只钟的推导和区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4fe6ee0ee81a514387ae27d05a86f431112aa076/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/native-prime-clock-click.md)
:::

**若同一个隐藏脉冲可重复调用，观察者最终能读出多少路线信息？** 延续上述素数钟实验，等先验选定一条路线，所有调用均只开放终端通道。把两次不同调用所用脉冲是否来自同一条零点记录，作为实验条件。[单次点击与分箱](#prop-ou-native-prime-clock-click)

::: {.proposition #prop-ou-native-pulse-persistence title="固定脉冲的最优判别率与重抽脉冲的九次点击" status="written-proof" proof="pf-ou-native-pulse-persistence" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Does repeating the same hidden prime-clock pulse reveal the route?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1647"}
从上述两万条带符号记录等概率选取一条，并在每次调用时复用其脉冲。即使允许任意有限次数的自适应调用，最优路线判别率也恰为 $11293/20000$，三次并行调用即可达到。若在每次调用前独立重抽一条记录，同一底数 $3$ 的终端投影重复九次，就首次使该投影的最优判别率超过这个上界。两种实验的单次调用分布相同。
:::

::: {.proof #pf-ou-native-pulse-persistence}
撤去共同末门后，令 $p$ 是直接路线 64 种脉冲的分布。分步路线的分布为 $\pi_*p$，其中 $\pi$ 在左、右标号上同时作置换 $(0\,5\,6)(1\,7\,2)$。给定复用的终端脉冲，两条路线的条件观测规程相同。即使直接告知脉冲标号，最优成功率也只有 $1/2+\|p-\pi_*p\|_1/4$。区间分箱认证的计数差有 24 项为正、36 项为负、4 项为零，绝对计数差之和为 5172，得到所述上界。

用二阶复矩阵表示四元数后，双侧作用 $q\mapsto s q\bar t$ 的两个量子比特因子分别由 $s$ 与复共轭的 $t$ 控制。三次调用可在两侧分别读出所属射线。在每一侧的三个量子比特中取四维全对称空间，再加上前两比特为单态、第三比特任意的二维空间。制备这个六维空间上归一化投影的纯化。两个候选旋子的相对变换若有迹 $z$，则两个输出的内积是 $((z^3-2z)+z)/6$，两项分别来自对称立方和单态分量。不同候选射线给出 $z\in\{0,1,-1\}$，其输出正交。于是可以读出双侧标号并按较大计数选择路线，达到上界。[三次调用的旋子读出](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md)

独立重抽时，在给定路线下的点击为独立伯努利试验，参数分别为 $a=4427/20000$、$b=67/250$。对 $n$ 次报告按点击数判决，最优成功率为
$$
\frac12+\frac14\sum_{k=0}^n {n\choose k}
\left|a^k(1-a)^{n-k}-b^k(1-b)^{n-k}\right|.
$$
用有理数求和，八次的成功率位于 $(0.55928054,0.55928055)$，九次位于 $(0.56508428,0.56508430)$。九次时，点击数至多为二就选直接路线，否则选分步路线。增加报告时总可忽略新增报告，故九次是此投影越过固定脉冲上界的最小次数。[有限计数与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ace639dab34b7460cfca8a089baa86da02a0decb/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/native-pulse-persistence.md)
:::

**需要多精细的角分辨率才能判定隐藏标号来自哪条路线？** 在复用脉冲实验中，令 $I_i=[i/8,(i+1)/8)$。在同一带符号零点上，用两个分箱示性函数的 $M$ 阶费耶尔和分别独立抽取左右标号，随后固定这对标号供所有调用使用。记直接路线在地址 $(i,j)$ 的概率减去分步路线的概率为 $d_{ij}(H,M)$，其中 $N(H)$ 计入高度 $H$ 以内的正纵坐标及其重数。[固定隐藏脉冲的最优决策](#prop-ou-native-pulse-persistence)

::: {.proposition #prop-ou-native-landau-cutoff title="六十四个原生地址的渐近判决从费耶尔阶数 102 起一致" status="written-proof" proof="pf-ou-native-landau-cutoff" repository="https://github.com/the-omega-institute/trureturing-experiments" source="At which angular resolution does the persistent native-pulse decision stabilize?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1648"}
设 $r_p=p^{-1/2}$，$m^M_{p,i}$ 是将圆周泊松核第 $k$ 次谐波乘以 $(1-|k|/(M+1))_+$ 后在 $I_i$ 上的质量。以 $\pi_0=(0\,5\,6)(1\,7\,2)$ 表示上一实验的标号置换。固定 $M$ 时有
$$
\lim_{H\to\infty}\frac{N(H)}H d_{ij}(H,M)
=D_2^M(i)+D_3^M(j),\qquad
D_p^M(i)=-\frac{\log p}{16\pi}\bigl(m^M_{p,i}-m^M_{p,\pi_0^{-1}i}\bigr).
$$
再令 $M\to\infty$。在 $j\in\{2,5\}$ 或者 $i\in\{2,5\},\ j\notin\{0,7\}$ 时选择直接路线，在 $\{3,4\}^2$ 上平局，其余地址选择分步路线。这个判决与两万条有限带符号记录的判决逐个一致。以 $N(H)/H$ 缩放的最优成功率超过 $1/2$ 的部分，在该有序极限中位于 $(0.06375412425294,0.06375412425295)$。使所有更高或相等阶数的固定阶高度极限都给出上述判决的最小阶数是 $102$。
:::

::: {.proof #pf-ou-native-landau-cutoff}
分箱的常数傅里叶系数是 $1/8$。在固定 $M$ 的有限傅里叶和中，同时含两个非零指数 $a,b$ 的项对应底数 $2^a3^b$ 或其大于一的倒数。由唯一分解，该底数不可能是整数素数幂，故混合项的高度系数为零。单一底数的第 $k\ne0$ 次谐波系数为 $-(\log p)r_p^{|k|}/(2\pi)$，再乘另一侧的 $1/8$，便得上式。公共反射保留偶泊松核。[固定底数兰道定理](appendix-c.md#thm-ou-fixed-base-landau-cutoff)

去掉费耶尔乘子后，泊松核从零到 $i/8$ 的积分是 $\pi^{-1}\arctan(((1+r_p)/(1-r_p))\tan(\pi i/8))$，适用于 $i=1,2,3$。结合反射与半圆质量 $1/2$，区间运算给出 24 个正差、36 个负差与四个固定点平局。非零绝对差的最小值大于 $0.00002348259$，按绝对值求和再除以四得到成功率的系数。费耶尔乘子在第 $k$ 项造成的衰减至多为 $k/(M+1)$。用两个分箱端点正弦增量之差至多为四，全部误差由
$$
\frac1{M+1}\sum_{p=2,3}\frac{\log p}{4\pi^2}\frac{r_p}{1-r_p}<\frac{0.080402}{M+1}
$$
控制。该界在 $M\ge4096$ 时小于上述最小差。用八分圈端点正弦值逐阶核算 $1$ 至 $4095$，从 $102$ 起所有符号均吻合。阶数 $101$ 时，$\{2,5\}\times\{0,7\}$ 上的四个差仍为正，下一阶变负。四个平局地址对每个高度都由置换固定。[有限区间证书与重放](https://github.com/the-omega-institute/trureturing-experiments/blob/b27c85642a67d63944b477e0defb9ad6c3bf6380/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/native-persistent-landau.md)
:::

**可以用中途控制把三次查询缩短成两次吗？** 在同一份含正负虚部的 20,000 条记录上，两条路径有相同先验概率。实验为每次查询重复使用同一个未知的四维终端通道。观察者可以存储量子态，并按早先的测量结果选择已知的中间操作。[持续脉冲的终端判别](#prop-ou-native-pulse-persistence)

::: {.proposition #prop-ou-adaptive-pulse-minimum title="达到持续脉冲完全标签成功率的最少正向查询次数" status="written-proof" proof="pf-ou-adaptive-pulse-minimum" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Do two adaptive queries recover the exact persistent-pulse route advantage?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1647"}
在上述实验中，达到 $11293/20000$ 成功率至少需要三次正向查询。三次并行查询即可达到此值。
:::

::: {.proof #pf-ou-adaptive-pulse-minimum}
设标签 $i$ 对应门 $T_i$，两条路径在该标签的记录数之差为 $d_i$。要达到完全标签成功率，观察者必须把全部 24 个正差标签与全部 36 个负差标签区分开。把制备纯化，将中途测量的记录保存在辅助系统中。记初态为 $\sum_a |a\rangle|\psi_a\rangle$，中途等距映射把 $|b\rangle|\psi_a\rangle$ 送到 $\sum_c |c\rangle|v_{cba}\rangle$。这些记忆向量的格拉姆矩阵 $X$ 满足 $\operatorname{tr}_c X=I_b\otimes\rho$，其中 $\rho_{aa'}=\langle\psi_a|\psi_{a'}\rangle$，$\operatorname{tr}\rho=1$。

按末次输出 $h$ 排行、按 $(c,b,a)$ 排列，构造矩阵 $J_i[h,cba]=(T_i)_{hc}(T_i)_{ba}$。每一对异号标签的末态必须正交，故 $\sum_h J_i[h,:]XJ_j[h,:]^\top=0$。门矩阵均为实数，可以取 $X,\rho$ 的实部。把各 $J_i$ 展为 256 维向量，正差、负差两组张成空间的维数分别为 22、34，交空间维数为 8。交空间映入两个相互正交的末态空间，所以像为零。将八个基向量各还原成四行，得到 $X$ 的核中的 32 行，秩为 28。令 $N$ 的行构成它们公共零空间的一组基，便有 $X=N^\top YN$，其中 $Y$ 为 36 阶实对称矩阵。

将 864 条异号正交条件、136 条偏迹条件和迹一条件列为线性方程。$Y,\rho$ 共有 676 个实变量。有理消元得到系数秩 358、增广秩 359，故两次查询无法达到此成功率。仅用一次查询的方案也可用一个独立系统补作第二次查询。前述三次并行读出给出上界。[原文与精确整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b141ed5ba1854065279ee0cf95183c5b6b43d347/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/two-query-native-pulse.md)
:::

**不作费耶尔平滑时，有限零点表的路线判决在哪些窗口与高度极限一致？** 对前 $n$ 条正纵坐标及其公共反射各取一次，以同一条带符号记录驱动两侧素数钟。用 $d_{ij}$ 表示直接与分步两种路线在该地址的计数差。逐个比较全部 64 个差的正、负、零三种符号。[有序极限的地址判决](#prop-ou-native-landau-cutoff)

::: {.proposition #prop-ou-native-prefix-signs title="十万个硬分箱前缀的符号区间与反射相关性阈值" status="written-proof" proof="pf-ou-native-prefix-signs" repository="https://github.com/the-omega-institute/trureturing-experiments" source="How often does the limiting native route rule survive an unsmoothed zero window?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1650"}
在指定的 Odlyzko zeros1 表中，$1\le n\le100000$ 有 6807 个前缀与有序极限的符号全部一致，组成 30 个连续区间。含 $n=10000$ 的区间为 $9954$ 至 $10060$。最长区间为 $13904$ 至 $16598$，最后一个区间为 $22824$ 至 $22828$，端点均计入。取全部 $100000$ 条正记录时，仅 $(2,0)$ 与 $(5,7)$ 反号，各多出 55 个直接路线记录。等先验下，复用固定脉冲的最优成功率为 $1/2+9539/200000$。采用极限判决使成功率降低 $11/40000$。

现在保留全部正记录与相同的单侧边际，在两个钟上使用独立于所取正记录的一对公平符号，二者相关系数为 $c\in[-1,1]$。最优成功率为
$$
\frac12+\frac{119}{2500}+\frac{\max(37|c|-18,0)}{200000}.
$$
:::

::: {.proof #pf-ou-native-prefix-signs}
把每条正记录放在半径 $3\cdot10^{-9}$ 的区间内。对 $p=2,3$ 验证在正纵坐标及其负值处的 $4\gamma\log p/\pi$ 各自能唯一取整，两取整值之和为 $-1$。每读到地址 $z$，将 $d_z$ 加一，将原生置换像处的 $d_{\pi_0z}$ 减一。加入一对记录后更新符号与连续一致区间，便得上述精确计数。符号比较把意外出现的零差也计为不一致。对有 $2n$ 条带符号记录的窗口，误判一个计数差为 $d$ 的地址会损失 $|d|/(4n)$ 的成功率。因此末端两次反号给出 $110/400000$ 的损失。

在末端窗口，反射符号相反时的差为 $d_{7-i,j}$，因为原生置换与逐位取补交换。相关取样使每个地址以 $1/(2n)$ 为单位的概率差变成
$$
\frac{d_{ij}+d_{7-i,j}}2+c\,\frac{d_{ij}-d_{7-i,j}}2.
$$
在 $\{2,5\}\times\{0,7\}$ 的四个地址上，公共符号给出的差按字典序为 $55,-19,-19,55$。改变相关系数后，对角两点的差为 $18+37c$，另两点为 $18-37c$。其余非固定地址的截距绝对值均严格大于斜率绝对值，四个固定地址对所有 $c$ 均平局。对全部计数差的绝对值求和再除以 $8n$，得到上式中超过 $1/2$ 的部分。[前缀、末端计数与相关阈值的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b5ba8169b9118210edf317d4fb57216fb23355b9/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/native-pulse-prefixes.md)
:::

**零点高度越高，需要多少次独立抽样才能分辨同一对路线？** 固定一条未知路线，先验各半。在费耶尔阶数 $M$ 下，每次重新抽取一个带符号零点，并在给定零点时独立抽取底数 $2,3$ 两个标号。一次抽样内对同一脉冲并行调用三次，可完整读出终端标号。因而 $n$ 次独立抽样用到 $3n$ 次门调用。给定全部标号后，实验报告的分布与路线无关。[固定脉冲标号的读出](#prop-ou-native-pulse-persistence)

::: {.proposition #prop-ou-native-renewal-information title="独立脉冲的判别成本与每次抽样保留的标号信息" status="written-proof" proof="pf-ou-native-renewal-information" repository="https://github.com/the-omega-institute/trureturing-experiments" source="How many independently renewed native pulses preserve route discrimination at growing height?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1651"}
设 $\epsilon_H=H/N(H)$，$N(H)$ 按重数计正纵坐标。令 $d_x$ 为地址 $x$ 的直接与分步概率差除以 $\epsilon_H$ 后，先令 $H\to\infty$、再令 $M\to\infty$ 的极限。若 $n(H)\epsilon_H^2\to\lambda\in(0,\infty)$，在同一有序极限下，完整标号的最优成功率趋于
$$
\Phi\!\left(\frac{\sqrt{\lambda J}}2\right),\qquad J=64\sum_x d_x^2\in(0.10119091080,0.10119091082),
$$
其中 $\Phi$ 为标准正态分布函数。当 $n\epsilon_H^2$ 趋于零或无穷时，成功率分别趋于 $1/2$ 或 $1$。

对每次读出的标号使用同一个确定性编码，要保留全部系数 $J$，恰需十六个输出值。四比特编码 $(\min(i,7-i),\min(j,7-j))$ 达到此界。若只存一比特，查询该地址是否属于 24 个 $d_x>0$ 的地址，系数位于 $(0.06936897466,0.06936897468)$。在确定性的一比特编码中，只有交换这两个输出值仍能达到同一最优值。
:::

::: {.proof #pf-ou-native-renewal-information}
固定 $M$，记单个标号在两路线下的分布为 $P,Q$。各地址概率均趋于 $1/64$，且 $(P_x-Q_x)/\epsilon_H\to d_x^M$。令 $z_x=(P_x-Q_x)/Q_x$，则 $\mathbb E_Q z=0$，$\max_x|z_x|=O(\epsilon_H)$。写 $J_M=64\sum_x(d_x^M)^2$。展开 $\log(1+z)$，在 $Q$ 下其均值为 $-\epsilon_H^2J_M/2+o(\epsilon_H^2)$，方差为 $\epsilon_H^2J_M+o(\epsilon_H^2)$。在 $P$ 下均值首项反号，方差首项相同。独立增量一致有界于 $O(\epsilon_H)$，故 $J_M>0$ 时三角阵中心极限定理给出总对数似然比的两个正态极限，均值为 $\pm\lambda J_M/2$，方差为 $\lambda J_M$。在零处判决并令 $M\to\infty$ 即得公式。单次亲和系数 $\sum_x\sqrt{P_xQ_x}=1-\epsilon_H^2J_M/8+o(\epsilon_H^2)$ 在独立抽样下相乘，其总变差界给出两个极端尺度的结论。[兰道系数与极限顺序](#prop-ou-native-landau-cutoff)

将输出标号分为若干类 $S$ 后，每类的极限质量为 $|S|/64$。相应系数为 $\sum_S(\sum_{x\in S}d_x)^2/(|S|/64)$。柯西不等式的等号要求每类内部的 $d_x$ 全部相同。两坐标的反射各自保留 $d_x$，十六个反射类的系数经区间运算验证两两不同。对大小固定为 $k$ 的一比特正类，系数取决于类内系数之和的平方，故只需检查已排序地址中最大的或最小的 $k$ 项。对互补类交换标记后，检查 $1\le k\le63$ 的上端前缀，恰得上述严格最优划分。随机化编码是确定性编码的混合。由 $v^2/t$ 的联合凸性，随机化也无法提高其系数。[原稿与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/1da951da9440d25d2c786f6fcc7c64cb16fd7cd9/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/native-renewal-information.md)
:::

**角分辨率会改变最少查询次数吗？** 固定费耶尔阶数 $M$，把同一对零点标签选定的脉冲用于所有查询。设 $D_{ij}^{M}$ 为直接与分段路径在标签 $(i,j)$ 的概率差乘以 $N(H)/H$ 后的高度极限。两条路径先验等权，比较目标是知道完整标签能取得的一阶优势 $\sum_{ij}|D_{ij}^{M}|/4$。[固定阶数的判决系数](#prop-ou-native-landau-cutoff)

::: {.proposition #prop-ou-fejer-query-transition title="角分辨率决定持续脉冲判别的一阶最少查询次数" status="written-proof" proof="pf-ou-fejer-query-transition" repository="https://github.com/the-omega-institute/trureturing-experiments" source="How many terminal queries attain the complete Landau decision at each angular resolution?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1652"}
允许观察者以任意记忆和已知中间操作查询终端通道。要达到完整标签的一阶优势，$M=0$ 时最少需要零次正向查询，$1\le M\le101$ 时恰需两次，$M\ge102$ 以及先取高度再取分辨率的极限中均恰需三次。达到这些界的查询均可并行。
:::

::: {.proof #pf-ou-fejer-query-transition}
令 $A=\{2,5\}$。按固定阶数的有限调和和式对每个非固定地址作区间运算，$1\le M\le101$ 的正系数地址恰为 $i\in A$ 或 $j\in A$，四个固定地址 $\{3,4\}^2$ 平局。两次并行调用给双侧旋子的每一侧各提供两个量子比特。在每侧的自旋零单态与自旋一向量表示中，制备 $\tfrac12|\mathrm{singlet}\rangle+\tfrac{\sqrt3}{2}|n\rangle$，其中 $n=(-1,1,-1)/\sqrt3$，然后投影回该态。共轭因子上将制备和测量一起取共轭。$A$ 对应的旋转轴为 $\pm n$，回返振幅为一。其他轴 $m$ 满足 $(m\cdot n)^2=1/9$，且旋转角的余弦为 $-1/2$，所以 $n^\top R_m n=-1/3$，回返振幅 $1/4+(3/4)n^\top R_m n$ 为零。两侧只要有一侧回返就判为直接路径。一次调用时，异号标签 $(0,2)$ 与 $(0,0)$ 左门相同，右侧相对门的两个特征值实部均为 $1/2$，任意输入与参考均无法使两输出正交。

到 $M=102$，$A\times\{0,7\}$ 的四个地址改选分段路径。此前的阶数界保证此后各阶及顺序极限的符号分区均与有限记录表相同，故可直接应用[两次自适应查询的秩障碍](#prop-ou-adaptive-pulse-minimum)。三次并行调用读出整个脉冲。允许策略随高度或分辨率改变也得到相同界限。固定查询次数时可将记忆限制在有限个输入输出指标对应的记忆向量的张成空间，因而可行判决向量集紧，线性目标对有限个系数的最优值连续。$M=0$ 时脉冲均匀，两条路径给出同一分布。[推导与低阶符号复算](https://github.com/the-omega-institute/trureturing-experiments/blob/941429c9a56b2347080f3c20a0cd44a707dc06f5/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/fejer-query-transition.md)
:::

**若把每次门调用都计入成本，一次调用能提取多少路线信息？** 每一组独立抽取一个隐藏双侧脉冲，在组内可对它调用预定的 $k$ 次，组末测量并输出经典记录。若结果 $y$ 的无偏基准概率为 $p_y$，直接与分步路线的渐近概率差系数为 $b_y$，则该记录的局部信息为 $\sum_{p_y>0}b_y^2/p_y$。[完整标号的信息系数](#prop-ou-native-renewal-information)

::: {.proposition #prop-ou-native-one-call-information title="独立测量的固定大小调用组中，一次调用即可达到最优的单位调用信息" status="written-proof" proof="pf-ou-native-one-call-information" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Which readout extracts the most route information for each gate call?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1653"}
在上述素数钟的有序兰道极限中，令完整标号的信息系数为 $J$。对任何固定的一次调用制备、辅助系统与终端测量，信息至多为 $J/2$。四维贝尔制备后作一个固定的投影测量即可达到 $J/2\approx0.0505954554051$。在对同一抽样调用 $k\ge2$ 次并独立测量各组的规程中，每次调用的信息至多为 $J/k$。因而允许选择组大小时，每次调用可达到的最大系数仍为 $J/2$。
:::

::: {.proof #pf-ou-native-one-call-information}
写 $d_{ij}=u_i+v_j$ 为 64 个地址的直接与分步概率差系数，其中 $\sum_i u_i=\sum_j v_j=0$，且两个数组在各自的反射下不变。令 $s_i=(1,x_i,y_i,z_i)/2$ 为八个单位四元数。归一化 Choi 表示中的脉冲输出向量是 $s_i\otimes s_j$。设 $X=\sum_i u_i s_i s_i^\top$、$Y=\sum_j v_j s_j s_j^\top$。由于 $\sum_i s_i s_i^\top=2I_4$，Choi 概率差的首阶算子为 $B=2(X\otimes I_4+I_4\otimes Y)$，基准态为 $I_{16}/16$。两个实对称矩阵各有实正交本征基。每个乘积本征向量都是两个实单位四元数的张量，因而是一个双侧酉门的归一化 Choi 态。

令 $\lambda_\ell$ 为 $B$ 的本征值。若某协议作用于第 $\ell$ 个本征酉门时的输出分布是 $K(y\mid\ell)$，则线性性给出 $p_y=\sum_\ell K(y\mid\ell)/16$ 和 $b_y=\sum_\ell\lambda_\ell K(y\mid\ell)$。对每个输出用加权柯西不等式可得信息至多为 $16\sum_\ell\lambda_\ell^2$。贝尔制备配合上述本征基测量达到等号。同奇偶性的不同符号三元组给出正交四元数，不同奇偶性的重叠模方为 $1/4$。反射交换两种奇偶性，故 $u$ 在每个奇偶类上总和为零，$v$ 亦然。由此 $\operatorname{tr}(X^2)=\sum_i u_i^2$，$Y$ 同理。两个矩阵都无迹，于是
$$
16\operatorname{tr}(B^2)=256\left(\sum_i u_i^2+\sum_j v_j^2\right)=J/2 .
$$
最后一步来自 $J=64\sum_{ij}(u_i+v_j)^2$。对于预定的 $k$ 次同脉冲调用，给定完整标号后，测量结果的条件分布与路线无关。故每组的信息至多为 $J$，除以 $k$ 即得单位调用的界。[谱分解与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/c2c3abc7b555aac989c66891df740d218905590e/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/native-one-call-information.md)
:::

<a id="ou-prime-complex-window-address-tradeoff"></a>

**复读数下，多读一次能把最大地址降到多少？** `MODEL` 比较 $\zeta$ 与 $\zeta L(\cdot,\chi)$，其中 $\chi$ 是模 $7$ 的本原三次特征，$\chi(3)=e^{2\pi i/3}$。用临界线结论取得两种制备的全部带符号非平凡零点纵坐标，按解析重数计。对每个标签 $n=p^k$，谱测试函数取 $\eta\operatorname{sinc}^2(\eta y/2)e^{iy\log n}$，使其傅里叶变换为以 $\log n$ 为中心、半宽 $\eta$ 的三角窗，其中 $\operatorname{sinc}(v)=\sin(v)/v$，在零点取连续值。取各制备自己的显式公式背景减去零点和，保留复读数两分量。当窗内仅本地址有非零权时，所得系数为 $w_nc_n$，其中 $w_n=(\log p)/\sqrt n$，两种制备的 $c_n$ 分别为 $1$ 和 $1+\chi(p)^k$。[三角窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window) · [经典与狄利克雷临界线结论](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

每种制备拟合 $a_nw_nc_ne^{i(\beta+t\log n)}$。各拟合有独立的相位原点 $\beta$ 和延迟 $t$，相对延迟不限，增益 $a_n\ge a_0>0$ 可逐标签变化。每个拟合可舍去一个标签，在其余标签上，误差复数的模至多为 $E$。两套预测在共同保留的标签上相距至多 $2E$ 时，中点可作共同报告。只由一套保留的标签沿用该套的预测。

`ARGUED / CERT` 保留 $2,3,5,7,11,13$，加测的地址限于 $p^k$（$k\ge2$）。加四个标签时，要有统一的正误差裕量，最大地址至少为 $512$，由 $25,27,49,512$ 达到。加五个标签时，最大地址最低为 $49$，可选 $4,8,9,27,49$。在达到 $49$ 的六种配置中，$8,27,49$ 共用，另外两项取自 $4,9,16,25$。所示两组标签的最大公共三角窗半宽分别为 $\log(512/509)$ 和 $\log(49/47)$。边缘的原子权为零，半宽可取到该间距。

相对相位写作 $\beta_{\rm rel}+kx_p$，其中 $x_p=t_{\rm rel}\log p$。素因数唯一分解使延迟轨道在有限素数相位环面上稠密。若共同保留 $p,p^k$，在零误差的相位方程中消去 $x_p$，得到 $(k-1)\beta_{\rm rel}=k\arg c_p-\arg c_{p^k}$（模 $2\pi$）。加四项时，任意两项都可能是仅存的加测标签。若有一项来自新底素数，保留它与任一另一项，剩余相位方程总有解。对原底素数，两条右端为零的条件在零相位相交，两条右端为 $\pi$ 的条件恰在 $k-1$ 的二进赋值相同时相交。在 $512$ 的配置中，四组不共用标签的相位条件依次是 $\beta_{\rm rel}=\pi$、$2\beta_{\rm rel}=\pi$、$\beta_{\rm rel}=0$、$8\beta_{\rm rel}=\pi$，均按模 $2\pi$ 读。这四组条件两两不相容，擦除两项后至少还留两组。三条右端为 $\pi$ 的条件需要 $k-1$ 有三个不同的二进赋值，低于 $512$ 的可用指数无法满足。若最大地址小于 $49$，合计舍去 $3,8$ 中出现的标签，取 $\beta_{\rm rel}=\pi$、依底素数顺序取 $(x_p)_p=(2,1,2,3,4,3)\pi/3$，就满足其余所有可能标签的环面方程。任意正误差都容许将这一相位解用有限延迟逼近。

以 $e=E/a_0$ 计，在门槛附近每个标签容许的相对角偏差为 $\Delta_n=(3-|c_n|)\arcsin(e/w_n)$，这里 $c_n$ 取混合制备的系数。此式来自两个半径各有正下界的复平面射线之间的最短距离。令 $H_{p,k}=k\Delta_p+\Delta_{p^k}$。在所示最大地址为 $49$ 的配置中，临界擦除对为 $4,9$。$(2,8)$ 与 $(3,27)$ 要求 $2\beta_{\rm rel}$ 在 $\pi$ 的邻域，$(7,49)$ 则要求 $\beta_{\rm rel}$ 在零的邻域。检查所有双擦除情形后，下确界由 $H_{3,3}+2H_{7,2}=\pi$ 给出，满足 $0.07889701<E_*/a_0<0.07889702$。高于下确界时，相位约束有余量，可由有限延迟实现同报。端点能否用有限延迟达到仍未确定。所示 $512$ 配置的同报下确界满足 $0.01818118<E_*/a_0<0.01818120$。因此在 $E=0.05a_0$ 时，所示 $512$ 配置可同报，所示 $49$ 配置仍能区分两种制备。[地址下界、相位区间与双擦除证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376293685)

若读取实部，取相同的零相位与零延迟，$\operatorname{Re}c_n$ 只取 $1/2,1,2$，用 $[a_0,2a_0]$ 内的逐标签增益就能给出零误差同报。用于等时腰球路线时，复谱读数识别的是实验室预先指定的路线与制备的对应。这里的误差预算施加在完整背景校正后的复读数上，若截断谱和须将尾项另计入该预算。[等时腰球路线的到达读数](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

<a id="ou-signed-prime-square-flat-top"></a>

**先由素数平方辨认路线。**

`MODEL / ARGUED` 在单位四元数的圆度量下，一段路线从 $1$ 沿 $j$ 到 $q_1=(3+j)/\sqrt{10}$，两段路线从该处沿与入射切向 $jq_1$ 正交的 $kq_1$ 再走 $\pi/4$，到达 $q_2=(1+k)q_1/\sqrt2$。两终点的 Hopf 向量 $q_i k\bar q_i$ 分别为 $(3/5,0,4/5)$ 和 $(0,3/5,4/5)$，轴向投影均为 $(4/5)e_3$。由[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出的临界线定位，两路可共用带符号的 $\zeta$ 零点参照。另由仪器分别为两路制备 $L(s,\chi_6)L(s,\chi_{30})$ 及共轭特征的乘积。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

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
