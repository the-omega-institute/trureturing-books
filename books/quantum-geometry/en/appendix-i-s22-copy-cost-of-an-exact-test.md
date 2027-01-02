# I.22 How Many Copies an Exact Reading of the Resonance Curve Costs {#sec-appendix-i-22}

This page proves the statements of [§38.9.2](ch39-s17-divine-lila-and-awakening-props.md#rem-ch38-resonance-lock-copy-cost) of Chapter 38 about tests that reproduce the curve of mechanism B for every state. I.22.1 states them, I.22.2 removes joint measurements, I.22.3 and I.22.4 construct a cheap test and bound its mean, and I.22.5 proves the lower bound.

## I.22.1 The Three Statements {#sec-appendix-i-22-1}

Fix a unit vector $v$ and $\mathcal{F} > 0$. For a unit vector $u$ put $s = 1 - \lvert\langle u, v\rangle\rvert^2$, $t = \mathcal{F}s$, $w = \frac{t}{1+t}$ and $p(t) = \sin^2\frac{\pi}{2(1+t)} = \cos^2\frac{\pi w}{2}$, so that $G_{\mathcal{F}}(s) = p(t)$. A test is as in the remark: it reads independent copies of $u$ one after another, may measure them jointly, keep a quantum memory and toss private coins, and decides when to stop and whether to admit. Let $M$ be the number of copies it reads. In this appendix a test is called **exact** if it admits with probability $G_{\mathcal{F}}(s)$ for every unit vector $u$, whatever its phase and in every dimension. Its **cost** is the supremum over all $u$ of the mean $\mathbb{E}M$, and $C(\mathcal{F})$ is the infimum of the costs of all exact tests. A test that fails to stop with probability $1$ for some $u$ has infinite cost and can be ignored.

1. For every exact test there is an exact test of no larger cost that only asks each copy "are you $v$?" (`manual derivation`).
2. $C(\mathcal{F}) \le 1.148\,\mathcal{F}$ for every $\mathcal{F} > 0$ (computer-assisted proof). Besides the argument printed here, the proof uses the finite computation described in I.22.4, which two independent programs have carried out in interval arithmetic and which is not formally verified.
3. $C(\mathcal{F}) \ge \kappa\bigl(\mathcal{F} - \frac12\bigr)$ for every $\mathcal{F} > \frac12$, where $\kappa = 1.11133\ldots$ has the closed form given in I.22.5 (`manual derivation`).

The means used are standard: averaging over a phase, replacing the copies by a Poisson process, and bounding a stopping problem by a supermartingale. The last one is the method of sequential testing for Poisson processes (G. Peskir and A. N. Shiryaev, "Sequential testing problems for Poisson processes", *Ann. Statist.* 28, 837-859, 2000, [doi:10.1214/aos/1015952000](https://doi.org/10.1214/aos/1015952000)).

## I.22.2 Joint Measurements Do Not Help an Exact Test {#sec-appendix-i-22-2}

Let $v' \perp v$ be a unit vector and $u = \sqrt{1-s}\,v + e^{\mathrm{i}\varphi}\sqrt{s}\,v'$. Whatever a test does with its memory, the probability that it stops after exactly $k$ copies and admits is $\langle u^{\otimes k}, A_k u^{\otimes k}\rangle$ for a positive operator $A_k$ on $k$ copies, and likewise $R_k$ for stopping after $k$ copies and rejecting. Put $Q_k = A_k + R_k$. Copies that have not been read do not influence the past, and the events "stopped after $j$ copies" for $j \le k$ exclude each other, so $\sum_{j\le k}Q_j\otimes I \le I$ on $k$ copies.

Let $D_{k,n}$ be the normalized symmetric vector with $n$ factors $v'$ and $k - n$ factors $v$. Then $u^{\otimes k} = \sum_n e^{\mathrm{i}n\varphi}\bigl(\binom{k}{n} s^n(1-s)^{k-n}\bigr)^{1/2}D_{k,n}$. Averaging over $\varphi$ removes the terms with different $n$. The averaged probability of stopping after $k$ copies and admitting is therefore $\sum_n\binom{k}{n} s^n(1-s)^{k-n}a_k(n)$ with $a_k(n) = \langle D_{k,n}, A_kD_{k,n}\rangle$, and the same holds for rejecting with $r_k(n) = \langle D_{k,n}, R_kD_{k,n}\rangle$. Put $\sigma_k = a_k + r_k$.

For $j \le k$ one has $D_{k,n} = \sum_m \eta_{jk}(m\vert n)^{1/2}D_{j,m}\otimes D_{k-j,n-m}$ with the hypergeometric weights $\eta_{jk}(m\vert n) = \binom{j}{m}\binom{k-j}{n-m}/\binom{k}{n}$. The second factors are orthogonal for different $m$, so $\langle D_{k,n}, (Q_j\otimes I)D_{k,n}\rangle = \sum_m \eta_{jk}(m\vert n)\sigma_j(m)$. With $\ell_k(n) = 1 - \sum_{j<k}\sum_m \eta_{jk}(m\vert n)\sigma_j(m)$ the operator inequality gives $0 \le \sigma_k(n) \le \ell_k(n)$.

The new test asks each copy "are you $v$?" and keeps the number $N_k$ of answers "no" among the first $k$. If it is still reading after $k$ copies and $N_k = n$, it stops and admits with probability $a_k(n)/\ell_k(n)$, stops and rejects with probability $r_k(n)/\ell_k(n)$, and otherwise reads on. If $\ell_k(n) = 0$, then $a_k(n) = r_k(n) = 0$ and it reads on; by the induction below it is then never still reading with $N_k = n$. Imagine that all copies are asked, also after the test has stopped. Given $N_k = n$, each arrangement of the $n$ answers "no" among the first $k$ is equally likely, whatever $s$ is, so $N_j$ has the law $\eta_{jk}(\cdot\vert n)$. By induction on $k$, the conditional probability given $N_k = n$ that the test has not stopped before its decision at $k$ is $\ell_k(n)$: this is true for $k = 0$, and $\ell_{k+1}(n) = \sum_m \eta_{k,k+1}(m\vert n)\bigl(\ell_k(m) - \sigma_k(m)\bigr)$ because $\eta_{j,k+1}(l\vert n) = \sum_m \eta_{jk}(l\vert m)\eta_{k,k+1}(m\vert n)$. So the new test stops after $k$ copies and admits with probability $\sum_n\binom{k}{n} s^n(1-s)^{k-n}a_k(n)$, which is the average over $\varphi$ of what the old test does, and likewise for rejecting. Its admission probability is the average of the constant $G_{\mathcal{F}}(s)$, hence $G_{\mathcal{F}}(s)$. Its mean number of copies is the average of the old means, hence at most the old cost. It sees $u$ only through $s$, so both facts hold for all $u$ in all dimensions. This proves statement 1.

Exactness was used for all phases. On the real plane only $\varphi \in \{0, \pi\}$ occurs, and averaging over these two values leaves the terms in which the two values of $n$ differ by an even number. The argument says nothing about tests that are exact on the real plane alone.

## I.22.3 A Test That Resets a Deadline at Every "No" {#sec-appendix-i-22-3}

**A private clock.** Draw the points of a Poisson process of rate $\mathcal{F}$ with private coins, read one copy at each point and ask "are you $v$?". The answers "no" form a Poisson process of rate $\mathcal{F}s = t$. If the test stops at clock time $T$, it has read $\mathcal{F}\,\mathbb{E}T$ copies on average. It is enough to find one stopping rule for a Poisson process of unknown rate $t \ge 0$ that admits with probability $p(t)$ and has $\mathbb{E}_tT \le 1.148$ for every $t \ge 0$. The same rule then serves every $\mathcal{F} > 0$, and only the rates $t \le \mathcal{F}$ occur. Write $\hat f(t) = \int_0^\infty e^{-t\tau}f(\tau)\,\mathrm{d}\tau$.

**The kernel.** Put $d_j = (-1)^{j+1}\frac{\pi^{2j}}{2(2j)!}$ and $g = \frac{1}{1+t} = 1 - w$. From $\sin^2 x = \frac{1 - \cos 2x}{2}$ one gets $p = \sum_{j\ge1}d_jg^{2j}$ and $1 - p = \sum_{j\ge1}d_jw^{2j}$. Hence $p = \hat h$ for $h(\tau) = e^{-\tau}\sum_j d_j\frac{\tau^{2j-1}}{(2j-1)!}$. Let $J'' = -h$, $J(0) = 0$, $J'(0) = 1$, and $\mathcal{J}(\tau) = \int_0^\tau J$. Then

$$
\hat J = \frac{1-p}{t^2}, \qquad \hat{\mathcal{J}} = \frac{1-p}{t^3}. \tag{1}
$$

Also $\hat J = \sum_j d_jg^2w^{2j-2}$ and $\widehat{J'} = \sum_j d_jgw^{2j-1}$. Here $gw^m$ is the transform of $e^{-\tau}L_m(\tau)$ and $g^2w^m$ that of $\frac{1}{m+1}\tau e^{-\tau}L^{(1)}_m(\tau)$. The Laguerre polynomials satisfy $\lvert L_m^{(1)}(\tau)\rvert \le (m+1)e^{\tau/2}$ and $\lvert L_m(\tau)\rvert \le e^{\tau/2}$ for $\tau \ge 0$ (`literature result`: M. Abramowitz and I. A. Stegun (eds.), *Handbook of Mathematical Functions*, National Bureau of Standards, 1964, formulas 22.14.12 and 22.14.13). With $S = \sum_j\lvert d_j\rvert = \frac{\cosh\pi - 1}{2} = 5.29\ldots$ this gives

$$
\lvert J(\tau)\rvert \le S\tau e^{-\tau/2}, \qquad \lvert J'(\tau)\rvert \le Se^{-\tau/2}, \qquad \left\lvert\mathcal{J}(\tau) - \frac{\pi^2}{4}\right\rvert \le 2S(\tau+2)e^{-\tau/2}, \tag{2}
$$

where the limit $\frac{\pi^2}{4}$ of $\mathcal{J}$ is the value of $\frac{1-p}{t^2}$ at $t = 0$.

**Deadlines with prescribed weights.** Let $c_0, \dots, c_3 \ge 0$ be functions and $o_0, \dots, o_3$ nonnegative measures on $[0, \infty)$ with $c_0(\tau) = 1 - o_0[0,\tau]$ and $c_n(\tau) = \int_0^\tau c_{n-1} - o_n[0,\tau]$ for $n = 1, 2, 3$. Say that the test is in state $n$ after $n$ answers "no". In state $0$ give it a deadline with law $o_0$. When it enters state $n \ge 1$ at time $\sigma$, give it the deadline $\inf\{\tau \ge \sigma : o_n[0,\tau] \ge \int_0^\sigma c_{n-1}\}$, which may be infinite. It stops when a deadline passes without a new "no". Then for every $t$ it is still reading in state $n$ at time $\tau$ with probability $c_n(\tau)t^ne^{-t\tau}$, and it stops in state $n$ during $\mathrm{d}\tau$ with probability $t^ne^{-t\tau}o_n(\mathrm{d}\tau)$. For $n = 0$ this is clear. For $n \ge 1$, state $n$ is entered with density $c_{n-1}(\sigma)t^ne^{-t\sigma}$ by induction, and no "no" follows before $\tau$ with probability $e^{-t(\tau-\sigma)}$. So the probability in question is $t^ne^{-t\tau}$ times the $c_{n-1}\mathrm{d}\sigma$-measure of the $\sigma \le \tau$ whose deadline is later than $\tau$, that is, with $\int_0^\sigma c_{n-1} > o_n[0,\tau]$. This measure is $\int_0^\tau c_{n-1} - o_n[0,\tau] = c_n(\tau)$. The same count shows that the deadlines carry $c_{n-1}\mathrm{d}\sigma$ to $o_n$.

**The rule.** Let $c_0$ be $1$ on $[0, 0.761)$ and $0$ afterwards. Let $c_1(\tau)$ be $\tau$ up to $0.761$, then $0.761$ up to $3$, then $0.33$ up to $4.6$, then $0$. Put $\mathcal{C} = \int_0^\tau c_1$, $\mathcal{B} = \int_0^\tau(\mathcal{C} - \mathcal{J})$, $m(\tau) = \inf_{\sigma\ge\tau}\mathcal{B}(\sigma)$, $\mathcal{R}(\tau) = \min\bigl(\inf_{\sigma\ge\tau}\mathcal{J}(\sigma), \mathcal{C}(\tau)\bigr)$, $c_2 = \mathcal{C} - \mathcal{R}$ and $c_3 = \mathcal{B} - m$. I.22.4 shows that $\mathcal{J} \ge 0$ and $\mathcal{B} \ge 0$ everywhere. Then $\mathcal{R}$ and $m$ are nondecreasing and locally Lipschitz, they vanish at $0$, and $\mathcal{R} \le \mathcal{J}$, $\mathcal{R} \le \mathcal{C}$, $m \le \mathcal{B}$. The relations above hold with $o_2 = \mathcal{R}'\mathrm{d}\tau$ and $o_3 = (\mathcal{J} - \mathcal{R} + m')\mathrm{d}\tau$, because $\int_0^\tau c_2 - \int_0^\tau(\mathcal{J} - \mathcal{R}) - m = \mathcal{B} - m$. In words:

- No "no" by time $0.761$: admit at that time.
- First "no" before time $0.431$: admit at time $3$. First "no" later than that: admit at time $4.6$.
- Second "no" at time $\sigma$: reject at the first time $\tau \ge \sigma$ with $\mathcal{R}(\tau) \ge \mathcal{C}(\sigma)$.
- Third "no" at time $\sigma$: stop at the first time $\tau \ge \sigma$ with $\int_0^\tau(\mathcal{J} - \mathcal{R}) + m(\tau) \ge \int_0^\sigma(\mathcal{C} - \mathcal{R})$. Then reject with probability $\frac{\mathcal{J} - \mathcal{R}}{\mathcal{J} - \mathcal{R} + m'}$ at that time, otherwise admit.
- Fourth "no": admit at once.

Each line applies only until the next "no", which puts the next line in force. If the time named in the third or fourth line does not exist, the test waits for the next "no".

**Exactness.** At $t = 0$ the test admits at time $0.761$. For $t > 0$ a fourth "no" arrives with probability $1$, so the test stops. Since $\widehat{\mathcal{R}'} = t\hat{\mathcal{R}}$, it rejects with probability $t^2\,\widehat{\mathcal{R}'} + t^3\bigl(\hat{\mathcal{J}} - \hat{\mathcal{R}}\bigr) = t^3\hat{\mathcal{J}} = 1 - p(t)$ by (1). This is an identity. Rounding enters only the bound on the mean.

## I.22.4 The Bound on the Mean (computer-assisted proof) {#sec-appendix-i-22-4}

**Signs.** On $[0, 0.761]$ the series for $e^\tau h(\tau)$ alternates, and its terms decrease, because consecutive ones have a ratio of at most $\frac{\pi^2\tau^2}{72} < 1$. Hence $0 \le h(\tau) \le \frac{\pi^2}{4}\tau$, so $J(\tau) \le \tau = c_1(\tau)$ and $J'(\tau) \ge 1 - \frac{\pi^2}{8}\,0.761^2 > 0$. There $J \ge 0$, $\mathcal{J} \ge 0$, $\mathcal{C} \ge \mathcal{J}$ and $\mathcal{B} \ge 0$ follow. From $0.761$ on, the computation below gives $\mathcal{J} \ge 0.264$ and $\mathcal{B} \ge 0.0014$. Moreover $\mathcal{C}$ ends at the value $\frac{\pi^2}{4} + 0.05403\ldots$, so by (2) $\mathcal{B}$ increases from $\tau = 40$ on.

**The mean.** By the weights above $\mathbb{E}_tT = \hat c_0 + t\hat c_1 + t^2\hat c_2 + t^3\hat c_3$. Since $t\hat{\mathcal{C}} = \hat c_1$ and $t\hat{\mathcal{B}} = \hat{\mathcal{C}} - \hat{\mathcal{J}}$, (1) turns this into

$$
\mathbb{E}_tT = \hat c_0 + 3t\hat c_1 - \frac{1-p(t)}{t} - t^2\hat{\mathcal{R}} - t^3\hat m. \tag{3}
$$

For $t \ge 4$ the fourth "no" ends the test, so $\mathbb{E}_tT \le \frac4t \le 1$. For $0 \le t \le 4$ the bound is a finite computation. Intervals that contain $\mathcal{J}$ and $\int_0^\tau\mathcal{J}$ are computed at the nodes of a grid from convergent series with a bound for the remainder. Between two nodes at distance $\delta$, $\mathcal{J}$ and $\mathcal{B}$ fall below the smaller of the two node values by at most $\frac{S\delta^2}{8}$ and $\frac{5\delta^2}{8}$, since $\lvert\mathcal{J}''\rvert \le S$ and $\lvert\mathcal{B}''\rvert = \lvert c_1 - J\rvert \le 0.761 + \frac{2S}{e} < 5$. Beyond the last node (2) applies. This yields lower bounds for $\mathcal{R}$ and $m$ at the nodes. Both functions are nondecreasing, so the step functions with the left node values lie below them. Inserting these in (3), or in the bounds for $c_2$ and $c_3$, bounds $\mathbb{E}_tT$ from above. Finally $[0, 4]$ is divided into short intervals, and on each of them all terms are bounded for all $t$ in it at once.

The first program works with power series in $\tau$, the step $\frac{1}{4000}$ up to $\tau = 40$ and formula (3), in interval arithmetic throughout. It gives $\mathbb{E}_tT < 1.1468$. For $t \le 0.05$ it uses the simpler bound $0.761 + 3t\,\mathcal{C}(\infty) < 1.14$. The second works with Laguerre series, steps between $\frac{1}{2000}$ and $\frac{1}{200}$ up to $\tau = 48$ and the original sum $\sum_n t^n\hat c_n$, whose terms are nonnegative and are all rounded up. It gives $\mathbb{E}_tT < 1.1472$. The largest value is attained near $t = \frac12$. So $\mathbb{E}_tT \le 1.148$ for every $t \ge 0$, which proves statement 2.

## I.22.5 The Lower Bound {#sec-appendix-i-22-5}

Let $\mathcal{F} > \frac12$. By statement 1 it suffices to bound the cost of an exact test that only counts the answers "no", and this cost may be assumed finite. Let $a_k(n), r_k(n)$ be its weights as in I.22.2.

**No rejection with at most one "no".** The probability of rejection is $\sum_{k,n}\binom{k}{n} r_k(n)s^n(1-s)^{k-n} = 1 - G_{\mathcal{F}}(s) = O(s^2)$ as $s \to 0$. All terms are nonnegative, so $r_k(0) = r_k(1) = 0$ for every $k$.

**The slope.** Put $s_0 = \frac{1}{2\mathcal{F}} < 1$ and $\mu = -\ln(1 - s_0)$. Let $N$ be a Poisson process of rate $1$, and let the $k$-th answer be "no" if $N$ has a point in $((k-1)\mu, k\mu]$. This gives the answers their law at $s_0$. Let $T = \mu M$, and let $\mathsf{R}$ be the event of rejection, on which $N_T \ge 2$. If $N$ has rate $\theta$, the answers have $s(\theta) = 1 - e^{-\mu\theta}$, and differentiating at $\theta = 1$ gives

$$
\mathbb{E}\bigl[(N_T - T)\mathbf{1}_{\mathsf{R}}\bigr] = \frac{\mathrm{d}}{\mathrm{d}\theta}\bigl(1 - G_{\mathcal{F}}(s(\theta))\bigr)\Big\vert_{\theta=1} = \mu(1 - s_0)\,\lvert G_{\mathcal{F}}'(s_0)\rvert = \frac{\mu(1-s_0)}{s_0}\,D, \qquad D = \tfrac12\bigl\lvert p'(\tfrac12)\bigr\rvert = \frac{\pi\sqrt{3}}{18}.
$$

To justify the derivative, let $Z = \frac{n}{s} - \frac{M-n}{1-s}$ be the score of the answers, $n$ being the number of "no" among the $M$ answers. The polynomial $f_K(s) = \mathbb{P}_s(\mathsf{R}, M \le K)$ has the derivative $\mathbb{E}_s[Z\mathbf{1}_{\mathsf{R}, M\le K}]$. By Wald's second identity $\mathbb{E}_sZ^2 \le \frac{\mathbb{E}_sM}{s(1-s)}$, so the rest satisfies $\lvert\mathbb{E}_s[Z\mathbf{1}_{\mathsf{R}, M>K}]\rvert \le \mathbb{E}_sM\,(Ks(1-s))^{-1/2}$, which tends to $0$ locally uniformly in $s$ because the cost is finite. Hence $\frac{\mathrm{d}}{\mathrm{d}s}\mathbb{P}_s(\mathsf{R}) = \mathbb{E}_s[Z\mathbf{1}_{\mathsf{R}}]$. Given the answers, $N_T - T$ has the conditional mean $\mu(1-s_0)Z$, because an interval with at least one point contains $\frac{\mu}{s_0}$ points on average.

**A stopping problem.** Put $\alpha = \frac75$ and $\beta = \frac45$. Let $\omega(y) = y$ for $y \ge 1$, $\omega(y) = y - 1 + e^{(1-y)/\alpha}$ for $1 - \alpha\ln\alpha \le y \le 1$, and $\omega(y) = \alpha - \alpha\ln\alpha$ below that. This $\omega$ is continuous and nondecreasing, $\omega(y) \ge \max(y, 0)$, and $-\alpha \omega'(y) + \omega(y + \alpha) - \omega(y) \le 1$ except at the two break points; call this inequality (4). For $y \ge 1$ the left side is $0$. In the middle range $y + \alpha \ge 1$, and it is $1$. Below, $\omega(y+\alpha) \le \omega(1 - \alpha\ln\alpha + \alpha) = 1 + \omega(y)$ and $\omega' = 0$. Let $\xi_1 = 2 + \frac{\beta-1}{\alpha} = \frac{13}{7}$ and define, for $\xi \ge 0$,

$$
W(n, \xi) = \omega\bigl(\alpha(n - \xi) + \beta\bigr)\ (n \ge 2), \qquad W(1, \xi) = \alpha(\ell - 1 + e^{-\ell}),\ \ell = \max(\xi_1 - \xi, 0), \qquad W(0, \xi) = \int_\xi^{\max(\xi, \xi_0)}e^{-(r-\xi)}\bigl(W(1, r) - 1\bigr)\mathrm{d}r,
$$

where $\xi_0 = 0.36854\ldots$ is the time at which the decreasing function $W(1, \cdot)$ takes the value $1$. All these functions are nonnegative, and in every state $\partial_\xi W(n, \xi) + W(n+1, \xi) - W(n, \xi) \le 1$. For $n \ge 2$ this is (4). For $n = 1$ and $\xi < \xi_1$ one has $W(2, \xi) = \alpha\ell + 1$, and equality holds. For $n = 1$ and $\xi > \xi_1$ the left side is $W(2, \xi) \le \omega(1) = 1$. For $n = 0$ equality holds before $\xi_0$, and afterwards the left side is $W(1, \xi) \le 1$. So $W(N_\xi, \xi) - \xi$ is a supermartingale. Stopping it at $\min(T, K)$ and letting $K \to \infty$, with Fatou's lemma for $W \ge 0$, gives $\mathbb{E}W(N_T, T) \le V + \mathbb{E}T$ with $V = W(0, 0)$. On $\mathsf{R}$ one has $W(N_T, T) \ge \alpha(N_T - T) + \beta$, and elsewhere $W \ge 0$. Therefore $\alpha\,\mathbb{E}\bigl[(N_T - T)\mathbf{1}_{\mathsf{R}}\bigr] + \beta\,\mathbb{P}(\mathsf{R}) \le V + \mu\,\mathbb{E}M$.

**The constant.** Integration gives $V = \alpha\bigl[(\xi_1 - 1)(1 - e^{-\xi_0}) - 1 + (1 + \xi_0)e^{-\xi_0} + \xi_0e^{-\xi_1}\bigr] - (1 - e^{-\xi_0}) = 0.06755\ldots$. At $t = \frac12$ one has $w = \frac13$ and $p = \cos^2\frac{\pi}{6} = \frac34$, so $\mathbb{P}(\mathsf{R}) = \frac14$. Since $\frac{\beta}{4} - V > 0$ and $\mu \le \frac{s_0}{1-s_0}$, the last inequality gives at the state with $s = s_0$

$$
\mathbb{E}M \ge \left(\frac{1}{s_0} - 1\right)\,\left(\alpha D + \frac{\beta}{4} - V\right) = \kappa\,\left(\mathcal{F} - \frac{1}{2}\right), \qquad \kappa = 2\,\left(\frac{7\sqrt{3}\,\pi}{90} + \frac{1}{5} - V\right) = 1.11133\ldots,
$$

which proves statement 3. As $\mathcal{F} \to \infty$, every limit point of $C(\mathcal{F})/\mathcal{F}$ lies between $1.1113$ and $1.148$. Whether the quotient converges, and to which number, is `OPEN`. For tests that are exact only on the real plane the lower bound remains $\frac{27\pi^2}{256}\bigl(\mathcal{F} - \frac13\bigr)$, and whether they can cost less than $C(\mathcal{F})$ is `OPEN` as well.
