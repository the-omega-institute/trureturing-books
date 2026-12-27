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

Use the [Gaussian prime clock](ch03-prime-clock-orientation.md) with classical RH [@thm-ou-ch03-imported-rh] as the input to its prime interpretation. For one lag $h$ let $c=C(h)$ and $M_c=\operatorname{diag}(1,c,c)$ in the $i,j,k$ basis. Put $T(q)=iq\bar b$ with $b=(1+i+j+k)/2$, $q_r=T^r(1)$ for $0\le r<6$, and $H_u(q)=qu\bar q$. Require a random word $G$ with one law independent of input to satisfy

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

### A single placement law for every multiple of three

For each fixed $n=3m$ with $m\ge1$, the sharp unrestricted error at sufficiently small nonzero lag is $E=2(D_n-3D_m)/9$. Three equal blocks give the lower bound. The following construction works with no upper bound on $m$.

Use normalized time in $[0,1]$. With total probability $E$ take a uniform exceptional pair and place it in the slots containing $t,1-t$, where $t$ is independently uniform on $[3/60,13/60]$. Endpoints of slots are immaterial. Put
$$
P(x)=9x^5-\tfrac{45}2x^4+20x^3-\tfrac{15}2x^2+\tfrac{16}9x.
$$
Use the potential $K P$ on the grid, with $K=(D_n-3E/2)/(7/9)$. At each slot subtract $E/2$ times its conditional probability of being marked from its potential increment, then halve the result to get the probability of a single turn there. Fill the remainder with identities. In units of $n^2a$, the limits of $K,E$ are $1,4/27$. Since $P'>4/9$ and the mark density is at most six, the probabilities are nonnegative for small lags.

For an interval omit lengths $x,y$ at the two ends, ordered by reflection so $0\le x\le y$ and $x+y\le1$. Since $P(1-x)=7/9-P(x)$, the limiting transverse loss minus target loss in these units is
$$
R=7/9-P(x)-P(y)+\tfrac{2}{27}\min(1,\max(0,6(13/60-y)))-(1-x-y)^2.
$$
It lies between $-4/27$ and $4/27$, with equality only at $(0,0),(0,2/3),(1/3,1/3)$. The full interval and each third have exact losses $D_n-E$ and $D_m+E$ since $P(1/3)=7/27$. All other grid inequalities persist by strict slack and finiteness. The axial loss is at most $E$ throughout.

For an exact check use squares of side $1/60$ with lower corners $(i,j)/60$, $0\le i<30$, $i\le j<60-i$. In local unit coordinates use tensor Bernstein degree five in each variable, replacing each monomial of degree $d$ by coefficient $\binom rd/\binom5d$ at index $r$. All coefficients of $R$ meet both bounds except for the upper test on square $(19,20)$. Index two in either coordinate gives strict bounds on the other squares, and corner equality occurs only as listed. On the exceptional square $P$ is strictly convex in both argument ranges by positive second coefficient differences. Using its tangent at $1/3$ with slope $2/3$ gives the upper bound with equality only at the center partition. Five times the first coefficient differences of $P$ on each cell, scaled by 60, exceed $4/9$.

### Correcting the two nearest grid points

Together with the finite placement calculation this gives the unrestricted optimum for every fixed $n\ge2$ at sufficiently small nonzero lag. Use the maximum of the two balanced bounds above. For $n>42$ the three-block term suffices. It remains to consider $n=3m+r$ with $r=1,2$. Set

$$
E=\tfrac29(D_n-(3-r)D_m-rD_{m+1}),\qquad K=(D_n-3E/2)/(7/9).
$$

Keep the same mark law. In the potential $KP$ replace the values at $j/n$ by $D_j+E$ for $j=m,m+1$, and set their reflections by complementing to $7K/9$. This enforces the full loss $D_n-E$ and the two possible outer block losses $D_j+E$. For a central block whose omitted lengths are both corrected, its upper bound reduces to the fact that three balanced integer lengths minimize the sum of the three target losses by strict convexity. Equality holds for balanced triples.

In units of $n^2a$, the limiting values of $E,K$ are $e=4(1-n^{-2})/27$ and $k=1+2/(7n^2)$. For $43\le n<400$ the following integer test suffices. Scale by $378n^7$, evaluate the corrected grid using $D_j/(n^2a)\to(j/n)^2$, and check each successive increment strictly exceeds half the limiting budget times the mark probability. For every pair of grid endpoints add to the potential difference the bonus $e\min(1,\max(0,6(13/60-y)))/2$ and compare to the squared length with tolerance $e$. Multiplying by $20n$ clears the remaining denominators. Equality occurs only in the cases already enforced.

For $n\ge400$ use the preceding Bernstein test with these additional rational checks. The lower slack exceeds $1/50000$ outside cell $(0,0)$ and the upper slack exceeds that amount outside $(0,39),(0,40),(19,19),(19,20),(20,20)$. The first derivative exceeds $1/2$ everywhere and lies between $1.5$ and $1.8$ on the first cell. On $[19/60,21/60]$ the second derivative lies between $1.6$ and $1.7$, and $P<0.30$. These follow from the same coefficients and their first and second differences.

At either corrected point $s$ near one third, $s^2+4/27-P(s)$ lies between $0.15(s-1/3)^2$ and $0.20(s-1/3)^2$ by tangency. Hence the change from $kP(s)$ to $s^2+e$ has magnitude below $1/(4n^2)$ since $|s-1/3|\le2/(3n)$. The derivative bound thus leaves positive single-turn probabilities. The total change of either slack is below $1/n^2$, summing the two grid corrections, the scaling of the potential, the bonus and the tolerance change. This settles all cells with the stated uniform slack.

On the lower corner cell the corrected loss minus target increases in both variables since $2(1-x-y)>1.8k$, so its minimum is at the full interval. On the upper test cells with $i=0$ the same difference decreases in $x$ with derivative below $-1/2$. At $x=0$ write $s=1-y$. Corrected points give exact equality. At all other grid points $|s-1/3|\ge4/(3n)$, so the original upper slack is at least $0.15(4/3)^2/n^2$, exceeding the change $(4/27+2P(s)/7)/n^2$.

On the three central cells the tangent estimate gives original upper slack at least $0.8((x-1/3)^2+(y-1/3)^2)$. If either argument is uncorrected this exceeds $1/n^2$. If both are corrected the balanced partition argument applies directly. Thus only the enforced equalities can persist in the limiting grid test. Finiteness for fixed $n$ transfers the construction to sufficiently small nonzero lags.

### A common window in total time

For the fixed Gaussian ordinate law there exists $T_0>0$ such that the unrestricted formula holds simultaneously for every $n\ge2$ with $0<T=n|h|<T_0$. Normalize losses by $1-C(T)$ and write $F(s)=(1-C(Ts))/(1-C(T))$. Then $F\to s^2$ in $C^2[0,1]$ by the positive second moment and finite fourth moment. In particular the normalized loss is strictly convex for small $T$.

Let $b=1/3$, $e_* =2(1-3F(b))/9$ and $M=1-3e_*/2$. Replace $P$ by the quintic $U$ with $U(0)=0$, $U(s)+U(1-s)=M$, $U(b)=F(b)+e_*$ and $U'(b)=F'(b)$. Indeed $U-M/2$ is odd about $1/2$. The homogeneous interpolation problem forces zeros at both endpoints and double zeros at both thirds, hence only the zero polynomial. Consequently $U\to P$ in $C^2$.

For large grids let $e$ be the normalized balanced three-block bound and $\delta=e_*-e$. Start with $U(s)+3\delta s/2$ and repeat the grid replacements and reflections using $F,e$. For multiples of three no replacement is needed. Otherwise Taylor expansion at $b$ gives $n^2\delta\to4/27$ jointly as $T\to0,n\to\infty$, because the three rounding offsets sum to zero and their squares sum to $2/(3n^2)$.

Here are details ensuring uniformity. Before rounding, the same strict slack away from the listed contact cells persists with half the original margin by uniform convergence. Near $b$, on the two adjacent cells, $F(s)+e_*-U(s)$ lies between $0.145(s-b)^2$ and $0.205(s-b)^2$ by tangency and the second derivative bounds. For nonmultiples take $0.147<n^2\delta<0.150$. Each replacement thus changes the linearly adjusted value by less than $0.25/n^2$, since it subtracts $(1+3s/2)\delta$ from the tangent gap. The net change of either slack from the unrounded test is at most $0.95/n^2$ including the linear shift, mark bonus and budget. Positivity of the probabilities persists by the strict derivative margin, and total probability assigned before filling with identities is $O(1-C(T))$ uniformly.

On the lower corner cell and the two outer upper cells, the strict derivative signs in the previous proof persist by $C^2$ convergence. At an uncorrected outer grid point the upper slack is at least $0.145(4/3)^2/n^2$ before rounding, exceeding the reduction $(1+3s/2)\delta$. On the central cells the tangent bound is now $0.79((x-b)^2+(y-b)^2)$ by convexity of $F$ and the lower curvature bound for $U$. This dominates $0.95/n^2$ whenever either argument is uncorrected. The corrected contacts hold exactly as before. For multiples of three the unrounded estimates suffice directly. These strict estimates apply jointly for all sufficiently large grids and sufficiently small total times. Taking the minimum with the finitely many remaining fixed-size windows proves the claim.

### An explicit moment condition

Let $\mu_j=\mathbb E[\gamma^j]$. A conservative sufficient condition throughout is $0<\rho=T^2\mu_4/\mu_2\le10^{-12}$. Taylor bounds give $1-\rho/12\le 2(1-C(T))/(T^2\mu_2)\le1$. Since $|1-\cos v|\le v^2/2$, the second derivative of $F$ differs from two by at most $2\rho$. Integration from zero gives the same error bound for the function and first derivative relative to $s^2$. Also $1-C(T)\le\rho/2$ by $\mu_2^2\le\mu_4$, so the probability allocations fit.

For $2\le n\le42$ the vector with entries $n^2F(j/n)$ lies within $\ell^1$ distance $2n^3\rho<10^{-6}$ of the squares. Check the vertices of the ball of radius $10^{-6}$ by adding or subtracting that radius at one coordinate at a time. Use the smallest listed position at each size, with the stated mixture at 42. At every vertex the same maximizing block count applies (two for 2 and 4, three otherwise), and the placement graph has no negative cycle. These checks use integer costs after scaling by $252\cdot10^6$. Feasibility extends by convex combination of potentials since the budget is linear there and both lower inequalities are linear separately.

For $43\le n<400$ outside the multiples of three, keep the scaled quintic and four grid replacements of the finite calculation, using the actual normalized three-block bound. The integer test gives slack greater than $10^{-9}$ for all noncontact inequalities and for single-turn positivity. Changing from the squares to $F$ alters the budget by at most $2\rho$, the total potential by $3\rho$ and any grid value by at most $7\rho$ including reflections. Each tested slack therefore changes by less than $20\rho$. The contact equalities are exact by construction.

For the remaining grids use the interpolant. In the basis $(s-1/2)^j$ for $j=1,3,5$, the differences between the odd coefficients of $U$ and $P$ are bounded componentwise by $\rho(613/16,1125/2,1701)$. Indeed invert the three rows of evaluation at zero, evaluation at $b$ and derivative at $b$, taking absolute values of inverse entries and multiplying by $\rho(2,4,2)$, which bounds the changes after centering. The function and its first two derivatives thus change by less than $10^{-7}$ each. This preserves the unrounded slack outside contact cells, the derivative signs and the relaxed curvature bounds used above. For nonmultiples Taylor's theorem gives $|n^2\delta-4/27|\le4\rho/27$ by the squared offset sum, so the same corrections work for every $n\ge400$. This window is sufficient, with no assertion of optimal size.

### One law on all subintervals

Fix $T$ in the explicit window. On normalized time $[0,1]$ test every interval $(s,t]$ against the target at lag $(t-s)T$. Interval transformations multiply in time order, using a single joint law independent of the input. Write $B=1-C(T)$. In this continuous-time test the exact unrestricted error is

$$
E_\infty=B e_*=\tfrac29\left(1-C(T)-3(1-C(T/3))\right).
$$

The equal thirds test gives the lower bound. To attain it, let $w$ be six times the indicator of $[3/60,13/60]$ and its reflection, with integral two over their union. With probability $E_\infty$ place the uniform exceptional pair at the reflected times specified above. Assign single half turns the unconditional time density
$$
\tfrac B2\left(U'(s)-e_* w(s)/2\right).
$$
Put the remaining mass on no events. This density is nonnegative by the derivative margin. Its integral plus the pair mass is $B(M+e_*)/2<1$. Each event applies one complete native word instantaneously.

For any interval the expected number of included exceptional marks contributes half that number to the transverse loss, plus half the probability of including both. The density cancels the first term, leaving $B(U(t)-U(s))$ plus the same both-mark bonus as in the unrounded calculation. The axial loss is at most $E_\infty$. The unrounded bounds therefore apply simultaneously on the entire triangle of intervals. Restriction to any time grid preserves this joint law and its composition identities.

Two word events are necessary in the worst case. If almost every path has at most one nonidentity event, the full transverse loss equals the sum of the three third losses pathwise. An error bound $\epsilon$ then implies $4\epsilon\ge B(1-3F(1/3))$, strictly stronger than the unrestricted bound since $F$ is strictly convex. This counts word events, not individual letters inside a word.

For any partition of normalized mesh $\eta<1/3$, let $E_{\rm grid}$ be its optimum. Choose the nearest grid points to the two thirds. The three block lengths differ from $1/3$ by amounts summing to zero with squared sum at most $3\eta^2/2$. The three-block score inequality and Taylor's theorem yield
$$
0\le E_\infty-E_{\rm grid}\le B\|F''\|_\infty\eta^2/6.
$$
For equally spaced grids divisible by three the gap vanishes. Along either remaining residue class, the exact balanced bound for $n>42$ gives $n^2(E_\infty-E_{\rm grid})\to 2BF''(1/3)/27$ by the same Taylor argument. Thus the quadratic rate is sharp.

### Which finite grids inherit the optimum?

In the explicit window a finite grid containing zero and one has optimum $E_\infty$ exactly when it contains both $1/3$ and $2/3$. Sufficiency follows by testing thirds. For necessity start with the continuous law above. Its transverse error reaches the bound only on the full interval and the three thirds, by the strict contact estimates. If either cut is absent at most one third is tested, necessarily an outer one.

Decrease the exceptional mass by a small $\lambda>0$, keeping its conditional law. If one third is tested, remove single-turn mass $\lambda/4$ from its interior and add $3\lambda/2$ outside it. If neither is tested simply add $5\lambda/4$ of single-turn mass anywhere inside the horizon. Adjust the no-event mass to normalize. These changes are possible because the density is strictly positive and the no-event mass is positive. The full loss changes by $-3\lambda/2+5\lambda/2=\lambda$. On a tested third the loss changes by $-\lambda/2-2(\lambda/4)=-\lambda$ since it contains exactly one exceptional mark. Thus each transverse contact moves inward. All axial errors are at most $E_\infty-\lambda$, and the finitely many other transverse inequalities remain strict for small enough $\lambda$.

In fact every continuum optimizer has full transverse score loss $B-E_\infty$. Equality in the three-block lower bound forces equality in its full-interval loss estimate. Hence no continuum optimizer restricts optimally to a grid missing either cut. In particular one law cannot optimize all uniform grids, since optimizing the three-slot grid already forces the same full loss.

### Simultaneous optimality on uniform grids

For two distinct uniform sizes at least two, a common optimal law exists exactly when both sizes are divisible by three or the sizes are two and four. Indeed every uniform optimizer saturates its full loss estimate by the maximizing balanced block test, so the optima must coincide. For two and four the same two-block bound is sharp and restricting a four-slot optimizer to the coarser grid suffices. Multiples of three share the continuous law.

To exclude further coincidences, divide errors by $B$. For $n\ge5$ not divisible by three the gap below $e_*$ is
$$
\frac{2F''(1/3)}{27n^2}+R_n,\qquad |R_n|\le \rho/n^3.
$$
Indeed $|\sin v|\le |v|$ in the third derivative gives $\|F'''\|_\infty\le3\rho$. The three offsets have absolute values $1/(3n),1/(3n),2/(3n)$, giving the stated Taylor bound. These gaps strictly decrease along the indicated sizes since $n^{-2}-(n+1)^{-2}\ge1/(2n^3)$ and $F''(1/3)>1$. Finally the normalized two-block optimum differs from $1/7$ by at most $2\rho$, while the three-block values at five and seven differ from $32/225$ and $64/441$ by at most $2\rho$. The two-block value lies strictly between them.

### Cost of sharing one law

Write $E_n$ for the unrestricted optimum on the uniform grid of size $n$ at the same horizon. For one law take the supremum over $n\ge2$ of its grid error minus $E_n$. The infimum $R$ of this regret satisfies, with $G=E_\infty-E_5$,
$$
2G/9\le R\le G-0.0008B.
$$

Indeed for regret $r$ the full transverse loss is at least $B-E_5-r$ by the five-slot test. The three-slot test bounds it above by $3BF(1/3)+(7/2)(E_\infty+r)$, including the exceptional mass correction. This proves the lower bound.

Set $\lambda=0.0008B$. Reduce the continuous optimizer's exceptional probability by $\lambda$ and add single turns of total probability $5\lambda/4$ at the midpoint, using no-event mass for the balance. The full transverse error becomes $E_\infty-\lambda$ and all axial errors are at most this value. Proper transverse errors increase by at most $5\lambda/2$.

For sizes two, four and five, add $0.0008(5I-N-J)/2$ to the quadratic limiting residual, where $I$ indicates inclusion of the midpoint in the left-open right-closed interval, $N$ is its expected mark count conditional on the pair, and $J$ the conditional probability of both marks. Direct substitution gives absolute value below $4/27-0.0008-10^{-6}$ on every proper grid interval. The moment estimates change this residual and the normalized budget together by less than $10^{-6}$. Thus all these errors stay below $E_\infty-\lambda$. All other sizes have $E_n\ge E_7>E_5+7\lambda/2$ by the uniform classification and its numerical bounds. This proves the claimed improvement over the continuous optimizer, whose regret is $G$.

### Exact cost of a midpoint correction

Keep the continuous optimizer and vary only three probabilities. Remove mass $d$ proportionally from the exceptional pairs, add single turns of mass $p$ at the midpoint and adjust the no-event mass. In the explicit moment window the smallest regret in this family is $5G/7$. In particular
$$
2G/9\le R\le 5G/7.
$$

Indeed the full axial and transverse tests at size five and the middle third at size three bound the regret below by
$$
\max\{G-d,\ G-2p+3d/2,\ 2p\}.
$$
The middle third contains neither mark and starts at the upper contact. Weight the three terms by $3/7,2/7,2/7$ to get the lower bound within the family. Take $d=2G/7$ and $p=5d/4$. The required no-event mass is available since the initial event probability is below $B/2$ and $B$ is small. This settles the full interval and all axial tests since $E_n\ge E_5$.

Write $h=d/B$, $\delta_n=(E_\infty-E_n)/B$. For an interval $(s,t]$ let $a=(5I-N-J)/2$ as above. Its signed transverse residual in units of $B$ changes by $ah$. The allowed absolute residual is $e_*+5h/2-\delta_n$. Since $-3/2\le a\le5/2$, multiples of three pass immediately.

For a reproducible finite check let $H(u)=\min(1,\max(0,6(13/60-u)))$ and use
$$
J=H(\max(s,1-t)),\qquad N=H(s)-H(t)+H(1-t)-H(1-s).
$$
Set $g=4/27-32/225$, and take $q_n=1/7$ at two and four and $q_n=4(1-n^{-2})/27$ otherwise for nonmultiples. Loop over $2\le n\le122$ excluding multiples of three, then $s=i/n,t=j/n$ with $0\le i<j\le n$ and $j-i<n$. The minimum of
$$
q_n+5g/7-\left|P(t)-P(s)+2J/27-(t-s)^2+2ag/7\right|
$$
is $1739753/60810933672$ at $(n,i,j)=(122,40,81)$. The two potential evaluations cost at most $2\cdot10^{-7}$ together when passing to $U$. The remaining changes cost less than $20\rho$ by the moment bounds on $F,e_*,E_n/B,G/B$.

For larger nonmultiples, $\delta_n\le(4+4\rho)/(27n^2)<10^{-5}<h$. The lower inequality thus follows from $a\ge-3/2$, and the upper one follows whenever the midpoint is absent. When it is present the two omitted lengths are at most one half, excluding the outer upper contact cells. Off the central upper contact cells the unrounded upper slack exceeds $10^{-5}$ by the Bernstein and moment estimates. On those central cells set $x=s,y=1-t$. Tangency at $b=1/3$, with $U''>1.58$ there and convexity of $F$, gives upper slack at least
$$
0.79((x-b)^2+(y-b)^2)\ge1.58/(9n^2)>\delta_n.
$$
Both distances are at least $1/(3n)$ by the residue class. This proves attainment within the midpoint family.

### Five and ten determine the unrestricted regret

In the explicit window a single law attains the exact value
$$
R=\tfrac59(E_{10}-E_5).
$$
Already the two grids of sizes five and ten force this cost. In particular $R/G\to5/12$ as the horizon shrinks.

Write $e_n=E_n/B$. If the normalized regret is $u$, split ten slots into blocks of sizes four, three and three. The full interval and the first block are visible at size five. So is the union of the last two blocks, whose axial loss controls the exceptional mass by the triple score test. The last two individual blocks use size ten. Thus
$$
\tfrac92 e_{10}=1-F(0.4)-2F(0.3)
\le\tfrac52(e_5+u)+2(e_{10}+u).
$$
This gives the claimed lower bound.

For attainment put $r=5(e_{10}-e_5)/9$, $m=e_5+r$, $K=1-3m/2$. With probability $Bm$ place the uniform exceptional pair at reflected times with first time uniform on $[0.08,0.20]$. Its tail is $H(x)=\min(1,\max(0,(20-100x)/12))$. Use a piecewise linear potential $V$ on hundredths with $V(1-x)=K-V(x)$. Read the following numbers in order from index zero through fifty, dividing by $10^7$.

```
0 155247 288247 419247 549103 689777 780723 826032 865316 942090
1019784 1096478 1172172 1246911 1334311 1400110 1474137 1547687 1620381 1692075
1791358 1850578 1905724 1967779 2030538 2066755 2150248 2210220 2255545 2318479
2391358 2452434 2523555 2584819 2651819 2720446 2788047 2853800 2919282 3003699
3046914 3144841 3218777 3288963 3363089 3437347 3509131 3614757 3714914 3814815
3914815
```

Override three entries before reflection:
$$
V(0.3)=F(0.3)+e_{10}+r,\quad V(0.4)=F(0.4)+m,\quad V(0.5)=K/2.
$$
Use single turns with density $B(V'-mw/2)/2$, where $w$ is the sum of the two mark densities. Total event probability is $BK/2$. All axial losses are at most $Bm$. For $(s,t]$ put
$$
N=H(s)-H(t)+H(1-t)-H(1-s),\quad
D=V(t)-V(s)+mH(\max(s,1-t))/2-F(t-s).
$$
The density test on each hundredth is $V(t)-V(s)\ge mN/2$. The normalized transverse residual is $D$.

Here are exact replication details. First use $F(x)=x^2$, $e_2=e_4=1/7$ and otherwise $e_n=4(1-\mathbf1_{3\nmid n}/n^2)/27$. This gives $r=1/405$. For every $2\le n\le36$ and $0\le i<j\le n$ evaluate $e_n+r-|D|$ at $(s,t)=(i/n,j/n)$. Also test $n=100$ with budget $e_{37}+r-10^{-4}$. The only zeros are
$$
(n,i,j)=(5,0,2),(5,0,5),(5,3,5),(10,0,3),(10,3,6),(10,4,7),(10,7,10).
$$
The minimum of all other margins including the density tests is $5491591/554445000000$. These comparisons require only rational arithmetic.

Returning to the actual law, $F$ and each $e_n$ change by at most $2\rho$, hence $r,m,K,V$ change by at most $3\rho,5\rho,8\rho,16\rho$ respectively. Every margin changes by less than $50\rho$. The seven zeros persist exactly by reflection, the overrides and $K=V(0.4)+2V(0.3)$ from the lower bound identity.

Finally triangulate the endpoint domain $0\le s\le t\le1$ on hundredths, splitting along $s+t=1$ wherever it crosses a cell. The loss term $D+F(t-s)$ is affine on each triangle. For the squared target the interpolation error is the variance of the vertex lengths, at most $10^{-4}$ since their range is at most $0.02$. Diagonal vertices have zero residual. Thus in the quadratic model the hundredth tests imply the bound $e_{37}+r$ everywhere with more than $9\cdot10^{-6}$ to spare. The same perturbation estimate applies pointwise. Since $e_n\ge e_{37}$ for $n\ge37$, this covers every remaining grid.

### Forced readings and recovery of the prime clock

Every optimizer has the seven transverse contacts above. Use both ordered partitions $(4,3,3)$ and $(3,3,4)$ of ten. For each, equality forces every inequality in the mixed test to be tight. In particular the exceptional event has probability $Bm$ and coincides almost surely with failure of the six-slot adjacent product to have axial score one. Indeed that score is zero on the exceptional event, and the expected axial loss cannot exceed $Bm$. Off the event the triple score excess must vanish. The full transverse loss is $B(1-m)$ and each single block has transverse loss equal to its target loss plus the applicable error budget. These statements about transverse means hold separately at all six inputs on both transverse basis vectors. Each diagonal error reaches its signed bound because their average does, and the Euclidean bound leaves no orthogonal component. Likewise the mean axial image on either six-slot product is $(1-Bm)i$ at every input.

Write $R(T)$ for optimal regret as a function of horizon and $D(x)=1-C(x)$. Subtracting the balanced formulas gives
$$
Q(x)=\tfrac{81}{10}R(5x/2)=D(x)+D(x/2)-2D(3x/4).
$$
Thus an exact short-time regret curve determines the [Gaussian prime clock](ch03-prime-clock-orientation.md). In fact $\mu_2=16\lim_{x\downarrow0}Q(x)/x^2$. Put $W(x)=D(x)-\mu_2x^2/2$, $Y(x)=Q(x)-\mu_2x^2/16$ and $(Af)(x)=2f(3x/4)-f(x/2)$. Then $W=Y+AW$. On any short interval starting at zero within the formula's domain, use $\|f\|_4=\sup_{x>0}|f(x)|/x^4$ restricted to that interval. Since $2(3/4)^4+(1/2)^4=89/128$, Taylor's bound gives
$$
\left\|W-\sum_{j=0}^{k-1}A^jY\right\|_4\le(89/128)^k\mu_4/24.
$$
With the quadratic coefficient fixed, perturbing $Y$ costs at most $128/39$ times its error in this norm.

For known $\sigma>0$, Gaussian decay and ordinate counting give locally uniform convergence of the cosine series on the complex plane. The identity theorem and uniqueness of characteristic functions recover the symmetrized probability measure, hence its positive ordinate law by absolute value. If $p_\gamma$ are its folded atom masses, then
$$
\sum_{0<\gamma\le H}p_\gamma e^{\sigma^2\gamma^2/2}
\sim H\log H/(2\pi Z),
$$
where $Z$ is the original Gaussian normalizer, by the Riemann–von Mangoldt formula. This fixes $Z$ and therefore every multiplicity. By classical RH the nontrivial zeros are $1/2\pm i\gamma$, so these data specify them for the prime explicit formula. The local weighted error estimate does not bound analytic continuation from noisy data.

### What finite noisy regret readings determine

Fix $a>0$ inside the short-time range for $Q$, and a target $t>a$. Assume $\mathbb E e^{b\gamma^2}\le M$ for some $b>0$, as holds for the Gaussian clock when $b<\sigma^2/2$. Suppose each reading of $Q$ has absolute error at most $\epsilon$ (multiply regret errors by $81/10$). No second moment calibration is needed.

Interpolate the readings at $a\sqrt{j/n}$ as a polynomial in $z=j/n$, for $j=0,\ldots,n$, using the exact zero at the origin. Divide its coefficient of $z^k$ by
$$
c_k=1+4^{-k}-2(9/16)^k,\qquad 1\le k\le n.
$$
Evaluate at $u=(t/a)^2$ and subtract from one. For $P_n(L)=M(L^2/(b(n+2)))^{n+1}$, the resulting estimate satisfies
$$
|\widehat C(t)-C(t)|\le P_n(t)+8[2e(1+u)]^n(\epsilon+4P_n(a)).
$$

Indeed the degree $2n$ Taylor polynomial of the cosine mean has error at most $P_n(L)$ on $[-L,L]$, by the next even Taylor bound and $\mathbb E\gamma^{2n+2}\le M(n+1)!/b^{n+1}$. The dilation difference multiplies each nonconstant coefficient in squared time by $c_k\ge1/8$ (the minimum occurs at one). For the Lagrange basis at node $j/n$, sum absolute coefficients weighted by $u^k$. Bounding each numerator factor by $1+u$ gives at most $(1+u)^n n^n/(j!(n-j)!)$. Summing over nodes and using $n!\ge(n/e)^n$ proves the estimate. With $\ell=\log(1/\epsilon)$, taking $n=\lceil2\ell/\log\ell\rceil$ for sufficiently small noise gives error at most $\epsilon\exp(O(\ell/\log\ell))$ for fixed parameters.

### Why a constant amplification factor fails

Consider the wider class of positive frequency laws with a common exponential moment bound. This comparison does not vary the zeros of the zeta function. Even access to the whole noisy interval cannot generally remove the exponential correction in order of magnitude on the logarithmic scale.

Let $J$ be binomial with parameters $2n,1/2$. Choose $d>0$ with $dt<1$ and $d\sqrt n$ nonintegral for every positive integer $n$. Fold the frequency $d+(J-n)/\sqrt n$ by absolute value, conditioning separately on even and odd $J$. Both laws have uniformly bounded exponential moments of the required kind for $0<b<1/2$. Indeed Hoeffding gives conditional tails at most $4e^{-v^2}$ for $|J-n|/\sqrt n\ge v$. The squared folded frequency is at most $2d^2+2(J-n)^2/n$. Both laws have the same second and fourth moments for $n>2$ by finite differences, and admit a common sufficiently small observation window by the moment criterion.

By the binomial theorem the difference of cosine means is
$$
2(-1)^n\cos(dx)\sin^{2n}(x/(2\sqrt n)).
$$
Consequently the two $Q$ curves on $[0,a]$ differ by at most $2\epsilon_n$ where $\epsilon_n=4(a/(2\sqrt n))^{2n}$. Their midpoint is an admissible observation for either law. At $t$ any estimator on this observation errs for at least one law by at least
$$
\cos(dt)\sin^{2n}(t/(2\sqrt n))\ge c(t,d)\epsilon_n(t/a)^{2n}
$$
for some positive constant and all large $n$, since $(\sin y/y)^{2n}\to e^{-t^2/12}$ at $y=t/(2\sqrt n)$. As $\log(1/\epsilon_n)=n\log n+O(n)$, this matches the order of the logarithmic correction along the sequence. The obstruction concerns extrapolation under a moment prior. It gives no lower bound for a narrower arithmetic family.

For $\epsilon_n\le\epsilon<\epsilon_{n-1}$ the same pair works, and $\epsilon_{n-1}/\epsilon_n=(4n/a^2)(n/(n-1))^{n-1}\le4en/a^2$. The second moment is $d^2+1/2$ and the fourth moments are uniformly bounded by the tail estimate. Fix a common sufficiently small $a$ and a class containing these pairs with the stated uniform moment bounds. The worst-case optimal error for deterministic bounded noise is therefore $\epsilon\exp(\Theta(\ell/\log\ell))$ since the polynomial factor in $n$ is absorbed by $(t/a)^{2n}$.

### Sharp logarithmic amplification

Write $\mathcal E(\epsilon)$ for minimax absolute error in estimating $C(t)$ from $Q$ on $[0,a]$ with deterministic uniform noise $\epsilon$. Take all positive frequency laws with $\mathbb E e^{b\gamma^2}\le M$ and $\mu_2\ge m_0>0$, where $e^{bm_0}<M$. Choose $a$ within a common short window, possible by the fourth moment bound. For fixed $t>a$ and $L=\log\ell$,
$$
\log\frac{\mathcal E(\epsilon)}{\epsilon}
=\operatorname{arcosh}(2u-1)\left(\frac{\ell}{L}+\frac{\ell\log L}{L^2}\right)
+O(\ell/L^2).
$$
The upper bound uses only finitely many readings. The lower bound requires the freedom to vary the frequency law.

On polynomials vanishing at zero put $\mathcal Bp(z)=p(z)+p(z/4)-2p(9z/16)$. Its eigenvalues on positive monomial degrees are $c_k$. For $q=\mathcal Bp$, all norms on $[0,1]$,
$$
|p'(0)|=8|q'(0)|,\qquad
\|p''\|_\infty\le(128/39)\|q''\|_\infty.
$$
Indeed the two scaled second derivatives have total weight $89/128$. Applying Markov's polynomial inequality twice and integrating gives $\|p\|_\infty\le 24n^4\|q\|_\infty$ for degree at most $n\ge1$.

Use the uniform grid of $4n^2$ subintervals in squared time $z=(x/a)^2$. Fit a polynomial of degree at most $n$ vanishing at zero by minimizing the maximum discrepancy to the readings. The transformed Taylor polynomial of $D(a\sqrt z)$ fits within $\epsilon+4P_n(a)$. Thus the difference from this transformed polynomial has grid norm at most twice that amount and uniform norm at most twice its grid norm by Markov's derivative bound $2n^2$ times the uniform norm. Invert $\mathcal B$ and use the Chebyshev extremal inequality at $u>1$. Subtracting the estimate from one costs at most
$$
P_n(t)+96n^4 T_n(2u-1)(\epsilon+4P_n(a)).
$$
Choose the least large integer with $n\log n-Cn\ge\ell$ for a sufficiently large fixed $C$ so both Taylor tails are below $\epsilon$.

For the converse choose $d>\sqrt{m_0}$ with $e^{bd^2}<M$, $\cos(dt)\ne0$ and $d\sqrt n$ never integral. Consider
$$
f_n(x)=\cos(dx)\left[T_n\left(2\frac{1-\cos(x/\sqrt n)}{1-\cos(a/\sqrt n)}-1\right)-(-1)^n\right].
$$
For large $n$ it vanishes at zero and has magnitude at most two on the observation interval. At $t$ the inner argument is $2u-1+O(1/n)$, so $\log|f_n(t)|=n\operatorname{arcosh}(2u-1)+O(1)$.

Expand in cosines and fold all frequencies to positive values. The resulting signed measure has mass zero, support below or equal to $d+\sqrt n$ and total variation at most $(Kn)^n$ for a fixed $K$. Indeed the inner affine cosine expression has coefficient sum in absolute value $O(n)$, cosine products do not increase the product of these sums, and the Chebyshev recurrence gives the bound by induction. Scale by $\epsilon/4$ and take the largest large integer with $n\log n+Cn\le\ell$, increasing $C$ if needed. The scaled total variation times $e^{b(d+\sqrt n)^2}$ tends to zero. Add identical mass at $d$ to each Jordan part to make both probabilities. Their exponential and second moments tend to $e^{bd^2}$ and $d^2$, so they belong to the class. Their $Q$ curves differ by at most $2\epsilon$ while their target values differ by $\epsilon|f_n(t)|/4$. Taking midpoint data proves the lower estimate.

Both degree choices give $n=\ell/L+\ell\log L/L^2+O(\ell/L^2)$ by substitution and the mean value theorem. Since $T_n(2u-1)=\cosh(n\operatorname{arcosh}(2u-1))$, the bounds agree to the stated precision.

### One reading for the fixed zeta spectrum

Now fix the actual positive ordinates and multiplicities from the [Gaussian prime clock](ch03-prime-clock-orientation.md). Only $\theta=\sigma^2/2\ge\theta_0>0$ varies. Write $X=\gamma^2$, with distinct values $x_1<x_2<\cdots$, and let $p_0$ be the probability of $x_1$ at $\theta_0$. Put $\Delta=x_2-x_1$. For independent copies $X,Y$ define at $\theta_0$
$$
H=\frac{\mathbb E[(X-Y)^2(X+Y)]}{\mathbb E[(X-Y)^2]}.
$$
Choose a fixed reading time $s>0$ with $s^2H\le1/8$ and $(5s/2)^2\mathbb E_{\theta_0}X^2/\mathbb E_{\theta_0}X\le10^{-12}$. This latter condition holds throughout the family because the ratio is a mean under weights multiplied by $X$, decreasing under exponential tilting. Then
$$
\sup_{t\in\mathbb R}|C_\theta(t)-C_\eta(t)|
\le \frac{64}{s^2 p_0\Delta}|Q_\theta(s)-Q_\eta(s)|.
$$

To prove this, let $g_v(X)=1-\cos(v\sqrt X)$ and $f=g_s+g_{s/2}-2g_{3s/4}$, so $Q_\theta(s)=\mathbb E_\theta f$. The sine remainder gives $|g_v'(X)-v^2/2|\le v^4X/12$, hence $|f'(X)-s^2/16|\le s^4 X/6$. The independent-copy identity for covariance and integration between the two arguments give
$$
\left|\frac{\operatorname{Cov}_\theta(X,f(X))}{\operatorname{Var}_\theta X}-\frac{s^2}{16}\right|\le s^4H/12.
$$
Indeed the divided difference error is at most $s^4(X+Y)/12$. Its weighted mean uses the tilt of the pair law by $(X-Y)^2$, under which the mean of $X+Y$ decreases with $\theta$ since its derivative is minus its variance. All differentiations follow from Gaussian summability. Thus $-\partial_\theta Q_\theta(s)\ge s^2\operatorname{Var}_\theta X/32>0$.

The first atom has probability at least $p_0$, so the pair formula gives $\operatorname{Var}_\theta X\ge p_0\Delta\,\mathbb E_\theta(X-x_1)$. Meanwhile $|\partial_\theta C_\theta(t)|\le2\mathbb E_\theta(X-x_1)$ by centering the cosine and subtracting $x_1$ from $X$. Integrating proves the claim.

Clip a noisy reading to the closed range, including the limiting point mass at $x_1$, and invert by monotonicity. The same constant times the noise controls the entire recovered clock. The order is sharp even with all readings on $[0,s]$: on a compact interior parameter interval their derivatives are uniformly bounded, while at a sufficiently small fixed nonzero lag $\partial_\theta C_\theta(t)=t^2\operatorname{Var}_\theta X/2+O(t^4)$ is bounded away from zero. Two parameters separated by a small constant times the noise therefore admit common midpoint data. The parameter itself has no uniform inverse bound on the half-line because the readings converge as $\theta\to\infty$.

### Endpoint sufficiency and the first spectral gap

In the same window the sup distance between any two reading curves on $[0,s]$ equals their distance at $s$. To see this, write $f_v=g_v+g_{v/2}-2g_{3v/4}$. For $y=v\sqrt X$,
$$
\partial_X\partial_v g_v(X)=\tfrac v4(\sin y/y+\cos y).
$$
The difference from $v/2$ is at most $v^3X/6$. Since $1+2^{-4}+2(3/4)^4<2$, the mixed derivative of $f_v$ differs from $v/8$ by at most $v^3X/3$. The same pair estimate gives
$$
-\partial_v\partial_\theta Q_\theta(v)\ge\operatorname{Var}_\theta X\,(v/8-v^3H/6)>0
\quad(0<v\le s).
$$
Integration gives the distance assertion.

Let $z=e^{-\Delta\theta}$, $z_0=e^{-\Delta\theta_0}$, and $q(z)=Q_\theta(s)$. Then $q$ is continuously differentiable on $[0,z_0]$ with derivative bounded above and bounded away from zero. Only zero needs checking. With $m_j$ the multiplicity at $x_j$, divide all weights by the first. The remaining ratios are $(m_j/m_1)z^{(x_j-x_1)/\Delta}$ for $j\ge2$. Their series and first derivatives converge uniformly by Gaussian summability at $z_0$. Hence
$$
q'(0)=A=\frac{m_2}{m_1}(f_s(x_2)-f_s(x_1))>0.
$$
Indeed $H\ge x_1+x_2$ by the pair weights, so the earlier divided difference bound proves positivity.

Suppose $\theta_0\le\theta\le U$ and the uniform absolute reading noise is at most $\epsilon$. The exact minimax absolute error for $\theta$ using either the endpoint or the entire curve is
$$
\frac{1}{2\Delta}\max\{\log(w/z): e^{-\Delta U}\le z\le w\le z_0,\ q(w)-q(z)\le2\epsilon\}.
$$
The midpoint of the feasible parameter interval from the endpoint gives the upper bound. Each feasible pair admits the midpoint of its two full curves as common data, giving the reverse inequality.

Jointly as $U\to\infty$ and $\epsilon\downarrow0$ this error is asymptotic to
$$
\frac{1}{2\Delta}\log(1+2\epsilon e^{\Delta U}/A).
$$
For the lower bound start at $z=e^{-\Delta U}$ and increase the reading by $2\epsilon$. The coordinate increment is $(2/A+o(1))\epsilon$. A maximizing pair must have $z\to0$, since away from zero its log ratio is $O(\epsilon)$ while the lower bound divided by $\epsilon$ diverges. Then $w\to0$ as well, giving the same upper estimate by continuity of the derivative. Thus uniform consistency for the growing parameter interval holds exactly when $\epsilon e^{\Delta U}\to0$.

### Removing the lower bound on Gaussian width

Let the admissible half-line be $\theta\ge h$ with $h\downarrow0$. Use $s=c\sqrt h$ for a fixed $0<c\le10^{-7}$. For the entire clock in uniform norm on real time, let $E(h,\epsilon)$ denote minimax error with deterministic noise at most $\epsilon$ on the reading interval $[0,s]$, allowing arbitrary bounded function estimates. Then
$$
E(h,\epsilon)\asymp\min(1,\epsilon/h).
$$
In fact as $\epsilon/h\to0$ with positive noise,
$$
E(h,\epsilon)\sim\frac{16K}{c^2}\frac{\epsilon}{h},\qquad
K=\sup_{\theta>0,\,t\in\mathbb R}
\frac{|\partial_\theta C_\theta(t)|}{\operatorname{Var}_\theta X}.
$$

To check the window, the Riemann–von Mangoldt count gives
$$
\lim_{h\downarrow0}\mathbb E_h[(hX)^j]=\Gamma(j+1/2)/\Gamma(1/2),\quad j=1,2,3.
$$
Indeed integrate the counting function against the negative derivative of $y^{2j}e^{-y^2}$ after setting $y=\sqrt h\,\gamma$. Dividing the rescaled count by $h^{-1/2}\log(1/h)$ gives limit $y/(4\pi)$ and a uniform bound by a constant times $1+y^2$. Dominated convergence and division by the case $j=0$ give the formula. Thus $hH\to3$ with $H$ evaluated at $h$, and $h\mathbb E_hX^2/\mathbb E_hX\to3/2$. Both reading conditions hold for small $h$.

The ratio defining $K$ tends uniformly to zero as $\theta\downarrow0$ by Cauchy–Schwarz and $\operatorname{Var}_\theta X\sim1/(2\theta^2)$. On every remaining half-line it is bounded by the first-gap estimate, and it is positive somewhere by the small-lag expansion. Consequently
$$
\sup_{\theta\ge h,t\in\mathbb R}
\frac{s^2|\partial_\theta C_\theta(t)|}{|\partial_\theta Q_\theta(s)|}\longrightarrow16K.
$$
Indeed on any fixed half-line bounded away from zero the divided difference estimate gives uniform convergence of the denominator divided by $s^2\operatorname{Var}_\theta X$ to $1/16$. Near zero the same normalized denominator stays above $1/32$.

Clipping and inversion now give the upper estimate, capped at one by the zero estimator. For the reverse direction fix any interior $\theta,t$ with nonzero clock derivative. Increase $\theta$ until the endpoint reading drops by $2\epsilon$, possible locally when $\epsilon/h\to0$. By the mean value theorem the increment is asymptotic to $32\epsilon/(s^2\operatorname{Var}_\theta X)$. Endpoint sufficiency gives common midpoint data, so half the resulting clock separation is a lower bound. Taking the supremum proves the equivalent. For the order estimate at all noise levels use a fixed small parameter increment times $\min(1,\epsilon/h)$ in the same argument, since locally the endpoint derivative is $O(h)$ and the chosen clock derivative stays bounded away from zero.

### Adapting the window to the clock

Keep the fixed spectrum and deterministic error $\epsilon$ per reading of $Q$. Now allow sequential choices of $v$ within the explicit moment window for every parameter still compatible with the data. Write $\theta\ge h$ and fix a sufficiently small constant $H_0>h$. For all sufficiently small positive $\epsilon$, uniform clock error $O(\epsilon)$ is attainable with
$$
O\left(1+\frac{\log(H_0/h)}{\log(1/\epsilon)}\right)
$$
readings. The constants are independent of $h$. This order is necessary even for a sufficiently small fixed accuracy under the same window restriction.

Write $r=\min(\theta,H_0)$ and let $0<b\le r$ be a certified lower bound. At $v=c\sqrt b$ with the previous fixed $c$, there are constants $0<A<B$ such that
$$
A b/r\le Q_\theta(v)\le B b/r.
$$
Indeed $r\mathbb E_\theta X$ is bounded above and away from zero by the scaled moment limit and monotonicity. Integrating the derivative estimate for $f_v$ gives an error at most $v^4\mathbb E_\theta X^2/12$ around $v^2\mathbb E_\theta X/16$, negligible by the window condition. Both window conditions hold by the preceding limits at $b$.

Start at $b=h$. At $b=H_0$ use the fixed half-line inversion. Otherwise take the reading $y$. If $y\le3\epsilon$, replace $b$ by $Ab/(4\epsilon)$ and repeat. This remains a lower bound since $Q_\theta(v)\le4\epsilon$. If $y>3\epsilon$, set
$$
b'=\frac{Ab}{y+\epsilon}.
$$
Then $Ar/(2B)\le b'\le r$ because $y+\epsilon\le2Q_\theta(v)$. Take one final reading at $c\sqrt{b'}$ and invert on the parameters consistent with the first reading of this step and the certified bound. More explicitly, restrict to $b'\le r\le 2Bb'/A$, clip to the closed reading range and invert, allowing the limiting clock at infinity.

For this last inversion the ratio $|\partial_\theta C_\theta(t)|/\operatorname{Var}_\theta X$ is uniformly $O(r)$ by Cauchy–Schwarz at zero and the first-gap bound elsewhere. The final reading derivative has magnitude at least $c^2 b'\operatorname{Var}_\theta X/32$. Hence the error is $O(\epsilon)$ uniformly in real time. The repeated updates multiply $b$ by $A/(4\epsilon)$, proving the count.

For necessity follow a deterministic strategy on all-zero answers. Suppose all $\theta\ge b$ are still possible with $b\le H_0$. The explicit moment restriction at $b$ forces $v^2\le Kb$ by the scaled moments. Since $|Q_\theta(v)|\le 2v^2\mathbb E_\theta X$, zero remains possible for all $\theta\ge K'b/\epsilon$ whenever $K'b/\epsilon\le H_0$, for a fixed sufficiently large $K'$. This follows by monotonicity of the mean and its upper bound at the new floor. Beginning at $h$, the strategy cannot stop while this argument retains both $H_0$ and $2H_0$ if the required error is less than half their clock distance. That distance is positive by the distinct second moments. Iteration gives the stated lower order, including the need for at least one reading.

### A fixed number of readings

For each fixed integer $k\ge1$, the minimax uniform clock error with at most $k$ adaptive readings satisfies
$$
E_k(h,\epsilon)\asymp_k\min\{1,\max(\epsilon,\epsilon^k/h)\}.
$$
Indeed run the rule above until one reading remains. An earlier large response allows the final inversion with error $O(\epsilon)$. If every previous response was small, the certified floor is $b=h(A/(4\epsilon))^{k-1}$. The last reading at $c\sqrt b$ then gives error $O(\epsilon/b)$ by the fixed-window bound, capped at one by the zero estimate. Reaching $H_0$ earlier permits immediate fixed half-line inversion.

For the lower bound choose a fixed short parameter interval starting at $H_0$ on which the derivative of one clock value has constant sign and magnitude bounded below. This exists by the small-lag expansion. On this interval $|\partial_\theta Q_\theta(v)|\le Dv^2$ for a fixed $D$ by the covariance formula and $|f_v(X)|\le2v^2X$. Every permitted query while even one parameter in this interval remains feasible has bounded $v$. Two parameters there separated by a sufficiently small constant times $\epsilon$ therefore admit common midpoint answers recursively at every step, giving the $\epsilon$ lower bound.

Set $b=h(K'/\epsilon)^{k-1}$. If $b>H_0$, the preceding bound suffices since $\epsilon^k/h<(K')^{k-1}\epsilon/H_0$. Otherwise answer zero for the first $k-1$ readings. The entire fixed interval remains possible, and the last query satisfies $v^2\le Kb$. A pair in the interval separated by a small constant times $\min(1,\epsilon/b)$ admits a common final midpoint answer. Half their clock distance proves the remaining lower bound. Stopping earlier on this history leaves the whole interval unresolved.

Thus a fixed budget $k$ achieves $O(\epsilon)$ exactly when $h=\Omega(\epsilon^{k-1})$. For $h=H_0\epsilon^\alpha$ with fixed $\alpha>0$ the least such budget is $1+\lceil\alpha\rceil$. When $\log(H_0/h)/\log(1/\epsilon)\to\infty$ and $\epsilon\to0$, the leading multiplier of that ratio in the required count is one. Indeed the upper and lower iteration denominators are $\log(A/(4\epsilon))$ and $\log(K'/\epsilon)$, and rounding and the final readings cost only a bounded additive term.

### Which native word laws can joint Hopf readings distinguish?

Use one random native word on all selected representatives in each trial. Record the three Hopf images of the basis axes at each representative, keeping the common draw. A word and its negative have identical records. On the resulting 144 classes, the full matrix of uncentered second moments determines every probability law exactly if and only if the selected indices contain four cyclically consecutive residues modulo six. Even all six first moments together with total mass have rank only 55. This experiment recovers a law on terminal transformations modulo sign, leaving the spelling and intermediate history undetermined.

Here is a finite proof. Let $P$ cycle the coordinate axes in order and let
$$
G=\{\operatorname{diag}(x,y,xy)P^j:x,y\in\{-1,1\},\ 0\le j<3\}.
$$
Conjugation by each Hurwitz unit gives one of these rotations, with opposite units giving the same rotation. Indeed the coordinate units give diagonal signs and conjugation by $(1+i+j+k)/2$ gives $P$. The 288 transformations above project onto $G^2$ since simultaneous negation was already identified and each rotation pair has at most two lifts there. For $(A,B)\in G^2$ concatenate the entries of the following matrices into a vector $v_{A,B}$ for the selected indices $r$:
$$
A\operatorname{diag}(1,(-1)^r,(-1)^r)P^{-r}B^\top.
$$
These are the conjugation matrices of the transformed representatives. Use the vectors as rows of $V$ and put $K=VV^\top$. The Gram matrix for the second moment features is the entrywise square of $K$. For the augmented first moments it is $K$ plus the all-ones matrix. The constant feature is already a sum of squares of one column, and each entry is its signed cofactor, so adding first moments to second moments changes no rank.

For reproducibility, loop over nonempty subsets of the six indices, form the integer Gram matrix and count pivots by rational elimination. For the square one may split by the difference of the two cyclic exponents modulo three because different differences give disjoint entry supports. In order of subset sizes one through six the ranks with their frequencies are
$$
12:6,\quad
36:3,\ 48:12,\quad
48:2,\ 99:12,\ 111:6,\quad
126:6,\ 135:3,\ 144:6,\quad
144:6,\quad 144:1.
$$
At size four the full ranks occur at the six translates of $\{0,1,2,3\}$. At deficient rank a nonzero null direction for the moment map has zero sum, so small opposite perturbations of the uniform law give distinct indistinguishable laws. Full rank permits linear inversion. Independent redraws at different representatives would replace cross moments by products of means and lose this conclusion.

### Minimum number of joint input pairs

Assume all within-input second moments are available. Count a pair when all cross products of the two nine-entry records are measured with a shared draw. For four consecutive inputs numbered zero through three, five pairs are necessary and sufficient. The only pair that can be omitted is $(1,2)$. With five or six inputs the minimum falls to four. Number five consecutive available inputs zero through four and pair input one with each of the other four. Cyclic relabeling preserves rank since shifting by one replaces every input rotation by left and right multiplication by fixed members of $G$, permuting the rows.

To verify, let $D_i$ be the Gram matrix for the nine entries at input $i$. For a set of pairs $E$ take the rank of
$$
\sum_i D_i\circ D_i+\sum_{(i,j)\in E}D_i\circ D_j
$$
where the first sum runs over available inputs and $\circ$ denotes entrywise multiplication. With four inputs all fifteen choices of four pairs have deficient rank, and deleting one of six pairs gives full rank only for the stated deletion. With five and six inputs the empty ranks are 48 and 57. Testing each pair alone adds at most 27 dimensions, so even three pairs give rank at most $57+3\cdot27=138$ by subadditivity modulo the initial feature span. The indicated four pairs give rank 144 in both cases.

### Stability at the four-pair minimum

With five inputs there are exactly two successful four-pair choices, and with six there are 36. In all these cases, writing $M$ for the linear map from class probabilities to the measured moments,
$$
\|p-p'\|_2\le\tfrac14\|Mp-Mp'\|_2.
$$
The constant is sharp. Stack all 81 entries of each within-input matrix and of each selected cross matrix, counting each pair in one orientation only.

Here is a small integer verification. The three exponent-difference blocks of the Gram matrix are equivalent by multiplying $A$ on the left by $P$, which permutes output rows. In the zero-difference block order the 48 rows by common exponent and then the four independent sign bits. Transform the signs by the normalized Walsh matrix of order 16. Each matrix entry of a record is zero or a fixed sign times a character of those bits for each exponent, with the character determined by the row and column. Products are again characters. Thus the transform separates sixteen symmetric three-by-three blocks. Equivalently conjugate by the unnormalized sign matrix on each exponent and divide by 16.

Loop over the four-element subsets of the available pairs. Retain those with all sixteen determinants nonzero. This gives the counts above. Subtract 16 from each diagonal entry of each retained block. All principal minors are nonnegative and some block has zero determinant for each choice. Hence the least Gram eigenvalue is 16. Taking opposite copies of a minimizing eigenvector in two equivalent exponent-difference blocks gives a zero-sum minimizing direction. Small perturbations of the uniform law in that direction prove sharpness.

### One draw and third moments

A single exact joint record identifies the sampled class if and only if the selected set contains at least three indices and both parities. To see this, write $Q_r$ for the input rotations. Matching two records forces the relative right rotation to commute with each $Q_r^{-1}Q_j$ for a fixed selected $r$, and then determines the relative left rotation. Within $G$, a nonidentity diagonal sign has centralizer the four diagonal signs. A rotation with nonzero cyclic exponent has centralizer its three powers, since no nonidentity diagonal sign commutes with a three-cycle. Thus two indices leave at least three choices. Three of one parity give only powers of $P$. In a mixed triple choose the anchor in the repeated parity. Its same-parity partner forces the centralizer into the powers of $P$, while the opposite-parity partner has a nonidentity diagonal factor and excludes both nontrivial powers.

The full uncentered third moment of the concatenated record determines the distribution of the record for every nonempty subset. Indeed for the entrywise cube of $K$ the exact ranks are 12 for one input, 36 for opposite indices three apart, 48 for other pairs and same-parity triples, and 144 otherwise. These follow by the same integer elimination and equal the numbers of distinct records. Thus any mixed triple suffices for arbitrary class laws at order three, while none suffices at order two. One draw identifies its own class only, without identifying its sampling probabilities.

### One signed reading beyond the Hopf quotient

Given an exact identifying record, distinguish the two lifts by one additional real reading $\langle u,Gq_0\rangle$ on the same draw with a fixed unit vector $u$ in four dimensions. This requires access to the signed quaternion. Every Hopf image alone is unchanged by global negation. The sharp worst-case absolute noise threshold for this extra channel is $1/\sqrt{28}$, with strict inequality required. Up to coordinate signs and permutations the optimal directions are
$$
(1,1,1,5)/\sqrt{28},\qquad (1,3,3,3)/\sqrt{28},\qquad (2,2,2,4)/\sqrt{28}.
$$

Indeed the possible outputs at $q_0$ are exactly the 24 Hurwitz units by the full left and right unit action. The margin is the least absolute inner product with these units, since the candidates are antipodes and midpoint noise makes them indistinguishable at equality. For positive margin divide the direction by the margin and sort its absolute coordinates as $a\le b\le c\le d$. The coordinate units give $a\ge1$. The half-coordinate units require every signed sum to have magnitude at least two. Put $p=d-c$ and $q=b-a$. In particular $|p-q|\ge2$ and $|p-a-b|\ge2$.

If $p\ge a+b+2$, then $d\ge5$. Otherwise $p\le a+b-2$. In this case either $q\ge p+2$, giving $b\ge3$, or $p\ge q+2$, forcing $a\ge2$ and $d\ge4$. These three cases give componentwise lower bounds by the three displayed numerators respectively. Each has squared norm 28 and meets all signed sum tests, proving both optimality and completeness.

### Decoding all native letters from prefixes

Suppose each step applies exactly one of the 64 letters and we can query the current prefix at any input index and basis axis, receiving the signed Hopf vector. From the identity start, five such queries per step suffice to recover the entire spelling, including its signed lift. Five are necessary in the worst case for immediate decoding even with adaptive axis choices.

Indeed the eight positive-real trigrams induce the eight rotations of nonzero cyclic exponent, bijectively since no two are antipodal. If the previous left and right exponents are $a,b$ modulo three, the new pair ranges over all rotations with respective exponents unequal to $a,b$. Query axes $i,j$ at each of inputs zero and one. At input two query $j$ if $b=0$ and $i$ otherwise. For each of the nine choices of $a,b$, filtering the 144 rows above and retaining just these five columns of the rotation records gives 64 distinct tuples. Dividing the new pair by the previous pair on the right recovers the letter and hence its prime label.

Among the candidates, 32 have exponent difference $a-b$ because both increments can be equal in two ways, with sixteen sign choices each. At fixed difference the output coordinate of every basis query is fixed, leaving only its sign. Four binary answers cannot distinguish 32 possibilities. Finally, omitting an intermediate prefix can hide a letter followed by its inverse. Conjugating both trigrams gives another legal letter, so any of 64 such two-step loops leaves identical records outside the missing prefix.

### Correcting one erroneous basis image

Allow one arbitrarily replaced vector per step. Nine queries are necessary and sufficient for immediate decoding. Number the axes zero through two in order. At inputs zero and one measure all three axes, at input two measure both axes other than $b$, and at input three measure axis $b-1$ modulo three. In each of the nine filtered tables above, count unequal vector positions for each of the $\binom{64}{2}$ row pairs. The minimum is three, so the Hamming balls of radius one are disjoint. Starting from the identity, induction restores every letter.

Even adaptive strategies need nine. Restrict to the 32 candidates of common exponent difference and allow only sign flips. Pad any shorter strategy to eight queries. For each candidate the clean transcript and the eight transcripts with one flip are distinct by the first differing answer. At each node only two answers are possible for this restricted family. Correct decoding would therefore require $32\cdot9\le2^8$, a contradiction.
