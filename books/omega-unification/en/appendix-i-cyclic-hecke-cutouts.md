# I.2.2 Cyclic Class Fields and the Finite-Order Hecke Zero Boundary {#sec-ou-appb-cyclic-cutout}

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

## Formalization boundary

This section is a manual class-field and analytic-continuation argument. Mathlib’s totalized `NumberField.dedekindZeta` ideal `LSeries`, and the imported Hecke theory’s real continuation near $s=1$, do not by themselves provide the complex critical-strip continuation used here. Consequently this bridge adds no frozen GID or `LEAN ✓` badge; a future formalization must supply that missing continuation API before reusing the product argument in Lean.
