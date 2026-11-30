# Chosen-Level Central Characters and Hecke Projections

The [definite type occurrence and split Hecke separation](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram) extend to projections for the entire chosen-level center. The arguments below are manual derivations.

**Can these split coefficients resolve the entire chosen-level central character?** Write $A=\prod_w k_w^\times$ for the center of the chosen residue group. For $a\in A$, repeat the ray-class construction with $\alpha\equiv a_w$ at each chosen $w$ and $\alpha\equiv1$ at every chosen conjugate. The chosen places and their conjugates are disjoint. After dividing the resulting top Hecke operator by its archimedean scalar $\chi_\infty(\alpha/\bar\alpha)$, the action on the level space is inverse translation by $a$. If $a$ has order $m$, write this normalized operator as $U_a$. For a target central character $\eta$, the expression
$$
E_{a,\eta}=\frac1m\sum_{j=0}^{m-1}\eta(a)^j U_a^j
$$
acts as one on types with $\omega(a)=\eta(a)$ and zero on all other types. The operators for generating elements of $A$ commute because they act by translations in this center. The product of their projections selects precisely the central-character subspace.

A central-character projection can contain more than one positive primitive type. At a chosen residue field of size $q$, the fully primitive exponents are the units modulo $q^r-1$, and their restriction to $k_w^\times$ is the exponent modulo $q-1$. The reduction on unit groups is surjective by the Chinese remainder theorem, with each fiber of size $\varphi(q^r-1)/\varphi(q-1)$. Multiplication by $q$ has orbit length $r$ on unit exponents and keeps the scalar character, so each primitive scalar character occurs on $\varphi(q^r-1)/(r\varphi(q-1))$ fully primitive labels. This exceeds one here. The data give $r\ge3$ and $q\ge128$ from the chosen prime congruence and $2^s\mid N_1$. The elementary bound $\varphi(n)\ge\sqrt{n/2}$ follows by multiplying the prime-power bounds. Consequently the label count is at least $\sqrt{(q^r-1)/2}/[r(q-1)]$, which exceeds one for $r=3$ and increases with $r$. [Admissible data](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean#L39-L55) · [Green labels](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/Lib/LocalGL/Green/FrobeniusOrbits.lean#L37-L77)

Starting from one positive balanced tuple, change one chosen label within this scalar-character fiber. The chosen-level central characters agree, and both tuples contribute the same positive identity-orbit multiplicity. Every constructed central probe therefore gives the same scalar on them. Their sets of occurring full spherical eigensystems are disjoint by label rigidity. Identifying a separating place and coefficient requires additional Hecke data.

## A normalized signed zero reading within one central character {#ou-hecke-primitive-type-clock}

`ARGUED` Recover one irreducible type within a common scalar central character using the full chosen residue group $H=\prod_w\mathrm{GL}_r(k_w)$. Let $V_g$ be the [unitary target action](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram) of $g\in H$ on the definite auxiliary lift, and take an occurring irreducible type $\tau$ of character $\chi_\tau$. The group-algebra projection and its associated involution are
$$
E_\tau=\frac{\dim\tau}{|H|}\sum_{g\in H}\overline{\chi_\tau(g)}\,V_g,
\qquad J=2E_\tau-I.
$$
Character orthogonality gives the identity on the $\tau$ summand and zero on every other type. Unitarity makes this an orthogonal projection. By lift equivariance and injectivity, a nonzero pure source vector of type $\tau$ lifts to a nonzero $+1$ vector of $J$. A nonzero pure source vector from the other occurring type lifts to a $-1$ vector. Both types can have the same scalar character on the center of the residue group.

`MODEL` For a zero $\tfrac12+i\gamma$ on the critical line, use the Cayley phase $c_\gamma=(\tfrac12+i\gamma-1)/(\tfrac12+i\gamma)$. Prepare an auxiliary two-state system in $(|0\rangle+c_\gamma|1\rangle)/\sqrt2$ with the lifted state. On the auxiliary factor let $Y|0\rangle=i|1\rangle$ and $Y|1\rangle=-i|0\rangle$. The expectation of $J\otimes Y$, normalized by the total intensity of that same lift, is
$$
\pm\operatorname{Im}c_\gamma=\pm\frac{\gamma}{\gamma^2+1/4}.
$$
At a known positive ordinate the sign distinguishes the two types. When both the type and the ordinate sign are unknown, reversing them together preserves the reading. The numerator contains $\|Lx\|^2$ times the displayed signed reading. The denominator is $\|Lx\|^2$, so this readout uses no cross terms from the polarized Gram matrix. It requires a chosen product preparation and access to the indicated measurement on the nonzero lift. The [eight certified positive zeros in $[14,44]$](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes) give an absolute reading of at least $176/7745$ for either type, since $\gamma/(\gamma^2+1/4)$ decreases for $\gamma>1/2$. For every nontrivial zero of the Riemann zeta function, [classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) supplies the critical-line assumption. A separating numerical Hecke coefficient away from the chosen places and a physical arc realization remain separate problems.

`MODEL` A second experiment uses one conjugacy class in the chosen residue group. Choose $g\in H$ and draw $a$ uniformly from $H$. Apply $V_{aga^{-1}}$ to the lift in the $|1\rangle$ branch of the same Cayley flag. Let $X$ exchange the two flag states and measure the two quadratures $X,Y$ on repeat preparations. For the pure type $\tau$, write $d_\tau=\dim\tau$. The normalized, averaged complex reading is
$$
\mathbb E\langle X\rangle+i\mathbb E\langle Y\rangle
 =c_\gamma\,\frac{\chi_\tau(g)}{d_\tau}.
$$
Before averaging, the factor after $c_\gamma$ is the matrix coefficient of $V_{aga^{-1}}$ divided by the lift's squared norm. The conjugation average commutes with the irreducible action. Its trace on one copy of the type fixes the scalar at $\chi_\tau(g)/d_\tau$, which is the same on every copy.

`ARGUED` For inequivalent types $\tau,\sigma$ with the same scalar central character, orthogonality gives
$$
\frac1{|H|}\sum_{g\in H}
\left|\frac{\chi_\tau(g)}{d_\tau}-\frac{\chi_\sigma(g)}{d_\sigma}\right|^2
=d_\tau^{-2}+d_\sigma^{-2}.
$$
On scalar central elements the summand is zero. Therefore some noncentral class gives a difference of magnitude at least $\sqrt{d_\tau^{-2}+d_\sigma^{-2}}$ in the complex reading, since $|c_\gamma|=1$. One may select that class by comparing the known finite characters on class representatives. Taking the difference between the two complex readings at $\gamma$ and $-\gamma$ multiplies each normalized character by $2i\gamma/(\gamma^2+1/4)$. For the same class and the certified positive window above, the resulting difference between the two types has magnitude at least $(352/7745)\sqrt{d_\tau^{-2}+d_\sigma^{-2}}$. These bounds use the specified controlled residue action and sign-labelled phase flags.

### Selecting a regular elliptic class {#ou-hecke-regular-elliptic-gap}

`ARGUED` For the two tuples above that differ at a single chosen place, one can select the separating class among the multiplication maps of full-degree elements of $\mathbb F_{q^r}^{\times}$ there. Set $N=q^r-1$. The two local primitive labels are disjoint Frobenius orbits of multiplicative characters, with $r$ terms each. On multiplication by a full-degree element $x$, the local Green character equals the sum of its orbit values at $x$, with common sign $(-1)^{r-1}$. The scalar-multiplication formula gives this because the dimension over $\mathbb F_q[x]$ is one. At the identity the same formula gives common degree $D_q=\prod_{i=1}^{r-1}(q^i-1)$. [Scalar-multiplication formula](https://github.com/the-omega-institute/trureturing/blob/3b498b9733b761b960c3c665a4032dd513cd15ae/D5/S3/Zeros/GRH/Lib/LocalGL/Green/CuspidalAtScalars.lean#L42) · [Green character sign](https://github.com/the-omega-institute/trureturing/blob/3b498b9733b761b960c3c665a4032dd513cd15ae/D5/S3/Zeros/GRH/Lib/LocalGL/Green/GreenTau.lean#L72)

Let $P$ be the difference of the two unsigned orbit sums on the full cyclic group. Orthogonality of the $2r$ distinct characters gives mean square $2r$, and $|P|\leq2r$. Write $B$ for the number of elements lying in proper subfields. Every such subfield has degree at most $\lfloor r/2\rfloor$, so $B/N\leq q^{1-\lceil r/2\rceil}/(q-1)$ by the geometric sum. For the admissible sizes $q\geq128$ and $r\geq3$, the discarded contribution to the mean square is bounded by
$$
4r^2 B/N\leq 16r/[q(q-1)]\leq r/1016.
$$
Here $n=\lceil r/2\rceil\geq2$ gives $r\leq2n$ and $n\leq2q^{n-2}$. Some retained class therefore has gap at least $\sqrt{(2-1/1016)r}$ before normalization. With the identity at every other chosen place, those tensor factors cancel in the normalized character. Thus the controlled complex reading has gap at least $\sqrt{(2-1/1016)r}/D_q$.

A finite search uses powers $x=\xi^k$ of a generator of $\mathbb F_{q^r}^{\times}$. Keep $k$ when $N$ fails to divide $k(q^{r/p}-1)$ for every prime $p$ dividing $r$. This excludes the maximal proper subfields and hence all proper subfields. One may compare the two orbit sums on the retained exponents until a gap strictly above $\sqrt r$ is certified. In the rank-three case the only proper subfield is $\mathbb F_q$, on whose nonzero elements the equal scalar characters make $P$ vanish. The mean square on the regular elements is then exactly $2rN/[N-(q-1)]$. The class search uses finite character data. In the certified zero window above, using both ordinate signs multiplies the normalized separation bound by at least $352/7745$.
