# General axes and norm-five Hopf collisions {#ou-general-axis-norm-five}

When does one directed reading first hide distinct norm-five words? The [coordinate-axis tail classification](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers) answers this for the $i$ axis. For a primitive integral axis, its squared length determines whether the stabilizer is trivial, the shortest positive stabilizing length, and the number of collisions at each fixed depth. The vector itself enters the construction of the stabilizing word. The arithmetic quantity governing word length is a prime-ideal period with a condition modulo two; the ordinary ideal class order can be too small by a factor of two.

`MODEL` Fix a nonzero primitive vector $v=(v_1,v_2,v_3)\in\mathbb Z^3$, also written as the pure quaternion $v_1i+v_2j+v_3k$. The alphabet is

$$
\mathcal B=\{1\pm2i,1\pm2j,1\pm2k\}.
$$

A reduced word $A=b_1\cdots b_n$ has no adjacent conjugate letters, norm $N(A)=A\bar A=5^n$, and reading

$$
H_v(A)=\frac{Av\bar A}{5^n}.
$$

This is a directed vector of length $|v|$; division by the known $|v|$ gives a unit direction. The rightmost factor acts first. Write $\Gamma$ for the group of these rotations and $K_v$ for its subgroup fixing $v$. The classification and proofs below are `ARGUED`; finite integer checks are `CERT`. The general-axis classification is not asserted to be Lean verified.

## Collision depths from the squared axis length {#ou-general-axis-classification}

`ARGUED` Write $D=|v|^2=5^eD'$, where $e\ge0$ and $5\nmid D'$. Then

$$
K_v\ne\{1\}
\quad\Longleftrightarrow\quad
e=2h\ \text{is even and }-D'\text{ is a nonzero square modulo five}.
$$

If the condition fails, distinct words have distinct direction readings, even when their lengths differ. If it holds, $K_v$ is infinite cyclic. Put $\tau=\sqrt{-D'}$ and $\mathcal O=\mathbb Z[\tau]$, and choose one split prime ideal $\mathfrak p$ above five. Define

$$
m=\min\{r\ge1:\mathfrak p^r=(\alpha),\quad
\alpha\in\mathcal O,\quad\alpha\equiv1\pmod{2\mathcal O}\}.
$$

This minimum exists and is unchanged on replacing $\mathfrak p$ by its conjugate. For $\alpha=s'+t\tau$, the integer $s'$ is odd, $t$ is nonzero and even, and $5\nmid s't$. A primitive integral spinor for a shortest nonidentity stabilizing rotation is

$$
Q=5^h s'+tv,\qquad N(Q)=5^{2h+m}.
$$

Its rotation $g$ generates $K_v$. For every integer $k\ge1$, the reduced lengths of $g^{\pm k}$ are exactly $2h+km$, and these are all nonidentity stabilizing rotations. In a cyclically reduced free-group normal form

$$
g=u w u^{-1},\qquad c=|u|,\qquad \ell=|w|,
$$

where $w$ is nonempty and cyclically reduced, the exact arithmetic bridge is $c=h$ and $\ell=m$.

For each $n\ge1$, let $M_n=6\cdot5^{n-1}$ and put

$$
a_0=1,\qquad a_d=4\cdot5^{d-1}\ (d\ge1),\qquad
C_n=\sum_{\substack{1\le j\le n-h\\m\mid2j}}a_{n-h-j}.
$$

An empty sum is zero. Every direction fiber at fixed depth $n$ has at most two words. The numbers of double fibers, singleton fibers, and distinct directions are respectively $C_n$, $M_n-2C_n$, and $M_n-C_n$. The first **equal-depth** collision occurs at

$$
n_{\mathrm{first}}=h+\frac{m}{\gcd(m,2)}.
$$

Depth zero contains just the empty word. For a trivial stabilizer, take $C_n=0$ at every depth. Under a uniform word prior, the optimal success probability from the direction alone is $1-C_n/M_n$, the exact error probability is $C_n/M_n$, and the probability of entering a double fiber is $2C_n/M_n$.

The proof answers three questions in order: why spinors with the prescribed parity correspond exactly to reduced words; why ideal powers with the condition modulo two exhaust the stabilizing spinors; and why their word lengths give these counts.

## Six kernels modulo five and complete right factorization {#ou-general-axis-six-kernels}

`ARGUED` Over $\mathbb F_5$, use

$$
i\longmapsto\begin{pmatrix}2&0\\0&-2\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad k\longmapsto ij.
$$

These matrices satisfy the quaternion relations, and the images of $1,i,j,k$ are linearly independent. They therefore identify the quaternion algebra with $M_2(\mathbb F_5)$, with determinant equal to quaternion norm. Each letter has rank one. The difference of distinct letters has norm $8$ or $16$, invertible modulo five, so they cannot have the same kernel. Their six kernels exhaust the six lines of $\mathbb P^1(\mathbb F_5)$.

For each letter $b$, the identity $b\bar b=5$ gives $\operatorname{im}(b)=\ker(\bar b)$. A product of two letter matrices is zero precisely when the letters are conjugate. Rank-one matrix multiplication now shows that every nonempty reduced product is nonzero modulo five; its image is the image of its first letter and its kernel is the kernel of its last letter. Thus reduced words are primitive modulo five, and that kernel uniquely determines the last letter.

Conversely, let $q$ be an integral quaternion with odd scalar coordinate, even vector coordinates, $N(q)=5^L$ for $L>0$, and $q\not\equiv0\pmod5$. Its matrix modulo five has rank one, so there is a unique letter $b$ with $\ker(q)=\ker(b)$. Since $\operatorname{im}(\bar b)=\ker(b)$,

$$
q'=\frac{q\bar b}{5}\in\mathbb Z^4,\qquad
q=q'b,\qquad N(q')=5^{L-1}.
$$

Modulo two, $5\equiv1$ and $b\equiv1$, so $q'$ again has odd scalar and even vector coordinates. If all its coordinates were divisible by five, the same would hold for $q=q'b$, a contradiction. Its norm is a power of five, excluding any other common prime factor, so primitivity persists.

Exactly $L$ divisions reach a norm-one endpoint of the same parity, necessarily $\pm1$, giving $q=\pm b_1\cdots b_L$. Adjacent letters cannot be conjugate, as that would make the spinor at that stage divisible by five. Each last letter is unique, so the factorization is unique, with only the total spin sign invisible to rotations.

Finally, no nonempty reduced word represents the identity rotation: an integral scalar of norm $5^L$ would require even $L$ and scalar $\pm5^{L/2}$, contradicting primitivity modulo five. Primitive integral spinors for the same rotation differ only by sign. Applying this to the reduced relative word proves that $\Gamma$ is free on the three generators. In particular, the norm exponent of every spinor with the stated norm, parity, and primitivity is its word length.

## Why stabilization forces even valuation and splitting {#ou-general-axis-necessity}

`ARGUED` Fixing the directed axis is equivalent to $qv=vq$. The cross-product term in quaternion multiplication makes the vector part of $q$ parallel to $v$, so the primitive spinor of a nonidentity stabilizing word has the form $q=s+tv$. Bezout's identity for the coprime coordinates of $v$ gives $t\in\mathbb Z$. At least one coordinate is odd, so $t$ is even and $s$ is odd. The case $t=0$ gives only the identity rotation. If $5\mid t$, the norm being divisible by five forces $5\mid s$, contradicting primitivity modulo five. Thus $5\nmid t$.

Let $r=v_5(s)$. Positivity and $|t|\ge2$ give

$$
5^L=s^2+t^2 5^eD'>5^e,\qquad L>e.
$$

If $2r<e$, the valuation of the right side is $2r$; if $2r>e$, it is $e$. Both contradict $L>e$. Hence $e=2h$ and $r=h$. Divide by $5^{2h}$ and put $s'=s/5^h$ to obtain

$$
(s')^2+D't^2=5^{L-2h},\qquad 5\nmid s't.
$$

Reduction modulo five gives the splitting condition. The argument includes $e=0$, when $h=r=0$.

## The period modulo two in a quadratic order {#ou-general-axis-parity-order}

`ARGUED` Assume now the even-valuation and splitting conditions. The order $\mathcal O=\mathbb Z[\tau]$ need not be maximal; its discriminant is $-4D'$, coprime to five. For $r_0^2\equiv-D'\pmod5$,

$$
\mathfrak p=(5,\tau-r_0),\qquad
\bar{\mathfrak p}=(5,\tau+r_0),\qquad
(5)=\mathfrak p\bar{\mathfrak p}.
$$

These ideals are coprime and invertible, each of index five; locally $\mathcal O\otimes\mathbb Z_5\simeq\mathbb Z_5\times\mathbb Z_5$. We use primes coprime to the discriminant, without requiring unique factorization for all ideals of a nonmaximal order.

The proper invertible ideal class group of an imaginary quadratic order is finite, so some $\mathfrak p^r$ is principal, say $(\beta)$. Since this ideal is contained in $\mathcal O$, its generator belongs to $\mathcal O$, and its index is $N(\beta)=5^r$. This odd norm makes $\beta$ a unit in the finite ring $\mathcal O/2\mathcal O$. Raising it to its multiplicative order there gives a generator congruent to one. This proves existence of $m$. For the class-group finiteness used here, see the proper ideal classes of quadratic orders in Cox, [*Primes of the Form $x^2+ny^2$*, Chapter 7](https://doi.org/10.1002/9781118400722).

Let $E$ consist of zero and the positive exponents satisfying the generator condition. It is closed under addition. If $a\ge b$ belong to $E$, choose $\alpha_a\equiv\alpha_b\equiv1\pmod{2\mathcal O}$. Then

$$
\left(\frac{\alpha_a}{\alpha_b}\right)=\mathfrak p^{a-b}\subseteq\mathcal O.
$$

Consequently the quotient itself lies in $\mathcal O$, and reducing $\alpha_a=(\alpha_a/\alpha_b)\alpha_b$ modulo two shows that the quotient is still one. Thus $E$ is closed under nonnegative differences. Euclidean division gives $E=m\mathbb Z_{\ge0}$. Conjugation gives the same period on the other split branch. No nonintegral fraction is being reduced modulo two.

We must also exhaust all stabilizing spinors. If $\beta=s'+t\tau$ has norm $5^r$, its principal ideal is the unit ideal locally away from five, since $\mathcal O/(\beta)$ has order $5^r$. At five, its two valuations are nonnegative and sum to $r$; primitivity modulo five excludes both being positive. Therefore $(\beta)$ is exactly $\mathfrak p^r$ or $\bar{\mathfrak p}^{\,r}$. This confines the argument to invertible ideals even when $\mathcal O$ is nonmaximal.

Conversely, $\alpha_k=\alpha^k=s'_k+t_k\tau$ has norm $5^{km}$, is one modulo two, and vanishes at exactly one of the two split roots modulo five. The roots are opposite and nonzero, so $5\nmid s'_kt_k$. Thus

$$
Q_k=5^h s'_k+t_kv
$$

has odd scalar and even vector coordinates, is primitive modulo five, and has norm $5^{2h+km}$. The six-kernel factorization supplies an actual stabilizing word. Also $t_k\ne0$, since a scalar would have both split prime factors in its principal ideal.

Two generators of the same ideal differ by a unit. The solutions of $N(a+b\tau)=1$ are $\pm1$, together with $\pm\tau$ when $D'=1$; the latter two are not one modulo two. Normalized generators therefore differ only by sign. All nonidentity stabilizing rotations are given by the $Q_k$ and their conjugates, with exactly two rotations for each positive index $k$.

## Reading the cyclic core from primitive lengths of powers {#ou-general-axis-length-bridge}

`ARGUED` Rotations fixing the same directed axis commute. On the Cayley tree of a free group, a nonidentity element has a unique translation axis. Any commuting element preserves this axis and its orientation and acts on it by an integral translation. Restriction is injective because the free vertex action allows no nonidentity element to fix a vertex. A subgroup of the integral translations is cyclic. Thus the nontrivial $K_v$ above is infinite cyclic.

Embed the quadratic field in the quaternion algebra by $\tau\mapsto v/5^h$. Then $Q=5^h\alpha$, and for every $k\ge1$,

$$
Q^k=5^{h(k-1)}Q_k,\qquad
N(Q_k)=5^{2h+km}.
$$

Because $Q_k$ is primitive modulo five, the common factor removed here is exactly $5^{h(k-1)}$, with no further hidden cancellation. The six-kernel factorization gives $|g^k|=2h+km$.

By the exhaustion in the preceding section, $g$ has the least length of any nonidentity stabilizing rotation. It must generate $K_v$: a nontrivial proper power $f^r$ with $|r|>1$ is longer than $f$, since a cyclically reduced form $f=u_0w_0u_0^{-1}$ gives $|f^r|=2|u_0|+|r||w_0|$. Finally, writing $g=u w u^{-1}$, for every $k\ge1$ we have

$$
|g^k|=2c+k\ell=2h+km.
$$

Comparison at $k=1,2$ gives $\ell=m$ and $c=h$. The prefix length follows from exact primitive cancellation in all powers, rather than from a guess based on one shortest word.

## Why these are exactly the double fibers at each depth {#ou-general-axis-fiber-count}

`ARGUED` The equality $H_v(A)=H_v(B)$ holds precisely when $B^{-1}A\in K_v$, or $AK_v=BK_v$. After inversion, fibers are the orbits $K_vA^{-1}$ under left multiplication. The Schreier graph traversed by right multiplication of letters is the quotient of the Cayley tree by $\langle g\rangle$: its cyclic core has $m$ edges, the initial vertex is $h$ edges from the core, and all remaining components are hanging trees. When $m=1$ the core is a loop; when $m=2$ it consists of two parallel edges. Both have two cyclic directions.

In the covering tree, let $o$ be the initial vertex and $z$ its projection onto the translation axis of $g$. If distinct vertices $x,g^k x$ lie on the same sphere of radius $n$, the tree's equal-distance condition forces their projections onto the axis to lie on opposite sides of $z$, each at some integral distance $j>0$. Their translation distance is $|k|m=2j$. If their distance from the axis is $d$, then

$$
n=h+j+d,\qquad m\mid2j.
$$

Conversely, each such $j,d$ supplies a pair: at the point $j$ steps in the positive axial direction from $z$, choose a vertex at distance $d$ from the axis, then translate it by $-2j/m$ periods. There is one choice for $d=0$. For $d\ge1$ there are four nonaxial first edges and five choices at each later step, giving exactly $a_d$ choices.

There is no third representative at the same depth. In a single orbit, axial projection coordinates form an arithmetic progression of step $m$. At nonzero coordinate $t$, the distance to $o$ is $h+d+|t|$, admitting at most two coordinates at a prescribed distance. A vertex projecting exactly to $z$ has distance at most $h+d$, whereas every other orbit representative has distance strictly greater than $h+d$. This also excludes a third path when a hanging branch overlaps the initial path. Summing over $j$ gives $C_n$, and the least admissible positive $j$ is $m/\gcd(m,2)$.

If instead words of length **at most** $N$ are allowed, the first collision budget is $h+\lceil m/2\rceil$. Necessity follows because a relative word has length at least $2h+m$ and at most $2N$; sufficiency follows by splitting a shortest stabilizing word as $FG$ and comparing $F^{-1}$ with $G$. This differs from first collision at a fixed depth, especially when $m$ is odd.

## Axes that can be checked by hand {#ou-general-axis-examples}

In the table, $L_{\min}=2h+m$ is the shortest nonidentity stabilizing word length and $n_{\mathrm{first}}$ is the first equal-depth collision. Here $\tau^2=-D'$, and $\alpha$ selects one split branch.

| $v$ | $D$ | $(h,m)$ | $\alpha$ | $L_{\min}$ | $n_{\mathrm{first}}$ |
| --- | --- | --- | --- | --- | --- |
| $(1,0,0)$ | $1$ | $(0,1)$ | $1+2\tau$ | $1$ | $1$ |
| $(0,3,4)$ | $25$ | $(1,1)$ | $1+2\tau$ | $3$ | $2$ |
| $(1,1,2)$ | $6$ | $(0,2)$ | $1+2\tau$ | $2$ | $1$ |
| $(1,2,2)$ | $9$ | $(0,4)$ | $7+8\tau$ | $4$ | $2$ |
| $(1,1,3)$ | $11$ | $(0,3)$ | $9+2\tau$ | $3$ | $3$ |
| $(1,2,3)$ | $14$ | $(0,4)$ | $11+6\tau$ | $4$ | $2$ |

For the $i$ axis, $C_n=\sum_{d=0}^{n-1}a_d=5^{n-1}$ recovers the original classification. For $(0,3,4)$,

$$
5+6j+8k=(1-2i)(1-2j)(1+2i),
$$

so the cyclic core and prefix each have length one, giving $C_1=0$, $C_2=1$, and $C_3=5$. For $(1,1,2)$, the product $(1+2i)(1+2j)=1+2i+2j+4k$ stabilizes the axis, whereas $s'^2+6t^2=5$ has no nonzero even $t$, proving $m=2$; here $C_1=1$, $C_2=5$, and $C_3=25$.

The condition modulo two is essential for $(1,2,2)$. In $\mathbb Z[\sqrt{-9}]$, the element $4+\tau$ has norm $25$, so the ordinary ideal class order is two, but this element is not one modulo two. Its square is $7+8\tau$, of norm $625$. There is no normalized solution of norm $5^r$ for $r=1,2,3$: $t$ must be nonzero and even, so $9t^2>5^r$ excludes the first two levels; at the third only $t=\pm2$ is possible, leaving $s'^2=89$. Thus $m=4$. A colliding pair of length-two words at the first collision is

$$
A=(1+2j)(1-2k),\qquad B=(1-2k)(1+2j).
$$

Their coordinates are $(1,-4,2,-2)$ and $(1,4,2,-2)$. Direct calculation gives $H_v(A)=H_v(B)$; the relative spinor is $\bar B A=-(7+8v)$.

For $(1,1,3)$, $9^2+11\cdot2^2=125$. The first level has no solution, nor does the second since $11\cdot2^2>25$. Hence $m=3$. The equal-depth counts start with $C_1=C_2=0$, $C_3=1$, and $C_4=4$, although budget two already has a collision between different lengths. For $(1,2,3)$, $14\cdot2^2>25$ excludes the first two levels; at the third only $t=\pm2$ is possible, but $125-56=69$ is not a square. The identity $11^2+14\cdot6^2=625$ gives $m=4$. The axis $(1,1,0)$ has nonsplit $-D=-2$ modulo five, and $(1,0,2)$ has odd $e=1$; neither has collisions.

### Finite range of the integer checks {#ou-general-axis-finite-controls}

`CERT` Enumerate all reduced words at depths zero through seven for the six tabulated axes and $(1,1,0),(1,0,2)$. There are $1+6\sum_{r=0}^{6}5^r=117187$ words per axis, for $937496$ integer axis/word readings. At each depth, group by the integer numerator $Av\bar A$; floating-point arithmetic is unnecessary. The maximum fiber multiplicity is two, the double-fiber count matches the formula at every level, and both axes with trivial stabilizer have only singleton fibers.

The following pseudocode specifies the check completely. For quaternions $(s,x),(u,y)$, multiplication is $(su-x\cdot y,\;sy+ux+x\mathbin{\times}y)$, and conjugation negates the vector part. The function `expected(v,n)` uses the table's $(h,m)$ and the formula for $C_n$, with zero for the nonsplit and odd-valuation axes and for depth zero.

```text
axes = [(1,0,0),(0,3,4),(1,1,2),(1,2,2),
        (1,1,3),(1,2,3),(1,1,0),(1,0,2)]
words = [(1, empty)]
for n = 0,...,7:
    for v in axes:
        counts = integer_frequency_map(A * v * conjugate(A) for (A,last) in words)
        assert max(counts.values()) <= 2
        assert number_of_values_equal_to_2(counts) == expected(v,n)
        assert sum(counts.values()) == (1 if n == 0 else 6*5^(n-1))
    if n < 7:
        words = [(A*b,b) for (A,last) in words for b in B
                 if last is empty or b != conjugate(last)]
```

These finite controls check the parity condition, prefix offset, and counting boundaries. The preceding proof establishes the conclusions at all depths.

## One integer guard and the zero sampler {#ou-general-axis-guard-and-landau}

`MODEL / ARGUED` When double fibers exist, fix an oriented generator $g=u w u^{-1}$ and let $S$ be $u$ followed by the first letter of $w$, of length $h+1$. In the Schreier paths for inverse words, a pair of equal-depth representatives first shares the length-$h$ path and then separates along opposite directions of the cyclic core. Thus one path starts with $S$ and the other does not.

For the exact integer state $A$ retained separately, use the single fixed right-multiplication divisibility guard

$$
B_v(A)=\boldsymbol 1\left\{\frac{AS}{5^{h+1}}\in\mathbb Z^4\right\}.
$$

Primitive factorization makes this equivalent to $A^{-1}$ starting with the $h+1$ letters of $S$: each cancellation of adjacent conjugates in $AS$ extracts exactly one factor of five, while the remaining reduced product is nonzero modulo five. A double fiber has $n\ge h+1$, so the guard distinguishes its two representatives. For the $i$ axis choose $g=1-2i$, recovering the original $A(1-2i)/5$ guard. The exact state is the guard's input, and the direction identifies its fiber; the direction itself does not supply an integer state.

Fix $n\ge1$ and write $M=M_n$. Within each double fiber assign probabilities $(1\pm a\cos(\gamma\log x))/M$ to the words with guard one and zero, respectively, where $x>1$ and $0\le a\le1$. Give every singleton word probability $1/M$. Every direction's probability is independent of $\gamma,x$. Set $Y_\gamma=2B_v(A)-1$ on double fibers and zero on singletons. Then

$$
\mathbb E(Y_\gamma\mid\gamma)=\frac{2aC_n}{M}\cos(\gamma\log x),\qquad
\mathbb E(Y_\gamma^2\mid\gamma)=\frac{2C_n}{M}.
$$

Apply the [coordinate-axis fixed-base Landau argument](appendix-g-finite-clock-calibration.md#ou-norm-five-hopf-word-fibers), including its cited frozen classical RH. Counting positive zero ordinates with analytic multiplicity and keeping $n,x$ fixed gives

$$
\frac1T\sum_{0<\gamma\le T}\mathbb E(Y_\gamma\mid\gamma)
\longrightarrow-\frac{aC_n\Lambda(x)}{\pi\sqrt{x}\,M}.
$$

Here $\Lambda(x)=\log p$ when $x$ is a positive integral power of a prime $p$, and is zero at other $x>1$. For conditionally independent word draws, the variance of the observed sum divided by $T$ is at most $(2C_n/M)N(T)/T^2=O(\log T/T)$, giving the same limit in mean square. If $C_n=0$, the signed variable is identically zero. The model prescribes the word weights; arithmetic classification makes their coefficient exactly computable from $v$. This retains the geometric scope of the finite norm-five rotation model; physical clock paths and timing assumptions, and compilation into the native 64 rules, require their respective arguments.

## Sources and scope {#ou-general-axis-sources}

The six-letter tree structure belongs to the norm-prime quaternion method of Lubotzky, Phillips, and Sarnak; see [*Ramanujan graphs*](https://doi.org/10.1007/BF02126799). The norm-five factorization needed here has been proved above and uses no spectral-gap result from that paper. Proper ideal classes of quadratic orders supply existence of the period; the normalization modulo two, lengths of powers, and fixed-depth counts are proved on this page.

The [earlier ordinary ideal class order result](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-native-prime-axis-class-order) concerns the full prime shell with $p\nmid D$. Here the six-letter alphabet and odd-scalar, even-vector spinors require $m$. For the original coordinate-axis decoding see [PR #7037](https://github.com/the-omega-institute/trureturing-books/pull/7037); for the general stabilizer and graph count see the [arithmetic deduction in #6171](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7394089778). This page supplies the bridge from the ideal period to $(c,\ell)=(h,m)$ and its complete proof dependencies.
