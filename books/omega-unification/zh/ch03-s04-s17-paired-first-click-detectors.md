# G.2.1 双探测器的增益比与首次点击

由冻结的临界线定理 [@thm-ou-ch03-imported-rh]，每个非平凡零点可写成 $1/2+ig$，其中 $g\in\mathbb R$。`MODEL` 对 Hopf 相位为 $J$ 的路程取延迟 $\tau=2\lambda|\sin(J/2)|$。两台探测器的正增益 $u,v$ 满足 $u^2+v^2=1$，每对试验共享同一带符号零点纵坐标 $g$。初始纵坐标取自以零为中心的全谱泊松制备 $\mu_a(g)\propto(a^2+g^2)^{-1}$，按重数计。每对试验后独立地以概率 $r=\rho\tau^2$ 决定是否重抽，其中 $a,\rho>0$ 固定，时延须满足 $0\le r\le1$。决定重抽时，从 $\mu_a$ 抽取新值，与所有重抽决定及此前各次抽样独立。其余时候保留原值。给定整条纵坐标路径，所有探测结果相互独立，包括同一对中的两次探测和不同对之间的探测。在纵坐标 $g$ 处，两台探测器的点击概率分别为 $\sin^2(u\tau g/2)$ 与 $\sin^2(v\tau g/2)$，故一对均未点击的概率是 $q_g=\cos^2(u\tau g/2)\cos^2(v\tau g/2)$。记 $S_N$ 为前 $N$ 对试验均无点击的概率。 $\tau=0$ 时每对均无点击。$r=1$ 时，有 $S_N=(\mathbb E_{\mu_a}q_g)^N$。 [单探测器规律与对数观测时长](#ou-single-detector-survival-estimates)

## G.2.1.1 哪些衰减速率可以出现？ {#ou-paired-gain-rates}

`ARGUED` 固定任一纵坐标，缩放后的点击概率 $d_g^\tau=(1-q_g)/\tau^2$ 趋于 $d_g=g^2/4$。因而各增益比有相同的连续极限速率 $\kappa$，由 $\rho\mathbb E_{\mu_a}[(\rho-\kappa+d_g)^{-1}]=1$ 和 $\rho-\kappa>-\min d_g$ 确定。 取 $\tau\downarrow0$，同时令 $N\tau^2/\log(1/\tau)\to c\in(0,\infty)$。置 $\alpha=v/u$，并记 $F(b)=\min(\kappa,\rho+b/c)$。对正有理 $\alpha$，速率 $-\log S_N/(N\tau^2)$ 趋于 $F(2)$。若 $\alpha$ 无理，令 $\nu$ 为其无理性指数，即使 $|\alpha-p/q|<q^{-w}$ 有无穷多既约有理解的 $w$ 的上确界。全部子列极限填满闭区间

$$
\left[F\!\left(2+\frac{2}{\nu-1}\right),F(4)\right],
\qquad \frac1{\infty-1}=0 .
$$

取 $a=1/2,\rho=1,c=1/10$，单探测器的 Arb 标定（`CERT`）给出 $\kappa\approx50.73048101073114>50$。此时等增益给出 $21$，增益比 $\sqrt2$ 给出 $41$，而刘维尔增益比可在不同子列上达到 $[21,41]$ 中的每个速率。对 $\sqrt2$，由 $|p^2-2q^2|\ge1$ 与狄利克雷逼近得 $\nu=2$。[速率标定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297358749)

`CERT` 两个算例均取 $\tau=1/16$，考察中心 $2\pi k/(u\tau)$ 上方的首个零点。增益比为一、$k=1$ 时，Arb 在中心及区间 $(143.1118458076,143.1118458077)$ 的左端给出的计数均为 $49$，右端为 $50$。增益比为 $\sqrt2$、$k=70$ 时，在中心及区间 $(12189.4980653378,12189.4980653379)$ 的左端给出的计数均为 $12{,}747$，右端为 $12{,}748$。计数按重数累加，故各区间内恰有一个单重零点，且为相应中心上方的首个零点。

对第一个区间中的任意 $g$，区间运算给出 $0.2206289<d_g^\tau<0.2206290$。对第二个区间中的任意 $g$，得到 $0.0524147<d_g^\tau<0.0524148$。[编号零点计数与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297482829)

## G.2.1.2 同时返回的计数

置 $L=\log(1/\tau)$，令 $Q(x)=\min\{k\ge1:\|k\alpha\|\le x\}$，其中 $\|x\|$ 表示 $x$ 到最近整数的距离。固定 $D>0$。若 $|u\tau g|>\pi$ 且 $d_g^\tau\le D$，两个正弦的平方均不超过 $1-q_g$。因此该高度与某个 $2\pi k/(u\tau)$ 的距离一致有界，其中 $k\ne0$ 且 $\|k\alpha\|\le C_D\tau$。第一个正编号至少为 $M=Q(2C_D\tau)$，不同正编号也至少相距 $M$。黎曼–冯·曼戈尔特公式给出每带至多有 $O_D(\log(2+|k|/\tau))$ 个零点，每个的质量为 $O(\tau^2/k^2)$。狄利克雷逼近给出 $M=O_D(1/\tau)$。利用编号间距求和，这些例外高度的总质量满足 $\delta_D\ll_D\tau^2L/M^2$。

为求下界，固定 $\epsilon>0$，取 $k=Q(b\tau)$，其中常数 $b>0$ 充分小。在 $2\pi k/(u\tau)$ 附近选一个充分窄而宽度固定为正的区间，可使两个正弦的绝对值均不超过 $\tau\sqrt{\epsilon/2}$，故 $d_g^\tau\le\epsilon$。冻结的临界线定理 [@thm-ou-ch03-imported-rh] 提供文献估计 $S(T)=O(\log T/\log\log T)$ 所需的 RH 条件。将这一余项界代入黎曼–冯·曼戈尔特公式，固定宽度区间的计数便由主项支配。该区间的零点数按重数计至少为 $\log(k/\tau)$ 的一个正常数倍，故其制备质量至少为 $\tau^2 L/k^2$ 的一个正常数倍。[E. Carneiro、V. Chandee 与 M. B. Milinovich，*Bounding $S(t)$ and $S_1(t)$ on the Riemann hypothesis*（2013），$S(t)$ 的上界](https://doi.org/10.1007/s00208-012-0876-z) · [作者预印本的定理 2](https://arxiv.org/pdf/1309.1526#page=2)

## G.2.1.3 由返回带得到生存指数

给定纵坐标路径 $(g_j)_{j=1}^N$，各对均无点击的条件概率为 $\prod_{j=1}^N q_{g_j}$。 假定每个固定 $h>0$ 都有 $\log Q(h\tau)/L\to s$。从下界所用的带中抽取初态，并在整个过程中保留同一高度，其极限指数代价至多为 $(2+2s)/c+\rho+\epsilon$。令 $\epsilon\downarrow0$。和单探测器情形一样，先将所有抽样限制在有限高度集，再穷尽零点谱，可得另一个上界 $\kappa$。反向不等式使用 $L^2(\mu_a)$ 上的单步算子 $T=(1-r)\operatorname{diag}(q_g)+r|\sqrt q\rangle\langle\sqrt q|$。若 $\kappa>\rho$，取 $\rho<h_0<\kappa$ 和 $D>h_0-\rho$。在主带 $|u\tau g|\le\pi$ 内，若 $d_g^\tau\le D$，则第一台探测器的正弦界 $d_g^\tau\ge u^2g^2/\pi^2$ 给出 $|g|\le\pi\sqrt D/u$。因此在例外集之外 $d_g^\tau\ge\min(D,\min d_g-o(1))$。对秩一方程用支配收敛，压缩算子的范数至多为 $1-h_0\tau^2$。例外块的范数至多为 $1-r+r\delta_D$，非对角块至多为 $r\sqrt{\delta_D}$。按单探测器的两子空间估计，对 $t=(N-1)\tau^2$ 有

$$
S_N\ll e^{-h_0t}+\delta_D e^{-(\rho-O(\delta_D))t}.
$$

让 $h_0\uparrow\kappa$ 即得所需的指数下界。若 $\kappa\le\rho$，用全空间秩一方程检验低于 $\kappa$ 的任一正速率即可。所得速率为 $F(2+2s)$。若返回尺度随序列改变，两条质量不等式仍可分别用于限制所有子列极限。

## G.2.1.4 连分数与速率闭区间

对有理增益比，$Q$ 最终等于其既约分母。对无理增益比，记连分数收敛分母为 $q_n$，置 $s_0=1/(\nu-1)$。对充分大的 $n$，最佳逼近给出 $(q_n+q_{n+1})^{-1}<\|q_n\alpha\|<q_{n+1}^{-1}$ 和 $\min_{1\le j<q_n}\|j\alpha\|=\|q_{n-1}\alpha\|$。在相邻收敛分母间使用这些界，并用收敛分数逼近无理性指数，即得 $s_0=\liminf\log q_n/\log q_{n+1}$。对每个固定 $h>0$，指数的定义与狄利克雷逼近给出 $s_0-o(1)\le\log Q(h\tau)/L\le1+o(1)$，故各子列极限都落在所述区间内。

取 $\tau=e^{-\sqrt{\log q_n}}/q_n$。其任一固定倍数最终都小于 $\|q_{n-1}\alpha\|$，结合全尺度上界即可达到端点 $s=1$。对 $s_0<s<1$，取一条满足 $\log q_n/\log q_{n+1}<s-\eta$ 的子列，其中 $\eta>0$。取 $\tau=q_n^{-1/s}$，则任一固定倍数最终都位于 $\|q_n\alpha\|$ 与 $\|q_{n-1}\alpha\|$ 之间，从而 $Q(h\tau)=q_n$，指数趋于 $F(2+2s)$。用对角子列可达下端点。若 $s_0=1$，两界已经一致。[完整返回尺度证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297482829)

`ARGUED` 对满足 $\sum_j u_j^2=1$ 的 $K\ge2$ 个正增益，固定高度的速率仍为 $d_g=g^2/4$。令 $\alpha=(u_2/u_1,\ldots,u_K/u_1)$、$Q_K(x)=\min\{k\ge1:\max_{j\ge2}\|k\alpha_j\|\le x\}$。返回带质量的上下界分别由 $\tau^2\log(1/\tau)/Q_K(h\tau)^2$ 控制，每个估计可取各自的固定正常数 $h$。在观测时长满足 $N\tau^2/\log(1/\tau)\to c\in(0,\infty)$ 时，令 $F(v)=\min(\kappa,\rho+v/c)$。若 $\omega,\hat\omega$ 分别是普通与一致同时逼近指数，则衰减速率的子列极限恰为 $[F(2+2/\omega),F(2+2/\hat\omega)]$。端点子列和 $\log Q_K(h\tau)/\log(1/\tau)$ 向下经过中间值的子列，都可对每个固定 $h>0$ 同时选取。坏逼近增益组给出唯一速率 $F(2K)$，在 $2K\ge c(\kappa-\rho)$ 时等于 $\kappa$。

## 重复试次中的小相位辨识 {#ou-native-phase-trials-details}

`MODEL` 要将缩小的非零霍普夫相位与直达原路返回区分开，所需的实验记录数依赖于何时抽取纵标。对每次制备的路线相位 $J$，记 $\tau=2\lambda|\sin(J/2)|$，规定一个二元探测器在纵标 $g$ 下以条件概率 $p_g(\tau)=\sin^2(g\tau/2)$ 点击。直达原路返回时点击概率为零。在另一路径下以第一次点击作为检出，预先指定漏检概率 $0<\varepsilon<1$。

谱律 $\mu$ 由有限个中心 $u_j\in\mathbb R$ 的泊松制备混合而成。先以概率 $p_j\ge0$（$\sum_jp_j=1$）选中心，再以权重 $a_{\mathrm P}/[Z_j(a_{\mathrm P}^2+(u_j-g)^2)]$ 抽取零点纵标 $g$。这里各中心共用宽度 $a_{\mathrm P}>0$，归一化因子 $Z_j=\sum_g a_{\mathrm P}/[a_{\mathrm P}^2+(u_j-g)^2]$ 遍历完整带符号谱并按重数求和，抽样也按重数计。所有制备参数在 $\tau\downarrow0$ 时保持固定。篇首以零为中心的谱律 $\mu_a$ 对应 $u_1=0$、$p_1=1$、$a_{\mathrm P}=a$。

对 $\Gamma\sim\mu$，记特征函数 $\Phi_\mu(t)=\mathbb E_\mu e^{it\Gamma}$，并置 $A_{\mathrm P}=\sum_j p_j a_{\mathrm P}/Z_j>0$。当 $t\to0$ 时，$1-\Re\Phi_\mu(t)\sim(A_{\mathrm P}/2)|t|\log(1/|t|)$。[完整带符号泊松制备与短延迟尖点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

在每种方案中，记 $N_\varepsilon$ 为使漏检概率不超过 $\varepsilon$ 的最少记录数。若每条记录都从 $\mu$ 独立重抽纵标，并独立进行探测试次，则单次平均点击概率为 $\mathbb E_\mu p_\Gamma(\tau)=[1-\Re\Phi_\mu(\tau)]/2\sim(A_{\mathrm P}/4)\tau\log(1/\tau)$。漏检概率是单次未点击概率的 $N$ 次幂，因此 $N_\varepsilon\sim4\log(1/\varepsilon)/(A_{\mathrm P}\tau\log(1/\tau))$。

若整次实验共用一个纵标 $\Gamma\sim\mu$，则各次探测**给定该纵标后条件独立**。当 $\tau\downarrow0$ 且 $N\tau^2\to c>0$ 时，由有界收敛定理，漏检概率 $\mathbb E_\mu[(1-p_\Gamma(\tau))^N]$ 趋于 $\mathbb E_\mu e^{-c\Gamma^2/4}$。由于 $\mu(\{0\})=0$，这个极限随 $c$ 从 $0$ 增至无穷而连续地由 $1$ 严格降至 $0$。令 $c_\varepsilon$ 为 $\mathbb E_\mu e^{-c_\varepsilon\Gamma^2/4}=\varepsilon$ 的唯一解。漏检概率随 $N$ 单调不增，故取 $c_\varepsilon$ 两侧的常数夹逼可得 $N_\varepsilon\sim c_\varepsilon/\tau^2$。

沿用上文完整带符号泊松谱律 $\mu$，在同一 $\tau$ 下做两次探测。设仪器能根据第一次的纵标 $g$，以概率 $w(g)$ 从 $2w\,d\mu$ 独立重抽第二次的纵标，否则保留 $g$。给定两个纵标后，探测试次条件独立。取 $B>0$ 使 $\rho=\mu(|g|>B)<1/4$。令 $w_0$ 在 $|g|\le B$ 时等于 $1/[2(1-\rho)]$，在谱尾等于零，再比较 $w_0$、常数 $1/2$ 和 $1-w_0$。三种方案的平均重抽概率都是 $1/2$，每条记录的边缘谱律都是 $\mu$。记单次点击率为 $m$，上文共用纵标时两次均点击的概率为 $M$，并置 $V=M-m^2$。若校准所得的 $m,V$ 满足 $8m^2+B^4\tau^4/16<V$，则以 $P_{00}$ 表示两次均未点击的概率，归一化漏检降幅 $(1-2m+M-P_{00})/V$ 在三种方案中分别落在 $[0,1/8)$、$\{1/2\}$ 和 $(7/8,1]$。

记 $p=p_g(\tau)$、$\nu_w=2w\mu$。在重抽分支上，两次的点击率是从 $\nu_w$ 独立抽得的 $p$ 值。与保留首个纵标相比，两次均点击的概率降低了 $\tfrac12\operatorname{Var}_{\nu_w}(p)$。由于两次的边缘分布固定，两次均漏检的概率也降低同样的量。将降幅除以 $V$ 得 $R_w$，于是 $R_{1/2}=1/2$。在中心带有 $0\le p\le B^2\tau^2/4$，方差至多为极差平方的四分之一，故 $R_{w_0}\le B^4\tau^4/(128V)$。$\nu_{w_0}$ 与 $\nu_{1-w_0}$ 的等权混合是 $\mu$。记 $m_0=\mathbb E_{\nu_{w_0}}p$，由全方差公式得 $1-R_{1-w_0}=R_{w_0}+(m_0-m)^2/V$。两组均值皆非负且和为 $2m$，因此 $|m_0-m|\le m$。校准条件保证 $B^4\tau^4/(128V)+m^2/V$ 严格小于 $1/8$，即得两端的严格界。

对于满足 $\tau\sim\lambda(1+\sqrt5)a^2/4$ 的两门相位，上述两种记录数的量级分别为 $1/[a^2\log(1/a)]$ 与 $a^{-4}$。两种方案使用相同的单次谱律，以及上述无背景点击的理想二元探测器，并把几何相位作为额外的时钟输入。这里 $a\downarrow0$ 指几何弧腿的角度趋于零。[两门路线的相位校准](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-phase) · [泊松时钟的短延迟系数](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

### 首次点击与观测时长 {#ou-first-click-refreshed-zero-details}

在单探测器模型中，试验之间重抽纵坐标的概率与时延的平方成正比。[单探测器的重抽规则与生存概率估计](ch03-s04-s17-paired-first-click-detectors.md#ou-single-detector-survival-estimates)

<a id="ou-first-click-log-horizon-details"></a>观测时长达到对数尺度时，高处零点可能改变首次点击的速率。[单探测器的对数时长推导](ch03-s04-s17-paired-first-click-detectors.md#ou-single-detector-logarithmic-horizon) · [同一路程上两个不同增益的探测器](ch03-s04-s17-paired-first-click-detectors.md#ou-paired-gain-rates) · [回到恒速计时与平行输运实验。](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

### 整批共用一个纵标时的双方位配对点击 {#ou-shared-ordinate-two-bearing-clicks}

**模型与手工推导（`MODEL / ARGUED`）。** 在虚四元数的单位球面上，从 $n=(0,0,1)$ 到 $v=(12/25,3/5,16/25)$，可走直达短弧 $D$，也可经 $u=(3/5,0,4/5)$ 作直角折路 $B$。取终点 $v$ 和末段切向张成的平面 $W$ 为记忆平面。标称方位 $n,u$ 各自在 $W^\perp$ 上的平方投影，直达时为 $(0,9/41)$，折路时为 $(9/25,0)$。

由 [@thm-ou-ch03-imported-rh] 取非平凡零点的正纵标 $\gamma$，令 $X=\gamma^2$，按 $m_x/(Cx)$ 给 $X=x$ 赋权，$m_x$ 是解析重数，$C=\sum_xm_x/x$。给定 $X$，移位量为 $s$ 的一次试验以 $s/(X+s)$ 的概率点击，探测噪声条件独立。预备记录使用精确的总体概率，各组内共用一次 $X$。正式标定批次独立于预备记录另抽一个 $X$，全批保留这一高度。

预备记录含共同端点以及带方位标签的两组四快门计数律。在方位 $j=n,u$，两只快门用系数 $1+199\|P_{W^\perp}q_j\|^2$，另两只用 $17/2$。单位探针 $q_j$ 到 $j$ 的弦距至多为 $1/20$。系数乘以各快门自身的增益和 $32a_j$ 得移位量，曝光量 $a_j$ 与增益都在 $[1/2,2]$。预备记录还保留两台带标签探测器互换方位前后的成对分布。其移位量为已记录的指令乘以 $a_j$ 与该机增益，每台的对数增益在两种布局间最多变化 $\tfrac12\log(13/4)$。正式批次以已知相对增益标定两方位，指令 $c$ 在方位 $j$ 给出移位量 $ca_j$，沿用预备记录的曝光量。

四快门的总体计数律确定四个移位量的无序多重集。对 $\prod_i(z+s_i)=\sum_{k=0}^4d_kz^k$，给定 $X$ 恰有 $k$ 次未点击的概率为 $d_kX^k/\sum_\ell d_\ell X^\ell$。取总体平均，这个概率向量是关于 $(\log d_k)_k$ 的期望对数配分函数的梯度。其 Hessian 是期望类别协方差，在非常数方向上为正。由最高次项系数为一，计数律便唯一确定多项式。弦距界给出最大偏角的余弦 $799/800$、正弦 $\sqrt{1599}/800$。因此，标称方位在记忆平面内时，路线快门经增益调整后的系数不超过 $Q=2(1+199\cdot1599/640000)$。折路在 $n$ 处的路线系数至少为 $A_n=\tfrac12[1+199((3/5)(799/800)-(4/5)(\sqrt{1599}/800))^2]$。若两路同拟合一份预备记录，在 $n$ 比较最大移位量得 $a_{D,n}\ge(A_n/17)a_{B,n}$。直达在 $u$ 处的路线系数大于 $17/4$，在那里比较最小移位量得 $a_{B,u}\ge Sa_{D,u}$，其中 $S=(17/4)/Q$。两界相乘给出 $(a_{D,n}/a_{D,u})/(a_{B,n}/a_{B,u})>5/2$。

**单方位的共同记录。** 记最小的两个平方纵标为 $x_1,x_2$，$\rho=x_2/x_1$。曝光对可分别取 $(\rho/2,1/2)$ 和 $(1/2,S/2)$。例如，置 $U_n=908/25$、$U_u=916/41$。在 $n$，两路各自调整增益后的路线、参考系数对为 $(2,U_n/\rho)$ 和 $(U_n,2\rho)$，在 $u$ 为 $(U_u,17/4)$ 和 $(Q,U_u/S)$，每个系数均用两次。折路在 $u$ 处把探针向记忆平面的法向偏至弦距上限，并取增益 $2$，从而得到 $Q$。其余用标称探针。在换位探测中，两路按 $n,u$ 取增益 $(\rho^{-1/2},S^{1/2})$ 和 $(\rho^{1/2},S^{-1/2})$。这使移位量逐方位匹配，所需对数增益变动为 $\tfrac12\log(\rho S)$，在给定界内。

若只在 $n$ 测量，直达弧在 $X=x_2$ 与折路在 $X=x_1$ 时均有 $X/a_n=2x_1$。例如指令 $200$ 给出同一点击概率 $100/(x_1+100)$。这两个分量的条件记录律对任意自适应指令也相同。两者的总体质量分别为 $1/(Cx_2)$、$1/(Cx_1)$，故两路误判率的最大值至少为 $1/[C(x_1+x_2)]$。**区间复算（`NUM`）。** 记 $M=\sum_xm_x/(x+1/4)$。由 $\xi$ 的归一化对数导数及其关于 $1/2$ 的对称性，$M=\xi'(1)/\xi(1)=1+(\gamma_{\rm E}-\log(4\pi))/2$，其中 $\gamma_{\rm E}$ 为欧拉常数。由 $C\le(1+1/(4x_1))M$ 和前两个纵标的区间得 $C<29/1250$，从而上述误判率超过 $6.7\%$。[前两个正纵标的区间](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [$\xi$ 的归一化预解式](lean:D5/S3/Zeros/Resolvent/XiNormalizedResolvent.xi_reading_normalized_resolvent_hasSum)

**双方位的条件读数。** 令 $n,u$ 各发一次相同的正指令。给定恰有一次点击，点击来自 $n$ 的概率为 $a_n/(a_n+a_u)$，因为两种单击结果的概率都有因子 $cX/[(X+ca_n)(X+ca_u)]$。记 $z=a_n/a_u\in[1/4,4]$。上述曝光比界使 $z_D\ge(5/2)z_B$，故概率差至少为 $f(5z_B/2)-f(z_B)$，其中 $f(z)=z/(1+z)$。此差的倒数在 $z_B\in[1/4,8/5]$ 上是凸函数，在两端同取最大值 $65/12$。用同一预备记录下两路可行概率之间的中点判读，即可把方向数据累积起来。

对任意固定正指令上限，用上限做 $N$ 对，给定 $X$ 后单击对的概率为 $\Theta(1/X)$，且这些单击的方向独立。二项集中给出条件误判率上界 $\exp(-c_1N/X)$，其中 $c_1>0$ 为常数。反过来，在上述可共用预备记录的两种拟合下，任何至多 $2N$ 次读数的自适应方案都有全程无点击的共同记录。给定随机种子，这条记录确定相同的指令与停止决定，其概率在两路均至少为 $\mathbb E\exp(-c_2N/X)$，其中 $c_2>0$ 只需依赖指令上限。最坏误判率至少是该共同质量的一半。用累积零点计数作分部求和，得 $\Pr(X>y)\sim(\log y)/(4\pi C\sqrt y)$，因此对固定 $c_0>0$，$\mathbb E\exp(-c_0N/X)$ 为 $\Theta(\log N/\sqrt N)$。这就是单批共用纵标的最优误判阶。计数定理提供全谱尾部，误判界来自这里指定的探测模型。[累积零点计数界](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [共同记录、误判界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7309556333)

## G.2.1.5 单探测器的生存概率估计 {#ou-single-detector-survival-estimates}

`MODEL` 沿用同一路程的时延 $\tau$，取宽度 $a>0$、以零为中心的全体带符号零点纵坐标的泊松制备 $\mu$，按重数计。初始纵坐标取自 $\mu$。每次试验后独立地以概率 $r=\rho\tau^2$ 决定是否重抽，其中 $\rho>0$ 且固定时延须满足 $0\le r\le1$。决定重抽时，从 $\mu$ 抽取新值，与所有重抽决定及此前各次抽样独立。其余时候保留原值。给定整条纵坐标路径，各次探测结果相互独立，在纵坐标 $g$ 处的点击概率为 $\sin^2(\tau g/2)$。设 $S_N(\tau)$ 为前 $N$ 次试验均无点击的概率。$\tau=0$ 时每次均无点击。$r=1$ 时，有 $S_N(\tau)=(\mathbb E_\mu q_g)^N$，其中 $q_g=\cos^2(\tau g/2)$。

`ARGUED` 记 $d_g=g^2/4$、$d_1=\min_g d_g$，在 $s>-d_1$ 上定义 $A(s)=\mathbb E[(s+d_g)^{-1}]$。方程 $\rho A(\rho-\kappa)=1$ 在 $d_1<\kappa<\rho+d_1$ 内有唯一根。在长度为 $N=\lfloor t/\tau^2\rfloor$ 的实验中，先令 $\tau$ 趋于零，再增大 $t$，极限无点击概率按指数 $\kappa$ 衰减。若先固定时延做任意长的实验，再缩短时延，按 $N\tau^2$ 折算的指数为 $\min(\rho,\kappa)$。两者相异恰好发生在 $\rho<1/A(0)$。取宽度 $a=1/2$，Arb 区间计算（`CERT`）给出的阈值舍入为 $155.47809110559218$。

素数端也可标定这一速率。由冻结的临界线定理 [@thm-ou-ch03-imported-rh] 将零点写成 $1/2+ig$，再用配对零点乘积可知，$Z(b)=\xi'(1/2+b)/\xi(1/2+b)$ 等于带符号谱上泊松核 $b/(b^2+g^2)$ 的总和。当 $s>0$ 且 $b=2\sqrt{s}$ 时，部分分式给出 $A(s)=4[1-aZ(b)/(bZ(a))]/(4s-a^2)$，在 $b=a$ 取连续值。当 $a=1/2$ 且 $s=9/16$ 时，$Z(3/2)$ 中的素数项是绝对收敛的 $-\sum_{m\ge2}\Lambda(m)/m^2$。`CERT` Arb 区间计算给出 $\rho=156.83245740282573$ 和 $\kappa=\rho-9/16$，数值按所列精度舍入。[证明、有限时长无点击概率界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296984808)

`ARGUED` 给定纵坐标路径 $(g_j)_{j=1}^N$，全程无点击的条件概率为 $\prod_{j=1}^N q_{g_j}$。在有界的折算时间内，刷新时刻趋于速率为 $\rho$ 的泊松过程。纵坐标固定、时长为 $u$ 的一段给无点击概率贡献因子 $e^{-ud_g}$。取平均得到作用于谱概率空间的算子 $H=\operatorname{diag}(d_g)+\rho(I-|1\rangle\langle1|)$。它的最低本征向量正比于 $(\rho+d_g-\kappa)^{-1}$，与常数初态的内积非零。固定时延时记 $q_g=\cos^2(\tau g/2)$，无点击的单步算子为 $T=(1-r)\operatorname{diag}(q_g)+r|\sqrt q\rangle\langle\sqrt q|$，且 $S_N=\langle\sqrt q,T^{N-1}\sqrt q\rangle_\mu$。由谱定理，$S_N^{1/N}$ 趋于正算子 $T$ 关于向量 $\sqrt q$ 的谱测度支撑的上确界。冻结的临界线定理 [@thm-ou-ch03-imported-rh] 给出零点 $1/2+ig$，故朗道和中的幂为 $x^{1/2+ig}=\sqrt{x}e^{ig\log x}$。它也提供[朗道相位和上界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)的显式 RH 参数。对每个固定非零频率，相位和为 $O(T)$，而高度 $T$ 以下的正纵坐标数为 $\asymp T\log T$。由韦尔判据，对任一固定非零时延和任意 $\eta>0$，都存在任意大的正纵坐标 $g$，其权重为正且 $q_g>1-\eta$。对 $0\le r<1$，全程没有刷新的事件因而给出每次试验的指数上界 $-\log(1-r)$。高于对角部分谱上端的谱点 $z$ 都是满足 $r\mathbb E[q_g/(z-(1-r)q_g)]=1$ 的本征值，其本征向量与 $\sqrt q$ 的内积非零。令 $z=1-k\tau^2$ 且 $k<\rho$，由有界收敛，左端趋于 $\rho A(\rho-k)$。若 $\kappa<\rho$，用两个小于 $\rho$ 的测试速率从两侧夹住 $\kappa$，即可得到折算衰减指数的极限 $\kappa$。若 $\kappa\ge\rho$，包括 $\rho=1/A(0)$ 时的等号情形，每个 $k<\rho$ 都有 $\rho A(\rho-k)<1$，故对充分小的 $\tau$，秩一方程排除了 $1-k\tau^2$ 以上的谱点。令 $k\uparrow\rho$，与全程不重抽给出的上界合用，得到极限 $\rho$。 [迭代极限证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7296984808)

### G.2.1.5.1 高处零点何时影响首次点击？ {#ou-single-detector-logarithmic-horizon}

冻结的临界线定理 [@thm-ou-ch03-imported-rh] 给出全体非平凡零点的表示 $1/2+ig$，其中 $g\in\mathbb R$。固定宽度返回带的零点下界所需的 RH 条件由该定理提供。`ARGUED` 沿用上面的制备和重抽规则，置 $t=N\tau^2$、$L=\log(1/\tau)$。对任一满足 $t/L\to c\in(0,\infty)$ 的序列 $\tau\downarrow0$，直到第 $N$ 次试验结束仍未点击的概率具有指数

$$
\lim\frac{-\log S_N(\tau)}{t}=\min\{\kappa,\rho+2/c\},\qquad \rho A(\rho-\kappa)=1 .
$$

若 $\kappa>\rho$，转折发生在 $c_*=2/(\kappa-\rho)$。时长满足 $c\le c_*$ 时得到第一种迭代极限的速率 $\kappa$。延长到 $c>c_*$ 时，速率降为 $\rho+2/c$，随 $c$ 增大而趋于另一种迭代极限的速率 $\rho$。若 $\kappa\le\rho$，这些观测时长都给出 $\kappa$。Arb 区间计算（`CERT`）给出 $a=1/2$、$\rho=1,50$ 时的临界比约为 $0.04021678,0.05351017$。例如固定 $\rho=1$，将 $c$ 从 $0.02$ 提高到 $0.10$，极限指数即从约 $50.73048$ 降为 $21$。这个比较采用同一套经标定的试验，只改变跟踪无点击状态的时长。 [临界比的区间计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297358749)

为证明这个极限，置 $d_g^\tau=(1-q_g)/\tau^2$。固定 $D>0$，例外集合 $B=\{|\tau g|>\pi,\ d_g^\tau\le D\}$ 落在非零整数 $j$ 对应的 $2\pi j/\tau$ 附近，距离一致有界。由黎曼–冯·曼戈尔特计数，各带内按重数计至多有 $O_D(\log(2+|j|/\tau))$ 个零点，每个零点的泊松权重为 $O_a(\tau^2/j^2)$。求和得 $\delta=\mu(B)=O_{a,D}(\tau^2L)$。反过来，固定 $\epsilon>0$，在带 $|g-2\pi/\tau|<\epsilon$ 内，零点计数的主项为 $\epsilon L$ 量级，超过 $O(L/\log L)$ 的余项。此处使用上述由冻结定理提供 RH 条件的文献估计 $S(T)=O(\log T/\log\log T)$。其中每个权重与 $\tau^2$ 同阶，故带内质量至少是 $\tau^2L$ 的一个正常数倍，且 $d_g^\tau\le\epsilon^2/4$。从带内出发并一直保留最初的零点，给出生存率下界，为 $\tau^2L(1-r)^{N-1}(1-\tau^2\epsilon^2/4)^N$ 的正常数倍。令 $\epsilon\downarrow0$，可知指数的上极限至多为 $\rho+2/c$。[Carneiro、Chandee 与 Milinovich，$S(t)$ 的上界](https://doi.org/10.1007/s00208-012-0876-z) · [作者预印本的定理 2](https://arxiv.org/pdf/1309.1526#page=2)

另一个生存率下界来自固定有限集 $F$。令其包含一个达到 $d_1=\min_g g^2/4$ 的纵坐标（即第一正纵坐标或其相反数），将单步算子压缩到 $F$，一旦离开该集合即计作损失。其最大本征值为 $1-\kappa_F\tau^2+o(\tau^2)$，其中 $\rho\mathbb E[\mathbf1_F/(\rho+d_g-\kappa_F)]=1$。对压缩算子 $T_F$，矩阵 $(I-T_F)/\tau^2$ 趋于相应的对角项减秩一项的生成元。其最低本征向量各分量均严格为正，正比于 $(\rho+d_g-\kappa_F)^{-1}$，与初态重叠的模平方因而有正下界。让有限集逐步扩张并穷尽所有高度，由标量方程得 $\kappa_F\downarrow\kappa$。所以指数的上极限也不超过 $\kappa$。

求反向界时，若 $\kappa>\rho$，取 $\rho<k<\kappa$ 和 $D>k-\rho$。由主带内的单调性，在 $G=B^c$ 上 $d_g^\tau$ 的下界为 $\min(D,d_1-o(1))>k-\rho$。在 $z=1-k\tau^2$ 处，压缩到 $G$ 的秩一方程左端由支配收敛趋于 $\rho A(\rho-k)<1$。故该压缩算子的范数至多为 $1-k\tau^2$。在 $B$ 上范数至多为 $1-r+r\delta$，两空间间耦合的范数至多为 $r\sqrt\delta$。每一步分别估计两个空间内的范数，得到 $S_N$ 的上界，为这三个元素组成的对称矩阵的 $(N-1)$ 次幂在向量 $(1,\sqrt\delta)$ 上的二次型。

两对角元之差至少为 $(k-\rho)\tau^2$。较大本征值至多为 $1-r+C\tau^2\delta$，其单位本征向量与该向量重叠的模平方为 $O(\delta)$。当 $\tau$ 充分小时，较小本征值为正且不超过 $1-k\tau^2$。故 $S_N\le C[e^{-k(N-1)\tau^2}+\delta e^{-(\rho-C\delta)(N-1)\tau^2}]$。代入 $\delta$ 的界，令 $k\uparrow\kappa$，便得到所述指数的下极限。若 $\kappa\le\rho$，则对每个 $0<k<\kappa$，整个对角谱的上端均低于 $1-k\tau^2$，且全空间的秩一方程左端趋于 $\rho A(\rho-k)<1$。此时同一范数界在全空间成立。[同时极限证明与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7297358749)

`ARGUED` 记 $M_j=\mathbb E[(\rho-\kappa+d_g)^{-j}]$。根方程给出 $\kappa'=1-1/(\rho^2M_2)\in(0,1)$ 和 $\kappa''=-2(M_1M_3-M_2^2)/(\rho^4M_2^3)<0$。记 $m_1$ 为最低损失 $d_1$ 处的质量，$B_0=\mathbb E[(d_g-d_1)^{-1};d_g>d_1]$ 为其上的限制期望。刷新速率趋于零时，$\kappa=d_1+(1-m_1)\rho-m_1B_0\rho^2+O(\rho^3)$。泊松制备的平均损失发散。用 $\xi$ 的对数导数可得 $\kappa(\rho)=a\sqrt{\rho}\log\rho/(8Z(a))-a\log\pi\sqrt{\rho}/(4Z(a))+O_a(\log^2\rho)$。
