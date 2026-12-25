# I.2.3 Cyclic Class Fields and the Finite-Order Hecke Zero Boundary {#sec-ou-appb-cyclic-cutout}

The [certified compact baseline and its evidence limits](appendix-i.md#sec-ou-appi-sota) cover Dirichlet characters; extending the base field requires a separate argument. The [norm-descent boundary in I.2](appendix-b-hecke-frontier.md) leaves a natural question: how does finite-order Hecke GRH over a fixed field relate to Dedekind GRH? The following is a classical manual derivation (`ARGUED`), using [J. S. Milne (2020), Class Field Theory, v4.03, V, Theorems 5.3 and 5.5 and Corollary 5.6, pp. 178–179](https://www.jmilne.org/math/CourseNotes/CFT.pdf) for the cyclic class field and VIII §10, p. 262 for induction. It uses the analytically continued ordinary L-functions throughout.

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
## A single quadratic Hecke detector inside an A5 extension

A cyclic cutout can also lie over an intermediate field of a nonabelian extension. Let $M/k$ be a finite Galois extension of number fields with group $A_5$, and choose a Klein four subgroup $V$ and one of its nontrivial quadratic characters $\psi$. Put $F=M^V$ and $E=M^{\ker\psi}$. Then $[F:k]=15$, $[E:k]=30$, and $E/F$ is quadratic. Class field theory identifies $\psi$ with a finite-order Hecke character over $F$. Write

$$
H(s)=L_F(s,\psi),\qquad R(s)=\frac{\zeta_M(s)}{\zeta_k(s)}.
$$

The quotient is initially an identity of meromorphic functions; at base-field zeros it requires continuation, rather than pointwise division. We will show that $R$ is holomorphic in the open critical strip and has exactly the same zero set as $H$. This is a manual derivation (`ARGUED`) using the class-field and induction theory cited above. It does not assume holomorphy of irreducible Artin functions.

Order the irreducible $A_5$ characters as $(1,\chi_3,\chi'_3,\chi_4,\chi_5)$. Their degrees are $(1,3,3,4,5)$, and their values on involutions are $(1,-1,-1,0,1)$. Since $\psi$ sums to $-1$ on the three nonidentity elements of $V$, Frobenius reciprocity gives

$$
\left\langle\chi\vert_V,\psi\right\rangle
=\frac{\chi(1)-\chi(2A)}4,
\qquad \eta=\operatorname{Ind}_V^{A_5}\psi=(0,1,1,1,1).
$$

Thus all three nontrivial choices of $\psi$ have the same induced character and hence the same full $H$. The other required induction rows follow entry by entry from $|J|^{-1}\sum_{g\in J}\chi(g)\overline{\theta(g)}$:

| Symbol | Character induced from a subgroup | Irreducible multiplicities |
| :--- | :--- | :--- |
| $P$ | $\operatorname{Ind}_{A_4}^{A_5}1$ | $(1,0,0,1,0)$ |
| $Q$ | $\operatorname{Ind}_{S_3}^{A_5}\mathrm{sgn}$ | $(0,1,1,1,0)$ |
| $T$ | $\operatorname{Ind}_{A_4}^{A_5}\omega$ | $(0,0,0,0,1)$ |
| $D$ | $\operatorname{Ind}_{D_5}^{A_5}\mathrm{sgn}$ | $(0,1,1,0,0)$ |
| $U$ | $\operatorname{Ind}_{C_5}^{A_5}\lambda$ | $(0,1,0,1,1)$ |
| $W$ | $\operatorname{Ind}_{C_5}^{A_5}\lambda^2$ | $(0,0,1,1,1)$ |

Here $D_5$ has order ten, and $\omega$ is a nontrivial cubic character of $A_4/V$. Choose a faithful character $\lambda$ of $C_5$ and label the two three-dimensional characters so that $U$ has the displayed row. The same letters denote the full $L$-functions of these induced characters. The function $P$ is the Dedekind $\zeta$ function of a quintic intermediate field; the other five are entire Hecke functions from nontrivial linear characters. All are therefore holomorphic in the open critical strip and are not identically zero, by their right-half-plane Euler products.

These identities retain every ramified finite prime. The local factor is $\det(1-X\operatorname{Fr}_v\mid W_0^{I_v})^{-1}$, where $X=(Nv)^{-s}$ and $W_0$ is the representation. After taking inertia invariants, split the induced representation into blocks indexed by primes upstairs. Each Frobenius cycle of residue degree $f$ contributes $\det(1-X^f A_v)$, where $A_v$ is the local Frobenius action on that block. This is precisely the upstairs factor, including when its invariant space is zero. The full Euler products thus agree for $\operatorname{Re}s>1$, and meromorphic continuation gives the global identities. Deleting ramified factors would not establish them.

The regular character is $(1,3,3,4,5)$. Adding the displayed vectors first gives $\eta=Q+T$, then the analytic identities

$$
\begin{aligned}
H&=QT, & R&=H^2UWT,\\
H^5&=RDQ, & \zeta_M&=PQ^3T^5.
\end{aligned}
$$

The second identity makes $R$ holomorphic in the strip; the second and third together show that $R$ and $H$ have the same zero set. More precisely, at any strip point $\rho$, put $a=\operatorname{ord}_\rho\zeta_k$, $h=\operatorname{ord}_\rho H$, and $r=\operatorname{ord}_\rho R$. These are finite nonnegative integers, and

$$
\max(2h,3h-a)\le r\le5h.
$$

The identities $R=H^2UWT$ and $H^5=RDQ$ give $2h\le r\le5h$. If $p,q,t$ are the nonnegative orders of $P,Q,T$ at $\rho$, then $h=q+t$ and $a+r=p+3q+5t$, so $a+r-3h=p+2t\ge0$. Finally, $\zeta_M=\zeta_kR$ is a product of holomorphic functions. In the zero-location notation above,

$$
\operatorname{ZL}(\zeta_M)
\Longleftrightarrow
\operatorname{ZL}(\zeta_k)\ \text{and}\ \operatorname{ZL}(H).
$$

When $k=\mathbb Q$, the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the base-field condition. The remaining input concerns the zeros of this quadratic Hecke function over the degree-fifteen field $F$. The extension $F/\mathbb Q$ is nonnormal with normal closure $M$, so cyclicity of $E/F$ does not turn $H$ into a Dirichlet function over the rationals. The reduction isolates a single detector; it does not prove its GRH. For a general base field the $\zeta_k$ condition remains a separate input. The argument also proves neither Artin holomorphy nor zero simplicity nor an independent complete human-readable RH proof.

## The ramification cost of the quadratic detector {#sec-ou-appb-a5-ramification}

The quintic subfield discriminant bounds the arithmetic size of the quadratic Hecke input over the degree-fifteen field, without assuming its zero locations. Continue with that quadratic construction, put $E_5=M^{A_4}$ and $F_{20}=M^{C_3}$, and write $D_X$ for the positive absolute discriminant of a number field $X$. This is a manual derivation (`ARGUED`), using the conductor and discriminant formulas in [J.-P. Serre (1979), Local Fields, VI Sections 2–3](https://doi.org/10.1007/978-1-4757-5673-9). The finite arithmetic conductor $q_H=D_FN_{F/\mathbb Q}\mathfrak f_F(\psi)$ includes the Hecke base field's discriminant. The bounds are

$$
\begin{aligned}
q_H&=\frac{D_E}{D_F}=\frac{D_{F_{20}}}{D_{E_5}},\\
D_{E_5}^3&\le q_H\le\frac{D_{E_5}^5}{D_k^{10}},\\
D_{E_5}^4&\le D_{F_{20}}\le\frac{D_{E_5}^6}{D_k^{10}}.
\end{aligned}
$$

Here $E/F$ remains the preceding quadratic extension, with $[E:k]=30$ and $[F:k]=15$. To prove the bounds, let $\pi=\operatorname{Ind}_{A_4}^{A_5}1$ be the five-point permutation representation and $\eta=\operatorname{Ind}_V^{A_5}\psi$ the quadratic detector representation. Their character values are

| Element order | $1$ | $2$ | $3$ | $5$ |
| --- | ---: | ---: | ---: | ---: |
| $\pi$ | 5 | 1 | 2 | 0 |
| $\eta$ | 15 | -1 | 0 | 0 |

The two conjugacy classes of five-cycles give the same column. For $\pi$, count fixed points. For $B=\ker\psi$, the identity $\operatorname{Ind}_B1=\operatorname{Ind}_V1+\eta$ computes the second row by subtracting the thirty-point and fifteen-point coset permutation characters, whose rows are $(30,2,0,0)$ and $(15,3,0,0)$.

For any subgroup $J\le A_5$, let $n_j(J)$ count its elements of order $j$, and put $a_J=15-\dim\eta^J$ and $b_J=5-\dim\pi^J$. Character averaging gives the exact identities

$$
a_J-3b_J=\frac{4n_2(J)+6n_3(J)}{|J|},\qquad
5b_J-a_J=\frac{4n_2(J)+10n_5(J)}{|J|}.
$$

Both right sides are nonnegative. The first vanishes precisely for $J=1$ or $J\simeq C_5$, and the second precisely for $J=1$ or $J\simeq C_3$: after excluding the other element orders, Cauchy's theorem and $|J|\mid60$ give the classification.

At a ramified finite prime $v$ of $k$, take the actual lower ramification groups $G_i$ in a completion of $M$, with inertia group $G_0$. The conductor exponent of a representation $W$ is

$$
a_v(W)=\sum_{i\ge0}\frac{|G_i|}{|G_0|}\operatorname{codim}W^{G_i}.
$$

Only finitely many terms are nonzero. Apply both identities to every $G_i$ and sum with these positive weights to obtain $3a_v(\pi)\le a_v(\eta)\le5a_v(\pi)$. This retains every higher ramification group, including wild ramification. At an unramified prime both conductor exponents are zero. Since the $i=0$ weight is one and $G_i\le G_0$, equality on the left holds precisely for inertia $C_5$, and equality on the right precisely for inertia $C_3$, regardless of ramification depth.

The conductor-discriminant formula identifies $\mathfrak f_k(\pi)$ with the relative discriminant ideal $\mathfrak d_{E_5/k}$. The exponent bounds at every prime give the stronger integral-ideal divisibilities

$$
\mathfrak d_{E_5/k}^{\,3}\mid\mathfrak f_k(\eta)
\mid\mathfrak d_{E_5/k}^{\,5}.
$$

The permutation representation decompositions $\operatorname{Ind}_{C_3}1=\eta+\pi$ and $\operatorname{Ind}_B1=\eta+\operatorname{Ind}_V1$ follow from the character table. Apply the same conductor formula and additivity, then use $D_X=D_k^{[X:k]}N_{k/\mathbb Q}\mathfrak d_{X/k}$, to obtain

$$
q_H=D_k^{15}N_{k/\mathbb Q}\mathfrak f_k(\eta),\qquad
D_{E_5}=D_k^5N_{k/\mathbb Q}\mathfrak d_{E_5/k}.
$$

The equality $q_H=D_E/D_F$ also follows directly from the quadratic conductor-discriminant formula. The two integral ideal quotients have norms $q_H/D_{E_5}^3$ and $D_{E_5}^5/(D_k^{10}q_H)$, both positive integers. Thus, beyond the displayed inequalities, $D_{E_5}^3\mid q_H$ and $D_k^{10}q_H\mid D_{E_5}^5$. Equality in the global lower bound holds precisely when every ramified finite prime has inertia $C_5$; equality in the upper bound holds precisely when each has inertia $C_3$. With no finite ramification both conditions hold and the endpoints coincide.

The constants $3$ and $5$ are locally optimal: tame inertia $C_5$ gives $(a_v(\eta),a_v(\pi))=(12,4)$, and tame inertia $C_3$ gives $(10,2)$. Actual examples are the cyclic tame extensions $\mathbb Q_{11}(\sqrt[5]{11})/\mathbb Q_{11}$ and $\mathbb Q_7(\sqrt[3]{7})/\mathbb Q_7$: Hensel lifting supplies the required roots of unity, and Eisenstein's criterion gives the degrees. No global $A_5$ field attaining either endpoint is asserted. These conductor and discriminant comparisons are independent of GRH and establish no runtime, Artin holomorphy or new zero-location result.

## Two Quintic Hecke Inputs over a Degree-Twelve Intermediate Field {#sec-ou-appb-a5-quintic-cutout}

A cyclic cutout can also lie inside a nonsolvable extension. The [degree-twenty A5 comparison](appendix-i-a5-positive-factors.md) uses one subfield zeta input; choosing an order-five subgroup lowers the intermediate field's relative degree to twelve, but requires control of two Hecke functions. This remains a manual derivation (`ARGUED`) using the classical induction and holomorphy above, not a new GRH proof.

Let $M/k$ be a finite Galois extension of number fields with group $G=A_5$. Choose $C_5=\langle c\rangle$, where $c=(0\,1\,2\,3\,4)$, put $F=M^{C_5}$, and view a faithful character $\psi$ as the corresponding primitive finite-order Hecke character of $F$. Then

$$
[F:k]=12,\qquad [M:F]=5,\qquad
Z=\zeta_F,\quad U=L_F(\cdot,\psi),\quad V=L_F(\cdot,\psi^2).
$$

The even permutation $w=(1\,4)(2\,3)$ satisfies $wcw^{-1}=c^{-1}$ and induces an automorphism of $F$ preserving absolute ideal norms. Equivariance of class-field reciprocity and reindexing the full Euler products give equalities at the same argument:

$$
L_F(s,\psi)=L_F(s,\psi^4),\qquad
L_F(s,\psi^2)=L_F(s,\psi^3),\qquad
\zeta_M=ZU^2V^2.
$$

Prove these first in the half-plane of absolute convergence, then continue. The normalizer orbits on characters are $\{0\},\{1,4\},\{2,3\}$ and do not identify $U$ with $V$; complex conjugation alone would also conjugate the argument. The preceding local determinant proof retains every ramified prime: with $t=(N\mathfrak p)^{-s}$, the local denominator is $(1-t^f)^{5/(ef)}$, or $1-t$ in the totally ramified case.

**No additional subfield-zeta hypothesis is needed.** Separate the base factor by putting $R=\zeta_M/\zeta_k$ and $K=UV$. The quotient means the continued meromorphic germ, including continuation across removable singularities. Choose $A\simeq A_4$ and $D_5\le G$, let $\omega$ be a nontrivial cubic character of $A/V_4$ and $\epsilon$ the sign character of the order-ten group $D_5$, and write $P=\zeta_{M^A}$, $T=L_{M^A}(\cdot,\omega)$ and $D=L_{M^{D_5}}(\cdot,\epsilon)$. Ordering irreducible characters by dimension gives these induction multiplicities:

| Function or representation | $1$ | $\chi_3$ | $\chi_3'$ | $\chi_4$ | $\chi_5$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $P$ | 1 | 0 | 0 | 1 | 0 |
| $T$ | 0 | 0 | 0 | 0 | 1 |
| $D$ | 0 | 1 | 1 | 0 | 0 |
| $U$ | 0 | 1 | 0 | 1 | 1 |
| $V$ | 0 | 0 | 1 | 1 | 1 |
| Regular representation | 1 | 3 | 3 | 4 | 5 |

The first two rows were computed by character averaging in the degree-twenty comparison. On the order-five subgroup, the restrictions of $\chi_3,\chi_3',\chi_4,\chi_5$ are respectively $1+\psi+\psi^4$, $1+\psi^2+\psi^3$, $\psi+\psi^2+\psi^3+\psi^4$ and $1+\psi+\psi^2+\psi^3+\psi^4$, so reciprocity gives the two quintic-character rows. The group $D_5$ has five involutions and four nontrivial order-five elements; averaging against its sign character gives the row for $D$. Adding rows verifies the full identities

$$
R=K^2DT,\qquad \zeta_k^2K^3=RP^2T.
$$

Equal characters give isomorphic complex representations; the inertia-invariant determinant argument above applies at ramified primes as well. These are therefore identities of full L-functions. The nontrivial finite-order Hecke factors are entire, $P,\zeta_k$ are holomorphic in the open critical strip, and the first identity also makes $R$ holomorphic there. Euler products ensure none is identically zero. At any point $\rho$ in the strip, let $a,u,v,r$ be the nonnegative zero orders of $\zeta_k,U,V,R$, respectively, and put $n=u+v$. Then

$$
\begin{aligned}
r&=2n+\operatorname{ord}_\rho D+\operatorname{ord}_\rho T,\\
2a+3n&=r+2\operatorname{ord}_\rho P+\operatorname{ord}_\rho T,\\
2n&\le r\le3n+2a.
\end{aligned}
$$

At every off-line point, nonvanishing of the three inputs gives $a=n=0$, hence $r=0$. Conversely, the positive holomorphic product $\zeta_M=\zeta_kR$ and the lower bound imply nonvanishing of the base and both Hecke factors. Thus

$$
\operatorname{ZL}(\zeta_M)
\Longleftrightarrow
\operatorname{ZL}(\zeta_k)\land\operatorname{ZL}(U)\land\operatorname{ZL}(V).
$$

This assumes no holomorphy of irreducible Artin factors. The product $K$ packages two Hecke functions; it is not the Hecke function of one linear character, and no conductor or runtime comparison is made. When $k=\mathbb Q$, frozen [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the base input. The normal closure of $F$ is $M$, since in the simple group $A_5$ the core of $C_5$ is trivial; being cyclic over a degree-twelve field does not turn the two new inputs into rational Dirichlet functions. Zero control for $U,V$ remains `OPEN`; general Dedekind, Hecke and Artin GRH, on-line Artin poles, zero simplicity and an independent complete human RH proof retain their separate boundaries.

[I.2.5](appendix-i-a5-orders-and-pick-tests.md) gives the sharp order ranges and the exact and noisy tests for poles.
