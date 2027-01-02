# 固定正截边下的 Clairaut 联合尾与轴夹角公差

[J, (1)–(6)] 的冻结等角构造中，垂直轴联合尾恰在大小为 $o(t^{-2})$ 的角度包络上一致稳定，其中 $t$ 是逆范数阈值。这里，配准轴参数为 $c=\cos\theta$，垂直情形对应 $c=0$。我们对每个共同的配准参数 $c\in[-1,1]$ 证明一致的有限高度公式，完整保留第二个严格阈值与截边条件，包括随参数移动的抵消零点。在 $t^2c$ 有界时，其极限给出过渡系数以及最坏情形稳定性的充要判据。另一个尺度 $t|c|$ 决定第二个阈值是否可能达到。在这一尺度的边界上，用第二探针的主项近似替代精确值，可能使正的极限质量变为零。以冻结的经典 RH 为前提，当 $t=o(\log T)$ 时，该公式适用于实际零点高度采样。

全文中，$r>0$ 与 [J] 中的实际腰半径相同，
$$
 \lambda=\sqrt2,\qquad b=\log\lambda,\qquad 0<\sigma<b/3
 \tag{1}
$$
均固定，所有定义保留条件和阈值超越条件的不等式都取严格形式。一致公式与边界结论的证明也适用于 $0<\sigma<b/2$，而 (1) 中较小的范围用于保证垂直情形的比较系数为正。阈值 $t$ 与零点高度 $T$ 是不同变量。在每个高度，整个样本使用同一个 $c$。一致性允许随高度选择 $c$，但不允许为每个零点分别指定不同的 $c$。几何、有限探针族和校准精度可以依赖于高度。

## 精确事件与有限高度主公式

令 $x\in\mathbb R/\mathbb Z$、$z=|\cos\pi x|$、$y=-\log z$，约定 $-\log0=+\infty$，并令 $\alpha=\arccos z$。选取单位纯虚四元数轴 $u_1,u_2$，满足 $u_1\cdot u_2=c$，沿用 [J, (1)] 的提升与转动约定，
$$
 q_a=\cos\alpha+u_a\sin\alpha.
$$
四元数乘法精确给出
$$
 \operatorname{Re}(q_2q_1)=z^2-c(1-z^2),\qquad
 w_c(z)=\big|(1+c)z^2-c\big|,\qquad Y_c(z)=-\log w_c(z).
 \tag{2}
$$
因此，$c=0$ 给出 $Y=2y$，$c=1$ 给出同轴倍相位标量，$c=-1$ 给出 $w=1$。这一计算针对配准旋转。在固定角速度下改变 $c$ 时，两次等角转动的时长保持不变。

对 $y=(j-1)b+s$、$j\ge1$、$0<s<b$，沿用 [J, (2)] 中精确的逐点 Clairaut 逆范数，
$$
 f_j=r\lambda^{-j},\quad a_j=1+\frac{\lambda^j}{2r},\quad
 A(y)=A_j(s)=\sqrt{1+\frac{a_j^2}{e^{2s}-1}}.
 \tag{3}
$$
对 $t>1$，定义 $E_t(y)$ 在 $\sigma<s<b-\sigma$ 且 $A_j(s)>t$ 时为一，其余情形为零。特别地，$E_t(0)=E_t(+\infty)=0$，各带端点均被排除。置 $\Psi_t(w)=E_t(-\log w)$，其定义范围为 $0<w<1$，并置 $\Psi_t(w)=0$ 于 $(0,1)$ 以外。精确联合事件为
$$
 \mathcal E_{t,c}=\{x:E_t(y(x))\Psi_t(w_c(z(x)))=1\}.
 \tag{4}
$$
用 $J_c(t)$ 表示它在相位圆上的 Haar 概率。

我们使用下列函数，其中 $r,\sigma$ 均取上述固定值，
$$
 \begin{split}
 R(s)&=\mathbf1_{\{\sigma<s<b-\sigma\}},\\
 q(s)&=\frac1{2r\sqrt{e^{2s}-1}},\quad
 g(s)=\lambda e^{-s}q(s),\\
 G&=g(\sigma),\quad g_*=g(b-\sigma)>0,\quad U=2G+1,\\
 s_v(u)&=b\left\{\frac{v-\log u}{b}\right\}\quad(u>0),\\
 m_v(u)&=R(s_v(u))\mathbf1_{\{u<g(s_v(u))\}}.
 \end{split}
 \tag{5}
$$
在 $m_v$ 中，未被保留的取值在求 $g$ 之前即置为零。其支集包含于 $0<u<G$。当 $u<g_*$ 时，阈值因子自动为一。$u=0$ 处的值可置为零。定义保留精确第二探针的重标度量
$$
 \mathcal K_{t,c}(v)=\frac2\pi\int_0^U m_v(u)
 \Psi_t\!\left(\left|(1+c)\frac{u^2}{t^2}-c\right|\right)\,du.
 \tag{6}
$$
$t$ 在 $\Psi_t$ 中仍是原始阈值。特别地，(6) 不替换第二带指标、第二个严格阈值、截边条件或抵消零点。

::: {.theorem #thm-ou-clairaut-axis-finite-height title="倾斜轴下 Clairaut 尾的一致有限高度公式" status="written-proof" proof="pf-ou-clairaut-axis-finite-height" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4765"}
假设 [RH] 中的冻结经典 RH 前提成立，对 $0<\gamma\le T$ 按解析重数计数，并用总数 $N(T)$ 归一化。置
$$
 x_\gamma=\left\{\frac{\gamma\log2}{2\pi}\right\},\qquad
 J_{T,c}(t)=\frac1{N(T)}\sum_{0<\gamma\le T}
       \mathbf1_{\mathcal E_{t,c}}(x_\gamma).
$$
令 $L=\log T$、$K=\lfloor L/(4\log6)\rfloor$。对充分大的 $t,T$，当 $t\le K/4$ 时，对每个实数 $c\in[-1,1]$ 一致有
$$
 \begin{split}
 tJ_{T,c}(t)&=\mathcal K_{t,c}(\log t)
   +O_{r,\sigma}\!\left(
      \frac1t+\frac tK\log\frac{eK}{t}
       +\frac1L+K T^{-3/4}L\right),\\
 tJ_c(t)&=\mathcal K_{t,c}(\log t)+O_{r,\sigma}(t^{-1}).
 \end{split}
 \tag{7}
$$
归一化采样误差的尺度为
$(t/\log T)\log(e\log T/t)$。因此，$t\to\infty$、$t=o(\log T)$ 已足够，无须假设端点处不存在经验原子。

:::

::: {.proof #pf-ou-clairaut-axis-finite-height}
*Haar 重标度。* 对 $z=\lambda^{1-j}e^{-s}$，由 (3) 得
$$
 Az=\sqrt{z^2+\frac{(z+\lambda e^{-s}/(2r))^2}{e^{2s}-1}}.
$$
二维三角不等式给出
$$
 g(s)\le Az\le g(s)+C_\sigma z,\qquad
 C_\sigma=\sqrt{1+(e^{2\sigma}-1)^{-1}}.
 \tag{8}
$$
因此，精确第一事件满足 $z\le G/(t-C_\sigma)$，从而有 $u=tz<U$，只要 $t$ 充分大。其模型为 $m_{\log t}(u)$。模型包含于精确第一事件，任何差异都要求
$$
 g(s)\le u<g(s)/(1-C_\sigma/t).
$$
在一条带内，$u/g(s)=t\lambda^{-j}/q(s)$，并且
$|d\log q/ds|=e^{2s}/(e^{2s}-1)\ge1$。因此，差集占据该带中长度为 $O_{r,\sigma}(t^{-1})$ 的 $s$ 坐标范围。其 $u$ 长度为 $O_{r,\sigma}(\lambda^{-j})$。只有 $j\ge\log_\lambda t-O_{r,\sigma}(1)$ 的带可能有贡献，故对几何级数求和得到总 $u$ 长度为 $O_{r,\sigma}(t^{-1})$。与任意第二事件相交都不会增大此界。

由 [J, (2)]，$z$ 的 Haar 密度为 $2/(\pi\sqrt{1-z^2})$。作变换 $u=tz$ 后，归一化密度为
$(2/\pi)(1-u^2/t^2)^{-1/2}\,du$，它与 $2\,du/\pi$ 在 $0<u<U$ 上的差为 $O_{r,\sigma}(t^{-2})\,du$。这证明了 (7) 的第二行，而且对任意第二掩码一致成立，特别适用于 (6)。

*采样界的证明。* 我们先建立关于 $c$ 一致的区间数目估计。固定 $0<\varepsilon<1/4$。精确第一事件上有 $z<U/t$。舍去 $z<\varepsilon/t$ 的部分。余下的第一对数取值落在一个长度为 $O_{r,\sigma}(1+\log(1/\varepsilon))$ 的区间内，因此其事件是同阶数目个区间的并，因为在每条带内 $A_j(s)$ 都关于 $s$ 严格递减。

若 $|c|\ge4U^2/t^2$，则在 $z<U/t$ 上有
$$
 |c|/2\le w_c(z)\le3|c|/2.
 \tag{9}
$$
因此，其非常值对数的取值范围长度至多为 $\log3$，第二事件有 $O_{r,\sigma}(1)$ 个区间。常值情形 $c=-1$ 没有事件。若 $|c|<4U^2/t^2$，则 $1+c\ge1/2$ 对充分大的 $t$ 成立。再舍去 $w_c(z)<\varepsilon^2/t^2$ 的部分。在 $u$ 坐标中，这一舍去集合满足
$$
 |(1+c)u^2-t^2c|<\varepsilon^2.
 \tag{10}
$$
其总 $u$ 长度为 $O(\varepsilon)$，且关于非负抵消根的位置一致。事实上，对 $a\ge1/2$，长度为 $2\varepsilon^2$ 的区间在映射 $u\mapsto au^2$ 下的正半轴原像长度为 $O(\varepsilon)$。其相位原像由有界个区间组成，长度为 $O(\varepsilon/t)$。在余下部分上，
$$
 \varepsilon^2/t^2\le w_c(z)\le6U^2/t^2.
$$
因此，第二对数的取值范围长度为 $O_{r,\sigma}(1+\log(1/\varepsilon))$。

每条第二带在 $Y$ 中贡献一个区间，因为其精确条件为
$$
 \sigma<s<\min\{b-\sigma,S_j(t)\},\qquad
 S_j(t)=\frac12\log\left(1+\frac{a_j^2}{t^2-1}\right).
 \tag{11}
$$
映射 $z\mapsto w_c(z)$ 在至多一个抵消零点的两侧分别单调。因此，取原像至多使区间数目加倍。第一与第二区间并相交时，端点数目相加即可，无须相乘。截断后的联合事件因此有
$O_{r,\sigma}(1+\log(1/\varepsilon))$ 个区间。所有舍去的相位都可由有界个区间覆盖，其总长度为 $O_{r,\sigma}(\varepsilon/t)$。这一论证涵盖抵消零点恰好位于半转相位的情形。

对截断事件及舍去部分的覆盖，使用 [J, proof of (13)] 中采用的 $K$ 次单侧区间多项式。它们给出逐点界
$$
 P_-\le\mathbf1_{\mathcal E_{t,c}}\le P_+,\qquad P_+\ge0,
$$
其 Haar 积分误差至多为
$$
 e=O_{r,\sigma}\!\left(
       \frac{1+\log(1/\varepsilon)}K+\frac\varepsilon t\right).
 \tag{12}
$$
与 [J] 完全相同，这些多项式可对开端点、闭端点和被排除端点作逐点控制。特别地，截边或阈值端点处的经验相位不能以其质量为零为由舍去。由于第一 Haar 尾为 $O_{r,\sigma}(1/t)$，有
$\|P_\pm\|_1=O_{r,\sigma}(t^{-1}+e)$。对可能变号的下界多项式，利用 $P_+-P_-\ge0$ 及其积分为 $O(e)$ 即得这一结论。

已接受的模态估计来自 **[L, C.1] 中带锐高度截断的 Landau 界**，其具体应用见 [J, (12)]。在 [RH] 下，对 $0<|l|\le K$，
$$
 \frac1{N(T)}\sum_{0<\gamma\le T}e^{2\pi i l x_\gamma}
 =-\frac{T\log2}{2\pi N(T)}2^{-|l|/2}+O(E_T),
 \quad E_T=O(T^{-3/4}\log T).
 \tag{13}
$$
此处使用 [L] 的变底数形式，单凭固定底数极限不足以支持这一应用。(13) 中主项的绝对值之和为 $O(1/L)$，因为有 [J] 中使用的 $N(T)\asymp T\log T$。$P_\pm$ 的每个 Fourier 系数都由其 $L^1$ 范数控制。因此，将逐点界对经验测度积分可得
$$
 |J_{T,c}(t)-J_c(t)|
 \le O_{r,\sigma}\bigl(e+(t^{-1}+e)(L^{-1}+K E_T)\bigr).
 \tag{14}
$$
选取 $\varepsilon=t/K\le1/4$，乘以 $t$，再使用已证的 Haar 估计，即得 (7)。(13) 中包含上端点的锐高度截断与解析重数约定，均与定理中的采样约定完全一致。
:::

## 过渡与锐一致公差

对 $a>0$，定义
$$
 R_v^{(2)}(a)=R\!\left(b\left\{\frac{2v-\log a}{b}\right\}\right),
 \qquad R_v^{(2)}(0)=0,
$$
并置
$$
 H(v,\kappa)=\frac2\pi\int_0^U m_v(u)R_v^{(2)}(|u^2-\kappa|)\,du.
 \tag{15}
$$
该函数以 $b$ 为周期，周期变量为 $v$。抵消点 $u=\sqrt\kappa$ 若存在，则按精确事件的要求排除。

为与 [J, (3)–(4)] 比较，令
$$
 \begin{split}
 d(s)&=\frac{2\lambda}{\pi}e^{-s},\\
 F_I(v)&=\int_I d(s)q(s)
       \frac{\exp\!\left(b\{(v-\log q(s))/b\}\right)}{\lambda-1}\,ds,\\
 F_\sigma&=F_{(\sigma,b-\sigma)},\\
 I_\sigma&=\left(\sigma,\frac{b-\sigma}{2}\right)
       \cup\left(\frac{b+\sigma}{2},b-\sigma\right).
 \end{split}
 \tag{16}
$$
对各带作几何级数求和，得到
$$
 \frac2\pi\int_0^U m_v(u)\,du=F_\sigma(v),\qquad
 H(v,0)=F_{I_\sigma}(v).
 \tag{17}
$$
事实上，选取代表元 $v=\log t$，使 $t$ 充分大。用 $u=t\lambda^{1-j}e^{-s}$、$j\in\mathbb Z$、$0<s<b$ 参数化整个模型积分。在 $0<u<G$ 上，对这一代表元的选择，所有非零项都满足 $j\ge1$。每条带中有
$(2/\pi)|du|=t\lambda^{-j}d(s)\,ds$。对
$j>\log_\lambda(t/q(s))$ 求和，所得几何级数就是 (16) 中的核。若 $a=\log_\lambda(t/q(s))$ 为整数，则首个允许的指标为 $a+1$，级数之和为 $q(s)/(\lambda-1)$，恰好等于 (16) 中小数部分为零时的值。因此，该核在等号处也符合严格约定，(17) 作为积分恒等式成立。当 $\kappa=0$ 时，第二余数为 $2s\pmod b$，故两次截边条件的交集恰为 $I_\sigma$。在 (1) 的条件下，
$$
 0<F_{I_\sigma}(v)<F_\sigma(v)\quad\hbox{for every }v,
 \tag{18}
$$
并且在紧的周期区间上，两侧间隙都有一致的正下界。这是因为 $I_\sigma$ 及其在 $(\sigma,b-\sigma)$ 内的补集都有正长度，而核在其中为正且有正的上下界。对固定 $\sigma>0$，[J, (4), (6)] 中的垂直系数 $D_\sigma(v,t^2\sigma)$ 等于 $F_{I_\sigma}(v)$，只要 $t\ge a_1/(2\sqrt\sigma)$。

::: {.theorem #thm-ou-clairaut-axis-sharp-envelope title="Clairaut 联合尾的尖锐正交公差" status="written-proof" proof="pf-ou-clairaut-axis-sharp-envelope" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4766"}
在有界范围 $|\kappa|\le M$ 上一致有
$$
 tJ_{\kappa/t^2}(t)=H(\log t,\kappa)+o_{r,\sigma,M}(1).
 \tag{19}
$$
对 $J_{T,\kappa/t^2}(t)$，在 $t=o(\log T)$ 时也有相同结论。函数 $H$ 在相位圆与 $\mathbb R$ 的乘积上联合连续。

更精确地，令 $t_n\to\infty$，并令 $0\le\rho_n\le1$。则
$$
 \sup_{|c|\le\rho_n}
 \left|t_nJ_c(t_n)-F_{I_\sigma}(\log t_n)\right|\longrightarrow0
 \quad\Longleftrightarrow\quad t_n^2\rho_n\longrightarrow0.
 \tag{20}
$$
将 $J_c$ 替换为 $J_{T_n,c}$ 后，只要 $t_n=o(\log T_n)$，此等价关系仍成立。因此，围绕 $\pi/2$ 的最坏情形角度包络恰为 $o(t^{-2})$，因为 $|\cos(\pi/2+\delta)|\sim|\delta|$。

:::

::: {.proof #pf-ou-clairaut-axis-sharp-envelope}
*过渡与连续性。* 对 $c=\kappa/t^2$，(6) 中精确的第二标量为
$$
 w=t^{-2}\left|(1+\kappa/t^2)u^2-\kappa\right|.
 \tag{21}
$$
在有界的 $u,\kappa$ 上，它为 $O_M(t^{-2})$。在保留的第二带上，由 (8) 有 $A(Y)w\ge g_*$，因此当 $t$ 充分大时，第二个阈值自动满足。余下的第二判定恰为其截边条件。

对固定 $v,\kappa$，该截边条件发生不连续变化的例外 $u>0$，是方程
$|u^2-\kappa|=\exp(2v-lb-\sigma)$ 或
$|u^2-\kappa|=\exp(2v-lb-(b-\sigma))$ 的解，以及抵消点。这些点至多可数。第一截边条件与第一模型阈值也仅有可数个例外点。因此，支配收敛定理证明了 (15) 的连续性，也证明了将 $u^2$ 替换为 $a u^2$ 后的变式在 $a=1$ 附近的联合连续性。由紧性，这一连续性在 $v\pmod b$、$|\kappa|\le M$ 及 $a$ 接近一的范围内是一致的。因此，(21) 在该紧参数集上一致收敛到 (15)。结合 (7)，即证 (19)。特别地，Haar 误差可写成 $O_{r,\sigma}(t^{-1})+\omega_M(O_M(t^{-2}))$，其中模函数满足 $\omega_M(h)\to0$。采样误差为 (7) 中的显式误差。

为证明 (20) 的必要性，我们给出所需的小半径论证，单个较大临界常数不足以推出该必要性。固定相位 $v$。$R_v^{(2)}$ 的正自变量保留集是下列区间的并，
$$
 (\ell_l,r_l)=
 \left(e^{2v-lb-(b-\sigma)},e^{2v-lb-\sigma}\right),\qquad l\in\mathbb Z.
 \tag{22}
$$
选取任一下端点 $k_0=\ell_l>0$，它可以任意小。对 $0<h\ll k_0$，比较 $H(v,-(k_0-h))$ 与 $H(v,-k_0)$。在 $u=0$ 附近，后者的第二掩码为一，前者恰好损失 $0<u\le\sqrt h$。在 $u^2$ 坐标中选取一个固定小邻域，使其不遇到 (22) 的其他端点。在该邻域之外，只有有限个端点能影响 $0<u<U$，且这些端点均与 $u=0$ 保持正距离。将 $k_0$ 移动 $h$，会使它们的原像长度改变 $O_{v,k_0}(h)$。由于 $0\le m_v\le1$，有
$$
 H(v,-(k_0-h))-H(v,-k_0)
 =-\frac2\pi\int_0^{\sqrt h}m_v(u)\,du+O_{v,k_0}(h).
 \tag{23}
$$
对小的 $h$，第一阈值在该区间上自动满足。在每个壳层 $(a/\lambda,a)$ 内，余数 $s_v(u)$ 遍历一个完整周期。利用 $du=u\,|ds|$，得到
$$
 \int_0^a m_v(u)\,du\ge\frac{b-2\sigma}{\lambda}\,a
 \quad(0<a<g_*).
 \tag{24}
$$
(23) 中的平方根项压过其 $O(h)$ 余项。因此，$H(v,\kappa)$ 在任何区间 $(-\varepsilon,0)$ 上都不是常数，无论该区间多么小。特别地，
$$
 \forall v\ \forall\varepsilon>0\ \exists\kappa\in(-\varepsilon,0):
 H(v,\kappa)\ne H(v,0).
 \tag{25}
$$

若 $t_n^2\rho_n\to0$，则由一致连续性和 (19) 得到 (20)。反之，若该条件不成立，取一子序列使 $t_n^2\rho_n\ge\varepsilon>0$ 且 $\log t_n\pmod b\to v$。由 (25)，选取固定 $\kappa\in(-\varepsilon,0)$，使 $H(v,\kappa)\ne H(v,0)$。则 $c_n=\kappa/t_n^2$ 在该子序列上是允许的，(19) 与连续性给出非零的极限偏差。(7) 中的一致采样误差证明了经验版本。
:::

还有一个直接的空事件例证，无须计算极限积分。固定任意相位 $v_0\in[0,b)$。选取充分大的整数 $M$，使
$$
 Q=e^{2v_0}\lambda^M,\qquad \log(1+U^2/Q)<\sigma,
$$
并置 $t_n=e^{v_0}\lambda^n$、$c_n=-Q/t_n^2$。对充分大的 $n$，有 $c_n\in[-1,0)$，且每个精确第一尾点均满足 $0<u<U$。其第二对数为
$$
 Y=(2n-M)b-\log\left(1+(1-Q/t_n^2)u^2/Q\right).
 \tag{26}
$$
其余数严格落在 $(b-\sigma,b)$ 内，故联合事件为空。$u=0$ 处本来就被第一事件排除。垂直情形的归一化尾则收敛到 $F_{I_\sigma}(v_0)>0$。因此，声称*所有* $c=O(t^{-2})$ 都保留垂直系数的断言不成立，上述例证给出了 $t^{-2}$ 的一个显式常数倍。

聚合主系数未必能识别配准轴。事实上，对每个给定相位 $v$，都存在非零常数 $\kappa_-<0<\kappa_+$，使
$$
 H(v,\kappa_-)=H(v,\kappa_+)=F_{I_\sigma}(v).
 \tag{27}
$$
为证明此点，取 $|\kappa|\gg U^2$。在正、负两条半轴上，$|u^2-\kappa|$ 与 $|\kappa|$ 的对数相对距离均一致趋近于零。选取任意大的 $|\kappa|$，使 $2v-\log|\kappa|\pmod b$ 位于一个排除间隙的中心，此时整个第二掩码为零。另选一些值，使该余数位于保留区间的中心，此时整个掩码为一。由周期 $b$，在每个大尺度上均可作出这些选择，并在每条半轴上分别给出 $H=0$ 和 $H=F_\sigma(v)$。连续性、(18) 与介值定理共同证明 (27)。沿任何满足 $\log t_n\pmod b\to v$ 的阈值序列，由 (19)，两条配准序列 $c_{\pm,n}=\kappa_\pm/t_n^2$ 都具有与垂直情形相同的主导频率。轴可显式选为 $u_1=i$、$u_2=c i+\sqrt{1-c^2}\,j$。在每个充分大的 $n$，它们都是不同的配准构型。(27) 描述频率的偶合相等，(20) 描述整个包络上的最坏情形。

对任意给定的相位序列，也可以作出这些选择，无须假设相位存在极限。为核实所需的一致界，选取充分大的整数 $M$，并对 $0\le v<b$ 使用测试幅值
$$
 K_{\rm out}(v)=e^{2v+Mb},\qquad
 K_{\rm in}(v)=e^{2v+Mb-b/2}.
$$
其冻结第二余数分别为 $0$ 和 $b/2$。取 $M$ 充分大，可使 $0<u<U$ 上的对数变化同时小于 $\sigma$ 和 $b/2-\sigma$，且关于 $v$ 及 $\kappa$ 的符号一致。因此，$H(v,\pm K_{\rm out}(v))=0$ 且 $H(v,\pm K_{\rm in}(v))=F_\sigma(v)$。(27) 中通过介值定理选出的值落在同一个避开零的紧环域内，该环域以 $|\kappa|$ 表示。对任意给定阈值 $t_n\to\infty$，选取这样的 $\kappa_{\pm,n}$，其对应相位为 $v_n=\log t_n\pmod b$。由 (19) 的一致性，得到
$$
 t_nJ_{\kappa_{\pm,n}/t_n^2}(t_n)
       -F_{I_\sigma}(\log t_n)\longrightarrow0
$$
对两条不同的配准序列均成立，而在 $t_n=o(\log T_n)$ 时也有相同的经验结论。

## 中间区域与带符号的严格边界

现在，当第二标量近乎冻结时，我们保留其精确阈值。记
$$
 C=|c|>0,\qquad \epsilon=\operatorname{sgn}c,\qquad y_0=-\log C,
 \qquad a=\frac{1+c}{t^2C}.
$$
当 $t^2C\to\infty$ 时，对充分大的 $t$，抵消根位于有界的第一尾支集之外，(2) 在该支集上给出精确恒等式及展开
$$
 Y=y_0-\log(1-\epsilon a u^2),\qquad
 Y-y_0=\epsilon a u^2+O_{r,\sigma}(a^2),\qquad a\to0.
 \tag{28}
$$
情形 $c=-1$ 没有事件。在其他情形下，若 $y_0$ 接近带端点，则对充分大的 $t$ 仍处于第二截边区间之外，除非 $y_0$ 的余数位于 $[\sigma/2,b-\sigma/2]$。这直接来自 (28)。在第二事件可能保留下来的序列上，将 $y_0=(k-1)b+s_0$ 写在该中央区间内，并保留
$$
 B_t=\min\{b-\sigma,S_k(t)\},\quad
 \mathcal L_t=\frac{\sigma-s_0}{a},\quad
 \mathcal H_t=\frac{B_t-s_0}{a},
 \tag{29}
$$
其中 $S_k(t)$ 取 (11) 中的**精确**值。

假设沿某个序列，$\epsilon$ 固定、$\log t\pmod b\to v$，且在扩充实数轴上有
$\mathcal L_t\to\mathcal L$、$\mathcal H_t\to\mathcal H$。则
$$
 tJ_c(t)\longrightarrow
 \frac2\pi\int_0^U m_v(u)
          \mathbf1_{\{\mathcal L<\epsilon u^2<\mathcal H\}}\,du.
 \tag{30}
$$
对 $J_{T,c}$，在 $t=o(\log T)$ 下也有相同结论。事实上，将 (28) 除以 $a$ 后，一致收敛到 $\epsilon u^2$。(11) 恰好转化为 (29) 中的两个严格比较条件。每个有限等式 $\epsilon u^2=\mathcal L$ 或 $\mathcal H$ 的解集均为 Lebesgue 零测集，支配收敛定理结合 (7) 证明了 (30)，包括极限界为空或重合的情形。公式 (30) 给出带符号的边界描述，严格阈值必须由此判定，不能将等号代入冻结主值来决定。

以下推论确定两个竞争尺度的位置。

* 若 $t^2C\to\infty$ 且 $tC\to0$，则只要第二截边条件成立，第二阈值便自动满足，因为 $A(Y)w\ge g_*$ 且 $w/C\to1$。若冻结余数 $s_0$ 保持在保留区间内部，且与端点的距离远大于 $a$，则
  $tJ_c(t)-F_\sigma(\log t)\to0$。若它保持在区间外部并有同样的距离条件，则 $tJ_c(t)\to0$。在边界处，(29)–(30) 给出这两种情形之间的分配。因此，$-\log|c|\pmod b$ 的振荡可能使单一的中间极限系数不存在。
* 若 $tC\to\beta\in(0,\infty)$ 且 $s_0\to s\in(\sigma,b-\sigma)$，则在非边界情形，严格判据 $g(s)>\beta$ 给出完整的单尾系数，$g(s)<\beta$ 给出零。等号情形必须使用 (29)，因为此时 $a\sim1/(\beta t)$，而精确的 $S_k(t)$，包括 $a_k$ 中的加法常数一，都可能影响极限。
* 每个联合尾点均满足下述显式截断界，它由两次应用 (8) 得到。

该截断界为
$$
  |c|\le w_c(z)+(1+c)z^2
       \le\frac{G}{t-C_\sigma}
          +\frac{2G^2}{(t-C_\sigma)^2}.
  \tag{31}
$$
上述非边界判据也可由 (8) 定量推出。在保留的第二带上，$A(Y)w=g(s(Y))+O_{r,\sigma}(w)$。当 $tC\to\beta>0$ 时，(28) 给出 $w/C\to1$ 且 $s(Y)-s_0\to0$，故 $A(Y)/t\to g(s)/\beta$。当 $tC\to0$ 时，同一恒等式给出 $A(Y)/t$ 的下界为 $g_*/(tw)\to\infty$。

因此，$\liminf t|c|>G$ 使事件最终为空，特别地，$t|c|\to\infty$ 也使其最终为空。固定的非零配准轴参数具有最终为空的联合尾。这包括 [J] 中的同轴端点，反平行端点则已由 $w=1$ 直接给出空事件。

下面给出两个精确的边界例证。它们也说明了有限诊断为何不能替代边界论证。

先取
$$
 c_n=e^{-(4nb+\sigma)},\qquad
 t_n=e^{3nb+3\sigma/4}.
 \tag{32}
$$
则 $t_n^2c_n\to\infty$、$t_nc_n\to0$，且 $y_{0,n}=4nb+\sigma$ 恰好位于被排除的截边下端点。然而，由 (28)，每个非零第一尾点都有 $Y>y_0$，其正位移一致趋于零。因此，对充分大的 $n$，所有这些点都满足第二截边条件，第二阈值也自动满足。于是
$$
 t_nJ_{c_n}(t_n)\longrightarrow F_\sigma(3\sigma/4)>0.
 \tag{33}
$$
若将 $Y$ 冻结为 $y_0$ 并在该点应用严格截边条件，就会得到零。

为给出严格阈值的例证，固定任意 $s_*\in(\sigma,b-\sigma)$，并对趋于无穷的整数 $k\to\infty$，置
$$
 C_k=e^{-((k-1)b+s_*)},\quad t_k=A_k(s_*),\quad
 c_k^+=C_k,\quad c_k^-=-C_k.
 \tag{34}
$$
此时 $t_kC_k\to g(s_*)$、$\log t_k\pmod b\to v_*:=\log q(s_*)\pmod b$，冻结第二范数恰为 $t_k$。对 $c_k^+$，(28) 给出 $Y>y_0$，故 $A_k$ 的严格单调性使联合事件在 $k$ 充分大时为空。对 $c_k^-$，有 $Y<y_0$，因而每个第一尾点均满足 $A(Y)>t_k$，且其第二截边条件成立。因此
$$
 t_kJ_{c_k^+}(t_k)=0,\qquad
 t_kJ_{c_k^-}(t_k)\longrightarrow F_\sigma(v_*)>0.
 \tag{35}
$$
共同的带指标仍为 $k$，因为位移为 $O(1/t_k)$，且 $s_*$ 严格位于保留区间内部。

在 (34) 中，还有第二种独立的质量损失机制，即用 $A^0(y)=\lambda^j q(s)$ 替代带 $y=(j-1)b+s$ 上的精确逆范数。记
$$
 B_*=(e^{2s_*}-1)^{-1/2}>0,\qquad
 D_*={e^{2s_*}\over e^{2s_*}-1}>0,\qquad g_0=g(s_*)>0.
$$
(3) 的展开为
$$
 A_k(s_*)=\lambda^kq(s_*)+B_*+O_{r,s_*}(t_k^{-1}).
$$
对 (34) 中的负号情形，在有界的 $u$ 上，由 (28) 并对 $q$ 求导，一致有
$$
 t_k\left({A^0(Y)\over t_k}-1\right)
      \longrightarrow -B_*+{D_*\over g_0}u^2.
 \tag{36}
$$
因此，近似第二阈值拒绝区间
$0<u^2<B_*g_0/D_*$，而精确阈值接受每个 $u>0$。由 (24)，第一模型在每个区间 $(0,\delta)$ 内均有正质量。因此，被拒绝的主导质量严格为正。更显式地，近似联合系数收敛到
$$
 \frac2\pi\int_0^U m_{v_*}(u)
       \mathbf1_{\{u^2>B_*g_0/D_*\}}\,du
       <F_\sigma(v_*).
$$
这一解析例证表明，在冻结严格阈值处丢弃逆范数的低阶贡献，会给出错误的极限质量。采样论证也适用于该近似事件，因为其第二带阈值仍然单调。因此，在定理 1 的增长假设下，(33)–(36) 中的频率比较也适用于采样零点。

## 有限族几何校准与双向转移

以上概率律针对逐点逆范数 (3) 和精确配准标量制备 (2)。现在，我们给出将这些概率律转移到实际几何探针所需的充分精度。这是依赖于高度的条件实现，使用 [C, (14)–(16), (55)–(56)] 和 [J, full-slot realization] 中已经证明的有限族校准。它保留物理旋转角 $h$ 与菜单 Gram 矩阵 $G_D$。这些量以及下文的 $A_D$ 均针对具体的校准探针求值，所有一致界都覆盖两个有限探针族。

在每个高度，使用定理 1 证明中的截断，取 $\varepsilon=t/K\to0$。它移除 $O(\varepsilon/t)$ 的 Haar 相位质量，其经验归一化质量为
$O_{r,\sigma}(\varepsilon+t/K)$。第一保留对数满足 $z\ge\varepsilon/t$，当抵消可能发生时，第二保留对数满足 $w\ge\varepsilon^2/t^2$。在大 $|c|$ 情形下，对充分小的 $\varepsilon$，(9) 已给出后一个截断条件。因此，每个高度均只有有限条第一带和第二带，即使抵消零点随 $c$ 移动也如此。它们在 $s=\sigma,b-\sigma$ 处的闭包是原始严格带 $0<s<b$ 的紧子集。在沿用的动量坐标中，这些紧区间恰为
$$
 P_{j,\sigma}=[f_j e^{\sigma-b},f_j e^{-\sigma}]
 =\left[r\lambda^{-j}e^\sigma/\sqrt2,
             r\lambda^{-j}e^{-\sigma}\right],
$$
与 [C, (55)] 相同。该式中的截边参数在本文记为 $\sigma$，它与下文的物理槽角 $h$ 不同。这些族满足 [C] 中共同正前缀、共同张成菜单及一致小 $D$ 展开的适用条件。若还使用其中的控制距离结论 (56)，其单独的辅助公差必须满足 $\epsilon(D)\to0$ 和 $\sup\theta(D)/\epsilon(D)\to0$。在每个这样的有限族上，$\epsilon(D)=D^a$、$0<a<2$ 满足这些条件。该辅助公差不替代下文要求的逆范数精度。标量截边判定仍为 (4) 中的精确判定。

对每个正向全槽 $g_i$ 及其逆向全槽，使用同一个初始子午单位探针 $\xi$。[J, (14)] 中的精确 Rodrigues 恒等式为
$$
 {\pi(g_i)\xi-\pi(g_i^{-1})\xi\over2\sin h}=K_i\xi.
 \tag{37}
$$
对出发配准的平面生成元 $w\wedge v$、$v\perp w$，
$$
 \langle(w\wedge v)\xi,(w\wedge v')\xi\rangle
 =\langle w,\xi\rangle^2\langle v,v'\rangle
       +\langle v,\xi\rangle\langle v',\xi\rangle.
 \tag{38}
$$
因此，它在子午菜单空间上的奇异值为 $1$ 和
$|\langle w,\xi\rangle|$，后者在其余方向上重复出现。共同前缀是正交的，保持上述计算不变。将 (37) 中的列组成矩阵，右乘 $G_D^{-1/2}$，再取最小奇异值的倒数。[C] 中紧严格族上的一致输运展开与 [J] 中 (3) 的奇异值实现，给出恢复的逆范数 $\widehat A$，使
$$
 \sup_{\text{retained family}}|\widehat A/A-1|\le\eta_T
 \tag{39}
$$
在选取充分小的 $D=D_T>0$ 后成立。这是在每个高度分别作出的选择，不是固定装置的一致速率。

对有界临界过渡 $t^2c=O(1)$，或满足 $t|c|\to0$ 的中间区域，保留部分的第二阈值自动满足。在这些情形，$\eta_T\to0$ 足以保证阈值稳定。为对**所有** $c$，包括 (34)，保留精确阈值的一致概率律，则改为选择
$$
                  t\eta_T\longrightarrow0.
 \tag{40}
$$
下面证明其充分性和最坏情形下的阶数要求。

当相对误差充分小时，测得的联合事件被两个精确事件夹住，它们的两个阈值分别都取 $t/(1-\eta_T)$ 和 $t/(1+\eta_T)$。第一阈值条带的归一化 Haar 质量为 $O_{r,\sigma}(\eta_T)$。这是因为在每条带内，$|d\log A_j/ds|$ 在固定截边区间上有正下界，只要 $t$ 充分大，且可应用 (8) 证明中同样的几何级数求和。

若第一尾点落在第二阈值条带中，则其第二保留范数满足 $A(Y)\asymp t$。(8) 的上下界给出 $w\asymp1/t$，第一尾给出 $z=O(1/t)$。于是 $|c|\asymp1/t$ 且 $1+c\asymp1$。在有界的 $u$ 支集上，其对数的取值范围长度为 $O(1/t)$，故只有 $O_{r,\sigma}(1)$ 条第二带能与该条带相交。在一条保留带上，精确导数 $|d\log A_k/ds|$ 在 $A_k\asymp t$ 时有正的常数上下界。因此，该条带的 $Y$ 宽度为 $O_{r,\sigma}(\eta_T)$，$w$ 宽度为 $O_{r,\sigma}(\eta_T/t)$，再由 (2)，$u^2$ 宽度为 $O_{r,\sigma}(t\eta_T)$。其总 $u$ 长度至多为 $O_{r,\sigma}(\sqrt{t\eta_T})$，也涵盖根位于 $u=0$ 的情形。因此，(39) 引起的归一化 Haar 偏差至多为
$$
 O_{r,\sigma}\bigl(\eta_T+\sqrt{t\eta_T}\bigr).
 \tag{41}
$$
定理 1 的证明原样适用于两个与 $t$ 同阶但不相等的阈值，相同的区间数目、舍去覆盖和模态界仍成立。因此，将其应用于两个包围的精确事件，也能控制经验原子，采样误差与 (7) 相同并趋于零。(40)–(41) 证明了一致的阈值转移。精确的配准标量制备意味着截边判定本身不受 (39) 扰动。

用 $\widehat J_{T,c}$ 表示保留有限族上的校准频率，并拒绝舍去覆盖内的点，则得到定量形式
$$
 \begin{split}
 t\widehat J_{T,c}(t)
 &=\mathcal K_{t,c}(\log t)\\
 &\quad+O_{r,\sigma}\!\left(
 \frac1t+\frac tK\log\frac{eK}{t}+\frac1L+KE_T
       +\eta_T+\sqrt{t\eta_T}\right).
 \end{split}
$$
由同一组可控制端点的多项式界，舍去覆盖在归一化后贡献 $O_{r,\sigma}(\varepsilon+t/K)$，已吸收到此误差中。对每个给定 $c$，有限族和 $D_T$ 可以分别选择，概率估计与扰动估计本身则关于 $c$ 一致。

若要求严格阈值系数一致有效，则仅凭相对误差界 (39) 所提供的保证，一般不能把 (40) 中的阶数放宽为仅有 $\eta_T=o(1)$，甚至 $\eta_T=O(1/t)$ 也不够。对 (34) 中的 $c_k^+$，令第二范数被相对高估 $\delta/t_k$，其中 $\delta>0$ 任意固定，并保持第一范数精确。直接对 (3) 与 (28) 求导，得到
$$
 t_k\left({A(Y)\over t_k}-1\right)
       \longrightarrow-{D_*\over g_0}u^2.
 \tag{42}
$$
因此，该高估会接受 $0<u^2<\delta g_0/D_*$，由 (24)，这一区间具有正的第一模型质量，而精确事件为空。故 $1/t$ 的固定倍数的相对误差已足以在允许的严格阈值处改变主系数。更贴合特定冻结边界的条件是，对数阈值误差为 $o(a)$，其中 $a$ 来自 (28)。在 $t|c|\asymp1$ 边界上，这恰为 $o(1/t)$ 的阶。精确有限高度族允许作出更强的选择 (40)。该锐性论证针对精度界所能提供的保证，不假定物理探测器噪声分布。

最后，双向实现沿用 [J] 中已建立的实现。在三维配准下指定的正向和逆向槽提升，可从共同校准状态出发，通过固定的 66 条规则整数系统合成并解码。这没有额外提供精确标量制备定理。若解码向量误差至多为 $\delta_T$，则其中三列菜单的最小奇异值扰动满足界
$$
 B_T^{\rm replay}
 =\frac{\sqrt3\,\delta_T\|G_D^{-1/2}\|}{|\sin h|}.
 \tag{43}
$$
选择 $D_T$，使其几何相对逆范数误差为 $o(1/t)$，再选择合成精度，使其在有限保留族上一致满足
$$
              t A_{D_T} B_T^{\rm replay}\longrightarrow0.
 \tag{44}
$$
事实上，若 $s_{\min}=1/A_{D_T}$ 且其扰动为 $\Delta$，则
$|(s_{\min}+\Delta)^{-1}/A_{D_T}-1|\le A_{D_T}|\Delta|/(1-A_{D_T}|\Delta|)$。
因此，(43)–(44) 使重放贡献满足 (40)。[J] 中冻结的合成与整数重放定理，在每个这样的有限族上都能提供任意小的 $\delta_T$。其地址时长由重放重叠计算而得，(37)、(43) 中的 $h$ 和 $G_D$ 来自物理校准，不能以地址计数替代。

由此得到的是一条经校准的条件结论，描述配准几何与精确尾频率的概率律。它使用实际的 $r$、精确且共同的配准参数 $c$、冻结 RH 采样前提，以及在每个高度选择的有限几何与精度。它同时建立了聚合层面的不可辨识性 (27) 和一致稳定的尖锐公差 (20)。若要将其转化为探测器结论，仍需指定制备与测量误差模型，并证明该模型保持标量截边判定、逆范数精度 (40) 及有限高度假设。当前构造不能推出普适时钟、探测器噪声等价性或固定硬件概率律。

## 从两次标量读数恢复配准角

对 (2) 及 [J] 中的等角四元数制备，令 $c\in[-1,1]$ 为有向轴的内积。在已知第一标量 $z\in(0,1)$ 时，第二标量为 $w=\lvert z^2-c(1-z^2)\rvert$。除以 $1-z^2$，便得到距离 $\lvert c-d\rvert$，其对应的已知锚点为 $d=z^2/(1-z^2)$。要消除 $c$ 的反射歧义，两个这样的距离必须测量到何种精度？

::: {.theorem #thm-ou-clairaut-axis-two-readings title="两次无符号标量读数所致角度歧义的锐界" status="written-proof" proof="pf-ou-clairaut-axis-two-readings" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4767"}
选取 $0<z_1<z_2<1/\sqrt2$，从而 $0<d_1<d_2<1$，并置 $D=d_2-d_1$。报告值 $y_1,y_2$ 在这些归一化距离坐标中满足确定性加性界 $\lvert y_i-\lvert c-d_i\rvert\rvert\le\epsilon$。估计 $c$ 的最小最坏情形绝对误差为
$$
\mathcal R(\epsilon)=
\begin{cases}
\epsilon,&0\le\epsilon<D/2,\\
1-d_2+\epsilon,&D/2\le\epsilon<d_2,\\
1,&\epsilon\ge d_2.
\end{cases}
$$
特别地，越过 $D/2$ 时，最坏情形误差从略小于 $D/2$ 跃变为 $1-(d_1+d_2)/2$。精确读数能够确定 $c$。

对角度 $\theta=\arccos c$，以弧度衡量损失，同样的观测给出极小极大半径
$$
\mathcal R_\theta(\epsilon)=
\begin{cases}
\arcsin\sqrt{\epsilon},&0\le\epsilon<D/2,\\
\arccos\sqrt{d_2-\epsilon},&D/2\le\epsilon<d_2,\\
\pi/2,&\epsilon\ge d_2.
\end{cases}
$$
:::

::: {.proof #pf-ou-clairaut-axis-two-readings}
取两个候选内积 $c,c'$，并置 $m=(c+c')/2$、$\Delta=\lvert c-c'\rvert$。若锚点位于两者的区间之外，则到该锚点的两个距离相差 $\Delta$。若锚点位于区间内部，则距离之差的绝对值为 $2\lvert m-d_i\rvert$。因此，两组理想报告之间的最大坐标差为
$$
\min\bigl(\Delta,\ 2\max(\lvert m-d_1\rvert,\lvert m-d_2\rvert)\bigr).
$$
两个候选值能够给出同一组观测，当且仅当该差值至多为 $2\epsilon$。一个方向由三角不等式得到。另一个方向，逐坐标取两组理想报告的中点即可。

对每组内积可行集非空的观测，取该集合最小值与最大值的中点。对给定观测，其最坏误差为集合直径的一半，且任意估计在两个极值中的至少一个处，都有不小于此值的误差。因此，$\mathcal R(\epsilon)$ 等于相容候选值之间最大间距的一半。

若 $\epsilon<D/2$，则锚点距离项至少为 $D>2\epsilon$，对每个 $m$ 均成立，故相容性要求 $\Delta\le2\epsilon$。以零为中心的一对候选值能够达到该间距。若 $\epsilon\ge D/2$，满足 $\Delta>2\epsilon$ 的候选对也可以在 $m\in[d_2-\epsilon,d_1+\epsilon]$ 时相容。对给定中点 $m\in[-1,1]$，最大可能间距为 $2(1-\lvert m\rvert)$。当 $D/2\le\epsilon<d_2$ 时，选取最接近零的可行中点 $m=d_2-\epsilon$。其间距 $2(1-d_2+\epsilon)$ 大于 $2\epsilon$ 并达到上界。当 $\epsilon\ge d_2$ 时，端点 $c=-1,1$ 相容。

对给定的可行报告，最优估计是最小可行角度与最大可行角度的中点。其最坏误差为两者间距的一半。为在相容候选对中最大化这一间距，先固定内积间距 $\Delta$。角度间距为
$$
\arccos(m-\Delta/2)-\arccos(m+\Delta/2).
$$
它是 $m$ 的偶函数。当 $m\ge0$ 时，其在内部的导数为 $[1-(m+\Delta/2)^2]^{-1/2}-[1-(m-\Delta/2)^2]^{-1/2}\ge0$，因为 $\lvert m+\Delta/2\rvert\ge\lvert m-\Delta/2\rvert$。由连续性，最大值在一个内积位于 $[-1,1]$ 的端点时取得。因此，对满足 $\Delta\le2\epsilon$ 且 $\epsilon<d_2<1$ 的相容候选对，最大角度间距为 $\arccos(1-2\epsilon)$。

对中间区域内满足 $\Delta>2\epsilon$ 的相容候选对，其中点满足 $m\ge d_2-\epsilon>0$。固定这样的 $m$，将区间扩张到 $[2m-1,1]$ 会增大角度间距并保持相容性，因为两个锚点约束都只依赖于 $m$。间距 $\arccos(2m-1)$ 在 $m=d_2-\epsilon$ 时最大，且大于 $\arccos(1-2\epsilon)$，因为 $d_2<1$。半角恒等式给出前两个分支。在最后一个区域，相容候选对 $(-1,1)$ 已覆盖整个角度范围。
:::

因此，在反射阈值以下，最坏情形角度误差渐近于 $\sqrt\epsilon$，其中 $\epsilon\to0$。端点候选对表明，该速率在接近平行轴或反平行轴时达到。在固定内部范围 $\lvert c\rvert\le a<1$ 上，将内积估计截取到该范围并应用中值定理，则在同一阈值以下得到角度误差至多为 $\epsilon/\sqrt{1-a^2}$。

### 联合尾尺度上的两次制备

对 $z_i=u_i/t$，其中 $0<u_1<u_2$ 固定，锐确定性误差阈值为
$$
\frac{D}{2}
=\frac{(u_2^2-u_1^2)t^{-2}}{2(1-u_1^2/t^2)(1-u_2^2/t^2)}.
$$
因此，在高阈值范围内，当归一化报告误差小于该阈值时，两次配准标量制备能够以至多 $\epsilon$ 的绝对误差分辨带符号的轴内积。在达到或超过该阈值时，即使两个可能的带符号轴内积之差趋近于二，也可能得到同一对报告。该结论针对已知制备下的两次单独标量报告，位于 Clairaut 保留与频率聚合之前。误差模型使用共同的 $c$、已知的 $z_1,z_2$，以及归一化报告上的确定性界。

### 从有限高度零点相位中选择制备

假设 [RH] 中的冻结经典 RH 前提成立，并对相位 $x_\gamma=\{\gamma\log 2/(2\pi)\}$、$0<\gamma\le T$ 按解析重数计数。对圆上的区间 $I$，其经验比例与长度之差为 $O(1/\log T)$，且关于端点一致。事实上，取定理 1 中的次数 $K=\lfloor\log T/(4\log6)\rfloor$。单侧区间多项式的积分误差为 $O(1/K)$，且 $L^1$ 范数有界。(13) 中非零模态主项的绝对值之和为 $O(1/\log T)$，模态余项之和为 $O(KT^{-3/4}\log T)$。上下界多项式对开区间逐点成立，也在其端点处成立。

给定任意固定 $0<u_1<u_2$，以及满足 $t\to\infty$、$t=o(\log T)$ 的阈值，置 $\delta_T=\sqrt{t/\log T}$。每个条件 $\lvert t\lvert\cos\pi x_\gamma\rvert-u_i\rvert<\delta_T$ 都定义两个相位区间，其总长度至少为 $4\delta_T/(\pi t)$。这是由密度 $2/\bigl(\pi\sqrt{1-z^2}\bigr)$ 得到的，该密度对应 $z=\lvert\cos\pi x\rvert$。该长度压过区间误差，因此对所有充分大的 $T$，两个互不相交的窗口各自都包含一个采样相位。在由此得到的已知值 $z_i=(u_i+O(\delta_T))/t$ 处，以共同的配准参数 $c$ 制备该对。其阈值仍为 $(u_2^2-u_1^2+o(1))/(2t^2)$。这证明了制备在包含上端点的有限高度样本中存在。确定性报告误差界是测量结论的独立假设。

## 来源

有限高度估计、几何校准与整数重放使用下列固定来源。

* **[J]** *等时转动的相位尾与双向重放*，Books 冻结修订版 [a2544a7, appendix-g-clairaut-joint-readouts.md](https://github.com/the-omega-institute/trureturing-books/blob/a2544a7075f7669b439af513180394fe2bf31379/books/omega-unification/en/appendix-g-clairaut-joint-readouts.md)。(1)–(3) 用于四元数与逐点逆范数约定，(3)–(4)、(8)、(11) 用于已有的单尾与垂直系数，(12) 及其证明用于模态与可控制端点的区间界，“全槽实现与固定整数读出”一节，包括 (14)–(15)，用于有限族槽校准、合成与双向解码。
* **[L]** Books 冻结修订版 [1cbfdff, appendix-c.md, C.1](https://github.com/the-omega-institute/trureturing-books/blob/1cbfdff43e234ea9a88f282c2a19e5a29ee67a61/books/omega-unification/en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)。其中显式的变底数锐截断 Landau 界在与 [J] 相同的 RH 及解析重数约定下给出 (13)。其固定底数极限本身不足以证明定理 1。
* **[C]** *等槽 Clairaut 比较的控制距离极限*，Books 冻结修订版 [f4b2636, appendix-g-clairaut-control-distance.md](https://github.com/the-omega-institute/trureturing-books/blob/f4b2636c550001d7b381665eaaab85d245b481e0/books/omega-unification/en/appendix-g-clairaut-control-distance.md)，(14)–(16)、(55)–(56)。这些结果提供出发配准、精确全槽提升、一致小尺度输运展开，以及紧严格有限族校准。校准后的奇异值读出按 [J] 的方式使用。
* **[RH]** [J] 引入的具名冻结经典 RH 前提，[trureturing e63b1eb, D5/S3/Zeros/GRH.lean, 第 18 行](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18)。本文将其作为前提，不在此证明或独立重新验证。本篇的所有新论证均为书面解析证明，不提出新的形式验证主张。
