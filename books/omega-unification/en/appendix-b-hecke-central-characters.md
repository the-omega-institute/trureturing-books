# I.2.1 Chosen-Level Central Characters and Hecke Projections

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
At a known positive ordinate the sign distinguishes the two types. When both the type and the ordinate sign are unknown, reversing them together preserves the reading. The numerator contains $\|Lx\|^2$ times the displayed signed reading. The denominator is $\|Lx\|^2$, so this readout uses no cross terms from the polarized Gram matrix. It requires a chosen product preparation and access to the indicated measurement on the nonzero lift. The [eight certified positive zeros in $[14,44]$](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes) give an absolute reading of at least $176/7745$ for either type, since $\gamma/(\gamma^2+1/4)$ decreases for $\gamma>1/2$. For every nontrivial zero of the Riemann zeta function, [classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) gives the critical-line conclusion. A separating numerical Hecke coefficient away from the chosen places and a physical arc realization remain separate problems.

::: {.example #ou-theta-squared-height-gap title="Correcting two preparations with a quantized height gap"}
`MODEL / CERT` Use two orthogonal normalized lift vectors of distinct types within one scalar central character. Superpose the two lines with equal amplitudes at the labelled prime ports $2,3,5$. Average the common phase origin and the exchange of the two lines within each specimen. The Gram entries between ports are expectations in the resulting state. The two preparations undergo these averages independently, and either line has weight $1/2$ at every port.

Take a continuous height band of width $1/4$ and center the two prime phase differences at $0,\pi/2$. Use the [signed transport of the equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) to drive the phase. Let the instrument apply the route-dependent increment $s=\pm1.5\cdot10^{-5}$ between adjacent ports, with the positive sign for one turn. Put $A=4\log(3/2)$ and $B=4\log(5/3)$. At the two ends of the band set $u_{1,2}=s\mp A/8$ and $v_{1,2}=s\mp B/8$. Specimen $i$ has Gram entries $x_i=\cos u_i$, $y_i=-\sin v_i$ and $z_i=-\sin(u_i+v_i)$.

A separate calibration supplies the squared half-gap $D$. Put $c_f=\cos(f\sqrt D)$. Correct the two means first, then use them to correct the cross terms.

$$
\begin{aligned}
S_1 &= -\frac{y_1+y_2}{2c_B}, &
S_2 &= -\frac{z_1+z_2}{2c_{A+B}},\\
S_0 &= \frac{-x_1y_2-x_2y_1-c_{B-A}S_2}{c_{A+B}},\\
S_3 &= \frac{-x_1z_2-x_2z_1-c_{2A+B}S_1}{c_B}.
\end{aligned}
$$

Exact $D$ gives the sines of $v-u,v,u+v,2u+v$ at the midpoint, in the order $S_0,S_1,S_2,S_3$. Divide $[0,1/64]$ into $32768$ equal bins and use the final bin midpoint $1/64-2^{-22}$ in this example. The weighted score $S_0-0.344957704 S_1+0.094974858 S_2-0.012235137 S_3$ is about $-2.87565\cdot10^{-6}$ for one turn and $+2.87565\cdot10^{-6}$ for two turns. Setting $D=0$ as for equal heights gives about $+1.01030\cdot10^{-7}$ and $-1.01030\cdot10^{-7}$, respectively. These scores are expectations of joint measurements. [Derivation and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360568352)
:::

`MODEL` A conjugacy-class readout uses a single class in the chosen residue group. Choose $g\in H$ and draw $a$ uniformly from $H$. Apply $V_{aga^{-1}}$ to the lift in the $|1\rangle$ branch of the same Cayley flag. Let $X$ exchange the two flag states and measure the two quadratures $X,Y$ on repeat preparations. For the pure type $\tau$, write $d_\tau=\dim\tau$. The normalized, averaged complex reading is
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

### Repetition cost with uniformly sampled regular elements {#ou-hecke-regular-elliptic-samples}

`MODEL` Fix the two types and a known Cayley phase of unit modulus. In each repeat, sample a full-degree nonzero element $x$ uniformly, retain its label, draw a fresh hidden conjugator, and read one Pauli quadrature of the resulting flag. For the two types the complex flag coordinates are $c_\gamma\chi_\tau(m_x)/D_q$ and $c_\gamma\chi_\sigma(m_x)/D_q$, with $m_x$ the multiplication map. Let $g(x)$ be the absolute difference of these coordinates and $S=\mathbb E g(x)^2$. The orbit calculation gives
$$
\frac{(2-1/1016)r}{D_q^2}\leq S\leq
\frac{2r}{(1-B/N)D_q^2}.
$$
The upper estimate discards the nonnegative contribution from proper subfields. The absolute length of either flag coordinate is at most $a=r/D_q\leq1/2$.

`ARGUED` For a target error $0<\eta<1/2$ in each type, at most $\lceil 8\log(1/\eta)/S\rceil$ independent preparations suffice in this experiment. Measure the equatorial quadrature along the difference of the two flag coordinates, using any direction when the difference vanishes. Its two expectation values differ by $g(x)$. The total variation distance of the conditional Bernoulli laws is $g(x)/2$. By Cauchy–Schwarz their affinity, the sum of the square roots of corresponding probability products, is at most $1-g(x)^2/8$. Averaging over the revealed label bounds the one-shot joint affinity by $1-S/8$. The likelihood-ratio test at threshold one gives each error at most the joint affinity to the power of the number of independent preparations, using the square root of the likelihood ratio on the error event.

Even with adaptive single-copy quadratures, $n\geq2(1-2\eta)^2(1-a^2)/S$ is necessary. Given the history and the present label, the Bernoulli relative entropy is at most $g(x)^2/(1-a^2)$. Indeed, for success probabilities $p_1,p_2$ the entropy is bounded by $(p_1-p_2)^2/[p_2(1-p_2)]$, and $p_2$ lies between $(1-a)/2$ and $(1+a)/2$. The next label is uniform under either type, so the chain rule bounds the total relative entropy by $nS/(1-a^2)$. Both error bounds require total variation at least $1-2\eta$. Pinsker's inequality yields the stated lower bound. For fixed $\eta$ the sharp order is $D_q^2/r$. This cost uses the specified uniform label distribution, fresh hidden conjugators and single-copy flag readout.

### Recovering the type and an unknown common phase {#ou-hecke-regular-elliptic-phase}

`ARGUED` The flag axes can be fixed in advance when the phase is unknown. Let $F(x)$ be the column of the two unnormalized Green character values on a regular multiplication map, and set $G=\mathbb E[\overline{F}F^{\mathsf T}]$ under the same uniform label distribution. On the full cyclic group the orbit-sum Gram is $rI$. If $\beta=B/N$ is the discarded proportion, its discarded Gram has norm at most $2r^2\beta$ by the pointwise bound on the two components. Thus $\lambda_{\min}(G)\geq(1-1/2032)r$ and $\lambda_{\max}(G)\leq r/(1-\beta)$.

Choose the fixed $X$ or $Y$ axis with equal probability on each fresh flag, and encode the outcome $b=\pm1$ as $2b$ or $2ib$, respectively, denoted $Z$. For unknown common phase $c$ and type $j$, write $\vartheta=c e_j$. The conditional mean of $Z$ is $F(x)^{\mathsf T}\vartheta/D_q$. From $n$ repeats the estimator and its mean-squared error are
$$
\widehat\vartheta=D_qG^{-1}\frac1n\sum_{k=1}^n\overline{F(x_k)}Z_k,
\qquad
\mathbb E\|\widehat\vartheta-\vartheta\|^2
 =\frac{4D_q^2\operatorname{tr}(G^{-1})-1}{n}.
$$
The mean follows from the Gram identity, and the second moment uses $|Z|^2=4$. Select the larger coordinate in modulus and normalize it to unit modulus. This is a nearest point on the union of the two unit coordinate circles, so its error is at most twice the estimation error. Chord error at most $\varepsilon\leq1/2$ ensures the correct type. Markov's inequality therefore gives sufficient order $D_q^2/(r\varepsilon^2)$ at fixed failure probability.

The same order is necessary for phase families with nearby candidates at scale $\varepsilon$. With the type fixed, the conditional Bernoulli relative entropy for two phases at chord distance $d$ is at most $d^2|F_j(x)|^2/[D_q^2(1-a^2)]$. The chain rule, the bound on $\lambda_{\max}(G)$ and Pinsker's inequality give a lower bound of order $D_q^2/(r\varepsilon^2)$ by taking $d>2\varepsilon$ of order $\varepsilon$. For the full signed ordinate list of all nontrivial zeta zeros, choose opposite signs of an ordinate in $[1/(2\varepsilon),3/(4\varepsilon)]$, whose existence for sufficiently small $\varepsilon$ follows from the Riemann–von Mangoldt count. Their Cayley chord distance lies between $(32/15)\varepsilon$ and $4\varepsilon$. For a fixed finite phase list, its positive minimum spacing sets the scale for discrimination.

`MODEL` **Five prime channels with one unflagged failure.** Close the pinned one- and two-turn waist routes with the same chord. At common speed their endpoints, elapsed times, and fixed-start terminal clock readings agree. Their signed spin phases differ by $\alpha=\arctan(21/220)$ in the common oriented frame. Use two identical copies of the theta target with the same Petersson measure and chosen-level action. Choose unit vectors $w_0,w_1$ from two occurring inequivalent types in one scalar central character. Write $a=w_0\otimes w_1$, $b=w_1\otimes w_0$, and let $S$ exchange the copies. On their span prepare $(a-ib)/\sqrt2$ with $U=(I-iS)/\sqrt2$. [Signed waist transport](appendix-a-waist-genus-one.md#ou-waist-pinned-spin-gap)

At prime $p$, multiply the $b$ arm by $e^{i(x_p-t)}$, where $x_p=\phi+4\gamma\log p+\sigma\pi h_p/2$. Prepare the prime phase from the conjugate zeros $1/2\pm i\gamma$. Use one unknown installation phase $\phi$ across all channels. The last term in $x_p$ is the instrument’s route kick, $\sigma\alpha g_p=\sigma\pi h_p/2$. Use $\sigma=-1$ for one turn and $+1$ for two. For $p=(3,5,7,11,13)$ choose $h_p=(3/100)(2,1,-2,0,-1)$ in that order. Applying $U^*$ gives port fractions $(1\pm\cos(x_p-t))/2$. Retain the prime and setting labels and square the difference of the unordered fractions at each of $t=0,\pi/4$. The resulting pair is $y_p=((1+\cos 2x_p)/2,(1+\sin 2x_p)/2)$. Before the second exchange, the first register has mass $1/2$ in each type on either route. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`CERT` For the first two positive ordinates, compare the four height–route candidates on each triple. Any two fits with at most one arbitrary failed channel must share three good channels. At a fixed height, the doubled-phase differences on $3,5,11$ have span $3/50$ of a turn. Centering that arc with the relative installation phase leaves the two extreme differences at $\pm3/100$ of a turn. Report the midpoints of the predicted pairs on these three channels and the exact pair from a different candidate on each remaining channel. Both candidates then fit at Euclidean error $\tfrac12\sin(3\pi/100)$ per good channel. No triple gives a smaller span in the four-candidate catalogue, so every strictly smaller error bound guarantees unique identification. [First two ordinate enclosures](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Triple comparison and numerical bounds](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365133064)

`ARGUED` With exact data, any three matching channels identify the route and height even for real $\gamma>0$. A collision would make the ratio of two prime logarithmic differences rational, which unique factorization excludes. Four channels on this continuous domain permit two distinct heights to agree on two channels and split the other two reports between them. On the full positive zeta spectrum the four phase ratios $e^{2i(x_p-x_3)}$ for $p\ne3$ are Haar equidistributed for either route by the Landau bound and zero counting. After aligning the phase at $3$, opposing-route profiles at arbitrarily high ordinates approach each fixed profile. The uniform error tolerance is therefore zero. [Inclusive Landau envelope](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

`ARGUED` **Fourth moments and multiple types.** The signed fourth moment counts ordered pair sums with coefficients $+1,+1,-2$ for the two within-orbit sums and the mixed sum. At rank $r=3$ and $q\ge5$ its minimum is $54$, giving a regular elliptic gap of at least $3/D_q$, and every admissible pair $(q\ge128,r\ge3)$ strictly beats its regular mean square. Extending the two-type mean-squared-error formula above to $M$ labels of one scalar character, the regular Gram matrix at prime $r$ is $G_M=(rI_M-r^2\beta\mathbf1\mathbf1^{\mathsf T})/(1-\beta)$, and the same randomized quadrature estimator has mean squared error $(4D_q^2\mathrm{tr}(G_M^{-1})-1)/n$. At a single class with an unrestricted unknown phase, type separation uses the difference of absolute character values, which can vanish on every class (as at $q=131,r=4$). [#5745](https://github.com/the-omega-institute/trureturing-books/issues/5745#issuecomment-7342709878)
