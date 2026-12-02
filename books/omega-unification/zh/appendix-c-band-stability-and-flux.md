# C.12 第一频带稳定性、第二频带命中下界与方向通量 {#sec-ou-appc-band2-and-flux}

本节延续 [附录 C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) 与 [附录 C.4](appendix-c.md#sec-ou-appc-first-band-samples)，记录收紧后的方向通量区间以及第一、第二频带采样定理。

## 方向条带通量区间 {#sec-ou-appc-directional-flux-enclosure}

**方向通量区间（CERT）。** 对第三个底坐标作解析平均，再对两个交叉项符号在各自完整第一象限正方形上的等权平均作定向积分，得到 $\mathcal J/(8\pi)\in(0.05926775416,0.05926775994)$。对于跨越振幅阈值的单元使用逐点界，其余光滑单元使用基于四阶导数的 Simpson 误差界。 [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)

## 第一频带分类与无理第二频带命中最小值 {#sec-ou-appc-second-band-minimum}

**第一频带取等与第二频带最小值（PROVED / CERT）。** 当 $N=12k-1$ 时，在居中边长 $2/3$ 开窗口内恰有 $k$ 次命中的每个第一频带零误差样本均有 $k$ 个原点和 $3k-1$ 个角坐标为 $(\pi,\pi)$ 的点。四边各有 $2k$ 个点，自由角的余弦和均为 $2k-1/2$，从右边、左边、上边至下边的正弦和依次为 $s,-s,-s,s$。全族的锐利瓶颈指数为 $1/4$，远离边点重合构型时为 $1/2$。当 $N=12k$ 时，平方根估计的常数全局按 $\Theta(k)$ 增长，在小误差区间内按 $\Theta(\sqrt{k})$ 增长。对于全部 24 个非常数第二频带傅里叶系数（$\max(|m_1|,|m_2|)\le2$ 且 $(m_1,m_2)\ne(0,0)$）均为零的概率测度，居中边长 $2/3$ 开窗口的最小命中质量为 $(4-4v-3v^2)/48$，其中 $v$ 是 $3v^3+v^2+v+1=0$ 的唯一实根。有限带权测度达到这一无理值，因而任何有限等权样本均不能取等。 [#3886](https://github.com/the-omega-institute/trureturing-books/issues/3886#issuecomment-7338752383)
