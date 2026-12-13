# I.2.4 二十次子域与 A5 扩张的正 Hecke 因子 {#sec-ou-appb-a5-cubic-detector}

[I.2 的三次例子](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke)把缺失的输入隔离为一个 Hecke 函数。对非可解扩张，也能把整个 Galois 域的零点位置归约为一个较小子域的 Dedekind ζ。以下是经典的手工推导（`ARGUED`），使用 [Milne《类域论》VIII §10](https://www.jmilne.org/math/CourseNotes/CFT.pdf) 中的 Artin 诱导与 Hecke 全纯性；分歧处另作下面的局部行列式计算，不假定 Artin 整函数猜想。记 $\operatorname{ZL}(L)$ 为 $L$ 在开带内的每个零点都满足 $\operatorname{Re}s=1/2$。设 $M/k$ 为数域的有限 Galois 扩张，其 Galois 群为 $G=A_5$，取三阶子群 $C$，置 $F_3=M^C$，于是 $[F_3:k]=20$。关键是把 $\zeta_{F_3}$ 与 $\zeta_M$ 都写成相同的全纯因子的正整数幂乘积。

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

这个比较没有证明上述任一零点位置条件。即使 $k=\mathbb Q$，$F_3$ 的正规闭包仍为非阿贝尔的 $M$：$A_5$ 的单性使三阶子群 $C$ 的所有共轭之交平凡。因此，这个二十次域的 ζ 不属于[附录 I 的冻结 Dirichlet 族](appendix-i.md#sec-ou-appi-sota)直接控制的阿贝尔扩张情形。它也不排除不可约 Artin 因子在临界线上的极点，不证明零点单性，也不提供完整的独立人工 RH 证明。这里减少的是所需零点位置输入的数量，没有导子或计算耗时的比较。
