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

## 四点团的一致系数显式改进 {#sec-appe-chordal-four-strict-gap}

设有限弦图的最大团至多有四个顶点，圆度量下的 $\mathrm{SU}(2)$ 增益的三角缺陷至多为 $E$。则存在半径至多为 $CE$ 的拟合，其中 $C=1249/625$。有限路径幂见证给出下界。[附录 E.8.1.9.4](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md)

当所有顶点势均可自由选择时，最优统一系数 $C_*$ 满足
$$
 \frac{32028155}{27496138}<C_*\le\frac{1249}{625}.
$$
精确值仍待确定。以下是上界的书面证明。

**谱不等式。** 按完美消去序的逆序插入顶点。设新顶点 $a$ 有三个旧邻点，按循环顺序编号，置 $c_i=x_i g_{ia}$、$h_{ij}=x_i g_{ij}x_j^{-1}$，并记 $h_i=h_{i,i+1}=\rho_i+v_i$，其中 $v_i$ 是虚部。在 $E<\pi$ 时，面角条件给出 $c_i\cdot(h_ic_{i+1})\ge k=\cos E$ 及 $f=\operatorname{Re}(h_0h_1h_2)\ge k$。设三个中心的凸包中距零最近的点为 $p=\sum_i w_i c_i$，其中 $w_i\ge0$、$\sum_i w_i=1$。置 $t=|p|$、$s=\sum_i w_i^2$。投影给出 $p\cdot c_i\ge t^2$，且在每个正权重处取等。若 $t>0$，取 $p/t$ 可使所有新边误差的余弦至少为 $t$。

约定 $h_{ii}=1$，构造四元数 Hermite 矩阵 $H_{ij}=\sqrt{w_iw_j}h_{ij}$。它的前三次幂的实迹分别为 $1,1,1-6w_0w_1w_2(1-f)$。四元数酉对角化与 Newton 恒等式给出谱多项式 $z^3-z^2+2w_0w_1w_2(1-f)$。常数项为正时，迹为正而特征值乘积为负，故恰有一个负特征值。常数项为零时，根为 $1,0,0$。将特征值记作 $\lambda_1\ge\lambda_2\ge0\ge -a$，则
$$
 G(a)=a^2(1+a)\le2(1-k)/27,\qquad \lambda_1+\lambda_2=1+a,\qquad
 D(a)=\lambda_1-\lambda_2=\sqrt{1-2a-3a^2}.
$$
两单位列向量 $X_i=\sqrt{w_i}$、$Y_i=\sqrt{w_i}c_i$ 的 Gram 矩阵给出 $XX^*+YY^*$ 的特征值 $1+t,1-t,0$。重排不等式将它与 $H$ 的实迹配对上界定为 $(1+t)\lambda_1+(1-t)\lambda_2$。在原坐标中展开同一个实迹，再代入面角条件，得到
$$
 k+(2-k)s+2\sum_i w_iw_{i+1}\rho_i\ \le\ 1+a+D(a)t. \tag{1}
$$
置 $b=\pi/4$、$k_0=1/\sqrt2$ 与 $a_0=(2k_0-1)/3$。有 $G(a_0)=2(1-k_0)/27$、$G'(a_0)=1/3$ 和 $k_0+(2-k_0)/3=1+a_0$。由 $G$ 的切线下界，若 $k\ge k_0-\epsilon$，则 $a\le A=a_0+2\epsilon/9$。这一估计也适用于 $\epsilon<0$。

**临界缺陷附近的三角分隔面。** 固定一组下表的预算，使旧边误差的余弦均至少为 $m$，且每个已拟合的三角面满足
$$
 \max_i\rho_i\ge M\quad\text{或}\quad B=\left|\sum_i v_i\right|^2\le B_0. \tag{2}
$$
循环改换编号不改变虚部之和，反向使该和变号。各势同时左乘同一单位四元数时，残差同时被共轭，故 $B$ 不变。

若 $t\le M$，由 $0<A<.14$、$.8<D(A)<.817$ 和 $1-(1+3A)M/.8>0$，可知 (1) 的右端在 $0\le a\le A$ 上随 $a$ 递增。左端 $k$ 的系数为 $1-s\ge0$，故可令 $k$ 降至 $k_0-\epsilon$。代入 $a\le A$，并用 $2\sum_i w_iw_{i+1}=1-s$，得
$$
 (2-k_0+\epsilon-m)(s-1/3)+2\sum_i w_iw_{i+1}(\rho_i-m)
 \le F(t)=.817t+8\epsilon/9-2m/3 . \tag{3}
$$
左端两项非负，且第一项的系数大于 $1.29$。可行时必有 $F(t)\ge0$。令 $S(t)=1/3+F(t)/1.29$。由 $(w_i-1/3)^2\le 2(s-1/3)/3$ 和 $s\le S(t)$，在 $t\le M$ 时各权重小于 $W_M<1/2$，所以都为正。在 $t\le T$ 时各权重还小于 $W_T$，由 $w_iw_j=1/2-w_\ell+w_\ell^2-s/2$（$\ell$ 为第三个指标）得 $w_iw_j>P_*$。因为 $2(M-m)P_*>F(T)$，(3) 强制每个 $\rho_i<M$。

在 $t\le M$ 时，置 $q=\sqrt{1-t^2}$ 与 $d_i=(c_i-p)/q$。它们是垂直于 $p$ 的单位向量，且 $\sum_i w_i d_i=0$。由
$$
 2w_iw_j(d_i\cdot d_j)=w_\ell^2-w_i^2-w_j^2
 \le N=W_M^2-(1-W_M)^2/2<0
$$
及 $2w_iw_j\le1/2$，得 $d_i\cdot d_j\le2N$，故 $c_i\cdot c_j\le M^2+(1-M^2)2N<0$。三个 $d_i$ 张成实平面 $P$。共同右乘 $\bar d_0$ 将 $P$ 化为 $\operatorname{span}(1,I)$，且保持各乘积 $d_i\bar d_j$。以虚单位 $I$ 定向，使相邻角 $\theta_i\in(\pi/2,\pi)$ 的和为 $2\pi$，并有 $d_i\bar d_{i+1}=\cos\theta_i-I\sin\theta_i$。这里正权重使原点严格在三角形内，所以相邻角都小于 $\pi$。在右乘后的坐标中，$P^\perp$ 是垂直于 $I$ 的虚平面。若 $t>0$，用 $u=p/t$，此处的 $p$ 也取右乘后的坐标。若 $t=0$，任选 $P^\perp$ 中的单位向量 $u$。

对 $j=i+1$，有 $c_i\bar c_j=t^2+q^2d_i\bar d_j+qt(d_i-d_j)\bar u$，最后一个乘积在虚平面 $I^\perp$ 中。记 $d=|d_i-d_j|$、$y=1+\cos\theta_i>0$，并记 $v_\perp$ 为 $v_i$ 在该平面上的投影。面角余弦为 $h_i\cdot(c_i\bar c_j)$，其中实部的贡献 $\rho_i(c_i\cdot c_j)\le0$。于是
$$
 q^2\sin\theta_i(-v_i\cdot I)\ge k-qt d\,|v_\perp|.
$$
先用 $d\,|v_\perp|\le2$ 得 $-v_i\cdot I\ge K_1/\sin\theta_i$，其中 $K_1=k_0-\epsilon-2M>0$。再用 $d^2=2(2-y)$、$\sin^2\theta_i=y(2-y)$ 和 $|v_i|\le1$ 得
$$
 d^2|v_\perp|^2\le2(2-y-K_1^2/y)\le4(1-K_1)<J^2.
$$
代回即有 $-v_i\cdot I\ge(k_0-\epsilon-Jt)/\sin\theta_i$，其中分子为正。由 $\csc$ 在 $(0,\pi)$ 上的凸性，$\sum_i\csc\theta_i\ge2\sqrt3$。若 $t\le T$，则 $B\ge12(k_0-\epsilon-JT)^2>B_0$，并且每个 $\rho_i<M$，与 (2) 矛盾。这也排除了 $t=0$。

若 $t\ge M$，取 $z=p/t$，每个新面都有一条余弦至少为 $M$ 的新边。若 $T<t<M$，在 $P^\perp$ 取垂直于 $u$ 的单位向量 $n$。试探方向 $z=u\cos\psi+n\sin\psi$ 在 $|\psi|\le\arccos(m/t)$ 时，使所有新边的余弦同为 $t\cos\psi\ge m$。对旧边 $ij$ 上方的子面，残差为 $(h_i,c_j\bar z,z\bar c_i)$，后两项的虚部之和为 $(c_j-c_i)\bar z$。映射 $z\mapsto(d_j-d_i)\bar z$ 把 $u,n$ 映为虚平面 $I^\perp$ 中长度为 $d$ 的两个正交向量。因此
$$
 B_{\rm child}=\beta+A_i\cos(\psi-\phi_i),\qquad
 \beta=|v_i|^2+q^2d^2\le5-2y,\qquad A_i=2qd\,|v_\perp|.
$$
取覆盖 $t$ 的表行 $[l,r]$，置 $K=k_0-\epsilon-Jr>0$。上面的轴向分量界给出 $A_i^2\le8(2-y-K^2/y)$。用 $A_i\le1+A_i^2/4$ 和算术–几何平均值不等式，得到
$$
 \beta+cA_i\le5+5c-4K\sqrt{c(1+c)}<B_0.
$$
所以全圆上每个子面的坏集 $B_{\rm child}>B_0$ 长至多 $2\arccos c$，在 $A_i=0$ 时为空。表中的 $c>\sqrt3/2$ 及 $4c^3-3c>m/l$ 蕴含 $3\arccos c<\arccos(m/t)$。三个坏集总长小于试探区间的长度，因此同一个 $z$ 能让三个子面都满足 (2)。

若有两个旧邻点，两个中心相距至多 $E+\arccos m<.8+\pi/2$。取球面中点，其每条新边的余弦至少为 $1-(.8+11/7)^2/8>M$。若至多有一个旧邻点，可精确传输或任选。每个面在最后一个顶点插入时受到检验，故归纳得到半径至多为 $\arccos m$ 的拟合。

**覆盖全部缺陷。** 若旧边半径至多为 $R_0$，则 $d(c_i,c_j)\le d(c_i,h_i c_j)+d(h_i c_j,c_j)\le E+R_0$。$E=0$ 时，在精确拟合的旧团上，各候选中心由零面缺陷而重合，故可以精确延拓。设 $H=.65$。在 $0<E\le H$ 时，归纳使用目标半径 $CE$。三个候选中心两两相距至多 $(C+1)E<\pi$，由 $s\ge1/3$ 得
$$
 t^2\ge1-\tfrac43\sin^2((C+1)E/2).
$$
由于 $x\cot x$ 在 $(0,\pi)$ 上递减且 $C>1$，$\sin(CE)/\sin((C+1)E/2)$ 在该段递减。在 $H$ 处它大于 $2/\sqrt3$。整个区间 $CE<\pi/2$，故 $t>\cos(CE)>0$。

在 $H\le E\le U=.784824$ 时，置 $m_E=\cos(CE)$、$A(E)=a_0+2(k_0-\cos E)/9$。证书给出 $0<A(E)<.14$、$.8<D(A(E))<.86$、$0<m_E<.3$。若 $t\le m_E$，则 (1) 右端可用 $a=A(E)$、$t=m_E$ 得到上界，因为 $1-(1+3a)t/D(a)>0$。左端由 $\rho_i\ge m_E$ 得下界 $2(1+k+m_E)/3$，这里 $2-k-m_E>0$。因此必须有
$$
 \Delta(E)=1+A(E)+(D(A(E))-2/3)m_E-2(1+\cos E)/3\ \ge0.
$$
在 $\Delta'$ 中，含 $A'$ 的项为 $A'(1+D'(A)m_E)>0$。其余项之和大于 $(2/3)(.6)-2(.86-2/3)>0$，用到 $\sin E>.6$、$C<2$ 及 $D(A)>2/3$。证书给出 $\Delta(U)<0$，故整段均有 $t>m_E$。在这两个正缺陷区间，有两个旧邻点时中点半径至多为 $(C+1)E/2\le CE$。至多一个旧邻点时仍可精确拟合。

取 $V=.7851$。下表中各有限小数都是精确有理数。

| 参数 | $U\le E\le V$ | $V\le E\le b+.00063$ |
|---|---:|---:|
| $\epsilon$ | $-.00021$ | $.00063$ |
| $m$ | $.002405$ | $.00186$ |
| $T$ | $.0048$ | $.0042$ |
| $M$ | $.0132$ | $.016$ |
| $B_0$ | $5.911$ | $5.9$ |
| $J$ | $1.130$ | $1.142$ |
| $W_T$ | $.367$ | $.372$ |
| $W_M$ | $.402$ | $.414$ |
| $P_*$ | $.1001$ | $.0985$ |

| 缺陷区间 | $l$ | $r$ | $c$ |
|---|---:|---:|---:|
| $[U,V]$ | $.0048$ | $.0052$ | $.93983$ |
| $[U,V]$ | $.0052$ | $.0068$ | $.93472$ |
| $[U,V]$ | $.0068$ | $.0118$ | $.91985$ |
| $[U,V]$ | $.0118$ | $.0132$ | $.89819$ |
| $[V,b+.00063]$ | $.0042$ | $.0051$ | $.93209$ |
| $[V,b+.00063]$ | $.0051$ | $.0087$ | $.92139$ |
| $[V,b+.00063]$ | $.0087$ | $.016$ | $.89968$ |

第一段由 $\cos V>k_0+.00021$ 得 $k\ge k_0-\epsilon$，第二段由余弦的 $1$-Lipschitz 性得到同一条件。两个起点分别有 $\cos(CU)<.002405$、$\cos(CV)<.00186$。在每段内，只要 $CE\le\pi/2$，余弦单调性就给出 $\arccos m\le CE$，而 $CE>\pi/2$ 时该不等式由 $m>0$ 即得。对于 $E\ge b+.00063$，每次可取垂直于至多三个候选中心的单位向量，使半径至多为 $\pi/2$。最后的接缝由 $C(.00063)>(2-C)(22/7)/4>(2-C)b$ 保证。

两组分隔三角形参数的有限数值条件可用 Python 3 复算，包括泰勒上下界、缺陷区间衔接、零投影排除和七行旋转不等式。所有判定均采用精确分数，打印的十进制裕量便于阅读。[核验脚本](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/chordal-separator-bound.py)

::: {.theorem #thm-appe-chordal-su2-clique-five title="团大小至多为五的闭半球重构界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/ChordalSU2SharpBounds.SimpleGraph.IsChordal.exists_cliqueFive_su2_gain_potential_half_pi"}
设 $V$ 为有限类型，$G$ 为 $V$ 上的简单弦图，$g:V\times V\to U$ 在 $G$ 上反对称。若每个在 $G$ 中成团的有限顶点集至多有 $5$ 个元素，则存在势 $p:V\to U$，在 $G$ 上以误差至多 $\pi/2$ 拟合 $g$。
:::

::: {.proof #pf-appe-chordal-su2-clique-five}
每次插入至多有 $4$ 个候选值，其仿射包的维数至多为 $3$，故可用上述闭半球的法向量作势值。逐点扩展只用团数限制和反向增益的取逆规则，全程无需约束三角缺陷。完整证明由 Lean 内核检查。
:::

## E.8.1.7.5 现有界与待形式化的估计

对于若干四顶点完全图共用一条边的弦图，所有有限页数的锐系数从下方趋于指定边精确拟合的系数。见[附录 E.8.1.16.7](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)。

最优通用系数仍待确定。本节未确认的估计包括系数 $3.44569$ 的通用上界，以及路径四次幂 $P_{2000}^4$ 上的有限曲率系数下界 $1.241>\sqrt{3/2}$。团大小分别至多为 $5$ 和 $6$ 时的系数上界 $\pi/\arccos(1/3)$ 与 $2\arccos(-1/4)/\arccos(1/6)$，以及宽度 $4$ 路径幂族的切空间下界，见[附录 E.8.1.9](appendix-e-s08-s01-s09-hilbert-reversal-circle-su2.md#sec-appe-hilbert-reversal-circle-su2)。

## 共用一个三角面的四面体 {#sec-appe-round-tetrahedra-common-face}

**书面推导。** 在三角形 $012$ 外添 $m$ 个私有顶点，每个都与公共面的三个顶点相连，所得图记为 $F_m$。设 $e$ 为所有三角形的最大缺陷，$R$ 为最大边误差的最小值，对单位四元数增益及其圆度量记 $C(F_m)=\sup_{e>0}R/e$。对每个有限 $m$ 都有 $C(F_m)<1$，并且
$$
 1-C(F_m)=\Theta(m^{-1/2})\qquad(m\to\infty).
$$
用 36 页即可使 $R/e\ge2/3$，超过单个四面体的尖锐系数 $c_*$。

用规范变换将从 $0$ 出发的所有辐条增益化为单位四元数，固定顶点势 $x_0=1$。写 $g_{12}=A=\exp(I\phi)$，其中 $\phi\le e$。固定公共势 $x_1,x_2$ 后，私有顶点 $a$ 的三个中心为 $c_0=1$、$c_1=x_1g_{1a}$、$c_2=x_2g_{2a}$。在 $a$ 处能达到的最大最小余弦等于原点到三个中心的实凸包的距离 $d_a$。若 $v$ 是凸包中距原点最近的点，则任一单位向量 $z$ 满足 $\min_i z\cdot c_i\le z\cdot v\le\|v\|$。当 $v\ne0$ 时，投影不等式给出 $z=v/\|v\|$ 达到等号。当 $v=0$ 时，在 $\mathbb R^4$ 中取 $z$ 垂直于全部三个中心即可。各私有顶点能独立拟合。

**两个角度即可迫使半径达到 $\pi/2$。** 固定 $A=I$，在纯虚四元数空间内固定一个实平面 $P=\operatorname{span}\{I,J\}$，其中 $I,J$ 为正交单位向量。让 $g_{1a},g_{2a}$ 在此平面的单位圆上独立取值。所有三角面的余弦都为零。确实，$\operatorname{Re}I=\operatorname{Re}g_{1a}=\operatorname{Re}g_{2a}=0$，而三个纯虚向量共面，故 $\operatorname{Re}(I g_{2a}g_{1a}^{-1})=0$。

对任一组公共势，$c_1,c_2$ 分别遍历 $\mathbb R^4$ 中实平面 $P_1=x_1P$、$P_2=x_2P$ 的单位圆。若两平面有非零交集，在其中取互为相反数的两个单位中心。否则 $P_1\oplus P_2=\mathbb R^4$。将 $-1$ 分解为 $v_1+v_2$，其中 $v_i\in P_i$。若 $v_i\ne0$，取 $c_i=v_i/\|v_i\|$。相应分量为零时，可任选该单位圆上的中心。两种情形均有 $0\in\operatorname{conv}\{1,c_1,c_2\}$，故这一页需要半径 $\pi/2$。

在同一单位圆上取正 $n$ 边形，用其顶点的全部有序对构造 $n^2$ 页。将上述两个增益分别换成最近的顶点，两个中心的圆距离改变量都至多为 $\pi/n$。用离散页的任何私有顶点势拟合原来那一页，边误差至多增加 $\pi/n$。因而 $R\ge\pi/2-\pi/n$，且 $e=\pi/2$。取 $n=6$ 即得前述 36 页的界。取 $n=\lfloor\sqrt m\rfloor$ 并复制页来补足 $m$ 页，就有 $C(F_m)\ge1-2/\lfloor\sqrt m\rfloor$。同一逼近也表明，可数稠密的一组角度对足以迫使半径达到 $\pi/2$。

**有限页数的统一差距。** 令 $q=\exp(I\phi/3)$，先取 $x_1=q^{-1}$、$x_2=q$。沿公共面的三个循环残差 $h_i=x_i g_{i,i+1}x_{i+1}^{-1}$（下标按模三计算）都等于 $q$。在各私有顶点处取垂直于三个中心的势，得 $R\le\pi/2$。给定 $e\in(\pi/2,\pi]$，在上述网格外再添一页，取 $g_{1a}=\exp(Ie)$、$g_{2a}=1$。该页三个新增面的缺陷为 $e,0,e-\pi/2$，故具有这一给定缺陷的所有有限书形图，其半径的上确界为 $\pi/2$。每个包含私有顶点的三角面都给出 $d(c_i,h_ic_{i+1})\le e$，因此三个中心两两相距至多 $s=e+\phi/3$。若 $s\le2\pi/3$，则对权重为 $\lambda_i$ 的任一凸组合，其模长平方至少为 $\cos s+(1-\cos s)\sum_i\lambda_i^2\ge(1+2\cos s)/3$。又有 $U(s)\ge s/2$，公共边的误差为 $\phi/3\le s/2$，故
$$
 R\le U(s)=\arccos\sqrt{(1+2\cos s)/3}
           =\arcsin\!\left(\frac{2}{\sqrt3}\sin(s/2)\right).
$$
特别地，$0<e\le\pi/2$ 时有 $R\le U(4e/3)$。写 $b=2/\sqrt3$，则区间内部的二阶导数为 $b(b^2-1)\sin(s/2)/(4(1-b^2\sin^2(s/2))^{3/2})>0$，因而 $U$ 严格凸。由 $U(0)=0$、$U(2\pi/3)=\pi/2$，比值 $U(4e/3)/e$ 严格递增至 $1$。

在以三等分拟合所得的 $x_1,x_2$ 为中心、角半径为 $\delta=\pi/24$ 的两个球冠内，分别独立均匀地选取新的公共势。每个球冠的归一化体积为 $p=(\delta-\sin\delta\cos\delta)/\pi$，且每条公共边的误差仍至多为 $\pi/3+2\delta=5\pi/12$。若 $d_a\le t\le1/8$，取权重使凸组合的模长至多为 $t$。由 $t\ge\lambda_0-(\lambda_1+\lambda_2)$，$\lambda_1,\lambda_2$ 中至少有一个不小于 $(1-t)/4>1/8$。把凸组合投影到 $1$ 与另一个中心所张成空间的正交补，所选中心距该张成空间的欧氏距离便至多为 $8t$。给定另一个公共势，所选中心均匀分布于体积为 $p$ 的球冠内。在 $S^3$ 的均匀分布下，到固定实二维平面的距离平方在 $[0,1]$ 上均匀分布，这可在该平面及其正交补中分别取极坐标看出。维数较低的张成空间可扩大到一个二维平面。将两种中心的概率上界相加，得 $\Pr(d_a\le t)\le128t^2/p$。

取 $t_m=\sqrt{p/(256m)}$。对 $m$ 页应用并集界，以至少 $1/2$ 的概率，全部凸包距离都大于 $t_m$。公共边余弦至少为 $\cos(5\pi/12)>t_m$，故每个赋值都满足 $R\le A_m=\arccos t_m$。两条半径上界的交点满足
$$
 e_m=\tfrac34\arccos\!\left((3t_m^2-1)/2\right),\qquad U(4e_m/3)=A_m .
$$
在 $0<e\le e_m$ 用递增的比值 $U(4e/3)/e$，在 $e\ge e_m$ 用递减的比值 $A_m/e$，得 $C(F_m)\le A_m/e_m<1$。因 $A_m=\pi/2-t_m+O(t_m^3)$ 而 $e_m=\pi/2-(3\sqrt3/4)t_m^2+O(t_m^4)$，差距至少为 $(2/\pi)t_m+O(t_m^2)$。结合两角网格的结果，即得对所有正缺陷取上确界后的差距阶。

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

**两页何时足够。** 若公共面平坦且指定缺陷为 $0<E<2\pi/3$，则达到 $U=U(E)$ 的最小页数恰为二的条件是 $E\le\arccos(1/4)$。记 $k=\cos E$、$C=\cos U=\sqrt{(1+2k)/3}$、$S=\sin U$。取三个公共势都为 $1$ 时，一页三个增益 $g_i$ 的任一凸组合的模长平方均至少为 $k+(1-k)\sum_i\lambda_i^2\ge C^2$。若该页需要半径 $U$，两处必须同时取等号。因此唯一的最小化权重为 $\lambda_i=1/3$，每对增益的内积都是 $k$。其重心 $p$ 满足 $|p|=C$、$g_i\cdot p=C^2$。将本页三个增益都右乘 $(p/C)^{-1}$，在任意公共势下，本页的三个中心都经同一等距变换。归一化后的增益于是可写成 $C+Sn_i$，其中 $n_i$ 为单位纯虚四元数，且 $\sum_i n_i=0$。

沿着 $x_i=\exp(tu_i)$ 移动公共势，其中 $u_i$ 为纯虚四元数且 $u_0=0$，该页的凸包距离平方在 $t=0$ 处的导数为 $-(2CS/3)\sum_i u_i\cdot n_i$。这是因为最小化权重唯一，可在 $\lambda_i=1/3$ 处对模长平方求导。若某个方向使所有紧页的凸包距离增大，就能将拟合半径严格降至 $U$ 以下，因为公共边及其余各页原本都有余量。只有一张紧页时总存在这样的方向。两张紧页的非零梯度必须反向共线，才可能排除这样的方向。各 $n_i$ 的长度都为一，且三项之和为零，这就迫使两页的增益分别为 $C\pm Sn_i$。

对于这两张相反的页，在任意公共势下记 $A=\sum_i x_i/3$、$B=\sum_i x_i n_i/3$。对 $B=\sum_i(x_i-A)n_i/3$ 应用柯西–施瓦茨不等式，得 $|B|^2\le1-|A|^2$。两页重心模长平方的平均值为
$$
 C^2|A|^2+S^2|B|^2.
$$
当 $C\ge S$ 时，该平均值至多为 $C^2$，故总有一页需要至少 $U$ 的半径，而公共势都为 $1$ 时恰可达到 $U$。当 $S>C$ 时，取垂直于 $n_i$ 所在平面的单位纯虚四元数 $K$，令 $x_i=\cos t+\sin t\,n_iK$。因 $n_iK$ 是单位纯虚四元数，这些势的模长都为一。绕轴 $K$ 将平面旋转 $120^\circ$ 的四元数共轭循环置换每页移动后的三个中心，故各中心三元组仍为等边三角形，其凸包中距原点最近的点就是重心。由 $n_iKn_i=K$ 知两个重心为 $C\cos t\pm SK\sin t$。对充分小的非零 $t$，两者的模长平方均为 $C^2\cos^2t+S^2\sin^2t>C^2$，而公共边误差至多为 $2|t|$。因此两页的拟合半径可严格降至 $U$ 以下。最后，$C\ge S$ 等价于 $\cos E\ge1/4$。

因此任意有限页数上的平坦公共面锐系数为 $3/4$，每个固定页数 $m$ 的系数都严格较小。事实上，当 $e\uparrow2\pi/3$ 时，$U(e)/e$ 从下方严格递增到 $3/4$。端点及其以上可用一致的绝对界 $A_m<\pi/2$。在端点邻域取两个半径界中的较小者即有严格的比值间隙。
