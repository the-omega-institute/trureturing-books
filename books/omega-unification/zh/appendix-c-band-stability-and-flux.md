# C.12 第一频带稳定性、第二频带命中下界与方向通量 {#sec-ou-appc-band2-and-flux}

本节延续 [附录 C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) 与 [附录 C.4](appendix-c.md#sec-ou-appc-first-band-samples)，记录收紧后的方向通量区间以及第一、第二频带采样定理。

## 方向条带通量区间 {#sec-ou-appc-directional-flux-enclosure}

**方向通量区间（CERT）。** 对第三个底坐标作解析平均，再对两个交叉项符号在各自完整第一象限正方形上的等权平均作定向积分，得到 $\mathcal J/(8\pi)\in(0.05926775416,0.05926775994)$。对于跨越振幅阈值的单元使用逐点界，其余光滑单元使用基于四阶导数的 Simpson 误差界。 [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## 第一频带分类与无理第二频带命中最小值 {#sec-ou-appc-second-band-minimum}

**第一频带取等与第二频带最小值（PROVED / CERT）。** 当 $N=12k-1$ 时，在居中边长 $2/3$ 开窗口内恰有 $k$ 次命中的每个第一频带零误差样本均有 $k$ 个原点和 $3k-1$ 个角坐标为 $(\pi,\pi)$ 的点。四边各有 $2k$ 个点，自由角的余弦和均为 $2k-1/2$，从右边、左边、上边至下边的正弦和依次为 $s,-s,-s,s$。全族的锐利瓶颈指数为 $1/4$，远离边点重合构型时为 $1/2$。当 $N=12k$ 时，平方根估计的常数全局按 $\Theta(k)$ 增长，在小误差区间内按 $\Theta(\sqrt{k})$ 增长。对于全部 24 个非常数第二频带傅里叶系数（$\max(|m_1|,|m_2|)\le2$ 且 $(m_1,m_2)\ne(0,0)$）均为零的概率测度，居中边长 $2/3$ 开窗口的最小命中质量为 $(4-4v-3v^2)/48$，其中 $v$ 是 $3v^3+v^2+v+1=0$ 的唯一实根。有限带权测度达到这一无理值，因而任何有限等权样本均不能取等。 [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## 折路相位裕量的一致 Landau 余项 {#ou-appc-uniform-landau-fold-margin}

沿用附录 C 主论证的相位参考、角区间及两个平方 sinc 窗。 [折路相位裕量](appendix-c.md#ou-fold-phase-reference-margin)

两平方 sinc 窗给出 $[-1,1]$ 上一致有界的三阶导数。令 $v=\gamma-Y$，取 $d=6g$ 与 $s(x)=\log2+3g+gx$。三阶导数带来 $g^3v^3\sin(s(x)v)$。乘上两窗后可展开为 $\sin(tv)/v$ 的线性组合，其中 $t=s(x)+jd+kg$，$j,k\in\{-1,0,1\}$。这些频率严格介于 $\log(3/2)$ 和 $\log3$，且离 $\log2$ 至少 $g$。经典 RH 和一致 Landau 公式给出这些频带上的 $\sum_{0<\gamma\le T}e^{it\gamma}=O(\log(eT))$。对权重 $(\gamma-Y)^{-1}$ 分部求和，负纵标用共轭处理，得到一致的三阶导数界及 $O(\log(eQ)/Q)$ 的截止尾。靠近 $Y$ 的纵标用展开前的 sinc 窗计算。

由链式法则，$F_{\phi,Q}'''$ 一致有界。在使斜率最大的轴上，从 $F_{\phi,Q}''(0)=0$ 积分，斜率的下降至多为 $C\psi^2$。当 $D$ 足够小时，最小得分差在相邻两类中的一对端点取得，对应在 $[\eta,m-\eta]$ 或 $[-m+\eta,-\eta]$ 上积分。两个区间上 $\psi^2$ 的平均都为 $(m^2-m\eta+\eta^2)/3$。因此
$$
0\le K_Q-\frac{\Delta_Q}{G}\le C'(m^2-m\eta+\eta^2).
$$
此界对 $Q\ge4096$ 一致，包括 $Q=\infty$，也允许正角距 $G$ 任意趋近零。

当 $m\le1/16$ 时，同一界适用于任意 $m\le M<\pi/2$。以主素数项斜率 $q_0$ 为单位，背景在 $[-1,1]$ 的斜率贡献小于 $0.07025$，$Q\ge4096$ 的截止贡献小于 $0.08457$。背景估计将 $B(u)$ 展为实指数之和，逐项计算两三角窗的复指数矩。因此 $|R_Q'/q_0-1|<31/200$。把使斜率最大的轴与 $\phi=\pi/2$ 比较，得 $\sin\phi\ge169/231>\sin(\pi/4+1/32)$。于是 $\phi$ 和 $\pi-\phi$ 都在正折线区间的中点 $(m+M)/2$ 之上。两侧折线的最近得分都在内端点取得，直达得分在其区间递增。仍可用相邻区间的两个积分控制整个范围内的类间得分差。 [斜率估计、区间复算与端点比较](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298977368)

得分绝对误差的判别半径严格小于 $\Delta_Q/2$，达到等号时最近两类可共报得分中点。由前述导数尾项，$|K_Q-K_\infty|=O(Q^{-2}\log Q)$。素数窗使用经典 RH 的冻结声明，球面提升、取向登记和投影到时延的换算由模型给定。 [原得分差推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298470481) · [Landau 估计与截止证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7298792066)
