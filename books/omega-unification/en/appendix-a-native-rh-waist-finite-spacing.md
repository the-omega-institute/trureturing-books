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
