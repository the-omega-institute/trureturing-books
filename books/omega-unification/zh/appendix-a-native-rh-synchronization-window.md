# RH 同步系数的有限观测

## 时钟同步系数所需的观测窗口

`ARGUED` 记重整化同步系数为 $J_B(K)=C_B/B$，坐标时钟曲率为 $m_2(K;B)$。考虑总质量同为 $M$、尖点主项相同、且定义 $J_B$ 时采用同一减项的两个正谱余弦核。记 $\Delta$ 为第二个值减第一个值。若在零点有 $\Delta K(t)=O(t^2)$，减去共同的尖点项后得到
$$
\Delta m_2=-\frac{B^3}{M}\int_0^\infty e^{-Bt}\Delta K(t)\,dt,\qquad
\Delta J_B=-\int_0^\infty W_B(t)\Delta K(t)\,dt,
$$
其中
$$
W_B(t)=\frac2\pi\int_0^\infty \sqrt{B^2+u^2}\,e^{-t\sqrt{B^2+u^2}}\,du
      =\frac{B^2}{\pi}\bigl(\mathcal K_0(Bt)+\mathcal K_2(Bt)\bigr).
$$
这里 $\mathcal K_j(z)=\int_0^\infty e^{-z\cosh v}\cosh(jv)\,dv$ 是第二类修正贝塞尔函数。把两个 $H$ 函数之差的拉普拉斯表达式代入 $J_B$，得到上式。由零点附近的 $|\Delta K(t)|=O(t^2)$、全局的 $|\Delta K|\le2M$、权重在零点附近为 $O_B(t^{-2})$ 且在无穷远可积，可用 Fubini 定理换序。权重的零点界用 $\sqrt{B^2+u^2}\le B+u$ 与 $\sqrt{B^2+u^2}\ge u$，无穷远界则先在 $[1,\infty)$ 对 $t$ 积分。代入 $u=B\sinh v$ 得到贝塞尔表达式。

::: {.theorem #thm-ou-native-synchronization-weight-tail title="同步权重的精确尾积分" lean="D5/S3/Analytic/Bessel/SynchronizationWeightTail.synchronizationWeight_tail"}
对任意 $B>0$ 和 $R>0$，由上文速度积分定义的权重 $W_B$ 在 $(R,\infty)$ 上可积，且
$$
\int_R^\infty W_B(t)\,dt=\frac{2B}{\pi}\mathcal K_1(BR).
$$
:::

先对速度与时差的积分核作 $t$ 积分，消去 $\sqrt{B^2+u^2}$。在 $u>0$ 上，剩下的指数函数以 $e^{-Ru}$ 为上界，从而得到联合可积性并可换序。再作代换 $u=B\sinh v$ 即得 $\mathcal K_1$。该恒等式适用于任意正速度上界下的权重。将它用于 $\Delta J_B$ 时，用到上文采用共同减项的差值公式。

固定 $B>0$ 时，将固定阶极限应用于一阶可得 $R\to\infty$ 时的渐近式 $\mathcal K_1(BR)\sim\sqrt{\pi/(2BR)}\,e^{-BR}$。

::: {.theorem #thm-ou-native-fixed-bessel-leading title="修正贝塞尔积分的渐近首项系数" lean="D5/S3/Analytic/Bessel/FixedOrderAsymptotic.fixed_order_besselK_leading"}
对每个固定实阶 $\nu$，积分 $\mathcal K_\nu(z)=\int_0^\infty e^{-z\cosh v}\cosh(\nu v)\,dv$ 满足
$$
\lim_{z\to+\infty}\sqrt z\,e^z\mathcal K_\nu(z)=\sqrt{\pi/2}.
$$
:::

作代换 $v=y/\sqrt z$ 后，重标度的积分核趋于 $e^{-y^2/2}$。当 $z\ge1$、$y>0$ 时，由 $\cosh v\ge1+v^2/2$ 与 $|\nu|y\le y^2/4+\nu^2$ 得到可积控制函数 $e^{\nu^2-y^2/4}$。应用控制收敛即得半直线高斯积分。 [DLMF §10.40(i)，式 10.40.2](https://dlmf.nist.gov/10.40.E2)

若两个核在 $|t|\le R$ 上一致，且 $\|\Delta K\|_\infty\le D$，则
$$
|\Delta m_2|\le \frac{B^2D}{M}e^{-BR},\qquad
|\Delta J_B|\le \frac{2BD}{\pi}\mathcal K_1(BR).
$$
对正谱余弦核可取 $D=2M$。若观测窗内的差不超过 $\epsilon$ 且满足 $|\Delta K(t)|\le Lt^2$，第二个上界增加至多 $(4/\pi)\sqrt{2L\epsilon}$，第一个增加至多 $B^2\epsilon/M$。对第二个上界，把 $\min(\epsilon,Lt^2)$ 延拓到整个半轴，作为 $[0,R]$ 上误差的积分上界。对 $W_B$ 换序积分即可用 $(2/\pi)\int_0^\infty\min(\epsilon,2L/(B^2+u^2))du$ 控制。

### 锐利衰减率与相同的有限观测

在正谱余弦核这一类内，即使限制在实际算术核的任一固定一致邻域，以上关于 $R$ 的两个衰减阶都是锐利的。取一个在 $(-1/2,1/2)$ 内有紧支撑的光滑非零偶函数 $\phi\ge0$，设
$$
\phi_R(t)=\phi(t-R-1)+\phi(t+R+1).
$$
它的傅里叶逆变换为实偶 Schwartz 密度。用 $\phi_R(t)=\int e^{itx}\,d\nu_R(x)$ 约定记对应的带符号测度为 $\nu_R$。逆变换是 $\phi$ 的逆变换乘以 $2\cos((R+1)x)$，故总变差有一个与 $R$ 无关的上界。总质量为 $\phi_R(0)=0$，正部与负部各有相同的质量 $a_R$。

令 $\mu$ 为实际修正核的对称谱测度，总质量为 $M$。从 $\mu$ 的一对固定相反原子中取出 $\delta a_R$，然后分别补入 $\delta\nu_R^+$ 和 $\delta\nu_R^-$。取固定且足够小的 $\delta>0$，使两个测度对所有 $R$ 保持非负，并使两个余弦核都落在所选邻域中。两种扰动均有有限二阶矩，因而保留总质量 $M$ 和原尖点主项。两种扰动也均有有限一阶矩，所以硬截断有限部分的变化为绝对收敛的谱矩。两个核的差恰为 $\delta\phi_R$，因此对跨度至多 $R$ 的任意观测时刻组，两者给出同一个 Gram 矩阵。

取 $\Delta K=\delta\phi_R$，两个同步系数之差满足
$$
\begin{aligned}
\Delta m_2
  &=-\frac{\delta B^3}{M}\,e^{-B(R+1)}
       \int_{\mathbb R} e^{-By}\phi(y)\,dy,\\
\Delta J_B
  &\sim-\delta\sqrt{\frac{2B^3}{\pi R}}\,e^{-B(R+1)}
       \int_{\mathbb R} e^{-By}\phi(y)\,dy .
\end{aligned}
$$
对第二个渐近等价式，取 $t=R+1+y$。固定 $B>0$，当 $|y|\le1/2$ 且 $R\to\infty$ 时，所有参数 $Bt$ 最终都超过任意固定阈值。因此，归一化后的 $\mathcal K_0(Bt)$ 和 $\mathcal K_2(Bt)$ 关于 $y$ 一致趋于共同极限。同时，$\sqrt{R/t}$ 关于 $y$ 一致趋于一，得到式中以 $R$ 为分母的前因子。两个邻近的正谱分布共享有限观测。确定实际算术分布用到完整素数显式公式。

允许一致距离变化时，乘在 $D$ 前的两个常数也都是最优的。改用支撑在 $|t|>R$、最大值为一并在该区域逐点趋于一的光滑偶截断函数。对每个截断函数沿用傅里叶反演和原子置换，并为每对核选取足够小的正系数。将系数差除以一致距离，由正时差权重上的控制收敛得出两个常数都能在极限达到。

### 有限窗观测相同，坐标时钟曲率不同

::: {.theorem #thm-ou-native-cosine-window-weighted-gap title="有限余弦观测窗外的加权差异" lean="D5/S3/Analytic/Fourier/CosineWindowWeightedGap.cosine_window_near_weighted_gap"}
固定有限正测度 $\mu_0$、概率测度 $\rho$ 与 $w>0$。对任意 $R\ge 0$ 和 $\epsilon>0$，存在两个正测度 $\mu_+$ 和 $\mu_-$，质量均等于 $\mu_0+w\rho$ 的质量。两者的余弦核在每个时差处与背景核之差的绝对值均小于 $\epsilon$，并且在 $|t|\le R$ 上相等。两测度均可写成 $\mu_0+u\rho+\eta_\pm$，其中 $0\le u\le w$ 相同，加入的正测度 $\eta_\pm$ 的任意非负整数阶绝对矩均有限。

在角频率约定下，$\mu_+$ 的核减去 $\mu_-$ 的核，等于一个非负光滑凸起与其反射之和的正倍数。该凸起的中心为 $R+1$，外半径为 $1/2$。对同一对核，任意在 $\mathbb R$ 上连续且在 $(R+1/2,R+3/2)$ 上严格为正的权重，都会使正时差上的核差加权积分严格为正。
:::

若 $\rho$ 的支撑有限，减去部分的各阶绝对矩也有限。对每个 $B>0$，指数权重 $e^{-Bt}$ 都能检出差异。在共同减项和上述曲率公式适用时，$\mu_+$ 的曲率严格小于 $\mu_-$ 的曲率。确定实际算术核仍用到完整素数显式公式。

保持实际零点支撑的重赋权问题另有前提与推导。 [实际零点支撑上的有限观测](appendix-a-native-rh-actual-zero-support.md)
