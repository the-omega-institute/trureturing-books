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
