# 概率窗的缓慢增长阶 Rényi 熵 {#sec-ou-gaussian-tail-renyi-slow}

在[高斯零点尾的临界时窗](appendix-h-gaussian-clock-readout.md#ou-actual-prime-tail-critical-rms)所用的 Riemann 假设下，高斯零点尾在每个固定物理半窗宽 $A$ 上先取截断极限，得到迹为一的复概率窗积分算子 $P_A$。当 Rényi 阶数随 $A$ 增长时，可以直接比较整个谱的幂和。这里采用 $\alpha\to\infty$ 且 $\alpha\log A/A\to0$ 的范围。固定阶与 Airy 尺度的结果分别见[概率窗的 Rényi 谱熵](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi)和[增长阶 Rényi 熵与 Airy 热迹](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi-airy-heat)。

记 $\mu_1(A)=\|P_A\|$。用 $(U_A f)(u)=f(Au)/\sqrt2$ 将 $L^2([-A,A],dx/(2A))$ 酉移到 $L^2([-1,1],du)$，并设 $X_A=(A/(2\pi))U_AP_AU_A^*$、$D=A/\alpha$。书面推导给出
$$
\begin{aligned}
\operatorname{Tr}(X_A^\alpha)&\sim\frac{D}{2\pi},\\
\frac{\operatorname{Tr}(P_A^\alpha)}{\mu_1(A)^\alpha}&\sim\frac{D}{2\pi},\\
\mathcal H_\alpha(A)&=\log\frac{A}{2\pi}
+\frac{\log\alpha}{\alpha-1}+o(1/\alpha).
\end{aligned}
$$
最大特征值归一化后的幂迹在这一范围趋于无穷。在 Airy 热迹的尺度 $\alpha(\log A)^{1/3}/A\to\tau>0$，对应的幂迹则趋于有限的 $Z(\tau)$。上述极限的完整论证见[书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9569#issuecomment-7577033507)。

单位窗中的算子 $X_A$ 是角频率傅里叶乘子 $a_A(\xi)=\mathbf1_{\{\xi\ge0\}}e^{-2\xi/A}$ 的压缩。单位窗上的向量先延拓为零，再作归一化的角频率变换 $\widehat q=(2\pi)^{-1/2}\mathcal F_{\rm ang}q$。上界用这个变换保留每个单位向量的总傅里叶质量，下界用它积分平移与调制后向量的平方系数。

::: {.theorem #thm-ou-gaussian-tail-renyi-angular-plancherel title="实线上的角频率 Plancherel 恒等式" lean="D5/S3/Weil/ZetaGamma/FormCore/LineFourier.angular_extended_plancherel"}
设 $f:\mathbb R\to\mathbb C$ 可积且属于 $L^2(\mathbb R)$，令 $\mathcal F_{\rm ang} f(\xi)=\int_{\mathbb R}e^{-i\xi u}f(u)\,du$。按扩展非负积分计算，有
$$
\int_{\mathbb R}|f(u)|^2\,du
=\frac1{2\pi}\int_{\mathbb R}|\mathcal F_{\rm ang} f(\xi)|^2\,d\xi.
$$
:::

对 $X_A$ 的完备标准正交特征基 $(q_j)$，逐点应用 Parseval 得到 $\sum_j|\widehat q_j(\xi)|^2=1/\pi$。对每个 $|\widehat q_j|^2\,d\xi$ 应用标量 Jensen 不等式，再求和并积分，便得到 $\operatorname{Tr}(X_A^\alpha)\le D/(2\pi)$。在 $\alpha=1$ 时等号成立。

下界使用同族算子在较窄窗上的最大特征向量。取 $0<\epsilon<1$、$B=A\epsilon$ 和 $\Lambda(C)=\|X_C\|$。将 $X_B$ 的单位最大特征向量等距缩放至 $[-\epsilon,\epsilon]$，得到单位向量 $g$。由于 $X_B$ 的核有界且对应特征值为正，可取 $g$ 有界。核的缩放恒等式给出 $\langle g,X_Ag\rangle=\Lambda(B)$。平移中心取 $|y|\le1-\epsilon$，调制频率取 $s\ge0$。此时 $g_{y,s}(u)=e^{isu}g(u-y)$ 仍支撑在单位窗内，而
$$
a_A(\xi+s)\ge e^{-2s/A}a_A(\xi),
\qquad
\langle g_{y,s},X_Ag_{y,s}\rangle\ge e^{-2s/A}\Lambda(B).
$$
在全实线上，对 $f\overline{g(\cdot-y)}$ 使用角频率 Plancherel 恒等式，再对 $y$ 积分，可知 $|\langle g_{y,s},f\rangle|^2$ 在 $dy\,ds/(2\pi)$ 下的积分等于 $\|f\|_2^2$。把积分限制到所选中心与频率，仅减小总量。再用标量 Jensen，有
$$
\frac{D}{2\pi}(1-\epsilon)\Lambda(A\epsilon)^\alpha
\le \operatorname{Tr}(X_A^\alpha)\le\frac{D}{2\pi}
\qquad (\alpha\ge1).
$$

由[有限窗宽损失界](appendix-h-gaussian-clock-readout.md#thm-ou-gaussian-tail-window-deficit)，对每个整数 $n\ge1$ 都有 $1-\Lambda(C)\le 4n/C+(4/\pi)4^{-n}$。令 $h=\log(2+\alpha)$、$\epsilon=\sqrt{h/D}$，并取 $n=\lceil2h/\log4\rceil$。由 $1-t^\alpha\le\alpha(1-t)$ 可得相对迹误差
$$
0\le 1-\frac{2\pi}{D}\operatorname{Tr}(X_A^\alpha)
=O\bigl(\sqrt{h/D}+1/\alpha\bigr).
$$
在全窗宽 $A$ 上，同一损失界给出 $\alpha(1-\Lambda(A))=O(\alpha\log A/A)=o(1)$。因此 $\Lambda(A)^\alpha\to1$，除以 $\Lambda(A)^\alpha$ 得到中心化幂迹的等价式。将 $\operatorname{Tr}(P_A^\alpha)=(2\pi/A)^\alpha\operatorname{Tr}(X_A^\alpha)$ 代入 Rényi 熵的定义，取对数后得到所述熵展开。
