# Prime-power weights at critical spectral bandwidth

The experiment checks how a finite table of zero ordinates changes the reading of a prime-power weight.

**A prime-power weight outside the open critical strip.** Let $L_2(z)=\zeta(z)(1-2^{-z})$ be the principal Dirichlet $L$-function modulo $2$. The extra factor is nowhere zero in the open strip, so the two lists of zeros agree with multiplicities. The frozen Riemann Hypothesis theorem gives $\rho=1/2+i\gamma$ for these common zeros. The two sources therefore give identical normalized centered Poisson readings at each shared lag and width $\eta>0$. [Frozen Riemann Hypothesis theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Positive-lag explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`MODEL` Take $p_0=(4+2i+2j+k)/5$, $p_1=ip_0i^*$ and $p_2=kp_0k^*=jp_1j^*$. Compare the direct short arc from $p_0$ to $p_2$ with the two orthogonal legs through $p_1$. Fix $u=(1+i+j+k)/2$ and use the squared projections of the Hopf vector $G(q)kG(q)^*$ onto the $k$ axis and its orthogonal complement, where $G(q)=uqu^*$. Both routes end at $p_2$ and give the memory reading $(9/25,16/25)$. Use a common constant speed and choose a common affine calibration of travel duration so that the window is centered at $\log 8$ on the direct arc and $\log 6$ on the broken route. [Direct and broken routes with native half-turns](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias)

Set $\ell=\log2$ and $d=\ell/64$. Test the prime-power measure with $g_c(s)=e^{s/2}\max(1-|s-c|/d,0)$ and divide by $\ell$. The direct window contains only $8=2^3$. The broken window contains no prime powers. After deleting the Euler factor at $2$, both retained scores are zero. Given separate access to the boundary term, sum $\widehat g_c(w)=\int g_c(s)e^{iws}\,ds$ at the complex centered coordinates $w=2\pi n/\ell+i/2$ and divide by $\ell$. The Fourier series of the periodization of $e^{-s/2}g_c(s)$, evaluated at zero, gives $1$ on the direct route and $0$ on the broken route. Using just the real ordinates would multiply the direct boundary score by $\sqrt8$.

Suppose the preparation uses $\zeta$ with a fixed fraction $t$ and $L_2$ otherwise, and reports the normalized means of the retained and boundary scores separately. The direct route gives $(t,1-t)$ and the broken route gives $(0,0)$. For fixed $t$, the routes remain distinguishable for absolute error per coordinate below $\max(t,1-t)/2$. The smallest tolerance across all mixing fractions is $1/4$. At $t=1/2$, an error of $1/4$ allows both routes to report $(1/4,1/4)$. The sum is already determined by the common full spectrum together with the pole and gamma background and retains the route distinction alone. Keeping only $|n|\le128$ in the boundary term still gives a gap of at least $0.94993934$ between the summed scores. [Boundary term derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300724382)

Now impose a height cutoff within a single zero spectrum. On the signed Poisson zero spectrum with center $u$ and half-width $a$, the three-gate reversal contrast is $\sum_{k=0}^{6} b_k\mathbb E\cos(kt\gamma)$ with $16(b_0,\ldots,b_6)=(3,-9,9,-4,3,-3,1)$. The full-spectrum small-gain result in the chapter gives leading term $At(3/32)\log(65536/28125)$. We now track the mass lost at the cutoff.

`ARGUED` How much zero bandwidth does an instrument need to read the positive full-spectrum signal at small phase gain? Put $t=\pi h/3>0$ and $L=\log(1/t)$. Accept the labels $|\gamma|\le H$ and renormalize, writing $\Delta_{u,H}(h)$ for the resulting contrast. Keep the center $u$ and width $a$ fixed. If $tH/L\to c\in(0,\infty)$, then

$$
\lim_{t\downarrow0}\frac{\Delta_{u,H}(h)}{At}
=\frac{3}{32}\log(65536/28125)-\frac{3}{16\pi c},
\qquad A=a/Z_a(u).
$$

Hence for $c>2/(\pi\log(65536/28125))$ the truncated spectrum eventually gives a positive contrast, and for $0<c<2/(\pi\log(65536/28125))$ it gives a negative one. The phase bandwidth $tH$ grows logarithmically on this discrimination scale.

Pair the signed ordinates in the rejected tail. Their normalized weight at a positive height is $2A/\gamma^2+O(\gamma^{-4})$. The positive zero count $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ gives a nonoscillatory tail mass of $A(\log(H/(2\pi))+1)/(\pi H)$ to leading order, with error $O(\log H/H^2)$. Multiplying by the gate contrast's constant harmonic $b_0=3/16$ produces the second term of the limit. For each $1\le k\le6$, integrating $\cos(ktx)$ against the smooth weighted density by parts gives $O(\log H/(tH^2))$. Stieltjes integration by parts against the counting error bounds its boundary and derivative terms by $O(\log H/H^2+t\log H/H)$. Both contributions are $o(t)$ at the specified scale. The kernel remainder contributes only $O(\log H/H^3)$. Subtract this tail from the full contrast above. The accepted mass tends to one, so its renormalization preserves the limit. At the critical constant this limit is zero and the leading term alone gives no sign.

`ARGUED` How much further must the zero bandwidth extend at its critical scale? Keep $L=\log(1/t)$ and put $b_0=3/16$, $C=(3/32)\log(65536/28125)$ and $c_*=b_0/(\pi C)$. Set the phase cutoff $T=tH=c_*(L+\eta\log L+s)$ for fixed $\eta,s$. Write $W(T)=\sum_{k=1}^6 b_k\sin(kT)/k$. Then

$$
\frac{L\Delta_{u,H}(h)}{At}
=C[(\eta-1)\log L+s-1-\log(c_*/(2\pi))]
+\frac{W(T)}{\pi c_*^2}+o(1).
$$

Thus at $T=c_*L$ the truncated reading is eventually negative, while $\eta>1$ gives an eventually positive reading. On the finer scale $\eta=1$, $s=1+\log(c_*/(2\pi))$, the sign depends on the phase at the band edge. In fact $W(\pi/2)=-31/60$ and $W(3\pi/2)=31/60$. Since $T$ increases continuously and without bound for sufficiently large $L$, two sequences of gains decreasing to zero can retain the respective signs.

To see the edge term, integrate the smooth tail of each nonconstant harmonic by parts once more. Write $f(x)=\log(x/(2\pi))/x^2$. The leading term of $\int_H^\infty f(x)\cos(ktx)\,dx$ is $-f(H)\sin(kT)/(kt)$. Its remainder is bounded by a constant times $\log H/(t^2H^3)$ because $f'$ is eventually monotone and tends to zero. After division by $t$ the remainder is $O(L^{-2})$. The previous zero-counting error and the full-spectrum small-phase remainder are both $o(1/L)$ after this normalization. The unnormalized accepted reading divided by $At$ thus equals

$$
C-\frac{b_0}{\pi}\frac{L+\log T-\log(2\pi)+1}{T}
+\frac{L+\log T-\log(2\pi)}{\pi T^2}W(T)+o(1/L).
$$

The expansion uses the original spectrum's unit total mass. The rejected mass is $O(t)$, so restoring the conditional normalization changes only the higher-order remainder.

<a id="ou-two-clock-jensen-cutoff-proof"></a>

**How high must the zero cutoff be to compare a mixture of spectral readings with a reading at the mean rate?** `MODEL` The two legs have equal durations and use a common rate scale. Assign rates $(0,1)$ or $(1,0)$ with equal probability. Sample one leg, multiply its rate by the common probe delay $t>0$, and read the spectral response at the resulting argument $0$ or $t$. A second protocol applies the mean rate $1/2$ and reads at $t/2$. For fixed spectral width $\eta>0$, the raw paired-zero response is $Y_H(s)=2\sum_{0<\gamma\le H}\cos(s\gamma)/(\eta^2+\gamma^2)$ with positive ordinates counted with multiplicity. The difference in expected readings is $\Delta_H(t)=(Y_H(0)+Y_H(t))/2-Y_H(t/2)$. A single coherent clock accumulating the rates over total delay $t$ would give the endpoint reading $Y_H(t/2)$ for either assignment. Once the cutoff retains a positive ordinate, normalization divides both protocol readings by the same $Y_H(0)>0$.

`ARGUED` Put $L=\log(1/t)$ and take exactly $H=\kappa L/t$ with fixed $\kappa>0$. As $t\downarrow0$,
$$
\frac{\Delta_H(t)}{t}=\frac{\log 2}{4}-\frac{1}{2\pi\kappa}
-\frac{\log L}{2\pi\kappa L}+O_{\eta,\kappa}(L^{-1}).
$$
The contrast is eventually positive for $\kappa>2/(\pi\log 2)$ and eventually negative for $0<\kappa\le 2/(\pi\log 2)$. The sign at equality uses the specified exact cutoff. If only $Ht/L\to\kappa$, the first two terms still give the limit.

For the full spectrum $Y=Y_\infty$, the [unit-width expansion at zero delay](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $Y(s)=Y(0)+s\log(s)/2+B s+O(s^2)$. Changing the fixed width changes each weight by $O_\eta(\gamma^{-4})$, so the difference series has a uniformly absolutely convergent second derivative and the expansion still holds. Substituting $t$ and $t/2$ cancels the linear term and gives $\Delta_\infty(t)=t\log(2)/4+O_\eta(t^2)$.

Write $R_H(s)=Y(s)-Y_H(s)$. Applying the multiplicity count $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ on $(H,\infty)$ gives $R_H(0)=(\log(H/(2\pi))+1)/(\pi H)+O_\eta(\log H/H^2)$. Both $s=t$ and $s=t/2$ admit the [tail estimates above](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail). One integration by parts in the cosine integral of the smooth main density gives $O(\log H/(sH^2))$. Stieltjes integration by parts against the counting remainder bounds the boundary and differentiated weight terms together by $O_\eta(\log H/H^2+s\log H/H)$. Thus each oscillatory tail is $O_{\eta,\kappa}(t/L)$. Subtract $(R_H(0)+R_H(t))/2-R_H(t/2)$ from the full contrast and use $\log H=L+\log L+\log\kappa$. The threshold tests this combination of preparation and spectral readout. A proper-time interpretation needs an additional calibration.

The same tail estimate also applies to a clock interrupted by a projection at a path junction.

**A corner-projection experiment (model example, ARGUED).** Use the direct route $1\to-j$ of gate $143$ and the broken route $1\to k\to-j$ of two successive gates $210$, with the speed schedules giving equal arrival events and proper times. Carry a coherent clock independent of the spinor motion, with phase advance proportional to proper time. By the frozen classical RH theorem [@thm-ou-ch03-imported-rh], the nontrivial zeros have real part $1/2$. For this clock preparation, assign each signed mode at a positive height $\gamma\le\Gamma$ weight $m_\gamma/(2Z_\Gamma\gamma^2)$, where $m_\gamma$ is analytic multiplicity and $Z_\Gamma=\sum_{0<\gamma\le\Gamma}m_\gamma/\gamma^2$. Project onto the prepared line at the endpoint of the direct route and at both the corner and endpoint of the broken route, leaving the prescribed motion intact. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Gates and speed schedules](ch03-s04-poisson-preparations-and-clock-readouts.md)

Put $F_\Gamma(t)=Z_\Gamma^{-1}\sum_{0<\gamma\le\Gamma}m_\gamma\cos(\gamma t)/\gamma^2$, where $t$ is the total phase time. Each leg of the broken route takes half the proper time, giving unnormalized return amplitudes $F_\Gamma(t)$ and $F_\Gamma(t/2)^2$. For a preparation retaining just one conjugate pair with the input bracket $14.134724\le\gamma\le14.134726$, at $t=0.01$ the direct-minus-broken amplitude is $-\sin^2(\gamma t/2)$, between $-0.0050$ and $-0.0049$. Every fixed nonempty cutoff also gives a negative difference at sufficiently short times.

Write $D_\Gamma(t)=F_\Gamma(t)-F_\Gamma(t/2)^2$ and $Z=\lim_{\Gamma\to\infty}Z_\Gamma$. The full spectrum reverses the short-time contrast, giving $D_\infty(t)\sim t\log2/(4Z)$. If $\Gamma t/L\to\lambda>0$, then $ZD_\Gamma(t)/t\to(\log2)/4-1/(2\pi\lambda)$. The leading discrimination threshold for equal legs is therefore $\lambda_*=2/(\pi\log2)\approx0.91845$. The tail estimate now uses the harmonic $1-2\cos(v/2)+\cos v$, while the product of the two single-leg losses contributes only $O(t^2L^2)$. At $\Gamma t=\lambda_*(L+\kappa\log L+O(1))$, the eventual sign for fixed $\kappa\ne1$ is the sign of $\kappa-1$. [Derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298714079)

Now program the auxiliary clock to make the extra check at a fraction $a$ of the trip along the broken route. The check can occur away from the corner. Use the same coherent source, calibrated phase advance and ideal projections on both routes. A trial succeeds when every check returns the initial-state line. The denominator includes all initial trials. The success probability is $F_\Gamma(t)^2$ with a terminal check and $F_\Gamma(at)^2 F_\Gamma((1-a)t)^2$ with the extra check. At sufficiently short phase times, the amplitude and probability differences have the same sign when taken in the same order.

Use the same cutoff $\Gamma=L/t$ for both comparisons. Subtract the terminal-only success probability from the success probability with the extra check, in units of $t/Z$. With a midpoint check the difference tends to $1/\pi-(\log 2)/2\approx-0.02826370$. With a quarter-time check it tends to $1/\pi-\log 2+(3/8)\log 3\approx0.03714231$. The two check times have opposite effects at the same cutoff. [Derivation and independent calculation for the choice of check time](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370271527)

**Two fidelity readings from a common start (model example).** Compare the route prefixes at the coordinate time when the broken route reaches its corner. In units of one leg length divided by the speed of light, the direct route is still waiting, and the two elapsed proper times are $5/3$ and $4/3$, respectively. Advance the coherent clock's phase time at $3q/5$ per unit of proper time to obtain delays $q$ and $4q/5$. Prepare the departure state and both prefix states from the same full-spectrum source, with weight $m_\gamma/(2Z\gamma^2)$ on each signed mode. Choose one orthogonal projection within $|\gamma|\le 12/(5q)$ for both pairs. Require each of the three preparations to pass at least half the time. After both members of a pair pass, read the squared overlap of the normalized outputs.

Put $a_1=1$ and $a_2=4/5$. From each band-limited prefix state subtract its component along the band-limited departure state, then divide by the square root of the corresponding full-spectrum dissimilarity ($1$ minus squared overlap). Rescale the zero-counting integral by $u=q\gamma$, so that the band numerator integrates over $0\le u\le12/5$. The full-spectrum normalization uses $(1-\cos(a_i u))/u^2$, bounded at zero and integrable at infinity. The normalized residual Gram matrix therefore tends to $B$ as $q\downarrow0$. With $f_i(u)=(e^{ia_i u}-1)/(u\sqrt{a_i})$, its entries are $B_{ij}=\pi^{-1}\int_0^{12/5}\Re(\overline{f_i(u)}f_j(u))\,du$. For an explicit evaluation, put $J(s)=s\operatorname{Si}(sR)-(1-\cos(sR))/R$, $R=12/5$, where $\operatorname{Si}(v)=\int_0^v(\sin u)/u\,du$. Integration by parts gives $B_{ij}=[J(a_i)+J(a_j)-J(|a_i-a_j|)]/(\pi\sqrt{a_i a_j})$. Interval evaluation gives $B_{12}\simeq0.59637448$ and diagonals about $0.65481$ and $0.55298$. Each exceeds $1/2$, so separate calibration can preserve either reading exactly. A shared projection must also control linear combinations of the residuals. Let $r_i$ be the acceptance probability of prefix $i$. Under exact preservation, projecting and removing the accepted start gives a normalized output residual of squared norm $r_i$. Both input prefixes approach the departure state, so their acceptance probabilities approach each other. The two output residual norms are both at least $1/\sqrt{2}$ and the difference between the norms tends to zero. The squared norm of three times the first residual minus four times the second then has limit inferior at least $1/2$. Orthogonal projection and removal of the departure component can only shrink this norm, yet the same combination in the band has limiting squared norm below $0.428$. One projection therefore cannot preserve both readings exactly.

`ARGUED` Treat the acceptance as the quantity to optimize, allowing values below the previous one-half target. Fix $R>0$ and two distinct positive scaled delays, use the band $|\gamma|\le R/q$, and take $B$ from the preceding integral with upper limit $R$. The common orthogonal projection may be calibrated for each $q$ and the chosen band and delays. Measure joint acceptance by the lowest acceptance probability among the start and both prefixes. Let $x,y$ be the diagonal entries of $B$, $h=|B_{12}|$, and $m=\min(x,y)$. As $q\downarrow0$, the optimal acceptance preserving both fidelities exactly tends to $\rho_2=(xy-h^2)/(x+y-2h)$ at rank at most two. At rank at most three the limit is $m$ if $h\le m$ and $\rho_2$ otherwise. To see where rank enters, take a convergent subsequence of acceptances. All three states approach one another, so their acceptances have a common limit $r$. The limiting Gram matrix $C$ of the two normalized output residuals has both diagonal entries equal to $r$ and satisfies $0\preceq C\preceq B$. At rank two the start uses one dimension, so the residuals are collinear and $|C_{12}|=r$. Rank three permits any magnitude up to $r$. Aligning the phase with $B_{12}$ gives the determinant conditions $(h-r)^2\le(x-r)(y-r)$ and $\max(0,h-r)^2\le(x-r)(y-r)$, respectively. Together with $r\le m$ these yield the two bounds. Scaling the optimal $C$ down slightly leaves room to adjust the residual lengths to the actual full-spectrum dissimilarities. The resulting contraction preserves both fidelities exactly and can be realized by projection using spare in-band dimensions. The rank-three bound holds at every higher rank. For this pair of delays both limits are about $0.42772310$ at $R=12/5$. At $R=6$ they are about $0.87908581$ and $0.89118549$, respectively. [Contraction, rank constraint and bandwidth integrals](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320360319) · [Projection limits for several delays](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-coherent-prefix-many-delays)

Return to $a_1=1$, $a_2=4/5$ and $R=12/5$. The spectral projection that keeps the whole band still distinguishes the routes. Put $b(q)=q\log(1/q)/(2Z)$. For sufficiently small $q$, the reported dissimilarity for the direct route exceeds that for the broken route by more than $b(q)/16$, even when each delay can shift by up to $q/20$ and each squared overlap has absolute reporting error at most $b(q)/100$. Indeed, uniformly over this compact range of normalized delays $a$, the zero-counting asymptotic gives whole-band dissimilarity $b(q)\,2J(a)/\pi+O(q)$. Since $J'(a)=\operatorname{Si}(aR)>0$, the smallest leading gap occurs at $a=19/20,17/20$ and its coefficient lies in $(0.10641304,0.10641306)$. For sufficiently small $q$ the two remainders together cost at most $b(q)/100$. Subtracting both reporting errors gives the stated bound. The routes have the same terminal spinor, arrival event, and elapsed proper time. [Interval checks of the numerical coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320470020) · [Joint bandwidth, error bounds, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307680602)

`ARGUED` We can also reweight a finite spectrum to preserve selected readings. The frozen classical RH theorem fixes the real part of each nontrivial zero at $1/2$. Count its ordinate $\gamma=\operatorname{Im}\rho$ with multiplicity and normalize $H(\gamma)=(3\varepsilon/4)\operatorname{sinc}^4(\varepsilon\gamma/4)$ to obtain a probability law $\mu$ on folded ordinates, where $\varepsilon=1/64$ and $\operatorname{sinc} u=\sin(u)/u$. Set $\ell_x=\log 4-\varepsilon/2+x\varepsilon/4$ and $f_x(\gamma)=\sin(\gamma/2)\sin((\ell_x-1/2)\gamma)$ for $x=0,1$. The mean of each carrier comes from cosine readings at lags $\ell_x-1$ and $\ell_x$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Paired harmonic readings](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-paired-harmonic-memory)

Write $S(u)=\sum_\gamma H(\gamma)\cos(u\gamma)$ for the cosine reading of the full spectrum. Then $\mathbb E f_x=[S(\ell_x-1)-S(\ell_x)]/[2S(0)]$. Use interval arithmetic to solve for the two means and unit mass, taking numerically checked brackets for the first four positive ordinates as inputs. Zeros 1, 2, and 4 give positive weights about $0.792,0.026,0.182$ and zeros 1, 3, and 4 give positive weights about $0.734,0.079,0.187$. A nonzero three-column minor of the constraint matrix makes the solution set an affine line. Each candidate endpoint has a different zero coordinate, which turns negative when the line is extended past that endpoint. The feasible laws on the first four positive ordinates therefore form exactly the segment between the two endpoints. Every preparation on the segment gives the same normalized affine reading $\mathbb E(c_0+c_1f_0+c_2f_1)$.

`NUM` Both normalized preparations measure the nonnegative function $1+f_0f_1$. The full-spectrum reading is $\sum_\gamma H(\gamma)(1+f_0(\gamma)f_1(\gamma))/S(0)$, summing with multiplicity. A reweighted finite probability law $\nu$ gives $\mathbb E_\nu[1+f_0f_1]$. Subtracting $1$ in each case leaves a mixed moment between $0.15627$ and $0.15647$ on the full spectrum and between $0.04701$ and $0.04852$ on the segment. In the cosine expansion for the full spectrum, $4$ supplies the only prime-power term in each first moment, while $16$ supplies the only one in the mixed moment.

Use the same height-dependent probability $r=3/4+f_1/4$ for both preparations. After drawing a height, use a single fair draw for both signs $\sigma,\tau$ with probability $r$, and draw them independently otherwise. Given the height and the signs, generate two independent $\pm1$ readings $U,V$ with means $\sigma\sin(\gamma/2)$ and $\tau\sin((\ell_0-1/2)\gamma)$. The mean of $UV$ is $(3/4)\mathbb E f_0+(1/4)\mathbb E(f_0f_1)$. For a binary reading the total variation is half the absolute difference of means. Since the first moments agree, the total variation between the product laws is one eighth of the mixed-moment gap. For every preparation on the segment it exceeds $0.01346$. [Explicit formula and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291405279)



Return to the [spectral cutoff experiments](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail).

<a id="grouped-prime-power-tail-proof"></a>

**Bandwidth by exponent and inclusive endpoints (`ARGUED`).** Use $g, H, X, h, T$ and the full-spectrum formula $S_\infty=P-C+I$ from C.9.7, with $U=T/32$. [Pinned test data](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/en/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

Split $g=\sum_{r=1}^{12}g_r$ by prime-power exponent, and write $H_r=\widehat g_r$, $A_r=\sum_p|a_{p^r}|$ and $P_r=\sum_p\epsilon_p E_{p^r}/r$, so $\sum_r P_r=C$ in the full-spectrum formula. Use $n_r=279857^r$ and $b_r=1/[2(n_r+1)]$. The wider spacing of the smaller powers allows a larger $b_r$. This narrows the averaging kernel in height while keeping each expanded bump isolated from neighboring integer logarithms. Use the even, unit-mass kernel $K_b(v)=(3b/8\pi)\operatorname{sinc}^4(bv/4)$, where $\operatorname{sinc}x=\sin x/x$ with value $1$ at zero. Its transform $Q_b=\widehat K_b$ is supported in $[-b,b]$. The transform of $\operatorname{sinc}(bv/4)$ is proportional to the indicator of $[-b/4,b/4]$. Its fourfold convolution has support $[-b,b]$. The unit mass follows from $\int_{\mathbb R}\operatorname{sinc}^4 x\,dx=2\pi/3$, obtained by Parseval from the triangular transform of $\operatorname{sinc}^2 x$. Integrating $\operatorname{sinc}^4 x\le\min(1,|x|^{-4})$ gives

$$
\int |v|K_b(v)\,dv<6/b,\qquad
\int_{|v|\ge w}K_b(v)\,dv\le \frac{64}{\pi(bw)^3}\quad(w>0).
$$

Write $\chi=1_{[-U,U]}$ and $M_r=1-\chi*K_{b_r}$. The Cauchy estimate in C.9.7 gives $\|\phi''\|_1<96$ by integrating $2e\,d^{-2}e^{-1/(4d)}$ with $d=1-|x|$. Thus $|H_r(t)|\le\min(4hA_r,192A_r/(ht^2))$ for $t\ne0$, with the first bound also valid at zero. Split at $V=1/h$. For $|\gamma|\le V$ use $4hA_r N(V)$, and for $|\gamma|>V$ use $(384A_r/h)\int_V^\infty N(v)v^{-3}\,dv$. The global count in C.9.7 and $\log V<\log(2U)<161$ give $\sum_\gamma m_\gamma |H_r(\gamma)|<10^6 A_r$.

For the refined near-bound, on $0<x<1$ the logarithmic derivative of $|\phi'|$ has numerator $1-3x^4$ over $x(1-x^2)^2$. Thus $|\phi'|$ is unimodal and $\|\phi''\|_1=4\max_{0<x<1}|\phi'(x)|\le32/e<12$. The last inequality follows by putting $z=(1-x^2)^{-1}$ in $|\phi'(x)|\le2e z^2e^{-z}$. Every zero whose indicator can change for $|v|\le U/2$ satisfies $h|\gamma|\ge125/4$, including zeros at the closed endpoints. With

$$
H_r(t)=2h\,\widehat{\phi}(ht)\sum_p a_{p^r}\cos\bigl(t\log(p^r)\bigr),
$$

two integrations by parts give $|\widehat{\phi}(h\gamma)|\le12/(125/4)^2=192/15625$. Compared with $\|\phi\|_1\le2$, this multiplies the near translation bound by $96/15625$.

The replacement of $1-\chi$ by $M_r$ averages the error from translating the window. For $|v|\le U/2$, a change from $\chi(\gamma)$ to $\chi(\gamma-v)$ can occur only within distance $|v|$ of $U$ or $-U$. Cover the two closed intervals by at most $|v|+2$ closed windows of length $4$. Cover each interval of length $2|v|$ from its left endpoint with consecutive windows, using one window if $v=0$. Their centers $y$ satisfy $U-|v|-2\le |y|\le U+|v|+2$, hence $|y|\ge8$ and $|y|+4<2U$. The analytic multiplicity in each is bounded by $(256/41)\log(|y|+4)<1100$. For instance, if $v>0$, $-U$ lies in the closed window and $-U-v$ lies outside it. For $v<0$ the symmetric example occurs at $U$. The two closed intervals include the full analytic multiplicity at their endpoints. For $|v|>U/2$, use the full absolute sum bound. Integrating against $K_{b_r}$ gives the following bounds for the two regions. [Closed-window multiplicity bound](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.sum_analyticOrderNatAt_fourWindow_le_of_riemannHypothesis)

$$
4hA_r\,1100(6/b_r+2)\frac{96}{15625},\qquad
\frac{64\cdot10^6 A_r}{3(b_r U/2)^3}.
$$

Fourier inversion gives $f_r=g_r-g_r*L_r$, where $L_r(u)=Q_{b_r}(u)\sin(Uu)/(\pi u)$ with its continuous value at zero, and $\widehat f_r=H_r M_r$. The test $f_r$ is real, even, smooth and compactly supported. Since $h+b_r<1/(n_r+1)$, its expanded bumps sample only their original integer logarithms and $f_r(0)=0$. Evaluating the convolution at each bump's center gives the prime term $D_rP_r$ in the same Weil formula, where

$$
D_r=1-\frac{2}{\pi}\int_0^1\phi(x)Q_{b_r}(hx)\frac{\sin(125x/2)}{x}\,dx .
$$

Here $hU=125/2$. Let $D$ denote the coefficient obtained by putting $Q_{b_r}(hx)=1$ in the integral. The first moment of $K_{b_r}$ gives $|Q_{b_r}(u)-1|\le6|u|/b_r$, so the replacement in the prime term costs at most $4h|P_r|/b_r$. The sum of the absolute values of the pole and archimedean kernels from C.9.7 is less than $4\sqrt{n_r+1}$ on $1<|u|\le\log(n_r+1)$. Since $|Q_{b_r}|\le1$ and $b_rU>1$, integration of $\min(U,1/|u|)/\pi$ over $[-b_r,b_r]$ gives $\|L_r\|_1\le(2/\pi)(1+\log(b_rU))<108$. Hence the continuous terms cost at most $4\sqrt{n_r+1}\cdot4hA_r\cdot109$ in group $r$. Apply the frozen Weil formula from C.9.7 to each $f_r$. Its Fourier transform decays rapidly, so the zero sum and archimedean integral both converge absolutely. The four errors enclose $R_U$ around $-DC$.

`CERT` For the same test function and closed cutoff, the refined rational enclosure is

$$
R_U\in [2731879038729397618745629725385244796,
          2731879038729397618745629725385253362]\times10^{-66}.
$$

Its width is $8566\times10^{-66}=8.566\times10^{-63}<10^{-62}$. The replay uses fourth-root scale $10^{58}$, group rounding scale $10^{72}$ and $1{,}200$ panels with $36$ nodes. The closed endpoints remain included.

<a id="grouped-prime-power-tail-replay"></a>

**Rational replay for the signed tail at a closed cutoff (`CERT`).** Run the following code with Python 3. It rebuilds the twelve groups of weights from the fixed primes, signs and coefficient equations and checks the outward rounding for both the signed tail and the closed-window sum.

The replay sums the four bounds across all twelve groups and checks that their sum is below $6\times10^{-61}$. It brackets $p^{-1/4}$ at scale $10^{58}$ by integer fourth powers and evaluates the integral for $D$ by rational interpolation on $1{,}200$ panels with $36$ symmetric nodes per panel. The near translation term includes the factor $96/15625$, and the group weights use outward rounding at scale $10^{72}$. For $F(x)=\phi(x)\sin(125x/2)/x$, the Cauchy radius $\min(1-x,48/125)$ gives $|F^{(36)}(x)|/36!<(375/2)144^{36}$. Indeed, the identity $\sin(125z/2)/z=\int_0^{125/2}\cos(tz)\,dt$ bounds the sine factor in the disk by $(125/2)e^{24}$. Put $d=1-x$. For $d\le48/125$, use the bump bound $e\,e^{-1/(4d)}$ and maximize $d^{-36}e^{-1/(4d)}$ at $1/(4d)=36$, giving $(144/e)^{36}$. For $d>48/125$, the Cauchy bound is at most $(125/2)e^{25}(125/48)^{36}$, also below $(375/2)144^{36}$. The formula for the sine factor extends to $x=0$, and flatness gives the bound at $x=1$. The product of the $36$ node factors on the normalized panel $[-1,1]$ has absolute value at most $1$ by pairing opposite nodes. The integrated interpolation error is therefore at most $(375/2)(144/2400)^{36}$. The program adds this error to the outward-rounded Taylor evaluations. It evaluates $e^{-z}$ with $z=x^2/(1-x^2)$ by reducing the argument by $256$ before squaring eight times. At $z\ge200$, it uses $0\le e^{-z}<10^{-70}$. The sine and cosine use argument reduction by $64$ followed by six double-angle steps. Their reduced arguments have absolute value below $1$, so the first omitted terms bound the alternating remainders. Machin's formula supplies the rational bounds on $\pi$. It then subtracts the tail interval from the full-spectrum interval using the same prime weights and the bounds on $P,I$ above. [Pinned test data](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/en/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

```python
"""Replay the grouped prime-power certificate at U = T/32 using Python 3."""

from fractions import Fraction as F
from math import factorial, isqrt

PRIMES = (150001, 150011, 160001, 160009, 194483,
          194507, 234259, 234271, 279847, 279857)
SIGNS = (1, -1, -1, 1, 1, -1, -1, 1, 1, -1)
X = 300000**12
H = F(1, 4 * (X + 1))
U = 250 * (X + 1)
SCALE = 10**70


def bracket(value):
    lower = value.numerator // value.denominator
    upper = -(-value.numerator // value.denominator)
    return lower, upper


def coefficients():
    def weight(k, j):
        return sum(F(m, k**m - 1) for m in (8 + j, 12 + j))

    original = [[weight(k, j) for j in range(5)] for k in range(20, 24)]
    rows = [row[:4] + [-row[4]] for row in original]
    for j in range(4):
        pivot = next(i for i in range(j, 4) if rows[i][j])
        rows[j], rows[pivot] = rows[pivot], rows[j]
        rows[j] = [entry / rows[j][j] for entry in rows[j]]
        for i, row in enumerate(rows):
            if i != j:
                rows[i] = [entry - row[j] * value
                           for entry, value in zip(row, rows[j])]
    result = [row[-1] for row in rows] + [F(1)]
    assert all(sum(a * b for a, b in zip(row, result)) == 0 for row in original)
    return result


def prime_groups():
    weights = coefficients()
    root_scale, output_scale = 10**58, 10**72
    lo, hi, absolute, pole = ([0] * 12 for _ in range(4))
    for p, sign in zip(PRIMES, SIGNS):
        s = isqrt(p)
        assert p > 1 and all(p % d for d in range(2, s + 1))
        radicand = p * root_scale**4
        root = isqrt(isqrt(radicand))
        assert root**4 <= radicand < (root + 1)**4
        x_lo, x_hi = F(root_scale, root + 1), F(root_scale, root)
        for i in range(12):
            r = i + 1
            terms = [sorted((c * x_lo**(r * m), c * x_hi**(r * m)))
                     for j, c in enumerate(weights) for m in (8 + j, 12 + j)]
            lower, upper = map(sum, zip(*terms))
            assert 0 < lower <= upper
            p_lo, p_hi = sorted((sign * lower / r, sign * upper / r))
            lo_i, _ = bracket(output_scale * p_lo)
            _, hi_i = bracket(output_scale * p_hi)
            lo[i] += lo_i
            hi[i] += hi_i
            absolute[i] += bracket(output_scale * upper * (s + 1)**r / (22 * r))[1]
            pole[i] += bracket(output_scale * upper * p**r / (22 * r))[1]
    return tuple([F(entry, output_scale) for entry in row]
                 for row in (lo, hi, absolute, pole))


def add(x, y):
    return x[0] + y[0], x[1] + y[1]


def negate(x):
    return -x[1], -x[0]


def multiply(x, y):
    products = [a * b for a in x for b in y]
    return min(products) // SCALE, -(-max(products) // SCALE)


def scale(x, factor):
    a, b = sorted(factor * entry for entry in x)
    return bracket(a)[0], bracket(b)[1]


def fixed(value):
    return bracket(SCALE * value)


def series(x, start, terms, stride):
    # Evaluate the alternating Taylor series on the input interval.
    term = (SCALE, SCALE) if start == 0 else x
    total = term
    power = x if stride == 1 else multiply(x, x)
    for degree in range(start + stride, start + stride * terms, stride):
        divisor = degree if stride == 1 else degree * (degree - 1)
        term = scale(multiply(power, term), F(-1, divisor))
        total = add(total, term)
    # The first omitted term has magnitude below one fixed-point unit.
    return total[0] - 1, total[1] + 1


def integrand(x):
    z = x*x / (1 - x*x)
    if z >= 200:
        return scale((-1, 1), 1 / x)
    exponential = series(fixed(z / 256), 0, 65, 1)
    for _ in range(8):
        exponential = multiply(exponential, exponential)
    angle = fixed(F(125, 128) * x)
    sine = series(angle, 1, 33, 2)
    cosine = series(angle, 0, 33, 2)
    for _ in range(6):
        sine, cosine = (scale(multiply(sine, cosine), 2),
                        add(multiply(cosine, cosine), negate(multiply(sine, sine))))
    return scale(multiply(exponential, sine), 1 / x)


def quadrature():
    order, panels = 36, 1200
    nodes = [F(2*j + 1 - order, order) for j in range(order)]
    weights = []
    for node in nodes:
        # Integrate the Lagrange basis polynomial exactly.
        basis = [F(1)]
        for other in nodes:
            if node != other:
                basis = [-other * a + b
                         for a, b in zip(basis + [F(0)], [F(0)] + basis)]
        integral = sum(2 * basis[i] / (i + 1) for i in range(0, order, 2))
        denominator = sum(a * node**i for i, a in enumerate(basis))
        weights.append(integral / denominator)
    for i in range(order):
        moment = F(2, i + 1) if i % 2 == 0 else F(0)
        assert sum(w * x**i for w, x in zip(weights, nodes)) == moment
    result = (0, 0)
    for i in range(panels):
        for node, weight in zip(nodes, weights):
            x = (2*i + 1 + node) / (2 * panels)
            result = add(result, scale(integrand(x), weight / (2 * panels)))
    remainder = F(375, 2) * F(144, 2 * panels)**order
    return F(result[0], SCALE) - remainder, F(result[1], SCALE) + remainder


def pi_interval():
    def arctangent(k):
        terms = 64
        lower = sum(F((-1)**j, (2*j + 1) * k**(2*j + 1)) for j in range(terms))
        return lower, lower + F(1, (2*terms + 1) * k**(2*terms + 1))

    a, b = arctangent(5), arctangent(239)
    return 16*a[0] - 4*b[1], 16*a[1] - 4*b[0]


def main():
    e_lo = F(1359, 500)
    assert e_lo < sum(F(1, factorial(k)) for k in range(7))
    assert sum(F(1, factorial(k)) for k in range(5)) + F(1, 100) < F(11, 4)
    assert F(11, 4)**11 < min(PRIMES)
    assert 2*U < e_lo**161 and e_lo**200 > SCALE and H*U == F(125, 2)
    assert all(factorial(n) > SCALE for n in (65, 66, 67))

    p_lo, p_hi, absolute, pole = prime_groups()
    # Translation on the near and far regions, prime coefficient, continuous terms.
    errors = [F(0)] * 4
    for r, (lower, upper, mass) in enumerate(zip(p_lo, p_hi, absolute), 1):
        largest = max(PRIMES)**r
        band = F(1, 2 * (largest + 1))
        assert H + band < F(1, largest + 1)
        assert band*U > 1 and U - 4 >= 16 and 3*U + 12 < 4*U
        errors[0] += F(96, 15625) * 4 * H * mass * 1100 * (6 / band + 2)
        errors[1] += F(64, 3) * 10**6 * mass / (band*U/2)**3
        errors[2] += 4 * H * max(abs(lower), abs(upper)) / band
        errors[3] += 4 * (isqrt(largest + 1) + 1) * 4 * H * mass * 109
    limits = (F(5733, 10**64), F(7158, 10**67), F(4343, 10**68), F(2690, 10**80))
    assert all(error < limit for error, limit in zip(errors, limits))
    assert sum(errors) < F(6, 10**61)

    q_lo, q_hi = quadrature()
    pi_lo, pi_hi = pi_interval()
    assert q_lo > 0 and pi_lo > 3
    factor_lo, factor_hi = 1 - 2*q_hi/pi_lo, 1 - 2*q_lo/pi_hi
    assert factor_hi < 0 and sum(p_lo) > 0
    lower = -factor_hi * sum(p_lo) - sum(errors)
    upper = -factor_lo * sum(p_hi) + sum(errors)
    refined_lo = F(2731879038729397618745629725385244796, 10**66)
    refined_hi = F(2731879038729397618745629725385253362, 10**66)
    assert refined_hi - refined_lo == F(8566, 10**66)
    assert refined_lo < lower <= upper < refined_hi
    tail_lo = F(2731879038729397618745629725382, 10**60)
    tail_hi = F(2731879038729397618745629725389, 10**60)
    assert tail_lo < lower <= upper < tail_hi
    continuous = 16 * H * sum(pole) + 8 * H * sum(absolute)
    closed_lo = -sum(p_hi) - continuous - tail_hi
    closed_hi = -sum(p_lo) + continuous - tail_lo
    assert F(-9070752, 10**31) < closed_lo <= closed_hi < F(-9070751, 10**31)
    print("Tail endpoints at scale 10^66:", bracket(lower * 10**66)[0],
          bracket(upper * 10**66)[1])
    print("Closed-window endpoints at scale 10^37:", bracket(closed_lo * 10**37)[0],
          bracket(closed_hi * 10**37)[1])


if __name__ == "__main__":
    main()
```

## Paired zeros, one prime and full-spectrum error under a window shift

<a id="mirror-arc-paired-zero-quarter-shift"></a>

**Can shifting the observation center forward by one sample interval distinguish a time reflection using the same Riemann zeros?** `MODEL` Take the four-step intensity records $(1,0,1,1/5,1)$ and $(1,1/5,1,0,1)$. Their sample times relative to the midpoint are $u=-1/2,-1/4,0,1/4,1/2$. Subtracting the second record from the first gives the signed measure $D=(\delta_{1/4}-\delta_{-1/4})/5$. The book's [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the nontrivial zeros on the line with real part $1/2$. Using conjugation symmetry, select a nonempty finite collection of positive ordinates $0<\gamma\le H$. Give each conjugate pair a positive total weight $w_\gamma$, split equally between the signs, with all pair weights summing to one. For calibrated gain $g>0$ the real detector kernel is $C(u)=\sum_\gamma w_\gamma\cos(g\gamma u)$.

`ARGUED` At the midpoint symmetry gives $\int C(u)\,dD(u)=0$. Move the same detector's reference from $u=0$ to $u=+1/4$, one full sample interval later. Its difference reading becomes

$$
\int C(u-1/4)\,dD(u)=\frac15\sum_\gamma w_\gamma[1-\cos(g\gamma/2)]
=\frac25\sum_\gamma w_\gamma\sin^2(g\gamma/4).
$$

If $0<g\le4/H$, every sine argument lies in $(0,1]$. Concavity gives $\sin x\ge x\sin 1$ there, so the difference is at least $g^2\sin^2(1)\sum_\gamma w_\gamma\gamma^2/40>0$. These two histories are equivalent under the centered reading and distinguishable under the displaced reading. RH identifies the spectral line. The path samples and the calibrated gain are additional model data.

<a id="mirror-arc-calibrated-prime-window-smoothing"></a>

**At fixed bandwidth, can smoothing remove the first-order calibration error in the prime contribution to the route reading?** `MODEL` For the reflected midpoint records use the displacement factor $(1-\cos(at))/5$ with $a=\log2+\delta$. Put $K_W(x)=(1-|x|/W)_+$ and compare the frequency windows $F_1=K_{2L}$ and $F_2=(K_L*K_L)/(2L/3)$ in the explicit formula, where the star denotes convolution. Both peak at one and have support $[-2L,2L]$. Take $L>0$ and $|\delta|+2L<\log(3/2)$. Only the prime power $2$ can contribute after modulation. For $|\delta|\le L$ its contribution is $[\log2/(10\pi\sqrt2)]F_j(\delta)$. The comparison concerns the prime term in the [explicit formula](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace).

`ARGUED` Write $r=|\delta|/L\le1$. The triangular window has relative loss $1-F_1(\delta)=r/2$. Rescaling the convolution variable by $L$ and integrating between the breakpoints of the two piecewise linear factors gives $(K_L*K_L)(\delta)=L(2/3-r^2+r^3/2)$. Hence

$$
1-F_2(\delta)=\frac32r^2-\frac34r^3 .
$$

Both windows give nonnegative inverse Fourier weights. The triangle transforms back to a squared sinc and its convolution square to a positive multiple of the squared weight. At $r=1/10$ the first window loses $1/20$ of the aligned prime contribution and the smoothed window loses $57/4000$ at the same support width. The smoothed loss is strictly smaller throughout $0<r<1-1/\sqrt3$. An error estimate for the complete spectral reading must also include the calibration response of the pole and gamma terms.

<a id="mirror-arc-quarter-shift-one-prime-weil"></a>

**Can the quarter-shifted contrast select a single prime from the prime-power term in the explicit formula?** `MODEL` In the [displaced-window experiment](#mirror-arc-paired-zero-quarter-shift), subtract $(1,1/5,1,0,1)$ from $(1,0,1,1/5,1)$. The displaced difference at ordinate $t$ is $(1-\cos(at))/5$, where $a$ is half the gain. Take $a=\log 2$ and choose $0<L<\log(3/2)$. Set $K_L(x)=(1-|x|/L)_+$ and weight each frequency by its inverse Fourier transform $b_L(t)=L\,\operatorname{sinc}^2(Lt/2)/(2\pi)$, where $\operatorname{sinc}(y)=\sin(y)/y$ is continued at zero. Let $h(t)=b_L(t)(1-\cos(at))/5$. Use the [book's explicit formula and Fourier convention](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace), $\widehat h(x)=\int h(t)e^{-ixt}\,dt$.

`ARGUED` Modulation gives $\widehat h(x)=[K_L(x)-(K_L(x-a)+K_L(x+a))/2]/5$. Of the positive prime-power logarithms, only $\log 2$ belongs to the support, with $\widehat h(\log 2)=-1/10$. The central band ends before $\log 2$ and the positive shifted band ends before $\log 3$. Using the [book's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), sum over both signs of the real ordinates of the nontrivial zeros with multiplicity to obtain

$$
\sum_\gamma h(\gamma)=h(i/2)+h(-i/2)+\frac1{2\pi}\int_{\mathbb R}h(t)\bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]\,dt+\frac{\log2}{10\pi\sqrt2},
$$

where $\psi=\Gamma'/\Gamma$. The test $h$ is entire and decays as $O((1+|t|)^{-2})$ in every fixed horizontal strip, giving absolute convergence of the zero sum and the integral. The left side is the unnormalized nonnegative spectral reading. The last term is the entire prime-power contribution at this bandwidth. The full reading also contains the pole and gamma terms.

<a id="mirror-arc-full-zero-trace-symmetric-error"></a>

**Can a two-sided gain scan bound the error in the whole zero reading?** `MODEL` Subtract the record $(1,1/5,1,0,1)$ from $(1,0,1,1/5,1)$, using the midpoint as time zero. The result is $D=(\delta_{1/4}-\delta_{-1/4})/5$. Shifting the real cosine detector to $+1/4$ gives the single-frequency difference $(1-\cos(a\gamma))/5$, where $a$ is half the gain. For $L>0$ let $B(t)=\operatorname{sinc}^4(Lt/2)$, with $\operatorname{sinc}(y)=\sin(y)/y$ continued by $1$ at zero. Using the [book's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), sum over all signed zero ordinates with multiplicity and put $S(a)=\sum_\gamma B(\gamma)(1-\cos(a\gamma))/5$ and $M_2=\sum_\gamma B(\gamma)\gamma^2$. Summing over dyadic intervals using $N(T)=O(T\log T)$ and $B(t)=O((1+|t|)^{-4})$ gives $M_2<\infty$.

`ARGUED` Make one reading at $a+\eta$ and one at $a-\eta$ and average them equally. Their deviation from $S(a)$ is

$$
\frac{S(a+\eta)+S(a-\eta)}2-S(a)=\frac15\sum_\gamma B(\gamma)\cos(a\gamma)[1-\cos(\eta\gamma)].
$$

Thus the absolute error is at most $M_2\eta^2/10$ for all real $a,\eta$. At $a=0$, dominated convergence gives limit $M_2/10$ for the deviation divided by $\eta^2$, so the uniform constant is sharp. A single setting $S(a+\eta)$ generally retains the term $S'(a)\eta$. The symmetric scan can also be centered at $a=\log2$. The bound covers the entire spectral reading. The two-setting protocol uses equal and opposite half-gain offsets to cancel the linear terms. At $a=0$, evenness gives $S(-\eta)=S(\eta)$, so either setting alone suffices there.

## Prime-power readings and Gram differences at shared zeros

<a id="mirror-arc-rotor-prime-power-height-contrast"></a>

**Can two settings of the same bilateral gate read out the prime-power weight?** `MODEL` Fix an integer $m\ge2$, apply $(L,R)$ followed by $(R,L)$, and test whether the spinor returns to $+1$. Conditional on a positive zero ordinate $\gamma$, let the first pair of corresponding trigram signs share one sign. Draw the second pair independently with common mean $\cos(\gamma\log m+\phi)$, and draw two independent fair signs for the third pair. Use independent sources across pairs. Let $P_0(\gamma),P_{\pi/2}(\gamma)$ be the conditional return probabilities at reference phases $\phi=0,\pi/2$. Measure each row in both settings. Define the height-normalized contrast $D_m(T)=T^{-1}\sum_{0<\gamma\le T}(P_{\pi/2}-P_0)$, counting ordinates with analytic multiplicity.

`ARGUED` Returning requires all three left-right sign products to agree. The first product equals one and the third is an independent fair sign, giving $P_\phi=(1+\cos^2(\gamma\log m+\phi))/4$. Subtracting settings gives $-\cos(2\gamma\log m)/4$. Use the [book’s classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^2$ and divide by $\sqrt x=m$. For a prime power $m$ the resonant integral equals $T$ and $\Lambda(m^2)=\Lambda(m)$. For an $m$ with at least two distinct prime factors the nearest prime power contributes a bounded oscillatory integral. Therefore for every fixed $m$,

$$
D_m(T)=\frac{\Lambda(m)}{8\pi m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

`CERT` Use `acb.zeta_zeros(1, 129)` at 128-bit precision to separate successive ordinates, then sum $-\cos(2\gamma\log m)/(4\cdot284)$ over the first 128 entries. Height 284 includes exactly the first 128 positive ordinates. At 128-bit interval precision the left side for $m=2,4,6$ lies respectively in $(0.013813,0.013815)$, $(0.002978,0.002981)$ and $(-0.000880,-0.000877)$. Their respective limits are $\log2/(16\pi)$, $\log2/(32\pi)$ and zero.

If one independent gate trial is run per setting per row, replacing the two conditional probabilities by their return indicators gives an estimator $\widehat D_m$. Let $N(T)$ count the sampled ordinates. With an empty window both sums vanish. For $N(T)>0$ and $u>0$, Hoeffding’s inequality yields $\Pr(|\widehat D_m-D_m|\ge u)\le2\exp[-u^2T^2/N(T)]$, since there are $2N(T)$ independent terms of range length one. An additional systematic probability bias of at most $\epsilon_T$ per setting per row contributes at most $2\epsilon_T N(T)/T$ to the normalized bias. Thus the sampling fluctuations tend to zero, and $\epsilon_T=o(1/\log T)$ suffices for the calibration bias to vanish as well. The model specifies both the prime-power weight predicted by the explicit formula and the precision needed to observe it in randomized gate trials.

<a id="mirror-arc-prime-gram-joined-leg-defect"></a>

**Does multiplying the real readings of two prime-clock legs reproduce the reading of the whole path?** `MODEL` Fix distinct primes $p,q$. At each positive zero ordinate $\gamma$ give three labels $m_a=1,p,pq$ the phases $2\gamma\log m_a$. Give equal weight to each row through height $T$ with analytic multiplicity and denote the row count by $N(T)>0$. Let $G_{ab}$ be the mean cosine of the phase difference. The matrix is positive semidefinite, since the three planar unit vectors on each row give a Gram matrix. Using the same zero and the same conjugate sign on both legs gives $G_{13}$ as the real reading of the full path. If the two legs draw their zeros independently and also draw independent fair conjugate signs, each complex phase has a real expectation and the mean of their product is $G_{12}G_{23}$.

`ARGUED` Put $h_T=T/(2\pi N(T))$, $A=\log(p)/p$ and $B=\log(q)/q$. Use [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [fixed-frequency estimates in Appendix C.1](appendix-c.md) at $p^2,q^2,(pq)^2$ to obtain

$$
G=I-h_T
\begin{pmatrix}0&A&0\\ A&0&B\\0&B&0\end{pmatrix}
+O_{p,q}\!\left(\frac{\log T}{T}\right).
$$

The first two frequencies are prime powers and the third has two distinct prime factors. The error holds entrywise. Thus $G_{13}=O_{p,q}(\log T/T)$, while the independent-leg product has leading term $ABh_T^2$. Since $h_T\log T\to1$, we get $(\log T)^2(G_{13}-G_{12}G_{23})\to-AB$. The same positive semidefinite matrix supplies a combination insensitive to the first-order shift: use weights $B,-A$ on labels $1,pq$ and zero on the middle label. The matrix multiplying $h_T$ annihilates this combination. The other two eigenvalue shifts are $\pm h_T\sqrt{A^2+B^2}+O_{p,q}(\log T/T)$.

For $p=2,q=3,T=284$, interval enclosures of the 128 positive ordinates give $G_{13}\in(0.00779,0.00780)$ and $G_{12}G_{23}\in(0.01427,0.01428)$. Both observations use the same primes and zero catalogue. Keeping the same row and sign across the join changes the measured contrast.
