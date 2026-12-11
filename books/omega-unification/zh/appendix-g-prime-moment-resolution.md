# 极限素数振幅的有限矩 {#ou-zeta-all-height-finite-moments}

[全高度素数振幅的极限测度](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-measure-limits)具有共同总质量 $G>0$。将这些测度各除以 $G$ 得到概率测度。若其中两个概率测度 $P,Q$ 的 $0,\ldots,n$ 阶矩一致，且 $n\ge1$，则
$$
 W_1(P,Q)\le\frac{C}{\log(n+1)}.
$$
常数对整个极限类一致。矩不相等时的误差界量化这些标量读数对分布分辨率的影响。

## 矩的解析比较

由[一致指数尾界](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-limit-density)，对任意固定 $0<a<1/6$，这些概率测度的 $e^{a|x|}$ 积分有共同上界。令 $F(z)=\int e^{izx}\,d(P-Q)(x)$，则它在 $|\operatorname{Im}z|<a$ 上解析，且受共同常数 $M_a$ 控制。保角映射 $\phi(z)=\tanh(\pi z/(4a))$ 将带域映到单位圆盘，满足 $\phi(0)=0$。记
$$
 E_n=\sum_{j=0}^n\left|[w^j]\sum_{k=0}^n
 \frac{i^k}{k!}\left(\int x^k\,d(P-Q)(x)\right)
 \left(\frac{4a}{\pi}\operatorname{arctanh}w\right)^k\right|.
$$
这就是 $F\circ\phi^{-1}$ 在零点处 $n$ 次 Taylor 多项式的系数绝对值之和，可完全由给定的矩差计算。减去该多项式，将余项除以 $w^{n+1}$，在半径趋于一的圆周上应用最大模原理。因此对实数 $t$ 有
$$
 |F(t)|\le E_n+(M_a+E_n)|\phi(t)|^{n+1}
$$
置 $T=(a/\pi)\log(n+1)$。当 $|t|\le T$ 时，$1-|\phi(t)|\ge 2/(\sqrt{n+1}+1)\ge 1/\sqrt{n+1}$，故右式的幂至多为 $e^{-\sqrt{n+1}}$。

## 从 Fourier 数据到 Wasserstein 距离

取任一固定的偶对称非负 Schwartz 概率密度 $k$，其角频率 Fourier 支撑在 $[-1,1]$ 中，并置 $k_T(x)=Tk(Tx)$。将概率测度与独立的密度为 $k_T$ 的位移耦合，可知其与卷积后测度的 Wasserstein 距离至多为 $\int|x|k(x)\,dx/T$。由 Fourier 反演，两卷积密度之差的上确界范数至多为 $T\sup_{|t|\le T}|F(t)|/\pi$。

对在零点取零的 $1$-Lipschitz 检验函数，其绝对值在 $[-T,T]$ 上的积分至多为 $T^2$。区间外对两卷积测度之和的绝对积分至多为两者二阶矩之和除以 $T$。当 $T\ge1$ 时，这些矩由指数矩界与 $k$ 的二阶矩一致控制。Kantorovich–Rubinstein 对偶性因此给出
$$
 W_1(P,Q)\le C_a/T+(2/\pi)T^3 E_n,\qquad T\ge1.
$$
其中 $T^3M_a e^{-\sqrt{n+1}}$ 已吸收到 $C_a/T$ 中。前 $n$ 阶矩一致时 $E_n=0$。固定 $a$ 后，用共同一阶矩界放大常数覆盖有限多个 $T<1$ 的 $n$，即得上述一致分辨率。
