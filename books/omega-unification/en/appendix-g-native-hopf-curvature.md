# How much angular curvature do the native-gate Hopf axes measure? {#ou-forward-clock-native-cap-axes}

`MODEL / ARGUED` Start at $q=1$ and use the 64 native bilateral letters $q\mapsto u q\bar v$ to select cap axes $n=qi\bar q$. Each factor $u$ or $v$ is one of the eight trigram units $(1\pm i\pm j\pm k)/2$. Every native word stays among the 24 Hurwitz units, so the only oriented axes are $\pm i,\pm j,\pm k$. For literal one-step addresses, examples in that order are $(+++,+++),(+++,+--),(++-,+--),(++-,+++),(+++,++-),(+++,+-+)$. With the strict clock guard $0<\langle q,q'\rangle<1$, the first step gives only $\pm j,\pm k$. Starting at $1$, take $(+++,++-)$ and then either $(++-,+--)$ or $(++-,-+-)$ to reach the $+i$ or $-i$ Hopf axis. Each traversed leg has overlap $1/2$. The spinor identification $q\sim-q$ preserves all six oriented axes.

At a stable cap height the nonzero harmonic multipliers preserve the sampling rank. For mean-zero real angular curvature through degree $L$, the rank on the six axes is $0,3,5,5,6$ for $L=0,1,2,3,\ge4$. The three linear coordinates fill the odd readings. Trace-free diagonal quadratics contribute two even readings, and mixed quadratic terms vanish on the axes. Cubics remain in the odd space. The harmonic quartic $x^4+y^4+z^4-(3/5)(x^2+y^2+z^2)^2$ is $2/5$ on all six axes, filling the last even dimension. If the instrument averages the two readings on each antipodal pair, the ranks become $0,0,2,2,3$.

At the level of normalized gate actions, the existing extra rational letter with dense closure can approximate any finite axis grid. Let the ideal Gauss–Legendre grid have total weight $4\pi$. Suppose each implemented axis is within angular distance $\epsilon$ of its target. The addition formula and Laplace eigenvalues give

$$
\|\nabla g\|_\infty\le
\sqrt{\frac{L(L+1)^2(L+2)}{8\pi}}\|g\|_2
$$

for bandlimited cap data $g$ through degree $L$. Integrating along the short angular arcs bounds the perturbation of the weighted sampling operator by $\epsilon\sqrt{L(L+1)^2(L+2)/2}$. If this is at most $1/2$, the singular values of the actual sample map remain in $[1/2,3/2]$. Weighted least squares on the known realized axes, followed by inversion of the stable multipliers, then retain curvature error $O(\delta L^{3/2})$ for weighted data noise of norm at most $\delta$. The density of the normalized gate actions supplies finite words at these angular tolerances. [Density from a rational gate](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

## Changing the known starting spinor {#ou-forward-clock-rotated-native-axes}

Allow a known unit starting spinor $q$. The existing single-sided constructions generate all Hurwitz pairs from the native letters. Let $R$ denote conjugation by $q$ and $G$ the order-12 tetrahedral rotation group. The Hopf axes are $\{g(\pm R e_a):g\in G,\ 1\le a\le3\}$. For almost every $R$ there are 72 oriented axes. The generic ranks for mean-zero angular curvature of maximum permitted degree $1$ through $9$ are $3,8,15,24,35,48,60,69,72$, and remain 72 thereafter. This uses the full native word actions.

The antipodally odd and even readings each carry three regular representations of $G$. For the real irreducibles of dimensions $1,2,3$, the sampling multiplicities are $(3,3,9)$. Summing $\chi_\ell(\vartheta)=1+2\sum_{m=1}^\ell\cos(m\vartheta)$, odd harmonics through degree $7$ have character $(36,-4,0)$ on the identity, half-turns and one-third-turns, giving multiplicities $(2,2,10)$. The odd rank is at most $33$. The even space through degree $7$ has dimension $27$, and the even sample space caps the degree-$8$ rank at $36$. The resulting total upper bounds are $60,69$ in degrees $7,8$. The row and column counts give the other upper bounds.

At $q=(1,2,3,4)/\sqrt{30}$ the 72 axes have rational coordinates. Homogeneous harmonic polynomials of degree $\ell$ are determined by their value and normal derivative at $z=0$. For each $\epsilon$, take all monomials $F(x,y)$ of degree $\ell-\epsilon$. The recursion $\partial_z^2=-\partial_x^2-\partial_y^2$ gives the columns

$$
H_{\ell,\epsilon,F}(x,y,z)=
\sum_{k\ge0}\frac{(-1)^k z^{2k+\epsilon}}{(2k+\epsilon)!}
(\partial_x^2+\partial_y^2)^k F(x,y),
\qquad \epsilon\in\{0,1\}.
$$

`CERT` At the anchor $q=(1,2,3,4)/\sqrt{30}$, use the 72 oriented axes as rows and accumulate the harmonic columns through degrees $1$ to $9$. All denominators are units modulo the prime $1\,000\,003$. Elimination gives ranks $3,8,15,24,35,48,60,69,72$, giving lower bounds for the real ranks.

`ARGUED` A selected nonzero minor is polynomial in the entries of $R$ and remains nonzero away from its proper zero set. The finitely many collision tests are also polynomial. Thus the bounds are attained on an open dense set of full measure.

## Does the acute clock guard change the native endpoints? {#ou-forward-clock-native-guard-orbit}

`ARGUED` Let $q$ be the unit starting spinor and set $R=\operatorname{Ad}_q$. Write $H$ for the 24 Hurwitz units and $Q_8$ for the eight coordinate units. Label a state $Aq\bar B$ by $(A,B)$. To multiply the labels on the right by trigram factors $(s,t)$, apply the native factors $(As\bar A,Bt\bar B)$. Hurwitz conjugation preserves the trigram set. For the sign triples $a,b\in\{\pm1\}^3$ of $s,t$, the overlap of consecutive states is always $(1+a^{\mathsf T}Rb)/4$, independent of the current labels. Negating both sign triples inverts both factors and preserves the overlap. The reachable labels are therefore the subgroup generated by factor pairs satisfying the strict guard.

If $R$ maps two distinct cube body-diagonal lines to body-diagonal lines, orient their representatives to have dot product $1$. The proper signed-permutation group acts freely and transitively on the 24 ordered cube-corner pairs with dot product $1$. A proper rotation is determined by the images of two noncollinear vectors, so $R$ belongs to that group.

For a rotation outside the signed-permutation group, at most one antipodal pair of left triples aligns perfectly with right triples. Discard that pair on the left and keep all eight right candidates. For a remaining $a$, let $w=R^{\mathsf T}a$. A dot product of $3$ is excluded by nonalignment, and each antipodal pair contributes at least one legal $b$. If there are exactly four legal candidates, every $|w\cdot b|$ is at least $1$. Write the sorted absolute coordinate magnitudes of $w$ as $U,V,W$. Then $|U-V-W|\ge1$. Nonalignment gives $W<1$, so $U\ge1+V+W$. Since $U^2+V^2+W^2=3$, we have $U\ge(1+\sqrt5)/2$. The four legal signs form the coordinate half-cube with the same sign as the dominant coordinate.

Two distinct nonantipodal remaining triples share a legal candidate. Disjoint sets would each have size four and be opposite half-cubes along the same coordinate. The dot product of their two vectors $w$ would be at most $-\sqrt5$, while the sign triples have dot product $\pm1$. Taking quotients through a common partner produces pure left factors. Among the at least six remaining triples there are pairs differing in one sign and pairs differing in two. Their quotients give a real-part-$1/2$ Hurwitz unit and a pure imaginary coordinate unit, respectively. Conjugation by the trigram unit cycles the coordinate axes, so these two quotients generate $H$. The same reasoning on the right gives every label in $H\times H$.

For a proper signed permutation $R$, the guard requires $a$ and $Rb$ to differ in exactly one sign. Write $[A]$ for the class in $H/Q_8\cong\mathbb Z_3$, and let $\eta\in\{1,-1\}$ describe the change in the sign product under $R$. Legal labels satisfy $[A]+\eta[B]=0$. Pairs of triples differing in two signs have a common partner, and their quotients generate $Q_8$ on each side. One legal pair generates the remaining order-three quotient. This gives the full reachable label subgroup of size 192. The physical endpoint is $A\operatorname{Ad}_q(B)^{-1}q$, with prefactor class $[A]-\eta[B]=-2\eta[B]$, ranging over all three classes. The available $Q_8$ then gives every endpoint in $Hq$. Thus the strict acute guard preserves the full native endpoint set for every starting spinor.

## How many guarded steps suffice to reach an endpoint? {#ou-forward-clock-native-guard-depth}

`ARGUED` For $R$ outside the proper signed-permutation group, at most two aligned trigrams are discarded on each side. Any two distinct, nonantipodal remaining trigrams share a legal partner. For each coordinate imaginary unit $e\in\{i,j,k\}$, take the four trigrams $s$ with positive $e$ coefficient. Each $-es$ is a trigram with negative $e$ coefficient. These four pairs $(s,-es)$ are disjoint, so at least one pair survives the deletions. The quotient $s(-es)^{-1}=e$ through a common partner gives a pure single-sided coordinate factor in two steps. Reversing the path gives $-e$.

For each trigram $r$, exactly three trigrams $t$ have sign-triple dot product $-1$ with it. Each $rt$ is again a trigram. Since $r^2=r-1$, the real part of $r^2t$ is zero whenever both $t$ and $rt$ have real part $1/2$. The three pairs $(rt,t)$ are therefore disjoint, and at least one survives the deletions. Quotients through common partners give every real-part-$1/2$ factor in two steps on either side. The real-part-$-1/2$ Hurwitz units are squares of trigrams, and $-1$ is a square of a coordinate imaginary unit. Each single-sided factor therefore takes at most four guarded steps, and each bilateral label takes at most eight.

Now let $R$ be a proper signed permutation. At every endpoint $p\in Hq$, the relative output $p'\bar p$ is a Hurwitz unit. The strict acute guard requires its real part to be $1/2$. For each trigram $r$, choose $v$ with $rv$ also a trigram. Conjugation by $p$ preserves the trigram set, so the native pair $(rv,\operatorname{Ad}_p^{-1}(v))$ sends $p$ to $rp$ in one guarded step. The shortest endpoint paths can therefore be read from products of trigrams. Products of at most two trigrams attain every Hurwitz unit except $-1$. The only factor $s$ satisfying $rs=-1$ is $s=-r^{-1}$, whose real part is $-1/2$, so no pair of trigrams can multiply to $-1$, and $r^3=-1$ gives it in three steps. The signed endpoint diameter is three. For spinor rays and oriented Hopf axes, two steps suffice.

`CERT` For the labels at a proper signed-permutation rotation, conjugating the right factor reduces the legal generators to $R=I$. Run breadth-first enumeration from $(1,1)$ with the 24 ordered factor pairs whose sign triples differ in one place. Each step sends $(A,B)$ to $(As,Bt)$ and retains the sign of each Hurwitz unit. This gives layer counts $1,24,138,29$ at distances $0,1,2,3$ among the 192 labels. The label diameter is therefore three.

[Return to tangent-plane clocks from two right triangles.](appendix-a-two-shape-tangent-clocks.md#ou-two-shape-meridian-clock)
