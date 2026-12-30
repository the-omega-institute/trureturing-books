# The Finite-Spacing Threshold for Waist Arc Cost

At fixed minimum gate spacing, a scalar tangent condition determines when the earlier count and angle frontier remains attainable. At a supported point $b<a$, the positive gain rate tends to $\rho_b>0$ as feasible laws in the closed budgets approach equality in the stationary bound. The gain concentrates on $B_2 R B_1$ triples with both normalized gaps tending to one. The outer increments have a negative dot product, so their interaction reduces the endpoint deficit below the affine prediction whenever their overlap is positive. This supplies the converse for arbitrary stationary laws. The two-period construction attains these supported points. At $b=a$ the limiting gain is zero, and the single-gate law approaches the supported endpoint without any forced three-gate contribution. Combining two observation lags gives the full frontier just above the threshold and the quadratic increase in the least angular rate. [The short-window budget](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)

## The threshold and the remaining supports {#sec-waist-finite-spacing-threshold}

**ARGUED.** Use the stationary signed-waist model of the short-window budget, with strictly acute nonconstant original gates, the short horizon $H$, tolerance $\delta=m(a\tau)$, and minimum spacing $\tau$. Include either real launches or guarded even-norm integer launches. Write $L$ for angular rate, $n$ for gate rate, and $u$ for the normalized deficit of the target kernel. Actual length on the horizon is $H\rho_0L$. Put
$$
P=\pi/2,\quad T=(\sqrt5-1)/2,\quad Q=\frac{6T}{6T-1},\quad k=\frac{3+T}{2T},
\qquad m(x)=u(x)-xu'(x),\qquad \rho_b=\frac{\delta-m(b\tau)}{\tau}.
$$
For $s\ge b$ the excess of the tangent, divided by $\tau$, is
$$
I_\tau(b,s)=\int_b^s \frac{(s-y)m'(\tau y)}{y}\,dy.
$$
Extend this expression by zero for $s<b$ when using it in the construction. The frozen kernel gives $m'(x)=xD_2(x)/\mathsf M$ with $\mathsf M$ its mass. The explicit second derivative is continuous for $0<x<\log2$, and $m'(x)\to\kappa=1/(2\mathsf M)>0$. [Frozen kernel derivatives](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean#L151)

For sufficiently small $\tau$ define $a_c=a_{\mathrm c}(\tau)$ by
$$
\frac{m(a_c\tau)-m(Q\tau)}{\tau}
=\min_{2<s\le13/4}\frac{I_\tau(Q,s)}{k(s-2)}.
$$
The unique minimizing lag $s_\tau$ is below three. For $a\in[Q,a_c]$ the earlier closed joint frontier is attained. For $a>a_c$ sufficiently close to $a_c$, define $b_\tau(a)$ as the unique root near $Q$ of
$$
\min_{2\le s\le13/4} E(a,b,s)=0,\qquad E(a,b,s)=I_\tau(b,s)-k(s-2)\rho_b .
$$
The earlier supports indexed by $b\in[Q,a]$ are sharp precisely for $b\in[b_\tau(a),a]$. At each of these contacts the angle at the count cap $n(b)$ is $L(b)$, with
$$
c=\frac1{2T}-1,\qquad n(b)=u'(b\tau)+c\rho_b,\qquad
L(b)=P u'(b\tau)-P\rho_b/Q .
$$
At smaller $b$ the old support value lies strictly below the feasible infimum.

## The forced third-gate term {#sec-waist-finite-spacing-third-gate}

Let $d_i=1-q_{i-1}\cdot q_i$ and $e_i=\theta_i-Pd_i$ for each successive signed vertex. Let $d,e,p$ be the rates of the $d_i$, the $e_i$, and the one-gate cosines. Then $n=d+p$ and $L=Pd+e$. The signed gain of an adjacent pair is its endpoint deficit minus its two one-gate deficits. Write $G$ for the rate of the positive parts of those gains. The angular and cosine cycle bounds give $G\le Ce$ and $G\le 2Tp$, with $C=12T/\pi$. The rate normalization uses time in the original units. Let $D_s$ be the expected deficit at lag $s\tau$, divided by $\tau$. [Cycle bounds and weighted support](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)

A half-open window with $1\le s<2$ contains at most two gates. The possible overlap for an adjacent pair with normalized time gap $h_i$ is $(s-h_i)_+$. Define the nonnegative slacks
$$
S_b=bd+(b-1)G-D_b,\qquad S_2=Ce-G,\qquad Q\le b<2 .
$$
The three-gate estimate is uniform in the spacing, the law and $b$:
$$
D_s\le s(d+G)-G-kG(s-2)+K(S_b+S_2),\qquad 2\le s\le3 .
$$
for a finite constant $K$.

To compute the overlap terms, use vertices of norm two and successive increments $J_i$. The window deficit is $\|\sum J_i\|^2/8$. The one-gate terms contribute $sd$. A pair of increments at normalized separation $h$ contributes its dot product times $(s-h)_+/4$. A three-spacing window can contain an adjacent pair or the outer increments of a consecutive triple. These formulas also apply to mixtures of trajectories. On a long interval, average the marked sums over its translated window starts and divide by the interval length. The first and last pair marginals of the triple intensities are the adjacent-pair intensity, since each omission at an end costs at most two tuples. The corresponding first and last gate marginals of the pair intensities are the gate intensity. Stationarity gives the normalized expected loss, and the omitted boundary contribution tends to zero. For each fixed spacing all intensities are finite by the count bound $n\le1/\tau$. The estimates below depend on the slacks and thus apply when this count bound diverges.

The launch sectors and the canonical sign-plane parameter $t$ are invariant along the word. The published cycle proof gives a strict uniform gap outside the sign planes. On a sign plane the paired angular slack is $C(e_i+e_{i+1})/2$ minus the positive gain. The $AB,AR,AS$ inequalities in the cycle proof have strict uniform gaps when the pair gains are positive. For a $BR$ pair the two cosines sum to $1/2$, so the angular term is at least $T/2$, and the gain is at most $w(t)=t/(t^2+t+1)$. This is strictly below $T/2$ away from $T$ on the acute $B$ range $t<T$. A zero-gain pair contributes its full angular term as slack. Consequently outside a fixed small neighborhood of $T$ in the sign planes both the angular excess and positive gains are at most a constant times $S_2$. This conclusion includes the other sectors by their strict ratio gap. [Sign-plane and other sector bounds](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-onset)

On any word of at most three gates, the excess of the endpoint deficit over the sum of one-gate deficits is bounded above by a constant times the sum of the $e_i$. To see this, classify angles at most $P/2$ as small. For small angles $e_i/\theta_i$ has a positive lower bound, with limit one at zero. For larger angles $e_i/\cos\theta_i$ has a positive lower bound, with limit $P-1$ at $P$. With at most one large angle, apply the spherical triangle inequality and the Lipschitz bound one for $1-\cos\theta$. With two or more large angles, the deficit is at most two and the deficit sum is at least two minus the sum of their cosines. This controls all contributions outside the chosen neighborhood above their one-gate terms by $O(S_2)$.

In the neighborhood of $T$ the only adjacent pairs involving a letter other than $B$ with zero paired slack at $T$ are $B_2R$ and $RB_1$. Each has positive gain $T/2$. Indeed $A$ and $S$ have positive angular excess at $T$, and the other orientations in the $BR$ class fail to reach $w(T)$ by direct substitution in the maps below. All other pairs containing a non-$B$ gate have a uniformly positive paired slack on a sufficiently small neighborhood. The rate of such pairs, and the rate of triples containing one of them, are therefore $O(S_2)$ by the two pair marginals. For a triple with both pairs allowed and an $R$ in the middle, the word is $B_2RB_1$.

At the sharp parameter use $v=(T,1,-1-T)$ of norm two and the maps
$$
R(x,y,z)=(x,-y,z),\qquad B_1(x,y,z)=(-y,-z,x),\qquad B_2(x,y,z)=(z,-x,-y).
$$
For a word $h_1h_2h_3$ compose the next relative map on the right of the current frame. The outer dot products follow by applying these maps to $v$ and using $T^2=1-T$:

| Triple | Outer dot product |
| --- | ---: |
| $B_2 R B_1$ | $-6-2T$ |
| $B_1 B_2 R,\ R B_1 B_2$ | $-2T$ |
| $B_2 B_2 R,\ R B_1 B_1$ | $-2-4T$ |
| $B_iB_iB_i$ | $-4$ |
| $B_iB_iB_{3-i},\ B_iB_{3-i}B_{3-i}$ | $4$ |
| $B_iB_{3-i}B_i$ | $8$ |

For example $B_2 R B_1$ flips the last coordinate. Its deficit is $1+T/2$, and subtracting the one-gate sum $5/2$ and the two positive gains of total $T$ gives $-(3+T)/2$. The negative adjacent $B$-only dot products have magnitudes four for repeated orientations and eight for opposite ones. Each positive outer term from a $B$-only triple is at most the mean of its two adjacent magnitudes times the outer overlap. Since this overlap is at most each adjacent overlap, charge half to each adjacent magnitude. The pair marginals allow at most two such charges per pair. The strictly negative products and the strict mean comparison of the mixed nonalternating triples persist near $T$. The alternating comparison is an identity at nearby launches because $B_1$ and $B_2$ are inverses. For triples with $R$ at an end and both adjacent pairs allowed, the outer dot products are negative throughout a sufficiently small neighborhood.

The outer coefficient of a central $B_2 R B_1$ triple differs from $-(3+T)/2$ by $O(T-t)$, and its adjacent gains sum to $T+O(T-t)$. Each of its two paired slacks is at least $T/2-w(t)$, a positive multiple of $T-t$ near $T$ since $w'(T)>0$. Each good positive pair belongs to a central triple unless the other pair adjacent to its $R$ has already been charged to $S_2$. Thus $T$ times the central triple rate is $G+O(S_2)$. For either adjacent gap in these triples the phase slack at $b$ is its positive gain times $\min(h_i-1,b-1)$. The gains are bounded away from zero. After clipping the gaps at three, $h_i-1\le 2\min(h_i-1,b-1)/(b-1)$, uniformly for $b\ge Q$. Hence replacing the outer overlap by $s-2$ costs $O(S_b)$ in the rate. The adjacent positive terms contribute at most $(s-1)G$. Together with the one-gate sum, the outer correction is $-kG(s-2)$ up to the two slack errors, proving the estimate.

## Necessity and recovery at each contact {#sec-waist-finite-spacing-supports}

For $b\in[Q,a]$ set $\lambda=P(b/Q-1)/(1+cb)$ and $C_\lambda^{-1}=C^{-1}+\lambda/(2T)$. The support inequality at lag $b\tau$ follows from the two nonnegative expressions
$$
S_b=bd+(b-1)G-D_b,\qquad E_\lambda=e+\lambda p-G/C_\lambda .
$$
Writing $S(b)=(P+\lambda)[u(b\tau)-\delta]/(b\tau)$, the identity $b/[(P+\lambda)C_\lambda]=b-1$ gives
$$
S_b+\frac b{P+\lambda}E_\lambda
\le \frac b{P+\lambda}\{L+\lambda n-S(b)\}.
$$
Also $S_2\le CE_\lambda$. If a sequence approaches equality, its rates have a convergent subsequence by $n\le1/\tau$, and the slacks vanish. On $[1,2)$, the affine upper bound $s(d+G)-G$ then touches $[u(s\tau)-\delta]/\tau$ at the interior point $b$. Equality of slopes gives $d+G=u'(b\tau)$ and $G=\rho_b$. The three-gate estimate requires $E(a,b,s)\ge0$ for $2<s\le3$. For positive $\lambda$, the two nonnegative terms $e-G/C$ and $\lambda(p-G/(2T))$ both vanish, so the limiting rates are uniquely $n(b),L(b)$.

The quotient $I_\tau(Q,s)/(s-2)$ diverges at two. Its derivative numerator is $(s-2)\partial_s I_\tau(Q,s)-I_\tau(Q,s)$, increasing strictly for $s>2$. Its zero tends to $s_\dagger$, the unique root of $s-Q=2\log(s/Q)$ above two. This follows from uniform cusp convergence on fixed intervals around that root. In particular $2.799871<s_\dagger<2.799872$ and $s_\tau<3$ for small $\tau$. The definition of $a_c$ has a unique solution near $A_\dagger=Q+T(s_\dagger-Q)/(3+T)$ since $m'$ is positive. At $(a_c,Q)$ the early margin $E$ has a unique zero minimum at $s_\tau$. It is strictly convex in $s$, with $E_{ss}=m'(\tau s)/s$, so its minimum remains interior below three nearby. Let
$$
B=k(s_\tau-2)-(s_\tau/Q-1)>0,\qquad M_Q=m'(Q\tau),\qquad M_c=m'(a_c\tau),\qquad
\gamma_\tau=\frac{k(s_\tau-2)M_c}{BM_Q}.
$$
At the minimizer the derivatives of the minimum in $a,b$ at $(a_c,Q)$ are $-k(s_\tau-2)M_c$ and $BM_Q$. The implicit function theorem gives the cutoff $b_\tau(a_c)=Q$ and $b_\tau'(a_c)=\gamma_\tau>0$. Below that cutoff the negative minimum occurs at a lag below three, so the necessary condition excludes the support.

For $2\le s\le23/2$, the quotient $I_\tau(b,s)/\rho_b$ increases with $b\in[Q,a)$ near the critical range of $a$. The sign of its derivative is that of $I_\tau(b,s)-(s/b-1)\rho_b$. By uniform cusp convergence it is positive, using $J_b(s)\ge(s/b-1)(2sb/(s+b)-b)$ and $2sb/(s+b)-a\ge4Q/(2+Q)-a>0$, where $J_b(s)=s\log(s/b)-s+b$. Thus the strictly positive early margin extends from $b>b_\tau(a)$ near the cutoff to all larger $b<a$. When $Q\le a<a_c$, decreasing $a$ only decreases $\rho_b$, and the early margin is already strict at $b=Q$ when $a>Q$.

Use the same guarded six-gate word and the two periods with weights $71/200,129/200$. Write $K(s)$ for the resulting scaled phase deficit, $\mathcal L(s)=(S+G_{\rm cyc})s-G_{\rm cyc}$ for its affine comparison, and $q$ for the strict launch's contact tending to $b$. Put $\beta=\rho_q/G_{\rm cyc}$, with $G_{\rm cyc}$ the positive gains per period, and set
$$
F(s)=\big(\mathcal L(s)-I_\tau(q,s)/\beta\big)_+,\qquad
v(x)=u(x)-\beta\tau F(x/\tau).
$$
Before two, the phase comparison is exact as in the earlier recovery. From two through $13/4$, the limiting difference $\mathcal L_*-K_*$ is $(3+T)(s-2)$, so the positive margin gives $F\le K$ even for nearby strict launches. The later rational tangent comparison has strict slack at $(A_\dagger,Q,0)$ on $[13/4,23/2]$, and the quotient monotonicity retains it for larger $b$. At the cutoff, $I_\tau(q,s)/\beta$ also has greater slope than the affine comparison. One can use the lower slope bound tending to $2T\log((23/2)/A_\dagger)/(A_\dagger-Q)>5+2T$ as $q$ varies above $Q$. Convexity then gives $F=0$ beyond the cutoff. The strict late inequality $\beta\tau\sup K<2\delta$ persists from the published phase maximum since $\rho_b\le\rho_Q$. [Two-period phase table and width law](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget)

Before $q\tau$, $v=u-\beta\tau\mathcal L_+$ is concave, and afterward it is the minimum of $u$ and its tangent at $q\tau$ minus $\beta\tau\mathcal L$. The derivatives agree at contact. The uniformly bounded derivative perturbation near zero preserves increase for small $\tau$. The tangent of $v$ there has intercept $\delta$. The width deficit $V$ is the line of its tangent slope up to contact and $v-\delta$ afterward. The width law fits in the probability budget since $4u(H)<1$ and the periodic masses sum to $O(\tau)$. Before contact $0\le v-V\le\delta$ and $0\le K-F\le G_{\rm cyc}$. Thus the signed error $v-V-\beta\tau(K-F)$ lies between $-\delta$ and $\delta$. After contact use $v-V=\delta$ and $\beta\tau\sup K<2\delta$ for the same bounds. The widths are at least $q\tau>\tau$, and all periodic spacings obey the minimum. The width and gate charges converge to $n(b),L(b)$ as the one-gate deficit tends to one and the strict six-gate launch tends to the sharp limit. The single-gate law gives $b=a$. Continuity gives the cutoff point and the endpoint $a=a_c,b=Q$ in the closed upper budgets.

At each recovered point all smaller angles at count cap $n(b)$ violate its support. Therefore the last count on the recovered curve is $n(b_\tau(a))$, and
$$
j_\tau(Q)-j_\tau(b_\tau(a))=M_Q(1/Q+c)\gamma_\tau(a-a_c)+o(a-a_c).
$$
This is the derivative of $j_\tau$ in its lower integration limit, using $b_\tau'(a_c)=\gamma_\tau$.

## The full frontier just above the threshold {#sec-waist-finite-spacing-supercritical}

For sufficiently small positive $a-a_c$, the recovered cutoff point also gives the minimum angle at every larger count cap. To prove this, fix $b=b_\tau(a)$ and let $s\in(2,3)$ minimize $E(a,b,\cdot)$. Thus $I_\tau(b,s)=k(s-2)\rho_b$. For $0\le\lambda\le\lambda(b)$ put
$$
H_\lambda=\frac{C_\lambda^{-1}}{P+\lambda},\qquad
\alpha_\lambda=b-1-bH_\lambda,\qquad
B_\lambda=k(s-2)-(s-1)+sH_\lambda,\qquad w=\alpha_\lambda/B_\lambda .
$$
The derivative of $H_\lambda$ is $[P/(2T)-1/C]/(P+\lambda)^2>0$. Since $H_0=1-1/Q$ and $bH_{\lambda(b)}=b-1$, we have $0\le\alpha_\lambda\le b/Q-1$ and $B_\lambda\ge B_0$. The positive limit $B_0\to k(s_\dagger-2)-(s_\dagger/Q-1)$ bounds $B_\lambda$ away from zero near the threshold. In particular $w$ tends to zero uniformly in these prices as $\tau$ and $a-a_c$ tend to zero. It also tends to zero at each fixed sufficiently small $\tau$ as $a\downarrow a_c$.

Write $W=L+\lambda n$. Substitute $d=W/(P+\lambda)-H_\lambda G-E_\lambda/(P+\lambda)$ into the two window bounds and use $S_2\le CE_\lambda$:
$$
\begin{aligned}
D_b&=\frac{bW}{P+\lambda}+\alpha_\lambda G-S_b-\frac{bE_\lambda}{P+\lambda},\\
D_s&\le\frac{sW}{P+\lambda}-B_\lambda G+KS_b+
\left(KC-\frac{s}{P+\lambda}\right)E_\lambda .
\end{aligned}
$$
Adding the first expression to $w$ times the second eliminates $G$. The slack coefficients are $-1+wK$ and $-(b+ws)/(P+\lambda)+wKC$. Both are nonpositive sufficiently close to the threshold. With $f(y)=[u(y\tau)-\delta]/\tau$, the lower tolerances at $b$ and $s$ give
$$
W\ge(P+\lambda)\frac{f(b)+wf(s)}{b+ws}.
$$
For $d_b=u'(b\tau)-\rho_b$ and $G_b=\rho_b$, the two tangent identities give $f(b)=bd_b+(b-1)G_b$ and $f(s)=sd_b+[(s-1)-k(s-2)]G_b$. Since $L(b)=Pd_b+G_b/C$ and $n(b)=d_b+G_b/(2T)$, the same cancellation makes the right side exactly $L(b)+\lambda n(b)$. The cutoff point minimizes each price from zero through $\lambda(b)$. In particular every count cap above $n(b)$ has minimal angle $L(b)$.

On the remaining curve, $n(b')$ decreases strictly on $[b,a]$ since its derivative is $-m'(b'\tau)(1/b'+c)<0$. Every law has $n\ge r_\delta$ by counting gates at lag $a\tau$, and $n(a)=r_\delta$. Together with the recovered supports on $[b,a]$ and upward closure of the two budgets, this gives the entire closed region just above the threshold.

## The quadratic angular excess {#sec-waist-finite-spacing-quadratic}

With $L_0=P[u(Q\tau)-\delta]/(Q\tau)$, the exact unrestricted angular infimum just above the threshold satisfies
$$
L_{\min}(\tau,a)-L_0=P\int_Q^{b_\tau(a)}m'(y\tau)(1/Q-1/y)\,dy .
$$
This is the difference between $L(b_\tau(a))$ and the old support. At fixed sufficiently small $\tau$, for $h=a-a_c\downarrow0$,
$$
L_{\min}(\tau,a)-L_0=\frac{PM_Q\gamma_\tau^2}{2Q^2}h^2+o(h^2).
$$
Indeed $b_\tau(a)-Q=\gamma_\tau h+o(h)$, and the integrand has zero value and derivative $M_Q/Q^2$ at $Q$.

In the joint limit $\tau,h\downarrow0$ the scaled excess tends to $P\kappa\gamma_\infty^2/(2Q^2)\simeq1.366220779\,\kappa$, where $\gamma_\infty=k(s_\dagger-2)/[k(s_\dagger-2)-(s_\dagger/Q-1)]$. To verify the joint limit, take any fixed $\gamma>\gamma_\infty$ and $b=Q+\gamma h$. The reference early margin at $(a_c,Q)$ tends uniformly to a function with sole zero at $s_\dagger$. The directional derivative along $(1,\gamma)$ is eventually positive on a fixed neighborhood of that zero, by uniform convergence of $m'(\tau y)$ to $\kappa$. Outside the neighborhood the limiting margin is strictly positive. This gives $b_\tau(a)\le Q+\gamma h$ for small $\tau,h$. For any $0<\gamma<\gamma_\infty$, evaluating at $s_\tau$ gives a negative margin after the same displacement and hence $b_\tau(a)>Q+\gamma h$. Thus $(b_\tau(a)-Q)/h\to\gamma_\infty$. Uniform convergence of the curvature in the cost integral gives the stated coefficient.

As $\tau\to0$ and $a\to a_0>A_\dagger$ with $a_0$ finite, the excess of the feasible angular infimum over the unweighted support value has a strictly positive lower limit. Suppose instead that $\Delta=L-L_0\to0$. At lag $\tau$ the one-gate bound gives $d\ge[u(\tau)-\delta]/\tau$, so $e=L-Pd$ stays bounded by the cusp estimate and $G\le Ce$ stays bounded. Both slacks at $Q$ vanish. Along a subsequence with $G\to G_0$, subtract $sL_0/P$ from the short-lag inequalities. The target lower bound tends to $\kappa[s\log(Q/s)+a_0(s/Q-1)]$, and the affine upper bound tends to $G_0(s/Q-1)$. Equality of slopes at their interior contact $Q$ gives $G_0=\kappa(a_0-Q)$. The three-gate bound at $s_\tau$ then requires
$$
B(\rho_Q-G)\ge k(s_\tau-2)(\rho_Q-\rho_c)-O(\Delta),
\qquad \rho_c=\frac{m(a_c\tau)-m(Q\tau)}{\tau}.
$$
In fact substituting $d=L/P-(G+S_2)/(PC)$ gives coefficient $-B$ for $G$, and the slacks are bounded by a constant times $\Delta$. The left side tends to zero while the right side tends to $k(s_\dagger-2)\kappa(a_0-A_\dagger)>0$. The excess tends to zero in the joint limit $\tau\to0$ and $a\to A_\dagger$. For any fixed $Q<a'<A_\dagger$ the support is attained at the stricter tolerance $m(a'\tau)$ for small $\tau$. The difference of its supporting value from $L_0$ tends to $P\kappa(A_\dagger-a')/Q$, which decreases to zero as $a'\uparrow A_\dagger$.

## The shift for the frozen RH kernel {#sec-waist-finite-spacing-rh-shift}

The frozen kernel also gives $m'(x)=\kappa+r x+o(x)$ with $r=(\mathsf M-7)/(4\mathsf M)<0$. This is the finite part of the kernel curvature after subtracting $1/(2x)$. Hence
$$
a_c=A_\dagger-\sigma\tau+o(\tau),\qquad
\sigma=-\frac{r}{2\kappa}
\left[
\frac{(s_\dagger-Q)^2}{k(s_\dagger-2)}-(A_\dagger^2-Q^2)
\right]>0 .
$$
Indeed, $I_\tau(Q,s)=\kappa J_Q(s)+r\tau(s-Q)^2/2+o(\tau)$ uniformly near $s_\dagger$. Evaluating the minimum at $s_\dagger$ from above and at its actual minimizer from below gives the first-order coefficient of the minimum. On the left side of the threshold equation the expansion is $\kappa(a_c-Q)+r\tau(a_c^2-Q^2)/2+o(\tau)$. The bracket lies between $0.14$ and $0.15$ by the bounds on $T,Q,s_\dagger$, and $\mathsf M<1$. [Frozen curvature remainder](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L166)

At the nominal ratio $a=A_\dagger$ the joint-limit formula therefore yields the positive leading angular excess $P\kappa\gamma_\infty^2\sigma^2\tau^2/(2Q^2)$. This expresses the finite-spacing dependence through the curvature of the same frozen spectral kernel used in the stationary model.

## The count–angle frontier under a gain cap {#sec-waist-finite-spacing-gain-cap}

**ARGUED.** Just above the threshold, how does a cap on positive adjacent-pair gain change the least angular rate? As the cap falls from $\rho_b$ to zero, the angular optimum moves along the supported curve from the cutoff $b$ to the single-gate endpoint $a$. The remaining part of the curve determines the cost at every nonnegative gate price. We will also recover each boundary point by a sequence of single periodic paths.

Use the [finite-spacing model](#sec-waist-finite-spacing-threshold) with $\tau>0$ and $h=a-a_c(\tau)>0$ sufficiently small that $1<Q<b=b_\tau(a)<a<2$. Keep $\delta=m(a\tau)$. Both real and guarded even-norm integer launches are allowed. For $g\ge0$ take the infimum over stationary laws satisfying the tolerance, spacing and gain cap. Write

$$
W_\lambda=L+\lambda n,\qquad \Phi_\lambda(g)=\inf_{G\le g}W_\lambda,\qquad
\lambda(z)=\frac{P(z/Q-1)}{1+cz},\qquad \lambda_*=\lambda(b).
$$

Since $\rho'_z=-m'(z\tau)<0$ and $\rho_a=0$, the cap determines a unique contact $v$. Write the contact and the rates along the curve as

$$
\rho_v=\bar g=\min\{g,\rho_b\},\quad v\in[b,a],\qquad
n(z)=u'(z\tau)+c\rho_z,\quad L(z)=Pu'(z\tau)-P\rho_z/Q .
$$

At fixed $g$ take the closure of the upper budgets $(N,U)$ for which such a law has $n\le N$ and $L\le U$. The least count budget is $n(a)$ and the least angular budget at count budget $N$ is

$$
U_g(N)=
\begin{cases}
 L(z), & n(a)\le N\le n(v),\quad n(z)=N,\quad v\le z\le a,\\
 L(v), & N\ge n(v).
\end{cases}
$$

For every nonnegative gate price,

$$
\Phi_\lambda(g)=L(z_\lambda)+\lambda n(z_\lambda),\qquad
z_\lambda=\min\!\left\{a,\max\!\left\{v,\frac{P+\lambda}{P/Q-\lambda c}\right\}\right\},
\qquad \lambda\ge0 .
$$

In particular, throughout the price interval supported by the cutoff,

$$
\Phi_\lambda(g)=(P+\lambda)u'(v\tau)-(P/Q-\lambda c)\bar g,
\qquad 0\le\lambda\le\lambda_* .
$$

**Lower bound from the cap.** First take $0\le\lambda\le\lambda_*$ and $g\le\rho_b$. Use $f,H_\lambda,E_\lambda$ from the [two-lag proof](#sec-waist-finite-spacing-supercritical) and put $\alpha_\lambda(y)=y(1-H_\lambda)-1$. Since $E_\lambda\ge0$, the [two-gate overlap formula](#sec-waist-finite-spacing-third-gate) at lag $v\tau$ gives

$$
f(v)\le D_v\le vd+(v-1)G
=\frac{v(W_\lambda-E_\lambda)}{P+\lambda}+\alpha_\lambda(v)G
\le\frac{vW_\lambda}{P+\lambda}+\alpha_\lambda(v)g .
$$

The last step uses monotonicity of $H_\lambda$ and $H_{\lambda_*}=1-1/b$, so $\alpha_\lambda(v)\ge v/b-1\ge0$. Substitute $f(v)=vu'(v\tau)-g$ and $(P+\lambda)(1-H_\lambda)=P/Q-\lambda c$ to obtain the asserted lower bound. For $g>\rho_b$ we have $v=b$ and the [unconstrained cutoff bound](#sec-waist-finite-spacing-supercritical) applies directly.

**Recovery within the cap.** For each $z\in[v,a)$ first fix $z'\in(z,a)$. The [contact construction](#sec-waist-finite-spacing-supports) gives feasible laws whose rates tend jointly to $n(z'),L(z')$. They approach equality at price $\lambda(z')$, so $S_{z'}$ and $E_{\lambda(z')}$ tend to zero. At fixed $\tau$ the count bound $n\le1/\tau$ bounds all rates. For every subsequential limit of $d,G$, the affine majorant $y(d+G)-G$ therefore touches $f(y)$ at $z'\in(1,2)$. Matching slope and value gives $d+G=u'(z'\tau)$ and $G=\rho_{z'}$. Thus the whole sequence of gain rates converges to $\rho_{z'}<\rho_z$. As $z'\downarrow z$, choose laws far enough along each sequence that all three rate errors tend to zero and every law satisfies $G\le\rho_z\le g$.

At $z=a$ the single-gate law reverses its last step at every change. Each adjacent pair has zero endpoint deficit and signed gain equal to the negative sum of its two one-gate deficits. Hence $G=0$ for every strict launch while the two rates approach $n(a),L(a)$. This proves the formula on the cutoff price interval. At zero cap the first segment of the boundary reduces to one point, with cost $(P+\lambda)u'(a\tau)$ for every $\lambda\ge0$.

**From budgets to arbitrary prices.** Counting at lag $a\tau$ requires $N\ge n(a)$. Since $c>-1/2$ and $z<2$, we have $n'(z)=-m'(z\tau)(1/z+c)<0$, giving uniqueness on the first segment. The [original support](#sec-waist-finite-spacing-supports) gives $U+\lambda(z)N\ge L(z)+\lambda(z)n(z)$ on upper budgets and their limits because the price is nonnegative. At $N=n(z)$ this yields $U\ge L(z)$. For $N\ge n(v)$ the zero-price bound gives $U\ge L(v)$. The preceding recovery and upward closure give equality on both segments.

The cost is continuous and nondecreasing in both budgets, so its minimum on the closed region equals its infimum over feasible laws. The horizontal segment has a minimum at $N=n(v)$. On the curve,

$$
\frac{d}{dz}\{L(z)+\lambda n(z)\}
=m'(z\tau)\left(P/Q-\lambda c-\frac{P+\lambda}{z}\right).
$$

Since $c<0$, the bracket changes from negative to positive at $(P+\lambda)/(P/Q-\lambda c)$. Restricting this point to $[v,a]$ gives $z_\lambda$. In particular a cap $g\ge\rho_b$ costs nothing at any nonnegative price.

## Cost near the cutoff and critical scaling {#sec-waist-finite-spacing-gain-scaling}

For the cost expansion and gain estimates take $0\le\lambda\le\lambda_*$. Write $W_b=L(b)+\lambda n(b)$ for the unconstrained infimum. Reduce the cap from $\rho_b$ by $r\in[0,\rho_b]$, writing $v(t)$ for the contact after a reduction $t$. The [cap formula](#sec-waist-finite-spacing-gain-cap) gives

$$
\begin{aligned}
t&=\rho_b-\rho_{v(t)}=\int_b^{v(t)}m'(\tau y)\,dy,\\
\Phi_\lambda(\rho_b-r)-W_b
&=(P+\lambda)\int_0^r\left(1-H_\lambda-\frac1{v(t)}\right)dt .
\end{aligned}
$$

Indeed $\tau u''(y\tau)=-m'(y\tau)/y$, so changing variables by $dt=m'(y\tau)\,dy$ cancels the factor $m'$ in the cost derivative along the curve. At fixed parameters, continuity and positivity of $m'$ at $b\tau$ give $v(t)=b+t/m'(b\tau)+o(t)$. Thus as $r\downarrow0$,

$$
\Phi_\lambda(\rho_b-r)-W_b
=(P+\lambda)\left(\frac{\alpha_\lambda(b)}b\,r+
\frac{r^2}{2b^2m'(b\tau)}+o(r^2)\right).
$$

The formula for $H_\lambda$ and the identity $H_{\lambda_*}=1-1/b$ yield

$$
\begin{aligned}
\alpha_\lambda(b)
&=\frac{b\bigl(P/(2T)-1/C\bigr)(\lambda_*-\lambda)}
{(P+\lambda_*)(P+\lambda)}
=(b/Q-1)\left(1-\frac{\lambda}{\lambda_*}\right)\frac P{P+\lambda},\\
1-H_\lambda-\frac1{v(t)}
&=\frac{\alpha_\lambda(b)}b+\frac{v(t)-b}{b\,v(t)} .
\end{aligned}
$$

The cusp limit $m'(x)\to\kappa>0$ bounds $m'$ above and away from zero uniformly on the contact interval. Hence $v(t)-b$ lies between fixed positive multiples of $t$. Integration bounds the cost increase between fixed positive multiples of $\alpha_\lambda(b)r+r^2$ over the full range. The leading term is linear below $\lambda_*$ and quadratic at $\lambda_*$, with quadratic coefficient $(P+\lambda_*)/[2b^2m'(b\tau)]$.

For $0<g<\rho_b$, using $dv/dg=-1/m'(v\tau)$ gives

$$
\Phi_\lambda'(g)=-(P+\lambda)\frac{\alpha_\lambda(v)}v,\qquad
\Phi_\lambda''(g)=\frac{P+\lambda}{v^2m'(v\tau)}>0 .
$$

The function is constant to the right of $g=\rho_b$. Its left derivative there is strictly negative for $\lambda<\lambda_*$. At $\lambda=\lambda_*$ both first derivatives vanish, while the one-sided second derivatives are positive on the left and zero on the right.

**Limit at the shifted critical ratio.** Let $a=A_\dagger+\nu\tau+o(\tau)$ for fixed $\nu>-\sigma$. The [frozen kernel shift](#sec-waist-finite-spacing-rh-shift) and the [joint cutoff limit](#sec-waist-finite-spacing-quadratic) give

$$
h=(\nu+\sigma)\tau+o(\tau),\qquad
b=Q+\beta\tau+o(\tau),\qquad \beta=\gamma_\infty(\nu+\sigma)>0 .
$$

If $\lambda/\lambda_*\to\ell\in[0,1]$ and $r/\tau\to R\ge0$, then

$$
\begin{aligned}
\lim_{\tau\downarrow0}\frac{\Phi_\lambda(\rho_b-r)-W_b}{\tau^2}
&=\frac{P}{Q^2}\left((1-\ell)\beta R+\frac{R^2}{2\kappa}\right),\\
n(b)-n(v(r))&=(1/Q+c)R\tau+o(\tau).
\end{aligned}
$$

Uniform cusp convergence in the integral defining $v(t)$ gives $v(t)-b=t(1/\kappa+o(1))$ uniformly for $0\le t\le r$. Use $\lambda_*=O(\tau)$ and the exact formula for $\alpha_\lambda(b)$ in the split integrand. After multiplication by $P+\lambda$ its terms are $P(1-\ell)\beta\tau/Q^2+o(\tau)$ and $t(P/(\kappa Q^2)+o(1))$. Integration gives the first formula, including $R=0$. Integrating $1/v(t)+c$ from zero to $r$ gives the second. Since $1/Q+c>0$, the count reduction also specifies this scale, including at the nominal ratio $\nu=0$.

## Gain and timing near the optimum {#sec-waist-finite-spacing-gain-stability}

For $0\le\lambda\le\lambda_*$ and any feasible stationary law let $\varepsilon=W_\lambda-W_b\ge0$. There is a constant $A$ uniform in small $\tau,h$ and in this price interval such that

$$
(\rho_b-G)_+\le\frac{A\varepsilon}{\alpha_\lambda(b)+\sqrt{\varepsilon}},
\qquad (G-\rho_b)_+\le A\varepsilon .
$$

Interpret the first right side as zero at $\varepsilon=0$. If $G<\rho_b$, set $g=G$ and $r=\rho_b-G$. The [cost lower bound](#sec-waist-finite-spacing-gain-scaling) gives $r\le C_1\sqrt{\varepsilon}$ and $\alpha_\lambda(b)r\le C_2\varepsilon$. Multiply the former by $\sqrt{\varepsilon}$ and add the latter. This proves the first estimate. Conversely, for each $0<r\le\rho_b$, recovery within the cap gives gain tending to $\rho_b-r$ and excess cost tending to a quantity comparable to $\alpha_\lambda(b)r+r^2$. The right side of the first estimate is then comparable to $r$, so the order is sharp uniformly over this price range.

For the other side take the longer normalized lag $s\in(2,3)$ in the [two-lag cutoff estimates](#sec-waist-finite-spacing-supercritical). Subtract the contact values $f(b),f(s)$ and use $S_2\le CE_\lambda$ to obtain

$$
\begin{aligned}
0&\le \frac{b\varepsilon}{P+\lambda}+\alpha_\lambda(b)(G-\rho_b)
-S_b-\frac{bE_\lambda}{P+\lambda},\\
0&\le \frac{s\varepsilon}{P+\lambda}-B_\lambda(G-\rho_b)
+KS_b+\left(KC-\frac{s}{P+\lambda}\right)E_\lambda,\\
B_\lambda&=k(s-2)-(s-1)+sH_\lambda .
\end{aligned}
$$

Here $B_\lambda$ has a uniform positive lower bound. Add the second inequality with weight $w=\alpha_\lambda(b)/B_\lambda$ to the first to cancel the gain difference. Since $w$ tends uniformly to zero, the coefficients $-1+wK$ and $-(b+ws)/(P+\lambda)+wKC$ of $S_b,E_\lambda$ are bounded above by a fixed negative number. Both slacks are nonnegative, so $S_b+E_\lambda\le A_1\varepsilon$. Substitution in the second inequality gives $G-\rho_b\le A_2\varepsilon$, including at $\varepsilon=0$.

Let $\mu$ be the stationary intensity of adjacent pairs marked by normalized gap $y\ge1$ and signed gain $q$. By the [overlap formula](#sec-waist-finite-spacing-third-gate),

$$
D_b=bd+\int(b-y)_+q\,d\mu,\qquad G=\int q_+\,d\mu .
$$

Thus a positive pair contributes $q_+\min\{y-1,b-1\}$ to $S_b$, and a negative pair contributes a nonnegative amount. For every $\xi>0$,

$$
\int_{y\ge1+\xi}q_+\,d\mu
\le\frac{A_1\varepsilon}{\min\{\xi,b-1\}} .
$$

As $\tau,h\downarrow0$, $\rho_b\to\kappa(A_\dagger-Q)>0$. The first estimate therefore bounds $G$ away from zero for sufficiently small excess cost. Dividing by $G$ gives the same order of upper bound for the fraction of positive gain carried by gaps of at least $(1+\xi)\tau$.

## Prescribed gain and gain floors for stationary laws {#sec-waist-finite-spacing-prescribed-gain}

For ordinary stationary laws we may choose a law for the entire trajectory at the outset. Such mixtures preserve stationarity and spacing. The expected deficit at each lag and the rates $G,n,L$ are affine in the weights. For $0\le\lambda\le\lambda_*$ write

$$
\Psi_\lambda(g)=\inf_{G=g} W_\lambda,\qquad
\delta_c=m(a_c\tau),\qquad \rho_c=\frac{\delta_c-m(Q\tau)}{\tau}.
$$

For sufficiently small $\tau,h>0$ we have $\rho_c>\rho_b$ and the following bounds with uniform positive constants $A_-,A_+$.

$$
\begin{aligned}
\Psi_\lambda(g)&=\Phi_\lambda(g) &&(0\le g\le\rho_b),\\
A_-(g-\rho_b)&\le \inf_{G\ge g}W_\lambda-W_b
\le\Psi_\lambda(g)-W_b\le A_+(g-\rho_b) &&(\rho_b<g\le\rho_c).
\end{aligned}
$$

**Critical contact.** At the tighter tolerance $\delta_c<\delta$, [critical recovery](#sec-waist-finite-spacing-supports) gives feasible laws with rates tending to $n_c=u'(Q\tau)+c\rho_c$ and $L_c=Pu'(Q\tau)-P\rho_c/Q$. The support equality condition at $Q$ forces gain to tend to $\rho_c$. The price here is zero and tangency of the affine majorant suffices to determine the gain. These laws remain feasible at the current tolerance.

By the [joint cutoff limit](#sec-waist-finite-spacing-quadratic), $(b-Q)/h\to\gamma_\infty>1$. Uniform cusp convergence as $\tau,h\downarrow0$ gives

$$
\begin{aligned}
\rho_c-\rho_b
&=\int_Q^b m'(\tau y)\,dy-\int_{a_c}^a m'(\tau y)\,dy
=\kappa(\gamma_\infty-1)h+o(h),\\
u'(Q\tau)-u'(b\tau)
&=\int_Q^b \frac{m'(\tau y)}y\,dy
=\frac{\kappa\gamma_\infty}{Q}h+o(h).
\end{aligned}
$$

In particular $\rho_c-\rho_b>0$. Substitution gives $L_c-L(b)=P\kappa h/Q+o(h)$ and $n_c-n(b)=O(h)$. Since $\lambda_*=O(h)$, uniformly over the stated prices,

$$
\frac{L_c+\lambda n_c-W_b}{\rho_c-\rho_b}
\longrightarrow\frac{P}{Q(\gamma_\infty-1)} .
$$

**Prescribed gain.** For $0<g<\rho_b$ take contacts tending to $v$ from both sides. Strict decrease of $\rho_z$ lets us select [recovery laws](#sec-waist-finite-spacing-gain-cap) with gains straddling $g$ and both costs tending to $\Phi_\lambda(g)$. Mix to gain exactly $g$ and use $\Psi_\lambda(g)\ge\Phi_\lambda(g)$ for equality. At $g=\rho_b$ mix laws approaching $\rho_b$ from below with a fixed critical approximant of gain strictly above $\rho_b$. Its weight tends to zero. At $g=0$ use the single-gate laws directly.

For $\rho_b<g<\rho_c$ use sequences approaching the cutoff and the critical contact. Eventually their gains satisfy $G_-<g<G_+$. Give the latter law weight $(g-G_-)/(G_+-G_-)$ to obtain gain exactly $g$. Passing to the limit gives

$$
\Psi_\lambda(g)-W_b
\le (g-\rho_b)\frac{L_c+\lambda n_c-W_b}{\rho_c-\rho_b}.
$$

The slope limit gives the uniform upper bound. [Gain stability](#sec-waist-finite-spacing-gain-stability) gives $W_\lambda-W_b\ge(g-\rho_b)/A$ for every law with $G\ge g$.

**Upper endpoint.** To enforce equality at $g=\rho_c$, fix a legal strict six-gate cycle with total positive pair gain $G_{\rm cyc}>0$. In the [six-gate word](#sec-waist-finite-spacing-supports) each of the two $R$ steps lies between $B_2$ and $B_1$. The [four positive pairs](#sec-waist-finite-spacing-third-gate) thus have gains tending to $T/2$ each. The other two pairs are reversals, so $G_{\rm cyc}\to2T$. Set every gap to $\tau$ and use uniform initial phase. For small $\tau$ the rate $G_{\rm cyc}/(6\tau)$ exceeds the bounded $\rho_c$. Both deficit and target lie in $[0,2]$, so the error is at most two. Mix this cycle with a critical approximant, giving the cycle weight $\eta=(\delta-\delta_c)/4$. The error is at most

$$
(1-\eta)\delta_c+2\eta\le\delta_c+(\delta-\delta_c)/2<\delta .
$$

At fixed $\tau,h$ the gain of these mixtures tends to $(1-\eta)\rho_c+\eta G_{\rm cyc}/(6\tau)>\rho_c$. Fix one such law above $\rho_c$ and a cutoff approximant below $\rho_c$. Correct each critical approximant to gain $\rho_c$ by mixing with the fixed law on the opposite side, using zero weight if equality already holds. The correction weight tends to zero because the gain error vanishes and both fixed gains are a positive distance from $\rho_c$. The costs thus tend to $L_c+\lambda n_c$, extending the upper bound to $\rho_c$. Stability still gives the lower bound.

Finally, mix near-minimizers at two prescribed gains in any fixed proportion and let their cost errors vanish. This proves convexity of $\Psi_\lambda$ on $[0,\rho_c]$. Its right secant slopes at $\rho_b$ therefore have a limit, and the two bounds make this right derivative positive and finite. At $\lambda=\lambda_*$ the [quadratic expansion](#sec-waist-finite-spacing-gain-scaling) gives left derivative zero.

## Recovery by a single periodic gate path {#sec-waist-finite-spacing-periodic-recovery}

**ARGUED.** For every $g\ge0$ the [closed upper budget region](#sec-waist-finite-spacing-gain-cap) is unchanged if each feasible law is the uniform initial phase law of one deterministic periodic path. Each path uses one launch and legal original gates with gaps at least $\tau$. The integer launch can be guarded and of even norm. Each phase law is ergodic under real time translations. This section uses $G\le g$. The next section treats [exact periodic gain](#sec-waist-finite-spacing-exact-periodic-gain) for $0\le g\le\rho_b$.

**A common launch.** Take $x_t=(t,1,-1-t)$ on the sign plane, with $0<t<T$ sufficiently close to $T$. Use unnormalized representatives for directions. The [two timings of the guarded six-gate word](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget) share four signed states. The [relative maps](#sec-waist-finite-spacing-third-gate) connect them by the reversible path

$$
B_1x_t \longleftrightarrow x_t \longleftrightarrow Rx_t
\longleftrightarrow RB_1x_t .
$$

The middle relative map $R$ is its own inverse and the two outer edges use $B_1$ with inverse $B_2$. The six-gate word traverses each edge once in each direction. For rational $t=i/j$ take the integer vector $(i,j,-i-j)$ of squared norm $2(i^2+ij+j^2)$. Both directions use legal steps of the guarded word and preserve the guard. The deficit $D_0(t)$ of the $B_1$ step at $x_t$ satisfies

$$
1-D_0(t)=\frac{x_t\cdot B_1x_t}{\|x_t\|^2}
=\frac{1-t-t^2}{2(t^2+t+1)}>0,\qquad D_0(t)\longrightarrow1 .
$$

Use the [width law](appendix-a-native-rh-waist-length-optimum.md#sec-waist-finite-tolerance-budget) with this same edge. For width $w$, choose an endpoint independently and fairly on each block, traversing the edge only when the state changes. Under uniform phase, two times a distance $x$ apart lie in different blocks with probability $\min\{x/w,1\}$. In different blocks the states differ with probability one half. Let $\nu$ be the Stieltjes measure from the width construction. Use the same weights for $V$ with the common launch.

$$
V(x)=\int_{[\tau,H]}\min\{x,w\}\,d\nu(w),\qquad
d\mathbb P_{\rm width}(w)=\frac{2w}{D_0(t)}\,d\nu(w).
$$

Indeed, multiplying the deficit $D_0(t)\min\{x/w,1\}/2$ by $2w/D_0(t)$ gives $\min\{x,w\}$. Since $V(H)=\int_{[\tau,H]}w\,d\nu(w)$, the total weight is

$$
\frac{2V(H)}{D_0(t)}\le4u(H)<1 .
$$

Here $D_0(t)>1/2$. The two periodic branches have total weight $O(\tau)$, leaving room for the constant state $x_t$ to carry the remaining probability. Each width branch has count rate $1/(2w)$, angular rate equal to this times $\arccos(1-D_0(t))$, and zero positive gain. Thus at a fixed strict contact, taking $t\uparrow T$ gives the limiting width and cycle costs together. The strict phase comparisons in [contact recovery](#sec-waist-finite-spacing-supports) hold for all such launches sufficiently near $T$, including a sequence of rational parameters.

**Closing the path on the finite graph.** Fix a stationary law on this graph. Choose $M$ so that any two vertices can be joined through $x_t$ in at most $M$ edges. Draw $J$ independent sample segments of length $B>H$. Almost surely no gate occurs at a fixed endpoint, since by stationarity and finite intensity the expected count on a shrinking interval tends to zero. After each segment reserve the same buffer of duration $D=(M+1)\tau$. Join its terminal state through $x_t$ to the next initial state, including the last connection back to the first segment. For a connection of $m_0\le M$ steps place gates at $\tau,2\tau,\ldots,m_0\tau$ from the start of the buffer and hold the state for the rest. This leaves at least $\tau$ at both ends and keeps the full buffer even for an empty connection. Once the samples are chosen, starting at a visit to $x_t$ gives one legal path of period $J(B+D)$.

**Uniform control of the lags.** Write $F_0(x),F_J(x)$ for the expected deficits at lag $x$ under the original law and the uniform phase law of the periodic path, without division by $\tau$. For the unit directions $q_j$ of segment $j$ put

$$
Y_j(x)=\frac1{B-H}\int_0^{B-H}
\bigl(1-q_j(y)\cdot q_j(y+x)\bigr)\,dy,\qquad 0\le x\le H .
$$

Stationarity gives $\mathbb E Y_j(x)=F_0(x)$. For these starts both observation times stay inside the sampled segment. The remaining starts occupy a fraction $(H+D)/(B+D)$ and deficits lie in $[0,2]$, so

$$
|F_J(x)-F_0(x)|\le
\left|\frac1J\sum_{j=1}^J Y_j(x)-F_0(x)\right|+
\frac{2(H+D)}{B+D}.
$$

For either stationary law, a lag change of $d$ can affect the deficit only if the second observation crosses a gate. The probability is at most the expected number of gates crossed, bounded by $|d|/\tau$. Hence $F_0,F_J$ are both $2/\tau$-Lipschitz. On a finite grid within distance $\Delta$ of each point of $[0,H]$, the maximum grid error plus $4\Delta/\tau$ bounds the error on the whole interval.

**The three rates at the joins.** In each sample count the gates, sum their angles and sum positive gains over adjacent pairs wholly inside the sample. Divide by $B$ to form the vector $X_j$ and set $\overline X=J^{-1}\sum_jX_j$. Stationarity gives the first two expectations. Marking each pair at its second gate shows that the internal sum can miss at most the term at the first gate, worth at most two. Thus

$$
\mathbb E X_j=(n,L,G-\zeta),\qquad 0\le\zeta\le 2/B .
$$

Each buffer adds at most $M$ gates and at most $PM$ in angle. A pair omitted from the internal sums ends at a buffer gate or at the first gate of a sample. This counts at most $J(M+1)$ extra pairs including the closing join, even when some samples contain no gates. Componentwise the periodic rates satisfy

$$
0\le (n_J,L_J,G_J)-\frac{B}{B+D}\overline X
\le\frac{(M,PM,2(M+1))}{B+D}.
$$

Spacing gives $\overline X\le(1,P,2)(1/\tau+1/B)$, so the change of time normalization costs at most this bound times $D/(B+D)$. At fixed $\tau$ first take $B$ large and the grid fine enough to make the deterministic errors small. Each grid value of $Y_j$ and each coordinate of $X_j$ is bounded, with independent samples across $j$. For each variable the probability that its empirical mean differs from its expectation by more than $\epsilon>0$ is at most its variance divided by $J\epsilon^2$. For large $J$ the sum of these finitely many bounds is less than one. A single choice of samples therefore makes the uniform deficit error and all three rate errors simultaneously as small as desired.

Uniform phase pushes uniform measure on the time circle to the path law and intertwines circle translations with time shifts. The indicator of the pullback of an invariant event agrees almost everywhere with each translate. Integrating over translations and applying Fubini gives equality almost everywhere with its own mean. Its probability is therefore zero or one.

**Feasibility of each path law.** First take $g>0$ and a boundary contact $z<a$ with $\rho_z\le g$. Choose $z_j\in(z,a)$ decreasing to $z$. By [continuity of the cutoff](#sec-waist-finite-spacing-supports) we can take $a_c<a_j\uparrow a$ with $a_j<a$ so that

$$
b_\tau(a_j)<z_j<a_j,\qquad
\delta_j=m(a_j\tau)<\delta,\qquad
\frac{\delta_j-m(z_j\tau)}{\tau}<\rho_z\le g .
$$

At each strict contact $z_j$ use the common launch construction at tolerance $\delta_j$. The gain can approach the displayed rate arbitrarily closely. Thus choose actual gain $G^{(j)}<g$ and count and angular rates within $1/j$ of their contact values. Now choose one periodic path with uniform deficit error below $\delta-\delta_j$, gain error below $g-G^{(j)}$ and the other two rate errors below $1/j$. By the triangle inequality each phase law satisfies the original tolerance and cap, and continuity gives convergence to $n(z),L(z)$.

At $z=a$ use the single-gate endpoints $a_j$ for tighter tolerances $\delta_j\uparrow\delta$. Restrict both sampling and connections to $x_t,B_1x_t$ and the edge in both directions. Every adjacent pair cancels, so $G=0$ exactly on the entire period. It suffices to keep the deficit error below $\delta-\delta_j$ and let both charge errors vanish. This covers the whole boundary at $g=0$. Every phase law is stationary and hence obeys the original lower bounds. Conversely, recovery of each boundary point and upward closure give the same closed upper budget region.

## Prescribing the gain of a periodic path {#sec-waist-finite-spacing-exact-periodic-gain}

**ARGUED.** Keep the short horizon and the hypotheses just above the finite-spacing cutoff. For a prescribed gain $0\le g\le\rho_b$, let $v\in[b,a]$ satisfy $\rho_v=g$. The closed upper budget region at $G=g$ is

$$
[n(v),\infty)\times[L(v),\infty).
$$

It is the same for ordinary stationary laws and the uniform-phase laws of single deterministic legal periodic paths. Each path in the approximating sequence has gain exactly $g$. The result holds for real launches and guarded even-norm integer launches. In particular the infimum at every gate price $\lambda\ge0$ is $L(v)+\lambda n(v)$.

At lag $v\tau$ the error and two-gate bounds give

$$
vu'(v\tau)-g\le D_v\le v(d+g)-g .
$$

Thus $d\ge u'(v\tau)-g$. Adding the cycle bounds $p\ge g/(2T)$ and $e\ge g/C$ to $n=d+p$ and $L=Pd+e$ gives $n\ge n(v)$ and $L\ge L(v)$, using $1/C=P(1-1/Q)$. These bounds pass separately to the closure. At $g=0$ the [single-edge recovery](#sec-waist-finite-spacing-periodic-recovery) gives the corner and has zero gain on each period.

For $g>0$ choose $a_j\uparrow a$ with $a_c<a_j<a$. Set $b_j=b_\tau(a_j)$, $\delta_j=m(a_j\tau)$, and $\rho_z^{(j)}=(\delta_j-m(z\tau))/\tau$. By the [local cutoff derivative](#sec-waist-finite-spacing-supports), $b_j<b$ for large $j$. The cutoff gain strictly increases when the tolerance is tightened in this range.

$$
\rho_{b_j}^{(j)}=\min_{2<s\le13/4}
\frac{I_\tau(b_j,s)}{k(s-2)}>\min_{2<s\le13/4}
\frac{I_\tau(b,s)}{k(s-2)}=\rho_b .
$$

At any $s$ in this range the numerator strictly decreases in its first argument below two. Evaluate the two quotients at a minimizing lag for $b_j$. The quotient diverges at two, so that lag exists. This argument also gives strict gain room when $g=\rho_b$.

Write $\eta_j=\delta-\delta_j$. Choose $\epsilon_j>0$ such that

$$
\epsilon_j<\min\{1/j,\ \rho_{b_j}^{(j)}-g,\ g\tau\eta_j/(8H)\}.
$$

The strictly decreasing gain curve for $\delta_j$ has an interior contact $z_j$ with $\rho_{z_j}^{(j)}=g+\epsilon_j/2$. The identity for $m(z_j\tau)$ implies $z_j\to v$. Use the [common-launch construction](#sec-waist-finite-spacing-periodic-recovery) at $z_j$ and tolerance $\delta_j$. Choose its gain within $\epsilon_j/4$ of the contact gain and its two costs within $1/j$ of the contact costs. On the same four-state graph, periodize with an additional gain error less than $\epsilon_j/4$, each cost error less than $1/j$, and uniform deficit error less than $\eta_j/4$. If $G_j,F_j$ are the gain rate and deficit of the resulting period, then

$$
g<G_j<g+\epsilon_j,\qquad
\sup_{0\le x\le H}|F_j(x)-u(x)|\le\delta_j+\eta_j/4 .
$$

Stretch every duration by $s_j=G_j/g>1$. The word and launch are unchanged, all gaps exceed $\tau$, and each rate is divided by $s_j$. Under uniform phase the new deficit is $F_j(x/s_j)$. The crossing-count bound makes $F_j$ $2/\tau$-Lipschitz, so the added uniform error is at most

$$
\frac{2H}{\tau}\frac{G_j-g}{G_j}<\eta_j/4 .
$$

Each law therefore has exact gain $g$ and strict tolerance. Since $s_j\to1$, the two costs tend to $n(v),L(v)$. Taking upper budgets completes the proof.

## Timing periodic paths on a clock grid {#sec-waist-finite-spacing-clock-grid}

**ARGUED.** A period can be placed on a sufficiently fine grid that divides its duration, preserving all three rates and satisfying the same tolerance and spacing. On any sequence of prescribed grids with steps tending to zero, the two optimal rates remain approachable with gain at most $g$ and tending to $g$. For guarded integer launches, if the steps $h$ satisfy $gh\in\mathbb Q$, the gain can be made exactly $g$ on the entire sufficiently fine tail. This compatibility is necessary for exact gain on an integer-launch periodic grid path.

Fix a period of duration $P_0$ with $M_0$ gates, strict tolerance and every cyclic gap strictly above $\tau$. At positive $g$ the stretch just proved gives both margins. At zero gain, take the single-edge recovery with strict tolerance and stretch by a factor slightly above one. Zero gain stays exact and the deficit changes arbitrarily little by the same Lipschitz estimate. Along the sequence let these extra stretch factors tend to one. Put the time origin inside a holding interval at the launch.

For $h=P_0/N_0$ round each gate time to a nearest tick. At most $h$ is lost from any gap, including the cyclic gap, so for small enough $h$ the spacing holds and the ordered word is preserved. The phase coupling disagrees only on intervals swept by the moved gates, of total length at most $M_0h/2$. Applying the union bound to the two observation times and using the deficit range $[0,2]$ bounds the uniform error by $2M_0h/P_0$. The period and its gate, angle, and gain totals are unchanged.

For a prescribed step $h$, first extend the duration to $P_h=h\lceil P_0/h\rceil$ by stretching, and then round. The added uniform error is at most $2Hh/(\tau P_0)+2M_0h/P_h$. It fits the strict tolerance for all sufficiently small $h$. All three rates are multiplied by $P_0/P_h$, which tends to one. Along a sequence of meshes tending to zero, keep each fixed period until the meshes meet the margins for the next chosen approximant. This gives the stated limiting costs and gains.

For a guarded launch the norm-squared of an integer vertex is a fixed positive integer. Dot products before normalization are integers, so the cyclic gain total $W$ is rational. A period of $N_0$ ticks with gain $g$ has $gh=W/N_0$. Conversely, for a fixed exact positive-gain guarded period and a compatible step, $P_0/h=W/(gh)$ is rational. Repeat the period a number of times equal to that ratio's denominator. The longer period fits the grid and preserves the normalized law before rounding. The gap and tolerance margins remain available because the number of gates and duration grow by the same factor in the coupling bound. Rounding preserves exact $g$. The same choice of increasingly accurate approximants gives the asserted tail. At $g=0$ every small mesh already yields exact gain by stretching and rounding.

**Error forced by the grid.** With phase uniform on the full time circle, the lag $(k+\theta)h$, for integer $k$ and $0\le\theta<1$, has expected deficit equal to the interpolation of the deficits at $kh$ and $(k+1)h$. Indeed the phase has a uniform tick index and an independent uniform offset within that tick. The second observation has advance $k$ or $k+1$ with probabilities $1-\theta$ and $\theta$. The deficit is therefore affine between knots and vanishes at zero.

Even with arbitrary knot values, the best uniform approximation error on $[0,H]$ among such functions is $d_h$ for all sufficiently small $h$. On the first cell this is the [minimum-spacing affine error](appendix-a-native-rh-waist-length-optimum.md#sec-waist-minimum-gate-spacing). Its optimal line has endpoint $u(h)+d_h$, and

$$
d_h=\max_{0\le x\le h}\frac{h u(x)-x u(h)}{h+x}
   =\kappa r_*h+O(h^2),\qquad r_*e^{r_*}=e^{-1},\quad r_*>0 .
$$

For later cells use the chords of $u$ shifted up by $d_h$ to match that first endpoint. For a cell of length at most $h$, the unshifted chord gap lies between zero and $h^2\sup(-u'')/8$, by comparison with a parabola vanishing at its endpoints. Near zero and beyond the first cell, $-u''=m'(x)/x\le2\kappa/h$. Away from zero the curvature is bounded. On a last partial cell use the chord to $H$ and extend its line to the next knot. Thus every later gap is at most $\kappa h/4+O(h^2)<2d_h$. The strict inequality uses $r_*>1/8$. The shifted chords have uniform error at most $d_h$, proving the scalar optimum.

Consequently every periodic grid law has error at least $d_h$ for small $h$. For $\tau\downarrow0$ with $\delta=m(a\tau)$ and $a\to a_0>0$, feasibility forces $h\to0$. If $h$ stays bounded below, all deficits are linear through zero on a common initial interval, where strict concavity of $u$ gives a fixed positive error floor. Since $\delta/\tau\to\kappa a_0$, any feasible sequence satisfies

$$
\limsup_{\tau\downarrow0}\frac{h}{\tau}\le\frac{a_0}{r_*}.
$$

On a prescribed grid the effective minimum gap is $h\lceil\tau/h\rceil$. In particular, when $h<\tau$ the [one-gate window bound](appendix-a-native-rh-waist-length-optimum.md#sec-waist-minimum-gate-spacing) gives error at least $d_{2h}>d_h$ for small $h$.

### Attaining the grid error at zero gain {#sec-waist-finite-spacing-zero-grid-attainment}

**ARGUED.** Given a grid step $h$ and a required minimum gate spacing $\tau$, write $\ell=h\lceil\tau/h\rceil$ for the least permitted gap on the grid. Fix the short horizon $H$ and take $\ell$ sufficiently small. At $G=0$, a single legal periodic path with a real launch attains the uniform error $d_\ell$ over the full window. A guarded even-norm integer launch attains the same error if and only if $u(\ell)+d_\ell\in\mathbb Q$. The result concerns attainment of the least error.

Each gate gap is at least $\ell$, so the [one-gate window bound](appendix-a-native-rh-waist-length-optimum.md#sec-waist-minimum-gate-spacing) gives error at least $d_\ell$. For equality, put $m=\lceil H/\ell\rceil$ and take the shifted chords from the preceding section on the grid of step $\ell$. Thus $y_0=0$ and $y_k=u(k\ell)+d_\ell$ at knots within the window. If the last cell is partial, extend the shifted chord ending at $H$ to its full right knot $m\ell$ to define $y_m$. The signed error is the target minus the interpolated deficit. The knot increments are strictly positive and strictly decreasing, including the last extrapolated increment by strict concavity. The extra first increment $d_\ell>0$ preserves this order at the first join, and strict concavity gives the remaining inequalities. Keep $y_1$ fixed and lower $y_2,\ldots,y_m$ by the same small positive amount. Both strict increment conditions persist. The second cell still has left endpoint error $-d_\ell$ and now has right endpoint error strictly above $-d_\ell$. Concavity bounds its error below by $-d_\ell$ throughout, as it does in each later cell. Because the preceding section gives later chord gaps strictly below $2d_\ell$, a sufficiently small shift keeps all errors after the first cell strictly below $d_\ell$. Thus $y_2,\ldots,y_m$ can vary in an open neighborhood while preserving the increment conditions and error bound.

Use the [same reversible original gate edge](#sec-waist-finite-spacing-periodic-recovery). Its one-step deficit $D_0(t)$ ranges continuously over $(1/2,1)$ for $0<t<T$. For a real launch choose rational $q_1\in(y_1,2y_1)$ and take the deficit $D=y_1/q_1$. If $y_1$ is rational and a guarded integer launch is required, take rational $t$, so that $D=D_0(t)$ and $q_1=y_1/D$ are rational. Set $q_0=0$ and choose rational $q_2,\ldots,q_m$ close enough to the adjusted $y_k/D$ that the knots $Dq_k$ stay in the open neighborhood. We may also keep $q_m<1/2$. The final extrapolation adds at most $O(\ell)$ because $u'$ is bounded near $H$, and $u(H)<1/4$, $d_\ell\to0$, and $D>1/2$.

Set $a_k=q_k-q_{k-1}$ for $1\le k\le m$ and $a_{m+1}=0$. To produce the required finite word frequencies, use weight $2k(a_k-a_{k+1})$ on independent fair bits assigned to blocks of $k$ cells with a uniform block origin modulo $k$. The weights are positive and rational and sum to $2q_m<1$. Give the remaining weight to a constant law. In the width-$k$ law two labels $j$ cells apart differ with probability $\min(j/k,1)/2$. The resulting mismatch probability is

$$
\sum_{k=1}^m\min(j,k)(a_k-a_{k+1})=q_j\qquad(0\le j\le m).
$$

For the equality, successive differences in $j$ telescope to $a_j$. The law gives rational probabilities to all binary blocks of length $m+1$, because each fixed block origin involves finitely many independent fair labels. The width-one law has positive weight and gives every block positive probability.

Multiply the block probabilities by a common denominator and use the resulting integers as edge multiplicities in a directed graph on length-$m$ binary words. The prefix and suffix of a length-$m+1$ block are the edge endpoints. Stationarity gives equal incoming and outgoing degrees at each vertex. Since every block occurs, appending the bits of any target vertex gives a directed path to it. An Euler circuit yields one cyclic binary word with exactly the desired block frequencies. Follow the reversible original gate edge whenever the bit changes. The gaps are at least $\ell$, and every adjacent pair of gates, including the cyclic join, consists of inverse steps, so $G=0$. The path lies on the step-$h$ grid because $\ell/h$ is an integer. The expected deficit at lag $j\ell$ equals $Dq_j$ under uniform phase and interpolates linearly on each cell of width $\ell$. The uniform error is therefore exactly $d_\ell$.

Conversely, the first-cell line of a path attaining $d_\ell$ must end at $u(\ell)+d_\ell$. The error at $\ell$ bounds its endpoint above by that value, and the error at an interior maximizer in the formula for $d_\ell$ bounds its endpoint below by the same value. This positive endpoint requires a nonconstant path, so repeating any gate shows that the period is an integer multiple of $h$. For a guarded integer launch all vertices have the same positive integer squared norm. Since $\ell/h$ is an integer, the expected deficit at $\ell$ under uniform phase is a finite average of rational deficits. Thus $u(\ell)+d_\ell$ must be rational.

### Guarded infimum and period length {#sec-waist-finite-spacing-zero-grid-period}

**ARGUED.** Keep the fixed short horizon $H$ and a sufficiently small effective gap $\ell=h\lceil\tau/h\rceil$. The infimum of the uniform error over guarded zero-gain periodic paths is always $d_\ell$. When $\ell$ varies continuously over a real interval, the gaps with exact guarded attainment form a countable dense set with dense complement. For any extra error $\varepsilon>0$, fix a rational parameter for the preceding reversible edge, with deficit $D$. With $m=\lceil H/\ell\rceil$, one period of $\max(m+1,\lceil 7Dm^2/\varepsilon\rceil)$ effective grid ticks suffices.

Divide the adjusted deficit knots of the preceding section by $D$ to obtain $q_j$. With positive error slack the first nonzero knot may also be approximated. Set $q_0=0$, $a_j=q_j-q_{j-1}$, $a_{m+1}=0$, and $b_k=a_k-a_{k+1}$. The strict increment conditions give $b_k>0$ and $q_m=\sum_{k=1}^m kb_k<1/2$. Taking successive differences also yields $q_j=\sum_{k=1}^m b_k\min(j,k)$. The mismatch fraction of a binary cyclic word at lag $j$ is the fraction of positions where its bit differs from the bit $j$ ticks later.

For each $k$ choose the least integer $r_k$ such that $p_k=2^{r_k}-1>\lceil m/k\rceil$. In $\mathbb F_{2^{r_k}}$, take a multiplicative generator $\alpha$ and a nonzero linear functional $L$ to $\mathbb F_2$. Use the bits $L(\alpha^t)$ for $0\le t<p_k$ as a cyclic word. At a nonzero label shift $s\bmod p_k$, the mismatch condition is $L((1+\alpha^s)\alpha^t)=1$. The multiplier permutes the nonzero field elements, so the mismatch fraction is $\sigma_k=2^{r_k-1}/p_k>1/2$. Repeating each bit $k$ times gives a cyclic word of length $T_k=kp_k\le5m$, using $p_k\le2\lceil m/k\rceil+1$. The lag $j$ compares label shifts $\lfloor j/k\rfloor$ and $\lceil j/k\rceil$ in proportions determined by the remainder of $j$ modulo $k$. Both shifts lie below $p_k$. For $j<k$ only the fraction $j/k$ uses a nonzero shift. Thus at $0\le j\le m$ the mismatch fraction is $\sigma_k\min(j/k,1)$.

Given an integer $P>m$, put $\lfloor Pkb_k/(\sigma_k T_k)\rfloor$ full cycles of each type consecutively and fill the remaining ticks with zeros. The ideal weights $kb_k/\sigma_k$ sum to less than one and give exactly $q_j$ by mixing the mismatch fractions of the separate words. Rounding down the lengths loses at most $\sum_k T_k/P\le5m^2/P$. Joining the pieces, including the last to the first, may change only comparisons that cross a join. Each of the at most $m+1$ joins affects at most $j$ starts. The total mismatch error is thus at most $7m^2/P$. Use the bits to switch along the same reversible edge with uniform phase. The deficit error at knots is at most $7Dm^2/P$ and linear interpolation preserves this bound, including on a partial final cell. Gate gaps are at least $\ell$, and consecutive gates alternate between an original gate and its inverse, giving $G=0$. The stated $P$ and the one-gate lower bound from the preceding section give the infimum.

When the $q_j$ are rational with least common denominator $Q$, one can realize all mismatch fractions exactly in $O(Qm^4)$ ticks. Every exact period is a multiple of $Q$, since $Pq_j$ is an integer. Use half the mismatch count as an integer coordinate. A cyclic shift preserves the number of ones, so the numbers of zero-to-one and one-to-zero comparisons are equal. For a sequence of half-counts $C_0=0,C_1,\ldots,C_m$, the coefficients in the basis $\min(j,k)$ are $2C_k-C_{k-1}-C_{k+1}$ for $k<m$ and $C_m-C_{m-1}$ for $k=m$. This formula follows by differencing twice, with the slope after the last knot set to zero.

Set $R=2m(m+1)$ and $S=m+2m^2(2R+m+1)$. Choose $P=2Q\max(R,\lceil S/2\rceil)$. Since every $b_k$ and $1-2q_m$ is a positive multiple of $1/Q$, the target half-counts $Pq_j/2$ have integer coefficients $n_k=Pb_k/2\ge R$, and $P(1-2q_m)\ge S$. One full type-$k$ cycle contributes to coefficient $k$ alone, by $A_k=p_k\sigma_k/2=2^{r_k-2}$, where $1\le A_k\le m+1$. Now use $\lfloor(n_k-R)/A_k\rfloor$ such cycles. The length used is at most $\sum_k T_kn_k/A_k=P\sum_k kb_k/\sigma_k\le2Pq_m$, leaving at least $S$ ticks filled with zeros.

The difference between the joined half-counts and the sum of the separate cyclic half-counts at lag $j$ is bounded by $j(m+1)/2$. Applying the coefficient formula gives errors bounded by $2k(m+1)\le R$ for $k<m$ and $(2m-1)(m+1)/2\le R$ for the last coefficient. The separate cyclic coefficient of type $k$ lies between $n_k-R-A_k$ and $n_k-R$. Thus the actual coefficient falls short by an integer $d_k$ in $[0,2R+m+1]$. In the reserved zero suffix, retain $m$ leading zeros and insert $d_k$ runs of $k$ ones for every $k$, each followed by $m$ zeros. This takes at most $S$ ticks. For $j\le m$ no pair joins an inserted run to old ones or to another run, including across the wrap. The half-count equals the number of ones minus the number of ones whose shifted bit is also one. Each run therefore adds $k-\max(k-j,0)=\min(j,k)$. The corrected half-counts equal $Pq_j/2$ at all lags. For exact guarded attainment this bound applies to the rational knots constructed above, with $Q$ depending on all the normalized knots. The finite-field construction below gives a shorter period bound and shows that integrality of all mismatch half-counts suffices above a length threshold. [Exact realization of rational knots](#sec-waist-finite-spacing-rational-knots)

Finally, write $y(\ell)=u(\ell)+d_\ell$. The continuous function $(u(s\ell)-su(\ell))/(1+s)$ on $0\le s\le1$ has maximum $d_\ell$, which is continuous in $\ell$. Strict concavity gives a positive maximum at an interior $s$. For such a fixed $s$ the numerator has derivative $s[u'(s\ell)-u'(\ell)]>0$ in $\ell$. Evaluating at a smaller gap's maximizer shows that $d_\ell$, and hence $y$, is strictly increasing. Thus $y$ is a homeomorphism onto an interval. The inverse image of the rationals is countable and dense, and the inverse image of the irrationals is dense. The preceding criterion identifies these as the gaps with and without exact guarded attainment. At a fixed clock step, the permitted gaps are integer multiples of that step.

### Upper and lower bounds on attaining periods {#sec-waist-finite-spacing-exact-period-bounds}

**ARGUED.** Fix the same short horizon $H$, take the effective gap $\ell$ sufficiently small, and put $m=\lceil H/\ell\rceil$. Choose a guarded edge of deficit $D$ in the reversible family above. Suppose $q_1=(u(\ell)+d_\ell)/D$ is rational with reduced denominator $Q_1$. A single zero-gain periodic path attains error $d_\ell$ over the full horizon with a period of $O_H(Q_1+m^{5/2})$ effective ticks. A real launch admits a period of $O_H(m^{5/2})$ effective ticks. Every legal periodic path attaining this error has period duration at least $2H-2d_\ell/u'(H)$.

#### Choosing chord knots by curvature

Take $C$ with $-u''(t)\le C/t$ for $0<t\le H$, by the short-window derivative bounds above. Choose $0<a\le1/2$ with $Ca^2/8\le\kappa/4$. Keep knots $0,\ell$, and from index $j\ge1$ take the next index $\min(m,j+\max(1,\lfloor a\sqrt j\rfloor))$ until reaching $m$. Interpolate $u$ on the selected intervals. If $H$ lies inside the final grid cell, use the chord ending at $H$ and extend its line to $m\ell$. An interval starting at $j\ell$ and spanning $w\ge2$ grid cells has actual length at most $w\ell$. Its chord gap is at most $Cw^2\ell/(8j)\le\kappa\ell/4$. For a single cell the earlier bound is $\kappa\ell/4+O_H(\ell^2)$. Both bounds apply on the actual final interval. Its left endpoint lies within $O_H(\sqrt\ell)$ of $H$, so boundedness of $u'$ there gives an extra height of at most $O_H(\ell)$ under extension.

Shift the later chords up by $d_\ell$ and use the first-cell minimax line from zero to $u(\ell)+d_\ell$. Since $d_\ell=\kappa r_*\ell+O(\ell^2)$ with $r_*>1/8$, the signed error after the first cell has margin at least $\gamma\ell$ below $d_\ell$ for some fixed $\gamma>0$. Set $\eta=c\ell$ with $0<c<\min(\gamma/4,\kappa/12)$ and lower all selected knots with index at least two by $\eta$. The first three intervals are single cells. Only the second increment decreases. Since $-u''\ge\kappa/(6\ell)$ on $[\ell,3\ell]$ for small $\ell$, the second slope exceeds the third by at least $\kappa/6$. This follows by averaging $u'(s)-u'(t)\ge\kappa(t-s)/(6\ell)$ over the two adjacent cells. The second increment still exceeds the third after lowering and the first exceeds the second by a larger margin. The other slopes remain positive and strictly decrease at the selected joins.

Sample the adjusted interpolant at every grid knot and divide by $D$ to obtain $q_j$. In the representation $q_j=\sum_k b_k\min(j,k)$ from the preceding section, $b_k$ is positive exactly at the internal selected knots and at $m$, and $b_1\ge\eta/D$. Since $D>1/2$, $4u(H)<1$, and the adjusted terminal height is $u(H)+O_H(\ell)$, we have $2q_m\le1-\xi$ for some fixed $\xi>0$. Write $K$ for the number of positive coefficients. For $j\ge4/a^2$, each unclipped step has size $w$ with $a\sqrt j/2\le w\le j$, giving $\sqrt{j+w}-\sqrt j\ge a/6$. The initial steps and the final clipped step therefore leave $K=O_H(\sqrt m)$.

#### Correcting the first lag exactly

Choose a multiple $P$ of $2Q_1$ with $P\ge C_Hm^2K$, where $C_H\ge\max(44/(cH),11/\xi)$. Use the finite-field words from the preceding section for the $K$ types with $b_k>0$. Set $n_k=Pb_k/2$ and reserve $R=K+1$ in the first half-count coefficient. Use $\lfloor(n_1-R)/A_1\rfloor$ full cycles of type one and $\lfloor n_k/A_k\rfloor$ of every other type. The first number is nonnegative by $n_1\ge Pc\ell/2$ and $m\ell\ge H$. The occupied length is at most $2Pq_m$. Keep the copies grouped by type and fill the rest with zeros. The separate cyclic half-counts fall below the target $Pq_j/2$ by at most $R+\sum_k kA_k\le R+5mK/2$ at lag $j$. The at most $K+1$ joins change the half-count by at most $j(K+1)/2$.

At lag one the target $Pq_1/2$ is an integer. The reserve makes the remaining shortage an integer $d\ge0$, and the two bounds give $d\le5mK$. In the zero suffix retain $m$ leading zeros and insert $d$ isolated ones with $m$ zeros after each one. These occupy at most $m+(m+1)d\le11m^2K$ of the available $P\xi$ ticks. No new one is paired with another one at lags $1,\ldots,m$, including across the cyclic join. Every half-count gains exactly $d$, making lag one exact. At each other lag the absolute half-count error is at most $11mK$, giving deficit error at most $22DmK/P\le\eta/2$.

Thus from index two onward the deficit knots lie between $\eta/2$ and $3\eta/2$ below the original shifted chords, with the first knot exact. The lowering stays between zero and $3\eta/2$ by linear interpolation, also on the part of the final cell before $H$. The nonnegative chord gap gives signed error at least $-d_\ell$ on every later interval. The margin $\gamma\ell$ fits the lowering, and the unchanged first cell attains absolute error $d_\ell$. Switching along the original edge and its inverse according to the bits gives gaps at least $\ell$ and zero positive gain. The least eligible multiple has $P<C_Hm^2K+2Q_1$. For a real launch use $D=L(u(\ell)+d_\ell)$ with $L=\lfloor3/(4(u(\ell)+d_\ell))\rfloor$. For small $\ell$ this lies in $(1/2,1)$ and is realized by the reversible family. Then $Q_1=L=O_H(m)$ by $u(\ell)+d_\ell\ge\ell u'(H)$.

#### Duration of every attaining period

Let $T_{\rm per}$ be a period duration and $F$ the uniform-phase deficit. A constant path has error at least $u(H)>d_\ell$. A nonconstant path has a gate and its repeat, so $T_{\rm per}\ge\ell$. If $T_{\rm per}\le H$, then $F(T_{\rm per})=0$ while $u(T_{\rm per})\ge u(\ell)>d_\ell$ by the short-lag cusp for small $\ell$. If $H<T_{\rm per}<2H$, shifting the phase variable and exchanging the two vectors in their dot product gives $F(H)=F(T_{\rm per}-H)$. The error bound then gives $u(H)-u(T_{\rm per}-H)\le2d_\ell$. Concavity gives $u(H)-u(T_{\rm per}-H)\ge u'(H)(2H-T_{\rm per})$. This proves the duration bound, which also holds when $T_{\rm per}\ge2H$. On the effective grid it requires at least $2H/\ell-O_H(1)$ effective ticks. For a binary replay of this fixed edge with reduced $q_1=A/Q_1$, the period in effective ticks must also be a multiple of $2Q_1/\gcd(A,2)$, since the first-lag mismatch count $Pq_1$ is even.

### Quadratic periods and the integer launch norm {#sec-waist-finite-spacing-quadratic-periods}

**ARGUED.** In the same short window, write $q_1=(u(\ell)+d_\ell)/D$ for the forced first mismatch of a fixed reversible edge of deficit $D\in(1/2,1)$. Every integer $P\ge C_Hm^2$ with $Pq_1/2\in\mathbb Z$ occurs as a period in effective ticks of a zero-gain path attaining $d_\ell$. If $q_1=A/Q_1$ is reduced, this gives a period of $O_H(Q_1+m^2)$ ticks. When $P_*=2Q_1/\gcd(A,2)\ge C_Hm^2$, the minimum period in this class is exactly $P_*$. Real launches admit a period of $O_H(m^2)$ ticks. For any attaining guarded integer trajectory with common squared launch norm $N$ and duration $T$, the stronger necessary bound is $NT=\Omega_H(\ell^{-1/3}/(\log(1/\ell))^{2/3})$. The latter applies at every gain.

Use the adjusted interpolation from [the preceding construction](#sec-waist-finite-spacing-exact-period-bounds). Its normalized knots satisfy $q_j=\sum_{k=1}^m b_k\min(j,k)$, $b_k\ge0$, $b_1\ge c\ell$, and $2q_m\le 1-\xi$, with $\eta=c\ell$ and $\xi>0$. Fixing the first knot and perturbing the deficit at later knots by at most $\eta/2$ still attains $d_\ell$, including in a partial last cell. We construct the half-counts at these lags.

For width $k$, let $n_k$ be the least power of two at least $m/k$. Take a complementary binary pair $A,B$ of length $n_k$ with signs $\pm1$. The sum of the two aperiodic correlations is $2n_k$ at shift zero and zero at every other shift. Indeed start with $(1),(1)$ and replace $(A,B)$ by $(A\Vert B,A\Vert(-B))$, where $\Vert$ denotes concatenation. For the coefficient polynomials of a length-$n$ pair, the two new polynomials are $A(z)\pm z^nB(z)$. The sum of their products with the same polynomials at $z^{-1}$ doubles, since the cross terms cancel. The coefficient of $z^s$ is the summed aperiodic correlation at shift $s$. [Golay's complementary series](https://doi.org/10.1109/TIT.1961.1057620)

Stretch each sign $k$ times, so each piece has length $kn_k\in[m,2m]$. At lag $j=sk+r$, $0\le r<k$, the aperiodic correlation uses $k-r$ copies of the original correlation at shift $s$ and $r$ copies at shift $s+1$. This counts pairs lying wholly within the piece. The two stretched pieces thus contribute summed aperiodic correlation $2n_k(k-j)_+$ for $0\le j\le m$.

Set $R=3m+2$ and $a_k=Pb_k/2-R\mathbf 1_{k=1}$. These are nonnegative for sufficiently large $C_H$, by $m\ell\ge H$ and $b_1\ge c\ell$. Choose the number $r_k$ of complementary pairs by rounding $a_k/n_k$ down when the preceding sum of errors is nonnegative and up otherwise, using weighted errors $e_k=k(r_kn_k-a_k)$. Since $|e_k|\le 2m$ and each new error opposes the preceding sum, the prefix sums $S_k=\sum_{i\le k}e_i$ satisfy $|S_k|\le 2m$. Put $w_k=\min(j,k)/k$. For each $j\ge1$, summation by parts gives $E_j=\sum_k w_ke_k=w_mS_m+\sum_{k<m}(w_k-w_{k+1})S_k$. The weights are nonnegative and sum to $w_1=1$, so $|E_j|\le2m$.

List the $r_k$ complementary pairs at each width, followed by two positive constant pieces of lengths $L_1,L_2$. The list has even size. Append a second copy with the signs of alternating pieces reversed, starting with an unchanged piece. Since each piece has length at least $m$, any comparison at lag $j\le m$ crosses at most one boundary. Its cross-boundary contribution to the cyclic correlation has opposite signs at the two occurrences of the same boundary. This includes the two joins from the final piece to the first, whose sign products are respectively positive and negative. Within-piece contributions double. Each width-$k$ pair occupies $4kn_k$ positions over the two copies and contributes $4n_k(k-j)_+$ to the correlation. The two constant pieces occupy $2(L_1+L_2)$ positions and contribute $2(L_1+L_2-2j)$. One quarter of the period minus one quarter of the correlation is the mismatch half-count. It equals $C_j=j+\sum_k r_kn_k\min(j,k)$.

Let $P_0=2\lfloor P/2\rfloor$, set $L_2=m$, and take $L_1=(P_0-4\sum_k r_kkn_k)/2-m$. The length occupied by the complementary pairs is $4\sum_k r_kkn_k=2Pq_m-4R+4S_m$, so $L_1\ge \xi P/2-m-1/2$. The doubled word has length $P_0$. If $P$ is odd, insert one positive sign inside the first copy's first constant piece with at least $m$ constant sites on each side. At every lag up to $m$, the comparisons straddling the cut and their replacements all match, as does the comparison from the new site. Comparisons away from the cut are preserved by reindexing. The length is now $P$ with the same half-counts.

For $j\ge1$, the raw half-count error is $C_j-Pq_j/2=j-R+E_j$. The first-lag shortage $d=R-1-E_1$ is an integer between $m+1$ and $5m+1$. In the first copy's first constant piece, flip $d$ sites separated by at least $m+1$ ticks, each with its full $m$-site neighborhood inside the piece. Length $m+(m+1)d$ suffices and fits for large $C_H$. At every lag $1\le j\le m$ each flipped sign adds two mismatches, one in each direction, since both compared neighbors remain positive. The corrected half-count at lag one is exact. At later lags its error is $j-1+E_j-E_1$, of magnitude at most $5m$. The deficit error is therefore at most $10Dm/P\le\eta/2$. The interpolation margin gives the exact uniform error, and replay on the reversible edge gives legal spacing and zero gain. The first-lag divisibility and real-launch choice in the preceding section now give the stated period bounds and minimum.

#### Exact realization of rational knots {#sec-waist-finite-spacing-rational-knots}

**ARGUED.** Let $m\ge1$ and let the rational numbers $q_j=\sum_{k=1}^m b_k\min(j,k)$ for $0\le j\le m$ satisfy $b_k\ge0$ and $\xi=1-2q_m>0$. Let $L$ be the least common multiple of the reduced denominators of the $q_j/2$, and put $H_m=\sum_{k=1}^m1/k$. Every positive integer $P$ satisfying $L\mid P$ and $\xi P\ge(15/4)m^2H_m$ is the length of a cyclic binary word with mismatch fractions $q_j$ at all prescribed lags. If $q_1>0$, $P$ can be the word's least period, including at equality in the length inequality. If $q_1=0$, every realizing word is constant and has least period one. A cyclic shift preserves the number of ones, so the mismatch count is even and every exact period is a multiple of $L$. The minimum is $L$ if it meets the sufficient bound. If the $q_j$ have least common denominator $Q$, then $L\le2Q$ and $\xi\ge1/Q$. Taking the first multiple of $L$ at or above the threshold gives a period of $O(Qm^2(1+\log m))$.

Put $M_j=Pq_j/2$ and $N_k=Pb_k/2$. The identities $N_k=2M_k-M_{k-1}-M_{k+1}$ for $k<m$ and $N_m=M_m-M_{m-1}$ make the $N_k$ nonnegative integers. Construct the half-count $N_k\min(j,k)$ separately at each width $k$. Every cyclic piece starts with at least $m$ zeros. Once the pieces are joined, comparisons across a join still end at zeros, just as in the original cyclic piece. Counting one-to-zero comparisons as the half-count, the contributions add. Additional zeros at a join preserve the counts. A piece of $m$ zeros followed by $k$ ones contributes $\min(j,k)$ for all $j\le m$. If all $N_k=0$, a constant word suffices.

Fix width $k$ and let $u=m/k$ and $h=\lceil u\rceil$. Take a prime power $p\ge h$ and an integer $0\le r\le\min(\lfloor p/2\rfloor,p-h)$. Choose a multiplicative generator $g$ of $\mathbb F_{p^2}$ and a nonzero $\mathbb F_p$-linear functional $f$ to $\mathbb F_p$. Label one cycle by $f(g^i)$. Choose $r$ labels absent from the first $h$ positions and mark ones at positions with those labels. For $1\le s\le h$ the functionals $f(x)$ and $f(g^sx)$ are independent. Dependence would give $f((g^s-a)x)=0$ for all $x$ and some $a\in\mathbb F_p$, which forces $g^s=a$. Yet $g^s\in\mathbb F_p^\times$ holds exactly when $p+1\mid s$. Each pair of labels therefore occurs once over the full extension. The omitted zero vector removes $(0,0)$ and leaves the one-to-zero count unchanged. That count is $r(p-r)$ at every nonzero shift through $h$.

Stretch every bit $k$ times to give at least $kh\ge m$ leading zeros. At lag $j$ the comparisons split between the two neighboring label shifts according to the remainder of $j$ modulo $k$. Shift zero contributes nothing, and every other shift used is at most $h$. The resulting piece contributes $r(p-r)\min(j,k)$ and has length $k(p^2-1)$. Subtracting $4kr(p-r)$ from its length gives $k((p-2r)^2-1)$. In particular, if $p\ge2h$, take $r=\lfloor p/2\rfloor$ to realize $U=\lfloor p^2/4\rfloor$ coefficient units at a cost of at most $4kU$.

Measure the excess length over $4kN_k$ in units of $k$ and call it $E_k$. If $u\le3$, a single run costs $u-3\le0$ extra per unit, so use only single runs. If $u>3$, first choose $p_0\in[2h,5h/2]$ and use as many pieces of coefficient $U=\lfloor p_0^2/4\rfloor$ as fit, leaving $R<U$. Every interval $[x,5x/4]$ for real $x\ge7$ contains a prime power. For $7\le x\le25$, use the succession $7,8,9,11,13,16,19,23,27$, whose adjacent ratios are at most $5/4$. For $x>25$, Nagura's theorem gives a prime between $x$ and $6x/5$. [Nagura 1952, p. 177](https://doi.org/10.3792/pja/1195570997)

For $h=4,5,6$ choose $p_0=8,11,13$ respectively, so $R\le41$. Correcting with single runs gives $E_k\le41(u-3)\le(41/12)u^2$ by $(u-6)^2\ge0$. For $h\ge7$ and $R>0$, if $R<h^2$ choose $p\in[x,5x/4]$ with $x=h+R/h$. Otherwise use $p=p_0$. In the first case $p\ge h+R/h\ge2\sqrt R$. In the second case $R<U$ gives $p^2>4R$. Put $\Delta=\sqrt{p^2-4R}$ and $\alpha=(p-\Delta)/2$. If $p\ge2h$ then $\alpha\le p/2\le p-h$. If $p<2h$ then $(p-h)h\ge R$, so monotonicity of $y(p-y)$ on $[0,p/2]$ still gives $\alpha\le p-h$. Take $r=\lfloor\alpha\rfloor$, use one piece of coefficient $r(p-r)$ (omit it for $r=0$), and use $d=R-r(p-r)$ single runs. If $\alpha$ is integral, $d=0$. Otherwise $d\le p-2r-2<\Delta$, since the next integer coefficient is $(r+1)(p-r-1)$. The integer $R$ is at most $\lfloor p^2/4\rfloor$, so $\alpha\le\lfloor p/2\rfloor$ and the next integer used here stays on the increasing branch.

For $R<h^2$ put $z=R/h^2$. Then $\Delta^2/h^2\le(25/16)(1+z)^2-4z\le9/4$ by convexity and the endpoint values on $[0,1]$. For $R\ge h^2$, the same bound $\Delta\le3h/2$ follows from $p_0\le5h/2$. Since $p-2r<\Delta+2$, $h\le u+1$ and $u>6$ in this case,
$$
E_k\le \Delta^2+(u+1)\Delta+3
\le(15/4)(u+1)^2+3
\le(15/4)u^2+9u.
$$
A zero remainder requires no extra pieces. Summing lengths over the widths gives base length $4\sum_k kN_k=2Pq_m$ and excess at most $(15/4)m^2\sum_{k<m/3}1/k+(3/2)m^2$. The last term bounds the contribution of at most $m/6$ widths with $k<m/6$. The omitted harmonic tail is at least $2/3$, since at least $2m/3$ terms remain and each is at least $1/m$. Thus the total length of the pieces is at most $2Pq_m+(15/4)m^2H_m-m^2\le P-m^2$. For $q_1>0$, every piece used contains a one and starts with at least $m$ zeros. In each cyclic piece cap every zero gap at $m$ and start it at a gap of length $m$. A forward distance between ones crossing a shortened gap remains larger than $m$, so capping preserves all prescribed overlaps and half-counts. Join the pieces and put all unused zeros at one join. At least $m^2$ zeros are added there, making this the unique longest zero run. A period shift must fix its starting position, so the least period is $P$. All resulting half-counts are exactly $M_j$. Replaying the word on the reversible edge gives uniform-phase deficit $Dq_j$ at the knots, linear interpolation between them, and zero positive gain.

Divisibility alone can fail. Take $t\equiv2\pmod4$, $P=6t$, $m=3t$, and $q_j=1/3$ for $1\le j\le m$. Then $L=6$ divides $P$. Half-counts are symmetric under replacing $j$ by $P-j$, so every nonzero shift would have half-count $t$. If the word has $w$ ones, summing one-to-zero comparisons over the nonzero shifts gives $w(P-w)=(P-1)t$, or $(w-3t)^2=t(3t+1)$. The right-hand side is two modulo four, which is impossible for a square.

#### Spectral obstructions and sparse cyclic periods {#sec-waist-finite-spacing-sparse-periods}

**ARGUED.** Full cyclic lag data constrain Fourier norms and give square and Eisenstein norm tests at orders two and three. Sparse half-counts admit an exact criterion in terms of short binary patterns. Let $x_i\in\{0,1\}$ be indexed modulo an integer $P\ge2$. Write $w=\sum_i x_i$ and $A_x(j)=\sum_i x_i x_{i+j}$. The half-mismatch count is $M_j=w-A_x(j)$. Fix nonnegative integers $N_k$ and prescribe $M_j=\sum_{k=1}^{K}N_k\min(j,k)$ for $0\le j\le m$, with $1\le K\le m$.

**Full cyclic lag data.** Assume $m\ge n=\lfloor P/2\rfloor$. Define the grouped coefficients $H_r=\sum_{\min(k,n)=r}N_k$ for $1\le r\le n$. For a nontrivial $P$th root of unity $z$, an exact realization satisfies

$$
\left|\sum_i x_i z^i\right|^2
  =\sum_{r=1}^n H_r\left|\sum_{h=0}^{r-1}z^h\right|^2 .
$$

Indeed $M_{P-j}=M_j$ by autocorrelation symmetry, so the prescribed values through $n$ determine one full period. A consecutive block of $r\le n$ ones has cyclic autocorrelation $r-\min(r,j,P-j)$ for $0\le j<P$. It follows that $A_x(j)$ differs from the sum of the block autocorrelations weighted by $H_r$ by the constant $w-\sum_r rH_r$. This constant vanishes under the Fourier transform at $z\ne1$, and expansion of the product gives the displayed identity. Summing the half-counts over the whole cycle separately gives $w(P-w)=\sum_r H_r r(P-r)$.

At $z=-1$ for even $P$, every odd block width contributes one and every even width contributes zero. Thus $\sum_{r\ \mathrm{odd}}H_r$ must equal the square of the difference between the numbers of ones at even and odd positions. When $3\mid P$, let $a,b,c$ count the ones in the three residue classes modulo three. At a primitive cube root, each block width indivisible by three contributes one and each width divisible by three contributes zero. The resulting necessary identity is $\sum_{3\nmid r}H_r=(a-c)^2-(a-c)(b-c)+(b-c)^2$.

For even $g\ge2$, take $p=4g^2+4g-1$, $P=gp$, $m=P/2$, and prescribe $M_j=t=2g^2$ for $1\le j\le m$. Then $q_j=2t/P$, the reduced denominator of $q_j/2=2g/p$ is $L=p$, and $1-2q_m=(4g^2-4g-1)/p>0$. The quotient $P/L=g$ is unbounded. The weight equation $w(P-w)=t(P-1)$ has the integer roots $g(2g+1)$ and $P-g(2g+1)$. The alternating Fourier coefficient forces the nonsquare $2g^2$ to be an integer square, excluding this period.

**Sparse half-counts.** Put $T=M_m=\sum_{k=1}^{K}kN_k$. Suppose $T\ge3$, $P>m$, $m\ge6T$, $m\ge2K-2$, and $\min(2m,P-1)>T(T+1)$. The prescribed half-counts have a realization if and only if a multiset of binary patterns satisfies the following conditions.

- Each pattern has a one at each end and inclusive span $s\le K$.
- Their total number of ones is $T$. For each $1\le j<K$, the sum of their internal forward one-to-one counts at lag $j$ equals $T-M_j$.
- The sum of $s+m$ over the patterns is at most $P$.

To prove necessity, complement the bits if needed so $w\le P/2$. This preserves all $M_j$ because the two mismatch directions have equal counts at every cyclic lag. Write $c=w-T\ge0$. The length-$m$ moving weights $U_i=\sum_{h=0}^{m-1}x_{i+h}$ have increments $x_{i+m}-x_i$. They have $T$ unit rises and $T$ unit falls. Their range is at most $T$, so each weight is at most $m/2+T$ since their mean is $mw/P\le m/2$. Count overlaps by summing over all starts at a one. This gives

$$
(m-1)c\le\sum_{j=1}^{m-1}A_x(j)=\sum_i x_i(U_i-1)
    \le w(m/2+T-1).
$$

Hence $w\le (m-1)T/(m/2-T)<3T$. If $c\ge1$, then $(c-1)(c-T(T-1))\le0$ since $c<2T$ and $T\ge3$. Expanding gives $w(w-1)\le cT(T+1)$. Every distinct residue in $\{\pm1,\ldots,\pm m\}$ has overlap at least $c$, by symmetry and $M_j\le T$. There are $\min(2m,P-1)$ such residues. Their total overlap cannot exceed $w(w-1)$, contradicting the strict hypothesis. Thus $w=T$.

There are no pairs of ones at lags $K,\ldots,m$, so consecutive ones on the cycle have forward gaps below $K$ or above $m$. A succession of gaps below $K$ cannot first reach distance $K$, since its first such distance would lie in $[K,2K-2]\subseteq[K,m]$. At least one gap exceeds $m$ because the full cycle has length $P>m$. Cutting at every long gap gives the claimed short patterns, with at least $m$ zeros between them. For $K=1$, each one already has a long gap on either side. Conversely, concatenate the patterns with $m$ zeros after each and place all surplus zeros in one gap. The internal counts give $A_x(j)=T-M_j$ for $j<K$. A pair of ones crossing any separating zero run, including the wrap around the word, requires a lag of at least $m+1$. Thus $A_x(j)=0$ for $K\le j\le m$. This proves the criterion at exact capacity as well.

For $K=3$, the four patterns $1,11,111,101$ contribute $(1,0,0),(0,1,0),(0,0,1),(3,-2,1)$ in the $(N_1,N_2,N_3)$ coordinates. This follows by converting their weights and their two internal positive-lag overlaps. If $d$ is the number of $101$ patterns, the other multiplicities are $N_1-3d,N_2+2d,N_3-d$, so $0\le d\le\min(N_3,\lfloor N_1/3\rfloor)$. The spans sum to $T+d$ and the pattern count to $N_1+N_2+N_3-d$. The exact capacity condition within the stated regime is therefore

$$
P\ge T+m(N_1+N_2+N_3)
      -(m-1)\min(N_3,\lfloor N_1/3\rfloor).
$$

For example, take $m=36$ and $(N_1,N_2,N_3)=(3,0,1)$. The minimum in this regime is $115$. The patterns $101,11,11$ separated by $36$ zeros each attain it. The three isolated ones and one consecutive triple would require $150$ ticks.

The strict overlap hypothesis can matter. The set $\{0,1,3,12,20,34,38,81,88,94,104,109\}$ in $\mathbb Z/133\mathbb Z$ has one ordered difference of each nonzero residue. For the 66 pairs $a<b$ in the set, the values $\min(b-a,133-b+a)$ are the integers $1$ through $66$, each once. Its word has flat half-count $11$ through $m=66$, but its weight is $12$ and the singleton capacity would be $737$. Here $\min(2m,P-1)=132=T(T+1)$, at equality in the counting hypothesis.

For the fixed reversible edge above, apply these tests to $M_j=Pq_j/2$. Each realizing word replays with lag deficit $Dq_j$ and zero positive gain under uniform phase. The sparse criterion therefore also decides feasibility at a prescribed clock period in this fixed-edge class.

#### A lower bound for any attaining integer trajectory

Let $J$ count the nonconstant gates in one period. At each such gate the deficit is at least $1/N$, since the unnormalized dot product is an integer strictly less than $N$. The one-gate formula at exact attainment gives $J/(NT)\le (u(\ell)+d_\ell)/\ell=O_H(\log(1/\ell))$. The period satisfies $T>H$ for sufficiently small $\ell$ by the preceding duration bound. Within $(0,T)$ the phase-averaged deficit $F$ is affine between the ordered nonzero differences of gate times modulo $T$. On each interval between such differences the pairs of states are fixed in each overlap piece, whose length has integer slope since its endpoints are fixed gate times or gate times shifted by the lag. Thus the slopes of $F$ lie in $a\mathbb Z$ with $a=1/(NT)$, and there are at most $J(J-1)$ breakpoints.

Take a fixed compact interval $I\subset(0,H)$ where $0<\mu\le -u''\le M_1$. Such an interval exists by the local cusp estimate. If $F$ is affine on a subinterval of $I$ of length $s$, the midpoint chord gap of $u$ is at least $\mu s^2/8$. It is at most $2d_\ell$ by the uniform error. Covering $I$ therefore requires at least $|I|\sqrt{\mu}/(4\sqrt{d_\ell})$ affine pieces, so $J=\Omega_H(\ell^{-1/4})$. Together with the gate-rate bound this makes $NT\to\infty$ uniformly over attaining paths.

The image $u'(I)$ has fixed positive length. For small $a$, the middle halves of its full lattice cells have total length at least one quarter of the image length. Their preimage in $I$ has length bounded below by a fixed positive constant because $u'$ is $M_1$-Lipschitz, and consists of $O_H(1+1/a)$ intervals because $u'$ is strictly decreasing. Subdivide these intervals at the breakpoints of $F$. On each piece the derivative of $u-F$ has constant sign and magnitude at least $a/4$. Its length is at most $8d_\ell/a$ by the uniform error. Consequently $1\le C_Hd_\ell NT(J^2+1+NT)\le C'_Hd_\ell (NT)^3(\log(1/\ell))^2$. Since $d_\ell=\Theta_H(\ell)$, this proves the lower bound. On the effective grid it reads $NP=\Omega_H(m^{4/3}/(\log m)^{2/3})$.

For a base-clock period of $B=T/h$ ticks, let $v_j$ be the integer state on cell $j$ and put $k=\ell/h$. Uniform phase at lag $\ell$ gives $NB(u(\ell)+d_\ell)=\sum_{j=0}^{B-1}(N-v_j\cdot v_{j+k\bmod B})$ by exact attainment. The sum is integral, so the reduced denominator of $N(u(\ell)+d_\ell)$ divides $B$.

#### A finite-field construction on 363 observed lags {#sec-waist-finite-spacing-period-729}

**ARGUED.** On a fixed legal reversible edge and clock, prescribe mismatch fractions $q_j=2M_j/P$ for $0\le j\le363$, where $P=729$ and $M_j=14\min(j,1)+2\min(j,7)$. Every realizing period is a multiple of $P$, and period $P$ is impossible. There is a word of least period $21P=15309$, and every positive multiple of $21P$ is also the least period of some realizing word. The minimum over all words lies between $2P$ and $21P$. A word of length $2P$ whose weight after complementation is $58$ cannot realize these observations, and weight $59$ is undecided; see [the period constructions on the original observation window](appendix-a-native-rh-waist-period-certificates.md#sec-waist-prime-power-period-witnesses).

For a cyclic word $x$ of length $L$ and weight $W$, let $A_x(j)=\sum_i x_i x_{i+j}$ and $H_x(j)=W-A_x(j)$. Thus $H_x(j)$ counts one-to-zero comparisons and $2H_x(j)/L$ is the mismatch fraction. The first lag requires $H_x(1)=16L/729$, giving $P\mid L$.

At $L=P$, complementation allows $W\le364$ and preserves $H_x$. The plateau gives $W=28+c$ with $c\ge0$. Up to reflection the sole unobserved lag is $364$. The reference profile with $H_x(364)=28$ has total $28P-112$. Indeed, an interval of $k$ ones has half-count $\min(j,k,P-j)$ at lag $j$ for $k=1,7$ and total $k(P-k)$, and the reference profile is the sum of fourteen width-one profiles and two width-seven profiles. Since the actual sum is $W(P-W)$,

$$
2(H_x(364)-28)=(c-1)(672-c).
$$

If $c=0$, the right side is $-672$ while the left side is at least $-56$. If $2\le c\le336$, the right side exceeds $2c$, while $H_x(364)\le W$ bounds the left side by $2c$. Thus $c=1$ and all half-counts are even. In characteristic two, let $X(z)=\sum_i x_i z^i$. At each $P$th root $\zeta$ the autocorrelation polynomial evaluates to $X(\zeta)X(\zeta^{-1})$. Since all its coefficients are $W$ modulo two, this value is zero at every nontrivial root. The congruence $2^{243}\equiv-1\bmod729$ follows by starting at $2\equiv-1\bmod3$ and cubing at each lift. Hence $X(\zeta^{-1})=X(\zeta)^{2^{243}}$, so $X$ vanishes at all $728$ distinct nontrivial roots. Its degree is at most $728$, so it is either zero or the sum $1+z+\cdots+z^{728}$. Both cases contradict $W=29$.

To construct a realizing word, use the two rows below. For each row let $G=1+gu$ in $\mathbb F_p[u]/(u^2-d)$, $h=\lceil363/k\rceil$, and $S$ be the set of marked labels. List the constant coefficients of $G^{e(t+i)}$ for $0\le i<p^2-1$, and write one exactly where the label belongs to $S$. Append a second piece with ones only at positions $h+(p+1)a$ for $a\in B$, counting positions from zero and ending at its last one. Stretch each bit of the joined word by $k$. In the resulting cycle cap every zero gap at $363$ and start at a capped gap.

| $k$ | $p$ | $d$ | $g$ | $e$ | $t$ | $S$ | $B$ | Capped length |
|---:|---:|---:|---:|---:|---:|---|---|---:|
| 1 | 97 | 5 | 6 | 235 | 26 | 31, 33, 37 | 0, 2–10, 12, 13 | 10922 |
| 7 | 19 | 2 | 9 | 7 | 5 | 2, 10 | 0, 1, 2, 4, 5, 7, 8, 10 | 4289 |

The interval $2$–$10$ in the table includes both endpoints. The nonsquare test $d^{(p-1)/2}=-1$ holds in both fields. The generator tests $G^{(p^2-1)/q}\ne1$ hold for $q\in\{2,3,7\}$ and $\{2,3,5\}$ respectively. In each row $\gcd(e,p^2-1)=1$. The constant coefficients $b_i$ of $G^i$ satisfy $b_0=b_1=1$ and $b_{i+2}=2b_{i+1}+(dg^2-1)b_i\bmod p$. The multiplier $dg^2-1$ reduces to $82$ modulo $97$ and $9$ modulo $19$. Reading the first $h$ labels at indices $e(t+i)\bmod(p^2-1)$ gives no marks in either row.

At a nonzero lag $s\le h$ with $p+1\nmid s$, the two label functionals are independent by the field argument above, with $G^e$ as generator. The first piece has weight $p|S|$ and overlap $|S|^2$ there. At $s=(p+1)v$ the second label is the first multiplied by $(G^{p+1})^{ev}$. The scalars $G^{p+1}$ are $15$ and $10$ respectively. For $v=1,2,3$ in the first row and $v=1,2$ in the second, these multiplications carry $S$ to sets disjoint from $S$, so the first-piece overlap is zero. The appended piece has overlap only at these multiples. Its overlap equals the number of pairs in $B$ at difference $v$, namely $9,9,9$ or $4,4$ respectively. Each piece starts with $h$ zeros, so at the specified lags a pair of ones never crosses a join. The combined overlap is therefore $|S|^2$ at every positive lag through $h$. The half-counts of the two combined pieces before stretching are the constants $291+12-9=294$ and $38+8-4=42$ at these lags and zero at lag zero.

In a stretched piece the count at $j=ak+b$, $0\le b<k$, is $(k-b)$ times the original count at $a$ plus $b$ times the count at $a+1$, with the second term omitted when $b=0$. The two pieces give $294\min(j,1)$ and $42\min(j,7)$ through lag $363$. Capping gaps preserves all these counts. Any forward distance between ones that crosses a shortened gap exceeds $363$ before and after capping. The length after capping is the sum of $1+\min(\text{gap},363)$ over the consecutive cyclic one positions obtained above. The two sums are $10922$ and $4289$. Each piece now begins with $363$ zeros and ends in one.

For any integer $r\ge1$, concatenate $r$ copies of each capped piece and add $98r$ zeros at the final join. All joins have at least $363$ zeros, so the half-counts add for every observed lag. They equal $21rM_j$ and the length equals $21rP$. The final join gives the unique longest cyclic zero run, of length $363+98r$. Any period shift must fix its starting position, so the least period is the full length. Uniform phase on the fixed edge gives the prescribed mismatch fractions and their affine interpolation, as in the preceding reversible replay construction.

### Recovering midpoint labels from three-point parities {#sec-waist-clock-three-point-parity}

After constructing integer clock periods, consider the inverse question on a fixed reversible edge. A crossing can execute its left and right quaternion actions in either order. The two orders reach the same endpoint and can pass through different midpoints. The endpoint word gives the crossing positions. The following result gives the binary read count for resolving the midpoint labels and permits zeros in the spectrum of the crossing indicator. [Native clock calibration and exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/61c7a4fde7f579d42394f75d6441b0f7eebce221/experiments/omega-waist-triple-period/calibrated-clock.md#recovering-ten-crossing-midpoints-with-six-pair-readings)

Let the coarse period be $p=4\cdot3^m$ with $m\ge1$, and let $S\subseteq\mathbb Z/p\mathbb Z$ be the crossing support. Each crossing has a binary midpoint label $\ell_i$. Coarse shifts $a,b$ correspond to microscopic offsets $(0,2a,2b)$ in odd phase. The read counts

$$
G_a(b)=\#\{i:\ i,i+a,i+b\in S,\ \ell_i\ne\ell_{i+a}\}.
$$

On the calibrated native edge, the first two states have signed Gram deficit $4/7$ exactly when they are different midpoints. Conditional on that comparison, the deficit from the first to the third state belongs to $\{0,4/7\}$ exactly when the third state is a midpoint. Thus $G_a(b)$ is available directly from the phase-resolved three-point statistics of the same history.

::: {.theorem #thm-ou-native-clock-three-point-parity title="Three-point parity recovery on a cyclic clock" status="written-proof" proof="pf-ou-native-clock-three-point-parity" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Three-point parity recovery on a cyclic clock, opening statement" request="https://github.com/the-omega-institute/trureturing-requests/issues/4481"}
Suppose exactly two or four sites in $S$ lack a partner at shift $p/2$. The parities of all $G_a(b)$ determine the labels on $S$ up to simultaneous exchange of the two labels.

If each antipodal pair has different labels, let $N$ count the pairs and singletons. The support $S$ alone selects $N-1$ reads whose parities recover the labels. Fewer than $N-1$ queries returning one bit each cannot recover every admissible assignment. The calibrated shortest native clock has coarse period $2916$ and ten crossings in three antipodal pairs and four singletons, so six reads are necessary and sufficient.
:::

::: {.proof #pf-ou-native-clock-three-point-parity}
Put $q=3^m$, set $c=1_S$, and take the difference in $\mathbb F_2$ of two candidate labelings. Denote it by $e$, extended by zero outside $S$. If all parity reads agree, translate the start so that the unequal-label comparison is between positions two and three. Then

$$
\sum_i c(i)\bigl(e(i+a)c(i+b)+c(i+a)e(i+b)\bigr)=0
$$

for every $a,b$. Write the coarse positions in $\mathbb Z/4\mathbb Z\times\mathbb Z/q\mathbb Z$ as $(j,r)$. Over $\mathbb F_2$ choose a primitive $q$-th root $\zeta$ in the splitting field. Put $C_k(U)=\sum_{j,r}c(j,r)U^j\zeta^{kr}$ and define the corresponding transform of $e$ as $E_k$. Transform the two shifts using $(U,\zeta^k)$ and $(V,\zeta^l)$. Taking the two shifted sites as independent summation variables gives the prefactor from the two negative translates of the start. In the ring with $U^4=V^4=1$ this yields

$$
C_{-k-l}((UV)^{-1})\bigl(E_k(U)C_l(V)+C_k(U)E_l(V)\bigr)=0 .
$$

Put $t=U+1$ and $s=V+1$, so $t^4=s^4=0$. An element with nonzero constant term is a unit. Antipodal sites share $r$ and differ by two in $j$, so both their constant and linear terms in $C_k(1+t)$ cancel.

**Nonzero fold.** Fold the unpaired sites modulo $q$, adding their indicators in $\mathbb F_2$. If the resulting polynomial $P$ is nonzero, its weight is two or four. The cyclotomic polynomial $\Phi_q(X)=1+X^{q/3}+X^{2q/3}$ is irreducible over $\mathbb F_2$ because the order of $2$ modulo $q$ is $2\cdot3^{m-1}$, which is the length of the Frobenius orbit of a primitive root. Start with $2^2-1=3$. If $2^{2\cdot3^{j-1}}-1$ is exactly divisible by $3^j$, cubing increases this exponent by exactly one. Together with the order bound from Euler's totient, this gives the stated order. Up to degree below $q$, every multiple of $\Phi_q$ has three identical coefficient blocks and weight divisible by three. Thus for $3\nmid k$ we have $C_k(1)=P(\zeta^k)\ne0$. Call such a $k$ a primitive frequency. When $l$ and $k+l$ are both primitive, cancel the unit prefactor and set $V=1$. This yields $E_k=\lambda_l C_k$ with $\lambda_l=E_l(1)/C_l(1)$.

**Zero fold.** At most two unpaired sites can project to one residue modulo $q$, since otherwise two of their $j$ coordinates differ by two. When there are two, their $j$ parities differ. Thus the unpaired sites occupy one or two residues modulo $q$, twice each. All $C_k(1)$ vanish, and the coefficient of degree one in $C_k(1+t)$ is either $\zeta^{kr_1}$ or $\zeta^{kr_1}+\zeta^{kr_2}$. The residues are distinct, so this coefficient is nonzero at primitive frequencies. When $k+l$ is primitive, the prefactor is $(t+s+ts)$ times a unit, since $(UV)^{-1}+1=(UV)^{-1}(t+s+ts)$. Cancel the unit and set $V=1$ to obtain $tC_k(U)E_l(1)=0$. For each $l$ the frequencies $k$ and $k+l$ can both be primitive for a suitable $k$. Of the two nonzero classes modulo three, at most one is excluded. The coefficient of $t^2$ forces $E_l(1)=0$.

Use $c_{k,i},e_{k,i}$ for the coefficients in $C_k(1+t),E_k(1+t)$ at degree $i$ and put $D_{ij}=e_{k,i}c_{l,j}+c_{k,i}e_{l,j}$. With $l$ and $k+l$ primitive, the coefficients of $t^2s,t^3s$ after unit cancellation give $D_{11}=D_{21}=0$. Apply the second equality at $k=l$, so $2l$ is still primitive. It gives $e_{l,2}=\lambda_l c_{l,2}$ with $\lambda_l=e_{l,1}/c_{l,1}$. Hence for the original $k,l$ we also have $D_{22}=0$. Comparing the coefficient of $t^3s^2$ gives $D_{31}+D_{22}+D_{21}=0$, so $D_{31}=0$. The three vanishing $D_{i1}$ give $E_k=\lambda_l C_k$.

**Excluding translation.** For $k,l$ in the same nonzero class modulo three their sum is primitive and $C_k\ne0$, so $\lambda_l$ is constant on that class. If for some $3\mid k$ the polynomial $C_k$ is nonzero, comparison with either class forces the ratios to agree. In the remaining case, $C_k,E_k$ both vanish at all frequencies with $3\mid k$. Frobenius squares the coefficients in $U$ and doubles the frequency, so the two class ratios are squares of one another. If distinct they are $\zeta^{q/3}$ and $\zeta^{-q/3}$. Multiplying by these ratios on the two nonzero classes amounts to translating the odd coordinate by $q/3$ or $-q/3$ while keeping the coordinate modulo four. On the other hand, vanishing at the multiples of three, by Fourier inversion at order $q/3$, makes the indicator sum, for each fixed $j$, zero on each triple $r,r+q/3,r+2q/3$. Every occupied triple has two sites, so either translation sends one outside $S$. This contradicts the support of $e$.

The ratios therefore agree and belong to $\mathbb F_2$. Inverting the odd coordinate gives $e=0$ or $e=c$. When antipodal labels differ, fixing one representative label leaves $N-1$ free bits. Every count parity is an affine linear form in these bits with coefficients given by $S$. Since the whole set of reads distinguishes all assignments, its coefficient matrix has rank $N-1$, and choosing a basis fixes the reads in advance. Even adaptively, $d$ binary queries give at most $2^d$ transcripts, so at least $N-1$ are needed. At $p=2916$, the native shortest calibration gives three antipodal pairs with different labels and four singletons, so $N=7$. For each fixed calibrated endpoint word, these three relations are the entire midpoint constraint in the phase correction. At each crossing the two orders of the left and right actions choose its midpoint and have the same endpoint action. Assign a different odd prime tag to each holding run and each crossing midpoint. The first-enabled holding rule counts down within a run, and the two rules indexed by its tags execute the chosen order before passing to the next run. Thus every compatible midpoint assignment gives a legal exact integer return for the same endpoint word, including all $2^6=64$ choices modulo global exchange. [Calibration and crossing classification](https://github.com/the-omega-institute/trureturing-experiments/blob/61c7a4fde7f579d42394f75d6441b0f7eebce221/experiments/omega-waist-triple-period/calibrated-clock.md#recovering-ten-crossing-midpoints-with-six-pair-readings)
:::

If the whole support consists of antipodal pairs with different labels, starts $i$ and $i+p/2$ contribute equally and every parity read is zero. Six singletons can also give ambiguity. At $p=12$, take $S=\{0,1,4,5,8,9\}$. The zero labeling and the labeling that marks only $0,4$ have identical parities. Here $c$ has period four. After changing variables to the position carrying $e$ in the earlier sum, its other two factors are unchanged by translation by four, and the two marks cancel. [Pinned written proof](https://github.com/the-omega-institute/trureturing-experiments/blob/0ddf1133857fb42e88d2b44e683b33b8ed30aa67/experiments/omega-waist-triple-period/midpoint-parity-proof.md)

A read returns the parity of an exact phase count, whose acquisition covers the odd starts of a whole period. The maximum time difference within one query is a separate bound. Cut the three cyclic positions at their largest gap while preserving the role of the tested pair and the third state. Any query can then be made across at most $4p/3$ microscopic steps. For a fixed support, add independent equations in increasing order of span. The first span with full rank is the minimum for parity decoding. The family with identical endpoints and identical full pair statistics shows that the three-point read retains half-step order information lost by the endpoint action and the pair statistics. [Exact row selection and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/3c899c4c84c5f3601cd9425d8778b0b67a1332d8/experiments/omega-waist-triple-period/midpoint-budget.md#span-of-the-six-count-decoder) · [Common pair-law examples](https://github.com/the-omega-institute/trureturing-experiments/blob/2fc930e4fec8409fa8a051f2e945d899ca34bc0f/experiments/omega-waist-triple-period/midpoint-span.md)
