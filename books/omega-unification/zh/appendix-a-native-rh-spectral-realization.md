# 完整 RH 谱 Gram 数据与原生实现

## 完整 RH 平移轨道短区间正交缺陷的统一渐近

`ARGUED` 使用 RH 与上文扣除了背景项的完整算术核 $K$。令 $M=K(0)>0$，以 $k$ 枚举全部实际零点出现项，包含正负虚部及解析重数。记 $\gamma_k=\operatorname{Im}\rho_k$、$w_k=(1/4+\gamma_k^2)^{-1}$。算术核恒等式给出
$$
K(x)=\sum_k w_k\cos(\gamma_k x),\qquad \sum_k w_k=M.
$$
这正是 `ActualKernelGlobalStrictPositivity.actual_cosine_hasSum` 的枚举约定。合并共轭出现项可得等价的正虚部权重 $2/(1/4+\gamma^2)$。定义实 Hilbert 空间 $\ell^2(\mathbb N;\mathbb R^2)$ 中的单位向量 $f(x)$，其第 $k$ 对坐标为 $\sqrt{w_k/M}(\cos(\gamma_k x),\sin(\gamma_k x))$。绝对可和性给出 $\langle f(x),f(y)\rangle=K(x-y)/M$。取连续三个顶点 $f(-t),f(0),f(s)$，记
$$
p=K(t)/M,\qquad q=K(s)/M,\qquad d=K(t+s)/M\qquad(t,s>0).
$$
在充分短的正区间内，这三个重叠值均在 $(0,1)$ 中。即使两个区间长度之比趋于零或无穷大，复合缺陷仍具有统一渐近式。定义
$$
E(t,s)=\tfrac12[(t+s)\log(t+s)-t\log t-s\log s]>0.
$$
当 $\max(t,s)\downarrow0$ 时，
$$
M(d-pq)=E(t,s)(1+o(1)).
$$
相对误差在所有正区间对上一致趋于零。因此在充分小的正方形内恒有 $d>pq$，完整的未重置平移轨道不能在这些区间上实现精确乘法复合。

### 尖点余项的统一控制

`ActualKernelCusp.cusp_remainder_bound` 的源码证明给出
$$
K(x)=M+\tfrac{x}{2}\log x+c_0x+R(x),\qquad c_0=(\gamma_E-1+\log(2\pi))/2,\qquad |R(x)|\le2x^2
$$
其中 $0<x\le1/2$，$\gamma_E$ 为欧拉常数。该源码同时建立 $R(0)=0$、$R$ 连续，以及该区间上的导数关系 $R'=r_1$、$r_1'=r_2$、$r_1(x)\to0$ 和 $|r_2(x)|\le4$。上述事实来自数学库提交 `b0a096f62db56e6c6723ee6f539660f1aaa70b2c` 中已有的私有引理 `hasDerivAt_R`、`hasDerivAt_r1`、`r1_limit`、`r2_bound`、`r1_bound` 的源码证明。

令 $r_1(0)=0$ 作连续延拓。由中值定理，$r_1$ 在整个闭半单位区间上为 4-Lipschitz 函数。因为 $R(x)=O(x^2)$，连续导数也延拓至端点。所以对 $t+s\le1/2$ 有
$$
|R(t+s)-R(t)-R(s)|=\left|\int_0^s[r_1(t+u)-r_1(u)]\,du\right|\le4ts.
$$
这一乘积估计控制了任意悬殊腿长下的交互余项。

记 $U(x)=M-K(x)\ge0$，其非负性来自谱权重的正性。直接展开得到
$$
\begin{aligned}
M(d-pq)&=K(t+s)-K(t)K(s)/M\\
&=E(t,s)+R(t+s)-R(t)-R(s)-U(t)U(s)/M.
\end{aligned}
$$
设 $0<s\le t$，记 $\ell=\log(1/t)$、$b=\log(t/s)\ge0$、$B=|c_0|+1$、$L=\ell+2B$。尖点界给出 $0\le U(x)\le x(\log(1/x)/2+B)$。应用 $\log(1+x)$ 在 $[0,1]$ 上的凹性，
$$
E(t,s)=\tfrac12[t\log(1+s/t)+s\log(1+t/s)]\ge\tfrac{s}{2}(\log2+b).
$$
只要 $L\ge\log2$，就有
$$
\frac{|R(t+s)-R(t)-R(s)|}{E(t,s)}\le\frac{8t}{\log2},\qquad
\frac{U(t)U(s)}{ME(t,s)}\le\frac{t L(L+b)}{2M(\log2+b)}\le\frac{t L^2}{2M\log2}.
$$
两个上界均趋于零且与 $b\ge0$ 无关。交换 $t,s$ 即覆盖另一种顺序。这证明统一相对渐近式及其严格正号。尖点展开还给出 $U(x)\sim x\log(1/x)/2$，所以在短正区间有 $0<K(x)<M$。

### 归一化后趋于正交的尖锐速率

从两个端点向量去除中间状态的分量，得到 $u=f(-t)-p f(0)$ 和 $v=f(s)-q f(0)$。其夹角余弦为
$$
C(t,s)=\frac{\langle u,v\rangle}{\|u\|\|v\|}=\frac{d-pq}{\sqrt{(1-p^2)(1-q^2)}}>0.
$$
由 $1-p^2=(U(t)/M)(2-U(t)/M)$ 及 $q$ 对应的恒等式，两条残余腿的范数平方分别具有统一渐近等价式 $t\log(1/t)/M$ 和 $s\log(1/s)/M$。因此
$$
C(t,s)=(1+o(1))\frac{E(t,s)}{\sqrt{ts\log(1/t)\log(1/s)}}.
$$
该相对渐近式在同一类短区间正方形上一致成立。

齐次熵不等式
$$
E(t,s)\le(\log2)\sqrt{ts}
$$
具有尖锐常数，且仅在 $t=s$ 时取等。证明时利用对称性令 $x=t/s\ge1$，并定义 $g(x)=2\log2\sqrt{x}-[(x+1)\log(x+1)-x\log x]$。有 $g(1)=0$ 及 $g'(x)=\log2/\sqrt{x}-\log(1+1/x)\ge0$。事实上，$\log(1+y)/\sqrt y$ 在 $0<y\le1$ 上严格递增，因为其导数的符号由 $2y/(1+y)-\log(1+y)$ 决定，后者在零处的极限为零，导数为 $(1-y)/(1+y)^2\ge0$。因此 $x>1$ 时 $g'(x)>0$。

当 $0<t,s\le h$ 时，$C$ 分母中的两个对数均不小于 $\log(1/h)$，故熵不等式给出上极限。取 $t=s=h$，此时 $E(h,h)=h\log2$，得到对应的下极限。于是
$$
\lim_{h\downarrow0}\log(1/h)\sup_{0<t,s\le h}C(t,s)=\log2.
$$
两条残余腿以此尖锐对数速率一致趋于正交。精确乘法复合要求残余腿内积为零。因此在每一对充分短且非零的区间上，规范复合与未重置 RH 平移几何存在差异。

### 到原生复合重叠数据的精确距离

令 $\Delta=d-pq>0$，并记
$$
\mathcal S=\{(p',q',p'q'):0<p',q'<1\}.
$$
前述精确代数纤维定理中的规范正乘积准备实现了每一对严格有序重叠，包括等重叠退化情形。因此该集合恰为严格复合单位法向量重叠数据。这里采用三个标量重叠值的最大绝对误差作为度量。由导数表达式 $K'(x)=(\log x+1)/2+c_0+r_1(x)$ 和 $|r_1(x)|\le4x$，知 $K$ 在充分小的正区间严格递减。所以对充分短的 $t,s>0$，有 $d<\min(p,q)$，从而 $0<\Delta<\min(1-p,1-q)$。

精确距离为
$$
\delta(t,s)=\operatorname{dist}_{\infty}((p,q,d),\mathcal S)
=\frac{2\Delta}{1+p+q+\sqrt{(1+p+q)^2+4\Delta}}.
$$
事实上，$\delta$ 是 $\delta^2+(1+p+q)\delta-\Delta=0$ 的正根，等价于 $(p+\delta)(q+\delta)=d-\delta$。由于 $0<\delta<\Delta$，三元组 $(p+\delta,q+\delta,d-\delta)$ 属于 $\mathcal S$ 并达到该误差。若最大读数改变量 $\eta$ 严格小于 $\delta$，则必有 $d-\eta\le p'q'\le(p+\eta)(q+\eta)$，这与该二次多项式在 $\eta\ge0$ 上严格递增矛盾。

由 $p,q\to1$ 的一致性及复合缺陷渐近式，得到
$$
\delta(t,s)=(1+o(1))\frac{E(t,s)}{3M},\qquad
\lim_{h\downarrow0}\frac{\sup_{0<t,s\le h}\delta(t,s)}{h}=\frac{\log2}{3M}.
$$
上确界的极限仍由尖锐熵不等式与等长对 $t=s=h$ 共同确定。绝对重叠修正量具有短尺度的线性阶，而夹角归一化还除以两侧逐渐缩小的残余范数。上述结果比较完整 RH 谱 Gram 平移轨道与规范复合重叠数据。建立到某个具体有限维物理配准路径的映射还需要相应的实现或标定定理。

### 反射腰面上的直角拼接弧长距离

取 RH 为输入，使用上文的完整修正核 $K$，记 $M=K(0)$。对充分短的正区间 $t,s$，设 $p=K(t)/M,\ q=K(s)/M,\ d=K(t+s)/M$，并记 $(\alpha,\beta,\gamma)=(\arccos p,\arccos q,\arccos d)$。核 $K$ 严格递减，故 $0<\alpha,\beta<\gamma$，而尖点估计给出 $d>pq$。由于残差相关 $C(t,s)=(d-pq)/\sqrt{(1-p^2)(1-q^2)}$ 一致趋于零，三个谱点的实 Gram 矩阵正定，可用标量高度为零的三个虚部单位法向量实现。三条短法向弧都在反射腰面上，实际弧长等于法向角乘以腰面速度 $\rho_0=1/\sqrt2-1/2$。

保持三端点高度为零，以两段折弧和一段直弧的实际弧长改变量的最大值衡量误差。在所有锐角直角拼接中，最小误差为 $\rho_0e(t,s)$，其中 $e$ 是下式唯一的小正根
$$
\cos(\gamma+e)=\cos(\alpha-e)\cos(\beta-e).
$$
令 $f(x)=\cos(\gamma+x)-\cos(\alpha-x)\cos(\beta-x)$。有 $f(0)=\Delta=d-pq>0$。在充分短的区间方形上，对 $0\le x\le\min(\alpha,\beta)$ 有 $f'(x)=-\sin(\gamma+x)-\sin(\alpha+\beta-2x)<0$。在 $x=\min(\alpha,\beta)$ 时，$|\alpha-\beta|<\gamma+x$，故 $f(x)<0$。若某锐角候选的最大开角改变量为 $x<e$，则直弧余弦至少为 $\cos(\gamma+x)$，折弧余弦乘积至多为 $\cos(\alpha-x)\cos(\beta-x)$。因此它不可能满足直角关系。令 $x=e$ 并同时取这三个边界角，得到可行的直角 Gram 数据。用两个相互正交的残差方向可在腰面上实现这组数据，所以最小误差可达。最优解必须同时达到三个余弦界，故最优开角三元组唯一。

记 $\Sigma=\alpha+\beta+\gamma$。由一致短区间估计 $C(t,s)=o(1)$，得 $\Delta=o(\alpha\beta)$，从而 $2\Delta/\Sigma=o(\min(\alpha,\beta))$。在 $0\le x\le2\Delta/\Sigma$ 上，$f'(x)$ 中两个正弦的和一致等于 $(1+o(1))\Sigma$。因此该区间包含根，积分给出 $e=(1+o(1))\Delta/\Sigma$。核的尖点渐近式给出 $\alpha^2\sim t\log(1/t)/M$、$\beta^2\sim s\log(1/s)/M$。由 $1-d=(1-p)+(1-q)-(1-p)(1-q)-\Delta$，还有一致渐近式 $\gamma^2\sim\alpha^2+\beta^2$。

当区间上界 $H\downarrow0$ 时，结合 $\Delta\sim E(t,s)/M$ 与 $E(t,s)\le(\log2)\sqrt{ts}$，得到 $e$ 的统一上界
$$
(1+o(1))\frac{\log2}{\sqrt{M\log(1/H)}}
\frac{\sqrt{ts}}{\sqrt t+\sqrt s+\sqrt{t+s}},
\qquad 0<t,s\le H .
$$
末项的倒数为 $1/\sqrt t+1/\sqrt s+\sqrt{1/t+1/s}$，故末项随 $t,s$ 分别增大。在 $t=s=H$ 时，熵上界及开角渐近式给出相同的下极限。因此反射腰面上的最优距离满足
$$
\lim_{H\downarrow0}\sqrt{\frac{\log(1/H)}{H}}\,
\sup_{0<t,s\le H}\rho_0e(t,s)
=\frac{\rho_0\log 2}{(2+\sqrt2)\sqrt M}.
$$
结论适用于端点高度固定在腰面的连续逆 Gauss 实现，误差以三项实际弧长读数的最大值计量。

### 最近腰面直角拼接的 Hopf 读数

令谱三点和其最近直角拼接都取正虚部定向，则有符号体积分别为 $D=\sin\alpha\sin\beta\sqrt{1-C(t,s)^2}$ 和 $D_*=\sin(\alpha-e)\sin(\beta-e)$。去掉 $D$ 中的根式所造成的体积改变量一致为 $O(\Delta C)=o(\Delta)$。由积化和差恒等式，
$$
\sin\alpha\sin\beta-\sin(\alpha-e)\sin(\beta-e)
=\frac{\cos(\alpha+\beta-2e)-\cos(\alpha+\beta)}{2}
=(1+o(1))e(\alpha+\beta).
$$
由于 $(\alpha+\beta)/\Sigma$ 有正下界，得到一致渐近式 $D-D_*=(1+o(1))\Delta(\alpha+\beta)/\Sigma$。

以腰面法向量作为 Bloch 向量，使用相位校准至 $\pi/2$ 且可见度为一的三射线端口。按折弧臂的相位约定，中心化端口概率为 $D/(8|\mathcal B|)$，其中 $\mathcal B$ 为循环积。其模为 $\sqrt{(1+p)(1+q)(1+d)/8}$，且趋于一。到最近直角拼接时，三个重叠的改变量均为 $O(\Sigma e)=O(\Delta)$，故分母改变量为 $O(\Delta)$。由于体积趋于零，分母变化对概率差的贡献为 $o(\Delta)$。 [校准三射线端口](appendix-a-two-shape-tangent-clocks.md#ou-native-bargmann-ported-octant)

分别记两次读数为 $P,P_*$，得到
$$
P-P_*=(1+o(1))\frac{\Delta(\alpha+\beta)}{8\Sigma},
\qquad
\lim_{H\downarrow0}\frac1H\sup_{0<t,s\le H}(P-P_*)
=\frac{\log2}{4(2+\sqrt2)M}.
$$
求此极限时，结合 $\gamma\sim\sqrt{\alpha^2+\beta^2}$、$\sqrt{\alpha^2+\beta^2}\ge(\alpha+\beta)/\sqrt2$ 以及熵上界即可。等长区间 $t=s=H$ 达到极限常数。

### 指定正则高度时到直角拼接的弧长距离

`ARGUED` 使用完整 RH 谱重叠 $p,q,d$，设 $(\alpha,\beta,\gamma)=(\arccos p,\arccos q,\arccos d)$。指定三个站点的标量高度 $(a,b,c)$，均在正则带的固定紧子集内。记
$$
\Delta=d-pq,\qquad \kappa=\frac{\Delta}{\sin\alpha\sin\beta},\qquad
r=1-b^2,\qquad u=\frac{a-pb}{\sin\alpha},\qquad v=\frac{c-qb}{\sin\beta}.
$$
谱三角形在这些高度上可实现，当且仅当 $u^2-2\kappa uv+v^2\le r(1-\kappa^2)$。事实上，两端法向量去掉中间法向量的分量后，其单位残差内积为 $\kappa$，高度分别为 $u,v$。由两残差的 Gram 矩阵可算出高度轴在其张成空间上的投影模平方为 $(u^2-2\kappa uv+v^2)/(1-\kappa^2)$。加上中间法向量贡献的 $b^2$ 后，该量必须至多为一。满足此条件时，可用第四个正交方向补足高度轴。直角拼接的两残差正交，故修正后的条件为 $u'^2+v'^2\le r$。

设 $Q=u^2+v^2$、$S=u^2/\alpha+v^2/\beta$，并记
$$
B=\frac{\Delta}{\alpha+\beta+\gamma},\qquad
R=\frac{(Q-r)_+}{S},\qquad U=\max(B,R).
$$
当 $S=0$ 时取 $R=0$。令 $E$ 表示保持端点高度的正则锐角直角拼接中，三条实际弧长改变量最大值的最小值。对紧正则带中的所有可实现高度，以及任意比例的充分短正谱区间，有一致估计 $E\asymp U$。

首项由线性规划给出。对三对有序端点高度 $(h_i,k_i)=(a,b),(b,c),(a,c)$ 与相应角度 $\theta_i=\alpha,\beta,\gamma$，令
$$
\rho_b=\frac1{\sqrt2}-\frac1{2\sqrt r},\qquad
g_i=\frac{\rho_b^2}{\sqrt{\rho_b^2+(1/2-\rho_b^2)(k_i-h_i)^2/(r\theta_i^2)}} .
$$
有一致的 $E=E_{\rm lin}+o(U)$，其中 $E_{\rm lin}$ 是对折弧角修正量 $x,y$ 求以下最小值
$$
\min_{\,2u^2x/\alpha+2v^2y/\beta\ge Q-r}
\max\left\{g_1|x|,\ g_2|y|,\
g_3\frac{|\Delta+q\sin\alpha\,x+p\sin\beta\,y|}{\sin\gamma}\right\}.
$$

尖点估计给出 $\kappa=o(1)$、$\gamma\sim\sqrt{\alpha^2+\beta^2}$ 和 $B=o(\min(\alpha,\beta))$，均一致成立。由 $\Delta<\min(1-p,1-q)$ 还有 $\kappa=O(\min(\alpha,\beta)/\max(\alpha,\beta))$。谱实现条件给出 $(Q-r)_+\le 2\kappa|uv|$，而 $2|uv|\le S\sqrt{\alpha\beta}$，故 $R\le\kappa\sqrt{\alpha\beta}=o(\min(\alpha,\beta))$。

角度作 $O(U)$ 的改动时，第一残差满足精确公式
$$
u(\alpha+x)=u\frac{\sin\alpha}{\sin(\alpha+x)}
+b\frac{\cos\alpha-\cos(\alpha+x)}{\sin(\alpha+x)}.
$$
第二残差有相同公式。第一项中的正弦比为 $1-x/\alpha+o(|x|/\alpha)$，第二项为 $O(|x|)$。于是 $Q'-Q=-2u^2x/\alpha-2v^2y/\beta+o(US)+O(U)$。将直角关系 $\cos(\gamma+z)=\cos(\alpha+x)\cos(\beta+y)$ 展开，得到直弧角修正量 $z=(\Delta+q\sin\alpha\,x+p\sin\beta\,y)/\sin\gamma+o(U)$。因为 $U=o(\min(\alpha,\beta))$ 且 $\gamma\asymp\alpha+\beta$，余项 $O(U^2/\sin\gamma)$ 为 $o(U)$。

对高度为 $h,k$、开角为 $\theta$ 的短弧，以 $z\in[0,1]$ 作归一化法向角参数。大圆插值高度为 $[h\sin((1-z)\theta)+k\sin(z\theta)]/\sin\theta$。其高度与线性插值相差 $O(\theta^2)$，在法向角时间中的导数为 $(k-h)/\theta+O(\theta)$。固定端点后，高度对 $\theta$ 的偏导是 $O(\theta)$，而 $\theta\partial_\theta\dot h=-(k-h)/\theta+O(\theta)$。将这些式子代入之前的逆 Gauss 速度公式并对 $\theta\int_0^1 V\,dz$ 求导，速度和 $\theta\partial_\theta V$ 中的主项坡度平方相消，得到 $dL_i/d\theta_i=g_i+o(1)$。由于速度在紧正则带内有正下界，且所有端点高度差为 $O(\alpha+\beta+\gamma)$，该式在原始角度的 $O(U)$ 邻域内一致。

若 $Q\le r$，保留两段折弧，仅修正直弧即可用 $O(B)$ 的代价实现直角关系。若 $Q>r$，则 $S\ge r/\max(\alpha,\beta)$。同时增大两折弧角 $R$ 使 $Q$ 减少 $(2+o(1))RS$，得到代价 $O(U)$ 的可行拼接。反过来，代价为 $e=O(U)$ 的候选，其弧长趋于零。任一弧从端点出发，至少一段固定长度的法向角区间内仍在较大的紧正则带中，或在此之前终止。由于该区间速度有正下界，候选开角也必趋于零。由长度的正导数下界，候选角度与原角度之差为 $O(e)$。直角关系给出 $\Delta\lesssim e(\alpha+\beta+\gamma)$。当 $Q>r$ 时，按实际扰动大小 $O(e)$ 展开残差公式，得到 $Q-r\lesssim eS$。故 $E\asymp U$。

线性规划也有 $O(U)$ 的可行候选，可在 $Q>r$ 时取 $(R,R)$，其余取 $(0,0)$。对任一代价 $O(U)$ 的候选，精确约束与线性约束相差 $o(US)+O(U)$。若 $Q\ge r/2$，则 $S$ 一致趋于无穷大，可将两个角同时增加 $o(U)$，在精确和线性可行集之间转换。若 $Q<r/2$，两约束均有余量。目标函数的改变量为 $o(U)$，故得到首项公式。若 $r-Q$ 有固定正下界，线性约束不活跃，最优三项长度修正的符号为 $(-,-,+)$，且
$$
E\sim\frac{\Delta}{\sin\gamma/g_3+q\sin\alpha/g_1+p\sin\beta/g_2}.
$$

第二尺度可超过第一尺度任意倍。沿 $\alpha/\beta=\xi\to0$ 的区间对，令 $U_1=\sqrt\xi$、$U_2=\sqrt{1-\xi}$、$F=1+\kappa U_1U_2$，并指定 $b=0$、$a=\sqrt F\,U_1\sin\alpha$、$c=\sqrt F\,U_2\sin\beta$。这些高度都趋于零。由 $\kappa=O(\xi)$ 和 $U_1U_2\sim\sqrt\xi$，得 $F(1-2\kappa U_1U_2)<1-\kappa^2$，故谱构型虚部满秩。此时 $Q=F$、$S=F(2-\xi)/\beta$，从而 $R\sim\kappa\sqrt{\alpha\beta}/2$，而 $B\sim\kappa\alpha/2$。

### 等长谱区间的精确切换

取 $t=s$、$\alpha=\beta=\theta$，并指定 $b=0$、$a=c=\sin\theta\sqrt{(1+\lambda\kappa)/2}$，其中 $\lambda\le1$ 有界。谱三角形可实现，且当 $\lambda<1$ 时虚部满秩。令 $G(x)=\arccos(\cos^2 x)$，记高度 $(0,a)$ 与开角 $x$ 的实际弧长为 $A(x)$，高度 $(a,a)$ 与开角 $y$ 的实际弧长为 $J(y)$。在 $(G^{-1}(\gamma),\theta)$ 内存在唯一 $x_*$ 使
$$
A(\theta)-A(x_*)=J(G(x_*))-J(\gamma).
$$
在区间下端右侧为零，在上端左侧为零，两弧长函数均严格递增。该区间内折弧可实现，因为 $G^{-1}(\gamma)\sim\theta>\arcsin a\sim\theta/\sqrt2$。若某候选的弧长误差小于这个平衡值，则两折弧角均须大于 $x_*$，直弧角须小于 $G(x_*)$，与余弦乘积关系矛盾。可行时，此平衡角即给出唯一最优角度三元组。

记 $x_{\min}=\arcsin\sqrt{2a^2}$。任一可行锐角直角拼接的折弧角 $x,y$ 须满足 $a^2/\sin^2x+a^2/\sin^2y\le1$。写 $X=\sin^2x$、$Y=\sin^2y$，于是 $X+Y\ge4a^2$ 且 $(1-X)(1-Y)\le(1-2a^2)^2$。故最小可行直弧角为 $G(x_{\min})$，仅由 $x=y=x_{\min}$ 达到。当 $x_*<x_{\min}\le\theta$ 时，由单调性和 $x_*$ 的平衡式，直弧在 $x_{\min}$ 处的增量大于折弧减量。当 $x_{\min}>\theta$ 时，直弧增量在 $\theta$ 处已为正。它对等长折弧角的导数趋于 $\sqrt2\,\rho_0$，而折弧增量的导数趋于 $g_0=\rho_0^2/\sqrt{(\rho_0^2+1/2)/2}<\rho_0$，其中 $\rho_0=1/\sqrt2-1/2$。因此在此情形直弧增量也占主导。两折弧的精确最优角度均为 $x_{\rm opt}=\max(x_*,x_{\min})$，误差为 $E=J(G(x_{\rm opt}))-J(\gamma)$。

对余弦差 $\Delta=\kappa\sin^2\theta$ 使用中值定理，得 $G(\theta)-\gamma\sim\kappa\theta/\sqrt2$。由局部弧长导数得 $(g_0+\sqrt2\rho_0)(\theta-x_*)\sim\rho_0\kappa\theta/\sqrt2$。此外 $x_{\min}-\theta=(\lambda/2+o(1))\kappa\theta$。有限尺度的切换点为 $(\sin^2 x_*/\sin^2\theta-1)/\kappa$，极限阈值为 $\lambda_*=-2/(2+\sqrt2g_0/\rho_0)$。最优误差满足
$$
\frac{E}{\kappa\theta}
=\frac{\rho_0}{\sqrt2}\max\left\{\frac{g_0}{g_0+\sqrt2\rho_0},1+\lambda\right\}+o(1).
$$
当最小可行直弧角约束起作用时，拟合三点的虚部 Gram 矩阵秩为二。

取正虚部定向时，谱三点和拟合三点的体积分别为
$$
D=\sin^2\theta\sqrt{(1-\lambda)\kappa(1-\kappa)},\qquad
D_*=\sin x_{\rm opt}\sqrt{\sin^2x_{\rm opt}-2a^2}.
$$
用虚部单位方向作 Bloch 向量，比较校准至 $\pi/2$ 的端口读数。两次实验的虚部模长乘积和 Bargmann 模均趋于一。因此对固定的 $\lambda<1$，端口概率差为
$$
\frac{\theta^2\sqrt\kappa}{8}
\left(\sqrt{1-\lambda}-\sqrt{(\lambda_*-\lambda)_+}+o(1)\right).
$$
括号中首项系数为正。当 $t=s=H$ 时，在该切换附近的端口概率差为 $H\sqrt{\log(1/H)}$ 量级。

## 短区间完整 RH 谱 Gram 三元组的精确原生实现

`ARGUED` 使用完整 RH 谱平移定理中的 $K$、$M$ 及三个重叠 $p=K(t)/M$、$q=K(s)/M$、$d=K(t+s)/M$。对一切充分短的严格正区间对 $t,s$，可由同一套全局复合的两字原生门及对应直达门精确实现完整谱三顶点 Gram 矩阵。初始准备随 $(t,s)$ 变化。在规范族内，按独立标量符号及整体虚部符号取商后恰有两个准备，两者均允许使用同一个正则物理配准。结论对任意悬殊的正区间长度一致成立。

### 广义规范逆准备

该精确实现的充分条件为
$$
0<p,q,d<1,\qquad p+q-1<d<\min(p,q).
$$
使用规范顶点 $U=(w,x,y,z)$、$V=(w,z,x,y)$、$W=(w,y,-z,-x)$ 及其普通有符号点积 $p,q,d$。前述精确代数纤维计算可扩展至乘积约束之外。令
$$
\alpha=(p-d)/2,\qquad \beta=(q-d)/2,\qquad c=(p+q)/2,\qquad \tau=yz.
$$
三个点积恒等式给出
$$
xy=\tau-\beta,\qquad xz=\alpha-\tau,\qquad yz=\tau,\qquad w^2=c-\tau.
$$
这里 $\alpha,\beta>0$，故 $y,z$ 非零。若 $p\ne q$，则 $\alpha\ne\beta$ 且 $x$ 也非零。逆平方与单位范数方程为
$$
x^2=\frac{(\tau-\beta)(\alpha-\tau)}{\tau},\quad
y^2=\frac{\tau(\tau-\beta)}{\alpha-\tau},\quad
z^2=\frac{\tau(\alpha-\tau)}{\tau-\beta},
$$
$$
S(\tau)=c-\tau+\frac{(\tau-\beta)(\alpha-\tau)}{\tau}
+\frac{\tau(\tau-\beta)}{\alpha-\tau}
+\frac{\tau(\alpha-\tau)}{\tau-\beta}=1.
$$
令 $a=\max(\alpha,\beta)$、$b=\min(\alpha,\beta)$，正乘积区间为 $b<\tau<a$。由 $c-\alpha=(q+d)/2$ 和 $c-\beta=(p+d)/2$ 得 $c>a$。在此区间，范数式为
$$
S_+(\tau)=c+a+b-4\tau-\frac{ab}{\tau}
+\frac{a(a-b)}{a-\tau}+\frac{b(a-b)}{\tau-b}.
$$
两端均发散至 $+\infty$，其二阶导数满足
$$
S_+''(\tau)=-\frac{2ab}{\tau^3}
+\frac{2a(a-b)}{(a-\tau)^3}
+\frac{2b(a-b)}{(\tau-b)^3}>0.
$$
实际上 $(\tau-b)/\tau<(a-b)/a<1$，取三次方即知末项大于首个负项的绝对值。在中点有
$$
S_+((a+b)/2)=c+\frac{a^2+b^2}{a+b}<c+a<1.
$$
例如 $p>q$ 时 $a=\alpha$，由 $d$ 的假设下界得 $c+a=p+(q-d)/2<(1+p)/2<1$。交换 $p,q$ 即覆盖另一种顺序。因此存在恰好两个正乘积单根，分布在唯一最小值两侧。每个根均给出一个单位法向量。由逆平方取 $y>0$，置 $x=(\tau-\beta)/y$、$z=\tau/y$、$w=\sqrt{c-\tau}$，其乘积精确恢复 $p,q,d$。

当 $p=q=P$ 时，记 $a=(P-d)/2>0$。正乘积蕴含 $y+z\ne0$，故 $x(y+z)=0$ 要求 $x=0$ 且 $\tau=a$。剩余方程为
$$
w^2=P-a,\qquad y^2+z^2=1-P+a,\qquad yz=a.
$$
因为 $P>a$ 且由 $P+a<1$ 得 $1-P+a>2a$，故 $y^2,z^2$ 是和为 $1-P+a$、积为 $a^2$ 的二次方程两个不同的正根。两种赋值在相同符号约定下恰给出两个正乘积准备。

### 短 RH 区间中负乘积分支的排除

短区间 RH 尖点定理一致给出 $pq<d<\min(p,q)$，故满足上述充分条件。记 $\kappa=1+d-p-q>0$。尖点精确消去式为
$$
M\kappa=E(t,s)+R(t+s)-R(t)-R(s).
$$
由熵上界 $E(t,s)\le(\log2)\sqrt{ts}$ 及混合余项界 $|R(t+s)-R(t)-R(s)|\le4ts$ 得 $\kappa=O(\sqrt{ts})$，且该界一致成立。再记 $h=t+s$。当 $h$ 充分小时，已有导数关系给出固定常数 $B_0$ 下的界
$$
-K'(u)\ge \tfrac12\log(1/h)-B_0\qquad(0<u\le h)
$$
（当 $h\le1/8$ 时可取 $B_0=1+|c_0|$）。分别在 $[t,t+s]$ 与 $[s,s+t]$ 上积分，得
$$
\alpha\ge\frac{s}{2M}\bigl[\tfrac12\log(1/h)-B_0\bigr],\qquad
\beta\ge\frac{t}{2M}\bigl[\tfrac12\log(1/h)-B_0\bigr].
$$
因此 $t+s\downarrow0$ 时 $\kappa/\sqrt{\alpha\beta}\to0$，对所有正的 $(t,s)$ 一致成立。

在负乘积分支 $\tau=-r<0$ 上，同一规范逆式的单位范数方程变为
$$
S_-(r)=c+\alpha+\beta+4r+\frac{\alpha\beta}{r}
+\frac{(\alpha-\beta)^2 r}{(r+\alpha)(r+\beta)}.
$$
由于 $c+\alpha+\beta=p+q-d=1-\kappa$，算术几何平均不等式给出
$$
S_-(r)\ge1-\kappa+4\sqrt{\alpha\beta}>1
$$
当 $h$ 充分小时对一切 $r>0$ 成立。当 $\alpha=\beta$ 时公式仍适用，因为 $\tau<0$ 保证逆式所有分母非零。因此整个负乘积分支被排除。结合 $yz\ne0$ 及正乘积分支的根数，得到所述恰有两个准备的结论。

### 具有正则物理弧的固定配准门序列

对任一正乘积准备，使用固定单位左配准 $L_{\bar i}:Q\mapsto\bar i Q$，所得顶点为
$$
A=(x,-w,z,-y),\qquad B=(z,-w,y,-x),\qquad C=(y,-w,-x,z).
$$
采用原始六素数地址约定（对应素数存在表示正号），其精确门关系为
$$
2002(A)=B,\qquad 55(B)=C,\qquad 770(A)=C.
$$
第一门的左右因子分别为 $(1+i-j-k)/2$ 与 $(1+i+j+k)/2$。第二门的左右因子分别为 $(1-i-j+k)/2$ 与 $(1-i+j-k)/2$。其有序乘积正是直达门的因子 $(1+i-j+k)/2$ 与 $(1+i+j-k)/2$。故这些等式对每个四元数均成立为有符号算子复合，特别适用于所准备的法向量。左乘 $\bar i$ 保持全部点积。

短 RH 区间正方形内虚部平方范数满足
$$
m^2=x^2+y^2+z^2=1-c+\tau\le1-c+\max(\alpha,\beta)\longrightarrow0
$$
且一致成立。配准顶点的物理标量高度分别为 $x,z,y$，其绝对值均不超过 $m$。对正重叠 $o$ 的边，以归一化仿射弦参数化其法向量短弧。在 $0\le\lambda\le1$ 处的高度绝对值有界
$$
\left|\frac{(1-\lambda)a_0+\lambda b_0}{\sqrt{1-2(1-o)\lambda(1-\lambda)}}\right|
\le\sqrt{2}\,m
$$
其中 $a_0,b_0$ 为该边两端高度。因而在充分短的正区间内，高度平方至多 $2m^2<1/2$。三条规定的逆 Gauss 弧在同一个固定配准下均严格正则，构成有效锐角物理边。$A,B,C$ 与原来三个 Hilbert 谱顶点的 Gram 矩阵完全相等，因此对每一组此类三元组，其张成空间之间的线性对应给出实等距映射。

这里的端点门恒等式与准备无关，全局成立。乘法重置对数钟的等时条件还要求 $d=pq$，而完整 RH 谱 Gram 数据满足 $d>pq$。这一精确实现把差异定位于时钟复合规则。上述结论适用于指定三顶点测试中的实单位法向量准备，整个谱轨道的实现仍是另一个问题。

### 保持三个谱高度时的原生直角拼接障碍

取等长的短 RH 谱区间 $t=s=H$。对门 $2002$、$55$ 和 $770$ 使用已给出的固定挂载 $L_{\bar i}$。两种标准制备都满足 $x=0$ 和 $y,z>0$，有序高度为 $(0,z,y)$。令 $e=1-p$、$\nu=(1+d-2p)/e$。逆制备公式给出
$$
y^2+z^2=\frac{e(3-\nu)}2,\qquad
yz=\frac{e(1-\nu)}2,\qquad y^2-3yz+z^2=e\nu.
$$
随 $H\downarrow0$，有 $y/z\to(3\pm\sqrt5)/2$、$\nu\sim2\log2/\log(1/H)$ 和 $e\sim H\log(1/H)/(2M)$，因而 $e=o(\nu)$。

允许更换种子并使用原生门生成的全部 288 个有符号双侧 Hurwitz 作用。考虑恰有上述三个高度、两腿均为正且折弧总法向角至多为 $1/8$ 的三点。记其相邻重叠为 $p',q'$，直达重叠为 $d'$。对充分小的 $H$，在此类三点中，
$$
\min |d'-p'q'|=4z^2(y-z)^2\asymp e^2.
$$
因此在该角度范围内无法精确实现原生直角。连续逆 Gauss 几何中的固定高度直角拟合可使实际弧长误差趋于零。在复合原生模型中，任何保持这些高度的正则精确直角拼接，至少有一腿法向角大于 $1/16$。以趋于零的高度为起点，在初始一段固定小法向角上实际速度有正下界，故其实际弧长误差有与 $H$ 无关的正下界。

有限半径不动点界给出两个累积作用的公共单位不动点 $n$，种子到该轴的横向距离平方至多为 $(5/3)(1/8)^2$。择 $n$ 与种子点积为正。在切向坐标 $q=n(\sqrt{1-|v|^2}+v)$ 中，累积作用为四面体旋转 $A,B$。高度各异，故二者相异且均非恒等。若它们生成循环子群，该子群必为三阶，三对重叠为同一个 $o$。弦长界和高度差给出 $1-o\gtrsim e$，又因总角度受限，有 $d'-p'q'=o(1-o)\gtrsim e$。 [统一有限半径不动点界](appendix-a-two-coarsenings-clock-and-frame.md#ou-native-stabilizer-plane-bound)

若生成的子群非循环，它包含 Klein 四元子群，其提升为 $Q_8$。因此 $n$ 属于二元八面体正规化子。由半径界，种子到 $n$ 的距离小于 $\sqrt{(10/3)(1/8)^2}<1/2$。种子高度为零，且二元八面体单位的非零实部绝对值至少为 $1/2$，所以 $n$ 是纯虚单位。切向高度行是 $-(\operatorname{Im}n)^{\mathsf T}$。在四面体共轭下，其代表为 $m=(1,0,0)$ 和 $m=(1,1,0)/\sqrt2$，两类轨道分别有六行和十二行。

将 $m,mA,mB$ 叠为矩阵。若三行相关，除去共同尺度后，有理行关系至少在后两行之一上有非零系数。这会迫使 $y$ 或 $z$ 为零，或 $y/z$ 等于某个固定有理数。由于候选有限，而比值极限无理，充分小的 $H$ 可排除这些情形。若矩阵可逆，$v$ 由 $(0,z,y)$ 线性决定。记
$$
a'=\tfrac12|(I-A)v|^2,\qquad
b'=\tfrac12|(B-A)v|^2,\qquad
c'=\tfrac12|(B-I)v|^2.
$$
三者都是 $y,z$ 的有理齐次二次式。第二种高度行的因子 $1/\sqrt2$ 使弦长平方多出因子 $2$。有符号缺陷为 $P-a'b'$，其中 $P=a'+b'-c'$。

若 $P$ 在极限斜率处非零，缺陷绝对值与 $e$ 同阶。若非零的 $P$ 在该斜率处消失，由斜率多项式的不可约性，$P$ 必为 $y^2-3yz+z^2$ 的有理倍数，缺陷与 $e\nu$ 同阶。最后，若 $P\equiv0$，缺陷为 $-a'b'$。精确复演对每种高度行检查了 110 对相异的非恒等四面体旋转。

| 切向高度行 | 行相关 | 极限斜率处非零 | 斜率多项式的非零倍数 | 零多项式 |
| --- | ---: | ---: | ---: | ---: |
| $(1,0,0)$ | 78 | 24 | 8 | 0 |
| $(1,1,0)/\sqrt2$ | 46 | 60 | 0 | 4 |

零多项式的四种情形均有 $a'=2z^2$ 和 $b'=2(y-z)^2$。由高度方程解得 $v=O(\sqrt e)$，可取基于 $n$ 的正标量分量构成单位种子。因为 $n$ 正规化 Hurwitz 单位群，各四面体旋转均可由有符号双侧原生作用实现。这些候选位于腰面附近，弧正则且角度趋零，达到所述最小绝对缺陷。

### 精确原生直角所需的最小高度改变量

在相同的短角度范围内，允许改变三个高度，并以绝对改变量的最大值为代价。复合原生模型中，实现精确直角的最小高度改变量为
$$
(1+o(1))\frac{2z^2(y-z)^2}{y}
\sim\frac{e^{3/2}}{\sqrt2\,T^{3/2}},\qquad
T=\lim_{H\downarrow0}y/z .
$$
当改变量为 $O(e^{3/2})$ 时，公共不动点的分类仍然适用。相关高度行的有理关系已在原高度处留下 $\sqrt e$ 量级的误差，故仍不可行。满秩高度行的弦二次式只改变 $O(e^2)$，所以原缺陷为 $e$ 或 $e\nu$ 量级的情形也不能达到零。循环情形仍具有相同的三个重叠和正缺陷。

对余下四种情形，记修正后的高度为 $(h,Z,Y)$。精确复演给出
$$
a'=2(h^2+hZ+Z^2),\qquad
b'=2(h^2-hY+hZ+(Y-Z)^2),\qquad P=2h(h+Y).
$$
固定 $Z=z,Y=y$。在 $h=O(e^{3/2})$ 内，$P-a'b'$ 对 $h$ 的导数为 $2y(1+o(1))$，在零处取值 $-4z^2(y-z)^2$，故有同阶的正根。满秩高度方程将该根实现为两段正的短弧。反过来，任一高度改变量为 $O(e^{3/2})$ 的精确直角必满足 $2hy=(1+o(1))4z^2(y-z)^2$，仅第一站的高度改变量就达到该下界。由 $z^2\sim e/(2T)$ 和 $(y-z)^2\sim e/2$ 得到所述常数。此时第一腿亏量仍为 $e/T$ 的首项，所以第一腿法向角和原谱角的差为 $(|T^{-1/2}-1|+o(1))\sqrt{2e}$。

### 三条边分别使用单个原生门

仍取相同的短角度范围，并要求两段折弧和直弧分别使用 64 门中的一个。固定公共不动点的单门在切向坐标上是三分之一转，因为其 Hurwitz 因子的实部为 $1/2$。在四面体群对 Klein 四元子群的商群 $A_4/V_4$ 中，$A,B$ 的类必须非零且互异，因为第二段折弧作用为 $BA^{-1}$。反过来，在二元八面体不动点，每个三分之一转都可实现为单门。取实部为 $1/2$ 的右 Hurwitz 因子，并由不动点共轭得到具有相同实部的左因子，即可实现有符号作用。

每种高度行有 32 对候选。坐标高度行中，24 对的 $P$ 在极限斜率处非零，八对的 $P=y^2-3yz+z^2$。面对角高度行中，16 对的高度行相关，另 16 对的 $P$ 在极限斜率处非零。因此严格保持三个高度时，三条边均为单门的最小绝对缺陷为 $e\nu-e^2$，等于原谱缺陷。八种达到最小的情形都有 $a'=b'=e$。

这八种情形的完整公式为
$$
P=h^2+h(Y-Z)+Y^2-3YZ+Z^2,\qquad
a'=h^2-h(Y+Z)+Y^2-YZ+Z^2,\qquad
b'=h^2+h(Y+Z)+Y^2-YZ+Z^2.
$$
在原高度处，$P$ 对 $(h,Z,Y)$ 的梯度为 $(y-z,2z-3y,2y-3z)$。由斜率极限和 $(y-z)^2\sim e/2$，其 $\ell^1$ 范数为 $(3\sqrt2+o(1))\sqrt e$。最大高度改变量为 $O(\sqrt e\,\nu)$ 时，$P$ 的改变等于梯度与改变量的内积加 $O(e\nu^2)$，而 $a'b'=O(e^2)=o(e\nu)$。相关行仍不相容，极限处非零的多项式仍给出 $e$ 量级的缺陷。由梯度范数可知最小最大高度改变量为
$$
(1+o(1))\frac{\sqrt e\,\nu}{3\sqrt2}.
$$
要达到此常数，沿梯度各坐标符号的反方向改变三个高度。初始缺陷为正，沿该方向移动到上述首项的任意固定倍数大于一时，缺陷变负。由此得到精确根。满秩高度方程实现该根，且 $a',b'\sim e$，三条边都是正则锐角单门弧。

### 任意固定谱区间比的原生障碍

令 $t=\lambda s$，固定 $\lambda>0$ 并使 $s\downarrow0$。沿用固定挂载的标准制备，三个高度为 $(x,z,y)$。相邻谱亏量 $a=1-p,b=1-q$ 和弦内积 $N=1+d-p-q$ 满足
$$
a=x^2-xy-xz+y^2-yz+z^2,\qquad b=x^2+xy+xz+y^2-yz+z^2,
$$
$$
N=x^2+xy-xz+y^2-3yz+z^2.
$$
三个高度与 $\sqrt{s\log(1/s)}$ 同阶，此处指三维向量的范数。弦恒等式给出下界，标准制备的范数估计给出上界。谱核的尖点展开给出 $a/b\to\lambda$ 和 $N/b\to0$。故任何极限方向都位于 $N=0$ 且 $a,b>0$ 的部分。

写 $X=x-z,Y=y-z$，则 $N=X^2+XY+Y^2+2Xz$。在该圆锥上，若 $X=0$，则 $Y=0$ 并有 $a=0$。其余方向可用 $k=Y/X$ 表示为
$$
[x:y:z]=[k^2+k-1:k^2-k+1:k^2+k+1],\qquad
\lambda=\frac{k^2-k+1}{k^2(k^2+k+1)},\quad k\ne0.
$$
对每个正比值，极限方向有限。

沿用总法向角至多 $1/8$ 的有限不动点归约，循环作用不能给出三个相异的正短弧直角。非循环作用的两类高度行仍可归约到坐标行和面对角行。相关高度行要求 $(x,z,y)$ 满足非零有理线性关系。独立高度行给出有理齐次二次式 $P$，它是候选两条相邻弦的内积。若 $P$ 与 $N$ 成非零比例，则 $|P|\asymp s$，超过两腿亏量乘积的 $O(s^2\log^2(1/s))$。若 $P$ 恒为零，正腿亏量的乘积也排除直角。其余相关线性式或二次式在圆锥上的零点有限，因为 $N$ 是非退化不可约二次式。由此，除有限个代数比值外，固定高度原生障碍直接成立。

对两类高度行中的 110 对有序非恒等旋转分别作精确消元。相关行取左零空间关系的最大公因式，满秩行取 $P$。代入圆锥参数并去掉 $ab=0$ 的因子，再与 $a-\lambda b$ 求结式。可能的例外只落在下列不可约因子的正实根上。

- $\lambda-3$、$3\lambda-1$、$\lambda-1$。
- $\lambda^3-6\lambda^2+5\lambda-4$、$\lambda^3-8\lambda^2+55\lambda-12$、$4\lambda^3-44\lambda^2+129\lambda-52$。
- $3\lambda^3-16\lambda^2+265\lambda-400$、$\lambda^3-9\lambda^2+77\lambda-52$、$3\lambda^2-19\lambda+3$。
- $4\lambda^3-9\lambda^2+5\lambda-1$、$\lambda^2-7\lambda+1$、$4\lambda^3-5\lambda^2+18\lambda-4$、$112\lambda^3+\lambda^2+7\lambda-3$。

在每个极限方向附近，$(a/b,N/b)$ 是解析坐标。沿圆锥，$a/b$ 对 $k$ 的导数为 $-2(k^4-k^3+k^2+k+1)/[k^3(k^2+k+1)^2]$，分子中的四次式等于 $(k^2-k/2)^2+3k^2/4+k+1>0$。横截方向上的 $N/b$ 微分也非零。对代数比值可择坐标图 $x-z=-2$，在极限点处，坐标变换及解析逆的 Taylor 系数均为代数数。

记 $\ell=\log(1/s)$。完整谱核的下一阶给出
$$
(a/b,N/b)=(\lambda,0)+
\ell^{-1}(-\lambda\log\lambda,(1+\lambda)\log(1+\lambda)-\lambda\log\lambda)
+O(\ell^{-2}).
$$
当 $\lambda$ 为上述候选且 $\lambda\ne1$ 时，$\lambda$ 与 $1+\lambda$ 乘法无关。对多数因子，两个绝对域范数的素数赋值向量线性无关，精确复演可直接核验。非整的代数数 $\lambda$ 至少有一个有限赋值为负，在该处 $1+\lambda$ 有同一赋值。因此任意乘法关系必须取相反指数，而 $\lambda/(1+\lambda)\in(0,1)$。对 $\lambda^2-7\lambda+1$，两个范数为 $1,9$，后者迫使 $1+\lambda$ 的指数为零。对剩余的 $\lambda^3-6\lambda^2+5\lambda-4$，范数为 $4,16$，关系将迫使 $1+\lambda=\lambda^2$，与三次不可约性矛盾。由 Gelfond–Schneider 定理，$\log(1+\lambda)/\log\lambda$ 为超越数。因此上式首项方向的斜率也是超越数。

把任一非零有理线性高度关系或二次弦内积写入上述解析坐标。其首个非零齐次 Taylor 项的系数为代数数。由于首项方向的第一分量非零且斜率超越，该齐次式在此方向上非零。因此每个这样的坐标表达式绝对值都与 $\ell^{-j}$ 同阶，其中 $j$ 为某个固定非负整数。恢复尺度后，相关行的线性关系仍为非零。满秩情形中，二次式为 $s\ell^{1-j}$ 量级，超过两腿亏量乘积的 $s^2\ell^2$ 量级。结合已单独证明的等长情形，对任意固定 $\lambda>0$ 都排除了保持三个标准谱高度的短原生直角拼接。成立阈值可依赖于 $\lambda$。

### 区间比变化时的精确单门拟合

允许区间比随 $s$ 变化。在 $\lambda_0=1/3$ 的极限方向 $[x:y:z]=[1:1:3]$ 附近，取纯虚不动点 $n=-i$ 及切向种子 $(x,y,-z)$。两个累积作用分别为 $(v_1,v_2,v_3)\mapsto(-v_3,-v_1,v_2)$ 和 $(v_1,v_2,v_3)\mapsto(v_2,v_3,v_1)$。所得三点的高度恰为 $(x,z,y)$。两个累积作用及两个旋转后顶点之间的作用都是三分之一转。按六素数地址约定，折弧依次用门 $210$、$55$，直弧用门 $15$。

此候选的相邻弦内积为 $P=x^2+xy-3xz+y^2-yz+z^2$。用坐标 $(a/b,N/b)$ 在 $(1/3,0)$ 附近展开，
$$
\frac{P}{b}=\frac32\left(\frac ab-\frac13\right)-\frac12\frac Nb
+O\left(\left|\frac ab-\frac13\right|^2+\left|\frac Nb\right|^2\right).
$$
可用 $(x,y,z)=(k^2+k-1,k^2-k+1,k^2+k+1)-n_0(1,1,1)/4$ 核算。其中极限点为 $k=1,n_0=0$，$N=n_0$，候选两个亏量除以 $b$ 后分别趋于 $1$ 与 $1/3$。

令 $\lambda(s)=1/3+c/\ell$，其中 $\ell=\log(1/s)$。当 $c_*=(8\log2-6\log3)/9$ 时，$P/b$ 的 $\ell^{-1}$ 系数消失。候选两亏量的乘积除以 $b$ 后为 $O(b)=o(\ell^{-1})$。对任意固定 $\delta>0$，取 $c_*-\delta$ 与 $c_*+\delta$，充分小的 $s$ 下精确直角缺陷异号。局部解析坐标逆在 $[1:1:3]$ 附近选出随 $\lambda$ 连续变化的正乘积制备。由介值定理，存在精确保留三个高度的单门直角拼接，其区间比满足
$$
\frac{t}{s}=\frac13+\frac{8\log2-6\log3}{9\log(1/s)}
+o\!\left(\frac1{\log(1/s)}\right).
$$
两段折弧的法向角都为正并趋于零。端点高度也趋于零，故充分小的 $s$ 下三条弧均为正则弧。

## 随机格点对短 RH Gram 轨道的精确原始门实现

`ARGUED / CERT` 采用完整校正 RH 核 $K$、质量 $M=K(0)>0$ 与亏损 $U=M-K$。固定版本局部尖点在充分短的正区间内给出 $U'>0$、$K''=1/(2x)+R''(x)>0$ 及 $|R''|\le4$。固定此区间内的跨度 $H>0$，使 $U(H)/M<2/3$。选取平方振幅 $U(H)/M\le\lambda<2/3$。

令 $n=(i+j+k)/\sqrt3$、$r=(1+i+j+k)/2$、$v_0=(i-j)/\sqrt2$，并令 $v_j=\operatorname{Ad}(r)^jv_0$，其中 $j=0,1,2$。三个单位四元数为

$$q_j=n\bigl(\sqrt{1-\lambda}+\sqrt\lambda\,v_j\bigr).$$

由 $n\cdot v_j=0$ 知其标量坐标均为零。循环坐标置换给出 $i\ne j$ 时的 $v_i\cdot v_j=-1/2$，故标签相同时的带符号重叠为 $1$，不同时为 $1-3\lambda/2\in(0,1)$。因子 $(r,r)$ 与 $(\bar r,\bar r)$ 的对角双侧门对应原始六素因子地址 $30030$ 与 $1$，二者固定 $n$ 并沿两个循环方向移动三个标签。故每次标签改变恰需一个原始字母。该操作的指定短弧上标量高度始终为零，弧为急角且严格正则，实际长度为 $(1/\sqrt2-1/2)\arccos(1-3\lambda/2)$。复演 `rh-native-random-grid-realization.py` 验证精确四元数等式、全部转移和两两重叠。[原始地址](lean:D5/S3/Quantum/AURICOmega/HurwitzPrimeRegisterSplice.address)

对于格点宽度 $a\in(0,H]$，取均匀随机平移 $S\in[0,1)$，再独立取标签序列 $(Z_k)_{k\in\mathbb Z}$，其每个标签独立均匀地分布于 $\{0,1,2\}$。使用右连续轨迹

$$q(t)=q_{Z_{\lfloor t/a+S\rfloor}},\qquad 0\le t\le H.$$

相距 $x$ 的两个确定站落在同一格点单元内的概率为 $(1-x/a)_+$。若落在不同单元内，标签不一致的条件概率为 $2/3$，故

$$\mathbb E[1-\langle q(t),q(s)\rangle\mid a]=\lambda\min(|t-s|/a,1).$$

对 $U'(t)=U'(H)+\int_t^H K''(a)\,da$ 积分，并用 Tonelli 定理，得到

$$U(x)=xU'(H)+\int_0^H\min(x,a)K''(a)\,da,\qquad 0\le x\le H.$$

由于 $aK''(a)=1/2+O(a)$，积分有限。在 $(0,H)$ 上以密度 $aK''(a)/(M\lambda)$ 抽取格点宽度，并在 $H$ 处设质量 $HU'(H)/(M\lambda)$ 的原子。总质量为 $U(H)/(M\lambda)\le1$，剩余概率赋予恒定于一个载体状态的轨迹。所有站使用同一个概率空间，每个格点样本保留同一个随机宽度、平移及完整标签序列。可数指标的 floor 标签映射可测。在此概率空间取期望，得到精确恒等式

$$\mathbb E\langle q(t),q(s)\rangle=K(t-s)/M,\qquad t,s\in[0,H].$$

因为每个格点样本的宽度为正，或其轨迹恒定，所以每个样本均只使用有限个原始门。每个随机向量 $q(t)$ 为共同概率空间上取值于 $\mathbb R^4$ 的 $L^2$ 单位元素。将前述完整 RH 谱平移向量的有限线性组合映射至这些 $q(t)$ 的相应组合，保持 Gram 矩阵，故延拓为两个闭线性张成空间之间的实 Hilbert 等距映射。格点构造在站的对数时间标签上作瞬时原始门操作，并将每次操作对应的物理短弧长度作为独立数据保留。

对于 $0<\eta<H$，移除宽度 $a<\eta$ 并将其质量移至恒定轨迹。所得 Gram 误差非负，在距离 $x$ 处恰为 $M^{-1}\int_0^\eta\min(x,a)K''(a)\,da$。最大误差在 $x\ge\eta$ 时达到，即

$$\delta(\eta)=M^{-1}\int_0^\eta aK''(a)\,da=\frac{U(\eta)-\eta U'(\eta)}M,\qquad \left|\delta(\eta)-\frac{\eta}{2M}\right|\le\frac{2\eta^2}M.$$

第二个等式使用分部积分与 $xU'(x)\to0$。由 $K''>0$ 知其为 $\eta$ 的严格递增连续函数。对宽度 $a$，$(0,H]$ 内的单元边界期望数为 $H/a$。每个边界的标签改变概率为 $2/3$，故对截断宽度分布积分得到精确的门数期望

$$N_\eta=\frac{2H}{3M\lambda}\left[U'(H)+\int_\eta^H K''(a)\,da\right]=\frac{2H}{3M\lambda}U'(\eta).$$

由 $U'(\eta)\to\infty$ 知未截断精确模型的期望门数无限，尽管其样本门数几乎处处有限。对于固定的 $\lambda$，每次改变附着相同的正实际弧长，所以实际弧长之和的期望也无限。

## 任意急角原始门站轨迹的最优期望门数

`ARGUED` 记 $\mathcal N_H(\delta)$ 为如下轨迹律的期望原始急角门数下确界。轨迹律使用共同随机空间，轨迹可测且分段恒定，每个样本具有有限次门操作，允许一个跳变处包含多次操作，其期望带符号 Gram 条目在 $[0,H]^2$ 上以误差 $\delta$ 一致逼近 $K(t-s)/M$。记竞争样本的总门数为 $N$。在含 $j$ 次操作的任意区间 $(s,t]$ 内，端点亏损至多为 $j$。若 $j=0$ 则为零，若 $j=1$ 则急角性给出小于一，而若 $j\ge2$ 则任意带符号单位向量亏损至多为二。在等距 $n$ 区间分割上求和并取期望，得到普适下界

$$\mathbb EN\ge n[U(H/n)/M-\delta],\qquad n\in\mathbb N_{>0}.$$

对充分小的 $\delta$，取满足 $\delta(\eta)=\delta$ 的唯一 $\eta$。在实数 $n\ge1$ 上的连续函数 $g(n)=n[U(H/n)/M-\delta]$ 满足

$$g'(n)=\delta(H/n)-\delta,\qquad g''(n)=-\frac{(H/n)^2K''(H/n)}{Mn}.$$

其唯一最大值在 $n_*=H/\eta$ 处取得，值为 $g(n_*)=(H/M)U'(\eta)$。由显式尖点知在此点的单位邻域内 $g''=O_H(\eta^2)$。取最近的正整数，得 $\mathcal N_H(\delta)\ge(H/M)U'(\eta)-O_H(\eta^2)$。截断构造令 $\lambda$ 在急角范围内趋近 $2/3$，给出下确界的上界 $(H/M)U'(\eta)$。所以两界至多相差 $O_H(\delta^2)$，当 $H/\eta$ 为整数时恰好相等。

由于 $\eta=2M\delta+O(\delta^2)$ 且 $U'(\eta)=\tfrac12\log(1/\eta)-\tfrac12-c_0+O(\eta)$，最优期望门数具有精确渐近式

$$\mathcal N_H(\delta)=\frac{H}{2M}\left[\log\frac1{2M\delta}-1-2c_0\right]+O_H(\delta).$$

特别地，其尖锐对数系数为 $H/(2M)$。下界允许门操作和保留随机变量具有任意相关性。对于精确 Gram 数据，在普适下界中令 $n\to\infty$ 即知每个急角原始门轨迹律都具有无限期望门数。此随机实现及资源律采用保留的共同随机变量与站的对数时间指标，与确定性四站和五站阻碍形成补充。

### 精确平稳最优值

若竞争计数过程在实线上平稳且 $[0,H]$ 内期望门数有限，则其在任何区间上的期望计数测度与区间长度成比例。因此对任意 $x\in(0,H]$，单区间急角下界给出 $\mathbb EN\ge H[U(x)/M-\delta]/x$。当 $0<\delta<\delta(H)$ 时，该比值的导数为 $(\delta-\delta(x))/x^2$，故在 $x=\eta$ 处唯一最大，最大值为 $U'(\eta)/M$。均匀平移且在 $\mathbb Z$ 上保留完整独立标签序列的格点过程在 $\mathbb R$ 上平稳。时间平移只使平移变量模一变化，并按由该变量决定的整数重新编号标签，其条件分布保持不变。混合宽度及恒定轨迹也保持平稳。因此同一截断构造提供平稳类的上界下确界，当 $\delta\in(0,\delta(H))$ 时精确平稳下确界为 $HU'(\eta)/M$。

较大误差范围也有精确值。若 $\delta(H)\le\delta<U(H)/M$，相同比值在 $H$ 处最大。只需保留宽度 $H$ 的原子，使其质量为 $(U(H)/M-\delta)/\lambda$，剩余概率赋给恒定轨迹。其全跨度亏损为 $x[U(H)/M-\delta]/H$。由 $U'$ 递减且 $U'(H)/M\ge[U(H)/M-\delta]/H$，残差非负并在 $x=H$ 时递增至 $\delta$。令 $\lambda\uparrow2/3$，其期望计数趋于 $U(H)/M-\delta$。若 $\delta\ge U(H)/M$，恒定轨迹的计数为零。由此得到全部非负平稳误差容限下的下确界，当 $\delta=0$ 时期望无限。

### 尖锐截尾资源下界与重尾精确轨迹律

对于每个精确急角轨迹律，等距 $n$ 区间分割上的端点亏损之和同时不超过总门数 $N$ 与 $2n$。因此

$$\mathbb E\min(N,2n)\ge nU(H/n)/M\sim\frac{H}{2M}\log n.$$

这给出截尾期望门数的尖锐对数尺度下界。为在严格急角轨迹内达到该系数，允许平方振幅依赖抽取的格点宽度。在 $(0,H]$ 上取连续 $\lambda(a)$，使 $U(H)/M<\lambda(a)<2/3$ 且 $a\downarrow0$ 时 $\lambda(a)\to2/3$。在每个振幅使用相同的载体及均匀标签构造，以宽度密度 $aK''(a)/(M\lambda(a))$ 及 $H$ 处对应原子 $HU'(H)/(M\lambda(H))$ 作混合。由振幅界知总概率仍不超过一，每个条件亏损也抵消相同的 $\lambda(a)$ 因子。因此得到精确 Gram 数据且每个样本使用自身固定的一组三状态。宽度连续密度在零点趋于 $3/(4M)$。

在给定宽度 $a$ 及平移后，边界数为 $H/a+O(1)$，误差至多一。标签改变数是相邻独立均匀标签不一致指标之和，每项均值为 $2/3$。间隔至少为二的指标独立，故总方差为 $O(H/a+1)$。对固定 $b>0$ 令 $a=b/n$，当 $n\to\infty$ 时条件门数除以 $n$ 依概率趋于 $2H/(3b)$。事件 $N\ge n>1$ 必须有 $a\le H/(n-1)$，所以大 $n$ 时 $H$ 处原子没有贡献。作变量替换 $a=b/n$，宽度密度有界，积分支撑于 $b\le Hn/(n-1)$。除单点阈值 $b=2H/3$ 外，控制收敛定理给出

$$n\mathbb P(N\ge n)\longrightarrow\frac{3}{4M}\cdot\frac{2H}{3}=\frac H{2M}.$$

故 $\mathbb E\min(N,n)\sim(H/(2M))\log n$，达到普适截尾下界的对数系数。将尾概率乘以 $n^p$ 的相继增量求和，得门数的正阶矩在 $0<p<1$ 时有限，在 $p\ge1$ 时无限。

### 充分短跨度上的双状态载体

若 $U(H)/M<1/2$，已有三个标量零状态中的任意两个相邻状态已足够。记一次转移的亏损为 $D=3\lambda/2\in(0,1)$，并取 $2U(H)/M<D<1$。独立公平二元标签不一致的概率为二分之一，格点条件亏损为 $(D/2)\min(x/a,1)$。采用宽度密度 $2aK''(a)/(MD)$ 和 $H$ 处原子 $2HU'(H)/(MD)$，得到精确期望 Gram。反向转移仍为地址 $1$ 的单个原始字母，正向为 $30030$。截断构造的期望门数为 $HU'(\eta)/(MD)$，令 $D\uparrow1$ 即趋于相同最优下确界。单标签载体的 Gram 恒为一，因此对此构造下非常数短核，两个标签为最小数量。每次急角转移的实际弧长仍由相同公式给出，其中亏损为 $D$。
