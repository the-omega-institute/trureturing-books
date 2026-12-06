# J.5.6 顶点族的长时间：极化的平稳分布与横向失稳 {#sec-klein64-vertex-family}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 结论 5 说，$2\sqrt3-3\le c<1$ 时顶点族的极化几乎必然不收敛：它从某一拍起留在 $[x_+,1]$ 里，下极限是 $x_+$，上极限是 $1$。「顶点族的横向」又证明，$0.6\le c<1$ 时每一列有一个横向方向几乎必然增长，增长率夹在两个正的界之间。这一页接着问三件事：极化在长时间里怎样分布；横向失稳能推到多低的 $c$；顶点标架上不在顶点族里的态怎样。

答案如下。极化有唯一的平稳分布；它没有原子，与勒贝格测度互相奇异，集中在一个豪斯多夫维数为零的集合上；$c>c_{\mathrm g}\approx0.4694$ 时支集是康托集，$c_{\mathrm L}<c\le c_{\mathrm g}$（$c_{\mathrm L}\approx0.4680$）时支集是整个 $[x_+,1]$。把「顶点族的横向」里 $\beta/\alpha$ 的粗的界换成精确的一拍递推，横向的锥变窄，正的下界从 $c\ge0.6$ 推到 $c>c_{\mathrm A}\approx0.5720$。换看每列一对两个分量的几何平均，它的一拍有精确的乘法恒等式；由此，整个 $2^{-3/2}<c<1$ 上每列从正锥出发的横向扰动几乎必然按正的速率增长，$c\ge2\sqrt3-3$ 时下界显式，$c$ 约在 $0.65$ 以下比锐化的下界大。顶点标架上最大本征值单重的态，对每一条门序列都夹在两条顶点族的轨道之间；$c\ge2\sqrt3-3$ 时它们几乎必然从某一拍起按指数贴近最大本征向量的顶点族；$c>c_{\mathrm G}\approx0.5852$ 时它们的横向有与顶点族同样形式的界。最后，$c<2\sqrt3-3$ 时不存在对每一条门序列成立的纯度门槛；[J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论六把这一条补全：有纯度门槛的 $c$ 恰是 $\tfrac12<c\le1$。

没有证明的有：$2^{-3/2}<c<2\sqrt3-3$ 时横向增长率的显式下界与 $\check\delta_\pm$ 那样的两侧界（增长率为正已经证明）；$c\le c_{\mathrm A}$ 时正锥之外的横向方向是否增长；$c\le c_{\mathrm G}$ 时顶点标架上其余的态的横向；$c\le c_{\mathrm L}$ 时的支集；$\eta$ 不小时顶点族的增长率与 $\gamma_c$ 谁大（只有数值，表中各点都是 $\gamma_c$ 较大）；给定 $\lambda_{\mathrm a}$ 时纯度门槛最好的 $\lambda_{\mathrm b}$（有纯度门槛的 $c$ 的范围已由 J.5.9 结论六定出）。详见最后一节。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另用到几条文献结果，各处标明；数值（`NUM`）单列一节。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；$\Psi$、$\Phi_4=\Psi(c\,\cdot)$；$x_\pm$（结论 5）；轴顶点、半整顶点与顶点类型的两状态链（「门把二十四胞的顶点互换」）；随动坐标、当拍的行及其马尔可夫链、$d_b$ 与 $\mu$（「随动坐标里的一拍」）；模 $m_l$、映射 $Q$ 与标号的取法（「六个标架上的本征值」）；比 $r_l=\lambda_l/\lambda_0$ 的写法（「根标架旁的同步」，本页用在顶点标架上）；$n_a$、$\ell_n$、$v_\pm$、$K$、$\sigma_k$、$\varkappa(y)=(1-y)/(1+y)$、$\bar\varkappa=\varkappa(c\,x_+)$、$\varsigma_0$、$\varphi$、粗的根 $\varsigma_*$ 与 $\nu_\pm$、$\delta_\pm$，以及证明里的 $\alpha,\beta$ 与 $\mathfrak s_j$（「顶点族的横向」）；$\omega_b$（「根标架的横向」）；$\gamma_c$（「根标架旁的同步」第 4 条）；$c_1$、$\hat\lambda_\pm$（「从顶点到根的通道」第 7 条）。本页另引入的记号只在本页有效：区间 $\mathcal I=[x_+,1]$；顶点类型 $\mathrm{ax}$（轴）与 $\mathrm{hf}$（半整），$\Psi_{\mathrm{ax}}=\Psi$，$\Psi_{\mathrm{hf}}=\Phi_4$；极化的平稳分布 $\mathfrak M$ 与它的两部分 $\mathfrak M_{\mathrm{ax}},\mathfrak M_{\mathrm{hf}}$；权重 $\mathfrak g_k$；类型的词 $\mathfrak W$、复合 $\Psi_{\mathfrak W}$、和 $\mathfrak H(\mathfrak W)$、轴段计数 $\mathfrak U_j$；集合 $\mathfrak E_n,\mathfrak E$；原子的相对质量 $\mathfrak B_{\mathrm u}$ 与集合 $\mathfrak G_{\mathrm u},\mathfrak G$；吸引子 $\mathcal O$；常数 $c_{\mathrm g},c_{\mathrm L},c_{\mathrm A},c_{\mathrm G}$；锐化的根 $\check\varsigma$ 与 $\check\nu_\pm,\check\delta_\pm$；一般的态的 $\bar\varkappa_{\mathrm G},\check\varsigma_{\mathrm G},\check\nu^{\mathrm G}_\pm,\check\delta^{\mathrm G}_\pm$；模的比 $\mathfrak Y_{ll'}$；纯度门槛的 $\lambda_{\mathrm a},\lambda_{\mathrm b}$ 与 $c_1^\sharp$；横向失稳一节的坐标 $w_b,w_{\bar b}$、量 $\mathfrak Q$、$\mathfrak z$、$\mathfrak A$、函数 $\mathfrak e$，以及顶点族链 $(p,\text{当拍的行})$ 的平稳概率 $\pi$ 与它的提升 $\tilde\pi$。那一节另引 J.5.9 结论七的 $\theta_{\mathrm f}$、$\mathsf C_{\mathrm f}$、$\mathsf t$。$\varsigma_*$、$\nu_\pm$、$\delta_\pm$ 与通道里的 $\varsigma_*(\xi_0)$ 在本页仍指 J.5 的粗的根：锐化的根只在本页使用，J.5「顶点族的横向」第 4 至 6 条及其证明、「从顶点到根的通道」第 5、8 条与 [J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 里用到粗的根的陈述都不改变。类型的变量 $\mathrm u,\mathrm u'$ 与证明里临时用的 $z_i$、$t$、$v$、$u$、$s$、$g$、$\mathfrak f$、$X$、$Y$、$y_-$、$\mathsf a$、$Z_n$、$B$、$P$、$x$、$h$、$L$ 只在所在的那一段有效。

## 极化的平稳分布

**设定（手工推导）。** 设 $2\sqrt3-3\le c<1$。记 $\mathrm u_n\in\{\mathrm{ax},\mathrm{hf}\}$ 为第 $n$ 拍顶点的类型。由「顶点族：只剩一个极化」，$p_{n+1}=\Psi_{\mathrm u_{n+1}}(p_n)$；类型是两状态的马尔可夫链，从轴到轴的概率 $\tfrac12$，从半整到轴的概率 $\tfrac14$，平稳分布 $(\tfrac13,\tfrac23)$。所以 $(\mathrm u_n,p_n)$ 是 $\{\mathrm{ax},\mathrm{hf}\}\times(0,1]$ 上的马尔可夫链。$\mathcal I$ 在两个映射下不变（结论 5 第 3 条的证明）。

**极化的平稳分布（手工推导）。** 设 $2\sqrt3-3\le c<1$。

1. 唯一。链 $(\mathrm u_n,p_n)$ 在 $\{\mathrm{ax},\mathrm{hf}\}\times(0,1]$ 上恰有一个平稳概率，它的 $p$-边缘 $\mathfrak M$ 落在 $\mathcal I$ 上。（$p=0$ 被两个映射固定，那里的点质量也平稳，但不在这个状态空间里。）
2. 自相似。按当拍顶点的类型把 $\mathfrak M$ 分成 $\mathfrak M_{\mathrm{ax}}+\mathfrak M_{\mathrm{hf}}$，质量分别是 $\tfrac13$、$\tfrac23$，则

   $$
   \mathfrak M_{\mathrm{ax}}=\Psi_*\bigl(\tfrac12\mathfrak M_{\mathrm{ax}}+\tfrac14\mathfrak M_{\mathrm{hf}}\bigr),\qquad \mathfrak M_{\mathrm{hf}}=\Phi_{4*}\bigl(\tfrac12\mathfrak M_{\mathrm{ax}}+\tfrac34\mathfrak M_{\mathrm{hf}}\bigr),
   $$

   下标 $*$ 表示像测度。等价地，只在顶点是轴顶点的拍上看，$p$ 是随机迭代 $\{\Psi\circ\Phi_4^{\,k}\}_{k\ge0}$ 的平稳律（各拍独立地取第 $k$ 个映射），权重 $\mathfrak g_0=\tfrac12$、$\mathfrak g_k=\tfrac18(\tfrac34)^{k-1}$，这个平稳律是 $3\mathfrak M_{\mathrm{ax}}$。
3. 没有原子。
4. 奇异，维数为零。有一个博雷尔集 $\mathfrak E$，$\mathfrak M(\mathfrak E)=1$，$\mathfrak E$ 的豪斯多夫维数为零；特别地，$\mathfrak M$ 与勒贝格测度互相奇异。
5. 支集。记 $c_{\mathrm g}\approx0.4693964$ 为 $3c^3+c^2+c-1$ 的实根，$c_{\mathrm L}\approx0.4679779$ 为 $\Psi'(x_+)=1$ 的数值根。$c>c_{\mathrm L}$ 时 $\Psi$ 与 $\Phi_4$ 在 $\mathcal I$ 上是严格压缩，常数分别是 $\Psi'(x_+)$ 与 $\Phi_4'(x_+)$，都小于一；记 $\mathcal O$ 为这两个映射在 $\mathcal I$ 上的吸引子（满足 $\mathcal O=\Psi(\mathcal O)\cup\Phi_4(\mathcal O)$ 的唯一非空紧集）。
   - $c>c_{\mathrm g}$：支集是 $\mathcal O$，它是康托集，$\mathcal O=\Psi(\mathcal O)\cup\Phi_4(\mathcal O)$ 是不交并，第一层的缺口是 $(\Psi(c),\Psi(x_+))$。
   - $c_{\mathrm L}<c\le c_{\mathrm g}$：支集是整个 $\mathcal I$；测度仍是奇异的。

   $c_{\mathrm g}$ 的来由：$\Phi_4(1)=\Psi(c)<\Psi(x_+)$ 当且仅当 $x_+>c$，当且仅当 $c>c_{\mathrm g}$。例：$c=\tfrac12$ 时 $x_+=\tfrac23$，第一层的缺口是 $(\tfrac67,\tfrac{20}{21})$，就是结论 5 的例子里从第一拍起不出现的那一段。

证明。存在与落点。在紧集 $\{\mathrm{ax},\mathrm{hf}\}\times\mathcal I$ 上，一拍的转移是两个连续映射以只依赖于类型的概率的混合，由 Krylov–Bogolyubov 定理（文献结果，未在本书形式化）有平稳概率。反过来，由结论 5 第 3 条，从任何 $p_0>0$ 出发几乎必然从某一拍起 $p_n\in\mathcal I$，所以 $\Pr(p_n\in\mathcal I)\to1$；以任一平稳概率为初分布，$p_n$ 的分布不变，由控制收敛，它给 $\mathcal I$ 的质量是一。自相似方程就是平稳性按当拍顶点的类型写开：到达轴顶点的质量来自轴顶点的 $\tfrac12$ 与半整顶点的 $\tfrac14$，到达半整顶点的来自 $\tfrac12$ 与 $\tfrac34$。在轴顶点处看：下一个轴顶点之前恰有 $k$ 个半整拍的概率，$k=0$ 时是 $\tfrac12$，$k\ge1$ 时是 $\tfrac12(\tfrac34)^{k-1}\tfrac14$，由马尔可夫性各段独立，和为 $\tfrac12+\tfrac18\cdot4=1$；由首达分解（标准的诱导链论证），在轴顶点处看到的 $p$ 的平稳律就是 $\mathfrak M_{\mathrm{ax}}$ 归一化，即 $3\mathfrak M_{\mathrm{ax}}$。

关键估计。记 $\mathfrak W=(\mathrm u_1,\dots,\mathrm u_n)$，$\Psi_{\mathfrak W}=\Psi_{\mathrm u_n}\circ\cdots\circ\Psi_{\mathrm u_1}$。$y\ge\tfrac13$ 时

$$
1-\Psi(y)=\frac{(1-y)^2}{1+3y^2}\le\tfrac34(1-y)^2,\qquad \Psi'(y)=\frac{2(1-y)(1+3y)}{(1+3y^2)^2}\le\tfrac94(1-y),
$$

前者因为 $1+3y^2\ge\tfrac43$，后者因为 $2(1+3y)/(1+3y^2)^2$ 在 $[\tfrac13,1]$ 上递减（导数的分子是 $6(1-4y-9y^2)$），在 $\tfrac13$ 处是 $\tfrac94$。连续 $k$ 个轴拍从 $\mathcal I$ 里的 $y_0$ 出发，记 $z_i=1-y_i$：$z_{i+1}\le\tfrac34z_i^2$，$z_0\le1-x_+\le\tfrac23$，归纳得 $z_i\le\tfrac43\,2^{-2^i}$，所以这 $k$ 拍的导数之积不超过 $\prod_{i<k}3\cdot2^{-2^i}=2\cdot3^k\,2^{-2^k}\le6^k\,2^{-2^k}$。$\Psi'$ 在 $[0,1]$ 上的最大值约为 $2.2057$，所以每个半整拍的导数 $c\Psi'(c\,\cdot)$ 不超过 $6$。由中值定理（中间的点都在 $\mathcal I$ 里），

$$
\lvert\Psi_{\mathfrak W}(\mathcal I)\rvert\ \le\ 6^n\,2^{-\mathfrak H(\mathfrak W)},\qquad \mathfrak H(\mathfrak W)=\sum_i2^{k_i},
$$

$k_i$ 取遍 $\mathfrak W$ 里极大的连续轴段的长度。

计数。记 $\mathfrak U_j$ 为长度至少 $j$ 的极大轴段的个数。$2^k\ge\sum_{j=1}^k2^{j-1}$，所以 $\mathfrak H\ge\sum_{j\ge1}2^{j-1}\mathfrak U_j$。类型取平稳分布时，每一拍是一个长度至少 $j$ 的轴段的起点（上一拍半整，这一拍起连续 $j$ 拍是轴）的概率是 $\tfrac23\cdot\tfrac14\cdot2^{1-j}$，所以 $\mathbb E\,\mathfrak U_j\ge\tfrac16(n-j)\,2^{1-j}$。这些示性函数各依赖一个长为 $j+1$ 的窗口；两个窗口不相交时，由类型链转移矩阵的第二个本征值 $\tfrac14$，协方差随间隔按 $4^{-1}$ 的幂衰减，所以 $\operatorname{Var}\mathfrak U_j=O(nj)$。由切比雪夫不等式，$\Pr\bigl(\mathfrak U_j<\tfrac34\mathbb E\,\mathfrak U_j\bigr)=O(j\,4^j/n)$，对 $j\le\tfrac13\log_2n$ 求和仍趋于零。在其余的事件上 $\mathfrak H\ge\sum_{j\le\frac13\log_2n}\tfrac18(n-j)$，对足够大的 $n$ 不小于 $\tfrac1{25}n\log_2n$。所以 $\Pr\bigl(\mathfrak H(\mathfrak W)\ge\tfrac1{25}n\log_2n\bigr)\to1$。

唯一。设有两个平稳概率。它们的类型边缘都是类型链的平稳分布；取一份类型的初值按这个分布，两份极化的初值各按各自的条件分布，用同一条类型序列驱动。两份极化之差不超过 $\lvert\Psi_{\mathfrak W}(\mathcal I)\rvert$，依概率趋于零；而两份 $(\mathrm u_n,p_n)$ 的分布不随 $n$ 改变，所以两个平稳概率相同。

奇异与维数零。记 $\mathfrak E_n$ 为满足 $\mathfrak H(\mathfrak W)\ge\tfrac1{25}n\log_2n$ 的 $\mathfrak W$ 的 $\Psi_{\mathfrak W}(\mathcal I)$ 之并：至多 $2^n$ 段，每段长不超过 $6^n2^{-n\log_2n/25}$。以平稳概率为初分布，$p_n$ 的分布是 $\mathfrak M$，且 $p_n\in\Psi_{\mathfrak W}(\mathcal I)$，所以 $\mathfrak M(\mathfrak E_n)\to1$。取子列使 $\mathfrak M(\mathfrak E_{n_j})\ge1-2^{-j}$，令 $\mathfrak E=\bigcap_J\bigcup_{j\ge J}\mathfrak E_{n_j}$，则 $\mathfrak M(\mathfrak E)=1$。对每个 $s>0$，$2^n\bigl(6^n2^{-n\log_2n/25}\bigr)^s$ 最终不超过 $2^{-n}$，所以 $\mathfrak E$ 的 $s$ 维豪斯多夫测度不超过 $\sum_{j\ge J}2^{-n_j}$，对一切 $J$ 成立，是零。

没有原子。设有原子。对类型 $\mathrm u$，记 $\mathfrak B_{\mathrm u}(x)=\mathfrak M_{\mathrm u}(\{x\})/\mathfrak M_{\mathrm u}(\mathcal I)$；质量不低于给定正数的原子只有有限个，所以两个函数的最大值取得到，记取到最大值的点集为 $\mathfrak G_{\mathrm{ax}},\mathfrak G_{\mathrm{hf}}$。两个映射都严格递增，由平稳性，$\mathfrak B_{\mathrm u'}(x)$ 是 $\mathfrak B_{\mathrm{ax}}(y)$ 与 $\mathfrak B_{\mathrm{hf}}(y)$ 以正的权重（和为一，来自逆链）取的凸组合，$y=\Psi_{\mathrm u'}^{-1}(x)$（$x$ 不在像里时 $\mathfrak B_{\mathrm u'}(x)=0$）。两式各取最大值（权重分别是 $\tfrac12,\tfrac12$ 与 $\tfrac14,\tfrac34$），得两个函数的最大值相等，因而都为正，$\mathfrak G_{\mathrm{ax}},\mathfrak G_{\mathrm{hf}}$ 都非空、有限。所以 $x\in\mathfrak G_{\mathrm u'}$ 推出 $y\in\mathfrak G=\mathfrak G_{\mathrm{ax}}\cap\mathfrak G_{\mathrm{hf}}$，即 $\mathfrak G_{\mathrm u'}\subset\Psi_{\mathrm u'}(\mathfrak G)$。比较个数，$\mathfrak G=\mathfrak G_{\mathrm{ax}}=\mathfrak G_{\mathrm{hf}}=\Psi(\mathfrak G)=\Phi_4(\mathfrak G)$，它非空、有限。递增的映射把有限集映成自身，只能是恒等，所以 $\mathfrak G$ 在 $\Psi$ 的不动点 $\{0,1\}$ 与 $\mathcal I$ 之交 $\{1\}$ 里；但 $\Phi_4(1)=\Psi(c)<1$，矛盾。

支集。$\Psi'$ 的导数的分子是 $4(9y^3-9y^2-9y+1)$，在 $[0,1]$ 里只在约 $0.1018$ 处变号，所以 $\Psi'$ 在 $[0.102,1]$ 上递减。$x_+$ 随 $c$ 递增（$x_+=\tfrac13+\tfrac13\sqrt{1+6/c-3/c^2}$，根号里对 $1/c>1$ 递减），$c\ge c_{\mathrm L}$ 时 $c\,x_+\ge0.21$。所以在 $\mathcal I$ 上 $\Psi'\le\Psi'(x_+)$，$\Phi_4'=c\Psi'(c\,\cdot)\le\Phi_4'(x_+)$；前者小于一当且仅当 $c>c_{\mathrm L}$；后者小于一，因为 $c>2\sqrt3-3$ 时 $x_+$ 是 $\Phi_4(y)-y$ 由正变负的单根（结论 5 证明里的二次式）。由自相似方程，两部分的支集 $F_{\mathrm{ax}},F_{\mathrm{hf}}$ 满足 $F_{\mathrm{ax}}=\Psi(F_{\mathrm{ax}}\cup F_{\mathrm{hf}})$、$F_{\mathrm{hf}}=\Phi_4(F_{\mathrm{ax}}\cup F_{\mathrm{hf}})$（权重都为正，映射连续，定义域紧），所以支集满足 $\mathcal O$ 的方程；由 Hutchinson 定理（文献结果，未在本书形式化），两个严格压缩的这样的非空紧集唯一，就是 $\mathcal O$，两个像不交时它是康托集。$\Psi(\mathcal I)=[\Psi(x_+),1]$，$\Phi_4(\mathcal I)=[x_+,\Psi(c)]$：$c<x_+$ 时两者之间是缺口，否则两者覆盖 $\mathcal I$，$\mathcal I$ 自己满足方程。最后，$x_+>c$ 化为 $\sqrt{c^2+6c-3}>3c^2-c$，平方得 $0>9c^4-6c^3-6c+3=3(c-1)(3c^3+c^2+c-1)$，$c<1$ 时即 $3c^3+c^2+c-1>0$。

机制（解释）。$1$ 是 $\Psi$ 的超吸引不动点（$\Psi'(1)=0$），连续 $k$ 个轴拍把到 $1$ 的距离按平方压缩，区间长度的对数平均每拍减少的量是无穷大；这就是维数为零的来由。

## 锐化的横向锥

**一拍的精确递推（手工推导）。** 设 $2\sqrt3-3\le c<1$，$p_0\ge x_+$。沿用「顶点族的横向」证明里第 $k$ 列一对在 $v_\pm$ 下的分量 $(\alpha,\beta)$ 与带符号的比 $\varsigma=\beta/\alpha$，$y=d_ap$。由那里 $\alpha'$、$\beta'$ 的式子，

$$
\varsigma'=\varkappa(y)\,\varsigma\ \ (\text{当拍是第 }a\text{ 行}),\qquad \varsigma'=\varkappa(y)\,\frac{\varsigma+\mathfrak s\,\varkappa(c)}{1+\mathfrak s\,\varkappa(c)\,\varsigma}\ \ (\text{当拍是 }b\text{ 或 }\bar b,\ \mathfrak s=\pm1),
$$

$\varkappa(c)=\tfrac{1-c}{1+c}$。J.5 用的 $\varphi(\varsigma)=\bigl(\varkappa(c)+\varsigma\bigr)/\bigl(1-\varkappa(c)\varsigma\bigr)$ 是这个分式的绝对值的一个更粗的上界。记 $\check\varsigma$ 为

$$
\varkappa(c)\,\varsigma^2+(1-\bar\varkappa)\,\varsigma-\bar\varkappa\,\varkappa(c)=0
$$

的正根，$\check\nu_\pm=\tfrac12\bigl((1+c)\pm(1-c)\check\varsigma\bigr)$，$\check\delta_\pm=\tfrac23\ln(\check\nu_\pm/\sqrt c)$；记 $c_{\mathrm A}\approx0.5720046$ 为 $\sqrt c\,(1+c)\,x_+=1$ 的数值根。

1. 锥。对每一条门序列，从 $v_+$ 出发（初值 $\varsigma=0$）的扰动一切 $\lvert\varsigma_n\rvert\le\check\varsigma$，且 $\check\varsigma<1$。粗的较小根 $\varsigma_*$ 存在时，$\check\varsigma<\varsigma_*$。
2. 逐序列的界。对每一条门序列、每一个 $n$，

   $$
   \frac{p_n}{p_0}\,c^{\,n_a}\Bigl(\frac{\check\nu_-}{c}\Bigr)^{n-n_a}\ \le\ \ell_n\ \le\ \sqrt{1+\check\varsigma^2}\;\frac{p_n}{p_0}\,c^{\,n_a}\Bigl(\frac{\check\nu_+}{c}\Bigr)^{n-n_a} .
   $$

3. 几乎必然的界。几乎必然 $\check\delta_-\le\liminf_n\tfrac1n\ln\ell_n\le\limsup_n\tfrac1n\ln\ell_n\le\check\delta_+$；$\check\delta_->0$ 当且仅当 $c>c_{\mathrm A}$。所以 $c_{\mathrm A}<c<1$ 时每一列从 $v_+$ 出发的扰动几乎必然按正的速率增长。J.5 的粗的条件是 $c\,x_+>(1+c)/(1+\sqrt c)^2$（约 $c>0.589$），这里是 $c\,x_+>\sqrt c/(1+c)$，右边更小。$c\le c_{\mathrm A}$ 时这里的下界不为正；增长率为正对整个 $2^{-3/2}<c<1$ 成立，见下一节「横向失稳的恒等式与下界」，那里的下界在 $c$ 约小于 $0.65$ 时也比 $\check\delta_-$ 大。
4. 展开与例子。$\check\varsigma=\tfrac14\eta^2+O(\eta^3)$，$\check\delta_-=\tfrac1{12}\eta^2+O(\eta^4)$，$\check\delta_+=\tfrac1{12}\eta^2+\tfrac16\eta^3+O(\eta^4)$，与粗的界首项相同。$[\check\delta_-,\check\delta_+]$ 在 $c=0.58,\ 0.6,\ 0.8,\ 0.9$ 约为 $[0.0011,\,0.0469]$、$[0.0032,\,0.0393]$、$[0.00303,\,0.00525]$、$[0.000819,\,0.001030]$；J.5 在 $c=0.6$ 的区间是 $[0.0017,\,0.041]$，$c=0.58$ 时粗的下界为负。$c$ 接近一时两种界几乎相同，锐化主要在 $c$ 不大时起作用。
5. 其余的方向。$c_{\mathrm A}<c<1$ 时，「顶点族的横向」第 5、6 条的结论都成立，其中的 $\delta_\pm$ 换成 $\check\delta_\pm$，沿族的常数 $\tfrac{40}{49}$ 换成 $\Psi'(c\,x_+)$（$c=c_{\mathrm A}$ 时约 $0.883$，随 $c$ 递减；$c\ge0.6$ 时不超过 $\tfrac{40}{49}$）。那两条里的锥与 $v_-$ 的比较仍用粗的根 $\varsigma_*$ 与较大根 $\bar\varkappa/\varsigma_*$，它们在 $c\ge c_{\mathrm A}$ 时存在，并且 $\varsigma_*<\varkappa(c)$。所以 $c_{\mathrm A}<c<1$ 时，线性化的九个奇异值里几乎必然恰有三个增长（每列一个），其余六个趋于零。

$p_0<x_+$ 时，由结论 5 第 3 条，几乎必然从某一拍起 $p_n\ge x_+$，此后从 $v_+$ 重新出发的扰动满足第 1 至 4 条，第 5 条照样成立（此前有限拍的一拍矩阵都可逆）。从 $2\sqrt3-3$ 附近到 $0.6$，数值一节另有区间算术给出的更大的数值下界。

证明。递推：J.5 证明里，不是第 $a$ 行的一拍有 $\alpha'=\tfrac12\bigl((1+c)\alpha+\mathfrak s(1-c)\beta\bigr)$，$\beta'=\tfrac12\varkappa(y)\bigl(\mathfrak s(1-c)\alpha+(1+c)\beta\bigr)$，相除即得。记 $\varsigma=\tanh t$、$\varkappa(c)=\tanh v$（$v=-\tfrac12\ln c$），分式就是 $\tanh(t+\mathfrak sv)$，对 $\varsigma$ 递增；所以 $\lvert\varsigma\rvert\le s<1$ 时它的绝对值不超过 $\tanh(\operatorname{artanh}s+v)=(s+\varkappa(c))/(1+\varkappa(c)s)$。记 $g(s)=\bar\varkappa(s+\varkappa(c))/(1+\varkappa(c)s)$：它在 $[0,1]$ 上递增、凹，$g(0)>0$，$g(1)=\bar\varkappa<1$，所以恰有一个不动点，就是 $\check\varsigma$（不动点方程乘开即上面的二次式），$g(s)>s$ 在 $[0,\check\varsigma)$ 上、$g(s)<s$ 在 $(\check\varsigma,1]$ 上成立。$p_n\ge x_+$ 对一切 $n$ 成立（结论 5 第 3 条），所以 $y\ge c\,x_+$，$\varkappa(y)\le\bar\varkappa$；第 $a$ 行的一拍给 $\lvert\varsigma'\rvert\le\bar\varkappa\lvert\varsigma\rvert$，其余的一拍给 $\lvert\varsigma'\rvert\le g(\lvert\varsigma\rvert)$，归纳得第 1 条。J.5 的映射 $\bar\varkappa\varphi$ 在 $(0,1)$ 上大于 $g$，所以它的较小根大于 $\check\varsigma$。

第 2、3 条：与 J.5「顶点族的横向」第 2、3 条的证明相同，只把 $\varsigma_*$ 换成 $\check\varsigma$；那里只用到 $\lvert\varsigma_n\rvert$ 的上界。$\check\nu_->\sqrt c$ 等价于 $(1-c)\check\varsigma<(1-\sqrt c)^2=(1-c)\varsigma_0$，即 $\check\varsigma<\varsigma_0$，即 $g(\varsigma_0)<\varsigma_0$。$\varsigma_0=\varkappa(\sqrt c)=\tanh(\tfrac12v)$，所以 $(\varsigma_0+\varkappa(c))/(1+\varkappa(c)\varsigma_0)=\tanh(\tfrac32v)=\varkappa(c^{3/2})$，条件是 $\bar\varkappa\,\varkappa(c^{3/2})<\varkappa(\sqrt c)$。记 $u=\varsigma_0$，$\tanh(\tfrac32v)/\tanh(\tfrac12v)=(3+u^2)/(1+3u^2)$，条件化为 $\varkappa(c\,x_+)<(1+3u^2)/(3+u^2)$，即 $c\,x_+>(1-u^2)/\bigl(2(1+u^2)\bigr)=\sqrt c/(1+c)$，即 $\sqrt c\,(1+c)\,x_+>1$。左边随 $c$ 递增，所以条件恰在 $c>c_{\mathrm A}$ 时成立。

第 4 条：$\varkappa(c)=\tfrac12\eta+O(\eta^2)$，$\bar\varkappa=\tfrac12\eta+O(\eta^2)$（J.5 第 4 条的证明），所以 $\check\varsigma=\bar\varkappa\varkappa(c)/(1-\bar\varkappa)+O(\eta^3)=\tfrac14\eta^2+O(\eta^3)$；其余同 J.5 第 4 条的证明，那里只用到 $\varsigma_*$ 的首项。例子是直接计算。

第 5 条：沿族的乘子是 $d_a\Psi'(y)$，$y\ge c\,x_+$；$c\ge c_{\mathrm A}$ 时 $c\,x_+\ge0.48>\tfrac13$，$\Psi'$ 在 $[\tfrac13,1]$ 上递减（J.5 第 5 条的证明），所以乘子不超过 $\Psi'(c\,x_+)$，它随 $c$ 递减。标架内两个方向与每列行列式的式子与 $c$ 的范围无关。粗的根：记 $\mathfrak f(\varsigma)=(1-c)\varsigma^2-(1+c)(1-\bar\varkappa)\varsigma+\bar\varkappa(1-c)$（J.5 第 1 条证明里的二次式），则 $\mathfrak f(\varkappa(c))=(1-c)\bigl(\varkappa(c)^2-1+2\bar\varkappa\bigr)$，它为负当且仅当 $\bar\varkappa<2c/(1+c)^2$；左边随 $c$ 递减，右边递增，$c=c_{\mathrm A}$ 时约为 $0.350<0.463$。又 $\mathfrak f(0)>0$，$\mathfrak f(1/\varkappa(c))=\bar\varkappa\bigl((1+c)/\varkappa(c)+(1-c)\bigr)>0$，所以两根存在，$\varsigma_*<\varkappa(c)<\bar\varkappa/\varsigma_*<1/\varkappa(c)$。J.5 第 5 条锥的论证于是照样成立，给出 $\limsup\lvert\varsigma_n\rvert\le\varsigma_*<1$；$v_-$ 在第一次不是第 $a$ 行的一拍之后，两个分量之比的绝对值是 $\varkappa(y)/\varkappa(c)\le\bar\varkappa/\varkappa(c)<\bar\varkappa/\varsigma_*$（J.5 第 6 条原来的理由 $\varsigma_*<\varsigma_0$ 在 $c<0.589$ 时不成立，这里换成 $\varsigma_*<\varkappa(c)$）。一旦某拍 $\lvert\varsigma\rvert\le s<1$，此后第 $a$ 行的一拍不增大界，其余的一拍把界换成 $g(s)$；$g$ 的迭代从 $s$ 递减到 $\check\varsigma$，几乎必然有无穷多拍不是第 $a$ 行，所以 $\limsup\lvert\varsigma_n\rvert\le\check\varsigma$，增长率在 $[\check\delta_-,\check\delta_+]$ 里。奇异值的计数同 J.5 第 5 条，用 $\check\delta_->0$。

## 横向失稳的恒等式与下界

上一节只控制每列一对在 $v_\pm$ 下的比 $\varsigma$ 的上界，下界要 $\check\nu_->\sqrt c$，所以停在 $c_{\mathrm A}$。换一个量：这一对两个分量的几何平均。它的一拍有精确的乘法恒等式，多出的因子不小于一，并且给定过去时以不小于 $\tfrac14$ 的条件概率不小于 $1+(1-c)^2p/(1+cp)^2$；由此横向失稳推到整个 $2^{-3/2}<c<1$。

**一拍的乘法恒等式（手工推导）。** 设 $0<c<1$，$p>0$，$y=d_ap$。在 J.5「顶点族的横向」第 $k$ 列的一对 $(t_{b,k},t_{\bar b,k})$ 上取坐标 $w_b=t_{b,k}$、$w_{\bar b}=\sigma_kt_{\bar b,k}$。

1. 三列是同一个余圈。在这组坐标里一拍是

   $$
   \begin{pmatrix}w_b'\\ w_{\bar b}'\end{pmatrix}=\frac2{1+3y^2}\begin{pmatrix}d_b&y\,d_{\bar b}\\ y\,d_b&d_{\bar b}\end{pmatrix}\begin{pmatrix}w_b\\ w_{\bar b}\end{pmatrix},
   $$

   矩阵里没有 $k$ 与 $\sigma_k$，只由 $p$ 与当拍的行定出：三列只在原坐标里差一个符号 $\sigma_k$，$\mathfrak s$ 的序列只由当拍的行决定，对三列相同。$v_\pm$ 在这组坐标里是 $(1,\pm1)$，所以 $w_b=\alpha+\beta$，$w_{\bar b}=\alpha-\beta$，$\varsigma=\beta/\alpha$；正锥 $\{w_b,w_{\bar b}\ge0\}\setminus\{0\}$ 就是 $\alpha>0$、$\lvert\varsigma\rvert\le1$，它在每一拍下不变，一拍之后两个分量都为正。
2. 恒等式。$w_b,w_{\bar b}>0$ 时记 $\mathfrak Q=\sqrt{w_bw_{\bar b}}/p$，$\mathfrak z=\tfrac12\ln\dfrac{d_bw_b}{d_{\bar b}w_{\bar b}}$，$\mathfrak A=\dfrac{4y\sinh^2\mathfrak z}{(1+y)^2}$。则

   $$
   \mathfrak Q'^2=\frac{d_bd_{\bar b}}{d_a^2}\,\mathfrak Q^2\,(1+\mathfrak A) .
   $$

   行的因子 $\tfrac12\ln(d_bd_{\bar b}/d_a^2)$ 在第 $a$ 行当拍时是 $\ln c$，否则是 $-\tfrac12\ln c$，$n$ 拍合计 $\tfrac12(3n_a-n)\ln c$。
3. 与 $\varsigma$ 的递推。第 $a$ 行当拍时 $\tanh\mathfrak z=\varsigma$；当拍是 $b$ 或 $\bar b$ 时 $\tanh\mathfrak z=(\varsigma+\mathfrak s\varkappa(c))/(1+\mathfrak s\varkappa(c)\varsigma)$。两种情形都有 $\varsigma'=\varkappa(y)\tanh\mathfrak z$：「锐化的横向锥」里的两个递推是这一个式子。
4. 一致的界。$\varsigma$ 是上一拍的像时（即从第二拍起），$\mathfrak A\le4/c$。

**下界（手工推导，用到文献结果）。** 设 $2^{-3/2}<c<1$，$p_0>0$，起始的行任意，第 $k$ 列一对的横向初值在正锥里（$v_+$ 在内），$\ell_n$ 是它 $n$ 拍之后在 $v_\pm$ 下的长度（初始为一）。记 $\mathfrak e(p)=\ln\bigl(1+\tfrac{(1-c)^2p}{(1+cp)^2}\bigr)$，它在 $[0,1]$ 上递增。

1. 若 $2\sqrt3-3\le c<1$，几乎必然 $\liminf_n\tfrac1n\ln\ell_n\ge\tfrac18\,\mathfrak e(x_+)>0$。例：$c=\tfrac12$ 时 $x_+=\tfrac23$，下界是 $\tfrac18\ln\tfrac{35}{32}\approx0.0112$；$c=2\sqrt3-3$ 时 $x_+=\tfrac13$，下界约为 $0.00867$。
2. 若 $2^{-3/2}<c<2\sqrt3-3$，取 [J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论七的 $0<\theta<\theta_{\mathrm f}$ 与常数 $\mathsf C_{\mathrm f}$，则对每个满足 $\mathsf C_{\mathrm f}\,\varepsilon^\theta<1$ 的 $\varepsilon>0$，几乎必然 $\liminf_n\tfrac1n\ln\ell_n\ge\tfrac18\,\mathfrak e(\varepsilon/\sqrt3)\,(1-\mathsf C_{\mathrm f}\,\varepsilon^\theta)>0$。$\mathsf C_{\mathrm f}$ 没有显式的值，所以这个下界不显式。
3. 常数 $\tfrac18$ 的来历：给定过去，行的链转到一个指定的行的条件概率至少是 $\tfrac14$（留在原行 $\tfrac12$，换到另两行各 $\tfrac14$）；指定的行取使 $\lvert\mathfrak z\rvert\ge\tfrac12\ln\tfrac1c$ 的那一个（$\varsigma\ge0$ 时取 $b$，否则取 $\bar b$），这时 $\mathfrak A\ge(1-c)^2p/(1+cp)^2$；另一个 $\tfrac12$ 来自 $\tfrac12\ln(1+\mathfrak A)$。

**指数的精确式（手工推导，用到文献结果）。** 设 $2^{-3/2}<c<1$。顶点族链 $(p,\text{当拍的行})$ 在 $(0,1]\times$三行上有平稳概率，其中也有遍历的（路径空间上平移不变的事件，概率只取零或一）。对每个遍历的平稳概率 $\pi$ 与它在 $(p,\text{当拍的行},\varsigma)$ 上的任一平稳提升 $\tilde\pi$：对 $\pi$-几乎每个初态 $(p_0,\text{行})$ 与正锥里的每个横向初值，几乎必然

$$
\lim_{n\to\infty}\frac1n\ln\ell_n=\lim_{n\to\infty}\frac1n\ln\sqrt{w_bw_{\bar b}}\,(n)=\mathbb E_{\tilde\pi}\bigl[\tfrac12\ln(1+\mathfrak A)\bigr]\ \ge\ \tfrac18\,\mathbb E_\pi\,\mathfrak e(p)>0 .
$$

这一条只对 $\pi$-几乎每个初态成立；对一个给定的 $p_0$，只有上面两条下极限的界。$2\sqrt3-3\le c<1$ 时 $\pi$ 的 $p$-边缘就是 $\mathfrak M$，右端不小于 $\tfrac18\,\mathfrak e(x_+)$。

**与「锐化的横向锥」第 3 条的比较。** 两者都是从 $v_+$ 出发、$p_0\ge x_+$ 时增长率的下极限的几乎必然的下界（表中是两个闭式的直接计算）：

| $c$ | $\check\delta_-$ | $\tfrac18\,\mathfrak e(x_+)$ |
| --- | --- | --- |
| $2\sqrt3-3$ | $-0.106$ | $0.00867$ |
| 0.5 | $-0.0262$ | $0.0112$ |
| 0.55 | $-0.00431$ | $0.00942$ |
| 0.58 | $0.00114$ | $0.00815$ |
| 0.6 | $0.00324$ | $0.00731$ |
| 0.7 | $0.00539$ | $0.00380$ |
| 0.8 | $0.00303$ | $0.00153$ |
| 0.9 | $0.000819$ | $0.000346$ |

新的下界是补充，不是取代。$2\sqrt3-3\le c\le c_{\mathrm A}$ 时 $\check\delta_-\le0$，增长率为正是新的结论；两者在 $c\approx0.6487$ 处相等（数值根，值约 $0.00545$；$(c_{\mathrm A},1)$ 上的数值计算只见这一处换号），在此之下新的下界较大，在此之上 $\check\delta_-$ 较大；上界仍只有 $\check\delta_+$。合起来，下界可取 $\max\bigl(\check\delta_-,\tfrac18\,\mathfrak e(x_+)\bigr)$。

**不能照搬的两处。** 正锥之外的方向（两个分量异号，$\lvert\varsigma\rvert>1$）：两个分量之积的一拍里的方括号是 $(1+y^2)+y(\mathsf a+\mathsf a^{-1})$，$\mathsf a=d_bw_b/(d_{\bar b}w_{\bar b})<0$，它不超过 $(1-y)^2$，可正可负，没有正的下界，这里的论证不给出结论。顶点标架上其余的态：同样的展开仍给出两个分量之积的乘法式（$y$ 换成 $\mu_k$，$1+3y^2$ 换成 $1+\lvert\mu\rvert^2$），条件概率 $\tfrac14$ 的一步也照样可用；但模的一拍 $m_k'=2(\mu_k+\mu_{k'}\mu_{k''})/(1+\lvert\mu\rvert^2)$ 不等于 $2\mu_k(1+\mu_k)/(1+\lvert\mu\rvert^2)$，标量部分不能像 $p'=\Psi(y)$ 那样伸缩求和，$c\le c_{\mathrm G}$ 时它们的横向仍没有证明。

证明。恒等式。由「顶点族的横向」的矩阵，$t_{b,k}'=\tfrac2{1+3y^2}\bigl(d_bt_{b,k}+\sigma_ky\,d_{\bar b}t_{\bar b,k}\bigr)$，$t_{\bar b,k}'=\tfrac2{1+3y^2}\bigl(\sigma_ky\,d_bt_{b,k}+d_{\bar b}t_{\bar b,k}\bigr)$；第二式乘以 $\sigma_k$（$\sigma_k^2=1$）即得第 1 条的矩阵，$v_\pm=(1,\pm\sigma_k)$ 在 $w$ 坐标里是 $(1,\pm1)$。矩阵的元非负、对角元为正，所以正锥不变；$y>0$ 时一拍之后两个分量都为正。记 $X=d_bw_b$，$Y=d_{\bar b}w_{\bar b}$，$e^{2\mathfrak z}=X/Y$，则

$$
(X+yY)(yX+Y)=XY\bigl((1+y^2)+y(e^{2\mathfrak z}+e^{-2\mathfrak z})\bigr)=XY\bigl((1+y)^2+4y\sinh^2\mathfrak z\bigr)=XY(1+y)^2(1+\mathfrak A),
$$

所以 $w_b'w_{\bar b}'=\tfrac{4(1+y)^2}{(1+3y^2)^2}\,d_bd_{\bar b}\,w_bw_{\bar b}\,(1+\mathfrak A)$；除以 $p'^2=\Psi(y)^2=\tfrac{4y^2(1+y)^2}{(1+3y^2)^2}$，再用 $y=d_ap$，即得第 2 条。第 3 条：$\varsigma=\tanh\bigl(\tfrac12\ln(w_b/w_{\bar b})\bigr)$，$\mathfrak z$ 比 $\operatorname{artanh}\varsigma$ 多 $\tfrac12\ln(d_b/d_{\bar b})$，即 $0$ 或 $\pm\tfrac12\ln\tfrac1c$，而 $\tanh(\tfrac12\ln\tfrac1c)=\varkappa(c)$；又 $w_b'/w_{\bar b}'=(e^{2\mathfrak z}+y)/(ye^{2\mathfrak z}+1)$，所以 $\varsigma'=\tfrac{(e^{2\mathfrak z}-1)(1-y)}{(e^{2\mathfrak z}+1)(1+y)}=\varkappa(y)\tanh\mathfrak z$。第 4 条：记上一拍的 $y$ 为 $y_-$。由第 3 条 $\lvert\varsigma\rvert\le\varkappa(y_-)$，所以 $\cosh^2(\operatorname{artanh}\varsigma)=1/(1-\varsigma^2)\le(1+y_-)^2/(4y_-)$；$\lvert\mathfrak z-\operatorname{artanh}\varsigma\rvert\le\tfrac12\ln\tfrac1c$，而 $\lvert\sinh(x+v)\rvert\le e^{\lvert v\rvert}\cosh x$，所以 $\sinh^2\mathfrak z\le\cosh^2(\operatorname{artanh}\varsigma)/c$。又 $y\le p=\Psi(y_-)=2y_-(1+y_-)/(1+3y_-^2)$，$(1+y)^2\ge1$，合起来 $\mathfrak A\le2(1+y_-)^3/\bigl(c(1+3y_-^2)\bigr)\le4/c$；最后一步因为 $(1+y)^3/(1+3y^2)$ 的导数是 $3(1+y)^2(1-y)^2/(1+3y^2)^2\ge0$，在 $y=1$ 处的值是 $2$。

下界。先记一条鞅的事实：若 $Z_n$ 是 $Z_0=0$、增量的绝对值不超过 $B$ 的鞅，则几乎必然 $Z_n/n\to0$。理由：增量两两正交，$\mathbb EZ_n^2\le B^2n$；由切比雪夫不等式，$\Pr\{\lvert Z_{j^2}\rvert>j^2/i\}\le i^2B^2/j^2$ 对 $j$ 可和，由博雷尔—坎泰利引理（文献结果，未在本书形式化；出处见 J.5.9 结论八第 2 条的证明），对每个正整数 $i$ 几乎必然只发生有限次；$j^2\le n<(j+1)^2$ 时 $\lvert Z_n-Z_{j^2}\rvert\le(2j+1)B$。用它两次。(i) 行的因子：取 $h$ 在第 $a$ 行为 $\tfrac89$、在另两行为 $-\tfrac49$，记 $P$ 为行的链的转移，则 $h-Ph$ 在第 $a$ 行为 $\tfrac23$、在另两行为 $-\tfrac13$，所以 $n_a-\tfrac n3$ 是一个增量有界的鞅加上 $h$ 的两个值之差，$\tfrac12(3n_a-n)\ln c=o(n)$ 几乎必然（这就是有限马尔可夫链的强大数律）。(ii) 记 $\mathfrak A_j$ 为第 $j$ 拍的 $\mathfrak A$。$j\ge1$ 时 $\tfrac12\ln(1+\mathfrak A_j)\in[0,\tfrac12\ln(1+4/c)]$，减去给定第 $j$ 拍之前的历史的条件期望，和是增量有界的鞅。由下界第 3 条所说的指定的行，在那一行上 $y=cp_j$，$\sinh^2\mathfrak z\ge\sinh^2(\tfrac12\ln\tfrac1c)=(1-c)^2/(4c)$，$\mathfrak A_j\ge(1-c)^2p_j/(1+cp_j)^2$，其余情形 $\mathfrak A_j\ge0$，所以那个条件期望不小于 $\tfrac18\,\mathfrak e(p_j)$。由恒等式，几乎必然 $\liminf_n\tfrac1n\ln\mathfrak Q_n\ge\tfrac18\liminf_n\tfrac1n\sum_{j<n}\mathfrak e(p_j)$。(iii) $\ell_n^2=\alpha_n^2+\beta_n^2=\tfrac12(w_b^2+w_{\bar b}^2)\ge w_bw_{\bar b}$，所以 $\ln\ell_n\ge\ln p_n+\ln\mathfrak Q_n$。剩下的是 $\ln p_n$ 与 $\mathfrak e(p_j)$ 的平均。$2\sqrt3-3\le c<1$：由结论 5 第 3 条，几乎必然从某一拍起 $p_n\ge x_+$，$\ln p_n$ 有界，$\mathfrak e(p_j)\ge\mathfrak e(x_+)$，得第 1 条。$2^{-3/2}<c<2\sqrt3-3$：顶点族的态不是平谱的态，$\lvert\zeta\rvert=\sqrt3\,p$。由 J.5.9 结论七第 2 条，$\Pr\{p_n<e^{-n/i}\}\le\mathsf C_{\mathrm f}\,3^{\theta/2}e^{-\theta n/i}\bigl(1+\mathsf t^n\lvert\zeta(0)\rvert^{-\theta}\bigr)$ 对 $n$ 可和，由博雷尔—坎泰利引理几乎必然从某一拍起 $p_n\ge e^{-n/i}$，对一切正整数 $i$；又 $p_n\le1$，所以 $\tfrac1n\ln p_n\to0$。由结论七第 3 条，$p_j<\varepsilon/\sqrt3$ 的拍所占份额的上极限不超过 $\mathsf C_{\mathrm f}\,\varepsilon^\theta$，$\mathfrak e$ 递增，所以 $\liminf_n\tfrac1n\sum_{j<n}\mathfrak e(p_j)\ge\mathfrak e(\varepsilon/\sqrt3)(1-\mathsf C_{\mathrm f}\,\varepsilon^\theta)$，得第 2 条。这里结论七第 2 条不可少：只知道份额为正，不排除长度与 $n$ 同阶的低谷使 $\ln p_n$ 与 $n$ 同阶。

精确式。存在：由 J.5.9 结论七第 2 条，从任一 $p_0>0$ 出发 $\mathbb Ep_n^{-\theta}$ 对 $n$ 有界，前 $n$ 拍的分布的平均在 $(0,1]\times$三行上是胎紧的；$\Psi$、$\Phi_4$ 在 $(0,1]$ 上连续，转移概率只依赖行，链是弱费勒的；由克雷洛夫—博戈留博夫定理（文献结果，未在本书形式化；出处与前提的写法见 J.5.9 结论七第 4 条的证明）有平稳概率。平稳概率的遍历分量仍是这条链在 $(0,1]\times$三行上的平稳概率（遍历分解，文献结果，未在本书形式化；O. Hernández-Lerma 与 J. B. Lasserre，*Markov Chains and Invariant Probabilities*（2003），[10.1007/978-3-0348-8024-4](https://doi.org/10.1007/978-3-0348-8024-4)，讲度量空间上的马尔可夫链的第 5 章），所以遍历的也有。$\varsigma$ 的一拍 $\varkappa(y)\tanh\mathfrak z$ 在 $[-1,1]$ 上对 $(p,\varsigma)$ 连续（$\tanh\mathfrak z$ 的分母不小于 $1-\varkappa(c)$），$[-1,1]$ 紧，所以以 $\pi$ 与任一 $\varsigma$ 起步，前 $n$ 拍的平均的 $(p,\text{行})$-边缘都是 $\pi$，同样得到提升 $\tilde\pi$；一拍之后 $\lvert\varsigma\rvert<1$，所以 $\tilde\pi\{\lvert\varsigma\rvert=1\}=0$，又第 $0$、$1$ 拍的状态与第 $1$、$2$ 拍的状态同分布，由恒等式第 4 条 $\mathfrak A_0\le4/c$ 几乎必然。以 $\tilde\pi$ 为初分布，$\tfrac12\ln(1+\mathfrak A_j)$ 是有界的平稳序列，由伯克霍夫遍历定理（文献结果，未在本书形式化；R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，讲遍历定理的一章），它的平均几乎必然收敛到一个极限 $L$，$\mathbb EL=\mathbb E_{\tilde\pi}\bigl[\tfrac12\ln(1+\mathfrak A)\bigr]$。由上面的 (i) 与 $\tfrac1n\ln p_n\to0$（这对一切 $p_0>0$ 成立，见上一段），$\tfrac1n\ln\sqrt{w_bw_{\bar b}}\,(n)\to L$。$\ell_n$ 与它的极限相同：$\ell_n^2\le\tfrac12(w_b+w_{\bar b})^2=2w_bw_{\bar b}\cosh^2(\operatorname{artanh}\varsigma_n)\le2w_bw_{\bar b}/(c\,p_{n-1})$（恒等式第 4 条的证明），而 $\tfrac1n\ln p_{n-1}\to0$。正锥里两个初值一拍之后都是正向量，彼此夹在对方的两个正的倍数之间，非负矩阵保持这个夹逼，所以它们的 $\sqrt{w_bw_{\bar b}}$ 之比有界：$L$ 不依赖横向初值，是 $(p,\text{行})$ 的路径的平移不变函数，$\pi$ 遍历，所以 $L$ 几乎必然是常数，等于 $\mathbb E_{\tilde\pi}\bigl[\tfrac12\ln(1+\mathfrak A)\bigr]$；这在 $\tilde\pi$-几乎每个起点上成立，投影下来是 $\pi$-几乎每个初态，再由夹逼推到正锥里每个横向初值。下界：对 (ii) 的条件期望的不等式取期望。$c\ge2\sqrt3-3$ 时，$\pi$ 向顶点类型的投影是 $(\mathrm u_n,p_n)$ 链的平稳概率，由「极化的平稳分布」第 1 条，它的 $p$-边缘是 $\mathfrak M$，支在 $\mathcal I$ 上。

## 顶点标架上其余的态

**设定。** 设单叶的态在随动坐标里只有第 $a$ 行的系数，即在那一行的顶点标架上对角，本征值 $\lambda_0>\lambda_1,\lambda_2,\lambda_3$（最大的单重），$\lambda_0$ 的本征向量是顶点 $q$。以 $q$ 作标号 $0$，记 $r_l=\lambda_l/\lambda_0\in[0,1)$，$r_{\max}$、$r_{\min}$ 为三者的最大与最小。顶点族的态三个比相等，$r=(1-p)/(1+3p)$，即 $p=(1-r)/(1+3r)$，$p$ 随 $r$ 递减。

**顶点标架上的态（手工推导）。** 设 $0<c<1$。

1. 夹逼。对每一条门序列，$q$ 一直是最大本征值的向量。每一拍三个比受同一个映射：第 $a$ 行当拍时 $r\mapsto r^2$；否则

   $$
   r\mapsto\Bigl(\frac{c\,r+\tfrac14(1-c)(1+r_1+r_2+r_3)}{c+\tfrac14(1-c)(1+r_1+r_2+r_3)}\Bigr)^2 .
   $$

   所以 $r_{\max}(n)$ 不超过从 $r_{\max}(0)$ 出发、走同一条门序列的顶点族轨道的比，$r_{\min}(n)$ 不低于从 $r_{\min}(0)$ 出发的那一条。用极化说：$r_{\max}(n)$ 对应的极化，不低于从 $r_{\max}(0)$ 对应的极化出发的顶点族轨道的极化。
2. 恒等式。对两个标号 $l\ne l'$，记 $l''$ 为第三个，$\mathfrak Y_{ll'}=(m_l-m_{l'})/(m_l+m_{l'})$（分母 $2(\lambda_0-\lambda_{l''})$ 为正）。每一拍，不要求任何量小，

   $$
   \mathfrak Y_{ll'}'=\varkappa(d_a\,m_{l''})\,\mathfrak Y_{ll'} .
   $$

3. 指数同步。设 $2\sqrt3-3\le c<1$，且 $r_{\max}(0)$ 对应的极化不低于 $x_+$。则对每一条门序列、每一拍，$m_l\ge\tfrac14(5x_+-1)>0$，并且

   $$
   \lvert\mathfrak Y_{ll'}(n)\rvert\ \le\ \lvert\mathfrak Y_{ll'}(0)\rvert\;\varkappa\bigl(\tfrac c4(5x_+-1)\bigr)^n .
   $$

   三个模按几何级数趋于相等，态在随动坐标里按指数贴近 $q$ 的顶点族（例：每拍的因子在 $c=0.6,\ 0.8$ 约为 $0.326$、$0.121$）。最大本征值单重的态几乎必然从某一拍起满足这个条件。
4. 横向。第 $k$ 列一对的一拍矩阵是「顶点族的横向」里的 $M$ 把 $y$ 换成 $\mu_k=d_am_k$、把 $\Psi(y)/y$ 换成 $2(1+\mu_k)/(1+\lvert\mu\rvert^2)$，基 $v_\pm$ 不变。$n$ 拍的标量因子之积是

   $$
   \frac{m_k(n)}{m_k(0)}\,c^{\,2n_a-n}\prod_{j<n}\omega_k(j),\qquad \omega_k=\frac{\mu_k(1+\mu_k)}{\mu_k+\mu_{k'}\mu_{k''}},
   $$

   在第 3 条的条件下，对每一条门序列 $\sum_j\lvert\ln\omega_k(j)\rvert<\infty$。记 $\bar\varkappa_{\mathrm G}=\varkappa\bigl(\tfrac c4(5x_+-1)\bigr)$，$\check\varsigma_{\mathrm G}$、$\check\nu^{\mathrm G}_\pm$、$\check\delta^{\mathrm G}_\pm$ 为「锐化的横向锥」里的量把 $\bar\varkappa$ 换成 $\bar\varkappa_{\mathrm G}$。在第 3 条的条件下，对每一条门序列、每一个 $n$，从 $v_+$ 出发的扰动满足

   $$
   \Bigl(\frac{m_k(n)}{m_k(0)}\prod_{j<n}\omega_k(j)\Bigr)c^{\,n_a}\Bigl(\frac{\check\nu^{\mathrm G}_-}{c}\Bigr)^{n-n_a}\le\ell_n\le\sqrt{1+\check\varsigma_{\mathrm G}^2}\Bigl(\frac{m_k(n)}{m_k(0)}\prod_{j<n}\omega_k(j)\Bigr)c^{\,n_a}\Bigl(\frac{\check\nu^{\mathrm G}_+}{c}\Bigr)^{n-n_a},
   $$

   几乎必然 $\check\delta^{\mathrm G}_-\le\liminf\tfrac1n\ln\ell_n\le\limsup\tfrac1n\ln\ell_n\le\check\delta^{\mathrm G}_+$。$\check\delta^{\mathrm G}_->0$ 当且仅当 $c>c_{\mathrm G}$，$c_{\mathrm G}\approx0.5852428$ 是 $\tfrac14\sqrt c\,(1+c)(5x_+-1)=1$ 的数值根。所以 $c_{\mathrm G}<c<1$ 时，这类态每一列从 $v_+$ 出发的横向扰动几乎必然按正的速率增长（例：$c=0.6$ 时 $[\check\delta^{\mathrm G}_-,\check\delta^{\mathrm G}_+]\approx[0.0019,\,0.0406]$）。顶点族的第 4 条那样的 $\eta$ 展开，对这类态没有证明。

证明。第 1 条：由「六个标架上的本征值」的等价写法，顶点标架那一行当拍时每个本征值自成一块，$\lambda_i'\propto\lambda_i^2$；否则四个一块，$\lambda_i'\propto\bigl(c\lambda_i+\tfrac14(1-c)\bigr)^2$，除以 $\lambda_0$ 的像，并用 $1/\lambda_0=1+r_1+r_2+r_3$，即得那个映射。$x\mapsto(c\,r+x)/(c+x)$ 在 $r<1$ 时对 $x>0$ 递增，又对 $r$ 递增；顶点族的映射是 $1+r_1+r_2+r_3$ 取 $1+3r$ 的那一个。$1+3r_{\min}\le1+r_1+r_2+r_3\le1+3r_{\max}$，所以 $r_{\max}'$ 不超过族的映射在 $r_{\max}$ 处的值，$r_{\min}'$ 不低于它在 $r_{\min}$ 处的值；族的映射对 $r$ 递增，归纳即得。$r<1$ 推出像小于一，所以 $q$ 保持最大。

第 2 条：以 $q$ 作标号 $0$，$\mu=d_a\,m$，由 $Q$ 的式子

$$
Q_l-Q_{l'}=\frac{2(\mu_l-\mu_{l'})(1-\mu_{l''})}{1+\lvert\mu\rvert^2},\qquad Q_l+Q_{l'}=\frac{2(\mu_l+\mu_{l'})(1+\mu_{l''})}{1+\lvert\mu\rvert^2},
$$

相除，$d_a$ 在 $(\mu_l-\mu_{l'})/(\mu_l+\mu_{l'})$ 里约去。

第 3 条：$m_l=(1+r_l-r_{l'}-r_{l''})/(1+r_1+r_2+r_3)\ge(1-2R)/(1+3R)$，$R=r_{\max}$。由第 1 条与结论 5 第 3 条，对每一条门序列 $R\le(1-x_+)/(1+3x_+)$，代入得 $(1-2R)/(1+3R)\ge\tfrac14(5x_+-1)$。$d_a\ge c$，$\varkappa$ 递减，由第 2 条即得。$\lvert m_l-m_{l'}\rvert\le2\lvert\mathfrak Y_{ll'}\rvert$，三个模相等就是顶点族。最后一句：$r_{\max}(0)<1$，从它出发的顶点族轨道的极化为正，由结论 5 第 3 条几乎必然从某一拍起不低于 $x_+$，而 $r_{\max}(n)$ 不超过那条轨道的比。

第 4 条：J.5「顶点族的横向」括号里写出了只有第 $a$ 行系数的任意态的一对的一拍矩阵；以 $q$ 作标号 $0$ 时 $\zeta_{a,k}=s_km_k$，所以 $\epsilon_k\mu_{a,k}=\sigma_k\mu_k$，在 $v_\pm$ 下它是 $\tfrac{2(1+\mu_k)}{1+\lvert\mu\rvert^2}\operatorname{diag}\bigl(1,\varkappa(\mu_k)\bigr)K$。模的一拍 $m_k'=2(\mu_k+\mu_{k'}\mu_{k''})/(1+\lvert\mu\rvert^2)$，所以 $\tfrac{2(1+\mu_k)}{1+\lvert\mu\rvert^2}=\tfrac{m_k'}{d_am_k}\,\omega_k$，逐拍相乘，再乘上第 $a$ 行当拍时的 $K=cI$，即得标量因子。由第 3 条，三个 $\mu_l$ 都不小于 $\tfrac c4(5x_+-1)$，它们两两之比与一的差按几何级数趋于零，而三者相等时 $\omega_k=1$，所以 $\lvert\ln\omega_k(j)\rvert$ 按几何级数可和。$\varsigma$ 的递推同「锐化的横向锥」，只是 $\varkappa(y)$ 换成 $\varkappa(\mu_k)\le\bar\varkappa_{\mathrm G}$，所以 $\lvert\varsigma_n\rvert\le\check\varsigma_{\mathrm G}$，两个界与「锐化的横向锥」第 2 条的证明相同。几乎必然的界：$m_k\in[\tfrac14(5x_+-1),1]$，$\prod\omega_k$ 有界且离零有界，$n_a/n\to\tfrac13$。$\check\delta^{\mathrm G}_->0$ 的条件按「锐化的横向锥」第 3 条的证明化为 $\tfrac c4(5x_+-1)>\sqrt c/(1+c)$，即 $\tfrac14\sqrt c\,(1+c)(5x_+-1)>1$，左边随 $c$ 递增。

## 纯度门槛的下界

**命题（手工推导）。** 称保留率 $c$ 有纯度门槛，若存在 $\lambda_{\mathrm a}<1$ 与 $\lambda_{\mathrm b}>\tfrac14$，使最大本征值不小于 $\lambda_{\mathrm a}$ 的每一个单叶的态，对每一条门序列、每一拍，最大本征值都不小于 $\lambda_{\mathrm b}$。「从顶点到根的通道」第 7 条说 $c\ge c_1$ 时有（$\lambda_{\mathrm a}=\lambda_{\mathrm b}=\hat\lambda_+$）。记 $c_1^\sharp$ 为有纯度门槛的 $c$ 的下确界。则 $0<c<2\sqrt3-3$ 时没有纯度门槛：正文的初态（轴顶点，$p_0=1$，纯态）沿每一拍都把顶点送到半整顶点的门序列，$p_n=\Phi_4^{\,n}(1)\to0$，最大本征值 $\tfrac14(1+3p_n)\to\tfrac14$；每一拍都有这样的门。所以 $2\sqrt3-3\le c_1^\sharp\le c_1$。J.5.9 结论六定出 $c_1^\sharp=\tfrac12$：有纯度门槛的 $c$ 恰是区间 $(\tfrac12,1]$，下确界取不到。

证明。从轴顶点出发，$64$ 个门里有 $32$ 个把它送到半整顶点；从半整顶点出发有 $48$ 个（「门把二十四胞的顶点互换」的概率 $\tfrac12$ 与 $\tfrac34$）。那一拍 $p'=\Phi_4(p)$。$c<2\sqrt3-3$ 时 $\Phi_4(y)<y$ 在 $(0,1]$ 上成立（结论 5 的证明），$\Phi_4$ 递增，所以 $\Phi_4^{\,n}(1)$ 单调降到 $\Phi_4$ 在 $[0,1]$ 上最大的不动点 $0$。顶点族的最大本征值是 $\tfrac14(1+3p)$。这与纯度引理是同一种“对每一条门序列”的量词：这里连纯态也被一条门序列驱使趋于平谱。J.5 结论 4 第 4 条 (i) 还给出几乎必然的版本：几乎每条门序列都无穷多次把一切单叶的态同时带到平谱的任意小邻域里；这是无穷多次任意接近，不是趋于平谱。

## 数值（`NUM`）

- 窗口法（「锐化的横向锥」之外的一段）。几乎必然 $\tfrac1n\ln\ell_n=-\tfrac13\ln c+\tfrac23\ln\tfrac{1+c}2+\tfrac1n\sum_j\ln\bigl(1+\mathfrak s_j\varkappa(c)\varsigma_j\bigr)+o(1)$，和取遍当拍不是第 $a$ 行的拍（由「顶点族的横向」第 2 至 4 条证明里的标量因子与 $n_a/n\to\tfrac13$）。对最近 $6$ 拍的行组成的每个窗口，从 $p\in\mathcal I$、$\lvert\varsigma\rvert\le\check\varsigma$ 的盒子出发，按单调的一拍映射推 $5$ 拍，得到窗口末拍那一项的下界；窗口组成有限、不可约的马尔可夫链，由强大数律（文献结果），时间平均几乎必然不小于各窗口下界按平稳概率的加权和。区间算术（十进制 $30$ 位的朴素区间运算，$c$ 也取成区间）的分段如下：左端取比 $2\sqrt3-3$ 大约 $3\times10^{-18}$ 的点，从左端起每段宽 $0.005$ 切 $14$ 段，第 $15$ 段补到 $0.535$，再从 $0.535$ 到 $0.6$ 每段宽 $0.005$ 切 $13$ 段，共 $28$ 段；每段里 $x_+$ 的下界取段左端的值（第一段取 $\tfrac13$），$\lvert\varsigma\rvert$ 的界取该段上 $\check\varsigma$ 的一个上界，并用区间算术核验它在一拍下不变；窗口是最近 $6$ 拍的行，向前推 $5$ 拍。各段下界不小于 $0.022$（最小的是 $[0.595,\,0.6]$ 一段的 $0.0222$，左端一段是 $0.0373$，都向下舍入）。这是数值，不是证明；这一段上增长率为正已由「横向失稳的恒等式与下界」证明，那里证明的下界较小（$c=0.5$ 时约 $0.0112$）。另一组带余量的浮点计算（每步按相对 $10^{-12}$ 放宽，不是区间算术）用 $8$ 拍的窗口把同一段等分成 $400$ 段，最小下界 $0.02448$；$10$ 拍窗口在单点 $c=0.5,\ 0.55,\ 0.6$ 给出的下界是 $0.04692,\ 0.03437,\ 0.024638$，与 J.5 数值一节的蒙特卡洛值（$0.0471,\ 0.0344,\ 0.0246$）一致。
- 一般的顶点标架态的窗口。同样的方法，盒子换成第 3 条的模的区间与 $\lvert\varsigma\rvert\le\check\varsigma_{\mathrm G}$：带余量的浮点计算（$8$ 拍窗口，同一段等分成 $400$ 段）在 $2\sqrt3-3\le c\le0.6$ 上给出下界不小于 $0.0244$（最小 $0.02448$）；两段另用区间算术（$6$ 拍窗口）核对，左端到 $0.4691$ 一段是 $0.0179$，$[0.595,\,0.6]$ 是 $0.0222$，都为正。其余各段没有用区间算术重算。
- 夹逼与恒等式。$c=0.47,\ 0.55,\ 0.7,\ 0.9$ 各 $300$ 个随机的顶点标架态，各走 $200$ 拍：第 2 条的恒等式误差不超过 $4.6\times10^{-15}$，第 1 条的夹逼没有一次例外。
- 顶点族的增长率与 $\gamma_c$。两个指数都是「从顶点到根的通道」里同一个 $\ln f$ 的时间平均（第 3、6 条），基项相同，差只来自 $\ln\bigl(1+\mathfrak s\varkappa(c)\beta/\alpha\bigr)$ 沿两端的轨道。根一端 $\beta/\alpha=(r_b-r_{\bar b})/(1-r_a)$，轨道取在不变立方体 $[0,r_*]^3$ 里（「根标架旁的同步」第 2 条，$c\ge0.55$）。用同一组窗口对两个指数分别求包络（$10$ 拍窗口，带余量的浮点）：

  | $c$ | 顶点族增长率 | $\gamma_c$ | 差（顶点族减 $\gamma_c$） | $(\gamma_c-\text{增长率})/\eta^4$ |
  | --- | --- | --- | --- | --- |
  | 0.55 | $[0.034371,\,0.034385]$ | $[0.034740,\,0.034835]$ | $[-4.64,\,-3.56]\times10^{-4}$ | $[0.0086,\,0.0113]$ |
  | 0.6 | $[0.0246382,\,0.0246392]$ | $[0.0248914,\,0.0248964]$ | $[-2.581,\,-2.523]\times10^{-4}$ | $[0.0098,\,0.0101]$ |
  | 0.7 | $0.0115860$ | $0.0116534$ | $[-6.746,\,-6.743]\times10^{-5}$ | $0.00833$ |
  | 0.8 | $0.00438782$ | $0.00439819$ | $-1.0371\times10^{-5}$ | $0.00648$ |
  | 0.9 | $0.000949802$ | $0.000950303$ | $-5.00798\times10^{-7}$ | $0.00501$ |
  | 0.95 | $0.000222083$ | $0.000222110$ | $[-2.7599,\,-2.7598]\times10^{-8}$ | $0.00442$ |

  区间的两端都向外舍入；只写一个数的项，包络两端舍入到所写的位数都是这个数。在表中各点，顶点族的增长率都小于 $\gamma_c$。最后一列从 $c=0.6$ 起在表中各点依次下降，趋向 $\tfrac1{256}\approx0.0039$（J.5「顶点族的横向」后的展开）；$c=0.55$ 与 $0.6$ 的区间重叠。$c=0.6,\ 0.7,\ 0.9$ 三点另用区间算术（$8$ 或 $9$ 拍窗口）独立求包络，所得的区间与表中对应的包络都相交（$c=0.6$ 时包含它），$c$ 取区间 $[0.6999,\,0.7]$ 时差也为负。带余量的浮点自适应细分在 $0.7\le c\le0.98$ 上各段的差都为负。表中 $\gamma_c$ 的包络与 J.5 数值一节的蒙特卡洛值（$0.03479,\ 0.02489,\ 0.01165,\ 0.004398,\ 0.000950,\ 0.000222$）一致，比「从顶点到根的通道」第 5 条的 $[\delta_-(\xi_{\mathrm r}),\delta_+(\xi_{\mathrm r})]$ 窄得多。
- 平稳分布的均值。单条链两百万拍，$\mathfrak M$ 的均值在 $c=0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 是 $0.836,\ 0.929,\ 0.970,\ 0.990,\ 0.998$。

## 尚未证明的部分

- 顶点族的横向，$2^{-3/2}<c<2\sqrt3-3$：增长率为正已由「横向失稳的恒等式与下界」证明，但下界不显式（依赖 J.5.9 结论七的常数），也没有 $\check\delta_\pm$ 那样的两侧界：极化的下极限是零（结论 5 第 2 条），窗口里 $p$ 的区间是整个 $[0,1]$，逐窗口的界退化。这一段极化的平稳分布存在（J.5.9 结论七第 2 条的矩界在顶点族内取克雷洛夫—博戈留博夫极限，见「横向失稳的恒等式与下界」的证明），唯一性、支集与是否奇异没有证明。$2\sqrt3-3\le c\le c_{\mathrm A}$：下界 $\tfrac18\,\mathfrak e(x_+)$ 与上界 $\check\delta_+$ 已证，两者之间较紧的下界只有上一节的区间算术数值（$c=2\sqrt3-3$ 本身不在其中）。指数的精确式只对平稳概率几乎每个初态成立；$c\le c_{\mathrm A}$ 时正锥之外的横向方向没有结论。
- 支集：$c=c_{\mathrm L}$ 与 $2\sqrt3-3\le c<c_{\mathrm L}$ 时支集是否为整个 $\mathcal I$；$\mathfrak M$ 的矩的显式值。
- 顶点标架上其余的态：$2\sqrt3-3\le c\le c_{\mathrm G}$ 时的横向只有数值，$c<2\sqrt3-3$ 时没有结果（「横向失稳的恒等式与下界」的论证不能照搬，见那里）；$\eta$ 的展开，以及每列里另一个奇异值是否收缩，没有证明。
- 顶点族的增长率与 $\gamma_c$：$\eta$ 不小时谁大只有数值；$c>0.98$ 时差约为 $\tfrac1{256}\eta^4$，与 J.5 里 $\eta$ 足够小的结论之间的空档没有估计；$c<0.5001$ 时 $\gamma_c$ 本身不是定理；$0.5001\le c<0.55$ 时 $\gamma_c$ 由 [J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「保留率低于 0.55 时的根标架」第 3 条有定义（从正区出发的轨道），但没有比较。
- 纯度门槛：$\lambda_{\mathrm a}$ 给定时最好的 $\lambda_{\mathrm b}$（$c_1^\sharp=\tfrac12$ 与有纯度门槛的 $c$ 的范围已由 J.5.9 结论六定出）。
