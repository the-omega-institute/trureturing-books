# I.21 Integer Displacements That Cannot Be Laid from Null Legs: the Classification in Dimensions 7, 8 and 10 to 13 {#sec-appendix-i-21}

This page proves what [§39.20.2](ch39-s50-let-there-be-light-chiral-wave-time-observer-and-indras-net-omnipresence.md#rem-ch39-light-path-parity-dimension) of Chapter 39 states about null legs in space dimensions $d\ge7$. Sections I.21.1 to I.21.5 give every class of integer displacements that cannot be laid from null legs in space dimensions $d=7,8,10,11,12,13$, and I.21.6 treats other dimensions.

## I.21.1 The Result (computer-assisted proof) {#sec-appendix-i-21-1}

The notation is that of §39.20.2. For $v=(t;x)$ and $w=(s;y)$ put $v\cdot w=ts-\sum_ix_iy_i$ and $q(v)=v\cdot v=\Delta\tau^2$. A null leg is an integer vector $n=(n_0;y)$ with $n_0>0$ and $q(n)=0$. An integer vector is called admissible if $t>0$ and $q(v)\ge0$ is even. An admissible vector that is not a sum of null legs is called exceptional. The invertible integer matrices that preserve $q$ and the direction of time form the group $O^+$. It carries null legs to null legs, hence exceptional vectors to exceptional vectors. A class is an orbit of exceptional vectors under $O^+$.

**Result.** The number of classes in each dimension and their representatives are as follows. In these six dimensions every admissible displacement with $\Delta\tau^2\ge8$ can be laid from null legs.

| $d$ | Classes | Representatives, each followed by its $\Delta\tau^2$ |
| :-- | :-- | :-- |
| $7$ | $1$ | $(3;1^7)$: $2$ |
| $8$ | $2$ | $(3;1^7,0)$: $2$; $(6;2^8)$: $4$ |
| $10$ | $1$ | $(3;1^7,0^3)$: $2$ |
| $11$ | $3$ | $(3;1^7,0^4)$: $2$; $(4;2,1^{10})$: $2$; $(5;3,1^{10})$: $6$ |
| $12$ | $6$ | $(3;1^7,0^5)$: $2$; $(4;2,1^{10},0)$: $2$; $(4;1^{12})$: $4$; $(8;4,2^{11})$: $4$; $(5;3,1^{10},0)$: $6$; $(8;3^2,2^{10})$: $6$ |
| $13$ | $6$ | $(3;1^7,0^6)$: $2$; $(4;2,1^{10},0^2)$: $2$; $(6;2^7,1^6)$: $2$; $(4;1^{12},0)$: $4$; $(5;3,1^{10},0^2)$: $6$; $(8;4,2^{10},1^2)$: $6$ |

**Three facts used throughout.** Let $u,w$ lie in the closed future cone $t\ge|x|$. By the Cauchy–Schwarz inequality $u\cdot w\ge0$, with strict inequality if $q(u)>0$ and $w\ne0$. The reverse triangle inequality gives $\sqrt{q(u+w)}\ge\sqrt{q(u)}+\sqrt{q(w)}$, in particular $q(u+w)\ge q(u)$. Now let $v$ be admissible with $q(v)=2m>0$. If a null leg $n$ satisfies $n\cdot v\le m$, then $v-n$ is again admissible: $q(v-n)=2m-2n\cdot v\ge0$ is even, $v\ne n$, and $n-v$ is not in the future cone, since otherwise $0\le n\cdot(n-v)=-n\cdot v<0$. Conversely, if $v=n_1+\dots+n_k$, then $\sum_in_i\cdot v=2m$ and $k\ge2$, so some leg satisfies $1\le n_i\cdot v\le m$.

## I.21.2 Folding into the Region $K$ {#sec-appendix-i-21-2}

Here and in the next three sections $d$ is one of $7,8,10,11,12,13$. Take $\rho_1=(1;1^3,0^{d-3})$, and for $d\ge10$ also $\rho_2=(3;1^{\min(d,11)},0,\dots)$. Here $q(\rho_1)=-2$, and $q(\rho_2)$ is $-1$ for $d=10$ and $-2$ for $d\ge11$, so the reflection $v\mapsto v+\frac{2\,v\cdot\rho}{|q(\rho)|}\rho$ is an integer matrix. It carries $(1;0^d)$ to a vector with positive time component and therefore belongs to $O^+$. Given an admissible $v$, flip signs and reorder so that $x_1\ge\dots\ge x_d\ge0$. If some $v\cdot\rho<0$, apply the corresponding reflection, which strictly lowers the time component. The time component is always a positive integer, so after finitely many steps $v$ lies in the region

$$
K:\quad x_1\ge\dots\ge x_d\ge0,\qquad t\ge x_1+x_2+x_3,\qquad 3t\ge x_1+\dots+x_{\min(d,11)},
$$

and its time component has not increased. For $d\le9$ the last inequality follows from the others.

**The vertices of $K$.** Put $t=1$ and write $x=\sum_j\lambda_j(1^j,0^{d-j})$ with $\lambda_j\ge0$. The remaining conditions are $\sum_j\min(j,3)\lambda_j\le1$ and $\sum_j\min(j,11)\lambda_j\le3$. They define a polytope, and at each vertex at most two of the $\lambda_j$ are nonzero. If all $\lambda_j$ vanish, or a single one is nonzero and as large as possible, the vertex has the direction $(1;0^d)$, $(1;1)$, $(2;1^2)$, $(3;1^j)$ for $3\le j\le9$, $(10;3^{10})$ or $(11;3^j)$ for $11\le j\le13$; final zeros are omitted, and only $j\le d$ occurs. If exactly two are nonzero, both conditions are equalities. Since $\min(j,11)/\min(j,3)$ is less than $3$ for $j\le8$, equal to $3$ for $j=9$ and greater than $3$ for $j\ge10$, the two indices must be some $i\le8$ and some $j\ge10$, and each such pair gives exactly one vertex. So there are $13+24=37$ vertices for $d=12$ and $14+32=46$ for $d=13$. Direct substitution shows that all of them have $q\ge0$, and that $q=0$ only for $p_1=(1;1,0^{d-1})$, for $p_2=(3;1^9,0^{d-9})$ when $d\ge10$, and for $p_3=(4;2,1^{12})$ when $d=13$. Any two of these have product $2$. The cone spanned by the vertices is $K$, which therefore lies in the closed future cone.

For the vertices $f$ with $q(f)>0$ we need the following maxima, obtained by substituting them one by one. For $d\le12$, $(f\cdot p_1)^2/q(f)\le8$, $(f\cdot p_2)^2/q(f)\le9$ and $f_0^2/q(f)\le18$. For $d=13$, $(f\cdot p_2)^2/q(f)\le9$ and $f_0^2/q(f)\le32$.

## I.21.3 Two Lemmas {#sec-appendix-i-21-3}

Let $v\in K$ be an integer vector with $q(v)=2m>0$, and write $v=\sum_fc_ff+\sum_jb_jp_j$ with nonnegative coefficients. By the reverse triangle inequality $\sum_fc_f\sqrt{q(f)}\le\sqrt{2m}$. Since $v-b_jp_j$ is still in the cone, $2m=2b_j\,p_j\cdot v+q(v-b_jp_j)\ge2b_j\,p_j\cdot v$, that is, $b_j\le m/(p_j\cdot v)\le m$. Finally $2m\ge q(\sum_jb_jp_j)=4\sum_{i<j}b_ib_j$.

**Lemma 1 (a bound on time).** For $d\le12$, $t\le3m+\frac12+6\sqrt m$. For $d=13$, $t\le4m+2+8\sqrt m$.

Proof. The sum $\sum_fc_ff_0$ is at most $\sqrt{18}\sqrt{2m}=6\sqrt m$ for $d\le12$ and at most $\sqrt{32}\sqrt{2m}=8\sqrt m$ for $d=13$. For $d\le12$, under $0\le b_1,b_2\le m$ and $b_1b_2\le m/2$, the maximum of $b_1+3b_2$ is $3m+\frac12$, attained at $b_2=m$, $b_1=\frac12$. For $d=13$ let $M$ be the largest of the three $b_j$. If $M\le\sqrt{m/2}$, then $b_1+3b_2+4b_3\le8M\le8\sqrt{m/2}<4m+2$. If $M\ge\sqrt{m/2}$, the other two add up to at most $m/(2M)$, so $b_1+3b_2+4b_3\le4M+2m/M$. The right side is convex in $M$ and is at most $4m+2$ at both ends $M=\sqrt{m/2}$ and $M=m$.

**Lemma 2 (a cheap null leg).** Let $m\ge26$ if $d\le12$ and $m\ge32$ if $d=13$. Then some $p_j$ satisfies $p_j\cdot v\le m-4$.

Proof. Suppose that every $p_j\cdot v\ge g=m-3$. Then $b_j\le m/g$. For $d\le12$, $p_1\cdot v=\sum_fc_f\,f\cdot p_1+2b_2\le\sqrt8\sqrt{2m}+2m/g=4\sqrt m+2m/g$, where the last term is absent if there is no $p_2$. At $m=26$ the right side is below $22.7$, while $g=23$, and $g-4\sqrt m-2m/g$ increases for $m\ge26$, a contradiction. For $d=13$, $p_2\cdot v\le3\sqrt{2m}+2b_1+2b_3\le3\sqrt{2m}+4m/g$. At $m=32$ the right side is below $28.5$, while $g=29$, and again the difference increases, a contradiction.

## I.21.4 The Finite Check and the Induction {#sec-appendix-i-21-4}

By Lemma 1 there are only finitely many integer vectors in $K$ with $q(v)=2m$ for each $m\ge1$. For $1\le m\le25$ there are $324$, $435$, $1257$, $2127$ and $3402$ of them for $d=7,8,10,11,12$, and for $d=13$ and $1\le m\le31$ there are $14315$. Every one of them is a sum of null legs, except the representatives in the table of I.21.1. This step is checked by programs in integer arithmetic and has not been formally verified. Three independently written programs give the same lists and the same remaining vectors. Two of them write out explicit null legs for each of the other vectors, and separate programs check these sums line by line. Two further programs, which decide without using $K$ and proceed level by level in the time component, find the same classes among all admissible displacements with $t\le25$ for $d=12$ and $t\le24$ for $d=13$.

**Induction.** We show by induction on the time component that every admissible $v$ is a sum of null legs or belongs to one of the classes in the table. First fold $v$ into $K$, which does not increase the time component. If $q(v)=0$, then $v$ is itself a null leg. For $m\le25$ ($m\le31$ if $d=13$) use the check above. For larger $m$, Lemma 2 gives a null leg $p$ such that $v-p$ is admissible, has a smaller time component, and satisfies $q(v-p)=2m-2p\cdot v\ge8$. All classes in the table have $\Delta\tau^2\le6$, so by the induction hypothesis $v-p$ is a sum of null legs, and so is $v$. Hence there are no more classes than listed.

## I.21.5 The Representatives Are Exceptional and Inequivalent (`manual derivation`) {#sec-appendix-i-21-5}

**They cannot be laid.** If $v=(t;x)$ with $q(v)=2m>0$ can be laid, there is a null leg $n=(n_0;y)$ for which $k=n\cdot v$ satisfies $1\le k\le m$ and $v-n$ can be laid as well. Then $|y|=n_0$ and $y\cdot x=n_0t-k\ge n_0t-m$, while the Cauchy–Schwarz inequality $n_0t-m\le n_0|x|$ bounds $n_0$. For the values $n_0=1,2,\dots$ that it allows, the table lists the least amount needed, $n_0t-m$, and the maximum of $y\cdot x$ over integer points with $|y|=n_0$. These maxima are finite counts: raising $y_i$ from $b$ to $b+1$ adds $2b+1$ to $|y|^2$ and $x_i$ to $y\cdot x$. In rows one, two, three and eight these numbers stay the same when any number of zeros is appended. The other rows are used only without zero coordinates.

| $v$ (final zeros omitted) | Least amount needed | Maximum |
| :-- | :-- | :-- |
| $(3;1^7)$ | $2,5$ | $1,4$ |
| $(4;2,1^{10})$ | $3,7,11$ | $2,5,10$ |
| $(4;1^{12})$ | $2,6,10$ | $1,4,9$ |
| $(6;2^8)$ | $4,10,16,22,28$ | $2,8,14,20,26$ |
| $(6;2^7,1^6)$ | $5,11,17,23,29$ | $2,8,16,22,28$ |
| $(8;4,2^{11})$ | $6,14,22,30,38,46,54$ | $4,10,20,28,36,44,52$ |
| $(8;3^2,2^{10})$ | $5,13,21,29,37,45,53$ | $3,10,20,28,35,44,52$ |
| $(5;3,1^{10})$ | $2,7,12,17$ | $3,6,11,16$ |
| $(8;4,2^{10},1^2)$ | $5,13,21,29,37,45,53$ | $4,10,20,30,36,44,52$ |

In the first seven rows the maximum always falls short, so $n$ does not exist. For $(5;3,1^{10})$ only $n_0=1$ is left. There $y\cdot x\in\{0,\pm1,\pm3\}$, and only $3$ can be used. It gives $n=(1;1,0,\dots)$, and the remainder $(4;2,1^{10},0,\dots)$ cannot be laid by the second row. For $(8;4,2^{10},1^2)$ only $n_0=4$ is left. The value $29$ does not occur, and $30$ occurs only for $n=(4;2,1^{12})$, where the remainder $(4;2,1^{10},0^2)$ again cannot be laid.

**They are inequivalent.** The number $\Delta\tau^2$, the greatest common divisor of the components, and the number $N(v)$ of integer vectors $w$ with $w\cdot v=0$ and $q(w)=-1$ do not change under $O^+$. If $w=(w_0;y)$ is such a vector, then $|y|^2=w_0^2+1$ and $y\cdot x=w_0t$, hence $w_0^2q(v)\le|x|^2$. Checking the representatives one by one rules out $w_0\ne0$; zero coordinates play no part in this check, so it holds for any number of them. So $w$ can only be $\pm1$ at a zero coordinate, and $N(v)$ is twice the number of zero coordinates. Among the representatives with $\Delta\tau^2=2$ the values of $N$ are $8,0$ for $d=11$, then $10,2$ for $d=12$ and $12,4,0$ for $d=13$. Among those with $\Delta\tau^2=6$ they are $2,0$ for $d=12$ and $4,0$ for $d=13$. For $d=12$ the greatest common divisors of $(4;1^{12})$ and $(8;4,2^{11})$ are $1$ and $2$. All other pairs differ in $\Delta\tau^2$. This proves the result. For $d=7$ the single class consists of exactly the vectors with $\Delta\tau^2=2$ and all components odd. All components of $v$ are odd if and only if $v\cdot w\equiv q(w)\pmod2$ for every integer vector $w$, a property that $O^+$ preserves. Conversely, if all components of $v$ are odd and $v$ is a sum of null legs, each leg has an even positive product with $v$; when $q(v)=2$ this leaves a single leg, which is impossible.

## I.21.6 Other Dimensions (`manual derivation`) {#sec-appendix-i-21-6}

**At least four classes for every $d\ge12$.** By the table, none of $(3;1^7,0^{d-7})$, $(4;2,1^{10},0^{d-11})$, $(4;1^{12},0^{d-12})$ and $(5;3,1^{10},0^{d-11})$ can be laid. Their values of $\Delta\tau^2$ are $2,2,4,6$, and the first two have $N=2(d-7)$ and $N=2(d-11)$, so they are inequivalent. The first row also shows that $(3;1^7,0^{d-7})$ cannot be laid for any $d\ge7$. This also follows from [`not_laid_of_odd_support`](lean:D5/S3/Arith/Lattices/NullLegSums.not_laid_of_odd_support) (`LEAN ✓`): if $c$ has an odd positive time component, $q(c)\ge2$, and every space component odd or zero, then $c\cdot n\ge2$ for every null leg $n$, and no $v$ with $q(v)\ne0$ and $c\cdot v\le3$ can be laid; take $c=v=(3;1^7,0^{d-7})$, for which $c\cdot v=2$.

**Infinitely many classes for $d\ge9$ with $d\equiv1\pmod8$.** The interval $[\sqrt d,3\sqrt d)$ is longer than $2$ and so contains an odd integer $t$. Then $j=(t^2-d)/8$ is an integer with $0\le j<d$, and $w=(t;3^j,1^{d-j})$ satisfies $q(w)=0$. All components of $w$ are odd, so $n\cdot w\equiv q(n)=0\pmod2$ for every null leg $n$; this number is nonnegative, and it is zero only if $n$ is a multiple of $w$. Choose a space component equal to $1$ and let $e$ be $-1$ there and zero elsewhere, so that $e\cdot w=1$ and $q(e)=-1$. Choose two equal space components and let $u$ be $1,-1$ there and zero elsewhere, so that $u\cdot w=0$ and $q(u)=-2$. For every sufficiently large integer $s$ the vector $v_s=2e+u+sw$ has $v_s\cdot w=2$ and $q(v_s)=4e\cdot u-6+4s>0$, so it is admissible, and $q(v_s)\equiv2\pmod4$. If $v_s$ were a sum of null legs, their products with $w$ would be nonnegative even numbers with sum $2$. Exactly one leg $n$ would have product $2$ and all others would be multiples of $w$, in fact integer multiples, because $w$ has a component equal to $1$. So $v_s=n+aw$ with an integer $a$ and $q(v_s)=2a\,n\cdot w=4a$, a contradiction. Different $s$ give different $\Delta\tau^2$, so there are infinitely many classes. For $d=9$ one may take $(3;1^7,0^2)+s(3;1^9)$ with $\Delta\tau^2=2+4s$ and $s\ge0$. This argument has a formal version. [`laid_of_two_mul_pair_dvd_interval`](lean:D5/S3/Arith/Lattices/NullLegSums.laid_of_two_mul_pair_dvd_interval) (`LEAN ✓`): if $w$ is a null leg, $v\cdot w>0$, $q(v)\ge0$ and $2\,v\cdot w$ divides $q(v)$, then $v$ can be laid. [`laid_iff_four_dvd_interval`](lean:D5/S3/Arith/Lattices/NullLegSums.laid_iff_four_dvd_interval) (`LEAN ✓`): if all components of a null leg $w$ are odd and $v\cdot w=2$, then $v$ can be laid if and only if $q(v)\ge0$ and $4\mid q(v)$. [`exists_not_laid_interval`](lean:D5/S3/Arith/Lattices/NullLegSums.exists_not_laid_interval) (`LEAN ✓`): for $d\ge9$ with $d\equiv1\pmod8$ and every positive integer $r\equiv2\pmod4$ there is an integer displacement $v$ with positive time component and $q(v)=r$ that cannot be laid.

For $d=9$ this page shows only that there are infinitely many classes and does not list them all. The full classification for $d\ge14$ is not given here (`OPEN`).
