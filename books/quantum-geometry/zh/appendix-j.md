# 附录 J 有限环境退相干历史实现与饱和障碍 {#sec-appendix-j}

在[第四章 4.2 节](ch04-s02-quantum-noise.md)中，我们用布洛赫球面的横向压扁与向北收缩，直观建立了相位阻尼、振幅阻尼与去极化信道的几何图像，并在[§4.2.1](ch04-s02-s01-phase-and-environment.md)中追踪了重复记录下相干项的逐拍衰减。当进一步追问“仅凭有限维环境寄存器，究竟能否无失真地记录任意多步历史？有限维环境在何时必然遭遇记录饱和与信息回流障碍？”时，涉及较为繁复的有限维等距扩张与历史记录实现构造。为保持[第四章](ch04-decoherence.md)从相位阻尼直入振幅阻尼与最大混合死点的流畅节奏，我们将这部分完整的技术展开收束于本附录。

- [J.1 有限环境的历史实现与饱和障碍](ch04-s02-s02-finite-environment-histories.md)
- [J.2 独立选胞的整条历史与副本预算](appendix-j-s02-klein64-path-sampling.md)
- [J.3 逐拍穿喉的闭合帧：分类、失稳与对称保护](appendix-j-s03-klein64-closed-frames.md)
- [J.4 混合的帧：重排之后是六十四个槽上的一拍](appendix-j-s04-klein64-mixed-frames.md)
- [J.5 接上双叶信道的一拍：两叶、二十四个顶点与一个分界](appendix-j-s05-klein64-two-sheet-beat.md)
- [J.6 独立退极化下的立方体翻面](appendix-j-s06-depolarized-cube-antipode.md)
- [J.7 在圆盘与椭圆中采样制备秩](appendix-j-s07-klein64-preparation-rank-sampling.md)
- [J.8 立方体对跖转换的精确成功率](appendix-j-s08-heralded-cube-conversions.md)

## 一个胞的复合、输运与读出 {#sec-klein64-finite-structure}

把八块单位球面八分片按 §39.11 的边配对粘成克莱因瓶，得到四个顶点、十二条边和八个面。面内曲率积分为 $4\pi$，四个锥点的锥角都是 $3\pi$，各贡献 $-\pi$。总曲率为零。每个面三级细分为 $4^3=64$ 个小面，整张曲面有 $512$ 个。给一个面内的 $64$ 个小面选择编号，以八个对象 $A=\{+,-\}\times\{1,2,3,4\}$ 之间的有向箭头作地址。符号区分两个四面体，相同序号配成对跖点。这个编号是模型的输入。[锥面与地址输运](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-cone-address-extension)

箭头 $b\to a$ 对应矩阵单位 $E_{ab}$。复合满足 $E_{ab}E_{cd}=\delta_{bc}E_{ad}$，恒等元是 $\sum_a E_{aa}$，箭头反向对应转置。由此得到局部代数 $M_8(\mathbb Q)$。左右乘法共同生成 $M_{64}(\mathbb Q)$，因为算子 $X\mapsto E_{ab}XE_{cd}$ 把 $E_{bc}$ 送到 $E_{ad}$，其余基元都送到零。绕路输运时，单值群 $S_4$ 同时置换两个四面体的角标，通过共轭搬运矩阵单位；曲面定向是否翻转则由该路的定向特征决定。一个锥点的子午环固定 $M_4(\mathbb Q)^2$（维数 $32$），可跨越全部锥点的最大平坦子系统的纤维是 $M_2(\mathbb Q)^4$（维数 $16$），全局平行算子组成 $M_2(\mathbb Q)^2$（维数 $8$）。在四个锥点都简单分歧的二重覆盖上，完整局部代数可以延拓。[三种交换子的 Lean 坐标](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-commutant-coordinates) · [延拓与曲率代价](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#thm-klein64-flat-curvature)

::: {.theorem #thm-klein64-global-slot-masses title="平行算子的乘法与六类选胞概率" status="written-proof" proof="pf-klein64-global-slot-masses" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7436851456" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
令 $J_4$ 为全一矩阵，$K=J_4-I_4$。八个全局轨道和 $E_{st}\otimes I_4,E_{st}\otimes K$（$s,t\in\{+,-\}$）构成平行代数的一组基，且 $K^2=3I_4+2K$。选定正交归一的地址基，对密度矩阵 $\rho$ 取 $p_{ab}=|\rho_{ab}|^2/\operatorname{tr}(\rho^2)$。两端同在正四面体、同在负四面体、或分属两者，各按角标相同或不同分成两类。跨四面体时计入两个方向。这六类的概率与输运标架无关。即使只取有理正定态，它们的仿射包也恰为归一化超平面，维数为五。
:::

::: {.proof #pf-klein64-global-slot-masses}
固定 $s,t$ 后，共同置换在相等角标对上可迁，在不等角标对上也可迁。交换算子在每个轨道上取常值。连续换角两次，若回到原角，中间角有三种，若到达另一角，中间角有两种，故得 $K$ 的乘法式。投影 $(I_4+K)/4$ 和 $(3I_4-K)/4$ 给出两个矩阵代数直和项。输运仅重排 $p_{ab}$，而厄米性给出 $p_{ab}=p_{ba}$。若六类质量满足 $\sum_C t_C p(C)=c$，用有理正定态趋近每个基向量的投影，两种对角类的系数必为 $c$。对其余每类取代表 $a\ne b$，令 $\rho=I_8/8+z(E_{ab}+E_{ba})$，其中 $z$ 为有理数且 $0<|z|<1/8$。相对于 $I_8/8$，加权平方和增加 $2t_Cz^2$，纯度增加 $2z^2$，故 $t_C=c$。归一化遂给出全部仿射等式。
:::

::: {.theorem #thm-klein64-six-mass-purity title="六类读数的粗投影与纯态检验" status="written-proof" proof="pf-klein64-six-mass-purity" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7436993940" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
将六类概率合并为两端同在正侧、同在负侧、分居两侧的质量 $x,y,z$，跨侧包含两个方向。它们的可达域恰为 $x,y,z\ge0$、$x+y+z=1$、$z^2\le4xy$。设 $x,y,z>0$，在这三类内分别记角标相等的份额为 $\alpha,\beta,\gamma$。若 $\alpha=1$，则六个质量能由纯态产生，当且仅当 $z=2\sqrt{xy}$ 且
$$
\gamma^2+(1-\gamma)^2/3\le\beta\le\gamma^2+(1-\gamma)^2.
$$
:::

::: {.proof #pf-klein64-six-mass-purity}
把密度矩阵写成 $[S,T]$ 的列的 Gram 矩阵，每侧四列。归一化前，三块质量是 $\|SS^*\|_F^2,\|TT^*\|_F^2,2\operatorname{tr}(SS^*TT^*)$。Hilbert–Schmidt 柯西不等式给出上界。反过来，每侧只取一个角标，令二阶矩阵的对角元为 $\sqrt x,\sqrt y$，非对角元为 $\sqrt{z/2}$。给定不等式保证它半正定，除以迹后得到所需密度矩阵。

纯态恰要求 $z=2\sqrt{xy}$ 并存在四维概率向量 $p,q$，使 $\alpha=\sum p_i^2$、$\beta=\sum q_i^2$、$\gamma=\sum p_iq_i$。这是两侧的条件布居；反向取实振幅 $x^{1/4}\sqrt{p_i},y^{1/4}\sqrt{q_i}$ 即可。减去均匀布居再用柯西不等式，得 $(\gamma-1/4)^2\le(\alpha-1/4)(\beta-1/4)$。两组布居沿均匀点到同一顶点的射线可达到 $\gamma$ 的上端。$\alpha=1$ 时 $p$ 集中在一角，$q$ 在对应角的分量就是 $\gamma$。另三个分量总和为 $1-\gamma$，其平方和在均分与集中之间连续取遍，给出所述充要区间。若只有一侧有质量，纯态在该侧的同角份额可取 $[1/4,1]$。

取每侧两个成对角标，在这四维上令 $\rho=\tfrac14\begin{pmatrix}I&U\\ U^T&I\end{pmatrix}$，其余方向为零。取实旋转 $U$ 的余弦、正弦为 $3/5,4/5$。此态秩二，两个非零特征值均为 $1/2$。依次按正侧同角、异角，负侧同角、异角，跨侧同角、异角排列，六个概率为 $(1/4,0,1/4,0,9/50,8/25)$。所以 $\alpha=\beta=1$ 而 $\gamma=9/25$，上式排除纯态，实现这些读数的最小秩恰为二。[可达域与有理见证的证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7436993940)
:::

例如 $I_8/8$ 在两个对角类上各给出 $1/2$。上述读出选用正交地址基；十二副本相干编码的物理伴随由其 Gram 矩阵决定。若实验目标是报出具体有序胞，让两个端点各提供七个同受未知旋转的信号。在零误报且每个胞成功率均为正的条件下，$14,15,16$ 个参考量子比特分别至少需要 $36,8,1$ 种接收方可见、独立于输入的制备标签，且都可达到。[完整地址的读出与证明](appendix-j-s08-heralded-cube-conversions.md#sec-klein64-full-ordered-readout)

::: {.corollary #cor-klein64-overlap-endpoint-ranks title="六类概率在重合度端点确定哪些秩" status="written-proof" proof="pf-klein64-overlap-endpoint-ranks" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7438353650" request="https://github.com/the-omega-institute/trureturing-requests/issues/1536"}
设 $x,y>0$ 且 $z=2\sqrt{xy}$。用 $\alpha,\beta,\gamma$ 表示三类质量中角标相等的份额，令 $r=\sqrt{\alpha-1/4}$、$s=\sqrt{\beta-1/4}$。若可实现的读数满足 $|\gamma-1/4|=rs$，则整体密度矩阵的秩如下。

| 读数 | 可实现的全部秩 |
|---|---|
| $\min(\alpha,\beta)=1/4$ 或 $\alpha\ne\beta$ | $1$ |
| $\alpha=\beta=a>1/4$ 且 $\gamma=a$ | $1,2,3,4$ |
| $\alpha=\beta=a>1/4$ 且 $\gamma=1/2-a$ | $1,2$ |

例如 $x=y=1/4$、$z=1/2$ 以及 $(\alpha,\beta,\gamma)=(1/3,7/12,5/12)$ 强制整体为纯态。两侧取条件布居 $(1/2,1/6,1/6,1/6)$ 与 $(3/4,1/12,1/12,1/12)$，用实振幅即可实现。
:::

::: {.proof #pf-klein64-overlap-endpoint-ranks}
把密度矩阵写成 Gram 矩阵。粗界取等使两侧的四个列外积可以分别缩放为 $\sum_i S_i=\sum_i T_i=H$，取 $\operatorname{tr}(H^2)=1$。各项秩至多一，$H$ 的像空间由两侧的列共同张成，故其秩就是整体密度秩，至多为四。三份额分别是 $\sum_i\operatorname{tr}(S_i^2)$、$\sum_i\operatorname{tr}(T_i^2)$、$\sum_i\operatorname{tr}(S_iT_i)$。两组四元组各减去 $H/4$ 后用 Hilbert–Schmidt 柯西不等式，得到所述两端。若 $r=0$，则每个 $S_i=H/4$，故秩为一；$s=0$ 同理。余下取等要求 $T_i=(1-\lambda)H/4+\lambda S_i$，其中 $\lambda=\pm s/r$。正系数且 $\lambda\ne1$ 时，必要时互换两侧可得 $0<\lambda<1$，从而 $T_i$ 控制 $H$ 的正倍数，迫使 $H$ 秩一。负系数时 $H$ 的正倍数分解成两个秩至多一的正项，故秩至多二。在秩二支撑上，用 $H^{-1/2}$ 双侧乘得到 $E_i,F_i$。由 $F_i=(1-\lambda)I/4+\lambda E_i$ 的秩至多一，每个 $E_i$ 的非零特征值都等于 $(1-\lambda)/(-4\lambda)$。四项的迹之和等于二，给出 $\lambda=-1$。

上端 $\gamma=a$ 取 $T_i=S_i$。布居平方和为 $a$ 的任意四元分布给出秩一。对 $d=2,3,4$，选秩 $d$、迹一的正对角 $H$，使 $P=\operatorname{tr}(H^2)>1/(4a)$。将 $\sqrt H$ 用零列补成四列。在右侧乘归一化四阶实 Hadamard 矩阵，各列的平方范数均成为 $1/4$。调整一列符号以取行列式一，再用旋转连续连接到单位阵。各列平方范数的平方和除以 $P$，从 $1/(4P)$ 连续达到 $1$，故可取 $a$。下端要求 $a\le1/2$。秩一时取两种布居，各有两个 $1/4+u$ 与两个 $1/4-u$，两侧互换这两对，$u=\sqrt{a-1/4}/2$。秩二时选迹一的 $H$ 使 $P=1/(4a)$，在其特征基中取沿 $(1,1)$、$(1,-1)$ 的正交投影各两次，记为 $P_i$。令 $S_i=\sqrt H P_i\sqrt H/2$、$T_i=\sqrt H(I-P_i)\sqrt H/2$。各项的迹均为 $1/4$，且 $S_i+T_i=H/2$。按 $P$ 归一化得到 $\alpha=\beta=a$、$\gamma=1/2-a$。这些外积分解给出实际 Gram 态，两侧分别缩放即可取得指定的粗质量比。[端点分类与构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7438353650)
:::

### 逐级角标的可逆乘法

::: {.theorem #thm-klein64-graded-word-quaternions title="角点三旋确定可逆字乘法的有理代数" status="written-proof" proof="pf-klein64-graded-word-quaternions" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437167785" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
每级细分以 $\mathbb F_2^2$ 的零元标中心，其余三元标三个角。深度 $L\ge1$ 的字空间是 $V=(\mathbb F_2^2)^L$，角点三旋 $T$ 逐位作用。考虑有理含幺结合代数 $A=\bigoplus_{x\in V}\mathbb Q u_x$，其中 $A_0=\mathbb Q1$，各 $u_x$ 可逆，$A_xA_y=A_{x+y}$，中心为 $\mathbb Q$。若某个代数自同构把每条 $A_x$ 送至 $A_{Tx}$，则 $A\cong\mathbb H_{\mathbb Q}^{\otimes L}$，其中 $\mathbb H_{\mathbb Q}=(-1,-1)_{\mathbb Q}$。矩阵单位的箭头乘法保留首尾匹配规则，这里的字乘法使每两条基线的乘积均非零。深度三给出 $M_4(\mathbb H_{\mathbb Q})$，最小非零有理模维数为 $16$，扩到 $\mathbb Q(i)$ 后分裂成八阶全矩阵代数。
:::

::: {.proof #pf-klein64-graded-word-quaternions}
每个 $u_x^2$ 都是非零标量，故互换两基元的因子为符号 $(-1)^{b(x,y)}$。结合律使 $b$ 成为交替双线性型；其根空间中的齐次元为中心元，所以 $b$ 非退化。平方的有理平方类在 $T$ 轨道上相同。又 $x+Tx=T^2x$，故乘积平方公式给出 $[u_x^2]=[(-1)^{b(x,Tx)}]$。令 $q(x)=b(x,Tx)$。由于 $T$ 保 $b$ 且 $T+T^{-1}=I$，$q$ 的极化为 $b$。每个非零、非退化、$T$ 稳定的空间都含 $q(x)=1$ 的向量。于是 $\langle x,Tx\rangle$ 非退化，其三个非零字都可用有理数缩放到平方为 $-1$。两生成元反交换，给出 Hamilton 四元数因子。正交补 $T$ 稳定，与之对应的齐次元和此因子对易。两子代数的张量基逐一乘到不同字线上，因此乘法给出同构，递归即得结论。

在模型的一位取 $1,i,j,k$。置换三虚单位时，对奇置换再同时乘 $-1$，就得到提升整个角点 $S_3$ 的代数自同构。张量字含偶数个虚单位时平方为正；三级有 $28$ 条正平方线（含单位）及 $36$ 条负平方线。四元数范数在 $\mathbb Q$ 上各向异性，且 $\mathbb H\otimes\mathbb H^{\mathrm{op}}\cong\operatorname{End}_{\mathbb Q}(\mathbb H)$，四元数共轭识别相反代数。故三重张量是 $M_4(\mathbb H)$。在 $\mathbb Q(i)$ 上，用 $\operatorname{diag}(i,-i)$ 和 $\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$ 即可分裂一个四元数因子。[有理分类证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437167785)
:::

::: {.corollary #cor-klein64-graded-word-holonomy title="无向坐标轴输运的平行字算子" status="written-proof" proof="pf-klein64-graded-word-holonomy" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437211297" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
在三级模型中，将展开输运投到三根无向坐标轴的置换，再在各四元数因子上采用上述带符号提升。所得 $64$ 维平坦系统延拓越过原曲面的四个锥点，其全局平行算子代数为 $\mathbb Q(\sqrt{-2})\oplus M_3(\mathbb Q)$，有理维数 $11$。
:::

::: {.proof #pf-klein64-graded-word-holonomy}
轴置换 $S_4\to S_3$ 的核为偶数次坐标换号组成的 Klein 四元群，包含所有锥点子午环的输运。取 $r=-(1+i+j+k)/2$、$t=j-k$，其共轭给出三旋与带符号换位；令 $R=r^{\otimes3}$、$S=t^{\otimes3}/2$，则 $R^3=1$、$S^2=-2$、$SRS^{-1}=R^{-1}$。在复分裂的八维表示中，$R$ 的 $1,\omega,\omega^2$ 重数为 $2,3,3$，其中 $\omega$ 是本原三次单位根。幂等元 $p=(1+R+R^2)/3$ 与 $1-p$ 的角代数分别为 $\mathbb H$、$M_3(\mathbb H)$。与 $R$ 对易使算子按这两块分解。第一块中 $pS$ 的中心化子为 $\mathbb Q(\sqrt{-2})$。第二块中 $R^2+R+1=0$；$R,S$ 的关系至多张成四维，而 $r,t$ 在 $\mathbb H$ 中实现同一关系并生成该除代数。因此第二块生成的代数为 $\mathbb H$，它在 $M_3(\mathbb H)$ 中的中心化子为 $M_3(\mathbb Q)$。[固定代数与延拓证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437211297)
:::

::: {.theorem #thm-klein64-word-sign-lifts title="同一角点置换的八种有理符号提升" status="written-proof" proof="pf-klein64-word-sign-lifts" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7437383445" request="https://github.com/the-omega-institute/trureturing-requests/issues/1612"}
保持三级字的六十四条有理直线及几何群 $S_4=K\rtimes S_3$ 对它们的置换，$K\cong V_4$ 是偶数次坐标换号群。按逐条固定字线的代数自同构共轭，作用提升到 $A=\mathbb H_{\mathbb Q}^{\otimes3}$ 的群同态恰有八种，对应三个有标号位置的子集。允许交换位置时由子集大小 $k$ 分类。记 $\mathbb H=\mathbb H_{\mathbb Q}$，三种固定代数如下。

| $k$ | 一个子午环固定的代数 | 越过全部锥点的最大平坦纤维 | 全局平行代数 |
|---:|---|---|---|
| $0$ | $M_4(\mathbb H)$ | $M_4(\mathbb H)$ | $\mathbb Q(\sqrt{-2})\oplus M_3(\mathbb Q)$ |
| $1$ | $M_4(\mathbb Q(i))$ | $M_4(\mathbb Q)$ | $\mathbb Q^3$ |
| $2$ | $M_2(\mathbb H)^2$ | $\mathbb H^4$ | $\mathbb Q\oplus\mathbb Q(\sqrt{-2})$ |
| $3$ | $M_4(\mathbb Q(i))$ | $M_4(\mathbb Q)$ | $M_2(\mathbb Q)\oplus\mathbb Q$ |
:::

::: {.proof #pf-klein64-word-sign-lifts}
逐条固定字线的自同构恰为 $V=(\mathbb F_2^2)^3$ 的符号特征，故两提升之差是取值于 $V^*$ 的一阶余循环。因 $T-1$ 可逆，可通过特征共轭将三旋 $T$ 上的值调零。镜面反演 $T$，其余循环值必被 $T$ 固定，因而也为零。剩余自由度是 $S_3$ 等变的 $K\to V^*$。$K$ 与三个字位的对偶都是二元域上的自然二维模，其等变自同态只有零和恒等。每一位可选择让 $K$ 通过 $i,j,k$ 的内共轭作用，或让它平凡作用，给出三个独立选择。

子午环的共轭生成 $K$。若 $k$ 为奇数，一条子午环由所选位上同一虚单位的乘积实施，其平方为 $-1$，生成使 $A$ 分裂的子域 $\mathbb Q(i)$，其中心化子为 $M_4(\mathbb Q(i))$。三个等轴元一起生成 $\mathbb H$，中心化子为 $M_4(\mathbb Q)$。若 $k=2$，一个等轴乘积是迹零对合，其两个特征空间给出等秩角代数。两个不同等轴乘积对易，其四个联合投影给出四个四元数角。由此得到前两列。

$k=0$ 的全局代数已在上文求出。$k=1$ 时其余两个因子为 $\operatorname{End}_{\mathbb Q}(\mathbb H)$，作为 $S_3$ 模的 $\mathbb H$ 分为平凡线、符号线和标准二维模，故得 $\mathbb Q^3$。$k=2$ 时四个投影分为大小 $1,3$ 的轨道，其稳定子在剩余四元数中的固定域分别为 $\mathbb Q,\mathbb Q(\sqrt{-2})$。当 $k=3$，置 $I=i^{\otimes3},J=j^{\otimes3},K'=k^{\otimes3}$，它们生成内部四元数。在其中以上文 $r,t$ 的公式取 $r',t'$。$(r')^{-1}R,(t')^{-1}S$ 在四维有理重数模上满足 $S_3$ 的关系。约化迹的乘法给出三旋迹 $1$。在此模的自同态代数上，镜面仅固定位于零或保留轴上、且保留轴出现偶数次的四个可延拓字，符号全正。因此模上的镜面迹绝对值为 $2$；该模分解为两个相同的一维特征与一个标准二维模。这给出表的最后一项。[提升分类和固定代数原证](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437383445)
:::

经标定的子午环在选中的各位置作用同一未知 Pauli 轴。三轴都可能时，要用一程确切辨认子集，闲置辅助系统的最小维数是八。任一非恒等三位 Pauli 字都是两个不同候选子集在两候选轴下的相对算子：取字中出现的轴和另一个轴，用两子集的局部隶属情形表示恒等、第一轴、第二轴或第三轴。正交性迫使探针约化态的 $63$ 个非平凡 Pauli 期望全为零，故它等于 $I_8/8$，纯探针的 Schmidt 秩为八。三个 Bell 对达到此界。无辅助系统时，对同一个固定子午环用新的 $Z$、$X$ 基乘积探针分别走一程，取两次翻转位置的并就能确定子集。[探针成本证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7437426631)
