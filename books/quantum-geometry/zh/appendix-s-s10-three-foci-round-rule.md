# S.10 三焦点只写时最少轮数规则的完整证明 {#sec-appendix-s-10}

[§38.50.3](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md#sec-ch38-50-3)末尾给出了三个互异焦点只写、各单元写数任意时最少轮数的完整规则：它是每个针孔位上的写数与全部合格的数中最大者的上取整。本页对全部 $1953$ 种相对位置给出这条规则的手工证明。S.10.1 与 S.10.2 写出棋盘、单元与相交表；S.10.3 与 S.10.4 是三条关于轮的通用引理与两列时的拆分引理；S.10.5 证三焦点同列的 $21$ 种位置；S.10.6 至 S.10.9 证三列互异的 $1344$ 种；S.10.10 至 S.10.12 证恰有两列的 $588$ 种；S.10.13 汇总，并列出仍只有 `NUM` 依据的部分。轮、冲突与焦点的约定（`MODEL`）沿用正文。证明不用正文中掩码公式 $\max(A,\lceil B/2\rceil)$ 的穷举，也不用线性规划顶点解的逐项核对。

## S.10.1 棋盘、单元与规则 {#sec-appendix-s-10-1}

**行与列。** 行号是位索引三个四进制数字的高位所成的数 $0$ 至 $7$，第一个数字的高位为最低位；列号同样由三个高位与低位的异或给出。行号的 $\oplus$ 是逐位异或。焦点 $f$ 的针孔在行 $r_f$、列 $c_f$ 的格上。记

$$
\mathcal X=\{1,6,7\},\qquad \mathcal Y=\{2,5\},\qquad \mathcal Z=\{0,3,4\},
$$

它们把 $0$ 至 $7$ 分成三份。焦点 $f$ 的单元除针孔外如下：

- 臂 $(f,r)$（$0\le r\le 7$，含领椅）：第 $r$ 行去掉 $c_f$ 列的那一格，共 $7$ 格；
- 中心椅 $C_f$：$c_f$ 列去掉针孔，共 $7$ 格；
- 掩码 $X_f$：行 $r_f\oplus\mathcal X$ 上 $f$ 的三条臂之并；
- 掩码 $Y_f$：中心椅 $C_f$ 与行 $r_f\oplus\mathcal Y$ 上 $f$ 的两条臂之并；
- 掩码 $Z_f$：行 $r_f\oplus\mathcal Z$ 上 $f$ 的三条臂之并。

核对针孔 `42` 即可，其余由异或平移得到，而平移只置换行与列。`42` 在第 $7$ 行；外臂 $m$ 在第 $m$ 行，领椅在第 $7$ 行；三条掩码依次由臂 $1,6,0$、由中心椅与臂 $2,5$、由臂 $4,3$ 与领椅组成，把这些行号与 $7$ 异或，恰得 $\mathcal X$、$\mathcal Y$、$\mathcal Z$。说一条掩码盖住某行，指它含该行的臂。每一行恰被 $f$ 的一条掩码盖住。

**写数。** $x_f$、$y_f$、$t_f$、$z_f$ 依次是 $X_f$、$Y_f$、$Z_f$、$C_f$ 的写数，$v_f(r)$ 是臂 $(f,r)$ 的写数，$\mu_f(r)$ 是 $f$ 的盖住第 $r$ 行的那条掩码的写数。再记

$$
e_f(r)=v_f(r)+\mu_f(r),\qquad L(r)=e_a(r)+e_b(r)+e_c(r),\qquad D_f=z_f+y_f,\qquad D=D_a+D_b+D_c .
$$

三个焦点记作 $a,b,c$；$f,g,h$ 总表示这三个焦点的任一排列。$N$ 是轮数，$N^*$ 是最少轮数，$s^+=\max(s,0)$。

**要证的规则。** 跨行单元是十二个：各焦点的中心椅与三条掩码。取 $k\in\{1,2,3,4\}$，给跨行单元 $u$ 以非负整数系数 $\eta_u$，掩码至多 $3$，中心椅至多 $2$；再选至多 $k$ 个不同的行，每行取三条臂中的非空一组。以系数 $\eta_u$ 与所选各臂的系数 $1$ 作写数的加权和 $S$。若对每组两两不交的跨行单元 $s$（含空组），$s$ 中各 $\eta_u$ 之和，加上所选各行里“组中有臂与 $s$ 全不相交”的行数，不超过 $k$，就说 $S/k$ 是合格的数。规则断言：$N^*$ 是各针孔位上的写数与全部合格的数中最大者的上取整。

**合格的数都是下界，且合格只需逐轮检验（`手工推导`）。** 一轮所办的跨行单元成一组两两不交的 $s$，所办的臂都与 $s$ 不交，且每行至多一条，所以一轮给 $S$ 的贡献不超过 $k$，$N$ 轮给出 $S\le kN$。反过来，设加权和 $S$ 的系数与行数合于上述形状，且每一轮的贡献都不超过 $k$，则 $S/k$ 合格：对给定的 $s$，在每个有开放臂的所选行中取一条与 $s$ 不交的臂，不同行的臂互不相交，它们与 $s$ 合成一轮，其贡献正是定义中的和。特别地，若不等式 $S\le kN$ 对一切 $N$ 与一切能在 $N$ 轮办完的请求成立，取 $N=1$ 便知每一轮的贡献不超过 $k$。这段推导未形式化，不计入 Lean 验证。

于是要证的只是上界：$N$ 不小于各针孔位上的写数与全部合格的数时，$N$ 轮够用。

## S.10.2 相交表与位置的型 {#sec-appendix-s-10-2}

**引理 1（相交表，`手工推导`）。** 设 $f\ne g$，$d=r_f\oplus r_g$。跨行单元是否不交由下表决定。

| 单元 | 同一焦点 | 两焦点同列 | 两焦点异列 |
| :--- | :--- | :--- | :--- |
| $C$ 与 $C$ | 无此情形 | 相交 | 不交 |
| $C$ 与 $Y$ | 相交 | 相交 | 相交 |
| $Y$ 与 $Y$ | 无此情形 | 相交 | 相交 |
| $C$ 与 $X$ 或 $Z$ | 不交 | 不交 | 相交 |
| $X$ 与 $X$ | 无此情形 | $d\in\{2,3,4,5\}$ 时不交 | 同左 |
| $Z$ 与 $Z$ | 无此情形 | $d\in\{1,2,5,6\}$ 时不交 | 同左 |
| $X$ 与 $Z$ | 不交 | 相交（此时 $d\ne 0$） | 仅 $d=0$ 时不交 |
| $Y$ 与 $X$ | 不交 | $d\in\{1,6,7\}$ 时不交 | 相交 |
| $Y$ 与 $Z$ | 不交 | $d\in\{3,4,7\}$ 时不交 | 相交 |

臂 $(f,r)$ 与 $g$ 的掩码相交，当且仅当该掩码盖住第 $r$ 行，或者两焦点异列、该掩码是 $Y_g$ 且 $r\ne r_g$；$(f,r)$ 与 $C_g$ 相交，当且仅当两焦点异列且 $r\ne r_g$。两条臂相交，当且仅当它们在同一行。

*证明。* 同一行的两条臂至少共有 $6$ 格，不同行的臂不交。所以两条掩码若盖住同一行就相交。$f$ 与 $g$ 的行集 $r_f\oplus A$、$r_g\oplus B$ 有公共行，当且仅当 $d\in A\oplus B$，其中 $A\oplus B$ 是逐对异或所成的集合。直接计算得

$$
\begin{aligned}
&\mathcal X\oplus\mathcal X=\{0,1,6,7\},\qquad \mathcal Z\oplus\mathcal Z=\{0,3,4,7\},\qquad \mathcal X\oplus\mathcal Z=\{1,2,\dots,7\},\\
&\mathcal X\oplus\mathcal Y=\{2,3,4,5\},\qquad \mathcal Y\oplus\mathcal Z=\{1,2,5,6\}.
\end{aligned}
$$

两焦点同列时，$c_f$ 列上 $C_f$、$C_g$、$Y_f$、$Y_g$ 任两者的部分共有至少 $6$ 格，而一切臂都避开该列；于是表中这一列只由公共行决定，同列时 $d\ne 0$。两焦点异列时，$C_f$ 与 $C_g$ 在不同列上，不交；$C_g$ 在除 $r_g$ 外的每一行上各有一格，且该格属于臂 $(f,r)$。$f$ 的每条掩码至少含两行的臂，故都与 $C_g$ 相交；$Y_g$ 含 $C_g$，故也与 $f$ 的每条掩码相交，$C_f$ 与 $Y_g$ 则因 $C_f$ 与 $g$ 的臂相交而相交。剩下 $X$、$Z$ 之间只看公共行。关于臂的各条由同样的理由得到。这段推导未形式化，不计入 Lean 验证。

**型。** 令 $t(d)=0,1,2,3$ 分别对应 $d\in\{0,7\}$、$\{1,6\}$、$\{2,5\}$、$\{3,4\}$。$t(d)$ 是 $d$ 模子群 $\{0,7\}$ 的类，四个类在 $\oplus$ 下成四元群，非零的两类之和是第三类。所以三对焦点的型只能是 $(0,0,0)$、$(0,t,t)$（$t\ne 0$）或 $1,2,3$ 各一次，最后一种简称型 $(1,2,3)$。

**两个行变换。** 线性映射 $1\leftrightarrow 6,\ 3\leftrightarrow 4$（固定 $2,5,7$）与 $2\leftrightarrow 5,\ 3\leftrightarrow 4$（固定 $1,6,7$）都保持 $\mathcal X$、$\mathcal Y$、$\mathcal Z$。相交关系与盖住关系只依赖行号的异或差，所以用它们与平移改写行号不改变问题。

**位置的数目。** 固定一个焦点，另两个焦点的无序对共 $\binom{63}{2}=1953$ 个。三焦点同列的有 $\binom{7}{2}=21$ 个，三列互异的有 $\binom{7}{2}\cdot 8\cdot 8=1344$ 个，其余 $588$ 个恰有两列。

## S.10.3 轮的类、针孔写与装箱 {#sec-appendix-s-10-3}

一轮的**类**是这样的焦点 $f$ 的集合：该轮含 $C_f$ 或 $Y_f$。由引理 1，类中有两个焦点时，它们异列，所含的都是中心椅，且该轮不含任何掩码。

**引理 2（针孔写，`手工推导`）。** 设除三个针孔外的 $36$ 个单元能在 $N$ 轮内办完，且 $N$ 不小于每个针孔位上的写数（针孔的写数加上其他焦点含该位的各单元的写数），则全部请求能在 $N$ 轮内办完。

*证明。* 含 $f$ 的针孔位的单元两两相交，所以它们的写占用互异的轮，轮数等于这些单元的写数之和。针孔 $f$ 的写只与它们冲突，放进其余的轮即可；三个针孔互不相交，可以分别处理。这段推导未形式化，不计入 Lean 验证。

以下各节都略去针孔写。每个针孔位只添一个 $k=1$ 的下界。

**引理 3（换位，`手工推导`）。** 设焦点 $f$ 独占一列。在任一 $N$ 轮排法中，可以不改变各轮的类与轮数，使类为 $\{f\}$ 的轮中恰有 $\min(x_f,\delta)$ 轮含 $X_f$，恰有 $\min(t_f,\delta)$ 轮含 $Z_f$，其中 $\delta$ 是类为 $\{f\}$ 的轮数。

*证明。* 由引理 1，$X_f$ 与别的焦点的中心椅和 $Y$ 都相交，所以只出现在类为 $\{f\}$ 或 $\varnothing$ 的轮中。设类为 $\{f\}$ 的轮 $R$ 不含 $X_f$，而类为 $\varnothing$ 的轮 $R_0$ 含 $X_f$。把 $X_f$ 与 $R$ 在 $X_f$ 的三行中的臂对换。$R$ 中的跨行单元只有 $C_f$ 或 $Y_f$，以及可能的 $Z_f$，它们都与 $X_f$ 不交，腾空那三行后 $X_f$ 可以放入。$R_0$ 的这三行原来只有 $X_f$，且 $R_0$ 没有中心椅与 $Y$，任何臂都可以放入。每次对换使类为 $\{f\}$ 而含 $X_f$ 的轮多一轮，含 $Z_f$ 的轮数不变。对 $Z_f$ 同样处理。这段推导未形式化，不计入 Lean 验证。

**引理 4（装箱，`手工推导`）。** 给定六条掩码 $X_f$、$Z_f$（$f=a,b,c$）的件数。用 $n$ 个类为 $\varnothing$ 的轮能装下它们，当且仅当每组两两相交的掩码件数之和不超过 $n$，并且在型 $(1,2,3)$ 时六条掩码的总件数不超过 $2n$。

*证明。* 每轮所装的是一组两两不交的掩码；三条两两不交的掩码要占九行，所以一轮至多两条。以六条掩码为顶点，不交者连边，得图 $J$；每轮装 $J$ 的一条边、一个顶点或不装。条件显然必要。

型为 $(0,0,0)$ 或 $(0,t,t)$ 时 $J$ 是二部图：把型为 $0$ 的那对焦点（三对都为 $0$ 时取全部焦点）的 $X$ 染 $0$ 色、$Z$ 染 $1$ 色，第三个焦点的 $X$ 染 $1$ 色、$Z$ 染 $0$ 色。由引理 1，型 $0$ 的一对焦点之间只可能有 $X$ 与 $Z$ 的边，型 $t\ne 0$ 的一对之间只有 $X$ 与 $X$、$Z$ 与 $Z$ 的边，所以每条边的两端异色。把顶点按件数复制，仍得二部图，柯尼希定理给出：用边与单个顶点盖住全部顶点所需的最少个数等于最大独立集的大小，而 $J$ 的独立集就是两两相交的掩码组。

型为 $(1,2,3)$ 时，取名使 $t(r_a\oplus r_b)=3$、$t(r_a\oplus r_c)=1$、$t(r_b\oplus r_c)=2$。$J$ 的边是

$$
X_aZ_a,\quad X_bZ_b,\quad X_cZ_c,\quad X_aX_b,\quad Z_aZ_c,\quad X_bX_c,\quad Z_bZ_c .
$$

$Z_b$ 与 $X_c$ 不相邻，邻点都是 $X_b$ 与 $Z_c$，可以并成一个顶点，件数相加。$J$ 于是成为五元环 $X_a,\ Z_a,\ Z_c,\ \{Z_b,X_c\},\ X_b$。只需证：五元环 $v_1,\dots,v_5$ 上的件数能装进 $n$ 轮，当且仅当每对不相邻的顶点件数之和不超过 $n$，且总件数不超过 $2n$。若某个件数为 $0$，剩下的是四个顶点的路，它是二部图，独立集至多两个顶点，用柯尼希定理。若件数都为正，则五对不相邻顶点的件数之和相加，等于总件数的两倍，不超过 $4n<5n$，所以其中有一对的和小于 $n$，设为 $v_3$ 与 $v_5$。取边 $v_1v_2$ 作一轮：其余四对不相邻的顶点各恰含 $v_1$、$v_2$ 之一，总件数减 $2$，所以全部条件对 $n-1$ 成立，归纳即得。这段推导未形式化，不计入 Lean 验证。

型 $(1,2,3)$ 的总数条件不能由成对条件推出：五元环各顶点一件时，每对不相邻的顶点共两件，而 $n=2$ 不够。

## S.10.4 两列时的拆分引理 {#sec-appendix-s-10-4}

设 $a$、$b$ 同列，$c$ 在另一列，于是 $r_a\ne r_b$，而 $r_c$ 可以等于其中之一。类中含 $c$ 与 $a$、$b$ 之一的轮含两把中心椅，不含掩码。

**引理 5（拆分，`手工推导`）。** 可设含两把中心椅的轮恰有 $\max(0,D-N)$ 轮。

*证明。* 设含两把中心椅的轮有 $m$ 轮。$C_a$、$Y_a$、$C_b$、$Y_b$ 两两相交，$C_c$ 与 $Y_c$ 相交，所以 $D$ 个中心椅与 $Y$ 的写恰占 $D-m$ 轮，类为 $\varnothing$ 的轮有 $N-D+m\ge 0$ 轮。只需证：$m>0$ 且有类为 $\varnothing$ 的轮时，可以改排，使两者各少一轮。这样反复进行，最后 $m=0$ 或 $N-D+m=0$，即 $m=\max(0,D-N)$。

设 $R$ 含 $C_a$ 与 $C_c$（含 $C_b$ 时把下文的 $a$ 换成 $b$），$R_0$ 的类为 $\varnothing$。令 $R_1$ 由 $C_c$ 与 $R_0$ 中 $c$ 的全部单元组成，$R_2$ 由 $C_a$ 与 $R_0$ 中 $a$、$b$ 的全部单元组成。由引理 1，中心椅与同列焦点的 $X$、$Z$ 和臂都不交，所以 $R_1$、$R_2$ 都是合法的轮。$R$ 另外只可能有两种臂：第 $r_c$ 行中 $a$ 或 $b$ 的一条臂 $u$，与第 $r_a$ 行中 $c$ 的臂 $v$，且每行至多一条。

若 $r_a\ne r_c$，$u$ 可以与 $C_a$ 同轮，也可以与 $C_c$ 同轮。$R_0$ 在第 $r_c$ 行至多有一个单元；它若属于 $c$，把 $u$ 放入 $R_2$，否则放入 $R_1$。同样，$R_0$ 在第 $r_a$ 行的单元若属于 $a$ 或 $b$，把 $v$ 放入 $R_1$，否则放入 $R_2$。两条臂在不同的行，互不妨碍。若 $r_a=r_c$，$R$ 至多有 $u$、$v$ 之一，两把中心椅都容许它，而 $R_0$ 在该行至多有一个单元，把它放入该行空着的那一轮。这段推导未形式化，不计入 Lean 验证。

## S.10.5 三焦点同列：21 种位置 {#sec-appendix-s-10-5}

此时 $r_a,r_b,r_c$ 互异，不同焦点在同一行的臂是同一个格集。把每一行看成一个点，公共列看成第九个点 $*$，则 $X_f$、$Z_f$ 是三个行点的集合，$Y_f$ 是两个行点与 $*$ 的集合，臂与中心椅是单点，相交就是有公共点。

**归结为九条掩码。** 设 $N$ 不小于每个点上的写数，即 $L(r)\le N$ 与 $D\le N$。九条掩码若已排进 $N$ 轮，单点的写可以逐个加入：某点还缺一次写时，该点上至多用去 $N-1$ 轮。所以只需排九条掩码。

三对焦点的型不能全为 $0$，因为 $0$ 型的一对此时必有 $r_f\oplus r_g=7$。

**定理 A（三焦点同列，`手工推导`）。** $N^*$ 是下列各数最大者的上取整：各针孔位上的写数；$L(r)$（$0\le r\le 7$）与 $D$；每组两两相交的掩码的写数之和；以及下列各数的一半。

- 型 $(0,t,t)$，$a,b$ 是型为 $0$ 的一对：$\max(x_a,t_a)+\max(x_b,t_b)+y_a+y_b+\pi$，其中 $t=1,2,3$ 时 $\pi$ 依次为 $y_c+t_c$、$x_c+t_c$、$x_c+y_c$。
- 型 $(1,2,3)$，取名使 $t(r_a\oplus r_b)=3$、$t(r_a\oplus r_c)=1$、$t(r_b\oplus r_c)=2$，令 $p=x_a+t_b+t_c$、$q=t_a+x_b+x_c$：

$$
\begin{aligned}
&p+q,\qquad p+(y_a+x_b+y_c),\qquad p+(t_a+x_b+y_c),\qquad p+(y_a+y_b+y_c),\\
&q+(x_a+y_b+t_c),\qquad q+(y_a+y_b+t_c),\qquad q+(y_a+y_b+y_c).
\end{aligned}
$$

*型 $(0,t,t)$ 的证明。* 由引理 1（$d=7$），$X_a$、$Z_a$ 与 $X_b$、$Z_b$ 都相交，$Y_a$ 与 $Y_b$ 相交，而 $a$、$b$ 的 $Y$ 与 $a$、$b$ 的 $X$、$Z$ 都不交。以 $W_X$、$W_Y$、$W_Z$ 记含 $a$ 或 $b$ 的 $X$、$Y$、$Z$ 的轮的集合，大小依次为 $x=x_a+x_b$、$y=y_a+y_b$、$t'=t_a+t_b$。三者之间只有一个限制：$h=\lvert W_X\cap W_Z\rvert$ 不超过

$$
M=\min(x_a,t_a)+\min(x_b,t_b),\qquad x+t'-M=\max(x_a,t_a)+\max(x_b,t_b),
$$

而 $0$ 到 $M$ 的每个值都取得到。$c$ 的三条掩码互不妨碍。

$t=1$ 时，由引理 1，$X_c$ 须避开 $W_X\cup W_Z$，$Y_c$ 须避开 $W_Y\cup W_Z$，$Z_c$ 须避开 $W_X\cup W_Y$。所以要求 $x+t'-h\le N-x_c$，并且 $W_Y$ 与 $W_Z$ 至少共有 $K=(y+t'+y_c-N)^+$ 轮，与 $W_X$ 至少共有 $K'=(x+y+t_c-N)^+$ 轮。由成对相交的掩码组，$t'+y_c$、$y+y_c$、$y+t_c$、$x+t_c$ 都不超过 $N$，所以 $K\le\min(y,t')$，$K'\le\min(x,y)$。含这两种重叠的 $W_Y$ 最少有 $\max(K,K',K+K'-h)$ 轮，因为 $W_X\cap W_Z$ 中的轮可以两处都算；其余各轮可以任选。于是 $N$ 轮够用，当且仅当有整数 $h$ 满足

$$
\max\bigl(0,\ x+t'+x_c-N,\ K+K'-y\bigr)\le h\le M .
$$

由 $x+t'-M+x_c=\max(x_a,t_a)+\max(x_b,t_b)+x_c\le N$（两两相交的掩码组），第二项不超过 $M$。$K$、$K'$ 之一为 $0$ 时第三项不为正。两者都为正时，第三项不超过 $M$ 就是 $\max(x_a,t_a)+\max(x_b,t_b)+y+y_c+t_c\le 2N$。各数都是整数，所以有实数 $h$ 时就有整数 $h$。

$t=3$ 时把 $X$ 与 $Z$ 处处互换，引理 1 的有关各行随之互换，结论中的 $y_c+t_c$ 变成 $y_c+x_c$。

$t=2$ 时，$X_c$ 须避开 $W_Y\cup W_Z$，$Z_c$ 须避开 $W_X\cup W_Y$，$Y_c$ 须避开三者之并。令 $K=(y+t'+x_c-N)^+$、$K'=(x+y+t_c-N)^+$，同上有 $K\le\min(y,t')$、$K'\le\min(x,y)$。把 $W_Y$ 其余的轮尽量放在 $W_X\cup W_Z$ 内，三者之并有 $\max(x+t'-h,\,y)$ 轮。条件成为 $y+y_c\le N$ 与

$$
\max\bigl(0,\ x+t'+y_c-N,\ K+K'-y\bigr)\le h\le M ,
$$

前两项由两两相交的掩码组不超过 $M$，第三项给出所列的一半，其中 $\pi=x_c+t_c$。

*型 $(1,2,3)$ 的证明。* 由引理 1，$X_a$ 与 $Y_b,Z_b,X_c,Z_c$ 相交，$Y_a$ 与 $X_b,Y_b,Y_c,Z_c$ 相交，$Z_a$ 与 $X_b,Z_b,X_c,Y_c$ 相交；$b$ 与 $c$ 的掩码之间只有 $X_bX_c$ 与 $Z_bZ_c$ 两对不交。$a$ 的三条掩码互不妨碍，所以只需排 $b$、$c$ 的掩码，使含 $Y_b,Z_b,X_c,Z_c$ 之一的轮至多 $N-x_a$ 轮，对 $Y_a$、$Z_a$ 同样。设 $i$ 轮含 $X_bX_c$，$j$ 轮含 $Z_bZ_c$；其余的轮只含 $b$ 的或只含 $c$ 的掩码，在这两部分里各让三条掩码所占的轮逐层包含，便同时使上述各个轮数最少。条件是 $0\le i\le\min(x_b,x_c)$、$0\le j\le\min(t_b,t_c)$ 与

$$
\begin{aligned}
i+j+\max(y_b,\,t_b-j)+\max(x_c-i,\,t_c-j)+x_a&\le N,\\
i+j+\max(x_b-i,\,y_b)+\max(y_c,\,t_c-j)+y_a&\le N,\\
i+j+\max(x_b-i,\,t_b-j)+\max(x_c-i,\,y_c)+t_a&\le N.
\end{aligned}
$$

$b$、$c$ 本身能排进 $N$ 轮已含在其中，因为 $b$ 的一项与 $c$ 的一项的九种搭配都已出现。展开各个最大值，得十二个不等式。其中 $x_a+t_b+x_c$、$y_a+x_b+t_c$、$t_a+t_b+x_c$ 不超过 $N$ 是两两相交的掩码组；其余为 $i-j\le N-p$、$j-i\le N-q$ 与

$$
\begin{aligned}
j&\le N-x_a-y_b-x_c,&\quad j&\le N-y_a-x_b-y_c,&\quad j&\le N-t_a-x_b-y_c,\\
i&\le N-x_a-y_b-t_c,&\quad i&\le N-y_a-y_b-t_c,&\quad i&\le N-t_a-t_b-y_c,\\
i+j&\le N-y_a-y_b-y_c .
\end{aligned}
$$

这七个右端由两两相交的掩码组都不为负。

*必要性。* 由 $i-j\le N-p$ 与 $j-i\le N-q$ 相加得 $p+q\le 2N$。由前者 $j\ge p-N$，与 $j$ 的后两个上界和 $i+j$ 的上界合并，得含 $p$ 的三个半数；由后者 $i\ge q-N$，与 $i$ 的前两个上界和 $i+j$ 的上界合并，得含 $q$ 的三个。

*充分性。* 若 $p,q\le N$，取 $i=j=0$。若 $p>N$，取 $i=0$、$j=p-N$，则 $j-i\le N-q$ 就是 $p+q\le 2N$；$j\le t_b$ 与 $j\le t_c$ 就是 $x_a+t_c\le N$ 与 $x_a+t_b\le N$；$j$ 的第一个上界由 $(x_a+t_b+x_c)+(x_a+y_b+t_c)\le 2N$ 得到，后两个上界与 $i+j$ 的上界是所列的半数。若 $q>N$，取 $j=0$、$i=q-N$，则 $i\le x_b$ 与 $i\le x_c$ 就是 $t_a+x_c\le N$ 与 $t_a+x_b\le N$；$i$ 的第三个上界由 $(t_a+t_b+x_c)+(t_a+x_b+y_c)\le 2N$ 得到，其余是所列的半数。这里的 $i$、$j$ 都是整数。

两种情形中，所列各数都是由必要条件得到的，所以都是下界；它们不超过 $N$ 时已给出 $N$ 轮的排法。这段推导未形式化，不计入 Lean 验证。

定理 A 的各数中 $k\le 2$，全部系数都是 $1$，至多用一行。由 S.10.1，它们都是合格的数或针孔位上的写数。

## S.10.6 三列互异：约化成四个整数 {#sec-appendix-s-10-6}

设三列互异，$N$ 固定。以 $\alpha_f$ 记类为 $\{g,h\}$ 的轮数，$m$ 记类为 $\{a,b,c\}$ 的轮数，

$$
S=\alpha_a+\alpha_b+\alpha_c+m,\qquad s_f=S-\alpha_f=\alpha_g+\alpha_h+m,\qquad D'_f=D_f-s_f .
$$

类为 $\{f\}$ 的轮有 $D'_f$ 轮。含两个焦点的轮省下一轮，含三个的省下两轮，所以类为 $\varnothing$ 的轮有 $n_0=N-D+S+m$ 轮。$Y_f$ 只能在类为 $\{f\}$ 的轮中，故 $D'_f\ge y_f$，即 $s_f\le z_f$。每个焦点都独占一列，由引理 3，可设类为 $\varnothing$ 的轮中恰有 $(x_f-D'_f)^+$ 个 $X_f$ 与 $(t_f-D'_f)^+$ 个 $Z_f$，称为溢出的掩码。

由引理 1，臂 $(g,r)$ 可以放进类为 $F$ 的轮，当且仅当对 $F$ 中每个不同于 $g$ 的 $f$ 有 $r=r_f$，且该轮没有掩码盖住第 $r$ 行。

**记号。** 说 $r_f$ 独占，指 $r_g$ 与 $r_h$ 都不等于 $r_f$；不含针孔的行称为普通行。令 $\lambda=D-N$，并且

- $E_f$ 是 $y_f$ 与各 $e_f(r)$（$r\ne r_g,r_h$）的最大值，$\ell_f=D_g+D_h+E_f-N$；
- $V_f$ 是下列各数的最大值：$e_g(r)+e_h(r)$（$r$ 为普通行）；$e_g(r_g)+\mu_h(r_g)$（$r_g$ 独占）；$e_h(r_h)+\mu_g(r_h)$（$r_h$ 独占）；$g$ 的一条与 $h$ 的一条相交的 $X$、$Z$ 掩码的写数之和。令 $u_f=N-D_f-V_f$；
- $T$ 是下列各数的最大值：$L(r)$（$r$ 为普通行）；$e_f(r_f)+\mu_g(r_f)+\mu_h(r_f)$（$r_f$ 独占，$f$ 任意）；三焦点各出一条、两两相交的 $X$、$Z$ 掩码的写数之和。令 $\sigma=N-T$；
- $p_f=N-L(r_f)$，仅在 $r_f$ 独占时有定义；
- $Q_f$ 是 $e_g(r)+e_h(r)+\mu_f(r)$ 在 $r\in\{r_g,r_h\}$、$r\ne r_f$ 上的最大值，没有这样的 $r$ 时无定义；
- 仅对型 $(1,2,3)$，取名同引理 4：$W=x_a+t_a+x_b+t_b+x_c+t_c$，$\tau_c=2N-D_c-(W-x_c)$，$\tau_b=2N-D_b-(W-t_b)$。

凡含无定义之量的条件一律略去。

**引理 6（约化，`手工推导`）。** 三列互异时，$N$ 轮够用，当且仅当有整数 $\alpha_a,\alpha_b,\alpha_c,m\ge 0$ 满足

1. $S+m\ge\lambda$；
2. $\alpha_f+m\ge\ell_f$；
3. $\alpha_f\le u_f$；
4. $\alpha_f+m\le p_f$；
5. $\alpha_g+\alpha_h+m\le z_f$，且 $\alpha_g+\alpha_h+m\le N-Q_f$；
6. $S\le\sigma$；
7. 型 $(1,2,3)$ 时，$2S\le 2N-W$，$S+\alpha_c\le\tau_c$，$S+\alpha_b\le\tau_b$；
8. $e_g(r)+e_h(r)+D_f\le N$（$r\in\{r_g,r_h\}$，$r\ne r_f$），且 $L(r)\le N$（$r$ 为含针孔的行）。

*证明。* 各轮的类与掩码排定后，各行可以分别处理。同一行的臂两两相交，要占互异的轮。溢出的、盖住同一行的掩码属于不同焦点，两两相交，所以类为 $\varnothing$ 的轮中第 $r$ 行空着的恰有 $n_0-\sum_f(\mu_f(r)-D'_f)^+$ 轮，与这些掩码放在哪几轮无关；类为 $\{f\}$ 的轮中第 $r$ 行空着的有 $(D'_f-\mu_f(r))^+$ 轮。臂 $f$ 先用只有它能用的空位，再用公共空位，霍尔条件便化为一个不等式。下面反复用到：$v\ge 0$ 时 $(v-(D'-\mu)^+)^++(\mu-D')^+=(v+\mu-D')^+$。

*普通行。* 臂 $f$ 只能放进类为 $\{f\}$ 与 $\varnothing$ 的轮。条件是 $\sum_f(e_f(r)-D'_f)^+\le n_0$，即对焦点的每个子集 $F$ 有 $\sum_{f\in F}(e_f(r)-D'_f)\le n_0$。代入 $D'_f=D_f-S+\alpha_f$ 与 $n_0$：$F=\varnothing$ 给出条件 1；$F=\{f\}$ 给出 2；$F=\{g,h\}$ 给出 3；三个焦点给出 6。

*独占的行 $r=r_f$。* 类为 $\{f\}$ 与 $\varnothing$ 的空位三条臂都能用；臂 $g$ 另有类为 $\{g\}$ 与 $\{f,g\}$ 的轮，后者有 $\alpha_h$ 轮。条件是

$$
e_f+\sum_{g\ne f}\max\bigl(e_g-D'_g-\alpha_h,\ \mu_g-D'_g,\ 0\bigr)\le n_0+D'_f=N-D_g-D_h+m+\alpha_f ,
$$

其中各量取在行 $r_f$ 上，$h$ 是异于 $f,g$ 的焦点。对两个焦点各选最大值中的一项，得：

| 两个焦点所选的项 | 所得的条件 |
| :--- | :--- |
| $0$ 与 $0$ | $r=r_f$ 时的条件 2 |
| $e_g-D'_g-\alpha_h$ 与 $0$ | $e_f+e_g+D_h\le N$，属条件 8 |
| $\mu_g-D'_g$ 与 $0$ | $\alpha_h\le N-D_h-e_f-\mu_g$，属条件 3 |
| $e_g-D'_g-\alpha_h$ 与 $e_h-D'_h-\alpha_g$ | 条件 4 |
| $e_g-D'_g-\alpha_h$ 与 $\mu_h-D'_h$ | $s_h\le N-e_f-e_g-\mu_h$，属条件 5 |
| $\mu_g-D'_g$ 与 $\mu_h-D'_h$ | $S\le N-e_f-\mu_g-\mu_h$，属条件 6 |

*恰有两个针孔的行 $r=r_f=r_g\ne r_h$。* 类不含 $h$ 的轮三条臂都能用，类含 $h$ 的轮只有臂 $h$ 能用，其中类多于一个焦点的有 $s_h$ 轮。条件是

$$
e_f+e_g+\max\bigl(e_h-s_h-D'_h,\ \mu_h-D'_h,\ 0\bigr)\le n_0+D'_f+D'_g+\alpha_h=N-D_h ,
$$

三项依次给出 $L(r)\le N$、条件 5 与条件 8。

*三个针孔同在的行。* 每一轮三条臂都能用，条件是 $L(r)\le N$。

*溢出的掩码。* 由引理 4，它们装得进 $n_0$ 轮，当且仅当两两相交的各组之和不超过 $n_0$，且型 $(1,2,3)$ 时总数不超过 $2n_0$。同一焦点的 $X$、$Z$ 不交，所以两两相交的一组里每个焦点至多一条。$f$ 的一条掩码盖住三行，其中至多两行是 $r_g,r_h$，所以它的写数不超过 $E_f$，单条掩码的条件含于条件 2；两条的含于 3，三条的含于 6。型 $(1,2,3)$ 时，总数条件等价于：对六条掩码的每个子集 $V$，$V$ 中各掩码的写数与相应 $D'$ 之差的和不超过 $2n_0$。$V$ 取全部六条，得 $2S\le 2N-W$；只缺 $X_c$，得 $S+\alpha_c\le\tau_c$；只缺 $Z_b$，得 $S+\alpha_b\le\tau_b$。其余的 $V$ 或者缺 $X_a,Z_a,X_b,Z_c$ 之一，或者同时缺 $Z_b$ 与 $X_c$，都落在五元环去掉一个顶点所成的路上，路的四个顶点分成两组不相邻的顶点，$V$ 因而是两组两两相交的掩码之并，条件已包含在前面。

最后，$E_f$ 中的项 $y_f$ 只多给出 $y_f-D'_f\le n_0$，它由 $y_f\le D'_f$ 与 $n_0\ge 0$ 得到。条件 5 的前半就是 $D'_f\ge y_f$，它也保证各类的轮数都不为负、中心椅够用。反过来，有了满足各条件的整数，按上述各步即排出 $N$ 轮。这段推导未形式化，不计入 Lean 验证。

## S.10.7 三列互异：定理 B {#sec-appendix-s-10-7}

**定理 B（三列互异，`手工推导`）。** $N$ 轮够用，当且仅当下列条件全部成立；$f,g,h$ 取遍三个焦点的一切排列。

- $k=1$：(A1) $D_f+V_f\le N$；(A2) $E_g+y_f+D_h\le N$；(A3) $T\le N$；(A4) $L(r)\le N$（$r$ 为含针孔的行）；(A5) $e_g(r)+e_h(r)+D_f\le N$（$r\in\{r_g,r_h\}$，$r\ne r_f$）。
- $k=2$：(B1) $\ell_f\le\sigma$；(B2) $\ell_f\le u_f+z_f$；(B3) $\ell_g\le N-Q_f$；(B4) $\ell_f\le p_f$。
- $k=3$：(C1) $\ell_f\le u_f+N-Q_f$；(C2) $\ell_g\le u_g+p_f$；(C3) $\ell_g+\ell_h\le p_f+z_f$。
- $k=4$：(E1) $\ell_g+\ell_h\le p_f+\sigma$；(E2) $\ell_g+\ell_h\le p_f+N-Q_f$；(E3) $\lambda\le p_a+p_b+p_c$（三个针孔行互异时）。
- 仅对型 $(1,2,3)$：$k=2$ 的 (H1) $W\le 2N$、(H2) $\tau_b\ge 0$ 且 $\tau_c\ge 0$；$k=3$ 的 (C4) $\ell_a\le\tau_c$。

每一条都形如“写数的加权和 $\le kN$”，$k$ 如所标。例如 (E1) 是

$$
L(r_f)+T+E_g+E_h+2D_f+D_g+D_h\le 4N .
$$

所以 $N^*$ 是相应各商的最大值的上取整。

*必要性。* 设引理 6 的整数存在。(A1)、(A3)、(H1)、(H2) 与独占行的 (A4) 是 $\alpha,m\ge 0$ 代入条件 3、6、7、4 的结果，(A5) 与其余的 (A4) 是条件 8。其他各条由下表得到，左列用条件 2（(E3) 用条件 1）。

| 条件 | 用到的不等式 |
| :--- | :--- |
| (A2) | $\ell_g\le\alpha_g+m\le s_f\le z_f$ |
| (B1) | $\ell_f\le\alpha_f+m\le S\le\sigma$ |
| (B2)、(C1) | $\ell_f\le\alpha_f+m\le u_f+s_f$，$s_f\le z_f$，$s_f\le N-Q_f$ |
| (B3) | $\ell_g\le\alpha_g+m\le s_f\le N-Q_f$ |
| (B4) | $\ell_f\le\alpha_f+m\le p_f$ |
| (C2) | $\ell_g\le\alpha_g+m\le u_g+(\alpha_f+m)\le u_g+p_f$ |
| (C3)、(E2) | $\ell_g+\ell_h\le\alpha_g+\alpha_h+2m\le(\alpha_f+m)+s_f$ |
| (E1) | $\ell_g+\ell_h\le\alpha_g+\alpha_h+2m\le(\alpha_f+m)+S$ |
| (E3) | $\lambda\le S+m\le(\alpha_a+m)+(\alpha_b+m)+(\alpha_c+m)$ |
| (C4) | $\ell_a\le\alpha_a+m\le S\le S+\alpha_c\le\tau_c$ |

*充分性：几条关系。* 设各条件成立。先注意 $f$ 的任何掩码的写数都不超过 $E_f$：$y_f$ 在 $E_f$ 的定义中，$X_f$、$Z_f$ 各盖住三行，至少一行不是 $r_g,r_h$。

- (R1) $\lambda-u_f\le\ell_g+\ell_h$。它就是 $V_f\le E_g+E_h$，对 $V_f$ 的每一项都成立。
- (R2) 对每个 $f$ 有 $\lambda-\sigma\le\ell_f$，且至少对一个 $f$ 有 $\lambda-\sigma\le\ell_f-u_f$。前者是 $D_f+T-E_f\le N$。从 $T$ 的最大项中去掉属于 $f$ 的部分，这部分不超过 $E_f$；余下的 $g$、$h$ 两部分是 $V_f$ 的一项，用 (A1)；例外是最大项取 $e_f(r_f)+\mu_g(r_f)+\mu_h(r_f)$ 而 $\mu_g$、$\mu_h$ 中有一条是 $Y$，此时设它是 $Y_g$，余下的部分不超过 $y_g+E_h$，用 (A2)。后者是 $T\le E_f+V_f$：最大项为 $e_x(r_x)+\mu_y(r_x)+\mu_z(r_x)$（$x,y,z$ 为三个焦点）时取 $f=y$，因为 $e_x(r_x)+\mu_z(r_x)$ 是 $V_y$ 的一项；其他情形任取 $f$。
- (R3) $\lambda-z_f\le\ell_f$，因为 $y_f\le E_f$；$\lambda-(N-Q_f)\le\ell_f$，即 $D_f+Q_f-E_f\le N$，用 $\mu_f\le E_f$ 与 (A5)。

*$m$ 的取法。* 令 $m$ 为下列各数中的最小者：各 $p_f$、$z_f$、$N-Q_f$，$\sigma$；三个针孔行互异时还有 $p_a+p_b+p_c-\lambda$；型 $(1,2,3)$ 时还有 $\lfloor N-W/2\rfloor$、$\tau_b$、$\tau_c$。$m$ 是整数。由 (A3)、(A4)、(E3)、(H1)、(H2) 得 $m\ge 0$，其中 $Q_f\le N$ 是因为 $Q_f$ 的每一项不超过相应的 $L(r)$。条件 7 的第一条右端是半整数时，左端 $S$ 是整数，所以先把 $N-W/2$ 向下取整不损失什么。再令

$$
\mathrm{lo}_f=(\ell_f-m)^+,\qquad \mathrm{hi}_f=\min(u_f,\ p_f-m),
$$

$r_f$ 不独占时 $\mathrm{hi}_f=u_f$。

*$\alpha$ 的取法。* 若 $\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c\ge\lambda-2m$，取 $\alpha_f=\mathrm{lo}_f$，称为第一情形。否则取整数 $\mathrm{lo}_f\le\alpha_f\le\mathrm{hi}_f$，使其和恰为 $\lambda-2m$，称为第二情形。只要下面的 (F1) 与 (F2) 成立，这样的 $\alpha$ 就存在，条件 1 至 4 随之成立；条件 8 就是 (A4) 与 (A5)。以下先设 $m$ 的最小值不是由 $\lfloor N-W/2\rfloor$、$\tau_b$、$\tau_c$ 取到；这三种情形与条件 7 留到 S.10.8。

(F1) $\mathrm{lo}_f\le\mathrm{hi}_f$，并且 $\ell_f-u_f\le m$。$0\le u_f$ 是 (A1)，$m\le p_f$ 是取法，$\ell_f\le p_f$ 是 (B4)。对 $\ell_f-u_f\le m$ 逐一看 $m$ 等于哪个数：

| $m$ 等于 | $\ell_f\le u_f+m$ 的依据 |
| :--- | :--- |
| $p_f$ | (B4)、(A1) |
| $p_g$ | (C2) |
| $z_f$ | (B2) |
| $z_g$ | (A2) 即 $\ell_f\le z_g$，与 (A1) |
| $N-Q_f$ | (C1) |
| $N-Q_g$ | (B3)、(A1) |
| $\sigma$ | (B1)、(A1) |
| $p_a+p_b+p_c-\lambda$ | (R1) 与 (B4)：$\ell_f+\lambda-u_f\le\ell_a+\ell_b+\ell_c\le p_a+p_b+p_c$ |

(F2) $\lambda-2m\le\mathrm{hi}_a+\mathrm{hi}_b+\mathrm{hi}_c$。按各 $\mathrm{hi}$ 取哪一项分四种。三个都取 $p_f-m$：由 $m\le p_a+p_b+p_c-\lambda$。取 $p_f-m$、$p_g-m$、$u_h$：由 (R1) 与 (B4)，$\lambda-u_h\le\ell_f+\ell_g\le p_f+p_g$。取 $p_f-m$、$u_g$、$u_h$：由 (R1)、(B4) 与 (F1)，$\lambda-u_g-u_h-p_f\le(\ell_h-u_h)+(\ell_f-p_f)\le m$。三个都取 $u$：$\lambda-u_a-u_b-u_c\le(\ell_b-u_b)+(\ell_c-u_c)\le 2m$。

*第二情形的条件 5、6。* 此时 $S=\lambda-m$，$s_f=S-\alpha_f\le\lambda-m-(\ell_f-m)=\lambda-\ell_f$，由 (R3) 不超过 $z_f$ 与 $N-Q_f$。由 (R2) 与 (F1)，对某个 $f$ 有 $\lambda-\sigma\le\ell_f-u_f\le m$，即 $S\le\sigma$。

*第一情形的条件 5。* 此时 $S=\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c+m$。

(F3) 对 $q=z_f$ 与 $q=N-Q_f$ 有 $\mathrm{lo}_g+\mathrm{lo}_h+m\le q$。首先 $m\le q$，$\ell_g,\ell_h\le q$（(A2)、(B3)），所以只需看 $\mathrm{lo}_g$、$\mathrm{lo}_h$ 都为正的情形，此时 $\ell_g,\ell_h>m$，要证 $\ell_g+\ell_h-m\le q$。由 (A2) 与 (B3)，$m$ 不等于任何 $z_x$ 或 $N-Q_x$，因为 $g$、$h$ 之一异于 $x$；由 (B4)，$m\ne p_g,p_h$；由 (B1)，$m\ne\sigma$。若 $m=p_f$，用 (C3) 与 (E2)。若 $m=p_a+p_b+p_c-\lambda$，由 (R3) 与 (B4) 得 $\lambda-q\le\ell_f\le p_f$，再加 $\ell_g+\ell_h\le p_g+p_h$。

*第一情形的条件 6。*

(F4) $\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c+m\le\sigma$。没有正的 $\mathrm{lo}$ 时是 $m\le\sigma$，恰有一个时是 (B1)。恰有 $\mathrm{lo}_g$、$\mathrm{lo}_h$ 为正时，同上只剩 $m=p_f$，用 (E1)，与 $m=p_a+p_b+p_c-\lambda$，用 $\lambda-\sigma\le\ell_f\le p_f$ 与 $\ell_g+\ell_h\le p_g+p_h$。三个都为正时，(B4) 又排除 $m=p_f$，只剩 $m=p_a+p_b+p_c-\lambda$，要证 $\ell_a+\ell_b+\ell_c-2m\le\sigma$。取 (R2) 后半中的 $f$，与 (R1) 相加，

$$
2\lambda\le\sigma+(\ell_f-u_f)+(u_f+\ell_g+\ell_h)=\sigma+\ell_a+\ell_b+\ell_c ,
$$

所以 $2m\ge 2(\ell_a+\ell_b+\ell_c)-2\lambda\ge\ell_a+\ell_b+\ell_c-\sigma$。

型不是 $(1,2,3)$ 时证明到此完成。这段推导未形式化，不计入 Lean 验证。

## S.10.8 三列互异且型为 $(1,2,3)$：半数条件 {#sec-appendix-s-10-8}

取名同引理 4。由平移设 $r_c=0$，于是 $r_a\in\{1,6\}$、$r_b\in\{2,5\}$；再用 S.10.2 的两个行变换，可设 $r_a=1$、$r_b=2$。盖住各行的掩码是

| 行 | $0=r_c$ | $1=r_a$ | $2=r_b$ | $3,4$ | $5$ | $6$ | $7$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $a$ | $X$ | $Z$ | $Z$ | $Y$ | $Z$ | $X$ | $X$ |
| $b$ | $Y$ | $Z$ | $Z$ | $X$ | $X$ | $Z$ | $Y$ |
| $c$ | $Z$ | $X$ | $Y$ | $Z$ | $Y$ | $X$ | $X$ |

$E_a$ 是 $e_a(r)$ 在 $r\in\{1,3,4,5,6,7\}$ 上的最大值，$E_b$ 的行是 $2$ 至 $7$，$E_c$ 的行是 $0,3,4,5,6,7$，各 $y_f$ 已含在其中。记 $W_c=W-x_c$，$W_b=W-t_b$。以 $e_f$ 记 $e_f(r)$，$r$ 是达到最大值的行。

由引理 1，$b$、$c$ 之间相交的 $X$、$Z$ 对是 $X_bZ_c$、$Z_bX_c$；$a$、$c$ 之间是 $X_aX_c$、$X_aZ_c$、$Z_aX_c$；$a$、$b$ 之间是 $X_aZ_b$、$Z_aX_b$、$Z_aZ_b$。所以下列各数都不超过 $V_a$、$V_b$、$V_c$ 之一：

$$
\begin{aligned}
&x_b+t_c,\ t_b+x_c\le V_a;\qquad x_a+x_c,\ x_a+t_c,\ t_a+x_c\le V_b;\qquad x_a+t_b,\ t_a+x_b,\ t_a+t_b\le V_c;\\
&e_f(r)+\mu_g(r)\le V_h\qquad(r=r_f\ \text{或}\ r\ \text{为普通行}).
\end{aligned}
$$

**引理 7（配对，`手工推导`）。** 下列不等式成立：

- (M1) $E_c+W_c\le V_a+V_b+V_c$；(M2) $E_b+W_c\le V_a+2V_c$；
- (M3) $E_b+W_b\le V_a+V_b+V_c$；(M4) $E_c+W_b\le V_a+2V_b$；(M5) $E_a+W_b\le 2V_b+V_c$；
- (M6) $E_c+x_a+x_b+t_c\le V_a+V_b$；
- (M7) $E_a+E_b+W\le V_a+V_b+2V_c$；(M8) $E_b+E_c+W\le 2V_a+V_b+V_c$。

*证明。* 对取到最大值的每个可能的行，把左端拆成上面列出的数对；数对依次写出。

| 式 | 行 | 数对 |
| :--- | :--- | :--- |
| (M1) | $0,6,7$ | $e_c+x_a$，$t_a+t_b$，$x_b+t_c$ |
| | $3,4$ | $e_c+x_b$，$x_a+t_c$，$t_a+t_b$ |
| | $5$ | $e_c+t_a$，$x_a+t_b$，$x_b+t_c$ |
| (M2) | $2,5$ | $e_b+t_a$，$x_a+t_b$，$x_b+t_c$ |
| | $3,4$ | $e_b+t_c$，$x_a+t_b$，$t_a+x_b$ |
| | $6,7$ | $e_b+x_a$，$t_a+t_b$，$x_b+t_c$ |
| (M3) | $2,5$ | $e_b+t_a$，$x_a+x_c$，$x_b+t_c$ |
| | $3,4$ | $e_b+t_c$，$x_a+x_c$，$t_a+x_b$ |
| | $6,7$ | $e_b+x_a$，$t_a+x_c$，$x_b+t_c$ |
| (M4) | $0,6,7$ | $e_c+x_a$，$t_a+x_c$，$x_b+t_c$ |
| | $3,4$ | $e_c+x_b$，$x_a+t_c$，$t_a+x_c$ |
| | $5$ | $e_c+t_a$，$x_a+x_c$，$x_b+t_c$ |
| (M5) | $1,6,7$ | $e_a+x_c$，$x_a+t_c$，$t_a+x_b$ |
| | $3,4,5$ | $e_a+x_b$，$x_a+t_c$，$t_a+x_c$ |
| (M6) | $0,6,7$ | $e_c+x_a$，$x_b+t_c$ |
| | $3,4,5$ | $e_c+x_b$，$x_a+t_c$ |

(M7) 与 (M8) 各有两个行号：

| 式 | 第一个焦点的行 | 第二个焦点的行 | 数对 |
| :--- | :--- | :--- | :--- |
| (M7) | $a$：$1,6$ | $b$：$2,5$ | $e_a+t_b$，$e_b+t_a$，$x_a+x_c$，$x_b+t_c$ |
| | $a$：$7$ | $b$：$2,5$ | $e_a+x_c$，$e_b+t_a$，$x_a+t_b$，$x_b+t_c$ |
| | $a$：$3,4,5$ | $b$：$2,5$ | $e_a+x_b$，$e_b+t_a$，$x_a+t_c$，$t_b+x_c$ |
| | $a$：$1,6$ | $b$：$3,4$ | $e_a+t_b$，$e_b+t_c$，$x_a+x_c$，$t_a+x_b$ |
| | $a$：$7$ | $b$：$3,4$ | $e_a+x_c$，$e_b+t_c$，$x_a+t_b$，$t_a+x_b$ |
| | $a$：$3,4,5$ | $b$：$3,4$ | $e_a+x_b$，$e_b+t_c$，$x_a+t_b$，$t_a+x_c$ |
| | $a$：$1,6$ | $b$：$6,7$ | $e_a+t_b$，$e_b+x_a$，$t_a+x_c$，$x_b+t_c$ |
| | $a$：$7$ | $b$：$6,7$ | $e_a+x_c$，$e_b+x_a$，$t_a+t_b$，$x_b+t_c$ |
| | $a$：$3,4,5$ | $b$：$6,7$ | $e_a+x_b$，$e_b+x_c$，$x_a+t_c$，$t_a+t_b$ |
| (M8) | $b$：$2,5$ | $c$：$0,6,7$ | $e_b+t_a$，$e_c+x_a$，$x_b+t_c$，$t_b+x_c$ |
| | $b$：$3,4$ | $c$：$0,6,7$ | $e_b+t_c$，$e_c+x_a$，$t_a+x_b$，$t_b+x_c$ |
| | $b$：$6,7$ | $c$：$0,6,7$ | $e_b+x_c$，$e_c+x_a$，$t_a+t_b$，$x_b+t_c$ |
| | $b$：$2,5$ | $c$：$3,4,5$ | $e_b+t_a$，$e_c+x_b$，$x_a+t_c$，$t_b+x_c$ |
| | $b$：$3,4$ | $c$：$3,4,5$ | $e_b+t_c$，$e_c+x_b$，$x_a+t_b$，$t_a+x_c$ |
| | $b$：$6,7$ | $c$：$3,4,5$ | $e_b+x_c$，$e_c+x_b$，$x_a+t_c$，$t_a+t_b$ |

每一行中各掩码写数恰用一次，各数对所属的 $V$ 的个数与右端一致。这段推导未形式化，不计入 Lean 验证。

**定理 B 证明的完成（`手工推导`）。** 分四步。

*第一步：各 $\ell_f\le\tau_c$，且第一情形中 $S+\alpha_c\le\tau_c$。* 代入定义，(M1) 就是 $\ell_c+u_a+u_b+u_c\le\tau_c$；(M2) 与 (A1)（$2V_c+2D_c\le 2N$）给出 $\ell_b+u_a\le\tau_c$；$\ell_a\le\tau_c$ 是 (C4)。各 $u_f\ge 0$，所以三个 $\ell_f$ 都不超过 $\tau_c$。第一情形中，$\mathrm{lo}_c>0$ 时 $S+\alpha_c=\ell_c+\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c\le\ell_c+u_a+u_b+u_c$；$\mathrm{lo}_c=0<\mathrm{lo}_b$ 时 $S+\alpha_c=\mathrm{lo}_a+\ell_b\le u_a+\ell_b$；$\mathrm{lo}_b=\mathrm{lo}_c=0$ 时它是 $\max(\ell_a,m)$。三者都不超过 $\tau_c$。

*第二步：各 $\ell_f\le\tau_b$，且第一情形中 $S+\alpha_b\le\tau_b$。* 同样，(M3) 就是 $\ell_b+u_a+u_b+u_c\le\tau_b$；(M4) 与 (A1) 给出 $\ell_c+u_a\le\tau_b$；(M5) 与 (A1) 给出 $\ell_a\le\tau_b$。把上一步的 $b$、$c$ 互换即得。

*第三步：各 $\ell_f\le N-W/2$，且第一情形中 $2S\le 2N-W$。* 前者即 $2E_f+W+2D_g+2D_h\le 4N$。$\{X_a,Z_b,X_c\}$ 与 $\{Z_a,Z_b,X_c\}$ 都两两相交，所以 (B1) 给出

$$
E_f+D_g+D_h+x_a+t_b+x_c\le 2N,\qquad E_f+D_g+D_h+t_a+t_b+x_c\le 2N .
$$

只要再有 $E_f+D_g+D_h+x_b+t_c$ 加上 $t_a$ 或 $x_a$ 之一不超过 $2N$，与上面相应的一式相加即可。由 (A1)，只需把 $E_f$、$x_b$、$t_c$ 与 $x_a$ 或 $t_a$ 之一拆成 $V_g$、$V_h$ 的各一对。$f=b$：行 $2,5$ 用 $e_b+t_a$、$x_b+t_c$；行 $6,7$ 用 $e_b+x_a$、$x_b+t_c$；行 $3,4$ 用 $e_b+t_c$、$t_a+x_b$。$f=c$：这就是 (M6)。$f=a$，行 $3,4,5$：$e_a+x_b$、$x_a+t_c$。$f=a$，行 $1,6$：直接用 $e_a+t_b$、$e_a+x_c$、$x_a+t_c$、$t_a+x_b$，其中两对属 $V_b$、两对属 $V_c$，(A1) 给出 $2E_a+W+2D_b+2D_c\le 4N$。$f=a$，行 $7$：(C4) 即 $E_a+D_b+2D_c+W_c\le 3N$，加上 $D_b+e_a(7)+x_c\le N$（$c$ 的盖住第 $7$ 行的掩码是 $X_c$，用 (A1)）。

第一情形中，没有或恰有一个正的 $\mathrm{lo}$ 时 $S$ 是 $m$ 或某个 $\ell_f$。其余各情形取 $S$ 的两个上界相加：

| 为正的 $\mathrm{lo}$ | $S$ 的两个上界 | 二者之和不超过 $2N-W$ 的依据 |
| :--- | :--- | :--- |
| $a,b$ | $u_a+\ell_b$，$u_b+\ell_a$ | (M7) 与 $D_c+V_c\le N$ |
| $a,c$ | $u_a+\ell_c$，$N-Q_b$ | (M6) 与 $D_b+V_b\le N$ |
| $b,c$ | $u_b+\ell_c$，$u_c+\ell_b$ | (M8) 与 $D_a+V_a\le N$ |
| $a,b,c$ | $\ell_b+u_a+u_c$，$\ell_c+u_a+u_b$ | (M8) |

第二行中，$S\le N-Q_b$ 是 (F3)，而第 $1$ 行给出 $Q_b\ge t_a+t_b+x_c$。

*第四步：第二情形，以及 $m$ 等于新添的三个数之一。* 第二情形中 $S=\lambda-m$，(F1) 给出 $m\ge\ell_f-u_f$。$E_a\ge(x_a+t_a)/2$，$V_a\ge(x_b+t_c+t_b+x_c)/2$，所以 $W/2\le E_a+V_a$，这就是 $\lambda-(N-W/2)\le\ell_a-u_a$，于是 $S\le N-W/2$。又 $S+\alpha_c\le\lambda-m+u_c\le\lambda-\ell_c+2u_c$，它不超过 $\tau_c$ 等价于 $W_c\le E_c+2V_c$，而 $t_c\le E_c$，$x_a+t_b$ 与 $t_a+x_b$ 都不超过 $V_c$。同样 $S+\alpha_b\le\tau_b$ 等价于 $W_b\le E_b+2V_b$ 的情形由 $x_b\le E_b$ 与 $x_a+t_c,\ t_a+x_c\le V_b$ 得到。

$m$ 等于 $\lfloor N-W/2\rfloor$、$\tau_b$ 或 $\tau_c$ 时，前三步表明三个 $\ell_f$ 都不超过 $m$。于是各 $\mathrm{lo}_f=0$，$\ell_f-u_f\le m$，(F1)、(F2) 仍成立；(F3)、(F4) 成为 $m\le q$ 与 $m\le\sigma$；第一情形的条件 7 与第二情形照旧。引理 6 的条件全部满足，定理 B 证完。这段推导未形式化，不计入 Lean 验证。

全部取值都是整数，没有对分数解取整，所以上取整也一并证得。

## S.10.9 三列互异：化为合格的数 {#sec-appendix-s-10-9}

**定理 C（三列互异的规则，`手工推导`）。** 三列互异时，$N^*$ 是各针孔位上的写数与合格的数中最大者的上取整，$k\le 4$，掩码系数至多 $3$，中心椅系数至多 $2$，至多用 $k$ 行。三个针孔在同一行时，$k\le 2$ 已够。

*证明。* 定理 B 的每个条件展开各最大值后，成为一批形如 $S\le kN$ 的不等式，对每种能在 $N$ 轮办完的请求都成立，所以每一轮给 $S$ 的贡献不超过 $k$。由 S.10.1，只要 $S$ 的形状合乎规则，$S/k$ 就合格。形状不合的，下面证明它可由 $k$ 更小的条件推出，或由同一 $k$ 的其他条件推出，因而可以略去。

*去掉 $E_f$ 中的 $y_f$。* 取 $E_f=y_f$ 就是取 $\ell_f=\lambda-z_f$。(A2) 与 (B4) 中保留它，(C4) 中 $y_a$ 含于行 $3$ 的 $e_a$。其他条件中它是多余的：

- (B1)：由 (R2) 与 (A2)，$\lambda-\sigma\le\ell_g\le z_f$。(B2)：由 (R1) 与 (A2)，$\lambda-u_f\le\ell_g+\ell_h\le 2z_f$。
- (B3)，$\ell_g=\lambda-z_g$：由 (R3) 与 (A2)，$\lambda-(N-Q_f)\le\ell_f\le z_g$。
- (C1)：$\lambda-u_f\le\ell_g+\ell_h\le z_f+(N-Q_f)$，用 (A2) 与 (B3)。(C2)，$\ell_g=\lambda-z_g$：$\lambda-u_g\le\ell_f+\ell_h\le p_f+z_g$，用 (B4) 与 (A2)。
- (C3)、(E1)、(E2)，$\ell_g=\lambda-z_g$：以 $q$ 记 $z_f$、$\sigma$、$N-Q_f$ 中相应的一个，由 (R2)、(R3) 与 (B4)，$\lambda-q\le\ell_f\le p_f$，再加 $\ell_h\le z_g$。取 $\ell_h=\lambda-z_h$ 时相同。

*去掉重复的臂。* 一个条件的两个部分落在同一行时，若所涉的焦点不同，它们合成该行的一组臂，仍合形状。同一条臂出现两次只有下列情形，每种都是右列两个 $k$ 较小的条件之和。

| 条件 | 重合之处 | 拆成 |
| :--- | :--- | :--- |
| (B1) | $T$ 的行与 $E_f$ 的行同为 $r$ | (A1) 两次，$D_h$ 配 $e_f,e_g$，$D_g$ 配 $e_f,e_h$；$r=r_f$ 时 $e_g,e_h$ 换成 $\mu_g,\mu_h$ |
| (B3) | $E_g$ 与 $Q_f$ 同在行 $r_g$ | (A5) $D_f+e_g+e_h$，与 (A1) $D_h+e_g+\mu_f$ |
| (B4) | $E_f$ 与 $L(r_f)$ 同在行 $r_f$ | (A5) 两次 |
| (C1) | $V_f$ 与 $Q_f$ 同在行 $r_g$ | (A5) $D_f+e_g+e_h$，与 $\ell_f$ 的 (B1)，其中 $T$ 取 $e_g+\mu_f+\mu_h$ |
| (C2) | $V_g$ 与 $L(r_f)$ 同在行 $r_f$ | (A5) $D_g+e_f+e_h$，与 $\ell_g\le N-Q_h$，其中 $Q_h$ 取在行 $r_f$ |
| (E1) | $T$ 与 $E_g$ 同在普通行 $r$ | $\ell_h\le u_h+p_f$，其中 $V_h$ 取 $e_f+e_g$，与 (A1) $D_f+e_g+e_h$ |
| (E1) | $T$ 与 $E_g$ 同在行 $r_g$ | $\ell_h\le u_h+p_f$，其中 $V_h$ 取 $e_g+\mu_f$，与 (A1) $D_f+e_g+\mu_h$ |
| (E1) | $T$ 与 $L(r_f)$ 同在行 $r_f$ | $\ell_g\le N-Q_h$ 与 $\ell_h\le N-Q_g$，$Q_h$、$Q_g$ 都取在行 $r_f$ |
| (E2) | $Q_f$ 与 $E_g$ 同在行 $r_g$ | $\ell_h\le u_h+p_f$，其中 $V_h$ 取 $e_g+\mu_f$，与 (A5) $D_f+e_g+e_h$ |

表中 $g$、$h$ 可以互换。其余的组合不会重合，因为 $E_f$ 的行不含 $r_g,r_h$，而 (E3) 的三行互异。右列的条件若仍有重复的臂，再拆一次；$k$ 每次变小，所以有限步后停止。

*系数与行数。* 留下的条件中，每条臂的系数是 $1$，每行一组臂。行数至多为：(B1) 至 (B4) 两行，(C1) 至 (C3) 与 (E3) 三行，(C4) 一行，(E1)、(E2) 四行，都不超过 $k$。中心椅只经 $D_f$ 出现，系数至多 $2$（(E1)、(E2)、(C4)）。$X_f$、$Z_f$ 在每个部分中至多出现一次，而每个条件中涉及同一焦点的行项或掩码项至多三个：(E1)、(E2) 中 $f$ 至多两个，$g$、$h$ 各至多三个；(E3) 各三个；其余更少。$Y_f$ 除 $D_f$ 外只经它盖住的两行出现，而各行项的行互异，所以 $D_f$ 只出现一次时系数至多 $3$；(A2)、(B2) 中的 $y_f=D_f-z_f$ 也计作一次。$D_f$ 出现两次的是 (E1)、(E2) 中的 $f$ 与 (C4) 中的 $c$，在 (C3) 中则是 $D_f+y_f$；此时 $L(r_f)$ 中 $f$ 的掩码是 $Z_f$，另外至多还有一项含 $Y_f$（(E1) 的 $T$，(E2) 的 $\mu_f$），系数仍至多 $3$。

三个针孔同在一行时，没有独占的行，$p_f$ 与 $Q_f$ 都无定义，型是 $(0,0,0)$，只剩 (A1) 至 (A4)、(B1) 与 (B2)，$k\le 2$。这段推导未形式化，不计入 Lean 验证。

## S.10.10 恰有两列：逐行条件与掩码的排法 {#sec-appendix-s-10-10}

设 $a$、$b$ 同列，$c$ 在另一列。令 $G=D_a+D_b$，$E(r)=e_c(r)$。本节起称“每组两两相交的单元的写数之和不超过 $N$”为**成对条件**；它显然必要，每一条都是 $k=1$ 的合格的数（两两相交的臂在同一行），以下始终假定它们成立。说某式“成对”，指它由成对条件得到。

**型的归一。** 用 S.10.2 的行变换，可设 $d=r_a\oplus r_b$ 是 $7,1,2,3$ 之一，依次称型 $0,1,2,3$。盖住第 $r=r_a\oplus i$ 行的 $a$、$b$ 的掩码是

| 型 | 行 $r_a$ | 行 $r_b$ | 其余各行，按 $i$ |
| :--- | :--- | :--- | :--- |
| $0$ | $Z_a,X_b$ | $X_a,Z_b$ | $1,6$：$X_a,X_b$；$3,4$：$Z_a,Z_b$；$2,5$：$Y_a,Y_b$ |
| $1$ | $Z_a,X_b$ | $X_a,Z_b$ | $6,7$：$X_a,X_b$；$2,5$：$Y_a,Z_b$；$3,4$：$Z_a,Y_b$ |
| $2$ | $Z_a,Y_b$ | $Y_a,Z_b$ | $1,6$：$X_a,Z_b$；$3,4$：$Z_a,X_b$；$7$：$X_a,Y_b$；$5$：$Y_a,X_b$ |
| $3$ | $Z_a,Z_b$ | $Z_a,Z_b$ | $7$：$X_a,Z_b$；$4$：$Z_a,X_b$；$1,6$：$X_a,Y_b$；$2,5$：$Y_a,X_b$ |

焦点 $a$ 与 $b$ 互换时，表与下文各条件随之互换，因为 $d$ 不变。

**四类轮。** 含 $a$ 或 $b$ 的中心椅或 $Y$ 而不含 $c$ 的，称第 $1$ 类；只含 $c$ 的称第 $2$ 类；两者都含的称第 $12$ 类；都不含的称第 $0$ 类。第 $12$ 类有 $m$ 轮时，第 $0$、$1$、$2$ 类各有 $N-D+m$、$G-m$、$D_c-m$ 轮。由引理 1，$a$、$b$ 的 $X$、$Z$ 只能在第 $0$、$1$ 类，$c$ 的 $X$、$Z$ 只能在第 $0$、$2$ 类。第 $1$ 类又分两部分：含 $a$ 的中心椅或 $Y$ 的 $A$，与含 $b$ 的 $B$，轮数记 $\alpha$、$\beta$，$n_1=\alpha+\beta$。由引理 5 分两种情形。

- **情形一，$D\le N$。** $m=0$，$\alpha=D_a$，$\beta=D_b$，第 $2$ 类有 $D_c$ 轮，第 $0$ 类有 $n_0=N-D$ 轮。$c$ 独占一列，由引理 3，第 $0$ 类中恰有 $\xi=(x_c-D_c)^+$ 个 $X_c$ 与 $\zeta=(t_c-D_c)^+$ 个 $Z_c$。以 $p,q,p',q'$ 依次记第 $0$ 类中 $X_a,Z_a,X_b,Z_b$ 的件数。
- **情形二，$D>N$。** 第 $0$ 类没有轮，$m=D-N$，$n_1=N-D_c$，第 $2$ 类有 $N-G$ 轮。设第 $12$ 类中含 $C_a$ 的有 $m_a$ 轮，含 $C_b$ 的有 $m_b$ 轮，则 $m_a+m_b=D-N$，$\alpha=D_a-m_a$，$\beta=D_b-m_b$。

令

$$
h_a=N-D_b-E(r_a),\qquad h_b=N-D_a-E(r_b).
$$

**引理 8（逐行条件，`手工推导`）。** 掩码排定后，臂能排入，当且仅当成对条件与下列条件成立。

- 情形一：对每行 $r\ne r_a,r_b$，第 $0$ 类中盖住第 $r$ 行的 $a$、$b$ 的掩码件数不超过 $N-G-E(r)$；$A$ 与第 $0$ 类中盖住第 $r_a$ 行的 $a$、$b$ 的掩码件数不超过 $h_a$；$B$ 与第 $0$ 类中盖住第 $r_b$ 行的不超过 $h_b$。
- 情形二：$A$ 中盖住第 $r_a$ 行的 $a$、$b$ 的掩码件数不超过 $h_a$，$B$ 中盖住第 $r_b$ 行的不超过 $h_b$；$r_a\ne r_c$ 时 $m_b\le N-L(r_a)$；$r_b\ne r_c$ 时 $m_a\le N-L(r_b)$。

*证明。* 由引理 1，臂 $(a,r)$、$(b,r)$ 能用的轮相同：第 $0$、$1$ 类，$r=r_c$ 时再加第 $2$、$12$ 类。臂 $(c,r)$ 能用第 $0$、$2$ 类，$r=r_a$ 时再加 $A$ 与含 $C_a$ 的第 $12$ 类，$r=r_b$ 时再加 $B$ 与含 $C_b$ 的第 $12$ 类。被掩码盖住该行的轮不能用。盖住同一行的掩码两两相交，占互异的轮。霍尔条件只需对 $\{a,b\}$、$\{c\}$、$\{a,b,c\}$ 三组臂写出。

情形一，行 $r\ne r_c$，$\{a,b\}$ 一组：第 $0$、$1$ 类共 $N-D_c$ 轮，盖住该行的 $a$、$b$ 的掩码与溢出的 $c$ 的掩码都在其中，条件是 $e_a+e_b+(\mu_c-D_c)^+\le N-D_c$，即 $e_a+e_b+D_c\le N$ 与 $e_a+e_b+\mu_c\le N$，都是成对的，因为 $r\ne r_c$ 时 $a$、$b$ 在第 $r$ 行的臂与 $C_c$ 相交。$r=r_c$ 时这组臂各类都能用，条件只有 $e_a+e_b+\mu_c\le N$。$\{c\}$ 一组，$r\ne r_a,r_b$：第 $0$、$2$ 类共 $N-G$ 轮，除去盖住该行的 $c$ 的掩码与第 $0$ 类中 $a$、$b$ 的掩码，正是所列条件。$r=r_a$ 时能用的轮多出 $A$ 的 $D_a$ 轮，总数为 $N-D_b$，得到含 $h_a$ 的条件；$r=r_b$ 同理。$\{a,b,c\}$ 一组：各类都有臂能用，条件是 $L(r)\le N$。

情形二没有第 $0$ 类。行 $r\ne r_a,r_b,r_c$：$\{a,b\}$ 用 $N-D_c$ 轮，$\{c\}$ 用 $N-G$ 轮，条件 $e_a+e_b+D_c\le N$ 与 $E(r)+G\le N$ 成对，二者相加给出三条臂的条件。行 $r_c\ne r_a,r_b$：$\{a,b\}$ 能用全部的轮，$\{c\}$ 能用 $N-G$ 轮，条件都成对。行 $r_a\ne r_c$：$c$ 的臂能用第 $2$ 类的 $N-G$ 轮、$A$ 的 $D_a-m_a$ 轮与含 $C_a$ 的 $m_a$ 轮，共 $N-D_b$ 轮，得到含 $h_a$ 的条件；三条臂合起来能用含 $C_b$ 的第 $12$ 类以外的一切轮，得 $L(r_a)\le N-m_b$；$\{a,b\}$ 的条件成对。行 $r_a=r_c$：$\{a,b\}$ 能用一切轮，只剩含 $h_a$ 的条件与成对条件。行 $r_b$ 同理。这段推导未形式化，不计入 Lean 验证。

情形二中 $X_c$、$Z_c$ 都在第 $2$ 类，$x_c,t_c\le N-G$ 成对；$m\le z_c$ 就是 $G+y_c\le N$，也成对。

**第 $1$ 类中掩码的排法。** 设第 $1$ 类中 $X_a,Z_a,X_b,Z_b$ 的件数为 $x,t,x',t'$，$Y_a$ 的 $y_a$ 件在 $A$ 中，$Y_b$ 的 $y_b$ 件在 $B$ 中。以 $H_a$、$H_b$ 记 $h_a$、$h_b$ 减去第 $0$ 类中盖住第 $r_a$、$r_b$ 行的 $a$、$b$ 的掩码件数。要求 $A$ 中盖住第 $r_a$ 行的掩码至多 $H_a$ 件，$B$ 中盖住第 $r_b$ 行的至多 $H_b$ 件。再记 $\varphi=x+t'$，$\psi=t+x'$，$w=t+t'$。

**引理 9（排法，`手工推导`）。** 设各数都是非负整数。能这样排，当且仅当 $y_a\le\alpha$，$y_b\le\beta$，$H_a,H_b\ge 0$，并且

- 型 $0$：$\max(x,t)+\max(x',t')\le n_1$；$\varphi\le\alpha+H_b$；$\psi\le\beta+H_a$。
- 型 $1$：$x+x'$、$\varphi$、$\psi$、$t'+y_a$、$t+y_b$ 都不超过 $n_1$；$\varphi$ 与 $t'+y_a$ 不超过 $\alpha+H_b$；$\psi$ 与 $t+y_b$ 不超过 $\beta+H_a$。
- 型 $2$：$x+t'$、$x'+t$、$x+y_b$、$x'+y_a$、$t'+y_a$、$t+y_b$ 都不超过 $n_1$；$t'+y_a\le\alpha+H_b$；$t+y_b\le\beta+H_a$；$x+y_b+t'-H_b\le n_1$；$x'+y_a+t-H_a\le n_1$。
- 型 $3$：$\varphi$、$\psi$、$w$、$x+y_b$、$x'+y_a$ 都不超过 $n_1$；$w$ 不超过 $\alpha+H_b$、$\beta+H_a$ 与 $H_a+H_b$；$x'+t+y_a-n_1\le H_a$；$x+t'+y_b-n_1\le H_b$。

*型 $0$ 的证明。* 此时 $Y_a$、$Y_b$ 与四种掩码都不交，$a$ 的 $X$、$Z$ 与 $b$ 的 $X$、$Z$ 都相交。盖住第 $r_b$ 行的是 $X_a$、$Z_b$，共 $\varphi$ 件；盖住第 $r_a$ 行的是 $Z_a$、$X_b$，共 $\psi$ 件。必要性：含 $a$ 的掩码的轮与含 $b$ 的掩码的轮互异；$\varphi$ 件占互异的轮，在 $A$ 中至多 $\alpha$ 轮，在 $B$ 中至多 $H_b$ 轮；$\psi$ 同理。充分性：设 $\delta$ 轮含 $X_aZ_a$ 或 $X_bZ_b$，称为双轮，各盖住两行；另有 $\varphi-\delta$ 轮只含 $X_a$ 或 $Z_b$，$\psi-\delta$ 轮只含 $Z_a$ 或 $X_b$，其余 $n_1-\varphi-\psi+\delta$ 轮空着。取整数 $\delta$ 使

$$
\max(0,\ \varphi+\psi-n_1)\le\delta\le\min\bigl(\min(x,t)+\min(x',t'),\ H_a+H_b\bigr).
$$

它存在：$\varphi+\psi-n_1$ 不超过右边第一项就是第一个条件，不超过第二项由后两个条件相加得到。再取整数 $\kappa$ 使

$$
\max(0,\ \delta-H_b,\ \delta-\beta)\le\kappa\le\min(\delta,\ H_a,\ \alpha),
$$

它存在，因为 $\delta\le\varphi\le\alpha+H_b$，$\delta\le\psi\le\beta+H_a$，$\delta\le n_1$，$\delta\le H_a+H_b$。把 $\kappa$ 个双轮放入 $A$，其余放入 $B$；$A$ 的余位依次用只盖第 $r_b$ 行的轮、空轮、只盖第 $r_a$ 行的轮填满，剩下的都在 $B$。若 $\varphi-\delta$ 个只盖第 $r_b$ 行的轮全在 $A$ 中，则第 $r_a$ 行在 $A$ 中被盖 $\max(\kappa,\psi-\beta)\le H_a$ 次，第 $r_b$ 行在 $B$ 中被盖 $\delta-\kappa\le H_b$ 次。否则两数依次是 $\kappa$ 与 $\varphi-\alpha\le H_b$。

*型 $1,2,3$ 的公共办法。* 在 $A$ 中考虑 $Y_a,X_a,Z_a,X_b,Z_b$ 之间的相交关系。由引理 1，相交的对如下，它们成一条路，且每对都是一件 $a$ 的与一件 $b$ 的：

$$
\begin{aligned}
\text{型 }1:&\quad Y_a - Z_b - X_a - X_b - Z_a,\\
\text{型 }2:&\quad X_a - Z_b - Y_a - X_b - Z_a,\\
\text{型 }3:&\quad Y_a - X_b - Z_a - Z_b - X_a .
\end{aligned}
$$

把 $A$ 的轮编号，$a$ 的每种掩码从第一轮往后放，$b$ 的每种从最后一轮往前放；所以给定的件数排得进 $A$，当且仅当每对相交者的件数之和不超过 $\alpha$。$B$ 中把 $a$、$b$ 互换，$\alpha$ 换成 $\beta$。中心椅与这些掩码不交，不设限制。余下只是选定各种掩码放入 $A$ 的件数。

*型 $1$。* 盖住第 $r_a$ 行的是 $Z_a$、$X_b$，盖住第 $r_b$ 行的是 $X_a$、$Z_b$。设 $A$ 中有 $i$ 件 $X_a$、$j$ 件 $Z_b$，$B$ 中有 $i'$ 件 $X_b$、$j'$ 件 $Z_a$。条件是 $0\le i\le x$，$0\le j\le t'$，

$$
j\le\alpha-y_a,\qquad i+j\le\alpha,\qquad \varphi-i-j\le\min(\beta,H_b),
$$

对 $i',j'$ 的同样条件（$a$、$b$ 互换），以及 $i+x'-i'\le\alpha$，$i'+x-i\le\beta$。消去 $j$、$j'$，剩下 $l\le i\le\min(x,\alpha)$，$l'\le i'\le\min(x',\beta)$，$x'-\alpha\le i'-i\le\beta-x$，其中

$$
\begin{aligned}
l&=\max(0,\ \varphi-H_b-\alpha+y_a,\ x-H_b,\ \varphi-n_1+y_a,\ x-\beta),\\
l'&=\max(0,\ \psi-H_a-\beta+y_b,\ x'-H_a,\ \psi-n_1+y_b,\ x'-\alpha),
\end{aligned}
$$

另有不含 $i,i'$ 的条件 $\varphi\le n_1$、$\varphi\le\alpha+H_b$、$\psi\le n_1$、$\psi\le\beta+H_a$。由所列条件，$l$ 的每一项不超过 $x$，例如 $\varphi-H_b-\alpha+y_a=x+(t'+y_a-\alpha-H_b)$；也不超过 $\alpha$，例如 $\varphi-H_b-\alpha+y_a\le y_a$；因 $x+x'\le n_1$，又不超过 $n_1-x'$。同样 $l'\le\min(x',\beta,n_1-x)$。取 $i=\max(l,\ l'-\beta+x)$，$i'=\max(l',\ i+x'-\alpha)$。逐条验证：$i\le x$ 由 $l'\le\beta$，$i\le\alpha$ 由 $l'\le n_1-x$；$i'\le x'$ 由 $i\le\alpha$，$i'\le\beta$ 由 $i\le n_1-x'$，后者由 $l\le n_1-x'$、$l'\le\beta$ 与 $x+x'\le n_1$；$i'-i\le\beta-x$ 由 $i$ 的取法与 $x+x'\le n_1$。必要性：各条都是相交的掩码占互异的轮，再数 $A$、$B$ 中的容量。

*型 $2$。* 盖住第 $r_a$ 行的是 $Z_a$、$Y_b$，而 $Y_b$ 不在 $A$ 中；盖住第 $r_b$ 行的是 $Z_b$、$Y_a$，而 $Y_a$ 不在 $B$ 中。相交关系分成互不相干的两半：一半是 $X_a$ 与 $Z_b$，其中 $Z_b$ 又与 $Y_a$ 相交、$X_a$ 又与 $Y_b$ 相交；另一半由互换 $a$、$b$ 得到。看前一半。设 $A$ 中有 $j$ 件 $Z_b$、$i$ 件 $X_a$，条件是 $0\le j\le t'$，$0\le i\le x$，$i+j\le\alpha$，$j+y_a\le\alpha$，$(x-i)+(t'-j)\le\beta$，$x-i+y_b\le\beta$，$t'-j\le H_b$。消去 $i$，剩下 $x+t'\le n_1$、$y_b\le\beta$ 与

$$
\max(0,\ t'-\beta,\ t'-H_b)\le j\le\min(t',\ \alpha-y_a,\ n_1-x-y_b).
$$

左边每一项不超过右边每一项，正是型 $2$ 中属于这一半的条件；其中 $t'-\beta\le n_1-x-y_b$ 由 $x+t'\le n_1$ 与 $y_b\le\beta$ 得到。

*型 $3$。* 两行都由 $Z_a$、$Z_b$ 盖住。设 $A$ 中有 $j$ 件 $Z_a$、$\kappa$ 件 $Z_b$。逐对写出 $A$、$B$ 中的条件，消去 $X_a$、$X_b$ 在 $A$ 中的件数，剩下 $\varphi,\psi\le n_1$ 与

$$
\begin{aligned}
\max(0,\ t-\beta,\ x'+t+y_a-n_1)&\le j\le\min(t,\alpha),\\
\max(0,\ t'-\beta)&\le\kappa\le\min(t',\ \alpha,\ n_1-x-y_b),\\
w-\min(\beta,H_b)&\le j+\kappa\le\min(\alpha,H_a).
\end{aligned}
$$

前两个区间非空：$x'+t+y_a-n_1\le t$ 由 $x'+y_a\le n_1$，不超过 $\alpha$ 由 $\psi\le n_1$ 与 $y_a\le\alpha$；$t'-\beta\le n_1-x-y_b$ 由 $\varphi\le n_1$ 与 $y_b\le\beta$。$j+\kappa$ 取遍两区间下端之和到上端之和的一切整数，所以只需它与第三个区间相交。下端之和不超过 $\min(\alpha,H_a)$：含 $t-\beta$ 或 $t'-\beta$ 的和都不超过 $w-\beta$，这里用到 $x'+y_a\le n_1$；而 $w-\beta\le\alpha$ 与 $w-\beta\le H_a$ 是所列条件；单独的 $x'+t+y_a-n_1$ 已见不超过 $\alpha$，不超过 $H_a$ 是所列条件。$w-\min(\beta,H_b)$ 不超过上端之和：上端之和含 $\alpha$ 时由 $w\le n_1$ 与 $w\le\alpha+H_b$；为 $t+t'$ 时显然；为 $t+(n_1-x-y_b)$ 时，减 $\beta$ 的一项由 $\varphi\le n_1$ 与 $y_b\le\beta$，减 $H_b$ 的一项是最后一个所列条件。第三个区间非空是 $w\le n_1$、$w\le\alpha+H_b$、$w\le\beta+H_a$、$w\le H_a+H_b$。各步都是等价的消去，所以条件也必要。这段推导未形式化，不计入 Lean 验证。

## S.10.11 恰有两列：不等式组与整数解 {#sec-appendix-s-10-11}

**情形二的不等式组。** 把 $\alpha=D_a-m_a$、$\beta=D_b-m_b$、$n_1=N-D_c$、$H_a=h_a$、$H_b=h_b$ 代入引理 9，并合并引理 8。$n_1$ 作上界的各条成对。不成对的条件是：$m_a,m_b\ge 0$，$m_a+m_b=D-N$，以及

- $m_a\le z_a$；$m_a\le N-L(r_b)$（$r_b\ne r_c$）；$m_a\le N-E(r_b)-t_b-\mu_a(r_b)$；型 $1$ 另有 $m_a\le N-E(r_b)-t_b-y_a$；互换 $a$、$b$ 得 $m_b$ 的上界；
- 不含 $m_a,m_b$ 的：型 $2$、$3$ 有 $x_a+y_b+t_b+D_a+D_c+E(r_b)\le 2N$ 及其互换 $x_b+y_a+t_a+D_b+D_c+E(r_a)\le 2N$；型 $3$ 有 $t_a+t_b+G+E(r_a)+E(r_b)\le 2N$。

$m_a$ 的各上界都不为负（成对），所以这组条件有解，当且仅当不含 $m_a,m_b$ 的条件成立，且对 $m_a$ 的每个上界 $\Lambda_a$ 与 $m_b$ 的每个上界 $\Lambda_b$ 有 $D-N\le\Lambda_a+\Lambda_b$。

**情形一的不等式组。** 此时 $\alpha=D_a$，$\beta=D_b$，$n_1=G$，$x=x_a-p$，$t=t_a-q$，$x'=x_b-p'$，$t'=t_b-q'$。$H_a$、$H_b$ 中减去的件数依次是：型 $0$、$1$ 为 $q+p'$ 与 $p+q'$，型 $2$ 为 $q$ 与 $q'$，型 $3$ 都是 $q+q'$。代入引理 9，许多条件中的变量抵消后成对，例如型 $0$ 的 $\varphi\le\alpha+H_b$ 成为 $x_a+t_b+E(r_b)\le N$。剩下的条件如下，其中 $p,q,p',q'\ge 0$：

| 型 | 下界 | 上界 |
| :--- | :--- | :--- |
| 各型 | $p\ge x_a-G$，$q\ge t_a-G$，$p'\ge x_b-G$，$q'\ge t_b-G$；$p+q'\ge x_a+t_b-G$，$q+p'\ge t_a+x_b-G$ | 每行 $r\ne r_a,r_b$：盖住该行的 $X_a,Z_a,X_b,Z_b$ 的件数之和 $\le N-G-E(r)$ |
| $0$ | $p+p'\ge x_a+x_b-G$，$q+q'\ge t_a+t_b-G$ | $q+p'\le h_a$，$p+q'\le h_b$ |
| $1$ | $p+p'\ge x_a+x_b-G$，$q\ge t_a+y_b-G$，$q'\ge t_b+y_a-G$ | $q+p'\le h_a$，$p+q'\le h_b$；$p\le N-t_b-y_a-E(r_b)$，$p'\le N-t_a-y_b-E(r_a)$ |
| $2$ | $p\ge x_a+y_b-G$，$q\ge t_a+y_b-G$，$p'\ge x_b+y_a-G$，$q'\ge t_b+y_a-G$；$p\ge P_a$，$p'\ge P_b$ | $q\le h_a$，$q'\le h_b$ |
| $3$ | $q+q'\ge t_a+t_b-G$，$p\ge x_a+y_b-G$，$p'\ge x_b+y_a-G$；$p-q\ge P_a$，$p'-q'\ge P_b$ | $q+q'\le h_a$，$q+q'\le h_b$，$q+q'\le h_a+h_b-t_a-t_b$ |

其中

$$
P_a=x_a+y_b+t_b+E(r_b)-D_b-N,\qquad P_b=x_b+y_a+t_a+E(r_a)-D_a-N .
$$

例如型 $2$ 的 $x+y_b+t'-H_b\le n_1$ 是 $(x_a-p)+y_b+(t_b-q')-(h_b-q')\le G$，即 $p\ge P_a$；型 $3$ 的同类条件中 $H_b=h_b-q-q'$，得 $p-q\ge P_a$。型 $3$ 的 $w\le H_a+H_b$ 是 $t_a+t_b-q-q'\le h_a+h_b-2q-2q'$，得最后一个上界。

件数本来还须满足 $p\le x_a$、$q\le t_a$、$p'\le x_b$、$q'\le t_b$。它们可以不写：若有一组解，把 $p$ 换成 $\min(p,x_a)$，其余同样，所得仍是解。上界不受影响。单个变量的下界都不超过相应的写数，因为 $y_a,y_b\le G$，而 $P_a\le x_a$ 由 $t_b+E(r_b)\le N$（成对）与 $y_b\le D_b$ 得到。两数之和的下界：一个被换成写数时，用另一个的下界 $x_a-G$ 等。型 $3$ 的 $p-q\ge P_a$ 中 $p$ 被换成 $x_a$ 时，用 $q\le t_a$、$t_a+t_b+E(r_b)\le N$（成对）与 $y_b\le D_b$。

**第 $0$ 类的装箱。** 由引理 4，$p,q,p',q',\xi,\zeta$ 件掩码装进 $n_0$ 轮，当且仅当每组两两相交的件数之和不超过 $n_0$，且型 $(1,2,3)$ 时另有

$$
p+q+p'+q'+\xi+\zeta\le 2n_0 .\tag{W}
$$

两两相交的一组至多含 $X_a,Z_a$ 之一、$X_b,Z_b$ 之一、$X_c,Z_c$ 之一。$n_0=N-G-D_c$，$\xi=\max(0,x_c-D_c)$，$\zeta$ 类似，所以前一批条件是对单个变量或对 $p+p'$、$p+q'$、$q+p'$、$q+q'$ 之一的上界

$$
N-G-\gamma ,\qquad \gamma\in\{D_c,x_c,t_c\};
$$

不含这些变量的条件成对。(W) 的上界是 $2N-2G-\gamma-\gamma'$，$\gamma\in\{D_c,x_c\}$，$\gamma'\in\{D_c,t_c\}$ 取遍各种组合。

型 $(1,2,3)$ 出现在 $588$ 种位置中的 $252$ 种：$d\ne 7$ 的有 $588\cdot\frac67=504$ 种，固定 $r_a,r_b$ 时 $r_c$ 的八行中恰有四行使三对的型两两不同且都不为 $0$。

**定理 D（两列时的整数性，`手工推导`）。** 恰有两列时，$N$ 轮够用，当且仅当成对条件成立，且上述不等式组（$D\le N$ 用情形一，$D>N$ 用情形二）有实数解。所以 $N^*=\lceil\Phi\rceil$，其中 $\Phi$ 是分数最优值：给除针孔外的单元所成的每一种轮一个非负实数权，使每个单元所在各轮的权之和不小于它的写数，总权的最小值即 $\Phi$。

*证明。* 由引理 5、8、9 与 4，$N$ 轮够用当且仅当不等式组有整数解。情形二中各上界都是整数，有实数解时 $m_a=\min(D-N,\Lambda)$（$\Lambda$ 为 $m_a$ 的最小上界）与 $m_b=D-N-m_a$ 是整数解。情形一中令 $\bar p=-p'$，$\bar q=-q'$。除 (W) 外，每个条件都只限定 $p,q,\bar p,\bar q$ 中的一个，或其中两个之差，右端是整数。这样的不等式组的系数矩阵是全幺模的，所以它有实数解时有整数解，并且线性函数 $p+q-\bar p-\bar q=p+q+p'+q'\ge 0$ 在解集上的最小值在某个整数点取到。(W) 只要求这个最小值不超过整数 $2n_0-\xi-\zeta$。因此加上 (W) 后，有实数解时仍有整数解。

再看 $\Phi$。显然 $N^*\ge\Phi$。设 $N=\lceil\Phi\rceil$。$\Phi$ 是有理系数线性规划的最优值，所以有一组总和为 $N$ 的有理数权满足要求；乘以公分母 $M$，得到把每个写数乘以 $M$ 后的请求的一个 $MN$ 轮排法。于是乘以 $M$ 后的不等式组有整数解。各条件对 $(N,\text{写数},\text{变量})$ 都是齐次的，除以 $M$，原不等式组有实数解，从而有整数解，$N$ 轮够用。这段推导未形式化，不计入 Lean 验证。

同一理由说明：对有理数 $N$ 与非负有理数写数，不等式组连同成对条件有实数解，当且仅当 $\Phi\le N$。下节要用这一点。

## S.10.12 恰有两列：化为合格的数 {#sec-appendix-s-10-12}

**证书。** 情形一的条件去掉 (W) 后都是差分约束。以 $0,p,q,\bar p,\bar q$ 为结点，把约束 $v_j-v_i\le\omega$ 画成从 $i$ 到 $j$ 的箭头。上界给出的箭头是：$p+p'$ 的上界 $\bar p\to p$，单个 $p$ 的上界 $0\to p$，单个 $p'$ 的上界 $\bar p\to 0$，其余类推；下界给出的箭头反向，例如 $p+p'$ 的下界 $p\to\bar p$，$p$ 的下界 $p\to 0$，$p'$ 的下界 $0\to\bar p$；型 $3$ 的两条差的下界是 $p\to q$（用 $P_a$）与 $\bar q\to\bar p$（用 $P_b$）。差分约束组无解，当且仅当某个简单有向圈上 $\omega$ 之和为负；写出来就是某个 $S>kN$，$S$ 是写数的整系数线性式。各箭头对 $S$ 与 $k$ 的贡献如下。

| 箭头 | 对 $S$ 的贡献 | 对 $k$ 的贡献 |
| :--- | :--- | :--- |
| 右端为 $0$ 的下界 | $0$ | $0$ |
| 右端形如 $\cdots-G$ 的下界 | 该右端 | $0$ |
| 下界 $P_a$、$P_b$ | $P_a+N$、$P_b+N$ | $1$ |
| 上界 $N-G-\gamma$（$\gamma$ 也可以是 $E(r)$） | $G+\gamma$ | $1$ |
| 上界 $h_a$、$h_b$ | $D_b+E(r_a)$、$D_a+E(r_b)$ | $1$ |
| 型 $1$ 中 $p$、$p'$ 的上界 | $t_b+y_a+E(r_b)$、$t_a+y_b+E(r_a)$ | $1$ |
| 型 $3$ 的上界 $h_a+h_b-t_a-t_b$ | $G+t_a+t_b+E(r_a)+E(r_b)$ | $2$ |

其余约束有解时，由线性规划对偶，$p+q-\bar p-\bar q$ 的最小值由一个流取到：$p$、$q$ 各流出一个单位，$\bar p$、$\bar q$ 各流入一个单位。圈上 $\omega$ 之和都不为负，去掉有向圈不使结果变坏，所以可设流分解为两条简单路，合起来不含有向圈，一条从 $p$ 出发，一条从 $q$ 出发，终点分别是 $\bar p$、$\bar q$ 之一。(W) 不成立时得到的 $S$ 是两条路的贡献之和加上 $2G+\gamma+\gamma'$，$k$ 加 $2$。情形二的证书是 $D-N\le\Lambda_a+\Lambda_b$ 与不含 $m_a,m_b$ 的条件。成对条件是 $k=1$ 的证书。证书总共有限个，与写数无关。

**引理 10（只看合格的证书，`手工推导`）。** 恰有两列时，$\Phi$ 等于满足下述要求的证书的 $S/k$ 的最大值：$S$ 的系数都不为负，且每一轮给 $S$ 的贡献不超过 $k$。此外，若证书 $S$（$k$）逐系数不超过若干证书 $S_1,S_2,\dots$ 之和，而 $k$ 等于它们的 $k_1,k_2,\dots$ 之和，则可以把它从清单中略去。

*证明。* 由对偶，$\Phi$ 是有限个线性函数的最大值：这些函数是多面体“系数不为负，每一轮的系数和不超过 $1$”的顶点。于是非负写数的锥分成有限个满维的闭锥，在每个锥上 $\Phi$ 等于其中一个函数 $\theta$。任取一个这样的锥。$\theta$ 不等于 $D$，因为含 $C_a$ 与 $C_c$ 的一轮给 $D$ 的贡献是 $2$。在锥的内部取一个有理点 $\omega_0$，避开有限个超平面 $\theta=D$ 与 $\theta=S/k$（对每个 $S/k$ 不恒等于 $\theta$ 的证书）。在 $\omega_0$ 处 $D\ne\Phi$，所以对充分靠近 $\Phi$ 的 $N\le\Phi$，所用的情形不变。由上节末尾，$N<\Phi$ 时不等式组无解，$N=\Phi$ 时有解。证书只有有限个，所以有一个证书在一列趋于 $\Phi$ 的有理数 $N<\Phi$ 处都被违反，即 $S>kN$，而 $N=\Phi$ 时 $S\le k\Phi$。由此 $k>0$ 且 $S(\omega_0)=k\Phi(\omega_0)$。$\omega_0$ 避开了那些超平面，所以 $S/k$ 恒等于 $\theta$，它的系数不为负，每一轮的贡献不超过 $1$。这对每个锥成立；满足要求的证书的 $S/k$ 又都是 $\Phi$ 的下界，故 $\Phi$ 是它们的最大值。

若 $S\le S_1+S_2+\cdots$ 且 $k=k_1+k_2+\cdots$，则在 $\omega_0$ 处 $N=\Phi$ 时各 $S_i\le k_i\Phi$，而 $S=k\Phi$，所以各 $S_i=k_i\Phi$，任何一个 $S_i$ 都可以代替 $S$，因为它同样恒等于 $k_i\theta$。每次代替使 $k$ 变小，或使 $k$ 不变而 $S$ 换成逐系数更大的证书，有限步后停止。这段推导未形式化，不计入 Lean 验证。

于是只需证明：系数不为负的证书，除可以略去的以外，形状都合乎规则。由 S.10.1，它们连同每一轮贡献不超过 $k$ 的性质就给出合格的数。

**多余的上界。** 同列的 $X_a$ 与 $Z_b$、$Z_a$ 与 $X_b$ 总相交，所以由第 $0$ 类得到的、$\gamma=D_c$ 的单变量上界总含于某个两变量上界。更一般地，把 $X_a$ 或 $Z_a$ 与 $c$ 的一条相交掩码所成的组再添上 $b$ 的一条，若仍两两相交，则原来的单变量上界含于两变量上界，可以略去。由引理 1：

- 型 $0$：单变量上界全部多余。$r_b\ne r_c$ 时，$X_a$ 与 $Z_c$ 可添 $X_b$，$Z_a$ 与 $X_c$ 可添 $Z_b$；$r_b=r_c$ 时，依次可添 $Z_b$、$X_b$。又 $t(r_a\oplus r_c)=t(r_b\oplus r_c)$，所以 $X_a$ 与 $X_c$ 相交时可添 $X_b$，$Z_a$ 与 $Z_c$ 相交时可添 $Z_b$。
- 型 $1$：由第 $0$ 类装箱得到的 $p$ 的单变量上界多余（上节表中 $p\le N-t_b-y_a-E(r_b)$ 一条保留）。$X_a$ 与 $X_c$ 相交时，$t(r_a\oplus r_c)$ 是 $0$ 或 $1$，$t(r_b\oplus r_c)$ 随之是 $1$ 或 $0$，可添 $X_b$；$X_a$ 与 $Z_c$ 可添 $X_b$（$r_b\ne r_c$）或 $Z_b$（$r_b=r_c$）。$p'$ 同理。
- 型 $3$：$q$ 的单变量上界多余。$Z_a$ 与 $X_b$、$Z_b$ 都相交；$X_c$ 与 $Z_b$（$r_b\ne r_c$）或 $X_b$（$r_b=r_c$）相交；$Z_c$ 与 $X_b$（$r_b\ne r_c$）或 $Z_b$（$r_b=r_c$）相交。$q'$ 同理。$p$ 的单变量上界中，$X_a$ 与 $X_c$ 相交时 $t(r_a\oplus r_c)$ 是 $0$ 或 $1$，$t(r_b\oplus r_c)$ 是 $3$ 或 $2$，$r_b\ne r_c$，可添 $Z_b$；$X_a$ 与 $Z_c$ 相交而 $t(r_b\oplus r_c)$ 是 $0$ 或 $3$ 时也可添 $Z_b$。所以由装箱得到的只有型 $(1,2,3)$ 时 $\gamma=t_c$ 的一个可能留下。$p'$ 同理。

以下略去多余的上界。型 $0$ 没有箭头 $0\to p$、$0\to q$、$\bar p\to 0$、$\bar q\to 0$；型 $3$ 没有 $0\to q$、$\bar q\to 0$，而 $0\to p$、$\bar p\to 0$ 的 $\gamma$ 是某一行的 $E(r)$（$r$ 依次属于 $r_a\oplus\{1,6\}$、$r_a\oplus\{2,5\}$，可以等于 $r_c$），或在型 $(1,2,3)$ 时是 $t_c$。

**定理 E（恰有两列的规则，`手工推导`）。** 恰有两列时，$N^*$ 是各针孔位上的写数与合格的数中最大者的上取整，$k\le 4$，掩码系数至多 $3$，中心椅系数至多 $2$，至多用 $k$ 行，每条臂系数为 $1$。同列两焦点的 $d\notin\{3,4\}$ 时（$588$ 种中的 $420$ 种），$k\le 3$ 已够。

*证明。* 由定理 D 与引理 10，逐类检查证书。成对条件的 $k=1$，系数都是 $1$，其中的臂同在一行。

**一、情形二的证书。** 它们是下列各式的一对相加，左栏取自 $m_a$ 的上界，右栏取自 $m_b$ 的上界，再加上 $D$，$k$ 等于 $1$ 加上所取的非中心椅项的个数：

$$
\begin{aligned}
&-z_a,\qquad L(r_b)\ (r_b\ne r_c),\qquad E(r_b)+t_b+\mu_a(r_b),\qquad E(r_b)+t_b+y_a\ (\text{型 }1);\\
&-z_b,\qquad L(r_a)\ (r_a\ne r_c),\qquad E(r_a)+t_a+\mu_b(r_a),\qquad E(r_a)+t_a+y_b\ (\text{型 }1).
\end{aligned}
$$

以及不含 $m_a,m_b$ 的条件，$k=2$。所以 $k\le 3$，至多用行 $r_a$、$r_b$ 各一次，中心椅系数至多 $1$。$a$ 的掩码在 $D$ 与两栏中：$X_a$ 至多出现一次，$Z_a$ 至多两次（每栏一次），$Y_a$ 至多两次；$b$ 同理。$c$ 的掩码在 $D$ 与两行中，至多三次。

**二、情形一，不用 (W) 的证书：系数。** 给 $p,q$ 以高度 $1$，$0$ 以高度 $0$，$\bar p,\bar q$ 以高度 $-1$。上界的箭头升高 $2$（两变量）或 $1$（单变量），下界的箭头降低 $2$ 或 $1$，型 $3$ 的 $p\to q$ 与 $\bar q\to\bar p$ 高度不变。设简单圈上两变量与单变量的上界各有 $\nu_2,\nu_1$ 条，下界各有 $\rho_2,\rho_1$ 条，则 $2\nu_2+\nu_1=2\rho_2+\rho_1$。单变量的箭头都经过 $0$，所以 $\nu_1+\rho_1$ 是 $0$ 或 $2$，而

$$
(\nu_2+\nu_1)-(\rho_2+\rho_1)=\frac{\nu_1-\rho_1}{2} .
$$

$D_a$ 在每条上界的贡献中系数至多 $1$，在右端含 $-G$ 的下界中系数是 $-1$，$P_a$、$P_b$ 中的系数不为正；两变量下界的右端都含 $-G$。所以 $S$ 中 $D_a$ 的系数至多是 $(\nu_1-\rho_1)/2+\rho_1=(\nu_1+\rho_1)/2\le 1$。$D_b$ 同理。这就是 $z_a$、$z_b$ 的系数。

再看各掩码。$x_a$ 只在从 $p$ 出发的下界箭头中出现，圈在 $p$ 只出去一次，所以系数至多 $1$；$x_b$ 同理，看进入 $\bar p$ 的箭头。$t_a$ 在从 $q$ 出发的下界中至多出现一次；此外只在型 $1$ 的 $\bar p\to 0$、型 $2$ 的 $0\to\bar p$（用 $P_b$）、型 $3$ 的 $h_a+h_b-t_a-t_b$ 与 $P_b$ 中出现，后两条都从 $\bar q$ 出发，只能用一条。所以系数至多 $2$。$Y_a$ 的系数是 $D_a$ 的系数加上 $y_a$ 单独出现的次数。$y_a$ 单独出现在：型 $1$ 的 $0\to\bar q$ 与 $0\to p$，型 $2$ 的 $0\to\bar p$ 与 $0\to\bar q$，它们都从 $0$ 出发；型 $3$ 的 $0\to\bar p$ 与 $\bar q\to\bar p$，它们都进入 $\bar p$。各型中都只能用一条，所以系数至多 $2$。$t_b$、$Y_b$ 由互换 $a$、$b$ 得到，此时箭头反向，$p$ 与 $\bar p$、$q$ 与 $\bar q$ 互换。

*行。* 行 $r\ne r_a,r_b$ 只出现在一条约束中。$E(r_a)$ 出现在：型 $0$ 的 $\bar p\to q$；型 $1$ 的 $\bar p\to q$ 与 $\bar p\to 0$；型 $2$ 的 $0\to q$ 与 $0\to\bar p$；型 $3$ 的 $\bar q\to q$ 与 $\bar q\to\bar p$。各型中它们的起点相同，只能用一条。$E(r_b)$ 同理。每个 $E(r)$ 都随着自己的一个 $N$ 出现，所以每条臂的系数是 $1$，行数至多 $k$。

*$k$。* 型 $0$ 没有单变量的上界，而进入 $p$、$q$ 的上界各至多一条，所以 $k\le 2$。型 $1$ 的上界至多三条：进入 $p$、$q$ 的至多两条，进入 $0$ 的至多一条，所以 $k\le 3$。型 $2$ 没有联系 $p,\bar q$ 与 $q,\bar p$ 的箭头，圈至多经过 $0$ 一次，所以落在 $\{0,p,\bar q\}$ 或 $\{0,q,\bar p\}$ 中。在前者中，进入 $p$ 的上界至多一条；进入 $0$ 的箭头只有一条，它或者是 $\bar q$ 的上界，或者是 $p$ 的下界，后者可能是 $P_a$。所以 $k\le 2$，后者同理。型 $3$ 的上界仍至多三条，进入 $p$、$q$、$0$ 的各一条，但 $h_a+h_b-t_a-t_b$ 使 $k$ 加 $2$，$p\to q$ 与 $\bar q\to\bar p$ 又各使 $k$ 加 $1$。注意 $p\to q$ 与 $\bar q\to q$ 都进入 $q$，$\bar q\to\bar p$ 与 $\bar q\to q$ 都从 $\bar q$ 出发。分四种情形。

- 用 $h_a+h_b-t_a-t_b$，即箭头 $\bar q\to q$。此时 $p\to q$ 与 $\bar q\to\bar p$ 都不用，$k\le 2+1+1=4$；$k=4$ 时圈含 $\bar p\to 0\to p$，只能是 $0\to p\to\bar q\to q\to\bar p\to 0$，

$$
S=x_a+x_b+2t_a+2t_b+G+E(r_a)+E(r_b)+\gamma+\gamma' .
$$

- $p\to q$ 与 $\bar q\to\bar p$ 都用。$\bar q$ 已由后者离开，所以进入 $p$ 的是 $0\to p$；$q$ 已由前者进入，所以离开 $\bar p$ 的是 $\bar p\to 0$。圈是 $0\to p\to q\to\bar q\to\bar p\to 0$，$k=4$，$S=x_a+x_b+2t_a+2t_b+y_a+y_b+E(r_a)+E(r_b)+\gamma+\gamma'$，它逐系数不超过上式，可以略去。
- 恰用其中一条。用 $p\to q$ 时进入 $q$ 的不是上界，上界至多两条，$k\le 3$；用 $\bar q\to\bar p$ 时互换 $a$、$b$。
- 都不用。$k$ 等于上界的条数，$k\le 3$。

*$c$ 的单元。* 每个 $N$ 至多带来 $c$ 的每条掩码一次，所以 $k\le 3$ 时系数至多 $3$。$z_c$ 只由 $\gamma=D_c$ 带来，这只发生在两变量的上界中，而圈上至多有两条，所以系数至多 $2$。$k=4$ 的第一式中，$c$ 的部分是 $E(r_a)$、$E(r_b)$、$\gamma$、$\gamma'$，后两者是 $0\to p$ 与 $\bar p\to 0$ 的，不含 $D_c$。型 $(1,2,3)$ 时，$t(r_a\oplus r_c)$ 与 $t(r_b\oplus r_c)$ 是 $1$ 与 $2$，$E(r_a)$、$E(r_b)$ 所含的掩码是 $X_c$ 与 $Y_c$ 各一条，所以每条掩码的系数至多 $3$。否则 $\gamma=E(r)$、$\gamma'=E(r')$，$r\in r_a\oplus\{1,6\}=r_b\oplus\{2,5\}$，$r'\in r_a\oplus\{2,5\}=r_b\oplus\{1,6\}$，而 $r_c$ 属于 $r_a\oplus\{0,7\}$ 或 $r_b\oplus\{0,7\}$，所以盖住 $r$、$r'$ 的是 $X_c$ 与 $Y_c$ 各一条，系数也至多 $3$。

**三、情形一，用 (W) 的证书。** 此时型是 $(1,2,3)$，$d$ 的型是 $1$、$2$ 或 $3$。先看两条路能用哪些箭头。

(i) *不用两变量的上界。* 设一条路用了 $\bar\sigma\to\pi$，$\bar\sigma\in\{\bar p,\bar q\}$，$\pi\in\{p,q\}$。这条路是简单路，$\pi$ 不是它的起点，$\bar\sigma$ 不是它的终点，所以另一条路从 $\pi$ 出发，到 $\bar\sigma$ 为止，与 $\bar\sigma\to\pi$ 合成有向圈，矛盾。

(ii) *单变量的上界至多用一条，且只有下述几种。* 设一条路用了 $0\to\pi$，则它从另一结点 $\pi'$ 出发，另一条路从 $\pi$ 出发。另一条路不经过 $0$，否则成圈。前一条路在到达 $0$ 之前不经过 $\bar p$、$\bar q$：若经过 $\bar\sigma$，则另一条路从 $\pi$ 到 $\bar\sigma$，又成圈。它也不经过 $\pi$，所以就是 $\pi'\to 0\to\pi$ 开头，并且没有用到 $\bar p\to 0$ 或 $\bar q\to 0$。于是从 $\pi$ 出发、不经过 $0$ 与上界，须有两条路分别到 $\bar p$ 与 $\bar q$。型 $1$ 中从 $p$ 有 $p\to\bar p$ 与 $p\to\bar q$，从 $q$ 只有 $q\to\bar p$；型 $2$ 中从 $p$ 只到 $\bar q$，从 $q$ 只到 $\bar p$；型 $3$ 中没有 $0\to q$，从 $p$ 有 $p\to\bar q$ 与 $p\to\bar q\to\bar p$，而 $p\to q$ 会与 $q\to 0\to p$ 成圈。所以只剩型 $1$ 与型 $3$ 的 $\pi=p$，由 $z_a$ 或 $z_b$ 的系数不为负，$q\to 0$ 只能取右端 $0$，

$$
\begin{aligned}
\text{型 }1:&\quad S=2x_a+x_b+2t_b+y_a+E(r_b)+\gamma+\gamma',&\quad k&=3,\\
\text{型 }3:&\quad S=2x_a+x_b+t_a+2t_b+y_a+D_b+E(r_a)+\gamma_p+\gamma+\gamma',&\quad k&=4 .
\end{aligned}
$$

这里 $\gamma\in\{D_c,x_c\}$，$\gamma'\in\{D_c,t_c\}$，$\gamma_p$ 是 $0\to p$ 的那一个。用 $\bar p\to 0$ 或 $\bar q\to 0$ 的情形由互换 $a$、$b$ 得到，结果是上两式的互换；两种单变量的上界不同时出现。

(iii) *不用上界。* 此时 $k$ 等于 $2$ 加上所用的 $P_a$、$P_b$ 的条数。$P_a$ 只在从 $p$ 出发的路上：型 $3$ 中 $p$ 没有进入的箭头；型 $2$ 中它是 $p\to 0$。$P_b$ 只在到 $\bar p$ 为止的路上。所以各至多用一次，$k\le 4$。型 $1$ 没有 $P_a$、$P_b$，$k=2$。

*型 $2$ 中 $P_a$、$P_b$ 都用时可以略去。* 此时两条路都经过 $0$，贡献是 $P_a$、$P_b$ 与 $q$、$q'$ 的各一个单变量下界。若 $q'$ 的下界不是 $0$，它与 $P_a$ 之和不超过 $x_a+t_b-G$ 加上 $y_a+y_b+t_b+E(r_b)-D_b-N$，后者不超过 $0$，因为行 $r_b$ 由 $Y_a$、$Z_b$ 盖住，$y_a+t_b+E(r_b)\le N$ 成对，而 $y_b\le D_b$；所以这一证书含于用 $p\to\bar q$ 的证书与一个成对条件之和。$q$ 的下界不为 $0$ 时同理。两者都是 $0$ 时，(W) 成为 $P_a+P_b\le 2n_0-\xi-\zeta$，它是两条不用 (W) 的证书之和：若 $t(r_a\oplus r_c)=1$、$t(r_b\oplus r_c)=3$，则 $X_a,Z_b,X_c$ 两两相交，$X_b,Z_c$ 相交，第 $0$ 类的条件含 $p+q'+\xi\le n_0$ 与 $p'+\zeta\le n_0$，配上 $p\ge P_a$、$p'\ge P_b$ 即得；两个型互换时互换 $a$、$b$。所以型 $2$ 的 $k\le 3$。

*(iii) 中的系数。* $2G$ 给 $D_a$ 的系数 $2$，各下界的贡献中 $D_a$ 的系数都不为正，所以 $z_a$、$z_b$ 的系数至多 $2$。每个单独出现的 $y_a$ 都伴随着同一下界中的 $-G$ 或 $-D_a$，所以 $Y_a$ 的系数至多 $2$，$Y_b$ 同理。没有箭头进入 $p$，也没有箭头离开 $\bar p$，所以 $x_a$、$x_b$ 的系数至多 $1$。$t_a$ 的来源是从 $q$ 出发的下界与 $P_b$。型 $1$ 中从 $q$ 只出去一次，没有 $P_b$；型 $2$ 中从 $q$ 出去一次，$P_b$ 至多一次。型 $3$ 中，$p\to q$ 不用时从 $q$ 出去一次，$P_b$ 至多一次。$p\to q$ 用到时 $S$ 含 $P_a$，$z_b$ 的系数不为负要求其余下界中至多一个含 $-G$，而从 $q$ 出发的、含 $t_a$ 的下界都含 $-G$，所以它们合计至多一次，加上 $P_b$ 至多两次。所以 $t_a$ 的系数至多 $2$，$t_b$ 同理。臂只由 $P_a$ 中的 $E(r_b)$ 与 $P_b$ 中的 $E(r_a)$ 带来，行数至多 $k$，系数为 $1$。

*(ii)、(iii) 中 $c$ 的单元。* $z_c$ 只由 $\gamma,\gamma'$ 带来，系数至多 $2$（$\gamma_p$ 不取 $D_c$）。$k=3$ 时每条掩码至多出现三次。$k=4$ 只在型 $3$ 出现，此时 $t(r_a\oplus r_c)$ 与 $t(r_b\oplus r_c)$ 是 $1$ 与 $2$。(iii) 中 $E(r_a)$、$E(r_b)$ 所含的是 $X_c$ 与 $Y_c$ 各一条，$\gamma,\gamma'$ 中 $Y_c$ 至多两次、$X_c$ 与 $Z_c$ 各至多一次，所以系数至多 $3$。(ii) 中另有 $E(r_a)$ 与 $\gamma_p$，$\gamma_p$ 是 $t_c$ 或某行 $r\in r_a\oplus\{1,6\}$ 的 $E(r)$。$X_c$ 至多三次，$Z_c$ 在 $E(r_a)$ 中不出现，至多两次。$E(r_a)$ 含 $Y_c$ 时 $r_a\oplus r_c\in\{2,5\}$，$r\oplus r_c\in\{3,4\}$，$\gamma_p$ 含的是 $Z_c$；所以 $Y_c$ 至多三次。(ii) 中 $a$、$b$ 的单元系数从所列两式直接读出，至多 $2$；行 $r_a$（或 $r_b$）与 $\gamma_p$ 的行互异。互换 $a$、$b$ 的情形相同。

综上，形状处处合乎规则。型 $0,1,2$ 时 $k\le 3$，它们恰是 $d\notin\{3,4\}$ 的位置；$d$ 的七个非零值各占 $588/7=84$ 种，所以共 $420$ 种。这段推导未形式化，不计入 Lean 验证。

## S.10.13 汇总与仍为 `NUM` 的部分 {#sec-appendix-s-10-13}

**全部相对位置的规则（`手工推导`）。** 三个互异焦点只写、各单元写数任意时，对全部 $1953$ 种相对位置，最少轮数是各针孔位上的写数与全部合格的数中最大者的上取整；其中 $k\le 4$，掩码系数至多 $3$，中心椅系数至多 $2$，至多用 $k$ 行。并且：

- 三焦点同列（$21$ 种），或三列互异而三个针孔同行时，$k\le 2$ 已够；
- 恰有两列而同列两焦点的 $d\notin\{3,4\}$ 时（$420$ 种），$k\le 3$ 已够。

下界是 S.10.1 的逐轮计数；上界由引理 2 与定理 A（$21$ 种）、定理 C（$1344$ 种）、定理 E（$588$ 种）合成。最少轮数也等于分数最优值（计入针孔写）的上取整：每个合格的数与每个针孔位上的写数都不超过分数最优值，因为它们各给出一组对偶权。这段推导未形式化，不计入 Lean 验证。

**同列时的掩码公式（`手工推导`）。** 三焦点同列时，对全部 $39$ 个单元有 $N^*=\max(A,\lceil B/2\rceil)$，其中 $A$ 是两两相交的一组单元写数之和的最大值，$B$ 同此，但只要求组中没有三个两两不交。一轮所办的单元两两不交，所以两数都是下界。定理 A 的 $k=1$ 各数是两两相交的组的和，半数各数的系数都是 $1$，每一轮的贡献不超过 $2$，即其中没有三个两两不交的单元，所以都不超过上式。这段推导未形式化，不计入 Lean 验证。

**本页没有证明的（`NUM`）。** 下列各项的依据仍是正文所述的有限计算：

- 其余情形确须用到 $k=4$，其中包括恰有两列、同列两焦点的 $d\in\{3,4\}$ 的 $168$ 种；
- 逐条列出时的项数，以及清单不能更短；
- 三焦点不全同列时，只写掩码与中心椅（可加针孔）的最少轮数由 $\max(A,\lceil B/2\rceil)$ 给出。

**数值核对（`NUM`）。** 证明不依赖下列计算。独立编写的程序直接在 `64` 位位集上求出精确的最少轮数，与规则比较，没有发现不符：同列时九条掩码各写 $0$ 至 $2$ 次的全部非零情形，`413,322` 例；三列互异时 `806,219` 个随机例，遍及 $1344$ 种位置；恰有两列时 `470,400` 个随机例，遍及 $588$ 种位置。S.10.12 的圈与路对另由程序对归一后的 $32$ 种行型逐一列出，全部符合所证的上界；又在 `96,000` 个随机例上，把满足引理 10 要求的证书与直接在引理 4、8、9 的条件中搜索整数解相比较，两者给出的最少轮数处处相同。
