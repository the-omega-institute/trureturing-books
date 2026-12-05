# Prime phases and path order in eight-pulse returns

The [common eight-pulse return](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word) fixes the transport of each block. Its [prime-divisor calculation](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor) supplies a reference for the coherent path sums and register measurements below.

## Prime phases and the memory of a return

<a id="mirror-arc-eight-pulse-coherent-landau-return"></a>

**If every route has the same duration and transport, can the path sum still depend on the observation?** `MODEL / ARGUED` Take the [two eight-edge loops with common rotor $H$](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word). In each round a balanced splitter prepares equal amplitudes on the two routes, the $B$ route acquires a phase $e^{i\theta}$ and a balanced recombiner reads the sum port. Retain the event that this port succeeds in each of $m$ rounds. Use the same phase throughout and introduce no other route marking. The normalized one-round success amplitude acts as $H(1+e^{i\theta})/2$. The repeated amplitude is a finite sum over $2^m$ paths. Factoring out their common transport $H^m$ gives the success probability

$$
P_m(\theta)=\left|\frac{1+e^{i\theta}}2\right|^{2m}
=\cos^{2m}(\theta/2).
$$

If orthogonal marker states record the route in every round and are traced out, the cross terms disappear and the probability of consecutive successes is $2^{-m}$. The common transport comes from the geometry. Each probability also uses the specified operations for splitting, phase control and readout.

`MODEL / ARGUED` Set $\theta=\gamma\log x$ using the same zero through all rounds, with $x>1$ fixed and rational. Put $c_k=4^{-m}\binom{2m}{m-k}$. The finite Fourier expansion is $P_m(\theta)=c_0+2\sum_{k=1}^m c_k\cos(k\theta)$, with nonnegative coefficients. By the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-base Landau formula,

$$
-\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}\bigl(P_m(\gamma\log x)-c_0\bigr)
=\frac1\pi\sum_{k=1}^m c_k\,\frac{\Lambda(x^k)}{x^{k/2}}.
$$

Count positive ordinates with multiplicity and extend $\Lambda$ by zero away from integer prime powers. For fixed positive integer $m$ this limit is nonnegative on rational $x>1$ and is positive exactly when $x$ is an integer prime power. Normalizing by the number of zeros instead gives mean success tending to $c_0$, since the zero count divided by height diverges. The coherent path sum predicts the specified finite apparatus. [Gonek, fixed-base Landau formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` Take $m=8$ and the first hundred thousand positive ordinates in the table, enclosing each line in a ball of radius $3\cdot10^{-9}$ and using the last ordinate in the denominator. At $128$-bit precision the negatively signed, baseline-subtracted height reading lies in $(0.04781291,0.04781294)$ for base $2$ and in $(0.02824815,0.02824819)$ for base $4$. Finite readings at bases $3/2$ and $6$ lie in $(0.00001928,0.00001931)$ and $(-0.00003639,-0.00003635)$ respectively. Both limits vanish, and the finite readings have opposite signs. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[Executable calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/coherent_return.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-spin-abscissa-smoothed-cutoff"></a>

**After the signed trace cancels the real pole, what does a cutoff by prime product measure?** `MODEL / ARGUED` Use the [eight-segment prime register and its critical exponent](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor). Write $z=e^{i\alpha}$ with $\operatorname{Re}z=137/150$, and set $p=2^{-\sigma},q=3^{-\sigma}$, so $p+q=1$. At each depth $m$, some binomial mass $\binom mb p^{m-b}q^b$ is at least $1/(m+1)$. Infinitely many $m$ have $|\cos(m\alpha)|\ge1/2$. At a real point $s=\sigma-\eta$, $\eta>0$, the individual term at the corresponding mode $N=2^{m-b}3^b$ has magnitude at least $2^{\eta m}/[2(m+1)]$. Unique factorization gives distinct products at distinct depths. Thus individual terms fail to tend to zero to the left, and both the ordinary and absolute abscissas of convergence in product order are $\sigma$.

On the boundary let $T>0$ denote log height. Draw independent increments $\log2,\log3$ with probabilities $p,q$. Write $S_m$ for their sum, $S_0=0$, and $\tau(t)=\min\{m:S_m>t\}$. The critical weight of each word is exactly its path probability. The complex trace sum cut off at $N\le e^t$ is therefore $\mathbb E[(1-z^{\tau(t)})/(1-z)]$, whose magnitude is at most $2/|1-z|$. Its real part is the signed trace. Uniform averaging over $0\le t\le T$ weights each product by $(1-\log N/T)_+$. For $\mu=p\log2+q\log3$, the smoothed real sum $M(T)$ satisfies

$$
\left|M(T)-\tfrac12\right|\le
\frac{2\mu/|1-z|+\log3}{T|1-z|}.
$$

Indeed, $z^{\tau(t)}=z^m$ on $[S_{m-1},S_m)$. First include full increments through $\tau(T)$. Inclusion of step $m$ depends only on $S_{m-1}\le T$, so in expectation its length can be replaced by $\mu$. The remaining geometric sum has magnitude at most $2/|1-z|$, and the final overshoot is at most $\log3$. Taking $\operatorname{Re}(1/(1-z))=1/2$ gives the bound at each finite $T$.

`CERT / NUM` For $e^T=2^{100}$, the integer test $2^a3^b\le2^{100}$ admits $3237$ distinct products including the empty word. Termwise 128-bit interval evaluation gives a raw real cutoff about $1.765488687$ and triangularly smoothed value about $0.601766807$. The finite error bound above is below $0.181857$.

<a id="mirror-arc-eight-pulse-landau-register-bank"></a>

**How many signs from paired zeta zeros recover the orthogonal-turn count in concatenations with the same endpoint rotor?** `MODEL / ARGUED` Fix $m=63$ rounds of the [two eight-edge loops with the prime register](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor). Let $a$ count uses of the one-turn loop $A$ and $63-a$ the uses of the two-turn loop $B$. Every route returns to the same starting point with rotor $H^{63}$. The auxiliary register is $N_a=2^a3^{63-a}$, and the total turn count is $126-a$. There are $64$ possible count labels for the full history, with $\binom{63}{a}$ orderings at a given label. Assume a port can compare the log phase of the actual register with that of a known reference $N_r$ and deliver six binary signs to the receiver.

Use the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Subtract the reference phase from the actual register phase and then add $\gamma\log5$, yielding $\gamma(\log N_a-\log N_r+\log5)$. Set $x_k=5(2/3)^k$, $k=a-r$. Define $K_Y(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma\log x_k)$, counting positive ordinates with multiplicity. Conjugate pairing gives the real part and RH supplies the factor from real part one half. The fixed-base Landau formula yields

$$
\lim_{Y\to\infty}K_Y(k)=\frac{\log5}{2\pi\sqrt5}\,\mathbf1_{\{k=0\}}.
$$

For $k\ne0$, the valuations of $x_k$ at $2$ and $3$ have opposite signs, so neither $x_k$ nor its reciprocal is an integer. If $x_k<1$, evenness of cosine allows the formula to be used at $1/x_k>1$. At $k=0$ the resonant base is $5$. [Gonek, fixed-base Landau formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

For each bit $j=0,\ldots,5$, weight reference $r$ by $s_j(r)=(-1)^{\lfloor r/2^j\rfloor}$ and read the sign of $D_j(a)=\sum_{r=0}^{63}s_j(r)K_Y(a-r)$. Its limit is $s_j(a)\log5/(2\pi\sqrt5)$, so the six signs give the six bits of $a$. A protocol guaranteed to distinguish $64$ possible counts from a delivered binary record needs at least six bits. This counts the delivered bits. Computing them uses multiple references and ordinates. Reading only the common boundary rotor gives one value across all orderings and counts.

`CERT / NUM` Set $Y$ equal to the hundred-thousandth positive ordinate in Odlyzko's table. Enclose every input in a ball of radius $3\cdot10^{-9}$ and use the last row's ball in the denominator. At $128$-bit precision, evaluate the kernels for the $127$ differences $k$ and combine them into $64\times6$ reports. All $s_j(a)D_j(a)$ lie in $(0.07125,0.15423)$. Additional absolute error below $0.07125$ in each combined report therefore preserves the six signs for all $64$ counts at this table height. The calculation uses the stated zero table. Port preparation and measurement noise require a separate experimental specification. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[Executable calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/register_bank.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a>

**How many preparations suffice if the six spectral signs must be inferred from binary clicks?** `MODEL / ARGUED` For the [63-round register](#mirror-arc-eight-pulse-landau-register-bank), put $d=\log(2/3)$ and $z_\gamma=e^{-i\gamma d}$. All reference phases for bit $j$ can be combined in advance:

$$
P_j(z)=\sum_{r=0}^{63}s_j(r)z^r=(1-z^{2^j})\prod_{\ell\ne j,\ 0\le\ell<6}(1+z^{2^\ell}).
$$

The factorization sums independently over the six address bits. For each fresh preparation at the same count $a$, sample a table row with probability $|P_j(z_\gamma)|/S_j$, where $S_j=\sum_\gamma|P_j(z_\gamma)|$. Skip zero-weight rows. Assume an ideal binary phase port can report $X\in\{-1,1\}$ with conditional mean $-\cos(\gamma(\log5+ad)+\arg P_j(z_\gamma))$. The unknown $ad$ is supplied by the register phase relative to $N_0$. Both the sampling probabilities and reference angles can be precomputed. Then $\mathbb E X=Y D_j(a)/S_j$, so the sign of the sample sum estimates the bit.

`CERT / NUM` Use the same hundred thousand tabulated zero ordinates, enclosing each input in a ball of radius $3\cdot10^{-9}$. Evaluate $|P_j|$ as the product of six absolute sine or cosine factors, including their factors of two. All six values of $S_j/100000$ lie in $(2.66,3.84)$. For each $j$ obtain a conservative positive lower bound $\mu_j$ on $s_j(a)YD_j(a)/S_j$ over the $64$ counts. Given independent shots for each bit, fixed route count and ideal calibration, the probability of a wrong sign in $n_j$ trials, counting ties as failures, is at most $\exp(-n_j\mu_j^2/2)$. From least to most significant bit, take $n_j=31937,33096,29605,38940,42046,27270$. Each bound is below $1/600$, so all six signs are correct with probability above $99\%$ by the union bound. In total $202894$ preparations suffice for this protocol. Phase synthesis, frequency selection and repeated preparation of the same route are implementation requirements.

[Executable calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/quadrature_samples.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-detuned-quadrature"></a>

**Where does the six-bit signal go when the prime reference has a log-frequency offset of order inverse height?** `MODEL / ARGUED` In the [six-bit loop-count port](#mirror-arc-eight-pulse-landau-register-bank), put $x_k=5(2/3)^k$. Give every reference at height $Y$ a common additive log-frequency shift $c/Y$, with $c$ fixed. Form the complex kernel over positive zeros

$$
J_{Y,c}(k)=-\frac1Y\sum_{0<\gamma\le Y}
 e^{i\gamma(\log x_k+c/Y)}.
$$

Its real part is the cosine channel. The imaginary part requires a signed sine reading referenced to positive ordinates, obtainable by rotating the port phase by a quarter turn with the appropriate sign convention. Equal-weight summation of the complex amplitudes at both positive and negative ordinates cancels this sine channel.

Write $L=\log5/(2\pi\sqrt5)$. By [classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the complex fixed-base Landau formula, the undetuned negative cumulative sum $A_k(t)=-\sum_{0<\gamma\le t}e^{i\gamma\log x_k}$ satisfies $A_k(t)=L\mathbf1_{\{k=0\}}t+o(t)$. Bases below one are handled by reciprocation and conjugation. Partial summation in $\int_0^Y e^{ict/Y}\,dA_k(t)$ and division by $Y$ give

$$
\lim_{Y\to\infty} J_{Y,c}(k)
=L\mathbf1_{\{k=0\}}\int_0^1e^{icu}\,du
=L\mathbf1_{\{k=0\}}\frac{e^{ic}-1}{ic},
$$

using the continuous value at $c=0$. At $c=\pi$, the leading real part vanishes and the imaginary part at resonance is $2L/\pi$. At $c=2\pi$, both leading components vanish. Here $c$ is fixed and the instrumental log-frequency offset varies with the zero-table height. [Gonek, Landau's formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` At the first hundred thousand tabulated positive ordinates, use $128$-bit ball arithmetic with radius $3\cdot10^{-9}$ on every input and the final row's interval for $Y$. Recompute the $127$ complex kernels and their six signed combinations at $c=\pi$. Among the $384$ real reports oriented by the expected bit sign, $220$ are positive and $164$ negative. The imaginary channel gives $384$ positive oriented reports, all in $(0.04509,0.11815)$. The quarter-turn phase adjustment thus recovers all six bits at this height with the specified calibration. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[Executable calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/detuned_quadrature.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-zero-memory-reset"></a>

**After an eight-edge loop returns to the same base point, what can the next round reveal about a reset of its phase reference?** `MODEL / ARGUED` At the [coherent two-loop sum port](#mirror-arc-eight-pulse-coherent-landau-return), sample positive zeros uniformly by table row. The one-round success probability is $f_\gamma=(1+\cos(\gamma\log x))/2$. Start in the stationary uniform distribution. At every reset an independent coin keeps the preceding zero with probability $q$ and otherwise redraws independently, possibly hitting the same row by chance. Given the zero sequence, round outcomes are conditionally independent. Write $\mu=\mathbb E f$ and $v=\operatorname{Var}f$ over the table. The two-round success probability is

$$
P_2=\mu^2+qv.
$$

At $v>0$, exact population probabilities determine $q=(P_2-\mu^2)/v$. This is the probability of intentional retention. The probability of equal row indices also includes accidental matches. Estimate $P_2$ from a two-round calibration sample and fit $q$ using the known table moments. Hold that fit and the table mean $\mu$ fixed, and compare the predicted third moment with the empirical centered product on a separate sample of complete three-round trials. If three binary outcomes $X_1,X_2,X_3$ are available, a further test of this reset model is $\mathbb E[(X_1-\mu)(X_2-\mu)(X_3-\mu)]=q^2\mathbb E[(f-\mu)^3]$. A refresh at either join leaves an independent centered endpoint, so only two retentions contribute. This test requires all three outcomes in an independent trial, including outcomes after an earlier failure. Separately preparing the three rounds under the same reference controller is one way to obtain them.

`CERT / NUM` With the same hundred thousand positive ordinates and input radius $3\cdot10^{-9}$ per row, base $x=2$ gives $\mu\in(0.47079114,0.47079116)$ and $v\in(0.11898375,0.11898377)$. Keeping one row through eight rounds gives all-success probability $\mathbb E f^8$ in $(0.16055877,0.16055879)$. Refreshing at every round gives $\mu^8$ in $(0.00241338,0.00241339)$. At $x=3/2$, whose fixed-base Landau term vanishes, the variance is still in $(0.12499881,0.12499884)$. The retention test therefore also works with this nonresonant control. Both reset protocols preserve the same geometrical law for transport around a loop while changing the correlations of the phase references.

<a id="mirror-arc-eight-pulse-landau-common-phase"></a>

**Can complementary turn counts be distinguished if the entire bank is rotated by an unknown phase?** `MODEL / ARGUED` Use the [six complex phase readings](#mirror-arc-eight-pulse-landau-detuned-quadrature) at zero detuning. Put $Z_{a,j}(Y)=\sum_{r=0}^{63}s_j(r)J_{Y,0}(a-r)$ and $Z_a=(Z_{a,0},\ldots,Z_{a,5})\in\mathbb C^6$. The earlier real cosine reading $D_j(a)$ is the real part of $Z_{a,j}$. Both quadratures are available, but all channels share one unknown instrumental phase $\phi$. Count $a$ therefore predicts the set $\{e^{i\phi}Z_a\}$. At exact tuning and increasing zero height, component $j$ tends to $L s_j(a)$, where $L=\log5/(2\pi\sqrt5)>0$. Since $s_j(63-a)=-s_j(a)$, counts $a$ and $63-a$ have the same limiting prediction set. Relative signs distinguish the remaining possibilities, leaving $32$ distinguishable classes.

`CERT / NUM` At the first hundred thousand positive ordinates, tune to resonance and retain the complex positive-height readings. At this table height, finite remainders distinguish all $64$ counts even with unknown common phase. The minimum squared RMS distance between the phase orbits of $Z_a,Z_b$ is

$$
d_{ab}^2=\frac{\|Z_a\|^2+\|Z_b\|^2-2|\langle Z_a,Z_b\rangle|}{6}.
$$

The minimizing relative phase maximizes the cross term. Enclose each input in a ball of radius $3\cdot10^{-9}$ and check all $2016$ pairs with $128$-bit interval arithmetic. Counts $a=9,b=54$ are closest, with half-gap in $(0.0090830,0.0090927)$. Every other half-gap exceeds $0.0101986$. Allowing arbitrary complex six-tuples as noisy reports, nearest-orbit decoding guarantees discrimination for a closed RMS noise radius strictly below the smallest half-gap. At equality the midpoint of two closest predictions belongs to both error balls. A fixed positive tolerance cannot be sustained by this remainder as the height increases, since complementary orbit distances tend to zero. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-eight-pulse-phase-pilot"></a>

**How can all six bits survive both an unknown overall phase and an unknown inverse-height detuning?** `MODEL / ARGUED` Extend the [common-phase count readout](#mirror-arc-eight-pulse-landau-common-phase) with a reference channel $Z_{a,*}=\sum_{r=0}^{63}J_{Y,c}(a-r)$, whose weights are all $+1$. Define the six complex data channels by $Z_{a,j}(Y,c)=\sum_{r=0}^{63}s_j(r)J_{Y,c}(a-r)$. Each of the seven observed complex channels carries the same factor $e^{i\phi}$. This reference and the six data channels read the same register with the same overall phase and log-frequency shift $c/Y$. All retain both quadratures at positive ordinates. Recover bit $j$ from the sign of $\operatorname{Re}(Z_{a,j}\overline{Z_{a,*}})$. Multiplication of every channel by $e^{i\phi}$ cancels exactly. Writing $h(c)=\int_0^1e^{icu}\,du$, the signed correlation for each fixed bit and detuning satisfies

$$
s_j(a)\operatorname{Re}(Z_{a,j}\overline{Z_{a,*}})\longrightarrow L^2|h(c)|^2,\qquad L=\frac{\log5}{2\pi\sqrt5}.
$$

For $|c|\le\pi$, the right-hand side is at least $4L^2/\pi^2$. When one quadrature vanishes in the limit, the other still contributes to the decision.

`CERT / NUM` For the first hundred thousand positive zeros, the oriented correlations exceed $0.00137$ for all $|c|\le\pi$ and all $64\times6$ count-bit pairs, and the moduli of all seven complex channels are below $0.164$. To cover this continuous interval, factor out the common $e^{ic/2}$ and approximate $\gamma/Y-1/2$ by the center of one of $1024$ equal-width bins. Bound the resulting error in each channel by the maximum time displacement times $|c|\sum_\gamma |P(z_\gamma)|/Y$, where $P$ is its reference polynomial. Expand the remaining unit exponential to degree sixteen, bounding the remainder by $(\pi/2)^{17}/17!$ times the same absolute weight sum. Interval evaluation on $128$ closed panels in $c/\pi$ includes both endpoints. Additional Euclidean error of at most $0.0041$ in each complex report perturbs a correlation by at most $2(0.164)(0.0041)+0.0041^2<0.00137$. All six signs survive. This is a sufficient bound for the stated table and common-phase model. [Continuous-interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7391483472)

<a id="mirror-arc-eight-pulse-landau-two-prime-inverse"></a>

**Why does changing one boundary reading alter noise amplification so much in a linear inversion using the same primes?** `MODEL / ARGUED` On the [63-loop register](#mirror-arc-eight-pulse-landau-register-bank), prepare count $a=0,\ldots,63$ with probability $p_a$. Use the one-turn letter's existing prime $2$ for the additional phase $\gamma\log 2$. Apply the [imported critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) and the fixed-base Landau formula. Define $K_Y^{(2)}(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma(\log 2+k\log(2/3)))$, counting positive zero ordinates with multiplicity. The finite certificate takes $Y$ to be the last ordinate of the hundred-thousand-entry table. The population mean is $\sum_{a=0}^{63}p_a K_Y^{(2)}(a-r)$. Reference values remain $N_r=3^{63}(2/3)^r$. A known rational phase reference can extend to $r=64$, although prepared counts end at $63$. Report the population mean of the spectral reading separately at each $r$. The fixed base $2(2/3)^{a-r}$ is an integer prime power or its reciprocal only for $a-r=0,-1$, yielding bases $2,3$ respectively. Write $A=\log2/(2\pi\sqrt2)$ and $B=\log3/(2\pi\sqrt3)>A$. The paired-zero Landau formula gives limiting readings

$$
y_r=A p_r+B p_{r-1},\qquad p_a=0\quad(a<0\text{ or }a>63).
$$

With $r=0,\ldots,63$ the recursion starts at the left and carries errors with multiplier $-B/A$. With $r=1,\ldots,64$ it starts at the right with multiplier $-A/B$. For direct inversion and arbitrary input errors in the maximum norm the sharp gains are $A^{-1}\sum_{j=0}^{63}(B/A)^j$ and $B^{-1}\sum_{j=0}^{63}(A/B)^j$, approximately $6.3921\cdot10^8$ and just below $43.5864$. Each is the largest absolute row sum of the corresponding inverse matrix, attained by choosing the error signs from a maximizing row. When comparing two normalized probability distributions, the differences of the count distributions have zero total mass. The corresponding report differences $h$ satisfy $\mathbf1^\mathsf T M^{-1}h=0$, allowing a smaller gain on that constraint.

`CERT / NUM` Build the finite-height matrix $M_{ra}=K_Y^{(2)}(a-r)$ directly from the cosines at the first hundred thousand zeros, assigning each tabulated zero ordinate an absolute error radius of $3\cdot10^{-9}$ and using $128$-bit interval arithmetic. Take a numerical inverse $P$ of the midpoint matrix and enclose $\delta=\|I-PM\|_\infty$. Its upper bounds for the two choices are $0.02905,0.000231$, both below one. From $PM=I-E$ it follows that $\|P\|_\infty/(1+\delta)\le\|M^{-1}\|_\infty\le\|P\|_\infty/(1-\delta)$. The finite-height inverse gains lie respectively in $(17148,18175)$ and $(150.67,150.75)$. The two windows shift the boundary references for the same register. Each finite-table inversion uses the full matrix computed at that height.

<a id="mirror-arc-eight-pulse-landau-mass-constraint"></a>

**Does the exponential gain persist when the observer knows that the probabilities of the histories sum to one?** `MODEL / ARGUED` In the [two-prime readout windows](#mirror-arc-eight-pulse-landau-two-prime-inverse), let $u$ be the difference of two admissible distributions, so $\sum_a u_a=0$. For the left-hand limiting window put $e_r=Au_r+Bu_{r-1}$, $0\le r\le m$. Then $\sum_r e_r=-Bu_m$, furnishing a right endpoint estimate $|u_m|\le(m+1)\|e\|_\infty/B$. Propagating backward from this endpoint has multiplier $-A/B$ of magnitude below one. The same measurements, with the known mass constraint, now give an upper bound growing at most linearly in $m$.

For an invertible readout matrix $M$, write $R=M^{-1}$, $w^\mathsf T=\mathbf1^\mathsf T R$, and let $r_i$ be row $i$ of $R$. The sharp maximum-norm gain between admissible distributions is

$$
\kappa_0(M)=\sup_{\mathbf1^\mathsf T u=0,\ u\ne0}
 \frac{\|u\|_\infty}{\|Mu\|_\infty}
 =\max_i\min_{\lambda\in\mathbb R}\|r_i-\lambda w^\mathsf T\|_1.
$$

Indeed the report difference $e$ satisfies $w^\mathsf T e=0$. Maximizing each row functional over the intersection of this hyperplane with $\|e\|_\infty\le1$ gives the scalar minimization on the right by linear programming duality. A minimizing $\lambda$ is a weighted median of the ratios $R_{ij}/w_j$ for nonzero $w_j$, with weights $|w_j|$. Any nonzero zero-sum direction can be rescaled to the difference of two probability distributions, so the constant is sharp on feasible differences.

`CERT / NUM` For $m=63$ the two limiting matrices have $\kappa_0$ in $(628.3927,628.3928)$ and $(43.58630,43.58631)$, respectively. For the finite matrices at the first hundred thousand positive ordinates, form the midpoint matrix $C$, set $R=C^{-1}$ and $w^\mathsf T=\mathbf1^\mathsf T R$. For each row $i$ of $R$, list the candidates $R_{ij}/w_j$ over $j$ with $w_j\ne0$, weighting each by $|w_j|$. Evaluate the row minimum at a weighted median and take the maximum over rows to obtain $\kappa_0(C)$. If $\eta\ge\|M-C\|_\infty$ and $\eta\kappa_0(C)<1$, the triangle inequality bounds the actual gain between $\kappa_0(C)/(1+\eta\kappa_0(C))$ and $\kappa_0(C)/(1-\eta\kappa_0(C))$. With an absolute error radius of $3\cdot10^{-9}$ for each tabulated zero ordinate, the finite gains lie in $(539.76,541.08)$ and $(150.14,150.26)$ for the two windows. These numbers control resolution between admissible ensembles. Direct inversion of arbitrary report errors has the gains given in the preceding calculation.

<a id="mirror-arc-eight-pulse-landau-turn-clock"></a>

**Can a nonnegative corner clock reverse the arrival order as its Riemann-zero window grows?** `MODEL / ARGUED / CERT` In the [native-loop angular clock](#mirror-arc-eight-pulse-angle-clock), write $v_{\rm in},v_{\rm out}$ for the real unit forward tangents at a join. Use the classical RH cited in the book to obtain the unit multiplier $z=x^{\rho-1/2}$ for fixed $x>1$ and nontrivial zero $\rho=1/2+i\gamma$. Charge each join the nonnegative dwell $\|v_{\rm out}-zv_{\rm in}\|^2=2-2\cos(\gamma\log x)\cos\alpha$, taking the norm in the complexified tangent space. Average uniformly over the $N(Y)>0$ positive ordinates $0<\gamma\le Y$, counted with multiplicity. Flight times and the eight constant terms cancel between the loops. Their $A-B$ difference of cosine sums is $-3/5$, giving the total difference

$$
D_x(Y)=T_A-T_B=\frac{6}{5N(Y)}\sum_{0<\gamma\le Y}\cos(\gamma\log x).
$$

Use Odlyzko's first hundred thousand positive ordinates with input radii $3\cdot10^{-9}$ and $128$-bit ball arithmetic. For base $13$ the first positive ordinate alone gives $0.15144<D_{13}<0.15145$, whereas the full table yields $-0.10178<D_{13}<-0.10177$. Enlarging the zero window in this same nonnegative clock reverses the arrival order. Base $6$ gives $0.0000193<D_6<0.0000195$ on the full table.

For fixed $x>1$, Landau's fixed-base explicit formula gives $N(Y)D_x(Y)/Y\to-3\Lambda(x)/(5\pi\sqrt x)$, where $\Lambda(p^k)=\log p$ and the value is zero at other real bases. The zero-counting asymptotic gives $N(Y)/Y\to\infty$, so each per-zero mean $D_x(Y)$ tends to zero. Height normalization retains a difference of clock readings. The nonnegative constant background on either individual route grows as $N(Y)/Y$ on that scale. This specifies the statistic in which the limiting prime-power signal appears.

## Cyclic histories and path order

<a id="mirror-arc-eight-pulse-cyclic-order-memory"></a>

**What can a finite throat memory retain when the closed routes have the same total turn count?** `MODEL / ARGUED` Form words from the [two eight-edge loops with equal transport](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word). If $A$ occurs $a>0$ times and $B$ occurs $b>0$ times, every ordering returns to the base with $8(a+b)$ edges, $a+2b$ right turns and transport $H^{a+b}$. Let $z$ count ordered pairs of positions in which an $A$ precedes a $B$. Fix $g=\gcd(a,b)$. On an auxiliary $g$-state memory use the shift $X|n\rangle=|n+1\bmod g\rangle$ and clock $Z|n\rangle=\omega^n|n\rangle$ with $\omega=e^{2\pi i/g}$. Left-multiply by $X$ after each $A$ and by $Z$ after each $B$. Since $ZX=\omega XZ$, the memory transport is

$$
M(w)=\omega^z X^a Z^b=\omega^z I.
$$

Each appended $B$ crosses every earlier $A$, giving exactly the exponent $z$. Moving an initial $A$ to the end decreases $z$ by $b$, whereas moving an initial $B$ to the end increases it by $a$. Thus $z\bmod g$ survives re-choosing the time origin at any complete-loop seam. Reversing the letter sequence changes it to $ab-z\equiv-z\pmod g$. Adjacent swaps of unlike letters along a path from $B^bA^a$ to $A^aB^b$ realize every $z$ from $0$ through $ab$, so all $g$ seam-invariant memory phases occur.

At $a=b=2$, the words $AABB$ and $ABAB$ have $z=4,3$. Both routes take $32$ edges and have six orthogonal turns, while their two-state memory acts by $I,-I$, respectively. Reading the final memory density matrix alone removes the scalar. With a coherent reference arm acting as the identity on the memory and other relative phases calibrated away, a balanced sum port succeeds with probabilities one and zero. Taking determinants in any invertible $d$-dimensional realization of the clock-shift relation gives $\omega^d=1$, hence $g\mid d$. The $g$-dimensional clock attains this lower bound for implementing the primitive order-$g$ commutation phase.

<a id="mirror-arc-eight-pulse-fourth-signature-order"></a>

**Can the order be read directly from the circular arcs themselves?** `MODEL / ARGUED` Embed the [two eight-edge loops](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word) in $S^3\subset\mathbb R^4$ along their original short great-circle arcs. Fix a common ambient coordinate frame and a starting seam. Read the Chen iterated integrals of the coordinate increments, $S_n(q)=\int_{t_1<\dots<t_n}dq(t_1)\otimes\cdots\otimes dq(t_n)$. Acquiring these readings requires coordinates along the path. Closure gives $S_1=0$, independently of traversal speed.

Put $\theta=\arccos(2/3)$ and $F=\theta/(72\sin\theta)$. At level two, closure gives $S_2^{ij}=\frac12\oint(q_i\,dq_j-q_j\,dq_i)$. The integer endpoints $X,Y$ represent unit vectors after division by six. Their short arc sweeps angle $\theta$ in their plane, so its contribution is $F(X_iY_j-X_jY_i)$. Summing over the eight edges in coordinate order $01,02,03,12,13,23$ yields

$$
S_2(A)/F=(4,28,24,0,-28,20),\qquad
S_2(B)/F=(0,28,12,-4,12,32).
$$

The six entries are the independent coordinates of an antisymmetric tensor.

Partitioning the integration domain at a join multiplies the corresponding tensor series in chronological order. Since every loop has zero first level, through level three the contributions of the letters add with their multiplicities. Fix their counts $a,b$. Level four also contains terms taking level two from each of two successive selected loops. If $z$ counts pairs with $A$ earlier than $B$, the order-dependent part at level four is

$$
z\bigl(S_2(A)\otimes S_2(B)-S_2(B)\otimes S_2(A)\bigr).
$$

Its $0102$ entry is $112F^2z$. All other additive terms are common at fixed $a,b$. Thus the first three levels agree on $AABB$ and $ABAB$, and this fourth-level entry differs by exactly $112F^2$. Moving the time origin across whole-loop seams changes $z$ by multiples of $a$ or $b$. Subtracting the common term, dividing by $112F^2$ and reducing modulo $\gcd(a,b)$ retains an order label independent of which whole loop came first. This calculation uses continuous coordinates on the arcs. The common endpoint rotor alone does not determine the integral. [Kuo-Tsai Chen, iterated integrals and geometric invariants](https://doi.org/10.2307/1969671)

<a id="mirror-arc-eight-pulse-seam-measures"></a>

**When the observation is invariant under moving the seam, does sampling a marked word or an unmarked loop give the same ensemble?** `MODEL / ARGUED` For the [order-sensitive phase](#mirror-arc-eight-pulse-cyclic-order-memory), fix $a,b>0$, $m=a+b$ and $g=\gcd(a,b)$. Identify words related by a cyclic shift and retain their orientation. Let $F_r(a,b)$ count words with a marked seam and $z\equiv r\pmod g$. With the Ramanujan sum $c_d(r)=\sum_{1\le h\le d,\ (h,d)=1}\exp(2\pi ihr/d)$,

$$
F_r(a,b)=\frac1g\sum_{d\mid g} c_d(r)\binom{m/d}{b/d}.
$$

The sum of the zero-based positions of all $B$ letters minus $\binom b2$ is $z$. For $d\mid g$ and a primitive $d$th root $q$, the subset generating function is $\prod_{j=0}^{m-1}(1+tq^j)=(1-(-t)^d)^{m/d}$. Extract the coefficient of $t^b$ and multiply by $q^{-\binom b2}$. The signs cancel, leaving $\binom{m/d}{b/d}$. Finite Fourier inversion over the characters modulo $g$ gives the formula.

Now weight each unmarked cyclic orbit equally and let $U_r$ count the orbits in phase sector $r$. A word fixed by a shift of order $d$ repeats a shorter word $d$ times, so $d\mid g$. Write $x=a/d,\ y=b/d$. If the short word has order count $s$, the full word has count $ds+\binom d2xy$, the second term coming from pairs in different copies. Counting fixed words in each phase sector, Burnside's lemma gives

$$
U_r=\frac1m\sum_{d\mid g}\varphi(d)\Bigl[
\sum_{s=0}^{g/d-1}F_s(x,y)\,
\mathbf1_{\{ds+\binom d2xy\equiv r\;(\mathrm{mod}\ g)\}}\Bigr],
\qquad x=a/d,\quad y=b/d .
$$

At $a=b=2$ the six marked words give $F_0,F_1=4,2$, while the two cyclic orbits give $U_0,U_1=1,1$. The calibrated two-state sum port succeeds with certainty at positive phase and fails at negative phase. Uniformly preparing marked words and then forgetting the mark gives success $2/3$. Preparing the two cyclic orbits uniformly gives $1/2$. Both protocols randomize the preparation classically and interfere within each prepared path. The change of measure changes the outcome while preserving the transport of every individual route.

<a id="mirror-arc-eight-pulse-signature-word-depth"></a>

**Can one fixed finite order of integration distinguish increasingly long loop histories?** `MODEL / ARGUED` Start at a marked whole-loop seam in the [ambient coordinate signature of the native eight-edge loops](#mirror-arc-eight-pulse-fourth-signature-order). Put $U=S(A)-1,\ V=S(B)-1$, whose lowest homogeneous terms are linearly independent degree-two tensors $X,Y$. For two distinct words, let $k$ be the smallest length of a pattern whose number of occurrences as an ordered subsequence differs, allowing intervening letters to be skipped. The first level of coordinate iterated integrals that separates the paths is **exactly $2k$**.

Each letter contributes a signature factor $1+U$ or $1+V$. In the chronological product the coefficient of the ordered $U,V$ product for a pattern is its subsequence count. All patterns shorter than $k$ cancel, while patterns longer than $k$ start at level $2k+2$ or higher. At level $2k$ each length-$k$ pattern contributes a distinct tensor word in $X,Y$. Taking tensor products of the two dual basis functionals on $\operatorname{span}(X,Y)$ extracts each coefficient separately, so a nonzero difference survives. If both words have length at most $m$, some $k\le m$ suffices, since the longer full word is already a test pattern. The first $2m$ levels thus identify a marked finite history in this two-loop family.

No fixed order independent of length suffices. Start with $u_0=A,\ v_0=B$ and put $u_{n+1}=u_nv_n,\ v_{n+1}=v_nu_n$. The first pair differs at level two and the next gives $XY-YX$ at level four. Each subsequent difference takes the commutator of the leading difference with the common level-two term $2^{n-1}(X+Y)$, adding exactly two levels. To see nonvanishing, change to independent letters $X,T=X+Y$. The first commutator is $XT-TX$. Under repeated commutation with $T$ the coefficient of the word $XT^j$ stays nonzero. The length-$2^n$ pair therefore first separates at level $2(n+1)$.

For $n\ge1$ the original $u_n,v_n$ are themselves cyclic rotations. To obtain different oriented cyclic histories as well, append the same marker $AB^K A^K B$ to both, with $K=2^n+2$. The internal transition from $K$ consecutive $B$ letters to $K$ consecutive $A$ letters occurs only once around the circle. Any oriented cyclic match would have to align it, and then would have to match the two different original words. Appending a common suffix multiplies the signature difference on the right by a series with constant term one, preserving its first unequal level. The low-order agreement here is measured from corresponding marked seams.

<a id="mirror-arc-eight-pulse-area-count-classification"></a>

**Can the actual arcs reveal the turn count without knowing the orientation of the ambient frame?** `MODEL / ARGUED` In the [four-dimensional embedding of the two spherical loops](#mirror-arc-eight-pulse-fourth-signature-order), concatenate $m>0$ loops, $a$ of them of type $A$. The edge count supplies the depth $m$. Write the second-level area tensor of the closed path, divided by the common factor $F$, as a skew matrix $W$. Each loop is closed, so the contributions add with their multiplicities. The result is independent of the ordering and of the chosen whole-loop seam. Put $N=\sum_{i<j}W_{ij}^2$ and let $P=W_{01}W_{23}-W_{02}W_{13}+W_{03}W_{12}$ be its Pfaffian. Substitution of the six area coordinates gives

$$
N=1920a^2-1472ma+2112m^2,\qquad P=96m(13a-4m).
$$

An orientation-preserving orthogonal transformation preserves $P$. With known handedness, this scalar gives $a=(P/(96m)+4m)/13$ and hence the turn count $2m-a$. If the frame may also be reflected, $P$ can change sign while $N,|P|$ remain invariant. Two distinct counts $a,a'$ with equal $N$ must satisfy $a+a'=23m/30$. Equal $|P|$ instead requires $a+a'=8m/13$. For $m>0$ both cannot hold at once. The two scalars therefore identify every count even under an arbitrary change of orthonormal frame. At $m=63$ the first right-hand side is nonintegral, so the squared area norm alone suffices. The readout uses the whole path on the three-sphere embedded in Euclidean four-space, with a consistent frame along that path.

For fixed positive length $m$, subtraction factors as $N_m(a)-N_m(a')=64(a-a')[30(a+a')-23m]$. Distinct counts have equal squared norms precisely if $a+a'=23m/30$. A collision therefore occurs precisely at $m=30k$ for a positive integer $k$. The complete list of unordered collision pairs is $\{a,23k-a\}$ for integers $0\le a<23k/2$, and both entries lie in $[0,m]$.

<a id="mirror-arc-eight-pulse-frozen-transport"></a>

Use the integer coordinates of the [eight-edge loops](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word). The base $p=(-2,4,4,0)$ is given in units of one sixth. Each valid edge comes from the specified bilateral gate, with squared endpoint norms $36$ and adjacent dot product $24$. Each normalized signed spin factor acts on the left in chronological order. The last-to-first join contributes to the cyclic right-turn count, and the empty walk has count zero.

::: {.theorem #thm-ou-eight-loop-native-word title="Arbitrary concatenations of the two native eight-edge loops" lean="D5/S3/Geometry/UnitQuaternions/NativeEightLoopTransport.word_correctness"}
For every finite Boolean word $w$, replace its false and true letters by the prescribed loops $A,B$, respectively. The resulting edge list is a native walk from $p$ back to $p$ with $8|w|$ edges, signed transport $H^{|w|}$ and cyclic right-turn count $|w|+\#\{i:w_i=\mathrm{true}\}$, where $H=(137,51,13,-31)/150$.
:::

::: proof
Check the eight edges and the signed product for each of $A$ and $B$. Both blocks run from $p$ to $p$ and have product $H$. They share their first and last edges, so the turn entering an appended block agrees with the initial turn in its cyclic count. Induction on word length adds eight edges and one factor of $H$ per block. The count increases by one for $A$ and two for $B$. The empty word has product $1$ and count zero. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-ou-eight-loop-transport-counterexample title="Equal edge counts and signed transport with different cyclic right-turn counts" lean="D5/S3/Geometry/UnitQuaternions/NativeEightLoopTransport.result"}
There exist two closed native walks at the same signed base vertex with equal edge counts and equal signed transport but different cyclic right-turn counts.
:::

::: proof
Apply the preceding theorem to the one-letter words $[\mathrm{false}]$ and $[\mathrm{true}]$. Both native loops have the same base vertex, eight edges and signed transport $H$. Their cyclic right-turn counts are $1$ and $2$, so the edge count and signed transport together cannot determine that count. The full proof is checked by the Lean kernel.
:::

The one-letter words give eight-edge witnesses with one and two turns. Converting edge count to a clock duration in the constant-speed arc model or assigning coherent amplitudes to paths requires additional timing and readout rules.

<a id="mirror-arc-eight-pulse-angle-clock"></a>

**Does an additional right turn necessarily delay a spherical clock?** `MODEL / ARGUED` Follow the [two native eight-edge loops](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word) at unit speed on each short arc of the round unit sphere. Every edge has length $\theta=\arccos(2/3)$. At each join, including the closing seam, dwell for $f(\alpha)\ge0$, where $\alpha$ is the angle from the incoming to the outgoing forward tangent. Three successive integer vertices $x,y,z$ have norm $6$ and adjacent dot product $24$. Projecting the directions onto the tangent space at $y$ and normalizing gives $\cos\alpha=(16-x\cdot z)/20$. In traversal order, the values of $5\cos\alpha$ are $(-3,-2,4,0,-2,3,1,-4)$ for loop $A$ and $(-3,4,-2,0,4,0,1,-4)$ for loop $B$.

Cancel the common entries. The remaining cosines are $-2/5,3/5$ in $A$ and $0,4/5$ in $B$. Write $\alpha_c=\arccos c$. The total time difference is

$$
T_A-T_B=f(\alpha_{-2/5})-f(\alpha_0)+f(\alpha_{3/5})-f(\alpha_{4/5}).
$$

A constant dwell yields equal arrival times. For any nondecreasing angular dwell both differences are nonnegative. The arrivals coincide precisely when $f$ is constant on each of $[\alpha_0,\alpha_{-2/5}]$ and $[\alpha_{4/5},\alpha_{3/5}]$. For $f(\alpha)=\alpha$, loop $A$, with one right turn, takes about $0.695311$ time units longer than loop $B$, with two right turns. A detector that charges $\tau>0$ only at an exact right turn instead makes $B$ take $\tau$ longer. These two calibrated instruments give opposite arrival orders. Both letters share their first and last edges, so dwell and flight times add letter by letter in every concatenation of complete loops.

<a id="mirror-arc-eight-pulse-reflected-clock"></a>

**Which observer slice makes the two different loops equivalent for an entire family of clocks?** `MODEL / ARGUED` Use the coordinates of the [eight-edge loops and angular clocks](#mirror-arc-eight-pulse-angle-clock). Set $u=(1,0,1,0)$ and let $J(x_0,x_1,x_2,x_3)=(-x_2,x_1,-x_0,x_3)$ reflect in the hyperplane perpendicular to $u$. The loops coincide pointwise on their shared first edge and final three edges. On their differing middle four edges, reflect the five vertices of $A$ and reverse their order. These are precisely the corresponding vertices of $B$. For instance $J(-4,4,0,-2)=(0,4,4,-2)$ exchanges the two joins. An orthogonal reflection carries each short great-circle arc to the short arc between the reflected endpoints. With arclength measured from the beginning of the middle segment, $B(s)=J A(4\theta-s)$ there.

Sample each forward arc by arclength. For any continuous positive clock rate $g(q)$ satisfying $g(Jq)=g(q)$, the readings $\int g(q)\,ds$ coincide. This includes every clock depending on the full three-dimensional projection $\Pi_{u^\perp}q$. For an instrument on projective rays one may also require $g(-q)=g(q)$. Reflection and reversal preserve occupation time in this slice. A time-ordered record of intermediate positions can still distinguish the loops.

For a signed one-dimensional reader there is a converse. On a single edge $\int q\,ds=\tan(\theta/2)(x+y)/6$ with integer endpoints $x,y$. Summing both integer endpoints of each of the eight edges gives a difference of $(32,0,32,0)$ between the loops. The resulting first moment on $A$ minus that on $B$ is $\tfrac{16}{3}\tan(\theta/2)u$. For fixed $n\ne0$, every continuous positive clock of the form $g(q)=h(n\cdot q)$ therefore agrees on the two loops precisely when $n\cdot u=0$. When the pairing is nonzero, $h(t)=1+\varepsilon t$ with $0<\varepsilon<1/\|n\|$ detects a difference. This specifies both the spatial information retained by the observer and the time sampling.

<a id="mirror-arc-eight-pulse-quadratic-clock"></a>

**Which directions give equal times for a rational ray clock?** `MODEL / ARGUED` On the [two loops with reflected middle segments](#mirror-arc-eight-pulse-reflected-clock), let a clock accumulate $1+(n\cdot q)^2$ per unit arclength for nonzero $n$. Antipodal representatives $q,-q$ give the same rate. The scale of $n$ can be calibrated separately, since equality depends only on $[n]$. Put $M=\int_Aqq^\top ds-\int_Bqq^\top ds$, $s=\sin\theta$, and $d=n_0-n_2$. The clock difference is

$$
n^\top M n=\frac{n_0+n_2}{15}
\big[(4d+2n_1-14n_3)\theta+(-16d+27n_1-19n_3)s\big].
$$

For integer edge endpoints $x,y$ the unit midpoint $m=(x+y)/\sqrt{120}$ and forward direction $v=(y-x)/\sqrt{24}$ are orthogonal. Measured from the midpoint, $q=m\cos t+v\sin t$. Symmetric integration along an edge gives coefficients $(\theta+s)/2,(\theta-s)/2$ for $mm^\top,vv^\top$; the cross term integrates to zero. Summing over the edges gives the displayed factorization. For $n=e_0$ the time difference is $4(\theta-4s)/15$. For $n=e_2$ it has the opposite value, approximately $+0.570761$.

The two displayed linear factors give the real equal-time hyperplanes. For rational directions the second factor obeys an arithmetic restriction. The number $e^{i\theta}=(2+i\sqrt5)/3$ is algebraic and $\theta\ne0$, so the Hermite–Lindemann theorem makes $\theta$ transcendental while $s=\sqrt5/3$ is nonzero and algebraic. Thus both rational coefficients in the second factor have to vanish. The rational equal-time directions are exactly $n_0+n_2=0$, or $7(n_0-n_2)=17n_3$ and $7n_1=15n_3$ together. For instance $(17,15,0,7)$ lies outside the reflection hyperplane yet gives equal quadratic readings.

<a id="mirror-arc-eight-pulse-even-clock"></a>

**How high an order is needed to test equality for all even clocks on one rational projection?** `MODEL / ARGUED` Fix a nonzero rational direction $n$. In the reflection hyperplane of the [quadratic clock](#mirror-arc-eight-pulse-quadratic-clock), reflection and reversal give equal arclength integrals for all positive continuous even responses $h(n\cdot q)$. Along the normal $u=(1,0,1,0)$ the same conclusion holds because reflection changes only the sign of the projection. To test other directions, first measure $1+(n\cdot q)^2$. If this agrees and $n_0+n_2\ne0$, the rational constraints give $n=a(1,0,1,0)+b(17,30,-17,14)$ with $a,b\in\mathbb Q$.

On this plane measure $1+(n\cdot q)^4$. Write its $A-B$ difference as $U\theta+V\sin\theta$, with $s=\sin\theta,c=\cos\theta=2/3$. Each edge is $m\cos t+v\sin t$ in the orthonormal midpoint and difference directions for $-\theta/2\le t\le\theta/2$. The integrals of the three even terms $\cos^4t,\cos^2t\sin^2t,\sin^4t$ are $(3\theta+(4+c)s)/8,(\theta-cs)/8,(3\theta+(c-4)s)/8$, respectively. Substituting the integer vertices of the two loops and using the middle reflection to make the contrast odd in $a$ gives

$$
\binom UV=ab\begin{pmatrix}228/5&-74628/5\\-136/15&60312/5\end{pmatrix}\binom{a^2}{b^2}.
$$

The matrix has determinant $414720$. As $\theta/\sin\theta$ is transcendental, equal readings require both rational coefficients to vanish, so $ab=0$. Thus for a rational projection every positive continuous even clock agrees precisely when $n\perp u$ or $n\parallel u$. Comparing the quadratic and quartic clocks decides this question. These clocks integrate along the arcs with their oriented seams available for other measurements.

<a id="mirror-arc-eight-pulse-hopf-clock"></a>

**Can a reader distinguish the loops without leaving their common observer slice?** `MODEL / ARGUED` The clock protocol supplies the common round-arclength baseline $8\theta$. On the slice it records the ordered coordinates $q_1,q_3$. The [reflection slice](#mirror-arc-eight-pulse-reflected-clock) retains both $q_1$ and $q_3$. Use the clock increment $ds+\varepsilon(q_1\,dq_3-q_3\,dq_1)$ with $|\varepsilon|<1$. On the unit sphere the absolute value of the directional term is at most $ds$, so the rate is positive at every nonzero forward speed and is invariant under $(q,dq)\mapsto(-q,-dq)$. On an edge from $x/6$ to $y/6$ the directional integral equals $(x_1y_3-x_3y_1)C$ for $C=\theta/(36\sin\theta)$. The integer sums on $A,B$ are $-28,12$, giving $T_A-T_B=-40\varepsilon C$, which distinguishes the routes for every nonzero $\varepsilon$. Occupation and direction-sensitive clocks thus read different information from the same slice.

For the six full contact components fix the Hamilton basis $(1,i,j,k)$ with $ij=k$ and write the ordered unit-quaternion path as $q=(q_0,q_1,q_2,q_3)$. All six forms are invariant under simultaneous sign reversal, so a full framed projective path lifted continuously up to overall sign suffices. For a unit imaginary axis $n$ use the right contact form $\langle qn,dq\rangle$ or the left form $\langle nq,dq\rangle$. Each serves as a connection for the corresponding Hopf circle action. The three integrals for axes $i,j,k$ on the right are $C(-16,0,24)$ on $A$ and $C(-32,40,16)$ on $B$. On the left they are $C(24,56,24)$ and $C(32,16,8)$. For example the right $i$ component is $q_0dq_1-q_1dq_0-q_2dq_3+q_3dq_2$. The combination accessible on the common slice is $(\alpha_{R,j}-\alpha_{L,j})/2=q_1dq_3-q_3dq_1$, where $R,L$ label the contact forms and the round arclength $ds$ is supplied by the preceding clock law. The right and left directional contrasts are $8C(2,-5,1)\cdot n$ and $8C(-1,5,2)\cdot n$, respectively. These integrals use the specified circle connections or enter as corrections to a forward clock. The [frozen signed spin transport](#mirror-arc-eight-pulse-frozen-transport) is the chronological product of normalized half-angle factors and equals $H=(137,51,13,-31)/150$ on both loops. The chosen connection integrals distinguish them by the differences above.

<a id="mirror-arc-eight-pulse-rational-hopf-axes"></a>

**Can a rational observer tune away the difference between the two Hopf readings?** `MODEL / ARGUED` For the [right Hopf connection](#mirror-arc-eight-pulse-hopf-clock) the signed difference of integrals is $8C(2,-5,1)\cdot n$, with $C>0$ as above. The axes with zero difference form a great circle on the real unit sphere. The projective direction $[1:0:-2]$ belongs to its plane and requires division by $\sqrt5$ to acquire unit length. Suppose the instrument instead specifies the unit vector by rational coordinates. Write $n=(x,y,z)/d$ in primitive integers, $d>0$. A zero reading gives $z=5y-2x$ and hence $d^2=5(x-2y)^2+6y^2$. Reduction modulo $3$ forces both $d$ and $x-2y$ to be multiples of $3$. Reduction modulo $9$ then forces $3\mid y$. All four integers have a common factor, a contradiction. The difference vector for the left connection is a signed permutation of the right one, giving the same conclusion.

At denominator at most $D$, the absolute unwrapped difference is therefore at least $8C/D$. Equality occurs for infinitely many choices of $D$. Set $n=(a,0,1-2a)/d$. Its unit-length equation is $(5a-2)^2-5d^2=-1$. Start with $(5a-2,d)=(-2,1)$ and multiply repeatedly by the norm-one unit $161+72\sqrt5$, which preserves $5a-2\equiv3\bmod 5$. The first axes are $(0,0,1)$, $(8,0,-15)/17$ and $(2448,0,-4895)/5473$. Each numerator pairs to $1$ with $(2,-5,1)$. The instrument can approach a zero signal as denominator grows, with a computable lower bound at each finite height. These readings concern the chosen connection on the two eight-edge loops.

<a id="mirror-arc-eight-pulse-hopf-winding-count"></a>

**How many two-right-turn loops can a phase meter count modulo one turn?** `MODEL / ARGUED` Fix the total depth $m$ and calibrate the meter on $m$ copies of $A$. By the [rational-axis calculation](#mirror-arc-eight-pulse-rational-hopf-axes), each replacement of $A$ by $B$ adds the same signed increment in turns, of magnitude $\beta=|(2,-5,1)\cdot n|\,\theta/(3\sqrt5\,\pi)$. If $\theta/\pi$ were rational, $e^{i\theta}$ would be a root of unity and its sum with its conjugate, $4/3$, would be an algebraic integer. If $\theta/\pi$ were algebraic irrational, the Gelfond–Schneider theorem applied to the principal value of $(-1)^{\theta/\pi}$ would contradict the algebraicity of $e^{i\theta}=(2+i\sqrt5)/3$. Thus $\beta$ is transcendental for every rational unit axis. The exact phase determines the count of $B$ blocks. Additivity of the connection integral makes this reading invariant under permutations of the blocks.

The six-bit gate at $L=3$ can assign one address to each of the $64$ possible counts at $m=63$. Their closest separation in turns is $\min_{1\le k\le63}\|k\beta\|_{\mathbb R/\mathbb Z}$. The gaps around the circle add to one, so the minimum is at most $1/64$. A real axis attains $\beta=1/64$ because its absolute dot product ranges over $[0,\sqrt{30}]$. Rational unit axes are dense and approach the same supremum. Equality would require equal spacing throughout and hence a rational $\beta$.

`CERT` For rational unit axes of reduced denominator at most $64$, enumeration gives $6\,822$ oriented axes and $1\,673$ distinct absolute dot products. Interval arithmetic comparing all $63$ differences gives an optimal separation of $0.01556784366126434$ turns, rounded. Two witnesses are $(-19,8,4)/21$ and $(-37,-10,-50)/63$, with closest counts differing by $7$ and $21$, respectively. A circular measurement error strictly below half the minimum separation allows nearest-neighbor recovery of the count. [Finite enumeration and replay certificate](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394008163)

<a id="mirror-arc-qomega-native-loop-phase-tag"></a>

**Can an eight-slot phase meter distinguish the actual one-right-turn and two-right-turn loops?** `MODEL / ARGUED / CERT` The [frozen eight-edge loops](#mirror-arc-eight-pulse-frozen-transport) have the same signed endpoint, edge count and specified discrete transport. Choose the $k$ axis of the [right Hopf connection](#mirror-arc-eight-pulse-hopf-clock). Feed its two line integrals to the meter as azimuth offsets $\chi_A,\chi_B$, so $\delta=\chi_A-\chi_B=8\theta/(36\sin\theta)$ with $\theta=\arccos(2/3)$. This explicitly couples the connection to a phase gate. Use the rational-arc calibration $0<\nu<1$, $c=(1-\nu^2)/(1+\nu^2)$ and $R=2\nu/(1+\nu^2)$, so $c^2+R^2=1$. By [@thm-ou-ch03-imported-rh], the nontrivial zeros are $1/2\pm i\gamma$. At fixed $x>1$ choose a positive ordinate up to $Y$ uniformly with multiplicity from the $N(Y)>0$ available, then choose either sign with equal probability. Conditional on this single draw, prepare three identical factors at the common azimuth $\phi+\chi$, with $\phi=\pm\gamma\log x$, and discard the draw label. Each conditional factor has diagonal entries $a=(1+c^2)/2,\ d=1-a$ and off-diagonal entries $b e^{\pm i(\phi+\chi)}$ for $b=cR/2$. Its trace is one and its determinant is $ad-b^2=(1-c^4-c^2R^2)/4=(1-c^2)/4>0$. Any meter invariant under a common rotation gives identical route probabilities in every finite window. With an azimuth reference, an entry between addresses of weight difference $k$ acquires the difference factor $M_k(e^{ik\chi_A}-e^{ik\chi_B})$, where $M_k=\mathbb E\cos(k\phi)$. On this interior arc, the complete output states coincide exactly when $M_k\sin(k\delta/2)=0$ for all $k=1,2,3$.

Use equal route priors and let $P$ be the optimal success probability over all joint binary measurements with a calibrated azimuth reference. For a fixed prime $p$ and $x=p^{1/3}$, Landau's formula leaves only the third harmonic after normalization by $N(Y)/Y$. It acts on the pair $000,111$. The two eigenvalues of this Hermitian block are plus and minus the magnitude of its off-diagonal entry. Thus

$$
\lim_{Y\to\infty}\frac{N(Y)}{Y}\big(P-\tfrac12\big)
=\frac{b^3\log p}{2\pi\sqrt p}\,|\sin(3\delta/2)|.
$$

At $x=p^{1/2}$ the surviving second harmonic links $000$ to the symmetric weight-two state and $111$ to the symmetric weight-one state. The two blocks give the coefficient $\sqrt3\,b^2\log p\,|\sin\delta|/(2\pi\sqrt p)$. For $x=p^{1/k}$ with integer $k>3$ the normalized limit is zero. With $\nu=1/2$, hence $c=3/5$, $R=4/5$, and $p=2$ and the first $100\,000$ positive ordinates and their conjugates, the optimal full-meter success at the cube-root base is about $0.5002970710$. Reading only the $000,111$ coherence gives about $0.5002966438$. The interval evaluation assigns a radius of $3\cdot10^{-9}$ to each input ordinate. [Full difference matrix and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7394540935)
