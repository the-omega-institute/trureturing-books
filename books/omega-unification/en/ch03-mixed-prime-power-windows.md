# Mixed prime-power windows and their resolution

The two atomic strengths in the mixed square lead to tests for resolving a window and calibrating its finite differences.

<a id="ou-fejer-haar-split-detunings"></a>

**Labeled Haar readings with independent fits (MODEL / ARGUED).** Use the calibrated endpoints of §2.3, $(3/5,0,4/5)$ and $(0,3/5,4/5)$, at azimuths $\phi=0$ and $\pi/2$. Count positive ordinates with multiplicity on $H/2<\gamma\le3H$. Let $K$ be $\operatorname{sinc}^{12}(x/12)$ normalized to have integral one, with $\operatorname{sinc}(x)=\sin x/x$ and value one at zero. Weight label $I$ by $W_I=\mathbf1_{HI}*K_{\sqrt H}$, where $K_b(x)=K(x/b)/b$, and normalize by its own total weight $Z_I=\sum_\gamma W_I(\gamma)$. Keep the readings of the two labels separate.

Let $g_2,g_3$ be the unit-mass Fejér smoothings of degrees two and three of the centered circular gate $[-\pi/6,\pi/6)$. Put $\theta_q=(\log 2+\eta_q/H)\gamma/q$ and $X_q(t)=g_2(3\theta_q+\alpha+t+\phi)g_3(2\theta_q+t+\phi)$. The four gates in a cell share one ordinate. For $j,k=0,1,2$, let $J_{jk}^I$ be the within-label mean of $X_6(2\pi j/3)X_5(2\pi k/3)$. If the product is implemented as a coincidence probability, the four gate outcomes can be drawn independently given the ordinate and setting. Calibrate the labels, weights, gain and relative grid origins. Each endpoint fits its own $\alpha$, $\delta=\eta_5-\eta_6$ and $\sigma=(\eta_5+\eta_6)/2$ with $|\alpha|,|\delta|\le4\pi$ and $3\sqrt H/2\le\sigma\le5\sqrt H/2$. Hold each fit fixed across cells and labels.

The mixed coefficient $C_{pq}^I=\frac19\sum_{j,k}J_{jk}^I e^{-2\pi i(pj+qk)/3}$ cancels arbitrary additive row and column offsets. The bins $C_{21}^I,C_{11}^I$ and their conjugates give all the mixed components. Write $F_I(v)=|I|^{-1}\int_I e^{ivx}\,dx$. In the Haar limit,

$$
\begin{aligned}
C_{21}^I&=A^2+Be^{i\alpha}F_I(-\delta),\\
C_{11}^I&=A^2e^{2i\phi-4i\alpha}+Ee^{-i\phi}F_I(2\delta),
\end{aligned}
$$

where $A=\sqrt3/(144\pi^2)$, $B=\sqrt3/(576\pi^3)$ and $E=\sqrt3/(4608\pi^4)$. Set $\delta=4\pi$ at both endpoints and raise $\alpha$ by $\pi/4$ at the second. A cut at $3/2$ gives two labels on which $F_I(-4\pi)$ and $F_I(8\pi)$ both vanish. They also vanish on the pooled band $[1,2]$. The remaining constant and phase terms agree across endpoints, producing identical mixed readings. With $[1,4/3]$ and $[4/3,2]$, the modulus of the short-band $C_{21}^I$ difference for these fits is $B(3\sqrt3/(4\pi))\sqrt{2-\sqrt2}$, about $3.06924\times10^{-5}$.

For the cut at $4H/3$, the maximum difference modulus among the four complex readings exceeds $E/20$ in the Haar limit throughout the independent fit ranges. A rational interval cover excludes collisions over the entire detuning square. The frozen critical-line theorem [@thm-ou-ch03-imported-rh] supplies the actual ordinates. The smoothing bandwidth removes the Landau main terms of the nonzero carriers from the full-line integrals, leaving the zero-carrier profiles. The sharp-cutoff estimate and zero count give a maximum difference modulus greater than $E/40>9\times10^{-8}$ for $H\ge2^{4096}$. The finite-height error comes from the spectral sums and truncation. The Fourier projection cancels the row and column offsets exactly. [Landau sum in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Interval certificate over the continuous fit ranges and finite-height estimate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286749183)

<a id="ou-prime-cube-zero-aperture"></a>

**A zero aperture at a fixed prime-cube center (`MODEL / ARGUED`, rational bounds `CERT`).** In the [raw-reading background formula](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel), can changing only the aperture at $c=\log8$ keep the arithmetic coefficient fixed and make the reading vanish? In a registered Hopf frame, compare the quarter turn from $e_3$ to $e_1$ with the path continuing through a perpendicular quarter turn to $e_2$. The squared shares in the labeled memory line $\mathbb R e_1$ are $1$ and $0$ at the endpoints. Let the instrument report $(v_3,D_T(B)(v_1^2-v_2^2))$ at a unit endpoint $v$, with common aperture $B$. Use the critical-line theorem [@thm-ou-ch03-imported-rh] and include zero ordinates of both signs through $|\gamma|\le T$, with analytic multiplicity. Put

$$
D_T(B)=\frac{3B}{4}\sum_{|\gamma|\le T}
m_\gamma\operatorname{sinc}^4(B\gamma/4)\cos(\gamma c),
$$

where $\operatorname{sinc}(x)=\sin(x)/x$ and $\operatorname{sinc}(0)=1$. The spectral weights and endpoint coupling are instrument assumptions. One implementation samples from the normalized nonnegative spectral weights, takes a sign report with conditional mean $(v_1^2-v_2^2)\cos(\gamma c)$, and multiplies its population mean by the known total weight.

Let $X$ be the sum of four independent uniform $[-1/4,1/4]$ variables. Its density at zero is $4/3$ and its variance is $1/12$. Divide the density of $BX$ by its peak to obtain an even kernel $k_B$ supported on $[-B,B]$ with $k_B(0)=1$ and Fourier transform $(3B/4)\operatorname{sinc}^4(Bt/4)$. For $0.1155\le B\le0.116$, $B<\log(9/8)<\log(8/7)$, so the shifted, even test kernel $[k_B(u-c)+k_B(u+c)]/2$ samples only $8=2^3$ on the positive side and its negative-frequency mirror. Each sign of the frequency contributes half the peak value, so the normalized arithmetic term stays fixed at $-\log2/\sqrt8$. By the [Weil explicit formula](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig) and the background kernel expression, the full-spectrum reading is

$$
D_\infty(B)=\frac{3B}{4}\mathbb E[f(c+BX)]-\frac{\log2}{\sqrt8},
\quad f(u)=e^{u/2}-\sum_{m\ge1}e^{-(2m+1/2)u}.
$$

The first term combines the pole and gamma background. The shifted test kernel vanishes around zero frequency, so the constant background term vanishes. For $\log7<u<\log9$, $0<f''(u)<3/4$, by termwise differentiation and a geometric bound on the exponential tail. Symmetry and the variance of $X$ give $f(c)\le\mathbb E f(c+BX)\le f(c)+B^2/32$ and $0\le\mathbb E[X f'(c+BX)]\le B/16$, where $f(c)=\sqrt8-1/(63\sqrt8)$. The full-spectrum reading therefore increases strictly with aperture.

Control the finite cutoff with the [explicit zero count](https://doi.org/10.1016/j.jnt.2021.06.032). Put $T_0=8192$. Group the tails of both signs into unit intervals using the count bound $24\log(3+|u|)$ and bound the decreasing tail by an integral. For $r=3,4$ this gives

$$
\sum_{|\gamma|>T_0}m_\gamma|\gamma|^{-r}\le
48\left[\frac{\log(2T_0)}{T_0^r}
+\frac{\log(2T_0)/(r-1)+1/(r-1)^2}{T_0^{r-1}}\right].
$$

The spectral weight has modulus at most $192B^{-3}|\gamma|^{-4}$ and its aperture derivative has modulus at most $576B^{-4}|\gamma|^{-4}+192B^{-3}|\gamma|^{-3}$. Apply the tail bounds and enclose the background exponential moments $\mathbb E e^{aBX}=(\sinh(aB/4)/(aB/4))^4$ by rational Taylor bounds. For every $T\ge8192$, throughout the aperture interval one obtains $|D_\infty-D_T|<0.00003642$, $1.66<D_T'(B)<2.58$, $D_T(0.1155)<-0.00046$ and $D_T(0.116)>0.00051$, with opposite signs still at $0.1157$ and $0.1158$. Thus the interval has a unique zero aperture $B_T\in(0.1157,0.1158)$.

The endpoints report $(0,D_T(B))$ and $(0,-D_T(B))$. These coincide exactly at $B_T$ even though the labeled memory shares differ by one. At other apertures in this interval the closed Euclidean error balls are disjoint exactly when $\eta<|D_T(B)|$. For any unit endpoint write $a=v_1^2-v_2^2$, so the memory share is $(1-v_3^2+a)/2$. With known nonzero response, error $\eta$ in the second coordinate gives error at most $\eta/|D_T(B)|$ in the recovered $a$. A separate exact blind spot consists of $v=(2/3,2/3,1/3)$ and its quarter turn about the third axis. Both have the same $v_3$ and $a=0$, so their reports agree at every aperture. These results follow from the model's endpoint report and the hand derivation using the explicit formula. [Zero aperture, cutoff bound and rational enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290690592)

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

<a id="ou-two-wilson-prime-bandwidth"></a>

**When does widening the window let prime 19 open a second direction?** `ARGUED` Use the 19-point Behrend shell of squared radius $867$. Write $\theta_d=\arccos(1-d/1734)$, $a=\theta_{724}-\theta_{244}$, $b=\theta_{804}-\theta_{244}$, and $s=3822025/12563572$. Set $A=\sin^2(at)$, $D=\sin^2(bt)$, and $E=sAD$. The original Wilson loops $[U,V]$ and $[U,[U,V]^{-1}]$ have unit-stiffness half-trace deficits $F_{12}=2E$ and $F_{15}=8E(A-E)$, respectively. Observe both with the same window and multiply each by the carrier $\cos(t\log m)$ for $m=16,17,18$. Take

$$
h_B(t)=\frac{3B}{8\pi}\left(\frac{\sin(Bt/4)}{Bt/4}\right)^4,\qquad
H_{jm}(t)=h_B(t)F_j(t)\cos(t\log m).
$$

The sine ratio is one at zero. The Fourier kernel is $e^{-it\xi}$, so $B$ is the angular-frequency half-width and $\xi$ is measured in radians per unit of $t$. With $e^{-2\pi itx}$ the half-width would be $B/(2\pi)$. The transform $W_B=\widehat h_B$ is the cubic spline obtained by convolving four uniform densities of equal width and normalizing to $W_B(0)=1$. Its support is $[-B,B]$. It is positive inside the band and zero at the edges, with value $2(1-|\xi|/B)^3$ on $B/2\le|\xi|\le B$.

For each $H=H_{jm}$ write $Z(H)=\sum_\rho H((\rho-\tfrac12)/i)$. The Guinand–Weil explicit formula gives

$$
\begin{aligned}
M_{jm}(B)&=2\pi\sqrt m\,[P(H)+\mathcal A(H)-Z(H)]\\
&=\sqrt m\sum_{q=p^k}\frac{\log p}{\sqrt q}
             [\widehat H(\log q)+\widehat H(-\log q)],\\
P(H)&=H(i/2)+H(-i/2),\\
\mathcal A(H)&=\frac{1}{2\pi}\int_{\mathbb R} H(t)
  \left(\Re\frac{\Gamma'}{\Gamma}(\tfrac14+it/2)-\log\pi\right)\,dt .
\end{aligned}
$$

Here $P$ is the pole term and $\mathcal A$ is the gamma-factor term, including the $\pi$ normalization. The sum $Z$ runs over all nontrivial zeros with multiplicity. In a fixed horizontal strip $H$ decays as $O((1+|\Re t|)^{-4})$, so $N(T)=O(T\log T)$ gives absolute convergence. The formula holds unconditionally at the complex zero coordinates. Using [@thm-ou-ch03-imported-rh] gives $\rho=\tfrac12+i\gamma$ and hence $Z=2\sum_{\gamma>0}H(\gamma)$ on actual positive ordinates. Compact support of $\widehat H$ makes the prime sum finite.

Each matrix column is the pair of corrected loop readings at one carrier. As the bandwidth varies continuously, the rank counts how many independent directions the three vectors span. Expanding the loops gives $25$ possible band centers $\log m+2(ua+vb)$ in each column, with $|u|,|v|\le2$, together with their mirrors from the cosine carrier. Before any off-center contact, only the central atoms at $16=2^4$ and $17$ carry weight. The columns are $(c\log 2,c\log 17,0)$, where $c$ is the vector of constant Fourier coefficients of the two loops. The first additional contact occurs when the $(-1,1)$ mode in column $17$ reaches $\log19$. Its center $\log17+2(b-a)$ lies above $\log19$, so contact occurs at

$$
B_1=2(b-a)-\log(19/17)\in[0.000127578090,\ 0.000127578091]
$$

At contact $W_{B_1}(B_1)=0$, so the rank is one for $0<B\le B_1$. Just above $B_1$, the atom has coefficient vector $v=(s/8,s(1-s)/2)^{\mathsf T}$ with $\det(c,v)=s^2(4-7s)/64>0$. On $B_1<B\le2B_1$ the determinant of columns $16,17$ is a strictly positive multiple of $(1-B_1/B)^3$. Exact rational and Arb interval certificates exclude earlier atoms and mirrors. The later contacts are $41$, $541$, and $607$ in that order. Once the weight at $41$ is positive, the determinant of columns $16,18$ stays negative. Thus the rank is two throughout $B_1<B\le1/512$, even though the entries are continuous at contact.

The rank transition exposes structure that a continuous prime baseline smooths away. For a band whose center has absolute value $f>B$, write $\Psi(x)=\sum_{q\le x}\Lambda(q)$, where $\Lambda(p^k)=\log p$ and the other integer weights are zero. Replacing $d\Psi(x)$ by $dx$ gives a smooth reading. The exact reading minus that smooth value is the linear functional $\int_1^\infty x^{-1/2}W_B(\log x-f)\,d(\Psi(x)-x)$. The smooth term receives mass throughout the band, while the discrete measure starts to give an atom weight only after the band reaches its prime power. With continuous observations in $B$, the third derivative of the $B^3$-weighted minor of columns $16,17$ jumps at $B_1$. The first-band certificate excludes other atoms at the contact distance and at half that distance, so dividing the jump by the known factor recovers the prime-$19$ weight $\log(19)/\sqrt{19}$. A locally integrable density gives a continuous third derivative. At the prescribed four or five sample points, a positive smooth density can match the readings exactly when column $16$ is held fixed and no quantitative derivative bound is imposed. The rank belongs to the full corrected reading. A same-index linear approximation on a smooth zero grid also requires the grid background and Taylor remainder. [Original loops, explicit formula, and written derivation](https://github.com/the-omega-institute/trureturing-experiments/blob/8b3f0ebe09d665fafe6e0cea43c0bf418d35c50b/experiments/ch39-omega-research/replay/ch39-two-wilson-prime-bandwidth.md) · [Pinned replay script](https://github.com/the-omega-institute/trureturing-experiments/blob/757457c599b0a4725955d6bb06cbae95f526b45e/experiments/ch39-omega-research/replay/ch39-two-wilson-prime-bandwidth.py) · [Written bandwidth inversion and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ab9ce1fb5ab1465922bf905e537b5f092c0acb4e/experiments/ch39-omega-research/replay/ch39-two-wilson-bandwidth-inverse.md)

Where should five readings be taken if the background in the weighted minor is a polynomial of degree at most three in the bandwidth $B$? Center an interval of radius $R$ on $B_1$, within the range of the isolated outer spline, and set $x=(B-B_1)/R$. The signal has the form $\alpha R^3\max(x,0)^3$ with $\alpha>0$. Sampling at $x=-1,-2/3,0,2/3,1$ and applying the weights $(4,-9,10,-9,4)/36$ cancels every cubic background. Even the best cubic fit has a maximum absolute error of $\alpha R^3/27$ at these five points, the same separation as on the entire interval. [Derivation of the optimal sampling locations](https://github.com/the-omega-institute/trureturing-experiments/blob/96d2db6c20f2117f27b65e85d450d6de5aec7f39/experiments/ch39-omega-research/replay/ch39-prime19-optimal-bandwidths.md)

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
## Unordered complementary shares at matched prime-clock ports {#ou-three-clock-erased-ports}

**Three matched prime clocks with erased port labels.** `MODEL / ARGUED` Use the equal-time waist paths of Appendix G.12.1 with aligned endpoints and relative spin $g=(180-19i)/181$ in the oriented plane. Set the one-turn phase offset to zero by calibration. The critical-line theorem [@thm-ou-ch03-imported-rh] gives real part $1/2$ for every nontrivial zero. Draw $A,B$ independently and uniformly from the positive zero ordinates through $T$, counting multiplicity and allowing repeat draws. All six channels share $D=A-B$ and a phase origin within each exposure. For each $p=3,7,11$, multiply $D$ by $\log p$ in the reference channel and by $\log(2p)+J$ in the test channel. The test channel also carries the route's phase offset. All three test clocks share $J$, which may vary with the lag and the route. [Waist phase calibration](appendix-g-waist-spin-calibration.md#waist-coherent-address-fringes)

Keep the channel and analyzer labels. At each calibrated angle $b=0,\pi/8$, record the smaller complementary share $m_b$. Since $2(1-2m_b)^2-1=\cos(4\theta-4b)$, the two readings give the real and imaginary parts of $e^{4i\theta}$. Divide the test phase by the reference phase at the same prime. The common origin and the $\log p$ term cancel. With $h=g^4$, the ratio is $h^r e^{4iD(\log 2+J)}$, where $r=0,1$ denotes one or two turns. Project the complex ratio onto $(1-h)/|1-h|$ and subtract the two-turn mean score from the one-turn mean.

Write $L=\log T$, $a=1+\log(2\pi)$ and $C=(\log 2)^2/16$. Allow a rate error bounded by

$$
|J|\le \frac{3\pi |1-h|C}{16TL^2}
\left(1+\frac{2a+1/6}{L}\right).
$$

At zero clock error the gap is $|1-h|C/(L-a)^2+o(L^{-4})$ by the prime-power term at $x=16$ and the squared phase mean for independent draws. With clock error, the upper bound on linear loss matches the $L^{-2}$ and $L^{-3}$ terms of that gap. To bound the remainder, express $|D|$ as the integral over cuts between the two heights and bound the absolute projected slope by a trigonometric polynomial. Two frozen estimates supply these bounds. [Cumulative zero count](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [Uniform Landau bound](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

If every honest share has absolute error at most $0.001/L^4$, first clip each reading to its allowed interval and then project each reconstructed phase onto the unit disk. At each prime, multiply the reconstructed test phase by the complex conjugate of the reconstructed reference phase. Take its real projection along $(1-h)/|1-h|$ as the score. The product remains defined when a failed channel returns zero for the reference. At each prime, multiply the reconstructed test phase by the complex conjugate of the reconstructed reference phase. Take its real projection along $(1-h)/|1-h|$ as the score. The product remains defined when a failed channel returns zero for the reference. Even if a whole prime pair fails, take the median of the three matched scores in each exposure and, for sufficiently large $T$, use its population mean to distinguish the two paths. For these paths, $|1-h|=13680/32761$. With exact shares, the lower limit of the mean gap multiplied by $L^4$ exceeds $12|1-h|C$. Share errors on the two routes can reduce that scaled gap by at most $32\sqrt2\cdot0.001$, leaving a lower limit above $0.105$. [Error bound and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360793612)

## Distinguishing spectra with one faulty prime channel {#ou-cubic-prime-channel-fault}

`MODEL` The orthogonal arrival lines of the [equal-time waist routes](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles) give the same $e^{4i\phi}$ from the unordered squared shares. Prepare one route with the zero spectrum of $\zeta^2$ and the other with that of $D_\chi=L(s,\chi)L(s,\overline\chi)$ for a primitive cubic character $\chi$ of prime conductor $q\le39\,199$. Use prime channels $p\le31$. Since $\log(32/31)>\eta+d$, their windows isolate $\log p$ even at the greatest allowed displacement. Keep the prime labels and the signs of the spectral sums, dividing each sum only by the known scale $v_p=\log p/\sqrt p$. Each candidate uses one gain $a\ge a_0>0$ and one displacement $|\delta|\le d=1/4096$ across its channels. It allows one arbitrary faulty channel and fits every other reading to absolute error at most $\varepsilon$.

`ARGUED` Use a fixed even smooth bump $0\le b\le1$ supported on $[-\eta,\eta]$, with $\eta=1/1024$ and $b=1$ on $[-\eta/2,\eta/2]$. Center its two copies at $\pm(\log p+\delta)$ and apply $1/4-\partial_u^2$ before taking the Fourier transform that weights the zeros. The operator cancels the pole terms, and the support on the positive half-line isolates the integer logarithm $\log p$. Sum over all signed nontrivial zero ordinates with multiplicity. The prediction with gain is $a[U_p(\delta)-c(p)/2]$, with common gamma term $U_p(\delta)=4v_p^{-1}\int b(x)(A''-A/4)(\log p+\delta+x)\,dx$. The scalar kernel here is $A(u)=e^{-u/2}/(1-e^{-2u})$ for $u>0$. The prime coefficient is $2$ for $\zeta^2$. For $D_\chi$ it is $2$ on nonzero cubes modulo $q$, $-1$ on other units and $0$ at $p=q$. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Primitive Dirichlet critical-line theorem](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/D5/S3/Zeros/GRH.lean#L26)

`CERT` Enumerate the $2055$ conductors. At $q=20\,809$, the only different coefficients through $31$ occur at $2,7,31$. With primes through $29$, each fit can use its fault to cover one of the two differences. Among primes through $31$, exactly three smallest menus work uniformly, each with ten primes, omitting $5$, $17$ or $29$. Each retains at least three unramified noncube channels at every conductor, so at least one is good in both fits.

`ARGUED` The gamma term satisfies $0<U_p<1/20$, and its oscillation $w_p=U_p(-d)-U_p(d)$ satisfies $0<w_p\le w_2<1/8000$. On a noncube channel that is good in both fits the two predictions have opposite signs. The first common report occurs at error radius $3a_0/4$ if the fits share a displacement and at $a_0(3/4-w_2/2)>11999a_0/16000$ if they fit displacements independently. At $q=20\,809$, assign $7$ and $31$ to different fault sets, take gain $a_0$ for both, and use equal displacements or the respective endpoints $-d$ and $d$. Report the midpoint on channels good in both fits and the good prediction on each faulty channel. The error reaches the radius at prime $2$. The example uses full spectral sums. A finite-height reading requires a separate truncation bound. [Derivation and independent computation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7369668139)

<a id="ou-signed-prime-square-flat-top"></a>

**A prime square distinguishes the routes first.**

`MODEL / ARGUED` In the round metric on the unit quaternions, the one-leg route goes from $1$ in direction $j$ to $q_1=(3+j)/\sqrt{10}$. The two-leg route continues for $\pi/4$ in direction $kq_1$, perpendicular to the incoming tangent $jq_1$, and reaches $q_2=(1+k)q_1/\sqrt2$. The terminal Hopf vectors $q_i k\bar q_i$ are $(3/5,0,4/5)$ and $(0,3/5,4/5)$. Both have axial projection $(4/5)e_3$. The routes can share the same signed $\zeta$ zero reference under classical RH. The instrument prepares $L(s,\chi_6)L(s,\chi_{30})$ for the first route and the product of the conjugate characters for the second. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Write $\omega=e^{2\pi i/96}$ and use $5$, a generator of the units modulo $97$, to define $\chi_r(5)=\omega^r$. The characters are nonprincipal, primitive and even. Conjugation sends an auxiliary zero $\beta+i\gamma$ to $\beta-i\gamma$, so folding to $(|\gamma|,(\beta-1/2)^2)$ gives identical records with multiplicities. Write $A(p^k)=\chi_6(p)^k+\chi_{30}(p)^k$. At $2=5^{34}$ and $3=5^{70}$ modulo $97$, the two terms cancel. At $4=2^2$ both squared values are $i$. The coefficients of the two preparations first differ at $4$, where they are $2i,-2i$. The first ordinary prime that separates them is $5$. Single-character preparations that agree at $p$ also agree at $p^2$.

Let $K$ be the convolution of the indicator of $[-7/64,7/64]$ with three uniform probability densities each supported on $[-5/192,5/192]$. It equals one on $[-1/32,1/32]$ and vanishes outside $[-3/16,3/16]$. At the realized center $c=\log4+D$, use the odd test $F_D(u)=K(u-c)-K(u+c)$. For $|D|\le1/32$, $F_D(\log4)=1$ and the positive support lies within $7/32$ of $\log4$, strictly between $\log3$ and $\log5$.

Use the full critical strip for the auxiliary zeros, retaining the sign of $\gamma$ and $d=(\beta-1/2)^2$. With $h_D(z)=\int F_D(u)e^{izu}\,du$ and $z=(\rho-1/2)/i$, the sign of $\Im z$ drops out of $\Im h_D(z)=\int F_D(u)\sin(\gamma u)\cosh(u\sqrt d)\,du$. The conductor and gamma terms in the Guinand–Weil formula vanish for the odd test. The two prime terms together give $-(\log2)/2$ times $A(4)-\overline{A(4)}$ at $4$, so the two routes give imaginary traces $-2\log2$ and $+2\log2$.

Divide the population mean trace by $2\log2$ to obtain $x$. The two-leg fraction is $(1+x)/2$. The exact reading is constant at every allowed center, which permits arbitrary dependence between $D$ and the route. With a complete, exact catalogue for $|\gamma|\le1024$, including multiplicities and exact cutoff membership, fourth-order transform decay and a unit-height zero count bound give a fraction error of at most $729/51200$. A further absolute error $\eta$ in the reported mean trace contributes up to $\eta/(4\log2)$ to the fraction error. Estimating the mean from a finite sample requires an error bound under the sampling law. [Explicit formula, tail bound and coefficient calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289363062)

<a id="ou-prime-mixture-uncertain-phase-optimum"></a>

`MODEL` A magnitude detector can use the same fault rule. At the labeled primes $2,7,11$, compare the seven conjugacy classes modulo $13$, indexed by $\chi_j(2)=e^{2\pi i j/12}$ for $0\le j\le6$. Use $\zeta^2$ for $j=0$ and $D_{\chi_j}$ for the other preparations. Classical RH puts the nontrivial zeta zeros on the critical line. Use the primitive Dirichlet critical-line theorem separately for $D_{\chi_j}$. In exactly centered windows, cancel the pole and gamma terms in the completed explicit formula and divide the Fourier sum over all signed zero ordinates, counted with multiplicity, by $-2\log p/p^{k/2}$. This gives $c_k=\chi_j(p)^k+\overline{\chi_j(p)^k}$, with $c_k=2$ for $\zeta^2$. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Primitive Dirichlet critical-line theorem](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive)

At each prime one gain $a_p\ge G_0>0$ gives the four predicted magnitudes
$$
R_p=a_p\left(|c_1|,\ |c_2|,\ |c_3|,\ \left|e^{i\theta}\frac{c_1}{2}+\frac{49c_2+c_4}{100}\right|\right).
$$
Gains may vary by prime and by fit. The relative phase obeys $\cos\theta\ge1/2$. Each fit may replace one whole prime block. In every other block each output magnitude may differ from its prediction by at most $E$, with the error allowance applied after the mixture is formed.

`ARGUED` The first three magnitudes tie the pairs $(0,6)$, $(1,5)$ and $(2,4)$ at equal gain. The mixed reading gives these pairs minimum block gaps in the maximum norm of about $0.48803G_0$, $0.29995G_0$ and $0.29282G_0$, respectively, at each of the three primes. All other pairs have gaps of at least $2G_0/3$. Two fault sets leave at least one jointly honest block. Therefore all seven classes are distinguishable for $E<eG_0$, where $e=(\sqrt3-1)/5$. For $(2,4)$, a block gap of $DG_0$ allows the two gains to differ by at most $DG_0/2$ because the third magnitude is $2$. The fourth reading then forces $D\ge(\sqrt3-1)/2-D/4$, giving the exact gap bound $2e$.

At equality take a common phase with $\cos\theta=1/2$. For $\chi_2,\chi_4$ the unscaled mixed magnitudes are $1/2,\sqrt3/2$. Give the two fits gains $(1+e)G_0,G_0$ at all three primes. The third and fourth readings then differ by $2eG_0$ in absolute value, and the coordinatewise midpoint fits both preparations. At the shared bisector the added measurement separates the waist routes below the threshold if the laboratory assigns them distinct spectral classes. The magnitudes here also come from full spectral sums. Applying the threshold to finite-height readings requires a bound on the truncation error. [Phase bound, midpoint and independent computation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7383491736)
