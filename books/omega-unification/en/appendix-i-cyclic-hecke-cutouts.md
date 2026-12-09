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

## A single-zeta detector for an A5 extension {#sec-ou-appb-a5-cubic-detector}

A nonsolvable extension also admits an exact reduction to one Dedekind zeta zero-location condition. This remains a manual derivation (`ARGUED`), using full Artin induction and classical Hecke holomorphy, without assuming Artin's entireness conjecture. Let $M/k$ be a number-field extension with Galois group $G=A_5$, choose a subgroup $C$ of order three, and put $F_3=M^C$, so $[F_3:k]=20$. The key is to express both $\zeta_{F_3}$ and $\zeta_M$ as products of positive integer powers of the same holomorphic factors.

Choose subgroups $A\simeq A_4$, $B\simeq S_3$, and put $E=M^A$, $J=M^B$. Let $\omega$ be a nontrivial cubic character of $A/V_4$ and $\epsilon$ the nontrivial sign character of $B/C_3$; class field theory identifies them with finite-order Hecke characters over $E$ and $J$. Write

$$
P=\zeta_E,\qquad Q=L_J(\cdot,\epsilon),\qquad
T=L_E(\cdot,\omega),\qquad Z_3=\zeta_{F_3}.
$$

On the open strip $S=\{s:0<\operatorname{Re}s<1\}$, $P$ is holomorphic and $Q,T$ are entire; their Euler products ensure that none is identically zero. Label the five irreducible characters by dimension as $1,\chi_3,\chi_3',\chi_4,\chi_5$. Frobenius reciprocity gives the following table, where $\lambda$ is either nontrivial character of $C$.

| Induced character | $1$ | $\chi_3$ | $\chi_3'$ | $\chi_4$ | $\chi_5$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $\operatorname{Ind}_A^G1$ | 1 | 0 | 0 | 1 | 0 |
| $\operatorname{Ind}_B^G\epsilon$ | 0 | 1 | 1 | 1 | 0 |
| $\operatorname{Ind}_A^G\omega$ | 0 | 0 | 0 | 0 | 1 |
| $\operatorname{Ind}_C^G1$ | 1 | 1 | 1 | 2 | 1 |
| $\operatorname{Ind}_C^G\lambda$ | 0 | 1 | 1 | 1 | 2 |
| Regular character | 1 | 3 | 3 | 4 | 5 |

These rows can be checked directly by character averaging: $A_4$ has three involutions and eight 3-cycles, with $\omega$ equal to $1$ on $V_4$ and to inverse cubic roots of unity on the two four-element 3-cycle classes; $S_3$ has three involutions and two 3-cycles, with $\epsilon$ equal to $-1$ on the former and $1$ on the latter. The first three rows sum to the fourth, and their combination with coefficients $1,3,5$ is the regular row. The fifth row is the same for both nontrivial $\lambda$. Full Artin factorization therefore gives

$$
\begin{aligned}
Z_3&=PQT,\\
U_3:=L_{F_3}(\cdot,\lambda)&=QT^2,\\
\zeta_M&=PQ^3T^5=Z_3U_3^2.
\end{aligned}
$$

Equality of the two cubic Hecke functions follows here from equality of their induced characters. Every identity retains ramified primes: for a representation $V$, the local factor is defined on inertia invariants as $\det(1-(N\mathfrak p)^{-s}\operatorname{Fr}_{\mathfrak p}\mid V^{I_{\mathfrak p}})^{-1}$. After taking inertia invariants in each prime block of the induced space, Frobenius cycles through $f$ spaces, where $f$ is the residue degree; if $D$ is its wrap-around map, the determinant is $\det(1-t^fD)$. This includes zero invariant spaces. Compare the full Euler products first on $\operatorname{Re}s>1$, then continue meromorphically to obtain the displayed identities.

Fix $\rho\in S$, let $x,y,h$ be the orders of $P,Q,T$, and put $z=\operatorname{ord}_\rho Z_3$, $m=\operatorname{ord}_\rho\zeta_M$. Holomorphy gives $x,y,h\ge0$, so

$$
\begin{aligned}
z&=x+y+h,&m&=x+3y+5h,\\
0&\le z\le m\le5z,&m-z&=2y+4h.
\end{aligned}
$$

In particular, $z=0$ if and only if $m=0$, giving $\operatorname{ZL}(Z_3)\Longleftrightarrow\operatorname{ZL}(\zeta_M)$. No separate zero-location condition on $U_3$ is needed: the positive factorizations supplied by noncyclic subgroups provide this step. One cannot simply delete $U_3$ from the cyclic product: the virtual-character order vector $(0,1,1,-1,0)$ has nonnegative multiplicities on every cyclic restriction and $z=0,m=2$, but its $\operatorname{Ind}_A^G1$ order is $-1$, contradicting intermediate-field zeta holomorphy.

The bounds are sharp in the local order-observation model, without asserting that actual arithmetic zeros attain them. The trivial character and $\chi_5$ give $m/z=1,5$. More precisely, under nonnegativity of all Hecke orders induced from subgroup linear characters, the integer projection is exactly $z\ge0$, $z\le m\le5z$, $m\equiv z\pmod2$: for such $(z,m)$, take $t=(m-z)/2$, $h=\max(0,t-z)$, $y=t-2h$, $x=z-y-h$. All three are nonnegative, and the genuine character $x\cdot1+y\chi_3'+h\chi_5$ realizes the pair. If $\zeta_k(\rho)\ne0$, then also $2z\le m$: writing the Artin orders as $(a,b,c,d,e)$ gives $a=0$, while the sign character of a dihedral subgroup $D_5$ induces $\chi_3+\chi_3'$, so Hecke holomorphy gives $b+c\ge0$ and hence $m-2z=b+c+3e\ge0$. The pure character $\chi_4$ attains this lower bound.

Minimality of degree twenty is likewise restricted to this universal model of one intermediate-field zeta report. The subgroup classification of $A_5$ gives all indices below twenty as $1,5,6,10,12,15$, with invariant-dimension rows $(1,0,0,0,0)$, $(1,0,0,1,0)$, $(1,0,0,0,1)$, $(1,0,0,1,1)$, $(1,1,1,0,1)$, $(1,0,0,1,2)$, respectively. Index twelve misses $\chi_4$; every other row misses a three-dimensional character. Taking that genuine irreducible as the order vector makes every subgroup linear-character reading nonnegative, that zeta order zero, and the regular order positive. This is neither an actual number-field counterexample nor a comparison of other analytic methods, conductors, or computational costs. For $k=\mathbb Q$, the core of $C$ is trivial, so $F_3$ has normal closure $M$; its zero location remains an open input outside the proved Dirichlet family.

## One A5 extension and three Hecke functions {#sec-ou-appb-a5-quintic-cutout}

The quintic cutout offers a different tradeoff: the intermediate field's relative degree drops from twenty to twelve, while retaining three zero-location conditions. This is still a manual derivation (`ARGUED`). For the same $A_5$ extension $M/k$, choose $C_5=\langle c\rangle$, where $c=(0\,1\,2\,3\,4)$, and put $F=M^{C_5}$. Then $[F:k]=12$ and $M/F$ is cyclic of degree five. View a faithful character $\psi$ of $C_5$ as the corresponding primitive finite-order Hecke character of $F$, and write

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

The single cubic-resolvent zeta condition and the three quintic-cutout conditions are also equivalent to a precise Artin boundary. For each irreducible character $\chi$ of $A_5$, let $\mathcal A_\chi(s)=L_k(s,\chi)$ be its ordinary Artin function with the meromorphic continuation supplied by Brauer theory. Nonvanishing on $\operatorname{Re}s>1$ ensures a nonzero meromorphic germ at every point, with finite integer order $n_\chi=\operatorname{ord}_\rho\mathcal A_\chi$; negative order means a pole. The full regular-representation factorization gives

$$
\Theta=\sum_\chi n_\chi\chi,\qquad
\Theta(1)=\sum_\chi\chi(1)n_\chi
          =\operatorname{ord}_\rho\zeta_M.
$$

The essential input uses induction from **every** cyclic subgroup $D\le A_5$ and **every** linear character $\lambda$ of $D$, beyond the chosen $C$ or $C_5$. Full Artin induction and Frobenius reciprocity give

$$
b_{D,\lambda}
=\langle\operatorname{Res}_D\Theta,\lambda\rangle_D
=\operatorname{ord}_\rho L_{M^D}(s,\lambda)\ge0
\qquad(\rho\in S).
$$

The last step uses classical Hecke holomorphy, without assuming GRH for these functions. Induction also retains ramified factors: restrict the induced representation to a decomposition group and take inertia invariants. For a prime of residue degree $f$, its block cyclically permutes $f$ coefficient spaces, with wrap-around map equal to the prime's Frobenius map $B$. The identity $\det(1-tT)=\det(1-t^fB)$ gives its local factor, since $N\mathfrak q=(N\mathfrak p)^f$. Multiplying these blocks gives the full induction formula.

If $\operatorname{ZL}(\zeta_M)$ holds and $\rho\in S$ is off the critical line, then $\Theta(1)=0$. On each cyclic subgroup, the nonnegative integer multiplicities $b_{D,\lambda}$ sum to zero, so all vanish. Every group element belongs to the cyclic subgroup it generates, hence $\Theta$ vanishes everywhere. Irreducible-character orthogonality gives $n_\chi=0$ for every $\chi$. The converse follows immediately from the regular-representation order sum. Thus the single $Z_3$ condition and the three quintic-cutout conditions are also equivalent to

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

In this same on-line model, $\operatorname{ord}Z_3=1$, $m=3$, and $(\operatorname{ord}P,\operatorname{ord}Q,\operatorname{ord}T)=(0,1,0)$. Noncyclic subgroups do not exclude it either: nonnegativity of all subgroup linear-character induction rows reduces to $a,e,a+d,b+c,b+c+d,b+d+e,c+d+e\ge0$, whose seven entries here are $(1,0,0,2,1,0,0)$. The single-zeta detector therefore retains the on-line pole obstruction and does not imply zero simplicity.

## Formalization boundary

This section is a manual class-field, character, and analytic-continuation argument. Mathlib’s totalized `NumberField.dedekindZeta` ideal `LSeries`, and the imported Hecke theory’s real continuation near $s=1$, do not by themselves provide the complex critical-strip continuation used here. The Artin argument additionally needs full local induction and nonzero meromorphic-germ orders linked to the actual arithmetic functions. Consequently this bridge adds no frozen GID or `LEAN ✓` badge. A future formalization must supply these analytic and arithmetic interfaces; merely assuming them would not prove general GRH.
