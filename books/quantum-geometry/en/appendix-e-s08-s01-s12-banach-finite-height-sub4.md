# E.8.1.12 Finite-Height Banach Bounds Strictly Below $4$ and Sharp Periodic-Band Asymptotics {#sec-appe-banach-finite-height-sub4}

The sharp real Banach reconstruction constant for finite chordal graphs is $4$. If a rooted clique tree has height at most $h$ and every triangle has curl norm at most $1$, can one potential push all edge residuals uniformly below $4$? Counting ancestor birth cohorts yields two positive height-dependent gaps. The larger gives the strict uniform cap. In the other direction, finite weighted periodic bands give a one-sided bound on the normalized universal gap. The optimal normalized gap within the band family tends to $2\sqrt2$. [Appendix E.8.1.5](appendix-e-s08-s01-s05-sharp-chordal-banach-four.md#sec-appe-sharp-chordal-banach-four)

## E.8.1.12.1 Counting Predecessor-Cohort Paths

In a rooted clique tree, the **birth bag** of a vertex is the first bag containing it on a path from the root to any bag that contains it. The bags containing the vertex form a subtree, so the birth bag is independent of the endpoint. Vertices with the same birth bag form a **birth cohort**. When tracing predecessors back through breadth-first layers, one can count the predecessors in each birth cohort as a single choice. If the layers have $n_1,\ldots,n_m$ candidate cohorts, the number of paths of length $k$ is at most $\prod_{i=1}^k n_i$.

For any list of natural numbers $n=(n_1,\ldots,n_m)$, set $F(n)=\sum_{k=1}^m\prod_{i=1}^k n_i$, with value $0$ for the empty list. For a head entry $j$ and tail $t$, this gives $F(j::t)=j(1+F(t))$. Both bounds below allow the empty list and zero entries.

::: {.theorem #thm-appe-cohort-path-three-halves title="Path Count with Base $3/2$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/FiniteHeight/CohortPathCount.SimpleGraph.cohort_path_count_le_three_halves"}
For every list $n$ of natural numbers and every $h\in\mathbb N$, if $\sum_i n_i\le h$, then $F(n)\le 2((3/2)^h-1)$ with $F(n)$ regarded as a real number.
:::

::: {.proof #pf-appe-cohort-path-three-halves}
Set $a=3/2$ and $C=2$. Check $j\le a^j$ for $j=0,1,2,3$. For $j\ge3$, the inequality $j+1\le(4/3)j\le aj$ continues the induction. Now induct on the list. With $A=a^{\sum t}\ge1$, we have $F(j::t)\le j(1+C(A-1))$. For $j=0$, this term vanishes. For $j=1$, the bound $1\le C(a-1)A$ puts it below or equal to $C(aA-1)$. For $j\ge2$, use $j(C-1)\ge C$ and $j\le a^j$ to bound it by $C(jA-1)\le C(a^jA-1)$. The empty list gives equality. Finally, enlarge the exponent using $\sum_i n_i\le h$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-cohort-path-cube-root-three title="Path Count with Base $\sqrt[3]{3}$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/FiniteHeight/CohortPathCount.SimpleGraph.cohort_path_count_le_cube_root_three"}
For every list $n$ of natural numbers and every $h\in\mathbb N$, if $\sum_i n_i\le h$, then $F(n)\le 3(3^{h/3}-1)$ with $F(n)$ regarded as a real number and $h/3$ taken as a real exponent.
:::

::: {.proof #pf-appe-cohort-path-cube-root-three}
Take $a=3^{1/3}$ and $C=3$. Cubing gives $a\ge4/3$ and $a^2\ge2$, with $a^3=3$. Thus $j\le a^j$ again follows from the first few integers and $j+1\le(4/3)j$. Since $C(a-1)\ge1$ and $C\ge2$, the list induction in the preceding proof gives $F(n)\le C(a^{\sum_i n_i}-1)$. Use $a\ge1$ and $a^h=3^{h/3}$ to obtain the claimed bound. The full proof is checked by the Lean kernel.
:::

## E.8.1.12.2 Uniform Residual Bounds at Finite Height

Let $V$ be a finite type, let $I$ be an arbitrary type, and let $G$ and $T$ be simple graphs on $V$ and $I$, respectively. A clique tree $(T,K)$ consists of a tree $T$ and clique bags $K:I\to\mathcal P(V)$. The bags cover every vertex and edge. If a vertex occurs in the bags at both ends of a simple tree path, it occurs in every bag along that path. Choose a root $r\in I$ and $h\in\mathbb N$ such that $\operatorname{dist}_T(r,b)\le h$ for every $b\in I$. The next three height bounds assume that $G$ is chordal and that $(T,K)$ is such a clique tree.

The target $E$ is a normed additive commutative group with a real normed space structure. Let $g:V\times V\to E$ satisfy $g(y,x)=-g(x,y)$ for every ordered pair. An ordered triangle $(x,y,z)$ has edges $xy,yz,xz$. Assume that $\|g(x,y)+g(y,z)-g(x,z)\|\le1$ on every such triangle. Write $R_u(x,y)=g(x,y)+u(x)-u(y)$ for the residual of a potential $u:V\to E$.

::: {.theorem #thm-appe-banach-height-three-halves title="Residual Bound from the $3/2$ Path Count" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_le_sub_four_three_halves"}
Under the finite-height reconstruction hypotheses above, there exists a potential $u:V\to E$ such that every directed edge $xy$ satisfies

$$
\|R_u(x,y)\|\le 4-\frac{1}{4(3/2)^h-3}.
$$
:::

::: {.proof #pf-appe-banach-height-three-halves}
In each connected component, start the breadth-first layers at a vertex of minimum birth depth. Birth bags of predecessors lie strictly earlier along the ancestor path. The sets of candidate bags at different predecessor layers are disjoint and have total size at most $h$. At distances $0,1$, set the counter $F_x=0$. At deeper layers, choose one representative $p$ per predecessor cohort, sum their $1+F_p$ to form $F_y$, and divide by that sum to obtain weights $\omega_{yp}$. Members of a cohort have equal counters, so on an edge from $x$ to the next layer at $y$, the representative $p$ of the cohort of $x$ satisfies $F_y\omega_{yp}=1+F_x$. The sum of initial products gives $F_x\le B=2((3/2)^h-1)$. See [@thm-appe-cohort-path-three-halves].

The predecessors along the boundary of a connected region beyond a breadth-first layer lie in a clique with a common anchor. Add the accumulated gain at the anchor to the gains along each two-edge path through a predecessor to the vertex. The difference between two such values is controlled by two triangle curls, so their diameter is at most $2$. Average these values using the predecessor weights to form an initial potential $u_0$. Across layers one can match a value at the earlier vertex to its transported value at the later vertex. Each endpoint pays at most $2$, giving cap $4$. On an edge within a layer, chordality makes the predecessor sets nested. Matching a common predecessor costs one triangle curl and the remaining distance to the average costs at most $2$, giving cap $3$. Within a cohort the predecessors and weights coincide, so termwise matching gives cap $1$. Edges at the root have zero residual.

With $\delta=1/(1+2B)$, move $u_0(y)$ a fraction $\delta F_y/2$ toward the weighted mean of predecessor potentials transported along their edges to $y$. The matching values bound the distance from $u_0(y)$ to that mean by $2$, so each displacement is at most $\delta F_y$. Edges at the root stay fixed, and the total displacement on a same-layer edge is at most $2\delta B=1-\delta$. On a deeper edge across layers, the representative of the cohort of $x$ contributes residual at most $2$, by the within-cohort bound of $1$ plus one triangle curl. The other terms contribute at most $4$. The improvement at the later endpoint is thus $\delta F_y\omega_{yp}=\delta(1+F_x)$. After allowing for at most $\delta F_x$ of displacement at the earlier endpoint, the gain is still $\delta$. Every edge lies within a connected component, so the potentials combine. Substitution of $B$ gives the stated denominator. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-banach-height-cube-root-three title="Residual Bound from the $\sqrt[3]{3}$ Path Count" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_le_sub_four_cube_root_three"}
Under the finite-height reconstruction hypotheses above, there exists a potential $u:V\to E$ such that every directed edge $xy$ satisfies

$$
\|R_u(x,y)\|\le 4-\frac{1}{6\cdot3^{h/3}-5},
$$

where $h/3$ is a real exponent.
:::

::: {.proof #pf-appe-banach-height-cube-root-three}
The weight identity and edge estimates in the preceding proof hold for any uniform counter bound $B\ge0$. Take $B=3(3^{h/3}-1)$ by [@thm-appe-cohort-path-cube-root-three]. Substitution in $1+2B$ gives the denominator $6\cdot3^{h/3}-5$. The full proof is checked by the Lean kernel.
:::

Set $a_h=1/(4(3/2)^h-3)$ and $b_h=1/(6\cdot3^{h/3}-5)$.

::: {.theorem #thm-appe-banach-height-strict-four title="One Potential with a Uniform Cap Strictly Below $4$" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_strict_lt_four"}
Under the finite-height reconstruction hypotheses above, $4-\max(a_h,b_h)<4$, and there exists a potential $u:V\to E$ with $\|R_u(x,y)\|\le4-\max(a_h,b_h)$ on every directed edge $xy$.
:::

::: {.proof #pf-appe-banach-height-strict-four}
Since $h\ge0$, both denominators are at least $1$, so $\max(a_h,b_h)>0$. If $a_h\ge b_h$, use the potential in [@thm-appe-banach-height-three-halves]. If $b_h\ge a_h$, use the one in [@thm-appe-banach-height-cube-root-three]. In the case of equality, either choice satisfies the required cap. The full proof is checked by the Lean kernel.
:::

If the vertices a bag inherits from its ancestors all belong to one birth cohort, a pivot in that cohort suffices to extend the potential. There is then no need to count the cohorts along the root path.

::: {.theorem #thm-appe-banach-height-single-cohort title="Residual Cap $2$ with Single-Cohort Retention" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_single_cohort_retention_le_two"}
Let $V$ be a finite type and $G$ a simple graph on $V$. Let $(T,K)$ be a clique tree for $G$, rooted at $r\in I$, with $T$ a simple graph on an arbitrary type $I$. Take a target $E$ and gain $g$ with the normed space, skewness and triangle curl hypotheses above. Suppose that for every $b\in I$ and $x,y\in K(b)$, if both birth bags differ from $b$, then they are equal. There exists a potential $u:V\to E$ such that $\|R_u(x,y)\|\le2$ on every directed edge $xy$.
:::

::: {.proof #pf-appe-banach-height-single-cohort}
If a bag inherits vertices, choose one as pivot $p$. Recursing on birth depth, assign each new vertex $y$ the potential $u(p)+g(p,y)$. In a nonempty bag with no inherited vertices, choose a pivot in the bag and use zero as the base value. An empty bag requires no assignment. A within-cohort residual is the triangle curl through the pivot. If the pivot equals an endpoint, skewness makes the curl zero. Orient an edge between different cohorts from its earlier endpoint $x$ to its later endpoint $y$. Both $x$ and the pivot $p$ are inherited vertices in the birth bag of $y$, so they belong to the same cohort. The residual on $xy$ is the residual on $xp$ minus the curl on $(x,p,y)$, and its norm is at most $1+1=2$. Reversing an edge preserves the residual norm. The full proof is checked by the Lean kernel.
:::

## E.8.1.12.3 The Universal Coefficient and Finite Periodic-Band Witnesses

Given $h\in\mathbb N$, $\theta\in\mathbb R$ and a Boolean $d$, write $\mathcal O_h(\theta;d)$ for the existence of the following witness. The vertex type $V$ has a finite enumeration, and $G$ is a simple chordal graph on $V$ with a clique tree $(T,K)$ rooted at $r$ of height at most $h$. The target $E$ is a normed additive commutative group with a real normed space structure and is complete. If $d$ is true, require $E$ to be finite-dimensional over $\mathbb R$. There is a gain $g:V\times V\to E$ with the skewness and unit triangle curl bound above such that for every potential $u:V\to E$, some directed edge $xy$ satisfies $\theta<\|R_u(x,y)\|$. Define $C_{\mathrm{Ban}}(h)=\sup(\{0\}\cup\{\theta\in\mathbb R:\mathcal O_h(\theta;\mathrm{false})\})$. Including $0$ makes the set nonempty.

::: {.theorem #thm-appe-banach-height-coefficient title="Upper Bound on the Universal Finite-Height Coefficient" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_coefficient_le"}
For every $h\in\mathbb N$, $C_{\mathrm{Ban}}(h)\le4-\max(a_h,b_h)$.
:::

::: {.proof #pf-appe-banach-height-coefficient}
For each witness, test its universal quantifier with the potential from [@thm-appe-banach-height-strict-four]. The witness edge has residual strictly above $\theta$ and at most $4-\max(a_h,b_h)$. Both denominators are at least $1$, so the same upper bound covers $0$. Take the supremum. The full proof is checked by the Lean kernel.
:::

Write $D(w,q)$ for the weighted trace divided by mass for a periodic band of width $w$ with $q$ full jumps in each residue class. For $w,q\in\mathbb N$, define

$$
D(w,q)=\frac{(4w-2)q+3w-1}{w(q+1)+1-1/w}.
$$

All arithmetic in this quotient is real, with division by zero defined as $0$. The bands used below have $w\ge1$, for which the total mass is positive.

::: {.theorem #thm-appe-banach-height-periodic-witness title="Finite-Dimensional Witness Below a Periodic-Band Threshold" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_periodic_band_ge_dwt"}
Let $w,q,h\in\mathbb N$ satisfy $1\le w$, $1\le q$, and $w(q+1)\le h$. For each real $\theta<D(w,q)$, the proposition $\mathcal O_h(\theta;\mathrm{true})$ holds.
:::

::: {.proof #pf-appe-banach-height-periodic-witness}
Take $R=(\theta+D(w,q))/2$. In the finite realization of the rolling clique histories, the initial history is the root and each step extends a history. Thus the clique-tree root distances are at most $w(q+1)$. The finite chain construction reduces the obstruction to local row inequalities. Full and final jumps have mass $1$. In each nonzero residue class, add a potential difference to the signed order cochain using the terminal age, so the initial jump also fits the edge constraints with mass $1/w$. Choose the finite history parameters large enough to make the localization error less than $(D(w,q)-R)/2$. If a root-normalized chain potential satisfied cap $R$ on every edge, the localized rows could be summed with these weights. The potential differences telescope along successive jumps, and their residue sums vanish at the common start and end. The weighted trace would then be at most the total mass times the cap $R+(D(w,q)-R)/2$, contradicting the ratio $D(w,q)$. The finite chain obstruction yields a gain in a complete finite-dimensional target and, for each potential, an edge with residual at least $R$. Since $R>\theta$, this is a strict witness. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-banach-height-periodic-coefficient title="Periodic-Band Lower Bound on the Universal Coefficient" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.weighted_periodic_band_ratio_le_banach_coefficient"}
Let $w,q,h\in\mathbb N$ satisfy $1\le w$, $1\le q$, and $w(q+1)\le h$. Then $D(w,q)\le C_{\mathrm{Ban}}(h)$.
:::

::: {.proof #pf-appe-banach-height-periodic-coefficient}
For every $\theta<D(w,q)$, take a real $\eta$ strictly between them. The finite-dimensional witness from [@thm-appe-banach-height-periodic-witness] also satisfies $\mathcal O_h(\eta;\mathrm{false})$, so $\theta<\eta\le C_{\mathrm{Ban}}(h)$. Since this holds for every threshold strictly below $D(w,q)$, the closed lower bound follows. The full proof is checked by the Lean kernel.
:::

## E.8.1.12.4 Choosing the Width and Taking the Limit

Let $M=w(q+1)+1-1/w$. Subtracting the trace from $4$ times the mass gives $4-D(w,q)=(2q+w+5-4/w)/M$. Under the height constraint, increasing the width $w$ shrinks the leading $2/w$ term and increases a term of order $w/h$. The two balance when $w$ is close to $\sqrt{2h}$.

::: {.theorem #thm-appe-banach-height-gap-floor title="Finite-Height Gap Bound with Rounded Width" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_gap_le_two_sqrt_two"}
Let $h\in\mathbb N$ satisfy $8\le h$. Set $w=\lfloor\sqrt{2h}\rfloor$, taking the floor in the natural numbers. Then

$$
4-C_{\mathrm{Ban}}(h)\le \frac2w+\frac{w+5}{h-w+1}.
$$

The arithmetic on the right is real.
:::

::: {.proof #pf-appe-banach-height-gap-floor}
Take $q=\lfloor h/w\rfloor-1$. Since $h\ge8$, we have $w\ge4$ and $2w\le h$, so $q\ge1$ and $w(q+1)\le h$. The remainder in natural-number division is at most $w-1$, so $M\ge h-w+1>0$. Also $M\ge wq$. Hence $2q/M\le2/w$ and $(w+5-4/w)/M\le(w+5)/(h-w+1)$. Adding gives the upper bound on the band gap, which transfers to the universal coefficient by [@thm-appe-banach-height-periodic-coefficient]. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-banach-height-gap-eventual title="Eventual Upper Bound on the Normalized Universal Gap" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.banach_finite_height_gap_eventually_lt"}
For each real $\varepsilon>0$, there exists $H\in\mathbb N$ such that every $h\in\mathbb N$ with $h\ge H$ satisfies

$$
\sqrt h\,(4-C_{\mathrm{Ban}}(h))<2\sqrt2+\varepsilon.
$$
:::

::: {.proof #pf-appe-banach-height-gap-eventual}
For the rounded width in [@thm-appe-banach-height-gap-floor], $w/\sqrt h\to\sqrt2$ and $w/h\to0$. After multiplication by $\sqrt h$, the $2/w$ term tends to $2/\sqrt2$. The other term becomes $(w/\sqrt h+5/\sqrt h)/(1-w/h+1/h)$, which tends to $\sqrt2$. Their sum is eventually strictly below $2\sqrt2+\varepsilon$ and bounds the normalized universal gap from above. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-banach-height-periodic-sharp title="Asymptotic Sharpness within the Periodic-Band Family" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/BanachFiniteHeightStrictSubFour.SimpleGraph.weighted_periodic_band_asymptotic_sharp"}
For each real $\varepsilon>0$, there exists $H\in\mathbb N$ such that for every $h\in\mathbb N$ with $h\ge H$, both of the following hold.

- For all $w,q\in\mathbb N$ with $0<w$, $0<q$, and $w(q+1)\le h$, we have $2\sqrt2-\varepsilon<\sqrt h\,(4-D(w,q))$.
- There exist $w,q\in\mathbb N$ with $0<w$, $0<q$, $w(q+1)\le h$, and $\sqrt h\,(4-D(w,q))<2\sqrt2+\varepsilon$.
:::

::: {.proof #pf-appe-banach-height-periodic-sharp}
The rounded-width estimate bounds the chosen band gap directly. The limit calculation in [@thm-appe-banach-height-gap-eventual] gives the existential upper bound. For the lower bound on every admissible band, put $n=w(q+1)\le h$. If $w\ge2$, the arithmetic–geometric mean inequality gives $2(q+1)+w\ge2\sqrt2\sqrt n$. The gap numerator is at least $2(q+1)+w$, and its denominator is at most $n+1$. Since $t\mapsto\sqrt t/(t+1)$ is decreasing for $t\ge1$, we get $4-D(w,q)\ge2\sqrt2\sqrt h/(h+1)$. For $w=1$, the gap $4-D(1,q)=2$ satisfies the same weak inequality directly. Multiplication by $\sqrt h$ gives $2\sqrt2\,h/(h+1)$, which eventually exceeds $2\sqrt2-\varepsilon$. Take the larger of the two height thresholds. The full proof is checked by the Lean kernel.
:::

Optimizing over periodic bands therefore gives a normalized gap tending to $2\sqrt2$. For the universal coefficient over finite chordal graphs, the result is an eventual upper bound on that gap. A universal lower bound at the same scale is a separate extremal question.
