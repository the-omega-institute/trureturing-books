# Chapter 20 Idempotent Projections, the Eight-Element Boolean Kernel, and the Logic Pillar {#sec-om-appd-idempotent-logic}

Classical set theory keeps two things apart: which points satisfy a condition, and how one point is sent to another. The first is a subset and the second a function, itself encoded as a set of ordered pairs. [Chapter 1](ch01-axiom-omega-and-cic.md#sec-ch01-bare-cic) approached this machinery from the other end, asking what the bare kernel still offers without choice, quotients, or propositional extensionality. This chapter supplies a finite model that can be enumerated in full. It has only 4096 operations, and for 125 of them a second application changes nothing. Each of those plays two roles at once: it is an assertion, and it carries the set of points satisfying that assertion.

The carrier follows the conventions of [Chapter 19](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-carrier). Elements of the four-element field $\mathbb F_4$ are written $0,1,2,3$; addition $\oplus$ is bitwise XOR, and multiplication $\odot_4$ satisfies $2\odot_4 2=3$, $2\odot_4 3=1$, $3\odot_4 3=2$. A six-bit word $x\in\{0,\dots,63\}$ splits into three axes by its base-four digits, $x=(x_1,x_2,x_3)$, with numerical value $x_1+4x_2+16x_3$. A twelve-bit word $H=64a+b$ is written $(a,b)$, and it acts and composes axis by axis:

$$
\begin{aligned}
T_{(a,b)}(x)&=(a\odot_4 x)\oplus b,\\
(a,b)\star(c,d)&=\bigl(a\odot_4 c,\;(a\odot_4 d)\oplus b\bigr).
\end{aligned}
$$

Thus $T_{H\star K}=T_H\circ T_K$, and the identity is $1344=(21,0)$ because $21=(1,1,1)$. We write $\mathcal M_{4096}$ for this closed monoid; its origin is explained in [§38.58 of the companion volume](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md).

## 20.1 Twice Is the Same as Once {#sec-om-appd-assertion-as-operation}

Pressing a point down to the floor is an action. Press a point that already lies on the floor and it stays where it is. So the action alone is enough to recover the floor: it consists of exactly the points that do not move.

This works for any map with $T\circ T=T$. If $x=T(y)$ lies in the image, then $T(x)=T(T(y))=T(y)=x$; conversely, if $T(x)=x$, then $x$ is an image point. Hence

$$
\operatorname{im}T=\{x:T(x)=x\}.
$$

The right-hand side is a test and the left-hand side is a set. To check whether $x$ belongs to the set, apply $T$ once and compare two six-bit words.

::: {.definition #def-om-appd-idempotent-assertion title="Idempotent Assertions, Images, and Rank"}
Call $P\in\mathcal M_{4096}$ an **idempotent assertion** if $P\star P=P$. Its **image** is $\operatorname{im}P=\{T_P(x):0\le x\le63\}$, which is also the fixed-point set of $T_P$. For $P=(a,b)$, let $r(P)$ be the number of nonzero coordinates of $a$, called the **rank** of $P$. The set of all idempotent assertions is denoted $\mathcal E_{125}$.
:::

## 20.2 One Axis: Five of the Sixteen Maps {#sec-om-appd-axis-idempotents}

The three axes do not interact, so begin with one. There are $4\times4=16$ single-axis maps $x\mapsto(a\odot_4 x)\oplus b$. The square of such a map is $(a\odot_4 a,\;(a\odot_4 b)\oplus b)$, so idempotence amounts to two conditions: $a\odot_4 a=a$ and $a\odot_4 b=0$. Running through the multipliers settles the matter.

| Multiplier $a$ | $a\odot_4 a$ | What a second application does | Idempotent shifts $b$ |
| :---: | :---: | :--- | :--- |
| $0$ | $0$ | Every point lands on $b$, and then stays there | $0,1,2,3$, four in all |
| $1$ | $1$ | Two shifts cancel, $b\oplus b=0$, and we are back at the start | Only $b=0$ |
| $2$ | $3$ | The multiplier has become $3$, so the maps differ | None |
| $3$ | $2$ | The multiplier has become $2$, so the maps differ | None |

The five idempotent maps match the two kinds of assertion one can make about an axis: impose no restriction and keep the whole axis, or pin the coordinate to some value $b$. The shift $x\mapsto x\oplus1$ deserves a second look. Its square is the identity; doing it again undoes the first application instead of leaving it alone.

::: {.figure src="ch20-axis-idempotents"}
**Only five of the sixteen do nothing new the second time.** Each cell shows how $x\mapsto(a\odot_4 x)\oplus b$ moves the four points $0,1,2,3$, with rows for the multiplier $a$ and columns for the shift $b$. In the five cyan cells every arrow lands in one step on a point with a loop, so a second application moves nothing. They are the whole row $a=0$ together with the identity at $a=1$, $b=0$. In each of the eleven gray cells some points keep swapping in pairs or circling in threes. See [@thm-om-appd-idempotent-classification] for the criterion and [@thm-om-appd-idempotent-count] for the count.
:::

The table uses only one fact: $a\odot_4 a=a$ forces $a=0$ or $a=1$. Every integral domain has this property, since $a(a-1)=0$ has no other solutions. The classification therefore owes nothing to the three axes or the twelve bits, and it is not confined to the four-element field. This one property is exactly the condition under which it holds.

Choose another cell and apply its map twice to see what this condition selects.

::: {.viz src="omega-word-stream-lab" preset="second-pass" height="520"}
**Only five of the sixteen cells have a second pass that moves no point.** Each cell on the left is a map $x\mapsto(a\odot_4x)\oplus b$, and its number counts the points that the second pass still moves. All five cyan cells show $0$. On the right the chosen map is applied twice. Here $a=0,b=2$. The first pass sends all four points to $2$, and the cyan arrow of the second pass stays in place (`NUM`; the criterion is [@thm-om-appd-idempotent-classification]).
:::

For the three axes together, see the [idempotent-projection card](https://books.trureturing.org/quantum-geometry/viz/closed-4096-math-pillars-reconstruction-sandbox/?preset=idempotent-125-flats-and-boolean-8-lattice&lang=en) of §38.59 in the companion volume. It draws each of the $125$ idempotent words as a projection on the $64$ lattice points.

First widen the stage. Let $K$ be any ring with $1$, not necessarily commutative, and let $\mathcal I$ be an index set with one axis for each index. For $a,b\in K^{\mathcal I}$ the operation $P=(a,b)$ acts axis by axis as $T_P(x)=ax+b$, and composition is $(a,b)\star(c,d)=(ac,\;ad+b)$, so that again $T_{P\star Q}=T_P\circ T_Q$. Composition is associative, and two operations are equal exactly when they take the same value at every point ([`composition_of_actions`](lean:D5/S3/Algebra/AxisAffineMaps/IdempotentCriterion.composition_of_actions)). Call $P$ an idempotent operation if $P\star P=P$, and call the elements of $K$ with $e^2=e$ **idempotent scalars**. The twelve-bit words of this chapter are the case $K=\mathbb F_4$ with three axes.

::: {.theorem #thm-om-appd-idempotent-classification title="A Criterion for Idempotent Axiswise Affine Operations" lean="D5/S3/Algebra/AxisAffineMaps/IdempotentCriterion.idempotent_iff D5/S3/Algebra/AxisAffineMaps/IdempotentCriterion.keep_or_pin_iff"}
1. $P=(a,b)$ satisfies $P\star P=P$ if and only if $a_i^2=a_i$ and $a_ib_i=0$ for every $i\in\mathcal I$.
2. Let $\mathcal I$ be nonempty. The classification “for every $P=(a,b)$, $P\star P=P$ if and only if every axis has $(a_i,b_i)=(1,0)$ or $a_i=0$” holds if and only if $0$ and $1$ are the only idempotent scalars of $K$.
:::

::: {.proof}
Expanding $(a,b)\star(a,b)=(a^2,\;ab+b)$ and cancelling $b$ gives part 1. If $0$ and $1$ are the only idempotent scalars, then $a_i=1$ forces $b_i=0$, while $a_i=0$ leaves $b_i$ free. Conversely, any other idempotent scalar $e$ gives an idempotent operation equal to $(e,0)$ on every axis, which neither keeps an axis nor collapses it to a point. The full proof is checked by the Lean kernel.
:::

With only two choices per axis, keep or pin, the idempotents can be counted: choose the $r$ axes to keep, then a pinned value for each of the others.

::: {.theorem #thm-om-appd-idempotent-count title="Counting Idempotent Operations" lean="D5/S3/Algebra/AxisAffineMaps/IdempotentCounts.count_by_kept_axes D5/S3/Algebra/AxisAffineMaps/IdempotentCounts.total_count_iff"}
Let $K$ be a finite ring and let $\lvert\mathcal I\rvert=n$ be finite, with a numbering of the axes and the number $\lvert K\rvert$ of elements of $K$ given.

1. If $K$ is nonzero and $0$ and $1$ are its only idempotent scalars, then for every natural number $r$ there are $\binom nr\lvert K\rvert^{\,n-r}$ idempotent operations with exactly $r$ axes where $a_i=1$.
2. If $n\ge1$, the total number of idempotent operations equals $(1+\lvert K\rvert)^n$ if and only if $K$ is nonzero and $0$ and $1$ are its only idempotent scalars.
:::

::: {.proof}
Part 1 matches each idempotent operation with a set of axes to keep and a value for every other axis. Part 2 counts one axis at a time: over a nonzero ring the $1+\lvert K\rvert$ operations $(1,0)$ and $(0,b)$ are all different, and any further idempotent scalar $e$ adds $(e,0)$ and raises the total, while the zero ring has just one operation. The full proof is checked by the Lean kernel.
:::

The correspondence in part 1 does not itself need finiteness ([`kept_axes_and_pinned_values`](lean:D5/S3/Algebra/AxisAffineMaps/IdempotentCounts.kept_axes_and_pinned_values)). As long as $0\ne1$ and these two are the only idempotent scalars, $K$ may be infinite. There may also be infinitely many axes, provided that one function can choose a Boolean value for every axis at once. Finiteness enters only when we count. The two declarations of the box take it as input, namely the numbering of the axes and the number of elements of $K$. The versions over Mathlib do not need this input: [`card_idempotents_of_rank`](lean:D5/S3/Algebra/AxiswiseAffineIdempotents.card_idempotents_of_rank) and [`card_idempotents_eq_iff`](lean:D5/S3/Algebra/AxiswiseAffineIdempotents.card_idempotents_eq_iff) only ask that the type of axes be finite, and the second also that there be at least one axis and that $K$ be finite. The first allows an empty set of axes and an infinite $K$, where the number of elements of an infinite set is read as $0$.

In a field $e(e-1)=0$ has only the solutions $0$ and $1$. Taking $K=\mathbb F_4$ and $n=3$, we find that $\mathcal M_{4096}$ has $(1+4)^3=125$ idempotents, and the numbers of ranks $0,1,2,3$ ([`idempotent_word_counts`](lean:D5/S3/Algebra/ThreeAxisIdempotentWords.idempotent_word_counts)) are

$$
4^3=64,\qquad 3\cdot4^2=48,\qquad 3\cdot4=12,\qquad 1.
$$

The film below starts by counting among the sixteen maps on one axis and ends with these $125$.

::: {.film src="twice-is-the-same-as-once"}
**Exactly five maps on one axis change nothing the second time, and three axes together give $125$.** The film first runs $x\mapsto0\odot_4x\oplus2$, $x\mapsto1\odot_4x\oplus1$ and $x\mapsto2\odot_4x\oplus0$ twice each; the second pass still moves $0$, $4$ and $3$ points. In the table of sixteen, the five cyan cells pass the two tests $a\odot_4a=a$ and $a\odot_4b=0$, and each of them either keeps the whole axis or pins it to a point. The five $5\times5$ slabs that follow show every choice on three axes, colored by the number of axes kept: $64$, $48$, $12$ and $1$ cells. The green label lights only for the criterion over a general ring ([@thm-om-appd-idempotent-classification]) and for the total count (part 2 of [@thm-om-appd-idempotent-count]). All other numbers are computed on screen (`NUM`).
:::

Having only the idempotent scalars $0$ and $1$ is weaker than being an integral domain. The ring $\mathbb Z/4\mathbb Z$ has the zero divisor $2$, but the squares of $0,1,2,3$ are $0,1,0,1$, so only $0$ and $1$ equal their own squares and the axiswise classification still holds. It fails for $\mathbb Z/6\mathbb Z$. Over $\mathbb Z/6\mathbb Z$ take $a=3$ and $b=2$. Then $a^2=9=3$ and $ab=6=0$, so $x\mapsto3x+2$ is an idempotent map that neither keeps the axis nor collapses it to a point; its image is the pair $\{2,5\}$ (`manual derivation`).

## 20.3 Taking Four Words Apart {#sec-om-appd-four-words}

::: {.example #ex-om-appd-four-words title="Checking 42, 104, 1282, and 1344 Digit by Digit (Manual Derivation / NUM)"}
First divide with remainder, $H=64a+b$, then write $a$ and $b$ as three base-four coordinates, lowest digit first.

| $H$ | $(a,b)$ | Coordinates of $a$ | Coordinates of $b$ | Rank | Assertion | Image |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| $42$ | $(0,42)$ | $(0,0,0)$ | $(2,2,2)$ | $0$ | $x_1=x_2=x_3=2$ | $\{42\}$ |
| $104$ | $(1,40)$ | $(1,0,0)$ | $(0,2,2)$ | $1$ | $x_2=x_3=2$ | $\{40,41,42,43\}$ |
| $1282$ | $(20,2)$ | $(0,1,1)$ | $(2,0,0)$ | $2$ | $x_1=2$ | $\{2,6,10,\dots,62\}$, $16$ points |
| $1344$ | $(21,0)$ | $(1,1,1)$ | $(0,0,0)$ | $3$ | No condition | All $64$ points |

In every row, wherever a coordinate of $a$ is $1$ the matching coordinate of $b$ is $0$, and the remaining coordinates of $a$ are $0$. All four words are therefore idempotent.

Now let two assertions meet. Compose $104$ and $1282$ in both orders:

$$
\begin{aligned}
104\star1282&=\bigl((1,0,0)\odot_4 (0,1,1),\;(1,0,0)\odot_4 (2,0,0)\oplus(0,2,2)\bigr)=\bigl((0,0,0),(2,2,2)\bigr)=42,\\
1282\star104&=\bigl((0,1,1)\odot_4 (1,0,0),\;(0,1,1)\odot_4 (0,2,2)\oplus(2,0,0)\bigr)=\bigl((0,0,0),(2,2,2)\bigr)=42.
\end{aligned}
$$

“The second and third coordinates are $2$” and “the first coordinate is $2$” hold together at exactly one point, $42$. Composition here is precisely the logical “and.”
:::

Composition is not always “and,” however. Take the parallel planes $1280=(20,0)$ and $1282=(20,2)$, which assert $x_1=0$ and $x_1=2$ and share no point. Composition nevertheless gives $1280\star1282=1280$ and $1282\star1280=1282$: whichever operation runs last wins. To see when composition may be read as conjunction, we first need to know exactly how assertions correspond to sets of points.

## 20.4 An Assertion Is Determined by Its Image {#sec-om-appd-extension}

The extension of an assertion is its image. Can two different twelve-bit words have the same extension? In ordinary linear algebra they could: a plane can be projected onto its horizontal axis vertically or along a $45^\circ$ line, with the same image but different operations. The axiswise structure removes that freedom, because the directions that get crushed can only be coordinate axes.

::: {.theorem #thm-om-appd-idempotent-images title="Images, Inclusion, and Subsets with Prescribed Coordinates" lean="D5/S3/Algebra/AxisAffineMaps/ImagesAndFlats.image_of_idempotent D5/S3/Algebra/AxiswiseAffineIdempotents.range_bijOn_axis_flats_iff"}
Let $K$ be a ring, and let $P$ and $Q$ be axiswise affine operations on $K^{\mathcal I}$.

1. If $P$ is idempotent, then $x\in\operatorname{im}P$ if and only if $T_P(x)=x$.
2. If $Q$ is idempotent, then $\operatorname{im}P\subseteq\operatorname{im}Q$ if and only if $Q\star P=P$; here $P$ may be any operation.
3. Let $\mathcal I$ be nonempty. The map $P\mapsto\operatorname{im}P$ is a bijection from the idempotent operations onto the subsets of the form $\{x:x_i=c_i\text{ for all }i\in J\}$, with $J\subseteq\mathcal I$ and $c\in K^{\mathcal I}$, if and only if $0$ and $1$ are the only idempotent scalars of $K$.
:::

::: {.proof}
Part 1 is the floor argument that opened this chapter. Part 2 says that $Q$ already fixes every image point of $P$ exactly when doing $P$ and then $Q$ is the same as doing $P$ alone. In part 3 the pinned axes form $J$ and the pinned values are the $c_i$; if there is another idempotent scalar $e$, the operation equal to $(e,0)$ on every axis has an image that is neither the whole space nor obtainable by fixing some coordinates. The full proof is checked by the Lean kernel.
:::

The declaration cited for part 3 is built on Mathlib. When there are only finitely many axes, or when a function $K\to\{0,1\}$ is given that takes the value $1$ exactly at zero, this equivalence has a declaration of its own in the strict library, [`image_bijection_iff`](lean:D5/S3/Algebra/AxisAffineMaps/ImagesAndFlats.image_bijection_iff), in which $J$ is given by a function $\mathcal I\to\{0,1\}$. With no condition on the ring or the axes, and with $J$ again given by a function, taking the image is a bijection exactly when every family of idempotent scalars $(e_i)_{i\in\mathcal I}$ has a function $\mathcal I\to\{0,1\}$ that says which $e_i$ are $0$, while all the others are $1$ ([`image_bijection_iff_splitting`](lean:D5/S3/Algebra/AxisAffineMaps/ImagesAndFlats.image_bijection_iff_splitting)).

For $K=\mathbb F_4$ and three axes, the subsets in part 3 are the products $A_1\times A_2\times A_3$ in which each $A_i$ is either $\mathbb F_4$ or a singleton. Call them **axis-parallel affine subspaces**. There are $(1+4)^3=125$ of them, in bijection with the assertions in $\mathcal E_{125}$ ([`idempotent_images_are_flats`](lean:D5/S3/Algebra/ThreeAxisWordImages.idempotent_images_are_flats)).

This gives the [decidable equality of Chapter 1](ch01-axiom-omega-and-cic.md#def-ch01-zero-axiom-core) a concrete face. Deciding whether two assertions have the same extension would ordinarily mean comparing them at all $64$ points; the bijection reduces the task to comparing two twelve-bit words. That assertions with the same extension are equal is here the content of part 3 of [@thm-om-appd-idempotent-images], not an extra convention. The comparison concerns only the assertions of this model and leaves the status of `propext` for general propositions unchanged.

The bijection also tells us exactly what composition does. Since $T_{P\star Q}=T_P\circ T_Q$, we always have $\operatorname{im}(P\star Q)=T_P(\operatorname{im}Q)$: take the points satisfying $Q$, then press them into the image of $P$.

::: {.theorem #thm-om-appd-commuting-ranges title="When Composition Is Conjunction" lean="D5/S3/Algebra/AxisAffineMaps/CommutingMaps.commute_iff_images_meet"}
Let $P=(a,b)$ and $Q=(a',b')$ be idempotent operations over a ring $K$.

1. $P\star Q=Q\star P$ if and only if $a_ia'_i=a'_ia_i$ on every axis and $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$.
2. If $a_ia'_i=a'_ia_i$ on every axis, then $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$ if and only if $\operatorname{im}(P\star Q)=\operatorname{im}P\cap\operatorname{im}Q$.
:::

::: {.proof}
If the two composites are equal, the multipliers commute, and every image point of $P\star Q$ is fixed by both $P$ and $Q$, so the two images have a common point. Conversely, given a common fixed point $c$, the translations can be written $b=c-ac$ and $b'=c-a'c$; commuting multipliers then make the two composites equal, and the composite fixes exactly the points common to both images. The image of a composite is never empty, so the right side of part 2 gives the left. The full proof is checked by the Lean kernel.
:::

For commuting multipliers, then, three things amount to the same: the operations commute, their images have a common point, and the image of the composite is the intersection of the images. Multiplication in the four-element field is commutative, so this applies to any two assertions in $\mathcal E_{125}$ ([`idempotent_words_commute_iff`](lean:D5/S3/Algebra/ThreeAxisWordImages.idempotent_words_commute_iff)): if they share a point, composition is “and”; if they do not, the two orders give different results.

A general ring is less generous. The next theorem shows that images determining operations, a common point forcing commutation, and composition preserving idempotence are all one and the same property.

::: {.theorem #thm-om-appd-central-idempotents title="Five Ways to Say That Idempotent Scalars Are Central" lean="D5/S3/Algebra/AxisAffineMaps/CommutingMaps.central_idempotents_equivalences"}
Let $K$ be a ring and $\mathcal I$ nonempty. The following are equivalent:

1. every idempotent scalar of $K$ commutes with every element of $K$;
2. for idempotent operations $P,Q$, $\operatorname{im}P=\operatorname{im}Q$ implies $P=Q$;
3. for idempotent operations $P,Q$, $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$ implies $P\star Q=Q\star P$;
4. the composite of two idempotent operations is always idempotent;
5. $P\star Q\star P=P\star Q$ for all idempotent operations $P,Q$.
:::

::: {.proof}
When part 1 holds, multipliers may be moved freely within products, and the other parts follow by calculation. Conversely, if an idempotent scalar $e$ fails to commute with some $x$, idempotent scalars such as $e+ex(1-e)$ supply operations that violate each of the other parts. The full proof is checked by the Lean kernel.
:::

A commutative ring satisfies part 1 automatically, so all five statements hold for $\mathcal E_{125}$. Part 1 can fail. With at least one axis, whenever a ring contains $e\ne f$ with $ef=f$ and $fe=e$, multiplying every coordinate by $e$ and multiplying every coordinate by $f$ are two idempotent operations. They have the same image, and the image of their composite is the intersection of the two images, yet they do not commute ([`same_image_without_commuting`](lean:D5/S3/Algebra/AxisAffineMaps/CommutingMaps.same_image_without_commuting)). The condition on the multipliers in part 1 of [@thm-om-appd-commuting-ranges] can therefore not be dropped. The ring of $2\times2$ matrices over the two-element field contains such a pair (`manual derivation`). Take a single axis and

$$
p=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad
p'=\begin{pmatrix}1&1\\0&0\end{pmatrix},\qquad
pp'=p',\quad p'p=p.
$$

Hence $(p,0)$ and $(p',0)$ have the same image, yet they do not commute. These are precisely the two projections onto one horizontal axis, vertically and along a $45^\circ$ line.

::: {.example #ex-om-appd-commuting-idempotents title="The 2197 Commuting Pairs and the Left Regular Band (Manual Derivation / NUM)"}
On one four-element axis, two idempotent assertions fail to share a point only when both are constants with different values. Of the $25$ pairs on one axis, $9$ include the identity and $4$ consist of equal constants, so $9+4=13$ commute. The three axes are independent, hence $13^3=2197$ of the $125^2=15625$ pairs commute.

Whether or not a pair commutes, $P\star P=P$ and $P\star Q\star P=P\star Q$ always hold in $\mathcal E_{125}$. Semigroup theory calls a semigroup with these two properties a left regular band (`Literature`; K. S. Brown, “Semigroups, Rings, and Markov Chains,” *J. Theoret. Probab.* **13**(3), 871–938, 2000, [10.1023/A:1007822931408](https://doi.org/10.1023/A:1007822931408)).
:::

The puzzle of the parallel planes is now solved. The empty set is not among the $125$ images, so no word can stand for the conjunction of two contradictory assertions. Composition then gives priority to the left, axis by axis: the left assertion decides every axis it pins, and the right one is heard only on the axes the left leaves free. Hence for two assertions, that is, two idempotent words $P$ and $Q$, $P\star Q=P$ exactly when $Q$ keeps every axis that $P$ keeps (frozen declaration [`idempotent_absorption_iff`](lean:D5/S3/Algebra/ThreeAxisWords.idempotent_absorption_iff)). The reason is that for $P=(a,b)$ and $Q=(a',b')$, $P\star Q=P$ amounts to $aa'=a$ and $ab'=0$, and the first gives $ab'=aa'b'=0$ automatically. Two assertions with the same multiplier always meet this condition, as the parallel planes do. If the right assertion pins some further axis, the result is a third assertion: $1030=(16,6)$ asserts $x_1=2$ and $x_2=1$, while $1280\star1030=1028=(16,4)$ asserts $x_1=0$ and $x_2=1$. For full Boolean operations, all the assertions involved should share at least one point.

## 20.5 The Eight Assertions Through the Origin {#sec-om-appd-boolean-kernel}

The simplest common point is the origin. Idempotent assertions passing through it have $b=0$, leaving three switches, one per axis, each set to keep or to crush. There are eight:

$$
\mathcal B_8=\{(a,0):a_i\in\{0,1\}\}=\{0,64,256,320,1024,1088,1280,1344\}.
$$

Let $\operatorname{supp}(a,0)=\{i:a_i=1\}$ be the set of axes kept, and define

$$
P\land Q=P\star Q,\qquad \neg(a,0)=(a\oplus21,0),\qquad P\lor Q=\neg(\neg P\star\neg Q).
$$

Since $21=(1,1,1)$, the operation $a\oplus21$ flips all three switches at once.

A general fact lies behind these three switches. Let every idempotent scalar of the ring $K$ commute with every element of $K$; a commutative ring satisfies this automatically. These idempotent scalars form a Boolean algebra $E(K)$ ([`idempotent_elements_boolean`](lean:D5/S3/Algebra/AxisAffineMaps/MapsThroughPoint.idempotent_elements_boolean)) under

$$
e\wedge f=ef,\qquad e\vee f=e+f-ef,\qquad e^{\mathsf c}=1-e,
$$

and, taken axis by axis, so does $E(K)^{\mathcal I}$. Given a point $c$, each $e\in E(K)^{\mathcal I}$ yields an operation that fixes $c$: keep the part singled out by $e$ and press the rest onto $c$.

::: {.theorem #thm-om-appd-boolean-kernel title="Idempotent Operations Through a Point Form a Boolean Algebra" lean="D5/S3/Algebra/AxisAffineMaps/MapsThroughPoint.maps_through_point_boolean"}
Let every idempotent scalar of the ring $K$ commute with every element of $K$, and let $c\in K^{\mathcal I}$. For $e\in E(K)^{\mathcal I}$ put $P_c(e)=(e,\;(1-e)c)$. Then $e\mapsto P_c(e)$ is a bijection from $E(K)^{\mathcal I}$ onto $\{P:P\star P=P,\;T_P(c)=c\}$, and for all $e,f\in E(K)^{\mathcal I}$:

1. $P_c(e\wedge f)=P_c(e)\star P_c(f)$ and $P_c(e^{\mathsf c})=(1-e,\;ec)$;
2. $e\le f$ if and only if $\operatorname{im}P_c(e)\subseteq\operatorname{im}P_c(f)$;
3. $\operatorname{im}P_c(e\wedge f)=\operatorname{im}P_c(e)\cap\operatorname{im}P_c(f)$;
4. $\operatorname{im}P_c(e\vee f)=\{x+y-c:x\in\operatorname{im}P_c(e),\;y\in\operatorname{im}P_c(f)\}$.
:::

::: {.proof}
The equation $T_P(c)=c$ just says $b=(1-a)c$, so the multiplier determines the operation. A point $x$ lies in the image exactly when $(1-e)(x-c)=0$. Measure displacements from $c$ and split $x-c$ into $e(x-c)$ and $(1-e)(x-c)$; the statements about intersection, inclusion, and sums then follow axis by axis. The full proof is checked by the Lean kernel.
:::

Take $K=\mathbb F_4$, three axes, and $c=0$. The only idempotent scalars are $0$ and $1$, so $E(\mathbb F_4)^3$ consists of the eight positions of the three switches, and $P_0(e)=(e,0)$ runs through $\mathcal B_8$. The meet and complement of the theorem are the $\land$ and $\neg$ defined above, and by De Morgan's law the join is $\lor$; $\operatorname{supp}$ maps $\mathcal B_8$ isomorphically onto the power set of a three-element set. The bottom is $0$ and the top is $1344$. For all $P,Q\in\mathcal B_8$ we have $P\land\neg P=0$, $P\lor\neg P=1344$, and

$$
\operatorname{im}(P\land Q)=\operatorname{im}P\cap\operatorname{im}Q,\qquad
\operatorname{im}(P\lor Q)=\operatorname{im}P+\operatorname{im}Q,
$$

where $+$ is the sum of subspaces of $\mathbb F_4^3$.

::: {.example #ex-om-appd-boolean-hand-check title="Two Axes: The Plane They Span and Their Union (Manual Derivation / NUM)"}
Take $P=64=(1,0)$ and $Q=256=(4,0)$, whose images are the first and second coordinate axes:

$$
\operatorname{im}64=\{0,1,2,3\},\qquad \operatorname{im}256=\{0,4,8,12\}.
$$

The conjunction is $64\star256=0$, with image $\{0\}$. For the disjunction, follow the definition: $\neg64=1280$, $\neg256=1088$, $1280\star1088=1024$, and one more negation gives $320=(5,0)$. Its image is the whole coordinate plane $\{0,1,\dots,15\}$, with $16$ points, whereas the union of the two axes has only $4+4-1=7$. The point $5=(1,1,0)$ lies in the sum but on neither axis.

Supports with an axis in common behave the same way. $320\star1088=(5\odot_4 17,0)=64$, so the two coordinate planes meet in the first axis; $320\lor1088=1344$, so together they span the whole space.

Of the $64$ ordered pairs, $27$ have disjoint supports, and for these the sum is direct. The union of the images equals $\operatorname{im}(P\lor Q)$ for $46$ pairs, exactly those with comparable supports, counted by $2\cdot27-8$. When the supports are not comparable, take from each an axis the other lacks; the point with $1$ on these two axes and $0$ elsewhere lies in the sum but in neither image.
:::

Excluded middle therefore needs a careful reading. $P\lor\neg P=1344$ says that the two sets of axes together span the space. It does not say that every point lies in one image or the other. With $P=64$, $\operatorname{im}P$ has $4$ points and $\operatorname{im}\neg P$ has $16$; they share the origin, so their union has only $19$, and the point $5$ is in neither. If the question is whether a point $x$ belongs to $\operatorname{im}P$, a single step decides it for all $125$ assertions, but the points that fail the test never form the image of an assertion: images have $1$, $4$, $16$, or $64$ points, their complements $63$, $60$, $48$, or $0$. The bottom element is also worth noting: “false” in $\mathcal B_8$ is the assertion satisfied only by the origin, and its image is not empty.

The origin is not special: [@thm-om-appd-boolean-kernel] gives a Boolean algebra for every point $c$. Do these algebras already account for every family of assertions that get along with one another?

::: {.theorem #thm-om-appd-maximal-commuting title="Points and Maximal Commuting Families" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.maximal_commuting_bijOn_iff"}
Let $K$ be a ring with finitely many idempotent scalars and let $\mathcal I$ be nonempty. For $c\in K^{\mathcal I}$ put $\mathcal B(c)=\{P:P\star P=P,\;T_P(c)=c\}$. Then $c\mapsto\mathcal B(c)$ is a bijection from $K^{\mathcal I}$ onto the maximal families of pairwise commuting idempotent operations if and only if every idempotent scalar of $K$ commutes with every element of $K$.
:::

::: {.proof}
When idempotent scalars are central, idempotent operations with a common fixed point commute. A pairwise commuting family involves only finitely many idempotent scalars on each axis; applying them one after another produces a common fixed point $c$, so the whole family lies in $\mathcal B(c)$. The constant operation that presses everything onto $c$ belongs to $\mathcal B(c)$, so $\mathcal B(c)$ determines $c$ and cannot be enlarged. If some idempotent scalar is not central, then by [@thm-om-appd-central-idempotents] two idempotent operations through a common point $c$ fail to commute, and $\mathcal B(c)$ is not a commuting family. The full proof is checked by the Lean kernel.
:::

The cited declaration is built on Mathlib. When the ring and the set of axes are finite and families are given by Boolean functions, the same equivalence has a declaration of its own in the strict library, [`boolean_maximal_families_iff`](lean:D5/S3/Algebra/AxisAffineMaps/MaximalCommutingFamilies.boolean_maximal_families_iff), which is already enough for the example below. When the ring and the set of axes may be infinite, with finitely many idempotent scalars as in the theorem, another declaration, [`located_maximal_families_iff`](lean:D5/S3/Algebra/AxisAffineMaps/MaximalCommutingFamilies.located_maximal_families_iff), asks that points can be chosen axis by axis and considers only families of the following kind: for every axis and every idempotent scalar, either some member has this scalar as its multiplier on this axis, or none has. In classical logic with the axiom of choice both conditions always hold.

::: {.example #ex-om-appd-sixty-four-kernels title="Every Point Has Its Own Eight-Element Kernel (Manual Derivation)"}
For $K=\mathbb F_4$ and three axes, the maximal commuting subsets of $\mathcal E_{125}$ are therefore exactly the $64$ families $\mathcal B(c)$, one for each point. Each axis can carry only the identity or the constant $c_i$, so each family has eight elements; its bottom is $c$, its top is still $1344$, and $\mathcal B(0)=\mathcal B_8$.

For example, $42,104,1282,1344$ all lie in $\mathcal B(42)$, where $104$ and $1282$ are complements of each other: the multiplier $e=(1,0,0)$ of $104=(1,40)$ gives $(1-e,\;ec)=(20,2)=1282$. Outside a single kernel there is no common “false”: $42$ and $21$ are two different single points, and no assertion has an image contained in both $\{42\}$ and $\{21\}$.
:::

This gives an accurate picture of classical logic inside the model. The $125$ assertions taken together do not form a Boolean algebra: the size of a finite Boolean algebra is a power of $2$, which $125$ is not, and, ordered by inclusion of images, these assertions have no least element. Fix a point, and the eight assertions passing through it obey the full Boolean calculus, with complements, distributivity, and $P\lor\neg P=1344$. $\mathcal B_8$ is the copy obtained by fixing the origin.

## 20.6 Four-Valued Axes and the Eight Fixed Points of $\kappa_6$ {#sec-om-appd-kappa-fixed-points}

The negation above acts on the upper six bits, where each axis has just the switch positions $0$ and $1$. Each axis of the lower six bits has four states, with room for a finer negation. Write the two bits of an axis as $(g_i,p_i)$, with value $2g_i+p_i$, and let $\kappa_6$ act on each axis by

$$
(g_i,p_i)\longmapsto(1-p_i,\;1-g_i).
$$

It flips both bits and then swaps them. So `00` and `11` are exchanged; `01` flips to `10` and swaps back to `01`; and `10` stays put in the same way.

Regard the six bit positions as a six-element set, so that a six-bit word is the subset of positions holding a $1$. Then $\kappa_6$ has two steps: exchange the two positions on every axis, then take the complement. Every inclusion-reversing involution has to be built this way.

::: {.theorem #thm-om-appd-demorgan-involution title="The Shape of Order-Reversing Involutions of a Power Set" lean="D5/S3/Algebra/DeMorganInvolutions.antitone_involutive_iff"}
Let $X$ be any set and $\kappa$ a map from the power set of $X$ to itself. The following are equivalent:

1. $\kappa$ reverses inclusion ($S\subseteq T$ implies $\kappa(T)\subseteq\kappa(S)$), and $\kappa\circ\kappa$ is the identity;
2. there is an involution $\sigma$ of $X$ with $\kappa(S)=X\setminus\sigma^{-1}(S)$ for all $S\subseteq X$, and it is the only map $\sigma\colon X\to X$ satisfying this formula.
:::

::: {.proof}
An order-reversing involution sends a subset missing just one point to a singleton, so $\kappa(X\setminus\{x\})=\{\sigma(x)\}$ defines $\sigma$. Order reversal then shows that $\sigma(x)\in S$ is equivalent to $x\notin\kappa(S)$, which is the formula. The other direction is a substitution. The full proof is checked by the Lean kernel.
:::

When $X$ is finite and subsets are given by Boolean functions, the same equivalence has a declaration of its own in the strict library, [`shape_iff`](lean:D5/S3/Algebra/InclusionReversingInvolutions.shape_iff).

The point involution $\sigma$ of $\kappa_6$ exchanges the two positions on each axis. It has no fixed points, and that determines how many words $\kappa_6$ fixes.

::: {.theorem #thm-om-appd-kappa-fixed-points title="Fixed Sets of an Order-Reversing Involution" lean="D5/S3/Algebra/DeMorganInvolutions.exists_fixed_iff D5/S3/Algebra/DeMorganInvolutions.card_fixed_sq_iff"}
Let $\kappa$ be an inclusion-reversing involution of the power set of $X$.

1. There is some $S\subseteq X$ with $\kappa(S)=S$ if and only if $\kappa(\{x\})\ne X\setminus\{x\}$ for every $x\in X$.
2. If $X$ is finite, then $\bigl\lvert\{S:\kappa(S)=S\}\bigr\rvert^2=2^{\lvert X\rvert}$ if and only if $\kappa(\{x\})\ne X\setminus\{x\}$ for every $x\in X$.
:::

::: {.proof}
The condition $\kappa(\{x\})\ne X\setminus\{x\}$ says precisely that $\sigma(x)\ne x$. A fixed set takes exactly one point from each pair $\{x,\sigma(x)\}$; a point fixed by $\sigma$ could be neither inside nor outside such a set. When $X$ is finite, each of the $\lvert X\rvert/2$ pairs offers two choices. The full proof is checked by the Lean kernel.
:::

When $X$ is finite and subsets are given by Boolean functions, the two parts have declarations of their own in the strict library, [`fixed_iff`](lean:D5/S3/Algebra/InclusionReversingInvolutions.fixed_iff) and [`fixed_count_sq_iff`](lean:D5/S3/Algebra/InclusionReversingInvolutions.fixed_count_sq_iff). It also gives the number itself ([`fixed_count`](lean:D5/S3/Algebra/InclusionReversingInvolutions.fixed_count)): when $X$ has $n$ elements and the condition above holds, $n=2h$ is even and exactly $2^h$ subsets are fixed; when it fails, no subset is fixed. With $n=6$ this gives exactly $2^3=8$ fixed points of $\kappa_6$.

For infinite $X$, with subsets still given by Boolean functions, [@thm-om-appd-demorgan-involution] and part 1 above also have one common declaration, [`shape_and_fixed_iff_of_selection`](lean:D5/S3/Algebra/InclusionReversingInvolutions.shape_and_fixed_iff_of_selection). Its further hypotheses are three functions with Boolean data: one decides whether two points are equal, one puts any two different points in an order, and one picks a true entry in every row of a Boolean table without an empty row. In classical logic with the axiom of choice every set has all three.

::: {.remark #rem-om-appd-kappa-fixed-points title="De Morgan's Laws for $\kappa_6$ and the List of Fixed Points"}
Let $\sqcap$ and $\sqcup$ be bitwise AND and bitwise OR, that is, intersection and union of subsets. Preimages preserve both and complements exchange them, so for all six-bit words $x,y$,

$$
\kappa_6(x\sqcap y)=\kappa_6(x)\sqcup\kappa_6(y),\qquad
\kappa_6(x\sqcup y)=\kappa_6(x)\sqcap\kappa_6(y).
$$

Both laws, together with $\kappa_6\circ\kappa_6=\mathrm{id}$, are the frozen declaration [`involution_exchanges_and_or`](lean:D5/S3/Algebra/SignedBitComplement.involution_exchanges_and_or).

Both components of $(g,p)=(1-p,1-g)$ are equivalent to $g+p=1$, with solutions `01` and `10`. Letting each axis take the value $1$ or $2$ lists all eight fixed points (frozen declaration [`fixed_iff`](lean:D5/S3/Algebra/SignedBitComplement.fixed_iff)):

$$
\operatorname{Fix}(\kappa_6)=\{21,22,25,26,37,38,41,42\}.
$$

On the other hand, both bits of $(g,p)\sqcup(1-p,1-g)$ are $1$ exactly when “$g=1$ or $p=0$” and “$p=1$ or $g=0$” hold together, that is, when $g=p$; the solutions are `00` and `11` (frozen declaration [`join_full_iff`](lean:D5/S3/Algebra/SignedBitComplement.join_full_iff)).
:::

All three axes of $42=(2,2,2)$ are `10`, and all three of $21=(1,1,1)$ are `01`. Both are fixed points; the other six words mix the two states. Choosing $42$ as the throat is a modeling convention of Chapter 19, and $\kappa_6$ itself does not single out any of the eight.

Why swap after flipping? Belnap's four-valued logic offers a natural reading. Record two things separately: $g=1$ means “someone has told us it is true,” and $p=1$ means “no one has told us it is false.” The four states then have names.

| State $(g,p)$ | Told true | Told false | Reading | After negation |
| :---: | :---: | :---: | :--- | :---: |
| `00` | No | Yes | False | `11` |
| `01` | No | No | Neither | `01` |
| `10` | Yes | Yes | Both | `10` |
| `11` | Yes | No | True | `00` |

Negation should exchange the “told true” and “told false” columns. In terms of $(g,p)$, the new $g$ is the old “told false,” which is $1-p$, and the new $p$ is “not told that the original is true,” which is $1-g$. This is exactly the single-axis formula for $\kappa_6$.

::: {.example #ex-om-appd-demorgan-words title="De Morgan's Laws on Six-Bit Words and the Failure of Noncontradiction (Manual Derivation / NUM)"}
By the two De Morgan laws in [@rem-om-appd-kappa-fixed-points], six-bit words form the product of three copies of the four-valued lattice, with $\kappa_6$ as its De Morgan negation. It is not a Boolean complement:

$$
42\sqcap \kappa_6(42)=42\ne0,\qquad 42\sqcup \kappa_6(42)=42\ne63.
$$

The equation $x\sqcup \kappa_6(x)=63$ requires every axis to be `00` or `11`, so it holds for exactly the eight words $\{0,3,12,15,48,51,60,63\}$ (again [`join_full_iff`](lean:D5/S3/Algebra/SignedBitComplement.join_full_iff)). Eight words obey excluded middle, another eight are fixed by negation, and the remaining $48$ take classical values on some axes and fixed states on others.
:::

::: {.remark #rem-om-appd-paraconsistent-reading title="The Status of the Paraconsistent Reading (MODEL, Literature, and Manual Derivation)"}
“$42$ is an assertion that is both true and false” is an interpretation (`MODEL`); [@rem-om-appd-kappa-fixed-points] concerns only the involution, De Morgan's laws, and the fixed points. Even the name “both” depends on a convention. Let $g=1$ mean “no one has told us it is false” and $p=1$ mean “someone has told us it is true” instead: the formula for negation is unchanged, but $42$ now reads as neither true nor false, and $21$ becomes the word that is both (`manual derivation`).

On a single axis, consequence semantics is classical literature (`Literature`). Designate the “told true” states `10` and `11`, and require the conclusion to be designated whenever the premises are. This is the four-valued semantics of first-degree entailment; see J. M. Dunn (“Intuitive Semantics for First-Degree Entailments and ‘Coupled Trees’,” *Philos. Stud.* **29**, 149–168, 1976, [10.1007/BF00373152](https://doi.org/10.1007/BF00373152)) and N. D. Belnap Jr. (“A Useful Four-Valued Logic,” in *Modern Uses of Multiple-Valued Logic*, Reidel, 5–37, 1977, [10.1007/978-94-010-1161-7_2](https://doi.org/10.1007/978-94-010-1161-7_2)). A contradiction does not entail everything: when $A$ is `10`, both $A$ and $\neg A$ are designated, while another proposition $B$ may be `00`. Dropping `01` leaves the three-valued semantics of G. Priest's Logic of Paradox (“The Logic of Paradox,” *J. Philos. Logic* **8**(1), 219–241, 1979, [10.1007/BF00258428](https://doi.org/10.1007/BF00258428)).

:::

### 20.6.1 Pointwise Consequence and Composition {#sec-om-appd-pointwise-consequence}

Represent a state $x$ by the constant word $C_x=(0,x)$. This lets us compare projections and states within the same set of words. Write $\preceq$ for the bitwise order on states, given by inclusion of the sets of bits set to $1$. Define $H\vdash K$ to mean $T_H(x)\preceq T_K(x)$ for every state $x$.

On $\mathcal B_8$, this preorder is inclusion of the sets of retained axes, and meet and join are the pointwise bitwise minimum and maximum of the two words. On constant words it is the original bitwise order, which is the truth order of the table in Section 20.6: it runs from false to true, with neither and both side by side in the middle. Thus $\neg$ and $\kappa_6$ each reverse the same preorder on their respective subsets. Their actions already differ where the subsets meet. The zero word is both the bottom of $\mathcal B_8$ and $C_0$. Under $\neg$ it becomes the identity word, and under $\kappa_6$ it becomes $C_{63}$. A single operation on words cannot take both values there.

Right composition by any word preserves consequence because it replaces the common input $x$ with another state. Left composition by $A$ preserves consequence exactly when $T_A$ preserves bitwise order. Pointwise comparison proves sufficiency. For necessity, test $C_x\vdash C_y$ and use $A\star C_x=C_{T_A(x)}$.

On each axis, a zero multiplier gives a constant map, which preserves order. A nonzero multiplier gives a bijection of the four states. If the bijection preserves order, it fixes the least state $0$ and the greatest state $3$. Fixing $0$ forces the translation to be zero, and fixing $3$ then forces the multiplier to be one. Hence precisely the $125$ idempotent words, constant or the identity on each axis, preserve consequence under left composition (manual derivation, see [@thm-om-appd-idempotent-classification]). The truth order is compatible with composition, but only assertions can act from the left without breaking it. For any consequence relation with $C_x\vdash C_y\iff x\preceq y$ on constant words, every order-preserving left factor must be among these $125$ words.

## 20.7 Where the Model Stops {#sec-om-appd-logic-boundary}

$\mathbb F_4^3$ has far more lines and planes than the coordinate directions supply. There are $(64-1)/(4-1)=21$ lines through the origin, each with $16$ parallel translates, for $336$ lines in all; there are also $21$ planes through the origin, each with $4$ parallel translates, for $84$.

Could the operations of $\mathcal M_{4096}$ that are not idempotent contribute new images? Here is the criterion over a general ring.

::: {.proposition #prop-om-appd-regular-ranges title="Which Images Are Images of Idempotents" lean="D5/S3/Algebra/AxiswiseAffineIdempotents.exists_idempotent_range_iff"}
Let $K$ be a ring and $P=(a,b)$ an axiswise affine operation on $K^{\mathcal I}$. There is an idempotent operation $E$ with $\operatorname{im}E=\operatorname{im}P$ if and only if for every axis $i$ there is some $x\in K$ with $a_ixa_i=a_i$.
:::

::: {.proof}
If $a_ixa_i=a_i$, then $a_ix$ is an idempotent scalar; use it as the multiplier and remove the redundant part of the translation to obtain an idempotent operation with the same image. Conversely, $E$ fixes every image point of $P$, and comparing values at $0$ and $1$ yields the required $x$. The full proof is checked by the Lean kernel.
:::

The cited declaration is built on Mathlib. When there are only finitely many axes, or when elements of $K$ can be chosen on all axes at once, the same equivalence has a declaration of its own in the strict library, [`idempotent_with_same_image_iff`](lean:D5/S3/Algebra/AxisAffineMaps/ImagesAndFlats.idempotent_with_same_image_iff). Without such a premise, the right side there reads: some family $x\in K^{\mathcal I}$ satisfies $a_ix_ia_i=a_i$ on every axis.

::: {.example #ex-om-appd-oblique-flats title="Oblique Subspaces and the Failure of Distributivity (Manual Derivation / NUM)"}
Lines in coordinate directions number $3\times16=48$, and planes in coordinate-plane directions $3\times4=12$. The remaining $288$ lines and $72$ planes are not images of assertions in $\mathcal E_{125}$. Allowing all $4096$ operations of $\mathcal M_{4096}$ does not help: in a field, $x=a_i^{-1}$ or $x=0$ always satisfies the condition of [@prop-om-appd-regular-ranges], so the image of any operation is already the image of an assertion ([`every_image_is_idempotent_image`](lean:D5/S3/Algebra/ThreeAxisWordImages.every_image_is_idempotent_image)), and the same $125$ sets result.

The oblique line $D=\{(t,t,0):t\in\mathbb F_4\}=\{0,5,10,15\}$ shows what is lost. Let $X=\operatorname{im}64$ and $Y=\operatorname{im}256$ be the first two coordinate axes. Then

$$
D\cap(X+Y)=D,\qquad (D\cap X)+(D\cap Y)=\{0\}.
$$

Once the oblique line is admitted, intersection and sum no longer distribute, and the Boolean calculus breaks down. Linear subspaces still form a modular lattice, but one with no orthocomplement: by [@thm-om-appd-orthocomplement-classification], no space of dimension above $2$ over a finite field has one, and here the dimension is $3$ (the modular law and this substitution are `manual derivation`). The orthomodular structure of quantum logic therefore does not carry over either; see [Section 19.7](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open). The eight-element kernel obeys classical logic precisely because it uses only independent coordinate switches.
:::

::: {.remark #rem-om-appd-logic-literature title="Attribution and Layers of Evidence"}
The theorem and proposition boxes in this chapter state what their linked frozen Lean declarations state. On the strict backend the declarations for the idempotence criterion, the counts of idempotent operations, parts 1 and 2 on images and inclusion, composition as conjunction, the five ways to say that idempotent scalars are central, and the Boolean algebra through a point use only `OmegaInit` and `OmegaMath` and record the axioms `[]`; on the official backend only the two on the counts record axioms, `propext` and `Quot.sound`. The declarations for the other boxes, namely the bijection given by images, the maximal commuting families, the shape and the fixed sets of inclusion-reversing involutions, and which images come from idempotent operations, are formulated over Mathlib and use no axioms beyond `propext`, `Classical.choice`, and `Quot.sound`. Apart from the two counts over Mathlib, which record these three axioms, the declarations linked in the running text also use only `OmegaInit` and `OmegaMath` on the strict backend and record the axioms `[]` there. On the official backend the counts of the $125$ idempotent words, the Boolean version for maximal families and the four finite versions for inclusion-reversing involutions record `propext` and `Quot.sound`; `located_maximal_families_iff`, the list of fixed points of $\kappa_6$ and the list of words that obey excluded middle record `propext`; the others record no axiom. The concrete counterexamples, the consequence relation and the remaining lists outside the boxes are `manual derivation`; the finite cases can also be checked exhaustively as `NUM`. For logic as an algebraic calculus of classes, see G. Boole (*An Investigation of the Laws of Thought*, 1854, [10.5962/bhl.title.29413](https://doi.org/10.5962/bhl.title.29413)). The representation of Boolean algebras by fields of sets is due to M. H. Stone (“The Theory of Representations for Boolean Algebras,” *Trans. Amer. Math. Soc.* **40**(1), 37–111, 1936, [10.1090/S0002-9947-1936-1501865-8](https://doi.org/10.1090/S0002-9947-1936-1501865-8)). That $\mathcal B_8$ is isomorphic to the power set of a three-element set is a direct finite computation and does not need Stone's theorem. The separation axiom, which restricts comprehension and so avoids Russell's paradox, is due to E. Zermelo (“Untersuchungen über die Grundlagen der Mengenlehre. I,” *Math. Ann.* **65**, 261–281, 1908, [10.1007/BF01449999](https://doi.org/10.1007/BF01449999)).

“Replacing set containers by idempotent operations” is a `MODEL` reading. Its mathematical content in this chapter is the bijection between $125$ axis-parallel subspaces and $125$ operations. It provides no representation of arbitrary subsets, power sets, or infinite sets of ZFC.
:::

What the logic-and-sets pillar promises inside this finite model is therefore definite: axis-parallel assertions can be executed directly, equality of extensions can be decided word by word, every chosen point carries its own eight-element classical logic, and the two negations share the consequence relation of [Section 20.6.1](#sec-om-appd-pointwise-consequence), which also says exactly which compositions preserve order. Oblique subspaces through the origin need $3\times3$ matrices. Choose one suitable projection for each subspace; two fixed words, written with the two projections, products and one negation, then give the intersection and the sum of any two subspaces ([`words_give_intersection_and_sum`](lean:D5/S3/LinearAlgebra/ChosenProjectionWords.words_give_intersection_and_sum)). For commuting projections they are $PQ$ and $1-(1-P)(1-Q)$, the conjunction and disjunction of this chapter ([`words_of_commuting_projections`](lean:D5/S3/LinearAlgebra/ChosenProjectionWords.words_of_commuting_projections)). See [Section 19.7](ch19-closed-4096-and-throat42-coinduction.md#sec-om-appd-open). Three problems remain open there: using a single negation to handle affine subspaces that share a point, extending axiswise consequence to oblique projections, and enlarging the category assembled from payload-carrying coalgebras to one with power objects without borrowing ambient power sets. The next chapter puts a different algebra on the same twelve-bit codes and enters arithmetic through the [Chinese remainder ring modulo 2730](ch21-crt-2730-and-limb-streams.md).
