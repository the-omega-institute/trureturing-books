# I.22 恰好读出共振曲线要多少份态 {#sec-appendix-i-22}

本页证明第 38 章[§38.9.2](ch39-s17-divine-lila-and-awakening-props.md#rem-ch38-resonance-lock-copy-cost)中关于“对每个态都复现机制 B 那条曲线的检验”的断言。I.22.1 列出断言，I.22.2 说明联合测量没有帮助，I.22.3 与 I.22.4 造出一个省份数的检验并给出它的平均份数的上界，I.22.5 证明下界。I.22.6 至 I.22.8 证明极限存在，收紧常数，并给出一个只在实平面上恰好而更省的检验。

## I.22.1 三条断言 {#sec-appendix-i-22-1}

固定单位向量 $v$ 与 $\mathcal{F} > 0$。对单位向量 $u$，记 $s = 1 - \lvert\langle u, v\rangle\rvert^2$，$t = \mathcal{F}s$，$w = \frac{t}{1+t}$，$p(t) = \sin^2\frac{\pi}{2(1+t)} = \cos^2\frac{\pi w}{2}$，于是 $G_{\mathcal{F}}(s) = p(t)$。检验的含义同正文注记：逐份读取 $u$ 的独立副本，可以联合测量、保留量子记忆、动用私有硬币，自行决定何时停下、放不放行。记它读的份数为 $M$。本附录中，若一个检验对每个单位向量 $u$（任意相位、任意维数）放行的概率都是 $G_{\mathcal{F}}(s)$，就称它**恰好**。它的**代价**是平均份数 $\mathbb{E}M$ 对一切 $u$ 的上确界，$C(\mathcal{F})$ 是一切恰好检验的代价的下确界。对某个 $u$ 不能以概率 $1$ 停下的检验代价为无穷，可以不管。

1. 对每个恰好的检验，都有一个代价不更高的恰好检验，它对每份只问“是不是 $v$”（`手工推导`）。
2. 对一切 $\mathcal{F} > 0$，$C(\mathcal{F}) \le 1.148\,\mathcal{F}$（计算机辅助的证明）。除这里写出的论证外，证明用到 I.22.4 所述的一步有限计算；它由两套独立程序以区间算术完成，未经形式验证。
3. 对一切 $\mathcal{F} > \frac12$，$C(\mathcal{F}) \ge \kappa\bigl(\mathcal{F} - \frac12\bigr)$，其中 $\kappa = 1.11133\ldots$ 的闭式见 I.22.5（`手工推导`）。

I.22.6 至 I.22.8 再证明三点：

- **极限。** $C(\mathcal{F})/\mathcal{F}$ 随 $\mathcal{F}$ 单调不减，收敛到一个数 $c^*$。$c^*$ 是 I.22.3 那类停止规则的 $\sup_{t\ge0}\mathbb{E}_tT$ 所能取到的最小值，并且有规则取到它（`手工推导`）。
- **常数。** $1.1142 \le c^* \le 1.1157$；对一切 $\mathcal{F} > 0$，$1.1142\,\mathcal{F} - \frac12 \le C(\mathcal{F}) \le 1.1157\,\mathcal{F}$（计算机辅助的证明）。
- **实平面。** $\mathcal{F} = 1$ 时，有一个检验在实平面上恰好，在实平面的每个角度上平均都少于 $1.05$ 份，而 $C(1) > 1.0514$（计算机辅助的证明）。

所用的手段都是标准的：对相位取平均，把副本换成泊松过程，用上鞅估计停时问题。最后一种正是泊松过程序贯检验的方法（G. Peskir 与 A. N. Shiryaev，"Sequential testing problems for Poisson processes"，*Ann. Statist.* 28, 837-859, 2000, [doi:10.1214/aos/1015952000](https://doi.org/10.1214/aos/1015952000)）。

## I.22.2 联合测量帮不了恰好的检验 {#sec-appendix-i-22-2}

取单位向量 $v' \perp v$，令 $u = \sqrt{1-s}\,v + e^{\mathrm{i}\varphi}\sqrt{s}\,v'$。不论检验怎样使用记忆，它恰在读满 $k$ 份后停下并放行的概率都是 $\langle u^{\otimes k}, A_k u^{\otimes k}\rangle$，其中 $A_k$ 是 $k$ 份副本上的正算子；读满 $k$ 份后停下并拒绝，同样对应 $R_k$。记 $Q_k = A_k + R_k$。还没读的副本不影响过去，而“读满 $j$ 份后停下”（$j \le k$）这些事件互斥，所以在 $k$ 份副本上 $\sum_{j\le k}Q_j\otimes I \le I$。

设 $D_{k,n}$ 为含 $n$ 个因子 $v'$、$k - n$ 个因子 $v$ 的归一化对称向量，则 $u^{\otimes k} = \sum_n e^{\mathrm{i}n\varphi}\bigl(\binom{k}{n} s^n(1-s)^{k-n}\bigr)^{1/2}D_{k,n}$。对 $\varphi$ 取平均，$n$ 不同的交叉项消失。于是读满 $k$ 份后停下并放行的平均概率为 $\sum_n\binom{k}{n} s^n(1-s)^{k-n}a_k(n)$，其中 $a_k(n) = \langle D_{k,n}, A_kD_{k,n}\rangle$；拒绝同理，用 $r_k(n) = \langle D_{k,n}, R_kD_{k,n}\rangle$。记 $\sigma_k = a_k + r_k$。

$j \le k$ 时 $D_{k,n} = \sum_m \eta_{jk}(m\vert n)^{1/2}D_{j,m}\otimes D_{k-j,n-m}$，其中 $\eta_{jk}(m\vert n) = \binom{j}{m}\binom{k-j}{n-m}/\binom{k}{n}$ 是超几何权重。$m$ 不同时第二个因子正交，所以 $\langle D_{k,n}, (Q_j\otimes I)D_{k,n}\rangle = \sum_m \eta_{jk}(m\vert n)\sigma_j(m)$。令 $\ell_k(n) = 1 - \sum_{j<k}\sum_m \eta_{jk}(m\vert n)\sigma_j(m)$，上面的算子不等式给出 $0 \le \sigma_k(n) \le \ell_k(n)$。

新检验对每份问“是不是 $v$”，并记下前 $k$ 份中答“不是”的次数 $N_k$。若读满 $k$ 份时仍在读且 $N_k = n$，它以概率 $a_k(n)/\ell_k(n)$ 停下并放行，以概率 $r_k(n)/\ell_k(n)$ 停下并拒绝，否则读下去。若 $\ell_k(n) = 0$，则 $a_k(n) = r_k(n) = 0$，它读下去；由下面的归纳，此时它不会在 $N_k = n$ 时仍在读。设想检验停下之后，其余副本也照样问过。给定 $N_k = n$，这 $n$ 次“不是”在前 $k$ 份中的各种排列等可能，与 $s$ 无关，所以 $N_j$ 服从 $\eta_{jk}(\cdot\vert n)$。对 $k$ 归纳可得：给定 $N_k = n$，检验在第 $k$ 步作决定之前尚未停下的条件概率为 $\ell_k(n)$。$k = 0$ 时显然；又因 $\eta_{j,k+1}(l\vert n) = \sum_m \eta_{jk}(l\vert m)\eta_{k,k+1}(m\vert n)$，有 $\ell_{k+1}(n) = \sum_m \eta_{k,k+1}(m\vert n)\bigl(\ell_k(m) - \sigma_k(m)\bigr)$。所以新检验读满 $k$ 份后停下并放行的概率为 $\sum_n\binom{k}{n} s^n(1-s)^{k-n}a_k(n)$，正是旧检验的相应概率对 $\varphi$ 的平均；拒绝同理。它的放行率是常数 $G_{\mathcal{F}}(s)$ 的平均，仍为 $G_{\mathcal{F}}(s)$；它的平均份数是旧检验平均份数的平均，不超过旧代价。它只通过 $s$ 感知 $u$，所以这两点对任意维数的一切 $u$ 成立。断言 1 得证。

这里用到了一切相位上的恰好。实平面上只有 $\varphi \in \{0, \pi\}$，对这两个值取平均，两个 $n$ 相差偶数的项仍会留下。因此，对只在实平面上恰好的检验，这个论证不作任何结论；I.22.8 说明，这样的检验确实可以更省。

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

断言 3 得证。对只在实平面上恰好的检验，下界仍是 $\frac{27\pi^2}{256}\bigl(\mathcal{F} - \frac13\bigr)$。

## I.22.6 极限存在，并且取得到 {#sec-appendix-i-22-6}

记 $q = 1 - p$。设 $c^*$ 为 $\sup_{t\ge0}\mathbb{E}_tT$ 的下确界，取遍速率 $t$ 未知的泊松过程上、对每个 $t \ge 0$ 都以概率 $q(t)$ 拒绝并以概率 $p(t)$ 放行的停止规则。由 I.22.3，$C(\mathcal{F}) \le c^*\mathcal{F}$。

**单调。** 设 $\mathcal{F}' < \mathcal{F}$，$\lambda = \mathcal{F}'/\mathcal{F}$。取 $\mathcal{F}$ 的一个恰好检验，由断言 1 可设它只数“不是”。每次提问之前先掷私有硬币：以概率 $\lambda$ 读一份来问，否则直接写“是”，一份也不读。各次答案独立，写成“不是”的概率为 $\lambda s$，而 $\mathcal{F}\lambda s = \mathcal{F}'s$，所以新检验对 $\mathcal{F}'$ 恰好。硬币在决定继续之后才掷，所以平均读的份数是原检验在 $\lambda s$ 处平均份数的 $\lambda$ 倍。因此 $C(\mathcal{F}')/\mathcal{F}' \le C(\mathcal{F})/\mathcal{F}$。这个比值单调不减且不超过 $c^*$，故有极限 $L \le c^*$，极限等于上确界。

**紧性。** 取 $\mathcal{F}_j \to \infty$，以及只数“不是”、代价不超过 $\bigl(L + \frac1j\bigr)\mathcal{F}_j$ 的恰好检验；下面把 $\mathcal{F}_j$ 简记为 $\mathcal{F}$。设 $r_k(n), a_k(n)$ 为 I.22.2 的权重，$\ell_k^+(n) = \ell_k(n) - \sigma_k(n)$。在时间轴 $\tau = k/\mathcal{F}$ 上，令测度 $\rho_n$ 在点 $k/\mathcal{F}$ 处的质量为 $\binom{k}{n}\mathcal{F}^{-n}r_k(n)$；用 $a_k(n)$ 同样定义 $\alpha_n$；记 $o_n = \rho_n + \alpha_n$，$c_n(\tau) = \binom{k}{n}\mathcal{F}^{-n}\ell_k^+(n)$，其中 $k = \lfloor\mathcal{F}\tau\rfloor$。把长为 $k$ 的答案串按最后一个答案分开，得

$$
c_n(\tau) = \mathbf{1}_{n=0} + \int_0^{\lfloor\mathcal{F}\tau\rfloor/\mathcal{F}}c_{n-1} - o_n[0,\tau], \qquad c_{-1} = 0, \tag{5}
$$

所以 $0 \le c_n(\tau) \le \frac{\tau^n}{n!}$，$o_n[0,\tau] \le \frac{\tau^n}{n!}$，这些界与 $j$ 无关。由黑利选择定理与对角线法，有一个子列使每个 $\rho_n$ 与 $\alpha_n$ 都收敛，即分布函数在极限的每个连续点收敛。对 $n$ 归纳并用控制收敛，$c_n$ 几乎处处收敛；取右连续版本，极限对每个 $\tau$ 满足 $c_n \ge 0$ 与 $c_n(\tau) = \mathbf{1}_{n=0} + \int_0^\tau c_{n-1} - o_n[0,\tau]$，这正是 I.22.3 的关系。

**不丢概率。** 设 $K$ 为一切极限测度的公共连续点。速率为 $t$ 时，检验在时间 $K$ 之前以 $n$ 次“不是”拒绝的概率为 $t^n\int_{[0,K]}\bigl(1 - \frac{t}{\mathcal{F}}\bigr)^{\mathcal{F}\tau-n}\rho_n(\mathrm{d}\tau)$，被积函数在 $[0,K]$ 上一致收敛到 $e^{-t\tau}$。$n \le m$ 的这些概率之和与 $q(t)$ 之差，至多是读过时间 $K$ 的概率与 $K$ 之前“不是”多于 $m$ 次的概率之和，即至多 $\frac{L+1}{K} + \frac{(tK)^{m+1}}{(m+1)!}$。先令 $j \to \infty$，再令 $m \to \infty$，最后令 $K \to \infty$，得 $\sum_nt^n\int e^{-t\tau}\rho_n(\mathrm{d}\tau) = q(t)$。同理，$\alpha_n$ 给出 $p(t)$。

**规则。** I.22.3 的期限构造对可数个状态照样成立，因为它的归纳逐个状态进行。状态 $n$ 的期限在 $\tau$ 到时，以概率 $\frac{\mathrm{d}\rho_n}{\mathrm{d}o_n}(\tau)$ 拒绝，否则放行。这条规则以概率 $q(t) + p(t) = 1$ 停下，以概率 $q(t)$ 拒绝；由法图引理，$\mathbb{E}_tT = \sum_nt^n\hat c_n(t)$ 不超过各检验 $\mathbb{E}M/\mathcal{F}_j$ 的下极限，故不超过 $L$。因此 $c^* \le L$，从而 $\lim C(\mathcal{F})/\mathcal{F} = \sup_{\mathcal{F}}C(\mathcal{F})/\mathcal{F} = c^*$，并且这条规则取到 $c^*$。

## I.22.7 常数落在 $1.1142$ 与 $1.1157$ 之间（计算机辅助的证明） {#sec-appendix-i-22-7}

**下界的收益函数。** 设 $N$ 为速率 $\frac12$ 的泊松过程，令

$$
\Gamma(n, \tau) = \tfrac{33}{4}\bigl(\tfrac35\bigr)^ne^{\tau/5} - \tfrac{81}{32} - \tfrac{21}{64}\,3^ne^{-\tau} - 875\cdot50^{-n}e^{49\tau/100} + 2(2n - \tau).
$$

对平均时间有限的规则，把速率从 $\frac12$ 换成 $t$，就是给停在 $(n, \tau)$ 的概率乘以 $(2t)^ne^{(1/2-t)\tau}$；在 $t = \frac12$ 处对 $t$ 求导，就是乘以 $2n - \tau$，理由同 I.22.5。$\Gamma$ 由速率 $\frac{3}{10}, \frac12, \frac32, \frac{1}{100}$ 的这些因子与这个导数拼成，所以对 I.22.6 所说的每条规则

$$
\mathbb{E}\bigl[\Gamma(N_T, T)\mathbf{1}_{\mathsf{R}}\bigr] = \Lambda = \tfrac{33}{4}q\bigl(\tfrac{3}{10}\bigr) - \tfrac{81}{32}q\bigl(\tfrac12\bigr) - \tfrac{21}{64}q\bigl(\tfrac32\bigr) - 875\,q\bigl(\tfrac{1}{100}\bigr) + 2q'\bigl(\tfrac12\bigr) = 1.18739\ldots.
$$

因为 $q(t) = O(t^2)$，拒绝时 $N_T \ge 2$。令 $\phi = \max(\Gamma, 0)$（$n \ge 2$），$\phi = 0$（$n \le 1$），并以 $V$ 记 $\mathbb{E}[\phi(N_T, T) - T]$ 对一切停止规则的上确界，则 $\Lambda \le V + \mathbb{E}T$，从而 $c^* \ge \Lambda - V$。

**$V$ 的上界。** 对每个 $a \ge 1$，$\frac{33}{4}\bigl(\frac35\bigr)^{N_\tau}e^{\tau/5} + 2a + \frac{(2N_\tau-\tau)^2}{2a} - \tau$ 是上鞅：第一项是鞅，$(2N_\tau - \tau)^2$ 的平均以速率 $2$ 增长。它的前三项之和不小于 $\phi$，所以在 $n$ 大或 $\tau$ 大处，它们就是停时问题之值的上界。其余部分逆向递推，全程向上舍入。第一套程序从时间 $200$ 起逐步往回走，共 $558336$ 步，每步更新一切 $n$。第二套从 $n = 130$ 起逐个状态往下走，在每个时间小格上用下一状态的最大值。两套都得 $V < 0.07318$，所以 $c^* > 1.1142$。

**有限的 $\mathcal{F}$。** 取 $\mathcal{F}$ 的一个恰好的计数检验，$N$ 在 $\bigl(\frac{k-1}{\mathcal{F}}, \frac{k}{\mathcal{F}}\bigr]$ 中有点时令第 $k$ 个答案为“不是”。$N$ 的速率为 $t$ 时，它以概率 $q(y_t)$ 拒绝，$y_t = \mathcal{F}(1 - e^{-t/\mathcal{F}})$，拒绝时仍至少有两个点。于是在 $\Lambda$ 中把 $q(t)$ 换成 $q(y_t)$，把 $q'(\frac12)$ 换成 $e^{-1/(2\mathcal{F})}q'(y_{1/2})$，再减去 $V$，就是 $C(\mathcal{F})/\mathcal{F}$ 的下界。两套程序都以区间算术验证：$\frac{1}{\mathcal{F}} \le 2.25$ 时，这个下界大于 $1.1142 - \frac{1}{2\mathcal{F}}$。$\mathcal{F}$ 更小时 $1.1142\,\mathcal{F} - \frac12 < 0$。所以对一切 $\mathcal{F} > 0$ 有 $C(\mathcal{F}) \ge 1.1142\,\mathcal{F} - \frac12$。

**上界的规则。** 沿用 I.22.3 的做法，但用状态 $0$ 至 $16$，第十七次“不是”必停。状态 $0$ 在时间 $0.6875$ 或 $0.75$ 放行，状态 $1$ 在时间 $3.625$、$3.75$ 或 $14.5$ 放行，状态 $2$ 至 $16$ 各有拒绝密度 $r_n$ 与放行密度 $a_n$，它们在时间 $24$ 之前的 $104$ 个区间上分别为非负常数，此后为 $0$。令 $e_2 = \mathcal{J} - \int_0^\tau r_2$，$e_n = \int_0^\tau e_{n-1} - \int_0^\tau r_n$（$3 \le n \le 16$）；第十七次“不是”在 $\tau$ 出现时，以概率 $e_{16}(\tau)/c_{16}(\tau)$ 拒绝。由 $\hat e_n = (\hat e_{n-1} - \hat r_n)/t$ 与 (1)，拒绝的概率为 $\sum_{n\le16}t^n\hat r_n + t^{17}\hat e_{16} = t^3\hat{\mathcal{J}} = q(t)$。这仍是恒等式，与各常数的取值无关。

要计算的只有符号 $c_n \ge 0$、$0 \le e_{16} \le c_{16}$ 与平均时间

$$
\mathbb{E}_tT = \sum_{n\le16}t^n\hat c_n = \frac1t\sum_{n\le16}\left(1 - \sum_{m\le n}t^m\int_0^\infty e^{-t\tau}o_m(\mathrm{d}\tau)\right).
$$

$t \ge \frac{170}{11}$ 时 $\mathbb{E}_tT \le \frac{17}{t} \le 1.1$。在其余的 $t$ 上，一套程序用 $\mathcal{J}$ 的幂级数核对符号，用第一个和式估计平均；另一套以有理数精确计算各 $c_n$，用拉盖尔多项式的闭式计算 $\mathcal{J}$ 的累次积分，用第二个和式估计平均。两套都得 $\mathbb{E}_tT < 1.1157$，最大值在 $t = 0.508$ 附近。所以 $c^* \le 1.1157$。规则中的几百个常数不在此列出；I.22.3 写出的规则短得多，代价是常数只到 $1.148$。

## I.22.8 实平面上更省的检验（计算机辅助的证明） {#sec-appendix-i-22-8}

**实平面上的检验是什么。** 设 $u = \pm\sqrt{s}\,v' + \sqrt{1-s}\,v$。沿用 I.22.2 的记号，把矩阵元 $\langle D_{k,n}, A_kD_{k,n'}\rangle$ 乘以 $\bigl(\binom{k}{n}\binom{k}{n'}\bigr)^{1/2}$，得到的矩阵仍记作 $A_k$；拒绝与继续读的矩阵 $R_k$、$P_k$ 同样处理。对正负号取平均后，只剩 $n$ 与 $n'$ 奇偶性相同的元，读满 $k$ 份后停下并放行的概率为 $\sum A_k(n, n')s^{(n+n')/2}(1-s)^{k-(n+n')/2}$。计数检验就是这些矩阵全为对角的情形。

反过来，设 $A_k, R_k, P_k$ 是一列半正定矩阵，$0 \le n, n' \le k$，奇偶性不同的元为零，并且

$$
A_{k+1} + R_{k+1} + P_{k+1} = \bigl(P_k(n, n') + P_k(n-1, n'-1)\bigr)_{n,n'}, \qquad A_0 + R_0 + P_0 = 1. \tag{6}
$$

那么有一个逐份进行的测量以它们为矩阵。证明如下。去掉缩放，记 $\ell_k$ 为 $A_k + R_k + P_k$ 对应的算子，$\ell_k^+$ 为 $P_k$ 对应的算子。由 $\binom{k+1}{n}^{1/2}D_{k+1,n} = \binom{k}{n}^{1/2}D_{k,n}\otimes v + \binom{k}{n-1}^{1/2}D_{k,n-1}\otimes v'$，(6) 说的是 $\ell_{k+1}$ 等于 $\ell_k^+\otimes I$ 在 $k+1$ 份副本的对称空间上的压缩。记忆里保存未归一化的态 $\ell_k^{1/2}u^{\otimes k}$。在 $\ell_k$ 的支撑上用三个算子 $\ell_k^{-1/2}A_k\ell_k^{-1/2}$、$\ell_k^{-1/2}R_k\ell_k^{-1/2}$、$\ell_k^{-1/2}\ell_k^+\ell_k^{-1/2}$ 测量，它们之和为单位算子；这里 $A_k$、$R_k$ 也指去掉缩放后的算子。若继续，经一个部分等距，态成为 $(\ell_k^+)^{1/2}u^{\otimes k}$。再取一份，令 $Y$ 为 $(\ell_k^+)^{1/2}\otimes I$ 在对称空间上的限制，则 $Y^*Y = \ell_{k+1}$，所以又有一个部分等距把 $Yu^{\otimes(k+1)}$ 变成 $\ell_{k+1}^{1/2}u^{\otimes(k+1)}$。

**$\mathcal{F} = 1$ 时的一个检验。** 它由下表给出，没有列出的 $k$ 对应的数都为零，$b_{-1} = 0$。

| $k$ | $a_k$ | $\alpha_k$ | $b_k$ | $\rho_k$ |
|---|---|---|---|---|
| $0$ | $0.4957$ | $0$ | $0$ | $0$ |
| $1$ | $0.4391$ | $0$ | $0$ | $0$ |
| $2$ | $0.0652$ | $0$ | $0$ | $0.4993$ |
| $3$ | $0$ | $0.0696$ | $0.0171$ | $0.5726$ |
| $4$ | $0$ | $0.1173$ | $0.0261$ | $0.5015$ |
| $5$ | $0$ | $0.1277$ | $0.0209$ | $0.3827$ |
| $6$ | $0$ | $0.1073$ | $0.0113$ | $0.2548$ |
| $7$ | $0$ | $0.0677$ | $0.0053$ | $0.1472$ |
| $8$ | $0$ | $0.0411$ | $0$ | $0.0802$ |
| $9$ | $0$ | $0.0388$ | $0$ | $0$ |

令 $\delta_k = b_{k-1} - b_k$。在 $n, n' \le 4$ 的元中，除对称性给出的元外，$A_k$ 与 $R_k$ 的非零元只有 $A_k(0,0) = a_k$，$A_k(1,1) = \alpha_k$，$A_k(1,3) = \delta_k$，$A_k(3,3) = \delta_k^2/\alpha_k$，以及 $R_k(2,2) = \rho_k$，$R_k(2,4) = b_{k-1}$，$R_k(4,4) = b_{k-1}^2/\rho_k$；分子为零的商取 $0$。$P_k$ 由 (6) 得出，它唯一的非对角元是 $P_k(1,3) = b_k$。第 $10$ 份起，检验只数“不是”。第五次“不是”若在第 $k+1$ 份出现，检验就停下：以概率 $e_k/P_k(4,4)$ 拒绝，否则放行，即 $R_{k+1}(5,5) = e_k$，$A_{k+1}(5,5) = P_k(4,4) - e_k$。$e_k$ 由下式确定：

$$
\sum_{k\ge4}e_ky^{k-4} = \frac{1}{s^3}\left(\frac{1 - G_1(s)}{s^2} - \sum_k\rho_ky^{k-2} - 2s\sum_kb_{k-1}y^{k-3} - s^2\sum_k\frac{b_{k-1}^2}{\rho_k}\,y^{k-4}\right), \qquad y = 1 - s.
$$

两边乘以 $s^5$，就看出拒绝的概率恰为 $1 - G_1(s)$。$s = 0$ 时，因为 $a_0 + a_1 + a_2 = 1$，检验至多读两份就放行；$s > 0$ 时第五次“不是”以概率 $1$ 出现。还要核对的是：$P_k$ 半正定（用有理数精确核对），$0 \le e_k \le P_k(4,4)$ 对每个 $k \ge 4$ 成立，以及平均份数。平均份数是 $s$ 的有理系数多项式，因为第 $10$ 份起从 $n$ 次“不是”到第五次平均还要读 $(5-n)/s$ 份。两套独立程序都得到：对一切 $0 \le s \le 1$，$\mathbb{E}M < 1.05$。

非对角元 $b_k$ 是计数检验没有的：$k = 3$ 至 $7$ 时，检验在记忆里保留一次与三次“不是”之间的相干，下一份再用它来拒绝。

**对一切单位向量都恰好的检验。** 取 $s_0 = 0.62$，$(s_1, \dots, s_6) = (0.05, 0.4, 0.62, 0.75, 0.9, 0.98)$，$(\lambda_1, \dots, \lambda_6) = (-0.036, 0.477, -1.59, 5.886, -0.7, -1.009)$，令

$$
\Gamma_1(n, k) = \sum_i\lambda_i\left(\frac{s_i}{s_0}\right)^n\left(\frac{1-s_i}{1-s_0}\right)^{k-n}.
$$

同 I.22.7，恰好的计数检验在 $s = s_0$ 处满足 $\mathbb{E}\bigl[\Gamma_1(n, M)\mathbf{1}_{\mathsf{R}}\bigr] = \sum_i\lambda_i\bigl(1 - G_1(s_i)\bigr) = 1.05146\ldots$，这里 $n$ 是 $M$ 个答案中“不是”的个数。两套程序分别从第 $300$ 份与第 $220$ 份起逆向递推，向上舍入，并以正系数各项之和（一个非负鞅）作为终值的上界。两套都得出：在 $n \ge 2$ 时付 $\max(\Gamma_1, 0)$、否则不付的收益，减去所读份数，平均不可能为正。所以 $\mathbb{E}M \ge 1.05146\ldots$，由断言 1 得 $C(1) > 1.0514$。

因此 $\mathcal{F} = 1$ 时，只要求实平面上恰好确实更省。仍为 `OPEN` 的是 $c^*$ 的准确值，以及 $\mathcal{F} \to \infty$ 时实平面上的这点优势是否还在，也就是在实平面上恰好的检验的最小代价除以 $\mathcal{F}$ 之后，下极限是否小于 $c^*$。I.22.6 的单调性论证在这里用不上：以一定概率把一份换成 $v$，相干就被破坏了。
