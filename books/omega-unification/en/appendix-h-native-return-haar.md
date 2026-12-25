# Haar convergence of weak transport at signed returns of the native half-step chain

Does the weak transport in *Omega Unification*, H.7.1–2, approach Haar law when observed at successive returns to the exact starting spinor? **Yes, for every rational unit spinor, every full-support zero-occurrence prior and every finite positive gain.** A congruence depending on the starting spinor gives two circles in the closure of the first-return transports. This yields weak convergence on $\mathrm{SU}(2)$ for each persistent mark, for their source-posterior mixture and for the diagnostic chain.

H.7.5 exhibits noncommuting loops at $1$. The density of unrestricted half-step words in the book's Appendix A does not by itself give density subject to an exact return. At a signed return the left factor must equal the conjugate of the right factor by the starting spinor, including the lift sign. We solve that arithmetic constraint and arrange that the word first returns at its last letter. This lets us average over the actual excursions. The frame experiment in “How do exact frame returns and angular-window returns compare?” prescribes independent choices of norm-$17$ loops in $\mathrm{SO}(3)$.

## 1. Observation and theorem

The numbering below follows the original [theorem in §1](https://github.com/the-omega-institute/trureturing-books/blob/afd5c032ccbe13a836952fa6d13130c9d047736e/books/omega-unification/en/appendix-h-native-return-haar.md#L47-L56) and [proof in §§2–5 and Appendices A and B](https://github.com/the-omega-institute/trureturing-books/blob/afd5c032ccbe13a836952fa6d13130c9d047736e/books/omega-unification/en/appendix-h-native-return-haar.md#L58-L281).

Use Hamilton quaternions with $ij=k$, conjugation $x\mapsto\bar x$, squared norm $N(x)=x\bar x$ and inner product $x\cdot y=\operatorname{Re}(x\bar y)$. We identify the unit sphere with $\mathrm{SU}(2)$ by

$$
H(a+bi+cj+dk)=
\begin{pmatrix}a+bi&c+di\\-c+di&a-bi\end{pmatrix}.
$$

The images of $i,j$ square to $-I_2$ and anticommute with product $H(k)$. Conjugation gives the adjoint and the determinant is $N$. Conversely the orthonormal rows and determinant one force the second row to be $(-\bar w,\bar z)$ for first row $(z,w)$. This identifies the groups and their usual topologies. Write $m_H$ for Haar probability, given by normalized round area since both left and right unit multiplications are orthogonal.

Take $Q=S^3\cap\mathbb Q^4$ with both signs distinct. Let $\mathcal B=\{\pm i\pm j\pm k\}$ with independent signs. At each of the $64$ ordered addresses $a=(\alpha,b)\in\mathcal B^2$ put

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad v_b^2=(1+b)/2,\\
M_ax&=v_\alpha x\bar v_b=(3+\alpha)x(3-b)/12,\\
s_a(x)&=x\cdot M_ax=(9+\alpha\cdot(xb\bar x))/12 .
\end{aligned}
$$

Indeed $b^2=-3$, and taking real parts gives the last formula. These principal factors are units with $v_{-b}=v_b^{-1}$. Each step preserves $Q$ and has inverse address $(-\alpha,-b)$. Both imaginary vectors in the dot product have length $\sqrt3$, so $1/2\le s_a(x)\le1$. The individual guard $0<s_a(x)<1$ excludes exactly $M_ax=x$, equivalently $\alpha x=xb$. It allows $1/2$ and $2/3$. For either fixed side at most one partner is forbidden. All address probabilities count literal slots even at coincident destinations.

Starting at $q_0=q$, write $a_i=(\alpha_i,b_i)$ for instruction $i$ and $q_{i+1}=M_{a_i}q_i$. For $0\le i\le j$ put

$$
\begin{aligned}
l_{ji}&=v_{\alpha_{j-1}}\cdots v_{\alpha_i},&
r_{ji}&=v_{b_{j-1}}\cdots v_{b_i},&
q_j&=l_{ji}q_i\bar r_{ji},\\
\sigma_0&=0,&
\sigma_{n+1}&=\inf\{j>\sigma_n:q_j=q\},&
U_n&=H(l_{\sigma_n,0}).
\end{aligned}
$$

Empty products are $1$, the infimum of the empty set is infinity, and $U_n$ is read at a finite return. The state identity follows by substitution with later factors on the left. A visit to $-q$ never counts. We observe the ordered weak factor of H.7.2 at instruction epochs.

Let $\mathcal O$ label all nontrivial zeta-zero occurrences $1/2+i\gamma_\ell$, keeping the two signs and each slot of analytic multiplicity. Use the H.7.1 laws specified in §2 with prior $p$ and gain $\kappa$. Write $\mathcal L_{q,\ell}$ for the law at given source and fixed mark, $\mathcal L_q$ for the persistent law at given source with mark hidden, and $\mathcal L_q^{\,0}$ for the diagnostic at that source.

::: {.theorem #thm-ou-apph-native-return-haar title="Haar limit at signed returns of the native chain" status="written-proof" proof="pf-ou-apph-native-return-haar" repository="https://github.com/the-omega-institute/trureturing-books" source="Native signed-return Haar theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2242"}
For every $q\in Q$, every probability $p$ with $p_\ell>0$ for all $\ell\in\mathcal O$ and every $0<\kappa<\infty$, all $\sigma_n$ are finite simultaneously almost surely under each of these laws. For every $\ell$,

$$
\mathcal L_{q,\ell}(U_n),\qquad
\mathcal L_q(U_n),\qquad
\mathcal L_q^{\,0}(U_n)
\quad\Longrightarrow\quad m_H\qquad(n\to\infty).
$$

Convergence means convergence of integrals against every continuous function on $\mathrm{SU}(2)$. At every positive finite return count the three laws have the same countable dense set of atoms, identified in §3. At every finite count, including zero, each law has total variation distance one from $m_H$ in the supremum-over-events convention.
:::

::: {.proof #pf-ou-apph-native-return-haar}
**2. The two epoch laws and recurrence**

We give the H.7.1 preparation explicitly. Appendices A and B below derive its two normalization facts. For $x=P/d\in Q$ with least positive common denominator $d$ let $\nu_p$ denote prime valuation on nonzero rationals, $m=\nu_3(d)$ and $d_0=d/(2^{\nu_2(d)}3^m)$. Let $G$ act bilaterally by pairs of Hurwitz units (the eight signed coordinate units and the sixteen units with coordinates $\pm1/2$), modulo simultaneous negation. With $h$ the minimum denominator on $Gx$, set

$$
h(Gx)=d_0 3^m,\qquad Z_0=\sum_{x\in Q} h(Gx)^{-6},\qquad
\mu(x)=h(Gx)^{-6}/Z_0,\qquad c(x)=\frac{d_0^{-6}}{(400/3)Z_0}.
$$

At legal overlaps put $e(s)=\max(0,-\nu_3(s))$ and

$$
F(s)=
\begin{cases}
27^{-e(s)}&e(s)\ge1,\\
74/9&e(s)=0,\ s\ne1/2,\\
148/9&s=1/2 .
\end{cases}
\qquad L(x,a)=c(x)F(s_a(x)).
$$

All edge masses and address probabilities at forbidden slots are zero without evaluating a weight. Appendix A gives $0<Z_0<\infty$ and $\sum_a L(x,a)=\mu(x)>0$. The step and its inverse have entries in $\mathbb Z[1/6]$, so denominator exponents away from $2,3$ cannot increase in either direction. Thus $d_0$ is preserved. Reversing a step preserves its overlap by symmetry of the inner product, hence also $L$. Let $I$ be the countable set of attained legal overlaps and set $r_s=\sum_{x,a:\,s_a(x)=s}L(x,a)$ for $s\in I$. This is a strictly positive probability.

Classical RH enters as in H.7.1 for the critical-line representation. We use the occurrence convention and the separate zero-count input of “One zero for the entire path” in Appendix A of *Omega Unification*. The labels form a countable set with $0<|\gamma_\ell|<\infty$. In particular, the paired alternating series at $1/2$ is positive and equals $(1-\sqrt2)\zeta(1/2)$, excluding a central zero. The argument below needs only countability and individually finite tilts. Put

$$
z_\ell=\kappa|\gamma_\ell|,\qquad T_{s\ell}=A_s B_\ell s^{z_\ell},\qquad
\sum_\ell T_{s\ell}=r_s,\qquad \sum_s T_{s\ell}=p_\ell .
$$

Both margins are strictly positive probabilities and every base entry $s^{z_\ell}$ is finite and positive. Appendix B gives the unique scaled array and positive finite factors up to reciprocal rescaling. Fix $B_{\ell_0}=1$ at one label. For all marks use the same $w(s)=F(s)A_s/r_s$ on $I$, extended by one elsewhere in $(0,1)$, a Borel function by countability. At $s=s_a(x)$ legal put

$$
\begin{aligned}
D_z(x)&=\sum_{a\ \mathrm{legal}}w(s_a(x))s_a(x)^z,&
K_z(x,a)&=w(s)s^z/D_z(x),\\
E(x,a,\ell)&=L(x,a)T_{s\ell}/r_s=c(x)B_\ell w(s)s^{z_\ell},&
\Pi(x,\ell)&=\sum_a E(x,a,\ell)=c(x)B_\ell D_{z_\ell}(x).
\end{aligned}
$$

Every row contains moving letters, so $0<D_z(x)<\infty$ for finite $z\ge0$. Summing $E$ over marks gives $L$. Grouping edges by overlap at fixed mark gives $\sum_s T_{s\ell}=p_\ell$. These rearrangements involve nonnegative terms. Reversal preserves $E$ separately at each mark, so destination and mark have the same law $\Pi$ as source and mark.

For persistence draw $\ell$ once from $p$, then start from $\Pi(\cdot,\ell)/p_\ell$. Given the mark and the past at current state $x$, use $E(x,a,\ell)/\Pi(x,\ell)=K_{z_\ell}(x,a)$ and retain the mark. This conditional chain has invariant probability $\Pi(\cdot,\ell)/p_\ell$ positive at every state. Conditioning instead on the initial state $q$ alone assigns the mark probabilities

$$
\pi_q(\ell)=\Pi(q,\ell)/\mu(q).
$$

The diagnostic starts from $\mu$ and uses at every step

$$
\bar K(x,a)=L(x,a)/\mu(x)=\sum_\ell \pi_x(\ell)K_{z_\ell}(x,a).
$$

Reversal of $L$ gives invariance of $\mu$. This diagnostic uses $F$ at zero tilt. The displayed one-step average does not give a rule for redrawing a persistent mark.

For either kernel with the initial data fixed, the forward law can be constructed by partitioning $[0,1)$ recursively. Subdivide each half-open interval for a finite history into half-open intervals in address order, with relative lengths equal to the current row probabilities. Omit empty intervals. Every point determines a unique successive address at every depth, and the preimage of each finite history has length the product of its transition probabilities. Lebesgue measure thus gives the required path law. Mixing over the countable initial data gives the specified starts. A return at a prescribed index and the transport up to it are read from finite histories, so the return events and readings are measurable.

**Finite returns.** Fix either a mark or the diagnostic, denote its kernel by $K$ and its invariant probability by $\lambda$. From a specified state each finite legal address word has probability the product of its successive $K$ entries, all strictly positive. Under the stationary start, for each $j\ge0$ the event of a visit to $q$ at $j$ and none later has probability $\lambda(q)\Pr_q(\sigma_1=\infty)$ by stationarity and the conditional transition rule (take decreasing limits of finite avoidance events). These events are disjoint for different $j$. Their common probability must be zero. Since $\lambda(q)>0$, a chain started at $q$ returns almost surely. Moreover finitely many visits including the initial one would have a last visit. The countable union of last-visit events is null even after conditioning on the positive-mass event $q_0=q$. This proves simultaneous finiteness without irreducibility on $Q$. Averaging the null probabilities with $\pi_q$ gives the assertion for hidden persistence.

**3. Exact first-return atoms**

Let $\mathcal V$ be the subgroup of unit quaternions generated by the $v_b$. Inverses are letters. Since $\sqrt{12}=2\sqrt3$, a word of even length has rational coordinates and one of odd length has coordinates in $\{t/\sqrt3:t\in\mathbb Q\}$. The two possibilities are disjoint for units, so length modulo two defines a homomorphism $\epsilon$ on $\mathcal V$. For each $l$ write $r=\bar q l q$ and consider

$$
\mathcal S_q=\{l\in\mathcal V:\bar q l q\in\mathcal V,\ \epsilon(\bar q l q)=\epsilon(l)\}.
$$

This is a countable subgroup since conjugation preserves products and inverses. We claim that the atoms of $U_1$ are exactly $H(\mathcal S_q)$. Necessity follows from equal word lengths and $lq\bar r=q$. In particular a simultaneous change of sign preserves that equation but changes the weak factor. Negating only one side would give $-q$.

**Two letters with a free partner.** We refine the legal word construction in “From the generated group to legal words” of Appendix A of *Omega Unification*. From a current state $x$, realize any pure left pair $(v_c v_d^{-1},1)$ by chronological addresses

$$
(-d,-t),\quad(c,t),\qquad t\in\mathcal B .
$$

The endpoint $y=v_c v_d^{-1}x$ is independent of $t$. The first step fixes $x$ only if $dx=xt$, eliminating at most one $t$. The second step is fixed exactly when its inverse fixes $y$, requiring $cy=yt$ and eliminating at most one more. The intermediate point $v_d^{-1}x v_t$ equals the particular point $q$ for at most one $t$, by cancellation and injectivity of $t\mapsto v_t$. Thus we may enforce both strict guards and avoid $q$ at the intermediate epoch. For a pure right pair $(1,v_c v_d^{-1})$ take

$$
(-t,-d),\quad(t,c).
$$

Here $y=x\overline{v_c v_d^{-1}}$ and the exclusions are $tx=xd$, $ty=yc$, or $v_t^{-1}xv_d=q$. Again at most three of eight choices are excluded. The argument works even if $x$ or $y$ is $q$.

Every even factor can be written in such pairs by grouping consecutive letters, since $v_{-d}=v_d^{-1}$. For a nonidentity even factor use the fewest pairs possible. Take prefixes in whole pairs, in chronological order. No nonempty prefix has product $1$, and no proper prefix has the full product, since deleting the prefix in the first case or the remaining suffix in the second would shorten the expression.

**Even lifts.** For $l\in\mathcal S_q$ even with $l\ne1$, first realize $(l,1)$ in a shortest sequence of pure left pairs. No pair endpoint returns to $q$, since that would require prefix product $1$. Then realize $(1,r)$ in a shortest sequence of pure right pairs. At a right prefix with product $R$, the state $lq\bar R$ equals $q$ exactly for $R=r$. This happens first at the end. The free choices above protect all intermediate epochs. For $l=1$ also $r=1$, and any moving address followed by its inverse is a first return with both factors $1$.

**Odd lifts.** Choose $\alpha$ with $v_\alpha\ne l$. The even nonidentity factor $v_\alpha^{-1}l$ can be realized on the left as above, reaching $x=v_\alpha^{-1}lq$ without returning. Now choose $b$ with $v_b\ne r$ and $\alpha x\ne xb$. These two restrictions together exclude at most two choices. The single legal address $(\alpha,b)$ reaches $lq\bar v_b\ne q$. Finish on the right with the even nonidentity factor $r v_b^{-1}$ in a shortest sequence of pairs. A prefix $R$ reaches $q$ exactly when $R v_b=r$, first at completion. Thus the final lift is exactly $(l,r)$ and this too is a first return.

All constructed words have positive probability under every conditional kernel and the diagnostic. Conversely the first return is almost surely one of countably many finite words. This proves the claim, also after posterior mixing. In particular $-1=v_b^6$ belongs to $\mathcal S_q$ for every $q$ since $v_b$ has angle $\pi/6$. Both $I_2$ and $-I_2$ are atoms.

**4. Density at every rational base**

**A norm descent at three.** Write $\mathcal R=\mathbb Z[1/3]+\mathbb Z[1/3]i+\mathbb Z[1/3]j+\mathbb Z[1/3]k$. Every norm-one element of this ring lies in the even part of $\mathcal V$. We prove the needed direction directly, without a choice of representatives of prime classes.

First the eight signed coordinate units are even words. Indeed $s_0=(1+i+j+k)/2=v_{i+j+k}^2$, and $-i s_0=(1-i+j-k)/2$ is another letter square. Their ratio $s_0(-i s_0)^{-1}$ is $i$. Cyclic permutation gives $j,k$, and $i^2=-1$. Also $v_\delta^3=\delta/\sqrt3$ for each $\delta\in\mathcal B$.

For an integer quaternion $X$ with $N(X)=3^h$, $h\in\mathbb Z_{\ge0}$, we show by induction that $X/3^{h/2}$ is a word of parity $h\bmod 2$. The case $h=0$ is the coordinate-unit case. If all coordinates are divisible by three then $h\ge2$, and replacing $X$ by $X/3$ reduces the exponent by two without changing the normalized quaternion. Otherwise for $h>0$ exactly three coordinates are nonzero modulo three, since each nonzero square is one modulo three. Left multiplication by a suitable signed coordinate unit $a$ moves the zero residue to the scalar position by a signed permutation. Choose $\delta\in\mathcal B$ with $aX\equiv\delta\bmod 3$. Then

$$
Y=(-\delta)aX/3,\qquad N(Y)=3^{h-1},\qquad
\frac{X}{3^{h/2}}=a^{-1}v_\delta^3\frac{Y}{3^{(h-1)/2}} .
$$

Here $Y$ is integral because $-\delta^2=3$, and norm multiplicativity gives its norm. The displayed product changes parity once. This proves the induction. Clearing a denominator $3^t$ of a norm-one element of $\mathcal R$ now gives $h=2t$, proving the assertion.

**Clearing the denominators of a conjugate.** Write $q=P/d$ as in §2, and put $D=d/3^m$, retaining any factor of two. For any norm-one $g\in\mathcal R$ there is an integer $n\ge1$ with

$$
g^n=1+D^2 X,\qquad X\in\mathcal R .
$$

For $D=1$ use $n=1$. Otherwise reduce the four coordinates modulo $D^2$, where $3$ is invertible. This defines a ring homomorphism with kernel $D^2\mathcal R$ since the multiplication table is integral and powers of three are units modulo $D^2$. The quotient has finitely many elements and the image of $g$ is invertible with inverse the image of $\bar g$. Two nonnegative powers coincide there, so their positive exponent difference works. Consequently

$$
\bar q g^n q=1+\frac{\bar P X P}{3^{2m}}\in\mathcal R .
$$

Both $g^n$ and its conjugate have norm one. The descent gives even words for both, hence $g^n\in\mathcal S_q$. This uses no path from $1$ to $q$.

**Two circles.** Use the perpendicular axes in “Two independent circles” in the book's Appendix A. Take

$$
g_1=(2+j+2k)/3,\qquad g_2=(2+2j-k)/3 .
$$

Each has norm one, and their imaginary parts have dot product zero. For either $g$, $g+g^{-1}=4/3$. If $g^r=1$ for some $r\ge1$, then $4/3$ would solve $P_r(t)-2=0$ with $P_0=2$, $P_1=t$, $P_{a+1}=tP_a-P_{a-1}$, since $P_a(g+g^{-1})=g^a+g^{-a}$. For $r\ge1$ this polynomial is monic integral, impossible for a reduced rational with denominator three by clearing denominators. Thus any positive power still has infinite order.

For each $g_i$ take the power just obtained in $\mathcal S_q$. Its integer powers are dense in its axial circle. Indeed partitioning a turn into $N$ equal intervals places two of the first $N+1$ distinct powers in one interval. A quotient in one order gives a positive angle below $2\pi/N$, whose multiples approximate every angle to that accuracy. The closure of $\mathcal S_q$ is a subgroup by continuity, so it contains both circles. For their unit imaginary axes $e,f$, $fe=-ef$, and

$$
\exp(eu)\exp(fv)\exp(ew)
=\exp(e(u+w))\cos v+\exp(e(u-w))\sin v\,f .
$$

The basis $1,e,f,ef$ is orthonormal. For a unit $z_1+z_2 f$ with $z_i\in\mathbb R+\mathbb R e$, choose $v\in[0,\pi/2]$ to give the two magnitudes and solve for $u+w,u-w$ as the two phases, using any phase at a zero component. Thus the closure is the full sphere. In particular the first-return law has full topological support in $\mathrm{SU}(2)$, including neighborhoods that distinguish opposite lifts.

**5. From excursions to Haar law**

Work first at fixed $q$ with a fixed mark or with the diagnostic. Let $\mathcal W_q$ consist of all nonempty legal address words from $q$ with endpoint $q$ and no earlier positive visit to $q$. Give $w\in\mathcal W_q$ the product $a_K(w)$ of its successive transition probabilities. By §2 these disjoint first-return cylinders have total probability one. For any $w_1,\ldots,w_n\in\mathcal W_q$ the event that they are exactly the first $n$ excursions is the cylinder of their concatenation. The boundaries are determined by the visits, and each next word starts back at $q$ with the same kernel. Its joint probability is therefore $\prod_{j=1}^n a_K(w_j)$. Since the word set is countable, this proves independence and identical distribution, including the random lengths.

Let $\nu$ be the first-return transport law for this kernel. The excursion transports $Y_j=H(l_{\sigma_j,\sigma_{j-1}})$ are consequently independent with law $\nu$ and $U_n=Y_n\cdots Y_1$. For independent factors of laws $\eta,\xi$ write $\eta*\xi$ for the law of their product in that order. Then $U_n$ has law $\nu^{*n}$. All products remain in $H(\mathcal S_q)$. Every element there occurs with positive mass for every $n\ge1$ by taking that element once and the identity in the other excursions.

**Averaging with full support.** Use the chord metric on unit quaternions, invariant under multiplication on either side. For a real continuous test $f$ define

$$
(Tf)(x)=\int f(gx)\,d\nu(g),\qquad f_n=T^n f .
$$

Thus $f_n(1)=\mathbb E f(U_n)$ under the identification by $H$. Each $f_n$ inherits the modulus of continuity of $f$, by isometry and integration. Each has Haar integral $\int f\,dm_H$ by left invariance and bounded integration. Put $M_n=\max f_n$ and $m_n=\min f_n$ on the compact group. Averaging gives $M_{n+1}\le M_n$ and $m_{n+1}\ge m_n$.

For $\varepsilon>0$ choose $\delta>0$ so values at distance less than $\delta$ differ by at most $\varepsilon$ for all $f_n$. Every open $\delta$-ball has $\nu$-mass at least some $c_\delta>0$. Cover the group by finitely many open $\delta/2$-balls and take $c_\delta$ to be the least of their masses, positive by §§3–4. A small ball containing the proposed center lies inside the proposed ball. For a minimizer $y$ of $f_n$ and any $x$, all $g$ in the $\delta$-ball at $yx^{-1}$ give $f_n(gx)\le m_n+\varepsilon$. If $M_n-m_n\ge2\varepsilon$, this implies

$$
M_{n+1}\le (1-c_\delta)M_n+c_\delta(m_n+\varepsilon)\le M_n-c_\delta\varepsilon .
$$

The oscillation is nonincreasing and $M_n\ge m_0$, so eventually the oscillation is below $2\varepsilon$. As $\varepsilon$ is arbitrary and the common integral lies between the extrema, $f_n$ tends uniformly to that integral. Real and imaginary parts suffice for complex tests.

**Hiding the mark.** Write $\nu_{q,\ell}$ and $\nu_q^0$ for the respective one-excursion laws. For $n\ge1$ the diagnostic law is $(\nu_q^0)^{*n}$, whereas

$$
\mathcal L_q(U_n)=\sum_{\ell\in\mathcal O}\pi_q(\ell)\,\nu_{q,\ell}^{*n}.
$$

Indeed the mark was drawn once, and conditional on every mark the returns are finite with probability one. For any finite label set $J$, the contribution from outside $J$ to the difference of the test integral from Haar is bounded by $2\|f\|_\infty\sum_{\ell\notin J}\pi_q(\ell)$. On $J$ each difference tends to zero. Taking the upper limit and exhausting the labels proves weak convergence of the mixture. No moment or common speed of convergence is needed.

**Finite counts.** The countable subgroup $H(\mathcal S_q)$ carries all the mass at every finite count, including $U_0=I_2$. It is Borel and Haar-null since invariance gives every singleton the same mass, necessarily zero on an infinite group. Testing this set attains the upper bound one for $\sup_B|\Pr(U_n\in B)-m_H(B)|$. This completes the theorem.

**Appendix A. Height and addressed row sums**

We include the argument of “Recovering the height law at one prescribed tilt” for the signed sphere. The Hurwitz units form the three cosets $Q_8 s_0^a$, $0\le a\le2$, with $Q_8$ the signed coordinate units and $s_0$ as in §4. Indeed conjugation by $s_0$ cycles $i,j,k$ by multiplication, $s_0^3=-1$, and neither $s_0$ nor $s_0^2$ is axial. Thus the cosets form a group and the latter two exhaust the sixteen half-integral units. Its bilateral action has at most $24^2/2=288$ elements and dyadic entries in both directions, preserving all odd denominator exponents.

For $x=P/d$, $N(P)=d^2$ and $P$ is primitive since a common prime divisor would divide $d$. If $d$ is even, squares modulo four force all coordinates odd, and their squares sum to four modulo eight, giving $\nu_2(d)=1$. Choose a quaternion $B$ with coordinates $\pm1$ representing $\bar P$ modulo four. Then $BP\equiv d^2\equiv0\bmod 4$, so left multiplication by $B/2$ cancels the factor of two from the denominator of $x$. This proves $h(Gx)=d_0 3^m$ also when $d$ is odd. There are at most $288(2h+1)^4$ states of height $h$ by choosing an orbit representative with numerator bounded by $h$ in each coordinate. Comparison with $\sum h^{-2}$ gives $0<Z_0<\infty$.

Write $N=N(P)$, $j=\nu_3(N)=2m$ and $g=Pb\bar P$. Then

$$
s=(9N+\alpha\cdot g)/(12N),\qquad |g|^2=3N^2 .
$$

Count all slots provisionally. If $j=0$ then $P$ is invertible modulo three, so $g$ is nonzero with zero squared norm there. All three coordinates are nonzero. For each $b$, exactly the two triples congruent to $\pm g$ have dot product with $g$ divisible by three. Thus $16$ slots have $e=0$ and $48$ have $e=1$. Negating $\alpha$ changes $s$ to $3/2-s$ and pairs fixed slots with $1/2$. The double weight at $1/2$ restores their contribution to the count without using fixed steps.

For $j\ge2$ put the unique zero residue of $P$ in the scalar coordinate by left multiplication by a coordinate unit as in §4. This only conjugates $g$ by that unit, permuting the left triples in the count. Write the resulting $P=\delta+3B$ with $\delta\in\mathcal B$ and $B$ integral. If $b\ne\pm\delta$, then $g\equiv 2(\delta\cdot b)\delta\bmod 3$ is nonzero. For $b=\delta$ the leading term is $3\delta$ and the cross terms sum to $9(B-\bar B)$, so $g\equiv3\delta\bmod9$. The opposite $b$ negates this. Hence for $k=\mathbf1_{\{b=\pm\delta\}}$,

$$
Y=g/3^k=t\delta+3X,\qquad t=\pm1,\quad X\in\mathbb Z^3,\qquad
\nu_3(|Y|^2)=1+2j-2k\ge3 .
$$

For $\alpha\ne\pm\delta$ the dot product with $Y$ is a unit modulo three. For $\alpha=\pm\delta$ use $0\equiv3+6t\,\delta\cdot X\bmod9$ to get $\delta\cdot X\equiv t\bmod3$. Thus $\delta\cdot Y=3(t+\delta\cdot X)$ has valuation one. The valuation of $\alpha\cdot g$ is the number of sides equal to $\pm\delta$, strictly below $j+2=\nu_3(9N)$. The denominator has valuation $j+1$. With six unaligned and two aligned choices per side this gives $36,24,4$ slots at $e=j+1,j,j-1$ respectively, all positive exponents and hence no fixed slot. There is no odd level on $Q$. Therefore

$$
\sum_{a\ \mathrm{legal}}F(s_a(x))
=\begin{cases}
48/27+16(74/9)&j=0,\\
(36/27+24+4\cdot27)27^{-j}&j\ge2
\end{cases}
=(400/3)3^{-6m}.
$$

Multiplication by $c(x)$ gives exactly $\mu(x)$.

**Appendix B. Scaling on countable sets**

Here is the two-margin argument of “Preserving both marginals” and “Unique scaling and common weights for the native half-step flow”. Put $J_{s\ell}=s^{z_\ell}$. Exhaust both index sets by increasing nonempty finite sets, normalizing the restrictions of $r,p$ separately by their retained masses $R_n,P_n$. On each rectangle minimize $\sum X_{s\ell}\log(X_{s\ell}/J_{s\ell})$ over nonnegative arrays with these margins, using value zero at zero. This continuous function has a minimum on the closed bounded feasible set containing the positive product of the margins. At a minimum with zero cells, moving a fraction $t\downarrow0$ toward that product changes their contribution by $b t\log t+O(t)$ with $b>0$ their combined product mass. Positive cells change by $O(t)$ in total, a contradiction to minimality. At the positive minimum, varying the two diagonals of any two-by-two subrectangle by opposite amounts preserves margins in both directions. Differentiating gives zero alternating sum of $\log(X/J)$, so all two-by-two minors of the entrywise quotient vanish.

Extend the minimizing arrays by zero and extract a cellwise convergent subsequence by diagonal selection in $[0,1]$. For its limit $T$ and any finite column set $V$,

$$
0\le r_s-\sum_{\ell\in V}T_{s\ell}\le p(\mathcal O\setminus V).
$$

Indeed the fixed row total eventually equals $r_s/R_n$, its mass outside $V$ is at most $p(\mathcal O\setminus V)/P_n$, and both retained masses tend to one. Interchanging the roles gives $0\le p_\ell-\sum_{s\in D}T_{s\ell}\le r(I\setminus D)$ for finite row sets $D$. Exhaustion gives both full margins. The minors pass to $U=T/J$ since each fixed rectangle is eventually included and its entries of $J$ are positive. A zero cell would have a positive neighbor in its row and one in its column, contradicting the corresponding minor. Thus for any pivot $(u,v)$, $U_{s\ell}=U_{sv}U_{u\ell}/U_{uv}$ gives finite positive factors, also for a singleton dimension.

For another scaling $T'$ put $x_s=A'_s/A_s$, $y_\ell=B_\ell/B'_\ell$ and $\phi(t)=t/(1+t)$. Then $T'-T$ has cellwise sign that of $x_s-y_\ell$, so

$$
\sum_{s,\ell}(T'_{s\ell}-T_{s\ell})(\phi(x_s)-\phi(y_\ell))=0
$$

is a sum of nonnegative terms. Equality follows by summing the first part by rows and the second by columns, justified by boundedness and $\sum|T'-T|\le2$. Strict increase forces $x_s=y_\ell$ everywhere, giving exactly reciprocal rescaling. No finite rectangle replaces the full transition law.
:::

## Scope and sources

**The order of limits matters when the zero cutoff also grows.** Count both signs with analytic multiplicity, give each occurrence equal mass and recalibrate at each cutoff. For every nonempty finite cutoff and finite positive gain, every retained mark still gives positive probability to all legal addresses. Sending the return count to infinity first gives Haar probability. Taking the cutoff limit first gives the same conclusion at every rational source when $T\kappa_T$ tends to a finite value. When $T\kappa_T\to\infty$, the retained overlap instead indexes a [mixture of Haar probabilities on the supported subgroups](appendix-h-native-zero-counting-limit.md#ou-native-zero-returns). At $q^\dagger=(1+4(i+j+k))/7$ the [six-cycle at overlap $1/2$](appendix-h-native-zero-counting-limit.md#ou-native-zero-cycle) has source posterior mass $37/150$. Its return transports stay in $\{I_2,-I_2\}$, so the two iterated limits differ.

This is a written proof within the specified preparation. No matching frozen Lean verification is asserted. The parameter tending to infinity counts signed returns. The proof gives no uniform rate, law at fixed elapsed time, product Haar law for different links, or dynamics for the full gauge group $G_6$. Endpoint ratios would telescope to identity, and tangent parallel transport uses a different connection. Neither the occurrence prior nor the gain is selected physically. The four first-principles requirements of H.7.6 remain open, including common-action scale and coupling predictions, three chiral generations with a local interacting measure, flavor and proton protection in the same vacuum, and the Lorentzian gravity and cosmological-constant limit.

The following four background references use [*Omega Unification*, revision 997331ffe7189f00fef256d96a6a73a7100a2ea0](https://github.com/the-omega-institute/trureturing-books/tree/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en).

1. [H.7.1, H.7.2 and H.7.5–6](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-h-native-gauge-higgs-preparation.md) specify the laws, weak word, loop examples and physical scope.
2. [Paths, Clocks, and Stationary Laws after Halving the Factors of a Native Gate](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-a-native-factor-halving.md) supplies the legal-pair method and axes under “From the generated group to legal words”, the height count under “Recovering the height law at one prescribed tilt”, the zero premises under “One zero for the entire path” and existence under “Preserving both marginals”.
3. [Unique scaling and common weights for the native half-step flow](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-h-native-weight-canonicality.md) gives uniqueness under “Which cells can gain mass with both margins fixed?” and the posterior under “Back to the stationary path with one draw”.
4. [The angular-window comparison](https://github.com/the-omega-institute/trureturing-books/blob/997331ffe7189f00fef256d96a6a73a7100a2ea0/books/omega-unification/en/appendix-a-native-frame-return-tests.md#L273-L303) concerns a separately prescribed frame walk.
