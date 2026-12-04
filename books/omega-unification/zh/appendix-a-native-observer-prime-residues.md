# 观察者商的素数留数

精确对数中心和方位角系数见上一节的观察者商分析。本附录沿同一个算术和推导中点表示，以及移位 ζ 零点处的留数轮廓。 [横向傅里叶配对的素数区间](appendix-a-native-observer-normalizer.md#ou-native-prime-normalizer-microscopic-prime)

## 整数根基的精确中点

在对数带上，中心化包可在每个整数乘积使用系数 $C_{\sqrt{\operatorname{rad}(n)}}(\operatorname{rad}(n))$，归一化后达到任意反对数精度。写 $g(n)=n/\operatorname{rad}(n)$。若 $g(n)>L^K$，则 $n$ 有平方约数 $h^2$，其中 $h\ge\sqrt{g(n)}$。原系数与中点系数均由 $O(Ld_3(n))$ 控制，故取充分大的固定 $K$，即可用此前的绝对平方约数界将这些整数去除到所需精度。

短 $m$ 倒数估计对 $\log k$ 与单位权仍有幂次节省，即使加入 $r\mid mk$，其中 $r$ 由 $L$ 的固定幂控制，截断与 $T$ 也至多相差固定对数幂。为此按 $j=\gcd(m,r)$ 分组，令 $k=(r/j)b$，在泊松步骤中使用未舍入的中心 $xj/r$。对数权只增加常数 $\log(r/j)$。在莫比乌斯卷积分解中写 $m=\prod_iF_i$，因子至多三个。条件 $\gcd(m,r)=j$ 只依赖于各 $\gcd(F_i,r)$。在约数格上作有限莫比乌斯反演，把它展开成 $\prod_i\mathbf1_{d_i\mid F_i}$ 的线性组合，系数总量为对数幂。以 $d_i\mid r$ 缩放每个 $F_i$，既保留无权因子，也只使尺度变化固定对数幂。中心与乘积尺度同除以 $\prod_i d_i$，故倒数相位大小一致。在 $M$ 与 $T$ 相差固定对数幂的范围，短 $m$ 证明的所有界均有固定幂次余量。例如两项 $M^{5/12}/(xj/r)^{1/4}$ 和 $M^{5/8}/((xj/r)T)^{1/4}$ 分别为 $T^{-1/12+o(1)}$ 和 $T^{-1/8+o(1)}$。其余项和泊松误差也保留幂次节省。

固定 $g\le L^K$。$g(n)=g$ 的精确指示函数为 $\mathbf1_{g\operatorname{rad}(g)\mid n}\mu^2(n/g)$，在整除条件之外取零。按 $h^2\mid n/g$ 展开无平方因子指示函数，在 $h\le L^J$ 截断。取充分大的 $J$ 后，绝对平方约数对的估计在累加所有 $g$ 后仍吸收尾部。保留的模数 $r=g\,\operatorname{lcm}(\operatorname{rad}(g),h^2)$ 都由固定对数幂控制。故受限短 $m$ 估计适用于整个固定 $g$ 的包。对 $n>1$，完整无权卷积仍逐点为零。取 $B_g=\sqrt{xg}$、$D_g=x/B_g$，可在长权重中减去 $\log B_g$。把 $m>D_g$ 换成 $k\le B_g$ 时，两端宽度都是对数幂，而改变的中心化对数权为 $O(L^{12}/T)$。先用已证的不受整除条件限制的短 $m$ 估计和同一端点计数，取公共截断 $B=D=\sqrt x$。再对该公共截断使用整除论证，便可在完整的固定 $g$ 包中更换截断。

当 $\mu(n/k)\ne0$ 时必有 $g(n)\mid k$，故 $C_B(n)=C_{B/g(n)}(\operatorname{rad}(n))$。置 $R=\operatorname{rad}(n)$、$f_R(v)=\sum_{d\mid R,d\le v}\mu(d)\log(d/v)$。它关于 $\log v$ 的斜率模长至多为 $2^{\omega(R)}$。从 $B_g/g$ 移到 $\sqrt R$，每个乘积的误差至多为 $2^{\omega(R)}|\log(x/n)|/2$，直接计数并归一化后有幂次节省。先前排除的大 $g$ 可用同一平方约数界恢复。

当 $R$ 有至少两种素因子时，取互补约数给出 $f_R(v)=\mu(R)f_R(R/v)$。所以在精确中点，所有奇数 $\omega(R)\ge3$ 的系数逐项消失，无需限制 $\omega(R)$ 的大小。若 $P>\sqrt R$ 整除 $R$，允许的约数来自 $R/P$，在 $R/P>1$ 时系数为 $-\Lambda(R/P)$。若 $\omega(R)\ge4$ 为偶数，写 $R=PS$，其中 $P$ 是最大素因子。按约数是否含 $P$ 分开，再对 $f_S$ 反射，得到精确系数 $-2 f_S(\sqrt R/P)$。对固定 $J$，若 $\sqrt R/L^J\le P\le\sqrt R$，则仅有 $d\le L^J$ 的约数参与。系数由 $O(\log L)$ 乘这些约数的个数控制。固定 $g,d$，对 $n=gdPb$ 施加此前倒数格点筛的单素数形式，$b$ 可遍历所有整数。每个单位区间和二进尺度有 $O(x/(gdTL))$ 个素数配置。按调和权累加 $g,d$，再累加尺度和核区间，并使用原方位角的等差数列界，得到 $O((\sqrt X/T)(\log L)^6/L^3)$，在 $X=T^2L^{2-\epsilon}$ 以内为 $o(V_L)$。因此对任意固定 $J$，剩余偶数组可限制到 $P<\sqrt R/L^J$。

对 $n>1$，完整的中点系数有精确积分式
$$
 C_{\sqrt R}(R)=\frac{\Lambda(n)}{2}
 +\frac1{2\pi}\int_0^\infty
       \Re\prod_{p\mid n}(p^{-iu}-p^{iu})\,\frac{du}{u^2}.
$$
确切地说，$f_R(v)$ 是 $\mu(d)(\log(d/v)-|\log(d/v)|)$ 全和的一半。完整对数和为 $-\Lambda(R)$。在 $v=\sqrt R$ 代入 $|\log(d^2/R)|$ 的余弦积分，常数项由 $\sum_{d\mid R}\mu(d)=0$ 相消，余弦和分解为上式乘积。该乘积的实部在奇数 $\omega(R)$ 时为零，并且 $\Lambda(R)=\Lambda(n)$、$-\mu(R)\Lambda(R)=\Lambda(R)$。

写 $A_u(n)=\prod_{p\mid n}(p^{-iu}-p^{iu})$。在 $\Re s>1$，其狄利克雷级数是 $\zeta(s+iu)/\zeta(s-iu)$ 乘以一个欧拉乘积，后者局部因子对 $u$ 一致为 $1+O(p^{-2\Re s})$。比较一次项 $p^{-s}(p^{-iu}-p^{iu})$ 即得。算术系数取实部，对应两个移位 $u,-u$ 的半和。适当增大固定 $C$，即可按任意反对数精度把积分限制在 $L^{-C}\le u\le L^C$。在单位区间上，Shiu 给出 $2^{\omega(n)}$ 的绝对和 $O((x/T)L)$。大 $u$ 尾部得到 $L^{-C}$，小 $u$ 尾部由两个正弦因子额外得到 $O(u^2L^2)$。紧支撑核和原方位角的等差数列求和保留这些估计。在 RH 下，Mellin 反演把两个商移到临界线右侧。极点高度 $\pm u$ 低于 Gevrey 权的正高度截断，故留数可忽略。剩余积分保留原中心相位和原方位角系数。

更精确地，记 $R_X=\sqrt X/T$。对 $u\le U_-\le1/L$，贡献除以 $V_L$ 为 $O(R_XU_-L\log L)$。用乘性权 $f(p^a)=\min(8,2\log p/L)$，在紧支撑窗上有 $|\Re A_u(n)|\le (uL)^2f(n)$，且 $\sum_{p\le2x}f(p)/p=O(1)$。由 Shiu 和原等差数列界即得。

对上尾部，令 $\kappa_0=4/\pi$ 为 $2|\sin|$ 的周期平均，取 $f_u(p^a)=2|\sin(u\log p)|$。固定 $D$，在 $u\le L^D$ 时，于 $L^{2D+4}$ 分割素数调和和。小素数至多贡献 $2\log\log L+O_D(1)$。其上由 RH 的素数计数与分部求和，在 $O(1)$ 误差内得到从 $(2D+4)\log L$ 到 $\log(2x)$ 的 $2|\sin(uv)|\,dv/v$ 积分。$uv\le1$ 的部分有界。其余部分经 $u$ 缩放后，去除平均的周期函数有有界原函数，给出上界 $\kappa_0\log(L/\log L)+O_D(1)$。由 Shiu、核区间和原等差数列界，$U_+\le u\le L^D$ 的贡献相对 $V_L$ 为 $O(R_X L^{\kappa_0-1}(\log L)^{3-\kappa_0}/U_+)$。$u>L^D$ 使用已证的绝对尾界。因此在 $X\le T^2L^{2-\epsilon}$ 时，对固定 $0<\epsilon<2$、$\nu>0$，只需保留 $L^{-2+\epsilon/2-\nu}\le u\le L^{4/\pi-\epsilon/2+\nu}$。

连续积分轮廓还可移至 $\Re s=1/4+\delta$，其中 $0<\delta<1/12$ 固定。记 $q=p^{-s}$、$\alpha=p^{-iu}$、$\beta=p^{iu}$，上述欧拉余因子的 $q^2$ 系数为 $1-\alpha^2+\alpha-\beta$，$q^3$ 系数为 $2-\alpha^2-\beta^2$。提取因子
$$
\frac{\zeta(2s)\zeta(2s+iu)}{\zeta(2s+2iu)\zeta(2s-iu)}
\frac{\zeta(3s)^2}{\zeta(3s+2iu)\zeta(3s-2iu)} .
$$
剩余局部因子为 $1+O(p^{-4\Re s})$。在左线，函数方程把原商反射到临界线右侧，二倍和三倍变量也在临界线右侧。归一化左线误差为 $x^{-1/4+\delta}T^{o(1)}$。在 $\pm T^{1/3}$ 和 $\pm T^2$ 附近选分母的避零高度，再对两个商将横边各平移 $\pm u$。对邻近零点纵坐标的 $\log^+(1/|t-\gamma|)$ 之和取平均，再积分局部部分分式公式，可在所选高度上给出整条带内倒数的多项式界。Gevrey 权使横边及合并后的低高度留数可忽略。余项是 $x^s H_T(s)\zeta(s\pm iu)E_{\pm u}(s)/\zeta(s\mp iu)$ 在 $s=\rho\pm iu$ 的精确留数，其中 $H_T$ 是紧支撑核的 Mellin 权。每个方向以 $du/(4\pi u^2)$ 加权。剩余符号和保留原方位角系数及零点的精确重数。

## 整数中点给出纯 ζ 商

先在对数带上取公共截断 $B=D=\sqrt x$，已有短 $m$ 界适用。中心化截断替换仅发生在 $m,k$ 接近 $\sqrt x$ 的对数幂宽条带内，且改动的对数权为 $O(L^{12}/T)$。对紧支撑窗内的每个 $n$，$C_B(n)$ 关于 $\log B$ 的斜率模长至多为 $d_2(n)$。故在算术系数中把 $\sqrt x$ 换成 $\sqrt n$，每个乘积的误差至多为 $d_2(n)|\log(x/n)|/2$，计数和归一化后有幂次节省。

写 $b_u(n)=\sum_{d\mid n}\mu(d)e^{iu\log(d^2/n)}$。完整中点系数有精确形式
$$
 C_{\sqrt n}(n)=\frac{\Lambda(n)}{2}+\frac1{2\pi}\int_0^\infty \Re b_u(n)\,\frac{du}{u^2}
 \qquad(n>1).
$$
对全体约数求 $\mu(d)(\log(d/\sqrt n)-|\log(d/\sqrt n)|)$ 的半和，等于受限的下半和。对数部分为 $-\Lambda(n)/2$，绝对值的余弦公式给出带正号的积分。取互补约数改写成 $C_{\sqrt n}(n)$ 时再加上 $\Lambda(n)$。在 $\Re s>1$，$b_u$ 的级数恰为 $\zeta(s+iu)/\zeta(s-iu)$。因此完整带符号包可以使用纯 ζ 商。

在 $p^a$、$a\ge1$ 处，系数为 $p^{-iu(a-1)}(p^{-iu}-p^{iu})$。故 $|b_u(n)|=|A_u(n)|$，同一大移位截断仍成立。对 $u\le1/L$，先前的实部上界也可沿用。有至少两个不同素因子时，两个小正弦因子即可。素数幂处的实部额外得到 $u\log(n/\operatorname{rad}(n))$ 的正弦因子，在素数处为零。因此保留的对数移位区间不变。纯商的轮廓现在可以移到任意固定负半整数实部。函数方程给出左线上的商界，平凡零点及其余低高度极点一并落入 Gevrey 尾部。在单零点处，保留的单方向表达式为 $x^{\rho+iu}H_T(\rho+iu)\zeta(\rho+2iu)/\zeta'(\rho)$。在重零点处使用纯商的精确留数。

对 $u\le U\le1/L$ 以及固定 $j\ge2$，当 $\omega(n)\ge j$ 时，局部界给出 $|\Re b_u(n)|\le(uL)^j f(n)$，其中 $f(p^a)=\min(8,2\log p/L)$。Shiu 和原等差数列界使积分后的贡献相对 $V_L$ 为 $O((\sqrt X/T)(UL)^{j-1}\log L)$。若 $\omega(n)=3$，根基商产生的额外正弦因子给出 $j=4$ 的同类界。对素数幂直接计数方根即可。若 $\omega(n)=2$ 且 $n$ 有平方因子，先用平方约数界去除大的根基商。仅余 $n=Pp^a$，其中 $P$ 为素数、$a\ge2$、$p^a$ 至多为对数幂。积分权为 $O(U\log p\log P)$。对 $x/p^a$ 使用 Shiu，再用 $\sum\log p/p^a<\infty$，得到相对界 $O((\sqrt X/T)U\log L)$。所以对固定 $0<\epsilon<2$、$\nu>0$，当 $X\le T^2L^{2-\epsilon}$ 且 $U\le L^{-(4-\epsilon/2)/3-\nu}$ 时，该小移位部分归约为无平方因子的双素数乘积。其精确积分权是在保留端点间的 $-4\int\sin(u\log p)\sin(u\log P)\,du/u^2$。对 $p<P$，它由 $O(UL\log p)$ 控制，故已有端点筛法适用。剩余带符号估计涉及中间素因子范围和较大移位。

平滑中点覆盖任意固定多项式范围内的原中心。取支撑于 $[-1,1]$、质量为一的偶光滑函数 $\phi$，置 $h=T^{-1/4}$、$\phi_h(v)=\phi(v/h)/h$，并把中点式的 $|v|$ 换成 $A_h(v)=(|\cdot|*\phi_h)(v)$。新系数为 $\frac14\sum_{mk=n}\mu(m)[\log(k/m)-A_h(\log(k/m))]$。它和精确中点的差为 $O(hd_2(n))$，在 $x\ll T^2$ 的紧支撑和内有幂次节省。较大的 $x$ 使用它与 $\Lambda(n)$ 的差，此时内权为 $w_h(v)=(v+A_h(v))/4$。该权在 $v\le-h$ 时为零。因此在紧支撑窗上 $m\le\sqrt x\exp((h+L^{12}/T)/2)$。取充分大的固定 $C_0$，在 $x\ge C_0T^2$ 时，余因子尺度 $x/m$ 超过 $T$ 的充分大常数倍。在此前的非驻相泊松证明中，新增振幅关于缩放后余因子的 $j$ 次导数为 $O_j(L^C h^{-j})$。相位导数在固定缩放支撑上至少为 $T/\operatorname{poly}(L)+|\ell|x/m$ 的常数倍。反复分部积分吸收 $h^{-j}$ 的损失，对任意固定多项式上限都有任意反幂节省。

由 $\phi$ 的偶性，$A_h$ 的余弦公式在纯商积分中恰好插入 $\widehat\phi(hu)$。对任意固定的 $P_0$，当 $x\le T^{P_0}$ 时，取充分大的固定 $M$，两个正弦因子的上界和紧支撑可去除 $u<T^{-M}$。$\widehat\phi$ 的快速衰减以任意反幂精度去除 $u>T^{1/4+\delta}$，其中 $0<\delta<1/12$ 固定。低极点移位后仍在 Gevrey 尾部，每个方向的高零点留数以 $\widehat\phi(hu)\,du/(4\pi u^2)$ 加权。因此纯留数表示覆盖全部原角频率。若在有界临界中心只要求任意反对数精度，可改用紧支撑 Gevrey-2 的 $\phi$，取充分大的固定 $B_0$ 并置 $h=L^{-B_0}$。用 Shiu 控制单位区间内的中点误差，再由 $\widehat\phi(hu)\ll\exp(-c\sqrt{hu})$，对任意固定 $\nu>0$，所有多项式有界中心均可取 $u\le L^{B_0+2+\nu}$。

## 大移位的带符号估计

完整纯商积分在全部多项式角频率上可取同一个固定移位上限。对任意固定对数带 $x\le T^2L^{C_0}$ 和任意固定 $\kappa>0$，只需保留 $u\le O(L^{-1}(\log L)^{1+\kappa})$。两种截断都在原中心及原方位角系数下达到任意反对数精度。

在对数带使用上述紧支撑平滑中点，并按移位作平滑二进分割。对尺度 $U$，先对 $\Re b_u(n)$ 中的余弦作积分，得到
$$
 \frac{G_U(w)}U,\qquad
 G_U(w)=\int a(v)\widehat\phi(hUv)\cos(Uvw)\,\frac{dv}{v^2},
 \qquad w=\log(m/k).
$$
其中 $a$ 的支撑为固定的正紧区间。密度与截断均选固定的紧支撑 Gevrey 类，阶数 $1<s<1+\kappa$。缩放乘子的导数估计对 $hU$ 一致。确切地说，$\widehat\phi(zv)$ 的 $j$ 次导数是 $z^j$ 乘紧支撑函数 $t^j\phi(t)$ 的变换。分部积分 $j$ 次给出 $(zv)^{-j}$，Leibniz 公式把导数控制在 $C^{j+1}(j!)^s$ 内。因此一致有 $G_U(w)\ll\exp(-c(U|w|)^{1/s})$ 和 $G_U'(w)\ll U$。

加入支撑于 $|w|\le\delta L$ 的平滑平衡截断，其中固定 $\delta>0$ 充分小，并在半个区间内恒为一。在平坦区外，当 $U\ge L^{-1}(\log L)^{1+\kappa}$ 时，指数因子小于任意固定反对数幂。单位区间上的 Shiu 界把紧支撑的绝对 $d_2$ 和控制为 $O((x/T)L\log L)$，故即使计入 $1/U$，远离平衡区的部分在归一化和原方位角求和后也可忽略。

在平衡区置 $v=T\log(mk/x)$，于是 $w=\log(m^2/x)-v/T$。含截断的平衡乘子 $G_U(w)/U$ 的导数为 $O(1+1/(UL))$。在整数包中把它冻结于 $\log(m^2/x)$，每项误差为 $O(L^{12}/T)$。对二进 $m$ 尺度 $M$，有 $O(M+xL^{12}/T)$ 个整数对。由支撑 $M\ll\sqrt{x}T^{\delta/2}$，归一化后冻结误差有幂次节省。剩余为已证的单位权短 $m$ 包，只多了关于 $m$ 具有对数幂变差的平滑乘子。其范围比原加强截断小一个幂次。对二进区间用分部求和，即可将平衡部分控到幂次精度。Poisson 步骤之前的区间仍使用原非驻相估计。

在更高的中心，用固定偶紧支撑密度的 $N=\lfloor c\log(x/T^2)\rfloor$ 重卷积，其中 $0<c<1$ 固定。支撑 $[-N,N]$ 使互补余因子尺度至少为 $\sqrt{x}e^{-N/2-o(1)}$，故同一非驻相中点换算仍成立。移位权为 $\widehat\phi(u)^N$。选固定 $U_*$，使 $q=\sup_{u\ge U_*}|\widehat\phi(u)|$ 满足 $c\log(1/q)>1/2$。Shiu 给出的紧支撑绝对界使上尾部为 $O((x/T^2)^{-\eta_1}\log L)$，其中 $\eta_1>0$ 固定。增大 $C_0$，即可在 $x\ge T^2L^{C_0}$ 按所需反对数精度使用同一个 $U_*$。在有界的临界中心，先前的下尾界也允许取 $u\ge L^{-1}(\log L)^{-1-\kappa}$。剩余带符号估计在这些保留移位上使用原方位角权重。

### 从正高度零点和到偶阶算术矩

令 $\Phi(s)=H_T(s)\sum_m a_m x_m^{s-1/2}$ 使用原正高度紧支撑核和原系数。固定移位上限 $U_*>0$，取多项式中心范围 $T^\beta\le x_m\le T^C$，其中 $0<\beta<C$ 固定。沿用上面的对数和平均，为未移位的分母选取好高度 $h_0\in[T^{1/3},T^{1/3}+1]$ 和 $h_1\in[T^2,T^2+1]$。记 $h_0<\Im\rho<h_1$ 内的配对留数和为 $P_{\rm clip}(u)$。对各符号 $\epsilon=\pm1$ 置 $s=w+\epsilon iu$，矩形上的被积函数为
$$
 \Phi(w+\epsilon iu)\frac{\zeta(w+2\epsilon iu)}{\zeta(w)}.
$$
在 $|\Re u|\le U_*+1$、$|\Im u|\le\eta=1/16$ 内，分子极点都在 $h_0$ 以下，矩形中的分母零点高度固定。实移位时，$s$ 变量的两条横边各移位 $\epsilon u$。按分母零点处的实际极点阶数计算留数，计入分子零点的消去。

竖边取 $3/2$ 和 $-D-1/2$，其中 $D$ 为固定正整数。固定条带上的 ζ 多项式界和好高度上的倒数界把横边的被积函数控制在 $T$ 的固定幂内。在 $-1/2$ 左侧，函数方程也给出倒数界。倾斜后的 Gevrey 核使横边积分和两条竖线落在矩形外的部分小于任意指定的 $T$ 的负幂，且在上述移位条带上一致。有界移位不改变高度间隔。对超过 $T^2$ 固定倍数的 $|t|$ 用分部积分给出可积衰减。

在整条左竖线上，函数方程和 Stirling 公式给出 $\left|\zeta(w+2\epsilon iu)/\zeta(w)\right|\ll_{D,U_*}(2+|t|)^{4\eta}$。反射后的参数落在绝对收敛域，竖线的紧段与平凡零点保持固定距离。紧支撑核的固定阶导数具有对数幂界，故对核作分部积分可知 $H_T(w+\epsilon iu)(2+|t|)^{4\eta}$ 的 $L^1$ 范数为 $O_{D,U_*}(T^{4\eta}L^{C_D})$。因子 $x_m^{-D-1+\eta}$ 使得对任意给定 $N$ 取充分大的 $D$ 后，整条左线积分为 $O_{N,U_*,\beta}(T^{-N}\sum_m|a_m|)$。

改回 $s$ 变量后，把整条右竖线移回 $\Re s=3/2$。移动时全部 ζ 参数的实部都大于一。配对的 Mellin 积分为
$$
 {\cal A}(u)=2\sum_m\frac{a_m}{\sqrt{x_m}}\sum_n
 K(T\log(n/x_m))\sum_{d\mid n}\mu(d)\cos(u\log(d^2/n)).
$$
差 $P_{\rm clip}-{\cal A}$ 在移位条带上为偶全纯函数，在零点取值为零。此时闭合积分的被积函数 $2\Phi$ 为整函数，而 Dirichlet 侧只在 $n=1$ 处有支撑，大 $T$ 时位于紧窗之外。在零点附近施用 Cauchy 估计，其余区间使用一致误差界，得到
$$
 P_{\rm clip}(u)={\cal A}(u)+O_{N,U_*,\beta}(u^2T^{-N}\sum_m|a_m|)
 \qquad (|u|\le U_*).
$$
该误差乘 $du/u^2$ 后可积分至零。同一固定移位范围也覆盖使用卷积截断的高中心。

在对数中心带 $T^2/L^4\le x_m\le T^2L^C$ 中，取保留端点 $0\le u_0\le U\ll L^{-1}(\log L)^{1+\kappa}$ 和原中点乘子 $W$，其中 $|W|\le1$。记 $M_{2j}(n)=\sum_{d\mid n}\mu(d)\log^{2j}(d^2/n)$。紧窗内 $\log n\le3L$，故实余弦展开到 $2J$ 阶的总误差不超过 $2d_2(n)(3Lu)^m/m!$，其中 $m=2J+2$。乘 $W(u)\,du/u^2$ 积分后，误差不超过 $2d_2(n)U^{-1}(3LU)^m/((m-1)m!)$。把 $U^{-1}(3LU)^m$ 写成 $3L(3LU)^{m-1}$，取 $m-1\ge6e LU$ 后，幂与阶乘之比不超过 $2^{-(m-1)}$。再取 $m-1\ge c_A\log L$，即可在计入紧窗 $d_2$ 和及原方位角系数的对数幂界后，达到任意指定的逆对数精度。因此只需 $J=O_A(LU+\log L)$ 项。每个 $M_{2j}$ 的系数为 $2(-1)^j/(2j)!$ 乘精确积分 $\int_{u_0}^{U}W(u)u^{2j-2}\,du$。

对 $n>1$ 置 $r=\omega(n)$、$\ell_p=\log p$ 及 $\delta=\log(n/\operatorname{rad}(n))$。约数矩的指数生成函数为 $(-2)^r e^{-\delta z}\prod_{p\mid n}\sinh(\ell_p z)$。其偶部为 $2^r\prod_{p\mid n}\sinh(\ell_p z)$ 乘 $\cosh(\delta z)$（$r$ 为偶数）或 $\sinh(\delta z)$（$r$ 为奇数）。全部偶阶矩非负。对 $j\ge1$，严格为正当且仅当 $r\le2j$，且 $r$ 为偶数或 $\delta>0$。二阶时得到 $M_2=4(\Lambda*\Lambda)$。每个算术和均保留带符号紧支撑核与复方位角系数。

#### 平方自由支撑与双素数端点

取 $T^2/L^4\le x\le X\le T^2L^{2-\epsilon}$，其中 $0<\epsilon<2$，记 $R_X=\sqrt X/T$、$V_L=L^{-2}\log L$。置 $g=n/\operatorname{rad}(n)$，并按乘法定义 $f_u(p^a)=2|\sin(u\log p)|$。分解 $b_u(n)=(-2i)^{\omega(n)}e^{-iu\log g}\prod_{p\mid n}\sin(u\log p)$ 表明，平方自由且 $\omega(n)$ 为奇数时配对系数恒为零。

由原带权平方因子估计，取充分大的固定 $B$，可按任意指定逆对数精度删去 $g>L^B$。此时 $n$ 有平方因子 $d^2\ge g$。每个余弦减去 $1$ 后，对 $\min(1,(3Lu)^2)/u^2$ 积分可知权重为 $O(Ld_2(n))$。保留 $g\le L^B$ 后，任意 $p^a\parallel n$、$a\ge2$ 都满足 $p^a\le L^{2B}$。单独的素数幂由两个正弦因子给出积分界 $O(UL^2)$。逐指数数根，每个单位窗内有 $O(L+\sqrt x/T)$ 个素数幂，归一化后有幂次节省。

对其余非平方自由项写 $n=p^a m$，其中 $a\ge2$、$m>1$、$p\nmid m$，并对全部此类分解取上界。$u\le1/L$ 时用 $f_u(m)\le (uL)f_L(m)$，其中 $f_L(p^a)=\min(8,2\log p/L)$，它的素数调和和为 $O(1)$。$u\ge1/L$ 时，在 $e^{1/u}$ 处分开 $f_u$ 的素数调和和，得到上界 $2\log(1+uL)+O(1)$。因此在 $x/p^a$ 的每个单位窗上，Shiu 界给出上部区间的 $f_u(m)$ 总量为 $O(x(1+uL)^2/(p^a TL))$。两个区间都满足 $\sum_{p,a\ge2}f_u(p)/p^a\ll u$。下部区间积分后每个单位窗为 $O(x/(TL))$。若 $U\ge1/L$，上部区间为 $O((x/(TL))\int_{1/L}^U(1+uL)^2\,du/u)$。对核的单位窗求和并应用原方位角等差数列和归一化，得到 $O(V_L(R_X/L)\log L(1+UL)^2)=o(V_L)$。该估计适用于任意保留子区间和 $|W|\le1$。

平方自由 $n=pq$ 的配对系数是 $-8\sin(u\log p)\sin(u\log q)$，故积分的模至多 $8U\log p\log q$。

对任意固定 $\eta>0$ 取 $W_1=L^{\epsilon/2}/(\log L)^{2+\kappa+\eta}$。设 $p\le q$。Shiu 界配合 $\sum_{p\le e^{W_1}}\log p/p=O(W_1)$ 可删去 $p\le e^{W_1}$。在另一端 $p\ge T e^{-W_1}$，对 $p\ge T^{2/3}$ 一致成立的倒数相位 Selberg 筛给出每个二倍区间、每个单位窗 $O(x/(TL^2))$ 对素数。区间数为 $O(1+W_1+\log L)$。计入积分权、核与原方位角求和后为 $O(V_L U R_X(1+W_1+\log L)\log L)=o(V_L)$。剩余带符号和具有平方自由支撑，包含较小素因子处于中间范围的双素数，以及至少四个且为偶数个不同素因子的乘积。

### 由标记素因子的对数判定删项

在 $T^2/L^4\le x\le X\le T^2L^{2-\epsilon}$ 内保留原系数、核与归一化，其中 $0<\epsilon<2$，记 $R_X=\sqrt X/T$、$V_L=L^{-2}\log L$。保留区间满足 $U\ll L^{-1}(\log L)^{1+\kappa}$ 与 $|W(u)|\le1$。在平方自由支撑上按乘法定义 $f_u(p^a)=2|\sin(u\log p)|$，则 $|2\Re b_u(n)|\le2f_u(n)$。

固定 $r\ge1$ 和 $0<\eta<1$。令 $\mathcal P_i$ 为素数集合，记 $H_i=\sum_{p\in\mathcal P_i}(\log p)/p$。考虑含不同素因子 $p_i\in\mathcal P_i$ 的整数，其中标记乘积 $d$ 满足 $d\le T^{1-\eta}$。该类的原归一化和为
$$
 O_{r,\eta}\!\left(V_L R_X\log L\,(1+UL)^{r-1+4/\pi}
                      \prod_{i=1}^r\frac{H_i}{L}\right).
$$
对每种分解 $n=dm$，余因子 $m>1$ 与 $d$ 互素。单位对数窗给出位于 $y\asymp x/d$ 的余因子区间，长度为 $\asymp y/T$。因 $y\gg T^{1+\eta}/L^4$，区间长度至少是 $y$ 的固定幂，故 Shiu 界对标记元组一致。对 $u\le1/L$，用 $f_u(m)\le(uL)f_L(m)$，其中 $f_L(p^a)=\min(8,2\log p/L)$ 的素数调和和有界。对 $u\ge1/L$，$f_u$ 的素数调和和至多为 $(4/\pi)\log(1+uL)+O(1)$。不超过 $e^{1/u}$ 的素数由对数加权素数调和界给出 $O(1)$。在 $e^{1/u}$ 以上，RH 的素数计数界和分部求和把素数和化为 $\int_{1/u}^{\log(2y)}2|\sin(uv)|\,dv/v$，误差一致有界。周期函数 $2|\sin t|$ 的均值为 $4/\pi$，减去均值后有有界原函数。

对每个标记因子求和时使用 $f_u(p_i)/p_i\le2u(\log p_i)/p_i$。由乘法性和 Shiu 界，每个单位窗的总权至多为 $(x/(TL))u^r\prod H_i$ 乘下部移位区间的 $O_r(uL)$ 或上部区间的 $O_r((1+uL)^{4/\pi})$。计入 $u^r$ 后，按 $|W(u)|du/u^2$ 积分给出 $O_r(L^{1-r}(1+UL)^{r-1+4/\pi})$。核的单位窗总权为 $O(\log L)$。再除以 $\sqrt x$，乘原 $T/N(T)$ 归一化，并用 $c_x$ 的等差数列界，即得上式。取绝对上界时允许同一整数的多个标记分解。

仅用对数即可得到删项判据。对固定 $r$ 和 $\delta>0$，若一类平方自由整数分别含有 $r$ 个不同素因子满足
$$
 \prod_{i=1}^r\log p_i\le Z,\qquad
 1\le Z\ll \frac{L^{r-1+\epsilon/2}}
                  {(\log L)^{\,r+(r-1+4/\pi)(1+\kappa)+\delta}},
$$
则该类贡献为 $o(V_L)$。先要求 $d\le T^{1-\eta}$，从 $\log 2$ 起把每个 $\log p_i$ 分入二倍区间。第 $k$ 个区间的素数调和权为 $O(2^k)$。按区间编号之和分组，在乘积不超过 $Z$ 的固定倍数的区间组上求和，得到总调和权乘积之和 $O_r(Z(1+\log(2Z))^{r-1})$。代入上式节省 $(\log L)^{-\delta}$。若元组超过乘积上限，移除对数最大的因子，此时大小为 $k$ 的元组中最大对数至少为 $(1-\eta)L/k$。继续至满足上限。若只余一个因子，其对数为 $O_r(Z/L^{r-1})=o(L)$，因此过程至少保留一个因子。停止时的大小记为 $k$，归一化门槛为 $O_r(Z/L^{r-k})/L^k$，两处对数损失都至多为原 $r$ 的损失。对所有可能的 $k$ 求和即得判据。

特别地，对固定 $0<\delta<1/2+\epsilon/4$，含有两个均小于 $\exp(L^{1/2+\epsilon/4-\delta})$ 的不同素因子就可删去。只标记一个因子时，只要整组中间因子窄区间的素数调和权满足 $r=1$ 的门槛，且标记素数至多为 $T^{1-\eta}$，也可删去该组。

### 四素因子的精确中点权

对四个不同素数的平方自由乘积，记它们的对数为 $a\le b\le c\le d$。完整尖锐中点系数为
$$
 C_{\sqrt n}(n)=\min\{2a,\max(0,a+b+c-d)\}.
$$
置 $B_\ell=\mathbf 1_{[-\ell,\ell]}$、$F=B_a*B_b$、$G=B_c*B_d$ 及 $H=F*G$。在角频率 Fourier 约定 $\widehat B_\ell(u)=2\sin(\ell u)/u$ 下，有 $2\Re b_u(n)=2u^4\widehat H(u)$。中点恒等式及 Fourier 反演给出 $C_{\sqrt n}(n)=-H''(0)/2$。$F'$ 与 $G'$ 为奇函数，在各自的正半轴区间 $(b-a,b+a)$ 和 $(d-c,d+c)$ 上等于 $-1$，在正半轴的其余部分等于零。两导数的卷积就是连续的二阶导 $H''$。其零点值为两区间交长的负两倍，故得到上述公式。系数为正当且仅当最大素因子小于其余三个的乘积。

对任意偶数个不同素因子，同一 Fourier 反演给出 $C_{\sqrt n}(n)=-H^{(r-2)}(0)/2$，其中 $H$ 是 $r$ 个区间指示函数的卷积。四素因子的符号依赖该因子数。六素数组 $(2,3,5,7,11,13)$ 和 $(2,3,5,7,11,2297)$ 的权分别为 $\tfrac12\log(13^4/(2^8 3^4 5^4))<0$ 和 $\log(2310/2297)>0$。在原有限和中逐个纳入满足 $k^2\le n$ 的约数 $k$ 即得这两个精确值。

对四素因子类，用 $[-h,h]$ 上的偶概率密度作完整中点平滑，每个权的变化至多为 $4h$。这是对十六个约数项分别应用绝对值平滑的 $h$ 界。单位窗计数和原方位角归一化给出总误差 $O(V_LhR_X\log L)$。若单独截取该类的移位积分，则需要该类自身的尾界。上式给出完整算术权的精确值。

该权也等于满足四个素因子均在 $[e^{\lambda/2},\sqrt n\,e^{-\lambda/2}]$ 内的 $\lambda\ge0$ 的区间长度。在中心 $x$ 的核窗内，把 $\sqrt n$ 换成 $\sqrt x$ 对此长度的改变量至多为 $|\log(n/x)|$，总误差有幂次节省。置 $P_j(x,\lambda;t)=\sum_{e^{\lambda/2}\le p\le\sqrt x e^{-\lambda/2}}p^{-ijt}$。Newton 恒等式把不同四素数乘积之和写成
$$
 E_4(x,\lambda;t)=\frac{P_1^4-6P_1^2P_2+3P_2^2+8P_1P_3-6P_4}{24}.
$$
对原符号 $K(v)=\int w(r)e^{-irv}\,dr$，中心 $x$ 的完整四素因子核和为 $T^{-1}\int_0^{(\log x)/2}\int_{\mathbb R}w(t/T)x^{it}E_4(x,\lambda;t)\,dt\,d\lambda$，误差即上面的冻结误差，再对原方位角系数求和。每个乘积只计一次。素数区间及高度相位均使用原精确中心。

### 互补约数间隙

对偶数个不同素因子的平方自由乘积，记各素因子对数为 $\ell_i$，任取一对 $a,b$。固定其余因子的符号，记其带符号对数和为 $H$、符号积为 $\epsilon_*$。完整尖锐中点权为
$$
 C_{\sqrt n}(n)=-\frac12\sum_{\rm 补集}\epsilon_*
       \left|[-a,a]\cap[-H-b,-H+b]\right|.
$$
事实上，系数为遍历约数的 $|\log(d^2/n)|$ 带符号和乘 $-1/4$。固定补集符号后，对 $|H|$ 作宽为 $2a,2b$ 的二重中心差分，等于区间交长的两倍。对分布二阶导数 $2\delta_0$ 积分即可。若尖锐系数非零，每一对素因子都必须允许 $R=n/(p_ip_j)$ 有约数 $d$ 满足 $|\log(d^2/R)|<a+b$。固定一对时，交长至多为 $(a+b-|H|)_+$。

若有间隙，同一判据也可删去保留移位。固定 Gevrey 阶 $1<s<1+\kappa$，取 $B=L/(\log L)^\theta$，其中 $0<\theta<1+\kappa-s$。若某一对在所有补集符号下都满足 $|H|\ge a+b+B$，尖锐权为零，全部约数相位的模均至少为 $B$。在 $[-h,h]$ 的完整平滑保持这些绝对值。对每个省略的二倍上尾尺度 $U_j\ge U\asymp L^{-1}(\log L)^{1+\kappa}$，一致 Gevrey 界给出每个约数相位的代价 $O(U_j^{-1}e^{-c(U_jB)^{1/s}})$。计入紧窗 $d_2$ 界及原方位角求和后，仍为任意指定的逆对数精度。间隙条件至少需要四个素因子。对 $0\le u\le1/L$，用正弦乘积界 $(uL)^4 f_L(n)$，其中 $f_L$ 的素数调和和有界。由 Shiu 界和到 $u_0$ 的积分，归一化下尾为 $O(V_L R_X\log L\,(u_0L)^3)$。当 $u_0\le L^{-2+\epsilon/2-\nu}$、固定 $\nu>0$ 时为 $o(V_L)$。这一删项保留原移位范围及原方位角权。

例如六个素因子的对数在 $(0.01,0.01,0.22,0.31,0.62,0.83)L$ 的有界误差内，首对的对数和为 $0.02L+O(1)$。末四项最接近其总和一半的子集和为 $0.93L$ 和 $1.05L$，允许有界误差。因此其带符号对数间隙至少为 $0.12L+O(1)$。全部素因子对数均与 $L$ 同阶，最大的也小于总和的一半。固定倍率区间内可选不同素数实现这些大小。此例提供了超出占优素因子和小对数条件的间隙删项。

### 中间素因子的联合平方平均

保留原紧支撑核 $K(v)=\int w(r)e^{-irv}\,dr$，其中 $0\le w\le1$、$A=L^{12}$、$a_0=L^{-6}$，且 $K$ 的支撑为 $[-A,A]$。在原中心的一组 $X\le x_m<2X$ 内置 $A_a(t)=\sum_m a_m x_m^{-1/2+it}$ 与 $\sigma(a)^2=\sum_m|a_m|^2$。取分别位于 $[M,2M)$ 和 $[Q,2Q)$ 的原长短素数区间，其中 $MQ\asymp X$。设 $e^W\ll M\ll T e^{-W}$、$W/\log L\to\infty$、$W=o(L)$。该范围覆盖剩下的中间素因子。记 $P'_M$、$Q'_Q$ 为相应无权素数多项式对物理高度的导数。

展开 $\int w(t/T)|A_a(t)P'_M(t+\alpha)|^2\,dt$ 后，只有中心比与素数比的对数差至多 $A/T$ 的项可能留存。对不同中心及其比值 $k=x_n/x_m$ 或倒数，必须有 $|p'-kp|\le\delta=CMA/T$。取互素的逼近 $f/q$，使 $1\le q\le D=\lfloor\sqrt{T/A}\rfloor$ 且 $\theta=qk-f$ 的模至多为 $1/D$。若 $q\ge e^{W/4}$，把 $p$ 分为每段至多 $q$ 个连续整数的区间。在每段，以各段起点为偏移，有理步长 $f/q$ 的累计误差至多 $1/D$。不同的有理剩余使每段只有 $O(q\delta+q/D+1)$ 个候选。利用 $q\delta\le D\delta\ll M\sqrt{A/T}$ 及 $M\gg e^W$，合计 $O(M e^{-cW})$，其中 $c>0$ 固定。

若 $q<e^{W/4}$，置 $j=qp'-fp$，则 $|j-\theta p|\le q\delta=o(1)$。当 $j=0$ 时，素性和 $p>q$ 强制 $q=f=1$、$p'=p$。不同原中心满足固定框架分离界 $|\log(x_m/x_n)|\gg L^{-C_0}$，故排除 $|k-1|\le1/D$。于是 $j\ne0$，而任一候选给出 $M|\theta|\gg1$。可能的 $j$ 有 $O(M|\theta|)$ 个。每个 $j$ 给出 $p$ 模 $q$ 的一个剩余类和长度为 $O(q\delta/|\theta|)$ 的区间。合计 $O(M|\theta|+M\delta)=O(M e^{-cW})$。相同中心时只留 $p=p'$。中心数及素数对数权皆至多为 $L$ 的固定幂，因此联合平方范数为
$$
 T(1-a_0)\left(\sum_m\frac{|a_m|^2}{x_m}\right)
             \left(\sum_{p}(\log p)^2\right)
 +O\!\left(\frac{TM}X e^{-c'W}\sigma(a)^2\right),
$$
其中 $c'>0$ 固定。移位和原素数区间的尖锐切口均保留该界。

RH 给出长因子界 $\int w(t/T)|Q'_Q(t+\beta)|^2\,dt\ll TQL^2$。在对数线上把在 $\log n$ 的 $\Lambda(n)$ 原子减去密度 $e^y$，得到限制于长区间的有号测度。用半径 $s=c_1/T$ 的对称区间指示作卷积，其中 $c_1>0$ 固定且充分小。Fourier 乘子在 $|t|\le3T$ 上的模至少为常数乘 $T^{-1}$。Plancherel 把高度积分控制为短乘法窗增量平方积分的 $T^2$ 倍。在内段，显式公式把这些增量写成零点项 $e^{y/2}m_\gamma e^{i\gamma y}(e^{s\rho}-e^{-s\rho})/\rho$ 及可忽略的平凡项。计入重数前的系数界为 $O(\min(s,(1+|\gamma|)^{-1}))$。对 $y$ 用光滑上界，其 Fourier 核在单位纵坐标区间间可和。因此内段平方积分至多为
$$
 O\!\left(Q\sum_{k\in\mathbb Z}\log^2(2+|k|)
                    \min(s,(1+|k|)^{-1})^2\right)
      =O(QL^2/T).
$$
该界也保证零点展开的平方平均收敛。两个裁剪边缘数整点给出 $O(Q^2L^2/T^3)$。恢复密度项在 $a_0T/2\le t\le2T$ 中的平方范数为 $O(Q^2L^6/T)$，可由 $Q/T^2\ll L^2e^{-W}$ 吸收。逐指数用 Chebyshev 界，高次素数幂的逐点总量是 $O(\sqrt Q)$。外部高度由 Gevrey 权给出的 $T e^{-c_2L^3}$ 乘平凡平方界控制。以上界在保留移位的 $|\alpha|,|\beta|\le U_*$ 上一致。

原方位角系数在任意对数区间内还有更强的平方界。固定一个图族。每个二倍尺度 $s$ 的系数为 $O(L^{-2})$，宽频率满足 $|m_{\rm long}|\ll1/s$ 与 $|j|\ll Ls$。两个尺度 $s\le v$ 的公共宽频率对有 $O((1+1/v)(1+Ls))=O(Ls/v)$ 个，其中用了固定裁剪。固定宽频率对后，$\log x_m$ 按固定短轴素数的对数递增。长度为 $H$ 的对数区间内有 $O(1+H)$ 个相应整数指标。因此两个尺度限制后的系数内积的模至多为 $O((1+H)s/(vL^3))$。对二倍尺度之比求和，再在有限个图族之间用 Cauchy–Schwarz，得到
$$
 \sum_{\log x_m\in I}|a_m|^2\ll \frac{(1+|I|)\log L}{L^3}.
$$
特别地，一个中心壳满足 $\sigma(a)^2\ll(\log L)/L^3$。

在两个素因子范数之间用 Cauchy–Schwarz，得到
$$
 \left|\int w(t/T)A_a(t)P'_M(t+\alpha)Q'_Q(t+\beta)\,dt\right|
 \ll T L\sqrt{\log(2M)}\,\sigma(a)
 \ll T\sqrt{\frac{\log(2M)\log L}{L}}
 \ll T\sqrt{\log L}.
$$
原中心处各区间的带符号总和仍需进一步抵消以达到 $o(V_L)$。

#### 小端点的带符号删项

取 $Z=o(L^{1/3})$。在原中心直到 $T^2L^{2-\epsilon}$ 的范围内，$n=pq$、$p<q$ 且 $\log p\le Z$ 的贡献为 $o(V_L)$。在 $\sqrt n$ 以下仅有约数 $1,p$，两项给出完整尖锐中点权 $-\log p$。先取 $W=(\log L)^2$。当 $p\le e^W$ 时，Shiu 在 $x/p$ 的每个单位对数窗给出 $O(x/(pTL))$ 个素数。对 $\log p/p$ 求和，使用原核与方位角等差数列界，再乘 $T/N(T)$，给出 $O(V_L R_X W\log L/L)=o(V_L)$。

对 $e^W<p\le e^Z$，先把大素数按绝对区间 $[Q,2Q)$ 分组。对每个原中心 $x_m$，把 $p$ 限制于 $[x_m e^{-A/T}/(2Q),x_m e^{A/T}/Q]$ 内且满足原端点的素数集合 $\mathcal P_m(Q)$。该集合保留核支撑内的所有乘积。使用短因子多项式
$$
 F_Q(t)=\sum_m\frac{a_m}{\sqrt{x_m}}
               \sum_{p\in\mathcal P_m(Q)}\log p\,
               e^{it(\log x_m-\log p)}.
$$
当集合非空时置 $M_m=x_m/Q$。不同中心的匹配仍按上式计数，容差换为 $\delta_n=C M_nA/T$，$p$ 的区间长为 $O(M_m)$。比值 $M_n/M_m$ 至多为 $L$ 的固定幂，故大分母的残块项 $D\delta_n$ 为 $O(M_m L^6\sqrt{A/T})$。小分母仍排除零整数差，并给出 $O(M_m/D+M_m\delta_n)$。于是混合匹配数为 $O(M_m e^{-cW})$。带权范数中其归一化为 $T/Q$ 乘 $L$ 的固定幂，可被指数节省吸收。对角项由 Chebyshev 得 $\sum_{p\in\mathcal P_m(Q)}(\log p)^2\ll M_m Z$。记全中心带上的 $\sigma_{\rm all}^2=\sum_m |a_m|^2$，则 $\int w(t/T)|F_Q(t)|^2\,dt\ll (TZ/Q)\sigma_{\rm all}^2$。

在 $[Q,2Q)$ 的每个子区间使用长因子的 RH 均方界，按 $1/\log q$ 作 Abel 部分求和。由 $\log Q\asymp L$，无权素数多项式的范数为 $O(\sqrt{TQ})$。每个 $Q$ 区间对原带符号和的贡献至多 $O((T/N(T))\sqrt Z\,\sigma_{\rm all})$。对数中心带宽度为 $O(\log L)$，故方位角平方界给出 $\sigma_{\rm all}^2\ll(\log L)^2/L^3$。绝对 $Q$ 区间有 $O(Z+\log L)$ 个。若 $Z\ge W$，总界为 $O(V_L Z^{3/2}/\sqrt L)=o(V_L)$。若 $Z<W$，前面的 Shiu 界已经覆盖。

这一删项也适用于该子类平滑截去后的移位表示。四个约数的 $\log(d^2/n)$ 的模均为 $\gg L$，故支撑在 $[-h,h]$ 的偶中点密度作卷积时保持该处完整的尖锐绝对值。对二倍上尾尺度 $U_j\ge U\asymp L^{-1}(\log L)^{1+\kappa}$，原一致 Gevrey 界取 $1<s<1+\kappa$，逐个余弦给出 $O(U_j^{-1}e^{-c(U_jL)^{1/s}})$。求和后即使计入原中心和方位角系数，也达到任意指定的逆对数精度。若下端截至 $u_0$，省略的积分权逐点为 $O(u_0L\log p)$，由 Shiu 给出总界 $O(V_L R_X u_0 Z\log L)$。在原下端要求 $u_0\le L^{-2+\epsilon/2-\nu}$、固定 $\nu>0$ 时为 $o(V_L)$。

#### 把长素因子的和转移到零点

保留原中心 $T^2L^{-4}\le x_m\le T^2L^C$、原复角系数 $a_m$ 与定向高度核 $K(v)=\int w(r)e^{-irv}\,dr$。核支撑在 $[-A,A]$，其中 $A=L^{12}$，$L=\log T$。从剩余短素数任选子集 $\mathcal P$，满足 $p\le M\le Te^{-W}$，其中 $W/\log L\to\infty$、$W=o(L)$。在乘积窗内 $x_m/p^2\ge e^{2W}L^{-4}$，所以 $q>p$，每个被选中的半素数只计一次。

记 $\eta(u)$ 为保留的正移位区间 $[u_0,U]$ 上实际使用的中点乘子。设
$$
 c_\eta(a,b)=-\frac{2}{\pi}\int_{u_0}^U\eta(u)\sin(ua)\sin(ub)\frac{du}{u^2},
 \qquad Y_{mp}=\frac{x_m}{p},\qquad
 h_{mp}=\frac{c_\eta(\log p,\log Y_{mp})}{\log Y_{mp}} .
$$
由于 $b_u(pq)=-4\sin(u\log p)\sin(u\log q)$，中点公式对其实部使用 $du/(2\pi u^2)$，局部系数正是 $c_\eta$。将正负移位配对并使用 $du/(4\pi u^2)$ 得到同一系数。在整个不平滑的正半轴上，该系数恢复 $p<q$ 时的 $-\log p$。以下转移保留 $\eta$ 和两个端点。

置
$$
 S_\eta=\sum_m \frac{a_m}{\sqrt{x_m}}\sum_{p\in\mathcal P}\sum_{q\ {\rm prime}}
       K(T\log(pq/x_m))\,c_\eta(\log p,\log q).
$$
核的支撑给出 $|\log q-\log Y_{mp}|\le A/T$，且 $\log Y_{mp}\asymp L$。利用两个正弦和 $|\eta|\le1$ 可得 $|c_\eta(a,b)|\ll Uab$、$|\partial_b c_\eta(a,b)|\ll Ua$。故用 $h_{mp}\log q$ 替换 $c_\eta(\log p,\log q)$ 时，每项误差为 $O(A L^D/T)$，其中 $D$ 固定。固定 $m,p$ 时，窗内整数个数为 $O(1+AY_{mp}/T)$。由于 $\sum_m|a_m|$ 有 $L$ 的幂界，中心归一化后的总误差为 $T^{-1}$ 乘以 $L$ 的一个固定幂。

把长素数的对数加权和延拓为 $\Lambda$ 加权的整数和。对每个指数 $k\ge2$，计入所有整数根得到新增项数的上界 $O(1+AY_{mp}^{1/k}/T)$。指数至多有 $O(L)$ 种，且 $\sum_{p\le M}p^{-1/2}\ll\sqrt M$。故总新增贡献的上界是 $L$ 的一个幂乘以 $M/\sqrt{\min_m x_m}+\sqrt M/T$。对任意固定的 $B$，此界为 $O_B(L^{-B})$。

令 $H_T(s)=T^{-1}\int_{-A}^A K(v)e^{sv/T}\,dv$。Mellin 反演给出
$$
 \sum_n\Lambda(n) K(T\log(n/Y))
 =YH_T(1)-\sum_\rho m_\rho Y^\rho H_T(\rho)
         -\sum_{k\ge1}Y^{-2k}H_T(-2k).
$$
紧支撑光滑测试函数的 Mellin 变换为 $Y^sH_T(s)$，沿竖线快速衰减。$-\zeta'/\zeta$ 的留数给出式中的符号与重数。测试函数支撑在 $1$ 以上，平凡零点级数几何收敛，其界为 $O((A/T)Y^{-2}e^{2A/T})$。原 Gevrey 高度窗的下端为 $a_0=L^{-6}$，因此 $1$ 处的极点贡献很小。在 $H_T(1)$ 中代入 $v=Az$，紧支撑包络乘以 $e^{Az/T}$ 后，在频率 $Ar\ge Aa_0$ 的 Fourier 变换以 $L$ 的幂乘 $\exp(-c\sqrt{Aa_0})=\exp(-cL^3)$ 为界。这两项求和后仍为 $O_B(L^{-B})$。

使用上文的经典 RH 定理，$\rho=1/2+i\gamma$。Fourier 反演给出
$$
 H_T(1/2+i\gamma)=\frac{2\pi}{T}w(\gamma/T)
       +O\!\left(\frac{L^{D'}}{T^2}(1+|\gamma|/T)^{-2}\right),
$$
其中 $D'$ 固定。误差是 $K(v)(e^{v/(2T)}-1)/T$ 的 Fourier 变换。两次分部积分给出所示衰减，再用单位区间内 $O(\log(2+|\gamma|))$ 的零点计数，误差的和为 $O(L^{D'+1}/T)$。乘以内部和的绝对值界 $\sqrt M$ 与 $L$ 的一个幂，仍保留任意逆对数精度。用同一个局部计数可知，$\gamma\le0$ 或 $\gamma>2T$ 处 $w$ 的 Gevrey 尾也可忽略。定向核选取正高度的权 $w(\gamma/T)$。

于是 $S_\eta=-(2\pi/T)Z_\eta+O_B(L^{-B})$，其中
$$
 Z_\eta=\sum_{0<\gamma\le2T}m_\gamma w(\gamma/T)
       \sum_m a_m e^{i\gamma\log x_m}
       \sum_{p\in\mathcal P} h_{mp}p^{-1/2-i\gamma}.
$$
用原先按重数精确截断的 $N(T)$，物理贡献为 $-T\,\Re S_\eta/(\pi N(T))=2\Re Z_\eta/N(T)+O_B(L^{-B})$。对这一半素数族，要使贡献小于尺度 $V_L=L^{-2}\log L$，仍需 $\Re Z_\eta=o(T\log L/L)$。所需的是实际频率 $\log(x_m/p)$ 上保留原方位相位的有号总和。

#### 分开中心与短素数的系数

对任意固定的 $D>0$，上面的零点和可写成有限个中心多项式与短素数多项式在同一零点处的乘积之和，误差为 $O_D(TL^{-D})$。令
$$
 d_m=\log(x_m/T^2),\qquad b_p=2L-\log p,\qquad
 h_j(p)=\left.\frac{1}{j!}\partial_b^j
   \frac{c_\eta(\log p,b)}{b}\right|_{b=b_p}.
$$
这里 $d_m=O(\log L)$，在 $b_p$ 与 $b_p+d_m$ 之间都有 $b\asymp L$。当 $j\ge1$ 时，在积分内求导并用 $|\sin(ua)|\le ua$ 得 $|\partial_b^j c_\eta(a,b)|\ll_j aU^j$。结合 $|c_\eta(a,b)|\ll Uab$，可知 $0<a\le L$ 时比值的第 $j$ 阶导数有 $O_j(L^{-j}(1+UL)^{j+1})$ 的界。$J$ 阶 Taylor 余项 $r_{mp}=h_{mp}-\sum_{j<J}d_m^j h_j(p)$ 为 $O_J(L^{-J}(\log L)^{C_J})$，其中 $C_J$ 固定。

先在长因子按 $\Lambda$ 加权的算术侧估计余项。任意数组 $(r_{mp})$ 所对应的中心和，其绝对值不超过
$$
 O\!\left(\max_{m,p}|r_{mp}|\,L\sum_m\frac{|a_m|}{\sqrt{x_m}}
        \left(M+\frac{Ax_m}{T}\sum_{p\le M}\frac1p\right)\right).
$$
这里计入窗内全部整数，并用 $\Lambda(n)\le\log n=O(L)$。最大值以外的因子有 $L$ 的固定幂界，与 $J$ 无关。取足够大的 $J$ 即有 $O_D(L^{-D})$。上面的显式公式与定向高度估计适用于同一个有界数组。转回零点后得到
$$
 Z_\eta=\sum_{j<J}\sum_{0<\gamma\le2T} m_\gamma w(\gamma/T)
     \left(\sum_m a_m d_m^j e^{i\gamma\log x_m}\right)
     \left(\sum_{p\in\mathcal P} h_j(p)p^{-1/2-i\gamma}\right)
       +O_D(TL^{-D}).
$$
Taylor 阶数只依赖于指定的精度和对数带常数。中心多项式保留原来的复方位系数。剩余的有号估计仍在两因子共用的实际零点高度上求和。

对 $e^W\le p\le Te^{-W}$，只保留 $j=0,1$ 已达到所需精度。一次展开的余项 $r_{mp}=h_{mp}-h_0(p)-d_mh_1(p)$ 一致满足 $R\ll L^{-2}(\log L)^{C_2}$。对每个中心壳 $[X,2X)$ 与长因子区间 $[Q,2Q)$，把短素数限于 $M=X/Q$ 的固定常数倍范围与 $\mathcal P$ 的交集。该范围覆盖 $K$ 支撑内的所有乘积。联合短因子均方的近频计数与系数无关，故适用于 $a_m r_{mp}/\sqrt{x_m}$，均方界为 $O((TM/X)R^2\sigma_X^2)$，其中 $\sigma_X^2=\sum_{X\le x_m<2X}|a_m|^2$。长因子的 $\Lambda$ 均方为 $O(TQL^2)$，由删除素数幂之前的 RH 估计给出。每个有贡献的区间均满足该估计所需的 $Q/T^2\ll L^C e^{-W}$。

实际高度积分带有 $1/T$，所以 Cauchy–Schwarz 给出单盒算术和的界 $O(LR\sigma_X)$。共有 $O(L\log L)$ 个盒子，且 $\sigma_X^2\ll\log L/L^3$。总界为 $O(L^{-3/2}(\log L)^{C_3})=o(\log L/L)$。经显式公式转移后，这部分在 $Z_\eta$ 中为 $o(T\log L/L)$。剩余有号估计取 $j=0,1$ 的两项在共同零点高度上求和后的实部。

#### 分散的短素数窗口

保留长因子转移中的原始中心、角系数、核及实际截断乘子。设 $L=\log T$，$V_L=L^{-2}\log L$。选取对数落在 $[Z,B]$ 内 $J$ 个互不相交区间中的短素数，区间总长为 $W$。假设 $Z/\log L\to\infty$、$B=o(L)$，且对某个固定的 $D$ 有 $J\le L^D$、$W\ge L^{-D}$。也可选取这些素数的固定子集。令
$$
 R_*=\min\{B-Z+1+\log L,\;W+J(1+\log L)\}.
$$
保留的物理贡献满足
$$
 |E_\eta|\ll V_L(UL)\sqrt{B/L}\sqrt{R_*W}.
$$
取实部前的同一估计经有向转移给出 $|Z_\eta|\ll(T\log L/L)(UL)\sqrt{B/L}\sqrt{R_*W}+O_N(TL^{-N})$，其中 $N>0$ 可取任意固定值。

短素数均方也可直接按实际素数集 $\mathcal P$ 估计。设 $R$ 为活跃的绝对长素数区间 $[Q,2Q)$ 数目，令 $H_2(\mathcal P)=\sum_{p\in\mathcal P}(\log p)^2/p$。对每个中心 $x_m$，贡献的短素数在
$$
 \mathcal P_m(Q)=\mathcal P\cap[x_m e^{-A/T}/(2Q),x_m e^{A/T}/Q]
$$
之中。短因子均方的对角项至多为
$$
 \frac{T}{Q}\sum_m|a_m|^2D_{mQ},\qquad
 D_{mQ}=\frac Q{x_m}\sum_{p\in\mathcal P_m(Q)}(\log p)^2.
$$
固定 $m,p$ 时，可用的 $\log Q$ 跨度为 $\log2+2A/T$，所以每个 $p$ 落在有界数目的区间中。此时 $Q/x_m\ll1/p$，故 $\sum_Q D_{mQ}\ll H_2(\mathcal P)$。整个区间 $[Z,B]$ 的绝对近频配对数仍控制选取后的非对角项，把多项式因子吸收后，贡献至多为 $(T/Q)e^{-cZ}\sigma_{\rm all}^2$。对长素数区间使用柯西不等式，得到
$$
 |E_\eta|\ll V_L(UL)\sqrt{\frac{R\bigl(H_2(\mathcal P)+R e^{-cZ}\bigr)}{L}}.
$$
各区间使用 $O(TQL^2)$ 的长素数均方及对实际乘子的双正弦积分。归一化使用 $\sigma_{\rm all}^2\ll(\log L)^2/L^3$ 和原始精确零点计数。全程 $p\le e^B=T^{o(1)}$，有向长因子转移可采用间隙参数 $Z/4$。

可能的 $\log Q$ 位于对数中心区间与选定窗口的 Minkowski 差，外加固定长度的扩张。以 $\log2$ 为网格步长，分别用总跨度和各扩张窗口的总长度估计，得到 $O(R_*)$ 个区间。冻结模块 `D5.S3.Zeros.GRH` 中的 `riemannHypothesis` 提供 `ConjectureMachines.Semantics.Riemann.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le` 的 RH 前提。扣除素数幂后有 $\vartheta(x)=x+O(\sqrt{x}\log^2 x)$。分部求和给出对数区间 $[z,z+\delta]$ 上 $(\log p)/p$ 之和为 $\delta+O((1+z^2)e^{-z/2})$。由于 $J$ 与 $W^{-1}$ 都受 $L$ 的多项式所界，故 $H_2(\mathcal P)\ll BW$。指数误差也可吸收，从而得到所列窗口估计。

例如取 $J=\lfloor\sqrt L\rfloor$，每个区间长 $L^{-1}$，左端点为 $\sqrt L+j$，其中整数 $0\le j<J$。同一 $\vartheta$ 估计保证每个区间内都有素数的对数。此时 $B\asymp\sqrt L$、$R_*\ll\sqrt L$ 且 $W\asymp L^{-1/2}$。在 $UL\ll(\log L)^{1+\kappa}$ 下，这些分散窗口的贡献为 $O(V_LL^{-1/4}(\log L)^{1+\kappa})=o(V_L)$。

#### 对长因子的均方取联合平均

在 RH 下，Montgomery 的单位带内定理足以对整个对数范围中的长因子均方取平均。按重数计零点。取一个支撑在 $(-1,1)$ 的光滑测试函数，由非负且非零的光滑函数与其反射卷积得到。其 Fourier 变换非负，且在原点附近有正下界。用此函数测试 Montgomery 的加权配对统计，得到
$$
 \sum_{\substack{0<\gamma,\gamma'\le H\\|\gamma-\gamma'|\le c/\log H}}
 m_\gamma m_{\gamma'}\ll H\log H ,
$$
其中 $c>0$ 固定。所计配对的权 $4/(4+(\gamma-\gamma')^2)$ 有正下界。测试只用已证频带内的 Dirac 质量和密度 $|\alpha|$。[Montgomery 单位带内定理](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

令 $s=c_0/T$，其中 $c_0>0$ 足够小且固定。对 $y\in[0,3L]$，中心乘法增量的零点项除以 $e^{y/2}$ 后，除整体符号外为
$$
 A_T(y)=\sum_\gamma m_\gamma e^{i\gamma y}
          \frac{e^{s(1/2+i\gamma)}-e^{-s(1/2+i\gamma)}}{1/2+i\gamma}.
$$
其平方积分为 $O(L^2/T)$。对上端为 $H$ 且系数为 $O(H^{-1})$ 的高度段，用宽度 $O(L)$ 的光滑函数控制 $[0,3L]$。其 Fourier 核为 $O(L(1+L|\gamma-\gamma'|)^{-2})$。把高度按长度 $1/L$ 分箱，记各箱带重数计数为 $n_j$。借助 $(1+|j-k|)^{-2}$ 的可求和性，核的总贡献至多 $O(LH^{-2}\sum_j n_j^2)$。再把每箱分为至多 $O(1+\log H/L)$ 个长度不超过 $c/\log H$ 的小箱。近配对界给出 $\sum_j n_j^2\ll (1+\log H/L)H\log H$。两个高度符号分别应用此界，再用 $L^2$ 三角不等式合并。到 $T$ 的首段系数为 $O(T^{-1})$，之后二进制高度段取 $H=2^kT$，系数为 $O(H^{-1})$。对各段的平方根求和得到 $O(L/\sqrt T)$，同时证明级数在 $L^2$ 中收敛。

记 $B_Q(t)=\sum_{Q\le n<2Q}\Lambda(n)n^{-it}$，其中二进制区间互不相交，且 $T e^W/L^4\ll Q\ll T^2L^C e^{-W}$。则
$$
 \sum_Q\frac1Q\int_{\mathbb R}w(t/T)|B_Q(t)|^2\,dt\ll TL^2 .
$$
把有号测度 $d\psi(e^y)-e^y\,dy$ 限制到每个 $y=\log n$ 区间，再与 $\mathbf1_{[-s,s]}$ 卷积。在 $|t|\le3T$，Fourier 乘子的模为 $\gg T^{-1}$，故 Plancherel 损失 $O(T^2)$。远离每盒的两个端点时，增量除以 $e^{y/2}$ 为 $-A_T(y)$ 加可忽略的平凡零点项。除以 $Q$ 后，互不相交的内部合计花费 $O(T^2\int_0^{3L}|A_T(y)|^2dy)$。每个裁切端点的宽度为 $O(T^{-1})$，计入所有整数后质量为 $O(L(1+Q/T))$，故每盒端点花费 $O(L^2(T/Q+1+Q/T))$，可对指定区间求和。恢复到 $B_Q$ 的密度项变换为 $O(Q/(1+|t|))$。在有效高度区间 $a_0T/2\le t\le2T$，除以 $Q$ 后贡献 $O(Q/(a_0T))$。因 $W/\log L\to\infty$，这些贡献总和为 $O(TL^2)$。有效高度区间外的 Gevrey 尾吸收平凡多项式界，其中包括 Plancherel 比较之外的 $|t|>3T$。

对每个长盒 $Q$ 联合处理所有原中心。在中心 $x_m$，令 $M_m=x_m/Q$，并取 $M_m$ 固定常数倍区间内属于 $\mathcal P$ 的短素数。该区间覆盖 $K$ 支撑内的所有乘积。令 $R_{mQ}$ 为其短因子权绝对值的上界。对角项由素数上界给出 $O(M_m/\log M_m)$。不同中心之间，前面的混合近频估计给出 $O(M_m e^{-cW})$，在 $M_n/M_m$ 及其倒数有 $L$ 的固定幂界时一致成立。计入 $x_m^{-1/2}x_n^{-1/2}$ 后，近频项只带来 $Q^{-1}e^{-cW}$ 乘以 $L$ 的一个幂。对加权系数 $|a_m|R_{mQ}$ 的乘积使用 $2uv\le u^2+v^2$，指数衰减可吸收中心个数和 $\log M_m$。因此短因子的加权均方为
$$
 O\!\left(\frac{T}{Q}\sum_m \frac{|a_m|^2R_{mQ}^2}{\log M_m}\right),
$$
其中只对短素数区间非空的中心求和。计入高度积分的 $1/T$，依次在高度和 $Q$ 上用 Cauchy–Schwarz，算术和的界为
$$
 O\!\left(L\left(\sum_m |a_m|^2\sum_Q \frac{R_{mQ}^2}{\log M_m}\right)^{1/2}\right).
$$
全中心带的对数宽度为 $O(\log L)$，所以 $\sigma_{\rm all}^2=\sum_m|a_m|^2\ll(\log L)^2/L^3$。对 $h_{mp}-h_0(p)$ 使用一阶导数界，得到 $R_{mQ}\ll L^{-1}(\log L)^C$。固定 $m$ 时，二进制 $Q$ 给出 $\sum_Q1/\log M_m=O(\log L)$。算术侧的差为 $O(L^{-3/2}(\log L)^{C'})=o(\log L/L)$。转回零点侧后，只需保留 $j=0$ 的乘积即可达到 $o(T\log L/L)$ 的精度。

实际保留区间的中点乘子为 $\eta(u)=\widehat\phi(hu)$。它的上确界和总变差均为 $O(1)$，因为区间内 $|h\widehat\phi'(hu)|$ 的积分为 $O(hU)$。额外乘以一致有界变差的截断也保持此界。对实数 $v$，Dirichlet 积分给出 $\sin(vu)/u$ 在任意正区间上的原函数一致界。分部积分即得 $\int_{u_0}^U\eta(u)\sin(vu)\,du/u$ 一致有界。用和差正弦恒等式得 $|\partial_a c_\eta|+|\partial_b c_\eta|\ll1$，再由 $c_\eta(0,b)=0$ 得 $|c_\eta(a,b)|\ll a$。由连续性，$u_0=0$ 时同样成立。

因此，在原中心带 $T^2/L^4\le x_m\le T^2L^{2-\epsilon}$ 内，保持原移位时可删除 $\log p\le Z$，其中 $Z=o(\sqrt L)$，$0<\epsilon<2$ 固定。已有的小端估计在此中心带删除 $\log p\le W=(\log L)^2$。对 $W$ 以上的部分，在全带 $T^2/L^4\le x_m\le T^2L^C$ 内，中点界给出 $R_{mQ}\ll\log M_m/L$。固定 $m$ 时，有贡献的二进制盒满足 $\sum_Q\log M_m=O(Z^2)$。算术和因而为 $O(Z\log L/L^{3/2})$，按原归一化给出 $o(V_L)$。剩余 $j=0$ 乘积的有号实部使用实际中心和原乘子。

同一界也适用于小端以外的平移区间。对 $Z\le\log p\le Z+H$，其中 $W\le Z$、$Z+H\le L-W$，每个固定中心只有 $O(H+1)$ 个非空长因子盒，且其中 $\log M_m\ll Z+H$。取 $R_{mQ}\ll\log M_m/L$，归一化贡献为
$$
 O\!\left(V_L\sqrt{\frac{(Z+H)(H+1)}{L}}\right).
$$
例如 $Z=L^{2/3}$、$H=L^{1/6}$ 给出 $O(V_LL^{-1/12})$，而且该非空区间位于小端删除范围之外。估计保留实际中心、方位系数和原移位。尚需控制更宽的中间区间或它们的有号总和。

#### 对数地址邻近的短素数对 {#ou-native-prime-near-short-pairs}

在 $j=0$ 项中保留原中心 $x$、权重 $h_0(p)$ 和定向核 $K$。设 $\mathcal P$ 是 $[e^W,Te^{-W}]$ 内任意素数子集，其中 $W/\log L\to\infty$，$W=o(L)$，$L=\log T$。对 $Y=x/p$ 使用长素数因子转移，记每个较小素数的贡献为
$$
 A_p(x)=\frac{h_0(p)}{\sqrt x}\sum_{q\ {\rm prime}}\log q\,K(T\log(pq/x)).
$$
对 $T^2L^{-4}\le x\le T^2L^C$ 和 $0\le\tau\le1$，短素数对数邻近的那部分平方和满足一致界
$$
 \sum_{\substack{p,p'\in\mathcal P\\|\log(p/p')|\le\tau}}
      |A_p(x)\overline{A_{p'}(x)}|
 \ll \tau L^3+(1+W)^2e^{-W}.
$$
特别地，较小素数相同的素数对可整体删去，包括长因子不同的情形。取 $\tau=e^{-W}$ 时，整个对数窄带的代价也小于 $L$ 的任意固定负幂。

记
$$
 F(t)=\sum_{0<\gamma\le2T}m_\gamma w(\gamma/T)e^{i\gamma t}.
$$
在每个 $Y=x/p$ 上用定向显式公式，得
$$
 A_p(x)=\frac{h_0(p)}{\sqrt p}
 \left[-\frac{2\pi}{T}F(\log(x/p))
       +O\big(L^{C_1}(Y^{-1/2}+T^{-1})\big)\right],
$$
其中 $C_1$ 固定。先对完整 von Mangoldt 和应用显式公式。以 $\sqrt Y$ 归一化后，Mellin 系数误差的和为 $O(L^{C_1}/T)$，极点项与平凡零点也满足此界。在乘积窗内对整数根计数，删去高次素数幂的代价为 $O(L^{C_1}(Y^{-1/2}+T^{-1}))$。转移使用 RH，沿用定向高度范围内的原零点和重数。

在任意位置的有界长度区间 $I$ 上，
$$
 \int_I |F^{(j)}(t)|^2\,dt\ll T^{2j+1}L^2,\qquad j=0,1.
$$
用平移后的光滑紧支函数控制区间示性函数。其 Fourier 变换绝对值为 $O((1+|\gamma-\gamma'|)^{-2})$。由单位区间零点计数，固定 $\gamma$ 时该权乘 $m_{\gamma'}$ 的行和为 $O(L)$。再对两谱系数用 $2|a b|\le |a|^2+|b|^2$，结合有界高度权重与 $\sum m_\gamma\ll TL$ 即得。

在二进区间 $P\le p<2P$ 中，采样点 $t_p=\log(x/p)$ 位于长度 $\log2$ 的区间，间隔至少为 $1/(2P+1)\gg T^{-1}$。以固定 $c>0$ 取半径 $c/T$ 的互不相交小区间。逐个使用一维 Sobolev 不等式，以该小区间上的 $T\int |F|^2+T^{-1}\int |F'|^2$ 控制 $|F(t_p)|^2$。求和并用前述有界区间估计，得到 $\sum_p |F(t_p)|^2\ll T^2L^2$。由 $|h_0(p)|\ll\log p/L$，得到
$$
 \sum_{P\le p<2P}|A_p(x)|^2\ll\frac{(\log(2P))^2}{P}.
$$
逐点公式的误差也满足该界。平方后只需 $L^{2C_1}(P^2/x+P/T^2)$ 有界，由 $P\le Te^{-W}$ 和 $x$ 的下界即得。

固定 $p$ 时，对数邻域中至多有 $O(1+\tau p)$ 个整数候选 $p'$。在这一对称集合上用 $2|A_p A_{p'}|\le |A_p|^2+|A_{p'}|^2$，再对二进区间求和。各区间的 $(\log(2P))^2$ 之和为 $O(L^3)$，从 $P\asymp e^W$ 起的 $(\log(2P))^2/P$ 之和为 $O((1+W)^2e^{-W})$，从而得到所述界。

若 $\tau\ge e^{-W/2}$，用短区间的素数个数上界将邻域大小改进为 $O(\tau p/\log p)$，因为区间长度的对数至少为 $\log p$ 的固定比例。对二进块求和得 $O(\tau L^2)$。更小的 $\tau$ 由单调性放宽至 $e^{-W/2}$。故整个范围也满足上界 $O((\tau+e^{-W/2})L^2)$。

同一估计可直接用于原系数 $c_\eta(\log p,\log q)$，代替 $h_0(p)\log q$。先只将长素数地址固定在 $Y=x/p$，取 $h_{xp}=c_\eta(\log p,\log Y)/\log Y$。二进块估计只用到 $|h_{xp}|\ll\log p/L$。由系数导数界和乘积窗内的整数计数，恢复原系数对每个 $p$ 的代价为 $O(L^{C_2}T^{-1}x^{-1/2}(1+Ax/(pT)))$。该误差在二进块内的平方和是 $O(L^{C_3}(P/(T^2x)+x/(T^4P)))$，仍满足同一个二进块估计。

若平方和已限制在乘积位移 $|pq-p'q'|>D$，其中 $D\le T^{1-\delta}$ 且 $\delta>0$ 固定，对长因子求和后，短素数邻域的结论仍成立。每个支集内的乘积 $n=pq$ 至多排除 $2D+1$ 个整数 $n'$。由 $q>p$，较小素数的表示唯一，单项系数为 $O(L)$。由 $|K(v)|\ll(1+|v|)^{-1}$，在支集窗按单位区间求和得到 $\sum_n|K(T\log(n/x))|\ll(1+x/T)\log(2+A)$。因此排除的乘积对在归一化平方和中的贡献为 $O(L^2(D+1)\log(2+A)/T)$，对 $(p,p')$ 加任意固定限制后仍成立。

这估计先对每对短素数的原长因子求和，保持每个中心及其方向。在 $\tau=e^{-W}$ 下，即便按 $|a_m|$ 聚合，窄带也小于 $L$ 的任意固定负幂。更一般地，固定 $\nu>0$，取 $\tau=L^{-4-\nu}$ 时加权平方和的代价为 $o(\log L/L^2)$。更宽带外的带符号贡献仍待估计。

#### 实际中心之间的平移长因子带 {#ou-native-prime-translated-cofactor-bands}

相近配对的估计可推广到平移的对数带和两个不同的实际中心。记
$$
 b_i(p,q)=x_i^{-1/2}c_\eta(\log p,\log q)K(T\log(pq/x_i)),
 \qquad A_p(x_i)=\sum_{q\ {\rm prime}} b_i(p,q).
$$
沿用短素数范围 $e^W\le p,p'\le Te^{-W}$ 和长因子转移中的中心范围。对任意实偏移 $d$ 和 $0\le\tau\le1$，
$$
 \left|\sum_{\substack{p,p',q,q'\ {\rm prime}\\
       |\log(q'/q)-d|\le\tau}} b_i(p,q)\overline{b_j(p',q')}\right|
 \ll L^2(\tau+e^{-W/2}).
$$
此界对两个中心和偏移一致，两个中心可各自选择短素数。特别地，$d=0$ 时可从合并平方中删去对数地址相近的长因子，也涵盖不同中心下长因子相等的情形。

先考虑短素数的平移条件 $|\log(p'/p)-s|\le\tau$。在两个固定二进区间 $p\asymp P$、$p'\asymp P'$ 中，若 $\tau\ge e^{-W/2}$，每个 $p$ 至多有 $O(\tau P'/\log P')$ 个允许的 $p'$。每个 $p'$ 至多有 $O(\tau P/\log P)$ 个允许的 $p$。这是因为相应区间可分别扩大到长度与 $\tau P'$ 或 $\tau P$ 同阶，其长度的对数仍至少为该尺度对数的固定比例，故可用短区间素数上界。在允许配对上用 Cauchy–Schwarz，再用前述二进块平方和估计，对 $\sum |A_p(x_i)A_{p'}(x_j)|$ 的贡献至多为
$$
 C\tau\sqrt{\log(2P)\log(2P')}.
$$
固定 $s$ 后，每个二进区间只遇到常数个平移后的区间，且二进尺度只有 $O(L)$ 个。求和得到 $O(\tau L^2)$。由带宽的单调性，同样控制 $\tau<e^{-W/2}$ 的情形。

对精确的长因子条件，令 $u=T\log(pq/x_i)$ 和 $u'=T\log(p'q'/x_j)$。在乘积窗上，
$$
 \log(q'/q)=\log(x_j/x_i)-\log(p'/p)+(u'-u)/T,\qquad |u|,|u'|\le A.
$$
以 $s=\log(x_j/x_i)-d$ 代入短素数平移带。两个条件的示性函数只可能在该带两条边界的 $2A/T$ 邻域内不同。对每个 $p$，这两个邻域在允许范围内至多含常数个整数 $p'$，因为它们对应的整数区间长度为 $O(Ae^{-W})$。反向的邻域同样有界。由整数计数 $O(1+Ax_i/(pT))$ 和原对数系数界，对每个 $p$ 有绝对长因子和 $\sum_q|b_i(p,q)|\ll L^{C_0}/p$，其中 $C_0$ 固定。用所有整数求和，其在 $p\ge e^W$ 上的平方和为 $O(L^{2C_0}e^{-W})$。对边界配对用 Cauchy–Schwarz，得精确长因子限制的替换误差小于任意固定对数负幂，且受所述 $L^2e^{-W/2}$ 项控制。

也可另加 $|pq-p'q'|>D$，其中 $D\le T^{1-\delta}$ 且 $\delta>0$ 固定。对每个第一乘积，至多损失 $2D+1$ 个第二整数乘积，且较小素数的表示唯一。对第一核沿用单位区间的求和估计，结合两个中心之比至多为 $L$ 的固定幂，绝对代价为 $O(L^{C_1}(D+1)/T)$。此界适用于精确长因子条件和任一对中心。

合并平方中仍乘原复系数 $a_i\overline{a_j}$。对所有中心求和后的误差至多为 $O(L^2(\tau+e^{-W/2})(\sum_i|a_i|)^2)$。因此对所述方位系数总质量，固定 $\nu>0$ 并取 $\tau=L^{-4-\nu}$ 时，这部分为 $o((\log L/L)^2)$。各中心对可采用不同偏移。合并平方内余下的带符号和由这些精确带之外的长因子对组成。

##### 用整个采样区间放宽可删带宽

可在整个对数区间共用一个零点平方积分。对上面的定向和 $F$ 及任意长度为 $O(L)$ 的区间 $I$，
$$
 \int_I |F^{(j)}(y)|^2\,dy\ll T^{2j+1}L^2,\qquad j=0,1.
$$
取宽度为 $O(L)$ 的平移光滑上界，Fourier 核为 $O(L(1+L|\gamma-\gamma'|)^{-2})$。按长度 $1/L$ 分箱，由上述 Montgomery 近对估计，重数计数的平方之和为 $O(TL)$。每箱只需细分常数次即可使用该估计的近对半径。对各箱之间的核求和，并为导数计入 $\gamma^j$，得到所述界。

若一族中的所有采样点 $\log(x_i/p)$ 间隔至少为 $T^{-1}$ 的某个固定倍数，可取互不相交的半径 $c/T$ 区间，并用前述 Sobolev 采样界，得到 $F$ 的采样平方和为 $O(T^2L^2)$。所有点位于一个长度为 $O(L)$ 的区间。由长因子转移及其中心化替换，
$$
 \sum_{i,p}\frac{p}{(\log p)^2}|A_p(x_i)|^2\ll1 .
$$
即使计入多项式数量的中心，转移误差仍可忽略。对单个中心，设 $M=\max p$。归一化后显式公式误差的平方和至多为 $L^{O(1)}(M^2/x_i+M/T^2)$，原中心化系数替换的误差平方和至多为 $L^{O(1)}(M^2/(T^2x_i)+x_i\log(2M)/T^4)$。两项都用局部估计中的整数计数和 $|h_{ip}|\ll\log p/L$ 得到。

对平移短素数带设 $\tau_+=\max(\tau,e^{-W/2})$。固定 $p$ 和第二中心，允许的 $p'$ 满足 $\sum_{p'}(\log p')/p'\ll\tau_+$，由同一个短区间素数上界得到。反向也成立。以 $p/\log p$ 加权第一侧平方、以 $p'/\log p'$ 加权第二侧平方，应用 $2uv\le u^2+v^2$。设 $C_a=\sum_i|a_i|$，则方位加权短素数带的代价至多为
$$
 C\tau_+ C_a\sum_i |a_i|\sum_p\frac p{\log p}|A_p(x_i)|^2 .
$$
每个有序中心对可采用各自的偏移。精确长因子带满足同一个界并加上前述指数小的边界误差。

在原保留范围内，同一中心的采样点总满足间隔条件，故带内代价为 $O(\tau_+ L C_a^2)$。原方位系数构造给出 $C_a\ll(\log L)^2/L$ 与 $a_*=\max_i|a_i|\ll(\log L)/L^2$。每个二进尺度有 $O(L)$ 个宽向指标对，系数为 $O(L^{-2})$。在保留的对数区间内，每对至多有 $O(\log L)$ 个短轴位置。共有 $O(\log L)$ 个尺度。因此固定任意 $\nu>0$，在整个保留范围内取 $\tau=L^{-1-\nu}$ 即可使代价为 $o((\log L/L)^2)$。

若 $\max p\le T^{1-\delta}$ 且 $\delta>0$ 固定，每个短轴族内的跨中心采样同样满足间隔条件。由二进支集，在固定正裁剪下，两宽向指标均为 $O(L^{1-\epsilon_0})$，其中 $\epsilon_0>0$。保留的 $\log x_i$ 区间宽度为 $O(\log L)$，故同一短轴上任意两中心的短轴指标之差也为 $O(L^{1-\epsilon_0})$。因此约分后的 $x_i/x_j=A_0/B_0$ 的分子分母至多为 $\exp(O(L^{1-\epsilon_0}))$，且只含固定基素数。短素数最终都在基素数之外。除非 $x_i=x_j$ 且 $p=p'$，采样地址互异。对互异地址，比值 $A_0p'/(B_0p)$ 到 $1$ 的对数距离至少是 $c/(\max(A_0,B_0)\max p)\gg T^{-1}$。若一个中心属于多个族，可先合并其系数，再将它归入其中一个族。族数固定。

逐族使用采样界，带内代价改进为 $O(\tau_+ L C_a a_*)$ 加边界误差。特别地，在中央和次幂两条中间带内取 $\tau=(\log L)^{-1-\nu}$，代价即为 $o((\log L/L)^2)$。论证保留复方位系数和定向乘积核，控制的是其原平方和中满足带条件的配对。

#### 所选短素数的加权质量

设 $L=\log T$，$V_L=L^{-2}\log L$。使用原始中心 $x_m$、角系数 $a_m$、有向核及实际截断乘子 $\eta$。对固定的短素数集 $\mathcal P$，假设 $e^W\le p\le T e^{-W}$，其中 $W/\log L\to\infty$、$W=o(L)$。记 $H_2(\mathcal P)=\sum_{p\in\mathcal P}(\log p)^2/p$。对每个固定 $N>0$，物理贡献满足
$$
 |E_\eta|\ll V_L\sqrt{H_2(\mathcal P)/L}+O_N(L^{-N}).
$$
有向零点统计满足 $|Z_\eta|\ll (T\log L/L)\sqrt{H_2(\mathcal P)/L}+O_N(TL^{-N})$。

使用长因子转移中的系数 $h_{mp}=c_\eta(\log p,\log(x_m/p))/\log(x_m/p)$。如前所述，实际截断乘子的总变差有界，故 $|c_\eta(a,b)|\ll a$，从而 $|h_{mp}|\ll(\log p)/L$。在核的支撑上把中点系数替换成 $h_{mp}\log q$，使用已有的 $O_N(L^{-N})$ 误差。对每个绝对二进长素数区间 $[Q,2Q)$，置
$$
 F_Q(t)=\sum_m \frac{a_m}{\sqrt{x_m}}\sum_{p\in\mathcal P_m(Q)}h_{mp}e^{it\log(x_m/p)},\qquad
 G_Q(t)=\sum_{Q\le q<2Q\atop q\ {\rm prime}}(\log q)q^{-it},
$$
其中 $\mathcal P_m(Q)$ 为所选集合与 $[x_m e^{-A/T}/(2Q),x_m e^{A/T}/Q]$ 的交集。在上述误差内，算术包为 $T^{-1}\sum_Q\int w(t/T)F_Q(t)G_Q(t)\,dt$。

记 $\|f\|_w^2=\int w(t/T)|f(t)|^2dt$。在 $Q\|F_Q\|_w^2$ 的对角项中，固定 $(m,p)$ 只能出现在有界数目的区间内，因为可用 $\log Q$ 的跨度为 $\log 2+2A/T$。在这些区间内 $Q/x_m\ll1/p$。对所有区间求和，对角项为 $O(TL^{-2}\sigma_{\rm all}^2 H_2(\mathcal P))$。这些随中心而变的素数区间，其尺度比受 $L$ 的固定幂控制，故原有混合中心估计仍适用。结合 $|h_{mp}|\ll1$，求和并吸收 $O(L)$ 个区间和其他多项式因子后，非对角项为 $O(T\sigma_{\rm all}^2e^{-cW})$。故以 $Q$ 加权的短因子均方和为 $O(TL^{-2}\sigma_{\rm all}^2(H_2(\mathcal P)+e^{-c'W}))$。

平均长因子估计给出 $\sum_Q Q^{-1}\|G_Q\|_w^2\ll TL^2$。从 $\Lambda$ 改为素数时，素数幂部分逐点为 $O(\sqrt Q)$，除以 $Q$ 后每个区间贡献 $O(T)$，合计 $O(TL)$。对两个带权均方和使用柯西不等式，复数算术包得到 $O(\sigma_{\rm all}\sqrt{H_2(\mathcal P)})+O_N(L^{-N})$。代入 $\sigma_{\rm all}^2\ll(\log L)^2/L^3$，再用原始归一化 $T/(\pi N(T))$ 和有向长因子转移，即得两个估计。

同一计算还允许每个中心有自己的短素数集 $\mathcal P_m$，每个集合遵守共同的素数范围，且与长素数无关。分别对实际集合使用对角估计，非对角项仍用所在区间的混合中心计数。所得物理界为
$$
 |E_\eta|\ll L^{-1}\left(\sum_m |a_m|^2 H_2(\mathcal P_m)\right)^{1/2}+O_N(L^{-N}).
$$
长因子转移对中心与短素数逐项估计，故同样适用于这些集合的和。

冻结模块 `D5.S3.Zeros.GRH` 中的 `riemannHypothesis` 提供 `ConjectureMachines.Semantics.Riemann.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le` 的 RH 前提。扣除素数幂后有 $\vartheta(x)=x+O(\sqrt x\log^2 x)$。分部求和得到，对数区间 $[z,z+\delta]$ 上 $(\log p)/p$ 之和为 $\delta+O((1+z^2)e^{-z/2})$。

固定 $\delta>0$。取 $J=\lfloor L/3\rfloor$ 个互不相交的窗口，每个宽 $L^{-1-\delta}$，左端点为 $L/3+j$，其中 $0\le j<J$。其对应的素数尺度从 $T^{1/3}$ 分散到 $T^{2/3}$。上述估计给出每个窗口内的正素数质量，并有 $H_2(\mathcal P)\ll L^{1-\delta}$。这些窗口的总物理贡献为 $O(V_LL^{-\delta/2})$。
