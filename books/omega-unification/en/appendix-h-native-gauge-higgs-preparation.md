# H.7 From Persistent Zero Marks to the Joint Preparation of Gauge Links and Higgs Fields {#sec-ou-apph-native-gauge-higgs-preparation}

Can the sixteen-slot mirror wall distinguish two preparations that give exactly the same probability to every addressed half-step edge? **Yes.** Block two native half steps into one spatial bond. Keeping the same zero mark and using the one-edge conditional law afresh at each step both give mean normalized transported alignment $3/4$. Yet at instruction epochs persistence strictly increases the probability of perfect alignment. The excess is a weighted sum of posterior variances at the middle state. With nonzero hopping, at least one nonzero Yukawa coupling and positive radius, the [matter response of H.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response) detects this event on every background at sufficiently small positive inverse temperature.

Look both ways from the middle state. Perfect alignment requires just a match of the two right addresses. If a given right address has probability $f$ conditional on the mark, its contribution to the match probability is $\mathbb E(f^2)$ under persistence and $(\mathbb Ef)^2$ under separate mixing. We first construct the one history that supplies these probabilities and all the fields, then exhibit a row with a strictly positive difference. Spatial incidence, blocking, the weak embedding and the radius are $\mathrm{MODEL}$ choices. The probability and response results for these choices are written deductions ($\mathrm{ARGUED}$).

## H.7.1 Agreement on every addressed edge {#sec-ou-apph-native-epochs}

Use Hamilton quaternions with $q\cdot r=\operatorname{Re}(q\bar r)$. The signed state space $Q=S^3\cap\mathbb Q^4$ distinguishes $q$ from $-q$. Identify $\mathcal B=\{\pm1\}^3$ with eight imaginary quaternions in the $i,j,k$ basis. At each ordered address $a=(\alpha,b)\in\mathcal B^2$ take the [principal square roots of the factors](appendix-a-native-factor-halving.md#ou-factor-half-operators)

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad v_b^2=u_b=(1+b)/2,\\
M_aq&=v_\alpha q\bar v_b=(3+\alpha)q(3-b)/12,\\
s_a(q)&=q\cdot M_aq=(9+\alpha\cdot(qb\bar q))/12 .
\end{aligned}
$$

Since $b^2=-3$, the two factors are units. Their bilateral action preserves $Q$, with inverse address $a^{-1}=(-\alpha,-b)$. Taking the real part of the product gives the overlap formula, so $1/2\le s_a(q)\le1$. The guard $0 < s_a(q) < 1$ removes precisely the fixed slots $\alpha q=qb$, at most one $\alpha$ per $b$. It admits both $1/2$ and $2/3$. We keep all $64$ addresses separate even when successors coincide. The [two-plane decomposition](appendix-a-native-factor-halving.md#ou-factor-half-midpoints) distinguishes factor halving from taking a midpoint on the state sphere. The original gate $M_a^2$ has overlap $3s_a-2$ and a different guard. We check the half steps individually. A block can use two different addresses and has no extra guard from the original gate.

**The fixed addressed flow.** Take the [inputs of the common-weight construction](appendix-h-native-weight-canonicality.md#ou-native-weight-data). Let $H_0$ be the group of Hurwitz units, the eight signed coordinate units and the sixteen quaternions with coordinates $\pm1/2$. Write $G=(H_0\times H_0)/\{\pm(1,1)\}$ for the group acting bilaterally. For the least positive common denominator $d$ of the coordinates of $q$, use the prime valuation $\nu_p$ and put $m=\nu_3(d)$ and $d_0=d/(2^{\nu_2(d)}3^m)$. By the [height and overlap count](appendix-a-native-factor-halving.md#ou-factor-half-height) the minimum denominator on $Gq$ is $h(Gq)=d_0 3^m$. Set

$$
\begin{aligned}
Z_0&=\sum_{q\in Q}h(Gq)^{-6},\qquad \mu(q)=h(Gq)^{-6}/Z_0,\\
c(q)&=d_0^{-6}/((400/3)Z_0).
\end{aligned}
$$

Each orbit of height $h$ has a representative with numerator coordinates bounded by $h$ in absolute value and contains at most $288$ points. Thus at most $288(2h+1)^4$ points have that height and $0 < Z_0 < \infty$. On legal slots write $e(s)=\max(0,-\nu_3(s))$ and use

$$
F(s)=
\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2 .
\end{cases}
$$

The primitive numerator has squared norm $d^2$, so the count uses only even levels $j=2m$. At level zero the double weight at $1/2$ compensates for the fixed slots. At positive even levels the counts at $e=j+1,j,j-1$ are $36,24,4$ respectively. Hence

$$
\begin{aligned}
D_F(q)&=\sum_{a\ \mathrm{legal}}F(s_a(q))\\
&=\begin{cases}
48/27+16(74/9)&j=0,\\
(36/27+24+4\cdot27)27^{-j}&j\ge2
\end{cases}\\
&=(400/3)3^{-6m}.
\end{aligned}
$$

On legal slots $L(q,a)=c(q)F(s_a(q))$ therefore has row sum $\mu(q)$. All forbidden masses and probabilities below are zero without evaluating weights there. The step and its inverse have matrix entries in $\mathbb Z[1/6]$, so $d_0$ cannot increase in either direction and is constant along the edge. Reversal preserves the overlap and $L$ address by address. Let $I$ be the set of attained legal overlaps and $r_s=\sum_{q,a:\,s_a(q)=s}L(q,a)$. This is a strictly positive probability on the countable set $I$.

**One draw of the mark.** Classical RH [@thm-ou-ch03-imported-rh] gives the form $1/2+i\gamma_\ell$ of each nontrivial zero. Let $\ell\in\mathcal O$ index [all occurrences](appendix-a-native-factor-halving.md#ou-factor-half-product), retaining both signs separately and one label per slot of analytic multiplicity. Conjugation preserves the order of vanishing. The paired alternating series is positive at $1/2$ and $1-\sqrt2$ is nonzero, excluding a zero there. The [zero count with multiplicity](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises) separately supplies countably infinitely many occurrences with unbounded absolute ordinates, $0 < |\gamma_\ell| < \infty$. Locating the zeros on the critical line alone would not give this count.

Take any prior with $\sum_\ell p_\ell=1$ and each $p_\ell>0$. Fix $0 < \kappa < \infty$ and put $z_\ell=\kappa|\gamma_\ell|$. Both index sets are countable, both probability margins are strictly positive, and each entry $s^{z_\ell}$ is finite and positive. Thus [two-margin existence](appendix-a-native-factor-halving.md#ou-factor-half-margins), [uniqueness](appendix-h-native-weight-canonicality.md#ou-native-weight-unique) and [exhaustion by finite rectangles](appendix-h-native-weight-canonicality.md#ou-native-weight-limit) give the unique scaled array

$$
T_{s\ell}=A_s B_\ell s^{z_\ell},\qquad
\sum_\ell T_{s\ell}=r_s,\quad\sum_s T_{s\ell}=p_\ell .
$$

The finite positive factors are unique up to reciprocal rescaling. At any $\ell_0$ [normalize](appendix-h-native-weight-canonicality.md#ou-native-weight-ray) by $B_{\ell_0}=1$, put $w(s)=F(s)A_s/r_s$ on $I$ and set it to one elsewhere in $(0,1)$. This is Borel by countability of $I$. Only its ray on $I$ matters. For $0\le z < \infty$ put

$$
\begin{aligned}
D_z(q)&=\sum_{a\ \mathrm{legal}} w(s_a(q))s_a(q)^z,\\
K_z(q,a)&=w(s_a(q))s_a(q)^z/D_z(q)\quad(a\ \mathrm{legal}).
\end{aligned}
$$

Every denominator is finite and positive. The [stationary lift](appendix-h-native-weight-canonicality.md#ou-native-weight-lift) distributes each edge mass over marks. For $s=s_a(q)$ it gives

$$
\begin{aligned}
E(q,a,\ell)&=L(q,a)T_{s\ell}/r_s=c(q)B_\ell w(s)s^{z_\ell},\\
\Pi(q,\ell)&=\sum_a E(q,a,\ell)=c(q)B_\ell D_{z_\ell}(q)>0 .
\end{aligned}
$$

Summing over marks gives $L$ by the row sums. At fixed mark, grouping edges by $s$ and using the column sum gives $p_\ell$. Nonnegativity permits the rearrangements. Reversal preserves $E$, so the destination and mark also have law $\Pi$, and $E/\Pi=K_{z_\ell}$. At equal tilts $B_\ell/p_\ell=1/\sum_s A_s s^{z_\ell}$ is the same and the kernels agree, giving the same conditional law of the whole path. The labels and their separate masses remain.

Write $\mathbb P$ for the stationary epoch law. Draw $\ell$ once from $p$, start from $\Pi(\cdot,\ell)/p_\ell$ and retain $\ell$. With $q_{i+1}=M_{a_i}q_i$, the joint mass of a specified legal word, initial state and mark is

$$
\Pi(q_0,\ell)\prod_{i=0}^{n-1}K_{z_\ell}(q_i,a_i).
$$

Summing out the last step uses row normalization and summing out the first uses stationarity. The consistent cylinders on countable coordinate spaces determine a two-sided stationary law. We use the full law, with no height moment or finite truncation. The memoryless diagnostic $\mathbb P_0$ starts from $\mu$ and uses

$$
\begin{aligned}
\pi_q(\ell)&=\Pi(q,\ell)/\mu(q),\\
\bar K(q,a)&=L(q,a)/\mu(q)
=\sum_\ell\pi_q(\ell)K_{z_\ell}(q,a).
\end{aligned}
$$

This is the zero-tilt row for $F$. Reversibility gives stationarity. After forgetting the mark, the whole $(q_i,a_i,q_{i+1})$ law agrees, including the factors and duration it determines. The mixture uses the **source posterior** $\pi_q$. Redrawing from the unconditional prior at every step would generally change it.

**Does counting each zero occurrence equally select the whole history?** Keep both signs for $0<|\gamma_\ell|\le T$ and assign equal mass to every slot of the analytic multiplicity. At each cutoff fix $L$ and its overlap marginal $r$, then recalibrate the common weight for the new prior and finite positive gain $\kappa_T$. The [zero-counting limit theorem](appendix-h-native-zero-counting-limit.md#thm-ou-apph-native-zero-counting-limit) shows that after hiding the single draw the stationary history laws converge weakly if and only if $T\kappa_T$ converges in $[0,\infty]$. A zero limit gives the diagnostic here. Every legal address survives at a finite positive limit. At infinity the entire path uses a single overlap, allowing a [six-cycle component at signed returns](appendix-h-native-zero-counting-limit.md#ou-native-zero-cycle). The three regimes share the same one-edge law. The $22$-step preparation below distinguishes them by the [probability of perfect first-bond alignment](appendix-h-native-zero-counting-limit.md#ou-native-zero-preparation).

## H.7.2 Six sites and seven links from one history {#sec-ou-apph-native-box}

For real coordinates use

$$
\begin{aligned}
H(a+bi+cj+dk)&=\begin{pmatrix}a+bi&c+di\\-c+di&a-bi\end{pmatrix},\\
\chi(q)&=H(q)e_2 .
\end{aligned}
$$

The images of $i,j$ square to $-I_2$ and multiply to the image of $k$ in that order, with the opposite sign in reverse order. Thus $H$ is multiplicative, $H(\bar q)=H(q)^\dagger$ and $\det H(q)=|q|^2$. The second column gives $\operatorname{Re}(\chi(q)^\dagger\chi(r))=q\cdot r$ and $\chi(lq)=H(l)\chi(q)$.

Place the last factor of a chronological segment $[i,j)$ on the left. Successive substitution gives the same order on the right after conjugation,

$$
\begin{aligned}
l_{ji}&=v_{\alpha_{j-1}}\cdots v_{\alpha_i},\\
r_{ji}&=v_{b_{j-1}}\cdots v_{b_i},\qquad
q_j=l_{ji}q_i\bar r_{ji}.
\end{aligned}
$$

Use identity products for empty segments and inverses for reversal. In an open $3\times2\times1$ box suppress the last coordinate, which is zero, and take

$$
(x_0,x_1,x_2,x_3,x_4,x_5)=
((0,0),(1,0),(2,0),(2,1),(1,1),(0,1)).
$$

Assign a signed unit label $q_{\rm site}$ to each site once. At fixed radius $\rho>0$ (unit choice one) the total quaternion $h(x)$ and doublet $\phi_x$ of [H.6.2](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-pair) are

$$
\begin{aligned}
q_{\rm site}(x_j)&=q_{2j},\qquad h(x)=\rho q_{\rm site}(x),\\
\phi_x&=\chi(h(x))=\rho\chi(q_{\rm site}(x)).
\end{aligned}
$$

For a segment $[i,j)$ from label $q_i$ at $y$ to label $q_j$ at $x$, take

$$
U_{xy}=(I_3,H(l_{ji}))\in G_6=S(U(3)\times U(2)).
$$

The left factor carries weak transport. Color and circle have identity representatives, and the right factor remains in the site relation. There is no further draw of a radius. One history of $22$ instructions supplies every nearest-neighbor bond.

- Use $[2j,2j+2)$ for the five tree edges $x_j\to x_{j+1}$, $0\le j\le4$.
- For $x_5\to x_0$ use $[10,16)$ if $q_{16}=q_0$. Otherwise reverse the tree segment $[0,10)$.
- For $x_4\to x_1$ use $[16,22)$ if $q_{16}=q_8$ and $q_{22}=q_2$. Otherwise reverse the tree segment $[2,8)$.

Each test compares signed endpoints and controls its own fallback. Reverse links are inverses. Store each undirected bond once in the orientation of H.6. Reusing a segment introduces dependence, but even where three bonds meet the shared site has one field value. All histories are retained, and the first bond always uses $[0,2)$.

Denote this map by $\Psi$. The probability of a Borel field event $B$ is

$$
\sum_{\ell,q_0}\ \sum_{a_0,\ldots,a_{21}\ \mathrm{legal}}
\Pi(q_0,\ell)
\left(\prod_{i=0}^{21}K_{z_\ell}(q_i,a_i)\right)
\mathbf1_{\{\Psi\in B\}} .
$$

The inner sum tests legality successively. Including the record coordinates in the indicator retains the complete finite marked record. The diagnostic uses $\mu,\bar K$ and omits the mark. The records form a countable set, the maps are measurable and the cylinder formula gives normalization. Masses add when several words give the same fields.

**Changes of frame.** The representatives above use reference frames. Under local changes $k_x=(V_x,W_x)\in G_6$ use $W_x\phi_x$ and $k_xU_{xy}k_y^{-1}$. The assignments compose by group multiplication and agree at shared sites. This defines a covariant preparation and hence a law on gauge orbits. It requires no closure of the rational alphabet under arbitrary continuous changes of frame and asserts no gauge invariance of the measure on reference representatives.

Along an oriented path $P:y\to x$ multiply later links on the left. Internal frame matrices cancel. Even if joins use different occurrences of the same signed label, substitution gives

$$
\begin{aligned}
q_{\rm site}(x)&=l_P q_{\rm site}(y)\bar r_P,\\
X_P&=\rho^{-2}\operatorname{Re}(\phi_x^\dagger W(U_P)\phi_y)
=\operatorname{Re}r_P .
\end{aligned}
$$

Here $W$ takes the weak block. The first line holds in the reference frames. Pair it with $l_P q_{\rm site}(y)$ and use preservation of real parts by unit conjugation to get the second. Thus $X_P$ is gauge invariant and unchanged on reversal. It lies in $[-1,1]$ and reaches $1$ or $-1$ exactly for $r_P=1$ or $-1$ respectively, equivalently equal or opposite transported unit columns. A single instruction always gives $\sqrt3/2$.

## H.7.3 Perfect alignment and the matter response {#sec-ou-apph-native-separation}

Put $X=X_{x_0\to x_1}$ and $\mathcal A=\{X=1\}$. Reading just the right address at the middle state $q$ gives the vectors

$$
\begin{aligned}
f_z(q,b)&=\sum_\alpha K_z(q,(\alpha,b)),\\
\bar f(q,b)&=\sum_\ell\pi_q(\ell)f_{z_\ell}(q,b).
\end{aligned}
$$

Both are probability vectors with eight positive entries. Negating both triples at the same state preserves the guard and overlap, so $f_z(q,b)=f_z(q,-b)$, also for $\bar f$.

To test $\mathcal A$ on the matter trace take the one-generation static model of [H.6.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response). Use unit pair strength, $g>0$, real hopping coefficient $t$, complex Yukawa parameters $y_\nu,y_e,y_u,y_d$ and complex sterile Majorana parameter $\mu_{\rm M}$. Take identity temporal links, ordinary cyclic closure, zero sources and the normalized full wall trace before Gauss projection. Its logarithm is $F_M$, where $M$ is a positive integer slice count or $\infty$ for exact evolution, with $1/\infty=0$. On the prepared background multiply just the two endpoint columns by independent real amplitudes $p_x,p_y$. Hold all other data, including $\mu_{\rm M}$ and every link, fixed. Either let $\mathcal R=[p_xp_y]$ extract the Taylor coefficient at the origin or use $\mathcal R F=\tfrac14\sum_{a,b=\pm1}ab F(a,b)$. Write

$$
\begin{aligned}
m_1&=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2,\\
K&=t^2m_1\rho^2/12,\qquad K_M=K(1+2/M^2).
\end{aligned}
$$

The response prefactor $K_M$ is distinct from the kernels with state and address arguments. The proof gives a common analytic radius $R$.

::: {.theorem #thm-ou-apph-native-gauge-higgs-preparation title="Persistent zero marks and the spectral Higgs response" status="written-proof" proof="pf-ou-apph-native-gauge-higgs-preparation" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.7.3, persistent zero marks and the spectral Higgs response" request="https://github.com/the-omega-institute/trureturing-requests/issues/2218"}
For the two preparations of H.7.1 and H.7.2, take any strictly positive prior on all occurrences, any finite positive gain and any fixed $\rho>0$. At instruction epochs the signed addressed one-edge laws agree and $\mathbb E X=\mathbb E_0 X=3/4$. Yet

$$
\begin{aligned}
\Delta&=\mathbb P(\mathcal A)-\mathbb P_0(\mathcal A)\\
&=\sum_{q\in Q}\mu(q)\sum_{b\in\mathcal B}
\operatorname{Var}_{\pi_q}\big(f_{z_\ell}(q,b)\big)>0 .
\end{aligned}
$$

In the order $X=1/2,2/3,5/6,1$ the probability differences are $(\Delta,-\Delta,-\Delta,\Delta)$. If $K>0$ and the independent inverse temperature satisfies

$$
0 < \beta\le R/2,\qquad 24(\log 2)\beta^2 < K R^6,
$$

then on the first bond, for every history, both probes and all $M$ simultaneously,

$$
\mathbf1_{\{\mathcal R F_M>(11/12)\beta^4 K_M\}}
=\mathbf1_{\mathcal A}.
$$

Thus the excess probability of crossing the matter response threshold is exactly $\Delta$.
:::

::: {.proof #pf-ou-apph-native-gauge-higgs-preparation}
**Looking back from the middle.** Given $(q_1,\ell)=(q,\ell)$, the reversed incoming address $a_0^{-1}$ and the outgoing address $a_1$ are independent draws from $K_{z_\ell}(q,\cdot)$. Indeed the joint mass for values $a,a'$ together with this middle state and mark is

$$
\begin{aligned}
&E(M_aq,a^{-1},\ell)K_{z_\ell}(q,a')\\
&=\Pi(q,\ell)K_{z_\ell}(q,a)K_{z_\ell}(q,a').
\end{aligned}
$$

The diagnostic has the same factorization with $\mu,\bar K$ at $q$. Write $B=-b_0$ and $B'=b_1$ for these two right addresses. With $d_{\rm Ham}$ counting mismatches,

$$
\begin{aligned}
X&=\operatorname{Re}(v_{b_1}v_{b_0})
=(9+B\cdot B')/12\\
&=1-d_{\rm Ham}(B,B')/6 .
\end{aligned}
$$

All four values occur. Perfect alignment requires only $B=B'$. The left addresses are subject just to legality, and no state return is required. Given $q,\ell$ the event has probability $C_q(z_\ell)=\sum_b f_{z_\ell}(q,b)^2$. The diagnostic at $q$ gives $\sum_b\bar f(q,b)^2$. Mix the former under $\pi_q$, subtract the latter, and sum with weights $\mu$ to obtain the variance identity. Bounded probabilities and nonnegative summation justify these operations.

Negating $B'$ alone preserves the conditional law and sends $X$ to $3/2-X$. Thus the extreme values have equal masses and the inner values split the remainder equally. The mean is $3/4$ even before mixing. This gives the stated mass differences and total variation distance $2\Delta$ between the scalar laws.

**Equality.** A row contributes zero exactly when $f_{z_\ell}(q,\cdot)$ is constant on the posterior support. Equality globally holds exactly when the condition holds at every positive-mass middle state. Here the posterior at each state supports every occurrence. With unbounded supported tilts, the row condition is equivalent to identical legal overlap histograms across the right addresses.

Indeed, let $n_b(s)$ count legal $\alpha$ at $b$ giving overlap $s$ and put $n(s)=\sum_b n_b(s)$. Constancy of the component at $h_b$ gives

$$
\sum_s (n_b(s)-h_b n(s))w(s)s^{z_\ell}=0 .
$$

A fixed row has only finitely many bases. Divide by the largest raised to $z_\ell$ and let $z_\ell\to\infty$ along the support. All smaller terms vanish. Removing the largest term successively and using positivity of the weight gives $n_b(s)=h_b n(s)$. For each $b$, negating $\alpha$ pairs the fixed slots bijectively with those at $1/2$. If there is a fixed slot, positivity of each $h_b$ forces a $1/2$ slot at every $b$, hence one fixed slot at each. Thus all histogram totals are seven or all are eight, giving $h_b=1/8$. Conversely, identical histograms give uniform right addresses at every tilt. At $q=1$ the counts at $5/6,2/3,1/2$ are indeed $3,3,1$ for every $b$.

**Strictness.** Use $q_*=(2+i+2j)/3=M_{(+++,--+)}1$ from the [global clock comparison](appendix-a-native-factor-halving.md#ou-factor-half-global-clock). With $u=i+2j$, multiplication of imaginary quaternions gives $g_b=9q_* b\bar q_*=-b+2(u\cdot b)u+4u\times b$, so $s=(81+\alpha\cdot g_b)/108$. Substitution gives

$$
\begin{array}{c|r|c}
 b & g_b & \|g_b\|_1\\ \hline
 +++ &(13,7,-5)&25\\
 ++- &(-3,15,-3)&21\\
 +-+ &(5,-7,-13)&25\\
 +-- &(-11,1,-11)&23
\end{array}
$$

The other four triples give the negatives. All $64$ slots are legal and each $b$ has a unique maximizing address $\alpha=\operatorname{sgn}(g_b)$. Only the four triples with norm sum $25$ attain $53/54$. For $b=++-$ the component $f_z(q_*,b)$ is positive at every finite $z$, but the numerator is at most a fixed constant times $(102/108)^z$ and the denominator is at least $w(53/54)(106/108)^z$. Thus this component tends to zero. For any occurrence $\ell$ choose an occurrence $v$ high enough that $f_{z_v}(q_*,b) < f_{z_\ell}(q_*,b)/2$. The variance is half the expected squared difference of two independent posterior draws. Retaining both orders of these two draws gives

$$
\begin{aligned}
\Delta &\ge \mu(q_*)\pi_{q_*}(\ell)\pi_{q_*}(v)\\
&\quad{}\times(f_{z_\ell}(q_*,b)-f_{z_v}(q_*,b))^2>0 .
\end{aligned}
$$

The limit of finite sums selects two finite tilts. There is no infinite-tilt transition.

If the scaling is extended to a single effective tilt $z_0$ (including zero gain), direct factorization and uniqueness give $T_{s\ell}=r_sp_\ell$, with $w(s)$ proportional to $F(s)s^{-z_0}$. All conditional rows are $\bar K$. The two unmarked laws then agree on every word. Signs or multiplicity labels alone do not change the tilt. For restricted supports the posterior variance test remains exact, while the histogram argument needs unboundedness.

There is no uniform positive gap over full priors. Fix $\ell_0$. The mean squared distance to the posterior mean is no larger than that to $f_{z_{\ell_0}}$, and the squared distance between probability vectors is at most two. Thus the variance sum in a row is at most $2(1-\pi_q(\ell_0))$. Integrating against $\mu$ gives $\Delta\le 2(1-p_{\ell_0})$. Mixing any full prior with arbitrarily small positive weight into a point mass at $\ell_0$ makes this upper bound tend to zero.

**Substituting the fields into the one-generation trace.** For the defining spaces $V,W$ of the two blocks in [H.6.1](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots) take $R_{16}=\wedge^2(V\oplus W)\oplus(V\oplus W)^*\oplus\mathbf1$, with $L_{32}=R_{16}\otimes I_2$ on including spin. Let $\epsilon=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. Use that section's unitary $P$ from left particles and conjugated right particles in the negative grading to the ordered slots $(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)$ with circle charges $(1,-4,2,-3,6,0)$ in units of $6Y$. In color and weak bases $e_i,f_a$ it sends $f_a\otimes e_i$ to $e_i\wedge f_a$, anti-up $i$ to the cyclic $e_j\wedge e_k$, anti-down $i$ to $e_i^*$ and the lepton column $v$ to $\epsilon v$ in the weak dual. The last two images are $f_1\wedge f_2$ and $1$. This is the cover for reduced character one.

Using the [real structure and spin singlet of H.6.2](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-pair), put

$$
\begin{aligned}
H_\phi&=(\epsilon\bar\phi,\phi)=H(h),\\
X_D&=H_\phi\operatorname{diag}(y_\nu,y_e)\\
&\quad{}\oplus(H_\phi\operatorname{diag}(y_u,y_d)\otimes I_3),\\
S&=\begin{pmatrix}0&X_D\\X_D^T&\bar\mu_{\rm M}\Pi_\nu\end{pmatrix},\\
D(\phi,\mu_{\rm M})&=(P S P^T)\otimes\epsilon .
\end{aligned}
$$

Here $\Pi_\nu$ selects the first right coordinate. Composing the Dirac operator with the real structure gives a symmetric matrix. Tensoring with the alternating spin matrix makes $D$ skew. Under $W(k)\phi$ it transforms by $L_{32}(k)D L_{32}(k)^T$. The pair norm satisfies $\|D\|_2^2=\sum_{i < j}|D_{ij}|^2=\operatorname{tr}(D^\dagger D)/2$. Unitarity removes $P$, the spin trace cancels the half and both off-diagonal blocks contribute equally. Real polarization then gives

$$
\begin{aligned}
\|D(\phi,0)\|_2^2&=2m_1\|\phi\|^2,\\
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
&=2m_1\operatorname{Re}(\phi^\dagger\psi).
\end{aligned}
$$

The sterile term is orthogonal to the off-diagonal blocks and adds $|\mu_{\rm M}|^2$ to the squared norm.

**Static trace.** Write $N=6$ and $E_{\rm box}$ for the seven unoriented edges. Order the $32N$ modes by lexicographic site, slot and spin $0,1$ as in [H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace). On their exterior algebra take exterior creation $c^\dagger$ and its adjoint $c$, with $\{c_i,c_j^\dagger\}=\delta_{ij}I$, $\{c_i,c_j\}=0$ and $\tau_F=2^{-32N}\operatorname{Tr}$. For a binary string $s$ of length $2p$ let $|s|,l$ count ones in the whole string and first half respectively. Put

$$
\begin{aligned}
T_p(s)&=\mathbf1_{|s|=p}K_p^*(-1)^l l!(p-l)!,\\
K_6^*&=36,\qquad K_2^*=1,\\
w_{16}(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}).
\end{aligned}
$$

The last line uses length sixteen. Store each bond with $y=x+\hat i$, so on the first bond the stored link is the inverse of transport along the original path. Define

$$
\begin{aligned}
A_x&=\sum_s w_{16}(s)\prod_{i=1}^{16}c^\dagger_{xi,s_i},\\
B_x^\dagger&=\sum_{i < j}D(\phi_x,\mu_{\rm M})_{ij}c^\dagger_{xi}c^\dagger_{xj},\\
V_x&=-g(A_x+A_x^\dagger)+B_x^\dagger+B_x,\\
h_{xy}&=c_x^\dagger L_{32}(U_{xy})c_y+\mathrm{h.c.},\\
\mathcal H&=\sum_x V_x+t\sum_{xy\in E_{\rm box}}h_{xy},\\
Z_\infty&=\tau_F(e^{-\beta\mathcal H}).
\end{aligned}
$$

The first product runs in increasing slot order, the pair indices include spin, $B_x$ is the adjoint and there is no singlet normalization divisor. The abbreviation $\mathrm{h.c.}$ adds the adjoint.

Following the [slice order of H.6.4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-gates), for finite $M$ use $\delta=\beta/M$ and

$$
\begin{aligned}
\mathcal D&=\left(\prod_e^{\rm ordered}e^{-\delta t h_e/2}\right)
\prod_x e^{-\delta V_x/2},\\
Z_M&=\tau_F((\mathcal D^\dagger\mathcal D)^M),\qquad F_M=\log Z_M .
\end{aligned}
$$

Form six matchings by axis and parity of the smaller coordinate, with fixed order and the first applied on the right. The hopping gates are exterior lifts of the one-body gates. Use the same fields on every slice, identity temporal transports, ordinary trace closure and zero [insertion and coherent sources](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-insertions). At real amplitudes the gates are invertible and both sliced and exact traces are positive. By H.6.3 changes of frame act by unitary conjugation using the exterior lift of the direct sum of site $L_{32}$ matrices, so both traces and responses are invariant.

**From the coefficient to a uniform error bound.** The box is finite, open and bipartite, the spatial links belong to $G_6$ and the background is static. For adjacent sites [@thm-ou-apph-h16-spectral-higgs-response] therefore gives

$$
\mathcal R F_M=\beta^4 K_M X_{y\to x}+\mathcal E_M .
$$

Reversal gives the same real contraction. The fourth-order coefficient vanishes off the edges. In the four-mode calculation of H.6.6 the three cyclic orders have normalized traces $1/8,1/8,-1/8$. Summing over time layers gives weight $(1+2/M^2)/48$ per direction. Adding the conjugate direction gives a real pair inner product with divisor $24$, reduced to $12$ by the two off-diagonal blocks. The sign for $\log Z_M$ is positive. Relative to exact evolution the factors for one slice, five slices and the exact limit are $3,27/25,1$. The two native half steps prepare **one adjacent bond**.

At fixed box and matter data take

$$
\begin{aligned}
C_*={}&32|t||E_{\rm box}|+2gN\sum_s|w_{16}(s)|\\
&+2N\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}\,2m_1}\,\rho\right),\\
R={}&\log(3/2)/C_*\qquad(C_*>0).
\end{aligned}
$$

Cauchy-Schwarz on the strictly upper triangular entries of $D(\phi,0)$ and the pair norm give the square-root term uniformly over unit labels. The sterile pair occurs once. Each monomial has norm at most one. The one-body hopping matrix squares to identity on its endpoints and has trace zero there, so each eigenvalue $\pm1$ occurs $32$ times. Summing over occupied modes gives $\|h_e\|=32$. The two half layers have total time weight one, so $C_*$ bounds the sum of generator norms weighted by absolute time fractions for every slice count and exact evolution.

First write the adjoint at real parameters as the reversed product of Hermitian gates. Then use the same complex parameters in both orders. Each amplitude multiplies its entire Hermitian Dirac pair term complex linearly, including the annihilation part. Absolute convergence of the matrix exponential series gives entire traces in $\beta,p_x,p_y$, with the same generator bound on $|p_x|,|p_y|\le1$. If $C_*=0$ all generators vanish. Otherwise the normalized trace bound gives, for $|\beta|\le R$,

$$
|Z_M-1|\le e^{|\beta| C_*}-1\le1/2 .
$$

The log branch vanishing at $\beta=0$ satisfies $|F_M|\le\log 2$ by its series. The Cauchy integral on the two amplitude unit circles and the sign sum with total absolute weight one both inherit this bound. H.6.6 gives zero response at every order below six except the fourth. A Cauchy estimate on the $\beta$ circle and a geometric sum yield

$$
|\mathcal E_M|\le(\log 2)\frac{(|\beta|/R)^6}{1-|\beta|/R},
\qquad |\beta| < R .
$$

At fixed finite data this is uniform over histories, frames, priors, gains and slice counts.

**The two limits.** In the same complex continuation, one slice and $e^{-\delta\mathcal H}$ have identical constant and linear terms. Summing both tails from degree two bounds the norm of their difference by $(|\delta|C_*)^2e^{|\delta|C_*}$. Each factor has norm at most $e^{|\delta|C_*}$. Telescoping over $M$ replacements gives a product error at most $(|\beta|C_*)^2 e^{|\beta|C_*}/M$. Integration along a segment in the trace disc gives Lipschitz constant two for the log. Applying the same amplitude operations therefore gives convergence to the exact response. For $|\beta|\le R$ boundedness permits expectation under either clock and the conditional laws. Separately, dividing the remainder bound by $\beta^4$ gives uniform convergence to zero as $\beta\to0$. There is no volume limit.

**Recovering the event.** We have $K>0$ exactly when $t\ne0$, $\rho>0$ and at least one Yukawa coupling is nonzero. The inverse temperature conditions of the theorem give

$$
|\mathcal E_M|\le 2(\log 2)\beta^6/R^6
 < \beta^4 K/12\le\beta^4 K_M/12 .
$$

For perfect alignment the normalized response is strictly greater than $11/12$. Otherwise $X\le5/6$ and even with the error it is strictly less than $11/12$. There are no ties. This proves the pointwise indicator identity and hence the probability claim.
:::

Take the response on each background before testing or averaging. We never differentiate the log of a background average. The response means have the same leading term, which alone does not establish equality of the full means.

**Do the crossing frequencies survive the Gauss constraint?** Quantize the six fixed-radius orientations of H.7.2 together with the seven links. The [normal Gauss-state theorem](appendix-h-native-gauss-finite-energy.md#thm-ou-apph-native-gauss-finite-energy) shows that both complete orbit laws concentrate on the same finite set of measure zero. Average a localized density over frames for each record, mix with the original record weights and take the square root to obtain a pure physical state of finite kinetic energy. Perfect alignment now has probability zero, yet the native maximum $1$ is separated from the next value $5/6$. At positive widths satisfying (3) of that theorem, both probes preserve the decision for each record almost surely, at every slice count and in exact evolution. The strict excess under persistence follows.

## H.7.4 Reading the same event on the raw clock {#sec-ou-apph-native-clock}

Number the current instruction zero and include its successor in the first block. Write $\tau_i=-\log s_{a_i}(q_i)$. Hold the current source throughout age $0\le v < \tau_0$ and switch at the right endpoint. Stationarity, inverse-address balance and [two-sided nonexplosion of legal words](appendix-a-native-factor-halving.md#ou-factor-half-words) allow the [stationary suspension](appendix-a-native-factor-halving.md#ou-factor-half-suspension) for both laws. They share the global mean duration

$$
\bar\tau=\sum_s r_s(-\log s)\in(0,\log 2).
$$

Indeed $0 < \tau_i\le\log 2$ and overlaps above $1/2$ have positive mass. Use $\mathbb P(d\omega)\,dv/\bar\tau$ on the age interval, and likewise for the diagnostic. Integrating out age gives, for any bounded age-independent history reading $Y$,

$$
\begin{aligned}
\mathbb E_{\rm raw}Y&=\mathbb E(\tau_0Y)/\bar\tau,\\
\mathbb E_{\rm raw}Y-\mathbb EY
&=\operatorname{Cov}(\tau_0,Y)/\bar\tau,\\
\mathbb EY&=\frac{\mathbb E_{\rm raw}(Y/\tau_0)}
{\mathbb E_{\rm raw}(1/\tau_0)} .
\end{aligned}
$$

Even if durations approach zero, the last denominator is $1/\bar\tau$ and the numerator is absolutely integrable. The mark mass becomes $p_\ell\mathbb E(\tau_0\mid\ell)/\bar\tau$. Separate normalization by mark before mixing would preserve $p$ by design. The bias uses the **full duration of the current instruction**. It involves neither residual time nor the total duration of both letters, and uses no interpolation along an arc.

**Condition on the middle state and mark.** Fix $q_1=q,\ell$ and abbreviate $f_b=f_z(q,b)$. Set

$$
\begin{aligned}
d_b(z)&=\sum_{\alpha:\,(\alpha,b)\ \mathrm{legal}}
 K_z(q,(\alpha,b))(-\log s_{(\alpha,b)}(q)),\\
d(z)&=\sum_b d_b(z)>0 .
\end{aligned}
$$

Reversal preserves overlap, so $\tau_0$ is the duration of the reversed incoming slot at $q$. Length bias affects just the incoming draw of the independent pair. Its right distribution becomes $d_b/d$, leaving the outgoing law $f_b$ unchanged. Differentiate the finite row **with the same $w$ held fixed**. The numerator derivative divided by the denominator is $-d_b$, and the logarithmic derivative of the denominator is $-d$. Hence $f_b'=d f_b-d_b$. At $z=z_\ell$,

$$
\begin{aligned}
&\mathbb P_{\rm raw}(\mathcal A\mid q_1=q,\ell)
 -\mathbb P(\mathcal A\mid q_1=q,\ell)\\
&=\frac{\sum_b d_b f_b}{d}-C_q(z)
=-\frac{C_q'(z)}{2d(z)} .
\end{aligned}
$$

This does not differentiate the scaling with respect to $\kappa$. The conditional probabilities agree exactly when $C_q'(z)=0$, in particular at $q=1$ for every $z$. Weighting by duration preserves sign symmetry, so the conditional alignment mean remains $3/4$.

At $q_*$ the **conditional difference is strictly negative** for all sufficiently large supported tilts, with threshold allowed to depend on $w$. For each of the four right addresses $b$ attaining the maximal base, the table in H.7.3 shows that the absolute values of the coordinates of $g_b$ are a permutation of $(13,7,5)$. A signed coordinate permutation takes any one of these vectors to any other. Applying the same permutation to $\alpha$ gives a bijection of the eight left addresses and preserves the dot product $\alpha\cdot g_b$. All $64$ slots are legal, so the four right addresses have identical overlap multisets. With the same weights $w(s)s^z$ and common denominator $D_z(q_*)$, they have equal probabilities. Let $h(z)$ denote the total right probability outside this group. Each member then has $f_b=(1-h(z))/4$, giving

$$
C_{q_*}(z)=(1-h(z))^2/4+\sum_{b\ \mathrm{outside}}f_b^2 .
$$

The largest outside base $104/108$ occurs twice and the overall maximum $106/108$ occurs four times. Dividing each finite sum by its own maximal base to the power $z$ gives the first limit below,

$$
\begin{aligned}
h(z)&\sim\frac{2w(104/108)}{4w(106/108)}(104/106)^z,\\
h'(z)/h(z)&\longrightarrow\log(104/106) < 0 .
\end{aligned}
$$

For the second limit, compute the logarithmic derivatives separately. Each is a weighted average of log bases with weights concentrating on the maximum. Subtract the two limits. Also $d,d_b/f_b$ both lie in $[0,\log 2]$, so $|f_b'|\le(\log 2)f_b$. The derivative of the outside square sum is therefore bounded in absolute value by $2(\log 2)h^2$. Consequently $C_{q_*}'(z)/h(z)\to-\tfrac12\log(104/106)>0$. Arbitrarily high occurrences have positive individual posterior mass under both clocks.

**Two comparisons after mixing.** Restoring the row index in $d_q$, the raw middle mass is $\Pi(q,\ell)d_q(z_\ell)/\bar\tau$. Hence

$$
\begin{aligned}
&\mathbb P_{\rm raw}(\mathcal A)-\mathbb P(\mathcal A)\\
&=\bar\tau^{-1}\sum_{q,\ell}\Pi(q,\ell)
\left[(d_q(z_\ell)-\bar\tau)C_q(z_\ell)
-\tfrac12 C_q'(z_\ell)\right].
\end{aligned}
$$

The duration and derivative bounds give absolute summability. By one-edge agreement the diagnostic's raw incoming probabilities at $q$ are proportional to $\bar d_b(q)=\sum_\ell\pi_q(\ell)d_b(z_\ell)$. Subtract $\sum_b\bar d_b(q)\bar f(q,b)$ from the posterior mean of $\sum_b d_b f_b$ and normalize by the global mean duration to obtain

$$
\begin{aligned}
&\mathbb P_{\rm raw}(\mathcal A)-\mathbb P_{0,{\rm raw}}(\mathcal A)\\
&=\bar\tau^{-1}\sum_q\mu(q)\sum_b
\operatorname{Cov}_{\pi_q}(d_b(z_\ell), f_{z_\ell}(q,b)).
\end{aligned}
$$

Neither the strict epoch excess nor the conditional negative sign at high tilt assigns a sign to either global difference. Within the strict bound of H.7.3 the pointwise indicator identity transfers all these clock conclusions to the matter response event.

## H.7.5 Loops in the same box and central signs {#sec-ou-apph-native-loops}

On a closed path $P$ the signed return at $y$ gives

$$
l_P=q_{\rm site}(y)r_P\overline{q_{\rm site}(y)}
=\rho^{-2}h(y)r_P\overline{h(y)} .
$$

Using the total quaternion and its conjugate requires the divisor $\rho^2$. The half trace of the weak block is invariant under changes of frame and equals $\operatorname{Re}l_P=X_P$ in reference frames. The return need not have $l_P=1$.

**Two noncommuting loops at once.** Start at $1$ and use the legal address $(+++,---)$ and its inverse for each tree block. All tree labels are $1$ and all tree links are identity. For any $\alpha$ choose $\delta\ne\pm\alpha$ in $\mathcal B$ and use

$$
(\alpha,\delta),\quad(\alpha,-\delta),\quad
(\delta,\alpha),\quad(-\delta,\alpha).
$$

The first pair gives $(u_\alpha,1)$ and the second $(1,u_\alpha)$, so the total lift is $(u_\alpha,u_\alpha)$ and returns to $1$. The first step moves $1$. If the second were fixed, its inverse would fix the two-step endpoint $u_\alpha$. Commutation of $u_\alpha$ with $\alpha$ would then force $\delta=-\alpha$. The third step could fix $u_\alpha$ only for $\delta=\alpha$, and the inverse fourth could fix $1$ only for $-\delta=\alpha$. Thus all four steps are legal. Append one legal inverse pair at $1$ to make six steps. This realizes the [lift of the legal word](appendix-a-native-factor-halving.md#ou-factor-half-words) directly.

Use these six-letter words on the two extra segments with $\alpha=+++$ and $\alpha'=+-+$ respectively. Both endpoint tests pass. Identify the weak matrices with units $C=u_\alpha$ and $D=u_{\alpha'}$. Based at $x_1$, writing indices for sites, the right square $1,2,3,4,1$ has product $D$ and the left square $1,4,5,0,1$ has product $CD^{-1}$. They commute exactly if $C,D$ commute, but $CD-DC=(\alpha\times\alpha')/2\ne0$. The group commutator of the loops transforms by conjugation at their common base. Its real weak half trace is strictly less than one since a unit quaternion with real part one must be identity. Exchanging the traversal order changes the matrix even though cyclicity gives equal traces for the two orders.

**A separate change of one central link.** Under the same rule keep the tree words and use three inverse pairs on the second extra segment. On the first extra segment compare three inverse pairs with six repetitions of $(+++,---)$. Isometry keeps the single-step overlap at $1/2$. Every $v_b$ has angle $\pi/6$, so $v_b^6=-1$. The lifts $(1,1)$ and $(-1,-1)$ have the same bilateral operator and both return with the original sign. All columns are $\rho e_2$. Only the first extra link changes, from $(I_3,I_2)$ to $(I_3,-I_2)$. Its alignment and the weak half trace of the left square both change from $1$ to $-1$. On this bond H.7.3 gives leading terms $\pm\beta^4 K_M$ and opposite response signs under its strict bound. Every exhibited full word has positive probability at each mark and positive global raw probability. The two loops always use the same history.

**Which signs can be recovered?** An identity bilateral action at $1$ gives $l=r$. Commutation with all quaternions then gives kernel $\{(1,1),(-1,-1)\}$. Negating just one factor negates the signed endpoint. The principal word specifies a lift even when its operator forgets that lift. The cover of H.6.1

$$
(A_3,A_2,z)\longmapsto(z^{-2}A_3,z^3 A_2)
$$

has kernel $(z^2 I_3,z^{-3} I_2,z)$ for $z^6=1$ by setting both blocks to identity. The two weak central values above are distinct in $G_6$. A local weak center change of frame would transform the site column and all incident links, preserving $X_P$. Simultaneously negating all states preserves height, overlaps, guards, signed updates and both endpoint tests, hence the law. It flips all columns and leaves the links unchanged, a global weak center transformation.

At **one fixed link**, keeping only the two independent real sign classes $\{q,-q\}$ loses the sign of a nonzero real pairing because flipping one endpoint reverses it. In the **entire supported box**, retain all links and the real sign classes at all sites. Choose the sign at the root. Every tree edge has $X\ge1/2>0$. The two representatives at the child give opposite pairings, exactly one positive. Proceeding along the tree recovers all relative signs up to one global flip. The central comparison changed a link. Neither the bilateral operator alone nor the adjoint weak loop detects that change.

**Hopf reading and tangent transport.** The fixed-axis Hopf reading $q i\bar q$ becomes $l q(\bar r i r)\bar q\bar l$ after a bilateral word. It is invariant under every initial right phase $q\mapsto q e^{it}$ exactly when $\bar r i r=\pm i$, since an imaginary unit commuting with $i$ must lie on that axis. Even where descent holds the Hopf reading forgets the central pair above. Transport solely by endpoint ratios $q_{\rm site}(x)\overline{q_{\rm site}(y)}$ telescopes to identity on every loop. [Quantum Geometry, Appendix E.6](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/en/appendix-e-s06-spacetime-gauge-and-thermodynamics.md#L9-L27) distinguishes kinematic holonomy in state space from transport between spacetime sites. Spatial incidence here is an additional choice beyond the state trajectory.

For the original operator $A=M_a^2$, the rational half pulse $(2I+2A-A^2)/3$ is exactly $M_a$. It is identity on the fixed plane. On the rotating plane $A^2+A+I=0$ reduces it to $I+A$, a [rotation by $\pi/3$](appendix-a-native-factor-halving.md#ou-factor-half-midpoints). Six repetitions act as identity on every vector bilaterally but have weak lift $-I_2$. Short-edge tangent holonomy of the resulting polygon uses yet another connection.

**Octant check.** Change the repeated address to $(---,-++)$. Write $M$ for the step, $p=1$ and $h=Mp$. Then $s=p\cdot h=2/3$, $p\cdot M^2p=0$, all six steps are legal, the weak product is again $-I_2$ and $M^6=I$. For comparison only, short-edge tangent transport from $p$ to $h$ is the restriction to the tangent space of the real matrix

$$
T=I+J+J^2/(1+s),\qquad J=hp^T-ph^T .
$$

It rotates the edge plane from $p$ to $h$ and fixes the orthogonal complement. Along the short great circle the unit tangent has normal derivative and the constant perpendicular vectors are parallel, proving the restriction formula. Successive transports are $M^j T M^{-j}$. Cancellation gives total product $(M^{-1}T)^6$. Now $M^{-1}T$ fixes $p$. The fixed and rotating planes give $\operatorname{tr}M^{-1}=3$, and the two rank-one terms give $\operatorname{tr}(M^{-1}J)=1-p\cdot M^2p=1$. From

$$
J^2=s(hp^T+ph^T)-hh^T-pp^T
$$

we get $\operatorname{tr}(M^{-1}J^2)=-s$, hence $\operatorname{tr}(M^{-1}T)=3+1/(1+s)=18/5$. Removing the fixed normal and a fixed axis of the three-dimensional tangent rotation leaves $2\cos\theta=8/5$. A finite order would make this rational number an algebraic integer as the sum of a root of unity and its inverse, hence an integer, a contradiction. The sixth power of $M^{-1}T$, the tangent return, therefore also has infinite order, with

$$
\cos(6\theta)=2(4(4/5)^3-3(4/5))^2-1=-11753/15625 .
$$

The spatial links of H.7.2 do not use this tangent transport.

**How much freedom remains when the spinor returns?** Continue the history of H.7.1 and read the cumulative left factor at each exact return to the initial rational spinor $q$. Even with $l=q r\bar q$, the [first-return transports](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar) are dense in $\mathrm{SU}(2)$. A congruence depending on $q$ makes powers of rotations about two distinct axes satisfy the conjugacy constraint. Legal address choices keep the path away from $q$ until the last step. At a fixed zero mark, successive excursions are independent and identically distributed, each multiplying the transport on the left. For every full-support occurrence prior and finite positive gain the cumulative law converges weakly to Haar probability as the return count grows. Mixing the fixed-mark laws with the source posterior $\Pi(q,\ell)/\mu(q)$ gives the same limit, as does the diagnostic chain.

**When does persistence first become visible?** Take any legal address $a$ from $q$ to $x$ and return immediately by its inverse. The first step has the same probability under both preparations. Put $f_\ell=K_{z_\ell}(x,a^{-1})$. Reversibility at each mark gives a strictly positive excess $\mu(x)\operatorname{Var}_{\pi_x}(f_\ell)/\mu(q)$ in the probability of the two steps under persistence. Yet their left factors multiply to the identity. The [observation theorem at signed returns](appendix-h-native-return-observer.md#thm-ou-apph-native-return-observer) proves this strict inequality and shows how the initial addresses of excursions along one history identify the retained effective tilt almost surely.

**Which preparation leaves more uncertainty about the next step?** Given just the current spinor, both laws predict the same address distribution. With a retained mark, earlier addresses update its posterior and improve prediction. The [path entropy theorem](appendix-h-native-path-entropy-selection.md#thm-ou-apph-native-path-entropy-selection) fixes the entire addressed flow $L$ at instruction epochs. Among all compatible stationary histories, the diagnostic alone maximizes the conditional path entropy rate. The rate lost under persistence is exactly $I(\kappa|\gamma_\ell|;a_0\mid q_0)>0$. The maximizing law therefore gives the lower probability of perfect alignment in H.7.3.

## H.7.6 Boundaries of the test and physical inputs {#sec-ou-apph-native-scope}

The [boundaries of H.6.7](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-scope) apply here.

- If either probed column is zero (including the extension $\rho=0$) or all Yukawas vanish, at least one amplitude drops out. At $t=0$ the even site operators act on separate occupation factors, the traces factor and the log adds. In all these cases the mixed response vanishes identically even with the sterile term. Normalized alignment is undefined at zero radius. A singleton box has no distinct bond.
- A zero real contraction or a nonedge kills the fourth order with no all-order inference. Changing color alone at fixed weak block also leaves this order unchanged. Adding a single-site scalar potential or pure-link scalar energy subtracts its $\beta$ multiple from the log and leaves the mixed response unchanged. The negative log reverses the sign and the thermal free energy multiplies the log response by $-1/\beta$. The leading coefficient holds also at $g=0$, so it cannot diagnose the degree-sixteen interaction. Multiplying the Dirac pair strength by real $\lambda$ multiplies the coefficient by $\lambda^2$ and scales the corresponding pair contribution to the norm bound by $|\lambda|$.
- At $\beta=0$ the ordinary normalized trace is one and the response zero. A parity insertion gives zero trace there by equal even and odd dimensions, so the log expansion fails. General temporal transports lack the positivity guarantee. There is no extension here to time-dependent preparations, Gauss projection or a zero slice count. The strict test makes no decision at equality of its error tolerance or outside its sufficient range.

Given the native flow, prior, gain and preparation map, the joint law in H.7.2 determines the distribution of fixed-background matter readings. Unbounded supported absolute heights and a positive common weight produce the posterior variation that distinguishes the two laws. The test on unmarked fields cannot identify individual multiplicity slots or signs. It also cannot distinguish the zeta spectrum from every other marked model. Scaling, the connected response and the deductions here are written arguments within their models. The spectral identities cited in H.6 and the conditional kinematic results in [Quantum Geometry, Appendix E.7](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/en/appendix-e-s07-intermediate-hypotheses-audit.md#L5-L18) retain their individual verification scope.

The threshold above applies separately on each background. If we average ordinary matter traces under the preparation law at instruction epochs before taking the log, even a pure-link energy could change the relative background weights. [Appendix H.8](appendix-h-native-annealed-response.md) keeps the original trace without additional scalar energy and asks when the two probes on the first tree bond can distinguish the laws.

The preparation supplies static weak links in a restricted image and columns of prescribed radius. The spatial lattice law, blocking, embedding, radius, physical prior and gain, energy and time conversions, common vacuum and independent four-dimensional gauge dynamics remain to be selected physically. The [master connection and stiffness postulate](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L9-L51) remain model inputs. No equality between this thermal trace and an oscillatory partition sum follows here.

The [four questions in Chapter 15](ch15-unified-verdict-and-open-roadmap.md) still have $4/4$ model witnesses and $0/4$ first-principles derivations. A common action without post-hoc fitting must determine gauge and heavy-threshold matching, the absolute scale, the Higgs mass and the electroweak hierarchy. It must select exactly three chiral generations and yield a strictly local, gauge-invariant, doubler-free interacting four-dimensional measure. In that same vacuum, transferable flavor dynamics must account for heavy-sector feedback, lepton and neutrino mixing and the ultraviolet dimension-six coefficients protecting the proton. The Lorentzian limit must give massless spin two, Newton normalization and a noncircular derivation of a small positive cosmological constant with the electroweak potential and cutoff dependence under control.
