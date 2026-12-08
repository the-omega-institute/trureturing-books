# 有理四元数射线的最大原生忠实核 {#ou-rational-minimum-kernel-uniqueness}

`ARGUED` 在全部有理四元数射线上，哪些堆商恰好保留原生字典的全部词变换？对每个抽象正规源核 $L$，答案都是同一个包含判据：$L\subseteq L_*$，其中 $L_*$ 是共轭模四后除去中心对合所得的显式核。它是遍及有限与无限忠实商的最大核。每个这样的记录都唯一满射到二十四类记录；二十四类最小值与取等时的源关系唯一性是它的推论。

任意核未必包含某个预先指定的同余子群。证明先处理中心的有符号拉回；对非中心拉回，用 Segev–Seitz 的正规子群定理得到局部开子群，证明其平方生成性质，再以有理标架剪切迫使拉回包含于 $J$。最后用范数一交换子与平凡中心化子返回全部射线。以下为完整书面论证，构造与精确比较的依赖保留在精确链接的父页，不增加 Lean 内核验证。

## 精确陈述与构造的有理实现 {#ou-minimum-kernel-statement}

沿用[载体与字典](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting)的

$$
D=(-1,-1)_{\mathbb Q},\qquad
\mathcal P=D^\times/\mathbb Q^\times,\qquad
G=\{q\in D:\nu(q)=1\},\qquad [x,y,z]=xy^{-1}z.
$$

这里 $k=ij$、$\nu(a+bi+cj+dk)=a^2+b^2+c^2+d^2$，$\bar G$ 为 $G$ 在 $\mathcal P$ 中的正规像；
$\Phi_h(q)=hqh^{-1}$ 表示非零有理 $h$ 的共轭。
原生字母仍为 $u_\sigma x u_\tau^{-1}$，其中
$u_\sigma=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2$。
六素数编码的左正号依次由 $2,3,5$、右正号依次由 $7,11,13$ 的整除性给出。
右因子取逆，按时间执行的累计左右因子都以后来的因子左乘。
[原生群证明](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-native-group)的 (6)–(11)
给出有符号 Hurwitz 群 $H$、$A=H/\{\pm1\}\cong A_4$、
实际原生群 $A\times A$（阶一百四十四），以及
$O=\langle A,[1+i]\rangle\cong S_4$（阶二十四）。
记 $u=u_{+++}$、$Q_8=\{\pm1,\pm i,\pm j,\pm k\}$，
原生轴向子群为 $E=\{1,[i],[j],[k]\}\cong C_2^2$，且 $A=E\rtimes\langle[u]\rangle$；
$[u]$ 循环 $E$ 的三个非单位元。
全部六十四个字母互异，词变换相等恰为左右累计因子各自只差独立中心符号，包括空词。

令 $A_2=\mathbb Z_{(2)}$、$S=A_2+A_2i+A_2j+A_2k$。
[共轭模四证明](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-mod-four)的 (12)–(18)
给出每个非零有理 $h$ 在纯虚基上的矩阵 $C(h)\in\mathrm{SO}_3(A_2)$，且

$$
\begin{gathered}
C(h^{-1})=C(h)^{\mathsf T},\qquad \Phi_h(S)=S,\quad \Phi_h(4S)=4S,\\
c(h)=C(h)\bmod4=B^{e(h)}P(h),\\
B=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}.
\end{gathered}
\tag{U1}
$$

分解唯一，$B$ 为中心二阶元，$P(h)$ 属于正带符号置换的模四约化群 $W\cong S_4$。
实际有理像为 $c(\mathcal P)=\langle B\rangle\times W$，阶四十八。
例如 $h_0=1+i+j$ 满足 $c(h_0)=BD_k$，$D_k=\operatorname{diag}(-1,-1,1)=c(k)$，
故 $[-i+j-k]=[h_0k^{-1}]$ 实现 $B$。定义

$$
f:\mathcal P\twoheadrightarrow W,\qquad f([h])=P(h),\qquad
L_*:=\ker f=\{[h]:c(h)=I\text{ 或 }B\}.
\tag{U2}
$$

二十四个靶值也都有显式有理代表。$A$ 中是四条轴向射线 $[1],[i],[j],[k]$ 与八个卦旋子；
另外十二条是有序基 $(e_0,e_1,e_2,e_3)=(1,i,j,k)$ 中六对指标的 $[e_r+e_s],[e_r-e_s]$。
标量—纯虚对 $1\pm i$ 及其循环版本给出四分之一转；
纯虚对 $i+j$ 将 $i,j,k$ 送到 $j,i,-k$，$i-j$ 则送到 $-j,-i,-k$，其余循环得到。
所以它们都在 $O$ 中。不同支撑或相对符号给出不同射线；
范数二不是有理平方，故这些射线不在有范数一代表的 $A$ 中。
由 $|O|=24$，它们恰覆盖 $O$，而 $f|_O:O\to W$ 是同构。

要证明的是：对**每个抽象正规子群** $L\triangleleft\mathcal P$，

$$
\begin{aligned}
&\text{原来的 }A_4\times A_4\text{ 在 }\mathcal P/L\text{ 上作用忠实}\\
&\quad\Longleftrightarrow L\cap A=1
\quad\Longleftrightarrow L\subseteq L_*.
\end{aligned}
\tag{U3}
$$

这里没有有限指数、连续性、经 $c$ 或 $\theta$ 因子化的假设，也不指定有符号拉回。
对任意非零有理代表 $x,y$，最大的忠实源关系为

$$
\begin{aligned}
[x]\sim_*[y]
&\Longleftrightarrow f([x])=f([y])\\
&\Longleftrightarrow c(x)^{\mathsf T}c(y)\in\{I,B\}\\
&\Longleftrightarrow c(y)=c(x)\ \text{或}\ c(y)=Bc(x).
\end{aligned}
\tag{U4}
$$

等价地，任给到非空堆的满射堆映射 $\pi:\mathcal P\twoheadrightarrow Y$，
以 $o=\pi(1)$ 锚定并记正规核为 $L$，原生作用忠实当且仅当存在唯一满射堆映射

$$
\beta:Y\longrightarrow W,\qquad \beta\circ\pi=f,
\qquad \beta(o)=I.
\tag{U5}
$$

它同时是锚定群的同态，在商坐标中为 $pL\mapsto pL_*$。
每条纤维的基数为 $[L_*:L]$，$\beta$ 为同构当且仅当 $L=L_*$。
有限时 $|Y|=24[L_*:L]$，所以二十四类忠实商的源核恰为 $L_*$；
此时从 $W$ 到目标的唯一源交换同构 $\eta:W\to Y_o$ 是 $\beta^{-1}$。
无限目标及其每条纤维都可数无限。下面证明这些结论及其逆向。

## 从任意忠实核到有符号拉回 {#ou-minimum-kernel-arbitrary}

[父页的恒等作用判据](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting) (4) 说，
$(p,q)\in A\times A$ 在 $\mathcal P/L$ 上恒等，当且仅当 $pL=qL\in Z(\mathcal P/L)$。
忠实性由纯左平移推出 $A\cap L=1$。反过来，此交平凡时 $A$ 在商中的像仍为 $A_4$，
其中心平凡：在 $A=E\rtimes_\alpha C_3$ 中，与全部平移交换先迫使循环指数为零，
再与循环交换使平移为零。所以判据中的公共陪集只能为一，再由单射性得 $p=q=1$。
这证明 (U3) 的第一个等价，无须任何基数前提。

固定任意 $L\triangleleft\mathcal P$，$L\cap A=1$。定义其有符号拉回

$$
K=\{q\in G:[q]\in L\}.
\tag{U6}
$$

$K\triangleleft G$，含两个标量符号；$L$ 在整个 $\mathcal P$ 正规还给出
$\Phi_h(K)=K$，对每个非零有理 $h$ 成立。
原生交条件恰给出 $K\cap H=\{1,-1\}$。
与 $i,j$ 交换的坐标计算说明 $Z(G)=\{1,-1\}$。
若 $K$ 中心，就已经有 $K=\{1,-1\}\subseteq J$，不应用非中心正规子群定理。
这里 $J$ 是父页 (31) 的第三个拉回核；其完整有理坐标将在剪切步骤中调用。

有符号群本身无限。为明确这一点，对 $e=i,j,k$ 置

$$
C_e(t)=\frac{1-t^2+2te}{1+t^2}\quad(t\in\mathbb Q).
\tag{U7}
$$

分母为正，恒等式 $(1-t^2)^2+4t^2=(1+t^2)^2$ 给出范数一。
若 $C_e(t)=a+be$，则 $1+a=2/(1+t^2)\ne0$，故 $t=b/(1+a)$，这些点互异。
这不是把 $K$ 强制为非中心的理由：允许的中心分支已经单独处理。
下文仅对非中心 $K$ 进行局部论证。

## 有符号抽象群与二进局部群的桥 {#ou-minimum-kernel-signed-local}

使用 Segev–Seitz（2002，第 125–126 页的 Margulis–Platonov 陈述及第 126 页定理 2；
[出版社原文](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)，
[DOI 10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)）：
对数域 $F$ 上有限维中心除代数 $D_F$，该陈述对 $\mathbf G=\mathrm{SL}_{1,D_F}$ 成立。
若 $T$ 为其非阿基米德各向异性位集合，则每个非中心抽象正规子群
$K_0\triangleleft\mathbf G(F)$ 都是 $\prod_{v\in T}\mathbf G(F_v)$ 中某个开正规子群的对角原像。
定理对 $K_0$ 不要求有限指数。

在此 $F=\mathbb Q$，$D$ 维数四、中心为 $\mathbb Q$，正定范数及逆公式使之为除代数，次数为二。
代数群 $\mathrm{SL}_1(D)$ 在分裂后是行列式一的二阶矩阵群，正是 $\mathrm{SL}_2$ 的单连通内形式。
因此应用对象是有符号范数一群 $G$，不是伴随群 $\mathcal P$。

核对 $T=\{2\}$。若二进四平方范数有非零零点，将坐标缩放为二进整数且至少一项奇。
模四迫使四项全奇，其平方和模八为四，不可能为零，所以 $D_2=D\otimes\mathbb Q_2$ 为除代数。
对奇素数 $p$，两个剩余类集合 $\{x^2\}$ 和 $\{-1-y^2\}$ 各有 $(p+1)/2$ 项，必相交。
所得 $x^2+y^2=-1\bmod p$ 中至少一个导数 $2x,2y$ 为单位。
固定另一个变量，将待解多项式写为 $\psi(z)=z^2+c$，其中 $c$ 固定。
若 $\psi(z_n)\equiv0\pmod{p^n}$，$n\ge1$，选
$a_n\equiv-(\psi(z_n)/p^n)(2z_n)^{-1}\pmod p$，并置 $z_{n+1}=z_n+p^na_n$。
精确展开

$$
\psi(z_{n+1})=\psi(z_n)+p^na_n(2z_n)+p^{2n}a_n^2
\equiv0\pmod{p^{n+1}}
$$

证明逐位提升成立；导数仍为单位，因为 $z_{n+1}\equiv z_n\pmod p$。
修正的 $p$ 进绝对值至多 $p^{-n}$，故序列在 $\mathbb Z_p$ 中收敛；多项式连续性给出精确解。
于是

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}x&y\\y&-x\end{pmatrix}
\tag{U8}
$$

满足 Hamilton 关系，并给出 $D\otimes\mathbb Q_p\cong M_2(\mathbb Q_p)$。
确实，$I$ 为标量，$i$ 为斜对称矩阵，$j,ij$ 为对称无迹矩阵，
后二者的系数行列式为 $-(x^2+y^2)=1$，故四个像线性无关。
奇位的范数一群于是含对角分裂环面。
二进处若有非平凡分裂环面，它在分裂代数的二维表示中有非零相反权，
可取权值为 $t\ne\pm1$ 的有理局部点 $q$。
约化特征方程在除代数中给出 $(q-t)(q-t^{-1})=0$，
迫使 $q=t$ 或 $t^{-1}$ 为标量，其约化范数分别为 $t^2$ 或 $t^{-2}$，不为一，矛盾。
实各向异性位不在所引定理的非阿基米德集合中。因此确有 $T=\{2\}$。

将定理用于 (U6) 的非中心正规 $K$，得到精确等式

$$
G_2=\{q\in D_2:\nu(q)=1\},\qquad
K=G\cap\mathcal W,\qquad \mathcal W\triangleleft G_2\text{ 开}.
\tag{U9}
$$

开子群也是闭的，因为其补集为开陪集的并。还需核对有理稠密性，才能把有理标架不变性传给 $\mathcal W$。
对 $q=a+v\in G_2$、$q\ne-1$，若 $a=-1$，纯范数各向异性迫使 $v=0$，
所以可以置 $t=v/(1+a)$。代入范数方程得

$$
q=\frac{1-\nu(t)+2t}{1+\nu(t)},\qquad
1+\nu(t)=\frac2{1+a}\ne0.
\tag{U10}
$$

截断二进展开（包括有限的负次部分）可用有理数逐坐标逼近 $t$。
分母由多项式连续性趋向非零的 $1+\nu(t)$，其二进绝对值最终相同；
故沿这些表达式求逆与有限乘法保持收敛。
四平方恒等式使每个有理近似点范数为一，因而属于 $G$，且趋于 $q$。
遗漏的 $-1$ 本来就在 $G$ 中。因此 $G$ 在 $G_2$ 稠密。
$\mathcal W$ 开，使其中每个邻域都遇到 $G\cap\mathcal W=K$；又由闭性有

$$
\overline K^{\,G_2}=\mathcal W.
\tag{U11}
$$

特别地，$h_0=1+i+j$ 的共轭是 $G_2$ 的同胚，而 (U6) 给出 $\Phi_{h_0}(K)=K$。
将此同胚及其逆用于 (U11)，得到 $\Phi_{h_0}(\mathcal W)=\mathcal W$。
抽象有理 $K$ 未被当作闭群，局部不变性是从精确原像与有理正规性推得的。

## 平方生成二进同余子群 {#ou-minimum-kernel-force-m}

记

$$
\begin{gathered}
\mathcal L=\mathbb Z_2+\mathbb Z_2i+\mathbb Z_2j+\mathbb Z_2k,\\
H_2=G_2\cap\mathcal L,\\
U_d=\{q\in G_2:q\equiv1\pmod{2^d\mathcal L}\}\quad(d\ge2).
\end{gathered}
\tag{U12}
$$

乘法与范数一时的逆 $\bar q$ 说明这些是子群；$U_d$ 在 $H_2$ 中正规。
每个 $G_2$ 元素或为整，或恰有分母二、四个分子全奇。
确实，若最小 $m>0$ 使 $2^mq$ 整，至少一个分子奇；
范数方程模四迫使四个分子全奇，模八再迫使 $m=1$。
对 $q=(a+bi+cj+dk)/2$、$a,b,c,d$ 全奇，$u^{-1}q$ 和 $uq$ 的分母四分子分别为

$$
\begin{gathered}
a+b+c+d,\ b-a+c-d,\ c-a+d-b,\ d-a+b-c,\\
a-b-c-d,\ a+b+d-c,\ a+c+b-d,\ a+d+c-b.
\end{gathered}
\tag{U13}
$$

每行四项模四相同，两行首项之和为 $2a\equiv2\bmod4$，故恰有一行全被四整除。
$u=(1+i+j+k)/2$ 的共轭循环纯虚基，正规化 $H_2$，且 $u^3=-1\in H_2$。
这证明覆盖及正规性；$u,u^2$ 非整，而 $u^{-1}u^2=u$ 又使三陪集互异，故

$$
G_2=H_2\sqcup H_2u\sqcup H_2u^2,\qquad G_2/H_2\cong C_3.
\tag{U14}
$$

令 $\rho_4$ 也表示 $\mathcal L\to\mathcal L/4\mathcal L$ 的约化，它在 $S$ 上与有理约化一致。在此约化环中置

$$
\mathcal B=\{1,1+2(j+k),1+2(k+i),1+2(i+j)\}.
$$

它为中心四元子群：乘法相加偶虚部的位，与任一基元的交换子都有因子四。
对 $h\in H_2$，范数方程模四要求恰有一个奇坐标。
轴向左乘将它移到标量位并变为 $1\bmod4$，其余坐标全偶；
范数方程模八允许零个或两个虚坐标等于 $2\bmod4$。故唯一分解为

$$
\rho_4(H_2)=(Q_8\bmod4)\mathcal B\cong Q_8\times\mathcal B.
\tag{U15}
$$

两因子交平凡。反向包含由实际有理点实现：轴向单位给出 $Q_8$，而
$w_0=(-1+2j-2k)/3$ 及其两个 $u$ 共轭范数为一，给出 $\mathcal B$ 的三个非单位元。
因此 $H_2/U_2$ 阶三十二。$U_d$ 构成单位元的邻域基。
对 $d\ge2$，$1+2^dz$ 的乘法给出 $U_d/U_{d+1}$ 到加法群 $\mathcal L/2\mathcal L$ 的单射，
故每层阶为二的幂，每个 $H_2/U_n$ 都是有限二群。
任意开正规子群 $V\triangleleft H_2$ 含某个 $U_n$，所以 $H_2/V$ 也是有限二群。

需要的平方生成断言是：若 $D_{\mathrm{sq}}$ 为 $H_2$ 中全部平方生成子群的闭包，则

$$
\{1,-1\}U_2\subseteq D_{\mathrm{sq}}.
\tag{U16}
$$

首先 $-1=i^2$ 属于该子群。(U7) 在偶整数参数下给出 $H_2$ 中的有理点。
其平方的标量与虚部系数分别为

$$
1-\frac{8t^2}{(1+t^2)^2},\qquad
\frac{4t(1-t^2)}{(1+t^2)^2}e.
\tag{U17}
$$

对每个 $d\ge3$，取 $t=2^{d-2}$，将该平方记为 $s_{e,d}$。
虚部系数是 $2^d$ 乘奇单位，标量修正的赋值为 $2d-1\ge d+1$，包括起点 $d=3$。故

$$
s_{e,d}\equiv1+2^de\pmod{2^{d+1}\mathcal L}.
\tag{U18}
$$

任给 $x\in U_3$，从 $g_3=1$ 开始构造这些平方的有限乘积，要求 $g_d\equiv x\bmod2^d\mathcal L$。
若已经构造 $g_d$，写 $g_d^{-1}x=1+2^dz$。范数一精确给出

$$
\operatorname{Re}z=-2^{d-1}\nu(z).
\tag{U19}
$$

所以标量位为偶。按 $z\bmod2$ 的三个虚部位，将相应 $s_{e,d}$ 右乘到 $g_d$。
交叉项被 $2^{2d}$、从而被 $2^{d+1}$ 整除，故所得 $g_{d+1}$ 匹配下一位。
全部乘积都在 $U_3$，坐标误差至多 $2^{-d}$，所以 $g_d\to x$。
在闭子群 $D_{\mathrm{sq}}$ 中取极限，得到

$$
U_3\subseteq D_{\mathrm{sq}}.
\tag{U20}
$$

深度二的位要另外给出。沿用父页 (25) 的有理提升 $w_0=(-1+2j-2k)/3$，置

$$
w_j=uw_0u^{-1}=\frac{-1-2i+2k}{3},\qquad
iw_j=\frac{2-i-2j}{3}.
$$

它们都在 $H_2$ 中。直接平方得

$$
y_i:=-(iw_j)^2=\frac{1+4i+8j}{9}
\equiv1+4i\pmod{8\mathcal L}.
\tag{U21}
$$

负号本身是平方 $i^2$，故 $y_i\in D_{\mathrm{sq}}\cap U_2$。
$u$ 正规化 $H_2$，其共轭把平方送到平方；故两个循环共轭 $y_j,y_k$ 也在该闭子群中，
余数分别为 $1+4j,1+4k$。

映射

$$
\Delta:U_2\longrightarrow\mathbb F_2^3,\qquad
\Delta(x)=\operatorname{Im}((x-1)/4)\bmod2
\tag{U22}
$$

为加法同态。乘法交叉项被十六整除，而 (U19) 在 $d=2$ 使省略的标量位为零，
故其核恰为 $U_3$。(U21) 及其两个共轭实现全部三个基位。
任意 $x\in U_2$ 都与由 $y_i,y_j,y_k$ 组成的某个有限乘积有相同位，剩余因子在 $U_3$；
由 (U20) 就有 $x\in D_{\mathrm{sq}}$。连同 $-1=i^2$，这证明 (U16)。

由此得到一个有限二群判据：

$$
V\triangleleft H_2\text{ 开},\quad -1\in V,\quad VU_2=H_2
\quad\Longrightarrow\quad V=H_2.
\tag{U23}
$$

确实，$T=H_2/V$ 为有限二群。记 $T^2$ 为其全部平方生成的子群；它的原像闭且包含 $H_2$ 的全部平方，
所以包含 $D_{\mathrm{sq}}$，由 (U16) 包含 $U_2$。
$VU_2=H_2$ 因而迫使 $T=T^2$。
非平凡有限二群总有到 $C_2$ 的满射：类方程使中心有正偶数阶；
非单位中心元的某个幂给出中心二阶子群 $C$。
对阶数归纳，若 $T/C$ 非平凡，复合其到 $C_2$ 的满射；若平凡，则 $T=C$ 自己即为 $C_2$。
每个平方在这种满射下都为一，与 $T=T^2$ 矛盾。因此 $T=1$，判据得证。

(U10) 与 (U18)–(U20) 的逼近均在完备局部域中进行。
平方生成的闭包属于 $H_2$；这里没有把有理无限乘积放进抽象有理核 $K$。

## 有理覆盖与剪切迫使拉回包含于 J {#ou-minimum-kernel-shear}

父页[有符号限制](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)的 (23)–(31)
已经给出实际有理群的精确坐标

$$
F=G/M=(E\oplus E)\rtimes_\alpha C_3,\qquad
(a,b,t)(a',b',t')=(a+\alpha^ta',b+\alpha^tb',t+t').
\tag{U24}
$$

第一个 $E$ 记录无符号轴向因子；第二个把 $1+2(j+k)$ 对应到 $e_i$，其余循环定义。
父页 (28) 的全部代表 $a_0b_0u^t$，其中
$a_0\in\{1,i,j,k\}$、$b_0\in\{1,w_0,uw_0u^{-1},u^2w_0u^{-2}\}$、$t=0,1,2$，
由互异三陪集和唯一余数分解给出四十八个互异有理类，且覆盖全部 $G$。
其 (30)–(31) 证明

$$
f([q])=D_aU^t\quad(qM=(a,b,t)),\qquad
J=\{q\in R:\rho_4(q)\in\{1,-1\}\mathcal B\},\quad
J/M=\{(0,b,0)\}.
\tag{U25}
$$

这里 $U=C(u)$，$D_{e_i}=\operatorname{diag}(1,-1,-1)$，其余循环定义。
特别地 $f(\bar G)=f(A)$，$c(G)$ 不含 $B$ 因子。
这些坐标描述 $J$；没有假设任意 $K$ 包含 $M$。

回到非中心 $K$ 及 (U9) 的 $\mathcal W$。两个符号都在 $\mathcal W$ 中。先证明

$$
\mathcal W\subseteq H_2.
\tag{U26}
$$

否则它在 $G_2/H_2=C_3$ 中的像为全群，故 $\mathcal WH_2=G_2$。
于是 $G_2/\mathcal W\cong H_2/(H_2\cap\mathcal W)$。
交 $H_2\cap\mathcal W$ 在 $H_2$ 中开且正规，所以该商是有限二群。
但 $u^3=-1\in\mathcal W$ 使 $u$ 的像阶整除三，故该像只能为一。
这会使有理 $u\in G\cap\mathcal W=K$，与 $K\cap H=\{1,-1\}$ 矛盾。

置

$$
M_2=\{1,-1\}U_2,\qquad V_2=H_2/M_2\cong E\oplus E.
\tag{U27}
$$

由 (U15)，它与 (U24) 使用同一余数坐标，$M_2$ 的精确有理拉回为 $M$。
共轭 $u$ 在 $V_2$ 上为 $(a,b)\mapsto(\alpha a,\alpha b)$；
有理标架 $h_0$ 的共轭则为

$$
(a,b)\longmapsto(a,b+a).
\tag{U28}
$$

为核对它在整个局部商上良定义，(U1) 中 $C(h_0)$ 及其逆的二进整性使共轭保持
$\mathcal L,4\mathcal L,H_2,M_2$。
其三个轴向余数依次为
$-i(1+2(j+k))$、$-j(1+2(k+i))$、$k(1+2(i+j))$，
除去标量符号后给出 $(e_i,e_i),(e_j,e_j),(e_k,e_k)$。
又有 $C(h_0)\bmod2=I$；在每个 $\mathcal B$ 生成元中，因子二消去额外偶条目，使该余数固定。
这两组生成全部 $V_2$，所以 (U28) 是全域公式。

令 $S_0$ 为 $\mathcal W$ 在 $V_2$ 中的像。它是加法子群，
正规性给出 $u$ 不变性，(U11) 给出 $h_0$ 不变性。
若其中有 $(a,b)$ 且 $a\ne0$，将它与 (U28) 的像相减，得 $(0,a)\in S_0$。
其 $\alpha$ 轨道给出第二因子的全部非零元，故 $0\oplus E\subseteq S_0$。
再减去 $(0,b)$ 得 $(a,0)$；其轨道给出 $E\oplus0$。于是

$$
S_0=V_2\quad\Longrightarrow\quad
\mathcal WM_2=H_2\quad\Longrightarrow\quad\mathcal WU_2=H_2.
\tag{U29}
$$

最后一步使用两个符号已在 $\mathcal W$ 中。(U23) 随即给出 $\mathcal W=H_2$，
迫使原生 $i\in K$，再次矛盾。因此 $S_0\subseteq0\oplus E$，即
$\mathcal W\subseteq J_2^*:=\{q\in H_2:\rho_4(q)\in\{1,-1\}\mathcal B\}$。
$\mathbb Q\cap\mathbb Z_2=\mathbb Z_{(2)}$，且其约化与奇分母约化相同，所以 $J_2^*$ 的精确有理拉回就是 (U25) 的 $J$。
用 (U9) 取有理原像，再并入已处理的中心分支，得到

$$
\{q\in G:[q]\in L\}=K\subseteq J.
\tag{U30}
$$

这覆盖每个 $L\cap A=1$ 的原核，包括比 $M$ 更小的拉回。
开性与局部不变性均由有符号定理和有理正规性推得，未作为源商的额外前提。

## 中心化子返回全部射线及其记录 {#ou-minimum-kernel-full-source}

先证明 $C_W(f(A))=1$。通过 $f|_O$，可在 $O\cong S_4$ 中计算 $C_O(A)$。
四点实现中的 $E$ 是正则平移群：三个非单位元为无不动点双换位。
将四点标为 $E$ 后，与全部平移交换的置换由零的像决定，自己也必为平移。
再与 $A$ 的三循环交换，平移量必须被 $\alpha$ 固定，故为零。中心化子因此平凡。

任取 $\ell=[h]\in L$，这里 $h$ 为任意非零有理代表，无须范数为平方。
对每个 $q\in G$，交换子 $hqh^{-1}q^{-1}$ 的范数为一；
其射影类由 $L$ 的正规性在 $L$ 中。所以它在 (U6) 的 $K$ 中，由 (U30) 在 $J$ 中。施以 $f$ 得

$$
f(\ell)f([q])f(\ell)^{-1}f([q])^{-1}=1.
\tag{U31}
$$

(U25) 给出 $f(\bar G)=f(A)$，故 $f(\ell)$ 在 $W$ 中中心化 $f(A)$，只能为一。
所以 $L\subseteq L_*$。反过来，构造 (U1)–(U2) 在 $O$ 上单射，故 $L_*\cap A=1$；
任何 $L\subseteq L_*$ 都有 $L\cap A=1$，由前面的恒等作用判据即得忠实性。
这完成 (U3) 的全部等价。

父页[堆锚定与正规核对应](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting) (1)–(5)
把任意 $\pi$ 识别为 $\mathcal P/L$，且显式恢复原三元运算。
在忠实情形，(U3) 使公式

$$
\beta(\pi(p))=f(p)
\tag{U32}
$$

良定义：两个 $\pi$ 值相同，其相对元素在 $L\subseteq\ker f$ 中。
公式保持群乘法及堆，$f$ 满射使它满射，$\pi$ 满射使它唯一，且 $\beta(o)=I$。
反过来，因子等式使每个 $\ell\in L$ 满足 $f(\ell)=\beta(o)=I$，
所以 $L\subseteq L_*$，由 (U3) 得忠实性。这证明 (U5) 两向。

在商坐标中 $\ker\beta=L_*/L$，每条纤维都是它的陪集。因此

$$
|\beta^{-1}(w)|=[L_*:L],\qquad
[\mathcal P:L]=24[L_*:L]\quad\text{当指数有限时}.
\tag{U33}
$$

$\beta$ 双射当且仅当 $L=L_*$，有限忠实商的最小值因此为二十四，取等核唯一。
取等时 $\eta(f(p))=\pi(p)$ 是 $\beta$ 的逆；它保持群与堆，$\eta(I)=o$，
$f$ 满射保证固定源映射后的唯一性。其存在反过来迁移 $W$ 上的忠实作用。
这完整保留二十四类商的锚定同构结论。

$\mathcal P$ 是可数集的商，故其无限满射目标只能可数无限，不可能不可数。
二十四条 $\beta$ 纤维等势；若一条有限则全部有限，目标也有限。
所以无限情形每条纤维也可数无限。$L=1$ 确实给出无限忠实记录：
$L\cap A=1$，而 $[1+ti]$ 随 $t\in\mathbb Q$ 互异，比较标量坐标即可恢复 $t$。
(U33) 只是有限大小的必要形式，不证明每个二十四的倍数都能实现，也未分类所有较小正规核。

最后 $c(x^{-1}y)=c(x)^{\mathsf T}c(y)$、$\ker f=c^{-1}(\{I,B\})$ 及 $B$ 中心自逆给出 (U4)。
一般忠实商的精确关系仍为 $[x]^{-1}[y]\in L$，只自动推出 (U4)。
若两关系对每对源点相同，取一端为单位元就恢复 $L=L_*$；反向立即成立。
例如父页 (22) 的 $m=(-3+4i)/5\in M\subset J$ 给出 $[m]\in L_*$，但 $[m]\ne1$。
在忠实的 $L=1$ 商中它与单位元仍不同。这说明唯一自然满射、靶群的抽象同构与精确源关系各有其含义。

## 边界与已有精确延拓 {#ou-minimum-kernel-boundaries}

(U1) 的矩阵公式对标量标架给出 $I$，对纯虚标架只需令标量部为零。
任何其他零坐标只令相应项消失；非零代表的正定范数保持分母非零。
逆标架给出转置，格及其逆像的相等由父页 (13) 同时证明。
无论显示范数含多少个因子二，都先形成并约分有理条目，再对其奇分母模四约化，不求偶范数的模四逆。
任意非零有理重标度，包括负数，使矩阵分子与分母同乘标量平方，所以全部映射不变；零因无逆而排除。
射线有有理范数一代表当且仅当其范数为非零有理平方：正向用 $h=\lambda q$ 的范数，逆向除以有理平方根。
范数二的八面体代表、范数三的剪切标架因此是真正额外的类，由 (U31) 的任意 $h$ 覆盖。

父页[第三个拉回与非延拓](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions) (22)–(35)
完整证明 $N/M=\{(a,0,0)\}$、$N'/M=\{(a,a,0)\}$、$J/M=\{(0,b,0)\}$，
其两两交为 $M$、任两者乘积为 $R$，并给出所有有理提升。
$J$ 不是第三种标架类型，也不是标架页的生成并 $J=R$。
固定 $N,N'$ 因被 $h_0$ 交换，不能精确延拓到任何有限或无限的全域堆商。
精确 $R$ 延拓的最小值是六，模二坐标置换映射达到此值，但杀去原生轴向 $E$，不忠实。

[精确 M 延拓证明](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-exact-m) (36)–(42)
从 $Z(F)=1$ 与实际有理共轭像得到 $Q_M$ 的一百九十二个状态和精确拉回 $M$。
任意精确 $M$ 源核 $L$ 的交换子满足 $[L,\bar G]\subseteq\bar M$，故 $L\subseteq K_M$；
由此有唯一自然满射 $\mathcal P/L\to Q_M$，覆盖有限和无限目标。
有限大小为 $192[K_M:L]$，取等当且仅当 $L=K_M$。
同一证明给出 $K_M\subset L_*$，$Q_M\to W$ 的纤维为八，在其 $G/M$ 像上为四，精确核为 $J/M$。
这些指定拉回结果独立于任意忠实核的 (U3)，其完整证明仍在父页。

各个阶数属于各自对象：有符号 $H$ 为二十四，$A$ 为十二，$O$ 为二十四，
矩阵像 $c(\mathcal P)$ 为四十八，有符号 $G/M$ 为四十八，原生变换群为一百四十四，精确 $M$ 延拓为一百九十二。
忠实性在全部输入上区分变换，不能从一个输出解码六十四地址；字母立方等于空变换，故不保留自由词历史。
数值读数也不下降：上述 $m$ 与 $1$ 同类，但平方重叠为 $9/25$；两个标量符号同类，而有符号读数对 $1$ 分别为一与零。
完整十二参考计数的是数值设置，不是状态类。

[父页边界](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries)与
[标架页的比较及缝合条件](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
保留固定坐标高度、真值与候选共同受界、整数守卫、地址、原始钟、制备及采集各自的条件。
本证明的奇素数逐位提升、(U10)–(U11) 的二进稠密逼近和 (U18)–(U20) 的同余逼近，各在所指完备局部域中；
只有明确闭的局部子群接收极限，返回有理 $K$ 使用精确等式 (U9)。
D.7 的缝合则在完备实单位旋子球中，要求完整有序区间读数、零区间单位元、双不变弦距、符号控制及所有子区间上的
$d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\beta$、$\beta>1$。
其误差界 $2^\beta\zeta(\beta)Lh\delta^{\beta-1}\to0$ 不使有限算术标签穿过极限，所得实状态未必有理。
RH 与 Dirichlet GRH 保持书中已证算术输入的原定范围，本代数不使用它们。
物理统一、场与耦合、钟标定及采集仍须各自的桥梁；这里确立的是原生作用与源关系的代数结论。

## 数学来源与证明分工 {#ou-minimum-kernel-sources}

Segev, Yoav, and Gary M. Seitz. 2002. “Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups.”
*Pacific Journal of Mathematics* **202**(1): 125–225。
[10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)。
所用原始陈述为[出版社文本](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)第 125 页的 MP 陈述及第 126 页定理 2；
[有符号局部桥](#ou-minimum-kernel-signed-local)逐项核对其数域、中心除代数、单连通有符号群、各向异性位与非中心核条件。
该来源支持 (U9)；平方生成、两种局部不变性、剪切、交换子返回和 (U3) 的最大性由本页证明。

[父页](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients) (1)–(20)
完整证明堆范畴、原字典、$A,O$ 及全有理模四构造，供本页 (U1)–(U2) 使用；
(22)–(35) 完整证明 (U24)–(U25) 所需的有理坐标与覆盖、精确拉回和非延拓；
(36)–(42) 及其纤维推导是独立的精确 $M$ 证明。
本页从任意 $L\cap A=1$ 出发，不使用父页 (20a) 的最大性作为前提；
(U9)、(U11)、(U16)–(U30) 及 (U31) 证明其必要包含，随后证明堆因子、纤维、取等及精确源关系。
