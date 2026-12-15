# Unique scaling and common weights for the native half-step flow

When we divide the same half-step flow among zero occurrences, does the allocation depend on whether we add more overlaps or more zeros first? In the [construction preserving both marginals](appendix-a-native-factor-halving.md#ou-factor-half-margins), it does not. Fix the addressed flow given there, any strictly positive probability law on all zero occurrences and any finite positive gain. **The scaled array is unique, and the common weight on attained overlaps is unique up to one positive multiplier.** This determines the probability of each address given the state and mark, and with it the stationary law of the entire marked path.

Take any increasing exhaustion by nonempty finite rectangles and normalize the two retained margins separately. After zero extension, the finite scalings converge in $\ell^1$ and total variation to the unique array. Fixing the scale at one occurrence gives pointwise convergence of both factors and of the weights on attained overlaps. The choices of alphabet and preparation belong to the `MODEL`. The deductions below are manual arguments within it, `ARGUED`.

Suppose we see only a few oriented Hopf vectors at the source. Do they determine the distribution of the next reading? With the original weight $F$, they do so exactly when they determine the rational unit quaternion up to sign. This holds both at a fixed finite nonnegative tilt and for the first step under the full prior on zeros. Sometimes a single axis suffices.

If we sample by elapsed time, is the mean absolute zero ordinate finite? Total variation convergence alone cannot control this unbounded reading. [Mean absolute ordinate and gain](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-criterion) gives a criterion in terms of the two margins alone. When the mean is finite and the margins are fixed, it also determines the finite positive gain uniquely.

## Which flow do we fix? {#ou-native-weight-data}

On the signed rational unit sphere $Q=S^3\cap\mathbb Q^4$ we keep $q$ and $-q$ as distinct states. Each [native address](appendix-a-native-factor-halving.md#ou-factor-half-operators) $a=(\alpha,\beta)$ is an ordered pair of imaginary quaternions, with the three coordinates on each side chosen independently from $\pm1$. Write

$$
\begin{aligned}
M_a q&=(3+\alpha)q(3-\beta)/12,\\
s_a(q)&=q\cdot M_a q,\\
\mathcal A(q)&=\{a:0<s_a(q)<1\}.
\end{aligned}
$$

Both factors in the numerator have squared norm $12$, so $M_a$ is an isometry preserving $Q$, with inverse address $a^{-1}=(-\alpha,-\beta)$. The [fixed and rotating planes](appendix-a-native-factor-halving.md#ou-factor-half-midpoints) give $s_a(q)=1-x/2$, where $x$ is the squared norm of the rotating component. Thus $1/2$ is legal and the guard excludes just the fixed slots at $s=1$. For a fixed $\alpha$ the condition $\alpha q=q\beta$ for a fixed point rules out at most one $\beta$, so every row has a legal address. We count all $64$ slots by address, including separate contributions from coincident successors.

For example, starting at $1$, two triples with $k$ mismatches give $s=(9+\alpha\cdot\beta)/12=1-k/6$. There are $8\binom{3}{k}$ slots in group $k$. Removing the eight fixed slots leaves $24,24,8$ at $5/6,2/3,1/2$ respectively. More generally, the real part of $(M_a q)\bar q$ gives $s=(9+\alpha\cdot(q\beta\bar q))/12$. Negating just $\alpha$ replaces $s$ by $3/2-s$, pairing the fixed slots bijectively with those at $1/2$. This accounts for the double weight at $1/2$ below.

Use the [original per-point preparation](appendix-a-native-factor-halving.md#ou-factor-half-degree). Let $H$ be the group of $24$ Hurwitz units, $G=(H\times H)/\{\pm(1,1)\}$ the group acting by the original gates and $h(Gq)$ the least positive common coordinate denominator attained on that orbit. Set

$$
\begin{aligned}
Z&=\sum_{q\in Q}h(Gq)^{-6},\\
\mu(q)&=h(Gq)^{-6}/Z.
\end{aligned}
$$

From each orbit of height $h$ we can choose a distinct numerator vector with coordinates bounded in absolute value by $h$. Each orbit contains at most $288$ points. Thus $Z$ has a positive term and is at most $\sum_{h\ge1}288(2h+1)^4h^{-6}<\infty$.

Write $q=P/d$ with least positive denominator $d$. Denote the valuation at a prime $b$ by $\nu_b$, put $m=\nu_3(d)$ and write $d_0=d/(2^{\nu_2(d)}3^m)$. Let $C(q)$ be the communicating class under legal half steps. The [height calculation](appendix-a-native-factor-halving.md#ou-factor-half-height) shows that on the original orbit we can remove the power of two from the denominator while all odd prime exponents stay fixed. Hence $h(Gq)=d_0 3^m$. Half-step matrices and their inverses have entries in $\mathbb Z[1/6]$. Denominator exponents away from two and three cannot increase in either direction, so $d_0$ is constant on each class $C$.

For rational $1/2\le s<1$ use the weight that compensates for fixed slots in that derivation. With $e(s)=\max(0,-\nu_3(s))$, take

$$
F(s)=
\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2 .
\end{cases}
$$

Set $F=1$ elsewhere in $(0,1)$. This pointwise finite, strictly positive weight is Borel since it changes a constant on a countable set. Here $P$ is primitive with $N(P)=d^2$, so the [overlap count](appendix-a-native-factor-halving.md#ou-factor-half-height) uses only even levels $j=\nu_3(N(P))=2m$. At level zero the double weight restores the contribution of all $16$ slots with $e=0$, and $48$ slots have $e=1$. At positive even levels there are $36,24,4$ slots with $e=j+1,j,j-1$ respectively, all legal. The legal row sum is therefore

$$
\begin{aligned}
D_F(q)&=\sum_{a\in\mathcal A(q)}F(s_a(q))\\
&=\begin{cases}
48/27+16(74/9) & j=0,\\
(36/27+24+4\cdot27)27^{-j} & j\ge2
\end{cases}\\
&=(400/3)3^{-6m}.
\end{aligned}
$$

Fix the following addressed flow. Set $L=0$ in forbidden slots and on legal edges use

$$
\begin{aligned}
c_C&=\frac{d_0^{-6}}{(400/3)Z},\\
L(q,a)&=c_{C(q)}F(s_a(q)).
\end{aligned}
$$

The mass at the source is $c_{C(q)}D_F(q)=\mu(q)$, giving total mass one. Reversal $(q,a)\mapsto(M_a q,a^{-1})$ is an involution preserving overlap, legality and communicating class, hence $L$ at each address. Let $I$ consist of exactly the overlaps attained at legal slots and put

$$
r_s=\sum_{q,a:\,s_a(q)=s}L(q,a)\qquad(s\in I).
$$

Since $Q$ is countable and there are finitely many addresses, $I$ is nonempty and at most countable. Each $s\in I$ occurs on at least one addressed edge of positive mass, so $r_s>0$. Grouping by overlap gives $\sum_s r_s=1$. We use this particular $L$ and its induced $r$ throughout.

## Zero occurrences and the scaled array {#ou-native-weight-table}

Classical RH [@thm-ou-ch03-imported-rh] supplies the critical-line representation $1/2+i\gamma_\ell$ of the nontrivial zeros. Let $\Lambda$ index the occurrences, keeping [both signs and every slot of the analytic multiplicity](appendix-a-native-factor-halving.md#ou-factor-half-product). That section separately excludes a zero at $1/2$ and uses the zero count with multiplicity to give countably infinitely many occurrences with $0<|\gamma_\ell|<\infty$ and unbounded absolute ordinates.

Take any law $p$ of total mass one giving positive probability to each occurrence in $\Lambda$. This includes the Poisson preparation that normalizes $a_0/(a_0^2+(u_0-\gamma_\ell)^2)$ over the occurrences for real center $u_0$ and width $a_0>0$, as well as probability mixtures of separately normalized preparations. In each sufficiently high band $2^k\le|\gamma_\ell|<2^{k+1}$ the count above gives $O((k+1)2^k)$ terms, each of unnormalized mass $O(2^{-2k})$. The denominator is therefore finite and positive. Tonelli's theorem preserves total mass under mixing, and each occurrence retains positive mass.

Fix $0<\kappa<\infty$. Put overlaps in rows and occurrences in columns. We seek a scaling

$$
\begin{aligned}
z_\ell&=\kappa|\gamma_\ell|,\\
J_{s\ell}&=s^{z_\ell},\\
T_{s\ell}&=A_s B_\ell J_{s\ell},\\
\sum_\ell T_{s\ell}&=r_s,\qquad
\sum_s T_{s\ell}=p_\ell.
\end{aligned}
$$

Each $A_s,B_\ell$ must be finite and strictly positive. Each $J_{s\ell}$ has these properties too, although in any fixed row $J_{s\ell}\to0$ as $|\gamma_\ell|\to\infty$. These are precisely the hypotheses of the [existence proof by finite rectangles](appendix-a-native-factor-halving.md#ou-factor-half-margins). We will show that there is exactly one such $T$ and that the only freedom in its factors is $(A,B)\mapsto(cA,B/c)$ for $0<c<\infty$. Uniqueness will then let us identify every limit in the existence argument.

## Which cells can gain mass with both margins fixed? {#ou-native-weight-unique}

All we need here are two nonempty finite or countable index sets, a matrix $J$ with finite strictly positive entries and two strictly positive probability margins $r,p$. Suppose $T,T'$ both satisfy the scaling equations above. Write $A',B'$ for the second pair of factors. Compare the change in the row factor with the inverse change in the column factor by putting

$$
\begin{aligned}
x_s&=A'_s/A_s,\qquad y_\ell=B_\ell/B'_\ell,\\
\Delta_{s\ell}&=T'_{s\ell}-T_{s\ell}\\
&=T_{s\ell}(x_s-y_\ell)/y_\ell.
\end{aligned}
$$

A cell gains mass exactly when $x_s>y_\ell$. To sum this comparison over the whole array, take the bounded strictly increasing function $\phi(t)=t/(1+t)$ for $t>0$. In each cell,

$$
\begin{aligned}
&\Delta_{s\ell}\big(\phi(x_s)-\phi(y_\ell)\big)\\
&\quad=\frac{T_{s\ell}(x_s-y_\ell)^2}
{y_\ell(1+x_s)(1+y_\ell)}\ge0.
\end{aligned}
$$

Both arrays have mass one, so $\sum_{s,\ell}|\Delta_{s\ell}|\le2$. Since $0<\phi<1$, both sums obtained by expanding the product converge absolutely. Sum the first by rows and the second by columns. Equality of the respective margins gives

$$
\begin{aligned}
&\sum_{s,\ell}\Delta_{s\ell}\big(\phi(x_s)-\phi(y_\ell)\big)\\
&=\sum_s\phi(x_s)\sum_\ell\Delta_{s\ell}
 -\sum_\ell\phi(y_\ell)\sum_s\Delta_{s\ell}=0.
\end{aligned}
$$

Every summand must vanish. Since $T_{s\ell}>0$, we have $x_s=y_\ell$ in every cell. Fixing one column and then one row shows that all ratios equal the same finite positive number $c$. Hence

$$
T'=T,\qquad (A',B')=(cA,B/c).
$$

Conversely, every such rescaling preserves the array and both margins. The comparison works even with a single row or column. It never sums logarithms of the factors or requires finite entropy or moments of the zero ordinates.

## Every exhaustion gives the same array {#ou-native-weight-limit}

Take any $I_n\uparrow I$ and $\Lambda_n\uparrow\Lambda$ through nonempty finite sets, allowing repetitions. Normalize the margins on the respective sets by their own retained masses,

$$
\begin{aligned}
R_n&=\sum_{s\in I_n}r_s,& r_s^{(n)}&=r_s/R_n,\\
P_n&=\sum_{\ell\in\Lambda_n}p_\ell,& p_\ell^{(n)}&=p_\ell/P_n.
\end{aligned}
$$

Both masses are positive and each tends to one by exhaustion. They may differ, and the two sets may grow at arbitrary relative speeds.

### Why the finite scaling is unique

Use the [finite minimization in the two-marginal construction](appendix-a-native-factor-halving.md#ou-factor-half-margins). Among the nonnegative arrays on the rectangle with margins $r^{(n)},p^{(n)}$, let $X^{(n)}$ minimize

$$
H_n(X)=\sum_{s,\ell}X_{s\ell}\log(X_{s\ell}/J_{s\ell}),
$$

with the contribution of a zero cell set to zero by continuity. The feasible set is closed and bounded in finite dimensions and contains the strictly positive product of the margins. Thus the continuous objective attains a minimum. If a minimizer had zero cells, moving a fraction $t\downarrow0$ toward the product would change their contribution by $b t\log t+O(t)$, where $b>0$ is their total mass in the product. Differentiability at the finitely many positive entries gives a combined change of just $O(t)$ there, so the objective would strictly decrease. Every minimizer is therefore positive.

On any two rows and two columns add $\epsilon$ to each cell on one diagonal and subtract it from the other two. Small perturbations of either sign are feasible, so the derivative vanishes. The four constant terms cancel, leaving zero alternating sum of $\log(X^{(n)}/J)$. Exponentiating gives vanishing two-by-two minors of the entrywise quotient $U^{(n)}=X^{(n)}/J$. Hence for any pivot $(u,v)$ in the rectangle,

$$
U^{(n)}_{s\ell}=U^{(n)}_{sv}
\frac{U^{(n)}_{u\ell}}{U^{(n)}_{uv}}.
$$

When $s=u$ or $\ell=v$ this follows by cancellation. With one row the array is $p^{(n)}$, with one column it is $r^{(n)}$, and with one of each its sole entry is one. The formula covers these cases as well. Every minimizer is thus a positive scaling. By the preceding comparison each rectangle has exactly one positive scaling, which is also its unique minimizer.

### Both margins survive the limit

Extend only the array by zero outside the rectangle and call it $\bar X^{(n)}$. Apply the [countable existence argument](appendix-a-native-factor-halving.md#ou-factor-half-margins) starting from **any subsequence**. Extract successive convergent subsequences in $[0,1]$ for the countably many cells and take the diagonal subsequence to obtain a cellwise limit $Y\ge0$. For finitely many cells, finite-dimensional compactness suffices.

For any finite set $V$ of columns and any row $s$, the column margins give

$$
\sum_{\ell\notin V}\bar X^{(n)}_{s\ell}
\le\frac{p(\Lambda\setminus V)}{P_n}.
$$

For any finite set $D$ of rows and any column $\ell$, the row margins give

$$
\sum_{s\notin D}\bar X^{(n)}_{s\ell}
\le\frac{r(I\setminus D)}{R_n}.
$$

Each fixed row and column is eventually included, with total mass tending to $r_s$ and $p_\ell$ respectively. Write each left side as the row or column total minus the finite part. Passing to the limit along the extracted subsequence gives

$$
\begin{aligned}
0&\le r_s-\sum_{\ell\in V}Y_{s\ell}
\le p(\Lambda\setminus V),\\
0&\le p_\ell-\sum_{s\in D}Y_{s\ell}
\le r(I\setminus D).
\end{aligned}
$$

As $V,D$ exhaust their respective sets, the right sides tend to zero and the nonnegative partial sums increase to the full sums. Thus $Y$ has the exact margins and total mass one.

Every fixed two-by-two rectangle is eventually included. Its four $J$ entries are fixed, finite and positive, so the minor identities pass to the entrywise quotient $U=Y/J$. If $U_{s\ell}=0$, the positive margins give a positive cell $U_{sv}$ in its row and a positive cell $U_{u\ell}$ in its column. Then

$$
U_{s\ell}U_{uv}=0,\qquad U_{sv}U_{u\ell}>0,
$$

contrary to equality of these products. With a single row or column the opposite margin already forces positivity. Every entry is also finite, so the pivot formula above gives positive scaling factors for $Y$. This proves existence, and uniqueness identifies every such $Y$ with $T$.

### From cellwise convergence to total variation

If convergence to $T$ failed at one cell, some subsequence would have error there bounded away from zero. It would still have a further subsequence converging cellwise to $T$, a contradiction. Thus the original sequence converges in every cell. For any finite rectangle $W=D\times V$, bound the absolute error outside $W$ by the sum of the two masses there to obtain

$$
\begin{aligned}
\|\bar X^{(n)}-T\|_1
&\le\sum_{(s,\ell)\in W}|\bar X^{(n)}_{s\ell}-T_{s\ell}|\\
&\quad+1-\bar X^{(n)}(W)+1-T(W).
\end{aligned}
$$

Convergence on the finite part bounds the upper limit of the left side by $2(1-T(W))$. Exhausting the product by such $W$ gives $\|\bar X^{(n)}-T\|_1\to0$. The difference has total mass zero, so its positive and negative parts each have half the sum of absolute values. The cells where the difference is positive attain the supremum of the absolute probability difference. Thus

$$
d_{\rm TV}(\bar X^{(n)},T)=\tfrac12\|\bar X^{(n)}-T\|_1\longrightarrow0.
$$

Uniqueness is independent of the choice of rectangles. Any finite side is eventually included in full and its normalizing mass stays at one thereafter. When both sides are finite, the entire array eventually equals $T$.

## Fixing the scale of the common weight at one occurrence {#ou-native-weight-ray}

Choose any occurrence $\ell_0$ and require $B_{\ell_0}=1$. From $U=T/J$ and any row $s_0$ we can read off

$$
\begin{aligned}
A_s&=U_{s\ell_0},\\
B_\ell&=U_{s_0\ell}/U_{s_0\ell_0}.
\end{aligned}
$$

This is the unique pair with that normalization, since reciprocal rescaling preserves $B_{\ell_0}=1$ only for $c=1$. Thus the choice of pivot row makes no difference. The [formula recovering the transition weight](appendix-a-native-factor-halving.md#ou-factor-half-margins) gives, on $I$,

$$
w(s)=F(s)A_s/r_s.
$$

Since $F(s)/r_s$ is fixed, finite and positive, the restrictions to $I$ of all weights from this construction form exactly the ray $cw$, $0<c<\infty$. Each multiple comes from $(cA,B/c)$. The set $I$ is countable, so adjoining any pointwise finite, strictly positive Borel function on $(0,1)\setminus I$ gives a Borel extension. The original choice of one on the complement is one example. Legal edges on $Q$ never sample these values.

### Which denominator belongs in a finite weight?

The chosen occurrence may enter late. Once both $s_0$ and $\ell_0$ are present, impose $B^{(n)}_{\ell_0}=1$ by taking

$$
\begin{aligned}
A^{(n)}_s&=U^{(n)}_{s\ell_0},\\
B^{(n)}_\ell&=U^{(n)}_{s_0\ell}/U^{(n)}_{s_0\ell_0}.
\end{aligned}
$$

Every fixed $s,\ell$ is eventually present. Cellwise convergence with each fixed positive denominator $J_{s\ell}$ gives convergence of the corresponding quotients. Since $U^{(n)}_{s_0\ell_0}\to U_{s_0\ell_0}>0$, we get $A^{(n)}_s\to A_s$ and $B^{(n)}_\ell\to B_\ell$. Changing the scale at each step can destroy convergence. For example, multiplying the row factors by $n$ and dividing the column factors by $n$ leaves the array unchanged but sends each fixed row factor to infinity.

On $s\in I_n$ we can use either the original row mass or its normalized restriction,

$$
\begin{aligned}
\widetilde w_n(s)&=\frac{F(s)A_s^{(n)}}{r_s},\\
\widehat w_n(s)&=\frac{F(s)A_s^{(n)}}{r_s^{(n)}}
=R_n\widetilde w_n(s).
\end{aligned}
$$

The column mass $P_n$ already enters the array through $p_\ell/P_n$. Once $B_{\ell_0}^{(n)}$ is fixed, there is no further column multiplier. Since $R_n\to1$, both expressions tend to $w(s)$ at each fixed $s\in I$. When both sides are finite, the factors and both weights equal their limits as soon as the rectangle is full. We define finite factors and weights only on included indices and never extend them by zero. The pointwise argument gives no uniform error bound or rate here.

### Do equal tilts merge two columns?

If $z_\ell=z_v=z$, the two columns of $J$ agree. Their column equations give

$$
0<\sum_s A_s s^z=\frac{p_\ell}{B_\ell}
=\frac{p_v}{B_v}<\infty.
$$

Consequently

$$
\begin{aligned}
B_\ell/B_v&=p_\ell/p_v,\\
T_{s\ell}/p_\ell&=T_{sv}/p_v\qquad(s\in I).
\end{aligned}
$$

The conditional law of the overlap is the same given either occurrence. Equality of the columns themselves and equality of their factors are each equivalent to $p_\ell=p_v$. Once both columns enter a finite array, the same calculation uses $p^{(n)}$ in place of $p$. The ratio remains $p_\ell/p_v$ because both masses are divided by $P_n$. Each sign and every multiplicity slot retain their own labels.

## Back to the stationary path with one draw {#ou-native-weight-lift}

On each legal addressed edge of overlap $s$, distribute the mass among occurrences using the same conditional probabilities $T_{s\ell}/r_s$. The specific formulas for $L$ and $w$ give

$$
\begin{aligned}
E(q,a,\ell)&=L(q,a)\frac{T_{s\ell}}{r_s}\\
&=c_{C(q)}B_\ell w(s)s^{z_\ell}.
\end{aligned}
$$

Set $E=0$ directly at forbidden slots without evaluating the weight there. Summing over $\ell$ recovers $L(q,a)$ on each edge by the row sums, giving source marginal $\mu$. At fixed $\ell$, summing over the addressed edges of one overlap gives $r_s T_{s\ell}/r_s=T_{s\ell}$. Summing down the column gives $p_\ell$. Tonelli's theorem allows these rearrangements of nonnegative terms.

Reversal with the mark fixed preserves $L$ and $s$, so $E(q,a,\ell)=E(M_a q,a^{-1},\ell)$. Write $\Pi(q,\ell)=\sum_a E(q,a,\ell)$. Pairing each address with its inverse gives the same joint law $\Pi$ for the destination and mark. By the [definition of the half-step kernel](appendix-a-native-factor-halving.md#ou-factor-half-degree),

$$
\begin{aligned}
D_{z_\ell}(q)&=\sum_{a\in\mathcal A(q)}
w(s_a(q))s_a(q)^{z_\ell},\\
\Pi(q,\ell)&=c_{C(q)}B_\ell D_{z_\ell}(q).
\end{aligned}
$$

Every row has at least one legal address and at most $64$, so both quantities are finite and strictly positive. We can therefore condition on every $(q,\ell)$. For a legal address,

$$
\frac{E(q,a,\ell)}{\Pi(q,\ell)}
=\frac{w(s_a(q))s_a(q)^{z_\ell}}{D_{z_\ell}(q)}
=K_{z_\ell}(q,a).
$$

Forbidden addresses have conditional probability zero. Multiplying the weight on $I$ by $c$ multiplies numerator and denominator by $c$ while dividing $B_\ell$ by $c$. Thus the kernel, marked flow and joint law all stay the same. Occurrences with equal tilts also give the same conditional edge law $E(\cdot,\cdot,\ell)/p_\ell$ by the normalized column identity above.

Draw $\ell$ once from $p$, then the initial state from $\Pi(q,\ell)/p_\ell$. At each step draw an address from $K_{z_\ell}$ and update to $M_a q$, keeping the original mark throughout. One step has marked edge law $E$ and returns the joint law $\Pi$ for the destination and mark. Starting at any instruction epoch therefore gives the same finite path probabilities, obtained by multiplying the initial law by the successive address probabilities. As in the [construction of the two-sided chain](appendix-a-native-factor-halving.md#ou-factor-half-suspension), row normalization lets us sum out the last step and stationarity the first. These consistent finite-dimensional laws determine the stationary path law. The finite rectangles serve only in the proof. Actual sampling uses the full law.

**Which row predicts the next step from a known source?** On the stationary path just constructed, the conditional probability of a mark at a known source $q$ is $\Pi(q,\ell)/\mu(q)$. Averaging the rows for the common weight $w(s)=F(s)A_s/r_s$ with these probabilities gives the address law

$$
\begin{aligned}
\sum_\ell \frac{\Pi(q,\ell)}{\mu(q)} K_{z_\ell}(q,a)
&=\frac{\sum_\ell E(q,a,\ell)}{\mu(q)}\\
&=\frac{L(q,a)}{\mu(q)}.
\end{aligned}
$$

By the [definition of the flow](#ou-native-weight-data), this is the zero-tilt row for the original weight $F$, since $\mu(q)=c_{C(q)}D_F(q)$. Now prescribe any source $q$ and use $F$ for one-step prediction. We write the weight explicitly on the [half-step kernel](appendix-a-native-factor-halving.md#ou-factor-half-degree) to distinguish it from the stationary construction. For each fixed $0\le z<\infty$ put

$$
\begin{aligned}
D_z^F(q)&=\sum_{a\in\mathcal A(q)} F(s_a(q))s_a(q)^z,\\
K_z^F(q,a)&=
\begin{cases}
F(s_a(q))s_a(q)^z/D_z^F(q)&a\in\mathcal A(q),\\
0&a\notin\mathcal A(q).
\end{cases}
\end{aligned}
$$

The guard admits $1/2$ and $2/3$ and never calls for $F(1)$. Since $1/2\le s<1$ on legal edges, we have $0<2^{-z}D_F(q)\le D_z^F(q)\le D_F(q)<\infty$. Hence each row sums to one and is positive exactly at the legal addresses.

If we draw the mark from the [same initial prior](#ou-native-weight-table) $p$ at every prescribed source, the first step at fixed gain $0<\kappa<\infty$ uses

$$
\overline K^F(q,a)=\sum_{\ell\in\Lambda}p_\ell K^F_{z_\ell}(q,a),
\qquad z_\ell=\kappa|\gamma_\ell|.
$$

The full Poisson preparation keeps both signs and every slot of the analytic multiplicity. When mixing centers, we normalize the law at each center first. Each $z_\ell$ is finite, and each conditional row is itself normalized by its own $D^F_{z_\ell}(q)$ before mixing. Nonnegativity lets us interchange the sums, giving $\sum_a\overline K^F(q,a)=\sum_\ell p_\ell=1$ with positive mass exactly on $\mathcal A(q)$. This needs no truncation or height moment. If a mark persists along a path, past readings can update its posterior. One-step prediction alone does not establish the Markov property over several steps after the mark is hidden.

**Which readings suffice for prediction?** Fix a list $P=(\mathbf p_1,\ldots,\mathbf p_m)$ with $1\le m<\infty$. Each pole $\mathbf p_j$ is a unit imaginary quaternion with real coordinates. Repetitions and antipodal pairs are allowed. We record the oriented vectors and put

$$
\begin{aligned}
\Phi_P(q)&=(q\mathbf p_j\bar q)_{j=1}^m,\\
X&=\Phi_P(Q)\subset (S^2)^m,\\
V&=\bigcap_{j=1}^m\mathbb R\mathbf p_j.
\end{aligned}
$$

Give $X$ the Borel structure inherited from Euclidean space. For $K=K_z^F$ or $\overline K^F$, the law of the next reading is

$$
\mathcal L_K(q,\cdot)=\sum_a K(q,a)\,\delta_{\Phi_P(M_a q)}.
$$

At each observed point we add all contributions, both when addresses share a successor and when different successors give the same reading. Even when [the output of a single gate depends on the hidden phase](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-native-memory), the combined probabilities can be independent of that phase. For example, when we sample legal original gates by overlap weight on the [signed Hurwitz orbit](appendix-h-native-reflection-and-elapsed-time.md#ou-native-hopf-orientation-reflection), $qi\bar q$ moves to each of the four signed coordinate directions perpendicular to it with probability $1/4$. Here we test the half-step law on all of $Q$.

**The following criterion holds separately for each fixed finite nonnegative tilt and for each full prior at each finite positive gain.** There exists a Borel probability kernel $H_K$ on $X$ satisfying

$$
H_K(\Phi_P(q),\cdot)=\mathcal L_K(q,\cdot)
\qquad(q\in Q)
$$

if and only if $V\cap\mathbb Q^3=\{0\}$. The kernel may depend on the law. Two nonparallel axes always suffice. For collinear poles prediction fails exactly when their line contains a nonzero rational vector. For example, $(1,2,0)/\sqrt5$ alone fails, although this direction distinguishes all $64$ addresses of the original gates [at one calibrated input](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts). The pole $(1,\sqrt2,0)/\sqrt3$ alone suffices because the ratio of its first two coordinates is irrational.

**Which rational sources share a reading?** A kernel requires $\mathcal L_K$ to be constant on each rational fiber. Conversely, given constancy, for each $x\in X$ choose any $q\in Q$ with $\Phi_P(q)=x$ and set $H_K(x,\cdot)=\mathcal L_K(q,\cdot)$. This defines the kernel uniquely, independently of the representative. Each row is a finite nonnegative sum of weighted point masses, and the weights sum to one. The set $X$ is countable and its singletons are relatively closed. Every subset is a countable union of singletons and hence Borel. Thus $x\mapsto H_K(x,B)$ is measurable for every $B\subseteq X$.

First take $q,r$ on the real unit sphere and write $h=\bar q r=x+u$ with scalar part $x$ and imaginary part $u$. Writing $r=qh$ and cancelling the common left factor $q$ gives the [commutation test for oriented readings](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts)

$$
\begin{aligned}
h\mathbf p_j-\mathbf p_j h&=2u\times\mathbf p_j,\\
\Phi_P(r)=\Phi_P(q)&\iff h\mathbf p_j=\mathbf p_j h
\quad(1\le j\le m)\\
&\iff u\in V.
\end{aligned}
$$

Two nonparallel poles give $V=\{0\}$ and hence $h=\pm1$, explaining why [two directions determine the rotation](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-gate-identification). For collinear poles, the real fiber consists of $q$ multiplied on the right by the unit circle in $\mathbb R\oplus V$. Repeating or reversing a pole adds no constraint. For $q\in Q$, the two products $r=qh$ and $h=\bar q r$ show that $r\in Q$ exactly when $h\in Q$. Thus if $V\cap\mathbb Q^3=\{0\}$, the rational fiber is precisely $\{q,-q\}$ even when the real fiber is a circle.

We still count the two sources separately. Since $M_a(-q)=-M_a q$, the overlaps, guards, weights and normalizing sums agree address by address. Also $\Phi_P(-M_a q)=\Phi_P(M_a q)$, so the observed rows agree. Mixing with the same prior preserves this equality term by term, giving the kernel in both cases.

**How can a hidden phase change the next reading?** In the remaining case, clear denominators in a nonzero rational direction and take the primitive integer vector $d$ pointing along $\mathbf p_1$. Put $D=|d|^2$. Every pole equals $\pm d/\sqrt D$. The rational relative quaternions are exactly $h=x+b d$ with $x,b\in\mathbb Q$ and $x^2+Db^2=1$. Indeed, dividing the corresponding coordinate of the imaginary part of $h$ by any nonzero coordinate of $d$ recovers $b$. Apart from $-1$ these quaternions are precisely

$$
h_t=\frac{1-Dt^2+2td}{1+Dt^2},\qquad t\in\mathbb Q.
$$

The numerator has squared norm $(1-Dt^2)^2+4Dt^2=(1+Dt^2)^2$. Conversely, when $x\ne-1$, substituting $t=b/(1+x)$ recovers $h$. This inverse formula gives distinct points for distinct parameters, so each such rational fiber is infinite. For positive integers $t$ the coefficient of $d$ is positive, so no two $h_t$ are antipodal.

Fix any $q\in Q$ and put $r_t=qh_t\in Q$. All have the same reading as $q$. To make the phase visible in one step, choose the first $\beta$ among $(1,1,1),(1,1,-1)$ that is not parallel to $d$. The two vectors are nonparallel, so at least one works. Take address $a=(\beta,\beta)$ and put $v=(3+\beta)/\sqrt{12}$. By the [rotor conjugation formula](appendix-a-native-factor-halving.md#ou-factor-half-midpoints), conjugation by $v$ rotates $d$ through $\pi/3$ about $\beta$ to give $d'=vd\bar v$. This angle neither fixes nor reverses the nonzero component perpendicular to $\beta$, so $d'$ is not parallel to $d$. We obtain

$$
\begin{aligned}
M_a r_t&=(M_a q)g_t,\\
g_t&=v h_t\bar v=\frac{1-Dt^2+2td'}{1+Dt^2},\\
Y_t&=\Phi_P(M_a r_t).
\end{aligned}
$$

If $Y_t=Y_k$, the relative quaternion $\bar g_k g_t$ of the successors must have imaginary part on $\mathbb R d$. That part also lies on $\mathbb R d'$ because $(d')^2=-D$ makes the plane $\mathbb R\oplus\mathbb R d'$ closed under conjugation and multiplication. Hence $\bar g_k g_t=\pm1$, or equivalently $h_t=\pm h_k$. For positive integer parameters this forces $t=k$.

Let $S=\{\Phi_P(M_b q):b\in\mathcal A(q)\}$. By positivity this is the entire support of either observed law from $q$, nonempty and of size at most $64$. Choose the least $t$ among $1,\ldots,66$ for which $Y_t$ lies outside $S\cup\{\Phi_P(q)\}$. Such a choice exists because at most $65$ points are excluded. Also $Y_t\ne\Phi_P(r_t)$, so $M_a r_t\ne r_t$ and address $a$ is legal at $r_t$.

In particular, at $q=1$ the set $S$ has at most $56$ points. Here $M_a1=1$ gives $Y_0=\Phi_P(1)$, and the same relative quaternion test rules out $Y_t=Y_0$ for positive integers $t$ since $g_0=h_0=1$ and $h_t\ne\pm1$. Thus the first $57$ positive integers suffice. Multiplying each vector reading by $\sqrt D$ reduces all equality tests to rational comparisons.

Write $r=r_t$ and put $\delta=\operatorname{dist}(Y_t,S)>0$. Using Euclidean distance, define a continuous function on all of $\mathbb R^{3m}$ by

$$
f(y)=\min\{1,\operatorname{dist}(y,S)/\delta\}.
$$

It vanishes on $S$ and equals one at $Y_t$. Every address contributes nonnegatively, so even at coincident readings there is no cancellation. Thus

$$
\begin{aligned}
\int f(y)\,\mathcal L_K(q,dy)&=0,\\
\int f(y)\,\mathcal L_K(r,dy)&\ge K(r,a)>0.
\end{aligned}
$$

We have two rational sources with the same reading and different laws for the next one. They need not communicate. Given $P$ and $q$, we have specified the other source, the address and the function. Taking $q=1$ makes the choice depend only on $P$. These witnesses work simultaneously for all the stated tilts, priors and gains, though the positive probability bound can depend on the law. The criterion concerns exact readings and gives no guarantee of stability at finite precision or of physical implementation.

**Returning to the stationary path, what is unique?**

Uniqueness concerns this $L$ and its split by scaling over overlaps. With just $\mu,p$ prescribed, the [general stationary couplings](appendix-a-native-factor-halving.md#ou-factor-half-margins) allow class mixtures depending on the mark, subject to the corresponding probability constraints and pointwise marginal equations. The comparison here does not establish uniqueness for those couplings. If we read the current source in ordinary time, [duration bias on the global raw clock](appendix-a-native-factor-halving.md#ou-factor-half-global-clock) still changes $\mu$.

Even with the source hidden, the overlap gives the duration $-\log s$ of the edge. To sample by elapsed time on the global clock, multiply each row by its duration and normalize the whole array once. For [each fixed-center Poisson preparation](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-poisson) this turns an infinite mean absolute ordinate at epochs into a finite mean. With infinitely many centers the answer depends on how much mass on short edges is available for zeros at great heights.

The construction supplies no physical selection of $L$, $\kappa$, a sampler or a master action. The [four-question balance sheet](README.md#sec-ou-0-1) remains at $4/4$ `MODEL` witnesses and $0/4$ derivations from one master connection with zero post-hoc fitting.
