# Polynomial heat envelopes and critical-degree deformation {#sec-appm-polynomial-clock-envelopes}

Remote-root count changes the optimal observation clock under preparation budgets. The [quintic acquisition comparison](appendix-m-positive-clock-acquisition.md#sec-appm-positive-clock-acquisition) supplies the four-root fourth-order jet, final-clock theorem and exact balanced peak. Here retain its $\epsilon,c,y,C_0,\alpha,K,T,H(c),H_*$ and original reading, first explaining the critical limits of effective root number, seven moments and endpoint clock selection, then treating six remote roots with equal-size groups and five with quadratic cancellation. These comparisons are manual proofs, not Lean verification; they change only the auxiliary source degree and leave the original quintic radii intact.

**The critical boundary of root counting: sixth moments can reverse the clock.** First separate an individual source's heat response from the envelope over all feasible sources. The inverse-square budget extends the preceding fourth-order jet to countable canonical products with an error independent of root count. It gives a direct comparison: two sources of the same degree fifteen, with the same drift and second and fourth moments, can select opposite clocks. The following is a self-contained manual derivation, not Lean verification.

Take a finite or countable real sequence $v$, with $r=\sum_jv_j^2\le1$, $p_k=\sum_jv_j^k$, $k\ge2$, and an independent real drift parameter $|s|\le\kappa<\infty$. For this comparison define

$$
\begin{aligned}
\epsilon&=\sqrt c,&E_1(w)&=(1-w)e^w,\\
G_\epsilon(z)&=z\prod_jE_1(\epsilon v_jz),&F_{\epsilon,s}(z)&=e^{-\epsilon sz}G_\epsilon(z),\\
M(c,v,h)&=\max_{|x|\le b}\operatorname{Im}
\frac{-(T_hF_{\epsilon,s})'(x+i)}{(T_hF_{\epsilon,s})(x+i)}.
\end{aligned}
$$

Zero coordinates contribute no remote root, and repeated coordinates encode multiplicity; the origin stays simple and no canonical Gaussian factor is added. A finite polynomial corresponds to $s=\sum_jv_j$; the countable case need not have a convergent first sum and uses the specified $s$ instead. Heat acts directly on the defined source; drift removal is not observation preprocessing. Retain the original $H_*=1/32768$, $H(c)=1/[8192(2+c)^2]$. There is an unevaluated $c_\kappa>0$, independent of sequence length, such that for $0<c<c_\kappa$, all $9/10\le b\le11/10$ and $0\le h\le H_*$ have nonzero denominators and a unique interior maximizing centre for each source; the peak is exactly independent of $s,b$. Uniformly over this entire family,

$$
\begin{aligned}
x_*&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O_\kappa(\epsilon^5),\\
M&=1+rc+E_hc^2+J_hc^3+O_\kappa(c^4),\\
E_h&=(10h-1)p_4-2hr^2,\\
J_h&=(1+4h-20h^2)p_3^2+(8h-60h^2)rp_4\\
&\quad+(1-28h+140h^2)p_6+4h^2r^3.
\end{aligned}
$$

The remainder includes one $h$ derivative. For $r>0$ define the effective remote-root number $N_{\rm eff}=r^2/p_4$; it is at least one and at most the number of nonzero coordinates for finite support. A fixed source with $N_{\rm eff}<5$ has a strictly increasing peak on the original clock interval, while one with $N_{\rm eff}>5$ has a strictly decreasing peak, both for sufficiently small $c$. A positive lower bound on $|10p_4-2r^2|$ gives a uniform sign cutoff for a family from the displayed remainder; excluding equality alone does not justify a common cutoff from that estimate. On the exact critical surface,

$$
\begin{aligned}
5p_4&=r^2,&B(v)&=4[p_3^2+(2/5)r^3-7p_6],\\
\partial_hM&=(1-10h)B(v)c^3+O_\kappa(c^4),\\
M(c,v,H(c))-M(c,v,0)
&=B(v)[H(c)-5H(c)^2]c^3+O_\kappa(H(c)c^4).
\end{aligned}
$$

Thus a fixed critical source with $B>0$ uniquely selects the final clock, and one with $B<0$ uniquely selects zero. A fixed gap in the relevant coefficient likewise gives a common cutoff from these estimates. Neither $B=0$ nor coefficients shrinking with $c$ are decided by this sixth-order estimate; below we compute eighth order, first on the $p_3=0$ slice and then without balance; when $r=0$ the peak is identically one and the effective number is undefined.

**Why infinitely many roots preserve uniform errors.** From $|1-w|^2\le\exp(-2\operatorname{Re}w+|w|^2)$ we get $|E_1(w)|\le e^{|w|^2/2}$. Together with $E_1(w)=1+O(w^2)$, square summability gives local uniform product convergence; even for complex $\epsilon$,

$$
\begin{aligned}
|G_\epsilon(z)|&\le |z|e^{|\epsilon|^2r|z|^2/2},\\
T_hG_\epsilon(z)&=\pi^{-1/2}\int_{\mathbb R}e^{-u^2}
G_\epsilon(z+2\sqrt h\,u)\,du.
\end{aligned}
$$

For $|\epsilon|\le1/4$, $|h|\le1/16$ and any fixed bounded complex $z$ region, a linear factor times $e^{|\epsilon|^2|z|^2}e^{-(1-4|\epsilon|^2|h|)u^2}$ dominates the integral. The Gaussian coefficient is at least $63/64$, independently of root count. Regard the integral first as holomorphic in $\sqrt h$; substitution $u\mapsto-u$ makes it even, hence holomorphic through $h=0$. Dominated convergence and Cauchy estimates justify finite-product limits, coefficient extraction and the required parameter derivatives. Also $T_hG_\epsilon(z)=z+O(\epsilon^2)$, so a common reduction of the parameter disk keeps denominators nonzero near $x\pm i$, $|x|\le6/5$. Complexify the reading as $[R(x+i)-R(x-i)]/(2i)$, where $R=-(T_hG_\epsilon)'/(T_hG_\epsilon)$. Its zeroth term $1/(1+x^2)$ has a fixed height gap away from zero and strictly negative second derivative near zero. Both persist uniformly, giving a unique interior global maximum; the uniform implicit-function theorem at curvature $-2$ gives an analytic centre with bounded derivatives. No compactness of the infinite-dimensional unit ball is used.

Completing the square in the actual real Gaussian integral gives

$$
T_h[e^{-\epsilon sz}G_\epsilon(z)]
=e^{-\epsilon sz+h\epsilon^2s^2}(T_hG_\epsilon)(z-2h\epsilon s).
$$

The negative logarithmic derivative gains only the real constant $\epsilon s$, preserving the imaginary peak and shifting its centre by $2h\epsilon s$. Bounded drift and sufficiently small $c$ keep that centre inside every stated interval, proving exact independence of $s,b$. Moreover $G_{-\epsilon}(-z)=-G_\epsilon(z)$, reality and centre uniqueness make the drift-free centre odd and the peak even in $\epsilon$. The peak is therefore analytic in $c$; Cauchy estimates also supply the uniform remainder after one clock derivative.

**The sixth-order coefficient must include centre motion.** The absolutely convergent moments satisfy $|p_k|\le r^{k/2}\le1$. From $\log(G_\epsilon/z)=-\sum_{k\ge2}p_k\epsilon^kz^k/k$, write $Q_n=T_hz^n$. The coefficients of the heated source divided by $z$ are

$$
\begin{aligned}
Q_n&=\sum_{j=0}^{\lfloor n/2\rfloor}\frac{n!h^jz^{n-2j}}{j!(n-2j)!},\\
A_2&=-rQ_3/(2z),&A_3&=-p_3Q_4/(3z),\\
A_4&=(r^2/8-p_4/4)Q_5/z,\\
A_5&=(rp_3/6-p_5/5)Q_6/z,\\
A_6&=(-r^3/48+rp_4/8+p_3^2/18-p_6/6)Q_7/z,\\
L_2&=A_2,&L_3&=A_3,&L_4&=A_4-A_2^2/2,\\
L_6&=A_6-A_2A_4-A_3^2/2+A_2^3/3.
\end{aligned}
$$

Here $L_k$ are the corresponding logarithm coefficients. Differentiate term by term and evaluate at $z=i$:

$$
\begin{aligned}
\operatorname{Im}(-L_2')&=r,&\operatorname{Im}(-L_4')&=E_h,\\
\left.\partial_x\operatorname{Im}[-L_3'(x+i)]\right|_{x=0}
&=2(1+4h^2)p_3,\\
\operatorname{Im}(-L_6')&=J_h-(1+4h^2)^2p_3^2.
\end{aligned}
$$

The second-order reading is constant in the centre, and odd orders have zero height at centre zero; the fifth-order term contributes no sixth-order height. The first centre displacement is $(1+4h^2)p_3\epsilon^3$. Its contribution through the quadratic height expression $-x^2+2(1+4h^2)p_3\epsilon^3x$ restores exactly $(1+4h^2)^2p_3^2\epsilon^6$. Omitted even peak terms start at $\epsilon^8$. On the critical surface direct differentiation gives $\partial_hJ_h=(1-10h)B(v)$; since $1-10H_*>0$, the differentiated remainder gives the sign and integration over the original interval gives the gain. This computes individual peaks and differentiates no uncontrolled maximizing source.

**Two strict counterexamples with the same degree and low moments.** For symmetric coordinates $v=(\sqrt{q_1},-\sqrt{q_1},\ldots,\sqrt{q_7},-\sqrt{q_7})$, the critical conditions are $\sum q_j=1/2$, $\sum q_j^2=1/10$, giving $r=1,p_4=1/5,p_3=0$. Put $\delta=10^{-6}$, choose two lists of five fixed weights, and solve for the remaining two:

$$
\begin{aligned}
b_+&=(10-\sqrt{10})/60,&b_-&=(10-\sqrt{30})/140,\\
t^+&=(b_++\delta,2\delta,3\delta,4\delta,5\delta),\\
t^-&=(b_-+\delta,b_-+2\delta,b_-+3\delta,b_-+4\delta,b_-+5\delta),\\
A&=1/2-\sum_{j=1}^5t_j,&C&=1/10-\sum_{j=1}^5t_j^2,\\
q_1&=(A+\sqrt{2C-A^2})/2,&q_2&=(A-\sqrt{2C-A^2})/2,\\
q&=(q_1,q_2,t_1,t_2,t_3,t_4,t_5),\\
p_6&=-A^3+3AC+2\sum_{j=1}^5t_j^3,&B&=8/5-28p_6.
\end{aligned}
$$

Both lists have $2C-A^2>0$, $A>0$, $A^2>C$. The following strict rational enclosures make distinctness and signs explicit; the first two rows show the weights scaled by $10^7$:

| Quantity | Positive source | Negative source |
| --- | --- | --- |
| $10^7q_1$ | $(2720860,2720861)$ | $(3061668,3061669)$ |
| $10^7q_2$ | $(1139369,1139370)$ | $(322905,322906)$ |
| $B$ | $(30629/100000,30630/100000)$ | $(-18501/1000000,-18500/1000000)$ |

These bounds require only rational arithmetic and squaring positive quantities: enclose $\sqrt{10}$ and $\sqrt{30}$ between consecutive numerators $(3162277660168,3162277660169)$ and $(5477225575051,5477225575052)$ divided by $10^{12}$, then substitute in $A,C$; compare the radicals for $q_1,q_2$ by squaring again. The last row uses the formula for $p_6$ without nested radicals. The columns satisfy $q_1>t_1>q_2>\max_{j\ge2}t_j$ or $q_1>\max_jt_j>\min_jt_j>q_2$: the former is the positive column and the latter the negative column. The fixed weights are internally distinct and positive, so all seven weights are strictly positive and distinct.

Consequently for every $c>0$, the source $P_{c,q}(z)=z\prod_{j=1}^7(1-cq_jz^2)$ has exact degree fifteen, with simple origin and fourteen distinct nonzero real remote roots. Both sources have zero drift, zero canonical Gaussian coefficient, $r=1,p_4=1/5,p_3=0$ and effective number five, but opposite $B$ signs and hence opposite clocks at sufficiently small budgets. Oddness makes the reading even in the centre, so uniqueness locates the peak exactly at zero. The two complete initial complex readings are not asserted equal, and no global envelope of degree-fifteen sources is classified; the difference comes from sixth moments.

One can also retain these moments with infinitely many distinct remote roots. Starting from either list, add $\eta2^{-k}$, $k\ge1$, whose first, second and third power sums are $\eta,\eta^2/3,\eta^3/7$. Adjust two unequal original weights to restore the first two moment constraints; their Jacobian is $2(q_2-q_1)\ne0$, so the real implicit-function theorem gives an exact solution for sufficiently small $\eta>0$. Keep the tail below a fixed fraction of the original smallest weight, preserving positivity, distinctness and separation from the tail; continuity preserves the strict $B$ sign. The uniform Gaussian proof applies directly, without assigning finite degree to an infinite product.

**The double-critical surface: seven moments still do not determine the clock.** When the quadratic and cubic clock coefficients both cancel, attainable root configurations must still be distinguished from formal moment vectors. In the family above assume additionally $p_3=0$, without requiring pairwise symmetry. After reducing the same root-count-independent cutoff if needed, uniformly

$$
\begin{aligned}
x_*&=2hs\epsilon+(-2+18h+24h^3)p_5\epsilon^5+O_\kappa(\epsilon^7),\\
M&=1+rc+E_hc^2+J_hc^3+K_hc^4+O_\kappa(c^5),\\
K_h&=-8h^3r^4+(240h^3-40h^2)r^2p_4\\
&\quad+(-480h^3+124h^2-6h)p_4^2\\
&\quad+(-1120h^3+280h^2-12h)rp_6\\
&\quad+(2520h^3-756h^2+54h-1)p_8.
\end{aligned}
$$

Here $E_h,J_h$ are as above with $p_3=0$; the remainder still includes one clock derivative, and exact peak independence from $s,b$ persists. On the balanced double-critical slice the formula becomes

$$
\begin{aligned}
p_3&=0,&5p_4&=r^2,&7p_6&=(2/5)r^3,\\
D(v)&=175p_8-3r^4,&C(v)&=(54/175)D(v),\\
W(h)&=h-14h^2+(140/3)h^3,\\
M&=1+rc-(r^2/5)c^2+(2r^3/35)c^3\\
&\quad+[-p_8+C(v)W(h)]c^4+O_\kappa(c^5),\\
\partial_hM&=C(v)(1-28h+140h^2)c^4+O_\kappa(c^5),\\
M(c,v,H(c))-M(c,v,0)
&=C(v)W(H(c))c^4+O_\kappa(H(c)c^5).
\end{aligned}
$$

Since $1-28H_*>999/1000$, every fixed source with $D>0$ uniquely selects the final clock for sufficiently small $c$, while one with $D<0$ uniquely selects zero. The cutoff may depend on nonzero $D$; a fixed positive gap in $|D|$ gives a common cutoff. This balanced result does not decide $D=0$ or coefficients shrinking with $c$; the $p_3\ne0$ part of $B=0$ follows below. It remains an individual-source comparison, without classifying the global envelope at arbitrary degree.

**The eighth-order peak calculation and its uniform remainder.** The preceding Gaussian domination, nonzero denominators, unique peak and analytic-centre argument already control every fixed finite order of parameter derivatives. They therefore extend through $\epsilon^{10}$ without finite-dimensional compactness. Since $p_3=0$, we have $A_3=0$; the second-order reading is independent of the centre, the fourth-order term is even in it, and the first possible slope occurs at fifth order. Using the preceding $Q_n,A_2,A_4,A_6$ gives

$$
\begin{aligned}
A_8&=(r^4/384-r^2p_4/32+p_4^2/32+rp_6/12-p_8/8)Q_9/z,\\
L_5&=-(p_5/5)Q_6/z,\\
L_8&=A_8-A_2A_6-A_4^2/2+A_2^2A_4-A_2^4/4,\\
\operatorname{Im}[-L_5''(i)]/2&=(-2+18h+24h^3)p_5,\\
\operatorname{Im}[-L_8'(i)]&=K_h.
\end{aligned}
$$

The last two identities follow by differentiating the displayed finite Laurent polynomials term by term. The zeroth-order curvature is $-2$, so the fifth-order slope gives the stated centre; its motion first affects peak height at $O(\epsilon^{10})$. Evaluation at centre zero therefore gives the actual optimized eighth-order coefficient. Peak parity in $\epsilon$ removes ninth order; the uniform holomorphic bounds and Cauchy estimates give the $O(\epsilon^{10})=O(c^5)$ remainder and one $h$ derivative. Substituting the two critical moment equalities gives $K_h=-p_8+C(v)W(h)$. Differentiating in $h$ and integrating over the original interval proves the sign classification and the gain remainder retaining its $H(c)$ factor.

**Actual degree-twenty-nine sources with the same seven moments and opposite clocks.** Put $\delta=10^{-6}$. Choose eleven rational weights for each source, then use three roots of a rational cubic to complete the first three power sums:

$$
\begin{aligned}
t^+&=(27/1000+j\delta)_{j=1}^4\ \mathbin{\Vert}\ (j\delta)_{j=1}^7,\\
t^-&=(1/100+j\delta)_{j=1}^{11},\\
A&=1/2-\sum_{j=1}^{11}t_j,&C_2&=1/10-\sum_{j=1}^{11}t_j^2,\\
E&=1/35-\sum_{j=1}^{11}t_j^3,&U&=(A^2-C_2)/2,\\
V&=(E-AC_2+UA)/3,&f(X)&=X^3-AX^2+UX-V.
\end{aligned}
$$

The symbol $\mathbin{\Vert}$ denotes concatenation; compute $A,C_2,E,U,V,f$ independently for each column. For every open interval below the product of the corresponding $f$ values at its endpoints is strictly negative; the table gives numerators with common denominator $10^9$:

| Root | Positive source | Negative source |
| --- | --- | --- |
| $10^9q_1$ | $(28132272,28132273)$ | $(4841634,4841635)$ |
| $10^9q_2$ | $(59224196,59224197)$ | $(81354516,81354517)$ |
| $10^9q_3$ | $(304605531,304605532)$ | $(303737848,303737849)$ |

These strict signs can be checked by rational substitution. The intermediate-value theorem gives one root in each of three disjoint positive intervals, exhausting the cubic's roots. Each interval also avoids every $t_j$ in its column, and the eleven fixed weights $t_j$ are positive and internally distinct. Thus all fourteen entries of $q=(q_1,q_2,q_3,t_1,\ldots,t_{11})$ are positive and distinct, proving actual real-root feasibility. Newton identities give exactly

$$
\begin{aligned}
\sum_jq_j&=1/2,&\sum_jq_j^2&=1/10,&\sum_jq_j^3&=1/35,\\
p_8&=2\left[AE-UC_2+VA+\sum_{j=1}^{11}t_j^4\right],\\
D_+&=\frac{46021381267524630113}{2500000000000000000000},\\
D_-&=-\frac{14190153570887981827}{2500000000000000000000},\\
\frac{18408}{10^6}&<D_+<\frac{18409}{10^6},&
-\frac{5677}{10^6}&<D_-<-\frac{5676}{10^6}.
\end{aligned}
$$

Although the first three weights are algebraic, the eighth moments and $D_\pm$ are rationally determined by these formulas. Now take the actual sources

$$
P_{c,q}(z)=z\prod_{j=1}^{14}(1-cq_jz^2),\qquad
v=(\sqrt{q_1},-\sqrt{q_1},\ldots,\sqrt{q_{14}},-\sqrt{q_{14}}).
$$

For every $c>0$, both have exact degree twenty-nine, a simple origin and twenty-eight distinct nonzero real remote roots. All odd moments vanish, and $r=1,p_4=1/5,p_6=2/35$. Thus both sources have the same canonical moments of orders one through seven, degree, zero drift and zero canonical Gaussian coefficient, but opposite $D$ signs, selecting opposite endpoints of the same original clock interval at sufficiently small budgets. Oddness and peak uniqueness put the centre exactly at zero. The complete readings differ: even their zero-clock peaks already separate at order $c^4$. This supplies no observation-noise lower bound, and twenty-nine is not the minimal degree. Among symmetric sources $z\prod_j(1-cq_jz^2)$ the minimal degree at which opposite signs of $D$ occur is exactly twenty-three: on this slice every symmetric source of degree at most twenty-one has $D>0$, repeated or vanishing weights included, while the same recipe with eleven weights gives two degree-twenty-three sources with opposite signs of $D$. Without symmetry, every real-rooted source on this slice with at most seventeen nonzero roots, counted with multiplicity, has $D>0$, whatever its drift and odd moments, so opposite clocks need degree at least nineteen; this bound is attained, since a pair with common drift $117/100$, taking $\kappa\ge117/100$, has degree exactly nineteen. With zero drift the minimal degree is exactly twenty-one: every real-rooted source on this slice with zero drift and at most nineteen nonzero roots has $D>0$, while a zero-drift pair occurs in degree twenty-one; it is not symmetric and its $p_5,p_7$ are nonzero. If all odd moments through order seven vanish as well, then even without symmetry every real-rooted source on this slice with at most twenty-one nonzero roots has $D>0$, so the minimal degree is still exactly twenty-three. These statements rest on a hand derivation together with a finite exact computation: optimality conditions reduce a minimiser of $\sum_jv_j^8$ to finitely many multiplicity types; for general real roots each type has exactly three distinct positive values and is solved, for zero drift and for vanishing odd moments each type is excluded by integer comparisons on dyadic boxes, and the explicit pairs are checked in rational arithmetic; see the [note](https://github.com/the-omega-institute/trureturing-experiments/blob/47bebda132fc8caa815c4530ee7443efae7fdbf8/experiments/quantum-geometry/opposite-clock-sources-minimal-degree.md), the [supplementary note](https://github.com/the-omega-institute/trureturing-experiments/blob/52817eb9e8f90621680af2edf66d58f232a797f2/experiments/quantum-geometry/opposite-clock-sources-odd-moment-families.md), the [verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/47bebda132fc8caa815c4530ee7443efae7fdbf8/experiments/quantum-geometry/replay/opposite-clock-sources-minimal-degree-certificate.py) and the [supplementary verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/52817eb9e8f90621680af2edf66d58f232a797f2/experiments/quantum-geometry/replay/opposite-clock-sources-odd-moment-families-certificate.py).

The comparison also extends to infinitely many distinct roots. Append $\eta2^{-k}$, $k\ge1$, to either fourteen-weight list; its first four power sums are $\eta,\eta^2/3,\eta^3/7,\eta^4/15$. Adjust three unequal original weights to restore the first three constraints. The Jacobian determinant is six times their nonzero Vandermonde product, so the real implicit-function theorem gives an exact adjustment for sufficiently small $\eta>0$. The finite coordinates remain positive and distinct; keep the tail below a fixed fraction of the original minimum to separate it from them. Continuity preserves the strict $D$ sign. Pairing positive and negative square roots gives two infinite canonical products with the same moments through order seven and opposite clocks; the uniform Gaussian proof applies directly. The symmetric-source budget verification below covers degree fifteen, degree twenty-nine and both infinite extensions.

**Non-symmetric double-critical sources can select an interior clock.** The endpoint dichotomy depends on balance. Now drop $p_3=0$ and let $K_h^{(0)}$ denote the displayed five-term eighth-order polynomial, evaluated at the given $r,p_4,p_6,p_8$. For the same canonical source and Gaussian heat, the full coefficient is

$$
\begin{aligned}
a_3&=(1+4h^2)p_3,\\
t_5&=-4[(4h^3+3h)rp_3+(1-9h-12h^3)p_5],\\
x_*&=2hs\epsilon+a_3\epsilon^3+(t_5/2)\epsilon^5+O_\kappa(\epsilon^7),\\
M&=1+rc+E_hc^2+J_hc^3+\mathcal K_hc^4+O_\kappa(c^5),\\
\mathcal K_h&=K_h^{(0)}+(160h^3-40h^2-12h)rp_3^2\\
&\quad+(-800h^3+240h^2+24h-4)p_3p_5.
\end{aligned}
$$

Here the remainder includes two $h$ derivatives, uniformly over the preceding square-summable unit ball; exact peak independence from $s,b$ persists. To track the centre contribution, let $\beta_n$ be the coefficients of $\exp[-\sum_{k\ge2}p_kw^k/k]$, so $\beta_0=1,\beta_1=0$ and $n\beta_n=-\sum_{k=2}^np_k\beta_{n-k}$. With $A_n=\beta_nQ_{n+1}/z$, finite calculation gives

$$
\begin{aligned}
\beta_8&=r^4/384-r^2p_4/32+p_4^2/32+rp_6/12-p_8/8\\
&\quad-rp_3^2/36+p_3p_5/15,\\
L_5&=A_5-A_2A_3,&t_5&=\operatorname{Im}[-L_5''(i)],\\
L_8&=A_8-A_2A_6-A_3A_5-A_4^2/2\\
&\quad+A_2^2A_4+A_2A_3^2-A_2^4/4,\\
\mathcal K_h&=\operatorname{Im}[-L_8'(i)]+a_3t_5.
\end{aligned}
$$

Indeed, write the drift-free centre as $a_3\epsilon^3+a_5\epsilon^5+O(\epsilon^7)$. The second-order reading is independent of the centre; the eighth-order terms $-2a_3a_5$ and $2a_3a_5$ from the zeroth-order term $-x^2$ and cubic slope $2a_3\epsilon^3x$ cancel exactly, leaving $a_3t_5$ from the fifth-order slope. Fourth-order curvature times the squared centre starts at tenth order. Differentiating the finite Laurent polynomials term by term gives the full coefficient; zero clock gives $\mathcal K_0=-p_8-4p_3p_5$, while $p_3=0$ recovers all preceding balanced formulas. Uniform Gaussian domination already controls every finite derivative order; retaining two clock derivatives, peak parity and Cauchy estimates gives the stated remainder.

On the full double-critical surface define

$$
\begin{aligned}
5p_4&=r^2,&7p_6&=p_3^2+(2/5)r^3,\\
d&=54p_8+24p_3p_5-(96/7)rp_3^2-(162/175)r^4,\\
\mathcal U&=500p_3p_5-1575p_8+27r^4,\\
\ell(h)&=h-5h^2,&j(h)&=h^2/2-(5/3)h^3.
\end{aligned}
$$

Substitution and collection of powers give exactly

$$
\begin{aligned}
\mathcal K_h&=-p_8-4p_3p_5+dh+(24/25)\mathcal Uj(h),\\
\mathcal K'_h&=d+(24/25)\mathcal U\ell(h),\\
\mathcal K''_h&=(24/25)\mathcal U(1-10h),\\
\mathcal U&=400p_3(3p_5-rp_3)-(175/6)d.
\end{aligned}
$$

Now $E_h=-r^2/5$ and $J_h=p_3^2+p_6$ are clock independent. Fix a source satisfying $\mathcal U<0$, $d>0$ and $d+(24/25)\mathcal U\ell(H_*)<0$. Since $1-10h>0$, the twice-differentiated remainder makes the actual peak strictly concave in time for sufficiently small $c>0$, with positive and negative derivatives at $0,H(c)$ respectively. It therefore has one interior global maximizer $h(c)$. The equation $d+(24/25)\mathcal U\ell(h_0)=0$ has a unique solution $0<h_0<H_*$; analytically extending $\partial_hM/c^4$ to zero and applying the implicit-function theorem gives $h(c)=h_0+O_{v,\kappa}(c)$, analytic in $c$. This does not assert $h(c)=h_0$ at positive budget; the cutoff and error constant may depend on the source, and no common numerical value is supplied.

**Every interior limiting clock has an actual real-root realization.** First interpolate the preceding eleven-weight lists by $t_j(\lambda)=(1-\lambda)t_j^++\lambda t_j^-$, computing $A,C_2,E,U,V,f_\lambda$ by the same formulas. An exact algebraic parameter specifies the required balanced base:

$$
\begin{aligned}
N(\lambda)&=1838422211962300160\lambda^4\\
&\quad-4416328426750195200\lambda^3\\
&\quad+64322387253827958640\lambda^2\\
&\quad-121956015877452675540\lambda\\
&\quad+46021381267524630113,\\
L&=511577057/10^9,&R&=511577058/10^9.
\end{aligned}
$$

Rational substitution gives $N(L)>0>N(R)$; rational Horner interval evaluation of the derivative on $[L,R]$ gives a strictly negative upper bound. Thus there is exactly one $\lambda_0\in(L,R)$ with $N(\lambda_0)=0$. For every $\lambda\in[L,R]$, the cubic has the following endpoint signs on three positive intervals; the endpoints have common denominator $10^8$:

| Root | Lower numerator | Upper numerator | Endpoint signs |
| --- | --- | --- | --- |
| $q_1$ | $951183$ | $951185$ | $-,+$ |
| $q_2$ | $7746393$ | $7746395$ | $+,-$ |
| $q_3$ | $30394873$ | $30394876$ | $-,+$ |

These are interval certificates: at each fixed rational endpoint, expand $f_\lambda$ as a polynomial in $\lambda$ and apply Horner interval evaluation on $[L,R]$; each resulting interval has the stated strict sign. The intermediate-value theorem supplies three distinct positive roots. The first four $t_j(\lambda_0)$ lie in $(183/10^4,184/10^4)$ and the last seven in $(51/10^4,52/10^4)$; adjacent entries within each group differ by $\delta$, and the two groups and three root intervals are disjoint. Hence all fourteen entries of $q=(q_1,q_2,q_3,t_1,\ldots,t_{11})$ are positive and distinct. Newton identities give

$$
\begin{aligned}
\sum q_j&=1/2,&\sum q_j^2&=1/10,&\sum q_j^3&=1/35,\\
175\cdot2\sum q_j^4-3
&=\frac{N(\lambda_0)}{2500000000000000000000}=0.
\end{aligned}
$$

Thus $v^0=(\sqrt{q_1},-\sqrt{q_1},\ldots,\sqrt{q_{14}},-\sqrt{q_{14}})$ has twenty-eight distinct nonzero real coordinates, zero odd moments, and $p_2=1,p_4=1/5,p_6=2/35,p_8=3/175$. This first places the base in the actual real-root locus rather than treating a formal moment vector as a root configuration.

Now fix any $h_0\in(0,H_*)$. Vary only the eight coordinates $\pm\sqrt{q_1},\pm\sqrt{q_2},\pm\sqrt{q_3},\pm\sqrt{t_1}$, denoted by $w_j$, holding the other twenty fixed. The Jacobian of the complete power sums of orders one through eight is $J_{kj}=kw_j^{k-1}$, so $\det J=8!\prod_{i<j}(w_j-w_i)\ne0$. The real analytic inverse-function theorem allows the following moments to be prescribed exactly near the base:

$$
\begin{aligned}
p_1&=0,&p_2&=1,&p_3&=\tau,&p_4&=1/5,\\
p_5&=0,&p_6&=(\tau^2+2/5)/7,&p_7&=0,\\
p_8&=3/175+(16/63)\tau^2+d_0/54,\\
d_0&=\frac{384\tau^2\ell(h_0)}{1-28\ell(h_0)},&
\mathcal U_0&=-\frac{400\tau^2}{1-28\ell(h_0)}.
\end{aligned}
$$

For every sufficiently small $0<|\tau|<\tau_0(h_0)$, this target has a nearby real solution, with coordinates still nonzero and pairwise distinct and with the full double-critical equalities and norm constraint exact. Since $1-28\ell(h_0)>0$, substitution gives $d=d_0>0$, $\mathcal U=\mathcal U_0<0$ and $\mathcal K'_h=(24/25)\mathcal U_0[\ell(h)-\ell(h_0)]$. The function $\ell$ is strictly increasing on the original interval, so the preceding strict-concavity proof applies. Every prescribed interior clock is therefore the $c\downarrow0$ limit of the actual optimal clock of a fixed source.

These sources are actual degree-twenty-nine polynomials $P_{c,v}(z)=z\prod_{j=1}^{28}(1-\sqrt c\,v_jz)$. The condition $p_1=0$ cancels the canonical exponentials and gives $s=0$; $p_3=\tau\ne0$ rules out reflection symmetry. At any physical height $y>0$, their roots are $\rho_j=y/(\sqrt c\,v_j)$, with simple origin and distinct real remote roots, and satisfy $\sum\rho_j^{-2}=c/y^2=C_0$, $a=0<\alpha$ (fixed $\kappa>0$) and the original physical time $T=y^2H(c)$. The initial complete reading satisfies

$$
\begin{aligned}
R(i)&=i+\sum_j\frac{\sqrt c\,v_j}{1-i\sqrt c\,v_j}
=i+ic\sum_j\frac{v_j^2}{1-i\sqrt c\,v_j},\\
|R(i)|&\le1+c<2+c=K,\\
\operatorname{Im}R(i)-1&=c\sum_j\frac{v_j^2}{1+cv_j^2}\le c<1/4.
\end{aligned}
$$

The second equality uses $p_1=0$; raw and stripped readings coincide, so preparation, tail, reading and time budgets all survive. This proves existence for every interior limiting clock without a numerical inverse-theorem neighbourhood or a classification of the global envelope at arbitrary degree, minimal degree or actual Xi zero simplicity. Allowing preparation to depend on the budget gives a stronger exact-clock statement.

**Preparation depending on the budget pins an exact interior clock, even for symmetric sources.** The limiting result for fixed normalized coordinates does not supply an exact clock at positive budget. Now allow the prepared coordinates to vary analytically with the budget. Fix any $h_0\in(0,H_*)$ and $\kappa>0$; let $p_{8,0}(\tau)=3/175+(16/63)\tau^2+d_0/54$ be the preceding target eighth moment, and write

$$
q(h)=1-28h+140h^2=1-28\ell(h),\qquad q_0=q(h_0)>0.
$$

There are unevaluated $c_*>0,\tau_*>0$, a real analytic chart $v(\tau,\delta)$ from the preceding eight-coordinate moment inverse, and a jointly real analytic function $\Delta(c,\tau)$ such that, for $0<c<c_*\le1/4$ and $|\tau|<\tau_*$, taking $v=v(\tau,\Delta(c,\tau))$ gives actual real-rooted degree-twenty-nine sources. Their first seven moments retain the displayed values exactly, their eighth moment is $p_8=p_{8,0}(\tau)+\Delta(c,\tau)$, and $\Delta(0,\tau)=0$, $\Delta(c,\tau)<0$. The actual spatially maximized reading is strictly concave throughout the original clock interval, with unique global optimal clock exactly $h_0$, simultaneously for every $9/10\le b\le11/10$. The source is prepared for the budget before heat is applied. It is not adjusted after readout. The following is a manual proof, not Lean verification.

First obtain tenth-order information from the same exact symmetric base $v^0$. Raise the endpoints of the three tabulated positive-root intervals to the fifth power and add fifth-power bounds for the eleven affine weights over $[L,R]$. This gives the strict rational bounds

$$
\begin{aligned}
\frac{519397}{10^8}&<\mu_0=p_{10}(v^0)=2\sum_{j=1}^{14}q_j^5
<\frac{519398}{10^8}<\frac{2}{385},\\
\beta&=\frac{8(2-385\mu_0)}{35}>0,&
\Pi(h)&=1-54h+756h^2-2520h^3.
\end{aligned}
$$

Add $\delta$ to the eighth moment in the existing inverse map, still varying only eight coordinates. The nonzero Vandermonde determinant supplies the analytic chart; the other twenty coordinates stay fixed, while reality, nonzero coordinates and distinctness persist by continuity. At $\tau=0$, negating and exchanging the labels in each varied opposite pair preserves every prescribed moment and the remaining coordinates. Local inverse uniqueness therefore keeps this chart paired. Thus $v(0,\delta)$ is an actual symmetric source, with unique spatial maximizing centre exactly zero. For $\tau\ne0$, the third moment excludes symmetry.

On this chart put $u=p_8,m=p_{10}$. Apply the preceding nonzero-denominator, unique analytic spatial maximum, reflection parity and Cauchy estimates to a parameter neighbourhood of this finite polynomial. They give the uniform expansion, including two clock derivatives and the required chart derivatives,

$$
M=1+c-\frac15c^2+(\tau^2+p_6)c^3+\mathcal K_hc^4+\mathcal N_hc^5+O(c^6).
$$

Subscripts denote coefficient values at clock $h$; primes denote clock derivatives. The complete tenth-order coefficient is

$$
\begin{aligned}
\mathcal N_h={}&m(55440h^4-22176h^3+2376h^2-88h+1)\\
&+u(-25200h^4+9072h^3-756h^2+16h)\\
&+\tau^2\left(112h^4-\frac{224}{5}h^3+\frac{1608}{35}h^2
+\frac{296}{35}h+\frac35\right)\\
&+144h^4-\frac{1008}{25}h^3+\frac{108}{175}h^2+\frac{32}{175}h.
\end{aligned}
$$

To check the centre motion, retain $\beta_n,Q_n,A_n$ and obtain logarithm coefficients from the finite recurrence

$$
L_n=A_n-\frac1n\sum_{k=1}^{n-1}kL_kA_{n-k},\qquad 1\le n\le10
$$

Termwise differentiation gives

$$
\begin{aligned}
a_3&=(1+4h^2)\tau,&t_5&=-4(4h^3+3h)\tau,\\
t_7&=\operatorname{Im}[-L_7''(i)]=-(8/5)h\tau(3h-5),\\
f_4''(0)&=\operatorname{Im}[-L_4'''(i)]=6/5,\\
\mathcal N_h&=\operatorname{Im}[-L_{10}'(i)]+t_5^2/4+(3/5)a_3^2+t_7a_3.
\end{aligned}
$$

More explicitly, write the centre as $a_3\epsilon^3+a_5\epsilon^5+a_7\epsilon^7+O(\epsilon^9)$. Spatial stationarity at fifth order gives $a_5=t_5/2$. At tenth order the zeroth-order curvature contributes $-a_5^2-2a_3a_7$, the cubic slope contributes $2a_3a_7$, the fifth-order slope contributes $t_5a_5$, the seventh-order slope contributes $t_7a_3$, and fourth-order curvature contributes $3a_3^2/5$. These give the last line, cancelling the unknown $a_7$. Substitution of the finite Laurent polynomials gives the displayed coefficient. This uses $p_5=p_7=0$; neither the ninth moment's direct height nor its centre correction enters tenth order. Zero clock gives $\mathcal N_0=m+3\tau^2/5$. At the exact symmetric base,

$$
\mathcal N_{\rm base}'(h)=\beta\Pi(h),\qquad
\mathcal N_{\rm base}''(h)=\beta\Pi'(h).
$$

Now solve for the exact clock correction. On $u=p_{8,0}(\tau)+\delta$, the preceding eighth-order formula gives the exact identities

$$
\begin{aligned}
\mathcal K'_{h_0}&=54q_0\delta,\\
\mathcal U&=-400\tau^2/q_0-1575\delta,\\
\mathcal K''_h&=-(384\tau^2/q_0+1512\delta)(1-10h).
\end{aligned}
$$

Because the lower coefficients are clock independent on the whole chart, $F(c,\tau,\delta)=\partial_hM(c,v(\tau,\delta),h_0)/c^4$ extends analytically through $c=0$, with $F(0,\tau,\delta)=54q_0\delta$. Thus $\partial_\delta F(0,\tau,0)=54q_0>0$, including at $\tau=0$. The analytic implicit-function theorem gives a unique local scalar correction branch $\Delta$ making the actual reading exactly stationary at $h_0$, with

$$
\begin{aligned}
\partial_c\Delta(0,\tau)&=-\frac{\mathcal N_{v(\tau,0)}'(h_0)}{54q_0},\\
\partial_c\Delta(0,0)&=-\frac{\beta\Pi(h_0)}{54q_0}<0,\\
\Delta(c,\tau)&=-\frac{c\beta\Pi(h_0)}{54q_0}+O(c|\tau|+c^2).
\end{aligned}
$$

Here the tenth moment is the actual chart value $p_{10}(v(\tau,0))$; it is not prescribed independently. The polynomial $\Pi$ is positive on the short clock interval. Continuity and a smaller common parameter rectangle give $\Delta<0$ for every positive $c$. This local uniqueness concerns only the scalar chart, not the entire root fibre.

Stationarity must still become maximality throughout the original interval. Substituting the correction into the second clock derivative, joint analyticity gives, uniformly for $0\le h\le H_*$,

$$
\frac{\partial_{hh}M}{c^4}
=-\frac{384\tau^2}{q_0}(1-10h)
+c\beta\left[\Pi'(h)-\frac{q'(h)\Pi(h_0)}{q_0}\right]
+O(c|\tau|+c^2).
$$

The leading coefficient of $\tau^2$ is exact. The tenth-order derivatives vary by $O(|\tau|+|\Delta|)$ along the chart, and the remainder after division by $c^4$ is $O(c^2)$, so no independent $O(\tau^3)$ has been discarded. Throughout the clock square, $q_0\ge1-28H_*>999/1000$, $0<\Pi(h_0)\le1$ and $q'(h)<0$ give the strict rational estimate

$$
\Pi'(h)-\frac{q'(h)\Pi(h_0)}{q_0}
\le-54+1512H_*+\frac{28}{1-28H_*}<-25.
$$

First shrink $\tau_*$, then $c_*$, so the absolute error is at most $(25/2)\beta c$. Consequently

$$
\partial_{hh}M\le
-\frac{384(1-10H_*)}{q_0}\tau^2c^4-\frac{25}{2}\beta c^5<0.
$$

Strict concavity therefore includes $\tau=0$, without requiring $c=o(\tau^2)$. Further ensure $h_0<H(c)$; exact stationarity then gives the unique global optimal clock on the original interval. Every source still has exact $p_1=0,p_2=1$, so the preceding three-line initial-reading estimate, zero drift, inverse-square budget and original physical-time window apply unchanged. The physical optimal time is exactly $y^2h_0$, and all spatial maxima lie inside every stated $b$ interval.

The target clock is fixed here; the normalized source is prepared as a function of $c$. In particular, at $\tau=0$ the prepared source is symmetric, $p_8=3/175+\Delta(c,0)<3/175$, and negative time curvature has order $c^5$. If that one normalized source is subsequently held fixed while a different test budget tends to zero, its fixed negative eighth-moment gap still selects zero clock by the preceding classification. Thus exact preparation and fixed-source limits are compatible. The common small-budget cutoff remains unevaluated, and neither actual Xi simplicity nor a global source envelope at arbitrary degree follows. The finite-source obstruction below further explains why symmetric fixed sources must be distinguished from sources prepared as the budget varies.

**A fixed symmetric finite source: one exact clock has only finitely many stationary budgets.** This conclusion does not rely on a truncated low-order expansion. Fix $m\ge1$ positive numbers $q_j$ with $2\sum_{j=1}^m q_j=1$, and set $P_{c,q}(z)=z\prod_{j=1}^m(1-cq_jz^2)$. Hold the normalized weights $q$ fixed as $c$ varies; physical remote roots still scale as $c^{-1/2}$. The preceding analytic peak argument gives a unique spatial maximum for sufficiently small positive budgets, throughout $0\le h\le H_*$ and every stated $b$. The reading of a real odd polynomial and its heat is even in $x$, so this maximum is exactly zero. Define real polynomials

$$
\begin{aligned}
S_q(c,h)&=(T_hP_{c,q})(i)/i,&B_q(c,h)&=(T_hP_{c,q})'(i),\\
W_q(c,h)&=(\partial_hB_q)S_q-B_q\partial_hS_q,\\
M(c,v,h)&=B_q/S_q,&\partial_hM&=W_q/S_q^2.
\end{aligned}
$$

Here $v=(\sqrt{q_1},-\sqrt{q_1},\ldots,\sqrt{q_m},-\sqrt{q_m})$. The last line describes the actual spatial peak at small budgets; at any budget with $S_q\ne0$ it still describes the centered reading and its clock derivative. Write $e_k=e_k(q)$ and $e_0=1$. The preceding monomial heat formula gives the exact identities

$$
\begin{aligned}
\mathcal A_n(h)&=\sum_{j=0}^{\lfloor n/2\rfloor}
\frac{(-1)^j n!h^j}{j!(n-2j)!},&Q_n(i,h)&=i^n\mathcal A_n(h),\\
S_q&=\sum_{k=0}^m e_kc^k\mathcal A_{2k+1},&
B_q&=\sum_{k=0}^m e_kc^k(2k+1)\mathcal A_{2k},\\
[c^{2m}]W_q&=e_m^2\mathcal J_m(h),&d&=2m+1,\\
\mathcal J_m(h)&=d[\mathcal A'_{d-1}\mathcal A_d-
\mathcal A_{d-1}\mathcal A'_d].
\end{aligned}
$$

The highest coefficient is strictly positive, as follows. Let $G_n(t)=i^{-n}Q_n(it,1)$; then $G_0=1$, $G_1=t$ and $G_{n+1}=tG_n-2nG_{n-1}$. Inductively suppose the monic polynomial $G_n$ has simple real roots $r_1<\cdots<r_n$ interlaced by those of $G_{n-1}$. Interlacing and monicity give $\operatorname{sign}G_{n-1}(r_j)=(-1)^{n-j}$, so the recurrence has opposite signs at consecutive $r_j$. Comparing the leading signs at both infinities gives one further root on each side. These $n+1$ disjoint intervals exhaust the degree, proving simple real roots and interlacing at the next step; the initial polynomials start the induction. Parity gives $G_d$ a simple zero and $m$ nonzero real root pairs, whose distinct positive squares are denoted by $\lambda_j$. Scaling the monomial coefficients gives polynomial identities

$$
Q_d(z,h)=z\prod_{j=1}^m(z^2+h\lambda_j),\qquad
\mathcal A_d(h)=\prod_{j=1}^m(1-h\lambda_j).
$$

Where $\mathcal A_d\ne0$, logarithmically differentiate the first product and use $Q_d'=dQ_{d-1}$ to obtain $d\mathcal A_{d-1}/\mathcal A_d=1+2\sum_j(1-h\lambda_j)^{-1}$. Differentiate in $h$ and multiply by $\mathcal A_d^2$. The resulting polynomial identity extends to every real $h$:

$$
\mathcal J_m(h)=2\sum_{j=1}^m\lambda_j
\prod_{k\ne j}(1-h\lambda_k)^2>0.
$$

If no factor vanishes, every term is positive. If a factor vanishes, distinctness allows only one, and its indexed term remains strictly positive. This includes the monomial's own pole clocks. Since $e_m>0$, for every fixed real $h_0$ the polynomial $W_q(c,h_0)$ is nonzero of exact degree $2m$. Also $S_q=1+e_1(1-6h)c+O(c^2)$ and $B_q=1+e_1(3-6h)c+O(c^2)$; the ratio's linear term $2e_1c$ is clock independent. Thus the polynomial $W_q$ is divisible by $c^2$ and has at most $2m-2$ nonzero budget roots, counted with multiplicity. Excluding $S_q=0$ cannot increase that count.

In particular, fix $h_0\in(0,H_*)$ and reduce the source- and clock-dependent cutoff so that $h_0<H(c)$ and the spatial peak remains zero. An interior time maximum requires $W_q(c,h_0)=0$. Hence one fixed normalized symmetric finite source cannot select exactly $h_0$ at distinct positive budgets accumulating at zero; at sufficiently small positive budgets it is not even stationary at $h_0$. This cutoff remains unevaluated and is not claimed uniform in $q,h_0$. The count concerns budgets at one fixed clock, not all clocks or all extrema. It allows exact preparation at one positive budget, a budget-dependent optimal clock and nonsymmetric moving centres. The zero-mass case $P=z$ does not satisfy this normalization.

**Sine moments lower the count and expose the finite-degree boundary.** Let $1\le\ell\le m$. If the first $\ell$ elementary symmetric coefficients of $q$ match the sine source, then

$$
\begin{aligned}
Z_c(z)&=\frac{\sin(\sqrt{3c}\,z)}{\sqrt{3c}}
=\sum_{k\ge0}\frac{(-1)^k3^kc^kz^{2k+1}}{(2k+1)!},\\
e_k(q)&=\frac{3^k}{(2k+1)!}\quad(1\le k\le\ell),&
D^2Z_c&=-3cZ_c,\\
T_hZ_c&=e^{-3ch}Z_c,&c^{\ell+1}&\mid W_q(c,h).
\end{aligned}
$$

Here $Z_0=z$. The heat identity is the original Gaussian heat: express sine as two exponentials and evaluate their Gaussian Fourier transforms to obtain the nonzero multiplier. Their linear exponential growth ensures absolute integrability. Matching the first $\ell$ coefficients makes the finite source and $Z_c$ agree through order $\ell$ in $c$ after heat and the required $z,h$ derivatives, justified by the finite monomial formulas above or dominated integration. The sine source's logarithmic derivative is independent of $h$, so every coefficient through $c^\ell$ in $W_q$ vanishes, proving divisibility. The highest coefficient persists, leaving at most $2m-\ell-1$ positive stationary budgets. Newton's identities make $e_1=1/2,e_2=3/40,e_3=3/560$ equivalent to $p_2=1,p_4=1/5,p_6=2/35$; imposing $p_8=3/175$ also gives $e_4=1/4480$. Thus the general bound for a symmetric degree-twenty-nine source is $26$; the preceding same-seven-moment fibre has bound $24$, reduced to $23$ by that eighth moment. These are upper bounds, with no attainment or sharpness claim.

Finite degree matters. The classical sine product supplies the actual countable canonical source

$$
\begin{aligned}
Z_c(z)&=z\prod_{j\ge1}\left(1-\frac{3cz^2}{\pi^2j^2}\right),&
q_j&=\frac{3}{\pi^2j^2},&2\sum_{j\ge1}q_j&=1,\\
p_{2k}&=2(3/\pi^2)^k\zeta(2k),&p_{2k+1}&=0\quad(k\ge1),\\
I_{\rm sine}(c,h,x)&=\frac{k\sinh(2k)}{\cosh(2k)-\cos(2kx)},&
k&=\sqrt{3c},&M_{\rm sine}&=k\coth k.
\end{aligned}
$$

Square summability ensures canonical-product convergence. The paired linear exponentials cancel exactly, with specified drift zero and no Gaussian factor; all zeros are real, distinct and simple. Its initial even moments are $1,1/5,2/35,3/175,2/385$. For $0<c<1/4$ we have $kb<\pi$, so zero is the unique spatial maximum in every stated observation interval, while its height is exactly clock independent: all clocks tie, rather than giving a unique interior optimal clock. Restoring height gives remote roots $\pm\pi j y/\sqrt{3c}$ satisfying the same inverse-square, strict drift, raw and stripped reading, tail and physical-time budgets below. The difference between finite-source rigidity and infinite-source stationarity uses no larger budget. Actual Xi simplicity still does not follow from these source comparisons.

**Initial clock stationarity characterizes the sine source.** The sine example also has a converse, but its quantifier concerns the initial clock derivative. Fix a finite or countable multiset of positive weights $q$, with $2\sum_jq_j=1$, no Gaussian factor and specified drift zero. Repeated weights record root multiplicities. Write

$$
\begin{aligned}
A(u)&=\prod_j(1+q_ju),&P_{c,q}(z)&=zA(-cz^2),\\
v&=(\sqrt{q_j},-\sqrt{q_j})_j,&M_q(c,h)&=M(c,v,h),\\
D_q(c)&=\partial_hM_q(c,0+),&g(z)&=P_{1,q}(z).
\end{aligned}
$$

Hold the normalized $q$ fixed as $c$ varies. The following are equivalent: distinct positive budgets $c_n\to0$ satisfy $D_q(c_n)=0$; the entire source is $g(z)=\sin(\sqrt3z)/\sqrt3$; the multiset is exactly $q_j=3/(\pi^2j^2)$, each appearing once, up to reindexing. This is a manual proof, not Lean verification. An initial boundary maximum requires only $D_q(c)\le0$ and cannot replace stationarity.

First ensure that the derivative belongs to the actual spatial peak. Absolute summability gives locally uniform products and $|A(u)|\le e^{|u|/2}$, hence $|P_{c,q}(z)|\le|z|e^{|c||z|^2/2}$. The original Gaussian heat is

$$
T_hP_{c,q}(z)=\pi^{-1/2}\int_{\mathbb R}e^{-t^2}
P_{c,q}(z+2\sqrt h\,t)\,dt.
$$

For small complex $c,h$ and bounded $z$, an integrable bound is a linear factor in $|t|$ times $e^{-(1-4|c||h|)t^2}$ and a locally bounded factor. The integral is initially holomorphic in $\sqrt h$; substitution $t\mapsto-t$ makes it even, so it is holomorphic through $h=0$, with initial heat derivative $P_{c,q}''$. Cauchy estimates control the required derivatives uniformly. For $|x|\le6/5$ and $0\le h\le H_*$, the heated source and its required derivatives are $z+O(c)$, with nonzero denominators. The zero-budget reading $1/(1+x^2)$ has a fixed height gap outside a small central interval and strictly negative curvature inside. Both properties persist uniformly at small budgets, giving a unique interior spatial maximum. Real odd symmetry makes the reading even in $x$, forcing that maximum to be zero. The small-budget cutoff remains unevaluated.

Since $A(0)=1,A'(0)=1/2$ and $A(c)>0$ for $c\ge0$, direct differentiation gives

$$
\begin{aligned}
P_{c,q}(i)&=iA(c),&P_{c,q}'(i)&=A(c)+2cA'(c),\\
P_{c,q}''(i)&=-i[6cA'(c)+4c^2A''(c)],\\
P_{c,q}'''(i)&=-6cA'(c)-24c^2A''(c)-8c^3A'''(c),\\
V(c)&=\frac{6A'(c)+4cA''(c)}{A(c)},&V(0)&=3,\\
D_q(c)&=\frac{c^2[12A'^2-20AA''+8cA'A''-8cAA''']}{A^2}
=-2c^2V'(c).
\end{aligned}
$$

The last line follows from the initial heat equation and the quotient rule for the logarithmic reading; only at small positive budgets is the centered derivative identified with the spatial peak derivative. If stationary budgets accumulate at zero, the analytic function $V'$ has an accumulation point inside its domain. The identity theorem gives $V'=0$, hence $V=3$. Writing $A(c)=\sum_{n\ge0}a_nc^n$ yields

$$
\begin{aligned}
4cA''+6A'&=3A,&a_0&=1,\\
(n+1)(4n+6)a_{n+1}&=3a_n,&a_n&=\frac{3^n}{(2n+1)!}.
\end{aligned}
$$

The recurrence never divides by zero, so its local power series uniquely determines the sine source; the entire-function identity theorem extends equality globally. At any point where no factor vanishes, the product tail has an absolutely convergent logarithm and is nonzero. Thus the factors specify all zeros with their actual multiplicities. Comparison with the simple sine zeros determines exactly the stated multiset. Conversely, Euler's sine product and the preceding actual Gaussian heat identity give this source and its nonzero scalar multiplier. For every $0<c<1/4$ and every $h\ge0$, the spatial peak is therefore the displayed $k\coth k$, with all clocks tied. A finite source cannot satisfy the stationarity accumulation condition. The converse at a prescribed positive clock also requires the heat factors below; nonsymmetric moving centres, Gaussian factors and sources prepared as the budget varies remain outside this classification.

**The positive-clock converse and Laguerre resonances.** Keep the same normalized multiset fixed as the budget varies. Write $\mathscr D_q(c,h)=\partial_hM_q(c,h)$, taking the right derivative at zero, so $\mathscr D_q(c,0)=D_q(c)$. On any bounded complex $h$ region the preceding Gaussian bound applies after reducing $c$ so that $4|c||h|<1$. Thus the series for $S_q,B_q$ converge locally for countable sources too, with $S_q(0,h)=B_q(0,h)=1$; the quotient $M_q=B_q/S_q$ and its derivatives are uniformly analytic over $0\le h\le H_*$. Its identification with the spatial maximum still uses the established small-budget range with a unique centered peak. Write $e_k=e_k(q),s_k=3^k/(2k+1)!$. If $e_n-s_n=\delta_n\ne0$ is the first sine coefficient defect, then $n\ge2$. The following is a manual derivation, not Lean verification:

$$
\begin{aligned}
R_n(h)&=\mathcal A_{2n-2}(h)+2h\mathcal A_{2n-3}(h),\\
\mathscr D_q(c,h)&=-4(n-1)n(2n+1)\delta_nR_n(h)c^n+O_q(c^{n+1}),\\
R_2&=1,&R_3&=1-10h,&R_4&=1-28h+140h^2.
\end{aligned}
$$

The remainder is uniform on the original interval with any fixed finite number of $h$ derivatives. To prove the first-defect formula, finite monomial heat gives

$$
\begin{aligned}
\mathcal A_d'&=-d(d-1)\mathcal A_{d-2}\quad(d\ge2),\\
\mathcal A_{d+1}&=\mathcal A_d-2hd\mathcal A_{d-1}\quad(d\ge1),\\
S_q&=\sum_{k\ge0}e_kc^k\mathcal A_{2k+1},&
B_q&=\sum_{k\ge0}e_kc^k(2k+1)\mathcal A_{2k}.
\end{aligned}
$$

Subtract the sine quotient, whose denominator is also nonzero. The first difference is $\delta_nc^n[(2n+1)\mathcal A_{2n}-\mathcal A_{2n+1}]$; all lower quotient coefficients are clock independent. Differentiate this first difference and apply the recurrence twice to obtain the exact identity

$$
(2n+1)\mathcal A'_{2n}-\mathcal A'_{2n+1}
=-4(n-1)n(2n+1)R_n.
$$

Analyticity supplies the controlled remainder, and $R_n(0)=1$ recovers the initial-clock formula. Higher factors can vanish at positive clocks. Set $k=n-2$; coefficient comparison of the finite sums gives

$$
\begin{aligned}
R_n(h)&=(-4h)^kk!L_k^{(3/2)}(1/(4h)),\qquad h\ne0,\\
L_k^{(3/2)}(x)&=\sum_{j=0}^k\frac{(-1)^j}{j!}
\binom{k+3/2}{k-j}x^j.
\end{aligned}
$$

The right side extends through zero as a polynomial of exact degree $k$ and constant term one. To establish the required zero properties directly, use Rodrigues' formula

$$
L_k^{(3/2)}(x)=\frac{x^{-3/2}e^x}{k!}
\frac{d^k}{dx^k}\left(e^{-x}x^{k+3/2}\right).
$$

Against any polynomial of degree below $k$, integration with weight $x^{3/2}e^{-x}$ and $k$ integrations by parts gives zero. Exponential decay removes the boundary terms at infinity. At zero, derivatives of the bracketed expression have order at most $k-1$ and are $O(x^{5/2})$, so those terms vanish too; all integrals converge absolutely. If there were fewer than $k$ sign-changing positive zeros, take the product of their linear factors as the lower-degree polynomial. Its product with $L_k^{(3/2)}$ has one strict sign away from finitely many points, contradicting orthogonality for a positive weight. Thus there are exactly $k$ distinct positive simple zeros. Reciprocal substitution gives exactly $n-2$ positive simple zeros of $R_n$.

$$
\begin{aligned}
\mathcal E&=\bigcup_{n\ge3}\{h>0:R_n(h)=0\},\\
\sum_{j=1}^k\xi_j&=k(k+3/2)\quad(k\ge1),\qquad L_k^{(3/2)}(\xi_j)=0,\\
\min\{h>0:R_{k+2}(h)=0\}
&=\frac1{4\max_j\xi_j}\le\frac1{4(k+3/2)}\longrightarrow0.
\end{aligned}
$$

$\mathcal E$ is a countable set of positive real algebraic numbers. Zero is outside it but is an accumulation point; the root sum follows from the two highest coefficients. Thus even the original cap $H_*=1/32768$ cannot exclude resonances at all orders. This proves resonances arbitrarily close to zero, without asserting density or a minimum order.

Now fix $h_0\in(0,H_*)\setminus\mathcal E$. If the source is not sine, entire analyticity gives a finite first defect with a nonzero coefficient in $\mathscr D_q(c,h_0)$, so the derivative has one strict sign at sufficiently small positive budgets. Consequently exact stationarity at distinct $c_j\to0$, exact stationarity at every sufficiently small positive budget, the sine entire function and the sine multiset are equivalent. The nonzero sine heat scalar proves the reverse implications. Small enough budgets also satisfy $h_0<H(c)$. In particular every transcendental clock in the original interval obeys this converse.

At $R_n(h_0)=0$ the first defect gives only $O(c^{n+1})$; division by that zero factor cannot recover the source coefficient. This obstructs the finite-order inference. It does not construct a nonsine infinite source persistently stationary at that fixed exceptional clock. That infinite-source converse remains unresolved here. The preceding highest-coefficient proof already excludes persistent stationarity for every finite source, including exceptional clocks.

**Finite-order cancellation cannot identify the infinite source.** Write $e_k=e_k(q)$ and $s_k=3^k/(2k+1)!$. For every integer $r\ge1$, the initial peak derivative satisfies the exact equivalence

$$
D_q(c)=O(c^{r+1})\quad\Longleftrightarrow\quad
e_k=s_k\quad(1\le k\le r).
$$

Indeed, $D_q=-2c^2V'$ and $V(0)=3$ turn the left side equivalently into $V=3+O(c^r)$. Multiplication by the nonvanishing $A$ makes the first $r$ coefficients exactly the triangular recurrence above. Every step reverses. Newton's identities also make this equivalent to matching the first $r$ power sums of the weights $q$, hence the first $r$ even canonical moments of $v$. If the coefficients match through $r$, then

$$
D_q(c)=-4r(r+1)(2r+3)
\left[e_{r+1}-\frac{3^{r+1}}{(2r+3)!}\right]c^{r+1}
+O(c^{r+2}).
$$

The coefficient of $c^r$ in $V-3$ is $(r+1)(4r+6)(e_{r+1}-s_{r+1})$, proving the formula. It remains valid when the bracket vanishes, without claiming a leading term. A source other than sine must have a first coefficient defect by analyticity. That defect determines the strict sign of the initial derivative at sufficiently small budgets; it does not alone determine the optimal clock on a positive interval.

There is also a finite-order equivalence at positive clock: if $R_n(h_0)\ne0$ for $2\le n\le r$, then $\mathscr D_q(c,h_0)=O(c^{r+1})$ if and only if $e_k=s_k$ for $1\le k\le r$. The first-defect formula excludes every earlier defect. Conversely, heated-source coefficient matching and the sine heat scalar give this order directly, without requiring nonresonance.

Every finite $r$ is attainable by actual finite, distinct positive weights. Put $a_j=3/(\pi^2j^2)$, vary only the first $r$ weights and retain $a_{r+1},\ldots,a_N$. The head power-sum map and its Jacobian at the original head are

$$
\begin{aligned}
\Phi_k(w)&=\sum_{j=1}^rw_j^k,&1&\le k\le r,\\
\det D\Phi(a_1,\ldots,a_r)&=r!\prod_{i<j}(a_j-a_i)\ne0,\\
\Phi_k(w(N))&=\sum_{j=1}^ra_j^k+\sum_{j>N}a_j^k,\\
q^{(N)}&=(w_1(N),\ldots,w_r(N),a_{r+1},\ldots,a_N).
\end{aligned}
$$

The tail power sums tend to zero. The real inverse-function theorem therefore gives real solutions $w(N)\to(a_1,\ldots,a_r)$ for every sufficiently large $N>r$. Their head weights remain positive and distinct, with $\min_jw_j(N)>a_{r+1}$, so they also avoid the fixed tail. The resulting finite source matches the complete sine power sums through order $r$, including total sum $1/2$; Newton's identities give the required coefficient matching. Its degree is exactly $2N+1$, with real distinct remote roots and a simple origin, and $D_{q^{(N)}}=O(c^{r+1})$. Finite degree excludes sine, so some later defect must be nonzero. Degree may grow with $r$, consistently with fixed-degree rigidity; the inverse-function proof supplies no numerical $N(r)$ or common cutoff. The same inverse-function argument realizes either sign of any sufficiently small first defect. Fix $n\ge2$, vary the first $n$ weights and replace the head targets by

$$
\Phi_k(w)=\sum_{j=1}^na_j^k+\sum_{j>N}a_j^k
+\mathbf1_{k=n}(-1)^{n-1}n\delta,\qquad 1\le k\le n.
$$

Choose an open target ball whose inverse keeps the weights positive, distinct and above $a_{n+1}$. Make the last-coordinate perturbation smaller than half its radius, then make the tail power-sum vector smaller than the other half. Thus some $\eta_n>0$ allows every $|\delta|<\eta_n$ and every sufficiently large $N>n$ to give such finite real weights. Newton's identities give $e_k=s_k$ for $k<n$ and $e_n=s_n+\delta$, with exact total sum $1/2$. Once $n,\delta,N$ are chosen, this degree-$2N+1$ source is fixed for all small budgets, without budget-dependent preparation.

If $h_0\in(0,H_*)$ is a root of $R_n$ and $\delta\ne0$, divide the actual derivative by $c^n$ and extend analytically through zero. Its $h$ derivative at $(0,h_0)$ is $-4(n-1)n(2n+1)\delta R_n'(h_0)\ne0$. The analytic implicit-function theorem gives an exact stationary branch $h_q(c)=h_0+O(c)$. Choose the sign of $\delta$ to make this derivative negative; the branch consists of strict local temporal maxima. The opposite sign gives local minima. Small budgets ensure $0<h_q(c)<H(c)$, with the actual spatial peak still centered. This asserts no global optimal clock and does not make the branch constant; the finite-source budget count already excludes accumulating stationary budgets at one fixed clock. Positivity and exact normalization give all these finite sources and the countable sources the physical budgets immediately below.

**Fixed physical heat time: height accumulation and noise.** The resonance question above fixes the normalized clock. A different identification experiment fixes one physical source $g(z)=z\prod_j(1-q_jz^2)$ and original heat time $t_0>0$, varying only observation height. Retain $2\sum_jq_j=1$, no Gaussian factor and specified drift zero; write $G_t=T_tg$, $J_q(t,x,y)=\operatorname{Im}[-G_t'(x+iy)/G_t(x+iy)]$ and $J_q(t,y)=J_q(t,0,y)$. If distinct positive heights $y_j$ have a finite accumulation point $y_*\ge0$, with $G_{t_0}(iy_j)\ne0$ and $\partial_tJ_q(t_0,y_j)=0$, the source must be the preceding sine and its simple weight multiset. Conversely sine is stationary at every height and nonnegative heat time. The statement also holds at $t_0=0$ with a right derivative. This is a manual derivation directly about the centered reading; its interpretation as the actual spatial peak requires that peak to remain centered at nearby heat times.

First justify inverse heat. For every $\varepsilon>0$, split the positive weights into a finite head and a tail of sum below $\varepsilon/2$. The tail product is bounded by $e^{\varepsilon|z|^2/2}$, while the head times $z$ is a polynomial absorbed by the other half of the exponent. Thus $|g(z)|\le C_\varepsilon e^{\varepsilon|z|^2}$: minimal quadratic exponential type. For any entire $f$ in this class, the heat series $T_\tau f=\sum_{m\ge0}\tau^mf^{(2m)}/m!$ genuinely converges for complex $\tau$. At $|z|\le R$, take Cauchy radius $r=\sqrt{m/(2\varepsilon)}$ and use $(2m)!/m!\le(2m)^m$ to obtain

$$
\frac{|\tau|^m|f^{(2m)}(z)|}{m!}\le C_\varepsilon e^{2\varepsilon R^2}(4\varepsilon e|\tau|)^m\qquad(m\ge1).
$$

Reducing $\varepsilon$ on any parameter compact set gives local uniform convergence. Cauchy radius one shows that every fixed-order derivative remains in the same class. In the original Gaussian integral, with displacement $2wu$, the integrand is bounded by $C_\varepsilon e^{2\varepsilon|z|^2}e^{-(1-8\varepsilon|w|^2)u^2}$. The integral is holomorphic and even in $w$; Gaussian moments identify it with the series at $\tau=w^2$. Arbitrarily small $\varepsilon$ also shows that heat preserves minimal type. The absolute sum of composition terms of total order $m$ is bounded by $|f^{(2m)}(z)|(|\sigma|+|\tau|)^m/m!$. Reordering is therefore valid and gives $T_\sigma T_\tau=T_{\sigma+\tau}$, $T_{-\tau}T_\tau f=f$ and commutation with $D^2$. This proves inverse heat within this minimal-type entire class, without asserting backward solvability for arbitrary heat data.

Put $G=G_{t_0}$ and $W=G'''G-G'G''$. Real odd symmetry gives $G(iy)=ia_0,G'(iy)=b_0,G''(iy)=ic_0,G'''(iy)=d_0$ with all four quantities real. The actual heat equation gives $W(iy)=i(a_0d_0-b_0c_0)$ and $\partial_tJ_q=(a_0d_0-b_0c_0)/a_0^2$: with nonzero denominator, stationarity is equivalent to $W(iy)=0$. The entire-function identity theorem gives $W\equiv0$, even if the denominator vanishes at the accumulation point. Heat injectivity ensures $G\not\equiv0$. On a zero-free disk, $(G''/G)'=0$; the entire identity theorem then gives $G''=\lambda_0G$ globally. Applying the proved $T_{-t_0}$ yields $g''=\lambda_0g$. Normalization gives $g'(0)=1,g'''(0)=-6\sum_jq_j=-3$, so $\lambda_0=-3$. The analytic ODE with these initial values uniquely gives sine; the preceding nonzero product tail and sine product identify all zeros and multiplicities. Conversely $T_tg=e^{-3t}g$. Parity is essential: vanishing of the imaginary part of a general complex reading would not force the entire $W$ to vanish.

Finite sources also admit a height count. With $N$ positive weights, degree $d=2N+1$ and leading coefficient $a_d\ne0$, any fixed heat time preserves degree and leading term. The coefficient of $z^{2d-3}$ in $W$ is therefore $-2d(d-1)a_d^2\ne0$. Oddness and direct differentiation give $W(0)=W'(0)=0$, so $W/z^3$ is a polynomial in $z^2$ of degree $d-3$. At fixed time there are at most $d-3=2N-2$ positive stationary heights, counting multiplicity and excluding denominator zeros. No attainment claim is made. This also directly excludes height accumulation for finite sources.

Exact identification supplies no uniform noise gap across all finite sources. Fix the sine reference $g(z)=\sin(\sqrt3z)/\sqrt3$ below. Put $H_N^{(2)}=\sum_{j=1}^Nj^{-2}$, $q_j^{(N)}=1/(2H_N^{(2)}j^2)$, $g_N(z)=z\prod_{j=1}^N(1-q_j^{(N)}z^2)$ and $\delta_N=1-6H_N^{(2)}/\pi^2$. Each finite list is fixed, positive and distinct, with exact sum $1/2$; the origin and remote roots are all real and simple. Pad only the sequence by zeros when comparing with sine weights $a_j=3/(\pi^2j^2)$, without adding roots. The head scaling adds precisely the omitted tail mass, so $\sum_j|q_j^{(N)}-a_j|=\delta_N\le6/(\pi^2N)$. Differentiate the product along the convex combination of the two lists. The sum of absolute terms is at most $|z|^2\delta_Ne^{|z|^2/2}$; summability passes this bound to the infinite-product limit. Thus

$$
|g_N(z)-g(z)|\le\delta_N|z|^3e^{|z|^2/2}.
$$

Fix an observation compact set with $0<a\le y\le b<\infty$, $|z|\le R$ and $0\le t\le T<1/4$. Set $\lambda=1-4T$, $A=R+1$, $B=2\sqrt T$ and $m=e^{-3T}\sinh(\sqrt3a)/\sqrt3>0$. In the original Gaussian integral use $|z+2\sqrt t\,u|^2/2\le|z|^2+4Tu^2$, expand the cubic and evaluate four Gaussian absolute moments. Cauchy radius one then gives, uniformly for $0\le k\le3$,

$$
\begin{aligned}
C&=e^{A^2}\left[\frac{A^3}{\sqrt\lambda}+\frac{3A^2B}{\sqrt\pi\lambda}\right.\\
&\qquad\left.+\frac{3AB^2}{2\lambda^{3/2}}+\frac{B^3}{\sqrt\pi\lambda^2}\right],\\
|(T_tg_N-T_tg)^{(k)}(z)|&\le k!C\delta_N,\qquad |T_tg(z)|\ge m.
\end{aligned}
$$

Write $E=T_tg_N-T_tg$ and $H=T_tg$. If $\delta_N\le m/(2C)$, the finite-source denominator is at least $m/2$. Expand $W_{H+E}$ using $W_H=0$. Its four linear error terms sum to at most $Ce^{\sqrt3R}(5+3\sqrt3)\delta_N$, and its two quadratic terms to at most $8C^2\delta_N^2$, using $|H^{(k)}|\le3^{(k-1)/2}e^{\sqrt3R}$. The same denominator bound controls the logarithmic-derivative difference. Thus for any tolerance $\eta>0$, these sufficient, nonoptimal explicit constants and integer choice make both the reading error and heat-time slope at most $\eta$ throughout the window:

$$
\begin{aligned}
K&=\frac4{m^2}\left[Ce^{\sqrt3R}(5+3\sqrt3)+8C^2\right],\\
L&=2C\left[\frac1m+\frac{e^{\sqrt3R}}{m^2}\right],\\
|\partial_tJ_{q^{(N)}}|&\le K\delta_N,\qquad |J_{q^{(N)}}-J_{\rm sine}|\le L\delta_N,\\
N&\ge\max\left\{\frac{12C}{\pi^2m},\frac{6\max(K,L)}{\pi^2\eta}\right\}.
\end{aligned}
$$

This controls the complete compact window, not just finitely many samples. Every approximating source still obeys the exact stationary-height count. The source is chosen after the window and $\eta$; one choice works at every point of that window. This does not say that two specified fixed sources have zero distance or that exact finite readings must be ambiguous. For a physical interpretation take $0<a<b<1/2$, $|x|\le\beta y$, $9/10\le\beta\le11/10$ and $0<T<a^2/[8192(2+a^2)^2]$, for example $a=1/8,b=1/4,T=10^{-7}$. Put $c(y)=y^2$ and $h=t/y^2$. The physical remote roots are fixed at $\pm1/\sqrt{q_j}$, with $C_0=1$, and $T_hP_{c,q}(w)=(T_tg)(yw)/y$, $M_q(c,h)=yJ_q(t,y)$ and $\partial_hM_q=y^3\partial_tJ_q$, the last two within the centered-peak regime. Since $y^2/(2+y^2)^2$ is increasing here, every height respects the original heat-time budget and all initial budgets below. At fixed $t_0$ the normalized clock varies as $t_0/y^2$. This does not resolve the preceding fixed-clock resonance converse, or permit positive fixed $t_0$ as $y\to0$ within that budget.

Finally the noise boundary also applies to actual optimized peaks. On this rectangle sine has just one maximum, at $x=0$, since $(11/10)b<\pi/\sqrt3$. Its central curvature is uniformly strictly negative, with a uniform positive height gap outside a narrow central strip. The derivative bounds through order three and denominator bound give spatial $C^2$ convergence of the finite readings. Thus all sufficiently large $N$ preserve that gap and negative curvature; real odd symmetry puts their unique peak exactly at zero, uniformly in $y,t,\beta$. No explicit numerical $N$ is claimed for this curvature cutoff; the displayed integer certificate directly controls the raw reading and its temporal slope. Rigidity for optimized peaks of a general source retains the centered-peak condition. These auxiliary-source results prove neither actual $\Xi$ zero simplicity nor a new arithmetic RH route.

**The original physical budgets survive.** Both finite source pairs and their infinite extensions use $s=0$; the linear exponentials of symmetric canonical factors cancel exactly, so no extra exponential precedes heat. Restoring physical height $y$ gives remote roots $\pm y/\sqrt{cq_j}$ and

$$
\begin{aligned}
\sum_{\rm remote}\rho^{-2}&=c/y^2=C_0,&a&=0<\alpha=\kappa\sqrt c/y,\\
q_{\rm raw}(i,0)&=q_{\rm stripped}(i,0)
=i\left[1+2c\sum_j\frac{q_j}{1+cq_j}\right],\\
|q_{\rm raw}(i,0)|&\le1+c<2+c=K,&\text{simple tail}&\le c<1/4,\\
T&=y^2H(c).
\end{aligned}
$$

Strict drift here requires $\kappa>0$. For the general bounded-drift family the raw modulus is at most $1+\sqrt c|s|+c$ and the stripped modulus at most $1+c$; reducing the cutoff so that $\sqrt c\kappa\le1$ gives the same $K$. The gain formula retains the exact $H(c)$ throughout and never enlarges the observation window. Effective root number explains noncritical individual response but cannot determine the critical sign; the six- and five-remote-root arguments below must additionally optimize globally over sources to establish their envelope conclusions.

**Six remote roots reverse the globally optimal clock.** The example can be strengthened to a global comparison. In this auxiliary comparison alone, replace four remote roots by six: sources are real-rooted exact septics with a simple origin and six distinct nonzero remaining roots. Retain the same $y,C_0,\alpha,K,T,H(c)$, zero canonical Gaussian coefficient, strict drift cap, raw and stripped initial reading budgets and simple tail cap, with no exponential before heat. Fix $0<\kappa<\sqrt{2/3}$ and use six coordinates to define

$$
\begin{aligned}
U_7&=\{v\in\mathbb R^6:r=\sum_i v_i^2\le1,\ |s=\sum_i v_i|\le\kappa\},\\
P_v(z)&=z\prod_{i=1}^6(1-\epsilon v_i z),\\
M_7(c,v,h)&=\max_{|x|\le b}\operatorname{Im}\frac{-(T_hP_v)'(x+i)}{(T_hP_v)(x+i)},\\
S_7(c,h)&=\max_{v\in U_7}M_7(c,v,h),\\
v_7&=(1,1,1,-1,-1,-1)/\sqrt6.
\end{aligned}
$$

There is an unevaluated $0<c_{7,\kappa}\le1/4$ such that, for $0<c<c_{7,\kappa}$, simultaneously for all $9/10\le b\le11/10$ and $0\le h\le H_*$, the complete compact maximizing set is the permutation orbit of $v_7$ and its maximizing centre is exactly zero. The envelope $S_7$ strictly decreases with the clock, so zero is the unique optimal clock on the original interval $[0,H(c)]$. Physical sources have the same supremum and never attain it. The following is a manual proof; its cutoff depends on the fixed drift cap, without uniformity near either endpoint.

First supply the analytic control required by the change in degree. Initially real-rooted polynomials of degree at most seven satisfy $|P^{(k)}/P|\le7!/(7-k)!$ for $\operatorname{Im}z\ge1$, hence $|T_hP/P-1|\le42h+420h^2+840h^3<1/700$, including compact limits with repeated or zero reciprocal coordinates. This proves a nonzero denominator without assuming that positive heat preserves real-rootedness. At $\epsilon=0$ the reading is $1/(1+x^2)$; its fixed height gap away from zero and negative second derivative near zero give a unique interior maximizing centre. The analytic implicit-function theorem and compactness give a uniform analytic centre. The preceding Newton identities and fourth-order jet still hold with six coordinates: the additional fifth and sixth elementary symmetric coefficients start only at $\epsilon^5$, while reality and reflection symmetry remove odd total degrees. Thus, writing $p_j=\sum_i v_i^j$, we obtain

$$
\begin{aligned}
M_7&=1+cr+c^2E_h(v)+c^3R(c,v,h),\\
E_h&=(10h-1)p_4-2hr^2=a_hr^2-(1-10h)q,\\
a_h&=-1/6-h/3,&q&=p_4-r^2/6\ge0,\\
6p_4-r^2&=\sum_{i<j}(v_i^2-v_j^2)^2,\\
(c-c^2/2)(1-r)&+(1-10h)c^2q\le2Bc^3.
\end{aligned}
$$

Here the $C^2_v$ norm of $R$ and one $h$ derivative are uniformly bounded; the higher coefficients remain in the remainder. The last line compares any maximizer with the feasible vector $v_7$, which has $r=1,q=0$, using $|R|\le B$, $a_h\ge-1/4$ and $1-r^2\le2(1-r)$. Hence $1-r=O(c^2)$ and $q=O(c)$. Every limiting maximizer has all six coordinate magnitudes equal to $1/\sqrt6$, with possible sums $(-6,-4,-2,0,2,4,6)/\sqrt6$. The fixed cap $\kappa<2/\sqrt6$ permits only three positive and three negative signs. Compactness therefore first concentrates all global maximizers uniformly in arbitrarily small neighbourhoods of that finite orbit.

Choose these neighbourhoods with inactive drift constraint and radial projections still in the corresponding sphere charts. Since $v\cdot\nabla_vM_7=2cr+4c^2E_h+O(c^3)>0$, a maximizer with unsaturated norm could move slightly outwards and improve, so exactly $r=1$. On the sphere, $\nabla p_4(v_7)=(2/3)v_7$ and the ordinary Hessian is $2I$, giving sphere Hessian $(4/3)(10h-1)I$, uniformly negative definite. On a fixed small convex ball in the chart $v(w)=(v_7+w)/\sqrt{1+\|w\|^2}$, $w\cdot v_7=0$, the uniform $C^2_v$ remainder makes the full peak strictly concave, because $cr$ is constant on the sphere.

Exact stationarity follows from symmetry. Permutations within each triple force the gradient to have the form $(A,A,A,B,B,B)$. Common reflection preserves the peak; composing it with exchange of the triples fixes $v_7$ and forces $B=-A$. The gradient is therefore exactly radial, with zero tangent gradient. Strict concavity gives the unique maximum in each chart; global concentration and norm saturation complete the entire maximizing-set classification. The balanced polynomial is odd and its reading is even in the centre. Uniqueness of the maximizing centre forces it to be exactly zero.

Finite heat gives a closed expression. Set $Q_7=T_hz^7$; then

$$
\begin{aligned}
P_7(z)&=z(1-cz^2/6)^3=z-\frac c2z^3+\frac{c^2}{12}z^5-\frac{c^3}{216}z^7,\\
Q_7&=z^7+42hz^5+420h^2z^3+840h^3z,\\
D_7&=1+\frac{1-6h}{2}c+\frac{1-20h+60h^2}{12}c^2\\
&\quad+\frac{1-42h+420h^2-840h^3}{216}c^3,\\
N_7&=1+\frac{3-6h}{2}c+\frac{5-60h+60h^2}{12}c^2\\
&\quad+\frac{7-210h+1260h^2-840h^3}{216}c^3,\\
(T_hP_7)(i)&=iD_7,&(T_hP_7)'(i)&=N_7,&S_7&=N_7/D_7.
\end{aligned}
$$

For $0<c\le1/4$ and $0\le h\le H_*$, every denominator coefficient is positive and at most its zero-clock value, so $0<D_7\le(1+c/6)^3$. Exact differentiation gives

$$
\begin{aligned}
\partial_hS_7&=c^2J_7/D_7^2,\\
J_7&=-\frac13+\frac{2(1-10h)}9c+\frac{(1-10h)^2}{6}c^2\\
&\quad+\frac{5(1-30h+252h^2-840h^3)}{162}c^3\\
&\quad+\frac{7(1-40h+600h^2-3360h^3+8400h^4)}{3888}c^4,\\
J_7&\le-\frac13+\frac{2c}{9}+\frac{c^2}{6}+\frac{5c^3}{162}+\frac{7c^4}{3888}\\
&\le-\frac{265625}{995328}<-\frac14.
\end{aligned}
$$

The bound uses $0\le1-10h\le1$, $252h\le30$ and $600h+8400h^3\le40$. The remaining positive-degree coefficients are positive, so their upper bound occurs at $c=1/4$. Consequently $\partial_hS_7\le-c^2/(4D_7^2)<0$. Factoring numerator and denominator at zero clock gives $S_7(c,0)=1+c/(1+c/6)$. Expansion also gives $S_7=1+c+(-1/6-h/3)c^2+(1+20h-76h^2)c^3/36+O(c^4)$, hence $S_7(c,0)-S_7(c,H(c))=H(c)c^2/3+O(H(c)c^3)$. This retains the original $H(c)$ throughout and compares only simple-source peaks, changing no acquisition radius.

Physical budgets must also be preserved. On the six-coordinate unit ball, the raw reading modulus is at most $1+\sqrt{6c}\le2+c$; the latter inequality follows from $1-4c+c^2\ge0$ for $c\le1/4$. The stripped modulus is at most $1+c\le2+c$ and the simple tail at most $c<1/4$. For $0<d<1/10$, take $w=(-1,0,1,-1,0,1)$ and $v_d=(v_7+dw)/(1+d)$. Then $\sum_i(v_d)_i=0$ and $\|v_d\|^2=(1+4d^2)/(1+d)^2<1$. Its six reciprocal roots are distinct and nonzero, and its zero drift is strictly below the positive cap. These actual real-rooted septics approach $v_7$. Continuity of the reading gives the same physical supremum at every clock and after optimizing the clock. Every compact maximizer, however, has triple remote roots in each group, excluding physical attainment.

The drift-cap range is sharp for this exact classification covering every clock. At $h=0$, take $w_7=(1,1,1,1,-1,-1)/\sqrt6$, with unit norm and sum $2/\sqrt6$. Equal squared coordinates give $I_{P_{w_7}}(0,0)=S_7(c,0)$, but $\partial_xI_{P_{w_7}}(0,0)=2\epsilon^3/[3\sqrt6(1+c/6)^2]>0$. A slightly positive centre inside the interval strictly beats the balanced value. Thus the classification already fails at $\kappa=\sqrt{2/3}$. Slight contraction and sufficiently small splitting of coordinates preserve the strict improvement while making drift and norm strict and all roots distinct; the same original budgets hold. This does not classify maximizers or the optimal clock at larger caps.

The decreasing quantity is the global envelope, not every source. For example, $(1,1,-1,-1,0,0)/2$ has $r=1,p_4=1/4$, so its leading individual clock derivative is $c^2/2>0$; zero-sum perturbations with norm slack give actual septics with that sign. An even balanced number $n$ of remote roots gives clock coefficient $10/n-2$ in the universal fourth-order formula: $1/2$ for four roots and $-1/3$ for six. Only the global argument above promotes the six-root coefficient to an exact envelope conclusion. This supplies no classification of other degrees, actual $\Xi$ simplicity or independent arithmetic RH proof. The critical five-remote-root case below requires higher-order optimization.

**Five remote roots: cancellation forces a deformed optimizer.** Between the four-root positive quadratic clock coefficient and the six-root negative one lies a critical case. Retain every numerical preparation budget above, but now take a simple origin and five distinct nonzero real remote roots, hence an exact sextic. Fix $1/\sqrt5<\kappa<3/\sqrt5$. Define $U_6,M_6,S_6$ by the preceding formulas with five coordinates and $P_v(z)=z\prod_{i=1}^5(1-\epsilon v_i z)$. There is an unevaluated $0<c_{6,\kappa}\le1/4$ such that, for $0<c<c_{6,\kappa}$, simultaneously for $9/10\le b\le11/10$ and $0\le h\le H_*$, every compact maximizer is a permutation of the following vector or its common negative:

$$
\begin{aligned}
v(t)&=\frac{(1+2t,1+2t,1+2t,-1+3t,-1+3t)}{\sqrt{5(1+6t^2)}},\\
t_*(c,h)&=L(h)c+O(c^2),\\
L(h)&=\frac{3(1+4h-20h^2)}{50(1-10h)}>0.
\end{aligned}
$$

The branch $t_*$ is unique and analytic near zero, with uniform remainders including one clock derivative. Its norm is exactly one, its drift cap is inactive, and each source has a unique interior maximizing centre. The positive group grows while the negative group's magnitudes shrink; equal magnitudes are not exact maximizers. The complete envelope obeys

$$
\begin{aligned}
S_6(c,h)&=1+c-\frac{c^2}{5}+A(h)c^3+O(c^4),\\
A(h)&=\frac{6+64h-320h^2}{125},\\
\partial_hS_6&=\frac{64(1-10h)}{125}c^3+O(c^4)\ge\frac{c^3}{4}>0,\\
S_6(c,H(c))-S_6(c,0)&=\frac{64H(c)-320H(c)^2}{125}c^3+O(H(c)c^4).
\end{aligned}
$$

Thus the original clock interval selects its final endpoint, with a positive cubic gain after the quadratic clock term cancels. The physical supremum equals this compact maximum and is unattained. These statements require the strict fixed-cap interval above; neither cap endpoint, a universal numerical cutoff nor a new quintic acquisition radius is asserted. Here is the complete manual argument.

**Global optimization before coefficient evaluation.** The degree-seven denominator and analytic-centre estimates above also apply to degree six. More sharply, $|T_hP/P-1|\le30h+180h^2+120h^3<1/1000$. The same fourth-order Newton-identity calculation gives

$$
\begin{aligned}
M_6&=1+cr+c^2E_h(v)+c^3R(c,v,h),\\
E_h&=(10h-1)p_4-2hr^2=-r^2/5-(1-10h)q,\\
q&=p_4-r^2/5\ge0,&5p_4-r^2&=\sum_{i<j}(v_i^2-v_j^2)^2,\\
x_*&=2hs\epsilon+(1+4h^2)p_3\epsilon^3+O(\epsilon^5).
\end{aligned}
$$

The fifth elementary symmetric coefficient stays in $R$; it is not discarded. Analyticity and reflection make the peak even in $\epsilon$ and analytic in $c$, with uniform $C^2_v$, $C^1_h$ and required mixed derivative bounds on $R$. Compare a maximizer with $v_6^0=(1,1,1,-1,-1)/\sqrt5$, which has strictly feasible drift. Taking $|R|\le B$ gives

$$
(c-2c^2/5)(1-r)+(1-10h)c^2q\le2Bc^3.
$$

Consequently $1-r=O(c^2)$ and $q=O(c)$. Every limiting maximizer has norm one and all magnitudes $1/\sqrt5$; its possible sums are $(-5,-3,-1,1,3,5)/\sqrt5$. The two strict cap inequalities admit exactly the three-positive/two-negative patterns and their reflections, with inactive drift. Compactness concentrates every maximizer into arbitrarily small neighbourhoods of these twenty points, uniformly in clocks and centre intervals. In such neighbourhoods radial projection stays feasible. The same homogeneity calculation gives $v\cdot\nabla_vM_6=2cr+4c^2E_h+O(c^3)>0$, so an unsaturated maximizer could improve by moving outwards. Thus its norm is exactly one.

On the sphere the Hessian of $p_4$ at $v_6^0$ is $(8/5)I$: subtract radial multiplier $4/5$ from ordinary Hessian $(12/5)I$. Use the fixed chart $v=(v_6^0+w)/\sqrt{1+\|w\|^2}$ with $w\cdot v_6^0=0$. The normalized peak

$$
\Phi(c,w,h)=\frac{M_6(c,v(w),h)-1-c}{c^2}
=E_h(v(w))+cR(c,v(w),h)
$$

extends analytically across $c=0$ and has uniformly negative Hessian $(8/5)(10h-1)I$ there. On a fixed small convex chart ball it remains strictly concave. The analytic implicit-function theorem gives exactly one stationary branch $w_*(c,h)=O(c)$, with $\partial_hw_*=O(c)$ uniformly. Every global maximizer is already in one of these charts; permutation and common-reflection symmetry identify their values, completing the global classification. Permutations within the positive triple and negative pair fix the chart origin, so uniqueness forces the branch to have two coordinate values. The fixed tangent space is spanned by $(2,2,2,3,3)/\sqrt5$, giving exactly $v(t)$ above. Unlike equal-size groups, the triple and pair cannot be exchanged by a symmetry fixing this point. Symmetry therefore does not force $t=0$.

**The first surviving clock term and the displacement.** Put $u=\epsilon/\sqrt5$. At the equal-magnitude vector the original polynomial and its exact finite heat are

$$
\begin{aligned}
P_0&=z(1-uz)^3(1+uz)^2\\
&=z-uz^2-2u^2z^3+2u^3z^4+u^4z^5-u^5z^6,\\
Q=T_hP_0&=z-u(z^2+2h)-2u^2(z^3+6hz)\\
&\quad+2u^3(z^4+12hz^2+12h^2)\\
&\quad+u^4(z^5+20hz^3+60h^2z)\\
&\quad-u^5(z^6+30hz^4+180h^2z^2+120h^3).
\end{aligned}
$$

Its centre is $x_*=2hu+(1+4h^2)u^3+O(u^5)$. Replacing the exact centre by the displayed truncation changes the optimized height only by $O(u^{10})$: the centre error and remaining first derivative are both $O(u^5)$, while second derivatives stay bounded. For an explicit coefficient calculation substitute $z=i+2hu+(1+4h^2)u^3$, write $-Q'=\sum B_ju^j$, $Q=\sum D_ju^j$ and divide recursively:

$$
\begin{aligned}
D_0&=i,&q_0&=B_0/D_0,\\
q_j&=\left(B_j-\sum_{k=1}^jD_kq_{j-k}\right)/D_0,\\
(\operatorname{Im}q_j)_{j=0}^6&=(1,0,5,0,-5,0,6+64h-320h^2).
\end{aligned}
$$

Since $u^2=c/5$, this proves the claimed cubic jet at $v_6^0$. At the exact optimizer $w_*=O(c)$, stationarity of $E_h$ changes that coefficient by only $O(c^4)$ in the height: the $E_h$ change is $O(c^2)$ and the $R$ change is $O(c)$. The same estimate holds after one $h$ derivative, using $\partial_hw_*=O(c)$ and the mixed remainder bounds. It therefore proves the complete optimized envelope jet, rather than a trial-source lower bound.

The deformation is also explicit. Along $v(t)$, direct expansion gives

$$
\begin{aligned}
p_4(t)&=\frac{5+180t^2-120t^3+210t^4}{25(1+6t^2)^2},\\
E_t(0)&=0,&E_{tt}(0)&=\frac{48}{5}(10h-1),\\
R_t(0,0,h)&=\frac{72(1+4h-20h^2)}{125},\\
t_*&=-\frac{R_t(0,0,h)}{E_{tt}(0)}c+O(c^2)=L(h)c+O(c^2).
\end{aligned}
$$

For the third line, differentiate the same quotient recurrence in $t$: before normalization the factors are $1-u(1+2t)z$ and $1+u(1-3t)z$, with multiplicities three and two. The normalization has zero derivative at zero. The centre through linear order is $x=2hu(1+12t)+(1+4h^2)u^3(1+36t)+O(t^2)+O(u^5)$. The imaginary quotient coefficients have zero $t$ derivative through degree five and derivative $72(1+4h-20h^2)$ at degree six. This gives $R_t$ and the stationary-branch equation above. Its coefficient stays positive on the whole clock interval. Taylor expansion at $t=0$ now yields the strict advantage over the already recentered equal-magnitude source:

$$
S_6(c,h)-M_6(c,v_6^0,h)
=\frac{54(1+4h-20h^2)^2}{3125(1-10h)}c^4+O(c^5)>0.
$$

The leading improvement is $-R_t^2c^4/(2E_{tt})$; analytic bounds control the remaining terms. Finally $A'(h)=64(1-10h)/125>1/2$. Its uniform differentiated remainder makes $\partial_hS_6\ge c^3/4$ after shrinking $c_{6,\kappa}$. Integrating along the actual analytic optimizer branch proves the final-clock assertion and preserves the factor $H(c)$ in the gain remainder. No arbitrary argmax is differentiated.

**The critical drift-cap layer: source pinning preserves clock gain.** The fixed-cap result is not uniform at its lower endpoint: the free optimizer's drift exceeds $1/\sqrt5$ by $O(c)$. Now fix finite $B>1$ and let only the cap vary with the budget, retaining exact sextic degree, strict drift and every original numerical budget:

$$
\begin{aligned}
\kappa_0&=1/\sqrt5,&\kappa(c)&=\kappa_0+\beta c,&|\beta|&\le B,\\
\epsilon&=\sqrt c,&C_0&=c/y^2,&\alpha(c)&=\kappa(c)\epsilon/y,\\
K&=2+c,&H(c)&=\frac1{8192(2+c)^2},&T&=y^2H(c).
\end{aligned}
$$

Write $S_{6,\kappa}$ for the compact envelope over five coordinates with $r\le1,|s|\le\kappa(c)$; put $f(c,t,h)=M_6(c,v(t),h)$ and use the preceding free branch to define $S_{\rm free}=f(c,t_*,h)$. Any fixed cap $1/\sqrt5<\kappa<3/\sqrt5$ defines the same free branch at sufficiently small budgets. Let $\tau(\kappa)$ be the unique small solution of

$$
\begin{aligned}
s(t)&=\sum_i v_i(t)=\frac{1+12t}{\sqrt{5(1+6t^2)}},\\
s(\tau(\kappa))&=\kappa,&s'(t)&=\frac{12-6t}{\sqrt5(1+6t^2)^{3/2}},\\
t_\kappa(c,h)&=\min\{t_*(c,h),\tau(\kappa(c))\}.
\end{aligned}
$$

There is an unevaluated $0<c_B\le1/4$ such that, for $0<c<c_B$, simultaneously for all $|\beta|\le B$, $9/10\le b\le11/10$ and $0\le h\le H_*$, the complete compact maximizing set is the permutation/common-reflection orbit of $v(t_\kappa)$, with unit norm and one interior maximizing centre for each source. If $\tau<t_*$ the cap is active with positive constraint multiplier; if $\tau>t_*$ it is inactive. Equality gives the same single maximizing orbit with zero multiplier. At the exact endpoint $\kappa=\kappa_0$, we have $\tau=0<t_*$, so the optimizer has exactly equal magnitudes at every clock.

**From a feasible trial to fixed-drift slices.** The analytic centre and complete remainder bounds above still apply, but $v_6^0$ is infeasible when $\beta<0$ and cannot serve as the comparison. Use instead the unit vector $v(\min\{0,\tau\})$. Inverting the sum gives

$$
\begin{aligned}
\tau(\kappa_0+\beta c)&=\frac{\sqrt5\beta}{12}c+\frac{5\beta^2}{576}c^2+O_B(c^3),\\
(c-2c^2/5)(1-r)&+(1-10h)c^2q\le C_Bc^3.
\end{aligned}
$$

The trial has $t=O_B(c)$, $p_4=1/5+O_B(c^2)$ and value at least $1+c-c^2/5-C_Bc^3$, proving the second comparison bound. Thus again $1-r=O_B(c^2)$ and $q=O_B(c)$. The cap tends to $\kappa_0$, leaving only the twenty equal-magnitude limits with three positive and two negative coordinates or their reflections. Every maximizer concentrates uniformly into small neighbourhoods of those points.

In a positive-sum chart put $q_v=v-(s/5)\mathbf1$. Along $v+\lambda q_v$ the sum is exactly unchanged, whereas

$$
v\cdot q_v=r-s^2/5\longrightarrow24/25,\qquad
\nabla_vM_6\cdot q_v=2c(r-s^2/5)+O(c^2)>0.
$$

If $r<1$, a sufficiently small positive $\lambda$ stays feasible and improves the value, a contradiction. The norm therefore saturates exactly; this lift respects an active drift cap.

It remains to prove that the full maximizer on every fixed-sum slice has two groups of equal coordinates. Write $s_0=\kappa_0$, $v_0=v_6^0$ and $R_s=\sqrt{1-s^2/5}$. On the unit sphere at prescribed sum $s$ use the three-dimensional chart

$$
\begin{aligned}
u_0&=\frac{v_0-(s_0/5)\mathbf1}{\sqrt{24/25}},\\
v(s,w)&=(s/5)\mathbf1+R_s\frac{u_0+w}{\sqrt{1+\|w\|^2}},\\
w\cdot\mathbf1&=w\cdot u_0=0,\\
a(s)&=\frac{s+\sqrt{2/3}\sqrt{5-s^2}}5,\\
b(s)&=\frac{s-\sqrt{3/2}\sqrt{5-s^2}}5.
\end{aligned}
$$

At $w=0$ the coordinates are $(a,a,a,b,b)=v(\tau(s))$. The $w$ Hessian of the normalized peak $(M_6-1-c)/c^2$ at $c=0,s=s_0,w=0$ is $-(192/125)(1-10h)I$: the preceding sphere Hessian times $R_{s_0}^2=24/25$. Continuity keeps it uniformly negative definite on a fixed small convex ball, for nearby $s$ and sufficiently small $c$. Permutations $S_3\times S_2$ within the groups also force the tangent gradient at $w=0$ to have constant group entries $(A,A,A,B,B)$. Tangency requires $3A+2B=0$ and $3aA+2bB=0$; the determinant $6(b-a)\ne0$ forces the tangent gradient to vanish exactly. Strict concavity gives the unique slice maximizer $w=0$. Averaging coordinates without preserving norm would not prove this step.

Concentration and norm saturation place every global maximizer in these slices. Along the remaining scalar direction,

$$
f_{tt}=c^2\left[\frac{48}{5}(10h-1)+O(t)+O(c)\right]<0.
$$

There is therefore just one free stationary point $t_*$. Since $s(t)$ is strictly increasing, the cap is exactly $t\le\tau$, and its unique constrained maximizer is $t_\kappa$. Permutations and common reflection complete the classification.

**Exact activation, loss and smooth pasting.** The complete analytic branch determines activation; its leading coefficient alone cannot decide the boundary:

$$
\begin{aligned}
\kappa_{\rm crit}(c,h)&=s(t_*(c,h)),\\
\beta_{\rm crit}(c,h)&=\frac{\kappa_{\rm crit}(c,h)-\kappa_0}{c}=D(h)+O(c),\\
D(h)&=\frac{18(1+4h-20h^2)}{25\sqrt5(1-10h)},\\
\partial_h\beta_{\rm crit}&=\frac{18(14-40h+200h^2)}{25\sqrt5(1-10h)^2}+O(c)>0.
\end{aligned}
$$

Remainders are uniform with one clock derivative. If $\beta$ lies strictly between the exact values $\beta_{\rm crit}(c,0)$ and $\beta_{\rm crit}(c,H(c))$, there is one interior activation clock: the source is free before it and cap-pinned afterwards. Below the initial boundary it is pinned throughout; above the final boundary it is free throughout. Endpoint equality gives a zero multiplier. This preparation-constraint transition does not reverse the best clock.

Shrink $c_B$ so that $8c^2\le-f_{tt}\le12c^2$ between $\tau$ and $t_*$. Integrating twice from $f_t(t_*)=0$, and putting $d=[t_*-\tau]_+$, gives exact bounds including the entire inactive region, and the uniform expansion

$$
\begin{aligned}
4c^2d^2&\le S_{\rm free}-S_{6,\kappa}\le6c^2d^2,\\
S_{6,\kappa}&=S_{\rm free}-\frac{24}{5}(1-10h)
\left[L(h)-\frac{\sqrt5\beta}{12}\right]_+^2c^4+O_B(c^5).
\end{aligned}
$$

Here $[x]_+=\max\{x,0\}$. Its Lipschitz property on bounded intervals makes the expansion uniform near activation. The cap branches are $f(c,\tau(\kappa),h)$ and $f(c,t_*,h)$. At activation $f_t=0$, so both first cap derivatives vanish, but the second derivatives are

$$
\begin{aligned}
(\partial_\kappa^2 S_{6,\kappa})_{\rm active}
&=f_{tt}(c,t_*,h)\tau'(\kappa_{\rm crit})^2
=-\frac{1-10h}{3}c^2+O(c^3)<0,\\
(\partial_\kappa^2 S_{6,\kappa})_{\rm free}&=0.
\end{aligned}
$$

The envelope is consequently $C^1$ but not $C^2$ in the cap. The second-chain-rule term $f_t\tau''$ vanishes only at activation. For fixed $c,\beta$, the pinned branch has $\tau$ independent of $h$, while the free branch has $f_t=0$. Both clock derivatives equal $f_h$ at their meeting point, so the envelope is also $C^1$ in $h$. Since $t_\kappa=O_B(c)$ and $r=1$, we have $\partial_hE_h(v(t_\kappa))=10p_4(t_\kappa)-2=O_B(c^2)$. The preceding quotient recurrence gives $\partial_hR(0,v_0,h)=A'(h)$. Hence

$$
\begin{aligned}
S_{6,\kappa}&=1+c-c^2/5+A(h)c^3+O_B(c^4),\\
\partial_hS_{6,\kappa}&=\frac{64(1-10h)}{125}c^3+O_B(c^4)\ge c^3/4,\\
S_{6,\kappa}(c,H(c))-S_{6,\kappa}(c,0)
&=\frac{64H(c)-320H(c)^2}{125}c^3+O_B(H(c)c^4).
\end{aligned}
$$

This proves that the original interval still has its unique optimum at the final clock, including an activation time. Pinning loses only the fourth-order deformation benefit and preserves the cubic clock gain. At $\beta=0$ the optimizer is exactly $v_0$, and the fourth-order loss is precisely the free-versus-recentered-equal-magnitude difference computed above. The physical approximation below covers both cap families. This critical-layer result does not classify fixed caps below $\kappa_0$, the upper endpoint $3/\sqrt5$ or other degrees.


**Physical approximation and the scope of the comparison.** For every five-coordinate compact source, Cauchy–Schwarz gives raw modulus at most $1+\sqrt{5c}\le2+c$, stripped modulus at most $1+c\le2+c$ and simple tail at most $c<1/4$. The first inequality follows from $1-3c+c^2>0$ for $c\le1/4$. These are the original preparation bounds, since

$$
q(i,0)=i+\sum_i\frac{\epsilon v_i}{1-i\epsilon v_i},\qquad
q_{\rm stripped}=q-\epsilon s.
$$

Each stripped summand is $icv_i^2/(1-i\epsilon v_i)$. The canonical drift is still $-\epsilon s/y$, and the fixed-cap maximizing branch has strict cap slack. At any maximizing representative take $w=(-1,0,1,-1,1)$ and $v_d=(v(t_*)+dw)/(1+d)$. The sums of $w$ within each group vanish, so $v(t_*)\cdot w=0$, $\sum_iw_i=0$ and $\|w\|^2=4$. Hence

$$
\|v_d\|^2=\frac{1+4d^2}{(1+d)^2}<1,\qquad
\left|\sum_i(v_d)_i\right|=\frac{|\sum_i v_i(t_*)|}{1+d}<\kappa
$$

for all sufficiently small $d>0$. For the moving-cap family replace $t_*$ by $t_\kappa$ throughout the approximation; the same contraction makes even an active cap a strict drift inequality. Its five coordinates are distinct and nonzero. These actual exact sextics, with simple origin, zero canonical Gaussian coefficient and no exponential before heat, obey every original budget. They converge to the compact maximizer, giving the same physical supremum at each clock and after clock optimization. Every compact maximizer has a repeated triple and pair, so no permitted physical source attains that supremum.

Four remote roots therefore select final clock at quadratic order; five select final clock at cubic order with deformation governed by the drift cap; six select zero clock at quadratic order, each under its stated cap hypotheses. These finite-polynomial results distinguish global source optimization from individual heat response. They establish neither actual $\Xi$ simplicity nor a new independent arithmetic RH proof, and make no extension to Hecke, Dedekind or Artin GRH. The [quintic acquisition comparison](appendix-m-positive-clock-acquisition.md#sec-appm-positive-clock-acquisition) retains its own two-class budgets and radii.
