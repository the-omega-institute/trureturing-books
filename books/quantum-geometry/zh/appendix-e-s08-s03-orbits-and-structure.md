# E.8.3 轨道、观察者与复结构 {#sec-appendix-e-s08-s03-orbits-and-structure}

## E.8.3.1 轨道：一个对象沿时间的比较记录 {#sec-appe-orbit-records}

[@rem-appe-sagitta-continuity] 处理的是一族时间齐次的对象 $x_t$，$\mathrm{CMP}(x_s,x_t)=w(t-s)$。沿用那里的记号：$f(t)=\varphi\bigl(w(t)\bigr)$，$\xi_s=\pi\bigl(w(s)\bigr)\Omega$，$\mathcal{K}=\overline{\operatorname{span}}\{\xi_s\}$，$\langle\xi_r,\xi_s\rangle=f(s-r)$，并设矢高读数在零点连续，从而 $U_t$ 在 $\mathcal{K}$ 上强连续。由 Stone 定理与谱定理（`文献结果`），有自伴的 $H$ 与概率测度 $\mu$（$\Omega$ 在 $H$ 下的能量分布），使 $f(t)=\int e^{-i\lambda t}\,d\mu(\lambda)$，并且 $\mathcal{K}$ 与 $L^2(\mu)$ 酉等价，$\dim\mathcal{K}$ 等于 $\mu$ 的支撑点数。三种读数分别是：求同读数 $\varphi\bigl(S(x_0,x_t)\bigr)=\operatorname{Re}f(t)$，求异读数 $\varphi\bigl(A(x_0,x_t)\bigr)=i\operatorname{Im}f(t)$，以及射线回到原处的玻恩权重 $\lvert f(t)\rvert^2$。对整体相位取最小的矢高读数 $\min_\alpha\bigl(1-\operatorname{Re}(e^{i\alpha}f(t))\bigr)=1-\lvert f(t)\rvert$ 称为**射线矢高**。

按固定步长 $\tau>0$ 采样，样本 $\xi_0,\xi_\tau,\dots,\xi_{(n-1)\tau}$ 的读数表是 $G_{jk}=f\bigl((k-j)\tau\bigr)$，$j,k=0,\dots,n-1$。它的秩由下面的冻结定理计算。

::: {.theorem #thm-appe-prony-hankel-rank title="有限指数和的汉克尔截面，秩等于模式数" lean="D5/S3/Analytic/GoldenTomography/FinitePronyHankelReconstruction.prony_hankel_rank"}
设 $K$ 为域，$m\le n$ 为自然数，节点 $z_1,\dots,z_m\in K$ 两两不同，权重 $w_1,\dots,w_m\in K$ 都不为零。则 $K$ 上的 $n\times n$ 矩阵

$$
H_{ij}=\sum_{l=1}^{m}w_l\,z_l^{\,i+j},\qquad i,j=0,1,\dots,n-1,
$$

的秩等于 $m$。
:::

::: proof
$H$ 分解为 $V\operatorname{diag}(w)V^{\mathsf T}$，其中 $V_{il}=z_l^{\,i}$ 是 $n\times m$ 的范德蒙德矩阵。这个分解给出秩至多为 $m$；左上角 $m\times m$ 块是两个方阵范德蒙德矩阵与一个对角阵之积，节点两两不同、权重非零使它的行列式不为零，所以秩至少为 $m$。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-appe-orbit-rank-and-recurrence title="轨道读数表的秩数出能级；有限个能级的轨道必定回来（手工推导与文献结果）"}
**手工推导。** 设 $\mu=\sum_{l=1}^{m}p_l\delta_{\lambda_l}$，$\lambda_l$ 两两不同，$p_l>0$，并设节点 $z_l=e^{-i\lambda_l\tau}$ 两两不同。

1. **秩。** $\operatorname{rank}G=\min(n,m)$。把 $G$ 的行倒排，$G_{n-1-j,\,k}=\sum_l\bigl(p_lz_l^{-(n-1)}\bigr)z_l^{\,j+k}$，正是 [@thm-appe-prony-hankel-rank] 中 $K=\mathbb{C}$、权重为 $p_lz_l^{-(n-1)}\neq0$ 的截面；行倒排不改变秩，所以 $n\ge m$ 时秩为 $m$。$n<m$ 时 $G=V\operatorname{diag}(p)V^*$，$V_{jl}=z_l^{-j}$ 是秩为 $n$ 的 $n\times m$ 范德蒙德矩阵，$\operatorname{diag}(p)$ 正定，所以秩为 $n$。一般的能量分布也可以这样读：对 $\alpha\in\mathbb{C}^n$，$\alpha^*G\alpha=\int\bigl\lvert\sum_j\alpha_je^{-ij\lambda\tau}\bigr\rvert^2d\mu(\lambda)$，括号里是 $e^{-i\lambda\tau}$ 的次数小于 $n$ 的多项式，所以 $G$ 的秩等于 $n$ 与推前测度 $(e^{-i\lambda\tau})_*\mu$ 的支撑点数中较小的一个。
2. **余项。** 样本 $\xi_{k\tau}$ 在 $\xi_0,\dots,\xi_{(k-1)\tau}$ 张成的空间外有非零正交余项，当且仅当前 $k+1$ 个样本的读数表的秩比前 $k$ 个的大，当且仅当 $k<m$。所以在 $\mathcal{K}$ 中，前 $k$ 个样本张成的 $S_k$ 有 $S_k^\perp\neq\bot$（[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape) 的前提）恰在 $k<m$ 时成立；采样的余项永不枯竭，当且仅当推前测度有无穷多个支撑点。
3. **回归。** 对每个 $T>0$ 与整数 $Q\ge2$，存在 $t\in[T,\,Q^{m-1}T]$，使射线矢高 $1-\lvert f(t)\rvert\le2\sin^2\frac{\pi}{Q}$；$Q\ge4$ 时这等价于回到原处的玻恩权重 $\lvert f(t)\rvert^2\ge\cos^2\frac{2\pi}{Q}$。推导：对 $m-1$ 个实数 $\alpha_l=(\lambda_l-\lambda_1)T/2\pi$ 用 Dirichlet 同时逼近定理，得整数 $1\le q\le Q^{m-1}$ 使每个 $q\alpha_l$ 到最近整数的距离不超过 $\frac1Q$（鸽笼原理：$Q^{m-1}+1$ 个点 $k\alpha$（$k=0,\dots,Q^{m-1}$）模 $1$ 落入 $Q^{m-1}$ 个边长 $\frac1Q$ 的小方格，取同格两点之差）。取 $t=qT$，则每个 $(\lambda_l-\lambda_1)t$ 与 $2\pi\mathbb{Z}$ 相差不超过 $\frac{2\pi}{Q}\le\pi$，于是
$$
\lvert f(t)\rvert\ \ge\ \operatorname{Re}\left(e^{i\lambda_1t}f(t)\right)=\sum_lp_l\cos\bigl((\lambda_l-\lambda_1)t\bigr)\ \ge\ \cos\frac{2\pi}{Q}=1-2\sin^2\frac{\pi}{Q}.
$$
对 $m$ 个实数 $\lambda_lT/2\pi$ 同样处理，得 $t\in[T,Q^mT]$ 使矢高读数 $1-\operatorname{Re}f(t)\le2\sin^2\frac{\pi}{Q}$。
4. **维数证据。** 若对一切 $t\in[T,Q^{m-1}T]$ 都有 $1-\lvert f(t)\rvert>2\sin^2\frac{\pi}{Q}$，则 $\dim\mathcal{K}>m$：否则 $\mu$ 恰有 $m'\le m$ 个原子，第 3 款在 $[T,Q^{m'-1}T]\subseteq[T,Q^{m-1}T]$ 中给出反例。若有 $T$ 与 $\delta>0$ 使 $t\ge T$ 时 $1-\lvert f(t)\rvert\ge\delta$，取 $Q$ 使 $2\sin^2\frac\pi Q<\delta$，上一句对每个 $m$ 都适用，所以 $\dim\mathcal{K}=\infty$。例如能量分布为高斯分布 $N(0,\sigma^2)$ 时 $f(t)=e^{-\sigma^2t^2/2}$，射线矢高趋于 $1$。

**文献结果。** Dirichlet 同时逼近定理（Dirichlet 1842）；离散谱的量子轨道回归（Bocchieri–Loinger 1957）。后者说明第 4 款的条件只是充分的：能量分布有无穷多个原子时轨道照样回来，而 $\dim\mathcal{K}=\infty$。混叠时（例如 $\lambda_2=\lambda_1+2\pi/\tau$）两个能级的节点重合，采样的秩只看到一个。
:::

所以 `H4` 的“正交余项不竭”有一个只用一个对象沿时间的比较读数说出口的形式：**读数表的秩每多一，就多证明一个能级；射线矢高在某时刻之后始终离开零的对象，所在的态空间不可能是有限维的。** 前一句是等价刻画，后一句是充分条件。它们都没有推出 `H4`：哈密顿量只有有限个能级的模型满足全部条款。

同一份轨道记录还回答了 E.8.2.2 留下的问题：哈密顿量在多大程度上是读数之外的输入。

::: {.remark #rem-appe-orbit-record-channels title="轨道记录的三种读数各自决定什么：两个通道缺一不可（手工推导与文献结果）"}
**手工推导。** 记 $\mu^{\mathrm r}(B)=\mu(-B)$ 为能量分布的反射。

1. **全比较读数。** $f$ 决定 $\mu$，进而决定 $(\mathcal{K},H\vert_{\mathcal{K}},\Omega)$ 到酉等价为止。有限维时这一点直接可见：不同 $\lambda$ 的指数函数 $e^{-i\lambda t}$ 线性无关，$f=\sum_lp_le^{-i\lambda_lt}$ 的写法唯一。
2. **只有求同读数。** $\operatorname{Re}f(t)=\int\cos(\lambda t)\,d\mu$ 只决定对称化 $\frac12(\mu+\mu^{\mathrm r})$，也就是 $\lvert\lambda\rvert$ 的分布。二能级就有反例：$H=\operatorname{diag}(1,2)$ 与 $H'=\operatorname{diag}(1,-2)$，初态 $\frac{1}{\sqrt2}(1,1)$，两者的求同读数都是 $\frac12(\cos t+\cos2t)$，回到原处的玻恩权重却分别是 $\frac12(1+\cos t)$ 与 $\frac12(1+\cos3t)$。
3. **只有玻恩权重。** $\lvert f(t)\rvert^2=\int\!\!\int e^{-i(\lambda-\lambda')t}\,d\mu(\lambda)\,d\mu(\lambda')$ 只决定 $\mu$ 的自相关。二能级时这已足够定出 $\mu$ 到平移与反射为止：$\mu=p\delta_a+q\delta_b$ 的自相关给出 $pq$、$p^2+q^2$ 与 $\lvert b-a\rvert$。三能级就有真正的歧义：能级 $0,1,2$，布居 $\frac1{12}(1,5,6)$ 与 $\frac1{12}(2,7,3)$，生成多项式 $1+5z+6z^2=(1+2z)(1+3z)$ 与 $2+7z+3z^2=(2+z)(1+3z)$ 只差把根 $-\frac12$ 换成它的倒数 $-2$；两者的玻恩权重都是 $\frac{1}{144}(62+70\cos t+12\cos2t)$，而两个分布既不差一个平移，也不互为反射，求同读数也不同。
4. **求同读数加玻恩权重。** 对两个都只有有限个能级的分布，两者合起来决定 $\mu$ 到反射为止。推导：$(\operatorname{Im}f)^2=\lvert f\rvert^2-(\operatorname{Re}f)^2$ 已知；若 $f$ 与 $f'$ 给出相同的两种读数，$g=\operatorname{Im}f$、$g'=\operatorname{Im}f'$ 是有限个三角函数之和，实解析，$(g-g')(g+g')\equiv0$，其中一个因子在不可数多个点上为零，因而恒为零。所以 $f'=f$ 或 $f'=\bar f$，后者就是 $\mu'=\mu^{\mathrm r}$，即 $H\mapsto-H$ 的时间反演。

**文献结果。** Stone 定理、谱定理与 Bochner 定理；一维相位恢复的翻根歧义（Walther 1963；Hofstetter 1964）与同度量集（Patterson 1944；Rosenblatt–Seymour 1982）。
:::

E.8.2.2 的台账把哈密顿量 $H$ 记为仍需输入。这一条注记把这句话说得更准：**在轨道张成的空间上，$H$ 不是读数之外的另一个输入，两个通道的完整轨道记录决定它到酉等价为止。** 只读求同通道，丢掉的不止时间取向，连每个能级的符号都丢了；只读射线的玻恩权重，三能级就出现真正的歧义；求同读数与玻恩权重合起来，剩下的恰是求异通道的整体符号，也就是时间反演。条款 II 把比较拆成求同与求异两个通道，在动力学上两个通道都不可省。仍然是输入的，是选哪条轨道，以及 $H$ 在 $\mathcal{K}$ 之外怎样作用。

## E.8.3.2 观察者之间的比较：时间次序选出双曲一行 {#sec-appe-observer-comparison}

把比较的对象换成 $1+1$ 维中的惯性观察者，每个观察者有自己的坐标 $(t,x)$。对观察者 $o,o'$，令 $\Lambda_{o\leftarrow o'}$ 把一个事件在 $o'$ 中的坐标换成它在 $o$ 中的坐标，取 $\mathrm{CMP}(o,o')=\Lambda_{o\leftarrow o'}$，值域是 E.8.1.1 用过的实 $*$-代数 $(M_2(\mathbb{R}),{}^\sharp)$，$a^\sharp=\operatorname{tr}(a)\mathbf{1}-a$，$aa^\sharp=\det(a)\mathbf{1}$。坐标变换是线性的，这是这里的输入（`MODEL`）；[@rem-appe-causal-order-linearity] 说明在 $1+1$ 维中它不能由因果次序推出。

条款 III 在这里就是 $\det\Lambda_{o\leftarrow o'}=1$，此时条款 II 只是说反向的变换是逆变换；求同部分 $S=\frac12\operatorname{tr}(\Lambda)\mathbf{1}$ 总是实标量，所以 E.8.1.1 的矢高表直接适用。记 $\Lambda_{o\leftarrow o'}=\begin{pmatrix}a&b\\c&d\end{pmatrix}$。$o'$ 的原点 $(\tau,0)$ 在 $o$ 中是 $(a\tau,c\tau)$，所以 $a\neq0$ 时 $o'$ 相对 $o$ 的速度读数是 $v(o,o')=c/a$；由逆矩阵，$d\neq0$ 时 $v(o',o)=-c/d$。

::: {.remark #rem-appe-frame-change-family title="观察者比较的单参数族：K 的三种符号就是矢高表的三行（手工推导与文献结果）"}
**手工推导。** 令 $V$ 为一切观察者对的速度读数所成的集合。设：

1. 条款 III：对一切观察者对，$\det\Lambda_{o\leftarrow o'}=1$；
2. 速度读数反对称：对一切观察者对，$a\neq0$ 且 $v(o',o)=-v(o,o')$；
3. 同一条律：有映射 $L:V\to M_2(\mathbb{R})$，使对一切观察者对 $\Lambda_{o\leftarrow o'}=L(v(o,o'))$，并且 $v,v'\in V$ 时 $L(v)L(v')\in L(V)$；
4. $V$ 含非零元。

则 $0=v(o,o)\in V$，$L(0)=\mathbf{1}$，并且有常数 $K\in\mathbb{R}$，使对一切 $v\in V$

$$
L(v)=\gamma(v)\begin{pmatrix}1&Kv\\v&1\end{pmatrix},\qquad \gamma(v)^2\left(1-Kv^2\right)=1,
$$

$\gamma(v)$ 的符号不由这些假设确定。若 $L(v)L(v')=L(w)$，则 $1+Kvv'\neq0$，$w=\dfrac{v+v'}{1+Kvv'}$，$\gamma(w)=\gamma(v)\gamma(v')(1+Kvv')$。此外

$$
S=\gamma\,\mathbf{1},\qquad A=\gamma\begin{pmatrix}0&Kv\\v&0\end{pmatrix},\qquad A^2=\gamma^2Kv^2\,\mathbf{1}=(\gamma^2-1)\,\mathbf{1},
$$

矢高为 $1-\gamma$。所以 $v\neq0$ 时，$K<0$、$K=0$、$K>0$ 分别落在 E.8.1.1 表的椭圆、抛物、双曲三行。

推导：取 $v\in V$，$v\neq0$，$L(v)=\begin{pmatrix}a&b\\c&d\end{pmatrix}$，$c=av\neq0$。$v$ 是某一对观察者的速度读数，第 2 条用于这一对给出 $c/a=c/d$，即 $a=d$；第 1 条给出 $a^2-bc=1$，即 $b=K(v)\,va$，其中 $K(v)=\dfrac{a^2-1}{a^2v^2}$，并且 $a^2(1-K(v)v^2)=1$。对 $v,v'\in V\setminus\{0\}$，由第 3 条 $L(v)L(v')=L(w)$，$w\in V$，它的两个对角元相等（$w\neq0$ 时由上一步，$w=0$ 时它是 $\mathbf{1}$）；而这两个对角元是 $\gamma(v)\gamma(v')(1+K(v)vv')$ 与 $\gamma(v)\gamma(v')(1+K(v')vv')$，所以 $K(v)=K(v')$。$L(w)$ 的对角元不为零，即 $1+Kvv'\neq0$；合成律是乘积第二行首元与第一行首元之比。

各条假设与经典推导的对应：线性（齐性）是值域 $M_2(\mathbb{R})$；相对性原理是第 3 条，其中条款 IV 只给出 $\Lambda_{o\leftarrow o'}\Lambda_{o'\leftarrow o''}=\Lambda_{o\leftarrow o''}$，封闭性还要求从每个观察者出发都能取到 $V$ 中的每个速度；互易原理是第 2 条，它说速度是一个求异读数；“不伸缩”在经典推导中由互易与各向同性得到，这里由条款 III 直接给出，所以各向同性不再出现。

**文献结果。** 不用光速、由相对性原理得到含一个常数 $K$ 的变换族：P. Frank 与 H. Rothe, *Ann. Phys.* **339**, 825–855 (1911)；J.-M. Lévy-Leblond, *Am. J. Phys.* **44**, 271–277 (1976)（时空均匀、各向同性、群结构与因果性四条假设只留下洛伦兹变换及其伽利略极限）；N. D. Mermin, *Am. J. Phys.* **52**, 119–124 (1984)。由相对性原理、时空均匀与空间各向同性推出互易：V. Berzi 与 V. Gorini, *J. Math. Phys.* **10**, 1518–1524 (1969)。
:::

$K$ 的符号还没有定。下一条注记回答：什么排除 $K<0$，什么区分 $K=0$ 与 $K>0$。

::: {.remark #rem-appe-time-order-repetition title="重复同一个比较不翻转时间次序，当且仅当求同读数不小于 1（手工推导）"}
**手工推导。** 设 $\mathcal{A}$ 是实 $*$-代数，$uu^*=u^*u=\mathbf{1}$，求同读数 $S=s\mathbf{1}$。

1. 对一切 $n\ge0$，$S(u^n)=T_n(s)\,\mathbf{1}$。
2. $T_n(s)>0$ 对一切 $n\ge1$ 成立，当且仅当 $s\ge1$。$-1<s<1$ 时令 $s=\cos\alpha$，$0<\alpha<\pi$，则使 $T_n(s)<0$ 的最小的 $n$ 是 $\lfloor\frac{\pi}{2\alpha}\rfloor+1$。
3. 在 [@rem-appe-frame-change-family] 的族中，$v\neq0$ 时：$K>0$ 当且仅当 $L(v)$ 有两条不同的实不变直线，它们是 $x=\pm t/\sqrt{K}$，对一切 $v$ 相同；直线 $t=0$ 不变当且仅当 $K=0$；$A^2=0$ 当且仅当 $K=0$。

推导：第 1 款，由 [@rem-appe-bounded-recurrence]，$u^n=T_n(s)\mathbf{1}+U_{n-1}(s)A$，$(u^n)^*=u^{-n}=T_n(s)\mathbf{1}-U_{n-1}(s)A$，取平均。第 2 款：$s=\cosh\eta\ge1$ 时 $T_n(s)=\cosh n\eta\ge1$；$s\le-1$ 时 $T_1(s)=s<0$；$-1<s<1$ 时 $T_n(s)=\cos n\alpha$，$n\le\frac{\pi}{2\alpha}$ 时它不为负，而 $n_0=\lfloor\frac{\pi}{2\alpha}\rfloor+1$ 满足 $\frac\pi2<n_0\alpha\le\frac\pi2+\alpha<\frac{3\pi}2$。第 3 款：$L(v)$ 的特征值是 $\gamma(1\pm\sqrt{K}\,v)$；$K>0$ 时特征向量为 $(1,\pm1/\sqrt{K})^{\mathsf T}$；$K<0$ 时特征值不是实数；$K=0$ 时 $L(v)=\gamma(\mathbf{1}+vN)$，$N=\begin{pmatrix}0&0\\1&0\end{pmatrix}$，$N^2=0$，唯一的实不变直线由 $(0,1)^{\mathsf T}$ 张成；一般地 $L(v)(0,1)^{\mathsf T}=\gamma(Kv,1)^{\mathsf T}$。

在观察者模型中（读法为 `MODEL`），$S(\Lambda_{o\leftarrow o'})=a$ 是事件“$o'$ 的原点处 $o'$ 的时间走过一个单位”在 $o$ 中的时间坐标。称**时间次序条件**成立，若对每个比较 $u$ 与每个 $n\ge1$ 都有 $S(u^n)>0$：把同一个参考系变换连做 $n$ 次，原点处较晚的事件仍然较晚。由第 2 款，它等价于每个 $\gamma(v)\ge1$，即 $K\ge0$ 且一切 $\gamma(v)>0$。$K<0$、$\gamma(v)>0$ 时令 $\tan\alpha=\sqrt{-K}\,\lvert v\rvert$，$0<\alpha<\frac\pi2$：在坐标 $(t,\sqrt{-K}\,x)$ 中 $L(v)$ 是转角 $\alpha$ 的转动，$S(L(v)^n)=\cos n\alpha$，第一个负值出现在 $n=\lfloor\frac{\pi}{2\alpha}\rfloor+1$；若某个 $n$ 恰有 $n\alpha=\frac\pi2$，则 $S(L(v)^n)=0$，这一步的速度读数 $c/a$ 无定义，这就是合成律中 $1+Kvv'=0$ 的情形。

由第 3 款，在时间次序条件下以下三者等价：$K>0$；有一个对一切观察者都相同的有限不变速度 $1/\sqrt{K}$；$v\neq0$ 时求异部分不是零平方。$K=0$ 是伽利略情形：同时性在比较下不变，求异部分 $\gamma vN$ 是零平方元素。
:::

所以时间次序条件排除椭圆一行（以及 $s\le-1$ 的比较），“求异部分不是零平方”再排除抛物一行，两条合起来选出 $s>1$ 的双曲一行。求异部分满足 $A^*=-A$，$A^2=0$ 即 $A^*A=0$，所以后一条是 [@rem-appe-positivity-invisible-part] 中“没有非零的 $a$ 满足 $a^*a=0$”在求异部分上的特例；$(M_2(\mathbb{R}),{}^\sharp)$ 上没有态（$a=\operatorname{diag}(1,-1)$ 给出 $a^\sharp a=-\mathbf{1}$），那里关于读数的结论在这里不适用。

[@rem-appe-time-order-repetition] 第 2 款已在所钉仓库冻结，陈述如下；第 1、3 款与观察者模型中的读法没有形式化。

::: {.proposition #prop-appe-chebyshev-positivity-threshold title="切比雪夫值恒正的阈值与首次变号的指标" lean="D5/S3/Analytic/Chebyshev/PositivityThreshold.forall_pos_eval_T_iff_one_le D5/S3/Analytic/Chebyshev/PositivityThreshold.eval_T_cos_floor_succ_neg_and_nonneg_before"}
设 $T_n$ 是第一类切比雪夫多项式：$T_0=1$，$T_1(x)=x$，$T_{n+1}(x)=2xT_n(x)-T_{n-1}(x)$。

1. 对实数 $s$：$T_n(s)>0$ 对一切自然数 $n\ge1$ 成立，当且仅当 $s\ge1$。
2. 设 $0<\alpha<\pi$，$n_0=\lfloor\frac{\pi}{2\alpha}\rfloor+1$。则 $T_{n_0}(\cos\alpha)<0$，并且对一切自然数 $n<n_0$ 有 $T_n(\cos\alpha)\ge0$。
:::

::: proof
第 2 款：$T_n(\cos\alpha)=\cos n\alpha$。由取整的定义，$n_0-1\le\frac{\pi}{2\alpha}<n_0$，所以 $\frac\pi2<n_0\alpha\le\frac\pi2+\alpha<\frac{3\pi}2$，$\cos n_0\alpha<0$；$n<n_0$ 时 $n\le\frac{\pi}{2\alpha}$，于是 $0\le n\alpha\le\frac\pi2$，$\cos n\alpha\ge0$。

第 1 款：$s\ge1$ 时 $T_n(s)\ge1$（写 $s=\cosh\eta$，则 $T_n(s)=\cosh n\eta$）；$s\le-1$ 时 $T_1(s)=s<0$；$-1<s<1$ 时取 $\alpha=\arccos s$，$0<\alpha<\pi$，第 2 款给出 $T_{n_0}(s)<0$，而 $n_0\ge1$。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-appe-rotor-boost-coexistence title="有界与保序两种选择互补：转动与推进住在同一个代数里（手工推导与文献结果）"}
**手工推导。** 设 $u\neq\mathbf{1}$，$uu^*=u^*u=\mathbf{1}$，$S=s\mathbf{1}$。在 $\mathbb{R}[A]=\operatorname{span}\{\mathbf{1},A\}$ 上 $(x+yA)^*(x+yA)=\left(x^2-y^2(s^2-1)\right)\mathbf{1}$，由此并由 [@rem-appe-bounded-recurrence] 与 [@rem-appe-time-order-repetition]：

| 行 | $s$ | 正性条件在 $\mathbb{R}[A]$ 上（等价于整数次幂有界） | 时间次序条件 | $A^2\neq0$ |
| :--- | :--- | :---: | :---: | :---: |
| 椭圆 | $-1<s<1$ | 成立 | 不成立 | 成立 |
| 抛物 | $s=1$，$A\neq0$ | 不成立 | 成立 | 不成立 |
| 抛物 | $s=-1$，$A\neq0$ | 不成立 | 不成立 | 不成立 |
| $u=-\mathbf{1}$ | $s=-1$，$A=0$ | 成立 | 不成立 | — |
| 双曲 | $s>1$ | 不成立 | 成立 | 成立 |
| 双曲 | $s<-1$ | 不成立 | 不成立 | 成立 |

所以 $u\neq\mathbf{1}$ 不能同时满足这两个条件；正性条件单独选出椭圆一行（外加 $-\mathbf{1}$）；时间次序条件加上 $A^2\neq0$ 选出 $s>1$ 的双曲一行。`H2` 与 `H8` 用的是同一张三分表，但为不同的比较选不同的行：方向与态之间的比较取有界的一行，观察者之间的比较取保序的一行。

两者可以住在同一个代数里。

1. 在 $\mathrm{Cl}(p,q)$ 中取正交归一的 $e_i$，$i\neq j$ 时 $(e_ie_j)^2=-e_i^2e_j^2$：$e_i^2$ 与 $e_j^2$ 同号时为 $-1$，异号时为 $+1$。以反转为对合，$B=e_ie_j$ 满足 $B^*B=-B^2$。所以正性条件在定号块内的坐标平面上成立，在混号平面上失败。签名 $(1,d)$ 中有 $\frac{d(d-1)}2$ 个空间坐标平面（转动，椭圆）与 $d$ 个时空坐标平面（推进，双曲）。
2. 把 $M_2(\mathbb{C})$ 看作实 $*$-代数，对合取 E.8.1.1 的 $\sharp$，满足 $uu^\sharp=\mathbf{1}$ 的元素是 $\mathrm{SL}(2,\mathbb{C})$。在四元数子代数 $\operatorname{span}_{\mathbb{R}}\{\mathbf{1},i\sigma_1,i\sigma_2,i\sigma_3\}$ 上 $a^\sharp a=\lvert a\rvert^2\mathbf{1}$，正性条件成立；$\sigma_3^\sharp\sigma_3=-\mathbf{1}$，加入一个推进生成元它就失败。每个 $u\in\mathrm{SL}(2,\mathbb{C})$ 唯一地写成 $u=kb$，$k\in\mathrm{SU}(2)$，$\frac12\operatorname{tr}k\in[-1,1]$；$b$ 是行列式为 $1$ 的正定厄米矩阵，$\frac12\operatorname{tr}b\ge1$。转动因子重复不放大，推进因子重复不翻转时间次序。
3. 只有一个时间方向。在 $\mathbb{R}^p\times\mathbb{R}^q$ 上取 $Q(a,b)=\lvert a\rvert^2-\lvert b\rvert^2$。开锥 $\{Q>0\}$ 经 $(a,(1-\lambda)b)$，$0\le\lambda\le1$，形变收缩到 $\mathbb{R}^p\setminus\{0\}$，所以 $p\ge2$ 时它连通，$p=1$ 时恰有两个分支，由 $w\mapsto-w$ 互换。时间次序条件要用的“未来与过去”只在 $p=1$ 时存在。$p\ge2$ 时，两个时间方向张成的平面是定号的，其中的转动是第 1 款的椭圆比较，重复它会把时间轴转到反向。

零锥与二次型之间的一步由冻结命题 [@prop-null-cone-rigidity] 承担：如第 17 章在该命题之后所说，线性映射 $B$ 把零锥映入零锥时 $\operatorname{minkowski}_d(Bw)=\lambda\operatorname{minkowski}_d(w)$，$\lambda=\operatorname{minkowski}_d(Be_0)$，对任意 $d\in\mathbb{N}$ 成立。比较格拉姆矩阵的行列式得 $\det(B)^2=\lambda^{d+1}$。若 $\det B=\pm1$：$d\ge2$ 时 $\lambda<0$ 会改变签名，所以 $\lambda=1$；$d=1$ 时 $\lambda=-1$ 可以出现（转角 $90^\circ$ 的转动，$\det B=1$），它的求同读数为 $0$，被时间次序条件排除。这个命题不回答零锥为什么存在（那是 $K>0$），也不给出线性与时间取向。

**文献结果。** 矩阵的极分解，以及 $\mathrm{SL}(2,\mathbb{C})$ 作为洛伦兹群的旋量覆盖。
:::

剩下的问题是线性。

::: {.remark #rem-appe-causal-order-linearity title="1+1 维中因果次序推不出线性（手工推导与文献结果）"}
**手工推导。** 在 $1+1$ 维中取零坐标 $p=t+x$，$q=t-x$。事件 $Y$ 在 $X$ 的闭未来锥中（$t_Y-t_X\ge\lvert x_Y-x_X\rvert$），当且仅当 $p_Y\ge p_X$ 且 $q_Y\ge q_X$。所以对任意两个严格递增的双射 $f,g:\mathbb{R}\to\mathbb{R}$，映射 $(p,q)\mapsto(f(p),g(q))$ 双向保持因果次序；它是仿射映射当且仅当 $f$ 与 $g$ 都是仿射的，例如 $f(s)=s+\frac12\sin s$ 与 $g(s)=s^3+s$ 都不是。所以在 $1+1$ 维中，[@rem-appe-frame-change-family] 的线性是输入。

**文献结果。** E. C. Zeeman, *J. Math. Phys.* **5**, 490–493 (1964)：闵可夫斯基时空中保持因果偏序的自同构所成的群由非齐次洛伦兹群与伸缩生成。上面的例子说明这一结论在 $1+1$ 维中不成立；它在哪些维数成立，本书没有核对。
:::

## E.8.3.3 捏合的熵增：精确恒等式与两侧界 {#sec-appe-pinching-entropy}

E.6 第 4 款用 [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) 说明，保单位的基底捏合使熵增等于一个相对熵，因而不为负。这里问它有多大。取 $\mathbb{C}^d$ 上两两正交、和为 $\mathbf{1}$ 的投影 $P_1,\dots,P_m$，令 $\mathcal{P}(\rho)=\sum_kP_k\rho P_k$，$X=\rho-\mathcal{P}(\rho)$，丢弃的相干质量 $c=\lVert X\rVert_2^2=\sum_{k\neq l}\lVert P_k\rho P_l\rVert_2^2$（$\lVert\cdot\rVert_2$ 为希尔伯特—施密特范数），熵增 $\Delta S=S(\mathcal{P}(\rho))-S(\rho)$，熵以自然对数计。单比特标准基上，对任意 $2\times2$ 复矩阵，希尔伯特—施密特勾股分解与 $c=\lvert\rho_{01}\rvert^2+\lvert\rho_{10}\rvert^2$ 已经冻结（[@thm-pinching-pythagorean]）。

::: {.remark #rem-appe-pinching-exact-identities title="分块捏合的三条精确恒等式（手工推导与文献结果）"}
**手工推导。** 对一切态 $\rho$ 与一切分块捏合：

1. 纯度恰好降低丢弃的质量：$\operatorname{tr}\rho^2-\operatorname{tr}\mathcal{P}(\rho)^2=c$，并且 $\operatorname{tr}(\rho\,\mathcal{P}(\rho))=\operatorname{tr}\mathcal{P}(\rho)^2$。
2. $\Delta S=D(\rho\Vert\mathcal{P}(\rho))$。
3. 二阶雷尼熵 $S_2(\sigma)=-\log\operatorname{tr}\sigma^2$ 的增量是 $S_2(\mathcal{P}(\rho))-S_2(\rho)=-\log\left(1-\dfrac{c}{\operatorname{tr}\rho^2}\right)$。

推导：第 1 款，$\mathcal{P}$ 幂等，并且对 $\langle A,B\rangle=\operatorname{tr}(A^*B)$ 自伴，所以 $\langle\mathcal{P}(\rho),X\rangle=\langle\mathcal{P}(\rho),\rho\rangle-\langle\mathcal{P}(\rho),\mathcal{P}(\rho)\rangle=0$，展开 $\langle\mathcal{P}(\rho)+X,\mathcal{P}(\rho)+X\rangle$ 即得；这是 [@thm-pinching-pythagorean] 在一般维数与一般分块下的形式。第 2 款：令 $U_j=\sum_ke^{2\pi ijk/m}P_k$，由单位根的正交性 $\mathcal{P}(\rho)=\frac1m\sum_{j=0}^{m-1}U_j\rho U_j^*\ge\frac1m\rho$，所以 $\rho$ 的支撑含于 $\mathcal{P}(\rho)$ 的支撑。$\log\mathcal{P}(\rho)$（在支撑上取）与 $\mathcal{P}(\rho)$ 一样是分块对角的，而对分块对角的 $B$ 有 $\operatorname{tr}(\rho B)=\operatorname{tr}(\mathcal{P}(\rho)B)$，于是 $-\operatorname{tr}\rho\log\mathcal{P}(\rho)=S(\mathcal{P}(\rho))$，代入 $D(\rho\Vert\sigma)=-S(\rho)-\operatorname{tr}\rho\log\sigma$。第 3 款由第 1 款直接得到。

第 2 款对秩一基底捏合已经冻结：在 [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) 中取 $U=\mathbf{1}$，第 $0$ 步即是。该处的熵与相对熵用 Mathlib 的约定 $\log0=0$ 定义；由上面的支撑包含，这个约定在这里与通常的定义一致。

**文献结果。** 基底捏合下 $\Delta S$ 是相干的相对熵度量：T. Baumgratz、M. Cramer 与 M. B. Plenio, *Phys. Rev. Lett.* **113**, 140401 (2014)。不等式 $\mathcal{P}(\rho)\ge\rho/m$ 称为捏合不等式：M. Hayashi, *J. Phys. A* **35**, 10759–10773 (2002)。
:::

纯度一侧是精确的：丢掉多少相干质量，纯度就降多少。熵一侧不是 $c$ 的函数，但被它从下面控制。

::: {.remark #rem-appe-pinching-entropy-lower title="熵增不小于丢弃的相干质量；单比特上的精确范围（手工推导与文献结果）"}
**手工推导。**

1. 对一切态与一切分块捏合，

$$
\Delta S\ \ge\ \tfrac12\lVert\rho-\mathcal{P}(\rho)\rVert_1^2\ \ge\ c .
$$

$\Delta S\ge c$ 中的常数 $1$ 不能改大：单比特取 $z=0$ 的态，$r\to0$ 时 $\Delta S/c\to1$。
2. 纯态：$\Delta S=H(p)\ge-\log(1-c)$，其中 $p_k=\operatorname{tr}(P_k\rho)$。这一条对混态不成立：单比特 $z=0$ 时 $\Delta S=\frac{r^2}2+\frac{r^4}{12}+O(r^6)$，而 $-\log(1-c)=\frac{r^2}2+\frac{r^4}8+O(r^6)$。
3. 单比特，$\rho=\frac12(\mathbf{1}+\mathbf{r}\cdot\boldsymbol\sigma)$，$\mathbf{r}=(x,y,z)$，$r=\lvert\mathbf{r}\rvert\le1$，在 $\sigma_3$ 的本征基上捏合（$r=1$ 时积分是收敛的反常积分）：

$$
\Delta S=\int_{\lvert z\rvert}^{r}\operatorname{artanh}t\,dt,\qquad c=\frac{r^2-z^2}{2}=\int_{\lvert z\rvert}^{r}t\,dt,
$$

并且对每个 $c\in(0,\frac12]$，

$$
\ln2-h\left(\frac{1+\sqrt{2c}}{2}\right)\ \le\ \Delta S\ \le\ h\left(\frac{1+\sqrt{1-2c}}{2}\right),
$$

其中 $h(q)=-q\ln q-(1-q)\ln(1-q)$；下端由 $z=0$ 的态取到，上端由纯态取到。

推导：第 1 款的第一个不等号是量子平斯克不等式（`文献结果`）加上 [@rem-appe-pinching-exact-identities] 第 2 款。第二个不等号：$X$ 厄米且迹为零，设其特征值为 $\lambda_i$，则正特征值之和与负特征值绝对值之和都等于 $\frac12\lVert X\rVert_1$，于是 $\sum\lambda_i^2\le\left(\sum_{\lambda_i>0}\lambda_i\right)^2+\left(\sum_{\lambda_i<0}\lvert\lambda_i\rvert\right)^2=\frac12\lVert X\rVert_1^2$，等号当且仅当 $X$ 至多有一个正特征值与一个负特征值。第 2 款：$\mathcal{P}(\lvert\psi\rangle\langle\psi\rvert)=\sum_kp_k\lvert\psi_k\rangle\langle\psi_k\rvert$，$\psi_k$ 两两正交，所以 $\Delta S=H(p)$，$c=1-\sum p_k^2$；再用 $H(p)\ge-\log\sum p_k^2$（詹森不等式）。第 3 款：令 $g(t)=h(\frac{1+t}2)$，则 $S(\rho)=g(r)$，$S(\mathcal{P}(\rho))=g(\lvert z\rvert)$，$g'(t)=-\operatorname{artanh}t$。固定 $c$，令 $F(z)=g(z)-g(\sqrt{z^2+2c})$，$0\le z\le\sqrt{1-2c}$，则 $F'(z)=z\left(\frac{\operatorname{artanh}r}{r}-\frac{\operatorname{artanh}z}{z}\right)\ge0$，因为 $t\mapsto\operatorname{artanh}t/t$ 递增；两端的值即上下界。

**数值核验（`NUM`）。** $d=2,3,4,5$、随机分块、各种秩的 $6000$ 个随机态上（固定随机种子），第 1 款两个不等号都没有被违反，第二个不等号在部分情形下于舍入误差内取等；第 3 款闭式与数值积分的最大偏差为 $3\times10^{-14}$，两端在 $c=0.05,0.2,0.45$ 处取到。[§36.1.5.2](ch37-s05-future-selection-and-deja-vu.md#sec-ch37-p2g-dream-precompile) 的纯态例子（$\theta=\frac\pi6$，$c=\frac38$）落在上端：$\Delta S=h(\frac34)\approx0.5623$（即 $0.8113$ 比特）。

**文献结果。** 量子平斯克不等式 $D(\rho\Vert\sigma)\ge\frac12\lVert\rho-\sigma\rVert_1^2$：F. Hiai、M. Ohya 与 M. Tsukada, *Pacific J. Math.* **96**, 99–109 (1981)。经典情形已冻结为 [`pinsker_inequality`](lean:D5/S3/TotalVariation/Pinsker.pinsker_inequality)。
:::

上界一侧，对秩一基底捏合有一条冻结命题。

::: {.proposition #prop-appe-l1-coherence-bound title="相对熵相干不超过 ℓ1 相干" lean="D5/S3/Divergence/CoherenceL1RelativeEntropyBound.result"}
设 $n\in\mathbb{N}$，$\rho$ 为半正定、迹为 $1$ 的 $n\times n$ 复矩阵。令 $S_{\mathrm{bit}}(\sigma)=-\operatorname{Re}\operatorname{tr}f(\sigma)$，其中 $f(x)=x\log_2x$，$f(0)=0$，$f(\sigma)$ 由连续函数演算给出。则

$$
S_{\mathrm{bit}}\left(\operatorname{diag}(\rho_{11},\dots,\rho_{nn})\right)-S_{\mathrm{bit}}(\rho)\ \le\ \sum_{i\neq j}\lvert\rho_{ij}\rvert .
$$
:::

::: proof
把基底捏合拆成 $n$ 步，第 $k$ 步对第 $k$ 个坐标投影 $P$ 与 $\mathbf{1}-P$ 作二元捏合。一次二元捏合是 $\sigma$ 与它的反射像 $R\sigma R$（$R=2P-\mathbf{1}$）的平均，所以这一步的熵增等于两者的量子詹森—香农散度；由冻结的二元霍列沃界，它不超过 $\frac12\lVert\sigma-R\sigma R\rVert_1=2\lVert P\sigma(\mathbf{1}-P)\rVert_1$。$P\sigma(\mathbf{1}-P)$ 的秩为一，它的迹范数是这一步删去的那段行向量的欧氏长度，不超过其中各元素的模之和；乘以 $2$ 即行与列合计。各步熵增伸缩求和成左端，右端合计不超过 $\sum_{i\neq j}\lvert\rho_{ij}\rvert$。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-appe-pinching-entropy-upper title="熵增的上界，以及它为什么不能线性于相干质量（手工推导与文献结果）"}
**手工推导。**

1. $\Delta S\le\log m$。
2. $\Delta S\le T\log(d-1)+h(T)$，$T=\frac12\lVert X\rVert_1\le T':=\frac12\sqrt{\operatorname{rank}(X)\,c}$；$T'\le1-\frac1d$ 时可把 $T$ 换成 $T'$，因为 $T\mapsto T\log(d-1)+h(T)$ 在 $[0,1-\frac1d]$ 上递增。
3. 秩一基底捏合（$m=d$）：由 [@prop-appe-l1-coherence-bound] 与柯西—施瓦茨不等式，$\dfrac{\Delta S}{\ln2}\le\sum_{i\neq j}\lvert\rho_{ij}\rvert\le\sqrt{d(d-1)\,c}$。
4. 没有形如 $\Delta S\le Kc$ 的上界。纯态 $\psi=\sqrt{1-\epsilon}\,\lvert0\rangle+\sqrt\epsilon\,\lvert1\rangle$ 给出 $c=2\epsilon(1-\epsilon)$，$\Delta S=h(\epsilon)$；$\epsilon\to0$ 时 $\Delta S/c=\frac12\ln\frac2c+\frac12+o(1)\to\infty$。

推导：第 1 款由 [@rem-appe-pinching-exact-identities] 第 2 款推导中的 $\mathcal{P}(\rho)=\frac1m\sum_jU_j\rho U_j^*$ 与 $S(\sum_jq_j\rho_j)\le\sum_jq_jS(\rho_j)+H(q)$（`文献结果`）得到。第 2 款是奥德纳特的连续性界（`文献结果`），加上 $\lVert X\rVert_1\le\sqrt{\operatorname{rank}X}\,\lVert X\rVert_2$。第 3 款把 $d(d-1)$ 个非对角元的模用柯西—施瓦茨不等式与其平方和 $c$ 比较。

所以下界与 $c$ 同阶，已知的一般上界只有 $\sqrt{c}$ 的阶。单比特上 [@rem-appe-pinching-entropy-lower] 第 3 款给出精确的上端，它在 $c\to0$ 时是 $\frac c2\ln\frac2c+O(c)$；$d\ge3$ 时上界能否改成 $c\log\frac1c$ 的阶，本书没有处理。

**文献结果。** K. M. R. Audenaert, *J. Phys. A* **40**, 8127–8136 (2007)；熵的凹性的上述反向不等式见 M. A. Nielsen 与 I. L. Chuang, *Quantum Computation and Quantum Information*（Cambridge, 2000）第 11 章。[@prop-appe-l1-coherence-bound] 的不等式由 S. Rana、P. Parashar 与 M. Lewenstein 作为猜想提出：*Phys. Rev. A* **93**, 012110 (2016)，猜想 7。
:::

所以 `H8` 中“保单位捏合使熵不减”一项，在有限维中有了定量形式：熵增不小于丢弃的相干质量 $c$，已知的一般上界是 $\sqrt{c}$ 的阶，纯度的降低恰好等于 $c$。仍是输入的，是“粗粒化是保单位的捏合”这一选择本身；E.6 第 4 款的主动重置反例说明它不能省。

::: {.remark #rem-appe-klein64-gate-depth title="几步以后能把 64 门换成两门？（MODEL / 手工推导）"}
取 [§39.11 的双叶模型](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3)。每叶的四个坐标为四元数基 $e=(1,i,j,k)$。每步在两叶使用同一个 $T_{u,v}(q)=uq\bar v$，其中 $u,v$ 取自 $S=\{(1\pm i\pm j\pm k)/2\}$，再换叶、在每叶施 $J(q)=\bar q i$，最后将八维计算基的非对角元乘以 $r=1-\eta$。设每步都从同一个门分布 $\mu$ 独立抽样。对任意实密度初态，要求第 $n$ 步的平均态与 64 门均匀分布完全相同。为此最少需要多少种门？

| 去相干强度 | $n=1$ | $n=2$ | $n=3$ | $n\ge4$ |
|---|---:|---:|---:|---:|
| $0\le\eta<1$ | 16 | 4 | 4 | 2 |
| $\eta=1$ | 4 | 1 | 1 | 1 |

**跨叶块给出的下界。** 全部 64 门的平均将每个四阶块 $X$ 化为 $E(X)=\operatorname{tr}(X)I_4/4$。每次独立抽门所诱导的四维共轭平均记为 $\Phi(X)=\mathbb E_\mu[GXG^\top]$，其中 $G=JT_{u,v}$。在 $I_8/8$ 的两个跨叶块分别加上 $\epsilon X,\epsilon X^\top$，取充分小的 $\epsilon>0$ 即得合法初态。换叶的位置由步数确定，去相干只给跨叶块乘 $r^n$。故当 $r>0$ 时，所有初态在第 $n$ 步相同必有 $\Phi^n=E$。将此等式作用于归一化向量 $\sum_{a=0}^3 e_a\otimes e_a/2$ 的投影的第二因子。每个门词产生一个秩一投影，而 $E$ 给出 $I_{16}/16$。有 $m$ 个门就至多有 $m^n$ 个词，因此 $m^n\ge16$，且每个词的概率至多为 $1/16$。

**四门在两步消去哪些分量。** 记 $L_q,R_q$ 为左乘、右乘 $q$。固定 $u$，在虚部三个符号乘积为正的四个 $v$ 中等概率选一个。这四个四元数构成正交归一基，二阶矩与均匀选 $1,i,j,k$ 相同。故右乘的共轭平均是对左乘空间 $\mathcal L=\{L_q\}$ 的正交投影（与所有右乘交换的映射由其在 $1$ 处的值决定）。固定的左乘共轭保持 $\mathcal L$，随后 $J$ 将它送到右乘空间 $\mathcal R=\{R_q\}$。此时叶内的对称块已是标量，因为 $R_q^\top=R_{\bar q}$。跨叶块仍在 $\mathcal R$ 中，去相干将其整体乘 $r$。第二步的投影将 $R_q$ 化为 $\Re(q)I_4$，因为均匀平均 $q$ 在 $1,i,j,k$ 下的共轭会消去虚部。两步后，各叶内块为 $E(X)$，跨叶块为 $r^2E(X)$。以后每步在这些标量块上的作用与均匀模型一致。同理可得一步的 16 门实现，只须左右两边都独立均匀选择同一组四个正交标号。

**为何三门三步仍不足。** 若三个正概率的门三步给出 $E$，重复最可能的门三次便有 $p_{\max}^3\le1/16$，故每个概率小于 $1/2$。考察两组三维反对称算子 $(L_i,L_j,L_k)$ 和 $(R_i,R_j,R_k)$。$J$ 交换这两个空间。提出 $J$ 的固定可逆作用后，两个方向上的平均分别由 $u,v$ 在虚四元数上的共轭旋转给出。每个旋转都是带符号的三循环，三个符号乘积为正。例如对 $u=(1+xi+yj+zk)/2$，$ui\bar u=((xy+z)j+(xz-y)k)/2$，另外两列由循环置换得到。若三门的循环方向相同，每个非零位置上的系数都是三个概率的带符号和，各概率小于 $1/2$ 保证其非零。若权重 $a,b$ 属同一方向而 $c$ 属反向，行列式展开中只有这两个三循环可能有贡献，两者都是偶置换，置换符号均为 $+1$。每个旋转的三个轴符号之积也为 $+1$，故同向两门的符号完全相同时，行列式为 $c^3+(a+b)^3$，在两处相异时为 $c^3+(a+b)(a-b)^2$，两式均至少为 $c^3>0$。故两个方向上的平均均可逆，$\Phi^3$ 在六维反对称空间上仍可逆，而 $E$ 将该空间映为零。

**四步只需两门。** 取 $u=(1-i-j-k)/2$，等概率选 $v_0=u$ 或 $v_1=(1-i+j+k)/2$。用矩阵基 $B_{ab}=L_{e_a}R_{e_b}$ 跟踪共轭。置 $p=(1\,3\,2)$，$p(0)=0$。两个 $G$ 都把 $(a,b)$ 送到 $(p(b),p(a))$，其系数为 $\pm1$。可由 $T_{u,v}B_{ab}T_{u,v}^{-1}=L_{u e_a\bar u}R_{v e_b\bar v}$ 及 $J$ 的定义逐轴核对。由于 $v_0^{-1}v_1=k$，两门的符号恰在 $b\in\{0,3\}$ 时相同，其余项平均为零。每个 $B_{ab}$ 在 $a=b$ 时为对角阵，其余为零对角，故逐步去相干只会缩放各项。连续四步幸存须有 $b,p(a),p^2(b),a\in\{0,3\}$，只余 $B_{00}=I_4$。叶内块的迹保持，跨叶块的迹乘 $r^4$，故得到完整的均匀输出。

**完全去相干的端点。** 一步要使一叶内任意纯态的某个输出坐标概率恒为 $1/4$，就需要该坐标投影在各门下的回拉平均为 $I_4/4$。秩给出至少四门，上述四门恰好够用。若有两步，取 $u=(1+i+j+k)/2,\ v=\bar u$，此时 $G$ 的十六项均为 $\pm1/2$。第一次完全捏合后每叶已呈对角，第二次各输出坐标得到该叶质量的 $1/4$。以后只需继续使用同一门。

**提前一步读纯度的代价。** 记 $P_\mu(\rho)$ 为一步平均输出的纯度，$P_{64}(\rho)$ 为均匀模型的一步纯度。对任意选门律，将实际输出逐块施 $E$ 均得均匀输出，因为各块的迹只受换叶与跨叶缩放影响。故纯度差等于被此正交投影丢弃部分的 Frobenius 范数平方。对归一化整数制备 $(1,i)/\sqrt2$，两叶等重且正交，均匀输出为 $I_8/8$。至多四门在去相干前给出的混合态秩至多四，纯度至少 $1/4$。去相干逐项至少保留比例 $r$，故纯度差至少为 $r^2(1/4-1/8)=r^2/8$。

反过来，考虑上面的四门等概率律与任意归一化纯态 $(x,y)$。跨叶块 $xy^\top$ 在 $\mathcal L$ 上的投影为 $L_{x\bar y}/4$（与 $L_{e_a}$ 逐项作迹内积即可）。只有它的无迹部分与其转置贡献纯度差，故差为
$$
\frac{r^2}{2}\bigl(\|x\|^2\|y\|^2-\langle x,y\rangle^2\bigr)\le\frac{r^2}{8}.
$$
混态也满足此上界，因为线性残差的范数平方对输入是凸函数。这样，至多四门时，先对所有初态取最大、再对门律取最小的一步纯度差恰为 $r^2/8$。上述同一整数制备便达到这个值。
:::

## E.8.3.4 有限步路径乘积：二次作用量的驻相是精确的 {#sec-appe-finite-step-path-product}

E.6 第 3 款把 $\delta S=0$ 记成要经过连续泛函测度与 $\hbar\to0$ 才得到的条件结论。这一小节看在有限步数上能保住多少。取 $\hbar=m=1$，$H=\frac12p^2+\frac12\omega^2x^2$，$V=\frac12\omega^2x^2$，$\varepsilon=t/N$，单步取

$$
U_\varepsilon=e^{-i\varepsilon V/2}\,e^{-i\varepsilon p^2/2}\,e^{-i\varepsilon V/2},
$$

它的核是梯形规则的短时核 $(2\pi i\varepsilon)^{-1/2}\exp i\left[\frac{(x-y)^2}{2\varepsilon}-\frac{\varepsilon\omega^2}{4}(x^2+y^2)\right]$，$U_\varepsilon^N$ 就是 $N$ 步路径乘积。

::: {.remark #rem-appe-oscillator-time-slicing title="谐振子的 N 步切片乘积，就是一个频率改过的谐振子（手工推导与文献结果）"}
**手工推导。** 设 $0<\varepsilon\omega<2$。令

$$
\cos\theta=1-\frac{\varepsilon^2\omega^2}{2},\quad 0<\theta<\pi,\qquad \tilde\Omega=\omega\sqrt{1-\frac{\varepsilon^2\omega^2}{4}},\qquad \tilde H=\frac12p^2+\frac12\tilde\Omega^2x^2,
$$

于是 $\sin\theta=\varepsilon\tilde\Omega$。记 $\tilde\varphi_n$ 为频率 $\tilde\Omega$ 的厄米函数，$\tilde a=(\sqrt{\tilde\Omega}\,x+ip/\sqrt{\tilde\Omega})/\sqrt2$，$\tilde n=\tilde a^\dagger\tilde a$。

1. 对一切 $n$，$U_\varepsilon\tilde\varphi_n=e^{-i\theta(n+\frac12)}\tilde\varphi_n$。所以在 $L^2(\mathbb{R})$ 上精确地有 $U_\varepsilon=\exp\left(-i\theta(\tilde n+\tfrac12)\right)=\exp\left(-i\frac{\theta}{\tilde\Omega}\tilde H\right)$。
2. $\sin N\theta\neq0$ 时，$U_\varepsilon^N$ 的核是频率 $\tilde\Omega$、角度 $\Theta=N\theta$ 的梅勒核

$$
K_N(x,y)=\left(\frac{\tilde\Omega}{2\pi\lvert\sin\Theta\rvert}\right)^{1/2}e^{-i\pi/4-i\pi\nu/2}\exp\left(\frac{i\tilde\Omega}{2\sin\Theta}\left[(x^2+y^2)\cos\Theta-2xy\right]\right),\qquad \nu=\left\lfloor\frac{\Theta}{\pi}\right\rfloor .
$$

3. 离散作用量

$$
S_N=\sum_{k=0}^{N-1}\frac{(x_{k+1}-x_k)^2}{2\varepsilon}-\frac{\varepsilon\omega^2}{2}\sum_{k=1}^{N-1}x_k^2-\frac{\varepsilon\omega^2}{4}\left(x_0^2+x_N^2\right)
$$

在 $x_0=y$、$x_N=x$ 时有唯一驻点 $\bar x$：

$$
\delta S_N=0\iff \bar x_k-\frac{\bar x_{k+1}+\bar x_{k-1}}{2}=(1-\cos\theta)\,\bar x_k,\qquad \bar x_k=\frac{y\sin((N-k)\theta)+x\sin(k\theta)}{\sin N\theta}.
$$

$S_N$ 对 $x_1,\dots,x_{N-1}$ 的黑塞矩阵 $Q$ 满足 $\det Q=\varepsilon^{-(N-1)}\dfrac{\sin N\theta}{\sin\theta}$，负特征值个数为 $\nu$，并且

$$
K_N(x,y)=(2\pi\varepsilon)^{-N/2}e^{-i\pi N/4}\,(2\pi)^{(N-1)/2}\lvert\det Q\rvert^{-1/2}e^{i\pi\operatorname{sgn}Q/4}\,e^{iS_N(\bar x)} .
$$

右端正是驻相公式在驻点 $\bar x$ 处的主项，含前因子 $\lvert\det Q\rvert^{-1/2}$ 与马斯洛夫相位 $e^{-i\pi\nu/2}$。所以**在每个有限步数上，路径乘积精确等于驻相路径的贡献**，余项为零，不需要 $\hbar\to0$。离散的欧拉—拉格朗日方程说的是：每一步的矢高（中点偏离）等于 $1-\cos\theta=\frac{\varepsilon^2\omega^2}2$ 乘以位置。
4. 与连续时间的差：

$$
\frac{(\omega t)^3}{24N^2}\le\Theta-\omega t\le\frac{(\omega t)^3}{24N^2\left(1-(\omega t/2N)^2\right)},\qquad \frac{(\omega t)^2}{8N^2}\le1-\frac{\tilde\Omega}{\omega}\le\frac{(\omega t)^2}{4N^2},
$$

并且对施瓦茨函数 $\varphi$，记 $\varphi_s=e^{-isH}\varphi$，

$$
\lVert U_\varepsilon^N\varphi-e^{-itH}\varphi\rVert\le(\Theta-\omega t)\,\lVert(\tilde n+\tfrac12)\varphi\rVert+t\left[\left(\frac{\omega}{\tilde\Omega}-1\right)\sup_{0\le s\le t}\tfrac12\lVert p^2\varphi_s\rVert+\omega(\omega-\tilde\Omega)\sup_{0\le s\le t}\tfrac12\lVert x^2\varphi_s\rVert\right],
$$

右端是 $O(N^{-2})$。

推导：第 1 款。三个因子的海森伯作用分别是 $p\mapsto p-\frac{\varepsilon\omega^2}2x$、$x\mapsto x+\varepsilon p$、$p\mapsto p-\frac{\varepsilon\omega^2}2x$，合起来 $U_\varepsilon^*(x,p)^{\mathsf T}U_\varepsilon=M_\varepsilon(x,p)^{\mathsf T}$，

$$
M_\varepsilon=\begin{pmatrix}\cos\theta&\varepsilon\\-\varepsilon\tilde\Omega^2&\cos\theta\end{pmatrix}=\begin{pmatrix}\cos\theta&\sin\theta/\tilde\Omega\\-\tilde\Omega\sin\theta&\cos\theta\end{pmatrix},
$$

恰是 $\tilde H$ 在时间 $\theta/\tilde\Omega$ 上的流。于是 $U_\varepsilon^*\tilde aU_\varepsilon=e^{-i\theta}\tilde a$，$U_\varepsilon$ 把 $\ker\tilde a=\mathbb{C}\tilde\varphi_0$ 映到自身，并且 $U_\varepsilon\tilde\varphi_n$ 比 $U_\varepsilon\tilde\varphi_0$ 多一个因子 $e^{-in\theta}$。基态的相位：把 $e^{-zx^2/2}$（$\operatorname{Re}z>0$）记作 $z$，踢一下把 $z$ 变为 $z+\frac{i\varepsilon\omega^2}2$；自由一步把 $e^{-zx^2/2}$ 变为 $(1+i\varepsilon z)^{-1/2}e^{-\frac{z}{1+i\varepsilon z}x^2/2}$（主分支；高斯函数的傅里叶变换）。从 $z_0=\tilde\Omega$ 出发，$z_1=\tilde\Omega+\frac{i\varepsilon\omega^2}2$，$1+i\varepsilon z_1=\cos\theta+i\sin\theta=e^{i\theta}$；用 $\tilde\Omega^2=\omega^2-\frac{\varepsilon^2\omega^4}4$ 展开可得 $z_1=(\tilde\Omega-\frac{i\varepsilon\omega^2}2)e^{i\theta}$，所以自由一步后为 $\tilde\Omega-\frac{i\varepsilon\omega^2}2$，再踢一下回到 $\tilde\Omega$，总相位为 $e^{-i\theta/2}$。厄米函数完备，即得算子等式。第 2 款是梅勒公式（`文献结果`）用于 $\exp(-i\Theta(\tilde n+\frac12))$。第 3 款：驻点方程由 $\partial S_N/\partial x_k=0$ 直接得到；$Q=\frac1\varepsilon(2\cos\theta\,\mathbf{1}-J)$，$J$ 是路径图的邻接矩阵，特征值为 $2\cos\frac{j\pi}N$（$1\le j\le N-1$），由此得行列式与负特征值个数 $\#\{j:j\pi/N<\theta\}=\nu$。对 $x_1,\dots,x_{N-1}$ 作高斯—菲涅耳积分（按高斯正则化理解；`文献结果`：非退化实二次型的这个积分等于驻点处的值乘 $(2\pi)^{n/2}\lvert\det Q\rvert^{-1/2}e^{i\pi\operatorname{sgn}Q/4}$），并用 $(2\pi i\varepsilon)^{-1/2}=(2\pi\varepsilon)^{-1/2}e^{-i\pi/4}$。前因子的模是 $(2\pi)^{-1/2}\lvert\sin\theta/(\varepsilon\sin\Theta)\rvert^{1/2}=(\tilde\Omega/(2\pi\lvert\sin\Theta\rvert))^{1/2}$，相位是 $e^{-i\pi N/4}e^{i\pi(N-1-2\nu)/4}=e^{-i\pi/4-i\pi\nu/2}$；指数与第 2 款相同，因为两者都是同一个算子的核。第 4 款：$f(u)=\arcsin u-u$ 满足 $\frac{u^2}2\le f'(u)\le\frac{u^2}{2(1-u^2)}$，$\Theta-\omega t=2Nf(\frac{\omega t}{2N})$；$1-\sqrt{1-y}\in[\frac y2,y]$。态的估计：插入 $e^{-i\omega t(\tilde n+\frac12)}=e^{-i(\omega t/\tilde\Omega)\tilde H}$，第一段用谱定理与 $\lvert e^{-ia}-e^{-ib}\rvert\le\lvert a-b\rvert$，第二段用杜阿梅尔公式与 $\frac{\omega}{\tilde\Omega}\tilde H-H=\left(\frac{\omega}{\tilde\Omega}-1\right)\frac{p^2}2-\omega(\omega-\tilde\Omega)\frac{x^2}2$。

**数值核验（`NUM`）。** 在 $4096$ 点网格上用快速傅里叶变换实现 $U_\varepsilon$：$\varepsilon\omega=0.3,1,1.9$ 时 $\lVert U_\varepsilon\tilde\varphi_n-e^{-i\theta(n+\frac12)}\tilde\varphi_n\rVert\le4\times10^{-15}$（$n<6$），而频率 $\omega$ 的基态不是本征向量（去掉最佳倍数后残差 $2.4\times10^{-3}$、$8.8\times10^{-2}$、$0.49$）；$U_\varepsilon^N$ 作用于高斯波包与第 2 款的核积分之差不超过 $6\times10^{-15}$，所测情形的 $\nu$ 从 $0$ 到 $19$；第 3 款的组装在随机点上与第 2 款一致到 $2\times10^{-13}$，负特征值计数全部吻合。$t=3$、中心在 $x=1$ 的相干态上 $N^2\lVert U_\varepsilon^N\varphi-e^{-itH}\varphi\rVert$ 在 $N=8$ 到 $128$ 之间稳定在 $1.51$，并且始终低于第 4 款的界（例如 $N=128$ 时 $9.2\times10^{-5}\le5.3\times10^{-4}$）。

**文献结果。** 斯特默—韦尔莱积分子对线性振子的修正哈密顿量与稳定条件 $\varepsilon\omega<2$：E. Hairer、C. Lubich 与 G. Wanner, *Geometric Numerical Integration*, 2nd ed.（Springer, 2006）。时间切片谐振子与角度 $\theta$（$2\sin\frac\theta2=\varepsilon\omega$）：H. Kleinert, *Path Integrals in Quantum Mechanics, Statistics, Polymer Physics, and Financial Markets*, 5th ed.（World Scientific, 2009）；该书的切片约定未与这里的梯形约定逐项核对。元辛表示的背景：G. B. Folland, *Harmonic Analysis in Phase Space*（Princeton, 1989）。
:::

第 3 款里的 $1-\cos\theta$ 正是 E.8.1.1 的矢高，它也决定时间步能取多大。

::: {.example #ex-appe-time-step-trichotomy title="时间步的矢高：椭圆、抛物、双曲三种切片（手工推导与数值核验）"}
**手工推导。** 单步矩阵 $M_\varepsilon=\begin{pmatrix}1-\frac{\varepsilon^2\omega^2}2&\varepsilon\\-\varepsilon\omega^2\left(1-\frac{\varepsilon^2\omega^2}4\right)&1-\frac{\varepsilon^2\omega^2}2\end{pmatrix}$（对一切 $\varepsilon\omega>0$ 均有 $\det M_\varepsilon=1$）的求同读数是 $\frac12\operatorname{tr}M_\varepsilon=1-v$，矢高 $v=\frac{\varepsilon^2\omega^2}2$。按 E.8.1.1 的表：$0<\varepsilon\omega<2$ 时 $0<v<2$，椭圆，$M_\varepsilon^n$ 有界；$\varepsilon\omega=2$ 时 $v=2$，$M_\varepsilon=\begin{pmatrix}-1&\varepsilon\\0&-1\end{pmatrix}$，抛物，$M_\varepsilon^n=(-1)^n\begin{pmatrix}1&-n\varepsilon\\0&1\end{pmatrix}$ 线性增长；$\varepsilon\omega>2$ 时 $v>2$，双曲，指数增长。$U_\varepsilon$ 始终是幺正的；增长的是位置与动量的弥散，所以时间步须满足 $\varepsilon\omega<2$，切片乘积才保持它们有界。

**数值核验（`NUM`）。** 取 $\omega=1$：$\varepsilon=1.9$ 时 $\lVert M_\varepsilon^n\rVert$ 在 $n=10,100,1000$ 处为 $1.10$、$2.26$、$1.95$；$\varepsilon=2$ 时为 $20.05$、$200$、$2000$；$\varepsilon=2.1$ 时为 $9.4\times10^2$、$3.9\times10^{27}$、$6.0\times10^{273}$。
:::

二次作用量之外，有限步上不再有这样的精确等式。剩下的是一维的抵消界：没有驻点的一段，无论多长，贡献都有界。

::: {.remark #rem-appe-oscillatory-cancellation-bounds title="没有驻点的一段相互抵消：一维振荡积分与振荡和的显式界（手工推导与文献结果）"}
**手工推导。** 设 $\lambda>0$。

1. $\varphi\in C^2[a,b]$，$\varphi'$ 单调，$\lvert\varphi'\rvert\ge\mu>0$：$\left\lvert\int_a^be^{i\lambda\varphi(s)}ds\right\rvert\le\dfrac{3}{\lambda\mu}$。
2. $\varphi\in C^2[a,b]$，$\lvert\varphi''\rvert\ge\mu>0$：$\left\lvert\int_a^be^{i\lambda\varphi(s)}ds\right\rvert\le\dfrac{4\sqrt3}{\sqrt{\lambda\mu}}$。
3. $A<B$ 为整数，$f\in C^1[A,B]$，$f'$ 单调，且有整数 $m$ 与 $0<\delta\le\frac12$ 使 $m+\delta\le f'\le m+1-\delta$：$\left\lvert\sum_{n=A}^{B-1}e^{2\pi if(n)}\right\rvert\le\cot\dfrac{\pi\delta}{2}$，与项数无关。

推导：第 1 款，分部积分 $\int e^{i\lambda\varphi}=\left[\frac{e^{i\lambda\varphi}}{i\lambda\varphi'}\right]_a^b-\int e^{i\lambda\varphi}\left(\frac{1}{i\lambda\varphi'}\right)'$，边界项不超过 $\frac2{\lambda\mu}$；由单调性，积分项不超过 $\frac1\lambda\left\lvert\frac1{\varphi'(b)}-\frac1{\varphi'(a)}\right\rvert\le\frac1{\lambda\mu}$。第 2 款：$\varphi'$ 严格单调，$\{\lvert\varphi'\rvert<\eta\}$ 是长度不超过 $\frac{2\eta}{\mu}$ 的区间，其余至多两个区间上 $\lvert\varphi'\rvert\ge\eta$，由第 1 款各不超过 $\frac3{\lambda\eta}$；总和 $\frac6{\lambda\eta}+\frac{2\eta}\mu$ 在 $\eta=\sqrt{3\mu/\lambda}$ 处最小。第 3 款：$g_n=f(n+1)-f(n)\in[m+\delta,m+1-\delta]$ 关于 $n$ 单调。令 $c_n=\left(e^{2\pi ig_n}-1\right)^{-1}=-\frac12-\frac i2\cot\pi g_n$，则 $e^{2\pi if(n)}=c_n\left(e^{2\pi if(n+1)}-e^{2\pi if(n)}\right)$。阿贝尔求和给出上界 $\lvert c_A\rvert+\lvert c_{B-1}\rvert+\sum_{n=A+1}^{B-1}\lvert c_n-c_{n-1}\rvert$；$\lvert c_n\rvert\le\frac1{2\sin\pi\delta}$，后一和由单调性伸缩为 $\frac12\lvert\cot\pi g_{B-1}-\cot\pi g_A\rvert\le\cot\pi\delta$；合计 $\frac{1+\cos\pi\delta}{\sin\pi\delta}=\cot\frac{\pi\delta}2$。

这些都是一维的；$N$ 步乘积是 $N-1$ 维的积分，常数随维数的行为要另作估计。

**数值核验（`NUM`）。** 随机相位与随机二次振荡和上，积分与第 1、2 款上界之比的最大值为 $0.57$ 与 $0.45$，和与第 3 款上界之比的最大值为 $0.97$。

**文献结果。** 第 1、2 款是范德科尔普特引理，常数见 E. M. Stein, *Harmonic Analysis*（Princeton, 1993）第 8 章（那里第 $k$ 阶的常数为 $5\cdot2^{k-1}-2$；这里第 2 款的 $4\sqrt3<8$）。第 3 款是库斯明—朗道不等式：L. J. Mordell, *Acta Arith.* **4**, 3–9 (1958)；S. W. Graham 与 G. Kolesnik, *Van der Corput's Method of Exponential Sums*（Cambridge, 1991）。
:::

剩下的是连续时间极限。

::: {.remark #rem-appe-path-integral-remaining-inputs title="连续时间极限还缺什么（文献结果，未在本书形式化；OPEN）"}
**文献结果，未在本书形式化。**

1. 固定 $\hbar$ 时，在算子层面不需要路径测度：若 $H_0=\frac12p^2$ 与 $V$ 使 $H_0+V$ 在 $D(H_0)\cap D(V)$ 上本质自伴，则 $\left(e^{-itV/N}e^{-itH_0/N}\right)^N\to e^{-itH}$（强收敛）。H. F. Trotter, *Proc. Amer. Math. Soc.* **10**, 545–551 (1959)；E. Nelson, *J. Math. Phys.* **5**, 332–343 (1964)。冻结的 [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product) 是巴拿赫代数中有界元的版本，不覆盖 $p^2$。
2. 在路径空间上，不存在具有有界全变差的可数可加复测度来表示 $e^{iS}\mathcal{D}x$：R. H. Cameron, *J. Math. and Phys.* **39**, 126–140 (1960)。所以 E.6 与 E.7 中的“连续泛函测度”应读作“时间切片振荡积分的极限”，而不是这样一个测度。
3. 对非二次的势：时间切片积分的收敛与基本解的构造，D. Fujiwara, *J. Analyse Math.* **35**, 41–96 (1979) 与 *Duke Math. J.* **47**, 559–600 (1980)；大维数空间上带余项估计的驻相法，D. Fujiwara, *Nagoya Math. J.* **124**, 61–97 (1991)；专著 *Rigorous Time Slicing Approach to Feynman Path Integrals*（Springer, 2017）。这些结果对势所加的条件本书没有逐项核对。

所以 $\delta S=0$ 选路在有限步上只对二次作用量是精确的（[@rem-appe-oscillator-time-slicing]）；一般作用量只有关于 $\hbar$ 的渐近陈述，一维有 [@rem-appe-oscillatory-cancellation-bounds] 的显式界，多维依赖第 3 款的文献。

**OPEN。** $3+1$ 维相互作用场论没有上述任何一条的对应定理；这一项仍按 E.7 的 `H9` 标为开放。
:::

## E.8.3.5 复结构、交换符号与估值：三项输入的精确形状 {#sec-appe-complex-exchange-valuation}

E.8.2.3 之后台账仍把三项写成单纯的输入：`H7` 的中心复结构与交换扇区，以及 `H4` 的估值选择。本小节把第一项写成一条关于生成元与读数的条件，把第二项放到配置空间上，把第三项写成一条有界性判据；在仅采用条款 I–IV 与正性条件的框架中，三项都仍是输入。

下面的代数取有限直和 $\mathcal{A}=M_{n_1}(F_1)\oplus\cdots\oplus M_{n_m}(F_m)$，$F_k\in\{\mathbb{R},\mathbb{C},\mathbb{H}\}$，$n_k\ge1$，对合取逐块的共轭转置。记 $\operatorname{Sa}(\mathcal{A})=\{a:a^*=a\}$（求同部分），$\operatorname{Skew}(\mathcal{A})=\{a:a^*=-a\}$（求异部分），$U(\mathcal{A})=\{u:u^*u=uu^*=\mathbf{1}\}$（公平元）。$a=\frac12(a+a^*)+\frac12(a-a^*)$ 就是 E.8.1.1 的 $S$ 与 $A$。

::: {.remark #rem-appe-agreement-difference-count title="求同部分与求异部分的维数：单个矩阵代数中只在复情形相等（手工推导）"}
**手工推导。** 记 $d=\dim_{\mathbb{R}}F\in\{1,2,4\}$。$M_n(F)$ 中自伴矩阵的对角元是实数，反自伴矩阵的对角元是纯虚的（每个 $d-1$ 个参数），每对 $i<j$ 在两种情形下都有一个 $F$ 中的自由元。所以

$$
\dim\operatorname{Sa}=K_d(n)=n+d\cdot\frac{n(n-1)}{2},\qquad \dim\operatorname{Skew}=dn^2-K_d(n),\qquad \dim\operatorname{Sa}-\dim\operatorname{Skew}=(2-d)\,n,
$$

$K_d$ 是 [@rem-appe-tomography-count] 的计数函数。实、复、四元数三种情形的差分别为 $n$、$0$、$-2n$，与那里的复合缺额 $\frac{d(2-d)}4a(a-1)b(b-1)$ 带着同一个因子 $2-d$。对直和，维数相等不再说明问题：$M_2(\mathbb{R})\oplus\mathbb{H}$ 中 $\dim\operatorname{Sa}=3+1=4=1+3=\dim\operatorname{Skew}$，而两个直和项都不是复的。
:::

E.8.2.2 中生成一族公平元的是求异部分（弦率 $-iH$），读出的是求同部分（$H$）；在复量子理论里两者由乘以 $i$ 一一对应，且这个对应不随换架而变。[@rem-appe-generator-reading-dictionary] 把它写成一条在直和上也适用的条件。

::: {.remark #rem-appe-three-cell-scalar-contrasts title="三胞模型的复振幅与实胞对照（手工推导）"}
**共同门逐因子作用时的标量选择。** 取有限维单块算符模型，标量允许为实数、复数或四元数。设共同门是母模型的 $SU(2)$ 左迁移，并在复载体上逐个作用于至少两个非平凡张量因子。在实型和四元数型两种候选中，将「没有之外」落实为整个对易代数恰是母模型点 $(1,q)$ 的实线性张成 $\mathbb R\oplus\mathbb H$。这里的逐因子作用和对易代数闭合都是模型条件。

实载体复化后带共轭 $J$，满足 $J^2=I$。四元数载体限制到一个复标量域后带反线性映射 $J$，满足 $J^2=-I$。在两种情形下，$J$ 与共同门对易，原标量下的对易代数是复对易代数在 $A\mapsto JAJ^{-1}$ 下的固定实型。因此将原对易代数复化，得到 $\mathbb C\oplus M_2(\mathbb C)$。由 [§30.11.3 的复合分类](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3)，共同门的复表示只能是 $[3/2]\oplus 2[1/2]$。

在自旋 $s$ 的不可约表示上，二维标准表示的反线性映射 $j$ 取 $2s$ 次对称幂，得到平方为 $(-1)^{2s}I$ 的反线性映射。按 Schur 引理，$J$ 在对应扇区上还作用于重数空间。该重数空间上的反线性映射的平方为 $J^2$ 的符号乘 $(-1)^{2s}$。对实载体，自旋 $3/2$ 的重数为一，却要求一维复重数空间上的反线性映射平方为 $-I$。一维反线性映射 $z\mapsto a\bar z$ 的平方为 $|a|^2I$，所以实型被排除。对四元数载体，两种自旋的重数空间都是共轭的实型，实际对易代数为 $\mathbb R\oplus M_2(\mathbb R)$。它含有除 $0,I$ 及两个中心投影之外的幂等元，因而与 $\mathbb R\oplus\mathbb H$ 不同构。复标量由已给出的三胞表示实现。

即使先不设复合，实载体上等权整空间迹还有一个障碍。若对易代数恰为 $\mathbb R\oplus\mathbb H$，标量扇区来自整数自旋，实维数为奇数。四元数扇区来自半整数自旋，实维数是相应复不可约表示维数的两倍，必为四的倍数。归一化整空间迹按维数加权，这两个扇区不能各占一半。

三种选择复结构的论证使用不同输入。[@rem-appe-tomography-count] 用复合系统的局域层析计数。[@rem-ch39-axiom-omega-readings-classification] 在三维球面的读法中用二元性选出单胞时钟，[@rem-ch39-axiom-omega-one-clock-for-composites] 再用逐项列出的复合条件获得共同的时钟。这里使用有限维单块、母模型点的对易代数闭合和共同门的逐因子作用。

**每个类恰有一个正交类时，隐藏群是全体单位标量（手工推导）。** 设 $V \neq 0$ 是有限维实内积空间，$K$ 是 $\mathrm{O}(V)$ 的任意子群，$s_K(x, y) = \sup_{k \in K}\langle kx, y\rangle$，$s_K = 0$ 的两个 $K$-轨道称为正交。假设每个单位向量的轨道恰有一个正交轨道。

若单位向量 $f$ 被 $K$ 固定，取 $y$ 与它正交，则 $\langle f, y\rangle = 0$，$f$ 与 $-f$ 的两个不同的类都与 $y$ 的类正交，矛盾。所以 $K$ 没有非零固定向量。于是对 $K$ 的闭包作哈尔平均，$\int kx\,dk = 0$；若 $s_K(x, y) = 0$，连续函数 $\langle kx, y\rangle \le 0$ 的平均为零，故恒为零。记 $W_x = \operatorname{span} Kx$，与 $x$ 正交的单位向量恰是 $W_x^\perp$ 的单位球面，由假设它非空，且恰是一条 $K$-轨道。取其中的 $z$，则 $W_z = W_x^\perp$，再对 $z$ 用同一结论，$K$ 在 $W_x$ 的单位球面上也可迁。

固定一个 $x$，记 $V_1 = W_x$、$V_2 = W_x^\perp$。任取非零的 $v_1 \in V_1$、$v_2 \in V_2$，令 $W = W_{v_1 + v_2}$。$K$ 在 $W$ 的单位球面上可迁，到 $V_i$ 的正交投影与 $K$ 对易，所以它在 $W$ 上是非零常数乘等距映射，像是 $V_i$ 的非零不变子空间，即 $V_i$。两个投影合成一个与 $K$ 对易的相似映射 $V_1 \to V_2$，它把 $v_1$ 送到 $v_2$。用其中一个等距映射把 $V_2$ 等同于 $V_1$，则 $V = V_1 \oplus V_1$，$K$ 对角作用；记 $D$ 为 $V_1$ 上与 $K$ 对易的线性算子全体，则对任意非零的 $v, w \in V_1$ 有 $d \in D$ 使 $dv = w$。

$D$ 中的自伴算子 $S$ 使 $\langle Sv, v\rangle$ 在单位球面上为常数，所以是标量。因此对 $d \in D$，$d + d^*$ 与 $d^*d$ 都是实标量，非零的 $d$ 是等距映射的倍数，$D$ 是可除代数。反自伴的单位元素平方为 $-1$，彼此正交的反自伴元素反对易；若有两个彼此正交的反自伴单位元素 $i, j$，则 $1, i, j, ij$ 张成 $\mathbb{H}$，而与 $i, j, ij$ 都正交的单位元素 $l$ 既与 $ij$ 对易又与它反对易，不可能存在。所以 $D$ 是 $\mathbb{R}$、$\mathbb{C}$ 或 $\mathbb{H}$，这就是弗罗贝尼乌斯定理的论证。取单位向量 $e \in V_1$，$d \mapsto de$ 是 $D$ 到 $V_1$ 的等距同构。写 $ke = \rho(k)e$，则 $k(de) = d\rho(k)e$，即 $K$ 按右乘单位标量作用；由可迁性，全体单位标量都出现。

反过来，设 $K$ 是 $D^2$ 上全体单位标量的右乘，$h = \bar{x}_1 y_1 + \bar{x}_2 y_2$。则 $\langle xq, y\rangle = \operatorname{Re}(\bar{q}h)$，$s_K(x, y) = \lvert h\rvert$。方程 $h = 0$ 的解 $y$ 构成一条右 $D$-直线，其单位向量恰是一条轨道。映射 $H(x) = (2x_1\bar{x}_2, \lvert x_1\rvert^2 - \lvert x_2\rvert^2)$ 把单位球面映满 $D \oplus \mathbb{R}$ 的单位球面，纤维是 $K$-轨道，且 $\langle H(x), H(y)\rangle = 2\lvert h\rvert^2 - 1$，所以以 $\arccos s_K$ 为距离时类空间是半径 $\frac{1}{2}$ 的球面，正交的类是对径点。

$V = \mathbb{R}^4$ 时 $D = \mathbb{C}$，$K = \{\cos\chi + J\sin\chi\}$，$J^2 = -1$，$J^{\mathsf T} = -J$。以 $L_a$、$R_b$ 记左乘与右乘，反对称矩阵唯一地写成 $J = L_a + R_b$，$a, b$ 为纯虚四元数，$J^2 = -\lvert a\rvert^2 - \lvert b\rvert^2 + 2L_aR_b$。$L_aR_b$ 的迹为零，所以 $a = 0$ 或 $b = 0$，$K$ 是右迁移或左迁移中的一个圆周。左迁移中的圆周不被全体左迁移正规化，右迁移与左迁移对易，所以 [@rem-ch39-axiom-omega-readings-classification] 的条件 [L]（$K$ 在左迁移下正规）只留下右迁移中的圆周。

**有限门下的平衡对易代数。** 在 $A\otimes B=\mathbb C^2\otimes\mathbb C^4$ 上取逐因子幺正门对，两边按同一顺序复合。设联合射影像 $K\leq\mathrm{PU}(2)\times\mathrm{PU}(4)$ 有限，$p:K\to G$ 为二能级因子的投影。用 $K$ 在 $\mathrm{SU}(2)\times\mathrm{SU}(4)$ 中的有限原像 $\widehat K$ 计算张量表示。标量相位对共轭作用无影响。若全复对易代数为 $\mathbb C\oplus M_2(\mathbb C)$，且两个极小中心投影的支撑秩均为 4，就称它为平衡的。此时归一化迹为 $\tau(z,M)=z/2+\operatorname{Tr}(M)/4$。

若四维胞 $B$ 含有不变直线，就将其作用除以该直线的特征标，使 $B$ 的作用降到 $K$。对二重态 $L$，记 $T_L=\operatorname{End}_0(L)$，取无迹共轭作用。因 $\mathrm{PU}(2)\cong\mathrm{SO}(3)$，有限旋转群分类穷尽了 $G$ 的可能。旋转二面体群 $D_n$ 的阶为 $2n$，轴向符号在绕主轴的旋转子群上为 $+1$，在另一陪集上为 $-1$。平衡恰在下列情形成立。

| 二能级投影 $G$ | 按直线归一化后的四维胞 $B$ |
| --- | --- |
| 循环群（含平凡群） | 无 |
| $D_n$，$n\ge2$ | $U\oplus1\oplus\chi$，其中 $U$ 是不可约二重态，$\operatorname{Hom}_K(T_A,T_U)=0$。$n=2$ 时 $\chi$ 可由 $p$ 拉回 $D_2$ 的任一特征标，$n\ge3$ 时可拉回平凡特征标或轴向符号。 |
| $A_4,S_4,A_5$ | $U\oplus1\oplus1$，其中 $U$ 是不可约二重态，$\operatorname{Hom}_K(T_A,T_U)=0$。 |
| $S_4,A_5$ 的另一情形 | $T_A\oplus1$，其中 $T_A$ 通过 $p$ 拉回。 |

平衡要求在张量表示中恰有一个四维不可约分量出现一次、一个二维不可约分量出现两次。若 $B$ 不可约，任何二维不可约分量 $W$ 的重数 $\dim\operatorname{Hom}_{\widehat K}(A^*\otimes W,B)$ 至多为 1，因为两边都是四维。若 $G$ 循环，$A$ 分解为两条直线，故可约的 $B$ 给不出四维不可约分量。若 $G$ 非循环，$A$ 不可约，四条胞直线只给出二维分量。在 $2+1+1$ 情形，两条直线给出的二重态等价当且仅当 $\chi$ 出现在 $1\oplus T_A$ 中。两个无迹表示都自对偶且无平凡分量，故 $\dim\operatorname{End}_{\widehat K}(A\otimes U)=1+\dim\operatorname{Hom}_{K}(T_A,T_U)$。对 $n\ge3$ 的 $D_n$，$T_A$ 由轴向符号和不可约赤道平面组成。对 $D_2$，它分成三个非平凡特征标。柏拉图旋转群的 $T_A$ 不可约。 [有限二面体的不可约分类与两门见证](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-dihedral-irreducible-four.md) · [可约柏拉图群四维胞的证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-platonic-reducible-four.md)

在 $3+1$ 情形，三维分量须与 $T_A$ 等价才能再给出一份 $A$。这要求 $G$ 为柏拉图旋转群。此时 $A\otimes T_A=A\oplus\operatorname{Sym}^3 A$，对 $A_4,S_4,A_5$ 的二元提升，对称立方的特征标平方范数依次为 $2,1,1$。在 $2+2$ 情形，必有一个 $U$ 使 $A\otimes U$ 等于同一个二重态的两份，因而要求 $\dim\operatorname{Hom}_K(T_A,T_U)=3$。柏拉图旋转群的 $T_A$ 不可约，故这一维数至多为 1。对 $n\ge3$ 的 $D_n$，要达到 3，$T_U$ 只能由三份轴向符号组成，但其行列式将是轴向符号，而无迹共轭作用的行列式为 1。对 $D_2$，维数 3 强制 $T_U\simeq T_A$。可用保定向的正交变换匹配三个实特征方向，再提升至幺正共轭，使两个二重态的作用只差一个特征标。此时 $A\otimes U$ 是四条不同直线的直和。 [柏拉图群分支的特征标计算](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-platonic-reducible-four.md) · [八面体和二十面体的三加一见证](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-polyhedral-three-plus-one.md)

对任一非循环 $G$，让二元提升作用在 $A$ 上，并让独立的四元数群 $Q_8$ 作用在 $U$ 上。取 $B=U\oplus1\oplus1$，两个无迹表示来自不同群因子，故无公共分量并给出平衡。设 $j(z_1,z_2)=(-\bar z_2,\bar z_1)$，有 $j^2=-I$。将两条平凡直线合为 $\mathbb C^2$，则 $J=j\otimes(j\oplus j)$ 与这些提升对易，且 $J^2=I$。四维不可约分量上的 $J$ 给出实结构，重复二重态的重数空间上的 $j$ 给出四元数结构。因此整个张量空间的不动点载体 $(A\otimes B)^J$ 是八维实空间，其全实对易代数为 $\mathbb R\oplus\mathbb H$，实支撑秩仍为 $4,4$，迹权重均为 $1/2$。其复化给出上表的全复对易代数。局域层析的实张量计数另须指定实际的实局域因子。H7 仍须给定局域观测测试与交换扇区。前面的复振幅选择论证使用连通的共同左 $\mathrm{SU}(2)$ 迁移。 [@rem-appe-tomography-count]

[有限分类证明与精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ca06af89b36be4170432e17b7abc4b2e7988b802/experiments/ch39-omega-research/replay/ch39-finite-balanced-2x4.md)

**有限实正交门。** 在实载体 $\mathbb R^2\otimes\mathbb R^4$ 上，令 $S=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$、$Z=\operatorname{diag}(1,-1)$。四组门对 $(S,I_4)$、$(Z,I_2\oplus S)$、$(I_2,S\oplus I_2)$ 和 $(I_2,Z\oplus I_2)$ 以张量积作用，生成有限的带符号置换群。它们的全实对易代数为 $\mathbb R\oplus\mathbb H$，两个中心支撑投影 $P_{\mathbb R},P_{\mathbb H}$ 的秩均为 $4$。母模型配对采用整个载体上的归一化迹 $\tau=\operatorname{Tr}_{\mathbb R}/8$，每个支撑的权重等于其秩除以八。对单位四元数 $q$ 所给的点 $p(q)=(1,q)$，有 $p(q)^{\mathsf T}p(-q)=P_{\mathbb R}-P_{\mathbb H}$，所以在此迹下，对径点的配对为零当且仅当两个支撑秩相等。此处权重均为 $1/2$，配对 $\tau(p(x)^{\mathsf T}p(y))=(1+\operatorname{Re}(\bar x y))/2$ 的秩为五。

在由迹为一的实对称半正定矩阵组成的全态空间上，局域实对称可观测量的乘积张成整体 $36$ 个实对称方向中的 $3\cdot10=30$ 个，其中包括恒等算符。其关于迹配对的正交补为 $\operatorname{Skew}_2\otimes\operatorname{Skew}_4$，维数为六。固定迹后，$35$ 个仿射态参数中有 $29$ 个可由这些乘积读出。令 $D=S\otimes(S\oplus0_2)$，则两态 $(I_8\pm D)/8$ 对每个局域实对称乘积的读数相同，在 $D$ 上的期望值分别为 $\pm1/2$。在门作用下不变的实对称可观测量空间由两个支撑投影张成，二者各为一个局域实对称乘积。H7 另有独立的交换表示条件。

三个实二维因子的同型平衡对易代数受到行列式障碍。 [精确构造与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/57d2f5c0c700493e7d1b45c15d9097194b44671b/experiments/ch39-omega-research/replay/ch39-finite-balanced-real-orthogonal/README.md) · [三个实平面的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/57d2f5c0c700493e7d1b45c15d9097194b44671b/experiments/ch39-omega-research/replay/ch39-finite-balanced-real-orthogonal/THREE-PLANES.md)

**复胞上的实系数重排。** 取 [§30.11.3 的三个复二能级胞](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3)。在单胞上令 $j(z_1,z_2)=(-\overline{z_2},\overline{z_1})$，它与 $SU(2)$ 对易，且 $j^2=-I$。三个胞上的反线性映射 $J=j^{\otimes3}$ 仍有 $J^2=-I$。共同门的两个自旋扇区 $3/2$ 与 $1/2$ 都是四元数型，分别带重数 $1$ 与 $2$。把各扇区的自旋部分取作标准四元数结构后，$J$ 在重数空间上给出平方为 $+I$ 的共轭。因此与共同门及 $J$ 同时对易的复线性算符组成 $\mathbb R\oplus M_2(\mathbb R)$。

六个胞位置置换都与两者对易。限制到恰有一个因子在第二基矢上的三维子空间，置换分成常值直线和二维标准表示。实线性组合在标准平面上可由恒等、一个三循环、一个反射及后两者的乘积张成全部二阶实矩阵，平均全部置换又给出常值直线的投影，故这些组合已经张成五维的对易代数。原比较点在自旋 $3/2$ 扇区上取恒等，在自旋 $1/2$ 的重数空间上取 $SU(2)$。加入与 $J$ 对易的要求后，后者只剩实的特殊酉矩阵，即圆群 $SO(2)$。

**三个实二能级胞。** 这次用 $(\mathbb R^2)^{\otimes3}$，共同门取 $O(2)$ 的逐胞作用。限制到平面转动，三个因子的复权重相加，$\pm3$ 各出现一次，$\pm1$ 各出现三次。反射交换每对正负权重。记 $W_k$ 为由 $\pm k$ 得到的二维实表示，分解就是 $W_3\oplus(W_1\otimes\mathbb R^3)$。每个 $W_k$ 上，与转动对易的实算符形如 $aI+bJ_0$，其中 $J_0$ 是直角转动。再与反射对易便要求 $b=0$。因此整个对易代数是十维的 $\mathbb R\oplus M_3(\mathbb R)$。

让比较点在 $W_3$ 上作用为恒等，在 $W_1$ 的重数空间上作用为 $R\in SO(3)$。若 $R_1^{\mathsf T}R_2$ 的转角是 $\theta$，两个点的归一化迹配对为
$$
\frac{1+\operatorname{Tr}(R_1^{\mathsf T}R_2)}4
=\frac{1+\cos\theta}2
=\cos^2\frac{\theta}2.
$$
选取相对转动的单位四元数提升，令 $t$ 为它的实部，读数就是 $t^2$，对提升的两种符号相同。四个行列式为 $1$ 的对角符号矩阵的平均为零，它们张成对角矩阵。左乘行列式为 $1$ 的带符号置换矩阵，得到所有矩阵单位的张成。因此 $(1,R)$ 张成十维空间，读数的特征秩为 $10$。在单位四元数的对径商上，$t^2$ 正是射影读数。该核的秩也见 [§39.1 的回环注记](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#rem-ch39-axiom-omega-round-trip-closing-law)。
:::

[@rem-appe-three-cell-scalar-contrasts] 定下三胞模型的载体。[@rem-ch39-world-operator-model-inputs] 的最后一行另外选取读出基底、捏合规则与强度。下一条注记要求记录本身与共同门协变，看这三项选择还剩下什么。

::: {.remark #rem-appe-background-free-records title="三个二能级胞上无背景的记录（手工推导与数值核验）"}
**三条轴。** 沿用 [§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) 的三个复二能级胞与记号 $P,Q,\mathbf s,B_{ij},\chi$。算符 $S_{ij}=(I+B_{ij})/2$ 对换第 $i,j$ 个胞，$C=S_{12}S_{23}$ 轮换三个胞，$P=(S_{12}+S_{23}+S_{31})/3$。令 $X_{ij}=S_{ij}-P$，则

$$
X_{12}+X_{23}+X_{31}=0,\qquad X_{ij}^2=Q,\qquad X_{12}X_{23}+X_{23}X_{12}=-Q,
$$

并且 $\chi=2i(C-C^{-1})$，$\chi^2=12Q$，$\chi$ 与每个 $X_{ij}$ 反对易。因此 $X_{ij}=\mathbf n_{ij}\cdot\mathbf s$，其中 $\mathbf n_{12},\mathbf n_{23},\mathbf n_{31}$ 是关系胞上共面、两两成 $120^\circ$ 的单位向量，$\chi/(2\sqrt3)$ 是垂直于该平面的轴。$P,Q,X_{12},X_{23},\chi$ 张成五维对易代数。这些恒等式只用到 $S_{12}^2=S_{23}^2=I$、$S_{12}S_{23}S_{12}=S_{23}S_{12}S_{23}$ 与 $I+C+C^{-1}=S_{12}+S_{23}+S_{31}$。最后一式说三个胞上的全反对称子为零，即每个胞只有两个能级。前三条对任意能级数的胞都成立，$X_{12}+X_{23}+X_{31}=0$ 不需要任何条件。在前三条之下，$P^2=P$、$X_{12}^2=Q$ 与 $\chi^2=12Q$ 各自都与最后一式等价，所以每个胞有三个或更多能级时，这三个等式都不成立。下面比较胞 $(1,2)$ 的记录对 $P$、三条轴与 $\chi$ 的作用只用到 $S_{12}^2=I$。

**与共同门协变的记录。** 把记录取为一族两两正交、和为 $I$ 的投影 $\{\Pi_k\}$，未读态为 $\sum_k\Pi_k\rho\Pi_k$。设共同门取遍 $SU(2)$。这个捏合与每个共同门的共轭作用交换，当且仅当每个 $\Pi_k$ 都属于对易代数。捏合的不动点构成 $\{\Pi_k\}$ 的换位子代数，其中心的极小投影恰为各 $\Pi_k$。协变的门保持不动点代数，因而置换这些投影。$SU(2)$ 连通，置换只能是恒等。对易代数 $\mathbb C P\oplus M_2(\mathbb C)$ 中投影的秩只取 $0,2,4,6,8$，所以没有协变的正交基，计算基上的捏合不协变。最细的协变记录是 $\{P,\ (Q+\mathbf n\cdot\mathbf s)/2,\ (Q-\mathbf n\cdot\mathbf s)/2\}$，秩为 $4,2,2$，由关系胞上的一条轴 $\mathbf n$ 决定。比较一对胞的记录 $\{(I+S_{ij})/2,\ (I-S_{ij})/2\}$ 取 $\mathbf n=\mathbf n_{ij}$ 并合并前两项，秩为 $6,2$。

**记录对无背景读数的作用。** 对态 $\rho$ 记 $s=\operatorname{Tr}(P\rho)$，$d_{ij}=\operatorname{Tr}(X_{ij}\rho)$，$h=\operatorname{Tr}(\chi\rho)$。于是 $\operatorname{Tr}(S_{ij}\rho)=s+d_{ij}$，且 $d_{12}+d_{23}+d_{31}=0$。比较胞 $(1,2)$ 的记录把 $X_{23}$ 与 $X_{31}$ 都送到 $-X_{12}/2$，把 $\chi$ 送到零。它保持 $s$ 与 $d_{12}$，把 $d_{23},d_{31}$ 变为 $-d_{12}/2$，把 $h$ 变为零。依次比较 $(1,2)$、$(2,3)$、$(3,1)$ 之后，$d_{12}$ 是原值的 $-1/8$。

**守恒量与状态律。** 自旋 $1/2$ 扇区是自旋 $1/2$ 表示与关系胞的张量积。对前一因子取偏迹，$Q\rho Q$ 在关系胞上的约化算符可写成 $\bigl((1-s)I+\mathbf r\cdot\mathbf s\bigr)/2$，$|\mathbf r|\le1-s$。由 $d_{ij}=\mathbf r\cdot\mathbf n_{ij}$，以及 $h$ 等于 $\mathbf r$ 垂直于三轴平面的分量的 $2\sqrt3$ 倍，得

$$
8\,(d_{12}^2+d_{23}^2+d_{31}^2)+h^2=12\,|\mathbf r|^2\le12\,(1-s)^2 .
$$

等号成立当且仅当该约化算符的秩不超过一。无背景门 $e^{i\alpha}P+e^{i\beta}(x_0Q-i\,\mathbf x\cdot\mathbf s)$ 在关系胞上转动 $\mathbf r$，保持 $s$ 与上式左端。门 $e^{-i\theta S_{12}}$ 保持 $d_{12}$，把 $(d_{23}-d_{31},\,h/2)$ 转过 $2\theta$。比较胞 $(1,2)$ 的记录把 $\mathbf r$ 投到 $\mathbf n_{12}$ 上，左端变为 $12d_{12}^2$。

**第三个胞诱导的记录。** 设胞 $(1,2)$ 处于任意态，第三个胞处于 $I/2$。施加无背景门 $U=e^{i\alpha}P+e^{i\beta}(x_0Q-i\,\mathbf x\cdot\mathbf s)$，再对第三个胞取偏迹。所得信道与胞 $(1,2)$ 上的共同门协变，并保持 $I/4$。记 $x_\parallel=\mathbf x\cdot\mathbf n_{12}$，$\mathbf x_\perp=\mathbf x-x_\parallel\mathbf n_{12}$，

$$
z=e^{i(\beta-\alpha)}(x_0-i\,x_\parallel),\qquad |z|^2=1-|\mathbf x_\perp|^2 .
$$

读数 $\operatorname{Tr}(B_{12}\rho)$ 乘以 $\mu=(4|z|^2-1)/3$。对称无迹的关联读数，即 $\sigma_1^a\sigma_2^b+\sigma_1^b\sigma_2^a-\tfrac23\delta_{ab}B_{12}$ 的期望，都乘以 $\nu=(1+2\operatorname{Re}z)/3$。两个乘子都落在 $[-1/3,1]$ 内，$z=1$ 时信道是恒等。单态 $(I-B_{12})/4$ 与自身的保真度变为 $|z|^2$。$\lvert\Phi^+\rangle=(\lvert00\rangle+\lvert11\rangle)/\sqrt2$ 的投影是 $I/4+B_{12}/12$ 加一个对称无迹项，它与自身的保真度变为 $|2+z|^2/9$。门 $e^{-i\theta S_{23}}$ 给出 $\mu=\cos^2\theta$。比较胞 $(2,3)$ 的记录是恒等与 $S_{23}$ 的等权混合，在胞 $(1,2)$ 上给出 $\mu=1/2$。

推导如下。由 $B_{12}=2S_{12}-I$ 得 $\mu=(\operatorname{Tr}(S_{12}US_{12}U^*)-2)/6$，而 $S_{12}=P+X_{12}$ 给出 $\operatorname{Tr}(S_{12}US_{12}U^*)=4+4(1-2|\mathbf x_\perp|^2)$。对称无迹的 $T$ 乘以第三个胞的恒等算符后，在共同门下是自旋 $2$ 的张量算符。自旋 $1/2$ 扇区内没有它的矩阵元，故 $QTQ=0$，于是

$$
\operatorname{Tr}(T\,UTU^*)=\operatorname{Tr}(PTPT)+2\operatorname{Re}\bigl[e^{i\alpha}\operatorname{Tr}(QTPTQ\,U^*)\bigr].
$$

$QTPTQ$ 与共同门及 $S_{12}$ 交换，并消去胞 $(1,2)$ 的单态，所以它是 $X_{12}=+1$ 那条关系线上的投影的倍数。取 $U=S_{23}$ 时输出为零，由此 $\operatorname{Tr}(PTPT)=\operatorname{Tr}(QTPT)$，即得 $\nu$。

**无偏的记录。** 对无背景门取哈尔平均，或只对六个胞置换取平均，$\mu$ 与 $\nu$ 的平均都是 $1/3$。六个置换里，恒等与 $S_{12}$ 把这一对留在原处，其余四个把其中一个胞换成 $I/2$。于是单态成为 $(I-B_{12}/3)/4$，$\Phi^+$ 成为三分之一的 $\Phi^+$ 加三分之二的 $I/4$。前者的部分转置是 $(I-\lvert\Phi^+\rangle\langle\Phi^+\rvert)/3$，最小本征值为零，后者与前者只差一个胞上的幺正变换。按两个二能级系统的部分转置判据，这两个态都可分，并位于可分态与纠缠态的分界上（文献结果，未在本书形式化：R. F. Werner，Phys. Rev. A 40，4277（1989），[10.1103/PhysRevA.40.4277](https://doi.org/10.1103/PhysRevA.40.4277)；A. Peres，Phys. Rev. Lett. 77，1413（1996），[10.1103/PhysRevLett.77.1413](https://doi.org/10.1103/PhysRevLett.77.1413)；M. Horodecki、P. Horodecki 与 R. Horodecki，Phys. Lett. A 223，1（1996），[10.1016/S0375-9601(96)00706-2](https://doi.org/10.1016/S0375-9601(96)00706-2)）。$N$ 个胞时，置换平均把这一对的关联乘以 $2/(N(N-1))$，只有 $N=3$ 时等于 $1/3$。

**有限的赫维茨门。** 把共同门限制到 24 个赫维茨单位。三个胞上的表示成为 $2V\oplus V'\oplus V''$：$V$ 是二维忠实表示，占满自旋 $1/2$ 扇区，自旋 $3/2$ 扇区裂成两个二维表示 $V'$ 与 $V''$。对易代数为六维。此时存在被全部 24 个门置换的正交基。任取这样一组基。每条线的稳定子含 $-1$，稳定子在这条线上的特征标在 $-1$ 处取值 $-1$。含 $-1$ 的子群是 $Z_2,Z_4,Z_6,Q_8$ 与全群，后两者的一维表示在 $-1$ 上取 $+1$。轨道长度因此只能是 $12,6,4$，八条线分成两条长为四的轨道，稳定子是绕四条体对角线的六阶循环群。从 $Z_6$ 诱导的表示中，特征标 $e^{i\pi/3}$ 与 $e^{-i\pi/3}$ 分别给出 $V\oplus V'$ 与 $V\oplus V''$（记号可以对调），特征标 $-1$ 给出 $V'\oplus V''$。两条轨道的特征标因而是 $e^{i\pi/3}$ 与 $e^{-i\pi/3}$，分别张成 $(V\otimes\ell)\oplus V'$ 与 $(V\otimes\ell^\perp)\oplus V''$，其中 $\ell$ 是关系胞上的一条线。给定 $\ell$ 后每条轨道还剩一个相位。这些基构成四个实参数的族，每条线在两个自旋扇区上各占一半权重。

族中没有一组基被非平凡的胞置换保持。对换只固定它在关系胞上的两条本征线，并把其中一条轨道的两个分量的相对相位移动 $\pi$。轮换只固定两条手性本征线，并把相对相位移动 $\pm2\pi/3$。族中也没有一条线的投影矩阵元全在 $\mathbb Q(i)$ 内：映射 $\sqrt3\mapsto-\sqrt3$ 保持 24 个门的矩阵而交换 $V'$ 与 $V''$ 的投影，每条线在 $V'$ 与 $V''$ 上的权重却是 $1/2$ 与 $0$。计算基只被 $Q_8$ 的八个门置换。

**与固定基捏合的对照。** [§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2) 的种子是 $\lvert000\rangle+\lvert110\rangle$，即胞 $(1,2)$ 上的 $\Phi^+$ 乘第三个胞的 $\lvert0\rangle$。计算基上强度为 $\eta$ 的捏合给出 $\langle Z_1Z_2\rangle=1$、$\langle X_1X_2\rangle=1-\eta$ 与读数 $(a+b)(2-\eta)/c$。现在改为对同一种子施加无背景门。绕三条坐标轴转半周的三个共同门与恒等构成一个四元群。它们保持 $\Phi^+$ 的投影与每个 $\sigma_1^a\sigma_2^a$，并把第三个胞的任意态平均成 $I/2$。无背景门与它们交换，所以三个对角关联不依赖第三个胞的态，取值与上面第三个胞处于 $I/2$ 时相同：

$$
\langle Z_1Z_2\rangle=\langle X_1X_2\rangle=\frac{\mu+2\nu}{3}=\frac{|1+2z|^2}{9},\qquad \langle Y_1Y_2\rangle=\frac{\mu-4\nu}{3}.
$$

第三个胞沿 $Z$ 轴时，绕 $Z$ 轴的半周转动还使 $\langle Z_1X_2\rangle$ 与 $\langle X_1Z_2\rangle$ 为零，同一组测量的读数是

$$
\langle\mathcal C\rangle=\frac{2(a+b)}{c}\cdot\frac{|1+2z|^2}{9}.
$$

两个平面内关联相等这一条，对无背景门的混合、对与共同门协变的记录同样成立。因此从这个种子出发，这些操作得不到 $\eta>0$ 的固定基捏合态。固定基捏合留下一个不受损的关联，所以 $\eta<1$ 时调整第二个胞的测量方向总能超过 $2$。无背景的操作在 $Z$–$X$ 平面内没有可选的方向：两端都在该平面内测量时，最大读数是 $2\sqrt2\,|1+2z|^2/9$，它超过 $2$ 当且仅当 $|1+2z|^2/9>1/\sqrt2$。例如 $z=(3-i)/5$ 时 $(3,4,5)$ 测量读 $14/9$，$z=(6-i)/7$ 时读 $146/63$。

**赫维茨门给出的强度。** 门取遍 $g(S^3)$ 时 $z$ 连续变化。现在把无背景门限制到 24 个赫维茨门 $g(x)$。[§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) 没有规定 $s_1,s_2,s_3$ 相对三条成对轴的摆法。若要求这 24 个门作为集合在胞的重新编号下不变，摆法便定了下来。保持赫维茨单位集合的转动恰是八面体群，其中的三阶轴是立方体的体对角线，与之垂直的二阶轴是面对角线，所以

$$
\sqrt2\,X_{12}=\pm(s_1-s_2),\qquad \sqrt2\,X_{23}=\pm(s_2-s_3),\qquad \sqrt2\,X_{31}=\pm(s_3-s_1),\qquad s_1+s_2+s_3=-\chi/2 ,
$$

三处取同一个符号，此外至多差门集自身的一个对称。这时轮换 $C$ 本身是赫维茨门 $g\bigl((-1-i-j-k)/2\bigr)$，$z=x_0\mp i(x_1-x_2)/\sqrt2$，种子的两个平面内关联是

$$
\langle Z_1Z_2\rangle=\langle X_1X_2\rangle=\frac{(1+2x_0)^2+2(x_1-x_2)^2}{9}\in\Bigl\{1,\ \tfrac23,\ \tfrac49,\ \tfrac13,\ \tfrac29,\ \tfrac19,\ 0\Bigr\},
$$

取到这七个值的门依次有 $1,4,4,4,4,3,4$ 个，取到 $1$ 的只有恒等。$g$ 保持乘法，任意多步赫维茨门仍是其中一个门。于是在 §39.12.2 的测量平面内，除恒等以外的每个赫维茨门都使最大读数不超过 $2\sqrt2\cdot\tfrac23<2$，$(3,4,5)$ 测量的读数只取 $\tfrac{14}5,\tfrac{28}{15},\tfrac{56}{45},\tfrac{14}{15},\tfrac{28}{45},\tfrac{14}{45},0$。

第三个胞处于 $I/2$ 时，胞 $(1,2)$ 的关联矩阵是对角的，两端的局部期望为零。按关联矩阵的判据，除恒等以外的每个赫维茨门在一切测量方向下的最大读数都不超过 $2\sqrt{80}/9<2$（文献结果，未在本书形式化：R. Horodecki、P. Horodecki 与 M. Horodecki，Phys. Lett. A 200，340（1995），[10.1016/0375-9601(95)00214-N](https://doi.org/10.1016/0375-9601(95)00214-N)）。第三个胞沿 $Z$ 轴时，平面外的关联可以更大：门 $g\bigl((1+i-j+k)/2\bigr)$ 给出 $\langle X_1X_2\rangle=\tfrac23$、$\langle Y_1Y_2\rangle=-\tfrac23$、$\langle X_1Y_2\rangle=\langle Y_1X_2\rangle=-\tfrac{\sqrt2}3$（取上式的 $+$ 号），$X$–$Y$ 平面内的最大读数不小于 $2\sqrt{4/3}$。门取遍有理单位四元数时，两个平面内关联仍是有理数，取值稠密，没有这张有限的表。

**记录的存放处。** 一份记录要能比对，须有第二个读数与它同时取值，并在一次门之后与它一致。三个胞里，与 $S_{12}$ 对易的协变算符只有 $I$、$P$、$S_{12}$ 的线性组合，$S_{23}$ 与 $S_{31}$ 都不与 $S_{12}$ 对易。能与比较胞 $(1,2)$ 的记录同时读出的协变读数，因而只是这份记录与总自旋扇区的函数，而 $s$ 在一切无背景门下不变。三个胞里没有第二处可以存放这份记录。

再加一个胞。$S_{12}$ 与 $S_{34}$ 对易，四个联合投影的秩是 $9,3,3,1$。记 $E_1$ 为胞 $(1,2)$ 取三重态、胞 $(3,4)$ 取单态的投影，$E_2$ 为两对都取三重态且总自旋为 $1$ 的投影，两者的秩都是 $3$。算符 $T=E_2S_{23}E_1$ 满足 $T^*T=E_1/2$ 与 $TT^*=E_2/2$，于是

$$
W_\theta=I+(\cos\theta-1)(E_1+E_2)+\sqrt2\,\sin\theta\,(T-T^*)
$$

是四个胞上的无背景门。设胞 $(3,4)$ 起初处于单态。$W_\theta$ 保持 $S_{12}$ 的统计。$S_{12}=+1$ 时它以概率 $\sin^2\theta$ 把 $S_{34}$ 变为 $+1$，$S_{12}=-1$ 时 $S_{34}$ 保持 $-1$。所以只要胞 $(1,2)$ 有取三重态的可能，两对的读数必然一致当且仅当 $\sin^2\theta=1$。存放记录的那一对只能从单态出发：若从三重态出发，就要把总自旋为 $1$ 的秩 $3$ 子空间送进总自旋为 $0$ 的秩 $1$ 子空间，无背景门做不到。单态是一对胞上唯一在共同门下不变的纯态。

只看胞 $(1,2)$ 时，这个门诱导的信道保持 $\operatorname{Tr}(B_{12}\rho)$，把 $\boldsymbol\sigma_1+\boldsymbol\sigma_2$ 的期望乘以 $1-\tfrac12\sin^2\theta$，把 $\boldsymbol\sigma_1-\boldsymbol\sigma_2$ 与 $\boldsymbol\sigma_1\times\boldsymbol\sigma_2$ 的期望乘以 $\cos\theta$，把对称无迹的关联读数乘以 $1-\tfrac32\sin^2\theta$。对种子 $\Phi^+$ 有 $\langle Z_1Z_2\rangle=\langle X_1X_2\rangle=\cos^2\theta$，同一组测量的读数是 $2(a+b)\cos^2\theta/c$。$\sin^2\theta\le1/2$ 时，这个数与固定基捏合取 $\eta=2\sin^2\theta$ 时相同，态并不相同：这里两个平面内关联仍然相等。把记录完整抄到另一对胞上的无背景门不止一个，它们在胞 $(1,2)$ 上诱导同一个信道，此时两个平面内关联都是零。$(3,4,5)$ 测量下读数超过 $2$ 当且仅当 $\sin^2\theta<2/7$。

**抄写门由手性生成。** 记 $C_{234}=S_{23}S_{34}$ 为胞 $2,3,4$ 的轮换，$K_{234}=C_{234}-C_{234}^{-1}$，$K_{134}=S_{12}K_{234}S_{12}$。两者各是一个三胞组上的手性，母模型在该三胞组上沿手性轴的门是 $e^{aK}$。直接计算给出

$$
(E_1+E_2)K_{234}(E_1+E_2)=\tfrac12\,(K_{234}+K_{134}),\qquad (K_{234}+K_{134})^2=-8\,(E_1+E_2),
$$

所以

$$
W_\theta=\exp\Bigl(-\frac{\theta}{2\sqrt2}\,(K_{234}+K_{134})\Bigr).
$$

抄写门的生成元是两份手性之和，两个三胞组都由存放的那一对胞加上被记录那一对中的一个胞组成。四个胞上，$24$ 个重新编号算符的实系数组合中，反对称的构成 $4$ 维空间，由 $K_{234}$、$K_{134}$ 及其逐次对易子张成，其中与 $S_{12}$ 对易的只有 $K_{234}+K_{134}$ 的倍数。因此，系数取实数、保持 $S_{12}$ 并且连续地连到恒等的无背景门恰是 $W_\theta$ 这一族。系数取实数等价于门在胞基下的矩阵元都是实数，母模型的 $g(x)$ 中满足它的恰是沿手性轴的 $e^{aK}$。三个胞上相应的实空间是零维，这与上面“没有第二处”一致。

不限实系数时，与 $S_{12}$ 对易的无背景门有 $8$ 个实参数：总自旋为 $2$ 的块、$S_{12}=-1$ 且 $S_{34}=+1$ 的块、两对都取单态的块、两对都取三重态且总自旋为 $0$ 的块各乘一个相位，$E_1$ 与 $E_2$ 两块之间是一个 $2\times2$ 酉矩阵。胞 $(3,4)$ 起初处于单态时，初态只落在两对都取单态的块与 $E_1$ 上；门后对胞 $(3,4)$ 取迹，进入 $E_2$ 的部分与留在 $E_1$ 的部分之间没有交叉项，因为胞 $(3,4)$ 在前者是三重态，在后者是单态。所以写入的统计仍只由一个数 $\sin^2\theta$ 决定，门在胞 $(1,2)$ 上诱导的信道是 $W_\theta$ 的信道再接一次这一对自身的部分交换 $e^{i\varphi S_{12}/2}$，其中 $\cos\theta\,e^{i\varphi}$ 是门在 $E_1$ 上的系数乘以两对都取单态那一块的相位的共轭。其余参数不进入这两样读数。部分交换是比较胞 $(1,2)$ 自己的门，与这份记录对易。

两份手性各自都写不下记录。门与读数都只作用于胞 $2,3,4$ 且都无背景、胞 $(3,4)$ 起初处于单态时，读数的统计与胞 $(1,2)$ 的态无关：读数算符与共同门对易，于是胞 $2$ 的约化态可以对共同门取平均，成为 $I/2$。两份手性的门相乘则可以写入：

$$
W_\theta=e^{aK_{234}}\,e^{bK_{134}}\,e^{bK_{234}}\,e^{aK_{134}},\qquad 6t_at_b-2t_a^2t_b^2+3t_a^2-3t_b^2=0,
$$

其中 $t_a=\tan(\sqrt3\,a/2)$，$t_b=\tan(\sqrt3\,b/2)$。取 $t_a=\sqrt3$、$t_b=-1/\sqrt3$ 时，四个因子依次是 $C_{234}$、$2P_{134}-C_{134}$、$2P_{234}-C_{234}$、$C_{134}$（$P_{234}$ 是胞 $2,3,4$ 上自旋 $3/2$ 扇区的投影，$P_{134}$、$C_{134}$ 由 $P_{234}$、$C_{234}$ 经 $S_{12}$ 共轭得到），都是赫维茨门，乘积是 $\cos\theta=-7/9$ 的 $W_\theta$，写入概率为 $32/81$。

母模型的一个门已能抄写一部分。把 $g(x)$ 作用于胞 $(1,2,3)$，胞 $3$ 与胞 $4$ 起初处于单态，$z=x_0-i\,x_\parallel$。胞 $(1,2)$ 从三重态出发时，门后 $(S_{12},S_{34})$ 取 $(+,+)$、$(+,-)$、$(-,+)$ 的概率依次是 $\tfrac29\lvert1-z\rvert^2$、$\tfrac19\lvert2+z\rvert^2$、$\tfrac13(1-\lvert z\rvert^2)$；从单态出发时取 $(-,-)$ 与 $(+,+)$ 的概率是 $\lvert z\rvert^2$ 与 $1-\lvert z\rvert^2$。写入概率 $\tfrac29\lvert1-z\rvert^2$ 至多为 $8/9$，只在 $z=-1$ 取到。这个门是 $g(-1)=2P_{123}-I$，它是赫维茨门，与 $S_{12}$ 对易，胞 $(1,2)$ 处于单态时不写入。种子的平面内关联 $\lvert1+2z\rvert^2/9$ 与写入概率之和是 $(1+2\lvert z\rvert^2)/3$，不超过 $1$，等号当且仅当门与 $S_{12}$ 对易。

矩阵元都是有理数的门抄不出完整的记录。$E_1$ 与 $E_2$ 的像各是一份自旋 $1$，$T$ 张满两者之间与共同门交换的映射，所以任何无背景门 $U$ 都满足 $E_2UE_1=cT$，其中 $c=\tfrac23\operatorname{Tr}(T^*U)$，写入概率是 $\lvert c\rvert^2/2$。$U$ 的矩阵元都是有理数时 $c$ 是有理数，而 $c^2=2$ 没有有理解。矩阵元取高斯有理数时 $c=1+i$ 可行：$I-E_1-E_2+(1+i)T+(1-i)T^*$ 是完整抄写的无背景门，它不是实的。矩阵元有理的 $W_\theta$ 恰是 $\cos\theta$ 与 $\sqrt2\sin\theta$ 都有理的那些，例如 $\cos\theta=\tfrac13,\tfrac1{17},\tfrac1{99}$ 时写入概率为 $\tfrac89,\tfrac{288}{289},\tfrac{9800}{9801}$，可以任意接近 $1$ 而取不到 $1$。上面四个赫维茨门的乘积，各次幂互不相同，因为 $2\cos n\theta$ 的既约分母是 $9^n$；其写入概率 $\sin^2n\theta$ 在 $[0,1]$ 中稠密。三个胞上赫维茨门只给出七个强度，四个胞上不同三胞组的赫维茨门相乘，不再给出有限的表。

**有理射线上的门抄不满。** 两对的读数必然一致要求 $\sin^2\theta=1$，此时实系数的门 $W_{\pi/2}=I-(E_1+E_2)-\tfrac{\sqrt2}{4}(K_{234}+K_{134})$ 的矩阵元含 $\sqrt2$。连续的手性门四个就能取到这个值：上面那条曲线的同一支上，$t_a=7\sqrt3$、$t_b=\tfrac{7\sqrt3}{9}$ 处 $\cos\theta=\tfrac{113}{3249}$，$t_a=41\sqrt3$、$t_b=\tfrac{41\sqrt3}{57}$ 处 $\cos\theta=-\tfrac{974287}{4297329}$，其间必有 $\cos\theta=0$ 的点。把门限制为四个三胞组上赫维茨门的有限乘积时，这个值取不到。取恰有一个胞朝下的四个态 $e_1,\dots,e_4$ 为基，重新编号在其上是置换矩阵；$E_1$ 在其上投影到 $u_1=e_3-e_4$，$E_2$ 投影到 $u_2=e_1+e_2-e_3-e_4$，$Tu_1=u_2/2$。按上文的摆法并取正号，胞 $a,b,c$ 上的赫维茨门是

$$
g(x)=P+x_0Q-\frac{x_1+x_2+x_3}{3}\,(C-C^{-1})-\frac{\sqrt{-2}}{3}\,\bigl[(x_1-x_2)S_{ab}+(x_2-x_3)S_{bc}+(x_3-x_1)S_{ca}\bigr],
$$

其中 $C=S_{ab}S_{bc}$，取负号时 $\sqrt{-2}$ 换成 $-\sqrt{-2}$。它在这组基上的矩阵元都形如 $(m+n\sqrt{-2})/3$，$m$、$n$ 是整数。模 $\sqrt{-2}$ 约化后它是恒等、$C$ 或 $C^{-1}$，所以任何乘积都约化为四个胞的一个偶置换。

设 $U$ 是 $L$ 个赫维茨门的乘积，$Uu_1=a\,u_1+b\,u_2+d\,(e_1-e_2)$。写入概率是 $w=2\lvert b\rvert^2$，并且 $\lvert a\rvert^2+2\lvert b\rvert^2+\lvert d\rvert^2=1$。$Uu_1$ 的四个坐标 $b+d$、$b-d$、$a-b$、$-a-b$ 都形如 $(m+n\sqrt{-2})/3^L$。若 $w=1$，则 $a=d=0$ 且 $\lvert b\rvert^2=\tfrac12$，坐标 $\pm b$ 的分母必含 $2$，矛盾。所以 $w\ne1$，并且 $4(1-w)=\lvert2a\rvert^2+\lvert2d\rvert^2$ 是 $9^{-L}$ 的正整数倍，$1-w\ge\tfrac14\,9^{-L}$。$U$ 与 $S_{12}$ 对易时 $d=0$，$U$ 约化为恒等或 $(12)(34)$，于是 $a\equiv1$、$b\equiv0$，$1-w=\lvert a\rvert^2\ge9^{-L}$，$w$ 的既约分子被 $8$ 整除。$L=1$ 时等号成立，即上面的 $g(-1)$。至多四个门且与 $S_{12}$ 对易的乘积共 $170$ 个，写入概率只取 $0$、$\tfrac{32}{243}$、$\tfrac{64}{243}$、$\tfrac{200}{729}$、$\tfrac{32}{81}$、$\tfrac{1048}{2187}$、$\tfrac{1496}{2187}$、$\tfrac89$、$\tfrac{6272}{6561}$。五个门的乘积 $g_{123}(-1)\,g_{134}(-k)\,g_{124}(-1)\,g_{134}(k)\,g_{123}(-1)$ 给出 $\tfrac{6536}{6561}$，下标是门所作用的三个胞。按上一段的稠密性，写入概率的上确界是 $1$。矩阵元在 $\mathbb{Q}(\sqrt{-2})$ 中的完整抄写门是有的，例如 $I-E_1-E_2+\sqrt{-2}\,(T+T^*)$，它在这组基上的矩阵元分母是 $4$。挡住赫维茨门的是它们在 $2$ 处的整性，不是所在的数域。

这个结论不限于赫维茨门。设 $x=q/\lvert q\rvert$，$q$ 是分量互素的整四元数，$N=\lvert q\rvert^2$。四个整数的平方和被 $8$ 整除时四个数都是偶数，所以 $N$ 是奇数、奇数的两倍或奇数的四倍；第二种情形恰有两个分量是奇数，第三种情形四个分量都是奇数。逐一代入上式，$3g(x)$ 的系数 $1+2x_0$、$1-x_0\mp(x_1+x_2+x_3)$ 与 $\sqrt{-2}\,(x_i-x_j)$ 都是在 $2$ 处整的代数数，即某个首一多项式的根，该多项式的系数是分母为奇数的有理数。于是母模型在有理射线上的门，连同它们在四个三胞组上的任何有限乘积，在这组基上的矩阵元都在 $2$ 处是整的。$b$ 在 $2$ 处是整的，其复共轭也是，$\lvert b\rvert^2$ 便不能等于 $\tfrac12$，所以 $w\ne1$。有理射线上的门在全体门中稠密，写入概率的上确界是 $1$，完整的记录却不在其中。每个三胞组取二元八面体群的 $48$ 个门（$N=1,2,4$）时，至多三个门且与 $S_{12}$ 对易的乘积共 $438$ 个，写入概率最大是 $\tfrac{80}{81}$。下界 $9^{-L}$ 只对赫维茨门成立。这里沿用上文的摆法。

**多用几对胞也抄不满。** 把记录改存到 $m$ 对胞里：胞 $1,2$ 之外另取 $2m$ 个胞，两两处于单态，记这个空白态为 $R_0$，$\lvert R_0\rvert^2=2^m$。写入的门都与 $S_{12}$ 对易。这样的门只有两种：胞 $(1,2,a)$ 上 $\lvert z\rvert=1$ 的门，记作 $D_a(z)$，$z=x_0-i\,x_\parallel$；以及只作用在这 $2m$ 个胞内部的门。设 $U$ 是它们的有限乘积，$\sigma_{12}$ 是胞 $(1,2)$ 的单态，$U(\sigma_{12}\otimes R_0)=\sigma_{12}\otimes r$。令

$$
A=\frac{\langle{\uparrow\uparrow}\otimes r\mid U\mid{\uparrow\uparrow}\otimes R_0\rangle}{\lvert R_0\rvert^2}.
$$

胞 $(1,2)$ 从三重态出发时，这 $2m$ 个胞的约化态在 $r$ 方向上的权重是 $\lvert A\rvert^2$。对这 $2m$ 个胞的读数能必然区分 $S_{12}=\pm1$，当且仅当 $A=0$。$m=1$ 时 $\lvert A\rvert^2=1-w$。门取有理射线上的门时，对任意 $m$ 与任意这样的乘积，$A-1$ 落在 $2$ 上方的每个素理想里，所以 $A\ne0$。证明分三步。

第一步。记 $\mathcal O$ 为这些胞上泡利串的线性组合的全体，系数是在 $2$ 处整的代数数。有理射线上的每个门 $g$ 都满足 $g\,\mathcal O\,g^{-1}=\mathcal O$。胞 $a,b,c$ 上的门按泡利串展开是

$$
g(x)=\frac{1+x_0}{2}+\frac{1-x_0}{6}\,\Sigma+\frac{i\,(x_1+x_2+x_3)}{6}\,\vec\sigma_a\cdot(\vec\sigma_b\times\vec\sigma_c)-\frac{i}{3\sqrt2}\,\bigl[(x_1-x_2)\,\vec\sigma_a\cdot\vec\sigma_b+(x_2-x_3)\,\vec\sigma_b\cdot\vec\sigma_c+(x_3-x_1)\,\vec\sigma_c\cdot\vec\sigma_a\bigr],
$$

其中 $\Sigma=\vec\sigma_a\cdot\vec\sigma_b+\vec\sigma_b\cdot\vec\sigma_c+\vec\sigma_c\cdot\vec\sigma_a$。设 $q_0$ 是奇数，$q_1,q_2,q_3$ 是偶数。$(\sqrt N-q_0)(\sqrt N+q_0)=q_1^2+q_2^2+q_3^2$ 被 $4$ 整除，两个因子相差 $2q_0$，所以 $(\sqrt N\pm q_0)/2$ 在 $2$ 处整；其余系数乘以 $\sqrt N$ 后也在 $2$ 处整。于是 $\sqrt N\,g$ 与 $\sqrt N\,g^{*}$ 都在 $\mathcal O$ 中，两者之积是奇数 $N$，$g$ 的共轭保持 $\mathcal O$。有理射线上的门在乘法下成群。按 $q$ 各分量的奇偶，每个这样的门都是三类门的乘积：刚才这一类，二元八面体群的 $48$ 个门，射线 $(0;1,1,1)$ 上的门。后两类共 $49$ 个门逐个精确核对。

第二步。$D_a(z)$ 在 $S_{12}=-1$ 上是相位 $\bar z$，在 $S_{12}=+1$ 上是

$$
\frac{z+2}{3}\,\bigl(1+\kappa\,\vec J\cdot\vec\sigma_a\bigr),\qquad \vec J=\tfrac12(\vec\sigma_1+\vec\sigma_2),\qquad \kappa=\frac{1-z}{z+2}.
$$

在有理射线上 $z=(q_0-\sqrt{-2}\,q_1)/\sqrt N$，$q_0$ 与 $q_1$ 互素，$N=q_0^2+2q_1^2$。$z-1$ 落在 $2$ 上方的每个素理想里，所以 $\kappa$ 也是，而 $\tfrac{z+2}{3}$ 是 $2$ 处的单位。

第三步。$R_0$ 上泡利串的期望除以 $\lvert R_0\rvert^2$ 只取 $0$、$1$、$-1$：一个单态上 $\sigma^i\otimes\sigma^j$ 的期望是 $-\delta_{ij}$，$\sigma^i\otimes1$ 的期望是 $0$。

把 $U$ 中只作用于这 $2m$ 个胞的门依次移到最左边，记它们的乘积为 $H$。在 $S_{12}=-1$ 上 $U$ 是 $\prod_j\bar z_j$ 乘以 $H$。在 $S_{12}=+1$ 上，由第一步，$U=H\prod_j\tfrac{z_j+2}{3}\bigl(1+\kappa_j\sum_iJ_i\,Y_{j,i}\bigr)$，$Y_{j,i}\in\mathcal O$。$U$ 与共同转动对易，$r$ 与 $R_0$ 的总自旋为零，所以 $A$ 等于对这一对的自旋 $1$ 取迹的三分之一后在 $r$ 与 $R_0$ 之间的矩阵元，再除以 $\lvert R_0\rvert^2$。$J_i$ 在笛卡尔基下的矩阵元是 $0$、$i$、$-i$，它们的乘积的迹是高斯整数。再用第三步，

$$
A=\prod_j z_j\,\frac{z_j+2}{3}\cdot(1+\epsilon),
$$

$\epsilon$ 落在 $2$ 上方的每个素理想里。各因子都是 $2$ 处的单位。每对各用一个门 $D_{a_k}(z_k)$、$a_k$ 取自第 $k$ 对时 $\epsilon=0$：记 $z_k=e^{i\varphi_k}$，则 $\lvert A\rvert^2=\prod_k\tfrac{5+4\cos\varphi_k}{9}$，它不小于 $9^{-m}$，等号当且仅当每个门都是 $g(-1)$。此时 $r$ 与 $R_0$ 只差一个相位，所以胞 $(1,2)$ 处于三重态时，这 $m$ 对全都没抄上的概率恰是 $9^{-m}$。只取赫维茨门、共 $L$ 个门时，$A$ 乘以 $9^L$ 后是 $\mathbb{Z}[\sqrt{-2}]$ 中的非零元，$\lvert A\rvert^2\ge81^{-L}$。$m=1,2,3,4$ 时各取 $600$、$600$、$400$、$150$ 个随机乘积精确计算，$A-1$ 在 $\sqrt{-2}$ 处的赋值都是正的。这里沿用上文的摆法，空白态只考虑了单态的乘积；单个门不与 $S_{12}$ 对易而乘积对易的情形没有包括在内。

**两个门可以任意逼近，下界由射线的高度定。** 上一段给出 $A\ne0$，没有给出它能小到多少。设写入的门都是 $D_a(z)$。按上文的摆法，它是胞 $(1,2,a)$ 上的门 $g(x)$，$x=q/\sqrt N$，$q=(q_0;q_1,-q_1,0)$；下面称 $N$ 为这条射线的高度。再设 $N$ 是完全平方 $n^2$，即 $x=q/n$ 本身是有理的；这时 $n$ 是奇数。记 $\lambda=q_0-\sqrt{-2}\,q_1$，则 $z=\lambda/n$。由上文 $g(x)$ 的式子，

$$
3n\,D_a(z)=(n+2q_0)+(n-q_0)\,(C+C^{-1})-\sqrt{-2}\,q_1\,(2S_{12}-S_{2a}-S_{a1}),\qquad C=S_{12}S_{2a},
$$

右端各项都是胞的重新编号，系数在 $\mathbb{Z}[\sqrt{-2}]$ 中。设 $U$ 是 $L$ 个这样的门的乘积，第 $j$ 个门的数据记作 $\lambda_j$、$n_j$、$N_j$。$r$ 等于 $R_0$ 乘以 $\prod_j\bar z_j$，而 $n_j^2/\lambda_j=\bar\lambda_j$，所以 $2^m\,3^L\prod_j\bar\lambda_j\cdot A$ 在 $\mathbb{Z}[\sqrt{-2}]$ 中。上一段给出 $A$ 在 $2$ 处是整的且不为零，$\bar\lambda_j$ 的范数 $N_j$ 是奇数，于是 $3^L\prod_j\bar\lambda_j\cdot A$ 是 $\mathbb{Z}[\sqrt{-2}]$ 中的非零元，范数至少是 $1$：

$$
\lvert A\rvert^2\ge\frac{1}{9^L\prod_jN_j}.
$$

两个门作用在同一对上时可以算到底。取 $m=1$，$U=D_3(z)\,D_4(z')$，

$$
A=\frac{zz'\,(2+4z+4z'-zz')}{9},\qquad 81\,nn'\,\lvert A\rvert^2=37\,nn'+8\,q_0n'+8\,q_0'n+28\,q_0q_0'+72\,q_1q_1'.
$$

第二式的右端是整数。$n$ 与 $n'$ 是奇数，所以 $37\,nn'$ 是奇数，其余各项都是偶数，右端是奇数；它等于 $81\,nn'\,\lvert A\rvert^2$，不为负，所以是正奇数，$\lvert A\rvert^2\ge\tfrac{1}{81\,nn'}$。$z$ 与 $z'$ 取遍单位圆时，$A=0$ 当且仅当 $z'=\bar z$ 且 $\operatorname{Re}z=-\tfrac18$：$2+4z+4z'-zz'=0$ 给出 $z'=-(2+4z)/(4-z)$，$\lvert z'\rvert=1$ 要求 $\lvert2+4z\rvert=\lvert4-z\rvert$。这一点的虚部是 $\pm\tfrac{3\sqrt7}{8}$，不在有理射线上。取 $z'=\bar z$，第二式的右端成为 $(n+8q_0)^2$，$A=\tfrac{n+8q_0}{9n}$。$n+8q_0=1$ 与 $q_0^2+2q_1^2=n^2$ 合起来等价于佩尔方程 $X^2-126\,Y^2=1$，其中 $X=8-63\,q_0$、$Y=q_1$；$449+40\sqrt{126}$ 的奇数次幂都给出解。第一条射线是 $q=(-7;40,-40,0)$，$n=57$，$A=\tfrac{1}{513}$，写入概率是 $1-\tfrac{1}{263169}$；第二条的 $n=45977657$。沿这一族 $A=\tfrac{1}{9n}$，趋于零而不为零，下界 $\tfrac{1}{81\,nn'}$ 恰好取到。所以缺口没有只依赖门数与胞数的下界：两个门、一对胞已经可以任意逼近完整的记录；在 $N$ 为完全平方的射线里，要使 $\lvert A\rvert\le\delta$，必须 $\sqrt{nn'}\ge\tfrac{1}{9\delta}$。$n,n'\le400$ 的 $362$ 条射线、$131044$ 对里，第二式右端等于 $1$ 的只有上面这一对；$m=1,2,3$ 时各取 $300$、$300$、$150$ 个随机乘积精确计算，第一个不等式都成立。$N$ 不是完全平方时逼得更快。对任意有理射线取 $z'=\bar z$，仍有 $A=\tfrac{1+8\operatorname{Re}z}{9}=\tfrac{\sqrt N+8q_0}{9\sqrt N}$，而 $(\sqrt N+8q_0)(\sqrt N-8q_0)=2q_1^2-63q_0^2$ 是整数，记作 $k$。$k$ 模 $3$ 只能余 $0$ 或 $2$，所以 $k\ne1$；模 $7$ 只能余 $0$、$1$、$2$、$4$，所以 $k\ne-1$；$63q_0^2=2q_1^2$ 没有非零整数解，所以 $k\ne0$。于是 $\lvert k\rvert\ge2$，$\lvert A\rvert=\tfrac{\lvert k\rvert}{9\sqrt N\,\lvert\sqrt N-8q_0\rvert}\ge\tfrac{2}{81N}$。$k=2$ 恰在 $q_0=\pm2t$、$q_1=\pm s$、$s^2-126\,t^2=1$ 时；取 $q_0=-2t$，沿这一族 $9N\lvert A\rvert$ 趋于 $1$。$N\le3249$ 的射线里，共轭一对最接近零的是 $q=(-5;28,-28,0)$，$N=1593$，$k=-7$，$\lvert A\rvert^2=\tfrac{49}{81\cdot1593\,(\sqrt{1593}+40)^2}$，在 $\tfrac{49}{825811200}$ 与 $\tfrac{49}{805294953}$ 之间，约为 $5.9\times10^{-8}$；上面 $n=57$ 的那一对是 $\tfrac{1}{263169}$。

两个门不成共轭一对、$N$ 与 $N'$ 不必是完全平方时，仍有下界。记 $B(z,z')=2+4z+4z'-zz'$，于是 $A=zz'B(z,z')/9$。令

$$
\Gamma=\bigl(4\bar\lambda\bar\lambda'+\lambda\lambda'-16\lambda\bar\lambda'-16\bar\lambda\lambda'\bigr)^2-1296\,NN'\ \in\ \mathbb{Z}[\sqrt{-2}].
$$

把 $z=\lambda/\sqrt N$、$z'=\lambda'/\sqrt{N'}$ 代入展开，得多项式恒等式

$$
N^2N'^2\,B(z,z')\,B(-z,z')\,B(z,-z')\,B(-z,-z')=\Gamma\,\lambda^2\lambda'^2 .
$$

$-z$ 也在有理射线上，它对应 $q$ 换成 $(-q_0;-q_1,q_1,0)$。上文已说明 $B=0$ 只在 $z'=\bar z$、$\operatorname{Re}z=-\tfrac18$ 处发生，这一点不在有理射线上，所以四个因子都不为零，$\Gamma$ 是 $\mathbb{Z}[\sqrt{-2}]$ 中的非零元，$\lvert\Gamma\rvert\ge1$。每个 $(\pm z)(\pm z')B(\pm z,\pm z')/9$ 都是一对 D 门的重叠振幅，模不超过 $1$，所以其余三个因子的模各不超过 $9$。又 $\lvert\lambda\rvert^2=N$、$\lvert\lambda'\rvert^2=N'$，于是 $\lvert B(z,z')\rvert\ge\tfrac{1}{729\,NN'}$，

$$
\lvert A\rvert\ \ge\ \frac{1}{6561\,NN'} .
$$

恒等式按 $\lambda,\bar\lambda,\lambda',\bar\lambda'$ 四个独立变量展开核对。$\Gamma\ne0$ 另在 $\lvert q_0\rvert,\lvert q_1\rvert\le40$ 的 $3920$ 条射线上逐一核对，不计整体符号共 $1921780$ 对，最小的 $\lvert\Gamma\rvert^2$ 是 $85264$。

**寄存器不是完美单态时。** 把 $R_0$ 换成任一在共同转动下不变的寄存器态，归一方式不变。寄存器对 $(a,b)$ 的单态含量记作 $M=(1-2\langle S_{ab}\rangle)/3$，单态时为 $1$，完全混合时为 $0$。两个门 $D_a(z)\,D_b(z')$ 给出

$$
A=\frac{zz'\,[(2+z)(2+z')-2M(1-z)(1-z')]}{9},
$$

$M=1$ 时方括号就是 $B(z,z')$。两个 $g(-1)$ 给出 $A=(1-8M)/9$，所以 $A=0$ 恰在 $M=\tfrac18$。让一对单态中的一个胞与一个完全混合的胞作一次不读出的比较，$M$ 减半。连做三次，$M$ 依次是 $1,\tfrac12,\tfrac14,\tfrac18$，两个 $g(-1)$ 留下的相干因子依次是 $-\tfrac79,-\tfrac13,-\tfrac19,0$。三对单态再加一个赫维茨门制备的寄存器里，出现的 $M$ 只有 $-\tfrac13,0,\tfrac19,\tfrac29,\tfrac13,\tfrac49,\tfrac23,1$，没有 $\tfrac18$。一般的 $z,z'$ 与一般的寄存器是手工推导，程序在 $13800$ 种情形上精确核对。

**门数。** 设写入用 $L_D$ 个 $g(-1)$，寄存器内部另用 $L_H$ 个赫维茨门，$L=L_D+L_H$。$3^{L_D}9^{L_H}A$ 是 $\mathbb{Z}[\sqrt{-2}]$ 中的非零元，所以 $\lvert A\rvert\ge3^{-L_D}9^{-L_H}$，比上文的 $\lvert A\rvert^2\ge81^{-L}$ 更细。$L\ge2$ 时由此得 $\lvert A\rvert\ge9^{-(L-1)}$。$L_D\ge2$ 时这是因为 $3^{-L_D}\ge9^{-(L_D-1)}$。$L_D=1$ 时，寄存器门保持寄存器的总自旋为零，胞 $a$ 的约化态完全混合，由第二步的式子 $A=-\tfrac13$，与寄存器态无关。$L_D=0$ 时没有写入，$\lvert A\rvert=1$。对每个 $L\ge2$，这个界都取到，寄存器用 $L$ 对胞。写 $G_{xyz}$ 为上文的 $g(0;1,0,0)$，其中的胞 $a,b,c$ 依次取作 $x,y,z$；门按作用的先后列出；$L-2=4q+r$，$0\le r\le3$。先按 $r$ 起步，没有提到的伙伴胞都是另取的，此后不受门作用：$r=0$ 时胞 $a,b$ 取自两对不同的单态，不用门；$r=1$ 时 $(a,b)$ 是单态，$p_7,p_8$ 分别取自另外两对，用 $G_{ap_7p_8}$；$r=2$ 时 $(p_6,p_7)$、$(b,p_8)$ 是单态，$a,p_5$ 分别取自另外两对，依次用 $G_{p_6bp_5}$、$G_{ap_7p_8}$；$r=3$ 时 $(a,b)$、$(p_6,p_7)$、$(p_5,p_8)$ 是单态，$s,t$ 分别取自另外两对，依次用 $G_{p_8st}$、$G_{p_6bp_5}$、$G_{ap_7p_8}$。再重复 $q$ 次同一段，$a,b$ 不变，$p_1,\dots,p_8$ 每次都是新的胞：取四对单态 $(p_8,p_1)$、$(p_2,p_3)$、$(p_4,p_5)$、$(p_6,p_7)$，依次用 $G_{p_2ap_1}$、$G_{ap_4p_3}$、$G_{p_6bp_5}$、$G_{ap_7p_8}$。最后写入 $D_b(-1)$、$D_a(-1)$。一共 $L$ 个门、$L$ 对胞，$A=9^{-(L-1)}$。证明：由上一段，$9A=1-8M=1+\tfrac83\langle\vec\sigma_a\cdot\vec\sigma_b\rangle$，$M$ 是写入前 $(a,b)$ 的单态含量，所以要证写入前 $O=3+8\,\vec\sigma_a\cdot\vec\sigma_b$ 的期望是 $3\cdot9^{-(L-2)}$。门 $G$ 之后一个算符 $X$ 的期望等于门之前 $G^{*}XG$ 的期望。取正号时 $G=G_{xyz}$ 满足 $9\,G^{*}\vec\sigma_xG=\vec\sigma_x+6\,\vec\sigma_y+2\,\vec\sigma_z-\sqrt2\,\vec\sigma_x\times\vec\sigma_y+2\sqrt2\,\vec\sigma_y\times\vec\sigma_z-\sqrt2\,\vec\sigma_z\times\vec\sigma_x+2\,\vec\sigma_x\,(\vec\sigma_y\cdot\vec\sigma_z)-2\,\vec\sigma_z\,(\vec\sigma_x\cdot\vec\sigma_y)$ 与 $9\,G^{*}\vec\sigma_yG=2\,\vec\sigma_x+3\,\vec\sigma_y+4\,\vec\sigma_z+\sqrt2\,\vec\sigma_x\times\vec\sigma_y-2\sqrt2\,\vec\sigma_y\times\vec\sigma_z-2\sqrt2\,\vec\sigma_z\times\vec\sigma_x-2\,\vec\sigma_x\,(\vec\sigma_y\cdot\vec\sigma_z)+2\,\vec\sigma_z\,(\vec\sigma_x\cdot\vec\sigma_y)$；取负号时两式中的 $\sqrt2$ 换成 $-\sqrt2$，以下不变。从最后一个门起逐门拉回，每个门乘 $9$。每次拉回时，算符的每一项至多含该门三个胞中的一个，它是该门的第一个或第二个胞，该项对它是线性的，所以只用到这两个式子；每对单态在作用于它的门都拉回之后，按 $\sigma^i\otimes\sigma^j\mapsto-\delta_{ij}$、$\sigma^i\otimes1\mapsto0$ 取期望。一段的四个门拉回、四对新单态取期望之后，得到的恰是 $O$ 本身，所以每一段把 $O$ 的期望乘以 $9^{-4}$，与段前的寄存器态无关；四种起步同样算出 $O$ 的期望是 $3\cdot9^{-r}$。以上是手工推导；程序按定义直接计算 $2\le L\le10$ 的 $A$，都得到 $9^{-(L-1)}$，并在胞 $a,b$ 的全部 $16$ 个矩阵元上核对了一段的恒等式，两个独立编写的程序结果相同。$L=1$ 时 $\lvert A\rvert$ 只取 $1$ 与 $\tfrac13$。寄存器固定为三对时，$2\le L\le5$ 的全部门字穷举，最小的 $\lvert A\rvert$ 恰是 $9^{-(L-1)}$；$L=6,7,8$ 各有一个显式的门字取到 $9^{-(L-1)}$，复算只核对这三个门字。三对是否对一切 $L$ 都够，没有证明。

**在 $2$ 处的整性。** 上面几处缺口不为零，用的是同一件事：有理射线上的门保持“在 $2$ 上方的素理想处是整的”。完整的记录需要 $\lvert b\rvert^2=\tfrac12$，CHSH 取到 $2\sqrt2$ 需要关联 $1/\sqrt2$，两者在 $2$ 上方的素理想处都不是整的。整四元数的转动矩阵写成既约分数时分母都是奇数（由本注记之后的 [@thm-appe-quaternion-rotation-two-power-row] 得到），所以共同门也保持这一点。不读出的比较不保持这一点，随机抽样里每次至多损失一个因子 $2$；上面的 $M=\tfrac18$ 由三次比较得到。 [复算](https://github.com/the-omega-institute/trureturing-experiments/tree/5eda9b35f18f3a520d478a9cc30bf587bcbde9e9/experiments/ch39-omega-research/replay/ch39-background-free-records) 中，`two_gate_bound.py` 对应两个门的下界，`medium_law.py` 对应单态含量，`gate_count.py` 对应门数，`two_adic.py` 对应 $2$ 处的整性。

**归类。** 以上各条是标准量子力学在三胞模型上的推论，对同一构造两者给出相同的数。它们改变的是 [@rem-ch39-world-operator-model-inputs] 最后一行的形状。若要求记录与连续的共同门协变，读出基底与捏合规则只剩关系胞上的一条轴，比较一对胞时即选哪一对。强度由无背景门的复数 $z$ 给出。门与 $z$ 没有由其余输入推出。三个胞里这份记录没有第二处可以存放；多一个胞时，存放处是另一对胞的单态，强度是门的 $\sin^2\theta$。保持 $S_{12}$ 的无背景门写入的统计与它在胞 $(1,2)$ 上的信道，只依赖角 $\theta$ 与这一对自身的一次部分交换；系数取实数时，门的生成元只能是两份手性之和。两对的读数必然一致要求 $\sin^2\theta=1$。连续的手性门四个就能取到这个值；门取母模型在有理射线上的门的有限乘积时取不到，只取赫维茨门时，$L$ 个门与 $S_{12}$ 对易所留下的缺口至少是 $9^{-L}$。记录改存到任意多对胞的单态里、写入的门都与 $S_{12}$ 对易时，同样取不到；每对各用一个门时，$m$ 对留下的缺口不小于 $9^{-m}$，$m$ 个 $g(-1)$ 恰好取到。缺口没有只依赖门数的下界：两个门 $D_3(z)$、$D_4(\bar z)$ 抄同一对胞，$z$ 在高度为 $N$ 的有理射线上，留下 $\lvert A\rvert\ge\tfrac{2}{81N}$，沿一族射线 $9N\lvert A\rvert$ 趋于 $1$；两个门不成共轭一对时有 $\lvert A\rvert\ge\tfrac{1}{6561\,NN'}$；射线的高度有上界时才有正的下界。门取哪一类、射线的高度有没有上界，都没有由其余输入推出。四个及更多胞的构造只用母模型在各三胞组上的门，不在 [§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) 定出三层所用的全部次序差与整体迹读法之内；这里胞的个数是另加的输入。第 39 章的固定基捏合使用计算基，它在赫维茨门中只与 $Q_8$ 的门协变，在连续共同门中只与保持 $Z$ 轴的门协变，也不能由无背景的操作从种子得到，仍按该行列出的选择给定。 [精确构造与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a799b67342b8c741427260e263ce046aaec2b9b5/experiments/ch39-omega-research/replay/ch39-background-free-records/README.md)
:::

[@rem-appe-background-free-records] 中“整四元数的转动矩阵在 $2$ 处是整的”一步已在所钉仓库冻结，陈述如下。对整数 $a,b,c,d$，记 $N=a^2+b^2+c^2+d^2$，并记 $R$ 为下面的整数矩阵：

$$
R=\begin{pmatrix}
a^2+b^2-c^2-d^2 & 2(bc-ad) & 2(bd+ac)\\
2(bc+ad) & a^2-b^2+c^2-d^2 & 2(cd-ab)\\
2(bd-ac) & 2(cd+ab) & a^2-b^2-c^2+d^2
\end{pmatrix}.
$$

$N\ne0$ 时，$R/N$ 是四元数 $q=a+bi+cj+dk$ 的转动 $v\mapsto qvq^{-1}$ 的矩阵。

::: {.lemma #lem-appe-quaternion-norm-eight-even title="四个平方之和被 $8$ 整除时四个数都是偶数" lean="D5/S3/Geometry/Rotations/QuaternionRotationTwoIntegrality.two_dvd_of_eight_dvd_normSq"}
设 $a,b,c,d$ 是整数。若 $8$ 整除 $a^2+b^2+c^2+d^2$，则 $a,b,c,d$ 都是偶数。
:::

::: proof
整数的平方模 $8$ 只取 $0$、$1$、$4$，奇数的平方模 $8$ 余 $1$。$4$ 整除这个和时，四个数的奇偶相同；若四个都是奇数，和模 $8$ 余 $4$，与 $8$ 整除它矛盾。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-quaternion-rotation-two-power-row title="转动分子的每一行与 $N$ 含同样多的因子 $2$" lean="D5/S3/Geometry/Rotations/QuaternionRotationTwoIntegrality.two_pow_dvd_normSq_iff_row"}
设 $a,b,c,d$ 是整数，$N$ 与 $R$ 如上。对每个自然数 $k$ 与每个行指标 $i\in\{1,2,3\}$，$2^k$ 整除 $N$，当且仅当 $2^k$ 整除 $R$ 第 $i$ 行的三个元素。
:::

::: proof
正向：$2$ 或 $4$ 整除 $N$ 时，逐个检查九个元素即得；$8$ 整除 $N$ 时，由 [@lem-appe-quaternion-norm-eight-even] 四个数都是偶数，各自减半后 $N$ 与 $R$ 的每个元素都除以 $4$，于是归结到较小的 $k$。反向：每一行三个元素的平方和等于 $N^2$，所以 $2^k$ 整除一行的三个元素时，$2^{2k}$ 整除 $N^2$，$2^k$ 整除 $N$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-quaternion-rotation-two-power-col title="转动分子的每一列与 $N$ 含同样多的因子 $2$" lean="D5/S3/Geometry/Rotations/QuaternionRotationTwoIntegrality.two_pow_dvd_normSq_iff_col"}
设 $a,b,c,d$ 是整数，$N$ 与 $R$ 如上。对每个自然数 $k$ 与每个列指标 $j\in\{1,2,3\}$，$2^k$ 整除 $N$，当且仅当 $2^k$ 整除 $R$ 第 $j$ 列的三个元素。
:::

::: proof
与逐行的情形相同，反向用每一列三个元素的平方和等于 $N^2$。完整证明由 Lean 内核检查。
:::

由此得到一步手工推导：取 $2^k$ 为整除 $N$ 的 $2$ 的最高次幂，[@thm-appe-quaternion-rotation-two-power-row] 说 $R$ 的每个元素都被 $2^k$ 整除，所以 $q\ne0$ 时 $R/N$ 写成既约分数，分母都是奇数。[@lem-appe-quaternion-norm-eight-even] 还说明，分量不全为偶数时 $N$ 至多被 $4$ 整除。本原四元数的同一结论见 Goswick、Kiss、Moussong 与 Simányi，“Sums of squares and orthogonal integral vectors”，*J. Number Theory* **132**(1)，37–53，2012，[10.1016/j.jnt.2011.07.001](https://doi.org/10.1016/j.jnt.2011.07.001) 的定理 3.3 与引理 3.4（编号据预印本 arXiv:0806.3943v2，未与期刊版对照）；以及 M. Baake，“Solution of the coincidence problem in dimensions $d\le4$”，载 R. V. Moody 编 *The Mathematics of Long-Range Aperiodic Order*，Kluwer，1997，9–44 页，[10.1007/978-94-015-8784-6_2](https://doi.org/10.1007/978-94-015-8784-6_2) 的命题 3.2：$R(q)$ 的分母是 $\lvert q\rvert^2$ 的奇数部分。上面两条冻结定理对一切整数 $a,b,c,d$ 成立，不要求本原，并且逐行、逐列给出 $2$ 的幂的等价。

::: {.remark #rem-appe-generator-reading-dictionary title="生成元—读数词典存在，当且仅当中心里有直角比较（手工推导与数值核验）"}
**手工推导。** 称实线性双射 $\Phi:\operatorname{Skew}(\mathcal{A})\to\operatorname{Sa}(\mathcal{A})$ 为**协变词典**，若对一切 $u\in U(\mathcal{A})$ 与 $x\in\operatorname{Skew}(\mathcal{A})$ 有 $\Phi(uxu^*)=u\,\Phi(x)\,u^*$。以下四条等价：

1. 存在协变词典；
2. $\mathcal{A}$ 的中心含有 $J$，满足 $J^*=-J$，$J^2=-\mathbf{1}$；
3. 每个 $F_k=\mathbb{C}$；
4. 中心里求异部分与求同部分的维数相等。

成立时这样的 $J$ 恰为 $(\pm i\mathbf{1}_1,\dots,\pm i\mathbf{1}_m)$，共 $2^m$ 个，$\Phi(x)=Jx$ 是协变词典。$\mathcal{A}=M_n(\mathbb{C})$ 时，协变的实线性映射恰为 $\Phi(x)=J\bigl(\alpha x+\gamma\operatorname{tr}(x)\mathbf{1}\bigr)$，$\alpha,\gamma\in\mathbb{R}$，$\operatorname{tr}$ 为复迹；$n\ge2$ 时它是双射当且仅当 $\alpha\neq0$ 且 $\alpha+n\gamma\neq0$，$n=1$ 时当且仅当 $\alpha+\gamma\neq0$。$m\ge2$ 时词典不唯一：不同直和项的中心部分之间可以任意实线性地混合。

推导。(a) $U(M_n(F))$ 的实线性张成是 $M_n(F)$：张成对乘法封闭，含对角元取 $F$ 中单位元的对角阵（它们张成全部对角阵）与置换阵，置换阵乘对角矩阵单位给出每个 $qE_{ij}$；直和中 $(1,\dots,u_k,\dots,1)$ 与 $(-1,\dots,u_k,\dots,-1)$ 的平均是 $(0,\dots,u_k,\dots,0)$。所以与一切公平元对易的元素恰为中心元素。(b) $M_n(F)$ 的中心是 $Z(F)\mathbf{1}$，而 $Z(\mathbb{R})=\mathbb{R}$，$Z(\mathbb{C})=\mathbb{C}$，$Z(\mathbb{H})=\mathbb{R}$；所以中心里求同部分有 $m$ 维，求异部分的维数是复直和项的个数。

- **2⇒1。** $J$ 居中且 $J^*=-J$ 时 $(Jx)^*=x^*J^*=xJ=Jx$，$x\mapsto Jx$ 把求异部分送到求同部分，逆映射是 $y\mapsto-Jy$，并且 $J\,uxu^*=u\,Jx\,u^*$。
- **1⇒4。** 由协变性，$x$ 被一切共轭固定时 $\Phi(x)$ 也被固定；反之由单射。所以 $\Phi$ 把两边的固定子空间互相映满，由 (a) 它们是中心里的两部分。
- **4⇒3⇒2。** 由 (b)，第 4 条说 $m$ 等于复直和项的个数；此时取 $J=(i\mathbf{1}_1,\dots,i\mathbf{1}_m)$。中心里的求异元素逐项在 $i\mathbb{R}\mathbf{1}_k$ 中，$J^2=-\mathbf{1}$ 迫使每项为 $\pm i$。
- **$M_n(\mathbb{C})$ 的协变映射。** 令 $L(h)=\Phi(-Jh)$，它是 $\operatorname{Sa}$ 到自身的协变映射。实对角阵 $D$ 被对角公平元固定，所以 $L(D)$ 与它们全体对易，是实对角阵；$L$ 在实对角阵上与置换对易，所以 $L(D)=\alpha D+\gamma\operatorname{tr}(D)\mathbf{1}$。任一 $h=uDu^*$，故 $L(h)=\alpha h+\gamma\operatorname{tr}(h)\mathbf{1}$；$L$ 在无迹部分上乘 $\alpha$，在 $\mathbf{1}$ 上乘 $\alpha+n\gamma$。

**数值核验（`NUM`）。** 把各代数实现为实矩阵代数，用随机公平元与逐块反射写出协变条件，求解空间：$M_n(\mathbb{C})$ 在 $n=1$ 时 $1$ 维，$n=2,3,4$ 时 $2$ 维，含可逆解；$M_n(\mathbb{R})$、$M_n(\mathbb{H})$（$n\le4$）、$\mathbb{R}\oplus\mathbb{C}$、$\mathbb{R}\oplus\mathbb{H}$、$M_2(\mathbb{R})\oplus\mathbb{H}$、$M_3(\mathbb{R})\oplus\mathbb{H}\oplus\mathbb{H}$ 没有可逆解；$\mathbb{C}\oplus\mathbb{C}$、$M_2(\mathbb{C})\oplus\mathbb{C}$、$M_2(\mathbb{C})\oplus M_2(\mathbb{C})$ 的解空间为 $4$、$5$、$6$ 维，含可逆解。
:::

所以 `H7` 中的“中心复结构”可以换一种说法（`MODEL`）：**每个求异部分配有一个求同读数，这个对应线性、可逆，并且不随公平元所作的换架而变。**

::: {.remark #rem-appe-dictionary-independence title="词典不由条款 I–IV 与正性条件推出，并给出 H4 的复载体（手工推导与文献结果）"}
**手工推导。**

1. **满足全部条款而没有词典的模型。** 对 $F=\mathbb{R}$ 或 $\mathbb{H}$，取 $X=U(M_n(F))$（即 $\mathrm{O}(n)$ 或 $\mathrm{Sp}(n)$），$\mathcal{A}=M_n(F)$，$\mathrm{CMP}(x,y)=x^*y$。条款 II：$\mathrm{CMP}(x,y)^*=y^*x=\mathrm{CMP}(y,x)$；条款 III：$x^*y\,y^*x=\mathbf{1}$；条款 IV：$x^*y\,y^*z=x^*z$；条款 I：$\mathrm{CMP}(x,\mathbf{1})=\mathrm{CMP}(y,\mathbf{1})$ 已给出 $x=y$。正性条件：$\operatorname{Re}\operatorname{tr}(a^*a)=\sum_{i,j}\lvert a_{ij}\rvert^2$，所以 $a^*a=-t\mathbf{1}$（$t\ge0$）迫使 $-tn\ge0$，$t=0$，$a=0$。由 [@rem-appe-generator-reading-dictionary]，这两族模型没有协变词典。
2. **它不是“计数相乘”。** 交换代数 $\mathbb{R}^n$（[@rem-appe-tomography-count] 中的 $d=0$）计数相乘，而 $\operatorname{Skew}=0$，没有词典。只在单个矩阵代数（$n\ge2$）之内，计数相乘、两部分维数相等、存在协变词典三者选出的都是复数。
3. **复载体。** 设 $\mathcal{A}$ 的中心含 $J$（$J^*=-J$，$J^2=-\mathbf{1}$），$\pi$ 是 $\mathcal{A}$ 在有限维实内积空间 $V$ 上的保单位 $*$-表示（$\pi(a^*)=\pi(a)^{\mathsf T}$）。则 $R=\pi(J)$ 满足 $R^{\mathsf T}=-R$，$R^2=-I$，并与全体 $\pi(a)$ 对易；于是 $V$ 以 $R$ 为 $i$ 成为复向量空间，$\pi(\mathcal{A})$ 复线性地作用，且 $(\det R)^2=(-1)^{\dim V}$ 迫使 $\dim V$ 为偶数。这是 [@rem-appe-arithmetic-chain] 第 3 款的偶数实维与复载体。
4. **$J$ 的符号。** 每个直和项上 $J$ 只定到符号：$M_n(\mathbb{C})$ 上逐元复共轭是 $*$-自同构，把 $i\mathbf{1}$ 换成 $-i\mathbf{1}$。[@rem-appe-real-realizability-return-phase] 第 5 款用的是同一个复共轭：它保持两两求同读数，改变 $D$ 的符号。

**文献结果。** Stueckelberg（1960，*Helv. Phys. Acta* 33, 727）由不确定关系论证实希尔伯特空间上的量子理论须带一个与全体可观测量对易的复结构，从而与复量子理论等价；Moretti 与 Oppio 由庞加莱对称性得到一个与全体可观测量对易、到符号为止唯一的复结构（2017，*Rev. Math. Phys.* 29, 1750021；四元数情形见 2019，同刊 31, 1950013）。在一般概率理论中，Barnum、Müller 与 Ududec（2014，*New J. Phys.* 16, 123029）的三条公设留下实、复、四元数量子理论等候选，再加“能量可观测”只留下复量子理论。有限维实 $C^*$-代数在 $*$-同构意义下恰为上述直和，这是经典结果；本注记只用给定的直和，不依赖它。区分实与复量子理论的网络实验（Renou 等 2021，*Nature* 600, 625；Chen 等 2022 与 Li 等 2022，*Phys. Rev. Lett.* 128, 040403 与 040402）比较的是独立源网络中实与复的张量积复合，见[附录 D](appendix-d.md)；它们不涉及单个系统上的词典。
:::

<a id="appe-composition-gates"></a>

**整体迹的两个扇区（手工推导）。** 考虑 [§30.11.3 的复合模型](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3)。无背景算符是共同门的对易代数。在复算符模型中，取秩五母模型的点，并要求点张成此对易代数，则它为 $\mathbb C\oplus M_2(\mathbb C)$。由舒尔引理，门群表示由一个单重不可约表示 $V_1$ 和两份互不与之等价的 $V_2$ 组成。点取基点为单位后是 $\mathrm{SU}(2)$ 的表示。该群的一维表示平凡，二维非平凡表示为定义表示，故在这两个重数空间上可取 $(1,x)$。整体迹读数为
$$
\kappa(x,y)=\frac{\dim V_1+2t\dim V_2}{\dim V_1+2\dim V_2},
\qquad t=\tfrac12\operatorname{Tr}(x^*y).
$$
对 $-1\le t\le1$，非负且触零给出 $\dim V_1=2\dim V_2$。因此 $m=\dim V_2$ 定出空间及点作用的幺正等价类。同一个 $m$ 允许不同的门和胞划分。三胞和四能级胞加二能级胞的例子都是 $m=2$。后一例的第一胞由 $[1/2]\oplus2[0]$ 给出。在第一胞上令点只作用在两个平凡表示的重数空间上，第二胞再承载一个独立的不可约门作用。舒尔引理使新的对易代数只在第一胞上作用，归一化迹约去第二胞维数，故两种闭合均保持。

**连通门群的约化（手工推导）。** 设公共门的闭包连通，且作用逐胞分解。将门群提升到向量中心与单连通紧单群的乘积。各胞的射影作用可在覆盖上取为普通表示。其简单因子的不可约表示作外张量积，中心在不可约块上给出特征。各胞的对易代数相乘后仍是 $\mathbb C\oplus M_2(\mathbb C)$ 的子代数。这个代数的交换子代数至多三维，因此若两个胞都可约，由各自的两个正交投影产生的四维交换代数便矛盾。唯一可约的胞只可能由两个不同成分、三个不同成分，或一个单重加一个双重成分组成。

如果某个简单因子在 $V_1,V_2$ 上作用为同一个不可约表示 $D$，它必须只在一个胞上非平凡。事实上，任何两个非平凡不可约表示 $A,B$ 的张量积都至少有两种成分。两边的 $\operatorname{End}$ 都包含平凡及伴随表示，张量后的对易代数因而至少二维，而最高权成分只出现一次。再张量其余成分时，不同的最高权分别加上同一个最高权，仍不同。这和整个空间在这个因子上只含 $D$ 矛盾。于是相应胞可写作 $C\otimes D$，因子群只作用在 $D$ 上。去掉这样的因子时，对易代数和归一化读数保留。

各胞都不可约时，按简单因子分开，对易代数的维数是乘积 $5$，所以只有一个因子区分 $V_1,V_2$。若唯一可约的胞有两个不同成分，分别与其余胞张量后贡献一份与两份。贡献两份的部分有唯一最高权，故它拆为 $V_1\oplus V_2$，另一部分是 $V_2$。乘法计数再次给出恰好一个简单因子区分两者，中心特征相同。若该胞有三个不同成分，则三者与其余胞张量后都不可约，其中两个要同构。对连通群的特征标，乘同一个非零特征标可约去，故这两个胞内成分本来就同构，矛盾。最后，若该胞有一个单重及一个双重成分，则它们与其余胞张量后都不可约。其余胞上的非平凡简单因子不能同时作用在其中任何成分上，因而在 $V_1,V_2$ 上相同，剥离后只剩一个胞。只剩一个胞时恰得到上述两扇区模型。

**至少两个胞时的判定（手工推导与文献结果）。** 约去私有作用后，剩下一个紧单群。两个非平凡不可约胞的张量积中，最高权 $\lambda+\mu$ 的分量为单重。经典 PRV 分量也为单重，其最高权是 $\lambda+w_0\mu$ 的占优代表。这里 $w_0$ 是最长 Weyl 元。两者不同，因为在不可约根系中两个非零占优权的内积为正，故 $\|\lambda+\mu\|^2-\|\lambda+w_0\mu\|^2=2\langle\lambda,\mu-w_0\mu\rangle>0$。有两个不同单重成分便不能得到一单一双的重数。 [Dimitrov–Roth，§3，定理 2 与断言 4(i)](https://doi.org/10.1090/conm/490/09588) · [可读原文](https://arxiv.org/pdf/0909.2356#page=7)

三个非平凡不可约胞 $A,B,C$ 的情形，$A\otimes B$ 的最高权成分 $T$ 与 $C$ 张量至少贡献两份。总数为三，故余下成分必须只有一个且为平凡表示。因此 $B=A^*$，$\operatorname{End}(A)=1\oplus T$。伴随表示嵌入 $T$，所以它等于 $T$，单李代数的复化是 $\mathfrak{sl}_n$，其中 $n=\dim A$。$T\otimes C$ 含整个乘积唯一的最高权成分 $V_1$。余下的两份必须同构，故 $C=V_2$，并在 $T\otimes C$ 中再出现一份。比较维数得 $n^2-1=3$。于是单连通群为 $\mathrm{SU}(2)$，且自旋 $1$ 与 $C$ 张量恰有两个成分，迫使 $C$ 为自旋 $1/2$。加入第四个非平凡胞会使成分总数至少四。唯一可约胞若有两个成分，贡献一份的成分为平凡，另一成分与剩下的唯一不可约胞 $C$ 张量成 $V_1\oplus C$，所以它为三维。单群的三维非平凡不可约表示来自 $\mathrm{SU}(2)$ 的自旋 $1$ 或 $\mathrm{SU}(3)$ 的定义表示及其对偶。后两者的中心特征会改变 $C$ 的中心特征，故不能再出现 $C$。因此此处为自旋 $0\oplus1$ 和自旋 $1/2$。给这些胞各加独立不可约门因子，再加仅承载私有作用的胞，便得到正文的第一族。第二族由单一两扇区胞加私有作用得到。两族的逆向验证都由舒尔引理和归一化迹给出。

**48 元有限门群（手工推导）。** 令 $S=[1/2]$ 为二元八面体群的定义表示。旋转作用置换立方体四条体对角线，给出到 $S_4$ 的映射，再通过 $S_4$ 在三种配对上的作用得到 $S_3$。令 $E$ 为拉回的二维标准表示，其特征标在单位、换位、三循环上依次为 $2,0,-1$。令 $t$ 为单位四元数的实部。自旋 $3/2$ 在该群的特征标是 $8t^3-4t$。旋转为单位时 $t=\pm1$，为 $2\pi/3$ 的体对角线旋转时 $t=\pm1/2$，为直角旋转时 $t=\pm1/\sqrt2$，为半周时 $t=0$。这些情形中的 $8t^3-4t$ 分别等于 $2t$ 乘 $2,-1,0,0$。半周一项因 $t=0$ 自动成立。特征标相等给出 $[3/2]\cong E\otimes S$，于是 $[3/2]\oplus 2S\cong(E\oplus1\oplus1)\otimes S$。两份 $S$ 之间是关系胞的点作用，后一因子因此为私有因子。

交换扇区在配置空间上有一个精确的位置。两个全同对象在 $\mathbb{R}^d$ 中的位形，去掉质心以后是相对向量 $r\neq0$，并把 $r$ 与 $-r$ 认作同一个位形。

::: {.remark #rem-appe-exchange-configuration-space title="交换回路不被三角形填满：配置空间只留下一个符号（手工推导与文献结果）"}
**手工推导。** 记 $P_d=(\mathbb{R}^d\setminus\{0\})/\{r\sim-r\}$。$r\mapsto r/\lvert r\rvert$ 与对径映射相容，把 $P_d$ 形变收缩到 $S^{d-1}/\{\pm1\}=\mathbb{RP}^{d-1}$。

1. $d=1$：$P_1\cong(0,\infty)$（取 $\lvert r\rvert$），可缩；不碰撞就没有交换的路径。
2. $d=2$：$\mathbb{RP}^1\cong S^1$（角度加倍），基本群为 $\mathbb{Z}$，由转半圈 $\varphi\in[0,\pi]$ 生成；一维酉特征标为 $e^{i\alpha}$，$\alpha$ 任意。
3. $d\ge3$：$S^{d-1}$ 单连通，对径映射无不动点，$S^{d-1}\to\mathbb{RP}^{d-1}$ 是二叶万有覆叠，基本群为 $\mathbb{Z}/2$。交换回路（$r$ 沿半个大圆走到 $-r$）提升为不闭合的路径，所以是非平凡元；走两次是整个大圆，在 $S^{d-1}$ 中可缩。一维酉特征标满足 $\chi^2=1$，只有 $\pm1$。

用 [@rem-appe-triangle-simple-connectivity] 的语言（`MODEL`）：沿路径输运的 $\mathrm{U}(1)$ 值比较若在每个可缩回路上平凡，就是平坦的；$d\ge3$ 时交换回路不可缩，不被三角形填满，平坦性留下它的取值 $\pm1$ 不定。这是配置空间上的“条款 I 去掉标签而不选扇区”（[@rem-appe-swap-sagitta]）。

**文献结果。** 全同粒子的路径积分权重构成基本群的一维表示，见 Laidlaw–DeWitt（1971，*Phys. Rev. D* 3, 1375）；二维允许任意相位，见 Leinaas–Myrheim（1977，*Nuovo Cimento B* 37, 1）。$\mathbb{RP}^{d-1}$ 的基本群是标准的覆叠空间计算。三个以上的对象在 $d\ge3$ 时基本群为对称群 $S_N$，它还有高维不可约表示（仲统计），本注记不讨论。
:::

符号能否由一个构造选出？下面重做一个经典构造，看 $(-1)^{2S}$ 在哪一步出现。

::: {.example #ex-appe-berry-robbins-transport title="两个自旋 S 的输运基：交换符号在哪一步出现（手工推导与数值核验）"}
**手工推导。** 用施温格表示：对象 1 的自旋 $S$ 用两个振子 $a_1,a_2$ 中的 $2S$ 个量子，对象 2 用 $b_1,b_2$ 中的 $2S$ 个量子。在四个振子共 $N=4S$ 个量子的空间中定义交换 $\mathrm{SU}(2)$ 的生成元

$$
K_x=\frac12\sum_{i}\bigl(a_i^\dagger b_i+b_i^\dagger a_i\bigr),\qquad K_y=-\frac{i}{2}\sum_{i}\bigl(a_i^\dagger b_i-b_i^\dagger a_i\bigr),\qquad K_z=\frac12\sum_{i}\bigl(a_i^\dagger a_i-b_i^\dagger b_i\bigr).
$$

物理的双自旋空间 $\mathcal{P}$ 是 $K_z=0$ 的部分，维数 $(2S+1)^2$。$E$ 记交换 $a_i\leftrightarrow b_i$，即两个自旋对换。

1. **$\pi$ 转动等于对换乘一个数。** 在每个双重态 $(a_i^\dagger,b_i^\dagger)$ 上 $K_x$ 作用为 $\frac12\sigma_x$，而 $e^{-i\pi\sigma_x/2}=-i\sigma_x$：每个产生算子被对换并乘以 $-i$。所以在 $N$ 个量子的空间上 $e^{-i\pi K_x}=(-i)^NE$，$N=4S$ 时这个数是 $(-1)^{2S}$。
2. **输运基。** 对 $r=(\theta,\varphi)\in S^2$ 令 $n_\varphi=(-\sin\varphi,\cos\varphi,0)$，$U(r)=\exp(-i\theta\,n_\varphi\cdot K)$，$\lvert M(r)\rangle=U(r)\lvert M\rangle$，$\lvert M\rangle\in\mathcal{P}$。在 $\theta=\pi$ 处 $\varphi$ 不定，但 $U(r)\lvert M\rangle=e^{-i\gamma K_z}e^{-i\pi K_x}\lvert M\rangle$（$\gamma=\varphi+\frac\pi2$），$e^{-i\pi K_x}\lvert M\rangle\in\mathcal{P}$ 而绕 $K_z$ 的转动在 $\mathcal{P}$ 上是恒等，所以 $\lvert M(r)\rangle$ 只依赖 $r$。
3. **交换性质。** $-r=(\pi-\theta,\varphi+\pi)$，$n_{\varphi+\pi}=-n_\varphi$，故 $U(r)^{-1}U(-r)=\exp(i\pi\,n_\varphi\cdot K)=e^{-i\gamma K_z}e^{i\pi K_x}e^{i\gamma K_z}$。在 $\mathcal{P}$ 上两个 $K_z$ 因子都是恒等，$e^{i\pi K_x}=i^NE$，于是

   $$
   \lvert M(-r)\rangle=(-1)^{2S}\,\lvert EM(r)\rangle .
   $$

4. **平行输运。** $U^{-1}dU$ 落在 $i\operatorname{span}\{K_x,K_y,K_z\}$ 中；$K_x,K_y$ 把 $K_z$ 改变 $\pm1$，$K_z$ 在 $\mathcal{P}$ 上为零，所以 $\langle M'(r)\rvert d\lvert M(r)\rangle=0$。
5. **单值性给出符号。** 设 $\Psi(r)=\sum_M\psi_M(r)\lvert M(r)\rangle$ 并要求 $\Psi(-r)=\Psi(r)$，则 $\psi_{EM}(-r)=(-1)^{2S}\psi_M(r)$。

注意两点。第一，$r\neq\pm\hat z$ 时 $\lvert M(r)\rangle$ 一般不在 $\mathcal{P}$ 中：它们住在四个振子 $4S$ 个量子的更大空间里。第二，每个量子上的因子 $-i\sigma_x$ 平方为 $-\mathbf{1}$，是一个直角旋子；符号是 $4S$ 个这样的因子之积。它不是 [@rem-appe-half-comparison-holonomy] 的半比较 $r(u)$：$r(u)$ 只对求同读数 $s>-1$ 定义，而 $-\mathbf{1}$ 的求同读数是 $-1$。$(-1)^{2S}$ 与单个自旋 $S$ 转 $2\pi$ 的符号 $e^{-2\pi iS_z}=(-1)^{2S}$ 数值相同，构造并没有从别处推出这一相同。

**数值核验（`NUM`）。** $S=\frac12,1,\frac32$（$N=2,4,6$）：$\lVert e^{-i\pi K_x}-(-i)^NE\rVert_{\max}\le7\times10^{-16}$；$200$ 个随机方向上第 3 款的残差 $\le1.3\times10^{-15}$，换成相反符号残差 $\ge0.9$；第 4 款的中心差分残差 $\le6\times10^{-10}$。
:::

::: {.remark #rem-appe-spin-statistics-inputs title="输运基不选符号；自旋—统计仍是输入（文献结果，未在本书形式化）"}
**文献结果，未在本书形式化。** [@ex-appe-berry-robbins-transport] 是 Berry–Robbins（1997，*Proc. R. Soc. Lond. A* 453, 1771）的构造：交换转动的转轴取 $e_3\times r$，作用在施温格表示的更大空间上，给出交换规则 $\lvert M(-r)\rangle=(-1)^{2S}\lvert EM(r)\rangle$ 与平行输运条件（这里的对照依据 Papadopoulos 与 Reyes-Lega 2010，*Found. Phys.* 40, 829 的转述）。Berry 与 Robbins（2000，*J. Phys. A* 33, L207）描述了满足他们全部先前要求而给出相反交换符号的构造，例如在施温格表示中把对易子换成反对易子，并提出这些构造或许不可接受的理由。对 $S=\frac12$ 用费米振子重做 [@ex-appe-berry-robbins-transport] 第 1 款，得 $e^{-i\pi K_x}a_i^\dagger b_j^\dagger\lvert0\rangle=+a_j^\dagger b_i^\dagger\lvert0\rangle$，交换规则的符号为 $+1$（`NUM`）。单值性要求 $\Psi(-r)=\Psi(r)$ 在 Berry–Robbins 所主张的形式下也受到质疑（Reyes-Lega 2011，*J. Phys. A* 44, 325308）。自旋与统计的联系来自相对论局域量子场论：Fierz（1939）、Pauli（1940，*Phys. Rev.* 58, 716）、Lüders–Zumino（1958，*Phys. Rev.* 110, 1450）、Burgoyne（1958，*Nuovo Cimento* 8, 607）。比较公理不推出它。
:::

所以交换一项的输入有了精确的形状：$d\ge3$ 时交换回路只能带 $\pm1$，平坦的比较不选其中哪一个；施温格输运基把符号写成 $4S$ 个直角旋子之积，而同类构造也给出相反的符号。

最后是估值。E.8.1.1 用“整数次幂有界”刻画椭圆一行（[@rem-appe-bounded-recurrence]）；奥斯特洛夫斯基分岔也有一条同样形式的判据。

::: {.remark #rem-appe-bounded-integers-ultrametric title="整数倍有界当且仅当超度量：两行的估值表（手工推导与文献结果）"}
**手工推导。** 设 $\lvert\cdot\rvert$ 是域 $K$ 上的绝对值（乘性、满足三角不等式、仅在 $0$ 处为零）。以下三条等价：

1. $\{\lvert n\cdot1\rvert:n\in\mathbb{Z}\}$ 有界；
2. 对一切整数 $n$，$\lvert n\cdot1\rvert\le1$；
3. 强三角不等式 $\lvert x+y\rvert\le\max(\lvert x\rvert,\lvert y\rvert)$ 对一切 $x,y$ 成立。

推导：3⇒2 对 $n$ 归纳，$\lvert n+1\rvert\le\max(\lvert n\rvert,1)$，再用 $\lvert-1\rvert=1$。2⇒1 显然。1⇒2：$\lvert n\rvert^k=\lvert n^k\rvert$ 对一切 $k$ 有界，只能 $\lvert n\rvert\le1$。2⇒3：由二项式展开与第 2 条，$\lvert x+y\rvert^k\le\sum_{j=0}^{k}\lvert\binom kj\rvert\,\lvert x\rvert^j\lvert y\rvert^{k-j}\le(k+1)\max(\lvert x\rvert,\lvert y\rvert)^k$，开 $k$ 次方后令 $k\to\infty$。

强三角不等式下，若 $\lvert x\rvert>\lvert y\rvert$，则 $\lvert x+y\rvert\le\lvert x\rvert$，而 $\lvert x\rvert\le\max(\lvert x+y\rvert,\lvert y\rvert)$ 迫使 $\lvert x\rvert\le\lvert x+y\rvert$，所以 $\lvert x+y\rvert=\lvert x\rvert$。因此以 $x-y$、$y-z$、$x-z$ 为边的三角形，最长的两条边相等。

| 整数的绝对值 | 三角不等式 | $\mathbb{Q}$ 上的非平凡绝对值 |
| :--- | :--- | :--- |
| 有界（$\le1$） | 强三角不等式，三角形都等腰 | 等价于某个 $\lvert\cdot\rvert_p$ |
| 无界 | 普通三角不等式 | 等价于 $\lvert\cdot\rvert_\infty$ |

与 [@rem-appe-bounded-recurrence] 相同的只有判据的形式：那里一个比较的求异部分满足正性条件，当且仅当它的整数次幂有界；这里绝对值是超度量，当且仅当每个整数的各次幂的绝对值有界。不同之处有三：乘性使 $\lvert n^k\rvert=\lvert n\rvert^k$ 要么有界、要么指数增长，没有对应抛物一行的线性增长；在 $\mathbb{Q}$ 上，无界一行中正整数按幂次增长，$\lvert n\rvert=n^\alpha$，$0<\alpha\le1$；有界一行给出 $\mathbb{Q}_p$，而 E.8.1.1 的椭圆转动与 $\mathbb{C}$ 在无界的阿基米德一行之上。所以两张表共享的是判据，不是对象。

**文献结果。** 等价 1⇔2⇔3 是经典的；其中 2⇔3（$n$ 取自然数）对赋范除环在 Mathlib 中是 `isUltrametricDist_iff_forall_norm_natCast_le_one`（未在上游库冻结）。表中最后一列来自冻结定理 [`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification)（[@thm-ch36-ostrowski-padic-ball-and-blind-spot]；Ostrowski 1916，*Acta Math.* 41, 271）：$\mathbb{Q}$ 上非平凡绝对值等价于 $\lvert\cdot\rvert_\infty$ 或唯一一个 $\lvert\cdot\rvert_p$，而前者在整数上无界、后者在整数上不超过 $1$，等价保持有界与否；无界一行的形式 $\lvert n\rvert=n^\alpha$ 是同一分类的经典表述。两行的标准绝对值满足乘积公式 $\lvert x\rvert_\infty\prod_p\lvert x\rvert_p=1$（$x\in\mathbb{Q}$，$x\neq0$），即冻结定理 [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)（[@thm-ch36-crt-and-adelic-product-formula]）。
:::

三条都不减少输入：实与四元数矩阵代数满足条款 I–IV 与正性条件而没有词典；交换回路的两个特征标都与平坦性相容；估值的两行都由冻结分类给出，比较的条款不在其间选择。

## E.8.3.6 台账改了什么 {#sec-appe-reduced-ledger}

::: {.remark #rem-appe-reduced-ledger title="E.8 之后的台账（对 [@rem-appe-master-audit-table] 的补充）"}
**补充审计（`MODEL` + `手工推导`，定理盒部分对应冻结定理）。** 下表只列发生变化的条目；`H1` 的处理机制与 [@rem-appe-master-audit-table] 相同。

| 条目 | 原处理 | E.8 中的处理 | 依据 |
| :--- | :--- | :--- | :--- |
| `H2` 正自配对 | 显式的第 1 层标定 | 由条款 IV 推出 | [@rem-appe-anchoring-consequences] 第 1 款 |
| `H2` 椭圆负平方 | `T3` 分岔 | 求同读数为实标量时由正性条件推出；此时正性条件对每个比较的求异部分等价于它的整数次幂有界；非标量时不成立；读数由态给出（实代数上要求态与对合相容）且至少有一个态时，正性条件等价于没有非零的零平方元素，这一部分（排除抛物分支）不能由态的任何读数条件推出 | [@rem-appe-involution-positivity]、[@rem-appe-bounded-recurrence]、[@rem-appe-positivity-invisible-part] |
| `H2` 多点格拉姆半正定 | 显式的第 1 层条件 | 由条款 IV 加正泛函推出，逆向成立；标量相似时由条款 IV 加正性条件推出；标量相似且每个对象有对立者时，等价于每个系综与自身的平均求同读数不为负，没有对立者则不够；偏离平坦时有定量下界 | [@thm-appe-chordal-gain-potential]、[@rem-appe-gram-from-flatness]、[@rem-appe-ensemble-positivity]、[@rem-appe-near-flat-gram-bound] |
| `H3` 平行四边形极化 | `T2` 条件 | 弦距来自正泛函的 GNS 内积，输入由“内积”换成“正读数”；完备化仍为 `T1` | [@rem-appe-gram-from-flatness] 第 2 款 |
| `H4` 正交余项不竭 | `T2/T4` 输入 | 对一个时间齐次对象：采样读数表的秩等于采样所见的能级数，余项永不枯竭当且仅当所见能级无穷；有限个能级的轨道必定回来，有限时长内射线矢高始终高于阈值给出维数下界，此后始终离开零推出轨道空间无穷维；仍是输入 | [@thm-appe-prony-hankel-rank]、[@rem-appe-orbit-rank-and-recurrence] |
| `H4` 复载体 $R^2=-I$ | `T3` 载体维数奇偶 | 中心含 $J$（$J^*=-J$，$J^2=-\mathbf{1}$）时，$J$ 在任一保单位 $*$-表示上的像反对称、平方为 $-I$、与全体元素对易，载体实维数为偶；中心复结构本身仍是输入（见 `H7`） | [@rem-appe-dictionary-independence] 第 3 款 |
| `H4` 奥斯特洛夫斯基估值选择 | `T3` 分岔 | 两行判据：绝对值在整数上有界当且仅当满足强三角不等式（此时三角形都等腰）；在 $\mathbb{Q}$ 上，由冻结分类，有界一行等价于某个 $\lvert\cdot\rvert_p$，无界一行等价于 $\lvert\cdot\rvert_\infty$；与 E.8.1.1 的有界判据同形，但没有对应抛物行的第三行，有界一行也不是椭圆转动所在的一行；选哪一行仍是输入 | [@rem-appe-bounded-integers-ultrametric]、[@thm-ch36-ostrowski-padic-ball-and-blind-spot] |
| `H5` 玻恩权重 | `T2` 可加性条件 | 只对只依赖两两比较的规则：$d\ge3$ 时有界、在每组正交归一基上归一且 $f(1)=1$ 就定出玻恩律；$d=2$ 时对连续规则，全效应可加性可以换成“对径归一、$f(1)=1$、层析秩最小”，也可以不要连续性而换成系综外延性（`MODEL` 下读作条款 I 用于系综）；仍是 `T2` 输入 | [@rem-appe-born-zonal-minimal-rank]、[@rem-appe-ensemble-extensionality-born] |
| `H8` 洛伦兹签名 | `T3` 分岔 | 与 `H2` 用同一张三分表，但为观察者之间的比较选另一行：在 $1+1$ 维观察者模型中（坐标变换的线性是输入），条款 III、速度读数反对称与同一条律给出含一个常数 $K$ 的族，$K$ 的符号就是矢高表的行；时间次序条件（重复同一个比较不翻转时间次序）排除椭圆行，“求异部分不是零平方”再排除抛物行；对同一个比较，正性条件与时间次序条件不能同时成立；零锥到二次型的一步由冻结命题承担 | [@rem-appe-frame-change-family]、[@rem-appe-time-order-repetition]、[@prop-appe-chebyshev-positivity-threshold]、[@rem-appe-rotor-boost-coexistence]、[@rem-appe-causal-order-linearity]、[@prop-null-cone-rigidity] |
| `H8` 第 1 层射影和乐 | 第 1 层内生 | 在 $\mathcal{Cl}_{3,0}$ 中由半比较的三点和乐给出闭式；其泡利矩阵模型中的乘积公式与返回相位已冻结 | [@rem-appe-half-comparison-holonomy]、[@thm-appe-bloch-triangle-return-phase] |
| `H8` 保单位捏合熵增 | `T2` 条件 | 纯度恰好降低丢弃的相干质量 $c$；熵增等于相对熵，且 $\Delta S\ge\frac12\lVert\rho-\mathcal{P}(\rho)\rVert_1^2\ge c$；单比特上固定 $c$ 时 $\Delta S$ 的精确范围；已知的一般上界是 $\sqrt{c}$ 的阶（秩一基底捏合的 $\ell_1$ 界已冻结），不存在线性于 $c$ 的上界；“粗粒化是保单位的捏合”仍是输入 | [@rem-appe-pinching-exact-identities]、[@rem-appe-pinching-entropy-lower]、[@prop-appe-l1-coherence-bound]、[@rem-appe-pinching-entropy-upper] |
| `H6` 双侧可逆 | `T2` 条件 | 单侧公平的亏损是投影，单侧移位作为比较值违反条款 III；但它可作为满足条款 I–IV 与正性条件的模型中的诱导演化出现，代数带忠实迹也不排除；过去完备或态空间有限维各自充分 | [@rem-appe-one-sided-fairness]、[@ex-appe-bilateral-shift-model] |
| `H6` 强连续 | `T2` 条件 | 时间齐次族上等价于矢高读数在零点连续；只要求可测不够；有限维中由此接上 [@thm-calibrated-unitary-group] | [@rem-appe-sagitta-continuity] |
| `H6` 生成元 | `T4` 输入 $H$ | 弦率趋于 $-iH$，矢高率趋于 $H^2/2$，均有显式误差；有限步速度界；在轨道张成的空间上，两个通道的轨道记录决定 $H$ 到酉等价为止，只用求同读数或只用玻恩权重都不够（二能级与三能级反例）；轨道的选取与 $H$ 在轨道外的作用仍是输入 | [@rem-appe-generator-chord-sagitta]、[@rem-appe-orbit-record-channels] |
| `H6` 吕德斯条件化 | `T2` 条件 | 吕德斯态是确定通过检验者中保真度最大者，且唯一；迹范数与迹为 $1$ 的希尔伯特—施密特距离不给出吕德斯态；所用读数仍是输入 | [@rem-appe-luders-nearest] |
| `H7` 局域层析与交换统计 | `T2` + `T3` | 参数计数 $K_d(ab)-K_d(a)K_d(b)=\frac{d(2-d)}4a(a-1)b(b-1)$；交换是矢高取 $0$ 与 $2$ 的公平对合，条款 I 去掉标签而不选扇区；一族给定对象在保留格拉姆阵到相位为止的意义下是否需要复数振幅：可比三角形填满每个圈时，当且仅当某个三点巴格曼乘积不是实数（有一个对象与其余每个对象都不正交时，这一判定已冻结），单比特上当且仅当布洛赫向量不共一个过球心的平面；在 $M_n(\mathbb{R})$、$M_n(\mathbb{C})$、$M_n(\mathbb{H})$ 的有限直和中，中心复结构等价于协变的生成元—读数词典（求异部分到求同部分的、与公平元换架对易的实线性双射），它不由条款 I–IV 与正性条件推出；$d\ge3$ 时交换回路只容许 $\pm1$ 两个特征标，平坦的比较不选其一，施温格输运基把符号写成 $4S$ 个直角旋子之积，而同类构造也给出相反符号；在条款 I–IV 与正性条件下，中心复结构和交换扇区各需输入。在有限维单块三胞模型中，若母模型点张成整个对易代数，且共同门逐因子作用，则复标量由这些条件选定 | [@rem-appe-tomography-count]、[@rem-appe-swap-sagitta]、[@rem-appe-real-realizability-return-phase]、[@prop-appe-real-rephasing-star]、[@rem-appe-generator-reading-dictionary]、[@rem-appe-dictionary-independence]、[@rem-appe-exchange-configuration-space]、[@ex-appe-berry-robbins-transport]、[@rem-appe-spin-statistics-inputs]、[@rem-appe-three-cell-scalar-contrasts] |
| `H9` 连续路径积分与平稳作用量 | `T4` 输入 | 二次作用量下 $N$ 步切片乘积在每个有限 $N$ 上精确等于驻相路径的贡献（含前因子与马斯洛夫相位），谐振子的误差是显式的 $O(N^{-2})$，时间步须落在矢高表的椭圆行；一般作用量只剩一维的显式抵消界；固定 $\hbar$ 时，连续极限在算子层面由特罗特—纳尔逊定理给出，不需要路径测度（有界变差的这种复测度不存在）；非二次势的时间切片收敛与大维数驻相是文献结果；相互作用场论仍为 `OPEN` | [@rem-appe-oscillator-time-slicing]、[@ex-appe-time-step-trichotomy]、[@rem-appe-oscillatory-cancellation-bounds]、[@rem-appe-path-integral-remaining-inputs] |

新增的两条输入是条款 IV（[@def-appe-third-point-redundancy]）与正性条件（[@rem-appe-involution-positivity]）；读数由态给出且至少有一个态时，后者等价于没有非零的零平方元素，而这一部分对态的一切读数不可见（[@rem-appe-positivity-invisible-part]）；求同读数不是实标量时，读数表的半正定另需一个正泛函。条款 IV 不必对一切三点成立：可比三角形填满每个圈就够了，而且对一切群而言这是恰好够的条件（[@rem-appe-triangle-simple-connectivity]）。条款 IV 排除一切全比较的和乐，它刻画的是第 1 层的平坦骨架；带真实曲率的第 2 层联络必须放弃它，那时 [@thm-appe-chordal-gain-potential-stability]、[@thm-appe-chordal-uniform-gain-potential] 与 [@rem-appe-near-flat-gram-bound] 给出偏离的代价。

E.8.2.2 与 E.8.2.3 不增加新的条款：`H6` 的可逆与连续两项各有一个只谈对象与读数的充分条件（过去完备、矢高读数在零点连续），条件化换成一条最优化原理，`H7` 有了一行计数公式；这些条件仍是输入。

E.8.2.4 与 E.8.3.1 同样不增加新的条款。E.8.2.4 把比较用到系综上：要推出读数表半正定，正性条件可以换成“每个对象有对立者，系综与自身的平均求同读数不为负”，后者仍容许的只有对一切求同读数不可见的抛物点对；单比特上的玻恩律可以由系综外延性推出。E.8.3.1 读一个对象的轨道：`H4` 有了可在有限步上检验的读数形式，`H6` 的 $H$ 在轨道空间上可以从两个通道的记录中读出。

E.8.3.2–E.8.3.4 为观察者之间的比较增加两条输入：时间次序条件，以及“求异部分不是零平方”（它是 [@rem-appe-positivity-invisible-part] 中那一条件在求异部分上的特例）；在 $1+1$ 维中，坐标变换的线性也仍是输入。对同一个比较，正性条件与时间次序条件不能同时成立，`H2` 与 `H8` 由此分开：两者为不同的比较选同一张表上的不同行。E.8.3.3 不改变“粗粒化是保单位的捏合”这一输入，只给它的后果定量。E.8.3.4 把 `H9` 的路径积分一项缩小为：二次作用量在有限步上精确，一般作用量只有渐近陈述，连续极限在算子层面的存在是文献结果。

E.8.3.5 不增加新的条款。`H7` 的中心复结构换成一条协变词典条件：每个求异部分配一个求同读数，对应线性、可逆且不随换架而变；在 $M_n(\mathbb{R})$、$M_n(\mathbb{C})$、$M_n(\mathbb{H})$ 的有限直和中它等价于中心复结构，并给出 `H4` 的复载体；实与四元数矩阵代数满足条款 I–IV 与正性条件而没有它。交换扇区换成配置空间基本群的一个特征标，$d\ge3$ 时只有 $\pm1$。`H4` 的估值选择换成“整数倍是否有界”。在条款 I–IV 与正性条件下，三者仍各需输入。有限维单块三胞模型增加对易代数闭合与共同门逐因子作用后，复标量由这些条件选定。 [@rem-appe-three-cell-scalar-contrasts] 在三胞模型中，与连续共同门协变的记录只剩关系胞上的一条轴，记录的强度并入无背景门的一个复数；门与这个复数仍是输入（[@rem-appe-background-free-records]）。
:::

这一节没有减少输入的总数到零，它改变的是输入的形状：在求同读数为实标量的情形，`H2` 的三项原先是关于自配对、双向量与格拉姆矩阵的三条几何陈述，现在换成两条只用比较本身就能说出口的条件。一条说第三者不改变两者之比，一条说差异的往返留下正的痕迹。
