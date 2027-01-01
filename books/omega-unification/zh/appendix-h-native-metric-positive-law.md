# 具有内禀主几何与反射正性的有限规范–Higgs 律

能否在原有的坐标链路与完整单位 Higgs 柱上，构造一个有限程玻色概率律，同时实现五步 Weyl 几何的完整规范主张量、单位柱主张量、原 Wilson 与 Higgs 对齐路径的一致正隙，以及实际半格可观测代数上的反射正性？本文给出肯定答案。构造适用于下述全部斜周期格族、任意给定正半径和全部十六个实甲板特征。规范与单位柱的光滑场主张量分别为 $\Lambda^2G$ 与 $G$，其中 $G=I+ss^{\mathsf T}$、$s=(1,1,1,1)^{\mathsf T}$。证明同时处理两个固定接缝、闭半格的全部有界可观测代数和权重的硬零点。

问题的关键是把三个要求放在同一个非线性概率律中。完整 Weyl 代的内部迹固定内部生成元的相对代价，却不固定时空二平面之间的耦合。C339 的完整张量检验 [3, §3.3] 表明，六个独立坐标方格项不能产生所需的共享指标混合项。这里增加明确的坐标路径相互作用，使其面积张成所需收缩；选择保持该度量的坐标交换作为反射；再把实际跨缝权重写成紧支撑径向特征的内积。径向特征和抽象平移隙比较来自 C334 [1, §§2.2–2.5]，本文逐项验证它们在改变后的作用量和斜周期上所需的假设。C340 的矩形格量子响应 [4] 为不同的问题；本文不给它更换作用量或周期。

源文与证明：[§1, Main theorem；完整证明 §§2–7](https://github.com/the-omega-institute/trureturing-books/blob/bc4627e37a86e9c169b37a9bafe687c7298e458a/books/omega-unification/zh/appendix-h-native-metric-positive-law.md)。以下保留该源文的完整陈述与论证；形式化请求为 [4491](https://github.com/the-omega-institute/trureturing-requests/issues/4491)。

## 1. 场、几何与主定理

令 $a=e_1$、$b=e_2$、$c=e_3$、$d=e_4$，其中 $e_i$ 是原坐标基，并置

$$
\begin{aligned}
 w&=a+b,\qquad v=a-b,\qquad s=a+b+c+d,\\
 g&=I-ss^{\mathsf T}/5,\qquad G=g^{-1}=I+ss^{\mathsf T},\\
 \Gamma_M&=\mathbb Z(Mw)+\mathbb Z(Mv)+\mathbb Z(Mc)+\mathbb Z(Md),\\
 X_M&=\mathbb Z^4/\Gamma_M,\qquad M\in\mathbb Z,\quad M\ge9.
\end{aligned}
\tag{1}
$$

这是声明的斜周期族；四个周期生成元的行列式绝对值为 $2M^4$，故 $|X_M|=2M^4$。由于 $(ss^{\mathsf T})^2=4ss^{\mathsf T}$，$g$ 在 $s$ 方向的特征值为 $1/5$，在其三维正交补上为一，所以 (1) 中的逆成立，且 $\det g=1/5$。格距为 $h>0$ 时物理格为 $hX_M$。后面的有限概率结论不需要取 $h\to0$。

取 $G_6=S(U(3)\times U(2))$、$D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$。每条正坐标边 $(x,x+e_i)$ 上有一个独立变量 $U_{x,i}=(A_{x,i},B_{x,i})\in G_6$，表示从终点到起点的输运；反边用其逆，不增加变量。每个点有一个独立的 $n_x\in S^3\subset W$，并写 $\phi_x=r_xn_x$，其中 $r_x>0$ 任意给定。参考概率 $\lambda$ 恰为所有链路的概率 Haar 测度与所有点的完整圆球概率的独立乘积。特别地，$n_x$ 的相位没有被商掉。局部规范群 $G_6^{X_M}$ 作用为

$$
 U_{xy}\longmapsto k_xU_{xy}k_y^{-1},\qquad
 n_x\longmapsto W(k_x)n_x .
\tag{2}
$$

令 $r$ 交换坐标 $1,2$。它满足 $r^2=1$、$\det r=-1$、$rs=s$、$r^{\mathsf T}gr=g$ 及 $r\Gamma_M=\Gamma_M$。写

$$
 t(x)=x_1-x_2\pmod {2M},\qquad
 X_+=\{0\le t\le M\},\qquad X_-=\{M\le t\le2M\}.
\tag{3}
$$

端点 $2M$ 与 $0$ 相同。两条接缝 $t=0,M$ 逐点固定，因为 $rx-x=-t(x)v$ 是甲板向量当且仅当 $t=0$ 或 $M$。反射交换严格两半。场的反射为 $(rU)_{xy}=U_{rx,ry}$、$(rn)_x=n_{rx}$，反向边仍取逆。在原半径扇区中它是 $(r\phi)_x=(r_x/r_{rx})\phi_{rx}$，因而对任意给定半径都是保测度对合；只有 $r_x=r_{rx}$ 时才直接交换原柱。

令 $\mathcal A_+$ 为由 $X_+$ 中全部点方向和端点都在 $X_+$ 中的全部原始链路生成的复有界 Borel 函数代数。它包括接缝上的全部共享变量。定义 $\Theta F=\overline{F\circ r}$。实甲板特征 $\chi:\Gamma_M\to\{1,-1\}$ 的四个独立符号及其原五步算子在 §3 给出。

::: {.theorem #thm-ou-apph-native-metric-positive-law title="内禀主几何、一致隙与玻色反射正性" status="written-proof" proof="pf-ou-apph-native-metric-positive-law" source="§1, Main theorem" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4491"}

**主定理。** 置 $c_*=1/1000$、$d_*=c_*/32$。对每个整数 $M\ge9$、每组给定半径 $r_x>0$ 和每个实甲板特征，§2 的单一固定参数概率律有以下同时成立的性质。

1. 它在上述原场空间上局部规范不变，归一化满足 $0<Z<1$。其正密度集 $\Omega$ 恰为全部所列缺陷的严格截断集，且 $\operatorname{supp}\mu=\overline\Omega$。其中存在独立非平坦曲率与相对 Higgs 相位涨落的完整开集。
2. 在整个支撑上，质量恰为 $139/40$、第五步恰为 $T_5=(T_1T_2T_3T_4)^\dagger$ 的两个原 Wilson 块的最小绝对特征值满足 $\Delta>c_*/2$，沿原 Higgs 对齐路径的最小隙满足 $\gamma>c_*/4$，反足点距离至少为 $\sqrt{4-d_*^2}>0$。这些常数不依赖体积、半径或实特征，并覆盖支撑中所有可达截断边界。§3 的独立投影场、线性对偶与 Kato 相位约定完整保留。
3. 在一个原坐标系中，对所有内部生成元与全部二形式，规范光滑场主形式恰为 $\Lambda^2G$；对完整 $S^3$ 单位柱切空间，其二导数形式恰为 $G$，允许各扇区的正标量因子。§7 给出固定参数的局部 $h^4/h^2$ 次幂和求和余项；未缩放的 Higgs 代价一般不构成有限的联合连续作用量。
4. 对整个 $\mathcal A_+$，包括非规范不变函数与规范不变函数，两个接缝同时满足

$$
 \int (\Theta F)F\,d\mu\ge0\qquad(F\in\mathcal A_+).
\tag{4}
$$

该式延拓到半空间的 $L^2(\mu)$ 闭包，等号由 §6 的特征向量零条件精确刻画。

:::

::: {.proof #pf-ou-apph-native-metric-positive-law}

这是改变相互作用并声明斜周期后的新有限 **MODEL**。它保持原坐标链路、完整 $S^3$、$R_{16}=D^*\oplus\Lambda^2D\oplus\mathbf1$ 及使用这些变量的原费米场结构；不增加独立第五边、双倍场或平坦约束。证明依次给出完整概率律、原算子与相位约定、支撑和隙、径向特征、完整半格核积分及张量比较。

## 2. 完整的非线性有限程概率律

全部参数固定为

$$
\begin{aligned}
 K&=63,\qquad L_0=4K=252,\qquad u(z)=z-\log(1+z),\qquad C=u(L_0),\\
 w_q(z)&=(1-u(z)/C)_+^q\quad(z\ge0,\ q>0),\qquad y_+=\max(y,0),\\
 c_*&=1/1000,\quad J=\lceil32\pi/c_*\rceil,\quad
 a_*={c_*\over48J},\quad d_*={c_*\over32},\quad p=252 .
\end{aligned}
\tag{5}
$$

因此 $0\le w_q\le1$，在零处等于一，并恰在 $z\ge L_0$ 时为零。令 $\mathcal R=D^*\oplus\Lambda^2D$。范数 $\|M\|_{\rm HS}^2=\operatorname{Tr}(M^\dagger M)$ 不作维数归一化；没有下标的矩阵范数为算子范数。

一个坐标字由正负坐标步组成，$U(P;x)$ 是字 $P$ 从其终点到基点 $x$ 的有序输运。字的拼接包含后续路径的平移，$P^{-1}$ 是逆序反向字。对闭字 $L$ 和开字 $P$，以 $q_P$ 表示后者位移，定义

$$
\begin{aligned}
 \epsilon(L;x)&=\|\mathcal R(U(L;x))-I\|_{\rm HS},\\
 D(P;x)&=\|n_x-B(P;x)n_{x+q_P}\|,\\
 Q_a(L;x)&=-\log w_1(L_0\epsilon(L;x)/a_*),\\
 Q_d(P;x)&=-\log w_1(L_0D(P;x)/d_*),\qquad -\log0=+\infty .
\end{aligned}
\tag{6}
$$

数字 $i$ 表示正坐标步 $e_i$，$-i$ 表示其逆。令 $\mathcal C(A,B)=ABA^{-1}B^{-1}$，并取恰如下列字：

$$
\begin{aligned}
 L_{ij}&=(i,j,-i,-j)\quad(1\le i<j\le4),\\
 P_o&=(1,2,1,3,4,2),\qquad rP_o=(2,1,2,3,4,1),\\
 L_o&=P_o(rP_o)^{-1},\\
 C_w^+&=\mathcal C((1,2),(3,4)),\\
 C_3^+&=\mathcal C((3),(1,2,4)),\qquad
 C_4^+=\mathcal C((4),(1,2,3)),\\
 C_j^-&=rC_j^+\quad(j=w,3,4),\\
 H^+&=(1,2,3,4),\qquad H^-=(2,1,3,4).
\end{aligned}
\tag{7}
$$

两个 $H$ 字的位移均为 $s$。两个无量纲代价及概率为

$$
\begin{aligned}
 S_G=p\sum_{x\in X_M}\Big\{&\sum_{i<j}Q_a(L_{ij};x)+\tfrac12Q_a(L_o;x)\\
 &+\tfrac14[Q_a(C_w^+;x)+Q_a(C_w^-;x)]\\
 &+\tfrac12\sum_{j=3,4}[Q_a(C_j^+;x)+Q_a(C_j^-;x)]\Big\},\\
 S_H=p\sum_{x\in X_M}\Big\{&\sum_{i=1}^4Q_d((i);x)
       +\tfrac12[Q_d(H^+;x)+Q_d(H^-;x)]\Big\},\\
 W&=e^{-S_G-S_H},\qquad Z=\int W\,d\lambda,\qquad d\mu=Z^{-1}W\,d\lambda .
\end{aligned}
\tag{8}
$$

在零点，$W$ 的定义就是实际因子乘积；其指数为 $p,p/2,p/4$，即 $252,126,63$，没有无穷与零的未定义乘积。每个字最多用十二条原始边，有限程至多十二个坐标步，与 $M$ 无关。增加的模型输入恰为这些回路、开路径相互作用以及 (1) 的斜周期。

闭路径在规范变换下只共轭其输运；开路径失配被基点的共同酉矩阵左乘，故 (6) 不变。参考概率也不变，因而律规范不变。反射把 $L_o$ 变为其逆，把每个 $+$ 字变为 $-$ 字，并将坐标方格置换至相应方格或其逆。失配范数不变，所以 $W\circ r=W$，包括全部零因子。这也表明严格缺陷集及其闭包都反射不变。

## 3. 保留的五步场与行列式线相位

### 3.1 实甲板符号和原核

甲板群 (1) 的实特征由四个独立符号 $\chi_w,\chi_v,\chi_3,\chi_4$ 在 $Mw,Mv,Mc,Md$ 上的值确定。反射把这些生成元变为 $Mw,-Mv,Mc,Md$，而 $\chi_v^{-1}=\chi_v$，故全部十六个特征均不变。法向反周期扇区 $\chi_v=-1$ 与第四坐标热扇区 $\chi_4=-1$ 都允许，其余符号任意。这些是声明的斜甲板群特征；它们不是可独立指定的矩形坐标绕行符号，因为

$$
 2Me_1=Mw+Mv,\qquad 2Me_2=Mw-Mv,\qquad
 \chi(2Me_1)=\chi(2Me_2)=\chi_w\chi_v .
\tag{9}
$$

对 $R=D^*,\Lambda^2D$，用 $\ell^2(X_M,R;\chi)$ 表示满足 $f(x+\gamma)=\chi(\gamma)f(x)$ 的函数空间，范数为一个基本集上的计数范数。定义

$$
 T_i f(x)=R(U_{x,i})f(x+e_i),\qquad
 T_5=(T_1T_2T_3T_4)^\dagger .
\tag{10}
$$

在基本集上，这是带有同一甲板特征实符号的酉坐标置换；第五步带上该有序乘积诱导的全部符号。玻色输运本身不带这些符号。

令 $\sigma_1,\sigma_2,\sigma_3$ 为按下式固定的 Pauli 矩阵。在 $\mathbb C^4\otimes\ell^2(X_M,R;\chi)$ 上，原四自旋核恰为

$$
\begin{aligned}
 \sigma_1&=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
 \sigma_2=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
 \sigma_3=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\\
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(\sigma_1\otimes I,\sigma_2\otimes I,
       \sigma_3\otimes\sigma_1,\sigma_3\otimes\sigma_2),\\
 \chi_{\rm spin}&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 H_R^W&={61\over40}\chi_{\rm spin}\otimes I+
 \sum_{i=1}^5\left\{{\chi_{\rm spin}(v_i-I)\over2}\otimes T_i
                  +\mathrm{h.c.}\right\},\\
 \Delta(U)&=\min_{R=D^*,\Lambda^2D}\ \min_{\lambda'\in\operatorname{spec}H_R^W}|\lambda'| .
\end{aligned}
\tag{11}
$$

质量为 $139/40$，未改成独立第五边。$\chi_{\rm spin}$ 是反对易于各 $v_i$ 的 Hermitian 对合。前四个向量的实系数矩阵为 $I-(1-1/\sqrt5)ss^{\mathsf T}/4$，其平方恰为 $g$；加入其负和后，五向量 Gram 矩阵为 $(\delta_{ij}-1/5)_{i,j=1}^5$，特别地 $v_i^2=4I/5$。

完整代仍为 $R_{16}=D^*\oplus\Lambda^2D\oplus\mathbf1$。置 $P_R=(1+\operatorname{sign}H_R^W)/2$、$Q_R=(1+\chi_{\rm spin})/2$。若 $D_{\rm ov}=1+\chi_{\rm spin}\operatorname{sign}H_R^W$，则 $D_{\rm ov}P_R=Q_RD_{\rm ov}=2Q_RP_R$。原投影柱属于 $\operatorname{im}P_R$，独立的奇行属于 $(\operatorname{im}Q_R)^*$，不是柱的复共轭；在正交标架 $p_F,q_F$ 中，动能矩阵是 $q_F^\dagger D_{\rm ov}p_F$。惰性单态用其自由块。两个投影的秩不必相等，零模不能通过除以真空消去。

### 3.2 对齐、配对端点与线性对偶

取 $e_2=(0,1)^{\mathsf T}$。为区别于甲板向量，以下 $e_2$ 出现在弱柱公式中时指该弱基向量。保留 [2, (2)–(6)] 的全部约定：

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
 a'_x=(I_3,S(n_x)^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\qquad z=B'e_2,\\
 U'_\tau(xy)&=(A_{xy},\exp(\tau\log S(z))\operatorname{diag}(\det B',1)),
       \qquad 0\le\tau\le1,\\
 \gamma&=\min_{0\le\tau\le1}\Delta(U'_\tau),\\
 \mathscr L&=\bigotimes_{R=D^*,\Lambda^2D}
 [\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*],
       \qquad\det0=\mathbb C .
\end{aligned}
\tag{12}
$$

取主对数。端点 $\tau=0$ 固定弱基柱，$\tau=1$ 为对齐后的输入。令 $P_\tau=\bigoplus_{R=D^*,\Lambda^2D}(1+\operatorname{sign}H_R^W(U'_\tau))/2$、$Q=\bigoplus_RQ_R$；直和楔积顺序为 $D^*,\Lambda^2D$，各线之间用普通张量积。补入惰性单态时把它放在最后，并用固定自由配对体积。

实甲板符号保持原配对体积的代数原因如下。若 $\mathcal C$ 为坐标复共轭，则 $j_s=\gamma_2\gamma_4\mathcal C$ 反酉、平方为 $-I$，并与全部 $\gamma_i,\chi_{\rm spin},v_i$ 对易。确实，恰有第二与第四个 Clifford 矩阵为虚，其乘积为实、酉且平方为负单位，并恰与这两个矩阵反对易；与共轭复合便得到所述关系。对内积取第二槽线性的约定，Hermitian 对偶 $c_E:u\mapsto\langle u,\cdot\rangle$ 反酉并交织 $E,E^*$。平行端点的剩余群为

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\},\qquad
 F_0=V\oplus(\det V)^{-1},\qquad D=F_0\oplus\mathbb C e_2 .
\tag{13}
$$

有序轴给出 $F_0$ 的不变单位体积 $\Omega_0$。在

$$
 \mathcal R=(F_0^*\oplus\mathbf1^*)\oplus
                (\Lambda^2F_0\oplus(F_0\wedge e_2))
\tag{14}
$$

中，以 $u\wedge e_2\mapsto u$ 识别末项，按 Hermitian 对偶交换 $F_0,F_0^*$，共轭对偶单态，并定义 $j_2$ 作用在 $\Lambda^2F_0$ 上，使 $u\wedge j_2z=\langle z,u\rangle\Omega_0$。补集配对的定向符号给出 $j_2^2=1$，所以这些映射组成物质反酉对合 $j_m$。内积与体积不变，保证此对合与剩余群作用对易。逐点的 $\mathcal J=j_s\otimes j_m$ 满足 $\mathcal J^2=-I$。坐标置换及其甲板符号均为实，故 $\mathcal J$ 与端点平移、它们的原有序乘积、伴随及自旋系数对易。因此它保持 $P_0,Q$，无需矩形坐标分解。

在每个保持子空间取配对正交基 $u_1,\mathcal Ju_1,\ldots,u_l,\mathcal Ju_l$。任意两个这样的基之间的酉变换与 $\mathcal J$ 对易：非实特征值共轭成对，实特征空间维数为偶数，故行列式为一。有序楔积由此唯一给出单位体积 $p_0,q_0$；零秩时取一。它们可由局部配对正交化光滑选取，且每对有

$$
 \langle u,du\rangle+\langle\mathcal Ju,\mathcal Jdu\rangle
       =2\operatorname{Re}\langle u,du\rangle=0 .
\tag{15}
$$

因而端点正体积在行列式联络下平行。原 Kato 输运和截面为

$$
\begin{aligned}
 \dot K_\tau&=[\dot P_\tau,P_\tau]K_\tau,\qquad K_0=I,\\
 p_1&=(\mathop{\bigwedge}\nolimits^{\rm top}K_1|_{\operatorname{im}P_0})p_0,\\
 \sigma&=(a')^{-1}\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1,\qquad
 \nabla\sigma=i j\sigma .
\end{aligned}
\tag{16}
$$

这里 $p_1^\vee$ 是**复线性对偶**，不能换成绝对行列式。生成元反 Hermitian，故 $K_\tau$ 酉；由 $P\dot PP=0$ 和 $[[\dot P,P],P]=\dot P$，得 $K_\tau^\dagger P_\tau K_\tau=P_0$ 及 $P_\tau\dot K_\tau P_0=0$。有限维有隙谱投影由分离正负谱的固定围道光滑给出；常微分方程的存在唯一性及紧参数区间保证截面光滑。正秩保持偶数。规范变换后，对齐标架满足 $a'(kn)k=\ell a'(n)$，其中 $\ell$ 属于逐点剩余群，因为其弱块固定第二基柱且有指定行列式。弱对角因子按端点变换，特殊酉因子及其主对数在基点共轭，故整条路径由同一个剩余变换交织。它保留端点配对，并由输运唯一性保留 Kato 输运，所以 (16) 定义的截面保留原规范等变性。

为明确保留原标架导数，令 $\mathcal F=\rho((a')^{-1})$，$E=\mathcal F^\dagger d\mathcal F$，其中 $\rho$ 是两块的点作用。原相位联络写为

$$
 i j(A)=-\operatorname{Tr}(P_1E(A))
        -\int_0^1\operatorname{Tr}(P_\tau[\dot P_\tau,A P_\tau])\,d\tau .
\tag{17}
$$

这里 $A$ 是场方向导数，$E(A)$ 微分整个标架。对投影局部正交标架 $Z$，行列式联络为 $\operatorname{Tr}(Z^\dagger dZ)$，曲率为 $\operatorname{Tr}(P\,dP\wedge dP)$。端点场联络由 (15) 为零；沿时间积分曲率得到 (17) 的积分项。返回原标架增加 $\operatorname{Tr}(P_1E)$，而参考端的 $\operatorname{Tr}(QE)=0$，因为 $\det D^*=1$、$\det\Lambda^2D=(\det D)^4=1$。线性对偶使这两项均带负号。这说明保留的是原相位，不是它的模。

以上是有限维端点约定的代数适用性，不是新的矩形局部性定理、量子响应或费米反射定理。坐标交换改变 $T_1T_2$ 的顺序，故未证明其交织有序费米核或存在反射提升。平凡特征仍有惰性零模造成的真空比值问题。

## 4. 正归一化、开涨落与一致隙

### 4.1 支撑与硬边界

令 $\Omega$ 恰为 (8) 中每个闭字满足 $\epsilon<a_*$、每个开字满足 $D<d_*$ 的集合。由 (5)，$W>0$ 当且仅当在 $\Omega$ 中。单位链路与常方向给出 $W=1$；连续性给出一个 $W>1/2$ 的乘积邻域。每个非空 Haar 或圆球开集有正测度，因为其有限多个平移或旋转覆盖紧空间。所以 $Z>0$。又 $W\le1$；取一条链路弱块 $-I_2$、色块 $I_3$，方向均常数，则原始边失配为 $2>d_*$，并有正参考测度的零权邻域，故 $Z<1$。

连续性和参考概率的满支撑还给出

$$
 \operatorname{supp}\mu=\overline\Omega
 \subseteq\{\epsilon(L;x)\le a_*,\ D(P;x)\le d_*
                    \quad\forall x,L,P\}.
\tag{18}
$$

这里 $L,P$ 分别遍历 (8) 的闭字和开字，$x$ 遍历全部格点。闭包中每点的邻域与 $\Omega$ 相交于非空开集；闭包外则有零密度邻域。这证明等式。没有断言所有同时满足闭不等式的配置都可从严格集逼近。任一缺陷达到截断时权重为零，即使该点在支撑中。以下估计在右边整个闭集合上成立，因而覆盖全部可达边界。

为见独立涨落，从单位链路与常 $e_2$ 出发，将一条色链路改为 $\operatorname{diag}(e^{i\xi},e^{-i\xi},1)$，弱块保持 $I_2$。一个相邻方格的 $\mathcal R$ 缺陷为 $4\sqrt2|\sin(\xi/2)|$：对偶中有两个、外平方中有六个非平凡相位。同时独立地把一个点方向改为 $e^{i\psi}e_2$，相邻边失配为 $2|\sin(\psi/2)|$；从该点出发的 $n_x^\dagger B_{xy}n_y=e^{-i\psi}$ 检测相对相位。其他有限多个字的缺陷连续且在原点为零，故充分小的独立非零区间仍在 $\Omega$。严格截断和非零读数在完整开邻域中保持，包括非对角扰动。因此律保留非平坦曲率与完整相位，未选择平坦 holonomy 分布。

### 4.2 全角自由隙与抽象平移比较

以相位 $e^{i\theta_i}$ 代替四个平移，令 $\theta_5=-\sum_{i=1}^4\theta_i$，并以 $h(\theta)\ge0$ 表示以下平方的非负根。由 (11) 的 Clifford 关系，

$$
\begin{aligned}
 H(\theta)&=\chi_{\rm spin}(61/40-\sum_{i=1}^5\cos\theta_i)
             +i\chi_{\rm spin}\sum_{i=1}^5v_i\sin\theta_i,\\
 H(\theta)^2&=h(\theta)^2I,\\
 h(\theta)^2&=(61/40-\sum_{i=1}^5\cos\theta_i)^2
       +\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad
 \bar s=\tfrac15\sum_{j=1}^5\sin\theta_j,\\
 c_0&=\min_{\theta\in\mathbb T^4}h(\theta)>c_* .
\end{aligned}
\tag{19}
$$

最后一个严格定量界可直接证明 [1, §2.2]。若 $h\le e=1/1000$，则正弦偏离均值的绝对值之和至多 $\sqrt5e$，某个余弦绝对值大于 $(61/40-e)/5>3/10$。任意两个正弦相差至多 $2e$，平方相差至多 $4e$，故全部余弦绝对值大于 $\sqrt{9/100-4e}>2/7$。在正弦及其均值所张区间，反正弦导数至多 $7/2$。令 $\omega=\arcsin\bar s$，按余弦符号将每个角替换为 $\omega$ 或 $\pi-\omega$，适当选择模 $2\pi$ 代表后，总绝对误差小于 $8e$。若正余弦数为 $k$、$q=2k-5$，则某个整数 $j$ 满足

$$
 |q\cos\omega-61/40|<9e,\qquad
 |q\omega+(5-k)\pi-2\pi j|<8e .
\tag{20}
$$

第一式强制 $k=4$ 或 $5$。置 $\omega_*=(2\pi j-(5-k)\pi)/q$；第二式和 $|\omega|<\pi/2$ 只允许 $k=4$ 时的 $\pm\pi/3$，或 $k=5$ 时的 $0,\pm2\pi/5$。因此 $q\cos\omega_*$ 属于 $\{3/2,5,5(\sqrt5-1)/4\}$。每个值与 $61/40$ 距离均大于 $1/50$，末项可用 $\sqrt5>559/250$ 检查；而 (20) 与余弦的 Lipschitz 界给出距离小于 $17/1000<1/50$，矛盾。紧性遂给出 (19)。取前四角为 $\pi/3$，第五角为 $2\pi/3$，又得 $c_0\le1/40$。

在 (18) 上，原始方格使 $\|[T_i,T_j]\|\le a_*$。两条二步路径具有同一位移，因而同一甲板符号；其输运比是相应方格的共轭或逆。算子范数不超过相应块的 Hilbert–Schmidt 缺陷。这正是 C334 抽象比较所需的条件，不需要矩形周期分解。

为完整给出该比较，在 $\mathbb Z$ 上取归一化正弦窗 $\zeta(j)=\sqrt{2/(J+1)}\sin(\pi j/(J+1))$，$1\le j\le J$，其余为零，令 $\omega(n)=\prod_{i=1}^4\zeta(n_i)$。平方正弦求和得范数一，窗内递推给出

$$
 \|\zeta(\cdot+1)-\zeta\|_2
 =2\sin{\pi\over2(J+1)}\le{\pi\over J+1} .
\tag{21}
$$

在独立的辅助角环面上用概率 Haar 测度定义

$$
 (\mathcal I f)(\theta)=\sum_{n\in\mathbb Z^4}
       \omega(n)e^{-in\cdot\theta}T_1^{n_1}\cdots T_4^{n_4}f,
 \qquad (M_i u)(\theta)=e^{i\theta_i}u(\theta).
\tag{22}
$$

映射在自旋因子上作用为恒等。角特征正交性使 $\mathcal I$ 等距，即使不同整数指标落在同一个物理点。$\mathcal I T_i-M_i\mathcal I$ 的第 $n$ 个系数为

$$
 \omega(n)(T^nT_i-T^{n+e_i})+
       (\omega(n)-\omega(n+e_i))T^{n+e_i},\qquad
 T^n=T_1^{n_1}\cdots T_4^{n_4} .
\tag{23}
$$

将最右的 $T_i$ 移过至多 $(4-i)J$ 个因子，每次代价至多 $a_*$；对两项各用特征正交性和三角不等式，得到

$$
 \|\mathcal I T_i-M_i\mathcal I\|
 \le e_i:={\pi\over J+1}+(4-i)Ja_* .
\tag{24}
$$

伴随由恒等式 $\mathcal I T_i^\dagger-M_i^\dagger\mathcal I=-M_i^\dagger(\mathcal I T_i-M_i\mathcal I)T_i^\dagger$ 有相同界；四因子顺序替换及取逆给第五步误差至多 $\sum_i e_i$。一个正反跃迁对在左乘 $\chi_{\rm spin}$ 后为 $(v_i-I)D_+/2-(v_i+I)D_-/2$。在 $v_i$ 的每个特征空间，两个系数的绝对值之和为一，因为特征值为 $\pm2/\sqrt5$；故该对误差至多 $\max(\|D_+\|,\|D_-\|)$。五对求和即得

$$
\begin{aligned}
 \|\mathcal I H_R^W-H(\theta)\mathcal I\|
 &\le2\sum_{i=1}^4e_i
 ={8\pi\over J+1}+12Ja_*<c_*/2,\\
 \|H_R^W f\|&\ge
 \left(c_0-{8\pi\over J+1}-12Ja_*\right)\|f\|,
 \qquad \Delta(U)>c_*/2 .
\end{aligned}
\tag{25}
$$

严格性来自 $J+1>32\pi/c_*$、$12Ja_*=c_*/4$ 和 $c_0>c_*$。辅助窗无需放进物理格，因此常数对全部体积和实符号一致。惰性自由块的平移可同时对角化，故 (19) 也给它正 Wilson 隙；这不保证其投影动能或真空可逆。

### 4.3 原对齐路径的正余量

由 (18)，$\delta=\max_{x,i}D((i);x)\le d_*<1$。唯一第二柱为 $z$ 的 $SU(2)$ 矩阵满足 $B'=S(z)\operatorname{diag}(\det B',1)$，且

$$
 \|I-S(z)\|=\|e_2-z\|\le\delta,
 \qquad \min_{x,i}\|n_x+B_{x,i}n_{x+e_i}\|
       =\sqrt{4-\delta^2}\ge\sqrt{4-d_*^2}>0 .
\tag{26}
$$

主对数存在。若 $S(z)$ 特征角为 $\pm\vartheta$、$0\le\vartheta<\pi$，路径弱块距最终弱块为 $2\sin((1-\tau)\vartheta/2)\le\delta$。色块与弱行列式固定，所以只有 $W^*$、$V\otimes W$ 变化。每个原坐标平移变化至多 $\delta$，未改顺序的第五乘积通过逐项替换变化至多 $4\delta$。沿用跃迁对估计，得

$$
 \|H_R^W(U'_\tau)-H_R^W(U'_1)\|\le8\delta,\qquad
 \gamma>c_*/2-8d_*=c_*/4>0 .
\tag{27}
$$

还可保留原较强界 $\gamma\ge\Delta(U)-b(\delta)$，其中 $b(u)=4u(1+\sqrt{1-u^2/4})$。其二弦理由是：两个连续单位向量变化的弦长都至多 $\delta<1$ 时，每段实球面角至多 $2\arcsin(\delta/2)$；把外侧向量分别沿中间向量及其正交补分解，外侧夹角至多两角之和，故两步弦长至多 $2\delta\sqrt{1-\delta^2/4}$。将四个因子按 $(1,2),(3,4)$ 分组并取伴随，得第五步变化至多 $4\delta\sqrt{1-\delta^2/4}$，再加四个坐标步即得该界。本文的固定参数用 (27) 已足够。$\delta=0$ 时路径为常路径；路径本身不必留在 $\Omega$ 中。截断等号不影响 (25)、(27) 的严格正性。

## 5. 紧支撑径向特征，包括硬零点

本节完整给出 C334 径向构造 [1, §2.5, (18)–(20)]，以便随后对实际跨缝因子使用。要证的是：对每个实 $q\ge63$，$w_q(\|X-Y\|)$ 在 $\mathbb R^{119}$ 上是单位特征向量的内积。

先令 $63\le q\le126$、$m=60$，故 $119+2=2m+1$。写 $f=w_q$，并定义 $G_q(t)=-f'(t)/t$、$H_q(x)=-G_q'(\sqrt x)$；$G_q(0)$ 取右极限，径向函数均在相应上端点及其外取零。在 $0<t<L_0$，直接微分给出

$$
\begin{aligned}
 G_q(t)&={q\over C^q}{(C-u(t))^{q-1}\over1+t},\\
 H_q(t^2)&={q\over C^q}(C-u(t))^{q-2}B_q(t),\\
 B_q(t)&={q-2\over1+t}+{C-q+2+\log(1+t)\over(1+t)^2} .
\end{aligned}
\tag{28}
$$

所需导数符号为 $(-1)^jH_q^{(j)}(x)\ge0$，$0<x<L_0^2$、$0\le j\le61$。先看 $B_q$：其第二项的第 $j$ 阶导数乘 $(-1)^j$ 为

$$
 {(j+1)!\over(1+t)^{j+2}}
 \left(C-q+2+\log(1+t)-\sum_{i=2}^{j+1}{1\over i}\right),
\tag{29}
$$

空和取零。由 $e^K>1+K+K^2/2>1+4K$，得 $C>3K$，所以 $C-q+2>K+2>61$，括号严格为正；第一项也有相同交替符号。与 $\sqrt x$ 复合保持符号，因为一个含外层 $l$ 阶导数、总阶为 $j$ 的链式项，其平方根导数乘积符号为 $(-1)^{j-l}$。再令 $A(x)=C-u(\sqrt x)$，则 $-A'(x)=1/(2(1+\sqrt x))$，其导数也交替。$y^{q-2}$ 至六十一阶的导数非负，因为 $q-2\ge61$。链式与乘积法则遂给出所需符号。

在 $L_0^2$，$A$ 从左有简单零点。故 $H_q$ 及前六十阶导数的左极限均为零，六十一阶导数在该上端点附近**从左有界**。不需要零延拓在端点存在双侧六十一阶导数。Taylor 积分余项给出正测度表示

$$
 d\nu_q(y)=-{H_q^{(61)}(y)\over60!}\,dy\ge0
       \quad(0<y<L_0^2),\qquad
 H_q(x)=\int(y-x)_+^{60}\,d\nu_q(y) .
\tag{30}
$$

该测度在开区间具有连续密度，因而 $\sigma$ 有限，允许靠近零的总质量无穷。先在 $0<x<L_0^2$ 使用余项公式，再由单调收敛处理零端。由 $H_q(r^2)=-G_q'(r)$，在上端取零并用 Tonelli 得

$$
 G_q(t)=\int\left[\int_t^\infty(y-r^2)_+^{60}\,dr\right]d\nu_q(y) .
\tag{31}
$$

令 $I_y$ 为 $\mathbb R^{121}$ 中半径 $\sqrt y/2$ 球的指标，$\omega_{120}$ 为 $\mathbb R^{120}$ 单位球体积，且 $b_y(z)=\int_{\mathbb R^2}I_y(z,z')\,dz'$，$z\in\mathbb R^{119}$。两个此半径球、中心距 $t$ 的交体积等于 (31) 中括号乘 $\omega_{120}4^{-60}$：将相交球沿轴切片，两个球冠积分的轴变量从 $t/2$ 到 $\sqrt y/2$，再以 $r/2$ 代换即可。相离或相切时两边都为零。随后积分最后两坐标的相对位移并用极坐标，得到

$$
\begin{aligned}
 f(\|X-Y\|)&=\int_{\|X-Y\|}^\infty tG_q(t)\,dt\\
 &=\frac1{2\pi}\int_{\mathbb R^2}
 G_q(\sqrt{\|X-Y\|^2+\|z'\|^2})\,dz'\\
 &={4^{60}\over2\pi\omega_{120}}
 \int d\nu_q(y)\int_{\mathbb R^{119}}
             b_y(z-X)b_y(z-Y)\,dz .
\end{aligned}
\tag{32}
$$

全部被积项非负，Tonelli 及单调收敛保证端点与积分次序。对角值 $f(0)=1$，故最后一行就是一个复化 $L^2$ 特征空间的单位向量内积。球相切与相离公式包括 $\|X-Y\|\ge L_0$ 时的全部硬零点。对一般 $q\ge63$，取 $N=\lfloor q/63\rfloor$，则 $63\le q/N\le126$；将该指数的特征作 $N$ 重张量积便得到 $w_q$，不使用“任意分数幂保正定”的假设。跨缝实际只需 $q=126,252$。

$\mathcal R$ 的五个酉块为 $V^*,W^*,\Lambda^2V,V\otimes W,\det W$，维数 $3,2,3,6,1$。按各矩阵实虚部嵌入的实维数为 $2(9+4+9+36+1)=118$，补零进入 $\mathbb R^{119}$。对同端点路径 $A,B$，酉性给出

$$
 \|\mathcal R(U(A)U(B)^{-1})-I\|_{\rm HS}
       =\|\mathcal R(U(A))-\mathcal R(U(B))\|_{\rm HS} .
\tag{33}
$$

把特征输入乘 $L_0/a_*$，(32) 就精确适用于所需回路缺陷、完整表示和实际指数，包括全部零值。

## 6. 两个接缝上的完整混合反射不等式

坐标 $1,2$ 链路分别使 $t$ 增加一、减少一，坐标 $3,4$ 保持 $t$。故每条原始边均属于至少一个闭半格，没有边连接两严格半格。两半共享的变量恰为 $t=0,M$ 上的点方向及坐标 $3,4$ 链路。跨越反射面的原始链路集合为空，没有遗漏的跨边 Haar 积分。

仍须检查使用两严格半格变量的相互作用，不能由密度对称性推断正性。坐标 $12$ 方格写成 $(1,2)(2,1)^{-1}$；两条同端点路径的相对 $t$ 轮廓为 $[0,1,0]$ 和 $[0,-1,0]$，共同终点为 $x+w$。它恰在基点位于接缝时跨缝，实际权重为

$$
 w_{252}\!\left({L_0\over a_*}
       \|\mathcal R(U(1,2;x))-\mathcal R(U(2,1;x))\|_{\rm HS}\right).
\tag{34}
$$

这是两组独立半链路的非恒定核。奇回路的 $P_o,rP_o$ 轮廓分别为 $[0,1,0,1,1,1,0]$、$[0,-1,0,-1,-1,-1,0]$，共同终点 $x+2w+c+d$。它也恰在基点位于接缝时跨缝，实际核为

$$
 w_{126}\!\left({L_0\over a_*}
       \|\mathcal R(U(P_o;x))-\mathcal R(U(rP_o;x))\|_{\rm HS}\right).
\tag{35}
$$

在 $t=M$，正侧路径交换；核对称，公式仍成立。$M\ge9$ 排除这些字同时接触两个接缝或产生绕行退化。

其余原始方格的 $t$ 宽度至多一。每个 $C_j^+$ 的相对层数都在 $[0,1]$，每个 $C_j^-$ 都在 $[-1,0]$；$H^\pm$ 同样如此，原始边宽度也至多一。因此这些因子均不使用两严格半格的变量：在接缝处属一个闭半格，其他位置也完全落在一个闭半格。纯边界因子包括切向方格、切向 Higgs 边及任何完全由固定变量支持的因子。这列尽了 (8) 的所有相互作用，且从未把路径 holonomy 当成独立 Haar 变量。

将全部共享接缝变量记为 $b$，保留它们原有的 Haar／圆球乘积概率 $\lambda_0$。条件于 $b$ 后，其余原始变量分别具有独立乘积概率 $\lambda_+,\lambda_-$，反射把负半识别为正半。将非跨缝因子按反射对分给非负的 $W_+(b,z_+)$、$W_+(b,z_-)$，纯边界因子只计一次，记为 $W_0(b)$。将两个接缝上全部 (34)、(35) 的实际特征作张量积，记作单位向量 $\Phi_b(z)$。由于接缝端点逐点固定，负半路径的特征正是反射后的同一函数。于是未归一化密度逐点恰为

$$
 W_0(b)W_+(b,z_+)W_+(b,z_-)
           \langle\Phi_b(z_-),\Phi_b(z_+)\rangle .
\tag{36}
$$

该分解在任何因子为零时仍逐点成立。对任意 $F\in\mathcal A_+$，Fubini 与 Hilbert 空间积分给出

$$
 Z\int(\Theta F)F\,d\mu
 =\int W_0(b)\left\|
       \int W_+(b,z)F(b,z)\Phi_b(z)\,d\lambda_+(z)
             \right\|^2d\lambda_0(b)\ge0 .
\tag{37}
$$

所有因子及 $F$ 有界；场空间是紧标准 Borel 空间的有限乘积。核连续，特征向量之差的平方范数由连续核给出，故可取可分特征张成空间并作 Hilbert 积分。边界变量只积分一次，点方向和两个接缝均包括在内；论证不要求 $F$ 规范不变。等号当且仅当内层向量对 $W_0\lambda_0$ 几乎所有的 $b$ 为零。$F=1$ 的归一化值为一。反射保持 $\mu$，因此 Cauchy–Schwarz 给出反射配对对 $L^2$ 范数的连续性；截断逼近将 (4) 延拓到半空间 $L^2$ 闭包。由此证明实际混合玻色反射正性，而不是作用量正性或 Hessian 正性。

## 7. 完整内禀张量与受控光滑场比较

### 7.1 每个字的面积与局部余项

时空始终采用 (1) 的原坐标框架。对总位移为零、步为 $q_1,\ldots,q_N$ 的有向多边形，定义面积双矢量

$$
 \mathcal A(L)=\tfrac12\sum_{\alpha<\beta}q_\alpha\wedge q_\beta .
\tag{38}
$$

开路径也用此和记录其多边形面积。$P_o$ 的该和为 $a\wedge b+a\wedge c+a\wedge d+\tfrac12c\wedge d$；交换 $a,b$ 后相减，得奇回路面积。交换子字中，弯边的内部面积与其平移逆边抵消，剩下两位移的外积。因此完整面积列表为

$$
\begin{aligned}
 \mathcal A(L_{ij})&=e_i\wedge e_j,\\
 \mathcal A(L_o)&=2a\wedge b+a\wedge c+a\wedge d-b\wedge c-b\wedge d
                    =v\wedge s,\\
 \mathcal A(C_w^\pm)&=w\wedge(c+d)=w\wedge s,\\
 \mathcal A(C_3^\pm)&=c\wedge(w+d)=c\wedge s,\\
 \mathcal A(C_4^\pm)&=d\wedge(w+c)=d\wedge s .
\end{aligned}
\tag{39}
$$

平移一个字保持它的面积系数；若连接不恒定，主曲率在**平移后的基点**取值。将该值改回相距 $O(h)$ 的原基点，差为 $O(h)$，乘 $h^2$ 后已包含在以下 $O(h^3)$ 余项中。

本节在采样公式中用 $x$ 表示物理基点，原整数格点及字不变。在固定光滑斜环面上，取一致有界的 $C^2$ Hermitian 块连接 $A$，满足 $\operatorname{tr}_D A=0$，以及一致有界的 $C^2$ 完整单位柱 $n$。按 $\partial+iA$ 的精确坐标输运采样。有限字长度固定，分段输运乘积展开至二阶给出

$$
\begin{aligned}
 U(L;x)&=I+ih^2F_A(\mathcal A(L))(x)+O(h^3),
       \qquad F_A=dA+iA\wedge A,\\
 n_x-B(P;x)n_{x+hq_P}&=-hD_{q_P}n(x)+O(h^2),
       \qquad D_i n=\partial_i n+iA_{W,i}n .
\end{aligned}
\tag{40}
$$

闭字的一阶项因总位移零而抵消，导数项求和给有向面积，乘积中的交换子给同面积上的 $i[A_i,A_j]$。分段积分 Taylor 余项和有限乘积余项由同一 $C^2$ 界控制为 $O(h^3)$。开路径的一阶和仅取决于总位移。周期边界可用局部提升处理，故这些估计在全部采样点一致成立。

对实 Hermitian 生成元，定义无自旋或分支重数的内部迹配对

$$
 \mathcal B(X,Y)=\operatorname{Tr}_{\mathcal R}(X_{\mathcal R}Y_{\mathcal R})
                    =4\operatorname{Tr}_D(XY) .
\tag{41}
$$

确实，若 $X$ 的五个特征值为 $x_i$ 且和为零，对偶给 $-x_i$，外平方给 $x_i+x_j$，所以平方和为 $\sum_i x_i^2+\sum_{i<j}(x_i+x_j)^2=4\sum_i x_i^2$；极化得 (41)。惰性单态贡献零。

由于 $u(z)=z^2/2+O(z^3)$，(6) 在小缺陷处展开为

$$
\begin{aligned}
 Q_a&={L_0^2\over2Ca_*^2}\epsilon^2+O(\epsilon^3),\qquad
 Q_d={L_0^2\over2Cd_*^2}D^2+O(D^3),\\
 Q_a(L;x)&={L_0^2\over2Ca_*^2}h^4
 \mathcal B(F_A(\mathcal A(L)),F_A(\mathcal A(L)))+O(h^5),\\
 Q_d(P;x)&={L_0^2\over2Cd_*^2}h^2\|D_{q_P}n\|^2+O(h^3) .
\end{aligned}
\tag{42}
$$

这些界包括主缺陷为零的情形及径向非解析三次项。任何固定有界光滑族在充分细采样时严格落在 $\Omega$ 内；这里没有在截断边界作展开。

### 7.2 所有二平面与完整单位柱

对任意内部值交替二张量 $F$，记 $\|F\|_{\mathcal B}^2=\sum_{i<j}\mathcal B(F_{ij},F_{ij})$，并以相同配对定义 $\|F(u,z)\|_{\mathcal B}^2$。由 (8)、(39) 的精确权重，规范局部主形式为

$$
\begin{aligned}
 Q_G(F)&=\|F\|_{\mathcal B}^2+\tfrac12\|F(v,s)\|_{\mathcal B}^2
          +\tfrac12\|F(w,s)\|_{\mathcal B}^2
          +\|F(c,s)\|_{\mathcal B}^2+\|F(d,s)\|_{\mathcal B}^2\\
 &=\|F\|_{\mathcal B}^2+\sum_{i=1}^4\|F(e_i,s)\|_{\mathcal B}^2\\
 &=\sum_{i<j,\ k<l}(G_{ik}G_{jl}-G_{il}G_{jk})
                      \mathcal B(F_{ij},F_{kl}) .
\end{aligned}
\tag{43}
$$

第二行由 $v=a-b,w=a+b$ 的平行四边形恒等式得到。最后一行直接展开 $G=I+ss^{\mathsf T}$ 的二阶子式：两个秩一因子的乘积相消，其余两个交叉项恰为与 $s$ 的收缩。这是对每个内部生成元、每个二形式的整个 $\Lambda^2G$，没有添加在可分解二形式上不可见的四形式。其二平面对角元为三，共享指标项为所需的有符号一，不相交平面项为零。

特别地，在一个内部方向上令 $F=k\wedge\alpha$，则去除内部正因子后的形式为

$$
 (k^{\mathsf T}Gk)(\alpha^{\mathsf T}G\alpha)
             -(k^{\mathsf T}G\alpha)^2 .
\tag{44}
$$

$G$ 正定，故 $k\ne0$ 时该式的核恰为 $\alpha\parallel k$；这是对规范等价 $\alpha\mapsto\alpha+\lambda k$ 的完整物理商形式，不是单偏振比较。

两个 $H$ 字位移同为 $s$，各半权重之和为一。因此单位柱局部主形式恰为

$$
 q_G(Dn)=\sum_i\|D_i n\|^2+\Big\|\sum_iD_i n\Big\|^2
       =\sum_{i,j}G_{ij}\operatorname{Re}\langle D_i n,D_j n\rangle .
\tag{45}
$$

它作用于完整三实维 $S^3$ 切空间，包括相对相位方向 $in$，并通过 $Dn$ 包含破缺规范分量与柱的耦合。这里没有射影化，也没有舍去任何偏振。

### 7.3 正确的格距次幂与限界

固定 $M_0\in\mathbb Z$、$M_0\ge9$，对正整数 $n$ 取 $M=nM_0$、$h=1/n$。物理周期为 $M_0w,M_0v,M_0c,M_0d$，坐标体积 $2M_0^4$。对有界 $C^1$ 密度，逐个格胞比较函数与其采样值给出 $h^4\sum f=\int f\,d^4x+O(h)$；格胞的缩放直径一致受控。置

$$
 \kappa_G={pL_0^2\over Ca_*^2},\qquad
 \kappa_H={pL_0^2\over Cd_*^2} .
\tag{46}
$$

将 (42) 的一致局部余项求和，得到

$$
\begin{aligned}
 S_G&={\kappa_G\over2}\int Q_G(F_A)\,d^4x+O(h),\\
 S_H&={\kappa_H\over2h^2}\int q_G(Dn)\,d^4x+O(h^{-1}),\\
 h^2S_H&={\kappa_H\over2}\int q_G(Dn)\,d^4x+O(h) .
\end{aligned}
\tag{47}
$$

规范局部余项 $O(h^5)$ 乘 $O(h^{-4})$ 个点给 $O(h)$；柱的 $O(h^3)$ 给 $O(h^{-1})$。这解释了实际固定参数律的不同次幂。若柱积分严格为正，未缩放的 $S_H$ 按 $h^{-2}$ 发散；若积分为零，非负性、光滑性和 $G$ 正定强制 $Dn=0$，精确输运使全部开路径失配为零，故 $S_H=0$。不能把 (47) 当成不经标量耦合选择的有限联合连续作用量。

在度量体积 $dV_g=d^4x/\sqrt5$ 中，两积分的被积式同乘常数 $\sqrt5$；时空张量仍为 $\Lambda^2G,G$。没有度量平均、场依赖时空变换、动量依赖映射或分扇区坐标系。$k=0$ 时两个齐次导数符号均为零，不在该点断言商逆。这里只在有界光滑族上控制经典采样比较；没有交换概率测度、热力学或 Lorentzian 极限。至此主定理的四项均已证明。

:::

## 8. 数学作用与物理边界

构造给出了有限玻色前提的存在性：同一实际局部概率律同时支持原有谱域、完整内禀主几何和兼容反射。它通过增加混合回路相互作用满足 C339 的必要张量条件，保留了原六方格作用量的障碍 [3]；它没有把该作用量重新解释为已具共同度量。C334 的径向特征与抽象移位隙被用于它们实际适用的维数、指数和交换子假设。C340 [4] 的矩形真空响应渐近式没有被移植到此新律或斜周期。此处不作优先权或穷尽既有构造的断言。

玻色反射正性没有给出费米反射正性、正费米行列式或连续费米反射提升；也没有给出带电镜像退耦、相互作用手征连续测度、被选择的作用量与真空、绝对尺度、物理质量、跑动耦合或味数据。联合概率连续极限、热力学极限、Lorentzian 重建和引力动力学仍开放。原有费米反射障碍保持其指定类别；既有尺度选择及极限问题的未决范围不变。本证明不使用 RH；即使将 RH 作为非平凡零点的临界线位置输入，也不能由此增加计数、重数或物理定律。共同作用量的四问状态仍为 **4/4 MODEL，0/4 first principles**。

## 文献与来源

1. Auric 与 Lexa，*Omega Unification*，C334，*A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap*。[原始源文，定理 1 与证明 §§2.1–2.6](https://github.com/the-omega-institute/trureturing-books/blob/053bcfaae2a67da4f81a8166fd7d5b632ccc7047/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md)；本文所用[固定版本的 §§2.2–2.5，特别是 (11)–(14)、(18)–(20)](https://github.com/the-omega-institute/trureturing-books/blob/1eaec702bd93f5fcbe0537356d9a1f7e1358a89a/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md)。使用其全角定量隙、抽象移位比较和紧支撑径向特征，本文重给完整所需证明。
2. Auric 与 Lexa，*Omega Unification*，*Exponential locality of the Higgs measure current on the five-step Weyl determinant line*。[原始源文 §1、证明 §§2–4](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)；[固定版本](https://github.com/the-omega-institute/trureturing-books/blob/1eaec702bd93f5fcbe0537356d9a1f7e1358a89a/books/omega-unification/en/appendix-h-native-higgs-current-locality.md)。用于原有序核、独立投影场、配对端点、线性对偶、Kato 输运及标架导数约定；不以其矩形局部性结论替代本文论证。
3. *Omega Unification*，C339，*A sharp obstruction to a common metric for coordinate plaquettes and five-step Weyl fields*，[固定原始源文 §1、§3.3](https://github.com/the-omega-institute/trureturing-books/blob/d2fc2f2dbcbfcec0629edf8b638fc4384377668b/books/omega-unification/en/appendix-h-native-principal-geometry.md)。用于完整规范商张量及共享指标混合项的检验。
4. *Omega Unification*，C340，*Vacuum polarization of the ordered five-step Weyl field*，[固定原始源文 §1](https://github.com/the-omega-institute/trureturing-books/blob/a9662cc7f99648127ef94423a2a7d1a2ed6cf8c4/books/omega-unification/en/appendix-h-native-weyl-quantum-response.md)。用于区分矩形原律的量子响应与本文的有限玻色构造；不作为改变周期后响应或费米正性的依据。
