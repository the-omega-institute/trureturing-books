# G.16 限制成对相对高度时每侧三个设置的差额 {#sec-appendix-g-three-setting-shortfall}

本节证明 [§39.12.3](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-3) 读法二中关于每侧三个设置的下界、那里陈述的一般判据中 $(\tau'-\tau)(1+\tau\tau')$ 为正的情形，以及一个显式的上界（`手工推导`）。那里陈述的上界 $c_2M^{-11/5}$ 不在这里证明；$M$ 很大时它比这个显式上界更强。

**陈述。** 高度与射线同 [G.10](appendix-g.md#sec-appendix-g-pell-staircase)。设 $0<\theta_0\le45^\circ$，$\tau=\tan\frac{\theta_0}2$ 是二次无理数，共轭为 $\tau'$，本原极小多项式为 $aX^2+bX+c\in\mathbb Z[X]$，$a>0$。对 $N\ge2$，记 $D_N(M)$ 为 $N\cos\theta_0$ 减去 $\sum_{i=1}^N\cos\theta_i$ 的最大值，其中各 $\theta_i$ 的高度不超过 $M$，可以重复，且 $\sum_i\theta_i\ge N\theta_0$。若 $(\tau'-\tau)(1+\tau\tau')>0$，则存在只依赖 $\tau$ 与 $N$ 的 $c_3>0$，使得对每个 $M\ge1$ 都有 $D_N(M)\ge c_3M^{-4N/(N+1)}$。每侧三个设置对应 $\theta_0=30^\circ$、$N=6$，记 $\delta_3(M)=D_6(M)$，则

$$
\tfrac14\,M^{-24/7}\ \le\ \delta_3(M)\ \le\ 50\,M^{-2}\qquad(M\ge1).
$$

$n=3$ 时 §39.12.3 中 $I_n$ 的公式成为 $I_3=3-\frac12\sum_{i=1}^6\cos\theta_i$，其中 $\theta_6$ 是收尾夹角的补角；补角的高度相同，$\theta_L\le\sum_i\theta_i$ 成为 $\sum_{i=1}^6\theta_i\ge\pi$。反过来，这样的六个角若总和不小于 $\pi$，且没有两个角之和超过 $\pi$，就能由空间中的方向实现。在三维里沿链逐步走：每走一步，与起始方向可以取到的夹角组成一个区间，由归纳，它的下端不超过已用过的最大角，上端是 $\pi$ 与已用各角之和中较小的一个；五步之后，$\theta_L=\pi-\theta_6$ 落在这个区间里。最优的取法有这一性质，因为 $0,0,0,0,\frac\pi2,\frac\pi2$ 的余弦和是 $4$，而有两个角之和超过 $\pi$ 时余弦和小于 $4$。所以 $I_3$ 的最小值与 $3-\frac32\sqrt3$ 之差是 $\delta_3(M)/2$。

**第一步：差额分成两个非负部分。** 六个允许的角满足 $\sum_i\theta_i\ge\pi$ 时称为一个配置，$D=6\cos30^\circ-\sum_i\cos\theta_i$ 称为它的差额，$\delta_3(M)$ 就是最小的 $D$。记 $u_i=\theta_i-30^\circ\in[-30^\circ,150^\circ]$，$v_i=\tan\frac{u_i}2$。由 $\sin u=\frac{2v}{1+v^2}$ 与 $1-\cos u=\frac{2v^2}{1+v^2}$，

$$
\cos30^\circ-\cos\theta_i=\frac{v_i+\sqrt3\,v_i^2}{1+v_i^2}=\arctan v_i+h(u_i),\qquad h(u)=\cos30^\circ-\cos(30^\circ+u)-\tfrac u2,
$$

且 $\sum_i\arctan v_i=\frac12\sum_iu_i\ge0$。由 $h'(u)=\sin(30^\circ+u)-\frac12$，$h$ 在 $[-30^\circ,0]$ 上递减，在 $[0,120^\circ]$ 上递增，在 $[120^\circ,150^\circ]$ 上递减；$h(0)=0$，$h(-30^\circ)>0.127$，$h(150^\circ)>0.55$。所以 $h\ge0$，差额为 $D$ 的配置中每个角都有 $h(u_i)\le D$，而 $\lvert v\rvert\ge0.1$ 时 $h(u)>0.0164$。$\lvert v\rvert\le0.1$ 时，由 $\lvert v-\arctan v\rvert\le\lvert v\rvert^3/3$ 与 $\lvert\frac v{1+v^2}-v\rvert\le\lvert v\rvert^3$ 得 $h\ge v^2\bigl(\frac{\sqrt3}{1+v^2}-\frac43\lvert v\rvert\bigr)$，它不小于 $1.58\,v^2$，在 $\lvert v\rvert\le0.08$ 上不小于 $1.614\,v^2$。于是 $D\le10^{-2}$ 的配置满足每个 $\lvert v_i\rvert\le\sqrt{D/1.58}<0.08$，且 $\sum_iv_i^2\le D/1.614$。

**第二步：一个整的坐标。** 这里 $\tau=2-\sqrt3$，$\tau'=2+\sqrt3$。对射线 $[s:t]$ 记 $\gamma=t-\tau s=(t-2s)+s\sqrt3$、$\gamma'=t-\tau's$，它们在 $\mathbb Z[\sqrt3]$ 中；$n=\gamma\gamma'=t^2-4ts+s^2$ 是非零整数，因为 $\tau$ 是无理数。于是 $v=\frac{t-\tau s}{s+\tau t}$，代入 $s=\frac{\gamma-\gamma'}{\tau'-\tau}$ 与 $t=\gamma+\tau s$ 得 $s+\tau t=A\gamma+B\gamma'$，所以 $r=\gamma/\gamma'$ 满足

$$
r=\frac{Bv}{1-Av},\qquad A=\frac{1+\tau\tau'}{\tau'-\tau}=\frac1{\sqrt3},\qquad B=-\frac{1+\tau^2}{\tau'-\tau}=2-\frac4{\sqrt3}\approx-0.3094 .
$$

**第三步：一阶亏量不为零且很小。** 取 $D\le10^{-2}$ 的配置，记 $\alpha=\sum_ir_i$。则 $\frac\alpha B=\sum_i\frac{v_i}{1-Av_i}=\sum_i\arctan v_i+\sum_ie(v_i)$，其中 $e(v)=\frac{Av^2}{1-Av}+(v-\arctan v)$。在 $\lvert v\rvert\le0.08$ 上 $0.52\,v^2\le e(v)\le0.632\,v^2$，而没有 $v_i$ 为 $0$，所以 $\frac\alpha B>0$。只有这里用到 $A>0$，即 $(\tau'-\tau)(1+\tau\tau')>0$。又 $e(v_i)\le h(u_i)$，所以 $0<\frac\alpha B\le D$，即 $0<\lvert\alpha\rvert\le\lvert B\rvert D$。

**第四步：一个范数。** 数 $\beta=\alpha\prod_j\gamma_j'=\sum_i\gamma_i\prod_{j\ne i}\gamma_j'$ 属于 $\mathbb Z[\sqrt3]$ 且不为 $0$，所以它的范数 $\beta\beta'=\alpha\alpha'\prod_jn_j$ 是非零整数，其中 $\alpha'=\sum_i\gamma_i'/\gamma_i$。由 $\lvert n_i\rvert\,\lvert\gamma_i'/\gamma_i\rvert=\gamma_i'^2$ 与 $\lvert n_j\rvert=\lvert r_j\rvert\,\gamma_j'^2$ 得

$$
1\le\lvert\alpha\rvert\sum_i\gamma_i'^2\prod_{j\ne i}\lvert n_j\rvert\le\lvert\alpha\rvert\,G^6\,e_5(\lvert r_1\rvert,\dots,\lvert r_6\rvert),\qquad G=\max_j\gamma_j'^2,
$$

其中 $e_5$ 是第五个初等对称多项式。这里每个 $\gamma_i/\gamma_i'$ 的分母只花去因子 $\lvert n_i\rvert$，而不是 $n_i^2$。

**第五步：大小与下界。** 由第一、二步，$\lvert r_j\rvert\le\lvert B\rvert\cdot0.08/(1-0.08A)<0.026$。由 $\gamma'=\gamma-2\sqrt3\,s$ 与 $s\le M$ 得 $\lvert\gamma_j'\rvert\le2\sqrt3M/(1-\lvert r_j\rvert)$，所以 $G\le12.65\,M^2$。由麦克劳林不等式与幂平均不等式，$e_5(x)\le6\bigl(\frac16\sum_jx_j^2\bigr)^{5/2}$，又 $\sum_jr_j^2\le\frac{B^2}{(1-0.08A)^2}\sum_jv_j^2\le\frac{B^2D}{1.614\,(1-0.08A)^2}$。结合第三、四步得 $D^{7/2}M^{12}\ge1/93.7$，即 $D\ge0.273\,M^{-24/7}$。若 $\delta_3(M)>10^{-2}$ 且 $M\ge3$，因为 $\frac14M^{-24/7}\le\frac14\cdot3^{-24/7}<0.006$，已有 $\delta_3(M)>\frac14M^{-24/7}$。$M=1$ 时每个角是 $0$、$\frac\pi2$ 或 $\pi$；五个角为 $0$ 时第六个必须是 $\pi$，否则至多四个余弦等于 $1$，所以和至多为 $4$，$\delta_3(1)=3\sqrt3-4>\frac14$。$M=2$ 时，有一个角不小于 $\frac\pi2$ 则和至多为 $5$；否则每个角是 $0$ 或 $\varphi$，$\cos\varphi=\frac35$，$3\varphi<\pi$，所以至少四个角等于 $\varphi$，和至多为 $\frac{22}5$。因此 $\delta_3(2)\ge3\sqrt3-5>\frac14\cdot2^{-24/7}$，对每个 $M\ge1$ 都有 $\delta_3(M)\ge\frac14M^{-24/7}$。把第一至五步中的 $10^{-2}$ 换成 $10^{-3}$ 重做一遍，得到：只要 $\delta_3(M)\le10^{-3}$，就有 $\delta_3(M)\ge0.312\,M^{-24/7}$。

**第六步：一般的 $\theta_0$、$\tau$ 与 $N$。** 这时 $N\cos\theta_0-\sum_i\cos\theta_i=2\sin\theta_0\sum_i\arctan v_i+\sum_ih_{\theta_0}(u_i)$，其中 $u_i=\theta_i-\theta_0$，$h_{\theta_0}(u)=\cos\theta_0-\cos(\theta_0+u)-u\sin\theta_0$。它的导数 $\sin(\theta_0+u)-\sin\theta_0$ 在 $u=0$ 与 $u=\pi-2\theta_0$ 处为零；端点值 $\cos\theta_0-1+\theta_0\sin\theta_0$ 与 $1+\cos\theta_0-(\pi-\theta_0)\sin\theta_0$ 在 $0<\theta_0\le45^\circ$ 时为正，因为前者随 $\theta_0$ 递增，后者随 $\theta_0$ 递减且在 $45^\circ$ 处大于 $0.04$。由 $h_{\theta_0}(u)=2\cos\theta_0\,v^2+O(v^3)$，第一步在依赖 $\theta_0$ 的常数下成立。第二、三步在同样的 $A$、$B$ 下成立，且 $\frac\alpha B\le\frac{D}{2\sin\theta_0}+O(\sum_iv_i^2)=O(D)$；使 $\alpha\ne0$ 的仍是 $A>0$。第四步中 $a\tau$ 是代数整数，$a\gamma,a\gamma'\in\mathbb Z[a\tau]$，且 $a^2\gamma\gamma'=a\,n$，其中 $n=at^2+bts+cs^2\in\mathbb Z\setminus\{0\}$；所以 $a^N\lvert\alpha\alpha'\rvert\prod_j\lvert n_j\rvert\ge1$。第五步于是给出 $1\le C\,D\,M^{2N}D^{(N-1)/2}$，即 $D$ 低于一个只依赖 $\tau$ 与 $N$ 的阈值时 $D\ge c\,M^{-4N/(N+1)}$；高于阈值时，对每个 $M\ge1$ 都有 $D\ge(\text{阈值})\cdot M^{-4N/(N+1)}$。这就证明了一般的下界，$N=6$ 给出指数 $24/7$。

**第七步：上界。** 对 $k\ge0$ 记 $\gamma_k=(\sqrt3-1)(2-\sqrt3)^{k+1}$，写成 $\gamma_k=(t_k-2s_k)+s_k\sqrt3$。这给出射线 $[3:1]$、$[11:3]$、$[41:11]$、$[153:41]$、$\dots$，满足 $s_{k+1}=4s_k-t_k$、$t_{k+1}=s_k$ 与 $t_k^2-4t_ks_k+s_k^2=-2$，所以 $s_k$、$t_k$ 互素且 $0<t_k<s_k$。由 $\gamma_k>0$，$[s_k:t_k]$ 的夹角 $\theta_k$ 大于 $30^\circ$，取它六次就满足角度条件。这里 $\gamma_k=2/\lvert\gamma_k'\rvert$，$\lvert\gamma_k'\rvert=2\sqrt3\,s_k-\gamma_k$，所以 $v\le\gamma_k/s_k\le2/(s_k(2\sqrt3s_k-1))$，且 $\delta_3(M)\le6(\cos30^\circ-\cos\theta_k)\le6v(1+\sqrt3v)$。当 $s_k\le M<s_{k+1}$ 时，由 $t_k>\tau s_k$ 得 $M<(4-\tau)s_k$。$k\ge1$ 即 $s_k\ge11$ 时，这给出 $\delta_3(M)M^2<50$。$k=0$ 即 $3\le M\le10$ 时，$\delta_3(M)\le6(\cos30^\circ-\frac45)<0.4\le50M^{-2}$。再加上 $\delta_3(1)<1.2$ 与 $\delta_3(2)<0.8$，对每个 $M\ge1$ 都有 $\delta_3(M)\le50M^{-2}$；$k\to\infty$ 时，$6(\cos30^\circ-\cos\theta_k)M^2$ 在 $s_k\le M<s_{k+1}$ 上的最大值趋于约 $45.02$。
