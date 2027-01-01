# 有限原生源与共同度量自由 Schwinger 极限 {#sec-ou-apph-native-finite-source-schwinger}

原始有限源律能否在同时移去格距并令物理体积趋于无穷时，达到共同度量自由 Schwinger 泛函？本节对具有任意共同非平凡自旋特征标的立方商证明这一结论，从而把 [Fourier 端点定理](appendix-h-native-free-schwinger.md#sec-ou-apph-native-free-schwinger)与实际有限源连接起来。采样估计利用三个极点的有理位置和自旋的半整数平移，不要求边长能被五整除，也不增加收敛速率条件。

## 1. 陈述、精确数据与测试约定

令 $J=\mathbf1\mathbf1^t$ 作用于 $\mathbb R^4$，并置

$$
 A=I-\frac{1-1/\sqrt5}{4}J,\qquad B=A^{-1}=A(I+J),\qquad
 d=\det A=1/\sqrt5 .
 \tag{1}
$$

于是 $A^2=g=I-J/5$，$B^2=g^{-1}=I+J$。用通常的 Pauli 矩阵 $X,Y,Z$，严格取

$$
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 =(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\qquad
 \chi=\gamma_1\gamma_2\gamma_3\gamma_4=\operatorname{diag}(-1,1,1,-1),
 \quad Q=(1+\chi)/2,\quad S=1-Q .
 \tag{2}
$$

记 $\gamma(w)=\sum_i\gamma_iw_i$，$v_i=\gamma(Ae_i)$（$i\le4$），以及 $v_5=-\sum_{i\le4}v_i$。保留

$$
 E=D_5^*\oplus\Lambda^2D_5\oplus\mathbf1,\qquad
 D_5=\mathbb C^3\oplus\mathbb C^2,\qquad \dim E=16.
 \tag{3}
$$

在恒等链下，符号在 $E$ 上为恒等算子。外代数坐标、系数提取及行列式楔积使用原始物种次序
$(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)$，维数为 $(6,3,3,2,1,1)$，取有序坐标基及其诱导的楔基，并按字典序排列格点。式 (3) 的直和写法不替换此次序。

对 $N\in\mathbb N_{>0}$，取 $\Gamma_N=\mathbb Z^4/N\mathbb Z^4$ 及共同特征标

$$
 \eta_N(Nm)=\prod_{i=1}^4\sigma_i^{m_i},\qquad
 \sigma_i\in\{1,-1\},\qquad (\sigma_1,\ldots,\sigma_4)\ne(1,1,1,1).
 \tag{4}
$$

四个坐标平移包含所有特征标接缝，且 $T_5=(T_1T_2T_3T_4)^*$。不改动的有序五步数据为

$$
 H=\frac{61}{40}\chi+\sum_{j=1}^5
 \left(\frac{\chi(v_j-I)}2T_j+\mathrm{h.c.}\right),\quad
 \varepsilon=\operatorname{sign}H,\quad P=(1+\varepsilon)/2,\quad
 D=1+\chi\varepsilon,\quad D_L=q^*Dp=2q^*p .
 \tag{5}
$$

这里 $p,q$ 分别为 $P,Q$ 的正交归一标架。实际场为 $\psi=pc,\ \bar\psi=\bar c q^*$，行列式线为
$L_{\Gamma,\eta}=\det Q\otimes(\det P)^*$，约定 $\det0=\mathbb C$。

置

$$
 t_0=0,\quad t_\pm=\pm2\pi/5,\quad \theta_r=t_r\mathbf1,\quad
 c_r=\cos t_r,\quad \mu_r=5c_r-61/40,\quad R_r=\mu_r/c_r>0 .
 \tag{6}
$$

特别地，$c_0=1,\mu_0=139/40$，而
$c_\pm=(\sqrt5-1)/4,\ \mu_\pm=(50\sqrt5-111)/40>0$。
每个味都使用同一位置与体积元：

$$
 x_a(n)=aAn,\qquad v_a=da^4,\qquad \lambda_r=(dR_r)^{-1/2}.
 \tag{7}
$$

将有限列场延拓到全部格点，令 $\psi(n+Nm)=\eta_N(Nm)\psi(n)$；行场则满足
$\bar\psi(n+Nm)=\eta_N(Nm)^{-1}\bar\psi(n)$。
对 Schwartz 行、列剖面，插入严格采用原始公式

$$
 \Psi^N_{r,a}(f)=\lambda_ra^{-3/2}v_a
 \sum_{n\in\mathbb Z^4}e^{-i\theta_r\cdot n}f(aAn)\psi(n),\quad
 \overline\Psi^N_{r,a}(h)=\lambda_ra^{-3/2}v_a
 \sum_{n\in\mathbb Z^4}e^{i\theta_r\cdot n}\bar\psi(n)h(aAn).
 \tag{8}
$$

它们是有限外代数中收敛的线性组合。具体地，取代表元 $n\in\{0,\ldots,N-1\}^4$ 后，两种系数分别为载波 $e^{-i\theta_r\cdot n}$、$e^{i\theta_r\cdot n}$ 乘以下列相应的和：

$$
 \sum_m \eta_N(Nm)e^{-i\theta_r\cdot Nm} f(aA(n+Nm)),\qquad
 \sum_m \eta_N(Nm)^{-1}e^{i\theta_r\cdot Nm} h(aA(n+Nm)).
 \tag{9}
$$

因此调制本身不必是商上的特征标。式 (9) 与代表元处的载波一起指定周期化，载波只计入一次，不隐含整除条件。以下将 (9) 的第一个和记为 $({\cal P}^{\,r}f)(n)$，第二个和记为 $({\cal P}^{\,r}h)(n)$；这两个记号均不包含代表元载波。

次数为 $k$ 的联合插入定义如下。按顺序固定 $k$ 个场的类型（列或行）、味 $r_i$、环境空间自旋指标和内部指标。
对标量联合测试 $\Phi\in\mathcal S((\mathbb R^4)^k)$，将 (8) 中的剖面乘积替换为
$\Phi(aAn_1,\ldots,aAn_k)$，乘上相应的 $k$ 个载波及
$(\prod_i\lambda_{r_i})a^{-3k/2}v_a^k$，对全部 $n_i\in\mathbb Z^4$ 求和，并保持场的固定次序。
这定义了与特征标相容的联合周期化，即使 $\Phi$ 不是乘积也成立。一般的自旋／内部张量测试是这些分量插入的有限和。

::: {.theorem #thm-ou-apph-native-finite-source-schwinger title="有限原生源与共同度量自由 Schwinger 极限" status="written-proof" proof="pf-ou-apph-native-finite-source-schwinger" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4678"}

对每个序列

$$
 a_j>0,\quad N_j\in\mathbb N_{>0},\qquad
 a_j\longrightarrow0,\qquad a_jN_j\longrightarrow\infty,
 \tag{10}
$$

以及每个可随 $j$ 变化的特征标序列 (4)，精确有限真空对每个 $j$ 都非零。
采用下文未归一化源律 (11) 时，归一化泛函
$I_{N_j,\eta_j}(T)/I_{N_j,\eta_j}(1)$ 在上述每个固定次数联合插入上，收敛到协方差为

$$
 \omega_0(\Psi_r(x)\overline\Psi_s(y))
 =\delta_{rs}\left[
 S\int\frac{d^4p}{(2\pi)^4}e^{ip\cdot(x-y)}
 \frac{-i\gamma(p)}{|p|^2}Q\right]\otimes I_E.
 \tag{T}
$$

的归一化 Gaussian 泛函。同类收缩为零，反序收缩带有费米子负号，全部矩保留原始 Wick 符号。
对每个次数，存在由有限多个联合 Schwartz 半范数给出的界，在每个满足 $a\le1,\ aN\ge2\pi$ 的尾部上一致成立。
因而收敛包括完备 Schwartz 张量测试空间、全部内部收缩、三个味及两类场。每个 $Q$ 列的极限联合矩为零；$Q^*$ 之外的行严格为零。

极限恰为下文来源 [F] 的自由端点，沿用同一个单纯形度量，并在完整极限多项式代数上具有反射正性。
本定理不声称有限格距反射正性，也不完成 Q1–Q4。

:::

::: {.proof #pf-ou-apph-native-finite-source-schwinger}

第 2–6 节从精确有限源律证明整个 Gaussian 泛函的收敛；第 7 节核对其与来源 [F] 的反射正性定理之间的全部依赖及边界条件。

## 2. 有限源律、定向及奇异边界

这里使用的有限源约定来自 [F, §2, (11)–(18)]，该处显式重述了原始 H.4 源律。下面给出所需代数及边界情形。
动量集合为

$$
 {\cal K}_{\Gamma,\eta}=\{\theta\bmod2\pi\mathbb Z^4:
 e^{i\theta\cdot\lambda}=\eta(\lambda)\text{ for every }\lambda\in\Lambda\},
 \quad \Gamma=\mathbb Z^4/\Lambda.
$$

其基数为 $|\Gamma|$，酉 Fourier 归一化为 $|\Gamma|^{-1/2}$。
对立方商 (4)，当 $\sigma_i=1$ 时令 $\alpha_i=0$，当 $\sigma_i=-1$ 时令 $\alpha_i=1/2$。
于是 ${\cal K}_{N,\eta}=(2\pi/N)(\mathbb Z^4+\alpha)\bmod2\pi$。

在恒等链下置

$$
 \theta_5=-\sum_{i\le4}\theta_i\bmod2\pi,\quad
 b=61/40-\sum_{j=1}^5\cos\theta_j,\quad
 F=A((\sin\theta_i)_{i\le4}-\sin\theta_5\mathbf1),\quad
 \rho=(b^2+|F|^2)^{1/2}.
$$

展开 (5) 得到 $H(\theta)=\chi(b+i\gamma(F))$、$H(\theta)^2=\rho^2I$ 及 $\operatorname{Tr}H(\theta)=0$。
完整的零点检验如下。若 $F=0$，五个正弦全部相等。为共同正弦选取代表 $w\in[-\pi/2,\pi/2]$，设 $k$ 个角为 $\pi-w$，其余为 $w$。
角乘积约束及余弦和分别为 $(5-2k)w+k\pi=0\bmod2\pi$ 及 $(5-2k)\cos w$。
当 $k\ge2$ 时，后者至多为 $1$；当 $k=1$ 时，$w=\pm\pi/3$，后者为 $3/2$。
当 $k=0$ 时，只有 $w=0,\pm2\pi/5$，其和为 $5$ 及 $5(\sqrt5-1)/4>61/40$。
端点 $w=\pm\pi/2$ 不满足角约束。因此 $b,F$ 不会同时为零，$\rho$ 在环面上有正的最小值，每个动量都有两个正和两个负自旋特征值。
于是 $n=\dim P=\dim Q=32|\Gamma|$。

令 $s_{\Gamma,\eta}$ 为实际线中预定的单位元，并令
$e_F=(\bigwedge q)\otimes(\bigwedge p)^\vee$，源律为

$$
 I_{\Gamma,\eta}(T)=\frac{e_F}{s_{\Gamma,\eta}}
 [c_1\cdots c_n\bar c_1\cdots\bar c_n]\,
 e^{-\bar cD_Lc}T(pc,\bar c q^*).
 \tag{11}
$$

它定义每个多项式插入。若 $\xi=(c_1,\ldots,c_n,\bar c_1,\ldots,\bar c_n)$，将独立奇源 $s_i$ 放在左侧，则 $s_I^\uparrow$ 的系数为

$$
 \frac{e_F}{s_{\Gamma,\eta}}
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\xi_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{12}
$$

确实，展开 $\prod_i(1+s_i\xi_i)$，把源移到左侧，再将递增补集列表与选中列表拼接。这两步恰给出 (12) 中的两个符号，没有舍弃任何独立源。

当 $D_L$ 可逆时，

$$
 I_{\Gamma,\eta}(1)=\frac{e_F}{s_{\Gamma,\eta}}
 (-1)^{n(n-1)/2}\det D_L,\qquad
 \frac{I_{\Gamma,\eta}(e^{uc+\bar c v})}{I_{\Gamma,\eta}(1)}
 =e^{uD_L^{-1}v}.
 \tag{13}
$$

因 $n=32|\Gamma|$，提取符号为 $+1$。单对变量提取出的多项式为 $D+uv$；逐对展开或行列式余子式展开证明 (13)。
环境空间中的代入为 $u\mapsto up,\ v\mapsto q^*v$。
在 $p\mapsto pU,\ q\mapsto qV$ 下，坐标满足
$c_{\rm old}=Uc_{\rm new},\ \bar c_{\rm old}=\bar c_{\rm new}V^*$。
系数提取乘上 $\det U/\det V$，$e_F$ 则乘上其逆。
这证明了所示相对对偶线下的标架无关性，并在两边保留实际物种置换符号。
不假设 $e_F/s_{\Gamma,\eta}$ 为正；它仅在归一化式 (13) 中约去。

Overlap 零点恰为 $F=0,b<0$，即三个 $\theta_r$。
离开它们，$DP=QD=2QP$，实际投影场上的逆为

$$
 C(\theta)=pD_L^{-1}q^*=D^{-1}Q
 =\left(\frac12-\frac{i\gamma(F)}{2(\rho+b)}\right)Q.
 \tag{14}
$$

将所示逆乘以 $D=1+(b+i\gamma(F))/\rho$ 即得此恒等式。
在重零点 $F=0,b>0$，有 $\rho+b=2b>0$，故 (14) 分式中的完整分母为 $2(\rho+b)=4b>0$，且 $C=Q/2$。
此处应使用 (14)。只有在 $F\ne0$ 时，才可使用约分后的表达式

$$
 C=\frac12Q-\frac{i\gamma(F)(\rho-b)}{2|F|^2}Q.
 \tag{15}
$$

特别地，$QC=Q/2$。同类收缩为零，且
$\omega(\bar\psi_\beta(y)\psi_\alpha(x))=-C_{\alpha\beta}(x-y)$。

在采到的轻中心处，$P=S$，每个内部槽有两个零列和两个零行，此时 (11) 中的真空为零。
精确源律仍是 (11)–(12)，不归一化，也不取逆。
在奇异值标架中，其密度为 $\prod_{\ell=1}^{\operatorname{rank}D_L}(1-\tau_\ell\bar c_\ell c_\ell)$，其中 $\tau_\ell>0$。
必须插入每个零列与零行。对正奇异值配对，要么两个变量均被插入，要么由所示密度提供。
提取保留原始排序符号；恰好插入全部零变量的系数之模为 $\prod_\ell\tau_\ell$，空乘积为一。最高源始终存活。
对任意有限商及任意共同复特征标，精确奇异性判据仍为：至少存在一个 $r$，使

$$
 e^{i\theta_r\cdot\lambda}=\eta(\lambda)\quad
 \text{for every }\lambda\in\Lambda
 \tag{16}
$$

这是奇异边界上的未归一化源律断言，不是在该处指定归一化态。

## 3. 自旋排除与一致采样极点估计

对 $r=0,+,-$，分别置 $u_r=0,\frac15\mathbf1,-\frac15\mathbf1$，于是 $\theta_r=2\pi u_r$。
立方商动量相对 $\theta_r$ 的一个提升位移为 $(2\pi/N)(z+\alpha-Nu_r)$。
选择一个满足 $\alpha_i=1/2$ 的坐标。对 $r=0$，它距整数为 $1/2$；对 $r=\pm$，$1/2\mp N/5$ 距整数为 $1/10,3/10,1/2$ 之一。因此

$$
 \operatorname{dist}_{\mathbb T^4}(\theta,\theta_r)\ge\frac{\pi}{5N}
 \quad(\theta\in{\cal K}_{N,\eta}).
 \tag{17}
$$

对每个正整数 $N$，都不会采到轻零点。由 (13)–(14)，在全部所述定义域上，包括小 $N$，真空均非零。
相比之下，周期立方商总会采到 $\theta_0$，且在 $5\mid N$ 时也采到 $\theta_\pm$；其未归一化源律仍如上所述。

来源 [F, §3, (19)–(21)] 的局部计算也可直接核对：

$$
 F(\theta_r+k)=c_rBk+O(|k|^2),\quad
 b(\theta_r+k)=-\mu_r+O(|k|^2),\quad
 C(\theta_r+k)=R_r\frac{-i\gamma(Bk)}{|Bk|^2}Q+O(1).
 \tag{18}
$$

这里 $dF=c_rA(I+J)=c_rB$，$db=0$，且 $\det dF=\sqrt5c_r^4>0$。
取固定、互不相交的小提升邻域 $U_r$，使 $|F(\theta_r+k)|\ge c|k|$。
在 (15) 中，分子误差为 $O(|k|^2)$，二次分母误差为 $O(|k|^3)$，而
$\rho-b=2\mu_r+O(|k|^2)$，因而余项有界。在紧致补集上，(14) 光滑。所以

$$
 \|C(\theta)\|\le K\left(1+\sum_r
 \operatorname{dist}(\theta,\theta_r)^{-1}\right).
 \tag{19}
$$

下面显式给出离散积分事实。对固定可逆实矩阵 $M$ 及满足
$\operatorname{dist}(\beta,\mathbb Z^4)\ge\delta>0$ 的平移，置 $\mathcal G_h=hM(\mathbb Z^4+\beta)$。
对全部这些平移、$0<h\le1$ 及 $0<\epsilon\le1$，一致有

$$
 h^4\sum_{\substack{p\in\mathcal G_h\\ |p|<\epsilon}}|p|^{-1}
 \le C\epsilon^3.
 \tag{20}
$$

每个点都满足 $|p|\ge c_\delta h$；由直径为 $O(h)$ 的互不相交格胞，$|p|\le R$ 内的点数至多为 $C(1+R/h)^4$。
把球按二进环带分解到 $c_\delta h$。外半径为 $R\ge c_\delta h$ 的环带，将点数乘以 $h^4/R$ 后贡献至多为 $CR^3$。
几何级数求和证明 (20)；若球小于最近点距离，则和为空。
对 $R\ge1$ 外的二进环带使用同一计数，得到：当 $b>4$ 时，

$$
 h^4\sum_{\mathcal G_h}|p|^{-1}(1+|p|)^{-b}\le C_b,\qquad
 h^4\sum_{|p|>R}|p|^{-1}(1+|p|)^{-b}\le C_bR^{3-b}.
 \tag{21}
$$

去掉因子 $|p|^{-1}$ 后，整个加权和有界，尾部至多为 $C_bR^{4-b}$。
全部断言都适用于 $M=B$；常数吸收其固定范数、逆范数和行列式。

在原始环面网格上对每个极点应用球计数，并用 (17)，得到

$$
 N^{-4}\sum_{\theta\in{\cal K}_{N,\eta}}\|C(\theta)\|\le K_0
 \quad\text{for every }N\ge1\text{ and every character (4)}.
 \tag{22}
$$

对网格 $2\pi/N\le1$，这由固定极点邻域上的 (20) 加上有界补集得到。
余下有限多个较小的正 $N$ 各只有有限种允许自旋，且都无零点，可吸收到常数中。这是精确估计，不是有限数值检验。

若 $L=aN$，味 $r$ 附近的物理网格属于

$$
 \mathcal G_{L,r}=\frac{2\pi}{L}B(\mathbb Z^4+\beta_{N,r}),\qquad
 \beta_{N,r}=\alpha-Nu_r\bmod\mathbb Z^4.
 \tag{23}
$$

为 $\beta$ 选有界代表元。式 (17) 表明它们距 $\mathbb Z^4$ 至少为 $1/10$。
归一化动量格胞权重为

$$
 w_L=\frac1{dL^4}
 =\frac{\det B}{(2\pi)^4}(2\pi/L)^4.
 \tag{24}
$$

故当 $L\ge2\pi$ 时，(20)–(21) 对 $w_L$ 替换 $h^4$ 后一致成立。
特别地，小球的质量为 $O(\epsilon^3)$，与 $a$ 和 $L$ 的相对速率无关。

这些估计也证明下面所需的奇异 Riemann 求积原理。
对连续紧支撑 $f$，权重为 (24) 的平移格胞求积一致于有界平移，趋于 $\int f(p)d^4p/(2\pi)^4$：
误差由格胞直径 $O(L^{-1})$ 处的连续模乘以有界的扩大支撑体积控制。
对离开原点连续、受 $K|p|^{-1}(1+|p|)^{-b}$ 控制的被积函数，用光滑截断去掉半径 $\epsilon$ 的球和 $|p|>R$ 的区域。
由 (20)–(21) 及其径向积分版本，和与积分中的两类误差均受 $C\epsilon^3+CR^{3-b}$ 控制。
剩余紧致部分的求积收敛。先令 $L\to\infty$，再令 $\epsilon\to0$、$R\to\infty$。
乘积版本由同一论证得到：对 $m$ 个坐标中的小球或尾部事件用并集界，在其余 $m-1$ 个坐标上用 (21)，所移去的质量至多为
$C_m(\epsilon^3+R^{3-b})$。这证明了乘积奇异求积定理，即使每个平移都随序列变化也成立。

## 4. 联合测试的精确 Fourier 映射及其混叠

采用约定

$$
 \widehat\Phi(q_1,\ldots,q_k)=
 \int e^{-i\sum_iq_i\cdot x_i}\Phi(x_1,\ldots,x_k)\,
 d^4x_1\cdots d^4x_k .
$$

每个变量的逆变换测度为 $d^4q_i/(2\pi)^4$。原始坐标中的 Poisson 求和为

$$
 v_a^k\sum_{n_1,\ldots,n_k\in\mathbb Z^4}
 \Phi(aAn_1,\ldots,aAn_k)e^{-i\sum_i\kappa_i\cdot n_i}
 =
 \sum_{\ell_1,\ldots,\ell_k\in\mathbb Z^4}
 \widehat\Phi\left(
 \frac{B(\kappa_1+2\pi\ell_1)}a,\ldots,
 \frac{B(\kappa_k+2\pi\ell_k)}a\right).
 \tag{25}
$$

这里 $A^t=A,\ B^t=B$，行列式 $d^ka^{4k}$ 恰为 $v_a^k$。
一种直接证明是把变换按各 $\kappa_i$ 的 $2\pi$ 周期周期化。
通过换元 $\kappa_i=aAq_i$ 及 Fourier 反演，整数格点元组处的 Fourier 系数为
$v_a^k\Phi(aAn_1,\ldots,aAn_k)$。
由 Schwartz 衰减，倒格级数及其各阶导数级数均绝对收敛。这对相关测试证明了 (25)，不限于乘积。
第 1 节格点和与有限场延拓的绝对收敛，也由维数 $4k$ 下指数大于 $4k$ 的同一 Schwartz 衰减得到。

为给出显式连续性估计，定义

$$
 \mathfrak p_{k,H}(\Phi)=
 \max_{|\delta|\le H}\sup_{x\in\mathbb R^{4k}}
 (1+|x|)^H|\partial^\delta\Phi(x)|.
 \tag{26}
$$

对整数 $K\ge0$ 及 $H\ge\max(kK,4k+1)$，由分部积分及 $(1+|x|)^{-H}$ 的可积性，

$$
 |\widehat\Phi(q)|\le
 C_{k,K,H}\mathfrak p_{k,H}(\Phi)
 \prod_{i=1}^k(1+|q_i|)^{-K}.
 \tag{27}
$$

确实，$\prod_i(1+|q_i|)^K\le C(1+|q|)^{kK}$，后一个权重受次数至多 $kK$ 的有限个坐标单项式绝对值之和控制。
每个 $q^\delta\widehat\Phi$ 都是某个导数的变换，其 $L^1$ 范数受 (26) 控制。
对 $x^\delta\Phi$ 使用同一证明，并增大 $H$，即可控制 $\widehat\Phi$ 任意指定的有限阶导数。

置

$$
 W_{a,K}(k)=\sum_{\ell\in\mathbb Z^4}
 \left(1+\left|\frac{B(k+2\pi\ell)}a\right|\right)^{-K}.
$$

当 $K>4$ 时，它对 $0<a\le1$ 一致有界。
若 $\operatorname{dist}_{\mathbb T^4}(k,0)\ge\delta>0$，则对任意固定 $T$，只要 $K>T+4$，便有 $W_{a,K}(k)=O(a^T)$。
为验证这一点，把 $k$ 放在有界基本胞内。除有限多个提升外，其余大小均至少为 $c(1+|\ell|)$；余下有限项的大小至少为 $c\delta$。
逐项用 $C a^T(1+|\ell|)^{-K+T}$ 控制并求和。
无分离条件时，可能很小的提升贡献至多为 $1$，其余提升仍有同样的可求和界。

将 $U_r$ 取得足够小，使其中心提升 $k$ 对 $\ell\ne0$ 满足

$$
 |B(k+2\pi\ell)|\ge c(|Bk|+|\ell|).
 \tag{28}
$$

例如取 $|k|<\delta_0<\pi/2$，则 $|k+2\pi\ell|\ge c'(|k|+|\ell|)$，再用 $B$ 固定的上下范数界。
令 $p=Bk/a$，由 (28)，当 $b>4,T\ge0,K\ge b+T+5$ 时，

$$
 \sum_{\ell\ne0}\left(1+\left|p+\frac{2\pi B\ell}a\right|\right)^{-K}
 \le C a^T(1+|p|)^{-b},\qquad
 W_{a,K}(k)\le C(1+|p|)^{-b}.
 \tag{29}
$$

对第一个不等式，分出因子 $(1+|p|)^{-b}$ 与 $(1+|\ell|/a)^{-(K-b)}$；后者求和至多为 $Ca^{K-b}\le Ca^T$。
$p$ 的符号只改变 $\ell$ 的编号，不改变估计。

这些估计对联合测试的含义如下。在中心配对中，令每对的两个端点动量为 $-p_j,p_j$。
式 (25) 中联合倒格和的自变量为

$$
 q_i=\pm p_{j(i)}+2\pi B\ell_i/a,
 \tag{30}
$$

其中 $j(i)$ 表示端点 $i$ 所属的配对。
用 (27) 控制其变换，并对全部 $\ell_i$ 求和数值界的乘积。由 (29)，此和至多为

$$
 C\mathfrak p_{k,H}(\Phi)
 \prod_{j=1}^{k/2}(1+|p_j|)^{-b}.
 \tag{31}
$$

至少有一个 $\ell_i\ne0$ 的贡献，受同一表达式再乘 $Ca^T$ 控制。
这不需要 $\Phi$ 可分解：先用 (27)，再对 $k$ 个事件 $\ell_i\ne0$ 用并集界；选中的事件用 (29) 的第一界，其他端点用 (29) 的完整界。
可分解的是数值控制函数，不是测试本身。
因此混叠在紧集上及下文全部加权和中一致趋零。
次数 $k=2m$ 时可取 $b=6,\ T=3m+2,\ K=3m+13$，以及 $H\ge\max(kK,4k+1)$；这些选择都是有限的。

## 5. 有限 Wick 公式与联合测试的连续极限

令 $k=2m$。对有序场列表，有限 Gaussian 恒等式 (13) 把归一化矩展开为配对分拆之和。
含两个列或两个行的配对收缩为零。
对其余每对，将列端点标为 $c_j$，行端点标为 $b_j$，不依赖它们在有序词中的位置。其核为

$$
 N^{-4}\sum_{\theta_j\in{\cal K}_{N,\eta}}
 e^{i\theta_j\cdot(n_{c_j}-n_{b_j})}
 C_{\mathfrak a_{c_j}\mathfrak a_{b_j}}(\theta_j)
 \delta_{e_{c_j}e_{b_j}},
 \tag{32}
$$

其中 $\mathfrak a_i$ 为自旋指标，$e_i$ 为内部指标。
按列端点 $c_j$ 递增排列配对，并定义 $s_\pi=\operatorname{sgn}(c_1,b_1,\ldots,c_m,b_m)$，即原词位置 $1,\ldots,2m$ 的这一置换的符号。
每当行先于列时，反序收缩的负号都已包括在内。
交换两个完整配对的置换符号为偶，因此此约定不依赖完整配对的排列方式。
展开 (13)，或应用 (12) 并把每个选中的行移到对应列旁，恰得到此符号乘以 (32) 的乘积；不重排物种或楔基。

固定一个分拆 $\pi$。对列端点置 $\epsilon_i=+1$，行端点置 $\epsilon_i=-1$。
将 (32)、原始载波 (8) 与 (25) 合并，得到精确联合贡献

$$
 \begin{split}
 {\cal M}^{\pi}_{a,N}(\Phi)
 ={}&s_\pi\left(\prod_{i=1}^{2m}\lambda_{r_i}\right)
 a^{-3m}N^{-4m}
 \sum_{\theta_1,\ldots,\theta_m\in{\cal K}_{N,\eta}}
 \left(\prod_{j=1}^m
 C_{\mathfrak a_{c_j}\mathfrak a_{b_j}}(\theta_j)
 \delta_{e_{c_j}e_{b_j}}\right)\\
 &\qquad\qquad\quad\times
 \sum_{\ell_1,\ldots,\ell_{2m}\in\mathbb Z^4}
 \widehat\Phi\left(
 \left(-\epsilon_i B(\theta_{j(i)}-\theta_{r_i})/a
       +2\pi B\ell_i/a\right)_{i=1}^{2m}\right).
 \end{split}
 \tag{33}
$$

式中 $\theta_j$ 的提升选择不影响结果，因为倒格指标随之重新编号。
归一化直接来自定义：$2m$ 个源因子给出 $a^{-3m}v_a^{2m}$，$m$ 个协方差给出 $N^{-4m}$，而 (25) 消去 $v_a^{2m}$。
乘积测试时，(33) 化为熟悉的两点表达式，变换自变量为 $\widehat f(-p),\widehat h(p)$。
对一般测试，它保留完整联合变换，列自变量为 $-p$，行自变量为 $+p$。

先只舍去已证趋零的贡献。在 (33) 中，用 (27) 将倒格和控制为 $2m$ 个函数
$W_{a,K}(\theta_{j(i)}-\theta_{r_i})$ 的乘积。
若任一配对的端点味不同，$r\ne s$，则在每个 $\theta_j$ 处，至少一个端点距其中心有固定的环面距离。
分离的 $W$ 为 $O(a^T)$，其余 $W$ 有界。
由 (22)，$m$ 个协方差范数乘积的平均至多为 $K_0^m$。所以整个配对满足

$$
 |{\cal M}^{\pi}_{a,N}(\Phi)|
 \le C\mathfrak p_{2m,H}(\Phi)a^{T-3m}
 \longrightarrow0 .
 \tag{34}
$$

此界对 $N$ 及全部允许自旋一致，取 $T=3m+2$ 即足够。

若每对的两个端点同味，将该味记为 $r_j$。
选固定光滑截断 $0\le\zeta_r\le1$，支撑于 $U_r$，并在 $\theta_r$ 附近等于一。
在 (33) 中插入 $\prod_j\zeta_{r_j}(\theta_j)$。
由截断舍去的部分仍满足 (34)：把 $1-\prod_j\zeta_{r_j}$ 展开为有限望远镜和，每项中至少有一个配对动量距自身中心有固定距离，故其端点 $W$ 提供任意幂 $a^T$。
这包括其他极点、所有重动能零点、紫外补集及具有重叠时空支撑的源。
这些截断是精确公式的证明分解，不是改变可观测量。

对中心贡献置

$$
 \theta_j=\theta_{r_j}+aAp_j,\quad
 K_{a,r}(p)=\frac a{R_r}C(\theta_r+aAp),\quad
 K(p)=\frac{-i\gamma(p)}{|p|^2}Q.
 \tag{35}
$$

网格是 (23) 限制到 $U_{r_j}$ 后所得。每对的精确归一化为

$$
 \lambda_r^2a^{-3}N^{-4}
 =w_L\,\frac a{R_r}.
 \tag{36}
$$

这计入了每个行列式与测度：在连续变量中，$d^4\theta=da^4d^4p$，而 (24) 是对应的离散 Fourier 权重。
由 (18)，在中心提升上一致有

$$
 K_{a,r}(p)=K(p)+O(a),\qquad
 \|K_{a,r}(p)\|\le C|p|^{-1}.
 \tag{37}
$$

第二个不等式利用提升上 $|p|\le C/a$，吸收乘以 $a$ 的有界余项。由 (17)，每个网格均避开 $p=0$。

代入 (35)–(36) 后，中心和是以下联合表达式的乘积求积，权重为 $\prod_jw_L$：

$$
 G_a(p_1,\ldots,p_m)=
 \left(\prod_j
 \zeta_{r_j}(\theta_{r_j}+aAp_j)
 [K_{a,r_j}(p_j)]_{\mathfrak a_{c_j}\mathfrak a_{b_j}}
 \delta_{e_{c_j}e_{b_j}}\right)
 \sum_{\ell_1,\ldots,\ell_{2m}}\widehat\Phi((q_i)_i),
 \tag{38}
$$

其中 $q_i$ 如 (30)，列自变量为 $-p_j$，行自变量为 $+p_j$。
在提升支撑外将 $G_a$ 延拓为零。由 (31)、(37)，

$$
 |G_a(p)|\le
 C\mathfrak p_{2m,H}(\Phi)
 \prod_{j=1}^m |p_j|^{-1}(1+|p_j|)^{-6}.
 \tag{39}
$$

在每个满足 $\epsilon\le|p_j|\le R$ 的紧集上，(29)、(37) 以及最终成立的 $\zeta_r=1$ 给出向下式的一致收敛：

$$
 G_0(p)=
 \left(\prod_j
 [K(p_j)]_{\mathfrak a_{c_j}\mathfrak a_{b_j}}
 \delta_{e_{c_j}e_{b_j}}\right)
 \widehat\Phi((-\epsilon_ip_{j(i)})_i).
 \tag{40}
$$

紧集上的一致收敛允许在该处求积中用固定连续函数 $G_0$ 替换 $G_a$，因为紧集总求积质量有界。
$G_0$ 的光滑截断求积由第 3 节收敛。
由 (20)–(21) 的乘积版本，所移去的小球与尾部并集一致受
$C\mathfrak p_{2m,H}(\Phi)(\epsilon^3+R^{-3})$ 控制，极限积分也有相同界。因此

$$
 {\cal M}^{\pi}_{a,N}(\Phi)\longrightarrow
 s_\pi\int\prod_{j=1}^m\frac{d^4p_j}{(2\pi)^4}\,G_0(p).
 \tag{41}
$$

这是同时处理变化网格和变化被积函数的论证，不是在固定测度上直接援用连续控制收敛。
它适用于 (10) 中任意同时速率：紧集误差随 $a$ 趋零，网格误差随 $L=aN$ 趋零，所示尾部界与二者都无关。

(41) 右侧恰为 (T) 的配对分布：Fourier 反演在每对给出 $e^{ip_j(x_{c_j}-x_{b_j})}$，使联合变换取 (40) 中的自变量。
因 $\gamma(p)Q=S\gamma(p)Q$，(T) 中的投影 $S$ 已隐含于 $K(p)$。
异味配对由 (34) 趋零。将有限多个分拆求和，证明全部偶数次矩，并保留精确有限符号；全部奇数次矩在 (13) 中已经为零，零次恰为 $1$。
这识别了整个归一化 Gaussian 泛函，而不只是其协方差。

式 (34)、(39)、(21) 还显式给出

$$
 |{\cal M}_{a,N}^{(2m)}(\Phi)|
 +|{\cal M}_{0}^{(2m)}(\Phi)|
 \le C_m\mathfrak p_{2m,H}(\Phi),\qquad
 0<a\le1,\quad aN\ge2\pi,
 \tag{42}
$$

其中有限的 $H$ 如 (31) 后所指定，且对全部允许自旋一致。
自旋、味与内部分量求和只增大固定次数下的有限常数。
内部指标收缩是这些有限分量空间上的有限线性映射，因而 (41)–(42) 通过每个此类收缩，包括多项式内部的收缩。
在恒等链下，(32)–(40) 的 Kronecker 符号保留 $E$ 中每个槽；跨槽收缩为零，惰性槽与其他槽具有同样非零的连续统协方差。

## 6. 接触项、零场与完备测试

对列被投影到 $Q$ 的任意配对，精确中心恒等式为

$$
 QK_{a,r}(p)=\frac a{2R_r}Q .
 \tag{43}
$$

在该对中使用 (31)，不带其 $|p_j|^{-1}$ 因子，其余配对使用 (39)。
(21) 的正则版本控制选中配对的加权和，奇异版本控制所有其他配对。
所以整个中心贡献受 $C_m a\mathfrak p_{2m,H}(\Phi)$ 控制，其补集受 (34) 控制。
这对每个含 $Q$ 列的联合张量证明了零极限，包括能检测重合点贡献的光滑测试。
$Q^*$ 之外的行严格为零，因为 $\bar\psi=\bar c q^*$。

对两点测试，同一接触项在取极限前已经可见：$QC$ 的有限核是特征标 delta $Q\delta_{\Gamma,\eta}/2$。
按 (9) 周期化原始源得到

$$
 \frac{\lambda_r\lambda_s a^{-3}v_a^2}{2}
 \sum_{n\in\Gamma_N}
 e^{-i(\theta_r-\theta_s)\cdot n}
 ({\cal P}^{\,r}f)(n)\,Q\,({\cal P}^{\,s}h)(n),
 \tag{44}
$$

这里两种 $\mathcal P$ 分别是 (9) 的两个和，不含载波；式 (44) 中代表元处的载波乘积已显式计入一次。
式 (43) 与正则求积估计证明其同味中心片具有 $O(a)$ 界；混合或补集片满足 (34)。
因此推导定理时没有丢弃有限接触项。
(44) 之前的完整联合论证，而非分解型位置空间估计，建立了全部接触／零场结论。

定理直接对每个 $\Phi\in\mathcal S(\mathbb R^{4k})$ 证明，并不依赖将只对乘积剖面所做的计算延拓。
为同时说明完备化，分离 Schwartz 张量的有限和在此拓扑中稠密。
一个初等验证是：先用乘积紧截断在全部变量中截断联合 Schwartz 函数，再在内部包含其支撑的乘积盒上，用多重 Fourier 级数逼近所得的光滑紧支撑函数。
在每个因子中另选光滑截断，其支撑严格位于该盒内部，并在紧支撑的对应投影上等于一。
将相应的分离 Fourier 指数乘以这些截断。
周期函数在盒上等于原紧支撑函数，而额外截断不改变后者。
任意高阶分部积分使 Fourier 部分和连同每个指定导数收敛；在固定紧支撑上，这些导数控制全部加权半范数。
原始截断逼近由 Schwartz 衰减在每个 Schwartz 半范数中收敛。作对角选择便证明稠密性。

这也将通常的完备投射 Schwartz 张量空间与这里使用的联合 Schwartz 空间识别起来。
投射半范数是在分离张量的表示中，对指定因子半范数乘积之和取下确界。
在前述 Fourier 构造中，分离项的投射半范数受 Fourier 指标的固定多项式控制，而其系数由分部积分快于任意多项式衰减。
故该 Fourier 级数在每个指定投射半范数中绝对可求和。

下面给出这一断言在无穷远的控制。
选取单个四维变量上的光滑二进单位分解 $1=\sum_{j\ge0}\rho_j$，其中 $\rho_0$ 支撑于固定球；当 $j\ge1$ 时，$\rho_j$ 支撑于
$c2^j\le |x|\le C2^j$，并满足 $|\partial^\delta\rho_j|\le C_\delta2^{-j|\delta|}$。
在 $k$ 个四维变量中取其乘积，并置 $\Phi_{\mathbf j}=\Phi\prod_i\rho_{j_i}$。
重标度 $x_i=2^{j_i}y_i$，对所得紧支撑函数应用固定盒 Fourier 构造。
在每个变量中固定一个因子半范数，选择分部积分阶数 $q$，使其大于这些半范数的导数阶数之和再加 $4k+1$。
指标 $\mathbf n\in\mathbb Z^{4k}$ 处的 Fourier 系数，由常数乘 $(1+|\mathbf n|)^{-q}$ 再乘重标度紧支撑函数直至 $q$ 阶导数的上确界控制。
这些导数的代价至多为 $2^{q\sum_i j_i}$。
缩放回原坐标后的分离截断指数，其指定乘积半范数至多为
$C2^{D_0\sum_i j_i}(1+|\mathbf n|)^{D_1}$，其中有限的 $D_0,D_1$ 由因子半范数决定。
必要时增大 $q$，使 $q>D_1+4k$。
至少一个环带变量的大小不小于 $c2^{\max_i j_i}$，故 $s$ 阶 Schwartz 衰减与截断的乘积法则，将完整的系数乘半范数之和控制为

$$
 C\,\mathfrak p_{k,H'}(\Phi)\,
 2^{D\sum_i j_i-s\max_i j_i}
 \sum_{\mathbf n\in\mathbb Z^{4k}}(1+|\mathbf n|)^{-q+D_1},
 \tag{44a}
$$

其中 $D=q+D_0$，$H'\ge\max(q,s)$，全零的 $\mathbf j$ 可由增大 $C$ 包括。
取 $s>Dk+2$。因 $\sum_i j_i\le k\max_i j_i$，且最大值为 $J$ 的元组数至多为 $(J+1)^k$，
对全部 $\mathbf j$ 求和 (44a) 有限，并受一个有限的联合 Schwartz 半范数控制。
这证明了指定投射半范数中的绝对收敛，以及从联合测试到完备化的映射连续。
对分离测试，乘积单位分解和 Fourier 构造在因子半范数中趋于原张量，所以此映射将其送回原张量元。
反过来，乘积的每个联合半范数受有限个因子半范数之积控制，因而从投射完备化到联合测试的映射连续。
两种复合在代数张量上都是恒等；再由已证的稠密性与连续性，在两个空间上都是恒等。

采用任一种完备空间表述，(42) 都保证相同的有限与极限矩泛函。
更具体地，若 $\Phi_\ell$ 为分离逼近，则 $\Phi$ 和 $\Phi_\ell$ 上矩的差，至多为
$C_m\mathfrak p_{2m,H}(\Phi-\Phi_\ell)$，此界同时适用于尾部中的每个 $a,N$ 以及极限。
先固定 $\ell$ 取极限 (10)，再令 $\ell\to\infty$。
这证明完备化断言，无需将不受控制的无限张量展开与格点极限交换。

## 7. 同一几何、端点正性与边界支撑

五个向量 $Ae_j$（$j\le4$）和 $-A\mathbf1$ 的 Gram 矩阵为 $\delta_{ij}-1/5$，包括第五个向量。
因此原生度量为 $g=A^2$，$x=aAn$ 是所有味共同的物理坐标。共同反射为

$$
 \nu=(e_1-e_2)/\sqrt2,\qquad t=\nu\cdot x,\qquad
 \vartheta x=x-2\nu(\nu\cdot x),\qquad \gamma_\nu=\gamma(\nu).
 \tag{45}
$$

它交换坐标 $1,2$，与 $A$ 对易，是 $g$ 的等距变换，并固定所有 $\theta_r$。
而且 $t(aAn)=a(n_1-n_2)/\sqrt2$。没有依味而变的时间或度量。
在共轭标量系数并反转乘积的约定下，两种基本反射为

$$
 \Theta\Psi_r(x)=-[\overline\Psi_r(\vartheta x)\gamma_\nu]^t,\qquad
 \Theta\overline\Psi_r(x)=-[\gamma_\nu\Psi_r(\vartheta x)]^t.
 \tag{46}
$$

这里使用的既有精确结论为 [F, §1，定理，(8)–(10)，证明见 §§5–6]：
具有协方差 (T)、两类场、固定自旋矩阵 (2)、完整 $E$、三个独立味及反射 (45)–(46) 的 Gaussian 泛函满足

$$
 \omega_0((\Theta F)F)\ge0
 \tag{47}
$$

对每个正时间 Schwartz 多项式成立，包括混合类型、任意内部收缩、奇数扇区及完备的有限次数联合测试空间。
该定理的场归一化与测度假设，和 (1)、(6)–(8)、(24)、(35)–(36) 完全匹配。
式 (33)–(41) 识别的是其整个 Gaussian 泛函，包括符号，而不只是无序两点函数。
在此处才使用其正性。[F] 的定理是无限体积 Fourier 端点定理，不提供采样源极限；后者由本节第 3–6 节证明。

为明确此应用的边界与符号内容，[F, (31)–(33)] 从下式导出单生成元型：

$$
 \int\frac{dp_t}{2\pi}e^{ip_tT}
 \frac{-i(\gamma_\nu p_t+\gamma(k))}{p_t^2+|k|^2}
 =
 \frac{e^{-|k||T|}}2
 \left(\operatorname{sgn}(T)\gamma_\nu-i\gamma(k)/|k|\right).
 \tag{48}
$$

这里 $T\ne0$，$k\in\nu^\perp$ 且 $|k|>0$。
集合 $k=0$ 为零测集，原四维乘子局部可积；该式按所述 Schwartz 涂抹使用，不引入奇异时间平面测试。
矩阵 $U(k)=i\gamma_\nu\gamma(k)/|k|$ 满足 $U^*=U,U^2=1,[U,\chi]=0$，故 $M=(1+U)/2$ 半正定。
在 (2) 的实对角手征基中，列型与行型分别具有半正定矩阵因子 $[SMS]^t$ 和 $QMQ$。
二者的交叉型为零，因为反射交换类型，而同类收缩为零。
(46) 中的两个负号与密度 $e^{-\bar cD_Lc}$ 及 (32) 的反序收缩匹配。
反射保持协方差，且平方为一。

如 [F, (34)–(36)] 所证明，有限 Wick 排序使单生成元正型也足以处理任一多项式因子内存在收缩的情形。
具体而言，对 $b(u,v)=\omega_0(uv)$，令

$$
 {\cal D}(u_1\cdots u_n)=
 \sum_{i<j}(-1)^{j-i-1}b(u_i,u_j)
 u_1\cdots\widehat u_i\cdots\widehat u_j\cdots u_n,\qquad
 W=e^{-{\cal D}} .
 \tag{49}
$$

固定次数下指数终止，$W^{-1}=e^{\cal D}$，且二者均保持正时间支撑。
Gaussian 泛函等于先作用 $e^{\cal D}$ 再提取零次项。
反射共轭收缩并反转词，因此 $W\Theta=\Theta W$。
在 Wick 排序后因子的乘积中，任一指定的非空因子内配对集合，其系数为 $(1-1)^q=0$。
剩余的全交叉项为

$$
 \omega_0\!\left(\Theta W(u_1\cdots u_n)\,
 W(v_1\cdots v_m)\right)
 =\begin{cases}
 \det[K(u_i,v_j)]_{i,j=1}^n,&n=m,\\
 0,&n\ne m ,
 \end{cases}
 \quad K(u,v)=\omega_0((\Theta u)v).
 \tag{50}
$$

整体符号为正，因为反射后的词反序：其反序符号 $(-1)^{n(n-1)/2}$ 抵消同一个全交叉 Wick 符号。
Gram 行列式是正单生成元空间外幂上的内积。
将 $W^{-1}F$ 按次数展开并使用 (50)，其反射范数就是这些非负外幂范数之和，包括零次项。
这是来源 [F] 的完整多项式论证，不限制为单一场类型或偶粒子数。

对闭半空间支撑 $t\ge0$，结论包括边界，无需加入时间平面分布。
支撑于 $t\ge0$ 的 Schwartz 剖面在 $t=0$ 处平坦。
将它乘以光滑截断，使截断在 $t\le\epsilon$ 时为零、在 $t\ge2\epsilon$ 时为一。
差的每个 Schwartz 半范数均趋零：每个截断导数带来 $\epsilon^{-q}$ 因子，而平坦边界处的 Taylor 公式，将相应剖面导数控制为任意高阶 $C_Mt^M$。
由 Schwartz 界，这些常数可带任意横向多项式权重。取 $M>q$ 即得结论。

对每个变量均支撑于 $t_i\ge0$ 的次数 $k$ 联合测试，使用上述 $k$ 个截断的乘积。
将其差展开为有限望远镜和；每项至少在一个坐标满足 $0\le t_i\le2\epsilon$ 的区域内有支撑，并在该处具有上述 Taylor 界。
其余 $k-1$ 个变量的导数界来自相同的联合 Schwartz 半范数。
因此收敛发生在完整联合 Schwartz 拓扑中。
完成这一步截断后，在每个变量的全部四个物理坐标中乘以大的乘积紧截断，得到严格位于乘积正半空间内部的紧支撑测试。
为作 Fourier 逼近，取包含该紧支撑的乘积盒，再选额外因子截断，使其在支撑的坐标投影上等于一，且支撑位于正半空间及该盒内部。
周期 Fourier 级数在盒上收敛到原紧支撑函数，而乘以这些截断不改变该函数。
因此得到分离的正时间逼近，可对每个逼近多项式应用 (50)。
在固定次数中，反射与测试张量的乘法连续：共轭和反射由有限个 Schwartz 半范数控制，张量积的半范数由因子半范数之积控制。
所以逼近 $F$ 也逐次数逼近 $(\Theta F)F$ 的联合测试；(42) 将 (47) 传到每个联合正时间测试、闭边界及完备化。

最后，矩零理想也被保持。由 (43)，$Q$ 列为矩零；$Q^*$ 之外的行在有限格距下已经为零。
因 $\gamma_\nu Q=S\gamma_\nu$ 且 $\gamma_\nu S=Q\gamma_\nu$，(46) 将前者映到零行分量，将后者映到矩零列。
因此与 [F, §6] 一致，$\Theta$ 可通过恰好这些零场下降到商。
正性适用于实际的极限投影代数。
有限特征标不必在交换坐标 $1,2$ 下不变；取得此极限时，既未使用有限反射对称性，也未使用有限格距正性。

定理证毕。

:::

## 8. 来源、精确应用与范围

[F] Auric 与 Lexa，*A common-metric Schwinger limit of the original free projected native field*，载于 *Omega Unification*，
[英文源文的固定修订版](https://github.com/the-omega-institute/trureturing-books/blob/d46839db665ce6107abb21c28fe8a287950fe3c1/books/omega-unification/en/appendix-h-native-free-schwinger.md)。
本书亦保留[完整中文端点证明](appendix-h-native-free-schwinger.md#sec-ou-apph-native-free-schwinger)。
其 §2 给出原始有限未归一化源律、符号、定向、逆及奇异饱和约定；§3 给出原生中心、导数与留数；§§5–6 给出完整的极限反射正性定理。
所需陈述与计算已在上文展示。其 §4 证明无限体积 Fourier 端点上的连续统收敛。
该端点收敛归于来源 [F]，不被当作新采样网格步骤的证明；后一步的证明在这里的 (17)–(44)。

保留 [F] 所注明的基础来源：原始 H.4.1–2 及 H.4.5 给出全部独立源、十六槽次序与相对对偶行列式线；
第 7.2 节及积分原生族指标计算给出既有的三个中心及其导数。
不将光滑族指标定理、行列式截面定理、流局域性定理、积分真空结论或固定环面真空 Hessian 扩张为热力学 Schwinger 定理；这些其他结论不是本证明的前提。

本结果是自由恒等链的书面定理，不声称 Lean 验证、数值搜索证据、外部新颖性或相互作用连续统结果。
若采到奇异零点，归一化泛函无定义，保留未归一化源律 (11)–(12)、(16)。
在所述非平凡自旋定义域上，全部有限真空非零，但不声称其行列式相位为正。
归一化前后都不作自旋平均。

本证明不使用 RH。
Q1 仍需共同作用量、规范／重阈值、绝对单位及 Higgs 层级。
Q2 仍需相互作用的正性、局域、规范不变手征连续统测度、镜像解耦及物理世代选择。
Q3 仍需同一真空中的味、中微子、质子及六维算子结论。
Q4 仍需 Lorentzian 螺旋度二传播、Newton 归一化及暗能量。
全项目账目不变：4/4 MODEL，0/4 第一性原理。
