# I.2.3 循环类域与有限阶 Hecke 的零点边界 {#sec-ou-appb-cyclic-cutout}

[紧凑证明的认证基线与证据边界](appendix-i.md#sec-ou-appi-sota)覆盖 Dirichlet 角色；把基域扩展到一般数域需要另外的论证。 [I.2 的范数下降边界](appendix-b-hecke-frontier.md)留下一个自然问题：固定数域上的有限阶 Hecke GRH 与 Dedekind GRH 究竟怎样相连？以下是经典手工推导（`ARGUED`），循环类域使用 [J. S. Milne（2020），Class Field Theory，v4.03，V，Theorems 5.3、5.5 与 Corollary 5.6，pp. 178–179](https://www.jmilne.org/math/CourseNotes/CFT.pdf)，诱导性质使用 VIII §10，p. 262。全文使用解析延拓后的普通 L 函数。

## 角色确定其循环域

对亚纯延拓的函数 $F$，记 $\operatorname{ZL}(F)$ 为：每个满足 $0<\operatorname{Re}\rho<1$ 的零点 $\rho$ 都满足 $\operatorname{Re}\rho=1/2$。固定数域 $K$。令 $C_K$ 为 idele 类群，$\psi:C_K\to\mathbb C^\times$ 是恰有 $n$ 阶的连续有限阶角色。其像是 $n$ 阶循环群，故核是指数为 $n$ 的开子群。类域论把这个核识别为循环扩张 $L_\psi/K$ 的范数子群，满足

$$
\operatorname{Gal}(L_\psi/K)\simeq C_n,
\qquad [L_\psi:K]=n.
$$

若 $\psi$ 经另一阿贝尔扩张分解，该扩张的范数子群包含于 $\ker\psi$，因此按反向包含对应，它包含 $L_\psi$。这就是该角色切出的最小循环域。它诱导的 $G$ 上角色忠实，所以全部 $G$ 角色恰为 $\psi^j$，$0\le j<n$。实处的符号角色也包括在内，定义模数须保留无穷处。

## 完整局部因子与 ζ 乘积

置 $G=\operatorname{Gal}(L_\psi/K)$。对 $K$ 的有限素理想 $\mathfrak p$，令 $I$ 为阶为 $e$ 的惯性子群，$f$ 为剩余次数，$g=[L_\psi:K]/(ef)$ 为上方素理想数。Frobenius 属于 $G/I$，每个在 $I$ 上平凡的角色在它上面都有良定义的值。保留本原角色与全部分歧 Euler 因子，局部行列式恒等式为

$$
\prod_{\substack{\chi\in\widehat{\operatorname{Gal}(L_\psi/K)}\\\chi\vert_I=1}}
 \bigl(1-\chi(\operatorname{Frob}_{\mathfrak p})\,(N\mathfrak p)^{-s}\bigr)
   =\bigl(1-(N\mathfrak p)^{-fs}\bigr)^g.
$$

置 $T=(N\mathfrak p)^{-s}$，令 $P$ 为 $G/I$ 上的 Frobenius 平移。这个置换由 $g$ 个长度为 $f$ 的循环构成，每个循环对 $\det(1-TP)$ 贡献 $1-T^f$。Fourier 本征线恰对应在 $I$ 上平凡的角色，给出左端。角色若在 $I$ 上非平凡，便无惯性不变向量，局部因子为 $1$。这逐处证明了恒等式，包括分歧素数，而非删去这些素数。先在 $\operatorname{Re}s>1$ 逐素数相乘，再作延拓，得到

$$
\zeta_{L_\psi}(s)=\prod_{j=0}^{n-1}L_K(s,\psi^j).
$$

## 全纯性排除抵消

经典 Hecke 解析延拓（Milne VIII §10 引用的 Tate 论文）使每个因子在开临界带内全纯：平凡幂是 $\zeta_K$，非平凡有限阶角色的 Hecke $L$ 函数是整函数。因此局部 Taylor 阶数相加，

$$
m_{\zeta_{L_\psi}}(\rho)=\sum_{j=0}^{n-1}m_{L_K(\psi^j)}(\rho),
$$

由 $\operatorname{Re}s>1$ 的 Euler 乘积，各因子不恒为零，所以这些阶数都是有限非负整数。因此零点不会被抵消隐藏。仅有亚纯分解则不够：$(s-\rho)(s-\rho)^{-1}=1$ 通过极点隐藏了一个因子的零点。于是

$$
\operatorname{ZL}(\zeta_{L_\psi})
\Longleftrightarrow
\bigl[\forall j\in\{0,\ldots,n-1\},\ \operatorname{ZL}(L_K(\cdot,\psi^j))\bigr].
$$

在零点位置的层次，共轭把 $j$ 与 $n-j$ 配对，所以只须核对 $0\le j\le\lfloor n/2\rfloor$；但在同一个复自变量处要求两个函数相等是更强的对称性，并非自动成立。$n=1$ 时 $L_\psi=K$。平凡幂不可删去：它记录基域的 Dedekind ζ 函数。

因此，对每个固定 $K$，有

$$
\bigl[\operatorname{ZL}(L_K(\cdot,\psi))\text{ 对每个有限阶 }\psi\bigr]
\Longleftrightarrow
\bigl[\operatorname{ZL}(\zeta_L)\text{ 对每个有限循环 }L/K\text{，包括 }L=K\bigr].
$$

正向对每个循环扩张使用上面的乘积，反向取 $\psi$ 的循环切出。将 $K$ 量化到所有数域，便得到所有数域的 Dedekind GRH 与所有数域的有限阶 Hecke GRH 等价。这是经典 `ARGUED` 约化，不是对任一开放断言的证明，也不涉及一般无限阶 Hecke 角色或高秩自守函数。

## 阿贝尔情形与剩余三次例子

特别地，每个 $\mathbb Q$ 上的有限**阿贝尔**扩张都可作为冻结 Dirichlet 族的书面推论：把其 Galois 群的正则表示分解为角色线，对应的完整 Hecke 因子就是本原 Dirichlet $L$ 函数。上面的局部行列式论证也适用于这个阿贝尔群。冻结的 [Dirichlet 零点位置定理](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)控制各个因子；整体 Dedekind 推论仍为 `ARGUED`。任意基域上的循环扩张未必在 $\mathbb Q$ 上阿贝尔，故一般 Dedekind、Hecke 或 Artin GRH 仍未闭合。

[已有三次例子](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke)把剩余边界具体化。对 $f(x)=x^3-x-1$，分裂域 $H$ 含有 $K=\mathbb Q(\sqrt{-23})$，且 $H/K$ 是循环三次扩张；取阶为 $3$ 的非平凡类角色 $\psi$。共轭保持理想范数并交换 $\psi$ 与 $\psi^{-1}$，所以

$$
\zeta_H(s)=\zeta_K(s)L_K(s,\psi)^2.
$$

I.2 的书面 Dirichlet 分解已经覆盖二次因子 $\zeta_K$；新因子 $L_K(s,\psi)$ 正是尚未约化的二面体前沿。它的零点控制仍为 `OPEN`。这项约化同样未解决 ζ 零点单重性或独立完整的人类可读 RH 证明。
## A5 扩张中的单个二次 Hecke 检测器

循环割出也能发生在非交换扩张的中间域上。设 $M/k$ 是伽罗瓦群为 $A_5$ 的有限数域扩张，取 Klein 四元子群 $V$ 及其任一非平凡二次特征 $\psi$。令 $F=M^V$、$E=M^{\ker\psi}$，则 $[F:k]=15$、$[E:k]=30$，而 $E/F$ 是二次扩张。类域论把 $\psi$ 识别为 $F$ 上的有限阶 Hecke 特征。记

$$
H(s)=L_F(s,\psi),\qquad R(s)=\frac{\zeta_M(s)}{\zeta_k(s)}.
$$

这里的商首先是亚纯函数的恒等式；基域零点处须解析延拓，不能把它解释为逐点除法。下面说明 $R$ 在开临界带内全纯，且与 $H$ 有完全相同的零点集合。这是沿用上文全局类域论与诱导理论的手工推导（`ARGUED`），不假设不可约 Artin 函数全纯。

按 $(1,\chi_3,\chi'_3,\chi_4,\chi_5)$ 排列 $A_5$ 的不可约特征，其次数为 $(1,3,3,4,5)$，在二阶元素上的值为 $(1,-1,-1,0,1)$。由于 $\psi$ 在 $V$ 的三个非单位元上的和为 $-1$，Frobenius 互反给出

$$
\left\langle\chi\vert_V,\psi\right\rangle
=\frac{\chi(1)-\chi(2A)}4,
\qquad \eta=\operatorname{Ind}_V^{A_5}\psi=(0,1,1,1,1).
$$

所以三个非平凡 $\psi$ 给出同一诱导特征，进而给出同一完整 $H$。其余所需诱导行可逐项用 $|J|^{-1}\sum_{g\in J}\chi(g)\overline{\theta(g)}$ 计算：

| 记号 | 从子群诱导的特征 | 不可约重数向量 |
| :--- | :--- | :--- |
| $P$ | $\operatorname{Ind}_{A_4}^{A_5}1$ | $(1,0,0,1,0)$ |
| $Q$ | $\operatorname{Ind}_{S_3}^{A_5}\mathrm{sgn}$ | $(0,1,1,1,0)$ |
| $T$ | $\operatorname{Ind}_{A_4}^{A_5}\omega$ | $(0,0,0,0,1)$ |
| $D$ | $\operatorname{Ind}_{D_5}^{A_5}\mathrm{sgn}$ | $(0,1,1,0,0)$ |
| $U$ | $\operatorname{Ind}_{C_5}^{A_5}\lambda$ | $(0,1,0,1,1)$ |
| $W$ | $\operatorname{Ind}_{C_5}^{A_5}\lambda^2$ | $(0,0,1,1,1)$ |

这里 $D_5$ 的阶为十，$\omega$ 是 $A_4/V$ 的非平凡三次特征；选择 $C_5$ 的忠实特征 $\lambda$ 并标记两个三维特征，使 $U$ 具有表中向量。同一字母也表示该诱导特征的完整 $L$ 函数。$P$ 是五次中间域的 Dedekind $\zeta$，其余五个来自非平凡一维特征的 Hecke 函数均为整函数；故它们在开临界带内全纯，且由右半平面的 Euler 乘积知它们不恒为零。

这些等式保留每个分歧素位。具体地，局部因子为 $\det(1-X\operatorname{Fr}_v\mid W_0^{I_v})^{-1}$，其中 $X=(Nv)^{-s}$，$W_0$ 是相应表示。取惯性不变量后，把诱导表示按上方素理想分块；Frobenius 的每个剩余次数为 $f$ 的循环给出 $\det(1-X^f A_v)$，其中 $A_v$ 是该块上的局部 Frobenius。这正是上方素位的因子，包括不变量空间为零的情形。于是全 Euler 乘积在 $\operatorname{Re}s>1$ 相等，再由亚纯延拓得到全局恒等式。不能删掉分歧因子后直接作此结论。

正则特征为 $(1,3,3,4,5)$。将表中向量相加，先得 $\eta=Q+T$，再得下列解析恒等式：

$$
\begin{aligned}
H&=QT, & R&=H^2UWT,\\
H^5&=RDQ, & \zeta_M&=PQ^3T^5.
\end{aligned}
$$

第二个等式使 $R$ 在临界带内全纯；第二、三个等式合起来说明 $R$ 与 $H$ 的零点集合相同。更精确地，对任意带内点 $\rho$，设 $a=\operatorname{ord}_\rho\zeta_k$、$h=\operatorname{ord}_\rho H$、$r=\operatorname{ord}_\rho R$，则它们均为有限非负整数，且

$$
\max(2h,3h-a)\le r\le5h.
$$

由 $R=H^2UWT$ 和 $H^5=RDQ$ 得 $2h\le r\le5h$。再令 $p,q,t$ 分别为 $P,Q,T$ 在 $\rho$ 的非负阶数，由 $h=q+t$ 与 $a+r=p+3q+5t$ 得 $a+r-3h=p+2t\ge0$。最后，$\zeta_M=\zeta_kR$ 是两个全纯函数的乘积，故按上文的零点位置记号，

$$
\operatorname{ZL}(\zeta_M)
\Longleftrightarrow
\operatorname{ZL}(\zeta_k)\ \text{and}\ \operatorname{ZL}(H).
$$

当 $k=\mathbb Q$ 时，[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供基域条件；剩余输入是次数十五数域 $F$ 上这个二次 Hecke 函数的零点位置。$F/\mathbb Q$ 非正规，正规闭包为 $M$，所以 $E/F$ 循环并不把 $H$ 变成有理数域上的 Dirichlet 函数。该归约只把检测对象缩到一个函数，未证明它的 GRH。一般基域的 $\zeta_k$ 条件仍须另给；此论证也不证明 Artin 全纯性、零点单重性或独立完整的人类可读 RH 证明。

## 二次检测函数的分歧代价 {#sec-ou-appb-a5-ramification}

用五次子域的判别式，可以定量限制上述十五次域上的二次 Hecke 输入，而不假设其零点位置。继续使用该二次构造，令 $E_5=M^{A_4}$、$F_{20}=M^{C_3}$，并以 $D_X$ 表示数域 $X$ 的正绝对判别式。以下为手工推导（`ARGUED`）；所用导子与判别式公式见 [J.-P. Serre（1979），Local Fields，VI §§2–3](https://doi.org/10.1007/978-1-4757-5673-9)。有限算术导子 $q_H=D_FN_{F/\mathbb Q}\mathfrak f_F(\psi)$ 包含 Hecke 基域的判别式；结论是

$$
\begin{aligned}
q_H&=\frac{D_E}{D_F}=\frac{D_{F_{20}}}{D_{E_5}},\\
D_{E_5}^3&\le q_H\le\frac{D_{E_5}^5}{D_k^{10}},\\
D_{E_5}^4&\le D_{F_{20}}\le\frac{D_{E_5}^6}{D_k^{10}}.
\end{aligned}
$$

这里 $E/F$ 仍是前述相对次数为二的扩张，$[E:k]=30$、$[F:k]=15$。为证明这些界，令 $\pi=\operatorname{Ind}_{A_4}^{A_5}1$ 为五点置换表示，$\eta=\operatorname{Ind}_V^{A_5}\psi$ 为二次检测表示。两者的角色值为

| 元素阶 | $1$ | $2$ | $3$ | $5$ |
| --- | ---: | ---: | ---: | ---: |
| $\pi$ | 5 | 1 | 2 | 0 |
| $\eta$ | 15 | -1 | 0 | 0 |

两个五循环共轭类给出相同的列。$\pi$ 的值直接数不动点；对 $B=\ker\psi$，由 $\operatorname{Ind}_B1=\operatorname{Ind}_V1+\eta$，把三十点和十五点陪集置换角色相减即得 $\eta$ 一行，其两行分别为 $(30,2,0,0)$ 与 $(15,3,0,0)$。

对任意子群 $J\le A_5$，令 $n_j(J)$ 数其中阶为 $j$ 的元素，$a_J=15-\dim\eta^J$、$b_J=5-\dim\pi^J$。角色平均给出精确恒等式

$$
a_J-3b_J=\frac{4n_2(J)+6n_3(J)}{|J|},\qquad
5b_J-a_J=\frac{4n_2(J)+10n_5(J)}{|J|}.
$$

两式右端非负。第一式为零当且仅当 $J=1$ 或 $J\simeq C_5$；第二式为零当且仅当 $J=1$ 或 $J\simeq C_3$：排除其他元素阶后，Cauchy 定理和 $|J|\mid60$ 即得此分类。

在 $k$ 的有限分歧素点 $v$，取 $M$ 的一个完备化中的实际下编号分歧群 $G_i$，其中 $G_0$ 为惯性群。表示 $W$ 的导子指数为

$$
a_v(W)=\sum_{i\ge0}\frac{|G_i|}{|G_0|}\operatorname{codim}W^{G_i}.
$$

只有有限多个项非零。对每个 $G_i$ 使用上述两式，按这个正权重求和，便得 $3a_v(\pi)\le a_v(\eta)\le5a_v(\pi)$。这保留了所有高阶分歧群，因而也适用于野分歧。未分歧素点的两个导子指数均为零。由 $i=0$ 项权重为一以及 $G_i\le G_0$，下界取等当且仅当惯性为 $C_5$，上界取等当且仅当惯性为 $C_3$，不受分歧深度影响。

导子—判别式公式把 $\mathfrak f_k(\pi)$ 识别为相对判别式理想 $\mathfrak d_{E_5/k}$；逐素点指数界遂给出更强的整理想整除关系

$$
\mathfrak d_{E_5/k}^{\,3}\mid\mathfrak f_k(\eta)
\mid\mathfrak d_{E_5/k}^{\,5}.
$$

置换表示分解 $\operatorname{Ind}_{C_3}1=\eta+\pi$ 与 $\operatorname{Ind}_B1=\eta+\operatorname{Ind}_V1$ 可由角色表核对。对其应用同一导子公式与可加性，再由 $D_X=D_k^{[X:k]}N_{k/\mathbb Q}\mathfrak d_{X/k}$，得到

$$
q_H=D_k^{15}N_{k/\mathbb Q}\mathfrak f_k(\eta),\qquad
D_{E_5}=D_k^5N_{k/\mathbb Q}\mathfrak d_{E_5/k}.
$$

等式 $q_H=D_E/D_F$ 也可直接由二次扩张的导子—判别式公式得到。两个整理想商的范数分别为 $q_H/D_{E_5}^3$ 与 $D_{E_5}^5/(D_k^{10}q_H)$，都是正整数。因此不仅有上述不等式，还有 $D_{E_5}^3\mid q_H$ 与 $D_k^{10}q_H\mid D_{E_5}^5$。全局下界取等，当且仅当每个有限分歧素点的惯性均为 $C_5$；上界取等，当且仅当均为 $C_3$。有限处全不分歧时，两条件均真且两端相同。

常数 $3$ 与 $5$ 在局部意义下最优：驯惯性 $C_5$ 的 $(a_v(\eta),a_v(\pi))=(12,4)$，驯惯性 $C_3$ 的该对为 $(10,2)$。例如 $\mathbb Q_{11}(\sqrt[5]{11})/\mathbb Q_{11}$ 与 $\mathbb Q_7(\sqrt[3]{7})/\mathbb Q_7$ 就是这样的循环驯扩张；Hensel 提升给出所需单位根，Eisenstein 判别给出次数。此处未断言存在同时实现全局端点的 $A_5$ 数域。这些仅是独立于 GRH 的导子与判别式比较，不给出运行时间、Artin 全纯性或任何新零点定理。

## 十二次中间域上的两个五阶 Hecke 输入 {#sec-ou-appb-a5-quintic-cutout}

循环切出也可以位于非可解扩张内部。[次数二十的 A5 比较](appendix-i-a5-positive-factors.md)以一个子域 ζ 为输入；改取五阶子群，可把中间域的相对次数降到十二，但须控制两个 Hecke 函数。以下仍为使用上述经典诱导与全纯性的手工推导（`ARGUED`），不是新的 GRH 证明。

令 $M/k$ 为数域的有限 Galois 扩张，群为 $G=A_5$。取 $C_5=\langle c\rangle$，其中 $c=(0\,1\,2\,3\,4)$，令 $F=M^{C_5}$，并把忠实角色 $\psi$ 视为 $F$ 上对应的本原有限阶 Hecke 角色。于是

$$
[F:k]=12,\qquad [M:F]=5,\qquad
Z=\zeta_F,\quad U=L_F(\cdot,\psi),\quad V=L_F(\cdot,\psi^2).
$$

偶置换 $w=(1\,4)(2\,3)$ 满足 $wcw^{-1}=c^{-1}$，在 $F$ 上诱导保持绝对理想范数的自同构。类域互反律的等变性及完整 Euler 乘积的重排给出同一自变量处的相等：

$$
L_F(s,\psi)=L_F(s,\psi^4),\qquad
L_F(s,\psi^2)=L_F(s,\psi^3),\qquad
\zeta_M=ZU^2V^2.
$$

先在绝对收敛半平面证明，再作延拓。正规化子的角色轨道为 $\{0\},\{1,4\},\{2,3\}$，不把 $U$ 与 $V$ 识别；仅用复共轭还会共轭自变量。前面的局部行列式证明保留全部分歧素数：若 $t=(N\mathfrak p)^{-s}$，局部分母为 $(1-t^f)^{5/(ef)}$；完全分歧时为 $1-t$。

**子域 ζ 无需另加零点假设。** 将基域因子单列，置 $R=\zeta_M/\zeta_k$、$K=UV$。商表示延拓的亚纯芽，包含可去奇点处的延拓值。取 $A\simeq A_4$、$D_5\le G$，令 $\omega$ 为 $A/V_4$ 的非平凡三次角色，$\epsilon$ 为阶十的 $D_5$ 的符号角色，并记 $P=\zeta_{M^A}$、$T=L_{M^A}(\cdot,\omega)$、$D=L_{M^{D_5}}(\cdot,\epsilon)$。按不可约角色的维数排序，诱导重数为：

| 函数或表示 | $1$ | $\chi_3$ | $\chi_3'$ | $\chi_4$ | $\chi_5$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $P$ | 1 | 0 | 0 | 1 | 0 |
| $T$ | 0 | 0 | 0 | 0 | 1 |
| $D$ | 0 | 1 | 1 | 0 | 0 |
| $U$ | 0 | 1 | 0 | 1 | 1 |
| $V$ | 0 | 0 | 1 | 1 | 1 |
| 正则表示 | 1 | 3 | 3 | 4 | 5 |

前两行已在次数二十的比较中按角色平均算出。对五阶子群，$\chi_3,\chi_3',\chi_4,\chi_5$ 的限制分别为 $1+\psi+\psi^4$、$1+\psi^2+\psi^3$、$\psi+\psi^2+\psi^3+\psi^4$、$1+\psi+\psi^2+\psi^3+\psi^4$，故互反律给出两条五阶角色的行。$D_5$ 有五个对合及四个非平凡五阶元素；对符号角色作平均，得到 $D$ 的行。逐行相加可核对完整恒等式

$$
R=K^2DT,\qquad \zeta_k^2K^3=RP^2T.
$$

相同角色给出同构复表示；上述惯性不变空间行列式论证在分歧处同样适用。因此这些是完整 L 函数恒等式。非平凡有限阶 Hecke 因子为整函数，$P,\zeta_k$ 在开临界带内全纯，第一式还给出 $R$ 的全纯性。Euler 乘积保证它们不恒为零。对带内任一点 $\rho$，令 $a,u,v,r$ 分别为 $\zeta_k,U,V,R$ 的非负零点阶数，置 $n=u+v$。于是

$$
\begin{aligned}
r&=2n+\operatorname{ord}_\rho D+\operatorname{ord}_\rho T,\\
2a+3n&=r+2\operatorname{ord}_\rho P+\operatorname{ord}_\rho T,\\
2n&\le r\le3n+2a.
\end{aligned}
$$

在每个离线点，三个输入非零给出 $a=n=0$，继而 $r=0$。反向由全纯正乘积 $\zeta_M=\zeta_kR$ 及下界，得到基域和两个 Hecke 因子均非零。因此

$$
\operatorname{ZL}(\zeta_M)
\Longleftrightarrow
\operatorname{ZL}(\zeta_k)\land\operatorname{ZL}(U)\land\operatorname{ZL}(V).
$$

这没有假定不可约 Artin 因子的全纯性。$K$ 是两个 Hecke 函数的乘积，不是单个线性角色的 Hecke 函数；这里也没有导子或运行时间的比较。当 $k=\mathbb Q$ 时，冻结的 [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供基域输入。$F$ 的正规闭包为 $M$，因为单群 $A_5$ 中 $C_5$ 的核交平凡；所以“在十二次域上循环”不把这两个新输入变成有理 Dirichlet 家族。$U,V$ 的零点控制仍为 `OPEN`；一般 Dedekind、Hecke、Artin GRH、临界线上的 Artin 极点、零点单重性与独立完整的人类 RH 证明仍各有其边界。

[I.2.5](appendix-i-a5-orders-and-pick-tests.md) 给出锐利的阶数范围，以及精确与带噪的极点检验。
