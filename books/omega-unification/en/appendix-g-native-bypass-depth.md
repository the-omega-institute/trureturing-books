# Native bypass depth for Poisson clock comparisons

The balanced routes have a common terminal clock. At the calibrated prefix shutter their relative delay is $D>0$. In one comparison, both arms use the same hidden signed zero ordinate and retain one carrier. The native recipe selects the declared coherent Hurwitz word endpoints and carrier preparation before the bypass pair is selected. Each history retains its ordered subset of the slots. The ideal comparison between histories whose lengths differ by $j$ has dark probability $p_j^*(D)$. A finite cutoff uses the normalized signed Poisson law through height $T$. [Prefix-clock gap](appendix-g-calibrated-path-noise.md#ou-actual-balanced-prefix-clock) · [Native endpoint model and literal rotation](appendix-g-calibrated-path-noise.md#ou-actual-balanced-native-phase-resolution)

## Seven slots are necessary and sufficient for the full spectrum {#ou-native-bypass-seven-slots}

Put $p_j^*(D)=(1-F(jD))/2$ and $b_D=D\log(1/D)/(8Z)$. For sufficiently small $D$, the native words match every bypass probability through six slots. Seven slots give a maximum probability gap of order $b_D$, even if the native words can vary by slot. With one repeated word the exact best maximum error at depth seven is $(p_7^*-p_5^*)/2$.

The small-lag derivative gives
$$
 p_j^*=\frac{jD}{8Z}\bigl[\log(1/D)+1-\gamma_{\rm E}-\log(2\pi)-\log j\bigr]+O(D^2)
$$
for fixed $j>0$. The strict discrete convexity of $j\log j$, extended by zero at $j=0$, makes the first six increments of $p_j^*$ positive and decreasing. For $1\le s\le6$, the normalized indicator of $s$ consecutive cells of a twelve-cycle has shift autocorrelation $1-\min(d_{12}(j),s)/s$, where $d_{12}$ is distance to $12\mathbb Z$. Its Fourier weights are a probability law on the twelve roots, so the native repeated-word experiment realizes the dark curve $\min(d_{12}(j),s)/(2s)$. A fixed real unit vector in the $\pi/6$ rotation plane of the literal endpoint suffices. Use the corresponding powers of that endpoint for the sampled root. For any six desired values with decreasing nonnegative increments $t_j$, put $t_7=0$ and mix these curves with weights $2s(t_s-t_{s+1})$. Their total is twice the sixth value. Complete the mixture by the identity if that value is at most $1/2$. Applying this to $p_j^*$ matches all six counts, including comparisons between any two bypass histories.

At depth seven a repeated word has equal fifth and seventh dark probabilities by the twelfth-root identity. Set their common value to $z=(p_5^*+p_7^*)/2$. Use $jz/5$ for $1\le j\le5$ and $z$ for the sixth value in the preceding mixture. The first four errors divided by $b_D$ tend to $j/5$, the sixth tends to zero and the fifth and seventh are equidistant from their targets. This attains the stated optimum.

For varying words let $v_k$ be the prefix output and $A_7$ the last word. For $k\le6$ compare $\{1,\ldots,k\}$ with $\{1,\ldots,k-1,7\}$. Their ideal dark probabilities vanish. If the native ones are $q_k$, the square-root distances between the native prefix probabilities and those of repeated $A_7$ are bounded by $\sum_{k\le\min(j,6)}\sqrt{q_k}$ by telescoping in the space of square-integrable carrier vectors. The repeated fifth and seventh probabilities agree, so the gap of the square roots of the native fifth and seventh prefix probabilities is at most $11\sqrt{\epsilon}$ if all test errors are at most $\epsilon$. For $\epsilon=o(b_D)$ the same gap divided by $\sqrt{b_D}$ tends to $\sqrt7-\sqrt5$. This yields a positive lower bound on $\epsilon/b_D$, and the identity recipe gives an upper bound of that order. At known independent flip rate $r$ with $a=1-2r>0$, the raw draw count at fixed confidence has order $(r+a b_D)/(a^2b_D^2)$. Empirical means on the eight tests attain it by Bernoulli variance and monotonicity. The identity recipe gives the matching lower bound by the squared Hellinger distance of Bernoulli means $r$ and $r+O(a b_D)$.

## Large finite cutoff and the six-slot transition {#ou-native-bypass-large-cutoff}

Let $p_j^T$ be the dark probabilities of the normalized law through $T$. For $TD\to\infty$, six slots match exactly if all inverse Fourier weights of $1-2p_{d_{12}(j)}^T$ are nonnegative. Equal-count checks with the final word force the same criterion for varying words. Write $W=Z-Z_T\sim\log T/(2\pi T)$. The near-one Landau estimate and partial summation make the omitted cosine sum $o(W)$ at each lag $jD$ with $1\le j\le6$. Thus every nonzero Fourier weight changes from its full-spectrum value by $-W/(12Z)+o(W)$ inside the common normalization factor $Z/Z_T$. At the nonzero even modes $k=2,4,6$, the full weights are $D L_k/(48Z)+O(D^2)$ by the small-lag formula. Here $L_2=5\log5-4\log2$, $L_4=12\log3-5\log5-4\log2$ and $L_6=26\log2-10\log5$ follow by summing $d_{12}(j)\log d_{12}(j)\cos(2\pi kj/12)$. Mode six has the smallest positive coefficient. The odd weights have order $b_D$ and the zero weight tends to one. Therefore six slots match for $TD/\log(1/D)$ tending above $\lambda_*=2/(\pi L_6)$, and fail to match for a limit below $\lambda_*$. Five slots always match in this regime. Lower the unused sixth moment by a sufficiently large constant times $W$ to restore the even weights while the odd weights remain positive. Seven slots always distinguish, since $p_j^T/b_D\to j$.

In the critical window put $\ell=\log(1/D)$, $x=TD$, $\xi=x/\lambda_*-\ell-\log\ell$ and $S(x)=2\sum_{j=1}^5(-1)^j\sin(jx)/j+\sin(6x)/6$. For bounded $\xi$ the only deciding weight satisfies
$$
 \frac{24\pi Z\lambda_*\ell}{D}w_6^T
 =\xi-\log\lambda_*-1+\log(2\pi)+S(x)/\lambda_*+o(1).
$$
Indeed the zero-count density gives $W=(\log T+1-\log(2\pi))/(2\pi T)+O(\log T/T^2)$. For the omitted cosine at lag $jD$, integrate this density against $\cos(jDt)/t^2$ twice by parts. The leading tail is $-\log(T/(2\pi))\sin(jDT)/(2\pi jDT^2)$. The two integrations and the zero-count remainder cost $O(\log T/(D^2T^3)+\log T/T^2+D\log T/T)=o(D/\ell)$. In the sixth Fourier mode the coefficients of these tails are $-(-1)^m/(12Z)$ for $j=d_{12}(m)>0$. Substitution gives the formula. Strict signs decide exact matching. At zero first-order margin the exact inverse Fourier test applies.

## Minimum bypass depth at a bounded scaled cutoff {#ou-native-bypass-bounded-cutoff}

Use the same coherent bypass model. Let $T$ be the zero cutoff and $D$ the calibrated one-slot lag. When $D\downarrow0$ and $TD\to a_0\in(0,\infty)$, the smallest slot count that separates the ideal dark probabilities from all common native recipes is as follows, away from the four threshold values.

| Range of $a_0$ | Minimum slot count |
| --- | --- |
| $(0,\alpha_2)$ | 2 |
| $(\alpha_2,\alpha_3)$ | 3 |
| $(\alpha_3,\alpha_4)$ | 4 |
| $(\alpha_4,\alpha_5)$ | 5 |
| $(\alpha_5,\infty)$ with finite $a_0$ | 6 |

The thresholds lie respectively in $(0.924619006,0.924619007)$, $(0.955998483,0.955998484)$, $(1.869963485,1.869963486)$ and $(2.004668380,2.004668381)$. If $TD\to0$ and the retained spectrum is nonempty, the first two ideal probabilities have ratio tending to $4$, and two slots suffice.

At depth $n$ the equal-count bypass checks compare $\{1,\ldots,j\}$ and $\{1,\ldots,j-1,n\}$ for $1\le j<n$. Exact matching forces these outputs to agree almost surely on the common prepared carrier. With $A_n$ the last native endpoint and $v_j$ the prefix outputs, this gives $v_j=A_nv_{j-1}$, and the final relation holds by definition. Thus the first $n$ prefix dark probabilities must come from one repeated word. A recipe that samples a twelfth root and repeats its native representative attains every bypass probability once those prefix statistics agree.

For $n\le6$, put $z=(-1,-\sqrt3/2,-1/2,0,1/2,\sqrt3/2)$ and $C_j(x)=\cos(j\arccos x)$. The realizable prefix probabilities are nonnegative combinations of the six columns $( (1-C_j(z_i))/2 )_{j=1}^n$ with total coefficient at most one, with the remaining probability assigned to identity. For the targets tending to zero the first component alone bounds this sum by $2p_1^T/(1-\sqrt3/2)$, so cone membership suffices. For every polynomial $Q$ of degree at most $n-1$, expand
$$
 (1-x)Q(x)=\sum_{j=1}^n\beta_j(1-C_j(x)).
$$
The corresponding linear functional $\sum_j\beta_j p_j^T$ is nonnegative on the cone exactly when $Q(z_i)\ge0$ for all six nodes. Its dual cone is pointed with dimension $n$. Each extreme ray has $n-1$ independent active evaluations, since fewer leave a nontrivial two-sided perturbation and $n$ distinct zeros force the polynomial to vanish. Thus its generators are the oriented products of $n-1$ distinct node factors for which all other node evaluations have the same sign. This gives $2,6,8,9,6$ tests in depths two through six.

Write $\ell=\log(1/D)$ and $a=TD$. The finite-band zero-count expansion, applied to the finitely many lags $jD$, gives
$$
 \sum_j\beta_j p_j^T=\frac{D}{4\pi Z_T}\bigl[\ell F_Q(a)+G_Q(a)\bigr]+O(D^2\ell),
$$
where
$$
 F_Q(a)=\int_0^a\frac{(1-\cos t)Q(\cos t)}{t^2}\,dt,\qquad
 G_Q(a)=\int_0^a\frac{(1-\cos t)Q(\cos t)}{t^2}\log\!\frac{t}{2\pi}\,dt .
$$
The error is uniform on any fixed compact interval of positive scaled cutoffs. Each $\beta_j$ contributes $j\operatorname{Si}(ja)-(1-\cos(ja))/a$ to $F_Q$, with its coefficient. All positive phase roots of $F_Q'$ are on the grid $k\pi/6$, so endpoint signs certify every intervening monotone interval. Integration by parts gives the bound
$$
 \left|F_Q(a)-\frac{\pi}{2}\sum_j j\beta_j+\frac{\sum_j\beta_j}{a}\right|
 \le \frac{2}{a^2}\sum_j\frac{|\beta_j|}{j}.
$$
It certifies the tail once the constant term or the reciprocal term dominates the error.

Enumerating the products in $\mathbb Q(\sqrt3)$ and enclosing the finite sine-integral evaluations gives the following crossing list. The digit strings denote the vanishing nodes in the stated order of $z$. Every listed root crosses from negative to positive, and the parenthesized intervals enclose the roots.

| Depth | Vanishing nodes | Crossing intervals |
| --- | --- | --- |
| 2 | 6 | $(0.924619006,0.924619007)$ |
| 3 | 16 | $(0.955998483,0.955998484)$ |
| 4 | 126, 236, 346, 456 | $(0.998121532,0.998121533)$, $(1.016149645,1.016149646)$, $(1.090592948,1.090592949)$, $(1.869963485,1.869963486)$ |
| 5 | 1236, 1346, 1456 | $(1.073871272,1.073871273)$, $(1.195060422,1.195060423)$, $(2.004668380,2.004668381)$ |

The other tests at depths two through five remain positive for every $a>0$. At depth six the products with vanishing nodes $12346$, $12456$ and $23456$ are negative for every finite $a>0$ after integration, and the other three integrals are positive. Thus $\alpha_n$ is the last crossing at depth $n$ for $2\le n\le5$. On either strict side of a crossing the cone decision persists for small $D$.

At $a\to\alpha_n$, let $Q_n$ be its controlling product. Its root is simple since it lies strictly within a monotone grid interval. The sign of the exact facet is positive when $\ell(a-\alpha_n)$ lies a fixed amount above $-G_{Q_n}(\alpha_n)/F_{Q_n}'(\alpha_n)$ and negative when it lies a fixed amount below. In the four depths these shift coefficients are enclosed in $(-0.330480,-0.330478)$, $(-0.3859923,-0.3859919)$, $(-0.26481,-0.26479)$ and $(-0.52464,-0.52462)$. They follow by integrating the cosine power series in $G_Q$ termwise and bounding the factorial tail by a geometric series. At a vanishing first-order margin the same finite cone test applies to the actual probabilities.
