# I.1.1 Theta 链的公共前因子与绝对尺度 {#sec-ou-common-prefactor}

[I.1 的局部系数界](appendix-b-inert-theta-coefficients.md)控制单个素位的整性；把这些控制接到整条 theta 链时，还要回答两个不同的问题：同一个归一化能否同时服务所有扭曲与所有柱，以及最终读数究竟保留哪些绝对尺度。前者决定不同输出是否来自同一行，后者决定输出的数值、范数和局部赋值。

一个透明的线性算例说明两者的区别。若 $F$ 为线性映射，同一组见证给出 $W=CV$ 与 $Y=aF(W)=aCF(V)$，并且 $\lambda=aC\ne0$，则取 $c_0=d_0/\lambda$ 后，$c_0Y=F(d_0V)$。为了计算右边，可以只展开有限分子 $d_0V$，让 $\lambda$ 留在证明中。但若 $F=\Gamma F_{\rm bare}$，右边仍是 $\Gamma F_{\rm bare}(d_0V)$；公共归一化的消去没有消去绝对尺度。本节把这一观察用于原始 seesaw 见证、投影 Poincare 行及其实际提升。

以下是**有条件的手工推导与既有证明的复用**。所引源码声明提供各自陈述的前提与恒等式；这里组装的应用未单独经过 Lean 编译、公理闭包检查或内核重放。有限系数、完整截集、类代表、特征标签和原始 theta 求值程序仍是明确的有效输入义务。数学对应、有限精度求值、族的取得与认证、物理实现分别讨论；本节没有取得物理样本，也没有给出统一问题的完整实现。

## I.1.1.1 固定配置与校准条件 {#sec-ou-cp-fixed}

先对每个满足原条件的参数 $P$ 与每个 $D:\mathrm{Data}(P)$ 量化，再在一次应用内固定这个 $D$。它的 $E$、嵌入、CM 与 Weil 数据、$N,\pi,\pi_G$、特征、标架、分级、等级、权、分支矩阵、柱、分歧柱、Poincare 映射、有限群 $G$、好幂等元 $e_0$、行空间、$\mathrm{iotaAtLevel}$ 与 $\Theta$ 均保持原样。[配置与选择的定义][src-data]、[指标与扭曲类型][src-index]规定这些对象，辅助公式不定义替代的 Data。

$$
\begin{aligned}
p&=D.\varrho+1,\qquad m=D.m=2p,\qquad n_j=k+j(t_D+1),\\
k&=D.k,\quad t_D=D.t=5D.r,\quad f=D.f,\\
b_{\rm cut}&=D.\mathrm{cutBound}=g_{\rm Prod}^{\,f n_m^2},
\qquad d_0=b_{\rm cut}^{\,2m}>0,\\
A_g&=\mathrm{goodProjTranslate}(g)\circ\mathrm{Poin}\circ J_{\rm ram}.
\end{aligned}
$$

这里 $J_{\rm ram}$ 是原分歧柱到柱空间的包含，$\mathrm{Poin}=D.\mathrm{poincare}$。$b_{\rm cut}$ 是正整数，与实尺度 $b=D.b$ 不同。行空间是原 $e_0$ 作用的像。复数单位只表示非零复数，不表示模为一，也不表示在全部素位都是单位。

$\theta$ 始终是原 $D.\mathrm{Twist}$：包含实际的温和特征、有限集合 $Q$、在其中每个素位的非平凡性、与共轭的不交性以及导子互素条件。记 $q_\theta=\theta.\mathrm{levelNorm}$。使用 $\Theta$ 时要求原来的 $D.\mathrm{MFoldTwist}$ 类型及其幂条件与强制转换，不能代入任意特征。

把[原系数条件][src-coeff]记作 $\mathrm{Adm}(A,q,d,H,B;r)$。对有限支撑复系数 $r$，它要求支撑包含于 $A$；对**每个** $t$ 有 $d\,r(t)\in\mathrm{integralAway}(q)$；若命题 $H$ 成立，则对**每个**复数域自同构 $\sigma$ 有 $\sum_t|\sigma(r(t))|\le B$。其中 $\mathrm{integralAway}(q)$ 对每个与 $q$ 互素的素数 $\ell$、每个保幺环同态 $\mathbb C\to\mathbb C_\ell$ 要求像的范数不超过一。它是全称的符号整性条件，不是数值测试。

令 $\Phi_{t,j}=D.\mathrm{translateDatum}(t,j)$、$V_t=D.\mathrm{reducedVacuum}(t)$，对 $c\in\mathbb C^\times$，用原来的线性运算定义校准条件：

$$
\begin{aligned}
L_{\theta,\phi}(w)
 &=\mathrm{TensorChain.lift}
   (\mathrm{liftInPairs}(\mathrm{liftKernel}(\theta).\mathrm{lift}),\phi,p,w),\\
F_{\theta,\phi}(w)&=\mathrm{restrictToY}(L_{\theta,\phi}(w)),\\
\mathrm{SS}_D(c)\quad\Longleftrightarrow\quad&
 \forall\theta:D.\mathrm{Twist}\ \exists\Psi_\theta,\
 \mathrm{Good}(\theta,\Psi_\theta)\ \land\\
&\forall\phi:D.\mathrm{ramifiedColumns},\
 \iota_\theta(\mathrm{Poin}(cJ_{\rm ram}\phi))
 =B_\mu(\theta,\Psi_\theta)(J_{\rm ram}\phi).
\end{aligned}
\tag{1}
$$

$\mathrm{Good}(\theta,\Psi)$ 精确表示 [Data.IsGoodDatum][src-good-def] 的三个条件。第一，$\mathrm{Adm}(\mathrm{admissibleTranslations}(q_\theta N),q_\theta,1,Q=\varnothing,\exp(x^{60});\Psi)$；第二，整个加权纯张量满足 $\mathrm{IsJointlyInvariant}$；第三，对每个 $X_0$ 上的光滑代数形式 $\phi$，原 $\mathrm{chainComb}$ 等于带 $\Psi$ 权的 $p$ 次成对提升，其数据为 $\mathrm{pairTranslates}(\mathrm{projOnFinPart}(\mathrm{piPlaces},\Phi_t))$。第二项逐个测试满足 $a_j=1$（$j\ge m$）的全部等级元组，以及整个纯张量的每个线性收缩。第三项的 $N$ 处有限投影与 $\mathrm{translateSum}$ 均不可省略。

式 (1) 的量词次序是关键：**一个** $c$ 先于**全部** $\theta,\phi$；每个 $\theta$ 对应的**一个** $\Psi_\theta$ 又先于该扭曲下的**全部**分歧柱。Good 本身不包含 seesaw 校准。这里不要求 $c$ 等于源码通过 $D.\mathrm{seesaw.choose}$ 所选的单位；后面的族消费者可以接收满足同一 $D$ 上相应假设的族。所需输出也不要求所选标量的比值、忠实行作用、原生载体的域嵌入或逆 $\Theta$ 算法。

## I.1.1.2 公共因子的来源与非零性 {#sec-ou-cp-nonzero}

沿 [Data.seesaw 的完整见证规格][src-seesaw]同时选取一组相容见证，且在所有扭曲和柱之前完成选择：从 `exists_isAdmissibleComb_reducedVacuum` 选 $C$ 及其全部规格；从 `exists_last_stage_map` 选末级映射 $R_{\rm top}$、到 $\mathrm{restrictToY}$ 的转换和系数泛函 $c_{\rm top}$；选满足全部 `unfoldStage_even` 等式的 $T(\xi)$；最后对 $\xi\mapsto c_{\rm top}(T(\xi))$ 应用 `exists_isAdmissibleComb_unfolding`，选 $a,w_\theta$。保留这些选择附带的全部不变性、周期、可积性和可容许组合条件；不能把分别优化的存在值拼成这组见证。

原展开规格的分母是一，在 $Q=\varnothing$ 时大小不超过 $b_{\rm cut}^m$。与约化真空的规格用[可容许组合的 bind 规则][src-comb]结合，得到有限系数 $r_\theta$：

$$
\begin{aligned}
S_\theta(y)&=\mathrm{pure}(\mathrm{evaluatedDatum}(\theta,y),p),
\qquad W_\theta=w_\theta(S_\theta),\\
W_\theta&=C V_\theta,\qquad V_\theta=\sum_t r_\theta(t)V_t,\\
\mathrm{Adm}\bigl(\mathrm{admissibleTranslations}(q_\theta),
 q_\theta,d_0,Q=\varnothing,b_{\rm cut}^{\,m};r_\theta\bigr)&.
\end{aligned}
\tag{2}
$$

$W_\theta$ 的逐级等级不变性也被保留。式 (2) 并不声称这些系数已经算出。对所有扭曲和分歧柱，同组见证还给出：

$$
\begin{aligned}
\mathrm{liftChainY}_{\theta,m}(\mathrm{Poin}(J_{\rm ram}\phi))
 &=aR_{\rm top}(L_{\theta,\phi}(W_\theta)),\\
\iota_\theta(\mathrm{Poin}(J_{\rm ram}\phi))
 &=aC F_{\theta,\phi}(V_\theta),\qquad \lambda=aC\ne0 .
\end{aligned}
\tag{3}
$$

这里先得到第一行，再由末级映射的转换及线性性得到第二行。完整理由是：对每个顶层形式 $\Xi$ 测试内积，[终端偶数展开][src-unfold]给出系数 $T(\xi)$；[末级规格][src-degree]将终端 Bessel 周期写成 $c_{\rm top}(T(\xi))$ 乘以 $\langle\Xi,R_{\rm top}(L(S_\theta(y)))\rangle$。因此，同一系数函数满足 `exists_isAdmissibleComb_unfolding` 的全称假设，其结论给出 $a$ 乘以在 $W_\theta$ 处的相应内积。内积的外延性得到顶层形式相等。源码展示的 $R_{\rm top}$ 是 $\mathrm{ofAlgForm}\circ\mathrm{restrictToY}$，转换回去即得式 (3)。对有限约化真空展开逐项用线性性也得到同一等式；未在源码已用恒等式之外另行交换积分。

下面证明 $\lambda=aC\ne0$，无需预先给出数值分离界。若 $\lambda=0$，式 (3) 使每个分歧柱的 $\iota_1(\mathrm{Poin}(J_{\rm ram}\phi))$ 都为零。由 [iota_principalRep][src-gradings]，每个主表示平移仍为零；把原有限群代数元 $e_0$ 展开，连同 $|G|$ 与它的每个系数，得到每个 $g,\phi$ 的 $\Theta_1(A_g\phi)=0$。[volume_iota_eq_prod_liftVolume][src-volume]给出同一行空间上 $\Theta_1$ 的平方范数行列式非零。其核判据因而使 $\Theta_1$ 单射，于是所有 $A_g\phi=0$。

这与[原填充定理][src-filling]在标量 $c=1$、行子空间为零时矛盾。$\mathrm{ramifyingOp}(\mathrm{univ})$ 的像恰是分歧柱；若所有 $A_g$ 为零，则每个相应复合映射的零空间原像都是全部柱。填充界却要求其维数不超过 $(1/2+b^{-2})\dim(\mathrm{Column})$。$\mathrm{columnCoords.nontrivial}$ 给出柱维数为正，Data 的尺度不等式给出 $b>2$，故系数严格小于一。`finrank_rows_ne_zero` 保证行维数为正，零子空间的维数比例确为零。矛盾证明 $\lambda\ne0$，进而 $a\ne0$、$C\ne0$。

结论对**每组**满足完整原规格的相容见证成立；同组内的一个乘积服务全部扭曲。不推断不同见证组的乘积相等，也不从该证明得到非零下界、可计算名称或统一启动期限。

标量还有一个原始的有序积分表示。[Grading.exists_integral_eq_sum_over_cut][src-integral] 的量词为 $\forall A,a\ \exists\kappa\ \forall P,y,J,T,b$：标量先于截集。它展示的 $\kappa$ 是对带密度测度的积分，密度由原 proper-action 截断函数 $\beta_A$ 构造，$\eta_A$ 是按 $A\cap\mathrm{besselFin}$ 归一化的 Haar 测度。按展开的反向顺序，

$$
\begin{aligned}
\alpha_A(g)&=\int \beta_A(g,s)\,d\eta_A(s),\qquad
 \mu_A=\mathrm{withDensity}(\mathbb P,\alpha_A),\\
f_m(\xi)&=c_{\rm top}(T(\xi)),\\
f_j(\xi)&=\int f_{j+1}(\mathrm{update}(\xi,j,z))\,d\mu_{A_j}(z)
 \quad(j=m-1,\ldots,0),\\
A_0&=\mathrm{chosenLevel},\quad A_j=K_f\ (j>0),\qquad
a=f_0(1),\quad \lambda=Ca .
\end{aligned}
$$

这里 $\mathbb P$ 是源码的概率测度。保留 Lean 的实际积分约定；存在与可积并不是求积程序。给这个标量命名不需要运行时的扭曲截集，但其 seesaw 证明仍需要截集规格的全称正确性。

## I.1.1.3 清分母与有限分子 {#sec-ou-cp-numerator}

非零性使证明层面的单位可以定义为：

$$
c_0=\frac{d_0}{\lambda}\ne0,\qquad
c_0aC=d_0,\qquad Z_\theta=d_0V_\theta=c_0aW_\theta .
\tag{4}
$$

整数 $d_0$ 不改变支撑；$d_0r_\theta(t)$ 属于原 $\mathrm{integralAway}(q_\theta)$，故分母成为一。当 $Q=\varnothing$ 时，每个自同构固定自然整数 $d_0$，总共轭模长不超过 $d_0b_{\rm cut}^m=b_{\rm cut}^{3m}$。由于 $m=2\varrho+2$，这正是原 `exists_isGoodDatum_of_invariant` 所允许的 $d_0b_{\rm cut}^{2\varrho+2}$。

整个张量 $W_\theta$ 的不变性在乘以 $c_0a$ 后仍成立；也可以用 $C\ne0$ 从 $W_\theta=CV_\theta$ 消去 $C$。这里不要求单个约化真空分别不变。[原 Good 构造][src-good]因此产生 Good 数据 $\Psi_\theta$，并对全部光滑输入满足：

$$
L_{\theta,\phi}(Z_\theta)
 =\mathrm{chainComb}(\theta,\Psi_\theta,\mathrm{translateDatum},m,\phi)
 \quad\text{for all smooth }\phi .
\tag{5}
$$

结合 (3)–(5)，得到 $\mathrm{SS}_D(c_0)$，没有比较所选标量，也没有附加归一化损失。Good 的证明先按实际 $\mathrm{translateSum}$ 展开各约化真空，保留单位根和有限投影；支撑成为 $\mathrm{admissibleTranslations}(q_\theta N)$，在 $q_\theta$ 之外分母为一。由原 Data 不等式，每个自同构下的空 $Q$ 大小不超过 $\exp(x^{60})$。张量收缩传递联合不变性，`projOnFinPart_pairTranslates` 给出原 `chain_at_N`。这不是任意缩放一个既有 Good 数据；数值近似也不能替代这些精确条件。

在后文原始程序输入成立时，可以给出有限分子的明确配方。对 $j<m$ 取原稳定截集 $T_j(\theta)$ 和覆盖重数 $M_j(t)$。展开递归为 $y_j\in T_j$，$y_m=1$，未用分量均为一：

$$
\mu_\theta(y)=\prod_{j<m}M_j(y_j)^{-1},\qquad
r_\theta(t)=\sum_y\mu_\theta(y)r_{\theta,y}(t),\qquad y_m=1 .
\tag{6}
$$

在截集上，$M_j$ 是正有限整数且整除 $q_\theta$ 的某个幂。规格还在展开可能非零的全部位置控制重数，统一覆盖分歧柱、实参数与历史变量。空 $Q$ 时 $M_j=1$，源码对每一级的基数贡献给出 $b_{\rm cut}$ 界，故每个 $\sigma$ 下 $\sum_y|\sigma(\mu_\theta(y))|\le b_{\rm cut}^m$。

成对系数程序须对每个这样的 $y$ 给出 $S_\theta(y)=C\sum_t r_{\theta,y}(t)V_t$ 的列表，满足 $\mathrm{Adm}(\mathrm{admissibleTranslations}(q_\theta),q_\theta,d_0,Q=\varnothing,1;r_{\theta,y})$。其中 $C$ 必须是 (2) 的同一个先于全部 $y,\theta$ 的常数。成对列表的乘积与原 name、moved-vacuum、Fourier 展开给出 (6)；绑定系数估计恰好恢复 (2)，不能丢掉相位或分母。

为展开 $V_t$，对每个 $i<p$ 遍历全部 $z_i:X_{2i+1}\to\mathrm{piPlaces}\to\mathbb Z/N\mathbb Z$。原 [translateSum][src-names] 在第 $2i$ 级加入末列 $-\mathrm{residueOverN}(z_i)$，在第 $2i+1$ 级加入末行 $-\overline{\mathrm{residueOverN}(z_i)}$，其他新增项为零。按实际有限 Heisenberg 乘法与 $t$ 合成，得元组 $t'(t,z)$ 和特征乘积 $\zeta(t,z)$：

$$
\begin{aligned}
V_t&=\sum_z\zeta(t,z)
 \bigotimes_{i<p}\bigl(\Phi_{t'(t,z),2i}\otimes
                         \Phi_{t'(t,z),2i+1}\bigr),\\
L_N&=N^{\,f\sum_{i<p}n_{2i+1}}\le N^{\,f n_m p},\\
\Psi_\theta&\ \longleftarrow\
 [(t'(t,z),\,d_0r_\theta(t)\zeta(t,z)):t\text{ in (6)},\ z].
\end{aligned}
\tag{7}
$$

$\zeta$ 由原合成律定义，包含实际符号与共轭；程序必须从导子和精确格数据求出该有限特征表达式，不能把任意相位当作输入。其因子为有限阶，各共轭模长为一。式 (7) 的箭头表示列表的有限支撑聚合是 $\Psi_\theta$；可以保留重复元组与零表达式。有限求和与三角不等式保持同一估计，运行时无需解析零判定。

在固定 $D$ 和每个有效编码扭曲上，满足后文规格的全程序会使 (7) 成为全定义的有限输出，而 $C,a,c_0$ 仍不求值。跨查询保留同一个 $c_0$，要求每个实际对的一个 $C_i$ 先于全部 $n,y,\theta$，并且全部截集使用同一 $A_j$ 和测度归一化。逐查询另选归一化不够。写出配方并没有生产这些程序或系数代表。

## I.1.1.4 真空、喷射与限制的绝对尺度 {#sec-ou-cp-scales}

固定 $D$ 的全部作用、标架和映射，定义：

$$
\begin{aligned}
K&=P.\mathrm{vacuumScale}(D.s),\qquad
 Z=\overline{D.\pi_G}\,P.\mathrm{jetScale}(D.s),\\
r_\pi&=\prod_\tau\Phi_\tau(\overline{D.\pi})^{-D.\mathrm{branchExp}(\tau)},\\
R_{\rm vac}&=\sum_{j<m}n_jn_{j+1},\\
J_{\rm jet}&=\sum_{j<m}\mathrm{boxes}(D.\kappa,n_{j+1}),\qquad
\mathrm{boxes}(D.\kappa,n)=\sum_\tau\sum_{0\le h<n}hD.\kappa(\tau,h).
\end{aligned}
$$

boxes 对每个无穷素位求和，使用每次提升的**目标秩**。分支指数是带符号整数，包括负值。[intVacuum][src-vacuum] 的定义、Heisenberg 作用的线性性与 [schurJet_jetSeries_eq_smul][src-branching] 给出：

$$
\begin{aligned}
\phi^0_{t,j}
 &=\mathrm{heisFinPart}(t_j)(\mathrm{vacElem}(\mathrm{Hom}(X_j,X_{j+1}))),\\
M^0_j(\theta,t;g,h)
 &=\mathrm{toLin}'\!\left(\mathrm{schurJet}(D.\kappa,
   \mathrm{jetSeries}(1,\omega_{\theta,j}(g,h)\phi^0_{t,j}))\right),\\
\Phi_{t,j}&=K^{n_jn_{j+1}}\phi^0_{t,j},\\
M_j(\theta,t;g,h)
 &=K^{n_jn_{j+1}}Z^{\mathrm{boxes}(D.\kappa,n_{j+1})}
    M^0_j(\theta,t;g,h).
\end{aligned}
\tag{8}
$$

这里仅剥离数据的标量和 Taylor 自变量尺度，$\omega$ 本身保持不变。$\mathrm{Kernel.lift}$ 对数据线性，并以 $\mathrm{vol}(\mathrm{columnLevel}(j))=1$ 的 $\mathrm{classIntegral}$ 积分。对全部 $m$ 级归纳，再通过有限 $\Psi$ 求和与最终限制，得到：

$$
B_\mu(\theta,\Psi)(\phi)=\Gamma_D B_{\rm bare}(\theta,\Psi)(\phi),
\qquad
\Gamma_D=r_\pi K^{R_{\rm vac}}Z^{J_{\rm jet}}\ne0 .
\tag{9}
$$

$B_{\rm bare}$ 使用 $M_j^0$，保留相同分支矩阵、$\mathrm{borderU}$、类测度与原系数；它只是辅助表达式。$r_\pi$ 在整条链后出现一次。约化真空的尺度为 $K^{R_{\rm vac}}$，因为 $m$ 个数据在 $p$ 对中各出现一次。整数秩求和还给出：

$$
R_{\rm vac}
 =mk^2+kd\,m^2+\frac{d^2m(m-1)(m+1)}3,\qquad d=t_D+1 .
\tag{10}
$$

实现时用整数和的定义；闭式由 $1,2j+1,j(j+1)$ 的有限求和得到。$m=2$ 时就是 $n_0n_1+n_1n_2$，没有渐近或极限。

非零性逐因子成立：`Parameters.kappa₀_ne_zero` 给出 $K\ne0$，[`jetScale_ne_zero`][src-generator]给出喷射尺度非零，$\pi_G$ 的范数 $g_0g_1$ 非零，$\pi\bar\pi=N>0$。每个域嵌入把非零元送到非零元，因此 $\Gamma_D\ne0$。这不提供 CM 选择的有效分离界。

式 (9) 是固定表达式的齐次性；改变 CM 曲线、周期、Bessel 标架、特征或 Data 时不能直接套用。$\mathrm{iotaAtLevel}$ 保留不定提升中的 $\mathrm{stdLevelIndex}$，Poin 保留 $\mathrm{columnCoords}$ 和 Weyl–Bessel 选择，均没有随 (9) 暗中重标度。[原限制映射][src-column]的复合输出必须把 $\Gamma_D$ 包含在原带尺度喷射中，或按 (9) 显式乘回。$\lambda=aC$ 与 $\Gamma_D$ 是不同对象。

在普通复范数下乘 $\Gamma_D$ 使范数乘 $|\Gamma_D|$，$n$ 个向量的平方 Gram 余体积乘 $|\Gamma_D|^{2n}$；在自同构或 $p$ 进嵌入下须使用 $\Gamma_D$ 的相应像。裸表达式的界不能代替原全共轭或局部界。后面的消费者始终使用原 Good 和原 $B_\mu$。

## I.1.1.5 投影 Poincare 行的精确提升 {#sec-ou-cp-composite}

把实际有限群代数元展开，令 $E_0$ 为其有限支撑。对满足 $\mathrm{SS}_D(c)$ 的 $c$、每个 $g,\phi$、原 $\mathrm{MFoldTwist}$ 类型的 $\theta$、有限阿代尔输出点 $h$，以及显式编码有理查询乘子 $q$，有：

$$
\begin{aligned}
e_0&=\sum_{s\in E_0}e_s[s],\qquad P_g^c(\phi)=cA_g(\phi),\\
\bigl[\Theta_\theta(qP_g^c(\phi))\bigr]\!(h)
 &=q|G|\sum_{s\in E_0}e_s\,
 \bigl[B_\mu(\theta,\Psi_\theta)(J_{\rm ram}\phi)\bigr]
       (h\,\mathrm{groupLift}_\theta(sg)).
\end{aligned}
\tag{11}
$$

等式读作 $\Theta$ 的底层代数形式的值，左边所属空间仍是同一固定行的像。证明从 [goodProjTranslate][src-bessel] 的定义开始：它是 $|G|$ 乘以 $e_0$ 作用的像限制，之后与 $\mathrm{principalRep}(g)$ 复合。展开群代数即得 $\mathrm{principalRep}(sg)$，对 $\mathrm{Poin}(c\phi)$ 逐项用 `iota_principalRep` 与 (1)，再用代数形式表示的右平移定义，得到点 $h\,\mathrm{groupLift}_\theta(sg)$。[iota_goodProjTranslate_apply][src-monomial]也逐字给出此乘法顺序。$|G|$、$e_s$ 和 $sg$ 均是原值。无需逆映射、忠实群作用或满射。

取 $c=c_0$ 并用 (7)，所有扭曲下的输出都是**同一个语义行** $c_0A_g(\phi)$ 的像，即使没有 $c_0$、Poin、$\mathrm{columnCoords}$ 或行坐标的有效名称。分别按扭曲独立归一化的值不能替代这种共同实现。

在原联合不变性和自由等级条件下，$B_\mu$ 还有完整有限类表达式。对每个 $j<m$ 选 $C_j$ 的**全部**类代表 $r_{j,a}$。原 Data 在这些等级上的类自同构群平凡；测度仍是 $\mathrm{Kernel.lift}$ 的 $\mathrm{vol}(\mathrm{columnLevel}(j))=1$ 归一化。于是：

$$
\begin{aligned}
B_\mu(\theta,\Psi)(\phi)(h)
={}&r_\pi\,\mathrm{branchingMatrix}
 \sum_{a_0\in C_0,\ldots,a_{m-1}\in C_{m-1}}\ \sum_t\Psi(t)\\
&\quad M_{m-1}(\theta,t;r_{m-1,a_{m-1}},r_m)\cdots
 M_0(\theta,t;r_{0,a_0},r_{1,a_1})\,\phi(r_{0,a_0}),\\
C_j&=\mathrm{StdClasses}(\mathrm{columnLevel}(j)),\quad
c_j=|C_j|,\quad r_m=\mathrm{borderU}(h).
\end{aligned}
\tag{12}
$$

也可以把每个 $M_j$ 换成 $M_j^0$，把前面的 $r_\pi$ 换成 $\Gamma_D$。

证明须先收缩**整个**不变张量。$\mathrm{IsJointlyInvariant}$ 使每个内部等级元组的同时作用平凡，输入柱又被第零等级固定。核的等变性给出有理点不变性，相邻权作用相消。因此其余变量被收缩或积分后，整个剩余加权和对该级等级右不变。自由等级使稳定子分母为一，归一化 $\mathrm{classIntegral}$ 成为类和；沿原积分次序逐级进行，只把有限和通过积分。这正是 [sum_chain_mem_nsmul 的完整归纳][src-names]保留等式的形式，其实际 Data 特化为 [exists_chain_eq_sum][src-good-def]。

单个 $t$ 的矩阵乘积只是算术中间量，不必是等级不变形式，也不能逐项先套类积分规则。先证明整个加权和的等式后，才能分配为 (12) 的有限算术式。若等级非自由、代表不完整或体积改变，必须补相应权重，不能使用这里的无权公式。

有限查询的直接电路遍历 $t$ 和全部类元组，求 $m$ 个矩阵，依次作用于 $\phi(r_{0,a_0})$，再作用分支矩阵并乘 $r_\pi$，最后累加。它对 (11) 中每个 $h\,\mathrm{groupLift}(sg)$ 重复此求值，按 $q|G|e_s$ 求和。这里没有 Poincare 截断、解析零测试、有利扭曲选择或 $\lambda$ 的求逆。

## I.1.1.6 同一族与短形式、长形式消费者 {#sec-ou-cp-family}

[ShortAndEnough 的证明][src-short]可对任意满足 $\mathrm{SS}_D(c)$ 的非零 $c$ 使用。这里复用的是证明，不把源码中依赖 $\mathrm{seesaw.choose}$ 的定义直接改名为 $c$。记：

$$
H=\mathrm{mainHeight}-m\,\mathrm{remainder}
       +\mathrm{logB}\,\mathrm{budget},\qquad
R_{\rm dim}=\mathrm{rowDim},\quad C_{\rm dim}=\dim_{\mathbb C}(\mathrm{Column}).
$$

存在有理 $q>0$、映射 $B_g$ 与分歧柱集合 $S$，满足：

$$
\begin{gathered}
q\in\mathbb Q,\quad q>0,\quad B_g=qP_g^c,\quad
S\subseteq\mathrm{integralRamified},\quad
\mathrm{span}_{\mathbb C}S=\mathrm{ramifiedColumns},\\
\forall\phi\in S\ \forall g\ \forall\sigma\in\mathrm{Aut}(\mathbb C),\
 \mathrm{normSqAt}_\sigma(\Theta_1(B_g\phi))\le e^H,\\
\forall t\subseteq G\text{ finite}\ \forall n\
 \forall y:\mathrm{Fin}(n)\to\mathrm{rows},\
 \bigl(\forall i,\ y_i\in\mathrm{image2}(B,t,\mathrm{integralRamified})\bigr)
 \ \Longrightarrow\
 \mathrm{IndexLe}(y,|t|C_{\rm dim}\mathrm{budget}).
\end{gathered}
\tag{13}
$$

$\mathrm{integralRamified}$ 表示在每个素数及其每个 PadicPlace 下均整的原分歧柱集合。$\mathrm{IndexLe}(y,\delta)$ 的完整含义是：存在**一个** $e:\mathbb N\to\mathbb R$，对每个有限自然数集 $U$ 有 $\sum_{\ell\in U}e(\ell)\le\delta$；对每个素数 $\ell$、每个其上的 PadicPlace $\iota$、每个满足 $\gcd(\ell,\theta.\mathrm{levelNorm})=1$ 的实际 MFoldTwist $\theta$，存在赋值环上的 $n\times n$ 矩阵 $u$，满足 $e^{-e(\ell)}\le|\iota(\det u)|$，并使每个 $\Theta_\theta(\sum_k u_{ik}y_k)$ 都在 $\iota$ 下整。局部矩阵可依赖 $\ell,\iota,\theta$；$y$ 与 $e$ 必须同时服务全部这些指标。

为证明 (13)，把 (1) 用在 `short_forms` 所用的 seesaw 等式位置。其有理 $q$ 由有限素数集 $\mathrm{nonsplitPrimes}\cup\{N\}$ 及整数 $\lfloor\mathrm{allowedLoss}(\ell)-\mathbf1_{\ell\in\mathrm{nonsplitPrimes}}\mathrm{gain}(\ell)\rfloor$ 构造，与 $c$ 无关。`span_short_ramifiedColumns` 给出整且短的生成集合；对同一个 $\Psi_1$ 用 `weylNormSq_Bmu_le`，再用原投影估计、`heightPerRow_le`、取整不等式和 `sum_allowedLoss_mul_log_le` 得到范数界。

局部步骤的关键量词来自 [exists_indexDvd_Bmu_divisible][src-local]：对一个素数和素位先选一个源模，它服务**全部**扭曲和**全部原 Good 数据**。因此代入 (1) 后，对所示像中的任意有限 $y$ 得到同一 $\mathrm{IndexLe}$ 规格。这里没有另造粗取整算法或有理归一化生产程序；要求数值的 $q$ 加权输出时，仍须有效产生该 $q$。

填充定理对每个非零 $c$ 成立。其少平移推论选出有限 $t$，使像空间维数至少为 $(1-4/b^2)R_{\rm dim}$ 且满足下面第一行。$q\ne0$ 保持像空间，$S$ 生成全部分歧柱，因此可从**同一** $\mathrm{image2}(B,t,S)$ 选一个有限基 $y=(y_i)$：

$$
\begin{gathered}
|t|C_{\rm dim}\le5R_{\rm dim}\log(1+b^2),\\
\mathrm{LinearIndependent}_{\mathbb C}(y),\qquad
(1-4/b^2)R_{\rm dim}\le n\le R_{\rm dim},\\
\delta\le5R_{\rm dim}\log(1+b^2)\mathrm{budget},
\qquad\mathrm{IndexLe}(y,\delta).
\end{gathered}
\tag{14}
$$

这是存在性选择，不是已生产的标签列表或秩算法。对这个**同一族**，(13) 同时控制每个自同构下的每个向量；[LongForms 中使用的 Gram–Hadamard 估计][src-long]给出：

$$
\forall\sigma\in\mathrm{Aut}(\mathbb C),\
 \mathrm{covolumeSq}(\Theta_1\circ y,\sigma)\le e^V,\qquad V=nH .
\tag{15}
$$

[Data.integral_forms_long][src-long]的输入正是满足独立性、$n$ 下界、$\mathrm{IndexLe}(y,\delta)$ 与每个 $\sigma$ 的 (15) 的任意同一 $y$，并推出：

$$
R_{\rm dim}\bigl(\mathrm{mainHeight}
                -3\,\mathrm{logB}\,\mathrm{budget}\bigr)\le V+2\delta .
\tag{16}
$$

其证明内部使用 `exists_isFitFamily` 的适配扭曲族。该存在性并不是有效算法，也不是已取得的物理族。选 $c=c_0$，式 (11) 正好描述这条条件性族路线的提升输出，但不生产 $t,S$、基族及标签、数值 $q$、行坐标、每个素数/素位/扭曲的有效指标见证、秩证书或全自同构 Gram 证书。一个嵌入处的数值范数、有限扭曲清单或近似行列式不能替代这些全称假设；分别达到的最优族也不能拼成 (14) 的同一族。

## I.1.1.7 有效输入与更强的标量输出 {#sec-ou-cp-inputs}

下面给出有限提升复合求值的充分接口，适用于每个固定 $D$ 和每份有效有限编码的扭曲、分歧柱、群元、查询点及有理误差表。接口不是其实现。每个程序都须在声明域上全定义，有同一 $D$ 上的正确性证明，并给出代码/证据长度、参数/输出长度、位工作量、**程序自身工作空间**、延迟、设置和交付的可计算非递减上界。有限性、紧性或存在性定理不自动提供这些界；任意所给程序的全定义性和任意证明的有效性也不由包装器决定。

**A．算术与原选择的表示。** 产生精确域多项式、隔离嵌入、整基、理想及局部剩余表示、格/分裂/标架矩阵、导子和实际加法/乘法特征算法。$N,\pi,\pi_G$、权、指标集、等级、CM 曲线/周期选择及分支矩阵都必须对应原 $D$。向上取整、所选素数、根、整基和类选择要有精确证书，不能仅提供实数名称；另选规范对象须证明与原选择的对应。目标归一化、行、$B_\mu$ 算子、primeError、remainder、高度或所求符号答案均不属于原始输入。

**B．成对系数前端。** 对实际 $p$ 对，从 A 为每个 [IsAdmissibleEval][src-eval] 的许可输入产生有限平移/系数列表。每对的一个证明层面 $C_i$ 须先于全部互素 $n$、界命题和加权平移。列表满足原支撑、分母 $|\widehat{\mathcal O}/\beta|^{(|X|+|\mu|+2)|X'|}$ 及每个自同构下大小不超过一的规格，并构造有限 name/Fourier、moved-vacuum 展开与零或有限阶系数选择器；不能接收相位值或求值映射 oracle。

[zeroTermFin_finHeisOp_vacElem][src-edge] 的实际未完成操作是统一于 $y$ 的格/标架分解和零或单位根系数选择，$C_3$ 先于全部 $y$。zeroTermFin 是使用源选适配实 Weil 变换的原有限常数项。初等特征公式能求出返回分解的值，但分解本身与公共因子证书仍需生产，剩余环循环本身不够。组合各对列表和约化真空证明得到 (2)，还须包含裸真空 $C_i$ 到原带尺度真空 $C$ 的转换。式 (7) 的运行时不需要任何 $C_i$ 或 $C$ 的数值。

**C．逐级截集与重数。** 产生每个 $T_j(\theta)$ 的有限代表、有限作用/商表和正 $M_j$，附带**完整** `exists_stage_cut` 规格，包括所有可能非零的 unfoldStage 支撑、全部分歧柱与实参数。固定 $A_j$ 先于 $\theta$，测试样本的覆盖不够。$j>0$ 的原证明经过适配旗标赋值、有限有界赋值盒上的 $\mathrm{componentOn}(Q)\circ\mathrm{invFun}(\Phi_Q)$、[EqualLinesOrbit 中的整 Witt 对应][src-orbit]及有限轨道横截/饱和。

一种充分实现须对每个有界签名决定能否实现，返回原有限阿代尔代表或不可实现证书，并计算同余半径与商表；只有正搜索没有终止的否定分支不提供期限。其他有证书的完整截集构造同样可以。$j=0$ 保留原 chosenLevel。正确有限表示产生后可用表操作求重数，不能测试目标周期是否消失。ncard 有限或紧并不是这个程序。

**D．定型群的类、投影标签与代数运算。** 产生每个 $j<m$ 的完整 $C_j$ 代表以及原自由等级/测度识别。[ClassReps][src-classes]通过 ofFinite 构造 Fintype，并未列出算法。用原 goodTuples/tupleIdem 有限构造产生实际剩余群编码、$e_s$、它使用的特征标签及 groupLift/右乘操作，不能输入 $e_0$ 算子答案。精确有限分支矩阵须由程序产生，或作为原始算术选择数据携带并证明等于原分支选择，不能按输出反选。输入柱须从有限坐标产生其在 $C_0$ 上的值程序以及等级/分歧证据；柱是合法查询参数，但名称不证明它已被生产、处处整或短。

**E．原始 theta 求值。** 从原 CM 曲线/微分、周期/格/截面/标架及精确有限 Heisenberg/Weil 词，产生 schurJet 所需有限阶 Taylor 系数名称，附绝对尾界、连续性/精度模数、幅度界及与实际 vacElem/jetSeries 的相等证明。有限 Schur 多项式、词展开和矩阵收缩是其后的处理。具有认证模数的源 theta 级数可用；任意核矩阵元、theta 积分、$B_\mu$/行值或全算子答案不能作为输入。源 theta 级数的定义与有效性导入闭包不在这里证明。

E 可以直接提供含所有 CM 因子的原带尺度 Taylor 系数；也可以提供单位 Taylor 裸系数及 $\Gamma_D$，或足以算出它的原始因子。任一充分且有证书的表示均可，若输出已包含精确乘积/作用，不额外要求 $K,Z,r_\pi$ 的独立名称。$a,C,C_i,C_3,\mathrm{normUnit},c_0$ 及其逆和非零分离界，对 (7) 可留在证明层；全称相容性、非零性与 Good 证书也可为非执行证明。

若要求 $c_0$ 自身的名称或 $\Theta$ 之前的行坐标，输出更强。给定全定义圆盘名称 $L(j)$，满足 $|L(j)-\lambda|\le2^{-j}$，对 $\epsilon>0$ 加上非零证明，可扫描至：

$$
\begin{aligned}
&\max(|\operatorname{Re}L(j)|,|\operatorname{Im}L(j)|)>2\,2^{-j},\\
&\beta=\max(|\operatorname{Re}L(j)|,|\operatorname{Im}L(j)|)-2^{-j}>0,\\
&e=2^{-s}\le\min\!\left(\frac\beta2,
              \frac{\epsilon\beta^2}{4d_0}\right),\qquad
\left|\frac{d_0}{L(s)}-\frac{d_0}{\lambda}\right|
 \le\frac{2d_0e}{\beta^2}.
\end{aligned}
$$

每个满足 $2^{-j}<|\lambda|/8$ 的 $j$ 都通过，$\beta$ 是 $|\lambda|$ 的认证下界。随后将 $d_0/L(s)$ 再舍入至误差 $\epsilon/2$，总误差不超过 $\epsilon$。扫描只用有理比较，不用精确实零测试或预置目标分离界；工作量依赖首个成功 $j$ 及叶名称成本，非零性本身不给统一期限。

要生产 $\lambda$ 名称，仍须 [DoubleLiftValue 的稠密像/闭像论证][src-double]所给原参数化终端系数、原约化真空常数，以及第二节有序源积分的有效数据。对于无限质量商，子误差要由可积权控制：若误差不超过 $E_{j+1}w_j$ 且 $\int w_j\le M_j$，则传播误差至多 $M_jE_{j+1}+\eta_j$。绝对尾、模数、权和计算界必须来自原始程序；一致逐点误差本身不够。本节没有提供该标量名称或另造标量引擎。复合路线免去这些标量名称义务，B–E 等实际原始输入仍须满足。

## I.1.1.8 有限后处理、联合误差与资源 {#sec-ou-cp-resources}

假设 A–E 已有满足全称证书和总资源界的实例。使用二进制整数/有理编码；精确有限特征可用带隔离和源证书的分圆表达式及其全定义近似程序。对每份有限输入表和每个有理 $\epsilon>0$（或精度整数要求 $\epsilon=2^{-p}$），输出是在声明嵌入处普通复坐标范数下的值包络，不是代数整性或秩的精确判定。

先产生认证截集、成对列表和重数，再用有限乘积/和展开 (6)–(7)，允许重复项。若 $c_j^{\rm cut}=|T_j|$，$s_i$ 控制第 $i$ 对含 name/moved-vacuum 展开的全部列表长度，则聚合前充分界为：

$$
S_\theta\le
 \left(\prod_{j<m}c_j^{\rm cut}\right)
 \left(\prod_{i<p}s_i\right)L_N .
\tag{17}
$$

每项、重数除法、有限特征运算、$d_0$ 乘法及序列化都计费。二进制幂可构造 $d_0$；物化它需要 $1+\lfloor\log_2d_0\rfloor=O(m\log_2(b_{\rm cut}+1))$ 位，不能只算指数编码长度。

对每个 $\theta,g,\phi,h$，在 (11) 的全部 $|E_0|$ 个点执行 (12)。每个类元组和数据的逐级矩阵向量运算为常数倍 $\sum_{j<m}w_jw_{j+1}$，分支矩阵另需 $w_mw_Y$ 次标量运算。因此，有限查询/行标签数为 $N_{\rm req}$ 时，原始生成与求值之外的充分算术数为：

$$
O\!\left(
 N_{\rm req}|E_0|S_{\max}C_{\rm prod}
 \left(1+m+\sum_{j<m}w_jw_{j+1}+w_mw_Y\right)\right),
\quad
C_{\rm prod}=\prod_{j<m}c_j,\quad w_j=|\mathrm{WeylIndex}(X_j,\kappa)|.
\tag{18}
$$

扭曲支撑不同时用各自显式计数之和。另加群/点构造、精确系数程序、每个 Schur 多项式的构造和全部原始 Taylor 名称调用。展开列表时，简洁权或剩余描述的读入长度不是全部输出成本。

联合精度安排同时覆盖系数、相位、Taylor、柱、尺度和投影误差，也覆盖抵消。为每个输出坐标构造有限加乘表达式。代数分支倒数须先由精确隔离嵌入产生非零下界；在 $e\le\mathrm{lower}/2$ 时，以 $2e/\mathrm{lower}^2$ 支付其名称误差。无 $\lambda$ 倒数。幂用重复或二进制乘法，完整传播精度。

为取界，可符号展开剩余加乘语法而不测试解析系数为零。叶有项数/次数 $(N,d)=(1,1)$；加法相加项数并取最大次数，乘法相乘项数并相加次数。符号作为标量叶。由 A–E 提前给有理 $U\ge1$，控制每个精确叶的模；有理 $q$、$|G|$、分支项和 $e_s$ 都包含其中。分解表示中的 $K,Z$ 与代数幂为取界而展开；原带尺度喷射表示的对应界和误差已在 E 内。$d=0$ 时精确计算常数，否则以 $\max(1,d),\max(1,N)$ 取界。

当每个叶误差 $\eta\le1$，对乘积逐因子望远镜展开，每个精确或近似中间因子模长不超过 $U+1$，单项误差至多 $d(U+1)^{d-1}\eta$。因此：

$$
C_{\rm coord}=Nd(U+1)^{d-1},\qquad
|\mathrm{error}_{\rm coord}|\le C_{\rm coord}\eta,\qquad
\eta\le\min\!\left(1,\frac{\epsilon}
 {4\max(1,D_{\rm out})C}\right),\quad
C=\max_{\rm coord}(1,C_{\rm coord}).
\tag{19}
$$

其中 $D_{\rm out}$ 是输出标量坐标数。用整数比较选满足此有理不等式的最小二进制查询精度；对返回中心作精确有理运算，再以总 $\ell^1$ 误差不超过 $\epsilon/2$ 舍入，得到总误差不超过 $\epsilon$。欧氏坐标误差更小。请求 Weyl/等级范数时须乘已生产的实际范数比较界。普通复精度不控制任意不连续复自同构或 $p$ 进嵌入，消费者仍需精确符号全称证据。

固定有限计算图包含全部调用。令 $Q_{\rm rat}$ 为展开后的**全部**整数/有理原语数，含循环计数器、幂/精度选择、比较、移位、舍入、序列化及 (6)–(12) 算术。由 (17)–(18)、有限 Schur 表达式大小与实际输入/输出位界，用有限加乘生成此计数。令 $w_0$ 覆盖所有初始、排定及返回有理数位界，包含移位长度。把原语展开到操作数长度满足 $w\mapsto4w+16$，归纳给出下列保守的朴素算术界：

$$
\begin{aligned}
W&=16^{Q_{\rm rat}+1}(100w_0+16),\\
\mathrm{Work}\le{}&
 \mathrm{Setup}+\mathrm{Validation}+\mathrm{Delivery}
 +\sum_{\rm calls}T_{\rm call}
 +10^6(Q_{\rm rat}+1)(W+1)^3,\\
\mathrm{Space}\le{}&
 \mathrm{Resident}(\mathrm{code,evidence,input,output})
 +\sum_{\rm calls}S_{\rm call}
 +10^6(Q_{\rm rat}+1)(W+1)^2 .
\end{aligned}
\tag{20}
$$

$T_{\rm call},S_{\rm call}$ 是供应程序的全部工作量/工作空间，不只是返回串长；可按排定参数/精度长度取最大界。顺序执行可把互斥程序空间之和改为最大值，(20) 不用此优化也成立。流式类遍历还需计数器、当前矩阵/向量和累加器；存全部矩阵则付全表空间。粗界 $W$ 不必物化，但实际使用的安排整数构造都计费。

串行期限为设置/验证/交付，加全部供应延迟和声明机器模型下由 Work 控制的算术时间。每个供应程序须在界内返回值/证书或声明失败；A–E 成立时，全部有效编码查询都正确终止。具体程序失败时，按其界返回失败并停止包络/对应声明，没有替换抽样或隐藏重试。包装器不推断任意程序或证明的可靠性，也不声称能检测每个静默统计/证书错误。

算术后处理本身不花源副本或物理样本。以上是有限循环的条件性上界，不是实测秒数、简洁输入长度下的多项式复杂度、可行性、加速或 Pareto 优越性。$D$ 增长时类数、支撑、权、$d_0$、导数阶、尺度模长和代数逆分离界均可能增长；没有统一的 $h\to0$、无界高度、无限查询族或全律有限证书。对给定标签的有限求值也不取得 (14) 的族。

## I.1.1.9 同一算术目标与原生观测边界 {#sec-ou-cp-native}

复合对应不从原生读数构造 $D$，也不替代算术余项的有效测试构造。[primeError 的定义和有限和恒等式][src-prime]与 [remainder_eq][src-short]要求使用**同一配置**的参数：

$$
\begin{aligned}
A&=D.a,\quad M=P.N_0,\quad d=P.d,\quad
 t=\#\mathrm{thick},\quad u=\#\mathrm{tops},\\
x&=\exp(\mathrm{logX}),\quad y=\exp(\mathrm{logX1}),\quad
 \ell=\mathrm{chowlaSelbergConst}(d),\quad g_z(n)=(1/n-1/z)_+,\\
Q_{xy}&=\sum_{n=2}^{A}\Lambda(n)(1-\chi_K(d,n))
 \left\{t\,\mathbf1_{n\equiv1\pmod M}(g_x(n)-g_y(n))+u g_y(n)\right\},\\
\mathrm{remainder}
 &=A\left\{Q_{xy}-\frac{t(\log x-\log y)}{\varphi(M)}
                   -u\log y+u(1+\ell)\right\}.
\end{aligned}
\tag{21}
$$

许可 Data 同时保证 $0<x,y\le A$。这里 $t,u$ 与秩中的 $t_D$ 无关。$\Lambda$ 只出现一次，包括所有素数幂及实际 Legendre 权。只消去同一模数 $M$ 的对数导数常数之差，模数一的常数是 $-1-\ell$。primeError、remainder 或所求符号都不是输入。

族估计 (13)–(16) 的高度指数和精确高度基底要区分：

$$
\begin{aligned}
\mathrm{budget}&=fA(\mathrm{logB})^3,\\
E_{\rm top}&=u\{m(\mathrm{jetSize}(A)-\mathrm{mainAsk})-A\log N\},\\
U_D&=\mathrm{mainHeight}-m\,\mathrm{remainder}+\mathrm{budget},\\
\mathrm{heightPerRow}
 &=\mathrm{mainHeight}-m\,\mathrm{remainder}+E_{\rm top}
  =U_D-\mathrm{budget}+E_{\rm top},\qquad E_{\rm top}\le\mathrm{budget}.
\end{aligned}
\tag{22}
$$

按[原 heightPerRow 定义][src-size]，这是 `heightPerRow_le` 证明中的精确等式，故 $\mathrm{heightPerRow}\le U_D$，并非等于 $U_D$。短族指数用 $\mathrm{logB}\,\mathrm{budget}$，与 $U_D$ 中的 budget 不同。

按[原 bigOmega 定义][src-different]和 [Data.jetSize][src-data]，共享标量校验为：

$$
\begin{aligned}
J_0&=\sum_\tau w(0,\tau),\quad
 F_{\rm fac}=\sum_\tau\log(w(0,\tau)!),\\
c_\Omega&=\log\!\left(\frac{(2\pi/\mathrm{rootDisc}(E))}{g_{\rm Prod}}\right),
\quad Q_{\rm dir}=\sum_\tau\mathrm{primeSum}(\mathrm{nominalWeight}(\tau),\tau),\\
R_0&=\mathrm{remainder}-Au\ell,\qquad k_{\rm rank}=D.k,\\
U_D&=mk_{\rm rank}(F_{\rm fac}-J_0c_\Omega-Q_{\rm dir})
      -mR_0+\mathrm{budget}-m(k_{\rm rank}J_0+Au)\ell,\\
\Delta U_D&=-m(k_{\rm rank}J_0+Au)e
 \quad\text{when the same }\ell\text{ changes by }e .
\end{aligned}
\tag{23}
$$

所有其他 $D$ 字段固定时，$E_{\rm top}-\mathrm{budget}$ 与 $\ell$ 无关。数值精确高度仍需联合求值此修正、$Q_{\rm dir}$、全部离散权/取整/素位及其他尺度，不能由余项区间、有限复合名称与基族存在性共同变出。共享输入误差须在同一实现上按敏感度相加，分别可达的最优值不表示同时可达。本节保留既有有效测试构造的条件性证据层级，不声称生产其程序。

原生侧固定：

$$
q_h=\frac{1-14h^2+2h(i+2j+3k)}{1+14h^2},
\quad h\in\mathbb Q,\quad0<h\le1/100,\qquad T_{A,B}q=Aq\overline B .
$$

$H_{\rm H}=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$ 是 24 个 Hurwitz 单位；字母为标量部分正的八个半单位 $A_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$，$\alpha\in\{-1,1\}^3$。$\alpha,\beta$ 按 $-1<1$ 的字典序编号，地址为 $8\iota(\alpha)+\iota(\beta)$，$\iota(\alpha)=4(\alpha_1+1)/2+2(\alpha_2+1)/2+(\alpha_3+1)/2$。保留全部 64 个有序双侧出现项，完整带符号轨道有 288 个状态、对极商有 144 条射线。只有严格**带符号** $0<\operatorname{Re}(\bar qT_{A,B}q)<1$ 的项合法；只在合法项取原始时间 $\tau=-\log u$。$w=1$，原增益仅改变 P7 指数；非法的零/负重叠权为零，不计算其对数。不能换成绝对值/正部守卫、均匀 64 核或强制词。

观测仍是完整四体 old49 探测器。在普通射线取 $x+b$，$x>0,r=|b|>0$，体注册为 $((1+r-x)/2,(x+r-1)b/(2r))$；标量射线为过去尖点，整片纯虚射影平面为未来尖点。中心是 Hurwitz 的 12 条射线，各取首个非零坐标为正的单位代表，并按其二倍坐标字典序排序。先取绝对内积得分最大的首个中心 $c$，定向使 $\langle c,q'\rangle>0$，再对 $\operatorname{Im}(\bar cq')$ 按 $(1,1,1),(1,1,-1),(1,-1,1),(-1,1,1)$ 顺序取绝对轴得分最大的首项；相对虚向量为零时取第一轴，纯虚射线直接输出 tip。标签为 tip 加中心/轴对，全部四个体坐标参与读数。同一时刻重复曝光合为一个标签，各因子相乘。

这里的原生射线群是 $G_{\rm ray}=(H_{\rm H}\times H_{\rm H})/(\{\pm1\}\times\{\pm1\})$，带符号算子群只商去同时反号；它们不是已经识别为算术群 $D.G$ 的对象。原生小参数 $h$ 也不同于 Data 的权间隙 $D.h=2D.r^8$。

对应几何在 $G_{\rm ray}$ 中给出实际 48 个三射线纤维 $gK$，$K=\{1,k_0,k_0^{-1}\}$、$k_0=[T_{s_0,s_0}]$、$s_0=(1+i+j+k)/2$。其机制是中心在 $Lq_h\bar R$ 处为 $[L\bar R]$，相对轴为 $\operatorname{Ad}_R(1,1,1)$；轴的 Hurwitz 共轭稳定子正是该三元子群。射线作用自由，故同胞停留等价于移动标架增量属于 $K$。八个字母到 $H_{\rm H}/\{\pm1\}$ 单射，字母对中没有单位增量，另两项的唯一代表恰是 63 与 0。因此只有这两个最大合法出现项留在同胞，最短退出在 27、36。该几何论证不向探测器开放地址、标记或移动标架；全部 64 重叠，包括非法项的零权，仍留在固定 $h$ 的停留律中。

$$
U_c=1-\frac{ch^2}{(1+14h^2)^2},\quad
\delta_h=-\log U_{12},\quad d_2=-\log U_{52},\quad
\Delta_h=d_2-\delta_h,\quad c_h=\frac{\log(1/\delta_h)}{\Delta_h},
\quad \kappa_h=\frac{c_h}{\gamma_*},\quad r_\xi=\frac{|\gamma_\xi|}{\gamma_*},
\quad s=c_h r_\xi=\kappa_h|\gamma_\xi| .
$$

$\gamma_*=\min_\xi|\gamma_\xi|>0$ 是实际支持的最小绝对纵坐标；其存在另用紧集零点有限性与零高度排除，不能仅从 RH 推出。[原全体注册][src-native-body]与[原通道约定][src-native-law]分别提供注册和概率语义，具体有限轨道分类保持手工推导层级。

P7 给定同一个已选零点出现项 $\xi$ 和**全部抽取前历史**时，合法项概率正比于 $e^{-s\tau_b}$。逐次条件化给出分量内移动标架增量的乘积律；把有限退出指标按每个整数值分解可证明重启律。混合 $\xi$ 不产生 IID 增量，这里也未增加新的停时或独立性定理。

先验对**整条路径只抽一次**实际带符号非平凡零点除子，保留解析阶数和副本。对已知一般 Cauchy 参数，折叠两种符号恰得：

$$
\begin{aligned}
W(z)&=\frac{a_0}{a_0^2+(u_0-z)^2}
       +\frac{a_0}{a_0^2+(u_0+z)^2},\qquad a_0>0,\quad u_0\in\mathbb R,\\
Z_{\rm prior}&=\sum_{z>0}\mathrm{multiplicity}(z)W(z),\\
\mu\{z/\gamma_*\}&=\frac{\mathrm{multiplicity}(z)W(z)}{Z_{\rm prior}} .
\end{aligned}
\tag{24}
$$

$Z_{\rm prior}$ 与喷射尺度 $Z$、张量 $Z_\theta$ 不同。指数 $s$、比值 $r$、绝对高度 $z$、计数重数、单条路径、全律和独立整路径制备都是不同对象；没有等符号质量假设或额外 $\pi$ 因子。

在[原待完成边制备][src-native-pending]中，$Q_{h,\xi}$ 是双侧平稳的带地址历元律，$\sigma_a$ 平移原始时钟原点，$\rho_\xi=a_0/[Z_{\rm prior}(a_0^2+(u_0-\gamma_\xi)^2)]$ 是保留副本的带符号出现项权：

$$
m_{h,\xi}=\mathbb E_{Q_{h,\xi}}\tau_0,\qquad
P_{h,\xi}(F)=\frac1{m_{h,\xi}}\,
 \mathbb E_{Q_{h,\xi}}\int_0^{\tau_0}F(\sigma_a\omega)\,da,\qquad
P_h=\sum_\xi\rho_\xi P_{h,\xi}.
$$

P8 是双侧全历史中**每个分量用自己的均值**归一化的平稳悬挂，保留长度偏置的待完成边。在分量内把占据积分按退出重组，得到完整可见停留及实际平稳年龄/剩余时间：

$$
\begin{aligned}
p(s)&=\frac{2}{2+\sum_{\text{legal exits}}
                       e^{-s(\tau_e-\delta_h)}},\quad q(s)=1-p(s),\\
v_e(s)&=\frac{e^{-s(\tau_e-d_2)}}
                  {\sum_{\text{legal exits}}e^{-s(\tau_e-d_2)}},\\
S&=N\delta_h+E_{\mathrm{exit}},\quad
 \Pr(N=n\mid s)=q(s)p(s)^n,\quad E_{\mathrm{exit}}\sim v_e(s),\\
\Pr(R_{\mathrm{vis}}>z\mid s)&=\frac{\mathbb E(S-z)_+}{\mathbb ES},\\
\Pr(\mathrm{age}>x,\mathrm{residual}>y\mid s)
 &=\frac{\mathbb E(S-x-y)_+}{\mathbb ES}.
\end{aligned}
\qquad\text{(25)}
$$

这里的几何次数 $N$ 与算术等级 $N$ 无关；几何变量 $N$ 与该分量的退出时长独立；式 (25) 中 $n\in\mathbb N$ 且 $x,y,z\ge0$；目的地不因此 IID。完整退出指令耗时必须支付，半开区间接缝保留；首个剩余时间不能换成新鲜完整停留。悬挂不能改为平均核悬挂或全局均值长度偏置。

绝对标定使用 Bellotti–Wong 的 [arXiv:2412.15470v2，Theorem 1.1][src-count] 的**含端点两项**计数输入：

$$
F(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right),\qquad
|N(T)-F(T)|\le0.11200\log T+0.12567\log\log T+3.77417
\quad(T\ge e).
$$

$N(T)$ 按解析重数计 $0<\gamma\le T$，另需低高度排除及精确 Cauchy 修正。这些是所用文献/源条件，不在这里重新证明。仅领先增长只能辨认归一化的一个乘积，不能替代两项标定；全律唯一性也不是有限认证。未知 Cauchy 参数的变体没有在这里得到认证。

Levent Alpöge 的经典 RH 定理由模块 D5.S3.Zeros.GRH 中的全局 [riemannHypothesis : RiemannHypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供。此处只用它把支持中的实际非平凡 $\zeta$ 零点放在 $\operatorname{Re}\rho=1/2$，使 $\mathrm{gammaOf}(\rho)=(\rho-1/2)/i$ 为实纵坐标。前面公共因子/张量/复合推导不使用 RH。共轭与阶数匹配、计数、低间隙、二次端点常数仍需各自证据；非主 Dirichlet 特征在 $s=1$ 的非零性不是经典 RH 的推论。

调用原生有效测试时，保留两个标定批次与一个新鲜最终批次：给定完整标定/扰动记录，制备须具有原整路径乘积律，或支付与此律的实验整体耦合。每次调用提前计入副本、全网格、原始时域、曝光、源设置/制备、非扰动四体读取、时钟原点/率/阈值精度、吞吐或缓存、代码/证据/名称程序工作空间/输出/交付、删失/等待/中止与失败预留。批次总量分别为 $\sum_iN_i$ 副本、$\sum_iN_i(H_i+e_i)$ 原始时间和 $\sum_iN_iQ_i$ 曝光。保留罕见事件 $C_0^{-1}$、逆斜率 $\lambda_D^{-1}$、$3^J$ 单项式转换、系数平方样本数、逆先验权、收缩测试瓣与解析尾成本。不能在成功条件下才应用浓缩，不能重抽、用成功路径作分母、截断源、换全局均值、刷新 $\xi$ 或免费耦合。本节实际取得的此类观测数为零。

带符号时钟同样保持原样：词 $(0)$ 与 $(63,63)$ 到同一带符号端点，分别耗 $\delta_h$ 与 $2\delta_h$；返回一段耗 $\delta_h$，完整逆返耗 $2\delta_h$，共同时间顺序词 $(0,63,63,63)$ 耗 $4\delta_h$。27/36 比较用 $d_2$，混合停留 $\delta_h+d_2$ 不是完整返回。端点相等不推出未重标度的一步/两步时钟相等。

Omega 的 `triad_left_absorption` 结论是 RayEquiv；PythSpinor 要求正半径并保留带符号交叉乘等价，spin_affine/quadratic_kernel 给 IntRatio.Equivalent，平方不能保留守卫符号，RatVec3 保留正分母关系。QuaternionFractran.Step 是右乘并除以非零标量；PhaseGate 辅助转换保持私有，公开选择要求原非递增且包含所选指标的列表，保留素数标志、工作范数互素、列表内每个旋子的范数互素，以及归一化相位版本的分母互素/范数平方条件和 Mathlib 后端边界。它们不提供原始代表相等、对全部旋转的满射、忠实行作用、原生算术形式传感器或物理时钟相等。等距映射保持输入范数误差；这里的放大来源是尺度模长乘积、有限和大小、多项式次数、代数逆分离界、算子范数以及较强标量输出时的 $\beta^{-2}$。线性性本身不推出误差放大。

## I.1.1.10 适用判据与未完成的对应 {#sec-ou-cp-limits}

所得条件性结论是：每个固定许可 $D$ 的每组完整相容见证都给出非零 $\lambda$ 和 $c_0$，满足原 $\mathrm{SS}_D(c_0)$；若 A–E 有全称证书、总定义性和资源界，有限分子展开与电路会在所请求有限精度及已计费期限内返回 (11) 的同一提升复合，含 (8)–(10) 的全部绝对尺度。若同一独立族还满足 (14)–(15)，实际消费者给出 (16)。这没有给出 A–E 实例、族取得或物理实验。

适用性可按具体失败条件检验：

- 在全部相容规格、非零行行列式和填充假设下 $\lambda=0$ 会与第二节矛盾；Data 之外的退化空间不构成此检验。
- $a,C$ 或成对公共常数若依赖后来的扭曲、柱或查询，便破坏一个 $c$ 的量词；改变 CM、标架、测度要证明源对应。
- 漏掉 $d_0$，重数为零/无穷或没有幂整除证书，或丢失支撑、integralAway、每个共轭大小，均破坏原清分母证书。
- 联合不变性或 chain_at_N 任一失败，即使有限数值正确，也不能接原局部/指标估计。
- 漏级、用源秩 boxes、在对中重复真空、漏掉 $r_\pi$ 或改分支符号，都改变绝对尺度。
- 非自由等级、不完整类表、改 Haar 体积或逐条非不变链积分，均不能给 (12)；把 $sg$ 换 $gs$ 或改变右平移则破坏 (11)。
- 相位、$B_\mu$、归一化、行、高度或余项答案不能伪装成原始输入；没有全称公共因子/Good 证明的有限列表也不能校准复合。
- 柱/复合数组若没有同一独立近满秩族、全素数/素位/互素扭曲 IndexLe 和每个 $\sigma$ 的余体积证据，不能实例化 (16)。有限嵌入处的数值秩/Gram 认证也需支付非零子式或奇异值分离界。
- 改原生守卫、先验、分量均值、通道、时钟，增加重置或传感器，或只用领先项标定，都不能实例化原有效测试路线；有限窗口不许可极限或全律结论。

实际缺口落在原始生产与对应上：算术/CM 构造需要公共成对选择器、全称完整截集、类、标签/投影系数、原 theta/尺度程序及正确性/资源证据；行的取得需要实际标签、有理 $q$、同一独立族和精确局部/共轭证书；仪器和源需要原律、old49、原始钟及制备/耦合条件。原生 $h$ 到同一 $D$/行/读出/源/时钟的对应和物理实现仍未完成。新的形式化仍待精确范围的编译、准入、公理与独立核验，物理条件未获实证认证。

本节没有证明缺失程序不可计算，也不从所引源码未导出程序推断全局不可能性；没有旧通道的实际同读数/异目标实例，就不声称 old49 不可能。首拍正交切面与素数整除消去求和的其他模型需要其本来有限性、模型、读出和时钟条件，不能在此免费借入。几何/射影等价、代数/域嵌入、表示/行作用、路径/时间输运、测度读出、可计算性/取得/认证和物理断言仍分属不同问题。由此可继续走向 [I.2 的自守谱与范数下降](appendix-b-hecke-frontier.md)，同时保留完整统一目标所需的其余桥梁。

## I.1.1.11 来源与证据范围 {#sec-ou-cp-sources}

seesaw、有限组合与自守行的原始形式化证明来自 Levent Alpöge 的紧凑证明工程；[源仓库固定版本](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src)按 Apache 2.0 提供。上述各链接指向 trureturing 适配源码的具体版本与所用声明；参数对应与组合步骤按本节明示条件手工推导，不把源码的单独定理等级转给未编译的组合。

有限类求和只消费 Kernel.lift 的类积分归一化、全张量联合不变性和实际自由等级结果；没有重新认证所有导入的 classIntegral、vacElem、jetSeries、Schur 与特征实现闭包。成对常数与终端系数的存在证明也没有升级为程序。经典 RH 的已证声明只承担第九节指出的临界线推论。计数估计、低高度排除、端点解析常数以及原生源/观测/时钟条件保持各自文献、手工或模型证据层级。

数学等式与条件性构造是本节的成果；原始程序、全称证书和实际测量的生产仍按前述接口承担。它们没有被删去，也没有因本节给出有限电路而自动满足。

[src-data]: https://github.com/the-omega-institute/trureturing/blob/17a104903ac97cf7b98b0d46f0af2f0516ce851f/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean
[src-index]: https://github.com/the-omega-institute/trureturing/blob/8f7a9a647d3f5fdc4f5152480fd16b517888d944/D5/S3/Zeros/GRH/New/Seesaw/IndexTypes.lean
[src-coeff]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/LatticeAndTorsionDefs.lean
[src-good-def]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Columns/ChainValuation.lean
[src-seesaw]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Seesaw/SeesawTheorem.lean
[src-comb]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/AdmissibleComb.lean
[src-unfold]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/UnfoldingStages.lean
[src-degree]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Filling/DegreeBounds.lean
[src-gradings]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/GradingsOfY.lean
[src-volume]: https://github.com/the-omega-institute/trureturing/blob/8f7a9a647d3f5fdc4f5152480fd16b517888d944/D5/S3/Zeros/GRH/New/Rows/RowVolume.lean
[src-filling]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Filling/FillingTheorem.lean
[src-integral]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/IntegralAsCosetSum.lean
[src-good]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/GoodDatumExists.lean
[src-names]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/NamesAtSplitLevel.lean
[src-vacuum]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Curve/IntegralVacuum.lean
[src-branching]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/Lib/Weil/CompactLift/BranchingPeriod.lean
[src-generator]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Curve/ConjugateGenerator.lean
[src-bessel]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/BesselGeneric.lean
[src-monomial]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Rows/MonomialCoefficientVector.lean
[src-short]: https://github.com/the-omega-institute/trureturing/blob/17a104903ac97cf7b98b0d46f0af2f0516ce851f/D5/S3/Zeros/GRH/New/Endgame/ShortAndEnough.lean
[src-local]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Columns/LocalStatement.lean
[src-long]: https://github.com/the-omega-institute/trureturing/blob/8f7a9a647d3f5fdc4f5152480fd16b517888d944/D5/S3/Zeros/GRH/New/Endgame/LongForms.lean
[src-eval]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/AdmissibleEvaluation.lean
[src-edge]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/EdgePair.lean
[src-orbit]: https://github.com/the-omega-institute/trureturing/blob/62c0cae1eab042b8f698ec6b90dea257b1113f29/D5/S3/Zeros/GRH/New/Seesaw/EqualLinesOrbit.lean
[src-classes]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/ClassReps.lean
[src-double]: https://github.com/the-omega-institute/trureturing/blob/c98ecc3893892242a71fb5b92c30f760d40d5133/D5/S3/Zeros/GRH/New/Seesaw/DoubleLiftValue.lean
[src-prime]: https://github.com/the-omega-institute/trureturing/blob/17a104903ac97cf7b98b0d46f0af2f0516ce851f/D5/S3/Zeros/GRH/New/Endgame/PrimeError.lean
[src-different]: https://github.com/the-omega-institute/trureturing/blob/21bddd6c853ad9cfaa61ce6b4b30ec680ceeed09/D5/S3/Zeros/GRH/New/Data/Different.lean
[src-column]: https://github.com/the-omega-institute/trureturing/blob/2e5ff168663caeb2ad6d84ce3c61f9e108ad71d6/D5/S3/Zeros/GRH/New/Columns/ColumnDefs.lean
[src-size]: https://github.com/the-omega-institute/trureturing/blob/21bddd6c853ad9cfaa61ce6b4b30ec680ceeed09/D5/S3/Zeros/GRH/New/Columns/SizeEstimates.lean
[src-count]: https://arxiv.org/abs/2412.15470v2
[src-native-body]: https://github.com/the-omega-institute/trureturing-books/blob/7542ceedb66eb2dc19cbd5222d92442b1179017e/books/omega-unification/en/appendix-a-actual-body-transport.md#ou-revolved-projective-reflection
[src-native-law]: https://github.com/the-omega-institute/trureturing-books/blob/7542ceedb66eb2dc19cbd5222d92442b1179017e/books/omega-unification/en/appendix-h-randomized-hopf-readout.md#ou-native-finite-channel-contract
[src-native-pending]: https://github.com/the-omega-institute/trureturing-books/blob/7542ceedb66eb2dc19cbd5222d92442b1179017e/books/omega-unification/en/appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-preparation
