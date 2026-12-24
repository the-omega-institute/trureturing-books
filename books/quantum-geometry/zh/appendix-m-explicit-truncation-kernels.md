# 截断显式公式的核：窄核的最优常数与宽核的 $N\log N$ 阶 {#sec-appm-explicit-truncation-kernels}

[§22.4 的两条注记](ch22-s04-critical-line-and-rh.md#rem-ch22-higher-order-bspline-certificate)用冻结的积分显式公式，从前 $K$ 个零点判定 $[2,N]$ 内每个整数是不是素数幂。那里的 B 样条证书在 RH 轨需要 $K\sim\frac{e}{4\pi}N\log^2N$ 个零点。[@prob-ch22-truncated-explicit-remainder-resolution] 问这个数还能压低多少。这里给出三条回答：

1. 核的支撑留在 $[n-1,n+1]$ 内时，首项常数可以从 $\frac{e}{4\pi}$ 降到 $\frac{1}{4\pi}$，并且在下面说明的一类证书里不能再小。
2. 让核的支撑变宽，靠在其余整数处取零来排除邻居，阶降到 $N\log N$，首项常数是 $\frac12$。对在其余整数处为零、$\int_1^\infty x^{-3/2}\lvert\varphi(x)\rvert\,dx\le1$ 的核，上确界乘总质量的证书连第二项 $-\frac12(1+\log2)N$ 也不能改进。
3. $[2,100]$ 上的门槛从 $1305$（RH 轨）与 $1920$（无条件轨）降到 $199$ 与 $213$。再用前几百个零点的位置逐个定界，两条轨道都降到 $154$；对所用的核，$154$ 已是真实门槛。

本页的结论都是**手工推导与区间算术核验（`NUM`，未在本书形式化）**。分析起点与 §22.4 的注记相同：冻结的 [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U)、[`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)、[`actual_complex_pairWeight_hasSum`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum) 与 [`actual_height_gt_ten`](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_height_gt_ten)；RH 轨另用 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)；两条轨道的剩余谱质量上界都用到冻结的显式公式 [`explicitFormula_unconditional`](lean:D5/S3/Weil/Separator/UnconditionalExplicitFormula.explicitFormula_unconditional) 与零点数据 [`nonempty_zeroData`](lean:D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.nonempty_zeroData)。记号沿用该注记：$\log$ 是自然对数，$R(T)$ 是高度 $T$ 以上零点的剩余谱质量，$C(T)=\sqrt{1+T^{-2}}$，半隙记作 $h_0=\frac12\log2$。渐近结论用到 §22.4 注记第 4 条中的 $R(T)\sim\frac{\log T}{\pi T}$ 与零点计数公式，它们来自那里所引的文献，未在本书形式化。

## 光滑显式公式 {#sec-appm-explicit-smooth-formula}

设 $\varphi$ 连续可微，$\varphi'$ 绝对连续，$\varphi''$ 可积，支撑是 $(1,\infty)$ 内的紧集。则

$$
\sum_{m}\frac{\Lambda(m)}{m}\varphi(m)=\int\Bigl(\frac1x-\frac{1}{x^2(x^2-1)}\Bigr)\varphi(x)\,dx-\sum_\rho Z(\rho),\qquad Z(\rho):=\int x^{\rho-2}\varphi(x)\,dx ,
$$

右边对全体非平凡零点按重数求和。推导如下。由 [`U`](lean:D5/S3/Arith/Robin/CompleteMertensPeak.U) 的定义，$\sum_m\frac{\Lambda(m)}{m}(x-m)_+=U(x)+x\log x-(1+\gamma)x$。两边乘 $\varphi''$ 积分。左边两次分部积分给出 $\int(x-m)_+\varphi''(x)\,dx=\varphi(m)$。右边代入冻结的积分显式公式 $U(x)=\sum_\rho\frac{x^\rho}{\rho(1-\rho)}+\log(2\pi)-T(x)$：一次函数与常数对 $\varphi''$ 的积分为零，$\int x\log x\,\varphi''=\int\varphi/x$，$T''(x)=\sum_{m\ge1}x^{-2m-2}=\frac{1}{x^2(x^2-1)}$，$\int x^\rho\varphi''=\rho(\rho-1)\int x^{\rho-2}\varphi$。零点级数与积分可以交换，因为 $\sum_\rho\lvert\rho(1-\rho)\rvert^{-1}$ 收敛，而 $\lvert x^\rho\rvert\le x$ 在支撑上有界。

若 $\varphi$ 在支撑内除 $n$ 以外的素数幂处都为零，左边只剩 $\frac{\Lambda(n)}{n}\varphi(n)$。§22.4 的 $2q$ 阶中心差分是它的特例：差分的 Peano 核是中心 B 样条 $M_{2q}$，对应 $\varphi(x)=c_q^{-1}M_{2q}\bigl(\frac{x-n}{\eta}\bigr)$。

**截断与证书。** 设前 $K$ 个正纵标 $\gamma_1<\dots<\gamma_K$ 的零点都是临界线上的单零点，并且穷尽 $0<\operatorname{Im}\rho\le\gamma_K$。记 $T=\gamma_K$，截断重构为 $\Lambda_K(n):=\frac{n}{\varphi(n)}\bigl[\int(\frac1x-\frac{1}{x^2(x^2-1)})\varphi-\sum_{\lvert\gamma\rvert\le T}Z(\rho)\bigr]$。误差是被截去的零点的贡献。对它们用 $\sum\lvert Z\rvert\le\sup\bigl(\lvert\rho(1-\rho)\rvert\lvert Z\rvert\bigr)\cdot\sum\lvert\rho(1-\rho)\rvert^{-1}$，得到两条界：

$$
\lvert\Lambda(n)-\Lambda_K(n)\rvert\le\frac{n}{\lvert\varphi(n)\rvert}\,\mathsf S(T)\,R(T),\qquad \mathsf S(T):=\sup_{\gamma\ge T}\bigl(\tfrac14+\gamma^2\bigr)\bigl\lvert Z(\tfrac12+i\gamma)\bigr\rvert
$$

是 RH 轨的界；无条件轨把 $\mathsf S(T)$ 换成 $\mathsf S_U(T):=\sup_{\gamma\ge T,\,0<\beta<1}(\gamma^2+\tfrac34)\lvert Z(\beta+i\gamma)\rvert$，再乘 $C(T)$。这里用到 $\lvert\rho(1-\rho)\rvert\le\gamma^2+\frac34$ 与 §22.4 注记中的 $\lvert\rho(1-\rho)\rvert^{-1}<C(T)\operatorname{Re}\bigl((\rho(1-\rho))^{-1}\bigr)$。上确界取遍全部实数 $\gamma\ge T$，因为证书不知道更高的零点在哪里。下面把这种形式的界称为“上确界乘总质量”的证书。

## 窄核：支撑在 $[n-1,n+1]$ 内 {#sec-appm-explicit-narrow-kernels}

**整体差分。** §22.4 注记第 2 条先对各差分节点分别取模再求和，看不见 $x^{i\gamma}$ 在支撑上的振荡。保留相消的做法是把 B 样条放在对数尺度上：取 $\varphi(x)=x^{1/2}W\bigl(\frac{\log x-c}{d}\bigr)$，$W(u)=M_{2q}(qu)$，$c=\frac12\log(n^2-1)$，$d=\frac12\log\frac{n+1}{n-1}$，支撑恰为 $[n-1,n+1]$。记 $\widehat W(z)=\int W(u)e^{izu}\,du$，则 $Z(\beta+i\gamma)=d\,e^{(\beta-\frac12+i\gamma)c}\,\widehat W\bigl((\gamma-i(\beta-\tfrac12))d\bigr)$，而 $\widehat W(z)=\frac1q\bigl(\frac{\sin(z/2q)}{z/2q}\bigr)^{2q}$。逐项取模相当于把 $\lvert\sin\theta\rvert^{2q}$ 换成 $1$。记 $m(\Theta)=\sup_{\theta\ge\Theta}\lvert\sin\theta/\theta\rvert$、$F(\Theta)=-\log m(\Theta)/\Theta$。取 $\Theta=\frac{Td}{2q}$，证书的指数因子是 $m(\Theta)^{2q}=e^{-F(\Theta)Td}$。$F$ 的上确界 $F^\ast\approx0.5979$ 在 $\Theta^\ast\approx2.55$ 处取到（数值扫描），那里 $\sin\Theta/\Theta$ 降到第一个旁瓣的峰值。于是 $T=\bigl(\frac{1}{2F^\ast}+o(1)\bigr)N\log N$ 已经足够，零点数是 $\bigl(\frac{1}{4\pi F^\ast}+o(1)\bigr)N\log^2N$，$\frac{1}{4\pi F^\ast}\approx0.133$；无条件轨是 $\frac{1}{2\pi F^\ast}\approx0.266$。反过来，RH 轨上这族证书对每个 $q\ge1$ 与每个 $T>0$ 都不小于 $3n^{1/2}d^{-1}R(T)e^{-F^\ast Td}$。因为 $W\le1$，证书值不小于 $n^{1/2}d\,R(T)\sup_{\gamma\ge T}\gamma^2\lvert\widehat W(\gamma d)\rvert$。若 $q<(Td)^2/12$，取 $\lvert\sin\theta/\theta\rvert$ 在 $[\Theta,\infty)$ 上的最大点，这个上确界不小于 $T^2q^{-1}e^{-F(\Theta)Td}\ge12d^{-2}e^{-F^\ast Td}$。若 $q\ge(Td)^2/12$，取 $\theta=\sqrt{3/q}\ge\Theta$，由 $\sin\theta/\theta\ge1-\theta^2/6$ 得 $\lvert\sin\theta/\theta\rvert^{2q}\ge\frac14$，上确界不小于 $3d^{-2}$。在节点 $N$ 处要这个下界小于 $h_0$，必须有 $T\ge\bigl(\frac{1}{2F^\ast}-o(1)\bigr)N\log N$。无条件轨的证书值不小于 RH 轨下界的 $(n^2-1)^{1/4}$ 倍，对应 $\frac{1}{F^\ast}$。所以用 B 样条核时这两个常数不能再小。§22.4 的等距差分算子在有限区间上给出相同的门槛（见下表）；它的渐近速率相同这一点只核到阶：在 $\gamma\asymp N\log N$、$q\asymp\log N$ 时两种节点的相位只差 $O(\log N/N)$。

**Kaiser–Bessel 窗。** 仍取对数尺度，窗换成 $W_\alpha(u)=(1-u^2)\,I_2\bigl(\alpha\sqrt{1-u^2}\bigr)/I_2(\alpha)$（$\lvert u\rvert\le1$，$I_2$ 是修正贝塞尔函数）。它在端点处二阶为零，满足上面的正则性条件。它的变换是初等函数：

$$
\widehat W_\alpha(z)=\frac{2\alpha^2}{I_2(\alpha)}\,\mathcal G(\alpha^2-z^2),\qquad \mathcal G(s)=\frac{(1+3/s)\sinh\sqrt s-3\cosh\sqrt s/\sqrt s}{s\sqrt s}=\sum_{k\ge0}\frac{(s/2)^k}{k!\,(2k+5)!!}.
$$

证明：把 $\mathbb R^7$ 中单位球面上的点写成 $(u,\sqrt{1-u^2}\,\omega)$，$\omega\in S^5$，面测度是 $(1-u^2)^2\,du\,d\omega$；对 $\omega$ 积分给出 $I_2$ 与一个因子 $(1-u^2)^{-1}$，对整个球面积分给出 $I_{5/2}$，后者是初等函数。实轴上 $\xi>\alpha$ 时记 $y=\sqrt{\xi^2-\alpha^2}$，有 $\lvert\widehat W_\alpha(\xi)\rvert\le\frac{2\alpha^2}{I_2(\alpha)}\min\bigl(\frac{1}{15},\frac{1+3/y+3/y^2}{y^3}\bigr)$。振幅 $\frac{2\alpha^2}{I_2(\alpha)}$ 是 $\alpha^{5/2}e^{-\alpha}$ 的量级，所以取 $\alpha=Td-y_0$（$y_0$ 固定）时，整段 $\gamma\ge T$ 都被压在 $e^{-Td}$ 以下，而 B 样条只能到 $e^{-F^\ast Td}$。RH 轨的证书值不超过 $C\,N^{1/2}(\log N)^{9/2}e^{-Td}$，于是 $T=(\frac12+o(1))N\log N$、$K=(\frac{1}{4\pi}+o(1))N\log^2N$ 足够；无条件轨的前因子多一个 $N^{1/2}$，对应 $\frac{1}{2\pi}$。

**这两个常数在窄核里最优。** 设 $\varphi$ 满足上面的正则性条件，支撑在 $[A,B]\subset(1,\infty)$ 内，$d:=\frac12\log(B/A)$，$n\in[A,B]$，$\varphi(n)\ne0$。则对每个 $T>0$，

$$
\mathsf S(T)\ge\frac{2\pi\,n^{-1/2}\lvert\varphi(n)\rvert}{D_d(T)},\qquad \mathsf S_U(T)\ge\frac{2\pi\,\lvert\varphi(n)\rvert}{D_d(T)},\qquad D_d(T):=\frac{e^{dT}\sqrt{2\pi T/d}}{\frac14+T^2}+\frac2T .
$$

证明分两步。第一步是一条 Phragmén–Lindelöf 型的引理：若整函数 $H$ 满足 $\lvert H(z)\rvert\le M_1e^{d\lvert\operatorname{Im}z\rvert}$，并且在实轴上 $\lvert x\rvert\ge T$ 处 $\lvert H(x)\rvert\le m$，则 $\lvert x\rvert<T$ 时 $\lvert H(x)\rvert\le m\,e^{d\sqrt{T^2-x^2}}$。记 $\Omega=\mathbb C\setminus\bigl((-\infty,-T]\cup[T,\infty)\bigr)$，$h=\operatorname{Re}\sqrt{T^2-z^2}$（主支）。$h$ 在 $\Omega$ 上调和、非负，并且 $h\ge\lvert\operatorname{Im}z\rvert$：设 $z=x+iy$、$a=T^2-x^2$，则 $h^2=\frac12\bigl[(a+y^2)+\sqrt{(a+y^2)^2+4x^2y^2}\bigr]$，而 $h^2\ge y^2$ 化为 $4y^2T^2\ge0$。所以 $u=\log\lvert H\rvert-dh-\log m$ 在 $\Omega$ 上次调和，有上界 $\log(M_1/m)$，在两条射线上的上极限不超过 $0$。再取 $\zeta=\sqrt{(T+z)/(T-z)}$（主支，把 $\Omega$ 映到右半平面）与 $w=\log\bigl((1+\sqrt2)^2\lvert\zeta+1\rvert^2\lvert T-z\rvert/(2T)\bigr)$。因为 $\zeta^2+1=\frac{2T}{T-z}$ 而 $\lvert\zeta\pm i\rvert\le(1+\sqrt2)\lvert\zeta+1\rvert$，$w$ 在 $\Omega$ 上调和、非负，$z\to\infty$ 时趋于 $+\infty$。对每个 $\varepsilon>0$，$u-\varepsilon w$ 在无穷远处趋于 $-\infty$，由极大值原理 $u\le\varepsilon w$；令 $\varepsilon\to0$ 得 $u\le0$，在 $(-T,T)$ 上这就是引理。第二步：$\psi(v)=e^{-v/2}\varphi(e^v)$ 的支撑长 $2d$，中点记作 $c$，$\widehat\psi(\gamma)=\int\psi(v)e^{i\gamma v}\,dv=Z(\frac12+i\gamma)$。对 $H(z)=e^{-izc}\widehat\psi(z)$ 用引理，$m=\mathsf S(T)/(\frac14+T^2)$，再用 $\sqrt{T^2-x^2}\le T-\frac{x^2}{2T}$，得 $\int_{-T}^{T}\lvert\widehat\psi\rvert\le\frac{\mathsf S(T)}{\frac14+T^2}e^{dT}\sqrt{2\pi T/d}$；另一段 $\int_{\lvert x\rvert\ge T}\lvert\widehat\psi\rvert\le2\mathsf S(T)/T$。Fourier 反演给出 $2\pi\lvert\psi(\log n)\rvert\le\int\lvert\widehat\psi\rvert$，而 $\psi(\log n)=n^{-1/2}\varphi(n)$。无条件轨对 $\psi_\beta(v)=e^{(\beta-1)v}\varphi(e^v)$ 重复同一论证并令 $\beta\to1$。

支撑在 $[n-1,n+1]$ 内时 $d\sim\frac1n$。在节点 $N$ 处，RH 轨的任何上确界乘总质量的证书都不小于 $2\pi\sqrt N\,R(T)/D_d(T)=(1+o(1))\sqrt{2/\pi}\,\sqrt T\log T\,e^{-T/N}$，要它小于 $h_0$ 必须有 $T\ge(\frac12-o(1))N\log N$，即 $K\ge(\frac{1}{4\pi}-o(1))N\log^2N$；无条件轨同理得 $\frac{1}{2\pi}$。Kaiser–Bessel 窗达到这两个常数。这条下界不覆盖利用更高零点位置的证书。

## 宽核：在其余整数处取零 {#sec-appm-explicit-wide-kernel}

窄核只看节点两侧各一个单位，要分辨 $n$ 与 $n\pm1$，频率必须高到 $N\log N$。光滑显式公式只要求核在其余素数幂处为零，所以可以让核看得更宽、在其余整数处取零。零点 $\gamma$ 在 $x\approx n$ 附近的局部频率是 $\gamma/n$，而在除 $n$ 外的全部整数处为零的核，频谱集中在 $\pi$ 附近，所以需要的高度是 $\pi N$ 的量级。

**核与尾项界。** 对节点 $n\ge2$ 取参数 $\sigma>0$ 与断点 $1<a<n_l<n<n_r<b$，令

$$
Q(z)=\Bigl(\frac zn\Bigr)^2e^{-(z-n)^2/(2\sigma^2)}\,\frac{\sin\pi(z-n)}{\pi(z-n)},\qquad \varphi=\chi Q ,
$$

其中 $\chi$ 在 $[n_l,n_r]$ 上为 $1$，在 $(a,b)$ 外为 $0$，在两段过渡区间上是五次多项式 $10u^3-15u^4+6u^5$ 的平移伸缩，二阶连续可微。$\varphi(n)=1$，$\varphi$ 在其余整数处为零。对零点 $\rho=\beta+i\gamma$（$\gamma>0$）与任意 $0<\theta<\pi/4$，

$$
\lvert\rho(1-\rho)\rvert\,\lvert Z(\rho)\rvert\le W(\gamma)\,e^{-\gamma\theta}A(\theta)+\varepsilon_E,\qquad A(\theta)=\frac{e^{E_{\max}}\,r_0^{\,b}}{n^2}\min\Bigl(1,\frac{1}{\pi n\sin\theta}\Bigr)\Bigl(\sqrt{\pi/\alpha}+\frac{1}{\alpha r_0}\Bigr),
$$

其中 $\alpha=\frac{\cos2\theta}{2\sigma^2}$，$r_0=\frac{n\cos\theta+\pi\sigma^2\sin\theta}{\cos2\theta}$，$E_{\max}=\alpha r_0^2-\frac{n^2}{2\sigma^2}$，$\varepsilon_E=\int_0^\infty w(x)\,\lvert((1-\chi)Q)''(x)\rvert\,dx$。RH 轨取 $W=\frac14+\gamma^2$、$r_0^{\,b}=r_0^{1/2}$、$w=x^{1/2}$；无条件轨取 $W=\gamma^2+\frac34$、$r_0^{\,b}=\max(1,r_0)$、$w=\max(1,x)$。

证明。在 $(0,\infty)$ 上 $\varphi=Q-(1-\chi)Q$，所以 $Z=M-E$，$M=\int_0^\infty x^{\rho-2}Q$，$E=\int_0^\infty x^{\rho-2}(1-\chi)Q$。$x\to0$ 时 $Q=O(x^3)$，两个积分都绝对收敛。对 $E$ 分部积分两次，边界项为零，得 $\rho(\rho-1)E=\int_0^\infty x^\rho((1-\chi)Q)''$，所以 $\lvert\rho(1-\rho)\rvert\lvert E\rvert\le\varepsilon_E$。对 $M$，被积函数在扇形 $0\le\arg z\le\theta$ 内解析，大圆弧上高斯因子压过 $\lvert\sin\pi(z-n)\rvert\le e^{\pi\lvert z\rvert}$，所以积分路径可以转到射线 $z=re^{i\theta}$。在射线上 $\lvert z^{\rho-2}(z/n)^2\rvert=r^\beta e^{-\gamma\theta}/n^2$，高斯因子的模是 $\exp\bigl(-(r^2\cos2\theta-2nr\cos\theta+n^2)/(2\sigma^2)\bigr)$。记 $w_0=re^{i\theta}-n$：由 $\frac{\sin\pi w_0}{\pi w_0}=\int_0^1\cos(\pi tw_0)\,dt$ 与 $\lvert w_0\rvert\ge n\sin\theta$，最后一个因子的模不超过 $e^{\pi r\sin\theta}\min\bigl(1,\frac{1}{\pi n\sin\theta}\bigr)$。指数合起来是 $-\alpha(r-r_0)^2+E_{\max}$。再用 $r^\beta\le r_0^\beta(1+\lvert r-r_0\rvert/r_0)$ 与 $\int_{\mathbb R}(1+\lvert t\rvert/r_0)e^{-\alpha t^2}\,dt=\sqrt{\pi/\alpha}+\frac{1}{\alpha r_0}$，得 $\lvert M\rvert\le e^{-\gamma\theta}A(\theta)$。围道旋转一次处理了 $x^{i\gamma}$ 的全部非线性相位，不需要把相位线性化。

**阶与首项常数。** 取 $\sigma^2=n/\pi$。这时 $r_0=\frac{n}{\cos\theta-\sin\theta}$，$\alpha=\frac{\pi\cos2\theta}{2n}$，$E_{\max}=\frac{\pi n\tan\theta}{1-\tan\theta}=\pi n(\theta+\theta^2+O(\theta^3))$，指数是 $-(\gamma-\pi n)\theta+\pi n\theta^2+O(n\theta^3)$：高度超过 $\pi n$ 的部分才有衰减。记 $\lambda=\log N$，

$$
g_N:=\sqrt{2\pi N(\lambda+\log\lambda+c)}\quad\text{（RH 轨，}c>2\log\tfrac{2}{\sqrt\pi\,h_0}\approx2.361\text{）},\qquad g_N:=\sqrt{4\pi N(\lambda+\tfrac12\log\lambda+c)}\quad\text{（无条件轨，}c>\log\tfrac{\sqrt2}{\sqrt\pi\,h_0}\approx0.834\text{）}.
$$

则存在 $N_0$（显式值见本节末），使 $N\ge N_0$ 且 $T\ge\pi N+g_N$ 时，上面的证书对全部 $n\in[2,N]$ 小于 $h_0$。所需零点数因而是

$$
K=\tfrac12N\log N-\tfrac12(1+\log2)N+O\bigl(\sqrt N\log^{3/2}N\bigr),
$$

两条轨道的首项相同。主项的计算如下。对节点 $n\ge46\lambda$ 取同一个 $\theta_0=\frac{g_N}{2\pi N}$，截断从 $n\pm2\sigma\sqrt\lambda$ 开始、过渡宽 $\sigma$。前因子 $A(\theta_0)e^{-E_{\max}}$ 是 $(1+o(1))\frac{\sqrt2}{\pi n^2\theta_0}$，右端点 $n=N$ 支配其余节点，RH 轨的证书值不超过

$$
(1+o(1))\,\frac{2\sqrt2}{\pi}\cdot\frac{T\log T}{g_N}\,e^{-g_N^2/(4\pi N)}=(1+o(1))\,\frac{2}{\sqrt\pi}\,e^{-c/2},
$$

$c>2.361$ 时它小于 $h_0$。无条件轨多一个因子 $\sqrt{r_0}\sim\sqrt N$，由 $g_N$ 里加倍的指数抵消。节点 $n<46\lambda$ 取 $\sigma=\frac{n-1}{2(2\sqrt\lambda+1)}$ 与 $\theta=\frac{1}{10}$，贡献不超过 $e^{-\pi N/10+O(\lambda^2)}$。截断项 $\varepsilon_E$ 带因子 $e^{-2\lambda}=N^{-2}$。用冻结的零点计数界，$N_0$ 可以写成显式的数。[`zetaZeroConfig_large_count_explicit`](lean:D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit) 给出：对 $\lvert t\rvert\ge4$，满足 $t<\operatorname{Im}\rho\le t+1$ 的非平凡零点按重数计不超过 $128\log(\lvert t\rvert+3)$ 个。把 $\lvert\operatorname{Im}\rho\rvert>T$ 切成长 $1$ 的窗口，并用 $\operatorname{Re}\frac1{\rho(1-\rho)}\le(\operatorname{Im}\rho)^{-2}$，对 $T\ge4$ 得到（手工推导，不用 RH）

$$
R(T)\le256\Bigl[\frac{\log(T+4)}{T}+\frac{\log(T+4)}{T^2}+\frac14\log\Bigl(1+\frac4T\Bigr)\Bigr].
$$

由此（`NUM`），RH 轨取 $c=16,17,18,20,24$ 时 $N_0=94278,39498,30947,26161,24392$；无条件轨取 $c=8,9,10,12,16$ 时 $N_0=204483941,53650428,38339836,33065467,32345971$。做法是把 $[2,N]$ 全部节点的证书值放大成 $\lambda$ 的显式函数 $\Phi(\lambda)$，计数定理只用来给剩余谱质量 $R(T)$ 定上界；在 $[\lambda_0,60]$ 上把 $\lambda$ 切成长 $\frac1{500}$ 的区间，用球算术求包络；$\lambda\ge60$ 一段用逐项单调的强函数在 $\lambda=60$ 处的值。上面的质量上界比 $R(T)\sim\frac{\log T}{\pi T}$ 大约 $256\pi\approx804$ 倍，所以这些强函数比上面的渐近估计松得多，在 RH 轨 $c\ge15.76$、无条件轨 $c\ge7.54$ 时才小于 $h_0$，上面列出的 $c$ 都在这一范围内。$c$ 只进入 $g_N$，不改变所需零点数的前两项。$c\ge12$ 时无条件轨的 $N_0$ 几乎不再随 $c$ 下降：$\lambda_0$ 处 $\Phi$ 几乎全来自节点 $n\ge46\lambda$ 的截断项 $\varepsilon_E$，它只通过 $T$ 依赖 $c$。$N_0$ 只是这一放大的门槛，不是最小值；用这条计数界时，$1000<N<N_0$ 既不在下面的有限门槛内，也不在这里的结论内。两条轨道上都可以换一条好得多的质量上界，见下面两段。

**RH 轨的剩余质量上界。** RH 轨可以不用零点计数，直接从冻结的显式公式给 $R(T)$ 定上界（手工推导，用冻结的 RH）。取 $a=\frac{69}{200}$，$\beta(z)=\prod_{j\ge1}\frac{\sin(az/2^j)}{az/2^j}$，$K=\beta^2$，$\varepsilon_\delta=\frac{\int_{\mathbb R}K}{\int_{-\delta}^{\delta}K}-1$。对 $\delta\in\{20,25,30,35,40,50,60,80,100,150\}$ 与 $T\ge\delta+500$，

$$
R(T)\le(1+\varepsilon_\delta)\,(1+2\times10^{-6})\,\frac{\log\frac{T-\delta}{2\pi}+1}{\pi(T-\delta)},
$$

其中 $\varepsilon_{20}<4.31\times10^{-3}$，$\varepsilon_{30}<1.77\times10^{-4}$，$\varepsilon_{50}<8.61\times10^{-6}$，$\varepsilon_{100}<3.81\times10^{-8}$，$\varepsilon_{150}<3.25\times10^{-10}$（`NUM`）。取 $\delta=30$：$T\ge530$ 时 $R(T)\le1.0002\,\frac{\log\frac{T}{2\pi}+1}{\pi(T-30)}$。证明的骨架如下。$\beta$ 是方盒 $\frac{2^j}{2a}1_{[-a/2^j,a/2^j]}$（$j\ge1$）的无穷卷积 $b$ 的 Fourier 变换；$b$ 光滑、非负、支撑在 $[-a,a]$ 内，所以 $K$ 是 $b*b$ 的 Fourier 变换，在实轴上非负。记 $w(r)=(\frac14+r^2)^{-1}$，$t_k=1024^kT$，$w_k$ 是 $w$ 在 $t_k-\delta\le\lvert r\rvert\le t_{k+1}+\delta$ 上的截段，$m_\delta=\int_{-\delta}^{\delta}K$。以 $(w_k*K)/m_\delta$ 为 Fourier 变换的试验函数支撑在 $[-2a,2a]$ 内，$2a=0.69<\log2$，所以冻结显式公式里的素数项为零。RH 使每个 $\gamma$ 是实数，零点一侧每项非负；$w$ 在 $\lvert r\rvert>\frac{1}{2\sqrt3}$ 上是凸函数，所以在 $t_k\le\lvert r\rvert\le t_{k+1}$ 上这个变换不小于 $w$。把各窗口相加，$R(T)$ 不超过各窗口的极点项与阿基米德项之和。阿基米德项用从高斯积分推出的 $\operatorname{Re}\psi(\frac14+\frac{ir}{2})-\log\pi\le\frac12\log(r^2+\frac14)-\log2\pi+\frac{1}{6(r^2+1/4)}$ 放大，主项是 $1+\varepsilon_\delta$ 乘上式的分式；双伽马界的低阶项、极点项、核的尾部与窗口重叠合计不超过主项的 $2\times10^{-6}$ 倍（`NUM`）。取上面 $\delta$ 中最好的一个，这条界与 $\frac{\log\frac T{2\pi}+1}{\pi T}$（它与 $\frac{\log T}{\pi T}$ 渐近相等）之比在 $T=1000$、$5000$、$10^5$ 时分别小于 $1.022$、$1.006$、$1.0005$；上面的计数界在 $T=5000$ 时约是这个分式的 $997$ 倍（`NUM`）。用它代替计数界，其余步骤不变，RH 轨取 $c=2.38,3,4,6,8,16,24$ 时 $N_0=113551,5873,2456,1710,1547,1449,1437$（`NUM`）；$\lambda\ge60$ 一段的强函数在 $c\ge2.38$ 时已小于 $h_0$，接近渐近门槛 $2.361$。$c\ge8$ 时 $\lambda_0$ 处 $\Phi$ 主要来自节点 $n<46\lambda$ 的截断项 $\varepsilon_E$，它只通过 $T$ 依赖 $c$，所以 $c$ 从 $8$ 增到 $24$ 时 $N_0$ 只从 $1547$ 降到 $1437$。下面逐零点证书表中 $[2,1546]$ 一行与 $c=8$ 的 $N_0=1547$ 相接。所以在 RH 轨上，每个 $N\ge2$ 都有显式的零点数（`NUM`）：$N\le1546$ 时任何 $K\ge4484$ 都使 $[2,N]$ 的全部节点通过，$N\ge1547$ 时只要 $\gamma_K\ge\pi N+g_N$（$c=8$）。无条件轨见下一段。[RH 轨剩余质量上界的证明说明](https://github.com/the-omega-institute/trureturing-experiments/blob/64a6f30c7aa50f6136f5d4d1ba56e46b82adbe9b/experiments/quantum-geometry/replay/guinand-weil-mass-bound-under-rh.md)

**无条件的剩余质量上界。** 不用 RH，冻结的显式公式也给出同样接近真实密度的上界（手工推导，不用 RH）。记号同上一段。对 $T\ge530$，

$$
R(T)\le1.0006\,\frac{\log\frac{T}{2\pi}+1}{\pi(T-30)},
$$

对 $T\ge520$，$R(T)\le1.0031\,\frac{\log\frac T{2\pi}+1}{\pi(T-20)}$（常数 `NUM`）。取 $\delta\in\{20,25,30,35,40,50,60,80,100,150\}$ 中最好的一个，这条界与 $\frac{\log\frac T{2\pi}+1}{\pi T}$ 之比在 $T=1000$、$5000$、$10^5$ 时分别小于 $1.020$、$1.0053$、$1.0004$（`NUM`），在这三点都略小于上一段用 RH 的界。证明的骨架如下。窗口改为互不重叠的 $s_0\,1024^k\le\lvert r\rvert<s_0\,1024^{k+1}$（$s_0=T-\delta\ge500$），每个窗口的试验函数与上一段相同，素数项仍为零。各窗口相加后，零点一侧是 $H(\gamma)=\frac{1}{m_{400}}\int_{\lvert r\rvert\ge s_0}w(r)\operatorname{Re}K(\gamma-r)\,dr$ 在全部零点处按重数的和，$m_{400}=\int_{-400}^{400}K$。不用 RH 时 $\gamma=t+i\eta$ 只满足 $\lvert\eta\rvert<\frac12$。对整条实轴的积分可以把积分线移到 $\operatorname{Im}r=\eta$，得到 $\operatorname{Re}w(\cdot+i\eta)$ 与 $K$ 的卷积；$\operatorname{Re}w(\sigma+i\eta)$ 在 $\lvert\sigma\rvert\ge10$ 上是凸函数，由 Jensen 不等式，$\lvert t\rvert\ge410$ 时这个卷积不小于 $m_{400}\operatorname{Re}\frac{1}{\rho(1-\rho)}$。截掉的 $\lvert r\rvert<s_0$ 一段用 $\operatorname{Re}K$ 在带形 $\lvert\operatorname{Im}z\rvert\le\frac12$ 上的正部定界：$\lvert t\rvert>T$ 的零点至少贡献 $(1-\tau)\operatorname{Re}\frac{1}{\rho(1-\rho)}$，$\delta=20$ 时 $\tau<2.7\times10^{-3}$，$\delta=30$ 时 $\tau<1.2\times10^{-4}$；$s_0\le\lvert t\rvert\le T$ 的零点贡献非负。$\lvert t\rvert<s_0$ 的零点可能贡献负值：$\operatorname{Re}K$ 在带形上的负部只出现在 $\lvert x\rvert>17.6$ 处，积分小于 $2\times10^{-4}$，再用上面的单位窗计数界求和，合计不超过主项的 $4.4\times10^{-4}$ 倍。右边的极点项与阿基米德项与上一段相同。$\operatorname{Re}K$ 是调和函数，它在小矩形上的极值在边界取到；正部与负部的积分由覆盖这些边界的球算术给出，范围是 $[0,400]\times[-\frac12,\frac12]$，其外用核的包络（`NUM`）。这条界不用 RH，在 RH 轨上同样成立。用它代替计数界，其余步骤不变，无条件轨取 $c=1.5,2,3,4,6,8,16$ 时 $N_0=16318,8674,6223,5665,5389,5346,5303$（`NUM`）；$\lambda\ge60$ 一段的强函数在 $c=0.85$ 处已小于 $h_0$，接近渐近门槛 $0.834$。$c\ge6$ 时 $\lambda_0$ 处 $\Phi$ 主要来自节点 $n<46\lambda$ 的截断项 $\varepsilon_E$，所以 $c$ 从 $6$ 增到 $16$ 时 $N_0$ 只从 $5389$ 降到 $5303$。下面逐零点证书表中 $[2,5302]$ 一行与 $c=16$ 的 $N_0=5303$ 相接。所以在无条件轨上，每个 $N\ge2$ 也都有显式的零点数（`NUM`）：$N\le5302$ 时任何 $K\ge18518$ 都使 $[2,N]$ 的全部节点通过，$N\ge5303$ 时只要 $\gamma_K\ge\pi N+g_N$（$c=16$）。[无条件剩余质量上界的证明说明](https://github.com/the-omega-institute/trureturing-experiments/blob/02281e914dca5efb9b3be463aa17b38af1cc5637/experiments/quantum-geometry/replay/guinand-weil-mass-bound-unconditional.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/02281e914dca5efb9b3be463aa17b38af1cc5637/experiments/quantum-geometry/replay/guinand-weil-mass-bound-unconditional.py)

**宽核的下界。** 核在其余整数处为零时，上确界乘总质量的证书仍然要用到高度接近 $\pi N$ 的零点（手工推导）。设 $\varphi$ 满足上面的正则性条件，$\varphi(n)=1$，在 $n$ 以外的整数处为零，并且 $\int_1^\infty x^{-3/2}\lvert\varphi(x)\rvert\,dx\le1$。则对 $0<\varepsilon<\pi$ 与 $0<T\le(\pi-\varepsilon)n$，

$$
\mathsf S(T)\ge\frac{\pi}{\sqrt2}\cdot\frac Tn\cdot\frac{1-\frac{4P}{\varepsilon}e^{-\varepsilon^2n/(4\pi)}}{1+3e^{-2\pi n}},\qquad P=1.924\,n+1.373\sqrt n+\frac{5.18}{\varepsilon}.
$$

证明的骨架如下。Fourier 反演给出 $\varphi(k)=\frac1{2\pi}\int\widehat\psi(\gamma)k^{1/2-i\gamma}\,d\gamma$，对每个整数 $k\ge1$ 成立。乘系数 $c_k=(-1)^{k-n}e^{-\pi(k-n)^2/(2n)}$ 求和，左边只剩 $c_n=1$，于是 $2\pi=\int\widehat\psi\,\ell$，$\ell(\gamma)=\sum_kc_kk^{1/2-i\gamma}$。泊松求和再把积分路径转到射线 $\arg z=\pm\frac{\pi n-\gamma}{2\pi n}$，得 $\lvert\ell(\gamma)\rvert\le2P\,e^{-(\pi n-\gamma)^2/(4\pi n)}$；又处处 $\lvert\ell\rvert\le\sqrt2\,n(1+3e^{-2\pi n})$。所以 $\lvert\gamma\rvert<T$ 的一段至多贡献 $\frac{8\pi P}{\varepsilon}e^{-\varepsilon^2n/(4\pi)}$，其余部分由 $\mathsf S(T)$ 控制。本页的宽核满足质量条件。门槛表所用的核取 $\sigma\le1.2\sqrt{n/\pi}$，支撑在 $(1,2n)$ 内，所以 $\int x^{-3/2}\lvert\varphi\rvert\le\sqrt{2\pi}\,\sigma\sqrt{2n}/n^2\le2.4/n$，$n\ge3$ 时不超过 $1$；$n=2$ 时截断窗口缩到 $(1,3)$ 之内，$\sigma\le0.245$，这个积分不超过 $0.27$。求 $N_0$ 所用的核支撑也在 $(1,2n)$ 内：$n\ge46\lambda$ 时 $\sigma=\sqrt{n/\pi}$，积分不超过 $2/n$；$n<46\lambda$ 时 $\sigma<n/(4\sqrt\lambda+2)$，积分小于 $\sqrt{\pi/n}/(2\sqrt\lambda+1)<1$。

证书值不小于 $n\,\mathsf S(T)R(T)$。前 $600$ 个零点给出 $\min_{K\le600}\gamma_KR(\gamma_K)=\gamma_1R(\gamma_1)=0.51158\ldots$，由此节点 $100$ 处证书通过要求 $\gamma_K>219.159$，即 $K\ge91$。在前 $3200$ 个零点上这个最小值仍在 $K=1$ 取到，由此节点 $1000$ 处 $K\ge2247$（`NUM`）。取 $\varepsilon=\sqrt{8\pi\log N/N}$：当 $100\le N\le1344$ 时，$\pi N-\sqrt{8\pi N\log N}<\gamma_{3200}\approx3731.08$，节点 $N$ 处证书通过要求 $\gamma_K>\pi N-\sqrt{8\pi N\log N}$（`NUM`）。只用 $R(T)\sim\frac{\log T}{\pi T}$ 与零点计数公式，也有渐近形式：使证书对一切 $K\ge K_0$ 都通过的最小 $K_0$ 满足 $K_0\ge\frac12N\log N-\frac12(1+\log2)N-O(\sqrt N\log^{3/2}N)$。所以上面的零点数在这类证书里连第二项也不能改进。$[2,100]$ 上这类证书的最小门槛没有算出：下界是 $91$，宽核证书是 $199$。

## 有限门槛 {#sec-appm-explicit-thresholds}

下表列出让 $[2,N]$ 的全部整数节点同时满足“证书值小于 $h_0$”的零点数 $K$。

| 区间与轨道 | B 样条，逐项取模（§22.4） | B 样条，整体差分 | Kaiser–Bessel 窗 | 窄核的下界 | 宽核 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $[2,10]$，RH | $42$ | $26$ | $18$ | $6$ | $13$ |
| $[2,10]$，无条件 | $60$ | $44$ | $24$ | $11$ | $15$ |
| $[2,100]$，RH | $1305$ | $926$ | $582$ | $321$ | $199$ |
| $[2,100]$，无条件 | $1920$ | $1348$ | $825$ | $512$ | $213$ |
| $[2,1000]$，RH | | | | $7122$ | $2880$ |
| $[2,1000]$，无条件 | | | | $>9000$ | $2954$ |

表怎么读：第二列是 §22.4 的门槛。第三、四、六列是区间算术证书在所列 $K$ 处通过的值；参数（样条阶数、$\alpha$、$\sigma$ 与截断宽度）只在小范围内挑选，所以它们是够用的值，不是各自一类里的最小值。第三列用 §22.4 的等距差分算子；对数尺度的 B 样条给出 $26$、$43$、$926$、$1348$。第五列是下界：在节点 $N$ 处，支撑在 $[N-1,N+1]$ 内的任何核，其上确界乘总质量的证书在零点数小于该值时都不可能通过；$[2,1000]$ 无条件轨只算到 $9000$ 个零点，到那里仍不可能通过。宽核在 $[2,100]$ 与 $[2,1000]$ 上低于这条下界，降阶必须放宽支撑。空格表示没有计算。[窄核的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/quantum-geometry/replay/explicit-truncation-narrow-kernel-certificate.py) · [宽核与下界的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/quantum-geometry/replay/explicit-truncation-wide-kernel-certificate.py)

[@prob-ch22-truncated-explicit-remainder-resolution] 还问 $K=10$ 附近能否分开 $[2,10]$ 里的 $6,8,9,10$。宽核证书逐节点的门槛如下。

| 节点 $n$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| RH 轨 | $4$ | $4$ | $5$ | $6$ | $7$ | $9$ | $10$ | $12$ | $13$ |
| 无条件轨 | $5$ | $5$ | $6$ | $7$ | $9$ | $10$ | $12$ | $13$ | $15$ |
| 逐零点，RH 轨 | $1$ | $1$ | $1$ | $1$ | $2$ | $3$ | $4$ | $5$ | $5$ |
| 逐零点，无条件轨 | $1$ | $1$ | $1$ | $1$ | $2$ | $3$ | $4$ | $5$ | $5$ |

表怎么读：前两行每格是该节点的证书值首次小于 $h_0$ 的零点数；证书值随 $K$ 单调不增，所以更大的 $K$ 也通过。$K=10$ 时 RH 轨已经判定 $2$ 到 $8$ 的全部节点，其中 $6$ 不是素数幂；$9$ 与 $10$ 分别要 $12$ 与 $13$ 个零点。后两行来自下面的逐零点证书，与前两行不同源：它另用前 $200$ 个零点的位置，只用八组核参数；每格是使该节点对一切 $K\ge K_0$ 都通过的最小 $K_0$，$K_0-1$ 处八组参数都不通过。按这两行，$K=5$ 时两条轨道都判定了 $[2,10]$ 的全部节点。

证书比真实误差保守。用同一族核（$\sigma^2=n/\pi$，截断从 $n\pm4\sigma$ 开始、过渡宽 $1.5\sigma$；$n\le11$ 时把 $\sigma$ 缩小，使支撑留在 $(1,\infty)$ 内）直接求积，$[2,100]$ 的 $99$ 个节点上截断误差的最大值在 $K=100$ 时是 $1.86$，$K=150$ 时是 $0.41$，$K=153$ 时是 $0.372$，$K=154$ 时是 $0.331$，$K=199$ 时是 $1.5\times10^{-4}$。高度 $\pi N\approx314$ 对应第 $147$ 个零点附近：误差在越过这个高度之后才掉下来，从第 $154$ 个零点起低于 $h_0$。这组数是浮点求积的结果，不是证书；下面的逐零点证书在区间算术里确认，对它所用的八组核，分界同样在 $K=153$ 与 $154$ 之间。

**逐零点证书。** 上确界乘总质量的证书对全部更高的 $\gamma$ 取上确界。若再用前 $K'$ 个零点的位置，可以把 $K<j\le K'$ 的零点逐个定界。这里假设前 $K'$ 个零点是临界线上的单零点并且无遗漏，与上面对前 $K$ 个零点的假设相同。于是两条轨道都可以对这些零点用 RH 轨的尾项界，$A$ 与 $\varepsilon_E$ 都取 RH 轨的形式：$\lvert Z_j\rvert\le b_j:=e^{-\gamma_j\theta_j}A(\theta_j)+\varepsilon_E/(\frac14+\gamma_j^2)$。由此（手工推导）

$$
\lvert\Lambda(n)-\Lambda_K(n)\rvert\le n\bigl[D(K)+\tau(K')\bigr],
$$

其中 $n\,\tau(K')$ 是上面的证书在 $T=\gamma_{K'}$ 处的值，$D(K)$ 取三者之一：$2\sum_{K<j\le K'}\lvert Z_j\rvert$（逐个取模）、$2\sum_{K<j\le K'}\lvert\operatorname{Re}Z_j\rvert$（只取实部）或 $\bigl\lvert\sum_{K<j\le K'}2\operatorname{Re}Z_j\bigr\rvert$（精确部分和）。$Z_j=Z(\frac12+i\gamma_j)$ 由球算术求积给出；$2nb_j\le10^{-7}$ 的零点不求积，直接用 $b_j$ 放大。$K\ge K'$ 时沿用上面的证书。

| 区间 | 定界方式 | RH 轨 | 无条件轨 | $K'$ |
| :--- | :--- | ---: | ---: | ---: |
| $[2,10]$ | 逐个取模 | $5$ | $5$ | $200$ |
| $[2,100]$ | 逐个取模 | $161$ | $161$ | $226$ |
| $[2,100]$ | 只取实部 | $157$ | $157$ | $226$ |
| $[2,100]$ | 精确部分和 | $154$ | $155$ | $226$ |
| $[2,100]$ | 精确部分和 | | $154$ | $600$ |
| $[2,1000]$ | 逐个取模 | $2693$ | $2693$ | $3200$ |
| $[2,1546]$ | 逐个取模 | $4484$ | | $5200$ |
| $[2,5302]$ | 逐个取模 | | $18518$ | $20400$ |

表怎么读：每格是使 $[2,N]$ 的全部节点对一切 $K\ge K_0$ 都通过的最小 $K_0$；$K_0-1$ 处节点 $N$ 的两种证书值对八组核参数都严格大于 $h_0$（`NUM`）。这张表与上面门槛表的“宽核”一列不同源：它只用八组参数，宽核一列在包含这八组的 $60$ 组参数里挑选，所以两者不能逐格相减。$K'$ 取小了门槛会升高：$[2,100]$ 逐个取模、$K'=214$ 时无条件轨是 $171$。精确部分和的 $154$ 对所用的核已是真实门槛：$K=153$ 时节点 $100$ 的截断误差对八组参数都大于 $0.3534>h_0$（用冻结的 RH 与前 $600$ 个零点），与上一段的浮点结果一致。$[2,1546]$ 一行只算了 RH 轨（$K'=5200$，$\gamma_{5200}\approx5632.85$）：$K=4484$ 时有 $72$ 个节点用到逐零点部分，其余节点用上确界乘总质量的证书，全部节点在 $K'$ 处都通过后者；$K=4483$ 时节点 $1546$ 对八组参数、两种证书都不通过，逐零点证书的值都大于 $0.3504>h_0$（`NUM`）。$[2,5302]$ 一行只算了无条件轨（$K'=20400$，$\gamma_{20400}\approx18361.70$）：$K=18518$ 时有 $199$ 个节点用到逐零点部分（其中节点 $5302$ 此时只能靠这一部分通过），其余节点用上确界乘总质量的证书，全部节点在 $K'$ 处都通过后者；$K=18517$ 时节点 $5302$ 对八组参数、两种证书都不通过（`NUM`）。[逐零点证书与显式 $N_0$ 的复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/64a6f30c7aa50f6136f5d4d1ba56e46b82adbe9b/experiments/quantum-geometry/replay/explicit-truncation-per-zero-and-n0-certificate.py) · [证明说明](https://github.com/the-omega-institute/trureturing-experiments/blob/64a6f30c7aa50f6136f5d4d1ba56e46b82adbe9b/experiments/quantum-geometry/replay/explicit-truncation-per-zero-and-n0-certificate.md)

## 没有解决的 {#sec-appm-explicit-open}

- 首项常数 $\frac12$ 在上确界乘总质量的证书里已是最优，前提是核在其余整数处为零且 $\int x^{-3/2}\lvert\varphi\rvert\le1$（见“宽核的下界”）。只在素数幂处为零的核、不满足这一质量条件且支撑比 $[n-1,n+1]$ 宽的核，以及利用零点位置的证书，是否也必须用到高度约 $\pi N$ 的零点，没有证明。
- 逐零点证书在 $[2,100]$ 上已达到所用八组核的真实门槛 $154$。换别的核能否更低，以及上确界乘总质量的证书在 $[2,100]$ 上的最小门槛（介于下界 $91$ 与 $199$ 之间），没有算出。
- 零点和恰好有限的核做不成：那要求 $\psi(v)=e^{-v/2}\varphi(e^v)$ 的 Fourier 变换有紧支撑，$\psi$ 就是整函数；冻结的公式只在 $x>1$ 成立，要求 $\psi$ 在 $v\le0$ 上为零，这样的整函数只有零。
