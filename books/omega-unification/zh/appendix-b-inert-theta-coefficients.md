# I.1 惯性素数处的局部系数界

[第三章的小素数分裂判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-small-prime-splitting)说明，将辅助模数改为 1680 时，素数 11 可以惯性。此处考察紧凑形式参数构造中的局部系数步骤，并说明较弱的级数假设对素数范围的限制。

::: {.theorem #thm-ou-ch03-inert-theta-coefficients title="惯性指数下的系数界" lean="D5/S3/Zeros/GRH/New/Curve/FormalParameterInertCoefficient.norm_coeff_le_of_deriv_inert_coefficient"}
设 $p\ge5$ 为素数，$Q=p^2-1$，取 $\varpi\in\mathbb C_p$ 并记 $P=\varpi^Q$，满足 $\|P\|^2=p^{-2}$。设 $m,n,Z,\mu$ 是 $\mathbb C_p$ 上的形式幂级数，并设 $n'$ 和 $Z'$ 的每个系数范数都不超过 $1$、$m'=nZ'$，且对每个满足 $Q\nmid j$ 的自然数 $j$，$Z$ 的 $j+1$ 次系数为零。令 $\widetilde m$ 为 $m$ 中次数模 $Q$ 余 $p+1$ 的部分，设 $\mu(X)=(\varpi^{p+1}/p)^{-1}\widetilde m(\varpi X)$。记 $\mu_k=[X^k]\mu$，则 $\mu_{p+1}$ 和 $\mu_{p+p^2}$ 的范数都不超过 $1$。下列级数的每个系数范数也不超过 $1$。

$$
P^{-1}\bigl(\mu-\mu_{p+1}X^{p+1}-\mu_{p+p^2}X^{p+p^2}\bigr)
$$
:::

::: proof
在次数 $k=p+1+QI$，缩放带来因子 $pP^I$。卷积中可能非零的项由 $Z'$ 的 $QJ$ 次系数与 $n$ 的 $i=p+Q(I-J)$ 次系数组成，其中 $0\le J\le I$。从导数恢复系数时要除以 $k$ 和 $i$。在 $I=0,1$ 时，两者赋值之和至多为 $I+1$，在 $I\ge2$ 时至多为 $I$。当 $I\ge6$，两个指标都小于 $p^{\lfloor I/2\rfloor+1}$。这个界由步长为二的归纳和小指标的整除核对给出。超度量不等式把逐项界传给整条系数，并在 $I\ge2$ 的项中保留一个因子 $P$。完整证明由 Lean 内核检查。
:::

在 $p=3$ 处，同样的假设允许反例（手工推导）。取 $\varpi^8=3$，令 $Z=X^9/9$、$n=X^{27}/27$、$m=X^{36}/(27\cdot36)$。此时 $Z'=X^8$、$n'=X^{26}$ 且 $m'=nZ'$。同余筛选保留次数 $36$，缩放后 $\mu=X^{36}/4$。前两个系数为零，除以 $P$ 的余项在第 $36$ 次的系数为 $1/12$，范数为 $3$。这里 $[X^9]Z=1/9$，而紧凑版的较强归一化要求 $[X^9]Z=-1/3$。

## 紧凑形式参数与平移的统一分解 {#sec-ou-appb-inert-normal-form}

系数上界用于给余项除去一层尺度。要构造指数正规形，还要对同一首项给出下界，并把所得级数用于全部平移。

::: {.theorem #thm-ou-appb-inert-normal-form title="惯性素数处的紧凑 theta 正规形" lean="D5/S3/Zeros/GRH/New/Curve/FormalParameterInertNormalForm.exists_formal_parameter_inert"}
设 $d\equiv7\pmod8$ 为素数，$K=\mathbb Q(\sqrt{-d})$，且 $\omega=(1+\sqrt{-d})/2$。设 $C$ 是紧凑版的 CM 数据，其周期格 $\Lambda$ 在 $K$ 的整数环作用下稳定，标记点 $t$ 在 $\mathbb C/\Lambda$ 中有阶 $2$，且 $\omega t,\overline\omega t\notin\Lambda$。归一化条件为 $g_2=12\wp(t)^2-4$ 与 $a_1^2=12\wp(t)$。固定素数 $p\ge5$ 的一个 $p$ 进嵌入 $\iota_p:\mathbb C\to\mathbb C_p$，设 $\chi_K(d,p)=-1$，并记 $q=p^2$。记 $\mathcal O$ 为 $\mathbb C_p$ 的赋值环。存在 $\varpi\in\mathbb C_p$、$\pi\in\mathcal O$ 与 $S,E\in\mathcal O[[X]]$，使 $\|\varpi\|=p^{-1/(q-1)}$、$\|\pi\|=p^{-1}$、$S(0)=0$、$S-S^q=X+\pi E$。同一 $S$ 由 $C$ 的 $\phi$ 级数环中的某个 $T$ 实现，即 $T(\varpi X)=\varpi S(X)$。

存在 $u_0,u_1,u_2\in\mathcal O$ 与 $R\in\mathcal O[[X]]$，满足 $u_0=0$、$\|u_1\|=1$。令 $\psi=u_0X^2+u_1S^{p+1}+u_2S^{p+q}+\pi R$，则 $\psi(0)=0$。对每个与 $p$ 互素的自然数 $n$，存在 $N,\kappa\in\mathbb C_p$，满足 $\|N\|=1$ 和 $\|\kappa\|=p^{1-1/(p-1)}$。对每个满足 $ny\in C.\Lambda$ 的复数 $y$，存在 $V\in\mathcal O[[X]]$，使将 $C$ 所附归一化 theta 函数的一次扭曲平移的泰勒系数逐项经 $\iota_p$ 映射，所得形式级数在 $\varpi X$ 处，等于形式级数 $\exp(\kappa\psi)V$ 在 $NX$ 处的值。
:::

::: proof
在 $\phi(X)=(\wp'(X+t)-a_1(\wp(X+t)-\wp(t)))/2$ 的 $p$ 进泰勒级数中，取次数模 $q-1$ 余 $1$ 的部分 $T$。记 $Z$ 为 $T$ 的代入逆。选取满足 $\varpi^{q-1}=-1/[X^q]Z$ 的一个根 $\varpi$，再令正规化的形式参数 $S(X)=T(\varpi X)/\varpi$。上述局部估计控制两项系数与除后余项。把对数级数的二阶导数与平移的 Weierstrass 函数对应后，后者的 $p-1$ 次系数除以单位 $p+1$，给出归一化指数级数的 $p+1$ 次系数。局部估计与该系数的范数下界合成 $\|u_1\|=1$。平移的乘积恒等式把同一 $\psi$ 用于每个许可的 $y$。完整证明由 Lean 内核检查。
:::

取 $d=839$ 并采用满足上述归一化条件的 CM 数据时，两条定理给出惯性素数 $11$ 处的系数界与紧凑正规形，包括首个保留系数的单位性。

## 惯性素数处的全环 Frobenius 同余

::: {.theorem #thm-ou-appb-inert-frobenius title="分圆合成域整数环上的 Frobenius 同余" lean="D5/S3/Zeros/GRH/New/Data/InertCyclotomicFrobenius.exists_partner_frobenius"}
设 $d\equiv7\pmod8$ 为素数，$K=\mathbb Q(\sqrt{-d})$，$N>0$ 且 $\gcd(N,d)=1$，$E=K(\zeta_N)$，其中 $\zeta_N$ 为本原 $N$ 次单位根。设奇素数 $p$ 在 $K$ 中惯性且与 $N$ 互素。对每个奇自然数 $e$，存在一个 $K$-自同构 $\sigma$，使 $\sigma(\zeta_N)=\zeta_N^{-p^e}$。同一个 $\sigma$ 对每个特征为 $p$ 的交换环 $R$、每个保幺环同态 $f:\mathcal O_E\to R$ 及每个 $a\in\mathcal O_E$ 满足

$$
f(\sigma(\overline a))=f(a)^{p^e}.
$$

:::

::: proof
分圆多项式在 $\zeta_N$ 处的导数整除 $N$，二次扩张的不同理想由 $\sqrt{-d}$ 生成，其在合成域的整数环中整除 $d$。两个不同理想的像互素，从而 $\zeta_N$ 与 $(1+\sqrt{-d})/2$ 生成 $\mathcal O_E$。复共轭把 $\zeta_N$ 送到其逆元，奇数次 Frobenius 在二次生成元上按惯性条件给出共轭。两个环同态在生成元上一致，故在整个整数环上一致。完整证明由 Lean 内核检查。
:::

### 从单个整数到紧框架的配对

全环同余可以逐项用于紧框架。先用分圆导数清掉框架向量的分母，再把厄米 Gram 恒等式约化，就能确定哪些行在 Frobenius 之后配对。

::: {.theorem #thm-ou-appb-inert-tight-frame title="紧框架行的整性与 Frobenius 配对" lean="D5/S3/Zeros/GRH/New/Curve/InertTightFrame.exists_rows_frobenius"}
沿用上面的 $K,E,N,p$，固定一个 $p$ 进嵌入 $\iota_p$。取有限族 $w_i\in E$，设 $\alpha^{-1}w_i$ 是整有限阿代尔。其中 $\alpha^{-1}$ 在含有 $(1+\sqrt{-d})/2$ 的有限素位取分圆导数 $\Phi_N'(\zeta_N)$，其余分量取 $1$。设对每对延拓了 $K$ 的固定嵌入的复嵌入 $u,v$，加权 Gram 和 $\sum_i m_i u(w_i)\overline{v(w_i)}$ 在 $u=v$ 时等于 $M$，否则为零，其中 $m_i$ 与 $M$ 为自然数。

对任意 $p$ 进赋值环元素 $\beta$，$z_{v,i}=\beta\iota_p(\overline{v(w_i)})$ 均属于该赋值环。对每个奇自然数 $e$，存在一个将 $\zeta_N$ 送到 $\zeta_N^{-p^e}$ 的 $K$-自同构 $\sigma$，使得对从赋值环到任意特征 $p$ 交换环的保幺同态 $g$ 均有

$$
\sum_i m_i g(z_{u,i})^{p^e}g(z_{v,i})=
\begin{cases}
g(\beta)^{p^e+1} M, & v=u\circ\sigma,\\
0, & v\ne u\circ\sigma .
\end{cases}
$$

:::

::: proof
在选中的有限素位，$N\alpha$ 取值 $N/\Phi_N'(\zeta_N)$，其余素位取 $N$。分圆导数整除 $N$，因此 $N\alpha$ 与 $\alpha^{-1}w_i$ 都整，乘积 $Nw_i$ 也整。$N$ 与 $p$ 互素，在赋值环中可逆，故 $z_{v,i}$ 整。对 $\overline{Nw_i}$ 应用全环同余，Frobenius 迭代将共轭行读数送到伙伴嵌入的读数。由于 $g(N)^{p^e}=g(N)$，可在目标环中消去清分母引入的因子。剩下的加权和正是 $u\circ\sigma,v$ 两个嵌入的 Gram 和。
:::

当 $d=839$、$p=11$ 且 $N=1680\,3^{\lfloor\log_3 s\rfloor+5}2^s$ 时，$N$ 的素因子都在 $\{2,3,5,7\}$ 中，故 $N$ 与 $839$ 及 $11$ 均互素。这里 $s\in\mathbb N$，对数项在 $s=0$ 取 $0$。配对恒等式适用于每个塔层。

**PROVED / CERT.** 按 $v_p(p)=1$ 归一化赋值，从而 $v_p(\kappa)=-1+1/(p-1)$。对任意整数 $k\ge1$，若两个常数项为零的整指数 $\Psi$ 与 $P_k$ 模 $p^k$ 相等，经 $\kappa$ 缩放后，其指数级数之比的非恒定系数赋值至少为 $k-1+1/(p-1)$。若 $(\Psi-P_k)/p^k$ 的最低非零齐次项中存在单位系数，便达到此界。此高阶比较以给定的同余为前提，并适用于带有上述赋值的系数环。 [#3828](https://github.com/the-omega-institute/trureturing-books/issues/3828#issuecomment-7259925684)

**PROVED / CERT.** 在更深的比较中，令 $\Delta=(\Psi-P_k)/p^k$，则 $\Delta^j$ 的前因子赋值为 $j(k-1)+s_p(j)/(p-1)$，其中 $s_p(j)$ 为底数 $p$ 下的数位之和。对给定次数，在该次数可能出现的幂中取最小值。当 $k=1$ 时，达到统一下界的幂恰为 $j=p^a$；当 $k\ge2$ 时，仅 $j=1$ 达到下界。若唯一极小幂在该系数上贡献单位，则达到下界。多幂并列时，是否取等由首项剩余之和决定。 [#5737](https://github.com/the-omega-institute/trureturing-books/issues/5737#issuecomment-7341885348)

局部平移的加权乘积具有形式 $\exp(\kappa\Psi_0)\mathcal V$，其中 $\mathcal V$ 整。前两个配对次数为 $p+1$ 和 $p+p^2$，系数分别与 $u_1$ 和 $u_1+u_2$ 成正比。首个 $\sigma_3$ 伙伴出现于次数 $p^3+1$。一般而言，当一对深度的 Frobenius 指数为 $A=2a+1$ 和 $B=2b$ 时，伙伴映射为 $\sigma_1^{|A-B|}$，方向从较大幂指向较小幂。阶乘赋值允许将可被 $\pi$ 整除的指数余项吸收到整因子中。在局部整数代数上，Frobenius 是保格自同构，而在 $r$ 个变量的 $D$ 次截断喷射上乘以 $p$ 的格指标 $p$-adic 指数为 $2\varphi(N)\binom{D+r}{r}$（其中 $[E:\mathbb Q]=2\varphi(N)$）。识别整体标记素数算子还需要额外输入。 [#3721](https://github.com/the-omega-institute/trureturing-books/issues/3721#issuecomment-7258278118)

**PROVED / CERT.** 在此塔上，由 $\sqrt{-839}\mapsto-\sqrt{-839}$ 与 $\zeta_{N_s}\mapsto\zeta_{N_s}^{11}$ 给定的整体自同构 $\tau_{\mathrm{glob}}$ 是所有 $192$ 个因子（共用剩余次数 $f_s$）上剩余域 Frobenius 的唯一整体提升，并置换标准分圆标架的生成元。对整数 $a\ge0$，逐系数的标量或半线性算子具有精确整体像理想 $\mathfrak P^a$（在其余所有有限素点处赋值为零），当且仅当 $[\mathfrak P]^a=1$。该素点的截断喷射指标指数为 $af_s\binom{D+r}{r}$，在所有因子上乘以 $11^a$ 则给出 $192af_s\binom{D+r}{r}$。这些像理想条件规定的是局部赋值。 [#3828](https://github.com/the-omega-institute/trureturing-books/issues/3828#issuecomment-7259925684)

**PROVED / CERT.** 当 $d=839$ 时，该虚二次基域的理想类群是阶为 $33$ 的循环群，任一位于 $2$ 上方的素理想均给出生成元。各分圆层在 $11$ 处的剩余次数为 $f_s=2^{s+2}3^{\lfloor\log_3 s\rfloor+5}$，在 $s=0$ 时沿用上述约定。向发生分裂的虚二次子域取范数可证，标记素理想的类阶为 $32760/\gcd(32760,f_s)$ 的倍数。所得因子在 $s=0$ 时为 $910$，在 $s\ge1$ 时为 $455$。因此各层的标记素理想均不是主理想。 [#5737](https://github.com/the-omega-institute/trureturing-books/issues/5737#issuecomment-7341885348)
