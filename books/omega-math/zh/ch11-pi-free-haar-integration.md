# 第十一章 三维球面无 π 阶乘哈尔积分与特征核正交性

> *“在实单位四元数群上，表面积与四个半整数伽马因子中的 $\pi$ 恰好对消。每个偶次单项式的归一化哈尔矩都能写成有限的阶乘比。”*

[第十章](ch10-peter-weyl-rational-spin-shells.md) 在有号实单位四元数群 $\mathrm{SU}(2)\cong S^3(\mathbb R)$ 上用 $D^j(q)$ 的矩阵元计算傅里叶系数。各自旋表示的迹 $\chi_j(q)=U_{2j}(c)$（$c=\operatorname{Re}(q)$）在归一化哈尔测度下构成平方可积类函数空间的标准正交基。整数自旋 $j=n$ 的特征标等于 $E_n(\kappa)$，其中 $\kappa=c^2$。对 $j=n+\tfrac12$，特征标在 $q\mapsto-q$ 时变号，而其平方是 $\kappa$ 的多项式。本章用有限阶乘公式计算多项式信号的归一化哈尔平均，包括整数自旋特征标的内积。

第 11.1 节的高斯推导把实单位三维球面的归一化哈尔矩写为阶乘比。特别地，$\mathbb E_{\mathrm{SU}(2)}[\kappa^k]=C_k/4^k$，其中 $C_k$ 是第 $k$ 个卡塔兰数。下文四条 Lean 声明在 `Omega.IntRatio.Equivalent` 下证明有理矩递推、前三个特征标的格拉姆矩阵，以及全阶均值和内积恒等式。它们的公理依赖在严格后端记录为 `[]`，在官方后端记录为 `[propext]`。

---

## 11.1 三维球面无 $\pi$ 奇迹：为何 $\pi^2$ 在维度 $3$ 上百分之百精确对消 {#sec-ch11-pi-cancellation-miracle}

让我们先用经典分析的视角解剖这个奇迹的来历，再把它彻底重写为零公理的内部代数定义。

考虑四维欧氏空间 $\mathbb{R}^4$（其单位球面正是三维三元球面 $S^3 = \{q = (w, x, y, z) \in \mathbb{R}^4 \mid w^2 + x^2 + y^2 + z^2 = 1\}$）上的四重高斯矩积分，其中 $a, b, c, d \in \mathbb{N}$ 且 $m := a + b + c + d$：

$$
I(a, b, c, d) \;:=\; \int_{\mathbb{R}^4} w^{2a} x^{2b} y^{2c} z^{2d}\,e^{-(w^2 + x^2 + y^2 + z^2)}\,dw\,dx\,dy\,dz.
$$

用两种坐标系分别计算同一个积分 $I(a, b, c, d)$，奇迹便在等号两侧当场发生。

**第一路：笛卡尔直角坐标分离变量。** 积分裂解为四枚独立的一维偶次高斯积分之积。对任意自然数 $k \in \mathbb{N}$，代换 $u = t^2$ 立即给出半整数伽马函数：

$$
\int_{-\infty}^{+\infty} t^{2k}\,e^{-t^2}\,dt \;=\; \Gamma\!\left(k + \frac{1}{2}\right) \;=\; \frac{(2k - 1)!!}{2^k}\,\Gamma\!\left(\frac{1}{2}\right) \;=\; \frac{(2k)!}{4^k\,k!}\,\sqrt{\pi}.
$$

四根坐标轴的因子相乘，四枚 $\Gamma(\frac{1}{2}) = \sqrt{\pi}$ 恰好两两凑整为完整的**二次幂 $\pi^2$**，不留半点根号：

$$
I(a, b, c, d) \;=\; \Gamma\!\left(\frac{1}{2}\right)^4 \cdot \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^{a+b+c+d}\,a!\,b!\,c!\,d!} \;=\; \pi^2 \cdot \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!}.
$$

**第二路：四维超球面极坐标分解。** 令 $q = r\,\omega$（$r > 0$，$\omega \in S^3$），体积元化为 $r^3\,dr\,d\sigma(\omega)$。记 $S^3$ 的三维超表面积为 $\sigma(S^3) = \frac{2\pi^2}{\Gamma(2)} = 2\pi^2$，归一化哈尔概率测度为 $d\mu(\omega) = \frac{d\sigma(\omega)}{2\pi^2}$。于是积分分离为径向积分与球面哈尔期望之积：

$$
I(a, b, c, d) \;=\; \left(\int_0^{\infty} r^{2m + 3}\,e^{-r^2}\,dr\right) \cdot \sigma(S^3) \cdot \mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right].
$$

对径向积分令 $u = r^2$（$r\,dr = \frac{1}{2}\,du$），得到**纯整数阶乘的伽马值**：

$$
\int_0^{\infty} r^{2m + 3}\,e^{-r^2}\,dr \;=\; \frac{1}{2}\int_0^{\infty} u^{m + 1}\,e^{-u}\,du \;=\; \frac{1}{2}\,\Gamma(m + 2) \;=\; \frac{(m + 1)!}{2}.
$$

把它乘上三维球面表面积 $\sigma(S^3) = 2\pi^2$，因子 $2$ 与 $\frac{1}{2}$ 抵消，左侧系数精确等于 $\pi^2\,(m + 1)!$！现在把两路结果划上等号：

$$
\pi^2 \cdot \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!} \;=\; \pi^2\,(m + 1)! \cdot \mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right].
$$

两边同时划去 $\pi^2$——整部调和分析中最惊心动魄的净空时刻出现了：

$$
\mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right] \;\equiv\; \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!\,(m + 1)!} \;\in\; \mathbb{Q}_+, \qquad m \;=\; a + b + c + d.
$$

本章选取经典实单位球面 $S^3\subset\mathbb R^4$。在这个维数上，矩公式有两处约消。

- **对比一维圆周 $S^1$（$n = 2$）**：虽也有 $\sigma(S^1) = 2\pi$ 与 $\Gamma(\frac{1}{2})^2 = \pi$ 对消及分母 $m!$，但 $S^1$ 是阿贝尔交换群，一切不可约表示都是一维标量，无法承载非对易三维曲率与旋转旋量；
- **对比二维球面 $S^2$（$n = 3$）**：$\Gamma(\frac{1}{2})^3 = \pi\sqrt{\pi}$ 带有无理根号，径向分母 $\Gamma(m + \frac{3}{2})$ 落在半整数阶乘之上；更根本的是，$S^2$ 因 $\chi(S^2) = 2$ 根本不是群，连群不变哈尔测度与彼得—魏尔特征标代数都不存在；
- **唯有三维球面 $S^3 \cong \mathrm{Sp}(1)$（$n = 4$）**：它是**唯一既非阿贝尔又是紧李群的球面**，同时四维坐标使 $\Gamma(\frac{1}{2})^4 = \pi^2$ 与 $\sigma(S^3) = 2\pi^2$ 无根号精确对消，且径向伽马因子 $\Gamma(m + 2) / \Gamma(2) = (m + 1)!$ 直接化为纯整数阶乘！

::: {.remark #rem-ch11-shadow-vs-intrinsic title="经典高斯推导与内生阶乘定义（文献结果与代数重构）"}
借助高斯积分与伽马函数计算球面单项式积分的经典技巧见 G. B. Folland（*Amer. Math. Monthly* **108**(5), 446–448, 2001，文献结果）。在 `OmegaMath` 的零公理体系中，上述推导扮演的是**阴影对齐验证**的角色：它向熟悉经典实分析的读者解释“为何 $\pi$ 必定消失”；而在零公理内核内部，我们根本不需要先构造 $\mathbb{R}$、$\pi$ 或勒贝格测度，而是直接把阶乘公式作为有理线性泛函的内生定义，并仅凭整数四则运算验明其齐次不变性、归一性、对称性与正交性！
:::

---

## 11.2 阶乘泛函、齐次不变性与精确有理矩递推 {#sec-ch11-intrinsic-functional-and-recurrence}

把多项式矩公式用于射影读数 $P(q)/\lVert q\rVert^{2m}$，其中 $P$ 是有理系数的 $2m$ 次齐次多项式。在实单位球面上分母等于一，由线性性可将哈尔期望逐项化为 $P$ 的单项式矩。该读数与非零齐次代表元的选取无关。

::: {.definition #def-ch11-pi-free-haar title="三维球面无 π 有理阶乘哈尔期望泛函"}
对任意非负整数四元组 $(p, q, r, s) \in \mathbb{N}^4$，记总次数 $2m = p + q + r + s$。定义零次齐次单项式 $w^p x^q y^r z^s / \lVert q\rVert^{p+q+r+s}$ 上的有理线性泛函 $\mathbb{E}_{\mathrm{SU}(2)}$：

1. 若 $p, q, r, s$ 中至少有一个为奇数，则由四坐标轴独立符号翻转对称性，定义其期望严格为 $0$；
2. 若全为偶数 $(p, q, r, s) = (2a, 2b, 2c, 2d)$ 且 $m = a + b + c + d$，则定义

   $$
   H(a, b, c, d) \;:=\; \mathbb{E}_{\mathrm{SU}(2)}\!\left[\frac{w^{2a} x^{2b} y^{2c} z^{2d}}{\lVert q\rVert^{2m}}\right] \;:=\; \frac{(2a)!\,(2b)!\,(2c)!\,(2d)!}{4^m\,a!\,b!\,c!\,d!\,(m + 1)!} \;\in\; \mathbb{Q}_+,
   $$

   并按有理数线性组合延拓至一切以 $\lVert q\rVert^{2m}$ 为分母的偶次齐次多项式比。
:::

这套纯有理定义要成为良定义的球面泛函，必须通过一道最锋利的内部一致性检验：同一有理函数写成 $\frac{P(q)}{\lVert q\rVert^{2m}}$ 与分子分母同乘 $\lVert q\rVert^2 = w^2 + x^2 + y^2 + z^2$ 写成 $\frac{(w^2 + x^2 + y^2 + z^2)P(q)}{\lVert q\rVert^{2m + 2}}$ 时，泛函给出的数值必须分毫不差地相等！

用不到三行纯整数阶乘约分，就能不借任何积分或极限将其证毕。对任意 $(a, b, c, d) \in \mathbb{N}^4$（$m = a + b + c + d$），将 $a$ 递增 $1$ 后阶乘比值立得：

$$
\frac{H(a + 1, b, c, d)}{H(a, b, c, d)} \;=\; \frac{(2a + 2)(2a + 1)}{4\,(a + 1)\,(m + 2)} \;=\; \frac{2a + 1}{2\,(m + 2)}.
$$

由于公式对四枚坐标完全对称，将四项分子直接相加：

$$
\frac{H(a + 1, b, c, d) + H(a, b + 1, c, d) + H(a, b, c + 1, d) + H(a, b, c, d + 1)}{H(a, b, c, d)} \;=\; \frac{(2a + 1) + (2b + 1) + (2c + 1) + (2d + 1)}{2\,(m + 2)} \;=\; \frac{2m + 4}{2\,(m + 2)} \;\equiv\; 1.
$$

这一行恒等式堪称零公理代数之玉：**无需面积微元、无需极坐标雅可比行列式，单纯凭 $(2a + 1) + (2b + 1) + (2c + 1) + (2d + 1) = 2(m + 2)$ 这条小学加法，就证明了 $H(a, b, c, d)$ 在球面关系 $w^2 + x^2 + y^2 + z^2 = \lVert q\rVert^2$ 下严格良定义，且自然满足归一化 $H(0, 0, 0, 0) = 1$**。作为顺手交叉检验，取二次幂展开 $(w^2 + x^2 + y^2 + z^2)^2$ 的四项纯四次方与十二项交叉平方项：由 $H(2, 0, 0, 0) = \frac{4!}{4^2 \cdot 2! \cdot 3!} = \frac{1}{8}$ 与 $H(1, 1, 0, 0) = \frac{2! \cdot 2!}{4^2 \cdot 1! \cdot 1! \cdot 3!} = \frac{1}{24}$，立即核对 $4 \times \frac{1}{8} + 12 \times \frac{1}{24} = \frac{1}{2} + \frac{1}{2} = 1$。

现在把上述步进比值特化到保真度 $\kappa = w^2 / \lVert q\rVert^2$ 的纯幂次，即令 $a = k$、$b = c = d = 0$（于是 $m = k$），记第 $k$ 阶无 $\pi$ 标量矩为 $\mathbb{E}_{\mathrm{SU}(2)}[\kappa^k] = H(k, 0, 0, 0) = \frac{(2k)!}{4^k\,k!\,(k + 1)!}$（零阶初值由定义立得 $\mathbb{E}_{\mathrm{SU}(2)}[\kappa^0] = 1$）。相邻两阶有理矩之间的精确阶乘比递推律已在 `OmegaInit` 与 `OmegaMath` 的严格后端上对一切自然数 $k \in \mathbb{N}$ 严格证成：

::: {.theorem #thm-ch11-haar-kappa-moment-succ title="三维球面无 π 标量保真度矩的阶乘递推律" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.haarKappaMoment_succ"}
对 $k\in\mathbb N$，`haarKappaMoment k` 表示 $(2k)!/(4^k k!(k+1)!)$，`haarKappaStep k` 表示 $(2k+1)/(2(k+2))$。在 `Omega.IntRatio.Equivalent` 下有递推式

$$
\operatorname{haarKappaMoment}(k+1)\;\equiv\;\operatorname{haarKappaMoment}(k)\cdot\operatorname{haarKappaStep}(k).
$$
:::

::: {.proof}
按阶乘递推展开左端：分子为 $(2k + 2)! = 2(k + 1)(2k + 1)(2k)!$，严格正分母为 $4^{k + 1}(k + 1)!(k + 2)! = 4(k + 1)(k + 2)\cdot 4^k\,k!\,(k + 1)!$。右端两分数相乘给出分子 $(2k)!(2k + 1)$ 与严格正分母 $2(k + 2)\cdot 4^k\,k!\,(k + 1)!$。由于 $4(k + 1)(k + 2) = 2(k + 1)\cdot 2(k + 2)$，两端在 `Omega.IntRatio.Equivalent` 下交叉相乘得到完全相同的自然数乘积，全程不依赖实数或任何公理。完整证明由 Lean 内核检查。
:::

展开封闭式更藏着一颗意想不到的组合明珠：

$$
\mathbb{E}_{\mathrm{SU}(2)}\!\left[\kappa^k\right] \;=\; H(k, 0, 0, 0) \;=\; \frac{(2k)!}{4^k\,k!\,(k + 1)!} \;=\; \frac{1}{4^k}\,\frac{1}{k + 1}\binom{2k}{k} \;=\; \frac{C_k}{4^k},
$$

其中 $C_k = 1, 1, 2, 5, 14, 42, \dots$ 正是组合数学中大名鼎鼎的**第 $k$ 个卡塔兰数（Catalan number）**！从经典阴影回望，这一巧合并非偶然：$\mathrm{SU}(2)$ 上共轭类关于半角 $\phi$ 的外尔积分权重正是 $\frac{2}{\pi}\sin^2\phi\,d\phi$，映到 $c = \cos\phi \in [-1, 1]$ 上恰好化为维格纳半圆律 $\frac{2}{\pi}\sqrt{1 - c^2}\,dc$，而半圆律的第 $2k$ 阶矩历来就是 $C_k / 4^k$。但在 `OmegaMath` 中，我们彻底抛弃了半圆积分和 $\pi$，仅靠一步乘以 $\frac{2k+1}{2(k+2)}$ 便生成全部精确矩：

| 阶数 $k$ | 卡塔兰数 $C_k$ | 递推倍率 $\frac{2k - 1}{2(k + 1)}$ | 精确有理矩 $\mathbb{E}_{\mathrm{SU}(2)}[\kappa^k] = C_k / 4^k$ |
| ---: | ---: | ---: | ---: |
| $0$ | $1$ | — | $1$ |
| $1$ | $1$ | $1/4$ | $1/4$ |
| $2$ | $2$ | $1/2$ | $1/8$ |
| $3$ | $5$ | $5/8$ | $5/64$ |
| $4$ | $14$ | $7/10$ | $7/128$ |
| $5$ | $42$ | $3/4$ | $21/512$ |

::: {.figure src="ch11-haar-shells"}
**无 π 的矩给出特征标的哈尔正交归一性。** 左图的青色标记给出五个精确分数。右图画出三个特征标，并标出其哈尔内积。
:::

---

## 11.3 纯有理正交归一性：彼得—魏尔特征核的精确对账 {#sec-ch11-peter-weyl-orthonormality}

拿到由 [@thm-ch11-haar-kappa-moment-succ] 与初值 $\mathbb{E}[\kappa^0] = 1$ 生成的五个精确有理分数 $\mathbb{E}[\kappa^0] = 1$ 到 $\mathbb{E}[\kappa^4] = \frac{7}{128}$ 之后，最痛快的一刻来了：不需要任何三角函数积化和差公式，不需要任何分部积分，甚至不需要知道 $\pi \approx 3.14159$，我们在关于 $\kappa$ 的多项式上定义无 $\pi$ 球面有理内积

$$
\langle f, g\rangle_{\mathrm{SU}(2)} \;:=\; \operatorname{haarInner}(f, g) \;:=\; \mathbb{E}_{\mathrm{SU}(2)}\!\bigl[f(\kappa)\,g(\kappa)\bigr].
$$

在登顶全阶普遍定理之前，先看最透明的低阶具体锚点：在 `OmegaInit` 与 `OmegaMath` 的严格后端上，[第十章](ch10-peter-weyl-rational-spin-shells.md)的前三座核心整数自旋壳特征标 $\chi_0(\kappa) = 1$、$\chi_1(\kappa) = 4\kappa - 1$ 与 $\chi_2(\kappa) = 16\kappa^2 - 12\kappa + 1$ 立刻被证成精确标准正交系：

::: {.theorem #thm-ch11-peter-weyl-chi012-orthonormal title="前三阶偶次彼得—魏尔特征核的哈尔正交归一性" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.peter_weyl_chi012_orthonormal"}
记 $H_{ij}=\operatorname{haarInner}(\chi_i,\chi_j)$ 为系数表 $\chi_0,\chi_1,\chi_2$ 的有理配对。在 `Omega.IntRatio.Equivalent` 下，六个矩阵元满足

$$
\begin{aligned}
H_{00} &\equiv 1, & H_{01} &\equiv 0, & H_{02} &\equiv 0, \\
H_{11} &\equiv 1, & H_{12} &\equiv 0, & H_{22} &\equiv 1.
\end{aligned}
$$
:::

::: {.proof}
将六组多项式乘积 $\chi_i(\kappa)\chi_j(\kappa)$（$0 \le i \le j \le 2$）分别展开为次数不超过 $4$ 的整系数多项式，由 `haarInner` 的线性性逐项代入由 [@thm-ch11-haar-kappa-moment-succ] 与 $\mathbb{E}[\kappa^0] = 1$ 给出的五枚精确矩 $1, \frac{1}{4}, \frac{1}{8}, \frac{5}{64}, \frac{7}{128}$（完整逐项展开见下述 [@ex-ch11-orthonormality-hand-ledger]）。全部六项在 `Omega.IntRatio.Equivalent` 下经纯整数交叉相乘化简后，三条对角项等价于 $1$、三条非对角项等价于 $0$，全程零 $\pi$、零实数、零公理。完整证明由 Lean 内核检查。
:::

::: {.example #ex-ch11-rational-five-node-completion title="模方为七的球面上，五个有理节点的精确求积"}
**书面推导（ARGUED）。** 能否保留一个预先指定的四元数，并用有限个有理点重现前三个整数自旋特征标的格拉姆矩阵？在模方为 $7$ 的球面上，令 $w$ 为标量坐标，$x=4w^2=28\kappa$。记 $v_7$ 为有理数的 $7$ 进赋值。当指定的有理点满足 $v_7(w)\le 0$ 时，允许有理权重带符号的求积规则至少需要五个节点。以下四个点可补全每一个这样的指定点（四元组的第一项为标量坐标）。

$$
\begin{gathered}
\frac{(70,23,17,13)}{29},\quad \frac{(77,43,37,31)}{38},\\
\frac{(14,25,23,15)}{15},\quad \frac{(35,31,29,19)}{22}.
\end{gathered}
$$

五个特征标乘积 $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ 的次数依次为 $0,1,2,3,4$，故匹配格拉姆矩阵等价于精确匹配这五阶矩 $L(X^k)=7^k C_k$，其中 $C_0,\ldots,C_4=1,1,2,5,14$。若节点至多四个，取以这些节点的 $x$ 值为根的首一四次多项式，必要时补零根。其求积值为零。在它的哈尔均值展开式中，未选根的项有赋值 $5$，选取非空的一组非零根 $J$ 所对应的项有赋值 $4+\sum_{j\in J}(v_7(x_j)-1)$。非零的 $x_j$ 都是平方数，赋值为偶数，且指定节点的赋值非正。恰好选取全部非正赋值的根时得到唯一的最低赋值，至多为 $3$。因此哈尔均值非零。

四个补充点的模方均为 $7$，其 $x_i=49y_i$ 满足 $y_i\equiv1,4,9,16\pmod{49}$，所以五个节点两两不同。将四次拉格朗日基多项式代入哈尔泛函，即得各点的有理权重 $\lambda_i=L(\prod_{j\ne i}(X-x_j))/\prod_{j\ne i}(x_i-x_j)$。令 $s=v_7(x)$ 表示指定节点的赋值。其权重分子的赋值为 $5$，因为除以 $7^5$ 后模 $7$ 的余数为 $2-5(1+4+9+16)\equiv6$。补充权重的分子各有一个非正赋值的根，故赋值均为 $s+3$。分母的赋值依次为 $4s,s+6,s+6,s+7,s+7$，其中额外的一次因子 $7$ 来自最后两个 $y_i$ 之差。这给出五个非零权重的赋值 $(5-4s,-3,-3,-4,-4)$。 [五点构造的证明与有理矩复算](https://github.com/the-omega-institute/trureturing-books/pull/3607#issuecomment-7254774548)
:::

下面把 [@thm-ch11-peter-weyl-chi012-orthonormal] 的六组有理展开连同半整数壳归一化摊开在纸面上逐项核对：

::: {.example #ex-ch11-orthonormality-hand-ledger title="零误差手算对账：$\chi_0, \chi_1, \chi_2$ 与半整数平方核的无 π 正交归一性"}
将 $\mathbb{E}[\kappa^0] = 1,\; \mathbb{E}[\kappa^1] = \frac{1}{4},\; \mathbb{E}[\kappa^2] = \frac{1}{8},\; \mathbb{E}[\kappa^3] = \frac{5}{64},\; \mathbb{E}[\kappa^4] = \frac{7}{128}$ 逐项代入各项多项式展开：

1. **零阶单极壳自范数 $\langle \chi_0, \chi_0\rangle$**：

   $$
   \langle \chi_0, \chi_0\rangle \;=\; \mathbb{E}[1] \;=\; 1.
   $$

2. **零阶与一阶伴随壳正交 $\langle \chi_0, \chi_1\rangle$**：

   $$
   \langle \chi_0, \chi_1\rangle \;=\; \mathbb{E}[4\kappa - 1] \;=\; 4 \cdot \frac{1}{4} - 1 \;=\; 1 - 1 \;=\; 0.
   $$

3. **零阶与二阶四极壳正交 $\langle \chi_0, \chi_2\rangle$**：

   $$
   \langle \chi_0, \chi_2\rangle \;=\; \mathbb{E}[16\kappa^2 - 12\kappa + 1] \;=\; 16 \cdot \frac{1}{8} - 12 \cdot \frac{1}{4} + 1 \;=\; 2 - 3 + 1 \;=\; 0.
   $$

4. **一阶伴随壳自范数 $\langle \chi_1, \chi_1\rangle$**：展开 $(4\kappa - 1)^2 = 16\kappa^2 - 8\kappa + 1$，得

   $$
   \langle \chi_1, \chi_1\rangle \;=\; 16 \cdot \frac{1}{8} - 8 \cdot \frac{1}{4} + 1 \;=\; 2 - 2 + 1 \;=\; 1.
   $$

5. **一阶与二阶壳正交 $\langle \chi_1, \chi_2\rangle$**：展开 $(4\kappa - 1)(16\kappa^2 - 12\kappa + 1) = 64\kappa^3 - 64\kappa^2 + 16\kappa - 1$，得

   $$
   \langle \chi_1, \chi_2\rangle \;=\; 64 \cdot \frac{5}{64} - 64 \cdot \frac{1}{8} + 16 \cdot \frac{1}{4} - 1 \;=\; 5 - 8 + 4 - 1 \;=\; 0.
   $$

6. **二阶四极壳自范数 $\langle \chi_2, \chi_2\rangle$**：展开 $(16\kappa^2 - 12\kappa + 1)^2 = 256\kappa^4 - 384\kappa^3 + 176\kappa^2 - 24\kappa + 1$，得

   $$
   \langle \chi_2, \chi_2\rangle \;=\; 256 \cdot \frac{7}{128} - 384 \cdot \frac{5}{64} + 176 \cdot \frac{1}{8} - 24 \cdot \frac{1}{4} + 1 \;=\; 14 - 30 + 22 - 6 + 1 \;=\; 1.
   $$

所有分母竟然在乘上多项式系数后统统化为整数！这三座壳层的格拉姆矩阵精确等于三阶单位阵：

$$
\bigl(\langle \chi_i, \chi_j\rangle_{\mathrm{SU}(2)}\bigr)_{i, j \in \{0, 1, 2\}} \;=\; \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} \;=\; I_3.
$$

连半整数自旋壳的归一化也可一步验明：$\mathbb{E}[\chi_{1/2}^2] = \mathbb{E}[4\kappa] = 4 \cdot \frac{1}{4} = 1$，而 $\mathbb{E}[\chi_{3/2}^2] = \mathbb{E}[64\kappa^3 - 64\kappa^2 + 16\kappa] = 5 - 8 + 4 = 1$！同时，因为任意奇数次单项式期望为零，整数壳与半整数壳的交叉内积 $\langle \chi_m, \chi_{n + 1/2}\rangle$ 亦恒等于 $0$。
:::

::: {.example #ex-ch11-two-adic-five-node-completion title="模八障碍强制使用五个有理节点"}
固定一个平方范数为 $7$ 的有理四元数，其标量坐标 $w$ 是某个分子、分母均为奇数的分数的两倍。令 $x=4w^2=28\kappa$。要再现 $\chi_0,\chi_1,\chi_2$ 的格拉姆矩阵，任何含该指定四元数的有理求积公式都至少需要五个节点，权重允许取负。对这一类指定点，同一组四个有理四元数即可补足。

五个特征标乘积 $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ 的次数依次为零至四。对它们求积精确，等价于在变量 $X=28\kappa$ 中再现哈尔矩 $L(X^j)=7^j C_j$，其中 $C_0,\ldots,C_4=1,1,2,5,14$。把该球面上任一有理四元数写成既约公分母形式。若公分母为奇数，则 $x$ 模 $8$ 为 $0$ 或 $4$。若公分母为偶数，则范数方程模 $4$ 与既约条件一起推出四个分子均为奇数。再将方程模 $8$ 化简，公分母恰为某个奇数的两倍，故 $x$ 模 $8$ 为 $1$。

若求积公式至多含四个不同的 $x$ 值，则取以这些值为根的首一多项式，必要时补乘因子 $X$ 至四次。此四次多项式在求积节点上为零，故其哈尔均值也必须为零。设 $e_j$ 为根的基本对称和，则均值为 $33614-1715e_1+98e_2-7e_3+e_4$。设 $k$ 为模 $8$ 等于 $1$ 的根数，$u$ 为其余根的剩余类之和。来自 $\{0,4\}$ 的任意两个剩余类相乘均为零，故 $k=0,1,2,3,4$ 时，均值模 $8$ 依次为 $6+5u,\ 3+7u,\ 2+2u,\ 4+7u,\ 3$。只有 $k=3$ 且 $u=4$ 时均值为零。指定节点的 $x$ 模 $8$ 为 $0$，故四节点公式不可能成立。

取四个补充四元数

$$
(1,5,1,1)/2,\quad (1,2,1,1),\quad (3,3,3,1)/2,\quad (5,1,1,1)/2,
$$

对应 $x=1,4,9,25$。节点 $x_i$ 的权重为 $L\bigl(\prod_{j\ne i}(X-x_j)\bigr)/\prod_{j\ne i}(x_i-x_j)$。对四次拉格朗日基多项式施以 $L$ 即得所需精确性。指定节点处的权重分子为 $-2096=-16\cdot131$，分母的 $2$ 进赋值为 $2$。节点 $4$ 处的分子模 $8$ 为 $4$，分母的赋值为 $2$。三个奇数节点处的分子模 $8$ 均为 $2$，分母的赋值按 $1,9,25$ 的顺序为 $6,7,7$。因此各权重均非零，按 $x,1,4,9,25$ 排列的赋值为 $(2,-5,0,-6,-6)$。

对指定点 $(14,25,23,15)/15$，同一代数矩泛函在 $\mathbb Q_7$ 上只需四个节点即可实现。在变量 $y=x/49$ 中，取 $16/225,1,15,5361/11525$。这四个值模 $49$ 互异，模 $7$ 均为非零平方剩余，且其基本对称和满足 $2-5e_1+14e_2-49e_3+343e_4=0$。对每个补充的 $y$，四元数 $(7\sqrt y,6,4,\sqrt{-24-49y})/2$ 在 $\mathbb Q_7$ 上存在，平方范数为 $7$。对三次拉格朗日基多项式施以 $L$ 得到权重，再由四次恒等式将精确性扩展到四次。每个权重的分子均非零，因为其首项矩 $5/7^3$ 的 $7$ 进赋值严格低于其余各项。
:::

固定范数后，还可以同时指定两个节点，并问四节点公式何时存在。

::: {.example #ex-ch11-two-adic-two-prescriptions title="模方为七时的双预定节点求积"}
**手工推导。** 在 $\mathbb Q_2$ 上取 $w^2+a^2+b^2+c^2=7$，置 $x=4w^2=28\kappa$。指定两个标量平方不同的四元数，用四个不同的 $x$ 节点和非零权重重现自旋 $0,1,2$ 的格拉姆矩阵，当且仅当两个标量的赋值都属于 $\{-1,0\}$，且至少一个为 $-1$。此处把有理多项式泛函线性扩张到 $\mathbb Q_2$。由特征标乘积中依次出现的零至四次多项式，格拉姆条件等价于重现矩 $(1,7,98,1715,33614)$。

若有坐标非整，将全部坐标乘以 $2^m$，其中 $-m<0$ 是最小赋值。模四的平方和迫使四个缩放坐标全为单位，模八的平方和为四，故 $m=1$，从而 $x\equiv1\pmod8$。若各坐标均整，奇标量给出 $x\equiv4\pmod{32}$，偶标量给出 $x\equiv0\pmod8$。将四节点支撑多项式按根的初等对称式 $e_j$ 展开，矩泛函 $L$ 对它的值必须为 $33614-1715e_1+98e_2-7e_3+e_4=0$。设其中有 $k$ 个根模八余一，其余根的余数之和为 $s$。对 $k=0,1,2,3,4$，该式模八依次为 $6+5s,3+7s,2+2s,4+7s,3$，唯一可行的余数多重集是 $\{1,1,1,4\}$。不足四个节点时乘以若干个 $X$ 补成四次，也会因引入余数零而被排除。

对两个合格的预定值 $p,q$，令 $R=(X-p)(X-q)$，取 $(E,D,H)=(L(R),L(XR),L(X^2R))$。若第三个节点为 $t$，方程 $L(R(X-t)(X-u))=0$ 给出 $u=(H-Dt)/(D-Et)$。选 $t$ 使前三个值中有一个模 $32$ 余四，另两个模八余一。此时分母模四余二。分子减去分母等于 $L(R(X-t)(X-1))$。把偶值换成四，再把两个奇值换成一，所得改变量均为十六的倍数，因为每次改变奇值时所乘的三次式收缩为偶数。于是差值模十六等于 $L((X-4)(X-1)^3)=22992$ 的余数零，故 $u\equiv1\pmod8$。

若 $p,q$ 都是奇值，就从 $4,36,100$ 中选 $t$。行列式 $D^2-EH$ 模八余二，故分式是单射，最多两次使 $u$ 与预定值重合。若一个预定值为偶，便从 $1,9,17,25,33$ 中选 $t$。此时行列式模八余四，$t$ 或 $u$ 与预定奇值重合各排除至多一个选择，二次方程 $u=t$ 至多再排除两个，因为 $E$ 为奇数。

每个新增奇值 $r$ 由 $(\sqrt r,1,1,\sqrt{26-r})/2$ 实现。三个偶试值分别由 $(w,2,1,\sqrt{2-w^2})$ 在 $w=1,3,5$ 时实现。所需平方根的被开方数都是模八余一的单位，因此平方根均存在。权重取各节点三次拉格朗日基多项式的 $L$ 值。未归一化的分子在偶节点处模四余一，在奇节点处模四余二，故权重皆非零。支撑多项式的收缩为零，把插值的精确性从三次延伸到四次。例如，预定值 $1,9$ 可补成 $4,7077/325$，而两个偶预定值 $4,36$ 无法补成四节点规则。
:::

阶乘矩泛函将常值特征标映至一，将所有正阶偶次特征标映至零。第 11.1 节的高斯推导将这一有理泛函的取值与实球面的归一化哈尔均值对应。

::: {.theorem #thm-ch11-haar-even-char-expectation title="全阶偶次特征标的无 π 哈尔期望归零律" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation"}
对每个 $r\in\mathbb N$，`evenCharPoly r` 是 [@thm-ch10-even-char-product-sum] 中 $E_r$ 的系数表。泛函 `haarKappaPoly` 按 `haarKappaMoment k` 加权各个 $k$ 次系数。`zeroDelta r` 在 $r=0$ 时取一，其余取零。声明给出下列 `Omega.IntRatio.Equivalent` 恒等式。

$$
\operatorname{haarKappaPoly}(\operatorname{evenCharPoly}\;r)\;\equiv\;\operatorname{zeroDelta}(r).
$$
:::

::: {.proof}
证明不局限于 $j = 0$ 轴线，而是对一切平移幂次 $j \in \mathbb{N}$ 与特征阶数 $r \in \mathbb{N}$ 同步建立精确移位混合矩封闭表（`MomentTable.expected j r`）：

$$
\operatorname{haarKappaPoly}\!\left(\kappa^j E_r\right) \;\equiv\; \operatorname{haarKappaMoment}(j) \cdot \frac{(2r + 1)\,\prod_{k = 0}^{r - 1}(j - k)}{\prod_{k = 0}^{r - 1}(j + k + 2)},
$$

其中 $r = 0$ 时分子分母空乘积均取 $1$。对 $r$ 施以相邻双阶归纳（对全部 $j$ 同步量化）：基步 $r = 0$ 平凡成立，基步 $r = 1$ 由 `haarKappaPoly` 线性性与标量矩递推律 [@thm-ch11-haar-kappa-moment-succ] 将 $4\,\mathbb{E}[\kappa^{j+1}] - \mathbb{E}[\kappa^j]$ 化为 $\mathbb{E}[\kappa^j]\cdot\frac{3j}{j+2}$；归纳步把递推式 $E_{r+2}(\kappa) = (4\kappa - 2)E_{r+1}(\kappa) - E_r(\kappa)$ 代入移位积分，再次借 [@thm-ch11-haar-kappa-moment-succ] 将 $4\,\mathbb{E}[\kappa^{j+1}]$ 吸收回 $\mathbb{E}[\kappa^j]$，通分至公共上升阶乘 $\prod_{k = 0}^{r + 1}(j + k + 2)$ 后化为关于 $(j, r, \prod_{k = 0}^{r - 1}(j - k))$ 的有限整系数多项式恒等式。最后令 $j = 0$：$r = 0$ 处给出 $\mathbb{E}[\kappa^0] \equiv 1$，而对一切 $r \ge 1$，下降阶乘 $\prod_{k = 0}^{r - 1}(0 - k)$ 含首因子 $0$，使分子恒等归零。完整证明由 Lean 内核检查。
:::

将[第十章](ch10-peter-weyl-rational-spin-shells.md)的乘积律 [@thm-ch10-even-char-product-sum] 与 [@thm-ch11-haar-even-char-expectation] 结合，可得有理内积公式。根据第 11.1 节，其对应的实哈尔内积为 $\langle E_m,E_n\rangle_{\mathrm{SU}(2)}=\delta_{mn}$。

::: {.theorem #thm-ch11-all-degree-peter-weyl-orthonormal title="全阶偶次彼得—魏尔特征核的哈尔正交归一性" lean="D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.all_degree_peter_weyl_orthonormal"}
有理配对 `haarInner` 将 `haarKappaPoly` 应用于两个系数表的乘积。对 $m,n\in\mathbb N$，`degreeDelta m n` 在 $m=n$ 时取一，其余取零。声明给出下列 `Omega.IntRatio.Equivalent` 恒等式。

$$
\operatorname{haarInner}(\operatorname{evenCharPoly}\;m,\operatorname{evenCharPoly}\;n)\;\equiv\;\operatorname{degreeDelta}(m,n).
$$
:::

::: {.proof}
由 [@thm-ch10-even-char-product-sum]（`Characters.product m n` 与 `Poly.ratios_mul`）以及 `haarKappaPoly` 在逐项相等系数表（含尾部补零）下的良定义性（`Integration.integral_congr`），乘积内积 $\operatorname{haarInner}(E_m,E_n)$ 化归为有限闭区间和 $\sum_{r = \lvert m - n\rvert}^{m + n} E_r(\kappa)$ 的无 $\pi$ 哈尔期望。对求和跨度归纳并反复运用 `haarKappaPoly` 的可加性与 [@thm-ch11-haar-even-char-expectation]，所有满足 $r \ge 1$ 的项悉数归零，仅存下端点指示量 $\delta_{\lvert m - n\rvert, 0} = \delta_{m, n}$（因指标 $r = 0$ 落入 $[\lvert m - n\rvert, m + n]$ 当且仅当 $\lvert m - n\rvert = 0$，即 $m = n$）。完整证明由 Lean 内核检查。
:::

至此，[@thm-ch11-peter-weyl-chi012-orthonormal] 的三阶正交格拉姆矩阵 $I_3$ 被无缝纳入 [@thm-ch11-all-degree-peter-weyl-orthonormal] 覆盖全部 $m, n \in \mathbb{N}$ 的零公理全谱定理中，全程不依赖实数、极限或半个 $\pi$。（从组合直觉旁观，把 $\mathbb{E}[\kappa^k] = \frac{1}{4^k(k + 1)}\binom{2k}{k}$ 代入 $E_r(\kappa) = \sum_{k = 0}^{r} (-1)^{r - k}\binom{r + k}{2k} 4^k \kappa^k$ 也会看见 $4^k$ 与 $4^{-k}$ 彻底对消，留下 $r$ 次多项式 $\binom{r + x}{r}$ 的 $(r + 1)$ 阶前向差分，恰与上述内核移位矩表互为映照。）同理，回到[第十章](ch10-peter-weyl-rational-spin-shells.md)的 $5d^8$ 四极张量 $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \diag(-\frac{4}{7}, -\frac{4}{7}, +\frac{8}{7})$：在旋转作用 $\operatorname{Ad}(q)\,\mathbf{Q}\,\operatorname{Ad}(q)^\top$ 下，旋转矩阵元的二次积展开为 $(w, x, y, z)$ 的四次齐次多项式除以 $\lVert q\rVert^4$；代入 $H(2,0,0,0) = \frac{1}{8}$、$H(1,1,0,0) = \frac{1}{24}$ 与奇次项归零，旋转平均直接坍缩为 $\frac{1}{3}(\Tr \mathbf{Q})\,I_3 = \mathbf{0}_{3\times 3}$，全程不借半个 $\pi$。

::: {.film src="averages-without-pi"}
**同一个四维高斯积分算两遍，两边恰好都带着 $\pi^2$；划掉它只剩阶乘比，各阶整数自旋特征标由此精确正交归一（2 分 51 秒）。** 紫色“论证”标签下，逐轴分离给出四个 $\sqrt{\pi}$，极坐标给出 $\frac{(m+1)!}{2}$ 乘面积 $2\pi^2$，两边的 $\pi^2$ 被琥珀色斜线划去；这是第 11.1 节的经典推导（文献结果），与圆周、二维球面的三栏对比同属论证，球面图为示意。青色“屏幕计算”标签下，阶乘比 $H(a,b,c,d)$ 直接作为定义：在 $(1,0,0,0)$ 处四段步进比 $\frac12+\frac16+\frac16+\frac16=1$，十六块瓷砖给出 $4\times\frac18+12\times\frac1{24}=1$；$\kappa$ 的矩阶梯 $1,\frac14,\frac18,\frac5{64},\frac7{128},\frac{21}{512}$ 乘以 $4^k$ 即卡塔兰数 $1,1,2,5,14,42$。绿色 LEAN ✓ 标签对应 [@thm-ch11-haar-kappa-moment-succ] 的步进递推、[@thm-ch11-peter-weyl-chi012-orthonormal] 的 $3\times 3$ 单位格拉姆表（账本中的 $5-8+4-1=0$ 与 $14-30+22-6+1=1$ 为屏幕计算）、[@thm-ch11-haar-even-char-expectation] 的“正阶偶次特征标平均为零”、第十章的乘积律与 [@thm-ch11-all-degree-peter-weyl-orthonormal]；$(m,n)=(2,3)$ 与 $(3,3)$ 两串的平均为屏幕计算。片尾仍会挤进来的 $\sqrt2$、$2\sqrt2$、$\sqrt5$ 以及第十二章的分数对属论证。
:::

::: {.example #ex-ch11-two-adic-cutoff title="模方为七时，预定节点的二进求积下界"}
把有理哈尔矩泛函的系数域扩张到 $\mathbb Q_2$，并在模方为 $7$ 的四元数球面上预定一个四元数。记其标量坐标为 $w$，令 $x=4w^2=28\kappa$。若 $v_2(w)=-1$ 或 $0$，精确再现 [@thm-ch11-peter-weyl-chi012-orthonormal] 的格拉姆矩阵最少需要四个节点。若 $v_2(w)=1$，则最少需要五个。权重取 $\mathbb Q_2$ 中的非零数，节点按不同的 $x$ 值计数。

记 $L$ 为 $x$ 的矩泛函，由阶乘公式得到 $L(1),\ldots,L(X^4)=1,7,98,1715,33614$。五个乘积 $\chi_0^2,\chi_0\chi_1,\chi_0\chi_2,\chi_1\chi_2,\chi_2^2$ 的次数依次为零到四，因而矩的精确性等价于格拉姆矩阵的精确性。

若有坐标的二进赋值为负，就将所有坐标同乘 $2^m$，使它们都成为二进整数且至少有一个为奇数。缩放后的四个平方之和为 $7\cdot4^m$。模四迫使四个坐标全为奇数，模八再迫使 $m=1$，故 $x\equiv1\pmod8$。若坐标本来都是整数，则奇数 $w$ 给出 $x\equiv4\pmod{32}$，而 $w\in4\mathbb Z_2$ 会要求三个平方模八之和为七，这是不可能的。余下的 $v_2(w)=1$ 给出 $x\equiv0\pmod{16}$。

至多四个节点时，将根表用零补足四项，取以它们为根的首一四次多项式 $P$。求积精确要求 $L(P)=0$。设 $k$ 是模八余一的根的个数，$u$ 是其余根的余数之和。展开 $P$ 后，$L(P)$ 模八在 $k=0,1,2,3,4$ 时依次为 $6+5u$、$3+7u$、$2+2u$、$4+7u$、$3$。唯一可行的余数组合是 $(1,1,1,4)$，因此三个节点总不够，含模八余零节点的四节点求积也不可能。

为补全四节点，写 $d\equiv4\pmod{32}$，$A,B,C\equiv1\pmod8$。预定值若为 $d$，取 $A=1$。预定值若为 $A$，取 $d=4$。令 $R=(X-d)(X-A)$，并置 $E=L(R)$、$D=L(XR)$、$H=L(X^2R)$。方程 $L(P)=0$ 由 $C=(H-DB)/(D-EB)$ 解出。模四有 $D-EB\equiv2$。分子与分母之差为 $L(R(X-B)(X-1))$。在此式中把 $d$ 换成 $4$，再把 $A,B$ 换成 $1$，每一步的改变量均被 $16$ 整除。后两步的改变量含有 $8$ 的因子，其余因子是偶数的三次矩缩并。替换后的值 $L((X-4)(X-1)^3)=22992$ 可被 $16$ 整除，故 $C\equiv1\pmod8$。

由于 $(E,D,H)\equiv(3,5,7)\pmod8$，有 $D^2-EH\equiv4\pmod8$。因此 $C$ 是 $B$ 的单射分式线性函数。$B=A$ 至多排除一个选择，$C=A$ 至多排除一个，$C=B$ 至多排除两个，所以 $1,9,17,25,33$ 中至少有一个可作 $B$。每个奇数补充节点 $r$ 都可取四元数 $(\sqrt r,1,1,\sqrt{26-r})/2$，因为两个被开方数都是模八余一的二进单位。补充节点 $d=4$ 由 $(1,2,1,1)$ 实现。

取四个三次拉格朗日基多项式的 $L$ 值为权重。删去偶数节点后，余下三个根对应的首一三次多项式的 $L$ 值模四余一。删去任一奇数节点时，该值模四余二。因此四个权重均非零。由 $L(P)=0$，用 $P$ 作多项式除法即可把精确性从三次扩展到四次。

若 $v_2(w)=1$，用 $x,1,4,9,25$ 五个节点。后四个分别由 $(1,5,1,1)/2$、$(1,2,1,1)$、$(3,3,3,1)/2$、$(5,1,1,1)/2$ 实现。四次拉格朗日基多项式给出精确权重。它们的分子按节点顺序分别为 $-2096$ 和模八余 $2,4,2,2$ 的数，故均非零。
:::

---

::: {.example #ex-ch11-two-adic-five-node-pairs title="两项预设值何时恰需五个二进节点"}
**手算推导。** 在 $\mathbb Q_2$ 上取平方范数为七的四元数。给定两个实际四元数，记它们互异的标量平方经缩放后所得的值为 $a,b$，其中 $x=4w^2=28\kappa$。若 $a,b$ 中有一个模八为零，或两者都模八为四，则复现自旋 $0,1,2$ 的哈尔格拉姆矩阵恰需五个互异的 $x$ 值。只要从固定集合 $\{1,17,33,49\}$ 中选取三个与 $a,b$ 互异的值，就能补齐节点，且五个权重均非零。

将本节的有理矩泛函延拓为 $\mathbb Q_2$ 线性泛函 $L$。在变量 $x$ 中，零至四次矩依次为 $(1,7,98,1715,33614)$。特征标乘积张成次数至多为四的多项式空间，因此复现这五个矩等价于复现 [@thm-ch11-peter-weyl-chi012-orthonormal] 的格拉姆矩阵。

若某个四元数坐标的赋值为负，将四个坐标同时乘以 $2^m$，其中 $-m$ 为最低赋值。平方和为 $7\cdot2^{2m}$，模四迫使四个缩放坐标均为奇数，模八进而给出 $m=1$。这时 $x\equiv1\pmod8$。坐标全为二进整数时，偶数标量给出 $x\equiv0\pmod8$，奇数标量给出 $x\equiv4\pmod{32}$。

设 $e_j$ 为四个根的初等对称和。其中 $k$ 个根模八为一，其余根的和为 $s$。将四次根多项式代入 $L$，得到 $33614-1715e_1+98e_2-7e_3+e_4$。当 $k=0,1,2,3,4$ 时，结果依次模八同余于 $6+5s,3+7s,2+2s,4+7s,3$。由于 $s$ 模八只能为零或四，只有根余数为 $(1,1,1,4)$ 时结果模八为零。至多四节点的求积公式要求这个值为零，因为支撑多项式在每个节点都消失。节点少于四个时，可乘以若干个 $X$ 补足次数。预设节点的余数与唯一允许的四节点模式不相容，因此至少需要五个节点。

固定集合的元素 $t$ 都模十六为一，故 $\sqrt t$ 和 $\sqrt{26-t}$ 都在 $\mathbb Q_2$ 中，补入的四元数可取 $(\sqrt t,1,1,\sqrt{26-t})/2$。排除与预设值重复的元素后至少剩三个。保留预设的实际四元数，给五个节点 $x_i$ 赋拉格朗日权重

$$
\lambda_i=\frac{L\bigl(\prod_{j\ne i}(X-x_j)\bigr)}{\prod_{j\ne i}(x_i-x_j)}.
$$

插值给出五个精确矩。删去一个补入节点后，分子仍包含两个预设根，因而模八非零。删去一个预设节点时，若剩下的预设值模八为四，分子需要再算两位。其余三个根均模十六为一，将它们逐一换成一，每次分子只改变 $16$ 的倍数乘以一个偶数。这是因为剩下的三次因子乘积模二均为 $X(X-1)^2$，而 $L(X^3+X)=1722$ 为偶数。剩下的预设值又模三十二为四，于是分子模三十二同余于 $L((X-4)(X-1)^3)=22992\equiv16\pmod{32}$。其余情况的分子模八已经非零。

例如，预设四元数 $(1,1,1,5)/2$ 与 $(2,1,1,1)$ 给出 $a=1,b=16$。补入 $17,33,49$ 后，依次得到权重 $49217/92160,\ 19117/8415,\ -3815/2048,\ 2191/34816,\ -1207/202752$。
:::


## 11.4 交互实验台与迈向二次代数扩张的边界 {#sec-ch11-interactive-haar-lab}

在下面这座交互实验卡中，读者可以在紫色三元球面上拖动琥珀色保真度层级 $\kappa$，并在抽屉控件中切换单项式指数 $(a, b, c, d)$ 与特征核对 $(\chi_i, \chi_j)$，实时核对无 $\pi$ 阶乘比 $H(a, b, c, d)$、[@thm-ch11-haar-kappa-moment-succ] 的卡塔兰矩递推律 $\mathbb{E}[\kappa^{k+1}] = \frac{2k+1}{2(k+2)}\mathbb{E}[\kappa^k]$，以及作为 [@thm-ch11-all-degree-peter-weyl-orthonormal] 低阶切片的 [@thm-ch11-peter-weyl-chi012-orthonormal] $3 \times 3$ 单位正交格拉姆表。

::: {.viz src="omega-math-workbench" preset="pi-free-haar-peter-weyl" height="520"}
**三维球面无 $\pi$ 阶乘哈尔积分与彼得—魏尔特征核正交性实验卡（`pi-free-haar-peter-weyl`）。** 在紫色三元球面 $\mathrm{SU}(2)$ 上拖动琥珀色 $\kappa$ 水平环观察偶次切比雪夫特征核 $\chi_0 = 1,\;\chi_1 = 4\kappa - 1,\;\chi_2 = 16\kappa^2 - 12\kappa + 1$ 的带状节线壳层；打开参数抽屉或完整工作台即可选择单项式幂次 $(a, b, c, d)$ 与特征核对 $(\chi_i, \chi_j)$，实时检视青色精确有理矩 $\mathbb{E}[\kappa^k]$（$1, \frac{1}{4}, \frac{1}{8}, \frac{5}{64}, \frac{7}{128}$）与无 $\pi$ 内积生成的单位正交矩阵 $I_3$。
:::

回顾前两章的战果，我们仿佛已经把一切无理数与超越数驱逐出境：整数自旋壳的特征标 $E_n(\kappa)$ 消去了 $\sqrt{\kappa}$ 并以零公理完成全阶融合（[@thm-ch10-even-char-product-sum]），三维球面哈尔积分 $H(a, b, c, d)$ 消去了 $\pi$ 与黎曼和极限并以零公理锁定全阶彼得—魏尔正交归一性（[@thm-ch11-all-degree-peter-weyl-orthonormal]），连凝聚态 $5d^8$ 四极张量也全是分母为 $7$ 的有理分数。但是一位诚实的数学家必须追问最后一道尖锐边界：**当某个物理实验或对称构造确实无可回避地触及二次无理代数数时——例如把正交赤道态 `pHalf = (1, 1, 0, 0)` 沿同一射线作单位归一化（需要 $\sqrt{2}$），达到量子贝尔不等式的 CHSH 齐雷尔森上界 $2\sqrt{2}$，或者闭合五角黄金比切比雪夫周期（需要 $\varphi = \frac{1+\sqrt{5}}{2}$）——难道我们就必须缴械投降、退回依赖选择公理的实数连续统 $\mathbb{R}$ 吗？**

[第十二章](ch12-algebraic-extensions-and-schur-positivity.md) 将给出响亮的否定回答：我们只需在 `QRat` 之上架起纯有序对的零公理二次扩张域，再配上有理拉格朗日—格拉姆恒等式与舒尔补正定性，就能在不引入半条实分析公理的前提下，精确锁住这些代数极值与全部正定判据。
