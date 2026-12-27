# 分数阶迹距离与端点深度 {#sec-ou-gaussian-tail-fractional-distance}

比较同一单位窗 $I=[-1,1]$ 上的两个量子态。一是原概率窗 $P_A$ 的迹归一化幂，二是半宽为 $A/\alpha$ 的概率窗。采用[平方态](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-square-boundary)的酉变换 $U_A$ 与缩放 $X_A=(A/(2\pi))U_AP_AU_A^*$。先在固定 $A$ 上取高斯截断极限，再令 $A\to\infty$，并固定实数 $1<\alpha<2$。置
$$
T=\operatorname{Tr}(X_A^\alpha),\qquad
W=\frac{A}{2\pi\alpha},\qquad
\rho_A=\frac{X_A^\alpha}{T},\qquad
\sigma_A=\frac{X_{A/\alpha}}{W}.
$$
此时书面证明给出
$$
\|\sigma_A-\rho_A\|_1\sim\frac{2\alpha c_\alpha}{\pi}\frac{\log A}{A},
\qquad
c_\alpha=\int_0^1\frac{1-s^{\alpha-1}}{1-s}\,ds.
$$
任取宽度 $q_A\to0$ 且 $\log(1/q_A)=o(\log A)$，例如 $q_A=1/\log A$。在单位窗上测量两端条带的并集，得到的概率差渐近于迹距离的一半，也就是两态空间分布的总变差。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7579397118)

## 压缩预解算子与正亏损

::: {.theorem #thm-ou-complete-resolvent-remainder title="完全希尔伯特空间上的压缩预解算子余项" lean="D5/S3/Quantum/Dynamics/ResolventCompression/CompleteResolventRemainder.compressed_resolvent_gram_remainder"}
设 \(F:\mathcal H\to\mathcal E\) 为同一实或复数域上的完全希尔伯特空间之间的有界线性算子，满足 \(FF^*=1\)。设 \(S\) 为 \(\mathcal H\) 上的有界自伴算子，\(S\ge a1\) 且 \(a>0\)，取 \(u\ge0\)。定义
\[
\begin{aligned}
Q&=1-F^*F,&R&=(S+u1)^{-1},&R_{\mathcal E}&=(FSF^*+u1)^{-1},\\
J&=QSF^*R_{\mathcal E},&D&=FRF^*-R_{\mathcal E}.
\end{aligned}
\]
则 \(D=J^*RJ\)、\(0\le D\)，且 \(\|D\|\le\|QSF^*\|^2/(a+u)^3\)。
:::

对概率窗取 \(F\) 为限制到单位窗的算子。其伴随是零延拓，\(F^*F=P\)。在定理中令 \(S=K_A+t1\)、\(a=t>0\)、\(u=0\)。此时 \(QF^*=0\)，因此越窗因子只含 \(K_A\)。窗外块 \(R_{QQ}(t)\) 取自全线逆算子。

令 $K_A$ 为全实线上的角频率傅里叶乘子算子，符号为 $a_A(s)=\mathbf1_{\{s\ge0\}}e^{-2s/A}$。用 $P$ 表示到单位窗的正交投影，$Q=I-P$。在保留子空间上 $B=PK_AP=X_A$，而 $PK_A^\alpha P=X_{A/\alpha}$。记 $C=QK_AP$、$R_B(t)=(B+tI)^{-1}$，并以 $R_{QQ}(t)$ 表示全线预解算子 $(K_A+tI)^{-1}$ 的窗外块。所用的正余项有因式分解
$$
P(K_A+tI)^{-1}P-R_B(t)=R_B(t)C^*R_{QQ}(t)C R_B(t).
$$
这里所有左侧算子均作用于保留子空间。将其乘以 $t^\alpha\sin(\pi(\alpha-1))/\pi$ 后在 $t>0$ 上积分，得到正亏损 $E_\alpha=X_{A/\alpha}-X_A^\alpha$。这一表示来自 $s^\alpha$ 的标量积分公式，压缩时常数项和一次项相消。

## 两端条带测量

用截断函数 $\chi$ 保留窗内离端点至少 $q_A$ 的区域。$\|C\chi\|_{\mathrm{HS}}^2$ 至多以 $\log(1/q_A)$ 增长。交换子 $[B,\chi]$ 的核含有 $\chi(u)-\chi(v)$。它仅在至少一个变量进入条带时可能非零，且 Lipschitz 控制抵消了核在对角线处的奇性，因此其 Hilbert–Schmidt 范数一致有界。把 $\chi$ 移过 $R_B(t)$，即可用这两个量控制 $t\ge\varepsilon$ 的积分。对于 $0<t<\varepsilon$，用任一固定 $1<\beta<\alpha$ 的正亏损迹作比较，取得额外因子 $\varepsilon^{\alpha-\beta}$。由[固定阶迹展开](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi)，$\operatorname{Tr}(E_\alpha)\sim c_\alpha\log A/(2\pi^2)$。因此归一化亏损 $\eta_A=E_\alpha/\operatorname{Tr}(E_\alpha)$ 的空间质量集中到两端，各占一半。

令 $\delta_A=\operatorname{Tr}(E_\alpha)/W$，则 $\sigma_A=(1-\delta_A)\rho_A+\delta_A\eta_A$，给出迹距离上界 $2\delta_A$。比较态的空间律均匀，故两端条带在 $\sigma_A$ 下的概率趋于零，在 $\eta_A$ 下趋于一。于是同一个空间投影在 $\rho_A$ 和 $\sigma_A$ 下的概率差渐近于 $\delta_A$，给出匹配的下界。

## 端点的对数深度 {#sec-ou-gaussian-tail-fractional-depth}

在亏损态 \(\eta_A\) 的空间读出 \(u\) 下，令 \(d=1-|u|\)，\(U_A=\log(1/d)/\log A\)。当 \(A\to\infty\) 时，\(U_A\) 的分布函数在整条实线上一致趋于 \([0,1]\) 均匀分布的分布函数。共轭反射 \(f(u)\mapsto\overline{f(-u)}\) 保持亏损算子，在每个有限 \(A\) 上使每个给定深度集合的质量由两侧平分。

设 \(S_q=\{u:d\le q\}\)，\(M_{S_q}\) 为相应的乘法投影。由比较态的空间律均匀及上述混合恒等式，得到
\[
\frac{\operatorname{Tr}\bigl(M_{S_q}(\sigma_A-\rho_A)\bigr)}{\delta_A}
 =
1-\min\!\left(1,\frac{\log(1/q)}{\log A}\right)-q+o(1),
\qquad 0<q\le1 .
\]
误差对 \(q\) 一致。取 \(q=A^{-\theta}\) 且 \(0<\theta<1\)，两端条带合起来读出渐近比例 \(1-\theta\) 的领先概率差。对于随 \(A\) 变化的宽度 \(q_A\)，达到全部领先概率差恰好要求 \(q_A\to0\) 且 \(\log(1/q_A)=o(\log A)\)。

证明在距单端点 \(q\) 到 \(2q\) 的条带上按 \(q\) 缩放坐标。若 \(q\to0\) 且 \(Aq\to\infty\)，频率乘子趋于正频率投影，空间窗趋于半直线。用光滑截断控制越窗核及交换子，在每个固定 \(t>0\) 上得到局部预解算子余项的 Hilbert–Schmidt 范数平方极限。积分取 \(t\ge\varepsilon>0\) 时，外侧深度是内侧深度两倍的各条带得到同一个极限质量。先固定 \(\varepsilon\) 对条带计数，再令 \(\varepsilon\downarrow0\) 并控制略去的迹，最后由总迹系数归一化，即得上述均匀分布。 [对数深度的完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7581606832)

## 阶数 \(1\) 处的态差导数 {#sec-ou-gaussian-tail-order-one-derivative}

在任一固定紧区间 \(\mathcal I\subset(0,2)\) 上，可将正亏损写成同一个连续族。记 \(K=K_A\)，\(B=X_A\)，并令
\[
G_r=\frac{PK^rP-B^r}{r-1}\quad(r\ne1),
\qquad
G_1=P(K\log K)P-B\log B .
\]
两侧的幂积分以及 \(r=1\) 的对数积分都给出 \(G_r=k(r)\int_0^\infty t^r\Delta_A(t)\,dt\)。这里 \(\Delta_A(t)=P(K+tI)^{-1}P-(B+tI)^{-1}\) 作用于保留子空间，\(k(r)=\sin(\pi(r-1))/(\pi(r-1))\)，\(k(1)=1\)。归一化的 \(G_r\) 仍给出均匀对数深度极限，且分布函数的误差对阶数和深度一致。

将 \(\rho_A,\sigma_A\) 中的 \(\alpha\) 替换为 \(r\)，记为 \(\rho_r,\sigma_r\)。在每个固定 \(A\) 上，\((\sigma_r-\rho_r)/(r-1)\) 有迹范数极限
\[
D_1=\left.\frac{d}{dr}(\sigma_r-\rho_r)\right|_{r=1}
   =\frac{G_1-e_1\sigma_1}{A/(2\pi)},
\qquad e_1=\operatorname{Tr}(G_1).
\]
在 \(r=1\) 时两态相同。它们的有符号差的导数满足
\[
\frac12\|D_1\|_1\sim\frac{\pi}{6}\frac{\log A}{A}.
\]
宽度 \(1/\log A\) 的两端条带达到这个领先值。精确的熵恒等式是 \(e_1/(A/(2\pi))=S_1(A)-\log(A/(2\pi))-1\)。因此空间测量读出的领先系数也出现在冯·诺依曼熵的修正项中。 [跨越阶数一的完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7583089487)

## 从两侧趋近阶数 \(2\) {#sec-ou-gaussian-tail-order-two-bridge}

令 \(h=r-2\)，记平方亏损为 \(G_2=C^*C\)，并写 \(e_i=\operatorname{Tr}(G_i)\)（\(i=1,2\)）。平方亏损是大 \(t\) 时 \(t^3\Delta_A(t)\) 的迹范数极限。把这项从积分中提取出来，得到同一条两侧界
\[
  \|G_{2+h}-G_2\|_1\le |h|(2e_1+16e_2),
  \qquad |h|\le \tfrac12 .
\]
小 \(t\) 部分由阶数 \(1\) 的正积分控制，大 \(t\) 部分由 \(\|t^3\Delta_A(t)-G_2\|_1\le 3e_2/t\) 控制。由于 \(e_1,e_2\) 同为 \(\log A\) 阶，归一化亏损在阶数 \(2\) 附近相差 \(O(|h|)\) 的迹范数。结合[平方亏损的深度律](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-square-boundary)，任一固定 \([a,2]\)（\(0<a\le2\)）上的对数深度分布函数一致趋于均匀分布。

对任意 \(r(A)\to2\)，包括从 \(2\) 上方趋近，\(G_r/e_r\) 的有符号深度读出有同一极限。若 \(S_A\) 是两端宽为 \(1/\log A\) 的条带并集，则
\[
  \operatorname{Tr}\bigl(M_{S_A}(\sigma_r-\rho_r)\bigr)
  \sim \tfrac12\|\sigma_r-\rho_r\|_1
  \sim \frac{2}{\pi}\frac{\log A}{A}.
\]
这里 \(\rho_r,\sigma_r\) 均为量子态。上方阶数的论证用迹范数同时控制亏损算子的正负部分。 [跨越阶数二的完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9599#issuecomment-7585828892)

## 固定阶数大于二 {#sec-ou-gaussian-tail-fixed-above-two}

固定 \(r>2\)，沿用相同的单位窗算子、态和先取截断极限的约定。记 \(E_r=PK_A^rP-B^r=(r-1)G_r\)，\(E_2=C^*C\)。定义
\[
h_r(x)=\frac{1-x^{r-1}}{1-x},\qquad h_r(1)=r-1,\qquad
c_r=\int_0^1 h_r(s)\,ds .
\]
书面证明给出正算子逼近
\[
\left\|E_r-h_r(B)^{1/2}E_2h_r(B)^{1/2}\right\|_1=o(\log A).
\]
因此负部分的迹为 \(o(\log A)\)。把 \(E_r\) 除以其迹，所得有符号空间测度的对数深度累积分布仍一致趋于 \([0,1]\) 上的均匀分布。共轭反射仍使每个深度集合的质量在两侧精确平分。

两端宽为 \(1/\log A\) 的条带并集 \(S_A\) 满足
\[
\operatorname{Tr}\bigl(M_{S_A}(\sigma_r-\rho_r)\bigr)
\sim \tfrac12\|\sigma_r-\rho_r\|_1
\sim\frac{r c_r}{\pi}\frac{\log A}{A}.
\]
例如 \(r=3\) 时 \(c_3=3/2\)，领先系数为 \(9/(2\pi)\)。

两个已冻结的 Hilbert–Schmidt 乘积结论是迹范数估计的基础。把越窗映射零延拓，便可视为同一完备复 Hilbert 空间上的自映射。

::: {.theorem #thm-ou-gaussian-hs-product-class title="Hilbert–Schmidt 乘积是迹类算子" lean="D5/S3/Quantum/Analysis/TraceClass/GeneralProduct.isTraceClass_mul_of_isHilbertSchmidt"}
若 \(R,S\) 是完备复 Hilbert 空间上的 Hilbert–Schmidt 算子，则 \(RS\) 是迹类算子。
:::

::: {.theorem #thm-ou-gaussian-hs-product-bound title="Hilbert–Schmidt 乘积的迹范数界" lean="D5/S3/Quantum/Analysis/TraceClass/IdealNorm.traceNorm_mul_le_of_isHilbertSchmidt"}
设 \(R,S\) 是完备复 Hilbert 空间上的 Hilbert–Schmidt 算子，且 \(RS\) 是迹类算子。对任意 Hilbert 基 \((b_i)\)，
\[
\|RS\|_1\le \left(\sum_i\|Rb_i\|^2\right)^{1/2}\left(\sum_i\|Sb_i\|^2\right)^{1/2}.
\]
:::

::: {.theorem #thm-ou-complete-trace-power-defect title="压缩幂亏损的迹范数界" lean="D5/S3/Quantum/Dynamics/PowerCompression/CompleteTracePowerDefect.compressed_power_defect_traceNorm_le"}
设 \(P\) 为完备复 Hilbert 空间上的正交投影，\(S=S^*\)、\(\|S\|\le1\)，越窗算子 \(L=(1-P)SP\) 是 Hilbert–Schmidt 算子。任取 Hilbert 基 \((b_i)\) 和整数 \(n\ge0\)，算子 \(D_n\) 是迹类并满足
\[
D_n=PS^nP-(PSP)^nP,\qquad
\|D_n\|_1\le\binom n2\sum_i\|L b_i\|^2.
\]
:::

当 \(n=0\) 时，角域中的恒等算子零延拓为 \(P\)，故亏损为零。正阶幂中末尾的 \(P\) 可省略。对于下文二项级数，取 \(S=1-K_A\)，则 \(L=-C\)，而 \(PSP\) 在窗内等于 \(1-B\)。压缩幂亏损零延拓到全空间时保留迹范数，因此每个整数阶项都有统一的二项系数界。

证明首先利用幂的越窗核 \(C_n=QK_A^nP\) 与 \(C\) 的 Hilbert–Schmidt 差一致有界。逐幂压缩的递推式得到多项式亏损的迹范数逼近，二项级数则推广到每个固定实数 \(r>2\)。采用正平方亏损的多项式加权逼近，再用局部越窗核与交换子的 Hilbert–Schmidt 极限，对二倍深度条带计数即可得到深度分布。平方亏损的总迹计算沿用[平方态](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-square-boundary)中的冻结平方核积分。 [固定高阶的完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9681#issuecomment-7589226377)

## 谱区间与端点深度的联合分布 {#sec-ou-gaussian-tail-spectral-depth}

沿用固定实阶数 \(r>2\)，制备态 \(H_r/\operatorname{Tr}(H_r)\)，其中 \(H_r=h_r(B)^{1/2}E_2h_r(B)^{1/2}\) 是上一节的正算子逼近。取 \([0,1]\) 上固定的有限不交区间划分 \((J_k)\)，记 \(F_k=\mathbf1_{J_k}(B)\)。先用 Lüders 测量读取所属的谱区间，得到结果 \(k\) 时的未归一化态为 \(F_kH_rF_k/\operatorname{Tr}(H_r)\)。再读出端点侧别 \(\varepsilon\) 与深度 \(U_A\)。

记 \(S_{\varepsilon,t}=\{u:\operatorname{side}(u)=\varepsilon,\ U_A(u)\le t\}\)，并令 \(F(t)=\min(1,\max(0,t))\)。书面证明给出
\[
\frac{\operatorname{Tr}(M_{S_{\varepsilon,t}}F_kH_rF_k)}{\operatorname{Tr}H_r}
\longrightarrow \frac{F(t)}{2c_r}\int_{J_k}h_r(s)\,ds,
\]
且对 \(t\in\mathbb R\) 一致收敛。极限中的谱区间、侧别和对数深度相互独立。谱区间的权重由密度 \(h_r(s)/c_r\) 决定，两侧的概率各为 \(1/2\)。当 \(r=3\) 时，谱的下半区间和上半区间的极限概率分别为 \(5/12\) 和 \(7/12\)。

对实系数多项式 \(p\)，在 \(q\to0\)、\(Aq\to\infty\) 时，单侧距端点 \(q\) 至 \(2q\) 的深度条带的未归一化质量趋于 \((\log 2)/(4\pi^2)\int_0^1p(s)^2\,ds\)。将多项式 \(-s(1-s)p(s)^2\) 代入固定多项式的压缩迹公式，即可确定该系数。对任意多项式权重应用同一迹公式可知，正谱测度 \(J\mapsto\operatorname{Tr}(E_2\mathbf1_J(B))/\log A\) 弱收敛到 \(ds/(2\pi^2)\)，其极限在区间端点处的质量为零。利用端点附近的连续截断和 Hilbert–Schmidt 乘积估计，可将一致深度极限推广至每个精确的谱区间。

以 \(E_r/\operatorname{Tr}(E_r)\) 作有符号迹配对，得到相同的联合极限。对谱区间、侧别和深度的任意绝对值不超过一的有界实函数，相应的顺序测量算子的算子范数不超过一。根据[已冻结的迹配对不等式](appendix-h-gaussian-airy-operator.md#thm-ou-gaussian-tail-airy-trace-pairing)，有符号读出与制备态读出之间的差至多为 \(2\|E_r-H_r\|_1/\operatorname{Tr}(E_r)=o(1)\)，并且对上述函数一致成立。[联合分布的完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9721#issuecomment-7593310926)

## 分箱记录的全变差极限 {#sec-ou-gaussian-tail-depth-variation}

对相同的固定有限谱区间划分，上一节的联合极限可以加强为全变差范数收敛。这里 \(\|\nu\|_{\mathrm{var}}=\sup_{|f|\le1}|\int f\,d\nu|\)，上确界取遍相应的有界可测实函数。记正逼近制备态的记录为 \(\mathbb P_A\)，归一化幂亏损的有符号记录为 \(\mathbb S_A\)。极限乘积记录 \(\Pi\) 的各分量为
\[
\Pi(k,\varepsilon,V)=\frac{\int_{J_k}h_r(s)\,ds}{2c_r}\,|V\cap[0,1]|,
\]
其中 \(|\cdot|\) 为 Lebesgue 测度。则
\[
\|\mathbb P_A-\Pi\|_{\mathrm{var}}\to0,
\qquad \|\mathbb S_A-\Pi\|_{\mathrm{var}}\to0.
\]
因此，即使深度测试函数随 \(A\) 变化，该极限也控制每个有界测试。

在重新缩放的半直线模型中，实系数多项式 \(p\) 加权的越窗算子的局部迹测度在正伸缩下不变。取对数便得到平移不变的局部有限测度。用向内坐标 \(x\) 表示，其密度为
\[
\frac{1}{4\pi^2}\left(\int_0^1p(s)^2\,ds\right)\frac{dx}{x}.
\]
每个缩放条带内的整个局部越窗算子在 Hilbert–Schmidt 范数下收敛，因此其 Gram 算子在迹范数下收敛，并控制条带内所有可测子集。对内部深度条带求和，以总质量控制剩余部分，再应用谱截断逼近，就得到全变差极限。

若将固定分箱换成逐个谱值的测量，则出现一个精确的阻碍。有限窗的压缩算子是紧算子，因而精确谱读出只有可数支撑。连续的极限谱密度在该支撑上的质量为零。在归一化记录有定义的每个有限宽度上，逐个谱值的记录与连续乘积测度的全变差距离均为 \(2\)。对有符号亏损记录也成立，因为标量谱 Jensen 不等式保证每个单独特征空间上的亏损压缩非负。[完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9735#issuecomment-7595197984)

## 反转两次区间测量的顺序 {#sec-ou-gaussian-tail-reverse-depth}

沿用 \(r>2\)、固定有限谱区间划分与正算子态 \(T=H_r/\operatorname{Tr}H_r\)。记 \(F=\mathbf1_J(B)\) 为谱区间投影，\(M=M_{\{\operatorname{side}=\varepsilon,\ U_A\in V\}}\) 为空间侧别及深度区间 \(V\) 对应的投影。两次 Lüders 投影在先测谱区间时给出分支算子 \(MFTFM\)，在先测空间区间时给出 \(FMTMF\)。两者的迹权重有相同的渐近值
\[
\frac{1}{2c_r}\left(\int_J h_r(s)\,ds\right)|V\cap[0,1]|+o(1).
\]
该误差对两侧及所有深度区间一致成立，包括端点随 \(A\) 变化的区间。深度区间数量固定时，两种有限记录趋于相同的乘积分布。端点变化时，乘积分布的权重采用当前宽度对应的区间。

令 \(X=C h_r(B)^{1/2}\)，于是 \(H_r=X^*X\)。书面证明得到加权交换子估计
\[
\|X[M,F]\|_2=o(\sqrt{\log A}).
\]
对每个累积深度截断作光滑逼近，可使其 \(1/2\) 阶分数 Sobolev 半范数一致有界。Cauchy 核由此控制光滑截断与 \(B\) 的 Hilbert–Schmidt 交换子。精确截断与光滑截断的差支撑在数量有界的深度条带及内部区域。结合局部越窗估计、多项式逼近与谱边界截断，便得到对 \(V\) 一致成立的上述估计。

利用 \(XMF\) 与 \(XFM\) 的 Gram 算子，通过 Hilbert–Schmidt 乘积的迹范数界，可进一步得到
\[
\|FMTMF-MFTFM\|_1=o(1).
\]
以 \(T=E_r/\operatorname{Tr}E_r\) 作有符号输入时也成立。分支算子保留各自的结果权重。[完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9747#issuecomment-7596609215)

## 不读取谱区间测量结果时的态扰动 {#sec-ou-gaussian-tail-unread-spectral-pinching}

将 \([0,1]\) 划分为 \(m_A\) 个不交区间 \(J_k\)，令 \(F_k=\mathbf1_{J_k}(B)\)。读出所属区间后丢弃测量结果，对算子的作用是 \(\Pi_A(X)=\sum_k F_k X F_k\)。此映射保持迹并压缩迹范数，且精确保留 \(B\) 的谱边缘分布。

::: {.theorem #thm-ou-complete-finite-pinching title="有限正交压缩的迹范数界" lean="D5/S3/Quantum/Analysis/TraceClass/FinitePinching.norm_sum_compress_eq_and_le"}
设 \(X\) 是完备复 Hilbert 空间上的任意迹类算子，\((F_k)\) 是有限族两两正交的自伴投影。各压缩块及其有限和均为迹类，且
\[
\left\|\sum_{k}F_k X F_k\right\|_1
=\sum_k\|F_k X F_k\|_1\le\|X\|_1.
\]
:::

该定理允许投影族不覆盖整个空间，也允许空族。对这里的谱区间划分，各投影之和为恒等算子，因此也由迹的循环性得到保迹性。

记 \(T_2=E_2/\operatorname{Tr}E_2\)、\(\nu_A(J)=\operatorname{Tr}(T_2\mathbf1_J(B))\)，并定义
\[
d_A=\sup_{0\le s\le1}|\nu_A([0,s])-s|,\qquad
\epsilon_A=\|[B,T_2]\|_1.
\]
前面的谱测度极限给出 \(d_A\to0\)，越窗核差的 Hilbert–Schmidt 界给出 \(\epsilon_A=O((\log A)^{-1/2})\)。令 \(N_\delta\) 为所有区间端点及 \(0,1\) 的闭 \(\delta\) 邻域在 \([0,1]\) 中的并集。书面证明得到常数 \(M<\infty\)，使每个 \(\delta>0\) 均满足
\[
\|\Pi_A(T_2)-T_2\|_1\le 4\sqrt{\nu_A(N_\delta)}+2M\epsilon_A/\delta.
\]
对 \(e^{itB}T_2e^{-itB}\) 作频域支撑受限的正概率平均，可去掉谱间距超过 \(\delta\) 的矩阵元，代价至多 \(M\epsilon_A/\delta\)。再移去所有端点邻域的谱投影，剩余不同区间之间的矩阵元为零。Hilbert–Schmidt 乘积界控制移去端点邻域所造成的迹范数误差。

由 \(\nu_A(N_\delta)\le\min\{1,2(2m_A+2)(\delta+d_A)\}\)，只要 \(m_A=o(\sqrt{\log A})\) 且 \(m_A d_A\to0\)，上述迹范数趋于零，且与端点的选择无关。特别地，任意固定数量的谱区间均可随 \(A\) 移动。因 \(h_r(B)^{1/2}\) 与所有谱投影交换，正逼近态 \(H_r/\operatorname{Tr}H_r\) 也有此性质。再由 \(\|E_r-H_r\|_1=o(\log A)\) 及迹范数压缩性，结论推广到有符号算子 \(E_r/\operatorname{Tr}E_r\)（固定 \(r>2\)）。

原来的两宽度态差满足
\[
\|\Pi_A(\sigma_r-\rho_r)-(\sigma_r-\rho_r)\|_1=o(\log A/A),
\]
因为 \(\Pi_A\) 精确固定 \(B^r\)，而 \(\operatorname{Tr}(PK_A^rP)=A/(2\pi r)\)。因此原有迹距离及端点条带测量的领先系数保持不变。

对于抽象的近似交换态和连续极限谱测度，任意精细谱划分会有实质障碍。取 \(2n\) 个均匀中点谱值，将每对相邻基向量的等权叠加态以权重 \(1/n\) 混合。交换子的迹范数为 \(1/(2n)\)，谱累积分布误差为 \(1/(4n)\)。把每对拆成两个区间会造成恰为 \(1\) 的迹范数扰动。对二进制细分序列，固定的两个 Borel 集也能拆开这些对。此反例确定了抽象前提的适用边界。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9785#issuecomment-7601891289)

## 空间深度测量的精确分辨率阈值 {#sec-ou-gaussian-tail-sharp-spatial-pinching}

固定实阶数 \(r\ge2\)，沿用先取高斯截断极限的约定。对单位窗的有限空间区间划分 \(\mathscr P\)，定义不读取测量结果的压缩 \(\Pi_{\mathscr P}(X)=\sum_{D\in\mathscr P}M_D X M_D\)，并记 \(\mathcal D_{\mathscr P}(X)=\|X-\Pi_{\mathscr P}(X)\|_1\)。设 \(k\) 为允许的内部切分点数量。令
\[
Z_2=\frac{E_2}{\operatorname{Tr}E_2},\qquad Z_{H,r}=\frac{H_r}{\operatorname{Tr}H_r},\qquad Z_{E,r}=\frac{E_r}{\operatorname{Tr}E_r}.
\]
书面证明得到以下最坏情形的同阶估计。对每个 \(Z\in\{Z_2,Z_{H,r},Z_{E,r}\}\)，
\[
\sup_{\mathscr P}\mathcal D_{\mathscr P}(Z)\asymp_r\min\{1,k/\log A\},\qquad k\ge1.
\]
两侧采用相同的至多 \(m\ge2\) 个深度区间时，估计中的 \(k\) 换成 \(m\)，同阶结论仍成立。上下界常数独立于切分点位置及其随 \(A\) 的变化。因而对所有这些划分一致消失的充要条件为允许的区间数量 \(o(\log A)\)。

将越窗核的分离矩形写成可积的秩一 Laplace 积分，可把单个空间切分的非对角块迹范数一致控制在常数内。再用光滑乘子交换子及二项级数的局部递推，将此估计推广到正逼近态和有符号亏损。连续执行各二分测量，利用[有限正交压缩定理](#thm-ou-complete-finite-pinching)的迹范数压缩性，累加各切分的代价。


::: {.theorem #thm-ou-localized-trace-power-difference title="局部化算子幂差的迹范数界" lean="D5/S3/Quantum/Analysis/TraceClass/LocalizedPowerDifference.traceNorm_localized_power_difference_le"}
设 \(S,T\) 是完备复 Hilbert 空间上的有界压缩算子（\(\|S\|,\|T\|\le1\)），\(W\) 为任意有界算子。若 \(D=(S-T)W\) 和 \(H=TW-WT\) 属于迹类，则对每个自然数 \(n\)，\((S^n-T^n)W\) 属于迹类，且
\[
\|(S^n-T^n)W\|_1\le n\|D\|_1+\binom n2\|S-T\|\,\|H\|_1.
\]
:::

取 \(S=1-K_A\)，\(T=PSP+QSQ\)，\(W=\psi\) 为支撑在窗内的光滑乘子。分离矩形和光滑交换子估计提供两项局部迹类前提。左乘 \(P\) 后，利用 \(\|S-T\|\le2\)，得到空间切分证明的有限幂次估计。

下界来自真实半线极限。选择位于 \([A^{-3/4},A^{-1/4}]\) 内的二倍深度条带。半线亏损在固定条带上的压缩是非零正迹类算子，必存在一个切分使其两侧非对角块非零。把条带内相应的两支单位测试向量缩放回每个互不相交的条带，利用一致的局部极限累加非对角配对。每增加一个这样选择的切分便得到常数量级的未归一化下界。

记原两宽度态差 \(\Xi_r=\sigma_r-\rho_r\)。其迹范数扰动也有精确的最坏情形尺度
\[
\sup_{\mathscr P}\mathcal D_{\mathscr P}(\Xi_r)\asymp_r\frac{\log A}{A}\min\{1,k/\log A\}.
\]
任意有限可测空间划分都精确保留乘法观测量的期望，包括端点条带的质量差。由该条带的领先系数与迹范数压缩性进一步得到，对所有这样的空间划分一致成立
\[
\tfrac12\|\Pi_{\mathscr P}(\Xi_r)\|_1\sim\tfrac12\|\Xi_r\|_1\sim\frac{r c_r}{\pi}\frac{\log A}{A}.
\]
[完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9828#issuecomment-7607729896)

## 分数阶空间测量的精确阈值 {#sec-ou-gaussian-tail-fractional-spatial-pinching}

阶数 \(1<r\le2\) 时，亏损 \(E_r=PK_A^rP-B^r\) 为正迹类算子，记 \(e_r=\operatorname{Tr}E_r\)，\(Z_r=E_r/e_r\)。对于固定的紧阶数区间 \(J=[1+\delta,2]\)（\(0<\delta\le1\)），书面证明给出对 \(r\in J\) 一致的最坏情形估计
\[
\begin{aligned}
\sup_{\mathscr P}\mathcal D_{\mathscr P}(Z_r)&\asymp_J\min\{1,k/\log A\},\\
\sup_{\mathscr P}\mathcal D_{\mathscr P}(\Xi_r)&\asymp_J\frac{\log A}{A}\min\{1,k/\log A\}.
\end{aligned}
\]
上确界遍及至多 \(k\ge1\) 个内部切分点的区间划分。对每个 \(A,r,k\)，同一个划分达到两项下界的量级。两侧采用相同的至多 \(m\ge2\) 个深度区间时，\(m\) 替代 \(k\)；一致消失的阈值仍为 \(o(\log A)\)。

::: {.theorem #thm-ou-truncated-localized-trace-power-difference title="局部幂差的截断求和界" lean="D5/S3/Quantum/Analysis/TraceClass/LocalizedPowerDifferenceTruncated.traceNorm_localized_power_difference_truncated_le"}
在完备复 Hilbert 空间上，设 \(S,T\) 为范数至多为一的有界算子，\(W\) 为任意有界算子。若 \(D=(S-T)W\) 与 \(H=TW-WT\) 属于迹类，则对每个自然数 \(n\)，\((S^n-T^n)W\) 属于迹类，且
\[
\|(S^n-T^n)W\|_1
\le n\|D\|_1+\left(\sum_{i=0}^{n-1}\min\{2,i\|S-T\|\}\right)\|H\|_1.
\]
:::

当 \(n\ge1\) 时，零次项为零，其余各项至多为二，因而交换子系数至多为 \(2(n-1)\)。二项系数 \(a_n(r)=(-1)^n\binom rn\) 满足 \(\sum_{n\ge1}n|a_n(r)|=2r\)。因此每个空间切分对未归一化亏损的迹范数扰动存在与 \(A\) 和 \(1<r\le2\) 无关的常数上界。真实半线极限的非零正迹类条带压缩提供跨切分配对，在紧阶数区间取有限组测试向量，再在分离的二倍深度条带中累加配对，给出匹配的下界。

任意有限可测空间划分仍精确保留空间边缘分布。利用跨过阶数一的归一化深度律与阶数二的迹范数过渡估计，可得
\[
\tfrac12\|\Pi_{\mathscr P}(\Xi_r)\|_1\sim\tfrac12\|\Xi_r\|_1\sim\frac{r c_r}{\pi}\frac{\log A}{A}.
\]
这里的相对渐近等价对所有 \(1<r\le2\) 与有限可测空间划分一致成立，包括随 \(A\) 趋近阶数一的情形。阶数一处的算子导数需要进一步的迹类控制，书面证明给出了抽象对角反例。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9851#issuecomment-7610095595)

## 跨阶数一的空间测量阈值 {#sec-ou-gaussian-tail-entropy-spatial-pinching}

取固定紧区间 \(J\subset(0,2]\)。记除差亏损为 \(G_r=(PK_A^rP-B^r)/(r-1)\)，并在 \(r=1\) 处取 \(G_1=P(K_A\log K_A)P-B\log B\)。令 \(g_r=\operatorname{Tr}G_r\)、\(\eta_r=G_r/g_r\)，并令 \(D_r=(G_r-g_r\sigma_r)/T_r\) 为两宽度态差的除差，在阶数一处为迹范数意义下的导数。

令 \(\Lambda=1+\log A\)，\(A>1\)。在至多 \(k\ge1\) 个切分点的空间区间划分中，书面证明得到一致于 \(r\in J\) 的两项最坏情形估计
\[
\begin{aligned}
\sup_{\mathscr P}\mathcal D_{\mathscr P}(\eta_r)&\asymp_J\min\{1,k/\Lambda\},\\
\sup_{\mathscr P}\mathcal D_{\mathscr P}(D_r)&\asymp_J\frac{\Lambda}{A}\min\{1,k/\Lambda\}.
\end{aligned}
\]
同一个划分给出两项下界。两侧共用至多 \(m\ge2\) 个深度区间时，以 \(m\) 替代 \(k\)。在宽窗极限，阈值仍为 \(o(\log A)\)。

::: {.theorem #thm-ou-right-localized-resolvent-trace-norm title="右局部化预解算子亏损的迹范数界" lean="D5/S3/Quantum/Dynamics/ResolventCompression/LocalizedResolventTraceNorm.localized_resolvent_trace_norm"}
在复 Hilbert 空间 $\mathcal H$ 上，设 $K\ge0$ 为有界算子，$P=P^*=P^2$，$W=PWP$ 为有界算子，$t>0$。以下各式均在 $\mathcal H$ 上取算子，特别地，$1$ 是全空间的恒等算子。假设 $J=(KW-WK)P$ 属于迹类，并记

$$
R=(K+t1)^{-1},\qquad S=(PKP+t1)^{-1},\qquad D=P(R-S)P .
$$

则 $DW$ 属于迹类，且

$$
DW=(SP-PR)JS,\qquad
\|DW\|_1\le \|PK(1-P)\|\,t^{-3}\,\|J\|_1 .
$$

:::

::: {.proof #pf-ou-right-localized-resolvent-trace-norm}
记 $T=K+t1$、$T_P=PKP+t1$。由 $W=PWP$ 有 $J=TW-WT_P$ 及 $PTW=T_PW$。又因 $S$ 与 $P$ 交换，$SPJS=WS-SW$ 与 $PRJS=WS-PRW$ 相减即得所求恒等式。利用 $PT-T_PP=PK(1-P)$，得 $SP-PR=S\,PK(1-P)R$。迹类理想不等式与 $\|S\|,\|R\|\le t^{-1}$ 给出系数 $t^{-3}$。
完整证明由 Lean 内核检查。
:::

取 $K=K_A$、$P=M_I$、$W=M_\phi$，其中 $\phi$ 是支集在窗内的光滑函数。书面交换子估计把 $[K_A,M_\phi]$ 分成加权迹类项和 Schatten $p$ 余项，两项的迹范数均有与 $A$ 无关的界，因为 $0<p<1$ 时 $\|E\|_1\le\|E\|_p$。右乘 $P$ 保持该界，且 $\|PK_A(1-P)\|\le1$，故 [@thm-ou-right-localized-resolvent-trace-norm] 给出右局部化乘积 $DM_\phi$ 的大移位界 $O(t^{-3})$。

书面证明另行估计 $[D,M_\phi]$ 以及 $DM_\phi$ 的小移位行为。取 $0<p<\min(1,\inf J)$，小移位迹范数为 $O(t^{-1-p})$，因此除差积分也适用于阶数一和更低的正阶数。半线极限的跨切分测试给出宽窗下界，有限宽度用连续性和共同切分补足。

任意有限或可数的可测空间划分精确保留乘法观测量的期望，并保留 \(D_r\) 的领先半迹范数。其系数为 \(r\mathcal J(F_r)/\pi\)，乘以 \(\log A/A\)，其中 \(F_r(s)=(s^r-s)/(1-r)\)，\(F_1(s)=-s\log s\)，\(\mathcal J(F)=\int_0^1 F(s)/(s(1-s))\,ds\)。阶数一的系数是 \(\pi/6\)。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9873#issuecomment-7612673925)

## 阶数二的临界对数深度格点 {#sec-ou-gaussian-tail-critical-depth-lattice}

在一侧，距端点的距离每缩小一倍，对数深度就增加 $\log 2$。按固定步长 $\ell$ 划分深度，相邻的空间切分点到端点的距离之比便是 $e^{-\ell}$。两侧合计约有 $2\log A/\ell$ 个切分点，处在上一节给出的临界尺度上。丢弃测量结果会抹去不同格之间的算子块。下面计算这些块合起来的迹范数。

在固定物理半宽 $A$ 和中心先取高斯截断极限，采用去载波后的单支、全权重正 Cauchy 协方差。它在 $L^2([-A,A],dx/(2A))$ 上的核为 $(1-i(x-y)/2)^{-1}$。沿用单位窗 $I=[-1,1]$，取 $P=M_I$、$Q=1-P$、$a=2/A$。采用相位 $e^{-iu\xi}$、系数 $(2\pi)^{-1/2}$ 的酉 Fourier 变换。全线算子 $K_A$ 的乘子为 $\mathbf1_{\xi>0}e^{-a\xi}$，卷积核为 $[2\pi(a-iw)]^{-1}$。以 $B=PK_AP$、$C=QK_AP$ 记保留与越窗的两块。酉变换 $U_A f(u)=f(Au)/\sqrt2$ 将协方差化为 $(2\pi/A)B$。在单位窗上记

$$
\begin{aligned}
X_2&=PK_A^2P=PK_{A/2}P,& W_2&=\operatorname{Tr}X_2,& T_2&=\operatorname{Tr}B^2,\\
G_2&=X_2-B^2=C^*C,& g_2&=\operatorname{Tr}G_2,& \eta_2&=G_2/g_2,\\
\sigma_2&=X_2/W_2,& \rho_2&=B^2/T_2,& D_2&=\sigma_2-\rho_2 .
\end{aligned}
$$

这里 $D_2$ 也是前文的两宽度态差除差，因为 $2-1=1$。

::: {.theorem #thm-ou-order-two-critical-depth-disturbance title="阶数二在固定对数深度间距下的扰动" status="written-proof" proof="pf-ou-order-two-critical-depth-disturbance" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Order-two disturbance at fixed logarithmic-depth spacing" request="https://github.com/the-omega-institute/trureturing-requests/issues/1974"}
在上述模型中取 $A>2$，并固定与 $A$ 无关的 $\ell>0$。令 $s=-\log(1-|u|)$，其中 $\log$ 为自然对数。用以下任一种取整约定

$$
n=\left\lfloor\frac{\log(A/2)}{\ell}\right\rfloor
\qquad\text{或}\qquad
n=\left\lfloor\frac{\log A}{\ell}\right\rfloor .
$$

每侧取 $n$ 个深度格 $j\ell\le s<(j+1)\ell$（$0\le j<n$）和一个尾格 $s\ge n\ell$。窗的中心与端点都是零测集。令 $\Pi_{A,\ell}(Y)=\sum_D M_DYM_D$，其中 $M_D$ 为格 $D$ 的指示函数乘法投影。

令 $C_m$ 为 $L^2(0,\ell)$ 上核为 $k(x-y-m\ell)$ 的算子，其中 $m\in\mathbb Z$，且

$$
k(w)=\frac{w}{8\pi^2\sinh(w/2)},\qquad k(0)=\frac{1}{4\pi^2}.
$$

定义跨格的算子值符号及其归一化相位平均

$$
L_\ell(\theta)=\sum_{m\ne0}e^{im\theta}C_m,\qquad
d_\ell=\frac{1}{\ell k(0)}\int_0^{2\pi}\|L_\ell(\theta)\|_1\,\frac{d\theta}{2\pi}.
$$

该级数在迹范数下一致收敛，且 $0<d_\ell<2$。对任一种取整约定，当 $A\to\infty$ 时，全迹范数扰动满足

$$
\begin{aligned}
\|(1-\Pi_{A,\ell})\eta_2\|_1
&=d_\ell+O_\ell((\log A)^{-1/2}),\\
\|(1-\Pi_{A,\ell})D_2\|_1
&=\frac{\log A}{A}\left(\frac{2}{\pi}d_\ell+O_\ell((\log A)^{-1/2})\right).
\end{aligned}
$$

因此半迹范数在相同尺度上的领先系数分别为 $d_\ell/2$ 和 $d_\ell/\pi$。先取 $A\to\infty$ 得到 $d_\ell$，再变动间距，则 $\lim_{\ell\downarrow0}d_\ell=2$，且 $d_\ell=\Theta(1/\ell)$（$\ell\to\infty$）。
:::

::: {.proof #pf-ou-order-two-critical-depth-disturbance}
本节证明由 loning 提供。

$K_AP$ 的核平方可积，故 $X_2=(K_AP)^*(K_AP)$ 与 $B^2$ 均为迹类，两者之差为非零的 $C^*C$。积分 $K_AP$ 在 Fourier 表示中的核模方得 $W_2=A/(4\pi)$。把物理窗平方核积分乘以 $(A/(2\pi))^2$，得到

$$
T_2=\frac{A\arctan A-\tfrac12\log(1+A^2)}{2\pi^2},\qquad
g_2=W_2-T_2=\frac{\log A+1+O(A^{-2})}{2\pi^2}.
$$

代入 $B^2=X_2-G_2$ 得 $D_2=(g_2/T_2)(\eta_2-\sigma_2)$，其中 $g_2/T_2=(2/\pi)(\log A)/A\,(1+O((\log A)^{-1}))$。[冻结的平方核积分](appendix-h-gaussian-clock-readout.md#thm-ou-gaussian-tail-kernel-square)

$\Pi_{A,\ell}$ 是 $2n+1$ 个二分压缩的复合。每个切分只删去一对互为伴随的块。令 $x,y\ge0$ 为切分两侧到切分点的距离，$\alpha=4/A$，$\epsilon=\pm1$，$\zeta=e^{i\epsilon\pi/4}$。$X_2$ 的相应块核 $[2\pi(\alpha-i\epsilon(x+y))]^{-1}$ 可写为秩一核 $(\zeta/2\pi)e^{-\zeta\alpha t}e^{-\bar\zeta xt}e^{-\bar\zeta yt}$ 对 $t>0$ 的积分。两侧长度各不超过 $2$，所以被积算子的迹范数至多为 $(2\pi)^{-1}e^{-\alpha t/\sqrt2}\min(2,1/(\sqrt2 t))$，积分为 $O(1+\log A)$。用正交压缩的迹范数收缩性逐项累加，再除以 $W_2$，得 $\|(1-\Pi_{A,\ell})\sigma_2\|_1=O_\ell((\log A)^2/A)$。[冻结的有限正交压缩界](#thm-ou-complete-finite-pinching)

令 $b=e^{-n\ell}$。两个取整方式均给出 $n\ell=\log A+O_\ell(1)$ 与 $1/2\le b/a<e^\ell$。从每个端点分别向窗内和窗外量距离 $x\in(0,2)$ 与 $z>0$。越窗核为 $[2\pi(a\pm i(x+z))]^{-1}$。将其在 $b<x<1$ 上换成 $a=0$ 的核，其余置零，合成 $\widetilde C$。在 $x<b$、$x>1$、$b<x<1$ 三段，Hilbert–Schmidt 误差平方（略去因子 $(2\pi)^{-2}$）分别以 $\pi b/(2a)$、$\log 2$、$a^2/(6b^2)$ 为界。第三项来自两倒数之差的模不超过 $a/(x+z)^2$。每侧模型核的模方积分为 $(2\pi)^{-2}\int_b^1 dx/x=n\ell k(0)$。将 Gram 算子之差拆成 $(C-\widetilde C)^*C+\widetilde C^*(C-\widetilde C)$，用 Hilbert–Schmidt 乘积界得

$$
\|G_2-\widetilde C^*\widetilde C\|_1=O_\ell(\sqrt{\log A}).
$$

这里可把矩形算子嵌入相应 Hilbert 空间直和的非对角块来应用乘积界。施加 $1-\Pi_{A,\ell}$ 至多使误差加倍，因此尾格和跨侧块也受这个误差控制。[冻结的乘积迹类性](#thm-ou-gaussian-hs-product-class) · [冻结的乘积范数界](#thm-ou-gaussian-hs-product-bound)

取 $x=e^{-s}$、$z=e^{-t}$，酉变换分别带入 Jacobian 平方根 $e^{-s/2}$、$e^{-t/2}$。去掉常相位后，模型越窗核为 $h(t-s)=1/[4\pi\cosh((t-s)/2)]$，其中 $0<s<n\ell$、$t\in\mathbb R$。令 $q=e^w$，则 $h$ 的卷积乘子为 $(2\pi)^{-1}\int_0^\infty q^{-1/2-i\xi}/(1+q)\,dq=1/(2\cosh(\pi\xi))$。故 Gram 卷积乘子为 $g(\xi)=1/(4\cosh^2(\pi\xi))$。Lean 验证了[连续 Hankel 核的傅里叶乘子](lean:D5/S3/Quantum/Analysis/Hankel/CarlemanFourier.continuousKernel_fourier)。将 Gram 核变回正半轴上的距离坐标，可直接积分

$$
\frac{\sqrt{xy}}{4\pi^2}\int_0^\infty\frac{dz}{(x+z)(y+z)}
=\frac{\sqrt{xy}}{4\pi^2}\frac{\log y-\log x}{y-x}
=k(s-t),\qquad x=e^{-s},\quad y=e^{-t}.
$$

对角值由连续延拓得到。两侧输入和两侧窗外输出分别正交，所以模型 Gram 算子是卷积核 $k$ 在 $(0,n\ell)$ 上压缩的两个正交副本，在尾格上为零。每个副本的迹为 $n\ell k(0)$。

记 $I_j=(j\ell,(j+1)\ell)$。$C_m$ 是以 $h(t-x)$ 和 $h(t-y-m\ell)$ 为两向量的秩一算子对 $t$ 的积分。由 $h$ 的指数衰减，每个向量的 $L^2(0,\ell)$ 范数都至多为常数乘以 $e^{-\operatorname{dist}(t,I_j)/2}$，其中 $j$ 为对应格的编号。在两格间隙上，两距离之和等于 $\gamma=(|m|-1)\ell$。从每个相对的格边缘向外走，两距离之和至少按行进距离增长。两端各积分一条指数尾，得到 $\|C_m\|_1\le c(\gamma+6)e^{-\gamma/2}$（$m\ne0$，$c$ 为绝对常数）。$C_0$ 是单格 Gram 算子，故 $C_0\ge0$ 且 $\operatorname{Tr}C_0=\ell k(0)$。于是 $\sum_m(1+|m|)\|C_m\|_1<\infty$，这也给出 $L_\ell$ 的一致迹范数收敛。

一个副本删去对角格后，$(i,j)$ 块为 $C_{j-i}$（$i\ne j$），即 $T_n^{\rm off}=\sum_{m\ne0} S_m\otimes C_m$，其中 $(S_m f)_i=f_{i+m}$，越界则补零。把 $S_m$ 换成按模 $n$ 取下标的循环移位 $V_m$，差算子的非零奇异值有 $\min(n,|m|)$ 个，均为一。因此循环化的迹范数误差至多为 $\sum_{m\ne0}|m|\|C_m\|_1=O_\ell(1)$。有限 Fourier 变换把循环算子分成作用于整格空间的块 $L_\ell(2\pi p/n)$（$0\le p<n$）。范数函数的 Lipschitz 常数至多为 $\sum_m|m|\|C_m\|_1$，所以等距采样的范数和与 $n$ 倍相位平均相差 $O_\ell(1)$。由此 $\|T_n^{\rm off}\|_1=n\ell k(0)d_\ell+O_\ell(1)$。

$C_1$ 的核严格为正，且它是 $L_\ell$ 的第一 Fourier 系数，所以 $d_\ell>0$。令 $F_\theta=C_0+L_\ell(\theta)$。它在完备的扭相 Fourier 基 $\ell^{-1/2}e^{i\omega_j x}$（$\omega_j=(\theta+2\pi j)/\ell$，$j\in\mathbb Z$）上对角化。将第 $m$ 格的积分变量改为 $y+m\ell$，相位 $e^{im\theta}$ 并入平面波，各格铺满实线，故特征值为 $g(\omega_j)>0$。于是 $F_\theta$ 为正且单射。逐项取迹再平均，得到 $\int_0^{2\pi}\operatorname{Tr}F_\theta\,d\theta/(2\pi)=\operatorname{Tr}C_0=\ell k(0)$。若 $J$ 是 $F_\theta-C_0$ 的正谱投影，则

$$
\|F_\theta-C_0\|_1
=\operatorname{Tr}F_\theta+\operatorname{Tr}C_0
 -2\operatorname{Tr}((1-J)F_\theta)-2\operatorname{Tr}(JC_0).
$$

当 $1-J\ne0$ 时，$F_\theta$ 的正性和单射性保证第一项扣除量严格为正。当 $J=1$ 时，第二项扣除量严格为正。取相位平均得 $d_\ell<2$。两个模型副本合计贡献 $2n\ell k(0)d_\ell$，物理 Gram 扰动与此相差 $O_\ell(\sqrt{\log A})$。由 $2n\ell k(0)=(\log A)/(2\pi^2)+O_\ell(1)$，除以 $g_2$ 得第一式。对 $D_2$，用反三角不等式可知，乘上 $g_2/T_2$ 后参考态的扰动对全迹范数的影响至多为 $O_\ell((\log A)^3/A^2)$，代入迹比即得第二式。

令 $t_\ell=\ell k(0)$。由三角不等式，$\operatorname{Tr}F_\theta+t_\ell-\|F_\theta-C_0\|_1$ 介于零与 $2\min(\operatorname{Tr}F_\theta,t_\ell)$ 之间。取 $\delta=\sqrt{\ell}$，在距 $2\pi\mathbb Z$ 小于 $\delta$ 的相位弧上用 $2t_\ell$ 作界。弧外按 $\omega_j$ 铺开积分，并除以 $t_\ell$，得到

$$
0\le 2-d_\ell
\le \frac{2\delta}{\pi}+\frac{1}{\pi k(0)}\int_{|\xi|\ge\delta/\ell}g(\xi)\,d\xi
\longrightarrow0\qquad(\ell\downarrow0).
$$

对 $\ell\ge1$，跨格指数界给出 $\sum_{m\ne0}\|C_m\|_1$ 的绝对上界。取 $[\ell-1,\ell]$ 与 $[0,1]$ 的单位指示函数分别测试 $C_1$ 的输出与输入，得到 $\|C_1\|_1\ge\min_{[-2,0]}k>0$。第一 Fourier 系数的范数至多为符号范数的相位平均，故此平均有与 $\ell$ 无关的正下界。除以 $t_\ell$ 即得大间距下的 $\Theta(1/\ell)$。
:::

这里的系数适用于先取截断极限后的单支协方差、阶数二和指定的等距深度格。冻结声明提供平方核积分、有限正交压缩及 Hilbert–Schmidt 乘积估计。齐次比较、格上的 Fourier 极限和间距界属于书面证明。

格宽变小时，单格压缩接近常数方向上的秩一算子。其权重与扭相 Fourier 主模的权重相等处，决定了迹范数亏量中对数项的尺度。

::: {.theorem #thm-ou-order-two-small-spacing-expansion title="阶数二对数深度格点系数的小间距展开" status="written-proof" proof="pf-ou-order-two-small-spacing-expansion" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Small-spacing expansion of the order-two logarithmic-depth lattice coefficient" request="https://github.com/the-omega-institute/trureturing-requests/issues/1983"}
沿用 [@thm-ou-order-two-critical-depth-disturbance] 的全权重单载波 Cauchy 模型。先在固定物理半宽 $A$ 和固定窗中心时取高斯截断极限，再对每个固定的深度间距 $\ell>0$ 取 $A\to\infty$，得到全迹范数系数 $d_\ell$。深度格数可取 $\lfloor\log(A/2)/\ell\rfloor$ 或 $\lfloor\log A/\ell\rfloor$，两侧各保留一个尾格。对任一约定，令 $L=\log(1/\ell)$，随后取 $\ell\downarrow0$，则

$$
\begin{aligned}
2-d_\ell
={}&\frac{\ell}{\pi^2}\bigl[L+\log(4\pi^2)+1\bigr]-\frac{\ell^2}{4\pi^4}\\
&-\frac{7\ell^3L^3}{144\pi^4}+\frac{\ell^3L^2\log L}{24\pi^4}+O(\ell^3L^2).
\end{aligned}
$$

对数均为自然对数，余项常数为绝对常数。在物理窗中，$\eta_2$ 的扰动全、半迹范数系数分别为 $d_\ell$ 和 $d_\ell/2$。$D_2$ 的扰动在 $(\log A)/A$ 尺度上的全、半迹范数系数分别为 $(2/\pi)d_\ell$ 和 $d_\ell/\pi$。
:::

::: {.proof #pf-ou-order-two-small-spacing-expansion}
本证明由 loning 提供。

**单格压缩与扭相 Fourier 基。** 沿用 $C_m$、$F_\theta=C_0+L_\ell(\theta)$ 和 $t_\ell=\ell k(0)=\ell/(4\pi^2)$。固定间距证明给出 $k(s)=(2\pi)^{-1}\int_{\mathbb R}g(\xi)e^{i\xi s}\,d\xi$，其中 $g(\xi)=1/(4\cosh^2(\pi\xi))$。以酉映射 $f\mapsto\sqrt{\ell}\,f(\ell\,\cdot)$ 把算子搬到 $L^2(0,1)$，仍用原记号。记 $P_u$ 为单位向量 $u$ 张成直线上的正交投影。对实参数 $\beta$，以 $P_\beta$ 表示 $u_\beta(x)=e^{i\beta x}$ 的投影。原格中把 $C_m$ 的积分变量 $y$ 换为 $y+m\ell$，相位并入平面波，平移后的格铺满实线。故在正交基 $\{u_{\theta+2\pi j}:j\in\mathbb Z\}$ 上，$F_\theta$ 的对角展开为

$$
F_\theta=\sum_{j\in\mathbb Z}g\!\left(\frac{\theta+2\pi j}{\ell}\right)P_{\theta+2\pi j},
\qquad
C_0=\frac{\ell}{2\pi}\int_{\mathbb R}g(\xi)P_{\ell\xi}\,d\xi.
$$

函数 $g$ 为偶函数，且 $0<g(\xi)\le e^{-2\pi|\xi|}$，故对角级数在迹范数下收敛。第二式是在迹类空间中的 Bochner 积分。由秩一算子的迹范数公式，$\|P_\beta-P_\gamma\|_1\le2\|u_\beta-u_\gamma\|_2$，故被积算子在迹范数下连续，且其范数由可积的 $g$ 控制。对任意两个测试向量取矩阵元，由 Fourier 反演和 Fubini 定理得核 $\ell k(\ell(x-y))$。特别地，$C_0\ge0$ 且 $\operatorname{Tr}C_0=t_\ell$。

令 $X$ 为乘以 $x$ 的有界算子。由 $P_\beta=e^{i\beta X}P_0e^{-i\beta X}$ 在迹范数下求导，零点的一阶导数为 $i[X,P_0]$，二阶导数为 $-e^{i\beta X}[X,[X,P_0]]e^{-i\beta X}$。迹类理想不等式给出二阶导数的迹范数上界 $4\|X\|^2\|P_0\|_1\le4$。Taylor 公式的余项至多为 $2\beta^2$，而 $g$ 的偶性消去一阶项。因此

$$
\varepsilon=\|C_0-t_\ell P_0\|_1
\le\frac{\ell^3}{\pi}\int_{\mathbb R}\xi^2g(\xi)\,d\xi=\frac{\ell^3}{24\pi^2}.
$$

由 $k(s)=s/(8\pi^2\sinh(s/2))$ 在零点展开，得到 $k''(0)=-1/(48\pi^2)$。$g$ 的指数衰减允许在 Fourier 积分下两次求导，故 $\int_{\mathbb R}\xi^2g(\xi)\,d\xi=-2\pi k''(0)$。

**高模与单格替换。** 以 $\langle h\rangle=(2\pi)^{-1}\int_{-\pi}^{\pi}h(\theta)\,d\theta$ 记相位平均，令 $\lambda=g(\theta/\ell)$、$R_\theta=F_\theta-\lambda P_\theta\ge0$。半开区间 $[-\pi+2\pi j,\pi+2\pi j)$ 铺满实线，去掉 $j=0$ 后恰为中心区间之外。逐项取迹并令 $\xi=(\theta+2\pi j)/\ell$，得到

$$
\langle\operatorname{Tr}F_\theta\rangle=\frac{\ell}{2\pi}\int_{\mathbb R}g(\xi)\,d\xi=t_\ell,
\qquad
\langle\operatorname{Tr}R_\theta\rangle=\frac{\ell}{2\pi}\int_{|\xi|\ge\pi/\ell}g(\xi)\,d\xi.
$$

对正迹类算子 $B,D$，令 $G(B,D)=\operatorname{Tr}B+\operatorname{Tr}D-\|B-D\|_1$。三角和反三角不等式给出 $0\le G(B,D)\le2\min(\operatorname{Tr}B,\operatorname{Tr}D)$。固定间距公式由此写成 $2-d_\ell=t_\ell^{-1}\langle G(F_\theta,C_0)\rangle$。去掉 $R_\theta$ 使 $G$ 减少至多 $2\operatorname{Tr}R_\theta$，因为迹增量等于 $\|R_\theta\|_1$。故归一化误差至多为 $2[1-\tanh(\pi^2/\ell)]$，这里用到 $\int_{|\xi|\ge b}g(\xi)\,d\xi=(1-\tanh(\pi b))/(2\pi)$。

$C_0$ 与 $t_\ell P_0$ 的迹相等，由反三角不等式，其替换在 $G(\lambda P_\theta,\cdot)$ 中造成的误差至多为 $\varepsilon$。两个亏量又同属 $[0,2\min(\lambda,t_\ell)]$，故误差至多为 $\min(\varepsilon,2\lambda)$。当 $\ell$ 足够小时，在 $\xi=\theta/\ell$ 的积分中以 $|\xi|=2L/\pi$ 分割。对内段用 $\varepsilon$，对外段用 $2g(\xi)$ 并延伸至无穷远，得归一化误差上界

$$
\frac{\ell}{2\pi t_\ell}\left(\frac{4L}{\pi}\varepsilon+2\int_{|\xi|\ge 2L/\pi}g(\xi)\,d\xi\right)
\le\frac{\ell^3L}{3\pi^2}+\frac{4\ell^4}{1+\ell^4}.
$$

**加权投影与交叉点。** 对复 Hilbert 空间中的单位向量 $u,v$ 和非负权重 $a,b$，设 $q=1-|\langle v,u\rangle|^2$，则

$$
\|aP_u-bP_v\|_1=\sqrt{(a-b)^2+4abq}.
$$

当 $q>0$ 时，写 $u=\alpha v+\sqrt q\,w$，其中 $\alpha=\langle v,u\rangle$，内积对第二个变量线性，$v,w$ 正交归一。在此基下，对角元为 $a|\alpha|^2-b,\,aq$，非对角元是 $a\alpha\sqrt q$ 及其共轭。矩阵的迹为 $a-b$，行列式为 $-abq$，所以两根异号或至少一根为零，其绝对值之和为上式的判别式平方根。算子在此平面的正交补上为零。当 $q=0$ 时，算子等于 $(a-b)P_v$，公式仍成立。经典纯态二择的行列式计算见 C. W. Helstrom（1971），[*Quantum Detection Theory*，NASA-CR-121784，第 2 章第 2 节，第 28 页](https://ntrs.nasa.gov/api/citations/19710027625/downloads/19710027625.pdf#page=28)。

取 $x=|\theta|/\ell$，令 $\mu(x)=g(x)/t_\ell$，并约定 $\operatorname{sinc} z=\sin(z)/z$、$\operatorname{sinc}0=1$。格内两个平面波的内积给出 $q(x)=1-\operatorname{sinc}^2(\ell x/2)$。对齐投影所得的亏量为 $2\min(g(x),t_\ell)$，它比 $G(\lambda P_\theta,t_\ell P_0)$ 多出 $t_\ell E(x)$，其中

$$
E=\sqrt{(\mu-1)^2+4\mu q}-|\mu-1|,\qquad
E^2+2aE=4\mu q,\qquad a=|\mu-1|.
$$

因此 $0\le E\le2\sqrt{\mu q}$，且 $a>0$ 时 $E\le2\mu q/a$。令 $\rho$ 为 $g(\rho)=t_\ell$ 的正根。对充分小的 $\ell$，正半轴上的严格单调性保证根唯一，且

$$
\rho=\frac{1}{\pi}\operatorname{arcosh}\frac{1}{2\sqrt{t_\ell}}
=\frac{L}{2\pi}+O(1),\qquad
\tanh(\pi\rho)=\sqrt{1-4t_\ell}.
$$

记 $b=\pi/\ell$。由于 $\rho<b$，对齐后的标量积分从 $[-b,b]$ 延伸到实线，恰好增加 $\tau_\ell=(\ell/(\pi t_\ell))\int_{|\xi|\ge b}g(\xi)\,d\xi=2[1-\tanh(\pi^2/\ell)]$。去掉高模引起的亏量减少也在 $[0,\tau_\ell]$ 内。结合上面的单格替换误差与偶性，得到

$$
\begin{aligned}
2-d_\ell&=M-\frac{\ell}{\pi}\int_0^b E(x)\,dx+\mathcal R_\ell,\\
|\mathcal R_\ell|&\le\tau_\ell+\frac{\ell^3L}{3\pi^2}+\frac{4\ell^4}{1+\ell^4},\\
M&=\frac{\ell}{\pi t_\ell}\int_{\mathbb R}\min(g(\xi),t_\ell)\,d\xi
=\frac{2\ell}{\pi}\rho+\frac{\ell}{2\pi^2t_\ell}\bigl(1-\sqrt{1-4t_\ell}\bigr).
\end{aligned}
$$

最后一式在 $\pm\rho$ 处分段积分。相位平均中的 $\ell/\pi$ 已计入正负两个交叉点。

令 $r=\ell\rho$、$h=(\log2)/(2\pi)$、$c=1-e^{-\pi h}$，并取 $\ell$ 足够小，使 $\rho-h\ge1$、$\rho+h<b$、$r<h$。记 $I_-,I_0,I_+$ 分别为 $E$ 在 $[0,\rho-h]$、$[\rho-h,\rho+h]$、$[\rho+h,b]$ 上的积分。把 $q(x)$ 写成单位正方形上 $1-\cos(\ell x(u-v))$ 的积分。$u-v$ 的二阶矩和四阶矩分别为 $1/6$ 和 $1/15$，故余弦的 Taylor 余项界和 $|\sin z|\le |z|$ 给出

$$
0\le q(x)\le\min(1,\ell^2x^2/12),\qquad
|q(x)-\ell^2x^2/12|\le\ell^4x^4/360,\qquad
|q'(x)|\le\ell^2|x|/6.
$$

在 $x\ge1$ 上，$(\log g)'(x)=-2\pi\tanh(\pi x)\le-\pi$。在交叉条带左侧，$\mu\ge e^{\pi h}$，所以 $\mu-1\ge c\mu$、$E\le2q/c$。由 $E^2+2aE=4\mu q$ 得

$$
|E-2q|\le\frac{2q+E^2/2}{\mu-1}\le\frac{2+2/c^2}{c}\frac{q}{\mu}.
$$

当 $1\le x\le\rho-h$ 时，$1/\mu(x)\le e^{-\pi(\rho-x)}$，而在 $[0,1]$ 上由单调性得 $1/\mu(x)\le e^{-\pi(\rho-1)}$。所以左段上 $1/\mu$ 的积分至多为 $1+1/\pi$。以 $\ell^2x^2/6$ 替换 $2q$，并将二次项积分延伸到 $\rho$，得到

$$
\left|I_- -\frac{\ell^2\rho^3}{18}\right|
\le \left(\frac{(2+2/c^2)(1+1/\pi)}{12c}+\frac h6\right)r^2
+\frac{\ell^4\rho^5}{900}.
$$

末项为 $o(r^2)$，因为 $\ell^2\rho^3\to0$。在右侧尾部写 $y=x-\rho\ge h$。此时 $\mu\le e^{-\pi y}$、$1-\mu\ge c$，且 $q(\rho+y)\le r^2(1+y)^2/12$。因此

$$
0\le I_+\le\frac{r^2}{6c}\int_0^\infty e^{-\pi y}(1+y)^2\,dy
=\frac{r^2}{6c}\left(\frac1\pi+\frac2{\pi^2}+\frac2{\pi^3}\right).
$$

在交叉条带内，记 $\delta=x-\rho$、$q_*=q(\rho)$、$\kappa=2\pi\tanh(\pi\rho)$。对数导数的界给出 $1/2\le\mu\le2$、$\pi/2\le|\mu'|\le4\pi$，且由 $\mu''=\mu[((\log g)')^2+(\log g)'']$ 得 $|\mu''|\le12\pi^2$。于是

$$
\frac{\pi}{2}|\delta|\le a\le4\pi|\delta|,\qquad
\bigl|a-\kappa|\delta|\bigr|\le6\pi^2\delta^2,\qquad \kappa\ge\pi.
$$

条带上 $x\le2\rho$，故 $q\le r^2/3$。在 $|\delta|<r$ 内，$E\le2\sqrt{2/3}\,r$，积分至多为 $4\sqrt{2/3}\,r^2$。在 $r\le|\delta|\le h$ 上，由二次恒等式和 $E\le2\mu q/a$ 得

$$
0\le\frac{2\mu q}{a}-E=\frac{E^2}{2a}
\le\frac{64}{9\pi^3}\frac{r^4}{|\delta|^3}.
$$

这个误差在条带两侧的积分至多为 $64r^2/(9\pi^3)$。又有 $|1/a-1/(\kappa|\delta|)|\le12$、$|q-q_*|\le(r^2/3)|\delta|$ 和 $q_*\le r^2/12$。先用 $\mu q-q_*=\mu(q-q_*)+(\mu-1)q_*$，再替换分母的倒数，得到

$$
\left|\frac{2\mu q}{a}-\frac{2q_*}{\kappa|\delta|}\right|
\le\left(\frac{10}{3}+\frac{8}{3\pi}\right)r^2.
$$

对两侧的 $1/|\delta|$ 积分，合并核心区与两项误差，得

$$
\left|I_0-\frac{4q_*}{\kappa}\log(h/r)\right|
\le\left(4\sqrt{\frac23}+\frac{64}{9\pi^3}
+2h\left(\frac{10}{3}+\frac{8}{3\pi}\right)\right)r^2.
$$

由 $q_*=r^2/12+O(r^4)$ 和 $\kappa=2\pi\sqrt{1-4t_\ell}$，得到 $I_0=(r^2/(6\pi))\log(1/r)+O(r^2)$。固定的 $\log h$ 只贡献 $O(r^2)$，系数替换的误差为 $O((r^4+t_\ell r^2)\log(1/r))=O(r^2)$，因为 $r=O(\ell L)$ 且 $\log(1/r)\le L$。

代入 $\rho=L/(2\pi)+O(1)$ 和 $\log(1/r)=L-\log L+O(1)$，三段合起来给出

$$
\begin{aligned}
\frac{\ell}{\pi}\int_0^b E(x)\,dx
&=\frac{\ell^3\rho^3}{18\pi}
+\frac{\ell^3\rho^2}{6\pi^2}\log(1/r)+O(\ell^3\rho^2)\\
&=\frac{\ell^3L^3}{144\pi^4}
+\frac{\ell^3}{24\pi^4}(L^3-L^2\log L)
+O(\ell^3L^2).
\end{aligned}
$$

由 $\cosh(\pi\rho)=1/(2\sqrt{t_\ell})$ 得

$$
\begin{aligned}
2\pi\rho&=\log(1/t_\ell)+2\log\frac{1+\sqrt{1-4t_\ell}}{2}
=\log(1/t_\ell)-2t_\ell+O(t_\ell^2),\\
\frac{1-\sqrt{1-4t_\ell}}{2t_\ell}&=1+t_\ell+O(t_\ell^2).
\end{aligned}
$$

故 $M=(\ell/\pi^2)[\log(1/t_\ell)+1-t_\ell+O(t_\ell^2)]$。代入 $t_\ell=\ell/(4\pi^2)$，从 $M$ 中减去相位平均的交叉修正，便得所述系数及 $O(\ell^3L^2)$ 余项。这里 $\tau_\ell\le4e^{-2\pi^2/\ell}$，所以 $\mathcal R_\ell=O(\ell^3L)$。所有估计常数均为绝对常数。

回到物理窗，恒等式 $D_2=(g_2/T_2)(\eta_2-\sigma_2)$ 中的迹比在固定 $\ell$ 时满足 $g_2/T_2\sim(2/\pi)(\log A)/A$，而参考态 $\sigma_2$ 的扰动趋于零。故固定间距定理对两个取整约定都给出全迹范数系数 $d_\ell$ 和 $(2/\pi)d_\ell$，各除以二便得半迹范数系数。展开应用于这些宽度极限所得的系数。
:::

要把这些系数用于间距随窗宽缩小的情形，需要对 $\ell$ 一致的宽度估计。越窗核的误差集中在两处深度附近，即窗中心和最后一个完整格的末端。按窗外深度分片，可以在归一化前将 Gram 算子的迹范数误差控制在常数量级。

::: {.lemma #lem-ou-localized-cross-gram-series title="局部混合 Gram 级数的迹范数收敛" lean="D5/S3/Quantum/Analysis/TraceClass/LocalizedCrossGram.hasSum_localized_cross_gram"}
设 $\mathcal H$ 为完备复 Hilbert 空间，固定 Hilbert 基 $(b_i)$，令 $R,S$ 为 $\mathcal H$ 上的有界线性算子。设 $(Q_j)_{j\in I}$ 是由可数集 $I$ 编号的有界线性算子族，每个 $Q_j$ 都自伴且幂等。对每个 $x\in\mathcal H$，假设 $\sum_{j\in I}Q_jx$ 在范数下无条件收敛到 $x$。

假设每个 $Q_jR$ 和 $Q_jS$ 都是 Hilbert–Schmidt 算子，且 $c_j=\|Q_jR\|_2\|Q_jS\|_2$ 可求和，其中 $\|U\|_2^2=\sum_i\|Ub_i\|^2$。则存在迹类算子族 $(L_j)_{j\in I}$，其中每个 $L_j$ 所对应的有界算子是 $(Q_jR)^*(Q_jS)$。算子 $R^*S$ 属于迹类，级数 $\sum_{j\in I}L_j$ 在迹范数下无条件收敛到 $R^*S$，且对任意有限子集 $F\subseteq I$，

$$
\left\|R^*S-\sum_{j\in F}L_j\right\|_1\le\sum_{j\in I\setminus F}c_j.
$$
:::

::: {.theorem #thm-ou-order-two-uniform-width-small-spacing title="阶数二小间距的一致有限宽度比较" status="written-proof" proof="pf-ou-order-two-uniform-width-small-spacing" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, Uniform finite-width comparison at order two for small spacing" request="https://github.com/the-omega-institute/trureturing-requests/issues/1987"}
在每个固定物理半宽 $A$ 和中心先取高斯截断极限，沿用去载波后的单支、全权重正 Cauchy 协方差及 [@thm-ou-order-two-critical-depth-disturbance] 的格点和符号。设 $A\ge 2e^2$、$H=\log A$、$0<\ell\le1$，并取 $n=\lfloor\log(A/2)/\ell\rfloor$ 或 $n=\lfloor H/\ell\rfloor$。以 $\Delta_Y=\|(1-\Pi_{A,\ell})Y\|_1$ 记全迹范数扰动，则有同时适用于两种取整的绝对常数 $c$，使

$$
\begin{aligned}
|\Delta_{\eta_2}-d_\ell|&\le cH^{-1},\\
\left|\frac{A}{H}\Delta_{D_2}-\frac{2}{\pi}d_\ell\right|
&\le c\left[H^{-1}+\min\left(1,\frac{H^2}{A\ell}\right)\right].
\end{aligned}
$$

采用半迹范数时，扰动、比较系数和误差界均减半。
:::

::: {.proof #pf-ou-order-two-uniform-width-small-spacing}
本证明由 loning 提供。沿用上文的物理窗算子，记 $T=n\ell$、$b=e^{-T}$。两种取整都给出 $T\ge1$、$|T-H|\le\log 2+1$、$1/2\le b/a\le e$，下文中的常数均为绝对常数。

**越窗 Gram 算子的分片估计。** 从任一端点量起，窗内距离 $x=e^{-s}\in(0,2)$，窗外距离 $z=e^{-u}>0$。计入酉变换的平方根 Jacobian 后，两个越窗核为

$$
c_\pm(u,s)=\frac{e^{-(u+s)/2}}{2\pi(a\pm i(e^{-s}+e^{-u}))},
\qquad \widetilde c_\pm(u,s)=\mp i h(u-s)\mathbf1_{(0,T)}(s),
\qquad h(w)=\frac1{4\pi\cosh(w/2)} .
$$

左端点取正号。对任一端点令 $R=C_\pm-\widetilde C_\pm$。记 $w=e^{-s}+e^{-u}$，实际核与齐次核的模之比为 $w/\sqrt{a^2+w^2}$，而在 $0<s<T$ 两核之差的模与齐次核的模之比为 $a/\sqrt{a^2+w^2}$。由 $w\asymp e^{-\min(s,u)}$、$a\asymp e^{-T}$，得到

$$
|R(u,s)|\le c\,e^{-|s-u|/2}
\begin{cases}
1 & -\log 2<s<0,\\
e^{s-T} & 0<s<T,\\
\min(1,e^{T-\min(s,u)}) & T<s.
\end{cases}
$$

将右侧平方后对 $s$ 积分。第一段至多为 $c e^{-|u|}$，第二段由 $|s-u|+2(T-s)\ge |u-T|+T-s$ 至多为 $c e^{-|u-T|}$。尾段在 $u\le T$ 时积分 $e^{u-s}$，得 $e^{u-T}$。若 $v=u-T>0$，令 $r=s-T$ 并在 $r=v$ 处分段。尾段两部分的积分（略去常数）为 $\int_0^v e^{-v-r}dr$ 和 $\int_v^\infty e^{-r-v}dr$，合计至多 $2e^{-v}$。因此平方行积分至多为 $c(e^{-|u|}+e^{-|u-T|})$。

令 $Q_j$ 为窗外深度区间 $J_j=[j,j+1)$ 的乘法投影，$\|\cdot\|_2$ 为 Hilbert–Schmidt 范数。平方行积分给出

$$
\sum_{j\in\mathbb Z}\|Q_jR\|_2
\le c\sum_{j\in\mathbb Z}
\left(e^{-\operatorname{dist}(J_j,0)/2}+e^{-\operatorname{dist}(J_j,T)/2}\right)\le c,
\qquad \sup_j\|Q_j\widetilde C_\pm\|_2\le\|h\|_{L^2(\mathbb R)} .
$$

对任一中心，按其整数部分平移后，两侧均为几何级数。另由行积分界有 $\|R\|_2^2\le c$。模型算子也有 $\|\widetilde C_\pm\|_2^2=T\|h\|_{L^2(\mathbb R)}^2$，故两者都是从输入空间 $\mathcal H=L^2((-\log 2,\infty))$ 到输出空间 $\mathcal K=L^2(\mathbb R)$ 的有界算子。

在 $\mathcal H\oplus\mathcal K$ 上将两算子延拓为非对角块 $(x,y)\mapsto(0,Rx)$ 和 $(x,y)\mapsto(0,\widetilde C_\pm x)$。每个输出分片投影延拓为 $0\oplus Q_j$，再添上输入投影 $1_{\mathcal H}\oplus0$。区间 $J_j$ 划分整个输出轴，故这些自伴幂等投影的有限和按包含关系强收敛到直和空间的恒等算子。新添的投影把两个延拓算子都送到零，故对应的混合项为零。输出分片上的 Hilbert–Schmidt 范数在延拓后相同，上面的行积分估计给出这些局部因子的 Hilbert–Schmidt 性及其范数乘积的可求和性。

由 [@lem-ou-localized-cross-gram-series]，混合乘积在直和空间的输入对角块上等于分片之和。限制到 $\mathcal H$ 保持迹范数，结合 Hilbert–Schmidt 乘积不等式得

$$
R^*\widetilde C_\pm=\sum_j(Q_jR)^*(Q_j\widetilde C_\pm),
\qquad
\sum_j\|(Q_jR)^*(Q_j\widetilde C_\pm)\|_1
\le\sum_j\|Q_jR\|_2\|Q_j\widetilde C_\pm\|_2\le c .
$$

级数在迹范数下绝对收敛。由同一引理，任意有限部分和的迹范数误差至多为右侧范数乘积级数中被略去的项之和。

伴随混合项也有同一界，且 $\|R^*R\|_1=\|R\|_2^2$。将这三项相加得到每端的 Gram 误差界，再拉回同一物理输入窗并将两个正交窗外输出的 Gram 相加，得 $\|G_2-\widetilde C^*\widetilde C\|_1\le c$，其中 $\widetilde C$ 为两个模型越窗算子组成的映射。这一估计已计入跨中心和涉及尾格的块。有限捏合是各格符号酉共轭的平均，在迹范数下为缩并，故 $\Delta_{G_2}=\Delta_{\widetilde C^*\widetilde C}+O(1)$。

**周期比较。** 每个模型的 Gram 核是 $\int_{\mathbb R}h(u-s)h(u-t)\,du=k(s-t)$。换回距离 $x=e^{-s}$、$y=e^{-t}$ 后，积分为 $\sqrt{xy}(\log y-\log x)/(4\pi^2(y-x))$，对角值为 $k(0)$。两侧输入支撑正交，故模型 Gram 算子是两份 $(0,T)$ 上卷积压缩 $K_T$ 的直和，在尾格上为零。单格压缩 $C_0$ 的迹是 $\ell\|h\|_{L^2(\mathbb R)}^2=\ell k(0)$。

周期化的 $K_T^{\rm per}$ 有核 $\sum_{j\in\mathbb Z}k(x-y+jT)$。对 $j\ge1$，把输入反射为 $T-y$，该回绕项便是半线 Hankel 核 $k(x+y+S)$ 的压缩与反射的复合，其中 $S=(j-1)T$。负向项为伴随。由 $k(z)=(4\pi^2)^{-1}\sum_{q\ge0}z e^{-\alpha_q z}$（$z>0$，$\alpha_q=q+1/2$），令 $v_q(x)=e^{-\alpha_q x}$、$u_q(x)=xv_q(x)$，得半线上的秩一展开

$$
\frac1{4\pi^2}\sum_{q\ge0}e^{-\alpha_q S}
\bigl(u_q\otimes v_q+v_q\otimes u_q+S v_q\otimes v_q\bigr).
$$

这里 $f\otimes p$ 表示 $w\mapsto f\langle p,w\rangle$。第 $q$ 项的迹范数至多为 $(4\pi^2)^{-1}e^{-\alpha_q S}[(\sqrt2\,\alpha_q^2)^{-1}+S/(2\alpha_q)]$，由 $\|v_q\|^2=(2\alpha_q)^{-1}$ 和 $\|u_q\|^2=2/(2\alpha_q)^3$ 得出。$S=0$ 时平方倒数可求和，$S>0$ 时有指数衰减，而 $S\ge1$ 时总和至多为 $c(1+S)e^{-S/2}$。在内部紧支撑上检验即可由局部一致收敛辨认级数的核。压缩与反射不增大范数，且 $T\ge1$，故对 $S=(j-1)T$ 求和给出 $\|K_T^{\rm per}-K_T\|_1\le c$。同一估计用于 $S=(|m|-1)\ell$，得到每个固定 $\ell$ 的 $\sum_m\|C_m\|_1<\infty$。

将两个压缩都减去原来的格对角 $I_n\otimes C_0$。周期算子减去这一对角后，$(i,j)$ 块为 $\sum_{r\in\mathbb Z}C_{j-i+rn}-\mathbf1_{i=j}C_0$，所以对角上的回绕项也保留在误差界内。向量 $(n^{-1/2}e^{ij\theta_p})_{j=0}^{n-1}$（$\theta_p=2\pi p/n$）是循环位移 $(V_m f)_i=f_{i+m\bmod n}$ 的特征向量，特征值为 $e^{im\theta_p}$。由此所得纤维恰为 $L_\ell(\theta_p)=F_{\theta_p}-C_0$，其中 $F_\theta=\sum_m e^{im\theta}C_m$。周期差的迹范数就是 $\sum_{p=0}^{n-1}\|L_\ell(\theta_p)\|_1$。

**相位取样。** 置 $\beta_j=(\theta+2\pi j)/\ell$。对正交基 $\ell^{-1/2}e^{i\beta_j x}$，用 $e^{im\theta}e^{i\beta_j y}=e^{i\beta_j(y+m\ell)}$ 将各格积分铺到全线。由上文的卷积乘子 $g(\xi)=1/(4\cosh^2(\pi\xi))$，$F_\theta$ 的特征值为 $g(\beta_j)$。特别地，$F_\theta\ge0$，且

$$
\int_0^{2\pi}\operatorname{Tr}F_\theta\,\frac{d\theta}{2\pi}
=\frac{\ell}{2\pi}\int_{\mathbb R}g(\xi)\,d\xi=\ell k(0),
\qquad d_\ell\le2 .
$$

将格酉缩放到 $(0,1)$，记 $X$ 为坐标乘法算子，$P_\gamma$ 为投到单位向量 $e^{i\gamma x}$ 的秩一投影。此时 $F_\theta=\sum_j g(\beta_j)P_{\theta+2\pi j}$。因 $P_{\theta+2\pi j}=e^{i\theta X}P_{2\pi j}e^{-i\theta X}$，投影的相位导数为 $i[X,P_{\theta+2\pi j}]$，其迹范数至多为 $2\|X\|$。对有限和积分导数界，用 $\beta_j$ 的区间铺满频率轴，再由 $g$ 的指数衰减在每个变差分割上取迹范数极限，得到

$$
\operatorname{Var}_1(F)\le 2\|X\|\ell\int_{\mathbb R}g+\int_{\mathbb R}|g'|
=\ell/\pi+1/2 .
$$

最后一项用到 $g$ 的偶性及其在正半轴的单调性。[标量总变差的 Lean 证明](lean:D5/S3/Quantum/Analysis/Hankel/CarlemanSpectrumVariation.carlemanSpectrum_variation) 验证了 $g$ 在全频率轴上的总变差等于 $|g'|$ 的积分，且两者均为 $1/2$。[标量变化之和的 Lean 估计](lean:D5/S3/Quantum/Analysis/Hankel/CarlemanPhaseVariation.carlemanSpectrum_phasePartitionVariation_le) 验证了，在跨距至多一周的单调不减有限相位分割上，对各整数模态的相邻样值差取绝对值并求和，所得至多为 $1/2$。跨距不足一周或 $\ell=0$ 时，不等式严格成立。$f(\theta)=\|F_\theta-C_0\|_1$ 为周期函数，反三角不等式给出 $\operatorname{Var}(f)\le\operatorname{Var}_1(F)$。每段 $[\theta_p,\theta_{p+1}]$（$\theta_n=2\pi$）的左端样值与段内平均之差至多为该段变差。因此

$$
\left|\sum_{p=0}^{n-1} f(\theta_p)-n\int_0^{2\pi}f(\theta)\,\frac{d\theta}{2\pi}\right|
\le \operatorname{Var}(f)\le c .
$$

周期比较和取样界给出一份模型的跨格迹范数 $Tk(0)d_\ell+O(1)$。计入两份及物理 Gram 误差，得到 $\Delta_{G_2}=2Tk(0)d_\ell+O(1)$。

**归一化与参考态。** 由 $K_AP$ 的 Fourier 核平方积分，以及单位窗中距离差 $w$ 的三角重叠权重，有

$$
\begin{aligned}
W_2&=\frac{2}{2\pi}\int_0^\infty e^{-2a\xi}\,d\xi=\frac{A}{4\pi},\\
T_2&=\frac1{2\pi^2}\int_0^2\frac{2-w}{a^2+w^2}\,dw
=\frac{A\arctan A-\tfrac12\log(1+A^2)}{2\pi^2},\\
g_2&=\frac{A\arctan(1/A)+\tfrac12\log(1+A^2)}{2\pi^2}
=\frac{H+1+O(A^{-2})}{2\pi^2}.
\end{aligned}
$$

这些平方积分也给出相应 Gram 算子的迹类性。$g_2\ge H/(2\pi^2)$，且仅在 $0<w<a$ 上积分就给出 $T_2\gtrsim A$，上界为 $W_2$。由 $T=H+O(1)$ 和 $d_\ell\le2$，将 $\Delta_{G_2}$ 除以 $g_2$ 即得第一式。又由 $T_2=W_2-g_2$ 和 $H/A=O(H^{-1})$，得 $r_A=(A/H)(g_2/T_2)=2/\pi+O(H^{-1})$。

在任一二分切口，两侧到切口的距离 $x,y$ 各在长度至多为 $2$ 的区间内。取 $\alpha=4/A$、$\epsilon=\pm1$、$\zeta=e^{i\epsilon\pi/4}$，则 $X_2$ 的越切口核 $[2\pi(\alpha-i\epsilon(x+y))]^{-1}$ 有秩一积分表示

$$
\frac{\zeta}{2\pi}\int_0^\infty e^{-\zeta\alpha t}e^{-\bar\zeta xt}e^{-\bar\zeta yt}\,dt .
$$

积分核的迹范数至多为 $(2\pi)^{-1}e^{-\alpha t/\sqrt2}\min(2,1/(\sqrt2 t))$。在 $1$ 和 $1/\alpha$ 处分段积分，得 $O(1+H)$，故该积分在迹范数下收敛，并由标量 Laplace 积分给出所述核。伴随角块有同一界。$2n+1$ 个二分捏合的复合恰保留各格对角，逐项展开复合之差并使用缩并性，得 $\Delta_{\sigma_2}\le c(2n+1)(1+H)/A$。因 $\sigma_2$ 为正且迹为一，另有 $\Delta_{\sigma_2}\le2$。用 $n\le H/\ell$ 合并两界，得 $\Delta_{\sigma_2}\le c\min(1,H^2/(A\ell))$。恒等式 $D_2=(g_2/T_2)(\eta_2-\sigma_2)$ 与反三角不等式给出 $|(A/H)\Delta_{D_2}-r_A\Delta_{\eta_2}|\le r_A\Delta_{\sigma_2}$，代入缺陷估计与迹比即得第二式。
:::

**联合极限中的系数。** 设 $A\to\infty$、$\ell=\ell(A)\downarrow0$，并记 $L=\log(1/\ell)$。令 $p_\ell$ 为上文小间距定理证明所得的显式项之和，包含 $\ell L$、$\ell$、$\ell^2$、$\ell^3L^3$ 和 $\ell^3L^2\log L$ 项，即 $2-d_\ell=p_\ell+O(\ell^3L^2)$。见 [@thm-ou-order-two-small-spacing-expansion]。一致宽度界给出

$$
\begin{aligned}
2-\Delta_{\eta_2}&=p_\ell+O(\ell^3L^2+H^{-1}),\\
\frac4\pi-\frac AH\Delta_{D_2}
&=\frac2\pi p_\ell+O\!\left(\ell^3L^2+H^{-1}+\min(1,H^2/(A\ell))\right).
\end{aligned}
$$

对上述任一项的尺度 $\varepsilon$，条件 $H\varepsilon\to\infty$ 足以在两个差额中保留该项及此前各项的系数。若最终有 $H\ell^3L^2\ge c_0>0$，则两式都保有绝对量级 $O(\ell^3L^2)$ 的余项，对固定下界 $c_0$ 可取常数 $c(1+c_0^{-1})$。事实上，各项尺度以及余项尺度最终都至多为常数乘 $\sqrt\ell$。上述条件保证相应尺度乘 $H$ 有正下界，因而沿该路径 $\ell\gtrsim H^{-2}$，参考态误差项为 $O(H^4/A)=o(H^{-1})$。在余项条件下，$H^{-1}$ 可以与 $\ell^3L^2$ 同阶。半迹范数的差额及其各项均减半。

[极细间距的分析](appendix-h-cauchy-ultrafine-contrast.md#sec-ou-order-two-ultrafine-contrast)处理 $A\ell\to0$ 的情形。此时两个归一化态都对迹范数扰动有贡献。

对大间距，问题转为求越过相邻格界的迹范数。以下自伴扩张恒等式将一对伴随的跨格块化为单个块的迹范数。

::: {.theorem #thm-ou-trace-class-dilation title="自伴扩张的迹范数" lean="D5/S3/Quantum/Analysis/TraceClass/Dilation.traceClass_dilation"}
设 $H$ 为完备复 Hilbert 空间，$Y:H\to H$ 为迹类有界线性算子。其自伴扩张 $D(Y)$（Lean 中的 `dilation Y`）作用在 Hilbert 直和 $H\oplus H$（`WithLp 2 (H × H)`）上，对应于块算子

$$
D(Y)=\begin{pmatrix}0&Y^*\\Y&0\end{pmatrix}.
$$

则 $D(Y)$ 属迹类，且 $\|D(Y)\|_1=2\|Y\|_1$。
:::

::: {.theorem #thm-ou-order-two-large-spacing-hankel title="阶数二的大间距 Hankel 系数" status="written-proof" proof="pf-ou-order-two-large-spacing-hankel" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.2.3, The large-spacing Hankel coefficient at order two" request="https://github.com/the-omega-institute/trureturing-requests/issues/1976"}
沿用 [@thm-ou-order-two-critical-depth-disturbance] 的核 $k$、含相位 $e^{im\theta}$ 的符号 $L_\ell(\theta)$ 及归一化均值 $d_\ell$。令 $H$ 为 $L^2(0,\infty)$ 上相对于 Lebesgue 测度、核为 $k(x+y)$ 的 Hankel 算子。则 $H$ 自伴、属迹类，且正、负谱部分均非零。其迹及迹范数满足

$$
\operatorname{Tr}H=\frac1{16}<\|H\|_1\le\frac1{8\sqrt2}.
$$

当 $\ell\to\infty$ 时，误差常数为绝对常数，

$$
\begin{aligned}
\sup_\theta\big|\|L_\ell(\theta)\|_1-2\|H\|_1\big|
   &=O\big((1+\ell)e^{-\ell/4}\big),\\
\ell d_\ell&=K+O\big((1+\ell)e^{-\ell/4}\big),\qquad
K=8\pi^2\|H\|_1\in\left(\frac{\pi^2}{2},\frac{\pi^2}{\sqrt2}\right].
\end{aligned}
$$

在上述先取截断极限、移除载波的全权重协方差模型中，沿用 $\eta_2=G_2/g_2$ 及 $D_2=\sigma_2-\rho_2$，阶数二的除差分母为 $2-1=1$。两种取整方式 $n=\lfloor\log(A/2)/\ell\rfloor$ 与 $n=\lfloor\log A/\ell\rfloor$ 都适用。令 $\delta_{\rm full}(Y)=\|(1-\Pi_{A,\ell})Y\|_1$、$\delta_{\rm half}(Y)=\delta_{\rm full}(Y)/2$。下表给出扰动除以相应尺度后的极限。在每个固定 $\ell>0$ 下先令 $A\to\infty$、再令 $\ell\to\infty$，或联合取 $A\to\infty$ 且 $\ell=\ell(A)\to\infty$、$\ell=o(\sqrt{\log A})$，均得到同一组系数。

| 算子 | 尺度 | 全迹范数系数 | 半迹范数系数 |
| --- | --- | --- | --- |
| $\eta_2$ | $1/\ell$ | $K$ | $K/2$ |
| $D_2$ | $(\log A)/(A\ell)$ | $2K/\pi$ | $K/\pi$ |
:::

::: {.proof #pf-ou-order-two-large-spacing-hankel}
本证明由 loning 提供。

Lean 验证了[Hankel 迹范数界](lean:D5/S3/Quantum/Analysis/Hankel/LargeSpacingSymbol.originalOperator_traceNorm_bounds)、[间距至少为一时的相位一致误差界](lean:D5/S3/Quantum/Analysis/Hankel/LargeSpacingSymbol.finiteCellSymbol_uniform_Hankel_error)以及胞元模型的[归一化相位平均极限](lean:D5/S3/Quantum/Analysis/Hankel/LargeSpacingSymbol.normalizedCellDisturbance_large_spacing)。 Lean 也验证了间距至少为一且完整胞元数为正时的[有限截面相位平均估计](lean:D5/S3/Quantum/Analysis/Hankel/FiniteSections/CyclicApproximation.finiteOffDiagonal_phaseMean_error)。

**Hankel 算子的迹与符号。** 对 $s>0$ 作几何级数展开，得 $k(s)=(4\pi^2)^{-1}\sum_{q\ge0}s e^{-\alpha_q s}$，其中 $\alpha_q=q+\tfrac12$。设 $f_\alpha(x)=e^{-\alpha x}$、$g_\alpha(x)=xf_\alpha(x)$，记 $u\otimes v$ 为秩一算子 $b\mapsto u\langle v,b\rangle$，内积对第二个变量线性。相应的算子级数为

$$
H=\frac1{4\pi^2}\sum_{q\ge0}
(g_{\alpha_q}\otimes f_{\alpha_q}+f_{\alpha_q}\otimes g_{\alpha_q}).
$$

逐项积分给出 $\|f_\alpha\|^2=1/(2\alpha)$、$\|g_\alpha\|^2=2/(2\alpha)^3$、$\langle f_\alpha,g_\alpha\rangle=1/(2\alpha)^2$。由 $\sum_{q\ge0}\alpha_q^{-2}=\pi^2/2$（在 $(-\pi,\pi)$ 上对函数 $x\mapsto x$ 用 Parseval 公式，再取奇数项），该自伴级数在迹范数下绝对收敛，且

$$
\operatorname{Tr}H=\frac1{4\pi^2}\sum_q\frac1{2\alpha_q^2}=\frac1{16},\qquad
\|H\|_1\le\frac1{4\pi^2}\sum_q\frac1{\sqrt2\,\alpha_q^2}=\frac1{8\sqrt2}.
$$

核级数在 $(0,\infty)^2$ 的紧矩形上一致收敛，与紧支集的测试函数配对即确定极限的核。又因 $(\log k)''(s)=-s^{-2}+[4\sinh^2(s/2)]^{-1}<0$，任意不同的 $u,v>0$ 都满足 $k(u+v)^2>k(2u)k(2v)$。取以 $u,v$ 为中心的两个短区间，各用其示性函数除以区间长度作测试向量。所得二次型矩阵趋于 $\big(k(u_i+u_j)\big)_{i,j=1}^2$，其中 $(u_1,u_2)=(u,v)$。极限的行列式为负，所以足够短的区间给出负方向。正迹保证也有正方向，故 $\|H\|_1=\operatorname{Tr}H+2\operatorname{Tr}H_->\operatorname{Tr}H$。

记 $P_R=M_{(0,R)}$，$H_R$ 为 $H$ 在 $(0,R)$ 上的压缩。秩一项 $u\otimes v$ 与其压缩之差为 $(1-P_R)u\otimes v+P_Ru\otimes(1-P_R)v$。平移尾部给出 $\|(1-P_R)f_\alpha\|=e^{-\alpha R}\|f_\alpha\|$、$\|(1-P_R)g_\alpha\|\le e^{-\alpha R}(\|g_\alpha\|+R\|f_\alpha\|)$。由此

$$
\|H-P_RHP_R\|_1
\le \frac{e^{-R/2}}{4\pi^2}
\sum_{q\ge0}e^{-qR}\left(\frac{\sqrt2}{\alpha_q^2}+\frac R{\alpha_q}\right)
=O\big((1+R)e^{-R/2}\big)\qquad(R\ge\tfrac12).
$$

**相邻格与相位。** 令 $h(w)=1/[4\pi\cosh(w/2)]$。取 $x=e^{-s}$、$y=e^{-s'}$，代换 $z=e^{-t}$ 得

$$
\int_{\mathbb R}h(t-s)h(t-s')\,dt
=\frac{\sqrt{xy}}{4\pi^2}\int_0^\infty\frac{dz}{(x+z)(y+z)}
=k(s-s').
$$

最后一步用部分分式积分，$x=y$ 时积分为 $1/x$。令 $I_j=(j\ell,(j+1)\ell)$，$v_j(t)(x)=h(t-x-j\ell)$（$0<x<\ell$）。因 $|h(w)|\le(2\pi)^{-1}e^{-|w|/2}$，有 $\|v_j(t)\|\le c e^{-\operatorname{dist}(t,I_j)/2}$，其中 $c=\sqrt2/(2\pi)$。上式给出迹范数积分 $C_m=\int v_0(t)\otimes v_m(t)\,dt$。对 $m\ne0$，令 $d=(|m|-1)\ell$。两段之间的距离和等于 $d$，向两侧各格内和外侧射线积分，在提出 $e^{-d/2}$ 后分别至多贡献 $2+2$ 和 $1+1$。所以

$$
\|C_m\|_1\le c^2(d+6)e^{-d/2},\qquad
\sum_{|m|\ge2}\|C_m\|_1=O\big((1+\ell)e^{-\ell/2}\big)\quad(\ell\ge1).
$$

第二式由几何级数求和得到。第一式也给出 $\sum_{m\ne0}(1+|m|)\|C_m\|_1<\infty$，该和在 $\ell\ge1$ 时有绝对上界，因此符号对相位一致收敛。

偶性给出 $C_{-1}=C_1^*$，而 $C_1$ 的核为 $k((\ell-x)+y)$，即 $C_1=J_\ell H_\ell$，其中 $(J_\ell f)(x)=f(\ell-x)$。取 $R=\ell/2$，以零延拓的 $H_R$ 代替 $H_\ell$，两相邻格项的总误差至多为 $2\|H-P_RHP_R\|_1$。前半格用原坐标、后半格用反射坐标，代换后的两项之和为

$$
\begin{pmatrix}0&e^{-i\theta}H_R\\ e^{i\theta}H_R&0\end{pmatrix}.
$$

对 $L^2(0,R)$ 上的迹类压缩 $H_R$，取 $Y=e^{i\theta}H_R$。由 $H_R$ 的自伴性，右上块为 $Y^*=e^{-i\theta}H_R$。因 $|e^{i\theta}|=1$，有 $\|Y\|_1=\|H_R\|_1$。由 [@thm-ou-trace-class-dilation]，该块算子属迹类，迹范数恰为 $2\|H_R\|_1$。压缩误差也控制 $\big|\|H_R\|_1-\|H\|_1\big|$。合并远格项的界即得一致的相位估计。取相位均值 $\mu_\ell$ 后，以 $k(0)=1/(4\pi^2)$ 除之即得 $\ell d_\ell=\mu_\ell/k(0)$ 的展开。

**回到物理窗。** 固定间距的两个顺序极限由 [@thm-ou-order-two-critical-depth-disturbance] 及 $\ell d_\ell\to K$ 给出。联合极限需要与间距无关的误差。取 $L=\log(A/2)$、$N=\lfloor L/\ell\rfloor$。在每个端点的内、外距离 $x\in(0,2)$、$z>0$ 中，将 $C$ 的核 $[2\pi(a\pm i(x+z))]^{-1}$ 换成 $a=0$ 的核，并仅保留 $a<x<1$ 的输入，记这对模型映射为 $\widetilde C$。每侧 Hilbert–Schmidt 误差平方略去因子 $(2\pi)^{-2}$ 后至多为

$$
\int_0^a\!\!\int_0^\infty \frac{dz\,dx}{a^2+(x+z)^2}
+\int_1^2\!\!\int_0^\infty \frac{dz\,dx}{(x+z)^2}
+\int_a^1\!\!\int_0^\infty \frac{a^2\,dz\,dx}{(x+z)^4}
\le\frac\pi2+\log 2+\frac16.
$$

每侧模型的 Hilbert–Schmidt 范数平方为 $\int_a^1 dx/(4\pi^2x)=Lk(0)$。故用 Hilbert–Schmidt 乘积界展开两 Gram 算子之差，得 $\|G_2-\widetilde C^*\widetilde C\|_1=O(\sqrt{\log A})$。正交压缩 $\Pi_{A,\ell}$ 是各格独立变号所得酉共轭的平均，故 $1-\Pi_{A,\ell}$ 至多将误差放大两倍。对 $x=e^{-s}$、$z=e^{-t}$ 作酉变量代换后，每侧核化为 $h(t-s)$ 乘常数相位，其中 $0<s<L$、$t\in\mathbb R$。两侧的输入支集和外侧输出空间各自正交，因此相位在各自的 Gram 算子中抵消，得到两份独立的核为 $k(s-s')$ 的算子。

在模型支集内，两种取整都给出 $N$ 个完整格及至多一个末段 $(N\ell,L)$。若 $n=N$，末段在尾格内。若 $n>N$，末段在第 $N$ 号格内，后续各格与支集不交。正交压缩 $\Pi_{A,\ell}$ 保留末段的对角块，因此施加 $1-\Pi_{A,\ell}$ 后，该块被消去。与完整格的耦合是 $C_{N-j}$（$0\le j<N$）对输入的限制及其伴随，每侧总迹范数至多为 $2\sum_{m\ge1}\|C_m\|_1$。在完整格上，沿用固定间距证明的循环移位比较。格移位 $m$ 有 $\min(N,|m|)$ 个回绕行，替换的迹范数误差至多为 $M_\ell=\sum_{m\ne0}|m|\|C_m\|_1$。循环移位的 Fourier 相位为 $e^{2\pi ipm/N}$（$0\le p<N$），故迹范数为 $\sum_p\|L_\ell(2\pi p/N)\|_1$。范数函数的 Lipschitz 常数至多为 $M_\ell$，在各采样小区间积分得此和与 $N\mu_\ell$ 相差至多 $\pi M_\ell$。合并两侧、末段及 Gram 误差，有

$$
\delta_{\rm full}(G_2)=2N\mu_\ell+O(\sqrt{\log A})\qquad(1\le\ell\le L),
$$

其中误差常数与间距无关。固定间距证明中的逐切分界为每个切分 $O(1+\log A)$，因此除以 $W_2=A/(4\pi)$ 得 $\delta_{\rm full}(\sigma_2)=O((n+1)(1+\log A)/A)$，常数同样与间距无关。

在联合极限下，$N\sim\log A/\ell$、$\sqrt{\log A}=o(N)$，故 $\delta_{\rm full}(G_2)=4N\|H\|_1+o(N)$。除以 $g_2=(\log A+1+O(A^{-2}))/(2\pi^2)$，得 $\ell\delta_{\rm full}(\eta_2)\to K$。又因 $D_2=(g_2/T_2)(\eta_2-\sigma_2)$，反三角不等式给出

$$
\left|\delta_{\rm full}(D_2)-\frac{g_2}{T_2}\delta_{\rm full}(\eta_2)\right|
\le \frac{g_2}{T_2}\delta_{\rm full}(\sigma_2).
$$

此时 $n+1=O(\log A/\ell)$，所以 $\ell\delta_{\rm full}(\sigma_2)=O((\log A)^2/A)\to0$。由 $g_2/T_2\sim(2/\pi)\log A/A$ 得 $(A\ell/\log A)\delta_{\rm full}(D_2)\to 2K/\pi$。两个极限过程中的半迹范数系数均为相应全迹范数系数的一半。
:::

由上面的迹公式，$K$ 中超出 $\pi^2/2$ 的部分来自 $H$ 的负谱。下面把这项修正写成按重数求和的级数，并考察只保留右尾 $(R,\infty)$ 时的谱。这里的右尾压缩与上文保留 $(0,R)$ 的 $H_R$ 方向相反。

::: {.corollary #cor-ou-hankel-right-tail-inertia title="Hankel 算子右尾压缩的正负谱与零谱" lean="D5/S3/Quantum/Analysis/Hankel/RightTailInertia.right_tail_inertia D5/S3/Quantum/Analysis/Hankel/RightTailInertia.large_spacing_trace_expression_of_negative_spectrum"}
令 $H$ 为 [@thm-ou-order-two-large-spacing-hankel] 中核为 $k(x+y)$ 的 Hankel 算子。对每个有限的 $R\ge 0$，记 $H^{>R}$ 为 $H$ 在 $L^2(R,\infty)$ 上的压缩，各 $L^2$ 空间均取 Lebesgue 测度。则 $H^{>R}$ 自伴、属迹类且为单射。按重数计，严格正特征值和严格负特征值各有无穷多个。零是谱点，也是两侧特征值的聚点。零特征空间为 $\{0\}$。

在 $R=0$ 时，$H^{>0}=H$。大间距系数满足

$$
K=\frac{\pi^2}{2}+16\pi^2\sum_{\lambda<0}|\lambda|,
$$

其中对 $H$ 的负特征值按重数求和。该级数有无穷多个项，且绝对收敛。
:::

::: {.proof #pf-ou-hankel-right-tail-inertia}
Lean 验证了右尾压缩的谱，以及迹范数表达式 $8\pi^2\|H\|_1$ 中的负谱和。[右尾谱](lean:D5/S3/Quantum/Analysis/Hankel/RightTailInertia.right_tail_inertia) · [负谱和](lean:D5/S3/Quantum/Analysis/Hankel/RightTailInertia.large_spacing_trace_expression_of_negative_spectrum)

本证明由 loning 提供。

**加权分解。** 设 $\mathcal H=L^2(0,\infty)$。令 $I_R:L^2(R,\infty)\to\mathcal H$ 为零延拓，$U_R:L^2(R,\infty)\to\mathcal H$ 为酉平移 $(U_R v)(x)=v(x+R)$。于是 $H^{>R}=I_R^*HI_R$，而 $U_RH^{>R}U_R^{-1}$ 的核为 $k(2R+x+y)$。记 $c=1/(4\pi^2)$、$\alpha_q=q+\tfrac12$（$q\ge 0$）、$f_q(x)=e^{-\alpha_q x}$ 和 $g_q(x)=xf_q(x)$。内积对第二个变量线性。令 $a_q=\langle f_q,u\rangle$、$b_q=\langle g_q,u\rangle$，加权分析映射 $A:\mathcal H\to\mathcal E=\ell^2(\mathbb N_0;\mathbb C^2)$ 定义如下。

$$
Au=\bigl(a_q/\sqrt{\alpha_q},\,\sqrt{\alpha_q}b_q\bigr)_{q\ge 0}.
$$

由 $\|f_q\|^2=1/(2\alpha_q)$ 和 $\|g_q\|^2=1/(4\alpha_q^3)$，两坐标泛函的范数平方之和为 $3/(4\alpha_q^2)$。对 $q$ 求和有限，故 $A$ 有界。令 $J_R$ 为 $\mathcal E$ 上的块对角算子，其第 $q$ 块为

$$
J_{R,q}=e^{-2R\alpha_q}
\begin{pmatrix}2R\alpha_q&1\\1&0\end{pmatrix}.
$$

取 $t_q=2R\alpha_q$，分开估计对角项与非对角项即得 $\|J_{R,q}\|\le e^{-t_q}(t_q+1)\le 1$。每块自伴，行列式为 $-e^{-2t_q}<0$，故各有一个正特征值和一个负特征值。每块均可逆，所以 $J_R$ 也为单射。各块的范数有统一上界，因此 $J_R$ 有界、自伴。

把前一证明的秩一级数压缩并平移，利用 $f_q(x+R)=e^{-R\alpha_q}f_q(x)$ 和 $g_q(x+R)=e^{-R\alpha_q}(g_q(x)+Rf_q(x))$，得到

$$
\begin{aligned}
U_RH^{>R}U_R^{-1}
 &=c\sum_{q\ge 0}e^{-2R\alpha_q}
 \bigl(2R f_q\otimes f_q+g_q\otimes f_q+f_q\otimes g_q\bigr)\\
 &=c A^*J_R A.
\end{aligned}
$$

这里 $p\otimes v$ 表示 $u\mapsto p\langle v,u\rangle$。第 $q$ 项的迹范数至多为 $c e^{-2R\alpha_q}(R/\alpha_q+1/(\sqrt2\,\alpha_q^2))$。$R=0$ 时第一项消失，$R>0$ 时指数因子保证可和。有限块的矩阵乘法给出级数的部分和。对每个 $u$，$Au$ 的坐标截断在 $\mathcal E$ 中收敛，故部分和也逐向量收敛到 $cA^*J_RAu$。这就识别了迹范数极限，也给出自伴性与迹类性。

**单射性与稠密值域。** 先设 $Au=0$。换元 $t=e^{-x}$，令 $v(t)=t^{-1/2}u(-\log t)$。由 $dx=-dt/t$，这是从 $\mathcal H$ 到 $L^2(0,1)$ 的酉映射，且

$$
a_q=\int_0^1 t^q v(t)\,dt=0\qquad(q\ge 0).
$$

因此 $v$ 与所有复系数多项式正交。连续函数在 $L^2(0,1)$ 中稠密，实部和虚部各可由多项式一致逼近，故多项式也稠密。这给出 $v=0$，从而 $u=0$。

再取 $z=(p_q,d_q)_{q\ge 0}\in\mathcal E$。伴随由下列级数给出。

$$
(A^*z)(x)=\sum_{q\ge 0}\left(\frac{p_q}{\sqrt{\alpha_q}}+\sqrt{\alpha_q}\,d_q x\right)e^{-\alpha_q x}.
$$

由 Cauchy–Schwarz 不等式，各坐标项的 $L^2$ 范数之和至多为 $\|z\|_{\mathcal E}(\sum_q 3/(4\alpha_q^2))^{1/2}$。有限坐标和给出伴随的截断，故该 $L^2$ 极限为 $A^*z$。在 $[\varepsilon,M]$（$0<\varepsilon<M<\infty$）上，同一不等式利用 $\sum_q(\alpha_q^{-1}+M^2\alpha_q)e^{-2\varepsilon\alpha_q}<\infty$ 给出绝对一致收敛。一致极限在每个这样的区间上与 $L^2$ 极限几乎处处相等，故给出 $A^*z$ 在 $x>0$ 的连续代表元。若 $A^*z=0$，这个代表元处处为零。

若 $z\ne 0$，取首个 $(p_j,d_j)\ne(0,0)$ 的指标 $j$。将零等式乘以 $e^{\alpha_j x}$，首项变为 $p_j/\sqrt{\alpha_j}+\sqrt{\alpha_j}d_j x$。其余项之和 $r_j(x)$ 在 $x\ge 1$ 时满足

$$
|r_j(x)|\le (1+x)e^{-x}\|z\|_{\mathcal E}
 \left(\sum_{m\ge 1}(\alpha_{j+m}^{-1}+\alpha_{j+m})e^{-2(m-1)}\right)^{1/2}.
$$

这是对剩余坐标用 Cauchy–Schwarz 不等式，再用 $\alpha_{j+m}-\alpha_j=m$ 和 $e^{-mx}\le e^{-x}e^{-(m-1)}$ 所得的界。根号内的级数收敛。先除以 $x$ 令 $x\to\infty$，得 $d_j=0$，再直接取极限得 $p_j=0$，矛盾。因此 $A^*$ 单射，且 $(\operatorname{ran}A)^\perp=\ker A^*=\{0\}$，所以 $A$ 的值域稠密。由 $A^*$、$J_R$、$A$ 依次单射，$A^*J_R A$ 也单射。

**两侧的重数。** 任取 $N\ge 1$ 和 $\sigma\in\{1,-1\}$，在 $J_R$ 的前 $N$ 块中各取一个单位特征向量 $w_i$，使对应特征值的符号为 $\sigma$，并在其他块的坐标上补零。矩阵 $D_{ij}=\langle w_i,\sigma J_R w_j\rangle$ 为正对角矩阵，最小对角元记为 $\delta>0$。由值域稠密，可取 $u_i$ 使 $Au_i$ 充分接近 $w_i$。因 $J_R$ 有界，矩阵 $G_{ij}=\langle Au_i,\sigma J_R Au_j\rangle$ 可满足 $\max_{i,j}|G_{ij}-D_{ij}|<\delta/(2N)$。对任意 $\eta\in\mathbb C^N$，

$$
\begin{aligned}
|\eta^*(G-D)\eta|
 &\le \max_{i,j}|G_{ij}-D_{ij}|\left(\sum_i|\eta_i|\right)^2
 \le \tfrac{\delta}{2}\|\eta\|^2,\\
\eta^*G\eta &\ge \tfrac{\delta}{2}\|\eta\|^2.
\end{aligned}
$$

由加权分解，$u=\sum_i\eta_i u_i$ 的 $\sigma U_RH^{>R}U_R^{-1}$ 二次型为 $c\,\eta^*G\eta$。对非零系数向量，该值严格为正，故 $u_i$ 线性无关，并张成一个 $N$ 维正定子空间。用经典紧自伴谱定理取正交特征基。投影到 $\sigma U_RH^{>R}U_R^{-1}$ 的严格正特征值对应的特征向量所张成的闭子空间，其核上的二次型非正。因此投影在上述正定子空间上单射，严格正谱的总重数至少为 $N$。两种符号和任意 $N$ 均可取，故 $H^{>R}$ 的两侧各有无穷多个特征值。紧性保证每个非零特征值的重数有限，且非零特征值只能在零处聚集。于是零是两侧谱的聚点，而单射性给出零特征空间 $\{0\}$。

**系数中的负谱。** 对 $R=0$，自伴迹类算子的迹与迹范数分别为特征值之和与其绝对值之和。两者相减得 $\|H\|_1-\operatorname{Tr}H=2\sum_{\lambda<0}|\lambda|$。代入前一定理的 $\operatorname{Tr}H=1/16$ 与 $K=8\pi^2\|H\|_1$ 即得所述公式。迹类性保证级数绝对收敛，负谱重数保证它有无穷多个项。

两侧重数也可用 Yafaev 的定理 4.4 得到。令 $h_R(s)=k(2R+s)$。它在零附近有界，在无穷远处指数衰减，故 $h_R\in L^1(0,\infty)$。因此对数变量下的 $e^x h_R(e^x)$ 可积，从而 $h_R\in\mathcal Z'_+$。逆 Laplace 分布为 $c\sum_q e^{-2R\alpha_q}(\delta'_{\alpha_q}+2R\delta_{\alpha_q})$。作对数变换后，符号分布的配对由测试函数及其一阶导数的上确界范数控制，因为权重 $e^{-2R\alpha_q}(\alpha_q^{-2}+2R\alpha_q^{-1})$ 可和，故符号分布是缓增分布。在互不相交的孤立节点邻域内，固定实测试函数在节点的值为 $1$ 并调节其导数，便可使其平方的配对取任一严格符号。定理 4.4 将这些符号指标传给稠密测试域上的 Hankel 二次型。零特征空间由上面的单射性论证确定。[D. R. Yafaev, *Criteria for Hankel operators to be sign-definite*, Analysis & PDE 8(1), 183–221 (2015), 定理 4.4](https://doi.org/10.2140/apde.2015.8.183)
:::
