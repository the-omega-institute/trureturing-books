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

## 有限能量廓形的定量逼近 {#ou-zeta-all-height-finite-energy-approximation}

对每个归一化极限 $P=\mu/G$ 及充分大的 $R$，存在能量至多为 $R+480e^{-R/6}$ 的实输出控制。将其能量居中律除以自身总质量得 $Q_R$，它满足
$$
 W_1(P,Q_R)\le C(1+R)e^{-R/6},\qquad
 \left|\int x^k\,d(P-Q_R)(x)\right|\le C_k(1+R)^k e^{-R/6}
 \quad(k\in\mathbb Z_{\ge1}).
$$
常数对 $P$ 一致。用[弱极限证明](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-measure-limits)中的修复廓形 $\eta_R$，置 $P_R=\eta_R/m_R$，$d=445e^{-R/6}$，$\varepsilon_R=480e^{-R/6}$。由 $m_R\ge G$ 及修复比较，对有界非负 Lipschitz 函数 $g$ 有 $P_R(g)\le e^{\varepsilon_R}P(g_d)$，其中 $g_d(x)=\sup_{|y-x|\le d}g(y)$。从紧支检验函数过渡时，取递增的紧支截断并用控制收敛。对 $|f|\le M$、$\mathrm{Lip}(f)\le K$ 的 $f$，将比较用于 $M\pm f$，得到
$$
 |(P_R-P)(f)|\le2M(e^{\varepsilon_R}-1)+e^{\varepsilon_R}Kd.
$$
取递减的 Lipschitz 函数逼近闭半直线的指示函数，可得 $P_R([x,\infty))\le e^{\varepsilon_R}P([x-d,\infty))$ 和 $P_R((-\infty,x])\le e^{\varepsilon_R}P((-\infty,x+d])$。结合[极限尾界](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-limit-density)，两个概率律在 $|x|\ge t$ 上的质量均受 $Ce^{-t/6}$ 一致控制。

将零点取零的 $1$-Lipschitz 检验函数的自变量截到 $[-R,R]$，得到上确界至多为 $R$ 的函数。尾积分给出两个期望中各 $O(e^{-R/6})$ 的截断误差。有界检验不等式遂给出 $P_R$ 的 Wasserstein 逼近速率。截断的 $k$ 次幂的绝对上界与 Lipschitz 常数分别为 $R^k$、$kR^{k-1}$，每个舍弃的期望至多为 $Ck\int_R^\infty t^{k-1}e^{-t/6}dt$，从而得到 $P_R$ 的矩误差界。该廓形能量为 $B(z_R)\le\delta_R\le R+\varepsilon_R$。能量居中概率律 $Q_R$ 由 $P_R$ 平移 $-s_R$ 得到，其中 $0\le s_R=\delta_R-B(z_R)\le2\varepsilon_R$。平移的 $W_1$ 代价至多为 $s_R$，矩被积函数之差至多为 $ks_R(|x|+s_R)^{k-1}$，由一致尾界其期望为 $O_k(\varepsilon_R)$。这一估计适用于每个给定极限律。如何有效选定目标律，以及如何给出预先指定核序列的收敛速率，仍待解决。

## 实际极限类的改进分辨率 {#ou-zeta-all-height-improved-moment-resolution}

取 $0<a<1/6$，沿用变换后误差 $E_n$ 并置 $T=(a/\pi)\log(n+1)$。对归一化的全高度极限律 $P,Q$，
$$
 W_1(P,Q)\le C_a T^{-5/4}(1+\log T)^{1/4}+(2/\pi)T^3E_n,\qquad T\ge1.
$$
若前 $n\ge1$ 阶矩一致，得到 $O((\log(n+1))^{-5/4}(1+\log\log(n+2))^{1/4})$。

令 $h=1/T$，令 $Y$ 服从上文所用的偶对称带限 Schwartz 密度。对充分小的 $h$，置 $L=\log(1/h)$、$R=12L$。比较 $P$ 与其经 $hY$ 平滑的结果时，由卷积压缩性，用 $Q_R$ 代替 $P$ 的代价至多为 $2W_1(P,Q_R)=O((1+R)h^2)$。$Q_R$ 的密度为 $u(t)=e^{t/2}|R_z(B-t)|/m$，其中 $B\le R+480e^{-R/6}$、$m\ge G$。当 $v\ge0$ 时有 $|R'_z(v)|\le2(v+B)$，且截止点处零延拓连续。因此 $u$ 局部绝对连续，且
$$
 \int_{-M-1}^{M+1}|u'(t)|\,dt\le\tfrac12+C(1+R+M)e^{M/2},\qquad M\ge1.
$$
指数因子的导数贡献至多为 $\frac12\int u$，其余导数部分在支撑上受 $Ce^{t/2}(1+R+|t|)$ 控制。$Q_R$ 由 $P_R$ 作有界平移得到，因此保有一致尾界。

将 $hY$ 截到 $[-1,1]$，得到对称随机变量 $Z$。由 $Y$ 的三阶绝对矩，截断的 $W_1$ 代价为 $O(h^3)$。记 $U$ 为 $Q_R$ 的分布函数。对 $|z|\le1$，
$$
 \int_{-M}^M|U(x-z)-U(x)+zu(x)|\,dx
 \le \frac{z^2}{2}\int_{-M-1}^{M+1}|u'(t)|\,dt .
$$
将余项写为 $u(x)-u(x-v)$ 从 $0$ 到 $z$ 的积分，再对 $x$ 积分使用导数界。由对称性，期望中的线性项消去。对 $[-M,M]$ 外的部分，由 Fubini 定理，$\int_{|x|>M}|U(x-z)-U(x)|\,dx$ 至多为 $|z|Q_R(|t|\ge M-1)$，因为介于 $x$ 与 $x-z$ 的每个点只在长度至多为 $|z|$ 的 $x$ 区间上有贡献。由 $W_1$ 的分布函数公式及 $\mathbb E|Z|$ 与 $\mathbb E Z^2$ 的界，平滑代价至多为 $C[h^2(1+R+M)e^{M/2}+he^{-M/6}+h^3]$。取 $M=\tfrac32(L-\log L)$，得到 $O(h^{5/4}L^{1/4})$。

用原带限核平滑 $P,Q$，两者均适用此界。Fourier 反演后在 $[-T,T]$ 上积分，得到与上文相同的 $T^3\sup_{|t|\le T}|F(t)|/\pi$ 界。平滑律的三阶绝对矩一致有界，区间外误差为 $O(T^{-2})$。由带域估计得到所列 $T^3E_n$ 的系数，其余指数小量吸收进首项。对有界的 $T$，用共同一阶矩界即可。

## 素数振幅的带符号弱极限 {#ou-zeta-all-height-signed-prime-limits}

沿任意满足 $\mu_r\Rightarrow\mu$ 的全高度近最优序列，在 $\mu_r$ 中用 $F_r(\log p)$ 代替 $|F_r(\log p)|$，得到带符号测度 $\sigma_r$。则 $\sigma_r\Rightarrow w_\mu(t)\,dt$，其中 $w_\mu$ 唯一且连续，$|w_\mu|$ 为 $\mu$ 的密度。对任两个这样的带符号密度，凡两者均非零处，符号一致。

对两个固定实输出廓形 $b_i(t)=e^{t/2}R_{z_i}(\delta_i-t)$，其中 $\delta_i\ge B(z_i)$，在同一尺度 $r$ 取它们的[有界截止偏移恢复核](appendix-g-prime-quantile-precision.md#ou-zeta-finite-cutoff-profiles)并平均。局部带符号 Fourier 极限与 Stieltjes 素数比较给出混合核的极限素数振幅质量 $\frac12\int|b_1+b_2|$。对 $u\ge A/2$，两项 Fourier 多项式包络之和乘以 $e^{(u-A)/2}A/u$ 后可积。低频部分在归一化前贡献 $O(e^{A/4})$。混合核的截止至多为 $A+O(1)$。平方项用调和和控制，更高次项绝对收敛，故高次幂和为 $O(A)=o(S(r))$。由[全高度下界](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-precision)得
$$
 \int|b_1+b_2|\ge2G,\qquad
 \int(|b_1|+|b_2|-|b_1+b_2|)
 \le(\|b_1\|_1-G)+(\|b_2\|_1-G).
$$
对修复廓形 $b_R=e^{t/2}R_{z_R}(\delta_R-t)$，沿整数 $R$，$|b_R|$ 局部一致收敛到 $\mu$ 的密度，总质量收敛继而给出 $L^1$ 收敛。由实数恒等式 $|a-b|=||a|-|b||+|a|+|b|-|a+b|$ 及上式，$b_R$ 有唯一带符号 $L^1$ 极限 $w_\mu$，与修复子序列的选择无关。在 $|w_\mu|>0$ 内的任一紧区间上，绝对值的局部一致收敛使充分靠后的连续 $b_R$ 具有常符号，$L^1$ 极限固定该符号。在绝对密度为零处取零，得到连续代表。将上述估计用于两个修复族，由连续性可知符号相容。

对原带符号测度，取支撑于 $[-T,T]$ 的 Lipschitz 检验函数 $f$。在[显式修复](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-effective)中固定 $R>T+2$，且充分大以使 $445e^{-R/6}<1$。在 $u-A\in[-T,T]$ 上，对充分小的 $r$，截断为一且附加低频项为零。作最后的 Schwartz 逼近前，修复变换在此等于 $N_0^{-1}(F_r*\phi_s)(u/q)$，其中 $N_0\to1$、$1\le q\le1+136r e^{-R/6}$，概率密度 $\phi_s$ 支撑在 $|t|\le36e^{-R/6}$。最后逼近可在共同有限的扩大频率支撑上逐系数收敛，从而归一化带符号系数的总误差可取为 $o(1)$。

两种变换均有界并满足 Lipschitz 界，故 Stieltjes 素数替代适用于两种带符号检验。在卷积中作 $u=q(v+t)$ 变换，对 $t$ 按 $\phi_s$ 取平均。在原窗口与变换后窗口的并集上，$|u-v|\le444e^{-R/6}+o(1)$ 且 $|v-A|\le T+1$。对 $W(u)=e^{u/2}/u$，权重的 Jacobian 因子 $qW(u)/W(v)=(v/(v+t))e^{(u-v)/2}$ 在该处为 $1+O(e^{-R/6})+o(1)$。移位后的加权检验与 $f(v-A)$ 相差至多 $C_f e^{-R/6}+o(1)$。该误差对 $W(v)|F_r(v)|$ 积分，由绝对值版本的 Stieltjes 替代，此窗归一化质量受全部归一化素数振幅加上 $o(1)$ 控制。因此对固定 $R$ 和修复后的带符号测度 $\sigma'_r$，
$$
 \limsup_{r\to0}|\sigma'_r(f)-\sigma_r(f)|\le C_f e^{-R/6}
$$
成立。$\sigma_r$ 的总变差测度等于 $\mu_r$，故有界且紧。对任意带符号子序列弱极限，在每个固定整数 $R$ 上用有界偏移定理取进一步子序列，修复测度在紧支检验下收敛到 $b_R(t)\,dt$。在固定检验比较中令 $R$ 趋于无穷并用 $b_R\to w_\mu$ 的 $L^1$ 收敛。紧支 Lipschitz 检验分离带符号测度，紧性将收敛延伸到有界连续检验，所以所求极限为 $w_\mu(t)\,dt$。


## 带符号窗口的抽样估计 {#ou-zeta-signed-window-sampling}

置 $c=c_*$、$A=c/r$、$S(r)=r^3 e^{A/2}$。在固定窗口 $I=[A-L,A+L]$ 内，$f$ 是支撑于 $[-L,L]$ 的有界实函数。给定查询频率 $u$ 与一次实验内共同的校准条件，信号 $Y\in[-1,1]$ 的均值为 $DF_r(u)$，独立参考读数 $R\in[-1,1]$ 的均值为 $D\ge d>0$。参考读数条件独立同分布，且与信号条件独立。$D$ 可以随频率和校准条件变化。

取 $W=\sum_{\log p\in I}p^{-1/2}$。若 $W=0$，估计值为零。否则以概率 $p^{-1/2}/W$ 选取素数，并在 $u=\log p$ 取一次信号。每次参考读数 $R$ 用独立随机数转换为 $\pm1$ 步长，取 $+1$ 的概率为 $(1+R)/2$。令 $\tau$ 为从零出发的随机游走首次到达 $+1$ 的步数。当 $\tau>n$ 时，第 $n$ 步位置不大于零，故该事件概率至多为 $e^{-nD^2/2}$。在 $\tau\wedge n$ 停止中心化游走及其平方减去累计方差所得的两个鞅，再令 $n\to\infty$。中心化停止位置绝对值至多为 $2\tau$，且 $\tau$ 有有限二阶矩。由此得到
$$
 \mathbb E[\tau\mid u,\text{校准}]=D^{-1},\qquad
 \mathbb E[\tau^2\mid u,\text{校准}]=D^{-2}+(1-D^2)D^{-3}.
$$
因此 $Y\tau$ 的条件均值为 $F_r(u)$，而 $Z=c^2 W f(\log p-A)Y\tau/S(r)$ 无偏估计 $\int f\,d\sigma_r$。素数计数给出 $W\ll_L e^{A/2}/A$。$N$ 次独立实验的样本均值的均方误差至多为 $C_{L,d}\|f\|_\infty^2/(Nr^4)$。每次实验的信号和参考读数合计期望至多 $1+d^{-1}$ 次，素数抽样作为给定的经典操作。若要求置信度 $1-\alpha$，用每组 $O_{L,d,f}(r^{-4}\epsilon^{-2})$ 个样本取得失败概率至多 $1/4$ 的均值，再取 $O(\log(1/\alpha))$ 个独立组均值的中位数。

素数 2 探针将两种四设置对比相减，得到八个系数 $a_\ell$，绝对值之和为 $K_0=4+8\cosh(\eta h)$。以概率 $|a_\ell|/K_0$ 选取一次设置，将辅助比特结果乘以 $\operatorname{sgn}a_\ell$。该有界读数的均值为原对比除以 $K_0$。对分析轴 $i$，制备 $\exp(juX/2)$ 的平均 Hopf 坐标为 $F_r(u)$，参考旋子的坐标为一。理想模型中的归一化参考对比满足 $D\ge 2J(1-1/1000)(h/2)/K_0$。设置、谱序坐标抽样和测量在给定共同时间偏移时独立，因而满足上述抽样模型。[素数 2 的校准探针](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

## 固定窗口的最优样本量 {#ou-zeta-signed-window-sample-complexity}

固定 $L>0$ 和一个非零、紧支于 $(0,L)$ 的实值 Lipschitz 函数 $f$。每次查询用经典方式选取 $u\in[A-L,A+L]$，取得旋子 $\exp(juX/2)$ 的量子寄存器，其中 $X$ 独立抽自未知的偶对称核 $K$。寄存器是获取 $K$ 信息的唯一途径。允许保留寄存器、联合测量，以及依据先前的经典结果自适应选择查询频率。在第一绝对矩恰为 $r$ 的容许核类上，若要以概率至少 $1-\alpha$ 将 $\int f\,d\sigma_r$ 估到误差 $\epsilon$，所需样本量的最优阶为
$$
 r^{-4}\epsilon^{-2}\log(1/\alpha),\qquad 0<\alpha\le 1/4,
$$
其中 $r$ 充分小且 $0<\epsilon\le\epsilon_0(f,L)$。两个难分辨的输入还可以同时保持任意给定精确矩近最优族的归一化全高度放大率至多增加 $O_{f,L}(\epsilon)$。当 $\epsilon\to0$ 且原族的绝对测度弱收敛时，两个输入保留其绝对和带符号弱极限。

对每个固定的 $s\ge0$，在有界截止偏移恢复中取零端点修正，并将参数 $\nu$ 取为 $cs$，得到第一绝对矩恰为 $r$ 的核 $H_{r,s}$。它的实际截止为 $A+s+o(1)$，且
$$
 A^2 \widehat H_{r,s}(A+x)\longrightarrow \frac{c}{2}(s-x)_+^2
$$
在紧区间上一致成立。其二次项来自无修正廓形的卷积。素数加权测度 $Ae^{-A/2}\sum_p p^{-1/2}\delta_{\log p-A}$ 对紧支检验收敛于 $e^{x/2}\,dx$，窗内质量一致有界。偏移零的核在 $f$ 的支撑上最终为零。偏移 $s$ 的目标值趋于 $B_f(s)=\frac12\int f(x)e^{x/2}(s-x)_+^2\,dx$，其中归一化因子为 $c^2/(r^3 A^3)=1/c$。在 $(0,L)$ 上有 $B_f'''(s)=e^{s/2}f(s)$，故可取某个 $s\in(0,L)$ 使 $B_f(s)\ne0$。两个目标值的差的绝对值 $M_r$ 趋于 $|B_f(s)|>0$。[有界截止偏移恢复](appendix-g-prime-quantile-precision.md#ou-zeta-finite-cutoff-profiles)

以 $K_r$ 为共同基底，分别用比例 $\lambda=3\epsilon/M_r$ 混入两个恢复核。一般下界取 $K_r=H_{r,0}$。近最优结论取给定的近最优族。对充分小的 $\epsilon_0$，有 $0<\lambda\le1/2$。混合保持第一绝对矩，两个目标值相差 $3\epsilon$，而整个查询窗内的 Fourier 变换差为 $O_{f,L}(\epsilon r^2)$。恢复核的全高度放大率为 $O_L(S(r))$，由凸性得到混合后的放大率界。恢复核与基底的归一化素数振幅总质量有界。对各素数使用 $||a|-|b||\le |a-b|$，两种混合各自相对基底的绝对和带符号测度在总变差中均改变至多 $O_{f,L}(\epsilon)$。[全高度放大率比较](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-precision)

由于 $K$ 偶对称，旋子寄存器在固定正交基 $1,j$ 中为对角态，概率为 $(1+\widehat K(u))/2$ 和 $(1-\widehat K(u))/2$。一般下界中的基底变换在整个查询窗一致趋于零。对近最优基底，由固定高度的核刚性可知缩放律在 $W_1$ 中收敛到 $K_*$，且 $\widehat K_*(1)=0$，故其变换在查询窗也一致趋于零。于是两个输入的对角概率都在 $[1/4,3/4]$。抽取基态标签后制备对应的纯态，可以模拟寄存器及所有后续测量。查询频率的自适应选择可在这个模拟中保持原样。由 Bernoulli 相对熵上界 $(p-q)^2/[q(1-q)]$ 和条件链式法则，$N$ 次查询的记录相对熵为 $O_{f,L}(N\epsilon^2r^4)$。若估计能区分两个相差 $3\epsilon$ 的值，二元检验的两种错误概率均至多为 $\alpha$。数据处理给出相对熵下界 $(1-2\alpha)\log((1-\alpha)/\alpha)$，完成样本量下界。[最优核刚性](appendix-g-prime-quantile-precision.md#ou-zeta-optimal-prime-kernel-rigidity)

在 $1,j$ 基中测量取得均值为 $\widehat K(u)$ 的单个符号，以概率 $p^{-1/2}/W$ 在窗口内选取素数并用系数 $c^2 W f(\log p-A)/S(r)$ 加权。该估计无偏且单次二阶矩为 $O_{f,L}(r^{-4})$。一致的均方误差界与组均值的中位数给出匹配的上界。

### 全窗口与指定带宽 {#ou-zeta-signed-whole-window}

对于任意非零、紧支于 $(-L,L)$ 的实值 Lipschitz 函数 $f$，上述最优样本量阶、查询条件及近最优族结论均成立。在近最优族结论中，两个难分辨的输入还可以具有与基底核完全相同的实际带宽。

固定偏移 $\delta=L+1$，在有界截止偏移恢复中取 $\nu=c\delta$。比较零端点修正与 $(h,0)$，其中 $h$ 为紧支于 $(0,\infty)$ 的实光滑函数，且 $E(h)\le c\delta$。两个极限边界廓形之差为 $b\int_0^v h(y)\sqrt{v-y}\,dy$，其中 $b=2\sqrt{c/\pi}$。由上面的素数测度比较，置 $g(v)=e^{(\delta-v)/2}f(\delta-v)$ 后，两个极限目标值之差为
$$
 \frac bc\int_0^\infty h(y)H(y)\,dy,\qquad H(y)=\int_y^\infty (v-y)^{1/2}g(v)\,dv.
$$
这里 $g$ 连续、非零且紧支于 $(0,\infty)$。由绝对可积时的 Fubini 定理与 beta 积分得到
$$
 \int_y^\infty (z-y)^{-1/2}H(z)\,dz=\frac\pi2\int_y^\infty (v-y)g(v)\,dv.
$$
换序所需的绝对可积性来自对 $|g(v)|$ 作同一计算，内层 beta 积分给出 $(\pi/2)\int_y^\infty(v-y)|g(v)|\,dv<\infty$。若 $H$ 在正半轴恒为零，对等式右端求两次导数便得到 $g=0$。由连续性，可在 $H$ 严格同号的区间选取非负非零的光滑凸起函数 $h$，乘以适当的正系数使其满足能量界。目标值之差仍非零。两个恢复核的第一绝对矩均恰为 $r$，实际截止为 $A+\delta+o(1)$，其 Fourier 变换在查询窗内相差 $O_{f,L}(r^2)$。用这两个恢复核与前述基底重新作混合，再用相对熵论证得到下界。抽样上界沿用同一估计量。

对近最优族，[预算严格下降的推论](appendix-g-prime-quantile-precision.md#ou-zeta-strict-budget-descent) 保证当 $r$ 充分小时，基底核的实际带宽严格大于 $A+\delta+1$。超过两个恢复核的截止处，混合后的变换等于基底变换乘以 $1-\lambda>0$。因此两种混合的实际带宽都与基底完全相同。

### 参考对比度决定的最优读数成本 {#ou-zeta-signed-window-contrast-cost}

设估计程序只能取得取值于 $[-1,1]$ 的信号读数和参考读数。每次实验选取一个频率 $u\in I$，并可在同一个未观测的对比度 $D\in[d,1]$ 下重复采集，已知 $0<d\le1$。给定此前历史、$u$ 与 $D$，本次实验的新读数彼此独立，信号与参考均值分别为 $D\widehat K(u)$ 和 $D$。对比度可以依赖于频率和本次实验开始前的历史。在上述全窗口条件下，最坏情形所需的信号与参考读数总量的最优阶为
$$
 \Theta_{f,L}\!\left(d^{-2}r^{-4}\epsilon^{-2}\log(1/\alpha)\right),
$$
其中常数对 $d$ 一致。此保证采用确定的读数总上限。下界沿用同一对难分辨的核，也保留给定近最优族时带宽完全相同的构造。

按上述权重抽取素数，取 $m=\lceil d^{-2}\rceil$ 次信号读数的均值 $\bar Y$，并运行参考随机游走直至首次到达 $k=\lceil d^{-1}\rceil$，记耗时为 $\tau_k$。由强马尔可夫性质，给定校准后逐级上升的 $k$ 段首次到达时间彼此独立。由上面的矩公式，$\tau_k/k$ 的条件均值为 $D^{-1}$，二阶矩为 $D^{-2}+(1-D^2)/(kD^3)$。由条件独立性，$\bar Y\tau_k/k$ 的均值为 $\widehat K(u)$，且条件二阶矩至多为
$$
 \left(\widehat K(u)^2+\frac1{mD^2}\right)
 \left(1+\frac{1-D^2}{kD}\right)\le4 .
$$
给定实验开始前的历史，其期望读数总量至多为 $m+k/d=O(d^{-2})$。乘以 $c^2 W f(\log p-A)/S(r)$ 后，给定此前历史的估计均值为 $\int f\,d\sigma_r$，条件方差为 $O_{f,L}(r^{-4})$。

每组做 $n$ 次实验。由条件均值恒等式，中心化的加权估计是正交增量，组均值的条件方差为 $O_{f,L}(r^{-4}/n)$。取足够大的 $n=O_{f,L}(r^{-4}\epsilon^{-2})$，使误差超过 $\epsilon$ 的条件概率至多为 $1/8$。再取足够大的确定预算 $O(nd^{-2})$，由条件马尔可夫不等式，完整做完一组所需读数超过预算的概率至多为 $1/8$。达到预算时若本组尚未完成，则返回固定值。在给定此前各组历史的条件下，本组失败的概率至多为 $1/4$。记 $B$ 组各自的失败指示为 $J_b$。逐组取条件期望给出 $\mathbb E 2^{\sum_b J_b}\le(5/4)^B$，所以中位数失败的概率至多为 $(5/(4\sqrt2))^B$。取 $B=O(\log(1/\alpha))$ 即得上述确定上限。

对下界，取处处 $D=d$ 的二值读数。在全窗口的两个难分辨输入上，参考读数的律相同。信号概率为 $(1+d\widehat K_i(u))/2$，当 $r$ 充分小时均在 $[1/4,3/4]$ 内，任一允许查询上两者之差为 $O_{f,L}(d\epsilon r^2)$。若读数上限为 $N$，条件相对熵链式法则给出的总相对熵至多为 $O_{f,L}(Nd^2\epsilon^2r^4)$，涵盖自适应查询与提前停止。两个检验值相差 $3\epsilon$，代入上面的二元检验界即得匹配下界。在随机化素数 2 探针中，同次实验的所有新读数共享时间偏移时可用此上界。

### 一个谱序坐标比特改变最优读数成本 {#ou-zeta-signed-window-ordinate-bit}

在理想素数 2 探针中，置 $c_2=\log 2$、$b=h/2$。每次调用从宽度为 $1/2$ 的完整归一化 Poisson 谱律重新抽取带符号零点谱序坐标 $\Gamma$，保留重数。在抽取前从 $\{c_2-2h,c_2-h,c_2+h,c_2+2h\}\times\{\pm1\}$ 选取 $(s,q)$。实际延迟为 $s+\beta$ 时，返回符号 $Z$ 的条件均值为
$$
 C+By,\qquad C=\cos(\Gamma(s+\beta))\cos(\Gamma b),\qquad B=-q\sin(\Gamma(s+\beta))\sin(\Gamma b).
$$
信号取 $y=\widehat K(u)$，参考取 $y=1$。每次实验在已定频率 $u$ 与先前历史给定之后、抽取新设置之前确定偏移 $|\beta|\le b$。同一实验中各次新调用共享该偏移，条件独立性沿用对比度界的设定。控制器知道所选设置，频率按经典方式选择。在上述全窗口条件下，当 $h$ 趋零时，确定的最优调用预算为
$$
 \Theta_{f,L}\!\left(r^{-4}\epsilon^{-2}\log(1/\alpha)\right)
 \begin{cases}
 h^{-2}, & \text{仅取得测量符号},\\
 [h\log(1/h)]^{-1}, & \text{同时取得测量符号及抽取的谱序坐标}.
 \end{cases}
$$
由谱序坐标计算的一个辅助比特即可达到第二种阶数。预算含所有舍弃的调用。[素数 2 的受控读数](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

为得改进的上界，等概率选取 $s=c_2\pm2h$，并独立取公平符号 $q$。若 $1/10\le|\Gamma|b\le3/20$ 且 $|\sin(\Gamma s)|\ge1/3$，则接受该记录。按带重数的零点计数，高度与 $1/b$ 成固定比例的带内有 $b^{-1}\log(1/b)$ 阶的谱序坐标，每个质量与 $b^2$ 同阶，故该谱带概率为 $b\log(1/b)$ 阶。带内两个标称相位之差的绝对值为 $8|\Gamma|b\in[4/5,6/5]$，距 $\pi\mathbb Z$ 至少为 $4/5>2\arcsin(1/3)$，故至少一个设置可接受。记接受概率为 $p_h\asymp h\log(1/h)$。接受时返回 $-q\,\operatorname{sgn}(\Gamma)\operatorname{sgn}(\sin(\Gamma s))Z$。对 $q$ 取期望消去 $C$，而 $y$ 的乘子为 $\sin(|\Gamma|b)\operatorname{sgn}(\sin(\Gamma s))\sin(\Gamma(s+\beta))$，至少为 $\sin(1/10)(1/3-3/20)>0$。信号与参考在接受后有相同的 $(\Gamma,s)$ 分布。于是接受读数满足前一节的对比度条件，且下限为常数。给定实验的偏移，等待下一次接受的几何随机变量均值为 $1/p_h$，并与接受记录独立。参考游走直到停止的期望原始成本因此乘以 $1/p_h$。以原始调用数施加先前的分组截断，并取中位数。[零点计数与尾界](appendix-a-native-rh-global-observables.md)

实现单比特读出时，另取独立的公平符号 $\xi$，由探针返回一个比特，表示上述两个接受条件成立且 $\operatorname{sgn}(\Gamma)\operatorname{sgn}(\sin(\Gamma s))=\xi$。公平符号使接受概率减半，并保持接受后的 $(\Gamma,s)$ 条件分布。接受时返回 $-q\xi Z$，与上述修正符号相同。原始预算只需将常数加倍。

为得即使保留谱序坐标也成立的下界，固定 $\beta=0$，使用全窗口的两个难分辨输入。其坐标满足 $|y_i|\le1/2$ 和 $|y_1-y_0|=O_{f,L}(\epsilon r^2)$。由于 $C\pm B$ 都是余弦，$|C|+|B|\le1$。因此 $1-(C+By_i)^2\ge(1-|C|)/2$，而在 $|C|<1$ 时有 $B^2/(1-C^2)\le\sin^2(\Gamma b)$。在 $|C|=1$ 时两种符号律相同。Bernoulli 条件相对熵至多为 $|y_1-y_0|^2\sin^2(\Gamma b)$ 的常数倍。谱序坐标的律相同，且 $\mathbb E\sin^2(\Gamma b)=O(b\log(1/b))$。在低于 $1/b$ 的区间使用 $\sin^2(\Gamma b)\le b^2\Gamma^2$ 与累积零点计数，高于该高度时用 Poisson 质量尾界。对自适应调用累计条件相对熵，再检验相差 $3\epsilon$ 的目标，即得第二种阶数的下界。该比特由谱序坐标与控制选择计算，故同一下界适用。

丢弃谱序坐标时，八个随机设置给出与 $h$ 成正比的对比度下限，可用于上界。主奇响应的斜率为 $J>0$，光滑余项的导数在小 $h$ 下为 $O(h^3)$。为得下界，在记录中保留所选设置，并固定 $\beta=0$。每个设置的均值为 $[F_{1/2}(s+b)+F_{1/2}(s-b)]/2+q[F_{1/2}(s+b)-F_{1/2}(s-b)]y/2$。分布公式给出的 $F_{1/2}$ 在 $c_2$ 附近连续且局部 Lipschitz，故 $y$ 的乘子为 $O(h)$。首个正谱序坐标满足 $3\pi<c_2\gamma_1<7\pi/2$，其正质量蕴含 $|F_{1/2}(c_2)|<1$。当 $h$ 充分小时，两个难分辨输入的均值一致远离 $\pm1$。即使已知设置，每次调用的相对熵仍为 $O_{f,L}(h^2\epsilon^2r^4)$，同一二元检验给出第一种阶数的下界。[局部分布公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [谱序坐标界](appendix-a-transfer-spectrum.md#ou-finite-spectral-ordinate-boxes)

#### 有限零点截断下的单比特读数 {#ou-zeta-signed-window-ordinate-cutoff}

每次调用直接从归一化 Poisson 谱律在 $0<|\Gamma|\le H$ 上的条件分布抽样。沿用上面的目标、误差和共享时间偏移。置 $U=\min(H,1/(64h))$。当 $H$ 充分大且 $h$ 充分小时，保留完整谱序坐标所需的最优确定调用预算为
$$
\Theta_{f,L}\!\left(\frac{r^{-4}\epsilon^{-2}\log(1/\alpha)}{h^2 U\log U}\right).
$$
常数与 $H$ 和 $h$ 无关。探针返回测量符号 $Z$ 与接受比特 $\mathbf 1\{U/2<|\Gamma|\le U,\ \sin(c_2|\Gamma|)\ge1/8\}$，即可达到同阶预算。所有舍弃的调用都计入预算。取 $H=\infty$ 恢复完整谱律下的预算，接受规则仍只涉及高度不超过 $1/(64h)$ 的抽样。

由已冻结的经典 RH 输入，$x^\rho=\sqrt x\,e^{i\gamma\log x}$。[附录 C.1 的定底 Landau 公式](appendix-c.md#尖截断的陆道和)在 $x=2,4$ 给出 $\sum_{0<\gamma\le X} e^{ikc_2\gamma}=O(X)$，其中 $k=1,2$。在 $X=U$ 与 $U/2$ 处相减。谱带 $(U/2,U]$ 内按重数计算共有 $U\log U$ 阶的正零点。从中等概率取一个谱序坐标 $\gamma$，令 $V=\sin(c_2\gamma)$。则 $\mathbb E V=O(1/\log U)$，且 $\mathbb E V^2=1/2+O(1/\log U)$。当 $U$ 充分大，$\mathbb E V\ge-1/16$、$\mathbb E V^2\ge3/8$，所以 $\mathbb E\max(V,0)\ge(\mathbb E V^2+\mathbb E V)/2\ge5/32$。由 $\max(V,0)\le1$，可知至少 $1/28$ 的谱带零点满足 $V\ge1/8$。带内每个带符号零点按次计的质量与 $U^{-2}$ 同阶，因为截断前对应的质量有这一阶，截断区间的总质量介于某个固定正数与 $1$ 之间。故接受概率 $p\asymp(\log U)/U$。

固定标称位置 $s=c_2-2h$，每次独立等概率取移位符号 $q$。在接受区间内，
$$
|\Gamma|\,|s+\beta-c_2|\le 5/128,\qquad \sin(|\Gamma|(s+\beta))\ge11/128.
$$
又有 $hU/4<b|\Gamma|\le hU/2\le1/128$。接受时返回 $-qZ$。对 $q$ 取条件期望消去截距，留下 $y\sin(|\Gamma|(s+\beta))\sin(b|\Gamma|)$。因此接受后的信号与参考共享同一个对比度，其下限是 $hU$ 的固定正倍数。接受比特与 $q$、输入及偏移无关。每次请求一个接受读数时，给定此前已接受的记录，平均需要 $1/p$ 次原始调用。把这一期望成本计入前面的停止参考游走与分组上限，得到额外因子 $(hU)^{-2}/p\asymp(h^2 U\log U)^{-1}$。

下界沿用上面的全窗口难分辨输入，固定 $\beta=0$。在完整谱序坐标下，每次原始调用的相对熵为 $O_{f,L}(\epsilon^2r^4\,\mathbb E_H\sin^2(b\Gamma))$，其中 $\mathbb E_H$ 是对截断且归一化后的谱律取期望。当 $H\le1/(64h)$，用 $\sin^2(b\gamma)\le b^2\gamma^2$ 乘以 Poisson 权重，再按重数求和，得 $O(h^2H\log H)$。当 $H>1/(64h)$，完整谱律给出的 $O(h\log(1/h))$ 界除以截断区间的质量，仍为 $O(h^2 U\log U)$。对自适应记录用相对熵链式法则，再检验相差 $3\epsilon$ 的目标，得到匹配的下界。接受比特是完整谱序坐标的函数，同一下界由数据处理不等式给出。

#### 用同一信号态校准 {#ou-zeta-signed-window-adjacent-calibration}

即使每次调用都只能制备所选频率下的未知信号态，有限截断的调用预算仍为同一最优阶。沿用接受比特、时间偏移与谱律，取两个相邻设置 $s_1=c_2-2h$、$s_2=c_2-h$。每次调用独立等概率地选取设置下标 $j$ 与移位符号 $q$。给定 $\Gamma,\beta$，记 $Z$ 的条件均值为 $C_j-qD_jy$，其中
$$
C_j=\cos(\Gamma(s_j+\beta))\cos(\Gamma b),\qquad
D_j=\sin(\Gamma(s_j+\beta))\sin(\Gamma b).
$$
由 $s_2-s_1=2b$，余弦相减与正弦相加给出同一表达式
$$
C_1-C_2=D_1+D_2
=2\sin\bigl(\Gamma(s_1+b+\beta)\bigr)\sin(\Gamma b)\cos(\Gamma b).
$$
因此在 $s_1$ 取 $Z$、在 $s_2$ 取 $-Z$，对 $j,q$ 取平均后所得符号的均值为 $(D_1+D_2)/2$。符号 $-qZ$ 的均值为 $y(D_1+D_2)/2$。用不同的新调用生成这两种读数。在给定实验共享偏移的条件下，接受后得到独立的校准符号与信号符号。校准符号来自同一未知态，对 $q$ 取平均消除了它对 $y$ 的依赖。

接受比特只依赖谱序坐标。接受后，两个设置的实际相位与 $c_2|\Gamma|$ 相差都不超过 $5/128$，因而相应的正弦都至少为 $11/128$。又有 $hU/4<b|\Gamma|\le hU/2$，所以两路符号共享 $hU$ 阶的正对比度。等待接受的几何随机变量与接受读数独立，均值仍为 $1/p$。使用相同的停止参考游走和原始调用上限，即达前述预算。前一节的下界已覆盖可以另行制备参考态的较大过程类。[共享对比度的两路读数预算](#ou-zeta-signed-window-contrast-cost)

#### 哪些时间设置必须保密？ {#ou-zeta-signed-window-timing-visibility}

沿用已冻结的经典 RH 输入与上文的符号测量模型。隐藏偏移 $\beta\in[-b,b]$ 与本次新抽取的零点坐标独立。偏移律可以依赖查询频率、过去记录，以及标称位置 $s$ 或移位符号 $q$ 中的一项。偏移律能看到 $q$ 时，即使保留完整零点谱，带符号素数目标也可能无法识别。偏移律能看到 $s$ 而 $q$ 保密时，任意固定的非空有限截断仍可能使目标无法识别。这里 $r,\epsilon$ 充分小，阈值可依赖固定截断。若保留完整谱并在偏移确定后等概率抽取新的 $q$，单个标称位置 $s=2b$ 达到最优调用阶
$$
\frac{r^{-4}\epsilon^{-2}\log(1/\alpha)}{b\log(1/b)}
$$
其中常数对充分小的 $b>0$ 一致，成本以测量符号的探针调用次数计。在两个不可识别结论中，若偏移律可以区分制备类型，也允许调用参考态。

在保留谱序坐标 $\gamma$ 处，记 $a=\cos(b\gamma)$、$d=\sin(b\gamma)$。令 $\phi(\gamma)=\mathbb E e^{i\gamma\beta}$，$y=\widehat K(u)$，则测量符号的条件均值为
$$
\operatorname{Re}\bigl(e^{i\gamma s}\phi(\gamma)(a+iqyd)\bigr).
$$
取同一位移 $S=L+1$ 的两个恢复核。输入零取未修正核，输入一将其与修正核混合，修正核的权重是 $3\epsilon$ 除以两恢复核的目标差。两个输入的一阶绝对矩均为 $r$，目标相差 $3\epsilon$。未修正核的二次边缘给出 $A^2y_0\to(c/2)(S-x)^2$，在 $u=A+x$、$|x|\le L$ 上一致。故 $y_0,y_1\asymp r^2$，且 $y_0/y_1=1+O(\epsilon)$ 在整个查询窗口上一致。[全窗口下界](#ou-zeta-signed-whole-window)

若偏移律能看到 $q$，在输入 $\ell$ 处分别以概率 $(1+qy_{1-\ell})/2$ 和 $(1-qy_{1-\ell})/2$ 取偏移 $b$ 与 $-b$。两个输入在实部表达式中都有相同乘积 $(a+iqy_0d)(a+iqy_1d)$，对任意实数 $s,\gamma$ 均成立。

若偏移律能看到 $s$，且使用固定有限截断，在输入零采用均匀偏移律。记其在各个不同的正谱序坐标 $\gamma_i$ 处的矩为 $\phi_i^0$。对输入一规定
$$
\phi_i=e^{-i\gamma_i s}\bigl(\operatorname{Re}(e^{i\gamma_i s}\phi_i^0)
+i(y_0/y_1)\operatorname{Im}(e^{i\gamma_i s}\phi_i^0)\bigr).
$$
这些矩使两个 $q$ 取值及正负谱序坐标的条件均值均相同。矩相对 $\phi^0$ 的改变量为 $O(\epsilon)$，对 $s,u$ 一致。为实现这一改变量，令 $V$ 为各保留频率在偏移 $\beta$ 上的余弦和正弦组成的向量，$\bar V$ 和 $G$ 为其在均匀律下的均值和协方差。若这些函数的线性组合在区间上恒定，由指数频率互异及线性无关，所有系数均为零，故 $G$ 正定。令 $\Delta$ 为所需实矩增量向量，则相对均匀律的密度 $1+(G^{-1}\Delta)^{\mathsf T}(V-\bar V)$ 总质量为一，并恰好实现这些增量。对每个固定截断，只要 $\epsilon$ 充分小，密度就处处为正。

两种构造都使两个输入在每个观测到的谱序坐标处有相同的条件二值分布。若允许参考调用，在两个输入处对参考调用使用同一偏移律。逐次取条件期望，自适应记录的分布也完全相同。两个成功区间不相交，故最坏情形的失败概率至少为 $1/2$。

若每个标称位置满足 $|s|\le M$，有限截断的误差阈值可以显式给出。设截断内有 $m\ge1$ 个不同的正零点纵坐标，偏移律能看到 $s$，移位符号 $q$ 保密。则对充分小的 $r$，任意调用预算下的最坏失败概率至少为 $1/2$，只要
$$
0<\epsilon\le c_{f,L}[C(1+M/b)]^{-2m}.
$$
这里 $C$ 是绝对常数，$r$ 的小量条件只依赖固定的测试函数和窗口。由零点计数 $m\lesssim H\log(3+H)$ 可知，若要在误差 $\epsilon<c_{f,L}$ 下统一达到大于 $1/2$ 的成功概率，截断高度 $H$ 必须满足
$$
\log(c_{f,L}/\epsilon)\lesssim H\log(3+H)\log(2+M/b).
$$

令 $\nu$ 是 $[-b,b]$ 上的均匀概率测度，$\nu_s$ 是映射 $\beta\mapsto-2s-\beta$ 下的推前。令 $D=2m+1$、$\tau=b/D$，并取频率集 $\Omega=\{0,\pm\gamma_1,\ldots,\pm\gamma_m\}$。对 $t>b$，写成 $t=\beta_0+N\tau$，其中 $N=\lfloor(t+b)/\tau\rfloor$，$\beta_0\in[-b,-b+\tau)$。把 $z^N$ 除以以 $e^{i\omega\tau}$（$\omega\in\Omega$）为根的首一多项式，记余式为 $\sum_{j<D}q_{Nj}z^j$。若节点重合，仍按重数取根。共轭对称保证余式系数为实数，并给出
$$
e^{i\omega t}=\sum_{j<D}q_{Nj}e^{i\omega(\beta_0+j\tau)}
\qquad(\omega\in\Omega).
$$
右边的插值点均在 $[-b,0)$。对 $t<-b$ 将此式应用于 $-t,-\omega$，插值点反射到 $(0,b]$。原来就在 $[-b,b]$ 内的点直接保留。

在余式的 Newton 展开中，$z^N$ 的 $k$ 阶差商等于所有总次数为 $N-k$ 的 $k+1$ 元单项式之和。这由差商递推得到，并由连续性延拓到重合节点；单项式共有 $\binom Nk$ 项，且节点模长为一。每个次数为 $k$ 的 Newton 基多项式的系数绝对值之和至多为 $2^k$，所以
$$
\sum_{j<D}|q_{Nj}|\le\sum_{k<D}2^k\binom Nk
\le D[6e(1+M/b)]^{D-1}.
$$
最后一界使用外推部分的 $D\le N\le2D(1+M/b)$，以及 $\binom Nk\le(eN/k)^k$。

对 $t$ 按 $\nu_s$ 积分这些带符号的点替换。源区间长度为 $2b$，故每个外推分支至多经过 $2D+2$ 个源网格单元。在每个源单元内，固定插值下标的像是平移或反射，且不同下标落在不交的像单元内，端点除外。于是所得测度相对 $\nu$ 有实带符号密度 $w_s$，满足
$$
\|w_s\|_\infty\le1+(2D+2)D[6e(1+M/b)]^{D-1}.
$$
它在 $\Omega$ 上与 $\nu_s$ 的矩相同，特别地总质量为一。

令 $k=y_0/y_1$，在输入一使用相对 $\nu$ 的密度 $(1+k)/2+(1-k)w_s/2$。由 $|1-k|\le C_{f,L}\epsilon$ 和上述阈值，此密度与一的偏差至多为 $1/2$，且积分为一。反射矩为 $e^{-2i\omega s}\overline{\phi^0(\omega)}$，故这次混合恰好保留 $e^{i\omega s}\phi^0(\omega)$ 的实部，并将虚部乘以 $k$。因此每个可查询位置、零点和移位符号的条件二值分布都与输入零相同，前面的自适应检验论证适用。

##### 固定有限谱的尖锐半径 {#ou-zeta-signed-window-fixed-spectrum-radius}

固定一次查询的频率，比较两个正坐标 $0<y_0\le y_1\le1$。固定 $m$ 个不同的正零点纵坐标 $\gamma_j$，保留纵坐标、移位符号 $q$ 和测量符号 $Z$，允许 $[-M,M]$ 内全部标称位置，其中 $M>0$。偏移律仍可见 $s$，且先于本次移位符号及纵坐标的抽样确定。令 $\Delta_b$ 为使两组单次调用分布族在每个位置均相交的 $1-y_0/y_1$ 的上确界。实现相交的两条偏移律可以随位置和输入变化。

令 $N=2m$，$x_j=\gamma_j^2$，并令 $\ell_j$ 为节点 $x_j$ 上的拉格朗日基多项式。定义
$$
F(t)=1-\sum_j\ell_j(0)\cos(\gamma_j t),
\qquad a=\frac{\prod_j\gamma_j^2}{N!},
\qquad A=\max_{|s|\le M}|F(2s)|.
$$
则 $A>0$，且
$$
\lim_{b\downarrow0}\frac{\Delta_b}{b^{2m}}
=\frac{2^{3-2m}a}{A}.
$$

对充分小的 $b$，各保留纵坐标处的 $\sin(b\gamma_j)$ 和 $\cos(b\gamma_j)$ 均非零。比较两个移位符号下的条件均值，得到 $e^{is\gamma_j}\phi_i(\gamma_j)$ 的实部相等，输入一的虚部等于输入零的虚部乘 $k=y_0/y_1$。等价地，输入一的矩等于输入零的偏移律与其在 $t\mapsto-2s-t$ 下的像按权重混合后的矩，其中反射分量权重为 $(1-k)/2$。

$1,\cos(\gamma_jt),\sin(\gamma_jt)$ 的实线性组合由零点处的 $N$ 次泰勒多项式确定。偶次系数对应节点 $0,x_1,\ldots,x_m$ 的范德蒙德系统。奇次系数从各正弦项提出因子 $\gamma_j$ 后，对应节点 $x_1,\ldots,x_m$ 的范德蒙德系统。对 $1\le r\le N$，令 $f_r$ 的泰勒多项式为 $t^r$。插值给出 $\sum_j\ell_j(0)x_j^d$ 在 $d=0$ 时为一，在 $1\le d<m$ 时为零。在 $d=m$ 时，从 $x^m$ 减去 $\prod_j(x-x_j)$ 得到插值多项式，因此该和等于 $(-1)^{m+1}\prod_jx_j$。所以 $F(t)=a t^N+O(t^{N+2})$，$f_N=F/a$，且 $A>0$。

同一个矩也给任意可行的 $\lambda=(1-k)/b^N$ 提供上界。固定 $0<s_*\le M$ 使 $F(-2s_*)>0$。两条偏移律的 $F$ 矩均为 $O(b^N)$。二者的 $F$ 矩之差等于 $(1-k)/2$ 乘以 $F(-2s_*-t)-F(t)$ 在输入零下的期望。对充分小的 $b$，这个期望有正的常数下界。因此所有可行的 $\lambda$ 一致有界。

取缩放坐标 $\Phi_b(t)=(b^{-r}f_r(t))_{r=1}^N$。矩凸包 $K_b=\operatorname{conv}\Phi_b([-b,b])$ 收敛到 $x\in[-1,1]$ 对应的多项式曲线 $(x,x^2,\ldots,x^N)$ 的凸包 $K$。另外取混合向量
$$
(1-\lambda b^N/2)\Phi_b(bx)+(\lambda b^N/2)\Phi_b(-2s-bx),
\qquad -1\le x\le1,
$$
的凸包 $L_{b,s,\lambda}$。两分布族相交当且仅当 $K_b$ 与该凸包相交。反射分量在 $r<N$ 的坐标趋于零，在末坐标趋于 $\lambda F(2s)/(2a)$。收敛对 $x$、$s$ 和有界的 $\lambda$ 一致，取凸包后得到豪斯多夫距离下的同样收敛。

差体 $K-K$ 与末坐标轴的交为 $[-D,D]e_N$，其中 $D=2^{2-N}$。对两个低阶矩相同的概率律，其 $N$ 阶矩之差等于首一切比雪夫多项式 $2^{1-N}T_N$ 的积分之差。该多项式的一致范数为 $2^{1-N}$，给出上界。取 $T_N$ 按序排列的极值点 $z_0<\cdots<z_N$ 达到等号。由拉格朗日插值的最高次项系数，权重 $w_j=1/\prod_{i\ne j}(z_j-z_i)$ 对低于 $N$ 次的单项式求和为零，对 $z^N$ 求和为一。权重符号与 $T_N(z_j)$ 一致，绝对值之和为 $2^{N-1}$。分别归一化其正负两部分即得矩差为 $D$ 的两条概率律。

任取 $N+1$ 个不同点，范德蒙德行列式表明其多项式矩向量仿射无关，因此 $K$ 满维。差体包含原点邻域内的一个球。由凸性，$(-D,D)e_N$ 内任意闭子线段上的各点均为差体内同一正半径的球心。若 $\lambda<2aD/A$，所有极限差体 $K-K-(\lambda F(2s)/(2a))e_N$ 因而包含原点邻域内的同一个球。支撑函数一致收敛，所以对充分小的 $b$ 和全部位置，$0\in K_b-L_{b,s,\lambda}$。反过来，选取达到 $A$ 的位置，沿任意有界的可行 $\lambda$ 序列取极限。极限差体包含零，故 $\lambda A/(2a)\le D$。这就给出所述公式。

##### 端点设置与增长截断 {#ou-zeta-signed-window-joint-cutoff}

*手工推导。* 设 $H$ 是不同保留纵坐标的上界，令 $d=2m+1$，记上节的首项系数为 $\lambda_*=2^{3-2m}a/A$。若 $2MH\le d/2$，则 $|F(2s)|$ 在 $[-M,M]$ 上仅在端点 $s=\pm M$ 达到最大值。令 $\rho=2MH/d$ 和 $\sigma^2=\sum_j\gamma_j^2/((m+1)d)$，则

$$
2M^2\sigma^2(1-\rho^2)
\le\log\!\left(\frac{\lambda_*(2M)^{2m}}{2^{3-2m}}\right)
\le2M^2\sigma^2(1+4\rho^2).
$$

在 $\lambda_*$ 的定义中，仍是先固定保留谱再取 $b\downarrow0$。对高度 $H$ 以下的实际 zeta 截断谱，在冻结的 RH 下，每个固定 $M>0$ 在充分大的 $H$ 均满足端点结论。此时上式的对数为 $2M^2\sigma^2(1+O_M((\log\log H)^{-2}))$。

令 $x_0=0$，取概率单纯形上的均匀比例向量 $(P_0,\ldots,P_m)$，置 $X=\sum_{j=0}^m P_jx_j$。取独立的 $U$，其密度在 $[-1,1]$ 上与 $(1-u^2)^{m-1}$ 成正比，并令 $h(z)=\mathbb E\cos(zU)$。则

$$
F(t)=a t^{2m}G(t),\qquad
G(t)=\mathbb E h(t\sqrt X),\qquad
\sigma^2=\frac{\bar x}{d},\qquad \bar x=\mathbb E X.
$$

对 $g(x)=\cos(t\sqrt x)$ 应用插值余项，得 $F(t)=(-1)^m(\prod_{j=1}^m x_j)g[x_0,\ldots,x_m]$。差商等于 $\mathbb E g^{(m)}(X)/m!$。对单项式 $x^{m+k}$，这一关系由单纯形矩与节点的 $k$ 次完全齐次对称多项式得到。将其逐项用于幂级数得到 $g$ 的公式。利用贝塔矩 $\mathbb E U^{2k}=(1/2)_k/(m+1/2)_k$ 逐项求导，得到 $g^{(m)}(x)=(-1)^m m!t^{2m}h(t\sqrt x)/(2m)!$。

分部积分得到 $h''+(d-1)h'/z+h=0$。在 $h>0$ 的区间令 $q=-h'/h$，则

$$
q'=q^2-(d-1)q/z+1,\qquad
q(z)=z/d+z^3/(d^2(d+2))+O(z^5).
$$

固定 $0<Z_0\le d/2$ 并令 $K=2/(1+\sqrt{1-4Z_0^2/d^2})$。$z/d$ 和 $Kz/d$ 分别是 $(0,Z_0]$ 上的下解和上解。上解残差为 $K-1-K^2z^2/d^2\ge0$，下解残差为 $-z^2/d^2$。零点处的展开给出初始顺序。比较原理夹住 $q$，积分得到
$$
e^{-Kz^2/(2d)}\le h(z)\le e^{-z^2/(2d)},\qquad
-z h'(z)\le (Kz^2/d)h(z).
$$
正下界排除了该区间内的第一个零点。

对 $0<t\le2M$，取 $Z_0=tH$ 和 $c=t^2/(2d)$。Jensen 不等式给出 $G(t)\ge e^{-Kc\bar x}$，其中 $K-1\le4(tH/d)^2$。为证上界，令 $E_j$ 为独立的均值一指数变量。它们的和 $T$ 的均值是 $n=m+1$，且独立于单纯形上的均匀比例 $(E_j/T)$。对比例条件化并用 Jensen 不等式，得到
$$
\mathbb E e^{-c(X-\bar x)}
\le \mathbb E e^{-(c/n)\sum_j E_j(x_j-\bar x)}
=\prod_{j=0}^m(1+c(x_j-\bar x)/n)^{-1}.
$$
乘积的对数至多为 $c^2H^2\bar x/n$。各移量之和为零，绝对值至多为 $1/4$，且满足 $-\log(1+u)+u\le u^2$。结合 $h(t\sqrt X)\le e^{-cX}$，得到 $\log G(t)$ 介于 $-c\bar x(1+4(tH/d)^2)$ 与 $-c\bar x(1-(tH/d)^2)$ 之间。由于 $K\le2$，还得到 $-tG'(t)\le(d/2)G(t)$。因此 $F$ 在 $(0,2M]$ 上为正且严格增加。首式中的归一化系数等于 $1/G(2M)$，由此得所述界。

再设 $0<b\le M/2$、$bH<\pi/2$，且 $(2M+b)H\le d/2$。精确隐藏半径满足

$$
\log\Delta_b=-2m\log(M/b)+O(m).
$$

误差常数对纵坐标集合一致，且为绝对常数。前面构造的带符号密度给出 $\Delta_b\ge1/(1+\sup_s\|w_s\|_\infty)$，因为相对差 $\delta=1-y_0/y_1$ 可由非负概率密度 $1+\delta(w_s-1)/2$ 实现。为证上界，取 $s=M$ 和 $B=2M-b$。若两条观测律匹配，输入一的直接 $F$ 矩至多为 $F(b)$。由输入零的直接和反射部分给出的混合矩至少为 $\delta F(B)/2$，因为 $F$ 在 $[0,2M+b]$ 上非负且递增。故 $\Delta_b\le2F(b)/F(B)$。$G$ 的界给出 $F(b)/F(B)\le(b/B)^{2m}e^{d/4}$。将此式与密度下界及 $M/b\ge2$ 合用，得到对数估计。

对于满足 $\delta>2F(b)/F(B)$ 的两个已知坐标，可以在 $s=M$ 按观测到的绝对纵坐标编号 $J$、它的概率 $p_J>0$ 和两个符号构造统计量

$$
W_*=1-\frac{\ell_J(0)}{p_J}\left(
\frac{\cos(M\gamma_J)}{\cos(b\gamma_J)}Z
-\frac{\sin(M\gamma_J)}{y_1\sin(b\gamma_J)}qZ\right).
$$

其条件均值在输入一下至多为 $F(b)$，在输入零下至少为 $\delta F(B)/2$。这是因为对移位符号的对比除以 $y_1$ 后，旋转矩的虚部乘以 $y_0/y_1$，实部保持不变。令 $g=\delta F(B)/2-F(b)>0$，并在有限观测字母表上取 $D_*=\sup|W_*-1|$。以两个均值界的中点为阈值检验样本平均，由条件 Hoeffding 不等式得 $n$ 次调用后的错误概率至多为 $\exp(-ng^2/(8D_*^2))$。偏移律可依赖既往的观测记录。

对实际 zeta 谱，Riemann–von Mangoldt 公式给出按重数计的零点个数为 $H\log H$ 量级。冻结模块 `D5.S3.Zeros.GRH` 中的定理 `riemannHypothesis` 提供使用下述估计所需的 RH。该估计 $S(t)=O(\log t/\log\log t)$ 将高度 $H$ 以下的每次跳跃控制在 $O(\log H/\log\log H)$。故 $m\gg H\log\log H$。这给出固定 $M$ 时的端点结论，并使联合估计在充分大的 $H$ 上对 $0<b\le1/H$ 一致成立。 [经典 RH 冻结声明](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json) · [Carneiro、Chandee 与 Milinovich 的定理 2](https://doi.org/10.1007/s00208-012-0876-z)

##### 用间距受控的实际零点检验 {#ou-zeta-signed-window-spaced-ordinate-test}

*手工推导。* 若保留谱中有十分接近的零点，可以只对间距受控的一组纵坐标构造端点统计量。沿用上节的私有移位符号模型，固定 $M>0$，在同一查询频率上比较两个指定坐标 $0<y_0<y_1\le1$。取 $0<b\le M/2$，记 $\delta=1-y_0/y_1$。存在只依赖 $M$ 的整数 $J\ge1$。令
$$
h=\frac1{16M},\qquad
n=\max\!\left(J+1,\left\lceil\frac{\log(4/\delta)}{2\log(M/b)}\right\rceil\right),
\qquad H_n=h(J+n+1).
$$
若 $bH_n\le1$，且使用全 Poisson 加权纵坐标律或将其条件化到 $0<|\Gamma|\le H$、其中 $H\ge H_n$，则在单个标称设置 $s=M$ 可用如下次数的调用达到最大错误率 $0<\alpha\le1/8$。
$$
C_M n^{4J+8}C_0^n(b y_1\delta)^{-2}\log(1/\alpha).
$$
这里 $C_0$ 为绝对常数。偏移律仍可以依赖既往观测。

固定长度的零点计数给出所需选点。按重数计，长度 $h/4$ 的开区间 $(t-h/8,t+h/8)$ 内的零点个数等于 $(h/(8\pi))\log t+o(\log t)$。主项来自 Riemann–von Mangoldt 公式。冻结 RH 与上节引用的 $S(t)$ 界使两端误差为 $o(\log t)$，在端点处取区间内侧的极限。因此存在 $J$，使中心为 $h(J+j)$ 的每个此类区间都有实际正纵坐标。对 $1\le j\le n$ 各选一个 $\gamma_j$。它们互异，且 $hj\le\gamma_j\le H_n\le2hn$。由 $(2M+b)H_n\le5n/16<(2n+1)/2$，可以在所选子谱上采用上节的端点检验。

在所选记录上使用上节的 $W_*$，其中 $\ell_j$ 在所选平方纵坐标上插值，$p_j$ 为实际采样律下的绝对纵坐标概率，包含两种符号和全部重数。其余记录的统计量取一。取条件期望时，$1/p_j$ 与所选记录的概率相消，因此校正项仍积分为所选模态的求和，常数项仍为一。由此保留上节对两个输入的条件均值界，每次调用都计入预算。

令 $B=2M-b$，并在所选谱上定义 $F,a,G$。因为 $B\ge3M/2$ 且 $e^{3/8}<3/2$，上节的比值估计给出 $F(b)/F(B)\le(b/B)^{2n}e^{(2n+1)/4}\le(b/M)^{2n}\le\delta/4$。另一方面 $a\ge h^{2n}(n!)^2/(2n)!\ge(h/2)^{2n}$，且 $G(B)\ge e^{-(2n+1)/4}$。由 $Bh/2\ge3/64$，得 $F(B)\ge c_0^n$，其中 $c_0>0$ 是绝对常数。因此两条条件均值界相隔至少 $\delta c_0^n/4$。

插值权重只用到入选零点的间距。在未平移的节点 $j^2$ 上，零处的绝对拉格朗日系数为
$$
\prod_{k\ne j}\frac{k^2}{|k-j|(k+j)}
=\frac{2(n!)^2}{(n-j)!(n+j)!}\le2.
$$
将 $j$ 替换成 $J+j$，分母各因子不减，分子乘积至多增大 $\prod_{k=1}^n(1+J/k)^2\le C_J n^{2J}$ 倍。再写 $\gamma_j/h=J+j+e_j$，其中 $|e_j|\le\varepsilon=1/8$。每个分子因子至多增大 $(1+\varepsilon/(J+k))^2$ 倍，分母的两类因子分别至少保留比例 $1-2\varepsilon/|k-j|$ 和 $1-2\varepsilon/(2J+k+j)$。用 $\log(1+u)\le u$ 和 $-\log(1-u)\le2u$，这三项的对数损失分别不超过调和和的 $2\varepsilon$、$8\varepsilon$ 和 $4\varepsilon$ 倍。故 $|\ell_j(0)|\le C_J n^{2J+2}$。

全 Poisson 律的归一化常数有限，截断条件化只会提高每个被保留纵坐标的概率。因此 $p_j\ge c/(1+\gamma_j^2)$，从而 $p_j^{-1}\le C_M n^2$。由于 $bh\le b\gamma_j\le1$，分母中的正弦至少为 $bh\sin(1)$，余弦至少为 $\cos(1)$。上节的统计量范围遂满足 $D_*\le C_M n^{2J+4}/(b y_1)$。将这一范围和均值间隔代入条件 Hoeffding 界，取整数调用数即得所述上界。给定入选纵坐标及其采样概率后，这一预算计算测量调用。

##### 用交替相位检验 {#ou-zeta-signed-window-alternating-phase}

*手工推导。* 改取 $h=\pi/(2M)$，选充分大的偶数 $J\ge2$，使以 $h(J+j)$ 为中心、半径 $h/8$ 的每个区间含有一个正纵坐标。给定 $0<b<1/(eh)$，取

$$
n=\max\!\left(J+1,\left\lceil\frac{\log(16/\delta)}{2\log(1/(ehb))}\right\rceil\right),
\qquad H_n=h(J+n+1).
$$

设 $bH_n\le1/2$，且抽样律保留到高度 $H_n$。只用设置 $s=M$，就能以 $O_M((by_1\delta)^{-2}\log(1/\alpha))$ 次确定预算调用达到最大错误率 $0<\alpha\le1/8$。

在前 $n$ 个区间各选一个 $\gamma_j$。用上文的插值多项式 $F(t)=1-\sum_j\ell_j(0)\cos(\gamma_j t)$，记 $L=1+\sum_j|\ell_j(0)|$。由上文的单纯形与 beta 分布表示及 $H_n\le2hn$，当 $|\beta|\le b$ 时，$0\le F(\beta)\le (bH_n)^{2n}/(2n)!\le(ehb)^{2n}\le\delta/16$。反射相位 $(2M+\beta)\gamma_j$ 离 $\pi(J+j)$ 不超过 $\pi/8+1/2<\pi/3$。又有 $\operatorname{sgn}\ell_j(0)=(-1)^{j-1}$，所以 $-\ell_j(0)\cos((2M+\beta)\gamma_j)\ge|\ell_j(0)|/2$，进而 $F(2M+\beta)\ge L/2$。

用得分 $W_*/L$，未入选观测的得分为 $1/L$。固定当前偏移时，输入一的均值为 $F(\beta)/L$，输入零的均值为 $[(1-\delta/2)F(\beta)+(\delta/2)F(2M+\beta)]/L$。因此给定历史的两种均值分别至多为 $\delta/16$、至少为 $\delta/4$。在入选纵坐标上，$W_*$ 的括号因子绝对值至多为 $C/(by_1\gamma_j)$。由 $p_j^{-1}\le C(1+\gamma_j^2)$、$\gamma_j\ge h$，非常数项的二阶矩至多为 $C_M(by_1)^{-2}\sum_j\ell_j(0)^2/L^2\le C_M(by_1)^{-2}$。

若条件方差至多为 $V$，以 $\delta/8$ 判定一组调用的均值，出错时，中心化增量之和的绝对值至少为组长乘以 $\delta/16$。给定组开始时的历史，这些增量正交。切比雪夫不等式给出，组长 $\lceil 1024V/\delta^2\rceil$ 时条件错误率至多为 $1/4$。记每组的错误指示为 $E_i$，则 $3^{E_i}$ 的条件期望至多为 $3/2$。迭代并用马尔可夫不等式，$K$ 组中至少半数出错的概率至多为 $(\sqrt3/2)^K$。这给出所述调用界，也允许偏移律随观测历史变化。

##### 保留纵坐标频带上的最优调用阶 {#ou-zeta-signed-window-high-band-cost}

*手工推导。* 令 $U=\min(H,(2b)^{-1})$，全谱 Poisson 律取 $H=\infty$。固定 $\kappa>0$。当 $U$ 充分大且 $\delta\ge b^\kappa$ 时，同一对指定标量输入在最大错误率 $0<\alpha\le1/8$ 下的最优确定调用预算的阶为

$$
\frac{\log(1/\alpha)}{y_1^2\delta^2 b^2 U\log U}.
$$

单个端点设置 $s=M$ 达到此阶。下界允许自适应选择标称设置。

固定偶数 $n\ge2$，使 $n-1>\kappa$。在 $[U/2,U]$ 内把相邻的 $n$ 个相位区间分成互不相交的组，每组首中心为 $h$ 的奇数倍。区间半径仍为 $h/8$，组数 $G\asymp_{M,n}U$。相同的定长区间计数给出，每个区间在整个频带上一致地含有 $\asymp_M\log U$ 个按重数计的纵坐标。两种抽样律下，各区间概率 $P_{gj}\asymp_M\log U/U^2$，因为归一化常数介于一个固定零点的贡献和完整 Poisson 质量之间。

每组在各区间内独立地按该区间的条件抽样律选一个节点。每种所得多项式都满足 $F(2M+\beta)\ge L/2$ 及 $0\le F(\beta)\le (bU)^{2n}/(2n)!$。每个平方节点至少为 $U^2/4$，且 $|\gamma_k^2-\gamma_1^2|\le2Uh(n+1)$。故 $L\ge|\ell_1(0)|\ge[U/(8h(n+1))]^{n-1}$。这给出 $F(\beta)/L\le C_{M,n}b^{n-1}(bU)^{n+1}$，在 $U$ 充分大时至多为 $\delta/16$。

合并得分的常数项为 $G^{-1}\sum_g\mathbb E(1/L_g)$。若观测落入区间 $(g,j)$，用观测纵坐标作该节点，并从相应区间条件律独立抽取同组其余节点。减去 $\ell_j(0)/(G L_g P_{gj})$ 乘以 $W_*$ 的同一个括号因子。若未落入这些区间，保留常数项。取期望时区间概率 $P_{gj}$ 抵消，且观测纵坐标服从所需的条件律。条件均值因此是对组和节点选择的归一化均值再取平均，在输入一至多为 $\delta/16$，在输入零至少为 $\delta/4$。对辅助抽样取平均可得到确定得分。

在该频带上，括号因子的绝对值至多为 $C/(bUy_1)$。每次调用最多有一个非常数项。条件方差上界为

$$
\frac{C}{G^2(bUy_1)^2}\sum_{g,j}\frac{\mathbb E(\ell_j(0)^2/L_g^2)}{P_{gj}}
\ \le\ \frac{C_{M,n}}{b^2 y_1^2 U\log U},
$$

这里每组均有 $\sum_j\ell_j(0)^2/L_g^2\le1$。前述分组论证给出调用上界。

求下界时，每一设置在两种输入下都使用相同的独立均匀偏移，支撑为 $[-b,b]$。令 $t=b|\Gamma|$、$v=s|\Gamma|$、$c_t=\sin(t)/t$。二元均值为 $u_i=c_t(\cos t\cos v-qy_i\sin t\sin v)$。当 $0<t\le1/2$ 时，令 $R=\cos t\sin v+qy_0\sin t\cos v$。由正交旋转可得 $1-u_0^2\ge 1-c_t^2+c_t^2R^2$。此时 $1-c_t^2\ge c t^2$，$c_t$、$\cos t$ 有正下界，且 $\cos t|\sin v|\le |R|+t$。故分母至少为常数乘以 $\sin^2 v$，而 $|u_1-u_0|\le y_1\delta t|\sin v|$。二元散度至多为 $(u_1-u_0)^2/(1-u_0^2)$，并在 $\sin v=0$ 时为零。当 $t\ge1/2$ 时，$\sup|c_t|<1$，散度至多为 $C(y_1\delta)^2$。

取平均后，每次调用散度至多为 $C y_1^2\delta^2 b^2 U\log U$。在高度 $U$ 以下，$t^2$ 的 Poisson 加权期望至多为 $C b^2 N(U)\ll b^2 U\log U$。若抽样律延伸到 $U=(2b)^{-1}$ 以上，分部求和给出同阶的尾部质量 $O(\log U/U)$。自适应观测记录的散度链式法则把 $N$ 次调用的散度控制在单次上界的 $N$ 倍。若记录散度为 $D$，詹森不等式给出亲和度至少为 $e^{-D/2}$。由亲和度控制总变差可得最大测试错误率至少为 $e^{-D}/4$，从而得到调用下界。

##### 增长分组与一个纵坐标编码位 {#ou-zeta-signed-window-growing-groups}

*手工推导。* 固定 $A>0$。当 $U$ 充分大且 $\delta\ge b^{(\log U)^A/4}$ 时，前述最优调用阶仍成立。除 $q,Z$ 外，每次调用只需一个利用独立共享随机性编码的纵坐标位。

取不超过 $(\log U)^A$ 的最大偶数 $n$。取半径为 $r=C/\log\log U$、中心为 $hk+\theta_\ell$ 的区间，其中平移量 $\theta_\ell$ 在 $[-h/16,h/16]$ 内相隔 $3r$。只保留完全落在 $[U/2,U]$ 的区间。$K\asymp_M1/r$ 个平移量给出两两不交的区间。由两个端点的 $S(t)$ 界，每个区间的零点数为 $(r/\pi)\log U+O(r)+O(\log U/\log\log U)$。固定充分大的 $C$ 后，每个区间的 Poisson 概率与 $(\log U)/(K U^2)$ 同阶。对每个平移量，取所有起始指标为奇数的连续 $n$ 区间组。由 $n=o(U)$，共有 $G\asymp_M KU$ 组。因为 $r+|\theta_\ell|\le h/8$，仍有 $F(2M+\beta)/L\ge1/2$。

在精确中心 $\nu_j=a+h(j-1)$ 处，$a\asymp U$，记 $P=\prod_k\nu_k^2$。插值系数的绝对值为

$$
\frac{P}{\nu_j^2 h^{n-1}(j-1)!(n-j)!\prod_{k\ne j}(\nu_k+\nu_j)}.
$$

用 $a^2$ 替代 $\nu_j^2$、用 $2a$ 替代每个和因子，对数改变 $O_M(n^2/U)$，剩下一个公共因子乘以 $\binom{n-1}{j-1}$。每个节点的位移至多为 $r$ 时，分子与和因子的对数变化共为 $O(nr/U)$。差因子的变化在 $k\ne j$ 上求和 $r/(h|k-j|)$，给出 $O_M(r\log n)$。当 $n\le(\log U)^A$ 时，这些误差一致有界。除以 $L$ 得 $|\ell_j(0)|/L\le C_{M,A}2^{1-n}\binom{n-1}{j-1}$。由前述直接项计算，

$$
0\le F(\beta)/L\le b^{n-1}(bU)^{n+1}\frac{(8h(n+1))^{n-1}}{(2n)!}\le (C_Mb)^{n-1}\le\delta/16.
$$

最后两步使用 $(2n)!\ge(2n/e)^{2n}$、$bU\le1/2$，以及 $U$ 充分大时的 $n-1\ge(\log U)^A/2$ 和 $\log(1/(C_M b))\ge3\log(1/b)/4$。

对所有组和节点选择平均归一化得分。观测落入某个区间时，将包含它的各组贡献相加，在每组的其余节点上平均系数。对固定区间，每个组内位置 $j$ 至多出现一次，二项式界给出归一化系数绝对值之和的一致上界。除以 $G$ 和区间概率后，单次调用的修正项绝对值至多为 $C_{M,A}/(b y_1\log U)$，并且只支撑在总概率为 $O(\log U/U)$ 的区间内。平均后仍保持均值分离，方差为 $O(1/(b^2y_1^2U\log U))$。分组检验和均匀偏移的信息界分别给出上下界。

将合并后的确定得分写成 $c-Z[f_0(\gamma)+qf_1(\gamma)]$，其中 $\gamma=|\Gamma|$，两系数函数的绝对值均由 $D\ll1/(b y_1\log U)$ 控制。偏移选定后，独立抽取共享公平随机量 $J\in\{0,1\}$ 与 $R\in\{-1,1\}$。若落入入选区间，以概率 $1/2+R f_J(\gamma)/(2D)$ 将纵坐标位 $B_{\rm bit}$ 置为一，区间外置为零。给定 $\gamma,q,Z$，$4DRB_{\rm bit}Zq^J$ 的条件期望为 $Z[f_0(\gamma)+qf_1(\gamma)]$。再对纵坐标取平均，给定历史的二阶矩至多为 $16D^2$ 乘以频带概率。编码得分因而达到相同调用上界，完整纵坐标观测的下界也适用。

##### 未知标量的估计 {#ou-zeta-signed-window-unknown-scalar}

*手工推导。* 在相同标量模型中，设 $y\in[-1,1]$ 未知。当 $U$ 充分大、$b^{(\log U)^A/4}\le\varepsilon\le1/8$、$0<\alpha\le1/8$ 时，以至多 $\alpha$ 的失败概率把 $y$ 估到绝对误差 $\varepsilon$，其最优确定调用预算的阶为

$$
\frac{\log(1/\alpha)}{\varepsilon^2b^2U\log U}.
$$

按目标差 $\varepsilon$ 选择增长组并固定 $s=M$。把为参考值 $v>0$ 设计的得分写成 $c-A_0-B_0/v$，其中 $A_0=Zg_0(\gamma)$、$B_0=qZg_1(\gamma)$、$g_0=f_0$、$g_1=v f_1$。系数只依赖频带和抽样参数，绝对值均由 $D_0\ll1/(b\log U)$ 控制。令 $r_0,\rho$ 为给定历史的直接与反射归一化均值。由 $|F|\le L$ 及上述界，$0\le r_0\le\varepsilon/16$、$1/2\le\rho\le1$。端点得分的余弦恒等式给出

$$
a=\mathbb E[c-A_0\mid\mathrm{past}]=(r_0+\rho)/2,\qquad
\mathbb E[B_0\mid\mathrm{past}]=y(a-r_0).
$$

改用 $g_J,D_0$ 做相同编码。估计量 $4D_0 R B_{\rm bit}Z\mathbf 1_{\{J=0\}}$ 和 $4D_0 R B_{\rm bit}qZ\mathbf 1_{\{J=1\}}$ 分别具有 $A_0,B_0$ 的条件均值，各自的条件方差为 $O(1/(b^2U\log U))$。对每组调用，分别对 $c$ 减第一估计量和第二估计量取样本均值。条件切比雪夫不等式和并合界保证，当组长为 $\lceil C_{M,A}/(\varepsilon^2b^2U\log U)\rceil$ 时，两均值与相应可预测均值的组平均同时相差至多 $\varepsilon/16$ 的条件概率至少为 $3/4$。在该事件上，第一均值至少为 $1/4-\varepsilon/16>1/8$，第二均值减去 $y$ 乘以第一均值的绝对值至多为 $3\varepsilon/16$，故比值与 $y$ 相差至多 $\varepsilon$。将比值裁剪到 $[-1,1]$，分母至多为 $1/8$ 时取零。用前述条件分组错误界，取 $O(\log(1/\alpha))$ 组的中位数。

求下界时取 $y_0=1/2$ 和 $y_1=1/2+3\varepsilon$。两者的 $\varepsilon$ 成功区间不交。均匀偏移的信息界只用两者的绝对差。即便观测完整纵坐标并自适应选择设置，每次调用的散度仍至多为 $O(\varepsilon^2b^2U\log U)$。相同的两点论证给出下界。

##### 完整谱读出的恢复 {#ou-zeta-signed-window-full-spectrum-recovery}

为证明 $q$ 保密时完整谱下的上界，令 $x=(s+\beta)/b\in[1,3]$，取固定整数 $m>3$，使用半整数频率格 $\xi_n=(n+\tfrac12)\pi/m$，$n\ge0$。取 $\delta>0$，使谱带 $|\lambda-\xi_n|<\delta$ 互不相交，$e^{m\delta}-1<1$，且每个谱带上 $|\sin\lambda|\ge\tfrac12\sin(\pi/(2m))$。在重标频率 $\lambda=b\gamma$ 下，每带至少有 $M\asymp b^{-1}\log(1/b)$ 个按重数计的实际正零点。零点计数增量的主项至少为 $b^{-1}\log((n+1)/b)$ 的常数倍，端点误差为 $O(\log((n+1)/b))$。从每带选出 $M$ 个零点记录，编号为 $k=1,\ldots,M$。

固定 $k$ 时，$\lambda_{nk}$ 对应的归一化余弦函数是 $L^2(0,m)$ 上半整数余弦正交归一基的扰动。在合成算子的泰勒展开中，由相应半整数余弦或正弦系的正交归一性及 $\|x^j\|_\infty=m^j$，第 $j$ 阶项的算子范数至多为 $(m\delta)^j/j!$。总扰动范数至多为 $e^{m\delta}-1$，所以合成算子可逆，逆算子的范数有统一上界。将 $\min(x,1)$ 的导数在扰动余弦系中展开，记系数为 $a_{nk}$，则 $\sum_n|a_{nk}|^2\le C_m$ 对 $k$ 一致。从零积分是从 $L^2(0,m)$ 到 $C([0,m])$ 的连续映射，故 $\sum_n(a_{nk}/\lambda_{nk})\sin(\lambda_{nk}x)=1$ 在 $[1,3]$ 上一致收敛。

给定谱序坐标的绝对值，在其重数内均匀选取一个记录编号。选中的记录 $(n,k)$ 的概率 $p_{nk}$ 与 $(\gamma_{nk}^2+1/4)^{-1}$ 成正比。在该记录上取读数
$$
-qZ\,\frac{a_{nk}}{M p_{nk}\lambda_{nk}\sin\lambda_{nk}}
$$
其余记录取零。给定该零点记录及当前偏移，对 $-qZ$ 取期望得到 $y\sin(\lambda_{nk}x)\sin\lambda_{nk}$。对 $M$ 个积分级数取平均，得到读数均值 $y$。不同零点记录对应互斥事件，而 $p_{nk}\lambda_{nk}^2\gtrsim b^2$，故读数的二阶矩至多为 $C_m/(Mb^2)$。给定 $q,Z,\Gamma$ 对辅助编号取条件期望，可以保持均值并使二阶矩不增。

乘以前面的素数权重，条件二阶矩为 $O_{f,L}(r^{-4}/[b\log(1/b)])$。有限读数表有同一二阶矩界，并可由一致收敛使条件偏差不超过 $\epsilon/2$。即使偏移随过去记录改变，条件 Chebyshev 不等式和分组中位数仍给出上界。之前在偏移为零时得到的逐次相对熵界对任意标称位置成立，因为其中的三角不等式对每个 $s$ 都成立。该界中的因子 $\mathbb E\sin^2(b\Gamma)=O(b\log(1/b))$ 给出匹配的下界。[完整谱序坐标下的相对熵界及分组估计](#ou-zeta-signed-window-ordinate-bit)

## 公共标架未知时的带标号输运比较 {#ou-zeta-transport-common-frame}

`MODEL / ARGUED` 设有两套给定的输运旋转 $(R_i^{(a)})_{i\in I}$，其中 $a\in\{0,1\}$，$I$ 是非空有限标号集。第 $a$ 种情形中，同一个未知旋转 $F_a\in SO(3)$ 左乘所有 $R_i^{(a)}$，且在全部调用中固定。每次可选一路 $i$、单位制备方向 $v$ 和单位分析轴 $n$，其 Hopf 投影为 $y=\langle n,F_aR_i^{(a)}v\rangle$。以 $d_{\rm rot}$ 记主转角距离，定义

$$
\Delta=\max_{i,j\in I}d_{\rm rot}\bigl((R_i^{(0)})^{-1}R_j^{(0)},(R_i^{(1)})^{-1}R_j^{(1)}\bigr).
$$

在下述幂权谱读出模型中，若 $\Delta>0$，使最坏情形误判概率至多为 $0<\alpha\le1/8$ 的最优确定性调用预算为

$$
\Theta\!\left(\frac{\log(1/\alpha)}{\Delta^2 b^2T_*}\right).
$$

在达到最大值的两条路上测量即可达到此阶。若 $\Delta=0$，两种情形允许完全相同的观测律，最坏情形误判概率至少为 $1/2$。

令 $D_i=R_i^{(0)}(R_i^{(1)})^{-1}$。将两套相对旋转同时左乘 $R_i^{(0)}$、右乘 $(R_j^{(1)})^{-1}$，由度量的双不变性得 $d_{\rm rot}(D_i,D_j)$ 正是定义 $\Delta$ 时的对应项。同理，$d_{\rm rot}(F_0R_i^{(0)},F_1R_i^{(1)})=d_{\rm rot}(D_i,F_0^{-1}F_1)$。因此两套观测旋转的最小最大差异为最小包围球半径

$$
\delta_*=\min_{G\in SO(3)}\max_i d_{\rm rot}(D_i,G),\qquad \Delta/2\le\delta_*\le\Delta .
$$

紧致性保证取到最小值。直径端点与三角不等式给出左界，取任一 $D_i$ 为球心给出右界。两条路时，最短旋转弧的中点取到左界。若 $\Delta=0$，取 $F_0^{-1}F_1$ 为共同的 $D_i$，全部投影相同。

右界也可取到。绕同一轴转过 $0,\pm 2\pi/3$ 的三个残余旋转直径为 $2\pi/3$。将其单位四元数提升视为标量与轴张成平面中的三条无向直线，相邻线夹角为 $\pi/3$。任一球心提升向该平面投影后的长度至多为一。若投影非零，可用三线组的对称将其方向归入 $\phi\in[0,\pi/6]$，则它与方向为 $-\pi/3$ 的直线代表的绝对内积至多为 $\cos(\phi+\pi/3)\le1/2$。零投影也满足此界。主转角公式给出最大距离至少为 $2\pi/3$，单位旋转取等。

上界的构造取达到 $\Delta$ 的标号对。在每条路上用两个正交单位输入 $v_1,v_2$，将两根输出列的六个坐标各估到 $\varepsilon=\Delta/64$。将估计列作最小二乘旋转拟合，紧致性保证解存在。比较拟合与真实两列，合并欧氏误差至多为 $2\sqrt6\,\varepsilon$。两旋转相距 $t$、相对轴为 $u$ 时，两列之差的平方和为

$$
4\sin^2(t/2)\left(2-\sum_{\ell=1}^2\langle u,v_\ell\rangle^2\right)\ge4\sin^2(t/2).
$$

故每次拟合的转角误差至多为 $\pi\sqrt6\,\varepsilon$。取两路的相对旋转消去共同左因子。相对旋转误差小于 $\Delta/2$，选择更近的候选即可。十二个标量估计各用失败预算 $\alpha/12$。

下界取 $F_0^{-1}F_1$ 为最小包围球的球心。每种情形都在所有调用中固定该情形的标架。每一允许查询的投影差至多为 $2\sin(\delta_*/2)\le\Delta$。采用下述均匀偏移比较，每次完整纵标记录的相对熵至多为 $C\Delta^2b^2T_*$。对自适应记录应用条件相对熵链式法则，再在最终判决上用数据处理不等式，得到总相对熵至少为 $(1-2\alpha)\log((1-\alpha)/\alpha)$。这给出匹配的下界。

### 幂权谱上的逐次标量标定 {#ou-zeta-transport-power-weighted-calibration}

`MODEL / ARGUED` 取冻结经典 RH 的正零点纵标，按解析重数逐个计入。固定 $\sigma>1$，每个出现的权重正比于 $(1+\gamma^2)^{-\sigma/2}$，可条件化到 $0<\gamma\le H$。每次选标称位置 $|s|\le M$ 后，隐藏偏移 $\beta\in[-b,b]$ 可依赖整段历史、当次位置和查询。此后独立抽取新纵标与公平移位符号 $q$，测量符号 $Z$ 的条件均值为

$$
\cos((s+\beta)\gamma)\cos(b\gamma)-qy\sin((s+\beta)\gamma)\sin(b\gamma).
$$

给定 $\sigma$、$M>0$ 和充分小的 $b$，固定 $y\in[-1,1]$ 可用测量符号与一个编码纵标位估到任意 $0<\varepsilon\le1/8$，预算为 $O(\log(1/\alpha)/(\varepsilon^2 b^2 T_*))$，其中全谱下

$$
T_*=\begin{cases}
b^{-(3-\sigma)}\log(1/b),&1<\sigma<3,\\
(\log(1/b))^2,&\sigma=3,\\
1,&\sigma>3 .
\end{cases}
$$

有限高度下令 $U=\min(H,1/(2b))$，临界情形 $\sigma=3$ 用 $T_*=(\log U)^2$。任取固定 $0<\theta<1$，充分的高度条件为 $H\ge C s^{-1}(\log(2/\varepsilon))^{1/\theta}$。构造取 $s=8b$（$1<\sigma<3$）、$s=U^{-1/2}$（$\sigma=3$，全谱令 $U=1/(2b)$），或取充分小的固定正 $s$（$\sigma>3$）。常数可依赖 $\sigma,\theta,M$，并取到使 $s\le M$ 与 $b/s\le1/8$。[经典 RH 的冻结输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

零点计数公式给出充分大的二进区间 $[V,2V]$ 约 $V\log V$ 个纵标。乘以每个纵标的权重再求和，就有

$$
T=\mathbb E[\gamma^2\mathbf 1_{\{s\gamma\le1/2\}}]\asymp T_*,
\qquad \mathbb E\min((b\gamma)^2,1)\lesssim b^2T_* .
$$

第一式逐带累加 $V^{3-\sigma}\log V$ 至 $1/(2s)$。在次临界权重下，充分的高度条件包含这一段；临界权重下 $\log(1/s)=\tfrac12\log U$；超临界权重下二阶矩收敛且选定区间含正质量。第二式在 $1/b$ 以下同样分带，在其以上累加各带质量 $O(V^{1-\sigma}\log V)$。有限高度的归一化常数由一个固定低零点权重与全谱总权重夹住。完整纵标下的均匀偏移论证是逐纵标的，给出 Bernoulli 相对熵至多 $C|y-y'|^2\min((b\gamma)^2,1)$，因此在这里仅需用第二式换权求和。[均匀偏移的逐纵标界](appendix-g-native-hopf-nine-reads.md#ou-nine-hopf-single-bit-drifting)

为构造上界，记 $a=b/s$、$z=s\gamma$、$t=(s+\beta)/s$，令 $B_0=\mathbf 1_{\{0<z\le1/2\}}$。用奇部得分 $X=q(1-Z)B_0$，条件均值为 $yD(t)$，其中

$$
D(t)=\mathbb E[B_0\sin(az)\sin(tz)]\asymp bsT
$$

在 $t\in[1-a,1+a]$ 上为正。公平符号使得 $qB_0$ 的条件均值为零。由上面的测量律，$1-\mathbb E[Z\mid q,\gamma,\beta]\le C z^2$ 在接受事件上逐点成立，因为 $1-\cos x\le x^2/2$、$|\sin x|\le |x|$，且 $|y|\le1$。于是 $\mathbb E[X^2\mid\beta]\le Cs^2T$。函数 $D$ 为奇函数，因为 $t$ 只出现在最后一个正弦里。由 $0<z\le1/2$，其在任一固定有界区间上的各阶导数均由 $CbsT$ 控制。

取周期 $8$，频率 $\xi_n=n\pi/4$。取偶截断 $\chi$ 和奇截断 $\psi$，支撑于 $(-4,4)$，分别在 $[-2,2]$ 和 $[3/4,5/4]$ 上等于一。可使它们的 $j$ 阶导数界为 $C A^j(j!)^{1/\theta}$。一种构造是将半宽 $c j^{-1/\theta}$ 的均匀区间律无限卷积，得到支撑在任意小邻域的偶核，再与稍宽的区间指标卷积。逐个微分前 $j$ 个均匀核，其全变差的乘积乘以下一个核的密度上界至多为 $C A^j(j!)^{1/\theta}$。再留一个核卷积给出导数的连续性。对称区间给出 $\chi$，正区间所得函数减去其反射给出 $\psi$。

令 $F=\psi D$。它是周期偶函数，并在偏移范围内等于 $D$。用加权傅里叶范数 $\|f\|_\kappa=\sum_n e^{\kappa|n|^\theta}|\widehat f_n|$。权重因 $|n+m|^\theta\le |n|^\theta+|m|^\theta$ 而具有次乘性。Leibniz 公式和上述导数界给出 $\|F\|_\kappa\lesssim bsT$ 及 $\|\chi(e^{iut}-1)\|_\kappa\lesssim |u|$（$|u|\le1$）。具体地，在频率 $n$ 处分部积分 $\lfloor c|n|^\theta\rfloor$ 次，取充分小的 $c$，得到 $Ce^{-c'|n|^\theta}$ 的衰减，前因子分别为 $bsT$ 和 $|u|$。取 $0<\kappa<c'$ 即可求和。

取足够小的固定 $\delta>0$。在每个 $|\nu-\xi_n|\le\delta$（$1\le n\le N$）内选 $K\asymp s^{-1}\log(1/s)$ 个不同的实际纵标出现，记其缩放频率为 $\nu_{nk}=s\gamma_{nk}$。可以同时使 $|\cos(a\nu_{nk})|^{-1}\lesssim n+1$。若 $a\xi_n\le\pi/8$，余弦在整个窄带上远离零。否则 $n\gtrsim1/a$，窄带中有长度与 $\delta$ 同阶的子区间，与最近余弦零点相距至少 $\delta$ 的某个正常数倍，故余弦绝对值至少为 $c_\delta a$。未缩放的子区间长度与 $\delta/s$ 同阶，高度与 $(n+1)/s$ 同阶。Riemann–von Mangoldt 主项在该区间给出 $\gtrsim_\delta s^{-1}\log((n+1)/s)$ 个出现，端点误差为 $O(\log((n+1)/s))$。充分小的 $s$ 使主项控制误差。有限高度时须有 $(\xi_N+\delta)/s\le H$。

令 $\nu_{0k}=0$、$\nu_{-n,k}=-\nu_{nk}$。对每个 $k$，把系数向量 $c=(c_n)_{|n|\le N}$ 送到

$$
\sum_{|n|\le N} c_n e^{i\xi_nt}\chi(t)\bigl(e^{i(\nu_{nk}-\xi_n)t}-1\bigr)
$$

的傅里叶系数，记为 $E_k c$。次乘性给出 $\|E_k c\|_\kappa\le C\delta\|c\|_\kappa$。令 $P_N$ 是频率截断，取 $C\delta<1/2$，以 Neumann 级数解 $(I+P_N E_k)c^{(k)}=P_N\widehat F$。有 $\|c^{(k)}\|_\kappa\lesssim bsT$。反射和共轭保持方程，故解的系数实且对称。在偏移范围内 $\chi=1$，所以

$$
D_k(t)=c_0^{(k)}+2\sum_{n=1}^N c_n^{(k)}\cos(\nu_{nk}t)
$$

在这里等于系数为 $(I+E_k)c^{(k)}$ 的周期函数。后者与 $F$ 之差在低频全为零，加权范数仍为 $O(bsT)$，故 $|D_k-D|\lesssim bsT e^{-\kappa N^\theta}$。取 $N$ 为 $(\log(2/\varepsilon))^{1/\theta}$ 的充分大倍数，可使偏差不超过 $\varepsilon D/32$，并满足所述高度条件。

选中出现的概率为 $p_{nk}\asymp s^\sigma(n+1)^{-\sigma}$。若同一个纵标有重数，可在读到纵标后均匀抽取其中一个出现编号。以 $K^{-1}\sum_k c_0^{(k)}$ 作常数项，其余参考得分在选中处取 $Z w_{nk}$，其中 $w_{nk}=2c_n^{(k)}/(Kp_{nk}\cos(a\nu_{nk}))$，在非选中处取零。平均掉 $q$ 的奇部就得到参考均值 $K^{-1}\sum_k D_k(t)$。由系数衰减和余弦界，$|w_{nk}|\le A_b=CbsT/(Ks^\sigma)$，全部选中出现的概率为 $O(Ks^\sigma)$。

在偏移确定后公平地选择奇部或参考支路，解码时用其概率的倒数作权。奇部保留 $B_0$。参考支路再共享一个公平符号和一个均匀随机数，若出现被选中、符号与权重同号且随机数不超过 $|w|/A_b$，就返回一位真值。当位为真时解码为共享符号乘 $2A_b$，否则为零。解码权的条件均值为 $w$，二阶矩在选中处至多为 $2A_b^2$。参考得分的条件方差因此至多为

$$
C A_b^2 K s^\sigma\ \lesssim\ s^2T\,\frac{b^2T}{s^{\sigma-1}\log(1/s)}\ \lesssim\ s^2T.
$$

最后的比值在次临界、临界、超临界三种情形分别为 $O((b/s)^2)$、$O(\log U/U)$ 和 $O(b^2)$。

在一组调用中同时平均两支路的得分。其可预测均值分别是 $y$ 乘以平均 $D$，以及距该平均 $D$ 至多 $\varepsilon/32$ 倍的正参考值。由鞅差正交性和条件 Chebyshev 不等式，取 $O(1/(\varepsilon^2b^2T))$ 次调用可使两个平均值都在真实可预测平均值的 $c\varepsilon bsT$ 以内，概率至少为 $3/4$。充分小的 $c$ 保证分母为正且两者之比距 $y$ 至多 $\varepsilon$。异常分母可输出零。条件中位数放大只需 $O(\log(1/\alpha))$ 组，因为给定此前历史，每组失败概率仍至多为 $1/4$。这给出所需标量估计。

### 固定原生轴读出能容忍多大的方向误差？ {#ou-zeta-transport-finite-signed-queries}

`MODEL / ARGUED` 设 $\mathcal Q$ 是有限非空的询问集，每项指定标号、单位输入方向和有向单位分析轴 $(i,v,n)$。共同标架 $F_a$ 在每个世界内保持固定，允许集合为 $\mathcal F_r=\{F:d_{\rm rot}(F,I)\le r\}$，其中 $0\le r\le\pi$。每次公布询问和标称设置后，报告方向可在中心 $F_aR_i^{(a)}v$ 的闭 $\eta$ 帽内变化，时钟偏移可与它一同选择。新的位移符号、零点纵坐标与编码随机量均在这两个选择之后抽取。记候选极角 $p_a=\angle(n,F_aR_i^{(a)}v)$。在幂权全谱上，固定标称设置上限 $M>0$ 和谱指数 $\sigma>1$，并取充分小的正移位尺度 $b$。两世界能够让任意自适应控制器得到完全相同的记录律，当且仅当 $\eta$ 至少达到下列阈值。

$$
\rho_{\mathcal Q}(r)=\frac12\min_{F_0,F_1\in\mathcal F_r}
                    \max_{(i,v,n)\in\mathcal Q}|p_0-p_1|.
$$

对一个中心，可能的报告极角恰是 $J_\eta(p)=[\max(0,p-\eta),\min(\pi,p+\eta)]$。球面三角不等式给出包含关系，沿过中心的经线移动便可取到区间内每个角度。令 $I_\eta(p)=\cos J_\eta(p)$ 为对应的有向标量区间，定义

$$
g_\eta=\min_{F_0,F_1\in\mathcal F_r}\max_{\mathcal Q}
    \operatorname{dist}\bigl(I_\eta(p_0),I_\eta(p_1)\bigr),
$$

其中区间相交时距离为零。紧性保证两个极小值都达到。一对角区间相交当且仅当 $|p_0-p_1|\le 2\eta$，所以 $g_\eta=0$ 当且仅当 $\eta\ge\rho_{\mathcal Q}(r)$。此时固定一对实现极小值的标架，对每项询问取共同极角。两个世界各自沿经线实现该角度，并采用相同偏移。给定位移符号和纵坐标，测量律相同。按询问次数归纳，任意控制器产生的完整记录律都相同，包括等号处。

若 $g_\eta>0$，在上述幂权全谱下，固定询问数、谱指数 $\sigma>1$ 和标称设置上限 $M>0$ 时，对充分小的 $b>0$，达到最坏错误概率 $0<\alpha\le1/8$ 的最优确定性调用量级为 $\log(1/\alpha)/(b^2T_*g_\eta^2)$。有限谱上界用[标定段](#ou-zeta-transport-power-weighted-calibration)在精度 $\varepsilon=g_\eta/16$ 下的截断条件。对一项询问重复标定时，报告的标量 $y$ 可以在其真区间内逐次变化，也可以和偏移相关。奇分数和参考分数的条件均值分别为 $yD(t)$ 和 $\widetilde D(t)$，其中 $D(t)>0$，参考项一致逼近 $D(t)$。给定过去并对当次选择取期望后，以精确 $D(t)$ 为分母的可预测分数和之比仍是区间内标量的正权平均。两个分数的条件均值都是 $O(bsT)$，而 $s^2T\le1/4$、$b\le s/8$，因此当次选择的随机性贡献的方差也在 $O(s^2T)$ 内。沿用标定段的分块中位数，所得估计以所需置信度距真区间至多 $\varepsilon$，每次只保留测量符号和一个纵坐标编码位，控制器使用已知位移符号和共享的编码随机量。对所有询问同时做到这一精度，再检验一个候选世界能否以同一标架使每个估计距对应区间至多 $\varepsilon$。真世界通过，两个世界若均通过就会有一对标架在所有询问上的区间距离至多 $2\varepsilon$，与 $g_\eta$ 的定义矛盾。也可用有限标架网实现这一检验，因标架角度移动至多 $\varepsilon$ 时，每个标量区间端点移动也至多 $\varepsilon$，把拟合容差增加至 $2\varepsilon$ 仍能分开两世界。

下界取实现 $g_\eta$ 的一对标架，每次在两标量区间内选最近的一对值，并分别用报告方向实现。配以相互独立的均匀偏移，完整纵坐标观测的每次条件相对熵至多 $C g_\eta^2 b^2T_*$。对自适应记录使用相对熵链式法则及终端二元决策下界，便得同阶下界。写 $\rho=\rho_{\mathcal Q}(r)$。当 $0\le\eta<\rho$ 时，$2\sin\rho\,\sin(\rho-\eta)\le g_\eta\le2(\rho-\eta)$。上界来自余弦的 Lipschitz 性和阈值的极小标架对。对任意标架对，选一项满足 $|p_1-p_0|\ge2\rho$ 的询问，把这两个极角排序为 $p_-\le p_+$。面对的角区间端点未被截断，标量间隔为 $2\sin((p_-+p_+)/2)\sin((p_+-p_-)/2-\eta)$。由于极角中点距两极至少 $\rho$，得到所述下界。

有限截断的作用可在仅保留一个相异正纵坐标 $\gamma$ 时看清。取已知标架和一个询问，两个中心极角分别为 $0,\pi/2$，故 $\rho=\pi/4$。令 $d=\cos(b\gamma)\in(0,1)$、$\eta=\arctan d$，取投影 $y_0=\cos\eta$ 与 $y_1=\sin\eta=d y_0$。给定 $v=s\gamma$，让两世界的 $\mathbb E e^{i(s+\beta)\gamma}$ 分别为 $d e^{iv}$ 和 $d\cos v+i\sin v$。两点都在圆弧 $e^{i[v-b\gamma,v+b\gamma]}$ 的凸包内，因为它们都在单位圆盘内且旋回后的实部至少为 $d$，这里取 $0<b\gamma<\pi/2$。因此可用合规的随机偏移实现。两点实部相同，虚部分别乘以 $y_0,y_1$ 后也相同，两个移位符号下的测量律均相同。这个例子有 $g_\eta>0$，却在该窄截断下不可区分。

#### 固定坐标读出的最少项数 {#ou-zeta-transport-six-signed-entries}

从 $q=1$ 出发，带严格钟守卫的第一步只给出 $\{\pm j,\pm k\}$，两步内可取全体六个有向坐标轴。这里的读出设计要求在每个标号下能独立选取并重复制备所用的输入、分析轴配对，重复过程中共同标架固定。反转输入或分析轴会反转标量投影，绝对极角差不变。故有向坐标读出可用有效旋转 $A=F_aR_i^{(a)}$ 的矩阵条目表示。 [原生轴的到达计算](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

一个固定条目集能确定任意 $SO(3)$ 旋转，当且仅当它含有两整行或两整列。两条完整的正交行或列通过叉积确定第三条。如果未读条目中有两个位于不同行和不同列，取一个在这两处都有非零条目的有号置换旋转。同时翻转这两个条目的符号，行列式保持为一，所有已读条目保持原值。若未读条目中没有这样一对，它们都在同一行或同一列内。确实，两个处于同一行而不同列的条目已迫使所有其余未读条目也在此行。若没有任何同一行的对，任选一个未读条目即迫使其余与它同列。于是最少需要六项固定读出，六项达到最少值时恰由两整行或两整列组成。

若输入和分析轴都只准用第一步方向，精确读数就是 $j,k$ 的二阶子块 $B$。令 $J=\operatorname{diag}(-1,1,1)$。一个旋转 $A$ 的同读数集合恰为 $\{A,JAJ\}$，允许两项重合。两条已测列的 $i$ 坐标组成一行 $w$，由列正交性有 $w^{\mathsf T}w=I_2-B^{\mathsf T}B$。这一外积只留下整体符号自由度，补上两列后第三列由叉积确定。共轭 $JAJ$ 正好实现另一个符号。例如有理单位四元数 $(3\pm4j)/5$ 的共轭旋转均给出 $B=\operatorname{diag}(1,-7/25)$，而它们的 $i,k$ 非对角读数相差 $48/25$。要消除此歧义，可让输入或分析轴任意一侧取得第三个坐标轴。

令 $\delta_r=\min_{F_0,F_1\in\mathcal F_r}\max_i d_{\rm rot}(F_0R_i^{(0)},F_1R_i^{(1)})$。在每个标号读取两整行或两整列时，两世界总有一项中心坐标差至少 $2\sin(\delta_r/2)/\sqrt6$。证明是对达到最大旋转距离的标号应用上文的两列范数不等式，或对转置旋转应用同一不等式。方向误差为 $\eta$ 的每端标量读数至多移动 $\eta$，于是

$$
\left(\frac{2\sin(\delta_r/2)}{\sqrt6}-2\eta\right)_+
\le g_\eta\le 2\sin(\delta_r/2).
$$

这给出随运输差缩小时仍一致的误差与调用界。当 $\eta\le\sin(\delta_r/2)/(2\sqrt6)$ 时，$g_\eta$ 与 $\delta_r$ 同阶。因此即使报告方向与偏移都逐次变化，只要角误差低于运输间距的这个固定比例，下文正交折行和互补联络的调用幂次依然成立。

### 直达弧、正交折行与互补联络 {#ou-zeta-transport-orthogonal-comparisons}

`MODEL / ARGUED` 在圆球 $S^3$ 的共同终点比较直达弧与两条正交弧腿。保留原有对数钟，令 $h$ 为一腿弧长，$\lambda$ 为联络参数。对固定 $L\ge1$，当 $|\lambda|\le L$ 且 $h$ 充分小时，两路的相对转角为 $2|\lambda(1-\lambda)|h^2(1+O_L(h^2))$。以下把输运旋转用上述 Hopf 谱读出测量。检验 $\lambda\in\{0,1\}$ 对 $|\lambda(1-\lambda)|\ge\eta$，其中 $0<\eta$ 充分小。共同标架未知时，最优调用量与 $\log(1/\alpha)/(\eta^2h^4 b^2T_*)$ 同阶。已知标架时，与 $\log(1/\alpha)/(\eta^2h^2 b^2T_*)$ 同阶。 [直达弧与正交折行的转角界](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-one-right-route-flatness)

未知标架时，将两路相对旋转拟合到 $c_L\eta h^2$ 的精度，区分恒等旋转与远离恒等的情形。设 $\lambda_\eta=(1-\sqrt{1+4\eta})/2$，满足 $|\lambda_\eta(1-\lambda_\eta)|=\eta$。对 $\lambda=0$ 与 $\lambda_\eta$，由两标号比较的下界，调用量至少为上述未知标架阶。已知标架时在直达路上取输入 $i$、分析轴 $Fk$，得到标量 $\sin(2\lambda c)$，其中直达弧长 $c\asymp h$。其导数在 $[-L,L]$ 上至少为 $c$。备择参数距 $0$ 和 $1$ 分别至少为 $\eta/(L+1)$，故这一坐标即可作间距为 $c_L\eta h$ 的区分。对同一对参数 $0,\lambda_\eta$，任一路旋转相差 $O(\eta h)$，因为每条腿的输运旋子为 $e^{-\lambda h_\ell p_\ell}$，改变参数后用旋转度量的三角不等式即可对腿长求和。这给出已知标架的下界。

#### 首步有向轴上的正交折行阈值 {#ou-zeta-transport-first-step-fold}

`MODEL / ARGUED` 在直达弧与正向折行的两个标号下，把输入方向和分析轴都限为首步严格守卫可达的 $j,k$ 有向轴。每一标号上的四种轴对可独立选取并重复读出，输入基已知，每个世界有一个任意但固定的公共左标架。弧线及其输运作为给定的路线输入。对固定 $0<\lambda<1$，检验平直联络 $\lambda\in\{0,1\}$ 与此内点联络。两路线的端点与对数钟相同。判别的角度阈值及标量间距为

$$
\rho=\frac a2+O_\lambda(h^4),\qquad
g_\eta=\frac{(a-2\eta)_+}{\sqrt2}+O_{\lambda,C}(h^4),
\qquad
a=\frac{\sin(\lambda h)\sin((1-\lambda)h)}{\cos(c/2)}
      \sin(\lambda c)
 =\sqrt2\,\lambda^2(1-\lambda)h^3+O_\lambda(h^5).
$$

这里 $c$ 是直达弧长，满足 $\cos c=\cos^2h$，$a$ 是相对旋转的单位四元数提升在遗漏轴 $i$ 上的分量绝对值。标量展开对 $0\le\eta\le C a$ 一致，其中 $C$ 固定。对任意固定 $0<\epsilon_0<1/2$，当 $0\le\eta\le(1/2-\epsilon_0)a$ 且 $h$ 充分小时，幂权全谱上的最优确定性调用量与 $\log(1/\alpha)/(b^2T_*h^6)$ 同阶。有限谱沿用上述精度 $g_\eta/16$ 的充分高度条件。 [有限有向读出的间距与调用量](#ou-zeta-transport-finite-signed-queries) · [首步轴的可达性](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

令 $P$ 取 $j,k$ 两行，$S=\operatorname{diag}(1,-1,-1)$ 为绕遗漏轴的半转。由上文对遗漏分量的分析，$A$ 的 $j,k$ 块将旋转限制为 $A$ 或 $SAS$。设两世界的相对旋转分别为 $U_0,U_1$，则两组有效旋转可写为 $A,AU_0$ 与 $B,BU_1$，其中 $A,B$ 在 $SO(3)$ 中任取。逐标号选择是否共轭得到四种读数一致条件

$$
U_1=U_0,\qquad U_1=SU_0S,\qquad
\operatorname{tr}(U_1SU_0^{-1})=-1,\qquad
\operatorname{tr}(U_0U_1^{-1}S)=-1.
$$

只在第二标号共轭时，$B=A$ 且 $A^{-1}SA=U_1SU_0^{-1}$。只在第一标号共轭时，$B=SAS$ 且 $A^{-1}SA=U_0U_1^{-1}S$。$SO(3)$ 中迹为 $-1$ 的旋转恰为半转，均与 $S$ 共轭。平直情形 $U_0=I$ 下，四个条件合起来就是 $a=0$，因为迹 $-1$ 等价于单位四元数提升的实部为零，半转提升可取 $i$。

**相对旋转及有限尺度界。** 沿用正向折行的约定，$M=e^{jc/2}$、$U_+=Me^{i\beta}$。两腿方向 $p,v$ 分别由 $Me^{i\beta}$ 和 $e^{-i\beta}M$ 的虚部归一化得到。其和在垂直于 $j$ 的平面内沿 $-k$，故 $p\times v$ 的垂直分量沿 $+k$。折行旋子 $T_\lambda$ 的垂直分量是 $d k$，其中 $d=\sin(\lambda h)\sin((1-\lambda)h)/\cos(c/2)$。相对提升 $e^{\lambda cj}T_\lambda$ 的 $i$ 分量为 $d\sin(\lambda c)$，在所述内点情形为正。 [镜像路线的输运公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs) · [等时与平直联络](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-one-right-route-flatness)

对任意备择相对旋转 $U=U_1$，置 $W=(U-I)P^{\mathsf T}$。设 $U$ 的主转角为 $\theta$、单位轴为 $u$。由 $(U-I)^{\mathsf T}(U-I)=4\sin^2(\theta/2)(I-uu^{\mathsf T})$ 可知 $W$ 的较小奇异值为 $2a$，恒等旋转时同样成立。舍去最大的左奇异向量可取到 $\min_B\|PBW\|_{\mathrm F}=2a$。两标号上与平直块的最大条目差至少为 $\|PBW\|_{\mathrm F}/4$，因为两个备择块之差是 $PBW$，且 $2\times2$ 矩阵最大条目绝对值至少为 Frobenius 范数的一半。取达到最小范数的 $B$ 并令 $A=B$ 给出上界。因此 $a/2\le g_0\le2a$，且 $g_\eta\ge(g_0-2\eta)_+$。由余弦的 Lipschitz 性得 $\rho\ge a/4$。删去提升的 $i$ 分量并归一化，得到距 $U$ 为 $2\arcsin a$ 的歧义旋转。沿用该旋转的歧义标架，第二标号的极角移动至多 $2\arcsin a$，故 $\rho\le\arcsin a$。$a=1$ 时由通用界 $\rho\le\pi/2$ 得到同一上界。

将正向折行的相对提升写为 $w+a i+y j+z k$。由 $c=\sqrt2h+O(h^3)$、$p_j=v_j=1/\sqrt2+O(h^2)$ 和 $(p\times v)_j=O(h)$，折行提升的 $j$ 分量为 $-\sqrt2\lambda h+O_\lambda(h^3)$。乘上直达弧的逆旋子后，一阶项抵消，所以 $y=O_\lambda(h^3)$。同时 $z=\lambda(1-\lambda)h^2+O_\lambda(h^4)$ 且 $w=1+O_\lambda(h^4)$。四元数共轭于是给出

$$
(U-I)j=-2z i+2a k+O_\lambda(h^4),\qquad
(U-I)k=2y i-2a j+O_\lambda(h^4).
$$

取 $B$ 为绕 $i$ 转过 $\pi/4$ 的旋转，$A=BU^{1/2}$，平方根取短弧上的中点。因为 $PBi=0$ 且 $U^{1/2}-I=(U-I)/2+O_\lambda(h^4)$，两个标号上的各项标量差绝对值均为 $a/\sqrt2+O_\lambda(h^4)$。中心条目的绝对值为 $1/\sqrt2+O_\lambda(h^3)$，所以极角差为 $a+O_\lambda(h^4)$。每个面对的标量端点移动 $\eta/\sqrt2+O_{\lambda,C}(h^4)$，由此得到两个展开的上界。

取使 $g_\eta$ 达到最小的标架。由上界及 $\eta=O(a)$，每个标量中心差都至多为 $g_\eta+2\eta=O_{\lambda,C}(a)$。故 $PB(U-I)j=O_{\lambda,C}(a)$，而 $z$ 与 $h^2$ 同阶，从而 $PBi=O_{\lambda,C}(h)$。旋转的正交性给出 $\|PBj\|_2,\|PBk\|_2=1+O_{\lambda,C}(h^2)$，于是 $\|PB(U-I)k\|_2=2a+O_{\lambda,C}(h^4)$。

对 $X=PBk,PBUk,PAk$ 中任一投影，$\|X\|_2^2=1+O_{\lambda,C}(h^2)$，因为后两个投影与第一个至多相差 $O_{\lambda,C}(a)$。设 $p_n$ 为对应的两极角，则 $\sum_{n=j,k}\sin^2 p_n=2-\|X\|_2^2$。对余弦作 Taylor 展开，即使区间在极点被截断，两坐标从中心到任意报告的欧氏移动都至多为 $\eta(1+O_{\lambda,C}(h^2))+O(\eta^2)$。两备择区间分别距同一平直区间至多 $g_\eta$。从第一个备择中心经过平直中心连到第二个备择中心，需要四次中心与区间点之间的移动及两次区间间距，因而

$$
2a\le 2\sqrt2\,g_\eta+4\eta+O_{\lambda,C}(h^4).
$$

这给出标量下界。在 $\eta=\rho$ 时有 $g_\rho=0$，且由角度上界知 $\rho=O_\lambda(a)$，故同一不等式给出角度下界。对于固定 $\kappa>0$ 与 $3<\nu<4$，若 $\eta=a/2-\kappa h^\nu$，则 $g_\eta\sim\sqrt2\kappa h^\nu$，全谱调用量中的几何因子随之为 $h^{-2\nu}$。精确的歧义边界由 $\eta\ge\rho$ 给出。

#### 逼近平直联络时的一致阈值 {#ou-zeta-transport-first-step-uniform}

当备择参数逼近任一平直端点时，首步读出的结论在 $0<\lambda<1$ 上仍一致成立。沿用上节的 $a$，对固定 $C$ 与 $0\le\eta\le Ca$，

$$
\rho=\frac a2+O(ah),\qquad
g_\eta=\frac{(a-2\eta)_+}{\sqrt2}+O_C(ah),\qquad
a=\sqrt2\,\lambda^2(1-\lambda)h^3(1+O(h^2)).
$$

由正弦乘积得到 $a$ 的一致展开，且 $z=a\cot(\lambda c)=\lambda(1-\lambda)h^2(1+O(h^2))$。为控制 $y$，令 $\ell=\lambda h$、$s=\lambda c$、$D_0=p_j=v_j=1/\sqrt2+O(h^2)$、$E_0=(p\times v)_j=O(h)$。将两腿旋子与直达弧的逆旋子相乘，得到

$$
y=\sin s\cos^2\ell-\cos s(2D_0\sin\ell\cos\ell+E_0\sin^2\ell).
$$

按 $h$ 展开至一阶得到 $\lambda(c-2D_0h)$，余项在关于 $\lambda$ 的 $C^2([0,1])$ 范数下为 $O(h^3)$。因此 $\sup_\lambda |y''(\lambda)|=O(h^3)$。相对提升一致接近 $1$，由连续性可知小 $h$ 时两个平直端点的提升均为 $1$。由 $y(0)=y(1)=0$ 的插值界，得 $|y|\le\lambda(1-\lambda)\sup|y''|/2$。

此时 $z^2=O(ah)$，且 $w=1+O(z^2)$。沿用上节两条测量列的线性式以及短弧平方根的线性近似，余项均为 $O(ah)$。同一平衡标架的保留条目远离极点，给出带此余项的上界。对使 $g_\eta$ 最小的标架，各中心差为 $O_C(a)$。由 $j$ 列得 $PBi=O_C(a/z)=O_C(\lambda h)$，所以 $yPBi=O_C(ah)$，而 $k$ 列测得的差在欧氏范数下为 $2a+O_C(ah)$。由正交性与三组 $k$ 投影之间的 $O_C(a)$ 差异，其范数平方均为 $1+O_C(h^2)$。按同样的四次中心移动和两次区间间距估计，得 $2a\le 2\sqrt2\,g_\eta+4\eta+O_C(ah)$。取 $\eta=\rho$ 即给出角度下界。

对复合备择 $\lambda\in[\delta,1-\delta]$、$0<\delta\le1/2$，$a$ 的最小值为 $a_\delta$。两个正弦的乘积对称，并在 $1/2$ 以前递增，而 $\sin(\lambda c)$ 在全区间递增。当 $\eta\le Ca_\delta$ 时，对 $a\ge a_\delta$ 取 $(a-2\eta)_+/\sqrt2-O_C(ah)$ 的下确界。若 $a_\delta>2\eta$，小 $h$ 时此下界随 $a$ 递增。若 $a_\delta\le2\eta$，间距非负即给出所需下界。取 $\lambda=\delta$ 得上界。因此复合阈值与标量间距仍满足上述展开，其中 $a$ 换成 $a_\delta$。

角误差低于 $a_\delta/2$ 的任一固定比例时，最优全谱调用量与下式同阶

$$
\frac{\log(1/\alpha)}{b^2T_*\,\delta^4(1-\delta)^2h^6}.
$$

该结论允许 $\delta$ 随 $h$ 变化。上界在整个复合备择内拟合有限测量坐标的报告区间，同时遍历标架与联络参数。下界取单个参数 $\delta$ 即得。有限谱沿用复合间距除以 $16$ 的充分高度条件。若备择取整个开区间 $(0,1)$，$g_0$ 在平直端点趋于零，因此在任一固定低于 $1/2$ 的错误率下，一致调用预算为无穷。

##### 中点联络的临界偏移 {#ou-zeta-transport-first-step-central}

取 $\lambda=1/2$，沿用首步有向轴读出，即使角误差达到五阶临界偏移，仍可区分这一联络与平直输运。置 $t=\sin(c/2)=\sin h/\sqrt2$、$d=\cos(c/2)$、$D=\sin^2(h/2)/d$、$a=Dt$、$\eta_0=a/2-at^2$。则

$$
\rho=\eta_0+\frac{a^2}{2}+o(h^6),\qquad
g_\eta=\frac{(a-2\eta-2at^2+a^2)_+}{\sqrt2}+o(h^6)
\quad\text{当 }\eta=\eta_0+O(h^6).
$$

对容许误差 $\eta=a/2-\kappa h^5$，临界常数为 $\kappa_*=1/(8\sqrt2)$，因为 $at^2=\kappa_*h^5+O(h^7)$。当 $\kappa=\kappa_*$ 时，剩余间距为 $g_\eta\sim a^2/\sqrt2\sim h^6/(32\sqrt2)$，全谱最优调用量的几何因子为 $h^{-12}$。对固定 $\kappa>\kappa_*$，间距渐近于 $\sqrt2(\kappa-\kappa_*)h^5$，对应因子 $h^{-10}$。若 $\kappa<\kappa_*$，则小 $h$ 时两世界可给出完全相同的记录。间距为正时，有限高度仍使用上文标量精度 $g_\eta/16$ 的充分条件。

令 $v_0=ti+dk$，相对提升为 $w+Dv_0$，其中 $w=\sqrt{1-D^2}$。正向折行旋子的实部为 $r=\cos^2(h/2)$、垂直分量为 $Dk$，而由两腿乘积公式，其 $j$ 分量 $v$ 满足 $dv=-t[\cos h+\sin^2(h/2)]=-tr$。左乘直达弧的逆提升 $d+tj$ 即消去 $j$ 分量。

设 $R$ 为备择相对旋转的短弧平方根。将备择的有效标架写作 $C R^{-1},C R$，平直世界的公共标架记为 $A$。置 $b_0=PCi$、$m=PCj$、$\ell=PCk$、$Y=db_0-t\ell$、$x=(Cj)_i$、$y=(Ck)_i$、$J=PAj$、$K=PAk$。备择的投影为

$$
wm\pm DY\quad\text{对应输入 }j,\qquad
\ell+t(1-w)Y\pm am\quad\text{对应输入 }k.
$$

一列内交换两个符号的顺序不影响与公共平直中心的比较。两个备择列的平均分别记为 $M_j$ 和 $M_k$。

**倾斜标架给出的上界。** 取 $e=(j+k)/\sqrt2$、$f=(k-j)/\sqrt2$、$\phi=2\arcsin(t)-D/2-2h^3$，令 $Ci=\cos\phi\,i+\sin\phi\,f$、$Cj=e$、$Ck=-\sin\phi\,i+\cos\phi\,f$。于是 $Y=\sin(\phi-\arcsin t)f$、$M_k=L f$，其中 $L=\cos\phi+t(1-w)\sin(\phi-\arcsin t)$。取 $J=e$。令 $L'/\sqrt2$ 为余弦值分别为 $(L+a)/\sqrt2$ 与 $(L-a)/\sqrt2$ 的两个极角中点的余弦，再令 $K=L'f$。另一坐标的极角互为反射，使用同一中点构造。由 $L'=L+O(a^2)$ 且 $1-L$ 与 $h^2$ 同阶，可取平直标架的 $j$ 列为 $e$，令 $k$ 列投影为 $L'f$、遗漏分量的绝对值为 $\sqrt{1-(L')^2}$，从而构造正旋转。

$j$ 列与平直中心的最大极角差至多为 $1-w+D\sin(\phi-\arcsin t)+O(a^2)=a-2Dh^3+O(h^6)$。$k$ 列的最大差为两个备择极角之差的一半，即 $a/\sqrt{2-L^2}+O(a^3)=a-2at^2+a^2+O(h^7)$，这里用了 $\sin^2\phi=4t^2-2tD+O(h^4)$。由于 $2Dh^3/h^5\to1/2$、$2at^2/h^5\to1/(4\sqrt2)$，$j$ 列的差比 $k$ 列小五阶量，由此给出角阈值的上界。在六阶窗口中，$j$ 区间均有重叠。$k$ 列的角差减去 $2\eta$ 后取正部，再乘余弦斜率 $1/\sqrt2+O(h^2)$，给出标量上界。

**最小化标架的约束。** 若 $\eta=a/2+O(h^5)$，同一构造给出上界 $(a-2\eta-2at^2)_+/\sqrt2+O(h^6)$。此时最大角差仍来自 $k$，两列都以 $1/\sqrt2+O(h^2)$ 的斜率将角差转成标量差。在使 $g_\eta$ 最小的标架下，标量中心差为 $O(a)$。由第一列的估计可得 $PCi=O(h)$，因为 $C=B R$ 且 $R-I=O(h^2)$。每列的三个标量中心都在相应的 $M_j$ 或 $M_k$ 的 $O(a)$ 邻域内。中心投影和它们的平均的范数都不超过一，所以两极角正弦组成的向量范数为 $\sqrt{2-\|M\|^2}+O(a)$。因此任一列的两个备择中心的差在欧氏范数下至多为

$$
4\eta\sqrt{2-\|M\|^2}+2\sqrt2\,g_\eta+O(a^2).
$$

对 $j$，该式控制 $2D\|Y\|$，给出 $\|Y\|\le t+O(h^3)$ 和 $\|b_0\|\le2t+O(h^3)$。对 $k$，它控制 $2a\sqrt{1-x^2}$，且 $M_k=\ell+O(h^6)$、$x^2+y^2=\|b_0\|^2$。展开得

$$
\sqrt2\,g_\eta\ge a-2\eta-\frac a2\|b_0\|^2-O(h^6).
$$

代入 $\|b_0\|\le2t+O(h^3)$ 并用 $g_\eta\ge0$，得到相合的五阶标量估计。特别地，对固定充分大的 $L_0$，取 $\eta=\eta_0-L_0 h^6$ 时，间距为正。角阈值的上界给出 $\rho\le\eta_0+O(h^6)$，故 $\rho=\eta_0+O(h^6)$。

**六阶窗口内的下界。** 取 $\eta=\eta_0+O(h^6)$。上界给出 $g_\eta=O(h^6)$，所以上式迫使 $\|b_0\|^2\ge4t^2-O(h^3)$。结合 $\|db_0-t\ell\|\le t+O(h^3)$ 与 $\|\ell\|=1+O(h^2)$，展开平方范数可得 $b_0/(2t)=\ell+o(1)$。由正交性进一步得 $x=o(h)$、$y^2\sim4t^2$。

即使在极点附近，由反余弦的 Hölder 界，每个备择极角与平直角之差仍至多为 $2\eta+O(\sqrt{g_\eta})=O(a)$。两个备择 $k$ 方向与 $Ck$ 的夹角均为 $O(a)$，因为平方根转角的正弦为 $D$，其轴与 $k$ 的叉积范数为 $t$。正弦关于角度为 1-Lipschitz，故平直和备择的极角正弦与 $\sqrt{1-\ell_n^2}$ 均相差 $O(a)$，极点处也成立。对余弦作 Taylor 展开，截断报告区间内的任意移动，其绝对标量位移至多为 $\eta$ 乘中心角的正弦再加 $O(\eta^2)$。故坐标 $n$ 的总移动至多为 $2\eta\sqrt{1-\ell_n^2}+O(\eta a+\eta^2)=2\eta\sqrt{1-\ell_n^2}+O(h^6)$。取两个符号下较大的中心差，得到

$$
a|m_n|+|K_n-\ell_n|\le 2\eta\sqrt{1-\ell_n^2}+O(h^6).
$$

舍去左边第二项后平方，用 $1-\ell_n^2=m_n^2+(b_0)_n^2$ 得 $(b_0)_n^2\ge4t^2m_n^2-O(h^3)$。由于 $b_0/(2t)=\ell+o(1)$，两个坐标均满足 $\ell_n^2\ge m_n^2-o(1)$。两列的范数平方均趋于一，且每行的 $m_n^2+\ell_n^2$ 也趋于一，故四个条目的绝对值均趋于 $1/\sqrt2$。在此范围内，$\sqrt{1-\ell_n^2}=|m_n|+O(h^2)$，上述坐标界给出 $K-\ell=O(h^5)$。

令 $E=J-wm$。$j$ 列对应的界为 $D|Y_n|+|E_n|\le2\eta\sqrt{1-m_n^2}+O(h^6)$。以 $|Y_n|/\|Y\|$ 加权求和。由 Cauchy–Schwarz 不等式，加权正弦和至多为 $\sqrt{2-\|m\|^2}=\sqrt{1+x^2}$。由于 $2\eta=a+O(h^5)$、$x=O(h)$，加权右边至多为 $a+O(h^5)$。左边的 $D\|Y\|\ge D(t-O(h^2))=a-O(h^4)$。两个权重均趋于 $1/\sqrt2$，故 $E=O(h^4)$。平直标架的 Gram 行列式 $(1-\|J\|^2)(1-\|K\|^2)-(J\cdot K)^2$ 为零，因为遗漏的单行秩至多为一。在 $(wm,\ell)$ 时该式为 $D^2y^2$。在该点展开并用 $m\cdot\ell=-xy=o(h^2)$ 与 $K-\ell=O(h^5)$ 得 $0=D^2y^2-2w(m\cdot E)y^2+o(h^6)$。第二个对角因子的变化为 $O(h^5)$，乘以第一个因子的 $O(h^2)$。交叉项平方前的变化为 $O(h^4)$，乘以 $m\cdot\ell=o(h^2)$，而 $\|E\|^2y^2$ 更小。因而 $m\cdot E=D^2/2+o(h^4)$。权重与 $m$ 的相应坐标绝对值趋于同一极限，所以 $|E_n|$ 的加权贡献至少为 $D^2/2+o(h^4)$。由此 $\|Y\|\le t-D/2+o(h^2)$，且 $\|b_0\|^2\le4t^2-2tD+o(h^3)$。

最后，将 $k$ 列上两个带相反符号的相向端点不等式相加并除以二，消去平直中心。备择的两个极角正弦的平均与 $\sqrt{1-\ell_n^2}$ 相差 $O(h^6)$，因为两中心的偏差以相反符号出现，平均中心的偏移为 $O(h^6)$。平直极角的正弦与之相差 $O(h^5)$。这些偏差均乘 $\sin\eta$，故 $a|m_n|\le g_\eta+2\eta\sqrt{1-\ell_n^2}+o(h^6)$。取范数并展开得 $\sqrt2\,g_\eta\ge a-2\eta-a\|b_0\|^2/2+o(h^6)\ge a-2\eta-2at^2+a^2+o(h^6)$。因间距非负，可取正部。五阶定位保证可在该式取 $\eta=\rho$，从而给出相合的角阈值下界。

#### 原生整数平方的有向读出 {#ou-zeta-transport-native-square-fold}

`MODEL / ARGUED` 原生行列交换给出一族缩小的直角折行。路线端点和两个有向读出设置都可由确切的门字实现。在同一双路线模型下比较平直输运与 Levi-Civita 输运，每个世界各有一个未知的固定公共左标架。记腿长为 $h$，相对转角为 $\Phi$，并置 $a=\sin(\Phi/2)$。则

$$
\rho=\frac{a}{2\sqrt3}+O(ah),\qquad
g_\eta=\left(\frac a2-\sqrt3\,\eta\right)_++O_{C_0}(ah)
\quad(0\le\eta\le C_0a),\qquad a\sim h^2/4.
$$

角误差小于 $a/(2\sqrt3)$ 的任一固定比例时，在沿用的频谱和计时条件下，最优全谱调用量级为 $\log(1/\alpha)/(b^2T_*h^4)$。有限高度沿用标量精度 $g_\eta/16$ 对应的充分条件。精确歧义从实际阈值 $\rho$ 开始。

取整数平方 $x=n+1$、$y=n$、$n\ge1$、$M=x^2+y^2$，以及 $q=(x^2,xy,xy,y^2)/M$。记列交换为 $C_{\rm s}$，行交换为 $R_{\rm s}$。从 $P_0=C_{\rm s}q$ 到 $R_{\rm s}q$，比较直达端点字 $R_{\rm s}C_{\rm s}$ 与途经 $q$ 的两腿折行。折行依次执行 $C_{\rm s}$ 和 $R_{\rm s}$。每条记录腿取完整门字的端点短弧。两腿内积都是 $1-1/M=\cos h$，直达内积为 $\cos^2h$，故对数钟一致。整数平方还给出了各门字的实现和逐指令分别计费时的读数。 [原生整数平方与指令时钟](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-integer-square-observers)

在 $q=e^{i\theta}e^{j\theta}$ 处，$2\theta=\pi/2-h$，朝列交换和行交换端点的体坐标切轴分别为 $p=i\sin h+k\cos h$ 与 $j$。法向量 $N=j\times p=i\cos h-k\sin h$ 给出沿三角形恒定的环境单位法向量 $qN$。在 $P_0=q e^{hp}$ 处，其体坐标为 $e^{-hp}N=\cos h\,N-\sin h\,j$。该法向量沿每条弧平行，由球面超额可知两次输运的相对旋转绕该轴，转角大小为 $\Phi=2\arctan(\tan^2(h/2))$。因此起点处的相对旋转 $U$ 的单位轴在允许反号后为 $i+O(h)$，且半角正弦 $a\sim h^2/4$。 [直角三角形的输运角](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

为制备读出设置，使用已校准起始旋子 $P_0$ 的独立副本。对每个副本执行左、右卦符号三元组为 $(-++,+--)$ 或 $(+++,++-)$ 的一个门。若门为 $G$，体坐标的轴取 $\bar P_0G(P_0)$ 的 Hopf 像。在极限 $P_*=(1+i+j+k)/2$，两轴分别为 $j,k$。这是因为种子 $1$ 上的地址 $(++-,+--)$ 与 $(+++,++-)$ 只需将左因子用 $P_*$ 共轭，右因子保持原值。在实际 $P_0$ 处，乘法给出两个门的内积均为 $1/2+xy(x+y)/M^2$。由 $xy\le M/2$、$x+y<M$，内积严格在零与一之间。由于 $P_0=P_*+O(h)$，所得轴 $v_j,v_k$ 与 $j,k$ 分别相差 $O(h)$。在已校准的名义标架中将这两根有向轴用作输入和分析轴，各路线标号上的轴对可独立选取并重复使用。 [种子 \(1\) 的守卫设置](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

在极小极大计算中，将平直世界的有效旋转写成 $A,A$，备择世界写成 $B U^{-1/2},B U^{1/2}$，其中 $A,B$ 在 $SO(3)$ 中独立任取，$U^{1/2}$ 为短弧平方根。平直输运在两个标号上相同，而各世界的公共左标架允许上述改写。令 $P$ 取 $j,k$ 两坐标，$V$ 的两列为 $v_j,v_k$。记 $L=PBP^{\mathsf T}$，$J$ 为 $j,k$ 平面中转过 $\pi/2$ 的旋转。备择块 $X_\pm=V^{\mathsf T}B U^{\pm1/2}V$ 满足

$$
X_\pm=V^{\mathsf T}BV\ \pm aLJ+O(ah),
\qquad
\|X_+-X_-\|_{\rm F}=2a\|L\|_{\rm F}+O(ah).
$$

这里按同一轴的符号约定有 $U^{\pm1/2}=I\pm a[i]_\times+O(ah)$，其中 $[i]_\times z=i\times z$，且 $V=P^{\mathsf T}+O(h)$。反转旋转轴会交换两个符号。这个两行两列的块恒满足 $1\le\|L\|_{\rm F}^2=1+B_{ii}^2\le2$。

为得上界，取 $A=B$ 且 $L$ 的四个条目均为 $1/2$。这样的旋转固定 $(j+k)/\sqrt2$，并把 $(k-j)/\sqrt2$ 送到 $i$。每个标量中心差的绝对值为 $a/2+O(ah)$。中心值为 $1/2+O(h)$，所以每个极角差为 $a/\sqrt3+O(ah)$，每个相向端点移动 $(\sqrt3/2)\eta+O_{C_0}(ah)$，给出两个上界。

在使 $g_\eta$ 最小的标架下，由上界及区间点与其标量中心相距至多 $\eta$，每个中心差为 $O_{C_0}(a)$。因此三个中心块各条目均为 $L+O_{C_0}(h)$。对任一中心块 $Z$，四个极角正弦组成的向量的欧氏范数为 $\sqrt{4-\|Z\|_{\rm F}^2}=\sqrt{4-\|L\|_{\rm F}^2}+O_{C_0}(h)$。将余弦按角度作 Taylor 展开，即使区间在极点截断，从中心块到报告块的移动也至多为 $\eta$ 乘该范数再加 $O(\eta^2)$。在每个标号上取两区间的最近点，经同一个平直中心连接两个备择中心。共需四次中心到报告的移动及两次标量区间间距，每次间距的 Frobenius 范数至多为 $2g_\eta$。所以

$$
2a\|L\|_{\rm F}\le4\eta\sqrt{4-\|L\|_{\rm F}^2}+4g_\eta+O_{C_0}(ah).
$$

代入 $\|L\|_{\rm F}\ge1$ 和 $g_\eta\ge0$ 得标量下界。由角上界可取 $\eta=\rho=O(a)$，此时 $g_\rho=0$，同一不等式给出角下界。这族原始整数制备满足 $h^2\sim2/M$，因此调用量的几何因子也与 $M^2$ 同阶。

#### 一步门址的选择使盲 Cayley 折行可辨识 {#ou-zeta-transport-native-cayley-bend}

`MODEL / ARGUED` 在校准后的双路线实验中，理想的 $j,k$ 读出无法区分 Cayley 方形中先走 $j$ 方向的折行和直达对角弧。两种实际一步门组合均能恢复可辨识性。取互素整数 $m>n>0$，令 $t=n/m\to0$ 及 $h=2\arctan t$。用 $(++-,+--)$ 产生趋于 $j$ 的读出，并以 $(+++,++-)$ 或 $(+--,++-)$ 产生趋于 $k$ 的读出。两组的角误差阈值分别为 $h^4/8+O(h^5)$ 和 $h^3/4+O(h^4)$。误差低于各自阈值的任意固定比例时，全谱调用量的几何因子分别为 $h^{-8}$ 和 $h^{-6}$。两条路线都取完整门字两端之间的短弧，对数钟相同。[原生 Cayley 方形](appendix-a-native-cayley-projections.md#ou-native-rational-cayley-square)

从 $q=(1,t,t,t^2)/(1+t^2)$ 出发，折行先用 $i$ 共轭，第一条边的体坐标方向为 $-j$。设 $c=\cos h$、$s=\sin h$。对每条边，用起点的共轭左乘终点，可得体坐标增量 $c-sj$ 和 $c-csi+s^2k$。其乘积为 $c^2-si-csj$。两段的内积均为 $c$，对角弧的内积为 $c^2$，故接合处是直角。首段方向 $-j$ 与对角弧增量的虚部叉乘，得到 $-sk$。它提升到环境空间后沿三边平行，故由球面盈量得到 Levi-Civita 相对旋转 $U$ 的轴为 $k$（差一个整体符号），旋转角为 $\Phi=2\arctan(t^2)$。若 $V$ 的列为理想的 $j,k$，则 $(U-I)V$ 的像是一条直线。取左标架 $B$ 把该直线转到未读出的 $i$ 方向，此时 $V^{\mathsf T}BV=V^{\mathsf T}BUV$，平直模型也可用同一个 $B$ 拟合。[直角三角形的输运角](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

对实际左右三爻单位 $(L,R)$，令 $r=\bar qLq\bar R$，并以 $v=ri\bar r$ 作为有向读出。在 $t=0$，三个地址的重叠 $\operatorname{Re}r$ 均为 $1/2$。由 $L,R$ 的单位范数与三角不等式，每个重叠的改变量至多为 $2\|q-1\|=2\sqrt2\,t/\sqrt{1+t^2}$，在 $0<t\le1/6$ 严格小于 $1/2$，因此满足严格门限。按上述地址顺序记三个轴为 $v_j,v_k,v'_k$。写 $r=r_0+r_i i+r_j j+r_k k$。轴坐标依次为 $1-2(r_j^2+r_k^2)$、$2(r_i r_j+r_0 r_k)$ 和 $2(r_i r_k-r_0 r_j)$。代入 $q=1+t(i+j)+t^2(k-1)+O(t^3)$ 得到

$$
\begin{aligned}
v_j&=2ti+(1-2t^2)j+4t^2k+O(t^3),\\
v_k&=2tj+(1-2t^2)k+O(t^3),\\
v'_k&=k-4ti+2tj+O(t^2).
\end{aligned}
$$

其中 $v_k$ 的 $i$ 坐标无二次项。用两读出轴的单位叉积作为未读出法向量 $\nu$，与 $v_k$ 配对时其 $k$ 坐标为 $4t^2+O(t^3)$，与 $v'_k$ 配对时为 $4t+O(t^2)$。令 $d=\sin(\Phi/2)=t^2/\sqrt{1+t^4}$ 和 $a=d|\nu\cdot k|$，则 $a$ 分别为 $4t^4+O(t^5)$ 及 $4t^3+O(t^4)$，且 $a/d=O(t)$。每次从新的 $q$ 副本制备，使两个轴可分别选作输入或分析轴。在奇奇最小壳上，用相应 Hurwitz 单位左移时也用该单位共轭每个 $L$，从而保持 $r$ 和门限。[一步 Hopf 读出](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

对任一组轴，公共标架实验中的精确量 $\rho,g_\eta$ 满足

$$
\rho=a/2+O(at),\qquad
g_\eta=(a-2\eta)_+/\sqrt2+O_{C_0}(at)
\quad (0\le\eta\le C_0a).
$$

实际两轴并不正交。取它们张成平面内的标准正交基 $e,f$，令 $f$ 为 $k$ 在该平面上的单位投影，$e=j+O(t)$。于是 $f=k+O(t)$，实际列矩阵满足 $V=(e,f)(I+O(t))$。记 $D=U-I$，有 $D^{\mathsf T}D=4d^2(I-kk^{\mathsf T})$，故 $De,Df$ 正交，长度分别为 $2d,2a$。取 $U$ 对应的有向角 $\Phi$，代入 $D z=\sin\Phi\, k\times z+(1-\cos\Phi)(k(k\cdot z)-z)$，得 $De/(2d)=\pm\nu+O(t)$。对 $f$，第一项的方向为 $\pm e$，长度为 $|\sin\Phi|\,|\nu\cdot k|$。第二项的长度为 $(1-\cos\Phi)|\nu\cdot k|$，故 $Df/(2a)=\pm e+O(t)$。

上界取 $B$ 把 $De/(2d)$ 送到 $\nu$，把 $Df/(2a)$ 送到 $(e+f)/\sqrt2$。这样 $Be,Bf$ 距分析平面内两条等分坐标且相互正交的轴均为 $O(t)$。把首条路线的旋转吸收到公共左标架后，另一模型的有效旋转为 $B,BU$。平直模型的两个旋转相同，取 $A=BS$，其中 $S$ 在该平面内旋转有向角 $a$，旋向使 $B(S-I)f=BDf/2+O(at)$。它在 $e$ 上的改变量沿 $Bf$，长度为 $a+O(a^2)$，方向误差对应的向量余项为 $O(a^2)$。因此换回实际的输入与分析轴后，各中心读数之差至多为 $a/\sqrt2+O(at)$，极角正弦均为 $1/\sqrt2+O(t)$。余弦区间的端点变化给出标量上界，极角差给出角度上界。

在 $g_\eta$ 的最小化标架，每个另一模型的中心读数距平直中心为 $O_{C_0}(a)$。所以 $V^{\mathsf T}BDV=O_{C_0}(a)$，且 $V^{\mathsf T}BDe=O_{C_0}(a)$。单位向量 $BDe/(2d)$ 距 $\pm\nu$ 为 $O_{C_0}(t)$，由正交性，$BDf$ 的实测范数为 $2a+O_{C_0}(at)$。实际第二输入沿 $f$ 的系数为 $1+O(t)$，沿 $e$ 为 $O(t)$，因此实测改变量的范数仍为 $2a+O_{C_0}(at)$。施加 $B$ 前，该输入与 $De$ 的夹角为 $\pi/2+O(t)$。第一标签上的对应两坐标中心范数因而为 $1+O_{C_0}(t)$，另两个中心亦然，因为它们与这一中心相差 $O_{C_0}(a)$。三个中心所对应的极角正弦向量的范数均为 $1+O_{C_0}(t)$。经过平直中心连接另一模型的两中心时，共有四次由容差引起的移动，每次范数至多为 $\eta(1+O_{C_0}(t))+O(\eta^2)$，另有两次区间间距，每次范数至多为 $\sqrt2 g_\eta$。故 $2a\le4\eta+2\sqrt2 g_\eta+O_{C_0}(at)$。这给出标量下界。在 $\eta=\rho=O(a)$，零间距给出角度下界。精确阈值处，闭区间允许两个模型完全相容。低于阈值的固定比例时，既有谱比较采用 $g_\eta\asymp a$，有限谱高则取标量精度 $g_\eta/16$。[有向谱比较](#ou-zeta-transport-finite-signed-queries)

在 $t\to0$ 时门限余量仍保持正值的一步设置中，三阶阈值已是最优量级。由种子的一步分类及有限门集的光滑性，每个这种轴与某一 $\pm j,\pm k$ 相差 $O(t)$。把另一模型的有效旋转对称写成 $BU^{-1/2},BU^{1/2}$。取 $A=B$ 为绕 $i$ 旋转 $\pi/4$，它保持极限测量平面，使各极限标量的绝对值均为 $1/\sqrt2$。$U^{\pm1/2}$ 的反对称部分为 $\pm d[k]_\times$，把极限输入平面送到未测方向 $i$，故其实测矩阵项为 $O(dt)$。对称部分与单位阵之差为 $O(d^2)$。因此整个设置集合的极角差同时为 $O(t^3)$。采用 $(+--,++-)$ 的读出组合达到了这一量级。

在 Cayley 起点的 64 个门址上，可精确确定余量缩小时的分界及全部设置的最优首项。 [门限余量与分辨率](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

#### 镜像折行的互补联络

对两条镜像折行，取 $\mu=1-\lambda$，其中 $0<\lambda<1$、$\lambda\ne1/2$。两种参数给出的相对旋转主转角相同，但带标号相对旋转相距

$$
2\arccos|1-4B^2 D^2|,\qquad
B=\frac{\sin(\lambda h)\sin((1-\lambda)h)}{\cos(c/2)},\quad D=\sin((2\lambda-1)h).
$$

小 $h$ 时，该距离为 $4\arcsin(\sqrt2 B|D|)$，与 $\lambda(1-\lambda)|2\lambda-1|h^3$ 同阶，常数在所述参数区间一致。代入带标号比较定理，未知公共标架时的尖锐调用阶为 $\log(1/\alpha)/([\lambda(1-\lambda)|2\lambda-1|]^2 h^6 b^2T_*)$。 [两种互补参数的精确相对转角距离](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs)

已知标架时，单条折行的旋子是 $T(\lambda)=e^{-\lambda hv}e^{-\lambda hp}$，$p,v$ 是正交单位纯虚四元数。将乘积对 $\lambda$ 求导，在 $[0,1]$ 上一致得到 $T'(\lambda)=-h(p+v)+O(h^2)$。积分到 $\mu$，得旋子距离与 $|\lambda-\mu|h$ 同阶。两个旋子的内积对小 $h$ 为正，故其旋转距离同阶。从两根正交输出列可选一个有相应间距的标量坐标，给出上界。两路的任意查询都满足同阶的投影差上界，给出下界。因此已知标架时的调用阶为 $\log(1/\alpha)/((2\lambda-1)^2 h^2 b^2T_*)$。有限高度时在相应上界使用的标量精度处代入上节的充分高度条件。

##### 首步轴区分互补联络 {#ou-zeta-transport-first-step-mirrors}

沿用首步读出的条件，将输入和分析轴都限于有向的 $j,k$，两条镜像路线仍保留三次尺度的间距。令 $U_0,U_1$ 为参数 $\lambda,1-\lambda$ 下从负路线到正路线的相对旋转。在镜像路线的约定下，提升为 $w+a_s i+z_s k$，其中 $s=0,1$。将镜像旋子相乘，得 $w=1-2B^2$ 及

$$
\Delta=|a_1-a_0|=2B\sqrt{1+\cos^2h}|D|,\qquad
|z_1-z_0|=2B\sin h\,|D|.
$$

镜像乘积公式中 $e=k$、$j\times e=i$。对参数 $\nu_s\in\{\lambda,1-\lambda\}$，有 $z_s=2B\cos^2(\nu_s h)$，而 $a_s$ 为 $-2B$ 乘正向旋子的 $j$ 分量，后者一致为 $O(h)$。于是 $z_s=2B(1+O(h^2))$、$a_s=O(Bh)$。对不同的互补内点参数及任意 $0<c<\pi/2$，有 $w>0$、$\Delta>0$。不同的 $i$ 分量同时排除 $U_1=U_0$ 和 $U_1=SU_0S$。两个混合乘积的提升实部绝对值都是 $w\Delta$，因而排除两个半转条件，四种完全歧义的情形均不成立。 [镜像旋子的乘积](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs)

小 $h$ 时，对两个世界在负路线标号上取同一有效标架，由相对旋转距离的上界得 $g_0,\rho=O(\Delta)$。在使 $g_0$ 最小的标架下，设 $X=PA$、$Y=PB_1$ 为两个负路线标架的测量行。$Y-X$ 与 $YU_1-XU_0$ 的 $j,k$ 列范数都至多 $\sqrt2 g_0$。四元数共轭给出恒等式

$$
w(U_s-I)k=-a_s(U_s+I)j,\qquad
(U_s-I)j=-2wz_s i+2(w^2-1)j+2wa_s k.
$$

若 $\|Xj\|\ge1/\sqrt2$，分别用 $Y,X$ 投影第一条恒等式并作差。两个标号的差异相加或相减，范数均至多为 $2\sqrt2 g_0$。因而 $\Delta\|X(U_0+I)j\|\le2\sqrt2(w+|a_1|)g_0$，左边的范数至少为 $\sqrt2-O(B)$。

否则由测量行的正交性，$\|Xi\|,\|Xk\|\ge1/\sqrt2$。其余两列相差 $O(g_0)$，所以 $(Yi)(Yi)^{\mathsf T}=(Xi)(Xi)^{\mathsf T}+O(g_0)$。沿 $Xi$ 及其正交方向投影，得 $Yi=\sigma Xi+O(g_0)$，$\sigma\in\{-1,1\}$。第二条恒等式给出两组测量所得 $j$ 列增量之差

$$
2w[-(z_1\sigma-z_0)Xi+(a_1-a_0)Xk]+O(Bg_0).
$$

若 $\sigma=-1$，沿 $Xi$ 的项与 $B$ 同阶，而 $\Delta=O(Bh)$，与小 $h$ 时该增量差为 $O(g_0)=O(\Delta)$ 矛盾。若 $\sigma=1$，方括号的范数至少为 $\Delta(1/\sqrt2-\sin h/\sqrt{1+\cos^2h})$。两个可行情形均一致地给出 $g_0\gtrsim\Delta$，再由 $g_0\le2\rho$ 得到角度下界。

因此阈值和零误差间距都与 $\Delta\asymp\lambda(1-\lambda)|2\lambda-1|h^3$ 同阶。参数重合或落在平直端点时，两者均为零。对低于 $\Delta$ 充分小固定比例的角误差，$g_\eta\ge(g_0-2\eta)_+$ 保持这个间距。幂权全谱调用量与 $\log(1/\alpha)/(b^2T_*\Delta^2)$ 同阶，有限谱沿用精度 $g_\eta/16$ 的充分高度条件。
