# 单态连续提升的轻谱 CP 时间窗

## 单态连续提升的轻谱 CP 时间窗 {#sec-ou-appa-ch09-projected-cp}

`MODEL` 在[第 9.4.3 节](ch09-proton-stability-and-baryon-triality.md#sec-ou-ch09-nonliftable-b3-and-character-fork)的单态模型中取普通自旋、标准动能和非零的 $H,\Phi$ 真空值。只用 $\Phi$ 或其共轭修饰树级无导数质量项，且三个带电汤川矩阵均在四维满秩，带电轻子质量互异。对各带电矩阵选取行列式中的非零配对。记 $h=X(H), q_i=X(Q_i), \ell_i=X(L_i), r_i=\ell_i+h$，配对的共轭荷即 $-q_i-h,h-q_i,h-\ell_i$。以左手重数 $(6,3,3,2,1)$ 和 $6Y=(1,-4,2,-3,6)$ 代入得弱迹 $W_0=3\sum q_i+\sum\ell_i$，引力迹为 $X(N)+\sum r_i$，立方迹为 $X(N)^3+\sum r_i^3-6h^2W_0$。令三迹为零，得到 $\prod_{i<j}(r_i+r_j)=0$。逐代模三荷与四维配对给 $h\equiv1\pmod3$，所以 $x_i=r_i/3$ 可写成 $(a,-a,k)$，其中 $k=h-\sum q_i\equiv1\pmod3$ 且 $X(N)=-3k$。取 $q_i=0,h=k$ 实现各组，色迹自动消失，两项混合超荷迹均随 $W_0$ 消失。

`ARGUED` 记 $A=|a|,K=|k|$，按共同荷反号和味重排以 $(A,-A,K)$ 作绝对荷计数。$NN,(LH)_iN,(LH)_i(LH)_j$ 的首维数依次是 $3+2K,4+|x_i-K|,5+|x_i+x_j|$，其中计数使用同向凝聚插入。取非零的 $NN$ 系数。令 $b=|A-K|$ 和 $d_0=\max(3+2K,4+b)$。在非零 $NN$ 项已开放的区间 $3+2K\le d<d_0$，前两味只可彼此反对角耦合，与第三味及单态分块，因此没有 CP 概率差。到 $d_0$ 已允许 $NN$、第一和第三味混合及直接项 $12$。直接项 $23,22,33$ 全关闭恰当 $2K-1\le b\le2\min(A,K)$，即 $A\in\{3K-1,3K\}$。这两种情形仅有上述四个系数，可逐个重相使其为实。多一维即开放 $23$。因此可有 CP 概率差的首维数是 $d_0$，在这两个例外上为 $d_0+1$。

[单态提升中四条质量极点的门槛](appendix-h-light-spectrum-cp-window.md#sec-ou-appa-ch09-projected-cp)

`ARGUED` **手工推导。** 以下用四味 Majorana 系数的逐项共轭矩阵 $T=\bigl(\begin{smallmatrix}\epsilon^2D&\epsilon v\\\epsilon v^{\mathsf T}&-1\end{smallmatrix}\bigr)$，惰性质量单位取一，尺度满足 $0<\epsilon\le 1/41$。设 $v=(1,0,1)^{\mathsf T}$，$D_{12}=D_{21}=1$。三组见证分别只添 $D_{23}=D_{32}=i$、$D_{22}=i$ 或 $D_{33}=i$。令 $\mathcal H=TT^\dagger$，正交投影 $P$ 保留其三条轻谱线，$\tau=\epsilon^4 L/(2E_\nu)$，$\mathcal A=e^{-i\tau\epsilon^{-4}\mathcal H}P$，$\mathcal A_{\rm act}$ 为 $\mathcal A$ 的主动三味块。制备与探测取归一化的 $Pe_j/\sqrt{P_{jj}}$。CP 共轭使 $\mathcal A$ 转置，故第一到第二味的概率差是 $(|\mathcal A_{21}|^2-|\mathcal A_{12}|^2)/(P_{11}P_{22})$。[真空传播的味态归一化](https://arxiv.org/pdf/hep-ph/0607020#page=9)

取 $S=D+vv^{\mathsf T},G=SS^\dagger$，$C=G_{12}G_{23}G_{31}$。这是将《OMEGA 数学》的有理三点环延拓到复厄米内积后，约去行重相所得的未归一乘积。三组 $C=4+2i,2-2i,2+i$，首一特征多项式依次为 $z^3-8z^2+12z-4$、$z^3-7z^2+9z-1$、$z^3-7z^2+8z-2$，在 $(1/10,1/2),(3/4,2),(4,7)$ 的端点各异号。[三点环](https://github.com/the-omega-institute/trureturing-books/blob/fdfad91c1ca5eee17c1da7dac59b67e3db14b1bc/books/omega-math/zh/ch06-bargmann-gram-spherical-trigonometry.md#def-ch06-bargmann-and-gram3)

对参考传播 $e^{-i\tau G}$，三个频率投影的 $21$ 元和为零，故三对交叉乘积的虚部比例为 $(1,-1,1)$。用 $\sin(u+w)-\sin u-\sin w=-4\sin(u/2)\sin(w/2)\sin((u+w)/2)$ 合并频差，再由短时三次项 $2\operatorname{Im}C$ 定符号与系数，得参考概率差 $2\tau^3\operatorname{Im}C\prod_{j<k}\operatorname{sinc}(\tau(\lambda_k-\lambda_j)/2)$。$s=\sum_{j<k}(\lambda_k-\lambda_j)^2$ 从谱迹得 $(56,44,50)$。在 $\tau\le1/3$，由 $\operatorname{sinc}z\ge1-z^2/6$ 及非负因子乘积界得绝对值下界 $2|\operatorname{Im}C|\tau^3(1-s\tau^2/24)$。

将 $\mathcal H$ 分块为 $(U,B;B^\dagger,c)$，其中 $c=1+2\epsilon^2$。在 $T$ 的底行核上投影得 $\epsilon^{-4}(U-Bc^{-1}B^\dagger)=G-\epsilon^2(Sv)(Sv)^\dagger/c$。此舒尔补是惰性变量上的二次型最小值。$\|Sv\|^2\le10,\ \|B\|/c\le\sqrt2\epsilon$。用极小最大原理及图空间 $(x,-c^{-1}B^\dagger x)$ 得前三根 $0\le\Lambda\le7\epsilon^4 I$，第四根至少为 $c$。若轻本征向量并成上下块 $(X,Z)$，底行方程给 $\|Z\|\le1.42\epsilon$，顶行代回给 $\|GX-X\epsilon^{-4}\Lambda\|\le(10+7\cdot1.42^2)\epsilon^2$。取 $X$ 的酉极分解因子 $V$，由 $X^\dagger X=I-Z^\dagger Z$ 得 $\|X-V\|\le1.02\epsilon^2$，适用于 $\epsilon\le1/41$。两侧换成 $V$ 后生成元差小于 $39\epsilon^2$。酉传播的积分差及换回 $X$ 的两项误差合计给 $\|\mathcal A_{\rm act}-e^{-i\tau G}\|\le(39\tau+2.04)\epsilon^2$。[舒尔补极小值](https://github.com/the-omega-institute/trureturing-books/blob/fdfad91c1ca5eee17c1da7dac59b67e3db14b1bc/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#thm-ch12-schur-minimum)

用 $G-c_0I$ 展开参考传播到一阶，非对角振幅的二阶余项由 $\tau^2\|(G-c_0I)e_1\|\|(G-c_0I)e_2\|/2$ 控制。前两组取 $c_0=7/2$，第三组取 $c_0=3/2$，得振幅界 $a\tau+b'\tau^2$，三组 $(a,b')$ 为 $(10/7,49/8),(10/7,49/8),(1,13/6)$。在 $\tau\in[1/8,1/3]$，置 $\eta=55.32/41^2$，则振幅误差至多 $\eta\tau$。两个平方模之差的误差至多 $\tau^2\eta(4(a+b'\tau)+2\eta)$。因此带参考符号的概率分子除以 $\tau^2$，下界是

$$
2|\operatorname{Im}C|\tau(1-s\tau^2/24)-\eta(4(a+b'\tau)+2\eta).
$$

此式的导数在右端点仍为正，三组依次大于 $0.08,0.74,0.32$，所以其最小值在左端点。乘回 $\tau^2$ 后，三组带符号分子分别大于 $0.0029,0.0030,0.0011$。$XX^\dagger\succeq(1-\|Z\|^2)I$ 又给 $0<P_{11}P_{22}\le1$。故三组精确概率差在整个时间窗内分别为正、负、正，绝对值均大于 $10^{-3}$。这给出轻模相干、重模不可制备的真空模型内见证。实际弱流制备、辐射修正和主配分函数中的质量系数仍待确定。
