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

[Executable calculation](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/coherent_return.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-register-bank"></a>

**How many signs from paired zeta zeros recover the orthogonal-turn count in concatenations with the same endpoint rotor?** `MODEL / ARGUED` Fix $m=63$ rounds of the [two eight-edge loops with the prime register](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor). Let $a$ count uses of the one-turn loop $A$ and $63-a$ the uses of the two-turn loop $B$. Every route returns to the same starting point with rotor $H^{63}$. The auxiliary register is $N_a=2^a3^{63-a}$, and the total turn count is $126-a$. There are $64$ possible count labels for the full history, with $\binom{63}{a}$ orderings at a given label. Assume a port can compare the log phase of the actual register with that of a known reference $N_r$ and deliver six binary signs to the receiver.

Use the book's [frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Subtract the reference phase from the actual register phase and then add $\gamma\log5$, yielding $\gamma(\log N_a-\log N_r+\log5)$. Set $x_k=5(2/3)^k$, $k=a-r$. Define $K_Y(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma\log x_k)$, counting positive ordinates with multiplicity. Conjugate pairing gives the real part and RH supplies the factor from real part one half. The fixed-base Landau formula yields

$$
\lim_{Y\to\infty}K_Y(k)=\frac{\log5}{2\pi\sqrt5}\,\mathbf1_{\{k=0\}}.
$$

For $k\ne0$, the valuations of $x_k$ at $2$ and $3$ have opposite signs, so neither $x_k$ nor its reciprocal is an integer. If $x_k<1$, evenness of cosine allows the formula to be used at $1/x_k>1$. At $k=0$ the resonant base is $5$. [Gonek, fixed-base Landau formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

For each bit $j=0,\ldots,5$, weight reference $r$ by $s_j(r)=(-1)^{\lfloor r/2^j\rfloor}$ and read the sign of $D_j(a)=\sum_{r=0}^{63}s_j(r)K_Y(a-r)$. Its limit is $s_j(a)\log5/(2\pi\sqrt5)$, so the six signs give the six bits of $a$. A protocol guaranteed to distinguish $64$ possible counts from a delivered binary record needs at least six bits. This counts the delivered bits. Computing them uses multiple references and ordinates. Reading only the common boundary rotor gives one value across all orderings and counts.

`CERT / NUM` Set $Y$ equal to the hundred-thousandth positive ordinate in Odlyzko's table. Enclose every input in a ball of radius $3\cdot10^{-9}$ and use the last row's ball in the denominator. At $128$-bit precision, evaluate the kernels for the $127$ differences $k$ and combine them into $64\times6$ reports. All $s_j(a)D_j(a)$ lie in $(0.07125,0.15423)$. Additional absolute error below $0.07125$ in each combined report therefore preserves the six signs for all $64$ counts at this table height. The calculation uses the stated zero table. Port preparation and measurement noise require a separate experimental specification. [Odlyzko's zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

[Executable calculation](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/register_bank.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)

<a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a>

**How many preparations suffice if the six spectral signs must be inferred from binary clicks?** `MODEL / ARGUED` For the [63-round register](#mirror-arc-eight-pulse-landau-register-bank), put $d=\log(2/3)$ and $z_\gamma=e^{-i\gamma d}$. All reference phases for bit $j$ can be combined in advance:

$$
P_j(z)=\sum_{r=0}^{63}s_j(r)z^r=(1-z^{2^j})\prod_{\ell\ne j,\ 0\le\ell<6}(1+z^{2^\ell}).
$$

The factorization sums independently over the six address bits. For each fresh preparation at the same count $a$, sample a table row with probability $|P_j(z_\gamma)|/S_j$, where $S_j=\sum_\gamma|P_j(z_\gamma)|$. Skip zero-weight rows. Assume an ideal binary phase port can report $X\in\{-1,1\}$ with conditional mean $-\cos(\gamma(\log5+ad)+\arg P_j(z_\gamma))$. The unknown $ad$ is supplied by the register phase relative to $N_0$. Both the sampling probabilities and reference angles can be precomputed. Then $\mathbb E X=Y D_j(a)/S_j$, so the sign of the sample sum estimates the bit.

`CERT / NUM` Use the same hundred thousand tabulated zero ordinates, enclosing each input in a ball of radius $3\cdot10^{-9}$. Evaluate $|P_j|$ as the product of six absolute sine or cosine factors, including their factors of two. All six values of $S_j/100000$ lie in $(2.66,3.84)$. For each $j$ obtain a conservative positive lower bound $\mu_j$ on $s_j(a)YD_j(a)/S_j$ over the $64$ counts. Given independent shots for each bit, fixed route count and ideal calibration, the probability of a wrong sign in $n_j$ trials, counting ties as failures, is at most $\exp(-n_j\mu_j^2/2)$. From least to most significant bit, take $n_j=31937,33096,29605,38940,42046,27270$. Each bound is below $1/600$, so all six signs are correct with probability above $99\%$ by the union bound. In total $202894$ preparations suffice for this protocol. Phase synthesis, frequency selection and repeated preparation of the same route are implementation requirements.

[Executable calculation](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/quadrature_samples.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)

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

[Executable calculation](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/detuned_quadrature.py) · [Input table, SHA-256 and commands](https://github.com/the-omega-institute/trureturing-books/blob/bae4a910719dfd4b069fee1d469f97b9b2a8d892/books/omega-unification/replay/route-readout-certificates/README.md)
