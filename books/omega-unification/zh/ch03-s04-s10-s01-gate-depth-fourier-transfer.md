# 零点窗何时保留门深检验？ {#ou-hopf-depth-fourier-transfer}

`ARGUED` 经典 RH 定理给出非平凡零点的临界线位置。从 $\gamma\le T$ 的正零点纵坐标中按解析重数有放回抽样。每步读取六素数符号，记左右三循环的方向为 $\ell,j\in\{-1,1\}$。给定相关标定 $0\le r<1$，以概率 $(1+r\ell j)/(1+r)$ 接受该步。均匀门律经接受后给出 $(\mathbb Z/3)^2$ 上的增量律 $P_d(\ell,j)=(1+r\ell j)/4$。记有限窗经接受后的增量律为 $Q_d$。每词独立抽各个接受步，各词也相互独立。观测两侧循环的净位置，即逐步增量模三相加。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [逐词频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [相关门抽样协议](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7293931854)

取 $b=(1+3r)/4=1-\kappa/d+O(d^{-2})$，其中 $\kappa>0$。$P_d$ 的四个非平凡单轴 Fourier 系数为 $u=-1/2$，两个和轴系数为 $u(2b-1)$，两个差轴系数为 $b$。对任一深度 $D\in\{d,d+1\}$，Plancherel 恒等式给出

$$
\|Q_d^{*D}-P_d^{*D}\|_2^2=\tfrac19\sum_{\chi\ne1}|\widehat Q_d(\chi)^D-\widehat P_d(\chi)^D|^2.
$$

标定的九格概率有正极限，对角格为 $(1+2e^{-\kappa})/9$，非对角格为 $(1-e^{-\kappa})/9$。因此一词的平方 Hellinger 距离与左侧相差固定因子。独立门词的平方根亲和度相乘。若 $N/4^d\to n\in(0,\infty)$，两种深度下的 $N$ 词律分别在总变差下趋同，当且仅当八个 Fourier 幂在两种深度下均有 $o(2^{-d})$ 的误差。误差若对校准一致，就传递最坏的配对误判率。若一步律具有反转对称性，其系数为实数。由两个连续幂，条件化为差轴慢模的一步误差 $o(2^{-d}/d)$，以及快模的一步误差 $o(1/d)$。

在上述零点协议中，一步门频率的相对误差为 $O(1/\log T)$。两种律经过接受和归一化，相对误差只乘有界因子，故各个一步 Fourier 误差为 $O(1/\log T)$。对模长至多为一的复系数，$|v^D-w^D|\le D|v-w|$。因此 $\log T/(d2^d)\to\infty$ 是指数试验窗的一个充分高度条件。该界使用循环位置投影和独立抽样协议。带符号姿态和门序需用相应的完整读数比较。

`ARGUED` 无反转对称性时，一步相位偏差可在两个深度同时混叠。给标定律的 $(+,+)$ 格加质量 $\tan(2\pi/d)/(2\sqrt3)$，从 $(-,-)$ 格减掉同量。两个差轴系数保持不变。单轴系数比的辐角为 $-2\pi/d$，和轴系数比的辐角为 $2\pi/d+O(d^{-2})$，另一方向分别取共轭。取 $d$ 或 $d+1$ 次幂后，相位趋于整圈，比值模长为 $1+O(d^{-1})$。一步律改变 $1/d$ 阶，两个相邻深度的九格律之差均为 $2^{-d}/d$ 阶。下界来自单轴模长 $\sec(2\pi/d)^D$ 的非零 $1/d$ 首项。由 Hellinger 亲和度，达到可分辨量级需要 $d^2 4^d$ 阶独立门词。
