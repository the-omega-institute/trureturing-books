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

## A5 的单输入选择：ζ 或二次 Hecke 函数 {#sec-ou-appb-a5-cubic-detector}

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

### 十五次域上的二次 Hecke 选择 {#sec-ou-appb-a5-quadratic-detector}

若把基域 ζ 的贡献单列，还能把唯一的 Hecke 输入放在十五次域上。以下继续作手工推导（`ARGUED`）。取 Klein 四元子群 $W\le A_5$ 及任一非平凡二次角色 $\psi$，令

$$
F_2=M^W,\qquad E_2=M^{\ker\psi},\qquad
H=L_{F_2}(\cdot,\psi),\qquad R=\zeta_M/\zeta_k.
$$

这里 $[F_2:k]=15$、$[E_2:k]=30$，且 $E_2/F_2$ 为二次扩张，完整因子化为 $\zeta_{E_2}=\zeta_{F_2}H$。$R$ 表示延拓后的亚纯芽商，消去可去奇点，不是在分母零点处作总化除法。

五个不可约角色在二阶元上的值为 $(1,-1,-1,0,1)$。非平凡 $\psi$ 在 $W$ 的三个非单位元上的值之和为 $-1$，故互反律给出

$$
\eta:=\operatorname{Ind}_W^G\psi
=\left(\frac{\chi(1)-\chi(2A)}4\right)_\chi
=(0,1,1,1,1).
$$

所以三种非平凡二次角色给出同一个完整诱导 $L$ 函数；不是仅凭系数共轭就宣称同点函数相等。再取阶为十的二面体子群 $D_5$ 的符号角色，以及五阶子群的两对忠实角色。其诱导行分别为 $(0,1,1,0,0)$、$(0,1,0,1,1)$、$(0,0,1,1,1)$，记相应的整 Hecke 函数为 $H_D,H_+,H_-$。结合前面的 $Q,T$ 行，正角色恒等式给出

$$
H=QT,\qquad R=H^2H_+H_-T,\qquad H^5=RH_DQ.
$$

这些仍是保留全部分歧因子的恒等式，由前面的惯性不变空间行列式证明，再作延拓。正乘积使 $R$ 在 $S$ 上全纯，最后一式使 $H$ 与 $R$ 的零点集合相同。各因子在绝对收敛半平面的非零 Euler 乘积保证其亚纯芽阶数有限。

置 $a=\operatorname{ord}_\rho\zeta_k$、$h=\operatorname{ord}_\rho H$、$r=\operatorname{ord}_\rho R$。这些数非负。正乘积给出 $2h\le r\le5h$；另令 $p,q,e$ 为 $P,Q,T$ 的阶数，则 $h=q+e$、$a+r=p+3q+5e$，故 $a+r-3h=p+2e\ge0$。因此

$$
\max(2h,3h-a)\le r\le5h,\qquad
\operatorname{ZL}(\zeta_M)
\Longleftrightarrow
\operatorname{ZL}(\zeta_k)\ \text{且}\ \operatorname{ZL}(H).
$$

更强地，$H(\rho)\ne0$ 当且仅当每个**非平凡**不可约 Artin 因子在 $\rho$ 既无零点也无极点。证明时写有符号 Artin 阶数为 $(a,b,c,d,e)$，置 $s=b+c$。所有子群线性角色的非负阶数读数归结为

$$
a,\ e,\ a+d,\ s,\ s+d,\ b+d+e,\ c+d+e\ge0.
$$

这七项来自平凡角色与已列的诱导行；其余读数是它们的非负整数和。具体地，$W,C_3,C_2$ 的平凡行分别给 $p+2e,p+q+e,p+q+3e$，非平凡行给 $q+e,q+2e,2(q+e)$；正则行给 $p+3q+5e$，其中 $p=a+d,q=s+d$。若 $h=s+d+e=0$，则 $s+d\ge0$、$e\ge0$ 强迫 $e=0,d=-s$；末两项于是为 $-c,-b\ge0$，结合 $s\ge0$ 得 $b=c=d=e=0$。反向立即成立。故 $\operatorname{ZL}(H)$ 等价于所有非平凡 Artin 因子的零极点在开带内均限于临界线；基域因子仍须单独处理。

这个模型的完整整数投影恰为 $a,h\ge0$ 与上述 $r$ 的区间，没有奇偶限制。必要性已证。反之，对任一这样的整数三元组，取

$$
e=\max(0,r-4h),\quad s=4h+e-r,\quad
d=h-e-s,\quad b=\min(h,s),\quad c=s-b.
$$

若 $r\le4h$，则 $e=0$、$0\le s\le2h$、$s\le h+a$；若 $r\ge4h$，则 $s=0$、$0\le e\le h$、$e\le h+a$。两种情形都有 $s+e\le h+a$、$0\le b,c\le h$，故七项均非负，且 $r=3s+4d+5e$。向量 $(1,1,1,-1,0)$、$(0,1,0,0,0)$、$(0,0,0,0,1)$ 都有 $h=1$，分别给 $r=2,3,5$，证明一般下界、$a=0$ 下界与上界的锐性；不声称它们在实际算术零点处实现。向量 $(0,-1,1,1,0)$ 也满足七项，有 $a=0,h=1,r=4$，却有一个三维 Artin 极点。因此即使这个输入只有单零点，也不能排除线上 Artin 极点。

**中心奇偶性与最小双零点障碍（手工推导）。** 前面的单零点模型须放在非中心的线上点。在 $s=1/2$，五个 Artin 阶数 $a,b,c,d,e$ 实际上全为偶数，包括负阶；这还要使用经典的正交表示根数定理。先看 $A_5$ 的不可约表示：按共轭类 $1,2A,3A,5A,5B$ 排列，类大小为 $1,15,20,12,12$。置 $\phi=(1+\sqrt5)/2$、$\phi'=1-\phi$，四个非平凡角色的值为

| 角色 | $1$ | $2A$ | $3A$ | $5A$ | $5B$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $\chi_3$ | $3$ | $-1$ | $0$ | $\phi$ | $\phi'$ |
| $\chi_3'$ | $3$ | $-1$ | $0$ | $\phi'$ | $\phi$ |
| $\chi_4$ | $4$ | $0$ | $1$ | $-1$ | $-1$ |
| $\chi_5$ | $5$ | $1$ | $-1$ | $0$ | $0$ |

平方把二阶元素送到单位元，保持三阶类并交换两个五阶类。因此每行都满足

$$
60\nu_\chi=\sum_{g\in A_5}\chi(g^2)
=16\chi(1)+20\chi(3A)+12\bigl(\chi(5A)+\chi(5B)\bigr)=60.
$$

平凡角色也如此。Frobenius–Schur 指标 $\nu_\chi=1$ 给出实模型；平均一个正定实内积便使表示正交。Fröhlich–Queyrut 定理断言，数域上的正交 Artin 表示的**全局**根数为 $+1$；它不要求 Artin 全纯性，也不声称每个局部根数都为 $+1$。这是文献结果，未在本书形式化（Fröhlich 与 Queyrut，*Inventiones Mathematicae* 20 (1973), 125–138，[DOI:10.1007/BF01404061](https://doi.org/10.1007/BF01404061)；全局陈述亦见 Rohrlich，[Root numbers](https://math.bu.edu/people/rohrlich/pcmi.pdf)，印刷页 65，习题 3.2 后一段）。自对偶性故给出完成亚纯芽 $\Lambda_\chi(1/2+t)=\Lambda_\chi(1/2-t)$。

采用[下文的完成式归一化](#sec-ou-appb-a5-conductor-comparison)，导子因子与 $\Gamma_{\mathbb R}(s)$、$\Gamma_{\mathbb R}(s+1)$、$\Gamma_{\mathbb C}(s)$ 在 $1/2$ 附近都是解析单位，不改变阶数。若非零亚纯芽写成 $f(t)=t^m u(t)$、$u(0)\ne0$ 且 $f(-t)=f(t)$，比较最低 Laurent 项就有 $(-1)^m=1$，对负整数 $m$ 也成立。故五个阶数全为偶数。中间 Dedekind 方程控制置换角色阶数和的奇偶性；这里的正交定理直接给出每个 Artin 因子的奇偶性。结合已有临界带全纯性，中心的 $a,h,r$ 都是非负偶数，允许阶数零。在所有 Artin 坐标为偶数的七项非负模型中，**精确投影**为

$$
a,h,r\in 2\mathbb Z_{\ge0},\qquad
\max(2h,3h-a)\le r\le5h.
$$

必要性由已有阶数界和刚证的奇偶性给出。充分性可把任一满足该式的三元组除以二，使用前面的整数构造，再把五个坐标加倍；各中间域 ζ 的偶数阶条件也自动成立。它分类的是这些约束的抽象芽模型，并非实际算术中心零点。

即使在最小的正中心检测器阶数 $h=2$，极点障碍仍在。取

$$
(a,b,c,d,e)=(0,-2,2,2,0),\qquad h=2,\qquad r=8.
$$

七项读数恰为 $(0,0,2,0,2,0,4)$。以 $t=s-1/2$ 取完成局部芽 $(1,t^{-2},t^2,t^2,1)$，它们均满足反射偶对称、所有诱导乘积恒等式和非负子群读数，但 $\chi_3$ 因子仍有二阶极点。除以各自的完成单位不改变阶数。$a=0,h=2$ 时，投影允许的 $r$ 恰为 $6,8,10$；此模型取中间值。它符合上述全局根数奇偶性，却不提供算术 Euler 乘积实现；中心奇偶性仍不足以消除线上极点。

十五的最小性限于**单个子群线性角色所给 Hecke 函数**的通用观测模型。由 Lagrange 定理，大于四的真子群阶数只可能为 $5,6,10,12,15,20,30$；后三者的陪集作用会把单群 $A_5$ 嵌入阶数小于六十的对称群，故不存在。十二阶子群在五点自然作用中必须有不动点，因而是 $A_4$；十阶与六阶子群分别正规化其唯一的 Sylow 五子群与三子群，给出 $D_5,S_3$。因此所有小于十五的域指数及其完整诱导行如下；共轭角色重复的行只列一次。

| 域指数 | 子群 | 诱导行 |
| ---: | --- | --- |
| 1 | $A_5$ | $(1,0,0,0,0)$ |
| 5 | $A_4$ | $(1,0,0,1,0)$；$(0,0,0,0,1)$ |
| 6 | $D_5$ | $(1,0,0,0,1)$；$(0,1,1,0,0)$ |
| 10 | $S_3$ | $(1,0,0,1,1)$；$(0,1,1,1,0)$ |
| 12 | $C_5$ | $(1,1,1,0,1)$；$(0,1,0,1,1)$；$(0,0,1,1,1)$ |

每行都缺少一个非平凡不可约坐标。取该真正不可约角色作阶数向量，便有 $a=0$、所有读数非负、所选输入阶数为零，而相对正则阶数为正。故即使已知基域非零，更小指数的单行也不能普遍检测全部非平凡因子。它不改变单个**子域 ζ**的二十次最小性，不是实际数域反例或导子、运行时间的下界。

### 精确导子节省：去掉整个五次因子 {#sec-ou-appb-a5-conductor-comparison}

十五与二十的比较还能精确到导子与无穷处因子，而不只比较域次数。以下仍为手工推导（`ARGUED`）。沿用 $E=M^A$、$F_3=M^C$、$F_2=M^W$ 与 $E_2=M^{\ker\psi}$，本比较中的域次数均相对于 $k$。令 $D_X=|\operatorname{disc}(X/\mathbb Q)|$，$\mathfrak f_\psi$ 为二次扩张 $E_2/F_2$ 对应的本原 Hecke 角色的有限导子，置 $q_H=D_{F_2}N_{F_2/\mathbb Q}(\mathfrak f_\psi)$。上面的 $Z_3=PQT$ 与 $H=QT$ 已给出完整恒等式，而导子比较为

$$
\begin{aligned}
\zeta_{F_3}&=H\zeta_E,\\
q_H&=\frac{D_{E_2}}{D_{F_2}}
    =\frac{D_{F_3}}{D_E},\\
D_{E_2}D_E&=D_{F_3}D_{F_2}.
\end{aligned}
$$

导子等式包括野分歧，证明如下。前面的诱导角色行给出真正的复表示直和

$$
\operatorname{Ind}_C^G1\simeq
\eta\oplus\operatorname{Ind}_A^G1,
\qquad\eta=\operatorname{Ind}_W^G\psi.
$$

特征零下相同角色确定同构表示；取惯性不变空间与 Frobenius 行列式即重得第一式的全部局部因子。对 $k$ 的有限素理想 $v$，在 $M$ 的一个完备化中记下分歧群为 $G_i$，$G_0$ 为惯性群。有限像复表示 $U$ 的 Artin 导子指数为

$$
a_v(U)=\sum_{i\ge0}\frac{|G_i|}{|G_0|}
       \bigl(\dim U-\dim U^{G_i}\bigr).
$$

只有有限项非零；每项在直和下可加，所以所有高分歧群的贡献也可加，并非只核对温和惯性。由置换表示的导子—判别式公式与诱导导子公式，若 $\mathfrak d_{X/k}$ 表示相对判别式理想，则

$$
\begin{aligned}
\mathfrak d_{F_3/k}
 &=\mathfrak f_k(\eta)\mathfrak d_{E/k},\\
\mathfrak f_k(\eta)
 &=\mathfrak d_{F_2/k}N_{F_2/k}(\mathfrak f_\psi).
\end{aligned}
$$

对理想取绝对范数，并用 $D_X=D_k^{[X:k]}N_{k/\mathbb Q}(\mathfrak d_{X/k})$，得到 $D_{F_3}/D_E=D_k^{15}N_{k/\mathbb Q}(\mathfrak f_k(\eta))=q_H$。基域的判别式幂在一般 $k$ 时不可省略。二次导子—判别式公式给出 $\mathfrak f_\psi=\mathfrak d_{E_2/F_2}$；再用判别式塔 $D_{E_2}=D_{F_2}^2N_{F_2/\mathbb Q}(\mathfrak f_\psi)$ 即得其余等式。这里使用经典 Artin 导子与导子—判别式定理（[Serre, Local Fields, VI §§2–3](https://doi.org/10.1007/978-1-4757-5673-9)）；这些算术接口不因前面的零点推导而获得 Lean 验证。

这些角色还给出包含野分歧的算术界，仍为手工推导（`ARGUED`）：

$$
\begin{aligned}
D_E^3&\le q_H\le\frac{D_E^5}{D_k^{10}},\\
D_E^4&\le D_{F_3}\le\frac{D_E^6}{D_k^{10}}.
\end{aligned}
$$

更强的结论是整理想整除关系

$$
\mathfrak d_{E/k}^3\mid\mathfrak f_k(\eta)
\mid\mathfrak d_{E/k}^5.
$$

证明时置 $\Pi=\operatorname{Ind}_A^G1$，即五点置换表示。其迹是自然作用的不动点数。二次扩张的置换表示还给出 $\operatorname{Ind}_{\ker\psi}^G1=\operatorname{Ind}_W^G1+\eta$；两项的迹按元素阶数 $1,2,3,5$ 分别为 $(30,2,0,0)$ 与 $(15,3,0,0)$。这是陪集不动点计数：二阶元的中心化子有四元，而 $\ker\psi$、$W$ 分别有一个、三个二阶元；三阶与五阶元在这两个子群中均不存在。因此

| 元素阶数 | $1$ | $2$ | $3$ | $5$ |
| --- | ---: | ---: | ---: | ---: |
| $\operatorname{tr}\Pi(g)$ | 5 | 1 | 2 | 0 |
| $\operatorname{tr}\eta(g)$ | 15 | -1 | 0 | 0 |

两类五循环有相同的表中数值。对任意子群 $\Delta\le G$，令 $n_j(\Delta)$ 为其 $j$ 阶元素数，并置 $b_\Delta=5-\dim\Pi^\Delta$、$a_\Delta=15-\dim\eta^\Delta$。角色平均给出不变空间维数，故

$$
\begin{aligned}
a_\Delta-3b_\Delta
 &=\frac{4n_2(\Delta)+6n_3(\Delta)}{|\Delta|}\ge0,\\
5b_\Delta-a_\Delta
 &=\frac{4n_2(\Delta)+10n_5(\Delta)}{|\Delta|}\ge0.
\end{aligned}
$$

第一差为零当且仅当 $\Delta$ 平凡或为 $C_5$，第二差为零当且仅当它平凡或为 $C_3$：分子排除其他元素阶数后，由 Cauchy 定理与 $|\Delta|\mid60$ 即得。把两式按原来的低编号分歧权重求和，得到

$$
\begin{aligned}
a_v(\eta)-3a_v(\Pi)
 &=\frac{\sum_{i\ge0}(4n_2(G_i)+6n_3(G_i))}{|G_0|}\ge0,\\
5a_v(\Pi)-a_v(\eta)
 &=\frac{\sum_{i\ge0}(4n_2(G_i)+10n_5(G_i))}{|G_0|}\ge0.
\end{aligned}
$$

由 $\mathfrak f_k(\Pi)=\mathfrak d_{E/k}$ 即得理想整除关系，包括所有野分歧素数。结合 $D_E=D_k^5N_{k/\mathbb Q}(\mathfrak d_{E/k})$ 与上面的 $q_H$ 归一化，两项整理想商的范数分别为 $q_H/D_E^3$ 与 $D_E^5/(D_k^{10}q_H)$，都是正整数。因此 $D_E^3\mid q_H$ 且 $D_k^{10}q_H\mid D_E^5$；对 $k=\mathbb Q$，即 $D_E^3\mid q_H\mid D_E^5$。再乘以 $D_E$ 便得到 $D_{F_3}$ 的界。

在分歧素数处，$i=0$ 的权重为一，所以 $q_H$ 的下界取等，当且仅当 $M/k$ 的每个分歧有限素处惯性群均为 $C_5$；上界取等，当且仅当它们均为 $C_3$。充分性使用所有高分歧群都包含于惯性群。没有有限分歧时，两条件均为空条件，两端相同。局部常数 $3,5$ 已分别在温和惯性 $C_5,C_3$ 时取到：$(a_v(\eta),a_v(\Pi))$ 为 $(12,4)$、$(10,2)$。这些确有循环局部扩张实现，例如 $\mathbb Q_{11}(11^{1/5})/\mathbb Q_{11}$ 与 $\mathbb Q_7(7^{1/3})/\mathbb Q_7$；所需单位根由 Hensel 提升位于基域，相应多项式为 Eisenstein 多项式。这里只断言局部导子界最优，不断言存在达到全局等号的 $A_5$ 数域。这些算术结论不需要 GRH 或复临界带延拓，也不提供零点或运行时间的认证。

有限处的界确定之后，无穷处仍保留同一个直和。采用 $\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)$、$\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s)=\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)$，并以 $\Lambda_X(s)=D_X^{s/2}\Gamma_{\mathbb R}(s)^{r_1(X)}\Gamma_{\mathbb C}(s)^{r_2(X)}\zeta_X(s)$ 及对应的本原 Hecke 完成式作归一化，则 $\Lambda_{F_3}=\Lambda_H\Lambda_E$。这是亚纯恒等式，不是在极点处作逐点相除。$k=\mathbb Q$ 时，复共轭 $c$ 为单位元或二阶元，三个表示在二阶元上的迹分别为 $0,-1,1$。以 $(\dim U\pm\operatorname{tr}c)/2$ 计算两种实移位的重数，得到

| $c$ | $F_3$ 的签名 $(r_1,r_2)$ | $H$ 的实 gamma 移位 | $E$ 的签名 $(r_1,r_2)$ |
| --- | --- | --- | --- |
| $1$ | $(20,0)$ | $0$ 十五次 | $(5,0)$ |
| $2A$ | $(0,10)$ | $0$ 七次，$1$ 八次 | $(1,2)$ |

所以二次输入去掉整个五次域判别式因子与五个**实** gamma 因子；第二行的 $E$ 给出三次移位 $0$ 与两次移位 $1$，不能说成五个复 gamma 因子。一般 $k$ 时，逐实处作同样计算；每个复处分别贡献 $\Gamma_{\mathbb C}^{20}$、$\Gamma_{\mathbb C}^{15}$、$\Gamma_{\mathbb C}^{5}$，总共节省 $5[k:\mathbb Q]$ 个实因子。

为使“解析大小”有可核对的含义，明确取 $\mathcal C_U(t)=q_U\prod_\mu(1+|1/2+it+\mu|)$，其中 $t\in\mathbb R$，$\mu$ 逐重数列出实 gamma 移位，$q_{\zeta_X}=D_X$。该约定下乘积精确相乘。仍取 $k=\mathbb Q$，置 $u=1+\sqrt{t^2+1/4}$、$v=1+\sqrt{t^2+9/4}$，则

$$
\frac{\mathcal C_{Z_3}(t)}{\mathcal C_H(t)}
=\mathcal C_P(t)
=\begin{cases}D_Eu^5,&c=1,\\D_Eu^3v^2,&c\in2A,\end{cases}
\qquad\ge D_E(1+|t|)^5.
$$

该比值在 $|t|\to\infty$ 时渐近于 $D_E|t|^5$。这是指定归一化下的导子与无穷处大小比较，不是运行时间测量；构造数域与本原角色、取得输入数据及认证零点的成本仍须另行分析。它也不消去前面二次检测器的基域输入或临界线上的 Artin 极点障碍。

| 选择 | 中间域相对次数 | 与 $\operatorname{ZL}(\zeta_M)$ 等价的输入 |
| --- | ---: | --- |
| 一个子域 ζ | 20 | $\operatorname{ZL}(Z_3)$ |
| 一个二次 Hecke 函数，另列基域 | 15 | $\operatorname{ZL}(\zeta_k)$ 与 $\operatorname{ZL}(H)$ |
| 下述五次切出的两个 Hecke 函数，另列基域 | 12 | $\operatorname{ZL}(\zeta_k),\operatorname{ZL}(U),\operatorname{ZL}(V)$ |

当 $k=\mathbb Q$ 时，冻结的[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供基域输入，离线处 $a=0$，阶数界收紧为 $3h\le r\le5h$。$F_2$ 的正规闭包为 $M$；这个十五次非正规域上的二次 Hecke 函数并非已由 Dirichlet GRH 认证的有理域函数，其零点位置仍为 `OPEN`。对一般 $k$，基域 GRH 也仍是独立输入。以上比较是自足的手工约化，不增加绿色认证。

## 一个 A5 扩张与两个五次 Hecke 输入 {#sec-ou-appb-a5-quintic-cutout}

五次切出把中间域的相对次数从二十降到十二。将基域 ζ 单独列出后，只须该十二次域上的两个非平凡 Hecke 输入，无需再假定其子域 ζ 的零点位置。以下仍为手工推导（`ARGUED`）。对同一个 $A_5$ 扩张 $M/k$，取 $C_5=\langle c\rangle$，其中 $c=(0\,1\,2\,3\,4)$，令 $F=M^{C_5}$，则 $[F:k]=12$，而 $M/F$ 为循环五次扩张。把 $C_5$ 的忠实角色 $\psi$ 视为 $F$ 上对应的本原有限阶 Hecke 角色，记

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

**用基域输入替换子域 ζ。** 置 $K=UV$，并沿用前面的 $R=\zeta_M/\zeta_k$、$P=\zeta_E$、三次 Hecke 函数 $T$ 与二面体符号函数 $H_D$。商仍表示延拓的亚纯芽。按 $(1,\chi_3,\chi_3',\chi_4,\chi_5)$ 排列，$U,V$ 的诱导行分别为 $(0,1,0,1,1)$、$(0,0,1,1,1)$；这是前面次数十二的诱导表中的两行，也可由下文的 $C_5$ 限制直接核对。于是 $K$ 的行是 $(0,1,1,2,2)$。正整数角色恒等式给出

$$
R=K^2H_DT,\qquad \zeta_k^2K^3=RP^2T.
$$

第一式两侧的行均为 $(0,3,3,4,5)$，第二式均为 $(2,3,3,6,6)$。相同角色确定同构复表示；前面的惯性不变空间行列式论证保留所有分歧因子，再由延拓得到完整恒等式。所有右侧因子在 $S$ 内全纯，第一式也再次给出 $R$ 的全纯性。非零 Euler 乘积保证各阶数有限。令 $a=\operatorname{ord}_\rho\zeta_k$、$u=\operatorname{ord}_\rho U$、$v=\operatorname{ord}_\rho V$、$w=u+v$、$r=\operatorname{ord}_\rho R$，则

$$
\begin{aligned}
r&=2w+\operatorname{ord}_\rho H_D+\operatorname{ord}_\rho T,\\
2a+3w&=r+2\operatorname{ord}_\rho P+\operatorname{ord}_\rho T,\\
2w&\le r\le3w+2a.
\end{aligned}
$$

若 $a=0$，则 $w=0$ 当且仅当 $r=0$；由 $U,V$ 全纯，$w=0$ 又等价于它们同时非零。因此

$$
\operatorname{ZL}(\zeta_M)
\Longleftrightarrow
\operatorname{ZL}(\zeta_k)\ \text{且}\ \operatorname{ZL}(U)\ \text{且}\ \operatorname{ZL}(V).
$$

正方向由 $\zeta_M=\zeta_kR$ 及原来的 $\zeta_M=ZU^2V^2$ 的全纯正乘积得到。反方向在每个离线点有 $a=w=0$，阶数界遂给 $r=0$，所以 $\operatorname{ord}_\rho\zeta_M=a+r=0$。当 $k=\mathbb Q$ 时，冻结的经典 RH 提供基域输入；$U,V$ 的零点控制仍为 `OPEN`。$K$ 只是两个函数的乘积，不是单个线性角色诱导的 Hecke 函数；这里减少的是这个十二次域方案的输入数，不改变前面单输入的次数最小性或导子比较。

基域条件与两个选定输入均不可直接删去。向量 $(a,b,c,d,e)=(1,1,1,-1,0)$ 满足所有七项子群读数非负，且 $u=v=0$，却有 $\operatorname{ord}_\rho\zeta_M=3$；它说明基域零点处的障碍。纯角色 $\chi_3$ 则给 $a=0,u=1,v=0,r=3$，而 $\chi_3'$ 交换 $u,v$。这些都是局部阶数模型，不是实际数域零点，也不是其他检测方法的下界。

**基域非零时的精确整数区间。** 固定任意非负整数 $u,v$，置 $w=u+v$。在前述七项子群读数全部非负、且 $a=0$ 的通用模型中，$r$ 的精确投影为

$$
2w+(w\bmod2)\le r\le3w,\qquad r\in\mathbb Z.
$$

证明时令 $\sigma=b+c$。七项条件此时等价于 $\sigma,d,e,u,v\ge0$，且 $w=\sigma+2d+2e$、$r=3\sigma+4d+5e=2w+\sigma+e$。所以 $j=r-2w=\sigma+e$ 满足 $0\le j\le w$；若 $j=0$，则 $\sigma=e=0$，强迫 $w=2d$ 为偶数。这证明下端的整数修正。

反之，对区间内任一整数 $r$，取

$$
\begin{aligned}
j&=r-2w,& q&=w-j,& \varepsilon&=q\bmod2,\\
\tau&=(q+\varepsilon)/2,& e&=\varepsilon,& d&=\tau-\varepsilon,\\
b&=u-\tau,&c&=v-\tau.&
\end{aligned}
$$

这里 $d=(q-\varepsilon)/2\ge0$，而 $\sigma=j-\varepsilon\ge0$：$j\ge1$ 时显然；$j=0$ 时区间强迫 $w$ 为偶数，故 $\varepsilon=0$。代回得七项读数均非负，且恰好实现所给 $u,v,r$，证明每种固定拆分 $w=u+v$ 都取到整个整数区间。这里“取到”仍只指抽象芽模型。它不是对所有 $r$ 的同余限制，例如 $w=2$ 时 $r=4,5,6$ 都允许。子域 ζ 阶数恰为 $z=\sigma+e=r-2w$，所以 $w\bmod2\le z\le w$；$u=v=1$ 的纯 $\chi_4$ 模型已有 $z=0,r=4$。

若 $w=1$，则 $w=\sigma+2d+2e$ 强迫 $d=e=0,\sigma=1$；于是 $b=u,c=v$，恰有一个相应三维 Artin 因子为单零点，其余非平凡因子阶数全为零。但 $w=2$ 已允许极点：$(a,b,c,d,e)=(0,-1,1,1,0)$ 给 $(u,v)=(0,2)$、$z=0,r=4$，七项读数为 $(0,0,1,0,1,0,2)$。在非中心的线上点取 $t=s-\rho$，普通芽 $(1,t^{-1},t,t,1)$ 实现全部乘积与非负读数，而 $\chi_3$ 有极点。因此合并阶数二是这个基域非零模型允许线上极点的最小值，且不必是 $U,V$ 的公共零点。下文另行分类中心的偶数子格；这些芽仍不声称算术实现。

**包括基域零点的锐性总极点深度界。** 上面的 $r$ 区间本身没有说明阶数由哪个 Artin 因子提供。现在固定非负整数 $a,u,v$，允许基域 ζ 也在该点为零。记 $x_+=\max(0,x)$、$m=\min(u,v)$、$\Delta=|u-v|$、$w=u+v$。四个非平凡不可约 Artin 因子的总极点深度不按表示维数加权，定义为

$$
\mathcal P=(-b)_++(-c)_++(-d)_++(-e)_+.
$$

在七项子群读数均非负的整数模型中，若不固定 $r$，则精确的可能深度为

$$
\mathcal P\in\{0,1,\ldots,F(a,u,v)\},\qquad
F(a,u,v)=\max\left(a,\left\lfloor\frac{a+\Delta}{2}\right\rfloor\right).
$$

这是手工推导（`ARGUED`）。为证上界，置 $t=d+e$。读数给出 $e\ge0$、$d\ge-a$、$b+c\ge0$、$b+c+d\ge0$，而 $b=u-t,c=v-t$。所以 $-a\le t\le\lfloor w/2\rfloor$，至多一个三维阶数为负。若 $t\le m$，则 $b,c\ge0$，故 $\mathcal P=(-d)_+\le a$。若 $t>m$，不妨令 $u=m,v=m+\Delta$，并置 $j=t-m>0$、$k=(-d)_+$。此时

$$
\begin{aligned}
b&=-j,&c&=\Delta-j,&2j&\le\Delta,\\
k&\le a,&k&\le\Delta-2j,&\mathcal P&=j+k.
\end{aligned}
$$

因此 $2\mathcal P=2j+2k\le a+\Delta$，由整数性得所述上界。

每个允许深度都有显式见证。对 $0\le p\le a$，取

$$
(b,c,d,e)=(u+p,v+p,-p,0).
$$

此时 $a+d=a-p\ge0$、$b+c=w+2p$、$b+c+d=w+p$，末两项读数恰为 $u,v$，所以七项全非负，深度为 $p$。对 $a<p\le F$，置 $j=p-a$；这一范围强迫 $\Delta\ge a+2j$。若 $u=m$，取

$$
(b,c,d,e)=(-j,\Delta-j,-a,m+j+a).
$$

此时 $a+d=0$、$b+c=\Delta-2j\ge a$、$b+c+d\ge0$，其余读数也非负且实现所给 $u,v$；三维与四维极点深度之和为 $j+a=p$。若 $v$ 较小，交换 $b,c$。这证明全部深度均可取到，包括零边界。

所以，仅凭 $a,u,v$ 就能对每个允许向量排除极点，当且仅当 $a=0$ 且 $|u-v|\le1$。基域非零时恢复 $\mathcal P\le\lfloor|u-v|/2\rfloor$；这包括重数任意大的等重公共零点，不作单重性假设。差距为二时，$(u,v)=(0,2)$ 首次允许深度一。若 $a>0$，第一族见证即使在 $u=v=0$ 时也允许深度 $a$ 的四维极点；平衡两个五次重数不能消除基域零点的影响。

**联合二次与五次 Hecke 消失阶数。** 若还知道二次函数 $H$ 的阶数 $h$，就能进一步区分哪些极点必然出现、哪些仅有可能。以下仍为手工推导（`ARGUED`）。令 $\mathcal A_3,\mathcal A_3',\mathcal A_4,\mathcal A_5$ 为四个非平凡不可约角色的普通亚纯 Artin 函数。已有诱导行相减，结合保留分歧因子的惯性不变空间论证，给出完整亚纯芽恒等式

$$
\begin{aligned}
\mathcal A_3&=H/V,&\mathcal A_3'&=H/U,\\
\mathcal A_4&=UV/(HT),&\mathcal A_5&=T.
\end{aligned}
$$

这些商在零点处也按亚纯芽解释，不是点值相除。由阶数可加性及已有 $R=H^2UVT$，得到

$$
\begin{aligned}
b&=h-v,&c&=h-u,\\
d&=w-h-e,&r&=2h+w+e.
\end{aligned}
$$

代入七项读数，恰得 $a,e,a+w-h-e,2h-w,h-e,u,v$。因此，对给定整数 $a,h,u,v$，允许纤维非空当且仅当

$$
a,h,u,v\ge0,\qquad w\le2h,\qquad h\le a+w.
$$

此时全部向量唯一写成 $(a,h-v,h-u,w-h-e,e)$，其中整数 $e$ 从 $0$ 到 $e_{\max}=\min(h,a+w-h)$。必要性由七项非负性给出；反过来，该区间内每个 $e$ 都使七项非负，证明充分性和全部边界。局部幂芽实现这些阶数，却不提供算术实现。中心处还须施加前面已证的偶数 Artin 阶数，故 $h,u,v,r$ 和 $e$ 也必须为偶数。

置 $C=(\max(u,v)-h)_+$。因 $w\le2h$，两个三维阶数不能同时为负，而 $e\ge0$，所以联合读数给出精确深度

$$
\mathcal P=C+(e+h-w)_+.
$$

当 $e$ 沿完整整数区间递增时，右侧每步增加零或一。因此，未额外施加中心偶数条件的联合纤维中，可能深度恰为两端点之间的全部整数：

$$
\begin{aligned}
\mathcal P_{\min}&=C+(h-w)_+,\\
\mathcal P_{\max}&=C+\min(2h-w,a).
\end{aligned}
$$

下端在 $e=0$ 取到；上端在 $e=e_{\max}$ 取到，因为 $(e_{\max}+h-w)_+=\min(2h-w,a)$，后一个最小值的两项均非负。这同时证明没有遗漏中间深度。联合读数强迫极点，当且仅当 $h<\max(u,v)$ 或 $h>w$；对每个允许向量都排除极点，当且仅当 $h\ge\max(u,v)$ 且（$a=0$ 或 $w=2h$）。这两条分别等价于 $\mathcal P_{\min}>0$ 与 $\mathcal P_{\max}=0$。

特别地，若基域非零，即 $a=0$，则 $h\le w$ 且 $e\le w-h$，从而 $d,e\ge0$。此时不再只有深度上界，而有精确恒等式

$$
\mathcal P=(\max(u,v)-h)_+\qquad(a=0).
$$

$\chi_3$ 有极点当且仅当 $v>h$，深度为 $v-h$；$\chi_3'$ 对应条件为 $u>h$。例如，同样的 $a=0,u=0,v=2$ 在 $h=1$ 时强迫深度一，在 $h=2$ 时则排除全部极点。消去未观测的 $h$，其允许范围为 $\lceil w/2\rceil\le h\le w$，恰好恢复此前 $0,\ldots,\lfloor|u-v|/2\rfloor$ 的深度集合。实际 Hecke 消失阶数并未在这里取得；条件式强迫极点不是 Artin 猜想的算术反例。

若再给定相对 Dedekind 阶数 $r$，则全部非平凡 Artin 阶数恢复为

$$
(b,c,d,e)=(h-v,h-u,2w+h-r,r-2h-w).
$$

在上述可行条件下，允许的 $r$ 恰为 $2h+w\le r\le2h+w+e_{\max}$ 的整数；这只是 $0\le e\le e_{\max}$ 的等价重写，没有额外同余条件。基域零点仍能在未观测 $r$ 时留下歧义：$(a,h,u,v)=(1,1,0,1)$ 允许 $(b,c,d,e)=(0,1,0,0),(0,1,-1,1)$，深度分别为零、一，$r=3,4$ 将二者分开。

**固定相对阶数时的精确纤维。** 若未观测二次阶数，而在 $a,u,v$ 之外固定整数 $r$，置 $Q=3w-r$。由 $r=3b+3c+4d+5e$ 及 $t=d+e$，每个允许向量唯一写成

$$
(b,c,d,e)=(u-t,v-t,Q-t,2t-Q).
$$

七项非负读数恰等价于 $Q\le2t$、$t\le Q+a$、$2t\le w$、$3t\le w+Q$，故精确整数纤维为

$$
\begin{aligned}
t_-&=\left\lceil Q/2\right\rceil\le t\le t_+,\\
t_+&=\min\left(Q+a,\lfloor w/2\rfloor,\lfloor(w+Q)/3\rfloor\right),\\
\mathcal P(t)&=(t-m)_++(t-Q)_+.
\end{aligned}
$$

上下取整对负数也按数学定义，且不能额外假设 $t\ge0$。纤维非空当且仅当 $t_-\le t_+$；非空时深度的最小、最大值分别为 $\mathcal P(t_-),\mathcal P(t_+)$，因为两项都单调。但中间深度可能缺失：超过 $m,Q$ 后每增加一个 $t$，深度增加二。例如 $(a,u,v,r)=(1,0,3,9)$ 给 $Q=0$，仅允许 $t=0,1$，对应 $(b,c,d,e)=(0,3,0,0),(-1,2,-1,2)$，故深度恰为 $\{0,2\}$，而不是整个整数区间；两者的 Dedekind 总阶数均为 $a+r=10$。

**中心的精确偶数深度分类。** 在 $s=1/2$，前面正交根数论证给出的五个偶数阶，使整个七项模型恰为整数模型的两倍。固定非负偶数 $a,u,v$，仍不固定 $r$，将前面的上界与见证同时缩放便得

$$
\begin{aligned}
\mathcal P&\in\{0,2,\ldots,F_c(a,u,v)\},\\
F_c(a,u,v)&=2F(a/2,u/2,v/2)
=\max\left(a,2\left\lfloor\frac{a+\Delta}{4}\right\rfloor\right).
\end{aligned}
$$

具体地，任一允许偶数向量除以二仍满足七项非负条件，且极点深度也减半；反过来，将前面针对减半输入构造的每个整数深度见证加倍，便取得所列全部偶数深度。这证明完整分类，无需另作有限范围假设。所以中心的 $a,u,v$ 对所有允许向量排除极点，当且仅当 $a=0$ 且 $|u-v|\le2$。基域非零时，合并阶数 $u+v=2$ 排除极点，首次允许极点的是阶数四：前面的 $(0,-2,2,2,0)$ 给 $(u,v,r)=(0,4,8)$，深度二。

若再固定 $r$，奇数 $r$ 不可能；偶数 $r$ 使 $Q=3w-r$ 为偶数，唯一参数式中的四个非平凡坐标全为偶数恰等价于 $t$ 为偶数。因此中心的精确纤维为

$$
2\left\lceil Q/4\right\rceil\le t\le
2\left\lfloor t_+/2\right\rfloor,\qquad t\in2\mathbb Z.
$$

这里 $t_+$ 沿用上式，仍按带符号上下取整；下端大于上端就为空。深度仍为 $\mathcal P(t)$，超过两个折点后，相邻允许参数相差二，深度便相差四。例如 $(a,u,v,r)=(2,0,6,18)$ 只允许 $t=0,2$，对应 $(b,c,d,e)=(0,6,0,0),(-2,4,-2,4)$，深度恰为 $\{0,4\}$，缺少深度二；两者的 Dedekind 总阶数均为 $a+r=20$。反射偶芽 $z^{n_\chi}$ 实现这些局部乘积和奇偶条件。

在已述经典解析输入下，上界与纤维约束适用于实际阶数。深度取到性只在抽象芽模型中成立，不提供数域或全局 Euler 乘积实现。对 $k=\mathbb Q$，中心事实上有 $a=0$，无需 RH：交错级数逐对相加得 $\eta(1/2)=\sum_{n\ge1}((2n-1)^{-1/2}-(2n)^{-1/2})>0$，而 $\eta(1/2)=(1-\sqrt2)\zeta(1/2)$，故 $\zeta(1/2)<0$。这没有计算实际的 $u,v$。仍在 $k=\mathbb Q$ 时，冻结的经典 RH 定位其余基域零点，并不消除它们或提供其单重性；上述中心分类也没有解决非阿贝尔 Hecke GRH。

## 完备单一 Hecke 包络与精确 Pick 边界 {#sec-ou-appb-completed-pick}

对二次输入作完备化后，前面的阶数表给出条件式解析比较。以下为手工推导（`ARGUED`）。在 $(1,\chi_3,\chi_3',\chi_4,\chi_5)$ 的有序基底中，四个诱导行是

$$
\begin{aligned}
H&=(0,1,1,1,1),&H_D&=(0,1,1,0,0),\\
U&=(0,1,0,1,1),&V&=(0,0,1,1,1).
\end{aligned}
$$

所以 $2H=H_D+U+V$ 且 $H-V=\chi_3$。采用原始因子、保留每个分歧 Euler 因子，并使用相容的 Artin/Hecke 完备化，角色恒等式变为

$$
\Lambda_H^2=\Lambda_{H_D}\Lambda_U\Lambda_V,
\qquad \frac{\Lambda_H}{\Lambda_V}=\Lambda_{\chi_3},
$$

这里的商指消去可去奇点后的亚纯延拓。对表示 $W$，采用 $q_W=|D_k|^{\dim W}N_{k/\mathbb Q}(\mathfrak f_k(W))$ 和 $\Lambda_W(s)=q_W^{s/2}\Gamma_W(s)L_k(s,W)$，gamma 因子沿用前面的约定。包括野分歧项的导子和无穷位重数，都按同一表示恒等式相加；基域判别式的幂不能省去。

经典 Hecke 理论给出非平凡 Hecke 完备化是阶不超过一的整函数。在任一点，其阶数 $h,d_H,u,v$ 非负且 $2h=d_H+u+v$。因此 $0\le v\le2h$ 且 $|h-v|\le h$：只要控制单个 $H$ 的全部零点位置，也就控制了 $V$，并以 $H$ 的阶数界住商的带符号阶数的绝对值。这是条件式桥梁。$\Lambda_H$ 的每个零点都在 $\operatorname{Re}s=1/2$ 的输入仍为 `OPEN`。从开条带 Hecke GRH 得到这一完整定位，还须保留经典函数方程、整条边界线 $\operatorname{Re}s=1$ 上的非零性，以及 $\operatorname{Re}s>1$ 的 Euler 乘积非零性。$H$ 的定义域相对 $k$ 为十五次，绝对次数为 $15[k:\mathbb Q]$；这一比较不需要另加基域 zeta 的 GRH。冻结的狄利克雷 GRH 不提供此 Hecke 输入，也不提供一般戴德金／Hecke／Artin GRH。

假设该完整定位以及经典函数方程输入成立。对 $J=H,V$ 置 $\Phi_J(z)=\Lambda_J(1/2+iz)$。前面使用的正交全局根数定理，结合系数共轭与 $V$ 的正规化子恒等式，使这两个非零整函数为偶函数且具实型，其零点均为实数。阶不超过一的 Hadamard 分解于是为，其中 $m_{J,0}$ 是偶数中心阶数，$C_J\in\mathbb R\setminus\{0\}$：

$$
\Phi_J(z)=C_Jz^{m_{J,0}}\prod_{\gamma>0}
 \left(1-\frac{z^2}{\gamma^2}\right)^{m_{J,\gamma}}.
$$

这里 $\gamma$ 遍历两个正零点支集的并集，未出现的阶数记零。因 $\sum_{\gamma>0}m_{H,\gamma}/\gamma^2<\infty$ 且 $m_{V,\gamma}\le2m_{H,\gamma}$，这些乘积正规收敛。将 $\pm\gamma$ 的 genus-one 因子成对，得到 $1-z^2/\gamma^2$；偶性再迫使余下的线性指数项为常数。

令 $F=\Phi_H/\Phi_V=\Lambda_{\chi_3}(1/2+iz)$，$n_0=m_{H,0}-m_{V,0}$、$n_\gamma=m_{H,\gamma}-m_{V,\gamma}$ 且 $f=-F'/F$。上界 $|n_\gamma|\le m_{H,\gamma}$ 保证在实除子以外可局部一致地求导与作倒数差。于是在上半平面有

$$
f(z)=-\frac{n_0}{z}+\sum_{\gamma>0}\frac{2n_\gamma z}{\gamma^2-z^2}.
$$

于是完备 Pick 核是带符号的 Cauchy 和

$$
K(z,w)=\frac{f(z)-\overline{f(w)}}{z-\overline w}
=\frac{n_0}{z\overline w}+\sum_{\gamma>0}n_\gamma\left(
\frac1{(\gamma-z)(\gamma-\overline w)}+
\frac1{(-\gamma-z)(-\gamma-\overline w)}\right).
$$

带符号系数是除子阶数（$f$ 在 $\gamma$ 处的留数为 $-n_\gamma$）。对每个固定 $\eta>0$，在 $0<\operatorname{Im}z<\eta$ 内取所有有限样本矩阵，其负特征值数的上确界恰为

$$
2\#\{\gamma>0:m_{H,\gamma}<m_{V,\gamma}\}
 +\mathbf 1_{m_{H,0}<m_{V,0}},
$$

允许取无穷。具体地，每个负阶除子位置贡献一个负秩一项；其余正规收敛的正项之和半正定，给出上界。对任意有限个互异负阶位置 $t_j$，取 $z_j=t_j+i\varepsilon$。局部亚纯分解给出 $\varepsilon^2[K(z_i,z_j)]\to\operatorname{diag}(n_{t_j})$，极限负定；充分小的 $\varepsilon<\eta$ 便取得这些负方向，也证明无穷情形。因此，所有有限 Pick 矩阵半正定，当且仅当 $V$ 的完备除子被 $H$ 的完备除子支配，也就是完备三维 Artin 商为整函数。这里也等价于普通 Artin 整性：商的全部可能极点都在临界线上，而完备因子在那里为单位，gamma 因子的倒数又是整函数。中心极点的阶数虽为偶数，却贡献一个负方向；极点位置与极点深度仍是不同不变量。

完备化不可省略。用普通函数写成

$$
f(z)=-i\left[\frac{\log q_{\chi_3}}2+
\frac{\Gamma'_{\chi_3}(s)}{\Gamma_{\chi_3}(s)}+
\frac{L'_{\chi_3}(s)}{L_{\chi_3}(s)}\right],
\qquad s=\tfrac12+iz.
$$

导子项贡献 $-i\log(q_{\chi_3})/(z-\overline w)$，对角线为 $-\log(q_{\chi_3})/(2\operatorname{Im}z)$；实的加法常数会从核中消去，这个虚常数却不会。完备化保持开条带内的除子阶数，但会改变核。这是手工的条件式比较（`ARGUED`），没有新增 Lean 验证；它既未证明开放的 Hecke 输入，也未证明 Artin 全纯性、零点单重性或 RH 的独立人类证明。紧凑狄利克雷证明及其简化仍以[证明架构导读](appendix-i.md)为基线。

### 平移 Schur 核保留极点深度 {#sec-ou-appb-shifted-schur-depth}

对数导数将一个重极点变成单极点，因而上面的 Pick 指数只统计位置。保留同一个完备商 $F$、仍为 `OPEN` 的完整 Hecke 零点定位输入以及已经建立的成对乘积，可以用垂直平移保留重数。以下仍为手工条件式推导（`ARGUED`）。固定任意 $\alpha>0$，置

$$
\begin{aligned}
S_\alpha(z)&=\frac{F(z-i\alpha)}{F(z+i\alpha)},&
b_\beta(z)&=\frac{z-\beta}{z-\overline\beta},\\
\sigma(z,w)&=\frac{i}{z-\overline w},&
\mathcal K_{S_\alpha}(z,w)&=(1-S_\alpha(z)\overline{S_\alpha(w)})\sigma(z,w).
\end{aligned}
$$

样本位于上半平面且避开 $S_\alpha$ 的极点；$\sigma(z,z)=1/(2\operatorname{Im}z)>0$。代入已有成对乘积，得到亚纯恒等式

$$
S_\alpha(z)=b_{i\alpha}(z)^{n_0}
\prod_{\gamma>0}\bigl[b_{\gamma+i\alpha}(z)b_{-\gamma+i\alpha}(z)\bigr]^{n_\gamma}
=P_\alpha(z)/Q_\alpha(z).
$$

正阶因子进入 $P_\alpha$，负阶的相反数进入 $Q_\alpha$，每个因子保留全部重数。$\sum_{\gamma>0}|n_\gamma|/\gamma^2<\infty$ 保证成对乘积正规收敛；分开的两个乘积都是 Blaschke 乘积，在上半平面模长不超过一，且没有公共零点。已有偶性与阶数界排除了遗漏的指数背景。每个实除子位置 $t$ 的负阶 $n_t$，在 $t+i\alpha$ 产生恰为 $-n_t$ 阶的极点；分母中的 $F(t+2i\alpha)$ 有限且非零。因此对任意一个固定平移，$F$ 为整函数当且仅当 $S_\alpha$ 是 Schur 函数，即在上半平面全纯且模长不超过一。

若 $F$ 非常数且为整函数，$E_\alpha(z)=F(z+i\alpha)$ 是 Hermite–Biehler 函数：它无实零点，$E_\alpha^\#(z)=\overline{E_\alpha(\overline z)}=F(z-i\alpha)$，上半平面内 $|E_\alpha^\#/E_\alpha|<1$，严格性来自任一正阶 Blaschke 因子。常数 $F$ 则给出 $S_\alpha=1$ 和零核，不满足严格条件。有极点时 $E_\alpha$ 只是亚纯函数，不能据此宣称构造了 de Branges Hilbert 空间。

以所有避开极点的有限普通样本矩阵的负特征值数上确界定义负指数，可得与前面 Pick 指数的精确比较：

$$
\begin{aligned}
\operatorname{ind}_{-}K
 &=2\#\{\gamma>0:n_\gamma<0\}+\mathbf1_{n_0<0},\\
\operatorname{ind}_{-}\mathcal K_{S_\alpha}
 &=(-n_0)_++2\sum_{\gamma>0}(-n_\gamma)_+.
\end{aligned}
$$

这里 $x_+=\max(x,0)$，允许无穷。第二行统计总极点重数，与 $\alpha$ 无关；在此正交 $A_5$ 情形，有限时为偶数。证明可直接保留重数。单个 Blaschke 因子的核为正秩一核

$$
\mathcal K_{b_\beta}(z,w)
=\frac{2\operatorname{Im}\beta}{(z-\overline\beta)(\overline w-\beta)},
\qquad
\mathcal K_{AB}=\mathcal K_A+A(z)\overline{A(w)}\mathcal K_B.
$$

故次数为 $m$ 的有限乘积的核半正定且秩至多 $m$；正规极限保持半正定。以非零对角矩阵 $Q_\alpha$ 作合同变换，$\mathcal K_{S_\alpha}$ 变为 $N=\mathcal K_{P_\alpha}-\mathcal K_{Q_\alpha}$，若 $Q_\alpha$ 次数为 $m$，负指数至多 $m$。为得下界，在任意有限组 $Q_\alpha$ 零点 $\beta_j$ 处，记重数为 $m_j$，取从零到 $m_j-1$ 阶的导数。$Q_\alpha$ 的这些导数全零，故 $N$ 的导数 Gram 矩阵是 $P_\alpha(z)\overline{P_\alpha(w)}\sigma(z,w)$ 相应矩阵的负值。乘以 $P_\alpha$ 的导数变换为可逆三角矩阵，因为 $P_\alpha(\beta_j)\ne0$。Szegő 导数 Gram 严格正定：它是 $L^2(0,\infty)$ 中线性无关函数 $(it)^r e^{it\beta_j}$ 的 Gram；独立性由依次应用 $\prod_{k\ne j}(D-i\beta_k)^{m_k}$ 分离各指数多项式得到。用互异普通样本的有限差分逼近这些导数，严格负定性保持，给出全部重数的负方向。若分母次数无穷，任取有限组便使负指数无界。这也说明：这里所有有限 Schur 矩阵半正定，恰等价于缺失的 Artin 除子支配，而非已证明了这种算术支配。

**用最少的普通样本读出一枚极点的深度。** 上述导数论证还可在单枚极点附近给出显式有限样本及误差余量。以下为自足的手工推导（`ARGUED`）。设亚纯函数 $S$ 在 $\beta=t+ib$（$b>0$）有恰为 $m\ge1$ 阶的极点。取

$$
u(z)=\frac{z-\beta}{z-\overline\beta},\qquad
z(u)=\frac{\beta-\overline\beta u}{1-u},\qquad
G(u)=u^mS(z(u)).
$$

选 $0<R<1$，使 $G$ 在闭圆盘 $|u|\le R$ 的邻域全纯且在该圆盘内无零点；极点的精确阶数保证存在这样的半径。再取得边界下界 $|G|\ge c>0$。对 $1/G$ 用最大模原理，便有整圆盘上的 $|G|\ge c$。固定 $0<r<\min(R,c)$，取恰好 $m$ 个互异普通样本

$$
\omega_j=e^{2\pi i j/m},\qquad u_j=r\omega_j,\qquad z_j=z(u_j),
\qquad 0\le j<m.
$$

它们都在上半平面，且 $S(z_j)$ 有限非零。令 $C_{jk}=(1-u_j\overline{u_k})^{-1}$。展开几何级数并对单位根求和，向量 $(\omega_j^k)_j$ 是正交特征基，给出未经 $m$ 归一化的计数矩阵的精确谱：

$$
\lambda_k=\frac{m r^{2k}}{1-r^{2m}},\quad 0\le k<m;\qquad
\lambda_{\min}=\frac{m r^{2m-2}}{1-r^{2m}},\quad
\lambda_{\max}=\frac{m}{1-r^{2m}}.
$$

令 $f_j=1/S(z_j)=u_j^m/G(u_j)$、$D=\operatorname{diag}(f_j)$。由 $q=\max_j|f_j|\le r^m/c$，对任意向量用 $DCD^*\le\lambda_{\max}q^2I$ 及 $C\ge\lambda_{\min}I$，得到

$$
L=DCD^*-C\le-\mu I,\qquad
\mu=\frac{m r^{2m-2}}{1-r^{2m}}\left(1-\frac{r^2}{c^2}\right)>0.
$$

这使用普通算子范数界，不假设任意对角乘法在 $C$ 所定义的范数中为压缩。直接代入 Cayley 公式，原半平面 Schur 矩阵满足可逆合同关系

$$
K_{jk}=(1-S(z_j)\overline{S(z_k)})\frac{i}{z_j-\overline{z_k}},\qquad
K=TLT^*,\quad
T=\operatorname{diag}\left(\frac{\sqrt{2b}\,S(z_j)}{z_j-\overline\beta}\right).
$$

因此 $K$ 有恰好 $m$ 个负特征值。更小矩阵不可能有 $m$ 个负特征值，故见证这一极点全部 $m$ 个方向的样本数最少。这只是全局负指数的局部下界；其他极点仍可增加指数。利用 $|1-u_j|\ge1-r$，还得到原矩阵的显式余量

$$
K\le-\nu I,\qquad
\nu=\frac{m(1-r)^2(c^2-r^2)}{2b r^2(1-r^{2m})}>0.
$$

任意 Hermitian 矩阵误差 $E$ 若满足 $\|E\|_2<\nu$，就保留全部负方向；逐项绝对误差至多 $\epsilon$ 时，$m\epsilon<\nu$ 足够，因为 $\|E\|_2\le\|E\|_F\le m\epsilon$。另一个误差模型是保持节点与 $C$ 精确，只将倒数读数改为 $|\widehat f_j-f_j|\le\eta$。此时 $\widehat L=\operatorname{diag}(\widehat f)C\operatorname{diag}(\widehat f)^*-C$ 满足

$$
\|\widehat L-L\|_2\le\lambda_{\max}(2q\eta+\eta^2),\qquad
\eta<r^{m-1}(1-r/c)\ \Longrightarrow\ \widehat L<0.
$$

两种误差界都不包含节点或极点位置的不确定性。$C$ 的精确条件数为 $r^{-2m+2}$；原矩阵的绝对余量虽可随 $r$ 缩小而增大，其条目可按 $r^{-2m}$ 增长，故相对精度没有与深度无关的保证。一个直接的局部输入来源是 $|G(0)|\ge a>0$、$\sup_{|u|\le R}|G'(u)|\le B$ 且 $a-RB>0$：沿径向积分即给出 $c=a-RB$。这些解析界仍须针对实际函数取得。

无零点条件不能只用边界下界替代。取 $R=3/4,r=1/8,G(u)=u-r$，边界最小模为 $c=5/8>r$，但 $S(z(u))=u^{-m}(u-r)$ 在首个样本为零，故 $K_{00}>0$。相反，常数模型 $G=a\ne0$ 的圆盘 Schur 矩阵恰为 $(1-|a|^2/r^{2m})C$；全部方向为负、零或正，分别等价于 $|a|>r^m$、等号或 $|a|<r^m$。充分条件 $r<c$ 在 $m=1$ 时尖锐，高阶时不声称最优；任意小的极点系数也不允许统一的采样半径。

对前述完备平移商 $S_\alpha$，实极点 $t$ 在 $\beta=t+i\alpha$ 产生同深度极点。样本圆上的高度位于 $[\alpha(1-r)/(1+r),\alpha(1+r)/(1-r)]$。若还要求两个平移参数都留在旋转后的**完整**开临界条带，可取

$$
0<\alpha<1/4,\qquad 0<r<\min(R,c,1-4\alpha)
\quad\Longrightarrow\quad
-1/2<\operatorname{Im}(z_j\pm i\alpha)<1/2.
$$

上方高度至多为 $2\alpha/(1-r)<1/2$，下方高度至少为 $-2\alpha r/(1+r)>-1/2$；下方参数不一定在上半平面。此构造将已给定的局部极点变成有限矩阵证书，没有取得算术函数的 $G,R,c$，也没有证明实际极点存在或不存在。一般 Hecke 零点控制、Artin 全纯性与零点单重性仍是另外的开放输入。

**预先选定的有限采样可以漏掉任意深度的极点。** 上述局部证书需要实际取得极点及其零点自由邻域；有限读数本身不能替代这些输入。以下是自足的解析模型构造（`MODEL / ARGUED`，手工推导）。任给有限组上半平面节点、正移位及有限导数阶，对每个整数 $m\ge1$，都能构造偶实型函数 $F_{\rm good}=C$ 与 $F_{\rm bad}=C(A/Q)^m$：前者是只有实零点的多项式，后者有深度恰为 $m$ 的实极点，但所请求的全部 $-F'/F$ 与 $F(z-i\alpha)/F(z+i\alpha)$ 导数读数逐项相等且有限。合并重复请求后，各采样 Gram 矩阵甚至可以严格正定，包括合流导数矩阵；这里不预设除子支撑或次数上界。

构造只需实根扰动与有限插值。若某个 Schur 读数要求到 $r-1$ 阶导数，在两个移位参数处各放重数 $r$；Pick 读数则在原节点放重数 $r+1$。把这些点按取负与共轭闭合，重合处取最大重数，并把零点处的重数向上取成偶数。所得首一多项式 $P$ 为实偶多项式；没有读数时取 $P=1$。令 $p=\deg P$、$d=p/2+1$，选互异正实数 $t_k$，使 $\pm t_k$ 避开所有插值点，并置

$$
\begin{aligned}
Q(w)&=\prod_{k=1}^{d}(w^2-t_k^2),\qquad A(w)=Q(w)+\varepsilon P(w),\\
\varepsilon&=\min_{x\in E}\frac{|Q(x)|}{2(1+|P(x)|)}>0.
\end{aligned}
$$

这里 $E$ 是围绕各个 $Q$ 根的互不相交小实区间的端点集；区间避开零，且成对关于零对称。在每个区间两端，$A$ 与 $Q$ 同号，所以介值定理给出一个 $A$ 根。次数 $\deg A=2d>p$ 恰好等于区间数，故这些就是全部根，且均为单实根。又 $A(\pm t_k)=\varepsilon P(\pm t_k)\ne0$，排除了约消。于是 $A/Q$ 趋于 $1$，有 $2d$ 个单实极点，且在所有插值点等于 $1$ 到所需阶。

选实偶多项式 $C$，其单实根避开上述区间与插值点。局部 Taylor 展开立即给出 Schur 商的所需导数一致；Pick 差为 $-m(A/Q)'/(A/Q)$，所多取的一阶使它的全部指定导数为零。增大 $\deg C$ 至不小于每个采样组的总导数重数，还能保证严格正定：$C$ 的 Pick 核有 Cauchy 特征，移位商有有限 Blaschke 乘积特征；同分母下，两组特征的分子都张成次数小于 $\deg C$ 的多项式空间。Hermite 插值使指定导数求值满行秩。相同函数导数给出相同核导数矩阵，因为上半平面节点对的核分母非零。

这与全局指标并不矛盾。$F_{\rm good}$ 的两个核指标均为零，而前面的除子/Cauchy 与 Blaschke 合流论证给出

$$
\operatorname{ind}_{-}K_{f_{\rm bad}}=2d,\qquad
\operatorname{ind}_{-}\mathcal K_{S_{{\rm bad},\alpha}}=2dm
\quad\text{for every }\alpha>0.
$$

原七个正诱导通道也全部保留。取五个模型因子 $(1,C A^m/Q^m,Q^m,Q^m,1)$，七个乘积依次为 $(1,1,Q^m,C A^m,C A^mQ^m,C A^m,Q^{2m})$；它们均为只有实零点的整多项式，允许常数，且中心无除子。极点位置甚至可选在任意给定的非空正实开区间及其负像内。这排除了仅凭预定有限精确读数推断全局无极点；已知次数界、系数、全局解析界或完整算术数据不属于这个受限推断。它不产生数域、Euler 乘积、导子或 gamma 因子，也不提供实际 Artin 极点或反例。一般 Hecke 零点控制、Artin 全纯性和零点单重性仍需各自的开放输入。

**完整次数上界改变了有限采样的结论。** 前述有限读数构造允许次数增长。若另已取得完整次数信息，同一个移位 Schur 核就有精确的有限判据。以下仍是自足的有限有理模型手工推导（`MODEL / ARGUED`）。设 $F=C/D$ 已约分，非零实多项式 $C,D$ 的全部根均为实数。按重数列为 $a_1,\ldots,a_p$ 与 $b_1,\ldots,b_q$，故 $p=\deg C,q=\deg D,N=p+q$。固定 $\alpha>0$，写

$$
\begin{aligned}
\beta_j&=a_j+i\alpha,&\gamma_k&=b_k+i\alpha,\\
P(z)&=\prod_{j=1}^{p}b_{\beta_j}(z),&
Q(z)&=\prod_{k=1}^{q}b_{\gamma_k}(z),&
S_\alpha(z)&=P(z)/Q(z).
\end{aligned}
$$

取任意 $n$ 个互异上半平面普通节点，要求 $Q(z_i)\ne0$；允许 $S_\alpha(z_i)=0$。令 $K=[\mathcal K_{S_\alpha}(z_i,z_j)]$。那么

$$
n\ge N\quad\Longrightarrow\quad
\bigl(\operatorname{ind}_{+}K,\operatorname{ind}_{-}K,
\dim\ker K\bigr)=(p,q,n-N).
$$

所以另已取得 $N\le B$ 时，任意 $B$ 个这样的节点都精确恢复零点总重数与极点总深度。更强的是，只需取得非负整数上界 $p\le d$，一个 $d+1$ 点矩阵的半正定性就等价于 $q=0$；不必预设极点总深度的上界。常数情形 $N=0$ 给零矩阵。同号根可以重复，分子分母的共同根必须先约去，采样节点不能重复。

证明可直接读出有限特征空间。置 $d_P(z)=\prod_j(z-\overline\beta_j)$、$d_Q(z)=\prod_k(z-\overline\gamma_k)$、$a_Q(z)=\prod_k(z-\gamma_k)$，并定义

$$
h_j^P(z)=\prod_{\ell<j}(z-\beta_\ell)
             \prod_{\ell>j}(z-\overline\beta_\ell),
\qquad
h_k^Q(z)=\prod_{\ell<k}(z-\gamma_\ell)
             \prod_{\ell>k}(z-\overline\gamma_\ell).
$$

前述 Blaschke 核乘积恒等式给出

$$
\begin{aligned}
K&=2\alpha H\operatorname{diag}(I_p,-I_q)H^*,\\
H_{i,j}^{+}&=\frac{h_j^P(z_i)d_Q(z_i)}{d_P(z_i)a_Q(z_i)},\\
H_{i,k}^{-}&=\frac{h_k^Q(z_i)d_P(z_i)}{d_P(z_i)a_Q(z_i)}.
\end{aligned}
$$

每组 $h$ 都是相应次数以下多项式的基：归纳时，先前各项带有最后一个共轭根的线性因子，最后一项在该共轭根处非零，因为上下半平面不交。合并后的分子也线性无关：若 $A d_Q+B d_P=0$、$\deg A<p,\deg B<q$，互素性迫使 $d_P$ 整除 $A$，于是两者均零。因此这些分子构成次数小于 $N$ 的多项式空间的基；互异点求值使 $H$ 的秩为 $\min(n,N)$。当 $n\ge N$ 时，Hermitian 合同即得所述惯性与零空间维数。当 $n\le N$ 且 $n>p$ 时，$H^*$ 单射，而 $(H^+)^*$ 有非零核向量；该向量的负块不为零，故其二次型严格为负。结合前一种情形，$q>0$ 时任何 $d+1$ 点矩阵都有负方向。反之 $q=0$ 时所有有限矩阵均半正定。

这个阈值是尖锐的。任给 $p\ge1$ 个互异上半平面节点，取次数为 $p$ 的实根多项式 $C$，再取 $D_R(z)=(z-R)^q$，其中任意整数 $q\ge1$ 固定，实数 $R$ 足够大且避开 $C$ 的根。该采样上 $C$ 的 Schur 矩阵严格正定；当 $R\to\infty$ 时 $Q\to1$ 且其核趋零，故商的矩阵仍可严格正定，同时保留深度恰为 $q$ 的极点。偶实型版本取偶次数 $p$、偶实根 $C$ 及 $D_R=(z^2-R^2)^m$；五个模型因子 $(1,C/D_R,D_R,D_R,1)$ 的七项乘积是 $(1,1,D_R,C,C D_R,C,D_R^2)$，仍全为实根多项式（允许常数）。

完整次数上界是额外输入，不能从采样秩推断。这里既未给实际完备 Hecke 或 Artin 乘积取得有限次数，也未证明一般 GRH、Artin 全纯性或零点单重性；前述无次数上界的有限读数障碍与局部单极点证书仍各自适用。

**次数上界不提供统一的噪声裕量。** 精确检测与有限精度检测还须区分。以下自足的手工推导仍是有限有理模型（`MODEL / ARGUED`）。取有理数 $a\in[1,5/4]$、$0<h\le1/8$，置

$$
\begin{aligned}
C(z)&=z^2-a^2,&D_h(z)&=C(z)-h,\\
F_h(z)&=C(z)/D_h(z),&f_h(z)&=-F_h'(z)/F_h(z),\\
S_h(z)&=F_h(z-i)/F_h(z+i).
\end{aligned}
$$

商均按约去公因子后的亚纯延拓理解。$h>0$ 时，零点 $\pm a$ 与两个单极点 $\pm\sqrt{a^2+h}$ 全在 $[-2,2]$ 内；$h=0$ 时约分得到 $F_0=S_0=1,f_0=0$。两者都满足分子次数至多二、约分后总次数至多四的同一**上界**，但其精确总次数分别为四与零。直接相减给出

$$
\begin{aligned}
F_h(z)-1&=\frac{h}{C(z)-h},\\
f_h(z)&=\frac{2zh}{C(z)(C(z)-h)},\\
S_h(z)-1&=\frac{4izh}{C(z+i)(C(z-i)-h)}.
\end{aligned}
$$

现固定有限个上半平面节点 $z_j$ 及有限导数阶数 $m_j$。选取 $a$ 使 $z_j\ne\pm a+i$；仅须避开有限个实数，故总能选到有理数。定义

$$
\begin{aligned}
T_a&=\{\pm a,\pm a+i,\pm a-i\},\\
d_j&=\min\bigl(1,\min_{t\in T_a}|z_j-t|\bigr),\\
M_j&=128(1+|z_j|)/d_j^4.
\end{aligned}
$$

于是 $d_j>0$。若 $h\le d_j^2/8$，则在 $|w-z_j|\le d_j/2$ 上，每个二次因子的模至少为 $d_j^2/4$，减去 $h$ 后至少为 $d_j^2/8$。上面三个差函数在该闭圆盘的邻域全纯，模均至多 $M_jh$。Cauchy 导数估计因而给出，对 $0\le k\le m_j$，

$$
\max\left\{|(F_h-F_0)^{(k)}(z_j)|,
|(f_h-f_0)^{(k)}(z_j)|,
|(S_h-S_0)^{(k)}(z_j)|\right\}
\le k!M_j(2/d_j)^k h.
$$

给定每项严格正的绝对误差容限 $\tau_{jk}$，可选正有理数 $h$ 小于 $1/8$、所有 $d_j^2/8$ 及 $\tau_{jk}/[k!M_j(2/d_j)^k]$。无极点基准的精确回答便也都是含极点模型的合法带误差回答。由核的定义，所选有限节点表的 Pick 与 Schur 矩阵也都趋于零矩阵；然而对 $h>0$，前述精确次数定理使任意四个互异普通节点的 Schur 矩阵仍有惯性 $(2,2)$。故次数上界与紧根区域并未提供统一的正绝对误差裕量；还需要分离或其他定量输入。

七个正诱导通道也保留：五因子 $(1,C/D_h,D_h,D_h,1)$ 给出 $(1,1,D_h,C,CD_h,C,D_h^2)$，全是整的实根多项式，允许常数。此结论只涉及未知根位置时商函数的有限精度值与导数；不涵盖精确系数、已知根中心或对七个原通道的自适应查询。特别地，已知 $a$ 时，$S_h(a+i)=0$ 而 $S_0(a+i)=1$。本模型未提供算术实现，也不改变一般 Hecke/Artin GRH、Artin 全纯性与零点单重性的开放边界。

**固定高度的相位仍可掩盖任意深极点。** 取整数 $p>q\ge1$、$b>0$，构造偶实型有理模型

$$
\begin{aligned}
\widetilde A_1&=\widetilde A_5=1,&
\widetilde A_3&=(z^2-b^2)^p/z^{2q},&
\widetilde A_3'&=\widetilde A_4=z^{2q},\\
\widetilde H&=z^{2q}(z^2-b^2)^p,&
\widetilde H_D&=\widetilde U=(z^2-b^2)^p,&
\widetilde V&=z^{4q}.
\end{aligned}
$$

它们满足 $\widetilde H^2=\widetilde H_D\widetilde U\widetilde V$ 和 $\widetilde A_3=\widetilde H/\widetilde V$。五个 Artin 模型的阶数在零点为 $(0,-2q,2q,2q,0)$，在 $\pm b$ 各为 $(0,p,0,0,0)$；七个子群线性读数分别为 $(0,0,2q,0,2q,0,4q)$ 和 $(0,0,0,p,p,p,0)$。所以所有诱导乘积都是仅有实零点的多项式，允许常数，中心阶数也全为偶数。它们的 Pick 核半正定，平移商为 Schur 函数，然而三维商在中心有深度 $2q$ 的极点。

现在只在此模型中令 $F=\widetilde A_3$。实轴上的 $S_\alpha$ 无零点、无极点且模长一，故可选连续展开相位 $\phi_\alpha$。直接求导得

$$
\phi_\alpha'(x)=2\operatorname{Im}f(x+i\alpha)
=2\alpha\left[\frac{p}{(x-b)^2+\alpha^2}
+\frac{p}{(x+b)^2+\alpha^2}-\frac{2q}{x^2+\alpha^2}\right].
$$

置 $u=x^2,A=\alpha^2,B=b^2$，括号等于 $2N(u)/((u+A)[(u+A+B)^2-4uB])$，分母严格正，且

$$
N(u)=(p-q)u^2+[2(p-q)A+(p+2q)B]u
+(A+B)[(p-q)A-qB].
$$

二次项与一次项系数严格正；必要性由 $x=0$ 已得，充分性由 $u\ge0$ 得到。因此精确门槛为

$$
\phi_\alpha'(x)\ge0\ \text{对所有实数 }x
\quad\Longleftrightarrow\quad
\alpha^2\ge\frac{qb^2}{p-q}.
$$

严格超过门槛时导数处处正；等号时只在零点为零，相位仍严格递增。对任何预先固定的 $\alpha>0$，取 $b=\alpha/2,p=2q$ 就严格超过门槛，却有 $\operatorname{ind}_{-}K=1$、$\operatorname{ind}_{-}\mathcal K_{S_\alpha}=2q$。重极点附近的导数样本分辨出了相位与对数导数位置计数丢掉的深度。若还要将靠近 $i\alpha$ 的样本及其两个平移参数都留在旋转后的开临界条带内，可取 $\alpha<1/4$，因为上方参数高度趋于 $2\alpha$。

这些有理函数没有数域、算术 Euler 乘积或实际 Artin 极点实现，不是 Artin 猜想的反例。固定高度的严格相位单调性不足以替代全部 Schur 矩阵的正性；此比较既未提供开放的 Hecke 输入，也未证明实际的除子支配。应用于算术函数时仍须使用完备商，保留导子与 gamma 项。

## Artin 零极点的离线排除与线上障碍

上表中各组等价的零点位置输入，还都等价于 Artin 因子的精确边界。对 $A_5$ 的不可约角色 $\chi$，令 $\mathcal A_\chi(s)=L_k(s,\chi)$ 为通常的 Artin 函数，使用 Brauer 理论给出的亚纯延拓。它们在 $\operatorname{Re}s>1$ 非零，故每点的非零亚纯芽都有有限整数阶 $n_\chi=\operatorname{ord}_\rho\mathcal A_\chi$；负阶表示极点。正则表示的完整因子化给出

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

若 $\operatorname{ZL}(\zeta_M)$ 成立，且 $\rho\in S$ 偏离临界线，则 $\Theta(1)=0$。在每个循环群上，角色分解的非负整数重数 $b_{D,\lambda}$ 之和正是零，故全为零。每个群元素都属于它生成的循环群，于是 $\Theta$ 处处为零；不可约角色正交性推出所有 $n_\chi=0$。反方向由正则表示的阶数和立即得到。因此，上表中各组输入还都等价于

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

**从阶数比较到 Pick 核：正性不通过商保持。** 前述联合阶数恒等式 $b=h-v$ 还有一个解析模型：对数导数把乘积变为和、把商变为差。下面给出自足的有限有理模型（`MODEL / ARGUED`，手工推导）；它说明即使每个诱导通道的核都半正定，Artin 商的核仍可不定。

取互异实数 $\gamma_\ell$ 与非零整数 $n_\ell$，令

$$
\begin{aligned}
F(z)&=\prod_{\ell=1}^N(z-\gamma_\ell)^{n_\ell},&
f(z)&=-F'(z)/F(z)=\sum_{\ell=1}^N\frac{n_\ell}{\gamma_\ell-z},\\
P_f(z,w)&=\frac{f(z)-\overline{f(w)}}{z-\overline w}
=\sum_{\ell=1}^N\frac{n_\ell}{(\gamma_\ell-z)(\gamma_\ell-\overline w)}.
\end{aligned}
$$

这里 $\operatorname{Im}z,\operatorname{Im}w>0$；最后一步逐项相减即得。任意有限采样表的 Pick 矩阵为 $B\operatorname{diag}(n_\ell)B^*$，其中 $B_{i\ell}=1/(\gamma_\ell-z_i)$。所以非负权重给半正定核。若取 $N$ 个互异采样点，则 $B$ 可逆：$Bc=0$ 使有理函数 $\sum c_\ell/(\gamma_\ell-z)$ 的次数至多 $N-1$ 的分子有 $N$ 个互异零点，故分子恒零，再由各极点的系数得 $c=0$。由 Hermitian 合同的惯性不变性，矩阵的负惯性恰为负权重的个数。因此这个有限模型中，全部阶数的 Pick 正性等价于 $F$ 无极点；负方向计数的是不同极点位置，而不是极点深度。

把前述七项子群读数应用于以下五个偶实有理函数，作为 Artin 因子的模型：

$$
\begin{aligned}
\widetilde A_1&=\widetilde A_5=1,&
\widetilde A_3&=\frac{(z^2-9)^6}{z^2-1},&
\widetilde A_3'&=\widetilde A_4=z^2-1,\\
\widetilde H&=(z^2-1)(z^2-9)^6,&
\widetilde U&=(z^2-9)^6,&
\widetilde V&=(z^2-1)^2,\\
\widetilde T&=1,&\widetilde A_3&=\widetilde H/\widetilde V.
\end{aligned}
$$

在 $\gamma=\pm1$，五个因子的阶数为 $(0,-1,1,1,0)$，七项读数为 $(0,0,1,0,1,0,2)$；在 $\gamma=\pm3$，阶数为 $(0,6,0,0,0)$，读数为 $(0,0,0,6,6,6,0)$。其余位置均无零极点。因此每个子群线性角色诱导的乘积都是只有实零点的多项式（允许常数），其 Pick 核在任意有限采样表上均半正定。但 $f_{\widetilde A_3}=f_{\widetilde H}-f_{\widetilde V}$ 在 $\pm1$ 的权重为 $-1$、在 $\pm3$ 为 $6$；减去正核不一定保持正性。

甚至固定高度以上的所有标量测试都可能通过。对 $z=x+iy$，$y\ge1$，有

$$
P_{f_{\widetilde A_3}}(z,z)
=\sum_{\varepsilon=\pm1}
\left(\frac6{(x-3\varepsilon)^2+y^2}
-\frac1{(x-\varepsilon)^2+y^2}\right)>0.
$$

逐项通分后的分子为 $5(x-3\varepsilon/5)^2+5y^2-24/5\ge1/5$，证明这一无界区域上的结论。不过同高度的 $z_1=i,z_2=1+i$ 已给

$$
P=\begin{pmatrix}
1/5&(212+189i)/425\\
(212-189i)/425&6/17
\end{pmatrix},\qquad
\det P=-47/125.
$$

两条对角线读数均为正，联合矩阵却不定。把所有支撑点与采样点同乘任意 $Y>0$，标量正性区域变为 $\operatorname{Im}z\ge Y$，而所示行列式变为 $-47/(125Y^4)$。在旋转坐标 $s=1/2+iz$ 中，$0<\operatorname{Im}z<1/2$ 才落在临界带左半部；例如 $Y=1/4$ 将两点都放入其中。这个模型在原点非零；它不预设奇数中心阶数。将全部五个因子取同一个正整数次幂 $p$，仍有全部诱导核半正定，而商核的最大负惯性始终为二，总极点深度却为 $2p$。

这些有理函数不具有已给定的算术 Euler 乘积或数域实现，因而不构成 Artin 猜想的反例。它们揭示的是诱导通道之间的比较缺口。对实际 Artin 函数建立全局 Pick 核判据，还须证明相应典范乘积、实归一化、收敛及 gamma 因子的处理；无极点本身并不充分，例如 $F(z)=e^{z^2}$ 无零极点，但 $-F'/F=-2z$ 的核恒为 $-2$。冻结的 Dirichlet GRH 不提供这些额外接口，也不消除一般 Hecke、Dedekind、Artin GRH 或零点单重性的开放边界。

## 形式化边界

本节是类域论、角色与解析延拓的手工论证。Mathlib 以总化理想 `LSeries` 定义的 `NumberField.dedekindZeta`，以及导入的 Hecke 理论在 $s=1$ 附近的实变量延拓，本身尚未提供这里所需的复临界带延拓。Artin 部分还需把完整局部诱导与非零亚纯芽的阶数接到实际算术函数。因此本节不增加冻结 GID 或 `LEAN ✓` 徽章；未来形式化须补齐这些解析与算术接口，不能只把它们作为假设便宣称一般 GRH 已获证明。
