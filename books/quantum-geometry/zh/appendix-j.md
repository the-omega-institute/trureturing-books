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

例如 $I_8/8$ 在两个对角类上各给出 $1/2$。上述读出选用正交地址基；十二副本相干编码的物理伴随由其 Gram 矩阵决定。若实验目标是报出具体有序胞，让两个端点各提供七个同受未知旋转的信号。在零误报且每个胞成功率均为正的条件下，$14,15,16$ 个参考量子比特分别至少需要 $36,8,1$ 种接收方可见、独立于输入的制备标签，且都可达到。[完整地址的读出与证明](appendix-j-s08-heralded-cube-conversions.md#sec-klein64-full-ordered-readout)
