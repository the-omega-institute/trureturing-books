# I.2.3 循环类域与有限阶 Hecke 的零点边界 {#sec-ou-appb-cyclic-cutout}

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

## 一个 A5 扩张的单个 ζ 检测器 {#sec-ou-appb-a5-cubic-detector}

非可解扩张也有一个只需单个 Dedekind ζ 零点条件的精确约化。以下仍为手工推导（`ARGUED`），使用完整 Artin 诱导与经典 Hecke 全纯性，不假定 Artin 整函数猜想。设 $M/k$ 为 Galois 群为 $G=A_5$ 的数域扩张，取三阶子群 $C$，置 $F_3=M^C$，于是 $[F_3:k]=20$。关键是把 $\zeta_{F_3}$ 与 $\zeta_M$ 都写成相同的全纯因子的正整数幂乘积。

取子群 $A\simeq A_4$、$B\simeq S_3$，置 $E=M^A$、$J=M^B$。令 $\omega$ 为 $A/V_4$ 的非平凡三次角色，$\epsilon$ 为 $B/C_3$ 的非平凡符号角色；由类域论，将其视为 $E$、$J$ 上对应的有限阶 Hecke 角色。记

$$
P=\zeta_E,\qquad Q=L_J(\cdot,\epsilon),\qquad
T=L_E(\cdot,\omega),\qquad Z_3=\zeta_{F_3}.
$$

在开带 $S=\{s:0<\operatorname{Re}s<1\}$ 内，$P$ 全纯，$Q,T$ 为整函数；它们的 Euler 乘积保证其不恒为零。将五个不可约角色按维数记为 $1,\chi_3,\chi_3',\chi_4,\chi_5$。Frobenius 互反律给出下表；$\lambda$ 为 $C$ 的任意非平凡角色。

| 诱导角色 | $1$ | $\chi_3$ | $\chi_3'$ | $\chi_4$ | $\chi_5$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $\operatorname{Ind}_A^G1$ | 1 | 0 | 0 | 1 | 0 |
| $\operatorname{Ind}_B^G\epsilon$ | 0 | 1 | 1 | 1 | 0 |
| $\operatorname{Ind}_A^G\omega$ | 0 | 0 | 0 | 0 | 1 |
| $\operatorname{Ind}_C^G1$ | 1 | 1 | 1 | 2 | 1 |
| $\operatorname{Ind}_C^G\lambda$ | 0 | 1 | 1 | 1 | 2 |
| 正则角色 | 1 | 3 | 3 | 4 | 5 |

这些行可直接由角色平均核对：$A_4$ 含三个二阶元与八个三循环，$\omega$ 在 $V_4$ 上为 $1$，在两个各含四元的三循环类上分别取三次单位根及其逆；$S_3$ 含三个二阶元与两个三循环，$\epsilon$ 在前者取 $-1$、后者取 $1$。前面三行之和是第四行，以系数 $1,3,5$ 相加则是正则行。第五行对两种非平凡 $\lambda$ 相同。因此完整 Artin 因子化给出

$$
\begin{aligned}
Z_3&=PQT,\\
U_3:=L_{F_3}(\cdot,\lambda)&=QT^2,\\
\zeta_M&=PQ^3T^5=Z_3U_3^2.
\end{aligned}
$$

这里两种三次 Hecke 函数相等，依据是诱导角色相同。所有等式保留分歧素数：对表示 $V$，局部因子按惯性不变空间定义为 $\det(1-(N\mathfrak p)^{-s}\operatorname{Fr}_{\mathfrak p}\mid V^{I_{\mathfrak p}})^{-1}$。诱导空间的各素理想块取惯性不变空间后，Frobenius 作长度为剩余次数 $f$ 的循环，绕回映射记为 $D$；相应行列式是 $\det(1-t^fD)$。这包括不变空间为零的情形。先在 $\operatorname{Re}s>1$ 比较完整 Euler 乘积，再由亚纯延拓得到上述等式。

固定 $\rho\in S$，令 $x,y,h$ 分别为 $P,Q,T$ 的阶数，$z=\operatorname{ord}_\rho Z_3$，$m=\operatorname{ord}_\rho\zeta_M$。全纯性给出 $x,y,h\ge0$，因此

$$
\begin{aligned}
z&=x+y+h,&m&=x+3y+5h,\\
0&\le z\le m\le5z,&m-z&=2y+4h.
\end{aligned}
$$

特别地，$z=0$ 当且仅当 $m=0$，从而 $\operatorname{ZL}(Z_3)\Longleftrightarrow\operatorname{ZL}(\zeta_M)$。辅助函数 $U_3$ 不再需要独立的零点位置条件；非循环子群给出的正乘积分解提供了这一步。不能仅从循环乘积中删去 $U_3$：虚角色阶数向量 $(0,1,1,-1,0)$ 的所有循环限制重数非负，且 $z=0,m=2$，却使 $\operatorname{Ind}_A^G1$ 的阶数为 $-1$，违反中间域 ζ 的全纯性。

这些界在局部阶数观测模型中是锐的，不声称实际算术零点取到端值。平凡角色与 $\chi_5$ 分别给出 $m/z=1,5$。更精确地，允许每个子群线性角色所诱导的 Hecke 阶数均非负时，整数投影恰为 $z\ge0$、$z\le m\le5z$、$m\equiv z\pmod2$：给定这样的 $(z,m)$，取 $t=(m-z)/2$、$h=\max(0,t-z)$、$y=t-2h$、$x=z-y-h$；三者非负，真正的角色 $x\cdot1+y\chi_3'+h\chi_5$ 实现它。若 $\zeta_k(\rho)\ne0$，还有 $2z\le m$：写 Artin 阶数为 $(a,b,c,d,e)$，则 $a=0$，而二面体子群 $D_5$ 的符号角色诱导为 $\chi_3+\chi_3'$，Hecke 全纯性给出 $b+c\ge0$，于是 $m-2z=b+c+3e\ge0$。纯角色 $\chi_4$ 使此下界取等。

次数二十的最小性也只限于这个单个中间域 ζ 的通用阶数观测模型。$A_5$ 的子群分类给出所有小于二十的指数 $1,5,6,10,12,15$；对应不变维数行分别为 $(1,0,0,0,0)$、$(1,0,0,1,0)$、$(1,0,0,0,1)$、$(1,0,0,1,1)$、$(1,1,1,0,1)$、$(1,0,0,1,2)$。除指数十二缺少 $\chi_4$ 外，其余均缺少三维角色。取该真正不可约角色作阶数向量，所有子群线性角色读数非负，但该 ζ 阶数为零、正则阶数为正。这不是实际数域反例，也不比较其他解析方法、导子或计算成本。$k=\mathbb Q$ 时，$C$ 的核交平凡，$F_3$ 的正规闭包是 $M$；它的零点位置仍是已证 Dirichlet 族以外的开放输入。

## 一个 A5 扩张与三个 Hecke 函数 {#sec-ou-appb-a5-quintic-cutout}

五次切出提供另一种取舍：中间域的相对次数从二十降到十二，但保留三个函数的零点条件。以下仍为手工推导（`ARGUED`）。对同一个 $A_5$ 扩张 $M/k$，取 $C_5=\langle c\rangle$，其中 $c=(0\,1\,2\,3\,4)$，令 $F=M^{C_5}$，则 $[F:k]=12$，而 $M/F$ 为循环五次扩张。把 $C_5$ 的忠实角色 $\psi$ 视为 $F$ 上对应的本原有限阶 Hecke 角色，记

$$
Z(s)=\zeta_F(s),\qquad
U(s)=L_F(s,\psi),\qquad V(s)=L_F(s,\psi^2).
$$

偶置换 $w=(1\,4)(2\,3)$ 满足 $wcw^{-1}=c^{-1}$，故在 $F$ 上诱导一个 $k$ 自同构。它保持理想的绝对范数，并共轭惯性与 Frobenius；类域互反律的等变性把 $\psi$ 送到 $\psi^{-1}$。在绝对收敛半平面按此自同构重排完整 Euler 乘积，再作解析延拓，得到同一 $s$ 处的恒等式

$$
\begin{aligned}
L_F(s,\psi)&=L_F(s,\psi^4),\\
L_F(s,\psi^2)&=L_F(s,\psi^3),\\
\zeta_M(s)&=Z(s)U(s)^2V(s)^2.
\end{aligned}
$$

这里的相等依赖正规化子作用；仅由复共轭只能得到同时共轭 $s$ 的关系。正规化子在角色上的轨道是 $\{0\},\{1,4\},\{2,3\}$，不把 $U$ 与 $V$ 识别。上面的局部行列式证明保留全部分歧处：对 $F$ 的素理想，令 $t=(N\mathfrak p)^{-s}$，局部分母为 $(1-t^f)^{5/(ef)}$；完全分歧时 $e=5,f=1$，分母恰为 $1-t$。

三个因子在 $S=\{s:0<\operatorname{Re}s<1\}$ 内全纯，且不恒为零，故零点阶数满足

$$
m_{\zeta_M}(\rho)=m_Z(\rho)+2m_U(\rho)+2m_V(\rho).
$$

右侧各项非负，因此 $\operatorname{ZL}(\zeta_M)$ 当且仅当 $\operatorname{ZL}(Z),\operatorname{ZL}(U),\operatorname{ZL}(V)$ 同时成立。若 $k=\mathbb Q$，$F$ 为十二次域，其正规闭包是 $M$：$C_5$ 的核交是单群 $A_5$ 的真正规子群，因而平凡。于是这三个函数仍在已证 Dirichlet 家族之外；“在 $F$ 上循环”并不意味着“在 $\mathbb Q$ 上阿贝尔”。

## Artin 零极点的离线排除与线上障碍

单个三次切出 ζ 条件与上述三个五次切出条件，还都等价于 Artin 因子的精确边界。对 $A_5$ 的不可约角色 $\chi$，令 $\mathcal A_\chi(s)=L_k(s,\chi)$ 为通常的 Artin 函数，使用 Brauer 理论给出的亚纯延拓。它们在 $\operatorname{Re}s>1$ 非零，故每点的非零亚纯芽都有有限整数阶 $n_\chi=\operatorname{ord}_\rho\mathcal A_\chi$；负阶表示极点。正则表示的完整因子化给出

$$
\Theta=\sum_\chi n_\chi\chi,\qquad
\Theta(1)=\sum_\chi\chi(1)n_\chi
          =\operatorname{ord}_\rho\zeta_M.
$$

关键输入是对**每个**循环子群 $D\le A_5$ 及其**每个**线性角色 $\lambda$ 使用诱导，而不只检查所选 $C$ 或 $C_5$。完整 Artin 诱导与 Frobenius 互反律给出

$$
b_{D,\lambda}
=\langle\operatorname{Res}_D\Theta,\lambda\rangle_D
=\operatorname{ord}_\rho L_{M^D}(s,\lambda)\ge0
\qquad(\rho\in S).
$$

最后一步仅用经典 Hecke 全纯性，不假定这些函数的 GRH。诱导恒等式也保留分歧处：把诱导表示限制到分解群，再取惯性不变空间；对一个剩余次数为 $f$ 的素理想，相应块循环置换 $f$ 个系数空间，绕回映射为该素理想的 Frobenius 映射 $B$。恒等式 $\det(1-tT)=\det(1-t^fB)$ 给出它的局部因子，因为 $N\mathfrak q=(N\mathfrak p)^f$。对这些块相乘即得完整诱导公式。

若 $\operatorname{ZL}(\zeta_M)$ 成立，且 $\rho\in S$ 偏离临界线，则 $\Theta(1)=0$。在每个循环群上，角色分解的非负整数重数 $b_{D,\lambda}$ 之和正是零，故全为零。每个群元素都属于它生成的循环群，于是 $\Theta$ 处处为零；不可约角色正交性推出所有 $n_\chi=0$。反方向由正则表示的阶数和立即得到。因此，单个 $Z_3$ 零点条件与三个五次切出条件还都等价于

$$
\operatorname{ord}_\rho\mathcal A_\chi=0
\quad\text{对每个 }\chi\text{ 及每个 }
\rho\in S,\ \operatorname{Re}\rho\ne1/2.
$$

阶数为零表示亚纯芽全纯且非零，同时排除了零点与极点；不是给极点处某个全函数化取值赋予意义。这是 Heilbronn 的零度虚角色论证，仍不排除临界线上的 Artin 极点，也不证明 Artin 整函数猜想。

可用局部芽看清最后这项限制。将五个不可约角色按维数记为 $1,\chi_3,\chi_3',\chi_4,\chi_5$，标号使 $\chi_3|_{C_5}=1+\psi+\psi^4$。其余限制分别为 $1$、$1+\psi^2+\psi^3$、$\psi+\psi^2+\psi^3+\psi^4$、$1+\psi+\psi^2+\psi^3+\psi^4$。互反律因而给出

$$
\begin{aligned}
\operatorname{Ind}_{C_5}^{A_5}1&=1+\chi_3+\chi_3'+\chi_5,\\
\operatorname{Ind}_{C_5}^{A_5}\psi&=\chi_3+\chi_4+\chi_5,\\
\operatorname{Ind}_{C_5}^{A_5}\psi^2&=\chi_3'+\chi_4+\chi_5.
\end{aligned}
$$

取 $\rho$ 在线上，$t=s-\rho$，并以 $\mathcal A_j=t^{n_j}$ 作局部芽，阶数向量取 $(n_1,n_3,n_3',n_4,n_5)=(1,1,1,-1,0)$。三行诱导式给出 $(\operatorname{ord}Z,\operatorname{ord}U,\operatorname{ord}V)=(3,0,0)$；正则阶数是 $1+3+3-4=3$，但四维因子有极点。甚至每个循环限制的线性重数都非负：在 $C_2$ 上为 $(1,2)$，在 $C_3$ 上为 $(1,1,1)$，在 $C_5$ 上为 $(3,0,0,0,0)$。这些数由 $\Theta$ 在单位元、二阶、三阶及五阶元素上的值 $3,-1,0,3$ 直接作有限 Fourier 分解得到。它只是局部推理的障碍模型，没有断言这些芽是数域 $L$ 函数。临界线零点位置的控制与线上极点的消除，是不同的解析任务。

在同一个线上模型中，$\operatorname{ord}Z_3=1$、$m=3$，且 $(\operatorname{ord}P,\operatorname{ord}Q,\operatorname{ord}T)=(0,1,0)$。非循环子群也不排除它：所有子群线性角色诱导行的非负性归结为 $a,e,a+d,b+c,b+c+d,b+d+e,c+d+e\ge0$，本模型的七项为 $(1,0,0,2,1,0,0)$。故单个 ζ 检测器同样保留线上极点障碍，不推出零点单重性。

## 形式化边界

本节是类域论、角色与解析延拓的手工论证。Mathlib 以总化理想 `LSeries` 定义的 `NumberField.dedekindZeta`，以及导入的 Hecke 理论在 $s=1$ 附近的实变量延拓，本身尚未提供这里所需的复临界带延拓。Artin 部分还需把完整局部诱导与非零亚纯芽的阶数接到实际算术函数。因此本节不增加冻结 GID 或 `LEAN ✓` 徽章；未来形式化须补齐这些解析与算术接口，不能只把它们作为假设便宣称一般 GRH 已获证明。
