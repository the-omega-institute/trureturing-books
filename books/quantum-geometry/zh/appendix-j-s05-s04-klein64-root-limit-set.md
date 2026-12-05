# J.5.4 根标架上的极限集：一个记着门历史的康托集 {#sec-klein64-root-limit-set}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「根标架旁的同步」证明了：$0.55\le c<1$ 时，在某个根标架上对角、在正区里或十二个区域 $U$ 里的态，三个比 $r=(r_1,r_2,r_3)$ 最终只是门的历史的函数（第 3 条）；行不断更换时它几乎必然不收敛（结论 4 第 3 条），每换一次行就相当于从根线重新出发（第 7 条）。那么它最终在哪个集合上游荡，它的位置又留住了多少门的历史？答案是：三个映射 $F_a$ 在立方体 $T=[0,r_*]^3$ 上构成一个迭代函数系，它的吸引子 $\mathfrak K$ 是一个康托集。三片一级的像两两之间按上确界范数的距离恰为 $\mathfrak G=\varkappa_c^2-r_*^2>0$（强分离），由无穷的行历史（最近的一拍在前）到 $\mathfrak K$ 的编码映射是同胚，所以 $\mathfrak K$ 的每个点唯一决定一整条过去的行序列。对每个初态与每一条门序列，轨道以指数速度贴近 $\mathfrak K$，并贴近它最近 $k$ 拍的柱集；几乎必然，它的 $\omega$ 极限集就是 $\mathfrak K$，经验分布弱收敛到行的平稳链经编码映射推出的测度。

标题里“记着门历史”是比喻，精确的说法是一条读回的界。根标架上对角的态在第 $n$ 拍离 $\mathfrak K$ 不超过 $Cq_1^{\,n}$；位置与 $\mathfrak K$ 里历史以实际各拍的行开头的点相差小于 $\tfrac12\mathfrak H^2(\mathfrak G/\mathfrak H^2)^{2^k}$ 时，最近 $k+1$ 拍当拍的行由位置唯一读出（第 9 条）。所以第 $n$ 拍能保证读回的是最近 $\ln n/\ln2-O(1)$ 拍，更早的历史压在双指数小的尺度里。双指数型不能改进为单指数型：有两条只在往回数第 $k+1$ 拍不同的历史，它们的极限点相距不超过 $\bigl(4\varkappa_c^2/(1+c)^2\bigr)^{2^k}$ 的常数倍。另一方面，最近 $n$ 拍都是同一行的柱集，直径恰为 $r_*-g^n(0)$，只按指数缩小。

维数方面证明了上界：$\operatorname{dim}_{\mathrm H}\mathfrak K\le\mathfrak U(c)$，$\mathfrak U$ 由两个显式的李普希茨常数定出，例如 $c=0.9$ 时不超过 $0.3563$；$\eta\to0$ 时 $\operatorname{dim}_{\mathrm H}\mathfrak K\cdot\ln(1/\eta)$ 的上极限不超过 $0.8392$。没有证明的是：维数的下界与精确常数（数值约 $0.6/\ln(1/\eta)$），平稳测度的维数，以及 $c$ 在 $c_0\approx0.5437$（$c^3+c^2+c=1$ 的实根）与约 $0.5481$ 之间时的强分离；$c=c_0$ 时有两条历史给出同一个态。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另用到文献结果（哈钦森定理、康托集的拓扑刻画、外尔不等式，以及 J.5 已引用的有限马尔可夫链的强大数律），以及浮点证据（`NUM`）与解释，各处分别标明。

**记号。** 沿用 J.5：$c=1-\eta$；随动坐标、当拍的行及其马尔可夫链（每拍留在原行的概率 $\tfrac12$，换到另两行各 $\tfrac14$）、$a_n$（从第 $n$ 拍到第 $n+1$ 拍当拍的行），一行 $a$ 之外的两行记作 $b,\bar b$；正区（结论 6）；「根标架旁的同步」里的三个比 $r=(r_1,r_2,r_3)$、一拍 $F_a$、$N$、$g$、$r_*=s_*^2$、上确界范数 $\lVert\cdot\rVert$、$T=[0,r_*]^3$、$U$、$q(\rho)$、$\rho_1$、$q_1$、$C$、$\mathcal B_*$、$\mathfrak n_n$ 与 $Y_n$、$\hat\gamma_c$、$\gamma_c$；$\varkappa(y)=(1-y)/(1+y)$（「顶点族的横向」）；$\mathfrak d_n$、$\mathfrak d_n^*$、$z_1,\dots,z_4$、$\mathcal D_\circ$、$\eta_*$、$\eta_{**}$（J.5.2）。本页另引入的记号只在本页有效：$\varkappa_c=\varkappa(c)$，于是 $g(0)=\varkappa_c^2$；区域 $\widetilde T$；行的历史 $\mathfrak y=\mathfrak y_1\mathfrak y_2\cdots\in\{1,2,3\}^{\mathbb N}$（$\mathfrak y_1$ 是最近的一拍），有限的词 $\mathfrak y_1\cdots\mathfrak y_n$ 与 $F_{\mathfrak y_1\cdots\mathfrak y_n}=F_{\mathfrak y_1}\circ\cdots\circ F_{\mathfrak y_n}$，$a^n$ 是 $n$ 个 $a$，$a^\infty$ 是无穷个；编码映射 $\mathfrak f$；吸引子 $\mathfrak K$；间隙 $\mathfrak G$；门槛 $c_0$；常数 $\mathfrak H$；界 $\mathfrak M_n$；行的平稳链按“最近的一拍在前”读出的分布 $\mathbb P$（长 $n$ 的词的概率是 $\tfrac13$ 乘以 $n-1$ 个因子，相邻两个字母相同时因子是 $\tfrac12$，不同时是 $\tfrac14$）；凸集 $T^{(a)}$、权 $\mathfrak k$、界 $\mathfrak X_{=}$、$\mathfrak X_{\ne}$、李普希茨常数 $\mathfrak Q_{=}$、$\mathfrak Q_{\ne}$ 与维数上界 $\mathfrak U(c)$。证明里临时用的字母只在所在的那一段有效，与 J.5 的同名记号无关：$\mathfrak x=\sqrt{2c-1}$，三行的置换 $\pi$，点 $x,y,w$，点 $\hat p$、$\tilde p$，距离 $\Delta'$、$\Delta_k$，界 $\mathfrak b_k$，函数 $f$，实数 $y_\star$、$\sigma$。下文单说“J.5 第 $n$ 条”，都指「根标架旁的同步」的第 $n$ 条。

## 三个映射的吸引子

**吸引子与编码（手工推导）。** 设 $c$ 大于约 $0.5481$，使 $q(r_*)<1$（J.5「根标架旁的同步」第 3 条；$0.55\le c<1$ 都在其中）。

1. 迭代函数系。每个 $F_a$ 把 $T$ 映进 $T$，按 $\lVert\cdot\rVert$ 的李普希茨常数不超过 $q(r_*)$。对每条历史 $\mathfrak y$，极限 $\mathfrak f(\mathfrak y)=\lim_nF_{\mathfrak y_1\cdots\mathfrak y_n}(x)$ 存在、与 $x\in T$ 无关，且 $\lVert F_{\mathfrak y_1\cdots\mathfrak y_n}(x)-\mathfrak f(\mathfrak y)\rVert\le r_*\,q(r_*)^n$。记 $\mathfrak K=\mathfrak f\bigl(\{1,2,3\}^{\mathbb N}\bigr)$。它满足 $\mathfrak K=F_1(\mathfrak K)\cup F_2(\mathfrak K)\cup F_3(\mathfrak K)$，并且在 $T$ 的非空紧子集里是满足这个式子的唯一一个（哈钦森定理，文献结果，未在本书形式化）。$F_a\bigl(\mathfrak f(\mathfrak y)\bigr)=\mathfrak f(a\mathfrak y)$；对三行的置换 $\pi$，$\mathfrak f(\pi\mathfrak y)=\pi\,\mathfrak f(\mathfrak y)$，所以 $\mathfrak K$ 在置换下不变。$\mathfrak f(a^\infty)$ 是 $F_a$ 的不动点：第 $a$ 个比是 $r_*$，另两个是零，即同一行一直当拍时的极限，在第 $a$ 行的顶点标架里是 J.3 两个槽上带相干的闭合帧（J.5 第 3 条）。
2. 一个更小的不变区域。记 $\widetilde T=\{r\in T:\ r_l+\varkappa_c\,r_m\le r_*,\ l\ne m\}$。$c\ge c_0$ 时每个 $F_a$ 把 $\widetilde T$ 映进自身，所以 $\mathfrak K\subset\widetilde T$。于是在 $F_a(\mathfrak K)$ 上，第 $a$ 个比在 $[g(0),r_*]$ 里，另两个比在 $[0,r_*^2]$ 里，四个端点都取到：$\mathfrak f(a^\infty)$ 取 $r_*$ 与 $0$；$\mathfrak f(ab^\infty)=F_a\bigl(\mathfrak f(b^\infty)\bigr)$ 的第 $a,b,\bar b$ 个比依次是 $g(0)$、$r_*^2$、$\varkappa_c^2r_*^2$。
3. 强分离与康托集。对 $a\ne b$，

   $$
   \min\bigl\{\lVert x-y\rVert:\ x\in F_a(\mathfrak K),\ y\in F_b(\mathfrak K)\bigr\}=\mathfrak G=g(0)-r_*^2=\varkappa_c^2-r_*^2>0,
   $$

   由 $\mathfrak f(ab^\infty)$ 与 $\mathfrak f(ba^\infty)$ 取到。所以 $\mathfrak f$ 是由 $\{1,2,3\}^{\mathbb N}$（乘积拓扑）到 $\mathfrak K$ 的同胚，$\mathfrak K$ 是康托集（紧、没有孤立点、完全不连通的可度量化空间都同胚于康托三分集，文献结果，未在本书形式化），它的每个点唯一决定一条历史。例：$c=0.55,\ 0.9,\ 0.99$ 时 $\mathfrak G$ 约为 $0.01146,\ 0.002760,\ 2.525\times10^{-5}$；$c\to1$ 时 $\mathfrak G=\tfrac14\eta^2+O(\eta^3)$。
4. 门槛 $c_0$。$\mathfrak G>0$ 当且仅当 $\varkappa_c>r_*$，当且仅当 $c>c_0$，$c_0\approx0.543689$ 是 $c^3+c^2+c=1$ 的实根。$c=c_0$ 时 $\mathfrak G=0$：对 $T$ 里的任一点 $x$，$\lim_nF_aF_b^n(x)=\lim_nF_bF_a^n(x)$，即“第 $b$ 行一直当拍、最后一拍换成第 $a$ 行”与“第 $a$ 行一直当拍、最后一拍换成第 $b$ 行”这两条历史给出同一个态。$c$ 在 $c_0$ 与约 $0.5481$ 之间时 $\mathfrak G>0$ 仍成立，但第 1 条的压缩没有证明，$\mathfrak K\subset\widetilde T$、强分离与编码的单射都没有证明。

证明。第 1 条：$F_a(T)\subset T$ 与李普希茨常数见 J.5 第 2 条 (b) 与第 3 条的证明（取 $\rho=r_*$；只用到 $r_*\le\tfrac14(1+c)^2$）。$T$ 的直径是 $r_*$；两条历史的前 $n$ 个字母相同时，两点都在 $F_{\mathfrak y_1\cdots\mathfrak y_n}(T)$ 里，由此得极限存在与误差界。由 $F_{\pi a}(\pi r)=\pi F_a(r)$（J.5 第 4 条的证明）得等变性。

第 2 条：$N\ge1+c$，所以 $\sqrt{r_b'}=\bigl((1+c)r_b+(1-c)r_{\bar b}\bigr)/N\le r_b+\varkappa_cr_{\bar b}$，在 $\widetilde T$ 里不超过 $r_*$；不当拍的两个比一拍之后不超过 $r_*^2$。$\widetilde T$ 的六条不等式分三类。(i) $(l,m)$ 为 $(b,\bar b)$ 或 $(\bar b,b)$：$r_b'+\varkappa_cr_{\bar b}'\le(1+\varkappa_c)r_*^2$。(ii) $(l,m)$ 为 $(b,a)$ 或 $(\bar b,a)$：$r_a'=g(r_a)\le r_*$，所以 $r_b'+\varkappa_cr_a'\le r_*^2+\varkappa_cr_*$。(iii) $(l,m)$ 为 $(a,b)$ 或 $(a,\bar b)$：由 $\widetilde T$，$r_b,r_{\bar b}\le(r_*-r_a)/\varkappa_c$，所以 $\sqrt{r_b'}\le(1+\varkappa_c)(r_*-r_a)/\varkappa_c$，与 $\sqrt{r_b'}\le r_*$ 相乘得 $\varkappa_cr_b'\le(1+\varkappa_c)r_*(r_*-r_a)$；$g$ 凸（J.5 第 1 条），在 $[0,r_*]$ 上位于弦之下，$r_*-g(r_a)\ge(r_*-g(0))(r_*-r_a)/r_*$。三类分别归结为 $(1+\varkappa_c)r_*^2\le r_*$、$r_*^2+\varkappa_cr_*\le r_*$ 与 $(1+\varkappa_c)r_*^2\le r_*-g(0)$。以 $\mathfrak x=\sqrt{2c-1}$ 为参数，$c=\tfrac12(1+\mathfrak x^2)$，$s_*=(1-\mathfrak x)/(1+\mathfrak x)$，三条不等式两边之差都是分母为正的有理式，分子依次是 $(1-\mathfrak x)^2(\mathfrak x^4+2\mathfrak x^3+14\mathfrak x-1)$、$(1-\mathfrak x)^2(\mathfrak x^4+6\mathfrak x^3+10\mathfrak x-1)$ 与 $4(1-\mathfrak x)^3(\mathfrak x^4+4\mathfrak x^3+4\mathfrak x^2+8\mathfrak x-1)$；三个四次式在 $\mathfrak x>0$ 上递增，正根约为 $0.0714$、$0.0994$、$0.1173$。$c\ge c_0$ 时 $\mathfrak x\ge0.2956$，三条都成立。$\widetilde T$ 闭，$0\in\widetilde T$，从 $x=0$ 取第 1 条的极限即得 $\mathfrak K\subset\widetilde T$。端点：$\mathfrak f(b^\infty)$ 的第 $a$ 个比是零，代入一拍的式子（$N=1+c$）即得 $\mathfrak f(ab^\infty)$；$g$ 递增，第 $a$ 个比的最小值是 $g(0)$。

第 3 条：在 $F_a(\mathfrak K)$ 上第 $a$ 个比不小于 $g(0)$，在 $F_b(\mathfrak K)$ 上它是不当拍的比，不超过 $r_*^2$，所以最小值不小于 $\mathfrak G$；$\mathfrak f(ba^\infty)$ 的三个比由 $\mathfrak f(ab^\infty)$ 的交换 $a,b$ 得到，两点相距恰为 $\mathfrak G$。$F_a$ 在 $T$ 上单射：$g$ 严格递增，定出 $r_a$，于是 $N$ 已知；$\bigl(\sqrt{r_b'},\sqrt{r_{\bar b}'}\bigr)$ 是 $(r_b,r_{\bar b})$ 经一个行列式为 $4c$ 的线性映射再除以 $N$，各分量非负，开方可逆。两条历史若在第 $j$ 个字母第一次不同，两点是同一个单射 $F_{\mathfrak y_1\cdots\mathfrak y_{j-1}}$ 在两片不相交的 $F_{\mathfrak y_j}(\mathfrak K)$、$F_{\mathfrak y_j'}(\mathfrak K)$ 里的点的像，所以不同；$\mathfrak f$ 连续（第 1 条的误差界）、单射、定义域紧，所以是同胚。$\mathfrak G>0$ 见第 4 条。

第 4 条：$\mathfrak G=(\varkappa_c-r_*)(\varkappa_c+r_*)$。$\varkappa_c-r_*$ 写成 $\mathfrak x$ 的有理式，分母为正，分子是 $2(1-\mathfrak x)(\mathfrak x^3+\mathfrak x^2+3\mathfrak x-1)$；三次式对 $\mathfrak x>0$ 递增，以 $2c=1+\mathfrak x^2$ 消去 $\mathfrak x$ 的结式是 $8(c^3+c^2+c-1)$，它对 $c$ 也递增，所以两者在同一点 $c_0$ 变号。$c=c_0$ 时 $F_a(T)\subset T$ 仍成立（要 $c$ 大于约 $0.5098$），同一行一直当拍时轨道趋于那一行的不动点（J.5 第 3 条的证明，只用到 $\tfrac12<c<1$ 与 $r_*<\tfrac14(1+c)^2$）；$F_a$ 连续，两个极限分别是第 2 条算出的两点，$\mathfrak G=0$ 时它们相等。

## 轨道怎样落到 $\mathfrak K$ 上

**对每一条门序列（手工推导）。** 设 $0.55\le c<1$，态在某个根标架上对角，在正区里或十二个区域 $U$ 里（J.5「根标架旁的同步」第 2 条），以最大本征值的向量作标号 $0$，三个比是 $r(n)$。

5. 对每个这样的初态与每一条门序列，有只依赖于 $c$ 与 $\max_lr_l(0)$ 的 $C$，使对一切 $n$，$r(n)$ 与 $\mathfrak K$ 里某个历史以 $a_{n-1}a_{n-2}\cdots a_0$ 开头的点相距不超过 $Cq_1^{\,n}$。特别地，$\operatorname{dist}\bigl(r(n),\mathfrak K\bigr)\le Cq_1^{\,n}$，并且对每个 $k\le n$，$r(n)$ 离柱集 $F_{a_{n-1}\cdots a_{n-k}}(\mathfrak K)$ 不超过 $Cq_1^{\,n}$。
6. 只记得当前这一段，界更紧。$\mathfrak K$ 里历史恰以 $\mathfrak n\ge1$ 个 $a$ 开头、接着是另一行的点 $\hat p$，满足 $0\le \hat p_a-g^{\mathfrak n}(0)\le g'(r_*)^{\mathfrak n}r_*^2$，另两个比不超过 $r_*^2$。所以对上一条的轨道与每一条门序列，凡 $\mathfrak n_n<n$ 的拍都有 $\lVert r(n)-Y_n\rVert\le r_*^2+Cq_1^{\,n}$，上极限不超过 $r_*^2$。$0.55\le c<1$ 时，J.5 第 7 条的上极限界 $\mathcal B_*=4r_*^2/(1+c)^2$ 可换成 $r_*^2$，第 4 条的 $\lvert\gamma_c-\hat\gamma_c\rvert\le16\mathcal B_*$ 相应可换成 $16r_*^2$。$c=0.55,\ 0.7,\ 0.9$ 时 $r_*^2$ 约为 $0.0728,\ 2.6\times10^{-3},\ 9.6\times10^{-6}$，$\mathcal B_*$ 约为 $0.121,\ 3.6\times10^{-3},\ 1.1\times10^{-5}$。$\tfrac12<c<0.55$ 时 J.5 第 7 条照旧，这里的换法没有证明。

**几乎必然（手工推导）。** 同样的 $c$ 与初态。

7. 几乎必然，下面三件事对上一段的一切初态同时成立：
   - 行的序列里每个有限的词都出现无穷多次；
   - $r(n)$ 的 $\omega$ 极限集等于 $\mathfrak K$；
   - 经验分布 $\tfrac1n\sum_{j<n}\delta_{r(j)}$ 弱收敛到 $\mathfrak f_*\mathbb P$。

   $\mathfrak f_*\mathbb P$ 没有原子，支撑是 $\mathfrak K$，在三行的置换下不变。

证明。第 5 条：$c\ge0.55$ 时 $r_*<\tfrac14(1+c)^2$，所以 $T\subset U$。取 $\mathfrak K$ 的任一点 $y=\mathfrak f(\mathfrak y)$ 作第二条轨道的初态，它沿同一条门序列走到 $F_{a_{n-1}}\circ\cdots\circ F_{a_0}(y)=\mathfrak f(a_{n-1}\cdots a_0\mathfrak y)\in\mathfrak K$；由 J.5 第 3 条，两条轨道相距不超过 $Cq_1^{\,n}$，$C$ 只依赖于 $c$ 与两条轨道出发时的 $\max_lr_l$，后者对第二条不超过 $r_*$。

第 6 条：$\hat p=F_a^{\mathfrak n}(w)$，$w\in F_b(\mathfrak K)$，$b\ne a$；由第 2 条 $w_a\le r_*^2$，$\hat p_a=g^{\mathfrak n}(w_a)$ 在 $g^{\mathfrak n}(0)$ 与 $g^{\mathfrak n}(r_*^2)$ 之间，而 $g$ 凸，$[0,r_*]$ 上 $g'\le g'(r_*)$；$\hat p\in F_a(\mathfrak K)$，另两个比不超过 $r_*^2$。$\mathfrak n_n<n$ 时，第 5 条的那个点的历史恰以 $\mathfrak n_n$ 个 $a_{n-1}$ 开头、接着是另一行，所以它与 $Y_n$ 相距不超过 $\max\{g'(r_*)^{\mathfrak n_n}r_*^2,\,r_*^2\}=r_*^2$。从不换行时，$r(n)$ 与 $Y_n$ 都趋于 $\mathfrak f(a^\infty)$。J.5 第 4 条的证明只用到这个上极限与 $\Sigma_\psi$ 在 $[0,\rho]^3$（$\rho<\tfrac12$）上的李普希茨常数 $48$，所以那里的 $16\mathcal B_*$ 可换成 $16r_*^2$。

第 7 条：链的转移概率都为正，每个有限的词几乎必然出现无穷多次；这是可数个只依赖于门序列的事件，所以对一切初态同时成立。$\omega$ 极限集：由第 5 条它在 $\mathfrak K$ 里；对 $\mathfrak f(\mathfrak y)$ 与 $k$，词 $\mathfrak y_k\cdots\mathfrak y_1$ 作为 $a_{n-k}\cdots a_{n-1}$ 出现无穷多次，每次 $\lVert r(n)-\mathfrak f(\mathfrak y)\rVert\le Cq_1^{\,n}+r_*q(r_*)^k$（第 5 条与第 1 条）。经验分布：对李普希茨函数 $f$，$f(r(j))$ 与 $f\bigl(\mathfrak f(a_{j-1}\cdots a_{j-k}1^\infty)\bigr)$ 相差不超过 $\mathrm{Lip}(f)\bigl(Cq_1^{\,j}+r_*q(r_*)^k\bigr)$；后者是 $k$ 元组 $(a_{j-k},\dots,a_{j-1})$ 的函数，这些 $k$ 元组是一条有限、不可约的马尔可夫链，由强大数律，时间平均几乎必然收敛到平稳均值。行的链的转移矩阵对称，平稳分布均匀，所以链可逆，平稳时倒着读的 $(a_{j-1},\dots,a_{j-k})$ 与正着读的同分布，平稳均值就是 $\mathbb E_{\mathbb P}\bigl[f\bigl(\mathfrak f(\mathfrak y_1\cdots\mathfrak y_k1^\infty)\bigr)\bigr]$，$k\to\infty$ 时趋于 $\mathbb E_{\mathbb P}\bigl[f\circ\mathfrak f\bigr]$。对可数个在连续函数里稠密的李普希茨函数同时取这些事件，即得弱收敛。长 $n$ 的柱集的 $\mathbb P$ 概率不超过 $2^{-n}$，每条历史的概率为零，$\mathfrak f$ 单射，所以 $\mathfrak f_*\mathbb P$ 没有原子；每个柱集的概率为正，$\mathfrak f$ 是同胚，所以支撑是 $\mathfrak K$；$\mathbb P$ 在行的置换下不变，由第 1 条的等变性，$\mathfrak f_*\mathbb P$ 也不变。

## 从位置读回门历史

**分辨率（手工推导）。** 设 $c$ 大于约 $0.5481$（同第 1 条）。记

$$
\mathfrak H=\max\Bigl\{\frac{\sqrt{r_*}}{g'(0)},\ \frac{(1+c)+(1-c)r_*}{2c}+\frac{(1-c)\,r_*^{3/2}}{(1+c)\,g'(0)}\Bigr\},\qquad g'(0)=\frac{8c(1-c)}{(1+c)^3}.
$$

$c\to1$ 时 $\mathfrak H\to1$；$c=0.55,\ 0.7,\ 0.9,\ 0.99$ 时 $\mathfrak H$ 约为 $1.596,\ 1.231,\ 1.056,\ 1.005$。

8. 双侧界。两条历史的前 $n$ 个字母相同、第 $n+1$ 个不同（最近 $n$ 拍相同，往回数第 $n+1$ 拍不同），则

   $$
   \mathfrak H^2\Bigl(\frac{\mathfrak G}{\mathfrak H^2}\Bigr)^{2^n}\ \le\ \bigl\lVert\mathfrak f(\mathfrak y)-\mathfrak f(\mathfrak y')\bigr\rVert\ \le\ r_*\,q(r_*)^n .
   $$

   等价地，$\mathfrak K$ 的两个点相距小于 $\mathfrak H^2(\mathfrak G/\mathfrak H^2)^{2^n}$ 时，它们的历史的前 $n+1$ 个字母相同。
9. 读回。设 $0.55\le c<1$，取第 5 条的轨道。对每一条门序列与每个 $0\le k<n$：只要 $Cq_1^{\,n}<\tfrac12\mathfrak H^2(\mathfrak G/\mathfrak H^2)^{2^k}$，$\mathfrak K$ 里与 $r(n)$ 相距不超过 $Cq_1^{\,n}$ 的每一个点（例如离它最近的点）的历史都以 $a_{n-1}\cdots a_{n-k-1}$ 开头：最近 $k+1$ 拍当拍的行由位置读出。这个条件在 $2^k\ln(\mathfrak H^2/\mathfrak G)<n\ln(1/q_1)-\ln(2C/\mathfrak H^2)$ 时成立，所以能保证读回的拍数是 $\ln n/\ln2-O(1)$，常数依赖于 $c$ 与初态。例：$c=0.9$ 时 $\mathfrak G/\mathfrak H^2\approx2.48\times10^{-3}$，读出最近一、二、三、四拍，误差分别要小于约 $1.4\times10^{-3}$、$3.4\times10^{-6}$、$2.1\times10^{-11}$、$7.9\times10^{-22}$。只看不带标号的谱（三个比组成的集合，不知道哪个比属于哪一行）时，历史至多差三行的一个整体置换：由第 1 条的等变性与 $\mathfrak f$ 单射，$\pi\,\mathfrak f(\mathfrak y)=\mathfrak f(\mathfrak y')$ 当且仅当 $\mathfrak y'=\pi\mathfrak y$；说“至多”，是因为有的历史被某个置换固定，例如 $a^\infty$ 被交换 $b,\bar b$ 的置换固定。
10. 两端的量级。
    - 同一行的柱集：对 $n\ge1$，$\operatorname{diam}F_{a^n}(\mathfrak K)=r_*-g^n(0)$，而 $g'(0)^nr_*\le r_*-g^n(0)\le g'(r_*)^nr_*$；$g'(0)=\eta\bigl(1+\tfrac12\eta+O(\eta^2)\bigr)$，$g'(r_*)=(1-c)/c=\eta\bigl(1+\eta+O(\eta^2)\bigr)$。
    - 留行：历史以 $a^{n+1}$ 开头的点与以 $a^nb$ 开头的点（$b\ne a$）两两相距至少 $g'(0)^n\mathfrak G$；$\mathfrak f(a^{n+1}b^\infty)$ 与 $\mathfrak f(a^nba^\infty)$ 相距不超过 $\max\{g'(r_*)^n\mathfrak G,\ \mathfrak M_n\}$，$\mathfrak M_n=\tfrac14(1+c)^2\bigl(4\varkappa_c^2/(1+c)^2\bigr)^{2^n}$，它们的距离的 $\tfrac1n\ln$ 趋于 $\ln g'(r_*)$。所以第 8 条上界的指数型取到；$c$ 大于约 $0.5645$ 时（数值根）$q(r_*)=g'(r_*)$，上界的速率本身也由这一对取到。$c$ 在约 $0.5481$ 与 $0.5645$ 之间时 $q(r_*)>g'(r_*)$（例：$c=0.55$ 时是 $0.969$ 与 $0.818$），速率 $q(r_*)$ 是否取到没有证明。
    - 镜像：$\mathfrak f(a^nba^\infty)$ 与 $\mathfrak f(a^n\bar ba^\infty)$ 只在往回数第 $n+1$ 拍不同，相距不超过 $\mathfrak M_n$。所以第 8 条下界的双指数型不能改进为单指数型；两端双指数的底 $\mathfrak G/\mathfrak H^2$ 与 $4\varkappa_c^2/(1+c)^2$ 不同，精确的底没有定出。

证明。第 8 条：上界是第 1 条。下界先证：对 $x,y\in T$，

$$
\lVert x-y\rVert\ \le\ \mathfrak H\,\lVert F_ax-F_ay\rVert^{1/2}.
$$

记 $\Delta'=\lVert F_ax-F_ay\rVert$，它不超过 $r_*$。当拍的比：$g'\ge g'(0)$，所以 $\lvert x_a-y_a\rvert\le\Delta'/g'(0)\le\sqrt{r_*}\sqrt{\Delta'}/g'(0)$。不当拍的两个比：$(x_b,x_{\bar b})$ 是 $N_x=(1+c)+(1-c)x_a$ 乘以一个固定的 $2\times2$ 矩阵的逆作用在 $\bigl(\sqrt{x_b'},\sqrt{x_{\bar b}'}\bigr)$ 上，这个逆按上确界范数的范数是 $1/(2c)$。差拆成两项：$N_x$ 乘以逆作用在开方之差上，因 $\lvert\sqrt s-\sqrt t\rvert\le\sqrt{\lvert s-t\rvert}$，不超过 $\bigl((1+c)+(1-c)r_*\bigr)\sqrt{\Delta'}/(2c)$；$N_x-N_y=(1-c)(x_a-y_a)$ 乘以 $(y_b,y_{\bar b})/N_y$，后者不超过 $r_*/(1+c)$，这一项不超过 $(1-c)r_*\Delta'/\bigl((1+c)g'(0)\bigr)\le(1-c)r_*^{3/2}\sqrt{\Delta'}/\bigl((1+c)g'(0)\bigr)$。两条历史在第 $n+1$ 个字母第一次不同时，两点是 $F_{\mathfrak y_1\cdots\mathfrak y_n}$ 在 $\tilde p\in F_{\mathfrak y_{n+1}}(\mathfrak K)$ 与 $\tilde p'\in F_{\mathfrak y_{n+1}'}(\mathfrak K)$ 上的像，$\lVert \tilde p-\tilde p'\rVert\ge\mathfrak G$（第 3 条）。记 $\Delta_k$ 为再作用最近的 $k$ 拍之后两点的距离，则 $\Delta_k\ge\Delta_{k-1}^2/\mathfrak H^2$，即 $\Delta_k/\mathfrak H^2\ge(\Delta_{k-1}/\mathfrak H^2)^2$，迭代 $n$ 次即得。$\mathfrak H>1>\mathfrak G$，下界对 $n$ 递减，所以第一次不同的位置越早，距离的下界越大，得等价的说法。

第 9 条：第 5 条给出 $\mathfrak K$ 里一个历史以 $a_{n-1}\cdots a_0$ 开头的点 $w_n$，$\lVert r(n)-w_n\rVert\le Cq_1^{\,n}$；另一点 $w$ 若也离 $r(n)$ 不超过 $Cq_1^{\,n}$，则 $\lVert w-w_n\rVert<\mathfrak H^2(\mathfrak G/\mathfrak H^2)^{2^k}$，由第 8 条两者的历史前 $k+1$ 个字母相同。

第 10 条：直径。$\mathfrak f(a^\infty)$ 与 $\mathfrak f(a^nb^\infty)$ 都在 $F_{a^n}(\mathfrak K)$ 里，第 $a$ 个比分别是 $r_*$ 与 $g^n(0)$，而这一片上第 $a$ 个比在 $[g^n(0),r_*]$ 里，所以这个坐标的跨度恰是 $r_*-g^n(0)$。另两个比的下确界是零（在 $\mathfrak f(a^\infty)$ 处）；记 $\mathfrak b_k$ 为它们在 $F_{a^k}(\mathfrak K)$ 上的上界，$\mathfrak b_1=r_*^2$（第 2 条），再留一拍时 $\sqrt{r_b'}\le r_b+\varkappa_cr_{\bar b}$，所以 $\mathfrak b_{k+1}=(1+\varkappa_c)^2\mathfrak b_k^2$ 可取。$(1+\varkappa_c)^2r_*^2/g'(0)$ 写成 $\mathfrak x$ 的式子是 $(1-\mathfrak x)^3(3+\mathfrak x^2)/\bigl((1+\mathfrak x)^5(1+\mathfrak x^2)\bigr)$，对 $\mathfrak x$ 递减，在这里的 $c$ 上不超过 $0.25$；所以 $\mathfrak b_k$ 递减，$\mathfrak b_{k+1}\le g'(0)\,\mathfrak b_k$。另一方面 $r_*-g^{k+1}(0)\ge g'(0)\bigl(r_*-g^k(0)\bigr)$，$\mathfrak b_1=r_*^2\le r_*-g(0)$（第 2 条证明的 (iii)），归纳得 $\mathfrak b_n\le r_*-g^n(0)$，直径就是第 $a$ 个坐标的跨度。两侧的界由中值定理与 $g'(0)\le g'\le g'(r_*)$ 得到。留行：两类点的第 $a$ 个比分别不小于 $g^n\bigl(g(0)\bigr)$ 与不超过 $g^n(r_*^2)$，相差至少 $g'(0)^n\mathfrak G$。$\mathfrak f(ab^\infty)$ 与 $\mathfrak f(ba^\infty)$ 的第 $a$ 个比是 $g(0)$ 与 $r_*^2$，另两个比都不超过 $g(0)$；再作用 $F_a^n$，第 $a$ 个比之差不超过 $g'(r_*)^n\mathfrak G$，另两个比不超过由 $g(0)$ 出发按 $\mathfrak b_{k+1}=(1+\varkappa_c)^2\mathfrak b_k^2$ 迭代 $n$ 次的值，即 $\mathfrak M_n$。第 $a$ 个比之差是 $\mathfrak G$ 乘以 $g'$ 在 $n$ 个趋于 $r_*$ 的点上的值之积，所以 $\tfrac1n\ln$ 趋于 $\ln g'(r_*)$，而 $\mathfrak M_n$ 双指数地小。镜像：交换 $b,\bar b$ 与 $F_a$ 可交换，$\mathfrak f(ba^\infty)$ 与 $\mathfrak f(\bar ba^\infty)$ 的第 $a$ 个比相同，作用 $F_a^n$ 之后仍相同，另两个比同上不超过 $\mathfrak M_n$。

## 回到态

**三级（手工推导）。** 上面说的是根标架上对角的态。对更一般的单叶的态，结论分三级。

11. 根标架上对角的态。$0.55\le c<1$，在正区里或十二个区域 $U$ 里：第 5 至 7 条与第 9 条就是关于态的结论。这里的 $r$ 是带标号的三个比，哪个比属于哪一行由标号 $0$ 的根向量与「六个标架上的本征值」的标号定出。
12. 根标架旁的一个邻域。$0.55\le c<1$。对几乎每一条门序列与每个 $\gamma<\gamma_c$，取 J.5「根标架旁的同步」第 6 条的 $\delta$（它依赖于门序列与 $\gamma$）。对那里所说的每个单叶的态：对角部分的三个比与从它出发的根标架上的轨道之差指数地趋于零（那里证明里的两条递推，横向按指数衰减），后者从 $[0,\rho_1]^3$ 出发，满足第 5 条；所以对角部分的三个比离 $\mathfrak K$ 指数地近，并以指数精度落在最近 $k$ 拍的柱集里。六个横向系数以不慢于 $e^{-\gamma n}$ 的速度趋于零；由外尔不等式（文献结果，未在本书形式化），排好序的本征值与排好序的对角元之差不超过横向部分的算子范数，也指数地小。
13. 一般的单叶的态，$\eta$ 很小。$\eta\le\eta_*$ 时（这时 $c\ge0.8672$），对每个十二面镜子之外的纯初态，几乎必然（例外的门序列组成的零测集依赖于初态），$\mathfrak d_n-\mathfrak d_n^*$ 指数地趋于零（[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-model-root-attraction)「回到模型」第 8 条）。按 J.5 的标号（$z_4$ 是标号 $0$，$z_i$ 是标号 $i$），$\mathfrak d_n^*$ 的三个比就是第 5 条里从 $r=0$ 出发、沿同一条行的序列的轨道；$0\in T$，所以它离 $\mathfrak K$ 里历史与之相同的点不超过 $r_*q(r_*)^n$。$\mathfrak d^*_{n,4}\ge1/(1+3r_*)$，比在这附近是对角元的李普希茨函数，所以态在所趋根标架基里的对角部分的三个比离 $\mathfrak K$ 指数地近，以指数精度落在最近 $k$ 拍的柱集里，第 9 条的读回照样成立（常数另取）；非对角元指数地趋于零，由外尔不等式，排好序的本征值之比与排好序的对角比只差指数小的量。$\eta\le\eta_{**}$ 时，对勒贝格几乎所有的单叶初态，几乎必然同样成立（[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states)「混合的初态」第 6 条），$\mathfrak d_n^*$ 从轨道进入 $\mathcal D_\circ$ 的那一拍起算。

所以在这三级的范围里能说的最强的一句是：长时间后，态在所趋根标架基里带标号的谱比以指数精度落在 $\mathfrak K$ 上；位置与 $\mathfrak K$ 里历史以实际各拍的行开头的点相差小于 $\tfrac12\mathfrak H^2(\mathfrak G/\mathfrak H^2)^{2^k}$ 时，最近 $k+1$ 拍当拍的行可以从它读回；只看谱时，历史至多差三行的一个整体置换。

## 维数

**上界（手工推导）。** 设 $c$ 大于约 $0.5481$。对每一行 $a$，记 $T^{(a)}=\widetilde T\cap\{r:\ r_a\ge g(0),\ r_b\le r_*^2,\ r_{\bar b}\le r_*^2\}$。对 $\mathfrak k>0$，记 $\mathfrak X_{=}=(1+\varkappa_c)r_*^2$，$\mathfrak X_{\ne}=\varkappa_cr_*+r_*^2$，

$$
\mathfrak Q_{=}=\max\bigl\{g'(r_*),\ 2\mathfrak X_{=}(1+\varkappa_c+\mathfrak X_{=}\varkappa_c\mathfrak k)\bigr\},\qquad
\mathfrak Q_{\ne}=\max\bigl\{g'(r_*^2)/\mathfrak k,\ 2r_*(\mathfrak k+\varkappa_c+r_*\varkappa_c),\ 2\mathfrak X_{\ne}(\varkappa_c\mathfrak k+1+\mathfrak X_{\ne}\varkappa_c)\bigr\}.
$$

14. 对每个 $\mathfrak k>0$ 与每个使 $\mathfrak Q_{=}^{\,s}+2\,\mathfrak Q_{\ne}^{\,s}<1$ 的 $s>0$，$\operatorname{dim}_{\mathrm H}\mathfrak K\le s$；记 $\mathfrak U(c)$ 为这样的 $s$ 的下确界。取适当的 $\mathfrak k$，方程 $\mathfrak Q_{=}^{\,s}+2\,\mathfrak Q_{\ne}^{\,s}=1$ 的根（数值根，向上取到四位有效数字）给出：

    | $c$ | $0.6$ | $0.7$ | $0.8$ | $0.9$ | $0.95$ | $0.99$ | $0.999$ |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | $\mathfrak U(c)$ 不超过 | $1.654$ | $0.8415$ | $0.5426$ | $0.3563$ | $0.2707$ | $0.1768$ | $0.1189$ |

    $c=0.55$ 时只得 $3.627$，不如平凡的界 $3$。
15. $\eta\to0$ 时，$\mathfrak U(c)\ln(1/\eta)$ 的上极限不超过 $-2\ln y_\star\approx0.8392$，$y_\star\approx0.6573$ 是 $2y^3+y^2=1$ 的实根；所以 $\operatorname{dim}_{\mathrm H}\mathfrak K\cdot\ln(1/\eta)$ 的上极限不超过 $0.8392$。算出的值从下方很慢地趋近它：$\eta=10^{-5},\ 10^{-12}$ 时 $\mathfrak U(c)\ln(1/\eta)$ 约为 $0.828,\ 0.835$。

证明。第 14 条：$T^{(a)}$ 是 $T$ 与若干半空间之交，是凸集。由第 2 条的证明，$F_{a'}$ 把 $\widetilde T$ 映进自身，像的第 $a'$ 个比不小于 $g(0)$、另两个不超过 $r_*^2$，所以 $F_{a'}(T^{(a)})\subset T^{(a')}$，$F_a(\mathfrak K)\subset T^{(a)}$。在 $T^{(a)}$ 上用加权的范数 $\lVert v\rVert_{(a)}=\max\{\lvert v_a\rvert/\mathfrak k,\ \lvert v_b\rvert,\ \lvert v_{\bar b}\rvert\}$，算子范数是加权行和的最大值。$F_{a'}$ 的雅可比矩阵在第 $a'$ 行只有 $g'(r_{a'})$；不当拍的行 $l$（另一个不当拍的行记作 $\bar l$）对 $r_l$、$r_{\bar l}$、$r_{a'}$ 的偏导数的绝对值是 $2\sqrt{r_l'}$ 乘以 $(1+c)/N$、$(1-c)/N$、$\sqrt{r_l'}(1-c)/N$，而 $(1+c)/N\le1$，$(1-c)/N\le\varkappa_c$。留行（由 $T^{(a)}$ 到 $T^{(a)}$）：$g'(r_a)\le g'(r_*)$；不当拍的行 $\sqrt{r_l'}\le r_l+\varkappa_cr_{\bar l}\le\mathfrak X_{=}$，加权行和不超过 $2\mathfrak X_{=}(1+\varkappa_c+\mathfrak X_{=}\varkappa_c\mathfrak k)$。换行（由 $T^{(a)}$ 到 $T^{(a')}$，$a'\ne a$）：当拍的行是 $g'(r_{a'})/\mathfrak k\le g'(r_*^2)/\mathfrak k$（在 $T^{(a)}$ 上 $r_{a'}\le r_*^2$）；第 $a$ 行 $\sqrt{r_a'}\le r_*$（$\widetilde T$），对 $r_a$ 的偏导数按权乘 $\mathfrak k$，行和不超过 $2r_*(\mathfrak k+\varkappa_c+r_*\varkappa_c)$；第三行 $\sqrt{r'}\le\varkappa_cr_*+r_*^2=\mathfrak X_{\ne}$，对 $r_a$ 的偏导数含因子 $(1-c)/N$，行和不超过 $2\mathfrak X_{\ne}(\varkappa_c\mathfrak k+1+\mathfrak X_{\ne}\varkappa_c)$。由中值不等式，$F_{a'}$ 由 $\bigl(T^{(a)},\lVert\cdot\rVert_{(a)}\bigr)$ 到 $\bigl(T^{(a')},\lVert\cdot\rVert_{(a')}\bigr)$ 的李普希茨常数不超过 $\mathfrak Q_{=}$（$a'=a$）或 $\mathfrak Q_{\ne}$（$a'\ne a$）。$\mathfrak K$ 是长 $n$ 的词的 $3^n$ 片 $F_{\mathfrak y_1\cdots\mathfrak y_n}(\mathfrak K)$ 之并，$F_{\mathfrak y_n}(\mathfrak K)\subset T^{(\mathfrak y_n)}$，所以每一片的直径不超过一个与 $n$ 无关的常数乘以 $n-1$ 个因子之积，相邻两个字母相同时因子是 $\mathfrak Q_{=}$，否则是 $\mathfrak Q_{\ne}$。这些积的 $s$ 次幂之和，是对角元为 $\mathfrak Q_{=}^{\,s}$、其余元为 $\mathfrak Q_{\ne}^{\,s}$ 的 $3\times3$ 矩阵的 $n-1$ 次幂的元素之和，等于 $3(\mathfrak Q_{=}^{\,s}+2\mathfrak Q_{\ne}^{\,s})^{n-1}$（全一向量是它的本征向量）。括号里小于一时它趋于零，$\mathfrak K$ 的 $s$ 维豪斯多夫测度为零（按定义直接覆盖），于是 $\operatorname{dim}_{\mathrm H}\mathfrak K\le s$。

第 15 条：取 $\mathfrak k=\sqrt{2/\eta}$。$\eta\to0$ 时 $\varkappa_c=\tfrac12\eta+O(\eta^2)$，$r_*=\tfrac14\eta^2+O(\eta^3)$，$\mathfrak X_{=}=O(\eta^4)$，$\mathfrak X_{\ne}=O(\eta^3)$，$g'(r_*)$ 与 $g'(r_*^2)$ 都是 $\eta(1+O(\eta))$，所以 $\mathfrak Q_{=}=\eta\bigl(1+O(\eta)\bigr)$，$\mathfrak Q_{\ne}$ 的三项依次是 $2^{-1/2}\eta^{3/2}(1+O(\eta))$、$2^{-1/2}\eta^{3/2}(1+O(\eta))$ 与 $O(\eta^3)$。令 $s=\sigma/\ln(1/\eta)$，$\mathfrak Q_{=}^{\,s}\to e^{-\sigma}$，$\mathfrak Q_{\ne}^{\,s}\to e^{-3\sigma/2}$，在 $\sigma$ 的紧集上一致；方程的极限是 $e^{-\sigma}+2e^{-3\sigma/2}=1$，左边对 $\sigma$ 严格递减，令 $y_\star=e^{-\sigma/2}$ 即 $y_\star^2+2y_\star^3=1$。所以根乘以 $\ln(1/\eta)$ 趋于 $-2\ln y_\star$；比根大的 $s$ 都满足第 14 条的条件，$\mathfrak U(c)$ 不超过这个根。

**解释，不是定理。** 留行一拍，柱集大约缩小 $\eta$ 倍；换行一拍大约缩小 $\eta^{3/2}$ 倍：新的当拍坐标的导数约为 $\eta$，刚失去当拍地位的那一行的导数约为 $2r_*\approx\tfrac12\eta^2$；前者除以权 $\mathfrak k$、后者乘以 $\mathfrak k$，两者在 $\mathfrak k\approx\sqrt{2/\eta}$ 处相等，都约为 $2^{-1/2}\eta^{3/2}$。所以 $\eta$ 小时维数按 $1/\ln(1/\eta)$ 下降。下一节的数值给出 $\operatorname{dim}\mathfrak K\cdot\ln(1/\eta)$ 约 $0.57$ 到 $0.61$，低于上界；交替的历史 $(ab)^k$ 的柱集每拍约缩小 $\eta^{3/2}$ 倍，与此相合。

## 数值（`NUM`）

- 范围与间隙：$c=0.55,\ 0.6,\ 0.9,\ 0.99$ 各取三千条随机的根标架轨道、各六十拍，当拍的比的最小值等于 $g(0)$，不当拍的比的最大值不超过 $r_*^2$，$\widetilde T$ 的六条不等式都留有非负的余量；$\mathfrak f(ab^\infty)$ 与 $\mathfrak f(ba^\infty)$ 相距恰为 $\mathfrak G$。
- 常数 $\mathfrak H$：随机取点再局部优化，$\lVert x-y\rVert/\lVert F_ax-F_ay\rVert^{1/2}$ 的最大值在 $c=0.55,\ 0.7,\ 0.9,\ 0.99$ 约为 $1.13,\ 1.03,\ 1.0016,\ 1.000013$，都在 $\mathfrak H$ 之下，$\mathfrak H$ 相当松。
- 柱集的直径（$\eta$ 很小）：区间外壳给出的上界与样本点给出的下界在高精度下一致。直径约为 $\eta$ 的 $E$ 次幂，$E$ 由一组整数递推给出（形式渐近；长度不超过 $7$ 的全部 $3279$ 个词在 $\eta=10^{-12}$ 时与递推一致）：历史以 $a^n$ 开头时 $E=n+2$；以 $a^n$ 接 $b^m$ 开头时 $E=\max(n,m)+2^{\min(n,m)+1}$，即约 $\eta^{\max(n,m)}r_*^{2^{\min(n,m)}}$；交替的 $(ab)^k$ 是 $3k+2$，三行轮换的 $(abc)^k$ 是 $6k+1$。
- 维数：格子盒计数与柱集计数的拟合斜率，$c=0.9$（尺度取到 $10^{-16}$）是 $0.250$ 与 $0.261$，$c=0.95$（到 $10^{-22}$）是 $0.191$ 与 $0.2015$，$c=0.99$（到 $10^{-34}$）是 $0.126$ 与 $0.133$；乘以 $\ln(1/\eta)$ 分别约为 $0.58,\ 0.57,\ 0.58$ 与 $0.60,\ 0.60,\ 0.61$，都在第 14 条的上界之下。$c=0.55$ 时尺度只到 $10^{-3}$，斜率在 $1.1$ 与 $1.3$ 之间，没有收敛。$\eta\to0$ 时，柱集计数的形式渐近（整数递推的转移算子，状态数从 $469$ 加到 $1279$ 不变）给出常数约 $0.6471$；格子计数低约百分之五，两者之比在所算的尺度上近乎不变。
- 平稳测度 $\mathfrak f_*\mathbb P$ 的维数：按典型历史的柱集收缩率估计（每个 $c$ 三十到四十条、各一百二十拍），$c=0.9,\ 0.95,\ 0.99$ 时是 $0.192,\ 0.149,\ 0.100$，乘以 $\ln(1/\eta)$ 约为 $0.44$ 到 $0.46$；整数模型一百万拍给出约 $0.478/\ln(1/\eta)$。这是柱集一侧的估计，不是下界。

## 尚未证明的部分

- 维数的下界。思路：取子系统 $F_a$ 与 $F_aF_aF_b$，投影到第 $a$ 个比，$\eta$ 足够小时应得 $\operatorname{dim}_{\mathrm H}\mathfrak K\ge s$，$s$ 由 $g'(0)^s+\bigl(2g(0)g'(0)^2(1-\theta)\bigr)^s=1$ 定出（$\theta=O(\eta)$），于是 $\operatorname{dim}_{\mathrm H}\mathfrak K\cdot\ln(1/\eta)$ 的下极限不小于 $-\ln x\approx0.3223$，$x\approx0.7245$ 是 $x+x^4=1$ 的根。缺口：子系统的吸引子上“不当拍的比之差不超过当拍的比之差”那一步的递推没有写出，$\theta$ 与 $\eta$ 的门槛都没有给出，经投影使用质量分布原理也要另作论证。所以本页连 $\operatorname{dim}_{\mathrm H}\mathfrak K>0$ 也没有证明。
- 维数的精确常数：$\operatorname{dim}_{\mathrm H}\mathfrak K\cdot\ln(1/\eta)$ 是否有极限、极限是否就是柱集计数的常数 $0.6471$，只有数值与形式渐近。
- 平稳测度 $\mathfrak f_*\mathbb P$ 的维数：只有柱集一侧的数值估计；典型历史的收缩率的几乎必然极限没有证明；因为有镜像那样相距双指数小的对，球与柱集不可比，没有下界。
- $c$ 在 $c_0$ 与约 $0.5481$ 之间：$\mathfrak G>0$，但 $\mathfrak K\subset\widetilde T$ 用到了压缩，强分离与编码的单射都没有证明；$c<c_0$ 时没有讨论。轨道一侧（第 5 至 7 条）沿用 J.5 的同步，$c<0.55$ 时那里也没有证明。
- 第 8 条下界的精确的双指数底没有定出；$c$ 在约 $0.5481$ 与 $0.5645$ 之间时，上界的速率 $q(r_*)$ 是否取到没有判定。
- 回到态的第 13 条只在 $\eta\le\eta_*$（纯初态）与 $\eta\le\eta_{**}$（勒贝格几乎所有的初态）时成立，两个门槛都没有估计；其余的 $\eta$ 下一般的单叶的态是否趋于根标架，见 J.5「尚未证明的部分」。
