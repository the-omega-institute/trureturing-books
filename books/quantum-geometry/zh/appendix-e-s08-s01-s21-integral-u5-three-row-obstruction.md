# E.8.1.21 整数幺三角群中的最小三行障碍 {#sec-appe-integral-u5-three-row-obstruction}

两两距离至多为 $6$ 的矩阵，能否通过同一个右乘因子都移到单位元的半径 $3$ 球内？在整数上幺三角群 $U_5(\mathbb Z)$ 的共轭初等生成元字度量中，两行总能拟合，三行就可能失败。下文给出三行见证。它们在第一超对角线上允许同一个拟合，而更远的超对角线给出互相矛盾的奇偶条件。这里的拟合问题是前两节 Jung 包围半径问题的群论对应。 [实 $\ell_1$ 的 Jung 常数](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap) · [实空间的最优 Jung 界与 Schatten 分离](appendix-e-s08-s01-s20-lp-jung-and-schatten-separation.md#sec-appe-lp-jung-schatten)

## E.8.1.21.1 坐标、生成元与水平下界

用按列排列的十个整数坐标表示 $U_5(\mathbb Z)$ 的元素。矩阵的对角元全为 $1$，下三角元全为 $0$。

$$
\begin{aligned}
\mathbf a(X)&=(a_{12},a_{13},a_{23},a_{14},a_{24},a_{34},a_{15},a_{25},a_{35},a_{45}),\\
X&=\begin{pmatrix}
1&a_{12}&a_{13}&a_{14}&a_{15}\\
0&1&a_{23}&a_{24}&a_{25}\\
0&0&1&a_{34}&a_{35}\\
0&0&0&1&a_{45}\\
0&0&0&0&1
\end{pmatrix}.
\end{aligned}
$$

十元组与这些矩阵一一对应。用 $x_{ij},y_{ij}$ 表示 $X,Y$ 的严格上三角元。矩阵乘法给出

$$
(XY)_{ij}=x_{ij}+y_{ij}+\sum_{i<k<j}x_{ik}y_{kj}\qquad(i<j).
$$

单位元 $I$ 对应零元组。若 $X=I+N$，则严格上三角矩阵 $N$ 满足 $N^5=0$，而 $X^{-1}=I-N+N^2-N^3+N^4$。

记 $e_i$ 为第 $i$ 个标准列向量，$E_{ij}=e_i e_j^{\mathsf T}$。字母是 $I+sE_{i,i+1}$ 在群中的所有共轭元，其中 $1\le i\le4$，$s\in\{-1,1\}$。令 $u$ 为列向量、$v$ 为行向量，满足 $u_i=v_{i+1}=1$，且 $u$ 仅在第 $1$ 至 $i$ 项可非零，$v$ 仅在第 $i+1$ 至 $5$ 项可非零。同一轴 $i$ 和符号 $s$ 的字母恰好是 $R_i(s;a,b,c)=I+suv$。三个整数参数依次填入 $u$ 在主元之前的各项，再填入 $v$ 在主元之后的各项。于是增量 $suv$ 是一个秩一矩形。

事实上，共轭元 $g(I+sE_{i,i+1})g^{-1}$ 具有这个形式，其中 $u=ge_i$，$v=e_{i+1}^{\mathsf T}g^{-1}$。反过来，对给定的 $u,v$，取

$$
g=\bigl(I+(u-e_i)e_i^{\mathsf T}\bigr)
   \bigl(I-e_{i+1}(v-e_{i+1}^{\mathsf T})\bigr).
$$

两个因子的增量均为严格上三角矩阵，且平方为零。由 $ge_i=u$ 与 $e_{i+1}^{\mathsf T}g^{-1}=v$ 可知所取共轭元正是 $R_i(s;a,b,c)$。因此每个上述矩形都是允许的字母。由于 $vu=0$，字母的逆元只需把 $s$ 改为 $-s$。

这些字母生成整个群。相邻的单位初等元都在生成集中，其幂给出 $I+tE_{i,i+1}$（$t\in\mathbb Z$）。对 $i<k<j$，用 $[P,Q]=PQP^{-1}Q^{-1}$ 得到

$$
[I+tE_{ik},I+E_{kj}]=I+tE_{ij}.
$$

按 $j-i$ 归纳可生成所有初等元。将矩阵按 $j-i$ 递增的顺序右乘适当的 $I+tE_{ij}$，便可逐项消去严格上三角元。每次只改变第 $j$ 列的第 $i$ 行及其上方的项，因而已消去的较近超对角线保持为零。

定义 $\ell(X)$ 为乘积等于 $X$ 的字的最短长度，空字的乘积为 $I$。倒序并逐个取逆给出 $\ell(X^{-1})=\ell(X)$，拼接字给出次可加性。于是 $d(X,Y)=\ell(XY^{-1})$ 是度量，并且 $d(XT,YT)=d(X,Y)$。称右乘因子 $Z$ 为一组矩阵行的半径 $3$ 拟合，若每一行 $X$ 都满足 $\ell(XZ)\le3$。等价地，$Z^{-1}$ 是公共球心。

定义水平投影 $h(X)=(x_{12},x_{23},x_{34},x_{45})$ 及其范数

$$
\|X\|_{\mathrm{hor}}=|x_{12}|+|x_{23}|+|x_{34}|+|x_{45}|.
$$

由乘法公式，$h(XY)=h(X)+h(Y)$。该映射满射到 $\mathbb Z^4$。其核可用距离对角线至少两格的初等元逐项消去，而这些初等元都是交换子。因此其核恰为交换子子群，$h$ 给出阿贝尔化。

::: {.theorem #thm-appe-integral-u5-horizontal-bound title="水平 $\ell_1$ 范数给出字长下界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.horiz_l1_le_wordLen"}
对任意非负整数 $k$ 和 $X\in U_5(\mathbb Z)$，若 $\ell(X)\le k$，则 $\|X\|_{\mathrm{hor}}\le k$。
:::

::: {.proof #pf-appe-integral-u5-horizontal-bound}
轴 $i$、符号 $s$ 的字母投影到 $\mathbb Z^4$ 的第 $i$ 个带符号单位向量。字的水平投影是这些向量之和，每个向量的 $\ell_1$ 范数为 $1$。对一个至多有 $k$ 个字母的表示使用三角不等式即得所需上界。完整证明由 Lean 内核检查。
:::

## E.8.1.21.2 两行的公共拟合

::: {.theorem #thm-appe-integral-u5-two-row-fit title="距离至多六的两行总有半径三拟合" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.two_rows_admit_length_three_fit"}
设 $X,Y\in U_5(\mathbb Z)$ 且 $d(X,Y)\le6$。则存在 $Z\in U_5(\mathbb Z)$，使 $\ell(XZ)\le3$ 且 $\ell(YZ)\le3$。
:::

::: {.proof #pf-appe-integral-u5-two-row-fit}
将 $XY^{-1}$ 的一个至多六字母的表示从第三个字母后截开。若不足三个字母，第二段取空字。设两段乘积依次为 $P,Q$，则 $XY^{-1}=PQ$，且两段长度均至多为 $3$。取 $Z=Y^{-1}Q^{-1}$。于是 $XZ=P$，$YZ=Q^{-1}$，两者的字长均至多为 $3$。完整证明由 Lean 内核检查。
:::

## E.8.1.21.3 三行见证与差字

在上述坐标顺序下取

$$
\begin{aligned}
\mathbf a(A)&=(0,1,-1,0,1,0,1,1,0,2),\\
\mathbf a(B)&=(0,1,1,0,2,0,-1,4,-1,-2),\\
\mathbf a(C)&=(0,0,0,1,1,3,0,0,0,0).
\end{aligned}
$$

其水平投影分别为 $(0,-1,0,2)$、$(0,1,0,-2)$ 和 $(0,0,3,0)$。任意两者的水平 $\ell_1$ 距离都是 $6$。

::: {.theorem #thm-appe-integral-u5-witness-distances title="见证三行的两两距离至多为六" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.three_row_witness_pairwise_dist_le_six"}
上述 $A,B,C$ 满足 $d(A,B)\le6$、$d(A,C)\le6$ 和 $d(B,C)\le6$。
:::

::: {.proof #pf-appe-integral-u5-witness-distances}
所列三个有序差各有一个六字母表示。下列每个乘积都分两行写出。

$$
\begin{aligned}
AB^{-1}={}&R_2(-1;0,1,1) R_2(-1;0,0,0) R_4(1;1,0,1)\\
          &{}\cdot R_4(1;0,0,0) R_4(1;0,0,0) R_4(1;1,0,0),\\[2pt]
AC^{-1}={}&R_4(1;1,1,0) R_4(1;0,0,0) R_3(-1;4,-3,0)\\
          &{}\cdot R_3(-1;0,0,0) R_3(-1;0,0,0) R_2(-1;-1,0,0),\\[2pt]
BC^{-1}={}&R_4(-1;1,-4,1) R_4(-1;0,0,0) R_3(-1;4,2,0)\\
          &{}\cdot R_3(-1;0,0,0) R_3(-1;0,0,0) R_2(1;1,0,0).
\end{aligned}
$$

为核对等式，从单位元开始按所列次序累乘。对右乘字母 $I+suv$，当前乘积 $M$ 更新为 $M+s(Mu)v$。对左侧的差 $D=XY^{-1}$，从 $DY=X$ 按 $j-i$ 递增解出 $d_{ij}=x_{ij}-y_{ij}-\sum_{i<k<j}d_{ik}y_{kj}$。两种计算得到相同的十元组。

$$
\begin{aligned}
\mathbf a(AB^{-1})&=(0,0,-2,0,-1,0,2,-7,1,4),\\
\mathbf a(AC^{-1})&=(0,1,-1,-4,3,-3,1,1,0,2),\\
\mathbf a(BC^{-1})&=(0,1,1,-4,-2,-3,-1,4,-1,-2).
\end{aligned}
$$

这些字给出三个上界，而 [@thm-appe-integral-u5-horizontal-bound] 表明三个距离都恰为 $6$。完整证明由 Lean 内核检查。
:::

## E.8.1.21.4 水平饱和与奇偶矛盾

::: {.theorem #thm-appe-integral-u5-witness-obstruction title="见证三行没有公共半径三拟合" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.three_row_witness_no_length_three_fit"}
不存在 $Z\in U_5(\mathbb Z)$ 使 $\ell(AZ),\ell(BZ),\ell(CZ)$ 均至多为 $3$。
:::

::: {.proof #pf-appe-integral-u5-witness-obstruction}
假设存在这样的 $Z$，记 $h(Z)=(p,q,r,t)$。对 $AZ,BZ,CZ$ 分别应用 [@thm-appe-integral-u5-horizontal-bound]，得到

$$
\begin{aligned}
|p|+|q-1|+|r|+|t+2|&\le3,\\
|p|+|q+1|+|r|+|t-2|&\le3,\\
|p|+|q|+|r+3|+|t|&\le3.
\end{aligned}
$$

前两式相加，使用 $|q-1|+|q+1|\ge2$ 和 $|t+2|+|t-2|\ge4$，推出 $p=r=0$。第三式随即给出 $q=t=0$。

此时三行右乘后的水平范数均为 $3$，故每个至多三字母的表示都恰有三个字母。对 $AZ$ 取水平线性泛函 $-(x_{23}-x_{45})$，对 $BZ$ 取 $x_{23}-x_{45}$。两个泛函在各自的乘积上都取值 $3$，而在每个字母上至多为 $1$。因此三步都必须取值 $1$。对任一乘积，用 $s$ 表示第 $23$ 项，即 $AZ$ 时 $s=-1$，$BZ$ 时 $s=1$。满足泛函等号的字母只有符号 $s$ 的轴二字母与符号 $-s$ 的轴四字母。由第 $23$ 项的总和可知，轴二字母恰有一个，另两个都是轴四字母。对 $CZ$ 使用取值 $3$ 的泛函 $x_{34}$，同理得到三个轴三正字母。

轴四字母的左上 $4\times4$ 子矩阵为单位矩阵。取左上 $4\times4$ 子矩阵保持上三角矩阵的乘法。故无论唯一的轴二字母在三字母乘积中位于何处，它都决定整体的第 $13,24,14$ 项。这三项分别为 $sa,sb,sab$，所以对 $W=AZ,BZ$ 有 $W_{14}=sW_{13}W_{24}$。轴三字母的增量只出现在第四、五列，因此它们的乘积的第 $13$ 项为零，给出 $(CZ)_{13}=0$。

写 $a=z_{13}$、$b=z_{24}$、$c=z_{14}$。由于 $h(Z)=0$，乘法公式给出

$$
\begin{aligned}
\bigl((AZ)_{13},(AZ)_{24},(AZ)_{14}\bigr)&=(1+a,1+b,c),\\
\bigl((BZ)_{13},(BZ)_{24},(BZ)_{14}\bigr)&=(1+a,2+b,c),\\
(CZ)_{13}&=a.
\end{aligned}
$$

所以 $a=0$。将前两行的乘积约束模 $2$ 化简，分别得到 $c\equiv1+b$ 和 $c\equiv b\pmod 2$，矛盾。完整证明由 Lean 内核检查。
:::

## E.8.1.21.5 最小障碍与一般半径

::: {.theorem #thm-appe-integral-u5-minimum-three title="最小障碍行数恰为三" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/IntegralU5ThreeRowMinimumObstruction.integral_u5_min_obstruction_size_three"}
对每个整数 $0\le n\le2$，若 $X_1,\ldots,X_n\in U_5(\mathbb Z)$ 两两距离至多为 $6$，则存在 $Z\in U_5(\mathbb Z)$ 使所有行满足 $\ell(X_iZ)\le3$。存在两两距离至多为 $6$ 的三行，使这样的 $Z$ 不存在。
:::

::: {.proof #pf-appe-integral-u5-minimum-three}
零行时取 $Z=I$，条件自然成立。一行时取该行的逆元，乘积为 $I$。两行时用 [@thm-appe-integral-u5-two-row-fit]。由 [@thm-appe-integral-u5-witness-distances] 与 [@thm-appe-integral-u5-witness-obstruction]，三行 $A,B,C$ 满足距离约束并构成障碍。反向有序对由度量的对称性处理，而每一行与自身的距离为零。完整证明由 Lean 内核检查。
:::

对一般的半径与更高的维数，同一机制给出第一问的完整答案（`手工推导`；其中 $U_5(\mathbb Z)$ 的部分另在仓库外用 Lean 内核核对过，未冻结，不计入 Lean 验证）：对一切 $n\ge5$ 与一切整数 $r\ge1$，在 $U_n(\mathbb Z)$ 的同一种字度量中，两两距离至多 $2r$ 而没有半径 $r$ 的公共拟合的行族，最少恰有三行。论证分三步。

**两行总能拟合。** 设 $d(X,Y)\le2r$。把 $XY^{-1}$ 的一个至多 $2r$ 个字母的表示从中间断开，$XY^{-1}=PQ$，$P$、$Q$ 各至多 $r$ 个字母；取 $Z=Y^{-1}Q^{-1}$，则 $XZ=P$，$YZ=Q^{-1}$。这一步不依赖 $n$ 与 $r$。

**$U_5(\mathbb Z)$ 中的三行见证。** 取下面三行，未列出的坐标为零：

$$
\begin{aligned}
A_r&:\quad a_{13}=1,\quad a_{23}=-1,\quad a_{24}=1,\quad a_{45}=r-1,\\
B_r&:\quad a_{13}=1,\quad a_{23}=1,\quad a_{24}=2,\quad a_{45}=-(r-1),\\
C_r&:\quad a_{34}=r.
\end{aligned}
$$

它们的水平投影依次是 $(0,-1,0,r-1)$、$(0,1,0,-(r-1))$、$(0,0,r,0)$，两两的 $\ell_1$ 距离都是 $2r$，由 [@thm-appe-integral-u5-horizontal-bound]，三对距离都不小于 $2r$。同轴同号的字母相乘时增量相加：$k$ 个符号 $s$ 的轴四字母之积可以是任何 $P_4^{k}(s;x,y,z)=I+s\,(x,y,z,k,0)^{\mathsf T}e_5^{\mathsf T}$，$k$ 个符号 $s$ 的轴三字母之积可以是任何 $P_3^{k}(s;x,y)=I+s\,(x,y,k,0,0)^{\mathsf T}e_4^{\mathsf T}$，其中 $k\ge1$，$x,y,z$ 是任意整数；$k=0$ 时两者都记为 $I$。直接相乘得到

$$
\begin{aligned}
A_rB_r^{-1}&=R_2(-1;0,1,0)\,R_2(-1;0,0,0)\,P_4^{2r-2}(1;0,r-1,0),\\
A_rC_r^{-1}&=P_3^{r}\bigl(-1;r,-(r+1)\bigr)\,R_2(-1;-1,0,0)\,P_4^{r-1}\bigl(1;0,-(r-1),r(r-1)\bigr),\\
B_rC_r^{-1}&=P_3^{r}(-1;r,r-2)\,R_2(1;1,0,0)\,P_4^{r-1}\bigl(-1;0,-2(r-1),r(r-1)\bigr).
\end{aligned}
$$

三个字各有 $2r$ 个字母，所以三对距离都恰为 $2r$。

设 $Z$ 使 $\ell(A_rZ)$、$\ell(B_rZ)$、$\ell(C_rZ)$ 都至多为 $r$，记 $h(Z)=(p,q,m,t)$。水平下界给出

$$
\begin{aligned}
|p|+|q-1|+|m|+|t+r-1|&\le r,\\
|p|+|q+1|+|m|+|t-(r-1)|&\le r,\\
|p|+|q|+|m+r|+|t|&\le r.
\end{aligned}
$$

前两式相加，用 $|q-1|+|q+1|\ge2$ 与 $|t+r-1|+|t-(r-1)|\ge2(r-1)$，得 $p=m=0$；第三式随即给出 $q=t=0$。于是三个乘积的水平范数都是 $r$，每个至多 $r$ 个字母的表示都恰有 $r$ 个字母。泛函 $-x_{23}+x_{45}$ 在 $A_rZ$ 上取值 $r$，在每个字母上至多为 $1$，所以 $A_rZ$ 的每个字母或是符号 $-1$ 的轴二字母，或是符号 $1$ 的轴四字母；由第 $23$ 项，轴二字母恰有一个。同理，$B_rZ$ 恰含一个符号 $1$ 的轴二字母，其余是符号 $-1$ 的轴四字母；$C_rZ$ 的 $r$ 个字母都是符号 $1$ 的轴三字母。此后与 [@thm-appe-integral-u5-witness-obstruction] 的证明相同：轴四字母的左上 $4\times4$ 子矩阵是单位矩阵，所以对 $W=A_rZ,B_rZ$ 有 $W_{14}=sW_{13}W_{24}$，其中 $s$ 是 $W$ 的第 $23$ 项；轴三字母的增量只在第四、五列，所以 $(C_rZ)_{13}=0$。写 $a=z_{13}$、$b=z_{24}$、$c=z_{14}$，由 $h(Z)=0$ 与乘法公式，

$$
\begin{aligned}
\bigl((A_rZ)_{13},(A_rZ)_{24},(A_rZ)_{14}\bigr)&=(1+a,1+b,c),\\
\bigl((B_rZ)_{13},(B_rZ)_{24},(B_rZ)_{14}\bigr)&=(1+a,2+b,c),\\
(C_rZ)_{13}&=a.
\end{aligned}
$$

于是 $a=0$，$c=-(1+b)$ 且 $c=2+b$，即 $2b=-3$，没有整数解。所以这样的 $Z$ 不存在。$r=3$ 时这三行与上文的 $A$、$B$、$C$ 不是同一组矩阵，机制相同。

**升到 $U_n(\mathbb Z)$。** 设 $n\ge5$，把 $U_5(\mathbb Z)$ 放在 $U_n(\mathbb Z)$ 的左上角，其余位置取单位矩阵。$U_5$ 的字母补零后是 $U_n$ 的字母；反过来，取左上 $5\times5$ 子矩阵是群同态，它把 $U_n$ 中轴 $i\le4$ 的字母送到 $U_5$ 中同轴同号的字母，把轴 $i\ge5$ 的字母送到 $I$。所以嵌入不改变字长，三对距离仍是 $2r$；若 $Z\in U_n(\mathbb Z)$ 是这三行的半径 $r$ 拟合，它的左上 $5\times5$ 子矩阵就是 $U_5(\mathbb Z)$ 中的拟合，与上一步矛盾。同一论证表明，对固定的 $r$，最小障碍行数随 $n$ 增大而不增。

**较小的 $n$。** 同一组定义在 $n<5$ 时的答案如下（`手工推导`）。

$n=2$ 时群是 $\mathbb Z$，字长是绝对值。一族两两相距至多 $2r$ 的整数，最大值减 $r$ 不超过最小值加 $r$，这两个数之间的整数都是公共中心，所以没有障碍。

$n=3$ 时，对每个 $r\ge1$，最小障碍恰有四行。记 $X=(x,y,z)=(x_{12},x_{23},x_{13})$，乘法是 $(x,y,z)(x',y',z')=(x+x',y+y',z+z'+xy')$，字母是 $(s,0,s\gamma)$ 与 $(0,s,s\alpha)$，其中 $\alpha,\gamma$ 是任意整数。每个字母把水平投影 $(x,y)$ 移动一步；坐标 $z$ 在中心里，改动一个字母的参数就把乘积的 $z$ 改动任意整数。所以 $(x,y)\ne(0,0)$ 时 $\ell(X)=|x|+|y|$；$(x,y)=(0,0)$ 而 $z\ne0$ 时，$X$ 不是字母，而 $X=(1,0,z)(-1,0,0)$，所以 $\ell(X)=2$。

三行总能拟合。三个水平投影两两的 $\ell_1$ 距离至多为 $2r$；取逐坐标的中位数 $m$，它在每一对投影之间的一条 $\ell_1$ 最短路上，所以至多一个投影 $p$ 与 $m$ 的距离 $D$ 超过 $r$。有这样的 $p$ 时从 $m$ 沿最短路向 $p$ 走 $D-r$ 步，没有时不动，得到格点 $q$，它与三个投影的距离都至多为 $r$。$r\ge2$ 时任取满足 $h(Z)=-q$ 的 $Z$ 即可：水平投影非零的乘积，字长等于投影的 $\ell_1$ 范数；水平投影为零的乘积，字长至多为 $2$。$r=1$ 时，水平投影为零的乘积必须等于 $I$，所以还要求水平投影恰为 $q$ 的行至多一种：有这样的行时取 $Z$ 为它的逆，没有时任取满足 $h(Z)=-q$ 的 $Z$。三个投影互不相同时，上面的 $q$ 已满足这一要求；三个投影相同时，改取这个公共投影的一个邻点；恰有两个相同时，若第三个投影与它们相邻就取第三个投影，否则取两者之间一条长为 $2$ 的最短路的中点。

四行可以失败。取水平投影依次为 $(0,0)$、$(r,r)$、$(r,1-r)$、$(0,1)$ 且 $z=0$ 的四行，六个距离依次是 $2r$、$2r-1$、$1$、$2r-1$、$2r-1$、$2r$。与 $(0,0)$、$(r,r)$ 的 $\ell_1$ 距离都至多为 $r$ 的点满足 $x+y=r$，与 $(0,1)$、$(r,1-r)$ 的距离都至多为 $r$ 的点满足 $x-y=r-1$；两式给出 $x=r-\tfrac12$，不是整数。所以没有格点可作水平中心，也就没有拟合。

$n=4$ 时，$r=1$ 的最小障碍恰有三行：$A_1$、$B_1$、$C_1$ 都在 $U_4(\mathbb Z)$ 的像里，嵌入保持字长，所以它们在 $U_4(\mathbb Z)$ 中两两相距 $2$；而 $U_4(\mathbb Z)$ 中的拟合嵌入后是 $U_5(\mathbb Z)$ 中的拟合。$r\ge2$ 时，两行总能拟合，$U_3(\mathbb Z)$ 的四行障碍嵌入后仍是障碍，所以最小障碍是三行或四行；是哪一个还不知道。

::: {.problem #prob-appe-integral-u5-larger-dimension-radius title="更高维与一般半径下的整数群拟合"}
冻结定理 [@thm-appe-integral-u5-minimum-three] 确定了 $U_5(\mathbb Z)$ 在共轭初等生成元字度量中、半径 $3$ 与两两距离上界 $6$ 下的最小障碍行数；上面的手工推导表明，对 $U_n(\mathbb Z)$ 取同样的带符号相邻初等元的共轭生成集时，一切 $n\ge5$ 与一切半径 $r\ge1$ 下的最小障碍行数都是三，$n=3$ 时是四。$n=4$、$r\ge2$ 时的最小障碍是三行还是四行？这些度量的最优 Jung 常数是多少？更一般地，非阿贝尔幂零群的字度量中，弦图重构的最优常数是多少？
:::
