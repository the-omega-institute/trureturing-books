# I.2.4 Positive Hecke Factors for a Degree-Twenty Subfield of an A5 Extension {#sec-ou-appb-a5-cubic-detector}

The [cubic example in I.2](appendix-b-hecke-frontier.md#sec-ou-appb-cubic-hecke) isolates the missing input in one Hecke function. For a nonsolvable extension, the zero location of the entire Galois field can also be reduced to that of one smaller subfield. This is a classical manual derivation (`ARGUED`), using Artin induction and Hecke holomorphy as in [Milne, Class Field Theory, VIII §10](https://www.jmilne.org/math/CourseNotes/CFT.pdf); ramified primes are handled by the local determinant calculation below. It assumes no Artin entireness conjecture. Write $\operatorname{ZL}(L)$ for the assertion that every zero of $L$ in the open strip has $\operatorname{Re}s=1/2$. Let $M/k$ be a finite Galois extension of number fields with group $G=A_5$, choose a subgroup $C$ of order three, and put $F_3=M^C$, so $[F_3:k]=20$. The key is to express both $\zeta_{F_3}$ and $\zeta_M$ as products of positive integer powers of the same holomorphic factors.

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

This comparison proves neither zero-location input. Even when $k=\mathbb Q$, the normal closure of $F_3$ is the nonabelian field $M$: simplicity of $A_5$ makes the intersection of all conjugates of its order-three subgroup $C$ trivial. Thus this degree-twenty zeta function falls outside the abelian-extension case directly controlled by [Appendix I's frozen Dirichlet family](appendix-i.md#sec-ou-appi-sota). The comparison also does not exclude on-line poles of irreducible Artin factors, prove zero simplicity, or supply a complete independent human RH proof. It reduces the number of required zero-location inputs. Conductor and archimedean sizes admit the separate comparison below.

The bounds are sharp in the local order-observation model, without asserting that actual arithmetic zeros attain them. The trivial character and $\chi_5$ give $m/z=1,5$. More precisely, under nonnegativity of all Hecke orders induced from subgroup linear characters, the integer projection is exactly $z\ge0$, $z\le m\le5z$, $m\equiv z\pmod2$: for such $(z,m)$, take $t=(m-z)/2$, $h=\max(0,t-z)$, $y=t-2h$, $x=z-y-h$. All three are nonnegative, and the genuine character $x\cdot1+y\chi_3'+h\chi_5$ realizes the pair. If $\zeta_k(\rho)\ne0$, then also $2z\le m$: writing the Artin orders as $(a,b,c,d,e)$ gives $a=0$, while the sign character of a dihedral subgroup $D_5$ induces $\chi_3+\chi_3'$, so Hecke holomorphy gives $b+c\ge0$ and hence $m-2z=b+c+3e\ge0$. The pure character $\chi_4$ attains this lower bound.

Minimality of degree twenty is likewise restricted to this universal model of one intermediate-field zeta report. The subgroup classification of $A_5$ gives all indices below twenty as $1,5,6,10,12,15$, with invariant-dimension rows $(1,0,0,0,0)$, $(1,0,0,1,0)$, $(1,0,0,0,1)$, $(1,0,0,1,1)$, $(1,1,1,0,1)$, $(1,0,0,1,2)$, respectively. Index twelve misses $\chi_4$; every other row misses a three-dimensional character. Taking that genuine irreducible as the order vector makes every subgroup linear-character reading nonnegative, that zeta order zero, and the regular order positive. This is neither an actual number-field counterexample nor a comparison of other analytic methods, conductors, or computational costs. For $k=\mathbb Q$, the core of $C$ is trivial, so $F_3$ has normal closure $M$; its zero location remains an open input outside the proved Dirichlet family.

## Exact conductor saving: removing the whole quintic factor {#sec-ou-appb-a5-conductor-comparison}

The comparison between fifteen and twenty extends to conductors and archimedean factors, beyond field degree alone. This remains a manual derivation (`ARGUED`). Retain $E=M^A$ and $F_3=M^C$. As in the [quadratic comparison in I.2.3](appendix-i-cyclic-hecke-cutouts.md), choose a Klein four subgroup $V$, a nontrivial quadratic character $\psi$ of $V$, and put $F_2=M^V$, $E_2=M^{\ker\psi}$, $H=L_{F_2}(\cdot,\psi)$; all field degrees in this comparison are relative to $k$. Let $D_X=|\operatorname{disc}(X/\mathbb Q)|$, let $\mathfrak f_\psi$ be the finite conductor of the primitive Hecke character attached to the quadratic extension $E_2/F_2$, and put $q_H=D_{F_2}N_{F_2/\mathbb Q}(\mathfrak f_\psi)$. The displayed $Z_3=PQT$ and I.2.3's $H=QT$ already give the full identity; the conductor comparison is

$$
\begin{aligned}
\zeta_{F_3}&=H\zeta_E,\\
q_H&=\frac{D_{E_2}}{D_{F_2}}
    =\frac{D_{F_3}}{D_E},\\
D_{E_2}D_E&=D_{F_3}D_{F_2}.
\end{aligned}
$$

The conductor identities include wild ramification. To prove them, the induced-character rows in these two comparisons give an actual complex representation direct sum

$$
\operatorname{Ind}_C^G1\simeq
\eta\oplus\operatorname{Ind}_A^G1,
\qquad\eta=\operatorname{Ind}_V^G\psi.
$$

In characteristic zero, equal characters determine isomorphic representations; inertia invariants and Frobenius determinants recover all local factors of the first identity. At a finite prime $v$ of $k$, write $G_i$ for the lower ramification groups in a completion of $M$, with inertia $G_0$. The Artin conductor exponent of a finite-image complex representation $U$ is

$$
a_v(U)=\sum_{i\ge0}\frac{|G_i|}{|G_0|}
       \bigl(\dim U-\dim U^{G_i}\bigr).
$$

Only finitely many terms are nonzero. Each is additive under direct sums, including the contributions from every higher ramification group; checking tame inertia alone would not suffice. Conductor-discriminant for permutation representations and the induction formula, with $\mathfrak d_{X/k}$ denoting the relative discriminant ideal, give

$$
\begin{aligned}
\mathfrak d_{F_3/k}
 &=\mathfrak f_k(\eta)\mathfrak d_{E/k},\\
\mathfrak f_k(\eta)
 &=\mathfrak d_{F_2/k}N_{F_2/k}(\mathfrak f_\psi).
\end{aligned}
$$

Taking absolute ideal norms and using $D_X=D_k^{[X:k]}N_{k/\mathbb Q}(\mathfrak d_{X/k})$ yields $D_{F_3}/D_E=D_k^{15}N_{k/\mathbb Q}(\mathfrak f_k(\eta))=q_H$. The base discriminant powers cannot be omitted for general $k$. Quadratic conductor-discriminant gives $\mathfrak f_\psi=\mathfrak d_{E_2/F_2}$; the discriminant tower $D_{E_2}=D_{F_2}^2N_{F_2/\mathbb Q}(\mathfrak f_\psi)$ proves the remaining equalities. These use the classical Artin conductor and conductor-discriminant theorems ([Serre, Local Fields, VI §§2–3](https://doi.org/10.1007/978-1-4757-5673-9)); the preceding zero argument does not supply Lean verification of these arithmetic interfaces.

The same direct sum controls infinity. Use $\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)$ and $\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s)=\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)$, with $\Lambda_X(s)=D_X^{s/2}\Gamma_{\mathbb R}(s)^{r_1(X)}\Gamma_{\mathbb C}(s)^{r_2(X)}\zeta_X(s)$ and the corresponding primitive Hecke completion. Then $\Lambda_{F_3}=\Lambda_H\Lambda_E$ as a meromorphic identity, without pointwise division at poles. For $k=\mathbb Q$, complex conjugation $c$ is trivial or an involution; the three representations have involution traces $0,-1,1$. The two real-shift multiplicities are $(\dim U\pm\operatorname{tr}c)/2$, giving

| $c$ | $F_3$ signature $(r_1,r_2)$ | Real gamma shifts of $H$ | $E$ signature $(r_1,r_2)$ |
| --- | --- | --- | --- |
| $1$ | $(20,0)$ | $0$ fifteen times | $(5,0)$ |
| $2A$ | $(0,10)$ | $0$ seven times, $1$ eight times | $(1,2)$ |

Thus the quadratic input removes the entire quintic discriminant factor and five **real** gamma factors. In the second row, $E$ has three shifts $0$ and two shifts $1$; these are not five complex gamma factors. For general $k$, apply the same calculation at each real place. Each complex place contributes $\Gamma_{\mathbb C}^{20}$, $\Gamma_{\mathbb C}^{15}$, and $\Gamma_{\mathbb C}^{5}$, respectively, saving $5[k:\mathbb Q]$ real factors in total.

To make analytic size checkable, fix $\mathcal C_U(t)=q_U\prod_\mu(1+|1/2+it+\mu|)$, where $t\in\mathbb R$, the real gamma shifts $\mu$ are listed with multiplicity, and $q_{\zeta_X}=D_X$. This convention is exactly multiplicative here. Still taking $k=\mathbb Q$, put $u=1+\sqrt{t^2+1/4}$ and $v=1+\sqrt{t^2+9/4}$. Then

$$
\frac{\mathcal C_{Z_3}(t)}{\mathcal C_H(t)}
=\mathcal C_P(t)
=\begin{cases}D_Eu^5,&c=1,\\D_Eu^3v^2,&c\in2A,\end{cases}
\qquad\ge D_E(1+|t|)^5.
$$

The ratio is asymptotic to $D_E|t|^5$ as $|t|\to\infty$. This compares conductor and archimedean size under the stated normalization, rather than measuring runtime. Constructing the fields and primitive character, obtaining their data, and certifying zeros require separate cost analysis. The base-field zero-location input remains separate. This size comparison does not exclude on-line Artin poles or prove general Hecke/Dedekind/Artin GRH, zero simplicity, or an independent complete human-readable RH proof.
