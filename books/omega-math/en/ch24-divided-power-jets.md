# Chapter 24 Divided-Power Derivatives on the Nilpotent Jet Ring {#sec-om-appd-divided-power-jets}

[Chapter 7](ch07-second-order-jet-calculus.md) built the second-order nilpotent jet ring $\mathcal{J}_2(\mathbb{Q})=\mathbb{Q}[\eta]/(\eta^3)$ over the rationals: substitute $x+\eta$ into a function, and the three coefficients are its value, its first derivative and half its second derivative. The coefficients there are fractions, so a half is always available and any nonzero number may serve as a denominator. This chapter asks a single question: **once $\mathbb{Q}$ is replaced by an arbitrary commutative ring $R$ with identity, what survives, and what exactly is the third component?**

One number captures the answer. For $P=x^4-3x^2+5x+7$ the triple read at $x=2$ is $(21,25,21)$, whereas $P''(2)=42$. The $21$ in the third slot is never obtained by first computing $42$ and then halving it; it comes straight out of the binomial coefficients. In a ring where $1+1=0$, the second derivative $P''$ vanishes identically and division by $2$ is meaningless, yet the third slot still reports something.

This chapter develops the calculus strand of [*The Geometric Intuition of Quantum Computing*, §38.59.2.3](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md#sec-ch38-59-2-3). That section calls the ring "third-order nilpotent" because the cube of $\eta$ is zero; Chapter 7 calls it the "second-order nilpotent jet ring" because coefficients are kept through order two. Both names refer to the same $R[\eta]/(\eta^3)$, and we keep the Chapter 7 name.

## 24.1 Changing the Coefficients: Where Does It Break? {#sec-om-appd-jets-coefficients}

The formulas of Chapter 7 quietly use the fact that $\mathbb{Q}$ is a field of characteristic zero in two places. The first is the condition $a_0\ne0$ for inversion: in $\mathbb{Z}$ we have $2\ne0$, but no integer times $2$ gives $1$. The second is reading $a_2$ as $\frac12f''$: in $\mathbb{F}_4=\{0,1,\omega,\omega+1\}$, where $\omega^2=\omega+1$ and $1+1=0$, there is no $\frac12$ at all. The table compares the statements one by one; the right-hand column is what this chapter explains.

| Statement over $\mathbb{Q}$ in Chapter 7 | Over an arbitrary commutative ring $R$ |
| :--- | :--- |
| Triples multiply by the truncated Cauchy product, and $\eta^3=0$ | Holds verbatim |
| $a$ is invertible if and only if $a_0\ne0$ | Replace by: $a_0$ is invertible in $R$ |
| $a_2$ is $\frac12f''$ | Replace by the second divided-power derivative $f^{[2]}$, which satisfies $2f^{[2]}=f''$ |
| $\kappa(x)=1/(1+x^2)$ can be read everywhere | Can be read only where $1+x^2$ is invertible; in $\mathbb{F}_4$ the denominator at $x=1$ is $1+1=0$ |

::: {.definition #def-om-appd-second-order-jets title="Second-order jets over an arbitrary commutative ring" lean="D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet.instAdd D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet.instMul D5/S3/Algebra/CommutativeAlgebra/DividedPowerJets.Jet.increment"}
Let $R$ be a commutative ring with identity. A **second-order jet** over $R$ is a triple $a=(a_0,a_1,a_2)\in R^3$. Addition is componentwise, and multiplication is

$$
(v_0,d_1,d_2)\cdot(w_0,e_1,e_2)=\bigl(v_0w_0,\;v_0e_1+d_1w_0,\;v_0e_2+d_1e_1+d_2w_0\bigr).
$$

Write $\eta:=(0,1,0)$ and identify $c\in R$ with $(c,0,0)$. The set of all second-order jets is denoted $\mathcal{J}_2(R)$.
:::

The cited `Jet` is the jet of arbitrary order $n$, taken here with $n=2$, and `Jet.increment` is $\eta$; general $n$ appears in [Section 24.3](#sec-om-appd-jets-taylor). `Jet.instAdd` and `Jet.instMul` are the componentwise addition and the truncated Cauchy product, and the two rules in the box are these written out for $n=2$; the embedding of constants comes from the same module. That module is built on Mathlib, has no strict-backend record and is not counted as axiom-free: of the four definitions cited on the box, the rows of `Jet`, `Jet.increment` and the addition list no axioms, and the row of the multiplication lists the three standard ones. `OmegaMath` has jets of arbitrary order as well, and [@thm-om-appd-jet-taylor] and [@thm-om-appd-hasse-chain-rule] are stated for them. With $n=2$, keeping the first three coefficients gives exactly the triples of the box, and addition, multiplication, constants and $\eta$ correspond one by one ([`order_two_jets_are_second_order_jets`](lean:D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.order_two_jets_are_second_order_jets), with the axiom record `[]` in both backends).

The multiplication rule involves only addition and multiplication, never division, so nothing in it has to change with the coefficient ring.

::: {.remark #rem-om-appd-jet-ring title="The second-order jet ring over an arbitrary commutative ring"}
Let $R$ be a commutative ring with identity. The addition and multiplication of [@def-om-appd-second-order-jets] make $\mathcal{J}_2(R)$ a commutative ring with zero $(0,0,0)$ and identity $(1,0,0)$, and

$$
\eta^3=0,\qquad (a_0,a_1,a_2)=a_0+a_1\eta+a_2\eta^2 .
$$

Lean verifies these statements ([`jet_ring_laws`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_ring_laws), with the axiom record `[]` in both backends). The same declaration shows that two constants are equal as jets if and only if they are equal in $R$. The cited declarations define a jet directly by its three coefficients, with the same formulas for addition and multiplication as [@def-om-appd-second-order-jets].

This ring is the ring of truncated polynomials: fixing the elements of $R$ and sending $T$ to $\eta$ gives a ring isomorphism (manual derivation)

$$
R[T]/(T^3)\;\cong\;\mathcal{J}_2(R).
$$

The argument for the isomorphism runs as follows. Consider the map that keeps only the first three coefficients,

$$
\pi\colon R[T]\to\mathcal{J}_2(R),\qquad \pi\Bigl(\sum_kc_kT^k\Bigr)=(c_0,c_1,c_2).
$$

It preserves addition, is surjective, and satisfies $\pi(1)=(1,0,0)$. The $n$-th coefficient of a product of two polynomials is $\sum_{i+j=n}c_id_j$; for $n\le2$ it uses only the first three coefficients of each factor, and written out it is exactly the three slots of the definition, so $\pi(fg)=\pi(f)\pi(g)$. This also makes the ring laws plain. Associativity, commutativity, distributivity and the identity law are equations that hold in $R[T]$. Choose preimages of the given triples and carry each equation across by $\pi$; it then holds in $\mathcal{J}_2(R)$.

The kernel of $\pi$ consists of the polynomials with $c_0=c_1=c_2=0$, which are precisely the multiples of $T^3$, so $\ker\pi=(T^3)$, and the first isomorphism theorem gives the stated isomorphism. Finally, $\pi(T)=\eta$ yields $\eta^3=\pi(T^3)=0$, and the image of $a_0+a_1T+a_2T^2$ yields the second identity.
:::

From now on we write $\eta$ for $T$ as well and simply say that $\mathcal{J}_2(R)$ is $R[\eta]/(\eta^3)$; for $R=\mathbb{Q}$ this is [@def-ch07-jet2-ring], where the rational case of $\eta^3=0$ has the frozen declaration [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube). With the ring in place, we can substitute $x+\eta$.

## 24.2 One Computation by Hand: $x^4-3x^2+5x+7$ {#sec-om-appd-jets-quartic}

Start with the powers of $x+\eta$. At each multiplication, everything from $\eta^3$ upward drops out:

$$
\begin{aligned}
(x+\eta)^2&=x^2+2x\,\eta+\eta^2,\\
(x+\eta)^4&=x^4+4x^3\,\eta+6x^2\,\eta^2 .
\end{aligned}
$$

The terms lost from the second line are $4x\eta^3+\eta^4$. Now add term by term:

$$
\begin{aligned}
(x+\eta)^4&=x^4&&+\;4x^3\,\eta&&+\;6x^2\,\eta^2,\\
-3(x+\eta)^2&=-3x^2&&-\;6x\,\eta&&-\;3\,\eta^2,\\
5(x+\eta)&=5x&&+\;5\,\eta,&&\\
7&=7.&&&&
\end{aligned}
$$

Summing the three columns gives

$$
P(x+\eta)=(x^4-3x^2+5x+7)+(4x^3-6x+5)\,\eta+(6x^2-3)\,\eta^2 .
$$

At $x=2$ the columns are $16-12+10+7=21$, $32-12+5=25$ and $24-3=21$.

::: {.example #ex-om-appd-quartic-jet title="Jets of a quartic at integer points (manual derivation / NUM)"}
The same result can be reached without expanding any powers. Horner's scheme starts from the leading coefficient and at each step multiplies by $x+\eta$ and adds the next coefficient. Multiplication by $x+\eta$ is just

$$
(r_0,r_1,r_2)\cdot(x,1,0)=(xr_0,\;r_0+xr_1,\;r_1+xr_2).
$$

For $x=2$, with coefficients $1,0,-3,5,7$ in turn:

$$
(1,0,0)\to(2,1,0)\to(1,4,1)\to(7,9,6)\to(21,25,21).
$$

Only integer additions and multiplications occur. Evaluated point by point for $x=-4,\dots,4$, the jet agrees exactly with $(P,\,4x^3-6x+5,\,6x^2-3)$:

| $x$ | $P(x)$ | $P'(x)$ | Third component | $P''(x)$ |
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

The last column is always twice the third component.
:::

The [quartic-curve card](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=nilpotent-jet3-limitfree-quartic-calculus&lang=en) of §38.59 in the companion volume places these nine points on the curve. At the chosen point the tangent line and the quadratic approximation both hug the quartic.

## 24.3 Why $21$ and Not $42$ {#sec-om-appd-jets-taylor}

Look at where the coefficient of $\eta^2$ comes from. The binomial expansion gives

$$
(x+\eta)^k=x^k+k\,x^{k-1}\eta+\binom k2x^{k-2}\eta^2,
$$

where $\binom k2$ counts the ways to choose the two factors that contribute $\eta$; it is an integer. Differentiating twice gives $k(k-1)x^{k-2}$, which counts ordered choices and is therefore exactly twice as large. One of the consecutive integers $k-1$ and $k$ is even, so the halving has already been done among the integers, and nothing remains to be divided in $R$.

::: {.definition #def-om-appd-second-divided-derivative title="Second divided-power derivative"}
Let $R$ be a commutative ring with identity and $P=\sum_{k}c_kX^k\in R[X]$. The **second divided-power derivative** of $P$, also called its second Hasse–Schmidt derivative, is the polynomial

$$
P^{[2]}:=\sum_{k\ge2}\binom k2c_kX^{k-2}\in R[X].
$$
:::

::: {.figure src="ch24-quartic-jet-readout"}
**The third slot reads $21$, exactly half of the second derivative $42$.** Substitute $2+\eta$ into $P=X^4-3X^2+5X+7$. The three groups of bars add up the terms in front of $1$, $\eta$ and $\eta^2$, with cyan added and magenta subtracted. The three violet bars are the sums $21,25,21$: the value, the first derivative and the second divided-power derivative ([@ex-om-appd-quartic-jet], [@def-om-appd-second-divided-derivative]). The separate bar on the right is the second derivative $P''(2)=42$, stacked from two blocks of $21$. The dashed line shows that the third slot is as tall as one block.
:::

Replace "choose two of the $m$ factors" by "choose $k$ of them" and the same bookkeeping still works. For a natural number $k$, let the **divided-power derivative of order $k$**, $P\mapsto P^{[k]}$, be the additive map that sends $cX^m$ to $\binom mk c\,X^{m-k}$, and to zero when $m<k$. Thus $P^{[0]}=P$ and $P^{[1]}=P'$, and $k=2$ is [@def-om-appd-second-divided-derivative]. The theorems [@thm-om-appd-jet-taylor] and [@thm-om-appd-hasse-chain-rule] below are stated for the divided-power derivative of `OmegaMath`, whose coefficient in degree $i$ is exactly $\binom{i+k}{k}c_{i+k}$ ([`derivative_coefficients`](lean:D5/S3/Algebra/CommutativeAlgebra/DividedPowerChainRule.derivative_coefficients)). Jets keep correspondingly more slots. Not even subtraction is needed here, so the coefficients may come from a commutative semiring $R$, which is like a commutative ring with identity except that negatives need not exist; the natural numbers $\mathbb{N}$ are an example. A **jet of order $n$** over $R$ is $a=(a_0,\dots,a_n)$. Addition is componentwise, and multiplication is the Cauchy product truncated at degree $n$:

$$
(ab)_k=\sum_{i=0}^{k}a_i\,b_{k-i}\qquad(0\le k\le n).
$$

A subscript on a jet always takes the coefficient in that degree. The set of all jets of order $n$ is denoted $\mathcal{J}_n(R)$ and is again a commutative semiring ([`jet_semiring`](lean:D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.jet_semiring)). An element $r\in R$ is identified with the jet whose constant term is $r$ and whose other terms are zero, and $\eta$ is the jet with a $1$ in degree one and zeros elsewhere (for $n=0$ there is no degree one, and $\eta=0$). When $R$ is a ring and $n=2$, this is [@def-om-appd-second-order-jets].

::: {.theorem #thm-om-appd-jet-taylor title="Jet substitution of any order reads the divided-power derivatives" lean="D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.increment_substitution D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.jet_substitution_iff"}
Let $R$ be a commutative semiring and $n\in\mathbb{N}$, and let $P$ range over $R[X]$. All evaluations below take place in $\mathcal{J}_n(R)$, and $k$ ranges over $0\le k\le n$.

1. **At the increment**, the coefficient of $P$ in degree $k$ is read:

   $$
   P(\eta)_k=\operatorname{coeff}_k(P).
   $$

2. **At an arbitrary jet**: let $d\in\mathcal{J}_n(R)$. The equation

   $$
   P(r+d)_k=\sum_{j=0}^{k}P^{[j]}(r)\,(d^{\,j})_k
   $$

   holds for all $P$, all $r\in R$ and all $0\le k\le n$ if and only if $d_0=0$.

3. **Taylor readout**: for every $x\in R$,

   $$
   P(x+\eta)_k=P^{[k]}(x).
   $$
:::

::: {.proof}
The map $R[X]\to\mathcal{J}_n(R)$ that keeps the first $n+1$ coefficients preserves addition, multiplication and constants, and sends $X$ to $\eta$. It is therefore evaluation at $\eta$, which is part 1. Translate $P$ to $P(X+r)$; by the binomial expansion, its coefficient in degree $j$ is exactly $P^{[j]}(r)$. If $d_0=0$, then $d^{\,j}$ starts only in degree $j$, so on evaluating at $d$ the coefficient in degree $k$ receives contributions only from $j\le k$, which is the equation of part 2. Conversely, for $P=X$, $r=0$ and $k=0$ the left side is $d_0$ and the right side is $0$, so if the equation holds for all $P$ and $r$, then $d_0=0$. Applying part 1 to the translated polynomial gives part 3. The full proof is checked by the Lean kernel.
:::

Part 2 in fact covers every jet: given $v$, take $r=v_0$ and let $d$ be $v$ with its constant term replaced by zero, so that $v=r+d$.

Take $n=2$ to return to three slots. For $v=(v_0,v_1,v_2)$ we have $d=(0,v_1,v_2)$ and $d^2=(0,0,v_1^2)$, hence ([`order_two_substitution`](lean:D5/S3/Algebra/CommutativeAlgebra/SemiringJetSubstitution.order_two_substitution))

$$
P(v)=\bigl(P(v_0),\;P'(v_0)\,v_1,\;P'(v_0)\,v_2+P^{[2]}(v_0)\,v_1^2\bigr),
\qquad
P(x+\eta)=\bigl(P(x),\;P'(x),\;P^{[2]}(x)\bigr).
$$

The identity $2P^{[2]}=P''$ holds over every commutative ring, term by term from the integer identity $2\binom k2=k(k-1)$, but how much it tells us depends on the status of $2$ in $R$ (manual derivation).

- If $2$ is invertible, as in $R=\mathbb{Q}$, then $P^{[2]}=\frac12P''$, which is the Chapter 7 reading.
- If $2$ is not invertible but is not a zero divisor, as in $R=\mathbb{Z}$, then $P''$ determines $P^{[2]}$ uniquely, although the relation cannot be written as a division in $R$.
- If $2$ is a zero divisor, $P''$ no longer determines $P^{[2]}$. In $\mathbb{Z}/2730$, for instance, $2\cdot1365=0$, and the polynomials $X^2$ and $1366X^2$ both have second derivative $2$, while their second divided-power derivatives are $1$ and $1366$.

The third component of the jet is therefore always $P^{[2]}$; "half the second derivative" is another name for it when $2$ is invertible.

Compositions can be read in the same way. Substitute $X+\eta$ into $Q$ first, and then substitute the resulting jet into $P$. The higher part of the inner jet consists of the divided-power derivatives of $Q$, and the outer substitution collects coefficients from its powers.

::: {.theorem #thm-om-appd-hasse-chain-rule title="Chain rule for divided-power derivatives of any order" lean="D5/S3/Algebra/CommutativeAlgebra/DividedPowerChainRule.chain_rule"}
Let $R$ be a commutative semiring, $P,Q\in R[X]$ and $k\in\mathbb{N}$. In $R[X]$,

$$
(P\circ Q)^{[k]}=\sum_{j=0}^{k}\bigl(P^{[j]}\circ Q\bigr)\cdot\operatorname{coeff}_k\Bigl(\Bigl(\sum_{i=1}^{k}Q^{[i]}\,T^i\Bigr)^{j}\Bigr).
$$

where $T$ is a new indeterminate over the coefficient ring $R[X]$ and $\operatorname{coeff}_k$ takes the coefficient of $T^k$.
:::

::: {.proof}
Work with coefficients in $R[X]$ and substitute $X+\eta$ into $P\circ Q$ in the jets of order $k$. Substituting directly, part 3 of [@thm-om-appd-jet-taylor] shows that the coefficient in degree $k$ is $(P\circ Q)^{[k]}$. Substituting into $Q$ first gives a jet with constant term $Q$ and higher part $\sum_{i=1}^kQ^{[i]}\eta^i$; substituting that into $P$, part 2 reads off the right side. Both orders produce the same jet. The full proof is checked by the Lean kernel.
:::

No factorial appears in a denominator, so characteristic $2$ is no exception. For $k=2$ and $k=3$ it reads ([`chain_rule_low_orders`](lean:D5/S3/Algebra/CommutativeAlgebra/DividedPowerChainRule.chain_rule_low_orders))

$$
\begin{aligned}
(P\circ Q)^{[2]}&=P'(Q)\,Q^{[2]}+P^{[2]}(Q)\,(Q')^2,\\
(P\circ Q)^{[3]}&=P'(Q)\,Q^{[3]}+2\,P^{[2]}(Q)\,Q'\,Q^{[2]}+P^{[3]}(Q)\,(Q')^3 .
\end{aligned}
$$

Over a commutative ring, doubling both sides of the first line gives $(P\circ Q)''=P''(Q)\,(Q')^2+P'(Q)\,Q''$, the familiar second-order chain rule (manual derivation). Part 3 of [@thm-ch07-jet2-algebra-and-chain] ([`chain_rule`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.chain_rule)) gives an equation of the same shape for rational coefficients, when the inner jet has zero constant term and the coefficients involved are finite.

## 24.4 Characteristic $2$: $P''$ Goes Dark, $P^{[2]}$ Does Not {#sec-om-appd-jets-char-two}

The extreme form of the third case is $2=0$. Every polynomial then has $P''=2P^{[2]}=0$, and the classical second derivative carries no information. The shortest example is $P=X^2$:

$$
(x+\eta)^2=x^2+2x\,\eta+\eta^2=(x^2,\,0,\,1).
$$

The first derivative is identically zero, the second derivative is identically zero, and the third component is identically $1$. Judged by $P,P',P''$ alone, $X^2$ and the constant $\omega+1$ both read $(\omega+1,0,0)$ at $x=\omega$. Their jets, $(\omega+1,0,1)$ and $(\omega+1,0,0)$, tell them apart.

::: {.example #ex-om-appd-f4-jet title="One complete readout over the four-element field (manual derivation)"}
Over $\mathbb{F}_4$ take $P=X^3+\omega X^2+1$. Since $3=1$ and $2=0$,

$$
P'=X^2,\qquad P^{[2]}=3X+\omega=X+\omega,\qquad P''=0 .
$$

At $x=1$ this gives $P(1)=1+\omega+1=\omega$, $P'(1)=1$ and $P^{[2]}(1)=\omega+1$. Direct substitution produces the same three numbers:

$$
(1+\eta)^3+\omega(1+\eta)^2+1=(1+\eta+\eta^2)+(\omega+\omega\eta^2)+1=\omega+\eta+(\omega+1)\eta^2 .
$$

The jets at the four points are

| $x$ | $P(x)$ | $P'(x)$ | $P^{[2]}(x)$ |
| :---: | :---: | :---: | :---: |
| $0$ | $1$ | $0$ | $\omega$ |
| $1$ | $\omega$ | $1$ | $\omega+1$ |
| $\omega$ | $1$ | $\omega+1$ | $0$ |
| $\omega+1$ | $\omega+1$ | $\omega$ | $1$ |

No step divides by $2$, and no limit is available either: $\mathbb{F}_4$ has only four points, so there is no step size to send to zero.
:::

Carry out the substitution row by row to see where the third slot comes from.

::: {.viz src="omega-word-stream-lab" preset="third-slot" height="520"}
**The second derivative vanishes, and the third slot still has a reading.** From top to bottom, each row is multiplied by $x+\eta$ and the next coefficient is added. Gray arrows multiply by $x$; cyan arrows multiply by $\eta$ and move one slot to the right. Nothing is ever divided. Here the coefficients lie in $\mathbb{F}_4$, $P=X^3+\omega X^2+1$ and $x=1$, and the last row reads $(\omega,1,\omega+1)$. The magenta $P''$ is twice the third slot, which is $0$ when $1+1=0$ (`NUM`, [@ex-om-appd-f4-jet], [@thm-om-appd-jet-taylor]). With the quartic over the integers the third slot reads $21$ and $P''$ reads $42$.
:::

Finite fields also warn against two overstatements (manual derivation). First, a jet reads the **polynomial**, not its table of values on $R$. At all four points of $\mathbb{F}_4$ the polynomials $X^4$ and $X$ agree, yet their jets are $(x,0,0)$ and $(x,1,0)$. Second, truncation at order two has blind spots of its own: in characteristic $2$ we have $4=\binom42=0$, so the jet of $X^4$ is $(x^4,0,0)$, the same as that of a constant. To see $X^4$, the truncation must be raised so that $\eta^4\neq0$: for $n=4$, by [@thm-om-appd-jet-taylor], the coefficient of $\eta^4$ reads $P^{[4]}=1$.

The film below retells where the third slot comes from, first reading $21$ over the integers and then moving to the field with four elements, where $1+1=0$.

::: {.film src="twenty-one-not-forty-two"}
**The third slot counts pairs; the second derivative counts every pair twice.** The coefficients of the quartic enter a three-slot ladder row by row. Gray vertical arrows multiply by $x$, cyan diagonal arrows add the old value on the left, and the last row reads $(21,25,21)$ ([@ex-om-appd-quartic-jet]). Picking two of four factors $x+\eta$ gives $6$ amber pairs, or $12$ white picks when order matters; at $x=2$ these lead to $21$ and $42$. Column $k$ of Pascal's triangle holds the weights of slot $k$ ([@thm-om-appd-jet-taylor]). At the end the same ladder over the four-element field reads $(\omega,1,\omega+1)$, while the magenta $P''(1)$ is $0$ ([@ex-om-appd-f4-jet]).
:::

## 24.5 Denominators: Invert Once {#sec-om-appd-jets-inverse}

Polynomials need only addition and multiplication. Division enters for the first time with fractions, and all of it is concentrated in the constant term.

::: {.remark #rem-om-appd-jet-inverse title="Invertibility criterion and inverse formula for second-order jets"}
Let $R$ be a commutative ring with identity and $b=(b_0,b_1,b_2)\in\mathcal{J}_2(R)$. Then $b$ is invertible if and only if $b_0$ is invertible in $R$, and in that case the inverse is unique and equals

$$
b^{-1}=b_0^{-1}\Bigl(1-b_0^{-1}b_1\,\eta+\bigl(b_0^{-2}b_1^2-b_0^{-1}b_2\bigr)\eta^2\Bigr).
$$

Lean verifies this ([`jet_inverse_criterion`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_inverse_criterion), with the axiom record `[]` in both backends). The argument runs as follows. If $bc=1$, comparing constant terms gives $b_0c_0=1$, so $b_0$ is invertible. Conversely, let $b_0$ be invertible, factor it out, and write $b=b_0(1+u)$ with

$$
u=b_0^{-1}b_1\,\eta+b_0^{-1}b_2\,\eta^2,\qquad u^2=b_0^{-2}b_1^2\,\eta^2,\qquad u^3=0 .
$$

Then $(1+u)(1-u+u^2)=1+u^3=1$, so $b_0^{-1}(1-u+u^2)$ is an inverse of $b$; substituting $u$ and $u^2$ gives the formula. Inverses in a commutative ring are unique.
:::

For $R=\mathbb{Q}$, part 2 of [@thm-ch07-jet2-algebra-and-chain] ([`mul_inv`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.mul_inv)) already supplies this right inverse when all three coefficients are finite and the constant term is nonzero. (The carrier of rationals used there also contains an "undefined" value, which is why finiteness is stated.) Over a general ring the formula stays exactly the same; what has to change is the wording of the criterion. In a field, nonzero and invertible mean the same thing; in a general ring the condition has to say invertible. Over $\mathbb{Z}$ a jet is invertible if and only if its constant term is $1$ or $-1$ ([`integer_jet_inverse_iff`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.integer_jet_inverse_iff), with axioms `[]` in the strict backend and `propext` in the official one), so $2+\eta$ has a nonzero constant term but no inverse with integer coefficients.

Rational functions now have exact readings. Let $A,B\in R[X]$ with $B(x)$ invertible in $R$, and write $A(x+\eta)=(a_0,a_1,a_2)$ and $B(x+\eta)=(b_0,b_1,b_2)$. The jet of $f=A/B$ is $A(x+\eta)\,B(x+\eta)^{-1}$, with components

$$
f_0=b_0^{-1}a_0,\qquad
f_1=b_0^{-1}(a_1-f_0b_1),\qquad
f_2=b_0^{-1}(a_2-f_1b_1-f_0b_2).
$$

These three slots are the only solution of $B(x+\eta)\,f=A(x+\eta)$ ([`jet_quotient_iff`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_quotient_iff), valid for any two jets as soon as the constant term of the denominator is invertible). The whole computation performs one inversion, that of the scalar $b_0$; everything else is addition, subtraction and multiplication. When both denominators have invertible constant terms, two quotients of jets $a/b$ and $c/d$ are equal if and only if $ad=cb$ ([`jet_quotient_eq_iff`](lean:D5/S3/Algebra/CommutativeAlgebra/SecondOrderJetRing.jet_quotient_eq_iff)). So if $AB_1=A_1B$ and both denominators are invertible at $x$, the two representations give the same jet: substituting $x+\eta$ respects products ([@thm-om-appd-jet-taylor]), hence $A(x+\eta)B_1(x+\eta)=A_1(x+\eta)B(x+\eta)$. The two declarations on quotients have the axiom record `[]` in both backends.

::: {.example #ex-om-appd-rational-jet title="An integer fraction and an inverse over the four-element field (manual derivation)"}
**Over $\mathbb{Z}$.** Take $f=\dfrac{x^4-3x^2+5x+7}{x^2-3}$. At $x=2$ the denominator is $1$, which is invertible in $\mathbb{Z}$. The denominator jet is $(1,4,1)$, with inverse $(1,-4,16-1)=(1,-4,15)$. Multiplying by the jet $(21,25,21)$ found above:

$$
(21,25,21)\cdot(1,-4,15)=(21,\;-84+25,\;315-100+21)=(21,-59,236).
$$

Hence $f(2)=21$, $f'(2)=-59$ and $f^{[2]}(2)=236$, while $f''(2)=472$. If the denominator is $x$ instead, $b_0=2$ is not invertible in $\mathbb{Z}$ and the method gives no reading over $\mathbb{Z}$; only over $\mathbb{Q}$ do we get $(2+\eta)^{-1}=\bigl(\frac12,-\frac14,\frac18\bigr)$.

**Over $\mathbb{F}_4$.** Find the jet of $1/P$ at $x=1$, with $P=X^3+\omega X^2+1$ from [@ex-om-appd-f4-jet], so that $b=(\omega,1,\omega+1)$. From $\omega(\omega+1)=1$ we get $b_0^{-1}=\omega+1$, and therefore

$$
b_0^{-1}b_1=\omega+1,\qquad b_0^{-2}b_1^2=(\omega+1)^2=\omega,\qquad b_0^{-1}b_2=(\omega+1)^2=\omega .
$$

The two parts of the $\eta^2$ term cancel, and $b^{-1}=(\omega+1)\bigl(1+(\omega+1)\eta\bigr)=(\omega+1,\,\omega,\,0)$. Multiplying back checks all three slots: $\omega(\omega+1)=1$; $\omega\cdot\omega+1\cdot(\omega+1)=0$; $\omega\cdot0+1\cdot\omega+(\omega+1)(\omega+1)=0$.
:::

## 24.6 Counting Invertible Jets {#sec-om-appd-jets-units}

Invertibility depends only on the constant term, and the other two slots are completely free. Over a finite ring, the invertible jets can therefore be counted directly.

::: {.remark #rem-om-appd-jet-unit-count title="Parametrizing and counting invertible jets (manual derivation)"}
Let $R$ be a commutative ring with identity. The map $(b_0,b_1,b_2)\mapsto\bigl(b_0,(b_1,b_2)\bigr)$ is a bijection of sets

$$
\mathcal{J}_2(R)^\times\;\longleftrightarrow\;R^\times\times R^2 .
$$

Hence, when $R$ is finite,

$$
\bigl\lvert\mathcal{J}_2(R)^\times\bigr\rvert=\lvert R^\times\rvert\cdot\lvert R\rvert^2 ;
$$

when $R$ is a field with $q$ elements, the number is $(q-1)q^2$.

The argument runs as follows. By [@rem-om-appd-jet-inverse], $(b_0,b_1,b_2)$ is invertible if and only if $b_0\in R^\times$, with no restriction at all on $b_1$ and $b_2$; this is the stated bijection. When $R$ is finite, there are $\lvert R^\times\rvert$ choices for $b_0$ and $\lvert R\rvert$ choices for each of $b_1$ and $b_2$. In a field with $q$ elements every nonzero element is invertible, so $\lvert R^\times\rvert=q-1$.
:::

For $R=\mathbb{F}_4$ the number is $3\cdot4^2=48$. There are $4^3=64$ jets in $\mathcal{J}_2(\mathbb{F}_4)$, and the $16$ that are not invertible are exactly those with zero constant term. Putting each of the other $48$ into the formula of [@rem-om-appd-jet-inverse] and multiplying back gives $(1,0,0)$ every time (`NUM`). For the [Chinese remainder ring](ch21-crt-2730-and-limb-streams.md) $\mathbb{Z}/2730$, which has $576$ invertible elements, the number of invertible jets is $576\cdot2730^2=4\,292\,870\,400$ (manual derivation).

## 24.7 Where This Algebra Stops {#sec-om-appd-jets-boundary}

::: {.remark #rem-om-appd-jet-scope title="Scope, computability and literature"}
**What has been obtained.** For polynomials, the divided-power derivatives of every order are exact outputs of finitely many additions and multiplications. For rational functions whose denominator is invertible at the sample point, this chapter gives the readings through order two, at the cost of one scalar inversion. No limit is taken anywhere, and nothing is divided by a factorial. For polynomials, the readout by substitution and the chain rule are given by the Lean declarations cited in [@thm-om-appd-jet-taylor] and [@thm-om-appd-hasse-chain-rule]. The ring laws of second-order jets, the invertibility criterion and the formulas for quotients of jets are given by the declarations cited in [@rem-om-appd-jet-ring], in [@rem-om-appd-jet-inverse] and in the text after it; the readings of rational functions apply the quotient formulas to the jets of two polynomials. In the strict backend all these declarations use only `OmegaInit` and `OmegaMath` and record the axioms `[]`; the official records are `[]` as well, except that the criterion for integer jets, `integer_jet_inverse_iff`, and the right inverse over the rationals, `mul_inv`, record `propext`. The isomorphism between second-order jets and truncated polynomials and the counting formula are manual derivations in this chapter. This is the algebraic part of calculus, not the whole of it.

**What has not.** The exponential, trigonometric and arctangent functions are not polynomials. [Chapter 8](ch08-dfinite-jets-and-cayley-unification.md) writes their coefficients as D-finite jets over $\mathbb{Q}$: the exponential and trigonometric functions need $\frac1{n!}$, and the arctangent needs $\frac1{2k+1}$. The former cannot be carried over verbatim to $\mathbb{Z}$ or to $\mathbb{F}_4$, since the $\eta^2$ coefficient of $\exp(\eta)$ is already $\frac12$; the latter has $\eta^3$ coefficient $-\frac13$, which is not in $\mathbb{Z}$ either. Nor does a jet by itself come with an error bound. It gives Taylor coefficients at a point, and the remainder at a finite step has to be estimated separately. For polynomials with rational coefficients this estimate has an exact form. The value $P(x+h)$ minus the prediction of the second-order jet is exactly $h^3$ times the Taylor quotient of order three, an explicit polynomial in $x$ and $h$ ([`jet_prediction_error`](lean:D5/S3/Calculus/PolynomialTaylorIncrement.jet_prediction_error)). If the interval $J$ contains $P^{[3]}$ at every rational point between $x$ and $x+h$, this difference lies in $h^3J$ ([`jet_prediction_enclosure`](lean:D5/S3/Calculus/PolynomialTaylorIncrement.jet_prediction_enclosure)). The same holds for truncation at every order ([`taylor_error_enclosure`](lean:D5/S3/Calculus/PolynomialTaylorIncrement.taylor_error_enclosure)). The requirement on $J$ cannot be relaxed: this error bound holds for all points and all nonzero steps within an interval with distinct endpoints if and only if $J$ contains the divided-power derivative of that order at every rational point of the interval ([`taylor_error_enclosure_iff`](lean:D5/S3/Calculus/PolynomialTaylorIncrement.taylor_error_enclosure_iff)). In the strict backend these declarations use only `OmegaInit` and `OmegaMath` and record the axioms `[]`; the official backend records `propext`. Integration, completeness and convergence of solutions of differential equations do not follow from this chapter. Formal composition of jets of arbitrary order is already in Chapter 8, and the stability and convergence of linear difference schemes have the classical Lax–Richtmyer theory (literature result). What remains `OPEN` is to extend such readings with error bounds from polynomials to a calculus of derivatives closed under elementary and special functions, and to give explicit error bounds to the continuum solution for concrete schemes on jet grids. [Section 19.7](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open) gives the reference and the precise statements.

**Computability.** The readout by substitution and the chain rule hold for every commutative semiring, the ring structure and the invertibility criterion hold for every commutative ring with identity, and the counting formula additionally requires only that $R$ be finite; none of them requires $R$ to be effectively presented. Only when a machine is to carry out the computation must sums and products in $R$ be computable; reading a fraction also requires computing $b_0^{-1}$, and checking a result requires deciding equality. These are conditions for execution, not mathematical hypotheses.

**Literature results.** For higher derivatives defined without division, see H. Hasse and F. K. Schmidt (*Noch eine Begründung der Theorie der höheren Differentialquotienten in einem algebraischen Funktionenkörper einer Unbestimmten*, *J. Reine Angew. Math.* **177**, 215–237, 1937, [10.1515/crll.1937.177.215](https://doi.org/10.1515/crll.1937.177.215)). The divided-power derivatives are related to the ordinary ones by $k!\,P^{[k]}=P^{(k)}$. The description of infinitely near points by nilpotent algebras is due to A. Weil (*Théorie des points proches sur les variétés différentiables*, *Géométrie différentielle*, Colloques Internationaux du CNRS **52**, 111–117, Strasbourg, 1953), and its development in synthetic differential geometry is presented by A. Kock (*Synthetic Differential Geometry*, 2nd ed., Cambridge University Press, 2006, [10.1017/CBO9780511550812](https://doi.org/10.1017/CBO9780511550812)).
:::

Return to the opening question. After the coefficient ring is changed, the ring structure, the readout by substitution and the inverse formula all survive. Only two phrases need tightening: "nonzero" becomes "invertible," and "half the second derivative" becomes "the second divided-power derivative." What Chapter 7 sees over $\mathbb{Q}$ is the case in which the members of each pair coincide. Each of the five pillars now has its witness. The [Coda](coda.md) sets the six volumes side by side with the traditional route and says how the Continuation relates to them.

::: {.viz src="omega-word-stream-lab" height="620"}
**One word, one stream, and seven finite objects to handle.** The finite horizon of Chapter 1 and the six cards of the Continuation share one laboratory. It adds dials, readings, a companion plot and the theorems behind each card.
:::
