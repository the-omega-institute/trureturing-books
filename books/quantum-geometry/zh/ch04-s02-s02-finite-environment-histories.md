# J.1 有限环境的历史实现与饱和障碍 {#sec-ch04-s02-s02-finite-environment-histories}


> 漏出去的振幅不回来，不是因为它消失了，而是因为迎面来的环境永远是新的。

有限历史可以读成有限个谱频率的和。这里有一个有用的代数事实：即使权重是复数，这种和也满足递推式。

::: {.lemma #lem-finite-prony-annihilation title="有限谱矩的消去递推式" lean="D5/S3/Analytic/GoldenTomography/FinitePronyHankelReconstruction.prony_moment_linear_recurrence"}
设节点 $\omega_\ell$ 和权重 $\alpha_\ell$ 取值于一个域，以 $\ell=1,\ldots,K$ 编号，并令 $f_n=\sum_\ell\alpha_\ell\omega_\ell^n$（$n\ge0$）。记 $q(X)=\prod_\ell(X-\omega_\ell)$，其系数为 $q_j$。则任意 $n\ge0$ 均有

$$
\sum_{j\in\operatorname{supp}q}q_j f_{n+j}=0,
$$

其中 $\operatorname{supp}q$ 是非零系数下标的有限集合。不要求节点互异，也不要求权重为正。
:::

::: proof
交换系数下标与节点的两重有限求和。每一项都含有 $q(\omega_\ell)=0$，故总和为零。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-arbitrary-density-prefix title="任意初始环境密度的精确前缀界（手工应用推导）"}
**手工应用推导，未在本书形式化。** 全时间回返并不排除有限窗口；但若两个纯态始终不动、它们之间的相干严格按等比数列衰减，窗口长度也会受到固定环境维数的限制。以下沿用[源理论卷 §§9–10，Theorem 10.1 的证明](https://github.com/the-omega-institute/trureturing/blob/3476ce98dd3c4326181683b37fc2ddad3e33a743/docs/develop/theory/RECURSIVE_RELATIONAL_OBSERVATION_MINIMAL_RECORD_DILATIONS.md#L980-L1058)。源定理针对平衡十维信道：它在固定坐标变换中找到正交态 $h_+,h_-$，验证两个纯投影不变、相干乘子为 $\lambda=1-4p$ 且 $|\lambda|<1$，再作分支历史与有限 Prony 消去。这里以 $a,b$ 对应 $h_+,h_-$，将同一段证明用于满足相同二态条件的模型；下述通用二态表述是应用整理，源定理本身仍是该十维信道的结论。

固定整数 $m\ge2,d\ge1$、自然数 $N$、实数 $-1<\lambda<1$，以及 $\mathbb C^m$ 中的正交单位向量 $a,b$。令 $E=\mathbb C^d$，环境初态 $\sigma\in M_d(\mathbb C)$ 半正定且 $\Tr\sigma=1$，允许任意秩及任意基下的相干。一个固定酉算子 $W$ 作用于 $\mathbb C^m\otimes E$，实际约化映射为

$$
\Psi_n(X)=\Tr_E\bigl(W^n(X\otimes\sigma)W^{*n}\bigr).
$$

初始环境与系统输入独立；$W,E,\sigma,a,b,\lambda$ 在整个窗口内保持固定，没有重置、中间干预、外部时钟控制或环境更换。记 $P_a=\lvert a\rangle\langle a\rvert$、$P_b=\lvert b\rangle\langle b\rvert$ 及 $O=\lvert a\rangle\langle b\rvert$。若对每个 $0\le n\le N$ 都有

$$
\begin{aligned}
\Psi_n(P_a)&=P_a,\qquad \Psi_n(P_b)=P_b,\\
\langle a,\Psi_n(O)b\rangle&=\lambda^n,
\end{aligned}
$$

则 $N+1\le d^2$：包括第零项在内，不能匹配超过 $d^2$ 个这样的精确等比相干样本。$O$ 本身不是密度矩阵；这里的映射由上述公式定义在所有系统矩阵上。若已知整个信道在密度矩阵上相等，线性性也确定其对 $O$ 的作用。

**从纯输出读出实际分支。** $N=0$ 时，结论就是 $1\le d^2$；以下取 $N\ge1$。在 $\sigma$ 的正支集 $S=\operatorname{supp}\sigma$ 上作谱分解

$$
\sigma=\sum_{j=1}^r s_j\lvert e_j\rangle\langle e_j\rvert,
\qquad s_j>0,\quad \sum_j s_j=1,
$$

其中 $r=\dim S$，$e_j$ 为 $S$ 的正交单位基。纯输出 $\Psi_n(P_a)=P_a$ 意味着离开 $a$ 方向的总概率为零：

$$
\begin{aligned}
0&=\Tr\bigl((I-P_a)\Psi_n(P_a)\bigr)\\
&=\sum_j s_j\bigl\|((I-P_a)\otimes I_E)W^n(a\otimes e_j)\bigr\|^2.
\end{aligned}
$$

每项非负且 $s_j>0$，故每项都为零。由线性性，对所有 $e\in S$ 有

$$
\begin{aligned}
W^n(a\otimes e)&=a\otimes T_{a,n}e,\\
W^n(b\otimes e)&=b\otimes T_{b,n}e
\qquad(0\le n\le N).
\end{aligned}
$$

酉性保证每个 $T_{a,n},T_{b,n}:S\to E$ 保内积，且 $T_{a,0},T_{b,0}$ 都是支集的包含映射。这里对角化的是任意给定的 $\sigma$，没有假设它在某个指定基下对角，也没有用纯化扩大环境维数。

**同一个演化保证历史相容。** 置

$$
F_a=\operatorname{span}\{T_{a,n}S:0\le n<N\}.
$$

对每个生成向量，实际的 $W$ 满足

$$
W(a\otimes T_{a,n}e)=a\otimes T_{a,n+1}e.
$$

因此 $W$ 将 $a\otimes F_a$ 映入 $a\otimes E$，定义单一线性等距映射 $L_a:F_a\to E$，使 $L_aT_{a,n}e=T_{a,n+1}e$。若若干历史向量的线性组合为零，对它施加实际的线性算子 $W$ 后仍为零，所以上述赋值尊重所有线性关系，并非另行假设各时刻独立选出的历史相容。由于 $F_a$ 与 $L_a(F_a)$ 等维，它们在 $E$ 中的正交补也等维；在两补空间之间选一个保内积双射，就将 $L_a$ 延拓为 $E$ 上的酉算子 $A$。对 $b$ 分支同样得到酉算子 $B$。归纳给出

$$
A^ne=T_{a,n}e,\qquad B^ne=T_{b,n}e
\quad(e\in S,\ 0\le n\le N).
$$

这两个辅助算子只重现受占支集上的窗口历史，并未给出 $W$ 在整个联合空间上的受控分解。

**相干成为有限个圆周频率的叠加。** 定义辅助序列 $f_n=\Tr(A^n\sigma B^{-n})$（$n\ge0$）。在窗口内，对实际非对角输入作偏迹得到

$$
\begin{aligned}
\langle a,\Psi_n(O)b\rangle
&=\sum_j s_j\langle B^ne_j,A^ne_j\rangle\\
&=\Tr(A^n\sigma B^{-n})=f_n=\lambda^n.
\end{aligned}
$$

窗口之外不要求该辅助序列与实际 $W$ 的读数相同。将 $A=\sum_i u_iP_i$、$B=\sum_j v_jQ_j$ 作谱分解，$|u_i|=|v_j|=1$，便有

$$
\begin{aligned}
f_n&=\sum_{i,j}c_{ij}(u_i\overline{v_j})^n,\\
c_{ij}&=\Tr(P_i\sigma Q_j).
\end{aligned}
$$

这些权重可以是复数，不能当成非负概率；任意密度下也不能直接套用最大混合态的正 Gram 矩阵与正交增量论证。合并相同频率并删除合并后权重为零的项，得到 $f_n=\sum_{\ell=1}^K\alpha_\ell\omega_\ell^n$，其中 $|\omega_\ell|=1$。每个酉算子至多有 $d$ 个不同特征值，且 $f_0=\Tr\sigma=1$ 保证至少留下一项，故 $1\le K\le d^2$。

有限 Prony 消去式只需多项式

$$
q(z)=\prod_{\ell=1}^K(z-\omega_\ell)=\sum_{j=0}^K q_jz^j.
$$

在 [@lem-finite-prony-annihilation] 中取 $n=0$，以零项补齐系数支撑，得到 $\sum_{j=0}^Kq_jf_j=0$，不需要权重为正。若 $N\ge K$，窗口内的等比值便给出 $q(\lambda)=0$；但 $q$ 的根全在单位圆上，而 $|\lambda|<1$，矛盾。因此 $N<K\le d^2$，也就是 $N+1\le d^2$。零与负的 $\lambda$ 均包含在内：第零幂始终为 $1$；在 $\lambda=0$ 时，$q(0)=(-1)^K\prod_\ell\omega_\ell\ne0$。端点 $\lambda=\pm1$ 不满足严格收缩条件，这个矛盾在那里不成立。

对单比特去相位取 $m=2,a=e_0,b=e_1$，对角纯态保持不动、副对角元乘以 $\lambda^n$，恰好满足以上条件。因此 $d=2$ 时 $N\le3$，任意初始环境密度都不能支持一直到第四步的精确共同前缀。这只是所述自主模型的必要界；四步窗口的三能级可达性另见 [@rem-four-step-qutrit]，界被取到的参数见 [@rem-general-density-saturated-window]。该必要界本身不提供一般窗口的精确最小环境维数、一般可达性、近似误差界或任意谱矩数据的物理实现，也不把该条件结论当作普遍物理定律。未受干预的边缘信道恒等式同样不确定保留环境的完整联合态历史或带中间干预的过程张量。上述通用应用的形式化状态仍未核定，不能因其组成结果已有验证而将它称为 Lean 已验证。
:::

取上面的单比特模型，并令 $\lambda=0$。完全去相位 $\mathcal D_0$ 保留计算基上的对角元，把两个副对角元置零。对同一初始密度 $\sigma$ 和同一联合酉 $W$，每步的约化映射仍是 $\Psi_n$。

::: {.theorem #thm-complete-dephasing-prefix title="完全去相位窗口的精确维数" lean="D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.prefix_bound D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.prefix_iff D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.clock_step_periodic"}
设环境维数 $d\ge1$，窗口长度 $N\ge0$。存在一个迹一半正定初态 $\sigma$ 和一个固定联合酉 $W$，使得对每个 $1\le n\le N$ 和每个单比特矩阵 $X$ 都有 $\Psi_n(X)=\mathcal D_0(X)$，当且仅当 $N+1\le d^2$。因此最小环境维数是 $\lceil\sqrt{N+1}\rceil$。

给定 $d$，取 $\sigma=I_d/d$，令 $\zeta$ 为本原 $d^2$ 次单位根。用两个环境酉算子 $A e_j=\zeta^j e_j$ 和 $B e_j=e_{j+1\bmod d}$ 分别控制计算基的两个分支。由此得到的 $\Psi_n$ 在 $n$ 是 $d^2$ 的倍数时为恒等映射，其余时刻为 $\mathcal D_0$。三能级环境由此得到八步完全去相位，第九步恢复恒等映射。
:::

在完全去相位的窗口内，分支历史给出环境矩阵空间上的酉算子 $T(Y)=AYB^*$，其轨道满足 $\operatorname{Tr}(\sigma)=1$ 和 $\operatorname{Tr}(T^n\sigma)=0$（$1\le n\le N$）。若前 $N+1$ 个轨道向量线性相关，先用 $T^{-j}$ 把关系中首个非零系数所在的向量移回 $\sigma$，再取迹，就只剩这个非零系数。由此得到维数界。构造中的移位 $B^{-n}$ 在 $d\nmid n$ 时没有固定坐标。在 $n=dq$ 时，迹是公比为 $(\zeta^d)^q$ 的等比数列之和，故只有 $d^2\mid n$ 时才恢复相干。后文用 Fourier 基写出了同一个零参数构造。

::: {.theorem #thm-complete-dephasing-revival title="饱和窗口之后的约化映射" lean="D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.saturated_prefix_revival D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.dimension_one_next_channel"}
设 $d\ge2$。若固定的初态和联合酉实现了 $d^2-1$ 步完全去相位，那么这个联合酉在整个环境上由计算基的两个分支控制。在时刻 $d^2$，存在单比特对角酉矩阵 $D$，使得对每个 $X$ 都有 $\Psi_{d^2}(X)=DXD^*$。因此非对角元恢复初始模长，并获得一个相位。若 $d=1$，最长窗口为空，而且第一步的约化映射恰好可以是任意单比特酉共轭。
:::

饱和时，$\sigma,T(\sigma),\ldots,T^{d^2-1}(\sigma)$ 构成整个环境矩阵空间的基。这迫使两个物理分支的历史各自张成整个环境。在这组基中，$T^{d^2}(\sigma)$ 沿 $\sigma$ 的系数等于 $\det T$ 乘上一个符号，因此模长为一。迹读出的正是这个系数。

::: {.remark #rem-four-step-qutrit title="一个三能级环境的四步共同实现（书面推导）"}

**普通书面推导，未在本书形式化。** [@rem-arbitrary-density-prefix] 的必要界排除了四步窗口中的二级环境。下面对所述范围内的每个实参数给出三级环境构造。这里把环境拆成一条静止的线与一个旋转的二维平面：静止线贡献常数，两套条件旋转在平面上的迹重叠贡献两个余弦。恰当选择它们的角度与权重，就能让同一个六阶酉矩阵的前四个非平凡幂产生所需的等比相干。这里的“平面”是复二维子空间，迹重叠是代数机制，不另引入一个随时间更新的随机环境。

**对象与量词。** 固定任意实数 $-1<\lambda<1$，系统为 $S=\mathbb C^2$，环境为 $E=\mathbb C^3$。对任意复矩阵 $X=(x_{ij})\in M_2(\mathbb C)$，定义

$$
\mathcal D_\lambda(X)=
\begin{pmatrix}x_{00}&\lambda x_{01}\\\lambda x_{10}&x_{11}\end{pmatrix},
\qquad \mathcal D_\lambda^0=\operatorname{id}.
$$

该映射也可写成 $\frac{1+\lambda}{2}X+\frac{1-\lambda}{2}Z_SXZ_S$，其中 $Z_S=\operatorname{diag}(1,-1)$，故零与负的 $\lambda$ 也给出信道。目标是先为这个 $\lambda$ 选定一组 $W,\sigma$，然后同时覆盖所有输入和 $n=0,1,2,3,4$；不是为每个输入或每个时刻另选实现。第零幂约定为 $1$，包括 $\lambda=0$。

**显式参数。** 以下参数只依赖 $\lambda$：

$$
\begin{aligned}
D&=\sqrt{\lambda^2+2\lambda+5},&
p&=\frac{1+\lambda}{5-3\lambda},\\
k&=\frac{2\lambda}{D},&r&=\sqrt{1-k^2},\\
x_+&=\frac{\lambda-1+D}{4},&x_-&=\frac{\lambda-1-D}{4},\\
\theta_+&=\arccos x_+,&\theta_-&=\arccos x_-,\\
\alpha&=\frac{\theta_++\theta_-}{2},&
\beta&=\frac{\theta_--\theta_+}{2}.
\end{aligned}
$$

所有分母与根号都有明确的定义域。因为 $D^2=(\lambda+1)^2+4>0$、$5-3\lambda>2$，有

$$
\begin{aligned}
0<p<1,\qquad 1-p&=\frac{4(1-\lambda)}{5-3\lambda}>0,\\
1-k^2&=\frac{(\lambda+1)(5-3\lambda)}{D^2}>0.
\end{aligned}
$$

所以 $-1<k<1$、$r>0$。两个节点是 $q(x)=x^2-\frac{\lambda-1}{2}x-\frac{\lambda+1}{4}$ 的根。由 $q(-1)=(\lambda+1)/4>0$、$q(0)=-(\lambda+1)/4<0$、$q(1)=(5-3\lambda)/4>0$，得到 $-1<x_-<0<x_+<1$。于是两个反余弦都取在 $(0,\pi)$，并且 $\alpha-\beta=\theta_+$、$\alpha+\beta=\theta_-$。

**固定的矩阵。** 在环境的二维块上用 $Z,X_P$ 表示 Pauli 矩阵，避免与任意系统输入 $X$ 混淆：

$$
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
X_P=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
H=kZ+rX_P.
$$

在 $E=\mathbb C\oplus\mathbb C^2$ 上取

$$
\begin{aligned}
A&=1\oplus A_2,\qquad A_2=\cos\alpha\,I_2+\mathrm i\sin\alpha\,Z,\\
B&=1\oplus B_2,\qquad B_2=\cos\beta\,I_2+\mathrm i\sin\beta\,H,\\
A&=\begin{pmatrix}
1&0&0\\0&e^{\mathrm i\alpha}&0\\0&0&e^{-\mathrm i\alpha}
\end{pmatrix},\\
B&=\begin{pmatrix}
1&0&0\\
0&\cos\beta+\mathrm i k\sin\beta&\mathrm i r\sin\beta\\
0&\mathrm i r\sin\beta&\cos\beta-\mathrm i k\sin\beta
\end{pmatrix},\\
\sigma&=\operatorname{diag}\left(p,\frac{1-p}{2},\frac{1-p}{2}\right).
\end{aligned}
$$

令 $P_0=\lvert0\rangle\langle0\rvert$、$P_1=\lvert1\rangle\langle1\rvert$ 为系统投影，并定义唯一使用的联合酉矩阵

$$
W=P_0\otimes A+P_1\otimes B
=\begin{pmatrix}A&0_3\\0_3&B\end{pmatrix}
\quad\text{on }\mathbb C^2\otimes\mathbb C^3.
$$

这里 $W$ 是 $6\times6$ 矩阵。$Z^*=Z$、$X_P^*=X_P$、$Z^2=X_P^2=I_2$、$ZX_P+X_PZ=0$ 给出 $H^*=H$、$H^2=(k^2+r^2)I_2=I_2$。任意自伴对合 $K$ 都满足 $(\cos t\,I+\mathrm i\sin t\,K)(\cos t\,I-\mathrm i\sin t\,K)=I$，故 $A,B,W$ 均酉。$\sigma$ 的三个对角元严格为正且总和为 $1$，所以它是满秩密度矩阵，并与 $A,B$ 交换。满秩是本见证的选择，不是对所有可能实现的假设；受控形式也是这里的构造，不用于限制前述必要界中的任意 $W$。

**共同幂怎样产生两个余弦。** 对自伴对合的乘法用角度加法公式归纳，得

$$
\begin{aligned}
A_2^n&=\cos(n\alpha)I_2+\mathrm i\sin(n\alpha)Z,\\
B_2^{-n}&=\cos(n\beta)I_2-\mathrm i\sin(n\beta)H
\qquad(n\ge0).
\end{aligned}
$$

利用 $\Tr Z=\Tr H=0$、$\Tr(ZH)=2k$，实际相干乘子为

$$
\begin{aligned}
f_n&=\Tr(A^n\sigma B^{-n})=p+(1-p)g_n,\\
g_n&=\tfrac12\Tr(A_2^nB_2^{-n})\\
&=\cos(n\alpha)\cos(n\beta)+k\sin(n\alpha)\sin(n\beta)\\
&=w\cos(n\theta_+)+(1-w)\cos(n\theta_-),\\
w&=\frac{1+k}{2}=\frac12+\frac{\lambda}{D}\in(0,1).
\end{aligned}
$$

这一步保留了 $A^nB^{-n}$ 的次序，不把它偷换成 $(AB^{-1})^n$，也不要求 $A,B$ 交换。令 $T_n$ 为第一类 Chebyshev 多项式，即 $T_n(\cos\theta)=\cos(n\theta)$。于是 $g_n=wT_n(x_+)+(1-w)T_n(x_-)$。

**前四步的精确矩。** 记 $M_j=wx_+^j+(1-w)x_-^j$。节点的二次方程立即给出

$$
\begin{aligned}
M_0&=1,\qquad M_1=\frac{3\lambda-1}{4},\\
M_{j+2}&=\frac{\lambda-1}{2}M_{j+1}
+\frac{\lambda+1}{4}M_j\qquad(j\ge0).
\end{aligned}
$$

将递推代入 $T_0=1$、$T_1=x$、$T_2=2x^2-1$、$T_3=4x^3-3x$、$T_4=8x^4-8x^2+1$，逐项得到

$$
\begin{aligned}
g_0&=1,\\
g_1&=\frac{3\lambda-1}{4},\\
g_2&=\frac{3\lambda^2-2\lambda-1}{4},\\
g_3&=\frac{3\lambda^3-2\lambda^2-2\lambda-1}{4},\\
g_4&=\frac{3\lambda^4-2\lambda^3-2\lambda^2-2\lambda-1}{4}.
\end{aligned}
$$

其中对 $1\le n\le4$，统一写法为 $4g_n=3\lambda^n-2\sum_{j=1}^{n-1}\lambda^j-1$；空和为零。用 $(1-\lambda)\sum_{j=1}^{n-1}\lambda^j=\lambda-\lambda^n$，无需除以 $\lambda$，便得到

$$
\begin{aligned}
f_0&=p+(1-p)=1,\\
f_n&=\frac{1+\lambda+4(1-\lambda)g_n}{5-3\lambda}
=\lambda^n\qquad(1\le n\le4).
\end{aligned}
$$

例如 $\lambda=0$ 时，$p=1/5$、$k=0$、$r=1$、$x_\pm=(-1\pm\sqrt5)/4$，上述式子直接给出 $(f_0,f_1,f_2,f_3,f_4)=(1,0,0,0,0)$。负的 $\lambda$ 同样使用这些矩阵与恒等式，不另分支修改动力学。

**从标量回到整个信道。** 设 $E_{ij}=\lvert i\rangle\langle j\rvert$。由系统投影的正交性，$W^n=P_0\otimes A^n+P_1\otimes B^n$。两个对角矩阵单位的环境迹均为 $1$，两个非对角矩阵单位分别得到 $f_n$ 与 $\overline{f_n}$。因此对每个 $X\in M_2(\mathbb C)$，

$$
\begin{aligned}
\Psi_n(X)&:=\Tr_E\bigl(W^n(X\otimes\sigma)W^{-n}\bigr)\\
&=\begin{pmatrix}x_{00}&f_nx_{01}\\\overline{f_n}x_{10}&x_{11}\end{pmatrix}\\
&=\mathcal D_\lambda^n(X)=\mathcal D_{\lambda^n}(X)
\qquad(0\le n\le4).
\end{aligned}
$$

任取正整数 $s$ 与有限维未触碰参考 $R=\mathbb C^s$，将任意系统—参考矩阵写成 $Y=\sum_{a,b}X_{ab}\otimes F_{ab}$，其中 $F_{ab}$ 是参考矩阵单位。在 $Y\otimes\sigma$ 所用的 $S\otimes R\otimes E$ 次序上，显式定义标准酉置换与实际演化：

$$
\begin{aligned}
J&:S\otimes R\otimes E\longrightarrow S\otimes E\otimes R,\\
J(u\otimes v\otimes z)&=u\otimes z\otimes v,\\
\widehat{W}&=J^{-1}(W\otimes I_R)J,\\
\widehat{W}^{\,n}&=J^{-1}(W^n\otimes I_R)J.
\end{aligned}
$$

置换只固定张量记号；$\widehat{W}$ 在参考上取恒等，并始终使用同一个 $W$。对每个 $X_{ab}$ 使用上一式，得到

$$
\begin{aligned}
&\Tr_E\bigl[\widehat{W}^{\,n}(Y\otimes\sigma)
\widehat{W}^{-n}\bigr]\\
&\qquad=(\mathcal D_\lambda^n\otimes\operatorname{id}_R)(Y)
\qquad(0\le n\le4).
\end{aligned}
$$

这包括所有可能纠缠的系统—参考密度矩阵；初始环境必须与系统—参考独立。环境只制备一次，同一个 $W,E,\sigma$ 覆盖所有时刻，中间没有干预、重置、环境更换或外部时钟控制，也不假设后续联合态重新因子化。

**已知标量方法与实现的边界。** 节点 $1,x_+,x_-$ 及权重 $p,(1-p)w,(1-p)(1-w)$ 与 Poisson–Chebyshev 矩的三节点 Gauss–Radau 端点求积相联系：这三个节点匹配所有次数不超过四的多项式矩。这是已知的标量矩方法；这里的证据是上面的直接公式与 $1+2$ 块实现，而不是引用一条未经核对的求积定理。任意标量求积节点和权重未必都能由固定维数的共同酉幂实现。有关已知方法可参看 [Radau 求积的说明](https://mathworld.wolfram.com/RadauQuadrature.html)；本构造不承担全球数学新颖性声明。

结合 [@rem-arbitrary-density-prefix] 中对一般 $\lambda$ 仍未形式化的任意密度必要界，$N=4$ 时 $5\le d^2$ 排除 $d\le2$，本构造达到 $d=3$。因此，在这里精确定义的自主单比特去相位模型中，对每个 $-1<\lambda<1$，允许选择任意初始环境密度的四步最小环境维数在普通书面推导层面为 $3$。$\lambda=0$ 时，这个最小维数已由 [@thm-complete-dephasing-prefix] 给出，那里用的是另一组矩阵；对其余 $\lambda$，它不是 Lean 最小性结论。本构造的完整信道恒等式及参考恒等式尚未形式化，依据是上面的书面推导。

继续同一递推到 $T_5=16x^5-20x^3+5x$，得到

$$
\begin{aligned}
g_5&=\frac{3\lambda^5-2\lambda^4-2\lambda^3-5\lambda^2+4}{4},\\
f_5-\lambda^5&=1-\lambda^2>0.
\end{aligned}
$$

所以这组矩阵不能继续实现第五步；换一组三能级矩阵与另一个初态，[@rem-general-density-saturated-window] 对每个 $0<|\lambda|<1$ 把窗口一直续到第八步。更长的窗口上，同一注记对充分小的 $|\lambda|$ 给出直到 $224$ 步的精确最小环境维数；$|\lambda|$ 不小时四能级以上环境的精确最小维数、一般相容迹矩的实现以及完整近似资源—误差权衡仍未解决；下一个注记保存的是小泄漏下的加权历史接口。本构造不延伸到源理论卷的平衡十维信道，不给出保留环境的完整联合历史或插入干预的过程张量恒等式，也不提供实验支持或模型普适性结论。

**有限酉膨胀仍缺哪一步。** 文献结果，未在本书形式化。Farenick 的[有限幂酉膨胀定理，Corollary 3.2](https://doi.org/10.1007/s44146-024-00170-6)给出同一个酉算子来实现任意收缩算子的有限幂窗。给定 $H$ 上的收缩算子 $T$ 和正整数 $d$，存在包含 $H$ 的空间 $K$ 及其上的酉算子 $U$，使得对每个 $1\le k\le d$，都有 $T^k=P_HU^k|_H$，其中 $P_H$ 是到 $H$ 的正交投影。若 $H$ 有限维，$K$ 也可取有限维。该定理允许选择膨胀空间，没有把它固定为这里的三维环境，也没有提供同一对分支酉矩阵与同一个半正定初态。所以有限幂可膨胀性本身不回答第五步问题：需要一个同时满足这些条件的共同实现，[@rem-general-density-saturated-window] 对每个 $0<|\lambda|<1$ 直接构造了它，没有用到膨胀定理。

:::

::: {.remark #rem-weighted-history-stability title="小泄漏下的固定酉加权历史界（书面推导）"}

**普通书面推导，未在本书形式化。** 把联合演化看成在两条系统分支之间转动：压回原分支的部分会缩短，漏出的部分仍留在实际联合历史中，之后可能返回。极分解把这次压缩拆成“正的缩短”与“酉的转动”；即使压缩有零方向，也能在原环境空间内补齐那次转动。下面用同一固定转动逐步跟随真实历史，误差按步数相加。以下论证是完整的书面推导，不是形式化结论。

**对象、范数与完整量词。** 任取整数 $d,N\ge1$、作用于 $\mathbb C^2\otimes\mathbb C^d$ 的酉矩阵 $W\in M_{2d}(\mathbb C)$，以及任意半正定单位迹矩阵 $\sigma\in M_d(\mathbb C)$。星号表示共轭转置。对任意矩形复矩阵 $M$，希尔伯特—施密特范数与算子范数分别约定为

$$
\begin{aligned}
\|M\|_{\mathrm{HS}}^2&=\Tr(M^*M)=\sum_{i,j}|M_{ij}|^2,\\
\|M\|_{\mathrm{op}}&=\sup_{\|v\|_2\le1}\|Mv\|_2.
\end{aligned}
$$

后者衡量对向量的最大放大倍数；下文说一个分块是收缩时，指算子范数至多为一，不是该分块的希尔伯特—施密特范数至多为一。令 $e_0,e_1$ 为系统标准基，定义

$$
\begin{aligned}
S&=\sqrt{\sigma}\in M_d(\mathbb C),\qquad S^*=S,\quad S^2=\sigma,\\
J_b&:\mathbb C^d\longrightarrow\mathbb C^2\otimes\mathbb C^d,
\qquad J_bv=e_b\otimes v,\\
P_b&=J_bJ_b^*,\qquad Q_b=I_{2d}-P_b
\qquad(b\in\{0,1\}),\\
L_N&=\max_{\substack{b\in\{0,1\}\\0\le k\le N}}
\|Q_bW^kJ_bS\|_{\mathrm{HS}}^2,\qquad
\epsilon=\sqrt{L_N}.
\end{aligned}
$$

这里的 $k$ 为整数；$P_b,Q_b\in M_{2d}(\mathbb C)$ 是正交投影，$J_b^*J_b=I_d$，且 $\|S\|_{\mathrm{HS}}^2=\Tr\sigma=1$。$L_N$ 使用同一个 $W,\sigma$ 在两个分支上从第零步到第 $N$ 步的**实际加权历史**，不是单步泄漏、各时刻另选实现，或某个无权算子范数。对每组上述数据，存在原 $\mathbb C^d$ 上的酉矩阵 $A_0,A_1$，选定后对所有整数 $0\le n\le N$ 同时满足

$$
\max_{\substack{b\in\{0,1\}\\0\le n\le N}}
\|W^nJ_bS-J_bA_b^nS\|_{\mathrm{HS}}
\le4N\sqrt{L_N}.
$$

常数 $4$ 与 $d,N,W,\sigma$ 无关；这里不声称它最优。以下给出完整推导。

**压缩与一次极补全。** 固定任一分支 $b\in\{0,1\}$，简写 $J=J_b,P=P_b,Q=Q_b$，并在原有空间上定义

$$
\begin{aligned}
K&=J^*WJ\in M_d(\mathbb C),&
R&=QWJ\in M_{2d\times d}(\mathbb C),\\
B&=J^*WQ\in M_{d\times2d}(\mathbb C),&
E&=QWQ\in M_{2d}(\mathbb C).
\end{aligned}
$$

$J$ 为等距嵌入，$Q$ 为正交投影，$W$ 酉，所以 $K,R,B,E$ 的算子范数均不超过一。尤其 $B,E$ 左乘任意列数相容的矩阵时，希尔伯特—施密特范数不会增大：这是逐列应用向量收缩后求平方和。直接分块计算给出

$$
\begin{aligned}
K^*K+R^*R
&=J^*W^*(P+Q)WJ\\
&=J^*W^*WJ=I_d.
\end{aligned}
$$

有限维方阵的极分解可在奇异情形下补全为

$$
K=AH,\qquad A^*A=AA^*=I_d,\qquad
H=(K^*K)^{1/2},\qquad 0\le H\le I_d.
$$

这里 $A,H\in M_d(\mathbb C)$；$H$ 的每个特征值 $h$ 非负，且 $h^2\le1$，所以 $h\in[0,1]$。$A$ 仅从固定的 $K$ 选取一次。静态极分解的文献依据是 Higham，*Computing the Polar Decomposition—with Applications*，DOI [10.1137/0907079](https://doi.org/10.1137/0907079)，[全文](https://eprints.maths.manchester.ac.uk/694/1/high86p.pdf)，Theorem 1.1 与 Lemma 2.1；它们供应方阵酉补全及正平方根的识别，不供应下面的加权历史界。

**任意矩形权重上的极误差。** 在 $H$ 的酉特征基中，$2H(I_d-H)$ 的特征值为 $2h(1-h)\ge0$，故

$$
D:=(I_d-H^2)-(I_d-H)^2=2H(I_d-H)\ge0.
$$

对每个自然数 $r$ 和每个矩形矩阵 $X\in M_{d\times r}(\mathbb C)$，合同变换给出 $X^*DX\ge0$，其迹非负（等于各列 $x_j$ 的非负二次型 $\sum_j x_j^*Dx_j$）。因此，不要求 $X$ 与 $H$ 交换，便有

$$
\begin{aligned}
\|(K-A)X\|_{\mathrm{HS}}^2
&=\Tr\bigl(X^*(I_d-H)^2X\bigr)\\
&\le\Tr\bigl(X^*(I_d-H^2)X\bigr)\\
&=\Tr(X^*R^*RX)=\|RX\|_{\mathrm{HS}}^2.
\end{aligned}
$$

第一式用了 $K-A=A(H-I_d)$ 与 $A^*A=I_d$，末式用了 $I_d-H^2=R^*R$。这里取迹的半正定矩阵均给出实数。特别地，对 $T_k=J^*W^kJ\in M_d(\mathbb C)$ 代入实际权重 $X=T_kS$，由 $S^2=\sigma$ 与迹循环性，

$$
\begin{aligned}
\|(K-A)T_kS\|_{\mathrm{HS}}^2
&=\Tr\bigl(\sigma T_k^*(I_d-H)^2T_k\bigr)\\
&\le\Tr\bigl(\sigma T_k^*(I_d-H^2)T_k\bigr)\\
&=\|RT_kS\|_{\mathrm{HS}}^2.
\end{aligned}
$$

这是先作半正定合同变换再取迹的比较；只循环移动迹内因子，没有交换 $\sigma,T_k,H$，也没有除以 $\sigma$ 的特征值。

**实际轨迹的递推。** 对所有整数 $0\le k\le N$ 定义

$$
\begin{aligned}
x_k&=J^*W^kJS=T_kS\in M_d(\mathbb C),\\
y_k&=QW^kJS\in M_{2d\times d}(\mathbb C),\\
W^kJS&=Jx_k+y_k,\qquad Qy_k=y_k,\\
x_0&=S,\qquad y_0=0,\qquad
\|y_k\|_{\mathrm{HS}}\le\epsilon.
\end{aligned}
$$

对该分解施加同一个 $W$，再分别投影，对所有整数 $0\le k<N$ 得到

$$
\begin{aligned}
x_{k+1}&=Kx_k+By_k,\\
y_{k+1}&=Rx_k+Ey_k,\\
\|Rx_k\|_{\mathrm{HS}}
&=\|y_{k+1}-Ey_k\|_{\mathrm{HS}}\\
&\le\|y_{k+1}\|_{\mathrm{HS}}+\|y_k\|_{\mathrm{HS}}
\le2\epsilon.
\end{aligned}
$$

令 $r_k=x_{k+1}-Ax_k\in M_d(\mathbb C)$。把前面的矩形比较用于实际的 $X=x_k$，再利用 $B$ 的收缩性，便有

$$
\begin{aligned}
r_k&=(K-A)x_k+By_k,\\
\|r_k\|_{\mathrm{HS}}
&\le\|(K-A)x_k\|_{\mathrm{HS}}+\|By_k\|_{\mathrm{HS}}\\
&\le\|Rx_k\|_{\mathrm{HS}}+\|y_k\|_{\mathrm{HS}}
\le3\epsilon.
\end{aligned}
$$

**固定酉矩阵的加法望远镜。** 固定整数 $1\le n\le N$，令 $f(k)=A^{n-k}x_k$（$0\le k\le n$）。对 $k<n$，

$$
\begin{aligned}
f(k+1)-f(k)&=A^{n-1-k}(x_{k+1}-Ax_k)
=A^{n-1-k}r_k,\\
x_n-A^nS&=f(n)-f(0)
=\sum_{k=0}^{n-1}A^{n-1-k}r_k,\\
\|x_n-A^nS\|_{\mathrm{HS}}
&\le\sum_{k=0}^{n-1}\|r_k\|_{\mathrm{HS}}
\le3n\epsilon.
\end{aligned}
$$

这里只把矩阵的连续差在加法群中相加，并用酉左乘保持希尔伯特—施密特范数。最后由 $J$ 的等距性与三角不等式，

$$
\begin{aligned}
\|W^nJS-JA^nS\|_{\mathrm{HS}}
&=\|J(x_n-A^nS)+y_n\|_{\mathrm{HS}}\\
&\le3n\epsilon+\epsilon=(3n+1)\epsilon\\
&\le4N\epsilon\qquad(1\le n\le N).
\end{aligned}
$$

最后一步用了 $3n+1\le3N+1\le4N$；$n=0$ 时误差直接为零。对两个分支独立选取各自的极补全 $A_0,A_1$，并共用 $\epsilon=\sqrt{L_N}$，即得到所述最大值界。

**适用范围与尚存边界。** $L_N=0$ 时全部误差精确为零；论证没有除以 $\epsilon$。秩亏的 $\sigma$ 以及正特征值任意接近零的 $\sigma$ 都包含在内：只使用 $S=\sqrt\sigma$，不使用逆、满秩或谱隙。环境始终为原 $\mathbb C^d$，没有纯化、增维、重置、干预或随时间变化的 $A_b$，也不假设后续联合态因子化。压缩 $K$ 无需正规；不把 $T_k$ 认作 $K^k$，漏出后返回的部分由实际 $y_k$ 保留。

已有来源中的静态极补全与半正定迹正性是可复用供应，不在这里重新计作新数学。完整结果的 Lean 形式化证明尚未经验证；上述普通推导不构成 Lean 验证。这个历史接口也没有给出相对于目标去相位信道的 diamond 范数或任意有限未触碰参考的一致定量比较，没有给出实际可实现共同幂频率历史的定量下界与上构造。一般窗口的完整资源—误差权衡仍开放；这里不选择或证明后继事件，不作全球新颖性或物理普适性声明。

:::

::: {.remark #rem-maxmixed-saturation-obstruction title="最大混合初态下的饱和矩容量障碍（普通推导）"}

**普通书面推导，未在本书形式化。** 前面的维数必要界允许样本数恰好达到矩阵空间的维数，却不保证这个边界可达。直观的障碍是容量：接近一的一阶矩要求几乎全部概率挤进单位圆上一段很短的弧；饱和的矩条件却使这段弧至多容纳两个节点，而最大混合初态又限制每个节点能承载的概率。下面完整展开这个有限维论证。

**对象与要排除的饱和条件。** 固定整数 $d\ge2$、实数 $0<r<1$，令 $m=d^2$。任取两套作用于同一个 $\mathbb C^d$ 的酉矩阵 $A,B\in U(d)$，不要求它们交换。定义共同幂的归一化迹序列，并暂设它匹配到饱和窗口：

$$
f_n=\frac1d\operatorname{Tr}(A^nB^{-n})=r^n
\qquad(0\le n\le m-1).
$$

这里及下文的步数均为整数。目标是给出该条件的必要不等式，并据此排除一个明确参数；不是判定全部窗口的最优维数。

**谱权重与支集不能先行混淆。** 分别作酉谱分解，允许重复特征值：

$$
\begin{aligned}
A&=V\operatorname{diag}(a_0,\ldots,a_{d-1})V^*,\\
B&=W\operatorname{diag}(b_0,\ldots,b_{d-1})W^*,\qquad U=V^*W,\\
z_{ij}&=a_i\overline{b_j},\qquad |z_{ij}|=1,\\
w_{ij}&=\frac{|U_{ij}|^2}{d},\qquad
0\le w_{ij}\le\frac1d,\qquad
\sum_{i,j=0}^{d-1}w_{ij}=1,\\
\mu&=\sum_{i,j=0}^{d-1}w_{ij}\delta_{z_{ij}},\qquad
f_n=\int z^n\,\mathrm d\mu(z).
\end{aligned}
$$

星号表示共轭转置，$\delta_z$ 是节点 $z$ 上的单位点质量。迹的展开给出最后一式；酉矩阵每行的模平方和为一，给出权重总和与单项上界。因此 $\mu$ 是至多有 $m$ 个支集点的正概率测度。但此时若若干比值重合，合并后的单点质量可能超过 $1/d$；必须先证明这些比值确实互异，才能使用节点容量。由于权重实且非负，负次矩由共轭确定：

$$
\int z^q\,\mathrm d\mu(z)=r^{|q|}
\qquad(-(m-1)\le q\le m-1).
$$

**饱和迫使全部节点出现且互异。** 在多项式上使用测度诱导的半正定配对 $\langle p,q\rangle_\mu=\int\overline{p(z)}q(z)\,\mathrm d\mu(z)$。单项式的 Gram 矩阵为

$$
T_{jk}=\langle z^j,z^k\rangle_\mu=r^{|j-k|}
\qquad(0\le j,k\le m-1).
$$

把基改成常数 $1$ 与 $g_k(z)=z^k-rz^{k-1}$（$1\le k\le m-1$）。这是首项系数均为一的三角换基。直接用已知矩计算，

$$
\begin{aligned}
\langle1,g_k\rangle_\mu&=r^k-r\,r^{k-1}=0,\\
\langle g_j,g_k\rangle_\mu
&=r^{k-j}-r\,r^{k-j-1}-r\,r^{k-j+1}
+r^2r^{k-j}=0\quad(1\le j<k\le m-1),\\
\|1\|_\mu^2&=1,\qquad
\|g_k\|_\mu^2=1-2r^2+r^2=1-r^2>0.
\end{aligned}
$$

所以 $T$ 正定且秩为 $m$。若合并并删去零质量后只有 $K$ 个支集点，Gram 矩阵经这些点上的取值映射分解，秩至多为 $K$。故 $m\le K\le m$。原来总共只有 $m$ 个索引对，因而每个 $w_{ij}>0$，所有 $z_{ij}$ 两两不同。此后每个节点的实际质量就是原来的 $w_{ij}\le1/d$。重复特征值或零重叠权重并非隐藏的例外：它们会减少支集，已被满秩条件排除。

**节点多项式只需已有阶数的矩。** 将这 $m$ 个节点记为 $\zeta_1,\ldots,\zeta_m$，定义首一消去多项式及线性泛函：

$$
\begin{aligned}
P(z)&=\prod_{\ell=1}^{m}(z-\zeta_\ell),\\
L_k(F)&=\int z^{-k}F(z)\,\mathrm d\mu(z)
\qquad(1\le k\le m-1,\ \deg F\le m).
\end{aligned}
$$

因为 $P$ 在支集上为零，所有 $L_k(P)=0$。这些泛函在 $\operatorname{span}(z,\ldots,z^{m-1})$ 上的矩阵，是 $T$ 对应的正定主子矩阵，故联合秩为 $m-1$。次数至多 $m$ 的多项式空间维数为 $m+1$，所以公共核恰为二维。以下两个线性无关多项式都在核中：

$$
\begin{aligned}
Q(z)&=z^m-rz^{m-1},\qquad R(z)=1-rz,\\
L_k(Q)&=r^{m-k}-r\,r^{m-1-k}=0,\\
L_k(R)&=r^k-r\,r^{k-1}=0
\qquad(1\le k\le m-1).
\end{aligned}
$$

它们因次数不同而线性无关。比较首项系数，得到 $P=Q+cR$；由于全部根的模为一，常数项满足 $|c|=|P(0)|=\prod_{\ell=1}^m|\zeta_\ell|=1$。于是每个节点都满足

$$
z^{m-1}\frac{z-r}{1-rz}=\tau,\qquad
\tau=-c,\qquad |\tau|=1.
$$

分母不会为零，因为 $|rz|=r<1$。尤其，虽然 $Q$ 的次数为 $m$，在 $L_k(Q)$ 中最高的矩阶数只有 $m-1$；这里没有偷用第 $m$ 阶或更高矩。

**短闭弧至多容纳两个节点。** 取

$$
\theta=\frac{\pi}{2(m-1)},\qquad
\mathcal A_\theta=\{e^{\mathrm it}: -\theta\le t\le\theta\}.
$$

在这段弧上可选择如下连续辐角；半角公式直接验证其指数等于对应的分式：

$$
\begin{aligned}
\beta(t)&=2\arctan\left(\frac{1+r}{1-r}\tan\frac t2\right),\\
e^{\mathrm i\beta(t)}&=\frac{e^{\mathrm it}-r}{1-re^{\mathrm it}},\\
\beta'(t)&=\frac{1-r^2}{1-2r\cos t+r^2}>0
\qquad(-\theta\le t\le\theta).
\end{aligned}
$$

由于 $d\ge2$，整段弧严格位于 $-\pi<t<\pi$，所用正切连续。实反正切的取值严格介于 $-\pi/2$ 与 $\pi/2$，故 $\beta(\theta)-\beta(-\theta)<2\pi$。令 $h(t)=(m-1)t+\beta(t)$，则

$$
\begin{aligned}
h'(t)&=m-1+\beta'(t)>0,\\
h(\theta)-h(-\theta)
&=2(m-1)\theta+\beta(\theta)-\beta(-\theta)<3\pi.
\end{aligned}
$$

固定任意一个 $\tau$ 的辐角 $\alpha$，节点方程就是 $h(t)=\alpha+2\pi k$，其中 $k\in\mathbb Z$。严格递增性使不同节点对应不同整数。若有三个节点，最左与最右的相位至少相差 $4\pi$，与刚才的变化量上界矛盾。这也包含弧的两个端点。因此

$$
\mu(\mathcal A_\theta)\le\frac2d,\qquad
\mu(\mathbb T\setminus\mathcal A_\theta)\ge1-\frac2d,
\qquad \mathbb T=\{z\in\mathbb C:|z|=1\}.
$$

**容量必要不等式与精确反例。** 在弧外，$1-\operatorname{Re}z\ge1-\cos\theta$；在整圆上这个被积函数非负。一阶矩给出

$$
\begin{aligned}
1-r&=\int(1-\operatorname{Re}z)\,\mathrm d\mu(z)\\
&\ge\left(1-\frac2d\right)(1-\cos\theta)\\
&=\left(1-\frac2d\right)
\left(1-\cos\frac{\pi}{2(d^2-1)}\right).
\end{aligned}
$$

这对每个 $d\ge3$ 都是最大混合饱和实现的非平凡必要条件。取 $d=3$、$r=999/1000$，此时 $m=9$、$\theta=\pi/16$。正弦在 $[0,\pi/2]$ 上的凹性意味着它不低于连接两个端点的弦，即 $\sin x\ge2x/\pi$。所以

$$
\begin{aligned}
\sin\frac{\pi}{32}&\ge\frac1{16},\\
1-\cos\frac{\pi}{16}
&=2\sin^2\frac{\pi}{32}\ge\frac1{128},\\
1-r&\ge\frac13\cdot\frac1{128}=\frac1{384},\\
1-r&=\frac1{1000}<\frac1{384}.
\end{aligned}
$$

矛盾。也可以把同一计算直接读成装不下的质量：

$$
\begin{aligned}
\mu(\mathcal A_{\pi/16})
&\ge1-\frac{1-r}{1-\cos(\pi/16)}
\ge1-\frac{128}{1000}=\frac{109}{125},\\
\frac{109}{125}-\frac23&=\frac{77}{375}>0.
\end{aligned}
$$

因此不存在一对 $A,B\in U(3)$ 同时满足 $f_n=r^n$（$0\le n\le8$）。这是对所有酉矩阵对的排除，包含非交换情形；不是某种设参形式或数值优化失败。它甚至未使用谱比值网格及酉矩阵模平方权重所带来的全部相容性限制。

**零参数、负参数与二级环境。** 将 $A$ 换成 $-A$ 会使 $f_n$ 变成 $(-1)^nf_n$，因而同维参数 $r=-999/1000$ 也不可能。零参数则有完全不同的边界：对每个正整数 $d$ 都能实现饱和窗口。令

$$
\begin{aligned}
m&=d^2,\qquad \omega=e^{2\pi\mathrm i/m},\\
a_i&=\omega^i,\qquad b_j=\omega^{-dj},\\
F_{ij}&=\frac1{\sqrt d}e^{2\pi\mathrm i\,ij/d}
\qquad(0\le i,j<d),\\
A&=\operatorname{diag}(a_0,\ldots,a_{d-1}),\qquad
B=F\operatorname{diag}(b_0,\ldots,b_{d-1})F^*.
\end{aligned}
$$

有限等比求和给出 Fourier 矩阵 $F$ 的列正交，故它酉。相对本征基的模平方都为 $1/d$，于是每个权重为 $1/d^2=1/m$。比值 $a_i\overline{b_j}=\omega^{i+dj}$ 恰遍历全部 $m$ 次单位根；对 $d=1$ 也成立，只是窗口没有正步数。因此

$$
f_0=1,\qquad
f_n=\frac1m\sum_{q=0}^{m-1}\omega^{qn}=0
\qquad(1\le n\le m-1).
$$

零参数的第零幂约定为一。对 $d=2$，容量不等式右端因 $1-2/d=0$ 而退为平凡界，与已有的最大混合二级环境三步构造相容；这里不重复其证明。

**从迹矩到实际信道，以及反向归约。** 为避免与上面的本征基矩阵混淆，把联合酉记为 $\mathcal W$。设系统为 $\mathbb C^2$，环境初态固定为 $\sigma=I_d/d$ 且初始独立于输入。对受控联合酉及系统矩阵单位定义

$$
\begin{aligned}
E_{ab}&=|a\rangle\langle b|\quad(a,b\in\{0,1\}),\\
\mathcal W&=E_{00}\otimes A+E_{11}\otimes B,\\
\Psi_n(X)&=\operatorname{Tr}_E\bigl(\mathcal W^n(X\otimes I_d/d)\mathcal W^{*n}\bigr),\\
\Psi_n(E_{00})&=E_{00},\qquad \Psi_n(E_{11})=E_{11},\\
\Psi_n(E_{01})&=f_nE_{01},\qquad
\Psi_n(E_{10})=\overline{f_n}E_{10}.
\end{aligned}
$$

两个对角系数均为单位迹一；非对角式直接来自环境偏迹。矩阵单位构成所有系统矩阵的线性基，所以这些式子确定整个映射。对任意有限未触碰参考 $R$，将任意系统—参考矩阵写成 $Y=\sum_{a,b=0}^1E_{ab}\otimes Y_{ab}$；每个参考块 $Y_{ab}$ 保持原样，系统块逐项乘以上述系数。这包含系统与参考初始纠缠的情形，但环境仍须与整个输入独立。采用标准张量换序后，实际共同演化在系统—环境上作用，在参考上为恒等。

反过来，这个最大混合排除不只是预设受控形式的限制。把任意联合酉写成系统的二乘二环境分块 $\mathcal W=(C_{ab})_{a,b=0}^1$。若一步映射精确保持两个基态投影，错误布居为

$$
\begin{aligned}
0&=\langle1,\Psi_1(E_{00})1\rangle
=\frac1d\operatorname{Tr}(C_{10}C_{10}^*)
=\frac1d\|C_{10}\|_{\mathrm{HS}}^2,\\
0&=\langle0,\Psi_1(E_{11})0\rangle
=\frac1d\operatorname{Tr}(C_{01}C_{01}^*)
=\frac1d\|C_{01}\|_{\mathrm{HS}}^2.
\end{aligned}
$$

希尔伯特—施密特范数平方是各矩阵元模平方之和，因此 $C_{10}=C_{01}=0$。再由联合酉性得 $C_{00},C_{11}$ 都酉，故它们就是某一对 $A,B$。最大混合态的满秩性使零泄漏约束作用于整个环境空间。因此，若同一个三维最大混合环境的实际信道要在 $0\le n\le8$ 对所有输入实现参数 $r=999/1000$ 的去相位幂，上面的反例已在 $E_{01}$ 上排除了它；增加未触碰参考不会恢复可行性。

**适用边界。** 全过程只用同一个联合酉和一次初始制备，没有环境重置、替换、增维、时变控制或中间干预，也没有假设后续系统—环境态重新因子化。一般初始密度 $\sigma$ 的谱展开系数为 $\operatorname{Tr}(P_i\sigma Q_j)$，其中 $P_i,Q_j$ 分别为两套酉的谱投影；这些系数可能为复数，不具有这里的正概率解释或单节点容量。因此本注记没有反驳允许任意初始密度时的维数可达性主张；[@rem-general-density-saturated-window] 表明，这时三能级环境的饱和窗口对每个 $0<|\lambda|<1$ 确实可达。所给不等式只是必要条件，未证明充分性或最优性；它不完成一般窗口的可行性分类，不提供近似误差下界，也不确定完整联合态历史或中间干预的规律。

圆周正交多项式提供相邻的经典框架，可参见 Barry Simon，[arXiv:math/0405111](https://arxiv.org/abs/math/0405111) §1 的递推与 §2.1(c) 的 Bernstein–Szegő 情形；这些段落不作为本注记完整受限实现障碍的来源定理。所需节点、相位与容量证明均已在这里给出，不作全球新颖性或物理普适性声明。完整结论尚无本书可引用的完整 Lean 证明；普通推导不构成内核验证。

:::

::: {.theorem #thm-positive-interior-grid-algebraic-obstruction title="正内部谱网格的代数障碍" lean="D5/S3/Quantum/Analysis/PositiveInteriorGridObstruction.positive_interior_grid_algebraic_obstruction"}
固定 $0<r<1$，取复数 $u,v$ 和实数 $s,t$。以下关系不能同时成立：

$$
\begin{aligned}
u+v&=2,\\
us+vt+st+3-3(s+t)&=0,\\
s&=|u|^2,\qquad t=|v|^2,\qquad |uv|^2=r^2.
\end{aligned}
$$

Lean 声明将前两个复等式分别写成实部与虚部等式，并将模平方写成相应实坐标的平方和。
:::

::: {.proof #pf-positive-interior-grid-algebraic-obstruction}
若 $\operatorname{Im}u\ne0$，由 $v=2-u$ 和第二个等式的虚部得到 $s=t$。模平方相等又给出 $\operatorname{Re}u=1$，于是 $r=|uv|=s>1$。若 $u$ 为实数，$v$ 也为实数。令 $q=uv$，用 $u+v=2$ 将 $s+t$ 写成 $4-2q$，将 $us+vt=u^3+v^3$ 写成 $8-6q$，将 $st$ 写成 $q^2$。第二个等式化为 $q^2=1$，与 $r<1$ 矛盾。

完整证明由 Lean 内核检查。
:::

在上面的最大混合谱网格中，如果饱和把九个不同的比值节点确定为 $P(z)=z^9-rz^8+\eta(1-rz)$ 的根，Newton 恒等式就给出无权网格幂和 $S_k=r^k$（$k=1,2,3$）。设两组三个单位圆因子分别为 $a_i,d_j$，其中 $d_j=b_j^{-1}$，并令 $x=\sum_i a_i$、$y=\sum_j d_j$、$\alpha=\prod_i a_i$、$\beta=\prod_j d_j$。由 $xy=r$ 可定义 $u=x^2/(\alpha\overline{x})$ 和 $v=y^2/(\beta\overline{y})$。两组三根的二次幂和分别为 $x^2-2\alpha\overline x$ 与 $y^2-2\beta\overline y$，三次幂和分别为 $x^3-3\alpha|x|^2+3\alpha$ 与 $y^3-3\beta|y|^2+3\beta$。设 $s=|x|^2$、$t=|y|^2$，因此 $s=|u|^2$、$t=|v|^2$，且 $|uv|=r$。将 $S_2=r^2$ 除以 $x^2y^2$ 得到 $(1-2/u)(1-2/v)=1$，也就是 $u+v=2$。将 $S_3=r^3$ 除以 $x^3y^3$ 并乘以 $uvst$，得到

$$
(us-3s+3)(vt-3t+3)=uvst.
$$

展开并用 $u+v=2$ 消去 $st(u+v)$，得到 $us+vt+st+3-3(s+t)=0$。这正是 [@thm-positive-interior-grid-algebraic-obstruction] 的另一个复等式。

这里的 Lean 引用覆盖从约化方程到矛盾这一步。从同一对三阶酉矩阵的迹矩推出饱和节点、网格与约化方程仍属书面推导。任意初始密度与较短窗口的可行性需要各自的论证。

::: {.remark #rem-general-density-saturated-window title="一般初始密度下的饱和窗口（书面推导与计算机辅助的证明）"}

**书面推导与计算机辅助的证明，未在本书形式化。** [@rem-maxmixed-saturation-obstruction] 与 [@thm-positive-interior-grid-algebraic-obstruction] 表明，初态取最大混合时三能级环境走不到第八步。那里的障碍出在权重上：最大混合初态的谱权重是正的概率，九个节点因此被钉在一条求积公式上，排不成网格。换一个初态，权重可以是复数，节点只需让每一行、每一列的权重和是实数。下面先给出一个判据：只要有一个亏量为零的 $d$ 阶复阿达马矩阵，小参数时饱和窗口就可达。素数阶的傅里叶矩阵与七个合数阶的矩阵满足它；四阶时判据用不上，另作一个实构造。三能级环境上还有由两个旋转构成的实现，它对全部 $0<|\lambda|<1$ 有效。

**记号与结论。** 记 $f_n=\operatorname{Tr}(A^n\sigma B^{-n})$，其中 $A,B\in U(d)$，$\sigma$ 是任意密度矩阵，$-1<\lambda<1$；$\sigma=I_d/d$ 时它就是 [@rem-maxmixed-saturation-obstruction] 的迹矩。说窗口到第 $N$ 步，指 $f_n=\lambda^n$ 对 $0\le n\le N$ 成立。称 $d$ 阶复矩阵 $H$ 为复阿达马矩阵，若每个 $|H_{jk}|=1$ 且 $HH^*=dI_d$。对这样的 $H$，在 $d$ 阶厄米矩阵 $Z$ 上定义实线性映射 $W_H(Z)=\operatorname{Im}\bigl((HZ)\circ\overline H\bigr)$，$\circ$ 是逐元乘积；它的秩不超过 $(d-1)^2$（见第 1 款第二步），秩等于 $(d-1)^2$ 时说 $H$ 的亏量为零。

1. 设存在亏量为零的 $d$ 阶复阿达马矩阵。则存在 $\varepsilon>0$，使得对每个 $|\lambda|<\varepsilon$ 都有正定的 $\sigma$ 与 $A,B\in U(d)$，窗口到第 $d^2-1$ 步（`手工推导`）；[@rem-arbitrary-density-prefix] 的必要界 $N+1\le d^2$ 在这些参数上取到。$d$ 是素数时傅里叶矩阵的亏量为零（`手工推导`）；$d=6,8,9,10,12,14,15$ 时各有一个亏量为零的矩阵，列在“第 1 款：亏量为零的矩阵”一段（计算机辅助的证明：两个不共用代码的程序用精确算术验证所列矩阵是复阿达马矩阵，并证明 $W_H$ 的秩等于 $(d-1)^2$）。
2. 取 $d=3$。对每个满足 $0<|\lambda|<1$ 的 $\lambda$，存在实正交矩阵 $A,B$ 与实对称正定的 $\sigma$，窗口到第八步（计算机辅助的证明：两个不共用代码的程序用向外舍入的区间算术，在整段参数区间上证明“第 2 款”一段所列的方程有解、所列的不等式成立）。
3. 取 $d=4$。存在 $\varepsilon>0$，使得对每个 $|\lambda|<\varepsilon$ 都有实正交矩阵 $A,B$ 与实对称正定的 $\sigma$，窗口到第十五步（`手工推导`）。四阶的复阿达马矩阵亏量都为正，第 1 款在这里用不上；依据见“第 3 款”一段。
4. 因此对每个 $-1<\lambda<1$，五步到八步窗口的最小环境维数都恰为 $3$，其中 $\lambda=0$ 用 [@thm-complete-dephasing-prefix]；[@rem-four-step-qutrit] 的矩阵续不到的第五步，换一组三能级矩阵与另一个初态可以实现。由第 1、3 款，存在 $\varepsilon_0>0$，使得 $|\lambda|<\varepsilon_0$ 时，对每个 $1\le N\le224$，$N$ 步窗口的最小环境维数恰为 $\lceil\sqrt{N+1}\rceil$：下界是必要界，上界取 $d=\lceil\sqrt{N+1}\rceil\le15$ 的饱和窗口的前 $N$ 步。$d\ge4$ 而 $|\lambda|$ 不小时必要界是否取到未定；$d\ge16$ 为合数时本注记没有给出亏量为零的矩阵，小参数的情形也未定。

**谱权重。** 取 $A$ 的本征基为计算基，$A=\operatorname{diag}(a_j)$，$B=V\operatorname{diag}(b_k)V^*$，$V$ 酉。把迹展开，

$$
\begin{aligned}
f_n&=\sum_{j,k}M_{jk}\,\omega_{jk}^{\,n},\qquad
\omega_{jk}=a_j\overline{b_k},\qquad
M_{jk}=(\sigma V)_{jk}\overline{V_{jk}},\\
\sum_kM_{jk}&=\sigma_{jj},\qquad
\sum_jM_{jk}=(V^*\sigma V)_{kk},\qquad
\sum_{j,k}M_{jk}=1 .
\end{aligned}
$$

设 $d^2$ 个节点 $\omega_{jk}$ 两两不同，$L_{jk}$ 是这组节点的拉格朗日基多项式：次数 $d^2-1$，在 $\omega_{jk}$ 取 $1$，在其余节点取 $0$。次数不超过 $d^2-1$ 的多项式等于它自己的插值，故 $\sum_{j,k}L_{jk}(\lambda)\omega_{jk}^{\,n}=\lambda^n$（$0\le n\le d^2-1$）；范德蒙矩阵可逆，所以窗口到第 $d^2-1$ 步当且仅当 $M_{jk}=L_{jk}(\lambda)$。权重由节点唯一确定，剩下的问题是：哪些节点网格给出的 $L_{jk}(\lambda)$ 能写成某个 $(\sigma V)_{jk}\overline{V_{jk}}$。必要条件是各行和、各列和为实数。

**第 1 款，第一步：选节点。** 记 $n_0=d^2$，$\zeta=e^{2\pi\mathrm i/n_0}$。取

$$
a_j=\zeta^{\,j}e^{\mathrm ix_j},\qquad
b_k=\zeta^{-dk}e^{\mathrm iy_k}\qquad(0\le j,k<d),\qquad x_0=y_0=0,
$$

于是 $\omega_{jk}=\zeta^{\,j+dk}e^{\mathrm i(x_j-y_k)}$；$x=y=0$ 时它们恰是全体 $n_0$ 次单位根。记 $m_{jk}=L_{jk}(\lambda)$，把节点统一编号为 $\omega_a$，相位偏移记为 $\varphi_a$，即 $\varphi_{jk}=x_j-y_k$。在 $\lambda=0$ 处 $m_a=\prod_{b\ne a}(1-\omega_a/\omega_b)^{-1}$，在单位根处它等于 $\prod_{l=1}^{n_0-1}(1-\zeta^{\,l})^{-1}=1/n_0$。对相位求导，并用 $(\zeta^{\,l}-1)^{-1}$ 的实部恒为 $-\frac12$，得到在 $x=y=0$、$\lambda=0$ 处

$$
\begin{aligned}
\operatorname{Im}\delta m_a&=\frac1{2n_0}\Bigl(\sum_b\varphi_b-n_0\varphi_a\Bigr),\\
\operatorname{Im}\delta\Bigl(\sum_km_{jk}\Bigr)&=\frac{X-dx_j}{2},\qquad
\operatorname{Im}\delta\Bigl(\sum_jm_{jk}\Bigr)=\frac{dy_k-Y}{2},
\end{aligned}
$$

其中 $X=\sum_jx_j$，$Y=\sum_ky_k$。全部权重之和恒为 $1$，所以 $d$ 个行和的虚部相加为零，列和也是；只需让 $j,k\ge1$ 的 $2d-2$ 个虚部为零，未知量是 $x_1,\dots,x_{d-1},y_1,\dots,y_{d-1}$。上式给出的雅可比矩阵是分块对角的，两块为 $\frac12(J-dI)$ 与 $\frac12(dI-J)$，$J$ 是 $d-1$ 阶全一矩阵；特征值分别是 $-\frac12,-\frac d2$ 与 $\frac12,\frac d2$，都不为零。隐函数定理给出 $0$ 附近光滑的 $x(\lambda),y(\lambda)$，使 $M(\lambda)=(m_{jk})$ 的全部行和、列和为实数，且 $M(0)$ 的每个元都是 $1/n_0$。

**第 1 款，第二步：把权重实现出来。** 记 $K(\sigma,V)=(\sigma V)\circ\overline V$，定义在迹为一的厄米矩阵与酉矩阵上。由上一段的三个和式，它取值于实仿射空间 $\mathcal A$：行和、列和都是实数且总和为一的复矩阵。$2d^2$ 个实坐标受 $2d-1$ 个独立的虚部条件与一个总和条件约束，$\dim_{\mathbb R}\mathcal A=2d^2-2d$。设 $H$ 是亏量为零的复阿达马矩阵，$V_0=H/\sqrt d$ 是酉矩阵，$K(I_d/d,V_0)=M(0)$。$K$ 在 $(I_d/d,V_0)$ 处的微分的像由两部分相加而成。

- 变动 $\sigma$：厄米、迹零的 $\delta\sigma$ 给出 $(\delta\sigma V_0)\circ\overline{V_0}$。$V_0$ 没有零元，这个映射是单射，像的实维数为 $d^2-1$。
- 变动 $V$：沿 $V=V_0e^{\mathrm iZ}$（$Z$ 厄米）得到 $\frac1d\delta|V_{jk}|^2=-\frac2{d^2}W_H(Z)_{jk}$。$W_H(Z)$ 的第 $j$ 行之和是 $\operatorname{Im}(HZH^*)_{jj}=0$，第 $k$ 列之和是 $\operatorname{Im}(H^*HZ)_{kk}=d\operatorname{Im}Z_{kk}=0$，所以 $W_H$ 的像落在行和、列和都为零的实矩阵里，这个空间的维数是 $(d-1)^2$；亏量为零说的是像等于整个空间。

再看 $W_H$ 的核。对实对角矩阵 $D,D'$，$Z=D+H^*D'H$ 满足 $(HZ)_{jk}\overline{H_{jk}}=D_k+dD'_j$，是实数，所以这样的 $Z$ 都在核里；$D+H^*D'H=0$ 当且仅当 $D=c_0I_d$、$D'=-\frac{c_0}dI_d$，它们构成 $2d-1$ 维的空间 $\mathcal G$。厄米矩阵的空间是 $d^2$ 维的，亏量为零时核的维数是 $d^2-(d-1)^2=2d-1$，核就是 $\mathcal G$。

两部分只交于零。设 $(\delta\sigma V_0)\circ\overline{V_0}$ 是行和、列和都为零的实矩阵。令 $Z'=H^*\delta\sigma H$，它是厄米矩阵，$(HZ')\circ\overline H=d^2(\delta\sigma V_0)\circ\overline{V_0}$ 是实矩阵，故 $Z'\in\mathcal G$，$(HZ')_{jk}\overline{H_{jk}}=D_k+dD'_j$。各行和为零，$D'_j$ 与 $j$ 无关；各列和为零，$D_k$ 与 $k$ 无关；于是 $D=c_0I_d$、$D'=-\frac{c_0}dI_d$，$Z'=0$，$\delta\sigma=0$。维数相加，$d^2-1+(d-1)^2=2d^2-2d=\dim_{\mathbb R}\mathcal A$：微分是满射，$M(0)$ 在 $\mathcal A$ 中的一个邻域里的每个矩阵都形如 $K(\sigma,V)$，且 $(\sigma,V)$ 可取在 $(I_d/d,V_0)$ 附近，此时 $\sigma$ 正定。

$|\lambda|$ 充分小时，节点仍两两不同，$M(\lambda)$ 落在这个邻域里。取这样的 $(\sigma,V)$，令 $A=\operatorname{diag}(a_j)$、$B=V\operatorname{diag}(b_k)V^*$，由“谱权重”一段即得 $f_n=\lambda^n$（$0\le n\le d^2-1$）。判据证毕。

**第 1 款：亏量为零的矩阵。** $d$ 是素数时取傅里叶矩阵 $H_{jk}=\xi^{\,jk}$，$\xi=e^{2\pi\mathrm i/d}$。对 $l\ne k$ 与复数 $\kappa$ 取 $Z=-\mathrm i(\kappa E_{lk}-\overline\kappa E_{kl})$，则 $W_H(Z)=u\otimes(e_l-e_k)$，$u_j=\operatorname{Re}(\xi^{\,j(l-k)}\kappa)$。固定 $m=l-k\not\equiv0$：$\kappa$ 取遍复数时 $u$ 取遍 $\cos(2\pi jm/d)$ 与 $\sin(2\pi jm/d)$ 的实线性组合；$d$ 是素数，$e_k-e_{k+m}$（$k$ 取遍 $\mathbb Z_d$）张成全部分量和为零的向量。再对 $m$ 求和，像是全部行和、列和都为零的实矩阵，亏量为零。素数性只用在 $e_k-e_{k+m}$ 的张成这一处。

这里的亏量为零与 W. Tadej、K. Życzkowski，*Defect of a unitary matrix*，Linear Algebra Appl. **429**, 447–481 (2008)，DOI [10.1016/j.laa.2008.02.036](https://doi.org/10.1016/j.laa.2008.02.036) 的定义一致：该文把酉矩阵 $U$ 的亏量定义为 $(d-1)^2$ 减去映射 $U\mapsto(|U_{jk}|^2)$ 在 $U$ 处的微分的像的维数，而 $U=V_0$ 时沿 $V_0e^{\mathrm iZ}$ 的导数是 $-\frac2dW_H(Z)$，所以它等于 $(d-1)^2-\operatorname{rank}W_H$。`文献结果`：同文 Theorem 5.3 证明 $N$ 阶傅里叶矩阵的亏量是 $\sum_{l=1}^{N-1}(\gcd(N,l)-1)$，合数阶时为正，所以合数阶要换别的矩阵。

合数阶上，下面七个矩阵的亏量为零。这是计算机辅助的证明：两个不共用代码的程序各自用精确算术验证每个 $|H_{jk}|=1$ 与 $HH^*=dI_d$，并证明 $\operatorname{rank}W_H=(d-1)^2$；秩的下界由分圆域或 $\mathbb Q(\sqrt2)$ 上的精确消元、或模一个素数的约化给出，上界见第二步。$S_6,S_9,S_{10},L_{12},L_{14A}$ 的元是 $e^{2\pi\mathrm i\,e_{jk}/q}$，下面逐行列出指数，每个数字是一个 $e_{jk}$。

- $S_6$，$q=3$：$000000$、$001122$、$010221$、$012012$、$022101$、$021210$。
- $S_9$，$q=6$：$000000000$、$024024402$、$042042420$、$000222444$、$024240240$、$042204204$、$022400533$、$040424131$、$004442113$。
- $S_{10}$，$q=5$：$0000000000$、$0123440123$、$0241313024$、$0314214203$、$0432143210$、$0322301441$、$0204432311$、$0131024342$、$0013122434$、$0440231132$。
- $L_{12}$，$q=6$：$000000000000$、$000002233344$、$000234400233$、$004321524402$、$022505544222$、$024042402420$、$024240235140$、$024414202053$、$040325142420$、$042044220402$、$042242053104$、$042412420035$。
- $L_{14A}$，$q=4$：$00000000000000$、$00022032213210$、$00111303232022$、$00133321120132$、$00302123001222$、$01232231032010$、$01310223323101$、$02002111233302$、$02031202311133$、$02120022002331$、$02201320210320$、$02323013121013$、$03210101023223$、$03223200201201$。

$A_8$ 的元取自 $\pm1,\pm\theta,\pm\overline\theta,\pm\theta^2$，其中 $|\theta|=1$；$S_{15}$ 的元是 $e^{2\pi\mathrm i\,e_{jk}/30}$，指数矩阵 $(e_{jk})$ 列在 $A_8$ 之后。

$$
A_8=\begin{pmatrix}
1&1&1&1&1&1&1&1\\
1&-\theta^2&-1&\theta^2&\theta&-\theta&-\theta&\theta\\
1&-1&-1&-\theta&\overline\theta&1&-\overline\theta&\theta\\
1&\theta^2&-\theta&\theta&-1&\theta&-\theta&-\theta^2\\
1&\theta&\overline\theta&-1&1&-1&-\overline\theta&-\theta\\
1&-\theta&1&\theta&-1&\overline\theta&-\overline\theta&-1\\
1&-\theta&-\overline\theta&-\theta&-\overline\theta&-\overline\theta&1&-\theta\\
1&\theta&\theta&-\theta^2&-\theta&-1&-\theta&\theta^2
\end{pmatrix},\qquad \theta=\frac{1-2\sqrt2\,\mathrm i}3 .
$$

$$
(e_{jk})=\begin{pmatrix}
0&0&0&0&0&0&0&0&0&0&0&0&0&0&0\\
0&6&12&18&24&18&24&0&6&12&24&0&6&12&18\\
0&12&24&6&18&12&24&6&18&0&6&18&0&12&24\\
0&18&6&24&12&12&0&18&6&24&6&24&12&0&18\\
0&24&18&12&6&18&12&6&0&24&24&18&12&6&0\\
0&24&6&6&24&25&13&7&7&13&5&17&23&23&17\\
0&6&0&12&12&19&1&19&13&13&23&11&23&29&29\\
0&18&24&18&0&1&7&19&7&1&17&11&29&11&17\\
0&0&18&24&18&1&1&7&19&7&17&17&11&29&11\\
0&12&12&0&6&19&13&13&19&1&23&29&29&23&11\\
0&12&18&18&12&5&11&29&29&11&10&28&22&22&28\\
0&18&0&6&6&29&23&29&17&17&16&28&16&10&10\\
0&24&12&24&0&11&23&17&23&11&4&10&22&10&4\\
0&0&24&12&24&11&11&23&17&23&4&4&10&22&10\\
0&6&6&0&18&29&17&17&29&23&16&10&10&16&28
\end{pmatrix}.
$$

出处：$S_6$ 见 T. Tao，*Math. Res. Lett.* **11**, 251–258 (2004)，DOI [10.4310/MRL.2004.v11.n2.a8](https://doi.org/10.4310/MRL.2004.v11.n2.a8)；$A_8$ 出自 W. Bruzda，*Math. Comput. Sci.* **12**, 459–464 (2018)，DOI [10.1007/s11786-018-0379-8](https://doi.org/10.1007/s11786-018-0379-8)；$S_9$、$S_{10}$、$S_{15}$ 出自 D. McNulty 与 S. Weigert，*J. Math. Phys.* **53**, 122202 (2012)，DOI [10.1063/1.4764884](https://doi.org/10.1063/1.4764884)，其中 $S_{15}$ 按该文的分块公式写出，再把首行首列化为 $1$；$L_{14A}$ 出自 P. H. J. Lampio、F. Szöllősi 与 P. R. J. Östergård，*Discrete Math.* **313**, 189–206 (2013)，DOI [10.1016/j.disc.2012.10.001](https://doi.org/10.1016/j.disc.2012.10.001)；$L_{12}$ 是 P. H. J. Lampio、P. R. J. Östergård 与 F. Szöllősi 的数据集 *Dataset for Orderly Generation of Butson Hadamard Matrices*（Zenodo，2019，DOI [10.5281/zenodo.2585766](https://doi.org/10.5281/zenodo.2585766)）中文件 `matrices/BH-12-6.txt` 的第 8159 行。`文献结果`：$S_6$、$S_9$、$S_{15}$、$L_{14A}$ 的亏量为零，在上述文献或 W. Tadej、K. Życzkowski，*A concise guide to complex Hadamard matrices*，Open Syst. Inf. Dyn. **13**, 133–177 (2006)，DOI [10.1007/s11080-006-8220-2](https://doi.org/10.1007/s11080-006-8220-2) 中已有陈述；本款的依据是上面两个程序。

**第 2 款：三能级的旋转形式。** 取实数 $\alpha,\beta$，使 $1,e^{\pm\mathrm i\alpha},e^{\pm\mathrm i\beta},e^{\pm\mathrm i(\alpha+\beta)},e^{\pm\mathrm i(\alpha-\beta)}$ 两两不同，令 $a=(e^{\mathrm i\alpha},1,e^{-\mathrm i\alpha})$、$\overline b=(e^{\mathrm i\beta},1,e^{-\mathrm i\beta})$，$M=(L_{jk}(\lambda))$。节点网格关于共轭对称，所以 $M_{4-j,4-k}=\overline{M_{jk}}$，$w=M_{22}$ 是实数。记 $p=M_{11}$、$q=M_{12}$、$r=M_{13}$、$t=M_{21}$，并设

$$
\begin{aligned}
&\operatorname{Im}(p+q+r)=0,\qquad \operatorname{Im}(p+t-r)=0,\\
&c^2+2c\operatorname{Re}(r-p)-w=0,\qquad 0<|c|<1,\qquad s=\sqrt{1-c^2}.
\end{aligned}
$$

前两式说第一行、第一列的和是实数。令

$$
V=\begin{pmatrix}
(1+c)/2&s/\sqrt2&(1-c)/2\\
-s/\sqrt2&c&s/\sqrt2\\
(1-c)/2&-s/\sqrt2&(1+c)/2
\end{pmatrix},\qquad
\sigma=\widetilde MV^{\mathsf T},\qquad \widetilde M_{jk}=\frac{M_{jk}}{V_{jk}}.
$$

$V$ 是实正交矩阵，故 $\sigma V=\widetilde M$，$K(\sigma,V)=M$，$\operatorname{Tr}\sigma=\sum_{j,k}M_{jk}=1$。逐元算出

$$
\begin{aligned}
\sigma&=\begin{pmatrix}\rho&z&y\\ z'&\eta&-\overline{z'}\\ \overline y&-\overline z&\overline\rho\end{pmatrix},\qquad
\rho=p+q+r,\qquad \eta=w+2\operatorname{Re}t,\\
y&=p\,\frac{1-c}{1+c}-q+r\,\frac{1+c}{1-c},\qquad
z=\sqrt2\Bigl(-\frac{ps}{1+c}+\frac{qc}{s}+\frac{rs}{1-c}\Bigr),\\
z'&=\frac1{\sqrt2}\Bigl(\frac{\overline t(1-c)-t(1+c)}{s}+\frac{ws}{c}\Bigr).
\end{aligned}
$$

$\sigma$ 是厄米矩阵当且仅当 $\rho$ 是实数且 $z'=\overline z$。$z'=\overline z$ 的虚部在前两个假设下自动成立，用到 $\frac s{1+c}+\frac cs=\frac1s=\frac s{1-c}-\frac cs$；它的实部乘以 $\sqrt2\,sc$ 并用 $2\operatorname{Re}(p+q+r)+2\operatorname{Re}t+w=1$，正是关于 $c$ 的二次方程。所以在上述假设下 $\sigma$ 厄米、迹为一；若它还半正定，则 $A=\operatorname{diag}(e^{\mathrm i\alpha},1,e^{-\mathrm i\alpha})$、$B=V\operatorname{diag}(e^{-\mathrm i\beta},1,e^{\mathrm i\beta})V^{\mathsf T}$ 与 $\sigma$ 给出 $f_n=\lambda^n$（$0\le n\le8$）。把三个坐标读作 $\mathbb R^3$ 的球基 $-(x+\mathrm iy)/\sqrt2$、$z$、$(x-\mathrm iy)/\sqrt2$，则 $A$ 是绕 $z$ 轴转角 $-\alpha$ 的旋转，$B$ 是绕一条与 $z$ 轴夹角 $\gamma=\arccos c$ 的轴转角 $\beta$ 的旋转，$\sigma$ 在基 $x,y,z$ 下是实对称矩阵。把 $A$ 换成 $-A$，$f_n$ 变为 $(-1)^nf_n$，得到参数 $-\lambda$ 的窗口。

对 $-\frac{99}{100}\le\lambda<0$，程序把参数区间分成小段，在每一小段上用区间算术证明：对其中每个 $\lambda$ 都存在满足前两式的 $(\alpha,\beta)$，九个节点两两不同，根 $c=-\operatorname{Re}(r-p)+\sqrt{\operatorname{Re}(r-p)^2+w}$ 落在 $(0,1)$ 内，$\sigma$ 的前两个顺序主子式为正；在 $-\frac{99}{100}\le\lambda\le-\frac1{100}$ 上还直接证明 $\det\sigma>0$。两端要另作处理：$\lambda\to0$ 时 $\det\sigma\to0$，$\lambda\to-1$ 时两个节点合并。$\lambda=0$ 处九个权重都是 $\frac19$，$\alpha=40^\circ$、$\beta=120^\circ$ 满足前两式，$c=\frac13$，

$$
\sigma=\frac16\begin{pmatrix}2&1&1\\1&2&-1\\1&-1&2\end{pmatrix},
$$

特征值为 $0,\frac12,\frac12$（`手工推导`）。在 $-\frac1{100}\le\lambda\le0$ 上，程序证明解 $(\alpha,\beta)$ 在所取的方框内唯一，随 $\lambda$ 连成一条过上述点的可微曲线，并且沿这条曲线 $\det\sigma$ 对 $\lambda$ 的导数为负；$\lambda=0$ 处 $\det\sigma=0$，由中值定理，$-\frac1{100}\le\lambda<0$ 时 $\det\sigma>0$。

再看 $\lambda\to-1$ 一端。令 $\lambda=-1+\tau^2$（$\tau>0$）、$\beta=\pi-\alpha-\tau e$；节点 $e^{\pm\mathrm i(\alpha+\beta)}=-e^{\mp\mathrm i\tau e}$ 在 $\tau\to0$ 时合并于 $-1$。前两式等价于 $\operatorname{Im}(p+q+r)/\tau=0$ 与 $\operatorname{Im}(q+2r-t)/\tau^2=0$。在 $\alpha=45^\circ$、$e=\frac12$ 附近，$p\to\frac12$，$\operatorname{Im}p$ 带因子 $\tau$，权重 $q,r,t,w$、$1-c$ 与 $\sigma$ 的后两个顺序主子式都带因子 $\tau^2$；上面两个函数、$(1-c)/\tau^2$ 以及两个主子式除以 $\tau^2$ 都连续延拓到 $\tau=0$。在 $\tau=0$ 处第一个函数等于 $2e-\frac1{2e}$；在 $e=\frac12$、$\alpha=45^\circ$ 处，其余七个节点是除 $-1$ 以外的八次单位根，$q,r,t,w$ 除以 $\tau^2$ 的极限都是实数，两个函数同时为零；此时 $(1-c)/\tau^2=\frac32$，两个主子式除以 $\tau^2$ 分别等于 $\frac{21+8\sqrt2}{96}$ 与 $\frac1{24}$（`手工推导`）。在 $0\le\tau\le\frac{13}{128}$ 上，程序对这些重标度后的量作同样的区间证明：对每个 $\tau$ 存在解 $(\alpha,e)$ 且 $e>0$，合并的一对之外的节点两两不同，$(1-c)/\tau^2>0$，$c>0$，三个顺序主子式（后两个除以 $\tau^2$）为正。$\tau>0$ 时合并的一对相距 $2\sin(\tau e)>0$，除去的因子都是正的，所以这一段给出 $-1<\lambda\le-1+\frac{169}{16384}$ 上的全部结论，而 $-1+\frac{169}{16384}>-\frac{99}{100}$。

所以对每个 $-1<\lambda<0$，$\sigma$ 正定；正的 $\lambda$ 由上面的换号得到。例如 $\lambda=-\frac12$ 时 $\alpha\approx39.1131^\circ$、$\beta\approx124.9708^\circ$、$c\approx0.4581$（$\gamma\approx62.7346^\circ$），$\sigma$ 的三个顺序主子式约为 $0.3544,\ 0.1022,\ 0.0216$。

**第 3 款：四能级的实构造。** 记 $Q(\phi)=\begin{pmatrix}\cos\phi&-\sin\phi\\ \sin\phi&\cos\phi\end{pmatrix}$。$A$ 在 $(e_1,e_2)$ 上是 $Q(\alpha_1)$、在 $(e_3,e_4)$ 上是 $Q(\alpha_2)$；$B_0$ 在 $(e_1,e_3)$ 上是 $Q(\beta_1)$、在 $(e_2,e_4)$ 上是 $Q(\beta_2)$；$B=CB_0C^{\mathsf T}$，$C=\exp\bigl(g_1(E_{41}-E_{14})+g_2(E_{23}-E_{32})\bigr)$；$\sigma$ 是实对称、迹为一的矩阵。$A$ 的本征向量是 $u_{1\pm}=(e_1\mp\mathrm ie_2)/\sqrt2$、$u_{2\pm}=(e_3\mp\mathrm ie_4)/\sqrt2$，本征值 $e^{\pm\mathrm i\alpha_1}$、$e^{\pm\mathrm i\alpha_2}$；$B_0$ 的是 $v_{1\pm}=(e_1\mp\mathrm ie_3)/\sqrt2$、$v_{2\pm}=(e_2\mp\mathrm ie_4)/\sqrt2$，本征值 $e^{\pm\mathrm i\beta_1}$、$e^{\pm\mathrm i\beta_2}$。行、列下标都按 $1+,1-,2+,2-$ 排列。在 $A$ 的本征基下，“谱权重”一段的酉矩阵是 $V_{jk}=\langle u_j,Cv_k\rangle$，节点是 $e^{\mathrm i(s\alpha_i-s'\beta_l)}$，$s,s'=\pm1$ 是行、列下标的符号；$C=I_4$ 时

$$
V_0=\frac12\begin{pmatrix}1&1&\mathrm i&\mathrm i\\1&1&-\mathrm i&-\mathrm i\\-\mathrm i&\mathrm i&1&-1\\-\mathrm i&\mathrm i&-1&1\end{pmatrix}.
$$

记 $\iota$ 为把下标里的 $+$ 与 $-$ 对换的置换。复共轭把 $u_j$ 变成 $u_{\iota j}$、把 $v_k$ 变成 $v_{\iota k}$，而 $\sigma$ 与 $C$ 是实的，所以 $M_{\iota j,\iota k}=\overline{M_{jk}}$；节点满足 $\omega_{\iota j,\iota k}=\overline{\omega_{jk}}$，于是 $L_{\iota j,\iota k}(\lambda)=\overline{L_{jk}(\lambda)}$。

先选节点。取 $\alpha_1=\frac\pi{16}+x_1$、$\alpha_2=\frac{3\pi}{16}+x_2$、$\beta_1=\frac\pi4+y_1$、$\beta_2=\frac{3\pi}4+y_2$。$x=y=0$ 时十六个节点恰是 $z^{16}=-1$ 的全部根，$\lambda=0$ 处每个权重都是 $\frac1{16}$。第 1 款第一步里 $\operatorname{Im}\delta m_a$ 的公式在这里照样成立，$n_0=16$：那里的推导只用到 $\omega_a/\omega_b$（$b\ne a$）取遍 $1$ 以外的 $n_0$ 次单位根。节点的相位偏移是 $sx_i-s'y_l$，全部偏移之和为零，$i+$ 行上的偏移之和是 $4x_i$，$l+$ 列上的是 $-4y_l$，所以 $i+$ 行之和的虚部的一阶变化是 $-2x_i$，$l+$ 列之和的是 $2y_l$；$i-$ 行、$l-$ 列之和是它们的共轭。雅可比矩阵 $\operatorname{diag}(-2,-2,2,2)$ 可逆，隐函数定理给出 $0$ 附近光滑的 $x(\lambda),y(\lambda)$，使 $M(\lambda)$ 的全部行和、列和为实数。

再把权重实现出来。在这组实数据上 $K$ 取值于 $\mathcal A_{\mathbb R}=\{M\in\mathcal A:\ M_{\iota j,\iota k}=\overline{M_{jk}}\}$：$1+$、$2+$ 两行的八个复数是它的坐标，受两个行和、两个列和的虚部条件与一个总和条件约束，$\dim_{\mathbb R}\mathcal A_{\mathbb R}=16-5=11$。$\sigma=I_4/4$、$C=I_4$ 时 $K=M(0)$，这一点处微分的像仍由两部分相加而成。实对称、迹零的 $\delta\sigma=(\sigma'_{mn})$ 在 $A$ 的本征基下是下面的 $T$；$\delta C=g_1(E_{41}-E_{14})+g_2(E_{23}-E_{32})$ 给出 $\delta V=\mathrm iV_0Z$：

$$
\begin{aligned}
T&=\begin{pmatrix}t_0&t_1&\mu&\nu\\ \overline{t_1}&t_0&\overline\nu&\overline\mu\\ \overline\mu&\nu&-t_0&t_2\\ \overline\nu&\mu&\overline{t_2}&-t_0\end{pmatrix},\qquad
Z=\begin{pmatrix}0&0&h_1&h_2\\0&0&-h_2&-h_1\\h_1&-h_2&0&0\\h_2&-h_1&0&0\end{pmatrix},\\
t_0&=\tfrac12(\sigma'_{11}+\sigma'_{22}),\qquad t_1=\tfrac12(\sigma'_{11}-\sigma'_{22})+\mathrm i\sigma'_{12},\qquad t_2=\tfrac12(\sigma'_{33}-\sigma'_{44})+\mathrm i\sigma'_{34},\\
\mu&=\tfrac12\bigl(\sigma'_{13}+\sigma'_{24}+\mathrm i(\sigma'_{23}-\sigma'_{14})\bigr),\qquad \nu=\tfrac12\bigl(\sigma'_{13}-\sigma'_{24}+\mathrm i(\sigma'_{14}+\sigma'_{23})\bigr),\\
h_1&=\tfrac12(g_1-g_2),\qquad h_2=-\tfrac12(g_1+g_2).
\end{aligned}
$$

$t_0$ 是实数，$t_1,t_2,\mu,\nu$ 是任意复数，共九个实参数。记 $\chi_0=(1,1,1,1)$、$\chi_1=(1,1,-1,-1)$、$\chi_2=(1,-1,1,-1)$、$\chi_3=(1,-1,-1,1)$。

- 变动 $\sigma$ 给出 $(TV_0)\circ\overline{V_0}$；它的四倍的 $1+$、$2+$ 两行是 $t_0\chi_0+t_1\chi_1-\mathrm i\mu\chi_2-\mathrm i\nu\chi_3$ 与 $-t_0\chi_0+t_2\chi_1+\mathrm i\overline\mu\chi_2+\mathrm i\nu\chi_3$。$V_0$ 没有零元，这部分是单射，维数 $9$。
- 变动 $C$ 给出 $-\frac12\operatorname{Im}\bigl((V_0Z)\circ\overline{V_0}\bigr)$；$4\operatorname{Im}\bigl((V_0Z)\circ\overline{V_0}\bigr)$ 的 $1+$、$2+$ 两行是 $h_1\chi_3+h_2\chi_2$ 与 $h_1\chi_3-h_2\chi_2$，这部分维数 $2$。

两部分的其余两行都由对称 $M_{\iota j,\iota k}=\overline{M_{jk}}$ 确定。若第一部分的一个元等于第二部分的一个元，比较 $1+$、$2+$ 两行里 $\chi_0,\chi_1,\chi_2,\chi_3$ 的系数。第二部分里没有 $\chi_0$ 与 $\chi_1$，所以 $t_0=t_1=t_2=0$。$\chi_3$ 的系数在第二部分的两行里相同，所以 $-\mathrm i\nu=\mathrm i\nu$，$\nu=0$。$\chi_2$ 的系数在第二部分的两行里是一对相反的实数，所以 $-\mathrm i\mu$ 是实数，且 $\mathrm i\overline\mu=\mathrm i\mu$；$\mu$ 既是纯虚数又是实数，$\mu=0$。两部分只交于零，$9+2=11=\dim_{\mathbb R}\mathcal A_{\mathbb R}$，微分是满射。所以 $|\lambda|$ 充分小时，有 $I_4/4$ 附近的实对称正定矩阵 $\sigma$ 与 $I_4$ 附近的 $C$ 使 $K=M(\lambda)$；$A$ 与 $B=CB_0C^{\mathsf T}$ 是实正交矩阵，$f_n=\lambda^n$（$0\le n\le15$）。

第 1 款在四阶用不上。`文献结果`：每个四阶复阿达马矩阵都可经行列置换与行列乘单位模常数化为单参数族 $F_4^{(1)}(a)$ 的成员（上引 *A concise guide to complex Hadamard matrices*，§5.4），亏量在这些变换下不变（上引 *Defect of a unitary matrix*，Lemma 3.1、3.2）。族中矩阵的首行首列都是 $1$，其余元的相位随 $a$ 线性变化，所以 $\partial_aH=\mathrm iR\circ H$，$R$ 是首行首列为零的非零实矩阵。对 $HH^*=4I_4$ 求导知 $(R\circ H)H^*$ 是厄米矩阵，$Z=H^*(R\circ H)$ 也是；$(HZ)\circ\overline H=4R$ 是实矩阵，故 $Z\in\ker W_H$。若 $Z\in\mathcal G$，则 $4R_{jk}=D_k+4D'_j$，首行首列为零迫使 $R=0$。所以 $\ker W_H\ne\mathcal G$，族中每个矩阵的亏量为正（`手工推导`）。

**从迹矩到实际信道，以及适用边界。** 取联合酉 $\mathcal W=E_{00}\otimes A+E_{11}\otimes B$，环境初态为上面的 $\sigma$。与 [@rem-maxmixed-saturation-obstruction] 中的计算相同，$\Psi_n(E_{00})=E_{00}$、$\Psi_n(E_{11})=E_{11}$、$\Psi_n(E_{01})=f_nE_{01}$、$\Psi_n(E_{10})=\overline{f_n}E_{10}$；窗口内 $f_n=\lambda^n$ 是实数，所以 $\Psi_n=\mathcal D_\lambda^n$ 对窗口内的每个 $n$、每个系统矩阵以及带未触碰参考的输入成立。环境只制备一次，全程使用同一个联合酉。第 1、3 款没有给出 $\varepsilon$ 的数值。窗口之外没有结论：必要界要求第 $d^2$ 步的迹矩不等于 $\lambda^{d^2}$。

:::

## J.1.1 哪些信道快照没有无记忆的来历 {#sec-appendix-j-memoryless-origin}

[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md)把八个地址写成三位二进制数，让每一类异或差 $m\ne0$ 以自己的速率 $r_m$ 失去相干。这里证明：$r_1=\cdots=r_6=1$ 而 $r_7>2$ 时，起步之后的任何一刻，即使快照是合法信道，也没有一条无记忆的演化能到达它（`手工推导`）。“无记忆”在这里指演化从恒等出发、对时间连续，并且任意两个时刻之间都由一个合法信道相连。

取 $r_0=0$，保留系数 $C_{ij}=q^{r_{i\oplus j}}$，$0<q<1$，记快照为 $\Phi(\rho)=C\circ\rho$（逐元相乘）。设信道 $T_s$（$0\le s\le1$）对 $s$ 连续，$T_0=\mathrm{id}$，$T_1=\Phi$，且对一切 $s\le u$ 有信道 $V_{u,s}$ 使 $T_u=V_{u,s}T_s$。要证 $r_7\le2$。

第一步，基态始终可区分。$\Phi$ 固定每个 $E_{ii}$，信道不增大迹距离，故 $T_s(E_{ii})$ 两两的迹距离始终为 $2$，支撑两两正交。八维空间里只放得下八个秩一投影，于是 $T_s(E_{ii})=W_sE_{ii}W_s^*$，酉矩阵 $W_s$ 可取为对 $s$ 连续，$W_0=I$，$W_1$ 为对角阵。换到随 $W_s$ 转动的基中，所有 $T_s$ 与 $V_{u,s}$ 都固定每个 $E_{ii}$，而 $T_1$ 的各乘子的模仍为 $C_{ij}$。任意哈密顿量与跳跃引起的转动都已收进 $W_s$。

第二步，所有中间信道都是逐元相乘。若克劳斯算子 $K_a$ 满足 $\sum_aK_aE_{ii}K_a^*=E_{ii}$，则每个 $K_a$ 把第 $i$ 个基向量送到自身的倍数，故 $K_a$ 全为对角阵。于是 $V_{u,s}$ 是乘以半正定矩阵 $A^{u,s}$，其对角元为 $1$。$T_1$ 的乘子无零元，故 $T_s$ 的乘子也无零元，$A^{u,s}$ 是两者之商，对 $s\le u$ 连续，并在 $u-s\to0$ 时一致趋于全一矩阵。

第三步，把对数加起来。取 $j\ne i,i\oplus7$，令 $v$ 在 $i,i\oplus7$ 上为 $1$，在 $j,j\oplus7$ 上为 $-1$，其余为 $0$。把 $[0,1]$ 等分成 $M$ 段，第 $k$ 段的乘子取模平方得 $p^{(k)}$。由舒尔乘积定理 $p^{(k)}$ 半正定，又 $\sum_av_a=0$，故 $\sum_{a,b}v_av_b(p^{(k)}_{ab}-1)\ge0$。记 $\delta_M$ 为各段各元 $1-p^{(k)}_{ab}$ 的最大值，则 $\delta_M\to0$。当 $\tfrac12\le p\le1$ 时 $\lvert\log p-(p-1)\rvert\le(1-p)^2$，而 $\sum_k(1-p^{(k)}_{ab})\le-2\log C_{ab}$，故对 $k$ 求和后，换成对数的总误差不超过 $\delta_M$ 乘一个常数。令 $M\to\infty$，得 $\sum_{a,b}v_av_b\log C_{ab}\ge0$。左边两对内部共四项，各为 $r_7\log q$；两对之间共八项，各为 $-\log q$。总和为 $4(2-r_7)(-\log q)$，所以 $r_7\le2$。反过来，$0\le r_7\le2$ 时 $s\mapsto(q^{s\,r_{i\oplus j}})$ 本身就是连续的信道半群。
