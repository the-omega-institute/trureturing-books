# I.22 恰好读出共振曲线要多少份态 {#sec-appendix-i-22}

本页证明第 38 章[§38.9.2](ch39-s17-divine-lila-and-awakening-props.md#rem-ch38-resonance-lock-copy-cost)中关于“对每个态都复现机制 B 那条曲线的检验”的断言。I.22.1 列出断言，I.22.2 说明联合测量没有帮助，I.22.3 与 I.22.4 造出一个省份数的检验并给出它的平均份数的上界，I.22.5 证明下界。

## I.22.1 三条断言 {#sec-appendix-i-22-1}

固定单位向量 $v$ 与 $\mathcal{F} > 0$。对单位向量 $u$，记 $s = 1 - \lvert\langle u, v\rangle\rvert^2$，$t = \mathcal{F}s$，$w = \frac{t}{1+t}$，$p(t) = \sin^2\frac{\pi}{2(1+t)} = \cos^2\frac{\pi w}{2}$，于是 $G_{\mathcal{F}}(s) = p(t)$。检验的含义同正文注记：逐份读取 $u$ 的独立副本，可以联合测量、保留量子记忆、动用私有硬币，自行决定何时停下、放不放行。记它读的份数为 $M$。本附录中，若一个检验对每个单位向量 $u$（任意相位、任意维数）放行的概率都是 $G_{\mathcal{F}}(s)$，就称它**恰好**。它的**代价**是平均份数 $\mathbb{E}M$ 对一切 $u$ 的上确界，$C(\mathcal{F})$ 是一切恰好检验的代价的下确界。对某个 $u$ 不能以概率 $1$ 停下的检验代价为无穷，可以不管。

1. 对每个恰好的检验，都有一个代价不更高的恰好检验，它对每份只问“是不是 $v$”（`手工推导`）。
2. 对一切 $\mathcal{F} > 0$，$C(\mathcal{F}) \le 1.148\,\mathcal{F}$（计算机辅助的证明）。除这里写出的论证外，证明用到 I.22.4 所述的一步有限计算；它由两套独立程序以区间算术完成，未经形式验证。
3. 对一切 $\mathcal{F} > \frac12$，$C(\mathcal{F}) \ge \kappa\bigl(\mathcal{F} - \frac12\bigr)$，其中 $\kappa = 1.11133\ldots$ 的闭式见 I.22.5（`手工推导`）。

所用的手段都是标准的：对相位取平均，把副本换成泊松过程，用上鞅估计停时问题。最后一种正是泊松过程序贯检验的方法（G. Peskir 与 A. N. Shiryaev，"Sequential testing problems for Poisson processes"，*Ann. Statist.* 28, 837-859, 2000, [doi:10.1214/aos/1015952000](https://doi.org/10.1214/aos/1015952000)）。

## I.22.2 联合测量帮不了恰好的检验 {#sec-appendix-i-22-2}

取单位向量 $v' \perp v$，令 $u = \sqrt{1-s}\,v + e^{\mathrm{i}\varphi}\sqrt{s}\,v'$。不论检验怎样使用记忆，它恰在读满 $k$ 份后停下并放行的概率都是 $\langle u^{\otimes k}, A_k u^{\otimes k}\rangle$，其中 $A_k$ 是 $k$ 份副本上的正算子；读满 $k$ 份后停下并拒绝，同样对应 $R_k$。记 $Q_k = A_k + R_k$。还没读的副本不影响过去，而“读满 $j$ 份后停下”（$j \le k$）这些事件互斥，所以在 $k$ 份副本上 $\sum_{j\le k}Q_j\otimes I \le I$。

设 $D_{k,n}$ 为含 $n$ 个因子 $v'$、$k - n$ 个因子 $v$ 的归一化对称向量，则 $u^{\otimes k} = \sum_n e^{\mathrm{i}n\varphi}\bigl(\binom{k}{n} s^n(1-s)^{k-n}\bigr)^{1/2}D_{k,n}$。对 $\varphi$ 取平均，$n$ 不同的交叉项消失。于是读满 $k$ 份后停下并放行的平均概率为 $\sum_n\binom{k}{n} s^n(1-s)^{k-n}a_k(n)$，其中 $a_k(n) = \langle D_{k,n}, A_kD_{k,n}\rangle$；拒绝同理，用 $r_k(n) = \langle D_{k,n}, R_kD_{k,n}\rangle$。记 $\sigma_k = a_k + r_k$。

$j \le k$ 时 $D_{k,n} = \sum_m \eta_{jk}(m\vert n)^{1/2}D_{j,m}\otimes D_{k-j,n-m}$，其中 $\eta_{jk}(m\vert n) = \binom{j}{m}\binom{k-j}{n-m}/\binom{k}{n}$ 是超几何权重。$m$ 不同时第二个因子正交，所以 $\langle D_{k,n}, (Q_j\otimes I)D_{k,n}\rangle = \sum_m \eta_{jk}(m\vert n)\sigma_j(m)$。令 $\ell_k(n) = 1 - \sum_{j<k}\sum_m \eta_{jk}(m\vert n)\sigma_j(m)$，上面的算子不等式给出 $0 \le \sigma_k(n) \le \ell_k(n)$。

新检验对每份问“是不是 $v$”，并记下前 $k$ 份中答“不是”的次数 $N_k$。若读满 $k$ 份时仍在读且 $N_k = n$，它以概率 $a_k(n)/\ell_k(n)$ 停下并放行，以概率 $r_k(n)/\ell_k(n)$ 停下并拒绝，否则读下去。若 $\ell_k(n) = 0$，则 $a_k(n) = r_k(n) = 0$，它读下去；由下面的归纳，此时它不会在 $N_k = n$ 时仍在读。设想检验停下之后，其余副本也照样问过。给定 $N_k = n$，这 $n$ 次“不是”在前 $k$ 份中的各种排列等可能，与 $s$ 无关，所以 $N_j$ 服从 $\eta_{jk}(\cdot\vert n)$。对 $k$ 归纳可得：给定 $N_k = n$，检验在第 $k$ 步作决定之前尚未停下的条件概率为 $\ell_k(n)$。$k = 0$ 时显然；又因 $\eta_{j,k+1}(l\vert n) = \sum_m \eta_{jk}(l\vert m)\eta_{k,k+1}(m\vert n)$，有 $\ell_{k+1}(n) = \sum_m \eta_{k,k+1}(m\vert n)\bigl(\ell_k(m) - \sigma_k(m)\bigr)$。所以新检验读满 $k$ 份后停下并放行的概率为 $\sum_n\binom{k}{n} s^n(1-s)^{k-n}a_k(n)$，正是旧检验的相应概率对 $\varphi$ 的平均；拒绝同理。它的放行率是常数 $G_{\mathcal{F}}(s)$ 的平均，仍为 $G_{\mathcal{F}}(s)$；它的平均份数是旧检验平均份数的平均，不超过旧代价。它只通过 $s$ 感知 $u$，所以这两点对任意维数的一切 $u$ 成立。断言 1 得证。

这里用到了一切相位上的恰好。实平面上只有 $\varphi \in \{0, \pi\}$，对这两个值取平均，两个 $n$ 相差偶数的项仍会留下。因此，对只在实平面上恰好的检验，这个论证不作任何结论。

## I.22.3 每答一次“不是”就重设期限的检验 {#sec-appendix-i-22-3}

**私有时钟。** 用私有硬币抽出一个速率为 $\mathcal{F}$ 的泊松过程，在它的每个点上读一份，问“是不是 $v$”。答“不是”的时刻构成速率为 $\mathcal{F}s = t$ 的泊松过程。检验若在时钟时间 $T$ 停下，平均读了 $\mathcal{F}\,\mathbb{E}T$ 份。所以只需为速率 $t \ge 0$ 未知的泊松过程找一条停止规则，使放行率为 $p(t)$，且对一切 $t \ge 0$ 有 $\mathbb{E}_tT \le 1.148$。同一条规则适用于每个 $\mathcal{F} > 0$，实际出现的只有 $t \le \mathcal{F}$。记 $\hat f(t) = \int_0^\infty e^{-t\tau}f(\tau)\,\mathrm{d}\tau$。

**核函数。** 令 $d_j = (-1)^{j+1}\frac{\pi^{2j}}{2(2j)!}$，$g = \frac{1}{1+t} = 1 - w$。由 $\sin^2 x = \frac{1 - \cos 2x}{2}$ 得 $p = \sum_{j\ge1}d_jg^{2j}$，$1 - p = \sum_{j\ge1}d_jw^{2j}$。因此 $p = \hat h$，其中 $h(\tau) = e^{-\tau}\sum_j d_j\frac{\tau^{2j-1}}{(2j-1)!}$。设 $J'' = -h$，$J(0) = 0$，$J'(0) = 1$，$\mathcal{J}(\tau) = \int_0^\tau J$，则

$$
\hat J = \frac{1-p}{t^2}, \qquad \hat{\mathcal{J}} = \frac{1-p}{t^3}. \tag{1}
$$

又有 $\hat J = \sum_j d_jg^2w^{2j-2}$，$\widehat{J'} = \sum_j d_jgw^{2j-1}$，这里 $gw^m$ 是 $e^{-\tau}L_m(\tau)$ 的变换，$g^2w^m$ 是 $\frac{1}{m+1}\tau e^{-\tau}L^{(1)}_m(\tau)$ 的变换。拉盖尔多项式满足 $\lvert L_m^{(1)}(\tau)\rvert \le (m+1)e^{\tau/2}$ 与 $\lvert L_m(\tau)\rvert \le e^{\tau/2}$（$\tau \ge 0$；`文献结果`：M. Abramowitz 与 I. A. Stegun 编，*Handbook of Mathematical Functions*，National Bureau of Standards，1964，公式 22.14.12 与 22.14.13）。记 $S = \sum_j\lvert d_j\rvert = \frac{\cosh\pi - 1}{2} = 5.29\ldots$，于是

$$
\lvert J(\tau)\rvert \le S\tau e^{-\tau/2}, \qquad \lvert J'(\tau)\rvert \le Se^{-\tau/2}, \qquad \left\lvert\mathcal{J}(\tau) - \frac{\pi^2}{4}\right\rvert \le 2S(\tau+2)e^{-\tau/2}, \tag{2}
$$

其中 $\mathcal{J}$ 的极限 $\frac{\pi^2}{4}$ 就是 $\frac{1-p}{t^2}$ 在 $t = 0$ 处的值。

**按给定权重设期限。** 设 $c_0, \dots, c_3 \ge 0$ 为 $[0, \infty)$ 上的函数，$o_0, \dots, o_3$ 为其上的非负测度，满足 $c_0(\tau) = 1 - o_0[0,\tau]$，以及 $c_n(\tau) = \int_0^\tau c_{n-1} - o_n[0,\tau]$（$n = 1, 2, 3$）。答过 $n$ 次“不是”时，称检验处于状态 $n$。状态 $0$ 的期限按 $o_0$ 抽取；在时刻 $\sigma$ 进入状态 $n \ge 1$ 时，期限设为 $\inf\{\tau \ge \sigma : o_n[0,\tau] \ge \int_0^\sigma c_{n-1}\}$，它可以是无穷。期限到而没有新的“不是”，检验就停下。那么对每个 $t$，检验在时刻 $\tau$ 仍在读且处于状态 $n$ 的概率为 $c_n(\tau)t^ne^{-t\tau}$，在 $\mathrm{d}\tau$ 内于状态 $n$ 停下的概率为 $t^ne^{-t\tau}o_n(\mathrm{d}\tau)$。$n = 0$ 时显然。$n \ge 1$ 时，由归纳，进入状态 $n$ 的密度为 $c_{n-1}(\sigma)t^ne^{-t\sigma}$，此后到 $\tau$ 为止再无“不是”的概率为 $e^{-t(\tau-\sigma)}$。所以待求概率等于 $t^ne^{-t\tau}$ 乘以期限晚于 $\tau$ 的那些 $\sigma \le \tau$ 的 $c_{n-1}\mathrm{d}\sigma$ 测度，也就是满足 $\int_0^\sigma c_{n-1} > o_n[0,\tau]$ 的那些 $\sigma$。这个测度为 $\int_0^\tau c_{n-1} - o_n[0,\tau] = c_n(\tau)$。同样的计数表明，期限把 $c_{n-1}\mathrm{d}\sigma$ 搬成 $o_n$。

**规则。** 令 $c_0$ 在 $[0, 0.761)$ 上为 $1$，此后为 $0$。令 $c_1(\tau)$ 在 $0.761$ 之前等于 $\tau$，此后到 $3$ 为 $0.761$，再到 $4.6$ 为 $0.33$，再往后为 $0$。记 $\mathcal{C} = \int_0^\tau c_1$，$\mathcal{B} = \int_0^\tau(\mathcal{C} - \mathcal{J})$，$m(\tau) = \inf_{\sigma\ge\tau}\mathcal{B}(\sigma)$，$\mathcal{R}(\tau) = \min\bigl(\inf_{\sigma\ge\tau}\mathcal{J}(\sigma), \mathcal{C}(\tau)\bigr)$，$c_2 = \mathcal{C} - \mathcal{R}$，$c_3 = \mathcal{B} - m$。I.22.4 将证明处处 $\mathcal{J} \ge 0$、$\mathcal{B} \ge 0$。于是 $\mathcal{R}$ 与 $m$ 单调不减、局部利普希茨，在 $0$ 处为零，并且 $\mathcal{R} \le \mathcal{J}$，$\mathcal{R} \le \mathcal{C}$，$m \le \mathcal{B}$。取 $o_2 = \mathcal{R}'\mathrm{d}\tau$，$o_3 = (\mathcal{J} - \mathcal{R} + m')\mathrm{d}\tau$，上面的关系成立，因为 $\int_0^\tau c_2 - \int_0^\tau(\mathcal{J} - \mathcal{R}) - m = \mathcal{B} - m$。用话说就是：

- 到时间 $0.761$ 还没有“不是”：此时放行。
- 第一次“不是”早于时间 $0.431$：到时间 $3$ 放行。第一次“不是”晚于它：到时间 $4.6$ 放行。
- 第二次“不是”出现在时间 $\sigma$：在第一个满足 $\mathcal{R}(\tau) \ge \mathcal{C}(\sigma)$ 的时间 $\tau \ge \sigma$ 拒绝。
- 第三次“不是”出现在时间 $\sigma$：在第一个满足 $\int_0^\tau(\mathcal{J} - \mathcal{R}) + m(\tau) \ge \int_0^\sigma(\mathcal{C} - \mathcal{R})$ 的时间 $\tau \ge \sigma$ 停下，以该时刻的概率 $\frac{\mathcal{J} - \mathcal{R}}{\mathcal{J} - \mathcal{R} + m'}$ 拒绝，否则放行。
- 第四次“不是”：立即放行。

每一行只在下一次“不是”出现之前有效，一旦出现就改用下一行。第三、四行所说的时间若不存在，检验就等下一次“不是”。

**恰好。** $t = 0$ 时检验在时间 $0.761$ 放行。$t > 0$ 时第四次“不是”以概率 $1$ 出现，所以检验必停。由 $\widehat{\mathcal{R}'} = t\hat{\mathcal{R}}$ 与 (1)，它拒绝的概率为 $t^2\,\widehat{\mathcal{R}'} + t^3\bigl(\hat{\mathcal{J}} - \hat{\mathcal{R}}\bigr) = t^3\hat{\mathcal{J}} = 1 - p(t)$。这是恒等式，舍入只出现在平均时间的上界里。

## I.22.4 平均时间的上界（计算机辅助的证明） {#sec-appendix-i-22-4}

**符号。** 在 $[0, 0.761]$ 上，$e^\tau h(\tau)$ 的级数正负交错，相邻两项之比的绝对值至多 $\frac{\pi^2\tau^2}{72} < 1$，各项递减。因此 $0 \le h(\tau) \le \frac{\pi^2}{4}\tau$，从而 $J(\tau) \le \tau = c_1(\tau)$，$J'(\tau) \ge 1 - \frac{\pi^2}{8}\,0.761^2 > 0$。于是在这一段上 $J \ge 0$，$\mathcal{J} \ge 0$，$\mathcal{C} \ge \mathcal{J}$，$\mathcal{B} \ge 0$。从 $0.761$ 起，下面的计算给出 $\mathcal{J} \ge 0.264$ 与 $\mathcal{B} \ge 0.0014$。此外 $\mathcal{C}$ 的终值为 $\frac{\pi^2}{4} + 0.05403\ldots$，所以由 (2)，$\mathcal{B}$ 从 $\tau = 40$ 起递增。

**平均时间。** 由上面的权重，$\mathbb{E}_tT = \hat c_0 + t\hat c_1 + t^2\hat c_2 + t^3\hat c_3$。因为 $t\hat{\mathcal{C}} = \hat c_1$，$t\hat{\mathcal{B}} = \hat{\mathcal{C}} - \hat{\mathcal{J}}$，由 (1) 得

$$
\mathbb{E}_tT = \hat c_0 + 3t\hat c_1 - \frac{1-p(t)}{t} - t^2\hat{\mathcal{R}} - t^3\hat m. \tag{3}
$$

$t \ge 4$ 时第四次“不是”使检验停下，所以 $\mathbb{E}_tT \le \frac4t \le 1$。$0 \le t \le 4$ 时的上界是一步有限计算。先由收敛级数连同余项界，在一列网格节点上算出包含 $\mathcal{J}$ 与 $\int_0^\tau\mathcal{J}$ 的区间。在相距 $\delta$ 的两个节点之间，$\mathcal{J}$ 与 $\mathcal{B}$ 比两端节点值中较小者至多再低 $\frac{S\delta^2}{8}$ 与 $\frac{5\delta^2}{8}$，因为 $\lvert\mathcal{J}''\rvert \le S$，$\lvert\mathcal{B}''\rvert = \lvert c_1 - J\rvert \le 0.761 + \frac{2S}{e} < 5$。最后一个节点之后用 (2)。这样得到 $\mathcal{R}$ 与 $m$ 在各节点的下界。两个函数都单调不减，所以取左节点值的阶梯函数在它们之下。代入 (3)，或代入 $c_2$、$c_3$ 的界，就从上方控制 $\mathbb{E}_tT$。最后把 $[0, 4]$ 分成小区间，在每个小区间上对其中一切 $t$ 一并估计各项。

第一套程序用 $\tau$ 的幂级数，步长 $\frac{1}{4000}$，算到 $\tau = 40$，用公式 (3)，全程为区间算术，得 $\mathbb{E}_tT < 1.1468$；$t \le 0.05$ 时它改用更简单的界 $0.761 + 3t\,\mathcal{C}(\infty) < 1.14$。第二套用拉盖尔级数，步长在 $\frac{1}{2000}$ 与 $\frac{1}{200}$ 之间，算到 $\tau = 48$，用原来的和 $\sum_n t^n\hat c_n$，其中各项非负，全部向上舍入，得 $\mathbb{E}_tT < 1.1472$。最大值在 $t = \frac12$ 附近取到。所以对一切 $t \ge 0$ 有 $\mathbb{E}_tT \le 1.148$，断言 2 得证。

## I.22.5 下界 {#sec-appendix-i-22-5}

设 $\mathcal{F} > \frac12$。由断言 1，只需估计只数“不是”的恰好检验的代价，并可设这个代价有限。$a_k(n), r_k(n)$ 为它的权重，含义同 I.22.2。

**至多一次“不是”时从不拒绝。** 拒绝的概率为 $\sum_{k,n}\binom{k}{n} r_k(n)s^n(1-s)^{k-n} = 1 - G_{\mathcal{F}}(s)$，$s \to 0$ 时为 $O(s^2)$。各项都非负，所以对每个 $k$ 有 $r_k(0) = r_k(1) = 0$。

**斜率。** 记 $s_0 = \frac{1}{2\mathcal{F}} < 1$，$\mu = -\ln(1 - s_0)$。设 $N$ 为速率 $1$ 的泊松过程，$N$ 在 $((k-1)\mu, k\mu]$ 中有点时，令第 $k$ 个答案为“不是”；这样答案的分布正是 $s_0$ 处的分布。令 $T = \mu M$，以 $\mathsf{R}$ 记拒绝这一事件，在它上面 $N_T \ge 2$。若 $N$ 的速率为 $\theta$，答案对应 $s(\theta) = 1 - e^{-\mu\theta}$，在 $\theta = 1$ 处求导得

$$
\mathbb{E}\bigl[(N_T - T)\mathbf{1}_{\mathsf{R}}\bigr] = \frac{\mathrm{d}}{\mathrm{d}\theta}\bigl(1 - G_{\mathcal{F}}(s(\theta))\bigr)\Big\vert_{\theta=1} = \mu(1 - s_0)\,\lvert G_{\mathcal{F}}'(s_0)\rvert = \frac{\mu(1-s_0)}{s_0}\,D, \qquad D = \tfrac12\bigl\lvert p'(\tfrac12)\bigr\rvert = \frac{\pi\sqrt{3}}{18}.
$$

求导的理由如下。设 $n$ 为 $M$ 个答案中“不是”的个数，$Z = \frac{n}{s} - \frac{M-n}{1-s}$ 为答案的得分函数。多项式 $f_K(s) = \mathbb{P}_s(\mathsf{R}, M \le K)$ 的导数为 $\mathbb{E}_s[Z\mathbf{1}_{\mathsf{R}, M\le K}]$。由瓦尔德第二恒等式 $\mathbb{E}_sZ^2 \le \frac{\mathbb{E}_sM}{s(1-s)}$，所以余下部分满足 $\lvert\mathbb{E}_s[Z\mathbf{1}_{\mathsf{R}, M>K}]\rvert \le \mathbb{E}_sM\,(Ks(1-s))^{-1/2}$；代价有限，故它关于 $s$ 局部一致地趋于 $0$。因此 $\frac{\mathrm{d}}{\mathrm{d}s}\mathbb{P}_s(\mathsf{R}) = \mathbb{E}_s[Z\mathbf{1}_{\mathsf{R}}]$。给定答案时，$N_T - T$ 的条件均值为 $\mu(1-s_0)Z$，因为至少含一个点的区间平均含 $\frac{\mu}{s_0}$ 个点。

**一个停时问题。** 取 $\alpha = \frac75$，$\beta = \frac45$。令 $\omega(y) = y$（$y \ge 1$），$\omega(y) = y - 1 + e^{(1-y)/\alpha}$（$1 - \alpha\ln\alpha \le y \le 1$），再往下 $\omega(y) = \alpha - \alpha\ln\alpha$。$\omega$ 连续、单调不减，$\omega(y) \ge \max(y, 0)$，并且除两个分段点外 $-\alpha \omega'(y) + \omega(y + \alpha) - \omega(y) \le 1$，此式记作 (4)。$y \ge 1$ 时左边为 $0$；中间一段 $y + \alpha \ge 1$，左边为 $1$；再往下 $\omega(y+\alpha) \le \omega(1 - \alpha\ln\alpha + \alpha) = 1 + \omega(y)$，且 $\omega' = 0$。记 $\xi_1 = 2 + \frac{\beta-1}{\alpha} = \frac{13}{7}$，对 $\xi \ge 0$ 定义

$$
W(n, \xi) = \omega\bigl(\alpha(n - \xi) + \beta\bigr)\ (n \ge 2), \qquad W(1, \xi) = \alpha(\ell - 1 + e^{-\ell}),\ \ell = \max(\xi_1 - \xi, 0), \qquad W(0, \xi) = \int_\xi^{\max(\xi, \xi_0)}e^{-(r-\xi)}\bigl(W(1, r) - 1\bigr)\mathrm{d}r,
$$

其中 $\xi_0 = 0.36854\ldots$ 是递减函数 $W(1, \cdot)$ 取值 $1$ 的时刻。这些函数都非负，并且在每个状态有 $\partial_\xi W(n, \xi) + W(n+1, \xi) - W(n, \xi) \le 1$。$n \ge 2$ 时这就是 (4)。$n = 1$ 且 $\xi < \xi_1$ 时 $W(2, \xi) = \alpha\ell + 1$，等号成立；$n = 1$ 且 $\xi > \xi_1$ 时左边为 $W(2, \xi) \le \omega(1) = 1$。$n = 0$ 时在 $\xi_0$ 之前等号成立，之后左边为 $W(1, \xi) \le 1$。所以 $W(N_\xi, \xi) - \xi$ 是上鞅。在 $\min(T, K)$ 处停下，令 $K \to \infty$，对 $W \ge 0$ 用法图引理，得 $\mathbb{E}W(N_T, T) \le V + \mathbb{E}T$，$V = W(0, 0)$。在 $\mathsf{R}$ 上 $W(N_T, T) \ge \alpha(N_T - T) + \beta$，其余处 $W \ge 0$。因此 $\alpha\,\mathbb{E}\bigl[(N_T - T)\mathbf{1}_{\mathsf{R}}\bigr] + \beta\,\mathbb{P}(\mathsf{R}) \le V + \mu\,\mathbb{E}M$。

**常数。** 积分得 $V = \alpha\bigl[(\xi_1 - 1)(1 - e^{-\xi_0}) - 1 + (1 + \xi_0)e^{-\xi_0} + \xi_0e^{-\xi_1}\bigr] - (1 - e^{-\xi_0}) = 0.06755\ldots$。$t = \frac12$ 时 $w = \frac13$，$p = \cos^2\frac{\pi}{6} = \frac34$，所以 $\mathbb{P}(\mathsf{R}) = \frac14$。因为 $\frac{\beta}{4} - V > 0$ 且 $\mu \le \frac{s_0}{1-s_0}$，由最后一个不等式，在 $s = s_0$ 的态上

$$
\mathbb{E}M \ge \left(\frac{1}{s_0} - 1\right)\,\left(\alpha D + \frac{\beta}{4} - V\right) = \kappa\,\left(\mathcal{F} - \frac{1}{2}\right), \qquad \kappa = 2\,\left(\frac{7\sqrt{3}\,\pi}{90} + \frac{1}{5} - V\right) = 1.11133\ldots,
$$

断言 3 得证。$\mathcal{F} \to \infty$ 时，$C(\mathcal{F})/\mathcal{F}$ 的每个极限点都在 $1.1113$ 与 $1.148$ 之间；这个比值是否收敛、收敛到哪个数，仍为 `OPEN`。对只在实平面上恰好的检验，下界仍是 $\frac{27\pi^2}{256}\bigl(\mathcal{F} - \frac13\bigr)$；它们的代价能否低于 $C(\mathcal{F})$，同样为 `OPEN`。
