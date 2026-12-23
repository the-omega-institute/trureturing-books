# Static Angle Detectors and Prime-Direction Loss

## Sharp loss of six prime directions

In the [registered static-waist model](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport), the angles are $\phi_s=\delta(2s-63)$ and the signed inputs are $\sigma_j(s)=1-2e_j(s)$. One common stochastic detector reports within $\eta$ of each true angle. The least radii for losing at least one through six independent directions are respectively $\delta,2\delta,5\delta,9\delta,18\delta,48\delta$. In particular the largest erasure dimension at $17\delta$ is four. These thresholds describe the six-dimensional bit space. The Landau vector of the actual prime combination is the specific direction studied in the linked calibration section.

The bounds below each power of two follow by taking the first nonzero site of the earliest nonzero block in the high-bit subspace. The calibration section proves the three boundary obstructions at $4\delta,8\delta,16\delta$. Its three-cell constructions also attain loss dimensions one, two and three by radii $\delta,2\delta,5\delta$. The linked calibration tables attain dimensions four and five at $9\delta$ and $18\delta$. The signed sum of the two highest bits gives the lower bound at $48\delta$, where the reflected four-point grouping cancels every bit.

## The obstruction at radius seventeen

If one angle $y$ can arise from both $s$ and $t$, then $2\delta|s-t|\le|\phi_s-y|+|\phi_t-y|\le34\delta$. The possible source indices fit in a window $[a,a+17]$ whose label $a$ is its left endpoint. Its midpoint angle $\delta(2a+17-63)$ lies within $17\delta$ of all sources in that window. For a measurable assignment use $a=\min(46,\min S(y))$, where $S(y)$ is the set of compatible sources. Each membership test uses a closed interval. The set with $S(y)=\varnothing$ has zero probability under every source law and can be assigned to row zero. The entry $A_{a,s}$ is the probability assigned by source $s$ to row $a$, so each column sums to one. Average this matrix with its reflection. Both operations preserve every zero response on the odd bit signs. The highest-bit response survives on the output of source zero. With rank one, the signed row line therefore has a unique normalization $(u_0,\ldots,u_4,1)$. Use all entries in rows $0$ through $22$ together with entries in row $23$ whose source is below $32$. Each column pair $\{s,63-s\}$ has total selected weight one by reflection and column stochasticity.

For $c\in\{1,\ldots,23\}$, sum rows $a<c$. Sources below $c$ contribute fully and only the next $17$ can contribute in part. The high-bit response $H_c$ is at least $\min(c,15)$. Define $t_c=1/H_c$ and let $w_{c,r}$ be the fraction contributed by source $c+r$, divided by $H_c$. Then $0\le w_{c,r}\le t_c\le1$. The normalized identities are
$$
t_c\sum_{s<c}\sigma_j(s)+\sum_{r=0}^{16}w_{c,r}\sigma_j(c+r)
=\begin{cases}u_j&j<5,\\1&j=5.\end{cases}
$$
The first cut gives $|u_j|\le1$ because all its sources have high sign $+1$.

The signed slope inequalities use the multipliers below. A triple $(c,j,\lambda)$ multiplies the equality whose left side is the normalized response minus $u_j$ for $j<5$, or the normalized response for $j=5$. Its right side is zero for $j<5$ and one for $j=5$. A triple $(c,r,\mu)$ multiplies $w_{c,r}-t_c\le0$. All $\mu\le0$. Subtract their combination from the indicated signed slope. Bound the residual coefficients using $u_j\in[-1,1]$ and $t_c,w_{c,r}\in[0,1]$. This gives the printed lower bound, so every rank-one line lies in the resulting rational box.

For a row interval $[a,b)$ and a bit $j$, the upper inequality has coefficient $\sigma_j(s)-\max_{u} u_j\sigma_5(s)$ on each eligible entry. The lower inequality has coefficient $-\sigma_j(s)+\min_{u}u_j\sigma_5(s)$. The extrema use the box just obtained. Both weighted sums are at most zero because of the rank-one identities. The final table combines them with nonnegative weights. For each complementary source pair take its smallest combined coefficient among all allowed selected entries, including zero on any entry outside the listed intervals. The sum of these 32 minima exceeds $3/40$. Any column-stochastic matrix would thus make the combination positive, which contradicts the required inequalities. Hence the rank is at least two, and the radius-nine construction attains it.

For compactness the cut precedes the pairs (index, multiplier) that share it.

| Signed slope | Lower bound | Equality multipliers $(c,j,\lambda)$ | Inequality multipliers $(c,r,\mu)$ |
| --- | ---: | --- | --- |
| $u_0$ | `-3/64` | `3 (0,-11/69), (2,-22/69), (3,-22/69), (4,-11/23), (5,22/69) · 16 (0,-58/69), (2,22/69), (3,80/69), (4,-57/184), (5,-57/184) · 23 (3,-58/69), (4,145/184), (5,-29/552)` | `3 (9,-22/69), (10,-44/69), (11,-22/69), (12,-44/69), (14,-22/69), (16,-22/69) · 16 (0,-44/69), (1,-160/69), (2,-44/69), (3,-160/69), (5,-116/69), (7,-116/69), (16,-44/69)` |
| $-u_0$ | `-17/128` | `3 (2,-40/69), (3,-10/23), (4,-40/69), (5,10/23) · 16 (2,40/69), (3,40/69), (4,-25/138), (5,-25/138) · 17 (0,1), (3,1), (4,-5/16), (5,-5/16) · 23 (3,-79/69), (4,395/368), (5,-79/1104)` | `3 (9,-20/23), (10,-20/23), (11,-20/23), (12,-20/23) · 16 (0,-80/69), (1,-80/69), (2,-80/69), (3,-80/69), (16,-80/69) · 17 (1,-2), (3,-2), (5,-2), (15,-2)` |
| $u_1$ | `-5/128` | `2 (1,-33/160), (2,-33/160), (3,-33/160), (4,-77/160), (5,11/40) · 16 (2,33/160), (3,33/160), (4,-33/512), (5,-33/512) · 17 (1,-127/160), (3,127/160), (4,-127/640), (5,-127/640) · 23 (3,-127/160), (4,381/512), (5,-127/2560)` | `2 (12,-33/80), (13,-33/80), (14,-11/80), (15,-11/80), (16,-11/20) · 16 (0,-33/80), (1,-33/80), (2,-33/80), (3,-33/80), (16,-33/80) · 17 (1,-127/80), (2,-127/80), (5,-127/80), (6,-127/80)` |
| $-u_1$ | `-17/128` | `4 (2,-8/23), (3,-10/23), (4,-10/23), (5,8/23) · 16 (1,1), (2,8/23), (3,31/23), (4,-155/368), (5,-155/368) · 23 (3,-21/23), (4,315/368), (5,-21/368)` | `4 (8,-16/23), (9,-16/23), (10,-16/23), (11,-16/23), (16,-16/23) · 16 (0,-62/23), (1,-62/23), (2,-16/23), (3,-16/23), (4,-2), (5,-2), (16,-62/23)` |
| $u_2$ | `9/128` | `3 (2,-1), (3,-3/4), (4,-1), (5,3/4) · 15 (3,1635/1348), (4,763/1348), (5,-218/337) · 23 (3,-156/337), (4,585/1348), (5,-39/1348)` | `3 (9,-3/2), (10,-3/2), (11,-3/2), (12,-3/2)` |
| $-u_2$ | `-17/128` | `4 (2,-8/23), (3,-10/23), (4,-10/23), (5,8/23) · 16 (2,31/23), (3,31/23), (4,-155/368), (5,-155/368) · 23 (3,-21/23), (4,315/368), (5,-21/368)` | `4 (8,-16/23), (9,-16/23), (10,-16/23), (11,-16/23), (16,-16/23) · 16 (0,-62/23), (1,-62/23), (2,-62/23), (3,-62/23), (16,-62/23)` |
| $u_3$ | `77/256` | `4 (2,-12/23), (3,-15/23), (4,-15/23), (5,12/23) · 16 (2,12/23), (3,12/23), (4,-15/92), (5,-15/92) · 23 (3,-20/23), (4,75/92), (5,-5/92)` | `4 (8,-24/23), (9,-24/23), (10,-24/23), (11,-24/23), (16,-24/23) · 16 (0,-24/23), (1,-24/23), (2,-24/23), (3,-24/23), (16,-24/23)` |
| $-u_3$ | `-89/256` | `3 (2,-16/49), (3,-12/49), (4,-16/49), (5,12/49) · 15 (3,45/49), (4,3/7), (5,-24/49) · 16 (2,16/49), (3,16/49), (4,-5/49), (5,-5/49)` | `3 (9,-24/49), (10,-24/49), (11,-24/49), (12,-24/49) · 16 (0,-32/49), (1,-32/49), (2,-32/49), (3,-32/49), (16,-32/49)` |
| $u_4$ | `25/64` | `3 (2,-64/69), (3,-16/23), (4,-64/69), (5,16/23) · 16 (2,64/69), (3,64/69), (4,-20/69), (5,-20/69) · 23 (3,-16/69), (4,5/23), (5,-1/69)` | `3 (9,-32/23), (10,-32/23), (11,-32/23), (12,-32/23) · 16 (0,-128/69), (1,-128/69), (2,-128/69), (3,-128/69), (16,-128/69)` |
| $-u_4$ | `-109/256` | `15 (3,240/337), (4,112/337), (5,-128/337) · 23 (3,-240/337), (4,225/337), (5,-15/337)` | `0` |

| Row interval | Bit | Side | Weight |
| ---: | ---: | --- | ---: |
| `[0,3)` | 2 | upper | `15421/526320` |
| `[0,3)` | 4 | upper | `54387/940918` |
| `[0,4)` | 2 | upper | `12235/653499` |
| `[0,4)` | 3 | upper | `12235/653499` |
| `[0,4)` | 4 | upper | `50398/810871` |
| `[0,8)` | 4 | upper | `12235/653499` |
| `[4,5)` | 2 | lower | `71716/996983` |
| `[4,5)` | 3 | lower | `71716/996983` |
| `[5,6)` | 2 | lower | `71716/996983` |
| `[5,6)` | 3 | lower | `71716/996983` |
| `[6,7)` | 2 | lower | `71716/996983` |
| `[6,7)` | 3 | lower | `71716/996983` |
| `[7,8)` | 2 | lower | `71716/996983` |
| `[7,8)` | 3 | lower | `71716/996983` |
| `[8,9)` | 3 | lower | `11935/316947` |
| `[8,9)` | 4 | lower | `13635/720139` |
| `[9,10)` | 3 | lower | `11935/316947` |
| `[9,10)` | 4 | lower | `13635/720139` |
| `[10,11)` | 3 | lower | `11935/316947` |
| `[10,11)` | 4 | lower | `13635/720139` |
| `[11,12)` | 0 | lower | `8018/856519` |
| `[11,12)` | 1 | lower | `8018/856519` |
| `[11,12)` | 3 | lower | `12235/612007` |
| `[11,12)` | 4 | lower | `10050/945397` |

## Optimal address order for the actual prime contrast

Let $f_s=\sum_{j=0}^5 \sigma_j(s)\log(p_j)/\sqrt{p_j}$ for $(p_0,\ldots,p_5)=(13,11,7,5,3,2)$. Reassign source address $s$ to angle index $\pi(s)$ with $\pi(63-s)=63-\pi(s)$. This keeps the complement action as angular reflection. The largest possible common-detector erasure threshold for this contrast over such reassignments is $49\delta$.

For an integer cut $p$ let $F(p)$ and $G(p)$ be the positive and negative masses of the first $p$ sites. Reflection gives $G(p)=M-F(64-p)$, where $M$ is the total positive mass. The full-transport prefix test at radius $R\delta$ is therefore $F(p)+F(64-p-R)\le M$ and the same inequality with $F$ replaced by $G$. Let $S(p)$ sum the $p$ largest positive masses, with zero and full-mass conventions outside its range. Both prefix functions are bounded by $S$. Put the positives in decreasing order in the left half and reflect their negatives into the right half. This choice attains $F=S$ simultaneously, so it maximizes the erasure threshold. Since the increments of $S$ are nonincreasing, the largest paired sum is attained at the balanced split of $64-R$. The certified weight intervals give $2S(8)-M>1.38$ at $R=48$ and $S(7)+S(8)-M<-0.38$ at $R=49$. The same strict margins persist for all sufficiently large cutoffs under the retained-zero Landau expansion.

The least threshold over these same registrations is $\delta$. On the left half place the positive magnitudes in increasing order and alternate signs, starting positive. Fill the other half by complement reflection. The signed cumulative mass $C(p)$ has the sign of the last included site on the left, with zero allowed, because each incoming magnitude is at least as large as its predecessor. Reflection gives $C(64-p)=C(p)$, so the sign rule holds throughout. Send signed mass $C(p)$ across the edge from $p-1$ to $p$. Every nonzero edge carries positive mass to a negative site, and the net outflow at $s$ is $C(s+1)-C(s)=f_s$. These adjacent matches give an exact erasure detector at $\delta$. The source intervals are disjoint below $\delta$. The sorted order persists for all sufficiently large cutoffs.

The possible thresholds for the limiting prime vector are exactly the 49 integer multiples $\delta,2\delta,\ldots,49\delta$. The replay starts at the alternating ascending order, moves each negative half-address to the center to flip its orientation, and sorts the resulting positive half in descending order by adjacent swaps. At each step it retains one candidate per radius. Swapping the largest and ninth-largest positive masses in the descending order supplies radius 48. For every retained registration the rational prefix test proves feasibility at its radius and infeasibility at the preceding one.

This ordering is available with the compiled waist actuator when its per-address registration is chosen before motion. Replace $W_s$ by $W_{\pi(s)}$ and register the original oriented literal frame in the physical frame obtained by $H_{\pi(s)}$. The unsigned slot magnitudes and latitudes determine all scalar clock histories, and the inverse slots still retrace the actual paths. The closed return tangent action is conjugated by the new register transport and has the same signed rotation in that frame. To feed the existing FRACTRAN controller, use one preliminary lookup with six fresh source primes $(59,61,67,71,73,79)$ and fresh phase tag $83$. If $C_s$ is the squarefree source product and $A_x$ is the ordinary A-bank product, use the 64 fractions $47A_{\pi(s)}/(83C_s)$ in decreasing number of set bits of $s$. Eligibility is subset containment at the initial integer. The first eligible fraction consumes the full source code and enters the original controller at phase $47$ with the new address and the untouched arm bit. The replay checks all 128 inputs. The lookup precedes the first physical arc. A stationary interval of common duration can include it in both observed clocks.
