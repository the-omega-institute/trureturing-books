# Mixed prime-power windows and their resolution

The two atomic strengths in the mixed square lead to tests for resolving a window and calibrating its finite differences.

<a id="reunion-readout-two-delay-prime-noncancellation"></a>

**Can the unshifted response cancel exactly at an interior prime-power crossing?** `ARGUED` For the shared, width-one law and nonparallel axes let $u=\log n$, $|v|=\log m$ in the [mixed square](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals), with $n=p^a$ and $m=q^b$ prime powers. Positive $s,t$ imply $u>|v|$, hence $n>m$. The two atom strengths are distinct. For $p=q$ this follows from the strict decrease of $\log p/\sqrt{p^a}$ in $a$. For distinct primes, equality would give $\alpha=\log p/\log q=\sqrt{p^a/q^b}$. The logarithm ratio is irrational by unique prime factorization. The square root would make it algebraic, so the Gelfond–Schneider theorem would make $q^\alpha$ transcendental, whereas $q^\alpha=p$. Thus the signed population limit $J(u)-J(v)$ is nonzero at every such crossing. [Schneider, *Transzendenz von Potenzen*](https://doi.org/10.1515/crll.1935.172.65)

With $n=2^{a+1}$ and $m=2^a$ the limit equals $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$, which tends to zero. A bounded catalogue has a positive minimum separation, which can be bounded by refining logarithm and square-root intervals. The four-corner measurement also incurs finite-step and probability-estimation errors.

**Which pairs should we compare when we keep the prime-power amplitudes?** `MODEL / CERT` Classical RH places the nontrivial zeta zeros at $1/2+i\gamma$. Use the first two positive ordinates $\gamma_1,\gamma_2$. At each address $n=p^k\le13$ take the exact amplitude $a_n=\log p/\sqrt n$ from the isolated prime-power coefficient. Prepare $u_n=a_n\chi(n)^f e^{i(\phi+\gamma_j\log n)}$, where $\chi$ is the quadratic character modulo $19$, $f=0$ for the zeta coefficients and $f=1$ for the character coefficients. Both families use the same zeta clock, and each preparation shares one arbitrary phase origin $\phi$ across addresses. [Frozen classical RH](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [First two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Triangular window](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)

For each labeled pair $m<n$, add the inputs coherently in two labeled settings and record the total powers $|u_m+u_n|^2$ and $|u_m+i u_n|^2$. The interference terms have gain $2a_ma_n$, so equalizing amplitudes would rescale the error allowance differently for each pair. Here each honest raw power has absolute error at most $\epsilon$. Each fit may ignore every comparison involving one base prime or any of its powers, and the two fits may choose different primes.

After deleting the primes chosen by both fits, compare the two candidate labels on the surviving readings. Half their largest absolute difference is the error needed to make the fits agree. Over all available pairs, deleting $3$ and $7$ leaves the two zeta heights with their largest half-difference at $(11,13)$, in the second setting. Its value $R$ lies between $0.547934$ and $0.547935$. The unique shortest list guaranteeing a half-difference of at least $R$ for every allowed deletion and pair of labels is $(2,5),(2,7),(3,5),(3,7),(11,13)$. The four labels are distinguishable for $\epsilon<R$, and at $R$ two fits can share a report.

With only three comparisons, $(2,7),(3,5),(11,13)$ attains the prime-only optimum, about $0.154259$. Replacing $(3,5)$ by $(3,9)$ attains the optimum allowing prime powers, about $0.248862$. Deleting $2$ and $11$ leaves only the middle comparison in each list. Using $9$ changes both the phase difference and the amplitude in that comparison. [Half-differences and exhaustive interval check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364496604)

<a id="reunion-readout-two-delay-neighbor-prime-resolution"></a>

**How close can two known prime-power locations be when only a finite zero catalogue is measured?** `ARGUED` Use the four-corner reading $B_h$ with $K=\sin^2\beta>0$, a common signed zero on both legs, and width-one pair weights $2/(1+\gamma^2)$. Keep a fixed prefix ending at height $H$, having mass $Z_H$ and normalized cosine mean $M_H$. Calibrate both $Z_H$ and the center difference $M_H(u)-M_H(v)$ from the same catalogue. Let $u=s+t$, $v=s-t>h>0$ and $u-v>h$, so that all four physical delays stay positive. Define
$$
 W_h(y)=\sinh\big((h-|y|)_+\big),\qquad
 I_h(x)=\int_{-h}^h W_h(y)\left(2\cosh((x+y)/2)-\frac{e^{-(x+y)/2}}{1-e^{-2(x+y)}}\right)\,dy.
$$
The corrected reading is
$$
 T_H(u,v)=
 \frac{Z_H\{4B_h/K-2(\cosh h-1)(M_H(u)-M_H(v))\}+I_h(u)-I_h(v)}{\sinh h}.
$$
The [@thm-ou-ch03-imported-rh] places every nontrivial zeta zero on the critical line. Including all signed ordinates with multiplicity, integrating the explicit formula against $W_h$ gives $T_\infty=\sum_{m\ge2}a_m[W_h(\log m-u)-W_h(\log m-v)]/\sinh h$ with $a_m=\Lambda(m)/\sqrt m$. Thus the archimedean background is removed at finite width. A bound $U_H\ge Z-Z_H$ on the unobserved mass gives
$$
 |T_H-T_\infty|\le\frac{4(1+\cosh h)U_H}{\sinh h}.
$$
Indeed each unnormalized omitted cosine sum is bounded by $U_H$, and the weights $1,-2\cosh h,1$ occur at each of the two diagonal centers. Using unnormalized sums avoids any assumption about the average phase of missing ordinates. [Calibrated mixed square](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals) · [Finite-width explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Choose the reference band $[v-h,v+h]$ free of prime powers in log coordinates. Center two measurements at $x_1=\log n_1$, $x_2=\log n_2$, distance $d>0$ apart, and require the union of their bands to contain only those two candidate locations. Their full responses are $a_1+\rho a_2,\rho a_1+a_2$, where $a_i=a_{n_i}$ and $\rho=W_h(d)/\sinh h$. The inverse has maximum row sum $1/(1-\rho)$. If each raw Bell probability has absolute error at most $\epsilon$, four probabilities per corner and four corners give an additional error at most $64Z_H\epsilon/(K\sinh h)$ per corrected reading. Hence each inferred strength has error at most
$$
 E=\frac{4(1+\cosh h)U_H+64Z_H\epsilon/K}{\sinh h\,(1-\rho)}
$$
with exactly calibrated delays, center differences and background integrals. Add any independently bounded errors in the two corrected readings before applying the inverse row sum. To distinguish zero from a strength at least $a_{\min}$ at a known site, $2E<a_{\min}$ suffices. When $0<d<h$, the denominator is $\sinh h-\sinh(h-d)$, asymptotic to $d\cosh h$ as $d\downarrow0$ at fixed $h$. This quantifies the loss of precision for overlapping bands.

<a id="reunion-readout-two-delay-primes-thirty-one-thirty-two"></a>

**Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?** `CERT` Use the [two-window estimator](#reunion-readout-two-delay-neighbor-prime-resolution) with perpendicular axes, reference $v=0.5$, half-width $h=0.05$, measurement centers $x_1=\log31$, $x_2=\log32$, and absolute error at most $10^{-5}$ in each raw Bell probability. The windows overlap because $\log(32/31)<h$. The neighboring prime powers outside their union are $29$ and $37$, and the reference band is empty. Here $0.36489<\rho<0.36490$, so each window includes over one third of the other atom's strength. By [@thm-ou-ch03-imported-rh], every nontrivial zeta zero has real part 1/2. The explicit-formula and tail comparison uses the actual signed ordinates counted with multiplicity, with numerical enclosures from the zero table and the separate total-mass bound. The two full-spectrum strengths are respectively $\log31/\sqrt{31}>0.61676$ and $\log2/\sqrt{32}>0.12253$.

| Retained positive ordinates, with their conjugates | Upper bound on omitted mass | Bound $E$ per inferred strength |
|---:|---:|---:|
| $10142$ | $0.000270596$ | $0.06911$ |
| $100000$ | $0.000048200$ | $0.01308$ |

Use the tabulated heights with radius $3\cdot10^{-9}$, sum their pair weights with outward rounding, and take $U_H=0.04614-\inf Z_H$. The last positive heights are approximately $9998.85$ and $74920.83$. To check the direct finite-catalogue prediction, put $C_H(x)=2\sum_{\gamma>0}^{H}w_\gamma(\cos(h\gamma)-\cosh h)\cos(x\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. At each center evaluate $(C_H(x)-C_H(v)+I_h(x)-I_h(v))/\sinh h$ and invert the two-by-two matrix. Bound each background integral by dividing $[-h,h]$ into 512 equal closed cells, enclosing its integrand on each and summing the cell widths times these enclosures. For the $100000$-pair prefix the resulting zero-noise strengths lie in $(0.61462,0.61868)$ and $(0.12051,0.12459)$. For measured $B_i$ use the matrix $A$ with diagonal entries one and off-diagonal entries $\rho$. Calibrate its inverted additive offset by taking the midpoint of each component of $A^{-1}(I_h(x_i)-I_h(v)-2(\cosh h-1)(F_i-F_v))_i/\sinh h$, where $F_i=\sum_{0<\gamma\le H}w_\gamma\cos(x_i\gamma)$ and $F_v$ uses $v$. The same 512-cell interval calculation gives radius below $0.002034$ per component. For the measured part use the midpoint of $Z_H$ in $4Z_H A^{-1}(B_i)_i/\sinh h$. Its resulting calibration error is below $4.4\cdot10^{-9}$, since $|B_i|\le4+16\epsilon$. Together with $E$, total uncertainty is below $0.0152$. Within this calibrated two-site response model, a threshold of $0.061$ separates an empty site from either stated strength. [Odlyzko's zero table and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Complete Poisson mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="reunion-readout-four-head-prime-shares"></a>

**Can a shared window mean calibrate the weights of four detector heads?** `MODEL` The four heads share a geometric calibration and split their weights between two primes. The geometric reference window keeps its original weight. For a separate test at $3^2$, use two copies of $K_w(u)=(1-(u/w)^2)^6$ for $|u|<w$, extended by zero. Center them at $\log 9$ and $\log 9+w/4$ with $w=1/16$. For the measure $\mu=\sum_{n\ge2}\Lambda(n)n^{-1/2}\delta_{\log n}$, their difference isolates one atom and gives $R=(\log 3/3)[1-(15/16)^6]$. The critical-line theorem [@thm-ou-ch03-imported-rh] puts the nontrivial-zero terms of the explicit formula in Fourier form, with multiplicities. The prime side also gives the isolated atom directly. Let head $j$ assign prime $3$ the share $1/2+b_j/4096$, where $|b_j|\le1$ and $\sum_j b_j=0$. With $B=R/4096$, the head reports $x_j=R/2+Bb_j$ and the mean is fixed at $R/2$.

`ARGUED` The maximum-norm distance to a common reading is $D=(\max_j x_j-\min_j x_j)/2$. The mean alone allows every $D$ in $[0,B]$. Even one additional fixed linear summary leaves a nonzero invisible direction in the zero-sum share space. Suppose the instrument reports the sum $S$ of the six pairwise absolute differences. Sort the readings and call their successive gaps $g_1,g_2,g_3$. Then $S=6D+g_2$. An exact $S$ confines $D$ to $[S/8,\min(S/6,B)]$. Four readings symmetric about the mean realize every value in this interval.

With absolute error at most $B/64$ in the reported sum, the midpoint of the compatible interval achieves the sharp worst-case error $65B/512$. The interval is widest at report $6B-B/64$, which admits both $D=B$ and $D=191B/256$. Equal weights give $S=0$, so every allowed report distinguishes equal weighting from $D>B/192$. The report intervals can touch at equality. The experiment holds the geometric calibration fixed while the heads vary their shares on the same arithmetic window. Whether a common physical connection constrains those independent shares calls for a separate calibration. [Four-head window, sharp bounds, and attaining configurations](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7365912115)

<a id="reunion-readout-two-delay-common-reference-height"></a>

**Can a shared reference lower the required cutoff?** `ARGUED` Both [overlapping windows](#reunion-readout-two-delay-neighbor-prime-resolution) subtract the same reference $v$. Write the omitted spectral contributions at the two centers and at $v$ as $e_1,e_2,e_v$, each of magnitude at most $C=2(1+\cosh h)U_H/\sinh h$. The first reconstructed strength has tail error $(e_1-\rho e_2-(1-\rho)e_v)/(1-\rho^2)$, and the other interchanges the two centers. The sum of the three absolute numerator coefficients is two. Keeping the original allowance for the separately measured raw probabilities gives the sharper per-strength bound
$$
 E_{\rm ref}=\frac{4(1+\cosh h)U_H}{\sinh h(1-\rho^2)}
             +\frac{64Z_H\epsilon}{K\sinh h(1-\rho)}.
$$
The tail term gains a factor $1/(1+\rho)$ compared with treating both reference subtractions as separately variable.

`CERT` With the [settings for $31$ and $32$](#reunion-readout-two-delay-primes-thirty-one-thirty-two), take $U_H=0.04614-Z_H$. The displayed bound decreases strictly with $Z_H$. Substitution gives an affine function with negative slope. Using radius $3\cdot10^{-9}$ for each listed height, the bounds for the first $7877$ and $7878$ pairs lie respectively in $(0.06126878,0.06126880)$ and $(0.06126307,0.06126309)$. Half the smaller strength is $\log2/(2\sqrt{32})\in(0.06126613,0.06126614)$. Thus $7878$ pairs, ending at height approximately $8041.48509$, are the first prefix to satisfy this particular sufficient inequality with exact background and center calibration. The margin there is about $0.000003$. At $10142$ pairs the bound is below $0.050880$, allowing a further $0.01038$ of per-strength calibration error while staying below half the smaller strength. The underlying zero locations and the two mixed-square windows are identical in these comparisons.

## Unlabeled port readings from three pairs of prime clocks {#ou-three-clock-erased-ports}

**Three matched prime clocks with erased port labels.** `MODEL / ARGUED` Use the equal-time waist paths of Appendix G.12.1 with aligned endpoints and relative spin $g=(180-19i)/181$ in the oriented plane. Set the one-turn phase offset to zero by calibration. The critical-line theorem [@thm-ou-ch03-imported-rh] gives real part $1/2$ for every nontrivial zero. Draw $A,B$ independently and uniformly from the positive zero ordinates through $T$, counting multiplicity and allowing repeat draws. All six channels share $D=A-B$ and a phase origin within each exposure. For each $p=3,7,11$, multiply $D$ by $\log p$ in the reference channel and by $\log(2p)+J$ in the test channel. The test channel also carries the route's phase offset. All three test clocks share $J$, which may vary with the lag and the route. [Waist phase calibration](appendix-g-waist-spin-calibration.md#waist-coherent-address-fringes)

Keep the channel and analyzer labels. At each calibrated angle $b=0,\pi/8$, record the smaller complementary share $m_b$. Since $2(1-2m_b)^2-1=\cos(4\theta-4b)$, the two readings give the real and imaginary parts of $e^{4i\theta}$. Divide the test phase by the reference phase at the same prime. The common origin and the $\log p$ term cancel. With $h=g^4$, the ratio is $h^r e^{4iD(\log 2+J)}$, where $r=0,1$ denotes one or two turns. Project the complex ratio onto $(1-h)/|1-h|$ and subtract the two-turn mean score from the one-turn mean.

Write $L=\log T$, $a=1+\log(2\pi)$ and $C=(\log 2)^2/16$. Allow a rate error bounded by

$$
|J|\le \frac{3\pi |1-h|C}{16TL^2}
\left(1+\frac{2a+1/6}{L}\right).
$$

At zero clock error the gap is $|1-h|C/(L-a)^2+o(L^{-4})$ by the prime-power term at $x=16$ and the squared phase mean for independent draws. With clock error, the upper bound on linear loss matches the $L^{-2}$ and $L^{-3}$ terms of that gap. To bound the remainder, express $|D|$ as the integral over cuts between the two heights and bound the absolute projected slope by a trigonometric polynomial. Two frozen estimates supply these bounds. [Cumulative zero count](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [Uniform Landau bound](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

If every honest share has absolute error at most $0.001/L^4$, first clip each reading to its allowed interval and then project each reconstructed phase onto the unit disk. Even if a whole prime pair fails, take the median of the three matched scores in each exposure and use its population mean to distinguish the two paths. For these paths, $|1-h|=13680/32761$. With exact shares, the lower limit of the mean gap multiplied by $L^4$ exceeds $12|1-h|C$. Share errors on the two routes can reduce that scaled gap by at most $32\sqrt2\cdot0.001$, leaving a lower limit above $0.105$. [Error bound and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360793612)
