# Counting zeta zeros and retaining one mark on the native half-step chain {#sec-ou-apph-native-zero-counting-limit}

Give equal mass to every signed zero occurrence through absolute height $T$, fix the [addressed edge flow of H.7.1](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs), rescale to both margins and keep one draw for a whole history. Does this select a single law? **The product $\lambda_T=T\kappa_T$ of cutoff and gain selects a family.** When the product tends to zero we recover the diagnostic that uses the source posterior afresh. At a finite positive limit every legal edge keeps positive conditional probability. At infinity the entire trajectory keeps one overlap, selected by the rank of the zero. Even after hiding the mark, different limiting products give different history laws. At infinite limiting product the universal Haar conclusion at signed returns fails, while at instruction epochs the excess probability of perfect first-bond alignment over the diagnostic reaches its strict maximum in this family.

The difficulty is that a column of the scaling determines *every* transition on a path. Weak convergence of the overlap and height alone does not justify multiplying conditional probabilities. We put the columns on a common interval and prove convergence there before forming the path products.

## 1. The experiment and the result {#sec-ou-apph-native-zero-experiment}

Section and equation numbers follow the original [experiment and theorem](https://github.com/the-omega-institute/trureturing-books/blob/22147658cbd8893a4089bbcfe8dba2ae27ba8f36/books/omega-unification/en/appendix-h-native-zero-counting-limit.md#L7-L65) and [complete proof](https://github.com/the-omega-institute/trureturing-books/blob/22147658cbd8893a4089bbcfe8dba2ae27ba8f36/books/omega-unification/en/appendix-h-native-zero-counting-limit.md#L67-L535).

Use Hamilton quaternions with $ij=k$, $\bar q$ denoting conjugation and $q\cdot x=\operatorname{Re}(q\bar x)$. The sphere $Q=S^3\cap\mathbb Q^4$ keeps both signs. Let $\mathcal B=\{\pm i\pm j\pm k\}$ with independent choices of signs. For each of the $64$ ordered addresses $a=(\alpha,b)\in\mathcal B^2$ put

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad v_b^2=(1+b)/2,\\
M_a q&=v_\alpha q\bar v_b=(3+\alpha)q(3-b)/12,\\
s_a(q)&=q\cdot M_a q=(9+\alpha\cdot(qb\bar q))/12 .
\end{aligned}
$$

These are the principal half steps of H.7.1. The identity $b^2=-3$ gives the unit factors and their squares. Taking real parts gives the overlap. Both vectors in its dot product have length $\sqrt3$, so $1/2\le s_a(q)\le1$. Each step preserves $Q$ and has inverse address $a^{-1}=(-\alpha,-b)$. The individual guard $0<s_a(q)<1$ removes precisely the fixed slots $\alpha q=qb$, at most one $\alpha$ per $b$. It admits $1/2$ and $2/3$. We count addresses even at coincident successors. All forbidden masses are zero and no weight is evaluated there. There is no block guard.

**The flow.** Let $d$ be the least positive denominator of $q$, $\nu_p$ the prime valuation, $m=\nu_3(d)$ and $d_0=d/(2^{\nu_2(d)}3^m)$. Write $h(q)=d_0 3^m$ for the minimum denominator on its bilateral Hurwitz-unit orbit. The units are the eight signed coordinate units and the sixteen units with all coordinates $\pm1/2$, acting by $q\mapsto lq\bar r$. Define

$$
\begin{aligned}
Z_0&=\sum_{q\in Q} h(q)^{-6},\quad \mu(q)=h(q)^{-6}/Z_0,\\
c(q)&=d_0^{-6}/((400/3)Z_0),\quad e(s)=\max(0,-\nu_3(s)),\\
F(s)&=\begin{cases}
27^{-e(s)}& e(s)\ge1,\\
74/9& e(s)=0,\ s\ne1/2,\\
148/9& s=1/2 .
\end{cases}
\end{aligned}
$$

On legal addresses set $L(q,a)=c(q)F(s_a(q))$. Use [the height and overlap count for the halved factors](appendix-a-native-factor-halving.md#ou-factor-half-height), also proved in [the signed-return theorem, Appendix A](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar), for this signed rational sphere. The primitive numerator has squared norm $d^2$, so the level is $j=2m$. At $j=0$ there are $48$ slots at $e=1$ and $16$ at $e=0$ before exclusions. Negating $\alpha$ sends $s$ to $3/2-s$, pairing fixed slots with $1/2$. At $j>0$ the counts at $e=j+1,j,j-1$ are $36,24,4$, all legal. Thus

$$
D_F(q)=\sum_{a\ \mathrm{legal}}F(s_a(q))
=(400/3)3^{-6m},\qquad \sum_a L(q,a)=\mu(q).
$$

At most $288(2h+1)^4$ points have height $h$, by counting bounded integer representatives and the bilateral actions of the $24$ units modulo simultaneous sign. Comparison with $\sum_{h\ge1}h^{-2}$ gives $0<Z_0<\infty$. Both step matrices and their inverses have entries in $\mathbb Z[1/6]$, so $d_0$ is preserved. Reversal preserves the overlap and $L$. Write $I$ for the countable set of attained legal overlaps and $r_s=\sum_{q,a:\,s_a(q)=s} L(q,a)>0$ for their probability masses. In particular at $q=1$ the one, two and three sign mismatches give $24,24,8$ legal slots at $5/6,2/3,1/2$.

**One mark.** Write $Y_\ell=|\gamma_\ell|$ for the absolute ordinate of a nontrivial zero $1/2+i\gamma_\ell$. Section 2 specifies the arithmetic inputs. Give equal mass $p_\ell$ to the slots $0<Y_\ell\le T$, retaining both signs and analytic multiplicity, and omit all others. An empty cutoff has no such probability law. For a nonempty cutoff take $0<\kappa_T<\infty$. With $z_\ell=\kappa_T Y_\ell$ use the unique scaled array with finite, strictly positive $A_s,B_\ell$

$$
T_{s\ell}=A_s B_\ell s^{z_\ell},\qquad
\sum_\ell T_{s\ell}=r_s,\quad \sum_s T_{s\ell}=p_\ell .
\tag{1}
$$

Subscripts distinguish the array from the cutoff. Draw $\ell$ once. Conditional on it, use the stationary addressed flow $L(q,a)T_{s\ell}/(r_s p_\ell)$ with $s=s_a(q)$. Start from its source marginal, normalize each row for the transition and update by $q_{i+1}=M_{a_i}q_i$. Denote the observed epoch law on $(q_i,a_i)_{i\in\mathbb Z}$ by $P_T$. The diagnostic $P_\star$ starts at $\mu$ and uses $K_\star=L/\mu$ at each state. Section 4 verifies the source-posterior interpretation.

The [fixed-prior gain limits](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-gain) hold for arrays with fixed margins. The [continuity argument in Appendix A.2 of the Gauss-state analysis](appendix-h-native-gauss-finite-energy.md#ou-apph-native-gauss-scaling) requires full-support approximating priors converging in $\ell^1$ and a finite limiting gain. Some limiting columns may have zero mass. Here every fixed finite set of labels loses all its mass. The [marked-ray experiment](appendix-d-marked-native-words.md#ou-marked-ray-tag-priors) takes fresh independent positive ordinates. Its sign words do not govern these transitions.

::: {.theorem #thm-ou-apph-native-zero-counting-limit title="Native zero-counting history and joint preparation limits" status="written-proof" proof="pf-ou-apph-native-zero-counting-limit" repository="https://github.com/the-omega-institute/trureturing-books" source="Native counting-limit theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2319"}
Let $T\to\infty$ and $\lambda_T=T\kappa_T\to\lambda\in[0,\infty]$. For the stationary laws recalibrated at each cutoff with one draw retained throughout, the following conclusions hold.

1. The stationary histories, jointly with sign and $Y_\ell/T$, converge weakly in the product topology of discrete states, addresses and signs and the usual interval $[0,1]$. The limiting sign is fair and independent, and the limiting relative height $u$ is uniform on that interval. The [conditional columns in §3](#ou-native-zero-columns) determine the [stationary flows in §4](#ou-native-zero-history), giving the limit $P^\lambda$ after hiding the mark. Every finite unmarked window converges in total variation. At finite $\lambda$ every finite legal word has positive conditional probability from its source. At infinity the supported words use one overlap throughout.
2. $P^0=P_\star$. Different limiting products give mutually singular observed histories, even from any specified rational source. The cluster laws for arbitrary gains are exactly those given by the cluster points of the product. Thus the observed history laws converge weakly if and only if the product converges. For every sufficiently large finite cutoff the full observed history has total variation distance one from each limit ([§5](#ou-native-zero-identification)).
3. Signed returns recur on the actual support. Cumulative left transport converges weakly to Haar probability on $\mathrm{SU}(2)$ at every rational source for each finite limit and for the diagnostic. Taking $T\kappa_T\to\infty$ first gives the mixture of subgroup Haar probabilities in (11) after hiding the mark. At $q^\dagger=(1+4(i+j+k))/7$ a component of posterior mass $37/150$ stays in $\{I_2,-I_2\}$ at all returns. The two iterated limits differ there. [Section 6](#ou-native-zero-returns) gives the conditional and mixed limits and the results when both indices grow together.
4. The distribution of the H.7 preparation $\Psi$ converges in total variation. Let $X$ be the normalized transported alignment on its first bond at prescribed radius $\rho>0$. Its mean is $3/4$. In the order $1/2,2/3,5/6,1$ the differences from the diagnostic in the four probabilities are $(\Delta_\lambda,-\Delta_\lambda,-\Delta_\lambda,\Delta_\lambda)$, where

   $$
   0=\Delta_0<\Delta_\lambda<\Delta_\infty\qquad(0<\lambda<\infty).
   $$

   [Section 7](#ou-native-zero-preparation) gives the four probabilities at instruction epochs and the equality conditions. Under the strict error bound in [§8](#ou-native-zero-response), the threshold event for the ordinary matter trace on each background has the same excess. [Section 9](#ou-native-zero-clock) gives the global raw-time covariance and proves its strict positivity at infinity and for all sufficiently large finite limiting products.
:::

::: {.proof #pf-ou-apph-native-zero-counting-limit}
<a id="ou-native-zero-rank"></a>

**2. From a right-closed count to a uniform rank**

We use only the critical-line assertion of classical RH [@thm-ou-ch03-imported-rh]. [Prelude §0.2](README.md#sec-ou-0-2) gives the source of Levent Alpöge’s proof. As in [One zero for the entire path](appendix-a-native-factor-halving.md#ou-factor-half-product), conjugation of the Dirichlet series and analytic continuation give equal orders at conjugate zeros. At $1/2$ the series of pairs $(2j-1)^{-s}-(2j)^{-s}$ is strictly positive and equals $(1-2^{1-s})\zeta(s)$ there. Indeed each pair is $\int_{2j-1}^{2j}s x^{-s-1}\,dx$, giving locally uniform convergence for $\operatorname{Re}s>0$ and continuation of the identity from $\operatorname{Re}s>1$ away from $1$. Thus zero ordinate is excluded.

The separate input from Brent, Platt and Trudgian, *Accurate estimation of sums over zeros of the Riemann zeta-function* ([arXiv:2009.13791v1](https://arxiv.org/abs/2009.13791v1), §2, (4)–(6)), counts positive ordinates with analytic multiplicity and half weight at the upper endpoint. It gives

$$
N_{\rm mid}(T)=B(T)+O(\log T),\qquad
B(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)+\frac78 .
$$

Indeed their $N=L+Q$, $S=Q+O(1/T)$ and $S\ll\log T$ give this estimate. Following [Appendix C, (9)–(10)](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises), bracket the right-closed positive count $N(T)=\#\{\ell:0<\gamma_\ell\le T\}$ between $N_{\rm mid}(T-1)$ and $N_{\rm mid}(T+1)$. Since $B'(T)=\log(T/(2\pi))/(2\pi)$, we have $N(T)=B(T)+O(\log T)$ and the entire multiplicity at $T$ is at most $N_{\rm mid}(T+1)-N_{\rm mid}(T-1)=O(\log T)$. Zeros are isolated and finite on compact ordinate intervals. Thus $N(T)\to\infty$ through finite counts, with unbounded distinct heights. We use no numerical zero list or effective remainder.

Sort the positive occurrences with repetitions and pair each with its conjugate, numbering tied slots arbitrarily within each sign. Draw $u$ uniformly in $(0,1)$ and an independent fair sign. Use slot $\lceil N(T)u\rceil$ of that sign, so $p_\ell=1/(2N(T))$. Let $h_T(u)$ be its height divided by $T$. Extend to the endpoints by the first and last slots. Put $C_T(x)=N(Tx)/N(T)$ for $0\le x\le1$. Then

$$
\sup_x |C_T(x)-x|\longrightarrow0,\qquad
\sup_u |h_T(u)-u|\longrightarrow0 .
\tag{2}
$$

The count gives the first limit pointwise for $x>0$ and $C_T(0)=0$. Bracket by neighboring points of any finite uniform mesh, then shrink the mesh. For $0<u\le1$, $C_T(h_T(u)-)<u\le C_T(h_T(u))$, and the same uniform error bounds left limits against the continuous identity. At zero take the right limit. This proves (2), including ties. A fixed finite set of bare labels has mass at most its cardinality divided by $2N(T)$, precluding tightness on the discrete occurrence set.

**Recalibration.** Apply [existence by finite rectangles](appendix-a-native-factor-halving.md#ou-factor-half-margins) and [uniqueness by bounded factor comparison](appendix-h-native-weight-canonicality.md#ou-native-weight-unique) to $I$ and the finite set of retained columns. These arguments cover nonempty finite or countable sets with strictly positive probability margins and pointwise finite positive entries. They give factor uniqueness up to reciprocal rescaling. Here $2^{-\lambda_T}\le s^{z_\ell}\le1$. In the rectangle proof one can retain all columns and exhaust only $I$. Missing labels carry zero mass and require no positive factors.

Normalize $\sum_s A_{T,s}=1$ in (1), possible since any column sum with $B_\ell>0$ and the lower bound on the entries forces a finite positive sum of row factors. With $z_T(u)=\lambda_T h_T(u)$ the conditional column probabilities are

$$
\begin{aligned}
J_T(s,u)&=s^{z_T(u)},\qquad Z_T(u)=\sum_t A_{T,t}J_T(t,u),\\
p_T(s\mid u)&=\frac{A_{T,s}J_T(s,u)}{Z_T(u)},\qquad
\int_0^1 p_T(s\mid u)\,du=r_s .
\end{aligned}
\tag{3}
$$

In fact $B_\ell=p_\ell/Z_T(u)$ on the slot, so $p_T(s\mid u)=T_{s\ell}/p_\ell$ is identical within each absolute-height tie. The common transition weight is $w_T(s)=F(s)A_{T,s}/r_s$ on $I$, extended by one elsewhere in $(0,1)$, a Borel extension. We recalibrate it at every $T$.

<a id="ou-native-zero-columns"></a>

**3. What a column selects**

**Finite limiting product.** Replace $z_T(u)$ in (3) by $\lambda u$. There exists a unique probability vector $A^\lambda$ with positive entries giving the margins $r,du$ by

$$
Z^\lambda(u)=\sum_t A^\lambda_t t^{\lambda u},\qquad
p^\lambda(s\mid u)=A^\lambda_s s^{\lambda u}/Z^\lambda(u).
\tag{4}
$$

To prove this, bound $\lambda_T,\lambda$ by $B<\infty$ along a tail, and for this $B$ set $c=2^{-B}$. Then $c\le J_T,Z_T\le1$. Integrating (3) gives $c r_s\le A_{T,s}\le r_s/c$. Every subsequence therefore has a diagonal subsequence converging in all entries and in $\ell^1$ by this summable bound. The limit is a strictly positive probability vector. By (2) and $|\log s|\le\log2$, $J_T(s,u)\to s^{\lambda u}$ uniformly. Thus along this subsequence $Z_T$ converges uniformly to the corresponding sum in (4), bounded below by $c$. Columns converge in $\ell^1$ uniformly in $u$ by summing the numerator errors and dividing with that lower bound. Integration gives the required row margins.

For uniqueness take two solutions $A,A'$ with normalizers $Z,Z'$ and columns $p,p'$. Put $x_s=A'_s/A_s$, $y(u)=Z'(u)/Z(u)$, $\phi(v)=v/(1+v)$. As in the bounded comparison for (1),

$$
\sum_s\int_0^1 (p'-p)(s\mid u)\big(\phi(x_s)-\phi(y(u))\big)\,du=0 .
$$

Both terms after expansion are absolutely integrable by total mass, and vanish by the margins. Each integrand before expansion is nonnegative since $p'/p=x_s/y$. Thus $x_s=y(u)$ for almost every $u$ simultaneously for all $s$, by countability. Normalization makes this common ratio one. This identifies every limit and proves convergence for the original sequence. In fact $A_{T,s}/r_s=(\int J_T(s,u)/Z_T(u)\,du)^{-1}$ converges uniformly in $s$ by the same bounds. The limiting weight is $w^\lambda(s)=F(s)A^\lambda_s/r_s$ on $I$. At $\lambda=0$ we get $A^0=r$, $Z^0=1$ and $w^0=F$.

**Infinite limiting product.** In increasing order of *overlap*, put

$$
a_s=\sum_{t<s}r_t,\quad b_s=a_s+r_s,\quad J_s=(a_s,b_s).
\tag{5}
$$

These intervals are disjoint and cover full Lebesgue measure since their lengths sum to one. This pairs increasing relative height with decreasing duration, as in the [opposite-order pairing for fixed margins](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-minimum). Here we need convergence of the conditional columns with moving margins. For $u\in J_s$ the limit is $p^\infty(t\mid u)=\mathbf1_{\{t=s\}}$.

Indeed choose $a_s<v<u<w<b_s$. At $x\le v$ and $t<s\le d$, cancellation of the factors in (3) gives

$$
p_T(t\mid u)p_T(d\mid x)
=e^{-\lambda_T(h_T(u)-h_T(x))\log(d/t)}
  p_T(t\mid x)p_T(d\mid u).
$$

Eventually $h_T(u)-h_T(x)\ge(u-v)/2$ by (2). Sum in $d\ge s$ and integrate over $0<x<v$. The integrated mass for $d\ge s$ is at least $v-a_s$, by the row margins on $d<s$. Hence

$$
p_T(t\mid u)\le
\frac{r_t}{v-a_s}e^{-\lambda_T(u-v)\log(s/t)/2}\qquad(t<s).
$$

For $t>s$ use $x\ge w$ and sum over $d\le s$. The integrated mass on this side is at least $(1-w)-(1-b_s)=b_s-w$, giving

$$
p_T(t\mid u)\le
\frac{r_t}{b_s-w}e^{-\lambda_T(w-u)\log(t/s)/2}\qquad(t>s).
$$

The two bounds tend to zero termwise and have summable majorants. This proves $\ell^1$ convergence to the point mass, uniformly on compact subintervals of $J_s$ by taking fixed exterior $v,w$ inside $J_s$. No gap between neighboring overlaps is needed.

**Interval boundaries.** Extend $a_s,b_s$ in (5) to $s\in[1/2,1]$ by using the masses strictly below and at or below $s$. The support values $I$ are dense in this interval. Indeed [From the generated group to legal words](appendix-a-native-factor-halving.md#ou-factor-half-words) gives a dense legal orbit from every signed seed for the full alphabet. With one address fixed, the continuous pairing runs from $1/2$ to $1$ as conjugation rotates $b$ from $-\alpha$ to $\alpha$, and every interior value is legal. Thus even on each such orbit the closure of the attained legal overlaps is $[1/2,1]$.

For each $u\in[0,1]$ there is a unique $s$ with $a_s\le u\le b_s$. Take the infimum of points where $b_s\ge u$, using right continuity and the left limit $a_s$, with $a_{1/2}=0$. Uniqueness follows since every open interval between distinct points has positive mass. In particular the closed intervals for different $s\in I$ are disjoint. At their endpoints use $\delta_s$ as the limiting conditional version. On the remaining null set, where the selected real $s$ is absent from $I$, use $\delta_{1/2}$ as an arbitrary version. These choices are Borel and affect no integrated law.

For ranks $u_T\to u$, the columns concentrate at the selected $s$ in the usual topology of $[1/2,1]$. To bound their mass at $t\le y<s$, choose $d\in I$ with $y<d<s$ and $v\in J_d$. Then $v<u$ and $p_T(d\mid v)\to1$. Sum the cross product above over $t\le y$ to bound the mass by

$$
\exp\big(-\lambda_T(h_T(u_T)-h_T(v))\log(d/y)\big)/p_T(d\mid v)
$$

for $1/2\le y<s$ and all sufficiently large $T$. This tends to zero. For $t\ge y>s$ choose $s<d<y$ and $v\in J_d$ above $u$. Both differences in the exponent change sign and the same bound tends to zero. Thus if $s\notin I$, every fixed finite set of overlaps loses all mass.

For $s\in I$ and $t\in I$ different from $s$ we have more. Choose $d\in I$ strictly between $t$ and $s$ and $v\in J_d$. For any $w\in J_s$ compare the ratio $p_T(t\mid\cdot)/p_T(d\mid\cdot)$ at $u_T$ with its value at $v$, and the ratio for $d,s$ at $u_T$ with its value at $w$. Both comparison values tend to zero. Multiplying and taking logs in (3) gives

$$
\limsup_{T\to\infty}\frac1{\lambda_T}\log\frac{p_T(t\mid u_T)}{p_T(s\mid u_T)}
\le (u-v)\log(t/d)+(u-w)\log(d/s).
$$

Let $w\to u$ within $J_s$. The first term is strictly negative on either side. Thus each fixed competing overlap has vanishing probability relative to the selected one.

At $u=0$ even the mass at $1/2$ tends to one, since it is nonincreasing in rank by (3) and tends to one at any fixed rank in $J_{1/2}$. At an endpoint in $(0,1)$ of $J_s$, convergence in the discrete overlap space need not hold. Approach the endpoint by interior ranks in $J_s$, or from outside by ranks in other open intervals, which exist arbitrarily close by full measure. In each sequence choose successively larger cutoffs with column mass greater than $1-1/n$ at the interval's own overlap, using the interior result for the $n$th fixed rank. Both sequences of actual slot heights divided by cutoff tend to the endpoint by (2). The masses at $s$ tend to one and zero respectively. In the second sequence every fixed finite set loses mass by concentration in the usual topology.

For every regime, convergence on a full measure set of ranks and the bound two now give

$$
\int_0^1\sum_s |p_T(s\mid u)-p^\lambda(s\mid u)|\,du\longrightarrow0 .
\tag{6}
$$

For the integrated conclusions the proofs use the arithmetic only through (2) and equal splitting within ties. For example, deleting the endpoint or giving each endpoint occurrence half weight, symmetrically and renormalizing before recalibration, gives the same limits when $T\kappa_T$ has the same limit. The relative mass change is $O(\log T/N(T))$, so the distribution functions still converge uniformly. Use rank intervals of the new lengths and apply (3)–(6) again. This argument requires no uniform stability estimate in the gain.

<a id="ou-native-zero-history"></a>

**4. The stationary law on its support**

Use $p(s\mid u)$ for (3), (4) or (5). For legal $s=s_a(q)$ put

$$
\begin{aligned}
E_u(q,a)&=L(q,a)p(s\mid u)/r_s,\qquad \xi_u(q)=\sum_a E_u(q,a),\\
K_u(q,a)&=E_u(q,a)/\xi_u(q)\quad(\xi_u(q)>0),\\
\pi_q(du)&=\xi_u(q)\,du/\mu(q).
\end{aligned}
\tag{7}
$$

Here and below the independent sign can be included with weight $1/2$ each way. All functions are Borel by countability, (3)–(5) and the indicated divisions. Grouping edges by $s$ gives $\sum_{q,a} E_u(q,a)=1$ at each $u$. Integrating restores $L$ on each edge and $\mu$ on each state. These rearrangements use nonnegative terms. Thus $\pi_q$ is a probability for every $q$ and is the posterior of the retained rank at that source. Reversal preserves $E_u$. In particular the destination also has law $\xi_u$ and every positive transition stays on $\{\xi_u>0\}$. Off this set one may define $K_u=K_\star$ for measurability, with no conditioning claim. On legal slots this gives

$$
\int K_u(q,a)\,\pi_q(du)=K_\star(q,a)=F(s_a(q))/D_F(q).
$$

The diagnostic uses this row at every step. A fresh draw from the unconditional prior would omit the source weighting.

At finite cutoff or finite limiting product (7) has full legal support. Its row is proportional to $w_T(s)s^{z_T(u)}$ or $w^\lambda(s)s^{\lambda u}$ respectively, since the common factor $c(q)/Z_T(u)$ or $c(q)/Z^\lambda(u)$ cancels. At infinity let $n_q(s)$ count legal slots at $s$. On $J_s$ and at its endpoints in the chosen version,

$$
\begin{aligned}
\xi_u(q)&=c(q)F(s)n_q(s)/r_s,\\
K_u(q,a)&=\mathbf1_{\{s_a(q)=s\}}/n_q(s)\qquad(n_q(s)>0),\\
\pi_q(J_s)&=p_q(s):=n_q(s)F(s)/D_F(q).
\end{aligned}
\tag{8}
$$

Within each charged interval the posterior is uniform. Thus every edge still has its original mass on average, but a conditional chain at infinity uses exactly one overlap. A strictly positive finite weight and finite tilt could never produce these rows. In fact each $q$ has at least three distinct legal overlaps. For fixed $b$ the rational vector $qb\bar q$ of length $\sqrt3$ has at least two nonzero entries. Start with signs opposite those entries and flip them one at a time. The dot products increase strictly. With two nonzero entries the maximum is at most $\sqrt6<3$, and with three at most the last of four values is removed. This is the [three-overlap argument of the return observer, §3](appendix-h-native-return-observer.md#thm-ou-apph-native-return-observer).

**Histories.** Draw $u$ once and start at $\xi_u$. For a finite interval with specified initial state and successive legal addresses the conditional probability is

$$
\xi_u(q_0)\prod_{i=0}^{n-1}K_u(q_i,a_i).
\tag{9}
$$

The indices can be translated arbitrarily. Sum out the last step by row normalization and the first by stationarity. Equivalently, generate future and past independently from the current state given $u$, using the same row for reversed addresses in the past. Repeated reversal in (7) gives (9) on every interval crossing the origin. Each draw can be made by cutting a unit interval in a fixed enumeration into lengths equal to the row masses and using a fresh independent uniform variable. This gives a measurable two-sided law, unique on the cylinder $\sigma$-field by (9). The diagnostic uses $\mu,K_\star$. The observed support consists of all legal histories at finite product, and exactly the legal histories of constant overlap at infinity. Indeed every such finite block has positive mass, by (8) in the latter case, and any violation is witnessed in a finite block. With relative height included, the joint support at infinity pairs a history of overlap $s$ with precisely $[a_s,b_s]$. Any neighborhood of such a pair admits a finite block and a positive length of $J_s$ giving it positive mass. Outside the closed interval the initial edge already rules out the pair. At finite product every rank in $[0,1]$ is in the joint support with every legal history.

For almost every fixed $u$, (6) and its pointwise proof give $\ell^1$ convergence of $E_u$ since summing absolute errors by overlap gives exactly the column error. Hence $\xi_u$ converges in $\ell^1$, and the rows converge at each positive limit source by division. For a word of positive limiting probability all its rows are such sources. For a zero probability word either the initial mass tends to zero or the first missing factor after a positive prefix tends to zero. Thus (9) converges on every word. The limiting probabilities sum to one. On their countable space take a finite part of limiting mass at least $1-\epsilon$ and bound errors elsewhere by the two tail masses. This gives total variation convergence, with $d_{\rm TV}=\sup_B|P(B)-Q(B)|$. Integration by bounded convergence includes the auxiliary $u$ and sign in this window result.

For the full sequence use the same uniforms in the preceding construction for every cutoff and the limit. For each $u$ where the columns converge, all cumulative endpoints for each positive limiting row converge. The countably many boundary equalities for the sampling uniforms have probability zero. Thus the initial state and, successively in each direction, every fixed finite portion eventually agree almost surely. Integrating over $u$ gives almost sure product convergence in this coupling. Together with (2) this proves weak convergence including the actual relative height, by testing bounded continuous functions. Equivalently one may keep the signed relative ordinate with limit uniform on $[-1,1]$. The actual height fraction has finite support at each cutoff and diffuse limit, so its total variation distance to that limit is one. The auxiliary rank within a slot represents the same draw. One may include the tilt in $[0,\infty]$ in the weak limit. By (2), $z_T(u)\to\lambda u$ at finite product and $z_T(u)\to\infty$ at infinite product for every $u>0$.

Conditioning on $q_0=q$ preserves the observed window and weak conclusions since this cylinder has constant mass $\mu(q)>0$ and is both open and closed. With a specified rank at a positive limiting source the conditional argument also applies wherever the columns converge. The normalized height and rank tend together, so sequences of specified slots approaching an interior point of $J_s$ have the same conclusion there. At finite $\lambda$ this holds throughout $[0,1]$ by uniform convergence and continuity of (4).

At infinity, for $u_T\to u\in[a_s,b_s]$ with $s\in I$ and $n_q(s)>0$, even the rows at a specified $q$ converge to (8). Divide their finitely many weights in (7) by $p_T(s\mid u_T)$ and use the ratio bound for each fixed competitor in §3. Every successor reached with positive limiting probability again has an $s$-slot by reversal. Thus conditional paths from that specified source converge by the same argument, even at the endpoints. This does not imply convergence of the random initial source conditional on such a sequence of slots. If the columns lose all mass on finite overlap sets then $\xi_{u_T}$ loses all mass on finite state sets by (7).

<a id="ou-native-zero-identification"></a>

**5. What one history can distinguish**

**Recurrence.** Fix the rank or the diagnostic and write $\xi,K$ for the invariant probability and row. For each $q$ with $\xi(q)>0$ start at $q$ and set $\sigma_0=0$,
$\sigma_{j+1}=\inf\{n>\sigma_j:q_n=q\}$, using infinity for an empty set. A visit to $-q$ does not count. Under a stationary start, the events of a last visit to $q$ at time $n\ge0$ are disjoint, each of probability $\xi(q)\Pr_q(\sigma_1=\infty)$ by taking decreasing limits of finite events avoiding $q$. Their union is null. Conditioning on $q_0=q$ proves all returns finite simultaneously. Integrating against $\pi_q$ gives the same assertion at every rational source with mark hidden.

First-return words have no earlier positive visit and carry the successive row products. They are countable and have total mass one. Prescribing the first $j$ excursions gives the cylinder of their concatenation, whose probability factors because every word starts back at $q$ with the same kernel. Hence excursions, including their lengths, are independent and identically distributed conditional on this fixed kernel. This is the recurrence and factorization argument of [the signed-return theorem, §§2 and 5](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar), here on the positive support. Return times and completed words are measurable by finite-prefix tests.

**Reading the rows.** The initial addresses of successive excursions have empirical row tending almost surely to $K(q,\cdot)$. For example, for one indicator centered by its mean the exponential moment is at most $\cosh t\le e^{t^2/2}$ by the chord on $[-1,1]$ and the power series. Independence and exponential Markov bounds for both signs and a union bound over the addresses give probability at most $128e^{-n\varepsilon^2/2}$ of maximum error at least $\varepsilon>0$ after $n$ returns. The tails of this summable bound and a countable intersection over rational tolerances prove the claim, as in [the return observer, §4](appendix-h-native-return-observer.md#thm-ou-apph-native-return-observer). No discreteness of the tilt distribution is required. At infinity the resulting row has zeros on legal slots by (8) and the three-overlap property. This separates the infinite limit from every fully positive case.

For a full legal kernel every state in the legal orbit of $q$ is visited almost surely. A shortest path from $q$ to a different state followed by its inverse is a positive-probability first excursion, and repeated excursions give a hit almost surely. On each finite prefix ending at the first hit, the future uses the same kernel from that state. Thus the empirical rows are recovered simultaneously on the countable orbit. In particular one can compare **different calibrations**.

Let $\eta$ denote the distribution of the effective tilt $z$ before observing a source. For (3) it is finite, for (4) it is uniform on $[0,\lambda]$ with the convention $\delta_0$ at zero. Write $A$ for the normalized row factors in either case. Define for real $x$

$$
Z(z)=\sum_s A_s s^z,\qquad
G(x)=\int \frac{e^{zx}}{Z(z)}\,\eta(dz).
$$

These tilts have compact support and $Z$ is bounded away from zero there. The row margins give $r_s=A_s G(\log s)$. At retained tilt $z$ the row is proportional to $F(s)e^{z\log s}/G(\log s)$. Suppose two calibrations with tilts $z,z'$ give the same rows on the orbit. Their unnormalized weights have constant ratio within each state. The ratio is the same across an edge by its common reverse overlap, hence constant on the orbit. Consequently for some $c>0$

$$
G_{\rm second}(x)=c\, e^{(z'-z)x}G_{\rm first}(x)
\qquad(x=\log s\ \text{on the orbit}).
\tag{10}
$$

By §3 even a single legal orbit of the full alphabet has attained overlaps dense in $[1/2,1]$. Both sides of (10) therefore agree on an interval. They agree on all of $\mathbb R$ by expanding at an interior point, since bounded tilts give globally convergent exponential series with termwise integration on every bounded interval.

As $x$ tends to $+\infty$ and $-\infty$, respectively, $\log G(x)/x$ tends to the largest and smallest support points. Bound the exponential by its extreme value and retain the positive mass within any fixed distance of that extreme for the other bound. Thus (10) forces equal support widths. The width is $\lambda$ for (4). Moreover, if $b$ is the largest support point, $e^{-bx}G(x)\to\eta(\{b\})/Z(b)$ as $x\to+\infty$ by dominated convergence. A finite cutoff has a top atom and a positive-length uniform law has none. Once two distinct heights are present, the cutoff also has nonzero width.

For each full calibration the set of possible row collections on the orbit is compact in the countable product of row spaces, being the continuous image of the compact tilt support. Membership of the empirical limit in such a set is measurable. The disjointness just proved, together with the missing slots at infinity, gives mutual singularity for every two distinct limiting products, and between each sufficiently large finite cutoff and each limit. This holds from every $q$ and after mixing over the recorded $q_0$. In particular even the **unmarked** full-history total variation distances in these comparisons equal one. Equal tilts within a calibration never distinguish signs or multiplicity labels.

Finally $[0,\infty]$ is compact under $x\mapsto x/(1+x)$ with infinity sent to one. Every subsequence admits a further subsequence with a limiting product, and §4 identifies its history law. Conversely each cluster product occurs along such a subsequence. Thus the observed histories converge weakly exactly when the product converges. The same cluster description by images holds for fixed windows and $\Psi$, where different images need not separate all parameters. For example the gains $\kappa_T=T^{-2}$, $\lambda/T$ with fixed $\lambda>0$, and $1$ realize the three regimes.

<a id="ou-native-zero-returns"></a>

**6. Weak transport at exact signed returns**

For real coordinates use the identification

$$
H(a+bi+cj+dk)=
\begin{pmatrix} a+bi&c+di\\-c+di&a-bi\end{pmatrix}.
$$

The images of $i,j$ square to $-I_2$ and have product $H(k)$ in that order, with the opposite sign in reverse order. Thus $H$ is multiplicative, conjugation becomes adjoint and the determinant is squared norm. Orthonormal rows and determinant one force the displayed form on $\mathrm{SU}(2)$. Write $m_H$ for normalized round measure on this group, invariant under both multiplications. For a chronological segment $[i,j)$ set

$$
l_{ji}=v_{\alpha_{j-1}}\cdots v_{\alpha_i},\qquad
r_{ji}=v_{b_{j-1}}\cdots v_{b_i},\qquad
q_j=l_{ji}q_i\bar r_{ji}.
$$

Use identity for empty products and inverses for reversal. Substitution gives the same order on both sides. At the $n$th signed return to $q$, $U_n=H(l_{\sigma_n,0})$ and $l_{\sigma_n,0}=q r_{\sigma_n,0}\bar q$. Central signs matter.

**The group for a given row support.** At a supported $q$ and fixed kernel, let $\nu$ be the one-excursion left transport law. By §5 the law of $U_n$ is $\nu^{*n}$, the product of $n$ independent copies with later factors on the left. The identity is an atom by an immediate inverse pair. Reversal of a first return gives a supported first return with inverse transport. Let $G$ be the closure of the subgroup generated by these atoms. Then $\nu^{*n}$ tends weakly to Haar probability $m_G$ on $G$.

Here are details for possibly restricted support. A bi-invariant probability on $G$ can be obtained by restricting $m_H$ to open $1/j$ neighborhoods of $G$ in the chord metric, normalizing and taking a weak subsequential limit. The neighborhoods have positive measure and are invariant under left and right multiplication by $G$. For compactness, use nested finite Borel partitions of the sphere of diameters tending to zero, obtained by refining finite covers by small balls. Extract a diagonal subsequence on which all cell probabilities converge. The consistent limits choose a nested chain of cells by subdividing a unit interval in the child proportions, ignoring zero masses. The closures meet in one point, a measurable limit of chosen representatives. Its distribution is a weak limit since the error of replacing a continuous test by cell values tends uniformly to zero. The distance to $G$ has limiting integral zero, and invariance passes to continuous tests. Such a probability is unique by integrating $f(xy)$ in the two orders against two bi-invariant probabilities.

For real continuous $f$ on $G$, put $\mathcal P f(x)=\int f(gx)\,d\nu(g)$. All $\mathcal P^n f$ inherit the modulus of continuity $\omega_f$ of $f$ and its Haar integral. Their maxima are nonincreasing and minima nondecreasing. Products of the atoms are dense in $G$ by inverse closure. For $\delta>0$ choose a finite $\delta/2$-net of products and pad them by identity atoms to one positive length $k$. Every $\delta$-ball has $\nu^{*k}$-mass at least a common $c>0$, the least of the padded product masses. Write $D_n$ for the oscillation of $\mathcal P^n f$. For a minimizer $y$, factors in the ball centered at $yx^{-1}$ give values at $x$ within $\omega_f(\delta)$ of the minimum. Use mass $c$ there and bound the remainder by the maximum. This gives

$$
D_{n+k}\le(1-c)D_n+c\,\omega_f(\delta),\qquad
D_n\le\omega_f(\delta)+(1-c)^{\lfloor n/k\rfloor}D_0 .
$$

First let $n\to\infty$ and then $\delta\downarrow0$. Since the common integral lies between the extrema, evaluation at the identity proves weak convergence.

For a full legal kernel the atoms are exactly the transports of all legal first-return words. The [signed-return proof, §§3–4](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar) proves density of this set for each $q\in Q$ with these principal factors, exact signed endpoint and individual guards. Its legal-word and rational conjugacy arguments depend on no mark probabilities. We use that geometric result together with recurrence and positivity here. It gives $G=\mathrm{SU}(2)$ for every present cutoff mark, every finite limiting product at every $u$, and the diagnostic. For hidden persistence integrate the **powers** against $\pi_q$ and use bounded convergence on continuous tests. One never takes powers of a freshly mixed excursion law.

At infinity let $G_{q,s}$ be the above group for the uniform rows restricted to $s$ in (8). Only $s$ with $n_q(s)>0$ enter. The hidden limit as $n\to\infty$ is

$$
\sum_{s:\,n_q(s)>0} p_q(s)\,m_{G_{q,s}} .
\tag{11}
$$

It equals $m_H$ exactly when all these groups are full. A proper closed subgroup of the connected sphere group has infinite index, since a finite-index closed subgroup is open by the closedness of the other cosets. Infinitely many disjoint translates force Haar measure zero. A positive mixture component on such a subgroup precludes equality.

<a id="ou-native-zero-cycle"></a>

**A native counterexample.** Consider the proposed extension

> “After taking the counting limit with $\lambda_T\to\infty$, at every $q\in Q$ the cumulative left transport at successive signed returns converges weakly to $m_H$ both for almost every retained rank under the source posterior and for the hidden persistent law.”

Take $b^\dagger=i+j+k$ and $q^\dagger=(1+4b^\dagger)/7$, a rational unit since $1+16\cdot3=49$. At $s=1/2$ equality in the dot product requires $\alpha=-q b\bar q$. Conjugation by $q^\dagger$ fixes $\pm b^\dagger$. For $b=i+j-k$ it gives

$$
q^\dagger b\overline{q^\dagger}
=\frac{-47b+32(b^\dagger\cdot b)b^\dagger+8b^\dagger\times b}{49}
=\frac{-31i+j+79k}{49}.
\tag{12}
$$

Cyclic permutations and negatives cover the other nonaxial triples, so none goes to a sign triple. Thus precisely $(-b^\dagger,b^\dagger)$ and its inverse remain. With $h=v_{b^\dagger}^2=(1+b^\dagger)/2$, conjugation by $h$ cycles the coordinates and fixes $b^\dagger$. The same two addresses therefore remain at *every* $q^\dagger h^j$. Since $q^\dagger$ commutes with $v_{b^\dagger}$, the address $(-b^\dagger,b^\dagger)$ multiplies these states by $h^{-1}$ and the inverse by $h$. The order of $h$ is six, with $h^3=-1$. The conditional law (8) is the simple symmetric walk on this signed six-cycle.

If the net exponent of $h$ is $k$, the cumulative left factor is $v_{b^\dagger}^k$. At a signed return $6\mid k$, so it lies in $\{1,-1\}$. Both values occur at first return by immediate reversal and by six moves in one direction. The group is exactly $\{I_2,-I_2\}$. Here the denominator is $7$, so $m=0$ and

$$
p_{q^\dagger}(1/2)=\frac{2(148/9)}{400/3}=\frac{37}{150}.
\tag{13}
$$

This component also has positive stationary mass $\mu(q^\dagger)37/150$ at the specified source. At every return count the hidden law there puts at least $37/150$ on a closed Haar-null set. The conditional laws on $J_{1/2}$ are entirely on that set. Equivalently (11) charges it while $m_H$ does not. This contradicts both conclusions of the proposed extension. No finite orbit was imposed on the original preparation.

**Which limit comes first?** For each fixed number $n$ of excursions from $q$, the probability of any specified tuple is a finite-word probability with the return tests on that word. By §4 these probabilities converge for the posterior mixture, and conditionally at converging columns with positive limiting source. The endpoint row argument of §4 gives the same conclusion at a specified incident source. Recurrence gives total mass one on the countable tuple space. The finite-part argument of §4 gives total variation convergence, also for $U_n$. At fixed cutoff, taking $n\to\infty$ first always gives $m_H$. Taking the cutoff first gives $m_H$ after many returns at finite limiting product, and (11) at infinity. Thus the two iterated weak limits differ at $q^\dagger$ in the latter regime. At any finite count the transports are countably supported and have total variation distance one from $m_H$, since each singleton has zero $m_H$-mass by invariance.

**Simultaneously growing return counts.** Fix $q$. If $\lambda_T\le B<\infty$, the bounds in §3 give $K_u(q',a)\ge 2^{-3B}K_\star(q',a)$ at every state $q'$ for every retained rank. Indeed $A_{T,s}/r_s$ lies between $2^{-B}$ and $2^B$, and the exponential is between $2^{-B}$ and one. For the full group the net above can be taken from single first-return transports, so $k=1$. Fix a realizing word for each net point. A word of length $l$ has at least $2^{-3Bl}$ times its positive diagnostic probability. Thus $c$ may be taken uniform over these cutoffs and ranks at fixed $\delta$. Every sequence $n_T\to\infty$ gives Haar convergence, also after posterior mixing.

If $\lambda_T\to\infty$, two schedules suffice to see the obstruction at $q^\dagger$. For the hidden laws take increasing thresholds $T_j\to\infty$ such that for all $T\ge T_j$ the total variation error at return $j$ against the counting limit at that return is below $1/j$. This is possible by fixed-count convergence. Taking $n_T=j$ on $[T_j,T_{j+1})$ gives the weak limit (11). Alternatively, take $\delta=1/T$ in the net bound, with its positive $c_T$ for all marks at that cutoff. Choose $n_T\ge T$ so that $(1-c_T)^{n_T}<1/T$. The bound for $D_{n_T}$ now gives $m_H$ for every continuous test. Thus the return schedule matters even when both indices diverge.

<a id="ou-native-zero-preparation"></a>

**7. The joint preparation and the first bond**

Use [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) unchanged. On the open $3\times2\times1$ box suppress the final zero coordinate and order the sites by

$$
(x_0,\ldots,x_5)=((0,0),(1,0),(2,0),(2,1),(1,1),(0,1)).
$$

Assign $q_{\rm site}(x_j)=q_{2j}$, total quaternion $\rho q_{2j}$ and doublet $\phi_{x_j}=\rho H(q_{2j})e_2$ once per site, with fixed prescribed $\rho>0$. For $[i,j)$ from $y$ to $x$ use the link $U_{xy}=(I_3,H(l_{ji}))\in S(U(3)\times U(2))$, with identity color and circle representatives. Its weak block is $W(U_{xy})=H(l_{ji})$. The right factor remains in the site relation.

1. Use $[2j,2j+2)$ for $x_j\to x_{j+1}$, $0\le j\le4$.
2. For $x_5\to x_0$ use $[10,16)$ if $q_{16}=q_0$, otherwise reverse $[0,10)$.
3. For $x_4\to x_1$ use $[16,22)$ if $q_{16}=q_8$ and $q_{22}=q_2$, otherwise reverse $[2,8)$.

The tests use signed equality and act separately. Store each link once with $y=x+\hat i$, inverting transport when necessary. No history is rejected. For a Borel field event $B$ the law is

$$
\int_0^1\sum_{q_0}\sum_{a_0,\ldots,a_{21}}
\xi_u(q_0)\prod_{i=0}^{21}K_u(q_i,a_i)
\,\mathbf1_{\{\Psi\in B\}}\,du ,
\tag{14}
$$

with successive legal choices, or $\mu,K_\star$ for the diagnostic. Countable records give measurability. Equation (9) gives normalization and total variation convergence passes to this image, including every measurable background reading. A configuration has positive point mass exactly when realized by some positive record. The topological support of the law is the closure of those configurations. Frame changes $k_x$ transport the columns by $W(k_x)$ and the links by $k_xU_{xy}k_y^{-1}$, giving the corresponding orbit law.

Write the first two right triples as $b_{\rm in},b_{\rm out}$. The real inner product of second columns of $H$ equals the quaternion dot product. Using the site relation and cancellation of the left unit gives the gauge-invariant first-bond alignment

$$
\begin{aligned}
X&=\rho^{-2}\operatorname{Re}(\phi_{x_1}^\dagger W(U_{x_1 x_0})\phi_{x_0})\\
 &=\operatorname{Re}(v_{b_{\rm out}}v_{b_{\rm in}})
 =1-d_{\rm Ham}(-b_{\rm in},b_{\rm out})/6 .
\end{aligned}
\tag{15}
$$

Here $d_{\rm Ham}$ counts coordinate mismatches. Reversing the stored link and exchanging endpoints preserves the real pairing.

**The four masses.** At $q_1=q$ given $u$, the reversed incoming and outgoing addresses are independent with common row $K_u(q,\cdot)$ by (7) and (9). The diagnostic has the same factorization with $K_\star$. Set

$$
\begin{aligned}
f_b(q,u)&=\sum_\alpha K_u(q,(\alpha,b)),&
\bar f_b(q)&=\int f_b(q,u)\,\pi_q(du),\\
C&=\sum_q\mu(q)\int\|f(q,u)\|_2^2\,\pi_q(du),&
C_\star&=\sum_q\mu(q)\|\bar f(q)\|_2^2 .
\end{aligned}
$$

Perfect alignment requires equality of these two right triples after reversing the incoming address. Thus it has probability $C$. Simultaneous negation of both sides of an address preserves the overlap and guard at the same source, hence $f_b=f_{-b}$, including the zeros. Negating just the second right draw in its marginal reflects $X$ in $3/4$. The probabilities in increasing order are therefore

$$
(C,\,1/2-C,\,1/2-C,\,C),\qquad
\Delta=C-C_\star=\sum_q\mu(q)\sum_b\operatorname{Var}_{\pi_q} f_b(q,u).
\tag{16}
$$

The diagnostic replaces $C$ by $C_\star$. Both means are $3/4$ and the scalar distance in total variation is $2\Delta$. All four probabilities are positive even at infinity. At $q=1$ every attained overlap has an identical number of slots for each right triple, so the right row there is uniform. This row has positive middle mass. Formula (16) is the [H.7.3 variance identity](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-separation) also used in [the path entropy comparison, §8](appendix-h-native-path-entropy-selection.md#thm-ou-apph-native-path-entropy-selection), rederived for the changed support. We use no path entropy formula requiring a fixed full occurrence law.

**When is the excess strict?** For $n_q(s)>0$ let $g_b(q,s)$ be the fraction of the $n_q(s)$ slots having right triple $b$. Given $q,u$, let $S$ denote the overlap of one outgoing draw, with probabilities from (7). Conditional on $S=s$ all its slots are equally likely. Hence $f(q,u)=\mathbb E(g(q,S)\mid q,u)$ and $S$ given just $q$ has law $p_q$ in (8). At infinity $f(q,u)=g(q,s)$ on $J_s$ for a supported $q$. Expanding the squared deviations gives

$$
\Delta_\infty-\Delta
=\sum_q\mu(q)\int
 \mathbb E\big(\|g(q,S)-f(q,u)\|_2^2\mid q,u\big)\,\pi_q(du).
\tag{17}
$$

All sums are of bounded expectations. Equality in (16) with $\Delta=0$ requires and suffices that $f$ be posterior-almost surely constant in each row. At infinity this means that $g(q,s)$ is independent of $s$ in the row. At every finite calibration each row has positive probability at all its overlaps, so the latter condition also characterizes equality in (17) row by row.

For $0<\lambda<\infty$ the same condition characterizes vanishing row variance. Indeed $\pi_q$ has positive density everywhere and $f$ is continuous in $u$. A constant component $f_b=h_b$ implies

$$
\sum_{s:\,n_q(s)>0}
 n_q(s)(g_b(q,s)-h_b)w^\lambda(s)e^{\lambda u\log s}=0
\qquad(0<u<1).
$$

Differentiating at an interior point through order one less than the number of bases gives a Vandermonde matrix in distinct $\lambda\log s$, with determinant the nonzero product of pairwise differences. Thus $g_b(q,s)=h_b$ throughout the row. The converse follows by averaging. Independence of $g$ from $s$ is equivalent to identical legal overlap histograms across right triples. Indeed each triple has at least seven legal slots. If there is a fixed slot, the pairing with $1/2$ and positivity of each constant fraction force a fixed slot at every triple. The histogram totals are therefore all seven or all eight, so the constant fractions are $1/8$.

At $q^\dagger$ only $\pm b^\dagger$ occur at $1/2$, while all triples have legal slots. Thus the row has nonconstant $g$ and positive middle mass. Equations (16)–(17) prove $0<\Delta_\lambda<\Delta_\infty$ for $0<\lambda<\infty$. At zero the rows are $K_\star$ and $\Delta_0=0$. The first-bond law thus separates the three regimes. The finer distinction among *all* finite positive parameters in §5 uses the whole addressed history. By §4 the excess converges along each specified product limit. The same column proof with $h_T(u)=u$ in (3) gives continuity of $\Delta_\lambda$ throughout $[0,\infty]$ by (9) and (15). Thus there is no uniform positive lower bound over positive products.

**Finite cutoffs.** With one distinct height the array factors as $r_s p_\ell$, giving the diagnostic. With at least two heights the excess is strictly positive even before passage to the limit. To check this without an unbounded tilt, consider $q^\dagger$ again. At level zero every right triple has the same total $F$-weight $2(74/9)+6/27=50/3$, by the two $e=0$ slots per triple before exclusions in [the level-zero count](appendix-a-native-factor-halving.md#ou-factor-half-height). For $\pm b^\dagger$ all but weight $6/27$ is at $1/2$, and nothing exceeds $5/6$. Each other triple, by (12), has a slot at $(441+111)/588=46/49>5/6$ with weight $74/9$ and none at $1/2$. Its normalized $F$-weighted overlap distribution therefore has strictly greater upper tails at all thresholds from $1/2$ through $5/6$ and no smaller upper tails elsewhere, using strict exceedances.

At the lowest tilt $z_-$ the multiplier $s^{z_-}/G(\log s)$ of $F$ is strictly decreasing, since its reciprocal is a positive mixture of $s^{z-z_-}$ with some strictly positive exponent. At the highest tilt it is strictly increasing by the reverse argument. Summing the successive increments of either multiplier against the tails shows that each axial right triple has probability greater than $1/8$ at the lowest tilt and less than $1/8$ at the highest. Both extreme tilt classes have positive posterior mass. This proves strictness in (16) for these cutoffs, and (17) is again strict.

<a id="ou-native-zero-response"></a>

**8. Ordinary matter response on each background**

Use exactly the one-generation wall of [H.6.1–4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots) and [H.7.3, Static trace](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-separation). There are $N=6$ sites, seven undirected edges and $32N$ fermion modes. Take unit pair strength, wall coupling $g>0$, hopping $t\in\mathbb R$, complex Yukawas $y_\nu,y_e,y_u,y_d$, complex sterile Majorana parameter $\mu_{\rm M}$, static fields, identity temporal links, zero sources and ordinary cyclic closure before Gauss projection. In the notation of H.6.3, $V_x$ is the degree-sixteen site interaction plus the Dirac and sterile pair terms and $h_e$ is the Hermitian hopping operator without $t$. Use the normalized full trace $\tau_F=2^{-32N}\operatorname{Tr}$ and

$$
\begin{aligned}
\mathcal H&=\sum_x V_x+t\sum_e h_e,\qquad
F_\infty=\log\tau_F(e^{-\beta\mathcal H}),\\
\mathcal D&=\left(\prod_e^{\rm ordered}e^{-\beta t h_e/(2M)}\right)
                   \prod_x e^{-\beta V_x/(2M)},\\
F_M&=\log\tau_F((\mathcal D^\dagger\mathcal D)^M)
\qquad(M=1,2,\ldots).
\end{aligned}
$$

Use the fixed six matchings by axis and smaller-coordinate parity, first applied on the right. The traces are positive for real parameters by Hermiticity and invertibility. Multiply just the two endpoint columns by independent real $p_x,p_y$, keeping links, $\mu_{\rm M}$ and all other data fixed. On the log trace take either $\mathcal R=[p_xp_y]$ at zero or $\mathcal R F=\tfrac14\sum_{a,b=\pm1}ab F(a,b)$. Set

$$
\begin{aligned}
m_1&=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2,\\
K&=t^2 m_1\rho^2/12,\qquad K_M=K(1+2/M^2),\qquad 1/\infty=0,\\
C_*&=32|t|\cdot7+2gN\sum_{\sigma\in\{0,1\}^{16}}|w_{16}(\sigma)|\\
&\quad+2N\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}\,2m_1}\,\rho\right),
\qquad R=\log(3/2)/C_* .
\end{aligned}
$$

Here $w_{16}$ is the H.6.3 vertex coefficient $T_6(\sigma_1,\ldots,\sigma_{12})T_2(\sigma_{13},\ldots,\sigma_{16})$. On a $2p$-bit word $T_p$ vanishes unless it has $p$ ones, and for exactly $p$ ones it is $k_p(-1)^l l!(p-l)!$ with $l$ ones in the first half and $k_6=36,k_2=1$. Thus $C_*>0$.

The box is open and bipartite, its first two sites adjacent, and (15) gives the real contraction $\rho^2 X$ in either orientation. Therefore the deterministic [H.6.6 coefficient and remainder](appendix-h-h16-spectral-higgs.md#thm-ou-apph-h16-spectral-higgs-response), with the uniform bound of H.7.3, give for both probes and all these $M$

$$
\left|\mathcal R F_M-\beta^4 K_M X\right|
\le(\log2)\frac{(|\beta|/R)^6}{1-|\beta|/R}\qquad(|\beta|<R).
\tag{18}
$$

Indeed the Dirac pair has squared upper-triangle norm $2m_1\rho^2$ by H.6.2. Cauchy–Schwarz on its $\binom{32}{2}$ entries and the single sterile pair give the site bound above. Each hop has norm $32$ and the two half layers have total weight one. The complex continuation in H.6.6 scales both creation and annihilation linearly in the amplitudes and reverses the gate order for the adjoint before continuation. For amplitude moduli at most one the normalized trace differs from one by at most $e^{|\beta|C_*}-1\le1/2$ on $|\beta|\le R$. Both amplitude operations thus inherit the log bound $\log2$, and the terms through degree five in H.6.6 give (18) by Cauchy estimates. These are pointwise results with no hypothesis on the prior. Also, one slice and the exact exponential for $\beta/M$ agree to first order. Bounding both tails from degree two and telescoping gives a product error at most $(|\beta|C_*)^2 e^{|\beta|C_*}/M$. The log has Lipschitz bound two in that trace disc, so either probe converges uniformly there to the exact one.

For $t\ne0$, at least one nonzero Yukawa and $\rho>0$, we have $K>0$. With independent inverse temperature satisfying

$$
0<\beta\le R/2,\qquad 24(\log2)\beta^2<K R^6 ,
$$

the right side of (18) is at most $2(\log2)\beta^6/R^6<\beta^4 K_M/12$. The alternatives $X=1$ and $X\le5/6$ lie strictly on the corresponding sides of the test after this error. On every record, simultaneously for both probes, every positive integer slice count and exact evolution,

$$
\mathbf1_{\{\mathcal R F_M>(11/12)\beta^4 K_M\}}
=\mathbf1_{\{X=1\}} .
\tag{19}
$$

Thus (14) gives the full background-wise response law and (16) its exact crossing contrast. The common leading mean does not determine the higher orders. No decision is inferred at equality in the strict tolerance or outside the sufficient range.

At $\beta=0$ the normalized trace is one and the response zero. A zero probed column or all Yukawas zero removes an amplitude. At $t=0$ even site terms act on separate occupation factors, so the log is additive. Each case gives zero mixed response even with the sterile term. At zero radius $X$ is undefined. A nonedge or a vanishing real contraction makes the fourth-order coefficient vanish. This alone gives no all-order conclusion. A single site has no such bond. The leading term also holds at $g=0$ and cannot detect the wall coupling. No zero slice count, parity insertion, general temporal transport, time dependence, log of an averaged trace or Gauss-projected trace enters (19).

<a id="ou-native-zero-clock"></a>

**9. Reading the same block in raw time**

Let $\tau_s=-\log s$, $\tau_i=-\log s_{a_i}(q_i)$ when indexed by instructions, and $\bar\tau=\sum_s r_s\tau_s\in(0,\log2)$. The strict bounds use legality and the row at $1$. In all laws use one global normalization, holding the current source at age $0\le v<\tau_0$ and using the current instruction and its successor for the first bond. The stationary measure is the epoch measure times $dv/\bar\tau$ on this interval. Indeed [two-sided nonexplosion](appendix-a-native-factor-halving.md#ou-factor-half-words) holds for every legal word, hence also after restriction. For completeness, on a path put successive epoch coordinates $S_0=0$, $S_{j+1}-S_j=\tau_j$ in both directions. Under time translation by $t$ split by $v+t\in[S_j,S_{j+1})$, shift the path by $j$ and put $v'=v+t-S_j$. Epoch stationarity and translation of Lebesgue measure turn the original age restriction into $v'-t\in[S_{-j},S_{1-j})$ on the shifted path. These intervals partition the line. Summing the nonnegative pieces proves invariance.

Integrating out age biases by $\tau_0/\bar\tau$ for both laws, with no use of residual or two-step duration. The rank density becomes $\sum_s \tau_s p(s\mid u)/\bar\tau$. The current edge masses are $\tau_s L(q,a)/\bar\tau$, and their source sums give the raw state law. The two clocks are equivalent on age-independent histories since every duration is positive, with epoch expectations recovered by dividing the raw expectation of $Y/\tau_0$ by that of $1/\tau_0$ for bounded $Y$. The denominator is $1/\bar\tau$. The convergence results of §4 pass to this bias by boundedness and continuity of $\tau_0$ on the discrete record. One can include age by multiplying an independent uniform fraction by $\tau_0$. Separate normalization at each rank would keep the rank law uniform by design.

At the middle state write

$$
d_b(q,u)=\sum_{\alpha\ \mathrm{legal\ at}\ b}
 K_u(q,(\alpha,b))\tau_{s_{(\alpha,b)}(q)},\qquad
d(q,u)=\sum_b d_b(q,u).
$$

Reversal preserves duration. On the supported middle rows $d>0$ and the bias changes the first right draw to $d_b/d$, leaving the second at $f_b$. The raw middle mass is $\mu(q)d(q,u)\pi_q(du)/\bar\tau$. Sign symmetry persists. Consequently the four masses retain the pattern in (16) and mean $3/4$, now with

$$
\begin{aligned}
C_{\mathrm{raw}}
 &=\bar\tau^{-1}\sum_q\mu(q)\int\sum_b d_b f_b\,\pi_q(du),\\
C_{\star,\mathrm{raw}}
 &=\bar\tau^{-1}\sum_q\mu(q)\sum_b
   \left(\int d_b\,\pi_q(du)\right)\bar f_b(q),\\
C_{\mathrm{raw}}-C_{\star,\mathrm{raw}}
 &=\bar\tau^{-1}\sum_q\mu(q)\sum_b\operatorname{Cov}_{\pi_q}(d_b,f_b).
\end{aligned}
\qquad\text{(20)}
$$

This is the [H.7.4 covariance](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-clock), with bounded summands after summing over the eight triples. It vanishes at zero product. At finite positive product (20) specifies the contrast without inferring a sign from (16). The pointwise test (19) transfers (20) directly.

**A sign at infinity.** Here (8) gives $d_b=\tau_s g_b(q,s)$. The contribution of $q$ to the numerator of the contrast before multiplication by $\mu(q)$ is

$$
\sum_s p_q(s)\tau_s
\big(\|g(q,s)\|_2^2-g(q,s)\cdot\bar f(q)\big),
\tag{21}
$$

summing only over its overlaps. At level zero $\bar f$ is uniform by the per-triple count in §7. The bracket is then $\|g-\bar f\|_2^2$, positive for some slots at $q^\dagger$.

For $j=2m>0$ use the [aligned-side count](appendix-a-native-factor-halving.md#ou-factor-half-height). After an axial left multiplication putting the zero residue of the primitive numerator in the scalar position modulo three, the other residues specify a sign triple $\delta$. This only permutes the left choices in the overlap count. On each side two choices $\pm\delta$ are aligned. The exponent $e$ is $j+1$ minus the number of aligned sides. For each aligned right triple its diagnostic mass is $(2\cdot27+6)/(400/3)=9/20$. At $e=j-1$ both sides are aligned, with total probability $4\cdot27/(400/3)=81/100$. At every such overlap $g$ splits equally between those two right triples by sign symmetry, so the bracket is $1/2-9/20=1/20$. Elsewhere the bracket is at least $-\|\bar f\|_2^2/4\ge-1/8$ by completing the square and using $\max_b\bar f_b\le1/2$.

Negating $\alpha$ pairs slots within each positive $e$ since $\nu_3(3/2)=1$. Their weights coincide and the average duration is $-\tfrac12\log(s(3/2-s))$, between $\log(4/3)$ and $(\log2)/2$. Thus (21) is at least

$$
\frac{81}{100}\frac{\log(4/3)}{20}
-\frac{19}{100}\frac{\log2}{16}>0 ,
$$

since $(4/3)^3>2$. Hence the infinite-product raw contrast is strictly positive by its own calculation. By (20), this contrast is a difference of bounded two-step expectations with fixed denominator. The same continuity argument as in §7 makes it positive also for all sufficiently large finite products.

:::

## 10. What remains to be selected {#sec-ou-apph-native-zero-scope}

Equation (19) tests a threshold on each history. If we average the ordinary traces $Z_M$ over (14) before taking the logarithm, the fourth coefficient for both probes is $3K_M/4$ under either law. The [separation theorem for the averaged trace](appendix-h-native-counting-annealed-law.md#thm-ou-apph-native-counting-annealed-law) uses the detour $0\to5\to4\to1$. At instruction epochs for $10^9\le\lambda\le\infty$, the persistent law gives strictly lower mean alignment along this path. Thus under the nondegenerate matter assumptions of that theorem both probes of $\log E Z_M$ have strictly larger sixth coefficients under persistence for all orders and counts including exact evolution except one vertical-first slice. [In raw time](appendix-h-native-counting-annealed-law.md#ou-counting-annealed-limits) we weight by $\tau_0/\bar\tau$ before averaging. The fourth coefficient remains $3K_M/4$. The threshold contrast in (20) leaves open whether these averaged responses distinguish the clocks.

The counting law determines a mathematical family for a prescribed flow. A fixed positive gain belongs to the regime $T\kappa_T\to\infty$. For the [joint weights in Chapter 15, Question 1](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-zero-counting-limit), equal occurrence weights alone select neither that scaling of gain nor a unique joint preparation. The arguments here are written deductions within the model, with no new kernel verification or numerical replay. Repetition on one persistent path does not sample the population of marks.

The [AF-GUT master connection](https://github.com/the-omega-institute/trureturing-books/blob/22147658cbd8893a4089bbcfe8dba2ae27ba8f36/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L26-L51), its [open problems](https://github.com/the-omega-institute/trureturing-books/blob/22147658cbd8893a4089bbcfe8dba2ae27ba8f36/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L351-L359) and the [Prelude](README.md#sec-ou-0-1) retain **4/4 MODEL witnesses and 0/4 first-principles derivations**. The target is one master functional over minimal arc cells, horizontal gauge links, the vertical Higgs and chiral matter bridge, and Regge hinge deficits. Its phase includes the hinge sum $\sum_h N_h\delta_h/(8\pi)$, with loads $N_h$ and deficits $\delta_h$. The common stiffness $g_A^{-2}=\kappa_{\rm arc}\operatorname{Tr}_{\rm Weyl}(X_A^2)$ for gauge generators $X_A$ at the arc scale remains a postulate. Its coefficient is distinct from the gain in (1). The ordinary static thermal trace supplies no identification with that oscillatory sum. The prior, gain, blocking, spatial incidence, weak embedding, radius, energy and clock conversions, physical dynamics and common vacuum remain to be selected.

1. Without post-hoc fitting, the functional must give the absolute scale, heavy thresholds, higher-loop and gravitational corrections closing the gauge-coupling gap in the $10^{13}$–$10^{17}\,\mathrm{GeV}$ range, the Higgs mass near $125.2\,\mathrm{GeV}/c^2$ and $v/M_P\sim10^{-17}$. These are the stated targets.
2. It must select exactly three chiral generations by a mathematical mechanism compatible with the fermion-doubling obstruction, and give a strictly local, gauge-invariant, interacting four-dimensional measure with a doubler-free continuum limit.
3. In the same vacuum it must determine the three-generation Yukawa spectra, heavy-sector feedback, CKM and PMNS mixing, CP violation and the neutrino mass operator. It must decide whether dimension-six $qqq\ell$ coefficients vanish to all orders or permit proton decay.
4. The Lorentzian continuum theory must yield massless spin two with helicities $\pm2$, Newton normalization and a noncircular derivation of the positive $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ with vacuum energy and cutoff dependence controlled, without assuming the horizon radius.
