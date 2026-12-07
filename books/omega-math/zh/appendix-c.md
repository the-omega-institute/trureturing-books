# 附录 C 有限迹精度与单谱证书

[第十五章](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes)区分了两件事：已知维数时，前若干阶精确迹能否唯一确定谱；带误差的同样数据能否排除重根。本附录给出第二问的正向证书。机制很具体：先把每个迹的误差传到特征多项式系数，再在每个候选根两侧保住相反符号。全部论证均为手工推导，不是新增的 Lean 验证；有限有理算例也不涉及实际 ζ 零点。

## C.1 保留非线性项的 Newton 误差传播 {#sec-om-appc-newton-errors}

设 $d\ge1$，$P(x)=\sum_{k=0}^dc_kx^{d-k}$ 为实首一多项式，$c_0=1$。其前 $d$ 个幂和记为 $p_i$；对于自伴 $d\times d$ 矩阵的特征多项式，$p_i=\operatorname{Tr}(A^i)$，特征值按重数计。Newton 恒等式给出

$$
k c_k=-\sum_{i=1}^k p_i c_{k-i},\qquad 1\le k\le d.
$$

给定实数报告 $\widehat p_i$ 与经独立保证的误差界 $|p_i-\widehat p_i|\le\varepsilon_i$，其中 $\varepsilon_i\ge0$。用相同递推从 $\widehat c_0=1$ 算出 $\widehat c_k$，再定义

$$
\begin{aligned}
B_0&=1,& B_k&=\frac1k\sum_{i=1}^k\varepsilon_iB_{k-i},\\
E_0&=0,& E_k&=\sum_{j=1}^k|\widehat c_{k-j}|B_j,\qquad 1\le k\le d,\\
\widehat P(x)&=\sum_{k=0}^d\widehat c_kx^{d-k},&
F(x)&=\sum_{k=1}^dE_k|x|^{d-k}.
\end{aligned}
$$

于是 $B_k,E_k\ge0$，且

$$
|c_k-\widehat c_k|\le E_k,\qquad
|P(x)-\widehat P(x)|\le F(x).
$$

**证明。** 置 $\delta_i=p_i-\widehat p_i$，并由 $D_0=1$、$kD_k=-\sum_{i=1}^k\delta_iD_{k-i}$ 定义 $D_k$。归纳与三角不等式给出 $|D_k|\le B_k$。有限卷积满足

$$
c_k=\sum_{j=0}^k\widehat c_{k-j}D_j.
$$

事实上，将右侧记为 $C_k$，在 $kC_k$ 中拆成 $k=(k-j)+j$，分别代入 $\widehat c$ 和 $D$ 的递推，再重排有限和，便得 $kC_k=-\sum_{i=1}^k(\widehat p_i+\delta_i)C_{k-i}$。由 $C_0=1$ 和三角递推的唯一性，$C_k=c_k$。减去卷积的 $j=0$ 项即得系数界；代入多项式再用三角不等式即得求值界。在 $x=0$ 处，常数项仍按多项式的通常约定取值。

误差并未被一阶近似替代。例如

$$
E_1=\varepsilon_1,\qquad
E_2=|\widehat c_1|\varepsilon_1+
\frac{\varepsilon_1^2+\varepsilon_2}{2}.
$$

取 $\widehat c_1=\widehat c_2=0$、$\delta_1=\varepsilon_1$、$\delta_2=0$，系数误差恰为 $\varepsilon_1^2/2$；丢掉该项就会失去一般系数界。有理报告、有理误差界与有理求值点只需有限次有理运算和比较。

## C.2 从严格符号护栏到简单实根 {#sec-om-appc-sign-certificate}

选 $d$ 个区间 $(l_j,r_j)$，满足 $l_j<r_j$ 且 $r_j\le l_{j+1}$，要求每个区间的报告多项式满足

$$
\widehat P(l_j)\widehat P(r_j)<0,\qquad
|\widehat P(l_j)|>F(l_j),\qquad
|\widehat P(r_j)|>F(r_j).
$$

求值界保证真实 $P$ 在每个端点与 $\widehat P$ 同号。介值定理在每个开区间给出一个根；区间内部互不相交，故得到 $d$ 个不同实根。首一 $d$ 次多项式按重数至多有 $d$ 个根，因此这些根穷尽全部根，每个重数均为一。这一步同时证明实根性，不预先假定它。若 $r_j<l_{j+1}$，则相应根还满足 $\lambda_{j+1}-\lambda_j>l_{j+1}-r_j$；端点相接足以证明单重，但只给出零的数值间隙下界。已知次数和完整的 $d$ 个区间不可省略。

**一个有理算例。** 取

$$
\begin{aligned}
Q(x)&=(x-2)^2(x-4)+\frac9{256},\\
(p_1,p_2,p_3)&=\left(8,24,\frac{20453}{256}\right),
\qquad \varepsilon=\frac9{1392512}.
\end{aligned}
$$

任意满足 $|\widehat p_i-p_i|\le\varepsilon$ 的报告，在声明误差界 $\varepsilon_i=\varepsilon$ 时，都会在以下三个区间通过证书：

$$
\left(\frac74,\frac{31}{16}\right),\qquad
\left(\frac{33}{16},\frac94\right),\qquad
\left(\frac{15}4,\frac{17}4\right).
$$

下面的统一估计给出可手算的核验。该例可取 $H=46$、$X=17/4$、$C=H(X^2+2X+3)=10879/8$。六个端点上 $Q$ 的绝对值依次为 $27/256,111/4096,113/4096,19/256,187/256,333/256$，均大于 $2\varepsilon C$；符号依次为负、正、正、负、负、正。因此三根均正且单重，前两根间隙严格大于 $1/8$。这是有限合成谱的算例。

**为什么分离谱总有足够精度？** 若 $0\le\varepsilon_i\le\varepsilon\le1$，将 $B_0=1$ 单独保留，归纳给出

$$
kB_k\le\varepsilon\bigl(1+(k-1)\varepsilon\bigr)\le k\varepsilon,
\qquad E_k\le\varepsilon\sum_{j=0}^{k-1}|\widehat c_j|.
$$

对固定的单实根多项式 $P$，选有理隔离区间，使端点均非根。置 $H_0=\sum_{k=0}^d|c_k|$ 和 $C_0(x)=H_0\sum_{k=1}^d k|x|^{d-k}$。把真实数据作为递推中心，上界反向应用于报告，得到 $|\widehat c_k|\le|c_k|+\varepsilon\sum_{j<k}|c_j|\le H_0$。因此实际求值误差和报告算出的 $F(x)$ 都不超过 $\varepsilon C_0(x)$。只要所有端点满足 $2\varepsilon C_0(x)<|P(x)|$，报告符号就正确，且报告值的绝对值严格大于 $F(x)$。有限个非零端点裕量保证存在这样的正精度。证书本身只用报告和声明的误差界；这里的真实系数只是完备性证明的工具，不是额外隐藏输入。

## C.3 孤立双根附近的平方谱隙精度 {#sec-om-appc-gap-precision}

沿用第十五章的 $P(x)=(x-a)^2R(x)$、$Q_t=P-\sigma t$、$\sigma=\operatorname{sign}R(a)$ 以及互不相交的半径 $\eta$ 邻域、外端点集 $G$、正数 $\tau,m,M$。令 $c_k(P)$ 为 $P$ 的系数，并取

$$
\begin{aligned}
H&=1+\sum_{k=0}^d|c_k(P)|,&
X&=\max\left(1,\max_{x\in G}|x|\right),\\
C&=H\sum_{k=1}^d kX^{d-k}>0,&
r(t)&=\sqrt{\frac{t}{4M}}.
\end{aligned}
$$

设 $0<t<\min(1,\tau/2)$。由 $\tau\le M\eta^2$ 得 $r(t)<\eta$。在中央邻域 $R$ 的符号为 $\sigma$，且 $m\le|R|\le M$；故两个内护栏满足

$$
\sigma Q_t(a\pm r(t))=r(t)^2|R(a\pm r(t))|-t\le-\frac{3t}{4}.
$$

外护栏保留 $P$ 的符号，且 $|Q_t(x)|\ge\tau-t>t$。按从左到右的顺序采用 $(a-\eta,a-r(t))$、$(a+r(t),a+\eta)$ 和各个 $(b_i-\eta,b_i+\eta)$。所有护栏的绝对值至多为 $X$，真实函数值的绝对值至少为 $3t/4$，而 $Q_t$ 的系数绝对值之和至多为 $H$。

假设报告的前 $d$ 个迹各自误差至多为同一个 $\varepsilon$，并声明相同误差界，其中

$$
0\le\varepsilon\le\frac{t}{4C}.
$$

由上一节的估计，实际求值误差和证书的 $F$ 均至多为 $\varepsilon C\le t/4$。于是每个报告端点符号正确，且 $|\widehat P|\ge t/2>F$，所以**每份**这样的报告都会通过证书，认证的中央间隙大于 $2r(t)=\sqrt{t/M}$。实际间隙满足第十五章的 $2\sqrt{t/M}\le g(t)\le2\sqrt{t/m}$。因此充分精度半径 $t/(4C)$ 至少为 $mg(t)^2/(16C)$；另一方面，半径达到 $dt/2$ 时，简单谱与重谱的中点报告已对两者都相容，且 $dt/2\le dMg(t)^2/8$。沿这条固定的孤立碰撞族，可保证所有报告均可认证的精度半径与 $g(t)^2$ 同阶，常数不依赖 $t$。这不求解整个迹空间中最近碰撞的位置，也不优化常数或处理多簇同时碰撞。

还须区分另一种量词：固定报告恰为 $Q_t$ 的精确迹，只允许第 $d$ 个迹带误差，较低阶迹完全精确。此时 $E_k=0$ 对 $k<d$ 成立，且 $E_d=\varepsilon_d/d$。使用外护栏与共同中央护栏 $a$，当 $\varepsilon_d<dt$ 时即可认证单重；当 $\varepsilon_d=dt$ 时，重根多项式 $P$ 已相容，故此受限切片的阈值严格且精确。$dt/2$ 则属于可能位于两种真实谱中间的共同报告，不能混用两种报告约定。

这些证书连接的是有限迹、系数误差与有限谱间隙。推广到算术零点仍需保重数的谱对应、完整维数和实际迹误差的独立证明。它们既不构造 ζ 的谱算子，也不解决零点单重性开放问题。
