# Midpoint Reports with a Limited Endpoint Label

[Orthogonal Gate Paths and Endpoint Readouts](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-midpoint-shared-law)

## How much approximate erasure can a fixed number of endpoint labels achieve? {#ou-native-midpoint-erasure-label-budget}

Use the eight native midpoint lines at equal tilt $0<t\le1/4$. The decoder receives the exact projective endpoint. A single reporting instrument sees the nominal midpoint and a deterministic label of the endpoint. Its emitted line has absolute overlap at least $m$ with the nominal line almost surely. For budget $b$ take the least worst-case total variation between the two orders, over maps with at most $b$ labels and report laws satisfying the bound. The worst case ranges over all common address preparations and is attained at a single address by convexity.

Write $r=m^2$ and $N=1+2t^2$. The thresholds are

$$
C_*=\frac{(1-t)^2}{2N},\qquad C_i=\frac{1-2t+3t^2}{2N},\qquad
L=\frac{1+t^2}{2N},\qquad H=\frac{1+3t^2}{2N}.
$$

| Squared overlap $r$ | $b=1$ | $b=2$ | $b=3$ | $b=4$ | $b\ge5$ or exact endpoint |
|---|---:|---:|---:|---:|---:|
| $[0,C_*]$ | $0$ | $0$ | $0$ | $0$ | $0$ |
| $(C_*,C_i]$ | $1/3$ | $1/3$ | $1/3$ | $1/3$ | $0$ |
| $(C_i,L]$ | $1/3$ | $1/3$ | $1/3$ | $1/3$ | $1/3$ |
| $(L,H]$ | $2/3$ | $3/5$ | $3/5$ | $1/2$ | $1/2$ |
| $(H,1]$ | $1$ | $1$ | $1$ | $1$ | $1$ |

With two or three labels, put the half turns together or split them into a pair and a singleton. Put the identity and third turns in the other class. With four labels, isolate each half turn and keep the identity with the third turns. With five labels, isolate the identity too. Each map can stay fixed as $r$ varies, with the report law chosen at the required overlap.

Number the eight midpoint vertices by the sign trigrams in lexicographic order with minus first. Their raw vectors in that order are

$$
(Z_{++},Y_{--},Y_{-+},Z_{+-},Y_{+-},Z_{--},Z_{-+},Y_{++}),\qquad
Z_{pq}=(pt,qt,1),\quad Y_{ps}=(pt,1,st),
$$

each of squared norm $N$. Number the endpoint classes $0,1,2$ for $[k],[j],[i]$, then $3,\ldots,10$ for the third turns in sign order, and $11$ for the identity. For trigrams $a,b$ of the two midpoint words, the endpoint has a quaternion representative proportional to $(1-a\cdot b,a+b+a\times b)$. Normalize the sign by choosing its first nonzero coordinate positive. This gives the following unordered nonloop comparisons.

| Endpoint | Edges |
|---|---|
| $[k]$ | $02,04,13,15,26,37,46,57$ |
| $[j]$ | $01,04,15,23,26,37,45,67$ |
| $[i]$ | $01,02,13,23,45,46,57,67$ |
| $3$ | $12,14,24$ |
| $4$ | $03,05,35$ |
| $5$ | $03,06,36$ |
| $6$ | $12,17,27$ |
| $7$ | $05,06,56$ |
| $8$ | $14,17,47$ |
| $9$ | $24,27,47$ |
| $10$ | $35,36,56$ |
| $11$ | $07,16,25,34$ |

A label takes the union of its endpoint graphs. A set $S$ of vertices is feasible if it admits a single report at the required overlap. For a fixed label, let $\mu=\sum_vK_v$ for the eight report laws and write $f_v=dK_v/d\mu$. Integrating the level sets $\{v:f_v(x)\ge u\}$ over $d\mu(x)\,du$ gives feasible-subset weights with $\sum_{S\ni v}w_S=1$. The common mass of two reports is $\sum_{S\supseteq\{v,w\}}w_S$. Conversely, put each weight at one common report for its feasible set to attain at least the specified common masses. Each edge discrepancy is one minus its common mass.

Two specified lifts $a,b$ of squared norm $N$ have squared common positive overlap at most $(N+a\cdot b)/(2N)$, attained by their bisector. In the cross-parity formula $Z_{pq}\cdot Y_{as}=pa\,t^2+(q+s)t$, the least absolute value is $t^2$, so all pairs are feasible at $H$ and a weak pair forces discrepancy one above $H$. If $r>C_*$, all retained signs within either parity must agree, because opposite signs give a pair bound at most $2t^2/N<C_*$. At $C_*$ the normalized $(0,1,1)$ serves all eight. At $L$ the normalized $(0,1+t,1-t)$ serves every $Y$ and the two $Z$ with $q=+1$. Its coordinate images give the feasible sets $012467,013456,023567,123457$. Weigh each by $1/3$ to give every vertex mass one and all edges common mass at least $2/3$.

At $H$ the direction $r_0-r_1=(2t,t-1,1+t)$, with $r_v$ the raw vector, serves $0135$ with signs $+,-,+,+$. The signed dot products at the four vertices are $1+3t^2,1+3t^2,1+2t+t^2,1+2t-3t^2$. Its coordinate images give the eight feasible four-sets $0135,0247,0256,0367,1234,1267,1457,3456$. Give these and the eight weak pairs $01,04,16,23,25,37,46,57$ weight $1/6$ each. This attains blind discrepancy $2/3$. Above $L$ a feasible set contains at most two vertices from the weak-pair clique formed by the two $Z$ with $q=+1$ and the two $Y$ with $s=-1$. A mixed triple would require opposite relative signs on two weak pairs. The total common mass on the six clique edges is at most two, proving sharpness.

For $L<r\le H$, any two half turns have the same union graph $G$ with edges $01,02,04,13,15,23,26,37,45,46,57,67$. The unions of the identity with $[k],[j],[i]$ are its images under the permutations $(4,0,3,7,6,2,1,5)$, $(1,6,5,2,0,7,4,3)$ and $(2,3,0,1,5,4,7,6)$, written as images in vertex order. These preserve feasibility. The signed pair bounds exclude the triples $014,012,023,236,046$ above $L$. Thus the number of edges from $\{01,02,04,23,26\}$ contained in a feasible set $S$ is at most $\mathbf{1}_{0\in S}+\mathbf{1}_{2\in S}$. Summing against the report weights gives total common mass at most two on these five edges. The bound is sharp. Weigh each of $024,013,026,123,456,145,267,367,01,04,15,23,37,46$ by $1/5$ and weigh $57$ by $2/5$. Each listed triple lies in one of the feasible four-sets at $H$. Every vertex has mass one and every $G$ edge common mass at least $2/5$.

Below four labels, two among the four axial endpoints must share a class, so the preceding obstruction gives $3/5$ for budgets two and three. For a singleton half-turn class, give each vertex half its mass on each of its two incident-edge bisectors. For the identity and third-turn class, give every vertex half at its parity axis and half at its identity-edge bisector. This yields $1/2$ with four labels. The $[i]$ edges $01,02$ share vertex $0$, and infeasibility of $012$ limits their total common mass to one, even with the exact endpoint.

The $[i]$ cycle $0123$ has cap $C_i$. With the relative parity sign positive, pair $13$ limits it to $C_*$. With the sign negative, pair $02$ gives $C_i$. Its signed bisector $r_0-r_2$ attains the maximum of the minimum squared overlap over the four cycle vertices, with equality at $0,2$. Reflecting in $x$ gives its other cycle. The $[k]$ and $[j]$ cycles lie in the feasible six-sets at $L$. The identity edges and the third-turn parity classes have common reports at $H$. The five-label map therefore erases exactly at and below $C_i$. Above $C_i$ a feasible set spans at most two thirds as many edges of the $[i]$ cycle as its number of vertices there, so some edge has common mass at most $2/3$.

Finally, on $(C_*,C_i]$, a three-edge path or star whose four vertices lack a common report forces discrepancy at least $1/3$. Each feasible subset spans at most as many path edges as its internal path vertices, or at most twice the indicator of the star center. The four-sets $0137,0457,1236,2456$ have cap-$C_*$ pairs at both relative signs, respectively $(13,07),(45,07),(13,26),(45,26)$. Two half turns sharing a label give path $0137$, and a half turn with the identity gives its coordinate image. For a half turn with a third turn, use the path in listed order or the star with center first.

| Endpoint pair | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|---|---|---|---|---|---|---|---|---|
| $[k]$ and a third turn | path $3126$ | star $3017$ | star $3017$ | path $3126$ | path $4057$ | path $0475$ | path $0475$ | path $1362$ |
| $[j]$ and a third turn | star $2136$ | path $1037$ | path $1037$ | path $0173$ | path $2654$ | path $0173$ | star $4057$ | path $2654$ |
| $[i]$ and a third turn | star $4256$ | star $5047$ | star $3126$ | star $1037$ | star $5047$ | star $1037$ | star $4256$ | star $3126$ |

If the four axial endpoints use separate labels and none of the thirds joins a half turn, all thirds join the identity and give path $1703$. This exhausts budgets at most four. The blind construction at $L$ attains $1/3$ throughout this last range. The calculation applies to deterministic endpoint labels and worst-case common address preparations.
