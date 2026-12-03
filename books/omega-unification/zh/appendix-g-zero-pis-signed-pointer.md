# 零 π S 等时路线的相干符号指针

## 两条等时路线的相干符号指针 {#ou-zero-pis-coherent-signed-pointer}

设仪器有可访问的正交谱源 $|\sigma,\gamma\rangle$，其中 $\gamma$ 是谱高度的绝对值，$\sigma\in\{+1,-1\}$ 是其符号。使用二维路线寄存器 $r\in\{S,O\}$、四态指针 $|r,\sigma\rangle$，以及初态为 $|+_x\rangle$ 的钟量子比特。以路线和谱源的符号位为控制，用两次受控比特翻转将标签写入指针。该操作置换正交归一基，因而为酉算子。在可数谱高度下，对每个基态高度分别施行即可。分支 $(r,\sigma,\gamma)$ 的指针受控钟操作是 $\exp(-i(\varphi_r+\sigma\gamma t_r)Z/2)$，其中 $t_r$ 是校准时长，$\varphi_r$ 是仪器相位。各正交分块的直和为酉，且保留两个控制寄存器。

条件 Pauli $X,Y$ 给出 $\varphi_r+\sigma\gamma t_r$ 的余弦与正弦。零延时校准可测出 $\varphi_r$。补偿该相位后，加入由指针控制的 $\sigma\pi/2$ 偏置，令各分支的 $X$ 期望均为 $-\sin(\gamma t_r)$。随后对符号配对仍保留该正交分量。固定一个谱高度时，四个寄存器的联合维数为 $2\cdot2\cdot4\cdot2=32$。若制备设备给出精确的有限有理相位表 $z$，分支操作 $\operatorname{diag}(1,z)$ 也固定了分支标量，因而同时给出相干路线叠加上的操作与条件钟分布。

在正文平面例子的标准联络 $A=(x\,dy-y\,dx)/(1+|z|^2)$ 下，半径 $R$ 的外上半圆从左向右时有 $\int_O A=-\pi R^2/(1+R^2)$。变换 $z\mapsto-z$ 后反向，使 $S$ 的两半相消，故 $\int_S A=0$。相对水平输运相位 $S/O$ 为 $\exp(-i\pi R^2/(1+R^2))$，在 $R=1$ 时为 $-i$。固定符号并对齐端点载体后，平衡的带标签路线态在基底 $|O\rangle|O,\sigma\rangle$、$|S\rangle|S,\sigma\rangle$ 下的逻辑 $Y$ 期望为 $-1$。这项读数联合访问路线和指针。迹掉正交指针后，仅作用于路线的 $Y$ 期望为零。[正文的 S 弧与联络](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

临界线坐标图对 $\rho=1/2+i\gamma$ 及其共轭都有 $|({\rho-1})/\rho|=1$，所以两种符号可具有相同的几何载体。同一输入态经任何符号指针信道均得到相同的输出分布。上述构造增添的操作前提是正交且与符号相关的可访问谱源及其标记耦合。匹配时长、共用谱样本且补偿仪器相位时，两条路线给出相同的条件钟态。几何和乐与保留符号分别需要对应的校准。

## 符号指针可使用的信息 {#ou-zero-pis-cayley-sign-interface}

记 $\rho_+,\rho_-$ 为记录符号前所有可访问寄存器的态。固定通道能写出精确正交符号记录，当且仅当两态的支撑正交。为证必要性，把正符号效应经通道回拉为 $0\le E\le I$。精确记录给出 $\operatorname{tr}((I-E)\rho_+)=\operatorname{tr}(E\rho_-)=0$。由正性，$I-E$ 在正支撑上为零，$E$ 在负支撑上为零，故两支撑落在自伴算子 $E$ 的不同特征空间。为证充分性，令 $Q_-$ 为负支撑投影且 $Q_+=I-Q_-$，酉算子 $Q_+\otimes I+Q_-\otimes X$ 可将相应位写入已初始化的指针。实施该操作需要可访问这些投影。

书中的临界线模长对两个符号相同。再考虑实部为 $1/2$ 时可访问完整共轭 Cayley 态的情形，
$$
c_\sigma=\frac{(1/2+i\sigma\gamma,\ -1/2+i\sigma\gamma)}{\sqrt{2(\gamma^2+1/4)}}.
$$
重叠模为 $|4\gamma^2-1|/(4\gamma^2+1)$。当 $\gamma\ne1/2$ 时，任何有限副本数下它仍为正。由精确通道判据，仅凭这些副本无法写出精确正交指针。另行可读的符号寄存器则提供正交支撑，包括 Cayley 因子重叠的情形。这里的零点谱计算使用书库引用的临界线声明。[临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

## Cayley 载体近似读取符号的副本尺度 {#ou-zero-pis-cayley-copy-scale}

给定同一个绝对谱高度 $\gamma$，使用完整复 Cayley 载体的 $n$ 个副本，两种符号的先验各为 $1/2$。从不超过 $T$ 的正零点中按解析重数抽取 $\gamma$。若保留谱高度的绝对值，当 $n/T^2\to\tau\in(0,\infty)$ 时，最优符号总变差趋于
$$
L(\tau)=\int_0^1\sqrt{1-e^{-\tau/x^2}}\,dx.
$$
最优成功率为二分之一加上总变差的一半。舍弃谱高度的绝对值时，最优总变差趋于下文的 $U(\tau)$。在 $n=o(T^2)$ 时两种总变差都趋于零，在 $n/T^2\to\infty$ 时都趋于一。

在固定正交基中，两个纯 Cayley 态可写为 $(|0\rangle+\sigma|1\rangle/(2\gamma))/\sqrt{1+1/(4\gamma^2)}$，内积模为 $s_\gamma=|4\gamma^2-1|/(4\gamma^2+1)$。保留绝对值时，条件最优总变差为 $\sqrt{1-s_\gamma^{2n}}$。大 $\gamma$ 时 $\log s_\gamma=-1/(2\gamma^2)+O(\gamma^{-6})$，故对任意 $\delta>0$，在 $x=\gamma/T\in[\delta,1]$ 上一致趋于 $\sqrt{1-e^{-\tau/x^2}}$。零点计数给出 $N(xT)/N(T)\to x$。$x<\delta$ 的质量趋于 $\delta$，再令 $\delta$ 下降即得积分。

只有一个副本时，舍弃绝对值保持最优总变差。偶、奇激发分量分别沿一条固定射线，且每个 $\gamma$ 给出的相干项同号。对于两个副本，置 $t=1/(2\gamma)$，偶向量为 $(1,t^2)/(1+t^2)$，奇振幅为 $\sqrt2\,t/(1+t^2)$。舍弃绝对值后的总变差为
$$
2\sqrt2\,\sqrt{\bigl(\mathbb E[t/(1+t^2)^2]\bigr)^2+
                   \bigl(\mathbb E[t^3/(1+t^2)^2]\bigr)^2},
$$
保留时为 $2\sqrt2\,\mathbb E[t\sqrt{1+t^4}/(1+t^2)^2]$。由方向为 $(1,t^2)$ 的向量均值的欧氏范数取等条件，两者相等恰在绝对值几乎处处恒定时。

对任意固定 $n\ge2$，若绝对值的分布支撑在 $\gamma>1/2$ 上且非常值，舍弃绝对值都会严格降低总变差。对 $t,s\in(0,1)$ 令 $E_n(w)=((1+w)^n+(1-w)^n)/2$、$O_n(w)=((1+w)^n-(1-w)^n)/2$。归一化的偶、奇激发内积分别为 $E_n(ts)/\sqrt{E_n(t^2)E_n(s^2)}$ 与 $O_n(ts)/\sqrt{O_n(t^2)O_n(s^2)}$。当 $t\ne s$ 时，奇内积除以偶内积严格大于一。事实上，$O_n(w)/E_n(w)=\tanh(n\,\operatorname{arctanh}w)$ 的对数关于 $\log w$ 严格凹。置 $u=\operatorname{arctanh}w>0$，其导数为 $n\sinh(2u)/\sinh(2nu)$，因 $x\coth x$ 严格递增，该导数严格递减。若舍弃绝对值时的迹范数三角不等式取等，则有共同收缩算子把归一化偶分量送到各自的奇分量，并保持其内积，与上述严格不等式冲突。此论证同时适用于原子分布和连续分布。

对任意正绝对值，同一判据给出全部取等情形。令 $H(x)=\log(O_n(e^x)/E_n(e^x))$。反转二项式系数可知，偶 $n$ 时 $H(-x)=H(x)$，奇 $n$ 时 $H(-x)=-H(x)$。当 $n\ge2$ 时，$x=0$ 处的导数为零。偶数情形在整条实线上严格凹，故取等要求绝对值恒定。奇数情形在负半轴严格凹、在正半轴严格凸，同侧两个不同点不能取等。对异侧的一对 $-v,w$，若 $0<v<w$，令 $m=(w-v)/2$。由于 $H'$ 在正半轴严格递增，$\tfrac12(H(w)-H(v))=\tfrac12\int_v^w H'(x)\,dx$ 大于 $\int_0^m H'(x)\,dx=H(m)$。反射给出 $v>w$ 时的不等式。因此奇 $n\ge3$ 的非常值取等分布，在 $t$ 参数中只能支撑于 $\{t,t^{-1}\}$。反过来，互为倒数的两点给出相同的归一化 Gram 矩阵，两对向量张成空间间的等距变换达到迹范数界。换回绝对值，即允许两点的乘积为 $1/4$。

舍弃绝对值时，把对称的 $n$ 副本空间嵌入按激发数 $k$ 编号的 $\ell^2(\mathbb N_0)$。置 $z=\sqrt n/(2\gamma)$，其第 $k$ 个系数为
$$
\binom nk^{1/2}(\sigma z/\sqrt n)^k(1+z^2/n)^{-n/2}\quad(0\le k\le n).
$$
在 $z$ 的紧集上，该向量依范数一致趋于相干态 $|\sigma z\rangle=e^{-z^2/2}\sum_{k\ge0}(\sigma z)^k|k\rangle/\sqrt{k!}$。每个固定分量一致收敛，激发数 $K$ 以上的平方尾和由二项或 Poisson 均值给出一致上界 $z^2/K$。向量收敛给出投影的迹范数收敛。对 $x\ge\delta$，$z$ 一致趋于 $\sqrt{\tau}/(2x)$，而 $x$ 的经验分布趋于均匀分布。先在 $[\delta,1]$ 对有限激发截断积分，再令 $\delta\downarrow0$，得到两个不带绝对值记录的极限态
$$
\rho_\sigma^\tau=\int_0^1|\sigma\sqrt{\tau}/(2x)\rangle\langle\sigma\sqrt{\tau}/(2x)|\,dx.
$$
令 $P_e,P_o$ 分别投影到偶、奇激发数。$\rho_-^\tau$ 是 $\rho_+^\tau$ 的奇偶共轭，故 $U(\tau)=\tfrac12\|\rho_+^\tau-\rho_-^\tau\|_1=2\|P_e\rho_+^\tau P_o\|_1$。先去掉 $x<\delta$，再截断激发数，可用有限矩阵逼近此量，上述尾界控制迹范数误差。

记 $a=\sqrt{\tau}/2$，偶奇矩阵元有显式公式
$$
\langle 2i|\rho_+^\tau|2j+1\rangle
=\frac{a\,\Gamma(i+j,a^2)}{2\sqrt{(2i)!(2j+1)!}}\qquad(i,j\ge0).
$$
其中 $\Gamma$ 为上不完全伽马积分。将两个相干态系数相乘，再换元 $z=a/x$ 即得该式。

有限正 $\tau$ 时，$0<U(\tau)<L(\tau)<1$。零和一激发数之间的矩阵元严格为正，给出左端不等式。带记录的积分被严格小于一的被积函数所界定。为证明中间的严格不等式，将偶奇块写为 $|z\rangle$ 的偶分量与奇分量所成秩一矩阵的积分。如果迹范数三角不等式取等，迹范数的极分解给出一个共同收缩算子，把几乎所有归一化偶分量送到相应的归一化奇分量。该算子保持每个此类向量的范数，因而保持它们的两两内积。对 $z,w>0$，两种内积分別为
$$
\frac{\cosh(zw)}{\sqrt{\cosh(z^2)\cosh(w^2)}},\qquad
\frac{\sinh(zw)}{\sqrt{\sinh(z^2)\sinh(w^2)}}.
$$
当 $z\ne w$ 时，第二个严格较大。函数 $s\mapsto\log\tanh(e^s)$ 严格凹，因为其导数 $2e^s/\sinh(2e^s)$ 严格递减。取中点便得该比值不等式，排除了共同收缩算子。

$\tau$ 趋于零时，$U(\tau)$ 与 $L(\tau)$ 都等于 $\sqrt{\tau}\log(1/\sqrt{\tau})+O(\sqrt{\tau})$。对 $L$ 在 $x=\sqrt{\tau}$ 分割积分，其上方的展开为 $\sqrt{\tau}/x+O(\tau^{3/2}/x^3)$。对 $U$，零与一之间的矩阵元给出下界 $2\int_0^1 z e^{-z^2}\,dx$，其中 $z=\sqrt{\tau}/(2x)$，同样展开给出相同首项。$L$ 提供匹配上界。若 $n=o(T^2)$，由保留绝对值时的上界可知总变差趋于零。若 $n/T^2\to\infty$，在固定基 $(|0\rangle\pm|1\rangle)/\sqrt2$ 分别测量各副本。在 $\delta T\le\gamma\le T$ 上，带符号均值的绝对值为 $4\gamma/(4\gamma^2+1)\gg1/T$。Hoeffding 不等式使此区间的多数表决误差趋于零。最后令 $\delta\downarrow0$，两种方式的近似恢复都趋于完全。

损失 $L(\tau)-U(\tau)$ 有严格正的 $\sqrt{\tau}$ 阶项。写 $e(z)=P_e|z\rangle$、$o(z)=P_o|z\rangle$，并记 $e_\perp,o_\perp$ 为分别去掉 $|0\rangle,|1\rangle$ 分量后的投影。置
$$
D=\int_0^\infty |e_\perp(z)\rangle\langle o_\perp(z)|\,\frac{dz}{z^2}.
$$
当 $a=\sqrt{\tau}/2\downarrow0$ 时，偶奇块除以 $a$ 后在迹范数下等于 $\log(1/a)|0\rangle\langle1|+K+o(1)$，其中
$$
K=\int_0^\infty \left(|e(z)\rangle\langle o(z)|
       -z\,\mathbf 1_{z<1}|0\rangle\langle1|\right)\frac{dz}{z^2}.
$$
激发展开给出零附近的被减分子在迹范数下为 $O(z^3)$。无穷远处的秩一项范数至多为 $1/2$。当 $t\to\infty$ 时，$t|0\rangle\langle1|+K$ 的迹范数为 $t+\operatorname{Re}\langle0|K|1\rangle+\|D\|_1+o(1)$。在左右分别施加形如 $\exp(V/t)$ 的酉变换，其中 $V$ 为有界反自伴算子，就能消去 $K$ 相对首坐标的非对角列和行。余下对角块的迹范数为 $|t+\langle0|K|1\rangle|+\|D\|_1$，舍去项的迹范数为 $O(1/t)$。

由此可得
$$
\lim_{\tau\downarrow0}\frac{L(\tau)-U(\tau)}{\sqrt{\tau}}
=\int_0^\infty
\bigl(\|e(z)\|\|o(z)\|-e_0(z)o_1(z)\bigr)\frac{dz}{z^2}-\|D\|_1>0.
$$
用 $\|e_\perp(z)\|\|o_\perp(z)\|$ 的加权积分控制 $\|D\|_1$。对两个分量范数向量应用 Cauchy–Schwarz，余下的被积函数严格为正，因为对每个 $z>0$，首坐标比例 $1/\sqrt{\cosh(z^2)}$ 与 $z/\sqrt{\sinh(z^2)}$ 都不等。

对共同幅值的均匀极限 $X\sim\operatorname{Unif}(0,1)$，存在 $c>0$，使得在充分大的 $\tau$ 上，遗忘 $X$ 的对比度损失满足
$$
L(\tau)-U(\tau)\ge c\,e^{-(1-2^{-21})\tau}.
$$
保留标签时的对比度缺口为 $O(e^{-\tau}/\tau)$。所用接收器与相干态极限沿用上文定义。

记 $a=\sqrt{\tau}/2$，在 $z\ge a$ 上取 $d\mu(z)=a\,dz/z^2$。在 $L^2(\mu)$ 上令 $A,E$ 的核分别为 $e^{-(z-w)^2/2}$ 与 $e^{-(z+w)^2/2}$。对偶、奇投影 $P_j$，定义合成算子 $S_j f=\sqrt2\int P_j|z\rangle f(z)\,d\mu(z)$。向量值核的平方范数可积，故两算子均为 Hilbert–Schmidt。其正的迹类 Gram 算子分别为 $S_e^*S_e=A+E$ 和 $S_o^*S_o=A-E$，且 $U(\tau)=\|S_e S_o^*\|_1$。对两合成算子作极分解可得
$$
U(\tau)=\|(A+E)^{1/2}(A-E)^{1/2}\|_1 .
$$
且 $\operatorname{tr}A=1$。对单位标签向量 $f$，记 $\alpha=\langle f,Af\rangle$、$\beta=\langle f,Ef\rangle$。在两个平方根间插入沿 $f$ 的投影及其补投影。秩一项的迹范数为 $\sqrt{\alpha^2-\beta^2}$，另一项由 Hilbert–Schmidt Cauchy–Schwarz 及算术–几何均值不等式界为 $1-\alpha$。故在 $\alpha>0$ 时
$$
1-U(\tau)\ge \alpha-\sqrt{\alpha^2-\beta^2}\ge\frac{\beta^2}{2\alpha}.
$$

固定 $0<\eta<1$，取区间 $z=a(1+\eta u)$、$0\le u\le1$，测度为 $d\mu=\eta(1+\eta u)^{-2}du$。令 $f(z)=N(1+\eta u)^2P_k(2u-1)$ 在此区间成立，区间外为零。这里 $P_k$ 为 Legendre 多项式，$N$ 使 $f$ 成为单位向量。由其平方积分为 $1/(2k+1)$，有 $N^2\asymp(2k+1)/\eta$。两个二次型中的权重恰好抵消。取 $R_k(u)=u^k(1-u)^k$，用 Rodrigues 公式并在两变量各作 $k$ 次分部积分，可将两组导数转移到核上，积分中乘以 $R_k(u)R_k(v)/(k!)^2$。端点项均消失。

对 $A$，由标准高斯的 Fourier 变换，核导数的绝对值不超过 $(\eta a)^{2k}(2k-1)!!$。对 $E$，导数为 $(\eta a)^{2k}\operatorname{He}_{2k}(t)e^{-t^2/2}$，其中 $t=a(2+\eta(u+v))$。首一概率型 Hermite 多项式 $\operatorname{He}_{2k}$ 的根绝对值至多为 $2\sqrt{2k}$，可由非对角元为 $\sqrt1,\ldots,\sqrt{2k-1}$ 的对称三对角矩阵及行和范数界得到。若 $k\le a^2/8$，则 $t$ 减去任一根后至少为 $a$。故 $E$ 的核导数至少为 $(\eta a)^{2k}a^{2k}e^{-2(1+\eta)^2a^2}$。用 beta 积分 $\int_0^1 R_k=(k!)^2/(2k+1)!$ 可得
$$
\frac{\beta^2}{2\alpha}\gg
 \eta(2k+1)\left(\frac{k!}{(2k+1)!}\right)^2
 \frac{(\eta^2 a^6)^k}{(2k-1)!!}e^{-4(1+\eta)^2a^2}
 \gg\frac{\eta}{k}\left(\frac{\eta^2 a^6}{18k^3}\right)^k e^{-4(1+\eta)^2a^2}.
$$
第二步用了 $(2k+1)!/k!\le(3k)^{k+1}$ 以及 $(2k-1)!!\le(2k)^k$。

取 $\kappa=2^{-16}$、$\eta=\kappa/32$、$k=\lfloor\kappa a^2\rfloor$。括号内的底至少为 $32/9>2$。额外指数代价 $8\eta+4\eta^2$ 至多为 $5\kappa/16$，而 $k\log 2\ge\kappa a^2/2-\log2$。吸收多项式因子后，得到 $1-U(\tau)\gg e^{-(4-\kappa/8)a^2}$。最后，$1-L(\tau)\le\int_a^\infty e^{-4z^2}a\,dz/z^2\le e^{-4a^2}/(8a^2)$。减去这一较小缺口并用 $\tau=4a^2$，即得所述指数。精确指数仍为开放问题。

上述损失下界也适用于副本预算随 $T$ 增长的有限 Cayley 系综。记 $\lambda=1-2^{-21}$。对任一固定 $c_0<1/\lambda$，存在 $c>0$ 与 $\tau_0$，使对充分大的 $T$，只要整数 $n$ 满足 $\tau_0\le\tau=n/T^2\le c_0\log T$，有限副本的有标签对比度与无标签对比度之差便至少为 $c e^{-\lambda\tau}$。

对有限正幅值测度 $\nu$，用未归一化对比度记 $\Delta(\nu)=L_\nu-U_\nu$。两项都随测度质量同比缩放。在奇偶块表示中，$L_\nu$ 是各幅值迹范数的两倍积分，$U_\nu$ 是积分后迹范数的两倍。由三角不等式，$\Delta(\nu_1+\nu_2)\ge\Delta(\nu_1)+\Delta(\nu_2)$，且右侧两项非负。因此可先限制到固定区间 $I=[(1+\eta)^{-1},1]$ 中的幅值 $x=\gamma/T$，其中 $\eta$ 沿用指数下界中的取值。

在 $I$ 上用密度
$$
g_T(x)=\frac{T}{2\pi N(T)}\log\!\left(\frac{Tx}{2\pi}\right)
$$
的光滑测度比较经验次概率测度。Riemann–von Mangoldt 公式的 $O(\log T)$ 余项给出 $I$ 中任意子区间上的配额差 $O(1/T)$，端点按解析重数计入。对充分大的 $T$，此密度一致夹在两个正常数之间。用 $x=(1+\eta u)^{-1}$ 换元后，密度变为 $w_T(u)\asymp\eta$。对这个次概率测度应用前述 Gram 论证时，$\operatorname{tr}A$ 等于该测度的质量 $m$，故投影界为 $m-U_\nu\ge\beta^2/(2\alpha)$。改用 $f=N P_k(2u-1)/w_T(u)$，归一化给出 $N^2\asymp\eta(2k+1)$，且权重恰好抵消。核的导数界照旧成立。由密度上界，有标签缺口 $m-L_\nu=O(e^{-\tau}/\tau)$。因此光滑限制系综的损失 $\gg e^{-\lambda\tau}$，其中常数对 $T$ 一致。

沿 $z=\sqrt{\tau}/(2x)$ 的相干态投影在 $I$ 上的迹范数总变差为 $O(\sqrt\tau)$，因为两投影的迹距离为 $2\sqrt{1-e^{-(z-w)^2}}\le2|z-w|$。以区间配额差作分部积分，经验限制测度与光滑限制测度的相干无标签对比度相差 $O(\sqrt\tau/T)$。有标签被积函数单调且不超过一，配额差造成的误差为 $O(1/T)$。

对每个 $x\in I$，实际 $n$ 副本向量的激发幅度平方服从参数 $p=z^2/(n+z^2)$ 的二项分布，相干态对应均值 $z^2$ 的 Poisson 分布。由二项到 Poisson 的逼近与 Poisson 耦合，总变差至多为 $np^2+|np-z^2|\le2z^4/n$。两向量各坐标的符号相同，其平方范数距离至多为总变差的两倍。因而投影的迹范数误差在 $I$ 上一致为 $O(z^2/\sqrt n)=O(\sqrt\tau/T)$。两种对比度都可用同阶误差转移到有限副本。最后在所述预算范围上一致有 $\sqrt\tau/T=o(e^{-\lambda\tau})$。用限制测度的损失不等式即还原全幅值系综的结论。
