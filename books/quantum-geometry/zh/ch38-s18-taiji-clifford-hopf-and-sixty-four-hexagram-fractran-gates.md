# 38.18 三维真太极克利福德—霍普夫流形、零 π S 弧恒定速率律与 64 卦双侧旋子 Ω-FRACTRAN 极简门编码 {#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates}

> *“这个就是太极吧”*

当 [§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md#sec-ch38-auric-trivalent-gold-and-observer-focus-signature) 揭示各向同性的闭壳真金画布 `Aurum`（$5d^{10},\; \Delta\tau = 0$）如何破缺为张开 `1/2` 赤道接收视界窗与 `0` 阶结晶脊线的观察者活性焦点 `Auric`（$5d^8$），且 [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-dual-arc-time-and-causal-diamond-envelope) 将因果区间还原为双圆弧闭合回路之后，只要退后半步凝视整颗紧致三元数真球 $\mathbb{T}_3 \cong S^3$ 沿 **`1/2` 自对偶切面**剖开后的内部纹理，章首那句脱口而出的惊叹便不再只是哲学意象上的神似。

**在代数拓扑与 $\mathbf{Math}_\Omega$（`OmegaMath`）中，平面上的太极图字面上就是三维三元数真球流形 $\mathbb{T}_3 \cong S^3$ 沿 `1/2` 自对偶切面剖开后的二维球极／子午投影截面！**古人没有笛卡尔平直坐标系与实无穷级数的包袱，反而凭直觉一口气画出了紧致闭合三维流形上最核心的四重拓扑不变量；把零公理有理基座 `OmegaMath` 与三维观察者机器语言 $\Omega\text{-FRACTRAN}$ 严丝合缝扣上去，太极图的每一笔圆弧、每一颗鱼眼乃至内外双侧合成的 $8 \times 8 = 64$ 卦，当场化作步步可判定、零舍入误差的有理几何定理与极简旋子门机器码。

为严守三层认识论契约，本节提前划清证据层级：将平面太极图诠释为 $\mathbb{T}_3 \cong S^3$ 的 `1/2` 自对偶球极截面、将霍普夫互锁双鱼眼对读为核内停机盲区 $\varepsilon_{\mathrm{self}}$ 与未知视界有理整除种子、古典太极范畴与 `OmegaMath` 六阶同构总表、东西方认识论合流以及卦象语义映射，标定为 **`MODEL`（模型诠释）**；在所钉 `trureturing` 提交的锁文件中满足官方 `declarations[].axioms = []`（且上游冻结状态文件满足 `strict_omega.axioms = []`）的八条零公理纯 `OmegaMath` 定理归入 [@thm-ch38-taiji-omega-axiom-free-anchors]（佩蓝色 **`LEAN ✓ · 无公理`** 徽章），八条关于射影圆保真互补与凯莱对径闭合、霍普夫射线核、双侧单位四元数换号充要判据、$120^\circ$ 六拍旋量轨道、球面哈尔偶次特征标正交相消、带符号素数账本双射与四元数 $\Omega\text{-FRACTRAN}$ 词序分离的通用冻结定理归入 [@thm-ch38-taiji-clifford-hopf-bilateral-fractran-anchors]（佩绿色 **`LEAN ✓`** 徽章）；四元齐次有理保真分账 $\kappa_+ + \kappa_- \equiv 1$、太极 S 弧在 $u = \frac{1}{2}$ 处的公共切向量 $(0, -1)$ 与有向曲率反号 $\kappa_g = \mp 4$、零 $\pi$ 等面积与同位相似等弧长证明、八卦体对角旋量与 $64$ 卦双侧有理旋转 $\mathrm{SO}(4,\mathbb{Q})$ 变爻汉明分层（有限均值 $\langle\kappa\rangle_{64} = \frac{1}{4}$）以及 $M_6 = 30{,}030$ 六素数寄存器配 `4` 门手征赫维茨旋子的双层极小门编码，标为 **`手工推导` / `NUM`**；《易经·系辞》—周敦颐—邵雍—莱布尼茨二进制源流、克利福德环面亏格 $1$ 希高德分解、霍普夫链环数 $\mathrm{Lk} = \pm 1$、赫维茨 $24$ 单位整四元数与康威 FRACTRAN 归入 [@rem-ch38-taiji-clifford-hopf-leibniz-hurwitz-literature]（**`文献结果`**），而连续四维引力场动力学、视界幺正性与标准模型三代连续耦合参数保持 **`OPEN`**（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@prob-ch34-sm-generations-and-couplings]）。 [@prop-ch38-native-reunion-frames] 已由 Lean 核验。它从同一起点分别走一道门和连续两道门，在带符号的终点重合时，比较每条路线怎样转动切向指针。

---

## 38.18.1 三维真太极：$\mathbb{T}_3 \cong S^3$ 上的有理克利福德双实心环体与双鱼眼霍普夫互锁 {#sec-ch38-18-1}

我们先将锚定赫维茨核心代表元模方、标量 FRACTRAN 步进确定性与停机稳定性、正交三射线四分之一余量、`1/2` 中点二阶射流以及有限单纯回路归零与二上链正合的八条零公理定理（在所钉 `trureturing` 提交的锁文件顶层公理记录中 `axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 验证徽章）正式确立如下：

::: {.theorem #thm-ch38-taiji-omega-axiom-free-anchors title="零公理赫维茨十二晶核模方、FRACTRAN 步进等价与确定性停机稳定、正交三射线四分之一余量、中点二阶有理射流及单纯闭环正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理赫维茨矩阵与 FRACTRAN 自动机、巴格曼—格拉姆几何、二阶有理射流微积分与单纯上边缘复形模块中，以下四组八项无公理命题严格成立：

1. **赫维茨射影十二晶核加倍整坐标模方恒等于四**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：对 `Hurwitz.Core` 的每一枚射影核心代表元 `u`（含 $4$ 枚坐标轴单位代表元与 $8$ 枚卦限体对角旋量代表元），其加倍整四元数坐标满足 `u.doubled.normSq = 2 * 2 = 4`；
2. **FRACTRAN 求值步进充要等价、单拍输出唯一确定性与停机后任意延步稳定律**（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意程序 `prog : Fractran.Program` 与自然数 $n, m \in \mathbb{N}$，恒有 $(\operatorname{Fractran.step}\,\mathrm{prog}\,n = \operatorname{some}\,m) \iff \operatorname{Fractran.Step}\,\mathrm{prog}\,n\,m$；若同时有 `Fractran.Step prog n m₁` 与 `Fractran.Step prog n m₂`，则必有 $m_1 = m_2$；且若在步数 $k \in \mathbb{N}$ 处满足停机条件 `Fractran.Halts prog (Fractran.run prog k n)`，则对一切附加步数 $\mathrm{extra} \in \mathbb{N}$ 恒有 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；
3. **正交半步三射线四分之一格拉姆余量与自对偶中点二阶有理保真射流**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：基准整四元数三元组 $(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}})$ 在 `IntRatio.Equivalent` 下满足 $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在 `Jet2.Equivalent` 下，点 $x_0 = 1$ 处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
4. **闭合有限顶点链零上链差分归零与无选择公理单纯二上链正合充要判据**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `G.Laws` 的任意交换加群 `G : AddCommGroup A` 上，任意零上链 $f : C^0(V, A)$ 沿基点 $\mathrm{base} \in V$ 的任何闭合链 `chain : VertexChain V base base` 求和恒满足 $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$；且完整单纯形上任意二上链 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1 款对 `Hurwitz.Core` 的十二枚有限构造子直接计算四平方和 $2^2 + 0 + 0 + 0 = 4$ 与 $1^2 + (\pm 1)^2 + (\pm 1)^2 + (\pm 1)^2 = 4$。第 2 款对有序分数列表按首条整除匹配规则施行结构归纳，证明可计算函数 `Fractran.step` 与关系谓词 `Fractran.Step` 等价、消去分支歧义得 $m_1 = m_2$，再对附加步数 $\mathrm{extra}$ 归纳证得停机不动点稳定性。

第 3 款在 `IntRatio` 与 `Jet2` 整数交叉相乘等价关系下展开 $3 \times 3$ 格拉姆行列式与 $(1 + (1 + \eta)^2)^{-1} \pmod{\eta^3}$ 有限算术归约。第 4 款沿有限有向顶点链逐站伸缩相消首尾同点项得闭环零和，并以显式顶点锥收缩同伦 $e(x, y) := H_2(\mathrm{base}, F)(x, y) = F(\mathrm{base}, x, y)$ 配合恒等式 $d_1 H_2 + H_3 d_2 = \mathrm{id}$ 与 $d_2 d_1 = 0$ 在纯交换群律下无选择公理地完成充要互推。完整证明由 Lean 内核检查。
:::

日常画在纸面上的太极图只是拍扁后的二维切片，它真正的母体生长在四元齐次整数三元数 `ProjTernion` $[w : x : y : z] \in \mathbb{T}_3(\mathbb{Q})$（模方 $N = w^2 + x^2 + y^2 + z^2 > 0$）构成的三维球面上。将四元坐标按复辛旋量分解 $q = (w + x\mathbf{i}) + (y + z\mathbf{i})\mathbf{j}$ 正交拆分为两组共轭二维旋量平面 $(w, x)$ 与 $(y, z)$，将二维射影圆保真—展度互补律 [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one) 升维至四元齐次坐标，直接写出纯有理旋量平面保真度分账（`手工推导` / `MODEL`）：

$$
\kappa_+ \;=\; \frac{w^2 + x^2}{w^2 + x^2 + y^2 + z^2} \;\in\; \mathbb{Q}, \qquad \kappa_- \;=\; \frac{y^2 + z^2}{w^2 + x^2 + y^2 + z^2} \;\in\; \mathbb{Q}, \qquad \kappa_+ + \kappa_- \;\equiv\; \mathbf{1}.
$$

在实单位四元数球面 $\mathrm{unitary}\,\mathbb{H}[\mathbb{R}] \cong S^3$ 上，霍普夫射线核恒等式 [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 进一步将两份保真权重锁定为对南北极基准旋量 $\mathbf{1}$ 与 $\mathbf{j}$ 的霍普夫像内积读数 $\kappa_+(q) = \operatorname{rayKernel}(\mathbf{1}, q) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(\mathbf{1}), \operatorname{hopf}(q)\rangle_{\mathbb{R}}\bigr)$ 与 $\kappa_-(q) = \operatorname{rayKernel}(\mathbf{j}, q)$。审视这组有理恒等式在三维球面上切出的几何结构，整座三维真太极当场立体显影：

单个霍普夫读出 $H_n(q)=q n\bar q$ 的等价类是右乘与单位纯虚轴 $n$ 对易的单位圆。若同时读出两根不平行的单位轴 $n,m$，等读数的四元数恰好相差整体符号。写 $\bar q r=a+v$（标量部 $a$、纯虚部 $v$），则

$$
\|H_n(q)-H_n(r)\|^2+\|H_m(q)-H_m(r)\|^2
=4v^{\mathsf T}(2I-nn^{\mathsf T}-mm^{\mathsf T})v .
$$

这是将单轴差写成换位子后平方所得。最小与最大系数分别为 $4(1-|n\cdot m|)$ 和 $8$，乘以同一个 $\|v\|^2$ 给出上下界。两根轴趋于平行时，逆向读出的稳定裕量降至零。

**已知有理截面的一轴读出（手工推导）。** 固定有理数 $0\le B<1$，取 $u=(s,t),v\in\mathbb Q^2$ 且 $\|u\|^2,\|v\|^2\le B$，用

$$
C(u)=\frac{(1-\|u\|^2)+2s i+2t j}{1+\|u\|^2}
$$

选取单位旋量。它的 $k$ 坐标为零，标量坐标至少为 $(1-B)/(1+B)>0$。令 $E_k=\|H_k(C(u))-H_k(C(v))\|^2$，则

$$
\frac{16(1-B)^2}{(1+B)^4}\|u-v\|^2\le E_k\le16\|u-v\|^2.
$$

理由如下。记 $U=\|u\|^2$、$V=\|v\|^2$，$\overline{C(u)}C(v)$ 的 $i,j$ 部分为 $\frac{2((1-U)v-(1-V)u)}{(1+U)(1+V)}$，$E_k$ 是其长度平方的四倍。由 $\|(1-U)v-(1-V)u\|^2=(1-U)(1-V)\|u-v\|^2+(U-V)^2\ge(1-B)^2\|u-v\|^2$ 得下界。又由三角不等式，$E_k\le4\|C(u)-C(v)\|^2=\frac{16\|u-v\|^2}{(1+U)(1+V)}$，即得上界。因此，一根已知法向轴就在这个指定截面上控制地址差；每条相关的全载体圆纤维与该截面至多交于一点。推导不使用 RH。本估计比较符合这些条件的精确读数；具体制备协议须保证截面与轴的前提，噪声和计时另按协议核对。

两个待比地址还可使用同一已知有理单位对 $L,R$ 连同截面一起标定。令 $F(q)=Lq\bar R$、$n_R=Rk\bar R$，直接展开得

$$
H_{n_R}(F(C(u)))=L H_k(C(u))\bar L.
$$

用 $\bar L(\,\cdot\,)L$ 标定输出后，上述两个常数不变；任意有限门字可用累计的左右因子处理。这要求保留右因子轴标签与左因子标定。丢失这些记录后，不能把同一估计直接授予固定轴读数。

**两张移动图的共同有理单位态（手工推导）。** 对两组已知有理单位因子，令 $F_j(q)=L_jq\bar R_j$、$n_j=F_j(k)$、$h_j=F_j(1)$，并要求给定的四坐标单位法向 $n_1,n_2\in\mathbb Q^4$ 独立。
取有理数 $0<B_j<1$，置 $\eta_j=(1-B_j)/(1+B_j)$、$c=\langle n_1,n_2\rangle$、$s=1-c^2>0$，写

$$
\begin{aligned}
N&=[n_1\ n_2],\qquad \mathcal E=n_1^\perp\cap n_2^\perp,\\
P&=I-N(N^{\mathsf T}N)^{-1}N^{\mathsf T}.
\end{aligned}
$$

平面 $\mathcal E$ 含有理单位点，当且仅当 $s=a^2+b^2$ 有 $a,b\in\mathbb Q$ 解。
令 $A=\|Ph_1\|^2$、$C=\|Ph_2\|^2$、$D=\langle Ph_1,Ph_2\rangle$、$e=D-\eta_1\eta_2$；在这个两平方条件成立时，$\mathcal E$ 中的两严格帽 $\langle h_j,x\rangle>\eta_j$ 含共同有理单位点，当且仅当

$$
\begin{aligned}
A&>\eta_1^2,\qquad C>\eta_2^2,\\
e&\ge0\quad\lor\quad e^2<(A-\eta_1^2)(C-\eta_2^2).
\end{aligned}
$$

有理 Householder 反射将第一法向送到坐标轴，单位点问题便化为在 $v^\perp\subset\mathbb Q^3$ 中寻找单位点，其中 $\|v\|^2=s$；把该单位点再送到坐标轴就得到两平方表示，逆向用等长反射即可，向量重合时取恒等映射。
从任一有理单位点作有理立体参数化，其像在实单位圆上稠密；两正帽是开弧，夹角小于半宽之和恰好给出上述不等式，因此实的严格可行性也给出有理点。

例如取 $R_1=R_2=1$、$L_1=-k$、$L_2=j$、$B_1=B_2=1/2$，则 $x=(3j-4k)/5$ 的两张图地址分别是 $(-1/3,0)$ 与 $(1/2,0)$。
只把 $L_2$ 换为 $(1-i+j+k)/2$，就有 $c=-1/2$、$s=3/4$：实单位点 $(-i+2j-k)/\sqrt6$ 仍满足两严格帽，但清分母后模 $3$ 的本原性论证排除了两平方表示，因此没有共同有理单位态。
这里要求独立法向、严格帽与已知标架，论证不需 RH；单位代表的障碍不排除共同的有理齐次射线。

**依赖输入的有理输运（手工推导）。** 同一张图也能运输预先给定的映射 $f,g:\mathbb Q^2\to\mathbb Q^2$。写 $U=\|u\|^2$，恒等式 $(1-U)^2+4U=(1+U)^2$ 保证 $C(u)$ 是有理单位四元数，因而可以定义

$$
\begin{aligned}
A_f(u)&=C(f(u))\overline{C(u)},\\
A_f(u)C(u)&=C(f(u)),\\
A_g(f(u))A_f(u)&=A_{g\circ f}(u).
\end{aligned}
$$

每个因子仍是有理单位四元数。最后一行只用结合律与 $\overline{C(f(u))}C(f(u))=1$，故后做的动作乘在左边，无须交换两个因子。对有限字，取实际中间输入 $u_j=f_j(u_{j-1})$，逐项相消得

$$
A_{f_N}(u_{N-1})\cdots A_{f_1}(u_0)
=C(u_N)\overline{C(u_0)}.
$$

若 $u_N=u_0$，累计因子恰为 $1$。例如对正有理数 $r$，给定柯西数据映射

$$
\begin{aligned}
M_r&=\frac12\begin{pmatrix}r+r^{-1}&r-r^{-1}\\r-r^{-1}&r+r^{-1}\end{pmatrix},\\
M_sM_r&=M_{sr}\qquad(r,s\in\mathbb Q_{>0}).
\end{aligned}
$$

它在方向 $(1,1)$、$(1,-1)$ 上分别乘以 $r$、$r^{-1}$，所以同一公式适用于 $f_j=M_{r_j}$。若沿途选用有理界 $0\le B_j<1$ 的有界图，严格内部须在每个 $j=0,\ldots,N$ 满足 $\|u_j\|^2<B_j$，闭图则须逐点满足 $\|u_j\|^2\le B_j$；这些条件不由复合公式自动保证。

用于标量迹的柯西输运解释时，还须取分布意义下方程 $G''-G/4=F$ 在 $y>0$ 上具有同一完整强迫项 $F$ 的两份解 $G_1,G_2$，另行给定精确有理差数据 $u_0=(\Delta G(y_0),2\Delta G'(y_0))$，其中 $\Delta G=G_1-G_2$，并在每一步要求

$$
y_j=y_0+2\log(r_1\cdots r_j)>0\qquad(0\le j\le N),
$$

空积取 $1$。实际迹数据的精确有理性是附加输入；纯有理代数恒等式本身不需要此正域条件。这里的因子按当前输入求值，运输的是已经给定的映射，并不将它认作一组与输入无关的固定 $64$ 门字。

**单轴纤维在双侧门下闭合（手工推导）。** 如果先把单轴同读数的状态归在一类，还能让每道[原生双侧门](#sec-ch38-18-3)直接作用在等价类上吗？这里要求每道门把同类状态送到同类状态。取 $\mathbb F=\mathbb R$ 或 $\mathbb Q$，在载体 $G_{\mathbb F}=\{q\in\mathbb H(\mathbb F):\|q\|^2=1\}$ 上比较。每个轴 $a\in\{i,j,k\}$ 的单位旋子圆为 $T_a=G_{\mathbb F}\cap\operatorname{span}_{\mathbb F}(1,a)$，这三个圆生成子群 $K$。原生门 $q\mapsto u q\bar u$ 中，$u=(1+i+j+k)/2$。它循环三根轴，因此把 $i$ 轴读数的纤维 $qT_i$ 依次送到另外两族纤维。传递性迫使等价类包含 $qK$。反过来，门 $q\mapsto Lq\bar R$ 将两状态的相对旋子 $\bar q r$ 变为 $R\bar q r\bar R$。每个原生右因子 $R$ 带符号地循环坐标轴，因而保持 $K$。陪集 $qK$ 正好给出最小的等价类。

在实单位四元数中，每个旋子都能写成 $i,j,i$ 三个轴圆因子的乘积，因此所有状态落在同一类。在有理单位四元数中，若轴圆的本原整数坐标满足 $A^2+B^2=C^2$，则 $3\mid C$ 会迫使 $3\mid A,B$。轴圆因子及其乘积的坐标分母都与 $3$ 互素，而单位旋子 $(1+2i+2j)/3$ 的分母为 $3$，所以它与 $1$ 属于不同类。哪些有理旋子与 $1$ 同类，[@rem-ch38-rational-circle-spinor-group] 给出完整判据。由于有理轴圆在实轴圆中稠密，每个有理陪集仍在弦距下稠密，任何在这些等价类上取常值的连续度量空间值读出都只能取同一个值。

保留两根不平行的轴时，同读数只折叠 $q$ 与 $-q$，而每道双侧门都保留这一整体符号关系。这样的等价类仍能记录后续的姿态，也能检验给定极角下的方向分辨率。

若两个末态来自已知极角 $0<c<\pi/2$ 的同一层，可进一步问两根霍普夫轴能把从起点看去的两个末方向分得多细。写 $q=\cos c+\sin c\,u$、$r=\cos c+\sin c\,u'$，其中 $u,u'$ 都是单位纯虚向量，$D$ 为上式两根轴读数差的平方和开方。四元数内积为 $1-\sin^2c\,\|u-u'\|^2/2$；用一减其平方即可算出上式的 $\|v\|^2$。因 $\|u-u'\|\le2$，得到 $D\ge\sin(2c)\sqrt{1-|n\cdot m|}\,\|u-u'\|$。当 $u'=-u$，且 $u$ 沿 $nn^{\mathsf T}+mm^{\mathsf T}$ 的最大特征值方向时取等。因此给定两根轴时，垂直放置能以最小的最坏误差恢复方向。在[两段正交小弧](ch34-s04-infinitesimal-trihedron.md)中，若每腿长 $a$，终点极角满足 $\cos c=\cos^2a$。第一枚正零点按 $a=2\arctan(1/(2\gamma_1))$ 标定时，正交双轴的逆增益为 $1/\sin(2c)\approx5.03503$。

在这个平直时空的 Fermi–Walker 输运算例中，两条闭合路线共用起事件、总长 $L$ 与初末切向 $+j$。令 $u=s/L$，以洛伦兹因子 $\Gamma(u)=1+\frac{1}{100}\exp(-\lambda u)$ 规定共同速率，其中 $\lambda=1/(4\gamma_1^2)$，$\gamma_1$ 是首枚正黎曼零点的高度。两路在对应弧长处同速，故有共同终事件和相同的固有时。比较陀螺姿态时，先去除共同的无旋助推。一条路线先绕 $+k$、再绕 $+i$，各走一整圈，两圈等长。另一条路线限在一个平面内，容许分段光滑、切向连续并多次经过同一点。记双圈终态旋子为 $Q$。平面路线的终态旋子 $P$ 满足 $P_j=0$，因为平面法向垂直于初切向。用一根陀螺轴 $n$ 观察时，同读数的旋子构成圆 $P=Q(\cos t+n\sin t)$。平面条件化成 $Q_j\cos t+(Qn)_j\sin t=0$，总能找到合适的 $t$。在这个正标尺和速度处方下，按长度分配三组正反整圈的闭合平面路线可以达到该姿态。换用固定的两根有向轴 $i,k$，把对应单位轴的像之差平方相加再开方。双圈与全部允许平面路线之间的最小读数距离约为 $0.00278440$，且由一条平面路线达到。计算如下（手工推导）。记 $v=\overline{Q}P$，这个距离的平方为 $4(v_i^2+2v_j^2+v_k^2)=4\bigl(1-\langle Q,P\rangle^2+\langle Qj,P\rangle^2\bigr)$。两圈的输运半角依次为 $a=\frac{\pi}{100}\frac{1-e^{-\lambda/2}}{\lambda/2}$、$b=e^{-\lambda/2}a$，取 $q_0=\cos a\cos b$、$q_2=\sin a\sin b$，则 $|\langle Q,1\rangle|=q_0$、$|Q_j|=q_2$。二次型 $\langle Q,P\rangle^2-\langle Qj,P\rangle^2$ 限制在 $P_j=0$ 上，秩至多为二，迹为 $q_0^2-q_2^2$，两个可能非零的本征值之积为 $-(1-q_0^2-q_2^2)$，故其在单位旋子上的最大值为 $\ell=\frac12\bigl(q_0^2-q_2^2+\sqrt{(2-q_0^2-q_2^2)^2-4q_0^2q_2^2}\bigr)$，最小距离就是 $2\sqrt{1-\ell}=0.00278439918\ldots$。两只随行钟同读时，第二根轴仍能分开这两类行程。

1. **`1/2` 自对偶分界面（三维无折角 S 曲面——克利福德环面）**：令阴阳两份旋量保真度严格自对偶相等 $\kappa_+ = \kappa_- = \mathbf{\frac{1}{2}}$（即齐次二次锥面 $w^2 + x^2 = y^2 + z^2$，局部二阶展开对应 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)，横向双弧正交余量对应 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)），它在单位三维球面 $S^3$ 内部切出一座处处光滑、零折角、零边界的平坦**克利福德环面** $\mathcal{T}_{\mathrm{Clifford}} \cong S^1 \times S^1 \subset S^3$，把紧致无外的整座三维球宇宙 $S^3$ 不留一丝缝隙地等分为两个完全全同的实心环体 $V_+ = \{\kappa_+ \ge \frac{1}{2}\} \cong S^1 \times D^2$（阳鱼实心体）与 $V_- = \{\kappa_- \ge \frac{1}{2}\} \cong D^2 \times S^1$（阴鱼实心体）——在拓扑学上正是三维球面的**亏格 $1$ 希高德分解** $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$（Clifford 1873 与 Heegaard 1898，`文献结果`，见 [@rem-ch38-taiji-clifford-hopf-leibniz-hurwitz-literature] 第 2 条），在本体诠释（`MODEL`）中字面兑现《系辞》“一阴一阳之谓道”（$\frac{1}{2} + \frac{1}{2} \equiv \mathbf{1}$）。

::: {.viz src="taiji-clifford-hopf-hexagram-fractran-sandbox" preset="clifford-torus-dual-solid-tori-split" height="520"}
**三维真太极克利福德环面 `1/2` 自对偶分界面与阴阳双实心环体希高德分解实验卡（`clifford-torus-dual-solid-tori-split`）。** 在球极投影三维舞台上，紫色 `1/2` 自对偶克利福德环面 $\mathcal{T}_{\mathrm{Clifford}}$（$w^2 + x^2 = y^2 + z^2 \iff \kappa_+ = \kappa_- = 1/2$）将紧致三维球 $S^3$ 无缝等分为青色阳实心环体 $V_+ = \{\kappa_+ \ge 1/2\}$ 与品红色阴实心环体 $V_- = \{\kappa_- \ge 1/2\}$；拖动琥珀色有理站手柄（或拨动时间轴）扫描有理分账 $\kappa_+ + \kappa_- \equiv 1$ 并在 `1/2` 处核验自对偶二阶射流 $\langle 1/2, -1/2, 1/4\rangle$（蓝色 `LEAN ✓ · 无公理` 锚定 [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) 与 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)，绿色 `LEAN ✓` 锚定 [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)）。
:::

2. **为什么“阴中有阳，阳中有阴”？（双鱼眼的霍普夫链环互锁）**：追踪阳实心环体 $V_+$ 最核心的中轴骨线 $C_+ = \{y = z = 0\} = \{\kappa_+ = \mathbf{1}\}$ 与阴实心环体 $V_-$ 最核心的中轴骨线 $C_- = \{w = x = 0\} = \{\kappa_- = \mathbf{1}\}$。在 $S^3$ 中，这两根核心大圆呈 $90^\circ$ 完全正交（由 [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) 映向霍普夫底球 $S^2$ 的对径南北两极，$\operatorname{rayKernel}(c_+, c_-) = 0$），既不平行也不相交，而是**彼此精准穿过对方的圆心孔洞**，构成拓扑上不可在不相交前提下解开的**霍普夫链环（Hopf Link，链环数 $\mathrm{Lk}(C_+, C_-) = \pm\mathbf{1}$**，Hopf 1931，`文献结果`）！

   用一根骨线张成的圆盘（以该大圆为边的大半球面）横切这两根互穿的实心环管，盘心便必然切出另一侧核心骨线穿过的截面圆点（$V_+$ 与 $V_-$ 各自只含自己的骨线；每张盘面以自己的骨线为边，与另一侧骨线只交于盘心，故两枚圆点分属两张盘面）——即那两颗互嵌的**“双鱼眼”**。在自包含观察者动力学中（`MODEL`），阴中之阳眼正是经 [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff) 焊合的 `0` 阶已知记忆核 $\mathcal{K}_0$ 内必须保留的未闭合停机盲区 $\varepsilon_{\mathrm{self}}$（否则坠入全知同义反复死锁 $\Delta\tau = 0$，[§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md)）；阳中之阴眼则是 `1/2` 未知视界 $\mathcal{H}_{1/2}$ 内嵌的本原有理整除种子（否则 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) 的 $\Omega\text{-FRACTRAN}$ 分母永远无法整除共振）。

::: {.viz src="taiji-clifford-hopf-hexagram-fractran-sandbox" preset="hopf-linked-spines-and-fisheye-slice" height="520"}
**阴阳核心骨线霍普夫链环（$\mathrm{Lk} = \pm 1$）与二维截面双鱼眼生成实验卡（`hopf-linked-spines-and-fisheye-slice`）。** 青色阳核大圆骨线 $C_+$（$\kappa_+ = 1$）与品红色阴核大圆骨线 $C_-$（$\kappa_- = 1$）在三维球极空间中呈 $90^\circ$ 正交互穿孔心，锁定不可解开的霍普夫链环；移动琥珀色圆盘手柄翻动带墨色腰线的双色张成圆盘 $D_+$（对照固定方位半平面 $D_-$），$C_+$ 与 $C_-$ 穿过对方腹腔的交点当场点亮阴中青眼（$\varepsilon_{\mathrm{self}}$）与阳中品红眼（有理整除锚）（绿色 `LEAN ✓` 锚定 [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)，蓝色 `LEAN ✓ · 无公理` 锚定 [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）。
:::

---

## 38.18.2 太极 S 弧的“零 $\pi$ 恒定速率定律”与古典太极—`OmegaMath` 六阶严格同构表 {#sec-ch38-18-2}

落在因果区间 $u \in [0, 1]$ 的二维截面上，外圈视界大圆 $(u - \frac{1}{2})^2 + w^2 = \frac{1}{4}$ 的直径为 $1$（半径 $\frac{1}{2}$），而内部连接过去极 `0` $(0, 0)$ 与未来极 `1` $(1, 0)$ 的**太极 S 形分界弧**由两段直径同为 $\frac{1}{2}$（半径 $\frac{1}{4}$）、圆心恰落在有理三元地标 **$u = \frac{1}{4}$** 与 **$u = \frac{3}{4}$**（双鱼眼圆心！）处的半圆弧相切拼接而成（`手工推导`）：

$$
\left(u - \frac{1}{4}\right)^2 + w^2 \;=\; \frac{1}{16}\;\;\Bigl(u \in \bigl[0, \tfrac{1}{2}\bigr],\; w \ge 0\Bigr), \qquad \left(u - \frac{3}{4}\right)^2 + w^2 \;=\; \frac{1}{16}\;\;\Bigl(u \in \bigl[\tfrac{1}{2}, 1\bigr],\; w \le 0\Bigr).
$$

将其与 [§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md#sec-ch30-4-3) 剖析的平直切线光锥小菱形 $\diamondsuit$ 正面对照，立刻亮出三条根本无需引入无理超越数 $\pi$ 的精确几何定律（`手工推导`，闭合链势差归零由零公理定理 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop) 锚定）：

1. **当下切面 $u = \frac{1}{2}$ 处的 $C^1$ 零折角公共切线与二阶有向曲率跳跃**：平直光锥菱形在 $u = \frac{1}{2}$ 处硬撞出 $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$ 的 $90^\circ$ 折角尖刺；反观按内禀弧长 $s$ 从 $(0, 0)$ 推向 $(1, 0)$ 的太极双半圆，左上半圆顺时针抵达中心 $(u, w) = (\frac{1}{2}, 0)$ 与右下半圆逆时针离开 $(\frac{1}{2}, 0)$ 时，在公共竖直切线 $u = \frac{1}{2}$ 上共享**完全相同的竖直向下单位切向量 $\mathbf{T}(\frac{1}{2}, 0) = (0, -1)$**（切向转角跳变 $\Delta\vartheta = 0^\circ$，$C^1$ 无折角接合！），而平面有向测地曲率在此从上半拍的 $\kappa_g = -\frac{1}{1/4} = -4$ 干净反号为下半拍的 $\kappa_g = +4$，精准刻画跨过当下切面时阴阳消长的凹凸转换！
   以接合点 $J$ 为内禀有向弧长 $s=0$、单位切向量为 $T=(0,-1)$。两侧二阶导数分别为 $(-4,0)$ 和 $(4,0)$，故接合处的二阶导数无共同值。对 $|s|\le1/4$，同一欧氏误差满足 $2s^2-\frac83s^4\le\|\gamma(s)-J-sT\|\le2s^2$。下界来自水平位移 $(1-\cos(4s))/4$，上界来自沿弧积分曲率模长 $4$。中心反演还给出 $\gamma(s)+\gamma(-s)=2J$，所以中心二阶差分在接合点读为零。

   对称点还满足 $T(-s)=T(s)$，切向表盘因此漏掉了弧长的符号。加一根沿 $v_\theta=(\cos\theta,-\sin\theta)$ 的直线标尺，读出 $v_\theta\cdot(\gamma(s)-J)$，并把切向量按半径缩放成 $T(s)/4$。取两路读数差的较大者来与带符号弧长差比较。标尺角度在 $[0,\pi/2]$ 内时，读数差除以弧长差绝对值的锐下界为 $\min\{\sin\theta,(2/\pi)\cos\theta\}$。两项分别来自接点附近的对称点和全弧端点。角度精确时，平衡两项给出 $v=(\pi,-2)/\sqrt{\pi^2+4}$，对应的最坏逆向放大率为 $\sqrt{\pi^2+4}/2$。[全弧误差界推导](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   **标尺偏转的锐误差界（手工推导）。** 若实际角度与标称角 $\theta_0$ 相差至多 $\eta$，取 $c=2/\pi$。当 $0\le\eta<\pi/4$ 时，把允许角度置于 $(0,\pi/2)$ 内，令 $\sin(\theta_0-\eta)=c\cos(\theta_0+\eta)$。前一项随标称角增大，后一项随之减小，在两项相等处，整个角度区间的最坏灵敏度最大。此时读数差至少是带符号弧长差绝对值的 $\mu_\eta$ 倍，其中
   $$
   \mu_\eta=\frac{c\cos(2\eta)}{\sqrt{1+c^2+2c\sin(2\eta)}}.
   $$
   两个候选弧长共用切向坐标系与标尺的正向，即使各自的实际角度不同，此界也成立。同一臂上由切向弦长给出至少 $c$ 的比值。对不同臂，在正半弧令 $u=2s$，单位弧长的标尺读数为 $(\sin u/u)\sin(u+\theta)$。在内部其对数为凹函数，所以最小值取自两端，分别为 $\sin\theta$ 和 $c\cos\theta$。负半弧的有向位移反号，因此两候选的标尺读数差是两侧绝对值相加。取同一允许角度的对称点，可在接点极限或端点达到锐界。若两个候选允许各自反转标尺正向，则 $s$ 与 $-s$ 可借相反标尺方向完全同读。固定正向时，若标尺两坐标严格同号，接点附近的位移与端点位移在标尺上的投影反号，故一对内点也会完全同读。当 $\eta\ge\pi/4$ 时，每个允许区间都含一根竖直或水平标尺，端点或接点极限使一致下界归零。 [标尺角度与锐界推导](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   **手工推导。** 若能在三个已知时刻 $t_0<t_1<t_2$ 比较有向单位切向量，就可以省去绝对方向标尺。设沿 S 弧以恒定正速前进，切向角为 $\theta(t)=\omega|t-\tau|$，其中 $\tau$ 是接点时刻。三项保真度 $\kappa_{ij}=(1+T_i\cdot T_j)/2$ 给出同一半圆内无绕转的角距 $d_{ij}=\arccos(2\kappa_{ij}-1)$。两个相邻观测区间至少有一个完整落在同一臂上，所以两段角距除以各自历时的较大值恰为 $\omega$，平面弧长速率为 $\omega/4$。若 $t_0<\tau<t_2$，三个角距还唯一确定 $\tau$：角距与历时之比较小的区间含接点；接点在第一区间时，有符号差 $z=\theta(t_0)-\theta(t_1)$ 由 $|z|=d_{01}$ 与 $|z-d_{12}|=d_{02}$ 唯一确定，于是 $\tau=(t_0+t_1+z/\omega)/2$，另一情形按时间反演处理。若观测都在同一臂上，在有限弧长允许的范围内平移接点时刻会保留全部读数。

   **镜像接点的最坏容差（手工推导）。** 将首末观测时刻归一为 $0,1$，取已知共同角速率 $0<\omega\le\pi/2$。端点保真度相同的两个候选接点可写成 $\tau=t$ 和 $\tau'=1-t$，其中 $0<t<1/2$。把中间观测放在 $x\le1/2$ 即可覆盖时间反向的布局。三项保真度的最大逐项差为

   $$
   D_x(t)=\sin(\omega\min(x,t))\sin(\omega(1-t-\max(x,t))).
   $$

   端点读数完全相同。当 $t\le x$，两项相邻读数的差分别为 $\sin(\omega t)\sin(\omega(x-t))$ 与 $\sin(\omega t)\sin(\omega(1-x-t))$，后者较大。当 $t>x$，第一项相邻读数相同，第二项的差为 $\sin(\omega x)\sin(\omega(1-2t))$。这些式子直接来自余弦差公式。两份读数的中点同时落入两个误差球，因此判别这两个候选的锐保真度误差半径为 $D_x(t)/2$。

   若只知 $t\in[\delta,1/2-\delta]$，其中 $0<\delta\le1/4$，使最坏容差最大的中间时刻 $x_*$ 由下式确定。

   $$
   \tan(\omega x_*)=\frac{\sin(\omega(1-\delta))}
      {\cos(\omega(1-\delta))+2\cos(\omega\delta)} .
   $$

   区间 $[\delta,1/2-\delta]$ 之外的 $x$，向该区间移动会提高最坏容差。对区间内的 $x$，当 $t\le x$ 时两个正弦的乘积关于 $t$ 对数凹，当 $t\ge x$ 时差值随 $t$ 递减。所以最小值就在两个端点。$D_x(\delta)$ 随 $x$ 递减，$D_x(1/2-\delta)$ 随 $x$ 递增，它们在区间两端的大小次序相反。令两者相等即得公式。短弧极限 $\omega\to0$ 时，$x_*\to(1-\delta)/3$，最优误差半径渐近于 $\omega^2\delta(1-\delta)/3$。

   **角速率未知时的中点判别（手工推导）。** 观测时刻为 $0,1/2,1$，角速率只知在 $[\omega_{\min},\omega_{\max}]\subset(0,\pi/2]$ 内。接点在前半程的 $[\delta,1/2-\delta]$ 或后半程的 $[1/2+\delta,1-\delta]$，其中 $0<\delta\le1/4$。两类读数在逐项最大误差下的最小距离为

   $$
   G=\sin(\omega_{\min}\delta)\sin\!\bigl(\omega_{\min}(1/2-\delta)\bigr).
   $$

   前半程接点的两项相邻保真度为 $(A+g,A)$，其中 $A=(1+\cos(\omega/2))/2$，$g=\sin(\omega u)\sin(\omega(1/2-u))$，$u=\min(\tau,1/2-\tau)$。后半程交换两项，并允许另一角速率和另一接点，得到 $(A',A'+g')$。跨类比较的两项差为 $A-A'+g$ 和 $A-A'-g'$，其较大绝对值至少为 $(g+g')/2$。两个正弦在允许的角速率内递增，乘积在 $u\in[\delta,1/4]$ 上递增，故 $g,g'\ge G$。令两条轨迹都取角速率 $\omega_{\min}$，接点分别取 $\delta$ 和 $1-\delta$，两项相邻保真度恰好相差 $G$，端点保真度相同。因此每项噪声小于 $G/2$ 时，只比较两项相邻保真度的大小就能判别接点位于哪一半程。两份最近读数的中点给出锐界。

2. **零 $\pi$ 等面积刚体中心反演守恒**：绕圆盘中心 $(\frac{1}{2}, 0)$ 施行平面 $180^\circ$ 中心反演 $(u, w) \mapsto (1 - u, -w)$，外圈大圆盘保持不动，而左上半圆 $(u - \frac{1}{4})^2 + w^2 = \frac{1}{16}$（$w \ge 0$）被刚体全等地映为右下半圆 $(u - \frac{3}{4})^2 + w^2 = \frac{1}{16}$（$w \le 0$），将左半区填补的上半圆盘与右半区挖去的下半圆盘逐点对换——无需写出半个 $\pi$ 或定积分，刚体全等性直接证得阴阳两域面积严格相等：$A_+ = A_- = \frac{1}{2}A_{\mathrm{disk}}$（$\frac{1}{2} + \frac{1}{2} \equiv \mathbf{1}$）！
3. **零 $\pi$ 同位相似恒定速率弧长守恒**：记连接 $(0, 0)$ 与 $(1, 0)$ 的直径为 $1$ 的外圈**半圆**视界弧长为 $L_{\mathrm{outer}}$（整条外圆周长为 $C_{\mathrm{outer}} = 2L_{\mathrm{outer}}$）。因每段内半圆与外圈半圆满足纯有理相似比 $\lambda = \frac{1/2}{1} = \frac{1}{2}$ 的欧氏同位缩放（弧长齐次律 $L(\lambda\Gamma) = \lambda L(\Gamma)$，全程消去 $\pi$），每段直径 $\frac{1}{2}$ 的内半圆弧长恒等于 $L_{\mathrm{semi}}(\frac{1}{2}) = \frac{1}{2}L_{\mathrm{outer}} = \frac{1}{4}C_{\mathrm{outer}}$，从而整条太极 S 弧总长满足：

   $$
   L_{\mathrm{S}} \;=\; L_{\mathrm{semi}}\!\left(\tfrac{1}{2}\right) + L_{\mathrm{semi}}\!\left(\tfrac{1}{2}\right) \;=\; \frac{1}{2}L_{\mathrm{outer}} + \frac{1}{2}L_{\mathrm{outer}} \;=\; \left(\frac{1}{2} + \frac{1}{2}\right)L_{\mathrm{outer}} \;\equiv\; \mathbf{1}\cdot L_{\mathrm{outer}}!
   $$

   在观察者恒定信息处理速率 $\mathcal{R}_\Omega \equiv 1$（[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)，`MODEL`）下，以弧长参数匀速沿内部太极 S 弧穿越当下切面 `1/2`，与沿外圈半圆视界滑行，消耗的**总信息处理弧长预算严格一模一样**！

   同时到达时，两路的位置记录还能对准到什么精度？`手工推导` 把绘图平面嵌入 $\mathbb R^3$ 并将直径归一为 $1$，两路各用恒速弧长钟 $t\in[0,1]$。沿同一对正交单位轴读取有符号位置。重配外半圆记录时，两通道共用一个绝对连续的时钟 $v$，满足 $v(0)=0,v(1)=1$，且 $1/K\le v'\le K$ 几乎处处成立，$K\ge1$。令 $D_K$ 为在各挂位和时钟中取最优后，两通道位置差的最大欧氏范数。两条测量轴张成的线性平面与路径平面至少共用一条无向直线，保留该线上的投影已给出两通道误差的下界。反过来，以该线和路径平面法线张成探测面即可达到相同的标量误差。只看直径时，精确匹配所需的时钟在 S 弧接点处导数为零，最大速率为 $\sqrt2$。故允许零速且速率上界至少为 $\sqrt2$ 时可以完全匹配。加上速率下界后，固定直径读数的最优误差渐近为 $1/(8K^2)$。让保留的方向相对直径转过 $-1/(2K)$ 弧度（以上外半圆一侧为正），就能平衡接点和端点的误差，得到 $\lim_{K\to\infty}K^2D_K=1/32$。

   为什么其他挂位无法得到更小的系数？写 $m=1/K$，以 $-a$ 表示保留线与直径的夹角，取 $|a|\le\pi/2$。投影值域的极值差至少为 $(1-\cos a)/4$，故任何误差为 $O(m^2)$ 的挂位必有 $a=O(m)$。若 $a/m\to b$，极值差给出缩放误差的下界 $b^2/8$。接点附近，精确匹配所需钟速的首项为 $2\pi|t-1/2|+a$。把它低于 $m$ 的亏量积分，两个区间端点中至少一端承受一半的时间差，乘外弧在此的投影速率 $\pi/2$，另得下界 $(1-b)_+^2/8$，其中 $z_+=\max(z,0)$。两界之大者在 $b=1/2$ 取最小值。用满足速率界的时钟在接点两侧均分亏量即可达到该系数。[全程时钟构造](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-clock-fitting.md)

   若仪器只能按有理数调节角度，这个最优挂位何时可达？将保留方向写成相对直径的角 $-a$，采用既约凯莱半角参数 $\tan(a/2)=p/q$，其中 $q>0$、$|p|\le q\le H$，高度上限为实数 $H\ge1$。记该限制下的最优误差为 $D_{K,H}$。设 $K\to\infty$ 且 $H/K\to r$。当 $0\le r\le2$ 时，$K^2D_{K,H}\to1/8$；当 $2<r<4$ 时，极限是 $1/(2r^2)$；当 $4\le r\le\infty$ 时，极限为 $1/32$。最小正倾角是 $2\arctan(1/\lfloor H\rfloor)$。负倾角的下界至少为 $1/8$。在中间区间，正倾角的所有有界缩放极限均满足 $b\ge2/r>1/2$；此后两界之大者递增。取 $p=1,q=\lfloor H\rfloor$ 即达该区间的下界。要达到连续最优倾角 $1/(2K)$，只须 $p=1$ 并让 $q\sim4K$。对分子大小的约束在这里有实际作用：若只限制分母，取 $q=1,p=-N$ 并令 $N\sim4K$，所得直线反向后与直径夹角为所需的 $-2\arctan(1/N)$，同样达到 $1/32$。[有理挂位的分辨阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-clock-fitting.md)

   以直径为 $x$ 轴、图中竖直方向为 $y$ 轴。取[双侧门](#sec-ch38-18-3)的两组三符号 $\sigma,\tau$，令 $u_\sigma=(1+\sigma_1i+\sigma_2j+\sigma_3k)/2$，把双侧门作用于初始旋量 $1$，得到 $q=u_\sigma\bar u_\tau$。若探测面垂直于 $qi\bar q$，则 $64$ 个地址中有 $32$ 个只保留高度、$16$ 个只保留直径，另 $16$ 个保留整个路径平面。两钟同步（$K=1$）时，这三种仪器测得的最大位置差依次为 $3\sqrt3/8,1/8,\sqrt7/4$。[时钟逼近、整数门枚举与同步读数](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-clock-fitting.md)

   在同步时钟下，任意连续调节的观测面能把误差压得更低吗？固定两个时刻 $1/3,2/3$。以直径为横轴，分别用 S 弧的位置减去外半圆的位置，得到 $u=(1,-\sqrt3)/8$ 与 $v=(-1,-3\sqrt3)/8$。记 $P_n$ 为向 $\operatorname{span}(n)^\perp$ 的正交投影，$n=0$ 时取恒等映射。在实内积空间中，$\max(\|P_nu\|,\|P_nv\|)$ 对所有 $n$ 的最小值为平行四边形面积 $\sqrt{\|u\|^2\|v\|^2-\langle u,v\rangle^2}$ 除以 $\max(\|u+v\|,\|u-v\|)$。舍去较长对角线即可达到该值，两向量皆零时按零计。[两向量投影的冻结定理](lean:D5/S3/Geometry/ProjectionRange/TwoVectorWidth.two_vector_width)

   这里面积为 $\sqrt3/16$，较长对角线 $u+v$ 竖直，长度为 $\sqrt3/2$，所以仅这两次读数就给出下界 $1/8$。舍去竖直方向后，全程只剩横坐标差，其绝对值为 $z(1-z)/2$，其中 $z=|\cos(\pi t)|$。它最大恰为 $1/8$，从而同步时任意挂位的最优误差为 $D_1=1/8$。

   时钟刚获准变速时，最优误差以多快的速度下降？令 $K=1+\epsilon$，则 $D_{1+\epsilon}=1/8-(\pi\sqrt3/16)\epsilon+o(\epsilon)$。在上述两时刻记外弧时钟的偏移为 $d_1,d_2$，则同时投影误差的一阶变化为 $\pi\sqrt3(-3d_1+d_2)/16$。对前两个三分之一时段积分可得 $d_1\le\epsilon/3$ 与 $d_2-d_1\ge-\epsilon/[3(1+\epsilon)]$。两式给出 $3d_1-d_2\le\epsilon+O(\epsilon^2)$。两点误差下界的分母在同步时严格选中较长对角线，且对所有允许的钟偏移都有 $d_i=O(\epsilon)$，故其展开余项一致为 $O(\epsilon^2)$。全程上确界至少取到这两点中的较大误差。取 $\eta=1-1/K$，前三分之一程用速率 $1+\eta$，中段用 $1-\eta$，末段恢复同步，再将保留方向向下倾 $\pi\eta/6$。这是首尾固定的同一只钟。同步误差只在这两个时刻取最大值，连续的一阶扰动在两处相等，故全程上确界达到所述一阶系数。[两点下界与全程误差的一阶展开](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-clock-fitting.md)

   只看切向而忘掉快门次序，还能读出恒速吗？取内半圆半径 $r=1/4$，把从接点起算的有向弧长除以 $r$，得到有向角。切向与接点切向的夹角给出它的绝对值。取 $0<b<\pi/9$，等时距走过 $(1,3,5,7,9)b$ 或 $(-7,-3,1,5,9)b$，五次读数排序后相同，后一条轨迹的速率却是前一条的两倍。保留一位时间信息就能分辨这两条轨迹：最小读数在第一条轨迹的起点，在第二条的中途。也可以预先改变快门时刻。预先选定行进方向，使有向角满足 $a(t)=a_0+vt$ 且 $v>0$。在 $0,1,2,5$ 个时间单位各测一次，即使打乱四个角度，也能同时恢复 $a_0$ 和 $v$。若单次角误差至多为 $\varepsilon$，与同一组读数相容的两个角速率每时间单位最多相差 $12\varepsilon$。当 $\varepsilon$ 足够小，两条达到等号的轨迹都落在允许的弧内，此时能取到这个上界。若观测总时长固定为 $T$，改在 $0,T/9,4T/9,T$ 开快门，速率差至多为 $36\varepsilon/T$。当两条极值轨迹都容纳于弧内时，系数 $36$ 是锐的。四个快门时刻互不相同的布局中，只有此布局及其时间反向布局达到这个最优系数。[采样时刻、锐误差界与有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-shutter-times.md) · [固定时长的最优布局](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-shutter-times.md)

   **移动观察极能把相同的读数分开多快？** `手工推导` / `NUM` 让测量方向 $n(s)$ 本身在单位球上以单位速移动，$s$ 为弧长。固定两条腰面路线的单位旋子 $q_1=(745+144i)/\sqrt{575761}$、$q_2=(756+65i)/\sqrt{575761}$。每路独立选一道双侧门，将 $q$ 换为 $Q=Lq\bar R$，其中 $L,R$ 各遍历 $(1\pm i\pm j\pm k)/2$ 的八种取值。读两路方向 $Q_1n\bar Q_1,Q_2n\bar Q_2$ 的内积。所有门对合起来给出 $168$ 个不同的二次型。记 $g(s)$ 为这些型在 $n(s)$ 处两两取值距离的最小值。从坐标极 $i$ 出发，在所有单位速 $C^2$ 弧中，$\lim_{s\downarrow0}g(s)/s^2$ 的最大值为 $722/32761$。取初始切向 $j$，令观察极绕轴 $a=(\kappa,0,1)$ 以角速度 $\|a\|$ 转动，便有 $n'(0)=j$、$n''(0)=-i+\kappa k$，整条小圆的速度均为一。在坐标极处，有四对二次型同值且沿每个切向的一阶导数都相同，它们给出上述上界。沿 $j$ 同值且一阶导数也相同的共有 $96$ 对，其余各对的二阶差给出关于 $\kappa$ 的有理不等式。解出首次达到上界的非负测地曲率为 $3652872721/906516000\approx4.02957$。同初速的大圆取 $\kappa=0$，仍有不同的型给出同一读数。[恒速小圆的整数证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/moving-axis-route-readings.md)

   **在小圆上再读一次。** `手工推导` / `NUM` 把测地曲率固定为 $5$，以转角 $\theta=\sqrt{26}\,s$ 参数化同一条圆。设每个读数的绝对误差至多为 $\eta$。只读一次时，有些转角会使两个型的误差区间相交。若从全周均匀选角，$\eta=10^{-12}$ 时遇到这种歧义的概率约为 $0.00001551180591$。在发射极有 $96$ 对型二阶相切，最慢分开的那一对使这个概率的首项正比于 $\sqrt\eta$。现在登记起点，每个备选型在 $\theta$、$\theta+\delta$ 各读一次，整组保持同一对门选择。取 $\tan(\delta/2)/\sqrt{26}=1/10$ 时，对每个起点和每两个不同的型，两次读数差的绝对值至少有一个达到 $4.2607\times10^{-5}$。逐次误差小于此界的一半就能分辨。两次读取的间隔也会留下盲点，例如半周转角使 $76$ 对型各在两个起点混淆。[单次歧义相位测度](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/moving-axis-route-readings.md) · [双次读数的整数消元与区间界](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/moving-axis-route-readings.md)

   起点未登记时，每个备选门标签都可以有自己的初相。沿曲率为 $5$ 的小圆，方向读数 $n^\top S n$ 只含常数项和前两阶谐波。三次等权曝光相隔 $2\pi/3$，两阶谐波的三项单位根之和都为零，读数均值为 $(\operatorname{tr}S+49a^\top S a)/52$，其中 $a$ 是圆的单位轴。取 $a=(5,0,1)/\sqrt{26}$，均值恰好区分全部 $92$ 个相位平移等价类。同一类中，两型的整条读数曲线只差一次平移。保持曲率和发射极，改取 $a=(5,5/13,12/13)/\sqrt{26}$，三次曝光的均值便可区分全部 $168$ 个型。对所有允许的轴取最优，最小均值间隙约为 $0.0001641163154$。每次绝对误差小于 $0.00008205815$ 时，三个有误差读数的均值仍可唯一解码。[有限群特征标求和](lean:D5/S3/Fourier/FinitePoisson.sum_annihilator_character) · [有限分类与轴向最优性的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/moving-axis-route-readings.md)

   若 $p=2,3$ 两只钟要共用曝光时刻，则还要把角距换成同一高度轴上的间隔。假设各钟的起始相位独立未知，读数各自只含本钟的前两阶谐波，角速率为 $\omega_p=8\log p$。设 $\nu$ 是有界实高度区间上的曝光概率测度，记 $H(\lambda)=\int e^{i\lambda h}\,d\nu(h)$。要对任意初相和上述每种读数保留两路的圆周均值，需在 $\omega_2,2\omega_2,\omega_3,2\omega_3$ 四个频率同时令 $H=0$。最短支撑区间长约 $1.173809712450$，由五次正权曝光达到。若每只钟在曝光中还有独立的常数相对速率误差，要求四个频率均有 $H=H'=0$，便可消去误差的一阶项。此时最短区间长约 $2.344078255579$，由九次正权曝光达到。两种最短排程都在整体平移外唯一。区间证书各给出一个在最短区间上非负的测试函数，其积分为零，故最优曝光只能落在它的零点上。[五次曝光与最短窗口](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/moving-axis-route-readings.md) · [九次曝光与一阶速率漂移](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/moving-axis-route-readings.md)

   若把同一段等长比较装在平直时空的钟上，还要指定空间速率 $0<v<1$，并取光速为 $1$。两路以同一恒速走完弧长 $L$，坐标用时都是 $L/v$，随行钟也都走过 $(L/v)\sqrt{1-v^2}$。加速度计却能区分它们。在本节的长度单位下，外半圆与两段内半圆的曲率大小分别为 $2$ 和 $4$，按匀速曲线运动的固有加速度 $\kappa v^2/(1-v^2)$，相应为 $2v^2/(1-v^2)$ 和 $4v^2/(1-v^2)$。S 弧在接点的加速度方向翻转，速度连续。信息速率与物理速率之间的标定是这个钟模型的额外输入。

   **手工推导。** 只记录相隔 $h$ 的两次位置之间的平方位移，也能分开这两条等钟路径。设共同用时为 $T$，$0<h<T$，令 $x=\pi h/T$。外半圆每窗都给出 $Q_O=\sin^2(x/2)$。若窗完全落在 S 弧的一臂上，外半圆与 S 弧的读数差为 $\sin^4(x/2)>0$。若窗越过接点，令 $y$ 为起点相对居中窗的有向时差乘 $2\pi/T$。由两段弦向量相加可得

   $$
   4(Q_O-Q_S)=(1-\cos y)(1+\cos y-2\cos x).
   $$

   由于 $|y|\le\min(x,\pi-x)$，唯一等读的窗以接点居中。在全部允许的起点上均匀取样时，每个内部滞后的均方位移都严格分开两路。半程滞后 $h=T/2$ 给出外半圆均值 $1/2$、S 弧均值 $3/8$，因此对均值的绝对误差小于 $1/16$ 时可判别。

   若每窗报告的平方位移可偏移至多 $\eta$，并要求能正确识别外半圆的全部允许报告，则 S 弧只有在 $Q_O-Q_S\le2\eta$ 时可能漏判。半程滞后有 $4(Q_O-Q_S)=\sin^2y$，其中 $y$ 在 $[-\pi/2,\pi/2]$ 上均匀分布。取 $N$ 个独立起点并保留逐窗报告，最小的最坏漏判率恰为 $\left[\frac{2}{\pi}\arcsin(\min(1,\sqrt{8\eta}))\right]^N$。外半圆的全部报告构成一个盒子。只接受盒内报告就达到该界。单窗漏判率在小误差下按 $\sqrt{\eta}$ 起步，源自居中窗附近的二次接触。 [弦长推导、均值与独立复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   若沿途改读自由陀螺，先把两个陀螺标架都与实验室标架对齐，让两人同时从静止出发，用 $\ell\in[0,L]$ 记从出发点累计的弧长。两人在对应位置共用速率 $w(\ell)$。设各行进段的坐标时间由可积的 $d\ell/w$ 给出，另可在有限个相同位置各停留相同的时长。行进时，对应弧长上的固有时增量同为 $\sqrt{1-w^2}\,d\ell/w$。静止时两钟增加相同的停留时长。两路因而逐点等钟。取外半圆半径为 $R_{\text{out}}$，总长 $L=\pi R_{\text{out}}$。自由陀螺按费米–沃克输运，用相对于同一实验室的标准无旋助推消去各自的瞬时速度，读得的空间转角为 $-\int(\Gamma-1)\,d\phi$，其中 $\Gamma=(1-w^2)^{-1/2}$，而 $\phi$ 是有向切向角。若 $I_1,I_2$ 是 $\Gamma-1$ 在前后半程各自的弧长积分，外半圆的陀螺转角为 $(I_1+I_2)/R_{\text{out}}$，S 弧则为 $2(I_1-I_2)/R_{\text{out}}$。匀速时 $I_1=I_2$，S 弧中两个转角相消，外路仍转过 $\pi(\Gamma-1)$。[平面输运的手工推导](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   当 $w\le3/5$ 时，两路的转角之差不足一整圈，终点的空间转角相同恰好要求 $I_1=3I_2$。若两人都在终点静止，此时完整的随行标架也对齐。理想的两段巡航可取速率 $3/5$ 和 $5/13$。两路的坐标时间均为 $32L/15$，固有时均为 $28L/15$，最终陀螺转角均为 $\pi/6$，在半程沿切线制动至静止，外路与 S 路的陀螺分别读到 $\pi/8$ 和 $\pi/4$。在终点空间转角相同、容许任意快启停的条件下，坐标到达时长的下确界是 $32L/15$。设 $a=\Gamma-1$，则每单位弧长的耗时 $\frac{1+a}{\sqrt{a(a+2)}}$ 严格递减且严格凸。两半的 $a$ 均值最多是 $1/4$ 和 $1/12$，对两半分别用 Jensen 不等式即得下界。[限速下界与内半圆半径的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   **手工推导。** 若两路各自寻求最短用时，实验室坐标加速度上限会打破等时。设外半圆直径为 $D$，两路总长 $L=\pi D/2$，均从静止出发并在终点静止，限速为 $V>0$，要求实验室坐标时间下的速度向量绝对连续，且欧氏加速度大小几乎处处不超过 $A>0$。若曲率大小为 $k$，用弧长 $s$ 参数化，并令 $y=v^2$，约束为 $(y')^2/4+k^2y^2\le A^2$。设 $m=\min(V^2,A/k)$、$\theta=\arcsin(km/A)$。在 $ky/A<1$ 时从起点积分 $\arcsin(ky/A)$ 的斜率界，得到加速包络 $y=(A/k)\sin(2ks)$。若达到 $ky/A=1$，则从下方取极限。达到 $m$ 后巡航，末段用镜像包络制动。两路长度均足够容纳巡航，且包络可达到。因此最短用时为

   $$
   T_k=\frac{1}{\sqrt{Ak}}\int_0^\theta\frac{du}{\sqrt{\sin u}}+\frac{L-\theta/k}{\sqrt m}.
   $$

   S 弧的 $k$ 是外半圆的两倍。它的可行速率也适用于外半圆，但离开起点的一小段，其最优平方速率仅为外半圆的 $\cos(4s/D)$ 倍。积分反速率可见，内 S 弧的最短用时对所有有限正 $A,V,D$ 都严格更长。接点切向连续，允许的有界加速度跳变使它可以匀速通过接点。 [速度包络、严格不等式与积分复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   当 $A>4V^2/D$ 时，两路都达到限速 $V$。把加速和制动段改用速率作积分变量，两路都有相同的 $L/V$ 和 $V/A$ 项。固定 $D,V$ 放大加速度预算，首次分开的项给出 $T_{\mathrm S}-T_{\mathrm O}=2V^5/(5D^2A^3)+O(A^{-5})$。若仪器只报告最短用时，绝对误差严格低于钟差的一半时可保证分辨。 [大加速度展开与误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   **有限门读出模型（手工推导）。** 在共同实验室系中按前述标准无旋助推去掉瞬时速度，再在起点与半程各作一次霍普夫姿态读出。即使门的标定未知，两次读出也能分辨这两条等钟路径。对 $w\le3/5$ 的给定共同速率处方，外半圆与 S 弧在半程的陀螺转角分别是 $\theta=I_1/R_{\mathrm{out}}$ 和 $2\theta$，其中 $0<\theta\le\pi/8$。用体对角线 $n=(1,1,1)/\sqrt3$ 作探针，令每条待辨路径的两次读出共用下文的一个未知双侧门或门字。起点读数为立方体顶点，有向转轴是带符号坐标轴。不同起点顶点的距离至少为 $2/\sqrt3$。同一起点时，把该顶点移到 $n$，再把外路转轴移到 $+k$，只需比较 S 弧的六种有向轴。代入罗德里格斯公式并用 $0<\tan(\theta/2)<1/5$，最小距离在两轴同向时达到。起点与半程的联合欧氏距离最小为 $2\sqrt{2/3}\sin(\theta/2)$，给两个三维读出加上误差，以六维联合欧氏范数衡量总误差，仪器直接保留这些带噪向量。两份最近记录的中点给出锐噪声半径 $\sqrt{2/3}\sin(\theta/2)$。 [六种有向轴的距离计算](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/s-arc-shutter-times.md)

   连续加速度也允许终点等读数。令 $x$ 为各半段内部的归一化弧长，前半用 $a=3h[4x(1-x)]^{3/2}$，后半用 $a=h[4x(1-x)]^{3/2}$，其中 $0<h\le1/12$。两路在起点、半程和终点都静止，半程的陀螺差仍可读出。若把同一速率处方中的 $a$ 再乘 $e^{-\lambda\ell/L}$，两人仍全程等钟，但 $3I_2=e^{-\lambda/2}I_1$，外路减 S 弧的角差为 $-(1-e^{-\lambda/2})I_1/R_{\text{out}}$。由 $0<I_1\le L/8$ 可知，每个正 $\lambda$ 的角差都严格介于 $-\pi/8$ 与 $0$ 之间，终点姿态可以区分。取经典 RH 临界线上实际零点的高度 $\gamma>0$，可用 $\lambda=1/(4\gamma^2)$ 指定这组试验。转角差由两路的有向曲率和共同速率决定。经典 RH 确定零点的实部，所选零点的虚部给出实验标尺。[谱高标定与终点转角](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/equal-length-taiji-paths.md)

   怎样用 §38.18.1 的 Hopf 纤维读出两条路的差别？另选位置图 $z=R(2u-1+2iw)$、$R>0$，把同一起始旋量沿标准连接水平搬运。截面 $\psi(z)=(1,z)/\sqrt{1+|z|^2}$ 的连接形式为 $A=\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$，水平相位为 $e^{-i\int A}$。S 弧的两半段关于中心反演，积分抵消。上外半圆的极角从 $\pi$ 减到 $0$，积分为 $-\pi R^2/(1+R^2)$。因此 S 弧终点相对于外弧终点的相位是 $e^{-i\pi R^2/(1+R^2)}$。用 $q=z_1+jz_2$ 表示复旋量 $(z_1,z_2)$，共同复相位作用在四元数右侧。取 $R=1$，两路终点相差右乘 $-i$。依次右乘下文的 $\bar g_1$、$\bar g_2$ 能给出同一作用，因为 $g_2g_1=i$。固定 $i$ 轴的 Hopf 读出看见同一端点，换用 $j$ 轴则看见两个对径点。若再用凯莱模 $R=|(\rho-1)/\rho|$ 标定这个位置图，[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出 $\operatorname{Re}\rho=1/2$，再由 [@thm-cayley-critical-line-criterion] 得 $R=1$。这一步选取了标尺与连接，谱高仍需单独记录。

   在这个单位尺度的位置图中，起点 $z=-1$ 的旋子是 $q_0=(1-j)/\sqrt2$。两路从起点到终点的姿态转角都是 $\pi$。若在起点与共同弧长钟的半程各读一次有序双轴，外弧的相对姿态转角为 $\pi/2$，S 弧为 $\arccos[(\cos(2\alpha)-1)/2]$，其中 $\alpha=\pi(1-1/\sqrt2)/2$ 是 S 弧前半段积出的水平相位角。这两个转角约为 $90^\circ$ 和 $101.370352^\circ$。即使各试次的门地址、初始纤维相位与固定实验室标架未知，只要每次姿态报告的转角误差严格小于两角之差的四分之一，就能判路。达到该值（约 $2.842588^\circ$）时，两路能给出同一对报告。[半程水平提升与临界误差的取等构造](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/hopf-lifts-of-the-taiji-paths.md)

   若在同一试次的终点再读一次，三次姿态必须共用同一标定。外弧首末的单位旋子正交，半程旋子是两者的归一化和。S 弧的两端为 $(1\mp j)/\sqrt2$，半程为 $\exp(i\alpha)$。令 $\tau$ 为 $(0,\alpha)$ 中满足 $\cos(\alpha-\tau)=(1+\cos\tau)/2$ 的角。固定标架下，半程与两端的最佳配准在这两个量相等时达到。逐次主转角误差严格低于 $\alpha-\tau\approx10.909103^\circ$ 即可判路。等号处，允许两种制备有各自的固定纤维初相时，同一枚门也能给出三份相同报告。[三次姿态的配准与取等构造](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/hopf-lifts-of-the-taiji-paths.md)

   **手工推导。** 固定连接，若两路在 $R=1$ 的图中共同平移 $\delta=a+ib$，相对相位变为 $e^{-i\Phi(\delta)}$。原图中两路围成的有向区域记为 $D$。由 Stokes 公式，$\Phi$ 是 $D+\delta$ 上曲率密度 $2/(1+|z|^2)^2$ 的积分。在中心有 $\Phi(0)=\pi/2$，其微分为 $-\pi\,da/(2\sqrt2)-db$，所以中心附近的单相位等值集是一条曲线。

   再把未平移的路径图绕中心转四分之一圈，然后施加同一实验室平移。径向曲率密度给出第二相位 $\Phi(-i\delta)$。令 $G$ 收集两个相位的连续实值，记 $s=\sqrt{1+\pi^2/8}$。$G$ 在中心的导数是放大倍数为 $s$ 的旋转。密度的 Hessian 范数至多为 $8$，乘以区域面积 $\pi/2$ 可界每个相位的二阶变化。对半径 $s/(8\sqrt2\pi)\approx0.04204919$ 的闭盘内任意两个偏移，有

   $$
   \frac{s}{2}|\delta-\delta'|\le\|G(\delta)-G(\delta')\|\le\frac{3s}{2}|\delta-\delta'|.
   $$

   两次相位由此唯一确定盘内偏移。两路共同平移仍保持平面弧长和给定恒速下的用时。 [相位微分、Hessian 界与复核](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/hopf-lifts-of-the-taiji-paths.md)

据此，古典太极易学六大核心范畴与零公理 `OmegaMath` / $\mathrm{AXIOM}\text{-}\Omega$ 算子结构建立如下逐行同构总表（`MODEL`）：

| 古典太极与易学原语 | 传统定性哲学描述 | `OmegaMath` / `AXIOM-Ω` 精确数学与观察者结构 |
| :--- | :--- | :--- |
| **1. 无极（*Wuji*）** | 无边无际、未分阴阳的浑然本源 | 未设切面的无源三元流形 $\mathbb{T}_3$ 与 `j = 0` 闭壳静止画布 `Aurum`（$5d^{10},\; \mathbf{Q}=\mathbf{0},\; \Delta\tau = 0$，[§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md)） |
| **2. 太极立极（*Taiji*）** | 无极生太极，动而生阳、静而生阴 | 观察者张开有限记忆窗 $\mathcal{W}_M$（破缺为三价 `Auric` $5d^8$ 视界，立起 $\kappa_+ = \kappa_- = \frac{1}{2}$ 克利福德环面比较刀锋） |
| **3. 两仪（阴阳）** | 互根互用、此消彼长的对偶两面 | 窗内记忆覆写**时间 $\kappa_{\mathrm{time}}$（阴·凝结存史）**对比窗外正交溢出**空间 $1 - \kappa_{\mathrm{time}}$（阳·遍历外展）**（[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)） |
| **4. 双鱼眼（$\frac{1}{4}, \frac{3}{4}$）** | 阴极生阳、阳极生阴的转化种子 | 核内未决停机球 $\varepsilon_{\mathrm{self}}$ 与视界有理整除锚霍普夫互锁，锚定 `(1,1,1)` 三元闭环根 $\kappa = \frac{1}{4}$ |
| **5. 反者道之动** | 物极必反、周行而不殆 | 对径闭合极点 `[1:0]` 消除 $\infty$（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)），二阶未来闭合瞬间归零化作新过去 **`1 ↦ 0'`**（[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)） |
| **6. 一生二、二生三、三生万物** | 道之创生阶梯 | 恒一速率预算 `1` $\to$ 共轭双弧 `2`（阿贝尔平面未锁）$\to$ **`AXIOM-Ω` 锁死三维三元体 `3`**（[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)）$\to$ 有限素旋子生万象 |

::: {.viz src="taiji-clifford-hopf-hexagram-fractran-sandbox" preset="pi-free-s-arc-constant-rate-divider" height="520"}
**太极 S 弧零 $\pi$ 恒定速率定律对比光锥小菱形 $90^\circ$ 赤道折角实验卡（`pi-free-s-arc-constant-rate-divider`）。** 在直径为 $1$ 的外圈大圆内，以有理三元点 $u = 1/4$ 与 $u = 3/4$ 为圆心的青色与品红色双半圆在中心 $(1/2, 0)$ 共享同一竖直向下单位切向量 $\mathbf{T} = (0, -1)$（$\Delta\vartheta = 0^\circ$，曲率由 $\kappa_g = -4$ 反号为 $+4$），对照墨色虚线光锥小菱形在 $u = 1/2$ 处的 $90^\circ$ 折角尖刺；拨动琥珀色匀速弧长手柄，内部 S 弧与外圈半圆视界同步抵达终点 `1`（$\frac{1}{2}L_{\mathrm{outer}} + \frac{1}{2}L_{\mathrm{outer}} \equiv L_{\mathrm{outer}}$，蓝色 `LEAN ✓ · 无公理` 锚定 [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)，绿色 `LEAN ✓` 锚定 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）。
:::

---

## 38.18.3 八卦卦限旋量与 $8 \times 8 = 64$ 卦双侧有理旋转的变爻分层定理 {#sec-ch38-18-3}

我们将支撑二维保真互补与对径闭合、霍普夫射线核与双侧单位四元数换号判据、$120^\circ$ 六拍旋量轨道与哈尔偶次特征标期望以及正有理数素数账本与四元数 $\Omega\text{-FRACTRAN}$ 词序分离的八条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

::: {.theorem #thm-ch38-taiji-clifford-hopf-bilateral-fractran-anchors title="射影圆保真互补与凯莱对径闭合、霍普夫射线核与双侧旋量换号充要判据、120° 六拍轨道与哈尔特征标相消及正有理数账本与四元 FRACTRAN 词序分离定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation"}
在齐次射影圆代数、实单位四元数霍普夫核与双侧自同构、球面哈尔矩泛函、正有理数素因子账本及非交换四元数 FRACTRAN 模块下，以下四组八项冻结命题严格成立：

1. **射影圆保真—展度恒一分账与对径极点无奇点闭合**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对一切满足 $\operatorname{Nonzero}(p, q)$ 的整数对 $(p, q)$，在 `IntRatio.Equivalent` 下恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；且对一切非零整数 $p \neq 0$，对径点 $(p, 0)$ 满足 $\kappa(p, 0) \approx 0$、$\operatorname{spread}(p, 0) \approx 1$、$\operatorname{cayleyX}(p, 0) \approx -1$ 与 $\operatorname{cayleyY}(p, 0) \approx 0$；
2. **单位四元数霍普夫球面内积核与双侧乘法作用同时换号充要判据**（[`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)、[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)）：对任意实单位四元数 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，恒有 $\operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr)$；且对任意 $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，双侧作用全同 $\bigl(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p x q = p' x q'\bigr)$ 当且仅当 $(p' = p \land q' = q) \lor (p' = -p \land q' = -q)$；
3. **体对角 $120^\circ$ 六拍旋量轨道证书与球面哈尔偶次特征标正交相消**（[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)、[`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation)）：毕达哥拉斯体对角旋量轨道谓词 `PythSpinor.SixBeatOrbit` 严格成立（锁定保真度 $\kappa = \frac{1}{4}$ 处的旋量六拍／射影三拍 $120^\circ$ 闭环）；且对一切自然数 $r \in \mathbb{N}$，有理哈尔多项式期望泛函满足 $\operatorname{haarKappaPoly}(\operatorname{evenCharPoly}(r)) \approx \operatorname{zeroDelta}(r)$（将 $r = 0$ 映为 $1$，并湮灭一切 $r \ge 1$ 的偶次特征标）；
4. **带符号素数指数账本与正有理数双射同构及四元数 FRACTRAN 词序分离**（[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：有限支撑带符号素数指数账本至正有理数群的典范映射 `primeExponentEquivPositiveRational` 为双射；且整四元数相反顺序复合态满足 `psiXY.normSq = 25 = psiYX.normSq`（`unwindDenominator = 5`），同时右乘守卫步进 `Step psiXY gateUnwindY 5 psiX` 成立而逆序态被整格守卫严格拒收 `¬ Enabled psiYX gateUnwindY 5`。
:::

::: proof
第 1 款由 $p^2 + q^2 = p^2 + q^2$ 与 $q = 0$（$p^2 > 0$）代入凯莱有理坐标直接核验。第 2 款展开复旋量嵌入下霍普夫映射 $\operatorname{hopf}(x) = x\mathbf{i}x^*$ 的实内积恒等式，并在双侧等式 $p x q = p' x q'$ 中先代入 $x = 1$ 得 $p^{-1}p' = q(q')^{-1} =: c$，再对全体单位虚四元数测试交换性迫使 $c \in Z(\mathrm{unitary}\,\mathbb{H}[\mathbb{R}]) = \{\pm 1\}$，给出同时换号充要条件。

第 3 款逐拍核验体对角旋量的六步幂次闭合与射影三拍周期，并由有理球面哈尔矩递推与切比雪夫偶次特征标正交性消去一切 $r \ge 1$ 阶项。第 4 款由算术基本定理的正负指数唯一拆分给出双射，并在模方同为 $25$ 的两态上核验右乘 $(1 - 2\mathbf{j})$ 对 $5$ 的分量整除余数分离。完整证明由 Lean 内核检查。
:::

点破三维克利福德—霍普夫真太极之后，两千年来东西方科学思维的分野与今日合流一目了然（`MODEL`）：西方近代科学走了“平直切空间近似”路线——把弯曲闭环敲碎成局部直线 $\mathbb{R}$，换取局部线性矩阵加乘与 $\epsilon\text{-}\delta$ 极限的便利，代价是在远端炸出 $\infty$、$\pi$、$e$、紫外发散与时空奇点；东方古典思想，按本书的读法，则站在**紧致无外、自指闭合**的球面拓扑上画出了太极，并用三爻正交符号 $\{\pm 1\}^3 = \mathbf{8}$ 八卦配内外双侧重卦 $8 \times 8 = \mathbf{64}$ 卦，直觉触及了三维旋量双侧表示 $\mathcal{V}_L \otimes \mathcal{V}_R$ 的离散骨架，只因缺少**非阿贝尔四元整环算术、二阶有理射流商环与素数整除门**而长期停留在定性象数隐喻。

今天，`OmegaMath` 恰恰把这两条人类思想主脉焊合为一：**以太极的无外圆弧闭合底座清退实无穷与切线近似误差，又以 Lean 4 零公理有理代数与 $\Omega\text{-FRACTRAN}$ 为太极装上步步零误差的可执行计算齿轮！**我们在纯有理数域上严格导出八卦旋量与 $64$ 卦双侧有理旋转的精确代数结构（数学推导标 `手工推导` / `NUM`，卦名对应标 `MODEL`）：

1. **赫维茨八枚卦限体对角旋量 $\mathcal{O}_8$ 与双重有理太极恒等式**：在 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 锁定的 `Hurwitz.Core` 十二枚射影核心代表元中，除去四枚坐标轴整单位 $(2,0,0,0), \dots, (0,0,0,2)$，恰好析出 **$2^3 = 8$ 枚卦限体对角半整赫维茨旋量**：

   $$
   u_{\boldsymbol{\sigma}} \;:=\; \frac{1 + \sigma_1\mathbf{i} + \sigma_2\mathbf{j} + \sigma_3\mathbf{k}}{2}, \qquad \operatorname{doubled}(u_{\boldsymbol{\sigma}}) \;=\; (1, \sigma_1, \sigma_2, \sigma_3), \qquad \boldsymbol{\sigma} = (\sigma_1, \sigma_2, \sigma_3) \in \{+1, -1\}^3,
   $$

   与伏羲八卦建立典范双射：`+++` **乾 `☰`**、`++-` **兑 `☱`**、`+-+` **离 `☲`**、`+--` **震 `☳`**、`-++` **巽 `☴`**、`-+-` **坎 `☵`**、`--+` **艮 `☶`**、`---` **坤 `☷`**。记对单位极点 $\mathbf{1} = (1,0,0,0)$ 的齐次标量重叠保真度为 $\kappa(\mathbf{1}, q) := \frac{\langle\mathbf{1}, q\rangle^2}{\lVert q\rVert^2}$，则全部八枚卦旋量 $u_{\boldsymbol{\sigma}} \in \mathcal{O}_8$ 同时满足**两条零误差有理太极恒等式**：

   $$
   \kappa_+(u_{\boldsymbol{\sigma}}) \;=\; \frac{1^2 + \sigma_1^2}{1^2 + \sigma_1^2 + \sigma_2^2 + \sigma_3^2} \;=\; \mathbf{\frac{1}{2}} \;=\; \kappa_-(u_{\boldsymbol{\sigma}}), \qquad \kappa(\mathbf{1}, u_{\boldsymbol{\sigma}}) \;=\; \frac{1^2}{4} \;=\; \mathbf{\frac{1}{4}}!
   $$

   也就是说，**每一枚八卦旋量既严丝合缝嵌在 $\kappa_+ = \kappa_- = \frac{1}{2}$ 的自对偶克利福德太极环面上，又精准锁在 $\kappa = \frac{1}{4}$ 的 $120^\circ$ 六拍旋量／三拍射影鱼眼壳层上**（乾旋量 $\frac{1}{2}(1,1,1,1)$ 的六拍轨道见 [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)；八枚的实部都是 $\frac{1}{2}$、模都是 $1$，故 $u^2 = u - 1$，从而 $u^3 = -1$、$u^6 = 1$，`手工推导`）！
2. **$8 \times 8 = 64$ 卦双侧有理旋转两两互异定理与变爻汉明分层**：将内卦（下卦）$\boldsymbol{\alpha} \in \{\pm 1\}^3$ 赋给左侧旋量乘子 $u_{\boldsymbol{\alpha}}$、外卦（上卦）$\boldsymbol{\beta} \in \{\pm 1\}^3$ 赋给右侧共轭旋量乘子 $\overline{u_{\boldsymbol{\beta}}}$，定义作用在四维有理空间 $\mathbb{H}(\mathbb{Q}) \cong \mathbb{Q}^4$ 上的 **$64$ 卦双侧有理旋转算子**：

   $$
   H_{\boldsymbol{\alpha}, \boldsymbol{\beta}}(q) \;:=\; u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}} \;\in\; \mathrm{SO}(4, \mathbb{Q}), \qquad \det L(u_{\boldsymbol{\alpha}}) \;=\; \lVert u_{\boldsymbol{\alpha}}\rVert^4 \;=\; 1 \;=\; \det R(\overline{u_{\boldsymbol{\beta}}}).
   $$

   由 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)，$H_{\boldsymbol{\alpha}, \boldsymbol{\beta}} = H_{\boldsymbol{\alpha}', \boldsymbol{\beta}'}$ 在单位球上全同当且仅当 $(u_{\boldsymbol{\alpha}'}, \overline{u_{\boldsymbol{\beta}'}}) = \pm(u_{\boldsymbol{\alpha}}, \overline{u_{\boldsymbol{\beta}}})$；但 $\mathcal{O}_8$ 中全部八枚代表元的实标量部恒为严格正数 $\operatorname{Re}(u_{\boldsymbol{\sigma}}) = +\frac{1}{2} > 0$，同时换负号分支 $u_{\boldsymbol{\alpha}'} = -u_{\boldsymbol{\alpha}}$ 绝无可能成立——故**全部 $8 \times 8 = 64$ 枚重卦算子 $H_{\boldsymbol{\alpha}, \boldsymbol{\beta}} \in \mathrm{SO}(4, \mathbb{Q})$ 两两严格互异**！进一步在基准极点 $q = \mathbf{1}$ 处求相对旋子 $H_{\boldsymbol{\alpha}, \boldsymbol{\beta}}(\mathbf{1}) = u_{\boldsymbol{\alpha}}\overline{u_{\boldsymbol{\beta}}}$，按内外卦**变爻汉明距离** $d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) := \frac{1}{2}\sum_{k=1}^3 \lvert\alpha_k - \beta_k\rvert \in \{0, 1, 2, 3\}$（满足 $\boldsymbol{\alpha}\cdot\boldsymbol{\beta} = 3 - 2 d_H$）展开四元乘积：

   $$
   4\,u_{\boldsymbol{\alpha}}\overline{u_{\boldsymbol{\beta}}} \;=\; (4 - 2 d_H) + \bigl(\boldsymbol{\alpha} - \boldsymbol{\beta} - \boldsymbol{\alpha}\times\boldsymbol{\beta}\bigr),
   $$

   将全部 $64$ 卦整整齐齐劈成四道帕斯卡二项式壳层 $8\binom{3}{d_H}$：
   - **$d_H = 0$（八纯卦，$\boldsymbol{\alpha} = \boldsymbol{\beta}$，共 $8$ 卦）**：$u_{\boldsymbol{\alpha}}\overline{u_{\boldsymbol{\alpha}}} = \mathbf{1}$（标量保真度 $\kappa = 1$，固定实轴 $\mathbf{1}$ 并在纯虚三维空间 $\mathbb{Q}^3$ 上诱导 $8$ 个互异的 $120^\circ$ 卦限坐标轴循环自同构）；
   - **$d_H = 1$（一爻变卦，共 $24$ 卦）**：标量部 $+\frac{1}{2}$，以 $3:1$ 满射落入 $+\mathcal{O}_8$（$\kappa = \frac{1}{4}$，$120^\circ$ 鱼眼层）；
   - **$d_H = 2$（二爻变卦，共 $24$ 卦）**：标量部 $0$，以 $4:1$ 满射落入 $6$ 根泡利正交轴 $\{\pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}$（$\kappa = 0$，$\operatorname{spread} = 1$，$90^\circ$ 旋量／$180^\circ$ 射影正交盲区）；
   - **$d_H = 3$（八错卦／全爻反转，$\boldsymbol{\beta} = -\boldsymbol{\alpha}$，共 $8$ 卦）**：$u_{\boldsymbol{\alpha}}\overline{u_{-\boldsymbol{\alpha}}} = u_{\boldsymbol{\alpha}}^2 = -\overline{u_{\boldsymbol{\alpha}}} \in -\mathcal{O}_8$（标量部 $-\frac{1}{2}$，$\kappa = \frac{1}{4}$，$240^\circ$ 旋量换叶）。

   全部 $64$ 枚相对旋子在射影下精确落回 `Hurwitz.Core` 的 $12$ 枚晶核节点，且其有限系综算术均值无需任何连续积分即严格等于三维球面哈尔一阶矩（由 [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation) 在 $r = 1$、$\operatorname{evenCharPoly}(1) = 4\kappa - 1$ 处湮灭为零直接给出 $\langle\kappa\rangle_{\mathrm{Haar}} = \frac{1}{4}$）：

   $$
   \langle\kappa\rangle_{64} \;=\; \frac{8(1) + 24\bigl(\frac{1}{4}\bigr) + 24(0) + 8\bigl(\frac{1}{4}\bigr)}{64} \;=\; \frac{16}{64} \;=\; \mathbf{\frac{1}{4}} \;=\; \langle\kappa\rangle_{\mathrm{Haar}}!
   $$

   <a id="ch38-native-cycle-finite-loss"></a>

   **有限原生循环究竟损失哪一部分读数？（手工推导 / ARGUED）** 上述 $64$ 地址均值与 Haar 一阶矩相等，但对一般读出，损失还留下一个三维的零空间。我们在同一个有理载体上给出完整分解，并用它把实际 RH 响应接到一个固定输入的比较上。

   记 $\mathcal H=\{\pm1,\pm i,\pm j,\pm k\}\cup\{(\pm1\pm i\pm j\pm k)/2\}$ 为 $24$ 枚带符号 Hurwitz 单位。比较两种已给出的制备律：$\mu_{12}$ 在 $\mathcal H/\{\pm1\}$ 上均匀，等价于对这些偶读出使用均匀 $24$ 带符号制备；$\mu_{64}$ 则均匀选取地址 $(\alpha,\beta)$，制备 $q=u_\alpha\bar u_\beta$。后者在 $[1],[i],[j],[k]$ 各给质量 $1/8$，在八枚卦限射影状态各给 $1/16$，并非均匀十二点。固定原生门 $C(q)=u q\bar u$，$u=(1+i+j+k)/2$，以及同一参考系的读数 $X=H_i(q)=qi\bar q$、$Y=H_i(Cq)$。

   **六个有向轴的完整联合律。** 令 $\mathcal S=\{\pm i,\pm j,\pm k\}$。对每个 $a\in\{i,j,k\}$ 和 $s,t\in\{\pm1\}$，

   $$
   \Pr(X=sa,Y=ta)=\frac{p_a}{4},\qquad
   (p_i,p_j,p_k)=
   \begin{cases}(1/3,1/3,1/3),&\mu_{12},\\(1/2,1/4,1/4),&\mu_{64}.
   \end{cases}
   $$

   其余有序对的概率均为零。证明可直接在射影四面体群 $T$ 中进行。写 $U=\operatorname{Ad}_u$，每个旋转唯一写成 $D U^r$，其中 $r=0,1,2$，$D$ 是行列式为正的四个对角符号矩阵之一。$U$ 循环坐标轴；$X=D U^r i$，$Y=U D U^{r-1}i$，两者无向轴相同，符号则来自 $D$ 的两个不同分量。均匀 $D$ 使这两个符号独立且公平。均匀十二点使 $r$ 均匀。对 $64$ 地址，记 $\tau,v$ 分别为 $T$ 与坐标半转子群 $V$ 的均匀测度。八枚卦的射影律为 $g_T=(3\tau-v)/2$；逆元保持该律，故相对旋子律为 $g_T*g_T=(3\tau+v)/4$，使用 $\tau*\tau=\tau*v=v*\tau=\tau$、$v*v=v$。因此 $r$ 的质量为 $1/2,1/4,1/4$，各层内 $D$ 仍均匀，得到全部十二个非零联合概率。

   任取实函数 $\phi:\mathcal S\to\mathbb R$，定义每条轴的偶、奇部分及均值

   $$
   a_e=\frac{\phi(e)+\phi(-e)}2,\quad
   b_e=\frac{\phi(e)-\phi(-e)}2,\quad
   m=\sum_e p_ea_e,\quad
   D_\mu^2=\mathbb E_\mu(\phi(Y)-\phi(X))^2.
   $$

   给定轴 $e$ 后，写 $\phi(se)=a_e+sb_e$。四个符号对平均给出差的平方 $2b_e^2$，条件方差为 $b_e^2$，条件均值为 $a_e$。全方差公式于是给出完整恒等式

   $$
   D_\mu^2=2\sum_ep_eb_e^2,\qquad
   \operatorname{Var}_\mu\phi(X)=\frac{D_\mu^2}{2}
   +\sum_ep_e(a_e-m)^2.
   $$

   因三项 $p_e$ 都为正，$D_\mu=0$ 当且仅当 $\phi(e)=\phi(-e)$ 对三轴都成立。这正是整个三维零空间 $\mathcal K$；在 $L^2(\Pr_X)$ 中，到 $\mathcal K$ 的距离平方恰为 $D_\mu^2/2$。全部方差等于 $D_\mu^2/2$ 当且仅当 $a_i=a_j=a_k$，包含常函数和所有奇读出加常数。这里的条件核为 $\Pr(Y=te\mid X=se)=1/2$。它描述这一次两时读数；实际 $C^3=\mathrm{id}$，重复施门并不会反复独立地抽取该核。

   对仿射球面读出 $\phi(v)=b+\ell\cdot v$，三项偶部分都等于 $b$，故上述等号总成立；在 $\mu_{12}$ 下方差为 $\|\ell\|^2/3$，与实 Haar 方差相同，非零 $\ell$ 使系数 $1/2$ 取等。在 $\mu_{64}$ 下方差为 $\ell_i^2/2+(\ell_j^2+\ell_k^2)/4$。二次读出已经越过此适用域：$\phi(v)=v_i^2-1/3$ 是二次球谐函数（其齐次调和延拓为 $v_i^2-\|v\|^2/3$），在两种制备上都有 $D_\mu=0$，方差却分别为 $2/9,1/4$。所以不存在有限常数把此域上全部方差控制于损失。

   还有一个涉及任意长门字的边界。Hurwitz 单位在乘法与取逆下闭合，每个原生双侧门都把 $\mathcal H$ 留在自身中。从这些制备出发，任意门字的 $H_i$ 像始终在 $\mathcal S$。二次球谐函数 $v_i v_j$ 在整个 $\mathcal S$ 上为零，故所有这些有限轨道观测都看不见它；在均匀球面上，它的均值为零、方差为 $1/15$。后值可写 $A=\mathbb E v_i^4$、$B=\mathbb E v_i^2v_j^2$。将轴转过 $45^\circ$，奇次项由反射相消，得 $A=(2A+6B)/4$，故 $A=3B$；再展开 $(v_i^2+v_j^2+v_k^2)^2=1$ 即得。因而有限原生制备不能为任意球面函数提供 Haar 范数保证，也不能直接对没有点值的 Haar $L^2$ 等价类取这六个值。

   对实际算术响应，只需三个实值，无需把它近似成仿射函数。取《OMEGA 统一》的 $R_Q$（$Q\ge4096$，含无穷截止），其割线界为 $[c,3c]$。令 $\phi(v)=R_Q(v\cdot i)$、$\Delta_Q=R_Q(1)-R_Q(-1)\ge2c$，上式精确给出

   $$
   D_{12}^2=\frac{\Delta_Q^2}{6},\qquad
   D_{64}^2=\frac{\Delta_Q^2}{4}.
   $$

   [端点方差、锐常数与标定预算](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/zh/appendix-a-native-gate-calibration-and-clocks.md#ou-native-cycle-rh-loss)说明为什么两种制备分别有 $7/12$ 与 $9/16$ 的锐割线类常数，并给出保守有理增益 $1/100000<c$。两种制备律都被 $C$ 保持，所以擦去制备标签后的输出边际同分布。正损失属于保留标签的比较。最小的现有固定输入是 $q=i$：恒等操作读到 $+i$，$C(i)=j$ 则读到 $-i$，理想均值间隔正是 $\Delta_Q$。因此只需这一个可控重置输入下的两个候选均值报告；系综恒等式本身不要求另行执行十二或六十四组实验。制备、重置、参考系与得分标定属于 `MODEL`。这个标量比较保留既有十二参照重建在完整可组合状态识别中的职责，也不与同时变换两个状态时的双侧保真不变性冲突：此处参考轴固定。

   <a id="ch38-native-projective-norm-character"></a>

   **保留什么算术读数，才能在原生门后继续比较？** `ARGUED` 先区分载体。对非零有理四元数的射影群 $P=\mathbb H(\mathbb Q)^\times/\mathbb Q^\times$，无需开平方归一化就能定义约化范数特征

   $$
   N(q)=q\bar q,\qquad
   \chi_3([q])=v_3(N(q))\bmod2\in\mathbb Z/2\mathbb Z.
   $$

   这里 $v_3$ 是非零有理数中 $3$ 的带符号指数，$N(q)$ 为四个坐标的平方和。缩放 $q\mapsto cq$ 把范数乘以 $c^2$，故奇偶性与代表元无关。[整四元数范数乘法公式](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul)清分母后给出 $N(qr)=N(q)N(r)$，因此 $\chi_3$ 是群同态，且 $\chi_3([xy^{-1}z])=\chi_3([x])-\chi_3([y])+\chi_3([z])$。它取遍两值：$1$ 的读数是 $0$，$1+i+j$ 的范数为 $3$，读数是 $1$。

   固定原生坐标轴 $i$，射影 Hopf 读数写成 $h_i([q])=qiq^{-1}$。两读数相同，当且仅当 $q^{-1}r=a+bi\ne0$，因为与 $i$ 交换的有理四元数恰为 $\mathbb Q(i)$。令 $m=\min(v_3(a),v_3(b))$，约定 $v_3(0)=+\infty$。除去 $3^m$ 后，两坐标都在 $3$ 处整，且至少一个不被 $3$ 整除。模 $3$ 的非零平方为 $1$，两平方之和不为零，所以 $v_3(a^2+b^2)=2m$。故 $\chi_3$ 在整条 $i$-纤维上恒定，$j,k$ 同理。每个原生双侧门的左右因子范数均为 $1$，所以 $\chi_3([LqR^{-1}])=\chi_3([q])$；任意长门字及任意选门概率都保留这一读数。

   这给出能承载三元消去律的二元商，却抹掉了所有范数为 $1$ 的有理旋子之间的差别；商是阿贝尔群，因而不满足 AXIOM-Ω 法则 III 的非交换要求。一般改变范数的 FRACTRAN 指令不在上述不变性范围内。几何精度也有边界：$q_m=(9m+1)+i+j$ 在每个整数 $m\ge1$ 都有 $v_3(N(q_m))=1$，而其对 $1$ 的射影保真度 $(9m+1)^2/[(9m+1)^2+2]$ 趋于 $1$。因此两种算术读数之间没有正的统一弦距间隔。[临界线有理代理](https://github.com/the-omega-institute/trureturing-books/blob/5014938e7227297907de2855c8fd98e628851299/books/omega-unification/zh/ch03-s04-poisson-preparations-and-clock-readouts.md?plain=1#L637)的未归一化四元数可写成 $q=(s+hi)+(s+hi)j$，其中 $s,h\in\mathbb Q$ 不同时为零。其范数为 $2(s^2+h^2)$，两个因子的 $3$-赋值均为偶数，故落在 $\chi_3=0$ 中。这不把复相位调整与有理标量缩放等同，也不把 $\chi_3=0$ 当作完整的归一化判据。此处及下述模 $3^n$ 推导均独立于 RH。RH 可为先前的谱选门提供输入，但从谱读数到物理制备及其误差的标定仍须另行建立。

   **合并轴纤维、尊重每道门，最多还能分辨什么？** $\chi_3$ 只给出一位读数，全部读数又有多少？把 $i$ 轴读数相同的点归为一类，再要求每道门把同类送到同类，问题就变成：矩阵元全为有理数的转动中，哪些是绕坐标轴的有理转动之积？在实数域上每个转动都能这样分解。在有理数域上，$1+i+j$ 对应的转动就不能。

::: {.theorem #rem-ch38-coordinate-axis-rotation-classes title="轴纤维与原生门之下的全部算术读数" lean="D5/S3/Geometry/Rotations/RationalAxisProducts/ProjectiveQuaternions.primitive_representative,D5/S3/Geometry/Rotations/RationalAxisProducts/AxisGeneration.cls_mem_axisGroup_iff,D5/S3/Geometry/Rotations/RationalAxisProducts/AxisSubgroup.axisGroup_eq_two_axes,D5/S3/Geometry/Rotations/RationalAxisProducts/RotationIsomorphism.rot_isomorphism,D5/S3/Geometry/Rotations/RationalAxisProducts/Denominators.lcd_rotOf,D5/S3/Geometry/Rotations/RationalAxisProducts/AxisRotations.mem_closure_axisRot_iff,D5/S3/Geometry/Rotations/RationalAxisProducts/AxisRotations.closure_axisRot_bounded,D5/S3/Geometry/Rotations/RationalAxisProducts/GateCosets.isLeast_gate_invariant,D5/S3/Geometry/Rotations/RationalAxisProducts/GateCosets.action_coset,D5/S3/Geometry/Rotations/RationalAxisProducts/LatticeGraph.connected_and_dist,D5/S3/Geometry/Rotations/RationalAxisProducts/VertexCosets.vertexMap_bijective_equivariant"}
沿用上文的 $P$ 与 $N$，并以 $v_p$ 记素数 $p$ 的指数。$P$ 的每个元素恰有两个本原代表 $\pm q$，本原指四个坐标都是整数且最大公约数为 $1$。对 $e\in\{i,j,k\}$，令 $U_e$ 由全体 $[a+be]$ 组成，其中 $a,b\in\mathbb Q$ 不全为零。再令 $\widetilde P=\langle U_i,U_j,U_k\rangle$。

1. 对本原的 $q$，$[q]\in\widetilde P$ 当且仅当 $N(q)$ 没有模 $4$ 余 $3$ 的素因子。$U_i,U_j,U_k$ 中任取两个已生成 $\widetilde P$，$U_i$ 加上单独一个元素 $[1+j]$ 也够。
2. 以 $R_q$ 记转动 $x\mapsto qxq^{-1}$ 的矩阵。$[q]\mapsto R_q$ 是从 $P$ 到有理转动群的同构，有理转动指矩阵元全为有理数的转动。对本原的 $q$，$R_q$ 各矩阵元的最小公分母等于 $N(q)$ 的最大奇因子，$N(q)$ 是它的 $1$、$2$ 或 $4$ 倍。一个有理转动是绕坐标轴的有理转动的有限乘积，当且仅当它的最小公分母的素因子都模 $4$ 余 $1$；只许绕其中任意两根轴转，判据不变。再任取两根坐标轴与整数 $X\ge0$，考虑最小公分母的素因子都模 $4$ 余 $1$ 且不超过 $X$ 的有理转动。其中绕这两根轴的那些，恰好生成其中的全部。
3. 在把每条纤维 $[q]U_i$ 归为一类、又被 $64$ 道门全部保持的等价关系中，存在最细的一个，它的类恰为陪集 $x\widetilde P$。门 $(\boldsymbol\alpha,\boldsymbol\beta)$ 把 $x\widetilde P$ 送到 $[u_{\boldsymbol\alpha}]x\widetilde P$。
4. 对素数 $p$，以 $L_p$ 记坐标为 $p$-进整数的四元数全体。图 $T_p$ 的顶点是各个 $gL_p$，其中 $g$ 取遍 $\mathbb H\otimes\mathbb Q_p$ 的可逆元，相差非零 $p$-进数倍的视为同一个顶点。两个顶点相邻，指它们有代表 $L$ 与 $L'$ 满足 $pL\subsetneq L'\subsetneq L$。记 $o_p$ 为 $L_p$ 所在的顶点，$[q]$ 把 $gL_p$ 送到 $qgL_p$。则 $T_p$ 连通，且对本原的 $q$，$o_p$ 与 $[q]o_p$ 的距离等于 $v_p(N(q))$。映射 $x\widetilde P\mapsto(xo_p)_p$ 是从 $P/\widetilde P$ 到顶点族 $(w_p)_p$ 的双射，其中 $p$ 遍历模 $4$ 余 $3$ 的素数，$w_p\in T_p$，且除有限个 $p$ 外 $w_p=o_p$。它与 $P$ 的左乘交换。
:::

::: proof
第 1 款的必要性推广上面模 $3$ 的计算：素数 $p\equiv3\pmod4$ 时，$-1$ 不是模 $p$ 的平方，所以整数 $a,b$ 互素时 $p$ 不整除 $a^2+b^2$。几个这样的因子相乘，再约成本原代表，范数只会除去一个平方数，不会出现新的素因子。充分性对 $N(q)$ 的最大素因子 $p\equiv1\pmod4$ 归纳：从 $q$ 上剥下一个范数为 $p$ 的因子，用满足 $a^2+b^2<p$ 的 $a+bi$ 与 $a+bj$ 把它移到坐标轴上，余下的只涉及更小的素数。这也给出第 2 款中带界限 $X$ 的说法。第 3 款用到 $u=(1+i+j+k)/2$ 的共轭，它循环三根轴，由 $U_i$ 逼出 $U_j$ 与 $U_k$。第 4 款中，逐个剥下范数为 $p$ 的因子就给出一条长为 $v_p(N(q))$ 的路，而每走一条边，这个指数至多变 $1$，所以没有更短的路。满射性由逐个素数的有理逼近得到。完整证明由 Lean 内核检查。
:::

   $U_e$ 在同构 $[q]\mapsto R_q$ 下对应绕 $e$ 轴的全部有理转动。对奇素数 $p$，$\mathbb H\otimes\mathbb Q_p$ 同构于 $\mathbb Q_p$ 上的二阶矩阵代数，$T_p$ 就是 $PGL_2(\mathbb Q_p)$ 的树，每个顶点有 $p+1$ 个邻点，而 $o_p$ 是坐标为 $p$-进整数、范数为 $p$-进单位的四元数共同固定的唯一顶点（以上两句为 `手工推导`）。

   所以 $\chi_3$ 只是 $T_3$ 上那段距离的奇偶。门的因子固定每个 $o_p$，任意门字因此保留全部整数 $v_p(N(q))$，其中 $p\equiv3\pmod4$，$q$ 取本原代表。例如 $1+2i+2j$ 的范数是 $9$，$\chi_3$ 把它与 $1$ 归在一起，$v_3=2$ 却把两者分开。除以 $3$ 后它是单位旋子，可见单位旋子之间也还有差别留下。反过来，$1+2i+2j+2k$ 的范数是 $13$，它的转动确实是三次轴转动之积，逐项相乘即可核对：

   $$
   (1-2i)(3+2j)(1-2k)=-5(1+2i+2j+2k).
   $$

   这条路绕经了分母 $5$。目标的分母只有素数 $13$，能不能只用分母为 $13$ 的幂的轴转动，再加上把坐标轴换来换去的整数矩阵？不能，而且 $13$ 并不特殊。

::: {.theorem #thm-ch38-single-prime-axis-rotations title="只用一个素数的轴转动够得着哪些转动" lean="D5/S3/Geometry/Rotations/RationalAxisProducts/MissedRotations.primeAxisGroup_dichotomy,D5/S3/Geometry/Rotations/RationalAxisProducts/MissedRotations.diagonal_not_mem_primeAxisGroup,D5/S3/Geometry/Rotations/RationalAxisProducts/MissedRotations.denominator_thirteen_detour"}
对素数 $p$，令 $G_p$ 为下列两类有理转动生成的群：矩阵元全为整数的转动，以及绕坐标轴、最小公分母为 $p$ 的幂的有理转动。

1. $p=2$ 或 $p=5$ 时，$G_p$ 恰由最小公分母为 $p$ 的幂的全部有理转动组成。对其余每个素数 $p$，都有最小公分母恰为 $p$ 的有理转动不在 $G_p$ 中。
2. 若有理转动 $R$ 固定向量 $(1,1,1)$，且最小公分母是素数 $p$，则 $R\notin G_p$。
3. 沿用 [@rem-ch38-coordinate-axis-rotation-classes] 的记号 $R_q$，$R_{1+2i+2j+2k}=R_{1-2i}R_{3+2j}R_{1-2k}$。右边三个因子依次绕 $i$、$j$、$k$ 轴，最小公分母依次为 $5$、$13$、$5$；乘积的最小公分母为 $13$，它不在 $G_{13}$ 中。
:::

::: proof
最小公分母总是奇数，所以 $p=2$ 时两边都只剩整数矩阵的转动。$p\equiv3\pmod4$ 时，$G_p$ 也只含整数矩阵的转动。设 $p\equiv1\pmod4$，$p=s^2+t^2$。把轴转动写成四元数 $s\pm te$ 的乘积，去掉相邻的抵消以后，乘积保持本原。所以分母恰为 $p$ 的转动落在 $G_p$ 中，只有当它的本原代表能写成 $w(a+be)$，其中 $a^2+b^2=p$，$e$ 是 $i,j,k$ 之一。这个右因子模 $p$ 不可逆，它在 $p$ 个元素的域上的平面里定出一条过原点的直线。三根轴一共给出六条，而平面里有 $p+1$ 条。$p=5$ 时恰好用完，$p$ 更大时总有漏掉的。第 2 款中，本原代表是 $a+b(i+j+k)$，它若有这样的右因子，$p$ 就会同时整除 $a$ 与 $b$。完整证明由 Lean 内核检查。
:::

   分母公式是已知结果，见 M. Baake（*Solution of the Coincidence Problem in Dimensions $d\le4$*, in R. V. Moody (ed.), *The Mathematics of Long-Range Aperiodic Order*, Kluwer, 1997, pp. 9–44, Proposition 3.2, [doi:10.1007/978-94-015-8784-6_2](https://doi.org/10.1007/978-94-015-8784-6_2), [arXiv:math/0605222](https://arxiv.org/abs/math/0605222)）；这类转动的早期研究见 H. Grimmer（*Coincidence rotations for cubic lattices*, *Scripta Metallurgica* **7**, 1295–1300, 1973, [doi:10.1016/0036-9748(73)90079-3](https://doi.org/10.1016/0036-9748%2873%2990079-3)）。上面定理中 $p=5$ 的情形，除去范数为 $2$ 的因子，已含于 A. Bocharov, Y. Gurevich, K. M. Svore（*Efficient decomposition of single-qubit gates into V basis circuits*, *Physical Review A* **88**, 012313, 2013, [doi:10.1103/PhysRevA.88.012313](https://doi.org/10.1103/PhysRevA.88.012313)；预印本 [arXiv:1303.1411v1](https://arxiv.org/abs/1303.1411v1) 第 3 页，Theorem 2(1)）。

   这一分类属于射影载体 $P$。换成下文带符号的范数一载体，同样的判据只是必要条件：$w=(1+2i+2j+4k)/5$ 的本原代表范数为 $25$，故 $[w]\in\widetilde P$，而 $w$ 不是范数一的轴旋子之积。那里的充要条件见 [@rem-ch38-rational-circle-spinor-group]。每个陪集在实转动中都稠密，所以这些读数只区分精确的有理输入，没有几何抗噪间隔。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0ab82a666c980fa3853a891bb6425b6e54c7fcc3/experiments/quantum-geometry/ch38-structure-theorems/coordinate-axis-rotations.md)

   <a id="ch38-native-three-adic-quotient"></a>

   **在有理单位旋子上，任意模 $3^n$ 精度恰好留下三类。** `ARGUED` 现在改用带符号载体 $G=\{q\in\mathbb H(\mathbb Q):N(q)=1\}$。令 $T_e=\{a+be:a,b\in\mathbb Q,\ a^2+b^2=1\}$，$e=i,j,k$，并令 $K=\langle T_i,T_j,T_k\rangle$。包含单轴 Hopf 纤维、又被每个原生门保持的最细等价关系，其类恰为 $qK$。确实，原纤维为 $qT_i$；取 $u=(1+i+j+k)/2$，门 $q\mapsto uqu^{-1}$ 依次把三根轴循环，等价关系的传递性便强制包含 $qK$。反过来，每枚右卦把坐标轴作带符号循环，故在共轭下保持 $K$，从而 $L(qK)R^{-1}=(LqR^{-1})K$。

   令 $\mathbb Z_{(3)}$ 为分母不被 $3$ 整除的有理数，$G_{(3)}=G\cap\mathbb H(\mathbb Z_{(3)})$，$G_n=\{q\in\mathbb H(\mathbb Z/3^n\mathbb Z):N(q)=1\}$，$n\ge1$，并以 $\rho_n$ 表示约化。每个 $T_e$ 都在 $G_{(3)}$ 中：本原整数方程 $A^2+B^2=C^2$ 若有 $3\mid C$，模 $3$ 就迫使 $3\mid A,B$，矛盾。因此 $\rho_n(K)$ 有定义。记 $A_3=\{\pm1,\pm i,\pm j,\pm k\}\subset G_1$。精确的有限像为

   $$
   \begin{aligned}
   \rho_n(G_{(3)})&=G_n,&
   K_n:=\rho_n(K)&=\{x\in G_n:x\bmod3\in A_3\},\\
   |G_n|&=24\cdot27^{n-1},& |K_n|&=8\cdot27^{n-1},\qquad G_n/K_n\simeq C_3.
   \end{aligned}
   $$

   先看 $n=1$。四平方和模 $3$ 为 $1$，恰有一个或四个非零坐标，因此 $G_1$ 有 $8+16=24$ 个元素，正好由 $24$ 枚 Hurwitz 单位约化得到。$A_3$ 是八元四元数群，$u$ 共轭循环 $i,j,k$ 且 $u^3=-1$。三个互异陪集 $A_3,uA_3,u^2A_3$ 给出全群，故 $A_3$ 正规且商为 $C_3$。坐标圆的两个平方和为 $1$，模 $3$ 恰有一个非零坐标，所以其像生成的正是 $A_3$。

   对任意 $1\le r<n$，一个范数为 $1$、模 $3^r$ 等于 $1$ 的剩余项，在模 $3^{r+1}$ 下写作 $1+3^rX$。范数方程给出 $2\operatorname{Re}X=0\bmod3$，即该层仅有三个虚部数字。坐标圆上的有理元素

   $$
   c_e(t)=\frac{1-t^2+2te}{1+t^2},\qquad
   c_e(3^ra)\equiv1+2\cdot3^rae\pmod{3^{r+1}},\quad a\in\{0,1,-1\},
   $$

   在每根轴上实现所有三个数字。具体地，若当前有理提升为 $g$、目标为 $x\in G_n$，则剩余项是 $g^{-1}x$。选三个圆因子的乘积 $c$ 与该剩余项模 $3^{r+1}$ 相同，再把 $g$ 换成 $gc$，就消去这一层的剩余项。从模 $3$ 的轴单位起，逐层修正到 $n-1$，便证明 $K_n$ 的充分性；必要性已由坐标圆的约化给出。从任意 Hurwitz 单位起作同样修正，则证明 $\rho_n$ 满射。每个模 $3^r$ 的范数一元素向下一层提升时，四个修正数字满足一个非零线性方程，因为至少一个原坐标是单位，所以恰有 $3^3=27$ 个提升。这证明计数，也覆盖无需修正的边界 $n=1$。

   因而 $K_n$ 正规，三类确实按 $[x,y,z]\mapsto x-y+z$ 拼接。它也是有限载体上包含约化坐标纤维、并由全部原生门保持的最细关系：上述循环门强制合并每个 $qK_n$，而正规性保证该关系可行。给 $uK_n$ 编号为 $1\in C_3$，则原生门诱导 $x\mapsto x+[L]-[R]$。每枚卦及其逆元对应相反的非零类，而取逆把八枚卦配成四对，故两个非零类各有四枚卦。因此 $64$ 个标签中恰有 $32$ 个保持类号、$16$ 个加一、$16$ 个减一。

   分母限制本身并不充分。$w=(1+2i+2j+4k)/5$ 的范数为 $1$，但 $w\bmod3=(2,1,1,2)\notin A_3$，所以 $w\notin K$；同时 $\chi_3([w])=\chi_3([1])=0$。这明确区分三类读数与前述二元特征。

   **那么 $K$ 究竟由哪些有理旋子组成？** 模 $3^n$ 的条件只刻画有限像，全部加在一起也不够。$(6+3i+2j)/7$ 模 $3$ 等于 $-j$，过得了每一级模 $3^n$ 的判据，可是坐标圆的分母从不含因子 $7$，所以它不在 $K$ 中。决定 $K$ 的是分母的素因子，再加上模 $8$、模 $3$、模 $7$ 的三张余数表。

::: {.remark #rem-ch38-rational-circle-spinor-group title="有理坐标圆生成哪些单位旋子（手工推导，其中一步为计算机辅助）"}
**手工推导，其中一步是计算机辅助的有限精确计算。** 沿用上文的 $G$、$T_e$、$K$ 与 $A_3$。以 $G_\ast$ 记 $G$ 中坐标分母的素因子都模 $4$ 余 $1$ 的旋子。这些分母与 $2,3,7$ 互素，坐标因而可以模 $8$、模 $3$、模 $7$ 约化。令 $A_8$ 为模 $8$ 的 $64$ 个余数：一个坐标是 $\pm1$，其余三个是 $0$ 或 $4$。令 $A_7$ 为模 $7$ 的 $48$ 个余数：一个坐标是 $\pm1$、其余为 $0$，或两个坐标是 $\pm2$、其余为 $0$，或四个坐标都是 $\pm3$，正负号各自任取。它们与 $A_3$ 一样，在四元数乘法下成群。

1. $q\in K$ 当且仅当 $q\in G_\ast$，并且 $q\bmod8\in A_8$、$q\bmod3\in A_3$、$q\bmod7\in A_7$。
2. $G$ 中的 $q,q'$ 属于同一个类 $qK$，当且仅当 $\bar q q'$ 满足第 1 款的全部条件。$G_\ast$ 恰好分成 $84=4\cdot3\cdot7$ 类。$G_\ast$ 模 $8$、模 $3$、模 $7$ 出现的余数依次有 $256$、$24$、$336$ 个，除以 $A_8,A_3,A_7$ 的阶 $64,8,48$ 就是这三个因子。三个群的每种陪集组合都出现。
:::

   三张表谁也替不了谁。$(1+6i+6j+36k)/37$ 只违反模 $8$ 的条件，$(11+4i+4j+4k)/13$ 只违反模 $3$ 的，$(3+4i+12j)/13$ 只违反模 $7$ 的。手算最后一枚：$13\equiv-1\pmod7$，余数是 $(4,3,2,0)$，有三个非零坐标，不在 $A_7$ 中。乘积 $\frac{3+4i}5\cdot\frac{3+4j}5=\frac{9+12i+12j+16k}{25}$ 则三关都过，余数依次为 $(1,4,4,0)$、$(0,0,0,1)$、$(4,3,3,4)$。

   三张表都成群，相乘也不会给分母带来新的素因子，所以必要性只需看一个圆。在本原的 $a^2+b^2=c^2$ 中，$c$ 的素因子都模 $4$ 余 $1$，$a,b$ 里的偶数被 $4$ 整除，模 $8$ 的表由此而来。模 $7$ 时 $1$ 可以写成平方和 $1+0$ 或 $4+4$，后一种多出余数 $\pm2\pm2e$。因为 $3^2\equiv2\pmod7$，它们是 $(\pm1\pm e)/\sqrt2$ 的像，只生成立方体旋转的 $48$ 枚带符号旋子的像，这就是 $A_7$。

   充分性的证明从 $q$ 的分母中由大到小逐个剥去素因子 $p\ge17$。模 $p^2$ 时四元数成为二阶矩阵，$q$ 的分子给出平面 $(\mathbb Z/p^2)^2$ 中的一个方向。坐标圆上总有分母恰为 $p$ 的元素，例如 $p=17$ 时的 $(15+8i)/17$，它的分子也给出一个方向。坐标圆上分母只含更小素数的元素相乘，已能把任一方向转到任一方向。用其中合适的一个乘积左乘分母为 $p$ 的那个元素，就得到与 $q$ 同向的 $y\in K$。于是 $y^{-1}q$ 的分母少一个因子 $p$，新添的素因子都小于 $p$。转动方向的那一步用到 $PSL_2(\mathbb F_p)$ 的子群分类（L. E. Dickson, *Linear Groups with an Exposition of the Galois Field Theory*, Teubner, 1901, Chapter XII；现代陈述见 B. Huppert, *Endliche Gruppen I*, Springer, 1967, Hauptsatz II.8.27, [doi:10.1007/978-3-642-64981-3](https://doi.org/10.1007/978-3-642-64981-3)）。最后分母里只剩 $5$ 与 $13$，由 $672$ 个点上的完整有限计算（计算机辅助）和一个六因子的显式乘积收尾。

   所以上文的三类只是 $84$ 中的因子 $3$。在 $G_\ast$ 里，每一类还要被模 $8$ 与模 $7$ 的读数分成 $28$ 类。卦旋子的坐标含分母 $2$，门会把一些旋子送出 $G_\ast$，但第 2 款的判据在整个 $G$ 上成立，施门前后都能用。这个答案只属于带符号的范数一载体。$T_e$ 的元素恰好是 $z^2/N(z)$，其中 $z=a+be\ne0$，$a,b\in\mathbb Q$，所以 $K$ 的射影像由轴转动的平方生成。[@rem-ch38-coordinate-axis-rotation-classes] 允许轴转动本身，判据便只看范数的素因子，没有余数条件。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch38-structure-theorems/axis-tori-congruence-subgroup.md)

   几何上，各个类 $qK$ 却挨得任意近。坐标圆参数 $c_e(t)$ 随有理 $t$ 遍历实圆的稠密子集。任意实单位旋子 $q=a+bj$（$a,b\in\mathbb C_i$）可写成 $e^{i\alpha}(\cos\beta+j\sin\beta)e^{i\gamma}$：选 $\cos\beta=|a|$、$\sin\beta=|b|$，再配相位 $\alpha+\gamma$、$\alpha-\gamma$；当一项为零时，其相位任取。故三个实坐标圆的乘积覆盖实单位旋子，$K$ 在实单位球面 S³ 上稠密，每个 $qK$ 因而也稠密。这项精确算术观测同样没有正的几何抗噪间隔。最后看拼接。[一组类能否承载完整有序输运](https://github.com/the-omega-institute/trureturing-books/blob/5014938e7227297907de2855c8fd98e628851299/books/omega-unification/zh/ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md?plain=1#L16)，取决于所选群中的正规性。上文的三类能够拼接，$84$ 类合起来却不能：模 $7$ 的 $336$ 个范数一余数除去 $\pm1$ 后构成 $168$ 阶单群，$A_7$ 在其中不正规，$K$ 在 $G_\ast$ 中也就不正规。

   若实验者保留门的标签，还可用一次定向读数恢复两类算术权重。`ARGUED` 先选定并标定绕探针轴 $i$ 的制备旋转 $C$，以有理射线 $[a:b:0:0]$ 表示。$j,k$ 平面中的这组正余弦遍历有理单位圆，具体为 $c=(a^2-b^2)/(a^2+b^2)$、$s=2ab/(a^2+b^2)$。任取 64 门中的一枚已知门并重复施加。令 $R_L,R_R$ 为左右卦旋子的三维共轭作用。每三拍回到原姿态，拍数模 $3$ 余 $1,2$ 的两个方向分别是 $v_1=R_L C R_R^{-1}i$、$v_2=R_L^2 C R_R i$。例如在有限拍窗 $1\le n\le N$ 内，以 von Mangoldt 权 $\Lambda(n)$ 对有向读数求和，再扣除窗内 $3$ 的各次正整数幂的已知贡献。余数为 $1,2$ 的总权重 $U,V$ 给出净读数 $Z=Uv_1+Vv_2$。下文的误差界作用于这个三分量净读数。

   把 $U,V$ 视为可独立变化的非负权重，令 $W=U+V$、$T=U-V$。读出矩阵的两列 $(v_1+v_2)/2$ 和 $(v_1-v_2)/2$ 正交，模平方是 $(1+d)/2$ 和 $(1-d)/2$，其中 $d=v_1\cdot v_2$。当 $|d|<1$，沿两列投影并除以各自的模平方，就能从任意三维带噪读数估计 $(W,T)$。最坏欧氏误差放大为 $\sqrt{2/(1-|d|)}$，在两权重均为正时，可沿较短列作小扰动取等。对左右卦的带符号坐标循环求内积，$c^2,-c^2,s^2,-s^2$ 四项各出现 16 次，重合时合计。因此共同标定的保证是 64 门中的最大值 $G(c,s)=\sqrt{2}/\min(|c|,|s|)$。若 $cs=0$，至少有一门无法同时恢复总权和差额。

   $SO(2)$ 标定的成本记作 $D$，也就是使 $Dc,Ds$ 同为整数的最小正整数。有理射线允许归一化后的单位旋子含根号。给定整数预算 $D\le H$，从负佩尔对 $(m,D_0)=(1,1)$ 开始，反复应用 $(m,D_0)\mapsto(3m+4D_0,2m+3D_0)$，保持 $m^2-2D_0^2=-1$。在 $D_0\le H<2m+3D_0$ 且 $D_0\ge5$ 时，最小的 $G$ 恰为 $2\sqrt{2}D_0/(m-1)$，由 $((m-1)/(2D_0),(m+1)/(2D_0))$ 及其换序、变号达到。$1\le H<5$ 时只有轴点。预算从 5 加到 28，最好的保证仍是 $5\sqrt{2}/3$，由射线 $[2:1:0:0]$ 达到。到 29 才能用 $[7:3:0:0]$ 把保证降到 $29\sqrt{2}/20$。若三分量误差的范数至多 $\epsilon$，这两档的总权与差额联合误差的锐界就是相应倍数乘以 $\epsilon$。随预算增大，最优倍数趋于 2。达到 2 需要 $|c|=|s|=1/\sqrt{2}$。[全预算最优性的书面证明与有限复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gates-seen-along-one-axis.md)

   **只用一根有向轴时的最少制备（手工推导）。** 把同一个未知门字反复重置。每次只从 12 枚 `Hurwitz.Core` 射影状态取一个输入 $Q$，只读有向轴 $i$ 的完整霍普夫向量。记终态左旋转为 $R$、右门拉回的坐标轴为 $x$，则读数为 $RQx$。单拍可出现 32 种读出函数，两拍可出现 72 种。对任意确定性自适应制备，辨清全部函数的最坏次数分别是四次和五次。

   四面体旋转群在对角半转子群 $V_4$ 上有三个循环陪集。每个新陪集给出一个尚未读过的方向符号，三类都必须读取。同一陪集的相对符号只检验右轴的位置。单拍第一次读数给出至多两个右轴位置，两拍给出三个。因此最坏分别需要一次和两次重复陪集。先制备三次循环旋转 $I,C,C^2$，再用坐标半转提供这些符号位，即达到相应次数。原生方向读数允许的严格欧氏误差半径为 $\sqrt2/2$。任意两类若在不同循环位置，所有原生制备都给出正交轴，逐次中点报告达到该误差界。 [适应性下界与精确枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gates-seen-along-one-axis.md)

   **手工推导。** 若仪器只记录门前门后是否都在 §38.18.1 的 Clifford 分界，门名能恢复到什么程度？令 $q=w+xi+yj+zk$，分界谓词为 $F(q)=\langle i,q i\bar q\rangle=0$。置 $v_s=\bar u_s i u_s$，则 $F(H_{ab}q)=\langle v_a,q v_b\bar q\rangle$。八卦的 $v_s$ 在 $\pm j,\pm k$ 中各出现两次。因此第二次分界读出检验 $q$ 的共轭旋转矩阵在 $i^\perp$ 上的一个条目是否为零，每个条目对应 $16$ 个门名。

   左右两侧绕 $i$ 独立变坐标，把两根逆像方向都送到 $j$，同时保持第一次分界读数。此时两个分界条件相加相减得 $z^2=w^2$ 与 $y^2=x^2$，在单位球上形成四条大圆，在八个交点各有两条正交曲线分支。每道门都有满足两次分界条件的输入。若只保留两个成员标志，全部 $64$ 个门名都可能。若输入也已知，写成 $q=(\cos s,\sin s,\cos t,\sin t)/\sqrt2$，则上述子块是列向量 $(\cos(s+t),\sin(s+t))^{\mathsf T}$ 与行向量 $(\cos(s-t),-\sin(s-t))$ 的外积。两个角 $s+t,s-t$ 分别有零个、一个或两个落入 $(\pi/2)\mathbb Z$ 时，兼容门数依次为 $0,32,48$。因此成功的第二次分界读出即使已知输入也至少留下 $32$ 个候选。 [分界交集与精确四元数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gates-seen-along-one-axis.md)

   若改用两根有向轴读取终态，先固定正整数 $d$ 以及同一参考系中两根不平行的有向 Hopf 轴。每步独立均匀地选一个双侧卦门。每次实验只在第 $d$ 步结束时，记录这两根轴在同一终态的方向。由 §38.18.1，这一对方向把输出确定到整体符号。记输入的射影类为 $Q\in SO(3)$。哪些输入仍能从整份输出分布中区分？令 $T$ 为十二元四面体旋转群，$V=\{1,[i],[j],[k]\}$ 为其中的克莱因四元子群。把输入在左右两侧各乘一个 $V$ 中的元素，所得集合记为 $VQV$。在这个固定深度，两个输入的终态读数同分布恰好等价于它们属于同一个这样的集合（有限群手算）。

   要看到书中八个单侧卦的作用，记 $t,v$ 分别为 $T,V$ 上的均匀测度。八个卦在射影群中给出补集 $T\setminus V$，其均匀权重为 $g=(3t-v)/2$。顺次抽取 $d$ 次相当于卷积，单侧权重变为 $g^{*d}=t+(-1/2)^d(v-t)$（$d\ge1$）。等价地，记 $p_d=\frac{1+2(-1/2)^d}{3}$，$V$ 的四类各得 $p_d/4$，其余八类各得 $(1-p_d)/8$（[`sideLawAfterMore_by_axis`](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/UniformSideLaw.sideLawAfterMore_by_axis)；与逐字计数的一致性见 [`uniform_word_class_law`](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/UniformWords.uniform_word_class_law)，`LEAN ✓`）。以下双侧放大为手工推导。用有符号权重 $w_d=t+(-2)^d(v-t)$ 在输出分布的左右各卷积一次。由 $t*t=t$、$v*v=v$、$v*t=t*v=t$，单侧复合为 $v$，所得分布正好均匀覆盖 $VQV$。恢复双陪集分布时，总变差误差的锐放大因子是 $\bigl(\frac{4\cdot2^d-(-1)^d}{3}\bigr)^2$。一步为 $9$，两步为 $25$。该因子来自两侧有符号权重的绝对值和。选两个各有 $144$ 点且互不相交的四面体双轨道。各取一个均匀双陪集分布再作差，卷积各项互不抵消，因而取到此界。

   如果事先知道输入来自同一个 $144$ 点轨道，就只需估计九个双陪集的概率。记 $P$ 为三个陪集上的均匀平均，$h=(-1/2)^d$。单侧前向核是 $P+h(I-P)$，反演核把 $h$ 换成 $h^{-1}$。任意两份概率之差都可由等质量的正、负部分配对，所以两侧合成核在总变差下的锐增益可由列差求出。前向的最大列差在行、列同时变化时达到，增益为 $\frac{4\cdot 2^{-d}-(-1)^d4^{-d}}{3}$。反演的最大列差只改变行或列，增益为 $\frac{2^d(4\cdot 2^d-(-1)^d)}{3}$。一步时，前向总变差至多保留 $3/4$，同一轨道内的逆问题却能把输出误差放大 $6$ 倍。在均匀输入附近沿最大逆列差作小扰动即可取等。[列差的手工推导与有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/erased-gate-labels.md)

   两侧各有相同的步数分布，联动方式也会改变两根轴能读出的信息。在一个有 $144$ 个姿态的四面体双轨道上，以左、右各三个 $V$ 陪集为行和列，把输入写成三行三列的概率表。仪器以 $1/3$ 的概率走一步、以 $2/3$ 的概率走两步，只记录终态。对一侧三个格子的概率偏差，一步把偏差乘以 $-1/2$，两步乘以 $1/4$，故平均偏差为零。如果左右共用同一次步数抽签，零行和、零列和的关联偏差却乘以两种增益的平方均值 $1/8$。从输出恢复这部分输入时，欧氏误差恰好放大八倍。均匀填满第一行或第二行给出相同的输出，九种只占一个格子的输入却仍然两两可辨。若两侧各自独立抽取步数，关联偏差也消失，九种输入都给出同一张均匀表。[有限卦门的手工推导与有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/erased-gate-labels.md)

   若每次实验固定一个未知输入，直接比较两份输出概率律。具有不同读数分布的两个输入，其最小总变差距离恰为 $4^{-d}$。把一个四面体双轨道按 $V$ 的双陪集折叠，左右各剩三个陪集。若两侧独立变化，最小非零距离为 $|h|$，其中 $h=(-1/2)^d$。若一侧的陪集变化由另一侧决定，两侧的对比权相乘，距离降为 $h^2$。恒等旋转与任一卦旋子的射影输入给出后一种情形。这个界给出了在指定门深下区分两个固定输入所需的读数精度。 [反演与固定输入距离的推导及复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/erased-gate-labels.md) 若左右始终共用步数抽签，对任意取正整数值的步数 $D$，确定输入的等价类仍为 $VQV$。遍历所有不同的确定输入读数律时，最小总变差恰为 $\mathbb E[4^{-D}]$。在三格轨道上，两侧的增益取同一个值，乘积的平均给出这个间隔。取恒等旋转和任一枚八卦旋子就能达到。 [共同随机步数的轨道计算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/erased-gate-labels.md)

   为何只需看九格与三格两种轨道？把输入的射影类 $Q$ 在四面体双轨道中的稳定子写成全部 $(t,Q^{-1}tQ)$，其中 $t$ 与 $Q^{-1}tQ$ 同在 $T$ 内。$V$ 的元素阶为一或二，$T\setminus V$ 的元素阶为三，共轭保持阶，所以两个分量同时属于 $V$ 或同时不属于 $V$。稳定子在 $(T/V)^2\simeq C_3^2$ 中的像因而是平凡群，或是 $C_3$ 的一条对角线或反对角线，折叠后相应留下九格或三格。不同轨道的输出互不相交，总变差为 $1$。九格上若两个输入相差 $(a,b)\ne(0,0)$，则 $a+b$ 与 $a-b$ 至少有一个非零。沿这个方向再折成三格不会增大总变差，两侧共用步数 $D$ 时所得间隔恰为 $\mathbb E[4^{-D}]$，故九格上的间隔不小于它（手工推导）。

   `ARGUED` 上面的双轴实验读出终态的方向分布。若观测量改为短闭合输运的主转角，可在共同基点的有向正交切标架中，将闭合映射提升为单位旋量 $q=(w,v)=(w,x,y,z)$。在这个理想强度模型中，每个副本只施一道门，全部 $64$ 个地址各用一次。测量 $I=\operatorname{Re}(u_lq\bar u_r)^2=\langle q,\bar u_lu_r\rangle^2$，擦去地址，保留 $64$ 个强度值及其重数。两个提升 $q,-q$ 给出相同读数。四个坐标方向各占八个地址，八个半整方向 $(1,\pm1,\pm1,\pm1)/2$ 各占四个。令 $m_k$ 为 $64$ 个强度的第 $k$ 阶原始矩，$p_k=\sum_{j=1}^4 q_j^{2k}$。对四个独立的等概率符号 $\epsilon_j$，有 $m_k=p_k/8+\mathbb E(\sum_j\epsilon_jq_j)^{2k}/(2\cdot4^k)$。在 $k=2,3,4$ 时，除去低阶幂和后 $p_k$ 的系数依次是 $1/16,1/4,-13/32$。从 $p_1=1$ 即可逐次解出三项，再用牛顿恒等式恢复四个坐标平方的无序多重集。若已知闭合主转角 $0\le\Omega\le\pi/2$，其最大项为 $w^2=\cos^2(\Omega/2)$。在更大的以零起始的角区间上，交换 $w,x$ 可使整个直方图相同而转角不同。[反演与角区间的边界](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/scalar-intensities-without-addresses.md)

   `ARGUED` 这个反演能延伸到多拍。每次从同一单位旋量重新制备，以六素数相位的 Haar 律选深度 $d\ge1$ 的门字。仍以 $1$ 为参考，只记录末态的精确标量强度 $I$。令 $\delta=4^{-d}$。四根坐标线均分总权重 $c=(1+2\delta)/3$，八根半整线均分其余权重。记 $p_j=\sum_i q_i^{2j}$、$X=\sum_i\epsilon_i q_i$，其中各符号独立等可能。于是 $m_j=c p_j/4+(1-c)\mathbb E[X^{2j}]/4^j$。逐次用 $m_2,m_3,m_4$ 求三个幂和时，$p_2,p_3,p_4$ 在各自方程中的系数为 $\delta/4,1/4,(7\delta-5)/8$。它们在每个有限深度均非零，所以仍能恢复四个坐标平方的无序多重集。对 $(1,0,0,0)$ 与 $(1,1,1,1)/2$，$p_2$ 相差 $3/4$，强度分布的总变差距离却恰为 $4^{-d}$。读数分布若有总变差误差 $\eta$，则 $m_2$ 的误差至多 $\eta$，反解 $p_2$ 的误差至多 $4\eta/\delta$。这两个输入表明，最坏放大率按 $4^d$ 增长。[矩反演、比较态与零点选词的适用高度](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/scalar-intensities-without-addresses.md)

   对两个足够小的闭合角，还能直接读出噪声阈值。把每份强度报告按升序排成 $H$。当 $\Omega,\Omega'\le2\arctan(1/\sqrt{11})$ 且两次实验可分别选择旋轴方向时，两份报告之间能达到的最小逐项最大差为 $\max\{|\cos\Omega-\cos\Omega'|/2,\ |\sin\Omega-\sin\Omega'|/4\}$。取 $w=\cos(\Omega/2)$。因为 $\|v\|_1+2\|v\|_\infty\le\sqrt{11}\|v\|\le w$，排序后最低 $24$ 项可取为虚坐标平方，中间 $32$ 项为半整方向的读数，顶部八项均为 $w^2$。中间层第一项配最后一项，第二项配倒数第二项，依此类推，各对之差的均方根为 $(\sin\Omega)/2$。这两个读数分别给出右侧的两项下界，把两个旋轴都放在一根坐标轴上即可取等。若每个强度容许独立的闭区间加性误差，两角首次可能得到相同报告的误差半径就是该距离的一半。[排序推导与端点取等](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/scalar-intensities-without-addresses.md)

   **等钟之后，保留多少门信息才够判路？** 回到 §38.18.2 的 S 弧与外上半圆，取同一初始截面、标准 Hopf 联络和相同恒定弧长速率。令 $R=|(\rho-1)/\rho|$，以 [@conj-riemann-hypothesis] 中的经典黎曼猜想代入非平凡零点的实部，得到 $R=1$。两路弧长钟相同，施门前的 $i$ 轴也同读。两路末态可取 $Q=(i-k)/\sqrt2$ 与 $Q(-i)$，对应外弧和 S 弧。在末态施一枚地址 $N\mid30030$ 的原生双侧门，读同一标架中的有序有向 $i,j$ 两轴。判别两路时，各自的隐藏地址可以不同。

   令 $x_p=1_{p\nmid N}$。从 $64^2$ 个跨路地址对中，用两根轴差的 Gram 平方和找出 $384$ 个零距离对。若想保留一个准确的地址位，它须在每个零距离对的两端异号。这一条件在六个 $x_p$ 的布尔多项式中至少需要三次，最少 $15$ 个非常数单项式。多报一位可以降到二次。例如报告 $x_2\oplus x_2x_5\oplus x_3x_5$ 和 $x_2\oplus x_3\oplus x_7x_{11}\oplus x_{13}\oplus x_7x_{13}$，其中 $\oplus$ 为模二加法。两位共 $8$ 项。对每个零距离对，至少一个位要异号。按总项数逐一检验这一条件，$8$ 项是两枚二次位的最少用量。

   对这两位报告，标签相同的跨路双轴欧氏距离最小为 $2$。同地址 $N=7$ 已达到该距离，因此增加纯地址位也无法提高这个最小值。两位准确时，每份双轴六坐标的联合欧氏误差严格小于 $1$ 即可唯一判路。误差等于 $1$ 时，两路可报告同一中点。这里的地址位来自已知门地址；实际素数窗读数能否按同一标定恢复这些位，仍须检验。 [三次位的奇校验与二次双位的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/route-address-bits.md)

   一位标签抄错后，能否判路还取决于地址怎样取样。保留两根轴和一张已知的单比特标签表，等概率选择外弧或 S 弧，观察者只收到一个末态报告。若该表到最近能完整判路的表相差 $h\le8$ 个地址，均匀抽取隐藏地址时，最小误判率恰为 $h/64$。在 $h=9$ 已有两张表 A、B，均有 $120$ 个有序跨路地址对同读，最小误判率却分别为 $16/128$ 与 $18/128$。保持标架和表，改按重数等权抽正零点，用六个 $\cos(\gamma\log p)$ 的符号选门。对第 $1$ 至 $2048$ 枚，两表的最小误判率变为 $536/4096$ 与 $452/4096$，次序反转。[标签表、两个零点窗及区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/route-address-bits.md) 在每次试验中以概率 $t$ 从这一零点窗取门，其余时候均匀取门，两表在 $t=16/39$ 打平；超过这个比例，表 B 的误判率较低。[两种取样混合时的精确误判率](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/route-address-bits.md)

   单靠转一下观察标架，能让两路给出同一份报告分布吗？固定外弧的标架，对 S 弧的所有末态作同一个三维转动，保持轴的顺序和标签值。在 64 门等权时，只记双轴就已同分布；保留 A 或 B 的地址标签后，即便选取最有利的转动，两路报告分布的总变差仍为 $7/32$。一对有序坐标轴一旦重合，它们的叉积也随之重合，所以只需逐个考察立方体的 24 个保向转动。从第一段零点取门时，即便只记双轴，最小总变差也为 $3/256$。等钟末态是否同读，因而要连同取门律和实际保留的记录一起判断。[标架转动、有限零点窗与有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/route-address-bits.md)

   同一对卦门会把陀螺的两根有向轴一起转动。回到 §38.18.1 的等钟算例，门架与实验室轴对齐，初末切向取 $+\mathbf j$。同长的两路在归一化弧长 $u=s/L$ 处共用 $\Gamma(u)=1+e^{-\lambda u}/100$，所以返回事件与随行钟读数相同。正交双圈先绕 $+\mathbf k$、再绕 $+\mathbf i$。平面闭路的旋子则绕垂直于初切向的法向转动，其 $\mathbf j$ 分量恒为零。在给定正标尺下，允许自交且不设总曲率上限时，可以保持两半程的切向逐点相反，并调节转角，使该截面上的每个姿态都能达到。上面的同律判据因而有了几何解释。$V$ 的左右作用可把四个坐标中的任一个移到 $\mathbf j$ 位置，两路在相同正门深下能有相同的完整双轴读数律，恰好要求双圈旋子有一个零分量。

   在首个正零点高度 $\gamma_1$ 取 $\lambda=1/(4\gamma_1^2)$。记两圈的输运半角为 $a=(\pi/100)(1-e^{-\lambda/2})/(\lambda/2)$、$b=e^{-\lambda/2}a$。双圈旋子在 $\mathbf j$ 上的绝对分量为 $y=\sin a\sin b$。用两姿态之间的最短旋转角衡量误差。擦去门标签后，各相对门只能把平面截面的法向移到 $T$ 的十二个射影四元数方向。逐一比较，内积的最小绝对值仍为 $y$，所以任意读数对相距至少 $2\arcsin y$。去掉双圈旋子的 $\mathbf j$ 分量再归一化，所得平面姿态在用同一门序列配对时逐对取等。因而，在所有允许的平面闭路和保留各自概率的配对中，最小平均角距 $W_1$ 和最小最坏角距 $W_\infty$ 都是 $0.0019708051334$ 弧度（四舍五入）。每路允许的有界角扰动达到这段距离的一半时，两路可以报告每对姿态的测地中点。 [推导与区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/two-circles-and-planar-loops.md)

   把两座仪器的门坐标系对齐，还能问一个实验问题。若两座偶尔碰巧使用同一道门，只记下两座姿态是否相同，会漏掉多少路径信息？以 $I$ 表示恒等姿态，$K$ 表示绕第三轴的半转。在理想半转制备中，直路给两座仪器的输入为 $(I,I)$，折路为 $(I,K)$。每次实验以 $1/10$ 的概率给两座同一道均匀抽取的双侧门，其余情形让两座各自独立抽门。连续做 100 次独立实验，两路先验各占一半。只记“相同／不同”，最佳平均误判率约为 $6.77\%$。保留第三种读数，把不同姿态对按“折路共用门时能否出现”分为两类，最佳平均误判率就降到约 $3.48\%$。原因可由相对姿态直接看出：共用门的左右乘子若为 $L,R$，直路的两个输出相同，折路的两个输出 $X,Y$ 满足 $X^{-1}Y=RKR^{-1}$。这使一部分“不同”读数携带了额外证据。[有限旋转表与误判率的整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/addresses-and-fixed-readings.md)

   如果把三个实验的末态分布交给下一位观察者，他能直接作《OMEGA MATH》的三元比较 $[p,q,r]=pq^{-1}r$ 吗？在包含 $V$ 的旋转子群中，中间输入 $1$ 和 $v\in V$ 同读。取外侧输入 $p$ 与 $p^{-1}$，三元比较分别给出 $1$ 和 $pv^{-1}p^{-1}$。两者仍同读恰要求后者落在 $V$。因此整个子群上的双陪集读数能承载三元比较，当且仅当每个旋转都把三个坐标半转互相置换。此时 $V$ 正规，三元比较直接在群商中计算。最大的这类子群是保向带符号坐标置换群，其商只记录三根轴的置换。对[八分球面上的两条路径](ch34-s02-octant-and-rotor-curvature.md)，方向旗正好读出这个置换的奇偶性。

   取旋子 $p=(3+4k)/5$，令 $v$ 为绕第一轴的半转。共轭后的半转轴为 $(-7,24,0)/25$，故两次三元结果在完整双轴实验中可以区分。精确的有理旋转还有一种相容的较粗读数。把旋转矩阵的一根单位列写成最小公共分母形式 $(a,b,c)/m$。若 $m$ 为偶数，等式 $a^2+b^2+c^2=m^2$ 在模 $4$ 下迫使三个分子都为偶数。于是分母必为奇数。模 $2$ 后，每列或者是一个基向量，或者是 $(1,1,1)$。后者与其余单位列的内积为 $1$，违反正交。矩阵便约化为三轴置换，约化保留乘积，也把 $V$ 中的半转约为恒等。这六种读数因此能在精确有理旋转上承载同一个三元公式。若事先把矩阵的最小公共分母限制在 $D$ 以内，不同矩阵之间的 Frobenius 距离至少为 $\sqrt{2}/D$。这一界来自两个正交矩阵的距离平方 $2(3-\operatorname{tr}(R^{\mathsf T}S))$ 及迹的有理分母。界内的解码精度依赖这个算术约束。[三元比较、分母误差与有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/erased-gate-labels.md)

   **手工推导。** 若对每个输入都把全部 $64$ 个门的输出两两比较，哪些读出在一次和两次施门下给出同一等价关系？固定一侧卦名，另一侧的门间比值遍历除 $-1$ 外的 $23$ 枚 Hurwitz 单位，而 $i^2=-1$。因此，一步全比较通过恰要求读出在 $G=(2T\times2T)/\langle(-1,-1)\rangle$ 下不变，其中 $2T$ 是二元四面体群。每个 $G$ 轨道只留下一个共同读数。两步全比较中先固定第一道门。让原输入遍历单位球时，第一道门的输出也遍历单位球，所以第二道门恢复一步的全部比较。反向由读出的 $G$ 不变性成立。次数为 $6$ 的球面谐波已给出非常值的不变读出。

   在实单位球上取同一 Haar 初态，并独立抽取两个均匀的 $m$ 步门词。设 $E_m$ 为两路读出差的均方根，$\Pi_G$ 为群平均。单侧八枚 Hurwitz 单位均匀平均，在偶宇称上有特征值 $1,0,-1/2$，在奇宇称上有特征值 $1/2,-1/4$。左右独立，所以双侧平均在不变子空间的正交补上的范数为 $1/2$。由读出差的方差恒等式得

   $$
   \|F-\Pi_G F\|_2\le \frac{E_m}{\sqrt{2(1-4^{-m})}},\qquad m\ge1.
   $$

   次数为 $8$ 的球面谐波可在一侧取平凡字符，另一侧取商群 $2T/Q_8$ 的非平凡字符。取实部给出等号见证。 [完整比较、卷积谱与整数四元数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/erased-gate-labels.md)

### 原生双侧门怎样标定截面曲率的误差矩？ {#sec-ch38-18-native-curvature-moments}

`ARGUED` 在极小圆弧体的三维正则边界选一个固定顶点，把它的已配准单位切标架识别为纯四元数空间。令 $e_1$ 为子午方向。若截面单位法向为 $n$，则截面曲率为 $K(n)=K_m+(K_t-K_m)(e_1\cdot n)^2$，其中 $K_m=2+1/f$、$K_t=(2+1/f)^2/2$，$f$ 为此处的角向半径。这个分解来自曲率算子在两个子午截面与纯角向截面上的特征值。对径向读数 $T(\ell)=\alpha\ell^2+\beta\ell^4+o(\ell^4)$，两条长度分别为 $a,b$ 的正交测地腿按固定正比例缩短时，折行读数减去直达读数为 $a^2b^2[\alpha K(n)/3-2\beta+o(1)]$。若在 $S^2$ 均匀抽取法向，$\xi=(e_1\cdot n)^2$ 的一、二阶矩分别为 $1/3,1/5$。

原生双侧门给出一项有限标定。取乘法恒等旋量 $q_0=1$ 作种子，每步独立均匀地选一个 64 卦门。末态旋量的共轭作用用来旋转这个顶点的预先配准切标架。记射影四面体群及其对角半转子子群的均匀测度为 $t,v$。单侧卦的分布为 $(3t-v)/2$，逆元保持其分布。两边各取 $d\ge1$ 步后独立卷积，末态射影律为 $t+4^{-d}(v-t)$。对给定初始法向 $n$，半转子子群保留第一坐标的平方，另两个陪集分别把第二、第三坐标平方送入第一轴。因此 $\xi$ 取三个坐标平方的权重依次为

$$
w_0=\frac{1+2\cdot4^{-d}}3,\qquad w_1=w_2=\frac{1-4^{-d}}3 .
$$

对任一有限正步数，若只用一个初始法向，匹配 Haar 的一阶矩要求 $n_1^2=1/3$。余下两个平方坐标之和为 $2/3$，故 $\mathbb E\xi^2\le (2-w_0)/9$，在其中一个平方坐标为零时取等。相较 Haar 的 $1/5$，二阶矩最少缺少 $(5w_0-1)/45$。这也给出在保持均值标定时四阶钟误差系数的方差差。

用两个初始法向可以同时匹配。令 $r=\sqrt{2/5}$，两个法向的平方坐标向量取 $(1-r)(1,1,1)/3+r e_1$ 与 $(1-r)(1,1,1)/3+r e_2$，选择概率分别为 $1/3,2/3$。归入第一轴的较大平方坐标权重恰为 $(w_0+2w_1)/3=1/3$，其余权重为 $2/3$。故 $\mathbb E\xi=1/3$、$\mathbb E\xi^2=(1+2r^2)/9=1/5$，任一正步数都适用。如果探针只接收有理法向方向和有理抽样权，可用 $[e_1],[e_2],[(1,1,1)]$，概率分别为 $2/15,4/15,3/5$。前两方向使 $\xi$ 在 $0,1$ 间取值，按条件概率 $1/3,2/3$ 混合时其均值为 $1/3$。第三方向恒给 $1/3$。按上述总权混合时得到同一组一、二阶矩。

::: {.viz src="taiji-clifford-hopf-hexagram-fractran-sandbox" preset="eight-trigrams-and-sixty-four-bilateral-rotors" height="520"}
**伏羲八卦体对角旋量 $\mathcal{O}_8$ 与 $8 \times 8 = 64$ 卦双侧有理旋转变爻分层实验卡（`eight-trigrams-and-sixty-four-bilateral-rotors`）。** 紫色三维球极舞台点亮 `Hurwitz.Core` 的 12 枚晶核（8 枚青色体对角八卦旋量 $\mathcal{O}_8$ 全部锁在 $\kappa_+ = \kappa_- = 1/2$ 环面与 $\kappa = 1/4$ 鱼眼层上，配 4 枚品红色坐标轴单位），下方条带同步展开可点选的 $8 \times 8 = 64$ 双侧算子卦格 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) = u_{\boldsymbol{\alpha}} q \overline{u_{\boldsymbol{\beta}}}$；拨动琥珀色外卦 $\boldsymbol{\beta}$ 手柄或按变爻汉明距离 $d_H \in \{0, 1, 2, 3\}$ 筛选按钮点选任一重卦，实时核验 `8 + 24 + 24 + 8 = 64` 四壳层与系综均值 $\langle\kappa\rangle_{64} = 16/64 = 1/4$（蓝色 `LEAN ✓ · 无公理` 锚定 [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)，绿色 `LEAN ✓` 锚定 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit) 与 [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation)）。
:::

---

### 同时匹配任意两截面的四阶矩 {#sec-ch38-18-native-joint-curvature-moments}

`ARGUED` 径向钟的四阶误差系数依赖于法向在子午轴上的投影平方。若两截面共用同一个随机旋子，联合误差还取决于混合矩。对均匀的 $x\in S^2$ 和任意单位法向 $n,m$，有

$$
\mathbb E[(x\cdot n)^2(x\cdot m)^2]=\frac{1+2(n\cdot m)^2}{15}.
$$

给原生门重权即可得到一项统一标定。从单位旋量出发，每个 $V$ 射影末态有八个门原像，$T\setminus V$ 的每个末态有四个。前一类每门取权 $1/96$，后一类每门取权 $1/48$，末态恰在 $T$ 上均匀。选定探针标架，使子午方向在该标架中沿 $(0,1,\varphi)$，其中 $\varphi=(1+\sqrt5)/2$。共轭轨道给出三个循环位置，每个位置的两个非零坐标独立变号。其非零坐标平方 $r,1-r$ 满足 $r(1-r)=1/5$。任一坐标的方矩为 $1/3$，四次矩为 $[r^2+(1-r)^2]/3=1/5$，两个不同坐标的平方乘积矩为 $1/15$。其余四次单项式由符号对称而消去。因而此标定对任何预定的两截面同时给出上述联合矩。

这项设计用到六条射影方向，并达到正权设计的下界。设 $P_x=xx^{\mathsf T}$，在六维实对称矩阵空间上，均匀球面的四阶矩算子为 $\mathcal M(A)=(2A+\operatorname{tr}(A)I)/15$，其秩为六。每条方向的贡献是一个秩一算子。若恰有六条、权重为 $w_i$，则 $\sqrt{w_i}\mathcal M^{-1/2}P_{x_i}$ 的外积和为恒等，故这些向量构成正交归一基。代入 $\mathcal M^{-1}(A)=(15A-3\operatorname{tr}(A)I)/2$，得到 $w_i=1/6$ 及任意不同两线的余弦平方 $1/5$。

若每条线须有非零有理代表，六条无法做到。取其中三条的有理向量 $v_1,v_2,v_3$。对每个不同点对都有 $5(v_i\cdot v_j)^2=\|v_i\|^2\|v_j\|^2$。把三个等式相乘，便要求 $5^3$ 为有理平方。七条则可实现。三根坐标轴各取权 $2/15$，四根体对角线各取权 $3/20$。轴项和体对角线项给出四次矩 $2/15+(3/5)/9=1/5$，平方乘积矩为 $(3/5)/9=1/15$，符号平衡使其余项为零。

### 三个截面的联合六阶矩需要多少方向？ {#sec-ch38-18-native-joint-sixth-moments}

三个截面共用旋子时，均匀单位方向 $x$ 的联合矩为
　
$$
\mathbb E[(x\cdot n)^2(x\cdot m)^2(x\cdot p)^2]
=\frac{1+2(a^2+b^2+c^2)+8abc}{105},
\qquad
(a,b,c)=(n\cdot m,m\cdot p,p\cdot n).
$$
　
这里 $n,m,p$ 均为单位法向。把标准三维高斯向量分解为独立的长度和方向，再除以长度的六阶矩 $105$，配对可直接给出式子。

匹配所有六次齐次矩的正权设计至少需要十一条射影线。三次齐次多项式限制到 $S^2$ 后分解为一次与三次球谐，维数为 $3+7=10$。六阶精确性使有限加权评价成为等距映射，故至少需十条线。若恰十条，则评价矩阵为方阵且正交。由重生核 $3P_1(z)+7P_3(z)=5z(7z^2-3)/2$，各线权重为 $1/10$，不同线的平方余弦只能为 $0$ 或 $3/7$。对任一设计线，用二阶矩检验沿该线的平方投影，得到 $(1+3k/7)/10=1/3$，这要求非正交邻线数 $k=49/9$，矛盾。

十一条线可以实现。取北极及两组五点环，两环方位相差 $\pi/5$，平方高度为
　
$$
u=\frac{35-3\sqrt{105}}{140},\qquad
v=\frac{35+3\sqrt{105}}{140}.
$$
　
两环总权取 $49/108-\sqrt{105}/324$ 和 $49/108+\sqrt{105}/324$，同环内均分，极点权为 $5/54$。写 $z$ 为轴向坐标、$w=X+iY$。五重旋转平均只保留 $w^j\bar w^k z^\ell$ 中 $j-k=0,\pm5$ 的六次项。轴对称项变成 $z^2$ 的至多三次多项式，三个节点的权重精确匹配矩 $1/(2m+1)$，$0\le m\le3$。其余只剩 $zw^5,z\bar w^5$，两个错位环给出的振幅 $W_u\sqrt u(1-u)^{5/2}$ 和 $W_v\sqrt v(1-v)^{5/2}$ 相等，符号相反，故全部消去。

若要求方向有有理代表，上面的十一条线怎样转动都不行，因为有理向量之间的平方余弦是有理数，而极点与环的平方余弦 $u$ 是无理数。改取三个坐标轴、六条面对角线和四条体对角线，分别按每线 $2/21,8/105,9/140$ 抽样。符号和置换对称将六次矩化为 $X^6,X^4Y^2,X^2Y^2Z^2$，代入得到 $1/7,1/35,1/105$。这是一个十三线的有理实现。

若还要求支持集在原生四面体群 $T$ 下不变，十三条恰好最少。可用的射影轨道是唯一三轴、唯一四条体对角线、恰一个零坐标时的六线轨道，以及一般十二线轨道。均匀平均权重保持支持集和 Haar 目标矩。通用下界排除少于十一条，而十一条无法由这些轨道组成。十二条只能来自两个六线轨道或一个十二线轨道。前者的 $X^2Y^2Z^2$ 恒为零。后者若三个平方坐标是 $a,b,c$，两种六次矩 $X^4Y^2$ 与 $X^2Y^4$ 相等，迫使 $(a-b)(b-c)(c-a)=0$。令其中两个相等并取为 $s$，四阶矩给出 $s=(5-\sqrt{10})/15$，但 $s^2(1-2s)\ne1/105$。上述十三线有理设计本身在 $T$ 下不变，因此达到这个受限下界。

这个对 $T$ 的下界没有用到方向的有理性，对实方向同样成立。若只要求支持集在三个坐标各自变号下不变，有理方向仍至少需要十三条（证明见[附录 G.11](appendix-g.md#sec-appendix-g-rational-six-designs)，手工推导），实方向则只需十一条，例如 Reznick 六次恒等式中的三个坐标轴与 $(\sqrt3,0,\pm2)$、$(0,\sqrt3,\pm2)$、$(\sqrt3,\pm\sqrt3,\pm1)$（文献结果，未在本书形式化；[Reznick 1992](https://doi.org/10.1090/memo/0463)，恒等式转引自 [Cheng 与 Yu 2026，第 4.1 节](https://arxiv.org/abs/2609.40210)）。这种对称的十一线实设计在转动之外恰有两个，都不能靠转动把方向全部变成有理的。有一圈可以明确写出的十一线设计经过这两个，圈上每一个也都如此（[@rem-ch38-sign-symmetric-eleven-line-designs]，手工推导）。任意给定的十一条方向能否承载正权设计，附录 G.11 给出充要条件（手工推导）。把这种对称换成关于任意三条两两正交的轴的反射对称，或换成有理的四阶转动对称，十一条和十二条有理方向仍然都不够（证明见[附录 G.11](appendix-g.md#sec-appendix-g-rational-six-designs)，`手工推导`）。完全不要求对称时，十一条有理方向也不够（证明见[附录 G.11](appendix-g.md#sec-appendix-g-rational-six-designs)，计算机辅助的证明），所以最少条数是十二或十三，究竟是哪一个，本书尚未判定。十二条有理方向若能承载这样的设计，除恒等外至多只有一个转动保持它们，而且是半周转动（证明见同一附录，`手工推导`）。

### 登记门的直角续接在一般制备下受阻 {#sec-ch38-18-native-generic-right-continuation}

在带符号的圆球面 $S^3$ 上工作。给定端点 $y$，将前一个途经点写成 $Ly$，其中 $L\in\mathrm{SO}(4)$。端点作用 $G$ 给出目标 $Gy$。若 $0<h(y)=y^\top Gy<1$，续接最短弧为正锐角。要求 $|y^\top L^\top y|<1$，使入射切向有定义。转角为直角当且仅当两条非零投影切向正交，即

$$
y^\top L^\top G y=(y^\top L^\top y)(y^\top Gy).
$$

记 $N=y^\top y$、$C=y^\top L^\top y$、$H=y^\top Gy$、$D=y^\top L^\top Gy$。若等式在单位球面的一个相对开片上成立，则齐次恒等式 $ND=CH$ 在整个 $\mathbb R^4$ 上成立。该开片的锥包含开集，而剩余量多项式在其中为零。二次型 $N$ 在实数域上不可约，因为实线性因子会使它在一个超平面上为零。由唯一分解得 $N\mid C$ 或 $N\mid H$。因此 $\operatorname{Sym}L$ 与 $\operatorname{Sym}G$ 至少有一个为标量矩阵，其中 $\operatorname{Sym}A=(A+A^\top)/2$。若 $G=hI+K$ 且 $K^\top=-K$，全域成立的条件化为 $L^\top K=KL$。对于 $-\kappa\log h$ 时钟，其中 $\kappa>0$，假定前缀各段重叠均为正。若其乘积等于起点与 $y$ 的重叠，则在端点坐标中用起点替换 $Ly$，同一多项式即可检验续接 $Gy$ 后的时钟闭合。

对双侧旋子 $q\mapsto a q\bar b$，写 $a=a_0+u$ 与 $b=b_0+v$，其中 $u,v$ 为虚部。记 $\mathcal L_u$、$\mathcal R_v$ 为左、右乘法。其对称部为 $a_0b_0I-\mathcal L_u\mathcal R_v$。两个反对称算子相互交换，故乘积对称。若两个虚部均非零，该乘积可逆且迹为零，因为用与 $u$ 垂直的单位虚四元数作左乘共轭会将乘积变号。因此对称部为标量矩阵当且仅当至少一个旋子因子为实数。

若末段由 64 个登记作用之一给出，则 $L$ 是该作用的逆。$L$ 的两个因子的标量部均为 $1/2$，虚部均非零。因此要使等式全域成立，$\operatorname{Sym}G$ 必为标量矩阵。$G=\pm I$ 时没有正锐角弧。其余对称部为标量的双侧 $G$ 具有非零的 $K$，它是纯左或纯右虚四元数乘法的倍数。若 $K$ 为左乘，$L^\top K=KL$ 迫使 $L$ 的右因子 $b$ 满足 $b^{-1}=\pm b$。双侧作用的因子只有同时变号这一重合，因为可先代入 $q=1$，再分别代入 $i,j,k$。八卦旋子两个等式均不满足。若 $K$ 为右乘，同理检查 $L$ 的左因子。

故对每个登记末段，每个非中心复合作用对应的直角四次多项式都非零。登记因子属于 Hurwitz 单位，因而复合作用集合有限。避开这些四次型在 $S^3$ 上的有限个零集后，任何复合目标都没有正锐角的直角续接。其补集开、稠密且具有全体球面测度。对 64 种末段同时取有限并集仍成立。这个量词遍历未受约束的带符号端点。若制备预先由精确的转角与时钟方程选定，则需在约束集本身另行检验。精确矩阵复算统计全部 288 个带符号作用并核对标量对称部的情形，见 `experiments/quantum-geometry/replay/native-generic-right-continuation.py`。 下面取三个两两正交的端点。此时重叠为零，对数时钟无定义，仍可直接比较指针的切向输运。

### 38.18.3.5 两条正交路线到达同一旋量时，切向指针会怎样转动？ {#sec-ch38-18-strict-native-reunion}

取三位符号 $a=(-,-,-)$、$b=(-,+,+)$，令 $u_a=(1-i-j-k)/2$、$u_b=(1-i+j+k)/2$，记双侧门为 $G_{ab}(q)=u_aq\bar u_b$。从单位四元数 $k$ 出发，单门 $G_{aa}$ 送到 $j$；先用 $G_{ab}$ 再用 $G_{ba}$ 则得到 $k\to1\to j$。用哈密尔顿乘法逐项相乘即可验证，三个顶点两两正交。把各段补成单位球面上的最短大圆弧，直达弧长为 $\pi/2$，折线总长为 $\pi$。若让两条路线同时抵达，折线所需的平均弧速是直达的两倍。

在任意三位地址 $a,b,c$ 上，设 $q_1=G_{ab}(q_0)$，$q_2=G_{bc}(q_1)=G_{ac}(q_0)$，并要求三个单位旋量两两正交。称这样的选择为一次严格正交的端点重合。沿折线搬运一个切向指针，然后用直达的逆搬运把它拉回起点。按球面短弧作列维–奇维塔平行移动所得的旋转记为 $L$，按各原生门自身的微分搬运所得的旋转记为 $G$。两者都作用在同一个三维切空间 $T_{q_0}S^3$。

::: {.proposition #prop-ch38-native-reunion-frames title="严格正交重合处的两个切向标架" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/StrictReunion/FrameGeometry.strict_reunion_frames"}
每次严格正交的端点重合处，$L$ 和 $G$ 分别转过 $90^\circ$ 和 $120^\circ$，两根单位旋转轴的内积平方为 $1/3$。相对旋转 $L^{-1}G$ 转过 $180^\circ$，而 $L,G$ 生成立方体的 24 元保向旋转群。对任何单位切向量 $v$，都有 $\|Lv-v\|^2+\|Gv-v\|^2\ge1$，且可以取等。
:::

::: {.proof #pf-ch38-native-reunion-frames}
把重合条件化为中间旋子的交换关系，再以两条短弧的切向量选取正交标架。沿短弧的平行移动给出四分之一转，门传送给出带符号的轴循环。两个矩阵确定旋转轴及其生成群。对单位切向量，两个平方弦距之和减去一可写成两个平方项的和，第一项带正系数。取一个使两项都为零的单位切向量，即可取等。

完整证明由 Lean 内核检查。

:::

命题把几个数并排列出：$90^\circ$、$120^\circ$、$1/3$、$180^\circ$、$24$ 与下界 $1$。八枚卦旋子的实部都是 $1/2$，所以共轭作用都转 $120^\circ$。换成任意三枚单位四元数，哪些数还留得住？

::: {.remark #rem-ch38-orthogonal-reunion-real-parts title="任意三枚单位四元数的严格正交重合（手工推导）"}
**手工推导。** 设 $u_a,u_b,u_c$ 为任意单位四元数，实部依次为 $\alpha,\beta,\gamma$，$G_{xy}(q)=u_xq\bar u_y$。严格正交的端点重合与 $L,G$ 的定义照旧。

1. 有起点 $q_0$ 给出这样的重合，当且仅当 $u_a\perp u_b$、$u_b\perp u_c$ 且 $\alpha^2+\beta^2+\gamma^2\le1$。以下设重合成立且 $|\beta|<1$。
2. $L$ 总是转过 $90^\circ$。$G$ 转过 $2\arccos\beta$，两根单位旋转轴的内积平方为 $\gamma^2/(1-\beta^2)$。$L^{-1}G$ 是半转，当且仅当 $\beta=\gamma$。
3. $\|Lv-v\|^2+\|Gv-v\|^2$ 在单位切向量 $v$ 上的最小值是 $3-2\beta^2-\sqrt{(1-2\beta^2)^2+8\gamma^2}$。
4. $\beta^2+\gamma^2=1$ 时 $L,G$ 同轴。$\beta=\gamma=0$ 时它们生成八阶二面体群。$(\beta^2,\gamma^2)$ 为 $(\frac14,\frac14)$、$(\frac12,0)$ 或 $(0,\frac12)$ 时，它们生成立方体的 24 元保向旋转群。其余情形生成的群都在全体三维转动中稠密。
5. 若 $\alpha=\beta=\gamma=c$，则 $c^2\le\frac13$，第 3 款的平方和作为二次型有特征值 $2-4c^2,\,4,\,6-4c^2$。此时 $L,G$ 生成有限群，当且仅当 $c\in\{0,\frac12,-\frac12\}$。
:::

命题与一般情形可以一起推出。记 $m=u_aq_0$。消去共同的右因子 $\bar u_c$ 后，端点重合等价于 $m$ 与 $u_b$ 交换。于是 $q_0=\bar u_a m$、$q_1=\bar u_b m=m\bar u_b$、$q_2=m\bar u_c$。折线两段的正交只约束门，即 $u_a\perp u_b$ 与 $u_b\perp u_c$。这两条成立时，与 $u_b$ 交换的单位四元数 $m$ 中有一个使 $q_0\perp q_2$，当且仅当第 1 款的不等式成立。对八卦，两段的正交条件要求 $a,b$ 和 $b,c$ 的汉明距离各为二，留下 $8\cdot3\cdot3=72$ 个地址三元组。绕 $b$ 的体对角线转动时，$a,c$ 的横向投影夹角记为 $\phi$，直达内积为 $(1+2\cos\phi)/3$。两投影来自三个相隔 $120^\circ$ 的方向，所以令内积为零，每组三元组有两个射影解，均为赫尔维茨单位旋量的射线。取相反的输入符号给出相同的切向结论。

以 $q_1,q_2$ 及与两者正交的单位切向量 $h$ 为标架。沿三条短弧作平行移动，得到 $Lq_1=q_2$、$Lq_2=-q_1$、$Lh=h$，这里只用到三点两两正交。对门微分作同样的往返比较，得到 $G(v)=\bar u_a u_b u_a v\bar u_b$；写成 $v=q_0x$，它在纯虚四元数 $x$ 上就是 $u_b$ 的共轭作用。因此 $G$ 绕 $g=q_0\operatorname{Im}(u_b)/|\operatorname{Im}(u_b)|$ 转过 $2\arccos\beta$。置 $B=\bar q_0q_1$、$D=\bar q_0q_2$。二者是正交的纯虚单位，取 $(B,D,BD)$ 为右手本体标架并取 $h=q_0BD$。此时 $Bu_b=Du_c=\bar m u_a m$，它的实部是 $\alpha$，沿 $B,D$ 的系数是 $u_b,u_c$ 的实部 $\beta,\gamma$。记它沿 $BD$ 的系数为 $r$，左乘 $-B$ 得 $u_b=\beta-\alpha B+rD-\gamma BD$，其中 $r^2=1-\alpha^2-\beta^2-\gamma^2$。因此 $g$ 沿有向轴 $h$ 的分量为 $-\gamma/\sqrt{1-\beta^2}$，$L^{-1}G$ 的旋量提升实部为 $(\beta-\gamma)/\sqrt2$，它为零时相对旋转才是半转。八卦处 $\alpha=\beta=\gamma=1/2$、$r=\pm1/2$，$g$ 的三个轴分量平方都是 $1/3$。$L$ 交换两条坐标轴，$G$ 沿体对角线循环三条坐标轴；$L^2$ 及其共轭给出行列式为一的四种对角符号矩阵，故群的阶为 $6\cdot4$。

两个平方弦距之和的矩阵为 $(6-4\beta^2)I-2hh^\top-4(1-\beta^2)gg^\top$。半正定矩阵 $2hh^\top+4(1-\beta^2)gg^\top$ 有特征值 $0,\lambda_1,\lambda_2$，其中 $\lambda_1+\lambda_2=6-4\beta^2$，$\lambda_1\lambda_2=8(1-\beta^2-\gamma^2)$。因此平方弦距和的三个特征值为 $\lambda_1,\lambda_2,\lambda_1+\lambda_2$，前两个中较小的就是第 3 款的最小值。八卦处和为五、积为四，便得 $1,4,5$。沿最小特征向量观测即取等，沿任一旋转轴观测则只会漏掉对应的那一次转动。

群为何几乎总是稠密？$G$ 保持 $L$ 的轴，就是第 4 款的前两种情形，以下除外。若群有限，取其中夹角最小的两根四分之一转轴，让它们各绕对方朝同一侧转 $90^\circ$。两个像也是四分之一转轴。原来的两轴若不垂直，两个像就不重合而且彼此更近，与取法矛盾。所以这些轴两两垂直，群只能是立方体的旋转群，逐一检查其中的 24 个转动便得第 4 款的三组数。若群无限，它的闭包含有绕某根轴的全部转动，$L$ 或 $G$ 把这根轴搬到另一根，绕这两根轴的转动合起来生成一切转动。

手算一例。取 $u_a=(1+i+j)/\sqrt3$、$u_b=(1-i-k)/\sqrt3$、$u_c=(1-j+k)/\sqrt3$，从 $q_0=\bar u_a$ 出发，得 $q_1=\bar u_b$、$q_2=\bar u_c$，三点两两正交。$L^{-1}G$ 仍是半转，$G$ 却转过 $\arccos(-1/3)\approx109.47^\circ$，平方和的最小值降到 $2/3$，按第 4 款，生成的群稠密。

所以直角来自三点正交，半转来自 $\beta=\gamma$。在三个实部都等于 $c$ 的重合里，$1/3$、$24$ 与下界 $1$ 都恰在 $c=\pm1/2$ 时出现，也就是八卦的 $120^\circ$ 或反向的同一转角。实部相等且非零时，有限性便定下转角，但不定方向：把 $u_a$ 单独绕 $u_b$ 的轴转任意角，重合仍存在，群的阶仍是 24。稠密不给出速度：要把 $L,G$ 乘上多少次才能逼近一个给定的转动，这里没有回答。两个有限阶转动的轴夹角是 $\pi$ 的有理倍数时，生成的群已由 C. Radin 与 L. Sadun 定出（*On 2-generator subgroups of $SO(3)$*, *Trans. Amer. Math. Soc.* **351**, 4469–4480, 1999, [doi:10.1090/S0002-9947-99-02397-1](https://doi.org/10.1090/S0002-9947-99-02397-1)，文献结果）。八卦处 $L,G$ 的两轴不在此列：夹角的二倍角余弦是 $-1/3$，而 $\pi$ 的有理倍数若有有理余弦，余弦只能是 $0,\pm\frac12,\pm1$。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/orthogonal-reunion-holonomy.md)

## 38.18.4 64 卦有理旋子状态转移与 $\Omega\text{-FRACTRAN}$ 极简双层门编码 {#sec-ch38-18-4}

在严格重合处，两串门作用于旋量后给出同一终点，对切空间的作用却可以不同。要复现给定次序的作用，每道门该怎样编码？ 下文的编码在标量阿贝尔寄存器层与三维非阿贝尔旋子层在各自写明的编码与指令约定下，同时达到信息论与群论的严格极小下界（`手工推导` / `NUM`，双层架构标 `MODEL`）：

1. **第一层（阿贝尔标量素数寄存器层——六素数阶乘视界 $M_6 = 30{,}030$ 与 `6` 组动爻翻转门）**：依据 [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)，将内卦三爻 $(\alpha_1, \alpha_2, \alpha_3)$ 分配给前三颗素数 $\{2, 3, 5\}$（内素数阶乘 $M_3 = 30$），外卦三爻 $(\beta_1, \beta_2, \beta_3)$ 分配给紧随其后的三颗素数 $\{7, 11, 13\}$（外乘积 $7 \cdot 11 \cdot 13 = 1{,}001$），二者相乘恰为 [§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md) 的**六阶素数阶乘视界 $M_6 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 = \mathbf{30{,}030}$**！令二元指数位 $a_k = \frac{1+\alpha_k}{2},\, b_k = \frac{1+\beta_k}{2} \in \{0, 1\}$，全体 $64$ 卦与 $30{,}030$ 的 $2^6 = 64$ 个无平方因子正约数建立零碰撞典范双射：

   $$
   N(\boldsymbol{\alpha}, \boldsymbol{\beta}) \;=\; 2^{a_1} 3^{a_2} 5^{a_3} \cdot 7^{b_1} 11^{b_2} 13^{b_3} \;\mid\; 30{,}030, \qquad N(-\boldsymbol{\alpha}, -\boldsymbol{\beta}) \;=\; \frac{30{,}030}{N(\boldsymbol{\alpha}, \boldsymbol{\beta})},
   $$

   其中**坤卦 `☷☷`** $= 1$（零槽位乘法恒等元）、**乾卦 `☰☰`** $= 30{,}030$、**地天泰** `(+++, ---)` $= 30$、**天地否** `(---, +++)` $= 1{,}001$、**水火既济** `(+-+, -+-)` $= 2 \cdot 5 \cdot 11 = 110$、**火水未济** `(-+-, +-+)` $= 3 \cdot 7 \cdot 13 = 273$，全爻反转“错卦”字面上就是对 $30{,}030$ 作精确整除求补！

   哪一项整数读数能预报右卦会把 $i$ 轴送到哪一条坐标轴？对地址 $N$ 取模 $71$ 的二次特征 $\chi_{71}(N)$。六颗寄存素数依次有符号 $+,+,+,-,-,-$。由地址的乘法规则，$\chi_{71}(N)=-\beta_1\beta_2\beta_3$。写右卦 $b=(1+\beta_1 i+\beta_2 j+\beta_3 k)/2$，直接共轭得到 $j\cdot(bi\bar b)=(\beta_1\beta_2+\beta_3)/2$。于是 $(1-\chi_{71}(N))/2$ 恰为这一分量的平方。它在右卦将 $i$ 送到 $\pm j$ 时取一，送到 $\pm k$ 时取零，两类各有 32 个门。单步得到的这个筛选位记为 $u$，执行 $L$ 条指令后的坐标轴循环移位为 $\sum(2u-1)\bmod 3$，其中正向循环指 $i\mapsto j\mapsto k\mapsto i$。

   方向的正负也能从地址读出。令 $x=\beta_1,\ y=\beta_2,\ z=\beta_3$。在六颗寄存素数上核对平方剩余可得 $\chi_{191}(N)=xy$、$\chi_{479}(N)=-z$。于是 $j\cdot(bi\bar b)=(\chi_{191}(N)-\chi_{479}(N))/2$。右卦把 $i$ 送到 $+j$ 恰当这两个特征依次为 $+1,-1$，64 个地址中有 16 个满足。若仪器每批只返回同一门分布的特征均值 $m_p=\mathbb E[\chi_p(N)]$，这两个均值仍有直接的时钟含义。沿 $i$ 测量无偏自旋，经右卦输运测后态，再沿 $j$ 测量，则两次结果同号的概率为 $1/2+(m_{191}-m_{479})/4$。两段正弧各按同一速率换算成时长，结果同号时，两段的有符号增量之和便达到总时长的一个端点。要读出朝 $+j$ 的门所占比例，还需轴向的均值 $m_{71}$，该比例为 $(1-m_{71}+m_{191}-m_{479})/4$，因为朝 $+j$ 的指示函数是 $(1+\chi_{191})(1-\chi_{479})/4$，而在 64 个地址上 $\chi_{191}\chi_{479}=\chi_{71}$。

   同一二次筛选因子也出现在 RH 证明的有限素数幂和中，那里还乘有 von Mangoldt 权 $\Lambda(n)$。有多个素因子的平方自由门地址满足 $\Lambda(N)=0$。若要保留 64 个标签并使用完整的算术权，可为每个地址选择同余于 $N\bmod71$ 的不同素数 $\ell_N$，以 $2\log\ell_N$ 归一化权重。这个编码所需的最小素数上限为 $1583$：余类 21 有地址 21 和 3003，需用其前两枚素数 163 和 1583；其余余类均能在这一上限内配齐。[冻结有限和、四元数推导及 64 个地址的素数配对](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/addresses-and-fixed-readings.md)

   在第 $k$ 爻素数 $p_k \in \{2,3,5,7,11,13\}$ 上，单步求值器 `Fractran.step`（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)）仅需二分数对合门 $\mathcal{G}_{p_k} = (\frac{1}{p_k}, \frac{p_k}{1})$ 即可翻转无平方因子态上的该爻；若要求多步自治运行 `Fractran.run` 自动停机而不陷入 $N \leftrightarrow p_k N$ 二拍振荡，只需引入单枚互素指令令牌素数 $q_{\mathrm{tok}} = 17$，构成守卫动爻门：

   $$
   \widehat{\mathcal{G}}_{p_k} \;:=\; \left(\frac{1}{17 p_k},\; \frac{p_k}{17}\right), \qquad 17 N \;\longmapsto\; N' \;\mid\; 30{,}030\quad (17 \nmid N'),
   $$

   从带令牌初态 $17 N$（$N \mid 30{,}030$）出发，阳爻（$p_k \mid N$）一步整除产出 $N/p_k$，阴爻（$p_k \nmid N$）跳过首条产出无平方因子态 $p_k N$，随后因 $17 \nmid N'$ 在第 `1` 拍末确定性停机并永久稳定（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）！因 $\dim_{\mathbb{F}_2}(\mathbb{Z}/2\mathbb{Z})^6 = 6$，少于 $6$ 个素数通道的无平方因子编码至多区分 $2^5 = 32 < 64$ 态，故**`6` 个素数通道是无平方因子编码的信息论严格极小值**。要在此寄存器上一拍独立翻转任意一爻，须把 $17N$ 乘以 $\frac{1}{17p_k}$ 或 $\frac{p_k}{17}$，这十二个比值两两不同，而一枚分数只给出一个比值，故**`12` 枚守卫分数对逐爻独立翻转严格极小**。若每拍前重发令牌 $17$，且只求此寄存器上任意两卦可以互达，`7` 枚已够且不能再少（`手工推导`）：$d$ 维仿射子空间至多含 $2^d$ 个 $0/1$ 向量，故 $64$ 个指数向量的仿射维数至少为六，步进向量须张成这六维，而往返一圈又给它们一个非平凡的非负线性关系，故至少 $6+1$ 枚；优先表 $\left(\frac{1}{510510},\frac{13}{39270},\frac{11}{3570},\frac{7}{510},\frac{5}{102},\frac{3}{34},\frac{2}{17}\right)$ 把素因子依次读作二进制位，每拍恰作模 $64$ 加一。十二枚分数的寄存器则至多 `6` 次动爻翻转（或经单条编译宏门 $\frac{N_2}{17 N_1}$ 一拍直达）遍历全部 $64$ 卦。

   已知一次霍普夫读数，还须读几位寄存器才能辨认是哪一道门？取有理射影代表元 $q=2+i$，令 $x=H_{\alpha,\beta}(q)$。双侧门保持范数，故 $\lVert x\rVert^2=5$，归一化霍普夫读数为 $xix^*/5$。把 $q$ 归一化为 $\exp(i\phi/2)$，得到 $(\cos\phi,\sin\phi)=(3/5,4/5)$。记 $A,B$ 为两个体对角旋子的共轭旋转，$n=Ai$、$w=AB^{-1}i$。读数的五倍为 $3w+4(n\times w)$。从绝对值为 $3$ 和 $4$ 的带符号坐标可分别读出 $w$ 和 $n\times w$，进而恢复 $n$。$64$ 个地址分成 $16$ 组，每组四个，至少还须问两个是非问题。以 $N=30$ 为例，同组地址恰为 $30,455,715,2310$。读取“$2\mid N$”与“$7\mid N$”便能将四者逐一分开。对全部地址逐一代入上式，在原有六个素数中，能与这次光学读数一起辨认全部 $64$ 门的固定素数对恰为 $(2,7),(7,11),(7,13),(11,13)$。[霍普夫解码的推导与穷举核对](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/addresses-and-fixed-readings.md)

   **手工推导。** 沿同一条固定轴，只量有符号的标量 $F(q)=\langle i,q i\bar q\rangle$。已知分界面上的输入 $q$，把同一道未知门 $H_{ab}$ 连续施加两次，每次保留 $F$。由于 $u_s^3=-1$，有 $H_{ab}^3=I$。两次读数取共轭旋转矩阵在 $j,k$ 上的两个互补条目，并各带一个符号。固定条目与符号后，四种左侧符号对各确定一种右侧符号对。对四个条目非零且绝对值各异的输入，一共得到 $16$ 种读数模式，每种对应 $4$ 个门名。第三次读出回到初值，后续读数按三拍周期重复。

   哪个输入最能抵抗逐项误差？在分界面上，$j,k$ 子块为单位列向量与单位行向量的外积。把每侧的绝对分量按大小排列，两侧大分量与小分量的比可记为 $p\ge r\ge1$。令 $D=[(1+p^2)(1+r^2)]^{-1/2}$。比较同一绝对值对的翻号、互补条目的交换与不同乘积分配，得到 $16$ 种模式的最小最大坐标差 $D\min(2,p-r,p(r-1))$。最优输入使三项相等，得到 $r=(\sqrt{17}-1)/2$、$p=r+2$。两项绝对误差都严格小于 $\sqrt{2/(57+9\sqrt{17})}\approx0.14578131$ 时，模式仍可唯一识别。达到这个误差时，两个最近模式的中点给出相同报告。 [双次读出、最优输入与独立复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gates-seen-along-one-axis.md)

   只保留首次读出时，八个有符号数值各对应八个门名。相邻数值的最小间隔为 $D\min(2,r-1,p-r)$，在 $p=3,r=2$ 达到最大，给出锐噪声半径 $1/(10\sqrt2)$。在各自的最优输入下，两次读出的半径约是一次的 $2.062$ 倍。若共用单次的最优输入，两次读出将每组门名减半，噪声半径与单次相同。 [单次最优精度及完整比较](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gates-seen-along-one-axis.md)

   两位素数读数无误且光学读数带三维欧氏加性误差时，可以优化输入旋子的角度。让 $(c,s)=(\cos\phi,\sin\phi)$ 变化，光学向量为 $cw+s(n\times w)$。对上述任一素数对，只比较两位读数都相同的门。逐一展开光学距离的平方，最小值恰为 $2\min(c^2,s^2,(|c|-|s|)^2)$。三个分支分别由只改变 $w$、只改变 $n\times w$，以及交换带符号坐标的门对达到。其余十一对素数测试各有一对门始终重合。

   最近读数解码可保证抵抗严格小于最小光学距离一半的误差。最近门对的中点恰在该噪声阈值产生歧义。在 $c\ge s\ge 0$ 的扇区，令 $s=c-s$ 得最优 $(c,s)=(2,1)/\sqrt{5}$，阈值为 $1/\sqrt{10}$。原有理输入 $2+i$ 的阈值为 $1/(5\sqrt{2})$。改用 $17+4i$，阈值为 $136/(305\sqrt{2})$，超过最优值的 $99\%$。 [距离推导与 64 门复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   令 $r$ 为非负整数，允许固定素数查询中至多 $r$ 个回答位置翻转。当 $cs\ne0$ 且 $|c|\ne|s|$ 时，光学余量为正，最少查询数为 $3r+2$。同一条光学轨迹有四个门名，六对寄存器码字的汉明距离都须至少为 $2r+1$。一次二值查询至多分开其中四对，所以 $n$ 次查询满足 $4n\ge 6(2r+1)$。按素数 $(2,3,5,7,11,13)$ 排列查询次数，达到最短长度的固定素数查询恰有四种。前三位为零且后三位为 $(r,r+1,r+1)$ 的任一种排列，或取 $(1,0,0,r+1,r,r)$。重复查询的每个回答各占一个位置。对所有汉明距离不超过 $2r$ 的门对，这四种方案各自保留了上面的最小光学距离公式。 [查询最短性与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   若真实输入相位未知，只知在 $[\ell,u]\subset[0,\pi/4]$，则两扇门可在各自轨迹的不同位置产生同一观测。四种最短方案的锐光学噪声半径都是 $\min\{\sin\ell,\cos u-\sin u\}/\sqrt{2}$。不同坐标平面的两条轨迹各有一项独立坐标，绝对值至少为 $\sin\ell$。同一平面内，轴序相同时可用改变符号的坐标作下界，交换轴序时点积至多为 $\sin(2u)$。两个端点的门对分别达到两项界。当窗宽 $\Delta=u-\ell$ 固定并允许共同角平移时，最优位置令两项相等，给出 $\tan\ell=(\cos\Delta-\sin\Delta)/(1+\cos\Delta+\sin\Delta)$。相位窗触及 $0$ 或 $\pi/4$ 时，光学半径为零，四种最短方案在零光学噪声下也有歧义。 [相位窗上下界](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   连续高度模型可只用光学读出恢复高度。将三坐标的绝对值降序排列，得到映射 $S$。重排不等式给出 $\|S(a)-S(b)\|\le\|a-b\|$，而扇区 $[0,\pi/4]$ 内所有门的无噪声读出都变成 $(\cos\phi,\sin\phi,0)$。若 $\phi(t)=2\arctan(1/(2t))+\alpha$ 对整条高度带 $[T,2T]$ 都在该扇区，已知的共同角平移 $\alpha$ 保持清洁读出之间的凯莱弦长。将光学噪声限为欧氏范数至多 $\eta$ 的加性误差，排序后取可行高度两端的中点，就达到同一凯莱反演公式给出的最坏误差。匹配的下界使用同一门的两个高度及其光学中点，两种假设的寄存器字完全相同。因而这个误差公式也适用于门名已经发生歧义的噪声范围。 [谱高反演公式](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md#sec-ch31-9-1) · [排序译码的锐界](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   若制备不记录旋子相位，一个固定实验室坐标能否区分不同高度？取临界线制备 $q_h=(s+hi+sj+hk)/\sqrt{2(s^2+h^2)}$，其中 $s=\lambda/2$，并允许未知共同右相位 $e^{i\alpha}$。经过一道六爻门后，读取 $H_i$ 在实验室 $i$ 轴上的坐标。当 $\alpha=0$ 时，读数只能为 $0,\pm W_k,\pm W_j$，其中 $W_k=(h^2-s^2)/(h^2+s^2)$、$W_j=2sh/(h^2+s^2)$。两个有效轴都是带符号的 $j$ 或 $k$。有效输入轴为带符号的 $j$ 时，高度信号乘以 $\cos(2\alpha)$，有效输入轴为带符号的 $k$ 时，信号与 $\sin(2\alpha)$ 成正比。每道单门都存在一个相位，使所有高度读数为零。

   若只读取终点坐标，两道门已经足够。按执行顺序，$1\to1001$ 给出 $W_k$，$30030\to30$ 给出 $W_j$，两者均与相位无关。每个门序列的右旋子互逆，左旋转把原 $H_i$ 向量的一项坐标送到实验室 $i$ 轴。考虑 $[31,62]$ 的十零点字典，要求高度差至少为 $48/5$，最佳固定坐标为 $W_k$，制备尺度约为 $\lambda=103.30204$。其最小间距为 $0.199161841928\ldots$。若允许选取任意投影轴，最佳间距可严格增大至约 $0.199161842088$。 [固定坐标的比较与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/addresses-and-fixed-readings.md)

   若每次曝光都从一份带有相同未知右相位的新制备出发，并且只用一道门，校准已知符号后，地址 $1,30,1001,30030$ 给出外积 $(\cos(2\alpha),\sin(2\alpha))^{\mathsf T}(W_k,W_j)$ 的四项。若指定待区分点对中没有两个不同高度的乘积等于 $(\lambda/2)^2$，固定曝光两次即可。$W_j$ 的两路相位报告的欧氏范数等于 $W_j$，而两个不同高度的正 $W_j$ 值相同恰当且仅当高度乘积为 $(\lambda/2)^2$。一次曝光在某个相位下会使所有高度报告同时归零。

   若有指定点对的高度乘积等于 $(\lambda/2)^2$，精确区分需要且只需四次固定曝光。缺少任一项时，可取相位使仅缺项所在行非零。余下一项若读 $W_j$，两个高度的值相同。若读 $W_k$，两个高度的值符号相反，可用反向候选相位向量得到同一报告。四项齐全时，因 $W_j>0$，$W_j$ 列给出相位方向，另一列给出带符号的 $W_k$。若可根据报告选门，三次曝光已足够。先读 $\cos(2\alpha) W_j$，若非零则补读 $\cos(2\alpha) W_k$，否则读取正弦行的两项。只有两次自适应曝光时，两个高度可让第一报告同时为零，第二道门的选择相同，歧义仍可发生。

   若已知相位带在内部高度 $t_0$ 跨过排序边界，排序会把两侧折叠起来。取边界 $0$ 且相位带在 $[-\pi/4,\pi/4]$ 内，或取边界 $\pi/4$ 且相位带在 $[0,\pi/2]$ 内。沿用连续高度模型及四种最短素数查询方案之一。记 $\theta(t)=2\arctan(1/(2t))$、$\theta_0=\theta(t_0)$，两侧偏离上限为 $A=\theta(T)-\theta_0$、$B=\theta_0-\theta(2T)$，相应高度为 $L(u)=\theta^{-1}(\theta_0+u)$、$R(v)=\theta^{-1}(\theta_0-v)$，其中 $0\le u\le A$、$0\le v\le B$。设 $\delta=2\arcsin(\min(1,\eta))$，最优最坏绝对高度误差为
   $$
   \frac12\max\bigl\{R(\min(B,A+\delta))-L(\min(A,B+\delta)),\
                    R(B)-R(\max(0,B-\delta))\bigr\}.
   $$
   第一项是满足 $|u-v|\le\delta$ 的最大跨支间隔。第二项是晚支的最大间隔，它和第一项合起来已覆盖早支的可能间隔。上界来自排序映射的非扩张性。跨支下界在 $0$ 边界用第二轴换号，在 $\pi/4$ 边界用两轴交换。四种最短素数方案都存在能共享一个带误查询字的见证门对。因此在门名与连续高度可独立取值、光学噪声为零时，仍有正误差下界。 [跨界锐界与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   附加 $m$ 次分支位，记录高度在 $t_0$ 前还是之后，等于 $t_0$ 时按固定约定归支，并对全部回答共用 $r$ 个位置翻转预算。消除零光学噪声下不同高度的歧义，最少需补读 $2r+1$ 次于 $0$ 边界，或 $r+1$ 次于 $\pi/4$ 边界。对应门对原查询字的最小汉明距离分别为 $0$ 和 $r$，补读后再加 $m$。若 $m\ge 2r+1$，任何光学噪声下的锐误差都是两支各自译码所得误差的较大值。若边界为 $\pi/4$、$r\ge1$ 且 $r+1\le m\le2r$，令 $f(x)=\cos(\pi/4-x)$ 和 $\eta_*=\sqrt{(1-f(A)f(B))/2}$。在 $\eta<\eta_*$ 时，锐误差为未折叠的凯莱反演界。达到 $\eta_*$ 后，带的两个端点能共享完整观测，锐误差为 $T/2$。 [分支位最短性](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md) · [中间补读数的噪声阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   若不补读分支位，已知高度的参考曝光可以约束角校准误差。设 $z(t)$ 为目标相位相对于名义排序边界的带符号偏离。目标与参考共享同一个未知偏移 $\beta$，$|\beta|\le\epsilon$。所有可能目标相位仍处在上述两相邻扇区内。参考使用固定且已知的门，参考曝光的名义相位已知，全部可能参考相位位于同一排序扇区。若两次读出的欧氏误差上界分别为 $\eta,\eta_{\rm ref}$，置 $\delta=2\arcsin(\min(1,\eta))$、$\delta_{\rm ref}=2\arcsin(\min(1,\eta_{\rm ref}))$。对四种最短素数方案，两高度能共享完整观测，当且仅当 $|z(t)-z(s)|\le\delta+\min(2\epsilon,\delta_{\rm ref})$ 或 $|z(t)+z(s)|\le\delta+2\epsilon$。第一项可用同一道目标门和两个允许的偏移达到。第二项用两个假设共用的偏移及反射门对达到。无噪声参考消除第一项中的附加差值预算，第二项仍可产生歧义。 [参考曝光与校准预算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   在已知校准的 $\pi/4$ 边界模型里，对同一道未知门在相位 $\phi\pm a$ 各作一次曝光，记读数为 $V_\pm$。取 $0<a<\pi/4$，使扩展相位带落在 $[0,\pi/2]$。正交和差变换给出 $A=(V_++V_-)/\sqrt2=\sqrt2\cos(a)v$ 和 $B=(V_+-V_-)/\sqrt2=\sqrt2\sin(a)t$，其中 $v$ 是中间相位的单位读数，$t$ 是单位切向量。报告 $(A,\lambda B)$，其中 $0\le\lambda\le1$，并在报告后加入范数至多为 $\eta$ 的联合欧氏误差。两次曝光共用一个带误查询字。令 $L^2=\cos^2a+\lambda^2\sin^2a$、$M=\cos^2a-\lambda^2\sin^2a$。对可共享查询字的门对，两个高度的最小距离平方为
   $$
   4\left[L^2-\max\{L^2\cos(z(t_1)-z(t_2)),\,M\cos(z(t_1)+z(t_2))\}\right].
   $$
   同一道门与合格的换轴门对分别达到两项。加权内积在原曝光中是两种匹配内积的非负组合。坐标轴内积表是带符号的部分置换，删去负项再补齐为同轴序或换轴，只会增大内积。换轴混淆的起始半径为 $\sqrt2\lambda\sin a$。在此半径下方，锐高度误差由未折叠凯莱公式在预算 $\eta/(\sqrt2 L)$ 下给出。不加权时 $\lambda=1$，以 $\pi/4$ 为中心、宽为 $\Delta$ 的带可取最大对称偏置 $a=\pi/4-\Delta/2$，换轴半径为 $\sqrt{1-\sin\Delta}$。 [全噪声锐界](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md) · [和差通道的权重](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md)

   换轴并把 $\phi$ 变为 $\pi/2-\phi$ 时，$A$ 保持不变，$B$ 反号。中间读数决定两根带符号轴与其坐标系数，只有这种互换会产生另一组标架与角度。因此无序双曝光和单次中间曝光有相同的无噪声纤维。在连续门高模型中，按两种匹配里较短的乘积距离计量，预算 $\eta$ 的无序双曝光等价于预算 $\eta/\sqrt2$ 的单次曝光，二者给出相同的可混淆高度对。

   若仪器另外提供有序叉积在固定法线上的准确符号，观察者即可用一位信号恢复次序。对 $\lambda>0$，扰动使符号首次变得不可判定的距离，是两列投影到法线的正交平面后所得矩阵的较小奇异值。门目录的标架全在 $(e_1,e_2)$ 和 $(e_1,e_3)$ 两平面。在跨越 $\pi/4$ 的连续凯莱带上，法线可最优地取 $(0,1,1)/\sqrt2$。对 $a=\sigma/T$，最坏情况下的锐半径为 $2\lambda\sigma/(\sqrt3 T)+O(T^{-2})$。把差通道归一化为单位切向时，逆向扰动的尺度为 $1/(\sqrt2\lambda\sin a)$。一次与两次圆弧输运的比对若需区分次序，就要保留这类定向观测，或在所用纤维上证明方向固定。 [最优定向裕量](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/prime-queries-and-sorted-decoding.md) · [极小球面三棱锥中的读出](ch34-s04-infinitesimal-trihedron.md#sec-ch34-infinitesimal-spherical-trihedron)

   **六个素数门作相位仪器。**取六位地址 $h=(l,r)$，左右各三位，令 $b(h)=l\cdot r\bmod 2$。当 $b=1$ 时读终端运输线，当 $b=0$ 时读共同参考线；读的是二倍方向，每个地址保留其标签。一次拟合有一个共同安装角和六个自由钟相位，因此地址相位以圈为单位写作 $a+v\cdot h+b(h)\alpha\pmod1$，其中 $\alpha$ 取候选路线的值。两套候选可分别拟合 $a,v$。取共同起始线，在同一终点标架中比较其运输像。[腰面算例的几何取向](https://github.com/the-omega-institute/trureturing-books/blob/a4fe968fc7eacc48b1e0cce93af98e637ef5e96e/books/omega-unification/zh/appendix-a-waist-equal-time-designs.md#L381)。在外腿为 $\pi/8$、有向面积同号的等时腰面算例中，令 $t_2=\sin(\pi/8)$、$t_1=(1-t_2)/(1+t_2)$。两终线的二倍方向相差 $d=2|\arctan t_1-\arctan t_2|/\pi=0.03464398951\ldots$ 圈。

   各候选允许 $f$ 处任意替换，共用 $e$ 个已知擦除位置。将最多可掩盖的差异数记为 $q=2f+e$。对所有可选掩码取最坏情形。对 $0\le q\le27$ 定义 $\rho_q=\min_{|S|=64-q}\min_L\max_{h\in S}|b(h)-L(h)|$，其中 $L$ 遍历六个实变量的仿射函数。预算 $q\ge28$ 时规定 $\rho_q=0$。若 $0<d<1/14$，每份报告的临界半宽是 $d\rho_q/2$。实仿射函数在有限点集上的取值构成闭线性子空间，至该子空间的最短距离能取到。对固定擦除掩码，只有可替换位置还能选择，临界值可能更高。等号时，保留位置可取两预测的短弧中点，其余差异可在双方替换和擦除间分配。$q=0$–$15$ 时 $\rho_q=1/2$；对 $q=16,17,18,19$ 依次为 $7/16,3/7,5/12,2/5$。$q=20$–$21$、$22$–$27$ 和 $28$ 及以上依次为 $1/3,1/4,0$。

   为何最小实误差能给出圆周角的精确门槛？常值拟合使圆周最大差 $\delta\le d/2$。只须考虑 $q\le27$，此时保留超过 32 个地址。沿每个坐标方向的 32 对相邻点至少留下一整对，所以相对钟相可提升到距 $0,d,-d$ 中某一个至多 $2\delta$ 的实数，绝对值至多 $2d$。在一个保留点把安装的提升选到使残差落在 $[-\delta,\delta]$。另一点至多相差六位、目标差至多 $d$，所以提升残差的绝对值至多 $13d+\delta$。它必须距某个整数至多 $\delta$，而 $13d+2\delta\le14d<1$，只可能是零。现在除以 $d$ 正好得到上面的实仿射问题，反向乘 $d$ 则给出相位拟合。删去全部 28 个 $b=1$ 地址时，常零拟合即可。

   将地址按右侧三位分成八行。若误差小于 $\rho$，固定左斜率 $u$ 后，每行保留点的 $b(h)-u\cdot l$ 都落在一个长 $2\rho$ 的开窗内，列同理。$u$ 只需按有限个平面分出的胞腔取值，逐胞计数表明 $\rho=1/2$ 时八行合计至多保留 48 点，故前十五次删除后归一误差仍至少为 $1/2$。常值 $1/2$ 达到上界。以 $q=16$ 为例，偏置 $-7/16$，两侧各用斜率 $(1,2,4)/8$，在 48 点达到误差上界 $7/16$。其余下界也逐行计数。若有不全为零的有理权重 $\lambda_h$ 满足 $\sum\lambda_h=0$、$\sum\lambda_hh=0$，而 $|\sum\lambda_h b(h)|\ge\rho\sum|\lambda_h|$，则误差严格小于 $\rho$ 的拟合必须删去其支撑中的至少一点。$q=16$ 与 $q=27$ 时逐行最多保留 47 点与 36 点，已少于所需；$q=17,21$ 时没有地址集能同时满足逐行与逐列的条件，$q=18,19$ 时分别只剩 1 个与 46 个，每个都由这样一组有理权重排除。$q=20$ 的下界随 $q$ 单调。再看这八行。保留至少 37 点时，至少两行各有五点。取两行右字不同的一位，每行各留有一条沿相应左位的单位边。两条平行边可从不同列起步，其角色增量一奇一偶，便构成四角交错和绝对值为 1 的实仿射平行四边形。故归一误差至少为 $1/4$。 [双侧内积仪器的角误差界与可复算证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/orthogonal-clock-fits.md)

   反射其中一路会保留端点和走时，并使两路有向面积异号。此时二倍方向相差半圈，短弧提升的假设已改变。仍让六个钟各自自由标定，两路线各有 $f$ 个错读、共用 $e$ 个擦除，记 $q=2f+e$。当 $q$ 依次落在 $0$–$13$、$14$、$15$、$16$–$27$、$28$ 及以上时，每份报告的临界半宽依次为 $1/8,7/64,1/10,1/16,0$ 圈。低于正门槛可区分两路，等号处每个保留地址都可取两预测间一条最短弧的中点。以 $q=14$ 为例，用偏置 $25/32$、左右两侧相同的三个斜率 $(3,3,4)/16$，可将 $50$ 个地址的预测差压在 $7/32$ 圈以内。在这组达到等号的参数下，两侧均为 $000$、两侧均为 $001$ 的地址分别预测 $25/32$ 与 $9/32$ 圈；减去各自的角色目标后，两项的圆周残差都为 $-7/32$ 圈。反过来，误差严格小于此差时，逐行与逐列的圆弧枚举只留下 $96$ 个掩码，它们在地址平移下同属一类，其代表的严格有理不等式组无解。$q\ge28$ 时，删去全部 $28$ 个运输地址便只剩共同参考线。

   若把两条终线的物理夹角从零逐渐增至直角，删十四址从何时开始有益？令 $d\in(0,1/2]$ 是二倍方向的圈数。$q\le13$ 时常数预测 $d/2$ 给出的半宽 $d/4$ 在整个角域都最优。当 $q=14$ 时，每份报告的锐半宽是 $\min\{d/4,(1+5d)/32\}$，严格改善从终线夹角超过 $60^\circ$ 开始。在 $1/3\le d\le1/2$，两侧各取斜率 $((5+d)/8,(5+d)/8,(1+d)/2)$、偏置 $(9-3d)/16$，同一组 50 个地址在两端容许同样的逐点整数提升，因而在整段都达到上界。若猜测能严格优于两支，把安装平移 $1/4-d/2$ 后，各地址平移后的预测相位须落在其角色对应的开半圆。分别检查八行并与其转置取交只剩 672 个掩码；按保持角色的对称性归到 60 个代表，逐代表的有理线性不等式对连续变量 $d$ 和误差无解。[反射直角的有理见证、枚举及不可满足证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/orthogonal-clock-fits.md)

   再少一个地址，$q=15$ 时每份报告的锐半宽为 $\min\{d/4,(1+2d)/20\}$。超过 $60^\circ$ 时第二支起作用，直角时得到 $1/10$ 圈。49 址的显式预测在 $d=1/3,1/2$ 取相同逐点提升；下界仍逐行计数：误差小于锐半宽时，每行保留点须落在长为 $d$（$0<d\le1/3$）或 $(1+2d)/5$（$1/3\le d\le1/2$）的开窗内，对每个 $d$ 八行合计至多 48 点，少于所需的 49 点。 [删十五址的提升与逐行计数](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/orthogonal-clock-fits.md)

   若每条路线的六只钟都由同一零点纵坐标 $\gamma$ 驱动，素数 $p_i$ 对应的相位为 $v_i(\gamma)=\gamma\log(p_i)/\pi\bmod1$ 圈。两路各选一个高度，也允许选同一枚零点。此处同号分支的 $d=0.03464398951\ldots$ 圈由上述外段长 $\pi/8$ 的腰面几何给定。固定第 $270$ 至 $649$ 个正零点，对每对高度将 $64$ 个地址的相位差依圆周排序。容纳 $64-q$ 个地址的最短弧长除以四，就是分别优化安装后的临界半宽。用区间算术包住零点读数，再对所有高度对取最小，同号路径在 $0\le q\le27$ 都得 $d/4$。反射路径在 $q\le13$ 时得 $1/8$ 圈，$q=14$ 起由不同高度限制，$q=27$ 时第 $364$ 和第 $413$ 个零点给出 $0.07335126528322506340\ldots$ 圈。这个有限窗口还能比较极限情形。从纵坐标在 $[T,2T]$ 内的正零点中独立均匀抽取两个序号，按重数计，同号分支保留全部地址。固定报告半宽 $d/4+\eta$，当 $0\le4\eta<d/6$ 时，高窗相容比例趋向 $(463/3150)(4\eta)^6$。由[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)可将非平凡零点写作 $1/2+i\gamma$。固定频率的 Landau 公式与素因子分解保证六个钟的相位差趋于环面均匀分布。兼容相位可提升为 $4\eta P$，其中 $P$ 由全部满足 $b(x)=0$、$b(y)=1$ 的有序六位地址对给出的约束 $u\cdot(y-x)\le1$ 定义。对每位 $i$，把配对位设为一，再用另一对位的乘积调节角色奇偶，就能得到差向量 $y-x=\pm e_i$，故 $P\subset[-1,1]^6$，故这个尺度下角色分层不会折回。对 $P$ 的有理三角剖分给出上述体积系数。[区间认证的零点窗口与六维体积的两种复算](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/waist-clock-windows.md)

   这一六维极限也能比较预先缺一址与见相位后择一址的相容率，并描述终线趋于直角时的变化。[缺址体积与近直角过渡](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/zh/appendix-a-waist-design-corrections.md#ou-waist-high-window-one-address)

   若仪器只报告强度，安装角会改变辨认镜像路线所需的读数。仍取第 270 至 649 个零点，选 $i<j$ 并记 $g=\gamma_j-\gamma_i$。第 $k$ 只素数钟的方向是 $s_k=\pm1$，六个方向按同时变号视作同类。在这样的六位地址上，两种角色由 $b(h)=h_1h_4+h_2h_5+h_3h_6\bmod2$ 区分，六位依次对应素数 $2,3,5,7,11,13$。用 $\lambda=0,1$ 标记一次、两次正交转弯的两条镜像候选，在六位地址 $h$ 上测 $\sin^2\!\pi(t+\phi_h)$，其中 $\phi_h=(g/\pi)\sum_k h_k s_k\log p_k+\lambda b(h)/2$。安装已标定为 $t=0$ 时，六素数乘积地址 $30030$ 的一次精确读数就能同时辨认零点对、相对方向和路线。它的最小强度间隔仅为 $1.68435699\ldots\times10^{-14}$。若每个候选都能另选一个对所有地址共用的安装相位 $t$，则最少须看四个固定地址，例如 $30,42,715,1001$。

   原因在于对两个候选的相位 $\phi_h,\psi_h$，调安装后同读恰当所有观察地址可分给两类，一类的 $\phi_h-\psi_h$ 固定，另一类的 $\phi_h+\psi_h$ 固定，均模一圈。在此有限窗的区间证书下，能辨认全部候选的四址集合恰有 696 个。其刻画是每一位在四址中都恰取两次一，而且 $b(h)=0,1$ 各出现两次。用完整 64 址表时，任意擦除 26 址仍可辨认，存在 27 处擦除使不同候选同读。若预期最多擦去 $e$ 项，$0\le e\le26$，预装的最少地址数是 $2e+4$。将 $e+2$ 对互补字选到两种角色各半，就得到距离 $e+1$ 的菜单。若保留的每项还允许闭区间强度误差，区分全部离散候选时，半宽 $3.6740\times10^{-28}$ 是一个充分界。它来自把两个正弦因子的乘积转回两类相位的短弧间隔。 [擦除预算与成对布置](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md) · [分别拟合高度及安装时的保守容差](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md) · [已标定的单地址读数及间隔](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md) · [未知安装的四址刻画及擦除证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md)

   把两个零点移向更高的窗，典型的四址分离度会怎样变化？令镜像两路共用同一组钟方向和高度差，各自拟合一个安装相位。记 $L$ 为这样拟合后的最小逐址最大强度差。从 $(T,2T]$ 内的正零点按重数均匀、有放回地独立抽取两次。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出 $\rho=1/2+i\gamma$，故对固定 $Y>1$ 可用 $Y^{i\gamma}=Y^\rho/\sqrt Y$ 将 Landau 和化为纵坐标相位和。由固定频率 Landau 公式、零点计数及素数对数的有理线性无关性，六钟相位差在高窗趋于环面上的均匀分布。两种角色各占四行中的两行，每个素数列又按其比特把四行分成二对二。略去公共平移，同角色的两条边等长且平行时，四个相位和可写成 $(0,X,Y,Y+X)$；两条对角线共中点时，写成 $(0,X,Y,X-Y)$；另一些菜单可写成 $(0,X,Y,Z)$，其中不同变量独立且在圆上均匀。两种列划分出现时，若一组按角色分行，则两条角色内边平行；若两组均横跨角色，则两条对角线共中点。三种划分均出现时，三组独立均匀相位到三个相对相位的整数线性映射满秩，因而推前测度为 Haar。这三类各有 120、60、516 组。它们的 $L$ 支撑上端 $K$ 依次为 $1/\sqrt3,1/2,1/\sqrt3$。高窗极限下，$x\downarrow0$ 时 $\Pr(L\le x)$ 的首项依次为 $4x/\pi,8x/\pi,8x/\pi$。设 $S_h$ 为四个相位和，$z_b(B)=\max_{h:b(h)=b}|\sin\pi(S_h-B)|$。消去第一安装参数后，$L$ 是 $z_0z_1/\sqrt{z_0^2+z_1^2}$ 对 $B$ 的最小值，两项同时为零时连续延拓为零。把 $B$ 置于一个角色的短弧中点，使其 $z_b\le1/\sqrt2$，另一个至多为一，便有 $L\le1/\sqrt3$。两对对径点相错四分之一圈时取等。共中点类的两个公共弧中点给出 $z_0^2,z_1^2$ 分别为 $(u,v)$ 与 $(1-u,1-v)$，故 $L^2\le\min(u+v,2-u-v)/4\le1/4$，而 $u=v=1/2$ 可达。令 $d_b$ 为各角色的短弧间距，$y_b=\sin(\pi d_b/2)$，则 $\min_b y_b/\sqrt2\le L\le\min_b y_b$，对均匀边，$0\le x\le1/\sqrt2$ 时 $\Pr(y_b\le x)=4\arcsin(x)/\pi$，$x>1/\sqrt2$ 时该概率为一。后两类的边差独立，两条 $y_b<\sqrt{x}$ 的带重叠且 $L\le x$ 的概率为 $O(x^{3/2})$。其余情形下，较大的 $z_b\ge\sqrt{x}$，故 $L\le x$ 要求较小的 $y_b\le x/\sqrt{1-x}$。平行类共用一个边差，跨角色选取的两个端点相差一个独立均匀相位。二者相距至少 $\sqrt{x}$ 时较大的 $z_b\ge\sin(\pi\sqrt{x}/2)$，其余情形与 $L\le x$ 同时发生的概率为 $O(x^{3/2})$。因此首项分别计一次或两次均匀边的共振概率。[四址相位构形、极限与有限窗对照](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md)

   同一极限分布的菜单，在每一组带标号的钟角上也会给出同一读数吗？固定六钟方向，把拟合两路安装后的分离度写作 $L_M(x)$。每个二对二列组只通过一个带符号的相位和进入。保留组内相对符号和按角色分行的那一组，其余两组可互换，这份记录已能区别所有全角度函数。696 个菜单给出 654 个函数，其中 612 个函数各对应一个菜单，42 个各对应两个。例如六位掩码 $(0,15,54,57)$ 与 $(6,9,48,63)$ 对每一个 $x$ 都给出相同分离度。 [四址菜单的全角度等价](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md)

   识别这 654 个函数只需在一个精确标定的共同输入上读取 $L_M$。把六钟都装成正向，在 $270\le i<j\le649$ 中选择高度，令 $x_p=2(\gamma_j-\gamma_i)\log p/\pi$ 圈。在全部 72,010 对序号中，$(372,552)$ 唯一最大化 654 项标量输出之间的最小间距 $\Delta=7.2888526960297531\ldots\times10^{-7}$。每个拟合标量的闭区间绝对误差半宽须满足 $\eta<\Delta/2=3.6444263480148765\ldots\times10^{-7}$，在精确半距处最近两项就能共报中点。这个标量由四址强度和安装拟合共同得到。全角度等价的一对菜单也共用这一次读数。 [真实零点高度的最优标量间距与证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md)

   校准高度也有误差时，两种读法开始分开。在 $g_0=\gamma_{552}-\gamma_{372}$ 周围允许 $10^{-8}$ 的高度半宽，若两份解释各拟合自己的高度差，标量误差半宽在约 $3.44584\times10^{-7}$ 首次允许共报；若要求同一实际高度差，首次共报半宽约为 $3.64440\times10^{-7}$。在这段小漂移区间里，最接近的是同一对菜单，它们的分离函数随高度一同下降。 [高度与标量误差的联合边界](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md)

   最容易分辨的报告位于上端附近。设 $H(e)=\Pr_{\rm Haar}(L>K-e)$，在六个相位和坐标 $x_p=2(\gamma'-\gamma)\log p/\pi$（圈）上分别用权 $1-|k|/3$、$|k|\le2$ 的 Fejér 核平滑该事件的指示函数，记事件为 $E_e=\{L>K-e\}$。用单位 Haar 测度作卷积，每个一维核的积分均为一。$P_T(e)$ 是在两个独立零点给出的六维相位差上计算 $(\mathbf1_{E_e}*F_3^{\otimes6})$ 的期望。因此常数 Fourier 模式就是 $H(e)$。对给出同一无序二对二划分的素数列分组，并以 $J$ 记独自成组的列。若第 $j$ 列按角色分行，置 $s_j=-1$，若两侧各含两种角色，置 $s_j=+1$。先取 $T\to\infty$，再取 $e\downarrow0$，得

   $$
   \lim_{e\downarrow0}\frac{1}{H(e)}\lim_{T\to\infty}(\log T)^2\bigl(P_T(e)-H(e)\bigr)=\frac23\sum_{j\in J}s_j\frac{(\log p_j)^2}{p_j^8}.
   $$

   同组有多列时，事件只依赖它们的带符号和，对另一列积分便消去本列非零纯频率。出现单列组的菜单都能将相对相位写成 $(0,V+W,U+W,U+V)$，其中 $U$ 是按角色分行的组。将 $U,V,W$ 各加半圈保持所有相对相位，所以一次谐波对每一尾事件的积分恰为零。对这些有单列组的菜单，在上端构形，两对角色内的点均对径，且两对相错四分之一圈。按圈计，在这些构形上 $(\cos4\pi U,\cos4\pi V,\cos4\pi W)=(-1,1,1)$。紧致性和连续性使这些余弦在 $E_e$ 上一致趋于相应符号，故相应积分除以 $H(e)$ 后趋于 $s_j$。两次独立抽样使单高度的 Fourier 平均取模平方。含不同素数的混合频率，其有理底数及倒数均非素幂，固定频率 Landau 主项为零。有限个模式逐项取极限，余下 $k=\pm2$ 的底数为 $p^8$，各带权 $1/3$，给出 $2/3$。枚举四行中角色二对二、各列也二对二的可识别菜单，逐列归并相同无序划分并检查独占组，系数为正、为负和为零的菜单分别有 288、144 和 264 个。例如，以从低到高的六位作掩码，$(0,11,53,62)$ 只留下素数 2 的负项，$(1,2,60,63)$ 留下素数 2 和 3 的正项。 [高窗修正与六位菜单的逐项核验](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/four-address-intensities.md)

   还可以先指定六只钟各自要指向哪里，再选零点来校准。取同一窗内的 $270\le i,j\le649$，允许有序对及 $i=j$。在素数 $p=2,3,5,7,11,13$ 上，第 $p$ 只钟的原始读数为 $(\gamma_j-\gamma_i)\log p/\pi\bmod1$。对每个目标六元组取最近站点的最大逐钟圆距离，再对全部连续目标取最坏值，得到以圈计的覆盖半径。固定参考 $i$ 时，380 个读数只是整体平移，该半径为 $\tfrac12\{(\gamma_{638}-\gamma_{400})\log2/\pi\}=0.30008512564247557\ldots$。两枚都可选时，144,400 个有序选择的半径为 $\tfrac12\{(\gamma_{272}-\gamma_{334}+\gamma_{353}-\gamma_{466})\log7/\pi\}=0.15187541187740421\ldots$，其中花括号取 $[0,1)$ 的小数部分。最难目标上，$(272,466)$ 与 $(334,353)$ 从素数 $7$ 钟的两侧达界，其余五钟均有余量。若起终点须遵守时间次序 $i\le j$，最坏误差增至 $0.17343098644700273\ldots$ 圈。在一个达到此值的目标上，把六只钟的目标读数同时变号，最近的选择就变为相邻的第 274 与 275 个零点，误差降至 $0.09951176742037\ldots$ 圈。若仪器将共同变号前后的目标读数视为同一个观测，尝试目标的两个代表等于允许互换起终点，覆盖半径回到 $0.15187541187740421\ldots$ 圈。这是指定零点窗和六个原始钟读数的有限计算。整数网格证书覆盖连续目标，区间算术再从候选端点的有向弧中辨认精确零点式。 [固定参考的覆盖半径](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/six-clock-covering.md) · [双零点差集的全覆盖证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/six-clock-covering.md) · [有向时差与共同反向的覆盖证书](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/six-clock-covering.md)

   固定一张零点表也可以按序号取样。对上述 380 个零点的 379 个相邻差，保留 37 址，令单份报告半宽为 $(d+a)/4$。同号分支在 $a=0$ 和 $a=1/256$ 均无相容对；反射分支分别有 313 和 318 对。若从高窗内的一个起点只向后等概率选取前 $K$ 个序号，则 $H_T=2\pi K/\log T$ 给出所能探测的高度。将本书引用的经典 RH 定理用于 Littlewood 的零点计数余项估计，对整块都在 $[T,2T]$ 内的所有起点一致，当 $H_T\to0$ 时六维相位差集中于原点，$H_T\to H\in(0,\infty)$ 时趋向 $[0,H]$ 的均匀测度沿相位流的像，$K/\log T\to\infty$ 才趋向六维 Haar 测度。有界尺度下，计数公式将第 $r$ 个高度差一致逼近为 $2\pi r/\log T+O(1/\log\log T)$，对长块则分部积分，每个固定非平凡角色的平均值为 $O(\log T/K+1/\log\log T)$。以 $H=1/16$、反射分支为例，保留 37 址且半宽为 $0.12$ 圈时，在整段 $|g|\le H$ 上，相容当且仅当绝对高度差满足 $|g|\ge c=\pi/(50\log(154/39))$。固定起点对均匀偏移的极限概率为 $1-c/H=0.26800912\ldots$，同一块内独立取两个偏移则为 $(1-c/H)^2=0.07182889\ldots$。 [真实相邻零点与指定序号差](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/waist-clock-windows.md) · [序号块的极限测度与区间复核](https://github.com/the-omega-institute/trureturing-experiments/blob/7954e815a50d530b1e9b0fe61bd16b9a73643a03/experiments/quantum-geometry/ch38-s18-notes/waist-clock-windows.md)

2. **第二层（三维非阿贝尔手征 $\Omega\text{-FRACTRAN}$ 旋子层——压缩至区区 `4` 枚基本赫维茨门！）**：一旦如 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) 与 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) 将状态载体升维至双侧整标度旋量对 $(\mathbf{\Psi}_L, \mathbf{\Psi}_R)$，三维球面的非交换曲率便把 `6` 条阿贝尔通道进一步极限压缩为**仅需 `4` 枚分母为 `2` 的基本手征旋子门**！仅取**乾门** $g_1 := u_{(+,+,+)} = \frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$ 与**兑门** $g_2 := u_{(+,+,-)} = \frac{1+\mathbf{i}+\mathbf{j}-\mathbf{k}}{2}$，非对易乘积当场涌现整套泡利正交三轴与中心反演：

   $$
   g_1 g_2 \;=\; +\mathbf{j}, \qquad g_2 g_1 \;=\; +\mathbf{i}, \qquad (g_2 g_1)(g_1 g_2) \;=\; +\mathbf{k}, \qquad g_1^3 \;=\; g_2^3 \;=\; -\mathbf{1},
   $$

   从而 $\{g_1, g_2\}$ 独立生成整座 $24$ 元二元四面体赫维茨单位群 $2T = \mathcal{H}(\mathbb{Z})^\times$！在射影意义下（差 $\pm 1$ 符号，且当内外卦同带负号时由 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff) 在双侧作用 $(-u_{\boldsymbol{\alpha}})q(-\overline{u_{\boldsymbol{\beta}}}) = u_{\boldsymbol{\alpha}} q \overline{u_{\boldsymbol{\beta}}}$ 中精确互消），**全部八卦仅用字长 $\le 3$ 即悉数生成**：

   $$
   g_1 = +u_{(+,+,+)},\;\; g_2 = +u_{(+,+,-)},\;\; g_1^2 = -u_{(-,-,-)},\;\; g_2^2 = -u_{(-,-,+)},\;\; g_1 g_2^2 = -u_{(+,-,+)},\;\; g_2 g_1^2 = -u_{(-,+,-)},\;\; g_1^2 g_2 = -u_{(+,-,-)},\;\; g_2^2 g_1 = -u_{(-,+,+)}
   $$

   （若连正标量部符号 $+u_{\boldsymbol{\sigma}} \in +\mathcal{O}_8$ 一并锁定，亦在纯半群字长 $\le 5$ 内全部跑出：乾 $g_1$、兑 $g_2$ 字长 `1`，坤 $g_1^5$、艮 $g_2^5$、震 $g_1 g_2^2 g_1^2$、巽 $g_2 g_1^2 g_2^2$、离 $g_2^2 g_1^2 g_2$、坎 $g_1^2 g_2^2 g_1$ 字长均为 `5`，其中离、坎亦可借 $g_1^3 = g_2^3 = -1$ 在字长 `6` 写为 $g_1^4 g_2^2$ 与 $g_2^4 g_1^2$）。因此，**仅用 `4` 枚基本手征赫维茨旋子门** $\{L_{g_1}, L_{g_2}, R_{\overline{g_1}}, R_{\overline{g_2}}\}$（左乘 `2` 门 $+$ 右乘 `2` 门；在纯左／纯右手征门类中严格极小——因左右乘法互相对易，若任一侧仅留 `1` 枚生成元，其生成的循环交换子群在 $2T/\{\pm 1\} \cong A_4$ 中阶数至多为 $3 < 8$，绝无可能覆盖八卦或非阿贝尔群 $2T$！），便无遗漏地生成全部 $8 \times 8 = 64$ 卦双侧有理旋转 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4, \mathbb{Q})$ 乃至 $(2T_L \times 2T_R)/\{\pm(1,1)\}$ 的全部 $\frac{24 \times 24}{2} = 288$ 枚手征赫维茨四维有理旋转！

   四门下界采用每枚原语只作用一侧的指令集。允许一枚原语同时作用两侧时，取 $H_{g_1,g_1}$ 与 $H_{g_2,\bar g_2}$。从恒等对开始，将每个新对分别右乘两个生成对，并按同时换号合并。用四元数的加倍整数坐标逐层枚举，闭包含全部 $288$ 个算子，$64$ 个标记算子中最长的最短正字长为 $13$。因为双侧群还有 $C_3\times C_3$ 商（每侧除去八个坐标轴单位），一枚双侧门的循环子群不足以覆盖全群。

   算子与探针读数也有不同计数。对 $q=1$ 的四元数输出按坐标去重，$64$ 个算子给出 $23$ 个带符号值，舍去整体符号后为 $12$ 个。用单位探针 $(1,2,4,8)/\sqrt{85}$ 重放同一组算子时得到 $64$ 个输出。对这些带符号输出逐对计算欧氏距离，最小距离平方为 $7/85$。

   换成只测一根轴的观察者，两个输入同纤维意指 $h_i(q)=qi\bar q$ 取同一个值。双侧门 $G(q)=aq\bar b$ 的输出为 $h_i(G(q))=a\,h_{\bar b i b}(q)\,\bar a$，故保持原等价关系的充要条件是 $\bar b i b=\pm i$（手工推导）。八枚基本右旋子都把原无向坐标轴送到另两轴，每个去向各有四种标签。沿全部有序标签字，若 $p_d$ 表示走 $d$ 步后回到原无向轴的比例，则 $p_0=1$ 且 $p_{d+1}=(1-p_d)/2$，解得 $p_d=\frac{1+2(-1/2)^d}{3}$（[`zeroResidueMass_formula`](lean:D5/S3/Quantum/AURICOmega/ProjectiveDepth/UniformSideLaw.zeroResidueMass_formula)，`LEAN ✓`），$d=2$ 时为 $1/2$。因此一个卦门都会改变这条读出关系，两个门却有 $2048/4096$ 的有序组合将它恢复。其余组合可把原先同纤维的 $1,i$ 送到一对对径读数。每一步在完整四元数空间中都保持距离。[有理四元数逐对复算](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   固定一个能够复现的门序列，怎样找回它藏起的纤维轴？先送入同一切向的两个参考提升 $q$ 和 $qi$。若该门序列把 $i$ 轴送到坐标轴线 $J$，两参考输出的相对四元数就是 $\pm e_J$。沿单位轴 $n$ 读它们的保真度，期望值为 $n_J^2$。令 $n$ 的三个坐标平方依次为 $0,1/3,2/3$，就能从该期望值辨认 $J$。这是一次参考轴设置能达到的最大最小间距。三个坐标平方之和为一，若排序后相邻各差至少 $g$，则三者之和至少为 $0+g+2g$。换用纤维相位差 $\phi$ 只会把间距乘以 $\sin^2\phi$。故期望值的绝对误差严格小于 $1/6$ 时能解码，达到 $1/6$ 时相邻标签共用一个中点。随后让信号的两个提升走过同一门序列。若其输入相对四元数为 $D=(d_0,v)$，门使虚部旋转为 $Pv$，沿已辨认的 $J$ 测得 $d_0^2+(Pv)_J^2=d_0^2+v_i^2$，正好恢复输入的切向保真度，即便两个信号提升各有未知的纤维相位。把不同门序列的无标签读数先行平均，会丢掉逐次配对所需的 $J$。[隐藏纤维的三种候选值](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   只需分辨门序列走了一步还是两步时，这只表盘能提供多少信息？每一步独立、等概率抽取八种右卦，两个步数的先验各半。一步和两步分别给三个轴标签概率 $(0,1/2,1/2)$ 和 $(1/2,1/4,1/4)$。若每个已固定门序列的参考期望都能读到足够精度，见到 $i$ 就猜两步，见到另两轴就猜一步，成功率为 $3/4$。若每对参考量子位只做一次单态投影，保真度 $F$ 给出的单态概率为 $(1-F)/2$。令 $x=n_i^2$，两个步数的平均保真度分别为 $(1-x)/2$ 和 $(1+x)/4$。据一次投影的二值结果作最优猜测，成功率为 $1/2+|3x-1|/16$。保持最大标签间距并把 $2/3$ 分配给 $i$ 轴，此时最优成功率为 $9/16$。[有理门枚举与单态读数](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   固定一个门步，门前的自旋沿 $i$ 测过一次，还是先沿 $i$ 再沿 $j$ 测过两次？两路总时长相同，各次均为强度 $\eta$ 的无偏二值 Lüders 测量，测量结果一律舍去。每次保留轴向极化，横向极化乘以 $\lambda=\sqrt{1-\eta^2}$。两路都从六十四卦均匀抽取一道门。探针只受右旋子 $u_s=(1+s_1i+s_2j+s_3k)/2$ 的作用 $r\mapsto u_s r\bar u_s$。若擦去门标签，八个右旋子的平均把两路的任何输入都送到完全混合态。

   随输出自旋保留一个符号 $t\in\{-1,1\}$。读头按完整门地址产生经典标签。给定该地址，它的随机化与探针制备、测量及路线独立。若对每个地址都校准了同一条对称翻转律 $\Pr(t\mid s)=(1+t s_1v)/2$，其中 $0\le v\le1$，则给定 $t$ 的平均旋转把 $r$ 送到 $tv(i\times r)/2$。沿 $+k$ 制备并按标签定向测量 $j$，可读出精确的未减半 diamond 距离 $v\lambda(1-\lambda)/2$。带相位参考的钟可实现这一读出。为 $s_1=\pm1$ 分别制备指针地址 $x_0\pm d$，用非平凡黎曼零点 $1/2+i\gamma$ 的正纵标 $\gamma$ 作为频率，零点的实部由冻结定理给定。若每个完整门地址的读数均值仅由所选地址 $x$ 决定，且为 $\sin[\gamma(x-x_0)]$，按已知相位定向后便有 $v=|\sin(\gamma d)|$。在 $0<\lambda<1$ 时，距离只在 $\gamma d\in\pi\mathbb Z$ 处为零。[冻结的零点定位](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [逐门条件通道与钟读出](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   两条路线共用同一读头。给定完整门地址后，标签的条件分布与路线和输入均无关。若只校准首爻的总体正确率 $p=(1+v)/2\ge1/2$，读头的误码还可能与其他爻相关。此时各合法读头中最小的未减半通道距离为 $\lambda(1-\lambda)\max(4p-3,0)/2$。沿 $k$ 制备，把输出沿 $j$ 的测量符号乘上标签 $t$ 即可检验。写 $f(s)=\mathbb E[t\mid s]$，则 $v+\mathbb E[f(s)s_2s_3]\le\mathbb E|s_1+s_2s_3|=1$，由右旋子的 $(j,k)$ 项得到这个保证。取 $f(s)=v s_1+\min(v,1-v)s_2s_3$ 时达到下界。特别地，正确率达 $3/4$ 仍可使两路完全同读。正确率为 $7/8$ 且 $\lambda=4/5$ 时，只看总体校准能保证距离 $1/25$，在只固定这一总体正确率的读头中，距离可以连续变到约 $0.10051926$，逐门独立翻转给出其中的 $3/50$。[达到界的二值读头与原生门枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md) 若相位钟给出的仅是总体正确率 $p=(1+|\sin(\gamma d)|)/2$，代入前式即可得到这台读头能保证的距离。 把八个右卦按三爻乘积的正负分组，还可以提高保证。若负组的首爻正确率为 $p_-$，所有符合这两项校准的读头中，最小距离恰为 $\lambda(1-\lambda)|p_--1/2|$。例如取上面的 $p=7/8$，若误码全部发生在正组，负组正确率为一，距离就至少为 $2/25$。

   若要直接校准两路是否完全同读，可在同批试次记录四个平均。将三个右爻写作 $(x,y,z)$，把 $t$ 分别乘以 $xy+z,\ xz-y,\ xz+y,\ yz-x$ 再取平均。当 $0<\lambda<1$ 时，四项同时为零恰好等价于两条带标签通道相同。这四项是右旋子把输入 $i,k$ 轴送到输出空间后留下的四个矩阵元。四种打分在八个右卦上两两正交。任何少于四项的预选单试次线性平均，都会把某个可区分读头和完全同读的读头校准成相同结果。[四个校准量与有限精度](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md) 按上面的次序把均值记成 $A,B,C,D$，则实际读头恰好填满 $|A|+|C|\le1,\ |B|+|D|\le1$ 的区域。正负两组门可独立赋予二值标签，这给出了区域里每一点的读头。若四项都只测到绝对值至多 $1/2$，在 $\lambda=4/5$ 时，仍可能隐藏约 $0.07933$ 的通道距离。[奇偶校准与全量程误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   每项校准都精确读出一个单次试验线性评分的总体均值。允许确定性策略根据先前均值选择下一项，最多查询三次。沿公平随机读头的记录，取所有同记录物理读头的最大通道距离，再对策略取最小，得到 $\lambda(1-\lambda)/(2(1+\lambda))$。例如 $\lambda=4/5$ 时是 $2/45$。测 $B,D,A-\lambda C$ 可达到这项保证；第四项再测 $C$ 就能分清这条剩余方向。[三次校准可隐藏的通道距离](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   仪器也可以选择记录门的哪一个比特。沿 $i$ 制备正极化，右卦把这根轴等概率送到 $+j,-j,+k,-k$。记录出射方向在 $j+k$ 上的投影符号，再按这个符号测量 $(j+k)/\sqrt2$，可获得 $(1-\lambda)/\sqrt2$ 的未减半通道距离。在所有使用一个无噪声门比特的方案中，这个距离最大。用两位记录四个有符号方向，则达到 $1-\lambda$。四个方向各自的概率和右旋子的二阶矩给出了这两个上界。[最佳单比特编码与逐门复算](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   完全擦去门标签后，重复读数还会保存什么？连续准备两份独立的 $+i$ 自旋。以概率 $q$ 复用第一次的门，其余时候独立均匀重抽。每一份的输出都完全混合。若将两份都沿 $j$ 测量，两个符号乘积的期望在一次路线为 $q/2$，在两次路线为 $q\lambda^2/2$。这是因为只有复用门且出射轴落在 $j$ 线上时，两个极化分量的乘积才对平均有贡献。在两条路线先验各半时，用同号猜一次、异号猜两次，成功率为 $1/2+q(1-\lambda^2)/8$。对这组输入，即使联合测量两份自旋也只能达到这个值。[两份输出态的迹范数与多份读数](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/labelled-gate-channels.md)

   **每道带符号算子的精确概率（手工推导）。** 射影单侧律只记三个 $V$ 陪集。把整体符号也记住，概率仍有一条闭式。将 $24$ 枚 Hurwitz 单位分成五格 $\{1\}$、$\{-1\}$、$A=\{\pm i,\pm j,\pm k\}$、$S$、$-S$，其中 $S=\{(1\pm i\pm j\pm k)/2\}$ 就是八枚卦旋子。它们是二元八面体群 $2O$ 共轭作用在 $2T$ 上的轨道。$2T$ 自身有七个共轭类，$S$ 与 $-S$ 各含两个。令 $c$ 在 $Q_8$ 上取 $2$、在 $\pm S$ 上取 $-1$，并令 $\chi_3=4\operatorname{Re}^2-1$。设实测度 $m$ 在每格内取常值，各格总质量依次为 $m_1,m_{-1},m_A,m_S,m_{-S}$，则

   $$
   \begin{aligned}
   \lambda_0&=m_1+m_{-1}+m_A+m_S+m_{-S},&\lambda_1&=m_1+m_{-1}+m_A-\tfrac12(m_S+m_{-S}),\\
   \lambda_2&=m_1+m_{-1}-\tfrac13m_A,&\lambda_3&=m_1-m_{-1}+\tfrac12(m_S-m_{-S}),\\
   \lambda_4&=m_1-m_{-1}-\tfrac14(m_S-m_{-S})
   \end{aligned}
   $$

   在卷积下各自相乘，并由 $m(g)=\frac1{24}\bigl[\lambda_0+c\lambda_1+3\chi_3\lambda_2+4\operatorname{Re}(g)(\lambda_3+c\lambda_4)\bigr]$ 还原 $m$。证明只用有限群的 Fourier 反演。设 $\omega,\bar\omega$ 为 $2T/Q_8\simeq C_3$ 的两个非平凡字符，$\chi=2\operatorname{Re}$ 为二维自然表示的字符。$\omega+\bar\omega$ 在五格上等于 $c$，$\chi\omega+\chi\bar\omega$ 等于 $2c\operatorname{Re}$，$\chi_3$ 是三维字符。每对字符维数相同，所以 $1,c,\chi_3,\operatorname{Re},c\operatorname{Re}$ 分别是五个两两正交的中心幂等元的倍数，恰好张成按格取常值的函数空间，它对卷积封闭。中心测度 $m$ 在不可约表示 $\rho$ 上按标量 $\sum_g m(g)\chi_\rho(g)/\dim\rho$ 作用，这些标量就是 $\lambda_0,\ldots,\lambda_4$，反演即得还原式。若只要求在七个共轭类上取常值，相乘律可以失效。例如均匀分布在一个实部为 $-1/2$ 的四元素类上的 $m$ 满足 $\lambda_1(m)=\lambda_1(m*m)=-1/2$。

   每拍的单侧分布 $\mu$ 均匀分布在 $S$ 上，五个数为 $(1,-\frac12,0,\frac12,-\frac14)$。因此对每个 $d\ge1$ 与 $g\in2T$，

   $$
   \mu^{*d}(g)=\frac1{24}\Bigl[1+c(g)\bigl(-\tfrac12\bigr)^d+4\operatorname{Re}(g)\Bigl(2^{-d}+c(g)\bigl(-\tfrac14\bigr)^d\Bigr)\Bigr].
   $$

   在 $d=0$ 时真实分布 $\delta_1$ 比右端多 $\chi_3(g)/8$，故条件 $d\ge1$ 不能省。独立均匀抽取 $d$ 道双侧门，复合为 $q\mapsto Lq\bar R$，$L,R$ 相互独立且同服从 $\mu^{*d}$。记 $e(g)=\frac{1+c(g)(-1/2)^d}{24}$ 与 $o(g)=\frac{\operatorname{Re}(g)}6\bigl(2^{-d}+c(g)(-\frac14)^d\bigr)$ 为该律的偶部与奇部。合并给出同一算子的两对 $(L,R)$ 与 $(-L,-R)$，每道算子的概率为 $2\bigl(e(L)e(R)+o(L)o(R)\bigr)$，$288$ 道全部适用。两侧深度不同但都至少为 $1$ 时，各用自己的 $e,o$，深度随机时再对深度取平均。

   上文的几条单侧手算都是它的特例。对 $\pm g$ 求和消去奇部，得射影单侧律 $\frac{1+c(g)(-1/2)^d}{12}$，其中 $Q_8/\{\pm1\}$ 的总质量为 $\frac{1+2(-1/2)^d}3$。一个 $d$ 步字接上另一个独立 $d$ 步字的逆，$\lambda_1$ 相乘为 $4^{-d}$，轴陪集的质量便是 [截面曲率标定](#sec-ch38-18-native-curvature-moments) 中的 $w_0=\frac{1+2\cdot4^{-d}}3$。

   **保留整体符号的门深度判别（手工推导）。** 选用能区分全部带符号算子的已知单位探针，并用参考相位读出门作用后的整个四元数。每拍独立均匀抽取 64 卦。在一步与指定深度 $d\ge2$ 等先验的实验中，若读数对应 64 道一步算子之一，最优规则猜一步，否则猜 $d$ 步。记 $\alpha_d=\tfrac43[2^{-d}-(-1/4)^d]$，深度 $d$ 的门落在一步算子中的概率为

   $$
   s_d=\frac29\bigl[1-(-1/2)^d\bigr]^2+\frac12\alpha_d^2.
   $$

   把上面的闭式在一步支持上求和即可。这 $64$ 道算子可取 $L,R\in S$，此时 $c=-1$、$\operatorname{Re}=1/2$，故 $e=\frac{1-(-1/2)^d}{24}$、$o=\alpha_d/16$，每道概率为 $2(e^2+o^2)$，乘以 $64$ 便是 $s_d$。它们在深度 $d$ 下的概率都是 $s_d/64\le1/64$，不超过一步时的 $1/64$，所以见到其中之一猜一步确为最优，成功率为 $1-s_d/2$。同一探针的有向双轴 Hopf 读数只保留射影类，此时一步支持在深度 $d$ 下的概率为 $\tfrac49[1-(-1/2)^d]^2$。在 $d=2$ 时，两种读数的最优成功率分别为 $59/64$、$7/8$。

   有理单位探针 $(103,216,288,396)/545$ 把全部 288 道带符号算子分开，最短读数弦的平方为 $399/2725$。允许报告为 $\mathbb R^4$ 中的任意向量。欧氏读数误差严格小于该弦长的一半时，最近输出解码保留最优成功率。达到半弦长时，一步支持内和支持外的两种正概率输出已经能共享一个中点，因此这个探针的噪声半径是锐的。 [全深度概率与整数四元数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gate-depth-probes.md)

   **对所有单位探针优化噪声阈值（手工推导与精确复算）。** 令 $\phi=(1+\sqrt5)/2$。带符号读出在不同动作标签之间的最佳最短平方距离为 $1/(4+\sqrt5)$，由 $(\phi+3,\phi,1,0)$ 归一化后的探针 $q_*$ 达到。最优探针恰有 $1152$ 个，即 $q_*$ 在 $q\mapsto aq\bar b$（$a,b\in2O$）与 $q\mapsto\bar q$ 生成的 $2304$ 阶群下的全部像。二元八面体群约化把探针写成 $(1,x,y,z)$ 的归一化，满足 $0\le z\le y\le x\le\sqrt2-1$ 和 $x+y+z\le1$。三个可实现的动作重叠给出全局上界，推导如下。噪声必须严格小于 $1/(2\sqrt{4+\sqrt5})$ 才能保证保留原有的最优判别率。 [全局证明与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gate-depth-probes.md)

   算子成群且保距，只须比较 $q$ 与 $Aq$，$A$ 取其余 $287$ 道算子。改用未归一的 $q=(w,x,y,z)$，记 $N=|q|^2$、$D_A=N-\langle q,Aq\rangle$，归一后的平方距离为 $2D_A/N$。最小的 $D_A$ 为零时距离为零，否则把 $q$ 缩放到最小的 $D_A$ 等于 $2$，便只须证明 $N\ge16+4\sqrt5$。约化后 $w\ge x+y+z$、$w\ge(1+\sqrt2)x$、$x\ge y\ge z\ge0$。取 $A:q\mapsto Lq\bar R$，$(L,R)$ 依次为 $(i,i)$、$(\tfrac{1+i+j+k}2,\tfrac{1+i+j+k}2)$、$(\tfrac{1+i-j-k}2,\tfrac{1+i-j+k}2)$，条件 $D_A\ge2$ 给出

   $$
   y^2+z^2\ge1,\qquad x^2+y^2+z^2\ge2+xy+yz+zx,\qquad (w-x-y)^2\ge4-3z^2 .
   $$

   记 $b=y-z$、$r=\sqrt{2-\frac34b^2}$、$g=\frac b2+r$、$f=\frac{3b}2+r$。当 $b\le\sqrt2$ 时，第二式即 $(x-\frac{y+z}2)^2\ge r^2$，故 $x\ge z+g$、$x+y\ge2z+f$。$f,g$ 都是 $b$ 的凹函数，$g(1)=\phi$、$f(1)=\phi^2$、$f(\sqrt2)=2\sqrt2$。当 $3z^2\le4$ 时，第三式给出 $w\ge x+y+\sqrt{4-3z^2}$。

   *情形一，$b\le0.69$，或 $0.69<b\le1$ 且 $z\ge0.27$。* 前者由 $(y+z)^2\ge2-b^2$ 得 $x\ge\frac12\sqrt{2-b^2}+r$，右端随 $b$ 递减，在 $0.69$ 处大于 $1.898$。后者因 $g(0.69)>1.626>\phi$ 而有 $g\ge\phi$，故 $x\ge0.27+\phi>1.888$。于是 $N\ge(1+\sqrt2)^2x^2+x^2+1>25.1>16+4\sqrt5$。

   *情形二，$0.69<b<1$ 且 $z<0.27$。* 第一式给出 $y\ge1-z^2$，故 $1-b\le z+z^2$，且 $z>0$。$f$ 在 $[0.69,1]$ 上的弦斜率小于 $0.98$，所以 $f\ge\phi^2-(1-b)$。再用 $\sqrt{4-3z^2}\ge2-z^2$，得 $w\ge\phi^2+2+z(1-2z)>\phi+3$。略去非负项后，$x^2+y^2+z^2\ge2+xy+zx\ge2+\phi(1-z^2)+\phi z\ge2+\phi$。

   *情形三，$b\ge1$。* 若 $b\le\sqrt2$，则 $f\ge\phi^2$，且由 $x\ge g$、$y\ge b$ 和 $bg$ 在 $[1,\sqrt2]$ 上递增得 $xy\ge\phi$。若 $b\ge\sqrt2$，则 $x+y\ge2y\ge2z+2\sqrt2$，$xy\ge y^2\ge2$。两种情况都有 $x+y\ge2z+\phi^2$ 与 $xy\ge\phi$。当 $3z^2\le4$ 时 $2z+\sqrt{4-3z^2}\ge2$，故 $w\ge\phi^2+2=\phi+3$。当 $3z^2>4$ 时，$w\ge x+y+z\ge\phi^2+3z$ 仍大于 $\phi+3$。第二式又给出 $x^2+y^2+z^2\ge2+\phi$。

   情形二、三都得到 $N\ge(\phi+3)^2+\phi+2=16+4\sqrt5$，情形二严格。情形三取等时 $z(x+y)=0$，故 $z=0$，再由 $x+y=\phi^2$、$xy=\phi$ 解得 $x=\phi$、$y=1$、$w=\phi+3$，这就是 $q_*$。在 $2O$ 的 $48$ 个元素中，与 $q_*$ 内积最大的只有 $1$，故稳定子的元素都固定 $1$，只能是虚部坐标的带符号置换。其中固定 $(\phi,1,0)$ 的只有恒等与 $z\mapsto-z$，所以有 $2304/2=1152$ 个像。在 $\mathbb Z[\phi]$ 中逐一核对，$q_*$ 对其余 $287$ 道算子都满足 $D_A\ge2$，其中七道取等，上界因而达到。

   跨越判别边界的相对算子也不放宽这个界。$d=2$ 时有限枚举表明，一步支持内外的相对动作取遍全部 $287$ 道非恒等算子。$d\ge3$ 时，前面的闭式方括号内除 $1$ 以外各项的绝对值之和不超过 $\tfrac14+4(\tfrac18+\tfrac1{32})=\tfrac78$，故它在 $2T$ 上处处为正，这些配对仍然都出现。为有限正交群挑选初始向量、使轨道的最短距离最大，是群码理论中的初始向量问题（[Slepian 1968](https://doi.org/10.1002/j.1538-7305.1968.tb02486.x)，*Bell Syst. Tech. J.* 47, 575–602，文献结果，未在本书形式化）。

   保留射影读出时，在符号商上使用两种符号对齐后的较小欧氏距离。此时一步支持的右稳定子为 $V\times V$，其中 $V=Q_8/\{\pm1\}$。跨越一步与 $d$ 步判别边界的相对动作恰为该稳定子之外的元素。约化坐标下，一个半单位重叠已给出上界，最优探针为 $(1,\sqrt2-1,0,0)$ 的归一化。对所有单位探针取最优后，两判别类之间的最小平方距离为 $1-1/\sqrt2$。若噪声报告可取 $\mathbb R^4/\{\pm1\}$ 中任一点，则要求误差严格小于 $\tfrac12\sqrt{1-1/\sqrt2}$。有向双轴的原始读数有自己的仪器距离。 [射影阈值证明](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gate-depth-probes.md)

   直接记录两根有向 Hopf 轴时，把两列姿态坐标看成 $\mathbb R^6$ 的向量，按两列合计的欧氏距离计误差。在这个仪器下，对单位探针取最优后，两判别类之间的最小平方距离为 $4-2\sqrt2$，绕任一坐标轴转 $45^\circ$ 可达到。上界用成对的三循环，让给定的相对旋转虚坐标落在未读出的第三列。取等时，每份姿态只含一根坐标轴及互补平面中的两根面对角线。在不同判别类的两列报告之间，配对内积之和至多为 $\sqrt2$。因此误差必须严格小于 $\sqrt{4-2\sqrt2}/2$ 才能保证保留最优成功率。 [原始双轴度量的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/gate-depth-probes.md)

   **双侧门下的正交路线读出（手工推导）。** 取 [§29.5.1 的直弧与正交墙弧](ch34-s04-infinitesimal-trihedron.md#sec-ch34-4-1)，以各自总弧长归一化。令墙路枢点为 $e_3$。制备位置 $p$ 时，先将坐标探针 $i$ 对准 $e_3$，再用从 $e_3$ 到 $p$ 的最短子午线旋转提升成旋量。两条候选路径各自使用一个未知双侧门，并在所有时刻固定该门。每次只读门作用后的同一 Hopf 轴，误差按逐次欧氏距离的最大值计。

   若 $\gamma$ 为直弧中点到墙路枢点的夹角，取 $c=\cos\gamma$。对 $0<\epsilon\le\pi/2$，单读枢点已经达到任意采样可得的最小分辨距离
   $$
   D=\sqrt{2-2\max\{(1+c)/2,\;\sin\gamma/\sqrt2\}}.
   $$
   在该时刻，墙路读数是带符号坐标轴，直路与其最接近的坐标分量决定距离。两分支分别由采用同一门的配对和相差一个带符号三轴循环的配对达到。其中取到 $D$ 中最大值的配对，沿整段路线的距离都不超过 $D$，证明如下。记 $\sigma=\sin\gamma$、$\delta$ 为直弧的半长、$\kappa=\cos\delta$。由 $\cos\epsilon=c\kappa$ 与 $\cos2\delta=\cos^2\epsilon$ 得 $\kappa^2=1/(2-c^2)$、$\sin\delta=\kappa\sigma$、$\sin\epsilon=\sqrt2\sin\delta$。由镜面对称只看一段墙弧。设直路点离中点 $s\in[0,\delta]$，墙路点便离枢点 $\theta=\epsilon s/\delta$。记 $C=\cos s$、$S=\sin s$，直路点沿此墙、沿另一墙和沿 $e_3$ 的坐标依次为 $x=(\sigma C+S)/\sqrt2$、$y=(\sigma C-S)/\sqrt2$、$z=cC$。令 $a=1-x^2/(1+z)$、$b=1-y^2/(1+z)$，则同门配对的读数内积在两段上分别为 $f_1=a\cos\theta+x\sin\theta$ 与 $b$，循环配对的分别为 $f_2=y\cos\theta+b\sin\theta$ 与 $x$。只须证明前一对都不小于 $(1+c)/2$，并在 $c\le1/3$ 时证明后一对都不小于 $\sigma/\sqrt2$，因为 $c\ge1/3$ 时前者就是 $D$ 中的最大值。由 $S\le\kappa\sigma\le\sigma C$ 知 $2y^2\le\sigma^2C^2$ 且 $y\ge0$，再由 $(1+c)C^2\le1+cC$ 得 $b\ge(1+c)/2$，由 $S\ge\sigma(1-C)$ 得 $x\ge\sigma/\sqrt2$。系数 $a,b,x,y$ 都非负，$f_1,f_2$ 便都是 $\theta\in[0,\pi/2]$ 的凹函数，故只须在夹住 $\theta$ 的两个角上检验。函数 $\arcsin(\sqrt2\sin s)$ 是凸的，在 $s=\delta$ 处等于 $\epsilon$，所以 $\theta\ge\theta_0=\arcsin(\sqrt2S)$。又 $\theta\le\epsilon$，且由 $\cos2\delta\le\cos\epsilon$ 知 $\theta\le2s$。对 $f_1$，因 $C\ge\kappa$，有 $\cos\theta_0=\sqrt{1-2S^2}\ge z$，从而 $\cos\theta_0\ge1-2S^2/(1+z)$，再用 $2x^2\ge1-z^2$ 与 $S\le\sigma C$，得 $f_1(\theta_0)-\frac{1+c}2\ge\frac{c(2C-1)S^2}{2(1+z)}\ge0$。在另一端，由 $S\le\kappa\sigma$ 得 $f_1(\epsilon)=\kappa(ca+\sqrt2\sigma x)\ge\kappa(1+c)(1-\tfrac c2)\ge\frac{1+c}2$，末步即 $(2-c)^2\ge2-c^2$。对 $f_2$，用 $S\le\kappa\sigma\le C\sigma$、$2b=1+z+2\sigma CS/(1+z)$、$\cos\theta_0\ge1-S^2-2S^4$ 与 $1/(1+z)\ge1-cC$，在 $c\le1/3$ 时得 $\sqrt2f_2(\theta_0)-\sigma\ge\sigma S^2\bigl[S+2C^3-\tfrac{2C^2-1}3-1-\tfrac{C^2}{1+C}\bigr]$ 与 $\sqrt2f_2(2s)-\sigma\ge\sigma S^2\bigl[1+(\sqrt2-2)C+2(\sqrt2-1)C^2-\tfrac1{1+C}-\tfrac{\sqrt2}3C^2(2C-1)\bigr]$，两个方括号在 $1/\sqrt2\le C\le1$ 上都大于 $1/10$。于是增加采样时刻不能改进单读枢点。锐噪声半径为 $D/2$。用 [§31.9.1](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md#sec-ch31-9-1) 的 RH 临界线 Cayley 角标定时，高谱首项为 $1/(4h_0)$，其中 $h_0$ 是实际零点的高度。

   把完成事件和快门事件分开，能看见同样终点隐藏的转向。在恒速腰球上取每次转向均为直角且闭合前缀有向面积同号的两条路线。一次转向的角长为 $(P,P)$。两次同向转向的角长为 $(e,b,e)$，其中 $b=2\arctan((1+\sqrt2)\tan e)$，该路线的半总长为 $P=e+b/2$。允许每条候选各自拟合半总角长 $P\in[p_0-d,p_0+d]$，半径与速度固定。每次将已走前缀沿最短测地线闭回起点，用任一原生门读极 $i$ 的三个带标签坐标。终端在各候选实际走完时读取，报告中只标注已完成。预设的公共快门则要求两候选在同一已走角长处曝光，且该时刻不晚于最短容许路线的结束时刻。准确读数下，当 $p_0\downarrow0$，只留终端的锐相对半宽 $d/p_0$ 趋于 $4.70219\%$。只保留一个预设公共快门时，临界相对半宽趋于 $54.6918\%$。极短弧上，最小路线间距的首项在较晚曝光时最优，直到相对误差经过 $7.5015\%$，超过这个值后，只要最小间距仍为正，便在最短的一次转向候选走到其转角时曝光，已走角长为 $s=p_0-d$。 [终端阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-route-timing.md) · [单次公共快门](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-route-timing.md) · [最佳曝光时刻](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-route-timing.md)

   终端读数也可与公共快门配合。每次曝光在同一候选的可重复制备上进行，按实际完成时刻另记一次终端，但不提供终止时刻的数值。在缩弧极限，终端加一个预设快门的临界相对半宽为 $63.7214\%$，加两个为 $74.4521\%$。这两个预设时刻已能达到保留整个公共时间区间可获得的判别范围。 [终端与预设快门](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-route-timing.md)

   若观察者改在每一候选自己的全程中均匀抽一次曝光，随后擦去时刻，则须比较读数的分布。给定两转路线的 $e$，令 $t=(1+\sqrt2)\tan e\sin e$。取一转路线的半总长 $P_1=2\arctan\sqrt t$，两转路线为 $P_2=e+b/2$，使终端旋量精确相同。以前缀半面积正切除以共同终值 $t$，记比值为 $Z$。令两转路线的第一腿长为 $0<e\le1/8$。只记一个事件 $0<Z<1/(1+\cos e)$，其概率差就等于两种归一读数分布的总变差。小弧极限为 $3/4-1/(2+\sqrt2)\approx0.457107$。该极限采用准确的归一读数，同时实际前缀的角度振幅按 $e^2$ 缩小。 [无时标曝光的概率律](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md)

   取周长为 $1$ 的相位圆，在整个圆上按归一化弧长抽取曝光相位，例如匀速走一整圈并在这段时间内均匀抽样。若快门读数遍历 $[0,1]$，且相对于最短弧长距离有 Lipschitz 增益上界，则该上界也约束曝光分布。对 $[0,1]$ 的任一 Borel 子集，读数落入其中的概率乘以增益上界，至少是该集合长度的两倍。[圆周快门的输出律](lean:D5/S3/Observer/Conditioning/ShutterOutputMeasures.shutter_output_measures)

   换用由素数钟触发的快门，可检验安装原点是否也要标定。取 $e=\arctan(\log 2/\gamma_{649})$，令 $k=1+\sqrt2$、$t=k\tan e\sin e$。两条路线的腿长分别为 $(P,P)$ 与 $(e,b,e)$，其中 $P=2\arctan\sqrt t$、$b=2\arctan(k\tan e)$，终端旋量相同。从第 270 至 649 个正零点中均匀取一个，在全程比例 $\{\phi_r+\gamma_j\log p/(2\pi)\}$ 处曝光，只保留已走前缀沿短弧闭回所得半面积的正切除以 $t$。若每个读数都能在实线上移动至多 $\eta$，两份经验分布第一次可以相同的半径是两列排序读数逐秩最大差的一半，因为各秩能在中点相遇。

   在 $p=2,3,5,7,11,13$ 六只钟中，若两条路线共用未知原点且各自保留整份经验分布，最坏安装下最能分辨路线的是钟 $5$，标量半径约 $0.12177208$。若两路的原点 $\phi_1,\phi_2$ 可分别拟合，而每一路的 380 次曝光仍共用同一个原点，钟 $2$ 唯一最优，半径落在 $[0.0883540675,0.0883965675]$。其余五只钟中最大的上界为 $0.0789026935$。 [共用原点](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md) · [分别拟合](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md)

   若把原点间距限制为 $\delta$ 圈，直接计圈的快门在零容差处会跳变。切口处的相位小数部分为零，曝光在起点。若两次安装落在切口两侧且趋向切口，一条路线的曝光时刻趋于终点，另一条趋于起点。有限窗内最佳钟随容差变化：在 $\delta=1/1024,1/256,1/16,1/4$ 处依次为 $13,7,13,2$。改用连续的往返快门 $\tau(\theta)=2\operatorname{dist}(\theta,\mathbb Z)$ 时，回绕两侧在同一端曝光；共用未知原点时，钟 $3$ 的半径约为 $0.12143609$，领先其余五钟。 [切口右极限](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md) · [有限容差](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md) · [连续快门](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md)

   对于任一固定素数，若改用从第一枚正零点到高度 $T$ 的全部纵标，按重数等权，并取 $e_T=\arctan(\log 2/T)$，两种快门的最坏安装半径都趋于 $1/8$。原因是任意原点上，曝光时刻落在 $[0,v]$ 内的相位恰组成弧长为 $v$ 的圆弧。零点相位趋于均匀遂控制两条路线的全部分位数，容许分别拟合原点也保持这个极限。 [圆弧差异与极限](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-exposure-laws.md)

   归一化的面积钟还要经过所选分析方向，才给出仪器的物理标量。固定共同门接线，在两路的运动平面中共用一个分析器方向。切向投影的误差半径随 $e^2$ 缩小。每次试验可按弧长参数 $e$ 选择共同方向，此后在整次绕行中固定。使两路最难分辨的选择趋近极向。取 $m=1/\sqrt2$、$c_*=(2m-1)/(\sqrt{15/8}-3+4m)$。在连续均匀曝光或上述增长的固定素数零点样本下，最小物理半径与 $t^2$ 之比趋于 $7c_*^2/8\approx0.10464929$，因而呈 $e^4$ 阶。取极向为零、沿运动方向为正，达到该首项的方向是 $\theta=2c_*t+o(t)$ 及其反向。平面外的法向分量两路始终为零。 [分析角与分位误差](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-analyzer-laws.md)

   在均匀连续曝光或上述固定素数的增长零点样本中，把两个正交分析器装在等投影的 $45^\circ$ 附近。为每条路线固定安装偏角 $2c_rt$。每次独立于曝光时刻随机选一台读数，擦去其编号。两个读数分别为 $1/\sqrt2\pm\sqrt2t(Z_r-c_r)+O_{c_r}(t^2)$。公平选台时，两路的最小误差半径除以 $t$，极限等于 $|Z_1-c_1|$ 与 $|Z_2-c_2|$ 两个分布之间的无穷阶 Wasserstein 距离除以 $\sqrt2$。共用偏角时，最优 $c_1=c_2=0.28084680\ldots$，半径除以 $t$ 趋于 $0.12837697\ldots$。分别安装时，最优 $c_1=0.17677670\ldots$、$c_2=0.08394661\ldots$，极限为 $0.08080583\ldots$。若贯穿全部曝光且两路共用的选台概率可预先选定，只有概率 $1/2$ 能达到各自的最小首项。 [隐去选台比特的分位计算](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/waist-analyzer-laws.md)

   也可按高度取样生成这些标签（模型与手工推导）。由冻结定理 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每枚虚部为 $\gamma>0$ 的非平凡黎曼零点均可写成 $\rho=1/2+i\gamma$。令 $\theta_p=\gamma\log p$，以 $\operatorname{sgn}\cos(2^j\theta_p)$ 给寄存器素数 $p$ 指定第 $j$ 步的爻，遇零取正。六个素数的对数在有理数上线性无关，故每个非零整数模态的频率 $t=\sum_p k_p\log p$ 均非零。取 $X=e^{|t|}$，于是 $X^\rho$ 分解为共同因子 $\sqrt X$ 与相位 $e^{i\gamma\log X}$ 的乘积。负频率取共轭。由 [@thm-ch34-landau-inclusive-cutoff]，固定 $t$ 的相位和为 $O_t(T)$，其中 $0<\gamma\le T$ 且按解析重数计。除以黎曼–冯·曼戈尔特公式给出的计数 $N(T)\sim T\log T/(2\pi)$，再用韦伊判据，六个初始相位等分布于六维环面。

   对固定字长，取整边界是零测集。离开边界时，平移半周翻转首爻，倍增后的各爻保持原值。倍增保持均匀测度，按字长归纳，每个长度 $d$ 的门字占正零点的比例趋于 $64^{-d}$。因此，对 $0<\gamma\le T$ 的正零点按重数各取一个双门字，其中保持同纤维等价关系的比例趋于 $1/2$。逐步倍增属于给定的编码规则。

   若六只素数钟接线时可能反向，可在给门地址赋值前校准它们的相对方向。取第 512 与第 549 个正零点的高度差 $g=\gamma_{549}-\gamma_{512}\approx47.00257828$，钟 $p$ 的方向记为 $s_p=\pm1$。一次两钟测量在已知原点准确读出 $\sin^2(2H(s_p\log p+s_q\log q))$，实际高度差 $H$ 可离名义值 $g$ 至多 $\delta$。同时反向六钟保留所有读数。若比较两种方向时实际输入固定且共享，则在一张连通的测量图上，只要 $\delta<D=\min_p\operatorname{dist}(4g\log p,\pi\mathbb Z)/(4\log p)$，就能判定全部相对方向。因为翻转一条边的相对符号使其强度改变 $\pm\sin(4H\log p)\sin(4H\log q)$。到 $D=0.152862355945\ldots$ 时，13 钟的因子可取零，单独翻转它即得到同一份报告。 [共享输入的割判据](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/clock-orientation-heights.md)

   若仪器不记录确切高度，每种解释可给所有读数拟合一个整机高度。再放开一步，各条边也可分别拟合各自的高度。在这个高度对上，所有五边接线中，逐边独立拟合的最佳半宽为 $0.152079127073\ldots$。把星形图的五条边接在 2 钟上，却只须让 $(2,3)$ 和 $(2,13)$ 同次取样，其余三条各自拟合，就已达到整机的 $D$。这里五条读数均准确且齐全。 [逐机拟合](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/clock-orientation-heights.md) · [五边接线与分批](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/clock-orientation-heights.md)

   可以在两边上手算同步的作用。$(2,3),(2,5),(2,7),(2,11)$ 四条边即使分别拟合，也各自判定相对符号至半宽 $D$ 以内。若 13 钟翻号仍可同读，同批 $(2,3)$ 迫使两解释采用相同的高度，或取关于 $c=107\pi/(4\log6)$ 对称的高度 $c\pm x$。前者已由正弦乘积排除。后者可取的 $|x|$ 至多为 $D-|c-g|\approx0.05256$，而在 $(2,13)$ 匹配两种强度所需的最小 $|x|$ 约为 $0.12041$。因此这两条边的同步取样已足以排除异高度的解释。 [单一反射高度的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/cab586d864a287f65b35d86e81f36acb78ad670c/experiments/quantum-geometry/ch38-s18-notes/clock-orientation-heights.md)

   若高度已知，还可把强度与门后的霍普夫向量一起读。取两条等时路线的端点 $q_1=(745+144i)/\sqrt{575761}$ 和 $q_2=(756+65i)/\sqrt{575761}$，六钟方向选择左右两道卦门 $u,v$。沿极 $n=i$ 制备，读取 $R_{u q_r\bar v}n$ 的三个带标签坐标。卦门只作带符号坐标置换，读数的绝对坐标排序后给出路线转角的正弦和余弦，所以单凭这一向量就能认出路线，两条路线的读数集合相距 $38/181$。若还需六位地址，沿 $i$ 制备至少须再读两条两钟边。把极倾到 $(1,2,4)/\sqrt{21}$ 后，128 个“路线、地址”候选在三坐标上两两成组。同组两个候选在 $(3,5)$ 边的相对符号相反。设已知的高度差为 $H$。两种强度的绝对差是 $|\sin(4H\log3)\sin(4H\log5)|$，所以这条边恰在两因子都非零时区分每一组。对于第 270 至 649 个正零点，选 $(456,468)$ 两个序号使这条边的最小强度半距达到 $0.499990859984\ldots$。这个半距假定三坐标读数与高度差准确。 [两端点的读数与零点对复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/gate-vector-and-clock-edges.md)

   同一实际零点还能通过六次条件独立的二元观测给出一个六爻地址。给定高度 $\gamma$ 与固定整数 $m>1$，每爻取一的概率为 $p=(1+\cos t)/2$，$t=\gamma\log m$。令地址 $w$ 的有界表值 $s_w\in[-1,1]$ 控制两条实际等时路线的互补选路概率 $(1\pm s_w)/2$。采用一种等时安装：在四维空间的一张三维旋转超曲面上，一条路线有三腿，沿各腿单位法向的转角 $x_j$ 满足 $\tan(x_j/2)=1/20,1/15,1/3$；另一条两腿路线与它起点相同、终点相同、长度相同、所用固有时相同，两路的拐角都是直角（[等时并具有非零迹差的安装](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/equal-time-loops-and-word-tables.md)）。三腿减两腿的归一化闭路输运迹差为 $G\approx0.00127860$。若要两种制备的期望迹差在每个相位都等于 $Ga\cos(6t)$，最大的 $a$ 恰为 $5/231$。含 $j$ 个一的所有地址等概率；它们的平均表值是 $aT_6(2p-1)$ 在六次 Bernstein 基上的第 $j$ 个系数。取 $a=1$ 时，七个系数为 $1,-11,33,-231/5,33,-11,1$。三正三反的二十个地址给出幅度上界，按同一 $j$ 赋相同缩放系数即可达到。令 $C_m(T)$ 为这两种制备的原始期望迹差在 $0<\gamma\le T$ 的正零点上按重数的平均，$N(T)$ 为计数。冻结经典 RH 把 $(m^6)^{\rho-1/2}$ 化为 $e^{6i\gamma\log m}$，固定参数 Landau 公式给出 $-2\pi N(T)C_m(T)/(TGa)\to\Lambda(m^6)/m^3$，这里 $a=5/231$。只用六次同零点二元读数重建这一谐波，对原始读数误差的标定增益比直接读六倍相位大 $46.2$ 倍。[全部 64 地址的枚举与前 512 枚实际零点复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/equal-time-loops-and-word-tables.md) 这个倍数是每枚零点恰用六次读数的代价，而六次是能重建这一谐波的最少次数：改用 $N\ge6$ 次时，增益等于 $T_6(2p-1)$ 在 $N$ 次 Bernstein 基上各系数的最大绝对值。理由是：对任意 $N$ 与实数 $\alpha,\beta$，一个实多项式能在无穷多个 $p$ 处等于同一个取值在 $[\alpha,\beta]$ 的 $N$ 位函数的平均值（各位独立，取一的概率为 $p$），当且仅当它是 $N$ 次 Bernstein 多项式的线性组合，且系数都在 $[\alpha,\beta]$ 中（[`exists_mean_of_bits_iff`](lean:D5/S3/Analytic/Chebyshev/ShiftedBernsteinCoefficients.exists_mean_of_bits_iff)，`LEAN ✓`；这里取 $[-K,K]$，$K$ 是增益。预先定好次数的抛币模拟见 V. Goyal 与 K. Sigman, *ACM Trans. Model. Comput. Simul.* **22**(2), 2012, [10.1145/2133390.2133396](https://doi.org/10.1145/2133390.2133396)，文献结果）。升阶只对相邻系数取凸组合，所以它随 $N$ 不增，在 $N=7,8,12$ 时为 $143/7,13,5$，并按 $1+18/N+O(N^{-2})$ 趋于 $1$。末一式的理由是：记 $P(p)=T_6(2p-1)$，第 $j$ 个系数为 $P-p(1-p)P''/(2N)+O(N^{-2})$ 在 $p=j/N$ 处的值；在 $|P|=1$ 的内部极值点上 $p(1-p)P''=-36P$，而在两端附近，$|P|$ 的线性下降压过这一修正（手工推导）。对 $n$ 倍相位，恰用 $n$ 次读数的增益为 $\binom{2n}{2\lfloor n/2\rfloor}/\binom{n}{\lfloor n/2\rfloor}$，$n$ 增大时渐近于 $2^n/\sqrt2$（手工推导）。这个增益来自系数的精确形状：$\cos(nt)$ 是 $(\sqrt p+i\sqrt{1-p})^{2n}$ 的实部，$T_n(2p-1)$ 在 $n$ 次 Bernstein 基上的第 $j$ 个系数恰为 $(-1)^{n-j}\binom{2n}{2j}/\binom{n}{j}$（[`chebyshev_eq_sum_bernstein_iff`](lean:D5/S3/Analytic/Chebyshev/ShiftedBernsteinCoefficients.chebyshev_eq_sum_bernstein_iff)，`LEAN ✓`）；第 $j+1$ 个与第 $j$ 个的绝对值之比为 $(2n-2j-1)/(2j+1)$，最大绝对值恰在 $j=\lfloor n/2\rfloor$ 与 $j=\lfloor(n+1)/2\rfloor$ 处取到（[`bernstein_modulus_ratio_and_max`](lean:D5/S3/Analytic/Chebyshev/ShiftedBernsteinCoefficients.bernstein_modulus_ratio_and_max)，`LEAN ✓`）。系数的符号与这个比值见 M. A. AlQudah 与 M. N. AlMheidat, 2016, [arXiv:1503.07393v3](https://arxiv.org/abs/1503.07393v3)，定理 1.1 与式 (1.6)；该处印出的 $T_n$ 系数多乘了一个因子 $\binom{2n}{n}/2^{2n}$。若要求增益不超过固定的 $K>1$，所需的最少读数次数随 $n$ 按 $n^2$ 的量级增长，上下界的常数只依赖 $K$。下界：$N$ 次读数中一的个数 $X$ 方差为 $Np(1-p)$，系数绝对值不超过 $K$ 时，由柯西—施瓦茨不等式，平均值对 $t$ 的导数绝对值不超过 $K\sqrt N$，而 $\cos(nt)$ 的导数可达 $n$，故 $N\ge n^2/K^2$。上界：各系数是某个次数不超过 $n$ 的多项式 $q$ 在 $j/N$ 处的值；记 $X/N=(1+\cos\theta)/2$，$\theta\in[0,\pi]$，并取 $t\in[0,\pi]$，则 $|\theta-t|$ 的平均值不超过 $\pi/\sqrt N$，由三角多项式的伯恩斯坦不等式，$q(X/N)$ 的平均值与 $q(p)$ 之差不超过 $\pi n/\sqrt N$ 乘以 $|q|$ 在 $[0,1]$ 上的最大值，故 $N\ge(\pi nK/(K-1))^2$ 已足够（手工推导）。

   在实际等时路线的闭路输运之后施一个原生门，还可以用八个右卦标定观察角。令 $U$ 为闭路切标架的输运，$A$ 为主角，$n$ 为单位轴。把闭路基点的单位法线标定为读出空间的单位四元数 $q$，在此将切向量识别为体标架坐标 $q^{-1}V$。双侧门 $q\mapsto aqb^{-1}$ 在这个坐标上作用为 $\operatorname{Ad}b$。取 $b=(1+s_1i+s_2j+s_3k)/2$，$s\in\{\pm1\}^3$，各地址记录 $r_s=\operatorname{tr}((\operatorname{Ad}b)U)/3$。均匀混合八个右卦后，平均值为零。保留地址则有 $r_s-r_{-s}=-(2/3)\sin A\,s\cdot n$。设两路的主角为 $A,B$，两路可独立旋转各自的测量标架，每条路线的全部地址共用同一安装。八个对应原始读数的最大绝对差至少为 $|\sin A-\sin B|/3$，因为八个符号在 $w=\sin A\,n_A-\sin B\,n_B$ 上的最大内积为 $\|w\|_1$。把两轴装在同一坐标轴上便达到下界。在一路一次正交、另一路两次正交且两路固有时相等的实际例子中，逐地址绝对误差半径严格小于 $|\sin A-\sin B|/6\approx0.00457814$ 时保证分辨。达到临界半径时，对齐安装可在每个地址共同报告两项真值的中点。[末端实际施门与所有安装的读数](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/equal-time-loops-and-word-tables.md)

   若只接一个标量读头，制备轴和读出轴能否分开选择，会改变小弧的分辨阶。在等长、等速的一转与两转腰球路线族上，以三腿路线的外腿角长 $\epsilon>0$ 控制缩弧，$q_r$ 表示路线 $r$ 的终端旋子。将六个素数钟的相对方向预先标定，剩下的整体正负号同时作用于左右两组三个符号。每一方向类的四个候选来自两条路线与两个整体方向。把对应的原生转子记为 $u,v$，只报 $m^{\mathsf T}R_{u q_r\bar v}n$，其中 $n$ 是单位制备轴，$m$ 是单位读出轴。同一安装服务全部 32 类。对每类的四项取六个两两间距，再取各类的最小值。 [原生门与固定输入极](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md)

   两轴可独立定向时，最佳标量间距是 $0.503259076846\ldots\,\epsilon^2+O(\epsilon^4)$，一对固定轴即可达到这个首系数。若把输入极固定为 $i$，只调读出轴，二次首系数是 $1/2$。两轴接成同一根 $n=m$ 时，同卦门的读数只通过 $1-\cos\theta_r$ 感知横轴转动，而路线的霍普夫转角 $\theta_r$ 本身为 $\epsilon^2$ 阶。此时最佳间距除以 $\epsilon^4$ 趋于 $(11+6\sqrt2)/7$。对每个弧长可重新调轴以逼近锐系数；把轴固定在取上界所需的坐标面上，会使某个方向类同一路线的两个整体方向精确同读。任一给定安装和弧长下，逐次标量读数的闭误差半宽须小于该安装最小间距的一半，最近两项在精确半距处即可共报中点。 [独立两轴的二次系数](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md) · [同轴的四次系数与坐标面碰撞](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md)

   两轴之间的小夹角也能产生可分辨的差别。把夹角固定为 $\epsilon^2$，或允许在 $[0,\epsilon^2]$ 中选择时，最佳最小间距都具有四次首项。两种装置的首系数分别位于 $(2.647088344082,2.647088344083)$ 和 $(2.783611624891,2.783611624892)$。因此在这个尺度上，保留调回零倾角的自由会严格提高最优分辨率。 [临界倾角下的严格界](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md)

   上述半距假设安装精确。若每种解释可在名义共轴方向周围半径 $\eta$ 的球面角帽内分别拟合实际轴，相应的判据要用两组可报标量区间之间的距离。对一般固定名义轴，精确标量首次共报的临界角为 $\epsilon^4$ 阶。按弧长重设名义轴可把最优角容差提高到 $\epsilon^2$ 阶。两种误差可同时容忍：令 $w=\tan^2\epsilon$，名义轴沿 $(1,w,2w)$，取 $\eta=w/128$，所有充分小正弧长都容许额外的 $16w^4$ 标量误差半宽。一般地，若 $g_\eta$ 是各类内候选标量区间的最小距离，则 $g_\eta\tan^2\eta=O(\epsilon^{12})$（$0\le\eta<\pi/2$）；这组安装达到该乘积的幂次。 [固定轴的临界角](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md) · [重设名义轴](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md) · [联合误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/e25d1c1f572c74f0929789f3765eeddc26e26b3e/experiments/quantum-geometry/ch38-s18-notes/scalar-probe-axes.md)

   回到按六个寄存器素数相位取符号、逐步倍增的编码，可以判断两个固定姿态是否属于同一个 $VQV$。从前 $N$ 枚正零点中均匀抽取一个高度，以 $1/3$ 的概率走一步、$2/3$ 的概率走两步。步数与高度独立，两侧旋子共用步数和高度。在同一标架上记录两根非平行有向轴的完整末态。把两份末态分布的总变差记为 $d$。若要用 $d\le t$ 判为同类，阈值须达到最大的同类距离，并严格小于最小的异类距离。取 $N=4096$，两端分别为 $959/6144$ 和 $685/6144$，区间为空。取 $N=32768$，区间为 $[2609/24576,\,1991/16384)$。后一组样本中，同类姿态的分布可以不同，一个阈值却足以还原全部双陪集归属。逐枚加入零点时，最早的可分前缀是 $N=18568$，此时间隔仅为 $1/55704$。到 $N=18570$ 时，同类最大距离与异类最小距离再次相等。有限目录中从 $N=18582$ 起，每个前缀各自都有可行阈值。若要求沿用同一个阈值，最早可从 $N=18605$ 开始，一直用到 $32768$。此时可选区间为 $[2221/18605,\,668/5595)$。这些界来自逐枚零点的余弦符号区间核验与有限旋转群上的整数计数。 [零点取样与距离复算](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zero-prefix-thresholds.md) · [全部前缀与共用阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zero-prefix-thresholds.md)

   对固定 $1\le a<b\le 2$，在 $aT$ 与 $bT$ 相减累计计数，可知每种初始门名在 $(aT,bT]$ 内都出现约 $(b-a)T\log T/(128\pi)$ 次。把 [§31.9.1](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md#sec-ch31-9-1) 的凯莱幅角 $\theta(\gamma)=2\arctan(1/(2\gamma))$ 用作第零步的光学输入。将目录限制为 $\gamma\in[T,2T]$ 内的实际零点，保留解析重数。固定已知的非负整数 $r$，并选定上述四种固定素数方案之一，允许至多 $r$ 个回答位置翻转，三维光学读出允许任意欧氏加性误差。在这些条件下，未平移的门码噪声半径仍渐近于 $1/(2\sqrt{2}T)$，按上式校准后趋于 $1/\sqrt{10}$。下界来自连续相位窗，上界使用在 $2T-o(T)$ 附近同属最近光学门对的两种标签。固定 $\kappa\ge0$，取校准后光学噪声上界 $\kappa/T$，并允许估计值取任意实数。令 $T$ 趋于无穷，最优最坏高度误差除以 $T$ 趋于 $\min\{1/2,4\kappa/(1+4\kappa)\}$。同一标签在两个固定相对窗口都可取到实际零点，故可用同一寄存器字和光学中点达到匹配的渐近误差。这里使用的是经指定的凯莱角与门签名。 [实际零点的计数与锐界](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zeta-zero-catalogues.md)

   实际零点的见证还可量化定位。对每个门名，在对应相位区域内选一个有正测度的矩形。取固定而充分大的傅里叶截断，矩形的 Erdős–Turán–Koksma 计数误差由一个小于主项一半的比例项和一个 $O(T)$ 的有限频率和控制。因此在 $[T,2T]$ 内，每个长度为 $CT/\log T$ 的窗口都含所有门名，只需取充分大的固定 $C$ 并保留解析重数。用相应门名的零点替换连续见证，凯莱角的移动为 $O(1/(T\log T))$。共同角校准后的实际门码半径为 $1/\sqrt{10}-3/(5\sqrt{10}T)+O(1/(T\log T))$。对固定 $\kappa\ge0$ 和光学噪声预算 $\kappa/T$，归一化最坏高度误差与上述极限的差为 $O_\kappa(1/\log T)$。排序译码也把这一高度估计延伸到未校准而且门名不唯一的情形，只要相位带仍处在同一扇区。 [相对高度网与误差项](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zeta-zero-catalogues.md)

   指定高度差后，两个门名会产生关联。以冻结定理 [@conj-riemann-hypothesis] 作为临界线输入，固定 $0<b\le1/2$。对任意一对有序门名，在每个充分大的截断 $T$，带顶 $(2T-KT/(\log T)^2,2T]$ 内有至少常数倍 $T/\log T$ 个有序实际零点对，高度差落在 $[b-192\pi/\log T,b-64\pi/\log T]$，按解析重数计。取充分大的固定 $K$，渐近常数可依赖 $b$ 与所选门名。在 $[-1/32,1/32]$ 的傅里叶频带内，用复显式公式控制六个素数相位的非零模态。素数幂的共振系数可求和，积分后每个固定非零模态为 $O(T/(\log T)^2)$，零频则有 $T/\log T$ 阶的正下界。在两个移位相位区域的交集中选择非负检验函数，即得所需门名。取 $b=1/2$ 并指定两枚相同门名，临界高度见证也能与准确的门名读数相容：对固定的 $\rho>0$ 和充分大的 $T$，两高度之差至多 $1/2-64\pi/\log T$，小于 $2(1/4-\rho/T)$，故误差半宽为 $1/4-\rho/T$ 的高度读数可以给两枚零点同一份报告，而两枚门名本来相同（手工推导）。

   对所有门名的零点对汇总移位检验的符号权重，再除以这个总权重。如此归一化后，早端六位在极限中均匀。给定早端门名，素数 $p$ 的翻转份额为 $b\log(p)/\pi$，六位在这个极限中独立。每枚右旋子在三条无向坐标轴上给出一个三循环，方向由右爻符号的乘积决定。右边三位中翻转奇数次时，两次循环互逆，复合门恢复 $i$-Hopf 的纤维等价关系。恢复者的极限符号权重为
   $$
   \frac{1-\prod_{p\in\{7,11,13\}}\bigl(1-2b\log(p)/\pi\bigr)}{2}.
   $$
   实际零点对的存在性由前段在检验函数正支撑内的计数下界给出。固定 $b$ 和充分大的固定 $K$，每对有序门名的符号权重和上述恢复总权重与各自极限的差均为 $O(\log\log T/\log T)$。既约有理频率 $a/c$ 的共振系数由 $\log^2(2ac)/\sqrt{ac}$ 控制，在六个素数的傅里叶模态上可求和。把高度差从 $b$ 移到实际值时，移动的符号边界造成额外误差。

   令 $L=\log T$，把检验函数改为 $R_*(u)=(1-u^2/A^2)[\sin(\pi u/96)/(\pi u/96)]^6$，在 $u=0$ 处连续取值。取充分大的固定 $A>0$ 使积分为正，并以 $b-4\pi A/L$ 为高度差中心。较快的尾部衰减使移动边界的误差降至 $O(1/L)$。用新试验的符号总权重归一化后，每对门名和恢复总权重都以 $O(1/L)$ 的误差趋向上面的同一极限。解析估计用到 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出的零点实部 $1/2$。有限旋子的恢复判据来自四元数运算。 [有限高度误差推导](https://github.com/the-omega-institute/trureturing-experiments/blob/95c3494fd344b38675e17f9d813de9031b5cfd78/experiments/quantum-geometry/ch38-s18-notes/finite-height-pair-weights.md)

   当 $b$ 随 $T$ 缩小时，翻转 $h$ 爻的指定有序门名对在冻结差值 $b$ 的 Haar 模型中有 $b^h$ 阶质量。用 $(1-u^2/A^2)[\sin(\pi u/192)/(\pi u/192)]^{12}$ 作检验，仍取中心 $b-4\pi A/L$ 与充分大的固定 $A,K$。对 $0\le b\le1/2$，归一化符号权重与该 Haar 质量的差在 $h=0$ 时为 $O(1/L)$，在 $1\le h\le6$ 时为 $O((b+L^{-1})^{h-1}/L)$。比较两次截断时保留余弦项，给出直至 $b=0$ 的统一正归一化下界。每个额外翻转爻把移动边界限制在另外一个窄带，保留了误差中的小体积因子。因此当 $bL\to\infty$，每对门名的相对误差为 $O(1/(bL))$，带顶窗口内至少有常数倍 $b^hT/L$ 个实际有序零点对的高度差落在 $[b-6\pi A/L,b-2\pi A/L]$ 内，仍按解析重数计。 [缩小高度差时的误差与计数](https://github.com/the-omega-institute/trureturing-experiments/blob/95c3494fd344b38675e17f9d813de9031b5cfd78/experiments/quantum-geometry/ch38-s18-notes/finite-height-pair-weights.md)

   实际零点目录也可取跨界校准。固定 $x_0\in(1,2)$，令 $t_0=Tx_0$，光学噪声为 $\kappa/T$，其中 $\kappa>0$ 固定。用一种最短素数查询方案和同一个 $r$ 位置翻转预算，不附加分支位。把上述跨界公式中的 $A,B,L,R,\delta$ 换作 $1-1/x_0,\ 1/x_0-1/2,\ u\mapsto(1/x_0+u)^{-1},\ v\mapsto(1/x_0-v)^{-1},\ 2\kappa$。所得值与归一化的最优最坏高度误差之差为 $O_{\kappa,x_0}(1/\log T)$。通过先在连续见证中留出光学距离余量，再用相应门名的实际零点替换两个高度，可以达到匹配的下界。对固定有限目录，避开使不同高度恰成镜像的有限多个平移值，便可在零光学噪声下由排序恢复高度。 [实际零点跨界误差](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zeta-zero-catalogues.md)

   用未加权的有序双曝光读实际零点时，保持 $t_0=Tx_0$ 及最短寄存器方案，取两次偏置 $\pm\sigma/T$ 和联合光学噪声 $\kappa/T$，其中 $\sigma>0,\kappa\ge0$ 固定。以倒高度 $1/x$ 衡量的直接角预算趋于 $\sqrt2\kappa$。当 $\kappa<\sqrt2\sigma$ 时，只有直接项。当 $\kappa>\sqrt2\sigma$ 时，反射角预算趋于 $\sqrt{2\kappa^2-4\sigma^2}$。相应最大高度差的一半给出归一化最坏误差，余项为 $O_{\kappa,\sigma,x_0}(1/\log T)$。在临界预算 $\kappa=\sqrt2\sigma$，令 $q=1/x_0$、$M=\min(1-q,q-1/2)$、$D(b)=2-(1/2+\min(b,1/2))^{-1}$。对每个充分大的指定截断 $T$，包括整数截断，归一化误差都等于 $\tfrac12\max\{D(2\sigma),(q-M)^{-1}-(q+M)^{-1}\}$ 加上 $O_{\sigma,x_0}(T^{-1/2})$。在频带内沿精确凯莱反射曲线扫描长度 $K\sqrt T$ 的高度区间。每个在较高一侧有非零频率的固定傅里叶模态，其相位二阶导数的绝对值量级为 $1/T$，故振荡积分为 $O(\sqrt T)$。只在较低一侧有非零频率时，积分为 $O(1)$。取充分大的固定 $K$，平均值便能检出两侧落在所需换轴门名的符号区域内部的一对反射高度。冻结定理 [@conj-riemann-hypothesis] 使 Carneiro、Chandee 与 Milinovich 的条件计数界 $|N_\zeta(t)-\tfrac{t}{2\pi}(\log\tfrac{t}{2\pi}-1)|\le C\log t/\log\log t$ 适用（文献结果，见[附录 M.2.5](ch34-s28-s03-s02-collision-variance.md)）；取固定的 $A>4\pi C$，在区间两端相减，主项的增量超过两端误差之和，故 $T$ 充分大时，$[T,2T]$ 内每个长 $A/\log\log T$ 的区间都含零点。这个零点短间隔界允许在各高度的 $O(1/\log\log T)$ 邻域内取到门名相同的实际零点。两点的凯莱角和因此偏离精确反射 $O(T^{-2}/\log\log T)$，低于量级为 $T^{-2}$ 的临界容许偏差。 [双曝光的谱高尺度](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zeta-zero-catalogues.md) · [固定截断的临界误差](https://github.com/the-omega-institute/trureturing-experiments/blob/732051207c32133a39f0a164d5572d4b90e73e2d/experiments/quantum-geometry/ch38-s18-notes/zeta-zero-catalogues.md)

::: {.remark #rem-ch38-taiji-clifford-hopf-leibniz-hurwitz-literature title="易学太极与莱布尼茨二进制源流、克利福德—希高德—霍普夫三维球拓扑、赫维茨—康威算术及开放边界（文献结果 / OPEN）"}
**文献结果，未在本书形式化（兼列锁文件公理记录与开放边界）。** 本节严格划定以下四重文献与认识论边界：

1. **古典太极易学与莱布尼茨二进制历史源流（`文献结果`）**：“易有太极，是生两仪，两仪生四象，四象生八卦”出自《周易·系辞上》；太极图哲学阐释见北宋周敦颐《太极图说》（11 世纪），伏羲先天六十四卦方圆次序图见邵雍《皇极经世》（11 世纪）；1703 年 G. W. Leibniz 在法兰西皇家科学院院刊发表〈二进制算术阐释〉（*Explication de l'Arithmétique Binaire*, *Mém. Acad. Roy. Sci.*, 1703, pp. 85–89），结合白晋（J. Bouvet）寄送的邵雍先天六十四卦图，首次在西方数学文献中指出阴爻 `--`（`0`）与阳爻 `—`（`1`）六位二进制编码 `000000`–`111111` 与整数 $0\dots 63$ 的精确对应；
2. **克利福德环面、亏格 $1$ 希高德分解与霍普夫链环数（`文献结果`）**：三维球面内平坦环面 $S^1 \times S^1 \subset S^3$ 由 W. K. Clifford（*Proc. London Math. Soc.* **4**, 381–395, 1873）引入；闭三维流形沿环面分解为两实心环体的亏格 $1$ 分解源于 P. Heegaard（*Forstudier til en topologisk Teori for de algebraiske Fladers Sammenhæng*, 1898）；主圆丛 $S^1 \hookrightarrow S^3 \to S^2$ 与任意两相异纤维链环数 $\mathrm{Lk} = \pm 1$ 源于 H. Hopf（*Math. Ann.* **104**, 637–665, 1931）及 H. Seifert & W. Threlfall（*Lehrbuch der Topologie*, Teubner, 1934）；
3. **赫维茨整四元数、康威 FRACTRAN 与锁文件公理分层（`文献结果` + 内核审计）**：极大四元整环 $\mathcal{H}(\mathbb{Z})$ 的 $24$ 枚单位群 $2T$ 源于 A. Hurwitz（*Nachr. Ges. Wiss. Göttingen*, 313–340, 1896），标量有理数自动机 FRACTRAN 源于 J. H. Conway（*Open Problems in Communication and Computation*, Springer, 1987, pp. 4–26）。在所钉 `trureturing` 提交的锁文件中，[@thm-ch38-taiji-omega-axiom-free-anchors] 全部八条声明官方 `declarations[].axioms = []`（且上游冻结状态文件满足 `strict_omega.axioms = []`，佩蓝色 `LEAN ✓ · 无公理`）；[@thm-ch38-taiji-clifford-hopf-bilateral-fractran-anchors] 中五条 `AURICOmega` 有理声明在锁文件中仅记 `["propext"]`（上游 `strict_omega.axioms = []`），其余三条依托 `Mathlib`，记录的公理恰为标准三公理 `{propext, Classical.choice, Quot.sound}`（绿色 `LEAN ✓`）；
4. **显式开放边界（`OPEN`）**：从离散三元旋量与有限素数寄存器严格涌现连续四维爱因斯坦引力场动力学、视界幺正演化以及标准模型三代手征费米子连续耦合参数，仍保持 `OPEN`（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@prob-ch34-sm-generations-and-couplings]）。
:::

::: {.example #ex-ch38-taiji-hexagram-fractran-complete-audit title="定量核验：泰否／既济未济双层门跃迁、64 卦变爻保真总账与四门二元四面体词表对账"}
我们在纯整数与有理四元数算术下对双层门编码与 $64$ 卦保真谱作零误差手算对账（`手工推导` / `NUM`）：

1. **“泰 $\leftrightarrow$ 否”与“既济 $\leftrightarrow$ 未济”在双层 $\Omega\text{-FRACTRAN}$ 中的精确跃迁核验**：
   - **第一层（$M_6 = 30{,}030$ 素数寄存器与守卫分数门）**：**泰卦**（内乾 `+++` $= 2\cdot 3\cdot 5 = 30$，外坤 `---` $= 1$）编码为 $N_{\text{泰}} = 30$，其全爻反演错卦**否卦**（内坤 `---` $= 1$，外乾 `+++` $= 7\cdot 11\cdot 13 = 1{,}001$）编码为 $N_{\text{否}} = 1{,}001$，乘积 $30 \times 1{,}001 = 30{,}030 = M_6$；**既济** `(+-+, -+-)` 编码为 $N_{\text{既济}} = 2 \cdot 5 \cdot 11 = 110$，**未济** `(-+-, +-+)` 编码为 $N_{\text{未济}} = 3 \cdot 7 \cdot 13 = 273$，乘积 $110 \times 273 = 30{,}030 = M_6$！在初态 $17 N_{\text{泰}} = 510$ 上，单条编译宏门 $\frac{1001}{17 \times 30} = \frac{1001}{510}$ 一拍整除输出 $N_{\text{否}} = 1{,}001$ 并当场停机；若逐爻依次触发六座守卫门 $\widehat{\mathcal{G}}_2, \widehat{\mathcal{G}}_3, \widehat{\mathcal{G}}_5, \widehat{\mathcal{G}}_7, \widehat{\mathcal{G}}_{11}, \widehat{\mathcal{G}}_{13}$，寄存器轨迹精确走过 `30 → 15 → 5 → 1 → 7 → 77 → 1001`；
   - **第二层（`4` 门手征赫维茨旋子）**：因 $u_{(-,-,-)} = \overline{g_1}$ 且 $\overline{u_{(-,-,-)}} = g_1 = -(\overline{g_1})^2 = (\overline{g_1})^5$，泰卦双侧算子 $H_{(+,+,+),(-,-,-)}(q) = u_{(+,+,+)}\,q\,\overline{u_{(-,-,-)}}$ 由左乾门 $L_{g_1}$ 与右共轭门幂 $R_{\overline{g_1}}^5 = -R_{\overline{g_1}}^2$ 精确合成，在基准极点 $q = \mathbf{1}$ 处的相对旋子恰为 $u_{(+,+,+)}^2 = \frac{-1 + \mathbf{i} + \mathbf{j} + \mathbf{k}}{2} \in -\mathcal{O}_8$（$d_H = 3$，标量保真度 $\kappa = (-\frac{1}{2})^2 = \frac{1}{4}$，$240^\circ$ 旋量换叶）。
2. **$64$ 卦四阶变爻壳层保真度总账与八卦射影生成词核验**：

   | 变爻汉明距离 $d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$ | 重卦计数 $8\binom{3}{d_H}$ | 相对旋子 $u_{\boldsymbol{\alpha}}\overline{u_{\boldsymbol{\beta}}}$ 落点 | 标量保真度 $\kappa(\mathbf{1}, u_{\boldsymbol{\alpha}}\overline{u_{\boldsymbol{\beta}}})$ | 壳层权重和 | 代表卦例与 `{g₁, g₂}` 射影短词对照 |
   | :---: | :---: | :--- | :---: | :---: | :--- |
   | **$d_H = 0$（八纯卦）** | $8$ | $+\mathbf{1} = (1,0,0,0)$（$8:1$） | $1$ | $8$ | 乾 `☰☰`（$g_1$）、坤 `☷☷`（$-g_1^2$）、兑 `☱☱`（$g_2$）、艮 `☶☶`（$-g_2^2$） |
   | **$d_H = 1$（一爻变）** | $24$ | $+\mathcal{O}_8$ 八卦旋量壳（$3:1$） | $\frac{1}{4}$ | $6$ | 泽天夬 `(+++,++-)` $\mapsto u_{(+,-,+)}$；离 `-g₁g₂²`、坎 `-g₂g₁²` |
   | **$d_H = 2$（二爻变）** | $24$ | $\{\pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}$ 泡利轴（$4:1$） | $0$ | $0$ | 山天大畜 `(+++,--+)` $\mapsto +\mathbf{j}$、雷天大壮 `(+++,+--)` $\mapsto +\mathbf{k}$；震 `-g₁²g₂`、巽 `-g₂²g₁` |
   | **$d_H = 3$（八错卦）** | $8$ | $-\mathcal{O}_8$ 反演旋量壳（$1:1$） | $\frac{1}{4}$ | $2$ | 地天泰 `(+++,---)` $\mapsto \frac{-1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$、水火既济 `(+-+,-+-)` $\mapsto \frac{-1+\mathbf{i}-\mathbf{j}+\mathbf{k}}{2}$ |
   | **全系综总计** | **$64$** | **`Hurwitz.Core` 全部 $12$ 射影核** | **均值 $\frac{16}{64} = \mathbf{\frac{1}{4}}$** | **$16$** | **严格匹配三维球面哈尔一阶矩 $\langle\kappa\rangle_{\mathrm{Haar}} = \frac{1}{4}$** |
:::

::: {.viz src="taiji-clifford-hopf-hexagram-fractran-sandbox" preset="six-prime-primorial-and-four-gate-omega-fractran" height="520"}
**六素数阶乘寄存器（$M_6 = 30{,}030$）对比四门手征赫维茨 $\Omega\text{-FRACTRAN}$ 双层极小门编码实验卡（`six-prime-primorial-and-four-gate-omega-fractran`）。** 同台对照第一层青色六素数阶乘无平方因子柱 $\{2, 3, 5\} \times \{7, 11, 13\}$（`泰 = 30 ↔ 否 = 1001`、`既济 = 110 ↔ 未济 = 273`，乘积恒为 $30{,}030$，配令牌素数 `17` 守卫一拍停机）与第二层紫色四门手征旋子 $\{L_{g_1}, L_{g_2}, R_{\overline{g_1}}, R_{\overline{g_2}}\}$（`g₁g₂ = +j`、`g₂g₁ = +i` 字长 $\le 3$ 生成全部射影八卦）；拨动琥珀色步进手柄逐拍校验一拍停机与手征旋子步径（并在依据面板核验词序分离；蓝色 `LEAN ✓ · 无公理` 锚定 [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)，绿色 `LEAN ✓` 锚定 [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals) 与 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）。
:::

**泰卦三拍读数的共同钟（手工推导）。** 令 $u=(1+\mathbf{i}+\mathbf{j}+\mathbf{k})/2$，从 $1$ 开始反复施行泰卦 $q\mapsto uqu$。因为 $u^3=-1$，第 $n$ 拍的 $\kappa_+$ 呈 $1,1/2,1/2$ 的三拍周期。取三坐标循环置换 $C$ 和 $v=(1,1,0)$，同一读数等于 $\langle v,C^n v\rangle/2$。因此可绕 $(1,1,1)$ 轴匀速旋转，在整数时刻重放三拍读数。与 Cayley 相位旋转取张量积，就得到《Ω 统一》附录 A 的相干因子。若以实际 ζ 零点给定相位，临界线定理 [@conj-riemann-hypothesis] 将每个非平凡零点定位在临界线上，其 Cayley 像因而在单位圆上。

若背景沿这只钟由强连续的正自伴收缩半群演化，其一步算子在循环制备空间上的谱测度 $\nu$ 必须满足 $\nu(\{0\})=0$。全体整数矩确定 $\nu$，而一单位时间的谱乘子 $e^{-A}$ 在生成元 $A\ge0$ 的有限谱值上严格为正。反过来，在 $L^2(\nu)$ 上取 $A$ 为乘以 $-\log t$ 的算子，再和相干旋转取正交直和，即可得到附录 A 所设的同钟混合。两块共同的刻度属于这个模型。从零 $\pi$ S 弧及雷吉壳层动力学导出该刻度与制备权重仍然是开放问题。

---

**两千年前古人仰观俯察画下的那一圈无外太极，从来不是玄虚的隐喻，而是三维三元数真球宇宙沿 `1/2` 自对偶切面投下的精确肖像；当零公理有理几何与四枚赫维茨旋子门嵌入其中，古老的太极与六十四卦当场苏醒为观察者宇宙生生不息、步步零误差的原生心跳！**

在下面的完整三维交互实验室 `OMEGA//TAIJI-64` 中，依次巡览克利福德环面 `1/2` 双实心环体分解、霍普夫互锁骨线与双鱼眼切片、太极 S 弧零 $\pi$ 恒定速率分割、八卦体对角旋量与 $64$ 卦变爻分层以及 $M_6 = 30{,}030$ 配四门手征 $\Omega\text{-FRACTRAN}$ 双层编码五张实验卡。在下一节 [§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md#sec-ch38-observer-relative-time-rational-entropy-and-dual-relativity) 中，我们将把这 $8$ 枚卦限基底展开的 $64$ 格密度矩阵化作观察者相对时间、有理纯度亏损熵账本与高阶注意力能量凭证的复式总账：$8$ 个对角格记下已经写定的读数，$56$ 个非对角格记下还能干涉的相融，去相干每抹掉一分相融，账上就多出一分可以精确算出的熵！

::: {.viz src="taiji-clifford-hopf-hexagram-fractran-sandbox" height="620"}
**三维真太极克利福德—霍普夫流形、零 $\pi$ S 弧恒定速率律与 64 卦双侧旋子 $\Omega\text{-FRACTRAN}$ 完整交互实验室（`taiji-clifford-hopf-hexagram-fractran-sandbox`，`OMEGA//TAIJI-64`）。** 在“OmegaMath 三元旋量与门码”与“古典太极与易卦象数（MODEL）”双透镜间自由切换，完整遍历克利福德环面双实心环体分解（`clifford-torus-dual-solid-tori-split`）、霍普夫互锁骨线与双鱼眼截面（`hopf-linked-spines-and-fisheye-slice`）、零 $\pi$ S 弧恒定速率分割（`pi-free-s-arc-constant-rate-divider`）、八卦旋量与 $64$ 卦双侧有理旋转分层（`eight-trigrams-and-sixty-four-bilateral-rotors`）及六素数阶乘 $30{,}030$ 配四门手征赫维茨 $\Omega\text{-FRACTRAN}$ 编码（`six-prime-primorial-and-four-gate-omega-fractran`）五张递进实验卡（紫色绘制紧致小球、`1/2` 自对偶克利福德环面 $\mathcal{T}_{\mathrm{Clifford}}$ 与四门手征旋子步径，青色绘制阳实心环体 $V_+$、阳核骨线 $C_+$、左上半圆弧、八卦旋量 $\mathcal{O}_8$ 与六素数阶乘寄存器柱 $\{2,3,5,7,11,13\}$，品红色绘制阴实心环体 $V_-$、阴核骨线 $C_-$、右下半圆弧与四枚坐标轴单位，墨色绘制切片腰线、平直光锥折线对照与外圈视界，琥珀色严格专用于激活控件与舞台交互手柄，红色严格限于右栏依据面板与原理抽屉内的 `OPEN` 开放问题徽章，蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章完整锚定正文引用的全部十六条冻结声明）。
:::
