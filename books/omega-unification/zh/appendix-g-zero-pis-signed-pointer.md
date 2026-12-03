# 零 π S 等时路线的相干符号指针

## 两条等时路线的相干符号指针 {#ou-zero-pis-coherent-signed-pointer}

设仪器有可访问的正交谱源 $|\sigma,\gamma\rangle$，其中 $\gamma$ 是谱高度的绝对值，$\sigma\in\{+1,-1\}$ 是其符号。使用二维路线寄存器 $r\in\{S,O\}$、四态指针 $|r,\sigma\rangle$，以及初态为 $|+_x\rangle$ 的钟量子比特。以路线和谱源的符号位为控制，用两次受控比特翻转将标签写入指针。该操作置换正交归一基，因而为酉算子。在可数谱高度下，对每个基态高度分别施行即可。分支 $(r,\sigma,\gamma)$ 的指针受控钟操作是 $\exp(-i(\varphi_r+\sigma\gamma t_r)Z/2)$，其中 $t_r$ 是校准时长，$\varphi_r$ 是仪器相位。各正交分块的直和为酉，且保留两个控制寄存器。

条件 Pauli $X,Y$ 给出 $\varphi_r+\sigma\gamma t_r$ 的余弦与正弦。零延时校准可测出 $\varphi_r$。补偿该相位后，加入由指针控制的 $\sigma\pi/2$ 偏置，令各分支的 $X$ 期望均为 $-\sin(\gamma t_r)$。随后对符号配对仍保留该正交分量。固定一个谱高度时，四个寄存器的联合维数为 $2\cdot2\cdot4\cdot2=32$。若制备设备给出精确的有限有理相位表 $z$，分支操作 $\operatorname{diag}(1,z)$ 也固定了分支标量，因而同时给出相干路线叠加上的操作与条件钟分布。

在正文平面例子的标准联络 $A=(x\,dy-y\,dx)/(1+|z|^2)$ 下，半径 $R$ 的外上半圆从左向右时有 $\int_O A=-\pi R^2/(1+R^2)$。变换 $z\mapsto-z$ 后反向，使 $S$ 的两半相消，故 $\int_S A=0$。相对水平输运相位 $S/O$ 为 $\exp(-i\pi R^2/(1+R^2))$，在 $R=1$ 时为 $-i$。固定符号并对齐端点载体后，平衡的带标签路线态在基底 $|O\rangle|O,\sigma\rangle$、$|S\rangle|S,\sigma\rangle$ 下的逻辑 $Y$ 期望为 $-1$。这项读数联合访问路线和指针。迹掉正交指针后，仅作用于路线的 $Y$ 期望为零。[正文的 S 弧与联络](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

临界线坐标图对 $\rho=1/2+i\gamma$ 及其共轭都有 $|({\rho-1})/\rho|=1$，所以两种符号可具有相同的几何载体。同一输入态经任何符号指针信道均得到相同的输出分布。上述构造增添的操作前提是正交且与符号相关的可访问谱源及其标记耦合。匹配时长、共用谱样本且补偿仪器相位时，两条路线给出相同的条件钟态。几何和乐与保留符号分别需要对应的校准。

## 安装夹角决定精确带符号输运的时长 {#ou-zero-pis-mounted-echo-optimal-duration}

把零 π S 弧与外半圆安装在同一个环境旋量寄存器中。两条弧共用原直径，外臂可以绕此直径转动。以中点为零位的两条切向提举分别沿单位虚四元数轴 $e,f$。设 $c=e\cdot f$ 并保留带符号的弧长驱动 $x$。在这项校准中，时长为 $a$ 的相对调用是

$$
U_a(x)=\exp(ax f)\exp(2a|x|e),\qquad a|x|\le\pi/4.
$$

允许调用 $U_a$ 和其逆，并在中间施加固定的环境 $\mathrm{SU}(2)$ 旋转。代价只计调用时长的和。对于单位目标轴 $g$ 和 $t>0$，要求在零点两侧精确输出 $\exp(txg)$。若 $|c|<1$，令 $\theta=\arccos|c|$。最短总调用时长为

$$
t\left\lceil\frac{\pi}{2\theta}\right\rceil .
$$

两轴正交时，两次各 $t/2$ 的调用即达到此值。任意微小的非零倾斜都会使精确时长至少翻倍。两轴平行时无法从该模型精确提取带符号的旋转。

上界来自单位轴的半条大圆。取 $M=\lceil\pi/(2\theta)\rceil$，从 $f_0=g$ 到 $f_M=-g$ 等分大圆，邻轴间距为 $\pi/M\le 2\theta$。每对邻轴都有一个单位轴 $e_j$，与二者的内积都是 $c$。当两邻轴不反向时，可以取其单位角平分线乘 $c/\cos(\pi/(2M))$，再用大圆法向补足长度。正交的单段情形直接取法向。两个有序轴对都可由固定旋转从 $(e,f)$ 得到。在 $a=t/2$ 时，把第一对的正向调用乘第二对的逆调用，正中间的偶旋转消去，只余 $\exp(ax f_j)\exp(-ax f_{j+1})$。沿大圆相乘，内轴因子依次抵消，端点给出 $\exp(txg)$。共调用 $2M$ 次。

下界使用同参旋转的刚性。若有限个 $\exp(x B_i)$ 的乘积在开区间恰为 $\exp(xH)$，先合并相邻共线的虚四元数指数，删除零项。在剩余矩阵乘积中令 $x=iy$ 并让 $y$ 趋于正无穷。每个因子的主项为 $e^{y\|B_i\|}$ 乘一个秩一投影。相邻非共线意味着相邻投影的像不正交，故主项乘积非零，增长率为 $\sum_i\|B_i\|$。等式右边增长率为 $\|H\|$，而零处求导给出 $H=\sum_i B_i$。严格三角不等式说明合并后只剩目标轴。故每条无向轴上的带符号指数系数总和分别守恒。这里可以对 $x$ 取复数，是因为每侧固定符号的乘积与目标都是整函数。

将固定控制移动到调用序列的一端。以 $X_i,Z_i$ 记第 $i$ 项经共轭并带正逆符号的两轴，分别对应奇与偶指数，它们仍满足 $X_i\cdot Z_i=c$。在 $x$ 的两侧分别用上述轴系数守恒，再作差，得到每条偶轴上的系数和为零。两侧相加给出奇轴系数和为 $t[g]$，记号满足 $[-g]=-[g]$。对于每条偶轴，把正向与反向的时长配成等权对，配对总权重为调用总时长的一半。每对奇轴的贡献可写为 $w([u]-[v])$，其中 $u,v$ 与同一单位偶轴的内积都是 $c$。故 $\angle(u,v)\le2\theta$。

以 $d_\theta(u,v)=\lceil\angle(u,v)/(2\theta)\rceil$ 计单位球面上的允许步数。奇函数 $\phi(u)=(d_\theta(u,-g)-d_\theta(u,g))/2$ 在每一步上的变化不超过一，且 $\phi(g)=M/2$。把它作用在奇轴系数和 $t[g]$ 上，得 $tM/2$ 不超过配对总权重。这就给出所需下界。若 $|c|=1$，两侧的一阶导数相同会令偶轴带符号向量和为零，奇轴与其平行也同时消失，无法得到非零目标导数。

若输出是 $\mathrm{SO}(3)$ 中的整个标架，精确时长相同。把调用序列在零处的旋量提升固定为单位元后，两条旋量路径提升同一条连续标架路径。它们的商连续取值于 $\{1,-1\}$，并在零处为 $1$，所以两条提升处处相等。

在固定的双侧有界区间上一致逼近的最小极限预算为 $t/\sqrt{1-c^2}$。记 $d=\sqrt{1-c^2}$，取两次比较，使偶因子抵消并留下 $\exp(ax(ce+dg))\exp(ax(-ce+dg))$，其中 $e\perp g$。以 $a=t/(2dN)$ 重复 $N$ 次，同一预算内的酉乘积公式误差至多为 $|c|t^2x^2/(2dN)$。反向下界来自两侧的一阶导数。任何预算一致有界的序列，在每侧的二阶导数范数都一致有界，因此一致收敛强制两侧导数收敛到 $tg$。偶向量和遂趋于零，而每项奇轴投影 $f_i-ce_i$ 的范数是 $d$。三角不等式给出下界。上述时长属于校准切向输运。共同 Hopf 纤维的相位与原生门在未知数据上的锐角可用性各需自己的校准。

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

## 精确符号指针所需的相位暴露时间 {#ou-zero-pis-phase-oracle-budget}

设装置只能通过已校准的相位查询取得 $x=\sigma\gamma$，且相位方向已知并有稳定参考。有限电路在第 $j$ 层使用 $e^{-ixG_j}$，其中 $G_j$ 为 Hermitian 算符且 $\|G_j\|\le t_j/2$。查询之间可用任意与 $x$ 无关的操作，包括下文构造所用的已知偏置相位。有限条经典反馈分支可用相干寄存器保存，并用来控制下一层的生成元，此时 $t_j$ 界住该层的所有分支。记 $\mathcal T=\sum_j t_j$。

记装置报告正号的概率为 $p_+(x)$。要求每个被检验的负纵标都不给出正报告，并设 $p_+(\gamma_1)\ge\vartheta>0$，其中 $\gamma_1$ 是首个正零点纵标。确定性读出和在首个纵标有至少 $\vartheta$ 成功概率的精确带标志读出都满足这些条件。于是
$$
\mathcal T\ge\frac{\pi}{4(T+\gamma_1)}\bigl(2N_{\rm d}(T)\log2-\log(1/\vartheta)\bigr).
$$
这里 $N_{\rm d}(T)$ 计数高度 $T\ge\gamma_1$ 内的互异正纵标。因此确定性精确符号电路需要 $\mathcal T=\Omega(\log T)$。即使允许带标志读出，只要在首个纵标成功概率为正，固定有限预算也无法覆盖全谱。

将固定操作作相干扩张，记其解析延拓为 $V(z)$。对正报告效应 $M$，整函数 $p_+(z)=\langle\psi,V(\bar z)^*M V(z)\psi\rangle$ 满足 $|p_+(z)|\le e^{\mathcal T|\operatorname{Im}z|}$，因为延拓后每个查询的算符范数至多为 $e^{t_j|\operatorname{Im}z|/2}$。每个被检验的负纵标是至少二阶的偶重零点，因为该函数在实轴非负且在 $\gamma_1$ 处非零。以 $\gamma_1$ 为中心、$2(T+\gamma_1)$ 为半径应用 Jensen 公式，每个所计零点按重数贡献至少 $\log2$。用 $|\sin\theta|$ 的周平均 $2/\pi$ 和中心的概率下界即得结论。临界线上单零点的正比例给出 $N_{\rm d}(T)\gg T\log T$。[单零点比例定理 1.1](https://arxiv.org/pdf/1002.4127)

对一次相干时延叠加，可以给出更强的判据。用纯时延寄存器承载支撑在 $[-A,A]$ 的概率律 $\mu$，在时延 $t$ 施加 $e^{ixt}$。对有限幅值列表，精确区分两符号当且仅当
$$
K(\gamma+\gamma')=0\quad\text{对列表中的每对 }\gamma,\gamma',
\qquad K(z)=\int e^{izt}\,d\mu(t).
$$
一个正号态与一个负号态的内积就是相应成对和处的变换值。单次二值测量要精确，两组态的张成空间必须正交，正交也充分。记不同成对和的集合为 $S_T$。用 Jensen 公式比较半径 $2T$ 与 $2eT$，得到 $A\ge\pi |S_T|/(2eT)$。这里 $K(0)=1$，每个和的正负两点都是零点，且 $|K(z)|\le e^{A|\operatorname{Im}z|}$。

上界可将各 $s\in S_T$ 的对称两点时延律 $\{\pm\pi/(2s)\}$ 卷积。其变换为余弦乘积，在每个所需成对和处消失。得到一个有限相干寄存器，半宽为 $(\pi/2)\sum_{s\in S_T}1/s=O(T\log^2 T)$。按两纵标的最大值落入哪个二进区间计数，再用截至区间上端 $u$ 的零点数 $O(u\log u)$，即可界住该和。若无序对的成对和互异，下界也为 $T\log^2 T$ 的量级。最后的最优量级使用这个明确的加法假设。[早先对指定零点频率的正滤波](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-window-zero-budget)

### 确定性的自适应构造

同一个有限符号列表允许一个确定性协议，最多使用 $2m-1$ 次相位查询，预算满足
$$
 \mathcal T\le 2\pi\sum_{j=1}^m\gamma_j^{-1}.
$$
保留两个符号的候选表，两表仍非空时重复下列检验。取各表中幅值最大的 $+\gamma_i$ 与 $-\gamma_j$，用新的 Ramsey 态查询时间 $\pi/(\gamma_i+\gamma_j)$。被检验的两个参数给出正交输出态。用这两个态为基作测量，删除属于另一结果的被检验候选。真实参数若恰是被检验值，则导致它被删除的测量结果概率为零，因此真实参数始终保留。任一表为空后，另一表的符号必正确。

删除 $r$ 个候选后，至少一符号的候选数只减少了至多 $\lfloor r/2\rfloor$。其最大剩余幅值至少为 $\gamma_{m-\lfloor r/2\rfloor}$。所以该层所有分支的最长查询时间不超过 $\pi/\gamma_{m-\lfloor r/2\rfloor}$。对 $0\le r\le2m-2$ 求和，并给已结束分支补零暴露，即得所述预算。对零点目录分部求和，得到此构造的预算为 $O(\log^2 T)$。

在每次从两符号各选一个剩余候选、作最短时间的正交 Ramsey 检验、按结果只删除一个候选直至某表为空的策略中，上界量级最优。沿着每次删除较大幅值候选的分支走，平局用固定规则。两个最小幅值候选首次互相比较以前，两者始终保留，且都在两个所测输入夹成的闭区间内。因查询时间最短，区间内点的两个测量结果概率都为正。在端点处，唯一可发生的结果会保留该端点。因此，在两最小幅值候选互相比较前，这条分支对两个最小幅值输入都可发生。在那次比较选保留的端点为真实输入。此后它始终位于所测区间内，也从不被选中删除。完整分支对该输入有正概率。每次删除幅值 $d$ 的候选至少花费 $\pi/(2d)$，而清空的候选表失去了每一个幅值。所以零点目录上的最坏分支暴露时间至少为 $(\pi/2)\sum_j\gamma_j^{-1}=\Omega(\log^2T)$。

### 带失败标志的精确读出的对数代价

给定有限列表 $0<\gamma_1<\cdots<\gamma_m\le T$，在相位预算至多为 $\mathcal T$ 的精确带标志电路中，记 $\vartheta_*(\mathcal T)$ 为列表全部幅值及两符号上最小成功率的上确界。允许输出失败标志。对 $0<\mathcal T\le\pi m/(2T)$，记
$$
B=2\sum_{j=1}^{m}\log\frac{\pi m}{\mathcal T(\gamma_j+\gamma_1)}.
$$
则
$$
B-2m\ \le\ \log\frac1{\vartheta_*(\mathcal T)}\ \le\ B+\log2.
$$
该估计涵盖所述查询模型中的任意有限自适应电路。

下界使用以 $\gamma_1$ 为中心、半径为 $R=\pi m/\mathcal T$ 的 Jensen 公式。每个负输入是 $p_+$ 的至少二重零点，距中心为 $\gamma_j+\gamma_1$。因 $R\ge2T$，由同一个增长界可得
$$
\log\frac1{p_+(\gamma_1)}
\ge 2\sum_j\log\frac{R}{\gamma_j+\gamma_1}-\frac{2\mathcal T R}{\pi}
=B-2m .
$$
列表的最小成功率不超过该输入的成功率。

上界构造先独立掷公平硬币猜符号 $\epsilon$。第 $j$ 步用新量子位及延迟 $t=\mathcal T/m$，对 $x+\epsilon\gamma_j$ 作 Ramsey 测试。指定结果的概率为 $\sin^2(t(x+\epsilon\gamma_j)/2)$，其中已知偏置通过与 $x$ 无关的相位实现。只在每一步都得到指定结果时报告 $\epsilon$。猜错时至少一个概率为零。猜对时，幅值之和在 $[\gamma_1+\gamma_j,2T]$ 中，各角保持在单调的半象限。最坏成功率在 $\gamma_1$ 取得，等于 $\frac12\prod_j\sin^2(\mathcal T(\gamma_1+\gamma_j)/(2m))$。对 $0\le u\le\pi/2$ 用弦界 $\sin u\ge2u/\pi$，即得对数代价上界。

对高度 $T$ 内的零点列表，$m\asymp T\log T$，且对零点计数作分部求和有 $\sum_j\log(T/(\gamma_j+\gamma_1))=O(m)$。所以在 $\mathcal T=o(\log T)$ 的范围，精确带标志读出的对数代价主项为 $2m\log(m/(T\mathcal T))+O(m)$。

### RH 下确定性精确符号读出的最优暴露量级 {#ou-zero-pis-sharp-deterministic-phase-budget}

以引入的经典黎曼猜想为前提，沿用已校准的相位参考与已知固定控制。对高度 $T$ 以内的目录，确定性精确符号读出的最小暴露量为 $\Theta(\log T)$。下界来自前文的 Jensen 估计。为给出上界，先构造在两个符号目录上取精确值的有界三角多项式，再用等时长的量子比特查询实现其测量。[引入的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

记 $\Xi(x)=\xi(1/2+ix)$。由其正余弦表示，实轴上有 $|\Xi(x)|\le\Xi(0)$。具体地，设 $\psi(y)=\sum_{n\ge1}e^{-\pi n^2 y}$ 和 $f(u)=e^{u/2}\psi(e^{2u})$。把完备 ζ 函数的 Mellin 积分在一处分割，并使用 Jacobi theta 变换，得到
$$\Xi(x)=\frac12-2(x^2+1/4)\int_0^\infty f(u)\cos(xu)\,du.$$
同一个变换给出 $f(-u)=f(u)+\sinh(u/2)$，故 $f'(0)=-1/4$。两次分部积分把上式改写为 $2\int_0^\infty(f''-f/4)\cos(xu)\,du$。当 $u\ge0$ 时，$f''-f/4$ 的每个加项都是 $e^{u/2-r}(4r^2-6r)>0$，其中 $r=\pi n^2e^{2u}\ge\pi$。在 RH 下，偶整函数 $\Xi$ 的一阶 Hadamard 乘积按 $\pm\gamma$ 配对，得到
$$\frac{\Xi(x)}{\Xi(0)}=\prod_{\gamma>0}(1-x^2/\gamma^2).$$
各纵标按解析重数计数。通常的零点计数给出 $\sum\gamma^{-2}$ 收敛。配对乘积为偶函数，故指数前因子是常数，除以零点处的函数值即消去该常数。

取 $U=T$、$\delta=\pi/(2U)$，并对 $0<\gamma\le U$ 记 $s_\gamma=\sin^2(\delta\gamma)$。选择整数
$$b=\max\{1,\lceil\sum_{\gamma>U}U^2/\gamma^2\rceil\},\qquad q(s)=(1-s)^b\prod_{0<\gamma\le U}(1-s/s_\gamma).$$
$q$ 满足 $q(0)=1$ 且各根为正。若 $N(t)$ 按重数计数，则其次数 $d$ 满足
$$d=N(U)+\sum_{\gamma>U}U^2/\gamma^2+O(1)=2U^2\int_U^\infty N(t)t^{-3}\,dt+O(1)=\frac{U}{\pi}\log\frac{U}{2\pi}+O(\log U).$$
第二个等式由对各 $\gamma$ 从 $\max(U,\gamma)$ 起积分 $2U^2t^{-3}$ 并求和得到。最后一个等式用黎曼–冯·曼戈尔特公式。下面证明 $0\le s\le1$ 时 $|q(s)|\le1$。

对 $s<1$ 写 $s=\sin^2\theta$，其中 $0\le\theta<\pi/2$，并令 $x=\theta/\delta$。置 $\phi=\delta\gamma$，和差公式给出
$$1-\frac{\sin^2\theta}{\sin^2\phi}=\left(1-\frac{\theta^2}{\phi^2}\right)\frac{\operatorname{sinc}(\phi+\theta)\operatorname{sinc}(\phi-\theta)}{\operatorname{sinc}^2\phi}.$$
这里 $\operatorname{sinc}(v)=\sin(v)/v$ 在零处延拓为一。由于 $\log\operatorname{sinc}$ 在 $(-\pi,\pi)$ 凹，右侧的商落在 $[0,1]$。它的二阶导数在非零处为 $1/v^2-1/\sin^2v<0$，在零处也有负的极限值。因此 $\gamma\le U$ 的乘积绝对值由对应的截断 $\Xi$ 乘积界住。对于尾部，令 $y=(x/U)^2$，用 $r\mapsto-\log(1-ry)$ 在 $[0,1]$ 上的凸性得到
$$-\sum_{\gamma>U}\log(1-x^2/\gamma^2)\le-b\log(1-y)\le-b\log(1-s).$$
第二个不等式用到 $\sin\theta\ge2\theta/\pi=x/U$。所以 $\Xi$ 乘积的正尾部至少为 $(1-s)^b$。结合 $|\Xi(x)|\le\Xi(0)$，即得 $|q(s)|\le1$。在 $s=1$ 直接用因子 $(1-s)^b$。

对 $r>0$ 定义实多项式
$$H_r(s)=\frac{1-(q(s)/q(-r))^2}{s+r},\qquad P(s)=\frac1\pi\int_0^\infty r^{-1/2}H_r(s)\,dr.$$
分子被 $s+r$ 整除，故 $H_r$ 次数至多 $2d-1$。逐系数作多项式除法，由 $q(0)=1$ 得 $r\downarrow0$ 时各系数有界。将分子写成 $(q(-r)^2-q(s)^2)/q(-r)^2$ 并提取 $q^2$ 的差商，得到 $r\to\infty$ 时各系数为 $O(1/r)$。因此逐系数积分收敛，$P$ 次数至多 $2d-1$。由于 $q$ 的根都为正，$q(-r)\ge1$。对 $0<s\le1$，被积函数在零与 $r^{-1/2}/(s+r)$ 之间。后者积分除以 $\pi$ 为 $s^{-1/2}$。在每个根 $s_\gamma$ 处达到上界。两积分相减可知，$s^{-1/2}-P(s)$ 在任一正根附近是 $q(s)^2$ 与光滑函数的乘积。因此 $P$ 是 $s^{-1/2}$ 的 Hermite 插值多项式，各节点的插值重数为其在 $q$ 中重数的两倍。这 $2d$ 个条件唯一给出其系数。因此
$$p(\theta)=\frac{1+\sin\theta\,P(\sin^2\theta)}2$$
是次数至多 $4d-1$ 的实三角多项式，在整圆上取值于 $[0,1]$，并在每个 $\theta=\delta\gamma$ 精确取一、在 $\theta=-\delta\gamma$ 精确取零。

为实现测量，令 $z=e^{i\theta}$。由标量 Fejér–Riesz 定理，$p=|a(z)|^2$、$1-p=|c(z)|^2$，其中 $a,c$ 是次数至多 $4d-1$ 的普通多项式。列向量 $v=(a,c)^t$ 在圆上范数为一。若其次数 $e>0$，由范数平方的第 $e$ 个 Fourier 系数可知最高次系数 $v_e$ 与常数系数 $v_0$ 正交。记 $\Pi$ 为最高次系数直线上的正交投影，则 $(I-\Pi+z^{-1}\Pi)v(z)$ 是次数至多 $e-1$ 的多项式，且圆上范数仍为一。迭代得到常数单位列向量。逆转分解，每个因子 $I-\Pi+z\Pi$ 都可由 $e^{-ix\delta(I/2-\Pi)}$ 实现，至多差一个公共标量相位。各 $I/2-\Pi$ 由已知固定控制把同一个 $Z/2$ 共轭得到，故所有查询只需一个物理相位生成元。至多 $4d-1$ 次查询后读取第一坐标即实现 $p$。总暴露量至多 $(4d-1)\delta=2\log(T/(2\pi))+O(\log T/T)$。由有效零点计数上界即可选取整数阻尼次数，所需零点目录截至 $T$。等时装置中这种已校准的谱查询的物理来源仍未确定。

### 暴露量上界的首项系数为一 {#ou-zero-pis-leading-sharp-phase-budget}

可以把前述构造的阻尼次数降至 $O(T)$。零点密度的首项在 sinc 变形与省略的乘积尾部之间抵消。因此同一电路构造的暴露量至多为 $\log(T/(2\pi))+O(1)$。若互异正纵标计数与含重数计数渐近相等，这个首项系数也是必要的。

令 $U=T$、$s=\sin^2\theta<1$、$x=2U\theta/\pi$、$y=(x/U)^2$ 与 $S=-\log(1-s)$。以 $g(v)=\log\operatorname{sinc}(v)$ 定义
$$
F(t)=\begin{cases}
g(\pi t/(2U)+\theta)+g(\pi t/(2U)-\theta)-2g(\pi t/(2U)),&0\le t\le U,\\
-\log(1-x^2/t^2),&t>U.
\end{cases}
$$
当 $x$ 避开零点时，未加阻尼的正弦乘积模长的对数为 $\log|\Xi(x)/\Xi(0)|+\sum_{\gamma>0}F(\gamma)$。在零点处直接用相应零因子。

在 $[0,U]$，$F$ 非正且非增。Euler 正弦乘积给出 $g(v)$ 的偶次幂级数，各系数为负。展开 $g(\phi+\theta)+g(\phi-\theta)-2g(\phi)$ 后，只剩含正偶次 $\theta$ 的项，它们对非负变量 $\phi$ 的系数非正。因此该段在 $U$ 处取值为 $\log(1-s)-\log(1-y)\in[-S,0]$。在 $(U,\infty)$，正的尾段单调递减至零，由前文凸性估计有 $F(t)\le(U/t)^2 S$。其导数绝对值为 $2x^2/[t(t^2-x^2)]$，在 $[2U,\infty)$ 为 $O(x^2/t^3)$。

对常数密度，积分恰好抵消。对 $\int_0^\infty\log|1-x^2/t^2|\,dt$，把连续原函数 $t\log|1-x^2/t^2|+x\log|(t+x)/(t-x)|$ 在两端代入即得零。又有
$$\int_0^{\pi/2}\log|1-\sin^2\theta/\sin^2\phi|\,d\phi=0.$$
将后一被积函数拆成 $\log|\sin(\phi+\theta)|+\log|\sin(\phi-\theta)|-2\log\sin\phi$。由积分端点的对称性，积分对 $\theta$ 的导数为零，且在零处取值为零。以 $\phi=\pi t/(2U)$ 换元后用第二个积分减去第一个积分，再用 log-sinc 恒等式得到 $\int_0^\infty F(t)\,dt=0$。

写 $N(t)=(t/(2\pi))(\log(t/(2\pi))-1)+E(t)$，其中 $|E(t)|\le C_0\log(2+t)$。对平滑计数作积分时，其密度的常数部分 $\log(U/(2\pi))/(2\pi)$ 贡献为零。其余部分绝对值至多为 $US/\pi$。在 $U$ 以下用 $|F|\le S$ 积分 $|\log(t/U)|$，在 $U$ 以上用 $(U/t)^2 S$ 积分 $\log(t/U)$。当 $U\ge1$，$E$ 的 Stieltjes 项绝对值至多为 $6C_0S\log(3+2U)$。在 $U$ 处，$F$ 的跳跃为 $S$，故合计边界项至多为 $C_0S\log(2+U)$。$U$ 以下与从 $U$ 到 $2U$ 的变差项分别至多为 $C_0 S\log(2+2U)$。在 $2U$ 以上，使用 $|F'|\le 8x^2/(3t^3)$、$x^2/U^2\le S$ 以及 $\log(2+t)\le\log(2+2U)+\log(t/(2U))$ 积分。若 $U$ 恰为纵标，其计数跳跃归入前段。因此在 $q$ 中取 $b=\lceil U/\pi+6C_0\log(3+2U)\rceil$ 即可。次数为 $N(U)+b$，此取值的暴露量至多为 $(4d-1)\pi/(2U)=\log(U/(2\pi))+1+O(\log U/U)$。

为得首项下界，记任意确定性精确电路的正报告概率为 $p_+(x)$，暴露量为 $\mathcal T$。对目录的每个 $j$ 都有 $p_+(\gamma_j)=1$ 和 $p_+(-\gamma_j)=0$。由中值定理，$-\gamma_1$ 与 $\gamma_1$ 之间某个实点 $c$ 满足 $p_+'(c)=1/(2\gamma_1)$。每个被检验的输入是实轴上的极值点，所以是导数的零点。相邻正输入的两端概率均为一，相邻负输入的两端概率均为零。对每个这样的区间在 $p_+$ 上用 Rolle 定理，另得一个位于开区间内的导数零点。将互异纵标排序，每个 $j\ge2$ 对应四个新的导数零点，它们距 $c$ 都不超过 $\gamma_j+\gamma_1$，分别来自两符号和前面的两个开区间。首对输入另给两个零点。在半径 $1/(1+\mathcal T)$ 用 Cauchy 估计得到 $|p_+'(z)|\le e(1+\mathcal T)e^{\mathcal T|\operatorname{Im}z|}$。以 $c$ 为中心、$T+\gamma_1$ 为半径用 Jensen 公式，得到
$$\frac{2\mathcal T(T+\gamma_1)}\pi+\log\bigl(2e\gamma_1(1+\mathcal T)\bigr)\ge4\int_0^T\frac{N_{\rm d}(u)}u\,du-O(\log^2 T).$$
误差含首对输入，以及 $\log(T/\gamma_j)$ 与 $\log((T+\gamma_1)/(\gamma_j+\gamma_1))$ 的差，因 $\sum_{\gamma_j\le T}\gamma_j^{-1}=O(\log^2 T)$。若 $N_{\rm d}(T)\sim T\log T/(2\pi)$，对暴露量为 $O(\log T)$ 的电路序列可得 $\mathcal T\ge(1-o(1))\log T$，更大的暴露量已满足该下界。在这个额外的互异计数假设下，最小暴露量渐近于 $\log T$。
