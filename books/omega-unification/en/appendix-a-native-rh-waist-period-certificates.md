# Exact Replay Periods for Rational Mismatch Data

Fix a legal reversible gate edge and an effective clock. For a rational mismatch profile with denominator $729$ observed through lag $363$, there are words of least period $729$ times $21$, $26$, $28$, $30$, $31$, $32$, or any integer at least $35$. Observations of the same plateau through lag $453$ rule out a $1458$-tick word. Finite fields give the constructions. Two squared norms and a weighted count of close pairs give the doubled-period obstruction. Tracking both ends of a sliding window and testing four sets of frequencies rule out a $2187$-tick word when observations extend through lag $747$. At unknown length, a centered $729$-site count and two more readings give a lower bound of $3645$ ticks through lag $1046$. [Exact replay on a fixed gate edge](appendix-a-native-rh-waist-finite-spacing.md#sec-waist-finite-spacing-rational-knots)

For a cyclic binary word $x$ of length $L$, write $w$ for its number of ones, $A_j=\sum_{i\bmod L}x_i x_{i+j}$ for its autocorrelation, and $H_j=w-A_j$ for its mismatch half-count. A cyclic shift preserves weight, so the mismatch fraction is $2H_j/L$. On the fixed edge, the expected deficit at a clock node is this fraction times the edge deficit when the initial phase is uniform.

## Autocorrelation parity at twice an odd length {#sec-waist-autocorrelation-parity}

**ARGUED.** Let $L=2M$ with $M$ odd. For a cyclically symmetric array $a_j=a_{-j\bmod L}$ over $\mathbb F_2$, put $A(z)=\sum_{j=0}^{L-1}a_jz^j$. The array is the autocorrelation modulo two of some binary word of length $L$ exactly when $a_M=0$ and every self-reciprocal irreducible factor of $z^M-1$ has even multiplicity in $\gcd(A,z^{2M}-1)$. A monic factor $f$ is self-reciprocal if $z^{\deg f}f(z^{-1})=f(z)$. If $2^r\equiv-1\bmod M$ for some $r$, all factors are self-reciprocal and the multiplicity condition says that the gcd is a square.

In $R=\mathbb F_2[z]/(z^{2M}-1)$ let $z^*=z^{-1}$. The required representation is $A=XX^*$ because the coefficients of the product count cyclic differences and the representative of $X$ of degree below $L$ gives a binary word. Set $y=z^{M+1}$ and $\epsilon=1+z^M$. Then $y^M=1$, $\epsilon^2=0$, $\epsilon^*=\epsilon$, and $z=y(1+\epsilon)$. These identities give a surjection from $S[\epsilon]/(\epsilon^2)$ onto $R$, where $S=\mathbb F_2[y]/(y^M-1)$. Both rings have dimension $2M$ over $\mathbb F_2$, so the map is an isomorphism. Since $M$ is odd, $y^M-1$ has simple roots and $S$ splits into a product of finite fields.

At $y=1$ the norm of $u+\epsilon v$ is $u^2=u$. Substituting $z=1+\epsilon$ shows that the $\epsilon$ coefficient of $A$ is $A'(1)=a_M$, since the other symmetric pairs cancel in the derivative. This factor requires exactly $a_M=0$.

On each other self-reciprocal factor, inversion is a nontrivial field automorphism of order two, since an element of odd order that equals its inverse must be one. Write $A=a+\epsilon b$. Symmetry puts $a$ and $b$ in the fixed field. If $A=(u+\epsilon v)(u+\epsilon v)^*$ and $a=0$, then $u=0$ and hence $b=0$. The zero target is the norm of zero. For $a\ne0$, choose $uu^*=a$ and $t+t^*=b/a$, then set $v=ut$. If the fixed field has $q$ elements, the norm $u\mapsto u^{q+1}$ is onto its nonzero elements by cyclicity of the multiplicative group. The trace $t\mapsto t+t^*$ has kernel equal to the fixed field and image contained in it, hence is onto. The resulting norm is $a+\epsilon b$. In this component the other factors are units, so the factor generates the same ideal as $z^M-1=\epsilon$. The gcd exponent is zero, one or two according as $a+\epsilon b$ is a unit, a nonzero multiple of $\epsilon$ or zero. The condition therefore excludes exponent one.

Inversion exchanges the remaining factors in pairs. If $\sigma$ is the inversion isomorphism from the second ring to the first, an invariant pair has the form $(a,\sigma^{-1}(a))$ and is the norm of $(a,1)$. The Chinese remainder theorem assembles $X$ from the components. When $2^r\equiv-1\bmod M$, the relation $y^{-1}=y^{2^r}$ preserves every field factor, giving the square test.

## Three long runs exclude the doubled period at lag 453 {#sec-waist-lag-453-runs}

::: {.theorem #thm-waist-lag-453 title="The doubled period is excluded at lag 453" status="written-proof" proof="pf-waist-lag-453" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/4419"}
For a cyclic binary word of length $1458$ with mismatch fractions $q_j=2(14\min(j,1)+2\min(j,7))/729$ at $0\le j\le363$, the smaller of the numbers of ones and zeros must be $59$. Write $x_i$ for the bits after taking the rarer symbol as one, and put $A_j=\sum_{i\bmod1458}x_i x_{i+j}$. In lags $364$ through $487$ the sum of positive excesses of mismatch over $56/729$ is at least $43/729$, spread over at least $15$ lags. Writing $t_+=\max(t,0)$, we also have $\sum_{j=364}^{728}(A_j-3)_+\ge2$. Counting the type as part of the mark, there are at least two unordered pairs of same-type marks. Each pair has circular distance greater than $363$. Agreement through $452$ forces two distinct repeated types with separations at least $512$. The lower limit in the overlap sum then increases to $512$, and
$$
\sum_{j=453}^e A_j\le
\begin{cases}
0 & e=459,\\
1 & e=478,\\
2 & e=487.
\end{cases}
$$
In particular the word cannot continue the plateau through lag $453$.
:::

::: {.proof #pf-waist-lag-453}
Complement every bit if necessary to make $w\le729$. Put $N=1458$ and $A_j=\sum_{i\bmod N}x_ix_{i+j}$. Since the fraction is $2(A_0-A_j)/N$, the prescribed positive lags give $w=A_0=56+c$ and $A_j=c+4(7-j)_+$, with $0\le c\le673$. For $7\le m<729$, by reflection and $\sum_j A_j=w^2$, the overlaps missing at horizon $m$ have sum
$$
U=\sum_{j=m+1}^{N-m-1} A_j=2912-c(2m-111-c).
$$
The circular Hamming half-distance $w-A_j$ is subadditive in $j$. At $m=363$ each distance up to $729$ is a sum of at most three observed distances, each with half-distance at most $56$. Thus every missing overlap is at least $\max(0,c-112)$. The difference $U-731\max(0,c-112)$ is convex on each of $[5,112]$ and $[112,673]$. Its values at $5,112,673$ are all negative, so $c\le4$.

For any real vector $h$ on the $N$-cycle, write $R_j=\sum_i h_i h_{i+j}$. Expanding a squared norm gives
$$
0\le \sum_i\left(\sum_j h_jx_{i+j}\right)^2
=\sum_j A_jR_j
\le A_0R_0 + 2\sum_{j=1}^m A_jR_j+U\max_{m<j\le729}R_j.
$$
Use the following symmetric integer vectors. For $d=\min(i,N-i)=27k+r$ with $0\le r<27$, put $h_i=(27-r)v_k+rv_{k+1}$ from the knots $v$ below, with $h_{729}=27v_{27}$. For $m=363$ and $453$ respectively the knots are
$$
\begin{aligned}
v^{(363)}={}&(21,14,7,4,2,1,-3,-3,-5,-8,-8,-12,-15,-11,\\
&0,6,2,3,2,2,3,3,5,4,4,3,-5,-9),\\
v^{(453)}={}&(56,49,34,20,11,3,-6,-15,-21,-26,-31,-34,-33,-31,\\
&-28,-21,-8,9,20,19,11,6,6,8,8,8,9,10).
\end{aligned}
$$
At $(m,c)=(363,4)$ we get $(U,R_0,\max R_j)=(468,50392476,13824446)$ and upper bound $-177700400$. At $(453,3)$ the values are $(536,534552282,133103268)$ and upper bound $-29704566$. Both contradict nonnegativity. It remains to exclude $c\le2$ using only the observations through lag $363$.

**Three long runs.**

Use the ten backward-offset triples $T=\{0,a,b\}$ with $1\le a<b\le5$. A hit at $i$ means all three positions $i-T$ are occupied. Mark a hit if the preceding six sites have no hit of that type. Two successive marks of a type have forward gap at least $364$. Gaps $1$ through $6$ contradict the definition and gaps $7$ through $363$ align three distinct occupied pairs, exceeding the observed cap of two. If there were four marks, the gaps would be a permutation of $(364,364,365,365)$ or $(364,364,364,366)$. For each type and each gap multiset, count forward pairs between consecutive triples at lags $359$ through $363$. The four triples are disjoint and every counted pair has a different ordered pair of endpoints. For each gap $D$ the pairs have lags $D+u-v$ with $u,v\in T$. In every one of the twenty cases some observed lag has at least three pairs. Thus each type has at most three marks.

Let $L$ count the maximal runs of at least seven ones. Each contributes once, at its seventh one. The oldest bit needed to check a mark is at offset $5+6=11$. Use bit zero for the newest bit in a twelve-bit window $z$. The ten masks are $(7,11,13,19,21,25,35,37,41,49)$, with weights $b=(9,9,9,7,8,7,4,4,4,2)$. Set $a=(-3,6,6,6,4,1,-6,-14,-1)$ and let $g_T(z)$ indicate a mark. Each window is an edge from its eleven-bit prefix to its eleven-bit suffix. Its cost is
$$
C(z)=\sum_T b_Tg_T(z)+14[\,z\bmod256=127\,]-z_0\sum_{j=0}^8a_jz_j.
$$
Starting with potential zero, replace the potential of each state by the minimum of its current value and the old potential at each incoming edge's prefix plus that edge's cost. Pass 37 is unchanged. The integer check verifies that $C(z)+p(\mathrm{prefix})-p(\mathrm{suffix})$ is nonnegative for all 4096 windows. The potentials telescope on the cyclic word, so
$$
224-c=\sum_{j=0}^8a_j A_j\le 3\sum_T b_T+14L=189+14L.
$$
In particular $L\ge3$.

**The short-pair budget.**

Select the first seven sites in three distinct runs. Consecutive selected starts have gaps at least eight, since distinct runs have a separating zero. A gap in $[8,363]$ would align seven occupied pairs. A gap $D\in[364,367]$ gives three pairs at $D-4\in[360,363]$. Both violate the cap, so all three gaps are at least $368$.

Call the selected seven-site blocks cores. Remove those blocks and the $r$ occupied sites within outward distance $1$ through $7$ of a core end. Each such site gives a distinct pair at lag $7$ with a core site. Hence $r\le c$. The residual set $S$ has no triple of span at most six. To see this, align the first site of a putative triple with each core start. Its start is at least eight sites in both directions from each core start by the deletion. A distance at most $363$ now gives three aligned pairs, so its two gaps to adjacent core starts must be at least $364$. The two other gaps are at least $368$. Their sum is at least $2\cdot364+2\cdot368=1464>1458$.

For any support $Y$, define the score
$$
J(Y)=\sum_{j=1}^9 q'_j A_j(Y)-4|Y|,\qquad q'=(8,8,8,6,4,2,-3,-2,-1),
$$
with weights zero beyond lag nine. All positive pairs in $S$ join consecutive sites. Charge half the weight of each to each endpoint. When a site has short adjacent gaps $i,j\le6$, charge the pair across both gaps to that site as well. This pair has lag $i+j\ge7$, and each such pair is charged at most once because the short forward arc has just that one intermediate site. Substitution gives $q'_i+q'_j+2q'_{i+j}\le8$ for these gaps. A site with one short gap receives at most four. The uncharged pair weights are nonpositive, so $J(S)\le0$.

A core has score $120$ and different cores cannot interact at lags at most nine. Core sites and residual sites have separation at least eight, so their interactions are nonpositive. A removed site at outward distance $d\in[1,7]$ from a core end contributes at most
$$
p_d=-4+\sum_{j=d}^{d+6}q'_j+\sum_{j=8-d}^{6}q'_j,
$$
apart from pairs with other removed sites. The second sum bounds all positive interactions with the residual on that side. The possible values are $(29,21,16,14,16,20,26)$. Two removed sites on different sides have separation at least eight and give no positive contribution. On the same side, direct calculation gives $p_d+p_e+q'_{e-d}\le58$ for $1\le d<e\le7$. There are at most two such sites because $r\le c\le2$. Consequently $J(x)\le360+29c$. Direct substitution gives $J(x)=368+26c>360+29c$. This eliminates $c=0,1,2$.

**Two repeated pairs.** In the weight-$59$ case, mark each four-site pattern $P$ containing offset zero and three other offsets from $1$ through $5$ as for triples. Let $G_P$ count its marks. In mask order $(15,23,27,29,39,43,51,45,53,57)$, use $u=(44,40,38,40,36,36,32,38,36,36)$ and $v=(-23,23,23,21,19,19,-15,-13,-18,-7,-14)$. The two other sites are unrestricted. Drop the run term. Use thirteen bits, with twelve-bit states. Discard a window $z$ if it contains four or more occupied pairs at lag seven, since $A_7=3$ globally. On the remaining $7884$ edges the same iteration stabilizes at pass $33$. The potential minimum is $-186$. The reduced costs range from $0$ to $146$ with $4072$ zeros. Thus
$$
425=\sum_{j=0}^{10}v_j A_j\le\sum_P u_P G_P,\qquad \sum_P u_P=376.
$$
A mark $(P,i)$ requires all of $i-P$ occupied and no same-type hit at the preceding six sites. Window $z$ goes from $\lfloor z/2\rfloor$ to $z\bmod4096$ at cost $\sum_P u_P g_P(z)-z_0\sum_{j=0}^{10}v_j z_j$, where $g_P$ indicates a mark. If $\sum_P\binom{G_P}{2}\le1$, at most one type has two marks and the rest at most one each. This gives at most $376+44=420$. Thus there are at least two pairs counted as $(P,\{i,j\})$, possibly of the same type. Marking gives circular distance $d\ge7$. Aligning the copies gives $A_d\ge4$, so $d>363$.

**The first missing distances.** Suppose the data agree through lag $452$. To keep track of how much each missing pair can contribute, use the squared norm above with a different integer vector. For $t=\min(i,N-i)$ put $y_0=10^{12}$ and define
$$
y_s=\left\lfloor\frac{y_{s-1}(355t)^2}{(113\cdot729)^2(2s)(2s-1)}\right\rfloor\quad(1\le s\le8),
\qquad T_i=\left\lfloor10^{-6}\sum_{s=0}^8(-1)^s y_s\right\rfloor .
$$
Use $h_i=\lfloor 1/2+10^{-6}\sum_k b_k T_{ki\bmod N}\rfloor$ with
$$
\begin{aligned}
(k,b_k)\in\{&(2,10886),(3,8737),(6,3212),(9,1827),(12,1117),\\
&(15,660),(18,332),(23,116),(28,52)\}.
\end{aligned}
$$
Write $M=\max_{453\le j\le729}R_j=36495190472$ and $D_j=2(M-R_j)$ on that interval, zero at smaller distances. The number $n_j$ of unordered pairs at distance $j$ equals $A_j$ below $729$ and $A_{729}/2$ at $729$. The missing mass is $542$. Subtracting the actual squared norm from its upper bound gives
$$
\sum_{j=453}^{729}n_j D_j\le
59R_0+2\sum_{j=1}^{452} A_jR_j+542M=72155876984.
$$
For $e=459,478,487$ the respective minima of $D_j$ over $453\le j\le e$ are $72890705932,37095731962,24300079200$. Thus the cumulative pair counts up to those endpoints, starting at $453$, are at most $0,1,2$. In particular $A_{453}=0$ contradicts the prescribed continuation $A_{453}=3$.

Each same-type pair has separation $d>452$ by the observed cap. For $453\le d\le511$, the two disjoint copies give sixteen distinct cross pairs, all at forward lags below $729$. The minimum of $\sum_{a,b\in P}D_{d+a-b}$ over these $59$ distances and ten shapes is $75165198900$, already above the available bound. Thus $d\ge512$. Three marks of one type would require $3\cdot512>1458$ sites around the circle. Hence at least two types repeat.

**A drop in the mismatch rate.** Set $L=364$ for the original observations, or $L=512$ under agreement through $452$ by the spacing bound. In both cases
$$
\sum_{j=L}^{728}(A_j-3)_+\ge2.
$$
For $d<729$ orient each mark pair along its shorter arc. Its four starting sites belong to $I_d=\{i:x_ix_{i+d}=1\}$. They determine the mark and its type uniquely because the quartet has a unique endpoint with the other three sites at most five steps behind. If the displayed sum were at most one, at most one ordinary pair could occur, using all four sites at the unique lag with $A_d=4$.

At least one pair must therefore be antipodal. Such a pair projects to four sites modulo $729$, each with both lifts occupied. For each projected pair $r,r+f$ with $1\le f\le5$, both lifts of $r+f$ are starts in $I_{729-f}$. A start and $f$ recover the projected pair. The six internal pairs of the quartet use at most five distances, so some $I_{729-f}$ contains two antipodal pairs. Under the assumed bound these would exhaust its four sites, which cannot fit a short quartet. Both mark pairs must therefore be antipodal. Their projections are distinct since each projected quartet recovers its short-arc endpoint and type, hence both marks. Distinct quartets share at most three sites. Together they have at least $12-3=9$ distinct internal pairs. Yet $\sum_{f=1}^5\lfloor A_{729-f}/2\rfloor\le6$, a contradiction.

**Fifteen lags above the plateau.** Use only the data through $363$. Put $I=\{364,\ldots,487\}$ and $H=\sum_{j\in I}(3-A_j)_+$. Set $N=1458$. For the $59$ occupied sites take the corresponding $1458$th roots of unity $z_s$. A common rotation makes $S_1$ real and nonnegative, where
$$
S_k=\sum_s z_s^k,\qquad f_k=|S_k|,\qquad P_k=f_k^2=\sum_{j=0}^{N-1}A_j\cos(2\pi jk/N).
$$
The powers $P_k$ eliminate the phases. To bound $H$ we will also use the fact that the first and fourth moments come from the same sites.

Each row below gives $\sum_k W_kP_k\ge-B$ under the indicated condition. Omitted weights are zero. The last column measures the margin over $42$ units of deficit.

| Condition | $(k,W_k)$ | $B$ | $t/10^6$ | $G-42t$ |
|---|---|---:|---:|---:|
| $f_1\le32$ | $(1,-6),(3,1)$ | $6144$ | $9$ | $29411612$ |
| $f_1\ge33$ | $(1,33),(2,53),(3,16),(5,5),(8,3),(11,1)$ | $-35937$ | $102$ | $632723210$ |
| $f_4\le22$ | $(2,18),(4,-7),(8,1)$ | $3388$ | $71$ | $77806940$ |
| $f_4\ge24$ | $(2,25),(3,35),(4,26),(5,9)$ | $-14976$ | $6$ | $41522660$ |
| Remaining case | $(1,-601),(2,9300),(3,1950),(4,-614),(5,2016),(6,260),(7,9),(8,965),(9,27),(10,1),(11,346),(14,72),(23,2),(36,1)$ | $769933$ | $31030$ | $4392093680$ |

The first four bounds follow immediately from the indicated amplitude and $P_k\ge0$. In the remaining case $32<f_1<33$ and $22<f_4<24$. Set $\eta=\overline{S_4}/f_4$, $u=\Re\eta$, and $a=(9,-1,-46,100,-109,48)$. Summing half the squared modulus of $\sum_{i=0}^5a_i(z^i+\eta z^{11-i})$ over the occupied sites gives
$$
0\le59\sum_i a_i^2+\sum_{k=1}^{11}\Re((p_k+\eta q_k)S_k),\qquad
p_k=2\sum_i a_i a_{i+k},\quad q_k=\sum_{i+j=11-k}a_i a_j
$$
with zero extension. The terms at $1,4$ are $(p_1+u q_1)f_1$ and $(u p_4+q_4)f_4$. In particular $p_7=0$ and $q_7=2a_0a_4+2a_1a_3+a_2^2=-46$. At each other index $k\in K=\{2,3,5,6,7,8,9,10,11\}$, completing the square gives
$$
\Re((p_k+\eta q_k)S_k)\le W_kP_k+\frac{p_k^2+q_k^2+2u p_k q_k}{4W_k}.
$$
The resulting upper bound is affine in $u$. Since $q_1>0$ and $p_4<0$, its slope is at least
$$
32q_1+24p_4+\sum_{k\in K}\frac{p_kq_k}{2W_k}=\frac{67363867}{13650}>0.
$$
We may therefore use $u=1$. For $l\le f\le r$, $(f-l)(f-r)\le0$ gives $f\ge(f^2+lr)/(l+r)$. The coefficients of $f_1,f_4$ are negative. Apply this bound on the two indicated intervals, with
$$
h_1=(p_1+q_1)/65=-39086/65,\qquad h_4=(p_4+q_4)/46=-14137/23.
$$
Both $h_i\le W_i$. The constant term is
$$
59\sum_i a_i^2+32\cdot33h_1+22\cdot24h_4+\sum_{k\in K}\frac{(p_k+q_k)^2}{4W_k}
=\frac{9007008150776127143}{11698443829800}<769933.
$$
Increasing the two coefficients to $W_1,W_4$ and adding the nonnegative terms at $14,23,36$ proves the last row.

To reproduce the margins, use the table $T$ above, with $|T_i-10^6\cos(2\pi i/N)|<2$ as verified in the linked replay. In fact the angle error is below $3\cdot10^{-7}$ and the Taylor error is below $(355/113)^{18}/18!<1.4\cdot10^{-7}$. Before the final floor, the internal floors contribute at most $10^{-12}\sum_{k=0}^7(8-k)5^k<1.3\cdot10^{-7}$ since each multiplier is below five. Set
$$
r_j=2\sum_k W_kT_{kj\bmod N},\quad M=\max_{364\le j\le729}r_j,\quad D_j=M-r_j,\quad
C=59r_0/2+\sum_{j=1}^{363}A_j r_j .
$$
The unobserved unordered counts $n_j=A_j$ for $364\le j<729$ and $n_{729}=A_{729}/2$ sum to $538$. Since $\sum_j A_j=59^2$, the scaled error is bounded by $E=6962\sum_k|W_k|$. Hence
$$
\sum_{j=364}^{729}n_jD_j\le C+538M+10^6B+E.
$$
On $I$, $A_jD_j\ge3\min(D_j,t)-t(3-A_j)_+$. All other charges are nonnegative. Thus
$$
tH\ge G=3\sum_{j\in I}\min(D_j,t)-C-538M-10^6B-E>42t.
$$
Integrality gives $H\ge43$. Each unit adds $1/729$ to the excess mismatch and each lag contributes at most three units. At least fifteen lags rise above the plateau. If exactly $15$ rise, their overlaps sum to $45-H\le2$, so at least $13$ of those lags have zero overlap.

**What the common support adds.** Here is a control array with $H=39$. Keep the data through $363$. Use three on $I$ except for zeros at $364$ through $368$ and $399$ through $406$. For $488\le j\le729$ set
$$
\begin{aligned}
a_j={}&2[584\le j\le621]+[j=622]-[j=594]+[j=602]\\
&+3[664\le j\le696]+2[j=680]-2[j=688]+2[j=697]+[703\le j\le729]+[j=729].
\end{aligned}
$$
Reflect the entries. The total is $59^2$ and the minimum scaled cosine transform is $366644$ at $k=8$, above the error bound $6962$. The fold modulo $18$ is the cyclic autocorrelation of $(4,5,2,2,2,5,4,6,4,6,5,2,4,2,1,2,1,2)$. Even the ten sites $\{0,1,2,3,5\}$ and their translates by $680$ taken together fit all lag and residue capacities. They include two repeated marked quartets with offsets $\{0,1,2,3\}$ and $\{0,2,3,5\}$ when all other sites are empty. Shifting either quartet back by one to six steps always leaves that set. The array passes these tests, yet the bound $H\ge43$ rules out any common binary support. This comparison tests partial placements only. The full observations through $363$ still leave the existence question open.

The distinction between overlap data and a common binary support matters here. The linked proof and integer replay specify the full array and certify a scaled spectral error below $6962$. They give a symmetric nonnegative integral completion through lag $452$ of total mass $59^2$. Its circulant matrix is positive definite, and folding its entries modulo $18$ gives the cyclic autocorrelation of $(0,0,3,2,4,1,3,5,5,3,4,4,4,4,6,4,3,4)$. Yet it has no overlap above three at any circular distance at least seven. It therefore fails the forced repetition. This example leaves the existence of other completions by binary words open.

Write $a_i$ for the entries of this array. Move one unit from lag $547$ to $551$ and reflect the edit. Folding is unchanged since $551\equiv-547\pmod{18}$. For $S_k=\sum_{i=0}^{1457}a_i T_{ki\bmod N}$, the minimum becomes $97140$ at $k=2$. The entries from $547$ to $555$ are now $(1,3,2,2,4,2,2,2,3)$. They accommodate the cross counts $(1,1,2,2,4,2,2,1,1)$ of $\{2,3,4,6\}$ and its translate by $551$. The eight sites also fit the short pair counts and residue capacities. Yet the entire sum of positive overlap excesses from $512$ to $728$ is one. A single repeated shape can fit the array while two forced repetitions rule it out.

**Can two shapes share one support?** Start again with the first array. Move one unit each from $537$ and $561$ to $555$, and one from $562$ to $554$, reflecting all changes. The fold is unchanged, and the least scaled score is $98008$ at $k=2$. Only the proposed entry $a_{555}=5$ exceeds three on $7$ through $728$, giving excess exactly two. Each of $\{6,7,8,11\}$ and $\{6,9,10,11\}$ separately fits with its translate by $555$, both in lag counts and in residue capacities. But $a_{729}=2$ rules out an antipodal mark pair, which needs eight starts. Both forced pairs must use four starts in $I_{555}$. Their distinct quartets exhaust its five sites. They share a site, so unwrap within five steps on either side of it. Each pair of starts $u<v$ supplies a distinct occupied pair $(u,v+555)$. Thus $\sum_{j=556}^{565}A_j\ge10$, whereas $(a_{556},\ldots,a_{565})=(2,1,1,1,1,0,0,1,1,0)$ sums to eight. [Proof and integer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/1dd53e100e7c27ed1244f053b8f7e0ff3d548cf1/experiments/omega-waist-lag-453/README.md)
:::

On a cycle the two directions of a bit change occur equally often. For any realizing length $L'$ the first lag therefore requires $16L'/729$ to be an integer, so $729\mid L'$. A length-$729$ word could be repeated twice without changing its mismatch rates, which excludes it by [@thm-waist-lag-453]. Every realizing period through lag $453$ is therefore at least $2187$. The shortest period for the original $363$-lag window remains open.

## Twenty-three more lags test the triple period {#sec-waist-triple-period}

Count how often the less frequent endpoint appears in one turn of the clock. If a $2187$-tick clock matches through lag $724$, this count must be $88$. The next $23$ observations must then include a mismatch above the plateau. The signs of the departures also constrain the endpoint count.

::: {.theorem #thm-waist-triple-period title="The triple clock is excluded at lag 747" status="written-proof" proof="pf-waist-triple-period" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/4460"}
Let a cyclic binary word of length $N=2187$ agree through lag $363$ with the target $q_j^\star=2(14\min(j,1)+2\min(j,7))/729$. Agreement through $s$ means $q_j=q_j^\star$ for all $0\le j\le s$. Write $x_i$ for the bits, taking the rarer symbol as one. Then $q_j=2(w-A_j)/N$. Put $c=w-84$ and $H_{s,m}=\sum_{j=s+1}^m(c-A_j)_+$. The following table gives necessary weights under agreement through $s$. At the tested weight, at least the displayed number of lags in $s<j\le m$ have $q_j>56/729$, and their summed excess is at least $2H_{\min}/2187$, where $H_{\min}$ is the indicated lower bound on $H_{s,m}$.

| $s$ | Necessary $w$ | $m$ | Tested $w$ | $H_{\min}$ | At least this many rises |
|---:|---:|---:|---:|---:|---:|
| 363 | 87–92 | 453 | 91 | 13 | 2 |
| 363 | 87–92 | 453 | 92 | 232 | 29 |
| 453 | 87–90 | 724 | 89 | 203 | 41 |
| 453 | 87–90 | 724 | 90 | 598 | 100 |
| 724 | 88 | 747 | 88 | 2 | 1 |

For $w=87$ agreement through $723$ forces $A_{724}\ge4$, so the mismatch there falls below the plateau. Agreement through $724$ forces $w=88$ and a summed positive excess of at least $4/2187$ at $725$ through $747$. If there is agreement through $746$, then $q_{747}\ge172/2187$. For any length $L$, agreement through $747$ implies $L\ge2916$.
:::

::: {.proof #pf-waist-triple-period}
**From the clock to a count.** For the prescribed fractions, $w-A_j=42+6\min(j,7)$ at each observed positive lag. Thus $0\le c=A_7\le1009$ and $A_j=c+6(7-j)_+$ at the observed positive lags. At a lag on the target plateau, each unit lost from the level $c$ raises the mismatch by $2/N$. With a uniformly sampled phase the edge deficit scales this excess by a fixed factor. The period inference from deficits requires that factor to be positive.

**Two end counts.** For agreement to $m\ge363$ count the ones at sites $i,\ldots,i+m$ with both end bits counted twice. Write $Q=m+3$ for the total coefficient and $Y_i$ for the weighted count. Subtracting the constant $c$ from each overlap leaves $84$ at zero and $6(7-j)_+$ on either side. The plain window contributes $336(m+1)-672$ to the residual square sum. Each endpoint row sums to $210$, and the mutual residual there vanishes. Adding $4\cdot210+2\cdot84$ gives
$$
\sum_iY_i=wQ,\qquad\sum_i Y_i^2=cQ^2+336(Q-1).
$$
For $m=363$, $\sum_i(Y_i-14)(Y_i-15)$ increases with $c$ and equals $-62982$ at $c=2$. Integer counts force $c\ge3$.

**A forced dip for weight 87.** Suppose $c=3$ and the data agree through $723$. Write $d=A_{724}-3$ and assume $d\le0$. Track both ends of a moving window using
$$
e_i=29-\sum_{j=0}^{724}x_{i+j},\quad a_j=x_{i+j},\quad b_j=x_{i+725+j}\quad(0\le j\le5).
$$
The plain count gives $\sum_i e_i=348$, $\sum_i e_i^2=720+2d$, since the longest lag appears once in each direction. Thus $\sum_i e_i(e_i-1)\le372$. Each term is nonnegative, so $-18\le e_i\le19$.

Encode the blocks $a,b$ as $X,Y$ with the earliest bit least significant. Use the zero-indexed array $G$ in the [integer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/4fd26d28dcf699d5ce51df39197d52f0d448e80d/experiments/omega-waist-triple-period/replay.rs). The following local score $F$ cancels the two unobserved overlaps when summed around the clock.
$$
\begin{aligned}
F={}&G[X]-G[Y]-1504b_0-82a_0a_1+74b_0b_2+430b_0b_3+342b_0b_4+540a_0a_5\\
&+b_0(-2010a_1-2180a_2-1428a_3-636a_4-656a_5)\\
&+1276a_0b_0-768a_0b_1+e_i(-59-182a_0+2044b_0-768b_1-38a_4+178a_5).
\end{aligned}
$$
Write $\Sigma$ for summation over $i$. The $G$ contributions cancel by translation. The products $b_0a_j$ sum to $A_{725-j}$ for $j=1,\ldots,5$. Within the window $(\Sigma e_i a_0,\Sigma e_i a_4,\Sigma e_i a_5)=(138-d,30,18)$. Outside it the two combinations for $r=0,1$ give
$$
\Sigma\left(e_i b_r+a_0\sum_{j=0}^r b_j\right)
=29\cdot87-\sum_{j=r+1}^{724}A_j .
$$
Multiplying these two values $225-d,264-d$ by $2044,-768$ accounts for both cross terms. Hence $\Sigma F=88122-3104d$ and
$$
\Sigma(119 e_i^2-F)=-2442+3342d<0.
$$

To verify the opposite sign, draw one edge for each $(e,X,Y)$ with $-18\le e,e'=e+a_0-b_0\le19$ and $0\le X,Y<64$. Its cost is $119e^2-F$, and its endpoints are
$$
(e,X\bmod32,Y\bmod32)\longrightarrow(e',\lfloor X/2\rfloor,\lfloor Y/2\rfloor).
$$
A one-step slide gives this update, so the word gives a closed walk. Start all $38912$ potentials at zero. For $27$ synchronous passes replace each value by the minimum of its old value and the old predecessor values plus the respective incoming costs. On all $153600$ edges, cost plus initial potential minus terminal potential is nonnegative, with $15715$ equalities. These are finite integer checks with the displayed score. The potentials telescope, contradicting the negative sum.

**The cost of leaving the plateau.** For $363\le m\le747$, reflection and $\sum_jA_j=w^2$ give the predicted tail mass under agreement through $m$,
$$
U_m=2\sum_{j=m+1}^{1093}A_j=6720-(2m-167)c+c^2.
$$
By subadditivity of $w-A_j$, four steps of at most $363$ give $A_j\ge(c-252)_+$ through $1093$. The requirement $U_{363}\ge1460(c-252)_+$ fails on $13\le c\le1009$. Among $c\le12$, nonnegativity of $U_m$ gives $c\le9$ at $453$ and $c\le5$ at $724$.

Recompute the cosine table of the doubled-period proof with $d=\min(j,N-j)$ for $0\le j<N$, replacing the numerator factor $355t$ by $710d$ and $113\cdot729$ by $113N$. Write $T_j$ for the resulting integer. The same error bound applies since the angle stays in $[0,355/113]$. With positive weights $b_k$, let $h_j=\sum_k b_kT_{kj\bmod N}$ and put
$$
M=\max_{m<j\le1093}h_j,\qquad
B_m(c)=wh_0+2\sum_{j=1}^m h_j(c+6(7-j)_+)+M U_m+2w^2\sum_k b_k .
$$
With exact cosines the weighted transform of $A$ is a nonnegative sum of squared moduli. The scaled error is bounded by $2w^2\sum b_k$. Charging the remaining mass at the maximum gives $0\le B_m(c)$ under agreement through $m$. The first three rows violate this for every listed $c$. The last column gives the budget at the left endpoint of each row.

| Observation endpoint $m$ | $c$ excluded | Frequencies $k$ in order | $B_m$ at the left endpoint |
|---:|---:|---|---:|
| 363 | 9–12 | $3,4,5,6$ | $-75081860826$ |
| 453 | 7–9 | $3,4,5$ | $-197861312542$ |
| 724 | 5 | $2$ | $-808225036$ |
| 747 | 4 | $2,5,8,11,14,17,22,27,32,37,40$ | $-2090092223320$ |

The corresponding weights follow the frequency order of each row.
$$
\begin{aligned}
b^{(363)}&=(2529,3624,1888,1959),\\
b^{(453)}&=(5101,2585,2314),\\
b^{(724)}&=(1),\\
b^{(747)}&=(521953,239455,130752,67263,29264,\\
&\hspace{2em}8878,1507,502,225,136,66).
\end{aligned}
$$
Agreement through $724$ thus forces $c=4$. The final row excludes this last value at $747$.

To quantify the discrepancy, assume only agreement through $s$. In the actual tail mass replace $U_m$ by $U_m+2\sum_{j=s+1}^m(c-A_j)$. Restoring the observed part of the transform gives
$$
0\le B_m(c)+\sum_{j=s+1}^m2(M-h_j)(c-A_j).
$$
Each of these prices $2(M-h_j)$ is positive in the five tests of the first table. Repeat each price $c$ times and sort the combined list in decreasing order. Discarding the negative contributions can only increase the bound. The sum of the first $H_{s,m}$ prices must cover $-B_m(c)$ because one lag supplies at most $c$ deficit units. The shortest prefix reaching that gap has the length in the fifth column. Dividing by $c$ and rounding up gives the sixth column. For $725,\ldots,747$ even the largest price $1821879991570$ falls short of $2090092223320$. Two units require a mismatch of at least $2(88-2)/2187$ if only lag $747$ is left. [Proof and integer certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/4fd26d28dcf699d5ce51df39197d52f0d448e80d/experiments/omega-waist-triple-period/README.md)
:::

**What to measure after lag 363.** Suppose the length is $2187$ and only the first $363$ lags are fixed. At weight $87$ some mismatch must fall below the plateau by lag $724$. Otherwise $d_j=A_j-3\le0$ throughout $364\le j\le724$. In the moving window the sum of $e_i(e_i-1)$ now equals $372+2\sum_{j=364}^{724}(725-j)d_j$, so the same graph applies. Expanding the score above gives
$$
\sum_i(119e_i^2-F)=-2442+\sum_{j=364}^{724}\lambda_jd_j .
$$
Here the square contributes $238(725-j)$ and the linear window terms contribute $-182-38+178+2044-768=1234$ through $719$. For $720,\ldots,724$ the five coefficients $\lambda_j$ including the block products are $2902,2682,3236,3750,3342$. All coefficients are positive, so the cost is negative, contradicting the graph.

At every other remaining weight there must be a rise by $747$. For $91,92$ use the first two tests. For $89,90$ the prices at $m=724$ stay positive back to $364$, with minimum $2995012$. For $88$ the prices at $m=747$ on $364,\ldots,747$ range from $1103143671078$ to $2357771394808$. A single unit can cover $2090092223320$ only at lags $634$ through $710$, as one checks by comparing the same integer prices with this gap. Even the largest price minus the smallest falls short. Hence a single unit of positive excess would force exact agreement at all other lags from $364$ through $747$. Agreement through $710$ already forces at least two units through $747$, though they need not both occur after $724$.

On a fixed edge with uniform phase and positive unequal-endpoint deficit $\Delta$, agreement through $724$ at length $2187$ makes the sum of positive excesses of the mean deficit over $56\Delta/729$ on the next $23$ observations at least $4\Delta/2187$.

For any length $L$ matching through $747$, the number of changes from zero to one at lag one is $16L/729$. Hence $729\mid L$. Length $729$ fails at lag $729$, where its mismatch is zero. The doubled-period test [@thm-waist-lag-453] excludes $1458$ and [@thm-waist-triple-period] excludes $2187$, giving $L\ge2916$. These bounds leave open the first excluding lag at triple length and the least period through lag $363$.

**What a candidate at lag 746 would predict.** If the length is $2187$ and agreement lasts through $746$, retaining the actual tail overlaps under the same spectral ceiling gives $\sum_{j=747}^{768}A_j\le3$. Each of the next $22$ mismatch fractions is at least $170/2187$ and at least $19$ attain $176/2187$. With nine positive frequencies one can also bracket the points shifted by $\pm746$ between consecutive minority sites, charging repeated pairs to their incident gaps. This requires at least one gap of length $117$ or more, hence a run of at least $116$ majority ticks. Both restrictions are necessary for the same word. [Exact tail and gap calculations](https://github.com/the-omega-institute/trureturing-experiments/blob/4ba7265fa1bdd92817de7cad7b387508bc853660/experiments/omega-waist-triple-period/README.md#what-the-last-surviving-prefix-would-look-like)

## A two-reading test when the period is unknown {#sec-waist-terminal-probes}

How much can two more readings tell us when we do not know the length? Fix a single cyclic binary word of length $L\ge1$, a uniformly sampled phase and one gate edge for all observations. The target $q_j^\star=2(14\min(j,1)+2\min(j,7))/729$ is constant at $56/729$ from lag seven on.

::: {.theorem #thm-waist-two-reading-period title="An overlap budget for the last two lags" status="written-proof" proof="pf-waist-two-reading-period" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/4464"}
Suppose $L<3645$. If $q_j=q_j^\star$ through $1044$, then $L=2916$. Labeling the minority bit one gives $w=117$ and
$$
A_{1045}+A_{1046}\le6,\qquad
\frac{q_{1045}+q_{1046}}2\ge\frac{228}{2916}.
$$
The target is $224/2916$. If either reading agrees, the other is at least $232/2916$. Consequently, for any $L\ge1$, agreement through $1046$ forces $L\ge3645$.
:::

::: {.proof #pf-waist-two-reading-period}
**A 729-site count.** Since $16L/729$ counts changes in one direction at lag one, $L=729r$. The case $r=1$ fails at lag $729$. Take $2\le r\le4$ and $w=28r+c\le L/2$. Substitution in $q_j=2(w-A_j)/L$ gives $c=A_7\ge0$ and $A_j=c+2r(7-j)_+$ for $1\le j\le1044$.

Let $Z_i$ count the ones in the $729$ consecutive sites starting at $i$. Over all phases we have
$$
\sum_i Z_i=729w,\qquad
\sum_i Z_i^2=729^2c+112r\cdot729-224r .
$$
After removing the constant overlap $c$, the diagonal contributes $28r\cdot729$ and the six short distances contribute $4r\sum_{j=1}^6(729-j)(7-j)$. Centering at $29$ gives
$$
0\le\sum_i(Z_i-29)^2=729(729-58)(c-r)-224r .
$$
Thus $c\ge r+1$. For $s=\min(1044,\lfloor(L-1)/2\rfloor)$ the remaining ordered mass is
$$
R=w(w-1)-84r-2sc\ge0 .
$$
For even $L$ this includes the diameter once. The convex quadratic in $c$ gives $(-1114,-449344)$ and $(-948,-913488)$ at the endpoints of $[r+1,\lfloor L/2\rfloor-28r]$ for $r=2,3$, respectively. For $r=4$ the values at $7$ and $1346$ are $-910,-686478$. Only length $2916$ with $c=5,6$ remains.

**One budget for both prices.** Use the doubled-period table with the numerator $710d$ and denominator $113L$ at distance $d=\min(j,L-j)$ after reduction. Its cosine error is still below two scaled units since the angle stays at most $355/113$. Set $h_j=\sum_k b_k T_{kj\bmod L}$ using the following frequency and weight pairs.
$$
\begin{aligned}
&(2,11030),(5,4850),(8,2381),(11,920),(16,360),\\
&(19,275),(22,120),(27,40),(30,20),(35,5).
\end{aligned}
$$
As in [@thm-waist-triple-period], the exact transform against $A$ is a positive weighted sum of squared moduli. The rounding allowance is $2w^2\sum_k b_k=40002w^2$. Put $M=\max_{1047\le j\le1458} h_j$ and $D_j=2(M-h_j)$. Bounding the tail by $MR$ and charging lags $1045,1046$ at their actual values gives
$$
D_{1045}A_{1045}+D_{1046}A_{1046}
\le wh_0+2\sum_{j=1}^{1044}h_j(c+8(7-j)_+)+MR+40002w^2 .
$$
The diameter occurs once in $R$, while each reserved lag occurs with its reflection. The peak is $7824721330$ at $1200$, and the two prices in order are $12533984410,12204748480$. For $c=6$ the right side is $-20571756388980$, impossible. For $c=5$ the budget $84988387302$ falls short of seven units at the cheaper price by $444852058$. If one overlap is five the other is at most one. Translate back using $q_j=2(117-A_j)/2916$. [Proof and integer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/08c1d9d6a12be02db12d08cf3eda620fe3e407ee/experiments/omega-waist-triple-period/README.md#two-more-measurements-with-unknown-period)
:::

**A finite-precision readout.** Write $e_j=|q_j-q_j^\star|$. For any $L\ge1$ the following tolerances still force $L\ge3645$.
$$
\max(e_6,e_7)<\frac{28}{729\cdot3281},\qquad
\max_{1\le j\le1044}e_j<\frac1{1458},\qquad
\max(e_{1045},e_{1046})<\frac1{729}.
$$
Indeed, suppose $L\le3644$. Each $C_j=Lq_j/2$ is integral. Set $a=729C_6-26L$ and $b=729C_7-28L$. Both have absolute value below $14L/3281<16$. Then $13b-14a$ is divisible by $729$ and has magnitude below $432$, hence vanishes. Write $a=13d$, $b=14d$. The bound $|b|<16$ gives $|d|\le1$. Subtraction gives $d\equiv-2L\pmod{729}$. For $|d|=1$ we would have $L>3281$, yet $6564\le2L\le7288$ contains no integer congruent to $\pm1$ modulo $729$. Thus $d=0$ and $729\mid L$.

Every error is now a multiple of $2/L\ge1/1458$, giving exact agreement through $1044$. By [@thm-waist-two-reading-period] $\max(e_{1045},e_{1046})\ge1/729$. For a fixed edge with positive deficit $\Delta$ between unlike endpoints, multiply all tolerances by $\Delta$ to test mean deficits. They bound the total error relative to uniform phase.

The strict first threshold matters even for the divisibility step using just lags $6,7$. Concatenate nine copies of $1^7 0^7$, then $63$ copies of $1 0^7$, then $2651$ zeros. At length $3281$ the separated runs give $C_6=117,C_7=126$ and $e_6=26/(729\cdot3281),e_7=28/(729\cdot3281)$, yet $729\nmid3281$. This example tests only the two early lags. Whether the full $1044$-lag prefix is realizable at length $2916$ remains open.

## Fewer observations with an antipodal reading {#sec-waist-antipodal-readout}

Keep one uniformly phased binary cycle on the same fixed legal edge and the target $q_j^\star$ above. Consecutive observations through lag $809$ and one later observation suffice for the same period bound.

::: {.theorem #thm-waist-antipodal-period title="The antipodal reading after lag 809" status="written-proof" proof="pf-waist-antipodal-period" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/4466"}
If $L<3645$ and the fractions match through lag $809$, then $L=2916$, the minority weight is $117$, and $|q_{1458}-56/729|\ge1/1458$. Consequently, matching at lags $1,\ldots,809$ and $1458$ requires $L\ge3645$. The same conclusion holds if
$$
\max(e_6,e_7)<\frac{28}{729\cdot3281},\qquad
\max_{1\le j\le809}e_j<\frac1{1458},\qquad
e_{1458}<\frac1{1458}.
$$
:::

::: {.proof #pf-waist-antipodal-period}
For a short candidate the 729-site centered count from [@thm-waist-two-reading-period] again gives $L=729r$ and $c\ge r+1$ with $w=28r+c$. Lag $729$ excludes $r=1$. With $s=\min(809,\lfloor(L-1)/2\rfloor)$, the unobserved ordered mass $w(w-1)-84r-2sc$ must be nonnegative. Checking the integer range through $\lfloor L/2\rfloor$ leaves $(r,c)=(3,4),(4,5),(4,6),(4,7),(4,8)$. The lag-$747$ test [@thm-waist-triple-period] excludes $(3,4)$.

At $L=2916$ the cosine table used in [@thm-waist-two-reading-period] gives $h_j$ with the following positive frequency weights.
$$
\begin{aligned}
&(2,368597),(3,278750),(6,142964),(7,113322),(10,48549),(11,33679),\\
&(14,5286),(17,2496),(20,3222),(21,2540),(24,435),(27,161).
\end{aligned}
$$
The peak $M=\max_{810\le j\le1458}h_j$ is $138212519422$. Bound the tail by $MR$ for $R=w(w-1)-336-1618c$, counting the diameter once. Fourier positivity and the table error bound require
$$
0\le wh_0+2\sum_{j=1}^{809} h_j\big(c+8(7-j)_+\big)+MR+2w^2\sum_k b_k.
$$
The right sides for $c=6,7,8$ are $-308209081504,-352665282217360,-704745926314368$. The remaining case $c=5$ has $w=117$. The shift by $1458$ is a fixed-point-free involution, so $A_{1458}$ is even. The target would require $A_{1458}=5$. Thus the error in $2(w-A_{1458})/2916$ is at least $1/1458$.

For noisy measurements the strict bounds at lags $6,7$ force $729\mid L$ by the divisibility argument above. The $2/L$ grid then gives exact agreement through $809$, so the antipodal tolerance is impossible for a short length. Multiply all tolerances by $\Delta>0$ when reading the mean deficit on the fixed edge. [Integer certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/ea029e06a57b95baa16c6626a1d0e66478a70894/experiments/omega-waist-triple-period/README.md#fewer-observations-with-an-antipodal-reading)
:::

This uses $810$ positive-lag observations, $236$ fewer than a full prefix through $1046$, and requires waiting for lag $1458$. The distinction matters because positive Fourier spectrum alone leaves the dense prefix through $1045$ feasible. A symmetric rational overlap array with diagonal $117$, sum $117^2$, even diameter $2$ and cyclic triangle inequalities has every required entry through $1045$ and a strictly positive spectrum. Its even and odd lag sums match the occupancies $(59,58)$ modulo two. Its nonintegral tail provides a concrete limit of the relaxation. The existence of a binary word through $1045$ remains open. [Exact rational array and verification](https://github.com/the-omega-institute/trureturing-experiments/blob/ea029e06a57b95baa16c6626a1d0e66478a70894/experiments/omega-waist-triple-period/README.md#what-the-fourier-test-leaves-possible-at-lag-1045)

## Recovering the same clock from retained ticks {#sec-waist-retained-period}

On a fixed reversible edge, retain the endpoint label at each integer tick and distinguish erased labels from known waits. The question is whether the record has a periodic completion with some period at most $B$. Its periods need not be least periods.

::: {.theorem #thm-waist-retained-period title="Sharp retained-tick requirement" status="written-proof" proof="pf-waist-retained-period" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/4468"}
Let $B\ge2$. With at most $e$ mislabeled bits and $s$ known erasures, the least number of consecutive ticks that always distinguishes all lag-mismatch profiles of compatible short completions is
$$
T^\star(B,e,s)=
\begin{cases}
2B-2,& e=s=0,\\
(2e+s+1)B,& e+s>0.
\end{cases}
$$
The lower bound holds for any fixed selection of tick addresses. At this threshold a consecutive record admits at most one endpoint sequence in the bounded class. At $B=3644$, the clean, single-erasure and single-mislabel thresholds are $7286$, $7288$ and $10932$.
:::

::: {.proof #pf-waist-retained-period}
Let two completions have periods $p\ge q$ and $g=\gcd(p,q)$. They agree everywhere if they share a clean block of length $p+q-g$. Indeed for $p>q$ its first $p-g$ entries have periods $q,p-q$. Induction makes that prefix $g$-periodic. Its length is at least $q$, and shifting back by $q$ fills the rest while preserving $g$-periodicity. The block contains a full period of each completion. If $p=q$, one full period suffices. This is the same Fine–Wilf argument used for [the mirror clock](ch03-s04-mirror-clock-resolution.md).

For each first residue $i<p$, a block of $kp$ comparisons pairs its label with the second labels at $i,i+p,\ldots,i+(k-1)p$ modulo $q$. For $k\ge2$ it suffices to handle $k=2,3$, because such blocks can be joined from any starting tick. If the second labels are constant on each translation orbit, any first residue that disagrees contributes $k$ discrepancies. Otherwise pick a nonconstant orbit. With two comparisons, its starts at the two different changes of label yield two discrepancies. With three comparisons and an orbit of size at least three, two changed edges belong to at least three distinct length-three blocks. If the orbit has size two, the two starts give two discrepancies and there is at least one extra start from $q,\ldots,p-1$ on that orbit, since $g$ divides the positive difference $p-q$. Thus distinct completions have at least $k$ discrepancies on $kp$ ticks.

Compatibility with the same record allows at most $2e+s$ disagreements. For the damaged lower bound use the zero word and a single marked residue in period $B$. With fewer than $(2e+s+1)B$ readings some residue is read at most $2e+s$ times. Erase up to $s$ of those positions and distribute the rest of the disagreements between the two candidates within their flip budgets. In the clean case, for periods $B,B-1$ join the two residue classes addressed by each measurement. With fewer than $2B-2$ edges the graph is disconnected. Color a component so at least one residue set has both labels. The two words then agree on the measured ticks. If their whole lag profiles agreed, they would both have periods $B$ and $B-1$, hence would both be constant. The witness for consecutive ticks one below the threshold is a single mark at residue $B-2$ in both periods. [Full derivation and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/3ed562630fe5053cade13160cd52ac5a2a869d81/experiments/omega-waist-triple-period/README.md#sharp-recovery-from-a-retained-endpoint-record)
:::

If the two early readings of the same word already force $729\mid L$, the only short candidate periods are $729,1458,2187,2916$. The clean requirement falls to $4374$, the maximum of $p+q-\gcd(p,q)$ over this set. The damaged threshold is $(2e+s+1)2916$. For the clean lower bound, on periods $2916,2187$ mark tick $2186$ once in each period. The records agree for $4373$ ticks, although their lag-one fractions differ. The noisy lower bound again uses one marked residue at the largest period.

A complete tick-indexed move/wait record on this edge also suffices in the clean case. Its bits $u_t=x_t\oplus x_{t+1}$ recover the labels up to a global complement, which preserves all mismatches. The clean threshold is then $2B-3$ successive move/wait slots. Under the declared period bound, the compatible sequence supplies all conditional mismatch means by counting a period. If a record has no short completion, it excludes that bounded class under the declared label-error budget. At any lag, two independent phases from that same completion yield a target-centered product with expectation equal to the squared conditional mean error. This statistic uses the identity of the retained word across the pair.

The identity matters quantitatively. A law that draws a new word for each history can match the dense schedule with common length $1053$ and the sparse schedule with common length $816$. More generally the shortest common length for matching the consecutive prefix through $m\ge7$ in this model is $m+7$. Two independent phases on the same drawn word retain the between-word variance, whereas drawing the word independently for each phase loses it. [Common-length construction](https://github.com/the-omega-institute/trureturing-experiments/blob/3ed562630fe5053cade13160cd52ac5a2a869d81/experiments/omega-waist-triple-period/README.md#random-histories-and-common-cycle-length) · [Second-moment bounds](https://github.com/the-omega-institute/trureturing-experiments/blob/3ed562630fe5053cade13160cd52ac5a2a869d81/experiments/omega-waist-triple-period/README.md#second-moments-of-a-retained-word)

### When the deleted address is lost

::: {.theorem #thm-waist-single-deletion title="Sharp recovery after one unlocated deletion" status="written-proof" proof="pf-waist-single-deletion" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Proof" request="https://github.com/the-omega-institute/trureturing-requests/issues/4469"}
Let $B\ge1$. From a binary history of period at most $B$ on a fixed reversible edge, retain the labels in order after deleting exactly one tick. The original duration $n\ge1$ is known. The least duration guaranteeing recovery of every uniform-phase lag-mismatch fraction is
$$
T(B)=
\begin{cases}
1,&B=1,\\
4,&B=2,\\
3B-1,&B\ge4\text{ even},\\
3B+1,&B\ge3\text{ odd}.
\end{cases}
$$
For $B\ge2$, at the threshold all compatible words are cyclic shifts. The lower bound holds even for the lag-one fraction alone.
:::

::: {.proof #pf-waist-single-deletion}
Let compatible histories $X,Y$ have least periods $p\ge q$. We show that if $n\ge3p-1$ and they are distinct up to shift, then $p$ is odd, $q=2$, and $n\le3p$. Reverse both if necessary so $X$ has the earlier deletion. Reversal preserves shift equivalence and the cyclic mismatch fractions. Number original ticks from zero. The two histories agree before the earlier deletion and after the later deletion, and satisfy $X_{i+1}=Y_i$ from the earlier deletion up to but excluding the later one. If the unshifted strings agree on the whole record, its length at least $p+q$ lets us compare $Y_i$ and $Y_{i+p}$ for $q$ consecutive starts, so $Y$ has period $p$ and the two histories agree everywhere. Otherwise let $S=\{i:X_i\ne Y_i\}$ on the record, with first and last elements $a,b$ and span $d=b-a$. The agreement $X_{i+1}=Y_i$ still holds on $[a,b)$.

If $q=1$, each $X$ residue occurs at least twice in the original record, so the constant survivors make $X$ constant. If $p=q$ and $d\ge p$, shifted agreement covers a whole period. If $p=q$ and $d<p$, the nonempty mismatch set, which is $p$-periodic within the record, would contain two occurrences of one residue separated by $p$ since $n\ge2p$. Thus assume $p>q\ge2$.

**Short mismatch span $d<p$.** Write $E_i=\mathbf{1}_{i\in S}$. On $0\le i<n-q$, the bit $F_i=E_i\oplus E_{i+q}=X_i\oplus X_{i+q}$ is $p$-periodic. Each residue has at least two indices in this range, since $n-q\ge2p$. Each of $E_i,E_{i+q}$ has at most one mark per residue. Their occupied residue sets must therefore coincide, as otherwise $F$ has a single mark in a residue with at least two indices. Their total mark counts are equal, so the first and last $q$ ticks of the record contain the same number of marks of $E$. They cannot both contain a mark because their closest sites are $n-2q+1>p$ apart. Thus neither contains a mark.

Now $S$ and $S-q$ have the same residues modulo $p$. With $g=\gcd(p,q)$, the entire class of $a$ modulo $g$ is represented in $[a,a+p)$ by members of $S$. In particular $a+p-g,a+p-q\in S$ and $d\ge p-g\ge q$. For any $i\in S$ with $i+q>b$, the representative of $i+q$ within $S$ is $i+q-p$. The two marks of $F$ in residue $i$ occur at $i$ and $i-p$, both valid because $S$ avoids the two tails. Periodicity excludes $i+p$ and $i-2p$ from the comparison range, giving $n-q-p\le i<2p$. At $i=a+p-q$ and $i=b$ this yields $a\ge n-2p\ge p-1$ and $b<2p$.

For $a\le i<b$ we have $0\le i+1-p<a$. By the shifted agreement and the agreement before $a$, $Y_i=X_{i+1}=X_{i+1-p}=Y_{i+1-p}$. There are at least $q$ consecutive starts, so $q\mid p-1$. Now $g=1$ and $S$ fills $[a,a+p)$, with $d=p-1$. For $a\le i<b$ the equality $X_{i+1}=Y_i$ and the mismatch at $i+1$ force $Y_i\ne Y_{i+1}$. These starts cover a period of $Y$, so $Y$ alternates and has least period $2$. Since $q\mid p-1$, $p$ is odd. Finally $b=a+p-1<2p$ and $a\ge n-2p$ imply $n\le3p$.

**Long mismatch span $d=p+t$.** Translate $a$ to zero and write the record as $[-l,d+r]$ with $l,r\ge0$. The shifted agreement is now on $[0,d)$. Comparing $X$ at distance $p$ gives the following equalities in the indicated half-open intervals.
$$
\begin{array}{c|c}
\text{interval of }i & \text{equality}\\
[-\min(l,p-1),0) & Y_i=Y_{i+p-1}\\
[0,t) & Y_i=Y_{i+p}\\
[t,t+\min(r,p)) & Y_i=Y_{i+p+1}.
\end{array}
$$
The first compares $X_i,X_{i+p}$. The other two compare $X_{i+1},X_{i+p+1}$. If two shifts of $Y$ agree on $q-1$ consecutive sites, they agree on the missing site by equality of cyclic weights. Thus any row of length at least $q-1$ gives a period of $Y$. If $l\ge q-1$, the first row implies $X_0=X_p=Y_{p-1}=Y_0$, contradicting the mismatch at zero. If $t\ge q-1$, then $p$ is a period of $Y$ and shifted agreement on $p$ sites makes the histories shifts. If $r\ge q-1$, then $q\mid p+1$. For $t>0$ this gives $X_d=X_t=Y_{t-1}=Y_d$, contradicting the mismatch at $d$. For $t=0$, $p>q$ gives $p\ge2q-1$ and $r=n-p-1-l\ge2p-q\ge p+q-1$. In this suffix the histories agree, so comparing $X$ at distance $p$ gives $q-1$ equalities for $Y_i,Y_{i+p}$. Therefore $q\mid p$ as well, impossible.

Consequently $l,t,r\le q-2$ and $l+t+r=n-p-1\ge2p-2\ge2q$, so $t>0$. The three intervals in the table are consecutive and cover each residue modulo $q$ at least twice, in different rows. Set $M_j$ to the majority of $Y_{j-1},Y_j,Y_{j+1}$. Two of the three equalities hold at each residue, so $M_{i+p}=Y_i$ everywhere. The majority operation flips exactly the sites whose neighbors are both opposite. Every cyclic edge crossing from the flipped set to its complement loses a transition, and every other edge keeps its transition status. Since $M$ is a rotation, neither loss nor a nonempty proper flipped set is possible. All sites cannot flip, since the nonempty middle row gives equality with the unflipped center $Y_{i+p}$ for some $i$. If none flips, $p$ is a period of $Y$, again making the histories shifts. This finishes the upper bound for the pair.

For even $B\ge4$, any odd $p\le B-1$ has $3p<3B-1$. For odd $B\ge3$ use $n\ge3B+1$ to exclude every exception. For the even lower example take $n=3B-2$. Use a single one at residue $B-1$ modulo $B$ or at residue $1$ modulo $B-1$, with other bits zero. Deleting tick $B$ or tick $1$, respectively, leaves ones only at survivor indices $B-1,2B-2$. The lag-one fractions are $2/B$ and $2/(B-1)$. For odd $B\ge3$ use $n=3B$, $X_i=(i\bmod B)\bmod 2$ and $Y_i=i\bmod 2$. Deleting $X_B$ or $Y_{2B-1}$ leaves identical survivors: outside $[B,2B-1]$ the histories agree and $X_{i+1}=Y_i$ for $B\le i<2B-1$. The lag-one fractions are $(B-1)/B$ and $1$. For $B=2$, $010$ and $000$ give the same survivors after deleting the middle bit, while four consecutive ticks of an alternating word retain both labels after any single deletion. At that length two compatible alternating words are shifts, and two compatible constant words are equal. For $B=1$, all profiles have value zero. To obtain a witness at a shorter positive duration $m$, truncate both originals to length $m$ and replace each deletion address by its minimum with $m-1$. The resulting survivors are the common prefix of length $m-1$. [Proof and finite checks](https://github.com/the-omega-institute/trureturing-experiments/blob/85eebab82de69334d0e4c7e744f0bec62a403b50/experiments/omega-waist-triple-period/README.md#recovery-after-one-unlocated-deletion)
:::

For $B=3644$ the threshold is 10931 original ticks and 10930 surviving labels. One marked erasure requires 7288 original ticks. The deletion result concerns one actual history with its duration known, and the recovered fractions use uniform phase on its compatible cyclic word.

For a trial period $p$, assign each retained bit to its residue under a trial deletion address. Begin with deletion at zero. Moving that address from $d$ to $d+1$ moves only survivor $d$ from residue $d+1$ to residue $d$, modulo $p$. Keep the counts of both labels in each residue and the number of residues with conflicting labels. A zero conflict count gives a completion. For $B\ge2$ at the threshold each residue occurs among the survivors, so the counts determine a candidate word and hence every mismatch fraction. Trying $p=1,\ldots,B$ takes $O(Bn)$ time and $O(B)$ working space before counting the requested lags. The compatible deletion address can remain ambiguous, as for a constant record.

### When the deleted address is lost and a retained label can be wrong

Fix the reversible edge and the known original duration. With exactly one deletion at an unknown address and at most one wrong retained label, the sharp threshold is $4B$ original ticks for every period cap $B\ge6$. At threshold the compatible binary words are cyclic shifts, which fixes every uniform-phase mismatch fraction. For $B=3644$ the record uses $14576$ original ticks and contains $14575$ retained labels. The thresholds for $B=1,2,3,4,5$ are $1,8,12,18,22$, respectively.

Two candidates can yield the same corrupted record precisely when their equal-length deletion-only strings have Hamming distance at most two. At duration $4B-1$ take the zero word and the word marked only at residue $B-1$ modulo $B$. Delete address $B-1$ in both. The second word still has two marks, so both candidates can produce the same one-mark record with one flip each. Their lag-one mismatch fractions are $0$ and $2/B$. The ambiguity holds at every shorter positive duration by taking a retained prefix and capping each deletion address at the last original tick of that prefix.

For the upper bound, first exclude the cases in which the shorter least period is two or three and does not divide the longer one. Then use four rows of the longer period. When the deletion span is shorter than one row, keep three unshifted comparisons per column. At most two columns have nonunanimous triples, and counting the shift orbits of the shorter word excludes distinct least periods. When the span covers at least one row, compare the intact rows and use shift constraints at the two deletion addresses to test the boundary rows. If the shorter period divides the longer one, at least one of the straight and one-step alignments must agree on a full cycle of the longer period. An integer replay covers the remaining short-period cases. For decoding, the residue counts above give the exact minimum flip cost for each trial deletion address by summing the minority counts. [Four-row proof](https://github.com/the-omega-institute/trureturing-experiments/blob/8054ad7cb8ad5e902c590a00763d22076fbb9b5f/experiments/omega-waist-triple-period/exact-mixed.md) · [Finite replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8054ad7cb8ad5e902c590a00763d22076fbb9b5f/experiments/omega-waist-triple-period/mixed-deletion-replay.rs)

### Shorter records using phase measurements on the same history

Let $L\le3644$ be the least period, $W$ the number of ones in a cycle, and $2C_j/L$ the lag-$j$ mismatch fraction. Separate exact measurements of density $13/324$ and of the lag-six and lag-seven fractions $52/729,56/729$ on the same history force both $324$ and $729$ to divide $L$. Hence $L=2916$ and $W=117$. For noisy measurements, scan rival periods $1\le L\le3644$ with $L\ne2916$ and round each of the three counts to its nearest integer. The absolute density error and the larger absolute lag error give six nondominated error pairs. To exclude all rival periods, for each of the six pairs at least one budget must be strictly below its corresponding error. An actual cyclic word attains each pair. [Exact tolerances and witnesses](https://github.com/the-omega-institute/trureturing-experiments/blob/8054ad7cb8ad5e902c590a00763d22076fbb9b5f/experiments/omega-waist-triple-period/calibrated-clock.md#exact-joint-tolerances-for-the-three-readings)

With that period and weight fixed, the sharp threshold for exactly one unlocated deletion and at most $e$ wrong labels is $(e+2)2916-1$, or $8747$ ticks for one error. Two nonrotational words of equal weight disagree at least twice per period in each of the straight and one-step alignments. Set $k=e+2$. If the deletion addresses are $s$ whole periods apart plus a remainder, at duration $kL-1$ the straight part supplies the disagreement count from at least $k-s-1$ periods minus one, and the shifted part supplies at least $s$ periods. Thus the distance is at least $2(k-1)-1>2e$. One tick earlier, moving a singleton mark gives two witnesses for the same corrupted record. They agree exactly through lag seven and first differ at lag eight, with $C_8$ equal to $112,113$, respectively. This duration measures the record given the calibration. Obtaining the three phase readings on the same history has a separate cost. [Decoding proof and sharp witness](https://github.com/the-omega-institute/trureturing-experiments/blob/8054ad7cb8ad5e902c590a00763d22076fbb9b5f/experiments/omega-waist-triple-period/calibrated-clock.md#the-exact-duration-after-calibration) · [Integer replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8054ad7cb8ad5e902c590a00763d22076fbb9b5f/experiments/omega-waist-triple-period/calibration-replay.rs)

### Period and parity from one spectral target {#sec-waist-full-kernel-calibration}

**ARGUED.** At step $h=6391/25000000$ take the guarded reversible edge with launch parameter $1853/3000$ and deficit $D=35977827/35985218$. For the full RH kernel $K$ write $M=K(0)$ and use $v_j=(1-K(jh)/M)/D$ as the target mismatch fraction. Every sampled time, including $1458h$, lies below $\log2$. A single periodic history with least period $L\le3644$ whose measured fractions lie within the listed inclusive budgets of $v_j$ has least period $2916$ and even weight. Either six-lag set $\{1,2,3,5,7,1458\}$ or $\{1,2,4,5,7,1458\}$ suffices with the same budgets. The sharp duration for exactly one unlocated deletion and at most $e$ wrong labels is $(e+2)2916-1$, equal to $8747$ ticks when $e=1$. [Guarded edge](appendix-a-native-rh-waist-finite-spacing.md#sec-waist-finite-spacing-periodic-recovery) · [Full proof](https://github.com/the-omega-institute/trureturing-experiments/blob/d44c70257a4d309d7f359b8f282311dcd1b73f32/experiments/omega-waist-triple-period/calibrated-clock.md#the-full-kernel-calibrates-both-period-and-parity)

Write $S=10^7$. The kernel bounds give $Sv_j\in[a_j,b_j]$. With budget $u_j/S$, the integer half-count lies between $\lceil L(a_j-u_j)/(2S)\rceil$ and $\lfloor L(b_j+u_j)/(2S)\rfloor$. Scanning $1\le L\le3644$ leaves only $2916$ for either six-lag set. Using all eight rows yields the displayed half-counts, and both sets force $C_{1458}=1338$. The pairs of ones at the antipodal lag contribute twice to the overlap, so $C_{1458}$ and the weight have the same parity. [Rational enclosures and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/d44c70257a4d309d7f359b8f282311dcd1b73f32/experiments/omega-waist-triple-period/calibration-replay.rs)

| Lag $j$ | $a_j$ | $b_j$ | $u_j$ | $C_j$ |
|---:|---:|---:|---:|---:|
| 1 | 189784 | 189789 | 2400 | 28 |
| 2 | 341224 | 341232 | 1900 | 50 |
| 3 | 478207 | 478218 | 2100 | 70 |
| 4 | 605810 | 605824 | 2400 | 88 |
| 5 | 726445 | 726460 | 700 | 106 |
| 6 | 841531 | 841549 | 2300 | 123 |
| 7 | 952007 | 952027 | 1500 | 139 |
| 1458 | 9176926 | 9177148 | 350 | 1338 |

For actual histories use run multiplicities $(6,2,2,0,1,1,16)$ at widths $1,\ldots,7$. Reserve two singletons and extend the last width-seven run by $1199$. Pack the remaining runs in increasing original width, starting at projected address $40$ in a half cycle and advancing by $\max(w,7)$ for a run of actual width $w$. Place successive runs alternately in the two halves. The slots end at projected address $1421$. In each half the runs are separated by at least seven zeros, while opposite halves have disjoint projected occupancies. Place the reserved singletons at $L-10,L-2$ or $L-10,L-1$. The clipped run counts give the first seven rows and the absence of antipodal overlaps gives the last, with weight $1338$. Both words realize the enclosed budgets.

Equal parity gives at least two disagreements in each of the two alignments used in the preceding upper bound. One tick below that bound, delete the moved singleton from each first cycle. Only zeros are compared across the intervening shift. In the next $e$ cycles the moved singleton gives two disagreements per cycle, which can be shared between the two error budgets. The histories differ at lag eight, with half-counts $125,126$. This proves sharpness. The duration counts the damaged record after calibration. It uses the eight spectral values as targets for actual uniform-phase readings of the same gate history, and either listed six-lag set already supplies the period and parity.

With the early budgets fixed, the exact maximum admissible late budget is strict. All seven early lags or $\{1,2,4,5,7\}$ exclude every rival below $3158/3441-v_{1458}$ (about $0.000048661$). With $\{1,2,3,5,7\}$ the limit is $2678/2918-v_{1458}$ (about $0.000044080$). A genuine rival attains each equality. To admit the target period at all, the late budget must reach $v_{1458}-2676/2916$. [Sharp late-reading tolerances and witness words](https://github.com/the-omega-institute/trureturing-experiments/blob/26ecca14f42a65c7cd95782aa623e3f23bc37aa4/experiments/omega-waist-triple-period/calibrated-clock.md#how-much-accuracy-the-late-reading-needs)

Even with period $2916$ already known and all seven early budgets satisfied, the damaged record alone at $11663$ ticks can fit both a history that passes the late test and one that fails it. The two words have weights $1338,1339$ and lag-eight half-counts $127,128$. An independent late reading can reduce the sharp recovery length to $8747$ ticks. With no late reading, the sharp length to determine the profile or decide the late test in the known-period class is $11664$. [Same-record obstruction and matching upper bound](https://github.com/the-omega-institute/trureturing-experiments/blob/26ecca14f42a65c7cd95782aa623e3f23bc37aa4/experiments/omega-waist-triple-period/calibrated-clock.md#what-the-damaged-record-can-certify-about-calibration)

## An extended observation window excludes the doubled period {#sec-waist-doubled-period-obstruction}

**ARGUED.** Set $P=729$ and prescribe the mismatch fractions $q_j=2U_j/P$, where $U_j=14\min(j,1)+2\min(j,7)$. A binary word of length $2P$ cannot realize all observations at $0\le j\le724$.

At length $2P$, the required half-counts are $2U_j$. Complement the word if necessary so that $56\le w=56+c\le729$. Reflection leaves only the nine values at $P-4,\ldots,P+4$ unspecified. The reference profile fills these with the plateau value $56$. Its half-count sum is $56\cdot2P-224$. The deficit $224$ consists of $56$ at lag zero and $4(7-j)$ at each of the positive and negative lags $1,\ldots,6$. The actual sum is $w(2P-w)$, so the total deviation of the missing values from the plateau satisfies

$$
\Delta_c=c(1346-c)-2912,\qquad -504\le\Delta_c\le9c.
$$

The lower bound excludes $c=0,1$. For $3\le c\le673$, the concave function $\Delta_c-9c=c(1337-c)-2912$ is positive at both endpoints, excluding this entire range. Thus $c=2$. The nine missing overlaps are nonnegative with total $9c-\Delta_c=242$.

Write $|j|$ for circular distance. The reference autocorrelation is $2+4(7-|j|)_++28\mathbf 1_{j=0}$. Its Fourier value at a nonzero frequency $k$ is $R_k=56+8\sum_{i=1}^6(7-i)\cos(\pi ki/P)$. Choose the positive weights in the table and set $G_s=\sum_k\lambda_k(-1)^k\cos(\pi ks/P)$ for $0\le s\le4$.

| $k$ | 69 | 226 | 393 | 560 | 729 |
|---|---:|---:|---:|---:|---:|
| $\lambda_k$ | 649 | 167 | 89 | 65 | 30 |

Each Fourier value of an actual autocorrelation is the squared modulus of the word polynomial at the corresponding root of unity. Removing the reference value two at each missing lag and bounding the missing contribution by its mass times the greatest $G_s$ gives the following upper bound on the weighted sum of the five squared moduli.

$$
\sum_k\lambda_k R_k-2\left(G_0+2\sum_{s=1}^4G_s\right)+242\max_{0\le s\le4}G_s.
$$

The sign can be checked with rational arithmetic. Reduce each cosine index modulo $1458$ and up to reflection to $t\in[0,P]$. Set $\pi_0=314159265/10^8$ and replace $\cos(\pi t/P)$ by

$$
C_t=10^{-6}\left\lfloor 10^6\sum_{j=0}^{10}\frac{(-1)^j(\pi_0t/P)^{2j}}{(2j)!}\right\rfloor .
$$

In Machin's formula $\pi=16\arctan(1/5)-4\arctan(1/239)$, alternating sums of lengths six and seven, and three and four, respectively, give $0<\pi-\pi_0<10^{-8}$. The Taylor remainder is at most $4^{21}/21!$, so after rounding each replacement has error below $2\cdot10^{-6}$. After multiplication by $10^6$, the approximated weighted reference term is $116682578496$ and the five $G_s$ values are $(-536000000,-534263392,-535330005,-535034191,-535066380)$. The upper bound has rational approximation $-2978386496/10^6$. Its error is below $(168+18+242)1000\cdot2\cdot10^{-6}=0.856$, so the weighted sum of squared moduli is strictly negative. This is impossible.

## Integral norm conditions with one fewer observation {#sec-waist-lag-723-integral-norm}

At horizon $723$, take $w=58$ and set $A(P+s)$ for $s=0,\ldots,5$ to $(38,22,26,21,23,12)$, with reflection. All other lags take their reference values. The added deviation is $36+2(20+24+19+21+10)=224$, so the total autocorrelation is $w^2$. Folding modulo six gives $(588,563,548,554,548,563)$, exactly the autocorrelation of the count vector $(7,9,14,10,9,9)$. The Euclidean algorithm over $\mathbb F_2$ gives $\gcd(A,z^{1458}-1)=(z+1)^2$, and the antipodal value $38$ is even.

The completion also has a nonnegative full spectrum. Set $x=\cos(\pi k/P)$ and define the Chebyshev polynomials by $T_0=1$, $T_1=x$, $T_{i+1}=2xT_i-T_{i-1}$. At a nonzero frequency its Fourier value is $R(x)+(-1)^k B(x)$ where $R=56+8\sum_{i=1}^6(7-i)T_i$ and $B=36+2(20T_1+24T_2+19T_3+21T_4+10T_5)$. On the $16$ equal subintervals of $[-1,1]$, the minimum Bernstein coefficients of $(R-B)/(1-x)$ and $R+B$ are $21/80$ and $4777/3072$, respectively. For an interval $[l,h]$, expand $F(l+(h-l)t)=\sum_{j=0}^d b_jt^j$ and compute each Bernstein coefficient as $\sum_{j=0}^i b_j\binom{i}{j}/\binom{d}{j}$. The resulting nonnegativity also covers $x=1$, where $R-B=0$. The zero-frequency value is $w^2$.

**ARGUED.** This completion cannot be the cyclic autocorrelation of an integer word. In $(\mathbb Z/2809\mathbb Z)[z]/(z^2-1708z+1)$, write $S_j=z^j+z^{-j}$. The recurrence $S_0=2$, $S_1=1708$, $S_{j+1}=1708S_j-S_{j-1}$ gives $S_9=1$. Thus $z^9$ satisfies $u^2-u+1=0$, and multiplication by $u+1$ gives $z^{27}=-1$. In particular $z^{1458}=1$ and $z^{729}=-1$. The discriminant modulo $53$ is $34$, and $34^{26}\equiv-1\bmod53$, so the quotient modulo $53$ is a field. The element $z-1$ is a unit in the original ring, and the constant reference term sums to zero. Evaluation of the autocorrelation polynomial gives

$$
56+4\sum_{i=1}^{6}(7-i)S_i-(36+20S_1+24S_2+19S_3+21S_4+10S_5)
\equiv2067=53\cdot39\bmod2809.
$$

If $A(z)=X(z)X(z^{-1})$, its vanishing modulo $53$ would force one factor to vanish. Inversion $z\mapsto z^{-1}$ would force the other factor to vanish as well. Their product would be zero modulo $53^2$, contrary to the residue $2067$. The next section uses binary occupancies to constrain every completion.

## Folded occupancies exclude every completion at lag 723 {#sec-waist-folded-occupancy-obstruction}

**ARGUED.** For the same target, observations through lag $723$ already exclude length $1458$. Suppose a realizing word exists. The missing half-counts are now at $P-5,\ldots,P+5$. Complement again so that $w=56+c\le729$. The total deviation formula at lag $724$ still holds, now with $-616\le\Delta_c\le11c$. The lower bound excludes $c=0,1$. On $3\le c\le673$, the concave function $\Delta_c-11c$ is positive at both endpoints. Thus $c=2$ and $w=58$. Put $a_s=A(P+s)=A(P-s)$. Then $a_0+2\sum_{s=1}^5a_s=246$.

Fold the two halves of the binary word into the length-$P$ occupancy sequence $n_i=x_i+x_{i+P}$. Expanding the product gives its autocorrelation $F(j)=\sum_{i\bmod P}n_i n_{i+j}=A(j)+A(P+j)$. At circular distances $7,\ldots,364$ both lags lie on the observed plateau after reflection, so $F(j)=4$. At lag one, $F(1)=26+a_1$. Each double site contributes two to $a_0$, so the number of single sites is $m_1=58-a_0$.

Let $p$ and $q$ count double sites with an occupied right or left neighbor, respectively, and let $E$ count adjacent pairs of single sites. Counting adjacency by the two occupancies gives $F(1)=2(p+q)+E$. In the set counted by $p$, two sites at distance at least seven would contribute at least four at that lag from the double sites and at least one from their occupied right neighbors, contradicting the plateau value four. The same holds for $q$. Lift either set to $[-6,6]$ about one of its elements. The extreme separation is at most twelve, so it equals the circular distance and is at most six. Each set thus fits in seven consecutive sites and $p,q\le7$.

If every consecutive triple has total occupancy at most four, two sites counted by $p$ cannot have separation one or two. Either separation puts two double sites and an occupied neighbor in a triple of sum at least five. Reflection gives the same separation for $q$. Thus $p,q\le3$. Since $E\le m_1$, we obtain $a_0+a_1\le44$.

Otherwise fix a triple of total occupancy at least five. A triple with occupancy $(1,1,1)$ must start within circular distance six of that fixed start, since a larger shift would contribute at least five to $F$. The fixed triple contains at least two double sites. Each forbids the three starts that cover that site, and their union has at least four of the thirteen candidate starts. There are at most nine triples of type $(1,1,1)$. A single site with two single neighbors is the center of one such triple. It follows that $2E\le m_1+9$, which together with $p,q\le7$ gives $a_0/2+a_1\le71/2$.

Two weighted Fourier inequalities exclude these cases. For each row use the modes $k$ and weights $\lambda_k$ given there, and put $R=\sum_k\lambda_k R_k$, $G_s=\sum_k\lambda_k(-1)^k\cos(\pi ks/P)$ and $d=(1,2,2,2,2,2)$. Use the displayed $b_0,b_1$ and set the other $b_s=0$. The weighted Fourier sum is at most $V+\sum_s d_sa_sb_s$, where

$$
V=R-2\sum_s d_sG_s+246\max_s(G_s-b_s).
$$

This removes the reference contributions at the missing lags and bounds the $G_s-b_s$ contribution by the nonnegative mass $246$. With the same rational cosine approximations as for lag $724$, the error of $10^6V$ is below $2(168+22+246)\sum_k\lambda_k$.

| Modes $k$ | Weights $\lambda_k$ | $b_0,b_1$ | Approximate $10^6V$ | Error bound for $10^6V$ |
|---|---|---|---:|---:|
| 212, 430, 728 | 471, 219, 18 | 1000, 500 | -48041771094 | 617376 |
| 212, 438, 617 | 325, 80, 123 | 500, 500 | -36474122714 | 460416 |

In the first case the first row bounds the scaled Fourier sum by $-4041153718$. In the second case the second row bounds it by $-973662298$. Both contradict Fourier nonnegativity, completing the exclusion at lag $723$.

## Cyclic convolution bounds exclude length 1458 at lag 722 {#sec-waist-lag-722-convolution-obstruction}

**ARGUED.** The same half-count profile through lag $722$ cannot be realized by a length-$1458$ binary word. Suppose a word realizes these observations. The thirteen missing lags are $P-6,\ldots,P+6$. After complementation $w=56+c\le729$, and $-728\le\Delta_c\le13c$. The same quadratic $\Delta_c$ as above excludes $c=0,1$. For $3\le c\le673$, the concave function $\Delta_c-13c=c(1333-c)-2912$ is positive at both endpoints. Thus $w=58$ and the nonnegative overlaps satisfy $a_0+2\sum_{s=1}^6 a_s=250$.

Use the folded occupancies $n_i$ from the preceding proof. The two reflected lags giving $F(j)$ lie on the observed plateau whenever the circular distance is at least seven, since $P-7=722$. Thus $F=4$ on these distances. Let $D=a_0/2$ count double sites and $m=58-2D$ count singles. For $1\le h\le6$, let $p_h,q_h$ count doubles with occupied neighbors at offsets $+h,-h$, respectively, and let $E_h$ count pairs of singles at displacement $+h$. The same alignment argument at each $h$ gives $p_h,q_h\le7$. Counting pairs by occupancy gives $F(h)=2(p_h+q_h)+E_h$. The known overlaps at these six lags sum to $96$, so $\sum_{h=1}^6 F(h)=221-D$. Write $p=p_1$, $q=q_1$, and $E=E_1$.

The two certificates below force $(3/4)a_0+a_1>125/4$ and $D+a_1>28$. If every consecutive triple has mass at most four, $p,q\le3$ as at lag $723$. The starts of runs of five successive singles have pairwise distance at most six. Aligning two at a larger distance would contribute at least five to $F$. There are therefore at most seven such starts. If $r$ counts maximal runs of singles, then $E=m-r$ and $m\le4r+7$, since each run of length $l$ contains $\max(l-4,0)$ five-site starts. The identities include the case $m=0$, and the whole cycle cannot be a single run because $m\le58$. Hence $26+a_1=F(1)\le12+(3m+7)/4$, contradicting the first certificate.

In the other case, a triple has mass at least five. As in the lag-$723$ proof, the number $T$ of triples of singles is at most nine and $2E\le m+T$. Substituting into $F(1)$ gives $D+a_1\le3+2(p+q)+T/2$. The second certificate then forces $p+q\ge11$. Reflect if necessary so that $p\ge6$ and put its sites in $0,\ldots,6$, with the first at $0$. All seven positions are occupied. Any omitted position is unique, lies after $0$, and follows a site counted by $p$. At least six positions are double, so both triples starting at $0$ and $4$ have mass at least five. A triple of singles must start in $[-2,6]$ to be within six of both starts. Starts $-2,-1,0$ meet the double at $0$. Starts $1,\ldots,5$ each meet at least two positions of the occupied block, so each meets a double. Thus $T\le1$, which with $D+a_1>28$ gives $p+q\ge13$. One directional set has seven sites, yielding seven consecutive doubles.

Rotate these doubles to $0,\ldots,6$. Each seven-site window starting at $j\in[7,722]$ has total mass at most two, since alignment with the doubles contributes twice that mass to $F(j)=4$. All singles are in $[7,728]$. For a single at $i$, the window starting at $\min(i,722)$ includes the site and its next six sites that lie before wraparound. The wrapped positions are doubles. Hence a single has at most one further single at offsets $1,\ldots,6$, and $\sum_{h=1}^6 E_h\le m$. Therefore $221-D\le6\cdot28+m=226-2D$, which gives $D\le5$ despite the seven doubles.

For the certificate, set $N=2P$, use residues modulo $N$, and for each selected integer $k$ form $t_j=P-2\min(kj\bmod N,-kj\bmod N)$ and $u_j=t_j(3P^2-t_j^2)$ for $0\le j<N$. Write $C_k(s)=\sum_j u_j u_{j+s}$. Then $C_k(0)>0$ since $u_0\ne0$, and $C_k(P+s)=(-1)^kC_k(s)$ because $u_{j+P}=(-1)^k u_j$. For a row of positive weights use $L(j)=\sum_k\lambda_k C_k(j)/C_k(0)$. Expanding the squared cyclic convolution shows $\sum_j A(j)C_k(j)=\sum_j(\sum_i x_i u_{j-i})^2$, so $Q=\sum_j A(j)L(j)\ge0$.

Set $G_s=L(P+s)$, $d=(1,2,2,2,2,2,2)$, $b_1=500000$ and $b_s=0$ for $s\ge2$. The reference overlap from lag $724$ gives

$$
R=\sum_k\lambda_k
\frac{2(\sum_j u_j)^2+56C_k(0)+8\sum_{s=1}^6(7-s)C_k(s)}{C_k(0)}.
$$

Subtracting its overlap two at every missing lag and using the mass $250$ gives

$$
Q\le V+b_0a_0+1000000a_1,\qquad
V=R-2\sum_s d_sG_s+250\max_{0\le s\le6}(G_s-b_s).
$$

| Modes $k$ | Weights $\lambda_k$ | $b_0$ | Upper cap | $\lfloor V\rfloor$ |
|---|---|---:|---:|---:|
| 184, 368, 370, 485, 610, 729 | 366965, 68337, 119151, 2395, 13085, 35846 | 750000 | 31250000 | -33904719 |
| 186, 188, 382, 519, 521, 729 | 238025, 69399, 130601, 52496, 10934, 65886 | 500000 | 28000000 | -28276346 |

To reproduce the last column, sum the $1458$ integer products for each $C_k(s)$, $0\le s\le6$, use $C_k(P+s)=(-1)^kC_k(s)$, and take the largest of the seven rational values defining $V$. In each row $\lfloor V\rfloor+1$ plus the upper cap is strictly negative. Therefore $b_0a_0+1000000a_1$ must exceed that cap, giving the two stated inequalities.

## Local occupancy bounds exclude length 1458 at lag 721 {#sec-waist-lag-721-interval-obstruction}

**ARGUED.** Observations through lag $721$ rule out a length-$1458$ binary word. With fifteen missing lags, the same weight calculation gives $-840\le\Delta_c\le15c$. The cases $c=0,1$ violate the lower bound. For $3\le c\le673$, $\Delta_c-15c=c(1331-c)-2912$ is concave and positive at both endpoints. Hence $w=58$, and the folded sequence $n$ has entries in $\{0,1,2\}$ and mass $58$ on the cycle of length $729$. At every circular distance at least eight, $F$ equals four since $P-8=721$. In fact the following proof needs only $F\le4$ at those distances. The total at the near lags satisfies

$$
K=\sum_{d=-7}^7 F(d)\ \ge\ 58^2-714\cdot4=508.
$$

On the cycle, or on any line interval of length at least eight, let $Q_i$ be the mass within seven steps of site $i$ in that domain and $r_i$ the largest mass of an eight-site window containing $i$. Set $e_i=Q_i-r_i$. Sort the $Q_i$ copies of sites by coordinate, repeating each site according to its entry. Two ranks differing by at least $r_i$ must be at distance at least eight. If their distance were smaller, the whole span would extend to an eight-site window within the neighborhood, containing $i$, with at least $r_i+1$ copies. Thus at least $e_i(e_i+1)/2$ pairs in this neighborhood have distance $8,\ldots,14$. For a pair at distance $d$ the possible centers are at most $15-d$ consecutive sites and fit in an eight-site window. If all such windows have mass at most $b$, the total center weight is at most $\min(b,2(15-d))$. Write $p_d$ for the number of copy pairs at distance $d$ in the domain, each counted once, and let $T$ be any upper bound on $\sum_{d=8}^{14}p_d\min(b,2(15-d))$. Summing the rank count with weight $n_i$ gives $\sum_i n_i e_i(e_i+1)/2\le T$. For integer $e\ge0$, both $e\le e(e+1)/2$ and $2e\le1+e(e+1)/2$ hold. With domain mass $N$ this yields

$$
\sum_i n_i e_i\le\min\bigl(T,\lfloor(N+T)/2\rfloor\bigr).
$$

Let $M$ be the maximum cyclic eight-site mass. If $M\le6$, use the bound on the full cycle with $b=6$ and $p_d=F(d)\le4$. It gives $T=144$ as an upper bound and thus $K=\sum_i n_i Q_i\le6\cdot58+101=449$. For $7\le M\le16$, rotate a maximizing window $X$ to sites $0,\ldots,7$. Its complement $E=[8,728]$ is a line of mass $N=58-M$. A path between its ends through $X$ has length at least nine, so near pairs in $E$ use ordinary line distances. Let $L$ and $R$ be the seven entries immediately before and after $X$, both in increasing cyclic order. Put $Z=LXR$ and let $C$ count the products for pairs at distance at most seven with one site in $X$ and one outside. Every such pair appears in $Z$. Hence $K=M^2+2C+\sum_{i\in E}n_i Q_i$, with $Q_i$ now taken on $E$.

For any ternary eight-site window $Y$ of mass at most $M$, put $c_t(X,Y)=\sum_{0\le i,i+t<8} X_iY_{i+t}$. Let $B_R$ be the largest mass of $Y$ satisfying $c_t(X,Y)\le4$ for $0\le t\le7$. Define $B_L$ by reversing $X$ in this test. Let $G$ be the cap obtained with all offsets $-7\le t\le7$. Reversing both words negates $t$, so reversing $X$ gives the same $G$. For a window starting at $s$ in $E$, each cross count $c_t(X,Y)$ is bounded by $F(s+t)$ whenever $8\le s+t\le721$. Accordingly starts $8,\ldots,14$ give cap $B_R$ and starts $15,\ldots,714$ give cap $G$. Reflecting by $i\mapsto7-i\bmod729$ sends starts $715,\ldots,721$ to $8,\ldots,14$, giving cap $B_L$ at the other end. Set $b=\max(B_L,B_R)$.

Only the first and last fourteen sites of $E$ can belong to windows exceeding $G$. The first fourteen have mass at most $\operatorname{mass}(R)+B_R$, since the seven sites after $R$ lie in the window beginning at $14$. The analogous mass bound at the other end uses $L$ and $B_L$. Therefore

$$
\sum_{i\in E}n_i r_i\le S=\min\bigl(Nb,\ NG+(B_L-G)(\operatorname{mass}(L)+B_L)
+(B_R-G)(\operatorname{mass}(R)+B_R)\bigr).
$$

For $8\le d\le14$ put $h_d=\sum_{j=0}^{21-d} Z_jZ_{j+d}$. All pairs in this sum contribute to $F(d)$ and none contribute to the line count $p_d$ on $E$. Each either meets $X$, or crosses from $L$ to $R$ with line distance $729-d$ in $E$. Thus $p_d\le4-h_d$. The rank bound on $E$ then gives

$$
T=\sum_{d=8}^{14}(4-h_d)\min\bigl(b,2(15-d)\bigr),\qquad
K\le U=M^2+2C+S+\min\bigl(T,\lfloor(N+T)/2\rfloor\bigr).
$$

The finite check uses all $3^8$ vectors for $X$ and $Y$, and all $3^7$ vectors for each of $L$ and $R$. Keep exactly those $Z$ for which every eight-site sum is at most $M$ and every $h_d$ is at most four. All tests use integer sums. The search can discard a strip early when its concatenation with $X$ already violates a bound, since the entries are nonnegative. The following loops specify the calculation with indices in $Z$ starting at zero.

~~~text
for M in 7 through 16
    count = 0, largest = 0
    for X of length 8 and mass M
        compute B_R, B_L, G by the cross-count tests over Y
        for each L and R of length 7
            Z = concatenate(L, X, R)
            if some 8-site sum exceeds M, skip Z
            compute h_d for d = 8 through 14
            if some h_d exceeds 4, skip Z
            C = sum of Z_i * Z_j for 7 <= i <= 14, |i-j| <= 7, j outside 7..14
            compute S, T, U by the displayed formulas
            count = count + 1, largest = max(largest, U)
    record count and largest
~~~

| $M$ | Retained ordered triples $(L,X,R)$ | Largest $U$ |
|---:|---:|---:|
| 7 | 1235106 | 491 |
| 8 | 898715 | 481 |
| 9 | 562404 | 476 |
| 10 | 310652 | 480 |
| 11 | 146616 | 474 |
| 12 | 59968 | 486 |
| 13 | 20018 | 483 |
| 14 | 5390 | 506 |
| 15 | 994 | 463 |
| 16 | 120 | 441 |

The largest upper bound is $506$, below the necessary $508$. This excludes every completion at lag $721$.

## Binary overlap bounds exclude length 1458 at lag 720 {#sec-waist-lag-720-binary-interval-obstruction}

**ARGUED.** With observations through lag $720$, seventeen lags are missing. The weight calculation gives $-952\le\Delta_c\le17c$. The lower bound excludes $c=0,1$, and $\Delta_c-17c=c(1329-c)-2912$ is concave and positive at $3$ and $673$. Hence $w=58$. In the folded sequence $F(d)=4$ at circular distances at least nine since $P-9=720$. The near total is now $K=\sum_{d=-8}^8 F(d)=58^2-712\cdot4=516$.

For a pair of folded sites with occupancies $u,v$, translation by the lag bijects their two lifts. The number of pairs of ones contributed to $A(d)$ is at least $\max(0,u+v-2)$. This applies to each term separately because its two lifts are distinct from those of any other starting site. Here $A(d)=\max(2,30-4d)$ for $1\le d\le720$.

Use the rank count from lag $721$ with nine-site windows and neighborhoods of radius eight. Write $M$ for the maximum nine-site mass. A pair at distance $9\le d\le16$ has at most $17-d$ possible center sites. They lie in a nine-site window together with the left endpoint of the pair. In a line this window exists because the right endpoint lies at least nine steps away. Thus a window mass bound $b$ gives center weight at most $\min(b-1,2(17-d))$ whenever a pair is present. If $M\le6$, even the bound without the endpoint subtraction gives $T\le168$ and $K\le6\cdot58+\lfloor(58+168)/2\rfloor=461$.

If $M=7$, take the graph of the $2304$ ternary nine-site words with mass seven. Join two words if every cross count at offsets $-8,\ldots,8$ is at most four. Loop edges are impossible because a word has self-overlap at least seven at offset zero. Testing every unordered pair gives $119$ edges with $61$ nonisolated vertices. Testing each edge for a common neighbor gives zero triangles. Any three actual windows with starts pairwise at circular distance at least seventeen would give such a triangle, by applying the long bounds at every offset. A maximal set of these separated starts therefore has size at most two, and its radius-sixteen neighborhoods cover all mass-seven starts. The sites in all these windows thus lie in two intervals of at most $41$ sites each. If one such interval has mass $J$, the rank count within it gives $\binom{\max(J-7,0)+1}{2}\le4(41-9)=128$. Hence $J\le22$ and $\sum_i n_i r_i\le6\cdot58+44$. Using $T\le4\sum_{j=1}^8\min(7,2j)=188$ gives $K\le515$.

For $8\le M\le18$ again rotate a maximizing window $X$ to start at zero, and let $L,R$ be its eight-site margins, in increasing cyclic order. Put $Z=LXR$ and let $C$ count the mixed pairs between $X$ and its exterior at distances at most eight. On the exterior line $E$ of mass $N=58-M$, pairs at distance at most eight have the same circular distance. For $9\le d\le16$, let $h_d=\sum_{j=0}^{24-d}Z_jZ_{j+d}$. These contributions to $F(d)$ either meet $X$ or cross between the two margins through $X$, so they are disjoint from the line pairs in $E$ at distance $d$. Thus $p_d\le4-h_d$.

Define the right cap $B_R(s)$ for $9\le s\le17$ by testing all ternary nine-site $Y$ with mass at most $M$. With $Y$ at separation $s$, at offset $t=-8,\ldots,8$ the cross count $\sum_j X_jY_{j+t}$ must be at most four if $s+t\ge9$. At every offset the sum of $\max(0,X_j+Y_{j+t}-2)$ over valid indices must be at most $\max(2,30-4(s+t))$. Take the largest accepted mass. Define $B_L(s)$ by reversing $X$. These caps decrease weakly in $s$, since the upper bound for the binary sum decreases and the long test can only add restrictions. Beyond separation seventeen all offsets are long, where the cross count at most four already implies the binary lower sum at most two. Thus $G=B_R(17)=B_L(17)$ bounds windows away from both ends. Put $b=\max(B_R(9),B_L(9))$. The side caps and $G$ cover every exterior start by reflection, and $b\ge1$ since one-site occupancies pass every cross test.

For each side $\sigma=L,R$, its first eight exterior entries have known total $m_\sigma=\operatorname{mass}(\sigma)$. Use cap $B_\sigma(9)$ for $r_i$ on those sites. For the next eight sites, ordered outward, the earliest windows covering them start at separations $9,\ldots,16$ in the outward direction. Thus the respective caps for $r_i$ there are $B_\sigma(9),\ldots,B_\sigma(16)$. These eight entries lie within the window starting at separation sixteen, and have combined mass at most $B_\sigma(16)$. The largest possible excess above $G$ on those entries is obtained by assigning up to two to each site in cap order, until mass $B_\sigma(16)$ is assigned. If this excess is $J_\sigma$, the rank contribution and its error are bounded by

$$
S=\min\left(Nb,\ NG+\sum_{\sigma=L,R}\bigl((B_\sigma(9)-G)m_\sigma+J_\sigma\bigr)\right),
\qquad T=\sum_{d=9}^{16}(4-h_d)\min(b-1,2(17-d)).
$$

Then $K\le U=M^2+2C+S+\min(T,\lfloor(N+T)/2\rfloor)$. The integer enumeration uses all $3^9$ anchors of the given mass, all $3^9$ words in each cap test, and all ordered pairs of $3^8$ margins per side. Keep $Z$ if every nine-site sum is at most $M$, each margin mass is at most its side cap at separation nine, every ordinary cross-pair sum $\sum_jZ_jZ_{j+d}$ at $d\ge9$ is at most four, and every lower sum $\sum_j\max(0,Z_j+Z_{j+d}-2)$ at $1\le d\le8$ is at most $A(d)$. These are necessary tests, with all sums restricted to the indices of $Z$. Compute $C$ by counting each pair with one endpoint in $X$ and the other outside exactly once. The resulting counts and maxima are as follows.

| $M$ | Retained ordered triples | Largest $U$ |
|---:|---:|---:|
| 8 | 3343169 | 516 |
| 9 | 1942781 | 493 |
| 10 | 983371 | 483 |
| 11 | 429147 | 470 |
| 12 | 158228 | 482 |
| 13 | 47501 | 491 |
| 14 | 10653 | 487 |
| 15 | 1447 | 491 |
| 16 | 76 | 491 |
| 17 | 0 | — |
| 18 | 0 | — |

The same enumeration at $U=516$ gives four ordered triples. Up to reflection they all have $X=(1,2,1,2,1,0,1,0,0)$, left margin mass two, $B_L=(8,8,7,6,6,6,6,6,6)$, $B_R=(6,6,6,6,6,6,6,6,6)$, and $S=314$. Equality in $U$ requires equality in $S$. The left known margin contributes at most four units of excess, and the next eight sites have caps above $G=6$ by $(2,2,1,0,0,0,0,0)$. All ten remaining units of excess require doubles at sites $-9,-10,-11$. At lag eleven, their pairs with sites $2,1,0$ in $X$ contribute $2+4+2=8$, violating $F(11)=4$. The equality cases are therefore excluded too.

## Exterior rank bounds exclude length 1458 at lag 719 {#sec-waist-lag-719-exterior-rank}

**ARGUED.** Observations through lag $719$ exclude every $1458$-tick binary word for the same target. There are nineteen missing lags, so $-1064\le\Delta_c\le19c$. The lower bound excludes $c=0,1$, and the concave function $\Delta_c-19c=c(1327-c)-2912$ is positive at $3$ and $673$. After complementation $w=58$. The folded autocorrelation is four at circular distances $10$ through $364$. Thus

$$
K=\sum_{d=-9}^{9}F(d)=58^2-710\cdot4=524 .
$$

Write $M$ for the greatest mass of a ten-site window. If $M\le7$, the rank argument with radius nine has error at most $\lfloor(58+192)/2\rfloor=125$. For an endpoint pair at distance $d=10,\ldots,18$, the centers fit with one occupied endpoint into a ten-site window and have total mass at most $\min(6,2(19-d))$. Summing over the four available pairs at each distance gives the bound $192$. For $M\le6$ the rank main term is at most $6\cdot58$. For $M=7$ form the far compatibility graph on the ten-site words of mass seven that satisfy the binary overlap bounds at lags seven through nine. Two words are adjacent if their cross-correlations at offsets $-9,\ldots,9$ are all at most four. Direct enumeration gives $4{,}724$ vertices, $4{,}720$ edges and no triangle. Self-adjacency fails at offset zero. A maximal family of mass-seven starts separated by circular distance at least nineteen therefore has at most two members. Their radius-eighteen neighborhoods cover all such starts, so two intervals of at most $46$ sites cover the windows. Each has mass at most $23$. Indeed, an interval of mass $J\ge7$ has at least $(J-7)(J-6)/2$ pairs at distance at least ten by rank separation, and at most $4(46-10)=144$ by the long-lag bound. The rank main term is at most $6\cdot58+46$, so $K\le519$ in the entire case $M\le7$.

The same local binary bounds at lags seven through nine give $M\le16$ by enumeration of the $3^{10}$ words. For the remaining masses put a maximizing ten-site anchor $X$ at sites $0,\ldots,9$ and take the contiguous nine-site margins $L,R$ on its two sides. Their union with $X$ is $Z$. Let $N=58-M$ and let $C$ count copy pairs at circular distance at most nine with one member in $X$ and one outside. Define the exterior caps $B_\sigma(s)$ for $s=10,\ldots,19$ by the preceding cap test with width ten, offsets $-9,\ldots,9$ and the long test beginning at ten. The anchor is read outward on each side, reversing it for the left cap. Use ten-site words that satisfy the internal binary lower bounds at lags one through nine in the cap tests and all subsequent compatibility lists. In the cap test such a word of mass at most $M$ is retained when each cross sum at distance $d\ge10$ is at most four and each binary lower sum is at most $\max(2,30-4d)$. Thus the caps decrease weakly and their last value $G=B_L(19)=B_R(19)$ bounds every exterior start at distance at least nineteen from the anchor start in either orientation. Set $b=\max(B_L(10),B_R(10))$. If $h_d$ is the ordinary lag-$d$ correlation within $Z$, exterior line pairs at distance $d=10,\ldots,18$ number at most $4-h_d$. Every pair contributing to $h_d$ either meets $X$ or crosses it between the margins.

First apply the preceding rank and margin bound with width ten. In outward coordinates the first nine exterior sites are $10,\ldots,18$ and the following nine are $19,\ldots,27$. The former have rank cap $B_\sigma(10)$ and the latter have successive caps $B_\sigma(10),\ldots,B_\sigma(18)$. Those following nine have total mass at most $B_\sigma(18)$ since they fit in the window starting at eighteen. Bound the exterior rank sum by the smaller of $Nb$ and $NG$ plus the excess over $G$ in these two strips at each side. In the known strip multiply its mass by $B_\sigma(10)-G$. In the next strip assign up to two units per site in decreasing cap order with total at most $B_\sigma(18)$. The rank error bound is $\min(T,\lfloor(N+T)/2\rfloor)$ with $T=\sum_{d=10}^{18}(4-h_d)\min(b-1,2(19-d))$. Add $M^2+2C$ to the rank sum and error. All bounds here refer to the exterior line remaining after the anchor is removed.

The refinement uses the center mass bound $a_d=\min(G-1,2(19-d))$ away from each side. In fact if an exterior pair has endpoints $x,y=x+d$, the possible centers lie in each of the two windows of width ten starting at $x$ and $y-9$. Each window includes its own occupied endpoint outside the center set. If either start has cap $G$, the center weight is at most $a_d$. For $10\le d\le18$ the two starts can both have larger caps only near the same end of the exterior line. In its outward coordinates the pair then has $10\le x\le18$ and $19\le y\le27$. The pairs in these two side intervals can consequently be charged their actual center mass instead of $a_d$.

There is also a refinement of the baseline rank cap. Among words of mass $G$ compatible with $X$ at all offsets, test if any two distinct such words are mutually far-compatible. When $G\ge5$ and the test finds no edge, the far starts of mass $G$ have ordinary separation at most eighteen. Indeed, these starts lie in $[19,710]$, where any gap larger than eighteen has circular distance at least nineteen. Identical words also cannot give an edge. Thus one interval of at most $28$ sites contains all the far windows of mass $G$. Its mass is at most $b+11$ by rank separation and the bound $4(28-10)=72$ on long pairs. Write $g=G-1$ and $J=b+11$ in this case, and $g=G$, $J=0$ otherwise. We can charge every exterior copy baseline $g$, add $J$ for the possible far windows of mass $G$, and add the excess above $g$ allowed by windows with starts $10,\ldots,18$ on each side.

For a fixed choice of the two margins, complete a side by assigning $v_{19},\ldots,v_{27}\in\{0,1,2\}$, writing $v_0,\ldots,v_{18}$ for the outward anchor and known margin. Retain a completion only if every ten-site sum is at most $M$, every side cap at starts $10,\ldots,18$ holds, all correlations at distances at least ten are at most four, and all binary lower sums at distances one through nine are at most $A(d)$. For $10\le x\le27$ write $r_x^{\rm side}$ for the maximum of $g$ and the actual masses of windows containing $x$ with starts $10,\ldots,18$. Compute the side score

$$
Q_\sigma=2\sum_{x=10}^{27}v_x(r_x^{\rm side}-g)
 +\sum_{y=19}^{27}\sum_{d=10}^{18}v_yv_{y-d}\bigl(D(y-d,y)-a_d\bigr),
$$

where $D(x,y)=0$ for $x<10$ and $D(x,y)=\sum_{j=y-9}^{x+9}v_j$ otherwise. For a pair meeting the anchor, the extra long correlation consumes $a_d$ of the exterior budget and gives the negative term. For a pair wholly on this side the actual weighted center contribution replaces the baseline one. The corresponding pairs at the two ends are disjoint. The estimate $2\sum_i n_i e_i\le N+T$ from the rank argument now gives

$$
2K\le 2(M^2+2C+Ng+J)+N+\sum_{d=10}^{18}(4-h_d)a_d
       +\max Q_L+\max Q_R .
$$

Separate maximization at the two ends relaxes the compatibility of their completions.

Enumerate anchors from the ternary ten-site words of mass $M$. Keep the smaller of each anchor and its reflection in lexicographic order of their two bit masks for occupied and double sites, with the leftmost site the low bit. For each anchor enumerate the two ternary nine-site margins. Require their masses to respect their side caps at ten, every ten-site sum in $Z$ to be at most $M$, each ordinary long correlation in $Z$ to be at most four, and each short binary lower sum to be at most $A(d)$. The successive counts below require an upper bound of at least $524$ at each stage. Compute the exact separate side maxima for every layout that passes the initial rank bound.

| $M$ | Initial rank bound | Exact side bound | With final interval mass |
|---:|---:|---:|---:|
| 8 | 35752 | 42 | 0 |
| 9 | 1197 | 0 | 0 |
| 10–16, each | 0 | 0 | 0 |

In the 42 remaining cases $G=7$, the far compatibility graph has no edge, and $X$ is binary with occupied mask in $\{255,383,509,510,765\}$. For each of these anchors the mass $J$ can be bounded by $14$. Take the first and last far windows of mass seven. If they overlap their union already has mass at most $14$. If disjoint, their start separation is $10,\ldots,18$. Enumerate the two mass-seven words compatible with $X$ at all offsets and the intervening ternary word of length zero through eight. Retain the concatenation only if its ten-site windows have mass at most seven, its long correlations and short binary lower sums obey the same bounds, and its cross sum with $X$ is at most four at every relative offset. The cross test applies since the block begins at or after site $19$ and ends at or before site $719$ in the original cycle. No retained block exceeds mass $14$ for any of the five masks. Replacing $J$ by $14$ lowers the largest remaining bound for $K$ to $521$. This contradicts $K=524$. The next section extends the exclusion to lag $718$.

## The doubled period is excluded at lag 718 {#sec-waist-lag-718-midpoint-obstruction}

**ARGUED.** For the same mismatch profile and uniform initial phase, every binary word of length $1458$ fails at some lag $0\le j\le718$. The $21$ missing lags give $-1176\le\Delta_c\le21c$. The lower bound excludes $c=0,1$, and $\Delta_c-21c=c(1325-c)-2912$ is concave and positive at $3$ and $673$. After complementation the weight is $58$. For the fold modulo $729$, both $d$ and $729-d$ are observed at each distance $11\le d\le364$. Thus $F(d)=4$ on the $708$ long residues and

$$
K=\sum_{d=-10}^{10}F(d)=58^2-708\cdot4=532.
$$

Let $M$ be the maximum mass of an eleven-site window. Each pair of occupancy digits $u,v$ forces at least $(u+v-2)_+$ binary overlaps at its lag. Checking this inequality on the $3^{11}$ words at lags seven through ten gives $M\le16$. For $M\le6$, a pair at distance $d=11,\ldots,20$ has at most $\min(5,2(21-d))$ common center copies. The radius-ten rank bound gives $K\le6\cdot58+\lfloor(58+184)/2\rfloor=469$.

For $M=7$, order all copies cyclically, keeping both copies at doubled sites. Cut at gaps larger than ten. There is at least one cut since $729>10\cdot58$. Every copy outside the last eleven sites of its run has a first later copy more than ten sites away, and that distance is at most twenty. If there are $r$ runs, this gives at least $58-7r$ distinct pairs. There are only forty pairs at those distances, so $r\ge3$. For a center copy with neighborhood mass $q$, let $t$ count the pairs at distances eleven through twenty in its radius-ten neighborhood. Rank separation gives $t\ge h(h+1)/2$ for $h=(q-7)_+$. The slack $t+24-3q$ is nonnegative, is at least three for $q\le7$, and is at least one for $q\le8$. In a run of at least four copies the first and last centers have $q\le7$ and the second and penultimate have $q\le8$. A shorter run has $q\le3$ at each center. Hence there are at least $8r\ge24$ units of slack. A distance-$d$ pair has center mass at most $\min(6,2(21-d))$, so the sum of the $t$ counts is at most $216$. Since $\sum q=K$, we obtain $3K\le24\cdot58+216-24$, or $K\le528$.

For $8\le M\le16$, use the two-side count above with width eleven and radius ten. Read an anchor $X$ outward on each side and compute caps by comparing it with all locally admissible eleven-site words. The long test starts at separation eleven and the last cap is reached at separation 21. Enumerate both ten-site margins and then the next ten sites on each side. Discard a partial word when a known window exceeds its cap, a long correlation exceeds four, or a binary overlap lower bound exceeds the observed value. The nonnegative counts make every such test necessary. In the joint 51-site block $B$, check the actual binary lifts by assigning each singleton to one of the two lifts and using both lifts at every double. Test the same-layer counts at distance $d$ and the opposite-layer counts at distance $729-d$ whenever the latter is observed. The central anchor lies at sites $20,\ldots,30$ of $B$.

The complementary line to $B$ has two twenty-site ends. A fully exterior window starting at $61,\ldots,708$ is at distance at least eleven from the entire block. All other exterior windows lie in the end strips. Cross-correlations with $B$ give a maximum allowed mass $f$ on those far windows. In the rank bound from the original anchor, reducing its baseline from $G$ to $f$ can save $(G-f)$ per exterior copy outside the end strips. Each end strip can be covered by two windows at distance at least 21 from the central anchor, so together they carry at most $4G$ copies. When the rank bound already uses a lower baseline, reduce it only by the positive part of its difference from $f$ and retain its separate interval correction. The two-side bounds give no final candidates for $M=11,13,14,15,16$. For $M=10$ and $12$ there are respectively $2684$ and $64$ liftable blocks before the full-block adjustment. Their resulting bounds are $527$ and $515$.

For the remaining $M=9$ blocks, recompute the rank bound on the whole complementary line with baseline $f$. Write $N=58-\operatorname{mass}(B)$, let $K_B$ be the near total within $B$, and let $U$ count its unordered near pairs with the exterior. At distance $d=11,\ldots,20$ the far-window center cap is $a_d=\min(f-1,2(21-d))$. Start the weighted pair count at $\sum_d(4-F_B(d))a_d$, where $F_B(d)$ is the internal correlation. For each end, subtract $a_d$ per weighted pair meeting $B$ and replace $a_d$ by the actual center mass for pairs wholly in that end. The pairs needing an exact center correction have both endpoints in one end. In addition, charge the rank excess above $f$ allowed by the exceptional windows. If the sum of this weighted excess is $R$ and the corrected pair count is $T$, the bound is $2K\le 2(K_B+2U+Nf+R)+N+T$. Maximize the end contributions separately over ternary fillings passing the preceding tests. The $2311$ blocks that reach this stage all give $K\le512$ after dividing the bound by two and rounding down.

The interval refinement above also applies with width eleven. When $G\ge5$ and the far compatibility graph on eligible words of mass $G$ has no edge, the extreme far starts differ by at most twenty on the complementary line. All windows attaining the cap therefore fit in 31 sites. If the local cap on the enclosing interval is $b$, rank separation gives mass at most $b+12$, since there are at most $80$ pairs at distances eleven through thirty and thirteen excess copies would force $91$ such pairs. One can use baseline $G-1$ and charge this mass once. To tighten the interval mass further, enumerate the extreme windows and the intervening gap, as at lag $719$, now at start separations $11,\ldots,20$. For a fixed full block and a hypothesized upper cap $h$, apply the same rule with $b=h$ to its far windows of mass $h$.

For $M=8$, first exclude two maximum windows whose starts are at circular distance at least 21. Such windows have two gaps of length at least ten. Test all cross-correlations at offsets $-10,\ldots,10$ on the $14071$ locally admissible words. Exactly 80 unordered pairs pass, and identical words fail the zero-offset test. A third window at least eleven sites from both has mass at most five for 46 pairs and at most six for 34. The two-block count below gives $K\le483$ when both gaps have length at least 40 and $K\le531$ when one gap has length $10,\ldots,39$. Thus the far cap from any mass-eight anchor is seven.

Use the four slopes and exact boundary centers of the formula below also for a single block $B$. Take $K_B,F_B(d)$ as the fixed terms and maximize over the two twenty-site ends of its complement. End-window tests use cap eight for a window straddling $B$ and the original anchor's far cap $G$ for a window wholly in the end. For the center-pair budget use $a_d=\min(f-1,2(21-d))$. Use baseline $f$ for the rank excess and the bulk term, or baseline $f-1$ with the separate interval charge if the cap-$f$ graph has no edge. This rank reduction leaves the center-pair budget unchanged. After maximizing the end scores separately at each slope, take the smallest of the four integer bounds. This leaves 21 blocks with $f=7$ and masses from eight to ten.

The exterior masses of these blocks exceed the capacity of the end strips, so the actual largest far-window mass $h$ is positive. Try all $h\le f$. For the lower caps, repeat the four-slope single-block test with $h$ in place of $f$, allowing the anchor-only compatibility cap in the end-window tests even if it exceeds seven. When that bound does not suffice, try every compatible eleven-site word of mass $h$. The third cap is the largest mass of a word compatible with both known blocks.

Here is the two-block count, used both for the separated windows and for the 21 residual blocks. On a complementary line, let $q_i$ be the radius-ten mass at an occupied site $i$, let $r_i$ bound the largest eleven-site subinterval mass in that neighborhood, and let $t_i$ count its pairs at distances eleven through twenty. For each of the integer slopes $s=1,2,3,4$, rank separation implies

$$
s q_i\le s r_i+\binom{s}{2}+t_i .
$$

Indeed, the lower bound for $t_i$ is $u(u+1)/2$ with $u=(q_i-r_i)_+$, and its difference from $su-\binom{s}{2}$ is $(u-s)(u-s+1)/2$. Count centers in the first and last ten sites exactly using their respective twenty-site strips and omit them from the intercept and center-pair count. Elsewhere use the third cap, with the actual exceptional-window excess in each end.

For either arrangement let $K_0$ and $F_0(d)$ be the near total and positive-lag correlations in the known blocks, $N$ the exterior mass, and $a$ the third cap. For each end $E$ let $U_E$ count its near pairs with the known blocks, let $m_E$ be the mass in its first ten outward sites, and let $R_E$ be the weighted rank excess above $a$. For the first ten sites use the exact $q_i-a$, and at the other sites use the excess of the largest exceptional-window cap above $a$, or zero if there is none. Set $a_d=\min(a-1,2(21-d))$. Let $D_E$ be the sum over the end corrections at lags $11,\ldots,20$, weighted by endpoint multiplicities. Subtract $a_d$ when a pair meets the known blocks, and for pairs wholly in the end replace $a_d$ by the mass of eligible centers outside the exact boundary sites. Then the bound for slope $s$ is

$$
sK\le s(K_0+Na)+\binom{s}{2}N+\sum_{d=11}^{20}(4-F_0(d))a_d
+\sum_E\max\left(s(R_E+2U_E)-\binom{s}{2}m_E+D_E\right).
$$

- If both gaps have length at least 40, maximize the four end scores independently. Each end is enumerated over ternary fillings, with the binary lower bounds, the long correlation tests, the appropriate local caps, and the cross-correlation test against the other known block. Sum the known near totals, the exterior rank contribution and the corrections for pairs meeting the two blocks or lying entirely in an end. Drop other pairs that cross between complementary lines from the center count.
- If one gap has length $10,\ldots,39$, enumerate both orientations and fill the short gap between the two known blocks. This hull contributes its exact near total and consumes its long correlation counts. Maximize two separate end scores on the longer complementary line. In the residual-block calculation, a window in the short hull starting at or after site 41 is far from the original mass-eight anchor, and one starting at or after 61 is far from the whole first block. Use the caps seven and $h$ there, taking the third cap when it is far from both blocks.

In the residual calculation with two long gaps, the slope-three estimate also distinguishes whether any of the four exact ten-site strips is occupied. If at least one is occupied, maximize with that condition on one strip at a time and take the largest sum. If all four are empty, each end contributes at most zero to the slope-three sum. The first occupied site of a nonempty complementary line is then an interior center with a one-sided neighborhood. Its full neighborhood fits into eleven sites so it costs no intercept, saving three in the slope-three numerator. Take the larger of the bounds for the occupied and empty cases.

Short-gap subtrees can be bounded without completing every filling. For each possible new copy, bound its final neighborhood mass by the caps of the two eleven-site windows that meet at its site, less one for their shared copy. The sum of remaining singleton capacities also bounds the unknown part of this neighborhood. Use the smaller bound, add the twice-counted interaction with fixed sites, and deduct the exterior rank baseline, its slope intercept and the long-pair penalty against fixed sites. Dropping the remaining long-pair penalties and taking the largest positive gains within the remaining mass budget bounds the increase of the slope numerator. In the residual-block case the short gap carries at most 21 copies. At 22, its window cap seven would force at least $\binom{16}{2}=120$ long pairs, above the $112$ allowed in 39 sites. The complementary gap then has mass greater than 14 and length at least 628. Its exact boundary strips cannot contain all the mass, and no run can bridge them. A run meeting the interior has an interior endpoint with a one-sided neighborhood, saving three in the slope-three numerator.

The remaining long-gap equality branches require the binary overlap at lag ten. A distance-20 pair has a unique common center. If it is double, the two adjacent distance-ten pairs force both allowed binary overlaps, so both endpoints are single. Distinct doubled midpoints cannot share a forcing pair, since a shared pair would give a double endpoint. Thus at most one unit of pair weight can contribute a second midpoint copy. If $R_{20}=4-F_{\mathrm{fixed}}(20)$, replace the starting allowance $2R_{20}$ by $R_{20}+\min(1,R_{20})$. In the exact end corrections replace the distance-20 baseline two by one. The corrected pairs retain their exact center counts, and the extra allowance is charged only once.

The 21 blocks give $1943$ second-window branches across the tested caps. Before applying the short-gap run-end and long-gap midpoint corrections, one block with six second windows can reach the upper bound 532. Its positive and double masks are $1886388224$ and $538968064$, with the leftmost site the low bit. The six second words are binary and have masks $733,749,1243,1466,1498,1753$. The run-end correction closes their short-gap cases, and the midpoint correction lowers their long-gap bounds to 531. The full final integer check has largest bound $531<532$. This excludes the doubled period from the lag-$718$ observations. This exclusion uses the plateau observations at lags $364$ through $718$, so it does not apply to the original window, which is observed only through lag $363$. Among all words realizing the original window, the smallest least period lies between $2P$ and $21P$. Whether it is smaller than $21P$, that is, whether some word of length $rP$ with $2\le r\le20$ realizes the window, remains open. [Exact enumeration and reproduction commands](https://github.com/the-omega-institute/trureturing-experiments/blob/36b222b0dfa468567fb5f6ab9e760033ce8afca6/experiments/omega-waist-lag-718/README.md)

## Twelve-site windows exclude length 1458 at lag 717 {#sec-waist-lag-717-folded-rank}

**ARGUED.** The mismatch fractions $2U_j/729$, with $U_j=14\min(j,1)+2\min(j,7)$, exclude every length-$1458$ binary word observed through lag $717$.

Suppose a word realizes these observations. Complement it to weight $56\le w\le729$ and put $w=56+c$. The observed half-count at length $1458$ is $2U_j$. Filling the 23 unobserved lags with the plateau half-count $56$ gives a sum of $56\cdot1458-224$. The actual sum is $w(1458-w)$, and each missing half-count is between zero and $w$. Thus
$$
 -1288\le c(1346-c)-2912\le 23c .
$$
The first inequality excludes $c=0,1$. The function $c(1323-c)-2912$ is concave and positive at both endpoints of $[3,673]$, so the second inequality excludes that interval. Hence $w=58$.

Fold the two halves to occupancies $n_i=x_i+x_{i+729}$ on the $729$-cycle. Their cyclic correlation is $F(d)=A(d)+A(729-d)$, where $A$ counts binary overlaps and $F(d)=\sum_{i\bmod729}n_i n_{i+d}$. At distances $12\le d\le364$, both terms are observed and equal two. The ordered near-pair total, including self-pairs, is therefore
$$
 K=\sum_{d=-11}^{11}F(d)=58^2-706\cdot4=540.
$$
Write $M$ for the maximum mass of a twelve-site window. We count both copies at doubled sites. In a linear window, occupancies $u,v$ at distance $d$ force at least $(u+v-2)_+$ same-layer overlaps. These bounds at $d=1,\ldots,11$ leave only $M\le16$ in the census of all $3^{12}$ windows. A reflection reverses the sites without affecting any of these tests.

### The case $M\le7$

Order the copies around the cycle and cut at gaps greater than eleven. There is a cut since $729>11\cdot58$. In a run, each copy outside the last twelve sites produces a distinct pair at distance $12,\ldots,22$ by taking its first later copy more than eleven sites away. The immediately preceding distance is at most eleven and the run step is at most eleven. If there are $r$ runs, there are at least $58-7r$ such pairs. The long correlation gives at most $44$, so $r\ge2$.

For a center copy let $q$ be its radius-eleven neighborhood mass, including the center, and let $t$ count the pairs in that neighborhood at distances $12,\ldots,22$. In neighborhood rank order, copies at rank difference at least seven have distance at least twelve. Consequently $t\ge e(e+1)/2$, where $e=(q-7)_+$, and $t+24-3q\ge0$. At the two extreme copies in a run of at least four, $q\le7$, so each contributes slack at least three. At the next copies, $q\le8$, which contributes at least one each. Shorter runs also contribute at least eight. Thus the sum of the slacks is at least $16$.

For a pair at distance $d$, its common centers together with one occupied endpoint fit in twelve sites. Their mass is at most $\min(6,2(23-d))$. The sum of the $t$'s is therefore at most $4\sum_{d=12}^{22}\min(6,2(23-d))=240$. At $d=22$ there is one possible midpoint. A doubled midpoint uses both binary overlaps allowed at lag eleven, since the two pairs from the midpoint to the endpoints each force one. The endpoints must both be single. Distinct doubled midpoints cannot share a forcing pair because one of the two endpoints of that pair would then be doubled. At most one of the four units of distance-22 pair weight can gain a second midpoint copy, reducing the bound by three to $237$. Hence $3K\le24\cdot58+237-16=1613$. The ordered mass $K$ is even because off-diagonal pairs occur in opposite orders and $\sum_i n_i^2\equiv\sum_i n_i=58\pmod 2$. Thus $K\le536$.

### Binary overlap tests for separated windows

Choose an anchor attaining $M$. Choose a cut outside the fixed windows and put the smaller start first when comparing a pair. If the windows have eleven or more intervening sites in both directions, their 23 alignment offsets give positive displacements in $[12,717]$. The opposite-layer displacement is accounted for by reflection at $729$. At each of the 23 offsets let $f$ be the folded product sum and let $s$ be the signed sum of aligned singleton pairs. The signs specify which layer carries a singleton. The same-layer and opposite-layer overlap sums are $(f+s)/2$ and $(f-s)/2$, and both must be at most two. For several disjoint windows use one assignment to their singletons and a common internal budget $30-4\min(d,7)$ at each short lag $d$.

For $M=8$, two such mass-eight windows are impossible by the following finite check. Of the $27{,}668$ locally admissible mass-eight words, $3{,}444$ unordered pairs pass every folded cross test and $2{,}090$ also pass the common binary tests. Identical words are excluded by their aligned sum of squares. The two-block bounds with radius eleven leave $40$ pairs, each with third-window cap seven. Common binary lifts eliminate all mass-seven third words for $26$ of them. For each of the remaining $14$, there is exactly one such word. Two occurrences of this word at start distance at least twelve would contribute its aligned sum of squares to a long correlation, which exceeds four. All starts thus lie within eleven of one another, so the corresponding windows fit in 23 sites. This span has mass at most sixteen, since mass seventeen would force at least $9\cdot10/2=45$ long pairs and only $4(23-12)=44$ are available. In the rank bound, use baseline six and charge the span mass once. The center-pair budget still uses cap seven. The final bounds for the 40 pairs are $520$ for two long gaps and $539$ for a short gap. Consequently, in every $M=8$ case the greatest attained mass of a window separated from the anchor is at most seven.

### The width-twelve rank calculation

At an exterior center $i$, let $q_i$ count copies in its radius-eleven neighborhood, let $r_i$ be the largest mass of a twelve-site subwindow there, and let $t_i$ count the pairs in that neighborhood at distances $12,\ldots,22$. Pairs in neighborhood order whose ranks differ by at least $r_i$ have distance at least twelve. Hence, for $s=1,\ldots,4$,
$$
s q_i\le s r_i+\binom{s}{2}+t_i .
$$
The difference between the triangular bound $e(e+1)/2$ with $e=(q_i-r_i)_+$ and $se-\binom{s}{2}$ is $(e-s)(e-s+1)/2$, which is nonnegative for integer $e$.

For one anchor, enumerate the eleven-site margin on each side and the next eleven sites. A width-twelve word allowed to start at distance $d$ from the anchor must pass every cross overlap that lies in the long-lag range. This gives the cap for each outward start by maximizing over the locally allowed words. Reject a partial extension when a known window exceeds its cap, a measured overlap is already exceeded, or the bound on $K$ is below 540. All occupancy and pair counts are nonnegative, so these cuts preserve every possible extension. Join the two sides to form a 56-site block and test common lifts before applying the full-block far cap. The first and last 22 sites of its complement each fit in two windows separated from the original anchor. Thus the four end windows can account for at most four times the anchor's far cap in the adjustment from the anchor cap to the full-block cap.

For two known blocks separated by at least eleven sites on both sides, the near pairs of exterior sites lie entirely in one of the two complementary gaps. When both gaps have length at least 44, their four 22-site ends are disjoint. Count the first eleven center sites at each end exactly, and for the next eleven sites use the greatest possible mass over the nearby twelve-site windows containing the center. The other centers use the far cap. Near pairs with a known block carry weight two. For a long pair at distance $d=12,\ldots,22$, common interior centers fit in a twelve-site window with one endpoint. If the third-window cap is $f$, their mass is at most $\min(f-1,2(23-d))$, except for pairs with both endpoints in an end. Start with that weight on the remaining budget at distance $d$, subtract it for each consumed pair incident to a known block, and replace the weight for a pair wholly in an end by its exact eligible center mass. The resulting rank and center corrections add over the four ends, so independently maximizing the end contributions gives an upper bound.

When one gap has length 11 through 43, enumerate its fillings in both orientations. Those sites and both known blocks form a hull, whose near pairs and long-lag budget contributions are exact. Maximize only the two end corrections of the other gap. For a prefix of a short-gap filling, each future copy sees a neighborhood bounded by both the sum of available site capacities and the caps of the two twelve-site windows meeting at its site, less one for the shared copy. Subtract fixed neighborhood mass before bounding the unknown part. Add twice the fixed interaction and subtract the displaced baseline, the slope intercept, and the known long-pair penalties. Keeping the largest positive rewards within the unassigned mass budget and dropping penalties between unassigned copies gives an upper bound on the prefix. Each slope divides its integer numerator with rounding down. We take the smallest of the four slope bounds within each placement case and the larger bound across placement cases.

The baseline for exterior mass and the cap for common centers can differ. Suppose no two distinct admissible far words of attained mass seven can occur with starts at least 23 apart, under one assignment to the known blocks and both far words. Two copies of an identical far word are also impossible at such a separation because their aligned product exceeds four. Thus their pairwise circular distances are at most 22. Unwrap the starts about one of them in $[-22,22]$. The extreme separation is at most 44, so it equals circular distance and is at most 22. The starts are in one gap because two eligible starts in different gaps are separated by a known block and its two margins. Test both orders of the extreme words. If their separation $d<12$, overlap fixes the entire intervening word. For $12\le d\le22$ the union and its unassigned sites contribute at most $14+2(d-12)$ copies, and a span of mass $7+e$ forces $e(e+1)/2\le4d$. The smaller bound is used. If the resulting span has mass $b$, every exterior center outside the ends whose rank bound exceeds six belongs to that span. Charging $b$ once permits a baseline of six while the common-center cap remains seven.

Two corrections close branches at the threshold. For the long-gap bound, only the midpoint can center a distance-22 pair. At most one unit of the remaining pair weight can have a doubled midpoint. If the fixed pairs consume $F_0(22)$ units of the lag-22 budget and $R=4-F_0(22)$, use $R+\min(1,R)$ in place of $2R$, and restore the exact contributions for pairs already corrected in an end. For slope three with equal baseline and cap, either at least one first eleven-site strip is nonempty, in which case maximize with that strip constrained, or all four are empty and their end adjustments are nonpositive. In the latter case the first occupied site of a nonempty gap lies past the exact strip. Its one-sided neighborhood fits in twelve sites, saving the intercept three.

For a short gap of length at most 43, a width-twelve cap $c$ bounds its mass by $c+15$. Sixteen excess copies would force $136$ long pairs, but there are at most $4(43-12)=124$. If the remaining mass on the other line exceeds the two end capacities, some run meets its interior. No run can bridge both ends, since at most 49 copies and steps at most eleven cover less than the intervening span, which is at least 596 sites even for a 56-site known block. An interior endpoint of that run sees a one-sided neighborhood, saving three in the slope-three numerator. All these corrections preserve an equality candidate until the computed integer upper bound is strictly below 540.

### Maximum window mass eight

Enumerate words in increasing ternary code, with the leftmost digit least significant. Represent each word by the pair of bit masks for positive and doubled sites. Retain a word if its mask pair is lexicographically at most that of its reflection. For mass eight, the 27,668 local words give 13,876 reflection representatives. The following intervals use one-based indices in that order.

The single-anchor scan stops at the first representative with a partial configuration whose upper bound can reach $540$. For that anchor, the separated-window result gives two exhaustive cases. When all separated windows have mass at most six, repeat the anchor calculation with cap six. Otherwise fix a separated window attaining seven and enumerate its possible words. For each choice apply the two-gap calculation with a common binary assignment to both known windows and any candidate third window. Any branch still reaching $540$ is tested using the span bound above. Resume scanning at the next representative only after both cases for the current one have upper bounds below $540$.

| Interval | Representatives | Representatives tested by the two cases |
| --- | ---: | ---: |
| 1–1723 | 1723 | 11 |
| 1724–4329 | 2606 | 15 |
| 4330–5000 | 671 | 6 |
| 5001–7430 | 2430 | 23 |
| 7431–8500 | 1070 | 14 |
| 8501–8629 | 129 | 5 |
| 8630–10000 | 1371 | 28 |
| 10001–11603 | 1603 | 18 |
| 11604–12000 | 397 | 3 |
| 12001–12434 | 434 | 1 |
| 12435–13876 | 1442 | 52 |

The interval and single-representative checks cover every index exactly once. The two-case computations cover 176 representatives, with largest final bound $539$. The other 13,700 representatives finish in the single-anchor scan without reaching $540$.

### Maximum window mass nine

The census of locally admissible words of mass nine gives $40{,}280$ words. Odd mass prevents a reflection-fixed word, leaving $20{,}140$ representatives. The ordinary rank computation excludes $20{,}132$ of these. Among cases that reached the final split test, the reported bounds are at most $531$. The remaining eight are handled individually. For representative $1262$, common lifts cap the far windows at seven and put the windows of mass seven in a span of mass at most eight. The largest bound at its final split test is $472$. For each of the other seven, two translates of the occupied anchor mask cover the twelve-site window. Each contributes at most four to an actual separated window, so its attained mass is at most eight. Test far mass at most six and the attained cases seven and eight separately.

| Representative | Occupied mask | Covering shifts | At most six | Seven | Eight |
| --- | --- | --- | ---: | ---: | ---: |
| 1570 | 511 | $0,3$ | 536 | 539 | 512 |
| 3602 | 767 | $0,4$ | 536 | 539 | 516 |
| 4721 | 1021 | $-2,2$ | 536 | 539 | 501 |
| 4722 | 1022 | $-1,3$ | 536 | 539 | 505 |
| 9052 | 1531 | $0,1$ | 536 | 539 | 485 |
| 9055 | 1534 | $-1,3$ | 536 | 539 | 512 |
| 10363 | 1789 | $0,1$ | 536 | 539 | 481 |

All seven masks have zero doubled sites. The attained cases enumerate $631$ second windows of mass seven and $21$ of mass eight. For mass eight the compatible words fit in a span of mass eight, so an actual second window exhausts the span and the third cap can be reduced before testing common lifts. All reported bounds preserve the required value $540$ through every intermediate filter and exclude it in the final integer test.

### Maximum window masses ten to sixteen

At mass ten there are 24,680 reflection representatives. For indices 1–19,499 the rank scan leaves 44 distinct blocks. Joint binary lifts and the span refinement exclude all 44, with maximum $536$ in that refinement. The continuation covers 19,500–22,000 and 22,001–24,680, with no surviving blocks and final split maxima $499$ and $495$.

For the higher masses the single-anchor enumeration covers the following full reflection censuses. The third column reports the largest bound among blocks passed to the split test. At mass sixteen every block closes before that test. The largest bound at the preceding distant-window refinement is $521$.

| Maximum window mass | Representatives | Maximum at split test | Surviving blocks |
| ---: | ---: | ---: | ---: |
| 11 | 24,796 | 512 | 0 |
| 12 | 20,142 | 506 | 0 |
| 13 | 12,663 | 510 | 0 |
| 14 | 5,928 | 533 | 0 |
| 15 | 1,837 | 533 | 0 |
| 16 | 310 | No blocks reached this test | 0 |

The small-mass inequality and all finite cases give $K\le539$, contradicting $K=540$. This exclusion uses the plateau observations at lags $364$ through $717$, so it does not apply to the original window, which is observed only through lag $363$. Among all words realizing the original window, the smallest least period lies between $2P$ and $21P$. Whether it is smaller than $21P$, that is, whether some word of length $rP$ with $2\le r\le20$ realizes the window, remains open. [Exact enumeration and reproduction commands](https://github.com/the-omega-institute/trureturing-experiments/blob/ff81719fab19059d592021b8115f7a737a84b059/experiments/omega-waist-lag-717/README.md)

## Period constructions on the original observation window {#sec-waist-prime-power-period-witnesses}

**ARGUED.** Return to $0\le j\le363$ and put $m=363$. The tables give the finite data certifying least periods $21P$, $26P$, $28P$, $30P$, $31P$, $32P$ and $rP$ for every integer $r\ge35$.

For a component of width $k\in\{1,7\}$, set $h=\lceil m/k\rceil$ and $D=p+1$. In $\mathbb F_p[u]/(u^2-d)$ take $G=1+gu$ and use the constant coefficient of $G^{e(t+i)}$ as the label of position $i$, for $0\le i<p^2-1$. Mark a one when the label belongs to $S$. In each row $d$ is a nonsquare, $G$ generates the multiplicative group, and $\gcd(e,p^2-1)=1$. The first $h$ labels avoid $S$. Set $a=|S|$. If $D\nmid j$, the two label functionals separated by $j$ are linearly independent, since dependence would force $G^{ej}\in\mathbb F_p^\times$. Enumerating nonzero field elements omits only the equal-label pair $(0,0)$. The half-count at an ordinary positive lag is therefore $a(p-a)$. At $j=sD$, the second label is the first multiplied by $(G^D)^{es}$. For $1\le s\le\lfloor h/D\rfloor$, the displayed $S$ is disjoint from its image under this multiplication, so the half-count is $pa$.

Append a correction word with ones at $h+Db$ for $b\in B$, ending at its last one. At ordinary positive lags its overlap is zero. At exceptional lag $sD$ its overlap is $|B\cap(B-s)|=a^2$. Both pieces start with $h$ zeros, so comparisons across joins at the observed lags meet zeros and the half-counts add. The joined base word therefore has constant half-count $c=a(p-a)+|B|$ at every positive observed lag. After repeating each bit $k$ times, the half-count at $j=qk+b$ is the sum of the original half-counts at $q,q+1$ weighted by $k-b,b$, so it equals $c\min(j,k)$. Cap each cyclic zero gap at $m$ and start at a gap of length $m$. This preserves all observed half-counts because a forward one-to-one distance crossing a shortened gap still exceeds $m$.

Intervals in the table include both endpoints. To check that $G$ is a generator, compute $G^{(p^2-1)/\ell}\ne1$ for each distinct prime factor $\ell$ of $p^2-1$. The constant coefficients obey $b_0=b_1=1$, $b_{i+2}=2b_{i+1}+(dg^2-1)b_i\bmod p$. For the capped length $L$, sum $1+\min(z,m)$ over all cyclic zero gaps $z$ between successive ones in the stretched word. A coefficient-one component uses $0^m1^k$ directly and has length $m+k$.

| Width $k$ | Coefficient $c$ | $p,d,g,e,t$ | $S$ | $B$ | Capped length $L$ |
|---:|---:|---|---|---|---:|
| 1 | 56 | 53, 2, 4, 115, 0 | 18 | 0, 1, 4, 6 | 3431 |
| 1 | 63 | 59, 2, 3, 1, 0 | 49 | 0, 3, 4, 9, 11 | 4455 |
| 1 | 70 | 61, 2, 2, 7, 21 | 45 | 0–1, 7, 9, 15, 18, 24, 28, 34, 39 | 6457 |
| 1 | 76 | 67, 2, 3, 19, 0 | 52 | 0–1, 7, 9, 15, 18, 24, 28, 34, 39 | 7275 |
| 1 | 152 | 73, 5, 3, 125, 52 | 40, 58 | 0–4, 6, 11, 14, 18, 22 | 7312 |
| 1 | 243 | 79, 3, 1, 913, 0 | 9, 30, 68 | 0–9, 11, 16, 19, 23, 27 | 8703 |
| 1 | 294 | 97, 5, 6, 235, 26 | 31, 33, 37 | 0, 2–10, 12, 13 | 10922 |
| 1 | 362 | 89, 3, 8, 647, 26 | 1, 38, 67, 86 | 0–16, 18, 23, 26, 30, 34 | 11248 |
| 1 | 392 | 97, 5, 6, 103, 48 | 24, 65, 67, 88 | 0–16, 18, 22, 25 | 12192 |
| 1 | 416 | 103, 3, 1, 1, 63 | 2, 29, 58, 79 | 0–16, 18, 22, 25 | 13502 |
| 1 | 432 | 107, 2, 13, 5, 0 | 8, 52, 65, 75 | 0–16, 18, 22, 25 | 14429 |
| 1 | 489 | 97, 5, 6, 275, 18 | 5, 13, 22, 40, 89 | 0–25, 27, 31, 34 | 13061 |
| 1 | 509 | 101, 2, 8, 11, 49 | 28, 38, 72, 75, 89 | 0–25, 27, 31, 34 | 13986 |
| 1 | 519 | 103, 3, 1, 109, 42 | 16, 32, 73, 82, 85 | 0–25, 27, 31, 34 | 14452 |
| 1 | 539 | 107, 2, 13, 5, 21 | 65, 71, 75, 85, 104 | 0–25, 27, 31, 34 | 15397 |
| 1 | 569 | 113, 3, 4, 53, 0 | 20, 61, 75, 83, 96 | 0–25, 27, 31, 34 | 16879 |
| 1 | 622 | 103, 3, 1, 355, 25 | 15, 45, 59, 60, 79, 101 | 0–36, 38, 42, 45 | 15592 |
| 1 | 764 | 127, 3, 2, 1, 28 | 12, 23, 30, 48, 62, 104 | 0–36, 38 | 21336 |
| 7 | 15 | 13, 2, 2, 1, 6 | 11 | 0, 2, 3 | 1811 |
| 7 | 16 | 13, 2, 2, 1, 6 | 11 | 0, 1, 4, 6 | 2105 |
| 7 | 18 | 13, 2, 2, 1, 7 | 11 | 0–1, 5, 7, 11, 14 | 2845 |
| 7 | 19 | 17, 3, 2, 5, 0 | 3 | 0–1, 3 | 2714 |
| 7 | 21 | 19, 2, 9, 1, 35 | 8 | 0–1, 3 | 3309 |
| 7 | 40 | 19, 2, 9, 7, 105 | 1, 4 | 0–4, 6 | 3729 |
| 7 | 42 | 19, 2, 9, 7, 5 | 2, 10 | 0–2, 4–5, 7–8, 10 | 4289 |
| 7 | 48 | 23, 5, 1, 1, 0 | 11, 12 | 0–4, 6 | 4820 |
| 7 | 71 | 23, 5, 1, 1, 21 | 2, 7, 12 | 0–9, 11 | 5906 |
| 7 | 88 | 29, 2, 4, 1, 0 | 23, 25, 26 | 0–9 | 8027 |

| Multiplier $r$ | Width-one coefficients | Width-seven coefficients | Final zeros |
|---:|---|---|---:|
| 21 | 294 | 42 | 98 |
| 26 | 2 × 1, 362 | 4 × 1, 48 | 678 |
| 28 | 392 | 8 × 1, 48 | 440 |
| 30 | 4 × 1, 416 | 1, 19, 40 | 99 |
| 31 | 2 × 1, 432 | 1, 21, 40 | 34 |
| 32 | 392, 56 | 48, 16 | 780 |
| 35 | 1, 489 | 1, 21, 48 | 3591 |
| 36 | 15 × 1, 489 | 1, 71 | 1447 |
| 37 | 9 × 1, 509 | 3 × 1, 71 | 2695 |
| 38 | 13 × 1, 519 | 5 × 1, 71 | 762 |
| 39 | 7 × 1, 539 | 7 × 1, 71 | 1990 |
| 40 | 1, 70, 489 | 2 × 40 | 1820 |
| 41 | 5 × 1, 569 | 2 × 1, 2 × 40 | 2992 |
| 43 | 539, 63 | 71, 15 | 3778 |
| 44 | 1, 76, 539 | 88 | 1013 |
| 45 | 8 × 1, 622 | 19, 71 | 5681 |
| 46 | 3 × 1, 152, 489 | 21, 71 | 2854 |
| 48 | 1, 152, 519 | 2 × 48 | 3224 |
| 50 | 2 × 1, 76, 622 | 1, 19, 2 × 40 | 2313 |
| 53 | 10 × 1, 243, 489 | 18, 88 | 2361 |
| 55 | 6 × 1, 764 | 1, 2 × 19, 71 | 4871 |

In each row the width-one coefficients sum to $14r$ and the width-seven coefficients sum to $2r$. Join the components represented by the coefficients and put the tabulated padding at the final join. Each join already has a zero run of length $m$, so the half-counts add to $rU_j$ and the padded length is $rP$. The positive padding at one join makes its cyclic zero run uniquely longest. A period shift must fix the start of that run, so the least period is $rP$.

To add two certified multipliers, join their unpadded components and put the sum of their later padding at the final join. This retains the unique longest zero run. The direct rows together with $42=21+21$, $47=21+26$, $49=21+28$, $51=21+30$, $52=21+31$, and $54=26+28$ cover $35,\ldots,55$. These are $21$ consecutive multipliers. Adding $21$ repeatedly gives every $r\ge35$. Among all words realizing the original window, the smallest least period lies between $2P$ and $21P$. If a word of length $2P$ realizes the window, then after complementing it so that its weight is at most $P$, the weight is $58$ or $59$ ([range of weights](https://github.com/the-omega-institute/trureturing-experiments/blob/c81379b4c9d76ff545d320afa68996d14ca510f2/experiments/ch39-omega-research/replay/waist-original-window-word-weights.md)). Weight $58$ is excluded: split the ones into blocks with gaps at most $6$; two occurrences of the same three-point shape at a distance between $7$ and $363$ would make the autocorrelation at that lag at least $3$, and the resulting integer program over block types has no solution ([proof](https://github.com/the-omega-institute/trureturing-experiments/blob/c81379b4c9d76ff545d320afa68996d14ca510f2/experiments/ch39-omega-research/replay/waist-original-window-length-1458.md) · [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/c81379b4c9d76ff545d320afa68996d14ca510f2/experiments/ch39-omega-research/replay/waist-original-window-length-1458.py)). Weight $59$ is undecided; one subcase is excluded: a realizing word of length $2P$ and weight $59$, if it exists, has at least $5$ ones in some $7$ consecutive positions ([proof](https://github.com/the-omega-institute/trureturing-experiments/blob/965bc38e93abbb5cd943d7cb812b256d13ed7853/experiments/ch39-omega-research/replay/waist-original-window-length-1458-weight-59.md) · [replay program](https://github.com/the-omega-institute/trureturing-experiments/blob/965bc38e93abbb5cd943d7cb812b256d13ed7853/experiments/ch39-omega-research/replay/waist-original-window-length-1458-weight-59.py)). Whether the smallest least period is smaller than $21P$, that is, whether some word of length $rP$ with $2\le r\le20$ realizes the window, remains open.
