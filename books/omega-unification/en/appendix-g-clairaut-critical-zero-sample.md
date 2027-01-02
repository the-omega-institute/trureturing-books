# Critical Clairaut calibration on a finite zero sample

How many calibration bands suffice for every common axis inner product on a fixed finite sample? Even as the catalogue grows, the worst loss can stay positive. A single accepted first reading can be sent into an arbitrarily small omitted band by changing the common axis inner product. The largest mass of a reading permitting this cancellation, multiplied by the threshold $t$, gives the exact feasibility boundary. At or above it, a short interval carrying too much mass forces a whole range of bands.

For the inclusive Riemann zero sample we derive a lower bound from this mechanism even below the discrepancy scale. At the first feasible tolerance for distinct equally weighted readings, a positive Fourier matrix gives the band count up to a bounded additive error. The spectral test remains valid under explicit deterministic moment errors. With repeated readings, the shortest span covering $q$ occurrences replaces the closest pair, where $q$ is the first count that exceeds the tolerance.

## The common rejection rule

The first and second readings come from two equal-angle quaternion lifts. If $n_1,n_2$ are unit imaginary quaternions and $q_a=z+\sqrt{1-z^2}\,n_a$, then $\operatorname{Re}(q_2q_1)=z^2-(1-z^2)c$ for $c=n_1\cdot n_2$. In particular $c=0$ squares the first reading, whereas $c=-1$ gives the rejected value one. The worst loss allows the same $c$ to vary across experiments.

Fix $r>0$, $\lambda=\sqrt2$, $b=\log\lambda$, $0<\sigma<b/3$, and $t>1$. For $0<\zeta<1$, write $-\log\zeta=(j-1)b+s$ with $j\ge1$ and $0\le s<b$. The decision $\Psi_t(\zeta)$ equals one precisely when
$$
 \sigma<s<b-\sigma,\qquad
 A_j(s)=\sqrt{1+\frac{(1+\lambda^j/(2r))^2}{e^{2s}-1}}>t .
$$
Reject $0,1$ and every equality. Write $j(\zeta)$ only for accepted scalars.

Let $\mu$ be any probability measure of finite support on the phase circle. Set $z=|\cos\pi x|$ and $w_c(z)=|z^2-(1-z^2)c|$. One $c\in[-1,1]$ applies to the whole sample. Combine all phases with the same first reading into a single atom of mass $p_z=\mu\{x:|\cos\pi x|=z\}$. Let $Z$ consist of the distinct positive-mass readings for which $\Psi_t(z)=1$. For a finite common set $F$ of positive indices, reject if either accepted scalar has its index outside $F$. The normalized loss at $c$ and the worst loss are
$$
 L_F(c)=t\sum_{\substack{z\in Z\\\Psi_t(w_c(z))=1}}
 p_z\,\mathbf1_{\{j(z)\notin F\ \text{or}\ j(w_c(z))\notin F\}},
 \qquad L(F)=\sup_{-1\le c\le1}L_F(c).
$$
This is the full minus the restricted exact frequency, times $t$. It is a sum of nonnegative losses.

Let $N_\mu(t,\varepsilon)$ be the smallest cardinality of a finite $F$ with $L(F)\le\varepsilon$, and use $+\infty$ when no such set exists. The model is the exact deletion test in [the terminal calibration chapter, (29), (35), (52) and (65)](https://github.com/the-omega-institute/trureturing-books/blob/317f72427c3d5fd356790f2a92cb16fdd5266e8d/books/omega-unification/en/appendix-g-terminal-clairaut-calibration.md). It compares the same sample before and after omission, with the set fixed before the axis inner product is chosen.

## Feasibility and finite reduction

::: {.theorem #thm-ou-finite-clairaut-feasibility title="Common-band feasibility for a weighted finite Clairaut sample" status="written-proof" proof="pf-ou-finite-clairaut-feasibility" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4781"}
**Theorem 1.** Put

$$
 Z_0=\{z\in Z:z^2\le1/2\},\qquad M=t\max_{z\in Z_0}p_z,
$$
where the empty maximum is zero. The least possible $L(F)$ over finite common sets is $M$, and it is attained. Thus at tolerance $\varepsilon\ge0$ a finite set exists exactly when $\varepsilon\ge M$. Moreover, there is a finite index bound $J$ depending on the sample and the test but independent of $\varepsilon$, such that for every finite $F$
$$
 L(F)=L(F\cap\{1,\dots,J\}).
$$
The minimum number of bands at each feasible tolerance is therefore determined by finitely many weighted inequalities.
:::

::: {.proof #pf-ou-finite-clairaut-feasibility}
For $z\in Z$, the signed second reading is affine with nonzero slope. Its zero is $c_z=z^2/(1-z^2)$, which lies in $[-1,1]$ exactly for $z\in Z_0$. The map $z\mapsto c_z$ is injective on $Z$. In this strict model the geometric endpoint $z^2=1/2$ has $z=\lambda^{-1}$ and $s=0$, so it fails the first trim. Thus all actual cancellation parameters of accepted first readings lie in $(0,1)$.

For $z\in Z_0$ and every sufficiently large $j$, take the band centre $m_j=\lambda^{1-j}e^{-b/2}$. It passes the strict trim and $A_j(b/2)>t$ for all large $j$. At
$$
 c=c_z-\frac{m_j}{1-z^2}
$$
we have $w_c(z)=m_j$ and $c\in[-1,1]$, with the approach from below also valid at the geometric endpoint. Pick such a $j$ outside the given finite set $F$. The entire atom $z$ is lost, so $L(F)\ge t p_z$. Maximizing gives $L(F)\ge M$.

For the reverse bound, choose pairwise disjoint relative neighborhoods of the finitely many $c_z$ with $z\in Z_0$. Off its own neighborhood each $w_c(z)$ has a positive minimum by compactness. For $z\in Z\setminus Z_0$ the minimum on the whole parameter interval is $2z^2-1>0$. Thus some $d>0$ has the property that $w_c(z)<d$ can occur only in the corresponding neighborhood, for at most one $z$ at a time. Include every first index $j(z)$ and every band meeting $[d,1]$. Any loss can now come only from one atom in $Z_0$, and is at most $M$. This proves attainment, also for $M=0$. If $Z$ is empty the empty set already works.

Shrink the neighborhoods further, keeping them disjoint. For each $z\in Z_0$ and each $y\in Z\setminus\{z\}$, we have $w_{c_z}(y)>0$. In a neighborhood of $c_z$ the values of $w_c(y)$ are bounded away from zero. Only finitely many band, trim and threshold endpoints occur in that range. Each is reached at most twice by the absolute value of a nonconstant affine function. Shrink the neighborhood so that, on each nonempty side of $c_z$, the decision at $y$ and its band index if accepted are constant. The value at $c_z$ itself may differ from either side and is kept separately. This simultaneous choice works because $Z$ is finite.

Choose $d$ again for the smaller neighborhoods. Take $J$ large enough to include all $j(z)$ and all bands meeting $[d,1]$. Let $F_0=F\cap\{1,\ldots,J\}$. Pointwise $L_{F_0}\ge L_F$. If strict inequality holds at some $c$, one accepted second reading $w_c(z)$ must have index above $J$, hence lie below $d$ and come from the single atom $z\in Z_0$ in its neighborhood. Since zero is rejected, $c$ lies on one of the nonempty sides of $c_z$.

Move to $c'$ on that same side with $w_{c'}(z)=m_k$ for sufficiently large $k>J$ outside $F$. This is possible because $m_k\downarrow0$ and both one-sided slopes have magnitude $1-z^2$. All other atoms retain their decisions and accepted indices, which are at most $J$ by disjointness. The atom $z$ is now accepted but omitted by $F$. Consequently $L_F(c')=L_{F_0}(c)$. If there was no strict inequality, the same value was already realized at $c$. Taking suprema gives $L(F)=L(F_0)$.

To obtain the finite inequalities, cut the parameter interval at the neighborhood boundaries and at all $c_z$ in the interval. Within each neighborhood, the central atom on either open side can also switch among finitely many bands of index at most $J$. Record their band, trim and threshold endpoints, as well as the boundary of the tail of indices above $J$. Outside the neighborhoods all second readings of $Z$ are bounded away from zero, so the same finite procedure applies. For the remaining central tail on each side, a sufficiently small accepted centre gives its largest loss, because every accepted tail index is omitted by $F_0$ and a rejected reading contributes zero. All other atoms there are constant on that side. Take a representative of each open cell and test each cut point separately. A sufficiently small accepted centre may be chosen once per nonempty side, independently of $F_0$. For each representative the loss inequality is the displayed sum with its corresponding indices, treating the tail as always omitted. This gives a finite minimization over subsets of $\{1,\ldots,J\}$ with no continuity assumption at the boundaries. It is a reduction in terms of exact real inputs, not a bit-complexity claim for comparing zero ordinates.

For each $z\in Z_0$, denote the constant loss from the other atoms on each sufficiently small side of $c_z$ by $B_z^-(F)$ or $B_z^+(F)$. On either side the limits satisfy
$$
 \liminf_{c\to c_z^\pm} L_F(c)=B_z^\pm(F),\qquad
 \limsup_{c\to c_z^\pm} L_F(c)=B_z^\pm(F)+t p_z .
$$
Indeed at $c=c_z\pm\lambda^{-k}/(1-z^2)$ the second reading is a rejected band boundary. At $c=c_z\pm m_k/(1-z^2)$ it is accepted and omitted for all sufficiently large $k$. These two sequences exhaust the possible contributions of the central atom, and the background is constant on each side. At $c_z$ itself the central atom is rejected, and the other atoms use their exact point decisions.

For $F_n=\{1,\ldots,n\}$, at every fixed $c$ the finite list of accepted readings is eventually included, so $L_{F_n}(c)\to0$. Yet the cutoff result gives $L(F_n)=M$ for all $n\ge J$: the cutoff set attains $M$ since it contains the truncation of an attaining set. Thus
$$
 \lim_{n\to\infty}\sup_c L_{F_n}(c)=M,\qquad
 \sup_c\lim_{n\to\infty}L_{F_n}(c)=0 .
$$
These values differ whenever a cancellable first reading is present. $\square$
:::

## The shortest interval above tolerance

For sufficiently large $t$, every accepted $z$ lies below $1/2$, as shown below. In this range $M=t\max_{z\in Z}p_z$, with the same empty-set convention. Put $P=t\sum_{z\in Z}p_z$ and, for $0\le\varepsilon<P$, define
$$
 \Delta_\varepsilon=
 \min_{\substack{S\subseteq Z\\ t\sum_{z\in S}p_z>\varepsilon}}
 \bigl(\max_{z\in S}z^2-\min_{z\in S}z^2\bigr).
$$
The minimum can use a consecutive block in squared-reading order, since adding intervening atoms preserves the diameter and only increases mass.

::: {.theorem #thm-ou-finite-clairaut-shortest-span title="Weighted shortest-span bounds for the Clairaut band count" status="written-proof" proof="pf-ou-finite-clairaut-shortest-span" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4782"}
**Theorem 2.** For all sufficiently large $t$, uniformly over finite samples and $\varepsilon\ge0$, the count is $+\infty$ for $\varepsilon<M$ and zero for $\varepsilon\ge P$. In the middle range $M\le\varepsilon<P$, set

$$
 R_\varepsilon=\#\{j(z):z\in Z,\ z<\Delta_\varepsilon/8\}.
$$
There is a constant $C=C(r,\sigma)$ such that
$$
 \frac{\log(1/(t\Delta_\varepsilon))}{b}-C
 \ \le\ N_\mu(t,\varepsilon)\
 \le\ \frac{\log(1/(t\Delta_\varepsilon))}{b}+C+R_\varepsilon .
$$
If every pair of distinct accepted first readings has combined normalized mass greater than $\varepsilon$, then $R_\varepsilon\le1$. In particular, for distinct equally weighted first readings of mass $1/n$, at $\varepsilon=t/n$ with at least two accepted readings,
$$
 N_\mu(t,t/n)=
 \frac{\log(1/(t\Delta_{t/n}))}{b}+O_{r,\sigma}(1),\qquad
 \Delta_{t/n}=\min_{z\ne y,\ z,y\in Z}|z^2-y^2|.
$$
The error is independent of the sample size and the minimum spacing. The defining mass inequality is strict even at $\varepsilon=M$.
:::

::: {.proof #pf-ou-finite-clairaut-shortest-span}
On the retained trim, for $\zeta=\lambda^{1-j}e^{-s}$, put
$$
 g(s)=\frac{\lambda e^{-s}}{2r\sqrt{e^{2s}-1}},\qquad
 g_*=g(b-\sigma)>0,\qquad H=4(g(\sigma)+1).
$$
The identity
$$
 \zeta A_j(s)=
 \sqrt{\zeta^2+\frac{(\zeta+\lambda e^{-s}/(2r))^2}{e^{2s}-1}}
$$
gives $g_*\le\zeta A_j(s)\le g(\sigma)+C_\sigma\zeta$ by the triangle inequality, where $C_\sigma=\sqrt{1+1/(e^{2\sigma}-1)}$. Thus every accepted scalar is at most $H/t$ for large $t$. Conversely every trimmed scalar strictly below $g_*/t$ passes the threshold. Increase the fixed lower bound on $t$ so $H/t<1/2$. All accepted first readings are then cancellable.

The infeasible case follows from Theorem 1. For $\varepsilon\ge P$ the empty set suffices.

Suppose now $M\le\varepsilon<P$. There is a minimizing set $S$ in the definition of $\Delta_\varepsilon$, and it contains at least two distinct readings because no single atom outweighs the tolerance. Write $\Delta=\Delta_\varepsilon$; then
$$
 0<\Delta\le H^2/t^2.
$$
Every subset of squared diameter strictly less than $\Delta$ has normalized mass at most $\varepsilon$. Positivity also permits taking all atoms between the two extreme readings of a minimizing set.

**Upper bound.** Take $d=\Delta/8$. Include every band whose closed scalar interval meets $[d,H/t]$ and every first index $j(z)$ with $z<d$. The cost is at most
$$
 \frac{\log(H/(td))}{b}+O(1)+R_\varepsilon
 =\frac{\log(1/(t\Delta))}{b}+O_{r,\sigma}(1)+R_\varepsilon.
$$
Every lost atom now satisfies $w_c(z)<d$. If $|c|>1/2$, then $w_c(z)\ge |c|-2H^2/t^2>d$ for large $t$. Otherwise $1+c\ge1/2$ and all lost squared readings lie in a single interval of length at most $4d=\Delta/2$. Their normalized total mass is at most $\varepsilon$, as required. Under the pair condition, each pair has squared separation at least $\Delta$. Two readings below $d$ would have squared separation less than $d^2<\Delta$, so there is at most one such reading.

**Lower bound.** Put $x_0=\min_{z\in S}z^2$. Choose a fixed $B>0$ with $2/B<b/2-\sigma$. For each centre in
$$
 B\Delta\le m_j\le g_* /(2t)
$$
take $c=(x_0-m_j)/(1-x_0)$. For large $t$, $c\in[-1,1]$ because $x_0\le H^2/t^2$ and $m_j=O(1/t)$. For every $z\in S$ we have
$$
 w_c(z)=m_j+(1+c)(z^2-x_0),\qquad
 0\le\log(w_c(z)/m_j)\le2\Delta/m_j\le2/B.
$$
Thus its residue is $b/2-\log(w_c(z)/m_j)$, strictly inside the trim of band $j$. Also $w_c(z)\le g_* /(2t)+2H^2/t^2<g_*/t$ for large $t$. All the atoms of $S$ pass the full joint test. If $j$ is omitted, their loss exceeds $\varepsilon$ regardless of the other indices. Every such $j$ is therefore forced. Their number is
$$
 \frac{\log(g_* /(2Bt\Delta))}{b}+O(1)
 =\frac{\log(1/(t\Delta))}{b}+O_{r,\sigma}(1).
$$
The interval spans many bands for large $t$ since $\Delta\le H^2/t^2$. This proves the bounds, including for sets with holes. At the stated equal-weight boundary every two distinct accepted readings outweigh the tolerance, so the minimizing span is the closest squared separation. $\square$

### The correction for very small first readings

Fix $\sigma=b/20$, any $r>0$, and a sufficiently large fixed $t$. Choose an odd index $j$ with $z_*=\sqrt{m_j}<g_*/t$, and choose it so that $m_j<g_*/t$ as well. The residues of $z_*$ and $m_j$ are $b/4$ and $b/2$, respectively. Both pass. Give $z_*$ mass $1/2$. Give each of $n$ other readings mass $1/(2n)$, choosing them at centres of distinct arbitrarily high bands. These positive readings are all accepted and can be made less than $z_*/2$.

At $\varepsilon=M=t/2$, an overweight set must contain $z_*$ and at least one other atom. Hence $3z_*^2/4\le\Delta_\varepsilon\le z_*^2$ independently of $n$. Write $c_*=z_*^2/(1-z_*^2)$. At $c=c_*$ the second reading of a sufficiently small first reading is arbitrarily close to $c_*$. We can ensure that $c_*$ itself is strictly accepted: choose $j$ large enough that $\log(c_*/m_j)=-\log(1-m_j)<b/2-\sigma$ and $c_*<g_*/t$. By choosing all the small first readings sufficiently small, their second readings at $c_*$ lie strictly inside this accepted interval and stay there in a common neighborhood of $c_*$.

For any finite $F$, take $c$ in that neighborhood with $w_c(z_*)=m_k$ for an arbitrarily large $k$ outside $F$. The lost mass of $z_*$ alone reaches $\varepsilon$. If even one of the small first indices is omitted, its atom is also lost at the same $c$ and the tolerance is exceeded. All $n$ indices are therefore forced. They can all be chosen below the scalar cutoff $\Delta_\varepsilon/8$ by requiring each first reading to be less than $3z_*^2/32$. This gives $R_\varepsilon=n$ even though $\log(1/(t\Delta_\varepsilon))$ stays bounded for fixed $t$. The obstruction uses the simultaneous first and second tests.

:::
## The inclusive zero sample

Use the [frozen classical RH premise](https://github.com/the-omega-institute/trureturing/blob/e63b1ebbbc1220fcf01fd696a1ffbb1c9a17aeaa/D5/S3/Zeros/GRH.lean#L18) and take $x_\gamma=\{\gamma\log2/(2\pi)\}$ for $0<\gamma\le T$. Write $n=N(T)$ for the total count, including multiplicities, and $L=\log T$. Here $\gamma$ runs over the positive ordinates of nontrivial zeros, braces denote fractional part, and $N_T$ denotes $N_\mu$ for their empirical phase measure. Group all occurrences giving the same $z$ into one atom of mass $m_z/n$, where $m_z$ is its integer count. Let $Z$ be the distinct accepted first readings and set
$$
 M_T(t)=\frac t n\max_{z\in Z} m_z,\qquad
 q=\left\lfloor\frac{\varepsilon n}{t}\right\rfloor+1 .
$$
Take the empty maximum to be zero. The constants below depend only on $r,\sigma$ and the absolute constant in the fixed zero-phase interval estimate.

::: {.theorem #thm-ou-finite-clairaut-zero-band-lower-bound title="Clairaut band lower bound below the zero phase discrepancy scale" status="written-proof" proof="pf-ou-finite-clairaut-zero-band-lower-bound" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/4783"}
**Theorem 3.** There exist $t_0>1$, $a>0$, $d>0$ and $C>0$ such that, for all sufficiently large $T$ and $t_0\le t\le a L$, a finite set is feasible exactly when $\varepsilon\ge M_T(t)$. Whenever

$$
 M_T(t)\le\varepsilon\le d\,t/L,
$$
the minimum obeys
$$
 N_T(t,\varepsilon)\ \ge\
 \frac{\log(nL/(tq))}{b}-C
 \ \ge\ \frac{\log(L/\varepsilon)}b-C-\frac{\log2}b .
$$
This interval can be empty for a particular sample. At the exact feasibility boundary, the first lower bound reads
$$
 \frac{\log\!\big(nL/[t(1+\max_{z\in Z}m_z)]\big)}b-C
$$
whenever the boundary is in the asserted range. The count is for exact omission on the same sample and one set for all axes.
:::

::: {.proof #pf-ou-finite-clairaut-zero-band-lower-bound}
By the [fixed phase discrepancy estimate](https://github.com/the-omega-institute/trureturing-books/blob/a15b5197ce6fc69451e4f6048fcde44e324272e5/books/omega-unification/en/appendix-g-clairaut-axis-tolerance.md#L538) there is a constant $D$ such that a circle interval has empirical mass within $D/L$ of its length, uniformly in the endpoints.

For completeness, this interval estimate follows directly from the [varying-base Landau bound in Appendix C.1](https://github.com/the-omega-institute/trureturing-books/blob/c1bff2555eaf9836bac2f916200307d4e54531ca/books/omega-unification/en/appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). Put $H_0=\lfloor L/(2\log2)\rfloor$. For $1\le h\le H_0$ the base $2^h$ is a prime power at most $\sqrt T$. Divide the bound by $n2^{h/2}$, using RH and $n\asymp TL$. This gives
$$
 \left|\frac1n\sum_{0<\gamma\le T}e^{2\pi i h x_\gamma}\right|
 \ll \frac{2^{-h/2}}{L}+\frac{2^{h/2}L}{T}.
$$
The Erdős–Turán interval inequality bounds the discrepancy by an absolute constant times $1/(H_0+1)$ plus the sum of these mode bounds divided by $h$. The first series is $O(1/L)$ and the second is $O(L T^{-3/4})$ by the geometric series. This also handles open intervals by approximation from within by half-open intervals, with convergence of the empirical masses for the finite sample.

Put $s_-=b/4+\sigma/2$, $s_+=b-s_-$, so $\sigma<s_-<s_+<b-\sigma$, and $\beta_\pm=\exp(b/2-s_\pm)$ with $\beta_->\beta_+>0$. Let $m_j=\lambda^{1-j}e^{-b/2}$ be the band centres.

Choose a fixed $A>0$ large enough that $(\beta_--\beta_+)A/(\pi\lambda)>2D+1$. Take the largest centre at most $A/L$, which satisfies
$$
 A/(\lambda L)< m_j\le A/L
$$
for large $L$ by the geometric progression. Use one open phase interval corresponding to
$$
 \beta_+ m_j< z<\beta_-m_j
$$
on the side $1/2<x<1$. Its residue lies in $(s_-,s_+)$, and all these first readings are accepted if $a\beta_- A<g_*$. The phase interval has length at least $(\beta_--\beta_+)m_j/\pi$ because $|dz/dx|\le\pi$. Its empirical mass is therefore at least $B/L$ for some fixed $B>0$. Thus it contains $m\ge Bn/L$ zero occurrences, and their squared readings fill an interval of length at most $W/L^2$ with $W=(\beta_- A)^2$.

Choose $0<d<B/4$. As $n/L\to\infty$ by the Riemann–von Mangoldt count, for sufficiently large $T$ the tolerance bound gives
$$
 q\le d n/L+1\le Bn/(2L)\le m/2 .
$$
Sort the $m$ occurrences by squared reading and take $\lfloor m/q\rfloor$ disjoint consecutive blocks of $q$ occurrences. Equal readings are allowed in the sorted list. The sum of the squared diameters of these blocks is at most $W/L^2$ by telescoping the disjoint spans. One block has squared diameter at most
$$
 \frac{W}{L^2\lfloor m/q\rfloor}
 \le\frac{2W q}{B n L}.
$$
The set of its distinct readings has normalized total mass at least $tq/n>\varepsilon$ after all occurrences of each reading are included. Since $\varepsilon\ge M_T(t)$, the block cannot consist solely of one repeated reading. Its squared diameter is therefore positive. The shortest squared span $\Delta_\varepsilon$ carrying more than the allowed mass exists and satisfies $0<\Delta_\varepsilon\le 2Wq/(BnL)$. In particular the tolerance is below the total accepted first mass.

Theorem 2 gives $N_T(t,\varepsilon)\ge\log(1/(t\Delta_\varepsilon))/b-O_{r,\sigma}(1)$. Inserting the span bound gives the first inequality. The shell contains an occurrence, so feasibility implies $\varepsilon n/t\ge1$ and $q\le2\varepsilon n/t$. This gives the second inequality. $\square$

### The folded separation

Theorem 2 gives the upper bound $\log(1/(t\Delta_\varepsilon))/b+C+R_\varepsilon$, with $R_\varepsilon$ the number of distinct accepted first band indices with $z<\Delta_\varepsilon/8$. If every accepted first reading is distinct among occurrences, then at $\varepsilon=t/n$ every pair of distinct readings exceeds tolerance, $R_\varepsilon\le1$, and $\Delta_\varepsilon$ is the closest squared separation. The microscopic quantity here is a separation of *folded phases*. In fact let $\alpha=\log2/(2\pi)$ and $u_\gamma=\|x_\gamma-1/2\|_{\mathbb R/\mathbb Z}$, with $\|\cdot\|_{\mathbb R/\mathbb Z}$ the distance to the nearest integer. Then $z_\gamma=\sin(\pi u_\gamma)$ and

$$
 \big|z_\gamma^2-z_{\gamma'}^2\big|
 \asymp
 (u_\gamma+u_{\gamma'})\,
 \min\!\left\{\big\|\alpha(\gamma-\gamma')\big\|_{\mathbb R/\mathbb Z},
              \big\|\alpha(\gamma+\gamma')\big\|_{\mathbb R/\mathbb Z}\right\}
$$
uniformly over accepted first readings at sufficiently large $t$. Indeed $u_\gamma,u_{\gamma'}=O(1/t)$. On writing $x_\gamma=1/2\pm u_\gamma$ and likewise for $x_{\gamma'}$, the smaller of the two circle distances is $|u_\gamma-u_{\gamma'}|$. The identity $\sin^2 A-\sin^2 B=\sin(A+B)\sin(A-B)$ then gives the comparison with absolute constants, including equality.

The ordinary gap between two consecutive ordinates accounts for only one possible way of getting close. The sum of two ordinates and differences modulo the clock period also enter. At $\varepsilon$ comparable to $t/L$, the lower order agrees with the order in (66) of the terminal calibration chapter where that result applies. Indeed both logarithmic expressions then equal $(2\log L-\log t)/b+O(1)$.

### What interval discrepancy alone can force

The interval estimate by itself permits finite samples attaining this lower order throughout the stated small-tolerance regime. Here the ambient samples are abstract phase sets. Fix a sequence of even $n$ and $D_0\downarrow0$ with $nD_0\to\infty$, and put
$$
 u_k=D_0+\frac{1/2-D_0}{n}\left(k+\tfrac12\right),
 \qquad x_k=\tfrac12+(-1)^k u_k,\qquad 0\le k<n .
$$
Give every phase weight $1/n$. Both sides of $1/2$ contain $n/2$ evenly spaced points. The folded ordinates $u_k$ fill one equally spaced list and all first readings $z_k=\sin\pi u_k$ are distinct. For any circle interval, intersect it with the two arcs left after removing $(1/2-D_0,1/2+D_0)$. Counting each resulting real interval on either grid differs from its uniform mass on the two remaining arcs by $O(1/n)$, uniformly including open and closed endpoints. This follows because a grid interval count differs from its length divided by the grid spacing by at most two. The probability measure uniform on the two remaining arcs differs from uniform circle mass by at most $2D_0$ on every measurable set, by conditioning on the allowed arcs. Thus the circle interval discrepancy is $O(D_0+1/n)=O(D_0)$.

Take $t_0\le t\le a_0/D_0$ and $t/n\le\varepsilon\le d_0tD_0$, with fixed sufficiently small $a_0,d_0>0$. Repeat the shell and block proof with $L=1/D_0$ and the last discrepancy bound. It uses only $nD_0\to\infty$ and gives $\Delta_\varepsilon\ll qD_0/n$ as well as a nonempty accepted set. Each accepted $u_k$ lies in $[D_0,1/4]$ for sufficiently large $t_0$, since $z_k\le H/t$. The derivative $\pi\sin(2\pi u)$ of $\sin^2(\pi u)$ is at least $4\pi D_0$ there, using $\sin v\ge2v/\pi$ on $[0,\pi/2]$. A set of mass exceeding tolerance contains at least $q$ distinct readings. Its $u$-span is at least $(q-1)(1/2-D_0)/n$. Since $q\ge2$, its squared-reading span is at least a constant times $qD_0/n$. Therefore $\Delta_\varepsilon\asymp qD_0/n$.

Since $q/n\le d_0D_0+1/n$, the span is $O(D_0^2)$. Every first scalar is at least $\sin(\pi D_0)\ge2D_0$, so $R_\varepsilon=0$ for small $D_0$. The weighted span bounds give
$$
 N_\mu(t,\varepsilon)=\frac{\log(n/(tqD_0))}{b}+O_{r,\sigma}(1).
$$

For comparison, an abstract phase set can have much larger critical count at the same discrepancy order.

Fix $r,\sigma$ as in the theorem. Take $n$ equal masses $1/n$ on the circle, starting with the grid $k/n$, $0\le k<n$. Move two of the points to distinct phases in the interior of the same accepted first band, on the same side of $1/2$, separated in squared reading by $0<\delta<e^{-n^2}$. Such a band exists for every $t$, and the phase positions can avoid the finitely many existing first readings. Perturb the other grid points by less than $n^{-2}$ to avoid all equal absolute cosines, including those of the chosen pair. The grid has interval discrepancy at most $2/n$. The two moved points add at most $2/n$, and the tiny perturbations affect only the grid points within $n^{-2}$ of the two endpoints, at most four more. The discrepancy is therefore at most $8/n$, even with endpoint atoms.

Take $t=\sqrt n$. The accepted set contains at least the two chosen readings, and the critical tolerance is $t/n$. Therefore
$$
 N_\mu(t,t/n)\ \ge\ \frac{n^2-\log t}{b}-C.
$$
The Haar expression at this tolerance grows only logarithmically in $n$. This example can use an arbitrarily smaller positive $\delta$ without increasing the discrepancy bound. It shows why a uniform interval estimate alone cannot give a logarithmic count at the feasibility boundary. For the actual inclusive zero sample with distinct first readings and no repeated ordinates, the same theorem reduces the critical count to the closest squared separation among accepted readings. No claim about such separation or multiplicities of zeta zeros is needed for the example.
:::

## A spectral test at the feasibility boundary

Let the sample have $n$ occurrences of weight $1/n$. Assume that each accepted first reading occurs once, and that there are $m\ge2$ accepted first readings $z_1,\ldots,z_m$. The excluded readings may repeat. Put $y_j=z_j^2$ and use the unnormalized moments
$$
 P_\ell=\sum_{j=1}^m e^{2\pi i\ell y_j},\qquad \ell\in\mathbb Z.
$$
For $K\ge1$ let $w_k=(K-|k|)/K^2$ for $|k|<K$, so $\sum_k w_k=1$. Form the Hermitian matrix
$$
 A_K=\big(\sqrt{w_k w_l}\,P_{k-l}\big)_{|k|,|l|<K},
 \qquad
 K_*=\min\{K\ge1:\lambda_{\max}(A_K)\le5/4\}.
$$
Here $K$ is an integer, and the minimum is a first crossing. The definition does not require monotonicity.

::: {.theorem #thm-ou-finite-clairaut-fejer-bandwidth title="Fejer first-crossing test for the critical Clairaut band count" status="written-proof" proof="pf-ou-finite-clairaut-fejer-bandwidth" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/4784"}
**Theorem 4.** For sufficiently large $t$ depending only on $r,\sigma$, the first crossing exists. At the critical tolerance $t/n$ the minimum number of bands is

$$
 N_\mu(t,t/n)=\frac{\log(K_*/t)}b+O_{r,\sigma}(1).
$$
The implicit bound is uniform in the sample size and in the spacing. In fact, with $\Delta=\min_{i\ne j}|y_i-y_j|$,
$$
 \frac1{2\Delta}< K_*\le\left\lceil\frac2\Delta\right\rceil .
$$
Only moments of orders $|\ell|\le2(K_*-1)$ enter the matrices up to the crossing. This is an exact spectral criterion with a bounded additive error in the band count, not a claim of a bounded number of moments at all heights.
:::

::: {.proof #pf-ou-finite-clairaut-fejer-bandwidth}
By the pointwise norm estimate in Theorem 2, $0<z_j\le H/t$ for a fixed $H=H(r,\sigma)$. Take $t$ large enough that all $y_j\in(0,1/4)$. Their pair distances are then ordinary absolute differences, without any shorter wrap around the circle.

Let $V_{kj}=\sqrt{w_k}e^{2\pi i k y_j}$. Then $A_K=VV^*$ is positive semidefinite and has the same nonzero eigenvalues as $G_K=V^*V$. The entries of $G_K$ are
$$
 (G_K)_{ij}=F_K(y_j-y_i),\qquad
 F_K(u)=\frac1{K^2}\left|\sum_{k=0}^{K-1}e^{2\pi i k u}\right|^2
       =\left(\frac{\sin\pi Ku}{K\sin\pi u}\right)^2 ,
$$
with the continuous value $1$ at integers. This is the Fejér kernel normalized to one at its peak. The triangular weights follow by counting the $K-|k|$ ordered pairs of indices with difference $k$.

Choose a closest pair. If $K\Delta\le1/2$, the inequalities $\sin v\ge 2v/\pi$ on $[0,\pi/2]$ and $\sin v\le v$ for $v\ge0$ give $F_K(\Delta)\ge4/\pi^2$. The unit vector supported equally on that pair has Rayleigh quotient $1+F_K(\Delta)>5/4$. Thus every such $K$ is below the first crossing.

For the converse, order the squared readings. The $h$-th neighbor on either side of a given entry lies at distance at least $h\Delta$. For $0<|u|\le1/2$, $|\sin\pi u|\ge2|u|$, so $F_K(u)\le1/(4K^2u^2)$. Consequently every off-diagonal row sum satisfies
$$
 \sum_{j\ne i}|(G_K)_{ij}|
 \le\frac{2}{4K^2\Delta^2}\sum_{h=1}^\infty h^{-2}
 =\frac{\pi^2}{12K^2\Delta^2}.
$$
The diagonal is one. The maximum absolute row-sum bound for a real symmetric matrix gives $\lambda_{\max}(G_K)\le1+\pi^2/(12K^2\Delta^2)$. For $K\Delta\ge2$ this is strictly below $5/4$. This proves existence and both bounds on $K_*$.

Each accepted atom has normalized mass $t/n$. Every pair outweighs this tolerance, while no single atom does. The equal-weight band count in Theorem 2 is therefore $\log(1/(t\Delta))/b+O_{r,\sigma}(1)$. The two inequalities give $1/2<K_*\Delta\le2+\Delta\le9/4$, so replacing $\Delta^{-1}$ by $K_*$ changes the logarithm by a bounded amount. This proves the stated formula. $\square$

### The moments of accepted zero phases

For the inclusive zero sample under the frozen classical RH premise, $n=N(T)$, $x_\gamma=\{\gamma\log2/(2\pi)\}$, and $y_\gamma=(1+\cos(\gamma\log2))/2$. The test uses the moments
$$
 P_\ell=(-1)^\ell\sum_{\substack{0<\gamma\le T\\ z_\gamma\ {\rm accepted}}}
 \exp(i\pi\ell\cos(\gamma\log2)).
$$
These are moments after the strict first-reading selection and the quadratic change of variable. They differ from the unfiltered Landau sums $\sum_{0<\gamma\le T}e^{i\ell\gamma\log2}$. If all accepted first readings are distinct among occurrences, the block argument for Theorem 3 gives $\Delta\ll1/(n\log T)$ at tolerance $t/n$ for sufficiently large $T$ and $t_0\le t\le a\log T$. The spectral crossing then satisfies $K_*\gg n\log T$. No separation estimate is inferred from the low-frequency Landau modes.

If an accepted first reading repeats, the two identical columns of $V$ give a Rayleigh quotient of two for every $K$ when the repeated occurrences are kept. In that case the tolerance $t/n$ is infeasible by Theorem 1 at sufficiently large $t$, and no such crossing occurs. With no accepted reading, the empty set suffices. With one accepted occurrence the empty set also suffices at tolerance $t/n$. These cases explain the two-reading hypothesis.
:::

## Stability and the cost of a frequency cap

Use the hypotheses of Theorem 4, so each accepted first reading occurs once and there are at least two. Write $\Delta$ for the smallest difference of their squares and $b=\log\sqrt2$. Suppose a single sequence of reported moments satisfies

$$
 \widehat P_{-\ell}=\overline{\widehat P_\ell},\qquad
 |\widehat P_\ell-P_\ell|\le\eta
$$
for every order used. A sequence without the symmetry can first be averaged with its conjugate reflection, which preserves the bound. Define $\widehat A_K$ by substituting the reports into $A_K$, and let $\widehat K$ be the first integer $K\ge1$ with $\lambda_{\max}(\widehat A_K)\le5/4$.

::: {.proposition #prop-ou-finite-clairaut-moment-stability title="Deterministic moment stability of the critical Clairaut spectral test" status="written-proof" proof="pf-ou-finite-clairaut-moment-stability" repository="https://github.com/the-omega-institute/trureturing-books" source="Proposition 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/4785"}
**Proposition 5.** If $\eta\le1/32$, then

$$
 \frac1{2\Delta}<\widehat K\le\left\lceil\frac2\Delta\right\rceil,\qquad
 N_\mu(t,t/n)=\frac{\log(\widehat K/t)}b+O_{r,\sigma}(1).
$$
It suffices to have the error bound through order $2(\lceil2/\Delta\rceil-1)$. At a finite observation cap a crossing already seen obeys the same inequalities provided all orders through the crossing were measured. If there is no crossing through an integer cap $K_{\max}$, then $K_{\max}<\lceil2/\Delta\rceil$, hence $\Delta<2/K_{\max}$. Here the cap is on matrix bandwidth, so a full scan through $K_{\max}$ requires orders through $2(K_{\max}-1)$.
:::

::: {.proof #pf-ou-finite-clairaut-moment-stability}
Let $E_K=\widehat A_K-A_K$. For a unit vector $v$,
$$
 |v^*E_K v|
 \le \eta\left(\sum_{|k|<K}\sqrt{w_k}|v_k|\right)^2
 \le\eta
$$
because $\sum_k w_k=1$. The largest eigenvalues therefore differ by at most $\eta$. At $K\Delta\le1/2$ the exact eigenvalue is at least $1+4/\pi^2$. At $K\Delta\ge2$ it is at most $1+\pi^2/48$. The inequalities
$$
 \frac4{\pi^2}-\frac1{32}>\frac14,\qquad
 \frac{\pi^2}{48}+\frac1{32}<\frac14
$$
follow already from $\pi^2<10$. They give the two crossing bounds and hence the count. If two accepted occurrences coincide, the exact eigenvalue is at least two at every bandwidth and the reported eigenvalue exceeds $5/4$ throughout.

For normalized moments $P_\ell/n$ the sufficient absolute error is $1/(32n)$. The bound is on the moments of the exact accepted sample. It presupposes the selection of the accepted readings and does not treat perturbations that change which readings pass the strict test.
:::

### Indistinguishable finite reports

Fix $r,\sigma$ and a sufficiently large $t$. Choose $y_0$ in the interior of an accepted squared-first-reading interval, so there is a fixed $s_0>0$ with $[y_0,y_0+s_0]$ contained in this interval. For any integer $B\ge1$, any $\eta>0$ and any $d$ with
$$
 0<d<\min\{s_0,\eta/(\pi B)\},
$$
compare two samples of size two with squared first readings $(y_0,y_0+d)$ and $(y_0,y_0+d')$, where $0<d'<d$. Every specified reading is attained by a phase on the circle, and all pass the first test. Both samples have critical tolerance $t/2$.

For $|\ell|\le B$ their unnormalized moment difference has modulus
$$
 |e^{2\pi i\ell d}-e^{2\pi i\ell d'}|\le2\pi B(d-d')<2\eta.
$$
The componentwise midpoint is a common Hermitian record compatible with both at error $\eta$. Yet the difference between their critical band counts is $\log(d/d')/b+O_{r,\sigma}(1)$, which can exceed any prescribed constant by decreasing $d'$. A finite frequency cap therefore cannot give a uniform additive guarantee under positive deterministic error. More quantitatively, for a fixed additive error target, take $d'=d e^{-Rb}$ with a fixed sufficiently large $R$ depending only on that target and the constant in the band-span bound. No estimator based on orders through $B<\eta/(\pi d)$ can meet the target on both samples. For fixed positive error in the stable range this is the same inverse-spacing order as the spectral upper bound. Indeed, choose $R$ larger than twice the target plus twice the uniform error bound in Theorem 2 for the equal-weight formula. The two admissible count intervals are then disjoint, although the same reported moments can occur in either experiment.

This obstruction concerns arbitrary finite phase samples and bounded moment errors. It neither supplies a near-collision among actual $\zeta$ zeros nor uses error in the full-slot physical calibration.

### A spectral test with repeated readings

The same matrices also handle a tolerance that permits several coincident occurrences. Use $n$ equally weighted occurrences as in Theorem 4, now allowing repetitions. Keep all $m$ accepted occurrences in the moment sum, and set $q=\lfloor\varepsilon n/t\rfloor+1$. Take $t$ as in Theorem 4. If $q>m$, the empty set suffices. If $q\le m$ and some reading occurs at least $q$ times, Theorem 1 gives infeasibility, and those identical columns give an eigenvalue lower bound $q$ at every bandwidth. In the remaining case $2\le q\le m$ and every multiplicity is less than $q$.

::: {.corollary #cor-ou-finite-clairaut-repeated-readings title="Repeated-reading spectral test for Clairaut calibration" status="written-proof" proof="pf-ou-finite-clairaut-repeated-readings" repository="https://github.com/the-omega-institute/trureturing-books" source="Corollary 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/4786"}
**Corollary 6.** Sort the accepted squared readings with repetitions as $y_1\le\cdots\le y_m$. Put
$$
 \Delta=\min_{1\le i\le m-q+1}(y_{i+q-1}-y_i),\qquad
 K_q=\min\{K\ge1:\lambda_{\max}(\widehat A_K)\le q-3/4\}.
$$
Here the moment errors satisfy the symmetry and $1/32$ bound of Proposition 5 through order $2(\lceil2\sqrt q/\Delta\rceil-1)$, including the option of exact observations. Then $\Delta=\Delta_\varepsilon>0$ and
$$
 \frac1{4\sqrt q\,\Delta}<K_q\le\left\lceil\frac{2\sqrt q}{\Delta}\right\rceil,\qquad
 N_\mu(t,\varepsilon)=\frac{\log(K_q/t)}b+O_{r,\sigma}(1+\log q+R_\varepsilon),
 \qquad R_\varepsilon\le q-1.
$$
In particular, for each fixed $q$ the count has a bounded additive error. For the inclusive zero sample at its feasibility threshold, $q=1+\max_{z\in Z}m_z$. Thus this version applies with repetitions whenever at least $q$ occurrences pass.
:::

::: {.proof #pf-ou-finite-clairaut-repeated-readings}
Exceeding tolerance means covering at least $q$ occurrences. The shortest such span covers a consecutive block of $q$, and including all ties at its endpoints leaves the span unchanged. No block of $q$ is constant. If $q$ occurrences had $z<\Delta/8$, their squares would span less than $\Delta^2/64<\Delta$. This proves the bound on $R_\varepsilon$.

For $|u|\le\Delta$ and $K\Delta\le1/(4\sqrt q)$, the sine bounds $\sin v\ge v-v^3/6$ and $\sin v\le v$ for $0\le v\le\pi/2$ give
$$
 F_K(u)\ge1-\frac{\pi^2 K^2\Delta^2}{3}.
$$
The formula includes $u=0$ by continuity. The unit vector constant on a minimizing block of $q$ and zero elsewhere gives a Rayleigh quotient at least $q-\pi^2/48$. Even after subtracting $1/32$ this exceeds $q-3/4$.

For the other direction, split the ordered list into $q-1$ classes by index modulo $q-1$. Consecutive members of a class are separated by at least $\Delta$ by its definition. Apply the row-sum estimate of Theorem 4 separately to the moment matrix of each class. The exact matrix is their sum, so
$$
 \lambda_{\max}(A_K)\le(q-1)\left(1+\frac{\pi^2}{12K^2\Delta^2}\right).
$$
At $K\Delta\ge2\sqrt q$ the right side is at most $q-1+\pi^2/48$. Adding $1/32$ still leaves it below $q-3/4$. This proves the first crossing bounds without a monotonicity assumption. Since $\Delta<1/4$, they give $|\log(K_q\Delta)|=O(1+\log q)$. Theorem 2 now gives the count. $\square$
:::
