# J.3.1 Arithmetic indices and rational representatives of closed frames {#sec-klein64-arithmetic-index}

A positive-dimensional real family of closed frames contains infinitely many points. Over which number fields can we exhibit even one of them? The **arithmetic index** of a model over $\mathbb Q$ is the greatest common divisor of the residue degrees of all its closed points. A point over a quadratic field and another over a cubic field already give index one. The existence of a rational representative is a further question.

## The rank-two index for any number of slots

::: {.proposition #prop-klein64-rank-two-index title="Arithmetic index of rank-two constant-diagonal projections" status="written-proof" proof="pf-klein64-rank-two-index" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7425187888" request="https://github.com/the-omega-institute/trureturing-requests/issues/1489"}
For $m\ge2$, let $\mathcal P_{m,2}$ be the variety of $m$-by-$m$ matrices defined over $\mathbb Q$ by $P=P^{\mathsf T}=P^2$ and $P_{ii}=2/m$. Its index is two if $m$ is odd and every prime factor of $m$ is one modulo four. In every other case its index is one.
:::

::: {.proof #pf-klein64-rank-two-index}
For even $m$, take $m/2$ copies of the standard basis in the plane and scale the Gram matrix by $2/m$ to obtain a rational point. For odd $m$, the three unit vertices of an equilateral triangle together with $(m-3)/2$ standard bases give a point over $\mathbb Q(\sqrt3)$. If a prime $p\mid m$ is three modulo four, repeat each vertex of a regular $p$-gon $m/p$ times. Its Gram entries $\cos(2\pi(i-j)/p)$ belong to the real cyclotomic field of odd degree $(p-1)/2$. The two constructions then give coprime degrees.

Now take odd $m$ whose prime factors are all one modulo four. If the projection is defined over a number field $F$, scale the dot product on its image plane by $m/2$ so that each $Pe_i$ is a unit vector. Using the first as a basis vector puts the quadratic form in the shape $x^2-\delta y^2$, the norm on the quadratic algebra $F[\sqrt\delta]$. Write the vectors as $z_i=x_i+y_i\sqrt\delta$. Their frame operator is $(m/2)I$, giving $\sum x_i^2=m/2$, $\sum y_i^2=-m/(2\delta)$ and $\sum x_iy_i=0$. Hence $\sum z_i^2=0$. At any ramified finite place the norm-one elements $z_i$ are units and conjugation acts trivially on the residue field. Thus $z_i^2\equiv1$ there and the residue characteristic divides $m$. The quaternion $(\delta,-1)$ splits at every finite place. In an unramified extension the unit $-1$ is a norm, and at ramified places the residue characteristic is one modulo four, so $-1$ is already a square. At every real embedding the image plane is positive definite, $\delta<0$ and the invariant is $1/2$. Reciprocity forces an even number of real embeddings, hence even degree $[F:\mathbb Q]$. Together with the quadratic point this proves the formula. [Proof for arbitrary rank-two slot counts](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425187888)
:::

## Eight labeled slots at half retention

Give each labeled real component the rational model supplied by the projection groups in the parent section. The final column records whether the model has a rational point. [Real component census](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)

| Component type | Count | Arithmetic index | Rational representative |
|---|---:|---:|---|
| Components with a known rational frame, including all isolated points | 49,905 | 1 | Yes |
| Five-slot rank two | 672 | 2 | No |
| Seven-slot rank two | 16 | 1 | No |
| Seven-slot rank three | 16 | 1 | All sixteen or none |

This gives **672 components of index two and 49,937 of index one**. For seven-slot rank two, the regular heptagon and the quadratic witness determine the index, and the rational obstruction is given in the rank-two calculation. For seven-slot rank three the tetrahedral construction below gives a quadratic point. The Fourier projection $P_{ij}=(1+\zeta_7^{i-j}+\zeta_7^{j-i})/7$ onto frequencies $0,\pm1$ gives a point over the real cubic field $\mathbb Q(\zeta_7+\zeta_7^{-1})$. The coprime degrees two and three give index one. [Fourier witness and closed-point degrees](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425138574) · [Rational obstruction in rank two](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424294380)

::: {.proposition #prop-klein64-half-retention-field title="Fields of representatives at half retention" status="written-proof" proof="pf-klein64-half-retention-field" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7424594861" request="https://github.com/the-omega-institute/trureturing-requests/issues/1484"}
For $c=1/2$ with labeled slots, every one of the $50\,609$ real path components contains a frame over $\mathbb Q(\sqrt3)$. Two is the smallest degree of a common field of representatives. The number of components containing a rational frame is $49\,905$ or $49\,921$. The larger count holds exactly when there exists a rational symmetric idempotent of order seven with constant diagonal $3/7$.
:::

::: {.proof #pf-klein64-half-retention-field}
At half retention the spectral ratios and eigenvalues are rational, so it suffices to represent the constant-diagonal projections. Multiply the Gram matrix of a unit-norm tight frame by $k/m$. For rank two on five or seven slots, combine an equilateral triangle with one or two orthonormal bases. Six and eight slots need only unions of bases. For rank three on seven slots, take the standard basis and the four tetrahedral unit vectors $(\pm1,\pm1,\pm1)/\sqrt3$ with positive sign product. On eight slots, project onto the span of any three columns of an order-eight Walsh matrix. These constructions cover every positive-dimensional type. The five-slot rank-two obstruction rules out degree one. With labels retained, $49\,791$ isolated frames and $114$ positive-dimensional components have rational representatives, and $688$ positive-dimensional components have none. The remaining $16$ differ only in the seven-slot support and whether the eighth slot is empty or flat. They pose the same rank-three existence question. [Representatives and labeled counts](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424594861)
:::

## The symmetry restriction in seven-slot rank three

::: {.proposition #prop-klein64-seven-slot-hasse title="The three-cycle fixed locus in seven-slot rank three" status="written-proof" proof="pf-klein64-seven-slot-hasse" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7381, comment 7424813453" request="https://github.com/the-omega-institute/trureturing-requests/issues/1483"}
For a field $K$ of characteristic zero let $X(K)=\{P\in M_7(K):P=P^{\mathsf T}=P^2,\ P_{ii}=3/7\}$. For $g=(123)(456)$ let $X^g(K)$ consist of the projections commuting with its permutation matrix. Then $X^g(\mathbb R)$ and $X^g(\mathbb Q_p)$ for every prime $p$ are nonempty, while $X^g(\mathbb Q)$ is empty.
:::

::: {.proof #pf-klein64-seven-slot-hasse}
Over the reals, $(7/3)P$ is the Gram matrix of seven unit vectors with frame operator $(7/3)I$, so at most two lie on any line. The action of $g$ in three dimensions must be a nontrivial order-three rotation. It fixes one axial vector and has two equilateral triangular orbits. Write $a,b$ for their heights and $g_0,g_1,g_2$ for the three cross-orbit inner products. Rationality of $P$ makes all these quantities rational. Tightness on the axis gives $a^2+b^2=4/9$. The angle between the triangles gives $(1-a^2)(1-b^2)=(g_0-ab)^2+(g_1-g_2)^2/3$, a norm from $\mathbb Q(\sqrt{-3})$.

Write $(a,b)=2(u,v)/(3w)$ with $u^2+v^2=w^2$ primitive and $w>0$. The numerator factors into four positive odd integers $3w\pm2u,3w\pm2v$. A leg not divisible by three gives one factor congruent to two modulo three. This contributes an inert prime $q\equiv2\bmod3$ with odd valuation. Primitivity prevents $q$ from dividing both members of the same pair. A common divisor across pairs would give $4u^2\equiv4v^2\equiv9w^2\bmod q$ and hence $q\mid14w^2$, also impossible. The odd valuation contradicts the norm identity.

Over each completion, choose heights for which $A=1-a^2,B=1-b^2$ are nonzero and $AB$ is a local norm. Take $z$ of norm $B/A$ and a cube root of unity $\omega$ of order three in the quadratic algebra. Equip the horizontal plane with the form $A N(x)$ and take the triangles $(\omega^j,a),(z\omega^j,b)$ with an axial unit vector. The horizontal frame operator is $\frac32(A+B)I=\frac73I$ and the axial second moment is also $7/3$. Scaling the Gram matrix by $3/7$ gives the projection. Over the reals and for $p\ne3,5$ take $(a,b)=(0,2/3)$, requiring only that $5$ be a norm. For odd primes this follows from surjectivity of the finite-field norm and Hensel lifting. At $2$ use $5=(\sqrt{-7})^2+3\cdot2^2$. At $5$ take $(2/5,8/15)$, for which $AB/(ab)^2$ is a unit congruent to one modulo five. At $3$ take $(8/13,10/39)$, for which $AB(13\cdot39)^2/3$ is a unit congruent to one modulo three. Thus $AB$ is a square at $5$ and three times a square at $3$. [Local witnesses and rational obstruction](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7424813453)
:::

On this three-cycle fixed locus, the local quaternion invariants force every closed point to have even degree, and $\mathbb Q(\sqrt5)$ supplies a quadratic point. Thus the fixed locus has index two. The unrestricted space in the table has index one and its rational solvability remains open. [Closed-point degrees over the completions](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425138574)
