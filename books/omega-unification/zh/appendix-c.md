# 附录 C 固定哈尔窗计数的显式常数

设 $W$ 为第 2 章的固定四相位接受区域，$A_W(T)$ 为不超过高度 $T$ 且落入该区域的正零点纵坐标计数，计入重数。C.2 节给出对每个 $T\ge1$ 均成立的 $|A_W(T)-cm(T)|<4.65T$，其中 $c=1/(4\pi^2)$，$m(T)=T(\log(T/(2\pi))-1)$（PROVED / CERT）。[第二章的双钟实验与影片](ch02-quaternion-clocks-and-haar-zeros.md)给出了本附录哈尔窗计数所用的时钟背景。

方向 Vaaler 与沿流线 Beurling 估计给出 $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T<0.059273$（将 $<0.060$ 收紧并确立纵向首项误差常数）。该全高度常数适用于任意 $H\ge1$ 的[第 12 章分部求和](ch12-shared-arithmetic-clock.md#rem-ou-ch12-windowed-rate)。 [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013) · [#3645](https://github.com/the-omega-institute/trureturing-books/issues/3645#issuecomment-7256352925)

## C.1 尖截断的陆道和 {#尖截断的陆道和}

记 $J_T(v)=\int_0^T e^{ivt}\,dt$。给定 $x>1$，取离 $x$ 最近的素数幂 $q$，距离相同任选其一。对 $T\ge2$，有

$$
\left|\sum_{0<\gamma\le T}x^\rho+
 \frac{\Lambda(q)}{2\pi}J_T\bigl(\log(x/q)\bigr)\right|
\le 10^6\left[x\log^2(3xT)+\frac{\log(2T)}{\log x}\right],
$$

其中 $\rho=\beta+i\gamma$ 按重数计，$\Lambda$ 是冯·曼戈尔特函数。这一步不使用黎曼假设。

固定底数后，恰逢素数幂时有 $J_T(0)=T$。每个固定的非零频差 $v$ 则使 $J_T(v)$ 保持有界。因此固定底数的极限留下素数幂系数。

::: {.theorem #thm-ou-fixed-base-landau-cutoff title="含端点截断的固定底数陆道极限" lean="D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.actual_fixed_phase_tendsto"}
固定实数 $x>1$。当 $x$ 等于自然数 $n$ 时，取 $\Lambda_{\mathbb R}(x)=\Lambda(n)$，在非整数处取零。将每个正纵坐标按解析重数计入，则

$$
\lim_{H\to\infty}\frac{1}{H}\sum_{0<\gamma\le H}e^{i\gamma\log x}
=-\frac{\Lambda_{\mathbb R}(x)}{2\pi\sqrt x}.
$$
:::

经典黎曼假设的证明 [@thm-ou-ch03-imported-rh] 将非平凡零点定位在临界线上，从而给出 $x^\rho=\sqrt{x}\,e^{i\gamma\log x}$。矩形积分恒等式除以 $H$ 后，只有右边的零频项留下。左边反射后的倒数底数严格小于一。改用附近的无零点高度只会改变 $O(\log(H+9))$ 的相位和，因此在所有实数截高都得到同一极限，包括截高恰为零点纵坐标时。极限对每个固定 $x$ 成立。上面的估计也适用于底数随截高变化的情形，并给出有限高度的显式误差界。[Gonek，公式 (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

统一估计用到下文也会用的单位高度计数界。以 $u$ 为中心的任一单位区间内，正负高度合计的零点数按重数计至多为 $50\log(3+|u|)$。[C.7.3 的逐项证明](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-appc-landau-sharp-cutoff-proof)

**用 23 个相位设置计数（推导与有理证书）。** 取 $t=159035961673643793910/13^{40}$、$H=2\pi\cdot2^{124}/\log(1+t)$。对 $(H,2H]$ 内的零点纵坐标按重数计数。在相位 $\phi$ 处，纵坐标 $\gamma$ 的权重为 $P(4\gamma\log2+\phi)$，其中 $P$ 是始终固定的、次数至多为 $22$ 且哈尔均值为一的非负三角多项式。对 23 个等距相位取等权平均，所有非常数模式都抵消，即使相位一起转过一个角度也是如此。若各相位误差未测量且各自可在 $[-\eta,\eta]$ 内变化，对权重作循环平均可知，在此网格的固定概率权重中，等权使最坏绝对计数误差最小。以 $H/(2\pi)$ 为单位，记这个对快门和相位误差取最大值的误差为 $B(\eta)$。用经典 RH 的冻结定理将 $x^\rho$ 写成 $\sqrt{x}\,e^{i\gamma\log x}$，再在 $x=2^{4k}$ 处将上式的两个截断相减。所得归一化模式的主项为 $-(\log2)4^{-k}$，当 $1\le k\le22$ 时余项小于 $2^{-123}$。半径 $1/4$ 的泊松核给出所有快门的角导数上界，一个显式多项式的模平方给出下界。取 $\eta=1/200$，得到 $0.23306<200B(1/200)<0.23892$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [计数界与可复算证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318442908)

**MODEL / CERT.** 四个素数读数给出一个宽窗算例：在所列高度与共同参考标定下，对每个端口施加小于 $6.3\times10^{-6}$ 的校正，就能使两条等时腰面路线的相对相位律相同。 [宽窗内四个素数读数的标定](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-wide-window-four-prime-calibration)

由经典 RH [@thm-ou-ch03-imported-rh]，两端高度的陆道和相减，可控制 $2^{207}<\gamma\le2^{208}$ 内的复相位矩。固定未知的非负快门，其圆周均值为一、次数至多为 $22$，每次查询取三个等距平移的平均。若各实计数共用一个未知零偏，每次计数误差至多为 $\xi$，则八个相位给出的载波虚部估计误差小于 $3.11\times10^{-35}+3.465\xi$。[三等分快门的相位读数](appendix-g-fixed-clock-shutters.md#ou-three-shift-carrier)

**两次共相位点击的素数幂读数。** 改用单个共享零点的点击实验，取固定窗宽 $h>0$。先以概率 $\eta_h(t)>0$ 决定本条记录是否活跃，该概率可以随窗宽和钟读数变化。在活跃记录中，对正负两侧的非平凡零点按解析重数乘以权重 $G_h(\gamma)=2(\cosh h-\cos(h\gamma))/(1+\gamma^2)$ 归一化抽取一个纵坐标。活跃的记录共享 $V_t=(1-\cos(t\gamma))/2$，其余记录取 $V=0$。活跃比例可以未知。下文 $V_t$ 的期望均取自活跃记录的这个条件分布。每次实验固定同一条路线。给定共享状态后，每次试验各自独立抽取共装探测器的门，并按相应点击概率重新作一次伯努利抽样，直接与折线路线的条件概率为 $a\pm bV$，其中 $a=5/9,b=2/9$。令 $K$ 为同一记录的两次点击数，$q_1=\mathbb E[K]/2$、$q_2=\Pr(K=2)$。当 $q_1\ne a$ 时，两路都给出

$$
S_h(t)=\frac{q_2-2a q_1+a^2}{b|q_1-a|}=\frac{\mathbb E V_t^2}{\mathbb E V_t}.
$$

分子为 $b^2\eta_h(t)\mathbb E V_t^2$，分母为 $b^2\eta_h(t)\mathbb E V_t$。例如，活跃制备等概率取 $1/4,3/4$ 时，所得比值是 $(5/16)/(1/2)=5/8$，与活跃比例无关。[双路条件点击概率](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291281377)

`ARGUED` 写 $\Delta_h(t)=\sum_\gamma G_h(\gamma)(1-\cos(t\gamma))$，平方余弦恒等式给 $S_h=1-\Delta_h(2t)/(4\Delta_h(t))$。[经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) 给出每个非平凡零点 $\rho=1/2+i\gamma$。取 $x=e^h$ 时，陆道和中的 $x^\rho=\sqrt x\,e^{ih\gamma}$。取实部后，对上面的陆道和及零点计数分部求和。对固定 $h$，令 $C_0=1-\gamma_{\rm E}-\log(2\pi)$，得到

$$
\Delta_h(t)=t\cosh h\,(\log(1/t)+C_0)+t e^{-h/2}\Lambda(e^h)+O_h(t^2\log^3(2/t)).
$$

余项可从分部求和直接估计。置 $g_t(y)=(1-\cos(ty))/(1+y^2)$。正零点计数与固定 $e^h$ 的余弦扭曲计数，在减去各自连续主项后，累积误差分别为 $O(\log(2+y))$、$O_h(\log^2(2+y))$。在 $1\le y\le1/t$ 上有 $|g_t^\prime(y)|\ll t^2/y$，再往上有 $|g_t^\prime(y)|\ll t/y^2+1/y^3$。将两段各与累积误差相乘求积，总误差为 $O_h(t^2\log^3(2/t))$。平滑主项中把分母换为 $y^2$ 并向零延拓只增添 $O_h(t^2)$；令 $u=ty$ 后，$(1-\cos u)/u^2$ 的积分为 $\pi/2$，乘 $\log u$ 后积分为 $(1-\gamma_{\rm E})\pi/2$。[固定频率的陆道公式](https://doi.org/10.1007/BF02418819)

取 $W_h(t)=\log2/(2S_h(t)-1)$，代入便有 $W_h(t)=\log(1/t)+C_0+e^{-h/2}\Lambda(e^h)/\cosh h+o(1)$。同时用两个固定窗宽 $h,k$ 读同一只趋零的钟，$W_h-W_k$ 的极限正是两个素数幂系数之差，两窗的活跃比例可分别变化。以 $e^k=6$ 为参考时 $\Lambda(6)=0$。若分别用钟，$t_h/t_k\to c>0$ 会给极限加上 $-\log c$。这里的 $q_1,q_2$ 是总体概率，实验还要分辨非零的 $|q_1-a|$。由 $S_h$ 到 $W_h$ 的局部误差放大因子为 $2\log2/(2S_h-1)^2$，随 $t\downarrow0$ 渐近于 $2\log^2(1/t)/\log2$。[陆道渐近、素数侧数值核对与误差放大](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292490325)

若按素数相位筛选高度，普通与平方费耶尔快门给出相同的时钟主项，普通快门还留下一个与 $\log\log T/\log T$ 成正比的修正。在相同的时钟读数下，半周期曝光仍能用标记与相位实部的相关分辨有向输运。在正向的两条圆腰路线、登记的读出轴和给定编辑预算下，计入报告误差后的总体均值差超过 $2.33\times10^{-10}$。 [有向面积、快门与误差界](appendix-g-fixed-clock-shutters.md#ou-half-aperture-signed-zero-tags)

**等时路线的热相位算例（`MODEL / ARGUED`，数值区间 `CERT`）。** 沿用腰球面上角向指针内积为 $47959/48841$ 的等时路线。在同一平分线标架下，两路的四倍角分别偏移 $-t$ 与 $+t$，其中 $t=4\arg((220+21i)/221)$。由 [@thm-ou-ch03-imported-rh]，用正负零点纵坐标的权重 $m_\gamma e^{-\gamma^2/H^2}$ 抽取 $\Gamma_1$，其中 $m_\gamma$ 为解析重数。以概率 $\alpha$ 取 $\Gamma_2=-\Gamma_1$，其余情形从同一分布独立抽取 $\Gamma_2$。在带标签方案中，将 $(\log2+2/H)(\Gamma_2-\Gamma_1)$ 加到四倍角上，再加独立的归一化费耶尔噪声，次数为 $\lfloor\log_2(H)/2\rfloor$。[等时路线与指针夹角](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

独立于路线相位，从 $\pm\pi/4$ 等概率选取安装轴，记录其标签和两组三个保留通道标签的相位读数，一组读路线相位，一组读安装轴。共同旋转与同时取共轭视为同一读数。六个通道至多一个任意失效，其余通道的圆周角误差至多为 $\eta$。九个组间圆周距离的中位数距真实折叠角至多 $2\eta$。两路各自用一个 $\alpha$ 拟合两个安装位。设 $p_H(\eta)$ 为两路获得同一总体报告分布时每路所需的最小标签误报预算，令 $h=2\sqrt{\pi}\sum_\gamma m_\gamma e^{-\gamma^2/H^2}/H$，取 $\eta=\lambda/(4h^2)$。

对 $x=2^m$ 的陆道和作高斯分部求和，得到极限系数 $b_m=(\log2)2^{-m/2}e^{-m^2}$。令 $\beta=h\alpha$，在 $+\pi/4$ 安装位把两路的条件累积分布之差乘以 $\pi h^2$，其极限为 $G_\beta(w)=-4\sum_{m\ge1}\sin(m\pi/4)\sin(mt)(b_m^2-\beta b_{2m})\sin(mw)/m$。在本例的最优拟合附近，$G_\beta$ 恰有一个正峰和一个负谷。最小化峰谷差的拟合一直适用到 $\lambda\approx5.5456981183\times10^{-5}$。此后拟合随预算改变，使正峰恰等于 $\lambda$。负谷的深度若为 $D$，剩余的极限标签成本为 $(D-\lambda)/(2\pi)$。这段成本曲线严格凸，在 $\lambda\approx5.5457934040\times10^{-5}$ 降到零。取两阈值之间的 $\lambda=5.54575\times10^{-5}$，则 $h^2p_H(\lambda/(4h^2))$ 的极限介于 $1.3815\times10^{-10}$ 与 $1.3819\times10^{-10}$ 之间。[总体同读推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369842776) 对只有一次无标签投影的另一种制备，窗中心反射和相位抖动可使理想互斥的读数律几乎相同，见[折叠投影的总变差界](appendix-g-fixed-clock-shutters.md#ou-folded-waist-phase-jitter)。

**擦去设置标签后的象限读数（`MODEL / ARGUED`，极限系数区间 `CERT`）。** 在另一种制备中，把 $2/H$ 改为 $s/H$，从 $s=2,\sqrt{4+2\log2}$ 等概率独立选取且不记录设置。两路各自以概率 $k_\pm/h$ 取反向纵坐标，其中 $0\le k_\pm\le h$。以概率 $(1-q)/2$ 独立反射相位 $x\mapsto\pi-x$，$0\le q\le1$。安装位固定为 $\pi/2$，仍各取三个相位读数，沿用上述单通道故障及诚实读数误差约束。以相位的圆周中位数减去安装位的圆周中位数再加 $\pi/2$，只记录所在象限。两路共用一个可根据反射后的相位报告象限的探测规则，规则可预先按两路分布标定，但无路线及设置标签。圆周中位数使校正相位至多移动 $\delta=2\eta$。若 $D=(\pi h^2/2)(f_+-f_-)$ 是两路有效相位密度的缩放差、$\Phi'=D$，且 $\delta<\pi/4$，则象限边界 $c$ 的可报告原函数值介于 $\Phi(c-\delta)+\int_{c-\delta}^{c+\delta}\min(0,D(x))\,dx$ 与 $\Phi(c-\delta)+\int_{c-\delta}^{c+\delta}\max(0,D(x))\,dx$ 之间。四个边界的区间须有公共点。为算出接近完全定向擦除时的误差尺度，令 $d_m(s)=(\log2)2^{-m/2}e^{-m^2s^2/4}$、$e_m(k)=\frac12\sum_s(d_m(s)^2-kd_{2m}(s))\sin(mt)$。极限中洁净半圆读数配平给出 $\sum_{m\ {\rm odd}}e_m(k_*)/m=0$，$k_*\approx6.146044$。两种边界之间的洁净差为 $qG$，其中 $G=2\sum_{m\equiv2\pmod4}e_m(k_*)/m\approx1.4726115\times10^{-5}$。垂直边界在 $q=0$ 时的剩余密度为 $W=\sum_m e_m(k_*)\sin(m\pi/2)\approx-5.5565104\times10^{-10}$，故首项可移动量为 $\delta|W|$。比较两个独立拟合后，首次同读仍由共同拟合及确定性的符号报告规则达到。对充分大的 $H$ 与充分小的正 $q$，最小单次读数误差为 $\eta_H(q)=Cq+O(q^2+q/\log H)$，其中 $C=G/(2|W|)$，$13251.22<C<13251.24$（弧度）。例如 $q=10^{-10}$ 时极限首项约为 $1.3251\times10^{-6}$ 弧度。当 $H$ 充分大时，完全擦除 $q=0$ 可在零误差下同读。若只保留二次谐波 $q\sin(2x)$，任意正 $q$ 的阈值则为 $\pi/12$。残留的奇次谐波改变了擦除端点附近的尺度。上述渐近式未给出有限高度及正 $q$ 的有效起始范围，频率估计另需固定制备和标定下的独立重复试验。[象限边界区间、拟合比较与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7376584690)

<a id="ou-overlapping-prime-power-windows"></a>

**重叠频窗的两读数误差（手工推导）。** [局部素数幂恢复](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery)中的两个设置采用半宽 $B=\log(9/8)$。令 $p_m(v)$ 是 $m$ 个独立均匀 $[-1,1]$ 变量的算术平均密度，$m=4,6$。用角频率变换 $\widehat h(u)=\int h(t)e^{-iut}\,dt$，卷积与反演给出
$F_m(v)=p_m(v)/p_m(0)$ 和 $K_m(t)=B\operatorname{sinc}^m(Bt/m)/(2\pi p_m(0))$，其中 $\operatorname{sinc}(x)=\sin(x)/x$，在零处取一。$K_m$ 的积分为一，其变换为 $F_m(u/B)$。对 $c=c_L=\log8+B/4$ 或 $c=c_R=\log9-B/4$，取偶检验 $h_c=2K_m\cos(ct)$。它在正频率的变换为 $F_m((u-c)/B)$，在负频率取偶扩展。两个正频窗的并集为 $[\log8-3B/4,\log9+3B/4]$。由 $8^7>7^4\,9^3$ 和 $10^4\,8^3>9^7$，其端点分别介于 $\log7,\log8$ 和 $\log9,\log10$ 之间。

由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非平凡零点可写成 $1/2+i\gamma$。按重数对正负纵坐标求和。记 $A(h)=h(i/2)+h(-i/2)+(2\pi)^{-1}\int_{\mathbb R}h(t)[\Re(\Gamma'/\Gamma)(1/4+it/2)-\log\pi]\,dt$。两个读数 $Y_c=\pi[A(h_c)-\sum_\gamma h_c(\gamma)]$ 由显式公式等于 $\sum_{n\ge2}\Lambda(n)n^{-1/2}F_m((\log n-c)/B)$。检验整且在每条固定水平带中以 $O((1+|\Re t|)^{-m})$ 衰减。[Guinand–Weil 显式公式，命题 5](https://doi.org/10.1007/s00209-021-02820-9)

对 $[0,1]^m$ 内 $\sum_jx_j\le m(1+v)/2$ 的单纯形体积作容斥并微分，得到
$p_m(v)=\frac{m}{2(m-1)!}\sum_{k=0}^m(-1)^k\binom mk[m(1+v)/2-k]_+^{m-1}$。于是 $p_4(0)=4/3$、$p_6(0)=33/20$。令 $a=F_m(1/4)$、$b=F_m(3/4)$。四次和六次核分别给出 $(a,b)=(23/32,1/32)$ 和 $(6719/11264,81/22528)$。带标签读数矩阵的两行为 $(a,b)$、$(b,a)$，在最大范数下的正向与逆向范数分别为 $a+b$ 和 $G_m=1/(a-b)$。反相误差达到逆向界。

取整数 $H\ge2$，用 $2\cdot2^jH$ 个单位区间覆盖正负两侧的壳 $2^jH<|\gamma|\le2^{j+1}H$。结合本节的计数界 $50\log(3+|u|)$、$\pi|h_c(t)|\le B(m/B)^m/[p_m(0)|t|^m]$ 及 $\log(3+2^{j+1}H)\le\log(3+2H)+j\log2$，省略 $|\gamma|>H$ 的每路误差至多为 $D_m(H)=\frac{100m^m}{p_m(0)(BH)^{m-1}}\left[\frac{\log(3+2H)}{1-r}+\frac{r\log2}{(1-r)^2}\right]$，其中 $r=2^{1-m}$。

若乘过 $\pi$ 的每路另有至多 $\eta$ 的绝对误差，质量向量的最大范数误差至多为 $G_m[\eta+D_m(H)]$。当 $G_4D_4>G_6D_6$ 时，两条上界在 $\eta_*=(G_4D_4-G_6D_6)/(G_6-G_4)$ 相交，六次核在交点以下的上界较小，四次核在以上较小。$H=4096$ 时，$D_4\approx0.001780319$、$D_6\approx0.000001009$，且 $0.01115<\eta_*<0.01116$。

**用门外质量控制截断。** 令 $\delta=B/16$、$g(t)=3\delta\operatorname{sinc}^4(\delta t/4)/(8\pi)$、$W_H(t)=\int_{-H/2}^{H/2}g(t-s)\,ds$。偶密度 $g$ 非负且积分为一。以 $h_cW_H$ 代入同一显式公式，连同极点和伽马背景一起更新。由 $\widehat W_H(v)=2\sin(Hv/2)F_4(v/\delta)/v$（在零点取连续值），得 $h_cW_H$ 的频谱是 $h_c$ 的变换与 $\widehat W_H/(2\pi)$ 的卷积。正频窗的并集扩至 $[\log8-13B/16,\log9+13B/16]\subset(\log7,\log10)$，所以仍单独读取 $8,9$ 两个素数幂的质量。包含端点的截高 $H$ 给出逐路尾界 $\lambda_HD_m(H)$，其中 $\lambda_H=(1-J_0)/2$，$J_0=W_H(0)$。因为 $|t|>H$ 时，$W_H(t)$ 积分所取的是一侧门外区间，至多占门外质量的一半。用 $\sin^4\le1$ 积分可得 $\lambda_H<\min\{1/2,256/[\pi(\delta H)^3]\}$，故四、六次尾界分别为 $O(H^{-6}\log H)$ 和 $O(H^{-8}\log H)$。

校准矩阵仍对称，两行取 $(a_H,b_H)$、$(b_H,a_H)$。设 $J_2=-2g'(H/2)$、$J_4=2g'''(H/2)$。对 $v=1/4,3/4$，相应矩阵项为 $\sum_{0\le 2k<m}F_m^{(2k)}(v)J_{2k}/((2k)!B^{2k})$。这是对未跨样条结点的卷积作有限展开，偶次频谱矩由 Fourier 反演给出。对 $H\ge4096$，两项均为正，行差相对 $a-b$ 的改变量小于 $1/101$。可将 $x=\delta H/8\ge32/9$ 代入 $1-J_0\le1/(\pi x^3)$，对 $J_2,J_4$ 用 $g$ 的显式导数逐项取绝对值。最大范数下正向增益为 $a_H+b_H$，逆增益为 $G_{m,H}=1/(a_H-b_H)\le1.01G_m$，反相误差达到逆增益。带标签两路区分两质量，擦去标签后只确定交换轨道。

固定逐路误差 $\eta$，用 $G_{m,H}(\eta+\lambda_HD_m)$ 比较两核。$H=4096$ 时，$\lambda_H\approx0.00142912$，四、六次逆增益约为 $1.45871$ 和 $1.69144$，仅截断造成的质量误差上界分别约为 $3.71138\times10^{-6}$ 和 $2.43885\times10^{-9}$。两条上界在 $\eta\approx1.59368\times10^{-5}$ 相交，交点以下六次核的界较紧，以上四次核的界较紧。 [两条高度带的正交分量](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-two-height-band-quadratures)

<a id="ou-prime-two-short-arc-calibration"></a>

**用素数二的窗心标定短弧（论证及区间证书）。**把[双侧素数幂热迹](ch03-s04-s04-prime-frequency-clock-filters.md)的高斯方差固定为 $v=192^{-2}$，窗心停在 $\log2$。已知两段正时长之和 $S=1/32$，设 $d=|a-b|$，无偏符号制备中两次异号的概率为 $\beta=(1-c)/2$。分别让直达与折路的增量平移同一热迹，记两个期望之差为 $D(t)$。增量律之差是 $\beta(U_S-U_d)$，这里 $U_r$ 在 $\pm r$ 等权。除以素数二的峰高 $H=(\log2)/\sqrt{4\pi v}$，读出 $M_0=D(\log2)/H$ 和 $M_2=[vD''(\log2)+D(\log2)]/H$。例如只取正侧的素数二峰，置 $y=d^2/v$、$Y=S^2/v=36$。高斯在偏移 $d$ 处给出因子 $e^{-y/2}$，经过算子 $v\partial_t^2+1$ 则给出 $ye^{-y/2}$。当 $\beta>0$ 时，第二项与第一项之比消去共同的制备概率，成为

$$
Q_0(y)=Y-\frac{Y-y}{1-e^{-(Y-y)/2}}.
$$

这个比值的斜率在 $1/2$ 与 $1$ 之间，因而可由它确定 $y$。加入其他所有素数幂与负镜像后，在整段 $0\le y<36$ 上，斜率的改变小于 $10^{-760}$。得到 $d$ 后，代回峰值便可恢复 $\beta$ 及无序的两腿时长；同号制备 $\beta=0$ 给出两个零读数。该斜率控制从比值恢复 $y$ 的误差。对仪器直接报告的误差，分母 $|M_0|$ 也很重要：当异号概率趋零，或一条腿的时长趋零时，$|M_0|$ 都会趋零。[全体素数幂的曲率界、退化制备与数值反演](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284548887)

仪器若只报告普通的平滑读数，可在 $\log2$ 和向右一个窗宽的 $\log2+\sqrt v$ 各测一次有符号差，归一化值记为 $m_0,m_1$。单个固定窗心的读数只是未知概率 $\beta$ 乘以一个连续函数，调整 $\beta$ 可以配平不同的时长分割。两处读数则足够：在 $\beta>0$ 时，$2(e^{1/2}m_1-m_0)/m_0$ 在整段 $0\le y<36$ 上严格递增，由这个比值恢复 $y$ 的增益小于 $3.00001$。例如 $y=1,\beta=1/2$ 与 $y=2,\beta\approx0.82436$ 可以在峰心精确同读，右移一个窗宽后的归一读数却相差约 $0.11682$。

如果只知道总时长至多 $1/32$，还要多辨认一个未知量。在前两处窗心右侧再移一个窗宽，三个普通读数就足够。令 $y=(a-b)^2/v$、$Y=(a+b)^2/v$，制备在平方位移轴上由 $\beta(\delta_Y-\delta_y)$ 表示。两种制备若在三窗同读，它们的差至多支撑于四个点，总质量与三个读数均为零。对素数二的孤立峰，把四列取值化为 $1,x,x^2,\exp[(\operatorname{arcosh}x)^2/2]$，其中 $z$ 是待取值的平方位移，$x=\cosh\sqrt z$。末列的三阶导数严格为正。计入其余素数幂后，各阶初始 Wronskian 在整段上仍为正，四个不同位置的取值矩阵因而可逆。差测度只能为零，所以在 $\beta>0$ 时三个窗心决定无序双腿与异号概率。取 $(y,Y,\beta)=(1,9,1/2)$，可以找到另一组 $Y=16$ 的制备使前两窗精确同读，但第三窗的归一读数相差超过 $0.0848$。[四点可逆性的推导、最少窗心数与同报反例](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284729743)

对于三个未知参数 $(y,Y,\beta)$，两个固定标量窗读数在参数开集上是连续的。若它们联合单射，补一个恒零坐标就会给出三维开集到 $\mathbb R^3$ 的连续单射，但像落在平面内，与域不变性矛盾。三个精确普通读数正好达到下限。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，同一平滑读数可经 Guinand–Weil 显式公式写为实纵标的相位和以及极点、伽马项。这里的反演使用指定制备律。


<a id="ou-prime-reversed-clock-scans"></a>

**用反序扫描抵消一阶时漂（`MODEL / ARGUED / CERT`）。** 若窗心随时间漂移，同样六拍的读取次序会改变能分辨的制备。取 $h=1/1024$，两种制备在 $\pm jh$（$j=1,2,3$）分别放置 $1/6$ 和 $1/6\pm d_j$ 的质量，其中 $d=(5,-4,1)/60$。它们的绝对位移律与有向均值相同。把相对公平制备的差与 $\sum_{m\ge2}\Lambda(m)m^{-1/2}\delta_{\log m}$ 及半宽 $w=1/16$ 的峰高一核 $(1-u^2/w^2)_+^6$ 卷积。第 $i$ 档取 $\log2+ih+\delta_t$ 与 $\log(5/2)+ih+\delta_t$ 的窗值之差，除以 $(\log2)/\sqrt2$。每拍的公平参照和两窗共用 $\delta_t=\delta+\beta t$，其中 $|\beta|\le h/2$，六拍为 $t=-5,-3,-1,1,3,5$。每扫取第三档减第一档，报告两扫的平均值。

两扫都按 $(1,2,3)$ 读取时，$\beta=-h/2$ 使各扫的三个有效窗心重合，两种制备可精确同读。第二扫改按 $(3,2,1)$ 读取后，同一档的两拍关于中点对称，平均值为 $\beta$ 的偶函数。在下述半径内，亮窗只含素数幂 $2$，暗窗无整数地址。取 $x=\delta/h$、$b=\beta/h$，以及 $f(u)=\sum_j d_j[(1-(u-j)^2/64^2)^6-(1-(u+j)^2/64^2)^6]$。信号是 $[f(x+3+b)+f(x+3-b)-f(x+1+5b)-f(x+1-5b)]/2$。制备差的零至四阶矩消失，留下七次多项式，且零失准的信号严格为正。这借用了斯捷潘诺夫方法中先安排低阶消失、再验证非退化的一步。[固定导读 §3.1](https://github.com/the-omega-institute/riemann-hypothesis-book/blob/7fe3e8cd6906a12c5dc4158d5c8e7842cc2cda0c/books/riemann-hypothesis/zh/ch03-differentiating-integers.md#sec-ch03-stepanov)

每扫扣去参照后的归一化误差 $e$ 满足 $e^\top\operatorname{diag}(9,15/4,2/3)e\le10^{-28}$，两扫误差可相关。由对偶范数，平均报告误差的最大绝对值为 $10^{-14}\sqrt{29/18}$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，正时延显式公式的零点项是实频相位。纳入所有 $|\gamma|\le2^{18}$ 的纵标后，零点尾和解析背景近似的报告误差合计小于 $1.1\times10^{-19}$。有理多项式包围核实，在 $|\delta|\le0.012956711486$ 时两种报告集合严格分离。把半宽增加 $10^{-12}$，零斜率时两种报告可取同一中点。这个网格界适用于规定的制备与误差合同。把几何路线映到这两个时延律，以及核实实际目录和仪器误差，仍需独立标定。[有理证书与带外估计](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7296617550)
<a id="ou-prime-sarc-weak-ruler"></a>

**素数窗中的弱标尺读数（手工推导）。** 取半径 $1/4$ 的太极 S 弧，令 $s\in[-\pi/4,\pi/4]$ 为从接点 $J$ 量起的带符号弧长。用同一切向坐标系，取非空闭区间 $I\subset(0,\pi/2)$ 内的有向标尺 $v_\theta=(\cos\theta,-\sin\theta)$。令 $p_\theta(s)=v_\theta\cdot(\gamma(s)-J)$，并将 $bp_\theta(s)$ 输入正文的素数平滑读数 $R_Q$，其中 $0<b\le4$，故输入在 $[-2,2]$ 内。取 $Q\ge4096$，包括 $Q=\infty$。观测报告为 $(T(s)/4,\lambda R_Q(bp_\theta(s)))$，其中 $\lambda>0$，两路的差分别按欧氏距离和绝对值测量，再取较大者。记 $G_Q(\lambda)$ 为报告差除以 $|s-t|$ 的下确界，两个候选可各自在 $I$ 内取角度。[太极 S 弧的标尺角度界](https://github.com/the-omega-institute/trureturing-books/blob/fb133afb1b4be34db2375829d30cd41afaf5649b/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

对于 $u\ge0$，置 $m(u)=\min_{\theta\in I}p_\theta(u)$。该最小值存在且为 $1$-Lipschitz，$m(u)\le u$，也有由几何标定给出的正比例下界。反射使切向不变、位置反号。选取使 $m(u)$ 最小的同一角度量一对镜像点，令
$$
M_Q=\inf_{0<u\le\pi/4}\frac{R_Q(bm(u))-R_Q(-bm(u))}{2u}.
$$
正文的割线界为 $[c,3c]$。记 $K=3cb$、$k=2/\pi$，则
$$
\frac{\lambda M_Q}{1+\lambda K/k}\le G_Q(\lambda)\le\lambda M_Q.
$$
上界来自镜像点。对异臂的两个候选，记弧长绝对值为 $u,v$、$w=(u+v)/2$ 和 $d=|u-v|/(u+v)$。由单调性，标尺差最小时两候选分别使用 $m(u)$ 和 $-m(v)$。两侧的得分增量各为 $K$-Lipschitz，把它们的自变量同时移到 $w$，总共至多改变 $K|u-v|$。所以按弧长差归一化后，标尺项至少为 $\lambda(M_Q-Kd)$，切向弦长项至少为 $kd$。取两者较大即得下界。同臂点由切向项单独保证至少 $k$。因 $M_Q\le K$，这也达到所求下界。因此 $G_Q(\lambda)/\lambda$ 随 $\lambda$ 减小趋于 $M_Q$。

令 $\beta_Q=\sup_{[-2,2]}|R_Q'-R_\infty'|$。应用正文的谱尾估计，有 $\beta_Q=O(Q^{-2}\log Q)$。镜像割线的变化至多为 $b\beta_Q$。当 $\lambda K\le k$ 时，异臂点已给出不超过 $k$ 的下确界，同臂点只需满足上述切向界。任一异臂点对的输入差至多为 $b|s-t|$，所以 $|G_Q(\lambda)-G_\infty(\lambda)|\le\lambda b\beta_Q$。例如单调控制函数 $R(x)=x+x^3/6$ 的全窗平均斜率为 $5/3$。用 $b=1$ 和精确平衡的标尺时，决定 $M$ 的是接点附近斜率为 $1$ 的割线，因而 $M=2/\sqrt{\pi^2+4}$。经典 RH 为 $R_Q$ 的算术表达提供实际临界线零点。位置到时延的转换由仪器模型指定。[完整推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7297273860)

<a id="ou-unequal-fold-clock-minimax"></a>

**不等腿的相位与反演误差（手工推导）。** [同钟右角折线](ch03-s04-s09-zero-readouts-and-prime-smoothing.md) 的短腿角为 $a,b$。取 $w=\cos a\cos b\in(0,1)$，以 $\tau=-\log w$ 为无量纲总钟时。两腿钟时之差的绝对值为 $\delta=|\log\cos a-\log\cos b|\in[0,\tau]$，端点 $\tau$ 对应退化的一腿。分别令 $p,r=\cos(a/2),\sin(a/2)$ 和 $q,s=\cos(b/2),\sin(b/2)$。取弯点 $i$，两端提升为 $z=p-rj$、$e=q+sk$，基底端点为 $A=H_i(z)$、$C=H_i(e)$。直接路线的末态为 $(1-CA)z/\sqrt{2(1+w)}$，折线末态为 $e$。由 $Az=zi$、$\bar e C=i\bar e$ 可得 $\bar e(1-CA)z=2(pq-rs i)$，所以相对相位幅度的正切为 $rs/(pq)$，镜像折线使相位反号。两条路线都以同一初始提升出发。

写 $C_0=\operatorname{sech}(\tau/2)$。两种弯曲取向在同一登记标架中的对比为
$$
X(\delta)=\frac{\cos a+\cos b}{1+w}=C_0\cosh(\delta/2),
\qquad Y_\pm(\delta)=\pm\sqrt{1-X(\delta)^2}.
$$
由 $X$ 可反演 $\delta$，确定无序腿时 $(\tau\pm\delta)/2$。正弦的符号辨认非退化折线的取向。折线与直达参考 $(1,0)$ 只在 $\delta=\tau$ 时同读。

用正文的素数平滑得分 $F_Q(\delta)=R_Q(X(\delta))$，取 $Q\ge4096$ 或 $Q=\infty$，保留全谱归一化和共同割线界 $[c,3c]$。若报告的绝对误差不超过 $\epsilon$，则 $\delta$ 的最坏估计误差 $E_Q(\epsilon)$ 是可共用报告的两种 $\delta$ 的最大间距的一半。确切地说，取所有满足 $F_Q(t+h)-F_Q(t)\le2\epsilon$ 且 $0\le t\le t+h\le\tau$ 的点对，以其最大 $h/2$ 为误差。报告所容许区间的中点给出上界，两状态的得分中点给出下界。

对固定 $\tau>0$ 且充分小的 $\epsilon$，最远的同报对可以从等分 $\delta=0$ 起取。两平方 sinc 窗给 $R_Q''$ 一个独立于 $Q$ 的绝对界，因为二阶导数的级数尾由 $|\gamma|^{-2}$ 控制。于是 $F_Q''(0)=C_0 R_Q'(C_0)/4>0$，在一个共同的零点邻域内 $F_Q$ 严格凸。相隔足够小的一对腿时，若起点在该邻域的前半段，凸性把最小得分差移到等分处。起点在其后时，$F_Q'\ge c X'$ 有共同正下界，故小间距的得分差至少是一次量，等分起点只给二次量。展开 $F_Q(h)-F_Q(0)=C_0 R_Q'(C_0)h^2/8+O_\tau(h^4)$，解出
$$
E_Q(\epsilon)=2\sqrt{\frac{\epsilon}{C_0 R_Q'(C_0)}}+O_\tau(\epsilon^{3/2}).
$$
这对 $Q\ge4096$ 一致。平方根放大出现在反演，前向读数的一阶差在等分点消失。

当 $Q\ge2^{20}$ 时，整个 $F_Q$ 都严格凸。记内层三角窗宽为 $d_{\rm win}=6g$，$\rho_Q=1-Y/Q$。在 $0\le x\le1$，素数项为仿射函数，背景项的二阶导数由三角窗的二阶导数测度 $4/d_{\rm win}^2$ 的总变差与正文的 $|B|\le2$ 控制。对谱侧余项，二次求导后按正负零点计数分部求和。据此有
$$
\frac{\sup_{[0,1]}|R_Q''|}{c}
\le \frac{16g}{A_2}+\frac{128(\log Q+1)}{g A_2\,\rho_Q^2 Q}<1.
$$
用 $0.0253<g<0.02535$、$A_2>0.49$、$Y<73$ 和 $\log(2^{20})+1<14.87$，在 $Q=2^{20}$ 处右侧小于 $0.975$。后项随 $Q$ 增大而递减。由于 $(X')^2/X''=(X^2-C_0^2)/X<1$，上式和 $R_Q'\ge c$ 给出严格凸性。对任意 $\epsilon\ge0$，最远可同报对从等分起取，故
$$
E_Q(\epsilon)=\operatorname{arcosh}\left(
\frac{R_Q^{-1}(\min\{R_Q(1),R_Q(C_0)+2\epsilon\})}{C_0}
\right).
$$
反函数取在 $[C_0,1]$ 对应的得分区间上。经典 RH 的冻结定理为素数窗提供临界线上的实际零点。球面、水平提升和位置量到时延的标定由实验模型给定。 [凸性界与完整推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297799161)

<a id="ou-unequal-fold-clock-uncertainty"></a>

**总钟时与素数得分同时有误差（手工推导）。** 沿用不等腿模型，现只知总钟时 $t\in[a,b]$，其中 $0\le a\le b<\infty$。总钟报告和素数得分 $R_Q(x)$ 的绝对误差分别至多为 $\eta,\epsilon$。对一份可行报告，把总钟区间截到 $[a,b]$ 得 $[l,u]$，把得分区间截到 $[R_Q(\operatorname{sech}(b/2)),R_Q(1)]$ 后反演得 $[x_-,x_+]$。由 $\cosh(\delta/2)=x\cosh(t/2)$，可行的 $\delta$ 区间为
$$
\left[2\operatorname{arcosh}\max\{1,x_-\cosh(l/2)\},\
2\operatorname{arcosh}\bigl(x_+\cosh(u/2)\bigr)\right].
$$
乘积在该矩形上连续，遍历两角点之间的全部值。把乘积限制在 $[1,\infty)$ 给出实数 $\delta$，而 $x\le1$ 保证 $\delta\le t$。区间中点使这份报告的最坏误差最小。

当 $Q\ge2^{20}$ 时，令 $A_\epsilon(x)=R_Q^{-1}(\min\{R_Q(1),R_Q(x)+2\epsilon\})$，并取 $t_*=\max\{a,b-2\eta\}$。全局最坏反演误差为
$$
E_Q(\eta,\epsilon)
=\operatorname{arcosh}\!\left(\cosh(b/2)A_\epsilon(\operatorname{sech}(t_*/2))\right).
$$
最远同报对从总钟时 $t_*$ 的等分出发，另一候选取总钟时 $b$。两候选能共用报告，恰要求总钟间距至多为 $2\eta$，得分间距至多为 $2\epsilon$。固定较小不均衡量的候选后，提高另一候选的总钟时会增大其不均衡量，故取 $t_2=\min(b,t_1+2\eta)\ge t_1$ 和 $x_2=A_\epsilon(x_1)$。在尚未达到截顶处，上一段的导数界给出 $(\log R_Q')'$ 的绝对值小于 $1$，从而 $xA_\epsilon'(x)\le A_\epsilon(x)$。把 $x_1=\cosh(\delta_1/2)/\cosh(t_1/2)$ 代入 $\delta_2$ 的公式并求导，即得 $d\delta_2/d\delta_1\le1$。因此最大间距从 $\delta_1=0$ 起取。

此时 $x_1=\operatorname{sech}(t_1/2)$。在 $t_2=t_1+2\eta$ 的区间，$A_\epsilon(x_1)\cosh(t_2/2)$ 随 $t_1$ 非减，因为 $x_1A_\epsilon'(x_1)/A_\epsilon(x_1)\le1$ 且 $\tanh(t_2/2)\ge\tanh(t_1/2)$。当 $t_2=b$ 时，乘积随 $t_1$ 非增，故最大值在 $t_1=t_*$ 取得。两组报告的逐项中点给出匹配的下界。若 $a<b$ 且误差趋零，风险平方的首项为 $2\eta\tanh(b/2)+4\epsilon/[C_b R_Q'(C_b)]$，其中 $C_b=\operatorname{sech}(b/2)$。总钟误差与得分误差都进入同一平方根反演。 [两项误差的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298051663)

<a id="ou-fold-phase-reference-margin"></a>

**相位标架有误差时的直折判别（手工推导）。** 在同一球面模型中，取总钟时 $t\in[a,b]$ 和不均衡量 $0\le\delta\le\kappa t$，其中 $0<a\le b<\infty$，$0\le\kappa<1$。由上一节的余弦对比，正向折线的带符号对比角取遍 $[m,M]$，其中
$$
m=\arccos\frac{\cosh(\kappa a/2)}{\cosh(a/2)},\qquad
M=\arccos\operatorname{sech}(b/2)<\pi/2.
$$
这是因为 $\cosh(\kappa t/2)/\cosh(t/2)$ 随 $t$ 递减，且连续对比在整个参数域上填满两端之间的角度。直达角为零，反向折线的角度取反。每个候选的标架偏角可在 $[-\eta,\eta]$ 内取值，其中 $\eta\ge0$。$\eta\ge m/2$ 时，两种路线能在同一总钟时 $a$ 给出同一登记角 $m/2$。若 $\eta<m/2$，正弦读出能分开三类。直达的正弦绝对值至多为 $\sin\eta$，正向折线的正弦至少为 $\sin(m-\eta)$，反向折线取相反符号。正向下界由区间两端比较得出，因为 $m+M<\pi$。

令 $G=m-2\eta>0$、$D=M+\eta$。单个单位投影方向 $\phi$ 报告经素数窗换算的 $F_{\phi,Q}(\psi)=R_Q(\cos(\psi-\phi))$，其中 $\psi$ 为登记角。记 $\Delta_Q$ 为遍取投影方向所得的最大类间最小得分差，并置
$$
K_Q=\max_{-1\le x\le1}\sqrt{1-x^2}\,R_Q'(x).
$$
任一方向的角度导数绝对值都不超过 $K_Q$。取直达的登记角 $\eta$ 和正向折线的登记角 $m-\eta$，得 $\Delta_Q\le K_QG$。选取使上式取极大的 $x$ 并取 $\phi=\arccos x$，则 $F_{\phi,Q}'(0)=K_Q$，且 $F_{\phi,Q}''(0)=0$。当 $D$ 足够小时，此方向在整个登记角区间内严格递增。

两平方 sinc 窗给出 $[-1,1]$ 上一致有界的三阶导数。令 $v=\gamma-Y$，取 $d=6g$ 与 $s(x)=\log2+3g+gx$。三阶导数带来 $g^3v^3\sin(s(x)v)$。乘上两窗后可展开为 $\sin(tv)/v$ 的线性组合，其中 $t=s(x)+jd+kg$，$j,k\in\{-1,0,1\}$。这些频率严格介于 $\log(3/2)$ 和 $\log3$，且离 $\log2$ 至少 $g$。经典 RH 和一致 Landau 公式给出这些频带上的 $\sum_{0<\gamma\le T}e^{it\gamma}=O(\log(eT))$。对权重 $(\gamma-Y)^{-1}$ 分部求和，负纵标用共轭处理，得到一致的三阶导数界及 $O(\log(eQ)/Q)$ 的截止尾。靠近 $Y$ 的纵标用展开前的 sinc 窗计算。

由链式法则，$F_{\phi,Q}'''$ 一致有界。在使斜率最大的轴上，从 $F_{\phi,Q}''(0)=0$ 积分，斜率的下降至多为 $C\psi^2$。当 $D$ 足够小时，最小得分差在相邻两类中的一对端点取得，对应在 $[\eta,m-\eta]$ 或 $[-m+\eta,-\eta]$ 上积分。两个区间上 $\psi^2$ 的平均都为 $(m^2-m\eta+\eta^2)/3$。因此
$$
0\le K_Q-\frac{\Delta_Q}{G}\le C'(m^2-m\eta+\eta^2).
$$
此界对 $Q\ge4096$ 一致，包括 $Q=\infty$，也允许正角距 $G$ 任意趋近零。

当 $m\le1/16$ 时，同一界适用于任意 $m\le M<\pi/2$。以主素数项斜率 $q_0$ 为单位，背景在 $[-1,1]$ 的斜率贡献小于 $0.07025$，$Q\ge4096$ 的截止贡献小于 $0.08457$。背景估计将 $B(u)$ 展为实指数之和，逐项计算两三角窗的复指数矩。因此 $|R_Q'/q_0-1|<31/200$。把使斜率最大的轴与 $\phi=\pi/2$ 比较，得 $\sin\phi\ge169/231>\sin(\pi/4+1/32)$。于是 $\phi$ 和 $\pi-\phi$ 都在正折线区间的中点 $(m+M)/2$ 之上。两侧折线的最近得分都在内端点取得，直达得分在其区间递增。仍可用相邻区间的两个积分控制整个范围内的类间得分差。 [斜率估计、区间复算与端点比较](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298977368)

得分绝对误差的判别半径严格小于 $\Delta_Q/2$，达到等号时最近两类可共报得分中点。由前述导数尾项，$|K_Q-K_\infty|=O(Q^{-2}\log Q)$。素数窗使用经典 RH 的冻结声明，球面提升、取向登记和投影到时延的换算由模型给定。 [原得分差推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298470481) · [Landau 估计与截止证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298792066)

<a id="ou-prime-window-sine-axis-tilt"></a>

**实际素数窗的最佳方向偏离正弦轴（手工推导与区间验算）。** 沿用正文的单位面积三角窗 $T_d(u)=(d-|u|)_+/d^2$、全谱归一化和 $c=gA_2/(2d^2MS)>0$。在 $x=0$ 附近，内层窗心落在 $L$ 与 $L+d$ 之间，唯一的素数项是仿射的。记 $J(k)=\int_{-1}^1(1-|v|)B(L+g(k+v))\cos(Yg(k+v))\,dv$。三角窗的二阶导数在 $-d,0,d$ 处的系数依次为 $1,-2,1$ 除以 $d^2$。由于 $s(0)=L+3g$、$d=6g$，对 $x$ 求导两次引入因子 $g^2$，故
$$
\frac{R_\infty''(0)}{c}
=\frac{2g}{A_2}\bigl[J(-3)-2J(3)+J(9)\bigr].
$$
把每项的背景 $B$ 固定在窗心，积分化为 $B(L+gk)\cos(Ygk)\operatorname{sinc}^2(Yg/2)$，其中 $\operatorname{sinc}(u)=\sin(u)/u$。三角权的一阶绝对矩为 $1/3$，而三段支撑上 $|B'|<11/5$，故每项的替换误差至多 $11g/15$。三项窗心近似分别落在 $[0.568,0.571]$、$[0.688,0.691]$、$[-0.741,-0.737]$，加上替换误差后，括号仍小于 $-1.46$。前面的二阶谱尾界除以 $c$，在 $Q=2^{20}$ 时小于 $0.147$，其明确上界随 $Q$ 下降。用这条上界和 $2g/A_2$ 的有理下界相减，得到 $R_Q''(0)<-0.003c$ 对 $Q\ge2^{20}$ 成立。于是 $\sqrt{1-x^2}R_Q'(x)$ 在 $x=0$ 处的导数为负。让投影角 $\phi$ 从 $\pi/2$ 稍增大，使 $x=\cos\phi<0$，可提高窄角区间里归一化最小得分差的首项系数。 [区间验算与谱尾推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298673477)

这个偏转也给出有限角距的比较。令 $u=m-\eta$，$\mu=1/1000$。当 $0<u\le2^{-11}$ 弧度且 $G=m-2\eta>0$ 时，对每个 $Q\ge2^{20}$（含 $Q=\infty$），固定把轴从 $\pi/2$ 向上偏转 $\tau=1/12000$ 弧度，三类的最小得分间距至少增加 $cG/24000000$。这一下界只限制最靠近直达角的折线登记角 $u$。折线远端仍可达到 $D=M+\eta$，并可超过 $\pi/2$。

在 $|x|\le2^{-10}$ 内，上式的三个 $J$ 自变量同时平移 $x$，素数项仍为仿射。由 $|B|<2$ 和 $|B'|<11/5$ 可得 $|J'|\le g(11/5+2Y)$，所以 $|R_\infty''(x)-R_\infty''(0)|\le2c|x|$。将此变化量与全谱在原点的曲率上界及统一截止尾界相加，得到 $R_Q''(x)\le-\mu c$。设暂时偏转 $t\in[0,\tau]$，则投影为 $\sin(\psi-t)$。因 $D+u+2t<\pi$，正负折线的最靠近直达类的投影端点仍分别来自 $u$ 与 $-u$。右、左间距分别是 $f(\psi-t)$ 与 $f(-\psi-t)$ 在 $\psi\in[\eta,u]$ 上的积分，其中 $f(y)=\cos y\,R_Q'(\sin y)$。

在正弦轴上，左间距由曲率界可知比右间距大至少 $\mu cmG/4$。利用 $R_Q'\le3c$，右间距积分中的 $f'$ 至多为 $-\mu c/2$，左间距积分中的 $f'$ 至多为 $(3u-\mu/2)c$。偏转 $\tau=\mu/12$ 后，两个间距相对于原先较小的右间距均增加至少 $\mu c\tau G/2$，其中左间距用到了 $m\ge u$。因此，保证判别的得分绝对误差上限可提高至少 $cG/48000000$。 [有限角距的完整推导和常数验算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298997641)

<a id="ou-fold-reflection-quotient"></a>

**合并镜像折线后的分辨界（手工推导）。** 如果只区分直达与折线，就把登记角 $\psi$ 与 $-\psi$ 归为同一类。由于 $R_Q$ 严格递增，单次单位投影 $R_Q(\cos(\psi-\phi))$ 在反射下不变，当且仅当 $\phi=0$ 或 $\pi$（模 $2\pi$）。这是因为在非零折角上，两投影的差为 $2\sin\psi\sin\phi$。写 $u=m-\eta$。这两条轴上最近的余弦输入相差 $\cos\eta-\cos u=2\sin(m/2)\sin(G/2)$。由割线界 $[c,3c]$，最小得分间距为 $cmG$ 量级。更一般地，若标量 $H$ 在 $[-u,u]$ 上为偶且二阶连续可微，且 $|H''|\le L$，则 $H'(0)=0$，两类的间距至多为 $|H(u)-H(\eta)|\le LmG/2$。

同时读取两条反向正弦轴，反射只会交换两项。无序读数排序后为 $(R_Q(-s),R_Q(s))$，其中 $s=|\sin\psi|$。最近的输入为 $s_d=\sin\eta$ 与 $s_f=\sin u$。即使最远登记角超过 $\pi/2$，$D+u=M+m<\pi$ 也保证 $\sin D\ge\sin u$。在两项各自承受绝对误差的模型中，用排序后两对读数的最大坐标差作距离。两坐标分别单调下降和上升，所以最小类间距离恰为
$$
\Delta_{\rm pair}=\max\{R_Q(-s_d)-R_Q(-s_f),\,R_Q(s_f)-R_Q(s_d)\}.
$$
两项得分的误差均严格小于 $\Delta_{\rm pair}/2$ 时可保证判别，达到一半时最近读数对的中点可共报。由 $s_f-s_d=2\cos(m/2)\sin(G/2)$，这一距离为 $cG$ 量级。取两项的较大值也能得到同阶的反射不变标量读数，该标量在零角处有尖点。 [端点与误差阈值的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299285412)

<a id="ou-fold-hopf-line-phase"></a>

**用单个霍普夫探针区分三类折线登记角（手工推导）。** 在实单位四元数模型中，相对于共同的直达参照 $q_D$，登记角 $\psi$ 对应旋子 $q_D e^{i\psi/2}$。保留前述三个连续角度带。对探针轴 $n$ 记 $z=(i\cdot n)^2$，两霍普夫向量的内积为 $z+(1-z)\cos(\psi-\psi')$。异类登记角之差的绝对值遍历 $[G,D+\eta]\cup[2u,2D]$，其余弦最大、最小值分别为 $A=\cos G$、$B=\cos(\min\{2D,\pi\})$。这里 $2u<\pi$，而 $2D+G<2\pi$ 保证余弦在越过 $\pi$ 后回升也至多到达 $\cos G$。

对有向向量，最小球面角为 $\arccos(z+(1-z)A)$，其最大值在 $z=0$ 处等于 $G$。对无向直线，最小锐角距离为 $\arccos\max\{|z+(1-z)A|,|z+(1-z)B|\}$。若 $-B\le A$，垂直设置 $z=0$ 也达到 $G$。若 $-B>A$，两个绝对值在下式所给的设置处配平，得到最大间距
$$
z_*=\frac{-A-B}{2-A-B},\qquad d_*=\arccos\frac{A-B}{2-A-B}.
$$
这些最小间距都能在实角度带内达到。独立角度误差严格小于对应最小间距的一半即可保证判别，达到一半时，实报告空间中的测地中点可由两类共报。

先施加原生双侧门再读坐标轴 $i$，等于在施门前读轴 $\bar R iR$，再由左因子统一旋转。右因子带符号地置换坐标轴，所以门字也只给出 $z=0$ 或 $z=1$。垂直设置达到有向读数的最大间距。当 $D\ge\pi/2$ 时，垂直探针在 $\psi=\pm\pi/2$ 读到同一条直线，平行探针的读数恒定。此时实模型中可自由标定的斜轴达到 $d_*=2\arctan(\sin(G/2))$。 [原生双侧门与霍普夫模型](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

对 $0<z<1$，选取满足 $i\cdot n>0$ 的轴代表。在由登记纤维轴、探针横向分量及其四分之一转向构成的标架中，有向量坐标为 $(\sqrt z,\sqrt{1-z}\cos\psi,\sqrt{1-z}\sin\psi)$。对应的直线投影矩阵 $P$ 满足 $P_{31}=\sqrt{z(1-z)}\sin\psi$。若直线角度误差至多为 $\epsilon\in[0,\pi/2]$，则 $P$ 的算子范数误差至多为 $\sin\epsilon$。将该矩阵元除以 $\sqrt{z(1-z)}$、裁到 $[-1,1]$ 再应用 $R_Q$，得分误差至多为 $3c\sin\epsilon/\sqrt{z(1-z)}$。当 $D\ge\pi/2$ 时，$\psi=\pm\pi/2$ 的两条直线表明，精确恢复该得分的任何映射在投影矩阵范数下的利普希茨常数至少为 $c/\sqrt{z(1-z)}$。在最佳斜轴上，归一化得分的误差增益为 $1/G$ 量级，而直线报告的原始间距为 $G$ 量级。素数得分使用经典 RH 的冻结定理。探针标定与共同的旋子提升由几何模型给定。 [完整推导、有理相位适用域与出处](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299647236)

<a id="ou-fold-hopf-sine-budget"></a>

**给定正弦恢复误差增益时的探针设置（手工推导）。** 在 $D\ge\pi/2$ 的实模型中，恢复 $\sin\psi$ 的最小利普希茨常数恰为 $1/\sqrt{z(1-z)}$。上界来自投影矩阵元及裁剪，下界来自相同的两条折线，其正弦值之差为 $2$。若要求该常数至多为 $K$，须有 $K\ge2$，且 $z$ 位于 $[z_-,1-z_-]$，其中 $z_-=(1-\sqrt{1-4/K^2})/2$。直线间距随 $z$ 增长至 $z_*$ 后下降。由于 $z_*<1/3$，约束下的最优设置和间距为
$$
z_K=\max\{z_*,z_-\},\qquad d_K=\arccos\bigl(\cos G+z_K(1-\cos G)\bigr).
$$
当 $K=2$ 时取 $z=1/2$，得到直线间距 $2\arcsin(\sin(G/2)/\sqrt2)$，仍与 $G$ 同阶。若采用有理单位轴 $(3i+4j)/5$，则 $z=9/25$，正弦恢复常数为 $25/12$，直线间距为 $2\arcsin((4/5)\sin(G/2))$。该设置下素数得分的利普希茨常数至多为 $25c/4$。这两个设置的得分误差增益都有与角度带间隙 $G$ 无关的界。 [约束最优性及有理探针的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299843480)

<a id="ou-fold-native-line-signed-score"></a>

**原生线报告与补充取向得分（手工推导）。** 两根不同坐标轴的无向霍普夫读数决定第三根。相同读数的相对旋子带符号地保持三根坐标轴，故所有坐标读数的纤维是 $qQ_8$，其中 $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$。原生门字只置换这些轴并统一旋转输出，两条在该纤维内的输入即使按既有读数自适应选门也会逐步共报。在登记纤维上，这恰好识别模 $\pi$ 同余的角。当 $D\ge\pi/2$，两条折线在 $\psi=\pm\pi/2$ 共报。

在实模型中，先测横向霍普夫向量 $v$ 的直线，设角度误差上界为 $\epsilon\in[0,\pi/2]$。取报告直线的单位代表 $w$，以共用标架中的有符号内积 $v\cdot w$ 标定第二次素数得分，设其绝对误差至多为 $\delta$。两类符号的最近得分为 $R_Q(\pm\cos\epsilon)$，用两者的中点作阈值即可给直线定向。两次报告能保证判别的充要条件是 $\epsilon<G/2$ 且 $\delta<[R_Q(\cos\epsilon)-R_Q(-\cos\epsilon)]/2$。达到角度界时，$\eta,u$ 对应的向量中点给出同一条线和相同得分。达到得分界时，$\pm\pi/2$ 两向量共报一条偏转 $\epsilon$ 的线，并共报两得分的中点。第二次测量要求能对所选的实内积标定时延。 [纤维、误差阈值与等号见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7300193677)

**素数 $2$ 共振附近的高度权重（手工推导）。** 先在固定的霍普夫标架中，比较四分之一大圆弧 $e_3\to e_1$ 与连续两次正交四分之一转 $e_3\to e_1\to e_2$。两个终点的极轴及其正交补投影权重都是 $(0,1)$。独立标定赤道方位 $\phi$ 的标称失谐 $z_0=2\pi+4\phi$。取 $H=2^{60}$，在实际失谐 $z$ 处置 $u=(\gamma-H)/H$、$x=2e^{z/H}$、$A_f=-2\pi\sum_{H<\gamma\le2H}m_\gamma f(u)x^\rho/(H\log 2)$，其中 $\rho=1/2+i\gamma$，$m_\gamma$ 为解析重数。有符号读数为 $\Re(e^{-3iz/2}A_f)$。对最近素数幂 $2$ 的主项分部求和，单位积分的矩形窗 $f=1$ 与三角窗 $f=2-4|u-1/2|$ 分别给出连续峰形 $\operatorname{sinc}(z/2)$ 与 $\operatorname{sinc}^2(z/4)$，其中 $\operatorname{sinc}(v)=\sin(v)/v$ 在零处取一。余项分别由两个端点项和总变差 $4$ 控制。在标称失谐 $2\pi,4\pi$ 处，矩形峰形均为零，三角峰形分别为 $4/\pi^2,0$。若 $|z-z_0|\le1/4$，矩形读数的绝对值小于 $0.042$，故在绝对误差至多 $1/8$ 时两路都可报零。相同误差下，三角窗的一转报告大于 $0.248$，两转报告小于 $0.127$，用阈值 $1/5$ 即可区分。[第 3.1 节的冻结声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [尖截断传递与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7278568401)若两条路线共用失谐且允许少量配对交换，总体矩的比较会反转，见[矩形与三角窗的奇次矩](appendix-g-fixed-clock-shutters.md#ou-shared-detuning-box-tent-moments)。

**同一高度带上的三道无标签功率读数（算例）。** 取 $H=2^{64}$，比较直达弧 $e_3\to e_2$ 和折线 $e_3\to e_1\to e_2$。两路终点相同，投影权重也相同。给两路分别指定单位积分的制备权 $p(u)=2u$ 和 $p(u)=2(1-u)$。对每道透射函数 $m\in\{u,1-u,h\}$ 读取功率 $|e^{-z/(2H)}A_{pm}|^2$。去掉标签，保留三个数及其重复次数。两种路线的拟合可以各自选取 $|z|\le1$、正增益 $g$ 与加性背景，每次拟合的三道读数共用这些参数。施加增益和背景后，每道读数的绝对误差至多为 $g\epsilon$。

置 $\beta=u^5(1-u)^5$、$h=u+(\partial_u^2+1)^2\beta/120$。这个透射函数取值在 $[0,1]$，Lipschitz 常数至多为 $2$，与前两道的 $L^1$ 距离各至少为 $1/60$。$h-u$ 的傅里叶变换含有因子 $(1-z^2)^2$。它在 $z=\pm1$ 的二重零点使两种线性制备权下的复振幅均与重复使用 $u$ 时相同。设 $a=|\int_0^1 2u(1-u)e^{iu}\,du|^2$、$b=|\int_0^1 2u^2e^{iu}\,du|^2$。在失谐边界，连续模型的两个排序三元组为 $(a,b,b)$ 和 $(a,a,b)$。首次可共报的误差为 $\epsilon=(b-a)/4\approx0.080604612$，也是两个失谐量独立拟合时的最小值。在边界取单位增益，把第二组的背景上移 $(b-a)/2$，再取两组逐项中点，即得到共同报告。若只保留集合，两组读数便相同。尖截断界将这个透射函数在实际零点高度带上的同报半径限制在 $0.080604597$ 与 $0.080604626$ 之间。[推导与数值证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302262556)

复均值给出了另一种利用高度权重的办法，此时两条路线共用同一失谐。在圆腰球面上，取一转路线的弧段角 $3\pi/8,3\pi/8$，两转路线的弧段角 $\pi/8,\pi/2,\pi/8$。每次均转直角，两转路线的两次转弯同向。对齐有序端点，沿同一条最短测地线闭合。选取两条闭路的有向面积同号的构型，记一转路线减去两转路线的有向输运角差为 $\Delta$。令 $v=\sin(\pi/8)$，两块面积的大小为 $A=2\arctan((1-v)/(1+v))$ 与 $B=2\arctan v$，故 $|\Delta|=|A-B|$。若沿端点张成的平面反射其中一条路线，两面积异号，$|\Delta|=A+B=\pi/2$。此时 $e^{12i\Delta}=e^{-12i\Delta}=1$，下述复均值的两路间隙消失。[圆腰球面上的输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

在两个已标号的端点 $j=p,q$，用分析角 $0$ 和 $\pi/8$ 读取同一指针。若 $u$ 是该分析角下两项无序平方投影中较小的一项，则 $2(1-2u)^2-1$ 依次给出 $z_j=e^{4i\theta_j}$ 的实部和虚部。两端共用的安装角在 $Q=z_q/z_p$ 中抵消。取 $p=100000000000031$、$q=109050773266529$ 和 $\lambda=4\log(q/p)$。仪器独立标定 $Q=e^{i(\lambda\gamma+6r\Delta+\epsilon)}$，其中一转取 $r=1$，两转取 $r=-1$。假定 $\mathbb E[e^{2i\epsilon}\mid\gamma,r,H]=b_2$ 对两条路线和各个窗设置相同，且 $|b_2|\ge0.95$。

取窗中心 $T=2^{64}$，以解析重数乘窗权重为比例抽取正零点纵坐标。令 $y=(\gamma-T)/H$，在 $|y|\le1$ 上比较对称四次权 $(1-y^2)^2$ 与权重 $(1-y^2)^2(1+y)$，窗外权重为零。记 $d=\log 2-2\lambda$，以 $F$ 表示对称四次权的归一化余弦变换，满足 $F(0)=1$。奇部给去掉中心相位的素数 $2$ 峰形 $F(dH)$ 增加正交分量 $iF'(dH)$。在变换变量 $u>0$ 处，模平方 $F^2+(F')^2$ 的导数为 $-12(F')^2/u$，故模平方随 $u$ 增大而不增。

两种权重的高度积分均为 $I=16H/15$。由显式零点计数，乘入重数后的总权重 $W$ 满足 $6.69I<W<6.81I$。取 $x=(q/p)^8$。在 $|V-T|\le3.2\times10^{12}$ 内，含端点的前缀 $\sum_{0<\gamma\le V}m_\gamma e^{i\gamma\log x}$ 的素数 $2$ 主项为 $-(\log2)/(2\pi\sqrt x)\int_0^V e^{-idt}\,dt$。有符号截断估计给近、远零点尾项合计上界 $1600(47^2+48)$，极点与双伽马函数项上界 $30\cdot48/0.69$，其余频率和替换系数的误差合计至多 $61$。三者之和小于 $6\times10^6$。窗权在两端为零，分部求和把余项界乘以窗权的总变差，再除以 $W$ 即得归一化均值误差界。最大半宽处 $F(dH)<-0.0404$，故整个区间上的倾斜峰形模都大于 $0.0404$。每条路线的复均值报告误差至多为 $10^{-4}$ 时，对任一共用半宽 $10^{12}\le H\le3.2\times10^{12}$，倾斜窗的两个 $\mathbb E[Q^2]$ 报告相差大于 $0.00062$。在 $H=2.57\times10^{12}$ 处，倾斜窗的报告差大于 $0.0013$，对称窗的报告差小于 $0.000203$。比较使用同一校准下的复报告。[有符号陆道余项与数值界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365327640)

**窗沿独立移动时的四格复读数（模型、手工推导与有理计算）。** 沿用等长、同端点的一转和两转圆腰路线。两路在超静态时空中同步出发，以同一恒定亚光速沿测地段行进，转角处瞬时转向且不停留。保留腰面法线投影的平方与其正交补的平方。若单位指针的初始带符号法向分量相同，两路的这两个份额和两种经过时间各自相同。控制器另测平行输运后的出发切向与到达切向的内积绝对值 $j$，一转为 $0$，两转为 $1$。令 $T=2^{64}$、$\Delta=\log(3/2)$、$c_\pm=T+b\pm j\pi/(2\Delta)+\delta_\pm$，其中 $|b|\le2900$、$|\delta_\pm|\le1.44$。四格保留行标签 $\pm$ 和素数标签 $q=2,3$。每格以 $T\pm3059$ 为标称窗沿，两沿各可独立移动至多 $63$，并独立选择是否纳入恰落在窗沿的零点。[相同端点与转弯读数](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

用临界线定理 [@thm-ou-ch03-imported-rh]，记 $w_c(t)=\bigl[(3048^2-(t-T)^2)/(3048^2-(c-T)^2)\bigr]^2\operatorname{sinc}^{12}((t-c)/42)$。一格的读数是在实际窗内按解析重数求和的 $-w_c(\gamma)e^{i(\log q+s)(\gamma-c)}$，再除以 $(\log q)\int_{\mathbb R}w_c(t)\,dt/(2\pi\sqrt q)$。同一行共用频偏 $|s|\le0.00447$。各格先承受模至多为 $0.1$ 的加性误差，再乘任意非零复行、列增益。每条候选路线可各自拟合这些偏差和增益。比如左沿移到 $T-2996$、右沿移到 $T+3122$ 时，若左沿恰是零点且取开端点，漏项界计入该点的全部权重。以中心在 $u$ 的单位窗计数上界 $1.6\log(3+|u|)+6$ 分箱，归一化漏项小于 $1.122\times10^{-4}$。全线和的主项为 $z_c(s)e^{-ic\log q}$，其中 $|z_c(s)|>0.99557$。极点、伽马项与素数幂 $4$ 的合计误差小于 $10^{-16}$。因此四个增益前的归一化读数各自离其主项至多 $\epsilon=0.1+1.122\times10^{-4}+10^{-16}$，均非零。令 $C=Y_{-,2}Y_{+,3}/(Y_{-,3}Y_{+,2})$，行、列增益在交比中消去。其辐角在模 $2\pi$ 下与 $-j\pi$ 的距离至多为 $2\Delta\cdot1.44+4\arcsin(\epsilon/0.99557)<\pi/2-0.000136$。读数 $\operatorname{Re}(C/|C|)$ 在一转时大于 $0.00013$，两转时小于 $-0.00013$。[计数界、闭射线漏项估计与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7385584983)

**用两次相干读数定位平移窗（手工推导）。** 按解析重数 $m_\gamma$ 计正零点。令 $H=2^{64}$、$a=\log 2/(2\pi\sqrt2)$，在未知的右闭窗 $W_u=(H(1+u),H(2+u)]$ 内取归一化相干和。这里 $|u|\le1/8$，两次设置共用同一窗、同一频率标尺和相位基准。设仪器将整个相干和乘以方位因子 $e^{i\phi}$，并以不超过 $10^{-7}$ 的复模误差报告读数。

$$
R_z(\phi,u)=-\frac{e^{i\phi}}{aH}
\sum_{\gamma\in W_u}m_\gamma e^{i(\log 2+z/H)\gamma}.
$$

取 $x=2e^{z/H}$。相减窗沿处的两个含端点陆道和，保留素数 $2$ 的共振项，得连续近似 $e^{-z/(2H)}\operatorname{sinc}(z/2)e^{i(\phi+z(3/2+u))}$，其中 $\operatorname{sinc}(v)=\sin(v)/v$ 在零处取一。对 $z=0,\pi$，两个窗沿均满足 $T\le17H/8$、$x<2.01$、$\log(3xT)<48$、$\log(2T)<48$ 及 $\log x>0.69$。又因 $1/(a\sqrt{x})<10$，两个归一化余项的模之和至多为 $E=2\cdot10^7(2.01\cdot48^2+48/0.69)/H<5.1\times10^{-9}$。在 $z=0$ 对 $(7H/8,9H/8]$ 与 $(15H/8,17H/8]$ 同样相减，归一化主项的模分别为 $(9H/8-7H/8)/H=(17H/8-15H/8)/H=1/4$。两窗沿的同一误差界 $E<1/4$ 排除了两段中任何一段的零点和为空。

在 $z=\pi$ 处，$(\phi,u)=(0,1/8)$ 与 $(\pi/4,-1/8)$ 的主项同相同幅，相位为 $13\pi/8$（模 $2\pi$）。两实际读数的中点可作为共同报告，故仅读这一档时，平移量 $u$ 的最坏估计误差至少为 $1/8$。总报零恰达此界。在共振处 $z=0$，两主项分别为 $1$ 与 $e^{i\pi/4}$，对应的误差圆盘分离。合用两档报告 $Y_0,Y_\pi$，以主辐角 $\operatorname{Arg}(iY_\pi/Y_0)/\pi$ 估计 $u$。令 $\eta=10^{-7}+E$，两档的理想振幅分别为 $1$ 和大于 $0.63$ 的数。两项辐角误差合计给出的位移误差至多为 $[\eta/(1-\eta)+\eta/(0.63-\eta)]/\pi<9\times10^{-8}$。在下文的固定极角下，这两个方位在极轴与正交补上的投影模平方相同。 [余项界、误差传播与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285715091)

**五个高度窗的强度读数（手工推导 / `CERT`）。** 令 $H=2^{80}$，将 $(H,2H]$ 分成五个右闭窗 $(t_{j-1},t_j]$。在失谐量 $z\in[\pi,3\pi]$ 处，在上述归一化相干和中令 $\phi=0$，以第 $j$ 窗代替 $W_u$，取模平方得 $P_j(z)$。至少四路满足 $Y_j=b+gP_j(z)+e_j$、$|e_j|\le g\eta$，共用未知背景 $b\in\mathbb R$ 与未知增益 $g>0$，另一路可为任意值。每个候选失谐量可以各自拟合背景和增益。

宽度占比为 $\ell$ 的窗，其连续峰形强度为 $I_\ell(z)=2(1-\cos(z\ell))/z^2$。由临界线定理 [@thm-ou-ch03-imported-rh]，把 $x^\rho$ 的尖截断和除以 $\sqrt{x}$。对 $x=2e^{z/H}$、$T\in[H,2H]$，所得相干前缀和与素数 $2$ 的积分主项相差至多 $M=5\,308\,500\,000$。两前缀相减并归一化，误差至多为 $2M/(aH)$。又因 $a>1/15$ 且 $1-e^{-z/(2H)}<5/H$，归一化振幅与连续窗积分相差至多 $\delta=(30M+5)/H$。为控制导数，先从两个振幅中去掉共同相位 $e^{3iz/2}$。对 $z$ 求导相当于给高度 $t$ 处的项乘上 $i(t/H-3/2)$。此权的两端点模加总变差至多为二，故分部求和给出的去相位振幅导数误差同样至多为 $\delta$。连续振幅及其导数的模分别至多为 $1$ 和 $1/2$，于是 $|P_j-I_{\ell_j}|\le(2+\delta)\delta$、$|P_j^\prime-I_{\ell_j}^\prime|\le(3+2\delta)\delta$，两者均小于 $10^{-12}$。下面的比值界已计入这两项误差。窗宽占比取 $(29,19,4,19,29)/100$ 时，四个外侧窗只给出两个连续强度水平。在整个失谐区间上，较宽的外侧窗始终较亮。用正增益和背景将两个水平分别标定为 $1$ 和 $0$，由允许误差吸收离散谱与连续峰形的差，再令中间一路为 $0$。当 $\eta\ge10^{-12}$，同一组报告 $(1,0,0,0,1)$ 与区间内每个失谐量都相容。

改用窗宽占比 $(2,3,4,5,6)/20$。任意两种解释至少共用三路有效读数。将这三路按窗宽从小到大记为 $i,j,k$，取比值 $(Y_j-Y_i)/(Y_k-Y_i)$ 以消去背景和增益。对这组窗宽，任意三路的总强度跨度 $D=P_k-P_i$ 大于 $7/500$，理想比值 $(P_j-P_i)/D$ 对 $z$ 的导数大于 $19/5000$。当 $\eta=10^{-6}$，相邻强度差足以保持读数次序，观测比值与理想比值相差至多 $2\eta/D$。取相容失谐量上下界的中点，误差至多 $5/133$ 弧度。只用连续峰形拟合时，将误差预算加上 $10^{-12}$，相容失谐量的跨度仍小于 $0.076$ 弧度。

在固定球面标架中取极角 $\theta=\pi/3$。以端点为归一化状态，沿极轴及其正交补的投影模平方在任意方位角处均为 $(1/4,3/4)$。对强度读数，独立标定 $z=2\pi+2\phi$。方位角由 $0$ 变为 $1/8$ 弧度时，失谐量由 $2\pi$ 变为 $2\pi+1/4$。对称分窗容许同一份强度报告，异宽分窗在上述误差下则能区分这两个端点。[尖截断传递与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268818218) 两条路线也可共用端点，通过四次功率读数消去共同增益。 [登记高度箱的三快门与四次功率读数](appendix-a-window-cutoffs-and-path-memory.md#ou-registered-height-four-shutters)

**五个紧排高度窗的相位读数（手工推导）。** 令 $H=2^{48}$，取窗中心 $c_j=c_0+j/9$，其中 $j=0,\ldots,4$、$19/18\le c_0\le3/2$。第 $j$ 个右闭窗的两端为 $H(c_j\pm1/18)$。取 $\phi=0$，在此窗上计算归一化读数 $R_z$，每项乘以窗权 $(1-18^2(\gamma/H-c_j)^2)^2$。直接读其相位，整体负号已含在 $R_z$ 的定义中。五路共用一个未知相位旋转，至少四路报告与旋转后的相位相差至多 $\eta$，按圆周角距离计。每种解释可各自拟合旋转并指定一路任意读数。

在 $0\le\phi\le\pi$ 上独立标定 $z=8\phi-4\pi$。取 $\phi=0,\pi$ 两个端点，对应 $z=-4\pi,4\pi$。它们若能共用一份报告，至少有三路在两种解释下都有效。施加相对旋转后，这三路的相位差都必须在 $2\eta$ 以内。在连续峰形中，编号 $0,2,4$ 的相位差去掉共同角后可取为 $0,-2\pi/9,-4\pi/9$。这三点所在的最短圆弧长为 $4\pi/9$，在所有三路组合中最短。把这段弧居中，再取两种预测的相位中点，在 $\eta=\pi/9$ 时便得到共用报告。其余两路各取一种解释的预测相位。

窗权在两端均有二重零点。将窗权放入陆道围道积分，可将每路实际相位与连续相位 $c_jz$ 的差界在 $1.1\times10^{-28}$ 弧度以内。两个端点首次可共用报告的容限因而落在 $\pi/9\pm1.1\times10^{-28}$ 之间。把窗组从高度带底端移到顶端，容限变化小于 $2.2\times10^{-28}$ 弧度。两端点的轴向与正交补权重始终相同。此读数假定频率尺度已经标定、零点按指定权重相干制备，且探测误差满足上述界限。[围道估计与相位复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272769495)

**零均值定时抖动下的五次相干功率读数（手工推导 / `CERT`）。** 仍用右闭高度带 $(H,2H]$，现取 $H\ge2^{70}$、$|z|\le3\pi$。在 $[0,1]$ 上令 $\beta(x)=30x^2(1-x)^2$，区间外取零。沿用前文的相干归一化，把失谐量换成 $t$，再用窗权 $4\beta(8(\gamma/H-1-q))$ 加权求和。分别取 $q=9/32,13/32,19/32$，得到振幅 $L(t),M(t),R(t)$。五路报告 $Y_0,Y_+,Y_-,Y_L,Y_f$ 依次对下列振幅取模平方并求均值。

$$
L+R,\qquad L+iR,\qquad L-iR,\qquad L,\qquad L+e^{i\alpha}M.
$$

同一制备中，各振幅均在 $t=z+\xi$ 处按同一抖动分布求值，其中 $\mathbb E\xi=0$、$|\xi|\le r$。每种制备的五路读数共用背景与正增益。比较两种候选制备时，分别拟合各自的这两个参数。令 $P=(Y_++Y_-)/2-Y_L$，用它分别除 $D=(2Y_0-Y_+-Y_-+i(Y_--Y_+))/4$ 和 $S=(2Y_f-Y_+-Y_-)/4$，即可消去两项标定参数。记所得比值为 $V=D/P$ 和 $Q=S/P$。

在连续峰形中，零抖动处 $(\arg V,\log|V|,Q)$ 对失谐量、方差与三阶矩的线性响应行列式为 $d^3(d^2-e^2)e\sin(ez+\alpha)/12$，其中 $d=5/16$、$e=1/8$ 是相应的窗中心差。尖截断估计保证在有限高度下，$\alpha=0$ 时坐标区间中心附近仍恰有一个单零点，$\alpha=\pi/2$ 时整个坐标区间内行列式均为正。

要看清这个零点的影响，可让 $\xi/r$ 以概率 $1/3$ 和 $2/3$ 分别取 $-1$ 和 $1/2$，或将该分布反射。两种分布的均值都是零，方差都是 $1/2$，三阶矩分别为 $-1/4$ 和 $1/4$。第五个振幅组合取同相时，在零点附近微调失谐量和其中一个方差，可使两组功率经标定后完全相同。两组失谐量间距的 $r^3$ 项系数介于 $0.008415$ 与 $0.008420$ 之间。同相设置在整个坐标区间上的最坏失谐误差为三阶。仅将第五路的相对相位前移四分之一圈，便可从首阶响应中辨认三阶矩。对精确的功率均值，此时最坏失谐误差在 $r\to0$ 时恰为四阶。若允许每路功率均值的误差至多为共同增益的 $\eta$ 倍，拟合实际有限高度的剖面时，在所给失谐区间内，对充分大的 $H$ 和充分小的 $r$，误差一致为 $O(r^4+\eta)$。五阶展开的余项在此区间上一致，相位坐标区分局部反演邻域以外的失谐，四分之一圈设置的雅可比行列式在邻域内有一致正下界。用极限剖面代替有限高度剖面另加 $O(\log^2(H)/H)$。[推导与独立数值界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270475029)

**三次强度读数的伸缩标定（手工推导 / `CERT`）。** 现取 $H=2^{80}$。对 $H<\gamma\le16H$ 的正零点按重数作逆平方加权。记 $W=\sum\gamma^{-2}$，相干返回振幅为 $Z(u)=W^{-1}\sum\gamma^{-2}e^{i\gamma u}$。设仪器的相位律 $u(t)$ 为严格递增的仿射函数，两处共振峰的强度共用未知加性背景 $B$ 与未知正增益 $G$。在素数标签 $p=2,3$ 的最近素数幂区域内，选取 $t_2<t_3$，使 $h_p=H(\log p-u(t_p))$ 满足 $|h_p|\le r=10^{-3}$。记 $h=h_3$、$\delta=h_2-h_3$、$\Delta=\log(3/2)$，则两点间的相位增量为 $\Delta+\delta/H$。

令 $m=15/16$，$F(z)=|m^{-1}\int_1^{16}v^{-2}e^{izv}\,dv|^2$，$g=2(\log 3)^2/(3(\log 2)^2)$，$\ell=1/(H\Delta)$。在标签 $(2,2,3)$ 附近依次按归一化偏移 $(x_0,x_1,x_2)=(0.08419753,0.34103169,0.64609933)$ 预约三次读数，第 $j$ 次时刻为 $t_p+x_j(t_3-t_2)/(H\Delta)$。将上述陆道界作分部求和，实际强度 $G|Z|^2$ 可用 $\beta f_j$ 逼近，其中 $\beta=G[\log(2)m/(2\pi\sqrt{2}HW)]^2>0$，$f_j=a_jF(x_j-h+\lambda_j\delta)$，$a=(1,1,g)$，$\lambda=(\ell x_0-1,\ell x_1-1,\ell x_2)$。逐次逼近误差小于 $10^{-11}\beta$。

理想模型中，未知背景和增益由比值 $(Y_2-Y_0)/(Y_1-Y_0)$ 消去，令理想比值为 $R(h,\delta)=(f_2-f_0)/(f_1-f_0)$。在上述偏移的 $4.8\times10^{-9}$ 邻域内存在一组精确偏移，使原点处 $R_h=R_{hh}=R_{h\delta}=0$ 且 $R_\delta\ne0$。采用这组精确偏移对应的理想峰形，将观测比值截入 $R(0,\cdot)$ 在 $[-2r,2r]$ 上的值域，再反解增量。共同中心误差在线性和二次项抵消，理想模型在精确偏移处的无噪声误差小于 $1/3000000$。

即使用上面显示的有限小数预约读数，把实际零点谱与连续峰形的差异、探测误差及额外的时刻误差合计控制在每次 $10^{-5}\beta$ 内，区间计算给出 $|\widehat\delta-\delta|<1/40000$。若独立测得两标记时刻的物理间隔 $d_t=t_3-t_2$，斜率估计 $(\Delta+\widehat\delta/H)/d_t$ 的绝对误差小于 $1/(40000Hd_t)$。 [标定推导与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264750010)

**交替亮参考曝光。** 在精确均值模型下，沿用上述零点窗和预约时刻，由独立暗场曝光给出两个探测器的暗计数均值。等间隔 $d$ 做四次亮参考曝光，每次换向。设两种接法共享同一时刻的对数照明反差 $c$，且 $c'$ 的利普希茨常数不超过 $M$。扣除暗计数后，依次得到对数比 $r_i=\log(Y_i/X_i)=\log\kappa+(-1)^i c(id)$，其中 $\kappa$ 是稳定的两路效率比。每次曝光的共同亮度可以不同。

以 $(1,3,3,1)/8$ 给四个对数比加权，误差就是相邻两个二阶差分之差的八分之一。两个二阶差分的积分核都是三角形，相减后在中点换号。令 $c''$ 在两个半段分别取 $M$ 和 $-M$，可达到最坏误差 $3Md^2/16$。同间隔的最优三次亮参考曝光留下 $Md^2/4$ 的误差。若计数流相互独立且按同一剂量成本计价，换向开销可忽略，则在标称等亮度、零反差处，按权重比例分配固定参考剂量可保持等输入参考曝光的泊松方差首项。

三次信号读数共用稳定增益，分光器无损且透射率与频率无关。在精确均值模型中，前两次信号曝光只记录透射支，已知透射率均为 $1/T$。第三次记录两支，透射率为 $(1+e)/T$，其中 $|e|\le10^{-5}$。把第三次扣暗后的透射计数率与按效率比折回的互补计数率相加可恢复总信号率。取 $T=1.00001$，在中心 $h=\delta=0$ 生成读数，再按实际谱剖面作局部反解。在允许的 $e$ 和参考反差中取最坏情形，$\delta$ 在该局部反解支上的可行半宽首项约为 $2.7922\times10^{-6}Md^2$。例如 $Md^2=10^{-3}$ 时，这一首项约为 $2.7922\times10^{-9}$。[曲率界、同读数构造与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266235068)

将这个标定用于第 12 章的共享钟还需要独立确认谱实现、权重制备、探测律与相同物理尺度。

**共振附近的两次交换测量（手工推导 `ARGUED`，数值区间 `CERT`）。** 固定高度时，同样可以由邻近的素数幂控制两次交换测量（SWAP）的读数。由 [@thm-ou-ch03-imported-rh]，沿用第三章 §3.2 的余弦三次方窗。对 $|\gamma_i|\le8192$ 的正负零点纵坐标逐个计入解析重数，记其谱权为 $w_i$。两次设置使用同一个密度矩阵 $\rho$，其对角元为 $p_i=q_iw_i/\sum_j q_jw_j$，其中 $1/2\le q_i\le3/2$。每次试验制备两个相互独立的副本，对其中一个施加 $U(t)=\operatorname{diag}(e^{it\gamma_i})$。SWAP 的对称结果概率为 $S(t)=(1+\operatorname{Tr}(\rho U(t)\rho U(t)^*))/2$。[第三章的窗权定义](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

令 $c_0=(\log14)/2$。待辨认的分支为 $\sigma=\pm1$，两处标定后的对数伸缩为 $t_\pm=(\sigma\pm1)c_0+\delta_\pm$，且 $|\delta_\pm|\le1/1024$。靠近零的设置保留较大的相位重叠。远端在 $\pm\log14$ 附近，取正频率时窗内没有素数幂，而频率加倍后只有 $193,197,199$ 可能落入窗内，且两侧的素数只能落在窗边。由 $\cos^2u=(1+\cos2u)/2$，这个二次谐波给出远端余弦的二阶矩上界。近、远两处共用同一个谱权归一化因子。以下两个阈值都允许每次概率读数有至多 $0.033$ 的绝对误差。若只用二阶矩的上界 $1$，这套估计给出的充分纯度阈值为 $0.827766$。用上二次谐波，阈值降至 $0.751747$。

例如，若 $\operatorname{Tr}(\rho^2)\ge4/5$，则 $\sigma[S(t_-)-S(t_+)]\ge0.114253$。即使每处概率读数偏差各达 $0.033$，有符号的差仍至少为 $0.048253$，从而能由差的符号辨认分支。单个未加偏置的读数关于 $t$ 为偶函数。若 $\rho$ 为对角矩阵，则所有设置的读数都相同。[显式公式估计与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265705446)

**整数时钟上的共用删点算例（手工推导，`ARGUED`）。** 由 [@thm-ou-ch03-imported-rh]，取整数 $N\ge3$，设 $t=(N(\log N)^{3/5})^{-1}$、$s=\log N/(\pi MN)$，其中 $M=2+\gamma_{\mathrm{EM}}-\log(4\pi)$。正零点纵坐标 $\gamma$ 的 Li 概率为 $2m_\gamma/[M(\gamma^2+1/4)]$，$m_\gamma$ 是解析重数。两种读数共用一组删去的纵坐标，删去总概率至多 $st^{3/2}$，保留概率重新归一化。费耶尔读数 $X_N$ 取 $|N^{-1}\sum_{j=0}^{N-1}c_\gamma^{2j}|^2$ 的保留均值除以 $s$，其中 $c_\gamma=(\rho-1)/\rho$、$\rho=1/2+i\gamma$。

令 $y>2$ 满足 $ye^{-y/2}=2/N$。在 $u=y\pm1/(2N)$ 对归一化的完整曼戈尔特读数 $e^{-u/2}U(e^u)$ 等权取平均。每个保留纵坐标的两项谱余弦允许加同一自由相位，积分余项照原式保留。以 $M$ 减去这个平均的相位最大值，再乘 $4\pi e^{y/2}/y^2$，得第二个读数 $Y_N$。[积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

尖截断公式把窄带计数的傅里叶误差联系到 $k/N$ 接近 $\log q$ 的次数。按约分后的分母和素数幂分组，再对每组按冯·曼戈尔特权重求和。在一个自然密度为一的整数集合上，把 Li 质量除以 $st^{3/2}$ 后，局部坐标 $v=N/(\gamma\sqrt{t})$ 与 $w=\operatorname{dist}(\gamma/N,(2\mathbb Z+1)\pi)/t$ 的极限密度为 $3/(2\pi)$。权重取 $3$ 和 $2$ 时，删点代价除以 $t$ 的局部极限是 $v^2+w$，其低于 $z$ 的区域质量为

$$
\frac{3}{2\pi}\int_0^{\sqrt z}(z-v^2)\,dv=\frac{z^{3/2}}{\pi}.
$$

从最低代价起填满单位质量，截止值为 $\pi^{2/3}$，平均代价为 $3\pi^{2/3}/5$。把连续填充换成整枚纵坐标时，用李概率除以 $s$ 度量质量，省略预算为 $t^{3/2}$。取固定且充分大的 $q_0$，预留 $N^2/2\le\gamma\le N^2$ 且 $\operatorname{dist}(\gamma/N,(2\mathbb Z+1)\pi)\le q_0t$ 的零点。同一密度一序列上的矩形计数给出预留质量 $\sim 2q_0t/(\pi N)$，足以补回质量至多为 $O(t/N)$ 的边界原子。预留带内每个原子质量为 $O(N^{-3})$，单位质量代价为 $O(t)$。去掉最后一个只用了一部分的原子，再用预留带的整枚原子补足预算，剩余质量误差为 $O(N^{-3})$，额外代价为 $O(t^2/N+N^{-3})=o(t^{5/2})$。单独优化任一读数时，可在该项代价任意小的区域内填满单位质量。于是用同一组纵坐标优化 $3X_N+2Y_N$，相比两项各用一组纵坐标取得的加权最优值，多出的代价渐近于 $(3\pi^{2/3}/5)t^{5/2}$。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264889291)

**双带宽端点算例。** 按解析重数 $m_\gamma$ 计正零点。令 $\ell=\log2$、$B=\log K/20$，固定 $\alpha=1/3$ 或 $-1/3$，从整数 $K,\ldots,2K$ 均匀抽取同一个 $k$ 用于两个端点和两个带宽。设 $U=2\pi(k+\alpha)/\ell$，取右闭窗口 $(T_1,T_2]=(U,2U+\tau]$，并记 $d=2\pi/(T_2-T_1)$。

用核 $K_0(x)=3(\sin(x/4)/(x/4))^4/(8\pi)$（正弦比在原点取 $1$）。带宽 $B$ 与 $2B$ 的加权截断差合成 $F(x)=x\int_x^{2x}K_0(y)\,dy$。两个端点的实读数取为

$$
V_c=\sum_{\gamma>0}m_\gamma F\bigl(B(\gamma-T_c)\bigr)
\int_1^2\cos\bigl((\ell+ud)(\gamma-T_c)\bigr)\,du,\qquad c=1,2.
$$

写 $W_c=V_c-\mathbb E_K V_c$。显式公式将 $(4\pi B/9)^3\mathbb E_K[W_1^2W_2]$ 写成 $C(\tau)+O(B^{-1})$，在 $0\le\tau\le1$ 上一致。下端点的两个对数频率与上端点的两倍频率配平，留下同一奇素数的幂次。记 $r_p=p^{-3/2}e^{i\tau\log p}$，得到

$$
C(\tau)=6\ell^3-2-2\Re\sum_{p>2}(\log p)^3
\sum_{m\ge1}\left(2m-1+\frac{2}{p-1}\right)r_p^m,
$$

其中 $p$ 遍历奇素数。区间计算给出 $C(0.292431)<0<C(0.292434)$，斜率与曲率界确认首个正根 $\tau_*$ 位于这个夹区，且整个夹区上 $91<C'(\tau)<92$。$F(0)=0$，零点和局部一致收敛，所以上端点扫过重零点时读数仍连续。对充分大的 $K$，同一夹区内可取 $\tau_K$ 使经验混合三阶矩恰为零，且 $|\tau_K-\tau_*|=O(1/\log K)$。[推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264162461)

**三带宽下的一阶相位校正算例（手工推导）。** 沿用同一整数块和右闭端点，取 $K=\lceil e^{49200}\rceil$、$b=2112$。令 $D(x)=\mathbf1_{x>0}-\int_{-\infty}^x K_0(y)\,dy$、$G(x)=x[-D(x)+9D(2x)-8D(4x)]$，用 $G(bs)$ 替换上式中 $s=\gamma-T_c$ 处的 $F(Bs)$。将读数乘以 $4\pi b/9$，主零点和保留 $0<\gamma\le100K$。每个端点的两次线性曝光在取混合三次矩前平均。两次的第二频率相对偏移为 $r_c(k)\pm h_c(k)$，其中 $|h_c(k)|\le1$、$|r_c(k)|\le R$、每组 $r_c$ 在块内的总变差至多 $2R$，且 $R\le e^{-b/8}/[50(50000b\log(104K))^{3/2}]$。

令 $X,Y$ 为两个端点的标称读数，$E$ 为共同整数块上的平均，记 $Z^\circ=Z-EZ$。另行指定逐条记录的扰动模型 $(X,Y)\mapsto(X+\epsilon Xr_1,Y+\epsilon Yr_2)$。一阶校正是 $E[((X+\epsilon Xr_1)^\circ)^2(Y+\epsilon Yr_2)^\circ]$ 在 $\epsilon=0$ 的导数。将它用于频率偏移的实际曝光，需要把这类偏移对记录的作用标定到上述两个扰动方向。计算算术代理量时，对素数相位的乘积分布取平均。要将该代理量用于整数块上的实测导数，还须给出两者之差的确定性界。在此乘积平均中，两端共用素数截断 $\log p\le260+\xi$，其中 $\xi$ 是 $198$ 个独立的 $[0,1/198]$ 均匀变量之和。这样，同一素数在方差、协方差和三次矩中有同一个删去概率。为看清五次项，在平坦频带内令 $t=\log p$、$x=p^{-1/2}$，并以 $\theta$ 表示下端点的均匀相位。下端点的一次和三次谐波与上端点的一次谐波配对。每个次序对应的相位平均是

$$
\mathbb E_\theta[\cos\theta\cos(3\theta)\cos(2\theta+\tau t)]
=\tfrac14\cos(\tau t).
$$

计入两个次序及三个谐波的振幅，得到 $-4t^3x^5\cos(\tau t)$。要用有限个辅助零点估算修正项，还需控制零点和的尾部。若 $g(s)=e^{s/2}\sum_j\mu(j)f(js)$，则在其余弦变换中换元 $t=js$ 后，第 $j$ 项的频率为 $\gamma/j$。例如在上述平滑窗的低频方差项中，取第 $642$ 个正零点 $\gamma\approx991.374294$ 和 $j=2$，置 $u=(1-1/(2j)+i\gamma/j)/198$。单个均匀密度的因子 $\lvert(1-e^{-u})/u\rvert$ 约为 $0.75714$，大于 $1/3$。因此，要为这一截断给出一致精度，必须估计所有这些膨缩频率下的尾项。 [变频计算与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268343021)

### 完整素数尾项与预定成功的有理 Robin 证书 {#sec-ou-appc-robin-explicit-precision}

**手工推导（`ARGUED`）。** 固定窗口估计控制选定的谱读数；本节改用完整素数尾项，回答另一项精度问题：对每个 $n>5040$，能否预先给出使现有有理判官成功的有限索引？答案是可以，且不限制素数秩或指数。记 $\sigma(n)=\sum_{d\mid n}d$，$\omega(n)$ 为不同素因子数，$\gamma$ 为欧拉常数，并定义

$$
\mu(n)=\gamma+\log\log\log n-\log(\sigma(n)/n),\qquad
\Delta(n)=e^\gamma n\log\log n-\sigma(n).
$$

下文证明 $\mu(n)>1/(4000n)$、$\Delta(n)>1/4000$，并构造索引上界 $400000(n+1)^2$ 的成功证书。另给只依赖 $\omega(n)$ 上界的索引。这里的索引数有限，但不作实用运行时间估计。

**来源与依赖。** 经典 RH 由 [Levent Alpöge 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供；经 [`RHSharpActualEnvelope.on_line`][ou-rh-line] 得实际零点实部均为 $1/2$。它在下文三处使用：已有 `effective_robin_margin` 的全域正性用于极小值的取得；大素数带的 Abel／根估计用于统一算术储备；`actual_weighted_tail_lower` 用于完整带权尾项的下界。[第 22 章的全秩接口](https://github.com/the-omega-institute/trureturing-books/blob/cc677c03d6ede9b1c446fd12213a074834accbc6/books/quantum-geometry/zh/ch22-s04-critical-line-and-rh.md#thm-robin-of-rh) 已给原 Robin 不等式；本节增加预定成功精度，不重复证明 RH。冻结 RH 与有效 Robin 声明的公理记录为 `{Classical.choice, Quot.sound, propext}`；以下扰动和成功索引是额外书面数学，不是新的冻结定理或 `axioms=[]` 证明。

**1. 从原证明提取两项统一储备。** 对 $z\ge100$ 置

$$
\begin{aligned}
D(z)&=\sqrt z\log z,&P_z&=\{p\text{ prime}:p\le z,\ p^2>2z\},\\
w_p&=\frac{p-2}{2(p-1)p^2},&B(z)&=D(z)\sum_{p\in P_z}w_p,\\
A(z)&=\frac1{20}\left(1+\frac1{\log z}\right)+\frac2{\sqrt z},&
C(z)&=\frac{1+1/\log z}{8z\sqrt z}.
\end{aligned}
$$

[`EffectivePrimeBandCertificates.interval_certificate`][ou-band] 的五个闭区间使用下列 $(L,U,r,\ell;P)$。每行 $P\subseteq P_z$、$r\le\sqrt z$、$\ell\le\log z$，未列素数的权重非负：

- $(100,144,10,115129/25000;\ \{17,19,23,29,31,37,41,43\})$；
- $(144,264,12,24849/5000;\ \{23,29,31,37,41,43,47,53,59,61,67,71,73\})$；
- $(264,800,16,557593/100000;\ \{41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137\})$；
- $(800,2000,28,33423/5000;\ \{67,71,73,79,83,89,97,101,103,107\})$；
- $(2000,10000,44,760089/100000;\ \{149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277\})$。

每行均有 $r^2\le L$，且对所列素数 $p$ 有 $p\le L$、$2U<p^2$。相应对数下界由源文件的八项 atanh 证书给出。精确有理减法得到

$$
r\ell\sum_{p\in P}w_p-\left[\frac1{20}(1+1/\ell)+\frac2r+
\frac{1+1/\ell}{8Lr}\right]>\frac1{1000}.
$$

故保留 `interval_certificate` 证明中的差值即可覆盖 $100\le z\le10000$。对 $z\ge10000$，[`RobinEffectiveLargeBand`][ou-large] 的 `normalized_square_band` 与 $w_p\ge(49/100)p^{-2}$ 给出 $B(z)\ge17692481023/192060000000$。其 `cutoff_geometry` 给 $\log z\ge9$、$\sqrt z\ge100$，于是

$$
B(z)-A(z)-C(z)\ge\frac{17692481023}{192060000000}
-\left[\frac1{20}\frac{10}{9}+\frac2{100}+\frac{10/9}{8\cdot10000\cdot100}\right]
=\frac{265104529}{16005000000}>\frac1{1000}.
$$

这沿用实际的 $10000$ 截断以及 `RobinEffectiveAbel` 的 $j=2,4,6,10$ 带权修正；没有把仅保证正性的定理改读成定量声明。

第二项储备是

$$
n>5040,\quad \log n\le101\quad\Longrightarrow\quad\mu(n)>1/4000.
$$

先在已有至多八素因子的证明中保留 $\sigma(n)/n<(89/50)\log\log n$。[`FewDistinctPrimes`][ou-few] 的正规形表在十二段上给 $\sigma(m)/m\le K/100$，各段下端的 $\log\log$ 下界为 $\ell$，并且 $K/100\le(89/50)\ell$。这十二对 $(K,\ell)$ 是

$$
\begin{gathered}
(381,1071/500),(395,111/50),(411,1157/500),(425,2389/1000),\\
(436,2451/1000),(452,2541/1000),(471,53/20),(490,1379/500),\\
(513,577/200),(530,149/50),(549,386/125),(568,639/200).
\end{gathered}
$$

它们依次覆盖下端 $5040,10080,25200,55440,110880,332640,1441440,7207200,61261200,367567200,3491888400,41902660800$ 至 $10^{12}$ 的原有正规形区间。$m\ge10^{12}$ 的饱和分支使用 $(K,\ell)=(585,3317/1000)$。正规形满足 $m\le n$ 且除数比不减，故此界传回原整数。若 $m\le5040$、$n\ge6000$，使用 $403/105<(89/50)(54/25)$。若 $5040<n<6000$ 且存在 $p\ge13$，原证明分离 $p^a$ 与小于 $462$ 的互素余因子，得到 $\sigma(n)/n\le169/48<(89/50)(1071/500)$。

剩余的 $11$-光滑分支由 [`ElevenSmooth.finish`][ou-eleven] 的七行给出：$(K,\ell)=(375,1071/500),(387,111/50),(406,229/100),(419,1179/500),(426,121/50),(440,62/25),(455,259/100)$，下端依次为 $5040,10000,20000,40000,80000,160000,640000$；从 $4194304$ 起用 $77/16<(89/50)(271/100)$。指数 $v_{11}=0$ 时，[`SevenSmooth`][ou-seven] 在 $[5040,10000)$、$[10000,20000)$、$[20000,131072)$ 的除数比上界分别为 $381/100,197/50,407/100$，配对的严格对数下界分别为 $1071/500,111/50,229/100$；最后的饱和分支从 $131072$ 起用 $35/8<(89/50)(123/50)$。这里第二坐标表示原有严格对数下界；每一行均在替换 $e^\gamma$ 之前已经成立。

由源文件的 $\gamma>5772155/10000000$ 和指数级数前六项，$e^\gamma>1781/1000$。所以整个至多八素因子域满足

$$
\mu(n)>\log(1781/1780)\ge1/1781>1/4000,
$$

其中 $\log(1+t)\ge t/(1+t)$。系数 $89/50$ 在这里仅用于有限底座；全秩目标仍是 $e^\gamma$。[第 22 章的 Gronwall 下包络](https://github.com/the-omega-institute/trureturing-books/blob/cc677c03d6ede9b1c446fd12213a074834accbc6/books/quantum-geometry/zh/ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature) 说明任一固定较小系数都有任意大的违例：取 $\varepsilon>0$ 使 $(1-\varepsilon)e^\gamma>89/50$ 即可。

全秩有限高度的其余部分来自 [`RobinRow01`][ou-row01] 和 [`EffectiveRobinTangentRows`][ou-rows]。记 $J_q(m)=W(m)-q\log m$、$W(m)=\log(\sigma(m)/m)$，阈值为 $\theta(H)=\gamma+\log\log H$。Row 01 的优化整数 $R=321253732800$、价格 $q_0=2565510579241/250000000000000$，满足 $\theta(H)-q_0H-J_{q_0}(R)>1/80$ 于 $22\le H\le36$。对 $q\ge q_0$，任一严格或最大优化端点 $E>5040$ 都整除 $R$。若其素因子数至少九，它恰好含 $R$ 的九个素因子，故 $223092870\mid E$；否则已由上段覆盖。九素因子时，$q\ge q_b$ 将迫使 $E\mid55440$ 而矛盾，这里 $q_b$ 是原边界价格。故 $q<q_b$，从而 $5040\mid E$，进而 $5354228880=\operatorname{lcm}(5040,223092870)\mid E$。因此 $22<\log E<36$，Row 01 的支撑线给 $\mu(E)>1/80$。

[`ActualRobinInterval.optimizer_interval_transfer`][ou-interval] 的凹性不等式保留两个端点储备的最小值，包括端点重合与同时发生的素数层平局。其 `coverage_above_5040` 先覆盖 $n\le55440$；此段有至多八素因子。对 $55440<n\le R$，同价端点 $B\le n\le U$ 的价格若 $q\ge q_0$，使用刚得的端点界；若 $q<q_0$，交叉价格整除性给 $R\mid B$，结合 $B\le n\le R$ 得 $n=R$。这就把共同储备 $1/4000$ 传至全部 $5040<n\le R$，没有把正性转移偷换成定量转移。

其余高度由三条支撑线覆盖：Row 01 覆盖 $[22,36]$，Row 02 覆盖 $[36,70]$，Row 03 覆盖 $[70,101]$。后两行价格分别为 $9793/2000000$、$54619/25000000$；原证明中的目标上界分别为 $2093793/1250000$、$233587/125000$。保留原有有理对数下界后，四个端点差值依次为

$$
22517/10000000,\quad11981/2000000,\quad21507/10000000,\quad214953/12500000,
$$

均大于 $1/4000$。$\theta$ 的凹性与优化目标的全整数支撑把端点最小值传至整个闭区间。又 $\log R>22$，所以 $n>R$ 时没有遗漏的低高度段。至此第二项储备的所有边界均已覆盖。

**2. 扰动极小值确实取得。** 置 $c=1/4000$、$F(n)=\mu(n)-c/n$，定义域始终为整数 $n>5040$。假设某处 $F\le0$。若没有负值，一个等号见证已是全局极小值。若 $F(n_0)=a<0$，已有有效 Robin 定理给所有 $m>5040$ 的 $\mu(m)>0$，故当 $m>2c/(-a)$ 时 $F(m)>-c/m>a/2$。取含 $n_0$ 且越过此界的有限整数段，段内极小值也是全局极小值 $N$，并满足 $F(N)\le0$。上节的有限高度储备强迫 $H=\log N>101$。这个反证用的极小值不进入证书公式。

**3. 新价格下的全正整数支撑。** 置

$$
\phi(h)=\gamma+\log\log h-ce^{-h},\qquad
q=\phi'(H)=\frac1{H\log H}+ce^{-H}>0.
$$

在 $h>1$ 上 $\phi''(h)=-(\log h+1)/(h^2(\log h)^2)-ce^{-h}<0$。由 $F(N)\le F(m)$ 与严格切线不等式，所有 $m>5040$、$m\ne N$ 均有 $J_q(m)<J_q(N)$。这一步包含不同整数具有相同 $F$ 值的情形。

令原边界优化整数 $B_0=55440$、价格 $q_b$；其全正整数支撑在 [`ActualBalancedExtremizer`][ou-minimum] 中实际使用。$e^{101}>101^3/6>55440$，故 $B_0<N$；而 $J_q(B_0)<J_q(N)$ 及 $J_{q_b}(N)\le J_{q_b}(B_0)$ 合起来给

$$
0<J_q(N)-J_q(B_0)\le(q_b-q)(\log N-\log B_0),
$$

故 $q<q_b$。对每个 $1\le m\le5040$，

$$
J_q(m)-J_q(B_0)=J_{q_b}(m)-J_{q_b}(B_0)
 +(q_b-q)(\log m-\log B_0)<0.
$$

于是 $N$ 是**所有正整数**上的唯一优化者；$m=1$ 也已包含。已有严格／最大层库存的最优性将两者都识别为 $N$。若任何素数层边际等于 $q$，严格库存排除而最大库存包含该层，与相同整数矛盾。因此全部层平局均被排除；没有套用以原始 $\mu\le0$ 为前提的失败选择器。

更显式地，对素数 $p$ 与 $k\ge1$ 定义层边际

$$
m_{p,k}=\frac{\log[(1-p^{-(k+1)})/(1-p^{-k})]}{\log p}.
$$

$J_q(m)$ 分解为各个已占层的 $(m_{p,k}-q)\log p$ 之和。对固定 $p$，$m_{p,k}$ 严格递减，且 $0<m_{p,k}\le1/(p^k\log p)$；因为新增项 $p^{-k}$ 与此前几何和之比不超过 $p^{-k}$，此界由 $\log(1+x)\le x$ 得到。因此 $q>0$ 时可取的非负层有限：先由 $p\log p\le1/q$ 限制素数，再逐个限制 $k$。严格库存取所有 $m_{p,k}>q$ 的层，最大库存取所有 $m_{p,k}\ge q$ 的层；两者各自在每根素数轴上取前缀。逐项最大化上述有限正贡献，并排除任何负贡献，证明这两个整数都在全正整数域优化 $J_q$。故这里对现有库存的使用不另加最优者存在或可达性的假设。

**4. 截断、支撑与加宽的曲率。** 设 $f(t)=\log(1+1/t)/\log t$。它在 $t>1$ 连续且严格递减（[`ActualBalancedCutoff.firstLayerPrice_strictAnti`][ou-cutoff]）。显然 $f(H)<1/(H\log H)<q$。用 $\log(1+x)>2x/(2+x)$ 得

$$
f(H-1)>\frac1{(H-1/2)\log H}>
\frac1{H\log H}+\frac1{2H^2\log H}>q.
$$

最后一步由 $e^H>H^3/6$ 与 $12c\log H<H$ 得到；后者来自 $12c<1$、$\log H<H$。介值与严格单调性给唯一 $z\in(H-1,H)$ 使 $f(z)=q$。第一层边际就是 $f(p)$，故最大库存的包含条件 $q\le f(p)$ 等价于 $p\le z$。所以 $N$ 的素因子集恰为 $P(N)=\{p\text{ prime}:p\le\lfloor z\rfloor\}$；若 $z$ 本身是素数便产生已排除的平局。

令 $a=H-z\in(0,1)$，则 $z>100$。设

$$
\mathcal K=\log\log z+\frac a{z\log z}-\log\log(z+a).
$$

这里必须把原半单位位移改成单位位移。令 $u=a/z$、$v=\log(1+u)/\log z$；有 $0\le v\le u/\log z$。连续两次使用 $\log(1+x)\ge x-x^2/2$，得到

$$
\begin{aligned}
0<\mathcal K&\le\frac u{\log z}-\frac{u-u^2/2}{\log z}+\frac{u^2}{2(\log z)^2}\\
&=\frac{a^2(\log z+1)}{2z^2(\log z)^2},\\
D(z)\mathcal K&<4C(z).
\end{aligned}
$$

正性由严格切线给出；二次上界正是 [`CurvatureCorrectedArithmeticSurplus`][ou-curvature] 的中间式 `hquad`，其推导不使用 $a<1/2$，只有随后的旧常数使用它。这里用 $a^2<1$ 支付四倍曲率。

**5. 回到同一个整数的原裕度。** [`CompleteSignedLedger.robin_margin_eq_complete_signed_ledger`][ou-ledger] 在 $z\ge4$、$N>0$ 与上述精确素数支撑下给

$$
\mu(N)=T(z)+S(z,N)-\mathcal K.
$$

其中 $T(z)=\int_z^\infty(\psi(t)-t)(\log t+1)/(t^2(\log t)^2)\,dt$ 是完整带权尾项，$S(z,N)$ 是 [`EffectivePrimeSquareSurplus.arithmeticSurplus`][ou-surplus] 的完整算术余量，即 Euler 层尾项加 $(\log N-\psi(z))/(z\log z)$ 再减完整素数幂余项。这里 $\psi(t)=\sum_{p^k\le t}\log p$。更显式地，记 $v_p(N)$ 为素数指数，则

$$
\begin{aligned}
\tau(N)&=-\sum_{p\mid N}\log(1-p^{-v_p(N)-1}),\\
R(z)&=\sum_{p\le z}\ \sum_{\substack{k\ge2\\p^k>z}}\frac1{kp^k},\\
S(z,N)&=\tau(N)+\frac{\log N-\psi(z)}{z\log z}-R(z).
\end{aligned}
$$

外层和仅取素数，内层绝对收敛，因为 $p\ge2$。恒等式不删去任何素数幂层。其 `prime_band_le_full_surplus` 给 $D(z)S(z,N)\ge B(z)$；实际带权零点估计 [`actual_weighted_tail_lower`][ou-weighted] 给 $D(z)T(z)\ge-A(z)$。因此

$$
D(z)\mu(N)>B(z)-A(z)-4C(z)>\frac1{1000}-3C(z)>
\frac{17}{32000}.
$$

最后一步用 $z>100$、$\log z>4$、$\sqrt z>10$，故 $C(z)<1/6400$。另一方面 $F(N)\le0$ 给 $\mu(N)\le c/N$，而 $D(z)<z^2<H^2<e^H=N$，故 $D(z)\mu(N)<c=8/32000$，矛盾。于是所有 $n>5040$ 都有 $\mu(n)>1/(4000n)$，等号失败也已排除。原加法归一化为

$$
\Delta(n)=\sigma(n)(e^{\mu(n)}-1)\ge\sigma(n)\mu(n)>1/4000,
$$

因为 $\sigma(n)\ge n$。不能把 $\mu$ 与 $\Delta$ 当成同一量。

**6. 给现有判官的显式有理输入。** 取 $s=100000(n+1)^2$、$K=4s$。对任意有理数 $1\le x\le s$，在 $0\le i\le s$ 中取满足 $2^i\le x$ 的最大 $k$，置 $y=x/2^k$。$2^s>s$ 保证 $k<s$ 且 $1\le y<2$。定义

$$
\begin{aligned}
T_K(y)&=2\sum_{j=0}^{K-1}\frac{((y-1)/(y+1))^{2j+1}}{2j+1},\\
L_s(x)&=k[T_K(3/2)+T_K(4/3)]+T_K(y),\\
U_s(x)&=L_s(x)+(2k+1)9^{-K}.
\end{aligned}
$$

[`RobinRationalBasis.log_expansion_remainder_bound`][ou-rational] 给 $0\le\log y-T_K(y)\le9^{-K}$：将参数 $0\le t<1/3$ 代入其 $2t^{2K+1}/((2K+1)(1-t^2))$ 余项即可。$\log2=\log(3/2)+\log(4/3)$ 避免固定小数宽度的误差底。故 $L_s(x)\le\log x\le U_s(x)$，且由 $9^K\ge K^2$、$k\le s$ 得宽度不超过 $3/(16s)$。这个整数幂界可由 $K=1$ 起归纳，不需计算大幂。

令 $H_s=\sum_{j=1}^s1/j$，构造

$$
\begin{aligned}
\Gamma&=[H_s-U_s(s)-1/(2s),\ H_s-L_s(s)-1/(2(s+1))],\\
a_n&=L_s(n),\quad b_n=U_s(n),\\
\Lambda&=[L_s(a_n),\ U_s(b_n)].
\end{aligned}
$$

同一源文件的 `eulerMascheroni_remainder_bounds` 给 $1/(2(s+1))<H_s-\log s-\gamma<1/(2s)$，故 $\Gamma$ 包含 $\gamma$，且 $0\le\gamma-\Gamma.lower<1/s$。$n>5040$ 给 $1<a_n\le b_n<n\le s$，因为 $\log n>\log5040>2$、宽度小于 $1$ 且 $\log n<n-1$；所有嵌套调用都在已声明定义域。$\log$ 在 $[a_n,b_n]$ 上导数不超过 $1$，所以 $\Lambda$ 包含 $\log\log n$，且向下误差不超过两个对数宽度之和 $3/(8s)<1/s$。又 $\gamma>5772155/10000000$、$\log\log n>1071/500$，两区间下端均非负，并有 $g=\Gamma.lower\in[0,1]$。

令 $E=\sum_{j<K}g^j/j!$、$\ell=\Lambda.lower$、$L=\log\log n$。指数尾项的相邻比不超过 $1/(K+1)$，故 $0\le e^g-E\le2/K!\le1/(2s)$；末步用 $K!\ge K=4s$。再用 $e^\gamma<3$ 与均值定理，$0\le e^\gamma-E<4/s$。因此

$$
0\le e^\gamma nL-En\ell<\frac{n(4n+3)}s\le\frac7{100000},\qquad
En\ell-\sigma(n)>\frac1{4000}-\frac7{100000}=\frac9{50000}>0.
$$

这里 $0\le E<3$、$0<L<n$。现有 `RobinPositiveJudge n K Γ Λ` 恰检查两个区间的端点顺序、两个下端非负，以及 $\sigma(n)<\operatorname{expPartial}(g,K)n\ell$；其 `expPartial` 就是上述 $E$。因此所有合取项成立，且索引为 $K=400000(n+1)^2$。区间构造使用的调和项数与各级数项数均不超过此界；它是总的有限公式，不是“搜索直到成功”。

**7. 仅由秩决定的有限头部与饱和尾部。** 对任意 $r\in\mathbb N$ 置

$$
B_r=2^{\,2^{\,4(2^r+1)}},\qquad K_r=400000(B_r+1)^2.
$$

对输入 $n>5040$、$\omega(n)\le r$，若 $n<B_r$，使用第 6 步但统一取 $s=100000(B_r+1)^2$、$K=K_r$；同一误差界仍小于 $7/100000$。若 $n\ge B_r$，取 $\Gamma=[0,1]$、$\Lambda=[2^r+1,n]$、`terms` $=1$。有限 Euler 乘积给

$$
\frac{\sigma(n)}n=\prod_{p\mid n}\sum_{j=0}^{v_p(n)}p^{-j}
\le\prod_{p\mid n}\frac p{p-1}\le2^{\omega(n)}\le2^r.
$$

这正是现有 `factor_repr`／`geomProd_le` 饱和方法对任意有限素因子集的应用，无指数上限。又 $\log2>2/3$、$\log\log2>-1$，故 $\log\log B_r=4(2^r+1)\log2+\log\log2>2^r+1$。区间有效，$\operatorname{expPartial}(0,1)=1$，且 $\sigma(n)\le2^rn<n(2^r+1)$，判官成功。$r=0$ 时没有满足 $n>5040$ 的输入；$n=B_r$ 属尾部分支。此构造直接处理给定 $n$，不枚举 $B_r$ 以下整数。所有秩都已覆盖，但严格零公理形式化及物理四项零拟合义务仍分别保持 `OPEN` 与 `0/4`。

[ou-rh-line]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Weil/Mertens/IntegratedExplicit/RHSharpActualEnvelope.lean
[ou-band]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/Effective/EffectivePrimeBandCertificates.lean
[ou-large]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/Effective/RobinEffectiveLargeBand.lean
[ou-few]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/FewDistinctPrimes.lean
[ou-eleven]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/ElevenSmooth.lean
[ou-seven]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/SevenSmooth.lean
[ou-row01]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/Finite/RobinRow01.lean
[ou-rows]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/Finite/EffectiveRobinTangentRows.lean
[ou-interval]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/ActualRobinInterval.lean
[ou-minimum]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/ActualBalancedExtremizer.lean
[ou-cutoff]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/ActualBalancedCutoff.lean
[ou-curvature]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/CurvatureCorrectedArithmeticSurplus.lean
[ou-ledger]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/CompleteSignedLedger.lean
[ou-surplus]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/Robin/PriceRecord/Effective/EffectivePrimeSquareSurplus.lean
[ou-weighted]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Weil/Mertens/IntegratedExplicit/RobinActualWeightedBound.lean
[ou-rational]: https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Arith/GoldenResource/RobinRationalBasis.lean

## C.2 带限夹逼和求和常数 {#带限夹逼和求和常数}

用单位周期坐标取环面的上确界距离。接受阈值 $F=\sin^2p\sin^2q|\sin v|$ 在三维底面上 Lipschitz 常数至多 $6\pi$，其中角度用弧度。$u=0$ 的接缝邻域宽度至多 $2r$，$u=F$ 的图面邻域在每个竖直截面上的宽度至多 $2(1+6\pi)r$。故 $\partial W$ 的厚 $r$ 邻域测度小于 $42r$。

**第四相位带宽决定的单侧误差（手工推导）。** 在归一化 Haar 测度下，令 $e_K^+$、$e_K^-$ 分别为逐点上、下夹逼与 $\mathbf1_W$ 的 $L^1$ 距离的下确界。每个竖直截面都是次数至多 $K$ 的实三角多项式，系数可任意依赖底面，只要求可积。在这一类中，两侧都满足 $K e_K^\pm\to1$。

固定一个高度为 $0<f=F(p,q,v)<1$ 的截面。对任意整数 $n>K$，由有限等比和可知，多项式在 $j/n$（$0\le j<n$）上的均值等于它的圆周积分。上夹逼在闭弧 $[0,f]$ 上至少为一，下夹逼在两个端点上至多为零，均由连续性得到。因此两侧截面误差分别至少为

$$
\frac{\lfloor nf\rfloor+1-nf}{n},
\qquad
\frac{nf-\lceil nf\rceil+1}{n}.
$$

例如 $K=4$、$n=5$、$f=2/5$ 时，两侧下界都是 $1/5$。在 $K<n\le K+\lfloor\sqrt K\rfloor$ 内分别取最大值。有理 $f$ 的分母最终在这段整数中有倍数。无理 $f$ 的前 $\lfloor\sqrt K\rfloor$ 个倍数模一的最大间隙由无理旋转的稠密性趋于零，平移 $Kf$ 保持间隙，故两侧的分子各自都能任意接近一。又 $K/n\to1$ 在这段内一致成立，且 $F=0,1$ 的底面零测。将这两个显式下界乘以 $K$ 后作有界收敛，即得两侧的下极限至少为一。

反向界可由锯齿函数 $s(t)=t-1/2$（$0<t<1$，按周期一延拓）构造。取 $n=K+1$。令次数至多 $n-1$ 的实三角多项式 $B$ 在 $j/n$（$1\le j<n$）与 $s$ 的值和导数相同，且 $B(0)=1/2$。齐次插值条件给出按重数计 $2n-1$ 个零点，超过该次数非零多项式的上限，故这 $2n-1$ 个线性条件唯一确定 $B$。在开区间 $(0,1)$ 上，$B'-1$ 的零点包括 $n-1$ 个插值点，以及从第一个插值点到 $1$ 的每个相邻间隔内的一个 Rolle 零点，因为 $(B-s)(1^-)=0$。导数的均值为 $-1$，这些零点已用尽其 $2n-2$ 个名额。各插值点都是 $B-s$ 的二重零点，再有接触点将由 Rolle 定理给出新的导数零点。由 $(B-s)(0^+)=1$ 可得 $B\ge s$，而格点求积给出 $\int_0^1 B=1/(2n)$。于是 $f+B(u-f)+B(-u)$ 和 $f-B(f-u)-B(u)$ 分别从两侧夹住半开弧，每侧的平均误差恰为 $1/n$。这里用到了锯齿函数的差 $s(u-f)-s(u)=\mathbf1_{[0,f)}(u)-f$ 在端点以外成立，端点由连续性处理。空弧与整圆可直接取常数。

若需有限带宽的数值下界，令 $m=\lfloor K^{1/5}\rfloor\ge10$。控制 $F$ 接近小分母有理数的底面测度，给出 $K e_K^\pm\ge(1-3/m)(1-9/m)/(1+1/m)$。[有限带宽估计的推导](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7250202388)

**四个坐标同时限带时的单侧误差（手工推导）。** 一块陡峭的阈值图面沿水平方向切开时，可以比沿竖直方向切开时截到更多跳点。令 $E_K^\pm$ 为上面两个误差下确界再限制到频率 $\|k\|_\infty\le K$ 的值。写 $(p,q,v)=2\pi a$，对单位周期底坐标 $a=(x,y,z)$ 取导数，则每侧都有

$$
\liminf_{K\to\infty}K E_K^\pm\ \ge\
C_W=\frac12\left(1+\int_{\mathbb T^3}\max(1,|F_x|,|F_y|,|F_z|)\,da\right)>1.73005 .
$$

半个格距来自单个跳点。固定一个坐标，其几乎每条纤维上的窗是有限个弧。设跳点为 $b_1,\ldots,b_J$，取非负三角检验多项式 $h$，以 $d$ 记它在该方向的次数上界。为单独计入第 $j$ 个跳点，置 $v_j(t)=\cos^{2m}(\pi(t-b_j))$、$w_j=v_j\prod_{\ell\ne j}(1-v_\ell)$。各 $w_j$ 之和至多为一（独立事件中恰有一个发生的概率），且 $w_j(b_j)\to1$。令 $P$ 为上夹逼，选格点数 $n=K+d+mJ+1$，以 $b_j$ 为格点原点，格点平均精确积分 $Phw_j$。上夹逼在跳点须取到占据侧的值。将圆在 $b_j$ 处切开，对 $hw_j\mathbf1_W$ 作复合梯形求积，其余跳点处权重与一阶导数均为零，故余项为 $O(n^{-2})$。梯形法在 $b_j$ 取两侧极限的平均，格点上计入占据侧全值多出 $h(b_j)w_j(b_j)/(2n)$。对 $j$ 求和，先令 $K\to\infty$ 再令 $m\to\infty$，得到 $\liminf K\int h(P-\mathbf1_W)\ge\sum_j h(b_j)/2$。对下夹逼，在补集上用 $1-P$ 即可。

沿横向坐标用 Fatou 引理积分，上式对每个方向分别成立。取趋近有限下极限的夹逼子列，其误差乘以 $K$ 后给出质量有界的正测度。任一弱极限都支配每个方向的半份跳点计数乘横向测度，因为非负连续检验函数可由三角多项式的平方一致逼近。竖直截面在接缝与图面各给出 $da/2$。沿第 $i$ 个底坐标分单调段换元 $u=F(a)$，图面上的密度是 $|F_i|/2$。接缝与图面相遇的底点为零测。将图面按哪一个坐标给出最大密度分区，各区只计一次，再加接缝即得 $C_W$。

仅用 $\int |F_x|\,da=4/\pi$ 已可读出 $C_W\ge1/2+2/\pi>1$。上式的数值下界来自将三个角折到 $[0,\pi/2]$ 后的 $128^3$ 格有理求积。格宽为 $s$ 时，选中点上最大的导数分量，用其整格均值作下界。对 $\sin(2p)$、$\sin^2 q$ 与 $\sin v$ 的乘积，各因子的精确格均值给出至少 $(1-3s^2/8)$ 倍的中点值，另外两个分量也有同一界。[逐格不等式与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7250328452)

若 $K\sim\alpha\log T$、$\alpha>0$，正零点总数按重数计满足 $N(T)\sim T\log T/(2\pi)$。只限竖直带宽时，每侧的最优均值项为 $(1+o(1))T/(2\pi\alpha)$。四向限带且单独估计均值项时，每侧都有 $\liminf N(T)E_K^\pm/T\ge C_W/(2\pi\alpha)$。能否构造达到 $C_W$ 的四向夹逼仍开放。第 12 章逆平方尾分布所用的实际计数余项还包括非零 Fourier 模的有符号贡献。固定窗的 $o(T)$ 余项仍开放。

对 $K\ge1$ 令 $n=\lfloor K/2\rfloor+1$。令 $J$ 为四个一维 Fejér 核的平方归一化后所得的乘积，每个核的平方积分是 $(2n^2+1)/(3n)$。由 $\sin(\pi t)\ge2t$（$0\le t\le1/2$）和四坐标并集界，$J$ 在半径 $r$ 的盒外的质量至多 $\min(1,1/(4n^3r^3))$。写 $\phi(z)=(1+n\,d(z,\partial W))^{-2}$。于是 $|J*\mathbf1_W-\mathbf1_W|\le4\phi$。半径 $1/n$ 的盒内至少有 $3/4$ 的质量，且盒内平移使 $\phi$ 最多下降到原值的四分之一。因而 $P_K^\pm=J*\mathbf1_W\pm32J*\phi$ 逐点夹住窗函数，频率满足 $\|k\|_\infty\le K$。由管邻域界，$\int\phi\le42/n$，进而

$$
\|P_K^\pm-\mathbf1_W\|_1\le3024/K,\qquad
\|P_K^\pm-\mathbf1_W\|_2\le400/\sqrt K,\qquad
\|P_K^\pm\|_\infty\le33.
$$

用次数 $M-1$ 的同类逼近估计 $\mathbf1_W$ 的 Fourier 尾部。任一夹逼多项式在二倍频层 $M\le\|k\|_\infty<2M$（$M\le K$）的系数 $\ell^2$ 范数至多 $1000/\sqrt M$。$M=1$ 用整体范数界。

设 $y=\log T\ge24000$，取 $K=\lfloor y/12000\rfloor$。第 12 章的范数界给出不同正频率的间距大于 $2T^{-1/3}$，非零频率满足 $1/|\lambda_k|\le T^{1/6}$，且 $e^{|\lambda_k|}\le T^{1/500}$。由临界线定理，将陆道和除以 $\sqrt x$。所有非主项以及 $|\lambda_k-\log q|\ge T^{-1/3}$ 的主项，用 Fourier 系数绝对和的上界 $33(2K+1)^2$ 加权后，合计至多 $3\cdot10^{10}y^4e^{-2y/3}T<T$。

每个素数幂至多匹配一个近共振正频率。在 $M=2^r$ 的频层内，至多有 $S=(5M)^4$ 个匹配整数。由于 $\log^2 n/n$ 在 $n\ge S$ 递减，把这组整数在 $S$ 处分开可得 $\sum_q\Lambda(q)^2/q\le\log^2 S(2+\log S)$。近共振时 $1/x\le e/q$。结合 Cauchy–Schwarz 和频层系数界，这一层正频率的贡献在除以 $T$ 后至多为 $10^6(r+1)^2\,2^{-r/2}$。负频率给出共轭项。由于 $\sum_{r\ge0}(r+1)^2\,2^{-r/2}<100$，近共振项合计至多 $2\cdot10^8T$。

此时 $K\ge y/24000$ 且 $N(T)\le Ty$，故常数项的误差至多 $96\cdot10^6T$。最后用显式总计数界，代入 $\mu(W)=1/(2\pi)$，增加的误差小于 $T$。对 $1\le T\le e^{24000}$，同一总计数界与 $0\le A_W(T)\le N(T)$ 已给出小于 $10^5T$ 的误差，$T<e$ 时直接用 $N(e)$ 控制计数。故在全部高度有较粗的 $10^9T$ 界。

**六素数钟的增益窗。** 两个拟合各保留素数标签 $p=2,3,5,7,11,13$，在增益 $1,2$ 的每行各容许替换一个读数。可信读数的圆周误差至多 $49/3456$ 圈。记 $w=49/1728$、$r_p=2(\gamma-U)\log p/\pi-b_p\bmod 1$，其中 $U$ 是参考零点纵坐标，$b_p$ 是标定相位。增益 $2$ 的相位差为 $2r_p-v_p$，按素数顺序取 $v_p=0,1/6,\ldots,5/6$。每行只需四个相位差与同一相对安装相位 $h$ 的圆周距离至多为 $w$。在这四个标签上取圆周中点，其余两个读数各贴合一个拟合。取 $c=47/576$、$\delta=10^{-5}$ 与 $h=c+\delta$。两行共同可信标签分别为 $\{2,3,5,7\}$ 和 $\{2,3,11,13\}$，相位盒边长 $\ell_p$ 依次为 $(1/288-\delta)/2,\delta/2,2w,2w,w,w$。由临界线定理，只要 $\log T\ge3770785$ 且 $U\le T/2$，每组标定在 $(T/2,T]$ 内按解析重数至少有 $\tfrac25(\prod_p\ell_p)(N(T)-N(T/2))$ 个可共报的零点。另用未经偏置的钟速比 $\log p/\log 3$ 在固定标定下读数两次，每次 $|h|\le c+\delta$，第二次可重选 $h$。两次相隔 $633.816+v$ 个素数 $3$ 的周期且 $|v|\le\delta/256$ 时，每段连续 $4942532255706445$ 个完整周期都能在得知 $v$ 前选定第一次读数。也有一组标定在整个时差带内都无法在前 $350000000000000$ 个周期共报。起始高度足够大时，第 12 章的短区间计数可在两个证书区间各选一枚实际零点。[临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [零点计数及更窄的窗](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367591108) · [时差计算与零点选取](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373354844)

**共用钟速偏置的一次触发读数（MODEL / CERT）。** 沿用两行的共同可信标签，从截面 $r_3=c+w$ 出发。取安装相位 $h=c+t$，在 $u=n+s$ 个素数 $3$ 的周期时读数，其中 $n\ge1$ 为整数，$0<t\le1/58752$ 且 $t/2<s<t$。令 $D=370\log3-363\log2-6\log5-\log11$，素数 $p$ 的相位推进速率为 $1+(130-e)\log(p/3)/D$。在知道固定失谐 $e$ 和相位误差前选定 $n,s,t$。设 $|e-5.2043\times10^{-8}|\le R$，素数 $3$ 精确触发，其余各钟在施加增益前的误差至多 $10^{-6}$ 圈。命中须对整个失谐区间和所有允许的误差成立。素数 $11$ 和 $13$ 可各自选半圈分支。按 $(2,5,7,11,13)$ 排列初始相位，与 $(12,0,-4,-8,-18)$ 和 $(1474,0,22,-314,1250)$ 作内积后取模一，分别得到 $J,K$。当 $R=7.4726\times10^{-13}$ 时，对每个给定的 $J$，可在投影为该值的初相中选取一组初相及 $n,s,t$，至迟于第 $265000000000$ 次经过时命中。对每个给定的 $(J,K)$，也可在其联合投影的纤维中作此选择，至迟于第 $360000000000$ 次命中。两种选择都先于失谐与相位误差的揭示。此时取 $J=4895065/8388608$、$K=0.617546$，最早命中晚于第 $350000000000$ 次经过。升至 $R=7.4727\times10^{-13}$ 后，该目标始终无法命中。同一个 $J$ 若配 $K=0.56975$，在较大的失谐半径下第一次经过即可命中。次数按加过偏置的钟计。[增益不等式与精确有理证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380489109)

**算术频率的分离与带限夹逼。** 回到固定哈尔窗，频率间距与夹逼的平均体积误差共同控制计数。保留 $32\cdot42/n\le2688/K$ 的均值误差、$N(T)\le Ty/(2\pi)$ 和陆道项的 $1/(2\pi)$ 因子，先得 $1.2\times10^7T$ 的界。以下三项估计给出

$$
\left|A_W(T)-\frac{T}{4\pi^2}\left(\log\frac{T}{2\pi}-1\right)\right|
\;\le\; 22{,}000\,T
\qquad (T \ge 1):
$$

1. *无条件陆道和常数 $5{,}000$（$T \ge 2$）：* 由 Hasanalizade–Shen–Wong 推论 1.2 得每单位区间至多 $24\log(3+|u|)$ 个带号零点，将附录 C.1 的无条件陆道和前置系数从 $10^6$ 压缩 $200$ 倍至 $5{,}000$。
2. *素估值分离与展宽带宽：* 在单位立方体 $16$ 个顶点上最大化 $32$ 个嵌入在 $p = 3, 17$ 处的局域素估值指数，得精确最大值 $32$ 与 $72$（$A = 32\log 3 + 72\log 17 < 240$），证得 $|\lambda_k| \ge 2^{-31} e^{-A\|k\|_\infty}$（$k \ne 0$），从而将 $y = \log T \ge 10{,}000$ 高区的带宽展宽至 $K = \lfloor y/500\rfloor$（近共振半径 $h = e^{-0.975 y}$）。每个素数幂至多接近一个正频率，因为对两个模态之差，上式给出间距 $\ge2^{-31}e^{-480K}>2h$。
3. *精确 Lipschitz 常数与收紧的环面夹逼：* $F$ 在上确界度量下的精确 Lipschitz 常数为 $32\pi/(5\sqrt{5})$（在 $a=b=4/5, c_v = 2/\sqrt{5}$ 处取到），按一维变差均值可将半径 $r$ 边界管测度界从 $42r$ 收紧为严格 $< 14r$（$0 < r \le 1/8$，$r = 0$ 处取等）。取 $P_K^\pm = J*\mathbf{1}_W \pm \frac{400}{27}J*(5/3 + n\,d(\cdot,\partial W))^{-2}$ 得 $\|P_K^\pm - \mathbf{1}_W\|_1 \le 2240/(9K)$、$\|P_K^\pm\|_\infty < 7$ 及频层 $\ell^2$ 范数 $\le 40/\sqrt{M}$。合并常数项误差（$< 20{,}849\,T$）、二倍频层近共振和（$< 994\,T$）与非共振／替换项（$< 2T$）得 $y \ge 10{,}000$ 上 $< 21{,}845\,T < 22{,}000\,T$（并直接核验 $1 \le T < e$ 与 $e \le T \le e^{10000}$ 两段）。

**固定窗边界管的最优线性界（手工推导）。** 在单位周期坐标中写 $F=f(x)f(y)g(z)$，其中 $f(x)=\sin^2(2\pi x)$，$g(z)=|\sin(2\pi z)|$。记 $V(r)$ 为上确界距离下 $\partial W$ 的半径 $r$ 邻域的归一化体积。在每个底点的半径 $r$ 盒上取 $F$ 的极值 $F_-,F_+$。竖直纤维上，接缝占据弧 $[-r,r]$，图像占据从 $F_--r$ 到 $F_++r$ 的弧。对 $0\le r\le1/2$，它们的并长为

$$
1-(F_--2r)_+-(1-F_+-2r)_+,\qquad t_+=\max(t,0).
$$

两个一维因子的总变差均为 $4$。在半径 $r$ 的区间上取最大值，其均值比原均值至多高 $4r$。这是因为向右移动的增量受右半区间的正变差控制，向左移动的增量受左半区间的负变差控制，再对中心积分即可。取最小值时同理。两种因子的均值分别为 $1/2$ 和 $2/\pi$，盒上乘积的极值逐因子取得。若 $r\le1/10$，只要 $x,y$ 中至少一个离 $f$ 的零点至多 $r$，就有 $F_-=0$。这部分底面所占比例为 $1-(1-4r)^2$，其上接缝与图像的重叠至少为 $2r$。故令 $C=6+16/\pi$，有

$$
\begin{aligned}
V(r)&\le 4r+(1/2+4r)^2(2/\pi+4r)\\
&\quad -(1/2-4r)^2(2/\pi-4r)-2r[1-(1-4r)^2]\\
&=Cr-16r^2(1-10r)\le Cr .
\end{aligned}
$$

对 $r\ge1/10$ 用 $V(r)\le1$。在几乎每个底点，$0<F<1$ 且 $F$ 可微。充分小的 $r$ 下两弧分离，纤维长度除以 $r$ 趋于 $4+2\|\nabla F\|_1$。Lipschitz 界给出一致控制，故由控制收敛及 $\int\|\nabla F\|_1=1+8/\pi$ 得 $\lim_{r\downarrow0}V(r)/r=C$。因此 $C$ 是所有半径共用的最小管体积系数。

**由边界管估计零点数（手工推导）。** 沿用上面的乘积核 $J$ 和 $n=\lfloor K/2\rfloor+1$。写 $\chi=\mathbf1_W$、$d=d(\cdot,\partial W)$、$a=4^{-1/3}$，设 $E(0)=1$，$E(t)=\min(1,1/(4t^3))$（$t>0$）。仅跨过边界的位移会改变窗值，故 $|J*\chi-\chi|\le E(nd)$。取 $G=E((nd-1)_+)$。半径 $1/n$ 内的位移至少占核质量的 $3/4$；在这部分上，平移后的 $G\ge E(nd)$，其中右侧的 $d$ 在平移前求值。于是

$$
P^\pm=J*\chi\ \pm\frac43 J*G
$$

逐点夹住 $\chi$，包括边界。把 $V(r)\le Cr$ 按 $G$ 的超水平集积分，再用 $\int_0^\infty E(t)\,dt=3a/2$，可得单侧均值误差

$$
\|P^\pm-\chi\|_1=\tfrac43\int G\le D/n,\qquad D=\tfrac43 C(1+3a/2)<28.77 .
$$

夹逼误差的绝对值至多 $7/3$。对 $M=2^j\le K$，在频层 $M\le\|k\|_\infty<2M$ 上减去次数至多 $M-1$ 的卷积 $J_{M-1}*\chi$（下标表示带宽）。它与 $\chi$ 的平方误差积分至多为 $(2C/M)\int_0^\infty E^2=12Ca/(5M)$。由 Parseval 恒等式和三角不等式，$P^\pm$ 的该层系数范数至多为 $(\sqrt{14D/3}+\sqrt{12Ca/5})/\sqrt M<16/\sqrt M$。

取 $y=\log T\ge10{,}000$、$K=\lfloor y/500\rfloor$、$h=e^{-0.975y}$。由 $n>y/1000$ 和 $N(T)\le Ty/(2\pi)$，均值项的误差小于 $4579T$。上述素估值分离使每个素数幂 $q$ 至多匹配一个满足 $|\lambda_k-\log q|<h$ 的正频率。每层至多有 $S=(5M)^4$ 个匹配，且 $1/e^{\lambda_k}\le e^h/q$。实系数函数的正、负频率各占该层系数平方和的一半。对近共振陆道项用 Cauchy–Schwarz，其正负频率合计除以 $T$ 后至多为

$$
\frac{16e^{h/2}}{\pi\sqrt2}
\sum_{j\ge0}2^{-j/2}\log S\,\sqrt{2+\log S}<795 .
$$

这里用到了上面的 $\sum_q\Lambda(q)^2/q$ 估计。最后一个数值界可用等比级数复算：$\log S\le6.44+2.78j$，$\sqrt{2+\log S}\le2.91+0.48j$，$e^{h/2}<1.001$。其余项直接用 C.1 的 $10^6$ 界。每个角频率分量的绝对值至多为 $\pi$，故 $|\lambda_k|\le4\pi K$，素估值界给出 $1/|\lambda_k|\le e^{0.483y}$（$k\ne0$）。远离共振时 $|J_T|\le2/h$。由 $\|P^\pm\|_\infty\le7/3$，系数绝对和至多为 $(7/3)(2K+1)^2<y^2$。由临界线定理，除以 $\sqrt{x}$ 后，这些项合计至多为

$$
y^2\big[10^6(4y^2e^{0.013y}+2ye^{0.483y})+2e^{0.975y}\big]<T .
$$

将 $\mu(W)N(T)$ 换成附录开头的主项，误差小于 $T$。对 $1\le T\le e^{10000}$，用 $0\le A_W(T)\le N(T)$ 和第十二章的显式总计数界（$T<e$ 时用 $N(e)$），误差小于 $2000T$。两个高度范围合起来给出 $5400T$。 [素估值与误差常数的复算](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7247398648)

**无条件陆道常数 $400$、小频板分离、$2730T$ 全局界与 $7.787T$ 渐近收紧（`PROVED / CERT / OPEN`，追踪 `#3044`）。** 将上述三项环节同时收紧可把全局常数再度减半：

1. *无条件陆道常数 $400$（$T \ge 2$）：* 由 Hasanalizade–Shen–Wong 推论 1.2 及 $\gamma_1 > 14$ 得每单位区间至多 $19 + \log(3+|u|)$ 个带号零点，并在四个端点侧使用振荡 Poisson 尾界 $\min(\pi, 2/d, 4/(\lambda d^2))$，将附录 C.1 的无条件陆道和前置系数从 $10^6$（及 $5{,}000$）进一步压至 $400$（对一切 $x > 1, T \ge 2$ 成立）。
2. *小频板估值分离与 $2730T$ 全局界：* 对任意 $D \ge 97$ 及满足 $\|k\|_\infty \le D$、$|\lambda_k| \le 1/2$ 的模态，定向速度比较迫使 $|k_1 + k_2| \le 3D/2$；在此六顶点归一化板上，$32$ 个嵌入在 $p = 3, 17$ 处的素估值最大值由 $(32, 72)$ 降至 $(28, 60)$（$28\log 3 + 60\log 17 < 201$），给出 $|\lambda_k| \ge 2^{-31} e^{-201D}$。在 $y = \log T \ge 20{,}000$ 取 $K = \lfloor y/205\rfloor \ge 97$ 与 $h = e^{-0.99y}$，使素数幂匹配重数至多为 $16$（且在 $M \le 16$ 的每层上恒为 $1$）。将平方 Fejér 夹逼 $P_K^\pm = J*\mathbf{1}_W \pm J*\psi$（$R = 5/4$、$m_0 = 109/125$；均值误差 $< 66/K$、频层范数 $< 14/\sqrt{M}$，所用管界 $\le 13.1r$ 已由上文最优系数 $6+16/\pi$ 保证）与阶乘界 $\sum_{q\le S}\Lambda(q)^2/q \le 2\log^2 S$ 结合，得常数项误差 $< 2176T$、二倍频层共振和 $< 550T$、远端与替换项 $< 2T$，在 $y \ge 20{,}000$ 上合计低于 $2730T$（$1 \le T \le e^{20000}$ 由 $0 \le A_W \le N$ 直接核验）。由此得严格加权尾质量包络门槛 $H_{\mathrm{env}} = 2\pi\exp(32760\pi^2 - 1)$（$\log(H_{\mathrm{env}}/(2\pi)) \in (323327.24, 323327.25)$），无权门槛 $cm(T) > 2730T$ 位于 $2\pi\exp(10920\pi^2 + 1)$（$\log(T/(2\pi)) \in (107777.08, 107777.09)$）。
3. *渐近收紧：* 由 Baker–Wüstholz 对非零 $i\theta_d$ 对数线性型的多项式分离结合 Gelfond–Schneider（排除每个固定 $k \ne 0$ 处的 $\lambda_k = \log q$）并取带宽 $K = \lfloor\alpha\log T\rfloor$（$\alpha \uparrow 2/\|a\|_1$），得 $\limsup_{T\to\infty}|A_W(T) - c\,m(T)|/T \le \frac{33}{2\pi}\|a\|_1 < 7.787$（无有限起始高度；全局 $o(T)$ 界仍属 `OPEN`）。

**联合小频板估值、定向最优管夹逼、$674T$ 全局界与 $2.353T$ 渐近收紧（`PROVED / CERT / OPEN`，追踪 `#3146`）。** 在小频率板上联合优化素估值、改用配合最优边界管系数的定向夹逼剖面，并排除前四个二倍频层的近共振，将全局常数再度压低四倍：

1. *小频率板上的联合素估值优化：* 直接在归一化板 $[-1, 1]^4 \cap \{|a\cdot x| \le 1/48\}$ 上极大化联合凸和 $V_3(x)\log 3 + V_{17}(x)\log 17$（24 顶点最大值落在 $[197.0738498192, 197.0738498193] < 197.1$；零板 12 顶点最大值落在 $[193.6540948224, 193.6540948225]$），对一切 $D \ge 24$ 且满足 $0 < \|k\|_\infty \le D$、$|\lambda_k| \le 1/2$ 的模态给出 $|\lambda_k| \ge 2^{-31} e^{-197.1 D}$。
2. *采用最优管系数的定向平方 Fejér 夹逼：* 对 $n = \lfloor K/2\rfloor + 1 \ge 13$，结合 $S = n\|\mathrm{shift}\|_\infty$ 的 6401 点定向下分布函数（含一致并集尾界 $\Pr(S > s) \le \min(1, 1/(4s^3))$）、四阶梯尾剖面 $\psi(s)$（$R = 23/40$、$m_0 = 179/200$，经 320 项有理单元比较认证）及最优边界管界 $V(r) \le (6 + 16/\pi)r$，得 $2(6+16/\pi)\int_0^\infty\psi(s)\,ds < 19.934$、$\|\psi\|_\infty < 1.093$、$\int\Psi < 19.934/K$、$\|P_K^\pm\|_\infty < 3$、$\|\Psi\|_2^2 < 21.8/K$，以及二倍频层系数范数上界 $j_n(M)(\sqrt{3/M} + \sqrt{21.8/K})$。
3. *小频层无共振排除、$674T$ 全高度常数与 $< 2.353$ 上极限：* 对全部 $31^4 - 1 = 923{,}520$ 个 $\|k\|_\infty \le 15$（$k \ne 0$）模态执行定向区间乘积，认证 $|e^{\lambda_k} - q| \ge 10^{-24}$（最小认证距离 $> 2.195\times 10^{-10}$），彻底排除 $r = 0, 1, 2, 3$ 层中的近素数幂共振。在 $y = \log T \ge 4900$ 取 $K = \lfloor y/200\rfloor \ge 24$ 与 $h = e^{-0.992 y}$，得均值误差 $< 634.519\,T$、$r \ge 4$ 频层和一致 $< 38.55\,T$（$K = 124$ 直接最大值 $< 38.538\,T$）、陆道加远端加替换误差 $< 0.003\,T$（合计 $< 673.072\,T < 674\,T$），而 $1 \le T \le e^{4900}$ 亦低于 $666\,T$。严格加权尾质量包络门槛随之降至 $H_{\mathrm{env}} = 2\pi\exp(8088\pi^2 - 1)$（$\log(H_{\mathrm{env}}/(2\pi)) \in (79824.36, 79824.37)$），无权门槛 $cm(T) > 674T$ 降至 $2\pi\exp(2696\pi^2 + 1)$（$\log(T/(2\pi)) \in (26609.45, 26609.46)$）。在 Baker–Wüstholz 与 Gelfond–Schneider 下令 $K = \lfloor\alpha\log T\rfloor$ 且 $\alpha \uparrow 2/\|a\|_1$，得 $\limsup_{T\to\infty}|A_W(T) - c\,m(T)|/T \le \frac{19.934}{4\pi}\|a\|_1 < 2.353$（全局 $o(T)$ 误差仍属 `OPEN`）。

**三段高度、中高度格间距证书、竖直 Vaaler 夹逼、$175T$ 全局界与 $< 0.543$ 上极限（`PROVED / CERT / OPEN`，追踪 `#3198`）。** 将高度轴分为三段并在大带宽段把平方 Fejér 夹逼替换为竖直 Vaaler 夹逼，可将全局常数进一步压低近四倍：对 $y = \log T \le 1000$，显式总零点计数与首零点排除给出误差 $< 144T$（$< 143.825T$）；对 $1000 \le y \le 10^{33}$，$Q = 10^{150}$ 上的整数格约化认证对一切 $0 < \|k\|_\infty \le 10^{35}$ 均有 $|\lambda_k| > 10^{-114}$（全部四条精确 Gram–Schmidt 平方范数均超出禁区上界 $387$ 倍以上），允许取 $K = \lfloor y/30\rfloor$、匹配半径 $e^{-0.8y}$（重数 $\mathfrak{m} = 1$）与平方 Fejér 夹逼，误差 $< 170T$（$< 168.507T$）；对 $y \ge 10^{33}$，取 $K = \lfloor y/205\rfloor \ge 10^{30}$ 与半径 $e^{-0.975y}$，以 $s^2/\sqrt{s^2+h^2}$ 与 $\sqrt{s^2+h^2}$（$h = K^{-2/3}$）夹逼 $|\sin(2\pi v)|$，在竖直坐标的接缝处采用次数 $K$、在阈值图像处采用次数 $\lfloor K/8\rfloor$ 的竖直 Vaaler 修正，并配合定向复解析带傅里叶截断界（$r = h/1000$、$|\Im b| \le 7.5r$），得到单侧均值误差 $< 4.6/K$（$\|P_K^\pm - \chi\|_2^2 < 36/K$、$\|P_K^\pm\|_\infty < 5$）及总误差 $< 175T$（$< 169.927T$）。两段显式傅里叶范围均在 $1 < x \le T, \log T \ge 1000$ 上使用陆道常数 $400$（渐近论证沿用 C.1 的 $10^6$ 界）及前四频层 $r \le 3$ 的 $923{,}520$ 模态无共振证书。在 Baker–Wüstholz 与 Gelfond–Schneider 下，竖直 Vaaler 夹逼将渐近界压低至 $\limsup_{T\to\infty}|A_W(T) - cm(T)|/T \le 4.6\|a\|_1/(4\pi) < 0.543$（$< 0.542730$）。由此第 12 章门槛同步降至 $a = 700\pi^2$、$L_H \ge 1400\pi^2$（六分之一）、$L_H \ge 2100\pi^2$（三分之一）、$H_{\mathrm{env}} = 2\pi\exp(2100\pi^2 - 1)$（$\log(H_{\mathrm{env}}/(2\pi)) \in (20725.16, 20725.17)$）及 $T > 2\pi\exp(700\pi^2 + 1)$（$\log(T/(2\pi)) \in (6909.72, 6909.73)$）。全局 $o(T)$ 余项仍属 `OPEN`。

**双格分离、单次全局柯西–施瓦茨预算、$49T$ 全高度界与 $< 0.30$ 沿相位方向 Vaaler 上极限（`PROVED / CERT / OPEN`，追踪 `#3277`）。** 在 $y = \log T = 360$ 以上改取频率立方体半径 $K = \lfloor y \rfloor$ 与匹配半径 $e^{-y/2}$，可将全高度常数再压低逾三倍：当 $y \le 360$ 时，显式总零点计数将误差控制在 $49T$ 以内；当 $y > 360$ 时，两份定向有理 Gram–Schmidt 格证书（$D = 10^{20}, Q = 10^{88}$ 平方范数余量 $> 350\times$，以及 $D = 10^{81}, Q = 10^{340}$ 余量 $> 1.93\times 10^6\times$）、$923{,}520$ 模态小立方体间隔（$> 2.195\times 10^{-10}$）与显式 Baker–Wüstholz 界（系数 $< 1.380\times 10^{35}$，在 $y \ge 10^{80}$ 起效）共同保证全高度素数幂匹配重数至多为一。对整个 Fejér 修正项仅使用一次柯西–施瓦茨估计，并结合显式陆道和与围道估计，得到总归一化预算 $9.19 + 15 + 5 + 0.001 + 0.01 = 29.201 < 49$，从而对每个 $T \ge 1$ 确立 $|A_W(T) - cm(T)| \le 49T$。渐近方面，将平滑后的竖直 Vaaler 夹逼投影到沿相位速度向量 $a$ 方向的傅里叶条带上，把上界进一步压低至 $\limsup_{T\to\infty}|A_W(T) - cm(T)|/T \le 0.288 < 0.30$（独立核验 $\le 0.28799957$）。由此第 12 章门槛同步降至 $a = 196\pi^2$、$L_H \ge 392\pi^2$（六分之一）、$L_H \ge 588\pi^2$（三分之一）、$H_{\mathrm{env}} = 2\pi\exp(588\pi^2 - 1)$ 及 $T > 2\pi\exp(196\pi^2 + 1)$。全局 $o(T)$ 余项仍属 `OPEN`。

**全高度 $12T$ 界与 $<0.19334$ 方向 Vaaler 上极限（`PROVED / CERT / OPEN`，[证明与证书附录 #3378](https://github.com/the-omega-institute/trureturing-books/issues/3378#issuecomment-7252135566)）。** 当 $y=\log T\ge92$ 时，取频率立方体半径 $K=\lfloor y\rfloor$ 与匹配半径 $e^{-0.55y}$，三段定向有理 LLL Gram–Schmidt 证书（$(D,Q)=(10^4,10^{23}),(10^{20},10^{88}),(10^{81},10^{340})$，平方余量分别 $>36.95$、$>350.37$、$>1.93\times10^6$）结合 Baker–Wüstholz 界（$<1.38\times10^{35}$，对 $y\ge10^{80}$ 生效）在全高度保持每个素数幂的匹配重数至多为一。定向定点区间乘积排除半径 $15$ 内全部 $104{,}624$ 个活跃模式的匹配（最小整数间隙 $>5.95\times10^{-10}$）。由二项式赋值的递推界 $\psi(t)\le\frac{23}{16}t$（$t\ge128$）以及自截至 $128$ 的 $44$ 个素数幂出发的分部求和，在 $8S$ 处分段（$1\le S<16$ 直接逐项验证）即可将任意 $S$ 个不同匹配的素数幂平方权和界定在 $1+\frac{27}{32}\log^2(8S)$ 以内。

利用 $0\le t\le1/8$ 上的 $\sin(\pi t)\ge3t$ 与三个基坐标的半周期，平方 Fejér 夹逼将归一化均值项、指标匹配项、修正匹配项、Landau 与未匹配误差以及主项替换误差分别界定为 $5.252+3.635+2.545+0.009+0.000001<11.45<12$（若改用 C.1 节重建的 $10^4$ 回退 Landau 界则总预算 $<11.64$）。对 $1\le T\le e^{92}$，显式零点计数给出误差 $<11.934T<12T$。

在沿相位方向的 Vaaler 投影中，两个平方正弦导数因子的无权和最大值为 $3\sqrt3/4$，由此将三个基坐标的归一化图面斜率界定为 $\Omega=\sqrt{((3\sqrt3/4)a_2)^2+a_3^2}$。分别将光滑化后的接缝与图面夹逼投影到相位频率带，得到 $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le(2a_4+2\pi\Omega)/(8\pi)<0.19334$（$\approx0.193339$），并将第十二章尾和门槛同步降至 $a=48\pi^2$、$L_H\ge96\pi^2$、$L_H\ge144\pi^2$、$H_{\mathrm{env}}=2\pi\exp(144\pi^2-1)$ 与 $T>2\pi\exp(48\pi^2+1)$。全局 $o(T)$ 余项仍属 `OPEN`。

**全高度界与带符号方向界（PROVED / CERT / OPEN）。** 当 $y=\log T\ge37$ 时使用平方 Fejér 夹逼，在 $37\le y<45$ 取带宽 $44$，此后取 $K=2\lfloor5y/8\rfloor$。逐坐标切片应用 Parseval 恒等式，改进示性函数的傅里叶尾部平方范数界，内立方体继续使用定向权重界。Landau 估计适用于前因子 $400$ 与 $10^4$。其余高度由显式零点计数覆盖，得到对 $T\ge1$ 成立的合并界 $|A_W(T)-cm(T)|<4.65T$。

相位频带上的局部 Vaaler 次数由图面的带符号法向速度决定。接缝和图面合计给出 $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le(a_4+\int_{\mathbb T^3}|a_4-D_aF|)/(8\pi)<0.060$。对第三个基坐标解析积分后，采用定向二维求积。全高度 $2.5T$ 界与 $o(T)$ 余项仍为 OPEN。 [#3533](https://github.com/the-omega-institute/trureturing-books/issues/3533#issuecomment-7254185013)

**纵向平均误差的锐性与上极限（PROVED / CERT / OPEN）。** 在单位周期坐标中记 $\mathcal J=a_4+\int_{\mathbb T^3}|a_4-D_aF|$。频率支撑满足 $|a\cdot k|\le R$ 的逐点三角多项式夹逼，两侧各自的最优平均误差均为 $(\mathcal J/2+o(1))/R$。沿流线的 Beurling 夹逼达到该首项常数，在每处横截交点作局部求积给出适用于任意横向带宽的下界。尖截断的纵坐标陆道和估计给出 $\limsup_{T\to\infty}|A_W(T)-cm(T)|/T\le\mathcal J/(8\pi)<0.059273$。当 $R\le(2+o(1))\log T$ 时，单独估计的平均误差项具有正的归一化下极限。实际余项是否为 $o(T)$ 仍为 OPEN。 [#3645](https://github.com/the-omega-institute/trureturing-books/issues/3645#issuecomment-7256352925)

**显式陆道和估计与有限高度界（PROVED / CERT）。** 第 C.1 节的误差在 $x>1$、$T\ge2$ 时小于 $216x\log^2(3xT)+180\log(2T)/\log x$。总零点估计与稀疏频带上界给出 $1\le T\le\exp(51)$ 上的 $|A_W(T)-cm(T)|<2.5T$，傅里叶区间采用陆道和估计的备用系数 $10^4$ 时亦成立。衔接有限高度与渐近区间的显式估计仍为 OPEN。 [#3645](https://github.com/the-omega-institute/trureturing-books/issues/3645#issuecomment-7256352925)

同时消去前三个奇次谐波的带权差项，仍可留下超过四分之一的锐阈值读数（有限合成谱，`CERT`）。取双钟差 $\lambda=\theta_{804}-\theta_{724}$，令 $P=2\pi/\lambda$。在右闭窗 $(P,2P]$ 内，只在高度 $2P$ 和 $3P/2$ 放置镜像对。每对的实部为 $1/2\pm\delta_j$，其中 $\cosh(\lambda\delta_j)=x_j=1+j/32768$，$1\le j\le9$。由 $\cos\theta_{804}>1/2$ 可知两角之间 $\sin\theta<7/8$，所以 $\lambda>(80/1734)(8/7)$。这个下界给出 $\cosh(\lambda/2)\ge 1+\lambda^2/8>x_9$，九个偏移均在 $(0,1/2)$ 内。

令 $n_j$ 为两高度在偏移 $\delta_j$ 处的镜像对数之差，高处计正，低处计负。两高度的总对数相等，两处在每个奇次谐波上的相位分别为 $+1$ 和 $-1$。《OMEGA 数学》§5.4 的切比雪夫递推给出 $\cosh(m\lambda\delta_j)=T_m(x_j)$，故窗内在 $\lambda,3\lambda,5\lambda$ 的带权差项抵消与总对数相等，合起来恰是次数 $0,1,3,5$ 的有符号矩都为零。[切比雪夫递推](https://github.com/the-omega-institute/trureturing-books/blob/c443a6569b412f043587ae69ac5ba629723496d4/books/omega-math/zh/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

在非空窗内用严格阈值 $\delta>\delta_4$，将右侧零点的 $e^{i\lambda\gamma}$ 之和的绝对值除以镜像对总数，所得最大值为 $10741514625/37594727653$，严格介于 $0.2857186444$ 与 $0.2857186445$ 之间。令 $f_j=\mathbf{1}_{j>4}$。证书在 $1,x,x^3,x^5$ 的张成空间中给出一个多项式 $p$，使九点上的 $|f_j-p(x_j)|$ 均不超过该分数。零矩条件允许在分子 $\left|\sum_j n_j f_j\right|$ 内减去 $\sum_j n_j p(x_j)$，而对数之和至少为 $\sum_j|n_j|$，即得上界。取支撑在 $j=2,4,5,7,9$ 的整数配置，使各占用点的误差恰好取界且符号与 $n_j$ 相同，便达到上界。这个分数刻画固定九点网格和两高度上的有限模型。[整数配置、对偶系数与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7252159013)

**四个奇次谐波与第二谐波的预算（有限合成谱，`CERT`）。** 在同一右闭窗内，记 $C_m$ 为频率 $m\lambda$ 的带权相位和减去无权相位和，两和均按点计重。以 $\sigma=+1$ 表示高度 $2P$、$\sigma=-1$ 表示 $3P/2$，每对在 $C_m$ 中贡献 $2\sigma^m(T_m(x_j)-1)$。再令 $C_7=0$，就把零矩条件的次数扩到 $0,1,3,5,7$。

记 $N>0$ 为镜像对总数，$F=\sum_j n_j f_j/N$ 为带符号阈值读数。四个奇次差项均为零时，$|F|$ 的锐最大值为

$$
M=\frac{285296915941807632656375}{1102694809221591940413222}
\in(0.2587269964,\,0.2587269965).
$$

用前述多项式证书的方法，把 $x^7$ 加入 $p$ 的张成空间，并在节点 $1,2,4,5,7,9$ 上令残差 $f_j-p(x_j)$ 依次为 $(-M,M,-M,M,-M,M)$。九点的残差绝对值都不超过 $M$。在这六点解五条零矩等式并清分母，所得整数向量可取同一符号序列。每个非零差数只占其符号对应的高度，便达到 $F=M>1/4$。[四奇次证书与整数配置](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7252737667)

第二谐波在两高度的相位均为 $+1$。令 $u_j^\sigma$ 为该格的对数占总对数 $N$ 的比例，两处均有 $\sum_j u_j^\sigma=1/2$。由 $T_2(x)=2x^2-1$，每点平均修正为 $C_2/(2N)=\sum_{\sigma,j}r_j u_j^\sigma$，其中 $r_j=2(x_j^2-1)$。交换两处的重数使 $F$ 反号而保持 $C_2$，故可用 $F\ge1/4$ 表示四分之一读数的要求。

取 $q$ 为 $x^d-x_1^d$（$d=1,3,5,7$）的线性组合，在上述支撑中除去节点 $1$，以其余五点及相应符号 $\sigma_j$ 解 $q(x_j)+wf_j=\sigma_j(r_j-r_1)$。有理复算给出 $w>0$，且十八格上均有 $r_j\ge r_1+\sigma(q(x_j)+wf_j)$。按 $u_j^\sigma$ 加权求和，零矩条件消去 $q$，于是

$$
\begin{aligned}
\frac{C_2}{2N}&\ge r_1+wF\ge r_1+w/4\\
&=\frac{76514068813210299055261806913}{153167615452465602672789028864000}.
\end{aligned}
$$

要取等，沿用达到 $M$ 的整数配置。设其对数为 $A$，阈值分子为 $G$，则 $G/A=M$。在偏移 $\delta_1$ 的两个高度各添 $(4G-A)/2$ 对，必要时先将所有重数加倍。新增格满足 $q(x_1)=f_1=0$，原有占用格也都达到逐格下界。添对保持奇次抵消与阈值分子，令 $N=4G$，故 $F=1/4$，下界可达。七个取等格上的半质量、零矩及阈值等式组成满秩系统，故任意取等的整数配置都是同一个最简配置的正整数倍，允许交换两高度。该最小值介于 $0.0004995446$ 与 $0.0004995447$ 之间，超过每点 $1/2048$ 的预算。[整数重数、对偶系数与逐格余量](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7273618573)

若四个奇次修正只需落在共同误差内，二次预算何时还能挡住四分之一读数？记 $g_m=C_m/(2N)$，$I=\{1,3,5,7\}$。在 $g_2\le1/2048$ 下，$|F|\ge1/4$ 所需的最小 $\max_{m\in I}|g_m|$ 为

$$
\varepsilon_*=
\frac{46580240175149133005104050651}{9233546547509178490576878545832347974725591040}
\approx 5.04467\times10^{-18}.
$$

把上面的 $q$ 写成 $\sum_{m\in I}a_m(T_m(x)-T_m(x_1))$，并记 $L=\sum_{m\in I}|a_m|$。对十八格的同一个不等式求加权和，并以交换高度选定 $F\ge0$，便有 $g_2\ge r_1+wF+\sum_{m\in I}a_mg_m\ge r_1+wF-L\max_{m\in I}|g_m|$。所以临界容限至少为 $(r_1+w/4-1/2048)/L$，即上式。

取等时，四项读数沿 $g_m=-\varepsilon_*\operatorname{sgn}(a_m)$ 同时变化。在 $(-,1),(+,1),(+,2),(-,4),(+,5),(-,7),(+,9)$ 七格解两条半质量等式、这四条读数等式和 $F=1/4$。按此顺序，矩阵每列是 $(\mathbf 1_{\sigma=-1},\mathbf 1_{\sigma=+1},(\sigma(T_m(x_j)-1))_{m\in I},\sigma f_j)^\mathsf{T}$。有理消元给出七个严格为正的份额，最小者在 $(0.00653,0.00654)$ 内。清分母给出整数镜像对。七格都取逐格等号，因而 $g_2=1/2048$。这条界限只控制上述有限合成谱在给定网格上的同相预算与反相阈值读数。

## C.3 半径趋零的两钟相位窗 {#sec-ou-appc-shrinking-windows}

**手工推导（ARGUED）。** 设 $D$ 是归一化两钟环面上一个圆盘、正方形或菱形，由固定形状缩放 $r$ 倍再平移得到。令 $L=\log T$、$n=\lfloor\kappa L\rfloor$，其中 $\kappa>0$ 固定且充分小。对充分小的 $r$ 且 $r\ge 1/n$，有

$$
\#\{0<\gamma\le T:\ b\gamma\bmod 1\in D\}
  = N(T)\mu(D)+O(Tr+TL^{-2}),
$$

其中 $b=(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244})/(2\pi)$，零点按重数计，误差对窗的位置一致。由于 $\mu(D)\asymp r^2$，只要 $r(T)\log T\to\infty$，相对误差就趋于零。

宽 $1/n$ 的边界管面积为 $\asymp r/n$。用慢核与边界管卷积得到 $0\le B\le1$，其均值 $w_0\asymp r/n$。快核平滑窗指标，再加减常数倍的 $B$，给出夹逼多项式 $P^\pm$，其均值为 $\mu(D)+O(r/n)$。三者的频率盒半径都是 $O(n)$，实环面上都一致有界。在速度 $b$ 的方向作虚移 $y$ 时，二阶导数由 $Cn^2 e^{Cn|y|} B$ 控制，右边的 $B$ 取在实点。对快核，在导数卷积中扣去实点的窗指标，只剩距离足以跨过边界的位移。慢核的下界来自最近边界点处、半径 $1/(2n)$ 的球包含在边界管内。实轴上一阶导数也满足 $|B'|\le CnB$。这些常数对 $r$ 和窗的平移一致。[边界管与带限核的构造](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7233283092)

**复移位求和。** 写 $\lambda_k=2\pi k\cdot b$。取正频率，负频率由零点对称性和共轭处理。若最近素数幂 $q\le L^A$，其中 $A$ 是任意固定常数，Baker 的代数系数对数线性型界给出 $|\lambda_k-\log q|\ge\exp[-O_A((1+\log L)^C)]$。线性型以两个固定的纯虚钟对数和实对数 $\log q$ 为底，将最后一个对数的系数取 $i$。它非零，因为 $q>1$ 时，若有等号，代数数 $e^{i\lambda_k}$ 就会等于由 Gelfond–Schneider 定理判为超越数的 $q^i$。因此低素数幂不会进入宽 $T^{-1/3}$ 的近频区。对 $q>L^A$，即使发生近频，归一后的陆道主项至多是 $O_A(T\log L\,L^{-A/2})$。频率仅有 $O(L^2)$ 个，取 $A$ 足够大即可。离开近频区时，陆道主项用 $|J_T(v)|\le 2/|v|$ 控制，其余误差沿用小带宽下的幂次节省。因此对 $F=B,P^\pm$，复移位和为 $N(T)\int F+O(TL^{-2})$。[Baker，*A sharpening of the bounds for linear forms in logarithms*（1972），第 117 页](https://doi.org/10.4064/aa-21-1-117-129) · [第 12 章的频率与素数幂估计](ch12-shared-arithmetic-clock.md)

**保留局部权重的均方。** 在每个 $X\ge T^{3/4}$ 的高度块上记 $\ell=\log X$、$W(t)=B(bt)$、$F=\zeta M$。第 12 章的 mollifier 在此取长度 $X^{1/100}$。对 $[X/2,5X/2]$ 内的积分区间 $I$，Green 恒等式所用的输入为

$$
\int_I W(t)\,|F(\sigma+it)-1|^2\,dt
\ll Xw_0 e^{-c(\sigma-1/2)\ell},
\qquad 1/2+1/\ell\le\sigma\le2 .
$$

先取 $\sigma-1/2\le C\log\ell/\ell$。把 $|F-1|^2$ 展开为 $|\zeta|^2|M|^2-2\Re(\zeta M)+1$。$W$ 的零模正好是普通均方乘 $w_0$。短 mollifier 消去首批 Dirichlet 系数，配合筛权平方和及无扭转均方公式，普通均方为 $O(Xe^{-c_0(\sigma-1/2)\ell})$。对非零模，将二次项按平滑乘积近似函数方程展开为原项与对偶项，以 $mn\le X^{1+\eta}$ 截断，$\eta>0$ 固定且足够小。该范围内二者振幅及乘 $X$ 的时间导数皆为 $O((mn)^{-1/2})$，对偶项用到因子 $X^{1-2\sigma}$。乘 $|M|^2$ 后按既约比 $a/d$ 合并，振幅及上述导数都由 $\ell^{O(1)}(ad)^{-1/2+\epsilon}$ 控制，此处可取任意小的固定 $\epsilon>0$，并且 $ad\le X^\rho$，$\rho<2$ 固定。截到 $10X$ 的线性项及常数同样处理。对分离的比值分部积分，用代数对数下界排除小比值近频，得到每个非零钟模 $O_D(X\ell^{-D})$，其中 $D$ 可任意固定。由 $|\widehat B(k)|\le w_0$ 及 $O(\ell^2)$ 个模，增大 $D$ 后总误差为 $O_D(Xw_0\ell^{-D})$。按钟频分离逐模积分得 $\int_I W\ll Xw_0$，截断的点态余项也因此保留 $w_0$。[普通均方与乘积展开](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [局部权重下的非零模](https://github.com/the-omega-institute/trureturing-books/issues/1733#issuecomment-7235395614)

若 $\sigma-1/2>C\log\ell/\ell$，用 $0\le W\le1$ 和普通均方界。取 $c_0 C/2>2$，由 $r\ge1/n$ 与 $X\ge T^{3/4}$，有 $e^{-c_0(\sigma-1/2)\ell/2}\ll\ell^{-2}\ll w_0$。近侧取 $D>cC$，使对数幂误差纳入所需的指数界。由此得到整个范围的局部输入。

**带权计数与换回实轴。** 对 $X\ge T^{3/4}$ 和 $u\ge2/L$，在 $1/2+2u/3$ 使用带权 Green 恒等式。直线积分与面积积分都是 $O(Xw_0e^{-cu\log X})$，测试函数在被计零点上至少为 $u/3\ge 2/(3L)$。按二倍区间相加。低于 $T^{3/4}$ 的零点至多贡献 $O(T^{3/4}L)$。由于 $w_0\gg L^{-2}$，可将指数常数取为 $0<c_1<1/2$ 并吸收这项，得到

$$
\sum_{0<\gamma\le T,\,\lvert\beta-1/2\rvert\ge u}
 B(b\gamma) \ll TLw_0e^{-c_1uL}\qquad(2/L\le u\le1/2).
$$

同高对称零点的虚移一阶项相消。内条带的二阶代价至多是实轴上 $\sum B$ 的四分之一。外条带以 $u^2e^{Cnu}$ 对尾计数分部积分，再乘 $n^2$，给出 $O(TLw_0)$。先对 $B$ 自身换和以吸收内条带误差，再用 $P^\pm$ 夹逼。连同均值误差 $O(N(T)r/n)$，总误差为 $O(Tr+TL^{-2})$。[带权二阶矩与 Green 归约](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234629760) · [二倍区间的截止](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7234728563)

**单个零点窗内的两档时滞（`MODEL / ARGUED`）。** 沿用腰球读头的四倍角相位。擦去素数 $2$，保留 $\{3,5\}$ 到 $\{7,11,13\}$ 的六个素数对及两档设置的标签。由 [@thm-ou-ch03-imported-rh]，实际非平凡零点均在临界线上。按重数从 $H<\gamma\le2H$ 中均匀抽一个正零点纵标，所有读数共用它。对预先固定的时钟原点 $\Delta_H$，令 $v_p=4\log(p/3)$、$\lambda_{pq}=v_q-v_p$。在设置 $s$ 上，素数对 $(p,q)$ 的二阶 Toeplitz 行列式为 $(1-\cos((\gamma+\Delta_H+s)\lambda_{pq}))/2$。令 $a=1/32$，比较设置 $(0,a)$ 与 $(h,h+3a)$，其中两档共用 $|h|\le R$。共报指存在一组读数，与两项预测的每个对应行列式都相差至多 $\varepsilon$。[腰球的无序端口](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

每族恰有 $16$ 个相位中心，第一族在 $h=0$，第二族在 $h=-1/16$。把中心附近的相位位移除以 $2\varepsilon$。每条边给出一条带，交成 $P=\{x:x_3=0,\ |x_q-x_p|\le1/\sin(a\lambda_{pq})\}$。共用原点时，每个中心的归一化相容区趋于 $P$。在 $R=1/16$ 时，两族分别沿 $-v$ 扫过参数区间 $[-b,b]$ 与 $[0,b]$，其中 $b=1/\max_{p,q}(\lambda_{pq}\sin(2a\lambda_{pq}))$。沿 $v$ 切片可见，扫掠增加的体积与区间长度成正比。

令各窗的误差为 $\varepsilon=(\log H)^{-1/2}$。以素数 $3$ 作相位参考，使非零整数频率对应的正有理数都带分母。尖截断陆道和在对数带宽内控制这些频率，带限盒夹逼则把上述四维体积换成同一个零点窗内的概率。共用原点时，共报概率渐近于 $16\operatorname{vol}_4(P)\varepsilon^4/\pi^4$。允许 $|h|\le1/16$ 后，共报概率与共用原点时的概率之比趋于约 $3.80247$。这个比值比较时滞假设。同装同钟时，两条正交到达线的无序份额相同。[单窗推导与体积复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369933916)

**联动双钟的横向校准（手工推导）。** 固定三缺站布局和一个闭角盒。对每个共同亏额 $0\le\delta\le10^{-8}$，设该盒内唯一的普通站盲点 $\theta_0(\delta)$ 位于内点、秩为十四，且读出行列式的实雅可比可逆。第 7 章固定布局的两盒证书满足这些条件。取相对于当次盲点的物理钟角 $h$，以 $B(h,\delta)$ 和 $p(h,\delta)$ 分别表示普通站读出和极点行。写 $t=\eta^2$，令 $\lambda(h,t,\delta)$ 为 $B^*B+t p^*p$ 的最低本征值。盒内的自由极小允许两钟独立调节。联动扫描在同一盒内沿共同高度方向取固定长度的短线段，中心随横向偏移量 $z$ 移动，零偏移时盲点是线段的内点。每次扫描的 $\delta$ 固定。 [双盒证书](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7238582634) · [共同高度方向](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-1)

共同谱隙给出随钟角和亏额解析变化的轻带投影。把局部固定标架投影到轻带，再右乘其正定格拉姆矩阵的逆平方根，可得解析的正交标架。简单盲点由隐函数定理随亏额解析移动，其分支可局部延拓到亏额区间的端点之外。盲点的最低本征值简单，因而在 $(h,t,\delta)$ 中也有局部解析分支。设 $u,v$ 为盲点的单位左、右零向量，$c_\delta=|pv|>0$。令 $h^{\mathsf T}M_\delta h=|u^*DB[h]v|^2$，其中 $DB$ 在盲点评价。行列式的雅可比可逆使 $M_\delta$ 正定，因为 $\operatorname{adj} B$ 是 $vu^*$ 的非零倍数。沿零增益的最低单位本征向量 $v(h)$ 求导，可取 $Dv[h]=-B^+DB[h]v$，其中 $B^+$ 为 Moore–Penrose 逆。由此 $B(h)v(h)=u u^*DB[h]v+O(\|h\|^2)$，所以 $\lambda(h,0,\delta)=h^{\mathsf T}M_\delta h+O(\|h\|^3)$。

把钟角写成 $h=zn+yw$，$w$ 是向量 $(\theta_{724}-\theta_{244},\theta_{804}-\theta_{244})$ 归一化后的方向，$n$ 是其单位法向。自由驻点和固定 $z$ 的切向驻点分别解 $\nabla_h\lambda=0$ 与 $\partial_y\lambda=0$。在 $t=z=0$，两方程的导数分别为 $2M_\delta$ 与 $2w^{\mathsf T}M_\delta w$，故有解析的自由角 $h_f(t,\delta)=O(t)$ 和扫描坐标 $y_s(z,t,\delta)=O(|z|+|t|)$。离开盲点邻域后，盒内的零增益平方读数有正下界。结合盲点及邻近扫描点的试读数，可知充分小的 $z,t$ 下两极小点都在各自范围的内点，由这些驻点给出。紧亏额区间上，盲点距边界、最低根的分离宽度和 $M_\delta$ 的最小本征值都有正下界，故邻域及余项可以一致选取。

令 $F(z,t,\delta)=\lambda(zn+y_s w,t,\delta)$，$z_f=n^{\mathsf T}h_f$。在 $z_f$ 处 $F_z=0$。隐式微分切向驻点方程后，$F_{zz}=\lambda_{zz}-\lambda_{zy}^2/\lambda_{yy}$，这是角度 Hessian 消去切向变量的舒尔补。记 $D_\delta=n^{\mathsf T}M_\delta^{-1}n$，则 $F_{zz}(0,0,\delta)=2/D_\delta$。对 $z$ 积分两次，得精确的平方读数差

$$
F(z,t,\delta)-F(z_f,t,\delta)=(z-z_f)^2 J(z,t,\delta), \qquad J=\int_0^1(1-s)F_{zz}(z_f+s(z-z_f),t,\delta)\,ds .
$$

$J$ 解析且为正，$J(0,0,\delta)=1/D_\delta$。因此扫描极小与自由极小相等，当且仅当扫描段经过自由极小角。[《OMEGA 数学》的正定块极小值](https://github.com/the-omega-institute/trureturing-books/blob/b13e90384cc1836301cae0544c606526c03b194d/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#thm-ch12-schur-minimum)

为计算校准，写 $\lambda=f_0+t f_1+t^2 f_2+O(t^3)$，其中 $f_0=\lambda(h,0,\delta)$、$f_1=|p v(h)|^2$。以 $v(h)$ 为外变量、其正交补为正定内块，对移位矩阵 $B^*B+t p^*p-\lambda I$ 作舒尔消元，得 $f_2=-f_1 p_Q K^{-1}p_Q^*$，其中 $Q=v(h)^\perp$、$p_Q=p|_Q$、$K=(B^*B-f_0 I)|_Q$。若 $h_f=ta+t^2b+O(t^3)$，逐次展开自由驻点方程给 $2M_\delta a=-\nabla f_1$ 与 $2M_\delta b=-D^3 f_0[a,a,\cdot]/2-D^2 f_1 a-\nabla f_2$，各导数在盲点评价。记 $\alpha(\delta)=n^{\mathsf T}a$、$\beta(\delta)=n^{\mathsf T}b$。当 $z=O(t)$，两个极小平方读数除以 $t$ 后都趋于 $c_\delta^2$。把平方读数差除以振幅读数之和，复用零亏额校准 $z=t\alpha(0)$ 时就得到

$$
m_s-m_f=\frac{\eta^3}{2c_\delta D_\delta}\bigl(1+O(\eta^2)\bigr)
\bigl[\alpha(0)-\alpha(\delta)-\eta^2\beta(\delta)+O(\eta^4)\bigr]^2 .
$$

固定亏额若改变 $\alpha$，差值的首项为三次。若 $\delta/\eta^2\to\kappa$，除以 $\eta^7$ 的极限为 $(\kappa\alpha'(0)+\beta(0))^2/(2c_0D_0)$。当 $\alpha'(0)\ne0$，方程 $\alpha(0)=z_f(t,\delta)/t$ 在零点附近有唯一解析支 $\delta_*(t)=-t\beta(0)/\alpha'(0)+O(t^2)$。当 $-\beta(0)/\alpha'(0)>0$，此支在充分小正增益下落入允许亏额区间。记 $G(t,\delta)=\alpha(0)-z_f(t,\delta)/t$。沿亏额对 $\partial_\delta G$ 积分，得到 $G(t,\delta)=(\delta-\delta_*(t))\int_0^1 \partial_\delta G(t,\delta_*(t)+s(\delta-\delta_*(t)))\,ds$。积分因子在原点取值 $-\alpha'(0)$。沿 $z=t\alpha(0)$，两个最小平方读数都是 $t$ 乘以趋于 $c_\delta^2$ 的正解析函数，故 $(m_s+m_f)/\eta$ 也正且解析。于是振幅差恰为 $\eta^3(\delta-\delta_*(\eta^2))^2$ 乘以一个正解析系数，该系数在 $(t,\delta)=(0,0)$ 时为 $\alpha'(0)^2/(2c_0D_0)$。在该分支的局部邻域中，正的小增益下只在此支取等。零增益时，复用校准给 $z=0$，任一允许亏额均使两读数为零。实际两盒的系数符号仍待区间认证。连续扫描还要求把线段锚定在当次盲点并能横移，离散零点高度能否实现这两项条件仍待判定。

若扫描仍以当次盲点为锚，但所有允许亏额须共用偏移 $z=tX$，记 $k_\delta=(2c_\delta D_\delta)^{-1/2}$。在任意有界的 $X$ 区间上，把振幅差除以 $\eta^3$，一致得到 $k_\delta^2(X-\alpha(\delta))^2+O(t)$。真正需要比较的 $X$ 可以限制在 $z_f(t,\delta)/t$ 的最小和最大值之间，因为每个扫描差在自己的极小点两侧分别递减和递增。要把首项的平方根控制到 $R$，各闭区间 $[\alpha(\delta)-R/k_\delta,\alpha(\delta)+R/k_\delta]$ 必须有公共点。比较每个左端点与每个右端点即得最小半径

$$
R_*=\max_{\delta,\delta'}
\frac{|\alpha(\delta)-\alpha(\delta')|}{1/k_\delta+1/k_{\delta'}} .
$$

若 $R_*>0$，达到该最大值的一对区间恰好相接，接点给出唯一的首项最优 $X$。若 $R_*=0$，所有中心重合，同样确定 $X$。所以共用偏移的最优最坏振幅超额为 $\eta^3 R_*^2+O(\eta^5)$。零亏额校准 $X=\alpha(0)$ 的相应首项系数为 $\max_\delta k_\delta^2|\alpha(\delta)-\alpha(0)|^2$。对收缩至零的亏额区间 $[0,d]$，若 $\alpha'(0)\ne0$，两个首项系数之比趋于 $1/4$。这是先取小增益首项，再缩小亏额区间所得的比值。实际两盒的数值最优偏移还需要区间夹定。

**极点补读的近极小窗（手工推导）。** 回到[第 7 章的三缺站方案](ch07-chiral-three-generations.md#sec-ch07-spectral-gap)，令 $\lambda_\eta(\theta,\delta,M)$ 为保留极点、布局 $M$ 从三个不同普通轨道各删一站时的最小平方读数。输入是五荷轻空间直和中的单位态，两钟以物理弧度计，共用站点及相位参考。$\eta\in(0,\infty)$ 乘在极点振幅上，$\eta=\infty$ 表示将变分限制在极点静默的输入上。设 $\Lambda_\eta=\min_{\theta,M}\lambda_\eta(\theta,0,M)$，并选一个取到极小值的布局 $M_*$ 和钟角 $\theta_*$。以下角半径和误差界对增益一致。

把轻带投影 $P$ 写在五份十九站空间的直和上。令 $e$ 只在每荷的极点取值 $1$，故极点振幅为 $e^*x$，$\|e\|=\sqrt5$。记 $R$ 为普通站读出的平方算子，$0\preceq R\preceq5I$ 由逐站柯西–施瓦茨不等式给出。谱隙保证 $P$ 光滑，极点行的证书给出 $\|Pe\|>0.467$，所以静默轻空间的投影也连续，紧致性保证两种变分极小值都可达到。由零极点试输入，$0\le\Lambda_\eta<W^2$，其中 $W=5.434\times10^{-6}$。[极点行范数](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7248952496) · [静默试输入](https://github.com/the-omega-institute/trureturing-books/issues/1856#issuecomment-7249076824)

**固定极点振幅的强增益代价（手工推导）。** 先固定任意一个允许的共同亏额 $\delta$，仍在整个环面和全部 540 个异轨道三缺站布局上取极值。令 $p=e^*|_{\operatorname{ran}P}$、$n=\|Pe\|$、$v=Pe/n$，普通站矩阵记为 $B$。设 $s=\eta^2$，$\lambda_s=m(\eta,\delta)^2$，$P_s(r)$ 为在单位输入中附加 $s|px|=r$ 的最小平方读数。对静默单位方向 $u$ 写 $\Delta=\|Bu\|^2-d^2$、$a=|\langle Bv,Bu\rangle|/n$ 和 $A=\max_{\Delta=0}a=\sqrt K$。这些方向和背景组成紧集。记 $n_0=0.467$、$L=5$、$M_0=L/n_0$，则 $n\ge n_0$、$\|B\|^2\le L$、$a\le M_0$。

写单位输入为 $\sqrt{1-|\alpha|^2}\,u+\alpha v$，在 $|\alpha|=r/(sn)$ 时选取相消相位。对该背景和 $u$，平方读数 $Q$ 的缩放量为

$$
s(Q-d^2)=s\Delta+r^2-2ra\sqrt{1-\frac{r^2}{s^2n^2}}
+\frac{r^2}{sn^2}(\|Bv\|^2-\|Bu\|^2).
$$

与 $s\Delta+r^2-2ra$ 的差，在 $0\le r\le H$ 上至多为 $E_s(H)=LH^2/(sn_0^2)+2M_0H^3/(s^2n_0^2)$。即使 $r$ 无预设上界，$s\ge2L/n_0^2$ 时右式仍至少为 $r^2/2-2M_0r$。由于 $\lambda_s\le d^2$，全域极小输入只能有 $r\le4M_0$。取 $H=\max(r_{\max},4M_0)$ 并令 $s\ge H/n_0$，该半径区间在每个背景都可行。领先二次式对 $r$ 的最小值在 $r=a$ 取到。令 $U_s(r)=\max(2r(a-A)-s\Delta)$、$V_s=\max(a^2-A^2-s\Delta)$，两最大值均遍及静默单位方向和背景。分别取固定半径和自由半径的极小值，得到

$$
\left|s(P_s(r)-\lambda_s)-(r-A)^2-(V_s-U_s(r))\right|\le 2E_s(H)
\qquad(0\le r\le r_{\max}).
$$

两最大值都非负，$U_s(0)=0$。若 $(a-A)_+\le C\Delta^\alpha$ 且 $0<\alpha\le1/2$，用 $a^2-A^2\le2M_0(a-A)_+$ 并对 $k y^\alpha-sy$ 在 $y\ge0$ 上求最大，得到 $U_s(r),V_s=O_{r_{\max}}(s^{-\alpha/(1-\alpha)})$。反过来，若剖面误差在某个 $[0,r_{\max}]$、$r_{\max}>0$ 上为 $O_{r_{\max}}(s^{-\beta})$ 且 $0<\beta\le1$，依次取 $r=0,r_{\max}$ 可知 $V_s,U_s(r_{\max})=O_{r_{\max}}(s^{-\beta})$。于是 $2r_{\max}(a-A)_+\le s\Delta+O_{r_{\max}}(s^{-\beta})$。在小的 $\Delta>0$ 处取 $s=\Delta^{-1/(1+\beta)}$，便得所需的增长界，指数 $\alpha=\beta/(1+\beta)$。$\Delta=0$ 由 $A$ 的定义覆盖，其余 $\Delta$ 可增大常数覆盖。

十九站模型保证固定亏额下存在正的增长指数。把两枚单位钟相写成实部、虚部并加单位圆方程。负荷幂用共轭的正幂表示，故 $L_q$ 的矩阵元是多项式。取 $c=9.1425$。由共谱隙，$P_q=P_q^*=P_q^2$、$\operatorname{tr}P_q=3$、$[P_q,L_q]=0$、$(cI-L_q)(2P_q-I)\succ0$ 唯一选出轻带，正定性可用首要主子式表示。取 $P=\bigoplus_q P_q$，用 $n^2=\|Pe\|^2$、$n>0$、$nv=Pe$ 及非负平方根表示模与归一化。因此静默单位态与背景的紧空间及其读数、耦合均为半代数的。记静默极小集为 $\mathcal A=\{\Delta=0\}$，$g(t)=\max_{\Delta\le t}\operatorname{dist}(x,\mathcal A)$，其中 $x$ 包含布局、单位钟相和静默单位态。用可行见证与全称上界表示距离和最大值，实闭域量词消去给出 $g$ 图的有限多项式符号描述。紧致性给 $g(t)\to0$。图没有内点，故每点至少有一个非零定义多项式取零。乘起这些多项式再约去公因子 $t$ 的最高次幂，得到 $F(t,g(t))=0$ 且 $F(0,y)$ 是非零多项式。若零根重数为 $m$，则小 $y\ge0$ 时 $|F(0,y)|\ge c_1 y^m$，而 $F(t,y)-F(0,y)=O(t)$，故 $g(t)=O(t^{1/m})$。耦合 $a$ 在紧空间上 Lipschitz，因而 $(a-A)_+=O(\Delta^{1/m})$。取 $\alpha=\min(1/m,1/2)$ 得到上述正幂速率，常数与指数此处按固定亏额取得。 [实闭域量词消去](https://www.ucpress.edu/books/a-decision-method-for-elementary-algebra-and-geometry/epub-pdf)

**共同亏额与增益联动。** 令 $\delta=\tau/s$，$\tau,r$ 均在非负有界区间。以零亏额的 $\mathcal A$ 为基准，写 $E_0=\|Bu\|^2$、$D_0=\min E_0$、$\Delta_0=E_0-D_0$。令静默投影 $S_\delta=P_\delta-v_\delta v_\delta^*$。共同谱隙使 $P_\delta$ 的 Riesz 围道可一致选取，因而 $S_\delta$ 有有界二阶导数。归一化的 $S_\delta u$ 遍历新静默单位球，因为 $\|S_\delta-S_0\|<1$ 时两等秩子空间的限制映射可逆。由 $S_0S'_0S_0=0$，输运的导数为 $S'_0u$。记 $\ell=2\Re\langle Ru,S'_0u\rangle$，则普通读数为 $E_0+\delta\ell+O(\delta^2)$，耦合为 $a_0+O(\delta)$，余项在布局、钟角和单位态上一致。代入上面的平方读数展开，得 $s(Q-D_0)=s\Delta_0+\tau\ell+r^2-2ra_0+O(1/s)$。自由极小仍有 $r\le4M_0$。对静默极小集 $\mathcal A$ 取试输入给两种极小值的上界。又 $\tau\ell-2ra_0$ 在紧空间上对输入和钟相一致 Lipschitz，到 $\mathcal A$ 的距离界使离开极小集的收益至多为 $\max_{t\ge0}(Ct^\alpha-st)=O(s^{-\alpha/(1-\alpha)})$。所以 $s(P_s(r)-\lambda_s)$ 一致趋于 $\min_{\mathcal A}[(r-a_0)^2+\tau\ell-a_0^2]-\min_{\mathcal A}(\tau\ell-a_0^2)$，误差为 $O(s^{-\alpha/(1-\alpha)})$，指数取自零亏额空间。剖面的零点恰为达到 $\min_{\mathcal A}(\tau\ell-a_0^2)$ 的方向所对应的 $a_0$。若某个受限背景集使固定振幅极小值与自由极小值分别升高 $e_r,e_*$，缩放相对代价的差精确等于 $s(e_r-e_*)$，首项保留恰需此差趋零，整段保留要求一致趋零。单位极点行 $(0,1)$、两个正定普通 Gram 矩阵 $\left(\begin{smallmatrix}1+\delta&1\\1&2\end{smallmatrix}\right)$、$\left(\begin{smallmatrix}1-\delta&1/2\\1/2&2\end{smallmatrix}\right)$ 在 $\tau=3/8$ 给出剖面 $\min((r-1)^2,(r-1/2)^2)$。仅保留首支时，$r=1/2$ 处两升量分别满足 $se_r\to1/4$ 和 $se_*\to0$。若受限背景只在 Gram 上增加 $I/s$，两升量恰好相等而完全抵消。两个算例验证联合尺度的一般变分机制。壳模型的实际极小支仍待求出。

以下仍取零亏额，对钟角扰动考察未加固定振幅约束的近极小窗。

极点固定于循环置换，只有平凡特征块的投影 $P_{\mathrm{inv}}$ 能进入 $e^*P$。这一块可用更大的谱隙。取在三个内站 $(13,13,23)$ 的置换处为零、其余十六站为一的循环不变试向量，其瑞利商与钟角无关。按平方弦长不超过 $804$ 取边，记 $u_{ab}$ 为第 7 章的零钟单位链相位。在 48 条跨越内站边界的边上，每条贡献一。内站互连边贡献零。其余边各贡献 $2-2\Re(u_{ab}^q)$。除以 $16$，五荷按 $1,2,-3,-4,6$ 分别落在以 $3.7591573,3.0388967,3.8321414,3.1548411,3.3456143$ 为左端、宽为 $10^{-7}$ 的区间，均小于 $3.85$。这些有理区间可如下复算。非极点边令 $o=(17,17,17)$、$A=867+o\cdot a+a\cdot b+b\cdot o$、$D=\det(o,a,b)$。实部为 $\sqrt{867A^2/(867A^2+D^2)}$，平方弦长 $200$ 时翻号，极点边取一。用分母 $10^{18}$ 的相邻有理数夹住平方根，再用递推 $T_{j+1}=2xT_j-T_{j-1}$、$T_0=1,T_1=x$ 求 $\Re(u_{ab}^q)=T_{|q|}(\Re u_{ab})$。每个循环块仅有一条轻线，重能量高于 $9.6$，故平凡块可用分离宽度 $5.75$。其余块沿用 $0.915$。

沿物理钟角 $\theta_*+th$ 取 $\|h\|_1=1$。两类钟边各是内度二、外度一的二分图。边导数的列、行和范数界给出 $\|H_q'\|<8.5,\ \|H_q''\|<51$，因为每类分别贡献至多 $\sqrt2|qh_j|$、$\sqrt2 q^2h_j^2$。在宽度 $g$ 的谱隙中线沿竖直方向积分预解式导数，得 $\|P'\|\le8.5/g$、$\|P''\|\le51/g+8(8.5)^2/(\pi g^2)$。具体地，预解式 $G(y)$ 的范数至多为 $((g/2)^2+y^2)^{-1/2}$，一、二阶被积函数为 $GH'G$ 和 $GH''G+2GH'GH'G$。闭合轮廓的远端在求导后消失。两种宽度分别给出全投影的界 $(9.3,280)$ 和平凡块的界 $(1.48,15)$。

令 $x$ 为在 $(\theta_*,M_*)$ 取到 $\Lambda_\eta$ 的单位输入，$a(t)=P(t)e/\|P(t)e\|^2$。沿角度移动，取 $z(t)=x+(I-a(t)e^*)(P(t)-P(0))x$，它仍在轻带内，且 $e^*z(t)=e^*x$。记 $v=z-x$。在 $t=0$，$P'(0)x$ 与轻带正交，补偿分量沿 $a(0)$，故

$$
\|v'(0)\|^2\le 9.3^2+(2.25\cdot1.48/0.467)^2<11.72^2,\qquad
\|v(t)-tv'(0)\|\le 231t^2.
$$

第二个界来自把 $P(t)-P(0)$ 在零点展开。其全带余项至多为 $140t^2$，在 $e^*$ 上只用平凡块，故补偿的余项至多为 $2.25\cdot(15/2)t^2/0.467$。实微分 $y\mapsto y/\|y\|^2$ 的范数为 $1/\|y\|^2$，所以 $\|a'\|<16$。移动 $a$ 产生的交叉项至多为 $16\cdot2.25\cdot1.48t^2$。三项之和小于 $231t^2$。

记 $S=R-\Lambda_\eta I$。校正试输入的平方读数商减 $\Lambda_\eta$，分子为 $2\Re\langle Sx,v(t)\rangle+v(t)^*Sv(t)$，极点项相消。该分子在中心为零，在两侧非负，故 $\Re\langle Sx,v'(0)\rangle=0$。又因 $R^2\preceq5R$，有 $\|Sx\|\le\sqrt5 W+W^2$。于是令 $r_0=1/4000$、$Z=11.72+231r_0$，在 $|t|\le r_0$ 有

$$
0\le\lambda_\eta(\theta_*+th,0,M_*)-\Lambda_\eta \le\frac{5Z^2+462(2.25W+W^2)}{(1-r_0Z)^2}\,t^2 \le700t^2 .
$$

亏额变化也用保持极点振幅的校正。三条软边各提供范数至多为 $2$ 的拉普拉斯项，故 $\|\partial_\delta P\|\le6/0.915<7$。从任一端的单位极小输入校正到另一端，距离小于 $41|\Delta\delta|$。起点极小值在 $[0,5]$，所以同一差商展开给单向误差至多 $5(2+41|\Delta\delta|)41|\Delta\delta|/(1-41|\Delta\delta|)^2$。交换端点，得绝对误差至多 $500|\Delta\delta|$。对布局取最小仍保留该界。

令 $\ell_\eta(\gamma)=\min_M\lambda_\eta(2\pi b\gamma,\delta(\gamma),M)$，其中角度按环面取模，实际共同亏额满足 $\delta(\gamma)=O(\gamma^{-2})$。若 $\varepsilon(T)\downarrow0$ 且 $\sqrt{\varepsilon(T)}\log T\to\infty$，则对每个 $T$ 比较时可取同一个任意增益 $\eta(T)\in(0,\infty]$。对固定 $0<\tau<1$，以 $\theta_*$ 为中心取弧度半径 $r=\sqrt{(1-\tau)\varepsilon(T)/700}$ 的菱形。舍去 $\gamma<\sqrt T$ 后，亏额误差为 $O(T^{-1})=o(\varepsilon(T))$，窗内零点均满足 $|\ell_\eta(\gamma)-\Lambda_\eta|<\varepsilon(T)$。该窗的归一面积为 $r^2/(2\pi^2)$。用上面的对中心一致的计数，$O(Tr+T(\log T)^{-2})$ 和舍去的 $O(\sqrt T\log T)$ 都是 $o(N(T)\varepsilon(T))$。令 $\tau\downarrow0$，按重数计的近极小零点数除以 $N(T)\varepsilon(T)$，其下极限至少为 $1/(1400\pi^2)$。全域极小角的分类及匹配的计数上界仍待确定。

**弱极点增益下的局部计数（`ARGUED`）。** 固定[第 7 章两盲盒的三缺站布局](ch07-chiral-three-generations.md#sec-ch07-spectral-gap)，一次只取其中一个闭盒 $D$。以 $B$ 记十五个普通站的读出矩阵，$p$ 记极点行，两者都作用在五荷的十五维轻态空间上。设 $m_\eta(\theta,\delta)$ 是堆叠 $B$ 与 $\eta p$ 后的最小奇异值，$m_D(\eta)=\min_{\theta\in D}m_\eta(\theta,0)$。零亏额盲角记为 $\theta_0$，在此处取 $B$ 的单位左右零向量 $u,v$，并令 $c=|pv|>0$、$Jh=u^*D_\theta B[h]v$。角位移 $h$ 以物理弧度计，$\mathbb C$ 以实部和虚部作坐标。简单盲点的行列式雅可比可逆，故 $J$ 是可逆实线性映射。固定 $\kappa>0$，使同一次计数中的增益满足 $\eta=\eta(T)\to0$ 与 $\eta^4\log T\to\infty$。在 $0<\gamma\le T$ 中，只计实际相位落入 $D$ 且 $|m_\eta(\theta(\gamma),\delta(\gamma))-m_D(\eta)|\le\kappa\eta^7$ 的零点，按重数得

$$
N(T)\eta^8\left(\frac{\kappa c}{2\pi|\det_{\mathbb R}J|}+o(1)\right).
$$

令 $t=\eta^2$，$\lambda=m_\eta^2$。共同谱隙给出局部解析的轻带标架，秩十四使 $\lambda$ 在 $(\theta_0,0,0)$ 处为简单本征值。以 $v$ 和 $v^\perp$ 分块，在 $t=\delta=0$ 时对 $B^*B-\lambda I$ 消去 $v^\perp$。低阶项中消掉的正是 $D_\theta B[h]v$ 在 $\operatorname{ran}B$ 上的分量，留下 $\lambda(\theta_0+h,0,0)=|Jh|^2+O(\|h\|^3)$。$\lambda$ 在盲角处对 $t$ 的导数为 $c^2$。[《OMEGA 数学》第 12 章的舒尔补极小值定理](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)

角度 Hessian 为 $2J^\mathsf TJ$，故驻点方程给出解析的自由极小角 $\theta_f(t)=\theta_0+O(t)$。取盲点周围一个闭包位于盒内的固定小开球，使角度 Hessian 在球内对小增益保持正定。闭盒去掉该球后，余下部分紧且无盲点，零增益读数由连续性在其上有统一正下界。加入极点行不会降低这一下界，而盲角处用 $v$ 试读至多为 $\eta c$。因此充分小的增益下，全盒极小值就在球内唯一的驻点，且 $m_D(\eta)=\eta(c+O(t))$。在它附近，平方读数的增量等于 $|J(\theta-\theta_f)|^2$ 加上 $O((t+\|\theta-\theta_f\|)\|\theta-\theta_f\|^2)$。舍去 $\gamma<\sqrt T$ 后，亏额是 $O(T^{-1})=o(\eta^8)$。这一量级也控制平方读数的变化，因为平方读数矩阵在亏额方向上有统一导数界，最低本征值的变化至多为矩阵范数的变化。振幅容差对应的平方读数上限与 $m_D(\eta)^2$ 相差 $(2\kappa c+o(1))\eta^8$。振幅容差的下限自动满足，因为零亏额平方读数至少为盒内极小值，实际亏额造成的下降只有 $o(\eta^8)$。

正定性先把所有合格的相位限制在 $\theta_f+O(\eta^4)$。将偏移除以 $\eta^4$，合格窗就夹在 $|Jh|^2\le 2\kappa c-\epsilon$ 与 $|Jh|^2\le 2\kappa c+\epsilon$ 之间，任取固定 $0<\epsilon<2\kappa c$。对每个固定的内外方格逼近，用上文对平移一致的正方形计数逐格求和。方格边长是固定倍数的 $\eta^4$，故总误差为 $o(N(T)\eta^8)$。内方格可略微收缩，使计数不重叠。细化方格并令 $\epsilon\downarrow0$ 后，椭圆的弧度面积为 $2\pi\kappa c/|\det_{\mathbb R}J|$，再除以环面面积 $(2\pi)^2$。舍去的零点至多有 $O(\sqrt T\log T)=o(N(T)\eta^8)$。这给出各闭盒自己的渐近率。仍待分类的包括盒外盲点，以及在所有布局中取最小值时可能出现的角。

**旋转椭圆窗（手工推导）。** `ARGUED` 简单盲点的线性化选出两个主轴，方向随布局而变。以弧度计，设闭椭圆 $E$ 的半轴满足 $r/2\le s\le r\le r_0$，其中 $r_0$ 固定且充分小。取 $h=2\pi/n$，并令 $s\ge C/L$，其中固定的 $C$ 足够大，使 $h\le s/2$。沿周长至多 $2\pi r$ 的椭圆边界每隔至多 $h/2$ 标一点。边界的 $h$ 邻域可由 $O(r/h)$ 个半径 $2h$ 的球覆盖。每个球又可由固定个半径 $h/2$ 的球覆盖。在每个小球的球心处放置一个边界经过该点、半径为 $2h$ 的辅助圆盘，则该小球落在辅助圆盘的 $h$ 宽边界管中。环面投影保留这一覆盖。把指标不等式与同一非负慢核卷积，椭圆边界权就逐点受这些圆盘边界权之和控制。每个圆盘权的均值为 $O(h^2)$，故上面的加权尾界相加只损失 $O((r/h)h^2)=O(rh)$ 的总质量。

快核夹逼及复移二阶导数估计仍用固定坐标轴上的核：从一点跨越椭圆边界至少要走到最近边界点，而该边界点周围半径 $h/2$ 的球在边界管内。这两个距离性质对旋转一致。代入上述逐模 Landau 估计与圆盘加权尾界，先吸收边界权的内带误差，再夹逼闭窗，得到

$$
\#\{0<\gamma\le T:2\pi b\gamma\bmod 2\pi\in E\} =N(T)\frac{rs}{4\pi}+O(Tr).
$$

这里相位按两坐标分别取模，计数按重数，误差常数对中心、方向及允许的半轴一致。夹逼均值的误差为 $O(N(T)rh)$，回到实轴的误差为 $O(TLrh+TL^{-2})$。相对误差为 $O(1/(sL))$，因此在固定倍数 $s=C/L$ 处，此界只控制有限的相对误差。

### 由截断频率反演钟速分布 {#sec-ou-cutoff-rate-inversion}

沿用[短时延泊松读数](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)的制备。在高度截断 $H$ 与时延 $t$ 满足 $H|t|\to\lambda>0$ 的尺度上，令 $K(x)=(2/\pi)\int_0^x(1-\cos y)y^{-2}\,dy$。速率 $U$ 有界、为正、均值为一，且与所抽的零点纵坐标独立。

`ARGUED` 扫描截止频带能否反推出钟的速率分布？记上式的归一化主系数为 $C(\lambda)=\mathbb E[UK(\lambda U)]$。对积分上限求导得到

$$
\mathbb E\cos(\lambda U)=1-\frac{\pi}{2}\lambda^2 C'(\lambda).
$$

因此在任一开区间上精确测得整条系数曲线，即可唯一确定上述有界正速率的分布。速率有界使余弦变换为整函数，其所有偶阶矩从原点的导数得到。紧区间上的矩唯一确定 $U^2$ 的分布，取正平方根即给出 $U$。这里用到极限系数曲线的精确值。

若只测 $m$ 个指定的正截止参数，则总能构造两种不同的均值为 $1$ 的正速率律使读数全相同。以 $1$ 为中心对称地等距选取 $m+3$ 个不同正速率 $v_j$，先均匀赋权。以 $1,v_j$ 及各 $v_jK(\lambda_i v_j)$ 为行的矩阵至多有 $m+2$ 秩。沿其任一非零零向量作足够小的正负权重扰动，所有概率仍为正，且所有指定读数均保持。

`CERT` 例如取 $v=(1/2,3/4,5/4,3/2)$ 并在 $\lambda=\pi/2$ 标定。对上述三行矩阵，用从 $0$ 起算的列号 $j$，将删去第 $j$ 列后的行列式乘 $(-1)^j$ 得 $w_j$。两种分布的权重取 $1/4\pm w_j/(4\sum_k|w_k|)$。在 $\lambda=\pi$ 处，正号分布的系数比负号分布高 $0.00465$ 至 $0.00466$。

### 从两个距离原点恢复有向时钟 {#ou-appc-folded-clock-origins}

当仪器把时钟增量的符号擦去，在另一原点重测能否补回方向？设 $x\in[-S,S]$，用 $D_c\mu$ 表示记录 $|x-c|$ 所得的概率律。对每个原点，可以先用开窗心区间上的精确素数热迹恢复该距离律。在原点 $0$ 和 $a>0$ 各测一次，令 $N=\lceil S/a\rceil$。对于两种制备的概率差 $\kappa$，有
$$
\|\kappa\|_{\rm TV}\le (N-1)\|D_0\kappa\|_{\rm TV}+N\|D_a\kappa\|_{\rm TV}.
$$
两项的系数分别最佳。若两档各自允许误差 $\eta$，方向恢复的最坏增益便是 $2N-1$。例如 $S=1/32,\ a=1/256$ 时增益为 15；若原点可以移到 $a\ge S$，第一次在此读数就保留全部方向信息。

把每个距离等权送回原点两侧，得到 $(I+R_c)\kappa/2$，其中 $R_c$ 为关于 $c$ 的反射。含 $N$ 个 $R_a$ 和 $N-1$ 个 $R_0$ 的交错反射词等于 $R_{Na}$。原支撑与其末次反射至多共享一个不动点，故 $\|(I+R_{Na})\kappa\|_{\rm TV}=2\|\kappa\|_{\rm TV}$。对交错词逐项展开，即得上界。下界可用间距 $2a$ 的原子链及其反号镜像达到：一个原点把整条链消去，另一原点只能看见链端。此增益描述已恢复距离律以后分辨方向的误差。[反射链、锐界与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7286702320)

若把误差按搬运概率质量所需的距离计量，令 $E_c=W_1(D_c\mu,D_c\nu)$，恢复有符号时长的界仍是 $W_1(\mu,\nu)\le(N-1)E_0+NE_a$，两个系数分别最佳。一维 $W_1$ 等于两条累积分布曲线之间的面积。原支撑与最终反射的支撑内部不相交，每个累积分布差在自己的区间外为零，故两块面积相加。要看等号，把锐例中每个有符号原子替换为以它为中心的相同窄对称二阶差分。每团的输运代价正比于原质量的绝对值，折叠后镜像团仍成对抵消。

这个界也说明原始频率读数的精度怎样传到时钟。设两档都能连续测量固定频带 $[-T,T]$（$T>0$）上的余弦期望，且可同时测量固定有界窗心区间的高斯素数热迹。固定弧长、原点、频带和窗参数，令 $A=\log(1/\epsilon)$。当所有读数之差均不超过 $\epsilon$ 且 $\epsilon\to0$ 时，原时钟律最大的可能输运距离与 $(\log A)/A$ 同阶。上界来自两档距离律各自的反演与上述不等式。在避开两原点的一小段内，两个绝对距离都只是平移或反射，交错二项点质量构成的例子因而能在两档同时达到这个误差阶。[输运界与频带算例](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7286774030)

若原点能靠得任意近，标定间距与辨认方向的精度会分开。设 $0,+b,-b$ 三档都有标签，$0<b<S$ 未知。比较两种制备时，每档完整距离律的 $W_1$ 误差至多为 $\epsilon$。由三档距离的二阶矩相加减可求 $b^2$。当 $\epsilon\to0$，间距的最大歧义为 $(2+o(1))\sqrt{S\epsilon}$。有符号时钟却可相距整个区间的直径 $2S$：取两种确定增量 $+S,-S$ 以及共同的 $b<\epsilon/2$，两侧读数各只差 $2b$。这说明要把直路与折路的近似同读转成方向上的误差界，实验还须给出原点间距的正下界。[平方根系数的锐例与方向反例](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7287161695)

## C.4 第一频带矩形界的锐性

<a id="sec-ou-appc-first-band-rectangle"></a>
<a id="sec-ou-appc-first-band-samples"></a>

[锐性证明](appendix-c-band-stability-and-flux.md#sec-ou-appc-first-band-rectangle-details)给出第一频带的矩形计算，并求出[等权样本的锐命中数](appendix-c-band-stability-and-flux.md#sec-ou-appc-first-band-samples-details)。

## C.5 十九零点窗的读数阈值与切换 {#sec-ou-appc-harmonic-switches}

[阅读十九零点窗的阈值推导](appendix-c-band-stability-and-flux.md#sec-ou-appc-harmonic-switches-details)。
