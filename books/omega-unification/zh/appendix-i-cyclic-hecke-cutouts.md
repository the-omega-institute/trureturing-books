# I.2.2 循环类域与有限阶 Hecke 的零点边界 {#sec-ou-appb-cyclic-cutout}

[I.2 的范数下降边界](appendix-b-hecke-frontier.md)留下一个自然问题：固定数域上的有限阶 Hecke GRH 与 Dedekind GRH 究竟怎样相连？以下是经典手工推导（`ARGUED`），循环类域使用 [Milne, Class Field Theory, V, Theorems 5.3、5.5 与 Corollary 5.6](https://www.jmilne.org/math/CourseNotes/CFT.pdf)，诱导性质使用 VIII §10。全文使用解析延拓后的普通 L 函数。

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

## 形式化边界

本节是类域论与解析延拓的手工论证。Mathlib 以总化理想 `LSeries` 定义的 `NumberField.dedekindZeta`，以及导入的 Hecke 理论在 $s=1$ 附近的实变量延拓，本身尚未提供这里所需的复临界带延拓。因此本节不增加冻结 GID 或 `LEAN ✓` 徽章；未来形式化必须先补上这项延拓 API，才能在 Lean 中复用乘积论证。
