# 单态提升中四条质量极点的门槛 {#sec-ou-appa-ch09-projected-cp}

[CP 时间窗的标架与推导](appendix-a-light-spectrum-cp-window.md#sec-ou-appa-ch09-projected-cp)

`ARGUED` **四条质量极点的门槛（手工推导）。** 在同一模型中，固定均匀非零的 $\langle H\rangle$ 和 $\langle\Phi\rangle$，用代入真空值前的正典维数 $d$ 截断。设中性四味质量矩阵为 $T$，按 Takagi 分解 $T=U\operatorname{diag}(\sigma_j)U^{\mathsf T}$ 排列质量 $\sigma_1>\sigma_2>\sigma_3>\sigma_4>0$。记 $r=\sigma_2/\sigma_1$。若 $u$ 是最重列，$u_{\rm act}$ 是它的主动部分，三条轻线在主动空间上的投影压缩为 $I-u_{\rm act}u_{\rm act}^\dagger$。其最小特征值 $p=|u_N|^2$ 是单位主动源所能得到的最小总轻谱权。这个读数也等于重线与单态线两个秩一投影的乘积迹，直接展开得 $\operatorname{tr}(uu^\dagger e_Ne_N^\dagger)=|e_N^\dagger u|^2$。[有理射线的同一投影迹公式](https://github.com/the-omega-institute/trureturing-books/blob/d32d8e20665bd5f742cd0eebfda392dce0270f95/books/omega-math/zh/ch04-heaps-and-lie-triple-curvature.md#L218-L232) [四极点的门槛推导](https://github.com/the-omega-institute/trureturing-books/issues/2206#issuecomment-7337708415)

对每个预先给定的 $0<p_0<1$，使四条正质量互异、保持 $p\ge p_0$ 且使 $r$ 任意小的最低维数恰为 $d_0$。当 $d<3+2K$ 时，$T_{NN}=0$。这个矩阵元的重列贡献模为 $\sigma_1p$，其余三列能抵消的模至多为 $\sigma_2(1-p)$，故 $r\ge p_0/(1-p_0)$。当 $3+2K\le d<4+b$ 时，禁止的耦合使相反荷两味形成孤立的反对角块，其两个奇异值都等于该耦合的模。[附录 A 的荷计数与分块](appendix-a-light-spectrum-cp-window.md#sec-ou-appa-ch09-projected-cp)

到 $d_0$，在两枚相反荷味中把较早可连单态的一枚编号为 $1$，并列时任选。另一枚编号为 $2$，余味编号为 $3$。按 $(2,1,N,3)$ 排列，取 $T_{NN}=1$、三个邻接耦合为 $t^2,t,t$，其余元置零，其中 $0<t\le1/8$。令 $s=t^2$，按首部主子式展开得特征多项式

$$
P(\lambda)=(\lambda^2-s^2)(\lambda^2-\lambda-s)-s\lambda^2.
$$

在 $(-3s,-2s)$、$(-3s/4,-s/2)$、$(3s/4,s)$、$(1,2)$ 各区间的端点，$P$ 异号。这四根的绝对值构成四个互异的正质量，且 $r<3s$。重列满足 $(\sigma_1 I-D_{\rm act})u_{\rm act}=t(1,0,1)^{\mathsf T}u_N$。主动块 $D_{\rm act}$ 只有模为 $s$ 的反对角配对，故归一化后 $p\ge(1+2s/(1-s)^2)^{-1}$，随 $t$ 缩小而趋近一。三个轻质量的绝对间隙随之缩小。例 $A=2,K=1$ 时，五维已可形成上述质量谱，前述 CP 概率差的门槛是六维。

<a id="sec-ou-appa-finite-angular-exchange"></a>

见[静态交换的有限角度读数](appendix-a-shell-projection.md#sec-ou-appa-finite-angular-exchange)。

<a id="sec-ou-appa-hurwitz-angular-grid"></a>

见[有限门词可达的角坐标](appendix-a-shell-projection.md#sec-ou-appa-hurwitz-angular-grid)。

<a id="sec-ou-appa-finite-angle-calibration"></a>

见[角坐标标定的不确定性](appendix-a-shell-projection.md#sec-ou-appa-finite-angle-calibration)。

<a id="sec-ou-appa-hurwitz-angular-depth"></a>

见[由平方实部辨认门深](appendix-a-shell-projection.md#sec-ou-appa-hurwitz-angular-depth)。
