# Subfield Orders and Rational Orbits of Artin Factors {#sec-om-appc-artin-subfields}

The [representation-multiplicity comparison](appendix-c.md#sec-om-appc-symmetry-multiplicity) shows that complete regular traces can still lose factor labels. Arithmetic supplies a richer family of readings: the Dedekind functions of every intermediate field of one finite Galois extension. Can they separate the zero orders of individual Artin factors? The exact answer is controlled by cyclotomic Galois orbits of complex irreducible characters. We first see recovery for $S_3$, then prove its precise information boundary. Adding every cyclic twisted reading subsequently recovers individual labels. The classical Heilbronn-character argument shows how actual arithmetic constraints exclude hidden poles at total order zero or one, while these observations alone remain insufficient at total order two. All subgroup twists then give an exact integer positivity monoid; five selected Hecke readings separate integral reconstruction from the divisor comparisons still needed.

Apart from the frozen citations given where they are used, everything below is a **manual derivation**. It reconstructs from supplied exact orders, rather than acquiring noisy readings. The frozen declarations on coefficients and readings concern only integer vectors, given integer rows and given costs of the rows; how rows and costs arise from subgroups of $A_5$ remains a manual derivation. On the strict backend these declarations use only `OmegaInit` and `OmegaMath`, and their axiom record is `[]`. On the official backend the two statements that fewer than five rows fail and that the least total cost is $29$ record `propext` and `Quot.sound`, the independence of the seven conditions records no axiom, and the others record `propext`. Character averaging and orthogonality use the standard finite-group representation theory of J.-P. Serre, *Linear Representations of Finite Groups* (1977, Sections 2–3 and 12, [10.1007/978-1-4684-9458-7](https://doi.org/10.1007/978-1-4684-9458-7)). The reconstruction and its intermediate steps are given here without counting the written argument as new kernel verification.

## From one product to subfield readings

Order the $S_3$ characters as trivial, sign and standard. On the identity, transpositions and three-cycles their values are $(1,1,1)$, $(1,-1,1)$ and $(2,0,-1)$. Write $m_0,m_{\mathrm{sgn}},m_{\mathrm{std}}$ for the three local factor orders. For the trivial subgroup, a transposition subgroup, $A_3$ and the whole group, fixed-space dimensions give

$$
\begin{aligned}
e_1&=m_0+m_{\mathrm{sgn}}+2m_{\mathrm{std}},\\
e_2&=m_0+m_{\mathrm{std}},\qquad
e_3=m_0+m_{\mathrm{sgn}},\qquad e_G=m_0.
\end{aligned}
$$

Thus $m_0=e_G$, $m_{\mathrm{sgn}}=e_3-e_G$ and $m_{\mathrm{std}}=e_2-e_G$. Even cyclic-subgroup readings suffice: first use $m_0=(2e_2+e_3-e_1)/2$, then the same subtractions. The earlier $S_3$ ambiguity for the regular product is genuinely repaired by this enlarged interface and cannot remain its counterexample.

## Cyclic subgroups recover exactly the rational-orbit totals

Let the finite group $G$ have exponent $N$, let $I$ index its inequivalent complex irreducible characters, and put $E=\mathbb Q(\zeta_N)$ and $\Gamma=\operatorname{Gal}(E/\mathbb Q)$. Applying $\Gamma$ to character values partitions $I$ into orbits $O$. For any integer vector $m=(m_\chi)_{\chi\in I}$, define

$$
\begin{aligned}
\Theta(g)&=\sum_{\chi\in I}m_\chi\chi(g),\\
a_{H,\chi}&=\dim_{\mathbb C}V_\chi^H,\qquad
e_H(m)=\sum_{\chi\in I}a_{H,\chi}m_\chi,\\
M_O(m)&=\sum_{\chi\in O}m_\chi.
\end{aligned}
$$

The precise conclusion is that, for any two integer vectors $m,m'$, the following three conditions are equivalent.

1. $e_H(m)=e_H(m')$ for every subgroup $H\le G$.
2. $e_C(m)=e_C(m')$ for every cyclic subgroup $C\le G$.
3. $M_O(m)=M_O(m')$ for every $\Gamma$ orbit $O$.

**Complete manual proof.** Averaging a representation over $H$ gives an idempotent projection onto $V_\chi^H$: reindexing the finite sum makes its image invariant, and it is the identity on invariant vectors. Over the complex numbers, the trace of an idempotent equals its rank. Hence

$$
a_{H,\chi}=\frac1{|H|}\sum_{h\in H}\chi(h),\qquad
|H|e_H=\sum_{h\in H}\Theta(h).
$$

The cyclotomic action does preserve irreducibility. The split semisimple algebra $\overline{\mathbb Q}[G]$ is a product of full matrix algebras, so complex irreducible representations can be realized over $\overline{\mathbb Q}$. Extending an automorphism of $E$ to $\overline{\mathbb Q}$ and applying it to such a representation preserves simplicity. If $\sigma_a(\zeta_N)=\zeta_N^a$, every eigenvalue of $g$ is a root of unity of order dividing $N$, whence

$$
\sigma_a(\chi(g))=\chi(g^a).
$$

The left side of the averaging formula is a rational integer, so $a_{H,\chi}$ is constant on each orbit. Every $e_H$ depends only on the $M_O$. This proves that the third condition implies the first; the first plainly implies the second.

The reverse reconstruction is explicit. Take $C=\langle g\rangle$, $n=\operatorname{ord}(g)$, and $C_d=\langle g^{n/d}\rangle$ for $d\mid n$. With $\mu$ and $\varphi$ denoting the Mobius and Euler functions, set

$$
\begin{aligned}
U(C)&=\sum_{d\mid n}\mu(n/d)d\,e_{C_d},\\
R\Theta(g)&=\frac{U(C)}{\varphi(n)}.
\end{aligned}
$$

Partition $C$ by the subgroup generated by each element. If $B(D)$ sums $\Theta$ over the generators of $D$, then $|C|e_C=\sum_{D\le C}B(D)$. Cyclic subgroups are uniquely determined by their orders, the positive divisors of $n$. Finite divisor Mobius inversion therefore gives

$$
U(C)=B(C)=\sum_{\substack{1\le a\le n\\(a,n)=1}}\Theta(g^a).
$$

The case $n=1$ uses $\mu(1)=\varphi(1)=1$ and includes the identity. Since $n\mid N$, reduction $(\mathbb Z/N\mathbb Z)^\times\to(\mathbb Z/n\mathbb Z)^\times$ is onto: at primes dividing $n$, lift the unit to the higher prime power in $N$; at the other primes choose a nonzero residue, then combine by the Chinese remainder theorem. Every fiber of this group homomorphism has equal size. Combining this with the character power formula yields

$$
\begin{aligned}
R\Theta&=\frac1{|\Gamma|}\sum_{\sigma\in\Gamma}\sigma(\Theta)\\
&=\sum_O\frac{M_O}{|O|}\sum_{\chi\in O}\chi.
\end{aligned}
$$

The second equality counts the equally many automorphisms taking one character to each specified character in its orbit; the integers $m_\chi$ are fixed by $\Gamma$. Finally, irreducible character orthogonality gives, for any $\chi\in O$,

$$
M_O=\frac{|O|}{|G|}\sum_{g\in G}R\Theta(g)\overline{\chi(g)}.
$$

Indeed, substitution makes each term $|G|^{-1}\sum_g\psi(g)\overline{\chi(g)}$ equal to one when $\psi=\chi$ and zero otherwise. Thus cyclic readings determine every orbit total, proving the second condition implies the third and completing the equivalence.

The rational rank of the subgroup-reading matrix is consequently exactly the number of orbits: orbit summation maps onto the rational orbit coordinates, and these formulas recover them. Its integer kernel is generated by the differences $b_\chi-b_\psi$ within each orbit, where $b_\chi$ is a unit coordinate vector. After choosing an orbit representative $\chi_0$, any integer zero-sum vector there equals $\sum_{\chi\ne\chi_0}m_\chi(b_\chi-b_{\chi_0})$.

All individual coordinates are therefore recoverable exactly when every irreducible character is rational-valued. The inverse may use rational coefficients and the coordinates are **complex** irreducibles. No rational realization of each representation, or realizability of arbitrary integer reports, has been inferred.

## Schur indices and integer compatibility

All five complex irreducible characters of $Q_8$ are rational-valued. The degree-two character has values $2,-2,0,0,0$ on $1,-1$ and the three noncentral classes, although its rational Schur index is two. Put $Z=\{1,-1\}$ and let $e_i,e_j,e_k$ be the readings of the three cyclic subgroups of order four. Then

$$
\begin{aligned}
m_{\mathrm{two}}&=(e_1-e_Z)/2,\\
m_0&=(e_i+e_j+e_k-e_Z)/2,\\
m_i&=e_i-m_0,\qquad m_j=e_j-m_0,\qquad m_k=e_k-m_0.
\end{aligned}
$$

Check this directly: the degree-two representation has no invariants under $Z$ or an order-four subgroup. All four linear characters are trivial on $Z$, while each order-four subgroup lies in the kernels of precisely the trivial character and one nontrivial linear character. Hence $e_1=e_Z+2m_{\mathrm{two}}$, $e_Z=m_0+m_i+m_j+m_k$ and $e_i=m_0+m_i$, with the other two equations alike. The denominators preserve genuine parity compatibility; the factor two is neither an extra orbit multiplicity nor a Schur-index correction.

## What ambiguity remains for simplicity?

Now suppose $m_\chi\ge0$. For one orbit of size $r$ and total $M$, the exact classification **among all nonnegative integer allocations of that total** is as follows. If $M=0$ or $1$, every coordinate is at most one. If $M>r$, the pigeonhole principle forces a coordinate at least two. If $2\le M\le r$, both simple and repeated allocations exist: place one in each of $M$ coordinates, or place all of $M$ in a single coordinate. The reconstruction equivalence gives the same subgroup readings for both.

For the whole vector, all factors are forced simple exactly when every orbit total is at most one; some repeated factor is forced exactly when an orbit total exceeds its size. If every total is at most its orbit size, an entirely simple allocation exists; if any such total is at least two, a repeated allocation exists as well. This classification concerns the specified observation model. Conjugation at real points, central root numbers and additional arithmetic constraints can exclude allocations. For example, at a real point actual conjugation forces $m_\chi=m_{\bar\chi}$, so total two on the nontrivial $C_3$ orbit determines $(1,1)$.

At nonreal critical-line points an exact model still preserves both symmetries. Take $G=C_3$, order the characters as $1,\chi,\bar\chi$, and note that the two subgroup-reading rows are $(1,0,0)$ and $(1,1,1)$. Fix $\gamma>0$ and $z=(s-1/2)/i$. With trivial factor $F_0=1$, compare

$$
\begin{aligned}
A:\quad &F_\chi(z)=(z-\gamma)^2,\quad
F_{\bar\chi}(z)=(z+\gamma)^2,\\
B:\quad &F_\chi(z)=F_{\bar\chi}(z)=z^2-\gamma^2.
\end{aligned}
$$

Both families have the same complete products for every subgroup: $P_G=1$ and $P_1=(z^2-\gamma^2)^2$. At $z=\gamma$ the nontrivial factor orders are $(2,0)$ and $(1,1)$; at $-\gamma$ the first family's orders interchange. Real coefficients and direct substitution give

$$
F_{\bar\chi}(-z)=F_\chi(z),\qquad
F_{\bar\chi}(-\overline z)=\overline{F_\chi(z)}.
$$

In the $s$ variable these are the abstract paired functional equation with unit root number one and the usual conjugation relation; all zeros lie on $\operatorname{Re}s=1/2$. Equal entire products also give equal product logarithmic derivatives and all their derivatives wherever defined. More accurate readings of those products cannot separate the families. At $\gamma=0$ the two order patterns coincide, so positivity of $\gamma$ is essential.

These polynomials are **not actual completed Artin or Dirichlet functions**. They have no supplied arithmetic Euler products, conductors, Gamma factors, completed growth or prescribed arithmetic root numbers. They show insufficiency of the products and these symmetries alone, without proving an actual repeated zero or excluding recovery from additional arithmetic data.

## Cyclic twists recover labels and constrain small orders {#sec-om-appc-heilbronn-cyclic}

The original $e_C$ reads only the trivial character of a cyclic subgroup. Now read the full restriction multiplicities for every cyclic $C\le G$ and each of its linear characters $\lambda$. For any integer vector $n=(n_\chi)$, put

$$
\begin{aligned}
\Theta(g)&=\sum_{\chi\in I}n_\chi\chi(g),\qquad
m=\Theta(1)=\sum_{\chi\in I}n_\chi\chi(1),\\
a_{C,\lambda,\chi}&=\langle\chi|_C,\lambda\rangle_C,\qquad
b_{C,\lambda}=\sum_{\chi\in I}a_{C,\lambda,\chi}n_\chi,\\
\langle f,h\rangle_C&=\frac1{|C|}\sum_{g\in C}f(g)\overline{h(g)}.
\end{aligned}
$$

Every $a_{C,\lambda,\chi}$ is a nonnegative integer, while $n_\chi$ may be negative. **Finite manual conclusion:** if every $b_{C,\lambda}\ge0$, then

$$
\begin{aligned}
m&\ge0,\qquad |\Theta(g)|\le m\quad(g\in G),\\
\sum_{\chi\in I}n_\chi^2
&=\frac1{|G|}\sum_{g\in G}|\Theta(g)|^2\le m^2.
\end{aligned}
$$

Thus $m=0$ forces every $n_\chi=0$. At $m=1$, exactly one coefficient is $+1$, its character has degree one, and all other coefficients vanish. In general, at most $m^2$ coefficients are nonzero and each $|n_\chi|\le m$. The norm constant is sharp: $\Theta=m\lambda$ for any linear character $\lambda$ gives equality.

**Complete manual proof.** If $C$ has order $r$, a representation matrix $T$ of its generator satisfies $T^r=I$. The polynomial $X^r-1$ has no repeated complex roots, so $T$ is diagonalizable; its eigenspaces supply the linear root-of-unity characters. This proves the restriction decomposition. Orthogonality of linear characters identifies the multiplicities, giving

$$
\Theta|_C=\sum_\lambda b_{C,\lambda}\lambda,\qquad
\sum_\lambda b_{C,\lambda}=m.
$$

Nonnegative coefficients give $m\ge0$. For any $g$, take $C=\langle g\rangle$; since $|\lambda(g)|=1$, the triangle inequality gives $|\Theta(g)|\le m$. Expanding the squared modulus and using orthogonality of the complete irreducible family gives

$$
\frac1{|G|}\sum_g|\Theta(g)|^2
=\sum_{\chi,\psi}n_\chi n_\psi\langle\chi,\psi\rangle_G
=\sum_\chi n_\chi^2.
$$

The pointwise bound now proves the norm bound. At $m=0$, every integer square vanishes. At $m=1$, a nonzero integer vector has squared norm at most one, so precisely one coefficient is $\pm1$. Its contribution is $n_\chi\chi(1)=1$, and $\chi(1)$ is a positive integer, forcing the positive sign and degree one. Each nonzero integer square is at least one and each square is at most $m^2$, proving the remaining support and size bounds.

The full twisted data also recover **individual signed coefficients**, rather than only rational-orbit totals. For each $g$ choose $C=\langle g\rangle$, reconstruct $\Theta(g)$, and invert by orthogonality:

$$
\Theta(g)=\sum_\lambda b_{\langle g\rangle,\lambda}\lambda(g),\qquad
n_\chi=\frac1{|G|}\sum_g\Theta(g)\overline{\chi(g)}.
$$

This requires all the labelled exact twisted data. It does not follow from the old $b_{C,1}=e_C$ and is not a uniform noisy acquisition algorithm. For $C_3$, the three choices of $\lambda$ read the three coefficients separately and therefore distinguish the preceding polynomial models.

## The exact boundary at total order two {#sec-om-appc-heilbronn-degree-two}

Nonnegative cyclic restrictions do not force nonnegative irreducible coefficients at $m=2$. Take $G=A_5$, with $\phi=(1+\sqrt5)/2$ and $\phi'=(1-\sqrt5)/2$. Only two actual irreducible characters are needed:

| Class | $1$ | $2A$ | $3A$ | $5A$ | $5B$ |
| --- | --- | --- | --- | --- | --- |
| Class size | $1$ | $15$ | $20$ | $12$ | $12$ |
| $\chi_3$ | $3$ | $-1$ | $0$ | $\phi$ | $\phi'$ |
| $\chi_5$ | $5$ | $1$ | $-1$ | $0$ | $0$ |

An orthogonal table alone does not prove that representations exist. Here $\chi_3$ comes from the three-dimensional representation of $A_5$ as the orientation-preserving rotation group of the icosahedron. A rotation through $\theta$ has trace $1+2\cos\theta$; substituting $\pi,2\pi/3,2\pi/5,4\pi/5$ gives the displayed values. The character $\chi_5$ comes from the permutation representation on the six Sylow-$5$ subgroups with its constant line removed. Its fixed-point counts are $(6,2,0,1,1)$: each subgroup's normalizer has order ten and five involutions, so double counting gives two fixed subgroups per involution; no element of order three belongs to these normalizers; an element of order five fixes its own subgroup and has one orbit on the other five points. Both character norms equal one, proving irreducibility; here $\phi^2+(\phi')^2=3$.

Put

$$
\Theta=\chi_5-\chi_3=(2,2,-1,-\phi,-\phi').
$$

Its total order is $m=2$, but $n_{\chi_3}=-1$, $n_{\chi_5}=1$ and all other coefficients vanish. Every cyclic restriction is nevertheless an actual degree-two character:

| Cyclic subgroup | Restriction of $\Theta$ |
| --- | --- |
| $1$ | $2\cdot1$ |
| $C_2$ | $2\cdot1$ |
| $C_3$ | $\lambda+\lambda^{-1}$ |
| $C_5$ | $\lambda^2+\lambda^{-2}$ |

For $C_3$, take faithful $\lambda$: the restrictions of $\chi_3$ and $\chi_5$ are $1+\lambda+\lambda^{-1}$ and $1+2\lambda+2\lambda^{-1}$. For $C_5$, choose faithful $\lambda$ so that the three-dimensional restriction is $1+\lambda+\lambda^{-1}$; the five-dimensional restriction is regular, leaving the complementary inverse pair displayed above. For $C_2$, the positive/negative eigenvalue multiplicities are $(1,2)$ and $(3,2)$. Elements of $A_5$ have orders only one, two, three or five, so this covers all cyclic subgroups. Every $b_{C,\lambda}\ge0$, and the squared norm is $2\le4$.

Even every untwisted subgroup average $e_H$ is nonnegative, without an exhaustive subgroup table. The cyclic case is already proved. A noncyclic $H$ has no common nonzero invariant vector in the rotation representation: a finite rotation group fixing such a vector consists of rotations about one axis and is cyclic. Thus $\dim V_3^H=0$, while the actual representation $V_5$ has nonnegative invariant dimension, giving $e_H=\dim V_5^H-\dim V_3^H\ge0$. Every degree-one factor coefficient is also zero. The model is real-valued and fixed by complex conjugation.

To realize only the local-order interface, set $F_3(t)=t^{-1}$, $F_5(t)=t$ and every other $F_\chi(t)=1$. Each formal cyclic twisted product and fixed-field product has no pole; the regular product is $t^2$, while $F_3$ has a pole. These germs have no supplied arithmetic Euler factors, global growth, conductors or actual Hecke realization. They are **not a counterexample to Artin's conjecture**. They prove only that the finite observations stated here cannot extend the small-order argument to $m=2$, even after adding nonnegative orders for every subgroup product.

## All subgroup twists: classifying integral ambiguities {#sec-om-appc-all-subgroup-a5}

The degree-two model above requires only cyclic twists and untwisted averages for every subgroup to be nonnegative. It fails when noncyclic linear twists are retained: the multiplicity of the sign character in $\chi_5-\chi_3$ is $-1$ on either an $S_3$ or an order-ten dihedral $D_5$ subgroup. These additional readings also come from Hecke functions. We now determine the stronger interface's exact boundary, still by a manual finite-character argument.

Add $\chi_3'$ and $\chi_4$, ordering the complete irreducible family as $(1,\chi_3,\chi_3',\chi_4,\chi_5)$. The character $\chi_3'$ comes from conjugating the rotation representation by an odd permutation; $\chi_4$ is the five-letter permutation representation with its constant line removed. On the same class order their values are

$$
\chi_3'=(3,-1,0,\phi',\phi),\qquad
\chi_4=(4,0,1,-1,-1).
$$

Together with the trivial character and the previous table, these rows are pairwise orthogonal of norm one; the constructions supply actual representations. Their squared degrees sum to $1+9+9+16+25=60$, proving completeness. Put

$$
\begin{aligned}
\Theta&=a\,1+b\chi_3+c\chi_3'+d\chi_4+e\chi_5,\\
s&=b+c,\qquad m=\Theta(1)=a+3s+4d+5e,
\end{aligned}
$$

with integer coefficients. Write $v(H,\lambda)$ for the row of five restriction multiplicities $\langle\chi|_H,\lambda\rangle_H$; its dot product with $(a,b,c,d,e)$ is the twisted reading. The symbol $\varepsilon$ denotes the respective nontrivial sign character; each character sharing a cell gives that row separately.

| Subgroup | Linear character | $v(H,\lambda)$ |
| --- | --- | --- |
| $1$ | $1$ | $(1,3,3,4,5)$ |
| $C_2$ | $1$ | $(1,1,1,2,3)$ |
| $C_2$ | $\varepsilon$ | $(0,2,2,2,2)$ |
| $C_3$ | $1$ | $(1,1,1,2,1)$ |
| $C_3$ | $\lambda,\lambda^{-1}$ | $(0,1,1,1,2)$ |
| $C_5$ | $1$ | $(1,1,1,0,1)$ |
| $C_5$ | $\lambda,\lambda^{-1}$ | $(0,1,0,1,1)$ |
| $C_5$ | $\lambda^2,\lambda^{-2}$ | $(0,0,1,1,1)$ |
| $V_4$ | $1$ | $(1,0,0,1,2)$ |
| $V_4$ | Each nontrivial character | $(0,1,1,1,1)$ |
| $S_3$ | $1$ | $(1,0,0,1,1)$ |
| $S_3$ | $\varepsilon$ | $(0,1,1,1,0)$ |
| $D_5$ | $1$ | $(1,0,0,0,1)$ |
| $D_5$ | $\varepsilon$ | $(0,1,1,0,0)$ |
| $A_4$ | $1$ | $(1,0,0,1,0)$ |
| $A_4$ | $\omega,\omega^{-1}$ | $(0,0,0,0,1)$ |
| $A_5$ | $1$ | $(1,0,0,0,0)$ |

The $C_5$ label still satisfies $\chi_3|_{C_5}=1+\lambda+\lambda^{-1}$; swapping the five-cycle classes exchanges the two nontrivial pairs. Recompute the table exactly by averaging $|H|^{-1}\sum_{h\in H}\chi(h)\overline{\lambda(h)}$. An $S_3$ has three involutions and two elements of order three; a $D_5$ has five involutions and two elements in each five-cycle class; a $V_4$ has three involutions. An $A_4$ has three involutions and eight three-cycles; a nontrivial cubic character takes values $\omega,\omega^{-1}$ on two sets of four three-cycles, with sum $-1$. The cyclic rows follow from the preceding eigenvalue decompositions, and $\chi_4|_{C_5}$ is the sum of all four nontrivial characters. These averages give every displayed row.

No subgroup type is omitted. The class sizes $1,15,20,12,12$ show that no nontrivial proper union of classes containing the identity has size dividing $60$, so $A_5$ is simple. Subgroups of orders $15,20,30$ would give faithful coset actions into $S_4,S_3,S_2$, contradicting orders. The remaining possible proper-subgroup orders are $1,2,3,4,5,6,10,12$. There are no elements of order $4,6,10$, so subgroups of those orders are respectively $V_4,S_3,D_5$. An order-twelve subgroup fixes a letter: otherwise its five-letter orbits must have sizes $3+2$, whose partition stabilizer in $A_5$ has order six. It is therefore a point stabilizer $A_4$. The averages depend only on these types and the specified five-cycle labels, covering every embedding.

Define seven integers

$$
\begin{aligned}
R_0&=a,&R_1&=e,&R_2&=a+d,\\
R_3&=s,&R_4&=s+d,\\
R_5&=b+d+e,&R_6&=c+d+e.
\end{aligned}
$$

**The exact positivity cone.** Every subgroup linear-twist reading is nonnegative if and only if $R_0,\ldots,R_6\ge0$. Necessity uses actual rows: respectively $A_5$ trivial, $A_4$ nontrivial, $A_4$ trivial, $D_5$ sign, $S_3$ sign and the two nontrivial $C_5$ pairs. The following identities prove sufficiency completely; multiple entries follow the preceding table's row order.

| Subgroup | Nonnegative integer combinations for the readings |
| --- | --- |
| $1$ | $m=R_2+3R_4+5R_1$ |
| $C_2$ | $R_2+R_4+3R_1$; $2R_4+2R_1$ |
| $C_3$ | $R_2+R_4+R_1$; $R_4+2R_1$ |
| $C_5$ | $R_0+R_3+R_1$; $R_5$; $R_6$ |
| $V_4$ | $R_2+2R_1$; $R_4+R_1$ |
| $S_3$ | $R_2+R_1$; $R_4$ |
| $D_5$ | $R_0+R_1$; $R_3$ |
| $A_4$ | $R_2$; $R_1$ |
| $A_5$ | $R_0$ |

This proves equivalence for all integer coefficients, and gives $m\ge0$, without a bounded enumeration.

**Thirteen atoms describe every integral ambiguity.** Let $M\subseteq\mathbb Z^5$ be the additive monoid of vectors whose seven readings are nonnegative. Take the five coordinate vectors $E_1,E_3,E_3',E_4,E_5$ and the eight signed vectors below; subscripts still denote irreducible degrees.

| Name | $(a,b,c,d,e)$ | Total order $m$ |
| --- | --- | --- |
| $T$ | $(1,1,1,-1,0)$ | $3$ |
| $U,U'$ | $(0,-1,1,1,0)$; $(0,1,-1,1,0)$ | $4$ |
| $V,V'$ | $(0,-1,1,0,1)$; $(0,1,-1,0,1)$ | $5$ |
| $W,W'$ | $(1,1,0,-1,1)$; $(1,0,1,-1,1)$ | $5$ |
| $Z$ | $(2,1,1,-2,1)$ | $5$ |

Every vector in $M$ is a nonnegative integer combination of these thirteen vectors, and they are exactly its nonzero indecomposable elements. Together with the positivity cone above this gives the following theorem, which involves only integer vectors and the seventeen given rows.

::: {.theorem #thm-om-appc-seven-inequalities title="Thirteen vectors generate the integer solutions of the seven inequalities" lean="D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.seventeen_readings_iff_seven D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.seven_conditions_independent D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.admissible_iff_sum_of_thirteen D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.thirteen_are_the_indecomposables"}
Let $v=(a,b,c,d,e)\in\mathbb Z^5$, let $R_0,\ldots,R_6$ be the seven readings defined above, and let $M$ consist of the integer vectors whose seven readings are all nonnegative.

1. The dot products of $v$ with the seventeen rows of the subgroup table are all nonnegative if and only if $v\in M$.
2. None of the seven conditions can be dropped: for each $j$ some integer vector has $R_j=-1$ while its other six readings are nonnegative.
3. $v\in M$ if and only if $v$ is a nonnegative integer combination of $E_1,E_3,E_3',E_4,E_5,T,U,U',V,V',W,W',Z$. The coefficients can be computed from the coordinates of $v$ by an explicit formula, but $v$ does not determine them: two combinations with different coefficients of $E_4$ give the same vector.
4. These thirteen vectors are exactly the indecomposable elements of $M$, that is, the nonzero vectors of $M$ that are not a sum of two nonzero vectors of $M$. Any subset of $M$ whose finite sums give every vector of $M$ contains all thirteen.
:::

::: {.proof}
Item 1 follows from the table of identities above, in which each reading is a nonnegative integer combination of $R_0,\ldots,R_6$. For item 3, first remove the negative part of $b$ or $c$ with $U,U',V,V'$, then reduce the case $d<0$ to a slice of finite thickness. Item 4 compares the total order $m$, which is a positive integer on every nonzero vector of $M$. The full proof is checked by the Lean kernel.
:::

Thus the thirteen atoms form the unique minimal Hilbert basis of this integral monoid; they are not being identified with extremal rays of the real cone. The complete manual proof of items 3 and 4 that follows uses no search bound.

**Generation: first take $d\ge0$.** Substitution verifies all seven inequalities for every proposed generator. If $b,c\ge0$, the five coordinate vectors suffice. Otherwise $s\ge0$ allows at most one negative coefficient. Suppose $b=-r<0$; then $c\ge r$ and $d+e\ge r$. Set

$$
x=\min(d,r),\qquad y=r-x.
$$

All of $x,y,c-r,d-x,e-y,a$ are nonnegative integers, and

$$
v=aE_1+(c-r)E_3'+(d-x)E_4+(e-y)E_5+xU+yV.
$$

For $c<0$, exchange $b,c$ and use $U',V'$.

**Generation: reduce $d<0$ to a slice of bounded thickness.** Write $d=-k$, $k\ge1$. The seven conditions give $a\ge k$, $b+c\ge k$ and $b,c\ge k-e$. First subtract $(a-k)E_1$, leaving $a=k$. If $b=-r<0$, then $c,e\ge k+r$; subtracting $rV$ leaves $b=0$, new $c,e\ge k$, and unchanged $b+c$, so the residual vector still lies in $M$. For $c<0$, subtract $(-c)V'$ symmetrically; both cannot be negative. Now $b,c\ge0$. If $e>k$, subtract $(e-k)E_5$; the new $e=k$ still satisfies every condition. It remains to decompose

$$
a=k,\quad d=-k,\quad 0\le e\le k,\quad
b,c\ge k-e,\quad b+c\ge k.
$$

For this residual vector define

$$
\begin{aligned}
u&=k-e,&B&=b-u,&C&=c-u,\\
w&=\max(0,e-B-C),&x&=u-w,\\
y&=\min(B,e-w),&z&=e-w-y.
\end{aligned}
$$

Here $u,B,C\ge0$ and $B+C\ge e-u$, so $0\le w\le\min(u,e)$. Also $e-w\le B+C$, giving $0\le y\le B$ and $0\le z\le C$. Every coefficient in the following identity is therefore a nonnegative integer:

$$
v=xT+yW+zW'+wZ+(B-y)E_3+(C-z)E_3'.
$$

Check each coordinate: $x+w=u$ and $y+z=e-w$, so both the $a$ and $-d$ coordinates are $x+y+z+2w=u+e=k$; the $e$ coordinate is $y+z+w=e$; the $b$ coordinate is $x+y+w+B-y=u+B=b$, and the $c$ coordinate is analogous. Adding the previously subtracted generators proves generation for every integer vector. The generator $Z$ cannot be omitted: using only $T,W,W'$ would incorrectly assume that $k-e$ copies of $T$ can always be removed while preserving $b+c+d\ge0$.

**Indecomposability and minimality.** The thirteen generators have total orders

$$
(1,3,3,4,5,3,4,4,5,5,5,5,5),
$$

with the five coordinate vectors first, followed by $T,U,U',V,V',W,W',Z$. Generation therefore shows that every nonzero $v\in M$ has positive integer total order. The degree-one vector $E_1$ is indecomposable. A decomposition of $E_3,E_3',T$ into smaller positive degrees could use only $E_1$, but none is $3E_1$. A nontrivial decomposition of a degree-four vector $E_4,U,U'$ must contain $E_1$, because every other generator has degree at least three. This contradicts their $a=0$, since every vector in $M$ has $a\ge0$. The remaining six generators have $e=1,m=5$. Any decomposition must contain a summand with $e\ge1$; the identity

$$
m=R_2+3R_4+5e\ge5e
$$

already exhausts the total degree on that summand, leaving no other nonzero summand. All thirteen vectors are therefore indecomposable. Conversely, generation expresses every other nonzero vector as a sum of at least two generators, so no atom is missing.

**Low-order boundaries follow directly from the classification.** [For $m\le2$ one has only $v=mE_1$, and at $m=3$ the possibilities are exactly $3E_1,E_3,E_3',T$](lean:D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.solutions_of_low_order). The sole vector with a negative coefficient is

$$
n_3=T,\qquad \Theta_3=1+\chi_3+\chi_3'-\chi_4.
$$

If $a=0$, no decomposition can use $E_1,T,W,W',Z$. The resulting monoid has exactly the eight atoms $E_3,E_3',E_4,E_5,U,U',V,V'$. Consequently [its first signed total order is four](lean:D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.solutions_with_first_coordinate_zero), with equality precisely at

$$
n_4=U,\qquad \Theta_4=\chi_4+\chi_3'-\chi_3,
$$

or $U'$, obtained by exchanging $b,c$. The seven readings of $n_3,n_4$ are respectively $(1,0,0,2,1,0,0)$ and $(0,0,1,0,1,0,2)$. With $a$ unrestricted, exactly four vectors of total order at most four have a negative coefficient, namely $T$, $T+E_1$, $U$ and $U'$, again by the low-order declaration cited above. This retains and explains every signed equality case at thresholds $3$ and $4$. On the face $e=0$ [the vectors are exactly the nonnegative integer combinations of $E_1,E_3,E_3',E_4,T,U,U'$](lean:D5/S3/Combinatorics/IntegerCones/ThirteenGenerators.solutions_with_last_coordinate_zero), and these seven are all the atoms of that face.

**Higher-dimensional proper-subgroup probes add no conditions.** Let $\eta$ be the degree-three irreducible of $A_4$, with $\omega,\omega^{-1}$ its nontrivial linear characters; let $\sigma$ be the degree-two standard character of $S_3$, and $\tau_1,\tau_2$ the degree-two irreducibles of $D_5$, labelled so that $\chi_3|_{D_5}=\varepsilon+\tau_1$. Inner products with the actual character table give

| Irreducible | Restriction to $A_4$ | Restriction to $S_3$ | Restriction to $D_5$ |
| --- | --- | --- | --- |
| $1$ | $1$ | $1$ | $1$ |
| $\chi_3$ | $\eta$ | $\varepsilon+\sigma$ | $\varepsilon+\tau_1$ |
| $\chi_3'$ | $\eta$ | $\varepsilon+\sigma$ | $\varepsilon+\tau_2$ |
| $\chi_4$ | $1+\eta$ | $1+\varepsilon+\sigma$ | $\tau_1+\tau_2$ |
| $\chi_5$ | $\omega+\omega^{-1}+\eta$ | $1+2\sigma$ | $1+\tau_1+\tau_2$ |

Combining these five rows with each signed generator's coefficients gives directly

| Vector | Restriction to $A_4$ | Restriction to $S_3$ | Restriction to $D_5$ |
| --- | --- | --- | --- |
| $T$ | $\eta$ | $\varepsilon+\sigma$ | $1+2\varepsilon$ |
| $U$ | $1+\eta$ | $1+\varepsilon+\sigma$ | $2\tau_2$ |
| $U'$ | $1+\eta$ | $1+\varepsilon+\sigma$ | $2\tau_1$ |
| $V$ | $\omega+\omega^{-1}+\eta$ | $1+2\sigma$ | $1+2\tau_2$ |
| $V'$ | $\omega+\omega^{-1}+\eta$ | $1+2\sigma$ | $1+2\tau_1$ |
| $W$ | $\omega+\omega^{-1}+\eta$ | $1+2\sigma$ | $2\cdot1+\varepsilon+\tau_1$ |
| $W'$ | $\omega+\omega^{-1}+\eta$ | $1+2\sigma$ | $2\cdot1+\varepsilon+\tau_2$ |
| $Z$ | $\omega+\omega^{-1}+\eta$ | $1+2\sigma$ | $3\cdot1+2\varepsilon$ |

Every entry is a genuine character. The coordinate generators are already genuine global characters. Generation thus proves that every vector in $M$ restricts to a genuine character on every proper subgroup: each proper subgroup lies in one of these maximal types, and restriction and nonnegative integer combination preserve genuine characters. Conversely, if all proper-subgroup restrictions are genuine and the global trivial multiplicity $a\ge0$ is retained, every subgroup linear-twist reading is nonnegative, giving the seven inequalities. This is an exact equivalence of the two observation families.

There is also a representation-theoretic explanation: $\eta$ is induced from a nontrivial linear character of $V_4$, $\sigma$ from one of $C_3$, and $\tau_1,\tau_2$ from characters of $C_5$. Frobenius reciprocity reduces these higher-dimensional multiplicities to the linear readings already monitored. No claim that arbitrary finite-group irreducibles are monomial is used. Each of the eight signed atoms fails to be a genuine global character because it has a negative irreducible coefficient. They classify indecomposable local ambiguities; sums of different atoms can cancel negative coefficients.

Local germs still realize the two order models $n_3,n_4$ exactly. Set $F_\chi(t)=t^{n_\chi}$: every subgroup linear-twist product is holomorphic, and the regular products are $t^3,t^4$, while respectively $F_4$ or $F_3$ has a pole. Both models preserve usual conjugation reality; exchanging the two real degree-three characters is a different character-table Galois symmetry. No common arithmetic Euler factors, global Hecke identities, functional equations or arithmetic realization are supplied. Classification and sharpness concern the specified local-order observation model, not a construction of actual Artin poles. Any new necessary condition containing zero and all thirteen generators and closed under addition excludes no vector of $M$; non-additive conditions require separate analysis.

## Exact pole depths at fixed base-field order {#sec-om-appc-exact-a5-pole-depths}

The first signed total order does not decide whether each prescribed multiplicity permits a pole. Integrality leaves isolated gaps: when the base-field order is zero, total orders four and five admit signed models, but total order six does not. The following complete manual derivation concerns the same seven inequalities. The criteria for the two kinds of negative coefficients, for feasibility, for forced nonnegativity and for $x=3,6$ are also verified in Lean, as linked where they are stated.

Fix nonnegative integers $a,x$, with $x=m-a=3s+4d+5e$ and $s=b+c$. Every vector to be constructed must satisfy

$$
a,e,a+d,s,s+d,b+d+e,c+d+e\ge0.
$$

Every vector satisfying these conditions does have $x\ge0$: this is immediate for $d\ge0$, and follows from the depth bound below for $d<0$. First fix each potentially negative degree-three or degree-four coefficient, then combine the results.

**Degree-three coefficients.** For a fixed integer $p\ge1$, [such a vector with $b=-p$ exists if and only if](lean:D5/S3/Combinatorics/IntegerCones/PrescribedCoordinates.second_or_third_coordinate_negative_iff)

$$
\begin{cases}
x\ge4,\quad x\ne6,&p=1,\\
x\ge4p,&p\ge2.
\end{cases}
$$

Exchanging $b,c$ gives the same conclusion, independently of $a$. For necessity put $t=d+e$. The seven inequalities give $t\ge p$ and $s,e\ge0$, so

$$
x=4t+e+3s\ge4p.
$$

If $p=1,x=6$, necessarily $t=1,e+3s=2$, hence $s=0,e=2,d=-1$, contradicting $s+d\ge0$. This vector cannot fill the order-six gap.

For sufficiency when $p\ge2$, write $x-4p=3q+r$, with $q\ge0$ and $r\in\{0,1,2\}$, and take

$$
(b,c,d,e)=(-p,p+q,p-r,r).
$$

Here $d\ge0$, and substitution gives all seven nonnegative readings and the prescribed $x$. For $p=1$, the table covers every $x\ge4$ except six; take $b=-1,c=1+s$.

| $x\bmod3$ | Minimum $x$ | $d$ | $e$ | $s$ |
| --- | --- | --- | --- | --- |
| $1$ | $4$ | $1$ | $0$ | $(x-4)/3$ |
| $2$ | $5$ | $0$ | $1$ | $(x-5)/3$ |
| $0$ | $9$ | $1$ | $1$ | $(x-9)/3$ |

Each row has $s,d,e\ge0$ and $d+e\ge1$, verifying all seven inequalities.

**Degree-four coefficients.** For a fixed integer $k\ge1$, [such a vector with $d=-k$ exists if and only if](lean:D5/S3/Combinatorics/IntegerCones/PrescribedCoordinates.fourth_coordinate_negative_iff) $a\ge k$ and

$$
\begin{cases}
x\ge2,\quad x\notin\{3,6\},&k=1,\\
x\ge3,\quad x\ne5,&k=2,\\
2x\ge3k,&k\ge3.
\end{cases}
$$

With $d=-k$, the seven inequalities are equivalent to $a\ge k$ and

$$
e\ge0,\quad s\ge k,\quad s+2e\ge2k,\quad
b,c\ge k-e,\quad b+c=s,\quad x=3s-4k+5e.
$$

Given $e,s$ satisfying the first three conditions, one can always take $b=k-e,c=s-k+e$. The necessary depth bound is

$$
2x-3k=(s-k)+5(s+2e-2k)\ge0.
$$

Small depths also have integer gaps. For $k=1$, the values $x=3,6$ require $3s+5e=7,10$, respectively. Neither $e=0$ nor $e=1$ gives an integer $s$; $e=2$ in the second equation gives $s=0<1$, and all other nonnegative $e$ exceed the available total. For $k=2,x=5$, one needs $3s+5e=13$: $e=0,1$ give no integer $s$, $e=2$ gives $s=1<2$, and the remaining values are too large.

For sufficiency at $k=1,2$, use this table and the preceding $b,c$. Each row directly satisfies $s\ge k$ and $s+2e\ge2k$, covering every residue class not excluded above.

| $k$ | $x\bmod3$ | Minimum $x$ | $e$ | $s$ |
| --- | --- | --- | --- | --- |
| $1$ | $2$ | $2$ | $0$ | $(x+4)/3$ |
| $1$ | $1$ | $4$ | $1$ | $(x-1)/3$ |
| $1$ | $0$ | $9$ | $2$ | $(x-6)/3$ |
| $2$ | $0$ | $3$ | $1$ | $(x+3)/3$ |
| $2$ | $1$ | $4$ | $0$ | $(x+8)/3$ |
| $2$ | $2$ | $8$ | $2$ | $(x-2)/3$ |

For $k=3$, the pairs $(e,s)=(1,4),(0,6),(2,3)$ give $x=5,6,7$, respectively. Increasing $s$ adds multiples of three, covering every $x\ge5$. For $k\ge4$, put

$$
\begin{aligned}
h&=\lfloor k/2\rfloor,\qquad L=2k-h=\lceil3k/2\rceil,\\
x-L&=3q+r,\quad q\ge0,\quad r\in\{0,1,2\},\\
e&=h-r,\qquad s=2(k-e)+q.
\end{aligned}
$$

Since $h\ge2$, we have $0\le e\le h$, $s\ge k$, $s+2e\ge2k$ and $3s-4k+5e=L+r+3q=x$. Every permitted input therefore has a witness, without a bounded enumeration. For prescribed $a\ge k$, the minimum total order is $a+\lceil3k/2\rceil$; the full conditions also retain the small-depth gaps above that minimum.

**Which multiplicities force all coefficients nonnegative?** First, [the input $a,x\ge0$ itself is feasible exactly when](lean:D5/S3/Combinatorics/IntegerCones/PrescribedCoordinates.solution_exists_iff)

$$
x=0;\qquad\text{or}\quad x=2,\ a\ge1;\qquad\text{or}\quad x\ge3.
$$

If $d\ge0$, the expression $x=3s+4d+5e$ cannot equal one or two. If $d=-k<0$, the depth bound excludes one, and $x=2$ forces $k=1,a\ge1$. Realize zero with $aE_1$ and two with $(a-1)E_1+T$. Every $x\ge3$ is $3u+4v+5w$ for nonnegative integers $u,v,w$: choose the representative $3,4$ or $5$ in its residue class modulo three and add multiples of three. Thus $aE_1+uE_3+vE_4+wE_5$ realizes every remaining input.

Among these feasible inputs, every vector satisfying the seven inequalities is a genuine $A_5$ character with nonnegative coefficients, that is, [no solution has a negative coefficient, if and only if](lean:D5/S3/Combinatorics/IntegerCones/PrescribedCoordinates.nonnegative_coordinates_forced_iff)

$$
x=0;\qquad\text{or}\quad a\in\{0,1\},\quad x\in\{3,6\}.
$$

Combine the two exact existence conditions for negative coefficients. The coefficients $a,e$ are already nonnegative; a degree-three coefficient can be negative exactly when $x\ge4,x\ne6$. The remaining feasible values are $x=0,2,3,6$. A negative degree-four coefficient requires exactly $a\ge1$ at two, or $a\ge2$ at three or six, and is impossible at zero. This proves both directions, with an earlier signed witness for every excluded feasible input. No vacuous conclusion at an infeasible input is counted.

In the cases forcing nonnegativity [the solutions for $x=3$ and $x=6$ can be listed](lean:D5/S3/Combinatorics/IntegerCones/PrescribedCoordinates.solutions_of_excess_three_and_six): $x=3$ requires $d=e=0$ and $(b,c)=(1,0)$ or $(0,1)$; $x=6$ requires $d=e=0$ and

$$
(b,c)=(2,0),\ (1,1),\ (0,2).
$$

Indeed, the nonnegative degree sum $3b+3c+4d+5e=x$ admits no degree-four or degree-five term at three or six. Every signed witness can still be realized by meromorphic germs $F_\chi(t)=t^{n_\chi}$ whose monitored subgroup products are all holomorphic. They supply no arithmetic Euler factors, common Gamma factors, conductors or global functional equations. Completeness of the observation model is not existence of an actual Artin pole.

## Integral recovery and its single parity obstruction {#sec-om-appc-integral-hecke}

Rational recovery of each label does not imply integral recovery. Retain the actual $A_5$ characters in the table, now allowing $n=(a,b,c,d,e)\in\mathbb Q^5$; a reading is still the dot product of a restriction-multiplicity row with $n$. Let $L\subseteq\mathbb Z^5$ be the integer span of all cyclic-subgroup linear-character rows. Then [$L$ consists exactly of the integer vectors whose first, second, third and fifth coordinates have an even sum](lean:D5/S3/Combinatorics/IntegerCones/LinearReadings.cyclic_rows_span_iff_even):

$$
L=\{x\in\mathbb Z^5:x_0+x_1+x_2+x_4\equiv0\pmod2\}.
$$

**Complete manual proof.** Each of the table's eight distinct cyclic rows satisfies this parity condition. Conversely, select five of them:

$$
\begin{aligned}
q&=(0,1,1,1,2),&r&=(0,1,0,1,1),\\
t&=(0,0,1,1,1),&u&=(1,1,1,0,1),\\
v&=(1,1,1,2,3).
\end{aligned}
$$

They come respectively from a nontrivial $C_3$ twist, the two nontrivial $C_5$ character pairs, the trivial $C_5$ twist and the trivial $C_2$ twist. The following integer rows also belong to $L$:

$$
\begin{aligned}
D&=r+t-q=(0,0,0,1,0),\\
B&=r-D=(0,1,0,0,1),\qquad C=t-D=(0,0,1,0,1),\\
A&=u-B-C=(1,0,0,0,-1),\\
E&=v-u-2D=(0,0,0,0,2).
\end{aligned}
$$

If $x$ satisfies the parity condition, $k=(x_4+x_0-x_1-x_2)/2$ is an integer and $x=x_0A+x_1B+x_2C+x_3D+kE$. Thus these five rows already generate all of $L$. The parity homomorphism onto $\mathbb Z/2\mathbb Z$ is surjective, so $L$ has rank five and index exactly two.

The dual gives the complete obstruction for arbitrary rational coefficients: [every cyclic reading is an integer if and only if](lean:D5/S3/Combinatorics/IntegerCones/LinearReadings.integer_cyclic_readings_iff)

$$
n\in\mathbb Z^5\ \cup\ (h+\mathbb Z^5),\qquad
h=(1/2,1/2,1/2,0,1/2).
$$

Indeed, pairing with the five basis vectors shows that $d,b+e,c+e,a-e,2e$ are integers. If $2e$ is even, every coefficient is integral; if it is odd, the vector lies in the second coset. The converse follows directly from parity. The eight cyclic readings of $h$, in table order, are $(6,3,3,2,2,2,1,1)$, all nonnegative integers, yet $h$ is not a virtual character. This is a rational-coefficient observation model. Integrality of actual Artin local orders comes separately from Brauer meromorphy; it cannot be inferred merely from integral cyclic readings.

One can also read five scalars directly. Temporarily let $q,r,t,u,v$ denote the readings on the five selected rows. Their unique rational inverse is

$$
\begin{aligned}
d&=r+t-q,&e&=(v-u)/2-d,\\
b&=q-t-e,&c&=q-r-e,&a&=v-r-t-e.
\end{aligned}
$$

Thus integer readings come from integer coefficients exactly when $v-u$ is even. The remaining three cyclic rows are $u+2r+2t$, $u+2r+2t-v$ and $u+2r+2t-2q$, respectively for the trivial subgroup, the $C_2$ sign character and the trivial $C_3$ character; a full cyclic array must also satisfy these identities. [Eight integers are the cyclic readings of an integer vector if and only if $v-u$ is even and all three identities hold](lean:D5/S3/Combinatorics/IntegerCones/LinearReadings.cyclic_arrays_iff), and that integer vector is unique.

**An integer inverse from five Hecke readings.** Allow noncyclic subgroups and select

$$
\begin{aligned}
A&=a&&\quad(A_5,1),&H&=e&&\quad(A_4,\omega),\\
P&=a+d&&\quad(A_4,1),&J&=b+c&&\quad(D_5,\varepsilon),\\
R&=b+d+e&&\quad(C_5,\lambda).
\end{aligned}
$$

Here $\omega$ is a nontrivial cubic character of $A_4/V_4$, and $\lambda$ retains the earlier five-cycle label. From here on, capital letters denote scalar readings rather than lattice basis vectors. The integer inverse is

$$
\begin{aligned}
a&=A,&e&=H,&d&=P-A,\\
b&=R-P+A-H,&c&=J-R+P-A+H.
\end{aligned}
$$

Substitution makes both compositions the identity, so every five integer readings have a unique integer preimage, with no parity compatibility condition. The nontrivial $A_4$ row reads only $e$ and detects the half-integral model. Adding it to the cyclic lattice supplies every coordinate unit vector using the earlier lattice basis vectors $A,B,C,D$. The trivial $A_5$ row also completes the lattice, so noncyclic data give one sufficient repair, rather than the only possible extra information.

Five is the minimum number of fixed scalar linear observations. Fewer than five rational rows have a nonzero rational kernel; clearing denominators gives a nonzero integer kernel vector $z$, so $0,z$ have identical readings. The lower bound holds even when recovery is required only on the seven-inequality monoid $M$. The vector $w=(1,1,1,1,1)$ is strictly positive on all seven rows, so a sufficiently large positive integer $N$ puts both $Nw,Nw+z$ in $M$, still indistinguishable. This does not assume that every vector in $M$ is arithmetically realizable.

This bank also minimizes **the sum of the relative degrees over the base field of the fields carrying the individual Hecke factors, counting repeated use of a field once per factor**. Its five degrees are $1,5,5,6,12$, summing to $29$. The complete subgroup table proves optimality: every row except a nontrivial $C_5$ row has equal $\chi_3,\chi_3'$ coordinates. A full-rank bank must contain at least one such degree-$12$ reading and at least four other distinct rows. The four smallest remaining degrees are $1,5,5,6$, attained here. Repeated rows add no rank, and further rows only increase the positive degree sum. This is an exact algebraic cost for the specified observation class, not an estimate of runtime, conductors or actual acquisition cost.

The parts of these three paragraphs that involve only integers combine into the following theorem. The costs of the rows are given numbers here, chosen as the degrees $[A_5:H]$ of the corresponding fields.

::: {.theorem #thm-om-appc-five-readings title="An integer inverse from five readings and the least total cost" lean="D5/S3/Combinatorics/IntegerCones/LinearReadings.five_readings_integer_inverse D5/S3/Combinatorics/IntegerCones/LinearReadings.fewer_than_five_readings_fail D5/S3/Combinatorics/IntegerCones/LinearReadings.least_total_cost_is_twenty_nine"}
Let $v=(a,b,c,d,e)\in\mathbb Z^5$, and let $M$ be as in [@thm-om-appc-seven-inequalities]. The reading of $v$ by an integer row is its dot product with $v$. A list of rows separates $M$ if any two vectors of $M$ with the same reading in every row are equal.

1. For any integers $A,H,P,J,R$ exactly one integer vector satisfies $a=A$, $e=H$, $a+d=P$, $b+c=J$ and $b+d+e=R$, and it is $(A,\ R-P+A-H,\ J-R+P-A+H,\ P-A,\ H)$.
2. Fewer than five integer rows do not separate $M$, whether or not the rows are taken from the subgroup table: two different vectors of $M$ have the same readings in every row. Separating $M$ therefore takes at least five rows.
3. Give the seventeen rows of the subgroup table, in order, the costs $60,30,30,20,20,12,12,12,15,15,10,10,6,6,5,5,1$. Choose any number of rows from the table, where a row may be repeated and is paid for each time. If the chosen rows separate $M$, their total cost is at least $29$. The five rows that read $a$, $e$, $a+d$, $b+c$ and $b+d+e$ separate $M$ and cost exactly $29$.
:::

::: {.proof}
Item 1 is a direct substitution. For item 2 take a nonzero integer vector $z$ on which every row reads zero, and add the same sufficiently large multiple of $(1,1,1,1,1)$ to $0$ and to $z$; both vectors then lie in $M$. For item 3, only two rows, each of cost $12$, have different coefficients for $b$ and $c$, and one of them is needed. At least four other distinct rows are needed as well, and the four smallest costs are $1,5,5,6$. The full proof is checked by the Lean kernel.
:::

## Returning to actual arithmetic orders

Let $K/\mathbb Q$ be finite Galois with group $G$. At a point $0<\operatorname{Re}\rho<1$, assume the actual Artin functions have nonzero meromorphic germs. Artin formalism, including ramified factors, gives

$$
\begin{aligned}
\zeta_{K^H}(s)&=\prod_\chi L(s,\chi)^{a_{H,\chi}},\\
\operatorname{ord}_\rho\zeta_{K^H}
&=\sum_\chi a_{H,\chi}\operatorname{ord}_\rho L(s,\chi).
\end{aligned}
$$

The first identity's exponents come from decomposing $\mathbb C[G/H]$: Frobenius reciprocity identifies each irreducible multiplicity with $\dim V_\chi^H$. This is the standard arithmetic input in the [fixed-field comparison](appendix-c.md#sec-om-appc-symmetry-multiplicity); its global analytic theory is not reconstructed here. The second identity has a complete direct local proof: write each nonzero meromorphic germ as $(s-\rho)^{m_\chi}$ times a holomorphic unit and multiply the finitely many factors. Orders add, including negative ones. If only unramified Euler factors are compared, finitely many omitted factors are units in $\operatorname{Re}s>0$, since Frobenius on inertia invariants has root-of-unity eigenvalues.

Substituting $m_\chi=\operatorname{ord}_\rho L(s,\chi)$ into the reconstruction formulas recovers the **signed** total on every rational orbit from actual intermediate-field orders. Those local-order equations alone leave individual orders within a nonsingleton orbit undetermined. Only if every factor is holomorphic there are all $m_\chi\ge0$, permitting the simplicity classification with any additional actual-function constraints retained. General Artin holomorphy follows neither from these linear equations nor automatically from Dedekind or Dirichlet GRH.

Even nonnegative readings for every subgroup do not imply nonnegative factor orders from the equations alone. For $S_3$, $m=(2,0,-1)$ gives $(e_G,e_3,e_2,e_1)=(2,2,1,0)$. The meromorphic germs $(t^2,1,t^{-1})$ have no pole in any subgroup product although one factor has a pole. This remains a germ model, not actual Artin data; actual induced Hecke identities impose further constraints. It prevents substituting product holomorphy for factor holomorphy.

**Where do actual twisted constraints exclude poles?** The following arithmetic application uses Brauer's meromorphic continuation, Artin multiplicativity and induction, and the identification of one-dimensional Artin functions with finite-order Hecke functions as standard analytic inputs. This is the classical Heilbronn-character method, not a new holomorphy theorem. For the classical real simple-zero conclusion, see H. Heilbronn, *On Real Zeros of Dedekind ζ-Functions* (1973, Section 1, Theorem 1, p. 870, [10.4153/CJM-1973-090-3](https://doi.org/10.4153/CJM-1973-090-3)). Below, the preceding finite norm proof supplies the required local argument, using reality only at the final conjugation step.

More generally, let $K/k$ be finite Galois, $G=\operatorname{Gal}(K/k)$, and again take $0<\operatorname{Re}\rho<1$. Set $n_\chi=\operatorname{ord}_\rho L_k(s,\chi)$. Brauer's theory supplies nonzero meromorphic germs, so these orders are finite integers. For cyclic $C$, $F=K^C$ and linear $\lambda$, induction and Frobenius reciprocity give

$$
\begin{aligned}
L_F(s,\lambda;K/F)
&=L_k(s,\operatorname{Ind}_C^G\lambda;K/k)\\
&=\prod_\chi L_k(s,\chi)^{a_{C,\lambda,\chi}},\\
b_{C,\lambda}
&=\operatorname{ord}_\rho L_F(s,\lambda;K/F)\ge0,\\
m&=\operatorname{ord}_\rho\zeta_K
=\sum_\chi\chi(1)n_\chi.
\end{aligned}
$$

The order equalities use the preceding proof by multiplication of unit germs. Nonnegativity follows because the one-dimensional Artin function of a cyclic extension is a finite-order Hecke function, holomorphic in this open strip. The trivial character's possible pole is at $s=1$, outside the region. **General Hecke GRH is not needed, and higher-dimensional Artin holomorphy is not assumed.** The last equality uses the regular representation decomposition.

The finite norm argument immediately gives two local conclusions. If $\zeta_K(\rho)\ne0$, every irreducible Artin factor is holomorphic and nonzero there. If $\rho$ is a simple zero of $\zeta_K$, every irreducible factor is holomorphic there; exactly one linear factor has a simple zero, and all others are nonzero. Neither conclusion asserts that any specified $\rho$ meets its premise. If $\rho$ is also real, conjugation gives $n_\chi=n_{\bar\chi}$. The unique linear character is therefore real-valued, with image in $\{1,-1\}$, and is trivial or quadratic. This last step requires the real-point condition.

Let $A=K^{[G,G]}$ be the maximal abelian intermediate field. Then

$$
\zeta_A(s)=\prod_{\chi(1)=1}L_k(s,\chi).
$$

Every linear factor is holomorphic in the open strip, so $\zeta_A(\rho)\ne0$ forces all linear orders to vanish. If the same point is a zero of $\zeta_K$, its order cannot be one and must be at least two. For perfect $G$, $A=k$. New Dedekind zeros in general nonabelian extensions thus have a different multiplicity target from an individual primitive factor. No such actual zero is exhibited here. The degree-two cyclic obstruction and the degree-three/four obstructions for all subgroup twists have different input scopes.

**Stronger local consequences for $A_5$.** The induction formula does not require cyclic $H$: every linear $\lambda$ of any $H\le G$ factors through $H/\ker\lambda$ and corresponds to a finite-order Hecke function over $K^H$. The same Brauer meromorphy, Artin induction and one-dimensional reciprocity inputs therefore give $\sum_\chi\langle\chi|_H,\lambda\rangle_H n_\chi\ge0$, without assuming higher-dimensional Artin holomorphy. For $G=A_5$, put $a=\operatorname{ord}_\rho\zeta_k$ and $m=\operatorname{ord}_\rho\zeta_K$ and apply the seven inequalities above.

If $m\le2$, every irreducible factor is holomorphic, and only the trivial factor can have nonzero order, namely $a=m$. If $\zeta_k(\rho)\ne0$ and $m\le3$, every factor is again holomorphic; if $\rho$ is a zero of $\zeta_K$, then $m=3$ and exactly one degree-three factor has a simple zero, all others being nonzero. This follows from the nonnegative-coefficient degree sum $m=3b+3c+4d+5e$. Conversely, a pole in any factor requires $m\ge3$; equality permits only $n_3$, including a simple base-field zero. With nonvanishing base-field zeta it requires $m\ge4$, and equality at this local-order interface permits only $n_4$ and its label exchange. A simple zero of a degree-three factor can contribute a triple zero to the regular product; these are different simplicity questions. These are conditional local conclusions with standard analytic inputs retained. No actual point meeting their premises is exhibited, and no general Artin holomorphy, GRH or all-height simplicity is proved.

The exact [fixed-order classification](#sec-om-appc-exact-a5-pole-depths) also gives a nonmonotone local holomorphy criterion. Retain the same nonzero meromorphic-germ, Artin induction and multiplicativity including ramified factors, one-dimensional Hecke holomorphy and regular Dedekind factorization inputs. The actual $a,m$ then satisfy all seven inequalities. Consequently every irreducible Artin factor is holomorphic at $\rho$ whenever

$$
m=a;\qquad\text{or}\quad a\in\{0,1\},\quad m-a\in\{3,6\}.
$$

In particular, if $\zeta_k(\rho)\ne0$ and $\operatorname{ord}_\rho\zeta_K=6$, the degree-three orders are exactly one of $(2,0),(1,1),(0,2)$, and all other nontrivial factors are nonzero. A simple base-field zero and total order seven give the same nontrivial-factor classification. An individual degree-three factor may still have a double zero. No Hecke GRH is used, and no actual zero or multiplicity is computed. Signed vectors permitted at other feasible multiplicities identify the boundary of the seven inequalities alone; they establish no arithmetic pole.

### Three divisor comparisons left by exact reconstruction {#sec-om-appc-artin-divisor-sandwich}

Now specialize to $\operatorname{Gal}(K/k)=A_5$, retaining the preceding Brauer meromorphy, Artin induction and one-dimensional class field theory inputs. Put $F=K^{A_4}$, $D=K^{D_5}$, $E=K^{C_5}$ and define five actual functions:

$$
\begin{aligned}
Z_0&=\zeta_k,&B_0&=\zeta_F,\\
H_0&=L_F(s,\omega;K/F),&J_0&=L_D(s,\varepsilon;K/D),\\
U_0&=L_E(s,\lambda;K/E).
\end{aligned}
$$

The finite character table and Frobenius reciprocity give

$$
\begin{aligned}
\operatorname{Ind}_{A_4}^{A_5}1&=1+\chi_4,&
\operatorname{Ind}_{A_4}^{A_5}\omega&=\chi_5,\\
\operatorname{Ind}_{D_5}^{A_5}\varepsilon&=\chi_3+\chi_3',&
\operatorname{Ind}_{C_5}^{A_5}\lambda&=\chi_3+\chi_4+\chi_5.
\end{aligned}
$$

Solving the Artin identities, including ramified factors, gives exactly

$$
\begin{aligned}
L_k(s,1)&=Z_0,&L_k(s,\chi_5)&=H_0,\\
L_k(s,\chi_4)&=B_0/Z_0,\\
L_k(s,\chi_3)&=U_0Z_0/(B_0H_0),\\
L_k(s,\chi_3')&=J_0B_0H_0/(U_0Z_0).
\end{aligned}
$$

These are manual rearrangements of standard induction identities, not a new holomorphy theorem. Fix $0<\operatorname{Re}\rho<1$. Ordinary Hecke theory makes all five inputs holomorphic there, without general Hecke GRH. Their germs are nonzero, but their values at $\rho$ may vanish. Let $(A,H,P,J,R)$ be the respective local orders of $(Z_0,H_0,B_0,J_0,U_0)$. All are nonnegative integers, and the factor orders are exactly the preceding integer inverse. Consequently all five Artin factors are **holomorphic at $\rho$ if and only if**

$$
P\ge A,\qquad P+H\le R+A\le J+P+H.
$$

The complete local proof writes a nonzero meromorphic germ as $t^j$ times a holomorphic unit, with $t=s-\rho$. Products add orders, quotients subtract them, and absence of a pole is equivalent to $j\ge0$. The trivial and degree-five factors already have orders $A,H\ge0$; the other three give the three displayed comparisons, including equality and simultaneous zeros. No denominator is assumed nonzero at the selected point. In terms of zero divisors restricted to that point, the same condition is

$$
\operatorname{div}_{\rho}Z_0\le\operatorname{div}_{\rho}B_0,\qquad
\operatorname{div}_{\rho}(B_0H_0)
\le\operatorname{div}_{\rho}(U_0Z_0)
\le\operatorname{div}_{\rho}(J_0B_0H_0).
$$

The seven-inequality monoid in these integer coordinates is exactly

$$
A,H,P,J,R\ge0,\qquad J+P-A\ge0,\qquad
J-R+2P-2A+2H\ge0.
$$

This follows by substituting the integer inverse into the original seven inequalities. Even with all these observations nonnegative, each additional comparison remains independently missing:

| Coefficient vector | Readings $(A,H,P,J,R)$ | Only failed comparison |
| --- | --- | --- |
| $T=(1,1,1,-1,0)$ | $(1,0,0,2,0)$ | $P\ge A$ |
| $U=(0,-1,1,1,0)$ | $(0,0,1,0,0)$ | $R+A\ge P+H$ |
| $U'=(0,1,-1,1,0)$ | $(0,0,1,0,2)$ | $R+A\le J+P+H$ |

All three vectors are previous atoms, each satisfying the other two comparisons and restricting to a genuine character on every proper subgroup. Taking $t^A,t^H,t^P,t^J,t^R$ as the five holomorphic input germs and defining the factors by the quotient formulas realizes their local orders exactly. Such germs supply no arithmetic Euler products, conductors, Gamma factors or global functional equations; they are not number-field $L$-functions. Exact reconstruction identifies the divisor comparisons still requiring proof. Separate input holomorphy, or zero localization alone, supplies none of them.

For a cyclic cubic extension of $\mathbb Q$, the three characters of its Galois group $C_3$ all correspond to Dirichlet characters. Their $L$-functions are holomorphic in the open critical strip, and the [frozen Dirichlet GRH theorem](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) places all their zeros there on the critical line. No new localization problem is asserted here. Simplicity of each actual factor's zeros remains a separate question. Neither the finite reconstruction nor the polynomial model resolves it, or the general Hecke, Dedekind or Artin frontiers.
