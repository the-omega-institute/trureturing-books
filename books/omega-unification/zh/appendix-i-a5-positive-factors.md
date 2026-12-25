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

这个比较没有证明上述任一零点位置条件。即使 $k=\mathbb Q$，$F_3$ 的正规闭包仍为非阿贝尔的 $M$：$A_5$ 的单性使三阶子群 $C$ 的所有共轭之交平凡。因此，这个二十次域的 ζ 不属于[附录 I 的冻结 Dirichlet 族](appendix-i.md#sec-ou-appi-sota)直接控制的阿贝尔扩张情形。它也不排除不可约 Artin 因子在临界线上的极点，不证明零点单性，也不提供完整的独立人工 RH 证明。这里减少的是所需零点位置输入的数量。导子与无穷处大小还可作下面的独立比较。

这些界在局部阶数观测模型中是锐的，不声称实际算术零点取到端值。平凡角色与 $\chi_5$ 分别给出 $m/z=1,5$。更精确地，允许每个子群线性角色所诱导的 Hecke 阶数均非负时，整数投影恰为 $z\ge0$、$z\le m\le5z$、$m\equiv z\pmod2$：给定这样的 $(z,m)$，取 $t=(m-z)/2$、$h=\max(0,t-z)$、$y=t-2h$、$x=z-y-h$；三者非负，真正的角色 $x\cdot1+y\chi_3'+h\chi_5$ 实现它。若 $\zeta_k(\rho)\ne0$，还有 $2z\le m$：写 Artin 阶数为 $(a,b,c,d,e)$，则 $a=0$，而二面体子群 $D_5$ 的符号角色诱导为 $\chi_3+\chi_3'$，Hecke 全纯性给出 $b+c\ge0$，于是 $m-2z=b+c+3e\ge0$。纯角色 $\chi_4$ 使此下界取等。

次数二十的最小性也只限于这个单个中间域 ζ 的通用阶数观测模型。$A_5$ 的子群分类给出所有小于二十的指数 $1,5,6,10,12,15$；对应不变维数行分别为 $(1,0,0,0,0)$、$(1,0,0,1,0)$、$(1,0,0,0,1)$、$(1,0,0,1,1)$、$(1,1,1,0,1)$、$(1,0,0,1,2)$。除指数十二缺少 $\chi_4$ 外，其余均缺少三维角色。取该真正不可约角色作阶数向量，所有子群线性角色读数非负，但该 ζ 阶数为零、正则阶数为正。这不是实际数域反例，也不比较其他解析方法、导子或计算成本。$k=\mathbb Q$ 时，$C$ 的核交平凡，$F_3$ 的正规闭包是 $M$；它的零点位置仍是已证 Dirichlet 族以外的开放输入。

## 精确导子节省：去掉整个五次因子 {#sec-ou-appb-a5-conductor-comparison}

十五与二十的比较还能精确到导子与无穷处因子，而不只比较域次数。以下仍为手工推导（`ARGUED`）。沿用 $E=M^A$ 与 $F_3=M^C$。如 [I.2.3 的二次比较](appendix-i-cyclic-hecke-cutouts.md)，取 Klein 四元子群 $V$ 及其非平凡二次角色 $\psi$，置 $F_2=M^V$、$E_2=M^{\ker\psi}$、$H=L_{F_2}(\cdot,\psi)$；本比较中的域次数均相对于 $k$。令 $D_X=|\operatorname{disc}(X/\mathbb Q)|$，$\mathfrak f_\psi$ 为二次扩张 $E_2/F_2$ 对应的本原 Hecke 角色的有限导子，置 $q_H=D_{F_2}N_{F_2/\mathbb Q}(\mathfrak f_\psi)$。上面的 $Z_3=PQT$ 与 I.2.3 的 $H=QT$ 已给出完整恒等式，而导子比较为

$$
\begin{aligned}
\zeta_{F_3}&=H\zeta_E,\\
q_H&=\frac{D_{E_2}}{D_{F_2}}
    =\frac{D_{F_3}}{D_E},\\
D_{E_2}D_E&=D_{F_3}D_{F_2}.
\end{aligned}
$$

导子等式包括野分歧，证明如下。两处比较的诱导角色行给出真正的复表示直和

$$
\operatorname{Ind}_C^G1\simeq
\eta\oplus\operatorname{Ind}_A^G1,
\qquad\eta=\operatorname{Ind}_V^G\psi.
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

无穷处仍保留同一个直和。采用 $\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)$、$\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s)=\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)$，并以 $\Lambda_X(s)=D_X^{s/2}\Gamma_{\mathbb R}(s)^{r_1(X)}\Gamma_{\mathbb C}(s)^{r_2(X)}\zeta_X(s)$ 及对应的本原 Hecke 完成式作归一化，则 $\Lambda_{F_3}=\Lambda_H\Lambda_E$。这是亚纯恒等式，不是在极点处作逐点相除。$k=\mathbb Q$ 时，复共轭 $c$ 为单位元或二阶元，三个表示在二阶元上的迹分别为 $0,-1,1$。以 $(\dim U\pm\operatorname{tr}c)/2$ 计算两种实移位的重数，得到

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

该比值在 $|t|\to\infty$ 时渐近于 $D_E|t|^5$。这是指定归一化下的导子与无穷处大小比较，不是运行时间测量；构造数域与本原角色、取得输入数据及认证零点的成本仍须另行分析。基域的零点位置仍为单独输入。这个大小比较不排除临界线上的 Artin 极点，也不证明一般 Hecke／Dedekind／Artin GRH、零点单重性或独立完整的人类可读 RH 证明。
