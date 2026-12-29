# Rational Component Readouts and Zero Clocks

<a id="mirror-quarter-native-bridge-observation"></a>

**During a fixed travel time, does recording the quadrant component halfway through change the reunion probability?** `MODEL` Lift the [three-mode coherent junction](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-coherent-cut) to a shell on which the bilateral gates execute. Take the 24 signed Hurwitz units as orthogonal quantum basis states, storing station $x$ as $2x$ in the integer register. Let $A$ connect stations whose real inner product vanishes. Its edges stay inside the [three quadrant components](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-path-three-classes). In the six-prime encoding of §38.18, address $1001=7\cdot11\cdot13$ has rotor pair $(\bar H,H)$ and address $30=2\cdot3\cdot5$ gives its inverse. The former acts on the normalized stations by $Vx=\bar Hx\bar H$, with $H=(1+i+j+k)/2$. Intermediate and final rotor products on doubled stations have integral coordinates because the Hurwitz units are closed under multiplication. Since $V^3=I$ and each application advances the component label by one, the 24 sites form eight three-cycles.

Choose a Hamiltonian $\mathsf H=aA+b(V+V^{-1})$ with real $a,b$ and $\hbar=1$. These hopping amplitudes and the detector specify a finite path sum. Start with any state supported in one component. Each class has eight modes. The adjacency $A$ preserves the components and commutes with the isometry $V$, so its evolution leaves component probabilities invariant. Write $B=V+V^{-1}$. Since $B^2=B+2I$, the coefficient of $I$ in $e^{-ibtB}$ is $(e^{-2ibt}+2e^{ibt})/3$, and the coefficients of $V,V^{-1}$ are both $(e^{-2ibt}-e^{ibt})/3$. The three images occupy different components. Each of the other components receives probability $c(t)=4\sin^2(3bt/2)/9$, and the starting component receives $1-2c(t)$, independently of the internal preparation.

`ARGUED` For $b\ne0$ read the component at $T=2\pi/(3|b|)$. With only the terminal detector the return probability is one. Add a projective component measurement at $T/2$ and discard its outcome. The halfway probabilities are $(1,4,4)/9$ in starting-component-first order. Every conditional state is supported in a single component, so the same transition law applies to the second half. The final return probability is $(1^2+4^2+4^2)/81=11/27$, and the others are $8/27$ each. More generally, over any total time $s$, measure after each of $n$ equal intervals, giving $n-1$ intermediate records and one final readout. The final return probability is

$$
P_n(s)=\frac{1+2\big[(1+2\cos(3bs/n))/3\big]^n}{3}.
$$

The single-interval transition matrix has eigenvalue one on constant vectors and $(1+2\cos(3bs/n))/3$ on the zero-sum subspace. At fixed $s$ this gives $1-P_n(s)=2b^2s^2/n+O(n^{-2})$. Observation here means a projective component record. It can preserve coherence among the eight stations within a component. The terminal fraction $11/27$ alone is also compatible with [other mechanisms of coherence loss](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-record-tomography).

<a id="mirror-quarter-native-zero-clock-three-returns"></a>

**Can a single time setting distinguish an intermediate observation from an ordinate redraw?** `MODEL` In the [bilateral gate component experiment](#mirror-quarter-native-bridge-observation), calibrate two equal durations $t$ and hopping amplitude $b=\gamma$. Draw from the width-one signed Poisson zero law independently on each trial and independently of the initial state and component measurement, keeping the preparation mechanism fixed. Write $F(u)=\mathbb E\cos(u\gamma)$, with total weight $2/((1+\gamma^2)Z)$ for each positive ordinate and its negative partner, counting multiplicities. The frozen classical RH declaration places the nontrivial zeros at real part $1/2$. The ordinates are their actual imaginary parts. Using an ordinate as a hopping amplitude is an additional preparation. Record whether the final component equals the initial one. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

Put $f=F(3t),g=F(6t)$. Keeping one draw across both intervals and observing only at the end gives return probability $P_0=(5+4g)/9$. With a projective component measurement halfway through and its result discarded, each interval has transition eigenvalue $\lambda=(1+2\cos(3\gamma t))/3$ on the zero-sum subspace. Retaining the same ordinate gives $P_1=(1+2\mathbb E\lambda^2)/3$. Independently redrawing the second ordinate gives $P_2=(1+2(\mathbb E\lambda)^2)/3$. Consequently
$$
 P_0-P_1=\frac8{27}(g-f),\qquad
 P_1-P_2=\frac8{27}\operatorname{Var}(\cos(3\gamma t)).
$$
The second difference measures spectral correlation across the two projected intervals. The first compares the effect of a component measurement for a retained spectral draw. Its sign depends on the duration.

`CERT` Set $t=\log(2)/3$. Enclose the [first 10142 tabulated positive heights](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) within $3\cdot10^{-9}$ of their entries and sum $Z_n=\sum w_\gamma$, $S_n(u)=\sum w_\gamma\cos(u\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. The paired product for $\xi$ gives the total mass $Z=\xi'(3/2)/\xi(3/2)$. Interval evaluation of the logarithmic derivative of $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$ gives $0.04613592806046257535<Z<0.04613592806046257537$. At each argument the omitted numerator has magnitude at most this upper endpoint minus $\inf Z_n$. Divide the resulting numerator intervals by this same enclosure of $Z$ and substitute in the return probabilities to obtain
$$
 0.53241<P_0<0.53777,\quad 0.43449<P_1<0.44042,\quad 0.33742<P_2<0.33846.
$$
At this one time setting, every pair of population return intervals is separated by more than $0.09198$. If the observed frequency differs from its true probability by less than $0.0459$, choosing the nearest interval identifies the preparation. Under ideal projection and independent repetitions, 880 return bits suffice for error probability below $5\%$, since $2\exp(-2\cdot880\cdot0.0459^2)<0.05$. This is a sufficient sample budget. [Complete spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

**When does the actual Poisson clock replay its whole trace?** The two-interval experiment uses the width-one cosine mean $F$. Let $\rho_i$ ($i\in\mathbb N$) be Lean’s enumeration of the actual nontrivial zeros, retaining both signs of the ordinates and their analytic multiplicities. Write $\gamma_i=\operatorname{Im}\rho_i$. The classical RH theorem gives $\operatorname{Re}\rho_i=1/2$. For a real width parameter $\eta$, set $w_\eta(i)=1/(\eta^2+\gamma_i^2)$ and write $Y_\eta(s)=\sum_{i\in\mathbb N}w_\eta(i)\cos(\gamma_i s)$ for the actual trace. The physical preparation uses $\eta>0$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

::: {.theorem #thm-ou-actual-clock-spectral-average title="The normalized actual trace is the full spectral average" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonClockPeriods.actualTrace_normalized_eq_spectral"}
For any $\eta,s\in\mathbb R$, with Lean’s totalized division convention (division by zero gives zero),

$$
\frac{Y_\eta(s)}{Y_\eta(0)}
=\sum_{i\in\mathbb N}
  \frac{w_\eta(i)}{\sum_{j\in\mathbb N} w_\eta(j)}\cos(\gamma_i s).
$$
:::

::: proof
Every cosine equals one at zero lag, so $Y_\eta(0)=\sum_{j\in\mathbb N}w_\eta(j)$. Dividing each term by this total mass gives the identity. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-actual-clock-periods title="Zero is the only period of the actual trace" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonClockPeriods.actualTrace_periodic_iff"}
Let $\eta,T\in\mathbb R$ with $\eta>0$. The equality $Y_\eta(s+T)=Y_\eta(s)$ holds for every $s\in\mathbb R$ if and only if $T=0$.
:::

::: proof
For this full actual trace at positive width, the nondifferentiable points at positive lags are exactly the logarithms of prime powers. [Prime-power corner theorem](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonPrimePowers.classify)

If $T>0$ were a period, it would translate the corners at $\log 2$ and $\log 3$ to other corners, making $2e^T$ and $3e^T$ prime powers. Their difference $e^T$ would be an integer greater than one. Any prime divisor of that integer would have to be both $2$ and $3$. If $T<0$ were a period, $-T$ would be a positive period. Translation by zero always preserves the trace. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-actual-clock-strict-visibility title="Strict absolute visibility bound at nonzero lag" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PoissonTrace/ActualPoissonClockPeriods.actualTrace_strict_visibility"}
Let $\eta,s\in\mathbb R$ with $\eta>0$ and $s\ne0$. Then $\lvert Y_\eta(s)/Y_\eta(0)\rvert<1$.
:::

::: proof
The classical RH input gives convergence of the half-width ($\eta=1/2$) spectral sum at zero lag. At positive width each weight is positive and at most $\max(1,1/(4\eta^2))$ times its half-width counterpart. The total mass is therefore finite and positive, and dividing by it gives probability weights. If the normalized average were $+1$, every $\cos(\gamma_i s)$ would equal $+1$, and the cosine addition formula would make $s$ a period of the entire trace. If the average were $-1$, every cosine would equal $-1$, and the double-angle formula would give period $2s$. Both cases contradict the period theorem. The full proof is checked by the Lean kernel.
:::

At width one, $F(s)=Y_1(s)/Y_1(0)$, so the reference bit below starts at unit visibility and has absolute visibility $|F(s)|<1$ after spectral averaging at each nonzero lag. A period requires every reading to recur under the same shift. Individual readings can coincide, as evenness gives $F(s)=F(-s)$. The strict inequality still allows readings arbitrarily close to one. [Near-return witness in the book](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)

<a id="ou-klein64-shared-phase-recovery"></a>

**How many reference bits must share a zero ordinate before the route becomes distinguishable again?** `MODEL` At zero dephasing, prepare the two four-slot halves of the Klein64 state as $(a,sa)$ with $a=(-1,-1,1,0)$ and equally likely route signs $s=\pm1$. After normalization the first-bit factor is $(|0\rangle+s|1\rangle)/\sqrt2$, and the remaining two bits have the same factor $a/\sqrt3$ for both signs. Use the [symmetric width-one signed Poisson law above](#mirror-quarter-native-zero-clock-three-returns) with the critical-line input [@thm-ou-ch03-imported-rh]. Draw an actual zero ordinate $\gamma$, counting multiplicity, independently of $s$. The apparatus adds a relative phase $\gamma t$, giving the first bit $|\psi_s(\gamma,t)\rangle=(|0\rangle+s e^{i\gamma t}|1\rangle)/\sqrt2$. A batch uses one unobserved $\gamma$ and prepares $k$ copies of the bit independently conditional on that draw. [Coherent Klein64 reference preparation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433077285)

Write $F(u)=\mathbb E\cos(u\gamma)$. Symmetry makes the complex phase average equal to $F(u)$. The averaged density matrix entry for binary words $x,y$ is

$$
(\rho_s^{(k)})_{xy}=2^{-k}s^{|x|-|y|}F((|x|-|y|)t),
$$

where $|x|$ is Hamming weight. The phase average depends only on the difference in weights, applying the [shared-ordinate Toeplitz Gram rule](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram) with weights as channel indices.

::: {.theorem #thm-ou-klein64-shared-phase-recovery title="Three-copy reference-bit discrimination with a shared symmetric phase" status="written-proof" proof="pf-ou-klein64-shared-phase-recovery" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D.5, Three-copy reference-bit discrimination with a shared symmetric phase" request="https://github.com/the-omega-institute/trureturing-requests/issues/1567"}
For the equal-prior conditional product preparation above, the finite-copy formulas apply to any symmetric probability law for the ordinate. Let $f=F(t)$ and $g=F(3t)$. With one draw shared across the batch, the optimal success probabilities for identifying $s$ from $k$ reference bits are

$$
\begin{aligned}
P_1=P_2&=\frac{1+|f|}{2},\\
P_3&=\frac12+\frac{\sqrt{15f^2+g^2+6|f(f-g)|}}8 .
\end{aligned}
$$

At $f=0$, sharing gives $P_3=1/2+|g|/8$, while independent redraws give optimal success $1/2$ for every copy count. If $f=0$ or $g<f<0$, three local Pauli $X$ measurements and the product of their outcomes attain the shared-draw optimum.
:::

::: {.proof #pf-ou-klein64-shared-phase-recovery}
Let $\Delta_k=\rho_+^{(k)}-\rho_-^{(k)}$. With equal priors, the effect $E$ for guessing $+$ gives success $1/2+\operatorname{Tr}(E\Delta_k)/2$. Projection onto the positive eigenspace of $\Delta_k$ maximizes this expression. Since $\operatorname{Tr}\Delta_k=0$, this gives the Helstrom formula $P_k=1/2+\|\Delta_k\|_1/4$, where $\|\cdot\|_1$ is the trace norm.

Subtracting the entries leaves only odd weight differences. The preparations are supported on the symmetric subspace, with normalized Dicke basis $|D_j^{(k)}\rangle$ given by the equal-amplitude sums of computational basis vectors of weight $j$. For one bit, $\Delta_1=fX$. For two bits in weight order $0,1,2$, the only entries connect adjacent weights and equal $f/\sqrt2$. The eigenvalues are $0,\pm f$. For three bits, group the even weights $(0,2)$ and odd weights $(1,3)$. The two diagonal blocks vanish, and the block with even rows and odd columns is

$$
C=\frac14\begin{pmatrix}
\sqrt3 f & g\\
3f & \sqrt3 f
\end{pmatrix}.
$$

The nonzero eigenvalues of the difference are the nonzero singular values of $C$ and their negatives. The square of the sum of the two singular values is $\operatorname{Tr}(CC^*)+2|\det C|$, yielding $P_3$.

Conditional on $\gamma,s$, one $X$ outcome has mean $s\cos(\gamma t)$. The product of three outcomes then has mean $s(3f+g)/4$ after spectral averaging, by $\cos(3u)=4\cos^3u-3\cos u$. Multiplying the product by $\operatorname{sgn}(3f+g)$ yields a success probability of $1/2+|3f+g|/8$, with either guess allowed at zero mean. For $f=0$ or $g<f<0$, the radicand is exactly $(3f+g)^2$. With independent redraws the averaged state is $[(I+s f X)/2]^{\otimes k}$, which equals $I/2^k$ for both signs at $f=0$.
:::

`CERT` Use the first $10142$ positive ordinates from Odlyzko's table with radius $3\cdot10^{-9}$ for each entry, and the total-mass enclosure $0.04613592806046257535<Z<0.04613592806046257537$ from the paired $\xi$ product above. Write $w_\gamma=2/(1+\gamma^2)$ and let $Z_n$ be the sum of the tabulated weights. At any real argument, the sum of the absolute values of all omitted cosine numerator terms is at most $\sup Z-\inf Z_n$, since each is bounded by its positive weight. Widen the tabulated numerator interval by this tail bound and divide by the same total-mass enclosure. With these inputs, the Arb calculation gives $F(0.062)>0.0046$ and $F(0.065)<-0.0020$. Evaluating on each of $32$ equal subintervals of $[0.062,0.065]$ gives $F(3t)<-0.16$ throughout. Finite total mass gives uniform convergence of the cosine series and hence continuity of $F$. The intermediate value theorem gives at least one $t_*\in(0.062,0.065)$ with $F(t_*)=0$. At such a root, one or two bits give success $1/2$. With three bits sharing the ordinate, measure $X$ on each and guess the negative of their product to attain the optimum above $0.52$. Independent redraws still yield a maximally mixed state. [Full-spectrum tail bound and root certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433140470) · [Ordinate table and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

The same inputs give a fixed rational setting at $t=13/200$. The enclosures are

$$
\begin{aligned}
-0.013563 &< F(t) < -0.002008,\\
-0.189815 &< F(3t) < -0.178260 .
\end{aligned}
$$

Thus $g<f<0$. Even a joint measurement on two bits sharing the draw has success below $0.507$. Measuring $X$ on each of three bits and guessing the negative of their product attains the three-copy optimum above $0.523$. The rational endpoint can be set directly. [Full-spectrum certificate at the fixed setting](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433140470)

<a id="ou-klein64-dyadic-route-sign"></a>

**Can real-valued measurements distinguish the two routes at every hidden phase?** `MODEL` In the preceding Klein64 reference-bit experiment, fix the route sign $s\in\{-1,1\}$ and the phase $\theta=\gamma t$ shared within one preparation. We now allow a positive integer gain $k$ to multiply the phase. Reading Pauli $X$ gives $\pm1$ with conditional mean $s\cos(k\theta)$. This gain is part of the measurement model. We first compare the exact conditional means and then give a decision using at most three bits per trial.

::: {.proposition #prop-ou-dyadic-route-sign title="Separation of route signs by real cosine readings" status="written-proof" proof="pf-ou-dyadic-route-sign" source="Omega Unification, Appendix D.5, Separation of route signs by real cosine readings" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1572"}
Let $K$ be a nonempty finite set of positive integer gains, and let $v_2(k)$ count the factors of two in $k$. The mean vectors $(\cos(k\theta))_{k\in K}$ and their negatives form two sets as $\theta$ varies. The sets intersect exactly when $K$ has at most two distinct values of $v_2(k)$. For $K=\{1,2,4\}$ their distance in the maximum norm is the unique root $r\in[0,1/2]$ of $-4r^4+4r^3+9r^2+r-2=0$.
:::

::: {.proof #pf-ou-dyadic-route-sign}
Suppose the positive sign at phase $\theta$ gives the same readings as the negative sign at $\phi$. By the cosine sum formula, for each $k$ at least one of $k(\theta+\phi)$ and $k(\theta-\phi)$ is an odd multiple of $\pi$. Gains using the same bracket have ratios of odd integers, hence the same $v_2$. Conversely, for two valuations $a,b$ take $\theta+\phi=\pi/2^a$ and $\theta-\phi=\pi/2^b$. If only one occurs, use $b=a$.

Put $T(x)=2x^2-1$ and $V(x)=(x,T(x),T(T(x)))$. The distance is the minimum of $\|V(x)+V(y)\|_\infty$ over $[-1,1]^2$. Write $u=x+y$, $v=T(x)+T(y)$. The third coordinate expands to $-2+v^2+8u^2+4vu^2-4u^4$. If all three coordinates have absolute value at most $d\le1/2$, the third is at most $-2+9d^2+4d^3-4d^4$, since $z(2+d-z)$ increases on $0\le z\le d^2$. This upper bound must be at least $-d$. The resulting quartic increases strictly on $[0,1/2]$ and has opposite signs at the endpoints, so $d\ge r$. The pair $x,y=(r\pm\sqrt{2+r-r^2})/2$ lies in $[-1,1]$ and gives the three coordinates $(r,r,-r)$, attaining the bound.
:::

`ARGUED` Numerically $0.40070306<r<0.40070307$. Choosing the nearer sign curve always succeeds when the absolute error in each mean is strictly below $r/2$. At equality, the midpoint of a closest pair gives an ambiguous reading. For fixed $t\ne0$, the book's frozen classical RH input and Landau's formula bound the phase sum over positive zeros by $O(H)$ at each nonzero integer multiple of $t$. The zero count up to height $H$ grows as $\Theta(H\log H)$. Weyl's criterion gives density on the circle. Thus $r$ is also the infimum distance when each sign's unknown phase ranges over actual zero ordinates. [@thm-ou-ch03-imported-rh]

`ARGUED` There is also a direct way to eliminate the phase. Write the three conditional means as $A=sx$, $B=sT(x)$ and $C=sT(T(x))$. Applying the doubling formula twice gives $4A^2B-2B-C=s$. With probability $4/7$, read three conditionally independent bits at gains $(1,1,2)$ sharing the same phase, and output their product. With probabilities $2/7$ and $1/7$, respectively, read one bit at gain 2 or 4 and reverse its sign. Choose the operation before observing the phase. For each $s,\theta$ the expected output is $s/7$, giving success probability $4/7$. A fresh zero may be drawn between trials. [Criterion and derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7433492871)

**How reliable must an orientation label be for two gains to distinguish the sign?** Add a quadrature measurement to the preceding real cosine readout. An orientation label takes values $\pm1$, independently of the phase, and is correct with probability $(1+\beta)/2$. One hidden phase $\theta$ gives the population means $s(\cos k\theta+i\beta\sin k\theta)$ at gains $k=1,2$, with $s=\pm1$. Each mean admits a Euclidean error disk of the same radius. The two competing signs may use different hidden phases.

::: {.proposition #prop-ou-dyadic-orientation-margin title="Two-gain noise radius with an imperfect orientation label" status="written-proof" proof="pf-ou-dyadic-orientation-margin" source="Omega Unification, Appendix D.5, Two-gain noise radius with an imperfect orientation label" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1578"}
Put $b=\beta^2$ with $0\le\beta\le1$, and let $b_*=(9+\sqrt{33})/24$. Measure two-readout errors by the larger of their complex moduli. The half-distance of the two sign images is
$$
D(\beta)=
\begin{cases}
\beta(\sqrt{b+8}-\beta)/4,& b\le b_*,\\
\sqrt{1+3b}/4,& b\ge b_*.
\end{cases}
$$
An error radius strictly below $D$ determines the sign uniquely. At $D$, the componentwise midpoint of a closest pair is consistent with both signs.
:::

::: {.proof #pf-ou-dyadic-orientation-margin}
Let $\theta,\phi$ be the phases under the two signs. Write $x=|\cos((\theta-\phi)/2)|$ and $y=|\cos((\theta+\phi)/2)|$. The half-sum and half-difference of the phases can be chosen independently, so $(x,y)$ ranges over the unit square. Sum-to-product gives the half-distances $x\sqrt{b+(1-b)y^2}$ and $|2x^2-1|\sqrt{b+(1-b)(2y^2-1)^2}$ at the two gains. To minimize their maximum we may replace $y^2>1/2$ by $1-y^2$. Set $t=1-2y^2$, so $0\le t\le1$, and put $a=(1+b-(1-b)t)/2$, $v=b+(1-b)t^2$. If $b>0$, the unique optimum at fixed $t$ occurs at the crossing of the increasing $x\sqrt a$ and decreasing $(1-2x^2)\sqrt v$ in $(0,1/\sqrt2)$. Both half-distances increase beyond that interval. For $r\ge0$ and $a\ge2r^2$, evaluating at $x=r/\sqrt a$ shows that the optimum is at least $r$ exactly when
$$
F=(a-2r^2)^2v-r^2a^2\ge0 .
$$

First suppose $b\ge b_*$ and put $r^2=(1+3b)/16$. Then $a\ge b\ge2r^2$, and expansion gives
$$
64F=(1-b)(2t-1)^2\,\cdot\,
\bigl[4(1-b)^2t^2-2(1-b)(1+3b)t+2b^2+3b-1\bigr].
$$
Since $b_*>3/7$, the bracket is nonincreasing on $[0,1]$. Its value at $t=1$ is $12b^2-9b+1\ge0$. The choice $x=y=1/2$ attains $r$.

For $0<b<b_*$ take $r=\beta(\sqrt{b+8}-\beta)/4$. Equivalently $b=2r^2/(1-r)$, so $a\ge b\ge2r^2$ and $0<r<(1+\sqrt{33})/16<3/7$. After substituting for $b$, put $K(t)=4(1-r)^3F/[(1-t)(1+r)(2r-1)]$. Cancelling common factors gives a cubic whose discriminant is
$$
4r^2(8r^2-r-1)(32r^4+28r^3+3r+1)(r+1)^3(2r-1)^3(r-1)^7<0 .
$$
Thus $K$ has exactly one real root, which is simple. Its endpoint values $K(0)=r^2(2r-1)(8r^3-7r^2+2r+1)$ and $K(1)=8r^3(4r^3-r^2+2r-1)$ are both negative. For the first, the concave polynomial $1+2r-7r^2$ is positive at both ends of $[0,1/2]$. For the second, the cubic in parentheses is strictly increasing and still equals $-4/343$ at $3/7$. Hence $K<0$ on $[0,1]$ and $F\ge0$. Equality is attained at $y=0$ and $x=(\sqrt{b+8}-\beta)/4$.

At $b=b_*$ both displayed pairs attain the minimum. At $b=1$ any $y$ with $x=1/2$ gives half-distance $1/2$. At $b=0$ the two expressions vanish together precisely at $(x,y)=(0,1/\sqrt2)$ and $(1/\sqrt2,0)$, so exact observations can fit both signs. The sign images are compact. Applying the triangle inequality and taking the midpoint of a closest pair gives the noise-radius assertion.
:::

At $\beta=1/2$ the radius is $(\sqrt{33}-1)/16\approx0.296535$. At $\beta=4/5$ the minimizing pair lies on the second branch and the radius is $\sqrt{73}/20\approx0.427200$. [Polynomial identities, discriminant and numerical replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434282552)

<a id="mirror-quarter-bridge-mixture-two-times"></a>

**How can terminal-component returns estimate the fractions of all three preparations?** `MODEL` In each trial choose one of the [three preparations](#mirror-quarter-native-zero-clock-three-returns) with fixed probabilities $(w_0,w_1,w_2)$. In order these are terminal observation with a retained ordinate, midpoint projection with retention, and midpoint projection with a redraw. Use the same fractions at both durations and the preceding conditional calibrations for spectral draws and projections. For half-duration $t_q=\log(q)/3$ put $f=F(\log q),g=F(\log(q^2))$. The three pure terminal return rates are
$$
 P_{0q}=(5+4g)/9,\quad P_{1q}=(15+8f+4g)/27,\quad P_{2q}=(9+2(1+2f)^2)/27 .
$$
At one duration the reading leaves a free direction in the interior of the two-dimensional weight simplex. At two durations set $a_q=P_{0q}-P_{2q}$, $b_q=P_{1q}-P_{2q}$ and subtract the redraw reference from each measured return rate $y_q$ to obtain $z_q=y_q-P_{2q}$. Write the two rows $(a_q,b_q)$ as $(a,b),(c,d)$ and the corresponding centered readings as $z,z'$. For $D=ad-bc\ne0$ the inverse is
$$
 \widehat w_0=(dz-bz')/D,\quad \widehat w_1=(az'-cz)/D,\quad
 \widehat w_2=1-\widehat w_0-\widehat w_1.
$$
With exact spectral calibration and absolute error at most $\delta$ in each return rate, every weight has error at most $K\delta$. The exact maximum-norm gain of this linear error map is $K=\max\{|d|+|b|,|c|+|a|,|c-d|+|a-b|\}/|D|$, including the third weight obtained by normalization.

`CERT` Fix the first setting at $q=2$. For the complete width-one spectrum, choosing $q=3$ for the second row gives $-0.00772<D<-0.00296$ and $54.24<K<150.04$. Choosing $q=121=11^2$ gives second-row pure return rates in $(0.47437,0.48007)$, $(0.59452,0.60031)$ and $(0.48814,0.49382)$, respectively, with $0.02074<D<0.02402$ and $K<10.88$. Both settings independently sample the same mechanism mixture. The first duration separates the three pure mechanisms, and the second supplies the extra row needed to identify their fractions.

For replication, use the first 10142 positive heights with radius $3\cdot10^{-9}$ in the cosine numerators of $F$ and apply the preceding omitted-mass bound to each numerator. Evaluate $a_q=(4+12g-8f-8f^2)/27$, $b_q=(4+4g-8f^2)/27$ and $a_q-b_q=8(g-f)/27$ directly before enclosing the determinant and $K$. If only this prefix normalized on itself is used to calibrate the $(2,121)$ templates, its inverse gain is below $9.765$. Enclosing the differences between all six prefix and full-spectrum pure probabilities gives an absolute discrepancy below $0.00331$ for each. Nonnegative mixing carries that same bound to each return rate. Using the prefix inverse on full-spectrum data therefore gives weight errors at most $9.765(\delta+0.00331)$. The first term accounts for measurement error and the second for the finite calibration table. [Height table and full-spectrum tail bound](#mirror-quarter-native-zero-clock-three-returns)

<a id="ou-klein64-spectral-visibility"></a>

**How many harmonics recover a route sign when the contrast is also unknown?** `MODEL` Read the [Klein64 reference bit](#ou-klein64-shared-phase-recovery) at positive integer gains. With one hidden phase, compare the positive route at $\theta=\pi/4$ with the negative route at $\theta=3\pi/4$, both at full contrast. Their first three means agree: $(1/\sqrt2,0,-1/\sqrt2)$. The fourth means are $-1$ and $+1$. More generally, let $u=s(1-\eta)\in[-1,1]$ be the signed visibility, where $s$ is the transport sign and $\eta$ the fraction of coherence lost. Let a fixed mixture of at most $m\ge1$ phases have positive weights $w_\ell$ summing to one. The mean at gain $k$ is $y_k=u\sum_\ell w_\ell\cos(k\theta_\ell)$. All gains use the same mixture. Gain zero would read $u$ directly and is excluded.

::: {.lemma #lem-ou-visibility-flat-floor title="Multiplicity of the spectral floor of a contact Gram matrix" lean="D5/S3/Observer/Tomography/ToeplitzFlatFloorMultiplicity.toeplitz_flat_floor_multiplicity"}
Let $M<N+1$ unit complex contacts $z_r$ have weights $a_r>0$, and let $\omega$ be real. For indices $0\le j,k\le N$, the matrix with entries $\omega\delta_{jk}+\sum_r a_r z_r^j\overline{z_r^k}$ is $\omega I$ plus the adjoint product of the analysis matrix with entries $\sqrt{a_r}\,\overline{z_r^j}$. Its least spectral value is $\omega$, with eigenspace dimension at least $N+1-M$.
:::

::: {.proof #pf-ou-visibility-flat-floor}
The analysis matrix $C$ maps $N+1$ inputs into $M$ outputs. Its kernel has dimension at least $N+1-M$. On this kernel the shifted matrix acts by $\omega$. In every direction its quadratic form exceeds or equals $\omega$ times the squared norm because the remaining term is $\|Cx\|^2$. The full proof is checked by the Lean kernel.
:::

::: {.proposition #prop-ou-klein64-spectral-visibility title="Recovery of signed visibility from consecutive harmonics" lean="D5/S3/Observer/Tomography/CosineVisibility.recover_visibility_as_negative_median D5/S3/Observer/Tomography/CosineVisibility.visibilityEstimate_error D5/S3/Observer/Tomography/CosineVisibility.visibility_minimax_lower D5/S3/Observer/Tomography/CosineVisibility.visibility_first_gains_collision"}
Index a symmetric matrix $A$ from $0$ through $4m$. Set its diagonal to zero and its off-diagonal entries to $y_{|i-j|}$. Then $u=-\operatorname{median}\lambda(A)$. If each mean has absolute error at most $\epsilon\ge0$, the smallest possible worst-case absolute estimation error is $\min(4m\epsilon,1)$. The first $4m-1$ positive gains can give identical noiseless means for opposite unit visibilities.
:::

::: {.proof #pf-ou-klein64-spectral-visibility}
Write $G_{ij}=\sum_\ell w_\ell\cos((i-j)\theta_\ell)$. The addition formula expresses each phase contribution as two outer products, from the vectors with entries $\cos(j\theta_\ell)$ and $\sin(j\theta_\ell)$. Hence $G$ has rank at most $2m$ and diagonal one. Since $A=u(G-I)$, at least $2m+1$ of its $4m+1$ eigenvalues equal $-u$, including when $u=0$. Under noise the absolute row sums of the perturbation are at most $4m\epsilon$. This bounds its spectral norm and therefore the displacement of the middle eigenvalue. Clip the recovered value to $[-1,1]$ if $4m\epsilon<1$, and return zero otherwise.

To see sharpness, split the nontrivial $(4m+1)$-st roots of unity into two groups of $m$ conjugate pairs each. Give each pair weight $1/m$ within its group. For every $1\le k\le4m$ the sum of the $k$-th powers over both groups is $-1$. Taking cosines counts each pair once, so the reading on the first group with visibility $+h$ minus the reading on the second with visibility $-h$ is $-h/(2m)$ in every coordinate. At $h=\min(4m\epsilon,1)$ their midpoint obeys the noise bound for both, forcing absolute error at least $h$ for one. For the noiseless obstruction use the $4m$ roots of $z^{4m}=-1$ and the same grouping. Their power sums vanish for $1\le k<4m$, giving the claimed collision.

The full proof is checked by the Lean kernel.
:::

`ARGUED` If $|u|\ge v_0>0$, the sign is uniformly recoverable precisely for $\epsilon<v_0/(4m)$, with $v_0\le1$. At equality the midpoint construction applies with $h=v_0$. In the book's classical RH setting at fixed $t\ne0$, Landau's formula bounds each fixed nonconstant Fourier sum over the positive zero ordinates through height $H$ by $O_{k,t}(H)$. The zero count grows as $\Theta(H\log H)$, so Weyl's criterion gives dense phases $\gamma t$ modulo $2\pi$. A source free to choose its atoms and weights from these phases can approximate the extremizers. The prescribed infinite [zero-spectrum Gram matrix](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram) requires separate rank or tail control. The observable here measures transport relative to the reference. Comparing the routes' proper times requires an independent clock reading. [@thm-ou-ch03-imported-rh]

**Does the full zero clock preserve the sign of relative transport?** `MODEL`
Use the [Klein64 reference bit with a shared phase](#thm-ou-klein64-shared-phase-recovery).
Let $u\in[-1,1]$ be the mean of the route sign $s=\pm1$, the signed visibility of
the relative transport. Draw the signed zero ordinate $\gamma$ independently of $s$,
assigning mass $1/((1+\gamma^2)Z)$ to each occurrence, with multiplicity.
On the critical line, pair conjugate factors in the product for $\xi(1/2+z)$.
The logarithmic derivative at $z=1$ gives

$$
Z=\sum_{\gamma}\frac{1}{1+\gamma^2}=\frac{\xi'(3/2)}{\xi(3/2)}.
$$

At probe time $t$, gain $k$ sets the phase to $kt\gamma$. Write
$F_k(t)=\mathbb E\cos(kt\gamma)$. The reference-bit Pauli $X$ mean conditional
on $s,\gamma$ is $s\cos(kt\gamma)$, so the average is $y_k=uF_k(t)$.
[The book's classical RH input][ou-full-clock-rh]

::: {.proposition #prop-ou-full-clock-transport-sign title="Transport sign and calibration on the full zero clock" status="written-proof" proof="pf-ou-full-clock-transport-sign" source="Omega Unification, Appendix D.5, Transport sign and calibration on the full zero clock" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1575"}
Let $F_k$ be the real cosine moments of a symmetric phase probability law,
with $F_0=1$. For even $K>0$, set $n=K+1=2q-1$. The normalized Toeplitz Gram
matrix on indices $0,\ldots,K$ has entries $G_{ab}=F_{|a-b|}$.
Let $B=u(G-I)$, with zero diagonal and readings $y_{|a-b|}$ off the diagonal.
If $\widehat u$ is the negative of the median eigenvalue of $B$, then

$$
\widehat u=u(1-\lambda_q(G)),
$$

where $\lambda_q$ is counted from the largest eigenvalue. If retaining $j$
conjugate phase pairs (cosine atoms) leaves mass $\delta$ and $q>2j$, then

$$
0\le\lambda_q(G)\le\frac{n\delta}{q-2j}.
$$

For calibration, allow any integer $K\ge1$. If a phase atom has mass at least
$p\in(0,1]$, then $c=\max_{1\le k\le K}|F_k|$ satisfies the sharp bound

$$
c\ge\max\!\left(0,\frac{(K+1)p-1}{K}\right).
$$

If the vector $(F_k)_{k=1}^K$ is known and $c>0$, and each reading has additive
error of magnitude at most $\varepsilon\ge0$, the minimax absolute error for
estimating $u\in[-1,1]$ is $\min(1,\varepsilon/c)$.
:::

::: {.proof #pf-ou-full-clock-transport-sign}
Subtracting $I$ shifts every eigenvalue of $G$. Multiplication by $u<0$
reverses their order and leaves the middle index $q$ in place. Thus
$\widehat u/u=1-\lambda_q(G)$ for either nonzero sign, and the estimate is zero
when $u=0$.

The conjugate pair at phase $\theta$ contributes
$\cos((a-b)\theta)=\cos(a\theta)\cos(b\theta)+\sin(a\theta)\sin(b\theta)$.
This is a sum of two outer products, so it is positive semidefinite and its
rank is at most two. The retained part has rank at most $2j$. The omitted
matrix $T$ is positive semidefinite and has $\delta$ on its diagonal, hence
trace $n\delta$. Rank interlacing gives $\lambda_q(G)\le\lambda_{q-2j}(T)$.
The latter is bounded by the average of the largest $q-2j$ tail eigenvalues,
which is at most $n\delta/(q-2j)$. For any countable purely atomic ordinate
law, fix $j$ and let even $K$ tend to infinity. The bound tends to $2\delta$.
Then increase $j$ to make $\delta$ arbitrarily small, giving convergence
uniformly in time.

Put $n=K+1$ and center the nonnegative Fejér kernel
$L_n(x)=|\sum_{a=0}^{n-1}e^{iax}|^2/n$ at the atom. Its integral is at least
$np$ since $L_n(0)=n$. Symmetry makes the Fourier coefficients real.
Expanding the kernel and applying the triangle inequality bounds its integral
above by $1+2c\sum_{k=1}^{K}(1-k/n)=1+Kc$. If $p\ge1/n$, put mass $p$ at
root $1$ and divide the remaining mass equally among the other $n$th roots
of unity. Each of the first $K$ coefficients is $(np-1)/K$. If $p\le1/n$,
use the uniform law on all $n$ roots, which makes those coefficients zero.
Both laws are symmetric under conjugation.

Take a coordinate with $|F_k|=c$. Divide its measured mean by $F_k$ and clip
to $[-1,1]$ for error at most $\varepsilon/c$. Estimating zero gives error
at most $1$. Conversely, both $u=\pm m$ with $m=\min(1,\varepsilon/c)$
admit the same all-zero data. Any estimate must err by at least $m$ for one
of those values.
:::

`CERT` At $K=4$ and $t=1/8$, the full median $\lambda_3(G)>1.15495$, so the
exact median estimate reverses the sign of every nonzero $u$. The certificate
takes the first 10142 positive ordinates and their conjugates, keeping the
full denominator $Z$. Its first five moments lie within $10^{-5}$ of
$(99422,-19445,-10809,8489,13036)/10^5$. The corresponding integer Toeplitz
matrix shifted by $-115500 I$ has leading principal minor signs
$(+,-,-,+,+,+)$, including the empty minor. Two sign changes give two negative
eigenvalues, placing the rescaled approximate median above $1.155$. Each
absolute row error sum is less than $5\cdot10^{-5}$, which bounds the eigenvalue
error. Adding the omitted positive semidefinite terms can only raise the median.
[Full-spectrum reversal certificate][ou-full-clock-tail]

`CERT` At $t=4/25$ the same retained part has median below $0.85005$. Adding
the trace of the omitted matrix still gives less than $0.88$, bounding the
full median from above. Split $[1/8,4/25]$ into 32 intervals and enclose the
retained first cosine moment on each. Adding the omitted mass gives an upper
bound below $-0.13$ on every interval. The finite total mass gives uniform
convergence of the cosine sums, so the median is continuous in $t$. At some
interior time, therefore, $\lambda_3(G)=1$ and the median estimate is zero for
every $u$, while the first gain still has $F_1<-0.13$.
[Numerical certificate for the vanishing median][ou-clock-blind]

`CERT` The tail bound gives two sufficient gain counts that hold at every
time. With $K=198$ and $j=15$, the median satisfies $\lambda_q(G)<0.998226$,
preserving the noiseless sign. With $K=40{,}568$ and $j=4{,}307$,
$\lambda_q(G)<0.038174$, giving relative bias below $0.038174$ for nonzero
visibility. [Full-spectrum tail certificate][ou-full-clock-tail]

Known $F_k(t)$ allow the sign and magnitude of visibility to be recovered by
calibrated division. For example, a reference preparation with known $u=1$
at the same $t$ calibrates the coefficients. The first positive ordinate
alone has probability mass greater than $0.10794876$. Coincident phases can
only increase its atom's mass. The Fejér bound then gives at least one of
the first nine gains with $|F_k(t)|>0.00883196$ at every time. The bit readings
estimate the signed visibility of relative transport. Comparing the proper
times of the two routes requires a clock comparison.
[First-ordinate mass and nine-gain calibration][ou-clock-calibration]

[ou-full-clock-rh]: ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh
[ou-full-clock-tail]: https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434023840
[ou-clock-calibration]: https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434047808
[ou-clock-blind]: https://github.com/the-omega-institute/trureturing-requests/issues/1575#issuecomment-7434113379

<a id="mirror-native-bridge-signed-revival"></a>

**Can the endpoint distinguish two evolutions that agree on every sequence of component records?** `MODEL` Compare two actions on the [24 signed stations](#mirror-quarter-native-bridge-observation). The bilateral gate $Vx=\bar Hx\bar H$ satisfies $V^3=I$. Left multiplication $Sx=Hx$ satisfies $S^3=P$, where $P|x\rangle=|-x\rangle$ interchanges antipodes. Both advance the component label by one. For $Z=V,S$ choose the Hamiltonian $aA+b(Z+Z^{-1})$. Start within one component and initially allow only projective component readings.

`ARGUED` The antipode $P$ commutes with the component projections and both evolutions. On its even subspace, $S$ satisfies the same three-cycle identity as $V$. On the odd subspace, use $-S$, whose cube is again $I$, reversing the sign of the coupling $b$. Each component probability depends on $\sin^2(3bt/2)$ and component detection makes the cross terms between parity sectors vanish from the probabilities. Conditional on any recorded label the new state is again supported in one component. Thus the two evolutions agree on the joint distribution of component records at every prescribed sequence of reading times.

Now resolve the signed station at the endpoint. Take $a=0$, $b>0$, and evolve coherently for $\tau=2\pi/(3b)$. Set $\Pi_\pm=(I\pm P)/2$ and $\omega=e^{2\pi i/3}$. The bilateral gate evolves as $\omega I$, whereas left multiplication evolves as $\omega\Pi_++\bar\omega\Pi_-$. With input $|1\rangle$ the probability at $|-1\rangle$ is zero in the former experiment and $|\omega-\bar\omega|^2/4=3/4$ in the latter. The optimal one-use error with equal priors is $(2-\sqrt3)/4$. Indeed, the least possible absolute output overlap is $1/2$, attained by equal weights in the parity sectors, followed by the binary pure-state Helstrom measurement.

Two parallel uses can distinguish the evolutions perfectly. Write $|\pm\rangle=(|1\rangle\pm|-1\rangle)/\sqrt2$ and prepare $(|++\rangle+|+-\rangle+|--\rangle)/\sqrt3$. Both probes are localized in the same initial component. Up to a common phase, the relative phases on the three terms are $1,\omega,\omega^2$, so the output states are orthogonal. This test preserves coherence between antipodes and uses a joint terminal measurement.

<a id="ou-klein64-resonant-phase-readout"></a>

**Can three readings cancel a shared random phase and retain the transport sign?** `MODEL` In the [Klein64 reference-bit experiment](#ou-klein64-shared-phase-recovery), the two route signs $s=\pm1$ have equal priors and visibility magnitude $0\le v\le1$. A trial uses one hidden phase $\theta$. Prepare the bits independently conditional on $s,\theta$, choosing their positive integer gains before the trial. At gain $k$, the Pauli $X$ and $Y$ readings have means $sv\cos(k\theta)$ and $sv\sin(k\theta)$, and the $Z$ mean is zero. Picture three dials with gains $1,1,2$. The sum of the first two angles tracks the third. How can one binary reading on each dial test this relation?

::: {.proposition #prop-ou-klein64-resonant-phase-readout title="Resonant sign discrimination with three common-phase reference bits" status="written-proof" proof="pf-ou-klein64-resonant-phase-readout" source="Omega Unification, Appendix D.5, Resonant sign discrimination with three common-phase reference bits" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1577"}
Fix three positive integer gains. Allow any joint measurement, average the probability of a correct guess over the two signs, then take the infimum over phases. The maximum of this worst-phase success is $1/2+v^3/8$ if the gains can be ordered so that $c=a+b$. It is $1/2$ for all other triples and for any one or two positive gains.
:::

::: {.proof #pf-ou-klein64-resonant-phase-readout}
For $c=a+b$, choose uniformly among the axis settings $XXX,XYY,YXY,YYX$ in gain order $(a,b,c)$. Multiply the three binary outcomes, reverse the product's sign in the last setting, and use the result to guess $s$. Expanding $\Re[e^{ia\theta}e^{ib\theta}e^{-ic\theta}]=1$ gives the four signed products. At every phase the conditional mean output is therefore $sv^3/4$, giving success $1/2+v^3/8$.

For any measurement the worst-phase success is at most its uniform-phase average. For $d\le3$ bits and a basis word $x$, write $q(x)=\sum_j k_jx_j$. Averaging over the phase retains entries with $q(x)=q(y)$, where the density matrix entry is $2^{-d}(sv)^{d_H(x,y)}$ and $d_H$ is Hamming distance. Only odd distances can distinguish the signs. Distance one changes the sum of the positive gains. Distance three requires complementary subsets of equal gain sum, so one gain must be the sum of the other two. With $c=a+b$ the only unordered pair is $110,001$. The difference of the two averaged density matrices has value $v^3/4$ at those two off-diagonal positions and vanishes elsewhere. Its trace norm is $v^3/2$, giving the claimed upper bound by the equal-prior binary discrimination formula. In all other cases the averaged states coincide and a fair guess attains the upper bound $1/2$.
:::

`ARGUED` Keep gains $1,1,2$ and the four axis settings, and allow three phases $\theta_1,\theta_2,\theta_3$. The conditional mean product output becomes $sv^3\cos(\theta_1+\theta_2-2\theta_3)/4$. With the book's classical RH input, normalize the weights $1/(1+\gamma^2)$ over signed zero ordinates with multiplicity and put $F(t)=\mathbb E\cos(t\gamma)$. Draw one ordinate for each block of bits, independently across blocks. Sharing all three, sharing only the first two, sharing the third with just one of the others, and redrawing for all three give respective multiples of $sv^3/4$ equal to $1,\ F(2t)^2,\ F(t)^2,\ F(t)^2F(2t)$. [@thm-ou-ch03-imported-rh]

`CERT` In calibration trials record the prepared sign $s$ and score the signed product output multiplied by $s$, with $v>0$. The expected score is $s$ times the conditional mean above. With freshly randomized fair signs and hidden labels, the product alone is fair under every sharing law. Take $t=1/8$. Using the published errors for the first $10142$ ordinate pairs, the normalization $\xi'(3/2)/\xi(3/2)$, and the omitted total weight to bound the remaining cosine sums gives $-0.004566<F(t)^2F(2t)<-0.003608$. The independent-redraw score is therefore negative, whereas the fully shared score is positive. If fractions $q,1-q$ of trials respectively share all three or redraw all three, write $B=F(t)^2F(2t)$. The expected score crosses zero at $q_*=-B/(1-B)$ with $0.00359<q_*<0.00455$. This reading tests whether the bits shared an ordinate. Comparing the routes' elapsed proper times requires a clock reading. [Zero intervals and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434243963)

<a id="mirror-quarter-zero-clock-frequent-observation"></a>

**With increasingly frequent component readings at fixed duration, do both zero clocks return to the starting component?** `MODEL` Use the [bilateral gate and zero clock](#mirror-quarter-native-zero-clock-three-returns) for a total duration $s\ne0$. Divide it into $n$ equal intervals and projectively read the component after each. Assign each positive ordinate and its negative partner combined probability $2/[Z(1+\gamma^2)]$, counting multiplicity, with $Z$ the sum of the unnormalized pair weights. Write $\lambda(x)=(1+2\cos x)/3$. For a given ordinate the transition matrix has eigenvalue $\lambda(3s\gamma/n)$ on the zero-sum subspace. Retaining one draw throughout and drawing independently on each interval give respective return probabilities

$$
P_{\rm keep}=\tfrac13+\tfrac23\mathbb E[\lambda(3s\gamma/n)^n],\qquad
P_{\rm draw}=\tfrac13+\tfrac23[\mathbb E\lambda(3s\gamma/n)]^n.
$$

`ARGUED` For the complete spectrum, retaining the ordinate gives $P_{\rm keep}\to1$, while independent redraws give $P_{\rm draw}\to1/3$. At fixed $s$ the rates are
$$
1-P_{\rm keep}\sim\frac{|s|}{Z\sqrt{3\pi}}\frac{\log n}{\sqrt n},
\qquad P_{\rm draw}-\tfrac13=n^{-|s|/Z+o(1)}.
$$

For the first formula set $L=\sqrt n$. The [positive ordinate count](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $N(T)\sim T\log T/(2\pi)$. On compact intervals $0<\varepsilon\le y\le R$, the measures $(L/\log L)\Pr(|\gamma|/L\in dy)$ converge weakly to $dy/(\pi Z y^2)$. At $y=|\gamma|/L$ the kernel $1-\lambda(3sy/L)^n$ converges locally uniformly to $1-e^{-3s^2y^2}$. The difference-of-powers identity and $|\lambda|\le1$ bound it globally by $\min(2,3s^2y^2)$. Partial summation with the same count bounds its two scaled tails by $O_s(\varepsilon)$ and $O((1+\log R)/R)$ respectively. Passing to the limit and using $\int_0^\infty(1-e^{-3s^2y^2})\,dy/y^2=|s|\sqrt{3\pi}$ gives the first rate. For independent draws, the same count applied to the central cosine kernel gives $1-\mathbb E\cos(u\gamma)\sim |u|\log(1/|u|)/(2Z)$, using $\int_0^\infty(1-\cos y)\,dy/y^2=\pi/2$. Substitute $u=3s/n$ and take the $n$th power. The measurement protocol is common to both experiments. Their different limits arise from the correlation of the ordinate across intervals.

<a id="mirror-quarter-zero-clock-memory-scale"></a>

**As readings become more frequent, for how many intervals must the clock retain one zero draw to leave a trace at reunion?** `MODEL` Keep the [component detector at every interval](#mirror-quarter-zero-clock-frequent-observation), the complete paired spectrum, and the fixed nonzero total duration $s$. Use one ordinate for each block of $k$ intervals, independently redrawing between blocks, with $k\mid n$. Put $\theta_{n,k}=\mathbb E[\lambda(3s\gamma/n)^k]$. Multiplication of the $n/k$ block transfer matrices on the zero-sum subspace gives return probability $(1+2\theta_{n,k}^{\,n/k})/3$.

`ARGUED` Write $C_s=|s|\sqrt{3/\pi}/Z$. When $k/(\log n)^2$ tends to zero, a positive finite $v$, or infinity, the return probability tends respectively to
$$
\frac13,\qquad \frac{1+2e^{-C_s/\sqrt v}}3,\qquad 1 .
$$
At a common observation frequency and total travel time, changing how many intervals share the sampled ordinate suffices to produce these three limits.

For $k\to\infty$ take $L=n/\sqrt k$. Writing the ordinate as $Ly$ gives single-block kernel $1-\lambda(3sy/\sqrt k)^k$. It converges locally uniformly to $1-e^{-3s^2y^2}$ and is bounded by $\min(2,3s^2y^2)$. The scaled count and tail bounds in the preceding experiment give $1-\theta_{n,k}\sim C_s\log(L)/L$. This deficit tends to zero. Raising the eigenvalue to the $n/k$ power gives leading logarithm $-C_s\log(n/\sqrt k)/\sqrt k$. At the critical scale $\log(n/\sqrt k)\sim\log n$. For fixed $k=K$, let $S_K$ be the sum of $K$ independent uniform draws from $\{-1,0,1\}$. Then $\lambda(x)^K=\mathbb E\cos(xS_K)$. Substituting the central cosine cusp gives $1-\theta_{n,K}\sim3|s|\mathbb E|S_K|\log n/(2Zn)$. Since $\mathbb E|S_K|>0$, bounded block lengths also yield the first limit.

<a id="ou-clock-sharing-separable"></a>

**When every pair of clocks agrees in law, what can two laboratories still read?** `MODEL` Compare two equally likely preparations in the [Klein64 reference-bit experiment](#ou-klein64-shared-phase-recovery). Preparation I shares a single clock draw across three bits with probability $1/3$ and otherwise draws all three independently. Preparation II always shares exactly one pair, chosen uniformly, with an independent draw for the remaining bit. Under both preparations any given pair shares with probability $1/3$. Each trial also has an independent, fair, hidden route sign $s=\pm1$. Given the sign and ordinates, prepare the bits independently with visibility $0<v\le1$, diagonal entries $1/2$, and upper-right entry $sv e^{-it\Gamma}/2$. Independent clock draws use the same symmetric law. Add a fourth bit that reuses the third ordinate and has an independent conditional preparation.

::: {.proposition #prop-ou-clock-sharing-separable title="Optimal discrimination of clock sharing with a hidden route sign" status="written-proof" proof="pf-ou-clock-sharing-separable" source="Omega Unification, Appendix D.5, Optimal discrimination of clock sharing with a hidden route sign" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1583"}
The optimal success on the original three bits is $1/2$. Write $F(t)=\mathbb E\cos(t\Gamma)$ and let $c,e,f,g$ stand for $F(t),F(2t),F(3t),F(4t)$ respectively. Put
$$
 A=(1-e)(1+e-2c^2),\qquad B=c(2ce-c-f),\qquad C=g-e^2-2cf+2c^2e .
$$
Optimal joint success on the four bits is $1/2+v^4G/96$, where $G=|A|+2|B|+|C|$. Any division of the bits into two nonempty laboratories attains this value with joint operations within each lab and classical communication between them. If every measurement effect is fully separable across the four bits, optimal success is $1/2+v^4L/96$, where
$$
 L=\max_{-1\le r\le1}\left(\sqrt{A^2+B^2+2ABr}+\sqrt{B^2+C^2+2BCr}\right).
$$
Individual measurements along four fixed equatorial axes attain this latter probability. The optima coincide exactly when $B=0$ or $AC\ge0$.
:::

::: {.proof #pf-ou-clock-sharing-separable}
Averaging the fair sign eliminates every matrix entry at odd Hamming distance. Entries at distance zero or two involve at most two clock draws, whose joint laws agree. Thus the original three-bit averages coincide. The four-bit difference $\Delta=\rho_{\rm I}-\rho_{\rm II}$ can survive only between complementary binary words. Opposite exponents on the third and fourth bits cancel their shared phase. Orient the four remaining pairs so that both final exponents are negative. The entries for first signs $++,+-,-+,--$ are $v^4(A,B,B,C)/48$. For instance, at $++$ full sharing gives phase factor one, the three pair-sharing terms sum to $e^2+2c^2$, and independent redraws give $c^2e$. Each complementary pair is a two-dimensional block with eigenvalues equal to its entry and its negative. The equal-prior success formula $1/2+\|\Delta\|_1/4$ gives the joint bound.

Across a bipartition each lab first projects onto its local planes spanned by a word and its complement. This preserves every relevant coherence. After the plane indices are exchanged, the two logical bits have at most two complementary coherences. Their signs can be matched by the sum and difference of two equatorial measurement angles. The labs can choose both angles to realize the required sum and difference, then compare the product of their binary outcomes to attain the optimum in each block.

Refine all effects of a fully separable measurement into positively weighted rank-one product effects. In a unit product vector the complementary amplitude products have a common modulus at most $1/16$, attained on the equator of every bit. The four surviving phases give an adjustable overall phase and two unit complex numbers $x,y$ with relative factors $1,x,y,xy$. Each product expectation $|\langle\Delta\rangle|$ is therefore at most $2v^4/(16\cdot48)$ times $\max_{|x|=|y|=1}|A+B(x+y)+Cxy|$. The traces of all refined effects sum to $16$. In the equatorial product basis attaining this maximum, reversing one binary outcome changes only the overall sign, so every term attains the bound. Maximizing first over $y$ gives $|A+Bx|+|B+Cx|$, and $r=\Re x$ yields $L$. When $B\ne0$ and $AC<0$, the two summands require opposite values of $r$ to attain their individual upper bounds. In all other cases both bounds can be attained together.
:::

`CERT` On the book's classical RH input, normalize weights $1/(1+\gamma^2)$ over all signed zero ordinates with multiplicity. At $t=\log3$ one gets $A>0,B<0,C>0$, so individual readings attain joint success. At $t=\log5$ the bounds are $A>0.5711,-B>0.1289,-C>0.1632$. Put $a=|A|, b=|B|, d=|C|$. Rationalizing the two triangle deficits gives $G-L\ge2\min(ab/(a+b),bd/(b+d))$ for these opposite signs and positive moduli. The success advantage of the two labs over fully separable measurements thus exceeds $0.0015v^4$. The calculation encloses the first $10142$ ordinate pairs and bounds all omitted terms by the remaining normalized mass. This experiment tests clock sharing. Comparing the elapsed proper times of the two routes requires a separate clock reading. [@thm-ou-ch03-imported-rh] [Full-spectrum replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434628734)

<a id="mirror-quarter-zero-clock-height-scale"></a>

**Why can an independently redrawn finite zero table and the full spectrum give different return probabilities?** `MODEL` In the [frequent component detector](#mirror-quarter-zero-clock-frequent-observation), draw independently on every interval from the pairs with $0<\gamma\le H$, normalizing by their own weight sum $Z_H$. Denote this expectation by $\mathbb E_H$ and put $m_{n,H}=\mathbb E_H\lambda(3s\gamma/n)$. The terminal return probability is $(1+2m_{n,H}^{\,n})/3$ at fixed total duration $s\ne0$.

`ARGUED` Increase both the number of readings $n$ and the height cutoff $H$. If $H\log H/n\to v$ for $0\le v\le\infty$, then
$$
P_{n,H}\ \longrightarrow\ \frac{1+2\exp[-3s^2 v/(\pi Z)]}{3}.
$$
The exponential factor vanishes at the infinite endpoint. The critical height is of order $n/\log n$. Holding a nonempty catalogue fixed gives return probability tending to one.

Indeed, $\gamma^2/(1+\gamma^2)=1-1/(1+\gamma^2)$ gives $\mathbb E_H\gamma^2=2N(H)/Z_H-1\sim H\log H/(\pi Z)$. When $H=o(n)$, the quadratic cosine expansion is uniform over the catalogue, so $n(1-m_{n,H})\sim3s^2\mathbb E_H\gamma^2/n$. This proves the finite-$v$ limits. If $H\log H/n\to\infty$, keep only nonnegative losses at heights below $h=\min(H,n/\sqrt{\log n})$. Here $h=o(n)$ and $h\log h/n\to\infty$, so this contribution alone forces $n(1-m_{n,H})\to\infty$. Also $m_{n,H}\to1$ by first keeping a fixed low-frequency catalogue and bounding the full spectral tail above it. Hence $m_{n,H}^{\,n}\to0$. The calculation assumes an independent redraw after every component projection and makes detector bandwidth and observation frequency separately adjustable in the experiment.

<a id="mirror-quarter-short-time-clock-cutoff"></a>

**How does a short delay change what the four reference bits can distinguish?** `MODEL` Use the [four-bit clock-sharing experiment](#prop-ou-clock-sharing-separable). The fourth clock repeats the third draw. The visibility $0<v\le1$ is fixed throughout the experiment. Each trial draws one independent fair hidden sign shared by all four bits. Write $P_{\rm joint}$ for the maximum success over joint measurements, attainable by a protocol for every partition into two laboratories, and $P_{\rm sep}$ for the maximum with a fully separable POVM across all four bits. The label being inferred is the clock-sharing preparation.

::: {.proposition #prop-ou-short-time-clock-cutoff title="Short-time bipartite advantage and moving-cutoff boundary" status="written-proof" proof="pf-ou-short-time-clock-cutoff" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D.5, Short-time bipartite advantage and moving-cutoff boundary" request="https://github.com/the-omega-institute/trureturing-requests/issues/1583"}
The preceding [four-bit discrimination proposition](#prop-ou-clock-sharing-separable) gives $P_{\rm joint}-P_{\rm sep}=v^4(G-L)/96$. Its $A,B,C$ depend on $F(t),F(2t),F(3t),F(4t)$. Below, $C_H$ is that same coefficient computed with the normalized retained law.

For the complete paired zero clock, positive ordinates are counted with multiplicity and have weights
$2/((1+\gamma^2)Z)$, where
$Z=\xi'(3/2)/\xi(3/2)$. Then, as $t\downarrow0$,

$$
P_{\rm joint}-P_{\rm sep}
\sim \frac{v^4}{48Z^2}t^2\log^2(1/t).
$$

Every fixed finite symmetric positive catalogue with at least two distinct absolute ordinates and positive retained weights has $P_{\rm joint}=P_{\rm sep}$ for all sufficiently small positive $t$.

For a cutoff $H=H(t)$, retain $0<\gamma\le H$ and renormalize the retained law. If
$\ell=\log(1/t)$ and $Ht/\ell\to y\in(0,\infty)$, then the fourth-harmonic coefficient satisfies

$$
\frac{C_H}{t}\longrightarrow
\frac{1}{\pi Zy}-\frac{\log(729/256)}{2Z}.
$$

Writing

$$
y_* = \frac{2}{\pi\log(729/256)},
$$

the optima coincide for $y<y_*$ and the joint optimum is strictly higher for $y>y_*$, in each case for all sufficiently small $t$. At $y=y_*$ the answer depends on the finer scaling of $H(t)$.
:::

::: {.proof #pf-ou-short-time-clock-cutoff}
Use the success criterion and complementary-block proof in the [four-bit proposition](#prop-ou-clock-sharing-separable). In particular, equality of the two optimal successes is equivalent to $B=0$ or $AC\ge0$.

For the complete clock, use the book's [published critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and its [Riemann--von Mangoldt zero count](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp). The published width-one expansion gives, for each fixed positive integer $k$ and a constant $b$ independent of $k$,

$$
1-F(kt)=\alpha kt\left[\log(1/t)+b-\log k\right]
+O\!\left(t^2\log^2(1/t)\right),
\qquad \alpha=\frac1{2Z}.
$$

Put $H_0=\alpha t\log(1/t)$. Direct Taylor expansion of the displayed $A,B,C$ gives

$$
A\sim4H_0^2,\qquad B\sim-2H_0,
\qquad C\sim-\alpha t\log(729/256).
$$

The coefficient of $t\log(1/t)$ cancels in $C$, because its linear part is
$-\delta_4-2\delta_1+2\delta_3$ for $\delta_k=1-F(kt)$. Hence $A>0$, $B<0$, and $C<0$ for small $t$. The derivative at $r=1$ of the concave objective defining $L$ is

$$
-\frac{A(-B)}{-B-A}+\frac{(-B)(-C)}{-B-C}>0
$$

for sufficiently small $t$, since $A\ll -C\ll -B$. The maximum is therefore at $r=1$, and
$G-L=2A$. Substitution into the two success formulas gives the stated
$v^4t^2\log^2(1/t)/(48Z^2)$ gap.

For a finite symmetric catalogue write $m_j=\mathbb E\Gamma^j$ and
$V=m_4-m_2^2$. At least two distinct absolute ordinates with positive weights give $V>0$. Expanding the cosine series at zero gives

$$
A=m_2Vt^6+O(t^8),\qquad
B=-2Vt^4+O(t^6),\qquad
C=4Vt^4+O(t^6).
$$

Thus $A>0$ and $C>0$ throughout a sufficiently small interval. The equality criterion gives exact equality of the two optima on that interval.

It remains to track a moving cutoff. Define the omitted tails

$$
R_k=\sum_{\gamma>H}\frac{2\cos(kt\gamma)}{Z(1+\gamma^2)},
\qquad D=R_0,
$$

so that the normalized retained moment is
$F_H(kt)=(F(kt)-R_k)/(1-D)$. From the Riemann--von Mangoldt formula with remainder $O(\log x)$, partial summation gives

$$
D=\frac{\log(H/(2\pi))+1}{\pi ZH}
+O\!\left(\frac{\log H}{H^2}\right).
$$

For every fixed $k\ge1$, the same summation and two integrations by parts give

$$
R_k=-\frac{\log(H/(2\pi))\sin(ktH)}{\pi Z\,ktH^2}
+O\!\left(\frac{\log H}{t^2H^3}+\frac{\log H}{H^2}+\frac{t\log H}{H}\right).
$$

The gradient of
$C(c,e,f,g)=g-e^2-2cf+2c^2e$ at $(1,1,1,1)$ is $(2,0,-2,1)$. In the regime $Ht/\ell\to y$, these estimates yield

$$
C_H=C+D-2R_1+2R_3-R_4+o(t/\ell).
$$

Combining this with the complete-clock expansion gives

$$
\frac{C_H}{t}\longrightarrow
\frac{1}{\pi Zy}-\frac{\log(729/256)}{2Z}.
$$
The same estimates give $A_H\sim t^2\ell^2/Z^2>0$ and $B_H\sim-t\ell/Z<0$. Therefore the sign of $C_H$ selects the equality criterion, producing the threshold $y_*$.

At the dividing value, write $y(t)=Ht/\ell$, which tends to $y_*$. Then $C/t=-1/(\pi Zy_*)+O(t\ell^2)$, $D/t=1/(\pi Zy(t))+O(\log\ell/\ell)$ and $R_k/t=O(1/\ell)$, so

$$
\frac{C_H}{t}=\frac1{\pi Z}\left(\frac1{y(t)}-\frac1{y_*}\right)+O\!\left(\frac{\log\ell}{\ell}\right).
$$

With $y(t)=y_*(1-\ell^{-1/2})$, $C_H>0$ for all sufficiently small $t$ and the two optima agree. With $y(t)=y_*(1+\ell^{-1/2})$, $C_H<0$ and the joint measurement is strictly better. One cutoff curve can also alternate between the two outcomes. Let $H$ be the larger solution of $tH=y_*[\log(H/(2\pi))+1]$. The main term of $D$ then cancels the leading term of the complete clock exactly, and the boundary oscillation remains:

$$
\frac{C_H}{t}=\frac{1}{\pi Zy_*^2\ell}\left[2\sin u-\tfrac23\sin(3u)+\tfrac14\sin(4u)\right]+o\!\left(\frac1\ell\right),
\qquad u=tH.
$$

As $t\downarrow0$, $u$ tends to infinity continuously. The bracket equals $8/3$ at $u\equiv\pi/2$ and $-8/3$ at $u\equiv3\pi/2\pmod{2\pi}$, so both signs occur at arbitrarily small $t$.
:::

[Complete-clock derivation and finite-catalogue comparison](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434740119) · [Moving-cutoff derivation](https://github.com/the-omega-institute/trureturing-requests/issues/1583#issuecomment-7434784686)

<a id="mirror-quarter-class-finite-resolution"></a>

**Can an angular reading of finite precision resolve the three rational quadrant components?** `ARGUED` Calibrate angles from $p=1$. In the [rational quadrant graph](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components), $K$ consists of stations with odd reduced common denominator. Each of the other two classes has denominator $2\bmod4$. Suppose the endpoint height is at most $B\ge2$, and let $T$ be the largest integer at most $B$ equal to two modulo four. The least angular distance from $1$ to either other component is exactly
$$
\arccos(1-1/T).
$$
Indeed, for any such endpoint $q=(a,x,y,z)/D$ one has $a\le D-1$, hence $\langle1,q\rangle\le1-1/T$. For each $D\equiv2\bmod4$, the number $2D-1\equiv3\bmod8$ is the sum of three odd squares. Use these three coordinates in $q=(D-1,x,y,z)/D$. Its norm is one and the first coordinate guarantees the reduced denominator. Quaternion conjugation interchanges the two nontrivial classes while preserving the scalar part. Taking $D=T$ proves attainment in each class. At $B=14$, for instance, $(13,5,1,1)/14$ and its conjugate attain the bound. [Formal proof of the three-square representation](https://isa-afp.org/entries/Three_Squares.html)

Without a denominator bound the exact discrete label cannot be read by a continuous function of direction. In the stereographic chart $((1-\lVert t\rVert^2),2t)/(1+\lVert t\rVert^2)$ use rational triples $t=(2u,2v,2w)/m$ with odd positive $m$. Their images have odd common denominator. Such triples are dense in $\mathbb R^3$, so $K$ is dense in the real unit sphere. Left multiplication by $H$ or $H^2$ makes each other component dense as well. A real scalar that is constant on every rational quadrant edge and extends continuously to the real sphere is constant on a dense component, hence everywhere. An experiment comparing two uncertain directions must also account for the angular errors on both readings.

<a id="mirror-quarter-class-two-station-distance"></a>

**When both rational stations can move, how close can two different quadrant components come?** `ARGUED` Write $C_0=K,C_1=HK,C_2=H^2K$. Fix $j\ne k$ and prescribe odd parts $d,e$ for the two common denominators. The denominator equals its odd part in $C_0$ and twice its odd part in $C_1,C_2$. For $p\in C_j,q\in C_k$ the least squared chord is exactly $1/(de)$. Indeed, $r=\bar p q$ has nontrivial class, so its reduced denominator has precisely one factor of two and its odd part divides $de$. Thus $\operatorname{Re}r<1$ and $1-\operatorname{Re}r\ge1/(2de)$. The squared chord is twice this difference.

For attainment put $M=2de$ and choose odd $x,y,z$ with $x^2+y^2+z^2=2M-1$ as in the [fixed-station construction](#mirror-quarter-class-finite-resolution). Use $r=(M-1,x,y,z)/M$, conjugating if necessary to put it in $C_{k-j}$ with subscripts modulo three. In the Hurwitz order $R=\mathbb Z^4\cup(\mathbb Z+1/2)^4$ the quaternion $\alpha=de\,r$ has norm $N(\alpha)=(de)^2$. Every odd prime $\ell\mid de$ fails to divide $\alpha$ because its doubled scalar coordinate $M-1$ is coprime to $\ell$.

We can write $\alpha=\beta\delta$ in $R$ with $N(\beta)=d^2$ and $N(\delta)=e^2$. To see this, the order admits Euclidean division for its norm. Rounding four quotient coordinates to integers leaves squared error at most one, and equality means that the quotient itself lies on the half-integer lattice and can be taken exactly. For $\ell\mid N(a)$ with $a\notin\ell R$, the right ideal $aR+\ell R=gR$ gives a common left divisor with $N(g)\mid\ell^2$. If $N(g)=1$, a relation $au+\ell v=1$ contradicts reduction of its norms modulo $\ell$. If $N(g)=\ell^2$, then $\ell$ is $g$ times a unit and $a\in\ell R$. Hence $N(g)=\ell$. Strip a left divisor for each prime factor of $d^2$ with multiplicity. Divisibility of a remaining factor by the central $\ell$ would imply divisibility of $\alpha$. This also handles common prime factors of $d$ and $e$.

Take $p_0=\bar\beta/d$ and $q_0=\delta/e$. Their relative element is $r$. Left multiplication by the same power of $H$ puts the endpoints into $C_j,C_k$. The odd parts of their heights divide $d,e$ respectively. The reduced relative scalar $(M-1)/M$ forces both divisibilities to be equalities. This proves attainment with precisely the prescribed heights.

If both heights are at most $B\ge2$, let $O$ be the greatest odd integer at most $B$ and $T$ the greatest integer at most $B$ equal to two modulo four. The minimum chord from $C_0$ to either other class is $\sqrt{2/(OT)}$, and between the two nontrivial classes it is $2/T$. At $B=14$, for example, $(12,5,0,0)/13$ and $(13,5,1,1)/14$ have squared chord $1/91$. Reversing the third coordinate of the latter station gives two height-14 stations with squared chord $1/49$. With both stations free, the minimum distance decreases on the scale $1/B$. The fixed calibration at $1$ instead has scale $1/\sqrt B$.

<a id="mirror-quarter-zero-clock-joint-resolution"></a>

**Both a narrower spectrum and reusing an ordinate across intervals can raise the return rate. How can frequent component observations distinguish them?** `MODEL` Vary the [detector height](#mirror-quarter-zero-clock-height-scale) and the [number of intervals sharing an ordinate](#mirror-quarter-zero-clock-memory-scale) together. Divide the total duration $s$ into $n$ intervals. Read the component after each interval, drawing independently from the spectrum through height $H$ once per block of $k$ intervals, with $k\mid n$. Consider $k\sim v(\log n)^2$ and $H\sim c\,n/\log n$ for positive finite $c,v$. For limiting return probability $P(s)$ the negative logarithm of the contrast is
$$
D(s)=-\log\frac{3P(s)-1}{2}
=\frac{I_s(c\sqrt v)}{\pi Z\sqrt v},\qquad
I_s(b)=\int_0^b\frac{1-e^{-3s^2y^2}}{y^2}\,dy.
$$

`ARGUED` In the block calculation put $L=n/\sqrt k$ and truncate at $y=H/L\to c\sqrt v$. The limiting scaled zero count has a continuous density, so the cutoff carries no atom, and $Z_H\to Z$. The single-block loss is asymptotic to $(\log L/L)I_s(c\sqrt v)/(\pi Z)$. Multiplying by $n/k$ gives the formula. At fixed $v$, letting $c$ increase without bound yields integral $|s|\sqrt{3\pi}$. At fixed $c$, letting $v\downarrow0$ gives $D(s)\to3cs^2/(\pi Z)$, recovering the two individual limits.

With known $Z$, two distinct nonzero absolute durations determine $c,v$. Take $0<s_1<s_2$ and measure $D(s_2)/D(s_1)=I_{s_2}(b)/I_{s_1}(b)$ at $b=c\sqrt v$. For $a_i=3s_i^2$, the function $(1-e^{-a_2z})/(1-e^{-a_1z})$ decreases strictly for $z>0$ since its logarithmic derivative is $a_2/(e^{a_2z}-1)-a_1/(e^{a_1z}-1)<0$. The ratio of integrals is a positive weighted average of the integrand ratio on $(0,b)$. It decreases strictly in $b$, with endpoint values $(s_2/s_1)^2$ and $s_2/s_1$. An interior measured ratio therefore fixes $b$ uniquely. Recover $\sqrt v=I_{s_1}(b)/(\pi ZD(s_1))$ and then $c=b/\sqrt v$. This inversion uses calibrated limiting return probabilities.

<a id="ou-five-point-clock-tail"></a>

**Where should a clock put the probability missing from a finite zero table?** `MODEL` Consider a trial of the four-bit Klein64 experiment at delay $t$. The book's paired width-one Poisson clock has $F(t)=Z^{-1}\sum_{\gamma>0}2\cos(t\gamma)/(1+\gamma^2)$ with $Z=\sum_{\gamma>0}2/(1+\gamma^2)$, counting zeros with multiplicity. Keep every ordinate through height $H$ with its original weight. Divide the remaining probability $D$ equally among the fifth roots of unity on the phase circle. The five arrows of weight $D/5$ sum to zero, as do their second, third and fourth harmonics. The completed law has mass one, and its first four harmonics equal the corresponding partial sums. The five phases are specified at the delay of the trial. A fourth reference bit reuses the third clock to distinguish two ways of sharing a clock among the first three bits. [Experiment and optimality criterion](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7434628734)

::: {.proposition #prop-ou-five-point-clock-tail title="Five-point completion and the cutoff height of the paired zero clock" status="written-proof" proof="pf-ou-five-point-clock-tail" source="Omega Unification, Appendix D.5, Five-point completion and the cutoff height of the paired zero clock" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1587"}
A discrete positive probability measure on the phase circle with vanishing complex Fourier moments of orders one through four needs at least five distinct points. At equality it is uniform on a rotated regular pentagon. For the completion above, write $c,e,f,g$ for its first four cosine moments at harmonics $t,2t,3t,4t$ and put $C=g-e^2-2cf+2c^2e$. Fix $y>0$ and use the cutoff $H=y\sqrt{\ell}/t$, where $\ell=\log(1/t)$ and $\tau=tH$. Define

$$
 P(u)=2\sin u-\tfrac23\sin(3u)+\tfrac14\sin(4u),\qquad
 y_c=\sqrt{\frac{2\max_{u}P(u)}{\pi\log(729/256)}} .
$$

As $t\downarrow0$, $C/t=-\log(729/256)/(2Z)+P(\tau)/(\pi Zy^2)+o(1)$. For $y>y_c$ all sufficiently small positive delays give $C<0$. For $0<y\le y_c$ both signs occur at arbitrarily small positive delays. For all sufficiently small positive delays in the stated equal-prior experiment with positive visibility, the negative sign gives a strict advantage for two laboratories with joint operations within each lab over individual measurements on four bits. The positive sign gives equal optimal success.
:::

::: {.proof #pf-ou-five-point-clock-tail}
Write the distinct support points as $z_j$ with positive weights $w_j$. Set $V_{rj}=\sqrt{w_j}z_j^r$ for $0\le r\le4$. The moment conditions give $VV^*=I_5$, requiring at least five columns. With five columns the matrix is unitary. Column norms give $5w_j=1$ and orthogonality gives $\sum_{r=0}^4(z_j\overline z_m)^r=0$ for $j\ne m$. All pairwise ratios are fifth roots of unity. The geometric sum gives the converse.

Let $R_k$ be the part of $F(kt)$ above height $H$ and put $u=\log(H/(2\pi))$. The completed moment is $F(kt)-R_k$ for $1\le k\le4$. Use the Riemann–von Mangoldt count to replace ordinates by density $\log(x/(2\pi))/(2\pi)$. Integration by parts against the counting remainder $O(\log x)$ costs $O(\log H/H^2+t\log H/H)$. Replace the denominator by $x^2$ and integrate the cosine integral by parts three times to get

$$
 R_k=\frac{t}{\pi Z}\left[-\frac{u\sin(k\tau)}{k\tau^2}
 +\frac{(2u-1)\cos(k\tau)}{k^2\tau^3}
 +O\!\left(\frac{u}{\tau^4}\right)\right]+O\!\left(\frac{\log H}{H^2}+\frac{t\log H}{H}\right).
$$

The full clock satisfies $1-F(kt)=kt(\ell+b-\log k)/(2Z)+O(t^2\ell^2)$ with $b$ constant. Substitution in $C$ cancels the $t\ell$ terms and leaves $-t\log(729/256)/(2Z)+O(t^2\ell^2)$. The gradient of $C$ at $(1,1,1,1)$ is $(2,0,-2,1)$. Set $Q(u)=2\cos u-\tfrac29\cos(3u)+\tfrac1{16}\cos(4u)$. Subtracting $R_k$ from the full moments and using $u=\ell+\log\tau-\log(2\pi)$ gives the sharper expansion below. [Full-clock expansion at zero delay](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

$$
 \frac{C}{t}=-\frac{\log(729/256)}{2Z}
 +\frac{P(\tau)}{\pi Zy^2}-\frac{2Q(\tau)}{\pi Zy^3\sqrt{\ell}}
 +O_y\!\left(\frac{\log\ell}{\ell}\right).
$$

Every phase modulo $2\pi$ recurs along $\tau=y\sqrt\ell$. At $y=y_c$ the sign at a maximizing phase depends on the second term from the oscillatory tail. For $x=\cos\tau$, $P'=1+8x(x-1)^2(x+1)$. Its derivative with respect to $x$ is $8(x-1)(4x^2+x-1)$, giving monotone intervals on which to isolate all roots. The two roots in $[-1,1]$ lie in $(-0.967,-0.966)$ and $(-0.114,-0.113)$. Bisecting each interval and checking both sine branches gives $|P|<0.18$ at the first root. The positive sine branch of the second gives $2.7251<\max P<2.7252$ and $-0.246<Q<-0.245$. Thus $C>0$ at the maximizing phase at the threshold, and $C<0$ at the minimizing phase. On either side the leading term decides the stated signs.

Finally $A=(1-e)(1+e-2c^2)\sim t^2\ell^2/Z^2$ and $B=c(2ce-c-f)\sim-t\ell/Z$, since each $R_k=O_y(t)$. Equality of optimal success in the experiment holds exactly when $B=0$ or $AC\ge0$, which gives the claimed readout.
:::

`ARGUED` For instance, $y=1$ gives both outcomes as the delay shrinks, while $y=3/2$ preserves the full-spectrum advantage for all sufficiently small delays ($y_c\approx1.28756$). This tests the error made by truncating the zero table at a given observation. Identifying proper time or parallel transport along the two arcs would require measurements of those quantities.

<a id="mirror-quarter-zero-clock-calibration-corners"></a>

**With unknown visibility, which prime-power readings distinguish what happened halfway?** `MODEL` Assign weights $w_0,w_1,w_2$ summing to one to the [three zero-clock preparations](#mirror-quarter-native-zero-clock-three-returns) in the order coherent retention, midpoint measurement with retention, and midpoint measurement with redraw. Scan $x=3t$, where $t$ is the duration of either half. The instrument reports $Y(x)=V\sum_iw_iP_i(x)+g(x)$ with fixed unknown visibility $V>0$ and continuously differentiable background $g$. Write $\Delta(x)$ for its right derivative minus its left derivative. At $x=\log m$ the explicit formula gives a jump $J_m=\Lambda(m)/(Z\sqrt m)$ for $F'$. [Full-spectrum prime-power slopes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $C_i=Vw_i$ and $L=\log2$. At $L/2$ only $F(2x)$ has a corner. At $\log p$ for $p=2,4$, the slopes of $F(x)$ and $F(2x)$ jump by $J_p$ and $2J_{p^2}$ respectively. The background derivative is continuous. Hence
$$
A=\frac{27\Delta(L/2)}{8J_2}=3C_0+C_1,\qquad
B_p=\frac{27\Delta(\log p)}{8J_p}-\frac{J_{p^2}}{J_p}A
=C_1+[1+2F(\log p)]C_2.
$$
Subtracting the two $B$ readings yields $C_2=(B_2-B_4)/(2[F(L)-F(2L)])$. Back-substitution gives $C_1=B_2-[1+2F(L)]C_2$, $C_0=(A-C_1)/3$, $V=\sum_i C_i$, and $w_i=C_i/V$. The calibrated bounds give $0.31648<F(2L)-F(L)<0.34252$. The inversion includes mixtures with a vanishing weight. If $V$ is known, the first two scan positions suffice and $C_2=(3V-A-2B_2)/(1-4F(L))$. [Paired-zero cosine enclosures](#mirror-quarter-native-zero-clock-three-returns)

Every fixed finite zero catalogue gives a smooth cosine polynomial. These jumps belong to the full-spectrum population curve. When estimating a corner by a centered difference at half-width $h$, absolute errors $\epsilon$ in the sampled values contribute at most $4\epsilon/h$. Bounding the remaining bias also requires one-sided curvature bounds and control of how much the background derivative varies across the window.

<a id="mirror-quarter-class-local-resolution"></a>

**Can restricting the apparatus to a particular neighborhood of real directions improve its worst intercomponent separation?** `ARGUED` Fix a nonempty open set $U$ on the real station sphere. Require both endpoints to lie in $U$, with common height cap $B$. The leading constant of the [global minimum chord](#mirror-quarter-class-two-station-distance) remains attainable in this window. The local minimum between $C_0$ and either nontrivial class is $\sqrt2/B+O_U(B^{-3/2})$. Between the two nontrivial classes it is $2/B+O_U(B^{-3/2})$.

For positive odd $n$ put $D=(n^2+1)/2$ and take
$$
p=(D-1,n,0,0)/D,\qquad q_\pm=(D,n,\pm1,1)/(D+1).
$$
The three points occupy the three classes and approach $1$. Lift a primitive station $A/E$ to $X=(E,A)$. The bilinear form $\ell(X,Y)=E_XE_Y-A_X\cdot A_Y$ gives squared chord $2\ell(X,Y)/(E_XE_Y)$. The pairings from $p$ to either other station equal one, and the pairing between the remaining stations equals two.

Choose a rational direction in $U$ with primitive lift $u$. Write $P=(1,1,0,0,0)$ for the reference lift. If the direction of $P$ already lies in $U$, use the three points directly. Otherwise choose a nonzero integral $w=(0,\mathbf w)$ with $\ell(w,u)=0$ and put $d=-\ell(w,w)>0$. For $m\in4\mathbb Z$ set
$$
S_m X=X+m[\ell(X,u)w-\ell(X,w)u]+\tfrac12m^2d\,\ell(X,u)u .
$$
This is the reflection in $w$ followed by the reflection in $w+(md/2)u$ for the bilinear form, so it preserves $\ell$. Both $S_m$ and its inverse $S_{-m}$ are integral and congruent to the identity modulo four. They preserve primitivity, component residues, and the future null cone. Since $\ell(P,u)>0$, the direction of $S_mP$ approaches that of $u$ as $m\to\infty$. Fix an $m$ putting this direction in $U$.

Apply this one map to the three lifts. The three resulting directions all approach the direction of $S_mP$. Their heights have the same positive leading term $a n^2$ with errors $O_U(n)$. Thus for every sufficiently large $B$ one can choose an odd $n$ with all heights in $[B-O_U(\sqrt B),B]$. The pairings remain one, one and two. Substitution in the chord formula yields the claimed upper bound, and the global minimum gives the lower bound. The window is fixed here. The heights needed for the error estimate can depend on that window.

<a id="mirror-quarter-class-coherent-query-count"></a>

**How many spin-gate calls distinguish two calibrated candidate stations?** `MODEL` Represent the noiseless unit quaternions $p,q$ by the standard two-dimensional unitaries. The two candidates are known, and the oracle implements one of them. A global sign leaves a channel invariant, so put $\delta=\arccos|\langle p,q\rangle|\in(0,\pi/2]$. The relative eigenphases can be chosen as $\pm\delta$. Allow coherent probes, noiseless controls and a joint final measurement.

`ARGUED` The least number of calls for perfect discrimination is $N_*=\lceil\pi/(2\delta)\rceil$. Below this threshold the optimal equal-prior error is $(1-\sin(N\delta))/2$. For a single input, even with an auxiliary system, the angle between the two pure outputs is at most $\delta$. Indeed, the relative-gate expectation lies on the segment from $e^{-i\delta}$ to $e^{i\delta}$ and has modulus at least $\cos\delta$. Replace the oracle calls one at a time in any adaptive circuit, purify its measurements, and use the triangle inequality for the projective angle. The output angle is at most $N\delta$. For parallel calls, equal weights on the all-positive and all-negative eigenvectors attain overlap $\cos(N\delta)$. At the threshold $\pi/2\le N_*\delta<\pi$, with a single call when $\delta=\pi/2$. Averaging the two extreme eigenphases now gives a nonpositive real value. The middle phase for even $N_*$ is zero, and the middle pair for odd $N_*$ is $\pm\delta$, giving a nonnegative real average. Mixing the eigenvector weights can therefore make the overlap zero.

For [cross-component candidates of height at most $B$](#mirror-quarter-class-two-station-distance), let $O$ be the greatest odd integer under the cap and $T$ the greatest integer under the cap equal to two modulo four. Replacing a station by its antipode preserves its class and height. Thus the least projective angle is $\delta_B=\arccos(1-1/(OT))$. The worst calibrated binary problem requires $\lceil\pi/(2\delta_B)\rceil\sim\pi B/(2\sqrt2)$ calls for perfect discrimination. At $B=14$ one has $\cos\delta_B=181/182$, and 15 coherent calls suffice. If each probe is prepared independently in an optimal single-use pure state, the overlap of the $N$ outputs is $(181/182)^N$. Even with a joint terminal measurement this requires 151 calls to reach an equal-prior error of $5\%$. These budgets apply to a specified pair of candidates.

<a id="mirror-quarter-hopf-axis-parity"></a>

**If the fiber phase is discarded and only the image of $i$ is read, does the quadrant component survive?** `ARGUED` For a signed rational unit quaternion $q$, observe $v=q i\bar q$. Reduce the common positive denominator of the pure unit $v=(A i+B j+C k)/D$. Then $D$ is odd and exactly one of $A,B,C$ is odd. Indeed, three squares including an odd square cannot sum to zero modulo four. With odd denominator, the unit norm then forces exactly one odd numerator. Its position on $i,j,k$ identifies the [three quadrant components](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-rational-quarter-components) of $q$ as $K,HK,H^2K$ respectively. For $q\in K$ the quaternion reduces to a coordinate unit modulo two and conjugation fixes $i\bmod2$. Left multiplication by $H=(1+i+j+k)/2$ cycles the output coordinates $i\to j\to k\to i$. Reversing the direction leaves the test invariant. This reading uses exact rational coordinates.

Which directions can the apparatus reach? Write $v=x i+y j+z k$. For $v\ne-i$, set $g=(1-v i)/2$. Then $g i=v g$ and $N(g)=(1+x)/2$. All nonzero rational solutions of $q i=vq$ are $g c$, where $c$ is a nonzero rational complex number commuting with $i$. A norm-one solution exists precisely when $(1+x)/2$ is a sum of two rational squares, since the group of nonzero Gaussian rational norms is closed under inversion. A positive rational satisfies this test exactly when its valuation at every prime congruent to three modulo four is even, by clearing denominators and applying the integer two-square classification. For $v=-i$ take $q=j$. For example, $v=(i+2j+2k)/3$ is a rational unit direction, but $(1+x)/2=2/3$ has odd valuation at three, excluding a rational unit lift from $i$. [Frozen classification of sums of two squares](lean:D5/S3/PrimeForms/SumTwoSquaresClassification.eq_sq_add_sq_iff_even_factorization)

<a id="mirror-quarter-hopf-dark-zero-budget"></a>

**How many dark-port trials resolve a small change in the Hopf axis?** `MODEL` Take the reference spinor $1$ and an alternative $q=(D-1+b i+j+k)/D$ with $D=(b^2+3)/2$ and odd positive $b$. Its norm is one. Measuring the qubit with Bloch direction $v=q i\bar q$ along $i$ gives dark probability $u=(1-v\cdot i)/2=2/D^2$. A second apparatus uses a separately calibrated delay input, zero for the reference and $u$ for the alternative. On each independent trial it redraws a signed ordinate from its specified width-one Poisson spectrum. Its dark probability is $P=(1-F(u))/2$, with cosine mean $F$. In either experiment the ideal reference always gives a bright outcome. With equal prior probabilities the optimal decision selects the alternative as soon as a dark outcome occurs. For dark probability $p>0$ the mean error after $m$ fixed trials is $(1-p)^m/2$. [Single-axis observation](#mirror-quarter-hopf-axis-parity)

`CERT` The table gives the minimum number of trials for mean error at most $5\%$, or an inclusive enclosure for that minimum. The catalogue normalizes the first 10,142 zero pairs on their own.

| Preparation | Direct axis | Catalogue delay | Full-spectrum delay |
|---|---:|---:|---:|
| $b=5$, $D=14$, $u=1/98$ | 225 | 13 | 12 |
| $b=49$, $D=1202$, $u=1/722402$ | 1,663,391 | 10,869,425 | 25,263–25,451 |

Enclose each listed positive ordinate to radius $3\cdot10^{-9}$, sum $w_\gamma\sin^2(\gamma u/2)$ with $w_\gamma=2/(1+\gamma^2)$ and divide by the prefix mass. For the full spectrum use the endpoint calibration at $S=1/8$ and the existing positive Green kernel. Writing $C=\cosh S$, the same elementary bounds on its regular source $f$ give
$$
-1.84<-2\cosh(S/2)+\frac1{4C}-\frac{7SC}{12}
\le f(x)\le-2+\frac{e^{S/2}}4+\frac{SC}{12}<-1.72 .
$$
The kernel integral therefore lies between $-1.84J$ and $-1.72J$, where $J$ is its integral against one. Substitution bounds the full dark probability in $(0.1755479,0.1775390)$ and $(0.00009047057,0.00009114311)$ respectively. Apply $\lceil\log10/[-\log(1-p)]\rceil$ before rounding probability endpoints for display. [Green kernel and endpoint calibration](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hurwitz-pell-full-spectrum-sample-bracket)

`ARGUED` Could a fixed detector produce this gain from a single unknown output qubit alone? Let $E$ be its dark-outcome effect and $\lvert+i\rangle$ the bright reference. Zero dark probability on the reference implies $E\lvert+i\rangle=0$ by positivity. Since $0\le E\le I$, it follows that $E\le I-\lvert+i\rangle\langle+i\rvert$. Thus the maximum dark probability on this qubit is exactly $u$, attained by the direct axis measurement. At $D=14$ the full-spectrum probability exceeds $0.175$ for the same loss $1/98$. Its trial count assumes the extra delay input from the preparation.

<a id="mirror-quarter-hopf-fixed-resolution"></a>

**With the reference rotor fixed at $1$, what angular resolution does a single Hopf axis require?** `ARGUED` Compare the lines through $i$ and $q i\bar q$ for $q=(a+bi+cj+fk)/D$ in either other quadrant component, with reduced denominator $D\le B$ and $B\ge2$. All four numerators are odd. Their acute line angle $\theta$ satisfies
$$
\sin^2(\theta/2)=\frac{\min(a^2+b^2,c^2+f^2)}{D^2}.
$$
Indeed, the oriented output has dot product $(a^2+b^2-c^2-f^2)/D^2$ with $i$. The numerator of the minimum can equal two, and its next possible value is at least ten.

Let $D_*$ be the largest $D$ under the cap with $D\equiv2\bmod4$ and $D^2-2$ a sum of two integer squares. The least angle is exactly $2\arcsin(\sqrt2/D_*)$. A representation $D^2-2=a^2+b^2$ with $c=f=1$ gives a primitive solution, and conjugation supplies the other component. To check that all numerators of at least ten give a larger angle, use $F_t=2(t^2+t+1)$ for integers $t\ge0$. Then $(F_t-1)^2+(2t+1)^2+2=F_t^2$. If $T$ is the greatest allowed denominator equal to two modulo four and $F_t\le T<F_{t+1}$, then $T\le F_t+4t\le5F_t/3$. Consequently $10/T^2>2/F_t^2$. Every minimizing numerator equals two, and the largest admissible denominator $D_*$ attains the minimum. [Component and two-square tests](#mirror-quarter-hopf-axis-parity)

Since $F_{t+1}-F_t=O(\sqrt{F_t})$, the minimum angle is $\sqrt8/B+O(B^{-3/2})$. At the same fixed reference the [full rotor angle](#mirror-quarter-class-finite-resolution) has scale $B^{-1/2}$. Both readings encode the exact class, while the single-axis projection places different components closer in real angular distance.

<a id="mirror-quarter-hopf-two-station-resolution"></a>

**With both stations free to move, how close can different components come in a single-axis reading?** `ARGUED` In the [single-axis angle formula](#mirror-quarter-hopf-fixed-resolution) use the relative rotor $r=\bar p q=(a+bi+cj+fk)/m$. If $d,e$ are the odd parts of the two heights, then $m\mid M=2de$. All four numerators are odd, so the shorter chord between the two unoriented axes is at least $\sqrt8/M$. With both heights at most $B$, the least axis angle from $C_0$ to either nontrivial class is $(\sqrt8+o(1))/B^2$. Between the two nontrivial classes it is $(2\sqrt8+o(1))/B^2$.

For attainment of the leading terms, choose $b^2+3=4de$. Then $r=(M-1+bi+j+k)/M$ has norm one and angle $2\arcsin(\sqrt2/M)$. Its scalar part has full denominator $M$. The [Hurwitz factor construction](#mirror-quarter-class-two-station-distance) therefore splits it between the prescribed station heights, with conjugation interchanging the nontrivial relative classes. For the pair of nontrivial classes take $d=n^2+n+1,\ e=n^2-n+1,\ b=2n^2+1$. Use the largest $n$ with $2d\le B$. Both heights are $B-O(\sqrt B)$, giving $M\sim B^2/2$.

For an odd-height and an even-height station, take positive odd solutions of $u^2-2v^2=-1$ with $v$ of order $B^{1/6}$. Starting at $(1,1)$, the recurrence $(u,v)\mapsto(3u+4v,2u+3v)$ supplies these at bounded ratios. Since $u,v$ are coprime, $xv-yu=2$ has odd solutions recurring at step $(2u,2v)$. Put
$$
d=(x^2+3u^2)/4,\qquad e=(y^2+3v^2)/4,\qquad b=(xy+3uv)/2.
$$
Then $4de-b^2=3$ and $d,e$ are odd. Along the progression take the largest positive $x$ keeping both $d,2e$ at most $B$. From $y=(vx-2)/u$ and $u^2=2v^2-1$ the two heights differ by $O(B/v^2+\sqrt B/v+1)$. One step increases each height by $O(v\sqrt B)$, so both are $B-O(B^{2/3})$. This gives $M\sim B^2$. The chord divided by its small angle tends to one, yielding the claimed constants. For example, $p=(6-2j+3k)/7$ and $q=(5+i-j+3k)/6$ give $r=(41+9i+j+k)/42$ with oriented axis dot product $440/441$.

<a id="mirror-quarter-three-label-universal-probe"></a>

**How can a spin oracle report its quadrant component when only its height cap is known and no binary candidate list is supplied?** `MODEL` The oracle implements the same noiseless $SU(2)$ gate on every call. Its quaternion has denominator at most $B\ge2$. A known $B$ permits a finite catalogue, and antipodes share a class. Write $\delta_B$ for the [least projective angle between different components](#mirror-quarter-class-coherent-query-count). Estimate the gate direction and return the class of a nearest catalogue station. An angular error below $r=\delta_B/2$ guarantees a correct class.

`ARGUED` Use $2m$ parallel calls per trial, supplying each integer spin $j=0,\ldots,m$. Choose one copy of each irreducible representation and an auxiliary space of the same dimension $d_j=2j+1$. Let $\Phi_j$ be their normalized maximally entangled state and prepare the equal-amplitude coherent sum over these states. Use a covariant readout with Haar probability measure on $SU(2)$ and seed vector $\sum_j d_j\Phi_j$. Group averaging removes cross terms between distinct spins and gives the identity on each selected representation times its auxiliary space, so this is a normalized measurement on the chosen subspace. The density of the estimated gate relative to the true one is $|\sum_{j=0}^m\chi_j(\theta)|^2/(m+1)$, with character $\chi_j(\theta)=\sin((2j+1)\theta)/\sin\theta$. The radial Haar density is $2\sin^2\theta/\pi$. Folding to projective angle $\delta=\min(\theta,\pi-\theta)$ and summing the odd-frequency sines gives the exact density
$$
\frac{4\sin^4((m+1)\delta)}{\pi(m+1)\sin^2\delta},\qquad 0<\delta<\pi/2 .
$$
Thus $\Pr(\delta\ge r)\le4\cot r/[\pi(m+1)]$ for every input. Choosing $m+1\ge16\cot r/\pi$ bounds the one-trial error by $1/4$. Taking a majority over $K$ independent trials gives failure probability at most $e^{-K/8}$. For fixed target error $0<\varepsilon<1/2$ the upper query bound grows linearly in $B$. Allowing the error to vary gives $O(B\log(1/\varepsilon))$. Conversely, a three-class test must distinguish the closest known cross-class pair in the catalogue. The adaptive binary angle bound gives an $\Omega(B)$ lower bound at fixed error. These bounds count oracle calls. Enumerating the catalogue and implementing the covariant detector use additional resources.

<a id="mirror-quarter-hopf-rational-orbits"></a>

**When the initial direction of the apparatus changes, which rational slices can one rotor connect?** `ARGUED` For a rational pure unit $w\ne-i$ set $g_w=(1-wi)/2$ and $\sigma(w)=N(g_w)=(1+w_i)/2$. Use $g_{-i}=j$ and $\sigma(-i)=1$. Here $N$ is the sum of the four squared coordinates. Let $L(w)$ be the set of primes congruent to three modulo four at which $\sigma(w)$ has odd valuation. A rational unit $q$ sends input $n$ to $v=q n\bar q$ precisely when $L(n)=L(v)$. Indeed, $g_w i=w g_w$, so all nonzero rational transporters are $g_v z g_n^{-1}$ with $z\in\mathbb Q(i)^\times$. Unit norm requires $\sigma(n)/\sigma(v)$ to be a Gaussian rational norm, which is the [two-square test](#mirror-quarter-hopf-axis-parity). For an existing transporter, the difference of the odd-coordinate positions modulo three gives its component. Each prime-labeled orbit contains all three odd-coordinate positions because $H$ cycles the coordinates.

Every finite subset of the primes congruent to three modulo four occurs. Let $M$ be their product and choose a rational quaternion $a$ with $N(a)=M$ using the four-rational-squares representation. Then $w=a i a^{-1}$ is a rational pure unit, and $g_w^{-1}a$ commutes with $i$. Hence $\sigma(w)$ differs from $M$ by a Gaussian rational norm factor. For example, both $(i+2j+2k)/3$ and $(-i+2j+2k)/3$ have label $\{3\}$. The rational unit $(2+j+2k)/3$ carries the former to the latter. [Frozen four-rational-squares representation](lean:D5/S3/Quantum/Entanglement/Marginals/RationalQubitMixedEndpoint.four_rational_squares)

Matching two nonparallel input-output pairs $(n_1,v_1),(n_2,v_2)$ imposes one more square test. Require equality of their Gram matrices and solve $a n_r=v_r a$ for $r=1,2$ over the rationals. The Gram condition gives a proper real rotation, hence a nonzero real solution. Only real scalars commute with both nonparallel imaginary quaternions, so the solution space is one-dimensional. Rational row reduction gives a nonzero rational generator $a$. A common rational unit lift exists precisely when $N(a)$ is a rational square, giving the two solutions $\pm a/\sqrt{N(a)}$. For instance, $i\mapsto i$ and $j\mapsto(-3j+4k)/5$ are individually attainable and agree on both their Gram matrix and parity shift. Their common generator is $1+2i$ of norm five, excluding a common rational unit rotor.

<a id="mirror-quarter-hopf-two-input-risk"></a>

**With independently prepared spin outputs, how many repetitions can a second perpendicular input save?** `MODEL` Take two known cross-component candidates $p,q$ with equal priors. Each use sends a prescribed positive spin state into the unknown gate. The outputs can be stored for a joint measurement. Write the reduced relative rotor as $r=(a+bi+cj+fk)/m$. For input $+i$ the two pure outputs have squared overlap $F_i=1-(c^2+f^2)/m^2$. For input $+j$ it is $F_j=1-(b^2+f^2)/m^2$. For $N$ independent identical probe units of squared overlap $F$, the optimal equal-prior error is $(1-\sqrt{1-F^N})/2$.

`ARGUED` With only $+i$ inputs the hardest height-capped pair requires $\Theta(B^4)$ output copies at any fixed target error $0<\varepsilon<1/2$. The [two-station single-axis construction](#mirror-quarter-hopf-two-station-resolution) realizes $1-F_i$ of order $B^{-4}$, and every cross-component pair satisfies $c^2+f^2\ge2$ and $m\le B^2$. Now use one independently prepared $+i$ and one $+j$ in each round. The pair has squared overlap $F_iF_j$. Since $|a|\le m-1$,
$$
1-F_iF_j\ \ge\ \tfrac12[(1-F_i)+(1-F_j)]
\ \ge\ \frac{b^2+c^2+f^2}{2m^2}
\ \ge\ \frac{2m-1}{2m^2}.
$$
Thus $O(B^2)$ rounds suffice. Conversely take an [extremizing full-rotor pair](#mirror-quarter-class-two-station-distance) with $a=m-1$ and $m$ of order $B^2$. It satisfies $1-F_iF_j\le(1-F_i)+(1-F_j)\le2(2m-1)/m^2$. The number of two-input rounds is therefore $\Theta(B^2)$, with two gate uses per round. Both scalings use the specified fixed input preparations.

<a id="mirror-quarter-hopf-spectrum-band"></a>

**How much zero-clock bandwidth resolves a small Hopf-axis discrepancy encoded as a delay?** `MODEL` Compare two known preparations against a zero-false-positive baseline. For the [two-station one-axis construction](#mirror-quarter-hopf-two-station-resolution), let $u$ be the loss at the positive-spin reference port. Direct axis measurement gives dark probability $u$. In a second experiment the source independently calibrates this loss as a delay $u$ and sends the [central paired-zero clock](#mirror-quarter-zero-clock-frequent-observation) through a balanced interferometer. The dark probability against zero delay is $p(u)=[1-F(u)]/2$. Redraw the ordinate independently on each trial and assume ideal extinction at zero delay. The optimal equal-prior error in $N$ trials is $(1-p)^N/2$.

`ARGUED` For the full spectrum $p(u)\sim u\log(1/u)/(4Z)$, where $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counts multiplicities. At a fixed nonempty cutoff, normalized within the catalogue, $p_H(u)\sim u^2\mathbb E_H\gamma^2/4$. With both endpoints movable, realizable losses $u$ have order $B^{-4}$. On this family the trials required at fixed error have orders $\Theta(B^4/\log B)$ for the complete spectral instrument, $\Theta(B^8)$ for a fixed catalogue, and $\Theta(B^4)$ for direct axis measurement.

Now increase the height cutoff as $u\downarrow0$. If $Hu\to0$, the cosine expansion holds uniformly over the catalogue. The moment $\mathbb E_H\gamma^2\sim H\log H/(\pi Z)$ gives $p_H(u)/u\sim uH\log H/(4\pi Z)$. Thus if $uH\log H\to v$, the ratio tends to $v/(4\pi Z)$ in this regime. If instead $Hu$ tends to a positive number or infinity, choose $0<\alpha<\min(1,\liminf Hu)$ and keep only $\alpha/(2u)<\gamma<\alpha/u$. The number of these zeros has order $\log(1/u)/u$, each weight has order $u^2$, and $1-\cos(u\gamma)$ is bounded below by a positive constant. Hence $p_H(u)/u$ tends to infinity. The clock experiment uses a delay supplied by the source, whereas the direct axis instrument receives the spin output.

<a id="ou-uniform-fourth-circle"></a>

**How long must a rational phase table be when its addresses are equally likely?** Each entry stores a planar unit rotor $z=x+iy$ with rational coordinates. Draw an entry, apply its rotor four times and measure both the real and imaginary components. The table cancels the fourth harmonic if both components average to zero. Multiple addresses may store the same rotor.

::: {.proposition #prop-ou-uniform-fourth-divisibility title="A fourth-harmonic divisibility bound" lean="D5/S3/Arith/Congruence/RationalTangentPanel.sharp_panel_size"}
Take a positive integer radius $r$, a finite family of integer pairs $(a_j,b_j)$ with $a_j^2+b_j^2=r^2$, and natural multiplicities $w_j$. If the real and imaginary parts of $\sum_j w_j(a_j+i b_j)^4$ both vanish, then $2304\mid\sum_j w_j$. At radius $5$, the three sites $(5,0),(3,4),(3,-4)$ with respective multiplicities $1054,625,625$ attain total size $2304$ and have zero real and imaginary fourth-power sums.
:::

::: proof
For any finite table of rational unit phases, choose a common positive denominator $r$ and write $z_j=(a_j+i b_j)/r$. Multiplying the fourth moment by $r^4$ gives the integer numerator in [@prop-ou-uniform-fourth-divisibility]. Count each entry once, or group repeated entries by their multiplicities. The table length $N$ is then $\sum_j w_j$. The divisibility applies even when the original denominators differ. The three-site witness has first-power numerator $1054\cdot5+2\cdot625\cdot3=9020$. The congruences below also explain what survives in the 64-address readout.

Write each point as $(x,y)=(a/c,b/c)$ with $a^2+b^2=c^2$ and the three integers coprime. If $c$ were even or divisible by $3$, reduction modulo $4$ or $3$, respectively, would give the same common factor in both legs. Hence every denominator is coprime to $6$. Modulo $16$ the odd squares are $1,9$ and the even squares are $0,4$, so the even leg is divisible by $4$. One leg is also divisible by $3$. Put $s=xy/4$, which has odd denominator. Then

$$
 \operatorname{Re}(z^4)=1-128s^2,\qquad
 \operatorname{Im}(z^4)=16s(x^2-y^2).
$$

Since $x^2-y^2\equiv1\pmod2$, vanishing of the imaginary sum gives $\sum s\equiv0\pmod2$. The real sum gives $N=128\sum s^2$. Now $s^2\equiv s\pmod2$, so $256\mid N$. Every denominator is invertible modulo $9$ and $\operatorname{Re}(z^4)=1-8x^2y^2\equiv1\pmod9$, giving $9\mid N$. The two divisors together give $2304\mid N$.

The full proof is checked by the Lean kernel.
:::

::: {.proposition #prop-ou-uniform-fourth-circle title="Conjugation-symmetric tables attaining all four harmonics" lean="D5/S3/Arith/Congruence/RationalTangentFourMoments/Attainment.four_harmonics_attained"}
Every positive multiple $N$ of $2304$ admits a list of $N$ rational unit-circle points invariant as a multiset under complex conjugation, with equal multiplicities at each phase and its conjugate, satisfying $\sum_{j=1}^N z_j^k=0$ simultaneously for $1\le k\le4$.
:::

::: {.proof #pf-ou-uniform-fourth-circle}
At radius five the Lean witness assigns the listed positive counts to ten points, with the same count for each member of a conjugate pair. Divide the integer coordinates by five and repeat each phase according to its count. The zeroth sum is 2304. The two weighted integer power numerators vanish at each order from one through four. For uniform sampling the corresponding numerator is divided by the number of entries times $5^k$. Multiplying every count by the same positive integer gives the construction for all positive multiples of 2304.

| Phase | Count per point |
| --- | ---: |
| $1$ | $358$ |
| $-1$ | $288$ |
| $\pm i$ | $204$ |
| $(3\pm4i)/5$ | $300$ |
| $(-3\pm4i)/5$ | $225$ |
| $(-4\pm3i)/5$ | $100$ |

The full proof is checked by the Lean kernel.
:::

Thus if each of the 64 equally likely Klein64 addresses is read as a rational planar unit rotor, the real fourth-harmonic reading always survives averaging. For least common coordinate denominator $D$, its absolute mean is at least $D^{-4}$. Indeed $D$ is odd and the integer $D^4\sum_j\operatorname{Re}(z_j^4)$ equals $64$ modulo $128$. With unrestricted denominators, rotate two squares by conjugate rational phases and repeat every point eight times. As the rotation angle tends to $\pi/8$, the fourth moment approaches zero. [Finite-resolution readout](https://github.com/the-omega-institute/trureturing-requests/issues/1590#issuecomment-7435251770) Applying this to a bilateral gate requires specifying the map from the gate to the measured phase. The exact frozen conclusion is that the complex fourth-power sum of 64 rational unit phases is nonzero; the preceding real-part and denominator bound is the separate arithmetic deduction. [Nonvanishing of the complex sum](lean:D5/S3/Geometry/UnitQuaternions/RationalPlanarHarmonics/EqualWeightFourth.equal_weight_fourth).

<a id="mirror-quarter-hopf-fixed-copy-instrument"></a>

**Can spin outputs alone simulate the [zero-clock dark port](#mirror-quarter-hopf-dark-zero-budget) without an additional delay input?** `MODEL` Give the instrument $m$ copies of the same pure spin state. Let $u$ be its squared-overlap loss against the bright reference. Require zero false positives on the reference and an azimuth-independent response. For a single calibrated alternative $u>0$, the maximum dark probability is $1-(1-u)^m$. The dark effect annihilates the all-bright tensor and is bounded by its orthogonal complement projector, which attains the bound. For $0<u<1$, the minimum number of copies for target probability $0<p(u)<1$ is $\lceil\log(1-p(u))/\log(1-u)\rceil$. Randomly retaining a calibrated fraction of the clicks gives the desired probability. The full zero-clock cusp gives $m\sim\log(1/u)/(4Z)$.

`ARGUED` For one instrument operating at unknown $u$, average its effect over the reference-axis azimuth. On the symmetric subspace the measurement becomes diagonal in excitation number. The attainable responses are exactly
$$
h(u)=\sum_{k=0}^m e_k{m\choose k}u^k(1-u)^{m-k},\quad
0\le e_k\le1,\quad e_0=0.
$$
Conversely, measure the number $k$ and issue a dark click with probability $e_k$. At fixed $m$, the ratio $h(u)/u$ stays bounded near zero, whereas the complete zero clock has $p(u)/u$ growing as $\log(1/u)$. Thus no fixed copy count reproduces its response exactly along a sequence of positive losses tending to zero.

For a known finite list of distinct $u_1,\dots,u_r\in(0,1)$ with targets $p_j\in(0,1)$, a common instrument can match all entries exactly. Let $\Delta$ be the smallest separation in $\{0,1,u_1,\dots,u_r\}$ and $s=\min_j\min(p_j,1-p_j)$. It suffices that $m\ge(2/\Delta^2)\log(4/s)$. Use disjoint count bins $|k/m-u_j|<\Delta/2$ and let $A_{ij}$ be the probability of bin $j$ under the binomial law at $u_i$. Hoeffding gives $1-A_{ii}\le\eta=2e^{-m\Delta^2/2}\le s/2$, hence $\|I-A\|_\infty\le2\eta$. Assign dark probability zero outside the bins and $c_j$ inside bin $j$. Solving $Ac=p$ gives $\|c-p\|_\infty\le\eta/(1-2\eta)\le s$, so every $c_j$ lies in $[0,1]$. The same instrument matches the full catalogue with zero false positives at the reference.

**How many single-mode moments can 64 equally weighted addresses reproduce?** Use the [occupation-number measurement on a finite number of inputs](#mirror-quarter-hopf-fixed-copy-instrument). For each copy, independently draw one of 64 addresses uniformly. Of these, 48 prepare the normalized quaternion row $A=(1,1)/\sqrt2$ and 16 prepare $B=(1,\mathbf i)/\sqrt2$. Read these rows as eight real coordinates with $\langle A,B\rangle=1/2$. Erasing the address gives the one-copy density operator $\rho=(3|A\rangle\langle A|+|B\rangle\langle B|)/4$ on the two-dimensional support $V=\operatorname{span}\{A,B\}$. On the product state $\rho^{\otimes n}$ so prepared, independently choose one of the $n+1$ orthogonal occupation modes of the symmetric subspace $\operatorname{Sym}^n(V)$ uniformly and record a hit on that mode. Dividing the full symmetric-test probability by the mode count $n+1$ gives the $n$th moment of a retention rate $R$ uniform on $[(4-\sqrt7)/8,(4+\sqrt7)/8]$. Set $x=8R-4$ and write $\mu_j$ for the target moments in this centered coordinate.

::: {.theorem #thm-ou-klein64-quadrature-exact-degree-seven lean="D5/S3/Quantum/AURICOmega/OctarconQuadrature.sharp_single_mode_degree" title="Exact degree for 64 equally weighted rational addresses"}
For each nonnegative integer $j$, set

$$
\mu_j=\begin{cases}7^{j/2}/(j+1),&j\ \text{even},\\0,&j\ \text{odd}.\end{cases}
$$

There exist 64 rational values $x_i$, with repetitions allowed, such that $x_i^2\le7$ for every $i$ and $\sum_i x_i^j=64\mu_j$ for every $0\le j\le7$. For every choice of 64 rational values, at least one of these equalities fails in degrees $0\le j\le8$.
:::

::: {.proof}
For each integer $k$ in the table, take both addresses $x=\pm k/45$, retaining every repetition. Reflection cancels the odd moments. Direct summation gives $64,448/3,3136/5,3136$ in degrees zero, two, four and six, and $119^2<7\cdot45^2$ verifies the support. If all moments matched through degree eight, clear the least positive common denominator $d$. The lower moments force uniform numerator parity and eliminate every case except odd numerators with odd denominator. Each $(a_i^2-d^2)^4$ would then be divisible by $4096$, while the target moments give their sum as $349184d^8/45$, of 2-adic valuation ten. The full proof is checked by the Lean kernel.
:::

~~~text
5 13 19 19 21 23 23 29 29 33 33 35 53 53 53 61
61 61 69 71 73 77 79 93 97 97 101 101 107 107 109 119
~~~

The table allows freely chosen rational retention labels $R=1/2+x/8$. Requiring every address to use a single native arc speed $R=(1-\nu^2)/(1+\nu^2)$ with rational $\nu$ constrains its reduced denominator to be odd. Each such $R$ and $R^2$ has the same residue modulo two. The first two target power sums on 64 addresses, $32$ and $55/3$, have opposite parity, so this geometric restriction already obstructs joint exactness through degree two. [Normalization and measurement convention](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7428277214) · [Arithmetic condition for native clocks](https://github.com/the-omega-institute/trureturing-requests/issues/1535) · [Input preparation](https://github.com/the-omega-institute/trureturing-books/issues/7637#issuecomment-7427966491)

**Which moments can a given address base reproduce with one native clock speed per address?** The freely chosen rational labels of [@thm-ou-klein64-quadrature-exact-degree-seven] match through degree seven on 64 addresses. Keep the same uniform target and require each label to be the first coordinate of a rational point on the unit circle. As the address count grows through powers of the base, the attainable degree is determined by the prime divisors of that base.

::: {.theorem #thm-ou-native-circle-radix lean="D5/S3/Quantum/AURICOmega/NativeClock/NativeCircleRadix.exact_native_circle_radix" title="Exact native-circle moments by address base"}
Let $X$ be uniform on $I=[(4-\sqrt7)/8,(4+\sqrt7)/8]$. Each equally probable address carries one speed $r_i=C(\nu_i)=(1-\nu_i^2)/(1+\nu_i^2)$, with $\nu_i\in\mathbb Q\cap[0,1]$ and $r_i$ strictly inside $I$. Speeds may repeat. For each integer $d\ge0$, let $\mathcal N_d$ be the set of positive address counts $N$ for which there are speeds satisfying

$$
\frac1N\sum_{i=1}^N r_i^k=\mathbb E X^k\qquad(0\le k\le d).
$$

Let $g_d=\gcd\mathcal N_d$. The first degree at which a prime $p$ divides every admissible count is

$$
d(p)=
\begin{cases}
1,&p=2,\\
2,&p=3,\\
(p+3)/2,&p\ge7,\quad p\equiv3\pmod4,\\
\infty,&p\equiv1\pmod4 .
\end{cases}
$$

Thus the prime divisors of $g_d$ are exactly the primes with $d(p)\le d$. For an integer base $B\ge2$, some depth $h\ge1$ has $B^h\in\mathcal N_d$ if and only if every prime divisor of $g_d$ divides $B$. When this holds, all sufficiently large depths work.
:::

::: {.proof #pf-ou-native-circle-radix}
First determine when each prime divides every admissible count. For $2$ and $3$, the low-order moments and explicit configurations give the thresholds. For split primes, choose rational native speeds with prescribed negative $p$-adic valuations while preserving positive quadrature weights. For inert primes, a finite-field polynomial gives the divisibility condition, and a construction below that degree shows it is sharp. The radix criterion for the additive semigroup of counts then gives the condition on feasible depths.

The full proof is checked by the Lean kernel.

:::

Write $X=(4+\sqrt7\,u)/8$ with $u$ uniform on $[-1,1]$. The odd powers of $u$ average to zero, giving

$$
\mathbb E X^k=\frac1{8^k}\sum_{j=0}^{\lfloor k/2\rfloor}\binom{k}{2j}\frac{4^{\,k-2j}7^j}{2j+1}.
$$

Degree zero fixes only the total mass, so every positive count works using the interior speed $C(4/7)=33/65$. For a reduced parameter $\nu=a/b$, the speed is $(b^2-a^2)/(b^2+a^2)$. The denominator is odd when $a,b$ have opposite parity. If both are odd, the denominator has exactly one factor of $2$, which cancels. The mean $1/2$ therefore forces an even count at degree one. Modulo $3$, the sum $a^2+b^2$ is a unit, so the second moment $55/192$ forces $3\mid N$. At degree one, $60$ copies of $33/65$ and $4$ of $5/13=C(2/3)$ are strictly inside the interval and have mean $1/2$, with $3\nmid64$. [Exact target moment integral](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.raw_moment_integral) · [Prime 2 onset](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentPopulations.two_onset) · [Prime 3 onset](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentPopulations.three_onset).

Let $p\ge7$ and $p\equiv3\pmod4$. Since $-1$ has no square root modulo $p$, $a^2+b^2$ is a unit. Write the circle point as $(r,q)=((b^2-a^2)/(b^2+a^2),2ab/(b^2+a^2))$. After reduction put $z=r+iq\in\mathbb F_{p^2}$ with $i^2=-1$. Since $i^p=-i$, we have $z^p=r-iq=z^{-1}$, so $z^{p+1}=1$ and $r=(z+z^{-1})/2$. For $m=(p+1)/2$, set $H(x)=(x^2-1)U_{m-1}(x)$, where $U_j$ is the Chebyshev polynomial of the second kind. For $z\ne\pm1$,

$$
U_{m-1}(r)=\frac{z^m-z^{-m}}{z-z^{-1}}=0.
$$

The factor $x^2-1$ accounts for the two remaining points. The degree of $H$ is $m+1=(p+3)/2$. Up to that degree the target moments have denominators coprime to $p$, since $2j+1\le(p+5)/2<p$ in the moment formula. Exactness at this degree gives $0\equiv N\mathbb E H(X)\pmod p$. [Inert-prime aperture polynomial](lean:D5/S3/Quantum/AURICOmega/NativeClock/PrimeLocalCircle.inert_reduced_aperture) · [Local integrality of target moments](lean:D5/S3/Quantum/AURICOmega/NativeClock/PrimeLocalCircle.nativeTargetMoment_prime_local).

To compute $e_p=\mathbb E H(X)$ modulo $p$, put $t^2=7$, $x_\pm=(4\pm t)/8$, $w=(1+x)/2$ and $v=(x-1)/2$. In characteristic $p$, substituting $x=(z+z^{-1})/2$ and using $(z\pm1)^p=z^p\pm1$ yields $T_m(x)=w^m+v^m$ for the Chebyshev polynomial of the first kind. From $T_m'=mU_{m-1}$ one obtains the antiderivative

$$
F(x)=8w^{m+1}(w/5-1/3)+8v^{m+1}(v/5+1/3).
$$

For $p>7$, $e_p=4(F(x_+)-F(x_-))/t$. The two endpoint values of $w$ have product $137/256$, and those of $v$ have product $9/256$. In the four cases $(+,+),(+,-),(-,+),(-,-)$ for the Legendre symbols $(7/p),(137/p)$, the endpoint algebra implies that a zero of $e_p$ requires $p$ to divide $539,481603,19,778181$, respectively. The source gives the expansion for each case. The eligible prime factors, together with $p=7$, are $7,11,19,331,2351,16607$. To check them, use $T_0=1$, $T_1=x$ and $T_{j+1}=2xT_j-T_{j-1}$ in $\mathbb F_p[t]/(t^2-7)$ and compute

$$
e_p=2[t]\left(\frac{T_{m+2}(x_+)}{m+2}-\frac{2T_m(x_+)}m+\frac{T_{m-2}(x_+)}{m-2}\right),
$$

where $[t]$ extracts the linear coefficient after reduction by $t^2=7$. This follows from $4H=U_{m+1}-2U_{m-1}+U_{m-3}$ and $T_j'=jU_{j-1}$. Taking the endpoint difference and dividing by $t$ over the rationals before reducing makes the formula valid at $p=7$ as well. The respective residues are $6,8,10,50,55,15328$. Hence $e_p$ is nonzero and $p$ divides $N$. [Four Legendre-symbol cases and recurrence check](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432558528) [Inert-prime address-count divisibility](lean:D5/S3/Quantum/AURICOmega/NativeClock/InertMomentForcing.inert_dvd_of_address_count).

To construct positive weights, take the $s$ Gaussian quadrature nodes of the target, the roots of its degree-$s$ orthogonal polynomial. If there were fewer than $s$ sign-changing roots in the interior, multiplying the orthogonal polynomial by the product of their linear factors would give a nonzero polynomial of constant sign on the interval, contradicting orthogonality. The nodes are thus distinct and interior. Polynomial division and orthogonality give exactness through degree $2s-1$. Integrating the square of each Lagrange basis polynomial gives its strictly positive weight. For exactness through $s-1$, the Vandermonde system uniquely determines the weights, and small perturbations of the nodes preserve positivity. Rational nodes give rational weights, which can be cleared to integer multiplicities among equally probable addresses. The frozen substeps establish positive interior target weights, exact Lagrange moment equations at distinct nodes, continuity of the weights there, and compatibility of rational weights with real casting. [Positive weights](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.positive_target_weights) · [Exact moment equations](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.exact_moments) · [Continuity](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.continuousAt_weight) · [Rational-to-real weight compatibility](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.weight_cast).

For the inert prime take $s=m+1$. The norm-one circle over $\mathbb F_p$ has $p+1$ points. For each first coordinate, the second coordinates form a pair of opposites, with one point each at $r=\pm1$. Thus there are exactly $s$ first-coordinate residues. Assign one to each Gaussian node. Choose a circle point over each residue and a projective parameter $[a:b]$ for it, with $[1:0]$ giving $r=-1$. Every other circle point has $a/b=q/(1+r)$. Fix a representative modulo $p$, take an arbitrarily large positive denominator $b$ in its assigned class, and choose a numerator $a$ in its class within $p$ of $b$ times the desired real parameter. Reduction to lowest terms preserves the projective class. Since $C$ is a continuous bijection from $(0,1)$ onto $(0,1)$, this gives strictly interior speeds as close to the Gaussian nodes as needed. The distinct residues make the Vandermonde determinant a unit. The target moments are also integral at $p$, so the positive rational weights have a common denominator coprime to $p$. This yields a count prime to $p$ that matches through degree $m$. [Rational approximation in prescribed residue classes](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.approximate_mod_class) · [Population from positive local rational weights](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentQuadrature.population_of_positive_local_weights) · [Sharp inert-prime onset](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentInertOnset.sharp_inert_onset).

For a split prime $p\equiv1\pmod4$ and fixed $d\ge1$, take small neighborhoods of the $d+1$ Gaussian nodes. Choose a rational native speed $r_0$ near the first node and set $Y=X-r_0$. Choose an integer $L\ge0$ so that $v_p(r_0)$ and the valuations of $\mathbb E Y^k$ for $1\le k\le d$ are at least $-L$. In the remaining neighborhoods choose speeds $r_j$ with $v_p(r_j)=-a_j$ for integers $L<a_1<\cdots<a_d$. Here $v_p$ is the valuation normalized by $v_p(p)=1$. Lift a square root of $-1$ successively up to modulus $p^{a_j}$. At each step exactly one lift remains a root because the derivative $2\nu$ is a unit. Choose a lift modulo $p^{a_j+1}$ that ceases to be a root. This parameter class gives $v_p(1+\nu^2)=a_j$ and makes $1-\nu^2$ a unit. Arbitrarily large denominators congruent to $1$ modulo $p^{a_j+1}$ allow the numerator to approximate the desired real parameter while staying in the prescribed class.

Put $y_j=r_j-r_0$, so $v_p(y_j)=-a_j$. For $j>0$, the Lagrange basis polynomial is

$$
\ell_j(Y)=\frac{Y}{y_j}\prod_{\substack{1\le k\le d\\k\ne j}}\frac{1-Y/y_k}{1-y_j/y_k}.
$$

The numerator factors have coefficients integral at $p$. The scalar denominators have inverses integral at $p$ since $v_p(y_j/y_k)=a_k-a_j\ne0$. Hence $\ell_j$ has zero constant term and coefficients of valuation at least $a_j>L$. The weight $\mathbb E\ell_j(Y)$ has positive valuation, and the remaining weight $1-\sum_{j>0}\mathbb E\ell_j(Y)$ is a unit. All weights are strictly positive and can be cleared with a denominator coprime to $p$. This works at every fixed degree. [Split-prime construction and radix criterion](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432621902) [Positive admissible population prime to a split prime](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentSplitOnset.split_prime_population).

Positive rational quadrature gives a nonempty $\mathcal N_d$. Concatenating lists adds their moment sums, so $\mathcal N_d\cup\{0\}$ is closed under addition. Choose finitely many admissible counts with gcd $g_d$ and divide them by $g_d$. Fix one of the normalized counts $a$. The nonnegative sums of the normalized counts form a subgroup modulo $a$, since a submonoid of a finite group is a subgroup. Their gcd is one, so they reach every residue. Choose one sum for each residue and add copies of $a$ to cover all sufficiently large integers. It follows that every sufficiently large multiple of $g_d$ is admissible. If all its prime divisors divide $B$, then $g_d\mid B^h$ for all large enough $h$. A missing prime rules out every positive power. [Radix criterion, including eventual all-depth attainability](lean:D5/S3/Quantum/AURICOmega/NativeClock/NativeMomentPopulations.radix_iff).

Base $64$ lacks $3$, so its exactness stops at degree one. Base $6$ lacks $7$ and reaches degree four. Base $42$ lacks $11$ and reaches degree six. Base $462$ lacks $19$ and reaches degree ten. Each bound is attained at sufficiently large depths.

<a id="mirror-quarter-rest-to-rest-gyro"></a>

**When the travelers stop before changing direction, can torque-free gyroscopes still disagree at an equal-clock reunion?** `MODEL` In the [one-leg and two-leg experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-quarter-equal-clock-onboard-turn), apply longitudinal acceleration along each guided route, reaching rest at every change of direction. In the static spacetime let $e_0$ denote the unit time direction of the stationary observers and $e$ the great-circle tangent for unit spatial arclength. At rapidity $\eta$ the four-velocity and longitudinal comoving axis are
$$
U=\cosh\eta\,e_0+\sinh\eta\,e,\qquad
E=\sinh\eta\,e_0+\cosh\eta\,e.
$$
Since $e$ is parallel along the great circle, $\nabla_U U=\dot\eta E$ and $\nabla_U E=\dot\eta U$, with dots denoting proper-time derivatives. Transverse spatial axes parallel along the arc also undergo Fermi–Walker transport. When the leg begins and ends at rest, $E$ agrees with the local spatial tangent at each end. The torque-free gyroscope thus realizes spatial parallel transport between the two rest frames. Changing guides at zero velocity without an angular impulse on the gyroscope lets these rest-to-rest transfers compose.

`ARGUED` An equal-clock schedule exists with finite thrust. On each unit leg accelerate at constant proper acceleration $a$ up to rapidity $\eta>0$, then decelerate with the same magnitude to rest. Taking $a=2(\cosh\eta-1)$ gives length one. The laboratory duration is $\coth(\eta/2)$ and the proper duration is $2\eta/a$. Their difference is
$$
d(\eta)=\frac{\sinh\eta-\eta}{\cosh\eta-1}.
$$
It increases strictly since the sign of its derivative is that of $\eta-2\tanh(\eta/2)>0$. On each of the two broken-route legs use $\eta=\log2$. Each takes three units of laboratory time with $a=1/2$. On the direct route use the unique rapidity satisfying $d(\eta_*)=2d(\log2)$. It lies between $\log4$ and $\log5$, so the moving time is below $5/3$. Spend the remainder at rest. At $T=6$ both clocks read $8\log2$. All proper acceleration magnitudes stay below $16/5$, velocities are continuous, and accelerations can change discontinuously at switches. The initial axis $j$ arrives at $i$ as $j$ and $-1$ respectively, now comparable in the same rest frame.

<a id="mirror-quarter-equal-clock-thrust-threshold"></a>

**How early can equal proper times be achieved if both routes obey the same thrust cap?** `MODEL` In the [rest-to-rest great-circle experiment](#mirror-quarter-rest-to-rest-gyro), bound the proper acceleration magnitude by $A>0$, travel forward a unit distance on each leg and allow waiting. Put $b=1+4/A$ and $w_A=1/\sqrt b$. For $0<w\le w_A$, let $w$ be the hyperbolic tangent of half the cruise rapidity. A unit leg accelerating at $A$, cruising, and braking at $A$ has laboratory duration and clock loss
$$
t(w)=\tfrac12(w^{-1}+bw),\qquad L(w)=bw-(b-1)\operatorname{atanh}w.
$$
Write $D=L(w_A)$ and let $w_*$ be the unique solution of $L(w_*)=D/2$ in $(0,w_A)$. The earliest equal-clock reunion is $T_*=w_*^{-1}+bw_*$. For example, at $A=1/2$ the fastest two-leg trip takes $6$ laboratory units. Matching the clock on the single leg requires at least approximately $9.52780$.

`ARGUED` Parametrize a unit leg by arclength $x$. The rapidity obeys $|d\cosh\eta/dx|\le A$ and rest at both ends gives $\cosh\eta(x)\le1+A\min(x,1-x)$. Driving at this envelope minimizes moving time and maximizes clock loss, giving $\sqrt b$ and $D$. To minimize loss at prescribed duration set $g=1/v$. Moving time is $\int g\,dx$, and the loss is $\int h(g)\,dx$ with $h(g)=g-\sqrt{g^2-1}$ strictly convex and decreasing. For a positive multiplier $\lambda$, the pointwise minimum of $h(g)+\lambda g$ occurs at the larger of the reciprocal envelope speed and the constant reciprocal cruise speed. Choose the same multiplier for every leg so that motion uses all the allotted time. This achieves the global minimum. At cruise rapidity $\eta$ the ramps cover total length $2(\cosh\eta-1)/A$, taking laboratory time $2\sinh\eta/A$ and proper time $2\eta/A$. Adding the remaining cruise distance gives the displayed formulas.

At total time $T\ge n\sqrt b$, the minimum clock loss for $n$ legs is $nL(w)$ with $t(w)=T/n$. The maximum is $nD$. Increasing $w$ continuously to $w_A$ and spending the saved time at rest realizes all intermediate losses. The two-leg minimum decreases strictly from $2D$ to zero and first meets the single-leg interval at $D$. At the threshold the single leg takes maximum loss with waiting, and the two legs use identical minimum-loss cruises. At later times both routes may add the same wait.

<a id="mirror-quarter-signed-midpoint-and-two-probes"></a>

**Can the continuation locate an unknown waypoint on the two equal-clock routes?** `MODEL` In the [two-route clock calibration](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes), replace the waypoint $j$ by $m=bj+ck$, with $b^2+c^2=1$. Set the departure pointer to $+i$. From the reunion at $i$ follow each carried pointer through a quadrant. The direct path ends at $-1$ and the broken path at $-m$. Indeed $i$ stays fixed on $1\to m$ and turns from the starting tangent $i$ into $-m$ on $m\to i$. An oriented endpoint reading on the broken route recovers both signed coordinates.

`ARGUED` For an instrument reading only the dot product of the two terminal positions, let $n=i\times m=bk-cj$ and let $a$ be the initial unit pointer. The relative transport is a quarter-turn around $n$, so a continuation through angle $\theta$ gives
$$
D_a=\cos^2\theta+\sin^2\theta\,(a\cdot n)^2 .
$$
Every such reading agrees for $m$ and $-m$. In a registered $j,k$ plane, two planar probes suffice to recover the unoriented line. Write $n=j\cos\phi+k\sin\phi$. For $\sin\theta\ne0$ set $u_a=2(D_a-\cos^2\theta)/\sin^2\theta-1$. The probes $a=j$ and $q=(3j+4k)/5$ give
$$
\cos(2\phi)=u_j,\qquad \sin(2\phi)=(25u_q+7u_j)/24 .
$$
A single probe has a reflection ambiguity. A second perpendicular probe only changes the sign of the same doubled-angle cosine. The rational oblique probe measures the missing independent component.
