# Idempotent Projections, the Eight-Element Boolean Kernel, and the Logic Pillar {#sec-om-appd-idempotent-logic}

Classical set theory keeps two things apart: which points satisfy a condition, and how one point is sent to another. The first is a subset and the second a function, itself encoded as a set of ordered pairs. [Chapter 1](ch01-axiom-omega-and-cic.md#sec-ch01-bare-cic) approached this machinery from the other end, asking what the bare kernel still offers without choice, quotients, or propositional extensionality. This page supplies a finite model that can be enumerated in full. It has only 4096 operations, and for 125 of them a second application changes nothing. Each of those plays two roles at once: it is an assertion, and it carries the set of points satisfying that assertion.

The carrier follows the conventions of the [Appendix D overview](appendix-d.md#sec-om-appd-carrier). Elements of the four-element field $\mathbb F_4$ are written $0,1,2,3$; addition $\oplus$ is bitwise XOR, and multiplication $\odot_4$ satisfies $2\odot_4 2=3$, $2\odot_4 3=1$, $3\odot_4 3=2$. A six-bit word $x\in\{0,\dots,63\}$ splits into three axes by its base-four digits, $x=(x_1,x_2,x_3)$, with numerical value $x_1+4x_2+16x_3$. A twelve-bit word $H=64a+b$ is written $(a,b)$, and it acts and composes axis by axis:

$$
\begin{aligned}
T_{(a,b)}(x)&=(a\odot_4 x)\oplus b,\\
(a,b)\star(c,d)&=\bigl(a\odot_4 c,\;(a\odot_4 d)\oplus b\bigr).
\end{aligned}
$$

Thus $T_{H\star K}=T_H\circ T_K$, and the identity is $1344=(21,0)$ because $21=(1,1,1)$. We write $\mathcal M_{4096}$ for this closed monoid; its origin is explained in [§38.58 of the companion volume](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s58-closed-4096-transformation-monoid-and-data-operation-homoiconicity.md).

## Twice Is the Same as Once {#sec-om-appd-assertion-as-operation}

Pressing a point down to the floor is an action. Press a point that already lies on the floor and it stays where it is. So the action alone is enough to recover the floor: it consists of exactly the points that do not move.

This works for any map with $T\circ T=T$. If $x=T(y)$ lies in the image, then $T(x)=T(T(y))=T(y)=x$; conversely, if $T(x)=x$, then $x$ is an image point. Hence

$$
\operatorname{im}T=\{x:T(x)=x\}.
$$

The right-hand side is a test and the left-hand side is a set. To check whether $x$ belongs to the set, apply $T$ once and compare two six-bit words.

::: {.definition #def-om-appd-idempotent-assertion title="Idempotent Assertions, Images, and Rank"}
Call $P\in\mathcal M_{4096}$ an **idempotent assertion** if $P\star P=P$. Its **image** is $\operatorname{im}P=\{T_P(x):0\le x\le63\}$, which is also the fixed-point set of $T_P$. For $P=(a,b)$, let $r(P)$ be the number of nonzero coordinates of $a$, called the **rank** of $P$. The set of all idempotent assertions is denoted $\mathcal E_{125}$.
:::

## One Axis: Five of the Sixteen Maps {#sec-om-appd-axis-idempotents}

The three axes do not interact, so begin with one. There are $4\times4=16$ single-axis maps $x\mapsto(a\odot_4 x)\oplus b$. The square of such a map is $(a\odot_4 a,\;(a\odot_4 b)\oplus b)$, so idempotence amounts to two conditions: $a\odot_4 a=a$ and $a\odot_4 b=0$. Running through the multipliers settles the matter.

| Multiplier $a$ | $a\odot_4 a$ | What a second application does | Idempotent shifts $b$ |
| :---: | :---: | :--- | :--- |
| $0$ | $0$ | Every point lands on $b$, and then stays there | $0,1,2,3$, four in all |
| $1$ | $1$ | Two shifts cancel, $b\oplus b=0$, and we are back at the start | Only $b=0$ |
| $2$ | $3$ | The multiplier has become $3$, so the maps differ | None |
| $3$ | $2$ | The multiplier has become $2$, so the maps differ | None |

The five idempotent maps match the two kinds of assertion one can make about an axis: impose no restriction and keep the whole axis, or pin the coordinate to some value $b$. The shift $x\mapsto x\oplus1$ deserves a second look. Its square is the identity; doing it again undoes the first application instead of leaving it alone.

The table uses only one fact: $a\odot_4 a=a$ forces $a=0$ or $a=1$. Every integral domain has this property, since $a(a-1)=0$ has no other solutions. The classification therefore owes nothing to the three axes or the twelve bits, and it is not confined to the four-element field. This one property is exactly the condition under which it holds.

::: {.remark #rem-om-appd-idempotent-classification title="Idempotents of the Axiswise Affine Monoid (Manual Derivation)"}
Let $K$ be a nonzero commutative ring and $n\ge1$. On $K^n\times K^n$ define $(a,b)\star(c,d)=(ac,\;ad+b)$ coordinatewise.

1. $(a,b)\star(a,b)=(a,b)$ if and only if $a_i^2=a_i$ and $a_ib_i=0$ for every coordinate $i$.
2. If $0$ and $1$ are the only elements of $K$ with $e^2=e$, the idempotents are exactly the pairs $(a,b)$ in which every coordinate has $(a_i,b_i)=(1,0)$ or $a_i=0$. Conversely, if every idempotent has this shape, then $0$ and $1$ are the only elements of $K$ with $e^2=e$.
3. Under the condition of part 2, if $K$ is also finite, then $\binom nr\lvert K\rvert^{\,n-r}$ idempotents have exactly $r$ coordinates with $a_i=1$, and there are $(1+\lvert K\rvert)^n$ in all.

**Argument.** We have $(a,b)\star(a,b)=(a^2,\;ab+b)$. Compare this with $(a,b)$ and cancel $b$ in the second component to obtain part 1.

Suppose $0$ and $1$ are the only elements of $K$ with $e^2=e$. By part 1, each $a_i$ is $0$ or $1$. If $a_i=1$, then $a_ib_i=0$ forces $b_i=0$; if $a_i=0$, there is no restriction on $b_i$. Every such pair clearly satisfies both equations of part 1. Conversely, suppose some $e\ne0,1$ satisfies $e^2=e$. Take $a=(e,0,\dots,0)$ and $b=0$. This pair is idempotent by part 1, but its first coordinate is not $(1,0)$ and does not have $a_1=0$. This proves part 2.

To count, choose $r$ of the $n$ axes and set $(a_i,b_i)=(1,0)$ there, then choose some $b_i\in K$ for each of the other $n-r$ axes. Since $1\ne0$, different choices give different idempotents. Summing over $r$, the binomial theorem gives $\sum_r\binom nr\lvert K\rvert^{\,n-r}=(1+\lvert K\rvert)^n$.

**Three four-element axes.** In a field $e(e-1)=0$ has only the solutions $0$ and $1$, so parts 2 and 3 apply to $K=\mathbb F_4$ and $n=3$. Thus $\mathcal M_{4096}$ has $5^3=125$ idempotents, and the numbers of ranks $0,1,2,3$ are

$$
4^3=64,\qquad 3\cdot4^2=48,\qquad 3\cdot4=12,\qquad 1.
$$
:::

The condition is weaker than being an integral domain. The ring $\mathbb Z/4\mathbb Z$ has the zero divisor $2$, but the squares of $0,1,2,3$ are $0,1,0,1$, so only $0$ and $1$ equal their own squares and the axiswise classification still holds. It fails for $\mathbb Z/6\mathbb Z$. Over $\mathbb Z/6\mathbb Z$ take $a=3$ and $b=2$. Then $a^2=9=3$ and $ab=6=0$, so $x\mapsto3x+2$ is an idempotent map that neither keeps the axis nor collapses it to a point; its image is the pair $\{2,5\}$ (`manual derivation`).

## Taking Four Words Apart {#sec-om-appd-four-words}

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

## An Assertion Is Determined by Its Image {#sec-om-appd-extension}

The extension of an assertion is its image. Can two different twelve-bit words have the same extension? In ordinary linear algebra they could: a plane can be projected onto its horizontal axis vertically or along a $45^\circ$ line, with the same image but different operations. The axiswise structure removes that freedom, because the directions that get crushed can only be coordinate axes.

::: {.remark #rem-om-appd-idempotent-images title="Images Determine Idempotent Assertions, and Composition Is a Left Regular Band (Manual Derivation)"}
Keep the notation of [@rem-om-appd-idempotent-classification] and let $T_{(a,b)}(x)=ax+b$. Let $P=(a,b)$ and $Q=(a',b')$ be idempotent.

1. $\operatorname{im}P=\{x:T_P(x)=x\}=b+aK^n$, and $\operatorname{im}P=\operatorname{im}Q$ implies $P=Q$.
2. $P\star Q$ is again idempotent, $P\star Q\star P=P\star Q$, and $P\star Q=P$ if and only if $aa'=a$.
3. If $0$ and $1$ are the only elements of $K$ with $e^2=e$, then $\operatorname{im}P=\{x:x_i=b_i\text{ whenever }a_i=0\}$, and $P\mapsto\operatorname{im}P$ is a bijection from the idempotents onto the subsets of the form $A_1\times\dots\times A_n$ in which each $A_i$ is either $K$ or a singleton. In this case $P\star Q=P$ if and only if $Q$ keeps every axis that $P$ keeps, that is, $\{i:a_i=1\}\subseteq\{i:a'_i=1\}$.

**Argument.** The opening of this page showed that the image equals the fixed-point set for every map with $T\circ T=T$, and writing the image as $b+aK^n$ is just the definition. Suppose $b+aK^n=b'+a'K^n$. Equal sets have equal sets of differences, so $aK^n=a'K^n$. Hence $a=a'c$ for some $c$, and $a'a=a'^2c=a'c=a$; by symmetry $aa'=a'$, so $a=a'$. Moreover $b-b'\in aK^n$, and $a$ acts as the identity on $aK^n$, so $b-b'=a(b-b')=ab-a'b'=0$.

Part 2 is a direct calculation from $a^2=a$, $ab=0$, $a'^2=a'$, and $a'b'=0$. The product $P\star Q=(aa',\;ab'+b)$ satisfies $(aa')^2=aa'$ and $aa'(ab'+b)=a(a'b')+a'(ab)=0$, so it is idempotent. Composing with $P$ once more gives

$$
P\star Q\star P=\bigl(aa'a,\;aa'b+ab'+b\bigr)=(aa',\;ab'+b)=P\star Q.
$$

The equation $P\star Q=P$ amounts to $aa'=a$ and $ab'=0$. When the first holds, $ab'=aa'b'=0$, so the second follows.

Under the condition of part 3, an axis with $a_i=1$ carries the identity and has image $K$, while an axis with $a_i=0$ carries a constant and has image $\{b_i\}$. Since $K$ has at least two elements, the two kinds of set never coincide, and each set arises from exactly one pair $(a_i,b_i)$. Multiplying over the axes gives the bijection. Finally, for $a_i,a'_i\in\{0,1\}$ the equation $a_ia'_i=a_i$ says precisely that $a_i=1$ implies $a'_i=1$.

**Three four-element axes.** Call the subsets of $\mathbb F_4^3$ of this form, $A_1\times A_2\times A_3$, **axis-parallel affine subspaces**. There are $(1+4)^3=125$ of them, in bijection with the assertions in $\mathcal E_{125}$. Two assertions with the same multiplier always satisfy $(a,b)\star(a,c)=(a,b)$.
:::

This gives the [decidable equality of Chapter 1](ch01-axiom-omega-and-cic.md#def-ch01-zero-axiom-core) a concrete face. Deciding whether two assertions have the same extension would ordinarily mean comparing them at all $64$ points; the bijection reduces the task to comparing two twelve-bit words. That assertions with the same extension are equal follows here from a few lines of calculation in [@rem-om-appd-idempotent-images], with no need to add it as an axiom. The comparison concerns only the assertions of this model and leaves the status of `propext` for general propositions unchanged.

The bijection also tells us exactly what composition does. Since $T_{P\star Q}=T_P\circ T_Q$, we always have $\operatorname{im}(P\star Q)=T_P(\operatorname{im}Q)$: take the points satisfying $Q$, then press them into the image of $P$.

::: {.example #ex-om-appd-commuting-idempotents title="When Composition Is Conjunction (Manual Derivation / NUM)"}
By [@rem-om-appd-idempotent-images], $\mathcal E_{125}$ is closed under $\star$. For $P,Q\in\mathcal E_{125}$, the following are equivalent:

1. $P\star Q=Q\star P$;
2. $\operatorname{im}P\cap\operatorname{im}Q\ne\varnothing$;
3. $\operatorname{im}(P\star Q)=\operatorname{im}P\cap\operatorname{im}Q$.

Check one axis at a time. If either map on an axis is the identity, all three hold there. If both are constants $b_i$ and $c_i$, the two composites are $b_i$ and $c_i$. When $b_i=c_i$ all three hold; when $b_i\ne c_i$ the intersection is empty while the image of the composite is not, and all three fail.

Of the $25$ pairs on one axis, $9+4=13$ commute, so $13^3=2197$ of the $125^2=15625$ pairs commute. Whether or not a pair commutes, $P\star P=P$ and $P\star Q\star P=P\star Q$ always hold. Semigroup theory calls a semigroup with these two properties a left regular band (`Literature`; K. S. Brown, “Semigroups, Rings, and Markov Chains,” *J. Theoret. Probab.* **13**(3), 871–938, 2000, [10.1023/A:1007822931408](https://doi.org/10.1023/A:1007822931408)).
:::

The puzzle of the parallel planes is now solved. The empty set is not among the $125$ images, so no word can stand for the conjunction of two contradictory assertions. Composition then gives priority to the left, axis by axis: the left assertion decides every axis it pins, and the right one is heard only on the axes the left leaves free. Hence $P\star Q=P$ exactly when $Q$ keeps every axis that $P$ keeps, as happens for the parallel planes. If the right assertion pins some further axis, the result is a third assertion: $1030=(16,6)$ asserts $x_1=2$ and $x_2=1$, while $1280\star1030=1028=(16,4)$ asserts $x_1=0$ and $x_2=1$. For full Boolean operations, all the assertions involved should share at least one point.

## The Eight Assertions Through the Origin {#sec-om-appd-boolean-kernel}

The simplest common point is the origin. Idempotent assertions passing through it have $b=0$, leaving three switches, one per axis, each set to keep or to crush. There are eight:

$$
\mathcal B_8=\{(a,0):a_i\in\{0,1\}\}=\{0,64,256,320,1024,1088,1280,1344\}.
$$

Let $\operatorname{supp}(a,0)=\{i:a_i=1\}$ be the set of axes kept, and define

$$
P\land Q=P\star Q,\qquad \neg(a,0)=(a\oplus21,0),\qquad P\lor Q=\neg(\neg P\star\neg Q).
$$

Since $21=(1,1,1)$, the operation $a\oplus21$ flips all three switches at once.

::: {.remark #rem-om-appd-boolean-kernel title="The Boolean Algebra of Coordinate Switches and the Three-Axis Kernel (Manual Derivation)"}
Let $K$ be a nonzero commutative ring and $\mathcal I$ any index set, with $\star$ defined coordinatewise on $K^{\mathcal I}\times K^{\mathcal I}$. For $S\subseteq\mathcal I$ let $1_S$ be $1$ on $S$ and $0$ elsewhere, and write $\beta(S)=(1_S,0)$. For elements of the form $(a,0)$ put $\neg(a,0)=(1-a,0)$. Then $\beta$ is injective, $\beta(\mathcal I)$ is the identity for $\star$, and for all $S,T\subseteq\mathcal I$,

$$
\beta(S)\star\beta(T)=\beta(S\cap T),\qquad
\neg\beta(S)=\beta(\mathcal I\setminus S),\qquad
\neg\bigl(\neg\beta(S)\star\neg\beta(T)\bigr)=\beta(S\cup T).
$$

Under these three operations the range of $\beta$ is therefore a Boolean algebra isomorphic to the power set of $\mathcal I$, with bottom $\beta(\varnothing)$ and top $\beta(\mathcal I)$. The images of its elements satisfy

$$
\operatorname{im}\beta(S\cap T)=\operatorname{im}\beta(S)\cap\operatorname{im}\beta(T),\qquad
\operatorname{im}\beta(S\cup T)=\operatorname{im}\beta(S)+\operatorname{im}\beta(T),
$$

where $+$ is the sum of submodules of $K^{\mathcal I}$. The union $\operatorname{im}\beta(S)\cup\operatorname{im}\beta(T)$ equals this sum if and only if $S\subseteq T$ or $T\subseteq S$.

**Argument.** Since $1\ne0$, the set $S$ can be read back from $1_S$, so $\beta$ is injective. Coordinate by coordinate, $1_S1_T$ is $1$ only where both factors are $1$, and $1-1_S$ exchanges $0$ and $1$; the translation part is always $0$. This gives the first two equations, and the third is De Morgan's law for sets. As $1_{\mathcal I}$ is $1$ everywhere, $\beta(\mathcal I)$ is the identity.

We have $\operatorname{im}\beta(S)=\{x:x_i=0\text{ for all }i\notin S\}$. Imposing the vanishing conditions for both $S$ and $T$ means vanishing outside $S\cap T$, which is the equation for intersections. A sum of elements of the two images vanishes outside $S\cup T$. Conversely, if $x$ vanishes outside $S\cup T$, then $x=1_Sx+1_{T\setminus S}x$ splits it into one element of each image, which is the equation for sums. If $S\subseteq T$ or $T\subseteq S$, the sum is simply the larger image. If neither holds, choose $i\in S\setminus T$ and $j\in T\setminus S$; the vector with $1$ in these two coordinates and $0$ elsewhere lies in the sum but in neither image.

**The three-axis kernel.** Take $K=\mathbb F_4$ and let $\mathcal I$ be the three coordinate axes. Then $1-a=a\oplus21$, the range of $\beta$ is $\mathcal B_8$, and $\operatorname{supp}$ is the inverse of $\beta$. The bottom is $0$ and the top is $1344$, with $P\land\neg P=0$ and $P\lor\neg P=1344$ for every $P\in\mathcal B_8$. For all $P,Q\in\mathcal B_8$,

$$
\operatorname{im}(P\land Q)=\operatorname{im}P\cap\operatorname{im}Q,\qquad
\operatorname{im}(P\lor Q)=\operatorname{im}P+\operatorname{im}Q.
$$
:::

::: {.example #ex-om-appd-boolean-hand-check title="Two Axes: The Plane They Span and Their Union (Manual Derivation / NUM)"}
Take $P=64=(1,0)$ and $Q=256=(4,0)$, whose images are the first and second coordinate axes:

$$
\operatorname{im}64=\{0,1,2,3\},\qquad \operatorname{im}256=\{0,4,8,12\}.
$$

The conjunction is $64\star256=0$, with image $\{0\}$. For the disjunction, follow the definition: $\neg64=1280$, $\neg256=1088$, $1280\star1088=1024$, and one more negation gives $320=(5,0)$. Its image is the whole coordinate plane $\{0,1,\dots,15\}$, with $16$ points, whereas the union of the two axes has only $4+4-1=7$. The point $5=(1,1,0)$ lies in the sum but on neither axis.

Supports with an axis in common behave the same way. $320\star1088=(5\odot_4 17,0)=64$, so the two coordinate planes meet in the first axis; $320\lor1088=1344$, so together they span the whole space.

Of the $64$ ordered pairs, $27$ have disjoint supports, and for these the sum is direct. The union of the images equals $\operatorname{im}(P\lor Q)$ for $46$ pairs, exactly those with comparable supports, counted by $2\cdot27-8$.
:::

Excluded middle therefore needs a careful reading. $P\lor\neg P=1344$ says that the two sets of axes together span the space. It does not say that every point lies in one image or the other. With $P=64$, $\operatorname{im}P$ has $4$ points and $\operatorname{im}\neg P$ has $16$; they share the origin, so their union has only $19$, and the point $5$ is in neither. If the question is whether a point $x$ belongs to $\operatorname{im}P$, a single step decides it for all $125$ assertions, but the points that fail the test never form the image of an assertion: images have $1$, $4$, $16$, or $64$ points, their complements $63$, $60$, $48$, or $0$. The bottom element is also worth noting: “false” in $\mathcal B_8$ is the assertion satisfied only by the origin, and its image is not empty.

::: {.example #ex-om-appd-sixty-four-kernels title="Every Point Has Its Own Eight-Element Kernel (Manual Derivation)"}
The origin is not special. For any $c\in\mathbb F_4^3$ let

$$
\mathcal B(c)=\{P\in\mathcal E_{125}:c\in\operatorname{im}P\}.
$$

Each axis can carry only the identity or the constant $c_i$, so $\mathcal B(c)$ also has eight elements, and they commute pairwise. Conjugation by the shift $x\mapsto x\oplus c$ makes it isomorphic to $\mathcal B_8=\mathcal B(0)$, with bottom $c$ and the same top $1344$. For example, $42,104,1282,1344$ all lie in $\mathcal B(42)$, where $104$ and $1282$ are complements of each other.

Every family of pairwise commuting assertions is contained in some $\mathcal B(c)$: the constants appearing on any one axis must agree, so take that value as $c_i$, and choose $c_i$ freely on an axis with no constants. The maximal commuting subsets of $\mathcal E_{125}$ are therefore exactly these $64$ eight-element Boolean algebras. Outside a single kernel there is no common “false”: $42$ and $21$ are two different single points, and no assertion has an image contained in both $\{42\}$ and $\{21\}$.
:::

This gives an accurate picture of classical logic inside the model. The $125$ assertions taken together do not form a Boolean algebra: the size of a finite Boolean algebra is a power of $2$, which $125$ is not, and, ordered by inclusion of images, these assertions have no least element. Fix a point, and the eight assertions passing through it obey the full Boolean calculus, with complements, distributivity, and $P\lor\neg P=1344$. $\mathcal B_8$ is the copy obtained by fixing the origin.

## Four-Valued Axes and the Eight Fixed Points of $\kappa_6$ {#sec-om-appd-kappa-fixed-points}

The negation above acts on the upper six bits, where each axis has just the switch positions $0$ and $1$. Each axis of the lower six bits has four states, with room for a finer negation. Write the two bits of an axis as $(g_i,p_i)$, with value $2g_i+p_i$, and let $\kappa_6$ act on each axis by

$$
(g_i,p_i)\longmapsto(1-p_i,\;1-g_i).
$$

It flips both bits and then swaps them. So `00` and `11` are exchanged; `01` flips to `10` and swaps back to `01`; and `10` stays put in the same way.

::: {.remark #rem-om-appd-kappa-fixed-points title="The Axiswise De Morgan Involution and Its Fixed Points (Manual Derivation)"}
Let $\mathcal I$ be any index set. On $(\{0,1\}^2)^{\mathcal I}$ define $\kappa(g,p)=(1-p,\;1-g)$ on each axis, and let $\sqcap$, $\sqcup$, and $\le$ be bitwise AND, bitwise OR, and the bitwise order. Then:

1. $\kappa\circ\kappa$ is the identity, and $x\le y$ if and only if $\kappa(y)\le\kappa(x)$;
2. $\kappa(x\sqcap y)=\kappa(x)\sqcup\kappa(y)$ and $\kappa(x\sqcup y)=\kappa(x)\sqcap\kappa(y)$;
3. $\kappa(x)=x$ if and only if $g_i\ne p_i$ on every axis, and every bit of $x\sqcup\kappa(x)$ is $1$ if and only if $g_i=p_i$ on every axis. If $\mathcal I$ is finite, there are $2^{\lvert\mathcal I\rvert}$ elements of each kind.

**Argument.** One axis is enough. First, $\kappa(\kappa(g,p))=(1-(1-g),\;1-(1-p))=(g,p)$. Flipping bits reverses the order and exchanges AND with OR; swapping the two bits of an axis in the same way on both sides preserves the order and both operations. As $\kappa$ is the composite of the two, we get $x\le y\Rightarrow\kappa(y)\le\kappa(x)$ and part 2. Applying $\kappa$ once more gives the reverse implication.

Both components of $(g,p)=(1-p,1-g)$ are equivalent to $g+p=1$, which in $\{0,1\}$ means $g\ne p$; the solutions are `01` and `10`. On the other hand, both bits of $(g,p)\sqcup(1-p,1-g)$ are $1$ exactly when “$g=1$ or $p=0$” and “$p=1$ or $g=0$” hold together, that is, when $g=p$; the solutions are `00` and `11`. Each case has two solutions per axis, chosen independently, and the counts follow.

**Three axes.** $\kappa_6$ is the case $\lvert\mathcal I\rvert=3$. Letting each axis take the value $1$ or $2$ gives all $2^3=8$ of its fixed points:

$$
\operatorname{Fix}(\kappa_6)=\{21,22,25,26,37,38,41,42\}.
$$
:::

All three axes of $42=(2,2,2)$ are `10`, and all three of $21=(1,1,1)$ are `01`. Both are fixed points; the other six words mix the two states. Choosing $42$ as the throat is a modeling convention of Appendix D, and $\kappa_6$ itself does not single out any of the eight.

Why swap after flipping? Belnap's four-valued logic offers a natural reading. Record two things separately: $g=1$ means “someone has told us it is true,” and $p=1$ means “no one has told us it is false.” The four states then have names.

| State $(g,p)$ | Told true | Told false | Reading | After negation |
| :---: | :---: | :---: | :--- | :---: |
| `00` | No | Yes | False | `11` |
| `01` | No | No | Neither | `01` |
| `10` | Yes | Yes | Both | `10` |
| `11` | Yes | No | True | `00` |

Negation should exchange the “told true” and “told false” columns. In terms of $(g,p)$, the new $g$ is the old “told false,” which is $1-p$, and the new $p$ is “not told that the original is true,” which is $1-g$. This is exactly the single-axis formula for $\kappa_6$.

::: {.example #ex-om-appd-demorgan-words title="De Morgan's Laws on Six-Bit Words and the Failure of Noncontradiction (Manual Derivation / NUM)"}
Use $\sqcap$ and $\sqcup$ for bitwise AND and bitwise OR on six-bit words. Part 2 of [@rem-om-appd-kappa-fixed-points] then gives, for all six-bit words $x,y$,

$$
\kappa_6(x\sqcap y)=\kappa_6(x)\sqcup \kappa_6(y),\qquad
\kappa_6(x\sqcup y)=\kappa_6(x)\sqcap \kappa_6(y).
$$

Six-bit words thus form the product of three copies of the four-valued lattice, with $\kappa_6$ as its De Morgan negation. It is not a Boolean complement:

$$
42\sqcap \kappa_6(42)=42\ne0,\qquad 42\sqcup \kappa_6(42)=42\ne63.
$$

The equation $x\sqcup \kappa_6(x)=63$ requires every axis to be `00` or `11`, so it holds for exactly the eight words $\{0,3,12,15,48,51,60,63\}$. Eight words obey excluded middle, another eight are fixed by negation, and the remaining $48$ take classical values on some axes and fixed states on others.
:::

::: {.remark #rem-om-appd-paraconsistent-reading title="The Status of the Paraconsistent Reading (MODEL and Literature)"}
“$42$ is an assertion that is both true and false” is an interpretation (`MODEL`); [@rem-om-appd-kappa-fixed-points] concerns only the involution, De Morgan's laws, and the fixed points. Even the name “both” depends on a convention. Let $g=1$ mean “no one has told us it is false” and $p=1$ mean “someone has told us it is true” instead: the formula for negation is unchanged, but $42$ now reads as neither true nor false, and $21$ becomes the word that is both (`manual derivation`).

On a single axis, consequence semantics is classical literature (`Literature`). Designate the “told true” states `10` and `11`, and require the conclusion to be designated whenever the premises are. This is the four-valued semantics of first-degree entailment; see J. M. Dunn (“Intuitive Semantics for First-Degree Entailments and ‘Coupled Trees’,” *Philos. Stud.* **29**, 149–168, 1976, [10.1007/BF00373152](https://doi.org/10.1007/BF00373152)) and N. D. Belnap Jr. (“A Useful Four-Valued Logic,” in *Modern Uses of Multiple-Valued Logic*, Reidel, 5–37, 1977, [10.1007/978-94-010-1161-7_2](https://doi.org/10.1007/978-94-010-1161-7_2)). A contradiction does not entail everything: when $A$ is `10`, both $A$ and $\neg A$ are designated, while another proposition $B$ may be `00`. Dropping `01` leaves the three-valued semantics of G. Priest's Logic of Paradox (“The Logic of Paradox,” *J. Philos. Logic* **8**(1), 219–241, 1979, [10.1007/BF00258428](https://doi.org/10.1007/BF00258428)).

What is missing is a single system containing both negations. $\neg$ acts on projection switches in the upper six bits, $\kappa_6$ acts on states in the lower six, and their domains differ. Which consequence relation could respect the Boolean operations of $\mathcal B_8$, the composition $\star$, and the negation $\kappa_6$ all at once is listed among the [open problems of the overview](appendix-d.md#sec-om-appd-open).
:::

## Where the Model Stops {#sec-om-appd-logic-boundary}

$\mathbb F_4^3$ has far more lines and planes than the coordinate directions supply. There are $(64-1)/(4-1)=21$ lines through the origin, each with $16$ parallel translates, for $336$ lines in all; there are also $21$ planes through the origin, each with $4$ parallel translates, for $84$.

::: {.example #ex-om-appd-oblique-flats title="Oblique Subspaces and the Failure of Distributivity (Manual Derivation / NUM)"}
Lines in coordinate directions number $3\times16=48$, and planes in coordinate-plane directions $3\times4=12$. The remaining $288$ lines and $72$ planes are not images of assertions in $\mathcal E_{125}$. Allowing all $4096$ operations of $\mathcal M_{4096}$ does not help: on each axis a nonzero multiplier has the whole axis as image and the zero multiplier has a single point, so every operation has an axis-parallel image, and the same $125$ sets result.

The oblique line $D=\{(t,t,0):t\in\mathbb F_4\}=\{0,5,10,15\}$ shows what is lost. Let $X=\operatorname{im}64$ and $Y=\operatorname{im}256$ be the first two coordinate axes. Then

$$
D\cap(X+Y)=D,\qquad (D\cap X)+(D\cap Y)=\{0\}.
$$

Once the oblique line is admitted, intersection and sum no longer distribute, and the Boolean calculus breaks down. Linear subspaces still form a modular lattice, but one with no orthocomplement, so the orthomodular structure of quantum logic does not carry over either; the reason is given in [D.7 of the overview](appendix-d.md#sec-om-appd-open) (`Literature`). The eight-element kernel obeys classical logic precisely because it uses only independent coordinate switches.
:::

::: {.remark #rem-om-appd-logic-literature title="Attribution and Layers of Evidence"}
The statements on this page about idempotents, images, the Boolean kernel, and the involution, together with the counts and equivalences throughout, are `manual derivation`; the finite cases can also be checked exhaustively as `NUM`. For logic as an algebraic calculus of classes, see G. Boole (*An Investigation of the Laws of Thought*, 1854, [10.5962/bhl.title.29413](https://doi.org/10.5962/bhl.title.29413)). The representation of Boolean algebras by fields of sets is due to M. H. Stone (“The Theory of Representations for Boolean Algebras,” *Trans. Amer. Math. Soc.* **40**(1), 37–111, 1936, [10.1090/S0002-9947-1936-1501865-8](https://doi.org/10.1090/S0002-9947-1936-1501865-8)). That $\mathcal B_8$ is isomorphic to the power set of a three-element set is a direct finite computation and does not need Stone's theorem. The separation axiom, which restricts comprehension and so avoids Russell's paradox, is due to E. Zermelo (“Untersuchungen über die Grundlagen der Mengenlehre. I,” *Math. Ann.* **65**, 261–281, 1908, [10.1007/BF01449999](https://doi.org/10.1007/BF01449999)).

“Replacing set containers by idempotent operations” is a `MODEL` reading. Its mathematical content on this page is the bijection between $125$ axis-parallel subspaces and $125$ operations. It provides no representation of arbitrary subsets, power sets, or infinite sets of ZFC.
:::

What the logic-and-sets pillar promises inside this finite model is therefore definite: axis-parallel assertions can be executed directly, equality of extensions can be decided word by word, and every chosen point carries its own eight-element classical logic. Realizing intersections and sums of oblique subspaces by composing words, a consequence relation compatible with both negations, and power objects on the side of the payload-carrying coalgebras all remain among the open problems of the [Appendix D overview](appendix-d.md#sec-om-appd-open). The next page puts a different algebra on the same twelve-bit codes and enters arithmetic through the [Chinese remainder ring modulo 2730](appendix-d-crt-2730-and-limb-streams.md).
