# 有理四元数射线的最粗原生忠实堆商 {#ou-rational-projective-heap-quotients}

`ARGUED` 把状态从有理范数一四元数扩大到全部非零有理四元数射线后，哪些堆同余仍能保留原生字典的全部词变换？存在一个最大的容许堆源关系：共轭矩阵模四为 $I$ 或显式中心对合 $B$ 的射线构成核 $L_*$。任意抽象正规核给出忠实原生作用，当且仅当它包含于 $L_*$。因此每个有限或无限的忠实堆记录都唯一满射到同一个二十四状态商 $W\cong S_4$，并与源映射交换；最少二十四类及达到下界的源核唯一性随之成立。若另要求在原有符号状态上精确保留全部标架的联合关系 $M$，则最粗精确延拓有 **192** 个状态。两个任务保留的信息不同。

[有理观测标架](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record)已经给出有符号范数一群上的十二类与四十八类记录。本页在 D.6、D.7 使用的完整射影载体上构造最粗忠实商，写出其泛性质，并证明各个精确拉回及一百九十二类延拓。[最大核的完整证明](appendix-a-rational-minimum-kernel-uniqueness.md#ou-rational-minimum-kernel-uniqueness)处理任意源核：有符号正规子群定理、二进平方生成和有理标架剪切控制其拉回，交换子与中心化子再将结论推广到全部射线。证据均为书面代数证明，不新增 Lean 内核验证。

## 载体、字典与堆商范畴 {#ou-projective-heap-setting}

取有理 Hamilton 代数

$$
D=(-1,-1)_{\mathbb Q}
=\mathbb Q\langle i,j\rangle/(i^2=j^2=-1,\ ij=-ji),\qquad k=ij.
$$

对 $q=a+bi+cj+dk$，记

$$
\bar q=a-bi-cj-dk,\qquad \nu(q)=q\bar q=a^2+b^2+c^2+d^2.
$$

乘法给出 $\overline{qr}=\bar r\bar q$ 与 $\nu(qr)=\nu(q)\nu(r)$。
有理数上的正定性说明非零 $q$ 的逆为 $\bar q/\nu(q)$。定义

$$
\mathcal P=D^\times/\mathbb Q^\times,\qquad
G=\{q\in D:\nu(q)=1\},\qquad [x,y,z]=xy^{-1}z.
\tag{1}
$$

标量在中心，故 $\mathcal P$ 是群。将三个代表分别换成
$\lambda x,\mu y,\eta z$，其中标量都为非零有理数，只把输出乘以
$\lambda\mu^{-1}\eta$，射线不变。群的消去律与结合律给出堆恒等式
$[x,x,z]=z$、$[x,z,z]=x$、$[[x,y,z],u,v]=[x,y,[z,u,v]]$。
$G$ 的像 $\bar G\subset\mathcal P$ 正规，因为共轭保持范数；
$G\to\bar G$ 的核恰为 $\{1,-1\}$。
对 $h\in D^\times$，记 $\Phi_h(q)=hqh^{-1}$，它只依赖射影类 $[h]$。

原生因子与双侧变换保持为

$$
u_\sigma=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\qquad
H_{\sigma,\tau}(x)=u_\sigma x u_\tau^{-1},
\qquad \sigma,\tau\in\{1,-1\}^3.
\tag{2}
$$

六素数约定中，依次被 $2,3,5$ 整除给出左侧正号，
依次被 $7,11,13$ 整除给出右侧正号。右因子使用逆元。

容许的记录是从 $\mathcal P$ 到任意非空堆 $Y$ 的满射堆映射 $\pi$，并带有 (2) 的下降作用；目标可以有限或无限。
给目标选原点 $o=\pi(1)$，定义 $a\cdot b=[a,o,b]$、$a^{-1}=[o,a,o]$。
三元结合律给出结合律与单位元，逆元恒等式为
$[a,o,[o,a,o]]=[a,a,o]=o$ 和 $[[o,a,o],o,a]=[o,a,a]=o$。
原运算也确实恢复，因为

$$
\begin{aligned}
a\cdot b^{-1}\cdot c
&=[a,o,[[o,b,o],o,c]]\\
&=[a,o,[o,b,c]]\\
&=[[a,o,o],b,c]=[a,b,c].
\end{aligned}
$$

堆映射保持 $[x,1,y]=xy$，故在此原点下是群同态。

等价地，群上的堆同余恰是正规子群的陪集关系。
其单位元类 $L$ 由 $[a,1,b]$ 与 $[1,a,1]$ 对乘法和求逆封闭。
左右乘法保持关系，所以 $a\sim1$ 推出 $gag^{-1}\sim1$，即 $L$ 正规。
而且

$$
x\sim y\quad\Longleftrightarrow\quad x^{-1}y\in L.
\tag{3}
$$

必要性用 $[1,x,y]$，充分性用 $[x,1,\cdot]$。
反过来，正规子群的群商给出堆同余。
因此每个容许商都在目标堆同构意义下写成 $\mathcal P/L$。

对 $L\triangleleft\mathcal P$，双侧映射 $T_{p,q}(x)=pxq^{-1}$
下降为保持堆的双射，保持性由相邻因子的消去给出。其恒等作用判据恰为

$$
T_{p,q}=\mathrm{id}_{\mathcal P/L}
\quad\Longleftrightarrow\quad
pL=qL\ \text{且}\ qL\in Z(\mathcal P/L).
\tag{4}
$$

在 $1L$ 处求值得第一个等式，其余恒等式要求公共陪集与每个陪集交换。
若子群 $A$ 的全部纯左、纯右平移都是原生词，则 $A\times A$ 作用忠实当且仅当

$$
A\cap L=1,\qquad \overline A\cap Z(\mathcal P/L)=1,
\tag{5}
$$

其中 $\overline A$ 表示它在目标的像。
必要性分别用纯左平移与对角共轭，充分性由 (4) 得到。
下文全部泛性质都在这个堆商范畴中陈述。

## 实际原生群与有理八面体子群 {#ou-projective-heap-native-group}

置

$$
u=u_{+++},\quad v=u_{++-},\quad
Q_8=\{\pm1,\pm i,\pm j,\pm k\},\quad
H=Q_8\sqcup Q_8u\sqcup Q_8u^2.
\tag{6}
$$

Hamilton 乘法给出

$$
u^3=v^3=-1,\quad uv=j,\quad vu=i,\quad
uiu^{-1}=j,\quad uju^{-1}=k,\quad uku^{-1}=i.
\tag{7}
$$

因此 (6) 是二十四元群，三个陪集互异。
它包含八个轴向单位与十六个半单位 $(\pm1\pm i\pm j\pm k)/2$，包括全部八个卦旋子。
每个卦旋子的纯虚分子平方为 $-3$，故 $u_\sigma^2=u_\sigma-1$、$u_\sigma^3=-1$。
于是每个双侧字母的立方为恒等，逆为其平方。

(2) 中的因子对生成 $H\times H$。
取右因子相同的两对相除，得到 $(ll'^{-1},1)$；卦旋子的逆仍是卦旋子。
选择 $(l,l')=(v,u^{-1}),(u,v^{-1}),(u,u^{-1})$，依次得到纯左因子 $i,j,u^2$。
前两者生成 $Q_8$，而 $u^4=-u$，所以也得到 $u$，从而得到全部 $H$。
固定左因子则同样得到全部纯右因子。
在变换群中，字母逆都是其正平方，故所有生成变换都由有限正原生词实现。

记 $A=\bar H=H/\{\pm1\}\subset\mathcal P$。
共轭将它识别为十二个底层轴置换为循环置换的正带符号坐标置换：
四个偶对角变号及其与 $u$ 所给轴循环的乘积。
它在立方体四条无向体对角线上的作用给出 $A\cong A_4$。

若 $(l,r)\in H\times H$ 在每条有理射线上恒等，
在 $[1]$ 处有 $l=\lambda r$，单位范数迫使 $\lambda=\pm1$。
于是 $r$ 的共轭固定每条有理射线。
将其用于 $1+i,1+j$，由标量部保持可知相应射影倍率均为 $1$，
所以 $r$ 与 $i,j$ 交换。先与 $i$ 交换消去 $j,k$ 坐标，再与 $j$ 交换消去 $i$ 坐标，
得到 $r=\pm1$。反之，左右独立中心符号都恒等作用。
实际射影词群因而为

$$
\mathcal A=A\times A\cong A_4\times A_4,\qquad |\mathcal A|=12^2=144.
\tag{8}
$$

词按时间从第 $1$ 个字母执行到第 $m$ 个字母时，约定为

$$
L_W=u_{\sigma_m}\cdots u_{\sigma_1},\qquad
R_W=u_{\tau_m}\cdots u_{\tau_1},\qquad H_W(x)=L_WxR_W^{-1}.
\tag{9}
$$

空词的两个因子都是 $1$。变换相等恰好等价于

$$
L_{W'}=\epsilon L_W,\qquad R_{W'}=\delta R_W,
\qquad \epsilon,\delta\in\{\pm1\}\ \text{彼此独立}.
\tag{10}
$$

八个卦旋子在 $A$ 中互异：若只差符号，共同标量部 $1/2$ 迫使它们相同。
所以六十四个字母是六十四个不同变换。

令 $W_{\mathrm{rot}}$ 为三阶实带符号置换矩阵中行列式为一的群。
每个轴置换规定三个符号的乘积，留下四种选择，故其阶为 $3!\,2^2=24$。
取

$$
s=[1+i]\in\mathcal P,\qquad O=\langle A,s\rangle.
$$

$1+i$ 的共轭固定 $i$，把 $j$ 送到 $k$、$k$ 送到 $-j$。
其底层置换为奇置换，故与 $A$ 一起生成全部 $W_{\mathrm{rot}}$。
纯虚空间上的共轭在 $\mathcal P$ 上单射，因为核与 $i,j$ 交换，只能为标量。因此

$$
O\cong W_{\mathrm{rot}},\quad |O|=24,\quad A\triangleleft O,\quad [O:A]=2.
\tag{11}
$$

它对 $(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)$ 所在四条直线的作用给出 $O\cong S_4$。
确实，固定四条直线的矩阵将各向量送到自身的某个符号；
两两点积为 $-1$，迫使所有符号相同。
这些向量张成全空间，行列式一又排除 $-I$，故该作用单射；由阶数即得同构。
$A$ 恰对应偶置换。还有 $Z(O)=1$：
$S_4$ 中与每个换位交换的置换固定每个无序点对，从而固定每个点。

这个八面体子群确实属于完整有理射影载体。
其额外陪集有 $1+i$ 这样范数为非平方数二的代表；这里未作有理范数一归一化。

## 共轭矩阵的统一模四约化 {#ou-projective-heap-mod-four}

对非零 $h=a+bi+cj+dk$，令 $n=\nu(h)>0$。共轭矩阵为

$$
C(h)=\frac1n
\begin{pmatrix}
a^2+b^2-c^2-d^2&2(bc-ad)&2(bd+ac)\\
2(bc+ad)&a^2-b^2+c^2-d^2&2(cd-ab)\\
2(bd-ac)&2(cd+ab)&a^2-b^2-c^2+d^2
\end{pmatrix}.
\tag{12}
$$

写 $h=a+x$，对纯虚 $y$，$(a+x)y(a-x)$ 的标量部为零，向量部为
$(a^2-|x|^2)y+2(x\cdot y)x+2a(x\times y)$，得到 (12)。
范数保持给出正交性，并有 $C(gh)=C(g)C(h)$、$C(h^{-1})=C(h)^{\mathsf T}$。
行列式为一：若 $x\ne0$，轴 $x$ 固定，垂直平面上分子的行列式为
$(a^2-|x|^2)^2+4a^2|x|^2=n^2$，除以 $n$ 后平面行列式为一；
若 $x=0$，矩阵为 $I$。这也包括纯虚标架 $a=0$。

记 $A_2=\mathbb Z_{(2)}$、$S=A_2+A_2i+A_2j+A_2k$。
每个有理纯单位在二进处为整：写成本原整数形式 $(Bi+Cj+Dk)/m$，$m>0$，
若 $m$ 偶，$B^2+C^2+D^2=m^2$ 模四会迫使三个分子全偶，矛盾。
将此用于 $C(h)$ 和 $C(h^{-1})$ 的每一列，得到

$$
C(h)\in\mathrm{SO}_3(A_2),\qquad
\Phi_h(S)=S,\qquad\Phi_h(4S)=4S.
\tag{13}
$$

因此 $c(h)=C(h)\bmod4$ 在每条有理射线上都有定义。
先形成 (12) 的有理条目并约分，再对奇分母取逆；不能直接在模四下求偶数 $n$ 的逆。
$h$ 乘任意非零有理标量都不改变这些矩阵。

下面写出标架分类中的矩阵论证。
若 $C\in M_3(A_2)$ 且 $C^{\mathsf T}C=I$，每列有一个或三个奇元素。
若一列有三个奇元素，任一正交列的坐标和模二为零，范数也为偶，矛盾。
故每列恰有一个奇元素，正交性又使其所在行互异。
奇平方模八为一，偶平方则依该条目模四为零或二而分别为零或四。
因此一列的两个偶元素要么全为零，要么全为二，均按模四理解。
两列若类型不同，点积模四为二，该项来自零型列的奇元素所在行。
故所有列同型。

在 $\mathbb Z/4\mathbb Z$ 上置

$$
B=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}.
\tag{14}
$$

直接相乘得 $B^2=I$、$\det B=5=1\bmod4$。
它与全部带符号置换交换：共轭只置换非对角条目并改变二的符号，而 $2=-2\bmod4$。
令 $W$ 为 $W_{\mathrm{rot}}$ 的约化。约化在这些矩阵上单射，所以 $|W|=24$、$W\cong S_4$。
上述两种列类型给出唯一表达

$$
c(h)=B^{e(h)}P(h),\qquad e(h)\in C_2,\quad P(h)\in W.
\tag{15}
$$

对第二类型，乘 $B$ 消去每列的两个偶元素，保持其奇元素，行列式仍为一；
第一类型的模四余数 $c([h])$ 已是带符号置换矩阵，无须乘 $B$。$B\notin W$ 保证唯一性。
$B$ 的中心性给出

$$
e(gh)=e(g)+e(h),\qquad P(gh)=P(g)P(h).
\tag{16}
$$

精确的像为

$$
c(\mathcal P)=\mathscr D=\langle B\rangle\times W,\qquad|\mathscr D|=48.
\tag{17}
$$

确实，$O$ 实现全部 $W$；对 $h_0=1+i+j$ 有

$$
c(h_0)=\begin{pmatrix}3&2&2\\2&3&2\\2&2&1\end{pmatrix}
=B D_k,\qquad D_k=\operatorname{diag}(-1,-1,1)=c(k).
\tag{18}
$$

将其有理代表右乘 $k^{-1}$ 就实现 $B$。
故 (17) 的满射性是在实际有理点上证明的。
这个四十八元矩阵像 $\mathscr D$ 与下文四十八元有符号状态商 $G/M$ 是不同对象。

## 最粗原生忠实商与二十四类取等情形 {#ou-projective-heap-minimum}

定义

$$
f:\mathcal P\twoheadrightarrow W,\qquad
f([h])=P(h)=B^{e(h)}c(h),\qquad
L_*=\ker f=\{[h]:c(h)\in\{I,B\}\}.
\tag{19}
$$

(12)–(18) 证明它在每条有理射线上统一良定义、满射，并保持群与堆运算。
这确实是一个二十四状态商。

它在 $A$ 上是偶带符号置换的单射包含。下降的原生作用为

$$
w\longmapsto f([u_\sigma])w f([u_\tau])^{-1}.
\tag{20}
$$

该作用在不变子集 $A\subset W$ 上已经忠实：
若 $(p,q)\in A\times A$ 逐点固定它，在单位元处求值得 $p=q$，随后得该元在 $Z(A)$ 中。
这里 $Z(A)=1$。直接写 $A=E\rtimes C_3$、$E=C_2^2$，
三循环置换三个非零平移；与全部平移交换先迫使循环指数为零，
再与三循环交换便迫使平移为零。
所以 (20) 保留全部一百四十四种变换、六十四个不同字母和 (10) 的精确词相等判据。

这个构造具有更强的全域性质：对原群的**每个抽象正规子群** $L\triangleleft\mathcal P$，

$$
\begin{aligned}
&\text{原来的 }A_4\times A_4\text{ 在 }\mathcal P/L\text{ 上作用忠实}\\
&\quad\Longleftrightarrow L\cap A=1
\quad\Longleftrightarrow L\subseteq L_*.
\end{aligned}
\tag{20a}
$$

不要求有限指数、连续性、经 $c$ 或 $\theta$ 因子化，也不指定有符号拉回。
第一个等价可直接从 (4)–(5) 看出：$A\cap L=1$ 时，$A$ 的像仍为中心平凡的 $A_4$，
其与整个商的中心之交只能平凡；反向用纯左平移。
必要包含 $L\subseteq L_*$ 的[完整证明](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-arbitrary)
先将拉回的中心情形单独处理；非中心情形用有符号 Segev–Seitz 定理、局部平方生成与标架剪切证明拉回包含于 $J$，
再用范数一交换子和 $C_W(f(A))=1$ 返回全部 $\mathcal P$。
充分性由 $L_*\cap A=1$ 和第一个等价给出。
因此 $L_*$ 是所有有限或无限原生忠实堆商中的最大源核。

具体地，对任意满射堆记录 $\pi:\mathcal P\twoheadrightarrow Y$，以 $o=\pi(1)$ 锚定，记其正规核为 $L$。
原生作用忠实当且仅当存在唯一满射堆映射

$$
\beta:Y\longrightarrow W,\qquad
\beta(\pi(p))=f(p),\qquad \beta\circ\pi=f.
\tag{20b}
$$

它把 $o$ 送到 $I$，且是锚定群之间的同态。
方向是从较细的忠实记录到二十四类记录：$\mathcal P\to Y\to W$。
包含 $L\subseteq\ker f$ 保证公式良定义；公式保持堆，$f$ 满射保证满射，$\pi$ 满射保证唯一性。
反过来，因子等式在 $L$ 上给出 $f(\ell)=I$，所以 $L\subseteq L_*$，由 (20a) 得忠实性。
每条纤维是 $L_*/L$ 的陪集，故

$$
|\beta^{-1}(w)|=[L_*:L]\quad(w\in W),\qquad
|Y|=24[L_*:L]\quad\text{当 }Y\text{ 有限时}.
\tag{20c}
$$

$\beta$ 为同构当且仅当 $L=L_*$。
$\mathcal P$ 可数，所以无限满射目标必可数无限；二十四条纤维等势，因而每条也可数无限。
从此源没有到不可数堆的满射。这一基数公式不声称每个二十四的有限倍数都能实现。

二十四类下界也有直接的有限子群解释。
若 $L\cap A=1$，则 $T=L\cap O\triangleleft O$ 单射到 $O/A=C_2$。
若 $T$ 阶二，其唯一非单位元在 $O$ 全部共轭下固定，与 $Z(O)=1$ 矛盾。
故 $T=1$，$O$ 的二十四个元素在商中互异。于是有限忠实商满足

$$
|\mathcal P/L|\ge24,
\tag{21}
$$

由 (19) 达到下界。(20c) 进一步给出精确取等条件

$$
\bigl([\mathcal P:L]=24\ \text{且原生 }A_4\times A_4\text{ 作用忠实}\bigr)
\quad\Longleftrightarrow\quad L=L_*.
\tag{21a}
$$

最大的忠实源关系，对任意非零有理代表 $x,y$，恰为

$$
\begin{aligned}
[x]\sim_*[y]
&\Longleftrightarrow f([x])=f([y])\\
&\Longleftrightarrow c(x)^{\mathsf T}c(y)\in\{I,B\}\\
&\Longleftrightarrow c(y)=c(x)\ \text{或}\ c(y)=Bc(x).
\end{aligned}
\tag{21b}
$$

这是因为 $C(x^{-1}y)=C(x)^{\mathsf T}C(y)$，而 $B$ 中心且自逆。
一般忠实商的精确关系仍是 $[x]^{-1}[y]\in L$；由 $L\subseteq L_*$，它细于 (21b)。
两个关系对全部源点对相同，当且仅当其单位元类相同，即 $L=L_*$。
例如 $L=1$ 给出无限忠实记录 $\mathcal P$，其中射线 $[1+ti]$ 随 $t\in\mathbb Q$ 互异。
下节 (22)、(31) 的 $m=(-3+4i)/5\in M\subset J$ 在 (21b) 中与 $1$ 同类，但 $[m]\ne1$，使细化的严格性可见。
抽象靶群同构与源关系相同是不同要求。

特别地，若 $|Y|=24$，忠实性等价于存在唯一群同构（同时为堆同构）

$$
\eta:W\longrightarrow Y_o,\qquad \pi=\eta\circ f,
\qquad \eta(I)=o.
\tag{21c}
$$

此时 $\eta=\beta^{-1}$，唯一性固定两个源映射。
一般有限或无限 $Y$ 的自然因子是 (20b)，不预设 (21c) 的反向映射。

## 有符号限制、第三个拉回与不能延拓的关系 {#ou-projective-heap-restrictions}

沿用标架页的有符号 $G$、约化 $\rho_4:S\to S/4S$，精确地定义

$$
R=G\cap S,\quad
N=\{q\in R:\rho_4(q)\in\rho_4(Q_8)\},\quad
N'=\Phi_{h_0}(N),\quad
M=\{q\in R:\rho_4(q)=1\text{ 或 }-1\}=N\cap N'.
\tag{22}
$$

[坐标圆正规包证明](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)
将 $N$ 识别为三个有理坐标圆在这个有符号 $G$ 中的抽象正规包；
[有理象限连通分支](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)
将 $R$ 识别为全部有理纯范数一单位的有限乘积所成的群。
[完整标架分类](appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification)
证明全部 $N_h=\Phi_h(N)$（$h\in D^\times$）恰为 $N,N'$，故 $M=\bigcap_hN_h$。
这些继承结论的载体与量词均不改变。下面给出后文所需的有限坐标与有理覆盖。

范数一四平方坐标的最小公分母若为偶，本原性与模四迫使四个分子全奇；
模八再说明分母恰含一个因子二。
对 $q=(a+bi+cj+dk)/2$，其中 $a,b,c,d$ 在 $A_2$ 中均奇，
$u^{-1}q$ 的四个坐标分母为四，分子为

$$
a+b+c+d,\ b-a+c-d,\ c-a+d-b,\ d-a+b-c;
$$

$uq$ 的相应分子为

$$
a-b-c-d,\ a+b+d-c,\ a+c+b-d,\ a+d+c-b.
$$

每列内四项模四相同，两列首项之和为 $2a=2\bmod4$，故恰有一列全被四整除。
$u$ 正规化 $R$，所以 $G=R\sqcup Ru\sqcup Ru^2$。
三个陪集互异，因为 $u,u^2\notin S$，且 $u^{-1}u^2=u\notin S$。

令

$$
\mathcal B=\{1,1+2(j+k),1+2(k+i),1+2(i+j)\}\subset S/4S.
\tag{23}
$$

乘法把偶虚部的位相加，所以它是四阶初等阿贝尔群。
它在约化环中居于中心：与每个纯虚基元的交换子都有因子四。
对 $r\in R$，范数方程模四迫使恰有一个奇坐标。
轴向左乘将其移到标量位置并使之模四为一；范数方程模八再允许零个或两个虚坐标模四等于二。
因此分解唯一，并有

$$
\rho_4(R)=\rho_4(Q_8)\mathcal B\cong Q_8\times\mathcal B.
\tag{24}
$$

反向包含由实际有理点实现：轴向单位给出 $Q_8$，而

$$
w_0=(-1+2j-2k)/3,\quad uw_0u^{-1},\quad u^2w_0u^{-2}
\tag{25}
$$

的范数为一，余数恰为 (23) 的三个非单位元。
两因子交换且交为 $1$，保证唯一性。
再除去两个标量符号，得到

$$
F=G/M=(E\oplus E)\rtimes_\alpha C_3,\qquad |F|=4\cdot4\cdot3=48,
\tag{26}
$$

$$
(a,b,t)(c,d,s)=(a+\alpha^t c,b+\alpha^t d,t+s).
\tag{27}
$$

$E=C_2^2$ 的非零元 $e_i,e_j,e_k$ 满足 $e_i+e_j=e_k$，$\alpha$ 依次循环它们。
第一个 $E$ 记录无符号轴向因子；第二个将 $1+2(j+k)$ 对应到 $e_i$，其余循环对应。
全部四十八个三元组都有实际有理代表

$$
a_0b_0u^t,\quad
a_0\in\{1,i,j,k\},\quad
b_0\in\{1,w_0,uw_0u^{-1},u^2w_0u^{-2}\},\quad t\in\{0,1,2\}.
\tag{28}
$$

三陪集覆盖及唯一余数分解同时证明互异性与满射性。
这给出标架页 $G/M$ 正规形的有理证明。

原来的映射恰为

$$
\begin{array}{c|c|c}
G\text{ 中的核}&\text{模 }M\text{ 的核}&\text{商映射}\\ \hline
N&\{(a,0,0)\}&(a,b,t)\mapsto(b,t)\\
N'&\{(a,a,0)\}&(a,b,t)\mapsto(a+b,t)\\
R&\{(a,b,0)\}&(a,b,t)\mapsto t .
\end{array}
\tag{29}
$$

对 $N'$，(18) 的列将轴向余数送到相应轴向余数与 $\mathcal B$ 余数的乘积，给出对角子群。
前两个靶群均为 $E\rtimes_\alpha C_3=A_4$。

$\mathcal B$ 在约化环中的中心性说明，余数为 $q_8b$ 的 $r$
在纯虚格上模四的共轭与 $q_8$ 相同。因此

$$
c(q)=D_aU^t\quad\text{当 }qM=(a,b,t),
\tag{30}
$$

其中 $D_{e_i}=\operatorname{diag}(1,-1,-1)$，其余循环定义，$U=C(u)$ 循环三个轴。
这些都是带符号置换，故对每个 $q\in G$ 有 $e(q)=0$。
(19) 的精确有符号拉回为

$$
J=\{q\in G:f([q])=1\}
 =\{q\in R:\rho_4(q)\in\{1,-1\}\mathcal B\},\qquad
J/M=\{(0,b,0)\}.
\tag{31}
$$

本页的 $J$ 专指这个第三个拉回核。
它不是第三种标架关系，也不是标架页 (7) 中的生成并 $J=R$，
更不是 D.6 的预测因子 $J(x,\lambda)$ 或编码态 $\lvert J(q)\rangle$。
其商映射为

$$
G\longrightarrow G/J=A_4,\qquad (a,b,t)\longmapsto(a,t),
\tag{32}
$$

由 (30) 将其识别为 $W$ 的子群 $A$。
特别地，对原来的有符号 $q,r\in G$，

$$
f([q])=f([r])\quad\Longleftrightarrow\quad q^{-1}r\in J.
\tag{33}
$$

这是原状态上的精确相等关系，并非仅有靶群的抽象同构。

$N/M,N'/M,J/M$ 是三个互异四元子群，两两交平凡，任意两个生成 $R/M$。
故对不同的 $X,Y\in\{N,N',J\}$ 有

$$
X\cap Y=M,\qquad XY=R.
\tag{34}
$$

乘积等式可直接提升：把任意 $(a,b)$ 分解为指定两子群元素之和，
由 (28) 选有理提升，乘积与目标的差在 $M$ 中，而 $M$ 包含于两群。
每个子群在 $M$ 上有四类，在 $G$ 中指数十二，并严格位于 $M,R$ 之间。
具体见证为 $i\in N\setminus(J\cup N')$、$w_0\in J\setminus(N\cup N')$，
以及 $\Phi_{h_0}(i)\in N'\setminus(N\cup J)$。
因此最小构造忘掉每个原标架记录的一部分。
经各自从 $A$ 出发的双射，其限制与 $G/N'$ 有相同原生作用，却有不同的核；
它不是 $G/N'$ 或 $G/M$ 的精确延拓。

任意 $L\triangleleft\mathcal P$ 的有符号拉回 $\{g\in G:[g]\in L\}$
必须在全部有理 $\Phi_h$ 下不变。
由 (13)–(15)，$e(h)=0$ 时 $\Phi_h(N)=N$，$e(h)=1$ 时 $\Phi_h(N)=N'$：
轴向余数集分别映到自身，或映到每个纯虚列有一个奇坐标和两个二的余数集，并保留标量符号。
再用 $\Phi_{h^{-1}}$ 得到反向的实际有理包含。
所以 $h_0$ 交换互异的 $N,N'$；
任何有限或无限的完整载体堆商，都不能把其中任一固定关系作为精确有符号拉回。

对 $R$，模二约化给出满射同态

$$
g:\mathcal P\twoheadrightarrow S_3,\qquad
g([h])=c(h)\bmod2\text{ 的坐标置换}.
\tag{35}
$$

它在 $O$ 上满射；由 (30)，单位元的精确有符号拉回为 $R$。
这个六状态商杀去原生轴向 $V_4$，因而作用不忠实。
六也是精确 $R$ 延拓的最少状态数。
任何此类延拓都嵌入 $G/R=C_3$，而 $s=[1+i]$ 的共轭将此群反演：
(35) 把生成元识别为三循环，把 $s$ 识别为换位；
因它在 $G/R$ 上单射，所得确实是该商上的反演。
所以 $s$ 的像不可能属于嵌入的阿贝尔 $C_3$，至少有两个 $C_3$ 陪集，
状态数至少六；(35) 达到此界。

## 最粗精确 M 延拓及其一百九十二个状态 {#ou-projective-heap-exact-m}

每个有理标架的共轭置换整族 $N_h$，因为 $\Phi_x(N_h)=N_{xh}$。
因此其交 $M$ 在每个标架下不变；也可由 (13) 和标量余数定义直接得到。
故 $\bar M\triangleleft\mathcal P$，而

$$
\theta:\mathcal P\longrightarrow\operatorname{Aut}(F),\qquad
\theta([h])(qM)=(hqh^{-1})M,\qquad F=G/M
\qquad\text{(36)}
$$

是同态。它在每条有理射线上良定义：标量代表给出同一共轭，
模 $M$ 更换代表由不变性给出同一类，并且共轭保持范数一。

(26) 的 $F$ 中心平凡。
$(a,b,t)$ 与 $V=E\oplus E$ 交换，迫使 $t=0$，
因为 $\alpha$ 的非平凡幂不固定 $E$ 的任何非零元。
再与 $(0,0,1)$ 交换，得到 $a=b=0$。因此

$$
Z(F)=1,\qquad \theta(\bar G)=\operatorname{Inn}(F)\cong F.
\tag{37}
$$

所以 $K_M=\ker\theta$ 的精确有符号拉回为 $M$。

不预设自同构分类，直接计算精确像。
$V=R/M$ 是 $F$ 的交换子群：全部交换子落在其中，
而与三阶生成元的交换子包含 $(1-\alpha)V=V$，
因为 $1-\alpha$ 在每个 $E$ 因子上可逆。
故 $V$ 是特征子群。令 $\pi_h=g([h])\in S_3$ 置换 $E$ 的三个非零元，
则 $\theta([h])$ 限制到 $V$ 恰为

$$
(a,b)\longmapsto
\bigl(\pi_h a,\ \pi_h b+e(h)\pi_h a\bigr).
\tag{38}
$$

对轴向生成元 $i$，(15) 给出置换后的轴向余数，另外两个条目为 $2e(h)$。
模标量符号，它就是
$i_{\pi(i)}(1+2e(h)(i_{\pi(j)}+i_{\pi(k)}))$，对应
$(e_{\pi(i)},e(h)e_{\pi(i)})$。
对 $1+2(j+k)$，乘二消去了 $C(h)$ 的额外偶条目，
像为 $1+2(i_{\pi(j)}+i_{\pi(k)})$，对应 $(0,e_{\pi(i)})$。
循环版本在加法群 $V$ 的全部生成元上证明 (38)。

全部六种 $\pi_h$ 都在 $O$ 中出现，且此时 $e=0$；
(18) 给出 $\pi_{h_0}=1,e(h_0)=1$。
所以 (38) 的十二种映射全部出现。
它们互异：在 $(0,b)$ 上的作用恢复 $\pi_h$，再在 $(a,0)$ 上恢复 $e(h)$。
限制像因而恰有 $6\cdot2=12$ 个元素。

限制映射 $\operatorname{Aut}(F)\to\operatorname{Aut}(V)$ 的核恰有十六个元素，全为内自同构。
逐点固定 $V$ 的自同构把三阶生成元 $c=(0,0,1)$ 送到 $vc^\delta$，
其中 $v\in V,\delta=\pm1$。
其在 $V$ 上的共轭仍须为 $\alpha$，迫使 $\delta=1$。
十六个 $v$ 中任一个都给出自同构，因为 $1+\alpha+\alpha^2=0$ 使 $(vc)^3=1$，
且半直积关系保持。这是由唯一满足 $w-\alpha w=v$ 的 $w\in V$ 所给的共轭；
存在唯一性来自 $1-\alpha$ 可逆。
由 (28) 可取有理 $G$ 代表实现这些内标架，故全部十六个都在 $\theta(\bar G)$ 中。
于是 $\theta(\mathcal P)$ 上的限制核也恰有十六个，得到

$$
Q_M=\theta(\mathcal P),\qquad |Q_M|=16\cdot12=192,\qquad
\mathcal P/K_M\cong Q_M.
\tag{39}
$$

每种允许的限制都有有理标架，每种限制的十六个内提升也都有有理代表。
这证明实际有理点上的精确像与满射性，不依赖完备化稠密性。

$Q_M$ 上的原生作用在 $\theta(A)\cong A_4$ 上已经忠实。
该子群嵌入，因为 (24)、(28) 给出 $H\cap M=\{\pm1\}$，
(37) 又把内自同构群识别为 $F$。
与 (20) 相同的单位元求值及中心论证给出 $A\times A$ 的忠实性。
其精确有符号限制为

$$
\theta([q])=\theta([r])\quad\Longleftrightarrow\quad q^{-1}r\in M
\qquad(q,r\in G),
\tag{40}
$$

在 $G$ 上的像恰为 $F$ 的全部四十八个元素，保留标架页的联合原生作用。

现在证明泛性质。
设 $L\triangleleft\mathcal P$ 的精确有符号拉回为 $M$。
对 $\ell\in L,x\in\bar G$，交换子同时属于 $L$ 和 $\bar G$，故属于 $\bar M$。
所以 $\ell$ 在 $F=\bar G/\bar M$ 上恒等作用，证明

$$
L\subseteq K_M.
\tag{41}
$$

反过来，(37) 已证明 $K_M$ 具有这个精确拉回。
公式 $xL\mapsto xK_M$ 因 (41) 良定义，并给出唯一自然满射堆映射
$\mathcal P/L\to\mathcal P/K_M$，与来自 $\mathcal P$ 的源映射交换。
其公式保持堆，源投影的满射性保证唯一性。
所以这是全部有限或无限精确 $M$ 延拓中的最粗者。
有限目标还满足指数公式

$$
[\mathcal P:L]=192[K_M:L]\ge192,
\tag{42}
$$

等号成立当且仅当 $L=K_M$。
这独立解决精确 $M$ 延拓的最少状态数问题。

另有自然粗化 $Q_M\to W$。
若 $\theta([h])=1$，(38) 迫使 $\pi_h=1,e(h)=0$，
所以 $c(h)=D$ 为偶对角变号矩阵。
又有 $\Phi_h(u)=m u$，其中 $m\in M$。
乘二后模四约化，由 $\rho_4(m)=\pm1$ 得

$$
1+C(h)(i+j+k)=\pm(1+i+j+k)\pmod4.
$$

标量系数为一，故只能取正号。
于是 $D(1,1,1)^{\mathsf T}=(1,1,1)^{\mathsf T}\bmod4$，迫使 $D=I$。
因此 $K_M\subset L_*$，诱导满射 $Q_M\to W$ 的每条纤维有八个元素。
在其 $G$ 像上，精确核为四阶的 $J/M$，故相应纤维为四。

## 记录选择、源关系与边界 {#ou-projective-heap-boundaries}

D.7 的[原生三元下降](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)
与[完整十二参考复合](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)
涉及以下不同任务。

| 所需信息与实际载体 | 已证结论 |
|---|---|
| 完整 $\mathcal P$ 的满射堆商保留全部未改原生词变换 | (20a)–(21c)：忠实当且仅当 $L\subseteq L_*$；唯一自然满射 $Y\to W$，最少二十四类且取等核唯一 |
| 此构造限制到有符号 $G$ | 精确核 $J$，十二类，与两种原标架核均不同 |
| 精确延拓固定 $N$ 或 $N'$ 关系 | 所有完整载体堆商中均不可能，包括无限商 |
| 精确延拓联合 $M$ 关系 | (36)–(42)：最粗延拓、精确最小值一百九十二及自然因子映射 |
| 精确延拓 $R$ 关系 | (35)：最少六类，丢失原生轴向区别 |
| 任意完整有理射影端点与有序射影乘法 | 原有单射的十二参考数值投影记录 |
| 有符号端点或有序有符号区间输运 | 原有符号消歧记录及其度量、区间和缝合假设 |

十二参考是十二个数值期望设置，不是十二个状态值。
有符号 $G$ 上的原生忠实最少类数仍为十二，全部标架信息最少为四十八；
完整 $\mathcal P$ 上则分别有本页二十四类的原生任务与一百九十二类的精确 $M$ 延拓任务。
矩阵像 $\mathscr D$ 的四十八与有符号商 $F=G/M$ 的四十八也不相混同。

(20a) 确定全部忠实正规源核的共同上界，(20b) 给出其信息意义：每个忠实堆记录都确定 $W$。
增大源关系会合并更多状态，所以最大的关系产生最粗商；更细的忠实记录仍可有限或无限。
(21a)、(21c) 是二十四类时的取等结论。该包含判据没有枚举 $L_*$ 内的全部正规子群。
精确 $M$ 任务则额外指定拉回关系，(41)–(42) 给出它自己的最粗者、最小值与取等条件。

本页的泛性质与最小值均在满射堆记录范畴中使用。
仅要求原生等变性的有限集合记录，其完整分类及与本页实际 $W$ 关系的比较见[原生等变集合记录](appendix-a-rational-equivariant-set-records.md#ou-set-record-heap-comparison)；
各任务的统一选择入口仍在[标架页](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-decision)。

全部标量和符号情形使用同一公式。
若 $\nu(h)=r^2$、$r\in\mathbb Q^\times$，则 $h/r\in G$；
反过来，射线若有有理范数一代表，其范数必为有理平方。
(11)、(18) 的范数二、三给出真正额外的有理射线类。
负数与任意非零有理重标度不改变 (12)、(15)、(19)、(36)。
纯虚标架在 (12) 中令标量部为零即可，任意虚坐标为零也只令相应项消失；正定范数保证非零代表的分母仍非零。
逆标架由 $C(h^{-1})=C(h)^{\mathsf T}$ 给出，(13) 同时证明格与其逆像的相等。
显示范数即使含任意二的幂，也先在有理数中约分，再以 (13) 证明的奇分母模四约化；没有偶范数的模四求逆。
零是唯一因无逆而排除的代表。

忠实作用是在全部输入上区分变换，不能从一个输出解码六十四个地址，也不保留自由词历史。
有限商也不继承完整端点比较。
非中心元 $m=(-3+4i)/5\in M\subset J$ 与 $1$ 的射影平方重叠为 $9/25$，
而 $1$ 的自重叠为一；它们却在两个新商中相同。
两个符号也都在 $M$ 中，所以有符号读数同样不能下降。
原有[比较值与连续性边界](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)
继续适用；有限作用记录没有给出完整保真度、Gram 重构或母法则的特征秩极小性。

[有限高度分离与解码](appendix-a-rational-height-separation.md#ou-rational-height-result)
只在原文固定坐标高度、真实与候选同受界的 $M,N'$ 记录上使用；
本页不将那些高度结论延拓到 $J$ 或完整 $\mathcal P$，也不优化其他高度约束。
D.6 的[守卫与原始钟](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state)
要求保留原地址、合法性、概率、正原始时长与后继类；本页有限堆任务没有增加这些条件的保留结论。
[持久标记与预测因子](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-least-predictive-factor)
也保持自己的潜在状态和准备范围。

本页的有限构造、下界与精确 $M$ 延拓计算不使用极限；
[最大核证明](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-force-m)
则在 $\mathbb Q_2$ 中明确证明稠密逼近及闭子群中的极限步骤。
这些步骤不把算术标签送过 D.7 的有序缝合极限：后者在完备实单位旋子空间中进行，
另有每个子区间上的一致度量缺陷与符号假设；有理状态并不因此完备。
RH 与 Dirichlet GRH 保留书中已证算术输入及所引公理范围，本代数不增加 RH 依赖。
[十二参考读出](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)
仍要求相应的重复制备、比较器、共同标架、标定与独立谱抽样。
堆复合与原生次序敏感性不提供采集成本、硬件性能或物理第一性原理统一结论。

## 数学来源与适用假设 {#ou-projective-heap-sources}

本页的矩阵、覆盖、下界及精确延拓均在上文给出书面证明。
继承结果的固定版本为 `e785a45c861bedfdb398c3aaeae93c1a4c2c36c2`，具体使用如下。

- **[F] 有理观测标架与共同堆商**，中文，[完整标架分类](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification)与[联合记录证明](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record)。使用同一有符号 $G$、全部非零有理标架及 (22) 的精确核，特别是原式 (C79.4)–(C79.7)、(C79.17)–(C79.25)。模四矩阵论证与有理正规形在本页重述。字面因子、时间次序和六素数符号对应原式 (C79.8)–(C79.10)、(C79.29)–(C79.39)。
- **[A] 有理弧体状态与等钟输运**，中文，[坐标圆正规包陈述](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-statement)、[全局包含关系](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)及[纯单位比较](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-universal)，原式 (C1)–(C25)。只在有符号范数一群中使用三个有理坐标圆的抽象正规包识别，未将该全局定理移植到 $\mathcal P$。
- **[R] 三钟循环、素数斜线与等钟重逢**，中文，[有理象限三类标签](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes)与[有限路径连通分支](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components)。原文纯单位生成群记为 $N$，本页记为 $R$；允许全部有理纯范数一单位和有限路径。本页另行给出其三陪集计算。
- **[D6] D.6 整数方形与旋子重建**，中文，[十二原生参考读出](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)与[标记擦除分类](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure)。继承完整射影载体、数值读出和八面体射线；本页给出八面体子群的下界证明。准备与误差前提仍在原处。
- **[D7] D.7 旋子时钟与原生门读数**，中文，[原生三元下降](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-ternary-descent)、[十二参考复合](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-unification/zh/ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)及其有序缝合论证。完整观测、符号提升与实完备度量各依原假设。
- **[O] OMEGA MATH 第四章**，中文，[无原点堆、李三重曲率与带符号旋子双覆盖](https://github.com/the-omega-institute/trureturing-books/blob/e785a45c861bedfdb398c3aaeae93c1a4c2c36c2/books/omega-math/zh/ch04-heaps-and-lie-triple-curvature.md)，§4.1、§4.3.1。堆锚定与有理射影比较沿用其约定；(1)–(5) 已给出本页所需的全部群与同余论证，不从完整比较结构的形式验证推断本页有限商也有该读数。
- **[V] John Voight，Quaternion algebras**，[作者版本 1.0.5](https://jvoight.github.io/quat-book-v1.0.5.pdf)，§§11.1–11.2，特别是引理 11.1.2、11.2.1 和正合列 (11.2.3)，印刷页 160–162。其有理 Hamilton 代数为 $(-1,-1)_{\mathbb Q}$、$k=ij$，给出 Hurwitz 整环、二十四个单位及中心符号商 $A_4$；本页用 (6)–(11) 的初等证明给出所需具体实现。
- **[SS] Yoav Segev 与 Gary M. Seitz**，*Anisotropic groups of type $A_n$ and the commuting graph of finite simple groups*，*Pacific Journal of Mathematics* **202**(1) (2002)，125–225，[10.2140/pjm.2002.202.125](https://doi.org/10.2140/pjm.2002.202.125)，[出版社原文](https://msp.org/pjm/2002/202-1/pjm-v202-n1-p07-s.pdf)。第 125–126 页及定理 2 处理数域上单连通范数一群的非中心抽象正规子群，无有限指数前提。[A] 的正规包识别通过 (22) 继承；本页的有限映射、下界及精确延拓计算不另用该定理。(20a) 的[独立应用](appendix-a-rational-minimum-kernel-uniqueness.md#ou-minimum-kernel-signed-local)在有符号单连通群上核对中心除代数、次数二、唯一非阿基米德各向异性位二并区分中心拉回与非中心拉回；只有后者使用该定理，随后证明稠密性、局部不变性及平方生成。该外部定理支持非中心正规子群的抽象到局部步骤；(20a) 的最大性由书内后续论证完成。
