# 汇合处的切向输运与奇偶读数

## 同一标架内的标记能区分两种被隐藏的边轴半转吗？ {#ou-shared-frame-marker}

用 $24$ 个保持定向的带符号坐标置换矩阵作为标架。有限记录集上的总变差定义为两分布对同一事件的概率之差的绝对值的最大值。在[含 $24$ 种旋转的八面体相对作用模型](#mirror-arc-qomega-octahedral-parity-fidelity-optimum)中固定 $i\ne j$，记 $G_+,G_-$ 为绕 $e_i+e_j,e_i-e_j$ 所在直线的半转。两个矩阵在 $ij,ji$ 位置分别同为 $+1$ 或同为 $-1$，在剩余的对角位置取 $-1$，其余位置取零。在[零点时钟控制的切向标架制备](appendix-g-octant-path-clock-readouts.md#ou-zero-controlled-tangent-frame)中，取宽度一的零点时钟特征函数等于 $-1/2$ 的延迟。此时随机标架 $U$ 以 $1/4$ 概率取恒等矩阵，以各 $1/8$ 的概率取六种有向坐标四分之一转。一次实验完整记录经输运的路径矩阵 $U^\top G_\pm U$。再配上标记 $C$，使 $e_1\mapsto e_2$，$e_2\mapsto e_3$，$e_3\mapsto e_1$。

::: {.proposition #prop-ou-shared-frame-marker title="共用标架的概率等于标记与路径联合读数的总变差" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.identical_path_laws,D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.scalar_is_sign,D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.positive_score_mass,D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.full_joint_total_variation,D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.equal_prior_optimum,D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.path_mass_profile,D5/S3/Geometry/UnitQuaternions/Holonomy/SharedFrameMarker.three_markers_recover"}
两种半转仅凭整张路径矩阵所得的分布相同。现于每次试验记录有序对 $(V^\top C V,U^\top G_\pm U)$。以概率 $\alpha\in[0,1]$ 选取共享分支，令 $V=U$。分支选择独立于输入和标架抽样。在其余试验中，$U,V$ 按上述标架律独立抽取，允许偶然相等。则完整联合记录的两种分布之间的总变差为 $\alpha$。两矩阵的弗罗贝尼乌斯内积 $B$ 只取 $\pm1$，且有 $\Pr_\pm(B=1)=(1\pm\alpha)/2$。在两个输入等先验时，读取一次 $B$ 的最优判别成功率为 $(1+\alpha)/2$。
:::

::: {.proof #pf-ou-shared-frame-marker}
恒等矩阵保留原半转。绕未使用的那根坐标轴作两个方向的四分之一转，各自将边轴两非零坐标的相对符号翻转，交换两个候选半转。其余四转各自通向另外四种边轴半转之一。因此无论输入哪种候选，原来两种候选各有输出质量 $1/4$，另外四种各为 $1/8$。独立重复仅观察路径的实验，两种联合分布仍相同。

在任一带符号坐标置换标架下，$C$ 的共轭矩阵对角为零，每一对无序非对角位置中恰有一个位置非零。经输运的边轴半转则恰有一对对称的非零非对角元，因而 $B$ 只取 $\{-1,1\}$。在共享分支中，同时作正交共轭保持弗罗贝尼乌斯内积，故 $B=\langle C,G_\pm\rangle_F=\pm1$。在独立分支中，固定 $V$。共同的路径分布对每一种边轴及相对符号相反的边轴赋予相等质量，因而其均值矩阵为对角矩阵。它与 $V^\top C V$ 的内积为零，因此给定 $V$ 的二值读数正负等概率。混合两分支即得命题所列正读数概率，两种标量分布的总变差为 $\alpha$。

独立分支的完整联合分布是共同路径律与同一标记律的乘积，在两个输入下相同。以概率 $\alpha$ 混入共享分支，联合总变差至多为 $\alpha$。事件 $B=1$ 达到此界。按标量读数的符号分类，即得等先验时的最优成功率。
:::

此处共用标架指同一次试验内，标记和路径共用一次随机抽样。在独立分支中，即使 $\alpha=0$，两次抽得的标架也可能偶然一致。在 [@prop-ou-shared-frame-marker] 中，同时重新命名三根坐标轴不改变 $B$。[完整联合分布复算](https://github.com/the-omega-institute/trureturing-experiments/blob/4cf5e5427dd0306f12a1e8381dea031c8761da9b/experiments/ch39-omega-research/replay/route-readout-certificates/tangent_shared_marker.py)

若路径响应为实矩阵 $A$，还可在标记与路径确实共用标架时分别实施三种线性读数。令 $S$ 为 $A$ 的对称零对角分量，令 $K=(A-A^\top)/2$。这里采用的循环标记对角恒为零。在此设置下，对同一个固定的实 $3\times3$ 矩阵 $A$，除标量读数外还测普通均值 $M_sA=\mathbb E[U^\top A U]$。由四分之一转平均，其反对称部分为 $K/2$。取该实测部分的两倍即可确定每项标量中要扣除的反对称贡献，剩余未知数为 $(S_{12},S_{23},S_{31})$。用符号分别为 $(+,+,+),(+,-,-),(-,+,-)$ 的三个对角矩阵对 $C$ 作共轭，每个非对角元因而乘上相应的两个坐标符号。每项实测标量均为所选带符号循环标记 $C_j$ 与 $A$ 的内积 $\langle C_j,A\rangle_F$。扣除 $\langle C_j,K\rangle_F$ 后，所得系数行为 $(1,1,1),(-1,1,-1),(-1,-1,1)$，行列式为 $4$。三个标量读数即可恢复整个分量，在该三维空间上少于三项线性读数必有非零核。

### 哪两个总体非返回率能确定标架共享率与滑移率？ {#ou-inverse-frame-return}

令已知立方体旋转 $R$ 后接 $R^{-1}$，原生程序精确回到恒等。把两次经共轭的记录在同一实验室坐标下相乘，询问乘积是否也回到恒等。每一段的标架以 $1-t$ 的概率取恒等，以各 $t/6$ 的概率取六种有向坐标四分之一转。两段能否共用标架，按[配对标记实验](#ou-shared-frame-marker)的约定独立于所选程序抽取。

::: {.proposition #prop-ou-inverse-frame-return title="由两条逆路径的总体非返回率校准标架滑移与共享概率" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/InverseFrameReturn.native_return_formula D5/S3/Geometry/UnitQuaternions/Holonomy/InverseFrameReturn.edge_best D5/S3/Geometry/UnitQuaternions/Holonomy/InverseFrameReturn.edge_total_variation_at_singular D5/S3/Geometry/UnitQuaternions/Holonomy/InverseFrameReturn.calibration"}
当两标架独立时，恒等、坐标轴半转、四分之一转、体对角线三分之一转和边轴半转的返回概率 $c_R(t)$ 依次为

$$
1,\quad 1-4t/3+2t^2/3,\quad 1-4t/3+5t^2/9,\quad 1-2t+4t^2/3,\quad 1-2t+11t^2/9.
$$

当 $0<t<1$ 时，在各旋转类别中，只有边轴半转使 $1-c_R(t)$ 最大。在 $t=3/4$ 处，它的完整乘积记录对共享分支与独立分支的分辨总变差为 $13/16$。现对边轴半转和体对角线三分之一转采用相同的 $t,\alpha$，记混合实验中的两个总体非返回率分别为 $e,b$。若 $\Delta=e-b>0$，则 $t=18\Delta/(e+11\Delta)$，独立分支权重为 $1-\alpha=(e+11\Delta)^2/(36\Delta)$。若 $\Delta=0$，则两个非返回率均为零，此时 $t=0$ 或 $\alpha=1$。
:::

::: {.proof #pf-ou-inverse-frame-return}
共用标架时，乘积 $RR^{-1}$ 经共轭仍为恒等。独立标架时，返回当且仅当两次独立抽得的前向输运相同，因此其概率为各输出质量的平方和。对旋转轴施加六种四分之一转，所得坐标半转的输出质量为 $1-2t/3,t/3,t/3$。四分之一转的输出质量为 $1-2t/3$ 和四个 $t/6$。三分之一转为 $1-t$ 和三个 $t/3$。边轴半转为 $1-t,t/3$ 和四个 $t/6$。求平方和即得上列多项式。从坐标半转、四分之一转和三分之一转的碰撞概率中分别减去边轴半转的碰撞概率，得到 $t(6-5t)/9$、$2t(1-t)/3$、$t^2/9$，在所述区间内均严格为正。共享分支的乘积分布集中在恒等上，所以仅用非返回事件即可达到完整乘积律的总变差 $1-c_R$。当 $t=3/4$ 时，边轴碰撞概率为 $3/16$。

在混合实验中，每条程序的非返回率都等于 $(1-\alpha)(1-c_R)$。代入可得 $\Delta=(1-\alpha)t^2/9$ 和 $e+11\Delta=2(1-\alpha)t$。当 $\Delta>0$ 时，相除得到两项反演公式。第一条恒等式还给出了边界情形。[全部 24 种旋转及精确参数反演](https://github.com/the-omega-institute/trureturing-experiments/blob/78419395b38da52bd808d7874667edfa52662172/experiments/ch39-omega-research/replay/route-readout-certificates/inverse_frame_returns.py) · [书面证明来源](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7437719687)
:::

## 角子胞重启后能读出多大的方向概率差？ {#sec-ou-corner-restart-variation}

在闭三角形 $\Delta=\{y_j\ge0,\ \sum_j y_j=1\}$ 上取重心坐标 $y=(y_1,y_2,y_3)$，记均匀平面面积概率为 $\lambda$。重新抽样时，从原分布再取一个方向。继承读数时，保留原来的方向，以它进入指定子胞为条件，再用该子胞的局部坐标表示它。对 $\Delta$ 上的两个分布 $P,Q$，在所有局部博雷尔事件 $E$ 上取 $d_{\mathrm{TV}}(P,Q)=\sup_E|P(E)-Q(E)|$。[四种结果的继承读数](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prototile-inherited-cut)

::: {.proposition #prop-ou-corner-restart-variation title="连续角子胞重启后的最优方向读数" lean="D5/S3/Geometry/UnitQuaternions/OctantRestart/Coordinates.marked_corner_projective_map D5/S3/Geometry/UnitQuaternions/OctantRestart/Coordinates.central_projective_map D5/S3/Geometry/UnitQuaternions/OctantRestart/UniformReadout.conditional_uniform_density D5/S3/Geometry/UnitQuaternions/OctantRestart/UniformReadout.corner_all_events_optimum D5/S3/Geometry/UnitQuaternions/OctantRestart/UniformReadout.seven_returns_variation D5/S3/Geometry/UnitQuaternions/OctantRestart/UniformReadout.uniform_variation_complement D5/S3/Geometry/UnitQuaternions/OctantRestart/UniformReadout.uniform_variation_asymptotic D5/S3/Geometry/UnitQuaternions/OctantRestart/ContinuousReadout.held_corner_mass_scaled D5/S3/Geometry/UnitQuaternions/OctantRestart/ContinuousReadout.continuous_corner_variation_tendsto_one D5/S3/Geometry/UnitQuaternions/OctantRestart/CentralReadout.central_restart_law_iff_constant"}
在整数边和细分中标记 $e_1$ 角。均匀照明下连续 $n\ge1$ 次选中此角，继承分布相对于 $\lambda$ 的密度为 $j_n(s)=(n+1)^2/(1+ns)^3$，其中 $s=1-y_1$。令 $b=(n+1)^{1/3}$，则角区 $s\le (b+1)/(b^2+b+1)$ 达到全变差

$$
V_n=\frac{(b-1)(b+1)^3}{(b^2+b+1)^2},\qquad
1-V_n=\frac{3b^2+4b+2}{(b^2+b+1)^2}\sim3n^{-2/3}.
$$

对相对于 $\lambda$ 归一化的连续照明密度 $w$，若 $w(e_1)>0$，则继承分布与重新抽样分布 $w\lambda$ 的全变差仍趋于一。对中央子胞，若 $w$ 连续且在重心为正，则经过任一固定正次数的中央选择后，继承分布与重新抽样分布相等，当且仅当 $w$ 为常数。
:::

::: {.proof #pf-ou-corner-restart-variation}
重复选择标记角的边和矩阵 $U_n=I+n e_1(0,1,1)$ 将 $(y_2,y_3)$ 送到 $(y_2,y_3)/(1+ns)$，其中 $s=y_2+y_3$。雅可比行列式为 $(1+ns)^{-3}$，像的面积占比为 $(n+1)^{-2}$。当 $0\le a\le1$ 时，角区 $s\le a$ 的重新抽样概率为 $a^2$，继承概率为 $((n+1)a/(1+na))^2$。在 $j_n\ge1$ 的区域，有符号的概率差达到最大，补集给出这个差的相反数。

对连续照明，记 $p_n$ 为根坐标中角区 $s\le1/(n+1)$ 的质量，则 $p_n\sim w(e_1)/(n+1)^2$。继承后再连续选中标记角固定 $m$ 次的概率 $p_{n+m}/p_n\to1$，而重新抽样的对应概率 $p_m$ 随 $m$ 增大趋于零。中央子胞的列依次为 $e_2+e_3,e_3+e_1,e_1+e_2$。其映射以 $-1/2$ 的比例向重心 $b_0=(1,1,1)/3$ 收缩。两个归一化分布相同意味着密度经迭代按固定比例变化。重心处的正性使该比例为一，再由连续性得到密度为常数。

完整证明由 Lean 内核检查。
:::

当 $n=3$ 时，四种结果的读数给出 $39/100$。若能读取整个局部方向，最优边界为 $s\approx0.506614033$，全变差为 $V_3\approx0.390079297$。当 $n=7$ 时，精确角区 $s\le3/7$ 的继承概率为 $36/49$，重新抽样概率为 $9/49$，故 $V_7=27/49$。上面的显式渐近速率采用均匀平面照明。对于中央子胞，密度正比于 $\lVert y-b_0\rVert^\alpha$（$\alpha>0$）的例子说明了固定点正性条件的作用。这些密度在 $b_0$ 处为零，经过中央重启后仍保有原归一化分布。[来源说明](https://github.com/the-omega-institute/trureturing/blob/61d9cb2b64edf343828d7d5e8e3ca92feb8ef82e/Library/QuantumGeometry/loning2026octantrestart.md)

若只读后三位，还能辨别多少差异？继续采用均匀照明，沿用本章的编号，令 $0$ 表示标记角胞，$3$ 表示中央子胞。若某个后缀三角形三个顶点的径向坐标为 $s_1,s_2,s_3$，将 $U_n$ 作用于面积公式里的三列齐次坐标，得到该胞继承面积与新抽样面积之比 $(n+1)^2/\prod_i(1+ns_i)$。除 $000$ 外，另外 $63$ 胞中比值最大者为 $003$，三个径向坐标为 $(1/3,1/4,1/4)$。同父的另两个角胞坐标为 $(1/3,1/3,1/4)$，父胞外的顶点均满足 $s\ge1/3$。因此，单独观察 $000$ 达到全部 $64$ 门的最优全变差，当且仅当 $(1+n/3)(1+n/4)^2\ge(n+1)^2$，即 $n^2\ge37n+56$。满足条件的最小整数为 $39$。单元 $000$ 是角区 $s\le1/4$。按 loning 的面积计算，重新抽样的面积为 $1/16$，继承面积为 $((n+1)/(n+4))^2$。两者相减给出阈值后的全变差，极限为 $15/16$。若能观察全部局部方向，极限为一。在 $n=3$ 和 $n=7$ 时，对门概率差的正部求和，分别得到 $39/100$ 和 $2563/4655$。[64 门精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/afa9b80987a635b781d4e133acc63e2555605e6d/experiments/ch39-omega-research/replay/route-readout-certificates/corner_return_variation.py)

## 继承截面与闭合弧

<a id="mirror-arc-qomega-octarcon-native-return-group"></a>

**MODEL · 两次正交回到同一网点，切标架共有几种终态？** 采用[原生正交网点实验](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-mesh-orthogonal-return)的端点规则。每步用一个 §38.18 双侧门，将当前射线送到与它正交的八分球网点，允许一步跨越整条母胞边。从 $[i]$ 出发，基点只会经过 $[i],[j],[k]$。在 $[i]$ 重合时，统一取代表元 $i$，在环境射影三空间的切空间 $i^\perp=\operatorname{span}(1,j,k)$ 比较标架。任意长度的闭路在此恰有 **12 种切向作用**，全部在两步内出现。

具体地，把闭路的整体符号选成 $H(i)=i$。若 $H(q)=aq\bar b$，就有 $ai=ib$，从而对每个纯虚四元数 $v$ 有 $H(iv)=ibv\bar b$。右因子 $b$ 属于 $24$ 个 Hurwitz 单位，对径两个单位给出同一共轭旋转，故切向作用包含在正四面体的 $12$ 元旋转群内。精确枚举 $64^2$ 个两门词，得到 $128$ 个合法正交返回，其中四种切向作用各出现 $16$ 次，余下八种各出现 $8$ 次。给定带方向的切标记 $j+k$，终点能读出全部 $12$ 种。若只在纯虚球面的切平面 $\operatorname{span}(j,k)$ 内制备标记，允许在整个环境切空间中读取输出无向直线，则再多标记也至多辨认六种：原生返回 $\operatorname{diag}(1,1,-1,-1)$ 同时反转此平面的每个向量。单个 $[j+k]$ 就达到六种，输出为 $[j\pm k],[1\pm j],[1\pm k]$。若可在环境切空间中准备 $[1+j+2k]$，一条无向直线又能辨全 $12$ 种。此项计数比较双侧门的微分；弧上平行输运与经过时间各有自己的观测规则。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424257353)

<a id="mirror-arc-qomega-octarcon-native-round-joint"></a>

**MODEL · 同一条正交返回路，门微分与圆弧平行输运何时一致？** 在[原生正交返回实验](#mirror-arc-qomega-octarcon-native-return-group)中，每个门将当前单位四元数轴 $u$ 送到垂直的带符号轴 $v$。在单位三维球面上用这两个实际端点之间的短大圆弧作为插值。在同一起点准备两个相同的切标记，一个按门的微分 $N$ 移动，另一个沿弧作圆度规的平行输运 $P$。圆弧将 $u$ 旋到 $v$、将 $v$ 旋到 $-u$，其余垂直方向保持不动。回到射影网点 $[i]$ 时，两个标记统一在代表元 $i$ 处比较。

::: {.theorem #thm-ou-round-orthogonal-quarter-arc-transport title="正交四分之一弧上的实际圆度规平行场" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/StrictReunion/OrthogonalTransport.round_orthogonal_arc_transport"}
设 $p,q$ 为正交的实单位四元数，$w$ 满足 $\langle p,w\rangle=0$。取 $c(t)=p\cos t+q\sin t$、$F(t)=w-\langle q,w\rangle q+\langle q,w\rangle(-p\sin t+q\cos t)$，内积为实四元数内积。$c$ 在 $0,\pi/2$ 的端点为 $p,q$，$F$ 的两端为 $w,w-\langle q,w\rangle(p+q)$。对每个实数 $t$ 均有 $\|c(t)\|=1$、$\langle c(t),F(t)\rangle=0$ 和 $F'(t)=-\langle q,w\rangle c(t)$。
:::


逐步枚举得到 $96$ 对返回标架。十二种门微分与八种平行输运的每种组合都可在至多四步内实现。在 $128$ 个两步返回词中，有 $32$ 个使两标架完全相同。三个正交步的 $1024$ 个返回词中，无一使两者相同。原因也适用于开路径：每段圆弧交换两个坐标轴，每个合法原生门在四个坐标上的置换却是偶置换。因此相对作用 $P^{-1}N$ 在起点三个切坐标上的置换符号恒为 $(-1)^n$，其中 $n$ 为步数。射影端点可以重合，这项标架读数仍能区分一步与两步。四步的界来自有限状态遍历；这些计数只使用给定门和圆度规。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424635758)

<a id="mirror-arc-qomega-octahedral-parity-fidelity-optimum"></a>

**一条实标记最多能把八面体转动的两种置换奇偶性分开多远？** `MODEL` 在[同一步搬运两根标记](#mirror-arc-qomega-octarcon-native-round-joint)的实验中，让原生搬运 $N$ 与圆球平行搬运 $P$ 沿同一回路作用于同一单位实标记 $v$ 的两个副本。单独看时，$N$ 有 $12$ 种作用，$P$ 有 $8$ 种。它们的相对作用 $R=P^{-1}N$ 遍历全部 $24$ 个保向带符号置换矩阵。两枚返回标记的保真度为 $F_R=((Pv)^\top Nv)^2=(v^\top Rv)^2$。把坐标置换为偶、奇的各十二个转动分作两类，考察两类保真度读数之间的最小绝对差。`ARGUED` 它在所有实射线上的最大值是 $1/8$。取等射线恰为 $(0,1,\sqrt3)$ 的带符号坐标置换像。有理射线可任意逼近此值。

把标记写成与 $(x,y,1)$ 成比例，$0\le x\le y\le1$。`ARGUED` 在 $y-x-xy\ge y^2$ 的区域，比较一个偶三循环与绕中轴的奇四分之一转。未归一化的内积分别为 $y-x-xy$、$y^2$，故归一化后的平方差至多 $y^2(1-y^2)/(1+x^2+y^2)^2\le1/8$，取等要求 $x=0$、$3y^2=1$。`CERT` 将有序区域按二进中点细分，最深四层，六个盒满足上述解析条件，另二十个盒各有一对读数的区间距离严格小于 $1/8$。最优射线上偶类读数为 $\{1,1/4,3/16\}$，奇类为 $\{0,1/16,9/16,3/4\}$。整数标记 $(0,1,2)$ 的跨类最小间距为 $3/25$。`ARGUED` 若保真度估计值的绝对误差严格小于 $3/50$，它保证判对奇偶类；误差等于该值时两个容许区间相交。最优实标记的对应门限为 $1/16$。只作一次成功概率为 $F_R$ 的伯努利测量时，两类可以产生同一个二元结果。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424683989)

<a id="mirror-arc-qomega-octarcon-three-binary-trials"></a>

**MODEL · 终点每次只给一个二值读数，至少几次才含有奇偶信息？** 接着[单根标记的保真度实验](#mirror-arc-qomega-octahedral-parity-fidelity-optimum)，让奇、偶步数先验各半，每一类中的十二种相对旋转等概率。可以在路径之前均匀抽一个四面体旋转 $T$，用门微分为 $T$、圆弧输运为恒等的闭路实现。于是相对旋转 $R$ 变为 $RT$，原步数奇偶保留。固定所抽的旋转，每次重新制备同一个单位标记 $v$，观察一次成功概率为 $F=(v\cdot Rv)^2$ 的二值检测，各次在给定旋转后相互独立。

`ARGUED` 设 $A,B,C$ 为 $v$ 的三个坐标平方。分别对两类旋转求和，$F$ 的一阶、二阶矩均相同，三阶矩的偶类减奇类之差为 $\Delta=5(A-B)^2(B-C)^2(C-A)^2$。因此任何一次或两次检测记录在两类中的分布都相同。三次检测首次含有奇偶信息当且仅当 $A,B,C$ 两两不同。若两项相等，选一根轴 $e_i+e_j$ 或 $e_i-e_j$ 使它垂直于 $v$。绕该轴半转的保向矩阵 $S$ 交换这两条坐标轴且满足 $Sv=-v$。配对 $R\mapsto RS$ 交换两个奇偶类并保持 $F$，故无论重复多少次，全部二值记录在两类下分布相同。三次检测中，恰有 $0,1,2,3$ 次成功的概率差依次为 $-\Delta,3\Delta,-3\Delta,\Delta$。成功次数为奇数就判偶步，反之判奇步，正确率为 $1/2+2\Delta$。为使它最大，可把三个坐标平方都减去最小值再归一化，这只会增大非零的差积。于是只需求 $(0,t,1-t)$ 上 $t(1-t)(1-2t)$ 的最大值，在 $t=(3-\sqrt3)/6$ 处得到最佳三次判别率 $16/27$。有理射线 $(0,1,2)$ 给出 $3701/6250$。这个三次界限针对同一标记、固定旋转和指定二值检测。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424715652)

<a id="mirror-arc-qomega-octarcon-three-spectral-trials"></a>

**MODEL · 三次检测共用一个零点纵坐标时，残留多少步数奇偶信息？** 沿用[三次二值检测](#mirror-arc-qomega-octarcon-three-binary-trials)中的等先验、类内均匀旋转和固定标记。对固定素数 $p$，从 $0<\gamma\le T$ 的零点纵坐标按重数等概率抽取一项，独立于旋转。用 $z=\cos(\gamma\log p)$ 校准对称翻转检测器：给定真保真度 $F$ 与 $z$，一次读一的概率为 $(1-z)/2+zF$。三次检测可共用一个 $\gamma$，也可逐次独立抽取。给定各次校准与固定的 $F$ 后，检测结果独立。判读者知道抽样规则，只收到三个输出位，每次实现的纵坐标与可见度留在校准装置内。

把三项二值概率相乘，奇偶两类的一阶、二阶保真度矩相等，余下的三阶差只乘以 $\mathbb E[z_1z_2z_3]$。设同一单位标记的坐标平方为 $A,B,C$。对该标记的最佳判读正确率是 $1/2+10(A-B)^2(B-C)^2(C-A)^2|\mathbb E[z_1z_2z_3]|$。在三次检测开始前优化共同标记，最优坐标平方为 $(0,t,1-t)$ 的排列，其中 $t=(3-\sqrt3)/6$。相应三次正确率为 $1/2+(5/54)|\mathbb E[z_1z_2z_3]|$。记 $m_k$ 为 $\cos(k\gamma\log p)$ 的样本平均，独立抽取时乘子为 $m_1^3$，共用一项时为 $(3m_1+m_3)/4$。共轭零点给出相同余弦。[经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出 $|p^{k\rho}|=p^{k/2}$。[附录 C 的固定频率兰道公式](appendix-c.md#尖截断的陆道和) 配合 $\Lambda(p^k)=\log p$，给出 $m_k\sim-(\log p)/(p^{k/2}\log T)$。故独立抽取的判别优势按 $(\log T)^{-3}$ 衰减，共用一项时按 $(\log T)^{-1}$ 衰减。用前十万个正纵坐标、取 $p=2$，区间复算得到两种采样的最佳正确率分别约为 $0.500018459$ 和 $0.504733318$。这里 RH 进入的是频谱校准，是否共用同一纵坐标是观察者的实验选择。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424816942)

<a id="mirror-arc-qomega-octarcon-shared-address-resonance"></a>

**MODEL · 三个单钟均值随截断高度趋于零的地址钟能否共同读出路径奇偶？** 把[三次频谱检测](#mirror-arc-qomega-octarcon-three-spectral-trials)的三个地址分别设为 $a=14$、$b=65$、$c=910=ab$，两类先验各半，类内均匀抽取一个旋转并在三次检测中固定。每个独立的高度样本从 $0<\gamma\le T$ 的正零点纵坐标按重数均匀抽取。三次使用同一根在实验前选优的单位标记，其坐标平方可取 $(0,t,1-t)$，$t=(3-\sqrt3)/6$。若有两个坐标平方相同，即使三钟共用纵坐标，判对概率也只有 $1/2$。早先的实验用这些钟的矩判断是否共用纵坐标。参见[三符号实验的推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7413078830)。这里用相同的矩判断原生步数奇偶。三钟共用纵坐标 $\gamma$ 时，设 $A=\gamma\log a$、$B=\gamma\log b$。三份可见度的乘积满足
$$\cos A\cos B\cos(A+B)=\tfrac14[1+\cos(2A)+\cos(2B)+\cos(2A+2B)].$$
`ARGUED` 常数项来自整数恒等式 $14\cdot65=910$。三个单钟、任意两个钟的乘积，以及上式右侧的非恒定项，其固定频率都对应非素数幂。对两个钟用积化和差即可核对，包括比值 $65/14,65,14$。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 与[附录 C 的尖截断估计](appendix-c.md#尖截断的陆道和) 把这些平均值约束为 $O(L)$，其中 $L=\log(T)/T$。

因此三钟全部共用纵坐标时，乘积平均为 $1/4+O(L)$，三次检测判断正交步数奇偶的最佳正确率趋于 $113/216$。两钟共用同一样本、第三钟独立重抽时，超出随机猜测的优势为 $O(L^2)$；三个钟各自独立时为 $O(L^3)$。`CERT` 用上述最优标记及前十万个正零点纵坐标做区间复算，三钟共用的正确率约为 $0.52314850$，只有两钟共用的三种方式均距 $1/2$ 不到 $3\times10^{-9}$。对这三个地址和上述抽样律，随 $T$ 增大，每个单钟可见度的均值和每对钟的乘积均值都趋于零，三钟共用样本的乘积均值却趋于 $1/4$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424862106)

<a id="mirror-arc-qomega-octarcon-clock-gram"></a>

**MODEL · 三个地址钟的有符号读数能否属于同一实标架？** 令 $x,y,z$ 为[三个地址](#mirror-arc-qomega-octarcon-shared-address-resonance)读出的余弦。用它们作三个非对角元、对角全取 $1$，候选格拉姆行列式为 $D=1+2xyz-x^2-y^2-z^2$。

`ARGUED` 三个钟共用一个纵坐标时，读数为 $\cos A,\cos B,\cos(A+B)$，恰是平面中方向角为 $0,A,A+B$ 的三个单位向量之间的内积，所以逐次都有 $D=0$。

`ARGUED` 让任意一个钟独立重抽、另两个钟共用一个纵坐标。随截止高度增大，三个折叠角 $(a,b,c)=(\arccos x,\arccos y,\arccos z)/\pi$ 趋于单位立方体上的均匀分布。理由是 $\log14,\log65$ 的每个非零整数组合取指数后，至多取一次倒数就是固定的非素数幂，[附录 C](appendix-c.md#尖截断的陆道和) 的估计与[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 消去相应的非恒定傅里叶系数。把两相位之一换成两者之和保留环面上的均匀分布。配方给出 $D=(1-x^2)(1-y^2)-(z-xy)^2$，故 $D\ge0$ 等价于 $|a-b|\le c\le1-|1-a-b|$。不满足的点占据四个体积各为 $1/6$ 的角部四面体，所以 $D<0$ 的极限概率是 $2/3$，$D>0$ 的概率是 $1/3$。前一种读数无法作为同一组三个实单位向量的内积。

`NUM` 以头十万个正纵坐标的全部 $10^{10}$ 个抽样索引对复算，仅刷新母地址 $910$ 时，有 $6\,666\,433\,309$ 至 $6\,666\,434\,290$ 对严格给出 $D<0$。界限计入了纵坐标表的舍入误差。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7425135714)

<a id="mirror-arc-qomega-octarcon-phase-cycle"></a>

**MODEL · 观察者能否对每次输入都单独提取三钟的相位差？** 在[三地址钟](#mirror-arc-qomega-octarcon-shared-address-resonance)的三个输入相位 $A,B,C$ 上加入一组已知偏移 $(\alpha,\beta,\alpha+\beta)$。观察者按固定概率抽取设置，将不同设置下的三次检测记录合并统计。记 $U=e^{2i\alpha},V=e^{2i\beta}$。积化和差给出，三份可见度的乘积在设置上的平均对所有 $A,B,C$ 都恰为 $\cos(A+B-C)/4$，其充要条件是 $\mathbb EU=\mathbb EV=\mathbb E(UV)=0$。这三个条件分别消去三个不同的傅里叶频率。若地址为 $14,65,910$ 且共用一个纵坐标，则 $A+B-C=0$ 对每一个纵坐标成立。即使只用一个固定纵坐标，在前述等先验三次检测模型下，判断步数奇偶的最佳正确率也恰为 $113/216$。

等概率取 $\alpha=\beta=\pi j/3$，$j=0,1,2$ 即可。最少需要三个设置，因为 $1,U,\overline V$ 是设置概率内积下的三个正交单位向量。相应矩阵每行的模平方和为 $3w_j\le1$，所以只有三个设置时各权重均为 $1/3$，且三个 $U$ 必为单位圆上的正三角形顶点。若所有偏移的正弦与余弦须为有理数，则任意两个 $U$ 的比均在 $\mathbb Q(i)$，其中没有本原三次单位根。此时最少四个设置，独立等概率取 $\alpha,\beta\in\{0,\pi/2\}$ 就能达到。同一项相位差因此既可用三个一般设置提取，也可完全用四个有理四分之一转提取。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424929083)

<a id="mirror-arc-qomega-folded-gram-distance"></a>

**每路角读数容许多大误差，才能掩盖相位无法闭合的现象？** `MODEL` 在[三地址格拉姆实验](#mirror-arc-qomega-octarcon-clock-gram)中，以半圈为单位测三枚无向折叠角 $a,b,c$。把三个角调到连续闭合曲面 $S$ 时，三项改变量的最大值最小可达 $d$。实际共用一个零点纵坐标所得的三元组在 $S$ 上构成可数稠密子集，到它们的距离有相同的下确界。`ARGUED` 取 $a+b+c,a+b-c,a-b+c,-a+b+c$ 到偶整数距离的最小值 $m$，则 $d=m/3$。每个带符号和的改变量至多为最大单角改变量的三倍。反过来，按符号将残差三等分给三个坐标，再取各坐标到偶整数的距离，把角折回 $[0,1]$，仍满足闭合条件，各坐标的位移也不会增大。

`ARGUED` 三个折叠角独立均匀时，所需调节量大于 $r\ge0$ 的概率为 $\tfrac23(1-3r)_+^3+\tfrac13(1-6r)_+^3$，其中 $x_+=\max(x,0)$。格拉姆行列式为负的四个角四面体总体积为 $2/3$。在每个角区，三坐标到外顶点的距离之和为 $1-m$，因此保留 $m>3r$ 会将边长缩至原来的 $(1-3r)_+$。中央四面体的行列式为正，体积为 $1/3$。它的四个面约束余量 $a+b-c,a+c-b,b+c-a,2-a-b-c$ 之和为 $2$，各自除以二就是重心坐标，最小余量等于 $m$。保留 $m>3r$ 将其边长缩至原来的 $(1-6r)_+$。因此在 $0\le r\le1/6$ 上恰有 $\Pr(d\le r)=12r-54r^2+90r^3$，对尾分布积分得 $\mathbb E d=5/72$。容差取 $1/6$ 时，独立均匀极限下恰有 $11/12$ 的三元组落在容差内。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7425190821)

<a id="mirror-arc-qomega-octarcon-three-height-witness"></a>

**MODEL · 三只钟是否真正共用一个高度？** 采用[相位差读数](#mirror-arc-qomega-octarcon-phase-cycle)，分别用子地址 $(2,1),(1,2),(3,5)$ 校准，每行的母地址都是该行两个子地址的积。地址 $1$ 的对数频率为零。设 $x=\gamma_1-\gamma_3,\ y=\gamma_2-\gamma_3$。`ARGUED` 前两行的余弦读数都等于 $1$ 当且仅当 $(x,y)=2\pi(m,n)/\log2$。第三行再取到 $1$ 就要求 $m\log3+n\log5=\ell\log2$。素因子分解唯一性给出 $m=n=0$。对任意实高度，三行也是最少的。两行实线性相位若不满秩就有非零核；若满秩，就能把某个非零输入恰好送到整圈格点。在同一联合抽样律下重复实验，三行的余弦期望全为 $1$ 同样等价于三个高度几乎处处相等。

这个判据对读数误差有多敏感？取 $\gamma_j\in[0,75000]$，设各行相位至最近整圈的距离都不超过 $\epsilon$ 弧度。若 $\epsilon<6.35926162356\ldots\times10^{-9}$，前两行的整圈数只能是零，故 $|x|,|y|\le\epsilon/\log2$。精确临界值是 $2\pi$ 乘以 $0<\max(|m|,|n|)\le8274$ 时 $m\log_2 3+n\log_2 5$ 到最近整数的最小距离，再除以 $1+\log_2 15$。`CERT` 用区间算术将两列分数部分排序，最近异列邻点给出 $(m,n)=\pm(2791,1312)$。`ARGUED` 在临界值处，前两行误差均朝抵消第三行残差的方向取满，能让 $|x|$ 约为 $25299.63$、$|y|$ 约为 $11892.91$ 的一组三高度同时通过。这个最紧界控制窗口内的任意实高度。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7425004826)

<a id="mirror-arc-qomega-eight-zero-pairing"></a>

**模型 · 八对正负零点在两条路上怎样配对？** 对[参考时延可调的等输运路径](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426704044)，选前八个黎曼零点正纵坐标 $g_i$ 及其相反数。假设两路可交换、同时翻号保持联合分布，且单路各绝对高度的边缘概率 $p_i>0$ 已知。需推断的概率有 $64$ 项。八项记录同一绝对高度而符号相反。其余 $2\binom82=56$ 项对每对不同高度记录同号与异号，已把两种路线次序相加。同一高度且同号的概率可用 $p_i$ 消去。独立制备的分布处于允许域内部。Octarcon 密度矩阵的 $8$ 个对角位置和 $56$ 个非对角位置给出相同的计数。这里的自由坐标是固定边缘后的经典抽样概率，两者的对应仅涉及计数。

在扫描中固定两路时延 $x,y$ 和同一份联合分布。在两端使用同一挂钟原点，各路在装置内部将校准后的延迟减去共同参考时延 $r$，再乘本路的带号高度，得到相位 $(x-r)\Gamma_1$ 与 $(y-r)\Gamma_2$。估计者仅见二值探测器符号，其均值为 $V(h)$，负端口概率为 $D(h)/2$。设 $\delta=x-y>0$、$h=r-(x+y)/2$，读取余弦可见度 $V(h)=\mathbb E\cos((\delta/2-h)\Gamma_1+(\delta/2+h)\Gamma_2)=1-D(h)$。从 $V(h)$ 扣除 $\sum p_i\cos(g_i\delta)$ 后，各未知质量的系数均为 $c[\cos(\omega h)-\cos(\omega\delta/2)]$。同一高度异号的 $(\omega,c)$ 为 $(2g_i,1)$；不同高度同号的为 $(g_j-g_i,\cos((g_j+g_i)\delta/2))$；不同高度异号的为 $(g_j+g_i,\cos((g_j-g_i)\delta/2))$。正负零点的区间计算给出这 $64$ 个频率的最小间距大于 $0.05945$。

把两条路径固定，仅取 $h_j=j\delta/128$，$0\le j<64$。置 $z_k=\cos(\omega_k\delta/128)$，则第 $k$ 列除以 $c_k$ 后的元素是 $T_j(z_k)-T_{64}(z_k)$。添加节点 $1$ 与行 $T_{64}$ 便得到切比雪夫多项式的范德蒙德行列式；$\delta$ 充分小时各节点不同，各 $c_k$ 非零。故 $64$ 个精确总体均值足以恢复全表，少一个标量读数就在允许域内部留下核方向。在所列网格，按上确界范数从可见度误差到概率误差的放大至多为 $O(\delta^{-128})$。只在 $|h|\le\delta/2$ 取样的任何方案，即使自适应选点，也有 $\Omega(\delta^{-128})$ 的最坏放大。在 $\delta=1/1024$，实际测量矩阵行列式绝对值的常用对数约为 $-14790.65$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426836101)

<a id="mirror-arc-qomega-finite-gain-shots"></a>

**模型 · 要用几次二值检测落实[共同增益扫描](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427387705)？** 在前八对共轭零点的十六个带号高度上，取有序载频 $w=xX-yY$、$\delta=x-y>0$ 且 $0<\delta/x\le0.00034$。上述间隔证书给出最小载频间距大于 $2.4083\delta$，相应的标定矩阵满足 $\|G^{-1}\|_\infty\le2$。在已标定的 $H\ge10.2/\delta$ 范围内，各次独立制备共用同一配对律。每次从 $[0,H]$ 均匀抽取增益 $t$，等概率选择实部或虚部探测器，读出均值等于该分量的二值符号 $B=\pm1$。实部读数记为 $Z=2B$，虚部读数记为 $Z=2iB$。对每个可能配对频率 $w_j$，同一次试验都可更新统计量 $\Re(Ze^{-itw_j})$，其取值介于 $-2$ 与 $2$。期望统计量向量满足 $\mathbb E Y=Gp$，其中 $G_{jk}=\operatorname{sinc}(H(w_j-w_k))$，$p$ 是配对概率向量。

以 $N$ 次独立读数的平均估计 $\mathbb E Y$，再用已知的 $G^{-1}$ 解出 $p$。若 $N\ge\lceil32\log(512/\alpha)/\epsilon^2\rceil$，有界变量集中不等式与 $256$ 项的并集界保证，以至少 $1-\alpha$ 的概率，全部配对概率的绝对误差均不超过 $\epsilon$。在这个模型里，缩短路径会提高所需最大增益；这个试验次数上界对路径长度一致。若真时延与标定中心各相差至多 $e_x,e_y$，且标定矩阵满足前述界，最后的概率误差另加至多 $2Hg_{\max}(e_x+e_y)$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427437562)

<a id="mirror-arc-qomega-ordered-pair-tests"></a>

**模型 · 怎么检验[八对零点实验](#mirror-arc-qomega-eight-zero-pairing)中的路线交换对称性？** 仍以八对带号高度为输入，已知两条路线的边缘分布相同，同时翻号保持联合律。若允许路线次序影响配对，待定参数增至 $113$ 项。$16^2$ 个有序状态经同时翻号归为 $128$ 组，两套已知绝对高度边缘带来 $15$ 个独立约束。先前 $64$ 个对称分量保留在镜面参考读数的平均值中。另有 $49$ 个分量进入镜面参考读数之差。

对 $i<j$，令 $e_{ij},o_{ij}$ 分别表示同号与异号时，先读 $g_i$ 再读 $g_j$ 的概率减去倒序概率（这里用绝对高度标记）。共 $56$ 项；在八个高度节点上，$e_{ij}+o_{ij}$ 各边的流入与流出相等，其中七个条件独立。令 $A_{ij}=g_i+g_j,\ B_{ij}=g_j-g_i$。将参考偏移从 $h$ 反射到 $-h$，可见度差的一半为

$$
-\sum_{i<j}\bigl[e_{ij}\sin(A_{ij}\delta/2)\sin(B_{ij}h)+o_{ij}\sin(B_{ij}\delta/2)\sin(A_{ij}h)\bigr].
$$

这 $56$ 个频率互不相同；$\delta$ 充分小且为正时，整个扫描为偶函数恰等价于配对分布可交换。边缘相等使 $h=t\delta$ 下的二阶总项消失。取某对 $e_{ij}=-o_{ij}\ne0$，即可让所有偶读数保持原值，而在 $0<t<1/2$ 的偏置上产生四阶差异。这提供了对抽样次序的检验，两条几何路径的端点、总长和带号输运仍由原构造固定。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7426891792)

<a id="mirror-arc-qomega-ordered-stable-calibration"></a>

**模型 · [可交换性检验](#mirror-arc-qomega-ordered-pair-tests)发现路线有序后，怎样复原全部配对概率？** 对前八对带号高度，令 $W_{ij}$ 为依次抽中绝对高度 $g_i,g_j$ 的概率，$S_{ij}$ 为同一事件上两路符号乘积的无条件加权和。同时翻号保持联合分布时，具体带号结果 $(\sigma g_i,\tau g_j)$ 的质量是 $(W_{ij}+\sigma\tau S_{ij})/4$。已知边缘 $p_i$ 确定 $W$ 的最后一行与最后一列，因而需恢复 $49$ 个 $W_{ij}-p_ip_j$ 和全部 $64$ 个 $S_{ij}$。

允许两臂独立设定正时延 $s,t$，且标定与目标实验使用同一配对律。令 $c_i(s)=\cos(sg_i)$、$u_i(s)=\sin(sg_i)$，测量值便是 $c(s)^\top Wc(t)+u(s)^\top Su(t)$。从 $1/20,2/20,\ldots,2$ 的网格选取 $113$ 对时延。扣去已知边缘的贡献后，区间算术给出的逆变换，从各次均值到任一具体带号概率的最大绝对行和小于 $1.839$。在边缘与时延已准确标定的前提下，每个余弦均值误差至多为 $\eta$，每个带号结果的概率误差就至多为 $1.839\eta$。该界允许初态终态有不同的顺序相关；每个均值须由足够多次制备估计。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427022131)

<a id="mirror-arc-qomega-shot-aperture-tradeoff"></a>

**模型 · 两条路的钟差变小时，需要重复多少次二值测量？** 对同端点、同长度、同带符号旋量输运的两条 Octarcon 路径，记校准后的延迟为 $x>y>0$，钟差为 $\delta=x-y$。在前八对共轭零点的十六个带号高度上取任意固定的 $16\times16$ 有序联合概率表，两端边缘各自在十六个高度上均匀。每次试验从同一表重新独立抽取一对。每次在增益 $|t|\le H$ 下选实部或虚部，读一个取值 $\pm1$ 的结果，给定此前所有设置与读数及本次设置，其条件均值为所选的 $\mathbb E e^{it(xX-yY)}$ 分量。设 $Hx\ge A_0>0$、$\delta/x$ 足够小且边缘均匀。以置信度 $1-\alpha$ 将每格概率估到绝对误差 $\epsilon$，最坏情形所需的次数为 $\Theta\!\left(\epsilon^{-2}\max\{1,(H\delta)^{-2}\}\log(1/\alpha)\right)$，其中 $0<\epsilon\le1/1024$、$0<\alpha\le1/4$。常数可依赖 $A_0$ 和这八对高度。下界允许根据此前读数选择增益和探测器，上界只需独立随机选设置。在书中[腰环外](https://github.com/the-omega-institute/trureturing-books/pull/7607)和[从腰环斜向出发](https://github.com/the-omega-institute/trureturing-books/pull/7617)的构造中，$x=\Theta(L^2)$，而 $\delta$ 分别为 $\Theta(L^4)$ 和 $\Theta(L^6)$。取 $H$ 与短路径长度 $L$ 的 $L^{-2}$ 成正比，固定精度和置信度时，腰环外需要 $\Theta(L^{-4})$ 次，从腰环斜向出发需要 $\Theta(L^{-8})$ 次。原因在于等延迟时不可见的联合分布扰动，在差分增益 $H\delta$ 的一阶才出现，而二值采样的标准误差按次数的平方根倒数下降。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427583451)

<a id="mirror-arc-qomega-small-aperture-moment-cost"></a>

当[共同增益的最大值](#mirror-arc-qomega-shot-aperture-tradeoff)连第一臂的相位也无法充分展开时，恢复全部联合概率需要多少次独立测量？令 $A=Hx$、$r=(x-y)/x$、$B=Ar$，其中 $0<y<x$，每发选择 $|t|\le H$ 并读取正弦或余弦的一个二值结果。在前八对零点的十六个带号高度上，两路的边缘分布各自已知，对全部十六个高度赋予正概率，且在同时将该路各高度翻号时保持不变。两路的联合分布可以是这两个给定边缘的任意耦合。采用精确标定。对充分小的 $A,r>0$，若要求各格误差至多 $\epsilon$、失败概率至多 $\alpha\le1/4$，在所有可行的联合分布中，最坏情形所需发数的阶为
$$\Theta\!\left(\frac{\log(1/\alpha)}{\epsilon^2r^2A^{450}}\right)=\Theta\!\left(\frac{\log(1/\alpha)}{\epsilon^2B^2A^{448}}\right).$$
这里 $\epsilon>0$ 需足够小以容许在给定边缘内扰动，两臂每次均从同一固定联合分布取得新样本。渐近常数和适用邻域尚未给出实用数值。

`CERT` 同时反号下，零边缘扰动的偶、奇部分分别有 $113,112$ 维。反射第二指标，把交换反对称的列除以 $r$。偶块取 $2,4,\ldots,226$ 阶矩，奇块取 $3,5,\ldots,225$ 阶矩。真实零点的区间运算验证，两组归一化矩阵在 $r=0$ 处的极限均可逆。分别选 $d=113,112$ 个增益 $t_j=Hj/d$，范德蒙德矩阵将余弦、正弦的均值误差放大至多 $O(r^{-1}A^{-226})$、$O(r^{-1}A^{-225})$ 倍。此处余弦读数的方差为 $O(A^2)$，于是两种读数达到同一发数阶。

`ARGUED` 对每个已知的小 $r>0$，可在 $112$ 维奇块中选择一个扰动，使 $3$ 至 $223$ 阶的 $111$ 个奇矩同时为零。已知边缘已消去一次矩。其同步可见部分大小为 $O(r)$，因为前 $64$ 个同步奇矩可从互异正频率上恢复该部分。对于整个增益窗口，所得两个备选分布的余弦读数完全相同，正弦均值最多相差 $O(\epsilon r A^{225})$。逐发相对熵上界对所有历史均成立，故自适应选取增益也不能降低上述最坏情形的阶。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427724531)

<a id="mirror-arc-qomega-unlabelled-clocks"></a>

**模型 · 观察者只丢掉时钟与路径的对应关系，还能分辨什么？** 两条路径的延迟 $x,y$ 都已校准。每次读数独立重抽接线开关，以固定概率 $p$ 按原顺序接入两钟，否则对调。开关独立于本次制备的高度对、测量设置以及所有先前试验。两种相位分别为 $t(xX-yY)$ 与 $t(yX-xY)$，事后不记录接法。把前八对共轭零点的第二个带符号高度取反，记两端的联合概率表为 $P$，两端边缘均匀。交换时钟等价于转置这张表。因此所有读数都来自 $Q=(P+P^\top)/2+(2p-1)(P-P^\top)/2$。当 $p=1/2$ 时，即使延迟不同，所有 $105$ 个反对称方向都不可辨。在能分开全部有序频率的增益比下，仍能恢复 $120$ 个对称方向。若 $p$ 未校准，存在两张处处为正、边缘完全相同的表，对所有增益给出相同读数。在均匀表上取一个有向三角循环，正向三格各加 $h$、逆向三格各减 $h$。取 $0<h<1/512$，扰动 $h$ 配 $p=1$，与扰动 $2h$ 配 $p=3/4$，读数逐项相同。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427721483)

<a id="mirror-arc-qomega-pure-order-memory"></a>

**模型 · 只记地址的一位，能挽回多少时钟顺序信息？** 在 Octarcon 的 $64$ 个地址中均匀取一处。令接线顺序 $O=\pm1$ 等可能，并独立于地址与零点对。给 $48$ 个地址赋 $a=1$，其余 $16$ 个赋 $a=0$。两类地址分别用四元数行 $(1,O)$ 和 $(1,\mathbf i)$ 制备八维有理纯态，其双叶读数的初始横、纵坐标为 $(Oa,0)$。取有理保留因子 $0<r\le1$ 与正整数 $n$。具体双叶通道将任一有理秩一正交投影输入的约化坐标 $(x,z)$ 送到 $(r^n x,(-1)^n z)$。经过 $n$ 步，在固定横轴测得符号 $Z$，条件均值为 $Or^na$。抹去地址后，固定接线的平均坐标为 $(3Or^n/4,0)$。若用单个有理秩一投影通过同一通道同时产生这两个坐标，逆转坐标传递即要求原像为 $(3O/4,0)$，三平方判据要求 $7/16$ 为三个有理平方之和，这与模八障碍矛盾。再问接线顺序能辨明多少。仅留 $Z$ 时，后验均值为 $3r^n Z/4$；多留一位标记地址属于哪一组，则为 $r^naZ$。后验均值的均方因此从 $9r^{2n}/16$ 升到 $3r^{2n}/4$，正好增加到原来的 $4/3$。在 $0\le a\le1$、平均 $a=3/4$ 的地址编码中，由 $a^2\le a$ 可知这个上界可达。 进一步在固定的对称布居基准上，令路径符号的条件均值随一个微扰参数 $\theta$ 变化为 $m_0+\theta O k+o(\theta)$，其中 $|m_0|<1$、$k\ne0$ 对所有地址相同。给定接线与地址，路径符号与标签独立，标签律不随 $\theta$ 改变。于是单发费舍尔信息为 $k^2\mathbb E[\mathbb E(O\mid\text{保留记录})^2]/(1-m_0^2)$，多留一位的局部信息也恰增为 $4/3$ 倍。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/7637#issuecomment-7427806365)

<a id="mirror-arc-qomega-dyadic-pure-resolution"></a>

**模型 · 哪些赤道平均值可由一个有理纯态精确给出？** 沿用同一八维双叶通道，$3/4$ 的例子可推广到任意有限地址深度。固定深度 $h\ge1$，给 $64^h$ 个等权地址各记 $0$ 或 $1$，平均值为 $a=k/64^h$。将横向输出除以已知保留因子 $r^n>0$，将纵向输出除以符号 $(-1)^n$。下文的距离和分母均按校正后的坐标计算。

**论证（ARGUED）· 有理数上的障碍。** 用分量为有理数的非零四元数对 $(U,V)$ 张成这个秩一投影的像。令 $S=|U|^2+|V|^2$、$z=(|U|^2-|V|^2)/S$、$w=2\overline U V/S$。横坐标为 $x=\operatorname{Re}w$，四元数范数的乘法性给出 $z^2+|w|^2=1$。反过来，对球面上的任意有理点 $(z,w)$，当 $z\ne-1$ 时取 $(U,V)=(1+z,w)$，则 $S=2(1+z)$，代回上式恰好得到 $(z,w)$。当 $z=-1$ 时取 $(0,1)$。因此 $(x,z)$ 可达当且仅当 $1-x^2-z^2$ 可写成 $w$ 的三个有理虚分量的平方和。在赤道 $z=0$ 上便得到 $1-a^2$ 的三平方判据。 该信道的冻结可达性命题给出了相应的完整输出矩阵。 [《量子计算的几何直觉》中的双叶信道可达域](https://github.com/the-omega-institute/trureturing-books/blob/9d210c21693d2b33c3b3234ec1222a1fd313bf32/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md?plain=1#L877)平均值 $0,1/2,1$ 的余量分别为 $1$、$3(1/2)^2$、$0$，均满足判据。将其余平均值约分为 $a=u/q$，则 $q=2^j$，其中整数 $j\ge2$，而 $u$ 为奇数，从而 $N=q^2-u^2\equiv7\pmod8$。若 $1-a^2$ 是三个有理数的平方和，将这三个数各乘以 $q$，再清去正公分母 $L$，即可得到 $A_1^2+A_2^2+A_3^2=L^2N$。当 $L$ 为偶数时，对四取模可知三个 $A_i$ 都是偶数。将这四个整数同时除以二，反复操作直到 $L$ 为奇数。此时等式右边模八余七，而平方数模八只取 $0,1,4$，三项之和不能余七。因此每一深度都恰有上述三个平均值可达。

**有限分辨率。** 设某纯态读数的两个坐标约分后分母均不超过 $D$。若横坐标异于 $u/q$，两者之差的绝对值至少为 $1/(qD)$。若横坐标恰为 $u/q$，纵坐标必非零，绝对值至少为 $1/D$。由此可知，该点到 $(u/q,0)$ 的最大坐标距离至少为 $1/(qD)$。当 $D$ 充分大时，取满足 $ud\equiv1\pmod{2q}$ 且不超过 $D$ 的最大正整数 $d$，令 $m=(ud-1)/q$。于是 $D-2q<d\le D$，$d$ 为奇数，$m$ 为偶数且 $0\le m<d$。正整数 $d^2-m^2$ 模八余一或五，由勒让德三平方定理可写成三个整数的平方和。所构造的纯态读数 $(m/d,0)$ 到目标的距离恰为 $1/(qd)$。对固定的 $u/q$，最近距离随 $D$ 增大而渐近于 $1/(qD)$。以不可达的地址平均值 $3/4$ 为例，$8/11$、$14/19$、$20/27$ 是趋近它的可达赤道纯态读数的横坐标。若只观测横坐标，则任意有理数 $a=p/q\in[-1,1]$ 都可达。由拉格朗日四平方定理可将 $q^2-p^2$ 写成四个整数的平方和，其中一个整数除以 $q$ 即给出未观测的纵坐标。上述二进平均值推广与分辨率估计来自 loning（2026）。

<a id="mirror-arc-qomega-wiring-posterior-memory"></a>

若观察者能保留本次[时钟接线顺序](#mirror-arc-qomega-unlabelled-clocks)的一条带噪记录，恢复两条路径的次序要付出多少采样成本？[§30.10.1](https://github.com/the-omega-institute/trureturing-books/blob/1c4c98e2703ddbce36dc907ad1c5d8f7c55f7d1a/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#L13) 讨论观察者保留的路径信息，这里将它具体化为给同一次探测保留接线标签。每发独立、等概率地取接线符号 $O=\pm1$，记录与本发读数配对的标签 $Z$。每次从同一份未知有序联合分布独立抽取高度对。开关与高度对、测量设置及以往全部试验独立。给定开关时，标签只依赖独立的记录噪声，与高度对、增益、测量象限及探测器噪声条件独立。设已标定的 $m(Z)=\mathbb E[O\mid Z]$，并记 $k=\mathbb E[m(Z)^2]$。每次制备均计入成本。

`ARGUED` 在固定测量设置下，以 $s,d$ 分别表示配对律对称、反对称部分的响应。二值读数 $Y$ 满足 $\mathbb E Y=s$ 与 $\mathbb E[m(Z)Y]=kd$。若 $k>0$，用 $m/k$ 对每次读数加权，便可无偏读出次序响应。在满足 $\mathbb E w=0$、$\mathbb E[wm]=1$ 的标签权重中，它的二阶矩最小，为 $1/k$。第一臂可分辨、$A=Hx\ge A_0>0$、$k>0$、$0<(x-y)/x$ 充分小、两端已知边缘在十六个带号高度上均匀，取 $0<\epsilon\le1/1024$、$0<\alpha\le1/4$。此时，以失败概率至多 $\alpha$ 将固定联合分布的全部配对概率同时估到最大绝对误差 $\epsilon$ 的最坏测量次数阶为 $\max(1,B^{-2})\log(1/\alpha)/(k\epsilon^2)$，其中 $B=H|x-y|$。按每发标签条件化，相对熵下界的检验对给出相同的成本阶。$k=0$ 时全部 $105$ 个反对称方向仍不可见。

以自然对数计算互信息 $I=I(O;Z)$。令 $f(v)=[(1+v)\log(1+v)+(1-v)\log(1-v)]/2$，则 $I/\log2\le k\le[f^{-1}(I)]^2$，取 $f$ 在 $[0,1]$ 上的逆。函数 $f(\sqrt u)$ 严格凸，对它分别用端点连线和詹森不等式即得两界。固定互信息时，每次都记录一条可靠度相同的二值标签可使 $k$ 最大。以概率 $I/\log2$ 完整保留接线符号，其余记录擦除标记，则 $k$ 最小。例如半比特给出 $0.5\le k\le 0.6083\ldots$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7427816337)

<a id="mirror-arc-qomega-pure-height-pell"></a>

**MODEL · 有限振幅寄存器中，纯态逼近混合读数要付出多少测量次数？** 固定一个既约赤道均值 $a=u/q=k/64$，其中 $q>0$，且单个有理纯态无法给出 $(a,0)$。纯态输入由本原整数行 $v,w\in\mathbb Z^4$ 组成，各分量的绝对值至多为 $M$。令 $N=\|v\|^2+\|w\|^2$。两台校准分析器分别输出均值为 $x=2(v\cdot w)/N$ 和 $z=(\|v\|^2-\|w\|^2)/N$ 的符号。每次试验独立制备同一未知输入，并选一台分析器测量。目标混合态的读数均值为 $(a,0)$。

**ARGUED · 高度与分辨率（loning 推导）。** 以 $d_M$ 表示容许纯态读数到 $(a,0)$ 的最小最大坐标距离。至少一个坐标有偏差，其差值通分后的分子为非零整数，故 $d_M\ge 1/(qN_{\max})\ge 1/(8qM^2)$，其中 $N_{\max}\le8M^2$ 是分母的上界。为求反向界，记 $m_\pm=q\pm u$、$D=m_+m_-$。端点 $a=\pm1$ 各有纯态原像，故 $m_\pm>0$。若 $D$ 为完全平方数，取 $t/s=\sqrt D/m_+$，则两行 $(s,t,0,0),(s,-t,0,0)$ 给出 $(a,0)$。因此佩尔定理给出正整数 $A,B$ 满足 $A^2-DB^2=1$。从 $(1,0)$ 起迭代 $(s,t)\mapsto(As+m_+Bt,m_-Bs+At)$。变换的行列式为一，故各对整数始终互素。代入可见 $m_-s^2-m_+t^2=m_-$ 守恒，上述两行因此给出 $z=0$、$x-a=m_-/[q(s^2+t^2)]$。高度 $H=\max(s,t)$ 无界递增，相邻高度之比至多为 $C=A+B\max(m_+,m_-)$。取最后一个 $H\le M$ 的迭代点就有 $H>M/C$，从而 $d_M=\Theta_a(M^{-2})$。当 $a=3/4$ 时，两组整数 $(8,3)$ 与 $(127,48)$ 的误差分别为 $1/292$、$1/73732$。

**ARGUED · 两种符号分布的判别。** 令 $\delta=1/(8qM^2)$，用两组独立制备分别估计两个坐标。若各估计与其均值的偏差均不超过 $\delta/3$，则以到 $(a,0)$ 的最大坐标距离是否小于 $\delta/2$ 来判定混合态，在两种假设下均正确。用 Hoeffding 不等式和并集界，$O_a(M^4\log(1/\alpha))$ 次试验就能使失败概率至多为 $\alpha$。为求下界，选高度上限内最后一个佩尔纯态。纵向符号在两种假设下同分布。横向符号从纯态分布到混合态分布的相对熵至多为二者的卡方散度 $(x-a)^2/(1-a^2)$。链式法则给出整个测量记录的相对熵上界，即试验次数乘以上式，自适应选择分析器也满足此界。当两种误判概率均至多为 $\alpha$ 时，对最终判决应用数据处理不等式，得到相对熵下界 $(1-2\alpha)\log((1-\alpha)/\alpha)$。故使最坏误判概率不超过 $\alpha$ 所需的极小极大制备次数为 $\Theta_a(M^4\log(1/\alpha))$，其中 $0<\alpha\le1/4$。

<a id="mirror-arc-qomega-native-circle-degree"></a>

**对每个地址都从真实的有理圆弧参数取速率，匹配阶数会怎样变？** 《量子几何》§39.11.3 规定单条圆弧的局部时钟 $C(\nu)=(1-\nu^2)/(1+\nu^2)$。把前述 64 个等权地址的速率都约束为 $C(\nu_i)$，其中 $\nu_i$ 为有理数。对同一个区间 $[(4-\sqrt7)/8,(4+\sqrt7)/8]$ 的均匀目标，单帧最多能精确匹配到一阶矩。写 $\nu=p/q$ 为最简分数。若 $p,q$ 奇偶相异，$p^2+q^2$ 为奇数；若均为奇数，分母模四等于二，分子也为偶数，约分后分母仍为奇数。因此每个速率都可模二约化，且 $C_i^2\equiv C_i$。前两阶目标却要求 $\sum C_i=32$ 和 $\sum C_i^2=55/3$，两者奇偶相反。第一阶确实能达到，在目标支撑内取 60 份 $C(4/7)=33/65$ 和 4 份 $C(2/3)=5/13$ 即可。若均值精确且全部速率有共同奇分母 $D$，二阶矩的误差至少为 $1/(192D^2)$，因为 $3\sum (DC_i)^2-55D^2$ 为奇整数。更深的 $64^h$ 个等权地址也有检验边界：令 $U=8R-4$，则第 $2h$ 阶目标总和为 $\mathbb E(4+U)^{2h}\equiv 7^h/(2h+1)\equiv1\pmod2$，而第一阶总和为偶数。因此在任何固定深度 $h\ge1$，原生圆弧速率均无法同时匹配到 $2h$ 阶。自由有理标签的七阶结果与这里的单帧一阶结果，分别标明了选择观测速率与从一条圆弧直接读钟的能力。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7429468764)

<a id="mirror-arc-qomega-native-clock-concatenation"></a>

三模算术可以把上一段的深度界收紧到每一层。互素整数 $p,q$ 的平方和模三非零，因此任一原生钟速 $C(p/q)$ 的既约分母都不含三。对 $64^h$ 个等权地址的速率平方取平均，分母仍不含三，目标二阶矩 $55/192$ 却需要这个因子。重复首帧的均值构造，便知每个有限深度都恰能匹配到一阶。沿一条路径拼接则可实现整张七阶表。把总曝光均分为 $m$ 段，让各段共用同一个有符号零点，累计标量相位。表中含有 $167/360$，而每一段原生钟速的分母都与六互素，因此 $72\mid m$。反过来，对任一表项 $n/360$，其中 $61\le n\le299$，取 $0\le b<5$ 满足 $b\equiv-n\pmod5$，再取 $c=(n-4b)/5$、$a=72-b-c$。这三个整数都非负。分别用 $a,b,c$ 段钟速 $0,4/5,1$（圆弧参数依次为 $1,1/3,0$），平均恰为 $n/360$。因此 72 是整张表共同需要的最少等时段数；这里允许单段取边界速度。书中负载时钟 $L(\mu)=(1-\mu)/(1+\mu)$ 还提供另一项直接设置：$167/360$ 对应有理负载 $193/527$。将负载再认作有理圆弧参数的平方，是额外的几何约束。72 段的结论针对累计标量相位；路径中插入的非对易旋量门需要独立核验输运。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7429532474)

<a id="mirror-arc-qomega-adaptive-native-support"></a>

让观察者按需继续读独立均匀的 64 分支字，就能给不同的单圆弧赋予不等的有理概率。精确匹配同一个均匀目标到 $d$ 阶，最少恰需 $d+1$ 种不同的原生钟速。写 $m_j=\mathbb ER^j$，由 $U=8R-4$ 的偶矩展开得到 $v_2(m_{2k})=-6k$、$v_2(m_{2k+1})=-6k-1$。若只有 $n\le d$ 种原生速率，则以这些速率为根的首一多项式系数的分母均为奇数。在目标分布下取该多项式的期望，首项 $m_n$ 的二进赋值严格低于所有非零低次项，无法抵消；在这 $n$ 个节点上取期望却恒为零。上界由 $d+1$ 个高斯求积节点给出：微调到区间内相近的有理圆弧速率后，重新用拉格朗日插值确定权重，正权性由连续性保持，节点和目标矩的有理性保证权重有理。七阶时，取有理圆弧参数 $\nu$ 为 $5/6,10/13,9/13,8/13,7/13,6/13,5/13,4/13$，八个插值权重分别都在 $0.045$ 与 $0.193$ 之间。按其 64 进位构造前缀选择树，首字的 64 个结果中有 59 个直接停机；每次从空记录开始，精确选择所需字数的期望小于 $1.08$。这个选择器几乎必然停机，任意预设有限层数仍受前述分母约束。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7429690585)

<a id="mirror-arc-qomega-four-pair-log-margin"></a>

### 精确保留七个模态矩之后，一阶全谱差异能有多小？

保留七阶等权表中 28 对不动，取原来的四对 $k=35,53,107,109$，令 $u_i=(k_i/180)^2$。把四个 $u_i$ 换为四次方程 $\prod_i(y-u_i)=s$ 的实根，仍在每根 $y$ 上放置 $(1\pm\sqrt y)/2$ 两个地址。在 $0\le s\le1/2500$ 内，所有根都在 $[0,B]$，其中 $B=7/16$。这可由两端与 $(u_2+u_3)/2$ 处乘积大于 $1/2500$、在 $u_1,u_4$ 处为零检验。四次式仅常数项改变，前三个根幂和不变，故每张新表都保留首七个模态矩。对有理 $s$，新增地址都是次数至多八的实代数数。

令 $D(s)$ 为地址表与均匀分布的 $R\log R$ 期望之差。设 $p_j$ 为四根的 $j$ 次幂和。对生成函数 $-\log\prod_i(1-y_i z)$ 求参数导数可得 $p'_j=jH_{j-4}$，其中 $H_l$ 是完全齐次对称多项式，$H_0=1$。对称级数中 $p_j$ 的系数为 $1/[128j(2j-1)]$，故 $1/896\le D'(s)\le1/[896(1-B)^4]$。原表的 $D(0)$ 约为 $-3.06304\times10^{-7}$，右端 $D(1/2500)>0$。唯一的零点参数因代数表非消去性而超越。取二分法的有理左右端点即可在 64 个等权地址和七阶精确矩同时固定的条件下，从两侧任意逼近零。若限定此族的参数分母至多十万，消去点两侧的最近分数是 $3/23905$ 和 $10/79683$。前者给出最小绝对差，落在 $(4.97701736935,4.97701736937)\times10^{-13}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7428748741)

<a id="mirror-arc-qomega-native-two-pulse-axes"></a>

**每段都装一个双侧门，几根局部钟轴能复现整条路径的输运？** 在 §38.18 中，$H_{\alpha,\beta}(x)=u_\alpha x\bar u_\beta$，其中 $u_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$，$\alpha_\ell=\pm1$。42 个目录速率均为 $r=n/360$。取 $b\in\{0,\ldots,4\}$ 满足 $b\equiv-n\bmod5$，令 $c=(n-4b)/5$，$a=72-b-c$。分别给 $a,b,c$ 个等时段分配钟速 $c_j=0,4/5,1$，则 $\sum_j c_j/72=r$。每段先执行一个原生门，再右乘 $\exp(v_jc_j\theta/72)$。对照臂先执行门 143，再右乘 $\exp(ir\theta)$。两臂从同一单位四元数出发，要求零相位处有相同的带符号双侧输运。

若第 $j$ 门的右因子为 $b_j$，则后缀 $B_{>j}=b_{72}\cdots b_{j+1}$ 将该段脉冲轴转到终点坐标 $n_j=B_{>j}v_jB_{>j}^{-1}$。固定任一带符号坐标轴时，相邻的 $n_j$ 正交，因为原生右旋子对三个坐标轴作带符号的三循环。至多 36 段能沿正 $i$ 方向贡献，故端点沿 $i$ 的相位导数至多为 $1/2$。最快目录项 $299/360$ 超出此界 $119/360$。固定一根斜轴也无法精确重放：要在总标量曝光 $r>0$ 下达到导数 $ri$，三角不等式须取等，所有活动段的终点轴都必须等于 $i$。带符号的坐标置换始终保留斜轴的非零分量数。

取 $P=H_{+--,+++}$、$Q=H_{-+-,--+}$。规范因子的乘积为 $u_{-+-}u_{+--}=u_{---}$、$u_{--+}u_{+++}=u_{-++}$，故 $QP$ 在两侧都与门 143 相符。先走 $P,Q$，再走 35 对 $Q^{-1},Q$。奇数段的后缀为 $u_{--+}$，偶数段为一。由于 $u_{--+}^{-1}i u_{--+}=-k$，奇数段取 $-k$，偶数段取 $i$，每一段的终点轴就都等于 $i$。对每个实 $\theta$ 及每一目录项，两臂都得到相同的完整四元数输运。

现在固定最快项与局部 $i$ 轴，两臂在一次制备中共用同一个带符号相位 $\theta=t\gamma$。沿用书中的经典 RH，把零点写作 $1/2+i\gamma$，正负纵坐标均按重数计，在全谱上按 $[Z(1/4+\gamma^2)]^{-1}$ 取样，$Z$ 使总权重为一。记两臂终点距离平方为 $D(\theta)$。导数缺口给出零附近的下界 $c_0\theta^2$，有限总角速率与单位范数给出全局上界 $C\min(\theta^2,1)$。取固定而充分小的 $0<A<B$，在 $[A/t,B/t]$ 内有 $\asymp t^{-1}\log(1/t)$ 个纵坐标，每个对期望的贡献为 $\asymp t^2$。在 $1/t$ 分割全谱，用零点计数对尾部作分部求和，得到 $\mathbb E D(t\gamma)=\Theta(t\log(1/t))$。奇偶双轴方案则逐次给出 $D=0$。这个实验要求两臂能相干比较。[§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/aecbda3baea290f59542fe7ba369b0c8cbabb5a8/books/omega-unification/zh/ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md) [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7429598651)

<a id="mirror-arc-qomega-native-axis-switch-cost"></a>

**相同的输运需要多少次局部钟轴切换？** 保持 72 个等时段，允许在各段之间安排钟速，首段的初始轴设置免费。每条路径均须匹配门 143 的带符号零相位输运，并在每个共同相位 $\theta$ 精确复现对照臂。目录行 $r=n/360$ 的最少换轴次数为 $\max(0,2\lceil n/5\rceil-73)$。因此钟速不超过 $1/2$ 时可以固定钟轴，最快一行 $299/360$ 恰需 47 次。

设有 $A$ 个正钟速时段。每段的速度至多为一，故 $A\ge\lceil n/5\rceil$。要在固定总曝光下使端点导数达到 $ri$，所有活动段的轴输运到端点后都须指向正 $i$。每个右三爻门都循环置换三个坐标轴，所以相邻两段若都活动，观察者就必须换轴。$72-A$ 个空段最多将活动段分为 $73-A$ 组，至少留下 $2A-73$ 对相邻活动段。反过来，三速表恰用 $A=\lceil n/5\rceil$ 个活动段。在上节同一门序列上，奇偶段分别取 $-k,i$ 就能消除输运差。若 $A\le36$，活动段全放偶位。否则把每个空段单独夹在两次活动脉冲之间，两侧的段号同奇偶，能沿用同一轴。剩余相邻活动段各换一次，正好达到下界。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7430993563)

<a id="mirror-arc-qomega-native-384-equal-slots"></a>

若允许把不同帧等概率混合，但坚持每个地址直接使用有理圆弧钟速，恰当的总地址数是 $384$ 的正整数倍。为匹配均值与二阶矩，$N$ 个地址必须满足 $\sum C_i=N/2$、$\sum C_i^2=55N/192$。第二个总和的既约分母与六互素，故 $N=192t$。速率与速率平方模二相同，要求 $96t\equiv55t\pmod2$，故 $t$ 为偶数。下界可在目标区间内部取得。取五种圆弧参数 $7/9,3/4,1/2,11/23,6/17$，分别放在 $61,85,108,85,45$ 个地址。钟速依次为 $80,91,195,204,253$ 除以 $325$；共有 384 项，它们的和与平方和分别为 $192,110$。重复整套地址即给出每个正整数倍的实现。若每帧固定 64 个等权地址，这一最小实现需从六帧中等概率选一帧。例如独立读取均匀的 64 进位字：若首字为 $0$ 至 $59$，取它模六的余数为帧号；若为 $60$ 至 $63$ 就重抽。被接受时六个帧号各有十个原像，另读一字均匀选择该帧的 64 个地址。平均选帧用 $16/15$ 字，几乎必然停机。任何固定的 $h$ 字只能等分 $64^h$ 个结果，六不整除这个数。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7429736590)

<a id="mirror-arc-qomega-native-partition-entropy"></a>

两根钟轴已把每段脉冲对齐到终点的 $i$ 轴。若在途中某些位置重新独立抽取有符号零点，设同用一次抽样的各块曝光为 $b_\ell$，总曝光 $r=\sum b_\ell>0$。在零中心对称泊松制备中，对零参考的可见度为 $\prod_\ell F(tb_\ell)$。用同一零点贯穿全程则为 $F(tr)$。书中泊松尖点的 $t\log(1/t)$ 项因总曝光相同而相消，共用零点的可见度减去各块独立抽样的可见度，领先项为 $(A/2)t\,r\,H((b_\ell/r)_\ell)$，余项为 $O(t^2\log^2(1/t))$。取 $Z_{\pm}=\sum_\gamma(1/4+\gamma^2)^{-1}$，正负纵坐标均按重数求和，则 $A/2=1/(2Z_{\pm})$。$H$ 用自然对数计算。对 $167/360$ 这一行，把 38 个停钟段置于开头，再排 3 个 $4/5$ 段、31 个单位速率段。若只在前 36 段之后换一次零点，首块曝光为零，所有延迟下的可见度都相同；一般地，一次重抽在所有延迟下都不可见，当且仅当切口至少一侧的整块曝光为零；若两侧均有正曝光，二元熵严格为正。若每段都换，领先差的系数为 $1.6350182\ldots$ 乘以 $A/2$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7429814952)

<a id="mirror-arc-qomega-native-lost-switch-line"></a>

**最快一行的换轴预算若只够 46 次，会留下怎样的读数？** 局部控制取带符号坐标轴。一段长为 $L$ 的固定轴区间中，至多 $\lceil L/2\rceil$ 个位置能沿终点正 $i$ 方向。72 段分为最多 47 个区间时，这样的位置至多 $\lfloor(72+47)/2\rfloor=59$ 个。零相位处沿 $i$ 的导数至多为 $59/72$，距最快的直接钟速 $299/360$ 至少 $1/90$。

在同一双侧门序列上，先将第 $2,4,\ldots,26$ 段留空，其余 59 段均以单位钟速沿补偿轴运行，空段保持上一段轴设置。仅在第 2 段补一个 $4/5$ 钟速脉冲，得到正确的总曝光和 45 次换轴。该脉冲在终点沿 $-k$，其余脉冲全沿 $i$。消去两臂共有的左右单位因子后，只需比较 $\exp(-k\theta/90)$ 与 $\exp(i\theta/90)$。这样既达到导数缺口的下界，又使距离平方逐次等于 $1-\cos(\theta/45)$。若两臂共享书中全谱泊松零点钟的同一带符号相位 $\theta=t\gamma$，其均值精确等于 $1-F(t/45)$，令 $Z_{\pm}=\sum_{\gamma\text{（含正负）}}(1/4+\gamma^2)^{-1}$ 且按重数计，首项是 $t\log(1/t)/(90Z_{\pm})$。这个读数给出了上述具体制备的观测结果。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7431026250)

<a id="mirror-arc-qomega-single-frame-tenth-obstruction"></a>

**模型 · 地址数与十一互素时，要重放十阶读数至少需要多宽的一帧？** 设一帧有 $N$ 个等权有理地址，且 $11\nmid N$。若前十阶单模态矩精确，则 $N\ge89$。令 $X=8(R-1/2)$ 并取最小的 $k\ge1$，使各 $Y_i=11^kX_i$ 为 $11$ 进整数。十阶目标矩的分母含 $11$，故至少有一项是单位。前十个幂和模 $11$ 全为零，因此每个非零剩余类占 $11c_r$ 个地址。第 $2$ 至第 $10$ 个幂和还都被 $121$ 整除。写 $Y_i=r+11t_i$，以同一类内的 $T_r=\sum t_i$ 归并，必须满足 $\sum_r jr^{j-1}T_r=-\sum_r c_r r^j\pmod {11}$。在 $1\le\sum c_r\le7$ 的全部 $19447$ 种分配下，这九个方程都不相容。故单位地址数至少为 $88$，而 $N$ 本身与 $11$ 互素。此界给出了可变帧宽的新限制。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7428410728)

<a id="mirror-arc-qomega-native-1536-cubic-population"></a>

若还要精确匹配三阶矩 $23/128$，原生圆弧的等权地址数必须且只须是 $1536$ 的倍数。设一条有理单位圆弧的钟速与横向分量为 $r,s$。两者的分母均与六互素。由 $r^2+s^2=1$，偶分量必能被四整除，否则它的平方模八为四，另一分量的平方模八为一。因此 $r^3-r=-rs^2$ 能被四整除，且由模三的立方恒等律又能被三整除。对 $N$ 个地址求和，$(r^3-r)/12$ 的总和须为 $-41N/1536$，故 $1536\mid N$。在最小规模，取公分母 $1105$，按顺序用速率分子 $264,272,425,468,520,561,576,663,700,744,817,855,884$，对应地址数 $194,180,195,94,96,39,81,141,97,132,120,73,94$。它们都是目标区间内部的原生钟速；一至三次幂之和分别为 $768,440,276$。重复整套地址给出每一个允许的正倍数。这相当于等概率选取 24 个 64 地址帧之一。 [推导与复算](https://github.com/the-omega-institute/trureturing-requests/issues/1541)

<a id="mirror-arc-qomega-three-native-detuning"></a>

**母地址的对数频率偏离乘积时，三只钟的共同信号能保持多远？** `MODEL` 在[三地址共用纵坐标的实验](#mirror-arc-qomega-octarcon-shared-address-resonance)中，把母地址的对数频率改为 $\log 910+h/T$。记 $F_T(h)$ 为截至 $T$ 的正零点纵坐标上三项余弦乘积的平均值，按重数计。令 $D=\log(T/(2\pi))-1$、$\operatorname{sinc}h=\sin(h)/h$、$\operatorname{Si}(h)=\int_0^h(\sin v)/v\,dv$，在零处取连续值。`ARGUED` 在书中引用的经典 RH 下，对固定 $H$ 和 $|h|\le H$ 一致有
$$4F_T(h)=\operatorname{sinc}h+\frac{\operatorname{sinc}h-\operatorname{Si}(h)/h}{D}+O_H(\log T/T).$$
三余弦积化和后，三个快项的固定基频为 $\log196,\log4225,\log828100$。这些底数均有至少两个不同的素因数。附录 C.1 的复数和界配合对 $e^{ihu}$ 作分部求和，$u=\gamma/T$，使归一化后的快项均为 $O_H(\log T/T)$。对慢项，用零点计数公式积分：主密度正比于 $D+1+\log u$，而 $\int_0^1\log u\cos(hu)\,du=-\operatorname{Si}(h)/h$。各权重对 $h$ 求一次导数后仍一致有界变差，故导数的余项同阶。

`ARGUED` 因 $\operatorname{sinc}h$ 在 $[0,\pi)$ 为正、在 $\pi$ 处斜率为 $-1/\pi$，第一正零点满足 $h_T=\pi-\operatorname{Si}(\pi)/D+O(D^{-2})$。`CERT` 取 $T=\gamma_{100000}$ 为真实的第十万个正零点纵坐标，其表列近似值是 $74920.827498994$。Arb 在 $74920.827498990$ 和 $74920.827498998$ 处给出的带重数零点计数分别为 $99999$ 和 $100000$。第十万个纵坐标的误差区间严格位于两者之间，故它的重数为一，包含端点的截断恰好取前十万个纵坐标。采用零点表公布的 $3\times10^{-9}$ 绝对误差同时包围每个纵坐标及标尺 $T$，区间运算得 $2.936417<h_T<2.936420$，且 $|F_T(\pi)+0.0181997|<8.6\times10^{-8}$。证书用带余项的泰勒展开核验 $[0,1]$ 上为正、$[1,3]$ 上严格递减，排除了更早的零点。此表的一阶近似为 $2.92076406$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424934549)

<a id="mirror-arc-qomega-quartic-clock-shared-copies"></a>

**保留同一拍的几份制备才能看出不同的切割？** 令 $X,Z$ 为泡利矩阵，写平面纯态投影 $P(\phi)=(I+\cos\phi\,Z+\sin\phi\,X)/2$。第三级首拍的布洛赫角 $\phi=\pi/8$，其四个实域嵌入给出的角恰是 $\phi+k\pi/2,\ k=0,1,2,3$。以 $\phi=0$ 的四个方向作参照。每次先等概率抽一个方向，再制备该方向的 $n$ 份拷贝。两种系综的平均密度都有有理矩阵元，前者逐项取了四次域的平均迹。

在赤道基中单份态的振幅为 $(1,e^{i\phi})/\sqrt2$。对称基的权重 $j,k$ 之间仅当 $j-k$ 被 $4$ 整除时才保留非对角元。所以一至三份的两种密度相等，第四份首次留下权重 $0$ 到 $4$ 的系数 $e^{4i\phi}/16$（反向为共轭）。两种四份态的迹距离为 $\sqrt2/16$，等先验下判对率最优值为 $1/2+\sqrt2/32$。若每份都重抽方向，各阶的联合态均为 $(I/2)^{\otimes n}$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7408397302)

<a id="mirror-arc-qomega-six-local-detector"></a>

**六份态都到手后，分开测和放在一起测相差多少？** `MODEL / ARGUED` 在[均衡标架](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-balanced-six-copies)中，对六份态沿同一单位轴 $(x,y,z)$ 作泡利测量。把六个正负结果相乘，两路的乘积期望差为

$$
5W(x^2-y^2)(y^2-z^2)(z^2-x^2),\qquad W=c^2s^2(c^2-s^2).
$$

这是十二个标架中六次幂展开的多项式恒等式。三个坐标平方之和为一。若最小值大于零，同时减去它并把总和归一，则三项的非零差值都增大。最大值因此在边上取得，三个差的乘积绝对值至多为 $1/(6\sqrt3)$。

这给出全部可分测量的最佳猜中率 $1/2+5|W|/(24\sqrt3)$。把每个测量项细分为正的乘积项 $\bigotimes_i a_i(I+u_i\cdot\sigma)$，其权重 $\prod_i a_i$ 由迹归一而总和为一。两路的低阶矩相同，故每个读数的概率差只取决于六阶对称张量。实对称张量的谱范数可在六根测量轴相同时达到，逐份沿上面给出的最大轴测量并按奇偶猜路即达上界。分开测可取得最优联合测量超出随机猜测部分的 $2\sqrt5/9$。

若用经典 RH 的单位相位 $z_\rho=1-1/\rho$ 相干制备倾角，使 $c^2-s^2=\operatorname{Re}z_\rho^n$，则 $W=(\operatorname{Re}z_\rho^n-\operatorname{Re}z_\rho^{3n})/16$。联合测量保持判读标签固定时，把每个零点超出随机猜测的带号概率相加，得到 $\sqrt{15}(\lambda_{3n}-\lambda_n)/256$。若改为在两条坐标切向中作经典随机选择，均衡标架会在每次选择上都消去辨路信号。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397729832)

<a id="mirror-arc-qomega-six-spin-prime-powers"></a>

**在同一双弧上，素数与它的立方根怎样留下相反读数？** `MODEL / ARGUED / CERT` 固定 $x>1$，从 $0<\gamma\le T$ 的正纵标中按重数均匀抽取一个，用经典 RH 给出的单位相位 $x^{\rho-1/2}$ 相干制备切向，使 $c^2-s^2=\cos(\gamma\log x)$。六份态共用制备及均衡标架。[六阶辨路](#mirror-arc-qomega-six-local-detector)的联合测量沿用同一判读标签，其超出随机猜测的带号概率为 $\sqrt{15}[\cos(\gamma\log x)-\cos(3\gamma\log x)]/256$。分别在 $x$ 与 $x^3$ 使用兰道固定底数公式，得到

$$
\lim_{T\to\infty}\frac{N(T)}{T}\,\mathbb E(P_{\rm fixed}-1/2)
=\frac{\sqrt{15}}{512\pi}\left(\frac{\Lambda(x^3)}{x^{3/2}}-\frac{\Lambda(x)}{\sqrt{x}}\right).
$$

非整数素数幂处取 $\Lambda=0$。故 $x=p$ 为素数时该值为负，改取 $x=p^{1/3}$ 则为正。用 Odlyzko 前十万个正纵标复算，每项按 $3\cdot10^{-9}$ 的输入半径计算：$x=2$ 的有限标度读数在 $[-0.000589468,-0.000589466]$，$x=2^{1/3}$ 在 $[0.001179987,0.001179989]$。两路的几何与仪器相同，符号变化来自参考相位与素数幂的匹配。 [完整推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397845198)

## 对照黎曼零点的校准

<a id="mirror-arc-qomega-finite-algebraic-rh-clock"></a>

**模型 · 能选一张有限地址表，把全谱零点钟的一阶差异也消去吗？** 设目标为正代数端点 $a<b$ 上的均匀律，地址表的非负保留率和概率权重均取实代数数，并与目标共用同一均值。有限表的 $\mathbb E[R\log R]$ 和均匀律的读数必然不同，约定 $0\log0=0$。若两者相等，对均匀律直接积分，再将两端点的对数项移到等号左边，左边就成为代数系数乘代数数对数的有限和，右边为 $-(a+b)/4$。Baker 的对数线性形式定理说明左边或为零、或为超越数。两种制备共用书中以零为中心、宽度为 $1/2$ 的全谱泊松钟。沿用书中冻结的经典 RH，将非平凡零点记作 $1/2+i\gamma$；有符号纵坐标按重数取样，权重为 $[Z(1/4+\gamma^2)]^{-1}$，其中 $Z=\sum_{\gamma\,\mathrm{signed}}(1/4+\gamma^2)^{-1}$ 使总质量为一。在每种制备中独立抽取保留率 $R$ 和纵坐标 $\gamma$。两者的可见度均为 $\mathbb E_R F(tR)$，其中 $F(s)=\mathbb E_\gamma\cos(s\gamma)$。在这些条件下，显式公式于是给出固定表相对于均匀律的非零一阶可见度差 $t\Delta(R\log R)/(2Z)+O(t^2)$。系数的符号和大小取决于所选地址表。[Baker 原文](https://doi.org/10.1112/S0025579300003843) [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7428690526)

<a id="mirror-arc-qomega-prime-first-depth"></a>

**模型 · 精确读数的分母在哪一层第一次出现素数 $p$？** 在均匀选取一个对称模态的实验中，读数为 $m_n=U_{n+1}/[(n+1)8^n]$，其中 $U_0=0,\ U_1=1,\ U_{k+2}=8U_{k+1}-9U_k$。《量子几何》§30.7.3 给出球面子三角的整数顶点。取前三层，在深度三的八分球帧上，顶点模方的素因子恰为 $2,3,5,7,11,13$；第四层的顶点 $(4,1,0)$ 已有模方 $17$。[八分球细分](https://github.com/the-omega-institute/trureturing-books/blob/80692fc46f9fe3219cfc1dbd6e8932b9cfda61fb/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) [顶点模方计算](https://github.com/the-omega-institute/trureturing-books/blob/80692fc46f9fe3219cfc1dbd6e8932b9cfda61fb/books/omega-unification/zh/appendix-g-prototile-throat-readouts.md#L973) 这里的 $p$ 则整除按观测律归一化、约分后的矩 $m_n$ 的分母。两张表各有自己的深度指标。约分后，$2$ 在第一层出现；每个奇素数 $p\ne7$ 都在第 $p-1$ 层第一次出现，且此时分母中 $p$ 的指数为一。事实上，由 $4\pm\sqrt7$ 的二项式展开，$U_p\equiv7^{(p-1)/2}\pmod p$。例外素数 $7$ 在任何一层都不会进入最简分母，因为 $U_k/k$ 的二项式展开中，第 $j$ 项的因子 $7^j/(2j+1)$ 始终是 $7$ 进整数。于是 $2,3,5,7,11,13$ 在这一观测量中的首次深度依次为 $1,2,4,\text{无},10,12$。若用 $64^L$ 个等权地址上的有理保留率精确重放第 $p-1$ 阶矩，至少一个保留率的分母必须含 $p$，适用于所有奇素数 $p\ne7$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7428299440)
