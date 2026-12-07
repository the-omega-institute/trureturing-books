# 有理四元数最小忠实堆商的核唯一性 {#ou-rational-minimum-kernel-uniqueness}

`ARGUED` 二十四个状态足以保留原生字典的全部词变换，但达到这个下界时，原来的哪些射线必须被认作相等？答案唯一：在完整有理射影 Hamilton 群上，每个二十四指数、原生作用忠实的正规核，都等于共轭模四映射除去中心对合后所得的 $L_*$。因此最小商固定了源上的相等关系，而不只是靶群的同构类型。

困难在于任意候选核一开始没有余数坐标。本页先将它拉回有符号范数一群，用 Segev–Seitz 的正规子群定理及二进局部论证强制包含 $M$；此后才进入四十八类坐标，以一个有理标架剪切确定精确拉回 $J$。最后用八面体群的中心化子确定全部有理射线。以下是手工书面证明；完整依赖由本页和精确链接的父页证明给出，不增加 Lean 内核验证。

## 精确陈述与构造的有理实现 {#ou-minimum-kernel-statement}

沿用[载体与字典](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting)的

$$
D=(-1,-1)_{\mathbb Q},\qquad
\mathcal P=D^\times/\mathbb Q^\times,\qquad
G=\{q\in D:\nu(q)=1\},\qquad [x,y,z]=xy^{-1}z.
$$

这里 $k=ij$、$\nu(a+bi+cj+dk)=a^2+b^2+c^2+d^2$，$\bar G$ 为 $G$ 在 $\mathcal P$ 中的正规像。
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

要证明的精确陈述为：对**每个** $L\triangleleft\mathcal P$，

$$
\bigl([\mathcal P:L]=24\ \text{且原来的 }A_4\times A_4\text{ 作用忠实}\bigr)
\quad\Longleftrightarrow\quad L=L_*.
\tag{U3}
$$

于是任意非零有理代表 $x,y$ 在每个这样的商中满足

$$
\begin{aligned}
x\sim y
&\Longleftrightarrow f([x])=f([y])\\
&\Longleftrightarrow c(x)^{\mathsf T}c(y)\in\{I,B\}\\
&\Longleftrightarrow c(y)=c(x)\ \text{或}\ c(y)=Bc(x).
\end{aligned}
\tag{U4}
$$

对任意二十四元堆上的满射堆映射 $\pi:\mathcal P\twoheadrightarrow Y$，以 $o=\pi(1)$ 锚定，
原生作用忠实当且仅当存在唯一群同构（同时为堆同构）

$$
\eta:W\longrightarrow Y_o,\qquad \pi=\eta\circ f,\qquad \eta(I)=o.
\tag{U5}
$$

唯一性是固定源映射后的唯一性。下面先证明 (U3) 的必要性，再证明全部等价与逆向。

## 从任意最小核到有符号拉回 {#ou-minimum-kernel-arbitrary}

固定任意满足 (U3) 左侧的 $L$。
[二十四类下界证明](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum)的 (21) 之前，
用纯左原生词推出 $A\cap L=1$，再由 $O$ 的平凡中心推出 $O\cap L=1$。
指数二十四迫使实际包含 $O\to\mathcal P/L$ 为同构。取其逆得到

$$
r:\mathcal P\twoheadrightarrow O,\qquad r|_O=\mathrm{id},\qquad \ker r=L.
\tag{U6}
$$

记

$$
\varphi:G\longrightarrow O,\quad \varphi(q)=r([q]),\qquad K=\ker\varphi.
\tag{U7}
$$

$K\triangleleft G$，包含 $1,-1$，指数至多二十四；
$L\triangleleft\mathcal P$ 还给出对每个非零有理 $h$ 的 $\Phi_h(K)=K$。
群 $G$ 无限，例如 $C_i(t)=(1-t^2+2ti)/(1+t^2)$ 随 $t\in\mathbb Q$ 给出互异圆点，
其参数由虚部除以一加实部恢复。与 $i,j$ 交换说明 $Z(G)=\{1,-1\}$。
若有限指数的 $K$ 中心，则 $G$ 有限，矛盾。因此 $K$ 非中心。
$\varphi(G)$ 包含 $A$，因为 $r$ 固定 $H$ 的射影像，故此时只知该像为 $A$ 或 $O$。
这里没有预设 $r$ 经 $c$ 或 $\theta$ 因子化，也没有预设 $M\subset K$ 或 $K=J$。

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
固定另一个变量，逐次令 $z_{n+1}=z_n+p^na_n$，按单位导数及当前误差除以 $p^n$ 选 $a_n$，
便在模 $p^{n+1}$ 下解方程。修正序列在 $\mathbb Z_p$ 中收敛，给出精确解。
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

将定理用于 (U7) 的非中心正规 $K$，得到

$$
G_2=\{q\in D_2:\nu(q)=1\},\qquad
K=G\cap\mathcal W,\qquad \mathcal W\triangleleft G_2\text{ 开}.
\tag{U9}
$$

开子群也是闭的，因为其补集为开陪集的并。
还需证明 $G$ 在 $G_2$ 稠密。对 $q=a+v\in G_2$、$q\ne-1$，
纯范数的各向异性说明 $a=-1$ 必有 $v=0$，故可置 $t=v/(1+a)$。范数恒等式给出

$$
q=\frac{1-\nu(t)+2t}{1+\nu(t)},\qquad 1+\nu(t)=\frac2{1+a}\ne0.
\tag{U10}
$$

截断二进展开（包括有限的负次部分）证明有理数在 $\mathbb Q_2$ 中稠密。
逐坐标用有理数逼近 $t$；分母在其邻域内不为零，(U10) 的有理点遂趋于 $q$。
四平方恒等式保证这些点属于 $G$。遗漏的 $-1$ 本来就是有理点，稠密性得证。

每个开 $\mathcal W$ 陪集都遇到 $G$，所以包含映射诱导

$$
G/K\xrightarrow{\sim}G_2/\mathcal W.
\tag{U11}
$$

单射用 (U9) 的精确原像，满射用稠密性和开性；故右侧也有限。
将其逆与 $\varphi$ 的诱导映射复合，就把 $\varphi$ 延为连续同态
$\varphi_2:G_2\to O$，核为 $\mathcal W$，像恰为 $\varphi(G)$。
连续性来自开核，唯一性来自稠密性和有限离散靶群。
这是对任意 $L$ 的有符号限制推导出的桥，并未假设原射影商连续。

## 强制包含整个 M {#ou-minimum-kernel-force-m}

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
因此 $H_2/U_2$ 阶三十二。对 $d\ge2$，$1+2^dz$ 的乘法给出
$U_d/U_{d+1}$ 到 $\mathcal L/2\mathcal L$ 的加法单射，故每层的阶为二的幂。
从而每个 $H_2/U_n$ 都是有限二群。开性给出某个 $n\ge2$ 的 $U_n\subset\mathcal W$，
所以 $T_2:=\varphi_2(H_2)$ 是二群。

置 $Q=\varphi_2(G_2)=\varphi(G)$，它包含 $A$，所以为 $A$ 或 $O$。
由 (U14)，$T_2\triangleleft Q$ 且 $Q/T_2$ 为阶整除三的循环群。
若 $Q=O\cong S_4$，每个换位到三阶群都映为一，而换位生成 $S_4$，
故这个循环商只能平凡。那就有 $Q=T_2$ 为二群，与 $A\subset Q$ 矛盾。
所以 $Q=A$。$T_2$ 到 $A/E=C_3$ 的像也平凡，故 $T_2\subset E$；
又含两个独立轴向像 $[i],[j]$，所以

$$
\varphi(G)=A,\qquad \varphi_2(H_2)=E\cong C_2^2.
\tag{U16}
$$

父页[有符号坐标证明](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)的 (22) 定义
$R=G\cap S=G\cap H_2$ 和 $M=\{q\in R:\rho_4(q)=\pm1\}$。
(U14) 说明 $R\triangleleft G$；(U1) 保持 $S,4S$ 和标量余数，连同逆标架说明
$\Phi_h(M)=M$ 对全部非零有理 $h$ 成立，特别有 $M\triangleleft G$。
由 (U16)，$\varphi(R)=E$，所以每个 $R$ 元素的平方都在 $K$ 中。

用这些**有理平方**强制局部包含。对 $e=i,j,k$，置
$C_e(t)=(1-t^2+2te)/(1+t^2)$。
当 $d\ge3$、$t=2^{d-2}$ 时，$C_e(t)\in R$，且

$$
C_e(2^{d-2})^2\in K,\qquad
C_e(2^{d-2})^2\equiv1+2^de\pmod{2^{d+1}\mathcal L}.
\tag{U17}
$$

其虚系数为 $4t(1-t^2)/(1+t^2)^2$，是 $2^d$ 乘奇单位；
标量系数为 $1-8t^2/(1+t^2)^2$，与一之差的赋值为 $2d-1\ge d+1$，包括起点 $d=3$。
固定 $x\in U_3$，从 $g_3=1$ 开始。
若 $g_d\in K\cap U_3$ 且 $g_d\equiv x\bmod2^d\mathcal L$，写 $g_d^{-1}x=1+2^dz$。
范数一给出

$$
\operatorname{Re}z=-2^{d-1}\nu(z),
\tag{U18}
$$

所以标量坐标为偶。按 $z\bmod2$ 的三个虚部位，将相应 (U17) 平方右乘到 $g_d$。
交叉项有因子 $2^{2d}$，被 $2^{d+1}$ 整除，所得有理有限乘积 $g_{d+1}\in K\cap U_3$
与 $x$ 模 $2^{d+1}\mathcal L$ 相同。坐标误差至多 $2^{-(d+1)}$，故 $g_d\to x$。
因为 $K\subset\mathcal W$ 且 $\mathcal W$ 闭，得到

$$
U_3\subset\mathcal W.
\tag{U19}
$$

这里取闭包的是局部开子群 $\mathcal W$，没有把抽象有理 $K$ 当作闭群。

还需处理下一位。映射

$$
\Delta:U_2\to\mathbb F_2^3,\qquad
\Delta(x)=\operatorname{Im}((x-1)/4)\bmod2
\tag{U20}
$$

为加法同态。(U18) 在 $d=2$ 说明该标量位为偶，故核恰为 $U_3$。
$C_e(2)=(-3+4e)/5\equiv1+4e\bmod8\mathcal L$ 实现三个基位，所以满射。
共轭 $u$ 循环三位。有理平方

$$
w_0^2=(-7-4j+4k)/9\in K\cap U_2
$$

的位为 $(0,1,1)$，其两个 $u$ 共轭给出其余偶和位。
它们与 $U_3$ 生成 $\Delta$ 下整个偶和子空间
$V_0=\{z\in\mathbb F_2^3:z_1+z_2+z_3=0\}$ 的原像，故该原像在 $\mathcal W$ 中。
任意 $x\in U_2$ 的交换子 $uxu^{-1}x^{-1}$ 的位为 $\Delta(x)$ 的循环移位减去自身，必在 $V_0$，所以

$$
uxu^{-1}x^{-1}\in\mathcal W\qquad(x\in U_2).
\tag{U21}
$$

若 $x\in G\cap U_2$，则它在 $R$ 中，$\varphi(x)\in E$；上式的交换子有理，
属于 $G\cap\mathcal W=K$，故 $\varphi(x)$ 与 $\varphi(u)=[u]$ 交换。
三循环不固定 $E$ 的任何非单位元，所以 $\varphi(x)=1$。
每个 $M$ 元素都是这样的 $x$ 乘一个标量符号，而两个符号都在 $K$，因此

$$
M\subset K.
\tag{U22}
$$

这对 (U7) 的每个任意候选核成立，余数因子化到此才得到。

## 有理覆盖与剪切强制精确 J {#ou-minimum-kernel-shear}

父页[有符号限制](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)的 (23)–(31)
证明整个有理群的坐标

$$
F=G/M=(E\oplus E)\rtimes_\alpha C_3,\qquad |F|=48,
\tag{U23}
$$

以及乘法 $(a,b,t)(a',b',t')=(a+\alpha^ta',b+\alpha^tb',t+t')$。
第一个 $E$ 记录无符号轴向因子；第二个将 $1+2(j+k)$ 对应到 $e_i$，其余循环对应，
$\alpha$ 循环三个非零元。其完整覆盖证明使用 (U13) 的有理版本给出
$G=R\sqcup Ru\sqcup Ru^2$，再用 (U15) 的有理版本及 $w_0$ 的三个提升得到全部代表

$$
a_0b_0u^t,\quad a_0\in\{1,i,j,k\},\quad
b_0\in\{1,w_0,uw_0u^{-1},u^2w_0u^{-2}\},\quad t\in\{0,1,2\}.
\tag{U24}
$$

三陪集互异，余数分解唯一，再只除去两个标量符号，故这些代表互异且覆盖全部有理 $G$，包括半整元。
原生 $H$ 的像为 $\{(a,0,t)\}\cong A$，由 $\varphi$ 恒等映到 $A$。
$\mathcal B$ 在约化环中的中心性说明其共轭模四恒等，因此父页 (30)–(31) 给出

$$
f([q])=D_aU^t\quad(qM=(a,b,t)),\qquad
J/M=\{(0,b,0)\},\qquad U=C(u).
\tag{U25}
$$

这里 $D_{e_i}=\operatorname{diag}(1,-1,-1)$，其余循环定义。
尤其 $c(G)$ 无 $B$ 因子。$J$ 为构造 (U2) 的精确有符号拉回。

由 (U16)，$\varphi$ 诱导 $G/R\to A/E$ 的满射，两个群阶都为三，所以它为同构，$K\subset R$。
由 (U22)、$|G/M|=48$ 及 $|\varphi(G)|=12$，

$$
S_0:=K/M\subset E\oplus E,\qquad |S_0|=4.
\tag{U26}
$$

其与第一个 $E$ 的交平凡，因为该因子原生且被 $\varphi$ 单射固定。
所以向第二个 $E$ 的投影为双射，存在加法映射 $T:E\to E$ 使

$$
S_0=\{(Tb,b):b\in E\},\qquad T\alpha=\alpha T.
\tag{U27}
$$

后一等式来自 $u$ 对 $K$ 的不变性以及对两坐标同为 $\alpha$ 的作用。
另一个已由 (U7) 保证的不变性来自有理 $h_0=1+i+j$。
它在 $R/M$ 上的精确作用为

$$
(a,b)\longmapsto(a,b+a).
\tag{U28}
$$

逐生成元核对如下。$C(h_0)$ 的三列模四分别给出
$-i(1+2(j+k))$、$-j(1+2(k+i))$、$k(1+2(i+j))$，
无符号坐标分别为 $(e_i,e_i),(e_j,e_j),(e_k,e_k)$。
而 $C(h_0)\bmod2=I$，在 $1+2(j+k)$ 及其循环版本中，因子二消去额外偶条目，余数保持。
这些元生成 (U24) 已覆盖的整个 $R/M$，故 (U28) 为全域公式。

将 (U28) 用于 (U27)，$K$ 的不变性给出 $(Tb,b+Tb)\in S_0$。
该第二坐标上唯一的第一坐标为 $T(b+Tb)$，所以

$$
T(b+Tb)=Tb,\qquad T^2b=0\quad(b\in E).
\tag{U29}
$$

与 $\alpha$ 交换的加法映射若有非零核元，因 $\alpha$ 传递置换三个非零元，核就是全 $E$，映射为零。
故非零的 $T$ 必单射、从而可逆，与 $T^2=0$ 矛盾。因此 $T=0$。
(U25)–(U27) 以及两核都含 $M$ 遂给出

$$
K=J.
\tag{U30}
$$

这一步没有预选靶群上的抽象同构来替代源核；它由任意 $L$ 的全域不变性强制得出。

## 中心化子确定全部射线与相等关系 {#ou-minimum-kernel-full-source}

先证明 $C_O(A)=1$。在 $O\cong S_4$ 的四点实现中，$E\triangleleft A$ 的三个非单位元均为无不动点的双换位，故作用正则；将四点标为 $E$ 后，它就是平移群。
与所有平移交换的置换由零的像决定，必也是平移。
再与 $A$ 的三循环交换，平移量必须被该循环固定，故为零。中心化子确实平凡。

令 $\iota=f|_O:O\to W$，$r_*:=\iota^{-1}\circ f$。
它同样固定 $O$。(U24)–(U30) 说明 $r,r_*$ 在 $\bar G$ 上相同：
每个 $(a,b,t)$ 去掉已在共同核中的 $(0,b,0)$ 后，像就是原生 $(a,0,t)$ 的像，而两映射都固定该原生类。
对任意 $p\in\mathcal P$、$g\in\bar G$，由 $\bar G$ 正规以及这项相同，有

$$
\begin{aligned}
r(p)r(g)r(p)^{-1}
&=r(pgp^{-1})=r_*(pgp^{-1})\\
&=r_*(p)r(g)r_*(p)^{-1}.
\end{aligned}
\tag{U31}
$$

$\bar G$ 的公共像为全部 $A$，所以 $r_*(p)^{-1}r(p)\in C_O(A)=1$。
因此两映射在整个 $\mathcal P$ 上相同，包括所有非平方范数类；取核得 $L=L_*$。
反过来，[父页 (19)–(20)](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-minimum)
已证明 $L_*$ 指数二十四，并且作用在不变 $A\subset W$ 上已忠实，故 (U3) 两向都成立。

由 $C(x^{-1}y)=C(x)^{\mathsf T}C(y)$，(U2) 给出 (U4) 的前两个等价；
$B$ 中心且自逆给出最后一个等价。
[堆锚定与正规核对应](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-setting)的 (1)–(5)
将 (U5) 的 $\pi$ 化为到 $Y_o$ 的满射群同态。
其中原堆运算确实由锚定乘法恢复，因为

$$
\begin{aligned}
a\cdot b^{-1}\cdot c
&=[a,o,[[o,b,o],o,c]]\\
&=[a,o,[o,b,c]]\\
&=[[a,o,o],b,c]=[a,b,c].
\end{aligned}
$$

若作用忠实，(U3) 确定其核为 $L_*$，于是
$\eta(f(p))=\pi(p)$ 良定义、双射、保持乘法和堆，并将 $I$ 送到 $o$。
$f$ 满射使它唯一。反过来，这样的同构交织原生左右作用，将 $W$ 上的忠实作用迁到 $Y$。
所以 (U5) 的存在、唯一与逆向全部成立。

## 边界、已有精确延拓与开放问题 {#ou-minimum-kernel-boundaries}

(U1) 的完整矩阵证明包括标量标架、纯虚标架、零坐标、逆标架及显示范数为偶数的情形。
约化总在形成有理条目并约分后进行，不在模四下求偶范数的逆。
任意非零有理重标度，包括负数，使矩阵分子与分母同时乘标量平方，故 (U2)–(U5) 均不变。
零因无逆而排除。射线有有理范数一代表当且仅当其范数是有理非零平方：
平方范数时除以其有理平方根，反向则由 $h=\lambda q$、$\nu(q)=1$ 得 $\nu(h)=\lambda^2$。
范数二的八面体代表与范数三的剪切标架因此是真正额外的射影类，(U31) 已明确覆盖它们及其余全部类。

父页[第三个拉回与非延拓](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-restrictions)的 (29)–(35)
保持原有精确核 $N/M=\{(a,0,0)\}$、$N'/M=\{(a,a,0)\}$、$J/M=\{(0,b,0)\}$。
三者两两交为零、任两者生成 $R/M$；$J$ 仍不是第三种标架类型，也不是标架页的生成并 $J=R$。
固定 $N,N'$ 不向任何有限或无限全域堆商精确延拓；精确 $R$ 延拓最少六类，丢失原生忠实性。
[精确 M 延拓证明](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-exact-m)的 (36)–(42)
仍给出遍及有限或无限目标的最粗者 $Q_M$，阶一百九十二，有限取等当且仅当核为 $K_M$。
其到 $W$ 的自然粗化纤维为八，在 $G/M$ 像上为四。这些指定拉回的结论独立于 (U22) 对任意核的强制包含。

有符号 $H$ 的二十四、射影 $A$ 的十二、$O$ 的二十四、矩阵像的四十八、$G/M$ 的四十八、
原生变换群的一百四十四与精确 $M$ 延拓的一百九十二，始终是各自载体上的阶数。
忠实性区分全部输入上的变换，不把一个输出变成六十四地址解码器；字母立方等于空变换，故也不保留自由词历史。
数值射影重叠与有符号比较仍不下降：$m=(-3+4i)/5\in M\subset J$ 与 $1$ 同类，
但对 $1$ 的平方重叠为 $9/25$；两个标量符号也同类，而其有符号读数分别为一与零。
完整十二参考是数值设置数，不是状态类数。

[父页边界](appendix-a-rational-projective-heap-quotients.md#ou-projective-heap-boundaries)及
[标架页的比较与缝合条件](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
保留有限坐标高度、真值与候选的共同界、整数守卫、地址、原始钟、准备及采集的各自条件。
(U8)–(U21) 的极限在相应完备 $p$ 进域中，服务于抽象核证明；
D.7 的缝合极限则在完备实单位旋子球中，要求完整有序区间读数、零区间单位元、双不变弦距、符号控制，
以及所有子区间上的 $d(A_{s,u},A_{t,u}A_{s,t})\le L(u-s)^\beta$、$\beta>1$。
其误差界 $2^\beta\zeta(\beta)Lh\delta^{\beta-1}\to0$ 不使有限算术标签穿过该极限，所得实状态未必有理。

仍开放的问题是全部有限或无限原生忠实商中是否有最大源核。
二十四指数的唯一性不保证其他忠实核与 $L_*$ 可比较，因而不证明这种最大性。
RH 与 Dirichlet GRH 保持书中已证算术输入的原定范围；本代数不使用它们，也不产生新的算术—物理桥。
原生忠实性与堆复合没有推出数值比较法则、特征秩极小性、场方程、耦合、钟标定或物理统一。

## 数学来源与证明分工 {#ou-minimum-kernel-sources}

Segev, Yoav, and Gary M. Seitz. 2002. “Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups.”
*Pacific Journal of Mathematics* **202**(1): 125–225。
[10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)。
所用原始陈述为[出版社文本](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)第 125–126 页的 MP 陈述及定理 2；
其适用条件与精确结论在[有符号局部桥](#ou-minimum-kernel-signed-local)逐项核对。
该来源支持 (U9)，不单独证明 (U3) 的新分类。

[父页](appendix-a-rational-projective-heap-quotients.md#ou-rational-projective-heap-quotients)的 (1)–(21)
完整证明堆范畴、字典、$A,O$、全有理模四构造及最小下界；
(22)–(35) 完整证明有理坐标、精确拉回与非延拓；(36)–(42) 完整证明精确 $M$ 的最粗性及其取等条件。
本页 (U6)–(U31) 给出任意核的有符号局部约化、全体 $M$ 包含、剪切与全射影中心化子步骤，
随后证明源关系及锚定同构的全部等价。这些书内论证共同支撑 (U3)–(U5)。
