# 用有限分拆与角速度标定时钟

[正交时钟的可加性](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)

## 只用有限分拆标定 {#ou-clock-discrete-splits}

`ARGUED` 取 $L>0$、整数 $M\ge2$，置 $d=L/M$。在网格 $kd$ 上记读数为 $F_k$，其中 $0\le k\le M$ 且 $F_0=0$。若所有 $i+j\le M$ 的分拆误差均至多为 $\varepsilon$，网格最佳一致拟合的锐界为 $\varepsilon(1-2/(2M-1))$。两读数的界按 $\gcd(i,j)$ 个网格步长修正。两个不同的正指标满足 $i+j\le2M-1$，所以允许的最大界出现在 $(M-1,M)$。取 $F_0=0$、$F_k=\varepsilon$（$0<k<M$）及 $F_M=3\varepsilon$ 即可达到该界。

若只测试单位腿分拆，设每个 $1\le k<M$ 都满足 $|F_{k+1}-F_k-F_1|\le\varepsilon$，并记 $e_k=F_{k+1}-F_k-F_1$。于是 $jF_i-iF_j=(j-i)\sum_{k<i}e_k-i\sum_{i\le k<j}e_k$。在两个指标段上取相反的极端符号，可以使任意一对取等。取 $F_1=\varepsilon$ 时读数非降。此时网格最佳拟合的最坏误差为

$$
\varepsilon\max_{1\le i<M}\frac{(M-i)(2i-1)}{M+i}.
$$

较大指标在 $j=M$ 处取得最大值。剩余的最优指标由 $\sqrt{2M^2+M}-M$ 两侧的可用整数给出。当 $\varepsilon>0$ 时，误差除以 $\varepsilon M$ 后趋于 $6-4\sqrt2$。 [锐网格拟合与插值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291363765)

## 有限范围内的常速钟 {#ou-clock-constant-speed-band}

`ARGUED` 若角速率为常数 $v>0$，对数坐标下的用时是 $f(x)=\arccos(e^{-x})/v$。由严格凹性，$x+y\le L$ 上的一致拼接缺陷恰为 $\varepsilon_L=2f(L/2)-f(L)$。这类凹读数的两点拟合目标随较大坐标 $y$ 递增，故在 $y=L$ 处取最大值。最优斜率为 $K=f'(x_*)$，其中 $x_*$ 是 $(L+x_*)f'(x_*)=f(x_*)+f(L)$ 的唯一解。残差在 $x_*$ 和 $L$ 取得符号相反的两个极值。

令 $s=\sqrt2-1$。当 $L\downarrow0$，最优坐标满足 $x_*/L\to s^2$，一致误差为

$$
E_L=\frac{\sqrt{2L}}v\left[\frac{s}{2}+\frac{s^2}{12}L+O(L^2)\right].
$$

代入 $x=tL$ 并展开 $\arccos(e^{-x})$，首项目标是 $(\sqrt t-t)/(1+t)$，在 $t=s^2$ 取得非退化最大值。该处的第一修正项系数为 $s^2/12$。又因 $\varepsilon_L\sim s\sqrt{2L}/v$，故 $E_L/\varepsilon_L$ 趋于二分之一。 [取等斜率与渐近系数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7291074910)
