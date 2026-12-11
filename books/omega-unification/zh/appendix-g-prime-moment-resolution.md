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

## 原始矩的误差容差及尾界条件下的最优阶 {#ou-zeta-all-height-moment-tolerance}

记 $\Delta m_k=\int x^k\,d(P-Q)(x)$。由于 $(\operatorname{arctanh}w)^k$ 的系数非负，其前 $n$ 次系数之和至多为 $\rho^{-n}(\operatorname{arctanh}\rho)^k$，其中 $0<\rho<1$。取 $\rho=n/(n+1)$ 并利用 $\Delta m_0=0$，得到变换后系数误差
$$
 E_n\le e\sum_{k=1}^n\frac{|\Delta m_k|}{k!}
        \left(\frac{2a}{\pi}\log(2n+1)\right)^k.
$$
若每阶原始矩差均不超过 $\tau$，则 $E_n\le e\tau(2n+1)^{2a/\pi}$。当 $T\ge1$ 时，Wasserstein 估计中的附加误差至多为 $C_a\tau(2n+1)^{2a/\pi}\log^3(n+1)$。

对于具有共同指数包络的更广泛光滑概率密度类，对数阶是最优的。置 $T_n=(2/\pi)\log(4n)$，并令
$$
 H_n(z)=\tanh^{2n}(\pi z/4)
       [e^{-(z-T_n)^2}+e^{-(z+T_n)^2}],\qquad
 h_n(x)=\frac1{2\pi}\int_{\mathbb R}e^{-itx}H_n(t)\,dt.
$$
在 $|\operatorname{Im}z|\le1$ 上双曲正切的模至多为一，因为当 $|v|\le\pi/4$ 时有 $|\tanh(u+iv)|^2=(\sinh^2u+\sin^2v)/(\sinh^2u+\cos^2v)$。两个高斯函数沿这些水平线的积分一致有界。将 Fourier 反演积分移至虚部 $-\operatorname{sgn}x$，竖直线段由高斯衰减而消失，得 $|h_n(x)|\le(e/\sqrt\pi)e^{-|x|}$。函数 $h_n$ 为实、偶且光滑，其 Fourier 变换在零点有 $2n$ 阶零点，故直至 $n<2n$ 阶的矩均为零。

取概率密度 $b(x)=Z^{-1}\exp[-(3/4)\sqrt{1+x^2}]$。由于 $b\ge Z^{-1}e^{-3/4}e^{-|x|}$，可取固定的充分小 $\epsilon>0$，使所有 $n$ 均有 $\epsilon|h_n|\le b/2$。于是 $b\pm\epsilon h_n$ 为正光滑概率密度，前 $n$ 阶矩相同且有共同包络 $3e^{-3|x|/4}/(2Z)$。用 $1$-Lipschitz 函数 $\cos(T_n x)/T_n$ 检验，两者的 $W_1$ 距离至少为 $2\epsilon H_n(T_n)/T_n$。此处 $\tanh(\pi T_n/4)=(4n-1)/(4n+1)$，由 $\log(1-y)\ge-y/(1-y)$ 知其 $2n$ 次幂至少为 $e^{-4/3}$。又因 $\log(4n)\le2\log(n+1)$，得到 $1/\log(n+1)$ 阶下界。在特定的素数振幅极限类中是否达到该阶仍是开放问题。

## 受控 Hopf 制备给出的窗口矩 {#ou-zeta-all-height-windowed-native-moments}

模型及手工推导。令 $K_r,F_r,A=c_*/r,S(r)=r^3e^{A/2}$ 和 $\mu_r$ 如弱极限定理所定义。假定可编程制备提供 $q_u(X)=\exp(j uX/2)$，其中 $X$ 的密度为 $K_r$，且与[素数 2 标定对比](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)所用的 ζ 零点纵坐标独立。该态的 $i$ 轴 Hopf 坐标为 $\cos(uX)$。利用对密度矩阵的线性性，平均分子对比等于参考对比乘以 $\mathbb E\cos(uX)=F_r(u)$。整个混合制备及相应参考共用增益和偏移量。对于具有正参考对比的共同有限零点前缀，比值恒等式仍成立。若理想参考对比至少为 $d>e$，两对比的绝对误差至多为 $e$，比值误差至多为 $2e/(d-e)$。一致制备角误差 $\alpha$ 至多再增加 $\alpha$。

固定 $L\ge1$ 与非负整数 $k$，并取充分小的 $r$ 使得 $A\ge2(L+1)$。取 Lipschitz 截断函数 $\chi_L$，在 $[-L,L]$ 上为一，在 $[-L-1,L+1]$ 外为零，其余处介于零与一之间，并置 $\psi_k(t)=t^k\chi_L(t)$。在 $I=[A-L-1,A+L+1]$ 上取最大间距 $\delta$ 的网格，每个小区间用一次解码读数形成分段常数估计 $\widehat F_r$，其单次读数绝对误差至多为 $\epsilon$。于是
$$
 \widehat M_{r,k,L}=\frac{c_*^2}{G S(r)}\int_I
       \frac{e^{u/2}}{u}|\widehat F_r(u)|\psi_k(u-A)\,du,\qquad
 \left|\widehat M_{r,k,L}-\frac1G\int\psi_k\,d\mu_r\right|
 \le C_{k,L}r^{-2}(\epsilon+r\delta+e^{-\kappa\sqrt A}).
$$
事实上 $|F_r(u)-F_r(v)|\le r|u-v|$。$e^{u/2}/u$ 在 $I$ 上的积分为 $O_L(e^{A/2}/A)$，除以 $S(r)$ 后得到 $O_L(r^{-2})$ 因子。比较素数和时用 $d\nu=e^{-u}d\vartheta(e^u)$ 与在 $I$ 上的 $v=e^{-u}\vartheta(e^u)-1=O_L(e^{-\kappa\sqrt A})$。利用恒等式 $d\nu-du=dv+v\,du$，对 $e^{u/2}|F_r(u)|\psi_k(u-A)/u$ 分部积分，其上确界与 Lipschitz 界均为 $O_{k,L}(e^{A/2}/A)$，端点处为零，得到最后一项误差。对 $d\nu$ 积分恰为素数和。直接计算相应的有限素数和可去掉指数余项，并由 $\pi(x)\ll x/\log x$ 得到相同的读数误差界。

沿近最优子序列 $\mu_r\Rightarrow\mu$，若固定每一组 $k,L$ 时 $\epsilon=o(r^2)$ 且 $\delta=o(r)$，则由弱收敛得到 $\mu/G$ 的窗口矩。再令 $L\to\infty$，由极限类一致指数矩界及 $|t|^k\le C_{a,k}e^{a|t|/2}$，截断误差至多为 $C_{a,k}e^{-aL/2}$，得到完整极限矩。要在有限阶段认证所选择极限律的误差，还需要首个弱收敛过程的量化速率。可编程制备提供对 $K_r$ 的依赖，冻结 RH 谱源提供标定参考。

## 全部有限尺度矩的逃逸 {#ou-zeta-all-height-moment-escape}

对每个全高度近最优核序列，都存在一个容许扰动，在两种误差模型中仍近最优并保留全部弱极限，却使平移坐标 $t=\log p-A$ 的每个固定正整数阶原始矩趋于 $+\infty$。

由固定容许核的伸缩取偶对称容许密度 $H_r$，其一阶绝对矩至多为 $r/2$，带宽为 $B_r$。取充分大的 $M$，使频带 $[M-B_r,M+B_r]$ 与两个原始 Fourier 支撑均分离，置 $H_{r,M}(x)=H_r(x)(1+\cos Mx)$。因 $\widehat H_r(M)=0$，其质量为一，矩至多为 $r$。其在正远端频带中的 Fourier 变换为 $\widehat H_r(u-M)/2$。令
$$
 Q_r(M)=\frac12\sum_{|\log p-M|\le B_r}p^{-1/2}|\widehat H_r(\log p-M)|.
$$
对每个固定 $r$，在 $M$ 附近满足 $|\widehat H_r(u-M)|\ge1/2$ 的固定正长度区间应用素数定理，得到 $Q_r(M)\gg_r e^{M/2}/M$。置 $D=M-A$ 和 $\lambda=S(r)D^{-1/2}/(c_*^2Q_r(M))$。增大 $M$ 使 $D\ge\max(A^4,2B_r)$，$0<\lambda\le\min(r,1/2)$ 且 $\lambda(P(H_r)+1+M+B_r)\le S(r)D^{-1/2}$，其中 $P(H_r)=\sum_p p^{-1/2}|\widehat H_r(\log p)|$。由 $Q_r(M)$ 的指数下界，最终可同时满足这些条件。

混合核 $K'_r=(1-\lambda)K_r+\lambda H_{r,M}$ 仍容许，矩至多为 $r$。其重标度素数振幅测度在远端区间 $[D-B_r,D+B_r]$ 上的质量恰为 $D^{-1/2}$。在该区间外，由反三角不等式，总变差至多为 $\lambda\mu_r(\mathbb R)+(c_*^2/S(r))\lambda P(H_r)$。总变差趋于零，两者质量均趋于 $G$。$H_{r,M}$ 的高次素数幂振幅和为 $O(1+M+B_r)$，因为平方项可用截断于 $\exp((M+B_r)/2)$ 的调和和控制，更高次项可用 $C\sum_{j\ge2}j^{-3/2}$ 控制。由 $\lambda$ 的选取及[全高度比较](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-precision)，$K'_r$ 的高次幂和为 $o(S(r))$。其仅素数振幅和除以 $S(r)$ 趋于 $G/c_*^2$，故两种归一化目标均趋于 $2G/(\pi c_*^2)$。

所有负素数位置均满足 $t\ge-A$。对每个整数 $k\ge1$，
$$
 \int t^k\,d\mu'_r(t)\ge2^{-k}D^{k-1/2}-A^k\mu'_r(\mathbb R)
 \longrightarrow+\infty.
$$
这里用到 $D\ge A^4$ 和 $4k-2>k$。故有限尺度恢复先用有界频率窗，再取弱极限。

## 极限类的凸性与有限矩精确识别 {#ou-zeta-all-height-limit-affine-dimension}

归一化的全高度素数振幅极限律类 $\mathcal L$ 为凸集。存在一个共同的有限初始矩列表精确识别其中每个元素，当且仅当其仿射包有限维。在有限维情形，从该矩列表到概率测度的逆映射在 $W_1$ 下为 Lipschitz 映射。

取总质量为 $G$ 的两个未归一化极限 $\mu,\nu$。弱极限刻画给出收敛到两者的廓形序列，其质量趋于 $G$。每个固定廓形在所有充分小的 $r$ 上有恢复族。共同选取递减尺度 $r_j$，使第 $j$ 对恢复的有界 Lipschitz 误差和归一化代价误差均至多为 $1/j$。两个恢复核 $K_j,L_j$ 近最优。对 $0\le\lambda\le1$，混合核 $D_j=\lambda K_j+(1-\lambda)L_j$ 容许且矩至多为 $r_j$。全高度目标是线性算术泛函绝对值的上确界，故为凸函数。变分下极限表明 $D_j$ 近最优。逐素数应用三角不等式可得 $\mu_{D_j}\le\lambda\mu_{K_j}+(1-\lambda)\mu_{L_j}$。三个测度的质量均趋于 $G$，故该正测度之差的总变差趋于零。于是 $\lambda\mu+(1-\lambda)\nu$ 也是极限，归一化后得到凸性。

固定 $P_0\in\mathcal L$，令 $V$ 为所有 $P-P_0$（$P\in\mathcal L$）的实线性张成。每个 $\sigma\in V$ 为这些概率律的有限线性组合，其质量为零，且相对于其总变差有有限指数矩。由解析性和 Fourier 唯一性，矩泛函 $m_k(\sigma)=\int t^k\,d\sigma(t)$ 分离 $V$ 中的元素。若 $V$ 有限维，前 $n$ 个矩泛函的共同核构成递减子空间链，且交集为零，故在有限步后稳定为零。这样某个有限矩映射为单射。有限维范数等价性给出 $V$ 的 Kantorovich–Rubinstein 范数至多为这些矩差绝对值的最大值乘以固定常数；对 $P-Q$ 即为所求的 $W_1$ 界。若 $V=\{0\}$，结论立即成立。

若 $V$ 无限维，对每个 $n\ge1$ 取 $\mathcal L$ 中 $n+2$ 个仿射无关元素 $P_1,\ldots,P_{n+2}$。存在非零实向量 $(a_j)$ 满足 $\sum_j a_j m_k(P_j)=0$，其中 $0\le k\le n$。由 $\sum_j a_j=0$，正、负系数的绝对值之和相同，记为 $s>0$。两组组合分别除以 $s$，由凸性均属 $\mathcal L$，且由仿射无关性不相同，两者前 $n$ 阶矩却一致。$V$ 的实际维数仍是开放问题。
