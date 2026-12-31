# 原生有序五步核的整系数族指标 {#sec-ou-apph-native-integral-family-index}

[第 7.2 节](ch07-s02-lattice-weyl-and-taste-matching.md)的三个自由锥，能否在非平凡紧参数族中，为 [H.4.2](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null) 的实际轻场源空间给出三份拓扑响应？对质量固定为 $139/40$、次序不变的原生核，答案是一条整系数向量丛恒等式；每个固定族都有共同谱隙与共同网格阈值。采用下述定向自旋约定，恒等式为

$$
 [Q_N]-[P_N]=-3\operatorname{Ind}_{\mathbb C}(D_E^+).
 \tag{1}
$$

原始格点项完整保留为：

$$
 \begin{aligned}
 V_N&=\bigoplus_{x\in X_N} E|_{B\times\{x\}},\\
 [Q_N]&=2[V_N],\\
 [P_N]&=2[V_N]+3\operatorname{Ind}_{\mathbb C}(D_E^+).
 \end{aligned}
 \tag{2}
$$

此式默认每个直和项均张量上固定的标量边界线。这不改变它在 $B$ 上的格点丛类，尤其不假设 $V_N$ 平凡。采用标准定向自旋分次时，(1) 中的整数为 $-3$；若把书中印出的 $\chi$ 定为连续算子的正手征，则为 $+3$。第 7 节推导两种约定，并核对书中的标量符号。

## 1. 数据、约定与精确陈述

先取有序坐标环面 $T=\mathbb R^4/\mathbb Z^4$，坐标定向为 $dx_1\wedge dx_2\wedge dx_3\wedge dx_4>0$。固定平直度量不必使坐标基正交归一。下文说明，沿正定平直度量变形不改变指标。第 7.5 节处理一般周期格，同时始终保持原坐标方向，不改用另一组格基。若指定定向与坐标定向相反，用该指定定向表示连续指标时，(1) 右侧的符号相应反转。

设 $B$ 是维数至多为二的紧有限 CW 复形，$E\to B\times T$ 是有限秩 Hermitian 向量丛。竖直光滑结构及其正则性的含义如下：在有限组局部丛图中，转移映射和竖直联络矩阵对环面变量光滑，并以竖直 $C^\infty$ 拓扑连续依赖 $b\in B$。因此，在稍小的闭图域上，所有竖直导数一致有界。参数方向不要求可微。这就是 $B\times T$ 上 Hermitian 联络的连续光滑族的通常含义，也是第 6 节引用的普通族定理所需的正则性。不要求对不同紧参数族使用统一界。

固定一个各组分共用的标量自旋／边界特征 $\eta:\mathbb Z^4\to U(1)$。它可由固定平直 Hermitian 线丛 $L_\eta\to T$ 实现。以下平行移动与 Dirac 构造中将 $E$ 换为 $E\otimes L_\eta$。此线丛不依赖 $b$；显式保留它，或把其和乐写在绕边界的边上，所得算子相同。$\eta_i=\pm1$ 也包括在内。采用此约定后，公式仍记系数丛为 $E$。

对 $N\ge1$，令 $a=1/N$、$X_N=a\mathbb Z^4/\mathbb Z^4$。在 (2) 的丛 $V_N\to B$ 上，沿原坐标边用反向平行移动定义酉移位：

$$
 (T_{j,N}u)(x)=U(x,x+ae_j)u(x+ae_j),\qquad j=1,2,3,4.
 \tag{3}
$$

这里 $U(x,y):E_{(b,y)}\to E_{(b,x)}$ 是联络从 $y$ 到 $x$ 的平行移动。所有接缝均包含固定边界特征。严格按以下次序定义

$$
 T_{5,N}=(T_{1,N}T_{2,N}T_{3,N}T_{4,N})^*.
 \tag{4}
$$

取通常的 Pauli 矩阵 $X,Y,Z$，定义

$$
 \begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
   &=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4
       =\operatorname{diag}(-1,1,1,-1),\\
 A&=I_4-\frac{1-1/\sqrt5}{4}J_4,\\
 v_j&=\sum_{\mu=1}^4\gamma_\mu A_{\mu j}\quad(j\le4),\qquad
 v_5=-\sum_{j=1}^4 v_j.
 \end{aligned}
 \tag{5}
$$

这里 $J_4$ 的每个矩阵元均为一。在 $\mathbb C^4\otimes V_N$ 上令

$$
 H_N=\frac{61}{40}\chi\otimes I+
 \sum_{j=1}^5\left(\frac{\chi(v_j-I)}2\otimes T_{j,N}
                        +\left(\frac{\chi(v_j-I)}2\otimes T_{j,N}\right)^*\right).
 \tag{6}
$$

因此质量恰为 $139/40$，因为 $5-139/40=61/40$。在 $H_N$ 可逆处令

$$
 P_N=\frac{1+\operatorname{sign}H_N}{2},\qquad
 Q_N=\frac{1+\chi}{2}\otimes I_{V_N}.
 \tag{7}
$$

$P_N,Q_N$ 也表示各自的像丛。实际轻场映射以 $P_N$ 为列空间、$Q_N^*$ 为行空间；在局部正交归一标架中为 $D_L=2q^*p$。比较的类恰为 $[Q_N]-[P_N]$。它是有限映射 $2Q_NP_N:P_N\to Q_N$ 按 Fredholm 指标约定所得类的负值；此处不混换这两个约定。

连续算子的约定如下：先给坐标环面配上使其有序坐标基正交归一的辅助度量，令

$$
 c_j=-\chi\gamma_j,\qquad \Gamma=-\chi,
 \qquad D_E=\sum_{j=1}^4 c_j\nabla_j.
 \tag{8}
$$

各 $c_j$ 均斜自伴，满足 $c_jc_k+c_kc_j=-2\delta_{jk}$，且 $\Gamma$ 与每个 $c_j$ 反对易。此外，

$$
 c_1c_2c_3c_4=\chi,\qquad
 i^{4/2}c_1c_2c_3c_4=-\chi=\Gamma.
 \tag{9}
$$

所以在此 Clifford 约定中，$\Gamma$ 就是标准定向复自旋分次。定义 $D_E^+$ 为 $D_E:S_{\Gamma,+}\otimes E\to S_{\Gamma,-}\otimes E$，其指标按核减余核计算。算子使用上述固定共同自旋／边界特征。对任意其他固定正定平直度量，使用定向正交归一标架及相应 Dirac 族。正定度量矩阵之间的路径给出这些族的连续椭圆同伦，故整系数族指标相同。于是可以使用以标准度量表述的普通定理，而无须改变原生移位或原生核。

更精确地说，每个手征算子都是从竖直 Sobolev $H^1$ 空间到竖直 $L^2$ 空间的 Fredholm 映射。上述丛与联络正则性使它们成为相应 Sobolev Hilbert 丛上的连续 Fredholm 族，等价地，可用自伴 Dirac 算子的连续有界变换族描述。解析指标由此 Fredholm 族的有限维稳定化定义，是整系数 $K^0(B)$ 类，不要求核的维数恒定。紧环面上的椭圆性给出 Fredholm 性，通常的连续椭圆族同伦不变性适用于刚才的度量路径。

::: {.theorem #thm-ou-apph-native-integral-family-index title="原生有序五步核的整系数族指标" status="written-proof" proof="pf-ou-apph-native-integral-family-index" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4567"}
对每个满足上述条件的族，存在整数 $N_0$ 和数 $g>0$，均不依赖 $b\in B$，使得对每个满足 $N\ge N_0$ 且 $5\mid N$ 的整数：

1. 对所有 $b$，$H_N(b)$ 可逆，且 $|H_N(b)|\ge gI$。
2. (1)、(2) 在整系数 $K^0(B)$ 中成立，包括其挠元部分。
3. 这些等式对连续参数拉回及丛和联络数据的酉规范同构具有自然性。

实际上，在标准坐标表示中，证明适用于所有充分大的整数 $N$；除所要求的 $5\mid N$ 外不添加相容条件，也不选择有利子列。一般原周期格见第 7.5 节。不假设 $E$、其空间限制丛或 $B$ 上的格点丛存在全局标架。
:::

::: {.proof #pf-ou-apph-native-integral-family-index}

## 2. 所用既有工具及其作用

除第 6 节明确陈述的普通 Wilson 定理外，证明使用以下标准事实。

* Serre–Swan 对应将紧空间上的复向量丛与其函数代数上的投影对应起来。连续函数演算与含幺 $*$-同态交换。
* 对 C*-代数扩张 $0\to I\to A\to A/I\to0$，正合性给出 $\ker(K_0(A)\to K_0(A/I))=\operatorname{im}K_0(I)$。并且 $K_0(\bigoplus_n A_n)=\bigoplus_n K_0(A_n)$，这里代数直和指范数趋零直和。这两条事实都不要求 $K_0(\prod A_n)=\prod K_0(A_n)$。
* $S^4$ 是 3-连通的。四维 CW 复形到 $S^4$ 的映射同伦类由 $H^4(-;\mathbb Z)$ 分类。逐胞腔延拓映射及同伦即可得到此结论：低于四维没有障碍，四维障碍的系数为 $\pi_4(S^4)=\mathbb Z$。在定向四环面上，该类就是映射的度。
* Bott 周期性给出 $\widetilde K^0(S^4)\cong\mathbb Z$。$S^4$ 的度为 $r$ 的自映射在此群上作用为乘以 $r$。当 $r>0$ 时，将映射表示为先捏缩到 $r$ 个球面再折叠，就能直接看出后一结论：约化上同调理论将这 $r$ 个拉回相加。度为负一的映射反转符号。

用商代数处理几乎对易酉元、再用六项正合列传递类，都是既有工具，参见 Kubota [K] 第 3.2–3.3 节。这里给出所需的丛值论证，不假设格点丛平凡，也不把张量积与代数乘积作未经证明的识别。

## 3. 精确原生自由符号及其整系数类

对两两对易的 $t_j=e^{i\theta_j}$、$j\le4$，令

$$
 t_5=(t_1t_2t_3t_4)^{-1},\qquad
 \theta_5=-\sum_{j=1}^4\theta_j\pmod{2\pi}.
 \tag{10}
$$

利用 $(\chi v_j)^*=-\chi v_j$ 展开 (6) 的伴随项，得到精确的对易 Laurent 符号

$$
 h(\theta)=\chi\bigl(b(\theta)+if(\theta)\bigr),\qquad
 b=\frac{61}{40}-\sum_{j=1}^5\cos\theta_j,
 \qquad f=\sum_{j=1}^5 v_j\sin\theta_j.
 \tag{11}
$$

写 $f=\sum_{\mu=1}^4\gamma_\mu F_\mu$，其中 $F\in\mathbb R^4$。五个矩阵

$$
 a_0=\chi,\qquad a_\mu=i\chi\gamma_\mu\quad(1\le\mu\le4)
 \tag{12}
$$

均为 Hermitian、无迹、两两反对易的对合。因此

$$
 h=b a_0+\sum_\mu F_\mu a_\mu,\qquad
 h^2=(b^2+|F|^2)I.
 \tag{13}
$$

以下证明右侧处处严格为正，并直接计算所需的度，不使用数值计算。

矩阵 $A$ 的特征值为 $1,1,1,1/\sqrt5$，所以可逆。由 $v_5=-\sum_{j\le4}v_j$，方程 $F=0$ 等价于

$$
 \sin\theta_1=\sin\theta_2=\cdots=\sin\theta_5.
 \tag{14}
$$

取 $t\in[-\pi/2,\pi/2]$ 使其正弦等于上述共同值。模 $2\pi$ 而言，五个角各为 $t$ 或 $\pi-t$。设第二种选择出现 $k$ 次。乘积约束和余弦和给出

$$
 (5-2k)t+k\pi=0\pmod{2\pi},\qquad
 \sum_j\cos\theta_j=(5-2k)\cos t.
 \tag{15}
$$

若 $k\ge2$，该和至多为一。若 $k=1$，约束迫使 $t=\pm\pi/3$，该和为 $3/2$。两种情形都有 $b>0$，第二种还有 $b\ge1/40$。若 $k=0$，恰有 $t=0,\pm2\pi/5$，相应和为 $5$ 或 $5(\sqrt5-1)/4$，均严格大于 $61/40$：后者的差为 $(50\sqrt5-111)/40>0$。因此恰在这三个动能零点上 $b<0$。端点 $t=\pm\pi/2$ 不满足乘积约束，端点表示的歧义不会增加零点。这穷尽了 (14)。

特别地，$b$ 与 $F$ 不会同时为零。令

$$
 \delta=\min_{\theta\in\mathbb T^4}\sqrt{b(\theta)^2+|F(\theta)|^2}>0.
 \tag{16}
$$

紧性及上述穷尽计算保证最小值存在且严格为正。由于 $h$ 无迹并满足 (13)，每个动量处的正特征空间均为二秩。定义

$$
 n(\theta)=\frac{(b(\theta),F(\theta))}{\sqrt{b(\theta)^2+|F(\theta)|^2}}
          :\mathbb T^4\to S^4,
 \qquad p(\theta)=\frac{1+h(\theta)/|h(\theta)|}{2}.
 \tag{17}
$$

给 $S^4\subset\mathbb R^5$ 取边界定向，环境坐标按 $(b,F_1,F_2,F_3,F_4)$ 排列。在南极 $(-1,0,0,0,0)$，由于外法向为 $-e_0$，坐标图 $(F_1,F_2,F_3,F_4)$ 的定向为负。南极的三个原像为

$$
 \theta_1=\theta_2=\theta_3=\theta_4=t,
 \qquad t=0,\;2\pi/5,\;-2\pi/5.
 \tag{18}
$$

在任一原像处令 $c=\cos t>0$。对精确表达式

$$
 F=A\bigl((\sin\theta_j)_{j=1}^4-\sin\theta_5\,\mathbf1\bigr)
 \tag{19}
$$

求微分，并使用 $d\theta_5=-\sum_jd\theta_j$，得到

$$
 dF=cA(I_4+J_4)d\theta,\qquad
 \det\bigl(cA(I_4+J_4)\bigr)=\sqrt5\,c^4>0.
 \tag{20}
$$

(17) 的归一化在该极点将此导数除以正数 $|b|$，因此不改变符号。南极是正则值，每个原像贡献负一，故

$$
 \deg n=-3.
 \tag{21}
$$

为作比较，在同一四坐标动量环面上、用同一组自旋矩阵定义普通质量为一的参考符号

$$
 h_W(\theta)=\chi\left(3-\sum_{j=1}^4\cos\theta_j
                         +i\sum_{j=1}^4\gamma_j\sin\theta_j\right).
 \tag{22}
$$

这不修改 (6)，而是用一个独立参考对象计算 (6) 已确定的类。其标量系数与动能系数不同时为零：所有正弦为零时，标量为 $-1+2r$，其中 $r$ 计数等于 $\pi$ 的角。其正谱丛同样为二秩。归一化系数映射 $n_W:\mathbb T^4\to S^4$ 也以南极为正则值，但只有原像 $\theta=0$；此处动能导数为 $I_4$。相同定向计算给出

$$
 \deg n_W=-1.
 \tag{23}
$$

为从映射度得到整系数 $K$-类，在 $S^4$ 上定义

$$
 p_S(x)=\frac{1+\sum_{\mu=0}^4 x_\mu a_\mu}{2},\qquad
 q=\frac{1+\chi}{2},\qquad
 \alpha=[p_S]-[q]\in\widetilde K^0(S^4).
 \tag{24}
$$

该投影秩为二，且 $p_S$ 在北极等于 $q$。有 $p=n^*p_S$、$p_W=n_W^*p_S$。取度为三的自映射 $g:S^4\to S^4$。由 (21)、(23) 及四维同伦分类，$n$ 与 $g\circ n_W$ 同伦。于是约化 $K$-理论及映射度在 $\widetilde K^0(S^4)$ 上的作用给出

$$
 [p]-[q]=n^*\alpha=n_W^*g^*\alpha
                   =3n_W^*\alpha=3([p_W]-[q])
           \quad\hbox{in }K^0(\mathbb T^4).
 \tag{25}
$$

等价地，

$$
 [p]+4[\mathbf1]=3[p_W].
 \tag{26}
$$

这是整系数恒等式，来自球面同伦与约化 $K$-理论，而不是参数空间上的 Chern 特征比较。它尤其保证没有遗漏低次动量类。(25) 不需要给 Bott 生成元选定绝对符号；相对映射度由书中实际使用的 Clifford 矩阵算出。

这里的四维同伦陈述对环面的低维胞腔没有隐藏假设。$S^4$ 到其第四 Postnikov 阶段 $K(\mathbb Z,4)$ 的映射在任意四维 CW 定义域上诱导上述分类，因为低阶同伦群均为零，第四同伦群为 $\mathbb Z$。所以四环面上的映射度相等意味着完整映射的同伦类相等，并非仅在有理化后相等。$g$ 的捏缩构造随后对完整的约化复 $K$-类作加法作用。

## 4. 原始格点丛上一致几乎对易的移位

令

$$
 \mathcal A_N=\Gamma\bigl(B,\operatorname{End}(V_N)\bigr)
 \tag{27}
$$

配以对 $b$ 取上确界的算子范数。如果在 $B$ 的某个连通分支上系数秩为零，则该处所有断言均为零类断言；论证时先略去该分支，完成后恢复。在其余分支上 $\mathcal A_N$ 含幺。(3) 的所有移位都是此代数的元素，不涉及全局格点标架的选择。

曲率在紧参数族上一致有界。沿边长为 $a$ 的坐标正方形绕行的平行移动与恒等的差，至多为正方形面积乘以该处曲率范数的上确界。为得此估计，让平行移动的一条边横扫正方形；导数等于经酉平行移动共轭的曲率积分，再沿第二坐标积分即得面积乘曲率界。跨坐标接缝时用丛的粘合识别，估计仍成立。固定标量平直线不贡献曲率。

$T_{i,N}T_{j,N}$ 与 $T_{j,N}T_{i,N}$ 的两条路径恰沿此正方形的两侧。用逆酉平行移动乘其差，就得到元胞误差。因此存在不依赖 $N,b$ 的有限常数 $C_E$，使

$$
 \epsilon_N:=\max_{i<j}\|[T_{i,N},T_{j,N}]\|_{\mathcal A_N}
                   \le C_E N^{-2}\longrightarrow0.
 \tag{28}
$$

若把任一个酉元换成其逆，在两侧乘以相应逆元即可得到相同的交换子界。

使用所有整数 $N\ge1$，构造以下 C*-代数。乘积 $\mathcal A$ 和商 $\mathcal D$ 含幺；无限范数趋零直和理想 $\mathcal I$ 不含幺。

$$
 \mathcal A=\prod_N\mathcal A_N,\qquad
 \mathcal I=\bigoplus_N\mathcal A_N
      =\{(a_N):\|a_N\|\to0\},\qquad
 \mathcal D=\mathcal A/\mathcal I.
 \tag{29}
$$

记商映射为 $\pi:\mathcal A\to\mathcal D$。由 (28)，四个酉元

$$
 u_j=\pi((T_{j,N})_N)
 \tag{30}
$$

严格对易。四环面连续函数代数的泛性质给出含幺 $*$-同态

$$
 \Phi:C(\mathbb T^4)\longrightarrow\mathcal D,
 \qquad \Phi(t_j)=u_j.
 \tag{31}
$$

此同态也逐矩阵作用。关键是

$$
 \pi((T_{5,N})_N)=(u_1u_2u_3u_4)^*.
 \tag{32}
$$

因此 (4) 中精确的非对称化有序词，包括取伴随后的逆序，具有所需的像；即使在有限 $N$ 处也无须改变该词。如果改把 Laurent 表达式写成固定正规次序，每次有限词重排的差都是有限个相邻交换子的和，由 (28) 其范数趋零。这说明像相同，并不声称原网格上的移位严格对易。

所以有界序列 $(H_N)_N\in M_4(\mathcal A)$ 满足

$$
 \pi((H_N)_N)=\Phi(h).
 \tag{33}
$$

由 (16)，$h$ 可逆且 $|h|\ge\delta$，故其像可逆。这在整个族的范数中给出了共同的细网格谱隙。

取连续标量函数 $\varphi$，使它在 $[-\delta/2,\delta/2]$ 上等于一，在 $(-\delta,\delta)$ 外等于零。(6) 只有固定有限个固定范数的系数及酉移位，所以所有 $H_N$ 具有共同范数界。乘积与商中的函数演算、(33) 及 $\varphi(h)=0$ 给出

$$
 \pi((\varphi(H_N))_N)=\varphi(\Phi(h))=\Phi(\varphi(h))=0.
 \tag{34}
$$

于是 $\|\varphi(H_N)\|_{M_4(\mathcal A_N)}\to0$。若对任意大的 $N$ 都能找到 $b\in B$，使 $H_N(b)$ 有谱值落在 $[-\delta/2,\delta/2]$ 内，则此范数至少为一，矛盾。因此对每个充分大的整数 $N$ 及所有 $b\in B$，

$$
 |H_N(b)|>\delta I/2.
 \tag{35}
$$

特别地，定理中可以取 $g=\delta/2$。阈值虽然依赖该族，但超过阈值后，下界就是固定的正自由符号界。

将 (22) 作用于原来的四个移位，同一论证也适用于

$$
 H_{W,N}=\chi\left(3I-\sum_{j=1}^4\frac{T_{j,N}+T_{j,N}^*}{2}
                      +\sum_{j=1}^4\gamma_j\frac{T_{j,N}-T_{j,N}^*}{2}\right).
 \tag{36}
$$

对所有充分大的 $N$，它在整个 $B$ 上有谱隙，正谱投影 $P_{W,N}$ 连续。取在这些一致有隙谱上等于正谱阶跃函数的连续函数，函数演算说明三组投影序列的像分别为 $\Phi(p)$、$\Phi(p_W)$ 和常值 $\Phi(q)$。

## 5. 保留全部格点纤维的精确整系数类传递

去掉两个谱隙阈值之前的有限初段，余下尾段保留每个整数。这样做只是为了在投影的定义域上形成序列，并非挑选有利子列。对该尾段仍使用 (29)。

在 $K_0(\mathcal A)$ 中定义

$$
 x=[(P_N)_N]+4[1_{\mathcal A}]-3[(P_{W,N})_N].
 \tag{37}
$$

对 (26) 作用 $\Phi_*$，恰得 $\pi_*(x)=0$。由 (29) 的正合性，存在 $y\in K_0(\mathcal I)$ 使 $x=\iota_*(y)$。由于 $K_0(\mathcal I)=\bigoplus_NK_0(\mathcal A_N)$，$y$ 只有有限个非零坐标。对 $x$ 作用坐标求值同态可得

$$
 [P_N]+4[1_{\mathcal A_N}]=3[P_{W,N}]
               \quad\hbox{in }K_0(\mathcal A_N)
 \tag{38}
$$

且对每个充分大的整数 $N$ 成立。此结论使用正合性与有限支撑，不使用未经证明的 $K$-理论与乘积或张量积的交换。

$M_k(\mathcal A_N)$ 中的投影作用于 $V_N^{\oplus k}$，其像是 $B$ 上的实际向量丛。取其像给出通常的 Morita 映射到 $K^0(B)$。在该映射下，

$$
 [1_{\mathcal A_N}]\longmapsto[V_N],\qquad
 [q]\longmapsto2[V_N]=[Q_N].
 \tag{39}
$$

此处没有使用平凡化。(38) 变为

$$
 [P_N]+4[V_N]=3[P_{W,N}],
 \quad\hbox{or equivalently}\quad
 [P_N]-2[V_N]=3([P_{W,N}]-2[V_N])
                \quad\hbox{in }K^0(B).
 \tag{40}
$$

这就是精确的原生到参考比较。未约化表达式中的辅助项 $4[V_N]$ 仍是向量丛类，表示稳定比较中的代数项，并不向 (6) 添加物理变量。证明没有细化网格的步骤，也没有插入物理重层。

此论证适用于 $K^0(B)$ 中任意挠元：上述每步都是整系数群同态，正合性也在整系数上成立。因此它不限于秩、迹、曲率形式或参数球面配对的检查。

原始格点项还可这样表示。固定任意 $x_0\in T$，沿选定路径从 $x_0$ 平行移动到每个 $x\in X_N$，得到相应 $B$ 上丛之间的连续酉同构。也可利用两个限制映射 $B\to B\times T$ 同伦。故

$$
 [V_N]=N^4[E|_{B\times\{x_0\}}].
 \tag{41}
$$

这是可能非平凡的丛类之间的等式。它既不把 $E|_{B\times\{x_0\}}$ 变成平凡向量空间，也不为 $E$ 提供全局空间标架。

## 6. 既有普通连续比较及其精确应用

下面陈述完成 (40) 所用的既有结果。Kubota [K] 的定义 1.3、注记 1.5 及定理 5.1(1)，用适合此处的向量丛记号表示，给出如下普通 Wilson 族定理。设 $E\to X\times T$ 是配有光滑酉联络族的 Hermitian 丛，参数空间 $X$ 紧。设 $U_{j,N}$ 为正向平行移动移位，$c_j$ 为斜自伴 Clifford 生成元，自旋分次为 $\Gamma$。对 $0<m<2$，令

$$
 K_N=\sum_{j=1}^4c_j\frac{U_{j,N}-U_{j,N}^*}{2}
      +\Gamma\left(\sum_{j=1}^4\left(\frac{U_{j,N}+U_{j,N}^*}{2}-I\right)+mI\right).
 \tag{42}
$$

则对每个充分大的整数 $N$，该族可逆，且

$$
 [\operatorname{Ran}\mathbf1_{(0,\infty)}(K_N)]
       -[S_{\Gamma,+}\otimes V_N]
       =\operatorname{Ind}_{\mathbb C}(D_E^+)
             \quad\hbox{in }K^0(X).
 \tag{43}
$$

按原文的物理量纲，$K_N=a(D_W^{a,E}+m\Gamma/a)$。乘以 $a>0$ 不改变正谱投影。这使用定理 5.1(1) 的截断尺度质量结论，而非另一条固定物理质量结论。(43) 减去的是实际正分次丛，而不是它的数值秩。原文第 5.1 节允许 $E$ 定义于整个乘积，并不假设格点限制丛平凡。其中紧空间 $X$ 上的“光滑族”指连续的竖直光滑数据，不调用 $X$ 上的光滑结构或导数。

这里依赖原文的族定理。其高指标和几乎单值表示的解释在第 2–4 节，不能用 Adams 的积分 Chern 特征或标量连续极限陈述代替。这里也不依赖其讨论中印出的乘积／张量积识别：第 4–5 节已经用实际自同态代数的乘积证明原生类传递。

arXiv:2009.03570v1 第 5.1 节的族公式混用了 $m$ 与 $m/a$，在一个可逆性公式中漏写 $\Gamma$，并在需要有限坐标算子处使用商像记号。(42)–(44) 明确写出与定义 1.3、注记 1.5 和定理 5.1(1) 相匹配的实际有限算子约定；这些有缺陷的显示公式不被逐字用作前提。

为逐项核对应用中的约定，取

$$
 X=B,\qquad U_{j,N}=T_{j,N}^*,\qquad
 c_j=-\chi\gamma_j,\qquad\Gamma=-\chi,\qquad m=1.
 \tag{44}
$$

[K, (1.2)] 的正向移位是平行移动 $E_x\to E_{x+ae_j}$ 的直和；作为格点截面上的算子，它恰为 $T_{j,N}^*$。Clifford 关系及分次关系已在 (8)–(9) 核对。直接代入 (42)，不作任何极限展开，得到

$$
 \begin{aligned}
 K_N
 &=\sum_j(-\chi\gamma_j)\frac{T_{j,N}^*-T_{j,N}}2
       -\chi\left(\sum_j\frac{T_{j,N}+T_{j,N}^*}{2}-4I+I\right)\\
 &=\chi\left(3I-\sum_j\frac{T_{j,N}+T_{j,N}^*}{2}
                   +\sum_j\gamma_j\frac{T_{j,N}-T_{j,N}^*}{2}\right)
   =H_{W,N}.
 \end{aligned}
 \tag{45}
$$

其正分次丛为 $S_{-\chi,+}\otimes V_N\cong V_N^{\oplus2}$，与 $Q_N=S_{\chi,+}\otimes V_N\cong V_N^{\oplus2}$ 同类：固定自旋矩阵 $\gamma_1$ 交换两个手征空间，并在格点丛上张量恒等映射，给出同构。所以 (43) 恰为

$$
 [P_{W,N}]-2[V_N]=\operatorname{Ind}_{\mathbb C}(D_E^+).
 \tag{46}
$$

所有假设逐项匹配：环面及边界特征固定，系数丛可在整个乘积上非平凡，$B$ 紧，竖直光滑数据满足所需的连续一致正则性，且 $m=1\in(0,2)$。固定平直特征由系数线 $L_\eta$ 纳入。任意固定正定平直度量由第 1 节保持指标的度量同伦处理。(43) 不改变 (4)、(5) 或 (6)。

联立 (40) 与 (46)，得到

$$
 [P_N]-2[V_N]=3\operatorname{Ind}_{\mathbb C}(D_E^+).
 \tag{47}
$$

由 $[Q_N]=2[V_N]$，这恰为 (1)–(2)。取 $N_0$ 大于 (35)、(38)、(43) 中有限个例外整数，则每个整数 $N\ge N_0$ 均适用，当然也包括其中每个五的倍数。这完成标准坐标表示中类恒等式及共同细网格阈值的证明。

## 7. 符号、自然性、系数与适用边界

### 7.1 书中手征与标量符号

轻场映射所用行空间的手征为 $\chi$；(8)–(9) 的定向自旋分次则为 $\Gamma=-\chi$。这一差别、(42) 中正向移位的使用以及取正谱而非负谱投影，共同决定了 (1) 的符号。

为直接对照物理约定，令 $\mathcal D_E=\sum_j\gamma_j\nabla_j$，它是反自伴算子；令 $\mathcal D_{E,\chi}^+$ 表示从正 $\chi$ 到负 $\chi$ 的分量。(8) 即 $D_E=-\chi\mathcal D_E$。其正 $\Gamma$ 定义域为负 $\chi$ 空间，而在正 $\chi$ 目标空间上，前因子 $-\chi$ 是非零标量负一。所以它的指标等于 $\mathcal D_{E,\chi}^-$ 的指标，亦即 $\mathcal D_{E,\chi}^+$ 指标的负值，因为这两个分量互为伴随，至多差一个符号。对族指标，在整系数 $K^0(B)$ 中使用伴随恒等式，同样成立。因此 (1) 等价于

$$
 [Q_N]-[P_N]=+3\operatorname{Ind}_{\mathbb C}(\mathcal D_{E,\chi}^+).
 \tag{48}
$$

按通常的定向自旋约定 (8)，平直环面满足 $\widehat A=1$。于是，若酉线丛的整系数曲率／通量类为 $c_1=\sum_{i<j}C_{ij}\,dx_i\wedge dx_j$，则

$$
 \operatorname{Ind}_{\mathbb C}(D_E^+)
   =\int_T \frac12 c_1^2
   =C_{12}C_{34}-C_{13}C_{24}+C_{14}C_{23}
   =\operatorname{Pf}(C).
 \tag{49}
$$

Clifford 符号满足 $\operatorname{tr}(\Gamma c_1c_2c_3c_4)=-4$，与 (49) 的标准定向自旋指标归一化一致：若 $F=2\pi i\sum C_{ij}dx_i\wedge dx_j$，其四次形式为 $-\operatorname{Pf}(F_{ij})/(4\pi^2)=\operatorname{Pf}(C)$。将线丛第一 Chern 类的符号约定反转不影响其平方。因此 (1) 特化为

$$
 I=-3\operatorname{Pf}(C).
 \tag{50}
$$

这与书中常 Abelian 光滑通量域的标量律一致。该一致性用于核对约定，不是证明 (25)、(40) 或族恒等式的前提。保持原生有序核不变而反转给定空间定向，会反转连续定向指标，从而反转所显示的乘数；(50) 使用书中的坐标定向。

### 7.2 自然性

对连续参数映射 $f:B'\to B$，拉回将 $V_N,T_{j,N},T_{5,N},H_N,P_N,Q_N$ 恰送到由 $f^*E$ 构造的相应对象，因为平行移动逐个竖直纤维定义。谱函数演算与该拉回交换。每个范数界均从 $B$ 继承，所以相同 $N_0$ 与谱隙界也适用于拉回。连续解析族指标对拉回自然。因此 (1)、(2)、(40) 与 $f^*$ 交换。

若酉规范同构 $g:E\to E'$ 交织联络数据，则诱导 $G_N=\bigoplus_xg_x:V_N\to V_N'$。端点消去给出 $T_{j,N}'=G_NT_{j,N}G_N^{-1}$。按规定次序相乘，$T_{5,N}$ 也满足相同关系，随后 $H_N,P_N,Q_N$ 亦然。对应连续算子也被交织。所以所有类恒等式在这些同构下不变且自然。全程不把局部规范片当作全局标架。

### 7.3 实际 $G_6$ 系数与保留的惰性块

设 $B\times T$ 上的主 $G_6=S(U(3)\times U(2))$ 族具有定义五秩丛 $D=C\oplus V$，其中两项的秩分别为三和二，且 $\det D\cong\mathbf1$。此处 $D$ 即 H.4.1 的定义丛 $D_5$。分别将定理应用于实际伴随丛

$$
 E_{\bar5}=D^*,\qquad E_{10}=\Lambda^2D,
 \qquad E_s=\mathbf1.
 \tag{51}
$$

诱导联络为酉联络并具有所需的竖直正则性。有限直和使用共同阈值，即三个阈值的最大值。所有移位包括 (4) 均保持种类，所以总核与投影是相应直和。特别地，

$$
 [Q_{R,N}]-[P_{R,N}]
 =-3\left(\operatorname{Ind}D_{D^*}^+
          +\operatorname{Ind}D_{\Lambda^2D}^+
          +\operatorname{Ind}D_{\mathbf1}^+\right),
 \quad R=D^*\oplus\Lambda^2D\oplus\mathbf1.
 \tag{52}
$$

惰性项的族指标为零，但没有删去惰性模。此块的系数与边界特征不依赖 $b$；每个动量处有隙自由符号的正谱秩为二，所以在标准坐标表示中，其正谱丛是 $B$ 上秩为 $2N^4$ 的常值丛。其 $Q$ 丛同样常值且秩相同。因此类差为零，同时保留完整惰性算子。等价地，平直连续自旋 Dirac 算子取平凡系数时指标为零：周期自旋的两手征核维数相等，非平凡标量特征则同时消除两边的常值核。这证明惰性项结论，不给它虚构规范荷，也不改变其差分模板。

对任一上述块，原始格点项仍为 $2\sum_x[E_R|_{B\times\{x\}}]$。它在 (1) 中相消，而非被替换成数值秩。因此实际 $G_6$ 族中非平凡的格点限制丛及其挠元也完整保留。

### 7.4 等式、极限与量词

证明没有先取数值指标的连续极限再舍入为整数。唯一极限是 (28) 的交换子范数趋零，范数取遍整个紧参数族的全局截面。商构造和正合性将该极限转成每个充分大网格上的精确等式；这也解释了为何即使格点丛非平凡，仍有一个共同阈值。

自由质量严格位于有隙区域内部：(15) 在每个动能零点都给出严格非零的标量。不对质量窗端点或原生核零点作断言。定理不要求轻场映射 $D_L$ 无零模；其行、列零空间维数可跳变，投影丛恒等式仍成立。不删额外成对零模，也不删惰性块。所有陈述均针对固定环面及每个固定紧参数族，不提供对体积、联络大小、全部容许链变量或所有族统一的界。

### 7.5 保持原方向的一般相容周期格

若原表示为 $T_\Lambda=\mathbb R^4/\Lambda$，原方向为 $e_1,\ldots,e_4$，则相容坐标网格为

$$
 X_N=(N^{-1}\mathbb Z^4)/\Lambda,
 \qquad N\Lambda\subset\mathbb Z^4.
 \tag{53}
$$

只要这种网格存在，本节即适用；若原坐标约定本来就使用有序周期基，标准表示已经涵盖。存在一个满足 (53) 的整数，就意味着周期基的各矩阵元均为有理数。设 $L$ 为各元最简分母的最小公倍数。逐元检查可知，(53) 等价于 $L\mid N$。这是原网格存在本来就必须满足的条件。

写 $N=LM$。正缩放 $y=Lx$ 将 $T_\Lambda$ 与 $T_{L\Lambda}$ 识别，并把每条原边 $x\to x+e_j/N$ 送到 $y\to y+e_j/M$。由于 $L\Lambda\subset\mathbb Z^4$，存在有限覆盖

$$
 p:T_{L\Lambda}\longrightarrow \mathbb R^4/\mathbb Z^4.
 \tag{54}
$$

记 $\bar E$ 为缩放坐标中的 $E$，包括其边界线。在标准环面上取 Hermitian 系数丛 $F=p_*\bar E$，其纤维为有限个覆盖层上的纤维直和，联络由覆盖层的平行移动诱导。它仍是连续竖直光滑族，具有同类的一致正则性。标准 $M$ 网格上系数为 $F$ 的格点丛，典范地就是缩放后原网格所有格点上的直和。确实，

$$
 \bigoplus_{y\in M^{-1}\mathbb Z^4/\mathbb Z^4}
        \ \bigoplus_{z\in p^{-1}(y)}\bar E_z
 =\bigoplus_{z\in M^{-1}\mathbb Z^4/(L\Lambda)}\bar E_z.
 \tag{55}
$$

重新标记后，左侧每个坐标平行移动恰为右侧的坐标平行移动。因此四个移位的有序乘积及其伴随被精确交织，而非近似交织。所以在此表示中，原生核、$P$、$Q$ 及其原始格点丛都是完全相同的算子与丛。

逐覆盖层收集连续截面，给出 $\bar E$ 与 $F$ 对应连续空间之间的酉映射，并交织坐标 Dirac 算子。从 $x$ 到 $y$ 的正缩放在酉识别后将 Dirac 算子乘以一个正常数，不改变族指标。因此

$$
 \operatorname{Ind}(D_F^+)=\operatorname{Ind}(D_{\bar E}^+)
                         =\operatorname{Ind}(D_E^+).
 \tag{56}
$$

这些整系数等式由交织映射得到，不除以覆盖次数，因而不会丢失挠元信息。对每个充分大的整数 $M$，将已证定理应用于 $F$。以上证明不要求 $5\mid M$，所以即使 $M=N/L$ 不是五的倍数，也能对每个充分大且满足 $5\mid N$ 的原相容 $N$ 得到结论，没有添加额外共尾条件。在此一般网格上，(41) 写为 $[V_N]=|X_N|[E|_{B\times\{x_0\}}]$。

对实际 $G_6$ 系数，在此论证中分别推前已经形成的伴随丛 $D^*$、$\Lambda^2D$、$\mathbf1$；不声称外平方与 $p_*$ 交换。$T_\Lambda$ 上固定的标量边界和乐已包含在 $\bar E$ 及其诱导平行移动中，它在较小环面上不必成为标量和乐。允许一般系数丛的定理恰好容纳该诱导丛。这完成定理在一般周期及原方向约定下的解释。
:::

## 8. 源空间、归属与物理意义 {#sec-ou-apph-native-family-meaning}

(1) 的类就是 H.4.2 的虚源不平衡：列空间为 $P_N$，行空间为 $Q_N^*$。取其行列式，得到 [H.4.5](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes) 的相对 Weyl 线 $\det Q_N\otimes(\det P_N)^*$。因此这条整系数恒等式在该处提供三份拓扑响应，包括挠元和非平凡格点丛。

第 7 章已有原生自由质量窗、常 Abelian 光滑通量标量律、有限程全阶 jet 构造、壳抬升测度及普通紧参数族／细化比较。(6) 不使用 jet 修改或壳抬升的十九层算子。Aoki 等 [A] 给出普通 Wilson／连续比较，并讨论族数据及其限制。Adams [AdF] 构造 overlap 族及参数球面上的积分 Chern 荷；[AdC] 处理标量经典连续极限。Yamashita [Y, 定理 3.1] 的目标为 $K^0(\mathrm{pt})$。这些结果本身不能识别 $B$ 上对挠元敏感的原生类。Kubota [K] 提供普通整系数族定理及通用符号／几乎表示框架。此处增加的是对不变原生符号及有序词的 (25)–(40) 比较，并保留原始格点丛。一般族指标理论与 Bott 周期性仍归属于既有理论。

此拓扑响应没有给出精确源泛函分解、三个各自局域的味场、相位或全部插入的一致性、相互作用正测度、体积一致的测度流局域性、整个容许链空间上的全局单位截面、被选定的作用量或 Higgs 域、镜像解耦，或三代的物理唯一性。普通 Wilson 行列式截面和 Higgs／Kato 构造并未因此转移到完整原生规范域。原生五步核、壳抬升十九层构造以及三个独立物理副本仍是不同对象。

本结果不使用黎曼猜想，也不调用一般线性误差或投影等价公理。完整义务仍为 Q1：共同作用量、规范与重阈值、绝对单位及 Higgs 层级；Q2：恰好三代相互作用手征费米子，具有正、局域、规范不变、无倍增的四维连续测度，并实现镜像解耦；Q3：味、微中子、质子稳定性与 $c_6$ 来自同一真空；Q4：Lorentz 螺旋度二、Newton 常数与暗能量。账本仍为 **4/4 MODEL、0/4 第一原理**，统一问题仍未解决。

## 参考文献

**[K]** Yosuke Kubota，*The index theorem of lattice Wilson–Dirac operators via higher index theory*，[arXiv:2009.03570v1](https://arxiv.org/html/2009.03570v1)。定义 1.3 与注记 1.5 固定算子、质量尺度及正谱投影的减项；第 2.2–2.3 节固定格点纤维及平行移动；第 3.2–3.3 节给出通用符号与商代数框架；定理 5.1(1) 提供 (43)，约定匹配的限定见上文第 6 节。

**[A]** Shoto Aoki、Hidenori Fukaya、Mikio Furuta、Shinichiroh Matsuo、Tetsuya Onogi、Satoshi Yamaguchi，*The index of lattice Dirac operators and K-theory*，[arXiv:2407.17708v2](https://arxiv.org/html/2407.17708v2)，普通 Wilson 比较及附录 A 的族数据。

**[AdF]** David H. Adams，*Families index theory for Overlap lattice Dirac operator. I*，[arXiv:hep-lat/0109019v4](https://arxiv.org/html/hep-lat/0109019v4)，overlap 族与积分 Chern 荷。

**[AdC]** David H. Adams，*On the continuum limit of fermionic topological charge in lattice gauge theory*，[arXiv:hep-lat/0009026v1](https://arxiv.org/html/hep-lat/0009026v1)，标量普通 Wilson 连续比较。

**[Y]** Mayuko Yamashita，*A lattice version of the Atiyah–Singer index theorem*，[arXiv:2007.06239v3](https://arxiv.org/html/2007.06239v3)，定理 3.1，目标为标量 $K^0(\mathrm{pt})$ 的一般符号定理。

**[AS]** M. F. Atiyah、I. M. Singer，*The Index of Elliptic Operators: IV*，Annals of Mathematics 93 (1971)，119–138，[doi:10.2307/1970756](https://doi.org/10.2307/1970756)，连续族指标、自然性与同伦不变性。其平直环面标量公式为 (49)；原生比较使用整系数 $K$-理论，而非仅用该公式。

