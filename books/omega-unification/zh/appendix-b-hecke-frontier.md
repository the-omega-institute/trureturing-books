# Hecke 特殊值、范数下降与 GRH 边界

本节展开[第三章的 theta 提升](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)所用的 Hecke 特殊值，并区分可经范数下降到 Dirichlet GRH 的有限阶角色与仍需新零点控制的角色。

**Hecke 特殊值与 Hecke GRH 的边界。** [@thm-ou-ch03-rallis-bridge] 提供提升内积的机制；同一紧凑版模块中的 [`LValueData.inner_trivialLift_self_eq_L`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean#L191) 将其用于来自 $U(1)$ 的提升。以下是该外部源码的具体接口（`EXT-LEAN`），不另沿用定理盒的徽章。目标秩为 $2k$、$k>1$；[数据定义](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/AlgebraicPartDefs.lean#L91)要求 $\mu$ 在每个无穷处 $\tau$ 的权重为 $-(a_\tau+k)$，其中 $a_\tau=\operatorname{jetDeg}(\tau)\ge0$，有限处的分歧限于指定处集。令 $\Xi$ 为库中按等级指数归一化的提升，$h_X$ 为钩长因子，$d_X$ 为权表示维数，$M_X,Q_X$ 为数据中选定处与扭曲处的指标集，则

$$
\begin{aligned}
\langle\Xi,\Xi\rangle&=C_X A_Xh_Xd_X L^S(k,\mu^{-1})B_X^{2k-1},\\
A_X&=\prod_{i\in M_X}(Nw_i-1),\\
B_X&=\prod_{i\in Q_X}Nw_i,\qquad C_X\ne0.
\end{aligned}
$$

$C_X$ 保留源码中的商体积与 Euler 乘积归一化；$L^S$ 删除指定处及其共轭处的 Euler 因子，底层 Hecke 角色为 $x\mapsto\mu(x/\bar x)^{-1}$。整数 $k$ 使用库的酉归一化。特别地，源形式为常值 $1$ 并不使核中的 $\mu$ 平凡；有限阶辅助扭曲也不改变其非零无穷权重。

有限阶角色本身呈现另一种边界。以下为手工推导（`ARGUED`）：设 $E$ 为次数 $2g$ 的 CM 域，$\psi$ 为任意有限阶 Hecke 角色。每个复无穷处的 $\mathbb C^\times$ 连通，其连续有限像只能为 $1$，故

$$
L_\infty(s,\psi)=\Gamma_{\mathbb C}(s)^g,\qquad
\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s).
$$

Deligne 意义下的临界整数 $j$ 要求 $L_\infty(s,\psi)$ 在 $s=j$ 及对偶因子 $L_\infty(1-s,\psi^{-1})$ 在 $s=j$ 都无极点。$\Gamma$ 恰在非正整数有极点，因此两项条件分别为 $j\ge1$ 与 $j\le0$，不可能同时成立。有限阶 CM Hecke 角色没有临界整数；增加有限导子、乘有限阶角色或删除有限个 Euler 因子，都不改变这项无穷处障碍。这并不妨碍 $L(j,\psi)$ 在整数 $j>1$ 由绝对收敛 Euler 乘积非零，也不否定其 GRH。

**Dirichlet GRH 已覆盖的虚二次特例。** 范数拉回给出一类可分解为两个狄利克雷因子的 Hecke $L$ 函数。[`QuadField.eulerProd_one_eq_zeta_mul`](lean:D5/S3/Zeros/GRH/Lib/CM/Genus/QuadraticZeta.QuadField.eulerProd_one_eq_zeta_mul)已经给出其中未扭曲的一步：对素数 $d\equiv7\pmod8$、$K=\mathbb Q(\sqrt{-d})$ 及实数 $\sigma>1$，库中的 $\operatorname{eulerProd}(1,\sigma)=\zeta(\sigma)L(\sigma,\chi_d)$，$\chi_d(n)=(n/d)$。更一般的公式以下为手工推导（`ARGUED`）：设 $K$ 为任意虚二次域，判别式为 $D_K$，本原二次特征为 $\eta=\chi_K$；把本原狄利克雷特征 $\chi$ 视为有限阶 idele 类特征，令 $\theta=\chi\circ N_{K/\mathbb Q}$，则

$$
L_K(s,\theta)=L(s,\chi)L\bigl(s,(\chi\eta)^{\rm prim}\bigr).
$$

这里 $(\chi\eta)^{\rm prim}$ 是乘积诱导的本原特征，各函数保留其本原 Euler 因子。类域论把范数拉回对应到 Galois 特征的限制；指数为二的置换表示分成对称、反对称两条线 $1\oplus\eta$，故 $\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\theta\simeq\chi\oplus\chi\eta$，其中 $G_F=\operatorname{Gal}(\overline{\mathbb Q}/F)$，角色与其 Galois 对应使用同一记号。Artin $L$ 函数在诱导下不变（Milne，[Class Field Theory](https://www.jmilne.org/math/CourseNotes/CFT.pdf)，VIII §10），而每个素数处惯性不变子空间上的 Frobenius 行列式随直和相乘，因此分歧因子也保留。先在 $\operatorname{Re}s>1$ 比较 Euler 乘积，再由亚纯延拓得到全平面恒等式。

本原化不可省略。若 $\chi=\eta$，则 $\theta=1$、$(\chi\eta)^{\rm prim}=1$，公式给出 $\zeta_K(s)=\zeta(s)L(s,\eta)$；若改用模 $|D_K|$ 的主特征，会误多出 $\prod_{p\mid D_K}(1-p^{-s})$。在 $0<\operatorname{Re}s<1$ 内，两因子均全纯，零点重数相加，故本章引述的 Dirichlet GRH 已覆盖这些范数拉回 $L$ 函数，特别是每个虚二次域的 $\zeta_K$；这个临界带推论仍是手工组合。

对 $K$ 上的有限阶 Hecke 角色 $\psi$，范数拉回条件恰等价于 $\psi^\tau=\psi$，其中 $\tau$ 为 $K/\mathbb Q$ 的非平凡自同构。一个方向由 $N(\tau x)=N(x)$ 得到。反方向在 Galois 记号下，复共轭 $c$ 的阶为 $2$，且 $c\notin G_K$，故 $G_{\mathbb Q}=G_K\rtimes\langle c\rangle$；共轭不变性使 $\psi$ 可通过指定 $\chi(c)=1$ 延拓为连续有限阶 $G_{\mathbb Q}$ 特征。Kronecker–Weber 定理将其识别为本原狄利克雷特征，类域论再把限制识别为范数拉回；两个延拓相差 $\eta$。

新边界由不满足共轭不变性的角色给出。若 $\psi^\tau\ne\psi$，诱导表示限制回 $G_K$ 后为被 $\tau$ 交换的两条不同特征线。因此它没有 $G_{\mathbb Q}$ 不变的一维子空间，是不可约的二面体型表示，不能使用上述两条狄利克雷特征线的分解。这些 Hecke/Artin 情形仍需临界带零点控制；特殊值非消失与上述二次 $\zeta_K$ 特例都不补上这一步，也不推出零点单重性。

因此，把提升公式中带非零权重的角色直接换成有限阶 $\psi$，不能沿用原假设；若要经变权角色的特殊值逼近有限阶角色，还须另证极限、周期与分母控制。现有特殊值与体积机制服务于约 $76\,000$ 行紧凑证明的 Dirichlet GRH 终局，尚未给出一般 Hecke $L$ 函数的临界带零点控制，也不构造以黎曼零点为谱的自伴算子或单独构成独立的人类可读 RH 证明。一般 Dedekind、Hecke、Artin GRH 与零点单重性仍各需新的论证。

## 三次域的二面体例子 {#sec-ou-appb-cubic-hecke}

上述边界可以用一个具体数域检验。以下为手工推导（`ARGUED`），使用 Milne [Class Field Theory, VIII §10](https://www.jmilne.org/math/CourseNotes/CFT.pdf) 的 Artin $L$ 函数诱导性质。取 $f(x)=x^3-x-1$，$\alpha$ 为其实根，$F=\mathbb Q(\alpha)$。有理根只能为 $\pm1$，二者均非根；故 $f$ 不可约。三次多项式的判别式为

$$
\operatorname{disc}(f)=-4(-1)^3-27(-1)^2=-23.
$$

它平方自由，故整环指数为 $1$，$\mathcal O_F=\mathbb Z[\alpha]$。分裂域 $H$ 的群是 $S_3$：不可约性给出传递性，非平方判别式排除 $A_3$。其二次子域为 $K=\mathbb Q(\sqrt{-23})$；$H/K$ 为循环三次扩张。

唯一可能分歧的有限素数为 $23$。模 $23$ 有 $f=(x-3)(x-10)^2$，而 $23\nmid6$，故在分裂域中的惯性群由一个换位生成。它与 $A_3=\operatorname{Gal}(H/K)$ 交于单位元，所以 $H/K$ 在有限处无分歧；$K$ 只有复无穷处。约化正定本原二元二次型满足 $a\le\sqrt{23/3}<3$；逐项列出恰得 $(1,1,6),(2,1,3),(2,-1,3)$，故 $h_K=3$。类域论于是将 $H$ 识别为 $K$ 的 Hilbert 类域。取任意非平凡类角色 $\psi$，其阶为 $3$；共轭把理想类取逆，故 $\psi^c=\psi^{-1}\ne\psi$。按上面的下降条件，它不是 Dirichlet 角色的范数拉回。

**三次域、Hecke 与 Artin 三种读法。** $S_3$ 在三根上的置换表示分成平凡线与二维标准表示 $\rho$，而 $\rho=\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\psi$。两种二维表示在单位元、换位、三循环上的迹均为 $2,0,-1$，故上述识别成立。Artin 因子化与诱导不变性给出

$$
\zeta_F(s)=\zeta(s)L(s,\rho)
          =\zeta(s)L_K(s,\psi).
$$

先在 $\operatorname{Re}s>1$ 比较 Euler 乘积，再由亚纯延拓延伸；$\psi$ 非平凡，故 Hecke 理论给出 $L_K(s,\psi)$ 的整函数性。为看清未分歧的局部因子，令 $t=p^{-s}$：

| $f$ 模 $p\ne23$ 的不可约因子次数 | Frobenius 型 | $L_p(s,\rho)=\zeta_{F,p}/\zeta_p$ |
| --- | --- | --- |
| $1+1+1$ | 单位元 | $(1-t)^{-2}$ |
| $1+2$ | 换位 | $(1-t^2)^{-1}$ |
| $3$ | 三循环 | $(1+t+t^2)^{-1}$ |

$K$ 中惰性的素数对应换位，其唯一素理想范数为 $p^2$，且 Frobenius 平方为 $1$，给出中间一行。分裂素数对应单位元或三循环；两个素理想上的 $\psi$ 值互逆，给出另两行。

**分歧处不能遗漏。** 在 $23$ 处，$\mathcal O_F=\mathbb Z[\alpha]$ 使上述模素数分解给出两个剩余次数为 $1$ 的素理想，其中一个分歧，故 $\zeta_{F,23}=(1-23^{-s})^{-2}$。在 $K$ 中唯一的素理想 $\mathfrak p=(\sqrt{-23})$ 是主理想，故 $\psi(\mathfrak p)=1$，于是

$$
\frac{\zeta_{F,23}(s)}{\zeta_{23}(s)}
=L_{K,23}(s,\psi)=(1-23^{-s})^{-1}.
$$

也可直接在 Artin 表示上核对。令 $V=\{(z_1,z_2,z_3)\in\mathbb C^3:z_1+z_2+z_3=0\}$，把惯性生成元记为 $(12)$，则 $V^{I_{23}}=\mathbb C(1,1,-2)$。惯性在分解群 $D_{23}$ 中正规，而换位子群在 $S_3$ 中的正规化子就是自身，故 $D_{23}=I_{23}$。Frobenius 在这条不变线上作用为 $1$，于是局部定义给出

$$
L_{23}(s,\rho)
=\det\bigl(1-23^{-s}\rho(\operatorname{Frob}_{23})\mid V^{I_{23}}\bigr)^{-1}
=(1-23^{-s})^{-1}.
$$

这里 $\operatorname{Frob}_{23}$ 表示 $D_{23}/I_{23}$ 的任一提升；只有在惯性不变空间上，其作用才与提升的选择无关。不能把全体二维空间上的换位行列式当作分歧因子。

这里 $F$ 是非正规三次域；六次分裂域则满足 $\zeta_H=\zeta_K L_K(s,\psi)L_K(s,\bar\psi)$。共轭理想具有相同范数，使两个 Hecke 级数相同，但角色本身仍不相等。[LMFDB 的数域条目](https://www.lmfdb.org/NumberField/3.1.23.1)列出同一个三次域的判别式与 Galois 群；其标准多项式 $y^3-y^2+1$ 可由 $y=-1/\alpha$ 得到。

**同一因子的权一模形式。** 这个非阿贝尔例子还可以直接读成一条 $q$ 级数。以下结合经典 Hecke theta 级数理论作手工推导（`ARGUED`），未在本书形式化。令 $\operatorname{Im}z>0$、$q=e^{2\pi iz}$，并记

$$
\begin{aligned}
Q_0(x,y)&=x^2+xy+6y^2,\\
Q_1(x,y)&=2x^2+xy+3y^2,\\
Q_{-1}(x,y)&=2x^2-xy+3y^2,\\
\Theta_Q(z)&=\sum_{(x,y)\in\mathbb Z^2}q^{Q(x,y)}.
\end{aligned}
$$

三种型对应上面列出的三个理想类。每个类中的非零整理想按范数计数的生成函数为相应的 $(\Theta_Q-1)/2$；分母 $2$ 来自单位群 $\{\pm1\}$。选取类的次序使 $\psi$ 的值为 $1,\omega,\omega^2$，其中 $\omega=e^{2\pi i/3}$。代换 $y\mapsto-y$ 给出 $\Theta_{Q_1}=\Theta_{Q_{-1}}$，而 $1+\omega+\omega^2=0$ 消去常数项，故

$$
\begin{aligned}
g(z)&=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}
       \psi(\mathfrak a)q^{N\mathfrak a}\\
&=\tfrac12\bigl(\Theta_{Q_0}+\omega\Theta_{Q_1}
                    +\omega^2\Theta_{Q_{-1}}\bigr)\\
&=\tfrac12\bigl(\Theta_{Q_0}-\Theta_{Q_1}\bigr)
 =\sum_{n\ge1}a_nq^n.
\end{aligned}
$$

Hecke 的 theta 级数定理把非平凡且满足 $\psi^c\ne\psi$ 的无分歧类角色变成归一化尖点新形式：这里权为 $1$，level 为 $23$，特征为 $\chi_K=(\frac{-23}{\cdot})$。它恰是 [LMFDB 的 $23.1.b.a$](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/23/1/b/a/)，也有简洁的乘积式

$$
\begin{aligned}
g(z)&=\eta(z)\eta(23z)
 =q\prod_{n\ge1}(1-q^n)(1-q^{23n}),\\
g(z)&=q-q^2-q^3+q^6+q^8-q^{13}-q^{16}+q^{23}+O(q^{24}).
\end{aligned}
$$

这里 $\eta(z)=q^{1/24}\prod_{n\ge1}(1-q^n)$。乘积恒等式不只靠有限项拟合：eta 乘积的两项模 $24$ 条件均为 $1+23=24$，给出相同的权、level 与特征，在 $\Gamma_0(23)$ 的两个尖点处阶数均为 $1$。该群的指数为 $24$，权一 Sturm 界为 $\lfloor24/12\rfloor=2$；两形式的 $q$、$q^2$ 系数同为 $1,-1$，因此恒等。LMFDB 同时记录了这条 eta 乘积式与 CM 判别式 $-23$。

按上述理想系数定义，在 $\operatorname{Re}s>1$ 有 $L(s,g)=\sum_{n\ge1}a_nn^{-s}=L_K(s,\psi)=L(s,\rho)$，再由解析延拓得到恒等式。权一的算术归一化已经以 $s=1/2$ 为中心，不需要额外平移。对每个 $p\ne23$，局部因子为 $(1-a_pp^{-s}+\chi_K(p)p^{-2s})^{-1}$；$a_p$ 按 $f$ 的三种分解型依次为 $2,0,-1$，与前表一致。在 $23$ 处唯一素理想为主理想，故每个 $r\ge0$ 都有 $a_{23^r}=1$，局部因子仍是 $(1-23^{-s})^{-1}$；特别是展开中的 $a_{23}=1$ 保留了分歧贡献。

**Fricke 对称与正 Mellin 核。** 乘积式还给出本例的一项无条件非消失结论。以下仍为手工推导（`ARGUED`）。[NIST DLMF §23.18(i)](https://dlmf.nist.gov/23.18#i) 的 eta 变换在主值平方根下为 $\eta(-1/z)=\sqrt{-iz}\,\eta(z)$。对 $g$ 的两个因子分别应用，并令 $h(t)=g(it/\sqrt{23})$、$t>0$，得到

$$
\begin{aligned}
g\left(-\frac1{23z}\right)&=-i\sqrt{23}\,z\,g(z),\\
h(1/t)&=t\,h(t).
\end{aligned}
$$

在正虚轴上，eta 乘积的每个因子都为正；相关几何级数收敛使无限乘积严格大于零。因此 $0<h(t)\le e^{-2\pi t/\sqrt{23}}$。反演式还给出 $h(t)\le t^{-1}e^{-2\pi/(\sqrt{23}t)}$，控制 $t\downarrow0$ 的端点。在 $\operatorname{Re}s>1$ 逐项作 Mellin 积分，再用这两个端点界延拓，得到完成函数

$$
\begin{aligned}
\Lambda_g(s)&=\left(\frac{\sqrt{23}}{2\pi}\right)^s
                 \Gamma(s)L(s,g)\\
&=\int_0^\infty h(t)t^{s-1}\,dt\\
&=\int_1^\infty h(t)\bigl(t^{s-1}+t^{-s}\bigr)\,dt.
\end{aligned}
$$

积分在每个复紧集上一致收敛，故定义整函数；第一行在 $\Gamma$ 的极点处按延拓理解。最后一行在 $s\leftrightarrow1-s$ 下不变，因此 $\Lambda_g(s)=\Lambda_g(1-s)$，根数为 $+1$。又因积分被积函数在实 $s=\sigma$ 时严格为正，$\Lambda_g(\sigma)>0$ 对每个实数 $\sigma$ 成立；$\Gamma(\sigma)>0$ 进一步给出 $L(\sigma,g)>0$ 对每个 $\sigma>0$ 成立。特别地，本例在实临界带没有零点，且中心值不为零；这仍未控制非实零点。

把中心移到 Fourier 变量，可以看清正性止于何处。对实数 $u$ 与复数 $w$，置

$$
\begin{aligned}
K_g(u)&=e^{u/2}h(e^u)>0,\qquad K_g(-u)=K_g(u),\\
\Xi_g(w)&=\Lambda_g(1/2+iw)
 =\int_{\mathbb R}K_g(u)e^{iwu}\,du\\
&=2\int_0^\infty K_g(u)\cos(wu)\,du.
\end{aligned}
$$

偶性来自 $h$ 的反演式；$K_g(u)\le\exp(|u|/2-2\pi e^{|u|}/\sqrt{23})$ 保证所有指数矩可积。乘积还能控制核的形状。以下为手工推导（`ARGUED`）。令 $c=2\pi/\sqrt{23}$、$x_n=cn e^u$，并置 $\ell(u)=\log K_g(u)$，则

$$
\begin{aligned}
\ell(u)&=\frac u2-ce^u
 +\sum_{n\ge1}\bigl[\log(1-e^{-x_n})+\log(1-e^{-23x_n})\bigr],\\
\ell''(u)&=-ce^u-\sum_{n\ge1}\bigl[\mathcal C(x_n)+\mathcal C(23x_n)\bigr],\\
\mathcal C(x)&=\frac{x\bigl((x-1)e^x+1\bigr)}{(e^x-1)^2}>0\qquad(x>0).
\end{aligned}
$$

在任意紧 $u$ 区间上，级数及前两阶导数都由多项式乘几何衰减的级数控制，故可逐项求导。恒等式 $\frac{d}{du}\log(1-e^{-x_n})=x_n/(e^{x_n}-1)$ 给出曲率公式；$x-1+e^{-x}>0$（其在 $0$ 处为零而导数在 $x>0$ 为正）给出 $\mathcal C(x)>0$。再用偶性得到全局界

$$
\ell''(u)<-ce^{|u|}<0\qquad(u\in\mathbb R).
$$

因此 $K_g$ 严格对数凹，唯一峰值在 $u=0$，且在 $u>0$ 严格递减。这比正性更强，仍不足以确定 Fourier 零点的位置。一个保留严格对数凹性的比较族可以说明这一点。令 $\varepsilon\ge0$，置

$$
\begin{aligned}
G_\varepsilon(u)&=e^{-(u/8)^2-\varepsilon\cosh u}
                    \bigl(2+\cosh(u/8)\bigr),\\
(\log G_\varepsilon)''(u)
&=\frac1{64}\left[-2+\frac{1+2\cosh(u/8)}{(2+\cosh(u/8))^2}\right]
   -\varepsilon\cosh u\\
&\le-\frac5{192}-\varepsilon\cosh u<0.
\end{aligned}
$$

这里用到 $3(1+2v)\le(2+v)^2$ 对 $v\ge1$ 成立，因为两端之差为 $(v-1)^2$。每个 $G_\varepsilon$ 都严格为正且偶对称；$\varepsilon>0$ 时还双指数衰减。采用 $\widehat G(w)=\int_{\mathbb R}G(u)e^{iwu}\,du$ 的约定，Gaussian 积分在 $\varepsilon=0$ 给出

$$
\begin{aligned}
\widehat G_0(w)&=8\sqrt\pi\,e^{-16w^2}
                  \bigl(2+e^{1/4}\cos(4w)\bigr),\\
w_*&=\frac{\pi+i\operatorname{arcosh}(2e^{-1/4})}{4},\qquad
\widehat G_0(w_*)=0.
\end{aligned}
$$

因 $1<2e^{-1/4}<2$，$w_*$ 是单零点且 $0<\operatorname{Im}w_*<1/2$。对任意固定 $M>0$，$G_0(u)e^{M|u|}$ 可积；$0<G_\varepsilon\le G_0$ 因此保证 $\widehat G_\varepsilon\to\widehat G_0$ 在复紧集上一致收敛。在完全位于 $0<\operatorname{Im}w<1/2$ 的充分小圆盘内孤立 $w_*$，Rouché 定理便保证：所有充分小的 $\varepsilon>0$ 都在该圆盘内保留一个零点。这是存在性论证，没有指定数值 $\varepsilon$。

完成函数 $\Lambda_\varepsilon(s)=\widehat G_\varepsilon(-i(s-1/2))$ 仍为整函数、满足 $s\leftrightarrow1-s$ 的函数方程，且在实轴上严格为正。这个族说明，即使再加上严格对数凹性和双指数衰减，也不能仅凭这些核性质排除带内非实零点。比较族没有保留原 Hecke Euler 乘积；原因子的 GRH 仍须排除 $\Xi_g$ 在 $|\operatorname{Im}w|<1/2$ 中的非实零点。下文把同一缺口写成具体的素数和估计。

**新增解析输入具体是什么？** 仍按手工推导（`ARGUED`），令 $m\ge1$。对 $p\ne23$ 置 $b_\rho(p,m)=\operatorname{Tr}(\rho(\operatorname{Frob}_p)^m)$；在 $p=23$ 则使用上述不变线，置 $b_\rho(23,m)=1$。未分歧系数为

| Frobenius 型 | $b_\rho(p,m)$ |
| --- | --- |
| 单位元 | $2$ |
| 换位 | $1+(-1)^m$ |
| 三循环 | $2$（$3\mid m$），否则 $-1$ |

模形式的 Fourier 系数与这里的幂迹须分清。对 $p\ne23$，Euler 因子的展开给出 $a_{p^2}=a_p^2-\chi_K(p)$，而矩阵的平方迹为 $b_\rho(p,2)=a_p^2-2\chi_K(p)$。例如 $p=5$ 在 $K$ 中惰性，$a_5=0$、$a_{25}=1$，但 $b_\rho(5,2)=2$。因此不能在下式中直接用 $a_{p^m}$ 替换 $b_\rho(p,m)$。

对 $\operatorname{Re}s>1$，Euler 乘积绝对收敛，可逐项取对数导数：

$$
\begin{aligned}
-\frac{L'(s,\rho)}{L(s,\rho)}
&=\sum_p\sum_{m\ge1}\frac{b_\rho(p,m)\log p}{p^{ms}},\\
\Psi_\rho(x)&=\sum_{p^m\le x}b_\rho(p,m)\log p.
\end{aligned}
$$

因而 $23$ 的精确贡献为 $\lfloor\log x/\log23\rfloor\log23$；其他素数的高次幂也不能从恒等式中删去。这给出一个明确的待证目标：若能独立证明对所有 $x\ge2$ 有 $|\Psi_\rho(x)|\le C\sqrt{x}\log^2(23x)$，其中 $C$ 与 $x$ 无关，则分部求和所得

$$
-\frac{L'(s,\rho)}{L(s,\rho)}
=s\int_1^\infty\Psi_\rho(x)x^{-s-1}\,dx
$$

右边在 $\operatorname{Re}s>1/2$ 局部一致绝对收敛，定义全纯函数。它在 $\operatorname{Re}s>1$ 与左边相同，故由亚纯延拓排除整个右半临界带中的零点；Hecke 函数的函数方程再把左半带零点反射到右半带。这里 $L_K(s,\bar\psi)=L_K(s,\psi)$，所以得到的是本例因子的 GRH。这只是说明该估计若获证明会完成哪一步，并未建立估计本身。

**为何不能只按剩余类重写这组权重？** 一次幂的迹在单位元、换位、三循环上为 $2,0,-1$；二次角色 $\chi_K$ 则为 $1,-1,1$，不能区分两种偶置换。例如 $47\equiv599\equiv1\pmod{23}$，但 $f$ 模 $47$ 没有根而模 $599$ 的三个根为 $323,348,527$，故其迹分别为 $-1,2$。事实上任取固定模数 $q\ge1$，令 $A=\mathbb Q(\zeta_q)$。交域 $H\cap A$ 是 $H/\mathbb Q$ 的阿贝尔子扩张，故包含于 $K$。单位元与三循环在该交域上都平凡，所以二者均能与 $\operatorname{Gal}(A/\mathbb Q)$ 的单位元一起提升到 $HA$。对这两个共轭类应用 [Milne, Algebraic Number Theory, Theorem 8.31, p. 147 的 Chebotarev 密度定理](https://www.jmilne.org/math/CourseNotes/ANT.pdf)，得到同一类 $p\equiv1\pmod q$ 内各有无穷多个迹为 $2$ 与 $-1$ 的未分歧素数。因此迹不能由任何固定模数的剩余类决定；有限组固定 Dirichlet 角色的线性组合也不可能精确给出它们。这个障碍针对按同余类重组系数的办法；新的二面体素数和估计仍须另找论证。

**辅助扭曲也可能擦掉目标因子。** [@thm-ou-ch03-quadratic-prime-error] 中的二次掩码提示另一种尝试：比较原表示与二次扭曲，再只观察 $p^m\equiv1\pmod q$ 的项。以下全为手工推导（`ARGUED`）；群论判据、域解释与局部计算不沿用该 Dirichlet 定理的徽章。

令 $C=\mathbb Q(\zeta_q)$、$M/\mathbb Q$ 为二次域，$G=\operatorname{Gal}(HCM/\mathbb Q)$。$\pi:G\to S_3$ 与 $u:G\to\operatorname{Gal}(C/\mathbb Q)$ 为限制映射，$\epsilon=\operatorname{sgn}\circ\pi$，$\eta:G\to\{\pm1\}$ 为固定域为 $M$ 的角色。记标准角色为 $\chi$，置换角色为 $b=1+\chi$。则

$$
\begin{aligned}
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)\chi(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\cap\ker\epsilon\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq KC,\\
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)b(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq C.
\end{aligned}
$$

第一项的必要性只需在两个核的交上取 $m=1$：偶置换的标准迹为 $2$ 或 $-1$，均非零。充分性则把包含关系用于 $g^m$；若 $\pi(g)^m$ 为奇置换，其标准迹已经为零。对置换角色，若 $u(g)=1$ 且 $\pi(g)$ 固定一个字母，$m=1$ 迫使 $\eta(g)=1$；否则它是三循环，取 $m=3$，置换迹为 $3$，而 $\eta(g)^3=\eta(g)$，仍得同一结论。反向把核包含用于 $g^m$ 即可。固定域对应反转包含关系，且 $\ker u\cap\ker\epsilon$ 的固定域为 $KC$，得到两个域条件。这里包括 $m=0$，其掩码恒为零。

现在取 $q=5$，令 $\chi_5=(\frac5{\cdot})$、$M=\mathbb Q(\sqrt{-115})$。$C$ 唯一的二次子域是 $\mathbb Q(\sqrt5)$，所以 $M\not\subseteq C$，但 $\sqrt{-115}=\sqrt{-23}\sqrt5$ 给出 $M\subseteq KC$。其本原角色为 $\eta=\chi_K\chi_5$，导子为 $115$。对 $p\nmid115$，若 $p^m\equiv1\pmod5$，则 $\chi_5(p)^m=1$，故

$$
\begin{aligned}
\eta(p)^m&=\chi_K(p)^m
 =\operatorname{sgn}(\operatorname{Frob}_p^m),\\
(1-\eta(p)^m)b_\rho(p,m)&=0.
\end{aligned}
$$

这保留全部素数幂：换位的偶次幂虽有标准迹 $2$，此时掩码却为零；奇次幂的迹本身为零。完整置换表示仍可留下信号。例如 $11\equiv1\pmod5$，$f$ 模 $11$ 只有根 $6$，故 Frobenius 为换位，$\eta(11)=-1$；标准掩码为 $0$，置换掩码却为 $2$，完全来自平凡线。

**分歧项决定比较的准确形式。** 对任意有限维、有限像复表示 $\sigma$，此处统一定义 $b_\sigma(p,m)=\operatorname{Tr}(\sigma(\operatorname{Frob}_p)^m\mid V_\sigma^{I_p})$。扭曲差在分歧处必须使用两组各自的不变空间，不能把它写成 $(1-\eta(p)^m)b_\rho(p,m)$。标准表示满足 $\rho\otimes\chi_K\simeq\rho$：其角色乘符号后不变，因为奇置换的标准迹为零。因此 $\rho\otimes\eta\simeq\rho\otimes\chi_5$，也包括分歧处。$\chi_5$ 在 $23$ 处无分歧且 $\chi_5(23)=-1$，于是

$$
\begin{aligned}
L_{23}(s,\rho\otimes\eta)&=(1+23^{-s})^{-1},\\
b_\rho(23,m)-b_{\rho\otimes\eta}(23,m)&=1-(-1)^m.
\end{aligned}
$$

$23$ 在模 $5$ 下的阶为 $4$，所以被选中的指数均满足 $4\mid m$，差仍为零。素数 $5$ 的全部幂则被进度条件排除；其原局部因子为 $(1-5^{-2s})^{-1}$，扭曲后因惯性无不变向量而为 $1$。这两处均已逐项处理，并未删除分歧贡献。

因此，对每个实数 $x\ge1$，全素数幂的精确比较为

$$
\begin{aligned}
\Delta_{\sigma,5}^{\eta}(x)
&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \bigl(b_\sigma(p,m)-b_{\sigma\otimes\eta}(p,m)\bigr)\log p,\\
\Delta_{\rho,5}^{\eta}(x)&=0,\qquad
\Delta_{1\oplus\rho,5}^{\eta}(x)=\Delta_{1,5}^{\eta}(x).
\end{aligned}
$$

在 $23$ 处误用 $\eta(23)=0$ 的标量公式，会在标准分量中凭空留下 $\lfloor\log x/(4\log23)\rfloor\log23$；真实的标准扭曲差为零，而这个贡献确实存在于平凡分量。逐项消失也意味着：给两边乘相同的有限和权重，例如 $p^{-m}-x^{-1}$，仍看不见标准分量。这不是原 Dirichlet 余项的主项与归一化常数自动相同的声明。要让这种观测探测二面体因子，至少须排除 $M\subseteq K\mathbb Q(\zeta_q)$，再补上不抵消、素数误差与几何估计；仅让完整置换掩码非零还不够。

这个例子在三次 Dedekind、虚二次 Hecke、二维二面体 Artin 与权一模形式四种语言中指向同一个尚需零点控制的因子。在开临界带内两因子均全纯，故 $\zeta_F$ 的零点重数等于 $\zeta$ 与 $L_K(s,\psi)$ 的重数之和；已有 Dirichlet GRH 只控制前者。模形式的构造与上述恒等式并未解决这个新因子的 GRH，也不解决一般 Hecke/Dedekind/Artin GRH、零点单重性或独立人类证明问题。
