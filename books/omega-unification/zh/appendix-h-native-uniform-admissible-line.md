# 原生相对行列式线的一致容许域 {#sec-ou-apph-native-uniform-admissible-line}

[H.4.5](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes) 的实际轻模体积线，在一个与有限周期格体积无关的严格容许域上，具有光滑的全格点群等变单位截面；同一个域还使质量为 $139/40$ 的原生有序算符具有一致的绝对谱隙。下面保留原算符和完整的 $R_{16}$，在任意含幺 C*-代数中证明所需的一致比较，而不是把固定格问题换成最终足够细格上的断言。

证明使用两个已有输入：原生自由符号的整系数 K-类计算在第 3 节重现；普通四方向完整一代的等变截面定理在第 6 节按其准确范围引用，并逐项匹配自旋、互补空间、物质对偶及边界特征标。第 4 节给出一致比较；这一比较不使用连续指数定理。

## 1. 数据与主定理

令 $\Lambda\subset\mathbb Z^4$ 为任意满秩子群，并令

$$
 \Gamma=\mathbb Z^4/\Lambda,\qquad
 G=S(U(3)\times U(2)),\qquad K=G^\Gamma.
 \tag{1}
$$

所有坐标边都沿原方向 $e_1,e_2,e_3,e_4$，不改变格基。固定任意特征标 $\eta:\Lambda\to U(1)$。有限格点空间可实现为 $\mathbb Z^4$ 上满足 $f(x+\lambda)=\eta(\lambda)f(x)$ 的函数，范数按任意一组陪集代表求和定义。也可选取代表，将其实现为有限直和，在跨界边上放置标量相位。这两种描述酉等价。所有物种，包括惰性物种，使用同一个特征标。

记 $D=\mathbb C^3\oplus\mathbb C^2$ 为定义表示，置

$$
 E_c=D^*\oplus\Lambda^2D,\qquad
 E=E_c\oplus\mathbf1=R_{16},\qquad
 V=\ell^2_\eta(\Gamma,E).
 \tag{2}
$$

考虑参数族时，$D$ 和 $E$ 也表示相应的关联丛。链路 $U_i(x)\in G$ 表示从 $x+e_i$ 到 $x$ 的输运。对酉系数表示 $F$，四个酉移位为

$$
 (T_i^Ff)(x)=F(U_i(x))f(x+e_i).
 \tag{3}
$$

式 (3) 已计入特征标。对 $F=E$ 省略上标，并严格按下列次序定义

$$
 T_5=(T_1T_2T_3T_4)^*.
 \tag{4}
$$

使用 Pauli 矩阵 $X,Y,Z$，固定

$$
 \begin{split}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
   &=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4
       =\operatorname{diag}(-1,1,1,-1),\\
 A&=I_4-\frac{1-1/\sqrt5}{4}J_4,\\
 v_j&=\sum_{\mu=1}^4\gamma_\mu A_{\mu j}\quad(j\le4),
 \qquad v_5=-\sum_{j=1}^4v_j.
 \end{split}
 \tag{5}
$$

其中 $J_4$ 的各项均为一。所研究的算符作用在 $\mathbb C^4\otimes V$ 上：

$$
 H(T)=\frac{61}{40}\chi\otimes I+
 \sum_{j=1}^5\left(
     \frac{\chi(v_j-I)}2\otimes T_j+
     \left(\frac{\chi(v_j-I)}2\otimes T_j\right)^*\right).
 \tag{6}
$$

其质量为 $139/40$，因为 $5-139/40=61/40$。定义

$$
 P=\mathbf1_{(0,\infty)}(H)=\frac{1+\operatorname{sign}H}{2},
 \qquad Q=\frac{1+\chi}{2}\otimes I_V.
 \tag{7}
$$

仅在有隙域上使用 $P$。行列式取实际轻模源的约定：

$$
 \mathcal L=\det\operatorname{Ran}Q
              \otimes(\det\operatorname{Ran}P)^*.
 \tag{8}
$$

特别地，式 (8) 既不是 $\det P$，也不是相反相对虚丛的行列式。轻模映射为 $2QP:P\to Q$，不删去它的零模。行列式指最高复外幂，约定 $\det0=\mathbb C$；直和使用固定外积次序。改变固定物种次序给出固定的行列式同构，不影响截面的存在性。

对坐标方面定义

$$
 U_{ij}(x)=U_i(x)U_j(x+e_i)U_i(x+e_j)^{-1}U_j(x)^{-1},
 \quad
 e_{ij}^D=\max_x\|I-D(U_{ij}(x))\|,
 \quad S_D=\sum_{i<j}e_{ij}^D.
 \tag{9}
$$

所有范数均为算子范数。令 $X_\sigma=\{U:S_D(U)<\sigma\}$，它是有限链路群乘积中的开不变子集。

::: {.theorem #thm-ou-apph-native-uniform-admissible-line title="原生轻模线的一致谱隙与等变单位截面" status="written-proof" proof="pf-ou-apph-native-uniform-admissible-line" source="Theorem 1" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/4574"}
存在数 $\sigma>0$ 和 $g>0$，与 $\Lambda,\Gamma,\eta,U$ 及 $X_\sigma$ 的分支无关，使得

$$
 |H(U)|\ge gI\qquad(U\in X_\sigma).
 \tag{10}
$$

在 $X_\sigma$ 上，式 (8) 的线具有光滑单位截面 $s_{\Gamma,\eta}$，满足

$$
 s_{\Gamma,\eta}(kU)=k\,s_{\Gamma,\eta}(U)\qquad(k\in K).
 \tag{11}
$$

结论在整个集合上成立，因而在每个分支上成立，不假设群作用自由。截面可以依赖固定特征标。对每个带有等变容许链路族的主 $K$-丛，相应关联截面也有定义，包括非平凡格点丛及 Borel 构造。构造所用恒等式都是整系数稳定丛恒等式，不舍弃任何挠类。
:::

这是书面证明，尚无匹配的 Lean 内核验证；形式化请求为 [4574](https://github.com/the-omega-institute/trureturing-requests/issues/4574)。

## 2. 已有来源与标准工具

以下来源固定了所用的计算与约定。

1. Auric 与 Lexa，《Omega Unification》，[“Integral family index of the ordered native five-step kernel”，第 1–8 节](https://github.com/the-omega-institute/trureturing-books/blob/320e9ccdcc988cb0fa902d11c300797adb115457/books/omega-unification/en/appendix-h-native-integral-family-index.md)。其中第 3–5 节给出自由类及固定光滑紧参数族的乘积／直和论证；其定理 1 不断言本页证明的一致固定格结论。这里完整重现所需自由计算。
2. 同书[第 7.2 节的普通等变截面定理](ch07-s02-lattice-weyl-and-taste-matching.md#ou-ordinary-wilson-index)，以及其[固定英文源文第 233–322 行](https://github.com/the-omega-institute/trureturing-books/blob/a825f06fc69bfa8d832024fd7168bdb47f6e1e55/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L233)：普通四方向、质量 $-1$ 的完整一代在 $S_W<1/5$ 上具有光滑的全格点群等变正谱行列式截面，容许任意周期／斜周期及固定公共标量特征标。那里包含紧参数族、非平凡格点丛、细分和下降的证明。普通自旋与移位的显式约定见[同一源文第 659–665 行](https://github.com/the-omega-institute/trureturing-books/blob/a825f06fc69bfa8d832024fd7168bdb47f6e1e55/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L659)。
3. [H.4.1 与 H.4.5](appendix-h-h16-common-sources.md) 固定式 (2)、(6)–(8)，并区分截面与 Kato 平行输运。
4. [“弱 Higgs 二重态与五步 Weyl 行列式线”](appendix-h-native-higgs-weyl-line.md) 给出下面使用的自旋共轭，以及在保持特征标不变时对实特征标的限制。其中的粗糙场障碍使用所报告的周期惯性数据，范围以该文为准；这些数值和该障碍都不是本证明的前提。

Kubota（[arXiv:2009.03570v1](https://arxiv.org/abs/2009.03570v1)）和 Yamashita（[arXiv:2007.06239v3](https://arxiv.org/abs/2007.06239v3)）的最终格指数定理不在这里被当作一致定理。[“反射正的规范–希格斯测度与五步 Wilson 算子的统一谱隙”，证明第 2.3 节](appendix-h-native-higgs-positive-weight.md) 已在其所述情形中给出定量的小交换子谱隙论证。这里采用与维数无关的 C*-代数证明；不宣称谱隙论证或标准工具的普遍新颖性。

使用连续泛函演算及以下标准整系数 C*-代数 K-理论事实：扩张中间项处的 $K_0$ 正合性，以及

$$
 K_0\!\left(\bigoplus_n B_n\right)=\bigoplus_nK_0(B_n),
 \tag{12}
$$

其中代数直和由范数趋零的序列组成，一般不含幺。我们不把 $K_0(\prod B_n)$ 识别为群的乘积。还使用 Bott 周期性 $\widetilde K^0(S^4)=\mathbb Z$ 及映射度在该群上的作用。这些正是原生来源列明的标准工具。下面显式构造其在等变丛上的应用，不由有理特征形式推断。

::: {.proof #pf-ou-apph-native-uniform-admissible-line}

## 3. 自由原生符号及其整系数 K-类

对四个交换标量相位 $t_j=e^{i\theta_j}$，定义 $t_5=(t_1t_2t_3t_4)^{-1}$，故 $\theta_5=-\sum_{j\le4}\theta_j$ 模 $2\pi$。式 (6) 的伴随项准确给出

$$
 h(\theta)=\chi\bigl(b(\theta)+i\sum_\mu\gamma_\mu F_\mu(\theta)\bigr),
 \quad b=\frac{61}{40}-\sum_{j=1}^5\cos\theta_j,
 \quad F=A\bigl((\sin\theta_j)_{j=1}^4-\sin\theta_5\,\mathbf1\bigr).
 \tag{13}
$$

因为 $(\chi v_j)^*=-\chi v_j$。五个矩阵 $a_0=\chi$、$a_\mu=i\chi\gamma_\mu$ 都是 Hermitian、无迹、两两反交换的对合。因此

$$
 h^2=(b^2+|F|^2)I_4.
 \tag{14}
$$

$A$ 的特征值为 $1,1,1,1/\sqrt5$，故 $F=0$ 当且仅当五个正弦相等。取具有该正弦的 $t\in[-\pi/2,\pi/2]$，设五个角中有 $k$ 个为 $\pi-t$，其余为 $t$，均模 $2\pi$。闭合条件与余弦和为

$$
 (5-2k)t+k\pi=0\pmod{2\pi},\qquad
 \sum_j\cos\theta_j=(5-2k)\cos t.
 \tag{15}
$$

当 $k\ge2$，后一个和至多为一。当 $k=1$，$t$ 仅容许取 $\pm\pi/3$，该和为 $3/2$；这些情形均有 $b>0$。当 $k=0$，可能值为 $t=0,\pm2\pi/5$，余弦和为 $5$ 与 $5(\sqrt5-1)/4$。两者都大于 $61/40$，因为 $50\sqrt5>111$，故 $b<0$。端点 $t=\pm\pi/2$ 不满足闭合条件。因此 $b$ 与 $F$ 不同时为零。紧性给出固定正数

$$
 \delta=\min_{\theta\in\mathbb T^4}\sqrt{b^2+|F|^2}>0.
 \tag{16}
$$

另行定义参照符号

$$
 h_o(\theta)=\chi\left(3-\sum_{j=1}^4\cos\theta_j
                        +i\sum_{j=1}^4\gamma_j\sin\theta_j\right).
 \tag{17}
$$

它将作用于相同的四个原移位，不替代式 (6)。令 $r_j=1-\cos\theta_j\ge0$，其标量范数平方为

$$
 (\sum_jr_j-1)^2+\sum_j(2r_j-r_j^2)
       =1+2\sum_{i<j}r_ir_j\ge1.
 \tag{18}
$$

两个正谱符号的秩都为二：各矩阵无迹，平方为严格正标量，故两个可能特征值的重数相等。令 $p=\mathbf1_{(0,\infty)}(h)$、$p_o=\mathbf1_{(0,\infty)}(h_o)$、$q=(1+\chi)/2$。现在验证整系数恒等式

$$
 [p]-[q]=3([p_o]-[q]),\qquad
 [p]+4[\mathbf1]=3[p_o]\quad\hbox{in }K^0(\mathbb T^4).
 \tag{19}
$$

将式 (13)、(17) 的系数向量归一化为 $n,n_o:\mathbb T^4\to S^4$，使用环境坐标次序 $(b,F_1,F_2,F_3,F_4)$。南极处的 $F$ 坐标图具有负的边界定向。$n$ 的三个原像中，前四个角都等于 $t=0,\pm2\pi/5$。在那里

$$
 dF=\cos t\,A(I+J_4)d\theta,\qquad
 \det\bigl(\cos t\,A(I+J_4)\bigr)=\sqrt5\cos^4t>0.
 \tag{20}
$$

归一化在该极点乘以正标量。因此每个原像的局部度为 $-1$，故 $\deg n=-3$。对 $n_o$，南极只有零点这一个原像，动能导数为正，故 $\deg n_o=-1$。

在 $S^4$ 上令 $p_S(x)=(1+\sum_{\mu=0}^4x_\mu a_\mu)/2$、$\alpha=[p_S]-[q]\in\widetilde K^0(S^4)$。则 $p=n^*p_S$、$p_o=n_o^*p_S$。因 $S^4$ 为 3-连通，从四维 CW 复形 $\mathbb T^4$ 到 $S^4$ 的映射由其整系数 $H^4$ 类，即映射度分类。这来自逐胞延拓障碍：低维无障碍，四维系数为 $\pi_4(S^4)=\mathbb Z$。令 $d_3:S^4\to S^4$ 的度为三，便有 $n\simeq d_3\circ n_o$。由夹缩再折叠的代表及约化 K-理论的可加性，度三映射在约化复 K-理论上作用为乘三；等价地，这是度在 Bott 群上的作用。拉回 $\alpha$ 即得式 (19)。特别地，式 (19) 不是有理 Chern 特征恒等式。

## 4. 任意近交换酉元的一致比较

对四个酉元 $u_1,\ldots,u_4$，允许它们属于任意含幺 C*-代数 $B$。令 $u_5=(u_1u_2u_3u_4)^*$，按式 (6) 定义 $H(u)\in M_4(B)$，并定义

$$
 H_o(u)=\chi\left(3I-\sum_{j=1}^4\frac{u_j+u_j^*}{2}
                         +\sum_{j=1}^4\gamma_j\frac{u_j-u_j^*}{2}\right).
 \tag{21}
$$

它们均自伴。公式只含固定有限个自旋系数和酉词，故有与 $B$ 无关的一致范数界。

**一致比较引理。** 存在仅依赖式 (5)–(6)、(21) 的 $\varepsilon_*>0$，使每个含幺 $B$ 及每组满足

$$
 \max_{i<j}\|[u_i,u_j]\|<\varepsilon_*,
 \tag{22}
$$

的上述酉元，其两个算符的绝对谱隙分别至少为 $\delta/2$、$1/2$，且正投影 $P(u),P_o(u)$ 满足

$$
 [P(u)]+4[1_B]=3[P_o(u)]\quad\hbox{in }K_0(B).
 \tag{23}
$$

先假设不存在同时保证两个谱隙的一致交换子阈值。对每个 $n$ 选取含幺 $B_n$ 和元组 $u_{j,n}$，使交换子小于 $1/n$ 而至少一个谱隙结论失败。构造

$$
 \mathcal A=\prod_n B_n,\qquad
 \mathcal I=\bigoplus_nB_n=\{(b_n):\|b_n\|\to0\},\qquad
 \mathcal D=\mathcal A/\mathcal I,
 \tag{24}
$$

记商映射为 $\pi$，矩阵上也用此记号。像 $w_j=\pi((u_{j,n})_n)$ 是准确交换的酉元。因此存在含幺 *-同态

$$
 \Phi:C(\mathbb T^4)\to\mathcal D,\qquad \Phi(t_j)=w_j.
 \tag{25}
$$

商中准确保留有序定义：

$$
 \pi((u_{5,n})_n)=(w_1w_2w_3w_4)^*.
 \tag{26}
$$

由有限公式直接有 $\pi((H(u_n))_n)=\Phi(h)$、$\pi((H_o(u_n))_n)=\Phi(h_o)$。它们在商中的谱分别避开 $(-\delta,\delta)$、$(-1,1)$。为将此转为坐标谱隙，取连续实函数 $f$，在 $[-\delta/2,\delta/2]$ 上等于一，在 $(-\delta,\delta)$ 外为零。式 (24) 中的泛函演算给出

$$
 \pi((f(H(u_n)))_n)=f(\Phi(h))=\Phi(f(h))=0.
 \tag{27}
$$

故 $\|f(H(u_n))\|\to0$。若所述闭中间区间内有谱点，该范数至少为一，故所有充分大的 $n$ 都无此谱点。用 $1/2,1$ 对 $H_o$ 作同样论证。两个谱隙结论于所有充分大的 $n$ 同时成立，与每个元组的选择矛盾。因此存在公共正谱隙阈值 $\varepsilon_g$。

再假设式 (23) 不存在进一步的正阈值。选取 $B_n,u_{j,n}$，使交换子小于 $\min(\varepsilon_g/2,1/n)$ 而式 (23) 失败。两个谱隙已经成立，故投影序列属于 $\mathcal A$ 上的矩阵代数。取一个在所有这些一致有隙谱上与正谱阶跃一致的固定连续函数，便知投影的商像为 $\Phi(p)$ 与 $\Phi(p_o)$。由式 (19)，类

$$
 x=[(P(u_n))_n]+4[1_{\mathcal A}]-3[(P_o(u_n))_n]
            \in K_0(\mathcal A)
 \tag{28}
$$

在 $K_0(\mathcal D)$ 中的像为零。式 (24) 的正合性给出 $y\in K_0(\mathcal I)$，使 $x=\iota_*(y)$。由式 (12)，$y$ 只有有限个非零坐标类。于是对式 (28) 作坐标求值，式 (23) 在所有充分大的 $n$ 成立，矛盾。取 $\varepsilon_*>0$ 小于谱隙阈值与类阈值，便证得引理。

这个反证中的序列是任意代数中的任意元组。引理不涉及格大小、参数维数、联络插值、细分或最终选取的参数族。正因此它给出一致阈值，而单独应用所引原生参数族定理不能给出该阈值。

## 5. 方面、全格点群作用与原格点项

对 $a\in G$，由定义矩阵的酉性以及 $D(a)\otimes D(a)$ 在反对称张量上的限制，得

$$
 \|I-D^*(a)\|=\|I-D(a)\|,\qquad
 \|I-\Lambda^2D(a)\|\le2\|I-D(a)\|.
 \tag{29}
$$

第二个不等式使用 $b\otimes b-I=(b-I)\otimes b+I\otimes(b-I)$，其中 $b=D(a)$；限制不增加范数。因此，对 $E=R_{16}$ 或 $W=D\oplus(\Lambda^2D)^*$，每个坐标平面的方面缺陷至多为定义缺陷的两倍：

$$
 S_E\le2S_D,\qquad S_W\le2S_D.
 \tag{30}
$$

惰性直和项的缺陷为零。$S_F$ 指式 (9) 那样使用表示 $F$、对各平面最大值求和。

在式 (1) 的任意周期／斜周期图上，$T_iT_j,T_jT_i$ 具有相同的端点置换。两者输运之比是所表示的方面，按基点约定可能有酉共轭或求逆。标量边界因子相等，因为平坦特征标对提升后端点相同的两条路径给出相同因子。乘以其中一个酉乘积的逆，得

$$
 \|[T_i,T_j]\|=\max_x\|I-E(U_{ij}(x))\|
                 \le2e_{ij}^D.
 \tag{31}
$$

此论证在取商前的通用坐标格上进行，故也涵盖短周期、相互识别或斜向的坐标回路，不假设四个周期构成矩形盒。

一次性选定

$$
 \sigma=\min(\varepsilon_*/4,1/20),\qquad g=\delta/2.
 \tag{32}
$$

对 $U\in X_\sigma$，式 (31) 使交换子严格小于 $\varepsilon_*$。一致引理已逐点证明式 (10)，包括惰性块。

为取得所需的整体等变信息，将引理应用于一个更大的代数，而非在每个场上分别应用。格点空间 $V$ 是固定的有限维酉 $K$-表示，格点作用记为 $\rho(k)$。令

$$
 \mathcal B=\{f\in C_b(X_\sigma,\operatorname{End}V):
      f(kU)=\rho(k)f(U)\rho(k)^{-1}\text{ for every }k,U\}.
 \tag{33}
$$

这是范数闭的含幺 C*-代数：连续性、有界性与协变方程在加法、乘法、伴随及一致极限下保持。每个 $T_i(U)$ 都属于它。端点抵消证明协变性，包括所有特征标接缝；按准确次序相乘，对 $T_5$ 也成立。其范数为一。式 (31) 的交换子界在整个 $X_\sigma$ 上一致，上确界至多为 $2\sigma<\varepsilon_*$。故可在 $\mathcal B$ 本身中应用引理。以 $P_o$ 表示完整 $E$ 格点空间上式 (21) 的正投影，得到

$$
 [P]+4[1_{\mathcal B}]=3[P_o]\quad\hbox{in }K_0(\mathcal B).
 \tag{34}
$$

原格点项并未消失。$\mathcal B$ 上的矩阵投影作用于若干份 $V$；恒等元作用于 $V$，而 $q$ 作用于 $V^{\oplus2}$。用关联等变丛 $\mathcal V=X_\sigma\times V$、$\mathcal P,\mathcal P_o,\mathcal Q$ 表示，式 (34) 是稳定恒等式

$$
 [\mathcal P]+4[\mathcal V]=3[\mathcal P_o],\qquad
 [\mathcal Q]=2[\mathcal V],\qquad
 [\mathcal Q]-[\mathcal P]=3(2[\mathcal V]-[\mathcal P_o]).
 \tag{35}
$$

这些是整系数等变稳定类的恒等式。第 7 节直接解释此处稳定恒等式的含义，并将其转成实际线同构。对任意关联参数族，式 (35) 中的项是完整格点丛

$$
 \mathcal V_B=\bigoplus_{x\in\Gamma}\mathcal E_x,
 \tag{36}
$$

带其固定标量格点因子；它可以非平凡且含挠信息，不能换成数值秩。

## 6. 匹配已有普通截面定理

来源 2 的普通定理断言：对实际表示

$$
 W=D\oplus(\Lambda^2D)^*
 \tag{37}
$$

普通四方向质量 $-1$ Wilson 算符的正谱子空间行列式具有光滑 $K$-等变单位截面，定义在 $S_W<1/5$ 的每个分支上。其证明涵盖式 (1) 的所有有限群、斜周期、固定公共标量特征标及非平凡关联格点丛。群 $G$ 连通：连通群 $SU(3)\times SU(2)\times U(1)$ 在映射 $(A_3,A_2,z)\mapsto\operatorname{diag}(z^{-2}A_3,z^3A_2)$ 下的像就是本群；取 $z^6$ 为弱块行列式可见映射满射。因此 $K$ 保持每个分支。各开分支上的截面合成整个普通域上的光滑等变截面。这是关于截面的定理，不断言 Kato 平行性。所引源文包含整系数下降证明，这里不以微扰反常抵消或二参数有理配对代替它。

下面逐项给出应用所需的算符与表示识别。按原轴顺序将普通定理的四个方向矩阵编号为

$$
 \widetilde\gamma_1=X\otimes X,\quad
 \widetilde\gamma_2=X\otimes Y,\quad
 \widetilde\gamma_3=X\otimes Z,\quad
 \widetilde\gamma_4=Y\otimes I,\qquad
 \beta=Z\otimes I.
 \tag{38}
$$

书中这四个矩阵的标签 $0,1,2,3$ 仅改记为 $1,2,3,4$；边仍是 $e_1,e_2,e_3,e_4$。其显式质量 $-1$ 算符是

$$
 H_b^F=\beta\left(3I-\sum_{j=1}^4\frac{T_j^F+(T_j^F)^*}{2}
                  +\sum_{j=1}^4\widetilde\gamma_j
                       \frac{T_j^F-(T_j^F)^*}{2}\right).
 \tag{39}
$$

按源文记号，它是 $\beta(-I+\sum B_j+i\sum\widetilde\gamma_jS_j)$。其移位约定明确为 $(T_jf)(x)=\eta_j(x)F(U_j(x))f(x+e_j)$，即式 (3)，而非其伴随。改变不可约 Clifford 基的常自旋酉矩阵不改变行列式截面的存在性。将整个 Hermitian 算符取负使正子空间变为其互补；下面核对 $\det W(k)=1$，故环境行列式有不变单位，截面存在性可传到互补空间。这些事实也使应用不依赖普通定理的整体手征符号写法。

式 (38) 直接相乘得

$$
 \widetilde\gamma_1\widetilde\gamma_2
 \widetilde\gamma_3\widetilde\gamma_4=-\beta.
 \tag{40}
$$

式 (5) 的有序原生矩阵与式 (38) 的四个矩阵都给出复 Clifford 代数 $\mathrm{Cl}_4^{\mathbb C}\cong M_4(\mathbb C)$ 的不可约表示。这里可直接验证：16 个有序 Clifford 单项式在迹内积下两两正交；两个不同单项式的乘积相差非零标量后是非空 Clifford 单项式，经某个适当方向生成元共轭变号，故迹为零。各单项式范数非零，因而张成 $M_4(\mathbb C)$。两个生成元集合之间的映射定义该矩阵代数的 *-同构。每个这样的同构由酉矩阵实现：在四个像对角矩阵单位的像空间中取单位向量，并用非对角矩阵单位固定其相位。因此存在固定酉矩阵 $S$，满足 $S\widetilde\gamma_jS^*=\gamma_j$，对所有四个 $j$ 成立。式 (40) 随即强制 $S\beta S^*=-\chi$，不能另选符号。因此，对相同系数移位，

$$
 (S\otimes I)H_b^F(S^*\otimes I)=-H_o^F.
 \tag{41}
$$

必须保留这一恒等式中的负号及互补空间。

其次，有 $E_c=W^*$，这里使用 $\Lambda^2D$ 的典范双对偶识别。保持特征标不变并假设它为实值的电荷共轭论证在这里不足。改用特征标为 $\bar\eta$ 的普通定理。在原生自旋基中定义反酉算子

$$
 j_s=\gamma_2\gamma_4\mathcal C_s.
 \tag{42}
$$

恰有 $\gamma_2,\gamma_4$ 是虚矩阵。其乘积为实矩阵，平方为 $-I$，与这两个矩阵反交换、与另外两个交换。于是 $j_s^2=-I$，且 $j_s$ 与每个 $\gamma_j$ 及 $\chi$ 交换。经 $S$ 共轭得到 $j_b=S^*j_sS$，它与每个 $\widetilde\gamma_j$ 及 $\beta$ 交换。

对 Hermitian 系数空间，令 $c_F:F\to F^*$、$c_F(u)=\langle u,\cdot\rangle$，内积对第二变量线性。它反酉且对每个群元 $a$ 满足

$$
 c_F F(a)=F^*(a)c_F
 \tag{43}
$$

其中对偶作用为逆转置。规则 $s\otimes v\mapsto j_bs\otimes c_Wv$ 在复张量积上定义反酉算子 $J$：从任一因子移出标量，都以同样方式共轭它。此算子逐格点作用。复共轭把边界关系 $\bar\eta$ 变为 $\eta$，式 (43) 把 $W$ 的系数移位变为 $W^*=E_c$ 的系数移位。因此实系数表达式 (39) 准确给出

$$
 J H_b^{W,\bar\eta}(U)=H_b^{E_c,\eta}(U)J.
 \tag{44}
$$

同一个 $J$ 在相同链路场 $U$ 上交织全格点群作用，并反酉地将正子空间送到正子空间。其诱导的行列式线反酉映射将等变光滑单位截面送到另一个这样的截面。这是将反酉映射施于已选向量，不要求两条行列式线之间有复线性同构。

由式 (30)、(32)，$S_W\le2S_D<1/5$ 在 $X_\sigma$ 上成立。对 $W,\bar\eta$ 应用已有普通截面定理，再限制到 $X_\sigma$。式 (44)、(41) 给出 $H_o^{E_c,\eta}$ 的**负**谱子空间 $1-P_o^{E_c,\eta}$ 的行列式中的光滑等变单位。

为转到正谱互补空间，明确注意

$$
 \det D^*(k)=1,\qquad
 \det\Lambda^2D(k)=(\det D(k))^4=1,\qquad
 \det E_c(k)=\det W(k)=1.
 \tag{45}
$$

对外平方，将酉矩阵 $D(k)$ 对角化；五个特征值中的每一个在两两乘积中出现四次。因 $k\in G\subset SU(5)$，定义行列式为一。式 (45) 在每个格点分别成立。因此 $E_c$ 的完整自旋－格点空间的行列式有固定不变单位，其乘子为 $\prod_x\det E_c(k_x)^4=1$。按固定次序对负、正空间取外积，负行列式单位和环境单位唯一确定 $\det P_o^{E_c,\eta}$ 上的单位。行列式外积同构光滑等变，故此构造也光滑等变。这便对**原生带荷物质**、正确的正投影及原复特征标给出所需普通参照截面。

惰性直和项始终保留。其四个平移是仅依赖 $\Gamma,\eta$ 的固定交换酉元。联合对角化将式 (21) 化为联合本征相位处的式 (17)，由式 (18) 知有隙。其正子空间是固定向量空间，与链路无关，规范作用平凡。在其行列式中任选固定单位。与带荷截面张量相乘，得到光滑 $K$-等变单位

$$
 p_o\quad\hbox{of }\det\mathcal P_o
 \tag{46}
$$

这是完整参照 $R_{16}$ 算符的截面，没有舍弃任何惰性自由度。

最后，由式 (45) 及中性惰性因子，$\det E(k)=1$。故 $\det\mathcal V$ 有固定等变单位 $v_0$，而 $\mathcal Q\cong\mathcal V^{\oplus2}$ 具有固定行列式单位 $q_0=v_0^{\otimes2}$，这里已在二维正 $\chi$ 自旋空间选定有序单位基。使用这些行列式体积不表示相应关联格点向量丛平凡。

## 7. 从稳定恒等式到实际行列式线与光滑截面

式 (34) 不只是逐点秩相等。按定义，$K_0(\mathcal B)$ 是 $\mathcal B$ 上有限矩阵投影的稳定同伦类的群完备化。因此式 (34) 表示：必要时加上额外有限矩阵投影 $r$ 及零直和项后，$P\oplus I_4\oplus r$ 与 $P_o^{\oplus3}\oplus r$ 可由 $\mathcal B$ 上一条范数连续的投影路径连接。

这条路径给出端点像丛之间实际连续等变的同构。将时间区间分成有限段，使相邻投影的范数差小于一。对相邻投影 $a,b$，映射

$$
 ba\bigl(aba+(1-a)\bigr)^{-1/2}:
       \operatorname{Ran}a\longrightarrow\operatorname{Ran}b
 \tag{47}
$$

是到 $\operatorname{Ran}b$ 的满射等距映射。逆平方根中的算符为正，下界 $1-\|a-b\|^2$ 在 $\operatorname{Ran}a$ 上成立，在其正交补上算符为恒等。计算伴随即得等距性。$ba$ 在此单射，同一估计给出 $ab$ 在 $\operatorname{Ran}b$ 上单射；纤维有限维，故秩相等，等距映射满射。由泛函演算，式 (47) 属于 $\mathcal B$ 上的矩阵代数，因而连续并交织格点作用。复合这些映射得到

$$
 \mathcal P\oplus\mathcal V^{\oplus4}\oplus\mathcal F
       \simeq\mathcal P_o^{\oplus3}\oplus\mathcal F,
 \tag{48}
$$

其中 $\mathcal F=\operatorname{Ran}r$。其秩可随分支改变，但局部常值，不为 $\mathcal F$ 选择标架。

对式 (48) 取行列式，用求值收缩 $\det\mathcal F\otimes(\det\mathcal F)^*$，得连续等变线同构

$$
 \det\mathcal P\otimes(\det\mathcal V)^4
                   \simeq(\det\mathcal P_o)^3.
 \tag{49}
$$

此抵消在整系数层面成立，且是实际线同构；既不将挠类除以三，也不由 $3c_1=0$ 推断平凡性。使用 $\det\mathcal Q=(\det\mathcal V)^2$，式 (49) 给出

$$
 \mathcal L
    \simeq(\det\mathcal V)^6\otimes(\det\mathcal P_o)^{-3}
    =\bigl(\det\mathcal Q\otimes(\det\mathcal P_o)^*\bigr)^{\otimes3}.
 \tag{50}
$$

第 6 节的单位 $v_0,p_o$ 与式 (50) 给出实际 $\mathcal L$ 上连续、等变、非零的截面。归一化为连续等变单位 $s$。

下面说明光滑化。由式 (10)，正投影在 $X_\sigma$ 上光滑依赖链路矩阵：在任一场附近选一条只包围正特征值而不包围负特征值的围道，再积分预解式。因此 $\mathcal L$ 是开光滑流形 $X_\sigma$ 上的光滑 Hermitian 线丛，具有光滑紧群作用。连续单位 $s$ 有光滑逼近 $t$，处处满足 $\|t-s\|<1/2$。具体地，取光滑局部单位标架 $e_a$，定义在每点 $a$ 附近，并写 $s=f_ae_a$。由连续性缩小邻域，使其中处处有 $|f_a(U)-f_a(a)|<1/4$。局部光滑截面 $t_a=f_a(a)e_a$ 与 $s$ 的差便小于 $1/4$。取此覆盖的局部有限加细及从属光滑单位分解，用这些权重将相应 $t_a$ 求和。所得光滑 $t$ 在每点与 $s$ 相差小于 $1/4$，因而小于 $1/2$。这不使用 $X_\sigma$ 的紧性，也不向边界延拓。

以紧群 $K$ 上归一化 Haar 测度平均该逼近：

$$
 \bar t(U)=\int_K k^{-1}\,t(kU)\,dk\quad\in\mathcal L_U.
 \tag{51}
$$

被积式取值于同一纤维。作用和 $t$ 光滑；$K$ 紧，故可在每个局部平凡化中对积分微分，$\bar t$ 光滑。对 $h\in K$ 换元 $l=kh$，得 $\bar t(hU)=h\bar t(U)$。由 $s(kU)=ks(U)$ 及作用的酉性，

$$
 \|\bar t(U)-s(U)\|
   \le\int_K\|t(kU)-s(kU)\|\,dk<1/2.
 \tag{52}
$$

故 $\bar t$ 处处非零。定义 $s_{\Gamma,\eta}=\bar t/\|\bar t\|$，即为光滑等变单位，证明式 (11)。

没有使用自由作用或规范切片。特别地，若 $hU=U$，式 (11) 强制 $h$ 固定非零的截面值，故此域上每个稳定子特征标均平凡；这包括不连通稳定子及有限中心子群。

对任意主 $K$-丛 $F\to B$ 及取值于 $X_\sigma$ 的等变链路族映射，所有投影公式、式 (47)–(50) 及截面都下降到关联丛。右主丛可通过取逆等价地视为左丛，以匹配上面的左作用。它们给出带实际格点丛 (36) 的式 (35)，以及关联轻模线上的无零点单位。更明确地，截面给出等变线同构 $\mathcal L\simeq X_\sigma\times\mathbb C$，标量因子上的作用平凡。应用关联丛函子得到

$$
 EK\times_K\mathcal L
       \simeq(EK\times_KX_\sigma)\times\mathbb C.
 \tag{53}
$$

这是所有参数维数中的实际 Borel 平凡化，不限于曲面。构造在下降前就使用等变同构，因而不需要有理化、有限覆盖除法、舍弃格点项或挠类探测论证。
:::

## 8. 量词、边界与物理范围

式 (32) 的常数仅使用固定自由符号与一致引理。因此，它们同时适用于每个有限 $\mathbb Z^4/\Lambda$、每个固定标量特征标以及 $X_\sigma$ 中的每条链路。没有边长下限、矩形周期假设、最终足够细或选定子序列的条件。第五步始终为式 (4)，未引入重排的有限格词、壳抬升、jet 差分格式、额外物理层或 Higgs 对齐。常数由存在性论证给出，不构成计算阈值的数值算法。

$X_\sigma$ 的定义是严格的。证明不承诺所选截面延拓到 $S_D=\sigma$，也不承诺不同调节质量或质量窗端点处的定理。谱估计 (10) 是所述严格域内与体积无关的绝对估计。正特征值可彼此交叉，不影响投影光滑性。无质量映射 $2QP$ 的零模或额外成对零模均容许存在；只要求 Hermitian 核有隙。

来源 4 的粗糙场稳定子障碍与本定理不冲突。本证明给出充分小的固定方面域，不给出整个有隙域上的截面。没有使用所报告的粗糙惯性数值来向任一方向推断小方面结论。

这确立第二问的一项前提：实际原生轻模线在与体积无关的容许域上有整体等变体积元。它不确立测度流的指数局域性、局域相互作用的正定规范不变费米测度、源相位或全部插入的相等、恰好三个独立味或代的唯一性、镜像退耦、四维连续极限。等变截面不必对裸 Kato 联络平行。

完整目标仍是：Q1，共同作用、规范与重阈值、绝对单位及 Higgs 层级；Q2，恰好三代相互作用手征物质，具有正定、局域、规范不变、无加倍的四维连续测度并实现镜像退耦；Q3，同一真空给出味、中微子、质子稳定性及 $c_6$；Q4，Lorentz 螺旋度二、Newton 常数及暗能量。全书仍为**模型内 4/4（MODEL），第一性原理 0/4**。本证明未用黎曼猜想，也不假设线性误差或投影等价公理。
