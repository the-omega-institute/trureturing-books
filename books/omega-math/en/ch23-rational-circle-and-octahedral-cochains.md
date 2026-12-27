# Chapter 23 The Rational Circle Group and the Octahedral Mod-2 Cochain Complex {#sec-om-appd-circle-and-cochains}

Two geometric tasks are often thought to need the continuum: joining one turn to another, and deciding whether a surface has a hole. The first seems to call for $\pi$ and trigonometric series, the second for manifolds and integrals. This chapter takes the smallest example of each and reduces it to algebra that can be checked by hand. The first half multiplies pairs of rational numbers. The second adds modulo 2 on the six vertices, twelve edges and eight faces of an octahedron.

Both halves are read the same way. Write down a rule for multiplying or adding, ask which data the rule treats as equal, and count what remains. In the circle group, proportional pairs count as equal. On the octahedron, edge assignments count as equal when they differ by a gradient.

## 23.1 Integer Pairs up to Scale Form a Group {#sec-om-appd-circle-group}

[Chapter 2](ch02-homogeneous-projective-line.md#sec-ch02-circle-multiplication) views a nonzero pair $(p,q)$ as the Gaussian integer $q+ip$, with product

$$
[p_1:q_1]\odot[p_2:q_2]=[\,p_1q_2+q_1p_2:\;q_1q_2-p_1p_2\,],
$$

and normalized Cayley coordinates $C(p,q)=\bigl(\frac{q^2-p^2}{p^2+q^2},\frac{2pq}{p^2+q^2}\bigr)$. Three frozen facts are already cited there. Squared norms multiply, so the product of two nonzero pairs is never the zero pair ([@thm-ch02-circle-mul-normsq]). A common nonzero factor leaves the fidelity unchanged ([@thm-ch02-int-kappa-scale]). Cayley images lie on the unit circle ([@thm-ch02-cayley-unit]). Chapter 2 used this product to compose a few arcs and stated the outcome, that it makes the whole projective line a commutative group which the Cayley map carries bijectively onto the circle, leaving the argument to this chapter. Why is it a group? Why does the Cayley map carry that group intact onto the circle?

The answer sits inside a quotient. Put $z=q+ip$, with conjugate $\bar z=q-ip$. Then

$$
\frac{z}{\bar z}=\frac{z^2}{z\bar z}=\frac{(q^2-p^2)+2pq\,i}{p^2+q^2},
$$

whose real and imaginary parts are exactly the Cayley coordinates. In this form three properties become visible at once. A rational factor $\lambda\ne0$ cancels in $z/\bar z$, so the coordinates depend only on the projective point. The quotient of a product is the product of the quotients, so $\odot$ becomes complex multiplication on the circle. And $z/\bar z=1$ says precisely that $z$ is real, that is $p=0$, so only $[0:1]$ lands on $(1,0)$.

The way back is a one-step formula too. Let $w=x+iy$ lie on the unit circle with $w\ne-1$, and take $z=1+w$. Since $\bar w=w^{-1}$,

$$
\frac{z}{\bar z}=\frac{1+w}{1+w^{-1}}=w,
$$

so $w$ comes from $[y:1+x]$. The one exception, $w=-1$, comes from $[1:0]$, the antipodal pole of Chapter 2.

We first pin these observations down on integer pairs. Below, $\odot$ acts directly on integer pairs, before proportional pairs are identified, so commutativity and associativity are equalities of the pairs themselves.

::: {.theorem #thm-om-appd-rational-circle-group title="Multiplication of integer pairs, and the fibres and range of the Cayley map" lean="D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_nonzero D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_comm D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_assoc D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.projective_mul_square D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.cayley_compose D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.cayley_equivalent_iff D5/S3/Quantum/AURICOmega/ProjectiveCircle/CayleyGroupLaw.cayley_surjective"}
For integer pairs $a=(p_1,q_1)$ and $b=(p_2,q_2)$, let $a\odot b=(p_1q_2+q_1p_2,\;q_1q_2-p_1p_2)$. Put $X=q^2-p^2$, $Y=2pq$, $R=p^2+q^2$, and mark the quantities of a product by the subscript $\odot$. The Cayley image of a nonzero pair is $C(p,q)=(X/R,\,Y/R)$.

1. **Closure**: the product of two nonzero pairs is a nonzero pair.
2. **Commutativity and associativity**: $a\odot b=b\odot a$ and $(a\odot b)\odot c=a\odot(b\odot c)$.
3. **Square identity**: $(a\odot b)\odot(a\odot b)=(a\odot a)\odot(b\odot b)$. Since $(p,q)\odot(p,q)=(Y,X)$, its two components are

   $$
   X_\odot=X_1X_2-Y_1Y_2,\qquad Y_\odot=X_1Y_2+Y_1X_2.
   $$

4. **Composition**: with $C(a)=(x_1,y_1)$ and $C(b)=(x_2,y_2)$, nonzero pairs satisfy $C(a\odot b)=(x_1x_2-y_1y_2,\;x_1y_2+y_1x_2)$.
5. **Fibres**: for nonzero pairs, $C(p,q)=C(r,s)$ if and only if $ps=rq$.
6. **Range**: every pair of rationals $(x,y)$ with $x^2+y^2=1$ is the Cayley image of some nonzero integer pair.
:::

::: {.proof}
The operation $\odot$ is the multiplication of the numbers $q+ip$, and the first three parts are expansions of this. Part 4 is Part 3 divided by $R_\odot=R_1R_2$. In Part 5, equality of the two quotients $z/\bar z$ says that $z_1\bar z_2$ is real, which is exactly $ps=rq$. For Part 6, take $(y,1+x)$ and clear denominators when $(x,y)\ne(-1,0)$, and take $(1,0)$ for $(-1,0)$. The full proof is checked by the Lean kernel.
:::

On the strict backend the seven cited D5 declarations depend only on `OmegaInit` and `OmegaMath`, and they record `strict_omega.axioms: []`.

Part 5 says that $C$ identifies exactly the proportional integer pairs. Part 6 says that the images fill $S^1(\mathbb{Q})=\{(x,y)\in\mathbb{Q}^2:\ x^2+y^2=1\}$, and Part 4 says that $\odot$ becomes multiplication on the circle. Once proportional pairs are identified, $\mathbb{QP}^1$ and $S^1(\mathbb{Q})$ correspond point for point, and so do their operations. The identity is $[0:1]$, and the inverse of $[p:q]$ is $[-p:q]$, because $(p,q)\odot(-p,q)=(0,R)$.

Gaussian integers are only one example here. Replace $i^2=-1$ by any quadratic relation and $\mathbb{Q}$ by any field, and $z/\bar z$ still makes sense. The isomorphism survives as well, provided that the discriminant is nonzero.

::: {.theorem #thm-om-appd-quadratic-cayley-torus title="The Cayley isomorphism of a quadratic algebra and its explicit inverse" lean="D5/S3/Algebra/QuadraticCayleyTorus.cayley_quotient_equiv"}
Let $K$ be any field and $a,b\in K$. Let $L=K[\omega]$ with $\omega^2=a+b\omega$, conjugation $\overline{x+y\omega}=x+by-y\omega$ and norm $N(z)=z\bar z=x^2+bxy-ay^2\in K$. Write $U=\{w\in L:\ w\bar w=1\}$ for the group of norm-one elements. If the discriminant $\Delta=b^2+4a$ is nonzero, there is a group isomorphism

$$
e:\ L^\times/K^\times\ \xrightarrow{\ \sim\ }\ U,\qquad e([z])=\frac{z}{\bar z}=\frac{z^2}{N(z)}.
$$

For $w\in U$ with $w\ne-1$, the element $1+w$ is invertible and $e^{-1}(w)=[1+w]$. The remaining point is given by $e^{-1}(-1)=[\omega-\bar\omega]$, where $\omega-\bar\omega$ is invertible.
:::

::: {.proof}
The equation $z=\bar z$ forces $z$ to be a scalar, so the kernel is exactly $K^\times$. If $w\bar w=1$, then $w\overline{(1+w)}=w+1$, so whenever $1+w$ is invertible its image is $w$. For nonzero discriminant, every norm-one element other than $-1$ makes $1+w$ invertible. Finally, $\omega-\bar\omega$ has square $\Delta$, so it is invertible, and its conjugate is its negative, so its image is $-1$. The full proof is checked by the Lean kernel.
:::

The cited declaration is built on Mathlib. The same content has two declarations of its own, [`units_and_norm_one`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyQuotient.units_and_norm_one) and [`cayley_quotient`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyQuotient.cayley_quotient). On the strict backend they use only `OmegaInit` and `OmegaMath` and record the axioms `[]`, and the carrier of $K$ lies in the lowest universe `Type`. The first says that $z$ is invertible if and only if $N(z)\ne0$, and that $N(z)=1$ if and only if $z\bar z=1$. The second says that the map $z\mapsto z/\bar z$ respects multiplication of invertible elements, that its values have norm one, that two invertible elements have equal values exactly when they differ by a nonzero scalar factor, and that $1+w$ and $\omega-\bar\omega$ are the preimages written in the box. Only the statement that every norm-one element has a preimage assumes that every element of $K$ is zero or not zero. The rational numbers satisfy this; in classical logic every field does.

Take $K=\mathbb{Q}$, $a=-1$ and $b=0$. Then $\omega$ is $i$ and $\Delta=-4$. Here $N(q+ip)=p^2+q^2$ vanishes only at the zero pair, so $L^\times/\mathbb{Q}^\times$ is the whole of $\mathbb{QP}^1$, $U$ is $S^1(\mathbb{Q})$, and the inverse map reads

$$
(x,y)\longmapsto\begin{cases}[\,y:1+x\,],&(x,y)\ne(-1,0),\\ [\,1:0\,],&(x,y)=(-1,0),\end{cases}
$$

because $\omega-\bar\omega=2i$ corresponds to $[2:0]=[1:0]$. Other choices call for more care, since $L^\times/K^\times$ contains only the projective points of nonzero norm. With $K=\mathbb{Q}$, $a=1$ and $b=0$ we have $\omega^2=1$. The isomorphism still holds, but $[1:1]$ and $[-1:1]$ have norm zero and are not in the group. If we keep $a=-1$ and $b=0$ and $K$ contains $i$ with $i^2=-1$, then $(i,1)\odot(-i,1)=(0,\,1+i^2)=(0,0)$, and two nonzero pairs multiply to the zero pair.

What is lost when the discriminant vanishes? The kernel and the range have complete criteria over every field.

::: {.theorem #thm-om-appd-cayley-kernel-range title="Kernel and range of the Cayley map over any field" lean="D5/S3/Algebra/QuadraticCayleyTorus.mem_ker_cayley_iff D5/S3/Algebra/QuadraticCayleyTorus.cayley_ker_eq_scalars_iff D5/S3/Algebra/QuadraticCayleyTorus.mem_range_cayley_iff D5/S3/Algebra/QuadraticCayleyTorus.cayley_surjective_iff"}
Keep the notation of [@thm-om-appd-quadratic-cayley-torus], but drop the assumption $\Delta\ne0$. Let $\kappa:L^\times\to U$ be $\kappa(z)=z/\bar z$.

1. **Kernel**: $z\in\ker\kappa$ if and only if $z\in K^\times$, or $2=0$ in $K$ and $b=0$. Hence $\ker\kappa=K^\times$ if and only if it is not the case that $2=0$ and $b=0$.
2. **Range**: $w\in U$ lies in the range of $\kappa$ if and only if $1+w$ is invertible, or $w=-1$ and ($\Delta\ne0$ or $2=0$).
3. **Surjectivity**: $\kappa$ is surjective if and only if $\Delta\ne0$, or $2=0$ and $a$ is not a square in $K$.
:::

::: {.proof}
Write $z=x+y\omega$. Then $z=\bar z$ is equivalent to $by=0$ and $2y=0$, which gives Part 1. In Part 2, if $1+w$ is invertible, it is itself a preimage. If $\Delta\ne0$, then $-1$ comes from $\omega-\bar\omega$; if $2=0$, then $-1=1$ is the image of the identity. The remaining cases are excluded one by one. Part 3 asks which norm-one elements fall outside this range. The full proof is checked by the Lean kernel.
:::

The four cited declarations are built on Mathlib. The same three parts have declarations of their own, [`kernel_iff`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyKernelRange.kernel_iff), [`range_iff`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyKernelRange.range_iff) and [`surjective_iff`](lean:D5/S3/Algebra/QuadraticNormOne/CayleyKernelRange.surjective_iff). On the strict backend they use only `OmegaInit` and `OmegaMath` and record the axioms `[]`, and the carrier of $K$ lies in the lowest universe `Type`. All three assume that every element of $K$ is zero or not zero.

Both exceptions can be worked out by hand (manual derivation). Take $K=\mathbb{Q}$ and $a=b=0$, so $\omega^2=0$ and $\Delta=0$. The norm-one elements are $\pm1+t\omega$, while $\kappa(x+y\omega)=1+\frac{2y}{x}\omega$, so the whole branch $-1+t\omega$ is out of reach. In characteristic 2 with $b=0$, conjugation is the identity and every invertible element is sent to 1. Then $\kappa$ can be surjective only because $U$ has no element other than 1, which happens exactly when $a$ is not a square.

::: {.example #ex-om-appd-circle-composition title="Composing, recovering and doubling arcs (manual derivation / NUM)"}
**Composing.** For $[1:2]$ and $[2:3]$,

$$
[1:2]\odot[2:3]=[\,1\cdot3+2\cdot2:\;2\cdot3-1\cdot2\,]=[7:4].
$$

The Cayley images of the three points are $(\frac35,\frac45)$, $(\frac5{13},\frac{12}{13})$ and $(-\frac{33}{65},\frac{56}{65})$. Multiplying directly on the circle confirms the last:

$$
\frac35\cdot\frac5{13}-\frac45\cdot\frac{12}{13}=\frac{15-48}{65}=-\frac{33}{65},\qquad
\frac35\cdot\frac{12}{13}+\frac45\cdot\frac5{13}=\frac{36+20}{65}=\frac{56}{65}.
$$

The norms agree as well: $5\cdot13=65=7^2+4^2$, and $33^2+56^2=1089+3136=4225=65^2$.

**Recovering.** From $(-\frac{33}{65},\frac{56}{65})$, the inverse map gives $[\frac{56}{65}:\frac{32}{65}]=[56:32]=[7:4]$.

**Taking apart.** Multiplying by the inverse $[-1:2]$ removes the first arc: $[-1:2]\odot[7:4]=[-4+14:\;8+7]=[10:15]=[2:3]$.

**Doubling.** $[1:2]\odot[1:2]=[4:3]$, which lands on $(-\frac7{25},\frac{24}{25})$.
:::

The whole procedure uses integer addition, subtraction and multiplication, and divides by the squared norm only when the result is normalized. The classical account reads $p/q$ as the tangent of a half angle and turns composition into the addition of angles by way of the arctangent. It is at this step, to calibrate angles, that $\pi$ comes in. The group operation never used that ruler, so it needs no trigonometric series either.

What is given up along with $\pi$ should be stated just as plainly (manual derivation). $S^1(\mathbb{Q})$ contains only rational points, and the point $(\frac12,\frac{\sqrt3}2)$ for $60^\circ$ is not among them. The reason is that $a^2=3b^2$ has no solution in natural numbers with $b\ne0$ (frozen declaration [`square_ne_three_mul_square`](lean:D5/S3/Arith/EuclideanDivision/DivisibilityObstructions.square_ne_three_mul_square), which on the strict backend uses only `OmegaInit` and `OmegaMath` and has axiom list `[]`). If $(\frac12,y)$ were a rational point of the circle, then $y^2=\frac34$, and writing $\lvert y\rvert=a/b$ with natural numbers $a,b$ and $b\ne0$ would give $(2a)^2=3b^2$, a contradiction. Few elements ever return to the start. Again this is not special to the Gaussian integers: as long as the coefficient field has characteristic zero and contains no algebraic integers other than the ordinary integers, the elements of finite order in a quadratic algebra can be listed one by one.

::: {.theorem #thm-om-appd-quadratic-finite-order title="All elements of finite order when minus the discriminant is a square" lean="D5/S3/Algebra/QuadraticAlgebraTorsion.isOfFinOrder_iff_of_sq_eq_neg_discr"}
Let $K$ be a field in which $\mathbb{Z}$ is integrally closed: distinct integers remain distinct in $K$, and every element of $K$ that is a root of a monic polynomial with integer coefficients is an integer. Let $a,b\in K$ and keep the notation $L=K[\omega]$, $\omega^2=a+b\omega$, $\Delta=b^2+4a$ of [@thm-om-appd-quadratic-cayley-torus]. If $s\in K$ satisfies $s\ne0$ and $s^2=-\Delta$, then for every $z\in L$,

$$
z\ \text{has finite order}\iff z\in\{1,\,-1,\,J,\,-J\},\qquad J=\frac{2\omega-b}{s}.
$$

Here "finite order" means that some positive integer power of $z$ equals $1$.
:::

::: {.proof}
Write $T(z)=z+\bar z$ for the trace. If $z$ has finite order, so does $\bar z$, so $T(z)$ and $N(z)$ are algebraic integers and, by integral closedness, integers. The growth of powers then bounds them: apart from $\pm1$, the pair $(N,T)$ can only be $(-1,0)$, $(1,-1)$, $(1,0)$ or $(1,1)$. For $z=x+y\omega$ we have $(sy)^2=4N-T^2$, and in the four cases the right-hand side is $-4,3,4,3$. Since $(sy)^2$ is an integer, integral closedness makes $sy$ itself an integer, and of these four numbers only $4$ is the square of an integer. Hence $y=\pm2/s$ and $z=\pm J$. The full proof is checked by the Lean kernel.
:::

The cited declaration rests on Mathlib and records `propext`, `Classical.choice` and `Quot.sound`. The same conclusion also has the strict-backend declaration [`finite_order_iff_square_neg_discriminant`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.finite_order_iff_square_neg_discriminant), whose premise is that the carrier of $K$ lies in the lowest universe, `Type` in Lean. On the strict backend it uses only `OmegaInit` and `OmegaMath` and records the axioms `[]`; the official backend records `propext` and `Quot.sound`. The declarations on elements of finite order cited in the rest of this section come from the same module, and the carrier of their coefficients also lies in `Type`, as it does for the rational numbers.

Now return to the circle of this chapter. A fraction in lowest terms that is a root of a monic polynomial with integer coefficients must have denominator $\pm1$, so $\mathbb{Z}$ is integrally closed in $\mathbb{Q}$. Take $K=\mathbb{Q}$, $a=-1$, $b=0$ and $s=2$. Then $-\Delta=4=s^2$ and $J=\omega=i$, and the only elements of finite order in all of $\mathbb{Q}(i)$ are $\pm1$ and $\pm i$ ([`rational_finite_order_lists`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.rational_finite_order_lists), which also states that $\mathbb{Z}$ is integrally closed in $\mathbb{Q}$). All four have norm 1 (the rest of this paragraph is a manual derivation) and so lie in the subgroup $S^1(\mathbb{Q})$, which means that they are also exactly the elements of finite order in the circle group. In the order $1,-1,i,-i$ they come from the four points $[0:1]$, $[1:0]$, $[1:1]$ and $[-1:1]$ of Chapter 2. Every other rational point can be multiplied by itself forever without coming back.

On another quadratic curve the points that return to the start may be different, but the choice of orders remains small. Over a coefficient field as above, an element of finite order in $L$ can only have order $1,2,3,4$ or $6$, and the elements of norm 1 with trace $-1$, $0$ and $1$ are exactly those of order 3, 4 and 6 respectively ([`order_classification`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.order_classification); the same holds when the coefficients form a commutative ring without additive torsion in which $\mathbb{Z}$ is integrally closed). The discriminant decides which orders occur. There is an element of order 4 if and only if $-\Delta$ is the square of a nonzero element of $K$. There is one of order 3, and likewise one of order 6, if and only if $-3\Delta$ is such a square. There is one of order 2 other than $-1$ if and only if $\Delta$ is such a square ([`order_exists_iff`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.order_exists_iff)).

The $60^\circ$ point returns after six turns. In $\mathbb{Q}(i)$ the number $-3\Delta=12$ is not a rational square: if a rational $x$ had $x^2=12$, writing $\lvert x\rvert=a/b$ with natural numbers $a,b$ and $b\ne0$ and clearing denominators would give $a^2=12b^2=3(2b)^2$ with $2b\ne0$, which the same declaration rules out (the reduction to natural numbers is a manual derivation). So no element has order 6. Take instead $a=-1$ and $b=1$. Then $\omega^2=\omega-1$, the element $\omega=\frac{1+\sqrt{-3}}2$ is precisely the $60^\circ$ point, $\Delta=-3$ and $-3\Delta=9=3^2$. There are now exactly six elements of finite order, $\pm1$, $\pm\omega$ and $\pm(\omega-1)$ ([`rational_finite_order_lists`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.rational_finite_order_lists); for any coefficient field in which $\mathbb{Z}$ is integrally closed and $-3\Delta$ is the square of a nonzero element see [`finite_order_iff_square_neg_three_discriminant`](lean:D5/S3/Algebra/QuadraticNormOne/FiniteOrders.finite_order_iff_square_neg_three_discriminant)). They all lie on the norm-one curve $x^2+xy+y^2=1$, with coordinates $(x,y)$ equal to $\pm(1,0)$, $\pm(0,1)$ and $\pm(-1,1)$ (passing to coordinates is a manual derivation). The $60^\circ$ point thus belongs to the group of a different rational curve. The group $S^1(\mathbb{Q})$ handles the composition of rational arcs exactly. It does not replace the full real circle.

## 23.2 Potentials, Gradients and Curls on the Octahedron {#sec-om-appd-octahedral-complex}

On the circle the question was how to compose. On a surface it is whether local agreement can be assembled into global agreement. Take the six points where the coordinate axes meet the unit sphere as vertices, and join each pair that is not antipodal by a quarter arc. This gives twelve edges, and the three great circles cut the sphere into eight octant triangles. This is the minimal circular-arc body of [§29.14](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.md) in *Geometric Intuition of Quantum Computing*. Combinatorially it is a regular octahedron, with Euler characteristic $6-12+8=2$.

The numbering below is fixed, and every integer that follows is read from it. Vertices are numbered by bit position:

| Bit | 0 | 1 | 2 | 3 | 4 | 5 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Vertex | $+X$ | $-X$ | $+Y$ | $-Y$ | $+Z$ | $-Z$ |

Edges run through the great circles $XY$, $YZ$, $XZ$, and on each circle the signs of the two ends run through $(+,+),(-,+),(-,-),(+,-)$:

| Circle | $(+,+)$ | $(-,+)$ | $(-,-)$ | $(+,-)$ |
| :---: | :--- | :--- | :--- | :--- |
| $XY$ | 0: $+X,+Y$ | 1: $-X,+Y$ | 2: $-X,-Y$ | 3: $+X,-Y$ |
| $YZ$ | 4: $+Y,+Z$ | 5: $-Y,+Z$ | 6: $-Y,-Z$ | 7: $+Y,-Z$ |
| $XZ$ | 8: $+X,+Z$ | 9: $-X,+Z$ | 10: $-X,-Z$ | 11: $+X,-Z$ |

A face is labelled by three signs $(s_x,s_y,s_z)$. Writing 0 for $+$ and 1 for $-$, read them as a binary number from 0 to 7. Each face has three edges, one from each great circle:

| Face | Signs | Edges | Face | Signs | Edges |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | $(+,+,+)$ | $0,4,8$ | 4 | $(-,+,+)$ | $1,4,9$ |
| 1 | $(+,+,-)$ | $0,7,11$ | 5 | $(-,+,-)$ | $1,7,10$ |
| 2 | $(+,-,+)$ | $3,5,8$ | 6 | $(-,-,+)$ | $2,5,9$ |
| 3 | $(+,-,-)$ | $3,6,11$ | 7 | $(-,-,-)$ | $2,6,10$ |

One small check is worth making first. Every edge number occurs exactly twice in the face table, because each edge lies between exactly two faces. The counting below uses this repeatedly.

::: {.definition #def-om-appd-octahedral-cochains title="Mod-2 cochain complexes of the octahedron and the six-face annulus"}
Let $\mathcal{O}$ be the complex above with 6 vertices, 12 edges and 8 faces, and let $\mathbb{F}_2=\{0,1\}$. Assignments of 0 or 1 to vertices, edges and faces form

$$
C^0=\mathbb{F}_2^6,\qquad C^1=\mathbb{F}_2^{12},\qquad C^2=\mathbb{F}_2^8,
$$

each written as an integer whose binary digits follow the numbering above, with bitwise exclusive or $\oplus$ as addition.

1. The **gradient** $d_0:C^0\to C^1$ assigns to an edge the sum of the values at its two ends.
2. The **curl** $d_1:C^1\to C^2$ assigns to a face the sum of the values on its three edges.
3. The **six-face annulus** $\mathcal{O}_{\mathrm{wh}}$ is obtained from $\mathcal{O}$ by removing the antipodal faces 0 and 7 and keeping all vertices and edges. Its curl $d_1^{\mathrm{wh}}:C^1\to\mathbb{F}_2^6$ consists of the values of $d_1$ on the other six faces.

The first cohomology groups are $H^1(\mathcal{O};\mathbb{F}_2)=\ker d_1/\operatorname{im}d_0$ and $H^1(\mathcal{O}_{\mathrm{wh}};\mathbb{F}_2)=\ker d_1^{\mathrm{wh}}/\operatorname{im}d_0$.
:::

The octahedron declarations cited in this section are stated with functions, not with the integer codes above. Let the two vertices on each axis correspond to the two Boolean values, with false for $+$ and true for $-$. A vertex assignment is then three functions, one for each axis, and an edge assignment is again three functions, one each for $XY$, $XZ$ and $YZ$. The gradient adds the values at the two ends of an edge, the curl adds the three edges of a face, and assignments are added by exclusive or. The six-face annulus appears as the condition that the curl vanishes on the six faces left after one antipodal pair is removed, with all vertices and edges kept. The two quotient groups do not appear in the declarations: a statement about a cohomology class is stated there as "differs by a gradient".

The three levels have $2^6=64$, $2^{12}=4096$ and $2^8=256$ elements. Start with one potential: value 1 at $+X$ and 0 elsewhere, that is the potential $1$. Its gradient is 1 on the four edges $0,3,8,11$ leaving $+X$, which make the integer $1+8+256+2048=2313$. On the three edges of face 0 it reads $1,0,1$, with sum 0. On face 4 it reads $0,0,0$, again with sum 0.

The general case takes one sentence. If a face has vertices $a,b,c$, the gradient sums over its edges to $(\varphi_a+\varphi_b)+(\varphi_b+\varphi_c)+(\varphi_a+\varphi_c)$, where each end has been counted exactly twice, so the sum is zero modulo 2. Hence $d_1d_0=0$: a gradient is always curl-free.

The converse is where the content lies. Is a curl-free edge assignment always the gradient of some potential? Let us try to build the potential, starting from $+X$.

Set $\varphi(+X)=0$ and read the potential at $+Y,-Y,+Z,-Z$ along edges $0,3,8,11$. The four faces $0,1,2,3$ containing $+X$ have zero curl, which is exactly what makes the edges $4,7,5,6$ on the $YZ$ great circle, in that order, agree with these four values. The remaining vertex $-X$ can be reached by four routes. Edge $1$ fixes its value, faces 4 and 5 then force edges $9$ and $10$ to agree, and face 6 forces edge $2$ to agree. All twelve edges are accounted for, and face 7 has not been used. Its curl needs no separate assumption either. Each edge lies between two faces, so the curls of all eight faces always sum to zero, and once the first seven vanish the eighth vanishes by itself.

This count already settles the shell. The values on the five edges $0,3,8,11,1$ can be chosen freely, and faces 0 to 6 each determine one of the other seven edges, so these seven constraints are independent. On the closed shell $2^{12-7}=32$ assignments are curl-free, and all of them are gradients. With faces 0 and 7 removed there are six constraints left, and the number of curl-free assignments rises to $2^{12-6}=64$, exactly double.

The construction does not depend on having only two vertices on each axis. View $\pm X$, $\pm Y$ and $\pm Z$ as three groups. The edges of the octahedron join exactly the vertices in different groups, and the faces take one vertex from each. The conclusion survives when the three groups are arbitrary nonempty sets.

::: {.theorem #thm-om-appd-tripartite-exactness title="On a complete tripartite complex, curl-free means gradient" lean="D5/S3/Combinatorics/BinaryCochains/TripartiteGradient.zero_curl_iff_gradient"}
Let $A,B,C$ be arbitrary nonempty sets of vertices. Edges join two vertices in different groups, and a face consists of one vertex from each group. A mod-2 edge assignment $f$ is given by three functions $f_{AB}:A\times B\to\mathbb{F}_2$, $f_{AC}:A\times C\to\mathbb{F}_2$ and $f_{BC}:B\times C\to\mathbb{F}_2$. Then

$$
f_{AB}(a,b)+f_{AC}(a,c)+f_{BC}(b,c)=0\quad\text{for all }a\in A,\ b\in B,\ c\in C
$$

if and only if there is a vertex potential $\varphi$ such that the value of $f$ on every edge is the sum of the potentials at its two ends.
:::

::: {.proof}
An edge assignment given by a potential counts each of the three vertices of a face twice, so its sum there is zero. Conversely, fix $a_0,b_0,c_0$ and put $\varphi(a)=f_{AB}(a,b_0)$, $\varphi(b)=f_{AB}(a_0,b)+f_{AB}(a_0,b_0)$ and $\varphi(c)=f_{AC}(a_0,c)+f_{AB}(a_0,b_0)$. An edge $\{b,c\}$ is checked with one face, an edge $\{a,c\}$ with two, and an edge $\{a,b\}$ with four; all other terms occur twice and cancel. The full proof is checked by the Lean kernel.
:::

With $A=\{\pm X\}$, $B=\{\pm Y\}$ and $C=\{\pm Z\}$ this gives $\ker d_1=\operatorname{im}d_0$ on the closed shell. What happens when some faces are removed? The key is that the eight constraints satisfy only one relation: they sum to zero.

The constraints and the removal of faces involve only edges and faces, never vertices. We may therefore set the surface aside and record only which two faces each edge lies between. The coefficients may come from any additive commutative group.

::: {.definition #def-om-appd-linked-faces title="Left and right faces of an edge, curl and linked faces" lean="D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.curl D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.linked D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.closedOff"}
Let $E$ be a finite set of edges and $F$ a set of faces, and let each edge $e$ have a left face $l(e)$ and a right face $r(e)$. Let $A$ be an additive commutative group.

1. The **curl** of an edge assignment $c:E\to A$ is the face assignment $(\operatorname{curl}c)(f)=\sum_{l(e)=f}c(e)-\sum_{r(e)=f}c(e)$.
2. Two faces are **linked** if one can be reached from the other by crossing finitely many shared edges. This is an equivalence relation.
3. For $S\subseteq F$, let $Z_S$ be the group of edge assignments whose curl vanishes everywhere outside $S$, that is, the assignments that are curl-free after the faces in $S$ are removed.
:::

The three items are, in order, the three cited frozen definitions, which require only the set of edges to be finite. They are built on Mathlib and have no strict-backend record: the rows of `curl` and `closedOff` list the three standard axioms, and that of `linked` lists none.

On the strict backend the five theorem boxes below have counterparts that use only `OmegaInit` and `OmegaMath` and record the axioms `[]`. [@thm-om-appd-curl-range-relations] and the curl formulas and first three parts of [@thm-om-appd-bipyramid] cite them directly. [@thm-om-appd-connected-face-removal], Part 4 of [@thm-om-appd-bipyramid], [@thm-om-appd-signed-second-cohomology] and [@thm-om-appd-signed-first-cohomology-count] cite declarations built on Mathlib, and the strict counterpart is named after the box. The strict declarations require a finite set of edges and a test for equality of edges and of faces. Equality in the coefficient group may be any equivalence relation compatible with the operations. On the official backend the two counting declarations record `propext` and `Quot.sound`, and the other nine record no axiom.

::: {.theorem #thm-om-appd-curl-range-relations title="The range of the curl, all relations among face constraints, and the classification of removed faces" lean="D5/S3/HomologicalAlgebra/SurfaceCurl/CurlRange.curl_range_iff_class_sums_zero D5/S3/HomologicalAlgebra/SurfaceCurl/CurlRange.annihilates_curls_iff_constant_on_classes D5/S3/HomologicalAlgebra/SurfaceCurl/CurlRange.curl_classifies_removed_faces"}
In [@def-om-appd-linked-faces], let $F$ be finite.

1. **Range**: a face assignment $v:F\to A$ is the curl of some edge assignment if and only if $v$ sums to zero over every linked class.
2. **Relations**: let $B$ be any additive commutative group and attach to each face $f$ a group homomorphism $\alpha_f:A\to B$. The equation $\sum_f\alpha_f\bigl((\operatorname{curl}c)(f)\bigr)=0$ holds for every edge assignment $c$ if and only if $\alpha_f=\alpha_g$ for all linked $f,g$.
3. **Removed faces**: for every $S\subseteq F$, the map $c\mapsto\operatorname{curl}c$ induces a group isomorphism

   $$
   Z_S/\ker\operatorname{curl}\;\cong\;\bigl\{v:F\to A\ :\ v\text{ vanishes outside }S\text{ and sums to zero over every linked class}\bigr\}.
   $$
:::

::: {.proof}
An edge contributes $+c(e)$ to its left face and $-c(e)$ to its right face. The two faces lie in one class, so the sum over each class is zero. Conversely, passing a value from edge to edge along a chain of adjacent faces produces a curl equal to $x$ and $-x$ on the two end faces only. Move all values in a class to one representative face, and they cancel there precisely because their sum is zero. Substituting such end-to-end curls into the equation of Part 2 gives $\alpha_f(x)=\alpha_g(x)$. Part 3 is Part 1 restricted to $Z_S$. The full proof is checked by the Lean kernel.
:::

On a connected surface there is only one linked class, and the effect of removing faces can be stated more directly.

::: {.theorem #thm-om-appd-connected-face-removal title="Free coordinates for removed faces on a connected surface" lean="D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.removed_faces_equiv"}
In [@def-om-appd-linked-faces], suppose that any two faces are linked. Take $S\subseteq F$ and one face $f_0\in S$. Restricting the curl of $c$ to $S\setminus\{f_0\}$ induces a group isomorphism

$$
Z_S/\ker\operatorname{curl}\;\cong\;A^{S\setminus\{f_0\}}.
$$
:::

::: {.proof}
The curls on the other removed faces can be prescribed freely, and the value on $f_0$ is then determined by the zero sum. If all of them vanish, the value on $f_0$ vanishes too, and $c$ is curl-free everywhere. The full proof is checked by the Lean kernel.
:::

On the strict backend [`curl_coordinates_on_removed_faces`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/ConnectedFaceRemoval.curl_coordinates_on_removed_faces) gives the same isomorphism, under the premise that $S$ is given by a Boolean function, so that membership can be tested face by face.

One step is still missing: whether every curl-free assignment is a gradient. This depends on how the vertices are placed. The octahedron can be seen as two poles and an equator carrying four vertices. The conclusion does not change when the equator carries any number $n$ of vertices.

::: {.theorem #thm-om-appd-bipyramid title="Exactness and face-removal cohomology of the bipyramid" lean="D5/S3/HomologicalAlgebra/SurfaceCurl/BipyramidCohomology.curl_at_faces D5/S3/HomologicalAlgebra/SurfaceCurl/BipyramidCohomology.kernels_and_ranges D5/S3/HomologicalAlgebra/SurfaceFaceRemoval.bipyramid_removed_faces"}
Let $n\ge1$ and let $A$ be any additive commutative group. The bipyramid has two poles $N,N'$ and equatorial vertices $u_i$ ($i\in\mathbb{Z}/n$). Its directed edges are $u_i\to u_{i+1}$, $N\to u_i$ and $N'\to u_i$. Its faces are $(N,i)$ and $(N',i)$, each spanned by a pole and the edge $u_iu_{i+1}$. There are $3n$ edges and $2n$ faces. The gradient is the value at the end minus the value at the start, and the curl is

$$
\begin{aligned}
(\operatorname{curl}c)(N,i)&=c(u_iu_{i+1})+c(Nu_i)-c(Nu_{i+1}),\\
(\operatorname{curl}c)(N',i)&=c(N'u_{i+1})-c(u_iu_{i+1})-c(N'u_i).
\end{aligned}
$$

1. The gradient of a vertex potential is zero if and only if the potential is constant.
2. $\ker\operatorname{curl}=\operatorname{im}\operatorname{grad}$.
3. A face assignment is a curl if and only if its total sum is zero.
4. For every set $S$ of faces and every $f_0\in S$, restricting the curl to $S\setminus\{f_0\}$ induces a group isomorphism $Z_S/\operatorname{im}\operatorname{grad}\cong A^{S\setminus\{f_0\}}$.
:::

::: {.proof}
Each pole is joined to every equatorial vertex, so a potential with zero gradient is constant. Given a curl-free $c$, put $\varphi(N)=0$ and $\varphi(u_i)=c(Nu_i)$. Going once around the equator, the vanishing curls make the value $\varphi(N')=c(Nu_i)-c(N'u_i)$ the same whichever $u_i$ it is read from, and this completes the potential. All faces are linked to one another, so Parts 3 and 4 follow from [@thm-om-appd-curl-range-relations] and [@thm-om-appd-connected-face-removal]. The full proof is checked by the Lean kernel.
:::

On the strict backend Part 4 is given by [`cohomology_with_removed_faces`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/BipyramidCohomology.cohomology_with_removed_faces), under the premise that $S$ is given by a Boolean function.

Take $n=4$ and $A=\mathbb{F}_2$, let $u_0,u_1,u_2,u_3$ be $+X,+Y,-X,-Y$, and put $N=+Z$ and $N'=-Z$. The signs disappear, and this is the octahedron of [@def-om-appd-octahedral-cochains]. We can read off at once:

- $\ker d_0$ contains only the two constant potentials, $\lvert\operatorname{im}d_0\rvert=2^6/2=32$, and these 32 are exactly the curl-free assignments on the closed shell.
- $\operatorname{im}d_1$ consists exactly of the $2^7=128$ face assignments with sum zero, so $H^2(\mathcal{O};\mathbb{F}_2)\cong\mathbb{F}_2$, read off by the sum.
- The eight face constraints satisfy only one relation, that they sum to zero, and every proper subset is linearly independent.
- After $k\ge1$ faces are removed, curl-free assignments modulo gradients form $\mathbb{F}_2^{k-1}$, so there are $32\cdot2^{k-1}=2^{4+k}$ curl-free assignments: still 32 when one face is removed, and 64 when any two are.

With coefficients $A=\mathbb{Z}$ and $S$ consisting of faces 0 and 7, the theorem gives the integral first cohomology $\mathbb{Z}$ of the annulus.

The bipyramid theorem and [@thm-om-appd-tripartite-exactness] generalize in two different directions. The former allows arbitrary coefficients and the removal of faces, but its vertices must form two poles and a cycle. The latter allows any number of vertices in the three groups, in which case an edge may lie on three or more faces and the complex is no longer a surface, but its coefficients are fixed to $\mathbb{F}_2$. The octahedron is a common special case.

The curl above lets each edge contribute $+c(e)$ to its left face and $-c(e)$ to its right face, which requires the two neighbouring faces to run along the shared edge in opposite directions. On a nonorientable surface this cannot be arranged everywhere. Run the boundary of a disc twice along the same edge, and the result is a projective plane with one vertex, one edge and one face. Both sides of the edge belong to the same face and run in the same direction, so the curl should be $c+c=2c$ rather than $c-c=0$. One sign on each edge handles both kinds of surface at once.

::: {.definition #def-om-appd-signed-surface title="Signed curl, orientable linked classes and the edge graph"}
To the data of [@def-om-appd-linked-faces], add a sign $\sigma(e)\in\{1,-1\}$ for each edge $e$. Which faces are linked does not depend on $\sigma$.

1. The **signed curl** of an edge assignment $c:E\to A$ is $(\operatorname{curl}_\sigma c)(f)=\sum_{l(e)=f}c(e)-\sum_{r(e)=f}\sigma(e)\,c(e)$. When $\sigma$ is constantly $1$ it is $\operatorname{curl}c$. For $S\subseteq F$, let $Z_S^\sigma$ be the group of edge assignments whose signed curl vanishes everywhere outside $S$.
2. An **orientation** of a linked class $q$ is a choice of signs on faces $\varepsilon:F\to\{1,-1\}$ such that every edge $e$ whose left face lies in $q$ satisfies $\varepsilon(l(e))=\sigma(e)\,\varepsilon(r(e))$. A linked class with an orientation is called orientable, and otherwise nonorientable. Let $\mathcal{P}_S$ be the set of orientable linked classes containing no face of $S$, and $\mathcal{N}_S$ the set of nonorientable linked classes containing no face of $S$.
3. If there is also a vertex set $V$ and each edge $e$ has a start $t(e)$ and an end $h(e)$, the **gradient** of a vertex potential $\varphi:V\to A$ is $(\operatorname{grad}\varphi)(e)=\varphi(h(e))-\varphi(t(e))$. The graph with vertices $V$ and edges $E$ is called the **edge graph**.
:::

The frozen definitions behind the items are these. [`signedCurl`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.signedCurl) is the signed curl, and [`curlOff`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.curlOff) restricts it to the faces outside $S$, with kernel $Z_S^\sigma$. [`Orients`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.Orients) says that a family of signs is an orientation of $q$, and [`OrientableComponent`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.OrientableComponent) and [`NonorientableComponent`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.NonorientableComponent) are $\mathcal{P}_S$ and $\mathcal{N}_S$. [`gradient`](lean:D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.gradient) is the gradient. The edge graph has no definition of its own; the counting theorem works directly with the classes of vertices joined by edges. All six definitions are built on Mathlib and have no strict-backend record: the rows of the first two list the three standard axioms, `gradient` lists `propext` and `Quot.sound`, and the other three list only `propext`.

::: {.theorem #thm-om-appd-signed-second-cohomology title="Second cohomology of a signed surface with removed faces" lean="D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.second_cohomology"}
In [@def-om-appd-signed-surface], let $F$ be finite, let $A$ be any additive commutative group and let $S\subseteq F$ be any set of faces. Choose an orientation $\varepsilon_q$ for each $q\in\mathcal{P}_S$. Let $B_S\subseteq A^{F\setminus S}$ be the subgroup of all signed curls restricted to $F\setminus S$, and let $2A=\{2x:x\in A\}$. There is a group isomorphism

$$
A^{F\setminus S}/B_S\;\cong\;A^{\mathcal{P}_S}\times(A/2A)^{\mathcal{N}_S}
$$

that, for every face assignment $v:F\to A$, sends the class of the restriction of $v$ to $F\setminus S$ to

$$
\Bigl(\,\sum_{f\in q}\varepsilon_q(f)\,v(f)\Bigr)_{q\in\mathcal{P}_S},\qquad\Bigl(\,\sum_{f\in q}v(f)+2A\Bigr)_{q\in\mathcal{N}_S}.
$$
:::

::: {.proof}
Let the edge $e$ join the signed faces $(l(e),s)$ and $(r(e),\sigma(e)s)$. Passing a value along a chain of such faces produces a curl equal to $sx$ and $-tx$ on the two end faces only, where $s,t$ are the signs at the two ends. All values in a class can therefore be moved to one face. If the class contains a removed face, that face absorbs them. If the class has an orientation, exactly the oriented sum remains, up to a sign. If it has none, some chain returns from $(f,1)$ to $(f,-1)$ and produces $2x$ on $f$, so only the sum modulo $2A$ remains. Conversely, on a class without removed faces the two contributions of an edge to the oriented sum cancel, and its contribution to the plain sum is $0$ or $2c(e)$, so these quantities are well defined on the quotient. The full proof is checked by the Lean kernel.
:::

On the strict backend [`class_sums_classify`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedSecondCohomology.class_sums_classify) gives this isomorphism by the same sums, under the premise that every linked class is known to contain a face of $S$ or to contain none. The premise holds when $S$ is given by a Boolean function. Second cohomology is written there as all face assignments, two of which count as equal when they differ outside $S$ by a signed curl. When $S$ is given by a Boolean function, this group is isomorphic to $A^{F\setminus S}/B_S$ ([`restriction_to_remaining_faces`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedSecondCohomology.restriction_to_remaining_faces)).

A linked class containing a removed face does not appear on the right and contributes nothing to second cohomology. The size of first cohomology then follows by counting.

::: {.theorem #thm-om-appd-signed-first-cohomology-count title="Counting first cohomology of a signed surface with removed faces" lean="D5/S3/HomologicalAlgebra/SignedSurfaceCohomology.card_first_cohomology"}
In [@def-om-appd-signed-surface], let $F$, $V$ and $A$ all be finite, and let $S\subseteq F$ be any set of faces. Let $\kappa$ be the number of connected components of the edge graph, and let $A[2]=\{x\in A:2x=0\}$. The gradient of every vertex potential belongs to $Z_S^\sigma$ if and only if

$$
\bigl\lvert Z_S^\sigma/(Z_S^\sigma\cap\operatorname{im}\operatorname{grad})\bigr\rvert\cdot\lvert A\rvert^{\lvert V\rvert+\lvert F\setminus S\rvert}=\lvert A\rvert^{\lvert E\rvert+\kappa+\lvert\mathcal{P}_S\rvert}\cdot\lvert A[2]\rvert^{\lvert\mathcal{N}_S\rvert}.
$$
:::

::: {.proof}
A potential has zero gradient exactly when it is constant on each connected component of the edge graph, so $\lvert\operatorname{im}\operatorname{grad}\rvert=\lvert A\rvert^{\lvert V\rvert-\kappa}$. [@thm-om-appd-signed-second-cohomology] gives the size of $B_S$ and hence $\lvert Z_S^\sigma\rvert$, and in a finite group $\lvert A/2A\rvert=\lvert A[2]\rvert$. After common factors are cancelled, the equality becomes $\lvert\operatorname{im}\operatorname{grad}\rvert=\lvert Z_S^\sigma\cap\operatorname{im}\operatorname{grad}\rvert$, which says that all gradients lie in $Z_S^\sigma$. The full proof is checked by the Lean kernel.
:::

The cited declaration is built on Mathlib and records `propext`, `Classical.choice` and `Quot.sound`. On the strict backend [`gradients_curl_free_iff_count`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedFirstCohomologyCount.gradients_curl_free_iff_count) takes the numbers in the formula as hypotheses and needs a test for equality of vertices. The numbers exist when the coefficients, the faces and the vertices are finite and membership in $S$ can be tested face by face ([`counts_exist`](lean:D5/S3/HomologicalAlgebra/SurfaceCurl/SignedFirstCohomologyCount.counts_exist)).

When the condition holds, the quotient on the left of the equality is the first cohomology $H^1=Z_S^\sigma/\operatorname{im}\operatorname{grad}$ after $S$ is removed.

::: {.remark #rem-om-appd-octahedral-cohomology title="The six-face annulus decomposed, and the count for general closed surfaces (manual derivation)"}
**Curls on the remaining faces can be prescribed freely.** After $k\ge1$ faces are removed, given any values on the other $8-k$ faces, we can add a value on one removed face to make the total zero, and Part 3 of [@thm-om-appd-bipyramid] supplies an edge assignment. So $d_1$ restricted to the remaining faces is surjective. This is also a special case of [@thm-om-appd-signed-second-cohomology]: the only linked class contains a removed face, so the quotient is zero. In particular, $d_1^{\mathrm{wh}}$ maps onto $\mathbb{F}_2^6$.

**Six-face annulus.** With faces 0 and 7 removed, the kernel has 64 elements and $H^1\cong\mathbb{F}_2$. Substituting $\lvert V\rvert=6$, $\lvert E\rvert=12$, six remaining faces, $\kappa=1$ and $\mathcal{P}_S=\mathcal{N}_S=\varnothing$ into [@thm-om-appd-signed-first-cohomology-count] gives $\lvert H^1\rvert\cdot2^{12}=2^{13}$, so the order is again 2; here gradients are curl-free by Part 2 of [@thm-om-appd-bipyramid]. The next example computes that $d_1(2113)$ equals 1 exactly on faces 0 and 7, so $2113$ represents the only nonzero class:

$$
\ker d_1^{\mathrm{wh}}=\operatorname{im}d_0\;\sqcup\;(2113\oplus\operatorname{im}d_0).
$$

**General closed surfaces.** Divide a connected closed surface into finitely many vertices, edges and disc faces, with Euler characteristic $\chi=\lvert V\rvert-\lvert E\rvert+\lvert F\rvert$. Choose a direction around the boundary of each face, and direct each edge $e$ so that its left face runs along it forwards. Put $\sigma(e)=1$ when the right face runs along $e$ backwards, and $-1$ when it runs forwards. The substitution needs three premises, which come from the geometry of the surface and are not in the statements of the cited declarations. The boundary of a face is a closed path of edges and a gradient sums to zero along it, so gradients are curl-free everywhere. A connected surface stays connected when finitely many vertices are taken out, so all faces are linked. The boundary of each face is connected, neighbouring faces share an edge and every vertex lies on the boundary of some face, so the edge graph is connected and $\kappa=1$. The only linked class is then orientable if and only if the surface is. This too is a geometric fact, since $\varepsilon$ says which faces to reverse so that neighbouring faces run in opposite directions along every shared edge.

Remove $k\ge0$ faces and keep all vertices and edges. For every finite additive commutative group $A$, [@thm-om-appd-signed-first-cohomology-count] gives

$$
\lvert H^1\rvert=
\begin{cases}
\lvert A\rvert^{2-\chi}, & k=0\text{, orientable surface},\\
\lvert A\rvert^{1-\chi}\,\lvert A[2]\rvert, & k=0\text{, nonorientable surface},\\
\lvert A\rvert^{1-\chi+k}, & k\ge1.
\end{cases}
$$

For every additive commutative group $A$, [@thm-om-appd-signed-second-cohomology] gives $H^2\cong A$, $A/2A$ and $0$ in the same three cases. The first two values of $\lvert H^1\rvert$ agree if and only if every element of $A$ satisfies $2x=0$. The projective plane has $\chi=1$. For $A=\mathbb{Z}/3$ we have $A[2]=0$ and $\lvert H^1\rvert=1$, whereas the orientable formula would wrongly give $3$. With coefficients in $\mathbb{F}_2$ we have $\lvert A[2]\rvert=2$, and orientability makes no difference: $\dim H^1=2-\chi$ when no face is removed, and $\dim H^1=1-\chi+k$ when $k\ge1$ faces are. For the sphere $\chi=2$, which returns the values $0$ and $k-1$ above.
:::

::: {.example #ex-om-appd-curl-2113 title="The curl of the cochain 2113, face by face (NUM)"}
$2113=1+64+2048=\mathtt{0x841}$, so the edges with value 1 are $0$ ($+X,+Y$), $6$ ($-Y,-Z$) and $11$ ($+X,-Z$). The eight faces read:

| Face | Edges | Values | Curl |
| :---: | :---: | :---: | :---: |
| 0 (removed) | $0,4,8$ | $1,0,0$ | $1$ |
| 1 | $0,7,11$ | $1,0,1$ | $0$ |
| 2 | $3,5,8$ | $0,0,0$ | $0$ |
| 3 | $3,6,11$ | $0,1,1$ | $0$ |
| 4 | $1,4,9$ | $0,0,0$ | $0$ |
| 5 | $1,7,10$ | $0,0,0$ | $0$ |
| 6 | $2,5,9$ | $0,0,0$ | $0$ |
| 7 (removed) | $2,6,10$ | $0,1,0$ | $1$ |

As an 8-bit integer the curl is $2^0+2^7=129$.

Where does an attempt to build a potential break down? With $\varphi(+X)=0$ we get $\varphi(+Y)=1$, $\varphi(-Y)=0$, $\varphi(+Z)=0$ and $\varphi(-Z)=1$. Edge $1$ is 0, which requires $\varphi(-X)=\varphi(+Y)=1$. Edge $2$ is 0, which requires $\varphi(-X)=\varphi(-Y)=0$. The two routes give different answers.
:::

::: {.figure src="ch23-octahedral-cochains"}
**A gradient cancels around every face, while $2113$ leaves a 1 on each of two faces.** Both pictures show the same octahedron laid flat, with face 0 at the center and face 7 the whole outermost ring. Thick cyan edges have value 1, and the circled number is the edge number; the remaining thin edges have value 0. The bold number beside each face label is the sum of its three edge values modulo 2, which is the curl on that face. On the left every vertex shows its potential, which is 1 only at $+X$, and the gradient $2313$ sums to 0 on all eight faces. On the right $2113$ has value 1 on edges $0,6,11$. The magenta faces 0 and 7 sum to 1 and the other six sum to 0, as listed face by face in [@ex-om-appd-curl-2113].
:::

The three edges of $2113$ were not picked at random. Cross edge $0$ from face 0 into face 1, cross edge $11$ into face 3, and cross edge $6$ into face 7. Each crossing flips one sign. The cochain records a shortest corridor joining the two openings. Every face along the way is entered once and left once, so its curl cancels, and a 1 survives only at each end.

::: {.viz src="omega-word-stream-lab" preset="two-holes" height="520"}
**A curl of $1$ walks along the corridor and stops at the two openings.** The card lights edges $0,11,6$ in turn. The magenta faces change from 0 and 1 to 0 and 3, then to 0 and 7. The fourth step removes those two faces (hatched), and the curl is $0$ on all six that remain. The assignment is still not a gradient, because its four values around the $XY$ great circle add up to $1$ (`NUM`, [@thm-om-appd-bipyramid]). Click any edge to change its value, and the numbers on the eight faces follow.
:::

The [sphere-and-belt card](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=octahedral-4096-cochain-and-wormhole-h1&lang=en) of §38.59 in the companion volume draws the same twelve arcs on a sphere that can be turned to see the two holes facing each other.

Could the corridor be shorter? For any pair of antipodal faces the answer is no, and a corridor of three edges can always be written down.

::: {.theorem #thm-om-appd-antipodal-three-edges title="A three-edge representative and lower bound between antipodal faces" lean="D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.crossing_edges_and_curl D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.opposite_defects_iff D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.opposite_defects_minimum"}
Write a face of the octahedron as its vertex set $x=\{s_1X,s_2Y,s_3Z\}$ with $s_i\in\{+,-\}$, and its antipodal face as $-x$. Let $w_x$ be the edge assignment equal to 1 on exactly these three edges:

$$
\{-s_1X,\,-s_2Y\},\qquad\{-s_1X,\,s_3Z\},\qquad\{s_2Y,\,s_3Z\}.
$$

1. The curl of $w_x$ is 1 exactly on the two faces $x$ and $-x$.
2. For every edge assignment $f$, the curl of $f$ is 1 exactly on the two faces $x$ and $-x$ if and only if there is a vertex potential $\varphi$ with $f\oplus d_0\varphi=w_x$.
3. If the condition in part 2 holds, then for every vertex potential $\psi$ the assignment $f\oplus d_0\psi$ equals 1 on at least three edges, and $f\oplus d_0\varphi=w_x$ attains exactly three.
:::

::: {.proof}
Adding a gradient does not change the curl, so an $f$ that differs from $w_x$ by a gradient also has curl 1 exactly on $x$ and $-x$. Conversely, let $f$ have this curl. Pick a vertex of $x$ and add the curls of the four faces containing it. The face $x$ is among them and $-x$ is not, so the sum is 1. Edges containing that vertex occur twice and cancel, leaving the sum over the four edges of the opposite great circle. Each of the three great circles therefore has at least one edge with value 1. The curl of $w_x$ is checked directly. The assignment $f\oplus w_x$ is curl-free everywhere, so it is a gradient by [@thm-om-appd-tripartite-exactness]. The full proof is checked by the Lean kernel.
:::

For $x$ equal to face 7, that is $(-,-,-)$, the three edges are $\{+X,+Y\}$, $\{+X,-Z\}$ and $\{-Y,-Z\}$, which are edges $0,11,6$, and $w_x$ is exactly $2113$. For $x$ equal to face 0 the three edges are $2,9,4$, which gives another representative of the same class, $4+16+512=532$.

This also gives a test for whether a curl-free assignment $e$ on the annulus is a gradient: add $e_0,e_1,e_2,e_3$ around the $XY$ great circle. The four faces of the upper hemisphere are $0,2,4,6$. When their curls are added, every edge off the $XY$ great circle appears twice and cancels, leaving exactly this sum. Faces 2, 4 and 6 have zero curl, so the sum equals the circulation around face 0. If it is 0, then $e$ is curl-free on face 0 and therefore on face 7 as well, and $e$ is a gradient. If it is 1, then $e$ belongs to the class of $2113$. Both tests are equivalences and hold for any removed antipodal pair of faces. An edge assignment $e$ is a gradient if and only if it is curl-free on the six remaining faces and this sum is 0 ([`gradient_iff_even_circle`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.gradient_iff_even_circle)). It differs from $w_x$ by a gradient if and only if it is curl-free on the six faces other than $x$ and $-x$ and this sum is 1 ([`crossing_class_iff_odd_circle`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.crossing_class_iff_odd_circle); $2113$ is the case where $x$ is face 7). The class is thus the circulation once around the annulus. Checking the curls of the remaining faces one at a time cannot detect it; only the sum around the whole loop does.

Two more points deserve mention. First, an assignment on the annulus that is curl-free but not a gradient has nonzero curl exactly on faces 0 and 7, so every representative of this class uses at least three edges ([`odd_circle_needs_three_edges`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.odd_circle_needs_three_edges), for any removed antipodal pair). Exactly six representatives use three, one for each order in which the three signs can be flipped (`NUM`); $2113$ and $532$ are two of them. Second, by Part 4 of [@thm-om-appd-bipyramid], the extra class does not depend on the holes being antipodal. With one face removed the kernel still has 32 elements, and with any two removed it has 64. The first opening creates no new class; from the second on, each further opening adds one bit.

A different numbering changes none of this. The octahedron experiment card in [§38.33](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md) of *Geometric Intuition of Quantum Computing* writes the third great circle as $ZX$ and keeps the same order of signs. The edge $\{+X,-Z\}$ then has number $9$ instead of $11$, and the same cochain is written $1+64+512=577=\mathtt{0x241}$.

The film below walks through this section once: first why a gradient has zero curl everywhere, then how, with two opposite faces open, $2113$ gets past the six that remain.

::: {.film src="two-holes-in-an-octahedron"}
**Every face passes, yet one lap around the waist is odd.** The octahedron opens into a flat map with face 7 as the whole outer ring. Corners carry 0 or 1, an edge lights up cyan when its ends differ, and the number on a face is the mod-2 sum of its three edges. When all eight faces read 0, the edge values come from corner numbers ([@thm-om-appd-tripartite-exactness]); $32$ of the $4096$ patterns do (computed on screen). Hatching marks the open faces 0 and 7. The cochain $2113$ reads 0 on the other six, but two routes to $-X$ demand 1 and 0. The amber lap follows edges $0,1,2,3$, of which only one is lit. Now $64$ patterns pass (computed on screen), and the green panel states the general count after removing any set of faces ([@thm-om-appd-bipyramid]).
:::

## 23.3 Why the Cone Homotopy Stops Here {#sec-om-appd-cone-comparison}

[Chapter 9](ch09-telescoping-stokes-and-arc-manifold.md#sec-ch09-simplicial-cone-homotopy) proves an exactness result that looks stronger. Placing the two objects side by side makes the difference clear.

The cochains of Chapter 9 are defined on **all** ordered tuples of vertices of an arbitrary vertex type $V$, with coefficients in an arbitrary additive commutative group $A$. Any two or three vertices count as joined. Once a base vertex $b$ is chosen, one can set $(H_1b\,e)(x)=e(b,x)$ and $(H_2b\,F)(x,y)=F(b,x,y)$, and the frozen identity in degree one is

$$
\delta_0(H_1b\,e)(x,y)+H_2b\,(\delta_1e)(x,y)=e(x,y)
$$

([`d0_H1_add_H2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d0_H1_add_H2_d1)). In that complex, $\delta_1e=0$ immediately makes $e$ a gradient.

Take $V$ to be the six vertices and $A=\mathbb{F}_2$, and part of Chapter 9 restricts directly to the octahedron. Modulo 2 the minus signs disappear, and $\delta_1\delta_0f=0$ ([`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)), evaluated on the eight faces, is the identity $d_1d_0=0$ used here. The vanishing of a gradient summed along a closed vertex chain ([`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)) applies as well. It gives another reason why $2113$ is not a gradient: along $+X\to+Y\to-X\to-Y\to+X$ it sums to 1.

Exactness does not restrict in this way. The cone formula reads $e(b,x)$ and $(\delta_1e)(b,x,y)$, so the base vertex must share an edge with every other vertex and span a face with every edge that does not contain it. Each vertex of the octahedron has an antipode it is not joined to, and for $b=+X$ there is no value $e(+X,-X)$. When we built the potential above, the first five vertices used the cone formula itself. At $-X$ we had to go around, relying on the face constraints to make the routes agree. So $H^1=0$ on the shell is not a consequence of the theorem in Chapter 9. It comes from the tripartite structure and is given by [@thm-om-appd-tripartite-exactness]: the base vertex cannot reach the other vertices of its own group, but any two vertices in different groups span a face with every vertex of the third.

The three cases compare as follows:

| Complex | Degree one: is every curl-free assignment a gradient? | Degree two: is every face assignment a curl? |
| :--- | :--- | :--- |
| Chapter 9: all ordered tuples of any vertex type | Yes, the cone formula gives the potential | The closed ones are exactly the curls, with edge potential given by the cone formula |
| Octahedral shell $\mathcal{O}$ | Yes, $32=32$ | No, only $4096/32=128$ of $256$ |
| Six-face annulus $\mathcal{O}_{\mathrm{wh}}$ | No, $64$ against $32$ | Yes, $4096/64=64$ |

The counts in the last two rows follow from [@thm-om-appd-bipyramid] and [@rem-om-appd-octahedral-cohomology], and enumerating all 4096 edge assignments gives the same numbers (`NUM`). They show more than the failure of the cone formula: any homotopy put in its place must fail in some degree. On the annulus there are no maps $h_1:C^1\to C^0$ and $h_2:\mathbb{F}_2^6\to C^1$ such that $d_0h_1e+h_2d_1^{\mathrm{wh}}e=e$ for all $e$, and neither map is assumed to be additive or to send zero to zero ([`no_contraction`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronAnnulus.no_contraction)). The reason is short. If there were, then $e=0$ would show that $h_2(0)$ is a gradient, and $e=2113$ would give $2113=d_0(h_1\,2113)\oplus h_2(0)$, again a gradient, which it is not. On the shell degree one has no obstruction; the obstruction has moved to degree two. The curls of the eight faces always sum to zero, so an assignment equal to 1 on a single face is not the curl of anything. What remains is $H^2(\mathcal{O};\mathbb{F}_2)\cong\mathbb{F}_2$, read off by the sum ([@thm-om-appd-signed-second-cohomology]). This bit records the sphere as a whole, just as $2113$ records the loop around the annulus. The Euler characteristics match accordingly: $1-0+1=2$ for the shell and $1-1+0=0$ for the annulus.

## 23.4 Neighbouring Results and Limits of the Evidence {#sec-om-appd-circle-cochain-boundaries}

One dimension higher, a frozen result describes the same kind of phenomenon. Its object is different, and the comparison is instructive.

::: {.remark #rem-om-appd-cross-polytope-sharpness title="One dimension higher: antipodal defects on the four-dimensional cross-polytope"}
Four antipodal pairs of vertices span the boundary of the four-dimensional cross-polytope, with 32 triangles and 16 tetrahedra. For every pair of antipodal tetrahedra, [`opposite_tetrahedra_need_four`](lean:D5/S3/Combinatorics/BinaryCochains/CrossPolytopePath.opposite_tetrahedra_need_four) exhibits a mod-2 two-cochain equal to 1 on exactly four triangles, whose coboundary is nonzero exactly on these two tetrahedra, and proves that adding the curl of any edge assignment leaves at least four nonzero triangles.

One dimension lower is the octahedron on three antipodal pairs. There $2113$ equals 1 on exactly three edges, its curl is nonzero only on two antipodal faces, and adding any gradient leaves at least three nonzero edges. The last statement is given by [@thm-om-appd-antipodal-three-edges]. That theorem and the four-dimensional result above are separate and concern two different complexes. On the octahedron there is also an estimate not limited to antipodal faces. If the curl of an edge assignment $f$ is nonzero on $t$ faces, some gradient can be added so that at most $\frac32t$ edges remain nonzero, and the rational constants that work for all $f$ are exactly those not smaller than $\frac32$: for natural numbers $p$ and $q$, every $f$ can be changed by a gradient so that $q$ times its number of nonzero edges is at most $pt$ if and only if $3q\le2p$ ([`repair_ratio_iff`](lean:D5/S3/Combinatorics/BinaryCochains/OctahedronRepair.repair_ratio_iff)).
:::

::: {.remark #rem-om-appd-circle-cochain-sources title="Two uses of 4096, literature sources and evidence layers"}
**A correspondence of encodings (`MODEL`).** $C^1$ has $2^{12}=4096$ elements, and the closed transformation monoid $\mathcal{M}_{4096}$ of [Chapter 19](ch19-closed-4096-and-throat42-coinduction.md) also has exactly 4096 words, so both can be written with the same 12-bit integers. This says only that two finite sets have the same size. Under $\oplus$, $C^1$ is a commutative group in which every element is its own inverse. Under composition $\star$, $\mathcal{M}_{4096}$ is noncommutative and contains noninvertible elements. No bijection can turn one operation into the other, and the results in this chapter about kernels, images and cohomology do not involve $\star$.

**Literature sources (literature results).** Orthogonal transformations given rationally by skew-symmetric matrices go back to A. Cayley ("Sur quelques propriétés des déterminants gauches", *J. Reine Angew. Math.* **32**, 119–123, 1846, [10.1515/crll.1846.32.119](https://doi.org/10.1515/crll.1846.32.119)); in two dimensions they give the circle coordinates used here, missing only the point $(-1,0)$. Rational trigonometry, which replaces lengths and angles by quadratic quantities, is due to N. J. Wildberger (*Divine Proportions: Rational Trigonometry to Universal Geometry*, Wild Egg, 2005). For homology defined through boundary relations, and Betti numbers defined from it in each dimension, see H. Poincaré ("Analysis Situs", *J. Éc. Polytech.* (2) **1**, 1895). For the duality of chains and cochains see J. W. Alexander ("On the chains of a complex and their duals", *Proc. Natl. Acad. Sci. USA* **21**(8), 509–511, 1935, [10.1073/pnas.21.8.509](https://doi.org/10.1073/pnas.21.8.509)). A systematic treatment of exterior calculus by cochains on meshes is given by A. N. Hirani (*Discrete Exterior Calculus*, Ph.D. thesis, California Institute of Technology, 2003, [10.7907/ZHY8-V329](https://doi.org/10.7907/ZHY8-V329)). The difference between the top homology of orientable and nonorientable closed connected manifolds is classical; see A. Hatcher (*Algebraic Topology*, Cambridge University Press, 2002, [Chapter 3](https://pi.math.cornell.edu/~hatcher/AT/ATch3.pdf), Theorem 3.26, p. 236). For a connected closed nonorientable surface, the group $A/2A$ in second cohomology comes from combining Corollary 3.28 (p. 238) with the universal coefficient theorem, Theorem 3.2 (p. 195), of the same chapter. [@thm-om-appd-signed-second-cohomology] is their counterpart for finite combinatorial data, and allows several linked classes and any set of removed faces.

**Limits of this chapter.** Sentences with a `lean` link say what the cited declarations say. Among them the seven cited by [@thm-om-appd-rational-circle-group], the three Chapter 9 declarations cited inline, `square_ne_three_mul_square`, and the ten declarations cited for the octahedron, the annulus and the four-dimensional cross-polytope (including those of [@thm-om-appd-tripartite-exactness] and [@thm-om-appd-antipodal-three-edges]) record `strict_omega.axioms: []` on the strict backend. On the official backend these ten also record `[]`, except `repair_ratio_iff`, which records `propext`. The strict-backend record is `[]` as well for the five declarations on elements of finite order cited after [@thm-om-appd-quadratic-finite-order], for `units_and_norm_one`, `cayley_quotient`, `kernel_iff`, `range_iff` and `surjective_iff`, which are cited after the two Cayley theorem boxes, and for the eleven strict-backend declarations on surfaces. On the official backend these five declarations on elements of finite order record `propext`, and three of them, `finite_order_iff_square_neg_discriminant`, `finite_order_iff_square_neg_three_discriminant` and `rational_finite_order_lists`, also record `Quot.sound`. The two counting declarations on surfaces record `propext` and `Quot.sound`, while the other nine on surfaces and the five after the Cayley theorem boxes record no axiom. The other cited declarations have no strict-backend record. The rows for the two Cayley theorem boxes, for the box of [@thm-om-appd-quadratic-finite-order] and for the four declarations cited by [@thm-om-appd-connected-face-removal], by Part 4 of [@thm-om-appd-bipyramid], by [@thm-om-appd-signed-second-cohomology] and by [@thm-om-appd-signed-first-cohomology-count] record `propext`, `Classical.choice` and `Quot.sound`. The records of the nine definitions at [@def-om-appd-linked-faces] and [@def-om-appd-signed-surface] are given after those boxes. The arguments for [@rem-om-appd-octahedral-cohomology] are written out in full in this chapter. Those for reading off the points of the circle group and of the curve $x^2+xy+y^2=1$ from the lists of finite-order elements, the comparison of the three complexes, the degree-two obstruction on the shell, and the two reductions to natural numbers, for the $60^\circ$ point and for $12$, are given in the text as well. All of these are manual derivations. The list of six representatives with the fewest edges comes from enumeration and is `NUM`. All explicit counts on the octahedron and the annulus use coefficients in $\mathbb{F}_2$, while the counting formulas for general closed surfaces hold for every finite additive commutative group.
:::

Taken together, the circle group loses nothing, since the Cayley map is one-to-one and onto. On the octahedron we can say exactly what is lost: anyone who only checks the curls of the six remaining faces one at a time misses the single bit that runs around the hole. The [next chapter](ch24-divided-power-jets.md) turns to local information and reads, in a nilpotent jet ring, everything a polynomial has to say to second order near a point.
