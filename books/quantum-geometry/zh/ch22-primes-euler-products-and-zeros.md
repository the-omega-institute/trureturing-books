# 第二十二章 素数是算术的正交基：欧拉乘积与黎曼零点

> *“我总感觉量子的本质就是,两两比较,永远一致,顺序无关”*

在[第二十一章](ch21-diagonalization-and-escape.md)中，我们看到任何企图用有限潜坐标封死一切概念的系统，都会被自指对角线顺着法向顶出旧球壳，开启无穷无尽的升维阶梯。现在，让我们把目光投向人类最古老、也最纯粹的一座无穷维大厦——**自然数的乘法算术**——并追问一个直指核心的几何问题：

当我们说“两两比较、永远一致、顺序无关”时，在正整数的乘法世界 $\mathbb{N}_{\ge 1}$ 里，究竟哪些数是真正彼此独立、互不投影的**正交基向量**？

初看之下，自然数 $1, 2, 3, 4, 5, 6, \dots$ 像是一条一维长线上均匀排列的刻度。然而，一旦你从加法切换到乘法，你会发现 $6 = 2 \times 3$ 根本不是一根独立的新方向，它只是方向 $2$ 与方向 $3$ 的合成对角线；$12 = 2^2 \times 3$ 则是沿方向 $2$ 走两步、再沿方向 $3$ 走一步！根据算术基本定理（唯一素因子分解定理），每一个正整数 $n \ge 1$ 都可以唯一地分解为素数幂的乘积，并且**无论你按什么顺序把这些素因子乘起来，结果永远一致、顺序无关**：

$$
n = \prod_{p \in \mathrm{Primes}} p^{v_p(n)} \quad\Longleftrightarrow\quad \ln n = \sum_{p \in \mathrm{Primes}} v_p(n)\,\ln p.
$$

看清上面这对映射的几何结构了吗？唯一素因子分解把每一个正整数 $n$ 嵌入了以形式基向量 $\{\vv{e}_p\}_{p \in \mathrm{Primes}}$ 张成的可数无穷维**形式指数晶格** $\bigoplus_{p \in \mathrm{Primes}} \mathbb{Z}\vv{e}_p$（若赋予这组形式基向量标准正交内积 $\langle \vv{e}_p, \vv{e}_q\rangle = \delta_{pq}$，指数 $v_p(n) \in \mathbb{N}$ 就是整数 $n$ 在第 $p$ 根形式素数轴 $\vv{e}_p$ 上的非负整数坐标）；与此同时，取自然对数给出了作用在该指数晶格上的线性权重泛函 $\ln n = \sum_p v_p(n)\,\ln p$，其中不同素数的对数权重 $\ln 2, \ln 3, \ln 5, \dots$ 在有理数域 $\mathbb{Q}$ 上线性无关（[@thm-prime-log-independence]）——没有任何一根素数轴能在另一根素数轴上投下一丝一毫的有理整除影子（下文所说的“素数正交基轴”，即指这一配备了 $\mathbb{Q}$-线性无关对数权重的形式指数坐标晶格几何）。

本章将沿着这一“素数即算术正交基”的几何直觉，严格建立**狄利克雷（Dirichlet）自然数级数**与**欧拉（Euler）无穷素数乘积**在绝对收敛半平面 $\operatorname{Re}(s) > 1$ 上的机器形式化恒等式，剖析有限素数筛的“多面体截断余项”，并在严谨的认识论分层下登记经典**黎曼猜想（Riemann Hypothesis）**与狄利克雷广义黎曼猜想（GRH）的冻结 Lean 定理及其直接算术推论，同时划清其与仍保持开放的高阶 $L$ 函数猜想的界线。

::: {.figure src="ch22-overview"}
**图 22。** 本章地图：第 I 栏，横走一步乘 $2$、竖走一步乘 $3$，每个整数是素数轴上的一个格点，青色的箭头走到 $12 = 2^2 \times 3$；第 II 栏，$1$ 到 $30$ 中只用 $2, 3, 5$ 乘得出的格子是青色，其余是品红，第一个品红格是 $7$（[@ex-prime-log-orthogonality-and-sieve]）；第 III 栏，临界带 $0 < \operatorname{Re}(s) < 1$ 中央的虚线是 $\sigma = \frac{1}{2}$，前十个灰色的零点（数值结果）都落在线上，$s = 1$ 处的叉是极点。绿色标签标出 [@conj-riemann-hypothesis] 确立的全体非平凡零点定位。
:::

**同一个临界线结论，不同的证明机制**

本章的 [@conj-riemann-hypothesis] 给出经典 RH 与狄利克雷 GRH 的冻结定理。比较独立路线时，应追问**哪一个估计迫使零点定位，以及这个估计是否使用了已有 RH 证明**。检验同一份证明的不同内核增加了核验证据；压缩源码使同一论证更易阅读；两者都不自动产生新的数学机制。

下表是源码与文献比较，未新增内核验证结果。「待完成」指独立证明方法的义务，不把已证 RH 重新列为猜想。

| 路线 | 真正承担定位的数学步骤 | 证据与独立闭合义务 |
| --- | --- | --- |
| Alpöge：Stepanov／theta-lift | A「短形式」与 B「足够多形式」给出同一提升族协体积的上界，C「整形式必须长」给出下界；消去共同主项，得到单侧素数余项界，再用 Landau 判据排除零点 | 已完成的参照机制；[`grh-compact` 的固定主干源码](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean) 是这一机制的紧凑改写 |
| Masullo：泛函分析／迹公式草稿 | 比较阿代尔函数空间上的全局迹与 $S$-局部迹，并计入完整零点贡献 | [固定形式化版本 §12.5](https://github.com/mccorvie/riemann-masullo/blob/ef8ada3cd3b5ce8002f5f2d8bcbc20cec85752d7/RiemannMasullo/Ch12_TraceGeometric/Sec5.lean) 的 `traceFormula_exteriorZeros` 仍未证明；它要求带外零点项相消，边界零点也计入带外 |
| Weil 正性 | 从显式公式的素数幂、极点与无穷位项，直接证明完整允许测试类的二次型非负 | 经典判据；独立方法仍须建立算术侧正性，不能先由 RH 把零点侧写成平方和 |
| Connes | 把阿代尔类空间的正则化迹与零点联系起来；临界零点作吸收谱，可能的非临界零点作共振 | 文献中的谱实现；所需全局迹比较与测试函数域仍须核对，局部公式本身不完成 RH 证明 |
| Nyman／Burnol | 构造实际算术逼近，使整个半直线上的 $L^2$ 误差趋零，以排除零点造成的距离障碍 | 文献判据、冻结的有限距离事实与附录中的手工证书各有依据；有限 Gram 正定不提供所需趋零列 |
| de Branges／Hermite–Biehler | 为匹配实际 $\xi$ 的具体结构函数建立再生核正性 | 文献等价式与本书手工推导不提供独立的算术正性估计；抽象正定核不能替换实际 $\xi$ 核 |
| de Bruijn–Newman | 为实际向后热流直接证明 $H_0$ 零点全实，即 $\Lambda\le0$ | Rodgers–Tao 的文献定理给出 $\Lambda\ge0$；结合冻结 RH 得到 $\Lambda=0$，并未独立完成上界路线 |

这张地图连接本章的定位定理、[§31.3 的正性与热流比较](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)及姊妹卷 [《OMEGA MATH》第十五章的来源与重数分析](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes)。后者列出 Masullo 草稿版本、Connes（1999）、Burnol（2002）、Báez-Duarte（2003）、Conrey–Li 与 Rodgers–Tao（2020）的原始出处。上述比较不会把文献、草稿缺口或手工推导升级为冻结定理。

**定位之后还有两类新问题。** 对同一个 $\zeta$ 函数，单重性还要求 $\zeta'(\rho)\ne0$；两点关联研究零点间距的二点统计，完整 GUE 纲领还涉及更高阶关联。对更大的函数族，一般 Hecke、戴德金与 Artin 的零点定位仍须分别处理，Artin 全纯性是另一问题。有限阿贝尔扩张 $K/\mathbb Q$ 的戴德金函数已由狄利克雷因子分解获得定位，不能再列为未解特例（Washington，*Introduction to Cyclotomic Fields*，第 2 版，第 4 章，[10.1007/978-1-4612-1934-7](https://doi.org/10.1007/978-1-4612-1934-7)）。其余一般性前沿保持开放；一个有限矩阵或有限零点表都不自动提供这些全局结论。

- [22.1 算术正交基与因式分解消除无穷](ch22-s01-arithmetic-basis.md)
- [22.2 极点留数、狄利克雷级数与欧拉乘积的形式化恒等式](ch22-s02-dirichlet-euler-identity.md)
- [22.3 有限素数筛的“多面体截断余项”与相位共振手算](ch22-s03-finite-prime-sieves.md)
- [22.4 临界对称轴 $\sigma = 1/2$ 与黎曼猜想的认识论边界](ch22-s04-critical-line-and-rh.md)
