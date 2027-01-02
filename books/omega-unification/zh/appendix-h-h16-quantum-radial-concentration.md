# 量子规范–标量方格上的径向集中与配对删除比较 {#sec-ou-apph-h16-quantum-radial-concentration}

四站点量子规范–标量哈密顿量能否在计入费米子反作用、并在每个顶点施加 Gauss 约束后，选出规定的规范不变模方半径？**对下述精确模型律，答案是肯定的。** 带符号的完整 CAR 配对顶点产生二次能量下降，与正的裸四次势竞争；物理试探态和全局下界将这一局部响应转化为每个物理基态的径向集中，并能与只删除配对顶点的同一模型比较。

::: {.theorem #thm-ou-apph-h16-quantum-radial-concentration title="量子规范–标量方格的径向集中与配对删除比较" status="written-proof" proof="pf-ou-apph-h16-quantum-radial-concentration" source="Quantum radial concentration on a gauge–scalar square, sections 1–9, equations (1)–(47)" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4772"}
对第 1 节指定的两种哈密顿量及物理空间，可取

$$
R=\frac{872}{85},\qquad Q=2^{31},\qquad C=2^{40}.
\tag{1}
$$

令 $\Delta=2-\sqrt2$。对每个实数 $q\ge Q$、每个 $0<\kappa\le q^{-4}$、每个满足 $0<|t|\le\Delta q^{-2}$ 的实数 $t$，以及每个物理基态密度矩阵 $\sigma$，有

$$
\boxed{\quad
\sum_{x\in\Lambda}\mathbb E_\sigma
       [(q\|\phi_x\|^2-R)^2]\le \frac Cq .\quad}
\tag{2}
$$

因而每个站点也满足 (2) 的界。在两种模型中定义**同一个**环带

$$
\mathcal A_x(q)=
 \left\{\frac R2\le q\|\phi_x\|^2\le\frac{3R}{2}\right\}.
\tag{3}
$$

在含配对顶点的模型中，

$$
\mathbb P_\sigma(\mathcal A_x(q))
 \ge 1-\frac{4C}{R^2q}\ge .9
\quad\text{if}\quad q\ge\max\{Q,40C/R^2\}.
\tag{4}
$$

**只删除配对顶点**时，在同一参数范围内，每个物理基态密度矩阵 $\sigma_-$ 都满足

$$
\sum_x\mathbb E_{\sigma_-}[(q\|\phi_x\|^2)^2]
 \le\frac{32+256\Delta}{q}<\frac{288}{q},
\qquad
\mathbb P_{\sigma_-}(\mathcal A_x(q))
 \le\frac{1152}{R^2q}.
\tag{5}
$$

最后一个概率在 $q\ge\max\{1,11520/R^2\}$ 时至多为 $.1$，故特别对 (4) 中的每个 $q$ 都成立。半径、耦合范围和读出均不重新调节。
:::

检验这一规定半径的第一个代数判据，是实际带符号、完整 CAR 站点顶点的二次能量系数是否为 $-2R$。第 4–5 节将其算为 $-1744/85=-2R$。其余证明给出联合量子、角向、尾部、定义域和全体基态估计；静态极小值本身不能推出 (2)。

这是一个显式扩充的 **MODEL** 中的有限体积定理。其物理内容是规范不变径向观测量在两种基态分布中的比较。[第十五章的 Q1–Q4](ch15-unified-verdict-and-open-roadmap.md) 仍为 `4/4` 模型内见证、`0/4` 完整第一性原理推导。

## 1. 精确哈密顿量与物理态 {#sec-ou-apph-quantum-radial-law}

令

$$
\Lambda=\{0,1\}\times\{0,1\}\times\{0\},
$$

取其四条最近邻边，按正坐标方向各计一次，并取唯一的方格回路。$U_{xy}$ 从 $y$ 输运到 $x$，反向边使用其逆。置

$$
G=S(U(3)\times U(2)),\quad D_5=V\oplus W,\quad
R_{16}=\wedge^2D_5\oplus D_5^*\oplus\mathbf1,\quad
L=R_{16}\otimes I_2.
\tag{6}
$$

$D_5$ 的下标用于区分五维定义表示与下文的配对矩阵。费米子空间是完整外代数

$$
\mathcal F=\wedge^\bullet\!\bigoplus_{x\in\Lambda}\mathbb C^{32},
\tag{7}
$$

包含全部 128 个模。先按字典序排列站点，再排列维数为 $(6,3,3,2,1,1)$ 的槽组 $(Q,u^c,d^c,L_{\rm lep},e^c,\nu^c)$，最后排列自旋 $0,1$。产生算子为外乘，湮灭算子为其伴随，满足 $\{c_i,c_j^\dagger\}=\delta_{ij}I$ 和 $\{c_i,c_j\}=0$。不丢弃任何占据或宇称扇区。

在每个站点，按递增槽序定义

$$
\begin{aligned}
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^\ell\ell!(m-\ell)!,
\quad \ell=\sum_{i=1}^m s_i,\quad K_6=36,\ K_2=1,\\
w(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}),\\
A&=\sum_{s\in\{0,1\}^{16}}w(s)\prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
B&=56435097600,\quad e_0=\sqrt{B/2},\quad
g=e_0^{-1},\quad h_0=-g(A+A^\dagger).
\end{aligned}
\tag{8}
$$

(8) 中的 $B$ 是标量归一化常数，不是配对算子。

完整保留 [H.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots) 的带符号映射 $P$。对色基 $e_i$ 和弱基 $f_a$，它把 $f_a\otimes e_i$ 送到 $e_i\wedge f_a$；把三个反上夸克坐标依次送到 $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$；把第 $i$ 个反下夸克坐标送到 $e_i^*$；把左轻子列 $v$ 送到弱对偶基中的 $\varepsilon v$；把正电子送到 $f_1\wedge f_2$；把反中微子送到 $1$。这里

$$
\varepsilon=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

特别地，第二个反上夸克像是递增外积 $e_1\wedge e_3$ 的负值。这个符号与弱轻子 epsilon 都是模型律的一部分。四个 Yukawa 耦合全部为 $+1$，Majorana 参数为零。对 $\phi\in\mathbb C^2$，置

$$
\begin{aligned}
H(\phi)&=(\varepsilon\bar\phi,\phi),\\
X(\phi)&=H(\phi)\oplus(H(\phi)\otimes I_3),\\
S(\phi)&=\begin{pmatrix}0&X(\phi)\\X(\phi)^T&0\end{pmatrix},\\
\mathsf D(\phi)&=(PS(\phi)P^T)\otimes\varepsilon_{\rm spin},
\qquad \varepsilon_{\rm spin}=\varepsilon,\\
F^\dagger(\phi)&=\tfrac12\sum_{ij}\mathsf D_{ij}(\phi)c_i^\dagger c_j^\dagger,
\qquad O(\phi)=F^\dagger(\phi)+F(\phi).
\end{aligned}
\tag{9}
$$

因此，一个跨槽矩阵元给出 $c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger$，不除以 $\sqrt2$。映射 (9) 对四个实标量坐标是实线性的，而不是复线性的。

构型空间与测度为

$$
\mathcal C=G^4\times(\mathbb C^2)^4,
\qquad d\mu=dU\,\prod_x d^4\phi_x,
\qquad \mathcal H=L^2(\mathcal C,d\mu;\mathcal F),
\tag{10}
$$

每条链路的 Haar 测度总质量为一，标量测度为普通 Lebesgue 测度。记 $r_x=\|\phi_x\|^2$。取 $u=1$，定义

$$
\begin{aligned}
K&=\tfrac12\sum_e C_{2,e},\\
M(U)&=5-\operatorname{Re}\operatorname{Tr}_{D_5}U_\square,\\
h_{xy}(U)&=c_x^\dagger L(U_{xy})c_y+
              c_y^\dagger L(U_{xy})^\dagger c_x,\\
\mathcal H_+(q,\kappa,t)&=
K+M+\sum_x\big[-\kappa\Delta_{\phi_x}+h_{0,x}
                    +O_x(\phi_x)+q r_x^2\big]
       +t\sum_e h_e(U),\\
\mathcal H_-(q,\kappa,t)&=\mathcal H_+(q,\kappa,t)-\sum_xO_x(\phi_x).
\end{aligned}
\tag{11}
$$

Laplacian 采用四个实坐标中的普通 Euclidean 归一化。(11) 的电项和磁项严格按 H.3 绑定，不分别削弱。为完整起见，H.3 对容许不可约表示的 Casimir 归一化为

$$
c_\rho=\frac{p^2+pr+r^2+3p+3r}{3}
       +\frac{\ell(\ell+2)}4+\frac{n^2}{60},
\quad 2(p+2r)+3\ell+n\equiv0\pmod6,
\tag{12}
$$

其中色标记为 $p,r$，弱标记为 $\ell$，圆周荷为 $n$。裸谱参数为 $a=q/32$、$b=0$、$\mu=0$、$m_2=8$，故 $4am_2 r^2=q r^2$。没有裸二次项，也没有加性拟合。

对 $k=(k_x)\in G^\Lambda$，链路变换为 $(kU)_{xy}=k_xU_{xy}k_y^{-1}$，标量变换为 $(k\phi)_x=W(k_x)\phi_x$，Fock 空间上的作用为 $\Gamma(\bigoplus_xL(k_x))$。(10) 上的酉作用是

$$
(\mathscr U(k)\Psi)(U,\phi)=
 \Gamma(\bigoplus_xL(k_x))\Psi(k^{-1}U,k^{-1}\phi).
\tag{13}
$$

物理空间是**全部四个**顶点群的不变子空间，包括每一个边界顶点。物理基态密度矩阵是正的迹一算子，支撑在 (11) 限制到该空间后的最低本征空间。(2)–(5) 中的径向观测量是乘法算子，与 (13) 对易。

::: {.proof #pf-ou-apph-h16-quantum-radial-concentration}
## 2. 闭型、Gauss 限制与基态存在性 {#sec-ou-apph-quantum-radial-domain}

以下用 (11) 表示由闭型定义的自伴算子。两者的共同型域为

$$
\mathcal Q=
\left\{\Psi:\quad
\sum_e\|C_{2,e}^{1/2}\Psi\|^2+
\sum_x\|\nabla_{\phi_x}\Psi\|^2+
\sum_x\int r_x^2\|\Psi\|_{\mathcal F}^2d\mu<\infty\right\}.
\tag{14}
$$

各导数均为弱导数，(14) 还要求 $\Psi\in\mathcal H$。导数与四次乘法项给出的正型是闭的：在各图范数之和下的 Cauchy 列，在每个闭分量中均收敛。由截断与光滑化，光滑链路函数、光滑紧支撑标量函数和占据向量的线性张成给出一个型核。

第 3 节将证明 $\|h_0\|=2$，第 4 节将证明

$$
\|O(\phi)\|\le16\sqrt r.
\tag{15}
$$

另有 $0\le M\le10$。单边的单粒子矩阵因非对角块为酉矩阵，具有各重数为 32 的本征值 $+1,-1$。其二次量子化的范数因而为 32。所以

$$
\left\|t\sum_e h_e\right\|\le128|t|.
\tag{16}
$$

对每个 $\epsilon>0$，标量函数 $16\sqrt r-\epsilon q r^2$ 在 $[0,\infty)$ 上有有限最大值。因此配对型相对于正的四次型具有任意小的相对界。取相对界小于一，则加上常数倍 $\|\Psi\|^2$ 后，各型范数等价。(14) 的完备性证明两型闭且下有界。相应的自伴实现可直接构造：选平移 $c$，使平移后的型 $\mathfrak a$ 满足 $\mathfrak a(\Psi,\Psi)\ge\|\Psi\|^2$。在 Hilbert 空间 $(\mathcal Q,\mathfrak a)$ 中，Riesz 表示给出唯一的 $Rf\in\mathcal Q$，对每个 $f\in\mathcal H$ 满足 $\mathfrak a(\Phi,Rf)=\langle\Phi,f\rangle$。作为 $\mathcal H$ 上的算子，$R$ 有界、自伴、正、单射且值域稠密：单射性来自 $\mathcal Q$ 稠密，值域稠密性来自自伴性和零核。它在值域上的逆为自伴算子，$R^{-1}-c$ 就是所需算子。等价地，算子域由那些 $\Psi\in\mathcal Q$ 组成，使泛函 $\Phi\mapsto\mathfrak h(\Phi,\Psi)$ 可由 $\mathcal H$ 的一个元素表示。这指定了定义域，而不声称无界标量扰动保持原 H.3 算子域。

这些算子具有紧预解式。事实上，其型在相差常数的意义下控制

$$
K+\kappa\sum_x(-\Delta_{\phi_x})+
       \frac q2\sum_x r_x^2
$$

的型。由 $r^2\ge r-1/4$，只需考虑势为 $(q/2)\sum_x r_x$ 的谐振子。16 个实标量坐标中的 Hermite 基具有本征值 $\sqrt{\kappa q/2}\sum_{j=1}^{16}(2n_j+1)$，且重数有限。链路 Peter–Weyl 基具有 (12) 的本征值，每个能量以下只有有限多个矩阵系数，本征值趋于无穷。把两组基取张量积，再与有限维 $\mathcal F$ 张量，便知 (14) 在型范数下到 $\mathcal H$ 的嵌入为紧：任一有限谱截断之外的范数平方，至多为截断能量的倒数乘参考型范数。这也说明 $\kappa$ 无论多小，其正性都很重要。

型及其定义域在 (13) 下不变。标量坐标变换为实正交变换。电 Casimir 在左右平移下不变，回路迹也不变。对物质项，H.6 的带符号公式给出

$$
O(W(k)\phi)=\Gamma(L(k))O(\phi)\Gamma(L(k))^\dagger.
\tag{17}
$$

可由 $X(W(k)\phi)=L_p(k)X(\phi)R_p(k)^\dagger$ 及带符号交织关系 $P(L_p\oplus\overline{R_p})P^\dagger=R_{16}$ 直接核对 (17)；再作合同变换，恰得 (9)。对 $A$，自旋系数在每一物种的规范指标内对称，故外积交替性给出该物种的行列式。其乘积为 $\det R_{16}=(\det D_5)^4(\det D_5)^{-1}=1$。这证明 $A$ 不变；同一恒等式也证明站点满占据态不变。跃迁的端点协变性直接来自其公式。

因此，对 (13) 作 Haar 平均得到与两算子预解式对易的正交投影。限制到其值域后仍自伴，且仍有紧预解式。该值域非零：标量径向 Gaussian、下一节构造的不变站点向量与常数链路函数已经给出非零的物理型向量。因此每个物理限制都具有维数有限且为正的基态本征空间。该空间的每个向量都属于 (14)，故 (2)、(5) 中各矩有限。任何基态密度矩阵均支撑于这个有限维空间，以下型估计可依线性性用于它。不假设唯一性或物理谱隙。

## 3. 相互作用站点真空与完整 Fock 空间隙 {#sec-ou-apph-quantum-radial-site}

从 (8) 推导所需站点事实。对含 $2m$ 个槽的一组，

$$
\sum_s|T_m(s)|^2
 =\sum_{\ell=0}^m\binom m\ell^2 K_m^2[\ell!(m-\ell)!]^2
 =(m+1)K_m^2(m!)^2.
\tag{18}
$$

把 $m=6,2$ 的 (18) 相乘，得到 $B=56435097600$。两组归一化自旋向量的乘积为 $v=A|0\rangle/\sqrt B$。

对 (8) 中每个非零系数，都有 $|s|=8$ 及 $w(1-s)=w(s)$。将每槽一个产生算子的字与其自旋补字相乘，排序符号为 $(-1)^{120+|s|}=1$。所以

$$
A^2|0\rangle=B|32\rangle,\quad
A v=\sqrt B|32\rangle,\quad
A^\dagger v=\sqrt B|0\rangle,\quad
A^\dagger|32\rangle=\sqrt B v.
\tag{19}
$$

在 $\operatorname{span}\{|0\rangle,v,|32\rangle\}$ 上，$h_0$ 是两个非对角元均为 $-\sqrt2$ 的三站链矩阵。其本征值为 $-2,0,2$，归一化最低向量为

$$
\omega=\frac{|0\rangle+\sqrt2v+|32\rangle}{2}.
\tag{20}
$$

为检查完整 Fock 空间的其余部分，固定一个非空真槽子集 $S$，令其中各槽单占据，其余槽为空。$A$ 将该空间映到恰好 $S$ 中各槽双占据、其余槽单占据的空间。$A^\dagger$ 反向映射，另两个方向为零。其矩阵是 $w(s)$ 的一种展平，附有自旋补的排序符号，故其 Hilbert–Schmidt 范数为 $\sqrt B$，算子范数至多为 $\sqrt B$。这些是互不相交的双层块。同时含空槽和双占据槽的态被 $A,A^\dagger$ 同时消去。在全单占据空间中，与 $v$ 正交的部分也由 (19) 及其系数收缩被两者消去。这些情形穷尽全部占据模式。

因此三维块外 $h_0$ 的全部本征值均在 $[-\sqrt2,\sqrt2]$ 内。特别地，$\omega$ 是**整个** 32 模站点 Fock 空间中唯一的基态向量，且

$$
h_0\ge-2,\qquad
h_0+2\ge\Delta(1-|\omega\rangle\langle\omega|),
\qquad\Delta=2-\sqrt2>\tfrac12.
\tag{21}
$$

真空、满占据态与 $A$ 的规范不变性已在上文核对，故 $\omega$ 规范不变。这是站点结论，不是标量扩充后物理哈密顿量的谱隙结论。

## 4. 带符号顶点的精确配对响应 {#sec-ou-apph-quantum-radial-susceptibility}

令 $P_0=|\omega\rangle\langle\omega|$，定义有界站点算子

$$
T=(h_0+2)^{-1}(1-P_0),\qquad \|T\|\le\Delta^{-1},
\tag{22}
$$

其中逆只取在 $\omega$ 的正交补上。

对实数 $s$ 取 $\phi=(0,s)$，则 $H(\phi)=sI_2$。带符号映射 $P$ 使 (9) 成为八个互异跨半组槽单态之和：轻子组两个，夸克组六个，系数模长均为 $|s|$。每槽只属于一对。每个单态含两个互不相交的模配对项。二模算子 $c_i^\dagger c_j^\dagger+(c_i^\dagger c_j^\dagger)^\dagger$ 的范数为一。三角不等式给出 $\|O((0,s))\|\le16|s|$。在单位范数下，用 $(\varepsilon\bar\phi,\phi)$ 可将任一单位列写成 $(0,1)$ 的 $SU(2)$ 像，而此弱子群包含于 $G$。由协变性 (17)，得到每个 $\phi$ 的 (15)，也得到每个实单位坐标源的同一范数界。

现在保留 (8) 的相互作用，计算预解式收缩。考虑 $2m$ 槽组中一对跨半组槽 $a,b$，置

$$
F^\dagger=c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger,
\qquad w=F^\dagger|0\rangle,\qquad \|w\|^2=2.
$$

(18) 中归一化的组向量为

$$
\frac1{\sqrt{m+1}}\sum_{\ell=0}^m(-1)^\ell
 |\mathrm{Sym}_m(\ell)\rangle
 |\mathrm{Sym}_m(m-\ell)\rangle.
\tag{23}
$$

各对称向量均已归一化，自旋标签为一的数目如括号所示。将 (18) 的各系数除以 $K_mm!\sqrt{m+1}$ 即得 (23)。其总自旋第三分量为零，总升算子将其消去，因为相邻权的两个梯级系数依显示的相反符号抵消。因此它是两个自旋 $j=m/2$ 的单态。两半组内的置换对称性给出

$$
\langle s_a\cdot s_b\rangle=-\frac{j(j+1)}{m^2}
 =-\frac{m+2}{4m}.
$$

二槽密度矩阵具有旋转不变性。它在自旋单态上的本征值等于 $1/4-s_a\cdot s_b$ 的期望，即

$$
\lambda_m=\frac{m+1}{2m},\qquad
\lambda_2=\frac34,\qquad \lambda_6=\frac7{12}.
\tag{24}
$$

在这两个占据槽上的 CAR 展平给出

$$
A^\dagger A w=B\lambda_m w.
\tag{25}
$$

(25) 的符号与归一化理由如下。在 $a,b$ 分别占据自旋 $\alpha,\beta$ 的基向量中，$A$ 的非零项必须在这两个选定槽各用补自旋。局部外积符号正是两个 epsilon 自旋补，至多相差一个只由选定槽位置决定的共同符号。因此，在 $A^\dagger A$ 中收缩未选自旋，得到 $B$ 乘以 $v$ 的二槽约化密度矩阵，再作转置与这些自旋补变换。实单态线在两种操作下均保持，其密度本征值是 (24)，遂得 (25)。这里 Hilbert–Schmidt 范数平方为 $B$ 的对象是 $A$ 的展平矩阵；相应 Gram 矩阵的迹为 $B$，不是 $2B$。此处因子二已包含于 $\|w\|^2=2$。

置 $u=Aw/\sqrt{B\lambda_m}$。则 $\|u\|^2=2$，$A^\dagger u=\sqrt{B\lambda_m}w$，而由粒子数得 $A^\dagger w=Au=0$。两个偶次产生多项式对易，故 $F^\dagger v=Aw/\sqrt B$。于是

$$
F^\dagger\omega=\frac{w+c u}{2},\qquad c=\sqrt{2\lambda_m}.
\tag{26}
$$

在归一化的 $w,u$ 基中，$h_0+2$ 为 $\left(\begin{smallmatrix}2&-c\\-c&2\end{smallmatrix}\right)$。(26) 在能量 $2-c,2+c$ 上的权分别为 $(1+c)^2/4,(1-c)^2/4$。粒子–空穴共轭给 $F\omega$ 相同的权：它把 $A$ 变为 $A^\dagger$，因为反转十六个生成元的代价为 $(-1)^{120}=1$；它把 $F^\dagger$ 变为 $-F$，并保持唯一基态线 (20)。产生与湮灭循环子空间的粒子数分别为 $2,18$ 和 $14,30$，故彼此正交。因此，这一个单态在单位系数下对 $\langle O\omega,T O\omega\rangle$ 的贡献是

$$
\frac12\left\{\frac{(1+c)^2}{2-c}+
                  \frac{(1-c)^2}{2+c}\right\}
 =2\frac{1+2c^2}{4-c^2}.
\tag{27}
$$

不同槽对之间没有交叉收缩。为在不丢弃相互作用通道的情况下证明这一点，施加槽相位环面 $c_{i\alpha}^\dagger\mapsto e^{i\theta_i}c_{i\alpha}^\dagger$，其中 $\sum_{i=1}^{16}\theta_i=0$。它保持 $h_0,\omega,T$。配对产生的特征标为 $e^{i(\theta_a+\theta_b)}$；不同无序槽对的特征标及其湮灭特征标在此环面上互不相同，因为其荷向量之差不可能为全一向量的倍数。对特征标平均即得正交性。因此，带符号 $P$ 的系数以模方进入，而非通过假定抵消或改变识别进入。

在 $\phi=(0,1)$ 时有两个轻子槽单态和六个夸克槽单态。将 $c^2=3/2,7/6$ 代入 (27)，得到

$$
\begin{aligned}
\langle O(\phi)\omega,T O(\phi)\omega\rangle
 &=\mathfrak a\,\|\phi\|^2,\\
\mathfrak a
 &=4\frac85+12\frac{20}{17}
   =\frac{1744}{85}=2R.
\end{aligned}
\tag{28}
$$

协变性将计算推广到每个方向与半径。这恰好重新推导了固定版本外源结果 [3] 中的零跃迁静态系数。这里只使用该响应计算中的站点有限矩阵收缩；不将任何外源、跃迁、体相或物理谱隙定理移用于新模型律。

## 5. 局部矩阵能量的全局下界 {#sec-ou-apph-quantum-radial-lower}

令 $E(s)$ 为 $h_0+sO((0,1))$ 中从 $-2$ 延拓的本征值。置

$$
\rho=\frac{\Delta}{64},\qquad
L_* =\frac{2\Delta}{\rho^4}
     =2^{25}\Delta^{-3}<2^{28}.
\tag{29}
$$

对复数 $|s|\le\rho$，扰动范数至多为 $\Delta/4$。在圆周 $|z+2|=\Delta/2$ 上，$h_0$ 的预解式范数至多为 $2/\Delta$，故加入该扰动后的 Neumann 级数收敛。由从零开始的连续变形，围道内谱投影的秩为一，从而定义一个解析本征值。正规矩阵 $h_0$ 受扰后的谱位于距 $\operatorname{spec}(h_0)$ 不超过扰动范数的区域：在这些圆盘外，同一预解式 Neumann 级数收敛。因此此围道内唯一的本征值满足 $|E(s)+2|\le\Delta/4$。

酉算子 $e^{i\pi N/2}$ 保持 $h_0$，使每个配对顶点反号，并保持 $\omega$。故 $E(s)$ 是偶函数。在零点对本征向量方程求导，并令修正与 $\omega$ 正交，得到一阶向量修正 $-T O((0,1))\omega$，再由 (28) 得二次能量系数 $-\mathfrak a$。在半径 $\rho$ 的圆周使用 Cauchy 系数界，对实数 $|s|\le\rho/2$ 得

$$
|E(s)+2+\mathfrak a s^2|
 \le\frac{\Delta}{4}\sum_{k=2}^\infty(|s|/\rho)^{2k}
 \le\frac{\Delta}{3\rho^4}s^4
 \le L_*s^4.
\tag{30}
$$

对这些实数 $s$，该分支是最低本征值：其余谱不低于 $-2+\Delta-16|s|$，而此分支至多为 $-2+16|s|$。对 $s\ge\rho/2$，初等下界 $h_0+O\ge-2-16s$ 已足够。事实上，$L_*(\rho/2)^3=16$，故在整个尾部 $L_*s^4\ge16s$。取 $r=s^2$，由协变性及这两个界，得到全局矩阵不等式

$$
h_0+O(\phi)\ge -2-2Rr-L_*r^2
\quad\text{for every }\phi\in\mathbb C^2.
\tag{31}
$$

(31) 没有遗漏大场或角向扇区。

## 6. 物理试探向量及其标量动能代价 {#sec-ou-apph-quantum-radial-trial}

先在标量 $L^2(G^4)$ 上单独考虑精确量子链路算子 $K+M$，记其最低能量为 $E_G$。紧性直接来自 (12) 与 $M$ 的有界性。它有归一化的不变标量基态向量 $\psi_G$。证明如下：对任一标量基态向量取绝对值，使用逐点弱梯度不等式 $|\nabla|f||\le|\nabla f|$。Rayleigh 商不会增大，故绝对值仍为基态向量。对全部顶点变换作平均后仍在同一本征空间，且不变、非零：其在概率 Haar 测度下的积分等于原非负向量严格为正的积分。将平均归一化即得所需向量。这不使用链路谱隙或弱磁近似，特别保留了绑定的磁项，而不求值或改变它。

对单站标量列 $\phi$，置

$$
W_1(\phi)=T O(\phi)\omega,\quad
\chi(\phi)=\frac{\omega-W_1(\phi)}{\sqrt{1+\|W_1(\phi)\|^2}},
\quad
\mathcal B=\frac{256}{\Delta^2},\quad
\mathcal D=\frac{4096}{\Delta^2}.
\tag{32}
$$

这是整个 $\mathbb R^4$ 上的光滑、逐点归一化函数，包括原点。其协变性精确成立：$\chi(W(k)\phi)=\Gamma(L(k))\chi(\phi)$，因为 $\omega,T$ 不变且 (17) 成立。它的费米宇称为偶。

令 $b_1(\phi)=\|W_1(\phi)\|^2\le\mathcal B r$。由 $(h_0+2)W_1=O(\phi)\omega$ 和 (28)，有 $\langle W_1,(h_0+2)W_1\rangle=2Rr$。还有 $\langle W_1,O(\phi)W_1\rangle=0$：以 $e^{i\pi N/2}$ 共轭保持 $\omega$，把 $W_1$ 变为 $-W_1$，把 $O$ 变为 $-O$。展开 Rayleigh 商，得到精确恒等式及所需上界

$$
\begin{aligned}
\langle\chi,(h_0+O(\phi))\chi\rangle
 &=-2-\frac{2Rr}{1+b_1(\phi)}\\
 &\le-2-2Rr+2R\mathcal B r^2.
\end{aligned}
\tag{33}
$$

$W_1$ 对四个实坐标中每一个的导数范数都至多为 $16/\Delta$。将范数至少为一的向量归一化，求导的代价至多为分子导数的两倍。因此

$$
\sum_{j=1}^4\|\partial_j\chi(\phi)\|^2
 \le4(32/\Delta)^2=\mathcal D.
\tag{34}
$$

这是完整 Euclidean 导数界，包含每个标量角向。不选择基态本征丛，不使用 Berry 规范补丁，也不假设非简并性。

以下给出显式径向局部化。对 $q\ge1$，令

$$
\eta(z)=(1-|z|)_+,
\qquad z=\sqrt q(qr-R),
\qquad
f_q(\phi)=\left(\frac{3q^{5/2}}{2\pi^2R}\right)^{1/2}\eta(z).
\tag{35}
$$

因 $R>10$，支集的半径严格为正。在四个实维度中，径向测度为 $\pi^2 r\,dr$。取 $w=qr$ 后，它变为 $\pi^2q^{-5/2}(R+z/\sqrt q)\,dz$。恒等式 $\int\eta^2=2/3$、$\int z\eta^2=0$ 证明 $\|f_q\|_2=1$。在其标量概率分布中，

$$
\mathbb E[(qr-R)^2]\le q^{-1},\qquad
\mathbb E[r^2]\le(R+1)^2q^{-2}.
\tag{36}
$$

又有 $|\nabla z|^2=4q^3r=4q^2w$ 及 $\int|\eta'|^2=2$，所以

$$
\int|\nabla f_q|^2
 \le \frac{12(R+1)^2}{R}q^2.
\tag{37}
$$

三角形函数属于型域，不需要逐点二阶导数。恒等式 $qr^2-2Rr=q^{-1}[(qr-R)^2-R^2]$ 表明，(36) 围绕的是规定半径，而非经变分优化后移动的半径。

定义联合向量

$$
\Psi_q(U,\phi)=\psi_G(U)
   \bigotimes_{x\in\Lambda}[f_q(\phi_x)\chi(\phi_x)].
\tag{38}
$$

$\chi$ 逐点归一化，$f_q\chi$ 则在对标量坐标积分后归一化，故 $\Psi_q$ 归一化。在固定站序下，这个张量积就是通常的有序 Fock 实现，所有局部向量的宇称均为偶。由 $\chi$ 的协变性、$f_q$ 的径向性及 $\psi_G$ 的不变性，得到 (13) 下的不变性。这在每个顶点核对了 Gauss 定律，而未施加单位列或固定半径约束。其链路能量恰为 $E_G$，因为物质因子不依赖链路，且其中的 $\chi$ 逐点归一化，标量因子的积分为一。

对实函数 $f_q$，对 $\|\chi\|^2=1$ 求导，得 $\|\nabla(f_q\chi)\|^2$ 的实交叉项为零。结合 (34)、(37)，每站动能代价至多为

$$
\kappa\left[\frac{12(R+1)^2}{R}q^2+\mathcal D\right]
 \le\left[\frac{12(R+1)^2}{R}+\mathcal D\right]q^{-2}.
\tag{39}
$$

结合 (33)、(36)、(39)，置

$$
\mathcal T=1+2R\mathcal B(R+1)^2
              +\frac{12(R+1)^2}{R}+\mathcal D.
\tag{40}
$$

含配对顶点的物理模型律之基态能量 $E_+$ 因而满足

$$
E_+\le E_G-8-\frac{4R^2}{q}
             +\frac{4\mathcal T+128\Delta}{q^2}.
\tag{41}
$$

此处跃迁只用 (16) 估计。即使不使用偶宇称站点乘积的跃迁期望为零这一事实，这个保守估计也足够。

## 7. 对每个物理基态密度矩阵的界 {#sec-ou-apph-quantum-radial-all-ground}

对 $q\ge4L_*$，置 $d=qr-R$。则

$$
\begin{aligned}
(q-L_*)r^2-2Rr
 &=\frac{d^2-R^2}{q}-L_*r^2\\
 &\ge\left(\frac1q-\frac{2L_*}{q^2}\right)d^2
          -\frac{R^2}{q}-\frac{2L_*R^2}{q^2}\\
 &\ge\frac{d^2}{2q}-\frac{R^2}{q}
                         -\frac{2L_*R^2}{q^2}.
\end{aligned}
\tag{42}
$$

第二行只用了标量不等式 $(d+R)^2\le2d^2+2R^2$，它对 $d$ 的两个符号都有效，包括 $r=0$ 边界。

使用完整空间上精确的链路下界 $K+M\ge E_G$、标量动能非负性、逐点矩阵界 (31) 及 (16)，在整个联合 Hilbert 空间上得到型不等式，故也在物理子空间上成立：

$$
\mathcal H_+\ge E_G-8-\frac{4R^2}{q}
 +\frac1{2q}\sum_x(qr_x-R)^2
 -\frac{8L_*R^2+128\Delta}{q^2}.
\tag{43}
$$

将 (43) 用于任意物理基态密度矩阵，并与物理变分上界 (41) 比较，得到

$$
\sum_x\mathbb E_\sigma[(qr_x-R)^2]
 \le\frac{8\mathcal T+16L_*R^2+512\Delta}{q}.
\tag{44}
$$

(1) 的常数足以控制右侧。事实上，

$$
10<R<11,\quad \tfrac12<\Delta<1,\quad
\mathcal B<1024,\quad\mathcal D<16384,\quad
L_*<2^{28}.
$$

在 (40) 中用 $2R<22$、$R+1<12$，得

$$
\mathcal T<1+22\cdot1024\cdot144+
                       \frac{12\cdot144}{10}+16384<2^{22}.
$$

因此

$$
8\mathcal T+16L_*R^2+512\Delta
 <2^{25}+2^{39}+2^9<2^{40}=C.
\tag{45}
$$

另有 $4L_*<2^{30}<Q$。(44)–(45) 对全部规定量词证明了 (2)。即使基态是混合态，环带示性函数的乘法也定义普通构型概率。在 (3) 的补集上，$|qr_x-R|>R/2$；对其平方使用 Markov 不等式即得 (4)。闭环带的边界点不会使此推论失效。

## 8. 只删除配对顶点 {#sec-ou-apph-quantum-radial-deletion}

保留 (6)–(14) 中全部内容，只按 (11) 删除 $O$。精确链路和站点下界以及同一跃迁范数给出

$$
\mathcal H_-\ge E_G-8+q\sum_x r_x^2-128\Delta q^{-2}.
\tag{46}
$$

对物理变分上界，使用 $\psi_G$、四个站点单态 $\omega$ 和归一化标量径向 Gaussian

$$
f_-(\phi)=(\pi s^2)^{-1}e^{-r/(2s^2)},\qquad s=q^{-1}.
$$

其密度满足 $\mathbb E r=2s^2$、$\mathbb E r^2=6s^4$，且 $\int|\nabla f_-|^2=2s^{-2}$。每站动能与四次势之和至多为 $2q^{-2}+6q^{-3}\le8q^{-2}$，其中 $q\ge1$。该向量在全部顶点都是物理的。加入同一保守跃迁界，得到

$$
E_-\le E_G-8+(32+128\Delta)q^{-2}.
\tag{47}
$$

对**任意**物理基态密度矩阵比较 (46)、(47)，得

$$
q\sum_x\mathbb E_{\sigma_-}r_x^2
 \le(32+256\Delta)q^{-2},
$$

即 (5) 的矩界。在 (3) 上，$(qr_x)^2\ge R^2/4$，故得概率界。由 $R>10$，已有 $Q>11520/R^2$。特别地，在 (4) 的整个显式范围内，含配对模型的环带概率至少为 $.9$，删除配对模型的概率至多为 $.1$。

参数窗口非空。例如，对 (4) 中任意 $q$，取 $\kappa=q^{-4}$、$t=\Delta/(2q^2)$ 即在窗口内。这个例子只说明非空性；估计对每个容许 $\kappa,t$ 都成立，包括容许的上端点和非零跃迁的两个符号。
:::

## 9. 边界、解释、输入与未解物理问题 {#sec-ou-apph-quantum-radial-scope}

证明不使用热力学或连续极限。一致性的含义是：沿**任意**满足 $q\to\infty$、$0<\kappa(q)\le q^{-4}$、$0<|t(q)|\le\Delta q^{-2}$ 的序列，以及任意选取的物理基态密度矩阵，(2) 的均方偏差都趋于零。不主张密度矩阵本身收敛或唯一。(2)、(5) 还分别给出环带概率趋于一和零。不与体积、温度、绝热动力学或标量取向交换极限。

全部估计包含 $r=0$、任意大的 $r$、简并物理基态空间及跃迁的两个符号。作为不等式，它们延伸到 $t=0$，虽然陈述的规定窗口特意要求跃迁非零。不主张 $\kappa=0$ 时基态存在，因为紧性用到了 $\kappa$ 的正性。正的 $q$ 囚禁场，而定理包含端点 $q=Q$。没有一个不等式依赖完整物理理论的严格谱隙。径向凸起在折角处具有弱导数，足以用于变分型论证。局部扰动证明的小场界与尾部界在 $\sqrt r=\rho/2$ 处重叠，因此也包含该边界。

选择机制是实际相互作用 CAR 配对响应 (28)。其能量下降 $-2Rr$ 与**正的**、裸二次项为零的四次势 $qr^2$ 竞争。(33)、(38) 将该下降转化为容许的联合量子上界；(31)、(43) 则防止物理态从其他区域获得足以逃避径向集中的能量收益。标量动能与局部化误差、有限矩阵余项和非零跃迁的能量贡献均由 $q^{-2}$ 阶控制。正是这一阶数给出 $q^{-1}$ 阶的缩放径向方差。链路问题通过其精确能量 $E_G$ 抵消，而非将链路替换为经典背景。

(38) 的标量–费米子向量依赖全部四个实标量坐标，采用协变形式而非规范固定。在每个局部 Gauss 变换下，标量与物质的变换因子抵消。其 Euclidean 导数界包含角向能量。因此，证明并未把外源极小曲面提升为物理波函数，也未假设整个 Gauss 不变基态带。观测量是 $\|\phi_x\|^2$，不是规范变的一点 Higgs 期望。事实上，此处一阶矩存在，而弱双重态没有不变向量，故 Gauss 不变性迫使后者期望为零。

新增的 **MODEL** 输入是：带 Lebesgue 测度的完整非紧标量坐标；正 Euclidean 动能系数及其规定的 $q$ 窗口；裸二次项为零的谱四次势族 $a=q/32$；以及所列有限格盒的耦合和归一化选择。H.6 的单位配对换算、四个单位 Yukawa 耦合、$g=e_0^{-1}$ 和共同无量纲能量约定都是输入，不是从算术推导的测量值。Gauss 作用是 H.3 的显式标量扩充。不使用额外标量–规范势、拟合加性能量或负裸质量。$E_G$ 只作为保留算子的上下比较量出现，不是新参数。

若保持原制备不变，其半径仍由外部规定。裸 Mexican-hat 二次项在代数上可更便宜地施加期望半径，却会插入正要替代的负二次项或径向数据。这里在所述范围内，用量子化、配对驱动的径向分布替代该制备输入。其半径仍依赖可调的 **MODEL** 单位和耦合，不决定物理 Higgs 质量、电弱／Planck 层级或绝对能量标定。

因此，Q1 仍要求从主模型律得到共同阈值与规范匹配、测量的 Higgs 质量及绝对层级。Q2 仍要求相互作用、局域、规范不变、无倍增的四维手征连续测度，以及该理论中的三代。Q3 仍要求物理味与混合预言、重模反馈以及保护质子的紫外系数。Q4 仍要求四维 Lorentzian 自旋二动力学、Newton 归一化和非循环的宇宙学常数。本论证中的 RH 输入没有产生任何这些场动力学步骤。它们仍是原来的 Q1–Q4 缺口，不改写成功标准。

## 10. 来源与证明范围 {#sec-ou-apph-quantum-radial-sources}

以下固定版本给出继承的模型律与比较所用的站点计算。本页已完整给出站点分块、配对响应、物理试探态、定义域及误差论证。

1. **H.3：精确电项、磁项、CAR、跃迁和全顶点 Gauss 定律。** [附录 H.3 英文版](https://github.com/the-omega-institute/trureturing-books/blob/d8305e5e983b682bcc5b543b0e6a5513f13a1bdc/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md)，“Ordered matter, electric normalization and Gauss law”，包括 Casimir 与不变投影条款。用于指定 (6)–(14)，而非将其有界扰动定义域移用于无界标量。
2. **H.6：带符号谱识别与单位配对顶点。** 同一固定版本的[附录 H.6 英文版](https://github.com/the-omega-institute/trureturing-books/blob/d8305e5e983b682bcc5b543b0e6a5513f13a1bdc/books/omega-unification/en/appendix-h-h16-spectral-higgs.md)，§§H.6.1–H.6.3，给出完整的 $H(\phi),X(\phi)$、带符号 $P$、合同变换、配对归一化及裸势。该节明确不选择场测度；这是此处需要新增标量模型律的范围差别。
3. **外源书面计算。** [Infrared external-Higgs response](https://github.com/the-omega-institute/trureturing-books/blob/f740c22cace47544d0f1b8ec544403d3e6c968b8/books/omega-unification/en/appendix-h-h16-infrared-response.md)，§1、§3，式 (3)–(5)、(14)–(20)。其跨半组单态本征值与零跃迁配对通道已在第 3–4 节重新推导；其外场体相／输运结果不是本页假设。
4. **物理基准。** 同一 H.3 固定版本的 [Omega Unification README 英文版](https://github.com/the-omega-institute/trureturing-books/blob/d8305e5e983b682bcc5b543b0e6a5513f13a1bdc/books/omega-unification/en/README.md) 中的问题与账本，给出 Q1–Q4 的范围，不作为动力学前提。

本页给出解析的完整书面证明（**ARGUED**），不是 Lean 内核验证。它不调用体相、聚类、Born–Oppenheimer 或绝热定理：有限矩阵解析估计在第 5 节证明，联合物理空间论证直接给出，而非从外源定理推断。常数是充分界，未作优化。其后可回到 [H.7 的联合制备](appendix-h-native-gauge-higgs-preparation.md)，区分这里的基态径向选择与那里仍由输入指定的制备。
