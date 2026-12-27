# 第二十三章 有理圆群与八面体模 2 上链复形 {#sec-om-appd-circle-and-cochains}

几何里有两件事常被认为离不开连续统：把两段转角接起来，以及判断一个曲面上有没有洞。前者似乎需要 $\pi$ 与三角级数，后者似乎需要流形与积分。本章各取一个最小的例子，把它们还原成可以逐项手算的代数：第一半在有理数对上做乘法，第二半在八面体的六个顶点、十二条棱、八个面上做模 2 加法。

两半共用一种读法。先写下一条乘法或加法规则，再问哪些数据在规则下被看作相同，最后数一数剩下多少。圆群里被看作相同的是成比例的数对，八面体上被看作相同的是相差一个梯度的棱赋值。

## 23.1 整数对按比例等同后构成一个群 {#sec-om-appd-circle-group}

[第二章](ch02-homogeneous-projective-line.md#sec-ch02-circle-multiplication)把非零对 $(p,q)$ 看作高斯整数 $q+ip$，乘法是

$$
[p_1:q_1]\odot[p_2:q_2]=[\,p_1q_2+q_1p_2:\;q_1q_2-p_1p_2\,],
$$

归一化凯莱坐标是 $C(p,q)=\bigl(\frac{q^2-p^2}{p^2+q^2},\frac{2pq}{p^2+q^2}\bigr)$。那里已经引用了三件冻结的事实：平方范数相乘，所以两个非零对的积不会是零对（[@thm-ch02-circle-mul-normsq]）；公共非零因子不改变保真度（[@thm-ch02-int-kappa-scale]）；凯莱像落在单位圆上（[@thm-ch02-cayley-unit]）。第二章用这条乘法合成了几段圆弧，并已说明它使整条射影线成为交换群、凯莱映射把这个群一一对应地搬到圆上，论证则留到了这里：它为什么是群？凯莱映射为什么把这个群原封不动地搬到圆上？

答案藏在一个商里。令 $z=q+ip$，共轭为 $\bar z=q-ip$，则

$$
\frac{z}{\bar z}=\frac{z^2}{z\bar z}=\frac{(q^2-p^2)+2pq\,i}{p^2+q^2},
$$

实部与虚部正是凯莱坐标。这个写法使三条性质同时变得明显。有理因子 $\lambda\ne0$ 在 $z/\bar z$ 中上下约去，所以坐标只依赖射影点。乘积的商等于商的乘积，所以 $\odot$ 变成圆上的复数乘法。$z/\bar z=1$ 恰好说明 $z$ 是实数，即 $p=0$，所以只有 $[0:1]$ 落到 $(1,0)$。

反方向也有一步到位的公式。设 $w=x+iy$ 在单位圆上，$w\ne-1$。取 $z=1+w$，由 $\bar w=w^{-1}$ 得

$$
\frac{z}{\bar z}=\frac{1+w}{1+w^{-1}}=w,
$$

所以 $w$ 来自 $[y:1+x]$。唯一的例外 $w=-1$ 来自 $[1:0]$，也就是第二章的对径极点。

先在整数对上把这些观察落到实处。下面的 $\odot$ 直接作用于整数对，还没有按比例等同，所以交换律与结合律是整数对本身的等式。

::: {.theorem #thm-om-appd-rational-circle-group title="整数对的乘法、凯莱映射的纤维与值域" lean="D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_nonzero D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_comm D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_assoc D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_square D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.cayley_compose D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.cayley_equivalent_iff D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.cayley_surjective"}
对整数对 $a=(p_1,q_1)$、$b=(p_2,q_2)$，令 $a\odot b=(p_1q_2+q_1p_2,\;q_1q_2-p_1p_2)$。记 $X=q^2-p^2$、$Y=2pq$、$R=p^2+q^2$，以下标 $\odot$ 标记乘积的对应量，非零对的凯莱像为 $C(p,q)=(X/R,\,Y/R)$。

1. **封闭**：两个非零对的积仍是非零对。
2. **交换与结合**：$a\odot b=b\odot a$，$(a\odot b)\odot c=a\odot(b\odot c)$。
3. **平方恒等式**：$(a\odot b)\odot(a\odot b)=(a\odot a)\odot(b\odot b)$。由于 $(p,q)\odot(p,q)=(Y,X)$，它的两个分量就是

   $$
   X_\odot=X_1X_2-Y_1Y_2,\qquad Y_\odot=X_1Y_2+Y_1X_2.
   $$

4. **合成**：记 $C(a)=(x_1,y_1)$、$C(b)=(x_2,y_2)$，则对非零对有 $C(a\odot b)=(x_1x_2-y_1y_2,\;x_1y_2+y_1x_2)$。
5. **纤维**：对非零对，$C(p,q)=C(r,s)$ 当且仅当 $ps=rq$。
6. **值域**：满足 $x^2+y^2=1$ 的每一对有理数 $(x,y)$ 都是某个非零整数对的凯莱像。
:::

::: {.proof}
$\odot$ 是 $q+ip$ 的乘法，前三款由此展开。第 4 款是第 3 款除以 $R_\odot=R_1R_2$。第 5 款中，两个商 $z/\bar z$ 相等说明 $z_1\bar z_2$ 是实数，这正是 $ps=rq$。第 6 款对 $(x,y)\ne(-1,0)$ 取 $(y,1+x)$ 并通分，对 $(-1,0)$ 取 $(1,0)$。完整证明由 Lean 内核检查。
:::

所引七条 D5 声明在严格端只依赖 `OmegaInit` 与 `OmegaMath`，记录为 `strict_omega.axioms: []`。

第 5 款说 $C$ 恰好把成比例的整数对看作相同，第 6 款说像铺满 $S^1(\mathbb{Q})=\{(x,y)\in\mathbb{Q}^2:\ x^2+y^2=1\}$，第 4 款说 $\odot$ 变成圆上的乘法。于是商掉比例之后，$\mathbb{QP}^1$ 与 $S^1(\mathbb{Q})$ 逐点对应，运算也对应。单位元是 $[0:1]$，$[p:q]$ 的逆元是 $[-p:q]$，因为 $(p,q)\odot(-p,q)=(0,R)$。

高斯整数在这里只是一个例子。把 $i^2=-1$ 换成任意二次关系，把 $\mathbb{Q}$ 换成任意域，$z/\bar z$ 仍有意义，同构也仍然成立，只要判别式不为零。

::: {.theorem #thm-om-appd-quadratic-cayley-torus title="二次代数上的凯莱同构与显式逆" lean="D5/S3/Algebra/QuadraticCayleyTorus.cayley_quotient_equiv"}
设 $K$ 是任意域，$a,b\in K$。令 $L=K[\omega]$，其中 $\omega^2=a+b\omega$；共轭为 $\overline{x+y\omega}=x+by-y\omega$，范数 $N(z)=z\bar z=x^2+bxy-ay^2\in K$。记范数一的元素构成的群为 $U=\{w\in L:\ w\bar w=1\}$。若判别式 $\Delta=b^2+4a\ne0$，则存在群同构

$$
e:\ L^\times/K^\times\ \xrightarrow{\ \sim\ }\ U,\qquad e([z])=\frac{z}{\bar z}=\frac{z^2}{N(z)}.
$$

对 $w\in U$，若 $w\ne-1$，则 $1+w$ 可逆，且 $e^{-1}(w)=[1+w]$；余下的一点由 $e^{-1}(-1)=[\omega-\bar\omega]$ 给出，其中 $\omega-\bar\omega$ 可逆。
:::

::: {.proof}
$z=\bar z$ 迫使 $z$ 是标量，所以核恰为 $K^\times$。$w\bar w=1$ 时 $w\overline{(1+w)}=w+1$，故 $1+w$ 一旦可逆，它的像就是 $w$；判别式非零时，除 $-1$ 以外的范数一元素都使 $1+w$ 可逆。最后 $\omega-\bar\omega$ 的平方是 $\Delta$，所以可逆，而它的共轭是自己的相反数，像为 $-1$。完整证明由 Lean 内核检查。
:::

所引声明建立在 Mathlib 上。同样的内容另有两条声明 [`units_and_norm_one`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyQuotient.units_and_norm_one) 与 [`cayley_quotient`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyQuotient.cayley_quotient)，它们在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，$K$ 的载体取在最低宇宙层 `Type`。前一条说，$z$ 可逆当且仅当 $N(z)\ne0$，$N(z)=1$ 当且仅当 $z\bar z=1$。后一条说，$z\mapsto z/\bar z$ 在可逆元上保持乘法，值的范数为一，两个可逆元的值相等当且仅当它们相差非零标量倍，而 $1+w$ 与 $\omega-\bar\omega$ 就是框中所写的原像。其中只有“每个范数一的元素都有原像”这一句以“$K$ 中每个元素或为零，或不为零”为前提。有理数满足它；按经典逻辑，每个域都满足它。

取 $K=\mathbb{Q}$、$a=-1$、$b=0$，$\omega$ 就是 $i$，$\Delta=-4$。这时 $N(q+ip)=p^2+q^2$ 只在零对处为零，所以 $L^\times/\mathbb{Q}^\times$ 就是整条 $\mathbb{QP}^1$，$U$ 就是 $S^1(\mathbb{Q})$，逆映射读作

$$
(x,y)\longmapsto\begin{cases}[\,y:1+x\,],&(x,y)\ne(-1,0),\\ [\,1:0\,],&(x,y)=(-1,0),\end{cases}
$$

因为 $\omega-\bar\omega=2i$ 对应 $[2:0]=[1:0]$。换一个域时要多留一分心：$L^\times/K^\times$ 只收范数非零的射影点。取 $K=\mathbb{Q}$、$a=1$、$b=0$，则 $\omega^2=1$，同构仍然成立，但 $[1:1]$ 与 $[-1:1]$ 的范数为零，不在群里。沿用 $a=-1$、$b=0$，若 $K$ 中有 $i^2=-1$，则 $(i,1)\odot(-i,1)=(0,\,1+i^2)=(0,0)$，两个非零对的积成了零对。

判别式为零时会失去什么？核与值域在任何域上都有完整的判据。

::: {.theorem #thm-om-appd-cayley-kernel-range title="任意域上凯莱映射的核与值域" lean="D5/S3/Algebra/QuadraticCayleyTorus.mem_ker_cayley_iff D5/S3/Algebra/QuadraticCayleyTorus.cayley_ker_eq_scalars_iff D5/S3/Algebra/QuadraticCayleyTorus.mem_range_cayley_iff D5/S3/Algebra/QuadraticCayleyTorus.cayley_surjective_iff"}
沿用 [@thm-om-appd-quadratic-cayley-torus] 的记号，但不再假设 $\Delta\ne0$。令 $\kappa:L^\times\to U$，$\kappa(z)=z/\bar z$。

1. **核**：$z\in\ker\kappa$ 当且仅当 $z\in K^\times$，或者 $K$ 中 $2=0$ 且 $b=0$。因此 $\ker\kappa=K^\times$ 当且仅当“$2=0$ 且 $b=0$”不成立。
2. **值域**：$w\in U$ 在 $\kappa$ 的值域中，当且仅当 $1+w$ 可逆，或者 $w=-1$ 且（$\Delta\ne0$ 或 $2=0$）。
3. **满射**：$\kappa$ 是满射，当且仅当 $\Delta\ne0$，或者 $2=0$ 且 $a$ 在 $K$ 中不是平方元。
:::

::: {.proof}
写 $z=x+y\omega$，$z=\bar z$ 等价于 $by=0$ 且 $2y=0$，第 1 款由此读出。第 2 款中，$1+w$ 可逆时它自己就是原像；$\Delta\ne0$ 时 $-1$ 来自 $\omega-\bar\omega$，$2=0$ 时 $-1=1$ 是单位元的像；其余情形逐一排除。第 3 款再看哪些范数一的元素落在这个值域之外。完整证明由 Lean 内核检查。
:::

所引四条声明建立在 Mathlib 上。同样的三款另有三条声明 [`kernel_iff`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyKernelRange.kernel_iff)、[`range_iff`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyKernelRange.range_iff) 与 [`surjective_iff`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyKernelRange.surjective_iff)，它们在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，$K$ 的载体取在最低宇宙层 `Type`，并且都以“$K$ 中每个元素或为零，或不为零”为前提。

两种例外都能手算（`手工推导`）。取 $K=\mathbb{Q}$、$a=b=0$，则 $\omega^2=0$，$\Delta=0$。范数一的元素是 $\pm1+t\omega$，而 $\kappa(x+y\omega)=1+\frac{2y}{x}\omega$，于是 $-1+t\omega$ 这一整支都够不到。取特征 2 且 $b=0$，共轭就是恒等映射，所有可逆元都被送到 1；这时 $\kappa$ 是满射，只能是因为 $U$ 里除 1 之外没有别的元素，这恰好发生在 $a$ 不是平方元的时候。

::: {.example #ex-om-appd-circle-composition title="两段圆弧的合成、还原与倍增（手工推导 / NUM）"}
**合成。** 取 $[1:2]$ 与 $[2:3]$，

$$
[1:2]\odot[2:3]=[\,1\cdot3+2\cdot2:\;2\cdot3-1\cdot2\,]=[7:4].
$$

三个点的凯莱像依次为 $(\frac35,\frac45)$、$(\frac5{13},\frac{12}{13})$ 与 $(-\frac{33}{65},\frac{56}{65})$。直接在圆上相乘可复核最后一个：

$$
\frac35\cdot\frac5{13}-\frac45\cdot\frac{12}{13}=\frac{15-48}{65}=-\frac{33}{65},\qquad
\frac35\cdot\frac{12}{13}+\frac45\cdot\frac5{13}=\frac{36+20}{65}=\frac{56}{65}.
$$

范数同时核对：$5\cdot13=65=7^2+4^2$，且 $33^2+56^2=1089+3136=4225=65^2$。

**还原。** 从 $(-\frac{33}{65},\frac{56}{65})$ 出发，逆映射给出 $[\frac{56}{65}:\frac{32}{65}]=[56:32]=[7:4]$。

**拆开。** 乘以逆元 $[-1:2]$ 就取下第一段：$[-1:2]\odot[7:4]=[-4+14:\;8+7]=[10:15]=[2:3]$。

**倍增。** $[1:2]\odot[1:2]=[4:3]$，落在 $(-\frac7{25},\frac{24}{25})$。
:::

整个过程只用整数的加、减、乘，到归一化时才除以平方范数。经典写法把 $p/q$ 读成半角的正切，再借反正切把合成变成角度相加，$\pi$ 是在这一步为了给角度定标才进来的。群运算本身从未用到那把尺子，所以也不需要任何三角级数。

省去 $\pi$ 的代价也应说清楚（`手工推导`）。$S^1(\mathbb{Q})$ 只收有理点，$60^\circ$ 对应的 $(\frac12,\frac{\sqrt3}2)$ 不在其中。原因是自然数 $b\ne0$ 时 $a^2=3b^2$ 无解（冻结声明 [`square_ne_three_mul_square`](lean:D5/S3/Arith/EuclideanDivision/DivisibilityObstructions.square_ne_three_mul_square)，严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`）：若 $(\frac12,y)$ 是圆上的有理点，则 $y^2=\frac34$，写 $\lvert y\rvert=a/b$，其中 $a,b$ 为自然数且 $b\ne0$，便得 $(2a)^2=3b^2$，矛盾。群里能转回原处的点也很少。这件事同样不限于高斯整数：系数域只要特征为零、又不含整数以外的代数整数，二次代数的有限阶元素就能逐个列出。

::: {.theorem #thm-om-appd-quadratic-finite-order title="判别式的相反数为平方时的全部有限阶元素" lean="D5/S3/Algebra/QuadraticAlgebraTorsion.isOfFinOrder_iff_of_sq_eq_neg_discr"}
设 $K$ 是域，$\mathbb{Z}$ 在 $K$ 中整闭，即不同的整数在 $K$ 中仍不相同，且 $K$ 中每个首一整系数多项式的根都是整数。设 $a,b\in K$，沿用 [@thm-om-appd-quadratic-cayley-torus] 的记号 $L=K[\omega]$、$\omega^2=a+b\omega$、$\Delta=b^2+4a$。若 $s\in K$ 满足 $s\ne0$ 且 $s^2=-\Delta$，则对每个 $z\in L$，

$$
z\ \text{是有限阶元素}\iff z\in\{1,\,-1,\,J,\,-J\},\qquad J=\frac{2\omega-b}{s}.
$$

这里“有限阶”指 $z$ 的某个正整数次幂等于 $1$。
:::

::: {.proof}
记迹 $T(z)=z+\bar z$。$z$ 为有限阶时 $\bar z$ 也是，所以 $T(z)$ 与 $N(z)$ 都是代数整数，由整闭性都是整数。幂次的增长再限制它们的大小：除 $\pm1$ 外，$(N,T)$ 只能是 $(-1,0)$、$(1,-1)$、$(1,0)$、$(1,1)$。对 $z=x+y\omega$ 有 $(sy)^2=4N-T^2$，四种情形的右边依次为 $-4,3,4,3$。$sy$ 的平方是整数，由整闭性 $sy$ 自己也是整数，而这四个数里只有 $4$ 是整数的平方，于是 $y=\pm2/s$，$z=\pm J$。完整证明由 Lean 内核检查。
:::

所引声明建立在 Mathlib 上，公理记录为 `propext`、`Classical.choice` 和 `Quot.sound`。同样的结论另有严格端声明 [`finite_order_iff_square_neg_discriminant`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.finite_order_iff_square_neg_discriminant)，前提是 $K$ 的载体取在最低宇宙层，即 Lean 中的 `Type`。它在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext` 与 `Quot.sound`。本节以下所引关于有限阶元素的声明都出自同一模块，系数的载体也都取在 `Type`；有理数在其中。

回到本章的圆。既约分数若是首一整系数多项式的根，分母只能是 $\pm1$，所以 $\mathbb{Z}$ 在 $\mathbb{Q}$ 中整闭。取 $K=\mathbb{Q}$、$a=-1$、$b=0$、$s=2$，则 $-\Delta=4=s^2$，$J=\omega=i$，整个 $\mathbb{Q}(i)$ 的有限阶元素只有 $\pm1$ 与 $\pm i$（[`rational_finite_order_lists`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.rational_finite_order_lists)，其中也包括 $\mathbb{Z}$ 在 $\mathbb{Q}$ 中整闭）。它们的范数都是 1（以下为 `手工推导`），全在子群 $S^1(\mathbb{Q})$ 里，所以也就是圆群的全部有限阶元素。$1,-1,i,-i$ 依次来自第二章的四个点 $[0:1]$、$[1:0]$、$[1:1]$、$[-1:1]$。其余每个有理点反复自乘都不会回到起点。

换一条二次曲线，能转回原处的点会变，可选的阶却很有限。在上述系数域上，$L$ 中有限阶元素的阶只能是 $1,2,3,4,6$，而且范数为 1、迹为 $-1,0,1$ 的元素恰好分别是全部 3 阶、4 阶、6 阶元素（[`order_classification`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.order_classification)；系数换成加法无挠、$\mathbb{Z}$ 在其中整闭的交换环时同样成立）。哪些阶真的出现由判别式决定：有 4 阶元素当且仅当 $-\Delta$ 是 $K$ 中非零元的平方，有 3 阶元素、有 6 阶元素都当且仅当 $-3\Delta$ 是非零元的平方，有 $-1$ 以外的 2 阶元素当且仅当 $\Delta$ 是非零元的平方（[`order_exists_iff`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.order_exists_iff)）。

$60^\circ$ 的点转六次回到原处。在 $\mathbb{Q}(i)$ 中 $-3\Delta=12$ 不是有理数的平方：若有理数 $x$ 满足 $x^2=12$，写 $\lvert x\rvert=a/b$，其中 $a,b$ 为自然数且 $b\ne0$，通分得 $a^2=12b^2=3(2b)^2$，而 $2b\ne0$，已被上面的同一条声明排除（化到自然数的这一步为 `手工推导`）。所以没有 6 阶元素。改取 $a=-1$、$b=1$，则 $\omega^2=\omega-1$，$\omega=\frac{1+\sqrt{-3}}2$ 正是 $60^\circ$ 的点，$\Delta=-3$，$-3\Delta=9=3^2$。此时有限阶元素恰有六个：$\pm1$、$\pm\omega$、$\pm(\omega-1)$（[`rational_finite_order_lists`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.rational_finite_order_lists)；$\mathbb Z$ 在其中整闭、且 $-3\Delta$ 是非零元平方的一般系数域，见 [`finite_order_iff_square_neg_three_discriminant`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.finite_order_iff_square_neg_three_discriminant)），它们都在范数一曲线 $x^2+xy+y^2=1$ 上，坐标 $(x,y)$ 为 $\pm(1,0)$、$\pm(0,1)$、$\pm(-1,1)$（换成坐标为 `手工推导`）。可见 $60^\circ$ 属于另一条有理曲线的群。因此 $S^1(\mathbb{Q})$ 精确地处理有理圆弧的合成，而不能替代整个实圆。

## 23.2 八面体上的势、梯度与旋度 {#sec-om-appd-octahedral-complex}

圆上的问题是怎样合成，曲面上的问题是局部一致能否拼成整体一致。取三条坐标轴与单位球面的六个交点作顶点，不对径的两点连一条四分圆弧，得到十二条棱；三个大圆把球面切成八块卦限三角形。这就是《量子计算的几何直觉》[§29.14](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md) 的极小圆弧体，组合上是一个正八面体，欧拉示性数为 $6-12+8=2$。

下面的编号固定不变，后文每个整数都按它读出。顶点按位编号：

| 位 | 0 | 1 | 2 | 3 | 4 | 5 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 顶点 | $+X$ | $-X$ | $+Y$ | $-Y$ | $+Z$ | $-Z$ |

棱按 $XY$、$YZ$、$XZ$ 三个大圆排列，每个大圆上两端符号依次为 $(+,+),(-,+),(-,-),(+,-)$：

| 大圆 | $(+,+)$ | $(-,+)$ | $(-,-)$ | $(+,-)$ |
| :---: | :--- | :--- | :--- | :--- |
| $XY$ | 0：$+X,+Y$ | 1：$-X,+Y$ | 2：$-X,-Y$ | 3：$+X,-Y$ |
| $YZ$ | 4：$+Y,+Z$ | 5：$-Y,+Z$ | 6：$-Y,-Z$ | 7：$+Y,-Z$ |
| $XZ$ | 8：$+X,+Z$ | 9：$-X,+Z$ | 10：$-X,-Z$ | 11：$+X,-Z$ |

面由三个符号 $(s_x,s_y,s_z)$ 标记，把 $+$ 记为 0、$-$ 记为 1，按二进制读作 0 到 7。每个面有三条棱，各取自一个大圆：

| 面 | 符号 | 三条棱 | 面 | 符号 | 三条棱 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | $(+,+,+)$ | $0,4,8$ | 4 | $(-,+,+)$ | $1,4,9$ |
| 1 | $(+,+,-)$ | $0,7,11$ | 5 | $(-,+,-)$ | $1,7,10$ |
| 2 | $(+,-,+)$ | $3,5,8$ | 6 | $(-,-,+)$ | $2,5,9$ |
| 3 | $(+,-,-)$ | $3,6,11$ | 7 | $(-,-,-)$ | $2,6,10$ |

读者可以先核对一件小事：每个棱号在面表里恰好出现两次，因为每条棱恰好夹在两个面之间。后面的计数会反复用到它。

::: {.definition #def-om-appd-octahedral-cochains title="八面体与六面环筒的模 2 上链复形"}
记 $\mathcal{O}$ 为上述 6 顶点、12 棱、8 面的复形，$\mathbb{F}_2=\{0,1\}$。顶点、棱、面上的 0/1 赋值分别构成

$$
C^0=\mathbb{F}_2^6,\qquad C^1=\mathbb{F}_2^{12},\qquad C^2=\mathbb{F}_2^8,
$$

各写成以上述编号为二进制位的整数，加法是按位异或 $\oplus$。

1. **梯度** $d_0:C^0\to C^1$ 在一条棱上的值是两个端点值之和。
2. **旋度** $d_1:C^1\to C^2$ 在一个面上的值是三条棱值之和。
3. **六面环筒** $\mathcal{O}_{\mathrm{wh}}$ 由 $\mathcal{O}$ 删去对径的面 0 与面 7 得到，保留全部顶点与棱。它的旋度 $d_1^{\mathrm{wh}}:C^1\to\mathbb{F}_2^6$ 是 $d_1$ 在其余六个面上的值。

一阶上同调为 $H^1(\mathcal{O};\mathbb{F}_2)=\ker d_1/\operatorname{im}d_0$ 与 $H^1(\mathcal{O}_{\mathrm{wh}};\mathbb{F}_2)=\ker d_1^{\mathrm{wh}}/\operatorname{im}d_0$。
:::

本节所引的八面体声明直接用函数陈述，不用上面的整数编号。让每条轴上的两个顶点各对应一个布尔值，$+$ 对应假，$-$ 对应真，顶点赋值就是三个函数，每条轴一个；棱赋值也是三个函数，$XY$、$XZ$、$YZ$ 各一个；梯度取两端之和，旋度取三棱之和，面赋值、棱赋值的加法都是异或。六面环筒写成“旋度在除去一对对径面后的六个面上为零”，同样保留全部顶点与棱。两个商群不在声明里出现，凡说到上同调类，声明说的都是“相差一个梯度”。

三层的大小依次为 $2^6=64$、$2^{12}=4096$、$2^8=256$。先看一个势。令 $+X$ 处为 1，其余为 0，即势 $1$。梯度在 $+X$ 引出的四条棱 $0,3,8,11$ 上为 1，合成整数 $1+8+256+2048=2313$。它在面 0 的三条棱上取 $1,0,1$，和为 0；在面 4 上取 $0,0,0$，和也为 0。

一般情形同样只有一句话。面的三个顶点设为 $a,b,c$，三条棱的梯度之和是 $(\varphi_a+\varphi_b)+(\varphi_b+\varphi_c)+(\varphi_a+\varphi_c)$，每个端点恰好被数了两遍，模 2 得零。所以 $d_1d_0=0$，梯度总是无旋的。

反过来的问题才有内容：一条无旋的棱赋值是否必是某个势的梯度？我们从 $+X$ 出发试着把势造出来。

令 $\varphi(+X)=0$，沿棱 $0,3,8,11$ 读出 $+Y,-Y,+Z,-Z$ 四处的势。含 $+X$ 的四个面 $0,1,2,3$ 旋度为零，恰好保证 $YZ$ 大圆上的棱 $4,7,5,6$ 依次与这四个值相容。剩下的 $-X$ 有四条路可到，沿棱 $1$ 定出它的值，再由面 4、面 5 推出棱 $9,10$ 相容，由面 6 推出棱 $2$ 相容。十二条棱全部用上了，而面 7 还没有用到。它的旋度也不必另作假设：每条棱夹在两个面之间，八个面的旋度之和总是零，前七个为零时第八个自动为零。

这一数法已经给出球壳上的计数。五条棱 $0,3,8,11,1$ 的值可以任取，面 0 到面 6 各定出其余七条棱中的一条，所以这七个约束互相独立。闭合球壳上的无旋赋值有 $2^{12-7}=32$ 条，全部是梯度。删去面 0 与面 7 后还有六个约束，无旋赋值增至 $2^{12-6}=64$ 条，恰好翻倍。

造势的办法并不依赖每条轴上只有两个顶点。把 $\pm X$、$\pm Y$、$\pm Z$ 看成三组，八面体的棱恰好连接不同组的顶点，面恰好从每组各取一点。三组换成任意非空集合，结论照样成立。

::: {.theorem #thm-om-appd-tripartite-exactness title="完全三部复形上无旋即梯度" lean="D5/S3/Combinatorics/BinaryCochains/TripartiteGradient.zero_curl_iff_gradient"}
设 $A,B,C$ 是任意非空的顶点集合，棱连接不同组的两个顶点，面由每组各取一个顶点组成。一条模 2 棱赋值 $f$ 由三个函数 $f_{AB}:A\times B\to\mathbb{F}_2$、$f_{AC}:A\times C\to\mathbb{F}_2$、$f_{BC}:B\times C\to\mathbb{F}_2$ 给出。则

$$
f_{AB}(a,b)+f_{AC}(a,c)+f_{BC}(b,c)=0\quad\text{对一切 }a\in A,\ b\in B,\ c\in C\text{ 成立}
$$

当且仅当存在顶点势 $\varphi$，使 $f$ 在每条棱上的值等于两端势之和。
:::

::: {.proof}
势给出的棱赋值在每个面上把三个端点各数两遍，和为零。反过来选定 $a_0,b_0,c_0$，令 $\varphi(a)=f_{AB}(a,b_0)$、$\varphi(b)=f_{AB}(a_0,b)+f_{AB}(a_0,b_0)$、$\varphi(c)=f_{AC}(a_0,c)+f_{AB}(a_0,b_0)$。棱 $\{b,c\}$ 用一个面核对，棱 $\{a,c\}$ 用两个面，棱 $\{a,b\}$ 用四个面，其余各项都出现两次而抵消。完整证明由 Lean 内核检查。
:::

取 $A=\{\pm X\}$、$B=\{\pm Y\}$、$C=\{\pm Z\}$，就得到闭合球壳上的 $\ker d_1=\operatorname{im}d_0$。那么删去一些面又会怎样？关键是八个约束之间只有总和为零这一个关系。

约束与删面只牵涉棱和面，用不到顶点。所以可以把曲面放到一边，只记录每条棱夹在哪两个面之间，系数也可以取自任意加法交换群。

::: {.definition #def-om-appd-linked-faces title="棱的左右两面、旋度与相连的面" lean="D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.curl D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.linked D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.closedOff"}
给定有限棱集 $E$ 与面集 $F$，每条棱 $e$ 指定一个左面 $l(e)$ 与一个右面 $r(e)$。设 $A$ 是加法交换群。

1. 棱赋值 $c:E\to A$ 的**旋度**是面赋值 $(\operatorname{curl}c)(f)=\sum_{l(e)=f}c(e)-\sum_{r(e)=f}c(e)$。
2. 两个面**相连**，指可以经过有限次跨越公共棱从一个走到另一个。这是等价关系。
3. 对 $S\subseteq F$，令 $Z_S$ 为旋度在 $S$ 以外处处为零的棱赋值构成的群，也就是删去 $S$ 中各面后的无旋赋值。
:::

三款依次就是所引的三条冻结定义，其中只要求棱集有限。它们建立在 Mathlib 上，没有严格端记录：`curl` 与 `closedOff` 的声明行记有标准三公理，`linked` 的为空。

下面五个定理盒在严格端都有对应的声明，这些声明只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`。[@thm-om-appd-curl-range-relations] 与 [@thm-om-appd-bipyramid] 的旋度公式和前三款直接引用它们。[@thm-om-appd-connected-face-removal]、[@thm-om-appd-bipyramid] 第 4 款、[@thm-om-appd-signed-second-cohomology] 与 [@thm-om-appd-signed-first-cohomology-count] 引用建立在 Mathlib 上的声明，严格端的声明写在盒后。严格端的声明要求棱集有限，棱的相等与面的相等可以判定；系数群的相等可以是任意一种与运算相容的等价关系。在官方端，两条计数声明记有 `propext` 与 `Quot.sound`，其余九条不记公理。

::: {.theorem #thm-om-appd-curl-range-relations title="旋度的值域、面约束的全部关系与删面分类" lean="D5/S3/HomologicalAlgebra/SurfaceCurl/CurlRange.curl_range_iff_class_sums_zero D5/S3/HomologicalAlgebra/SurfaceCurl/CurlRange.annihilates_curls_iff_constant_on_classes D5/S3/HomologicalAlgebra/SurfaceCurl/CurlRange.curl_classifies_removed_faces"}
在 [@def-om-appd-linked-faces] 中设 $F$ 有限。

1. **值域**：面赋值 $v:F\to A$ 是某个棱赋值的旋度，当且仅当 $v$ 在每个相连类上的总和为零。
2. **关系**：设 $B$ 是任意加法交换群，每个面 $f$ 配一个群同态 $\alpha_f:A\to B$。等式 $\sum_f\alpha_f\bigl((\operatorname{curl}c)(f)\bigr)=0$ 对一切棱赋值 $c$ 成立，当且仅当 $\alpha_f=\alpha_g$ 对任何相连的 $f,g$ 成立。
3. **删面**：对任意 $S\subseteq F$，$c\mapsto\operatorname{curl}c$ 诱导群同构

   $$
   Z_S/\ker\operatorname{curl}\;\cong\;\bigl\{v:F\to A\ :\ v\text{ 在 }S\text{ 外为零，且在每个相连类上的总和为零}\bigr\}.
   $$
:::

::: {.proof}
一条棱对左面贡献 $+c(e)$，对右面贡献 $-c(e)$，两个面同属一类，所以每一类上的总和为零。反过来，沿一串相邻的面逐棱传递，可以造出只在首尾两面取 $x$ 与 $-x$ 的旋度；把一类中各面的值都搬到同一个代表面上，总和为零就恰好抵消。对这样的首尾旋度代入第 2 款的等式，得 $\alpha_f(x)=\alpha_g(x)$。第 3 款是第 1 款限制到 $Z_S$。完整证明由 Lean 内核检查。
:::

曲面连通时只有一个相连类，删面的结果可以写得更直接。

::: {.theorem #thm-om-appd-connected-face-removal title="连通曲面上删面的自由坐标" lean="D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.removed_faces_equiv"}
在 [@def-om-appd-linked-faces] 中设任意两个面都相连。取 $S\subseteq F$ 与其中一个面 $f_0\in S$。则把 $c$ 的旋度限制到 $S\setminus\{f_0\}$，诱导群同构

$$
Z_S/\ker\operatorname{curl}\;\cong\;A^{S\setminus\{f_0\}}.
$$
:::

::: {.proof}
其余被删面上的旋度可以任意指定，$f_0$ 上的值由总和为零定出。若它们全为零，$f_0$ 上也为零，$c$ 就处处无旋。完整证明由 Lean 内核检查。
:::

在严格端，[`curl_coordinates_on_removed_faces`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/ConnectedFaceRemoval.curl_coordinates_on_removed_faces) 给出同一个同构，前提是 $S$ 由布尔函数给出，也就是可以逐面判定。

还差一步：无旋赋值是否都是梯度。这取决于顶点怎样安放。八面体可以看作两个极点加一圈赤道，赤道上放四个顶点；圈上的顶点数换成任意 $n$，结论不变。

::: {.theorem #thm-om-appd-bipyramid title="双棱锥的正合性与删面上同调" lean="D5/S3/HomologicalAlgebra/SurfaceCurl/BipyramidCohomology.curl_at_faces D5/S3/HomologicalAlgebra/SurfaceCurl/BipyramidCohomology.kernels_and_ranges D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.bipyramid_removed_faces"}
设 $n\ge1$，$A$ 是任意加法交换群。双棱锥有两个极点 $N,N'$ 与赤道顶点 $u_i$（$i\in\mathbb{Z}/n$），有向棱为 $u_i\to u_{i+1}$、$N\to u_i$、$N'\to u_i$，面为 $(N,i)$ 与 $(N',i)$，分别由极点与棱 $u_iu_{i+1}$ 张成，共 $3n$ 条棱、$2n$ 个面。梯度是终点值减起点值，旋度为

$$
\begin{aligned}
(\operatorname{curl}c)(N,i)&=c(u_iu_{i+1})+c(Nu_i)-c(Nu_{i+1}),\\
(\operatorname{curl}c)(N',i)&=c(N'u_{i+1})-c(u_iu_{i+1})-c(N'u_i).
\end{aligned}
$$

1. 顶点势的梯度为零，当且仅当它是常值。
2. $\ker\operatorname{curl}=\operatorname{im}\operatorname{grad}$。
3. 面赋值是旋度，当且仅当它的总和为零。
4. 对任意面集 $S$ 与 $f_0\in S$，把旋度限制到 $S\setminus\{f_0\}$，诱导群同构 $Z_S/\operatorname{im}\operatorname{grad}\cong A^{S\setminus\{f_0\}}$。
:::

::: {.proof}
每个极点与每个赤道顶点都有棱相连，所以梯度为零的势是常值。给定无旋的 $c$，令 $\varphi(N)=0$、$\varphi(u_i)=c(Nu_i)$；绕赤道一圈，各面旋度为零保证从任何 $u_i$ 读出的 $\varphi(N')=c(Nu_i)-c(N'u_i)$ 都相同，这就造出了势。所有的面彼此相连，第 3、4 款随即来自 [@thm-om-appd-curl-range-relations] 与 [@thm-om-appd-connected-face-removal]。完整证明由 Lean 内核检查。
:::

第 4 款在严格端由 [`cohomology_with_removed_faces`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/BipyramidCohomology.cohomology_with_removed_faces) 给出，前提是 $S$ 由布尔函数给出。

取 $n=4$、$A=\mathbb{F}_2$，令 $u_0,u_1,u_2,u_3$ 为 $+X,+Y,-X,-Y$，$N=+Z$，$N'=-Z$，正负号消失，就是 [@def-om-appd-octahedral-cochains] 的八面体。于是立刻读出：

- $\ker d_0$ 只含两个常值势，$\lvert\operatorname{im}d_0\rvert=2^6/2=32$，闭合球壳上的无旋赋值恰有这 32 条。
- $\operatorname{im}d_1$ 恰为总和为零的 $2^7=128$ 个面赋值，故 $H^2(\mathcal{O};\mathbb{F}_2)\cong\mathbb{F}_2$，由总和读出。
- 八个面约束之间只有总和为零这一个关系，任何真子集都线性无关。
- 删去 $k\ge1$ 个面后，无旋赋值模去梯度得到 $\mathbb{F}_2^{k-1}$，所以无旋赋值共有 $32\cdot2^{k-1}=2^{4+k}$ 条：删一个面仍是 32，删任意两个面都是 64。

系数换成 $A=\mathbb{Z}$，取 $S$ 为面 0 与面 7，就得到环筒的整系数一阶上同调 $\mathbb{Z}$。

双棱锥定理与 [@thm-om-appd-tripartite-exactness] 是两种不同方向的推广。前者允许任意系数和删面，但顶点必须排成两极加一圈；后者允许三组顶点任意多，那时一条棱可以夹在三个以上的面之间，已经不是曲面，系数则固定为 $\mathbb{F}_2$。八面体是两者的公共特例。

以上旋度让每条棱对左面贡献 $+c(e)$、对右面贡献 $-c(e)$，要求相邻两面沿公共棱走向相反。不可定向的曲面做不到处处如此。把一个圆盘的边界沿同一条棱走两遍，得到只有一个顶点、一条棱、一个面的射影平面。这条棱的两侧是同一个面，走向又相同，旋度应为 $c+c=2c$，而不是 $c-c=0$。给每条棱添一个符号，就能同时处理两种曲面。

::: {.definition #def-om-appd-signed-surface title="带符号旋度、可定向的相连类与棱图"}
在 [@def-om-appd-linked-faces] 的数据上，再给每条棱 $e$ 指定一个符号 $\sigma(e)\in\{1,-1\}$。面的相连与 $\sigma$ 无关。

1. 棱赋值 $c:E\to A$ 的**带符号旋度**是 $(\operatorname{curl}_\sigma c)(f)=\sum_{l(e)=f}c(e)-\sum_{r(e)=f}\sigma(e)\,c(e)$。$\sigma$ 恒为 $1$ 时它就是 $\operatorname{curl}c$。对 $S\subseteq F$，令 $Z_S^\sigma$ 为带符号旋度在 $S$ 以外处处为零的棱赋值构成的群。
2. 相连类 $q$ 的一个**定向**是一组面上的符号 $\varepsilon:F\to\{1,-1\}$，使左面属于 $q$ 的每条棱 $e$ 满足 $\varepsilon(l(e))=\sigma(e)\,\varepsilon(r(e))$。有定向的相连类称为可定向，否则称为不可定向。不含 $S$ 中任何面的可定向相连类组成集合 $\mathcal{P}_S$，不含 $S$ 中任何面的不可定向相连类组成集合 $\mathcal{N}_S$。
3. 若另有顶点集 $V$，每条棱 $e$ 有起点 $t(e)$ 与终点 $h(e)$，则顶点势 $\varphi:V\to A$ 的**梯度**是 $(\operatorname{grad}\varphi)(e)=\varphi(h(e))-\varphi(t(e))$。以 $V$ 为顶点、$E$ 为棱的图称为**棱图**。
:::

各款对应的冻结定义如下：[`signedCurl`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.signedCurl) 是带符号旋度，[`curlOff`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.curlOff) 把它限制到 $S$ 以外的面，核就是 $Z_S^\sigma$；[`Orients`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.Orients) 说一组符号是 $q$ 的定向，[`OrientableComponent`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.OrientableComponent) 与 [`NonorientableComponent`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.NonorientableComponent) 是 $\mathcal{P}_S$ 与 $\mathcal{N}_S$；[`gradient`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.gradient) 是梯度。棱图没有单独的定义，计数定理直接使用由棱相连的顶点类。六条定义都建立在 Mathlib 上，没有严格端记录：前两条的声明行记有标准三公理，`gradient` 记有 `propext` 与 `Quot.sound`，其余三条只记 `propext`。

::: {.theorem #thm-om-appd-signed-second-cohomology title="带符号曲面删面后的二阶上同调" lean="D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.second_cohomology"}
在 [@def-om-appd-signed-surface] 中设 $F$ 有限，$A$ 是任意加法交换群，$S\subseteq F$ 是任意一组面。为每个 $q\in\mathcal{P}_S$ 取定一个定向 $\varepsilon_q$。记 $B_S\subseteq A^{F\setminus S}$ 为全部带符号旋度限制到 $F\setminus S$ 所成的子群，$2A=\{2x:x\in A\}$。则存在群同构

$$
A^{F\setminus S}/B_S\;\cong\;A^{\mathcal{P}_S}\times(A/2A)^{\mathcal{N}_S},
$$

它对每个面赋值 $v:F\to A$，把 $v$ 在 $F\setminus S$ 上的限制所在的类送到

$$
\Bigl(\,\sum_{f\in q}\varepsilon_q(f)\,v(f)\Bigr)_{q\in\mathcal{P}_S},\qquad\Bigl(\,\sum_{f\in q}v(f)+2A\Bigr)_{q\in\mathcal{N}_S}.
$$
:::

::: {.proof}
让带符号的面 $(l(e),s)$ 与 $(r(e),\sigma(e)s)$ 经棱 $e$ 相连，沿一串这样的面传递，可以造出只在首尾两面取 $sx$ 与 $-tx$ 的旋度，$s,t$ 是首尾的符号。于是一类中各面的值都能搬到同一个面上：类中有被删的面，就由它吸收；类有定向，剩下的恰是定向和，至多差一个符号；类没有定向，某一串面从 $(f,1)$ 回到 $(f,-1)$，在 $f$ 上造出 $2x$，只剩总和模 $2A$。反过来，在不含被删面的类上，每条棱对定向和的两份贡献抵消，对总和的贡献是 $0$ 或 $2c(e)$，所以这些量在商群上确有定义。完整证明由 Lean 内核检查。
:::

在严格端，[`class_sums_classify`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedSecondCohomology.class_sums_classify) 用同样的求和给出这个同构，前提是对每个相连类都已知它含有 $S$ 中的面，或者不含。$S$ 由布尔函数给出时，这一前提成立。它把二阶上同调写成全体面赋值，两个赋值在 $S$ 以外相差一个带符号旋度时视为相等；$S$ 由布尔函数给出时，这个群与 $A^{F\setminus S}/B_S$ 同构（[`restriction_to_remaining_faces`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedSecondCohomology.restriction_to_remaining_faces)）。

含有被删面的相连类在右边不出现，对二阶上同调没有贡献。一阶的大小随之由计数得出。

::: {.theorem #thm-om-appd-signed-first-cohomology-count title="带符号曲面删面后一阶上同调的计数" lean="D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.card_first_cohomology"}
在 [@def-om-appd-signed-surface] 中设 $F$、$V$、$A$ 都有限，$S\subseteq F$ 是任意一组面。记 $\kappa$ 为棱图的连通分支数，$A[2]=\{x\in A:2x=0\}$。则每个顶点势的梯度都属于 $Z_S^\sigma$，当且仅当

$$
\bigl\lvert Z_S^\sigma/(Z_S^\sigma\cap\operatorname{im}\operatorname{grad})\bigr\rvert\cdot\lvert A\rvert^{\lvert V\rvert+\lvert F\setminus S\rvert}=\lvert A\rvert^{\lvert E\rvert+\kappa+\lvert\mathcal{P}_S\rvert}\cdot\lvert A[2]\rvert^{\lvert\mathcal{N}_S\rvert}.
$$
:::

::: {.proof}
梯度为零的势恰在棱图的每个连通分支上取常值，所以 $\lvert\operatorname{im}\operatorname{grad}\rvert=\lvert A\rvert^{\lvert V\rvert-\kappa}$。[@thm-om-appd-signed-second-cohomology] 给出 $B_S$ 的大小，从而给出 $\lvert Z_S^\sigma\rvert$；有限群中 $\lvert A/2A\rvert=\lvert A[2]\rvert$。约去公共因子，等式化为 $\lvert\operatorname{im}\operatorname{grad}\rvert=\lvert Z_S^\sigma\cap\operatorname{im}\operatorname{grad}\rvert$，也就是梯度全部落在 $Z_S^\sigma$ 中。完整证明由 Lean 内核检查。
:::

所引声明建立在 Mathlib 上，公理记录为 `propext`、`Classical.choice` 和 `Quot.sound`。在严格端，[`gradients_curl_free_iff_count`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedFirstCohomologyCount.gradients_curl_free_iff_count) 把公式中的各个数作为前提给出，并要求顶点的相等可以判定；系数、面与顶点都有限，且 $S$ 可以逐面判定时，这些数都存在（[`counts_exist`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedFirstCohomologyCount.counts_exist)）。

条件成立时，等式左边的商群就是删去 $S$ 后的一阶上同调 $H^1=Z_S^\sigma/\operatorname{im}\operatorname{grad}$。

::: {.remark #rem-om-appd-octahedral-cohomology title="六面环筒的分解与一般闭曲面的计数（手工推导）"}
**保留面上的旋度可以任意指定。** 删去 $k\ge1$ 个面后，任给其余 $8-k$ 个面上的值，总可在一个被删的面上补一个值使总和为零，由 [@thm-om-appd-bipyramid] 第 3 款得到相应的棱赋值。所以 $d_1$ 限制到保留面上是满射，这也是 [@thm-om-appd-signed-second-cohomology] 的特例：唯一的相连类含有被删的面，商群为零。特别地，$d_1^{\mathrm{wh}}$ 映满 $\mathbb{F}_2^6$。

**六面环筒。** 删去面 0 与面 7，核有 64 个元素，$H^1\cong\mathbb{F}_2$。把 $\lvert V\rvert=6$、$\lvert E\rvert=12$、六个保留面、$\kappa=1$ 以及 $\mathcal{P}_S=\mathcal{N}_S=\varnothing$ 代入 [@thm-om-appd-signed-first-cohomology-count]，得 $\lvert H^1\rvert\cdot2^{12}=2^{13}$，阶同样是 2，其中梯度无旋由 [@thm-om-appd-bipyramid] 第 2 款给出。下例算出 $d_1(2113)$ 恰在面 0 与面 7 上为 1，所以 $2113$ 代表唯一的非零类：

$$
\ker d_1^{\mathrm{wh}}=\operatorname{im}d_0\;\sqcup\;(2113\oplus\operatorname{im}d_0).
$$

**一般闭曲面。** 把连通闭曲面剖分成有限多个顶点、棱与圆盘面，欧拉示性数为 $\chi=\lvert V\rvert-\lvert E\rvert+\lvert F\rvert$。给每个面取定边界的走向，给每条棱取一个方向，使左面正向走过它；右面反向走过它时取 $\sigma(e)=1$，正向走过时取 $-1$。代入定理要用三个前提，它们来自曲面的几何，不在所引声明的陈述里。面的边界是闭合棱路，梯度沿它相加为零，所以梯度处处无旋。连通曲面去掉有限个顶点仍连通，所以所有的面相连。每个面的边界连通，相邻的面有公共棱，每个顶点又都在某个面的边界上，所以棱图连通，$\kappa=1$。此时唯一的相连类可定向，当且仅当曲面可定向；这也是几何事实，因为 $\varepsilon$ 正是在说把哪些面的走向反过来，才能使相邻两面沿公共棱处处反向。

删去 $k\ge0$ 个面并保留全部顶点与棱。对任意有限加法交换群 $A$，[@thm-om-appd-signed-first-cohomology-count] 给出

$$
\lvert H^1\rvert=
\begin{cases}
\lvert A\rvert^{2-\chi}, & k=0\text{，曲面可定向},\\
\lvert A\rvert^{1-\chi}\,\lvert A[2]\rvert, & k=0\text{，曲面不可定向},\\
\lvert A\rvert^{1-\chi+k}, & k\ge1.
\end{cases}
$$

对任意加法交换群 $A$，[@thm-om-appd-signed-second-cohomology] 相应给出 $H^2\cong A$、$A/2A$ 与 $0$。前两种情形的 $\lvert H^1\rvert$ 相等，当且仅当 $A$ 的每个元素都满足 $2x=0$。射影平面 $\chi=1$，取 $A=\mathbb{Z}/3$ 时 $A[2]=0$，得 $\lvert H^1\rvert=1$，若套用可定向的公式便会误得 $3$。系数取 $\mathbb{F}_2$ 时 $\lvert A[2]\rvert=2$，定向与否没有区别，不删面时 $\dim H^1=2-\chi$，删去 $k\ge1$ 个面时 $\dim H^1=1-\chi+k$。球面 $\chi=2$，正好回到上面的 $0$ 与 $k-1$。
:::

::: {.example #ex-om-appd-curl-2113 title="上链 2113 的逐面旋度（NUM）"}
$2113=1+64+2048=\mathtt{0x841}$，取值为 1 的棱是 $0$（$+X,+Y$）、$6$（$-Y,-Z$）与 $11$（$+X,-Z$）。八个面依次为：

| 面 | 三条棱 | 棱上的值 | 旋度 |
| :---: | :---: | :---: | :---: |
| 0（删去） | $0,4,8$ | $1,0,0$ | $1$ |
| 1 | $0,7,11$ | $1,0,1$ | $0$ |
| 2 | $3,5,8$ | $0,0,0$ | $0$ |
| 3 | $3,6,11$ | $0,1,1$ | $0$ |
| 4 | $1,4,9$ | $0,0,0$ | $0$ |
| 5 | $1,7,10$ | $0,0,0$ | $0$ |
| 6 | $2,5,9$ | $0,0,0$ | $0$ |
| 7（删去） | $2,6,10$ | $0,1,0$ | $1$ |

旋度写成 8 位整数是 $2^0+2^7=129$。

试着为它造势会在哪里失败？令 $\varphi(+X)=0$，得 $\varphi(+Y)=1$、$\varphi(-Y)=0$、$\varphi(+Z)=0$、$\varphi(-Z)=1$。棱 $1$ 为 0，要求 $\varphi(-X)=\varphi(+Y)=1$；棱 $2$ 为 0，要求 $\varphi(-X)=\varphi(-Y)=0$。两条路给出不同的答案。
:::

::: {.figure src="ch23-octahedral-cochains"}
**梯度绕每个面一圈都抵消，$2113$ 却在两个面上各剩一个 1。** 两幅图是同一个八面体摊平后的样子，面 0 在正中，面 7 是最外面的整圈。青色粗棱取 1，圈中的数字是棱号；其余细棱取 0。面号旁的粗体数字是三条棱值模 2 的和，也就是这个面上的旋度。左图各顶点标出势，只有 $+X$ 处为 1，它的梯度 $2313$ 在八个面上的和都是 0。右图的 $2113$ 在棱 $0,6,11$ 上取 1，品红的面 0 与面 7 和为 1，其余六个面和为 0，逐面数值见 [@ex-om-appd-curl-2113]。
:::

$2113$ 的三条棱并非随手挑出。从面 0 跨过棱 $0$ 到面 1，跨过棱 $11$ 到面 3，再跨过棱 $6$ 到面 7，三次各翻转一个符号。它记录了连接两个洞口的一条最短过道，途经的每个面进一次、出一次，旋度抵消，只在两端各剩一个 1。

::: {.viz src="omega-word-stream-lab" preset="two-holes" height="520"}
**旋度 $1$ 沿过道一格一格地走，最后停在两个洞口。** 卡片依次点亮棱 $0,11,6$，品红的面从面 0、1 换到面 0、3，再换到面 0、7；第四步删去这两个面（斜线），留下的六个面旋度全为 $0$。它仍不是梯度：沿 $XY$ 大圆把四条棱的值相加得 $1$（`NUM`，[@thm-om-appd-bipyramid]）。点任意一条棱可以改它的值，八个面上的数随之改变。
:::

姊妹卷 §38.59 的[球面与穿孔带实验卡](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=octahedral-4096-cochain-and-wormhole-h1&lang=zh)把同样的十二条弧画在球面上，可以转着看两个洞怎样相对。

这条过道能不能再短？对任何一对对径面，答案都是否定的，而且三条棱的过道总可以写出来。

::: {.theorem #thm-om-appd-antipodal-three-edges title="对径面之间的三棱代表与下界" lean="D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.crossing_edges_and_curl D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.opposite_defects_iff D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.opposite_defects_minimum"}
把八面体的面记作顶点组 $x=\{s_1X,s_2Y,s_3Z\}$，$s_i\in\{+,-\}$，对径面记作 $-x$。令 $w_x$ 为恰在下面三条棱上取 1 的棱赋值：

$$
\{-s_1X,\,-s_2Y\},\qquad\{-s_1X,\,s_3Z\},\qquad\{s_2Y,\,s_3Z\}.
$$

1. $w_x$ 的旋度恰在 $x$ 与 $-x$ 两个面上为 1。
2. 对任意棱赋值 $f$，$f$ 的旋度恰在 $x$ 与 $-x$ 两个面上为 1，当且仅当存在顶点势 $\varphi$ 使 $f\oplus d_0\varphi=w_x$。
3. 设第 2 款的条件成立，则对任何顶点势 $\psi$，$f\oplus d_0\psi$ 至少在三条棱上取 1，而 $f\oplus d_0\varphi=w_x$ 恰好取到三条。
:::

::: {.proof}
加上梯度不改变旋度，所以与 $w_x$ 相差一个梯度的 $f$，旋度也恰在 $x$ 与 $-x$ 上为 1。反过来设 $f$ 的旋度如此。取 $x$ 的一个顶点，把含它的四个面的旋度相加：$x$ 在其中而 $-x$ 不在，所以和为 1；含该顶点的棱各出现两次而抵消，剩下的是对面那个大圆上四条棱的值之和。三个大圆因此各至少有一条棱取 1。$w_x$ 的旋度直接核对即得。$f\oplus w_x$ 处处无旋，由 [@thm-om-appd-tripartite-exactness] 是梯度。完整证明由 Lean 内核检查。
:::

取 $x$ 为面 7，即 $(-,-,-)$，三条棱是 $\{+X,+Y\}$、$\{+X,-Z\}$、$\{-Y,-Z\}$，也就是棱 $0,11,6$，$w_x$ 正是 $2113$。取 $x$ 为面 0，三条棱是 $2,9,4$，得到同一个类的另一个代表 $4+16+512=532$。

由此还能读出判定环筒上无旋赋值 $e$ 是否为梯度的办法：沿 $XY$ 大圆把 $e_0,e_1,e_2,e_3$ 相加。上半球的四个面是 $0,2,4,6$，把它们的旋度相加时，$XY$ 大圆以外的棱各出现两次而抵消，剩下的正是这个和；其中面 2、4、6 的旋度为零，所以和等于面 0 上的环量。和为 0 时 $e$ 在面 0 上也无旋，面 7 随之无旋，于是 $e$ 是梯度；和为 1 时 $e$ 属于 $2113$ 的类。两个判据都是充要的，而且对任何一对删去的对径面成立：棱赋值 $e$ 是梯度，当且仅当它在保留的六个面上无旋且这个和为 0（[`gradient_iff_even_circle`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.gradient_iff_even_circle)）；$e$ 与 $w_x$ 相差一个梯度，当且仅当它在除 $x$、$-x$ 外的六个面上无旋且这个和为 1（[`crossing_class_iff_odd_circle`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.crossing_class_iff_odd_circle)，$2113$ 是 $x$ 取面 7 的情形）。这个类因此就是绕环筒一圈的环量。逐个检查保留面的旋度察觉不到它，要沿整圈相加才读得出来。

还有两点值得说明。第一，环筒上无旋而不是梯度的赋值，旋度恰在面 0 与面 7 上非零，所以该类的每个代表至少取到三条棱（[`odd_circle_needs_three_edges`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.odd_circle_needs_three_edges)，对任何一对删去的对径面成立）。达到三条的代表恰有六个，对应翻转三个符号的六种次序（`NUM`），$2113$ 与 $532$ 是其中两个。第二，由 [@thm-om-appd-bipyramid] 第 4 款，多出来的类与两个洞是否对径无关。只删一个面时核仍为 32，删去任意两个面时都是 64。第一个洞口不产生新类，从第二个起，每多一个洞口多一个比特。

换一种编号不改变这些事实。《量子计算的几何直觉》[§38.33](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md) 的八面体实验卡把第三个大圆写成 $ZX$，仍按同样的符号次序排列，于是棱 $\{+X,-Z\}$ 的编号由 $11$ 变为 $9$，同一条上链记作 $1+64+512=577=\mathtt{0x241}$。

下面的短片把这一节走成一遍：先看梯度为什么处处无旋，再看打开两个对面以后，$2113$ 怎样骗过剩下的六个面。

::: {.film src="two-holes-in-an-octahedron"}
**逐面检查都通过，绕腰一圈却是奇数。** 八面体摊平成图，面 7 成为最外的整圈；顶点放 0 或 1，两端不同的棱亮成青色，面上的数是三条棱值模 2 的和。八个面全为 0 时，棱值恰好来自某组顶点数（[@thm-om-appd-tripartite-exactness]），$4096$ 种里有 $32$ 种（屏幕计算）。斜线标出打开的面 0 与面 7，$2113$ 在其余六个面上都为 0，走到 $-X$ 的两条路却要求 1 与 0。琥珀色的一圈是棱 $0,1,2,3$，其中只有一条亮着。此时通过的有 $64$ 种（屏幕计算）；绿色面板写出删去任意一组面后的一般计数（[@thm-om-appd-bipyramid]）。
:::

## 23.3 锥同伦为什么在这里停下 {#sec-om-appd-cone-comparison}

[第九章](ch09-telescoping-stokes-and-arc-manifold.md#sec-ch09-simplicial-cone-homotopy)证明过一个看起来更强的正合性。把两处的对象并排，差别便清楚了。

第九章的上链定义在任意顶点类型 $V$ 的**全部**有序顶点组上，系数取自任意加法交换群 $A$，任何两个、三个顶点都算作相连。只要选定基点 $b$，就可令 $(H_1b\,e)(x)=e(b,x)$、$(H_2b\,F)(x,y)=F(b,x,y)$，冻结的一阶恒等式是

$$
\delta_0(H_1b\,e)(x,y)+H_2b\,(\delta_1e)(x,y)=e(x,y)
$$

（[`d0_H1_add_H2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d0_H1_add_H2_d1)）。于是在那个复形里，$\delta_1e=0$ 立刻推出 $e$ 是梯度。

取 $V$ 为六个顶点、$A=\mathbb{F}_2$，第九章的一部分结论可以直接限制到八面体。模 2 时减号消失，$\delta_1\delta_0f=0$（[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)）在八个面上逐点取值，就是这里的 $d_1d_0=0$。梯度沿闭合顶点链求和为零（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)）也同样适用，它给出 $2113$ 不是梯度的又一个理由：沿 $+X\to+Y\to-X\to-Y\to+X$ 相加得 1。

正合性却不能这样限制。锥公式要读 $e(b,x)$ 与 $(\delta_1e)(b,x,y)$，需要基点与其余每个顶点有棱相连，并与每条不含它的棱张成一个面。八面体的每个顶点都有一个不相邻的对径点，取 $b=+X$ 时 $e(+X,-X)$ 没有值。上文造势时，前五个顶点用的正是锥公式，到了 $-X$ 就只能绕路，并靠面上的约束保证各条路一致。因此，球壳上的 $H^1=0$ 不是第九章定理的推论。它来自三部结构，由 [@thm-om-appd-tripartite-exactness] 给出：基点够不着自己那一组的顶点，但任意两个不同组的顶点与第三组的任一点都张成面。

三种情形可以列成一表：

| 复形 | 一阶：无旋是否必为梯度 | 二阶：面赋值是否必为旋度 |
| :--- | :--- | :--- |
| 第九章：任意顶点类型的全部有序顶点组 | 是，锥公式给出势 | 闭合者恰为旋度，锥公式给出边势 |
| 八面体球壳 $\mathcal{O}$ | 是，$32=32$ | 否，$256$ 个中只有 $4096/32=128$ 个 |
| 六面环筒 $\mathcal{O}_{\mathrm{wh}}$ | 否，$64$ 对 $32$ | 是，$4096/64=64$ |

后两行的计数由 [@thm-om-appd-bipyramid] 与 [@rem-om-appd-octahedral-cohomology] 推出，对 4096 个棱赋值逐一枚举得到同样的数（`NUM`）。它们还说明，不仅锥公式写不出来，任何替代它的同伦也会在某一阶失败。环筒上不存在映射 $h_1:C^1\to C^0$ 与 $h_2:\mathbb{F}_2^6\to C^1$，对一切 $e$ 满足 $d_0h_1e+h_2d_1^{\mathrm{wh}}e=e$，两个映射不必可加，也不必把零送到零（[`no_contraction`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.no_contraction)）。理由很短：假如有，代入 $e=0$ 知 $h_2(0)$ 是梯度，再代入 $e=2113$ 便得 $2113=d_0(h_1\,2113)\oplus h_2(0)$ 也是梯度，矛盾。球壳上一阶没有障碍，障碍移到了二阶：八个面旋度之和恒为零，所以只在一个面上取 1 的赋值不是任何棱赋值的旋度。留下的 $H^2(\mathcal{O};\mathbb{F}_2)\cong\mathbb{F}_2$ 由总和读出（[@thm-om-appd-signed-second-cohomology]），这个比特记录的是整张球面，正如 $2113$ 记录的是那条环道。欧拉示性数也随之对上，球壳为 $1-0+1=2$，环筒为 $1-1+0=0$。

## 23.4 相邻结果与证据边界 {#sec-om-appd-circle-cochain-boundaries}

高一维的同类现象已有冻结结果，处理的对象不同，值得对照。

::: {.remark #rem-om-appd-cross-polytope-sharpness title="高一维：四维正轴体的对径缺陷"}
四对对径顶点构成四维正轴体的边界，有 32 个三角形与 16 个四面体。[`opposite_tetrahedra_need_four`](lean:D5/S3/Combinatorics/BinaryCochains/CrossPolytopePath.opposite_tetrahedra_need_four) 对每一对对径四面体给出一条恰在四个三角形上取 1 的模 2 二阶上链，上边缘恰在这两个四面体上非零，并证明加上任何棱赋值的旋度后，非零三角形仍不少于四个。

把它降一维，就是三对对径顶点的八面体：$2113$ 恰在三条棱上取 1，旋度只在两个对径面上非零，加上任何梯度后非零棱仍不少于三条。这由 [@thm-om-appd-antipodal-three-edges] 给出，它与上面的四维结果是两条不同的定理，处理两个不同的复形。八面体上还有一条不限于对径面的估计：设棱赋值 $f$ 的旋度在 $t$ 个面上非零，则可加上一个梯度，使非零棱不超过 $\frac32t$ 条，而且对一切 $f$ 都成立的有理比例常数恰为不小于 $\frac32$ 的那些：对自然数 $p$ 与 $q$，每个 $f$ 都能加上一个梯度使 $q$ 乘非零棱数不超过 $pt$，当且仅当 $3q\le2p$（[`repair_ratio_iff`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.repair_ratio_iff)）。
:::

::: {.remark #rem-om-appd-circle-cochain-sources title="4096 的两种用法、文献来源与证据分层"}
**编码对应（`MODEL`）。** $C^1$ 有 $2^{12}=4096$ 个元素，[第十九章](ch19-closed-4096-and-throat42-coinduction.md) 的闭合变换幺半群 $\mathcal{M}_{4096}$ 也恰有 4096 个字，两者可以用同一组 12 位整数书写。这只是两个有限集合大小相同。$C^1$ 在 $\oplus$ 下是交换群，每个元素都是自己的逆元；$\mathcal{M}_{4096}$ 在复合 $\star$ 下不交换，还含有不可逆元。因此任何双射都不能把一种运算变成另一种，本章关于核、像与上同调的结论也不涉及 $\star$。

**文献来源（`文献结果`）。** 用反对称矩阵的有理式给出正交变换，见 A. Cayley（"Sur quelques propriétés des déterminants gauches", *J. Reine Angew. Math.* **32**, 119–123, 1846, [10.1515/crll.1846.32.119](https://doi.org/10.1515/crll.1846.32.119)），二维情形给出本章的圆坐标，只缺 $(-1,0)$ 一点。以平方量代替长度与角度的有理三角学见 N. J. Wildberger（*Divine Proportions: Rational Trigonometry to Universal Geometry*, Wild Egg, 2005）。用边界关系定义同调，并由此定义各维的贝蒂数，见 H. Poincaré（"Analysis Situs", *J. Éc. Polytech.* (2) **1**, 1895），链与上链的对偶见 J. W. Alexander（"On the chains of a complex and their duals", *Proc. Natl. Acad. Sci. USA* **21**(8), 509–511, 1935, [10.1073/pnas.21.8.509](https://doi.org/10.1073/pnas.21.8.509)）。在网格上以上链实现外微分的系统处理见 A. N. Hirani（*Discrete Exterior Calculus*, 加州理工学院博士论文, 2003, [10.7907/ZHY8-V329](https://doi.org/10.7907/ZHY8-V329)）。可定向与不可定向的闭连通流形，顶阶同调之别是经典结果，见 A. Hatcher（*Algebraic Topology*, Cambridge University Press, 2002, [第 3 章](https://pi.math.cornell.edu/~hatcher/AT/ATch3.pdf)，定理 3.26，第 236 页）；不可定向连通闭曲面二阶上同调的 $A/2A$ 由同章推论 3.28（第 238 页）与万有系数定理 3.2（第 195 页）合并得到。[@thm-om-appd-signed-second-cohomology] 是它们在有限组合数据上的对应形式，并允许多个相连类与任意删面。

**本章的界线。** 带 `lean` 链接的句子以所引声明为准。其中 [@thm-om-appd-rational-circle-group] 所引的七条、正文行内所引的第九章三条、`square_ne_three_mul_square`，以及八面体、环筒与四维正轴体上所引的十条（包括 [@thm-om-appd-tripartite-exactness] 与 [@thm-om-appd-antipodal-three-edges]）在严格端记录为 `strict_omega.axioms: []`，后十条在官方端除 `repair_ratio_iff` 记有 `propext` 外也都是 `[]`。[@thm-om-appd-quadratic-finite-order] 之后关于有限阶元素的五条，两个凯莱定理盒之后所引的 `units_and_norm_one`、`cayley_quotient`、`kernel_iff`、`range_iff` 与 `surjective_iff`，以及曲面一节的十一条严格端声明，严格端记录同样为 `[]`。在官方端，这五条关于有限阶元素的声明记有 `propext`，其中 `finite_order_iff_square_neg_discriminant`、`finite_order_iff_square_neg_three_discriminant` 与 `rational_finite_order_lists` 还记有 `Quot.sound`；曲面一节的两条计数声明记有 `propext` 与 `Quot.sound`；曲面一节的其余九条与凯莱定理盒之后的五条不记公理。其余所引声明没有严格端记录：两个凯莱定理盒与 [@thm-om-appd-quadratic-finite-order] 的盒，以及 [@thm-om-appd-connected-face-removal]、[@thm-om-appd-bipyramid] 第 4 款、[@thm-om-appd-signed-second-cohomology] 与 [@thm-om-appd-signed-first-cohomology-count] 所引的四条声明，声明行都记有 `propext`、`Classical.choice` 和 `Quot.sound`；[@def-om-appd-linked-faces] 与 [@def-om-appd-signed-surface] 处九条定义的记录写在定义盒之后。[@rem-om-appd-octahedral-cohomology] 的论证在本章写全，由有限阶元素的清单读出圆群与曲线 $x^2+xy+y^2=1$ 上各点的步骤、三种复形的对照、球壳二阶的障碍，以及把 $60^\circ$ 点与 $12$ 的有理数问题化到自然数的两步，也在正文给出，都属于 `手工推导`；达到最少棱数的六个代表由枚举得到，属于 `NUM`。八面体与环筒上的具体计数全部以 $\mathbb{F}_2$ 为系数，一般闭曲面的计数公式对任意有限加法交换群成立。
:::

两半合起来看，圆群里没有丢失任何东西，凯莱映射一一对应；八面体上则可以准确说出丢失了什么，只逐面检查六个保留面的旋度，就看不见绕洞一圈的那一个比特。[下一章](ch24-divided-power-jets.md)转向局部，在幂零射流环里读出一个多项式在一点附近的全部二阶信息。
