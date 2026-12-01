# E.8.1.7 $\mathrm{SU}(2)$ 弦图增益的重构界 {#sec-appe-chordal-su2-sharp-bounds}

把有向棱上的增益看作单位四元数，沿两条棱输运时必须按顺序相乘。若每个有序三角形的两棱输运与直接输运相差至多 $\delta$，能否给所有顶点选定局部标架，使每条棱上的重构误差都受同一个常数控制？任意有限连通弦图都可取系数 $\frac{434}{125}=3.472<\frac72<4$，改进了 [@thm-appe-chordal-uniform-gain-potential] 的通用群值上界。小缺陷和小团数还允许利用球面上的局部几何，给出更紧的界。

以下以 $U$ 记实四元数代数 $\mathbb H$ 中的单位四元数群，即 $\{q\in\mathbb H:\|q\|=1\}$，并将其视作 $\mathrm{SU}(2)$。其距离是单位球面上的圆度量 $d(q,r)=\arccos(\operatorname{Re}(q\bar r))$，值域为 $[0,\pi]$。左右乘单位四元数均保持此距离。

## E.8.1.7.1 增益、三角缺陷与势

::: {.definition #def-appe-chordal-su2-skew title="反对称增益" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2Skew"}
设 $V$ 为任意类型，$G$ 为 $V$ 上的简单图，$g:V\times V\to U$。称 $g$ 在 $G$ 上反对称，若对任意相邻的有序点对 $(u,v)$，都有 $g(v,u)=g(u,v)^{-1}$。
:::

::: {.definition #def-appe-chordal-su2-triangle-bound title="三角缺陷界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2TriangleBound"}
设 $V$ 为任意类型，$G$ 为 $V$ 上的简单图，$g:V\times V\to U$，$\delta\in\mathbb R$。称 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$，若对任意 $u,v,w\in V$，只要 $uv,vw,uw$ 都是棱，就有 $d(g(u,v)g(v,w),g(u,w))\le\delta$。
:::

::: {.definition #def-appe-chordal-su2-fits title="势的拟合误差界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.SU2Fits"}
设 $V$ 为任意类型，$G$ 为 $V$ 上的简单图，$g:V\times V\to U$，$p:V\to U$，$r\in\mathbb R$。称 $p$ 在 $G$ 上以误差至多 $r$ 拟合 $g$，若对任意相邻的有序点对 $(u,v)$，都有 $d(g(u,v),p(u)^{-1}p(v))\le r$。
:::

## E.8.1.7.2 任意团数的重构

::: {.theorem #thm-appe-chordal-su2-global title="有限连通弦图上的统一重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_global_sharp"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的连通简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $\delta\ge0$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\frac{434}{125}\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-global}
**从影团到球冠。** 以根顶点到各点的距离分层。取某层及其以上的一个连通分支，其在前一层的邻点称为它的影集，弦性保证影集成团。首层以根为锚，更高层的每个影团在再往前一层有一个共同相邻的锚点。对同一分支中的新顶点 $x$，从锚点 $a$ 经各个前驱 $i$ 得到候选值 $q_i=g(a,i)g(i,x)$，重合时用单位增益。以锚点为基准的前驱间增益为 $h_{ij}=g(a,i)g(i,j)g(a,j)^{-1}$。三角条件分别控制 $h_{ij}$、$q_i^{-1}h_{ij}q_j$ 和 $h_{ij}h_{jk}h_{ki}$ 到单位元的距离。

**从环量到半径。** 以凸组合权重 $w_i$ 构成四元数 Hermitian 矩阵 $M_{ij}=\sqrt{w_iw_j}\,h_{ij}$。将其视作实内积空间上的自伴算子，用特征值的一、二、三阶矩控制 Rayleigh 商，其中三阶矩由三角环量的实部控制。当 $0\le\delta<\arccos(9/16)$ 时，若原点在候选值的凸包内，Carathéodory 定理可将见证缩到至多 $5$ 个候选值。谱矩估计排除这个见证，故候选值同在一个开半球内。凸包中离原点最近的点非零，归一化后即为所用球冠的中心。对 $0\le\delta\le4/5$，候选值直径至多为 $2\delta$，球面 Jung 估计给出半径 $R=\arccos\sqrt{(3\cos^2\delta-1)/2}$。在较大的缺陷区间，最近点由至多 $4$ 个接触点的凸组合给出，谱估计给出最近点范数的余弦下界。所用闭式为

$$
H(t)=\frac{(1+2t)(1-3t-3t^2)}{\sqrt{1-2t-2t^2}}.
$$

当 $0\le t\le1/4$、$4t^2+4t-1\ge0$ 且 $1-6t^2-4t^3\le\cos\delta$ 时，可用经认证的 $0<s\le H(t)$ 取球冠半径 $R=\arccos s$。

**从球冠到棱。** 沿共同锚点传递标架，再用球冠中心赋予各顶点势值。跨层棱的两端通过一条共同的候选输运比较，误差至多为 $2R$。同层相邻点的前驱集因弦性而彼此包含，较小集合中的候选值经棱输运后与较大集合中的对应值相距至多 $\delta$，且两组对应候选使用同一个前驱间增益矩阵。令 $K=434/125$。第一区间 $0\le\delta\le4/5$ 以凸包投影比较同层中心。$\delta\le1/2$ 时直接使用三角函数估计，$[1/2,4/5]$ 上使用 $15$ 个有理子区间的证书，得到全棱误差至多 $3\delta$。第二区间 $4/5<\delta$ 且 $K\delta\le\pi$ 用 $22$ 个有理子区间的证书控制 $2R$。在同层，共同矩阵的三个 Rayleigh 商下界迫使三个单位列向量在同一条四元数特征线上都有足够大的投影。若中心间距超过 $K\delta$，对应列向量的配对将违反这些投影所允许的重叠界。两组证书都用有理端点与正弦、余弦的交错级数界核对不等式。最后，$K\delta>\pi$ 时，由球面的直径界可直接取常值势。反向棱由增益取逆及距离的双不变性得到同一界。完整证明由 Lean 内核检查。
:::

## E.8.1.7.3 小缺陷时的逐点扩展

在反向完美消去序中插入顶点 $a$ 时，已插入的邻点成团。每个邻点 $i$ 给出一个正好拟合棱 $ia$ 的候选值 $p(i)g(i,a)$。若旧棱误差至多为 $r$，则由两侧乘法的等距性和三角不等式，任意两个候选值相距至多 $\delta+r$。因此只要每次能找到半径 $r$ 的球冠，便可把其中心赋给 $a$ 并保留旧势值。没有旧邻点时可取单位元。反向棱也满足同一误差界。

::: {.theorem #thm-appe-chordal-su2-small-two title="缺陷至多为 $\pi/6$ 时的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_small_defect_two"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $0\le\delta\le\pi/6$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。则存在势 $p:V\to U$，在 $G$ 上以误差至多 $2\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-small-two}
取 $r=2\delta$。候选值两两相距至多 $3\delta\le\pi/2$，故其内积非负，凸包避开原点。实维数为 $4$ 的球面 Jung 界给出中心与每个候选值的内积至少为 $\sqrt{(1+3\cos(3\delta))/4}$。倍角及三倍角公式将所需的平方差化为 $(1-c)(4c+1)(4c^2-3)/4$，其中 $c=\cos\delta\ge\sqrt3/2$。平方差非负，故该内积下界至少为 $\cos(2\delta)$，逐点扩展保持误差界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-chordal-su2-small-eight-fifths title="缺陷至多为 $1/10$ 时的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_su2_gain_potential_small_defect_eight_fifths"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $0\le\delta\le1/10$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\frac85\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-small-eight-fifths}
取 $r=\frac85\delta$，则候选值直径至多为 $r+\delta=\frac{13}{5}\delta\le\pi/2$。倍角公式把球面 Jung 界所需的平方比较化为 $\frac32\sin^2(\frac{13}{10}\delta)\le\sin^2(\frac85\delta)$。用 $\sin x\le x$ 估计左边的正弦，用 $\sin x\ge x-x^3/6$ 估计右边的正弦。常数满足 $\sqrt{3/2}\cdot\frac{13}{10}\le\frac{637}{400}\le\frac{14936}{9375}$，且由 $\delta\le1/10$ 得 $\frac{14936}{9375}\delta\le\sin(\frac85\delta)$。这给出所需的球冠半径，且在 $\delta=0$ 时仍适用。完整证明由 Lean 内核检查。
:::

## E.8.1.7.4 小团数时的重构

若每个团至多有 $k$ 个顶点，插入点及其旧邻点组成的团使候选值至多有 $k-1$ 个。只要候选值至多有 $4$ 个，就总能找到闭半球容纳它们。取其所在仿射空间的一个单位法向量，选定符号使各候选值在此方向上共同的内积非负。加上三角缺陷条件，候选值较少时还能收紧这个半径。

::: {.theorem #thm-appe-chordal-su2-clique-three title="团大小至多为三的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueThree_su2_gain_potential_min"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $\delta\ge0$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。若每个在 $G$ 中成团的有限顶点集至多有 $3$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\min(\delta,\pi/2)$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-three}
若 $\delta<\pi/2$，取 $r=\delta$。至多 $2$ 个候选值相距至多 $2\delta<\pi$，取最短球面弧的中点即可使两个距离都至多为 $\delta$。单个候选值可直接取作势值。若 $\delta\ge\pi/2$，可用闭半球中心逐点扩展，等号处同样成立。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-chordal-su2-clique-four title="团大小至多为四的重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFour_su2_gain_potential_two"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。设 $\delta\in\mathbb R$ 且 $\delta\ge0$，并假设 $g$ 在 $G$ 上的三角缺陷至多为 $\delta$。若每个在 $G$ 中成团的有限顶点集至多有 $4$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $2\delta$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-four}
当 $\delta\le\pi/5$ 时，至多 $3$ 个候选值的球面 Jung 界给出半径 $2\delta$。当 $\pi/5<\delta<\pi/4$ 时，以候选凸包最近点的权重构成四元数 Hermitian 矩阵，候选值不足时用重复点补足。谱的一、二阶矩分别为 $1$ 和 $1$，三角环量给出三阶矩下界 $1-2(1-c)/9$，其中 $c=\cos\delta$。旧棱误差和三角缺陷给出两个 Rayleigh 商的下界。用 $\sqrt{2}/2\le c\le5/6$ 的统一端点估计比较这些矩与 Rayleigh 商，排除最近点范数小于 $\cos(2\delta)$，于是可把最近点归一化为所需的中心。到 $\delta=\pi/4$ 及以后，闭半球的半径 $\pi/2$ 已至多为 $2\delta$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-chordal-su2-clique-five title="团大小至多为五的闭半球重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFive_su2_gain_potential_half_pi"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。若每个在 $G$ 中成团的有限顶点集至多有 $5$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\pi/2$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-five}
每次插入至多有 $4$ 个候选值，其仿射包的维数至多为 $3$，故可用上述闭半球的法向量作势值。逐点扩展只用团数限制和反向增益的取逆规则，全程无需约束三角缺陷。完整证明由 Lean 内核检查。
:::

## E.8.1.7.5 现有界与待形式化的估计

最优通用系数仍待确定。本节未确认的估计包括系数 $3.44569$ 的通用上界，以及路径四次幂 $P_{2000}^4$ 上的有限曲率系数下界 $1.241>\sqrt{3/2}$。团大小分别至多为 $5$ 和 $6$ 时的系数上界 $\pi/\arccos(1/3)$ 与 $2\arccos(-1/4)/\arccos(1/6)$，以及宽度 $4$ 路径幂族的切空间下界，见[附录 E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2)。

## 共用一个三角面的四面体 {#sec-appe-round-tetrahedra-common-face}

**书面推导。** 对 $m\ge1$，在三角形 $012$ 外添 $m$ 个顶点，各自与 $0,1,2$ 相连，新顶点之间没有边，所得图记为 $F_m$。这 $m$ 个四面体在公共面的三条边上使用同一组增益。以所有三角形的最大缺陷为 $e$，记 $C(F_m)=\sup_{e>0}R/e$。若只取 $012$ 上完整回路增益为单位元的赋值，则记为 $C_{\rm flat}(F_m)$。此时

$$
 C(F_m)<1,\qquad C_{\rm flat}(F_m)<\tfrac34\quad(m<\infty),\qquad
 \lim_{m\to\infty} C(F_m)=1,\qquad
 \lim_{m\to\infty} C_{\rm flat}(F_m)=\tfrac34 .
$$

通过共同左乘固定 $x_0=1$。对公共顶点势 $x_i$，置 $h_i=x_i g_{i,i+1}x_{i+1}^{-1}$，下标按模三计算。私有顶点 $a$ 的三个中心为 $c_i=x_i g_{ia}$，相应三角形的余弦为 $\operatorname{Re}(h_i c_{i+1}c_i^{-1})$。在 $a$ 处能实现的最大最小余弦等于 $\operatorname{dist}(0,\operatorname{conv}\{c_0,c_1,c_2\})$。事实上，若 $p$ 是凸包中离原点最近的点，则对任意单位向量 $z$，有 $\min_i z\cdot c_i\le z\cdot p\le |p|$。当 $p\ne0$ 时，由 $(c_i-p)\cdot p\ge0$ 可知 $p/|p|$ 达到此上界。当 $p=0$ 时，在 $\mathbb R^4$ 内取垂直于三个中心的单位向量即可。给定公共势后，各私有顶点可独立拟合。

**有限页时的严格界。** 记公共回路增益的角度为 $\phi$，取其角度为 $\phi/3$ 的立方根 $q$。递推 $x_{i+1}=q^{-1}x_i g_{i,i+1}$，恰好给出三个相同的残差 $h_i=q$ 并回到 $x_0=1$。公共边的误差均至多为 $\pi/3$。

**$m$ 页的绝对半径界。** 存在绝对常数 $c>0$，使每个 $F_m$ 赋值均满足 $R\le\pi/2-c/\sqrt m$。固定 $x_0=1$，在单位四元数球面上独立均匀地选取 $x_1,x_2$，先考察一页。由右乘不变性，中心 $c_1,c_2$ 也是独立均匀点，而 $c_0$ 固定。记 $\theta=d(c_0,c_1)$，令 $Z$ 为 $c_2$ 到 $c_0,c_1$ 所张实平面的欧氏距离，该平面几乎必为二维。给定 $c_1$ 后，$Z^2$ 在 $[0,1]$ 上均匀分布。事实上，在适应该平面的标准正交坐标下，参数化 $(\cos t\cos a,\cos t\sin a,\sin t\cos b,\sin t\sin b)$ 的体积密度正比于 $\sin t\cos t$，其中 $0\le t\le\pi/2$ 且 $Z=\sin t$。又因 $\theta$ 在 $[0,\pi]$ 上的密度为 $2\sin^2\theta/\pi$，有 $\mathbb E[(\sin\theta)^{-2}]=2$。故三个中心所张平行六面体的体积 $V$ 满足

$$
 V=\sin\theta\,Z,\qquad
 \Pr(V<\varepsilon)\le\mathbb E\!\left[\frac{\varepsilon^2}{\sin^2\theta}\right]
 =2\varepsilon^2 .
$$

以 $c_0,c_1,c_2$ 为列的矩阵，其奇异值记为 $\sigma_1\ge\sigma_2\ge\sigma_3$。三者乘积为 $V$，平方和为 $3$，故 $\sigma_1\sigma_2\le3/2$。任一凸组合的权重向量模长至少为 $1/\sqrt3$，因而凸包距原点至少为 $2V/(3\sqrt3)$，这也是最优私有余弦的下界。

以将公共边误差三等分的两个势为中心，各取半径为 $\pi/24$ 的球面球，其归一化体积均为 $b>0$。在两球之积内，公共边误差至多为 $\pi/3+2(\pi/24)=5\pi/12$。该乘积集的概率为 $b^2$。取 $\varepsilon=b/(2\sqrt m)$，所有页中事件 $V<\varepsilon$ 的并集概率至多为 $2m\varepsilon^2=b^2/2$。因此乘积集内存在同一对公共势，使每页均有 $V\ge\varepsilon$。各私有顶点独立拟合，再用 $0\le u\le1$ 时的 $\arccos u\le\pi/2-u$，所需常数可取 $c=\min\{\pi/12,b/(3\sqrt3)\}$。在临界缺陷 $e=\pi/2$ 处，即得 $R/e\le1-2c/(\pi\sqrt m)$。

当 $0<e<\pi/2$ 时，将 $0$ 的辐条规范化为单位增益，写 $g_{12}=A=\exp(I\phi)$，其中 $\phi\le e$。若 $x_1=x_2=1$，则一页的中心为 $1,y_1,y_2$，有 $\operatorname{Re}y_j\ge\cos e$、$d(y_1,Ay_2)\le e$，私有顶点所需半径至多为 $e$。取等要求存在实部为 $\cos e$ 且虚部为零的凸组合。只有 $y_1,y_2$ 能参与，两者的实部均为 $\cos e$，虚部等长反向。因而 $d(y_1,y_2)=2e<\pi$。在 $d(y_1,y_2)\le d(y_1,Ay_2)+\phi\le2e$ 中取等，迫使 $\phi=e$ 且 $Ay_2$ 为唯一中点 $1$。也就是说 $y_1=A$、$y_2=A^{-1}$。

**给定锐角缺陷上界时的一致拟合。** 对每个 $0<E<\pi/2$，存在 $\delta(E)>0$，使得任意页数 $m$ 下，$F_m$ 上所有缺陷至多为 $E$ 的赋值均满足 $R\le E-\delta(E)$。在中心规范下，经过共同共轭，可将 $A=g_{12}=\exp(I\phi)$ 的单位纯虚轴取为固定的 $I$，其中 $0\le\phi\le E$。所有满足 $\operatorname{Re}y_i\ge\cos E$、$d(y_1,Ay_2)\le E$ 的单页数据 $(\phi,y_1,y_2)$ 构成紧集。由上面的中点论证，当 $x_1=x_2=1$ 时，使私有顶点所需半径达到 $E$ 的数据只有 $\phi=E$、$y_1=\exp(IE)$、$y_2=\exp(-IE)$。

令 $s=\tfrac12\sin E$。满足 $\operatorname{Im}y_1\cdot I>s$、$\operatorname{Im}y_2\cdot I<-s$ 的子集是该取等点的开邻域。取 $x_1=\exp(-It)$、$x_2=\exp(It)$。在整个邻域内采用私有势 $1$，则两个移动后的中心的实部均至少为 $\cos E\cos t+s\sin t$，对充分小的 $t>0$ 该值严格大于 $\cos E$。在紧的补集上，最小私有半径连续，故与 $E$ 之间原有一致余量 $\delta_0>0$。移动公共势至多使该半径增加 $t$。选取同一个满足上述条件的 $t<\min(\delta_0/2,E/3)$。三个公共边误差为 $t,|\phi-2t|,t$，其最大值至多为 $\max(2t,E-2t)<E$。这三处一致余量给出对所有可能页同时有效的 $\delta(E)$。

为控制小缺陷，设三个单位中心间的距离都至多为 $t<2\pi/3$。展开任一权重为 $\lambda_i$ 的凸组合的模长平方，用 $\sum_i\lambda_i^2\ge1/3$，得凸包距原点至少为 $\sqrt{(1+2\cos t)/3}$。因此所需半径至多为

$$
 U(t)=\arcsin\!\left(\frac{2}{\sqrt3}\sin(t/2)\right).
$$

在公共边误差三等分的拟合中，由 $d(c_i,h_i c_{i+1})\le e$ 得 $d(c_i,c_{i+1})\le e+\phi/3\le4e/3$。故 $\limsup_{e\downarrow0}R/e\le4/(3\sqrt3)<1$。若公共面平坦，可取所有 $h_i=1$，从而 $e<2\pi/3$ 时 $R\le U(e)$。比值 $U(e)/e$ 从 $1/\sqrt3$ 严格递增至 $3/4$。事实上，$U(0)=0$，且记 $b=2/\sqrt3$ 后有 $U''(e)=b(b^2-1)\sin(e/2)/(4(1-b^2\sin^2(e/2))^{3/2})>0$。对 $e\ge2\pi/3$，使用 $R<\pi/2$。对这两类赋值，缺陷有正下界的增益集均为紧集，其上 $R/e$ 连续。结合小缺陷估计，逐个赋值的严格界就给出每个固定有限图上的严格系数界。

**使系数趋于 $1$ 的页。** 全图固定使用公共增益 $g_{01}=g_{02}=1$、$g_{12}=I$。任给一对公共边误差全小于 $\pi/2$ 的势 $x_1,x_2$，写 $h_i=a_i(1+u_i)$，其中 $a_i>0$ 为实数，$u_i$ 为纯虚四元数。乘积 $h_0h_1h_2$ 的实部为零，由四元数乘法得

$$
 1=S+D,\qquad S=\sum_{i<j}u_i\cdot u_j,\qquad D=\det[u_0,u_1,u_2].
$$

令 $V=[u_0,u_1,u_2]$，矩阵 $H$ 的对角元为零，非对角元都为 $1/2$，置 $B=VHV^T$。有 $\operatorname{tr}B=S$、$\det B=D^2/4$，且 $H$ 的特征值为 $1,-1/2,-1/2$。若 $V$ 奇异，则 $\operatorname{tr} B=1$，而 $B$ 的二次型至多有一个正特征值，故最大特征值至少为 $1$。若 $V$ 可逆，则由合同变换知 $B$ 的特征值可写为 $\lambda,-\mu,-\nu$，其中 $\lambda,\mu,\nu>0$。若 $\lambda<1$，则

$$
 1=S+D\le\lambda-\mu-\nu+2\sqrt{\lambda\mu\nu}
 \le\lambda+2(\sqrt\lambda-1)\sqrt{\mu\nu}<1 .
$$

故存在单位纯虚四元数 $J$ 使 $J^TBJ\ge1$。令 $p_i=-u_i\cdot J$，选 $J$ 的符号使 $\sum_i\arctan p_i\ge0$。普通复数乘积 $\prod_i(1+\mathrm i p_i)$ 的实部为 $1-\sum_{i<j}p_i p_j=1-J^TBJ\le0$。三个主辐角之和属于 $[0,3\pi/2)$，因此至少为 $\pi/2$。故 $b_i=\pi/2+\arctan p_i$ 均在 $(0,\pi)$ 内，且总和至少为 $2\pi$。取 $\beta_i=2\pi b_i/\sum_j b_j$，令

$$
 c_0=1,\qquad c_1=\exp(J\beta_0),\qquad
 c_2=\exp(J(\beta_0+\beta_1)),\qquad g_{ia}=x_i^{-1}c_i .
$$

相邻圆弧间隔 $\beta_i\le b_i<\pi$，且总和为 $2\pi$，故三个中心的凸包含原点，在这对公共势下这一页所需的最小半径为 $\pi/2$。新增三角形的余弦为 $a_i(\cos\beta_i+p_i\sin\beta_i)\ge0$，因为 $0\le\beta_i\le\pi/2+\arctan p_i$。公共面自身的缺陷恰为 $\pi/2$。

给定 $0<\eta<1/2$，考虑公共边误差至多为 $r=\pi/2-\eta$ 的公共势对所成的紧集，在其中取中心仍属于该集合的 $\eta/2$-网。这里 $S^3\times S^3$ 使用两个球面距离中的较大者。按包含关系极大的分离点集即可构成这样的网，利用半径 $\eta/4$ 的互不相交乘积开球，得点数为 $O(\eta^{-6})$。对每个网点按上述构造加入一页。公共势对移动至多 $\eta/2$ 时，由三角不等式，相应页的最优私有半径改变至多 $\eta/2$。于是紧集内的每对公共势都遇到一页，其代价至少为 $\pi/2-\eta/2$，而紧集外的公共势在某条公共边上的误差已大于 $r$。所得有限图满足 $e=\pi/2$ 且 $R\ge r$。复制页可保持 $e,R$ 不变，故 $C(F_m)$ 趋于 $1$，并有 $1-C(F_m)=O(m^{-1/6})$。

**给定缺陷时的平坦公共面。** 将三条公共边增益都取为 $1$。固定任一 $0<e<2\pi/3$，在缺陷恰为 $e$ 的有限页书图中，最大半径为 $U(e)$，且有有限页构造达到该值。$e\le\pi/2$ 时四页已足够。对每个 $2\pi/3\le e\le\pi$，半径的上确界为 $\pi/2$，有限书图可随页数增加而逼近它。

为构造达到最大值的有限书图，置 $k=\cos e\in(-1/2,1)$、$s_k=\sqrt{(1+2k)/3}=\cos U(e)$。上界已由上面的公共边精确拟合得到。取三个单位四元数 $y_0,y_1,y_2$，使两两内积均为 $k$。例如，对正交的单位纯虚四元数 $I,J$，可取

$$
 y_0=1,\quad y_1=k+\sqrt{1-k^2}\,I,\quad
 y_2=k+\sqrt{1-k^2}\,(bI+\sqrt{1-b^2}\,J),\qquad b=\frac{k}{1+k}.
$$

写 $y_{i+1}y_i^{-1}=k+v_i$，下标以三为模。旋转 $O\in\mathrm{SO}(3)$ 通过四元数共轭作用于虚部。对每个选定的 $O$ 各添一页，令其增益 $g_{ia}=O(y_i)$，则该页的缺陷恰为 $e$。给定公共势 $x_0=1,x_1,x_2$，写 $x_i^{-1}x_{i+1}=a_i+u_i$，其中 $u_i$ 为纯虚四元数。该页三个私有顶点中心 $c_i=x_i g_{ia}$ 的两两余弦之和为

$$
 \sum_i c_i\cdot c_{i+1}=k\sum_i a_i-\sum_i u_i\cdot Ov_i .
$$

若上式至多为 $3k$，则这三个中心的重心模长至多为 $s_k$，故该页所需半径至少为 $U(e)$。当 $k\ge0$，在一组固定的标准正交基下，取四个行列式为 $+1$ 的对角变号矩阵。这四个旋转的平均为零，所以上式的平均为 $k\sum_i a_i\le3k$。因此对每组公共势，四页中总有一页给出所需下界。

当 $-1/2<k<0$，先考虑 $x_1=x_2=1$ 的一个邻域。取四个变号矩阵与三个循环坐标置换组成的十二个旋转。记 $V=[v_0,v_1,v_2]$、$D=[u_0,u_1,u_2]$。其中某个旋转满足 $\sum_i u_i\cdot Ov_i\ge\|DV^T\|_F/3$。事实上，三个循环置换将 $DV^T$ 的元素分成三组，每组三项，至少一组的模长平方不小于 $\|DV^T\|_F^2/3$。在该组上，四个变号和的均值为零，均方等于这组的模长平方。记四个和的最大值为 $t$，则每个和 $s$ 都属于 $[-3t,t]$，将 $(t-s)(s+3t)\ge0$ 取平均得均方至多为 $3t^2$。

Gram 矩阵 $V^TV$ 的对角元为 $1-k^2$，非对角元为 $k^2-k$，这是因为 $(y_{i+2}y_{i+1}^{-1})(y_{i+1}y_i^{-1})$ 的实部等于 $k$。该矩阵在常向量方向上的特征值为 $(1-k)^2$，在其正交平面上的特征值为 $(1-k)(1+2k)$，故 $\sigma_{\min}(V)>0$。在单位元附近 $a_i>0$，从而 $\sum_i(1-a_i)\le\sum_i|u_i|^2=\|D\|_F^2$。利用 $\|DV^T\|_F\ge\sigma_{\min}(V)\|D\|_F$，可知当 $a_i>0$ 且 $\|D\|_F\le\sigma_{\min}(V)/(3|k|)$ 时，十二页中总有一页的余弦和至多为 $3k$。这些条件包含单位元的一个开邻域。

对其余每组公共势，下面构造一页，使中心重心的模长严格小于 $s_k$，同时三个面余弦都至少为 $k$。写 $h_i=x_ix_{i+1}^{-1}=a_i+w_i$。先取中心 $c_i=O(y_i)$，再令 $g_{ia}=x_i^{-1}c_i$，则三个面余弦为 $ka_i-w_i\cdot Ov_i$。为同时使 $w_i\cdot Ov_i\le0$，取单位纯虚四元数 $z\perp w_0,w_1$，令 $Ov_0=|v_0|z$。选取 $z$ 的符号使 $(v_2\cdot v_0)(w_2\cdot z)\le0$。因 $w_1\perp z$，再绕 $z$ 转动可使 $w_1\cdot Ov_1=0$，相差 $\pi$ 的两个转角均满足该式。此二者对应的 $w_2\cdot Ov_2$ 的均值恰为非正的轴向贡献。取其中较小者，则各面余弦均至少为 $ka_i\ge k$。

由于 $h_0h_1h_2=1$ 且这组公共势并非全为单位元，至少有两个 $h_i\ne1$。对应的两个面因 $k<0$、$a_i<1$ 而有严格余量。设这两条公共边相交于顶点 $j$，则另外两个中心之和在 $c_j^\perp$ 上的投影模长平方为 $2+2k-4k^2=2(1-k)(1+2k)>0$。在单位球面上使 $c_j$ 沿该投影的反方向稍作移动。受影响的两个面保持严格余量，重心模长则从 $s_k$ 严格下降。此后固定该页的增益。由连续性，在所给公共势的一个邻域内，这一页所需的半径均大于 $U(e)$。单位元邻域的补集为紧集，故可从这样的页中取到有限子覆盖。连同单位元处所用的十二页，就得到缺陷恰为 $e$ 且半径达到 $U(e)$ 的有限书图。紧性论证所需的页数可以依赖 $e$。

在 $e_*=2\pi/3$ 及以上，用规范化公共势对的有限网。对每个网点取单位纯虚四元数 $J$，使所有 $w_i\cdot J\le0$。若三个 $w_i$ 线性无关，解 $w_i\cdot J'=-1$ 后归一化，若线性相关，取垂直于其张成空间的单位向量。每个网点增添一页，令 $c_j=\exp(2\pi jJ/3)$、$g_{ja}=x_j^{-1}c_j$，其中 $j=0,1,2$。三个中心之和为零，各面余弦为 $-a_i/2-(\sqrt3/2)w_i\cdot J\ge-1/2$，故该页在网点处所需半径为 $\pi/2$。若在 $S^3\times S^3$ 上按最大球面距离取 $\varepsilon$-网，则对任何公共势，最近网点对应的页由三角不等式至少需要半径 $\pi/2-\varepsilon$。再添一页增益 $(1,\exp(Ie),1)$，即可使总缺陷恰为给定的 $e\in[e_*,\pi]$。每个固定有限书图都满足 $R<\pi/2$，所以在这个区间内，极限半径严格大于每个有限书图的取值。在 $e=e_*$ 处，所得比值趋于 $3/4$。
