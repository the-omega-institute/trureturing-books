# 附录 R 乘积平坦 Gram 矩阵的轨道距离与保留矩 {#sec-appendix-r}

一个显式的乘积平坦扰动族把首特征值亏损、保留块能量与定向旋转轨道距离联系起来。除非明确归一化，以下 Frobenius 距离均用原 Gram 单位。 [第 39.13 节](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-1)

对固定的八元数参考矩阵，记 $S=I+A_0+C_0+H$，其中 $A_0=\Omega_4\Omega_4^{\mathsf T}-F_4$，$C_0=\Omega\Omega^{\mathsf T}-F-A_0$，$F$ 交换两个因子，$\Omega=\sum_{i=1}^5e_i\otimes e_i$，下标 4 表示限制在前四个坐标。交替四形式的矩阵元为 $H_{ij,kl}=\varepsilon_{ijkl}$，其中 $\varepsilon_{1234}=1$，涉及第五坐标时取零。令 $W=2A_0/25+C_0/10+H/25$。

::: {.theorem #thm-app-r-octonion-reference-maximizer title="固定八元数参考态的纯度与谱" lean="D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.reference_isMaximizer D5/S3/Quantum/Information/GramGeometry/FiveByFiveFlatProductPurity.sharp_normalized_flat_five_by_five_purity D5/S3/Quantum/Information/GramGeometry/FiveByFiveFlatProductPurity.raw_spectrum_of_maximal_flat_purity"}
参考态 $S/25$ 是实半正定、迹为一、乘积读数平坦的态，在这类态中达到最大纯度 $89/625$。原始 Gram 矩阵 $S$ 的正特征值按从大到小及重数排列为 $(5,4,4,4,2,2,2,2)$，其余十七个特征值为零。
:::

::: {.proof #pf-app-r-octonion-reference-maximizer}
冻结的最大化定理采用上文定义的同一参考矩阵 $S=I+A_0+C_0+H$。最大纯度由 [@thm-ch39-five-by-five-flat-product-purity] 给出；对这个达到最大值的态应用取等时的谱定理，便得到原始矩阵的谱。

完整证明由 Lean 内核检验。
:::

::: {.theorem #thm-ch39-fixed-five-by-five-orbit-gap title="固定扰动的轨道距离极小值" lean="D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.all_rotations_gap D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.concrete_orbit_ratio D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.concrete_nearest_orbit_point D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveDefect.perturbation_feasible"}
令 $R_r=S-rW$、$T_0=(P\otimes Q)^{\mathsf T}S(P\otimes Q)$，其中 $P,Q\in SO(5)$。对每个 $r\ge0$，
$$
\|R_r-T_0\|_F^2-\|R_r-S\|_F^2\ge(1-2r)\|S-T_0\|_F^2.
$$
因此 $0\le r<1/2$ 时，$S$ 是唯一最近的轨道矩阵。当 $0<r<1/4$ 时，原始平方距离的极小值 $d^2=\|R_r-S\|_F^2$ 与 $h=5-\lambda_1(R_r)>0$ 满足 $125/44<d^2/h^2\le125/44+r/100$。当 $0\le r\le1$ 时，Gram 矩阵 $R_r$ 半正定且实乘积平坦。
:::

距离系数的数值为手工算术推导：$A_0,C_0,H$ 的非零矩阵元支撑互不相交，Frobenius 范数的平方分别为 $24,16,24$。故 $\|W\|_F^2=4\cdot24/625+16/100+24/625=44/125$，从而 $d^2=(44/125)r^2$。

有限维实保范 Gram 因子若具有特征值 $5$ 的单位特征向量，其精确锚定距离在原始平方单位下为 $2(19-p_5)^2/3$，在迹一态的平方单位下为 $2(19-p_5)^2/1875$。上述正 $r$ 的比值使用最大特征值缺陷。 [原始锚定距离极小值](lean:D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveFrobenius.anchored_maximizer_distance) · [迹一态极小值](lean:D5/S3/Quantum/Information/GramGeometry/AnchoredFiveByFiveFrobenius.anchored_normalized_maximizer_distance)

::: {.theorem #thm-ch39-retained-two-moment-compression title="保留块的二阶与四阶矩估计" lean="D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveRetainedMoment.retained_energy_estimate_with_trace_deficit_of_aligned_pencil"}
设 $A:\mathbb R^5\to\mathbb R^{5\times5}$ 为线性映射，对任意实向量 $z,y$ 有 $\|A(z)y\|^2\le\|z\|^2\|y\|^2$。取单位向量 $a,b,c$，满足 $a\cdot c=b\cdot c=0$，在同一坐标系中令 $D,U,T$ 分别为 $A(a),A(b),A(c)$ 的左上 $4\times4$ 块。记 $E(M)=\operatorname{tr}(M^{\mathsf T}M)$、$\Delta=8-E(D)-E(U)$、$K=(T-T^{\mathsf T})/2$。取实 $4\times4$ 矩阵 $J$ 与实数 $\epsilon,q$，假设 $J^{\mathsf T}=-J$、$J^{\mathsf T}J=I$、$(K+JKJ)/2=0$、$\Delta\le\epsilon$，且对十二个方向 $v=(e_i\pm e_j)/\sqrt2$（$i<j\le4$）逐一有 $\|v-Dv\|^2+\|Jv-Uv\|^2\le q$。则对每个 $u>0$，
$$
\left(1-3(1+1/u)q+(1+u)\Delta/2\right)E(T)+Z\le3(1+u)\epsilon,
\quad Z=\tfrac12\left[(\operatorname{tr}T)^2+(\operatorname{tr}(J^{\mathsf T}T))^2\right].
$$
:::

记 $\delta_v=2-\|Dv\|^2-\|Uv\|^2$，矩阵束的 Gram 主子式将 $((Dv)\cdot(Tv))^2+((Uv)\cdot(Tv))^2$ 控制在 $\delta_v(1-\|Tv\|^2)$ 以内。保留混合矩时，上式左端的系数为 $1-3(1+1/u)q$，另加 $(1+u)\sum_v\delta_v\|Tv\|^2$ 一项。该求和不小于 $\Delta E(T)/2$。

实验族 $G_{r,s}=S-rW-sH$（$0<r<1/2$，$0\le s<1/2-r$）在共同坐标系中满足这些假设。取其五个标准正交特征向量，重排成矩阵并分别乘以对应特征值的平方根。由半正定乘积平坦 Gram 及柯西–施瓦茨不等式，这些矩阵构成收缩线性矩阵束。选入首特征平面的向量 $\alpha\Omega_4/2+\beta e_5\otimes e_5$（$\alpha^2+\beta^2=1$、$\alpha\ge0$），以及在第五坐标补零的两个单位反对称切片 $J/2,N/2$，其中 $J=\operatorname{diag}(J_2,J_2)$、$N=\operatorname{diag}(J_2,-J_2)$、$J_2=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$。令 $a,b,c$ 选取这些切片。对应的特征值依次为 $L=\lambda_1$、$4-4r/25-2s$、$2s$。因此 $D=\rho I_4$、$U=\sigma J$、$T=\sqrt{2s}\,N/2$，其中 $\rho=\sqrt L\,\alpha/2$、$\sigma=\sqrt{4-4r/25-2s}/2$。可取 $\epsilon=\Delta$、$q=(1-\rho)^2+(1-\sigma)^2$，此时 $Z=0$，混合求和恰为 $3\Delta E(T)/4$。

在该族中，最大特征值仅依赖 $r$，而 $E(T)=2s$。实验中的轨道计算给出达到的极小值
$$
d(G_{r,s})^2=\frac{44}{125}r^2+\frac{24}{25}rE(T)+6E(T)^2 .
$$
这一等式来自该族的显式谱分块与最近轨道证明，并有精确有理数复算。第五谱切片的特征值则为 $2-r/10$，支撑在涉及第五坐标的反对称坐标对上，其保留块能量为零。要推广到一般的第五特征值，还须控制舍去的一行一列并构造相容的对齐系数。同一实验分析还构造了 $(h,\lambda_2,\operatorname{tr}(G^2))$ 相同而达到的距离不同的正定 Gram 矩阵。 [实验族与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e7376e7a0b5da95ab3b4c0304a9929b18f21aca4/experiments/quantum-geometry/flat-product-maximizer-distance.md)

实半正定 Gram 矩阵 $G$ 作用在 $\mathbb R^5\otimes\mathbb R^5$ 上。原始 Gram 类要求对任意实向量 $x,y$ 都有 $(x\otimes y)^{\mathsf T}G(x\otimes y)\le\|x\|^2\|y\|^2$。在这一类中，前五谱和的最大值为 $19$。取等时，按重数计的前五个特征值为 $(5,4,4,4,2)$，所以秩至少为 $5$。Lean 定理给出取等时可达到的最大秩 $8$。 [正文的锐谱和界](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#thm-ch39-flat-five-by-five-fifth-prefix) · [秩上界的 Lean 定理](lean:D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveRankAtPrefixEquality.raw_product_bounded_five_by_five_greatest_rank_at_prefix_equality)

对八元数参考矩阵 $S$ 作谱截断，就能逐一达到这些秩。其谱由 [@thm-app-r-octonion-reference-maximizer] 给出。以下谱截断论证为手工推导。对每个 $k\in\{5,6,7,8\}$，保留最大的 $k$ 个特征值及其标准正交特征向量，将其余特征值置零，得到 $S_k$。由于 $S_k$ 与 $S-S_k$ 都半正定，$S_k$ 仍满足乘积读数上界。它的前五谱和仍为 $19$，秩为 $k$。因此，原始类取等时的可能秩恰为 $\{5,6,7,8\}$。 [取等时秩八可达的 Lean 定理](lean:D5/S3/Quantum/Information/GramGeometry/RealFiveByFiveRankAtPrefixEquality.octonion_five_by_five_rank_eight_attainment)

若另要求精确乘积平坦，标准乘积基的 $25$ 个对角读数相加便给出迹 $25$。前五个之后的特征值之和为 $6$，且每个至多为 $2$，所以其中至少三个为正。结合秩上界，此时取等只能是秩 $8$，由 $S$ 达到。

## 复五乘五乘积上界 {#sec-appendix-r-complex-cap}

设 $G$ 是 $\mathbb C^5\otimes\mathbb C^5$ 上的 Hermitian 半正定 Gram 矩阵。原始问题仅要求对任意一对单位向量 $x,y$ 有 $(x\otimes y)^*G(x\otimes y)\le 1$，迹可随 $G$ 变化。将 $G$ 的特征值按从大到小排列，计入重数。记 $M_{\mathbb C}$ 为其前五个特征值之和在上述约束下的最大值。由反对称模构成的 Gram 矩阵以前五谱 $(4,2,2,2,2)$ 取到 12。保留前五个谱模仍满足原乘积上界。选取中心化 Gram 边缘量散布最小的指标，在同一矩阵束上用 198 个有理闭区间覆盖整个散布范围 $[0,14/25]$。各区间的精确有理估计都排除前五谱和达到或超过 $143/10$。全域的纬度预算超额大于 $1/2000000$，因此 $12\le M_{\mathbb C}<14.30$。精确极值仍开放。 [见证](https://github.com/the-omega-institute/trureturing-experiments/blob/dc7bdd29616890d61faeb91184c435e915d0ebaa/experiments/quantum-geometry/replay/complex-five-by-five-prefix-interval/README.md#a-feasible-gram-attaining-12) · [证明与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/80792b9f2556c03d6552e482d58df914ddd7d456/experiments/quantum-geometry/replay/complex-five-by-five-prefix-interval/full-spread-1430/README.md)

::: {.theorem #thm-ch39-complex-product-cap-endpoint title="复模型中联合维数倒数的乘积上界" lean="D5/S3/Quantum/Information/GramGeometry/ComplexProductCapEndpoint.eq_maximallyMixed_of_product_cap,D5/S3/Quantum/Information/GramGeometry/ComplexProductCapEndpoint.maximallyMixed_feasible,D5/S3/Quantum/Information/GramGeometry/ComplexProductCapEndpoint.rank_five_readout_of_product_cap"}
设 $B$ 是 $\mathbb C^5\otimes\mathbb C^5$ 上迹为一的 Hermitian 矩阵。若对任意一对单位向量 $x,y$ 有 $\operatorname{Re}[(x\otimes y)^*B(x\otimes y)]\le 1/25$，则 $B=I_{25}/25$。矩阵 $I_{25}/25$ 满足该上界。对任意秩五正交投影 $P$，均有 $\operatorname{Tr}(BP)=1/5$。同一迹恒等式也适用于任意秩五幂等矩阵 $P$。
:::

任一乘积正交归一基的 25 个读数之和为一，因此在此上界下，每个读数都等于 $1/25$。每个单位乘积向量都能扩充到这样的基，再由复局域层析确定该态。因此它的最大的五个特征值之和为 $1/5$。
