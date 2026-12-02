# O.2.7.4 趋零 Rényi 阶的中点熵密度 {#sec-ch39-s05-s08-s07-s04-vanishing-renyi-entropy}

两个格点共享一个费米子时，中点只有一个占据概率 $1/2$，所有阶数都给出 $\log2$。较长的开链还含有几乎全空或全满的模式。把一项微小权重 $w$ 提为 $w^\alpha$ 时，决定它能否在熵中被分辨的是 $\alpha|\log w|$。均匀链取 $\alpha=1/n$，每个半链格点的极限熵约为 0.26582 纳特。

::: {.remark #rem-ch39-p2e-vanishing-renyi-midpoint title="随链长趋零的中点 Rényi 阶"}
**当 Rényi 阶随链长趋于零。** 零阶中点熵数的是非零 Schmidt 权重的个数。只要仍为正，最小的权重与最大的权重都算一个。对每条跃迁严格为正的半填充有限开链，这个数恰为 $2^n$，所以 $E_0=n\log2$。固定 Tribonacci 跃迁比 $0<\rho\le1$，正阶从零增大时，熵密度在 $1/n$ 尺度上开始偏离满值。对所有起点一致，当 $n\to\infty$ 时有
$$
 E_{\alpha_n}/n\to\log2\quad\Longleftrightarrow\quad \alpha_n n\to0,
 \qquad E_{\alpha_n}/n\to0\quad\Longleftrightarrow\quad \alpha_n n\to\infty .
$$
若 $a/n\le\alpha_n\le b/n$，其中 $0<a\le b$ 固定，熵密度与两端点都保持正距离。更定量地，对每个正阶及一切充分大的 $n$，熵亏损 $n\log2-E_\alpha$ 与 $n\min(\alpha n,1)$ 同阶。常数可依赖于 $\rho$。

**有限谱的乘积公式。** 以 $t_j>0$ 表示第 $j$ 条键的跃迁，$\epsilon_1,\ldots,\epsilon_n$ 表示正能量。半填充投影 $P$ 的像由负能态张成。令 $Z$ 为 $\operatorname{sgn}H$ 跨切口的方块，则
$$
 \left.\frac{dE_\alpha}{d\alpha}\right|_{0+}=\log|\det Z|,
 \qquad
 |\det Z|=\frac{2^n\prod_{j=1}^{2n-1}t_j^{\min(j,2n-j)}}
 {\prod_{i,j=1}^{n}(\epsilon_i+\epsilon_j)}.
$$
将所有单位正交负能本征向量排成列，其左右两半分别组成 $L,R$，则 $Z=-2LR^*$。由开链三项递推，能量 $\lambda$ 的本征向量的前 $n$ 个分量，分别等于首分量乘以次数从零到 $n-1$ 的多项式，其中 $j$ 次项的首项系数为 $(t_1\cdots t_j)^{-1}$。从右端递推同理。两个行列式都是非零因子乘以范德蒙行列式。记特征多项式为 $p$，$\lambda-H$ 的端点余子式为 $\prod t_j$，故归一化本征向量满足 $|v_1v_{2n}|=\prod t_j/|p'(\lambda)|$。相乘后，导数中同号能量之间的间距恰与两个范德蒙因子消去，得到上式。特别地，半链压缩投影的每个本征值 $\nu$ 都严格介于零和一之间，因为对应奇异值 $z=2\sqrt{\nu(1-\nu)}>0$。所有独立占据权重相乘便给出秩 $2^n$。令 $x=|\log(\nu/(1-\nu))|/2$，则 $z=1/\cosh x$。单模熵等于 $\log2+[\log\cosh(\alpha x)-\alpha\log\cosh x]/(1-\alpha)$，求导即得第一个等式。

导数的宏观系数与起点无关。以 $\mu_\rho$ 表示正能量的极限概率分布，$\bar\ell_\rho$ 表示字中 $\log t_j$ 的空间均值。对起点一致有
$$
 -n^{-2}E'_0\longrightarrow
 D_\rho=\iint\log(x+y)\,d\mu_\rho(x)d\mu_\rho(y)-\bar\ell_\rho
 \ \ge\log2.
$$
将 $H$ 的固定偶数次幂的迹除以格点数，所得是有限跃迁词的平均量，加上 $O(1/n)$ 的端点误差。本原替换的词频对起点一致，在 $[0,2]$ 上用能量平方的多项式逼近连续函数，得到正能量概率测度的弱收敛。三角形键权除以 $n^2$ 后总和为一，且可写为同心嵌套区间上键和的叠加，因此一致词频也给出其加权均值极限 $\bar\ell_\rho$。开链的完美匹配给出 $\prod_i\epsilon_i=\prod_{j\ {\rm odd}}t_j$，而 $\epsilon_i\le2$，故对于 $L\ge1$，低于 $e^{-L}$ 的正能量比例至多为 $C_\rho/L$。独立抽取两个正能量，$x+y<e^{-L}$ 要求二者都低于 $e^{-L}$，故其概率至多为 $C_\rho/L^2$。将此界从 $T$ 积分至无穷，得把 $\log(x+y)$ 从下方截到 $-T$ 引起的积分误差至多为 $C_\rho/T$，对起点一致。最后，$\log(x+y)\ge\log2+(\log x+\log y)/2$。对有限链，$n^{-1}\sum_i\log\epsilon_i\to\bar\ell_\rho$，因为由电荷界，每个区间上 $\log t_j$ 的交错和都是 $O_\rho(\log^2(2n+2))$。[@thm-ch39-p2e-tribonacci-uniform-log-squared]这就给出 $D_\rho$ 的下界。均匀链的系数还可显式计算，
$$
 D_1=\frac{7\zeta(3)}{\pi^2}.
$$
此时 $x=2\cos u$，$u$ 在 $[0,\pi/2]$ 上均匀分布。由 $2\cos u+2\cos v=4\cos((u+v)/2)\cos((u-v)/2)$，对 $\log(2\cos w)$ 的 傅里叶级数先作 Abel 正则化，再利用角点对数可积取极限，得到 $2\sum_{k\ge1}(-1)^{k-1}(2\sin(k\pi/2)/(k\pi))^2/k$。偶数项全为零。

即便所有跃迁相同，开链两端仍给熵在 Rényi 阶为零处的一阶导数留下可见修正。令 $m=n+1/2$、$U=4G/\pi$，其中 $G$ 为 Catalan 常数，记 $D=7\zeta(3)/\pi^2$。有限链的响应为
$$
 -E'_0=Dm^2-Um-n\log2+\frac{\log n}{12}
       +\frac23\log2-\frac1{12}\log\pi-\zeta'(-1)+O(n^{-1}).
$$
为分离对数项，取 $x_i=(i+1/2)/m$、$0\le i<n$，则正能量为 $2\sin(\pi x_i/2)$。写 $\log(2\sin(\pi x/2)+2\sin(\pi y/2))=\log(x+y)+g(x,y)$。由正弦和角公式，$g$ 在闭正方形上光滑。奇性项的二重和恰为 $\log G_B(2n+1)-2\log G_B(n+1)-n^2\log m$，其中 $G_B$ 为 Barnes $G$ 函数。用其大参数展开得到
$$
 m^2(2\log2-3/2)-m(2\log2-1)+\frac{\log n}{12}
 +\frac5{12}\log2-\zeta'(-1)+O(n^{-1}).
$$
二次项系数为该奇性项在正方形上的积分，一次项系数为其在 $x=1$ 边上的积分取负号。[Barnes 函数的渐近展开](https://dlmf.nist.gov/5.17)

对光滑函数 $f$，Euler–Maclaurin 公式给出同一组节点上的和为 $m\int_0^1 f-f(1)/2+[f'(1)/12+f'(0)/24]/m+O(m^{-2})$。沿两个坐标先后用于 $g$，其常数项为 $g(1,1)/4+\int_0^1[\partial_x g(1,y)/6+\partial_x g(0,y)/12]dy=\log(8/\pi)/12$。事实上 $g(1,1)=\log2$，两个偏导积分分别为 $-\log2$ 与 $\log(4/\pi)$，后者来自 $\pi/[2\sin(\pi y/2)]-1/y$ 的积分。将两部分相加，得到整个正方形的积分 $D$ 和边界积分 $U$，后者的被积函数为 $\log(2+2\sin(\pi y/2))$。有限谱乘积再给出 $-n\log2$。

当允许的跃迁词随 $n$ 改变、跃迁下界 $\rho_n^2$ 趋于一时，也得到同一系数。事实上，$\|H-H_0\|\le2(1-\rho_n^2)$ 保证正能谱分布趋于均匀链的能谱分布，上述二重对数尾估计对 $\rho_n\ge1/2$ 一致，且 $\log t_j$ 的加权均值趋于零。因此若还有 $0<\alpha_n n\to0$，便有 $n\log2-E_{\alpha_n}\sim[7\zeta(3)/\pi^2]\alpha_n n^2$，对这些跃迁词一致。

**跨过 $1/n$ 尺度。** 对 $[\rho^2,1]$ 中的任意跃迁词，每个 $x$ 至多为 $C_\rho n$。事实上，左端递推给出的多项式在首格点的谱测度下单位正交。对第 $i$ 个负能量 $\lambda_i$，取次数至多为 $n-1$ 的插值多项式，使其在每个负能量 $\lambda_j$ 处取值 $\delta_{ij}/v_1(\lambda_i)$。插值分母的绝对值是 $|v_1(\lambda_i)|\prod_{j\ne i}|\lambda_i-\lambda_j|$。由端点余子式，其倒数等于 $|v_{2n}(\lambda_i)|\prod_{j=1}^n(\epsilon_i+\epsilon_j)/\prod t_j\le4^n/\prod t_j$。在全谱上，分子每个因子的绝对值至多为四。在上述正交多项式基底中，系数向量的 欧氏范数等于谱 $L^2$ 范数，故由上确界控制，至多为 $C_\rho^n$。取实本征向量，这些系数向量正是 $(L^*)^{-1}$ 的各列。将 $\sqrt n$ 吸收到指数常数后，便有 $\sigma_{\min}(L)\ge C_\rho^{-n}$。右端对 $R$ 的估计相同，从而得到 $x$ 的上界。由 $\log\cosh y\le y^2/2$，
$$
 E_\alpha=n\log2+\alpha E'_0+O_\rho(\alpha^2 n^3),\qquad 0\le\alpha\le1/2.
$$
当 $\alpha n$ 充分小时，$D_\rho>0$ 给出熵亏损的双侧估计。对更大的 $\alpha n$，利用 Rényi 熵的单调性和上界 $n\log2$ 即可。又因 $0<\alpha<1$ 时 $h_\alpha(\nu)\ge\log(1+e^{-2\alpha x})$，只要 $\alpha n$ 有界，$E_\alpha/n$ 就有一致正下界。

为估计更高阶数的熵密度，取 $0<\alpha\le1/2$、$L\ge1$ 和 $g=e^{-L}$。由完美匹配，满足 $|\lambda|<g$ 的本征值只有 $O_\rho(n/L)$ 个。用 [O.2.7.3 节](ch39-s05-s08-s07-s03-weak-modulation-entropy.md) 的有理函数逼近符号函数，以 $g$ 作为截断能量，截断指标取 $j$。在 $|\lambda|\ge g$ 上误差至多为 $C(3/5)^j$，而在低能本征空间可精确补齐误差，所增秩至多为该空间的维数。有理式的跨块秩至多为 $Cj(1+L)$，即使确有低能本征值也成立。因此越过前 $O_\rho(n/L)$ 个奇异值后，其余奇异值每 $C(1+L)$ 个一组，由 $C(3/5)^j$ 按组递减地控制。整个阶数范围都有 $\varphi_\alpha(z)\le2z^{2\alpha}$，求和给出 $E_\alpha\le C_\rho[n/L+(1+L)/\alpha]$。当 $n\alpha\ge1$ 时取 $L=\sqrt{n\alpha}$，便得 $E_\alpha/n\le C_\rho/\sqrt{n\alpha}$。以 $1/2$ 阶的值和单调性控制更高阶数。

**过渡区内的熵密度。** 若 $\alpha_n n\to a\in(0,\infty)$，且 Tribonacci 跃迁比趋于任意 $0<\rho\le1$，则熵密度对起点一致地趋于函数 $\mathcal H_\rho(a)$。在 $\rho=1$ 时可以取任意跃迁下界趋于一的词。令 $\omega_\rho$ 是无穷体积极限中全部能量的概率分布，其正半轴部分归一化为概率后即为 $\mu_\rho$。在由 $2\omega_\rho$ 控制的概率测度上取最大值，
$$
 F_\rho(b)=\max_{0\le\nu\le2\omega_\rho,\ \int d\nu=1}
 \left\{\iint\log|x-y|\,d\nu(x)d\nu(y)+b\nu([-2,0])\right\}-\bar\ell_\rho .
$$
其分布意义下的二阶导数是紧支撑概率测度。过渡区的熵密度为
$$
 \mathcal H_\rho(a)=\int\log(1+e^{-a|x|})\,dF_\rho''(x).
$$
它从 $\log2$ 严格下降至零，在零点的右导数为 $-D_\rho$。

非常相近的能级由下式控制，
$$
 \iint\log|x-y|\,d\omega_\rho(x)d\omega_\rho(y)=\bar\ell_\rho .
$$
对均匀链，$\omega_1$ 是 $2\cos\theta$ 的分布，其中 $\theta$ 在 $[0,\pi]$ 上均匀。由余弦之差的积化公式及 $\log|2\sin(t/2)|$ 在一个周期上的零均值，其对数势在 $[-2,2]$ 上恒为零。对 $0<\rho<1$，考虑双向 Tribonacci 移位上的 Jacobi 转移矩阵。该移位线性回归。事实上，取各类瓦片长度均达到 $L$ 的最小替换深度，最长瓦片也只有 $O(L)$，而每个长为 $L$ 的因子都落在该层两个相邻瓦片内。由本原性与回归性，每种合法相邻字母对都出现在某个固定深度的每一类瓦片中。因此任一长为 $CL$ 的区间都包含每个长为 $L$ 的因子，柱集频率至少为 $c/L$，满足 Boshernitzan 条件。取键坐标后，转移矩阵给出局部常值的行列式一乘法余循环。由一致性定理及其谱刻画，对公共谱中的每个能量 $E$ 有 $\sup_s\log\|T_m(E,s)\|=o(m)$。态密度测度支撑在这个谱上，因为它是双向算子单格点谱测度沿移位的不变平均。[S. Beckus 与 F. Pogorzelski，引理 4.1、4.7 和定理 6.5](https://doi.org/10.1007/s11040-013-9131-4)

固定这样的 $E$ 与 $\varepsilon>0$，选取 $m$ 使 $\sup_s\|T_m(E,s)\|\le e^{\varepsilon m}$。连同端点键只涉及有限种长为 $m$ 的词，所以由连续性，对充分小的 $y>0$，在 $E+iy$ 上相应上界为 $e^{2\varepsilon m}$。分段相乘给出长度 $N$ 的上界 $C_m e^{2\varepsilon N}$。由 Dirichlet 递推，首一特征多项式 $p_N(E+iy)$ 是 $N$ 个跃迁的乘积乘以一个转移矩阵元素，至多再带一致有界的端点因子。固定 $y>0$ 时，由弱收敛，$N^{-1}\log|p_N(E+iy)|$ 趋于 $\int\log|E+iy-x|\,d\omega_\rho(x)$，而跃迁对数的一致均值为 $\bar\ell_\rho$。令 $y\downarrow0$ 再令 $\varepsilon\downarrow0$，便知谱上每一点的实对数势至多为 $\bar\ell_\rho$。

为证反向不等式，取 $N=2n$，以 $\lambda_i$ 表示全部有限链能量，$w_i>0$ 表示它们在首格点的谱权重。令 $U$ 为全体单位正交本征向量矩阵，$U_{L,I}$ 取前 $n$ 个格点及任意 $n$ 个能量构成的集合 $I$。由多项式取值公式，
$$
 |\det U_{L,I}|^2=\frac{\prod_{i\in I}w_i\prod_{i<j,\ i,j\in I}|\lambda_i-\lambda_j|^2}
 {\prod_{k=1}^{n-1}t_k^{2(n-k)}}.
$$
在相应公式中取全部 $N$ 行及全部能量，得到
$$
 N^{-2}\sum_{i\ne j}\log|\lambda_i-\lambda_j|
 =2N^{-2}\sum_{k=1}^{N-1}(N-k)\log t_k-N^{-2}\sum_i\log w_i .
$$
由于 $w_i\le1$ 且加权词均值一致收敛，左端下极限至少为 $\bar\ell_\rho$。对上极限，从下方将对数截到 $-T$，取弱极限，再令 $T\to\infty$。固定 $T$ 时有限对角项的代价为 $O(T/N)$。所得 $\omega_\rho$ 的对数能量又由实对数势的上界控制，至多为 $\bar\ell_\rho$。因此各界都取等，极限测度无原子，$N^{-2}\sum_i(-\log w_i)\to0$，且非对角能级对的负对数尾在长度极限后可一致忽略。若跃迁比随链长趋于 $\rho$，算子范数比较给出相同的弱极限，加权跃迁均值也保持同一极限，故结论仍成立。在均匀端点，这个比较对所有允许的词都适用。

选取 $n$ 个节点继承上述两种尾估计，因为所取只是非负误差的子集，且 $N/n=2$。所选节点的经验测度的每个子列极限均由 $2\omega_\rho$ 控制。反之，每个受此控制的概率测度均可通过选点实现。在固定的有限分割上，按目标分配各区间的节点数，遇到容量限制则取可用的节点，并将因取整与容量所产生的 $o(n)$ 个差额分配给尚有空位的区间。再以对角选取使分割网格趋于零。各端点的极限质量均为零。由截断及继承的尾估计，归一化的范德蒙对数能量趋于所选节点的弱极限的对数能量。由 Cauchy–Binet 公式，
$$
 \det[I+(e^{nb}-1)P_{LL}]
 =\sum_{|I|=n} e^{nb\,\#\{i\in I:\lambda_i<0\}}|\det U_{L,I}|^2 .
$$
至多 $2^{2n}$ 项之和取对数再除以 $n^2$，与其中最大项具有相同极限。各子式的分母在此尺度上贡献 $-\bar\ell_\rho$，故所得极限就是 $F_\rho(b)$。

最后，以半链占据本征值定义 $x_j=n^{-1}\log((1-\nu_j)/\nu_j)$。由插值界，它们都落在同一个紧区间。上述行列式每个因子的对数除以 $n$，与 $(b-x_j)_+-(-x_j)_+$ 的差至多为 $2\log2/n$。因此每个经验测度子列极限在此变换下都给出 $F_\rho$。作两次分布导数，就能将极限唯一识别为 $F_\rho''$。单模熵公式随即给出 $\mathcal H_\rho(a)$，并且在 $a$ 的紧区间上一致收敛。由 $C_\rho/\sqrt a$ 的上界，零点无原子，且大 $a$ 极限为零。在零点对积分求导，由有限行列式导数得到 $-\tfrac12\int|x|\,dF_\rho''(x)=-D_\rho$。在 $0<\rho<1$ 时，一般正 $a$ 的约束能量的显式求值仍然开放。

**占据概率最小的模式。** 令 $B_\rho=\max\operatorname{supp}\omega_\rho$。归一化对数占据比的谱边界可显式写成
$$
 b_\rho=4\left[\int\log(B_\rho+y)\,d\mu_\rho(y)-\bar\ell_\rho\right],\qquad
 \lim_{n\to\infty}\frac1n\max_j\left|\log\frac{1-\nu_j}{\nu_j}\right|=b_\rho .
$$
这里对起点和耦合的一致性与熵密度公式相同。对均匀链，$B_1=2$ 且 $b_1=16G/\pi$，其中 $G=\sum_{k\ge0}(-1)^k/(2k+1)^2$ 为 Catalan 常数。由 $\log(2\cos(t/2))$ 的傅里叶级数，$\int\log(2+y)\,d\mu_1=(2/\pi)\int_0^{\pi/2}\log(2+2\cos t)\,dt=4G/\pi$。

对有限链取 $B_n=\max_i\epsilon_i$。将左半链的逆插值多项式在全部本征值处取值并乘以相应正交权 $\sqrt{w_k}$，保持系数向量的范数。在负能量节点，加权取值给出单位矩阵。在正能量节点 $\epsilon_k$，第 $i$ 列的元素绝对值为
$$
 |v_1(\epsilon_k)v_{2n}(-\epsilon_i)|
 \frac{\prod_j(\epsilon_i+\epsilon_j)\prod_{j\ne i}(\epsilon_k+\epsilon_j)}
 {\prod_{j=1}^{2n-1}t_j}.
$$
这是估计 $x$ 时所用的端点余子式公式。取值矩阵的范数介于最大元素绝对值及其 $2n$ 倍之间。将两个能量参数均以 $B_n$ 代替，分子中的两个能量乘积合起来至多为 $\prod_j(B_n+\epsilon_j)^2/B_n$。选择 $\epsilon_i=\epsilon_k=B_n$，便得到同一乘积除以 $2B_n$，再乘以两端的本征向量振幅。

有限链均为双向移位族中某个算子的压缩。公共谱恰为态密度的支撑。事实上，对与谱相交的开区间，可取支撑于其中的非负连续函数，使其算子函数在某一格点有严格正的对角元；由连续性和极小性，不变平均也严格为正。因此，由弱收敛及压缩有 $B_n\to B_\rho$，并且对起点一致；耦合变化时再作算子范数比较。对于 $\pm B_n$ 处的任一端点振幅，对 $\pm B_\rho$ 使用转移界及固定长度分块的连续性，就得到下界 $C_\varepsilon^{-1}n^{-1/2}e^{-2\varepsilon n}$，其中 $\varepsilon>0$ 可任意选小。事实上，单位本征向量的所有内部振幅均可由此端点传递生成，而行列式一的转移矩阵正向与逆向范数相同。对于趋于均匀链的任意词，使用 $\pm2$ 处长度 $m$ 的自由转移矩阵，其范数为 $O(m+1)$，并在趋于一的整个跃迁区间上应用有限长度的连续性。因此端点因子的对数除以 $n$ 后趋于零。由乘积公式可得 $n^{-1}\log\|(L^*)^{-1}\|\to b_\rho/2$。最小占据概率为 $\sigma_{\min}(L)^2$，而子格符号将 $P_{LL}$ 变为 $I-P_{LL}$，这就给出极端模式的极限。

同一 $b_\rho$ 也是 $F_\rho''$ 的支撑端点。令 $U(x)=\int\log|x-y|\,d(2\omega_\rho|_{(-\infty,0)})(y)$。填满全部负能节点对应的测度为 $2\omega_\rho|_{(-\infty,0)}$。它使变分式最大，当且仅当在正半轴增加质量的收益不超过在负半轴移走质量的代价，即 $b\ge2(\operatorname*{ess\,sup}_{x>0}U(x)-\operatorname*{ess\,inf}_{x<0}U(x))$。为见充分性，在填满测度处展开能量。对总质量为零的有符号测度 $\tau$，对数能量的二次项非正，可由傅里叶表达式 $-\int_0^\infty|\widehat\tau(t)|^2dt/t$ 正则化得到。若不等式严格反向，在势差严格的两个集合间交换小部分容许质量就能提高变分值，故条件也必要。由上文的能量等式和逐点上界，全体态的对数势在 $\omega_\rho$ 几乎处处等于 $\bar\ell_\rho$。由对称性，在这些点有 $U(-x)+U(x)=2\bar\ell_\rho$。在正半轴上，$U(x)=\int\log(x+y)\,d\mu_\rho(y)$ 单调增至 $U(B_\rho)$。因此填满的阈值恰为 $b_\rho$。越过阈值后 $F_\rho$ 为斜率一的仿射函数；在阈值以下，填满负能量的选取给出的变分值严格较小，所以极限对数占据比的支撑达到 $b_\rho$。另一端由对称性给出。

**均匀链的椭圆积分。** 对 $0\le k<1$ 记 $K(k)=\int_0^{\pi/2}(1-k^2\sin^2t)^{-1/2}\,dt$，并令
$$
 b(c)=\frac4\pi\int_0^c K(s/2)\,ds,\qquad 0\le c\le2 .
$$
过渡区的熵密度由下列一重积分给出，
$$
 \mathcal H_1(a)=\frac2{\pi^2}\int_0^2 K\!\left(\sqrt{1-c^2/4}\right)
                 \log(1+e^{-a b(c)})\,dc .
$$
特别地，先取长度极限再令 $a\to\infty$，有
$$
 \mathcal H_1(a)=\frac{\log(8a)+\gamma_{\rm E}-\zeta'(2)/\zeta(2)}{12a}
                  +O\!\left(\frac{\log a}{a^3}\right).
$$

在变分问题中，可对正半轴施加对称条件 $\nu(dx)+\nu(-dx)=2\omega_1(dx)$，其中 $2\omega_1(dx)=d\mu_1(x)$。事实上，由于全体态的对数势为常数，对合 $\nu\mapsto2\omega_1-\nu(-\cdot)$ 保持负半轴质量与能量。由凹性，将两测度平均只能提高能量。在 $0<x<2$ 写 $\nu(-dx)=(1+g(x))d\mu_1(x)/2$，$\nu(dx)=(1-g(x))d\mu_1(x)/2$，其中 $|g|\le1$。目标函数等于 $b/2$ 加上下式的一半，
$$
 b\int g\,d\mu_1-\iint\log\frac{x+y}{|x-y|}\,g(x)g(y)\,d\mu_1(x)d\mu_1(y).
$$
对 $b=b(c)\ge0$，在 $0<x\le c$ 取 $g_c(x)=1$，在 $c<x\le2$ 取 $g_c(x)=(2/\pi)\arcsin(c/x)$，便能达到最大值。为验证它，将 $g_c\,d\mu_1$ 对上式积分核产生的势记为 $U_c$。在 $0<x<2$ 且 $x\ne c$ 处，其导数按主值等于 $-(2/\pi)\operatorname{Re}C(x^2+i0)$，其中 $C(z)=\int_0^4[g_c(\sqrt t)/\sqrt{4-t}](z-t)^{-1}dt$。写 $L=c^2$。在 $z>4$ 计算，再作解析延拓，有
$$
 C(z)=\frac{2\sqrt L-\int_0^L\sqrt{L-t}\,(z-t)^{-1}dt}{\sqrt{(z-L)(z-4)}}
     =\frac{2\arctan\sqrt{L/(z-L)}}{\sqrt{z-4}}.
$$
第一式的分母取在无穷远渐近为 $z$ 的分支。从上半平面趋于实轴，所得虚部乘 $-1/\pi$，在 $(0,L)$ 上等于 $1/\sqrt{4-t}$，在 $(L,4)$ 上等于 $2\arcsin\sqrt{L/t}/(\pi\sqrt{4-t})$。该表达式在无穷远趋于零，在零点只有可积的对数奇性，在四处只有平方根倒数奇性。因此由 Cauchy 积分公式，可用跳跃量复原所需变换。其实部在 $(L,4)$ 上为零，在 $(0,L)$ 上为 $-2\operatorname{arcosh}(c/\sqrt t)/\sqrt{4-t}$。故 $U_c$ 从 $U_c(0)=0$ 增大，随后在 $[c,2]$ 上保持常数。这个常数为 $b(c)/2$，因为其两倍等于
$$
 \frac8\pi\int_0^c\frac{\operatorname{arcosh}(c/x)}{\sqrt{4-x^2}}\,dx ,
$$
它在 $c=0$ 时为零，对 $c$ 的导数为 $(4/\pi)K(c/2)$。在饱和区 $b-2U_c\ge0$，其余处 $b-2U_c=0$。由一阶变分及凹性即得最大值。非零且总质量为零的有符号测度的对数能量严格为负，故最优测度唯一。

记 $m(c)=\int g_c\,d\mu_1$。最优解唯一，故其负半轴质量给出 $F_1'(b(c))=(1+m(c))/2$。两端由连续性可知均无跳跃，$b\ge b(2)$ 时已经填满负半轴。对显式分布求导，移动分界点产生的两项相消，得到 $m'(c)=(4/\pi^2)\int_c^2[(4-x^2)(x^2-c^2)]^{-1/2}dx=(2/\pi^2)K(\sqrt{1-c^2/4})$。再用有符号对数占据比的对称性，就得上述一重积分。对大 $a$ 渐近，用 $b(c)=2c+O(c^3)$ 和 $K(\sqrt{1-c^2/4})=\log(8/c)+O(c^2\log(1/c))$。因此在 $b=0$ 附近，对数占据比绝对值的密度为 $\pi^{-2}\log(16/b)+O(b^2\log(1/b))$。置 $t=ab$，$\log(1+e^{-t})$ 的积分及其带权 $\log t$ 的积分，分别等于 $\Gamma(s)(1-2^{-s})\zeta(s+1)$ 在 $s=1$ 处的值与导数。这给出所列两项及余项。
:::
