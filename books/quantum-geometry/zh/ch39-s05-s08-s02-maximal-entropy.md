# O.2.2 最大熵测度、回返时长与视界问题 {#sec-ch39-s05-s08-s02-maximal-entropy}

::: {.theorem #thm-ch39-p2e-parry-ks-entropy title="帕里律达到双向移位的熵上界" lean="D5/S3/TotalVariation/ParryKSEntropy.bilateral_parry_entropy"}
固定 $K\ge2$，记 $p=\operatorname{parryParameter}(K)$，令 $T$ 为合法双向关系路径空间 $X_K$ 上的左移。存在可测等价 $e:\mathrm{Bool}\times X_K\simeq_{\mathrm m}Y_K$ 及 $X_K$ 上的不变概率 $\mu$，使 $e(\mathrm{false},r)$ 的后缀分量在每个整数起点的柱集都满足 [@thm-ch39-p2e-native-bilateral-parry-law] 第 5 项的平稳公式。对这个概率律，

$$
h_{\mathrm{KS}}(\mu,T)=-\log p,\qquad
h_{\mathrm{KS}}(\rho,T)\le-\log p
\quad\text{对 }X_K\text{ 上每个不变概率 }\rho.
$$
:::

::: proof
取 [@thm-ch39-p2e-native-bilateral-parry-law] 给出的编码 $e$ 与概率 $\mu$。任意能实现的后缀词若有 $n$ 次转移，其帕里质量的对数就是 $n\log p$ 加上只依赖首、末后缀的项。后缀字母表有限，所以这些项一致有界。Gibbs 不等式以相对于帕里质量的交叉熵给出每个竞争测度的词熵上界。同一个端点估计还给出帕里律自身的词熵下界。除以词长并取极限，端点项消失。

从越来越早的起点读取后缀，得到的划分因平稳性具有相同的熵率。这些划分沿正向移位生成所有布尔坐标，因为一位为假恰好等价于其后一位置的后缀为零。因此共同熵率就是完整的柯尔莫哥洛夫–西奈熵。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-p2e-parry-ks-maximizer title="双向帕里律是唯一的最大熵测度" lean="D5/S3/TotalVariation/ParryKSMaximizer.bilateral_parry_maximizer"}
设 $K\ge2$，取满足最近零位后缀性质的编码 $e$，以及在每个整数起点都具有 [@thm-ch39-p2e-native-bilateral-parry-law] 所给平稳后缀柱集的概率 $\mu$。记 $p=\operatorname{parryParameter}(K)$。对合法无符号双向路径上每个被左移 $T$ 保持的概率 $\rho$，

$$
h_{\mathrm{KS}}(\rho,T)\le -\log p,\qquad
h_{\mathrm{KS}}(\rho,T)=-\log p\quad\Longleftrightarrow\quad\rho=\mu.
$$
:::

::: proof
熵达到上界时，每段有限历史与下一后缀的联合律都等于该历史的边缘律接一次帕里转移。每个正后缀只有一个可能的前驱，所以平稳性确定初始后缀边缘。该边缘和转移公式确定所有后缀柱集。由于一个关系位为假恰好等价于下一后缀为零，柱集上的相等确定了整个双向关系律。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-p2e-abramov-literature title="实际双向帕里律的最大熵应用与独立文献边界"}
**应用的对象与结论。** 固定任意整数阶数 $K\ge2$（即上文的 $k=K$），令 $p=\operatorname{parryParameter}(K)$、$X_K=\operatorname{RelationPath}(K)$、$T=\operatorname{relationShift}$，即 $(Tr)_t=r_{t+1}$。取 [@thm-ch39-p2e-native-bilateral-parry-law] 同时给出的 $e,\mu,\nu$，下文始终使用其中同一个无符号概率律 $\mu$。对 $X_K$ 上每个满足 $T_*\rho=\rho$ 的 Borel 概率测度 $\rho$，以下应用推导给出

$$
\begin{aligned}
h_{\mathrm{KS}}(\rho,T)&\le-\log p,\\
h_{\mathrm{KS}}(\mu,T)&=-\log p,\\
h_{\mathrm{KS}}(\rho,T)=-\log p
&\quad\Longleftrightarrow\quad\rho=\mu,\\
\rho\ne\mu&\quad\Longrightarrow\quad h_{\mathrm{KS}}(\rho,T)<-\log p.
\end{aligned}
$$

对数为自然对数，单位为每原始步的纳特。$h_{\mathrm{KS}}$ 是所有有限可测分割的熵率的上确界，先视为扩展实数；上式同时证明它在这里是有限值。竞争范围是全部不变 Borel 概率测度，不另假定马尔可夫性、遍历性、生成性质、熵极限或唯一性。有符号扩张 $\nu$ 参与构造 $\mu$，但熵比较的载体始终是无符号空间 $X_K$。推导的所属源文见[双向帕里律的论述](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/Blueprint/D5/S3/TotalVariation/ParryBilateralLaw.md)；[@thm-ch39-p2e-parry-ks-entropy] 形式化了上界和达到性。等号判据见 [@thm-ch39-p2e-parry-ks-maximizer]，下文展开证明。

**从实际后缀到双向生成分割。** 令 $J_t(r)=J_t^e(r)$，即 $e(\mathrm{false},r)$ 在整数时刻 $t$ 的第二坐标。最近零位刻画使 $J_t$ 恰等于 $t$ 之前的连续真位数，且与符号锚点无关。它对每条合法路径满足

$$
\begin{aligned}
J_{t+1}(r)&=\begin{cases}
0,&r_t=\mathrm{false},\\
J_t(r)+1,&r_t=\mathrm{true},
\end{cases}\\
r_t=\mathrm{false}&\quad\Longleftrightarrow\quad J_{t+1}(r)=0.
\end{aligned}
$$

真位分支自动满足 $J_t+1<K$。对任意 $c\in\mathbb Z$，整数平移 $(\theta_c r)_t=r_{t+c}$ 保持 $X_K$，且 $J_t(\theta_c r)=J_{t+c}(r)$。这些是逐路径恒等式，包括零概率路径。

取有限可测分割 $\mathcal P_j=\{r:J_0(r)=j\}$，$j\in\operatorname{Fin}K$。$T=\theta_1$ 的可测逆为 $\theta_{-1}$。$X_K$ 是离散布尔双向乘积空间的闭子集，带其 Borel 可测结构，因而是标准 Borel 空间。每个后缀格可测；反过来，每个关系位事件由上式中的平移零后缀格恢复，所以 $\mathcal P$ 的**所有整数平移**生成整个 Borel $\sigma$-代数。这里应用的是可逆保概率系统的双向有限生成分割定理，得到

$$
h_{\mathrm{KS}}(\rho,T)=h_\rho(T,\mathcal P).
$$

所用双向生成定理与整数迭代见 Marcel Morgenstern 的[生成定理](https://github.com/marcmorningstar/lean4-ergodic-theory/blob/040fec2e0ddf4fcba49af9f76c866d295308dd7f/ErgodicTheory/Entropy/GeneratorTheoremTwoSided.lean)及[整数迭代](https://github.com/marcmorningstar/lean4-ergodic-theory/blob/040fec2e0ddf4fcba49af9f76c866d295308dd7f/ErgodicTheory/Krieger/ZIterate.lean)，归属与许可见[熵论依据说明](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/Library/Entropy/morgenstern2026ks.md)。这些是库依据，不作为本书新增的冻结定理引用。仅用非负时间的生成条件不能代替这里的双向步骤。

**有限历史与熵率。** 对 $n\ge0$、$w\in(\operatorname{Fin}K)^n$，记

$$
\begin{aligned}
A_{\ell,n}(w)&=\{r:\ J_{\ell+i}(r)=w_i\ (0\le i<n)\},\\
m_n(w)&=\rho(A_{0,n}(w)),\\
H_n&=-\sum_w m_n(w)\log m_n(w),\\
c_n&=H_\rho(J_n\mid J_0,\ldots,J_{n-1}).
\end{aligned}
$$

空历史给出单格分割，$H_0=0$；$c_0=H_\rho(J_0)$。零质量项按 $0\log0=0$ 解释。有限分割链式法则给出 $H_{n+1}=H_n+c_n$。增加条件不增条件熵，再用同一联合律的平稳性，得到 $c_{n+1}\le c_n$；这里没有用竞争测度的马尔可夫性。平稳有限分割的 $H_n$ 次可加，Fekete 熵率极限定理给出

$$
\begin{aligned}
h_\rho(T,\mathcal P)&=\lim_{N\to\infty}\frac{H_N}{N},\\
H_N&\le H_m+(N-m)c_m\quad(N\ge m),\\
h_\rho(T,\mathcal P)&\le c_m\quad(m\ge0).
\end{aligned}
$$

第二行只是将 $H_N=H_m+\sum_{i=m}^{N-1}c_i$ 逐项估计，第三行随之取极限。这把熵极限与每个有限历史联系起来，并未把极限存在当作额外假设。有限链式法则、条件熵与极限的依据分别见库中的[分割](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/D5/S3/Entropy/KolmogorovSinai/Partition.lean)、[条件化](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/D5/S3/Entropy/KolmogorovSinai/GeneratorConditioning.lean)和[熵率](https://github.com/the-omega-institute/trureturing/blob/07e441357b0ee5d7f285cdf7b48876eb9e0e8b64/D5/S3/Entropy/KolmogorovSinai/EntropyRate.lean)；它们的分割条件熵恒等式也不等于下面另列的首次回归公式。

**同一联合分布的 KL 缺陷。** 沿用原律的 $Q=\operatorname{suffixKernel}(K)$、$q_j=\operatorname{suffixLaw}(K,j)$，并写 $R_j=w_j=\operatorname{suffixWeight}(K,p,j)$。由 [@thm-ch39-p2e-parry-escape-laws] 的范围与归一化性质，$p>1/2$、$0<R_j\le1$、$R_0=1$，且 $Q$ 非负、每行和为 $1$。在且仅在允许的边 $i\to j$（$j=0$，或存在的 $j=i+1$）上，$Q(i,j)>0$，并有

$$
\log Q(i,j)=\log p+\log R_j-\log R_i.
$$

固定任意历史长度 $n\ge1$，在有限指标 $(w,j)$ 上取两个数组

$$
\begin{aligned}
a(w,j)&=\rho\bigl(A_{0,n}(w)\cap\{J_n=j\}\bigr),\\
b(w,j)&=m_n(w)Q(w_{n-1},j).
\end{aligned}
$$

它们均非负且总和为 $1$，并满足 $b(w,j)=0\Rightarrow a(w,j)=0$：若 $m_n(w)=0$，其每个扩展质量都为零；若核项为零，后缀递推使这个禁用扩展事件本身为空。因而绝对连续性适用于所有历史，包括零质量历史与禁用转移，而非仅在 $\mu$ 下成立。

对这个实际联合数组，其行和是 $m_n(w)$，下一后缀的列和是 $\rho(J_n=j)$，最后历史后缀的边缘则是 $\rho(J_{n-1}=i)$。后两者由平稳性相同。只在 $a(w,j)>0$ 的项展开对数，零项贡献定义为零，于是

$$
\begin{aligned}
D(a\Vert b)
&=\sum_{a(w,j)>0}a(w,j)\log\frac{a(w,j)}{b(w,j)}\\
&=-c_n-\sum_{a(w,j)>0}a(w,j)\log Q(w_{n-1},j)\\
&=-c_n-\log p.
\end{aligned}
$$

最后一步中 $\log R$ 的两项期望由上述相同边缘精确抵消。[有限 Gibbs 非负性](lean:D5/S3/Divergence/GrandmotherTheorem.kl_divergence_nonneg)给出 $D(a\Vert b)\ge0$，所以对每个 $n\ge1$ 都有

$$
h_{\mathrm{KS}}(\rho,T)\le c_n\le-\log p.
$$

这用的是同一历史—下一后缀联合分布，没有用两个另取的边缘分布替代它。

**等号迫使每段历史服从原核。** 若 $h_{\mathrm{KS}}(\rho,T)=-\log p$，上式迫使每个 $c_n=-\log p$，从而每个历史长度的 $D(a\Vert b)=0$。[Gibbs 等号判据](lean:D5/S3/Divergence/GibbsEquality.kl_divergence_eq_zero_iff)遂给出逐项的 $a=b$。$T$ 可逆且保测度，所以 $\rho$ 在每个 $\theta_\ell$ 下不变；平移后，对所有 $\ell\in\mathbb Z$、$n\ge1$、词 $w$ 与目标后缀 $j$，

$$
\begin{aligned}
&\rho\bigl(A_{\ell,n}(w)\cap\{J_{\ell+n}=j\}\bigr)\\
&\qquad=\rho(A_{\ell,n}(w))Q(w_{n-1},j).
\end{aligned}
$$

历史质量为正时可相除，得到给定这段完整有限历史的下一后缀条件分布就是 $Q(w_{n-1},\cdot)$。未相除的恒等式同时保留零历史；这里不需要也没有断言无限过去的条件期望公式。

**原来的 $\mu$ 确实达到上界。** 原律的第 5 项柱集公式直接给出，对每个 $\ell$、$n\ge1$ 与每个词 $w$，

$$
\mu(A_{\ell,n}(w))=q_{w_0}\prod_{i=0}^{n-2}Q(w_i,w_{i+1}).
$$

$n=1$ 时乘积为空；含零转移的词仍保留在公式内。把词延长一项即得到上一段的未相除转移恒等式，初始质量仍是同一个 $q$，没有另构造候选律。因此在 $\rho=\mu$ 时，每个 $n\ge1$ 的 KL 缺陷为零，$c_n=-\log p$。单调性还给出 $c_0\ge-\log p$，链式法则于是给出 $H_N\ge N(-\log p)$。应用已给出的 Fekete 极限与普适上界，便得 $h_{\mathrm{KS}}(\mu,T)=-\log p$。

**从平稳边缘到整个概率律的刚性。** 仍设 $\rho$ 达到上界。长度一的转移恒等式与平稳性使 $u_j=\rho(J_0=j)$ 满足 $uQ=u$；原律同样满足 $qQ=q$。这个初始边缘的唯一性无需预设：由于每行 $Q(i,0)=p/R_i\ge1/2$，令

$$
\begin{aligned}
d_j&=\tfrac12\mathbf1_{\{j=0\}},\\
U(i,j)&=2\bigl(Q(i,j)-d_j\bigr).
\end{aligned}
$$

$U$ 非负且行和为 $1$。对任意归一化平稳概率行 $u,v$，共同的重置质量抵消，故[总变差的随机信道收缩](lean:D5/S3/TotalVariation/DataProcessing.total_variation_channel_le)给出

$$
\operatorname{TV}(u,v)
=\tfrac12\operatorname{TV}(uU,vU)
\le\tfrac12\operatorname{TV}(u,v).
$$

结合[非负性](lean:D5/S3/TotalVariation/Metric.total_variation_nonneg)与[零值判据](lean:D5/S3/TotalVariation/Metric.total_variation_eq_zero_iff)，得到 $u=v$，特别地 $u=q$。再从这个共同的初始质量出发，对词长使用未相除的转移恒等式归纳，便得 $\rho$ 与 $\mu$ 在每个整数原点的所有有限后缀柱集上相等；长度零的柱集事件为全空间，质量都是 $1$。

通过 $r_t=\mathrm{false}\Longleftrightarrow J_{t+1}=0$，每个有限关系位窗口是一个有限后缀窗口的可测函数。后缀柱集等式因此给出实际布尔关系路径的所有柱集等式。[双向布尔柱集唯一性](lean:D5/S3/Observer/ProbabilisticClosure/TrajectoryLaws/TwelveStateGhost.visible_eq_of_cylinders)使两测度推到 $\mathrm{Bool}^{\mathbb Z}$ 后相等，再由 $X_K$ 的可测子空间嵌入得到 $\rho=\mu$。反方向就是已证的原律达到上界。这证明等号充要条件；在扩展实数序中，普适上界与排除等号又给出每个 $\rho\ne\mu$ 的严格不等式。这里的严格性逐个测度成立，不提供对所有不同测度共同为正的熵差下界。

**一般帕里定理。** 上面的应用给出此双向系统的度量熵上界、达到性与唯一性。一般有限型子移位的最大熵定理见下列文献。M. Pollicott 等人的综述 *The mathematical research of William Parry FRS*（[机构存档 PDF](https://wrap.warwick.ac.uk/id/eprint/682/1/WRAP_pollicott_Parry_research.pdf)，§2.3，pp. 323–324；DOI：[10.1017/S0143385708000102](https://doi.org/10.1017/S0143385708000102)）在有限邻接矩阵**本原，即不可约且非周期**的假设下介绍唯一的内禀马尔可夫最大熵测度；单独的非周期性不代替不可约性。本节阅读的是这篇综述；Parry 的 1964 年原论文（*Trans. Amer. Math. Soc.* **112**, 55–66；DOI：[10.1090/S0002-9947-1964-0161372-1](https://doi.org/10.1090/S0002-9947-1964-0161372-1)）只核对了书目信息，未阅读原文。

**首次回归的阿布拉莫夫公式：独立文献结果，未在本书形式化。** L. M. Abramov（*Dokl. Akad. Nauk SSSR* **128**, 1959, 647–650）证明：在保概率遍历动力系统 $(X,\mathcal B,\eta,S)$ 中，若可测回访集 $A\in\mathcal B$ 满足 $\eta(A)>0$，则首次回归时间 $\tau_A(x)=\min\{n\ge1:S^nx\in A\}$ 在 $A$ 上几乎处处有限。以 $S_A(x)=S^{\tau_A(x)}x$ 表示诱导映射，以 $\eta_A(B)=\eta(B\cap A)/\eta(A)$ 表示归一化条件测度，则

$$
h_{\eta_A}(S_A)=\frac{h_\eta(S)}{\eta(A)}.
$$

两边须使用相同的对数底；左边以每次回归计量，右边的 $h_\eta(S)$ 以原始每步计量。上面的最大熵应用没有证明这条首次回归公式，也没有据此提供物理实现、不可逆读出或有限 $p$ 进余数树的熵公式。对这些对象应用文献结果，仍须分别建立实际的保测度系统、回访集及对应关系。
:::

::: {.theorem #thm-ch39-p2e-parry-topological-entropy title="双向帕里移位的拓扑熵" lean="D5/S3/TotalVariation/ParryTopologicalEntropy.bilateral_entropy"}
设 $K\ge2$。在布尔路径空间 $\mathrm{Bool}^{\mathbb Z}$ 上取乘积一致结构，令 $X_K$ 为每个长度为 $K$ 的窗口都含零的路径集。记 $T$ 为向左移一位，$\beta_K$ 为 $K$ 阶 d-bonacci Perron 根。取 Mathlib 在 $X_K$ 上的覆盖熵，则

$$
h_{\mathrm{top}}(T,X_K)=\log\beta_K.
$$
:::

::: proof
每个合法的有限字都可以在右端补零，延拓为单边路径。记 $n$ 位字数为 $a_n$。字数和 $\beta_K^n$ 满足同一 $K$ 项递推，初值给出 $\beta_K^n\le a_n\le 2^K\beta_K^n$。取对数、除以 $n$ 并取极限，得到单边移位的拓扑熵 $\log\beta_K$。

对任意非正整数起点，从该处读取整个向右尾部，便把双边路径空间满射到同一个单边子移位，且读取与移位可交换。起点向左移动时，读数包含任给的有限坐标集。双边乘积一致结构的每个邻域关系都能在某次尾部读取中检验，因此双边覆盖熵等于单边覆盖熵。完整证明由 Lean 内核检查。
:::

逐位取反把此模型对应到 $S=\{0,\ldots,K-1\}$ 的有限 $S$-间隔移位。Ahmadi Dastjerdi 与 Jangjoo 的熵函数也给出这里的公式。 [Computations on Sofic S-gap Shifts](https://doi.org/10.1007/s12346-013-0096-2)

以比特计量时除以 $\log 2$，得到 $\log_2\beta_K$ 比特每步。$K=2,3,4$ 时的数值依次约为 $0.69424$、$0.87915$、$0.94678$ 比特每步。随 $\beta_K\nearrow2$，该值单调趋向每步一比特。

在上述双向帕里系统里，可以把回访集取为刚刚读到一个零的路径。每条路径至多再读 $K$ 步就会遇到零。此时，原测度可以从回访集上的条件测度重构。

::: {.theorem #thm-ch39-p2e-native-parry-first-return title="双向帕里源的首次回归与占据测度" lean="D5/S3/TotalVariation/ParryFirstReturn.actual_first_return_system"}
设 $K\ge2$。在 $X_K$ 上令 $T$ 为左移，令 $J_t$ 为上述双向编码在时刻 $t$ 给出的后缀长度。取一组满足 [@thm-ch39-p2e-native-bilateral-parry-law] 中最近零位条件、左移不变性与后缀柱集公式的编码和概率 $\mu$。令 $A=\{r:r_{-1}=\mathrm{false}\}$。则 $A=\{J_0=0\}$，且 $\mu(A)=1/\operatorname{normalizer}(K)>0$，其中 $\operatorname{normalizer}(K)=\sum_{j=0}^{K-1}p^jR_j$。

对每条 $r\in X_K$，令 $\tau(r)$ 为满足 $T^{\tau(r)}r\in A$ 的最小正整数。它满足 $1\le\tau(r)\le K$。映射 $T_A(r)=T^{\tau(r)}r$ 保持概率 $\mu_A=\mu|_A/\mu(A)$，其中 $\mu_A$ 表示为定义在 $X_K$ 上、集中于 $A$ 的测度。原概率满足测度等式

$$
\mu=\mu(A)\sum_{i=0}^{K-1}(T^i)_*
  \bigl(\mu_A|_{\{r:\,i<\tau(r)\}}\bigr).
$$
:::

::: proof
$J_0$ 记录位置 $0$ 前面连续真的位数，因此 $J_0=0$ 恰好表示 $r_{-1}=\mathrm{false}$。长度为一的后缀柱集公式给出这个事件的概率。每个位置向前至多 $K$ 步就会遇到零。按首次回归时间划分 $A$ 后，每块上的回归映射都是一个固定次数的左移。对像路径，从索引 $-2$ 开始向过去寻找第一个零，把这个零移到索引 $-1$ 就唯一找回反向分支。因此各块的像互不相交并覆盖 $A$。左移不变性由此给出条件概率的不变性。

对第 $i$ 层，只选从 $A$ 出发且走了 $i$ 步仍未回返的路径。把这些路径左移 $i$ 步，恰好得到 $J_0=i$ 的全部路径。向后平移 $i$ 步找回该层在 $A$ 中的起点，最近零位条件排除了中间回返。于是对每个可测事件，可以按 $J_0$ 的值把它的质量拆开。把各层的条件概率乘回 $\mu(A)$ 并相加，就恢复了原事件的质量。完整证明由 Lean 内核检查。
:::

现在考虑同一时长字母表上的任意概率分布。一次回返携带的熵须除以平均经过的原始位数，才能与每步熵比较。

::: {.remark #rem-ch39-p2e-parry-duration-entropy-rate title="帕里分布唯一最大化每原始步熵"}
设 $K\ge2$，$p=\beta_K^{-1}$，$q_d=p^d$，其中 $1\le d\le K$。令 $a=(a_1,\ldots,a_K)$ 为任意概率向量，$H(a)=-\sum_d a_d\log a_d$，$\ell(a)=\sum_d d\,a_d$。以自然对数计量，并取概率为零的项为零，则

$$
D(a\Vert q)=-H(a)-\ell(a)\log p,
\qquad
\frac{H(a)}{\ell(a)}\le-\log p.
$$

当且仅当 $a=q$ 时取等号。

逐项展开 $a_d\log(a_d/q_d)$，并代入 $\log q_d=d\log p$。概率为零时，各项直接为零。由于时长至少为一，$\ell(a)\ge1$。由[有限 Gibbs 不等式](lean:D5/S3/Divergence/GrandmotherTheorem.kl_divergence_nonneg)，相对熵非负，除以平均时长便得上界。[Gibbs 等号判据](lean:D5/S3/Divergence/GibbsEquality.kl_divergence_eq_zero_iff)给出最优分布的唯一性。
:::

::: {.theorem #thm-ch39-p2e-parry-raw-window title="帕里零截面上的原始比特窗口" lean="D5/S3/TotalVariation/ParryFirstReturn.zero_section_raw_window"}
采用 [@thm-ch39-p2e-native-parry-first-return] 的编码与测度，记 $p=\beta_K^{-1}$、$h_j=\sum_{\ell=1}^{K-j}p^\ell$。设 $v_0,\ldots,v_m\in\{0,\ldots,K-1\}$ 从 $v_0=0$ 出发，在每一步满足 $v_{i+1}\in\{0,v_i+1\}$。令 $w_i=\mathbf{1}_{v_{i+1}\ne 0}$，其中 $0\le i<m$，而 $0$ 和 $1$ 分别表示假和真的关系位。则

$$
\mu_A\{r:(r_0,\ldots,r_{m-1})=w\}=p^m h_{v_m}.
$$

当 $m=0$ 时，事件为整个路径空间，且 $h_0=1$。
:::

::: proof
在 $A$ 上，位置零的后缀长度为零。之后每个原始比特使后缀重置为零或加一。从 $v_0=0$ 归纳，$A$ 上的原始窗口事件恰好是单个后缀柱集 $(v_0,\ldots,v_m)$。柱集质量除以 $\mu(A)$ 后消去初始后缀质量，合法转移概率中的比值 $h_{v_{i+1}}/h_{v_i}$ 望远镜相消，留下 $h_{v_m}$。因此窗口末端的未完成游程保留了一个后缀权重。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-p2e-parry-zero-marginals title="原始移位下的零截面条件律" lean="D5/S3/TotalVariation/ParrySectionMarginals.section_zero_marginals"}
采用 [@thm-ch39-p2e-native-parry-first-return] 的双向帕里律与条件概率 $\mu_A$，记 $p=\beta_K^{-1}$。则

$$
\mu_A\{r:r_0=0\}=p,\qquad
\mu_A\{r:r_1=0\}=2p^2.
$$

单步左移 $T$ 不保持 $\mu_A$。
:::

::: proof
窗口 $0$、$00$ 与 $10$ 都以零后缀结束。由 [@thm-ch39-p2e-parry-raw-window]，其条件质量依次为 $p$、$p^2$ 与 $p^2$。窗口 $00$ 与 $10$ 不交，且穷尽 $r_1=0$ 的事件，该事件是 $r_0=0$ 在 $T$ 下的原像。因为 $p>1/2$，原像质量严格更大。完整证明由 Lean 内核检查。
:::

一段回返轨道可以按「读到下一个零用了几步」来记录。在零截面上，连续回返的联合概率可以直接从原路径的后缀柱集算出。

::: {.theorem #thm-ch39-p2e-parry-return-durations title="双向帕里源的回返时长联合分布" lean="D5/S3/TotalVariation/ParryFirstReturn.return_time_cylinder_probability"}
沿用 [@thm-ch39-p2e-native-parry-first-return] 的 $K$、编码和概率 $\mu$，以及零截面 $A$、首次回归时间 $\tau$、回归映射 $T_A$ 和条件概率 $\mu_A$。令 $p=\beta_K^{-1}$。对任意有限时长序列 $d_0,\ldots,d_{m-1}\in\{1,\ldots,K\}$，有

$$
\mu_A\bigl(\{r\in A:\tau(T_A^i r)=d_i\ \text{对每个 }0\le i<m\}\bigr)
=\prod_{i=0}^{m-1}p^{d_i}.
$$

$m=0$ 时，事件为整个截面，空乘积为 $1$。
:::

::: proof
一次时长为 $d$ 的回返对应后缀序列 $0,1,\ldots,d-1,0$。末尾的零同时是下一段回返的起点。把相邻段的公共零位重合起来，整个时长事件就恰好是原路径上的一个后缀柱集。沿每条允许的转移，后缀核贡献一个 $p$ 和终点权重与起点权重之比。所有权重之比相消，因为首末后缀都是零。柱集概率里的初始质量 $\mu(A)$ 再由条件化约去，留下每段一个 $p^d$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-ch39-p2e-iid-return-prefix title="独立同分布回返时长下的原始窗口" lean="D5/S3/TotalVariation/ParryReturnPrefix.iid_return_prefix"}
设 $K\in\mathbb{N}$，$X_K$ 为每段连续 $K$ 个位置中至少有一个零的双向比特路径空间。设 $\eta$ 为 $X_K$ 上的测度，对 $1\le d\le K$ 取权重 $q_d\in[0,\infty]$。记 $[w]_0$ 为从坐标 $0$ 起固定有限字 $w$ 的柱集。其余坐标在合法性约束下自由，包括坐标 $-1$。假设对每个有限时长列 $d_i\in\{1,\ldots,K\}$，把各块 $1^{d_i-1}0$ 连接得到的柱集的质量为 $\prod_{i<m}q_{d_i}$。空列也包括在内，其柱集是 $X_K$，空积为 $1$。对这样的时长列及任意 $j\in\mathbb{N}$，延长窗口的质量为

$$
\eta\bigl([1^{d_0-1}0\cdots 1^{d_{m-1}-1}0\,1^j]_0\bigr)
=\left(\prod_{i<m}q_{d_i}\right)\left(\sum_{d>j}q_d\right).
$$

最后一项在 $1\le d\le K$ 内求和。
:::

::: proof
完整回返时长确定已经读过的原始步数。在下一个回返起点，前 $j$ 位都为真当且仅当下一次回返时长严格大于 $j$。按这次时长划分窗口，得到不交的可测完整时长柱集。由假设，每个柱集的质量是对应权重的乘积。对下一次时长求和即得公式。完整证明由 Lean 内核检查。
:::

回返时长的分布还能计算诱导系统的熵。这里的一步是一次回返，可能跨过原系统的多个位置。

::: {.theorem #thm-ch39-p2e-parry-induced-entropy title="帕里零截面诱导映射的柯尔莫哥洛夫–西奈熵" lean="D5/S3/TotalVariation/ParryInducedEntropy.actual_return_entropy"}
在 [@thm-ch39-p2e-native-parry-first-return] 的假设下，令 $T_A$ 为同一个零截面上的实际首次回归映射，$\mu_A$ 为其归一化条件概率。记 $p=\beta_K^{-1}$。以自然对数计量，有

$$
h_{\mu_A}(T_A)
=-\sum_{d=1}^{K}p^d\log(p^d)
=\frac{-\log p}{\mu(A)}.
$$

熵以每次回返为单位。
:::

::: proof
由 [@thm-ch39-p2e-parry-return-durations]，前 $n$ 次回返的时长联合熵等于 $n$ 倍的单次时长熵。用时长划分得到柯尔莫哥洛夫–西奈熵的下界。

为求上界，在前 $n$ 个回归点各取一个半径为 $m$ 的关系位窗口。一段时长 $d$ 唯一确定字块 $1^{d-1}0$。知道起点之前的 $m$ 个关系位和前 $n+m$ 个时长，就能重构所有这些窗口。前者至多贡献 $m\log 2$ 的熵。除以 $n$ 并取极限，任意固定半径的窗口熵率都至多等于单次时长熵。半径递增的窗口生成整个双向路径的可测结构，因此这个上界也适用于所有有限可测划分的熵率上确界。

最后，展开平稳后缀权重。对每个 $d$，$p^d$ 在归一化和中出现 $d$ 次，因此 $\sum_{d=1}^K d\,p^d=\operatorname{normalizer}(K)=1/\mu(A)$。把 $\log(p^d)=d\log p$ 代回即得第二个等号。完整证明由 Lean 内核检查。
:::

**劳齐分形边界维数的有向图导出、一维线性上界与平面稳定子构造（手工推导，用到文献结果）。** 令 $\beta_3>1$ 满足 $\beta_3^3=\beta_3^2+\beta_3+1$，$\alpha$ 为其一个非实共轭根，$r=|\alpha|=\beta_3^{-1/2}$，最后一个等号来自三根之积。写 $\mathcal R=\mathcal R_3$ 表示整块 Tribonacci 劳齐瓦片，用 $U_1=\alpha\mathcal R$、$U_2=1+\alpha^2\mathcal R$、$U_3=1+\alpha+\alpha^3\mathcal R$ 表示三块子瓦片。合法地址禁止连续 $3$ 个 $1$。设 $K_i$ 为已连续读过 $i$ 个 $1$ 时容许的尾和集。对 $K_i\cap(K_j+\delta)$，同时读两边的合法数位 $u,v$，将进位 $\delta$ 更新为 $(\delta+v-u)/\alpha$。每条边的相似比为 $r$。合法尾差的模小于 $4$，所以只保留模不超过 $4$ 的进位，再删去无法无限延伸的状态。内部接缝 $J=U_1\cap(U_2\cup U_3)$ 的初始数位为 $0,1$，初始尾差为 $1/\alpha$。外边界来自与平移格 $\mathbb Z(\alpha-2)+\mathbb Z(\alpha^2-\alpha-2)$ 的非零邻瓦接触。

从接缝种子出发按上述规则逐一枚举，再合并两地址互换，得到 $14$ 个状态的有限图。把 $K_i\cap(K_j+\delta)$ 记作 $(i,j,\delta)$，互换把它变成 $(j,i,-\delta)$。令 $A=(1,0,\alpha^2-2\alpha)$、$C=(1,0,\alpha^2-\alpha-2)$，循环强连通部分只有 $7$ 个状态，全部简单有向环是 $A\to(0,0,2-\alpha)\to C\to A$、$A\to(2,1,\alpha-2)\to(2,0,\alpha^2-\alpha-2)\to A$ 与 $A\to(2,0,-\alpha^2+2\alpha-1)\to(1,0,\alpha-2)\to C\to A$。它们都经过顶点 $A$，长度是 $3,3,4$，故该部分是本原的，佩龙根 $\rho$ 满足 $\rho^{-3}+\rho^{-3}+\rho^{-4}=1$，亦即 $\rho^4-2\rho-1=0$。外边界的种子是模至多 $4$ 的 $12$ 个非零格向量，删去无法无限延伸者后剩 $6$ 个，内外接触种子都到达这一部分，深度 $m$ 的路径数为 $\Theta(\rho^m)$。外边界维数的文献结果见 Ito–Kimura（1991）和 Messaoudi（2000），两项计算的记述与书目见 F. Durand 与 A. Messaoudi（[arXiv:0807.3321](https://arxiv.org/abs/0807.3321)，引言）。沿用 Mauldin–Williams（1988）的图导向维数框架。在维数公式 $\rho r^{D_F}=1$ 中，所需的覆盖与下界也可直接由下面的分离估计得到。不同合法长度 $m$ 前缀的实嵌入互异，最高不同位决定实数大小。其差是非零代数整数，实嵌入的模至多 $\beta_3^m/(\beta_3-1)$，取域范数得到复投影的间距至少 $\sqrt{\beta_3-1}\,r^m>\frac{9}{10}r^m$。每条深度 $m$ 路径给出一个半径至多 $4r^m$ 的柱集；半径 $r^m$ 的球只遇到有界多个有序前缀对，因为两边的前缀中心各自分离，从给定的定向种子出发，路径由按该种子方向记录的有序前缀对确定。按正佩龙权重 $w$ 给每条 $i\to j$ 边分配概率 $w_j/(\rho w_i)$，每个柱集的路径质量至多为常数乘 $\rho^{-m}$。质量分布原理给出豪斯多夫下界，柱集覆盖给出盒维数上界。因此外边界、$\partial U_1$ 与接缝 $J$ 的豪斯多夫维数、上盒维数和下盒维数相同，且

$$
D_F=\dim_H(\partial\mathcal R)=\dim_B(\partial\mathcal R)
=\frac{2\log\rho}{\log\beta_3}\approx 1.09336416,\qquad \rho\approx 1.39533699.
$$

**一维切投区间的上界（手工推导）。** 若点集的最小间距为 $a>0$，长度为 $R$ 的区间至多含 $1+R/a$ 个站点。每点的希尔伯特空间维数至多为 $d_{\mathrm{loc}}<\infty$ 时，区间约化态的熵至多为 $(1+R/a)\log d_{\mathrm{loc}}=O(R)$。由于 $D_F>1$，一维区间上无法实现 $R^{D_F}$ 的双侧熵标度。

**平面切投斑块上的跨边计数（手工推导）。** 令 $W_n$ 为长度 $n\ge1$ 的合法字，并取

$$
\begin{aligned}
R_n&=r^{-n},\qquad X_n=\left\{\alpha^{-n}\sum_{j=0}^{n-1}d_j\alpha^j:d\in W_n\right\},\\
A_n&=X_n\cap\alpha^{-n}U_1,\qquad B_n=X_n\setminus A_n .
\end{aligned}
$$

把 $\mathbb Z[\beta_3]$ 中实嵌入在 $[0,1)$ 的元素投到复嵌入平面，得到包含这些斑块的切投点集。斑块间距至少 $\frac{9}{10}$，截断无限地址表明，尺度化瓦片内任一点到 $X_n$ 的距离至多为 $4$。合法字计数从 $1,2,4$ 开始，满足 Tribonacci 递推，故 $\beta_3^n\le |X_n|\le 2\beta_3^n$。在上述接触图中，把合并的地址互换展开为两个方向，并用每条边记录的互换跟踪原始地址的顺序。只保留第一个定向数位为 $0$ 的边，反复删除无后继的顶点，便删尽整个定向图。交换地址后，第二个定向数位也满足同样的结论。因此末尾补零的有限前缀不在接缝上，$A_n$ 恰是首位为 $0$ 的点。

在 $X_n$ 上把所有距离至多 $8$ 的不同站点连成边，得到邻近图 $G_n$。这是每个斑块采用的同一条规则，与切口无关。各站点周围半径 $9/20$ 的圆盘内部互不相交。一个站点及其邻点的圆盘都落在同一个半径 $8+9/20$ 的圆内，所以度数有与 $n$ 无关的上界 $\Delta\ge1$。从定向接缝种子出发，深度 $n-1$ 的接触路径给出 $\Theta(\rho^{n-1})$ 个不同的跨切口前缀对。每对的两端各距同一个接触点至多 $4$，故都是 $G_n$ 的跨边。每条跨边的 $A_n$ 端点又都距 $\alpha^{-n}\partial U_1$ 至多 $8$。该边界可用 $O(\rho^{n-1})$ 个半径 $4$ 的圆盘覆盖，扩大到半径 $12$ 后每盘仍只含有界多个站点。结合度数上界，跨边总数 $e_n=\Theta(\rho^{n-1})$。这些几何估计用到前面的分离下界、柱集半径、接触路径计数，以及 $A_n$ 恰由首位为 $0$ 的点组成。

**从贝尔对到图态（手工推导）。** 在跨边中取极大匹配，每条匹配边至多覆盖 $2\Delta-1$ 条跨边，所以匹配有 $\Theta(e_n)$ 条边。每点放一个量子比特，匹配边放贝尔对 $\Phi=(\lvert00\rangle+\lvert11\rangle)/\sqrt2$，其余点放 $\lvert0\rangle$。在各块上取目标态投影的补投影，得到支撑互不相交的对易项。其和以这组张量积态为唯一基态，谱隙为 $1$，每条匹配边贡献 $\log 2$ 的切口熵。这里匹配按指定切口选取。

也可以在选切口之前就定义哈密顿量。仍然每点放一个量子比特，在 $G_n$ 的每条边上施加受控 $Z$ 门（只给 $\lvert11\rangle$ 加一个负号），其乘积记作 $U_n$。若 $X_v,Z_v$ 是站点 $v$ 的泡利算符，则

$$
\begin{aligned}
H_n&=U_n\left[\sum_{v\in X_n}\frac{I-X_v}{2}\right]U_n^\dagger\\
&=\sum_{v\in X_n}\frac{I-X_v\prod_{w\sim v}Z_w}{2}.
\end{aligned}
$$

每个邻接门在共轭 $X_v$ 时添上一个 $Z_w$。共轭前的单点投影之和以 $\lvert+\rangle^{\otimes |X_n|}$ 为唯一基态，激发一个站点的能量为 $1$。因此 $H_n$ 的唯一基态为图态 $U_n\lvert+\rangle^{\otimes |X_n|}$，谱隙恰为 $1$。各项仍为对易投影，每项至多作用在 $\Delta+1$ 个站点上，支撑直径至多为 $16$。

对任意二分 $A\mid B$，设 $M$ 是二元跨边邻接矩阵，$k=\operatorname{rank}_{\mathbb F_2} M$。两侧内部的门各是局域幺正，可在求熵时去掉。余下的计算基振幅是 $2^{-|X_n|/2}(-1)^{x^\mathsf TMy}$，其中 $x,y$ 分别为两侧的比特串。对 $y$ 求和后，约化态的 $(x,x')$ 元在 $M^\mathsf T x=M^\mathsf T x'$ 时为 $2^{-|A|}$，否则由于正负项成对抵消而为零。于是有 $2^k$ 个常数块，每块大小 $2^{|A|-k}$，各给出一个非零本征值 $2^{-k}$。以自然对数计，切口熵为 $S(\rho_A)=k\log 2$。[Hein、Eisert 与 Briegel，命题 3](https://arxiv.org/abs/quant-ph/0307130)，并见[附录 O.2.4 的二元秩计算](ch39-s05-s08-s04-cuts-and-circuits.md#sec-ch39-s05-s08-s04-cuts-and-circuits)。

若切口跨过 $m$ 条边，则 $k\le m$。选出 $k$ 个基行。每个非零列都必须在某个基行上非零，否则所有行在该列都为零。因此非零列至多有 $k\Delta$ 个，每列又至多有 $\Delta$ 个 $1$，故 $m\le k\Delta^2$。应用于 $A_n\mid B_n$，由 $e_n=\Theta(\rho^{n-1})$ 及 $\rho^n=R_n^{D_F}$ 得

$$
S(\rho_{A_n})=\Theta(R_n^{D_F}),
$$

其中常数与 $n$ 无关。子瓦片的直径与 $R_n$ 同阶，且 $D_F>1$。因此熵超过线性标度，同时仍满足按实际跨边数计的上界 $S(\rho_A)\le m\log 2$。

同一个 $G_n$ 也容许零熵。令 $Q_v=(I-Z_v)/2$，在每点加 $Q_v$、在每条边 $uv$ 加 $Q_uQ_v$。一个计算基态的能量是取值为 $1$ 的站点数，加上两端都为 $1$ 的边数。全零乘积态是唯一基态，单个站点取 $1$ 的能量为 $1$，所以谱隙也是 $1$。这个同样独立于切口的局域规则在每个切口上都给出零熵。

**正方格跨边与平移不变实现（手工推导）。** 在网距为 $h$ 的整张正方格上将 $U_1$ 数字化。内点与外点分属切口两侧，边界格点可任意归边。紧致的劳齐瓦片 $\mathcal R$ 是内点集非空的正则闭集，并有精确三支自覆盖。面积雅可比之和 $r^2+r^4+r^6=1$，所以三块子瓦片的内部两两不交。由于 $U_1=\overline{\operatorname{int}U_1}$，与 $\operatorname{int}U_1$ 不交的开集也与 $U_1$ 不交，因此 $\operatorname{int}U_j$ 位于闭集 $U_1$ 之外（$j=2,3$）。[第 35.6.4 节](ch39-s05-s04-rauzy-windows.md#sec-ch39-p2e-rauzy)

对每个 $x\in J$，在 $U_1$ 与接触它的一块 $U_j$ 中各选一列包含 $x$ 的嵌套相似柱集。每步收缩比在 $[r^3,r]$ 内，故当 $s$ 足够小时，首次直径不超过 $s$ 的柱集直径大于 $r^3s$。把 $\mathcal R$ 内部的一个固定圆盘缩入各柱集，便在 $B(x,s)$ 内得到分属两侧、半径至少为 $cs$ 的两个圆盘。取 $s=Ch$，使 $cs>h/\sqrt2$，两盘各含一个格点。沿两坐标方向单调行走的最近邻路径留在 $B(x,2s)$ 内，且至少跨边一次。上文的佩龙概率在 $J$ 上给出半径 $4s$ 的球质量 $O(s^{D_F})$，而取极大的 $4s$ 分离接触点集即可用这些球覆盖 $J$，故至少需要 $\Omega(s^{-D_F})$ 个点。各点的 $B(x,2s)$ 互不相交，所得跨边各异。每条跨边都遇到 $\partial U_1$，其上文给出的覆盖在网距 $h$ 下有 $O(h^{-D_F})$ 个半径 $O(h)$ 的圆盘。将各盘半径增大 $h$ 后，每盘只含有界多条边。因此全格最近邻跨边数 $m=\Theta(h^{-D_F})$，常数与网格偏移、转角和边界归边无关。

等价地，在单位方格上将瓦片放大 $1/h$ 倍，所得跨边数也满足这一估计。用周期正方环面包住切口，留出宽于一个格距的保护带，所有跨边都避开周期接缝。物理站点组成环境正方格，分形来自数字化切口。每点放一个量子比特，上述图态的五点对易投影项互为平移，哈密顿量严格平移不变。相同的共轭给出唯一基态和恰为 $1$ 的谱隙。由度数四的秩界，$m/16\le k\le m$，故 $S=k\log 2=\Theta(h^{-D_F})$。也可每点放四个方向量子比特（局域维数 $16$）。每条最近邻边在相向的量子比特上放一个贝尔对。统一的补投影作用于互不重叠的量子比特因子，给出谱隙 $1$ 和精确熵 $m\log 2$。在无限方格上，有限区域的约化态也有上述熵。图态的受控 $Z$ 门可按水平、竖直边及其奇偶位置排成四层，局部观测量的期望在足够大的偶边长环面上即已稳定。贝尔对模型只需数有限区域的跨边。

**正方环面上的两点对易项（手工推导）。** 在边长 $L>2R$ 的有限正方环面 $(\mathbb Z/L\mathbb Z)^2$ 上，每点放一个量子比特。设哈密顿量 $H$ 的相互作用距离至多为 $R$，在两个坐标方向的单位平移下均不变，并可分解为两两对易、各至多作用于两点的厄米项之和。若基态唯一，则它是逐点乘积态，每个空间切口的约化熵均为零。

按原分解中各项的支撑，将同一无序点对 $uv$ 上的项相加为 $B_{uv}$，单点项也逐点合并，所得各组仍两两对易。取全格固定的张量泡利基 $P_0=I,P_1=X,P_2=Y,P_3=Z$，在 $H$ 的唯一展开中，若点对 $uv$ 上至少有一个 $P_a^{(u)}P_b^{(v)}$（$a,b>0$）的系数非零，就连一条边。只有 $B_{uv}$ 能贡献这些系数。由 $H$ 的平移不变性，该图平移不变。若存在位移 $d\ne0$ 的边，则每个 $v$ 都与 $v+d$、$v-d$ 相邻。因 $d$ 有各坐标绝对值至多为 $R$ 的整数代表而 $L>2R$，这两个邻点相异。若图无边，$H$ 已是单点算子之和（加常数），即使原两点项有所抵消，仍可在逐点乘积基下对角化。

在图有边的情形，取共享点 $v$ 的任意两个不同原分组 $B_{vu}=\sum_{a=0}^3 A_a^{(v)}\otimes P_a^{(u)}$ 与 $B_{vw}=\sum_{b=0}^3 C_b^{(v)}\otimes P_b^{(w)}$，其中 $u\ne w$，系数均为厄米矩阵。由对易性及外侧两点的张量泡利基线性无关，

$$
0=[B_{vu},B_{vw}]=\sum_{a,b}[A_a,C_b]^{(v)}\otimes P_a^{(u)}\otimes P_b^{(w)}
\quad\Longrightarrow\quad [A_a,C_b]=0\quad\text{对所有 }a,b.
$$

每条图中的边在 $v$ 至少有一个非标量系数。选取两条不同真两体边上的这类系数。它们对易，且非标量的二阶厄米矩阵有两个不同本征值，故两者具有同一局域本征基。每个与 $v$ 相接的原两点分组（包括没有真两体贡献的分组）都至少与这两条边中的一条只共享 $v$，所以它在 $v$ 的全部系数都在该基下对角。将单点分组与上述两点分组的对易子按外点泡利基展开，同样可知单点分组与非标量系数对易，故在此基下对角。逐点选取这些基，每个两点分组便与两端各自的秩一基投影对易，所有分组因此在同一个张量乘积基下对角化。整个论证只使用原分解的对易性，平移不变性仅用于 $H$ 的系数图。两种情形都得到乘积本征基，唯一基态只能是其中一个基向量（相差整体相位），故对任意切口 $A\mid B$，$S(\rho_A)=0$。

撤去单位平移不变性，偶边长环面上的互不重叠贝尔二聚体可在跨过二聚体的柱形切口上产生非零熵。容许基态简并时，对角铁磁 Ising 模型的两个全同向基态的相干叠加也可有非零熵。一般的相互作用代数结构见 Bravyi 与 Vyalyi 的[论文第 5 节](https://doi.org/10.26421/QIC5.3-2)。

**正方环面上的非对易两点实现（手工推导，用到文献结果）。** 在任意偶边长 $L\ge4$ 的正方环面上，每点放一个量子比特，取最近邻哈密顿量

$$
H(g)=-\sum_v Z_v-g\sum_{\langle uv\rangle}X_uX_v.
$$

存在与 $L$ 无关的 $g_*>0$，使每个固定的 $0<g<g_*$ 都具有如下性质：$H(g)$ 有唯一基态和一致正谱隙，且对任意切口 $A\mid B$，记基态在 $A$ 上的约化态为 $\rho_A$，若 $m$ 为跨边数，则以自然对数计有

$$
c_gm\le S(\rho_A)\le C_gm,\qquad 0<c_g\le C_g<\infty,
$$

其中常数与 $L$ 和切口均无关。以下是将四篇已发表论文的结果应用于这个模型的手工推导。

令 $N=L^2$，沿 $s\in[0,1]$ 考虑 $H(sg)$。取 $Q_v=(I-Z_v)/2$，在每个平移的三点块 $\{v,v+\hat x,v+\hat y\}$ 上写

$$
\begin{aligned}
h_v^0&=Q_v+Q_{v+\hat x}+Q_{v+\hat y},\\
\phi_v(s)&=-\tfrac32 sg X_v(X_{v+\hat x}+X_{v+\hat y}),\\
\sum_v(h_v^0+\phi_v(s))&=\tfrac32(H(sg)+NI).
\end{aligned}
$$

每个 $h_v^0$ 在计算基下对角，零本征态唯一，局部谱隙为 $1$。每点被计三次，每条无向边被计一次。扰动满足 $\|\phi_v(s)\|\le3g$。Yarotsky 定理 1(1) 适用于周期方盒，要求其式 (1)–(2) 的局部条件。取其固定的小扰动界 $\alpha_*,\beta_*>0$，例如限制 $0<g<g_*=\min(1/4,\beta_*/6)$。同一组局部界可用于证明中的时间步长和簇展开衰减常数（第 2 节、式 (8)），所以缩放后的谱隙下界一致于 $s,L$。乘回 $2/3$ 即得原路径的一致正谱隙及沿途唯一基态。[Yarotsky，Ground states in relatively bounded quantum perturbations of classical lattice systems](https://arxiv.org/abs/math-ph/0412040v1)

为求下界，把能量按边分摊为 $H(g)=\sum_e h_e$，其中 $e=uv$，$h_e=-(Z_u+Z_v)/4-gX_uX_v$。对两点乘积态的布洛赫分量 $x_i,z_i$，有 $1-z_i\ge x_i^2/2$，从而

$$
\langle h_e\rangle+\tfrac12
\ge \tfrac18(x_u^2+x_v^2)-gx_ux_v\ge0
\qquad (0<g\le1/4).
$$

由凸性，所有两比特可分态的能量都不低于 $-1/2$，全零态达到这一阈值。在偶边长环面上取水平完美匹配，每个二聚体置于 $-Z_u-Z_v-gX_uX_v$ 的基态。偶宇称块的本征值为 $\pm\sqrt{4+g^2}$，奇宇称块的本征值为 $\pm g$。二聚体基态具有偶宇称，故每点的 $X$ 期望为零，匹配外的边对这一试探乘积态的相互作用能贡献为零。变分原理给出 $E_0\le-(N/2)\sqrt{4+g^2}$。唯一基态的密度矩阵保持全部平移和四分之一转动对称性，因而 $2N$ 条边的 $h_e$ 期望相等。每条边的基态边缘 $\rho_e$ 遂满足

$$
\operatorname{tr}(h_e\rho_e)\le-\tfrac12-\delta_g,\qquad
\delta_g=\frac{\sqrt{4+g^2}-2}{4}>0.
$$

令 $d_\to(\rho_e,\mathrm{Sep})=\inf_{\sigma\in\mathrm{Sep}}\|\rho_e-\sigma\|_{\mathrm{LOCC}\to}$ 为至两比特可分态集的单向局域操作与经典通信（LOCC）范数距离。单独测量 $Z_u$、单独测量 $Z_v$，或同时测量两点的 $X$ 并输出乘积，每一种二值测量都可由单向 LOCC 完成。因此对任意可分态 $\sigma$，能量期望差的绝对值至多为 $(1/2+g)\|\rho_e-\sigma\|_{\mathrm{LOCC}\to}$。上面的见证间隙给出 $d_\to\ge\delta_g/(1/2+g)$。Brandão、Christandl 与 Yard 修正版的式 (12)（推论 1）给出压缩纠缠 $E_{\rm sq}\ge d_\to^2/(16\ln2)$（比特单位），换成纳特即得 $E_{\rm sq}(\rho_e)\ge\delta_g^2/[16(1/2+g)^2]$。[Faithful Squashed Entanglement，推论 1、式 (29) 及脚注 3](https://arxiv.org/abs/1010.1750v5)

在 $m$ 条跨边中贪心选取匹配 $M$。每选择一条边，连同自身至多排除 $7$ 条边（两端度数至多为 $4$），故 $|M|\ge m/7$。压缩纠缠的纯态归一化给出 $E_{\rm sq}(A:B)=S(\rho_A)$。对互不重叠的跨边两端反复应用强超可加性，并利用剩余子系统的纠缠非负，得到

$$
S(\rho_A)\ge\sum_{e\in M}E_{\rm sq}(\rho_e)
\ge\frac{\delta_g^2}{112(1/2+g)^2}\,m.
$$

这给出了统一的正下界常数 $c_g$。[Christandl 与 Winter，Squashed Entanglement，例 2 与命题 4](https://arxiv.org/abs/quant-ph/0308088v3)

为求上界，沿上述一致有隙路径用准绝热延拓输运从 $\lvert0\rangle^{\otimes N}$ 出发的唯一基态。Van Acoleyen、Mariën 与 Verstraete 的式 (16)–(19) 将延拓生成元写成支撑在以站点 $v$ 为中心、整数半径 $r$ 的曼哈顿距离球上的项 $k_v(s,r)$ 之和。路径的局部项、导数、作用范围和谱隙均有一致界，故可选滤波器使 $\|k_v(s,r)\|\le F_g(r)$，其中 $F_g$ 以快于任意幂的速度衰减，且与 $s,L,v$ 无关。该支撑球至多有 $b_r=1+2r(r+1)$ 个站点，周期取模只会减少其基数。球连通，若同时遇到 $A,B$，便包含一条跨边。对每条这样的边，球心离其 $A$ 端点至多为 $r$，所以至多有 $mb_r$ 个球心需要计入半径 $r$ 的熵增率。完全在一侧的项无贡献。微小增量纠缠界（式 (2)）把每项的绝对熵增率控制在 $18b_r\log2\,F_g(r)$ 内。从乘积态的零熵沿 $s$ 积分，得到

$$
S(\rho_A)\le C_gm,\qquad C_g=18\log2\sum_{r\ge0}b_r^2F_g(r)<\infty.
$$

这里的求和收敛，因为 $b_r^2=O((1+r)^4)$。这一球计数直接处理任意形状的切口。[Van Acoleyen、Mariën 与 Verstraete，Entanglement rates and area laws，式 (2)、(16)–(19)](https://arxiv.org/abs/1304.5931v3)

故对上面数字化的劳齐瓦片切口，取具有足够保护带的偶边长环面，在固定的充分小 $g>0$ 下有 $S(\rho_A)=\Theta(h^{-D_F})$。该哈密顿量严格平移不变，作用距离为 $1$，各项至多作用于两点，每点只有一个量子比特。其真两体系数图为度数四的最近邻图，而任一有跨边的切口熵为正，因此前面的对易障碍排除了两两对易的至多两点厄米项分解。这就给出了该非对易条件下的主项幂律量级。

<a id="ch39-p2e-ising-weak-cut-expansion"></a>

**弱耦合下切口熵的两项展开（手工推导，用到文献结果）。** 在上述偶边长 $L\ge4$ 的正方环面上，对任意切口 $A\mid B$，取以 $A$ 为行、$B$ 为列的最近邻跨边矩阵 $M$。每条无向跨边对应一个 $1$，其余元素为 $0$。置 $G=MM^{\mathsf T}$，则 $\operatorname{Tr}G=m$。存在与 $L$ 和切口无关的 $g_0\in(0,1)$ 与 $C<\infty$，使得对一切 $0<g<g_0$，$H(g)$ 的基态熵（纳特）满足

$$
\left|S(\rho_A)-\frac{g^2}{16}
 \left[m\log\frac{16e}{g^2}-\operatorname{Tr}(G\log G)\right]\right|
 \le C m g^{13/6}\log(1/g).
$$

这里按谱计算 $G\log G$，约定 $0\log0=0$。$m=0$ 时切口的一侧为空，两边均为零。$\|M\|\le4$，因为每行和每列至多有四个 $1$。由此 $\operatorname{spec}(G)\subset[0,16]$，且 $\operatorname{rank}G\le m$，故 $\lvert\operatorname{Tr}(G\log G)\rvert=O(m)$。在所有 $m>0$ 的切口上，$S(\rho_A)/(mg^2\log(1/g))$ 一致趋于 $1/8$。下一项的系数则取决于跨边如何共享端点。

令 $\Omega=\lvert0\rangle^{\otimes L^2}$，$H_0=2\sum_v Q_v$。对下文构造的定深电路 $U(g)$，写 $F=U(g)^\dagger(H(g)+L^2 I)U(g)=\sum_v f_v(g)$。每项 $f_v$ 由移位后的单点项 $2Q_v$ 和从 $v$ 沿两个正坐标方向发出的边项共轭得到。把各项在 $g=0$ 的二阶泰勒多项式相加，记为 $T$。比较路径取 $T+s(F-T)$，$0\le s\le1$。电路的局域性使每个 $f_v$ 的支撑半径和前三阶导数有一致上界，因而 $F-T$ 的每个局域余项范数为 $O(g^3)$。路径起点 $T$ 的真空本征向量由以下二阶系数确定。

设 $E$ 为无向最近邻边集，$a_v^\dagger=\lvert1\rangle\langle0\rvert_v$，$P_{uv}=a_u^\dagger a_v^\dagger-a_u a_v$。先在每条边 $uv$ 上施加门 $\exp(gP_{uv}/4)$，再对每对相邻的不同边 $uv,vw$ 施加门 $\exp(g^2P_{uw}/8)$。边对不计顺序，外端点 $u,w$ 相同而中心不同的边对分别计入。按边与三点路径的指定支撑分别着色，同色支撑互不相交。每个支撑只与有界多个支撑相交，因此所得电路 $U$ 的深度与 $L$ 无关。

在固定环面上，令基态向量归一化，并取其真空分量为正。翻转站点集 $D\ne\varnothing$ 的未扰动能量为 $2|D|$。将 $H(g)+L^2I=H_0+gV$（$V=-\sum_{uv\in E}X_uX_v$）代入本征方程，一阶每条边的双翻转振幅为 $g/4$，一阶能量修正为零。二阶时，有序边对 $(e,f)$ 在非空对称差 $D=e\triangle f$ 上贡献 $g^2/(8|D|)$。因此，无序不相交边对给出四翻转的系数 $1/16$，无序相邻边对给出两个外端点翻转的系数 $1/8$。产生同一翻转集的贡献相加。归一化给出真空的二阶系数 $-|E|/32$。在 $U\Omega$ 中，同一边门的二次项给出 $-1/32$，两个不相交的一阶门给出 $1/16$，而共享一个端点的两个一阶生成元连续作用于真空给出零。三点路径的二阶门恰好补上 $1/8$。两种归一化向量的泰勒系数至二阶完全一致。因此，以 $E_T(g)=-|E|g^2/4$ 记移位后基态能量的二阶泰勒多项式，有 $T\Omega=E_T(g)\Omega$。这一步只在各固定环面上比较系数。

将比较路径除以二，其未扰动项是单点投影之和 $\sum_v Q_v$。局部限制的谱隙为 $1$，局部基态投影将内部站点固定为真空，所以局域拓扑量子序条件的误差为零。对每个站点，所有接触该点的固定半径扰动项的范数之和为 $O(g)$。该扰动满足 Michalakis 与 Zwolak 的谱隙稳定定理，定理允许各站点的项不同。把任一比较路径上的算子与 $H_0$ 作直线插值，扰动仍满足同一局部界，故从 $H_0$ 出发的低能谱投影保持秩一，并与其余谱一致分离。定理的有限尺寸下限以下只有有限多个 $L$，缩小 $g_0$ 后 Weyl 不等式也给出这些尺寸的一致正谱隙。沿通往 $T$ 的直线，$\Omega$ 始终是本征向量，其本征值无法与沿路连续且一致分离的基态能量交叉，因而它是 $T$ 的唯一基态。[Michalakis 与 Zwolak，Stability of Frustration-Free Hamiltonians，第 II–IV 节、定义 1、4、5 与定理 1](https://arxiv.org/abs/1109.1588)

用固定的 $U(g)$ 共轭比较路径，两个端点的基态分别为 $U(g)\Omega$ 与 $H(g)$ 的基态。共轭后，$s$ 导数仍由固定半径、范数 $O(g^3)$ 的局域项组成。对每个导数项施加同一个有隙谱流滤波器，再对半径递增的球作条件期望之差，得到支撑于曼哈顿球的生成元项 $k_v(s,r)$。一致谱隙与有限程 Lieb–Robinson 界给出 $\|k_v(s,r)\|\le g^3 F_*(r)$，其中 $F_*$ 比任意幂衰减得快，且与 $s,L,g$ 无关。这里生成元对每个局部导数项是线性的，局域化误差界也正比于该项的范数。[Bachmann、Michalakis、Nachtergaele 与 Sims，Automorphic Equivalence within Gapped Phases of Quantum Lattice Systems，命题 2.4、推论 2.8、引理 4.7](https://arxiv.org/abs/1102.0842)

沿用上文的球计数，半径 $r$ 至多有 $mb_r$ 个球跨越切口，每球至多含 $b_r=1+2r(r+1)$ 个站点。微小增量纠缠界给出每项的绝对熵增率至多为 $18b_r\log 2\,\|k_v(s,r)\|$。沿 $s$ 积分并利用 $\sum_r b_r^2F_*(r)<\infty$，得到真实基态与 $U(g)\Omega$ 的切口熵之差为 $O(mg^3)$。[Van Acoleyen、Mariën 与 Verstraete，Entanglement Rates and Area Laws，式 (2)、(16)–(19)](https://arxiv.org/abs/1304.5931v3)

在第 $j$ 层把门按指定的边或三点支撑分为单侧门的乘积 $I_j$ 与跨切口门的乘积 $C_j$。同层两者对易。设 $D_j=I_j\cdots I_1$，将各 $I_j$ 移至输出端后，余下各层按原次序变为 $D_j^\dagger C_jD_j$。设总层数为 $d$，输出端的 $D_d$ 是 $A\mid B$ 的局域幺正。每个原跨切口门的共轭门由固定半径的球支撑，各阶所需导数一致有界。同层共轭门依旧对易，可按扩大后的支撑再着色，深度仍有界。每个跨切口的边或三点路径至少含一条跨边，每条跨边只属于有界多个这样的支撑，故电路余下 $O(m)$ 个门。在 $g=0$，这些门均为恒等，源于边的门的导数是 $P_{uv}/4$，源于三点路径的门的导数为零。

从这些门中任意删去一部分后，每个站点的过去光锥仍只含有界多个门。它们各自与恒等算子的范数距离为 $O(g)$，故该站点取值 $1$ 的概率为 $O(g^2)$。将单点边缘态在计算基下去相干，再用熵的次可加性，任一固定大小区域的熵为 $O(g^2\log(1/g))$。比较删去某一门前后的两个输出态，可把该门经后续电路共轭移至输出端，得到仅作用于固定大小支撑 $X$ 的幺正。两态的 $A\setminus X$ 边缘相同，Araki–Lieb 不等式与次可加性将 $A$ 的熵差控制在两态的 $A\cap X$ 熵之和。故每删一个门的熵代价为 $O(g^2\log(1/g))$，这一界也适用于逐个删门。

取 $k=\lfloor g^{-1/6}\rfloor$。若 $L>k$，将每个坐标圆周分为 $\lceil L/k\rceil$ 个长度至多为 $k$ 的区间，分别作均匀随机的循环平移。每个门的固定半径支撑球遇到盒间接缝的概率为 $O(1/k)$，因为每个方向的接缝密度至多为 $2/k$。存在一种平移只需删去 $q_{\rm all}=O(m/k)$ 个跨盒门，其中来自原跨切边的门数 $q_{\rm edge}\le q_{\rm all}$。比较熵时计入全部删门，一阶矩阵只计原跨切边的门。$L\le k$ 时整张环面作为一个盒，无需删门。剩下的状态按盒张量分解，盒内未参与任何保留门的站点仍为真空。令 $n_i$ 为第 $i$ 个活跃盒内保留的共轭门的扩大支撑并集的站点数。则 $1\le n_i\le k^2$，并且 $\sum_i n_i=O(m)$，因为每个保留门的支撑大小有界。

在第 $i$ 盒内，令 $M_i$ 为保留的原跨边门的跨边矩阵，$G_i=M_iM_i^{\mathsf T}$，$m_i=\operatorname{Tr}G_i\le2n_i$，并置 $\alpha=g^2/16$。一次跨边翻转在两侧各产生一个激发，故盒内一阶向量与归一化参考态为

$$
\eta_i=\frac14\sum_{uv\ {\rm retained}}\lvert u,v\rangle,\qquad
\phi_i=\frac{\Omega_i+g\eta_i}{\sqrt{1+\alpha m_i}},
$$

其中 $\lvert u,v\rangle$ 表示在 $u\in A$ 与 $v\in B$ 各翻转一处，求和只计保留的原跨边门。每站点邻近有界多个门，故盒内门数为 $O(n_i)$。由乘积求导，电路的二阶导数范数为 $O(n_i^2)$。输出向量与 $\phi_i$ 的距离至多 $\delta_i=O(g^2n_i^2)$，其中参考态归一化本身的修正量为 $O(g^2m_i)$。

参考态的 Schmidt 系数来自真空块和单激发跨边块。前者给出最大的系数 $(1+\alpha m_i)^{-1/2}$，后者给出 $M_i$ 的奇异值乘以 $\sqrt{\alpha/(1+\alpha m_i)}$。最大值的判定用到 $\|M_i\|\le4$ 和 $g<1$。由 von Neumann 迹不等式，两个系数矩阵的有序奇异值向量的 $\ell^2$ 距离至多为矩阵的 Frobenius 距离，即此处至多为 $\delta_i$。平方后，除最大项外的 $\ell^1$ 差至多为 $\delta_i(2\sqrt{\alpha m_i}+\delta_i)$，由 Cauchy–Schwarz 不等式得到。两组概率的和都为 $1$，所以全变差距离 $t_i$ 也至多为该值。因 $g n_i^{3/2}\le gk^3\le g^{1/2}$，有 $t_i=O(g^3 n_i^{5/2})$。在至多 $2^{n_i}$ 个标签上对这两组概率作最大耦合，按标签是否相同分解条件熵，得到熵差至多为 $h_2(t_i)+t_i n_i\log2$，其中 $h_2$ 为二元熵。该误差为 $O(g^3 n_i^{7/2}\log(1/g))$。

参考态的熵可直接求和得

$$
S((\phi_i)_A)=
 \log(1+\alpha m_i)-\frac{\alpha}{1+\alpha m_i}
 \operatorname{Tr}\bigl(G_i\log(\alpha G_i)\bigr).
$$

在 $[0,16]$ 上 $x\log x$ 有界，而 $\operatorname{rank}G_i\le m_i$。展开上式中的真空归一化因子，可将它写成 $\alpha[m_i\log(e/\alpha)-\operatorname{Tr}(G_i\log G_i)]$ 加上 $O(g^4 n_i^2\log(1/g))$。盒内量子态的误差和参考态展开误差相加，利用 $\sum_i n_i=O(m)$，得到总界 $O(m(g^3k^5+g^4k^2)\log(1/g))$。

把 $\bigoplus_i M_i$ 补回零行零列，得到与 $M$ 同型的矩阵 $M'$。若删去了 $q=q_{\rm edge}$ 个原跨边门，便有 $m-\operatorname{Tr}(M'M'^{\mathsf T})=q$，且 $\operatorname{rank}(M-M')\le q$，故两个 Gram 矩阵之差的秩至多为 $2q$。由极小极大原理，它们超过任一阈值的本征值个数之差至多为 $2q$。对 $0<x\le16$ 将此计数差与导数 $1+\log x$ 积分，得两者的 $\operatorname{Tr}(G\log G)$ 型迹之差为 $O(q)$，因为 $\int_0^{16}|1+\log x|\,dx<\infty$。恢复 $M$ 引起的熵公式变化为 $O(qg^2\log(1/g))$。与删门代价及谱流余项合并，用 $q=O(m/k)$ 和 $g^3k^5=O(g^{13/6})$，即得所述一致展开。

主项来自一次键翻转的振幅 $g/4$，而共享端点的翻转会合并为同一侧的激发模式，故第二项取决于实数域上的跨边奇异谱。比如 $L=4$ 时，取 $A$ 为相邻两列得到 $G=I_8$，取 $A=\{(0,0),(2,2)\}$ 得到 $G=4I_2$。两者都跨八条边，前者的熵比后者多 $g^2\log2+O(g^{13/6}\log(1/g))$。

对上文劳齐数字化切口，$m(h)=\Theta(h^{-D_F})$，故 $g^2\log(1/g)$ 项精确地按每条跨边贡献 $1/8$ 的系数，而整个 $g^2$ 项还取决于跨边图的连接方式。对指定数字化方式，若每个整数 $p\ge1$ 的 $h^{D_F}\operatorname{Tr}(G_h^p)$ 都收敛，则两个弱耦合系数乘以 $h^{D_F}$ 后都收敛。这里 $\operatorname{Tr}(G_h^p)$ 数的是从 $A$ 出发、两侧交替的长度 $2p$ 闭步。用在零点消失的多项式一致逼近 $[0,16]$ 上的 $x\log x$，迹误差至多为逼近误差乘以 $\operatorname{rank}G_h\le m(h)$，而 $h^{D_F}m(h)$ 有界。固定正耦合 $g$ 时，一致余项仍有 $O(g^{13/6}\log(1/g)\,h^{-D_F})$ 的量级。要区分归一化熵的不同聚点，需要几何系数之间的间隔足以压过这个误差。劳齐切口的不同旋转相位给出了这样的间隔。[附录 O.2.2.1](ch39-s05-s08-s02-s01-rauzy-cut-phases.md)

::: {.problem #prob-ch39-p2e-fractal-horizon title="开放问题：皮索切投量子多体系统的劳齐分形视界纠缠标度"}
**仍待解决（`OPEN`）。** 对于方向 Bell 对模型，以及每个充分小的固定正耦合下的单量子比特 Ising 模型，固定方格朝向时归一化熵有不同的子序列极限。在两族经微调的网距上，每种网格偏移和边界格点归属都出现振荡。在精确几何网距上，平移平均振荡，且有正测度的一组固定相对偏移出现振荡。构造见[附录 O.2.2.1](ch39-s05-s08-s02-s01-rauzy-cut-phases.md)。其余实现中哪些具有确定的熵首项系数？对于上述严格平移不变、每点一个量子比特、基态唯一的非对易两点模型，充分小的固定正耦合已给出主项幂律量级。取边长为二的幂的环面，使基本正方形以固定的正物理宽度包围瓦片。对每个固定网格朝向和充分小的固定 $g>0$，从网格平移平均熵中扣除依赖相位的完整首项。沿 $h=|\alpha|^{n+1}$，余量除以 $h^{-d_\lambda}$ 后，上极限为正，下极限为负，其中 $d_\lambda=\log|\lambda|/\log(1/|\alpha|)\approx0.67625$。指定偏移或仅留一格护带时的次项仍待确定。[附录 O.2.2.2](ch39-s05-s08-s02-s02-rauzy-ising-subleading.md)

附录 O.2.6 给出强 $C$ 键填充的面积律上界，以及实际偶数 Tribonacci 开链半填充（$\mu=0$）的统一区间熵对数上界。[@rem-ch39-p2e-tribonacci-log-interval-entropy] 对每个固定阈值，在 $2n$ 个格点的半填充链中，中点熵超过该阈值的半链长 $n$ 占自然密度一，且对起点一致（[@rem-ch39-p2e-tribonacci-half-filled-interval]）。典型半链长的中点熵为对数阶。[@rem-ch39-p2e-tribonacci-typical-midpoint-order] 典型首项系数由平稳矩确定。[@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] 五个分式线性映射给出收敛的求值公式和几何误差界。系数有有限初等表达式吗？[附录 O.2.7.1](ch39-s05-s08-s07-s01-midpoint-coefficient.md)每个起点也都有无穷多个中点熵一致有界的半链长。[@rem-ch39-p2e-tribonacci-bounded-midpoints] 在极限粒子密度 $1-\beta^{-1}$ 和 $\beta^{-1}$ 处，$B,C$ 二聚体填充及其粒子—空穴对偶填充的区间熵为每个被切开二聚体贡献的 $\log 2$ 之和。当 $\rho\downarrow0$ 时，误差为 $O(\rho^2\log(1/\rho))$，对链长、起点和连续区间一致，且误差阶最优。[附录 O.2.6](ch39-s05-s08-s06-open-chain-spectrum.md#sec-ch39-s05-s08-s06-open-chain-spectrum) 固定任意 $0<\rho<1$ 时，这两个粒子数的区间熵对所有有限开链一致有界。[附录 O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) 化学势落在任一体谱隙内时，任意粒子数的区间熵都有只依赖谱隙距离与粒子数偏差的一致上界。[附录 O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) 化学势落在体谱内的其余填充处（除半填充外的每个有理密度都在其中），区间熵是否也至多按对数增长，首项系数如何依赖密度与 $\rho$？在该能量处，转移矩阵范数的多项式增长已足以给出对数上界；$\rho=1/2$ 时，体谱内已有一个能量 $\mu^*\approx-0.49941$ 证得超块范数有界（`手工推导` / `NUM`），但浮点计数表明它大概不是有理密度的费米能。[附录 O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md)IDS 为 $\beta^{-3}+\beta^{-5}$ 与 $\beta^{-2}+\beta^{-3}-\beta^{-5}$ 的两条配对块体谱隙连同各自的手征镜像，对每个 $0<\rho<1$ 都已证得张开（`手工推导` / `NUM`）。[附录 O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) 除二聚体谱隙与这四条外，还有哪些体谱隙对全部 $0<\rho<1$ 张开？在 $\rho\to1$ 一端知道得更多。写 $\nu\in\mathbb Z[\beta]\cap(0,1)$ 为 $\nu\equiv a\beta^{-1}+b\beta^{-2}\pmod1$，$a,b\in\mathbb Z$。$\lvert a\rvert,\lvert b\rvert\le10^4$ 的每个 $\nu$ 都在 $\rho$ 充分接近 $1$ 时给出一条 IDS 为 $\nu$ 的体谱隙，$\rho$ 的门槛依赖 $\nu$；按 $\lvert a\rvert,\lvert b\rvert\le R$ 计数，有这个性质的 $\nu$ 所占比例随 $R\to\infty$ 趋于一（`手工推导` / `NUM`）。[附录 O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md) 是否每个 $\nu\in\mathbb Z[\beta]\cap(0,1)$ 都有这个性质？一般的 $K\ge4$ 非各向同性皮索接受窗能否产生这类标度？在指定空间切口后，还需哪些条件才能判定按欧氏线性尺度计的余维一面积律是否失效？
:::
