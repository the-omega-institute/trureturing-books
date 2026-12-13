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

This comparison proves neither zero-location input. Even when $k=\mathbb Q$, the normal closure of $F_3$ is the nonabelian field $M$: simplicity of $A_5$ makes the intersection of all conjugates of its order-three subgroup $C$ trivial. Thus this degree-twenty zeta function falls outside the abelian-extension case directly controlled by [Appendix I's frozen Dirichlet family](appendix-i.md#sec-ou-appi-sota). The comparison also does not exclude on-line poles of irreducible Artin factors, prove zero simplicity, or supply a complete independent human RH proof. It reduces the number of required zero-location inputs; it makes no conductor or runtime comparison.
