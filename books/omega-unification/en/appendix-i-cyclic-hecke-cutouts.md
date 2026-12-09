# I.2.3 Cyclic Class Fields and the Finite-Order Hecke Zero Boundary {#sec-ou-appb-cyclic-cutout}

The [norm-descent boundary in I.2](appendix-b-hecke-frontier.md) leaves a natural question: how does finite-order Hecke GRH over a fixed field relate to Dedekind GRH? The following is a classical manual derivation (`ARGUED`), using [Milne, Class Field Theory, V, Theorems 5.3 and 5.5 and Corollary 5.6](https://www.jmilne.org/math/CourseNotes/CFT.pdf) for the cyclic class field and VIII §10 for induction. It uses the analytically continued ordinary L-functions throughout.

## The character determines its cyclic field

For a meromorphically continued function $F$, write $\operatorname{ZL}(F)$ for the assertion that every zero $\rho$ with $0<\operatorname{Re}\rho<1$ satisfies $\operatorname{Re}\rho=1/2$. Fix a number field $K$. Let $C_K$ be the idele class group and $\psi:C_K\to\mathbb C^\times$ a continuous character of exact finite order $n$. Its kernel is open of index $n$, since its image is cyclic of order $n$. Class field theory identifies this kernel with the norm subgroup of a cyclic extension $L_\psi/K$, with

$$
\operatorname{Gal}(L_\psi/K)\simeq C_n,
\qquad [L_\psi:K]=n.
$$

Any abelian extension through which $\psi$ factors has norm subgroup contained in $\ker\psi$, so it contains $L_\psi$ by the reverse-inclusion correspondence. This is the minimal cyclic field cut out by the character. The induced character on $G$ is faithful, so its powers $\psi^j$, $0\le j<n$, are all characters of $G$. Real-place sign characters are included; the defining modulus retains its infinite places.

## Full local factors and the zeta product

Set $G=\operatorname{Gal}(L_\psi/K)$. For a finite prime $\mathfrak p$ of $K$, let $I$ be its inertia subgroup of order $e$, let $f$ be the residue degree, and put $g=[L_\psi:K]/(ef)$, the number of primes above it. Frobenius is an element of $G/I$; every character trivial on $I$ has a well-defined value on it. With primitive characters and all ramified Euler factors retained, the local determinant identity is

$$
\prod_{\substack{\chi\in\widehat{\operatorname{Gal}(L_\psi/K)}\\\chi\vert_I=1}}
 \bigl(1-\chi(\operatorname{Frob}_{\mathfrak p})\,(N\mathfrak p)^{-s}\bigr)
   =\bigl(1-(N\mathfrak p)^{-fs}\bigr)^g.
$$

Put $T=(N\mathfrak p)^{-s}$ and let $P$ be Frobenius translation on $G/I$. This permutation has $g$ cycles of length $f$, each contributing $1-T^f$ to $\det(1-TP)$. The Fourier eigenlines are the characters trivial on $I$, giving the left side. A character nontrivial on $I$ has no inertia-invariant vector and contributes local factor $1$. This proves the identity at every finite prime, including ramified ones, rather than deleting those primes. Multiplying over primes first in $\operatorname{Re}s>1$ and then continuing gives

$$
\zeta_{L_\psi}(s)=\prod_{j=0}^{n-1}L_K(s,\psi^j).
$$

## Holomorphy prevents cancellation

Classical Hecke analytic continuation (the Tate-thesis reference in Milne VIII §10) makes every factor holomorphic in the open critical strip: the trivial power is $\zeta_K$, and a nontrivial finite-order character has an entire Hecke $L$-function. Hence local Taylor orders add,

$$
m_{\zeta_{L_\psi}}(\rho)=\sum_{j=0}^{n-1}m_{L_K(\psi^j)}(\rho),
$$

The factors are not identically zero, by their Euler products for $\operatorname{Re}s>1$, so these are finite nonnegative orders. Thus no zero can be hidden by cancellation. Bare meromorphic factorization would not suffice: $(s-\rho)(s-\rho)^{-1}=1$ hides a factor zero with a pole. Therefore

$$
\operatorname{ZL}(\zeta_{L_\psi})
\Longleftrightarrow
\bigl[\forall j\in\{0,\ldots,n-1\},\ \operatorname{ZL}(L_K(\cdot,\psi^j))\bigr].
$$

At the level of zero locations, conjugation pairs $j$ with $n-j$, so it suffices to check $0\le j\le\lfloor n/2\rfloor$; equality of the two functions at the same complex argument is a stronger symmetry and is not automatic. The case $n=1$ gives $L_\psi=K$. Including the trivial power is essential: it records the base-field zeta function.

It follows, for each fixed $K$, that

$$
\bigl[\operatorname{ZL}(L_K(\cdot,\psi))\text{ for every finite-order }\psi\bigr]
\Longleftrightarrow
\bigl[\operatorname{ZL}(\zeta_L)\text{ for every finite cyclic }L/K\text{, including }L=K\bigr].
$$

The reverse implication uses the cutout of $\psi$; the forward implication applies the product to every cyclic extension. Quantifying $K$ over all number fields gives the equivalence of Dedekind GRH for all number fields and finite-order Hecke GRH for all number fields. This is a classical `ARGUED` reduction, not a proof of either open assertion. It does not address general infinite-order Hecke characters or higher-rank automorphic functions.

## The abelian case and the remaining cubic benchmark

In particular, every finite **abelian** extension of $\mathbb Q$ is covered as a written consequence of the frozen Dirichlet family, by decomposing its regular Galois representation into character lines, whose full Hecke factors are primitive Dirichlet $L$-functions. The local determinant argument above also applies to this abelian group. The frozen [Dirichlet zero-location theorem](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) controls each factor; the aggregate Dedekind deduction remains `ARGUED`. A cyclic extension of an arbitrary base field need not be abelian over $\mathbb Q$, so this consequence does not close general Dedekind, Hecke, or Artin GRH.

The [existing cubic benchmark](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke) makes the remaining boundary visible. For $f(x)=x^3-x-1$, the splitting field $H$ contains $K=\mathbb Q(\sqrt{-23})$ with $H/K$ cyclic cubic and a nontrivial class character $\psi$ of order $3$. Conjugation exchanges $\psi$ and $\psi^{-1}$ while preserving ideal norms, so

$$
\zeta_H(s)=\zeta_K(s)L_K(s,\psi)^2.
$$

The quadratic factor $\zeta_K$ is covered by the written Dirichlet factorization in I.2; the new factor $L_K(s,\psi)$ is exactly the unreduced dihedral frontier. Controlling its zeros remains `OPEN`. This reduction also resolves neither zeta-zero simplicity nor an independent complete human-readable RH proof.

## One A5 extension and three Hecke functions {#sec-ou-appb-a5-quintic-cutout}

The same mechanism extends the cubic example to an exact zero-location boundary for a nonsolvable extension. This is still a manual derivation (`ARGUED`). Let $M/k$ be a finite Galois extension of number fields with group $A_5$. Choose $C_5=\langle c\rangle$, where $c=(0\,1\,2\,3\,4)$, and put $F=M^{C_5}$. Then $[F:k]=12$ and $M/F$ is cyclic of degree five. View a faithful character $\psi$ of $C_5$ as the corresponding primitive finite-order Hecke character of $F$, and write

$$
Z(s)=\zeta_F(s),\qquad
U(s)=L_F(s,\psi),\qquad V(s)=L_F(s,\psi^2).
$$

The even permutation $w=(1\,4)(2\,3)$ satisfies $wcw^{-1}=c^{-1}$ and induces a $k$-automorphism of $F$. It preserves absolute ideal norms and conjugates inertia and Frobenius; equivariance of class-field reciprocity carries $\psi$ to $\psi^{-1}$. Reindexing the full Euler product by this automorphism in the half-plane of absolute convergence, and then continuing, gives identities at the same $s$:

$$
\begin{aligned}
L_F(s,\psi)&=L_F(s,\psi^4),\\
L_F(s,\psi^2)&=L_F(s,\psi^3),\\
\zeta_M(s)&=Z(s)U(s)^2V(s)^2.
\end{aligned}
$$

These equalities use the normalizer action; complex conjugation alone also conjugates $s$. The normalizer orbits on characters are $\{0\},\{1,4\},\{2,3\}$ and do not identify $U$ with $V$. The preceding local determinant proof retains every ramified prime: at a prime of $F$, put $t=(N\mathfrak p)^{-s}$. The local denominator is $(1-t^f)^{5/(ef)}$; in the totally ramified case $e=5,f=1$, it is exactly $1-t$.

The three factors are holomorphic and not identically zero on $S=\{s:0<\operatorname{Re}s<1\}$, so their zero orders satisfy

$$
m_{\zeta_M}(\rho)=m_Z(\rho)+2m_U(\rho)+2m_V(\rho).
$$

Every term on the right is nonnegative. Thus $\operatorname{ZL}(\zeta_M)$ holds if and only if $\operatorname{ZL}(Z),\operatorname{ZL}(U),\operatorname{ZL}(V)$ all hold. When $k=\mathbb Q$, $F$ has degree twelve and normal closure $M$: the core of $C_5$ is a proper normal subgroup of the simple group $A_5$, hence trivial. These three functions therefore remain outside the proved Dirichlet family; cyclic over $F$ does not mean abelian over $\mathbb Q$.

## Off-line Artin divisor confinement and the on-line obstruction

The three zero-location conditions also connect to a precise Artin boundary. For each irreducible character $\chi$ of $A_5$, let $\mathcal A_\chi(s)=L_k(s,\chi)$ be its ordinary Artin function with the meromorphic continuation supplied by Brauer theory. Nonvanishing on $\operatorname{Re}s>1$ ensures a nonzero meromorphic germ at every point, with finite integer order $n_\chi=\operatorname{ord}_\rho\mathcal A_\chi$; negative order means a pole. The full regular-representation factorization gives

$$
\Theta=\sum_\chi n_\chi\chi,\qquad
\Theta(1)=\sum_\chi\chi(1)n_\chi
          =\operatorname{ord}_\rho\zeta_M.
$$

The essential input uses induction from **every** cyclic subgroup $D\le A_5$ and **every** linear character $\lambda$ of $D$, beyond the chosen $C_5$. Full Artin induction and Frobenius reciprocity give

$$
b_{D,\lambda}
=\langle\operatorname{Res}_D\Theta,\lambda\rangle_D
=\operatorname{ord}_\rho L_{M^D}(s,\lambda)\ge0
\qquad(\rho\in S).
$$

The last step uses classical Hecke holomorphy, without assuming GRH for these functions. Induction also retains ramified factors: restrict the induced representation to a decomposition group and take inertia invariants. For a prime of residue degree $f$, its block cyclically permutes $f$ coefficient spaces, with wrap-around map equal to the prime's Frobenius map $B$. The identity $\det(1-tT)=\det(1-t^fB)$ gives its local factor, since $N\mathfrak q=(N\mathfrak p)^f$. Multiplying these blocks gives the full induction formula.

If $\operatorname{ZL}(\zeta_M)$ holds and $\rho\in S$ is off the critical line, then $\Theta(1)=0$. On each cyclic subgroup, the nonnegative integer multiplicities $b_{D,\lambda}$ sum to zero, so all vanish. Every group element belongs to the cyclic subgroup it generates, hence $\Theta$ vanishes everywhere. Irreducible-character orthogonality gives $n_\chi=0$ for every $\chi$. The converse follows immediately from the regular-representation order sum. Thus the three Hecke zero-location conditions are also equivalent to

$$
\operatorname{ord}_\rho\mathcal A_\chi=0
\quad\text{for every }\chi\text{ and every }
\rho\in S,\ \operatorname{Re}\rho\ne1/2.
$$

Order zero means that the meromorphic germ is holomorphic and nonvanishing, excluding both zeros and poles. It does not interpret an arbitrary totalized value at a pole. This is Heilbronn's degree-zero virtual-character argument. It still allows Artin poles on the critical line and does not prove Artin's entire-continuation conjecture.

A local germ calculation displays this limitation. Label the five irreducible characters by dimension as $1,\chi_3,\chi_3',\chi_4,\chi_5$, with $\chi_3|_{C_5}=1+\psi+\psi^4$. The other restrictions are respectively $1$, $1+\psi^2+\psi^3$, $\psi+\psi^2+\psi^3+\psi^4$, and $1+\psi+\psi^2+\psi^3+\psi^4$. Reciprocity therefore gives

$$
\begin{aligned}
\operatorname{Ind}_{C_5}^{A_5}1&=1+\chi_3+\chi_3'+\chi_5,\\
\operatorname{Ind}_{C_5}^{A_5}\psi&=\chi_3+\chi_4+\chi_5,\\
\operatorname{Ind}_{C_5}^{A_5}\psi^2&=\chi_3'+\chi_4+\chi_5.
\end{aligned}
$$

Take $\rho$ on the line, put $t=s-\rho$, and model the local germs by $\mathcal A_j=t^{n_j}$ with order vector $(n_1,n_3,n_3',n_4,n_5)=(1,1,1,-1,0)$. The three induction rows give $(\operatorname{ord}Z,\operatorname{ord}U,\operatorname{ord}V)=(3,0,0)$; the regular order is $1+3+3-4=3$, yet the degree-four factor has a pole. Even every cyclic restriction has nonnegative linear multiplicities: $(1,2)$ on $C_2$, $(1,1,1)$ on $C_3$, and $(3,0,0,0,0)$ on $C_5$. These follow by finite Fourier decomposition from the values $3,-1,0,3$ of $\Theta$ at the identity and elements of orders two, three, and five. This is a local inference obstruction, with no assertion that these germs are number-field $L$-functions. Critical-line zero location and elimination of on-line poles are different analytic tasks.

## Formalization boundary

This section is a manual class-field, character, and analytic-continuation argument. Mathlib’s totalized `NumberField.dedekindZeta` ideal `LSeries`, and the imported Hecke theory’s real continuation near $s=1$, do not by themselves provide the complex critical-strip continuation used here. The Artin argument additionally needs full local induction and nonzero meromorphic-germ orders linked to the actual arithmetic functions. Consequently this bridge adds no frozen GID or `LEAN ✓` badge. A future formalization must supply these analytic and arithmetic interfaces; merely assuming them would not prove general GRH.
