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

## A native realization at one lag and a two-interval obstruction

Use the [Gaussian prime clock](ch03-prime-clock-orientation.md) with RH for its prime interpretation. For one lag $h$ let $c=C(h)$ and $M_c=\operatorname{diag}(1,c,c)$ in the $i,j,k$ basis. Put $T(q)=iq\bar b$ with $b=(1+i+j+k)/2$, $q_r=T^r(1)$ for $0\le r<6$, and $H_u(q)=qu\bar q$. Require a random word $G$ with one law independent of input to satisfy

$$
\mathbb E H_u(Gq_r)=M_c H_u(q_r)
$$

for every representative and every unit imaginary $u$. This equality concerns the vector mean before any sign identification.

Only $G(q)=\pm q,\pm iq$ can have positive mass. Indeed test $u=\bar q_r i q_r$. The target is the unit vector $i$, forcing every supported word to attain it. For $G(q)=a q\bar d$ this gives $\bar q_r(\bar a i a)q_r=\bar d(\bar q_r i q_r)d$. Comparing $r=0,3$ forces $\bar a i a=\pm i$ since $T^3(q)=iq$. The three inputs $r=0,1,2$ give $i,j,k$ respectively inside the right conjugation. A rotation cannot negate all three, hence $d=\pm1$ and $a$ commutes with $i$. Among Hurwitz units this leaves exactly $\pm1,\pm i$.

Use the identity with probability $(1+c)/2$ and left multiplication by $i$ otherwise. This works on all unit quaternions. Encode positive signs of the left then right trigram by multiplying the corresponding primes $(2,3,5,7,11,13)$, reading words in time order. The words $(1,30030)$ and $(2,10010)$ implement these two choices. One letter cannot work since its right factor is noncentral.

If every step must have positive overlap strictly below one on all six inputs, use $(5,5,5)$ and $(5,2,3)$ instead. Every overlap is $1/2$. For $c<1$ three is sharp. To check the lower bound enumerate the eight trigrams on each side twice, multiplying left and right factors separately. Among the 4096 pairs, 32 end at each of the two signed left multiplications by $i$. None has overlap $1/2$ on both steps for all six inputs. This is the only strict value since relative Hurwitz units have real part in $\{0,\pm1/2,\pm1\}$.

Now require two consecutive words with the same one-lag test and their composition with the test at $2h$. Even allowing dependence and arbitrary lengths, the transverse actions are signs $S,T'$ with means $C(h)$ and product mean $C(2h)$. Thus

$$
0\le\mathbb E[(1-S)(1-T')]=1-2C(h)+C(2h)=-h^2\mathbb E[\gamma^2]+O(h^4).
$$

The Gaussian ordinate law has positive second moment and finite fourth moment, so this is impossible for sufficiently small nonzero lags. The obstruction applies to a shared input-independent word law, leaving input-dependent control and additional memory outside this test.

### Sharp error for two consecutive intervals

Let $d=C(2h)$ and $\delta=2c-d-1$. Measure the maximum Euclidean error of the three vector means (each word separately and their ordered product), over all six inputs and unit imaginary axes. For sufficiently small nonzero $h$ the minimum is $\delta/3$ when each word must separately pass the strict guard on all six inputs, and $2\delta/7$ without that guard.

For a word $g$ define $R_r(g)$ by $v\mapsto H_{\bar q_r v q_r}(gq_r)$. Average the first diagonal entry over the six matrices to get $A(g)$ and average the other twelve diagonal entries to get $L(g)$. The following finite check uses doubled integer quaternion coordinates. Start with the identity pair and close under left multiplication by the 64 letters, identifying simultaneous negations. This gives 288 pairs, or 24 if each extension requires overlap $1/2$ on each propagated input. For every ordered pair $f,g$ compute

$$
L(f)+L(g)-L(gf)-1.
$$

Only 16 of the 82944 values are positive, each equal to $1/2$. None occurs in the guarded set. On those exceptions all three axial scores vanish. For each representative the uniform average over the 16 exceptions gives diagonal matrices with entries $(0,1/2,1/2)$ for either word and $(0,-1/2,-1/2)$ for their product. These counts can be reproduced by applying each matrix to $i,j,k$ and summing its columns.

With error at most $\epsilon$ the expected displayed expression is at least $\delta-3\epsilon$. The exceptional mass $m$ is at most $\epsilon$ since $A(f)\le1$ and its mean is at least $1-\epsilon$. Thus $\delta\le3\epsilon+m/2$, with $m=0$ under the guard.

For attainment set $\epsilon$ to the claimed minimum and use $m=0$ under the guard or $m=\epsilon$ otherwise. Allocate this mass uniformly to the exceptions. Put mass $p=(1-c+\epsilon-m/2)/2$ on each ordering of the identity and left multiplication by $i$, and the remainder on two identities. The weights are nonnegative near zero since $\delta>0$ and $p,m$ tend to zero. The three axial entries are $1-m$, and the transverse entries are $c-\epsilon,c-\epsilon,d+\epsilon$. The strict three-letter choices also concatenate legally since their endpoints permute the six representatives up to sign.

### Three consecutive intervals

Test all six nonempty contiguous intervals of three words, each against the clock at its own duration. Write $a=1-c$, $e=C(3h)$ and $\Delta=3c-e-2$. For sufficiently small nonzero lags the sharp errors are $\Delta/4$ under the same strict guard and $2\Delta/9$ without it.

For a triple $f,g,t$ compute $L(f)+L(g)+L(t)-L(tgf)-2$. Only 128 triples give a positive value. Each gives $1/2$, has $A(gf)=A(tg)=0$, and lies outside the guarded triples. To reproduce the count, skip a prefix if its first two scores sum to less than one, and skip triples with total single score at most one, since each score lies in $[-1,1]$. Hence the exceptional mass is at most $\epsilon$ by either adjacent axial test. Taking expectations gives $\Delta\le4\epsilon+m/2$ where $m$ is that mass.

Set $\epsilon$ to the proposed value. Take $m=0$ under the guard and $m=\epsilon$ otherwise. With mass $m$ insert an identity between the members of a uniform exceptional pair from the two-interval calculation. Use a single left multiplication by $i$ with the other two words identities, allocating probability $(a+\epsilon-m/2)/2$ to each outer position and $(a+\epsilon)/2$ to the middle. Fill the remaining probability with identities. These weights are valid near zero. All axial errors are at most $m$. The transverse means for durations one, two and three are $c-\epsilon$, $1-2a-2\epsilon$ and $e+\epsilon$. Since $d=1-4a+O(a^2)$ and $\Delta=6a+O(a^2)$, the adjacent transverse error divided by $a$ tends to one or $2/3$, respectively, below the corresponding limits $3/2$ and $4/3$ of $\epsilon/a$.

### Four intervals and the middle split

For four words test all ten contiguous intervals. Write $D=2C(2h)-C(4h)-1$. For sufficiently small nonzero $h$ the sharp errors are $D/3$ under the guard and $2D/7$ without it. The lower bounds follow by grouping the first two words and the last two. The guarded set of 24 transformations is closed under composition, as checking the 576 ordered products shows. Thus the two-interval score bound applies even though the guard was imposed on each word separately.

Set $\epsilon$ to the claimed error and let $m$ equal zero under the guard or $\epsilon$ otherwise. Put $B=(1-d+\epsilon)/2$. With mass $m$ place a uniform exceptional pair at positions one and four, with identities between them. For a single left multiplication by $i$ and three identities assign each outer position mass $(B-m/2)/2$ and each inner position mass $B/2$. Use all identities for the remainder. These masses are valid near zero since $B>m/2$ and all assigned masses tend to zero.

Every proper contiguous interval of length $j$ has transverse mean $1-jB$, as it contains at most one outer position. The full mean in the transverse plane is $1-4B-m/2=C(4h)+\epsilon$. All axial losses are at most $m$. Length two gives transverse error exactly $\epsilon$. In units of $a=1-C(h)$, the limits of $(B,\epsilon)/a$ are $(10/3,8/3)$ and $(22/7,16/7)$ respectively. Thus the limiting transverse errors for lengths one and three, in the same units, are $(7/3,1)$ and $(15/7,3/7)$ respectively. Both entries are strictly below the corresponding error budget.

### Any fixed number of guarded intervals

Fix $n\ge2$ and take $h$ sufficiently small and nonzero depending on $n$. Write $D_j=1-C(jh)$. The exact guarded error is

$$
E=\max_{1\le m\le n}\frac{D_n-(m-r)D_q-rD_{q+1}}{m+1},
\qquad n=mq+r,\quad 0\le r<m.
$$

Here a zero coefficient drops its term. Indeed $D_j/a\to j^2$, so the losses are increasing and strictly convex on this finite grid. The guarded score inequality makes $1-L$ subadditive under composition. For any partition into $m$ consecutive blocks the full expected loss is at least $D_n-E'$ and at most the sum of the block losses plus $mE'$ for any achievable error $E'$. Balancing lengths minimizes the sum, giving the lower bound. This bound dominates the corresponding bounds for shorter totals since extending a longest part by one increases the full loss at least as much as that part.

For attainment use vertices $0,\ldots,n$. A forward jump of length $j$ costs $D_j+E$, a backward jump costs $-G_j$ where $G_j=\max(0,D_j-E)$. If there is no negative cycle, shortest distances from zero give nondecreasing potentials with every increment over $j$ slots between $G_j$ and $D_j+E$. Use half of each successive increment as the probability of placing a single left multiplication by $i$ there. The remaining probability goes to all identities since the total increment is at most $D_n+E<2$. This realizes the required losses simultaneously.

To exclude negative cycles let $F(s)$ be the minimum forward cost over partitions of $s$. Then $F(s)\ge G_s$ and $F(n)=D_n-E$. Choose a negative cycle with fewest edges if one exists. It is simple. Consecutive backward edges merge without increasing cost by convexity of $G$ and $G_0=0$. A single forward run is thus impossible. Slide any maximal forward run as a unit, keeping its neighboring vertices fixed, until one adjacent backward jump vanishes or the run touches zero or $n$. One extreme does not increase cost since the two backward costs have concave sum in the translation. A vanished jump or repeated vertex gives a shorter negative cycle. Hence choosing among shortest negative cycles one with most boundary vertices forces every run to touch a boundary.

There must therefore be two runs, from zero to $x$ and from $y$ to $n$ with $0<y<x<n$. Put $t=x-y$. Their cost is at least $F(x)+F(n-y)$. If $G_t=0$, this covers $F(n)$ by shortening the combined partition. Otherwise it suffices to show

$$
F(x)+F(n-y)\ge F(n)+D_t-E.
$$

Divide by $a$ and pass to the limit. Denote the limiting quantities by $F_0,E_0$. For $2\le n\le9$ minimize $F_0(x)+F_0(n-y)-F_0(n)-t^2+E_0$ over the indicated integers with $t^2\ge E_0$. The first two sizes have no cases, then the minima are $6,6,10,10,14,15$. These follow by starting at $F_0(0)=0$ and minimizing $F_0(s-j)+j^2+E_0$ over $1\le j\le s$.

For $n\ge10$, $(n^2-1)/6\le E_0\le n^2/6$ by the two-block test and the bound $(m-1)/(m(m+1))\le1/6$. Thus $t\ge0.4n$. Every forward-cost increment from $s$ to $s+1$ for $1\le s<n$ is at most $1.3n$. Indeed for a minimizing partition with at least two parts extend the shortest, costing at most $s+1$. If one part minimizes, comparison with two balanced parts gives $s^2\le2E_0+1$, so $2s+1\le1.3n$. Consequently the sum of the two deficits from $F_0(n)$ is at most $1.3n(n-t)<n^2-t^2$. This proves strict slack in the limiting inequality. There are finitely many cases for fixed $n$, so the inequality persists for sufficiently small lags. This rules out the last possible negative cycle.

### Moving the exceptional pair inward

For each $2\le n\le24$ and sufficiently small nonzero lag the unrestricted optimum is

$$
E=\max_{m=2,3}\frac{D_n-(m-r)D_q-rD_{q+1}}{m+3/2},
\qquad n=mq+r,\quad 0\le r<m.
$$

For the lower bound group the words into two or three balanced blocks. The score tests above use the individual block errors, the full error and at most half the exceptional mass. The axial test on the product of the first two blocks bounds that mass by the common error. For $n=2$ omit the redundant three-block bound with an empty block.

For the upper bound put total mass $E$ on uniform exceptional pairs at positions $l,n+1-l$ with identities elsewhere. In the remaining outcomes allow at most one left multiplication by $i$. The table gives all feasible $l$ for this construction with $1\le l\le n/2$.

| $n$ | $l$ |
|---|---|
| 2–4 | 1 |
| 5–11 | 1, 2 |
| 12–13 | 1, 2, 3 |
| 14–20 | 2, 3 |
| 21–23 | 3 |
| 24 | 3, 4 |

Here is an exact finite verification. Use potentials whose successive increments are twice the single-turn probabilities plus $E/2$ at each marked position. For an interval of length $j$ containing $s$ marks put $u=\mathbf1_{\{s=2\}}$. Its transverse loss is the potential increment plus $uE/2$, while axial loss is at most $E$. Thus the required increment bounds are

$$
\max(sE/2,D_j-E-uE/2)\le \Delta\le D_j+E-uE/2.
$$

The lower bound guarantees nonnegative single-turn probabilities, and total allocated mass tends to zero. Test the bounds by giving each forward edge its upper bound and each reverse edge the negative lower bound. Initialize all distances to zero. Relax every edge in each pass. A strict improvement in pass $n+1$ detects a negative cycle, otherwise the distances supply the potentials.

To reproduce the table replace $D_j$ by the vector $((-1)^{r+1}j^{2r})_{r=1}^n$ and compare lexicographically, scaling all edge costs by 126 for integral arithmetic. Each omitted Taylor multiplier is a strictly positive even moment divided by a factorial. The matrix on lengths one through $n$ is invertible by Vandermonde, so a tied vector represents an identically zero combination. Only finitely many comparisons occur for each size. This proves the table without choosing a numerical lag.

### The first failure of a fixed placement

The same unrestricted optimum holds through $n=42$ for sufficiently small nonzero lags at each fixed size. For $25\le n\le27$ take $l=3$, for $28\le n\le34$ take $l=4$, and for $35\le n\le41$ take $l=5$. The preceding vector test gives feasible potentials in each case.

At $n=42$ keep the total exceptional mass $E$ and split it equally between $(5,38)$ and $(6,37)$. In each interval replace $s,u$ in the increment bounds by their averages over the two placements. This follows by linearity, with the marked contribution at each position averaged in the potential as well. Multiply costs by 252. The same relaxation test stabilizes within 42 passes, proving attainment.

No single fixed pair, symmetric or otherwise, works at this size in the stated construction. In units of $a$ the limiting budget is $784/3$ from the three-block term. For each of the 861 distinct position pairs initialize a distance matrix on vertices zero through 42 with forward cost $3j^2+784-392u$ and reverse cost $-\max(392s,3j^2-784-392u)$ for every interval, and zero diagonal. These are the limiting costs multiplied by three. For each vertex in increasing order replace every entry by the smaller of its old value and the sum through that vertex. Every pair produces a negative diagonal, hence a strictly negative leading cycle cost. This excludes fixed placements for small lags even with freely chosen single-turn probabilities.
