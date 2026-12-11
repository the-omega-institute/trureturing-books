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
