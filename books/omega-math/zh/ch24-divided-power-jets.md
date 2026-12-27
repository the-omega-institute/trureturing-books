# 第二十四章 幂零射流环上的除幂导数 {#sec-om-appd-divided-power-jets}

[第七章](ch07-second-order-jet-calculus.md)在有理数上建起了二阶幂零射流环 $\mathcal{J}_2(\mathbb{Q})=\mathbb{Q}[\eta]/(\eta^3)$：把 $x+\eta$ 代进函数，三个系数就是函数值、一阶导数和二阶导数的一半。那里的系数都是分数，“一半”随时可以取，非零的数也随时可以作分母。本章只问一件事：**把 $\mathbb{Q}$ 换成任意含幺交换环 $R$ 之后，哪些还成立，读出的第三个分量究竟是什么？**

答案可以先用一个数记住。对 $P=x^4-3x^2+5x+7$，在 $x=2$ 处读出的三元组是 $(21,25,21)$，而 $P''(2)=42$。第三格里的 $21$ 从来没有经过“先算出 $42$，再除以 $2$”这一步，它直接从二项式系数里长出来。到了 $1+1=0$ 的环里，$P''$ 恒为零，除以 $2$ 没有意义，第三格却照样有读数。

本章是[《量子计算的几何直觉》§38.59.2.3](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md#sec-ch38-59-2-3) 中微积分一支的展开。那里把同一个环称作“三阶幂零”，说的是 $\eta$ 的三次方为零；第七章称作“二阶幂零射流环”，说的是保留到二阶系数。两种叫法指同一个 $R[\eta]/(\eta^3)$，本章沿用第七章的叫法。

## 24.1 换掉系数环，先看哪里会断 {#sec-om-appd-jets-coefficients}

第七章的公式里有两处悄悄用到了 $\mathbb{Q}$ 是特征零的域。第一处是求逆的条件“$a_0\ne0$”：在 $\mathbb{Z}$ 里 $2\ne0$，却没有整数能与 $2$ 相乘得 $1$。第二处是把 $a_2$ 读作 $\frac12f''$：在 $\mathbb{F}_4=\{0,1,\omega,\omega+1\}$ 里（$\omega^2=\omega+1$，且 $1+1=0$），$\frac12$ 根本不存在。逐条对照如下（右列为本章要说明的结论）。

| 第七章在 $\mathbb{Q}$ 上的说法 | 在任意含幺交换环 $R$ 上 |
| :--- | :--- |
| 三元组按截断柯西乘积相乘，$\eta^3=0$ | 原样成立 |
| $a$ 可逆当且仅当 $a_0\ne0$ | 改为 $a_0$ 在 $R$ 中可逆 |
| $a_2$ 是 $\frac12f''$ | 改为二阶除幂导数 $f^{[2]}$，它满足 $2f^{[2]}=f''$ |
| $\kappa(x)=1/(1+x^2)$ 处处可读 | 只在 $1+x^2$ 可逆处可读；在 $\mathbb{F}_4$ 中 $x=1$ 使分母为 $1+1=0$ |

::: {.definition #def-om-appd-second-order-jets title="任意交换环上的二阶射流" lean="D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet.instAdd D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet.instMul D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet.increment"}
设 $R$ 为含幺交换环。$R$ 上的**二阶射流**是三元组 $a=(a_0,a_1,a_2)\in R^3$，加法逐分量进行，乘法为

$$
(v_0,d_1,d_2)\cdot(w_0,e_1,e_2)=\bigl(v_0w_0,\;v_0e_1+d_1w_0,\;v_0e_2+d_1e_1+d_2w_0\bigr).
$$

记 $\eta:=(0,1,0)$，并把 $c\in R$ 视为 $(c,0,0)$。全体二阶射流记作 $\mathcal{J}_2(R)$。
:::

所引的 `Jet` 是任意阶 $n$ 的射流，框中取 $n=2$，`Jet.increment` 就是 $\eta$；一般的 $n$ 见[第 24.3 节](#sec-om-appd-jets-taylor)。`Jet.instAdd` 与 `Jet.instMul` 是逐分量加法与截断柯西乘积，框中的两条公式是它们在 $n=2$ 时的写法；常数的嵌入也取自同一模块。这个模块建立在 Mathlib 上，没有严格端记录，不计入零公理：框上所引的四条定义中，`Jet`、`Jet.increment` 与加法的声明行公理为空，乘法的声明行记有标准三公理。`OmegaMath` 里也有任意阶的射流，[@thm-om-appd-jet-taylor] 与 [@thm-om-appd-hasse-chain-rule] 就它陈述。取 $n=2$ 并只留前三个系数，得到的正是框中的三元组，加法、乘法、常数与 $\eta$ 都逐一对应（[`order_two_jets_are_second_order_jets`](lean:D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.order_two_jets_are_second_order_jets)，两端公理记录都是 `[]`）。

乘法规则只含加法和乘法，没有任何除法，所以换系数环时不需要改动一个字。

::: {.remark #rem-om-appd-jet-ring title="任意交换环上的二阶射流环"}
设 $R$ 为含幺交换环。[@def-om-appd-second-order-jets] 的加法与乘法使 $\mathcal{J}_2(R)$ 成为含幺交换环，零元为 $(0,0,0)$，单位元为 $(1,0,0)$，并且

$$
\eta^3=0,\qquad (a_0,a_1,a_2)=a_0+a_1\eta+a_2\eta^2 .
$$

以上由 Lean 验证（[`jet_ring_laws`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_ring_laws)，两端公理记录都是 `[]`）；同一声明还说明，两个常数作为射流相等，当且仅当它们在 $R$ 中相等。所引声明用三个系数直接定义射流，加法与乘法的公式与 [@def-om-appd-second-order-jets] 相同。

这个环就是截断多项式环：保持 $R$ 的元素不动并把 $T$ 送到 $\eta$，给出环同构（手工推导）

$$
R[T]/(T^3)\;\cong\;\mathcal{J}_2(R).
$$

同构的理由如下。考虑只留前三个系数的映射

$$
\pi\colon R[T]\to\mathcal{J}_2(R),\qquad \pi\Bigl(\sum_kc_kT^k\Bigr)=(c_0,c_1,c_2).
$$

它保持加法，是满射，且 $\pi(1)=(1,0,0)$。两个多项式之积的第 $n$ 个系数是 $\sum_{i+j=n}c_id_j$；当 $n\le2$ 时只用到双方的前三个系数，写出来正是定义中的三格，所以 $\pi(fg)=\pi(f)\pi(g)$。环律也由此看得清楚：$R[T]$ 中的结合律、交换律、分配律与单位律都是等式，任取三元组的原像，把等式用 $\pi$ 送过来，便在 $\mathcal{J}_2(R)$ 中逐条成立。

$\pi$ 的核由 $c_0=c_1=c_2=0$ 的多项式组成，它们恰是 $T^3$ 的倍式，即 $\ker\pi=(T^3)$；由环同态基本定理得到所述同构。最后，$\pi(T)=\eta$ 给出 $\eta^3=\pi(T^3)=0$，对 $a_0+a_1T+a_2T^2$ 取像给出第二个等式。
:::

以后把 $T$ 也写作 $\eta$，直接说 $\mathcal{J}_2(R)$ 就是 $R[\eta]/(\eta^3)$；取 $R=\mathbb{Q}$ 便回到 [@def-ch07-jet2-ring]，那里的有理系数 $\eta^3=0$ 有冻结声明 [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)。环已经备好，接下来把 $x+\eta$ 代进去。

## 24.2 手算一次：$x^4-3x^2+5x+7$ {#sec-om-appd-jets-quartic}

先算 $x+\eta$ 的幂。每乘一次，$\eta^3$ 以上的项都落掉：

$$
\begin{aligned}
(x+\eta)^2&=x^2+2x\,\eta+\eta^2,\\
(x+\eta)^4&=x^4+4x^3\,\eta+6x^2\,\eta^2 .
\end{aligned}
$$

第二行里被丢掉的是 $4x\eta^3+\eta^4$。现在逐项相加：

$$
\begin{aligned}
(x+\eta)^4&=x^4&&+\;4x^3\,\eta&&+\;6x^2\,\eta^2,\\
-3(x+\eta)^2&=-3x^2&&-\;6x\,\eta&&-\;3\,\eta^2,\\
5(x+\eta)&=5x&&+\;5\,\eta,&&\\
7&=7.&&&&
\end{aligned}
$$

三列分别求和，得到

$$
P(x+\eta)=(x^4-3x^2+5x+7)+(4x^3-6x+5)\,\eta+(6x^2-3)\,\eta^2 .
$$

在 $x=2$ 处，三列是 $16-12+10+7=21$、$32-12+5=25$、$24-3=21$。

::: {.example #ex-om-appd-quartic-jet title="四次多项式在整点上的射流（手工推导 / NUM）"}
不展开幂也能得到同一结果。用秦九韶—霍纳算法从最高次系数开始，每一步乘以 $x+\eta$ 再加下一个系数；乘以 $x+\eta$ 只是

$$
(r_0,r_1,r_2)\cdot(x,1,0)=(xr_0,\;r_0+xr_1,\;r_1+xr_2).
$$

取 $x=2$，系数依次为 $1,0,-3,5,7$：

$$
(1,0,0)\to(2,1,0)\to(1,4,1)\to(7,9,6)\to(21,25,21).
$$

全程只有整数的加法和乘法。对 $x=-4,\dots,4$ 逐点计算，射流与 $(P,\,4x^3-6x+5,\,6x^2-3)$ 完全一致：

| $x$ | $P(x)$ | $P'(x)$ | 第三分量 | $P''(x)$ |
| :---: | :---: | :---: | :---: | :---: |
| $-4$ | $195$ | $-227$ | $93$ | $186$ |
| $-3$ | $46$ | $-85$ | $51$ | $102$ |
| $-2$ | $1$ | $-15$ | $21$ | $42$ |
| $-1$ | $0$ | $7$ | $3$ | $6$ |
| $0$ | $7$ | $5$ | $-3$ | $-6$ |
| $1$ | $10$ | $3$ | $3$ | $6$ |
| $2$ | $21$ | $25$ | $21$ | $42$ |
| $3$ | $76$ | $95$ | $51$ | $102$ |
| $4$ | $235$ | $237$ | $93$ | $186$ |

最后一列始终是第三分量的两倍。
:::

姊妹卷 §38.59 的[四次曲线实验卡](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=nilpotent-jet3-limitfree-quartic-calculus&lang=zh)把这九个点画在曲线上：在选中的点，切线与二次近似同时贴住四次曲线。

## 24.3 为什么是 $21$ 而不是 $42$ {#sec-om-appd-jets-taylor}

看 $\eta^2$ 前面的系数从哪里来。二项式展开给出

$$
(x+\eta)^k=x^k+k\,x^{k-1}\eta+\binom k2x^{k-2}\eta^2,
$$

其中 $\binom k2$ 数的是从 $k$ 个因子里挑两个取 $\eta$ 的办法，它是整数。求两次导数则得到 $k(k-1)x^{k-2}$，数的是有先后次序的挑法，恰好多算一倍。相邻整数 $k-1$ 与 $k$ 中必有一个偶数，所以“一半”早在整数里就已取好，不需要在 $R$ 里再除。

::: {.definition #def-om-appd-second-divided-derivative title="二阶除幂导数"}
设 $R$ 为含幺交换环，$P=\sum_{k}c_kX^k\in R[X]$。$P$ 的**二阶除幂导数**（又称二阶哈斯—施密特导数）为多项式

$$
P^{[2]}:=\sum_{k\ge2}\binom k2c_kX^{k-2}\in R[X].
$$
:::

::: {.figure src="ch24-quartic-jet-readout"}
**第三分量读出 $21$，恰是二阶导数 $42$ 的一半。** 把 $P=X^4-3X^2+5X+7$ 在 $2+\eta$ 处代入，三组柱依次累加 $1$、$\eta$、$\eta^2$ 前的各项，青色为加，品红为减。三根紫色柱是各组的和 $21,25,21$，即函数值、一阶导数与二阶除幂导数（[@ex-om-appd-quartic-jet]、[@def-om-appd-second-divided-derivative]）。右侧单独的柱是二阶导数 $P''(2)=42$，由两段 $21$ 叠成，虚线标出第三分量与其中一段等高。
:::

“从 $m$ 个因子里挑两个”换成“挑 $k$ 个”，同一笔账照样能记。对自然数 $k$，令 **$k$ 阶除幂导数** $P\mapsto P^{[k]}$ 为可加映射，它把 $cX^m$ 送到 $\binom mk c\,X^{m-k}$，$m<k$ 时送到零；于是 $P^{[0]}=P$、$P^{[1]}=P'$，$k=2$ 就是 [@def-om-appd-second-divided-derivative]。随后的 [@thm-om-appd-jet-taylor] 与 [@thm-om-appd-hasse-chain-rule] 就 `OmegaMath` 的除幂导数陈述，它的 $i$ 次系数正是 $\binom{i+k}{k}c_{i+k}$（[`derivative_coefficients`](lean:D5/S3/Algebra/CommutativeAlgebra/DividedPowerChainRule.derivative_coefficients)）。射流也相应多留几格。这里连减法都用不到，所以系数可以取自交换半环 $R$：它像含幺交换环，只是不要求有相反数，自然数 $\mathbb{N}$ 便是一例。$R$ 上的 **$n$ 阶射流** 是 $a=(a_0,\dots,a_n)$，加法逐分量进行，乘法是截断到 $n$ 次的柯西乘积

$$
(ab)_k=\sum_{i=0}^{k}a_i\,b_{k-i}\qquad(0\le k\le n).
$$

射流的下标总表示取那一次的系数。全体 $n$ 阶射流记作 $\mathcal{J}_n(R)$，它也是交换半环（[`jet_semiring`](lean:D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.jet_semiring)）。把 $r\in R$ 视为常数项为 $r$、其余为零的射流，$\eta$ 是一次项为 $1$、其余为零的射流（$n=0$ 时没有一次项，$\eta=0$）。$R$ 是环且 $n=2$ 时，这就是 [@def-om-appd-second-order-jets]。

::: {.theorem #thm-om-appd-jet-taylor title="任意阶射流代入读出除幂导数" lean="D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.increment_substitution D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.jet_substitution_iff"}
设 $R$ 为交换半环，$n\in\mathbb{N}$，$P$ 取遍 $R[X]$。以下各式在 $\mathcal{J}_n(R)$ 中求值，$k$ 取遍 $0\le k\le n$。

1. **在增量处**，读出 $P$ 的 $k$ 次系数：

   $$
   P(\eta)_k=\operatorname{coeff}_k(P).
   $$

2. **在任意射流处**：设 $d\in\mathcal{J}_n(R)$。等式

   $$
   P(r+d)_k=\sum_{j=0}^{k}P^{[j]}(r)\,(d^{\,j})_k
   $$

   对一切 $P$、一切 $r\in R$ 与一切 $0\le k\le n$ 成立，当且仅当 $d_0=0$。

3. **泰勒读出**：对任意 $x\in R$，

   $$
   P(x+\eta)_k=P^{[k]}(x).
   $$
:::

::: {.proof}
只留前 $n+1$ 个系数的映射 $R[X]\to\mathcal{J}_n(R)$ 保持加法、乘法与常数，并把 $X$ 送到 $\eta$，所以它就是“在 $\eta$ 处求值”，这是第一款。把 $P$ 平移为 $P(X+r)$，由二项式展开，它的 $j$ 次系数恰是 $P^{[j]}(r)$。若 $d_0=0$，$d^{\,j}$ 从 $j$ 次才开始，在 $d$ 处求值时 $k$ 次系数只收到 $j\le k$ 的贡献，这就是第二款的等式。反过来，取 $P=X$、$r=0$、$k=0$，等式左边是 $d_0$，右边是 $0$，所以它对一切 $P$ 与 $r$ 成立时必有 $d_0=0$。对平移后的多项式用第一款，便得第三款。完整证明由 Lean 内核检查。
:::

第二款其实覆盖了每一个射流：任给 $v$，取 $r=v_0$，把 $v$ 的常数项换成零作为 $d$，就有 $v=r+d$。

取 $n=2$，回到三格的情形。对 $v=(v_0,v_1,v_2)$，有 $d=(0,v_1,v_2)$、$d^2=(0,0,v_1^2)$，于是（[`order_two_substitution`](lean:D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.order_two_substitution)）

$$
P(v)=\bigl(P(v_0),\;P'(v_0)\,v_1,\;P'(v_0)\,v_2+P^{[2]}(v_0)\,v_1^2\bigr),
\qquad
P(x+\eta)=\bigl(P(x),\;P'(x),\;P^{[2]}(x)\bigr).
$$

等式 $2P^{[2]}=P''$ 在每个交换环上都成立，逐项来自整数恒等式 $2\binom k2=k(k-1)$；但它能告诉我们多少，要看 $2$ 在 $R$ 里的处境（手工推导）。

- $2$ 可逆，例如 $R=\mathbb{Q}$：$P^{[2]}=\frac12P''$，这正是第七章的读法。
- $2$ 不可逆但不是零因子，例如 $R=\mathbb{Z}$：$P''$ 唯一决定 $P^{[2]}$，只是不能在 $R$ 里写成除法。
- $2$ 是零因子：$P''$ 不再决定 $P^{[2]}$。例如在 $\mathbb{Z}/2730$ 中 $2\cdot1365=0$，多项式 $X^2$ 与 $1366X^2$ 的二阶导数同为 $2$，二阶除幂导数却是 $1$ 与 $1366$。

所以射流的第三分量始终是 $P^{[2]}$；“二阶导数的一半”是它在 $2$ 可逆时的另一个名字。

复合函数也可以这样读。先把 $X+\eta$ 代入 $Q$，再把所得射流代入 $P$；内层射流的高次部分是 $Q$ 的各阶除幂导数，外层按它的幂次收集系数。

::: {.theorem #thm-om-appd-hasse-chain-rule title="任意阶除幂导数的链式法则" lean="D5/S3/Algebra/CommutativeAlgebra/DividedPowerChainRule.chain_rule"}
设 $R$ 为交换半环，$P,Q\in R[X]$，$k\in\mathbb{N}$。在 $R[X]$ 中

$$
(P\circ Q)^{[k]}=\sum_{j=0}^{k}\bigl(P^{[j]}\circ Q\bigr)\cdot\operatorname{coeff}_k\Bigl(\Bigl(\sum_{i=1}^{k}Q^{[i]}\,T^i\Bigr)^{j}\Bigr).
$$

其中 $T$ 是系数环 $R[X]$ 上的新变元，$\operatorname{coeff}_k$ 取 $T^k$ 的系数。
:::

::: {.proof}
以 $R[X]$ 为系数，在 $k$ 阶射流中把 $P\circ Q$ 代到 $X+\eta$ 处。直接代入，由 [@thm-om-appd-jet-taylor] 第三款，$k$ 次系数是 $(P\circ Q)^{[k]}$。先代 $Q$，则得到常数项为 $Q$、高次部分为 $\sum_{i=1}^kQ^{[i]}\eta^i$ 的射流；再代入 $P$，由第二款读出右边。两种次序给出同一个射流。完整证明由 Lean 内核检查。
:::

公式里没有阶乘作分母，所以特征 $2$ 也不例外。取 $k=2$ 与 $k=3$，便是（[`chain_rule_low_orders`](lean:D5/S3/Algebra/CommutativeAlgebra/DividedPowerChainRule.chain_rule_low_orders)）

$$
\begin{aligned}
(P\circ Q)^{[2]}&=P'(Q)\,Q^{[2]}+P^{[2]}(Q)\,(Q')^2,\\
(P\circ Q)^{[3]}&=P'(Q)\,Q^{[3]}+2\,P^{[2]}(Q)\,Q'\,Q^{[2]}+P^{[3]}(Q)\,(Q')^3 .
\end{aligned}
$$

在交换环上把第一式两边乘以 $2$，得到 $(P\circ Q)''=P''(Q)\,(Q')^2+P'(Q)\,Q''$，这是熟悉的二阶链式法则（手工推导）。[@thm-ch07-jet2-algebra-and-chain] 的第三款（[`chain_rule`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.chain_rule)）在有理系数上、内层射流的常数项为零且所用系数有限时，给出了同形的等式。

## 24.4 特征 $2$：$P''$ 熄灭，$P^{[2]}$ 仍在 {#sec-om-appd-jets-char-two}

第三种情形最极端的样子是 $2=0$。此时任何多项式都有 $P''=2P^{[2]}=0$，经典的二阶导数不再携带信息。最短的例子是 $P=X^2$：

$$
(x+\eta)^2=x^2+2x\,\eta+\eta^2=(x^2,\,0,\,1).
$$

一阶导数恒为零，二阶导数恒为零，第三分量却恒为 $1$。只看 $P,P',P''$，在 $x=\omega$ 处 $X^2$ 与常数 $\omega+1$ 的读数都是 $(\omega+1,0,0)$；射流把二者分开为 $(\omega+1,0,1)$ 与 $(\omega+1,0,0)$。

::: {.example #ex-om-appd-f4-jet title="四元域上的一次完整读出（手工推导）"}
在 $\mathbb{F}_4$ 上取 $P=X^3+\omega X^2+1$。因为 $3=1$、$2=0$，

$$
P'=X^2,\qquad P^{[2]}=3X+\omega=X+\omega,\qquad P''=0 .
$$

在 $x=1$ 处，$P(1)=1+\omega+1=\omega$、$P'(1)=1$、$P^{[2]}(1)=\omega+1$。直接代入得到同样的三个数：

$$
(1+\eta)^3+\omega(1+\eta)^2+1=(1+\eta+\eta^2)+(\omega+\omega\eta^2)+1=\omega+\eta+(\omega+1)\eta^2 .
$$

四个点上的射流依次为

| $x$ | $P(x)$ | $P'(x)$ | $P^{[2]}(x)$ |
| :---: | :---: | :---: | :---: |
| $0$ | $1$ | $0$ | $\omega$ |
| $1$ | $\omega$ | $1$ | $\omega+1$ |
| $\omega$ | $1$ | $\omega+1$ | $0$ |
| $\omega+1$ | $\omega+1$ | $\omega$ | $1$ |

这里没有一步用到“除以 $2$”，也没有可用的极限：$\mathbb{F}_4$ 只有四个点，谈不上步长趋于零。
:::

逐行代入，就能看见第三格从哪里来。

::: {.viz src="omega-word-stream-lab" preset="third-slot" height="520"}
**二阶导数归零，第三格照样有读数。** 从上到下每一行乘以 $x+\eta$ 再加下一个系数：灰色箭头是乘以 $x$，青色箭头是乘以 $\eta$、右移一格，全程没有除法。图中系数取自 $\mathbb{F}_4$，$P=X^3+\omega X^2+1$，$x=1$，末行读出 $(\omega,1,\omega+1)$；品红的 $P''$ 是第三格的两倍，在 $1+1=0$ 时为 $0$（`NUM`，[@ex-om-appd-f4-jet]、[@thm-om-appd-jet-taylor]）。换成整数系数的四次式，第三格读 $21$，$P''$ 读 $42$。
:::

有限域还提醒我们两件容易说过头的事（手工推导）。其一，射流读的是**多项式**，不是它在 $R$ 上的取值表。在 $\mathbb{F}_4$ 的四个点上 $X^4$ 与 $X$ 处处相等，射流却是 $(x,0,0)$ 与 $(x,1,0)$。其二，二阶截断也有看不见的东西：在特征 $2$ 中 $4=\binom42=0$，所以 $X^4$ 的射流是 $(x^4,0,0)$，与常数无异；要看见它，须把截断提高到 $\eta^4\neq0$：取 $n=4$，由 [@thm-om-appd-jet-taylor]，$\eta^4$ 的系数读出 $P^{[4]}=1$。

下面的短片把第三格的来历从头讲一遍：先在整数上读出 $21$，再换到 $1+1=0$ 的四元域。

::: {.film src="twenty-one-not-forty-two"}
**第三格数的是两两一对，二阶导数把每一对数了两遍。** 四次式的系数逐行进入三格的梯子，灰色竖箭头乘以 $x$，青色斜箭头把左邻的旧值加过来，末行读出 $(21,25,21)$（[@ex-om-appd-quartic-jet]）。四个因子 $x+\eta$ 中挑两个，琥珀色的有 $6$ 对，白色的分先后有 $12$ 种；在 $x=2$ 处分别给出 $21$ 与 $42$。帕斯卡三角的第 $k$ 列就是第 $k$ 格的权重（[@thm-om-appd-jet-taylor]）。最后同一架梯子在四元域上读出 $(\omega,1,\omega+1)$，品红的 $P''(1)$ 为 $0$（[@ex-om-appd-f4-jet]）。
:::

## 24.5 分母：只求一次逆 {#sec-om-appd-jets-inverse}

多项式只需要加法和乘法。遇到分式，除法才第一次真正出现，而且全部集中在常数项上。

::: {.remark #rem-om-appd-jet-inverse title="二阶射流的可逆判据与求逆公式"}
设 $R$ 为含幺交换环，$b=(b_0,b_1,b_2)\in\mathcal{J}_2(R)$。则 $b$ 可逆当且仅当 $b_0$ 在 $R$ 中可逆；此时逆元唯一，为

$$
b^{-1}=b_0^{-1}\Bigl(1-b_0^{-1}b_1\,\eta+\bigl(b_0^{-2}b_1^2-b_0^{-1}b_2\bigr)\eta^2\Bigr).
$$

这由 Lean 验证（[`jet_inverse_criterion`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_inverse_criterion)，两端公理记录都是 `[]`）。理由如下。若 $bc=1$，比较常数项得 $b_0c_0=1$，故 $b_0$ 可逆。反过来设 $b_0$ 可逆，提出 $b_0$，写 $b=b_0(1+u)$，其中

$$
u=b_0^{-1}b_1\,\eta+b_0^{-1}b_2\,\eta^2,\qquad u^2=b_0^{-2}b_1^2\,\eta^2,\qquad u^3=0 .
$$

于是 $(1+u)(1-u+u^2)=1+u^3=1$，所以 $b_0^{-1}(1-u+u^2)$ 是 $b$ 的逆元；代入 $u$ 与 $u^2$ 即得公式。交换环中的逆元唯一。
:::

$R=\mathbb{Q}$ 时，[@thm-ch07-jet2-algebra-and-chain] 的第二款（[`mul_inv`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.mul_inv)）已经在三系数有限、常数项非零的条件下给出了这个右逆（那里的有理数载体另含一个“未定义”值，所以要写明有限）。换到一般环，公式一字不改，要改的是判据的写法。域里“非零”与“可逆”是一回事，一般环里必须写“可逆”：在 $\mathbb{Z}$ 上，射流可逆当且仅当常数项是 $1$ 或 $-1$（[`integer_jet_inverse_iff`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.integer_jet_inverse_iff)，严格端公理为 `[]`，官方端记有 `propext`），所以 $2+\eta$ 的常数项非零，却没有整系数逆元。

有理式随之有了精确的读数。设 $A,B\in R[X]$，且 $B(x)$ 在 $R$ 中可逆。记 $A(x+\eta)=(a_0,a_1,a_2)$、$B(x+\eta)=(b_0,b_1,b_2)$，则 $f=A/B$ 的射流是 $A(x+\eta)\,B(x+\eta)^{-1}$，三个分量为

$$
f_0=b_0^{-1}a_0,\qquad
f_1=b_0^{-1}(a_1-f_0b_1),\qquad
f_2=b_0^{-1}(a_2-f_1b_1-f_0b_2).
$$

这三格是方程 $B(x+\eta)\,f=A(x+\eta)$ 的唯一解（[`jet_quotient_iff`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_quotient_iff)，对任意两条射流成立，只要求分母的常数项可逆）。整个过程只求了一次逆，就是标量 $b_0^{-1}$；其余仍是加、减、乘。分母的常数项都可逆时，两个射流商 $a/b$ 与 $c/d$ 相等，当且仅当 $ad=cb$（[`jet_quotient_eq_iff`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_quotient_eq_iff)）。所以若 $AB_1=A_1B$ 且两个分母在 $x$ 处都可逆，两种写法给出同一射流：代入 $x+\eta$ 保持乘法（[@thm-om-appd-jet-taylor]），于是 $A(x+\eta)B_1(x+\eta)=A_1(x+\eta)B(x+\eta)$。两条商的声明在两端的公理记录都是 `[]`。

::: {.example #ex-om-appd-rational-jet title="一个整数分式与一个四元域逆元（手工推导）"}
**在 $\mathbb{Z}$ 上。** 取 $f=\dfrac{x^4-3x^2+5x+7}{x^2-3}$，在 $x=2$ 处分母为 $1$，在 $\mathbb{Z}$ 中可逆。分母射流是 $(1,4,1)$，其逆为 $(1,-4,16-1)=(1,-4,15)$。与上文的 $(21,25,21)$ 相乘：

$$
(21,25,21)\cdot(1,-4,15)=(21,\;-84+25,\;315-100+21)=(21,-59,236).
$$

所以 $f(2)=21$、$f'(2)=-59$、$f^{[2]}(2)=236$，而 $f''(2)=472$。分母换成 $x$ 时，$b_0=2$ 在 $\mathbb{Z}$ 中不可逆，这一方法在 $\mathbb{Z}$ 上不给出读数；到 $\mathbb{Q}$ 上才有 $(2+\eta)^{-1}=\bigl(\frac12,-\frac14,\frac18\bigr)$。

**在 $\mathbb{F}_4$ 上。** 求 $1/P$ 在 $x=1$ 处的射流，$P=X^3+\omega X^2+1$ 取自 [@ex-om-appd-f4-jet]，故 $b=(\omega,1,\omega+1)$。由 $\omega(\omega+1)=1$ 得 $b_0^{-1}=\omega+1$，于是

$$
b_0^{-1}b_1=\omega+1,\qquad b_0^{-2}b_1^2=(\omega+1)^2=\omega,\qquad b_0^{-1}b_2=(\omega+1)^2=\omega .
$$

$\eta^2$ 项的两部分相消，$b^{-1}=(\omega+1)\bigl(1+(\omega+1)\eta\bigr)=(\omega+1,\,\omega,\,0)$。乘回去核对三格：$\omega(\omega+1)=1$；$\omega\cdot\omega+1\cdot(\omega+1)=0$；$\omega\cdot0+1\cdot\omega+(\omega+1)(\omega+1)=0$。
:::

## 24.6 数一数可逆射流 {#sec-om-appd-jets-units}

可逆与否只看常数项，后两格完全自由。因此有限环上的可逆射流可以直接数出来。

::: {.remark #rem-om-appd-jet-unit-count title="可逆射流的参数化与个数（手工推导）"}
设 $R$ 为含幺交换环。映射 $(b_0,b_1,b_2)\mapsto\bigl(b_0,(b_1,b_2)\bigr)$ 给出集合之间的双射

$$
\mathcal{J}_2(R)^\times\;\longleftrightarrow\;R^\times\times R^2 .
$$

因此当 $R$ 有限时

$$
\bigl\lvert\mathcal{J}_2(R)^\times\bigr\rvert=\lvert R^\times\rvert\cdot\lvert R\rvert^2 ;
$$

当 $R$ 是 $q$ 元域时，个数为 $(q-1)q^2$。

理由如下。由 [@rem-om-appd-jet-inverse]，$(b_0,b_1,b_2)$ 可逆当且仅当 $b_0\in R^\times$，对 $b_1$ 与 $b_2$ 没有任何限制，这就是所述双射。$R$ 有限时，$b_0$ 有 $\lvert R^\times\rvert$ 种取法，$b_1$ 与 $b_2$ 各有 $\lvert R\rvert$ 种。$q$ 元域的非零元全部可逆，故 $\lvert R^\times\rvert=q-1$。
:::

取 $R=\mathbb{F}_4$，个数是 $3\cdot4^2=48$。$\mathcal{J}_2(\mathbb{F}_4)$ 共有 $4^3=64$ 个射流，不可逆的 $16$ 个正是常数项为零的那些。把其余 $48$ 个逐一代入 [@rem-om-appd-jet-inverse] 的公式再乘回去，每个都得到 $(1,0,0)$（`NUM`）。对[中国剩余环](ch21-crt-2730-and-limb-streams.md) $\mathbb{Z}/2730$，可逆元有 $576$ 个，所以可逆射流有 $576\cdot2730^2=4\,292\,870\,400$ 个（手工推导）。

## 24.7 这套代数到哪里为止 {#sec-om-appd-jets-boundary}

::: {.remark #rem-om-appd-jet-scope title="适用范围、可计算性与文献归属"}
**已经得到的。** 对多项式，任意阶的除幂导数都是有限次加法与乘法的精确输出；对在采样点处分母可逆的有理式，本章给出二阶以内的读数，另加一次标量求逆。全程既不取极限，也不除以阶乘。多项式的代入读出与链式法则由 [@thm-om-appd-jet-taylor] 与 [@thm-om-appd-hasse-chain-rule] 所引的 Lean 声明给出，二阶射流环的环律、可逆判据与射流商的公式由 [@rem-om-appd-jet-ring]、[@rem-om-appd-jet-inverse] 及其后所引的声明给出；有理式的读数是把商的公式用于两个多项式的射流。这些声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`；官方端的记录也都是 `[]`，只有整数射流的判据 `integer_jet_inverse_iff` 与有理系数右逆的 `mul_inv` 记有 `propext`。二阶射流环与截断多项式环的同构以及计数公式是本章的手工推导。这是微积分中代数的那一部分，不是整个微积分。

**没有得到的。** 指数、三角与反正切函数不是多项式。[第八章](ch08-dfinite-jets-and-cayley-unification.md)用 $\mathbb{Q}$ 上的 D-有限射流写出它们的系数：指数与三角函数需要 $\frac1{n!}$，反正切需要 $\frac1{2k+1}$。前者在 $\mathbb{Z}$ 与 $\mathbb{F}_4$ 上都不能照搬，$\exp(\eta)$ 的 $\eta^2$ 系数就已经是 $\frac12$；后者的 $\eta^3$ 系数是 $-\frac13$，也不在 $\mathbb{Z}$ 中。射流本身也不带误差界；它给出一点处的泰勒系数，有限步长处的余项须另行估计。对有理系数多项式，这个估计已有准确形式。$P(x+h)$ 减去二阶射流的预测，恰好等于 $h^3$ 乘以三阶泰勒商，后者是 $x$ 与 $h$ 的显式多项式（[`jet_prediction_error`](lean:D5/S3/Analysis/PolynomialTaylorIncrement.jet_prediction_error)）；只要区间 $J$ 包含 $x$ 与 $x+h$ 之间每个有理点处的 $P^{[3]}$，这个差就落在 $h^3J$ 中（[`jet_prediction_enclosure`](lean:D5/S3/Analysis/PolynomialTaylorIncrement.jet_prediction_enclosure)）。截断在任意阶时也是如此（[`taylor_error_enclosure`](lean:D5/S3/Analysis/PolynomialTaylorIncrement.taylor_error_enclosure)）。对 $J$ 的要求不能再放宽：一个两端不同的区间中的一切点与非零步长都有这样的误差界，当且仅当 $J$ 包含该区间中每个有理点处的那一阶除幂导数（[`taylor_error_enclosure_iff`](lean:D5/S3/Analysis/PolynomialTaylorIncrement.taylor_error_enclosure_iff)）。这几条在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`，官方端记有 `propext`。积分、完备性与微分方程解的收敛都不由本章推出。任意阶射流的形式复合已见第八章，线性差分格式的稳定性与收敛性也有经典的 Lax–Richtmyer 理论（文献结果）；仍属 `OPEN` 的，是把这种带误差界的读数从多项式推广到对初等函数与特殊函数封闭的求导演算，以及为射流网格的具体格式给出到连续解的显式误差界。二者的出处与陈述见[第 19.7 节](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open)。

**可计算性。** 代入读出与链式法则对任意交换半环成立，环结构与可逆判据对任意含幺交换环成立，计数公式只另外要求 $R$ 有限；它们都不要求 $R$ 有“有效表示”。只有真要让机器执行时，才需要能算出 $R$ 的和与积；读分式还需要能算出 $b_0^{-1}$，核对结果则需要能判定相等。这些是运行条件，不是数学前提。

**文献结果。** 不经除法定义的高阶导数，见 H. Hasse 与 F. K. Schmidt（*Noch eine Begründung der Theorie der höheren Differentialquotienten in einem algebraischen Funktionenkörper einer Unbestimmten*, *J. Reine Angew. Math.* **177**, 215–237, 1937, [10.1515/crll.1937.177.215](https://doi.org/10.1515/crll.1937.177.215)）。各阶除幂导数与普通导数的关系是 $k!\,P^{[k]}=P^{(k)}$。用幂零代数刻画邻近点归属 A. Weil（*Théorie des points proches sur les variétés différentiables*, *Géométrie différentielle*, Colloques Internationaux du CNRS **52**, 111–117, Strasbourg, 1953），其在合成微分几何中的发展见 A. Kock（*Synthetic Differential Geometry*, 2nd ed., Cambridge University Press, 2006, [10.1017/CBO9780511550812](https://doi.org/10.1017/CBO9780511550812)）。
:::

回到开头的问题。换掉系数环以后，环的结构、代入读出和求逆都留了下来，只有两处措辞必须收紧：“非零”改为“可逆”，“二阶导数的一半”改为“二阶除幂导数”。第七章在 $\mathbb{Q}$ 上看到的，是这两对说法恰好重合的情形。五根支柱至此各有了一件见证；六卷的全景对照，以及续编与六卷的关系，见[终章](coda.md)。

::: {.viz src="omega-word-stream-lab" height="620"}
**一枚字、一条流，七件可以动手的有限对象。** 第一章的有限视界与续编六章的六张卡收在同一座实验室里。这里另有旋钮、读数、对照小图与各条定理的依据。
:::
