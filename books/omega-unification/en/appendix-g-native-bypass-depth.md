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

## Linear probability margins for varying native words {#ou-native-bypass-linear-facet-margin}

Near the bounded-cutoff thresholds at depths four and five, and near the large-cutoff threshold at depth six, let $g$ be the violation of the controlling inequality. The best maximum probability error of a common native recipe is of order $g$, including recipes with varying words. The controlling products vanish at nodes $456$, $1456$ and $23456$ in the increasing order of the six cosine nodes. The last product tests the Fourier weight at $-1$. The repeated-word construction gives the upper bound. The lower bound comes from measured linear inequalities valid for all tuples.

Let $E(U,V)=(U-V)^*(U-V)/4$ and let $P$ be the sum of these operators over equal-count bypass pairs. On $K=\ker P$, the output of every history of length $m$ is $B^mv$, where $B$ is the final endpoint. If $R_m=E(B^m,I)$ and the facet coefficients are $\beta_m$, put $R=\sum_m\beta_m R_m$. This spectral operator is positive. A linear combination $M$ of measured operators with the same coefficients on the ideal probabilities compresses to $R$ on $K$. It suffices to arrange $Mv=0$ on $K\cap\ker R$. On the positive part of the compression, its quadratic form absorbs the cross terms with $K^\perp$. On $K^\perp$, $P$ is positive definite. Hence $M+CP$ is positive for a finite $C$, which can be common to all tuples since the alphabet is finite. The ideal equal-count probabilities are zero, so the inequality bounds $g$ by a constant times the maximum observed error.

For $v\in K\cap\ker R$, let $W$ be its cyclic subspace under $B$. The two real rotation cosines of a bilateral endpoint are $\cos(\alpha+\beta),\cos(\alpha-\beta)$ for factor angles in $\{0,\pi/3,\pi/2,2\pi/3,\pi\}$. With a central factor they coincide. The other unordered pairs are $\{1,-1/2\}$, $\{-1,1/2\}$, $\{-1,1\}$ and $\{-\sqrt3/2,\sqrt3/2\}$. At depths four and five, if $v$ lies on the primitive $\sqrt3/2$ rotation plane, its endpoint stabilizer is trivial. A real unit vector in this plane conjugates a body diagonal to a coordinate axis, or conversely. An extra stabilizing pair would conjugate two native axes of the same type. For coordinate axes the dot products with the reference axis on the two sides would lie in $\{0,\pm1\}$ and $\{\pm1/\sqrt3\}$. For body diagonals they would lie in $\{\pm1,\pm1/3\}$ and $\{\pm1/\sqrt3\}$. In both cases this is impossible. Singleton equivalence then forces every word to equal $B$.

At the remaining saturated vectors, the late words act as $B$ on $W$. For a word at position $j$, equal-count comparisons give its action on $v,Bv,\ldots,B^{j-1}v$. At depth four the remaining cyclic dimension is at most two, and at depth five it is at most three. The last three slots therefore suffice at either depth. At depth six the last four suffice. If $v,Bv,B^2v$ are independent, an orientation-preserving orthogonal map of a four-dimensional carrier agreeing with $B$ on them equals $B$. Otherwise the cyclic dimension is at most two.

Let $C_m$ compare the last $m$ late slots with empty. For an early block $X$ of length $e$, let $D(X,k)$ compare $X$ followed by $\max(-k,0)$ late slots against $\max(k,0)$ late slots alone. Write $L_X=X^*-B^{-e}$ with $X$ now the product of that block, and $\Delta(X,k)=D(X,k)-C_{|e-k|}$ when the latter count uses late slots alone. On the selected vectors,
$$
 C_m v=R_m v,\qquad D(X,k)v=R_{|e-k|}v-L_XB^kv/4.
$$
This follows by expanding the two cross terms, using the inverse late action on $W$ and the forward relation $Xv=B^ev$.

At depth four take $X=A_1$. The base representative is $\sum_{m\le3}\beta_m C_m+\beta_4D(X,-3)$. Subtract $\beta_4\Delta(X,3)$. On the rotation types with cosine $1/2$ or $1$, $B^{-3}v=B^3v$. On the cosine-zero type those powers are $\pm Bv$, both killed by $L_X$. The corrected representative therefore agrees with $R$ on the saturated vectors.

At depth five take $G=A_1$, $X=A_2$ and $Y=A_2A_1$. Subtract $\beta_4\Delta(X,3)$ and
$$
 \beta_5[\Delta(Y,3)+\Delta(G,0)+\Delta(G,3)-\Delta(G,-1)-\Delta(G,2)]
$$
from the base $\sum_{m\le3}\beta_m C_m+\beta_4D(X,-3)+\beta_5D(Y,-3)$. To verify this, the remaining types obey $B^3v=-v$, $B^2v=v$ or $B^2v=-v$. The first two give $B^{-3}v=B^3v$. On the last, their difference is $2Bv$, and $L_Y=L_GB^{-1}$ on $W$. The polynomial $1+B^3-B^{-1}-B^2$ is zero on the first two types and equals twice the identity on the last. Also $L_XBv=0$. These identities cancel both deviations from $R$.

At depth six use $\sum_{m\le4}\beta_m C_m+\beta_5D(X,-4)+\beta_6D(Y,-4)$ with the same early blocks. On the primitive type or the pair $\{1,-1/2\}$, $B^{-4}v$ equals $-B^2v$ or $B^2v$ respectively, and both $L_X,L_Y$ kill $B^2v$. On the remaining single rotation types, of cosine 0 or $1/2$, $L_X$ kills $W$, $L_Y=L_GB^{-1}$ on $W$, and $B^{-5}v$ equals $-Bv$ or $Bv$. Thus the base representative already agrees with $R$. This finishes the linear inequalities at all three depths.

With independent known flip rate $r$ and $a=1-2r>0$, the sharp number of shots in these obstructed transition windows is $(r+as)/(a^2g^2)$ in order, where $s$ is the largest positive-count ideal probability and $g=o(s)$. For the upper bound the linear inequality gives one fixed-scale discrepant mean among finitely many tests. Empirical acceptance at the ideal means and Bernoulli monotonicity control both errors at the claimed budget. For the lower bound a repeated-word repair lies within $O(g)$ on the positive counts and agrees on all equal counts. The ideal and repaired positive rates are all of order $s$, so their per-shot squared Hellinger distance is $O(a^2g^2/(r+as))$, also conditional on the setting in adaptive selection.

## The vanishing leading margin at the six-slot cutoff {#ou-native-bypass-zero-leading-margin}

Keep $\ell,x,\lambda_*,\xi,S$ from the large-cutoff window. Let $a_j=2(-1)^j$ for $1\le j\le5$ and $a_6=1$, so that $S(x)=\sum_j a_j\sin(jx)/j$. Put $C(x)=\sum_j a_j\cos(jx)/j^2$, $c_0=\log\lambda_*+1-\log(2\pi)$ and $\Xi=\xi-c_0+S(x)/\lambda_*$. Uniformly for bounded $\xi$, the deciding weight satisfies
$$
 \frac{24\pi Z_Tx}{D}w_6^T
 =\Xi+\frac{-\log\ell-\xi+(c_0-1-\xi)S(x)/\lambda_*-2C(x)/\lambda_*^2}{\ell}
   +O\!\left(\frac{(\log\ell)^2}{\ell^2}\right).
$$
If $\Xi=0$, or more generally $\Xi=o(\log\ell/\ell)$, the weight is negative. Six slots are the minimum separating depth and the optimal maximum probability error has order $D\log\ell/\ell^2$ even for varying words. At zero detector flip noise the sharp shot count then has order $\ell^5/[D(\log\ell)^2]$ from the linear facet bound.

Let $L=\log(T/(2\pi))$. The inverse transform gives $(Z_T/Z)w_6^T=w_6^\infty-[W+\sum_j a_j K_j]/(12Z)$, where $W$ is omitted spectral mass before normalization and $K_j$ is the corresponding cosine-weighted tail. The zero-count density gives $W=D(L+1)/(2\pi x)+O(\log T/T^2)$. With $f(u)=(\ell+\log(u/(2\pi)))/u^2$, it gives $K_j=D\int_x^\infty f(u)\cos(ju)\,du/(2\pi)+O(\log T/T^2+D\log T/T)$. Two integrations by parts give boundary terms $-f(x)\sin(jx)/j$ and $-f'(x)\cos(jx)/j^2$. A third integration bounds the remaining integral by $O((\ell+\log x)/x^4)$. Including $w_6^\infty=D/(24\pi Z\lambda_*)+O(D^2)$ yields
$$
 \frac{24\pi Z_Tx}{D}w_6^T
 =x/\lambda_*-L-1+(L/x)S(x)+((1-2L)/x^2)C(x)+O(\ell^{-2}).
$$
Expanding $x=\lambda_*(\ell+\log\ell+\xi)$ gives the claimed formula.

Let $M=\max_x|S(x)|$. At fixed $\xi=c_0-M/\lambda_*$ the leading margin is nonpositive and the second term makes it negative for all sufficiently small $D$. At fixed $\xi=c_0+M/\lambda_*$ both signs occur on subsequences. The phase $x\bmod 2\pi$ can be held at any chosen point by taking a sequence of $\ell$ values. At a minimizer of $S$, the second term forces a negative sign, while any phase strictly above that minimum gives a positive sign.

## How many times can the six-slot cutoff switch? {#ou-native-bypass-cutoff-switches}

In the critical window keep $\ell=\log(1/D)$, $\lambda=\lambda_*$ and $c_0=\log\lambda+1-\log(2\pi)$. Set $y=TD+\pi$, $b_\ell=\lambda(\ell+\log\ell+c_0)+\pi$, $\eta_\ell=\lambda\log\ell/\ell$ and
$$
 H(y)=y+2\sum_{m=1}^5\frac{\sin(my)}m+\frac{\sin(6y)}6.
$$
Let $r_\ell$ be $b_\ell$ reduced modulo $2\pi$ to $[0,2\pi)$. Put $\delta_j=|H(j\pi/6)-\pi|$ for $1\le j\le5$. These values decrease from approximately $0.547711$ through $0.275742$, $0.162537$, $0.094570$ and $0.044030$. When $r_\ell$ stays a fixed distance from the ten levels $\pi\pm\delta_j$, the exact number of switches between six-slot matching and failure over all nonempty cutoffs is
$$
 1+2\,\#\{j:|r_\ell-\pi|<\delta_j\}.
$$
All counts $1,3,5,7,9,11$ occur. A central phase gives five bounded matching intervals followed by a final matching ray.

The inverse-transform weight satisfies the exact inclusive identity
$$
 Z_Tw_6^T=\frac1{12}\sum_{0<\gamma\le T}
 \frac{m_\gamma}{\gamma^2+1/4}H'(D\gamma+\pi),\qquad
 H'(y)=1+2\sum_{m=1}^5\cos(my)+\cos(6y)=\sin(6y)\cot(y/2).
$$
The constant terms in the inverse transform cancel. The cosine terms pair at distances $j$ and $12-j$, with single terms at zero and six. This gives the identity and shows that the actual unnormalized weight is monotone on each constant-sign interval of $H'$.

The genuine extrema within one period are $y=j\pi/6$ for $j=1,\ldots,5,7,\ldots,11$. The central point $y=\pi$ lies on a strictly decreasing branch. The levels in the first half alternate above and below $\pi$, with displacements of the absolute sizes $\delta_j$. The reflected levels follow from $H(2\pi-y)=2\pi-H(y)$. These finite signs are obtained by substituting the exact trigonometric values. In particular $H$ stays between zero and $2\pi$ on the period. Each successive local minimum below $\pi$ adds two crossings of a horizontal level, starting with one crossing near zero. Reflection treats levels above $\pi$.

The second-order weight formula in the preceding section gives
$$
 \frac{24\pi\lambda Z_TTD}{D}w_6^T
   =H(y)-b_\ell-\eta_\ell+O(1/\ell)
$$
for bounded critical offset. At the turning endpoints separated from $r_\ell$, this gives the actual signs. Monotonicity of the inclusive partial sum gives one switch between adjacent endpoints of opposite signs and zero between endpoints of the same sign. Near a phase wrap the two outer pieces join to one increasing interval. The other Fourier weights are positive in the critical region. Outside it, the six-slot negative facet for bounded $TD$ and the leading large-cutoff sign exclude extra switches. At $TD\to0$ every included ordinate contributes a negative term directly through $H'(\pi+D\gamma)$.

At a true extremum $y_j$ let $e_j=H(y_j)$. If $(r_\ell-e_j+\eta_\ell)/\eta_\ell\to\chi\ne0$, two switches occur near a maximum when $\chi<0$ or near a minimum when $\chi>0$. Their offsets have magnitude asymptotic to $\sqrt{2|\chi|\eta_\ell/|H''(y_j)|}$. The other signs give no nearby switch. The quadratic expansion about $y_j$ gives these offsets, and the exact increment controls their uniqueness. In the finer regime $\ell(r_\ell-e_j+\eta_\ell)\to\rho$, replace $\chi\eta_\ell$ by $(\rho-\rho_j)/\ell$ for $\rho\ne\rho_j$, where
$$
 \rho_j=-\lambda c_0+\frac{S(y_j-\pi)^2-2C(y_j-\pi)}{\lambda}.
$$
Here $S$ and $C$ are the sine and cosine functions from the preceding section. The formula follows by evaluating its $1/\ell$ term at the extremum. At $r_\ell=\pi$ the central switch has offset $-\eta_\ell^{1/3}(1+o(1))$ from $\pi$ in its period, since $H(\pi+s)=\pi-s^3+O(s^5)$. The other ten switches have simple limiting roots.

## Predicting the zero occurrence at a cutoff switch {#ou-native-bypass-switch-ordinate}

Write $N_+(T)$ for the inclusive positive zero count with multiplicities. The Riemann–Siegel count without its argument term is $N_0(T)=1+\vartheta(T)/\pi$, where $\vartheta(T)=\operatorname{Im}\log\Gamma(1/4+iT/2)-(T/2)\log\pi$ with continuous log Gamma. Write $E_+(T)=N_+(T)-N_0(T)$. At a zero ordinate $\gamma$ of multiplicity $m$, the source convention averages one-sided limits. The inclusive quantities are $N_+(\gamma)=N_{\mathrm{mid}}(\gamma)+m/2$ and $E_+(\gamma)=S_{\mathrm{mid}}(\gamma)+m/2=S(\gamma+)$. Off the ordinates $E_+=S$. The pointwise bound extends by right limits and the integral is unchanged by these point values. The frozen classical RH [@thm-ou-ch03-imported-rh] supplies the hypothesis for Theorems 1 and 2 of Carneiro, Chandee and Milinovich, which give $E_+(T)=O(\log T/\log\log T)$ and $A(T)=\int_3^T E_+(t)\,dt=O(\log T/(\log\log T)^2)$. [Argument estimates](https://arxiv.org/abs/1309.1526)

In the critical window put $g_D(t)=H'(Dt+\pi)/(t^2+1/4)$ and
$$
 V_D(T)=Zw_6^\infty-\frac1{12}\int_T^\infty g_D(t)N_0'(t)\,dt.
$$
This uses the exact full weight from the integrated explicit formula, since all six lags lie below $\log 2$. The weight at the actual cutoff satisfies, uniformly also at zero ordinates,
$$
 Z_Tw_6^T=V_D(T)+\frac{g_D(T)E_+(T)}{12}
                 +O\!\left(\frac{D^3}{(\log\ell)^2}\right).
$$
Indeed, by the exact inclusion rule the difference from $V_D$ is $-\int_{(T,\infty)}g_D\,dE_+/12$. The boundary term is $g_D(T)E_+(T)/12$ with the included endpoint convention. To bound the remaining $\int_T^\infty g_D'E_+$, integrate by parts against $A$. The derivative bounds $|g_D'|=O(D/t^2+t^{-3})$ and $|g_D''|=O(D^2/t^2+D/t^3+t^{-4})$ and the estimate on $A$ give the displayed remainder since $TD\asymp\ell$. [Full Poisson characteristic function](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-rh-phase)

Let $T_*$ be a root of $V_D$ on one of the strict switch branches. Suppose $|H'(DT_*+\pi)|\ge c\ell^{-A_0}$ for fixed $A_0\ge0$ and $c>0$. Put $n_*=N_0(T_*)$ and $\epsilon_D=CD\ell^{2+A_0}/(\log\ell)^2$ for a sufficiently large fixed $C$. The switch lies within $O(1/\log\ell)$ of $T_*$. If $n_*$ is farther than $\epsilon_D$ from every integer, it occurs at the zero of occurrence number $\lceil n_*\rceil$. Otherwise the two integers $\lceil n_*-\epsilon_D\rceil$ and $\lceil n_*+\epsilon_D\rceil$ bound the possible occurrence numbers. The ordinate of occurrence $k$ is $\gamma_k=\inf\{T>0 \mid N_+(T)\ge k\}$. Adjacent indices can give the same ordinate when its multiplicity exceeds one.

For the height bracket use $V_D'=g_D N_0'/12$, $N_0'\asymp\ell$, and the argument bound on $E_+$. On intervals $|T-T_*|\le K/\log\ell$ the relative change of $g_D$ is $o(1)$, since $g_D'/g_D=O(D\ell^{A_0}+1/T)$. A sufficiently large fixed $K$ gives opposite signs at the two endpoints. Divide the weight formula there by $g_D/12$ and set $q(T)=N_0(T)-12V_D(T)/g_D(T)$. Its derivative is $12V_D g_D'/g_D^2$ because the other derivatives cancel. Using $V_D/g_D=O(\ell|T-T_*|)$ gives $q(T)=n_*+O(D\ell^{1+A_0}/(\log\ell)^2)$. Therefore the sign of the actual normalized weight divided by $g_D$ agrees with that of $N_+(T)-n_*$ whenever the latter exceeds the error $\epsilon_D$ in magnitude. Monotonicity of the exact inclusion rule yields the occurrence assertion.

On a regular simple branch, where $|H'|$ is bounded below, the fraction of logarithmic lags in a fixed-length interval $[L,L+c]$ for which rounding leaves two candidates is $O(e^{-L}L^2/(\log L)^2)$. To see this use the predictor in the scaled variable $x=DT$. After normalization by $24\pi/D$ its $x$ derivative at the root has magnitude of order $1/\ell$. The $\ell$ derivative is $O(1/\ell)$ by differentiating the density $N_0'(u/D)$ in the scaled integral. The derivative of the full term divided by $D$ is $O(D\ell)$ by the prime-free explicit formula, whose $D\log D$ term cancels in mode six. Thus $x_*'=O(1)$ and the count $N_0(e^\ell x_*)$ increases with derivative of order $e^\ell\ell^2$. Each band of width $2\epsilon_D$ around an integer therefore pulls back to a set of length $O(\epsilon_D/(e^L L^2))$, and there are $O(e^L L^2)$ such bands.

At $\ell=40$ a finite certificate locates a switch at positive zero occurrence number $23{,}249{,}198{,}162{,}734{,}239{,}666$. Use the elementary density $L'(t)=\log(t/(2\pi))/(2\pi)$ with $L(t)=(t/(2\pi))[\log(t/(2\pi))-1]+7/8$ and replace $t^2+1/4$ by $t^2$ in the predictor. For each oscillating term the tail in the scaled variable $u=Dt$ can be integrated along $u=x+iv$, $v\ge0$. The analytic integrand in the right half-plane has exponential damping along this ray, and its horizontal boundary integral at infinity vanishes. Interval quadrature and bisection enclose a root of this elementary predictor at $x=15.55132676505551085722292$ with radius below $4\cdot10^{-24}$. Its count $L(x/D)$ lies between $23249198162734239665.3907$ and $23249198162734239665.3908$.

To transfer that result to the finite spectrum set $Q_+=N_+-L$ and let $T_*$ be the elementary predictor root in height units. Section 2 and footnote 1 of Brent–Platt–Trudgian give $|Q_+(t)|\le0.28\log t$ by right limits. Their Lemma 2 and (10) yield $|\int_T^t Q_+|\le5+\log t$ for $t\ge T$ in this range. Throughout $|T-T_*|\le10$, one has $3\cdot10^{18}<T<4\cdot10^{18}$, $H'(DT+\pi)>1$ and $6<L'(T)<8$. With $g_0(t)=H'(Dt+\pi)/t^2$, twice integrating the discrepancy gives the endpoint correction $g_0(T)Q_+(T)$ for $12Z_Tw_6^T$, with residual below $10^{-10}$ in units of $g_0(T)$. Indeed $|H'|,|H''|,|H'''|$ are bounded by $12,36,146$ and the remaining integrals are bounded by integrating $(146D^2/t^2+144D/t^3+123/t^4)(5+\log t)$. The extra denominator error at the endpoint is at most $3\log(T)/T^4$. The weight has opposite signs at $T_*\pm10$. Its normalized sign within the bracket agrees with that of $N_+(T)-L(T_*)$, since the derivative cancellation above bounds the further drift by less than $10^{-9}$ and $L(T_*)$ is separated from both adjacent integers. The same explicit estimates keep the other Fourier weights positive throughout the bracket. The stated ordinal is therefore the actual inclusive switch in this bracket. [Explicit counting bounds](https://arxiv.org/abs/2009.13791)

## Fixed-budget separation with comparable flip noise {#ou-native-bypass-comparable-noise}

Consider the obstructed six-slot cutoff with ideal probability $p_j$ for count difference $j$. Put $b=D\ell/(8Z)$ and $g=-w_6^T>0$. Assume $g=o(b)$, $p_j/b\to j$, and the other Fourier weights are positive and much larger than $g$. Let the independent, known flip rate satisfy $r/b\to\rho>0$, and put $a=1-2r$. The ideal reported mean and variance of test $i$ are $q_i=r+a p_{j(i)}$ and $V_i=q_i(1-q_i)$. Here $j(i)$ is the absolute count difference.

Let $C$ be the convex set of common native dark-probability vectors $y$ on all pairs of histories, and set
$$
d=\min_{y\in C}\max_i \frac{a|y_i-p_{j(i)}|}{\sqrt{V_i}} .
$$
The minimum exists because $C$ is the convex hull of the compact sets of density-matrix predictions for the finitely many native tuples. If $d\sqrt n\to\tau\in(0,\infty)$, the minimum possible maximum error after at most $n$ shots tends to $\Phi(-\tau/2)$, where $\Phi$ is the standard normal distribution function. This allows tests that choose each comparison from the previous observations.

The linear facet bound gives $d\gtrsim g/\sqrt b$. Moving spectral mass $g$ from mode zero to mode six gives a repeated-word alternative and the reverse bound. Separate the standardized alternative shifts from the open cube of radius $d$ by weights of total absolute mass one. Allocate the main shots in proportion to their absolute weights. A preliminary batch of $o(n)$ shots rejects means outside a shrinking relative neighborhood of the ideal means. Both the ideal and the remaining nearby alternatives give score variance $(1+o(1))/n$. The score means are respectively zero and at least $d$. Individual centered score contributions are $O(1/(n\sqrt b))$, which gives the normal limit uniformly because $nb\to\infty$. The threshold $d/2$ gives the upper bound.

For the adaptive lower bound take a closest native recipe. At the selected setting the standardized shift $\delta_i$ has absolute value at most $d$. Under the ideal and this recipe the one-bit log likelihood ratio has respective means $-\delta_i^2/2+o(d^2)$ and $\delta_i^2/2+o(d^2)$, with variance $\delta_i^2+o(d^2)$ under both. These Taylor estimates are uniform since every mean has order $b$ and the shifts are $O(g)$. Enlarge the experiment by giving the tester a Gaussian observation of variance $d^2-\delta_i^2$ with respective means minus and plus half that variance. Its log density ratio is the observation itself. After any early decision fill the unused budget with observations ignored by the original test. The conditional variances of the augmented log likelihood sum to $\tau^2+o(1)$. The bit contributions are $O(g/b)$, and the Gaussian fourth moments sum to $O(nd^4)=o(1)$. The martingale normal limit gives respective log likelihood means $-\tau^2/2$ and $\tau^2/2$ and variance $\tau^2$. Equal-prior testing in the enlarged experiment gives the required lower bound.

To express the constant at the facet, let $v_i=(1-(-1)^{j(i)})/2$ be the pure sixth-mode profile. The repaired point $p+gv$ lies in the face $F$ with equal-count probabilities zero and sixth Fourier weight zero. Synchronization identifies $F$ with the simplex of the six remaining symmetric spectral types. Let $K$ be the closed tangent cone of $C$ at any relative-interior point $f_0$ of $F$. Then
$$
\frac{d\sqrt b}{a g}\longrightarrow
\kappa(\rho)=\inf_{k\in K}\max_i\frac{|v_i+k_i|}{\sqrt{\rho+j(i)}}.
$$
The tangent cone is constant on the relative interior of a face. Each scaled displacement from the repaired point lies in that cone. Conversely, for fixed $t\ge0$ and $y\in C$, the displaced point $(p+gv)+gt(y-f_0)$ lies in $C$ for small $g$. The barycentric coefficients of $(p+gv)-gt f_0$ are then nonnegative since every coefficient of the repaired point is much larger than $g$. Taking limits over these radial directions proves the formula. The leading shot budget at maximum error $\alpha\in(0,1/2)$ is $4[\Phi^{-1}(1-\alpha)]^2 b/(a^2g^2\kappa(\rho)^2)$.

Write $B_\rho=\sum_{j=1}^6|\beta_j|\sqrt{\rho+j}$ using the sixth Fourier coefficients. Repeated words have separation constant $1/B_\rho$. The full native model has strictly smaller separation. On the literal rotation plane of angle $\pi/6$, assign exponent six to two uniformly selected slots and exponent eight to the other four. The mean dark probabilities of a positive-difference test depend only on the two exclusive subset sizes. Among all such tests, take the largest mean for each odd difference and the smallest for each even difference. These six values are $(5/6,13/30,23/60,3/4,1/12,3/4)$, with signed score $-31/360$. They follow by averaging the cosine of the relative exponent over the fifteen placements. The largest equal-count mean is $3/10$.

Denote this native profile by $y$, its six extremal values by $c_j$, and put $\mu=31/360$. The stationary shift $z_j=\operatorname{sgn}(\beta_j)\sqrt{\rho+j}/B_\rho$ has sixth coefficient one. For $\eta=\sqrt\rho/(\mu\sqrt\rho+(3/10)B_\rho)$, the displacement with positive-count coordinates $(1-\eta\mu)z_j+\eta(y_i-c_j)$ and equal-count coordinates $\eta y_i$ belongs to $v+K$. The stationary part has sixth coefficient one and $y$ lies in $K$ since the zero vector is a vertex of $F$. The signed change within a positive-count row is downward by at most $\eta(3/20)$, the largest row range. This is less than the baseline signed coordinate. The equal-count coordinates have standardized magnitudes bounded by $(3/10)\eta/\sqrt\rho$. Thus $\kappa(\rho)\le 1/[B_\rho+(31/108)\sqrt\rho]$, giving a strict increase in the leading shot budget for any $\rho>0$.

## The exact noise constant for commuting native endpoints {#ou-native-bypass-commuting-noise}

In each realization, suppose the six native endpoints commute. Their joint phases are twelfth roots of unity. Conversely the literal $\pi/6$ rotation plane realizes any tuple of six such phases by native powers. If $M_j$ averages the $j$-slot comparisons against the empty history and $Q$ averages three slots against their complementary three, then
$$
\sum_{j=1}^6 \beta_j M_j+LQ\ge0,\qquad L=\frac{17+10\sqrt3}{18}.
$$
On a joint eigenstate the dark probability is half of one minus the cosine of the relative phase. The two averages are symmetric in the six exponents. The finite certificate covers all $\binom{17}{6}=12{,}376$ phase multisets. Multiply the left side by $1440$. It has integer coordinates in $1,\sqrt3$ since the twelve values of twice the cosine do. The certificate compares opposite-sign terms by squaring and gives 19 equality multisets. Joint spectral mixtures and classical randomization preserve the inequality.

To see sharpness, take $y$ to be a positive linear combination of uniform permutations of the two exponent multisets $(1,1,1,1,7,7)$ and $(4,5,5,5,5,5)$, with coefficients $5/8$ and $8+4\sqrt3$. For this commuting profile, common slots cancel. At equal counts the values for exclusive sizes one, two and three are $2/3,1,1$. Write $c_j$ for the nested value at difference $j$. It is the largest in its row for odd $j$ and the smallest for even $j$, and $\sum_j\beta_j c_j=-L$. Thus any sign-conforming collection of moment coefficients with the same row totals has value at most $-L$ on $y$. Its nonnegative synchronization coefficients must sum to at least $L$.

The commuting tangent constant is
$$
\kappa_{\mathrm{comm}}(\rho)=\frac{1}{B_\rho+L\sqrt{\rho}} .
$$
The inequality gives a dual certificate of weighted norm $B_\rho+L\sqrt\rho$ normalized to one on the sixth-mode profile $v$. For the reverse bound, the tangent cone contains both $y$ and the span of the stationary facet. Set $z_j=\operatorname{sgn}(\beta_j)\sqrt{\rho+j}/B_\rho$ and $\eta=\sqrt\rho/(B_\rho+L\sqrt\rho)$. Form a displacement in $v+K$ with positive-count coordinates $(1-\eta L)z_j+\eta(y_i-c_j)$ and equal-count coordinates $\eta y_i$. The stationary part has sixth coefficient one. The signed change from $(1-\eta L)z_j$ is downward by at most $\eta\sqrt3/3$, the largest row range. Every standardized coordinate has absolute value at most $1/(B_\rho+L\sqrt\rho)$. The same displacement is available in the full model, so this value bounds its separation from above.

The complementary-triple comparison alone can miss the obstruction from ordered products. Take $A(x)=x(-i)$ and $B(x)=ix(-j)$ with slots $(A,B,B,B,B,A)$. They obey $A^2=-I$, $B^2=I$ and $AB=-BA$. Each complementary pair of triples applies the same operator, either $A$ or $B$, so $Q=0$. On the carrier $(1-k)/\sqrt2$, a selected history with zero, one or two occurrences of $A$ has dark probability respectively zero, $1/2$, or the indicator that its length is even. This gives $M_j=(1/6,1/3,3/10,2/3,1/6,1)_j$ and a signed moment value of $-13/45$. Equality against the two-multiset witness forces a full-group certificate at the commuting budget to place its synchronization weight on exclusive sizes two and three. Vanishing on the first multiset gives $T=2U$, where $U$ is its synchronization mass on size two and $T$ is its absolute moment mass on exclusive sizes $(5,1)$. In particular the uniform moments above, which have $T=0$, preclude any synchronization-only repair at budget $L$.

## Observation cost near an inclusive zero-count switch {#ou-native-bypass-noise-at-switch-ordinate}

Use a regular predictor root $T_*$ in the critical window with $DT_*/\ell\to\lambda$ and $h_*=H'(DT_*+\pi)$ bounded away from zero in absolute value. For a cutoff $T$ within its $O(1/\log\ell)$ bracket, put $\Delta=N_+(T)-N_0(T_*)$. Assume $h_*\Delta<0$ and $|\Delta|\gg D\ell^2/(\log\ell)^2$. The signed ordinal estimate and the relative stability of $g_D$ throughout this bracket give
$$
-w_6^T \sim \frac{|h_*\Delta|\,D^2}{12 Z\lambda^2\ell^2}.
$$
Indeed $12Z_Tw_6^T/g_D(T)=\Delta+O(D\ell^2/(\log\ell)^2)$ and $g_D(T)\sim h_*D^2/(\lambda^2\ell^2)$. The pointwise count error within the bracket gives $|\Delta|=O(\ell/\log\ell)$, so the deficit is $o(D)$. The other nonzero even weights have positive leading terms of order $D$, while the odd weights are of order $D\ell$ and the zero weight tends to one.

Let the known flip rate obey $r/b\to\rho>0$ for $b=D\ell/(8Z)$ and set $a=1-2r$. Substituting this deficit into the fixed-budget minimax law yields
$$
n_{\alpha}\sim
\frac{72Z\lambda^4[\Phi^{-1}(1-\alpha)]^2\ell^5}
     {a^2\kappa(\rho)^2 h_*^2\Delta^2 D^3}
\quad\text{for }0<\alpha<1/2.
$$
The formula uses the full native tangent constant $\kappa(\rho)$. The corresponding commuting-endpoint model uses $\kappa_{\mathrm{comm}}(\rho)$. Both laws allow adaptive comparison settings and use a common recipe sampled freshly in each shot.

A fixed nonzero $|\Delta|$ gives order $\ell^5/D^3$. To attain it, take any regular branch over fixed-length log-lag intervals tending to infinity. The count $n_*(\ell)=N_0(T_*(\ell))$ increases with derivative of order $e^\ell\ell^2$. Its image on an interval $[\ell_0,\ell_0+c]$ has length of order $e^{\ell_0}\ell_0^2$. Every zero count jump there is $O(\ell_0/\log\ell_0)$, by the left and right RH argument bounds, so there are attained counts $k=N_+(\gamma)$ in the middle half of the image. Fix $c_0'>0$. Invert the predictor count to set $n_*(\ell)=k+\operatorname{sgn}(h_*)c_0'$ and take the actual cutoff $T=\gamma$. The two smoothed counts differ by $O(\ell/\log\ell)$, and both heights have order $e^\ell\ell$. The derivative $N_0'$ between them has order $\ell$, so the cutoff lies in the required bracket for a sufficiently large fixed constant. This gives $\Delta=-\operatorname{sgn}(h_*)c_0'$ with all multiplicities included. On the balanced orthogonal routes at the calibrated shutter, $D$ is of order the cube of the common total length, so the corresponding order in physical length $L$ is $L^{-9}\log^5(1/L)$. [Calibrated prefix-clock lag](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

## A strict gap between the full and commuting models {#ou-native-bypass-full-noise-strict}

In the full native model, $\kappa(\rho)<\kappa_{\rm comm}(\rho)$ for every $\rho>0$. To prove this, normalize a putative optimal dual coefficient system to take value one on the stationary sixth mode. Equality against the two-multiset displacement forces the coefficient sign on each positive row to be the sign of $\beta_j$, with row total $\beta_j$. Equal-count coefficients are nonnegative and sum to $L$. Let $m_{HJ}$ be the absolute coefficient of histories $H,J$, oriented by decreasing length. Put $a=|H\setminus J|$, $b=|J\setminus H|$ and $j=a-b$. The only supported $(a,b)$ are $(1,0),(2,0),(3,0),(4,0),(5,0),(6,0),(4,1),(5,1),(2,2),(3,3)$, as these are the coordinates attaining the weighted maximum of the displacement.

The functional must vanish on every placement of $(1,1,1,1,7,7)$ and $(4,5,5,5,5,5)$ because both have positive weight in the witness. It also vanishes on every placement of $(5,5,5,5,11,11)$. In the latter two-exception mixture, the average score agrees with that of $(1,1,1,1,7,7)$. The even cosines agree, and the two odd rows where they differ have equal mass and the same parity law on a singleton and its complement. For each exceptional pair $P$, subtract the two zero equations for bases one and five. This shows that the sum over $P$ of the difference between row-one singleton mass and row-five missing-singleton mass is zero. Hence their difference $d_i$ vanishes at each slot $i$.

Adding the same equations shows that $\sum_{|e\cap P|=1}x_e=0$, where $x_e$ is row-two mass with exclusive pair $e$, minus nested row-four mass with missing pair $e$, minus twice the equal-count $2+2$ mass with missing pair $e$. Indeed, the phase sign is $(-1)^{|P\cap(H\mathbin{\triangle}J)|}$, and a complementary pair has the same parity. The equations force $x_e=0$. If $s_i=\sum_{e\ni i}x_e$, the equation at $\{i,j\}$ reads $s_i+s_j-2x_{\{i,j\}}=0$. Summing at each vertex and then over all vertices gives $\sum_i s_i=0$, $s_i=0$ and $x_e=0$.

Consider the ordered tuple $(A,B,B,B,B,B)$ of native endpoints. In coordinates $(1,i,j,k)$ their twice-matrices are
$$
2A=\begin{pmatrix}0&0&0&-2\\0&-2&0&0\\-2&0&0&0\\0&0&-2&0\end{pmatrix},
\qquad
2B=\begin{pmatrix}1&1&1&1\\1&-1&1&-1\\-1&1&1&-1\\1&1&-1&-1\end{pmatrix}.
$$
The doubled left and right unit factors are $((-1,-1,-1,1),(1,1,-1,1))$ for $A$ and $((0,0,-2,0),(1,-1,-1,1))$ for $B$. On the carrier direction $x=(3,-5,3,-1)$ let $E_{HJ}$ be the dark operator, using full chronological products including shared slots. Write $t=\sqrt3$ and $\sigma_j=\operatorname{sgn}(\beta_j)$ for $j>0$, with $\sigma_0=1$.

Form a linear combination of the coefficient equations. Use row multipliers $(192-8t,-56+8t,104-8t,-152+16t,0,-256+48t)$ and equal-count multiplier $-32+16t$. Multiply the first slot identity $d_1=0$ by $-16t$ and the other slot identities by $-24$. Multiply the five identities $x_{\{1,i\}}=0$ by $-16+8t$ and the zero score on the placement $(4,5,5,5,5,5)$ by $128+32t$. Let $Q_{HJ}$ be the coefficient of $m_{HJ}$ in this linear combination. The nonzero cases of $4(Q_{HJ}-8\sigma_jx^\top E_{HJ}x)$ are as follows. The columns describe whether slot one is absent, shared, or exclusive to $H$ or $J$.

| $(a,b)$ | Absent or shared | Exclusive to $H$ | Exclusive to $J$ |
| --- | --- | --- | --- |
| $(1,0)$ | $-224+160t$ | $0$ | |
| $(3,0)$ | $-32+32t$ | $0$ | |
| $(4,0)$ | $128-64t$ | $256-128t$ | |
| $(4,1)$ | $-32+32t$ | $0$ | $-64+64t$ |
| $(5,1)$ | | $256-128t$ | $0$ |

All other supported entries are zero. These identities follow by multiplying the two matrices in chronological order for the 921 supported pairs. Every residual is nonnegative. Summing the inequalities against $m_{HJ}$ gives
$$
8x^\top\Big(\sum_{H,J}\sigma_j m_{HJ}E_{HJ}\Big)x
\le -\frac{152}{9}+8\sqrt3<0 .
$$
This violates positivity on the normalized state $xx^\top/44$. The weighted dual maximum is attained, so equality with the commuting bound is impossible at any positive noise ratio. The leading shot budget is strictly larger for the full model.

## Exact lag tuning at an attained zero count {#ou-native-bypass-exact-lag-tuning}

Fix the inclusive cutoff height $T$ and vary the log lag $\ell=\log(1/D)$. Write $U=Z_T w_6^T$ and $h(x)=H'(x+\pi)$. In the critical window $x=DT=\lambda(\ell+\log\ell+O(1))$, the actual finite sum satisfies
$$
\partial_\ell U(T,\ell)=-\frac{D h(x)}{24\pi\lambda}
+O\!\left(\frac{D\log\ell}{\ell}\right).
$$
For the proof differentiate the finite sum before comparing it to the smooth count. The derivative kernel for $12U$ is $k_D(t)=-Dt\,h'(Dt)/(t^2+1/4)$. Inclusive Stieltjes integration by parts, using $N_+-N_0=O(1+\log(2+t))$, bounds the error of replacing the count measure by $N_0'(t)dt$ by $O(D^2\ell^2)$. The kernel derivative is $O(D^2/t)$ on $1\le t\le 1/D$ and $O(D^2/t+D/t^2)$ up to $T$. On $t\le1$, use $h'(0)=0$. Stirling and $|h'(Dt)|\lesssim\min(Dt,1)$ allow replacing the density by $\log(t/(2\pi))/(2\pi)$ and the denominator by $t^2$, with integrated error $O(D^2)$. This gives $-D/(2\pi)$ times the integral of $h'(u)[\ell+\log(u/(2\pi))]/u$ from zero to $x$ for $12\partial_\ell U$.

The complete integral to infinity is $1/\lambda$. To verify it, use the sine Mellin integral $\Gamma(s)\sin(\pi s/2)j^{-s}$ and differentiate at $s=0$. The nonlogarithmic terms cancel because $\sum_j j a_j=0$ for $h(u)=1+\sum_j a_j\cos(ju)$. The remaining identity is $\sum_j j a_j\log j=26\log 2-10\log 5$. Integration by parts against $h(u)-1$ bounds the tail by its boundary term $-(h(x)-1)[\ell+\log(x/(2\pi))]/x$ plus $O((\ell+\log x)/x^2)$. The ratio in the boundary term is $1/\lambda+O(\log\ell/\ell)$, proving the derivative.

On a regular branch let $n_*(\ell)=N_0(T_*(\ell))$ and let $k=N_+(\gamma)$ be an attained count in the middle half of its image. Write $\ell_k$ for the solution of $n_*(\ell_k)=k$. Hold $T=\gamma$ fixed. The two lags with predictor counts $k-u$ and $k+u$, for any fixed $u>0$, have opposite exact sixth-weight signs for large $\ell_k$. They lie in the ordinal bracket by the RH pointwise count bound. The derivative above keeps a strict sign throughout this interval, so there is exactly one zero $\widehat\ell_k$ there. The ordinal remainder and $n_*'(\ell)\asymp e^\ell\ell^2$ imply
$$
|\widehat\ell_k-\ell_k|=O\!\left(\frac{e^{-2\ell_k}}{(\log\ell_k)^2}\right).
$$
Regular intervals exist around the lags solving $\lambda(\ell+\log\ell+c_0)=(2m+1)\pi$. At $x=(2m+1)\pi$ the sine correction vanishes and $h=12$. The critical-window expansion brackets a root in a fixed phase neighborhood for all log lags in a short fixed interval about each such value. The smooth predictor is monotone there. This construction uses cumulative counts, so zero multiplicities are included.

Put $\Delta_\ell=\ell-\widehat\ell_k$ and $\widehat h=h(e^{-\widehat\ell_k}\gamma)$. On the obstructed side within the tuning interval, the derivative gives $-w_6^\gamma\sim D|\widehat h\Delta_\ell|/(24\pi Z\lambda)$, uniformly for arbitrarily small nonzero $\Delta_\ell$. With comparable flip noise and the same conventions for $a,\rho,\kappa(\rho)$, the shot budget is therefore
$$
n_\alpha\sim
\frac{288\pi^2 Z\lambda^2[\Phi^{-1}(1-\alpha)]^2\ell}
     {a^2\kappa(\rho)^2\widehat h^2D\,\Delta_\ell^2}.
$$
This formula also applies inside the exceptional band of the ordinal rounding rule.

For the balanced orthogonal routes, let $L$ be the common total length and $D(L)=d_0L^3+O(L^4)$ at the calibrated post-join shutter, with $d_0>0$. The matching construction and the two post-join prefixes vary smoothly in $L$. The signed gap has a smooth cubic expansion and fixed nonzero sign for small positive $L$, so $d\log(1/D)/dL=-3/L+O(1)$. At tuned length $\widehat L$ the exact endpoint, transport and terminal-clock equalities all hold. If $\Delta_L=L-\widehat L$ stays in the preceding tuning interval, the budget becomes
$$
n_\alpha\sim
\frac{96\pi^2 Z\lambda^2[\Phi^{-1}(1-\alpha)]^2\log(1/\widehat L)}
     {a^2\kappa(\rho)^2\widehat h^2 d_0\widehat L\,\Delta_L^2}.
$$
The actual tuned length differs from the length predicted by $n_*(\ell)=k$ by $O(\widehat L^7/(\log\log(1/\widehat L))^2)$. The shot model uses the calibrated coherent comparison with a fresh common signed mark on the two arms. [Calibrated post-join shutter](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

## An explicit gap at every positive noise ratio {#ou-native-bypass-uniform-noise-gap}

For every $\rho>0$ the full native test satisfies
$$
\frac{1}{\kappa(\rho)}\ge B_\rho+(L+1/25000)\sqrt\rho .
$$
The fixed-confidence shot budget is therefore greater than the commuting budget by a factor of at least $[1+\sqrt\rho/(25000(B_\rho+L\sqrt\rho))]^2$ in the limit. Here $L=(17+10\sqrt3)/18$ is the synchronization mass from the commuting proof.

Normalize a valid full dual $c$ to have value one at the sixth mode and weighted norm $C$. Its signed totals in the six positive-count rows are $\beta_j$. Replacing negative equal-count coefficients by absolute values preserves the norm and adds positive operators. Put $C_{\rm comm}=B_\rho+L\sqrt\rho$ and $\delta=(C-C_{\rm comm})/\sqrt\rho$. On the known commuting-optimal displacement $x$, the positive-count coordinates of $C_{\rm comm}x$ have row sign and signed magnitudes $\sqrt{\rho+j}-\sqrt\rho\,s_i$, with $s_i$ the row slack of the two-multiset witness $y$. The equal-count coordinates are $\sqrt\rho\,y_i$. The value of $c$ at $x$ is $1+\sqrt\rho\,c(y)/C_{\rm comm}$. Thus $0\le c(y)\le\delta$, and the loss in the weighted norm inequality is at most $\delta\sqrt\rho$.

Every wrong-sign positive-count coefficient loses at least $\sqrt\rho$ times its absolute mass because $s_i\le\sqrt3/3<1$. Every correctly signed coefficient outside the equality support loses at least $\sqrt\rho/7$ times its absolute mass. Indeed the smallest positive witness slack is $\sqrt3/12>1/7$. Delete both kinds of coefficients, obtaining a functional $c'$ on the 921 supported coordinates and omitting mass $w\le7\delta$. If $M$ is the original equal-count mass, $c(y)\le M-L+w$ since the wrong-sign contributions are at most $w$. Thus the surviving equal-count mass is at least $L-2w$.

For a two-element set $P$, let $A_P,A'_P$ be the phase profiles with exponent six above bases one and five on the slots of $P$, respectively. Let $B_i$ be the profile with exponent four at $i$ and five elsewhere. Nonnegativity on the two mixtures in $y$ gives $c(A_P)\le24\delta$ and $c(B_i)\le\delta$. The average values on the two base mixtures differ by at most $2w$. Their nested odd-row shifts cancel against the signed row totals, and only the omitted positions on row one can spoil that cancellation. Hence $c(A'_P)\le234\delta$. After deletion the three bounds in absolute value are $31\delta,241\delta,8\delta$ respectively.

In the two pointwise parity equations, the constant term changes by at most $w$ from its value zero at exact row totals. Taking their difference bounds each two-slot sum of slot residuals by $164\delta$, hence each individual residual by $246\delta$. Taking their sum bounds each sum of pair residuals crossing $P$ by $290\delta$. If $e_{ij}$ is a pair residual and $d_i=\sum_{j\ne i}e_{ij}$, the crossing sum is $d_i+d_j-2e_{ij}$. Summing these equations at each slot and then over the six slots gives $|e_{ij}|<1420\delta$. The positive row mass errors have total absolute value at most $w$.

Apply the exact coordinate table for the single native tuple to $c'$. Its bound at equality is $-152/9+8\sqrt3<-3$ in the coordinate normalization $8x_0^\top E_i x_0$, where $\|x_0\|^2=44$. The positive-row, slot, pair and phase multipliers give errors bounded respectively by $256w$, $148(246\delta)$, $15(1420\delta)$ and $184(8\delta)$. The equal-count multiplier lies between $-5$ and zero, so the loss of equal-count mass costs at most $10w$. Restoring the omitted coefficients costs at most $352w$. Positivity on the tuple then requires $0<-3+63506\delta$, so $\delta>1/25000$. Minimizing $C$ gives the reciprocal bound.

## The fixed-budget constant when detector flips dominate {#ou-native-bypass-detector-dominated}

Keep the same six-slot experiment with $p_j/b\to j$, deficit $g=-w_6^T>0$, $g=o(b)$, and the other spectral weights much larger than $g$. Let the known flip probability satisfy $r/b\to\infty$ and $r<1/2$. Write $a=1-2r$, $v_r=r(1-r)$ and $\kappa_\infty=\inf_{k\in K}\|v+k\|_\infty$ for the unweighted distance to the same native tangent cone. This regime includes fixed positive $r$ and sequences approaching $1/2$ from below. The standardized separation $d$ satisfies $d\sim ag\kappa_\infty/\sqrt{v_r}$ since all ideal reported variances are asymptotic to $v_r$. The radial displacement argument at the facet applies with this limiting norm. The existing synchronization inequality gives $\kappa_\infty>0$.

For a prescribed $n$ with $d\sqrt n\to\tau\in(0,\infty)$, separation from the open standardized cube gives score weights of absolute sum one. Screen the reported means within bands of width $\varepsilon r$, with $\varepsilon\to0$ slowly and $ag/(\varepsilon r)\to0$. Bernoulli variances at the band edges are $O(r)$, so a slowly growing multiple of $1/(\varepsilon^2r)$ shots per setting suffices and costs $o(n)$. Among the remaining nearby alternatives all variance ratios tend to one. Allocate the remaining shots in proportion to the absolute score weights. The resulting score has means zero and at least $d$ under the two hypotheses, variance $(1+o(1))/n$, and largest normalized contribution $O(1/\sqrt{nr})=o(1)$. The threshold $d/2$ attains maximum error $\Phi(-\tau/2)+o(1)$.

For the lower bound use a closest native profile. Its standardized shifts $\delta_i$ obey $|\delta_i|\le d$. The one-bit log likelihood ratio has conditional means $\mp\delta_i^2/2+o(d^2)$ under the ideal and alternative laws and variance $\delta_i^2+o(d^2)$ under both. The estimates are uniform because the raw shifts are $O(ag)=o(r)$, and the increments are bounded by $O(ag/r)$. Add conditional Gaussian observations of variance $d^2-\delta_i^2$ with means minus and plus half this variance, and fill any budget left after an early decision. The augmented likelihood has conditional variance sum tending to $\tau^2$. The bit increments tend uniformly to zero and the Gaussian fourth moments sum to $O(nd^4)=o(1)$. The martingale normal limit gives the same equal-prior error $\Phi(-\tau/2)$ as a lower bound on the original maximum error. The required fixed-confidence shot budget is
$$
n_\alpha\sim\frac{4[\Phi^{-1}(1-\alpha)]^2\,v_r}{a^2g^2\kappa_\infty^2}.
$$

The norms $\max_i\sqrt\rho\,|u_i|/\sqrt{\rho+j(i)}$ converge multiplicatively to $\|u\|_\infty$, so $\sqrt\rho\,\kappa(\rho)\to\kappa_\infty$. The commuting constant in this limit is $1/(11/6+L)$, with $L=(17+10\sqrt3)/18$ the commuting synchronization coefficient. The full-group reciprocal bound gives $\kappa_\infty\le 1/(11/6+L+1/25000)$.

At a regular RH cutoff with fixed nonzero count offset $\Delta$ on the obstructed side, substitute $g\sim |h_*\Delta|D^2/(12 Z\lambda^2\ell^2)$. The budget is then
$$
n_\alpha\sim
\frac{576Z^2\lambda^4[\Phi^{-1}(1-\alpha)]^2 v_r\ell^4}
{a^2\kappa_\infty^2 h_*^2\Delta^2D^4}.
$$
A fixed positive flip probability gives order $D^{-4}\ell^4$. On the calibrated balanced orthogonal routes this is order $L^{-12}\log^4(1/L)$ in the common total length $L$. [Calibrated shutter](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

## Reference calibration at the critical cutoff {#ou-native-bypass-echo-cost}

How much of the observation cost comes from implementing the reference lag $\tau$? Use the registered zero $\pi$ S arc and outer semicircle at the common terminal clock. One echo traverses four segments with mirrored displacements $z=c\Gamma$ and $-z$. Its spin action $\exp(-2ic\Gamma Z_{\rm P})$ contributes relative phase $4c\Gamma$. The same signed mark drives every call. With common chart radius $R>0$ and largest retained magnitude $T_+$, require $|c|T_+\le R$ on every control branch. Between calls allow mark-independent operations, memory and feed-forward. The only access to the mark is through these echoes.

Suppose two retained ordinates $\gamma_1,\gamma_2$ have separation $s>0$ with $s|\tau|\le\pi$. For exact synthesis of the conditional phase channel with factor $e^{i\Gamma\tau}$, the least worst-case call count is
$$
m_*=\left\lceil\frac{T_+|\tau|}{4R}\right\rceil .
$$
The identity handles zero lag. Otherwise take $c=\tau/(4m_*)$ on a fixed axis throughout.

For the converse, input $|+\rangle$, store measurement records coherently and pad terminated branches with identities to $m$ slots. Each controlled call has derivative in the real drive variable of operator norm at most $2R/T_+$ on every record sector. The product rule bounds the speed of the dilated unit vector by $2mR/T_+$. Its path length bounds the angle given by the arccosine of absolute overlap. Discarding memory cannot increase the Bures angle, so the output angle at the two marks is at most $2mRs/T_+$. The required outputs have overlap magnitude $|\cos(s\tau/2)|$, hence angle $s|\tau|/2$. This proves the lower bound even when synthesis is required only on the discrete catalogue.

At $TD\sim\lambda\ell$ with $\ell=\log(1/D)$, the zero count gives $T_+\sim T$ since every fixed terminal fraction of the band eventually contains ordinates. Two fixed distinct ordinates meet the angle condition as $\tau\to0$. For the balanced routes with $D\sim d_0L^3$ and $\tau\sim t_0L^2$ for positive constants,
$$
m_*\sim\frac{\lambda t_0}{4R d_0}\frac{\ell}{L}.
$$
Charge each fresh shot for at least one and at most six separately synthesized reference channels at this cost. At a regular obstructed cutoff with absolute inclusive count offset bounded above and away from zero, the resulting registered traversal budgets are $\Theta(L^{-10}\log^6(1/L))$ for comparable flips and $\Theta(L^{-13}\log^5(1/L))$ for fixed positive flip probability below $1/2$. Each shot incurs a factor of order $4m_*$. This accounting assumes continuous registered arcs and fresh calibration. A lower bound for unrestricted native gate implementations would require a separate reduction.

## When a phase error removes the six-slot obstruction {#ou-native-bypass-phase-cap}

Keep the same signed mark in all six slots and repeat the same odd phase error $\delta(\Gamma)$ in each. At count difference $j$ the dark probability becomes $\mathbb E[1-\cos(j(D\Gamma+\delta(\Gamma)))]/2$. Let $\epsilon_*$ be the least uniform bound on $|\delta|$ permitting some such error to make all twelve inverse Fourier weights nonnegative. This is the point at which an error can first restore exact native matching.

Write $\ell=\log(1/D)$ and assume $TD\sim\lambda\ell$ on an obstructed branch with $g=-w_6^T\asymp D^2/\ell^2$. For $a=(-2,2,-2,2,-2,1)$ put $h(u)=1+\sum_{j=1}^6a_j\cos(ju)$. The largest attainable sixth weight under cap $\epsilon$ is
$$
F(\epsilon)=\frac1{12Z_T}\sum_{0<\gamma\le T}
\frac{m_\gamma}{\gamma^2+1/4}\max_{|u-D\gamma|\le\epsilon}h(u).
$$
Each positive ordinate chooses its shift independently and oddness fixes its partner. This continuous nondecreasing function can be evaluated with a finite list. Indeed $h(u)=P(\cos u)$ with $P(q)=2q(q-1)(2q-1)(2q+1)(4q^2-3)$. Test endpoints, multiples of $\pi$ and all phases in the interval whose cosine is a root of $P'$. Its five roots interlace the six distinct roots of $P$.

Since $h'(u)=-6u+O(u^3)$ near zero, the signed Poisson law gives
$$
A=\mathbb E|h'(D\Gamma)|=\frac{3D\ell^2}{2\pi Z}+O(D\ell).
$$
Indeed partial summation of the positive zero count through $X=1/D$ against $t/(t^2+1/4)$ gives $\ell^2/(4\pi)+O(\ell)$ from the density $\log(t/(2\pi))/(2\pi)$, with bounded contribution from the logarithmic counting remainder. The weighted cubic moment through $X$ is $O(X^2\ell)$ by bounding each summand per occurrence by $X$. The tail mass is $O(D\ell)$ by dyadic summation and $Z-Z_T=O(D)$.

Taylor's inequality with bounded second derivative gives $F(\epsilon)=-g+\epsilon A/12+O(\epsilon^2)$, with the linear term attained by $\delta(\Gamma)=\epsilon\,\mathrm{sgn}(h'(D\Gamma))$. For $\epsilon\asymp g/(D\ell^2)$ the remainder is $o(g)$. The same split gives $\mathbb E|\sin(jD\Gamma)|=O(D\ell^2)$, so every other weight moves by at most $O(g)$ uniformly over these errors. Its initial margin is of order $D$, $D\ell$ or one. Thus the first zero of $F$ gives the exact threshold for small $D$, and
$$
\epsilon_*\sim\frac{8\pi Zg}{D\ell^2}.
$$

At a regular switch write $h_*$ for the kernel value at the predicted cutoff and $\Delta$ for the inclusive count offset with $|\Delta|\asymp1$. Substituting $g\sim |h_*\Delta|D^2/(12Z\lambda^2\ell^2)$ gives $\epsilon_*\sim 2\pi|h_*\Delta|D/(3\lambda^2\ell^4)$. Restricting the error to a lag drift $\delta(\Gamma)=s\Gamma$ instead gives least $|s|\sim24\pi Z\lambda g/|h_*|$ by the fixed-cutoff derivative and its constant sign near the tuned root. The corresponding maximum phase is $T_+|s|\sim2\pi|\Delta|D/\ell$.

For $m$ same-axis echoes with mirrored displacements, let each signed displacement parameter have odd error bounded by $e_z$, repeated across slots. Reserve at least that much chart slack. The total phase error is bounded by $4me_z$. Hence for balanced routes with $m\asymp\log(1/L)/L$, taking $e_z=o(L^4/\log^5(1/L))$ preserves the leading deficit. Independent errors on the four segments would require a different model.

## A common lag can hide the obstruction in both separate profiles {#ou-native-two-route-offset}

At the balanced shutter let $d$ be the signed clock difference of route two minus route three including gain, and $D=|d|$. Add the same offset $s$ to the reference lag on both routes. Their signed lags are $d+s$ and $s$. Suppose $TD\sim\lambda\log(1/D)$ and $w_6^T(D)<0$. For $s=2d$ the separate profiles at $3D$ and $2D$ both admit exact native recipes for sufficiently small $D$, by the growing-band threshold. A coherent comparison of the two routes still fails the native test.

Allow each history to choose either route at each of six positions with one shared signed mark, a common phase convention and no residual register distinguishing the choices. This requires coherent access to both routes. If $S$ is the subset using route two, the conditional phase is $\Gamma(6s+|S|d)$ up to a common term. Comparing with $S'$ gives dark probability
$$
\mathbb E\sin^2\!\left(\Gamma(|S|-|S'|)d/2\right).
$$
The common phase cancels for every $s$, even without a reference correction. The cancellation can fail with unequal active counts. For instance one route-three call against idle has positive dark probability when $0<|s|T_+<2\pi$.

For each draw of a native recipe fix the initial carrier and signed word endpoints $A_j,B_j$ for the two choices before selecting the histories. Put $P_0=I$, $P_j=B_jP_{j-1}$. In the frame obtained by applying $P_j^{-1}$ after position $j$, the choices become
$$
U_j=P_j^{-1}A_jP_{j-1},\qquad I.
$$
Closure and inversion preserve the signed word group. The final frame is common to all histories and preserves every inner product. Conversely $B_j=I$ realizes every ordinary bypass recipe. Thus the two sets of attainable tables coincide, even for noncommuting endpoints. The original sixth-weight obstruction persists for every common lag in this coherent experiment. Separate matching does not imply coherent matching.

## Independent records and noncommuting endpoints {#ou-native-slot-advantage}

In the coherent six-position comparison, let each slot leave its own pair of pure records of real overlap $v=1-2p\in[0,1]$. Trace them out on the target side. The simulator uses the ordinary signed native recipes without a compulsory recording channel. For histories $S,S'$ write $j=|S|-|S'|$, $H=S\triangle S'$ and $h=|H|$. The real overlap is $c_jv^h$ with $c_j=\mathbb E\cos(j\Gamma d)$. Let $w_k$ be the normalized Fourier weights of the even extension of $c_0,\ldots,c_6$ modulo twelve. On a regular obstructed branch put $g=-w_6\asymp D^2/\ell^2$, $\ell=\log(1/D)$.

For commuting endpoints the least $p$ has order $D/\ell^3$. Allowing noncommuting endpoints, every fixed $C>15^{2/3}$ gives an exact recipe at $p=Cg^{2/3}$ for small $D$. This is strictly smaller in order since $g^{2/3}\ell^3/D\to0$. The uniform probability margin gives a lower bound of order $g$ in the full model, since recording moves each probability by at most $hp\le6p$.

### Commuting lower bound

Average real overlaps on disjoint histories of sizes $a\ge b$ over their placements. Order the averages by increasing $a+b\le6$, then increasing $b$. Their scalar product with
$$
L=(121,116,-26,-92,-120,-120,-98,1,-19,-2,118,2,1,100,27,-9)
$$
is nonnegative for every commuting mixture. Simultaneous diagonalization reduces this to six twelfth roots on each common eigenvector. Here is a finite verification algorithm. For each of the $12376$ sorted exponent lists $0\le k_1\le\cdots\le k_6<12$, sum over all ternary vectors $\delta\in\{-1,0,1\}^6$ having $a$ positive and $b$ negative entries with $a\ge b$. Add
$$
\frac{180 L_{ab}}{\binom6a\binom{6-a}b}\,2\cos(\pi k\cdot\delta/6).
$$
This computes 360 times the score. The doubled cosine table starts with $2,\sqrt3,1,0,-1,-\sqrt3$ and continues with their negatives. Accumulate the two integer coefficients separately and compare squared magnitudes for opposite signs. Exactly 22 lists give zero and the others give positive scores.

Summing coefficients by $a-b$ gives $(1,-2,2,-2,2,-2,1)$, so the target starts at $-12g$. Its derivative at zero is $O(D\ell)$ since $\sum(a+b)L_{ab}=0$ and $1-c_j=O(D\ell)$. The second derivative is bounded. Hence $12g\le O(pD\ell+p^2)$, giving $p\gtrsim g/(D\ell)$ whether $p$ exceeds $D\ell$ or stays below it.

### Commuting construction

Write $Q$ for the product Bernoulli mask law of parameter $p$. Repeat the native rotation of angle $t_k=k\pi/6$, multiplying its endpoint by $-I$ on the mask $M$. The signed masses $w_kQ(M)$ give the desired overlap. To repair them put
$$
A_k=(-1)^k(3-2\cos t_k)/5,\qquad B_k=(-1)^k(3-3\cos t_k)/5.
$$
For every $M$ add $gQ(M)A_k$ at $(k,M)$ and $gQ(M)B_k/6$ at each of its six single-bit neighbours in mode $k$. After removing the common mask sign the change is proportional to $\sum_k\cos(jt_k)[A_k+(1-h/3)B_k]$. Orthogonality kills it for $|j|\le4$. For $|j|=5$ one has $h=5$ and the cosine coefficient vanishes. For $|j|=6$ one has $h=6$ and the constant vanishes. This also preserves total mass. Since $A_6=1$ and all even corrections are nonnegative, it suffices that the smallest odd weight exceed $g[1+6(1-p)/(5p)]$ by the neighbour probability ratio. The odd weights have order $D\ell$, proving the upper bound.
### Two noncommuting slots

The even periodic extension of $j^2$ through six has sixth weight $1/2$. Thus $d_j=c_j+2gj^2$ has weights $u_k$ with $u_6=0$. All other weights are positive for small $D$ since $g=o(D)$, and $u_0\to1$. Use their repeated rotations with masks of law $Q$.

Choose a uniform pair $a<b$. Use quaternion conjugation by $\mathbf j$ at $a$ and left multiplication by $\mathbf i$ at $b$. On the plane spanned by $1,\mathbf i$ they act as $(x,y)\mapsto(x,-y)$ and $(x,y)\mapsto(-y,x)$. Start at $(x,y)=(\sqrt{1-p},-\sqrt p)$. Use identities elsewhere and mask only those four outside positions independently with probability $p$.

Put $\delta_i=1_S(i)-1_{S'}(i)$. Before the outside masks the overlap is
$$
1_{\delta_b=0}v^{|\delta_a|}+2xy\delta_a\delta_b
$$
by the two plane actions. After masking and averaging, the first term is the mean sign $\widehat J(H)$ for the mask law $J$ obtained by making bit $b$ fair in $Q$ and averaging over pairs. The second term is supported on pairs inside $H$. Since $2\sum_{a<b}\delta_a\delta_b=j^2-h$, the resulting overlap $R$ satisfies
$$
mR=m\widehat J(H)-2g(j^2-h)v^h,\qquad
m=\frac{30gv^2}{\sqrt{p(1-p)}}.
$$
Add this pair recipe with mass $m$ and replace the zero-mode mask masses by
$$
u_0 Q(M)-mJ(M)+g\sum_{a=1}^6[Q(M\triangle\{a\})-Q(M)].
$$
The shifts contribute $-2ghv^h$, giving exactly $c_jv^h$. The diagonal guarantees total mass one. Since $J(M)/Q(M)\le1/(2p)$, nonnegativity follows from
$$
u_0\ge6g+\frac{15gv^2}{p^{3/2}\sqrt{1-p}}.
$$
At the proposed scale the right side tends to $15/C^{3/2}<1$. All random choices precede the selection of histories.

## Sharp order for the full signed native group {#ou-native-sharp-slot-order}

Use one draw for all six-slot pairs and independent pure records as in the [two-slot construction](#ou-native-slot-advantage). Require exact real overlaps $c_{|S|-|T|}(1-2p)^{|S\triangle T|}$, $c_j=\mathbb E\cos(j\theta)$, with $w_6=-g$ and $g\asymp D^2/\ell^2$ at a regular switch with fixed nonzero count offset on the obstructed side. The upper bound uses the nonnegative shifted weights $u_k$ with $u_0\to1$ established there.

Under the preceding independent-record assumptions the least $p$ is $\Theta(g^{2/3})$, so the least single-slot trace distance is $\Theta(g^{1/3})$. The two noncommuting slots supply the upper bound. For the converse set $b=D\ell$, so $1-c_j=O(b)$ and $b=o(g^{1/3})$.

### Three carrier subspaces

Fix the six endpoints $A_i$ in a draw. Write $x_S(v)$ for the output on real carrier $v$, applying later positions on the left. Real overlaps permit splitting a mixed preparation into pure states and each complex vector into its real and imaginary parts with squared-norm weights. Write $d_i=x_i-x_\varnothing$ and $y_{ij}=x_{ij}-x_i-x_j+x_\varnothing$. Mixed differences of higher order use the alternating subset sum with positive top term.

Define $K$ by equality of all outputs of equal count, $J$ by equality of mixed differences at empty of each fixed order at least two, and $H$ by vanishing of every rectangle $x_{Uij}-x_{Uil}-x_{Ukj}+x_{Ukl}$ on distinct positions outside $U$. Subset inversion gives $K\subseteq J\subseteq H$. For any exact mixture the respective expected squared carrier distances are
$$
O(p),\qquad O(pb+p^2),\qquad O(p^2).
$$

Indeed the sum of squares of each family of tests controls squared distance to its kernel by a uniform spectral gap over the finite alphabet. The target Gram matrix evaluates these tests using $e^{i\theta|S|}\prod_{i\in S}\sigma_i$ with $\mathbb E\cos(j\theta)=c_j$ and independent signs of mean $1-2p$ independent of the phase. Without flips the first two tests vanish. With one flip each mixed product of order at least two has an unflipped factor with expected squared modulus $2(1-c_1)$. Two or more flips cost $O(p^2)$. A rectangle factors into two sign differences up to a unit factor, giving expected square $4(1-(1-2p)^2)^2$.

For $v\in J$ let $B=A_6$, $w=y_{12}$ and $W$ be the cyclic space of $w$ under $B$. Using slot six last, each order $r\ge2$ gives $(B-I)^{r-2}w$. Since $w=(B-I)d_i$ for $i\le5$, $W$ is orthogonal to the fixed space. Choose $u\in W$ with $(B-I)^2u=w$. Set $f=v-u$, $e_i=d_i-(B-I)u$. Subset inversion gives
$$
x_S=B^{|S|}u+f+\sum_{i\in S}e_i.
$$

The first five increments are fixed by $B$. Averaging squared norms for size $n$ among the first five positions makes $\langle B^nu,f\rangle$ quadratic or lower in $n=0,\dots,5$ by single and pair inclusion probabilities. If $B$ has fixed vectors, $\dim W\le2$ by even fixed multiplicity in $SO(4)$. Third differences show $f$ orthogonal to $B^k(B-I)^3u$ for $k=0,1,2$, spanning $W$. Otherwise the first five increments vanish and first differences of the constant sequence suffice. Thus $f\perp W$, as are all increments including $e_6=(B-I)f$. Subtracting singleton norm identities from pair identities makes the increments mutually orthogonal.

### A measured quadratic form

With background the first $r$ positions of $3,4,5,6$, let $Y_r,G_{ir},H_r$ denote second differences on pairs $(1,2),(i,3+r),(3+r,4+r)$ respectively, for $i=1,2$. Use real inner products and define
$$
72M=-36\langle d_1,d_2\rangle+18\langle d_2,d_3\rangle+
\sum_{F,k}a_{Fk}\langle F_{\max(-k,0)},H_{\max(k,0)}\rangle .
$$

For each row the indices $k$ are consecutive and end at two.
$$
\begin{array}{c|rrrrrrr}
F\backslash k&-4&-3&-2&-1&0&1&2\\
Y&6&3&-3&-3&9&15&9\\
G_1&&15&39&53&51&15&1\\
G_2&&-6&-9&0&21&18&9\\
H&&&&&-54&-62&-22
\end{array}
$$

Write $M=\sum m_{ST}\langle x_S,x_T\rangle$ with symmetric coefficients. Put $P=\sum m_{ST}z^{|T|-|S|}$. For $E=\{1\},\{2\},\{1,2\}$ respectively define $U,X,Y$ by $2\sum_{S\cap\{1,2\}=E,T}m_{ST}z^{|T|-|S|+|E|}$. Direct expansion gives $\sum m_{ST}|S\triangle T|=0$ and
$$
12P=1+\sum_{k=1}^5(-1)^k(z^k+z^{-k})+(z^6+z^{-6})/2.
$$

Reducing the expanded polynomials after clearing negative powers gives $(U,X,Y)=(0,0,0)$ at one and primitive third roots, and $(7z/36,0,-z^2/12)$ at primitive twelfth roots. At primitive fourth and sixth roots $U+Y/z$ equals $z/9$ and $5z/9$ respectively. On $J$ the second differences remove the affine terms and the singleton products use distinct positions. Thus $M(v)=\langle u,P(B)u\rangle$ is the squared norm of the projection onto the negative-one eigenspace.

In particular $M(v)=\|\operatorname{proj}_{\ker(B+I)}u\|^2$. For histories $R_S$ and test outputs $Z_T=x_T(\zeta)$ the cross term is $2\sum m_{ST}\langle R_S,Z_T\rangle$. Taking $R_S=B^{|S|}u$ only requires the late actions to agree on the cyclic space of $u$. The first two test actions need not preserve it.

### Cancellation on the null spaces

First let $v\in K$ with $M(v)=0$. Its outputs are $B^{|S|}v$ by using the last slot, and $v$ has no negative-one component. Each $A_j$ agrees with $B$ on $B^kv$ for $k<j$. Thus slots three through six act as $B$ on the cyclic space, since agreement on three independent vectors suffices in $SO(4)$. For any test vector $\zeta$, the derivative of the repeated action is zero. Moving the late powers across the inner product leaves only
$$
\langle U(B)v,(A_1-B)\zeta\rangle+
\langle X(B)v,(A_2-B)\zeta\rangle+
\langle Y(B)v,(A_2A_1-B^2)\zeta\rangle .
$$

The Hurwitz angles $0,\pi/3,\pi/2,2\pi/3,\pi$ give equal rotation cosines for a central factor and otherwise pairs $\{1,-1/2\},\{-1,1/2\},\{-1,1\},\{\sqrt3/2,-\sqrt3/2\}$ by sums and differences. On fixed and order-three components all coefficients vanish. For primitive twelfth roots the first and third vectors are proportional to $Bv,B^2v$ and the transposed deviations kill them by orthogonality. For order four or six $A_2$ agrees with $B$ on the cyclic plane, so the first and third coefficients combine as $U+Y/z$, again giving a multiple of $Bv$. Thus the polarized form pairs this null vector to zero against every carrier.

Now let $v\in J\setminus K$ with $M(v)=0$ and $\zeta\in H$. If $W\ne0$, some increment is nonzero, so $W$ has dimension at most three. With neither fixed nor negative-one spectrum it is a rotation plane. Every late endpoint sends $w$ to $Bw$ by third differences, and sends $d+e_i$ to $Bd+e_i$ for $i=1,2$ by second differences, where $d=(B-I)u$. If either increment vanishes, $d,w$ span the plane. Otherwise $d+e_1,d+e_2,w$ are independent. Thus the late endpoints act as $B$ on $W$ and as rotations on its orthogonal plane. They send $f$ to $f+e_j$ and fix earlier increments by the history formula. At most one late increment is nonzero, since fixing a nonzero increment forces a plane rotation to be identity. Some late endpoint therefore fixes nonzero $f$, forcing order three on $W$ by the angle list. The preceding derivative formula for the rotating part now vanishes.

Here $f\ne0$ follows from $\|f+e_i\|^2=\|f\|^2$ at a nonzero increment.

Write $Z_S=x_S(\zeta)$. The scalar $\langle B^{|S|}u,Z_S\rangle$ is affine in the inclusion bits. Indeed with $\Pi$ the projection onto $W$ and $n=|S|$,
$$
\Pi Z_S=B^n\Pi\zeta+B^{n-1}\sum_{i\in S\cap\{1,2\}}\Pi(A_i-B)\zeta .
$$

For the two early slots together use $Z_{12}=Z_{13}+Z_{24}-Z_{34}$, then apply the late rotations. The scalar assertion is trivial for $W=0$. Thus $\langle f+\sum_{i\in S}e_i,Z_S\rangle$ is also affine by orthogonality of the history maps. The affine vector part contributes only through singleton products. Taking mixed differences of this scalar for $(i,j)=(1,2),(2,3)$ gives
$$
\langle e_i,d_j(\zeta)\rangle+\langle e_j,d_i(\zeta)\rangle
=-\langle f+e_i+e_j,y_{ij}(\zeta)\rangle .
$$

For $W\ne0$ choose $k<l$ among positions four through six with zero increments. Both endpoints fix $f,e_i,e_j$. In $y_{ij}=y_{ik}+y_{jl}-y_{kl}$ every term on the right ends with a difference operator whose transpose kills their sum.

For $W=0$ each endpoint fixes all earlier increments, so the same rectangle with positions four and five handles $e_i+e_j$. At most three increments are nonzero since fixing three independent vectors forces identity. The rectangle identities imply $\langle f,y_{ij}(\zeta)\rangle=s_i+s_j$ for some scalars, since the difference on changing one index is independent of the other. Choose three zero positions $a<b'<c$. For each such position the endpoint fixes $f$, so every pair ending there has sum zero. Hence all indices below $c$ have value $-s_c$, and the pair $a,b'$ forces that value to vanish. This covers both required pairs.

### The lower bound

Write $v=j+s+r$ in $J,H\cap J^\perp,H^\perp$ and $t=j-\operatorname{proj}_K j$. The null cancellation on $J$ against $H$ and the finite positive gap give $|M(j,s)|\le C\sqrt{M(j)}\|s\|$ in polarized notation. The positive part of the projection onto $K$ has norm at most $C(\sqrt{M(j)}+\|t\|)$ by the seminorm triangle inequality on $J$. Its null part pairs to zero against every carrier. Hence $|M(j,r)|\le C(\sqrt{M(j)}+\|t\|)\|r\|$. Completing squares gives
$$
M(v)\ge-C(\|s\|^2+\|r\|^2+\|t\|\|r\|).
$$

Taking expectations and applying Cauchy–Schwarz bounds the score below by $-O(pb+p^2+p^{3/2})$. The target score is $-g+O(pb+p^2)$ by the Laurent identity and vanishing attenuation coefficient. Thus $g=O(pb+p^{3/2})$. For $p\le g^{2/3}$ the first term is $o(g)$, giving the required lower bound. Larger values already suffice.

## A smaller sufficient record loss {#ou-native-slot-tilted}

Keep the [independent records](#ou-native-slot-advantage) on the regular obstructed branch with fixed nonzero count offset. The two-slot repair works at $p=C_0g^{2/3}$ with $C_0=[15(2-\sqrt2)]^{2/3}$.

Let $A$ conjugate by $\mathbf k$ and $B(z)=\mathbf i z h_0^{-1}$ with $h_0=(1+\mathbf i+\mathbf j+\mathbf k)/2$. Put $e=\exp(-\mathbf k\pi/8)$, $n=(\mathbf i+\mathbf j)/\sqrt2$ and $f=en$. Since $e^{-1}\mathbf i e=n$, the images under $B$ are $enh_0^{-1},-eh_0^{-1}$. In the orthonormal pair $e,f$, $A$ acts by reflection and the compression of $B$ is
$$
\begin{pmatrix}\alpha&-\beta\\\beta&\alpha\end{pmatrix},
\qquad \alpha=1/\sqrt2,\quad\beta=1/2.
$$

Only this compression enters when one history applies $B$. When both apply it, orthogonality cancels it. For the input $xe+yf$ with $x=\sqrt{1-p}$ and $y=-\sqrt p$, the overlap at the two selected slots $a<b$ before outside masks is
$$
v^{|\delta_a|}\alpha^{|\delta_b|}+2\beta xy\delta_a\delta_b .
$$

As before mask the other four positions independently. In the baseline law $J$ the late bit now flips with probability $q=(1-\alpha)/2$. Using $2\sum_{a<b}\delta_a\delta_b=j^2-h$, the previous compensation works unchanged with $m=30gv^2/(\beta\sqrt{p(1-p)})$. It remains to check the modified zero-mode masses.

Set $r=(1-p)/p$, $s=(1-q)/(1-p)$ and $t=q/p$. The late bit is $b$ with probability $(b-1)/15$. A neighbour shift divides the mass by $r$ on an absent bit and multiplies it by $r$ on a present bit. The final zero-mode mass at $M$ divided by $Q(M)$ is therefore
$$
R(M)=u_0-ms+6g(1/r-1)+
\sum_{b\in M}\left[g(r-1/r)-m(t-s)(b-1)/15\right].
$$

For $p\sim C_0g^{2/3}$, $g(r-1/r)$ tends to zero from above and $m(t-s)\to1$. Thus only bits two through six have negative coefficients. The minimum ratio is $u_0-mq/p+g(5r+1/r-6)$.

For a finer boundary write $X=g^{1/3}$, $z=1-u_0\asymp D\ell$, so $X^2=o(z)$ and $z=o(X)$. At $p=C_0 X^2+aX^3+c zX^2$ put $\eta=(aX+c z)/C_0$. Direct expansion gives
$$
\min_M R(M)=-z+\tfrac32\eta-\tfrac{15}8\eta^2+
\tfrac72 C_0 X^2+5X(1-\eta)/C_0+o(X^2).
$$

For fixed $a,c$ the allocation succeeds eventually for $a>-10/3$ and fails for $a<-10/3$. At equality it succeeds precisely for $c\ge2C_0/3$, since at the finer equality the coefficient of $X^2$ is $7C_0/2-25/(6C_0^2)>0$. These boundaries apply to this particular allocation.

## A common algebraic coefficient {#ou-native-slot-universal}

For the full signed native model under the [sharp order hypotheses](#ou-native-sharp-slot-order), there is a real algebraic number $C_*$ independent of the regular branch such that
$$
\lim_{D\to0}\frac{p_{\min}}{g^{2/3}}=C_*,
\qquad 0<C_*\le[15(2-\sqrt2)]^{2/3}.
$$

Divide the twelve Fourier weights by $w_0$ and put $x=g/w_0$ and $L=\log(1/x)$. The zero weight becomes one and the sixth becomes $-x$. Every other even weight has order $\sqrt x L$ and each odd weight has order $\sqrt x L^2$, since $L\sim2\ell$ and $\sqrt x\asymp D/\ell$.

Allow nonnegative mixtures of arbitrary total mass. The common diagonal equals that mass, so normalization recovers the original problem. The resulting cone is closed by compactness of the convex hull of unit-carrier tables. Increasing any positive weight preserves feasibility by adding the corresponding repeated rotation with independent masks. Increasing $p$ to $p'\le1/2$ also preserves feasibility by adding masks of mean $(1-2p')/(1-2p)$ when $p<1/2$. At $1/2$ uniform masks realize the diagonal table.

Consider a reference family in which the four remaining even weights equal $\sqrt x L$ and the six odd weights equal $\sqrt x L^2$. Test feasibility at $p=t x^{2/3}$ for fixed $t>0$. Before substituting the logarithm, feasibility is semialgebraic in $y=x^{1/6},L,t$ over the real algebraic numbers. Indeed for each of finitely many endpoint tuples use a real positive semidefinite four by four matrix for the weighted carrier covariance. Spectral decomposition realizes any such matrix. Real overlaps impose linear trace equalities with algebraic coefficients and polynomial right sides. Nonnegative principal minors express positivity. Real quantifier elimination removes the matrices.

At fixed $t$ take the smallest power of $y$ with a nonzero coefficient and within that coefficient the highest surviving power of $L$. This determines the eventual sign of each polynomial because $y L^N\to0$ for every fixed $N$. If no term survives the polynomial vanishes. Thus eventual feasibility is a semialgebraic condition on $t$. The reference minimum divided by $x^{2/3}$ has an extended limit, since a trial strictly between distinct lower and upper limits could not have an eventual decision. A positive finite limit is the algebraic lower endpoint of the eventual feasibility set.

Replacing $L$ everywhere by $aL$ for any fixed $a>0$ preserves every leading sign, including at exceptional trial values where coefficients vanish. This scales the four even weights by $a$ and the six odd weights by $a^2$. Choosing sufficiently small and sufficiently large fixed factors brackets the actual weights on each regular branch. By monotonicity both comparison thresholds have the same limit after scaling. The [sharp order](#ou-native-sharp-slot-order) ensures positivity and finiteness, and the [two-slot allocation](#ou-native-slot-tilted) gives the stated upper bound since $x/g\to1$. This argument characterizes the coefficient without computing its value.

## Conditioning the preparation on the mask {#ou-native-slot-conditional}

Keep the [tilted gates](#ou-native-slot-tilted) and number the positions zero through five. The simulator may draw its carrier jointly with all endpoints before the histories are chosen. For each $a<b$ and mask $N$ on the four other positions, fix $r=r_{abN}>0$. Take $u=pr^2$ and use the input $\sqrt{1-u}\,e-\sqrt u\,f$, with outside signs fixed by $N$. Give this draw unconditional mass
$$
m_{abN}=\frac{2gv^2 Q_{\rm out}(N)}{\beta\sqrt{u(1-u)}} ,
$$
where $Q_{\rm out}$ is the four-bit marginal of $Q$. This changes the mixed term to $-4gv^2 Q_{\rm out}(N)(-1)^{|N\cap H|}\delta_a\delta_b$. Whenever the product is nonzero both selected bits differ. Summing over outside masks and pairs gives $-2g(j^2-h)v^h$.

Let $J_{abN}$ fix $N$ and flip the selected bits independently with probabilities $u,q$ respectively. In the previous zero-mode correction replace $mJ$ by $\sum m_{abN}J_{abN}$. The same neighbour shifts supply $-2ghv^h$ and the diagonal ensures normalization. For mask $M$, only its own outside restriction contributes per pair. Dividing by $Q(M)$ cancels the outside mass. At $p=Cg^{2/3}$ a pair with $b\notin M$ costs $O(g/\sqrt p)$. For $b\in M$ the late bit gives a factor $q/p$ and the early factor tends to $r^2$ or one according as $a$ is present or absent. The total ratio subtracted thus tends to $(2-\sqrt2)L(M)/C^{3/2}$, where
$$
L(M)=\sum_{a<b,\ b\in M}r_{abN}^{2\,1_{a\in M}-1},
\qquad N=M\setminus\{a,b\}.
$$

Join $U=N\cup\{b\}$ to $V=U\cup\{a\}$ by one edge per triple. Their contributions are $1/r$ and $r$. No edge changes bit five. On the 32 masks containing that bit the graph is connected since every other bit can toggle. Write $G$ for its adjacency matrix with multiplicities and $\rho$ for its largest eigenvalue with positive eigenvector $z$. The arithmetic-geometric mean inequality gives
$$
\sum_M z_M^2 L(M)\ge\sum_{UV}2z_Uz_V=\rho\sum_M z_M^2.
$$

Taking $r=z_U/z_V$ makes every row equal to $\rho$. On the other half use $r=1$, giving at most ten per row. For an integer certificate take $x=(12I+G)^{500}\mathbf1$. Every ratio $(Gx)_M/(15x_M)$ lies strictly between $0.79775454182$ and $0.79775454183$. Multiplying the corresponding inequalities by $z_M x_M$ and summing bounds $\rho/15$ in the same interval.

Since $\rho>10$, the minimum worst row is exactly $\rho$. The neighbour shifts have ratio $O(g/p)=o(1)$ and $u_0\to1$, so every fixed $C>[(2-\sqrt2)\rho]^{2/3}$ suffices for small $g$. The [full coefficient](#ou-native-slot-universal) therefore satisfies $C_*<3.6627$. Optimality here concerns this conditional allocation with fixed positive ratios.

## A uniform rate for unequal Fourier weights {#ou-native-slot-rate}

In the [common coefficient problem](#ou-native-slot-universal) normalize the weights at indices zero and six to $1,-y^6$ with $y>0$. Write the other ten weights as $y^3u_k$ and let $m=\min u_k$, $M=\max u_k$. There are positive rational exponents $\delta,\nu$ such that uniformly as $m\to\infty$, $y\to0$ with $M\le y^{-\delta}$,
$$
\left|p_{\min}/y^4-C_*\right|\le m^{-\nu}.
$$
In particular for the regular branches the normalized error is $O(L^{-\nu})$ with $L=\log(1/y^6)$.

Use equal amplitudes $u_k=u$ and eliminate the carrier matrices from the test at $p=t y^4$ as before. Let $B,N$ bound the degrees in $u,t$ respectively of all resulting sign polynomials. Take
$$
\nu=1/(N+1),\qquad\delta=1/(B+2).
$$

For each nonzero polynomial collect terms $y^i u^j a_{ij}(t)$ and choose the smallest $i$, then largest $j$ there with $a_{ij}$ not identically zero. For fixed $t$ sufficiently close to $C_*$ on either side, all chosen coefficients are nonzero. Their signs decide feasibility eventually along $u=L$ by dominance. The corresponding normalized minimum tends to $C_*$ by the comparison below.

More explicitly, compare all-equal amplitudes $L$ and $L^2$ with the original reference amplitudes $L,L^2$ by monotonicity. The two equal tests have identical eventual truth for every fixed trial, since doubling all powers of $L$ preserves their order. Thus below $C_*$ both fail and above it both succeed.

Now use $t=C_*\pm u^{-\nu}$. After division by the selected monomial $y^iu^j$ the remainder is $O(u^{-1}+yu^B)=O(u^{-1})$ because $yu^{B+2}\le1$. The selected coefficient has magnitude at least a positive constant times $u^{-N\nu}$ by its order of vanishing at $C_*$. Since $N\nu<1$, its sign wins uniformly and agrees with the fixed trial on the same side. Identically zero polynomials remain zero.

The lower trial fails even with every amplitude equal to $M$, and the upper trial succeeds already with every amplitude equal to $m$. Monotonicity therefore brackets the normalized minimum between $C_*-M^{-\nu}$ and $C_*+m^{-\nu}$. This rate depends on elimination degrees and does not supply numerical values for them.

### Explicit exponents from a boundary polynomial {#ou-native-slot-rate-explicit}

An alternative argument permits the explicit choices
$$
r=4\cdot714=2856,\qquad H=2\cdot40^{714},\qquad
\delta=\frac1{H+2},\qquad \nu=\frac1{6H+1}.
$$
These are conservative existence bounds. The determinant used below need never be expanded.

For two distinct histories let $j$ be their last differing slot, numbered from one. All later factors cancel by orthogonality. At slot $j$ order the pair by putting the absent bit first. This leaves $4^{j-1}$ pairs of prefixes. Complementing both histories and reordering fixes $2^{j-1}$ of these pairs, precisely those with complementary prefixes. Thus there are $(1365+63)/2=714$ orbits off the diagonal.

The target is invariant under simultaneous complementation since the length difference changes sign and the mask distance stays fixed. The cone is stable too. For slots $A_j$ put $P_0=I$, $P_j=A_jP_{j-1}$. In a complemented history multiply the running state on the left by $P_j^{-1}$. A skipped bit of the original history now acts as identity, and a retained bit acts by $P_j^{-1}P_{j-1}$, again a signed group endpoint. The final common orthogonal factor preserves all overlaps. Thus averaging each pure table with its complement preserves feasibility in both directions on invariant targets. Including the common diagonal gives dimension at most $715$.

At a feasible point approached by infeasible parameters, take a shortest representation by averaged pure tables of unit mass with positive coefficients. The tables are linearly independent, since subtracting a suitable multiple of any dependence would leave nonnegative coefficients with one fewer term. If there were $715$ tables, they would form a basis of the space defined by the common diagonal, suffix cancellation and complement symmetry. All nearby targets lie in this same space, so their coefficients in this fixed basis would remain positive by continuity, contradicting the infeasible approach. Thus for positive mass at either kind of transition we need only lists of lengths $1\le k\le714$. For each finite choice of their endpoint tuples absorb the square roots of the masses in their real four-vectors, giving at most $r$ variables $X$. Let $F$ be the sum of squares of the entry residuals against the equal-amplitude target. It is quartic in $X$ and coercive since a diagonal residual is $\|X\|^2$ minus the target mass. Its minimum is continuous in the parameters by the same bound locally uniformly. The target is affine in $u$ and of degree at most six in $t$ by the six mask factors.

At any feasible boundary point of positive target mass choose a shortest attaining list. Setting any single block to zero gives a strictly positive minimum of $F$, or else the list shortens. By continuity and finiteness these restricted minima remain bounded away from zero nearby. Testing the original attaining vector shows that for nearby parameters and sufficiently small $\epsilon>0$ every minimizer of $G=F+\epsilon\sum_i X_i^4$ has all blocks nonzero. At each such parameter the minimum tends to that of $F$ by testing a minimizer of $F$.

Independent block sign changes preserve $G$. Retain monomials with each exponent below three and odd degree in each block. Each block contributes $(3^4-1)/2=40$ choices, giving $K=40^k$ monomials. Their evaluations cannot all vanish at a minimizer here, since we may multiply one nonzero coordinate per block.

At critical points reduce products of these monomials with $G$ degree by degree. For every block-odd monomial $m$ of degree $j\le2r+4$ divisible by some $X_i^3$, choose one such index and impose $(m/X_i^3)\partial_iG=0$. All terms remain block-odd. For the divisible monomials at this degree the simultaneous coefficient matrix is $4\epsilon I+R_j$, where $R_j$ comes from the quartic part of $F$ and is independent of target parameters. Thus it is invertible outside finitely many perturbation values. Solving leaves only retained terms at degree $j$ and terms two degrees lower. The resulting multiplication matrix has the minimum as an eigenvalue because the evaluated vector is nonzero.

In passing from input degree $a$ to output degree $b$ the entry has degree at most $(a+4-b)/2$ in $u$ and six times this in $t$. Indeed the initial quartic, quadratic and constant parts cost zero, one and two target factors respectively, and each two-degree drop costs at most one more. In a determinant term the degree differences telescope. Thus the characteristic polynomial in $z$ has degrees at most $2K,12K$ in $u,t$. Clear denominators depending only on $\epsilon$ before taking its lowest coefficient.

Take the lowest nonzero Laurent coefficient as a polynomial in the parameters and $z$. For the shortest list throughout the neighborhood it vanishes at $z=\min F$ by taking the limit after removing the corresponding power of $\epsilon$. Divide this coefficient by its largest common power of $z$ and set $z=0$, obtaining a nonzero polynomial $Q(y,u,t)$ for each tuple list. At a positive interior threshold choose a shortest list attaining feasibility there. Approaching from smaller trials, this list has strictly positive minimum tending to zero. Division by the power of $z$ is valid along that approach, hence $Q$ vanishes at the threshold.

To localize the equal-profile threshold, fix a small interval around $C_*$ inside the positive axis. The earlier sign argument for fixed trials gives convergence whenever $u\to\infty$ more slowly than every power of $1/y$. For the larger power range, at fixed $y$ vary $u$ continuously between $L$ and the desired value.

Choose the interval so that the leading coefficient in the preceding monomial order of each nonzero $Q$ has no roots there except possibly $C_*$. At the two fixed endpoints, no $Q$ vanishes along the amplitude segment for sufficiently small $y$ and large $u$. Indeed the divided remainder is uniformly $O(v^{-1}+yv^H)$ at intermediate amplitude $v$, and $yv^{H+2}\le1$ eventually. Feasibility cannot change at either endpoint along this segment. At a transition choose a shortest attaining list on the feasible boundary and approach from infeasible amplitudes. The same minimum argument forces its $Q$ to vanish. Thus the threshold remains inside the interval.

At any $t$ in this interval with $|t-C_*|\ge u^{-\nu}$ the chosen coefficient has magnitude at least a constant times $u^{-6H\nu}$, whereas the divided remainder is $O(u^{-1})$. Hence no boundary root can occur there. Apply the same amplitude sandwich as above.

### A numerical floor for the full group {#ou-native-slot-rate-floor}

Use the spaces and score of the [sharp order proof](#ou-native-sharp-slot-order), writing $\mathcal M$ for its score. On a regular obstructed branch we obtain
$$
C_*\ge[24\cdot5.31(\sqrt5+3)]^{-2/3}>0.01309.
$$

Use only the rectangles with empty background and call their joint kernel $H_2$. Thus $J\subseteq H\subseteq H_2$. The score kernel inside $J$ still pairs to zero against $H_2$. Indeed the null cancellation proof uses only the pair identity $Z_{12}=Z_{13}+Z_{24}-Z_{34}$ before applying late rotations, and the identities $y_{ij}=y_{ik}+y_{jl}-y_{kl}$ at empty background. In particular the additive representation for the scalar pair entries in the zero rotating case uses only these same rectangles. No test at a larger background is needed.

On the fifteen pair histories the six inclusion indicators are independent and annihilated by all these rectangles. Indeed a dependence would make every pair of coefficients sum to zero. Conversely, pair entries annihilated by every rectangle have the additive form $b_i+b_j$ by the scalar pair argument in the sharp order proof. Thus the rectangle space has dimension nine. Select a basis of nine formal rectangle rows. Each has expected squared output at most $64p^2$.

Let $S$ be the stacked norm of the nine original rectangle outputs and $R$ the maximum norm over all empty-background rectangles. Both have root mean square at most $24p$. For the second claim project the fifteen pair outputs onto the nine-dimensional orthogonal complement of the inclusion indicators in the history index. On this complement the target Gram form is $(1-(1-2p)^2)^2 I$, since the constant and intersection-size matrices vanish there. Every rectangle has coefficient norm two, giving the bound by taking the trace.

Let $P$ denote the pair projection above, $Z^{(v)}$ the pair outputs of $v$, and $T=2\|PZ^{(v)}\|$. Then $R\le T$ and the root mean square of $T$ is at most $24p$. The sum of outer products of the 45 distinct rectangle rows up to sign equals $20P$. Indeed the sum is permutation invariant, so its entries depend only on intersection size. It acts by a scalar on the complement of the indicators since constant and intersection-size matrices vanish there. It kills the indicators and has trace $45\cdot4$.

Permute any fixed nine-row basis uniformly over the six slots. Each row is uniform up to sign, so the average squared stacked norm is $(9/45)20\|PZ^{(v)}\|^2=T^2$. Choose a minimizing permutation separately on each draw before selecting the scalar carrier rows and computing the volume. Then $S\le T$ pointwise.

Write $v=j+s+r$ according to $J,H_2\cap J^\perp,H_2^\perp$. The bound on $\mathbb E\|v-j\|^2$ is unchanged. The uniform spectral gap of the rectangle tests over the finite alphabet gives $\mathbb E\|r\|^2=O(p^2)$.

Let $n$ be the projection of $j$ onto the kernel of the score restricted to $J$, and $q=j-n$. The finite alphabet gives a uniform positive gap on the nonzero part. Since $n$ pairs to zero with $H_2$, completing squares in $q$ gives for some $c>0$
$$
\mathcal M(v)\ge c\|q\|^2+2\mathcal M(n,r)-O(\|s\|^2+\|r\|^2).
$$
At the optimum the expected score is $-g+o(g)$, with $g\asymp p^{3/2}$. The expected quadratic error is $O(pb+p^2)=o(g)$. Even the crude estimate $\mathbb E|\mathcal M(n,r)|=O(p)$ gives $\mathbb E\|q\|^2=O(p)$. To improve this to $o(p)$, project $n$ onto $K$ inside $J$. Its distance to $K$ has mean square $O(p)$ by the distance estimate for $v$. The distance from $n$ to the intersection of its score kernel with $K$ obeys the same estimate by the finite positive angle bound (restrict the projection onto $K^\perp$ to the score kernel and discard its kernel). This intersection pairs to zero against every carrier. Thus Cauchy–Schwarz gives $\mathbb E|\mathcal M(n,r)|=O(p^{3/2})$, as needed.

Use the orthogonal increments $e_i$ of $n$. For distinct indices, replacing $v$ by $n$ in singleton differences changes their expected squared norms by $o(p)$ by Cauchy–Schwarz, since $\mathbb E\|v-n\|^2=o(p)$. Hence
$$
\mathbb E(\|e_i\|^2+\|e_j\|^2)=2(1-(1-2p)^2)+o(p)=8p+o(p).
$$
Combining three pair equations gives $\mathbb E\|e_i\|^2=4p+o(p)$ for each slot.

In the null cancellation proof the rotating part of $n$ pairs to zero even with an arbitrary test carrier. Indeed on $K$ the whole pairing vanishes and the increments are zero. Off $K$ the only nontrivial rotating part has order three, so the derivative coefficients vanish before imposing any rectangle on the test carrier. The remaining affine history has no second differences. Polarizing the two singleton terms therefore gives
$$
2\mathcal M(n,r)=\tfrac12\langle-e_1+e_3/2,d_2(r)\rangle+
\tfrac12\langle e_2,-d_1(r)+d_3(r)/2\rangle .
$$
By orthogonality and $\|d_i(r)\|\le2\|r\|$, its absolute value is bounded by
$$
\left(\sqrt{\|e_1\|^2+\|e_3\|^2/4}+\tfrac32\|e_2\|\right)\|r\|.
$$

Put
$$
Q=(1+3/\sqrt5)(\|e_1\|^2+\|e_3\|^2/4)+(1+\sqrt5/3)\tfrac94\|e_2\|^2.
$$

Weighted Cauchy–Schwarz bounds the singleton parenthesis by $\sqrt Q$. We will show

$$
|2\mathcal M(n,r)|\le5.31\sqrt Q\,T,\qquad
\mathbb E Q=(\sqrt5+3)^2p+o(p).
$$

Double the scalar carrier rows of these tests. Each doubled history matrix has integer rows of constant parity within each row, since the transpose sends coordinate units to Hurwitz units. Signed addition preserves this property. For $d>0$ independent doubled rows each maximal minor is divisible by $2^{d-1}$ by subtracting its first column from the others. For $d=3$ append a row of ones. The resulting determinant is divisible by eight, so the four signed minors divided by four have even sum. They are not all zero, hence their squared sum after division is at least two. By Cauchy–Binet the three-row volume is at least $4\sqrt2$.

Each doubled row is twice a sum of four Hurwitz units with signs absorbed. If all four coincide, divide this row by four, retaining constant parity and the same kernel. Otherwise at least three of the six pairings are between distinct units, with inner product at most $1/2$. Thus every resulting row has squared norm at most $4(4+2(3+3/2))=52$.

Consider only nonzero cross terms. Since $n\ne0$ lies in the kernel, a row basis has rank at most three. With smallest singular value $\sigma>0$ it gives $\|r\|\le2S/\sigma$, since row selection and shortening cannot increase the output norm. In rank zero $r=0$.

In rank two the Gram matrix of the shortened doubled basis rows has diagonal $4a,4b$ and off-diagonal $2c$ by parity, with $1\le a,b\le13$. Its determinant is $4(4ab-c^2)$, hence at least twelve. At equality $a+b\le20$ by checking $4ab-3=c^2$ over these thirteen choices per index. Thus the squared distance multiplier on $S$ is at most $\max(4\cdot80/12,4\cdot104/16)<5.31^2$ by the trace and determinant. Rank one is immediate.

### A short normal in rank three {#ou-native-slot-rate-normal}

In rank three let $V$ denote the basis volume. The two largest singular values have product at most $3\cdot52/2=78$, so $\|r\|\le156S/V$. The signed minors divided by four give a normal $h$ of length $V/4$ spanning $H_2$. Its integer coordinates have even sum. Every history preserves this lattice, since multiplication by a Hurwitz unit on either side sends the generators $\pm e_a\pm e_b$ (coordinate units here, $a\ne b$) to integer vectors of squared length two.

In rank three $V^2$ is divisible by 32 since $V^2=16\|h\|^2$ and the normal has even coordinate sum. For $V^2\ge864$ use $156/V<5.31$. Otherwise $V^2\le832$.

For $(i,j)=(1,2),(2,3)$ put $D_{ij}=\langle e_i,d_j(r)\rangle+\langle e_j,d_i(r)\rangle$. All rectangles on $r$ agree with those on $v$. With nonzero rotating part choose late zero increments $j<k<l$ as in the cancellation proof. Write $X_S=x_S(n)$ and $Z_S=x_S(r)$. Then
$$
D_{ij}=-\langle X_{ij},Z_{ij}-Z_{ik}-Z_{jl}+Z_{kl}\rangle.
$$
Indeed $X_{ij}$ differs from $X_{ik},X_{jl},X_{kl}$ by $e_j,e_i,e_i+e_j$ respectively. The four matched inner products cancel by orthogonality. Both late actions fix both earlier increments, so the remaining pairings reduce to the singleton differences above. Hence $|D_{ij}|\le\|n\|R$.

Otherwise $f=n$. In the identity $D_{ij}=-\langle f+e_i+e_j,y_{ij}(r)\rangle$ use positions four and five to eliminate the increment part up to $\|e_i+e_j\|R\le2\|n\|R$. Choose three zero positions $a<b<c$. Scalar entries $\langle f,y_{st}(r)\rangle$ vanish on pairs ending at $c$ and on $ab$. Below $c$, two pairs sharing an index differ by at most $\|n\|R$ by completing the rectangle with $c$. Any pair below $c$ is within two such steps of $ab$, and $j\le c$. This bounds the scalar contribution.

Write $F_{ij}=\|e_i-e_j\|$. For $D_{ij}\ne0$ this difference is nonzero by orthogonality, so the two singleton outputs on $h$ differ by a nonzero lattice vector of norm at least $\sqrt2$, giving $\|n\|\le VF_{ij}/(4\sqrt2)$. Retaining the increment term separately in the rectangle estimate gives
$$
|D_{ij}|\le(2\|n\|+F_{ij})R\le(1+2\sqrt{26})F_{ij}T.
$$
The final bound also holds for a zero pairing. By orthogonality and Cauchy–Schwarz,
$$
(F_{12}/2+F_{23}/4)^2\le F_{12}^2/2+F_{23}^2/8\le Q/[2(1+3/\sqrt5)].
$$

Since $(1+2\sqrt{26})^2<5.31^2\cdot2(1+3/\sqrt5)$, the pointwise claim follows from $2\mathcal M(n,r)=-D_{12}/2+D_{23}/4$. Taking expectations by Cauchy–Schwarz, using the singleton moments and comparing scores yields
$$
g\le24\cdot5.31(\sqrt5+3)p^{3/2}+o(g).
$$
Divide by $g$ and pass to the limit to conclude.
